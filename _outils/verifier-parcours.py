"""Après assemblage, exécuter python3 _outils/verifier-parcours.py.
Nécessite Python, Playwright et Chromium. N'utilise ni compte ni données réelles.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verifier(page, base):
    erreurs = []
    page.on("pageerror", lambda err: erreurs.append(str(err)))
    page.on("response", lambda r: erreurs.append(r.url) if r.status >= 400 else None)
    # Garder le contrôle de toutes les fiches scolaires sur l'accueil.
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    page.goto(base)
    groupes = page.evaluate("""()=>{
      const groupes = {};
      function explorer(elements, chemin=[]) {
        for(const m of elements){
          if(m.liens || m.chapitre){
            const classe = orientation.code(chemin);
            (groupes[classe] ||= []).push(m.id);
            const q=ficheParcours(classe+'.'+m.id);
            if(q&&(!q.solution||!q.question||!q.rappel||!q.titre||
                !q.options.every(x=>x?.trim())||new Set(q.options).size!==3||
                !q.options.includes(q.bon)))throw Error(classe+'.'+m.id);
          }else if(m.enfants)explorer(m.enfants,[...chemin,m]);
        }
      }
      explorer(orientation.niveaux);
      return groupes;
    }""")
    total = sum(map(len, groupes.values()))
    assert total >= 199
    print(f"{total} choix scolaires sur l’accueil, {len(groupes)} groupes")
    # Le jeu doit proposer exclusivement les six thèmes, même aux invités et
    # quand l'étudiant se trouve sur une matière sans contenu informatique.
    profils = ['', 'universite.l3.bio', 'universite.l1.ssmt.s2', 'college.6e.maths']
    profils += [classe+'.'+ids[0] for classe, ids in groupes.items()]
    for profil in profils:
        page.evaluate("""k=>{
          stockage.setItem('parcoursScolaire1', k);
          stockage.setItem('preferences7', JSON.stringify({voix:false,guide:false}));
        }""", profil)
        page.goto(base + 'parcours.html')
        page.wait_for_selector('#modeSimple')
        page.click('#agir')
        controle = page.evaluate("""()=>{
          const menu=document.querySelector('#sujetJeu'), zone=document.querySelector('#probleme');
          const selection=[...menu.options].map(o=>o.value);
          if(selection.join()!=='info-lx,info-hyg,info-py,info-web,info-algo,info-ia')throw Error(selection);
          for(const s of themesChercheur){
            menu.value=s.id;menu.onchange();
            const i=orientation.lire()[0]?.id==='universite'?4:orientation.lire()[0]?.id==='lycee'?2:0;
            if(zone.querySelector('h2').textContent!==s.questions[i].titre)throw Error(s.id);
            for(const q of s.questions){
              const url=new URL(q.lien,location.href),c=url.searchParams.get('cours');
              if('info-'+c!==s.id||!chapitres[c][Number(url.searchParams.get('chapitre'))-1]
                 || !q.solution || !q.question || !q.texte || !q.options.every(o=>o.trim())
                 || new Set(q.options).size!==3 || !q.options.includes(q.bon))throw Error(s.id+'/'+q.id);
            }
          }
          return stockage.getItem('parcoursScolaire1');
        }""")
        assert controle == profil
    print(f"{len(profils)} profils avec les mêmes thèmes informatiques et un départ adapté")

    page.evaluate("""()=>{
      const menu=document.querySelector('#sujetJeu'),zone=document.querySelector('#probleme');
      const vus=new Set();
      for(const s of themesChercheur){
        menu.value=s.id;menu.onchange();
        for(let j=0;j<s.questions.length;j++){
          const q=s.questions.find(x=>x.titre===zone.querySelector('h2').textContent);
          if(!q||vus.has(q.titre))throw Error(s.id+' doublon');
          vus.add(q.titre);
          const boutons=[...zone.querySelectorAll('.reponsesJeu button')];
          if(boutons.length!==3)throw Error('Options');
          const avant=progressionJeu.points();
          boutons.find(b=>b.textContent!==q.bon).click();
          if(progressionJeu.points()!==avant||!zone.querySelector('.feedback'))throw Error('Erreur créditée');
          boutons.find(b=>b.textContent===q.bon).click();
          if(progressionJeu.points()!==avant+10||zone.querySelector('.corrigeJeu').textContent!==q.solution)throw Error(q.id);
          [...zone.querySelectorAll('.suite')].find(b=>b.textContent==='Mission suivante').click();
        }
        const avant=progressionJeu.points(),q=s.questions.find(x=>x.titre===zone.querySelector('h2').textContent);
        [...zone.querySelectorAll('.reponsesJeu button')].find(b=>b.textContent===q.bon).click();
        if(progressionJeu.points()!==avant)throw Error('Épreuve comptée deux fois');
      }
      if(vus.size!==40||progressionJeu.points()!==400||JSON.parse(stockage.getItem('revisions8')).length!==40)
        throw Error('Total des questions, points ou rappels');
    }""")
    page.reload()
    page.click('#scoreJeu')
    assert '40 / 40' in page.inner_text('#synthese')
    assert page.locator('#bilanJeu button').count() == 6
    page.click('#bilanJeu button:nth-child(2)')
    assert page.input_value('#sujetJeu') == 'info-hyg'
    page.reload()
    page.click('#agir')
    assert page.input_value('#sujetJeu') == 'info-hyg'
    print('40 défis, solutions, rappels, persistance, bilan et gains uniques OK')
    page.evaluate("""()=>{
      stockage.setItem('parcoursScolaire1','college.5e.maths');
      stockage.setItem('chercheur.v1.college.5e',JSON.stringify({
        succes:['maths/./?parcours=college.5e.maths','tic/./?cours=hyg&chapitre=1'],
        serveur:true,position:{x:0,z:-5.8,angle:0,vertical:0}
      }));
    }""")
    page.reload()
    page.click('#laboSans39')
    assert page.evaluate("progressionJeu.points()===25 && progressionJeu.active()")
    assert page.evaluate("progressionJeu.compter(themesChercheur[1])===1")
    assert page.evaluate("progressionJeu.reussir(themesChercheur[1],themesChercheur[1].questions[0])===0")
    assert page.inner_text('#probleme h2') == 'Un mot de passe par service'
    assert not erreurs, erreurs
    print('Anciennes réussites, position, portes et défi cyber sans WebGL OK')


if __name__ == "__main__":
    racine = Path(__file__).resolve().parents[1]
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Local, directory=str(racine))) as serveur:
        Thread(target=serveur.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pl:
                navigateur = pl.chromium.launch(executable_path=which("chromium"), args=["--disable-webgl"])
                contexte = navigateur.new_context(service_workers="block", locale="fr-FR")
                verifier(contexte.new_page(), f"http://127.0.0.1:{serveur.server_port}/")
                navigateur.close()
        finally:
            serveur.shutdown()

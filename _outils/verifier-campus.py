"""Après assemblage, avec un serveur HTTP local et Playwright.
URL=http://localhost:8390/ python _outils/verifier-campus.py
"""
from os import getenv
from pathlib import Path
from shutil import which

from playwright.sync_api import sync_playwright

base = getenv('URL', 'http://localhost:8390/').rstrip('/') + '/'


def verifier(navigateur, largeur, mobile):
    tactile = largeur < 600
    contexte = navigateur.new_context(
        viewport=dict(width=largeur, height=820), locale='fr-FR', service_workers='block',
        has_touch=tactile, is_mobile=tactile, user_agent=mobile['user_agent'] if tactile else None)
    page = contexte.new_page()
    page.set_default_timeout(180000)
    erreurs = []
    page.on('pageerror', lambda e: erreurs.append(e.message[:140]))
    clic = page.tap if tactile else page.click

    def aller(url):
        assert page.goto(base + url, wait_until='domcontentloaded').ok

    def largeur_ok():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')

    aller('?cours=algo&chapitre=3&actualiser=42')
    clic('#confort39')
    clic('#lecture39 [name=taille][value="2"]')
    clic('#lecture39 [name=papier]')
    clic('#lecture39 [name=guide]')
    clic('#lecture39 .fin39 button:last-child')
    page.select_option('#sections39', '2')
    assert 'Exemple' in page.locator('#sections39 option:checked').inner_text()
    page.select_option('#sections39', '0')
    clic('.fiche>p')
    page.wait_for_selector('.fiche>.ligne39')
    largeur_ok()
    aller('cours-thermodynamique.html?actualiser=42#piston')
    page.wait_for_selector('.papier39.guide39[data-taille39="2"]')
    page.wait_for_function("""()=>{const y=document.querySelector('#piston').getBoundingClientRect().top;
      return y>document.querySelector('#boussole39').getBoundingClientRect().bottom&&y<innerHeight}""")
    largeur_ok()
    print(largeur, 'taille, papier, repère de lecture et ancre du cours', flush=True)
    page.evaluate("stockage.setItem('parcoursScolaire1','college.6e.maths')")
    jeux = []
    page.on('request',lambda r: jeux.append(r.url) if '/jeu/' in r.url else None)
    aller('parcours.html?actualiser=42')
    if tactile:
        for w,h in [(390,820),(820,390)]:
            page.set_viewport_size({'width':w,'height':h})
            page.wait_for_selector('#surPC')
            assert page.is_visible('#surPC h1')
            assert not page.locator('canvas,#aventure').count()
            assert page.evaluate("typeof window.Atelier==='undefined'")
            assert not jeux,jeux
            largeur_ok()
        if getenv('IMAGES'):
            page.screenshot(path=Path(getenv('IMAGES'))/'mobile-paysage.png')
        clic('#surPC a:last-child')
        page.wait_for_selector('#navigation')
        assert not page.locator('a[href="parcours.html"]').count()
        assert not erreurs,erreurs
        print(largeur, 'ancien lien Android en portrait et paysage, aucun chargement 3D, retour aux cours OK',flush=True)
        contexte.close()
        return
    page.wait_for_function("()=>document.getElementById('chargement').hidden")
    assert not page.is_visible('#modeSimple'), erreurs
    clic('#aide')
    page.uncheck('#animer41')
    assert page.evaluate("stockage.getItem('jeu.animer41')==='0'")
    clic('#instructions [data-fermer]')
    assert page.evaluate("""()=>{
      const but={x:0,z:-3}, depart={x:0,z:3};
      const libre=(x,z)=>Math.abs(x)>2.258||Math.abs(z)>.758;
      const chemin=p=>cheminDansSalle(depart,p,[[-2,2,-.5,.5]],libre,z=>z< -4?1:0);
      const etapes=chemin(but);
      return etapes.length>=3&&etapes.at(-1)===but&&!chemin({x:0,z:-5}).length&&!chemin({x:1,z:0}).length;
    }""")
    page.wait_for_selector('#vue42')
    # Vérifier les deux axes sur place puis conserver les raccourcis historiques.
    page.keyboard.press('j')
    page.keyboard.press('i')
    page.wait_for_function("()=>progressionJeu.position()?.angle>0 && progressionJeu.position()?.vertical>-.095")
    assert page.evaluate("progressionJeu.position().x===0")
    clic('#planJeu')
    assert page.is_disabled('[data-salle="2"]') and page.is_disabled('[data-salle="3"]')
    clic('[data-salle="0"]')
    clic('#repere39[data-nom="Mission"]')
    page.wait_for_selector('#probleme button')
    assert page.input_value('#sujetJeu') == 'info-lx'
    assert page.evaluate("stockage.getItem('parcoursScolaire1')") == 'college.6e.maths'
    if getenv('IMAGES'):
        page.screenshot(path=Path(getenv('IMAGES')) / f'linux-{largeur}.png')
    bonne = 'pwd'
    choix = page.locator('#probleme').get_by_role('button', name=bonne, exact=True)
    choix.tap() if tactile else choix.click()
    page.wait_for_selector('#probleme .corrigeJeu')
    assert page.evaluate('progressionJeu.points()') == 10
    clic('#probleme .suite')
    print(largeur, 'mission réussie et passage au laboratoire', flush=True)
    page.wait_for_selector('#repere39[data-nom="Cyber"]')
    if getenv('IMAGES'):
        page.screenshot(path=Path(getenv('IMAGES')) / f'labo-{largeur}.png')
    avant = page.evaluate('progressionJeu.position()')
    if tactile:
        clic('#repere39')
    else:
        page.keyboard.press('f')
    page.wait_for_selector('#missions[open]')
    assert page.input_value('#sujetJeu') == 'info-hyg'
    if getenv('IMAGES'):
        page.screenshot(path=Path(getenv('IMAGES')) / f'cyber-{largeur}.png')
    clic('#missions [data-fermer]')
    assert avant == page.evaluate('progressionJeu.position()')
    print(largeur, 'Linux, défi cybersécurité et position OK', flush=True)
    clic('#planJeu')
    assert page.is_disabled('[data-salle="3"]')
    clic('[data-salle="2"]')
    clic('#repere39[data-nom="Activer"]')
    clic('.boutonServeur')
    assert page.evaluate('progressionJeu.points()') == 15
    clic('.boutonServeur')
    assert 'Coffre' in page.inner_text('#lieu')
    assert page.evaluate('progressionJeu.position().z < -20')
    clic('#planJeu')
    assert page.locator('#destinations button').count()==5
    clic('[data-salle="4"]')
    page.wait_for_selector('#repere39[data-nom="Projet web"]')
    assert 'Entreprise' in page.inner_text('#lieu')
    page.wait_for_selector('#reunion42')
    assert page.inner_text('#nom42') and page.inner_text('#ligne42')
    assert any('jeu/reunion.mp3' in r for r in jeux)
    clic('#pause42')
    assert page.get_attribute('#pause42','data-etat')=='pause'
    clic('#voix42')
    assert page.get_attribute('#voix42','data-muet')=='true'
    clic('#voix42')
    clic('#pause42')
    assert page.evaluate('progressionJeu.position().z>5.5')
    if getenv('IMAGES'):
        page.screenshot(path=Path(getenv('IMAGES')) / f'entreprise-{largeur}.png')
    clic('#repere39')
    page.wait_for_selector('#missions[open]')
    assert page.input_value('#sujetJeu')=='info-web'
    assert page.is_hidden('#reunion42')
    clic('#missions [data-fermer]')
    page.keyboard.press('b')
    page.wait_for_selector('#lieu:has-text("informatique")')
    clic('#bureau41')
    page.wait_for_selector('#lieu:has-text("Entreprise")')
    assert page.evaluate('progressionJeu.points()')==15
    print(largeur, 'plan, entreprise, projet web, B, retour et arrêt du décor OK',flush=True)
    assert not erreurs, erreurs
    print(largeur, 'serveurs, coffre, sauvegarde et WebGL2 OK', flush=True)
    contexte.close()


with sync_playwright() as pl:
    chrome = pl.chromium.launch(executable_path=which('chromium'),
                                args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-compositing'])
    for w in [390, 1280]:
        verifier(chrome, w, pl.devices['Pixel 5'])
    chrome.close()

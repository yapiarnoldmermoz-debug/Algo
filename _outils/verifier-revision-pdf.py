"""Parcours révision dans le lecteur. Lancer avec URL=http://localhost:8388/ et Playwright.
Profils de test jetables. Aucun document ni compte d’un utilisateur n’est utilisé.
"""
from os import getenv
from shutil import which
from playwright.sync_api import sync_playwright

BASE=getenv('URL','http://localhost:8388/').rstrip('/')+'/'


def verifier(chrome,largeur,pixel):
    tactile=largeur<600
    contexte=chrome.new_context(viewport=dict(width=largeur,height=812),locale='fr-FR',
        color_scheme='dark' if tactile else 'light',has_touch=tactile,is_mobile=tactile,
        user_agent=pixel['user_agent'] if tactile else None)
    t=contexte.new_page()
    t.set_default_timeout(35000)
    erreurs=[]
    t.on('pageerror',lambda e:erreurs.append(e.message[:150]))
    clic=t.tap if tactile else t.click
    def aller(url):
        t.goto(BASE+url,wait_until='domcontentloaded',timeout=50000)
    def ferme():
        clic('#lecture36 .fermer36')
        t.wait_for_selector('#lecture36',state='detached')
    def marque(note):
        clic('#signetsPDF')
        t.fill('#note36',note)
        clic('#enregistrer36')
        ferme()
    def creer():
        clic('#generer37')
        t.wait_for_selector('#resultat37 .principal37')
        assert t.evaluate("""()=>[document.documentElement,document.getElementById('lecture36'),
         document.querySelector('.defile37')].every(n=>n.scrollWidth<=n.clientWidth+1)""")
    def page(n):
        t.wait_for_function("n=>+document.getElementById('pagePDF').value===n",arg=n)
        t.wait_for_selector(f'[data-n="{n}"] canvas')
    def sauver():
        clic('#resultat37 .ligne37:nth-child(2) button:last-child')
    def cote():
        clic('.face-carte')
        clic('.choix-cartes .revoir')
    def quitter_serie():
        clic('.jeu-cartes .fermer-cartes')
        t.wait_for_selector('dialog.jeu-cartes',state='detached')
    aller('?cours=algo&chapitre=3&cartes=1&actualiser=37')
    t.wait_for_selector('dialog.jeu-cartes')
    assert 'TantQue' in t.text_content('.verso .enonce-carte')
    assert not t.locator('.source37').count()
    quitter_serie()
    t.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    aller('bibliotheque.html?livre=algo&page=3&actualiser=37')
    page(3)
    marque('TantQue teste la condition avant le premier tour.')
    clic('#plus')
    page(4)
    marque('Un indice repère une position.')
    clic('#reviserPDF')
    t.select_option('#portee37','signets')
    creer()
    assert t.locator('#resultat37 .idee37').count()==2
    assert t.locator('#resultat37 .page37').all_text_contents()==['Page 3','Page 4']
    assert '(6)' in t.inner_text('#resultat37 .principal37')
    assert 'chapitre=3' in t.locator('#resultat37 a').first.get_attribute('href')
    sauver()
    assert '(6)' in t.inner_text('#cartes37')
    clic('#resultat37 .principal37')
    assert 'boucle' in t.text_content('.recto .enonce-carte')
    clic('.source37')
    t.wait_for_selector('#lecture36',state='detached')
    page(3)
    clic('#reviserPDF')
    clic('#reprendre37')
    sauver()
    assert '(6)' in t.inner_text('#cartes37')
    print(largeur,'guides, marque-pages, fiche, source, reprise et dédoublonnage OK',flush=True)
    clic('#cartes37')
    clic('#ajout37')
    t.fill('#question37','Quand est évalué le test de TantQue ?')
    clic('#noteVersCarte37')
    assert 'avant le premier tour' in t.input_value('#reponse37')
    clic('#edition37 button[type=submit]')
    assert t.locator('#liste37 .idee37').count()==7
    clic('#lire37')
    cote()
    assert t.evaluate("()=>JSON.parse(stockage.getItem('revisions8')).some(x=>x.id.startsWith('pdf/guide-algo/lecteur/')&&x.echeance===x.depart+1)")
    quitter_serie()
    clic('#liste37 .action37 >> nth=0')
    t.fill('#question37','Est-ce que TantQue peut faire zéro tour ?')
    t.fill('#reponse37','Oui, si son test est faux dès le départ.')
    clic('#edition37 button[type=submit]')
    assert t.evaluate("()=>JSON.parse(stockage.getItem('revisions8')).length===0")
    ferme()
    contexte.set_offline(True)
    t.reload(wait_until='domcontentloaded')
    page(3)
    clic('#reviserPDF')
    clic('#cartes37')
    assert t.locator('#liste37 .idee37').count()==7
    assert 'zéro tour' in t.inner_text('#liste37')
    t.once('dialog',lambda d:d.dismiss())
    clic('#liste37 .retirer37 >> nth=0')
    assert t.locator('#liste37 .idee37').count()==7
    t.once('dialog',lambda d:d.accept())
    clic('#liste37 .retirer37 >> nth=0')
    assert t.locator('#liste37 .idee37').count()==6
    clic('#fiche37')
    t.select_option('#portee37','plage')
    t.fill('#debut37','5')
    t.fill('#fin37','2')
    clic('#generer37')
    assert 'fin' in t.inner_text('#statut37')
    t.fill('#debut37','1')
    creer()
    assert t.locator('#resultat37 .page37').all_text_contents()==['Page 1','Page 2']
    ferme()
    clic('#x')
    t.wait_for_function('()=>!!db')
    clic('#guides [data-livre="algo"] div button:first-child')
    t.wait_for_function('()=>docs.length===1')
    clic('#l .primary')
    page(1)
    clic('#reviserPDF')
    assert t.inner_text('#cartes37')=='Mes cartes'
    creer()
    sauver()
    assert t.evaluate("()=>!!stockage.getItem('cartes37/prive/1')")
    ferme()
    clic('#x')
    clic('#l button.danger')
    clic('#yes')
    t.wait_for_function('()=>docs.length===0')
    assert t.evaluate("()=>!stockage.getItem('cartes37/prive/1')&&!!stockage.getItem('cartes37/public/algo')")
    assert not erreurs,erreurs
    print(largeur,'carte personnelle, rappel, modification, plage, hors ligne et suppression privée OK',flush=True)
    contexte.close()


with sync_playwright() as p:
    chrome=p.chromium.launch(executable_path=which('chromium'),args=['--disable-webgl'])
    for largeur in (390,1366):
        verifier(chrome,largeur,p.devices['Pixel 5'])
    chrome.close()

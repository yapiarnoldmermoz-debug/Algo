"""Tests de lecture avec Playwright, sans compte ni fichier personnel.
Depuis la racine, servir le site en HTTP local, puis définir URL si besoin.
"""
from os import getenv
from pathlib import Path
from shutil import which
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

BASE = getenv('URL', 'http://localhost:8387/').rstrip('/') + '/bibliotheque.html'


def verifier(chrome, largeur, pixel):
    mobile = largeur < 600
    c = chrome.new_context(viewport=dict(width=largeur, height=820), locale='fr-FR',
                           color_scheme='dark' if mobile else 'light', has_touch=mobile,
                           is_mobile=mobile, user_agent=pixel['user_agent'] if mobile else None)
    t = c.new_page()
    t.set_default_timeout(30000)
    erreurs = []
    t.on('pageerror', lambda e: erreurs.append(e.message[:140]))
    clic = t.tap if mobile else t.click

    def ouvrir(suffixe='?livre=algo'):
        t.goto(BASE + suffixe, wait_until='domcontentloaded')
        t.wait_for_selector('#p canvas')
        assert t.evaluate('document.documentElement.scrollWidth<=innerWidth+1')

    def page(n):
        t.wait_for_function("n=>+document.querySelector('#pagePDF').value===n", arg=n)
        t.wait_for_selector(f'#p [data-n="{n}"] canvas')

    def fermer():
        clic('#x')
        t.wait_for_selector('#v', state='hidden')

    def quitter_outil():
        clic('#lecture36 .fermer36')
        t.wait_for_selector('#lecture36',state='detached')

    ouvrir()
    page(1)
    t.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    clic('#textePDF')
    t.wait_for_selector('#passage36 p')
    assert 'Séquences et variables' in t.inner_text('#passage36')
    clic('#grand36')
    assert t.evaluate("getComputedStyle(document.querySelector('#passage36')).fontSize") == '22px'
    clic('#apres36')
    t.wait_for_function("()=>document.getElementById('passage36').textContent.includes('Conditions')")
    clic('#copie36')
    page(2)
    if mobile:
        clic('#chercherPDF')
    else:
        t.keyboard.press('Control+f')
    t.fill('#requete36','sequences')
    clic('#form36 button')
    t.wait_for_function("()=>document.getElementById('compte36').textContent.includes('6 / 6')")
    assert 'Page 1' in t.inner_text('#resultats36')
    t.fill('#requete36','boucle')
    t.press('#requete36','Enter')
    t.wait_for_selector('#resultats36 strong:text-is("Page 3")')
    clic('#resultats36 .resultat36 >> nth=0')
    page(3)
    t.wait_for_selector('#p [data-n="3"] .repere36')
    note = "Réviser les boucles. Si i < n alors i ← i + 1"
    clic('#signetsPDF')
    t.fill('#note36',note)
    clic('#enregistrer36')
    assert t.inner_text('#signets36').endswith(note)
    with TemporaryDirectory() as tmp:
        with t.expect_download() as fichier:
            clic('#export36')
        chemin = Path(tmp)/'notes.txt'
        fichier.value.save_as(chemin)
        assert chemin.read_text().endswith('Page 3\n'+note)
    quitter_outil()
    clic('#plus')
    page(4)
    fermer()
    t.wait_for_selector('#guides [data-livre="algo"] .reprendre36')
    clic('#guides [data-livre="algo"] .ouvrirPDF')
    page(4)
    if not mobile:
        t.keyboard.press('ArrowRight')
        page(5)
        t.keyboard.press('ArrowLeft')
        page(4)
    t.reload(wait_until='domcontentloaded')
    page(4)
    clic('#signetsPDF')
    clic('#signets36 button.resultat36')
    page(3)
    clic('#signetsPDF')
    assert t.input_value('#note36')==note
    t.once('dialog',lambda d:d.dismiss())
    clic('.retirer36')
    assert t.is_visible('#signets36 .resultat36')
    quitter_outil()
    print(largeur,'texte, taille, recherche, surlignage, réouverture, marque-page et export OK',flush=True)
    ouvrir('?livre=algo&page=1')
    page(1)
    fermer()
    t.wait_for_function('()=>!!db')
    clic('#guides [data-livre="algo"] div button:first-child')
    t.wait_for_function('()=>docs.length===1')
    clic('#l .primary')
    page(1)
    clic('#signetsPDF')
    assert not t.is_visible('#signets36 .resultat36')
    t.fill('#note36','Ma note privée')
    clic('#enregistrer36')
    quitter_outil()
    clic('#plus')
    page(2)
    fermer()
    c.set_offline(True)
    t.reload(wait_until='domcontentloaded')
    t.wait_for_selector('#p canvas')
    fermer()
    clic('#ongletPrive')
    clic('#l .primary')
    page(2)
    clic('#signetsPDF')
    assert 'Ma note privée' in t.inner_text('#signets36')
    quitter_outil()
    fermer()
    clic('#l button.danger')
    clic('#yes')
    t.wait_for_function('()=>docs.length===0')
    assert t.evaluate("""()=>!stockage.getItem('signets36/prive/1')&&!stockage.getItem('page36/prive/1')
                       &&!!stockage.getItem('signets36/public/algo')""")
    clic('#ongletPublic')
    clic('#guides [data-livre="algo"] .ouvrirPDF')
    page(1)
    clic('#signetsPDF')
    t.once('dialog',lambda d:d.accept())
    clic('.retirer36')
    assert not t.is_visible('#signets36 .resultat36')
    quitter_outil()
    fermer()
    print(largeur,'page imposée, copie privée séparée, suppression et lecture hors connexion OK',flush=True)
    assert not erreurs, erreurs
    c.close()


with sync_playwright() as pl:
    navigateur=pl.chromium.launch(executable_path=which('chromium'),args=['--disable-webgl'])
    for w in [390,1366]:
        verifier(navigateur,w,pl.devices['Pixel 5'])
    navigateur.close()

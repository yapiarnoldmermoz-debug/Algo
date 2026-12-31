"""Depuis la racine, lancer python3 -m http.server 8350 --bind 127.0.0.1
puis python3 _outils/verifier-decors.py. Nécessite Playwright et Chromium.
URL permet aussi de tester sur un hébergement HTTPS, avec des profils temporaires.
"""
from json import load
from os import getenv
from shutil import which
from playwright.sync_api import sync_playwright

BASE = getenv('URL', 'http://127.0.0.1:8350/').rstrip('/') + '/'
ANIM = 'getComputedStyle(document.querySelector("#fond26 i")).animationName'


def verifier(navigateur, largeur, pixel):
    tactile = largeur < 600
    options = dict(viewport=dict(width=largeur, height=836), is_mobile=tactile,
                   has_touch=tactile, locale='fr-FR', reduced_motion='no-preference')
    if tactile:
        options['user_agent'] = pixel['user_agent']
    contexte = navigateur.new_context(**options)
    page = contexte.new_page()
    erreurs = []
    page.on('pageerror', lambda e: erreurs.append(e.message))
    page.set_default_timeout(12000)
    cliquer = page.tap if tactile else page.click
    bouton = '#prefs [name=mouvement]'

    def ouvrir(chemin, decor):
        page.goto(BASE + chemin, wait_until='domcontentloaded', timeout=30000)
        page.wait_for_selector(f'html[data-decor="{decor}"]')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), chemin

    def choisir(decor):
        cliquer(f'#prefs [name=decor][value={decor}]')
        assert page.evaluate('document.documentElement.dataset.decor') == decor

    ouvrir('?apparence=1', 'cosmos')
    page.wait_for_selector('#prefs[open]')
    assert page.locator('#prefs [name=decor]').count() == 6
    choisir('classique')
    assert page.is_disabled(bouton) and not page.is_visible('#fond26')
    choisir('ocean')
    assert page.evaluate(ANIM) == 'air26'
    cliquer('#prefs .pref-titre button')
    page.wait_for_selector('html[data-decor=cosmos]')
    cliquer('#reglages')
    choisir('sakura')
    cliquer(bouton)
    page.select_option('#prefs [name=theme]', 'sombre')
    cliquer('#prefs .pref-ok')
    page.reload(wait_until='domcontentloaded')
    assert not page.is_visible('#prefs')
    assert page.is_visible('html.nuit[data-decor=sakura] #fond26')
    assert page.evaluate(ANIM) == 'none' and page.evaluate('optionsAlgo.animation')
    ouvrir('profil.html#sauvegarde', 'sakura')
    with page.expect_download() as fichier:
        cliquer('#exporter')
    with open(fichier.value.path(), encoding='utf-8') as contenu:
        pref = load(contenu)['contenu']['donnees']['preferences7']
    assert pref['decor'] == 'sakura' and not pref['mouvement'] and pref['couleur'] == 'accord'
    print(largeur, 'Aperçu, annulation, sauvegarde et export OK', flush=True)

    cliquer('#reglages')
    cliquer(bouton)
    choisir('foret')
    cliquer('#prefs .pref-ok')
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_selector('html.pause26')
    assert page.evaluate(ANIM) == 'none'
    cliquer('#reglages')
    assert page.is_disabled(bouton)
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_selector('html:not(.pause26)')
    choisir('horizon')
    cliquer('#prefs .pref-ok')
    position = 'getComputedStyle(document.querySelector("#fond26 i")).transform'
    debut = page.evaluate(position)
    page.wait_for_timeout(360)
    assert debut != page.evaluate(position)
    ouvrir('cours-thermodynamique.html', 'horizon')
    cliquer('#concentrer')
    assert not page.is_visible('#fond26')
    cliquer('#concentrer')
    assert page.is_visible('#fond26')
    for chemin in ['?editeur=py', 'devoirs.html', 'communaute.html', 'bibliotheque.html',
                   'cours-espaces-vectoriels.html', 'cours-raisonnements.html',
                   'parcours.html', 'iles-du-vent/index.html']:
        ouvrir(chemin, 'horizon')
    print(largeur, 'Mouvement, réduction des animations, concentration et navigation OK', flush=True)

    ouvrir('', 'horizon')
    assert page.evaluate('''Promise.race([navigator.serviceWorker.ready.then(()=>true),
        new Promise(r=>setTimeout(()=>r(false),30000))])''')
    assert page.evaluate('''async () => (await Promise.all(
        ['cosmos','ocean','foret','horizon','sakura'].flatMap(d =>
        ['', '-motifs'].map(s => caches.match('decors/'+d+s+'.svg'))))).every(r => r?.ok)''')
    contexte.set_offline(True)
    ouvrir('bibliotheque.html', 'horizon')
    cliquer('#reglages')
    choisir('ocean')
    cliquer('#prefs .pref-ok')
    ouvrir('', 'ocean')
    assert page.evaluate(ANIM) == 'air26'
    assert not erreurs, erreurs
    print(largeur, 'Décors disponibles hors connexion OK', flush=True)
    contexte.close()


with sync_playwright() as api:
    chrome = api.chromium.launch(executable_path=which('chromium'), args=['--disable-webgl'])
    for taille in [390, 1366]:
        verifier(chrome, taille, api.devices['Pixel 5'])
    chrome.close()

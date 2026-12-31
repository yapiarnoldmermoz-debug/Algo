"""Tester les décors d’animé avec Playwright et Chromium.
Depuis la racine du site, lancer python3 -m http.server 8350 --bind 127.0.0.1
puis python3 _outils/verifier-portraits.py. URL permet de cibler un déploiement.
Chaque appareil utilise un profil de navigateur temporaire, privé et vide.
"""
import json
import os
from shutil import which
from playwright.sync_api import sync_playwright

BASE = os.environ.get('URL', 'http://127.0.0.1:8350/').rstrip('/') + '/'


def tester(chrome, largeur, android):
    mobile = largeur < 600
    config = dict(viewport={'width': largeur, 'height': 826}, is_mobile=mobile,
                  has_touch=mobile, locale='fr-FR')
    if mobile:
        config['user_agent'] = android['user_agent']
    contexte = chrome.new_context(**config)
    t = contexte.new_page()
    t.set_default_timeout(14000)
    choix = t.tap if mobile else t.click
    erreurs, images = [], set()
    t.on('pageerror', lambda e: erreurs.append(e.message))
    t.on('request', lambda r: images.add(r.url) if '/decors/anime/' in r.url else None)

    def aller(chemin):
        t.goto(BASE + chemin, wait_until='domcontentloaded', timeout=35000)
        assert t.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), chemin

    def actif(code):
        t.wait_for_selector(f'html[data-decor="{code}"]')

    def carte(n):
        choix(f'#liste27 [data-code="anime-{n:03}"]')

    aller('')
    actif('cosmos')
    assert not images
    choix('#reglages')
    choix('#ouvrir27')
    t.wait_for_selector('#liste27 button:enabled')
    assert t.locator('#liste27 button').count() == 12
    assert t.evaluate('document.querySelector("#liste27 i").offsetHeight') >= 80
    assert t.locator('#filtre27 option').count() == 18
    assert t.evaluate("portraits27.chercher('','').length") == 237
    assert len(images) <= 12
    choix('#apres27')
    assert t.inner_text('#page27').startswith('2 /')
    choix('#avant27')
    t.fill('#recherche27', 'Itachi Uchiha')
    assert t.locator('#liste27 button').count() == 2
    carte(2)
    actif('anime-002')
    assert t.locator('#source27').get_attribute('href').startswith('https://www.tv-tokyo.co.jp/')
    if mobile:
        choix('#fermer27')
    else:
        t.keyboard.press('Escape')
    actif('cosmos')
    assert t.is_visible('#prefs[open]')
    choix('#prefs .pref-titre button')
    print(largeur, 'Galerie, pagination, recherche et annulation OK', flush=True)
    aller('?apparence=anime&actualiser=29')
    for groupe, serie, total, mot, numero, domaine in [
        (13, 'One Piece', 19, 'Mugiwara', 159, 'opflag.bn-ent.net'),
        (14, 'Tokyo Ghoul', 21, 'Kaneki masque', 178, 'www.marv.jp'),
        (15, 'Sakamoto Days', 18, 'Taro', 199, 'sakamotodays.jp'),
        (16, 'Tokyo Revengers', 21, 'Manjiro', 217, 'tokyo-revengers-anime.com'),
    ]:
        assert t.evaluate("g=>portraits27.chercher('',g).length", str(groupe)) == total
        t.fill('#recherche27', mot)
        t.select_option('#filtre27', str(groupe))
        carte(numero)
        actif(f'anime-{numero:03}')
        assert t.inner_text('#serie27') == serie
        assert t.get_attribute('#source27', 'href').startswith(f'https://{domaine}/')
        assert t.evaluate('document.querySelector("#portraits27").scrollWidth <= innerWidth')
    t.fill('#recherche27', 'Takemichi blond')
    carte(237)
    choix('#appliquer27')
    t.reload(wait_until='domcontentloaded')
    actif('anime-237')
    t.wait_for_function("caches.match('decors/anime/237.webp').then(r=>!!r?.ok)", timeout=35000)
    contexte.set_offline(True)
    aller('bibliotheque.html')
    actif('anime-237')
    assert t.evaluate("""async()=>{const i=new Image();i.src='decors/anime/237.webp';
        await i.decode();return i.naturalWidth>0}""")
    contexte.set_offline(False)
    print(largeur, 'Quatre nouvelles séries, alias et dernier portrait hors ligne OK', flush=True)
    aller('?apparence=anime&actualiser=29')
    t.select_option('#filtre27', '2')
    t.fill('#recherche27', 'Killua')
    assert t.locator('#liste27 button').count() == 1
    carte(52)
    t.fill('#recherche27', 'absent')
    assert t.is_disabled('#appliquer27')
    t.fill('#recherche27', '')
    t.select_option('#filtre27', '1')
    carte(37)
    choix('#appliquer27')
    assert t.locator('dialog[open]').count() == 0
    t.reload(wait_until='domcontentloaded')
    actif('anime-037')
    assert not t.is_visible('#prefs')
    assert t.evaluate('getComputedStyle(document.querySelector(".tete-parcours"),"::before").backgroundImage.includes("037.webp")')
    assert t.evaluate('getComputedStyle(document.querySelector("#fond26"),"::before").backgroundImage.includes("037.webp")')
    assert t.evaluate('getComputedStyle(document.querySelector(".tete-parcours"),"::before").animationName') == 'none'
    choix('#reglages')
    assert t.is_disabled('#prefs [name=mouvement]')
    t.select_option('#prefs [name=theme]', 'sombre')
    choix('#prefs .pref-ok')
    aller('profil.html#sauvegarde')
    actif('anime-037')
    assert t.is_visible('html.nuit')
    with t.expect_download() as fichier:
        choix('#exporter')
    chemin = fichier.value.path()
    with chemin.open(encoding='utf-8') as f:
        pref = json.load(f)['contenu']['donnees']['preferences7']
    assert pref['decor'] == 'anime-037' and pref['theme'] == 'sombre'
    choix('#reglages')
    choix('#prefs [name=decor][value=ocean]')
    choix('#prefs .pref-ok')
    actif('ocean')
    t.set_input_files('#choixSauve', {'name': 'test.json', 'mimeType': 'application/json', 'buffer': chemin.read_bytes()})
    with t.expect_navigation(wait_until='domcontentloaded'):
        choix('#confirmerImport')
    actif('anime-037')
    print(largeur, 'Validation, mode sombre, export et restauration OK', flush=True)
    aller('')
    assert t.evaluate('''Promise.race([navigator.serviceWorker.ready.then(()=>true),
        new Promise(r=>setTimeout(()=>r(false),30000))])''')
    assert t.evaluate("caches.match('decors/anime/037.webp').then(r=>!!r?.ok)")
    contexte.set_offline(True)
    for page in ['bibliotheque.html', 'cours-thermodynamique.html', 'devoirs.html', '']:
        aller(page)
        actif('anime-037')
        assert t.evaluate('''async()=>{const i=new Image();i.src='decors/anime/037.webp';await i.decode();return i.naturalWidth}''') == 750
    choix('#reglages')
    choix('#prefs [name=decor][value=classique]')
    choix('#prefs .pref-ok')
    actif('classique')
    assert not t.is_visible('#fond26')
    assert not erreurs, erreurs
    print(largeur, 'Décor disponible hors ligne et retour au thème classique OK', flush=True)
    contexte.close()


with sync_playwright() as api:
    moteur = api.chromium.launch(executable_path=which('chromium'), args=['--disable-webgl'])
    for taille in (390, 1366):
        tester(moteur, taille, api.devices['Pixel 5'])
    moteur.close()

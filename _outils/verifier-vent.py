"""Tests des fonds animés en profil temporaire. Lancer comme verifier-portraits.py."""
import json
import os
from shutil import which
from playwright.sync_api import sync_playwright

base = os.getenv("URL", "http://127.0.0.1:8350/").rstrip('/') + '/'


def tester(moteur, largeur, pixel):
    tactile = largeur < 600
    contexte = moteur.new_context(viewport={"width": largeur, "height": 820},
                                   locale='fr-FR', is_mobile=tactile, has_touch=tactile,
                                   user_agent=pixel['user_agent'] if tactile else None)
    t = contexte.new_page()
    t.set_default_timeout(20000)
    choix = t.tap if tactile else t.click
    erreurs, requetes = [], []
    t.on("pageerror", lambda err: erreurs.append(err.message))
    t.on("request", lambda req: requetes.append(req.url) if req.url.endswith('itachi-vent.mp4?v=30') else None)

    def ouvrir(chemin):
        t.goto(base + chemin, wait_until="domcontentloaded", timeout=40000)
        assert t.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), chemin

    def joue(cible):
        t.wait_for_selector(cible + ' video.film29')
        t.wait_for_function("""sel=>{
            const v=document.querySelector(sel+' video.film29');
            return v && v.muted && v.loop && v.playsInline && !v.paused && v.currentTime>.12 &&
              v.videoWidth>0 && getComputedStyle(v).transform==='none'
        }""", arg=cible)

    ouvrir('?apparence=anime&actualiser=30')
    choix('#liste27 [data-code=anime-002]')
    assert not requetes
    choix('#vent27')
    joue('#plein29')
    assert t.locator('video.film29').count() == 1
    choix('#fin29')
    joue('#prefs')
    choix('#prefs .pref-titre button')
    t.wait_for_selector('html[data-decor=cosmos]')
    assert not t.locator('video.film29').count()
    print(largeur, 'Aperçu depuis la galerie et annulation OK')

    ouvrir('?apparence=itachi&actualiser=30')
    joue('#plein29')
    choix('#sauver29')
    joue('.tete-parcours')
    joue('#fond26')
    assert not t.locator('dialog[open]').count()
    assert t.evaluate("optionsAlgo.decor==='itachi-vent'")
    t.emulate_media(reduced_motion="reduce")
    t.wait_for_selector('html.pause26')
    assert t.locator('video.film29').count() == 0
    t.emulate_media(reduced_motion="no-preference")
    joue('#fond26')
    choix('#reglages')
    choix('[name=mouvement]')
    assert t.locator('video.film29').count() == 0
    choix('[name=mouvement]')
    choix('#prefs .pref-ok')
    joue('.tete-parcours')
    print(largeur, 'Fond, bandeau, lecture silencieuse et arrêt du mouvement OK')

    t.wait_for_function("()=>caches.match('decors/itachi-vent.mp4?v=30').then(r=>!!r?.ok)", timeout=42000)
    contexte.set_offline(True)
    ouvrir('cours-thermodynamique.html')
    joue('#fond26')
    choix('#concentrer')
    t.wait_for_selector('video.film29', state='detached')
    choix('#concentrer')
    joue('#fond26')
    ouvrir('profil.html#sauvegarde')
    joue('#fond26')
    with t.expect_download() as export:
        choix('#exporter')
    contenu = json.loads(export.value.path().read_text())
    assert contenu['contenu']['donnees']['preferences7']['decor'] == 'itachi-vent'
    ouvrir('bibliotheque.html')
    joue('#fond26')
    ouvrir('')
    joue('.tete-parcours')
    print(largeur, 'Mode hors ligne, concentration et sauvegarde OK')

    choix('#reglages')
    choix('[name=decor][value=vent]')
    choix('#prefs .pref-ok')
    assert not t.locator('video.film29').count()
    style = 'getComputedStyle(document.querySelector(".tete-parcours"),"::before").backgroundImage'
    assert 'ayo-vent.svg' in t.evaluate(style)
    t.emulate_media(reduced_motion="reduce")
    t.wait_for_selector('html.pause26')
    assert 'ayo.svg' in t.evaluate(style)
    assert not erreurs, erreurs
    print(largeur, 'Ayo animé et version fixe OK')
    contexte.close()


with sync_playwright() as api:
    navigateur = api.chromium.launch(executable_path=which('chromium'), args=['--disable-webgl'])
    for largeur in (390, 1366):
        tester(navigateur, largeur, api.devices['Pixel 5'])
    navigateur.close()

"""Tests en profil temporaire avec Chromium, Playwright et ffmpeg. Voir verifier-portraits.py."""
import os
import subprocess
import tempfile
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

BASE = os.getenv("URL", "http://127.0.0.1:8350/").rstrip('/') + '/'


def verifier(chrome, largeur, pixel, mire):
    tactile = largeur < 600
    options = dict(viewport={'width': largeur, 'height': 820},
                   is_mobile=tactile, has_touch=tactile, locale='fr-FR')
    if tactile:
        options['user_agent'] = pixel['user_agent']
    contexte = chrome.new_context(**options)
    t = contexte.new_page()
    t.set_default_timeout(18000)
    choix = t.tap if tactile else t.click
    erreurs, envois = [], []
    t.on('pageerror', lambda e: erreurs.append(e.message))
    t.on('request', lambda r: envois.append(r.method) if r.method not in ('GET', 'HEAD', 'OPTIONS') else None)

    def galerie():
        choix('#reglages')
        choix('#ouvrir27')

    def voir(n):
        choix(f'#liste27 [data-code="anime-{n:03}"]')
        choix('#fond27')
        t.wait_for_selector('#apercu31[open] #importer31:enabled')
        assert t.evaluate('apercu31.scrollWidth <= apercu31.clientWidth+1')
        assert t.evaluate("apercu31.classList.contains('clip31') || getComputedStyle(apercu31.querySelector('.affiche31')).backgroundImage.includes('series/')")

    def video():
        t.wait_for_function("""() => ['.tete-parcours','#fond26'].every(s=>{
            const v=document.querySelector(s+' video.film29');
            return v && v.muted && !v.hidden && !v.paused && v.currentTime>0 && v.src.startsWith('blob:')
        })""")
        assert t.evaluate("getComputedStyle(document.querySelector('.tete-parcours'),'::before').display==='none'")

    t.goto(BASE+'?apparence=anime&actualiser=33', wait_until='domcontentloaded', timeout=42000)
    voir(159)
    assert t.evaluate("""()=>{
      const liste=portraits27.chercher('','');
      return liste.length===237 && new Set(liste.map(p=>p.horizon)).size===17 &&
        liste.every(p=>CSS.supports('background','url(x) '+p.affiche+' no-repeat') && !p.affiche.includes('NaN'));
    }""")
    t.set_input_files('#fichier31', dict(name='invalide.mp4', mimeType='video/mp4', buffer=b'invalide'))
    t.wait_for_selector('#etat31:not(:empty)')
    assert not t.is_visible('#video31')
    t.set_input_files('#fichier31', mire)
    t.wait_for_selector('#apercu31.clip31')
    t.wait_for_function("() => !video31.paused && video31.currentTime>0 && video31.muted")
    choix('#pause31')
    assert t.evaluate('video31.paused')
    choix('#appliquer31')
    video()
    print(largeur, 'Catalogue, fichier invalide, aperçu, pause et enregistrement OK')
    t.goto(BASE, wait_until='domcontentloaded')
    video()
    t.emulate_media(reduced_motion='reduce')
    t.wait_for_selector("video.film29", state="detached")
    t.emulate_media(reduced_motion='no-preference')
    video()
    galerie()
    assert t.locator('#liste27 .locale31').count() == 1
    voir(37)
    assert t.is_hidden('#video31') and t.is_hidden('#retirer31')
    t.set_input_files('#fichier31', mire)
    t.wait_for_selector('#apercu31.clip31')
    choix('#retour31')
    choix('#appliquer27')
    t.wait_for_selector('html[data-decor=anime-037]')
    assert not t.locator('video.film29').count()
    galerie()
    voir(159)
    t.wait_for_selector('#apercu31.clip31')
    t.set_input_files('#fichier31', mire)
    t.wait_for_selector('#retirer31:text("Annuler")')
    t.once('dialog', lambda d: d.dismiss())
    choix('#appliquer31')
    assert t.is_visible('#apercu31')
    t.once('dialog', lambda d: d.accept())
    choix('#appliquer31')
    video()
    print(largeur, 'Isolation des personnages, annulation, remplacement et mouvements réduits OK')
    t.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    t.wait_for_function("() => caches.match('decors/series/13.svg').then(r=>!!r?.ok)", timeout=55000)
    contexte.set_offline(True)
    t.reload(wait_until='domcontentloaded')
    video()
    galerie()
    voir(159)
    t.once('dialog', lambda d: d.accept())
    choix('#retirer31')
    t.wait_for_selector('#apercu31:not(.clip31) #appliquer31:enabled')
    choix('#appliquer31')
    t.reload(wait_until='domcontentloaded')
    t.wait_for_selector('html[data-decor=anime-159]')
    assert t.evaluate("fondsPrives31.lire('anime-159').then(blob=>!blob)")
    assert not t.locator('video.film29').count()
    contexte.set_offline(False)
    t.goto(BASE+'?apparence=anime-037&actualiser=33',wait_until='domcontentloaded')
    t.wait_for_selector('#apercu31[open] #importer31:enabled')
    assert 'Gojo' in t.inner_text('#titre31')
    assert t.evaluate("optionsAlgo.decor==='anime-159'")
    choix('#retour31')
    choix('#fermer27')
    choix('#prefs .pref-titre button')
    t.wait_for_selector('html[data-decor=anime-159]')
    print(largeur, 'Lien direct, fermeture et conservation du choix OK')
    assert not erreurs, erreurs
    assert not envois, envois
    print(largeur, 'Relecture hors ligne, retrait confirmé, retour au portrait fixe sans envoi OK')
    contexte.close()


with tempfile.TemporaryDirectory() as dossier, sync_playwright() as api:
    mire = Path(dossier) / 'mire.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'testsrc2=size=360x640:rate=12:duration=3',
                    '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', str(mire)], check=True)
    navigateur = api.chromium.launch(executable_path=which('chromium'), args=['--disable-webgl'])
    for largeur in (390, 1366):
        verifier(navigateur, largeur, api.devices['Pixel 5'], mire)
    navigateur.close()

"""Test de reprise et de personnalisation sur PC et en émulation Android.
Lancer un serveur HTTP local puis URL=http://localhost:8385/ python _outils/verifier-usages.py
"""
from os import getenv
from shutil import which
from playwright.sync_api import sync_playwright

base = getenv("URL", "http://localhost:8385/").rstrip('/') + '/'


def verifier(navigateur, largeur, mobile):
    tactile = largeur < 600
    contexte = navigateur.new_context(viewport=dict(width=largeur, height=825), locale="fr-FR",
                                      has_touch=tactile, is_mobile=tactile,
                                      user_agent=mobile['user_agent'] if tactile else None)
    t = contexte.new_page()
    t.set_default_timeout(24000)
    erreurs = []
    t.on('pageerror', lambda e: erreurs.append(e.message[:160]))
    clic = t.tap if tactile else t.click

    def aller(page):
        t.goto(base + page, wait_until='domcontentloaded', timeout=40000)
        assert t.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), page

    def mouvements(sel):
        return t.evaluate("""async sel=>{
         const el=document.querySelector(sel+' .air34');
         if(!el || !el.offsetWidth)return [];
         const materiel=()=>Array.from(el.children,v=>getComputedStyle(v).transform);
         await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
         const depart=materiel();await new Promise(r=>setTimeout(r,500));
         const fin=materiel();
         return fin.filter((v,i)=>v!==depart[i])
        }""", sel)

    aller('?apparence=anime-159&actualiser=34')
    t.wait_for_selector('#apercu31[open] #meteo31')
    for mode in ['lueurs', 'feuilles', 'pluie', 'mer', 'petales', 'etoiles']:
        t.select_option('#meteo31', mode)
        assert len(mouvements('#apercu31')) >= 6, mode
    clic('#pause31')
    t.wait_for_timeout(180)
    assert not mouvements('#apercu31')
    clic('#pause31')
    clic('#appliquer31')
    t.reload(wait_until='domcontentloaded')
    assert t.evaluate("document.documentElement.dataset.meteo") == 'etoiles'
    assert mouvements('.tete-parcours') and mouvements('#fond26')
    clic('#reglages')
    clic('#prefs [name=mouvement]')
    clic('#prefs .pref-ok')
    assert not mouvements('#fond26')
    clic('#reglages')
    clic('#prefs [name=mouvement]')
    clic('#prefs .pref-ok')
    assert mouvements('#fond26')
    t.emulate_media(reduced_motion='reduce')
    t.wait_for_selector('html.pause26')
    assert not mouvements('#fond26')
    t.emulate_media(reduced_motion='no-preference')
    t.wait_for_selector('html:not(.pause26)')
    print(largeur, "Six effets, pause, reprise, persistance et mouvements réduits OK")

    aller('?cours=algo&chapitre=1&exercice=1')
    t.fill('#essai','Début\nÉcrire(123456789)\nFin')
    sujet = t.evaluate('JSON.stringify(document.querySelector("#atelier").sujet)')
    clic('#verifier')
    t.wait_for_selector('#verdict[data-issue=erreur]')
    assert t.evaluate("exercices.lire()[0].erreur")
    clic('#autre')
    assert t.input_value('#essai') == ''
    t.fill('#essai', 'Deuxième essai')
    t.evaluate("document.querySelector('[data-ch=\"2\"]').click()")
    assert 'chapitre=3' in t.url
    t.reload(wait_until='domcontentloaded')
    assert t.inner_text('#lecon h1') == 'Boucles'
    t.go_back()
    t.wait_for_selector('#lecon h1:text("Séquences")')
    assert t.input_value('#essai') == 'Deuxième essai'
    t.go_forward()
    t.wait_for_selector('#lecon h1:text("Boucles")')
    clic('#mesEssais34')
    clic('.filtres34 button:text("À corriger")')
    assert t.locator('.ligne34').count() == 1
    clic('.ligne34 a')
    t.wait_for_selector('#essai')
    assert t.input_value('#essai') == 'Début\nÉcrire(123456789)\nFin'
    assert sujet == t.evaluate('JSON.stringify(document.querySelector("#atelier").sujet)')
    print(largeur, "Réponse et sujet identiques, historique et changement d’exercice OK")
    aller('?cours=proba&chapitre=1&exercice=1')
    solution = t.evaluate("document.querySelector('#atelier').sujet.ans")
    t.fill('#essai', solution)
    assert t.evaluate("exercices.lire().length") == 3
    clic('#verifier')
    t.wait_for_selector('#verdict[data-issue=ok]')
    assert t.evaluate("exercices.lire().length") == 2
    aller('profil.html')
    clic('#chercherSite')
    t.fill('#rechercheSite input','boucle python')
    clic('.filtresRecherche button:text("Exercices")')
    assert t.locator('.resultats9 a').count() == 1
    t.focus('#rechercheSite input')
    t.keyboard.press('ArrowDown')
    t.keyboard.press('Enter')
    t.wait_for_selector('#lecon h1:text("Boucles")')
    assert 'cours=py' in t.url and 'exercice=1' in t.url
    t.fill('#essai','print(5)')
    t.reload(wait_until='domcontentloaded')
    assert t.input_value('#essai') == 'print(5)'
    clic('#mesEssais34')
    t.once('dialog', lambda d: d.dismiss())
    clic('.ligne34 button:first-of-type')
    assert t.locator('.ligne34').count() == 3
    t.once('dialog', lambda d: d.accept())
    clic('.ligne34 button:first-of-type')
    assert t.locator('.ligne34').count() == 2
    clic('#sortir34')
    assert t.input_value('#essai') == ''
    print(largeur,"Correction, recherche, clavier et suppression après confirmation OK")
    t.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    contexte.set_offline(True)
    aller('?outil=exercices')
    t.wait_for_selector('#mesEx34[open]')
    assert t.locator('.ligne34').count() == 2
    clic('.ligne34.erreur34 a')
    t.wait_for_selector('#essai')
    assert t.input_value('#essai').startswith('Début')
    assert mouvements('#fond26')
    assert not erreurs, erreurs[:3]
    print(largeur, "Réouverture et effets hors ligne OK")
    contexte.close()


with sync_playwright() as api:
    chrome = api.chromium.launch(executable_path=which('chromium'), args=['--disable-webgl'])
    for w in (390, 1366):
        verifier(chrome, w, api.devices['Pixel 5'])
    chrome.close()

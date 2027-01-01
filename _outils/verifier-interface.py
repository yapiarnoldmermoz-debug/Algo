"""Tests sur des profils Chromium temporaires. URL=http://localhost:8389/ python _outils/verifier-interface.py"""
from os import getenv
from shutil import which
from playwright.sync_api import sync_playwright

BASE = getenv("URL", "http://localhost:8389/").rstrip("/") + "/"


def verifier(browser, width, pixel):
    mobile = width < 600
    context = browser.new_context(
        viewport=dict(width=width, height=810), locale="fr-FR", is_mobile=mobile,
        has_touch=mobile, user_agent=pixel["user_agent"] if mobile else None,
        color_scheme="dark" if mobile else "light")
    page = context.new_page()
    page.set_default_timeout(15000)
    erreurs = []
    page.on("pageerror", lambda e: erreurs.append(str(e)[:160]))
    clic = page.tap if mobile else page.click

    def ouvrir(route):
        page.goto(BASE+route, wait_until="domcontentloaded", timeout=40000)

    def largeur():
        assert page.evaluate("""[document.documentElement,...document.querySelectorAll('#guide38 .corps38')]
            .every(x=>x.scrollWidth <= x.clientWidth + 1)""")

    def fermer():
        clic("#guide38 .haut38 button")
        page.wait_for_selector("#guide38", state="detached")

    ouvrir("profil.html?actualiser=41")
    assert page.locator('.mon-cursus a[href="parcours.html"]').count()==(0 if mobile else 1)
    ouvrir("?actualiser=41")
    page.wait_for_selector(".modes38")
    assert page.is_visible("#ouvrirParcours3d") != mobile and page.is_hidden("#plus38")
    largeur()
    assert page.locator('#navJeu').count() == (0 if mobile else 1)
    clic("[data-interface38=simple]")
    assert page.is_hidden("#outils38") and page.is_hidden("#fond26")
    assert page.evaluate("optionsAlgo.decor==='cosmos' && optionsAlgo.simple")
    largeur()
    clic("#plus38")
    assert page.is_visible("#ouvrirParcours3d") != mobile
    clic("#plus38")
    clic("[data-choix=college]")
    clic("[data-choix='6e']")
    clic("[data-choix=maths]")
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector("html.simple38 #plus38")
    assert "Maths" in page.inner_text("h1")
    if mobile:
        assert page.locator('a[href="parcours.html"]').count()==0
    ouvrir("bibliotheque.html?actualiser=41")
    page.wait_for_selector("html.simple38 #reglages")
    clic("#reglages")
    assert page.is_checked("#prefs input[name=simple]")
    clic("#prefs input[name=simple]")
    clic("#prefs .pref-ok")
    page.wait_for_selector("html[data-decor=cosmos]:not(.simple38)")
    clic("#chercherSite")
    page.fill("#rechercheSite input", "chercheur")
    if mobile:
        assert not page.locator('.resultats9 a[href="parcours.html"]').count()
    else:
        page.wait_for_selector('.resultats9 a[href="parcours.html"]')
    page.fill("#rechercheSite input", "seance guidee")
    clic(".resultats9 a[href*=seance]")
    page.wait_for_selector("#guide38[open]")
    assert page.is_hidden("#nouveau38")
    assert page.evaluate("!optionsAlgo.simple")
    print(width, "choix de l’interface, outils, classe, décor et recherche OK")
    total = page.evaluate("""()=>Object.entries(BOOK).reduce((s,[c,v])=>{
      v.forEach((_,i)=>{
       if(!DETAIL[c][i][2].trim() || !casConcrets[c][i][3].length ||
          !cartesChapitre(c,i).every(k=>k.q.trim() && k.r.trim()))throw Error(c+i)
      });return s+v.length;
    },0)""")
    print(width, total, "chapitres avec rappel, exemple et défi")
    page.select_option("#matiere38", "algo")
    page.select_option("#chapitre38", "2")
    clic("#lancer38")
    assert page.inner_text("#titre38") == "Boucles"
    clic("#guide38 summary")
    largeur()
    clic("#suite38")
    clic("#suite38")
    assert page.locator(".lignes38 p").count() == 1
    clic("#retour38")
    assert page.locator(".lignes38 p").count() == 0
    clic("#suite38")
    fermer()
    assert "Boucles" in page.inner_text("#seance")
    page.reload(wait_until="domcontentloaded")
    clic("#seance")
    assert page.is_visible("#nouveau38") and "2/4" in page.inner_text("#lancer38")
    clic("#lancer38")
    assert page.locator(".lignes38 p").count() == 1
    for _ in range(20):
        if page.is_visible("#essai38"):
            break
        clic("#suite38")
    assert page.is_disabled("#suite38") and page.is_hidden("#guide38 .retour38")
    page.fill("#essai38", "  ")
    assert page.is_disabled("#suite38")
    page.fill("#essai38", "ma tentative locale")
    clic("#suite38")
    assert page.is_visible("#guide38 .retour38") and page.is_disabled("#suite38")
    assert page.evaluate("!JSON.stringify(localStorage).includes('ma tentative locale')")
    largeur()
    clic("#revoir38")
    clic("#suite38")
    clic("[data-rep38='1']")
    assert page.is_visible(".rate38") and page.is_visible(".juste38")
    page.evaluate("""Promise.allSettled([...document.querySelectorAll('#guide38 .options38 button')]
                  .flatMap(b=>b.getAnimations().map(a=>a.finished))).then(()=>true)""")
    assert page.evaluate("getComputedStyle(document.querySelector('.rate38')).backgroundColor!==getComputedStyle(document.querySelector('.juste38')).backgroundColor")
    assert page.inner_text("#verdict38 p").strip()
    largeur()
    clic("#suite38")
    assert page.evaluate("""()=>{const l=JSON.parse(stockage.getItem('revisions8'));
      return l.length===2 && l.every(x=>x.echeance===x.depart+1 && x.fautes===1)
        && !stockage.getItem('seance38')}""")
    clic("#guide38 a.suite38")
    page.wait_for_selector("#lecon #atelier #essai")
    assert page.inner_text("#lecon h1") == "Boucles"
    print(width, "reprise après fermeture, correction, rappels à J+1 et exercice OK")
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    context.set_offline(True)
    ouvrir("?cours=web&chapitre=1")
    clic("#seance")
    assert page.inner_text("#titre38") == page.inner_text("#lecon h1")
    assert not page.locator("#guide38 script").count()
    for _ in range(20):
        if page.is_visible("#essai38"):
            break
        clic("#suite38")
    page.fill("#essai38", "<p>un essai</p>")
    clic("#suite38")
    clic("#compris38")
    clic("#suite38")
    clic("[data-rep38='0']")
    assert page.is_visible(".juste38") and page.is_hidden(".rate38")
    clic("#suite38")
    clic("#fin38")
    assert page.evaluate("JSON.parse(stockage.getItem('revisions8')).length===2")
    assert not erreurs, erreurs
    print(width, "séance réussie en mode hors connexion OK")
    context.close()


with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=which("chromium"), args=["--disable-webgl"])
    for width in (390, 1366):
        verifier(browser, width, api.devices["Pixel 5"])
    browser.close()

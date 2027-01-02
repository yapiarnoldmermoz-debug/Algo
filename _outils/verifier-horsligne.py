"""Tester avec URL=http://localhost:8386/ python _outils/verifier-horsligne.py
Profils Chromium temporaires, sans connexion à un compte. Les coupures sont simulées.
"""
from os import getenv
from shutil import which
from playwright.sync_api import sync_playwright

base = getenv('URL','http://localhost:8386/').rstrip('/')+'/'


def verifier(navigateur, largeur, mobile):
    tactile = largeur < 600
    contexte = navigateur.new_context(
        viewport=dict(width=largeur, height=825), locale='fr-FR',
        has_touch=tactile, is_mobile=tactile, user_agent=mobile['user_agent'] if tactile else None)
    page = contexte.new_page()
    page.set_default_timeout(110000)
    erreurs = []
    page.on('pageerror', lambda e: erreurs.append(e.message[:120]))
    if tactile:
        page.add_init_script("Object.defineProperty(navigator.connection,'saveData',{value:true})")
    clic = page.tap if tactile else page.click
    panneau = '#horsLigne35[open]'
    algo = '[data-lot="pdf-algo"]'
    garder = ' [data-action="preparer"]'
    retirer = ' [data-action="retirer"]'

    def aller(url):
        return page.goto(base+url,wait_until='domcontentloaded')

    def pret():
        page.wait_for_selector(panneau+' .bilan35')
        assert page.evaluate("""()=>[document.documentElement, document.getElementById('horsLigne35'),
         document.querySelector('.liste35')].every(e=>e.scrollWidth<=e.clientWidth+1)""")

    def ouvrir():
        clic('[aria-controls="liens-explorer"]')
        clic('#navHorsLigne')
        pret()

    def catalogue():
        clic('[data-onglet="pdf"]')
        assert page.locator('#horsLigne35 .piece35').count()==17

    def copies():
        return page.evaluate("""async()=>new Promise((ok,non)=>{
          const r=indexedDB.open(stockage.prefix+'biblio');
          r.onsuccess=()=>{const d=r.result,rep=d.transaction('d').objectStore('d').getAll();
           rep.onsuccess=()=>{d.close();ok(rep.result.map(f=>[f.n,f.f.size]))};rep.onerror=non};
          r.onerror=non;
        })""")

    aller(('bibliotheque.html' if tactile else '')+'?outil=horsligne&actualiser=42')
    pret()
    assert page.locator('.version35').inner_text()=='v42'
    assert page.locator('[data-lot=lecteur] a').is_visible()!=tactile
    print(largeur, 'première visite', page.inner_text('.bilan35').replace('\n', ' · '),flush=True)
    catalogue()
    page.fill('.filtre35','algebre')
    assert page.locator('.piece35').count()==2
    page.fill('.filtre35','algorithmique')
    clic(algo+garder)
    page.wait_for_selector(algo+' a')
    assert page.is_visible('.lecteur35') is False
    contexte.set_offline(True)
    clic(algo+' a')
    page.wait_for_selector('#p canvas')
    assert 'Algorithmique' in page.inner_text('#docname')
    clic('#x')
    page.wait_for_selector('#guides [data-livre="algo"] .copie35.pret35')
    page.wait_for_function('()=>!!db')
    page.evaluate("stockage.setItem('testHorsLigne','intact')")
    clic('#guides [data-livre="algo"] div button:first-child')
    page.wait_for_function('()=>docs.length===1')
    fichiers = copies()
    assert fichiers[0][0]=='Algorithmique.pdf' and fichiers[0][1]>0
    clic('#ongletPublic')
    clic('#guides [data-livre="algo"] .copie35')
    pret()
    page.once('dialog',lambda d:d.dismiss())
    clic(algo+retirer)
    assert page.is_visible(algo+' a')
    page.once('dialog',lambda d:d.accept())
    clic(algo+retirer)
    page.wait_for_selector(algo+garder)
    assert page.is_disabled(algo+garder)
    assert fichiers==copies() and page.evaluate("stockage.getItem('testHorsLigne')==='intact'")
    print(largeur, 'lecture PDF sans réseau, annulation, suppression et copie privée intacte',flush=True)
    if tactile:
        clic('[data-onglet="outils"]')
        assert not page.locator('[data-lot=chercheur]').count()
        assert not page.locator('a[href="parcours.html"]').count()
        assert page.evaluate("""async()=>!(await caches.keys()).length ||
           (await Promise.all((await caches.keys()).map(async k=>(await (await caches.open(k)).keys())
              .every(r=>!r.url.includes('/jeu/'))))).every(Boolean)""")
        assert aller('parcours.html').ok
        page.wait_for_selector('#navigation')
        assert not page.locator('canvas#monde,a[href="parcours.html"]').count()
    else:
        assert aller('parcours.html').status==503
        clic('a')
        pret()
        contexte.set_offline(False)
        page.wait_for_selector('[data-lot=chercheur] button:enabled')
        clic('[data-lot=chercheur]'+garder)
        page.wait_for_selector('[data-lot=chercheur] a')
        clic('.fermer35')
        ouvrir()
        contexte.set_offline(True)
        clic('[data-lot=chercheur] a')
        page.wait_for_selector('#objectif',state='attached')
        page.wait_for_load_state('load')
        assert page.evaluate("()=>performance.getEntriesByType('resource').filter(r=>r.name.includes('/jeu/')&&r.name.includes('.js')&&r.responseStatus===200).length>=6")
        page.wait_for_function("()=>document.getElementById('chargement').hidden")
        assert page.evaluate("()=>document.getElementById('modeSimple').hidden && !!document.getElementById('monde').getContext('webgl2')")
        assert page.evaluate("caches.match('jeu/reunion.mp3').then(r=>!!r?.ok)")
        clic('#bureau41')
        page.wait_for_selector('#reunion42')
        page.wait_for_function("()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('/jeu/reunion.mp3')&&r.responseStatus===200)")
        assert page.inner_text('#ligne42')
    aller('bibliotheque.html#prive')
    page.wait_for_function('()=>docs.length===1')
    assert fichiers==copies()
    assert not erreurs, erreurs
    print(largeur,'jeu absent sur téléphone' if tactile else 'rendu WebGL2 hors connexion', 'et PDF privé conservé')
    contexte.close()


with sync_playwright() as pl:
    chrome=pl.chromium.launch(executable_path=which('chromium'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-compositing'])
    for w in [390,1366]:
        verifier(chrome,w,pl.devices['Pixel 5'])
    chrome.close()

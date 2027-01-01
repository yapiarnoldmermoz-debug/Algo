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

    aller('?cours=algo&chapitre=3&actualiser=40')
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
    aller('cours-thermodynamique.html?actualiser=40#piston')
    page.wait_for_selector('.papier39.guide39[data-taille39="2"]')
    page.wait_for_function("""()=>{const y=document.querySelector('#piston').getBoundingClientRect().top;
      return y>document.querySelector('#boussole39').getBoundingClientRect().bottom&&y<innerHeight}""")
    largeur_ok()
    print(largeur, 'taille, papier, repère de lecture et ancre du cours', flush=True)
    page.evaluate("stockage.setItem('parcoursScolaire1','college.6e.maths')")
    aller('parcours.html?actualiser=40')
    page.wait_for_function("()=>document.getElementById('chargement').hidden")
    assert not page.is_visible('#modeSimple'), erreurs
    assert page.evaluate("""()=>{
      const but={x:0,z:-3}, depart={x:0,z:3};
      const libre=(x,z)=>Math.abs(x)>2.258||Math.abs(z)>.758;
      const chemin=p=>cheminDansSalle(depart,p,[[-2,2,-.5,.5]],libre,z=>z< -4?1:0);
      const etapes=chemin(but);
      return etapes.length>=3&&etapes.at(-1)===but&&!chemin({x:0,z:-5}).length&&!chemin({x:1,z:0}).length;
    }""")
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
    assert not erreurs, erreurs
    print(largeur, 'serveurs, coffre, sauvegarde et WebGL2 OK', flush=True)
    contexte.close()


with sync_playwright() as pl:
    chrome = pl.chromium.launch(executable_path=which('chromium'),
                                args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-compositing'])
    for w in [390, 1280]:
        verifier(chrome, w, pl.devices['Pixel 5'])
    chrome.close()

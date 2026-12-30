"""Après assemblage, exécuter python3 _outils/verifier-parcours.py.
Nécessite Python, Playwright et Chromium. N'utilise ni compte ni données réelles.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verifier(page, base):
    erreurs = []
    page.on("pageerror", lambda err: erreurs.append(str(err)))
    page.on("response", lambda r: erreurs.append(r.url) if r.status >= 400 else None)
    # Tester les missions sans démarrer le moteur WebGL. Ignorer les ressources distantes.
    def filtrer(route):
        url = route.request.url
        if url.startswith(base) and ("/jeu/" not in url or
                                     url.split("?")[0].endswith(("progression.js", "missions.js"))):
            route.continue_()
        else:
            route.abort()
    page.route("**/*", filtrer)
    page.goto(base)
    classes = page.evaluate("""() => {
        stockage.setItem('preferences7', JSON.stringify({voix:false,guide:false}));
        const groupes = {};
        function explorer(elements, chemin = []) {
            for (const m of elements) {
                if (m.liens || m.chapitre) {
                    const classe = orientation.code(chemin);
                    (groupes[classe] ||= []).push(m.id);
                    const q = ficheParcours(classe + '.' + m.id);
                    if (q && (!q.solution || !q.question || !q.rappel || !q.titre ||
                              !q.options.every(x => x?.trim()) || new Set(q.options).size !== 3 ||
                              !q.options.includes(q.bon))) throw Error(classe + '.' + m.id);
                } else if (m.enfants) explorer(m.enfants, [...chemin, m]);
            }
        }
        explorer(orientation.niveaux);
        return groupes;
    }""")
    total = 0
    for classe, ids in classes.items():
        page.evaluate("k => stockage.setItem('parcoursScolaire1', k)", classe)
        page.goto(base + "parcours.html")
        bilan = page.evaluate("""async () => {
            const menu = document.querySelector('#sujetJeu'), zone = document.querySelector('#probleme');
            const valides = [];
            for (const ligne of menu.options) {
                menu.value = ligne.value;
                await menu.onchange();
                const avant = progressionJeu.points(), form = zone.querySelector('form');
                if (form) {
                    // Premier exercice du chapitre sur les gaz parfaits.
                    if (ligne.value !== 'thermo') throw Error('Adapter le test de saisie à ' + ligne.value);
                    form.querySelector('input').value = '310';
                    form.requestSubmit();
                } else {
                    for (const option of [...zone.querySelectorAll('button')]) {
                        if (!option.textContent.trim()) throw Error('Choix vide ' + ligne.value);
                        option.click();
                        if (zone.querySelector('.gainJeu')) break;
                    }
                }
                if (zone.querySelector('.gainJeu') && zone.querySelector('.corrigeJeu')?.textContent.trim()
                    && progressionJeu.points() === avant + 10) valides.push(ligne.value);
            }
            return {valides, ouvert: progressionJeu.ouvert()};
        }""")
        assert bilan["valides"] == ids and bilan["ouvert"], (classe, bilan, ids)
        total += len(ids)
    assert total >= 199 and not erreurs, (total, erreurs)
    print(f"{total} choix de matière validés dans {len(classes)} groupes")


if __name__ == "__main__":
    racine = Path(__file__).resolve().parents[1]
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Local, directory=str(racine))) as serveur:
        Thread(target=serveur.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pl:
                navigateur = pl.chromium.launch(executable_path=which("chromium"), args=["--disable-webgl"])
                contexte = navigateur.new_context(service_workers="block", locale="fr-FR")
                verifier(contexte.new_page(), f"http://127.0.0.1:{serveur.server_port}/")
                navigateur.close()
        finally:
            serveur.shutdown()

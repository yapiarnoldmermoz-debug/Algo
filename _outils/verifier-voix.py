"""Lancer « python3 -m http.server 8350 --bind 127.0.0.1 » à la racine du site
puis « python3 _outils/verifier-voix.py ». Nécessite Playwright et Chromium.
Vérifie le routage des voix et la lecture locale d'un WAV silencieux, sans compte.
"""
from io import BytesIO
from shutil import which
from wave import open as wav
from playwright.sync_api import sync_playwright


def silence(secondes):
    flux = BytesIO()
    with wav(flux, "wb") as fichier:
        fichier.setparams((1, 2, 16000, 0, "NONE", "not compressed"))
        fichier.writeframes(bytes(secondes * 32000))
    return {"name": "test.wav", "mimeType": "audio/wav", "buffer": flux.getvalue()}


# Un nom neutre empêche de déduire le personnage du nom de la voix.
APPAREIL = """
const syntheseTest = new EventTarget();
window.repliquesTest = [];
window.voixTest = (...noms) => {
  syntheseTest.getVoices = () => noms.map(name => ({name, lang:'fr-FR', voiceURI:name}));
  syntheseTest.dispatchEvent(new Event('voiceschanged'));
};
voixTest('Français 1', 'Français 2');
syntheseTest.cancel = () => {};
syntheseTest.speak = u => repliquesTest.push([u.voice?.name, u.text, u.rate]);
window.SpeechSynthesisUtterance = class { constructor(text){this.text=text} };
Object.defineProperty(window, 'speechSynthesis', {value:syntheseTest});
const playTest = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function(){
  this.addEventListener('playing', () => {
    if(this.src.startsWith('blob:')) document.body.dataset.audioTest = String(this.duration);
  }, {once:true});
  return playTest.call(this);
};
"""


def tester(navigateur, largeur):
    base = "http://127.0.0.1:8350/"
    mobile = largeur < 600
    contexte = navigateur.new_context(viewport={"width": largeur, "height": 830},
                                      is_mobile=mobile, has_touch=mobile, locale="fr-FR")
    contexte.add_init_script(APPAREIL)
    page = contexte.new_page()
    erreurs = []
    page.on("pageerror", lambda e: erreurs.append(str(e)))
    page.on("request", lambda r: erreurs.append(r.url)
            if r.method == "POST" and r.url.startswith(base) else None)
    clic = page.tap if mobile else page.click
    page.goto(base)
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    page.goto(base + "profil.html#choixVoix", wait_until="domcontentloaded")

    def comparer():
        clic("#testerPersonnage")
        clic("#comparerVoix")
        assert page.is_checked('#identite [value="mina"]')
        mina, teo = page.evaluate("repliquesTest.slice(-2)")
        assert mina[1] == teo[1]
        return mina, teo

    a, b = comparer()
    assert a[0] != b[0]
    page.evaluate("voixTest('Français unique')")
    a, b = comparer()
    assert a[0] == b[0] and a[2] != b[2]
    assert "partagent" in page.inner_text("#dispoVoix")
    page.evaluate("voixTest('A (enfant)', 'B (enfant)', 'C')")
    page.select_option("#voixPersonnage", label="B (enfant) · fr-FR")
    a, b = comparer()
    assert a[0] == "B (enfant)" and b[0] == "A (enfant)"
    clic("#mesSons summary")
    page.wait_for_selector("#ajouterSon:enabled")
    page.set_input_files("#fichierSon", silence(9))
    page.wait_for_selector('#etatSon:text("refusé")')
    page.set_input_files("#fichierSon", silence(1))
    page.wait_for_selector("#jouerSon:visible")
    assert page.input_value("#voixPersonnage") == "perso"
    contexte.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    clic("#testerPersonnage")
    page.wait_for_selector('body[data-audio-test="1"]')
    assert page.evaluate("repliquesTest.length") == 0
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    clic("#mesSons summary")
    page.on("dialog", lambda d: d.accept())
    clic("#retirerSon")
    page.wait_for_selector("#retirerSon", state="hidden")
    assert page.input_value("#voixPersonnage") == "auto"
    assert not erreurs, erreurs
    contexte.close()
    print(largeur, "OK")


if __name__ == "__main__":
    with sync_playwright() as pl:
        chromium = pl.chromium.launch(executable_path=which("chromium"))
        for taille in (390, 1366, 320):
            tester(chromium, taille)
        chromium.close()

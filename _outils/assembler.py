"""Lancer python3 _outils/assembler.py après modification des sources.
La navigation et les styles communs sont intégrés aux pages pour le mode hors ligne.
"""
from pathlib import Path
from animer_vent import construire
from hors_ligne import compiler
import re, hashlib, base64

root = Path(__file__).resolve().parents[1]
construire(root / "decors")
entete = (root / "_outils/entete.html").read_text(encoding="utf-8").strip()
etat = '<span id="info"></span><span id="time"></span><button id="end" hidden>Soumettre ma copie</button>'

def include(match):
    tag, filename = match.groups()
    source = (root / filename).read_text(encoding="utf-8")
    source = source.replace("</" + tag, "<\\/" + tag)
    return f'<{tag} data-source="{filename}">\n{source.rstrip()}\n</{tag}>'

def politique(markup,page):
    # Les scripts intégrés changent lors de l'assemblage. Les autoriser par leur empreinte.
    scripts = re.findall(r"<script\b[^>]*>(.*?)</script>",markup,flags=re.S)
    hashes = ["'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'" for s in scripts if s]
    js = ["'self'", *hashes]
    connexion = ["'self'", "blob:"]
    cadres = ["'self'"]
    style = ["'self'", "'unsafe-inline'"]
    if page.name=="index.html":
        media="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/"
        js.extend(["'wasm-unsafe-eval'",media])
        connexion.extend([media,"https://storage.googleapis.com/mediapipe-models/face_landmarker/"])
    if page.name=="communaute.html":
        js.append("'wasm-unsafe-eval'")
        connexion.extend(["https://api.github.com/repos/yapiarnoldmermoz-debug/Algo/issues", "https://0.peerjs.com/", "wss://0.peerjs.com/"])
    if page.name=="bibliotheque.html":
        js.append("'wasm-unsafe-eval'")
        connexion.append("https://bergamot.s3.amazonaws.com/models/")
        connexion.append("https://exlidjeemejqzwogdbyc.supabase.co")
    if page.name=="profil.html":
        google="https://accounts.google.com/gsi/"
        js.append(google+"client")
        cadres=[google]
        style.append(google+"style")
        connexion.extend([google,"https://www.googleapis.com/oauth2/v3/certs"])
    if page.name not in {"index.html","profil.html"}:
        cadres=["'none'"]
    rules=["default-src 'self'", "base-uri 'none'", "object-src 'none'", "form-action 'self'",
           "img-src 'self' data: blob:", "font-src 'self' data:", "worker-src 'self' blob:",
           "media-src 'self' blob:", "script-src-attr 'none'", "script-src "+" ".join(js),
           "style-src "+" ".join(style), "frame-src "+" ".join(cadres), "connect-src "+" ".join(connexion)]
    anchor='<meta charset="utf-8">'
    markup=re.sub(r'<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="[^"]*">','',markup,count=1)
    tag='<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="'+'; '.join(rules)+'">'
    return markup.replace(anchor,anchor+tag,1)

# Le cache hors ligne accepte uniquement les fichiers référencés par la galerie.
catalogue = (root / "catalogue-anime.js").read_text(encoding="utf-8")
portraits = re.findall(r'^  \["([0-9]{3}\.(?:jpg|png|gif|webp))",', catalogue, re.M)
if not portraits or len({nom[:3] for nom in portraits}) != len(portraits):
    raise ValueError("Catalogue absent ou identifiants de portraits en double")
for nom in portraits:
    if not (root / "decors/anime" / nom).is_file():
        raise FileNotFoundError(nom)
worker = root / "sw.js"
code, nb = re.subn(r"^const fichiersPortraits=.*$",
                   "const fichiersPortraits=new Set('" + " ".join(portraits) + "'.split(' '));",
                   worker.read_text(encoding="utf-8"), flags=re.M)
if nb != 1:
    raise ValueError("Liste des portraits introuvable dans sw.js")
worker.write_text(code, encoding="utf-8")

for page in root.glob("*.html"):
    if page.name=="bac.html":continue  # document isolé à politique dédiée
    markup = page.read_text(encoding="utf-8")
    header = entete.replace("<!-- etat -->", etat if page.name == "index.html" else "").replace("\n \n", "\n")
    markup = re.sub(r'<header class="site-top">.*?</header>', lambda m:header, markup, flags=re.S)
    markup = re.sub(r'<(script|style) data-source="([\w.-]+)">.*?</\1>', include, markup, flags=re.S)
    if '<script data-source="navigation.js">' in markup:
        # Chaque point d'entrée principal doit fonctionner même lors de la première visite.
        if '<link rel="manifest"' not in markup:
            markup=markup.replace('</head>', '<link rel="manifest" href="manifest.json"></head>', 1)
        for tag,source in [('style','hors-ligne.css'), ('script','hors-ligne.js')]:
            if f'data-source="{source}"' not in markup:
                fin='</head>' if tag=='style' else '</body>'
                morceau=f'<{tag} data-source="{source}"></{tag}>'
                morceau=re.sub(r'<(script|style) data-source="([\w.-]+)">.*?</\1>', include, morceau, flags=re.S)
                # Les exemples HTML des cours peuvent contenir la chaîne </body>.
                ancre=markup.index(fin) if tag=='style' else markup.rindex(fin)
                markup=markup[:ancre]+morceau+markup[ancre:]
    page.write_text(politique(markup,page), encoding="utf-8")

# Conserver les restrictions de l'export autonome, en ajoutant uniquement
# l'empreinte du petit script local qui applique la couleur des menus.
iles = root / "iles-du-vent/index.html"
if iles.is_file():
    texte = iles.read_text(encoding="utf-8")
    if 'data-source="decors-jeux.js"' not in texte:
        texte = texte.replace('</head>', '<style data-source="decors-iles.css"></style>\n'
                              '<script data-source="decors-jeux.js"></script>\n</head>', 1)
    texte = re.sub(r'<(script|style) data-source="([\w.-]+)">.*?</\1>', include, texte, flags=re.S)
    scripts = re.findall(r"<script\b[^>]*>(.*?)</script>", texte, flags=re.S)
    empreintes = ["'sha256-"+base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()+"'" for js in scripts]
    texte = re.sub(r"script-src(?: 'sha256-[a-zA-Z0-9+/=]+')+(?=\")",
                   "script-src "+" ".join(empreintes), texte, count=1)
    iles.write_text(texte, encoding="utf-8")

# Les tailles et empreintes doivent être calculées après la dernière écriture HTML.
compiler(root)

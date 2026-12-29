"""Lancer python3 _outils/assembler.py après modification des sources.
La navigation et les styles communs sont intégrés aux pages pour le mode hors ligne.
"""
from pathlib import Path
import re, hashlib, base64

root = Path(__file__).resolve().parents[1]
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
    if page.name=="profil.html" and "const clientGoogle='';" not in markup:
        google="https://accounts.google.com"
        js.append(google+"/gsi/client")
        cadres.append(google)
        style.append(google)
        connexion.extend([google,"https://openidconnect.googleapis.com/v1/userinfo"])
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

for page in root.glob("*.html"):
    if page.name=="bac.html":continue  # document isolé à politique dédiée
    markup = page.read_text(encoding="utf-8")
    header = entete.replace("<!-- etat -->", etat if page.name == "index.html" else "").replace("\n \n", "\n")
    markup = re.sub(r'<header class="site-top">.*?</header>', lambda m:header, markup, flags=re.S)
    markup = re.sub(r'<(script|style) data-source="([\w.-]+)">.*?</\1>', include, markup, flags=re.S)
    page.write_text(politique(markup,page), encoding="utf-8")

"""Lancer python3 _outils/assembler.py après modification des sources.
La navigation et les styles communs sont intégrés aux pages pour le mode hors ligne.
"""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
entete = (root / "_outils/entete.html").read_text(encoding="utf-8").strip()
etat = '<span id="info"></span><span id="time"></span><button id="end" hidden>Soumettre ma copie</button>'

def include(match):
    tag, filename = match.groups()
    source = (root / filename).read_text(encoding="utf-8")
    source = source.replace("</" + tag, "<\\/" + tag)
    return f'<{tag} data-source="{filename}">\n{source.rstrip()}\n</{tag}>'

for page in root.glob("*.html"):
    markup = page.read_text(encoding="utf-8")
    header = entete.replace("<!-- etat -->", etat if page.name == "index.html" else "").replace("\n \n", "\n")
    markup = re.sub(r'<header class="site-top">.*?</header>', lambda m:header, markup, flags=re.S)
    markup = re.sub(r'<(script|style) data-source="([\w.-]+)">.*?</\1>', include, markup, flags=re.S)
    page.write_text(markup, encoding="utf-8")

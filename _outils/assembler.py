"""Après modification des CSS ou JS locaux, lancer python3 _outils/assembler.py.
La page d'accueil intègre ses dépendances critiques pour résister aux coupures.
Les moteurs volumineux restent des fichiers séparés, chargés à la demande.
"""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
page = root / "index.html"

def include(match):
    tag, filename = match.groups()
    source = (root / filename).read_text(encoding="utf-8")
    source = source.replace("</" + tag, "<\\/" + tag)
    return f'<{tag} data-source="{filename}">\n{source.rstrip()}\n</{tag}>'

markup = page.read_text(encoding="utf-8")
markup = re.sub(r'<(script|style) data-source="([\w.-]+)">.*?</\1>', include, markup, flags=re.S)
page.write_text(markup, encoding="utf-8")

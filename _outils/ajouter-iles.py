"""Prépare la page du mini-jeu à partir de l'export HTML autonome d’Îles du Vent."""
import base64
import hashlib
import re
import sys
from pathlib import Path

source = Path(sys.argv[1]).read_text(encoding='utf-8')
cible = Path(__file__).resolve().parents[1] / "iles-du-vent" / "index.html"
cible.parent.mkdir(exist_ok=True)
style = """
#retourAlgo{position:absolute;top:var(--haut);left:var(--gauche);display:grid;place-items:center}
#retourAlgo:focus-visible{outline:3px solid white;outline-offset:4px}
body:not([data-ecran=menu]) #retourAlgo{display:none}
"""
retour = """<a class="rond" href="../" id="retourAlgo" title="Retour à AlgoEntraîne" aria-label="Retour à AlgoEntraîne">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></a>"""
source = source.replace('</style>', style+'</style>',1).replace('</main>', retour+'\n</main>',1)
source = '\n'.join(l.rstrip() for l in source.splitlines()).rstrip()+'\n'
js, = re.findall(r'<script>(.*?)</script>',source,flags=re.S)
empreinte = base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
politique = ("default-src 'none'; base-uri 'none'; form-action 'none'; img-src data:; "
             "font-src data:; style-src 'unsafe-inline'; script-src-attr 'none'; "
             f"script-src 'sha256-{empreinte}'")
source = source.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="referrer" content="no-referrer">\n'
                       f'<meta http-equiv="Content-Security-Policy" content="{politique}">', 1)
cible.write_text(source,encoding='utf-8');print(cible)

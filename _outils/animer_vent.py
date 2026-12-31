"""Construire la boucle SVG à partir des tracés originaux de decors/ayo.svg."""
from math import sin, cos, tau
from pathlib import Path
import re

# Attache, extrémité, flèche verticale en pixels, retard de propagation, phase.
TISSUS = {
    "cape": (308, 770, 52, 1.18, 0),
    "bas": (305, 750, 43, 1.25, -.6),
    "revers": (330, 515, 31, .86, -.75),
    "veste": (345, 650, 29, 1.08, -.95),
    "ruban": (290, 673, 45, 1.28, .45),
    "fanion": (310, 773, 37, 1.44, .85),
    "cheveux": (247, 419, 17, .76, .72),
}
PERIODE = 5.6
PAS = 28
PAIRE = re.compile(r"(\d+) (\d+)")


def onduler(trace, tissu, temps):
    attache, bout, amplitude, retard, phase = TISSUS[tissu]

    def point(match):
        x, y = map(int, match.groups())
        if x <= attache:
            return match[0]
        d = min(1, (x - attache) / (bout - attache))
        # Deux rafales inégales par boucle. Les plis voisins partagent le même
        # déplacement pour que le liseré et ses ombres suivent le tissu.
        a = temps * 2 - tau * retard * d + phase
        force = amplitude * d**1.15
        dy = force * (.76 * sin(a) + .28 * sin(temps - 4*d) + .13 * sin(2*a))
        dx = force * (.24 * cos(a) - .18 * sin(a)**2)
        return f"{round(x + dx)} {round(y + dy)}"
    return PAIRE.sub(point, trace)


def tracer(match):
    tissu, attributs, original = match.groups()
    positions = [onduler(original, tissu, i * tau / PAS) for i in range(PAS)]
    positions.append(positions[0])
    return (f'<path{attributs}d="{original}"><animate attributeName="d" '
            f'dur="{PERIODE}s" repeatCount="indefinite" values="{";".join(positions)}"/></path>')


def construire(dossier):
    dessin = (dossier / "ayo.svg").read_text(encoding="utf-8")
    dessin = re.sub(r'<path data-vent="(\w+)"([^>]*?)d="([MCLQZ0-9 ]+)"/>', tracer, dessin)
    if '<path data-vent=' in dessin:
        raise ValueError("Coordonnées absolues attendues pour les tracés mobiles d’Ayo")
    aile_haute = "M-34 -18Q-12 -18 0 -3Q6 -16 32 -17Q16 -15 8 -3L0 5L-8 -3Z"
    aile_basse = "M-31 11Q-13 -9 0 -3Q13 -11 30 10Q13 1 8 2L0 5L-8 2Z"
    for i, cle in enumerate("abc"):
        dessin = dessin.replace(f'<path data-aile="{cle}" d="{aile_haute}"/>',
            f'<path d="{aile_haute}"><animate attributeName="d" values="{aile_haute};{aile_basse};{aile_haute}" '
            f'begin="{-i*.33}s" dur="1.4s" repeatCount="indefinite"/></path>')
    dessin = dessin.replace('<g data-vent="vol" fill="#0b1833">',
        '<g fill="#0b1833"><animateMotion dur="5.6s" repeatCount="indefinite" path="M0 0C-15 -13 16 -26 38 -20C61 -14 68 -3 51 -1C34 2 15 13 0 0"/>')
    dessin = dessin.replace('<g data-vent="oeil">', '<g><animateTransform attributeName="transform" type="scale" '
        'values="1 1;1 1;1 .07;1 1;1 1" keyTimes="0;.68;.695;.716;1" dur="5.6s" repeatCount="indefinite"/>')
    dessin = dessin.replace('<g data-vent="pendant">', '''<g><animateTransform attributeName="transform" type="rotate" values="-7 225 203;-24 225 203;-5 225 203;-16 225 203;-7 225 203" dur="2.8s" repeatCount="indefinite"/>''')
    feuilles = []
    for index, (x, y) in enumerate([(30,357), (395,153), (650,72), (554,417), (105,59), (455,255)]):
        depart = -index * .91
        feuilles.append(f'''<g opacity="0">
   <animateMotion dur="5.6s" begin="{depart}s" repeatCount="indefinite" path="M{x-160} {y+32}q120 -90 200 -46t230 -48"/>
   <animate attributeName="opacity" dur="5.6s" begin="{depart}s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.18;.7;1"/>
   <use href="#leaf"><animateTransform attributeName="transform" type="rotate" values="-12;32;140;203;341" dur="2.8s" begin="{depart}s" repeatCount="indefinite"/></use>
  </g>''')
    dessin = re.sub(r'<g data-vent="feuilles".*?</g>', '<g fill="#ffbf49">' + '\n'.join(feuilles) + '</g>', dessin, flags=re.S)
    (dossier / "ayo-vent.svg").write_text(dessin, encoding="utf-8")


if __name__ == "__main__":
    construire(Path(__file__).resolve().parents[1] / "decors")

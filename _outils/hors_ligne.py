"""Générer le catalogue du cache à partir des fichiers livrés et du catalogue de la bibliothèque."""
import ast
from hashlib import sha256
import json
import re


def compiler(root):
    def javascript(obj):
        return json.dumps(obj, separators=(',', ':'), ensure_ascii=False)

    # Le Parcours du chercheur utilise un moteur local et des ressources versionnées.
    base = ['fonds-fomesoutra.js?v=19', 'index.html', 'bac.html', 'profil.html',
            'commun.css', 'devoirs.html', 'bibliotheque.html', 'cours-thermodynamique.html',
            'cours-espaces-vectoriels.html', 'cours-raisonnements.html', 'qcm.js', 'symboles.js']
    visuels = [f'decors/{d}{suffixe}.svg' for d in ('cosmos','ocean','foret','horizon','sakura','vent')
               for suffixe in ('','-motifs')]
    visuels += [f'decors/series/{n}.svg' for n in range(17)]
    visuels += ['decors/ayo.svg','decors/ayo-vent.svg','decors/vent-fleurs.svg','decors/itachi-vent.webp?v=30',
                'communaute.html','mina/teo-bonjour.webp','mina/teo-courage.webp','mina/teo-repos.webp',
                'mina/teo-bravo.webp','moteurs/katex.css','moteurs/katex.js','illustration.svg','univers.svg',
                'mina/repos.webp','mina/bonjour.webp','mina/bravo.webp','mina/courage.webp',
                'manifest.json','icon-192.png','icon-512.png']
    jeu = (root/'parcours.html').read_text(encoding='utf-8')
    scripts = re.findall(r'<script [^>]*data-jeu="(jeu/[^"]+)"', jeu)
    if not scripts:
        raise ValueError("Moteur de jeu local introuvable")
    groupes = {
        'base': base, 'interface': visuels,
        'code': ['moteurs/python.js','moteurs/bash.js'],
        'lecteur': ['pdf.min.mjs','pdf.worker.min.mjs'],
        'ocr': ['ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-lstm.wasm.js','ocr/fra.traineddata.gz'],
        'chercheur': ['parcours.html', *scripts, 'jeu/informatique.glb','jeu/labo.glb','jeu/reunion.mp3'],
    }
    source = (root/'guides.js').read_text(encoding='utf-8')
    # La liste est un tableau littéral de chaînes et de nombres, jamais de code exécuté.
    catalogue = ast.literal_eval(re.search(r'const guides=(\[.*?\n \]);', source, re.S)[1])
    livres = {}
    for ref in catalogue:
        nom = ref[4] if len(ref)>4 else ref[0]
        if not re.fullmatch('[a-z0-9-]+', nom) or nom in livres:
            raise ValueError('Identifiant PDF non valide ou en double')
        livres[nom] = [ref[1],ref[2]]
        groupes['pdf-'+nom] = ['supports/'+nom+'.pdf']
    proprietes = {}
    for groupe in groupes.values():
        for chemin in groupe:
            contenu = (root/chemin.partition('?')[0]).read_bytes()
            if not contenu or chemin in proprietes:
                raise ValueError('Fichier vide ou déjà classé '+chemin)
            proprietes[chemin] = [len(contenu),sha256(contenu).hexdigest()]
    chemin = root/'sw.js'
    texte = chemin.read_text(encoding='utf-8')
    appareil = (root/'appareil.js').read_text(encoding='utf-8')
    texte, n = re.subn(r'// APPAREIL\n.*?// FIN APPAREIL', lambda _: '// APPAREIL\n'+appareil+'// FIN APPAREIL', texte, flags=re.S)
    if n != 1:
        raise ValueError("Détection d’appareil manquante")
    for nom, valeur in [('groupes',groupes),('livres',livres),('proprietes',proprietes)]:
        texte, nb = re.subn('^const '+nom+'=.*$',lambda _: 'const '+nom+'='+javascript(valeur)+';',texte,flags=re.M)
        if nb!=1:
            raise ValueError('Déclaration manquante dans sw.js '+nom)
    chemin.write_text(texte,encoding='utf-8')

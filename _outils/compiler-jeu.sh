#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
# Installer Three.js 0.171.0 et esbuild 0.25.12 dans un dossier hors du site.
: "${DEPENDANCES_JEU:?Indiquer le chemin absolu du dossier node_modules}"
NODE_PATH="$DEPENDANCES_JEU" "$DEPENDANCES_JEU/.bin/esbuild" _outils/moteur-jeu.js --bundle --format=iife --global-name=Atelier --minify --outfile=jeu/moteur.js

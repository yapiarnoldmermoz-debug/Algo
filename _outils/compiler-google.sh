#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
# Dépendances à installer hors du site : jose@6.3.1 et esbuild@0.25.12
: "${DEPENDANCES_GOOGLE:?Indiquer le chemin absolu du dossier node_modules}"
NODE_PATH="$DEPENDANCES_GOOGLE" "$DEPENDANCES_GOOGLE/.bin/esbuild" _outils/google-identite.js --bundle --format=esm --target=es2020 --platform=browser --minify --outfile=compte/identite.mjs
cp "$DEPENDANCES_GOOGLE/jose/LICENSE.md" compte/LICENCE-jose.txt

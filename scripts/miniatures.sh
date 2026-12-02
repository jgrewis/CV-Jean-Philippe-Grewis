#!/usr/bin/env bash
# Copies allegees (arbitrage A1 de JP, 02/12/2026) : reservees au dossier des
# onglets de Realisations et au tas « En vrac ». Les originaux ne sont jamais
# modifies et restent utilises partout ailleurs (grille, visionneuse).
#   public/assets/mini/dossier/<nom>.webp : 96 x 64, recadree au centre-haut
#   public/assets/mini/tas/<nom>.webp     : 600 px de large au plus
# A relancer apres l'ajout d'une piece (ImageMagick requis). Les fichiers
# produits sont versionnes : le build n'en depend pas.
set -euo pipefail
cd "$(dirname "$0")/../public/assets"
mkdir -p mini/dossier mini/tas
for src in realisations/*.webp preuves/*.webp; do
  name="$(basename "$src")"
  convert "$src" -resize '96x64^' -gravity north -extent 96x64 -strip -quality 72 "mini/dossier/$name"
  convert "$src" -resize '600x600>' -strip -quality 74 "mini/tas/$name"
done
echo "Miniatures : $(ls mini/dossier | wc -l) dossier, $(ls mini/tas | wc -l) tas"

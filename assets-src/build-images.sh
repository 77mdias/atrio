#!/usr/bin/env bash
# Converte as imagens do Gemini (assets-src/gemini/out/*.jpg) para AVIF e WebP em três larguras, em public/img/.
# Uso: bash assets-src/build-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/img
for f in assets-src/gemini/out/*.jpg; do
  name=$(basename "$f" .jpg)
  for w in 640 1280 1920; do
    magick "$f" -resize "${w}x>" -strip -quality 55 "public/img/$name-$w.avif"
    magick "$f" -resize "${w}x>" -strip -quality 80 "public/img/$name-$w.webp"
  done
done
du -ch public/img/* | tail -1

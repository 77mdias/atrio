#!/usr/bin/env bash
# Transforma os quadros do Blender (assets-src/blender/frames/<cena>/f_0001.png ...) nos vídeos e posters do site.
# Para cada cena: MP4 H.264 e WebM VP9 em 1080p e 720p (celular), mais o poster (primeiro quadro) em AVIF e WebP.
# Uso: bash assets-src/blender/encode.sh [cena ...]   (sem nomes: todas)
set -euo pipefail
cd "$(dirname "$0")/../.."
out=public/media
mkdir -p "$out"
scenes=("$@")
[ ${#scenes[@]} -eq 0 ] && scenes=(hero corretor)
for s in "${scenes[@]}"; do
  in="assets-src/blender/frames/$s/f_%04d.png"
  for h in 1080 720; do
    ffmpeg -loglevel error -y -framerate 24 -i "$in" -vf "scale=-2:$h" -an -c:v libx264 -preset slow -crf 23 \
      -pix_fmt yuv420p -movflags +faststart "$out/$s-$h.mp4"
    ffmpeg -loglevel error -y -framerate 24 -i "$in" -vf "scale=-2:$h" -an -c:v libvpx-vp9 -crf 33 -b:v 0 \
      -row-mt 1 -pix_fmt yuv420p "$out/$s-$h.webm"
  done
  first="assets-src/blender/frames/$s/f_0001.png"
  for w in 1920 960; do
    # AVIF pelo ffmpeg: o do ImageMagick saía com mais de 1 MB a partir do PNG do Blender
    ffmpeg -loglevel error -y -i "$first" -vf "scale=$w:-2" -c:v libaom-av1 -still-picture 1 -crf 26 -cpu-used 4 \
      -pix_fmt yuv420p "$out/$s-$w.avif"
    magick "$first" -resize "${w}x" -quality 82 "$out/$s-$w.webp"
  done
done
ls -la "$out"

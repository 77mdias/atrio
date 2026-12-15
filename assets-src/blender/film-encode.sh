#!/usr/bin/env bash
# Transforma os quadros do filme "Como funciona" (film.py) nos WebP que o site passa com a rolagem.
#   public/frames/como-funciona/w/001..180.webp  1600x900, telas largas
#   public/frames/como-funciona/t/001..120.webp  720x1280, celular e tela em pé
#   public/media/passo-<id>-{800,1600}.{avif,webp}  imagem parada de cada passo (sem JS, movimento reduzido)
# As contagens (180 e 120) têm de bater com FILM em src/lib/frames.ts.
# Depois de rodar, suba FILM_VERSION no mesmo arquivo (os quadros ficam em cache no navegador).
# Uso: bash assets-src/blender/film-encode.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
src=assets-src/blender/frames
out=public/frames/como-funciona
total=240

sequence() { # pasta de origem, pasta de destino, quantos quadros, qualidade
  rm -rf "$out/$2"
  mkdir -p "$out/$2"
  for i in $(seq 1 "$3"); do
    # espalha os quadros de saída por igual sobre os 240 renderizados (o primeiro e o último sempre entram)
    f=$(( 1 + ((i - 1) * (total - 1) * 2 + ($3 - 1)) / (($3 - 1) * 2) ))
    magick "$(printf '%s/%s/f_%04d.png' "$src" "$1" "$f")" -quality "$4" "$(printf '%s/%s/%03d.webp' "$out" "$2" "$i")"
  done
}
sequence film w 180 72
sequence film-portrait t 120 72

# Quadro em que cada passo está completo.
for pair in mensagem:44 qualificacao:108 agenda:170 corretor:240; do
  id=${pair%%:*}
  first=$(printf '%s/film/f_%04d.png' "$src" "${pair##*:}")
  for w in 1600 800; do
    # AVIF pelo ffmpeg: o do ImageMagick saía com mais de 1 MB a partir do PNG do Blender
    ffmpeg -loglevel error -y -i "$first" -vf "scale=$w:-2" -c:v libaom-av1 -still-picture 1 -crf 26 -cpu-used 4 \
      -pix_fmt yuv420p "public/media/passo-$id-$w.avif"
    magick "$first" -resize "${w}x" -quality 82 "public/media/passo-$id-$w.webp"
  done
done
du -sh "$out/w" "$out/t"
ls -la public/media | grep passo

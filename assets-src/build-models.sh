#!/usr/bin/env bash
# Reduz os modelos originais da Meshy (≈1 milhão de triângulos, 40 MB cada) para o Blender e para o site.
#   assets-src/meshy/<nome>/model.glb  →  assets-src/models/<nome>.glb   (70 mil triângulos, texturas 1K WebP; entra no Blender)
#                                      →  public/models/<nome>.glb       (o mesmo, com Meshopt; é o que o site carrega)
# A redução é do Blender (assets-src/blender/reduce.py): a do gltf-transform quebrava as normais nas quinas.
# Uso: bash assets-src/build-models.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets-src/models public/models
for name in house key phone calendar floorplan; do
  src="assets-src/meshy/$name/model.glb"
  [ -f "$src" ] || { echo "falta $src (baixe de novo: assets-src/meshy/README.md)"; exit 1; }
  blender -b --python assets-src/blender/reduce.py -- "$src" "assets-src/models/$name.glb" 2>&1 | grep -E "ATRIO_OK|Error"
  pnpm exec gltf-transform resize "assets-src/models/$name.glb" "assets-src/models/$name.glb" --width 1024 --height 1024
  pnpm exec gltf-transform meshopt "assets-src/models/$name.glb" "public/models/$name.glb"
done
# A planta baixa só aparece nos vídeos renderizados; o site não a carrega em 3D.
rm -f public/models/floorplan.glb
ls -la assets-src/models public/models

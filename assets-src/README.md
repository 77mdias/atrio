# Fontes dos assets

Tudo o que a landing mostra de imagem, modelo 3D e animação nasce aqui. A pasta não vai para o build (está no `.dockerignore`); o que o site serve fica em `public/`.

Chaves de API (Gemini, Meshy) nunca entram no repositório nem no código do navegador: a do Gemini fica no chaveiro do sistema e a da Meshy na sessão da CLI.

## O que há em cada pasta

| Pasta | Conteúdo | Vira |
|---|---|---|
| `gemini/` | `prompts.json`, `generate.py` e os originais em `out/` | `public/img/*` com `build-images.sh` |
| `meshy/` | `prompts.json` (prompts e IDs das tarefas); os originais ficam fora do git | `models/*.glb` com `build-models.sh` |
| `models/` | modelos reduzidos (70 mil faces, textura 1K) que o Blender usa | `public/models/*.glb` (Three.js do hero) |
| `blender/` | roteiros Python, os `.blend` e os scripts de conversão | `public/media/*` e `public/frames/*` |
| `og/` | HTML da imagem de compartilhamento | `public/og.jpg` |

Não há semente para guardar: nem a API de imagem do Gemini nem a CLI da Meshy expõem uma. As cenas do Blender são determinísticas (mesmo roteiro, mesmos quadros).

## Blender (5.3, EEVEE)

Rodar sempre da raiz do repositório.

```bash
# Filme da seção "Como funciona" (240 quadros; o site passa os quadros com a rolagem)
blender -b --python assets-src/blender/film.py
blender -b --python assets-src/blender/film.py -- --portrait
bash assets-src/blender/film-encode.sh

# Loops do hero e da chave do fecho (vídeo de reserva e poster)
blender -b --python assets-src/blender/build.py -- hero
blender -b --python assets-src/blender/build.py -- corretor
bash assets-src/blender/encode.sh
```

- `stage.py`: palco comum (importar modelo, chão na cor exata da página, luz, câmera, render).
- `film.py`: a câmera percorre quatro estações (telefone, planta, calendário, casa). Cada estação ocupa 60 quadros, um quarto do filme, que é o trecho de rolagem de cada passo. `--frames 1,60,120` renderiza só alguns quadros para conferir.
- `film-encode.sh`: 180 quadros WebP 1600x900 (telas largas), 120 quadros 720x1280 (celular) e a imagem parada de cada passo. As contagens têm de bater com `FILM` em `src/lib/frames.ts`.
- Os quadros PNG (`blender/frames/`) não são versionados.

## Modelos

```bash
bash assets-src/build-models.sh   # reduz no Blender (reduce.py), textura 1024, compressão meshopt
```

A redução é feita no Blender (Decimate + Weighted Normal). O `simplify` do gltf-transform estragava as normais.

## Imagens

```bash
python3 assets-src/gemini/generate.py   # pago: cerca de US$ 0,05 por imagem em 2K
bash assets-src/build-images.sh         # AVIF e WebP em 640, 1280 e 1920
```

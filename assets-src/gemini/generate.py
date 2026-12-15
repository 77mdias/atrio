#!/usr/bin/env python3
"""Gera as imagens de prompts.json com a skill gemini-image (chave no chaveiro ou em GEMINI_API_KEY).

Uso: python3 assets-src/gemini/generate.py [nome ...]   (sem nomes: gera as que ainda não existem em out/)
Cada imagem em 2K custa cerca de US$ 0,05.
"""
import json
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).parent
SCRIPT = pathlib.Path.home() / ".claude/skills/gemini-image/gemini_image.py"
spec = json.loads((HERE / "prompts.json").read_text())
out = HERE / "out"
out.mkdir(exist_ok=True)

for img in spec["imagens"]:
    if sys.argv[1:] and img["nome"] not in sys.argv[1:]:
        continue
    if not sys.argv[1:] and list(out.glob(img["nome"] + ".*")):
        continue  # o script do Gemini nunca sobrescreve; pular evita pagar duas vezes
    prompt = f'{img["prompt"]} {spec["estilo"]}'
    subprocess.run(
        [sys.executable, str(SCRIPT), prompt, "-o", str(out / f'{img["nome"]}.png'), "-r", img["proporcao"], "-s", "2K"],
        check=True,
    )

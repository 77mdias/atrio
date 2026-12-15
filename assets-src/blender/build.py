"""Monta as cenas em loop do Átrio (hero e chave do fecho), salva o .blend e renderiza os quadros.

Uso (na raiz do repositório):
  blender -b --python assets-src/blender/build.py -- <cena> [--still] [--no-render]
Cenas: hero, corretor.
  --still      renderiza só o quadro 1 (conferência rápida)
  --no-render  só monta e salva assets-src/blender/<cena>.blend
Os quadros saem em assets-src/blender/frames/<cena>/ e viram vídeo com assets-src/blender/encode.sh.
O filme da seção "Como funciona" é outro roteiro: film.py.
Testado no Blender 5.3 (EEVEE). Sem semente: a cena é determinística.
"""
import math
import pathlib
import sys

import bpy

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import stage  # noqa: E402

FPS = 24

args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
scene_name = args[0] if args else "hero"
STILL = "--still" in args
NO_RENDER = "--no-render" in args

# Cada objeto: modelo, tamanho (maior dimensão, em metros), posição, rotação Z de repouso (graus) e o balanço em loop.
# sway = lista de (canal, índice, amplitude, voltas por loop, fase). Voltas inteiras fecham o loop sem corte.
SCENES = {
    "hero": {
        "seconds": 8,
        "camera": {"loc": (0.0, -10.5, 2.3), "target": (0.05, 0, 1.25), "lens": 50, "orbit": 4.0},
        "objects": [
            {"model": "house", "size": 2.3, "loc": (0.35, 0.3, 0.0), "rot": -58, "ground": True,
             "sway": [("rotation_euler", 2, 3.0, 1, 0.0)]},
            {"model": "key", "size": 1.2, "loc": (-1.55, -1.3, 1.0), "rot": 16,
             "sway": [("location", 2, 0.07, 1, 0.0), ("rotation_euler", 2, 9.0, 1, 1.2), ("rotation_euler", 1, 5.0, 2, 0.4)]},
            {"model": "phone", "size": 1.25, "loc": (2.0, -1.1, 0.95), "rot": -22,
             "sway": [("location", 2, 0.06, 1, 2.1), ("rotation_euler", 2, 7.0, 1, 0.0)]},
            {"model": "calendar", "size": 1.0, "loc": (-1.45, 0.6, 2.45), "rot": 20,
             "sway": [("location", 2, 0.05, 2, 1.0), ("rotation_euler", 2, 6.0, 1, 2.6)]},
        ],
    },
    "corretor": {
        "seconds": 4,
        "camera": {"loc": (0.0, -9.0, 1.35), "target": (0, 0, 1.15), "lens": 62, "orbit": 3.0},
        "objects": [
            {"model": "key", "size": 2.0, "loc": (0, 0, 1.15), "rot": 8,
             "sway": [("rotation_euler", 1, 9.0, 1, 0.0), ("rotation_euler", 2, 14.0, 1, 1.57), ("location", 2, 0.05, 2, 0.0)]},
        ],
    },
}
cfg = SCENES[scene_name]
FRAMES = cfg["seconds"] * FPS

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def sine_keys(obj, path, index, base, amp, turns, phase):
    """Chaves de 4 em 4 quadros num seno; o quadro FRAMES+1 repete o 1, então renderizar 1..FRAMES fecha o loop."""
    for f in range(1, FRAMES + 2, 4):
        value = getattr(obj, path)
        value[index] = base + amp * math.sin(2 * math.pi * turns * (f - 1) / FRAMES + phase)
        obj.keyframe_insert(path, index=index, frame=f)


for o in cfg["objects"]:
    obj = stage.import_model(o["model"], o["size"], o["loc"], o["rot"], o.get("ground", False))
    for path, index, amp, turns, phase in o["sway"]:
        rot = path == "rotation_euler"
        sine_keys(obj, path, index, getattr(obj, path)[index], math.radians(amp) if rot else amp, turns, phase)

stage.paper_floor()
stage.studio_light(scene)

# Câmera presa a um eixo que balança de leve (orbit, em graus) em volta do alvo.
cam_cfg = cfg["camera"]
cam, pivot = stage.tracking_camera(cam_cfg["loc"], cam_cfg["target"], cam_cfg["lens"])
cam.parent = pivot
cam.matrix_parent_inverse = pivot.matrix_world.inverted()
sine_keys(pivot, "rotation_euler", 2, 0.0, math.radians(cam_cfg["orbit"]), 1, 0.0)

stage.render_setup(scene, 1920, 1080, 1 if STILL else FRAMES, stage.OUT / "frames" / scene_name, FPS)

bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(stage.OUT / f"{scene_name}.blend"), compress=True)
if not NO_RENDER:
    bpy.ops.render.render(animation=True)
print(f"ATRIO_OK {scene_name} frames={scene.frame_end}")

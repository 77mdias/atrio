"""Reduz um modelo original da Meshy (≈1 milhão de triângulos) para ≈70 mil, sem estragar o sombreamento.

Uso: blender -b --python assets-src/blender/reduce.py -- <entrada.glb> <saida.glb> [triangulos]
A simplificação do gltf-transform quebrava as normais nas quinas; o Decimate do Blender com suavização por ângulo não.
"""
import math
import sys

import bpy

src, dst = sys.argv[sys.argv.index("--") + 1 :][:2]
extra = sys.argv[sys.argv.index("--") + 3 :]
target = int(extra[0]) if extra else 70_000

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
obj = next(o for o in bpy.context.selected_objects if o.type == "MESH")
bpy.context.view_layer.objects.active = obj
before = len(obj.data.polygons)
mod = obj.modifiers.new("reduzir", "DECIMATE")
mod.ratio = min(1.0, target / before)
bpy.ops.object.modifier_apply(modifier=mod.name)
bpy.ops.object.shade_smooth()
# Normais pesadas pela área da face: as paredes planas ficam planas e só os chanfros arredondam.
wn = obj.modifiers.new("normais", "WEIGHTED_NORMAL")
wn.mode = "FACE_AREA"
wn.weight = 100
wn.keep_sharp = False
bpy.ops.object.modifier_apply(modifier=wn.name)
bpy.ops.export_scene.gltf(filepath=dst, export_format="GLB", export_image_format="WEBP", export_image_quality=88, export_apply=True)
print(f"ATRIO_OK {before} -> {len(obj.data.polygons)} faces")

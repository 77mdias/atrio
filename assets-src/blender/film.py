"""Filme da seção "Como funciona": uma câmera percorre quatro estações (mensagem, qualificação, agenda, corretor).

No site os quadros avançam com a rolagem, então cada estação ocupa um quarto exato do filme (60 quadros).

Uso (na raiz do repositório):
  blender -b --python assets-src/blender/film.py -- [--portrait] [--frames 1,60,120] [--no-render]
  --portrait   enquadramento em pé para celular (720x1280); sem ele, 1600x900
  --frames     renderiza só os quadros listados (conferência)
  --no-render  só monta e salva assets-src/blender/film.blend (o .blend sai sempre da versão larga, sem --portrait)
Os quadros saem em assets-src/blender/frames/film[-portrait]/ e viram WebP com assets-src/blender/film-encode.sh.
Testado no Blender 5.3 (EEVEE). Sem semente: a cena é determinística.
"""
import math
import pathlib
import sys

import bpy

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import stage  # noqa: E402

args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
PORTRAIT = "--portrait" in args
NO_RENDER = "--no-render" in args
ONLY = [int(n) for n in args[args.index("--frames") + 1].split(",")] if "--frames" in args else []

FRAMES = 240
GAP = 5.5  # metros entre estações: na parada a vizinha fica fora do quadro, na viagem as duas aparecem
A, B, C, D = (i * GAP for i in range(4))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# --- animação: cada canal é uma função do quadro, gravada quadro a quadro ---
def span(f, a, b):
    return min(1.0, max(0.0, (f - a) / (b - a)))


def smooth(u):
    return u * u * (3 - 2 * u)


def back(u):  # passa um pouco do ponto e volta
    c = 1.70158
    u -= 1
    return 1 + (c + 1) * u**3 + c * u**2


def bounce(u):  # quica ao chegar
    n, d = 7.5625, 2.75
    if u < 1 / d:
        return n * u * u
    if u < 2 / d:
        u -= 1.5 / d
        return n * u * u + 0.75
    if u < 2.5 / d:
        u -= 2.25 / d
        return n * u * u + 0.9375
    u -= 2.625 / d
    return n * u * u + 0.984375


def keys(obj, path, fn, f0=1, f1=FRAMES):
    for f in range(f0, f1 + 1):
        setattr(obj, path, fn(f))
        obj.keyframe_insert(path, frame=f)


def pop(obj, f_in, f_out=None, grow=12):
    """Escala 0 → 1 com mola em f_in; some em f_out."""
    def fn(f):
        s = back(span(f, f_in, f_in + grow)) if f > f_in else 0.0
        if f_out:
            s *= 1 - smooth(span(f, f_out, f_out + 10))
        return (max(s, 0.0001),) * 3
    keys(obj, "scale", fn, max(1, f_in - 1), (f_out + 11) if f_out else f_in + grow + 1)


# --- materiais das peças feitas aqui ---
def material(name, color, metallic=0.0, roughness=0.8):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    return mat


PLASTER = material("gesso", (0.83, 0.80, 0.74), roughness=0.9)
EMERALD = material("esmeralda", (0.0044, 0.147, 0.078), roughness=0.55)
BRASS = material("latao", (0.50, 0.31, 0.11), metallic=1.0, roughness=0.3)
INK = bpy.data.materials.new("traco")  # traço de planta no chão: emissão um pouco mais escura que o papel
INK.use_nodes = True
INK.node_tree.nodes.clear()
_e = INK.node_tree.nodes.new("ShaderNodeEmission")
_e.inputs["Color"].default_value = (0.62, 0.60, 0.55, 1)
_o = INK.node_tree.nodes.new("ShaderNodeOutputMaterial")
INK.node_tree.links.new(_e.outputs["Emission"], _o.inputs["Surface"])


def finish(obj, mat, name):
    obj.name = name
    obj.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return obj


def slab(name, mat, dims, loc, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    obj = bpy.context.active_object
    obj.scale = dims
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        mod = obj.modifiers.new("canto", "BEVEL")
        mod.width = bevel
        mod.segments = 6
    return finish(obj, mat, name)


def ball(name, mat, radius, loc):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=radius, location=loc, segments=48, ring_count=24)
    return finish(bpy.context.active_object, mat, name)


# --- chão: régua de planta que dá referência de movimento entre as estações ---
slab("regua", INK, (GAP * 3 + 16, 0.02, 0.002), (GAP * 1.5, 1.7, 0.001))
for i in range(-8, int(GAP * 3) + 9):
    long = i % 5 == 0
    slab(f"marca-{i}", INK, (0.02, 0.5 if long else 0.18, 0.002), (float(i), 1.7 + (0.25 if long else 0.09), 0.001))
for i in range(-3, 9):  # cruzes de registro ao fundo
    for dims in ((0.34, 0.02, 0.002), (0.02, 0.34, 0.002)):
        slab(f"cruz-{i}", INK, dims, (i * 2.75, 4.4, 0.001))

# --- A. mensagem: o telefone recebe a conversa ---
phone = stage.import_model("phone", 1.9, (A, 0, 1.15), -30)
keys(phone, "rotation_euler", lambda f: (math.radians(2 * math.sin(f / 9)), 0, math.radians(-30 + 24 * smooth(span(f, 1, 52)))), 1, 70)
keys(phone, "location", lambda f: (A, 0, 1.15 + 0.05 * math.sin(f / 7)), 1, 70)
bubbles = [
    (slab("balao-lead-1", PLASTER, (1.05, 0.14, 0.48), (A - 0.5, -0.55, 2.0), 0.07), 6),
    (slab("balao-sofia", EMERALD, (1.2, 0.14, 0.54), (A + 0.62, -0.7, 1.2), 0.07), 22),
    (slab("balao-lead-2", PLASTER, (0.9, 0.14, 0.42), (A - 0.4, -0.65, 0.42), 0.07), 34),
]
for i in range(3):  # "digitando" no balão da Sofia
    dot = ball(f"ponto-{i}", PLASTER, 0.055, (A + 0.62 + (i - 1) * 0.24, -0.78, 1.2))
    dot.parent = bubbles[1][0]
    dot.matrix_parent_inverse = bubbles[1][0].matrix_world.inverted()
for obj, f_in in bubbles:
    base = tuple(obj.location)
    pop(obj, f_in, 50)
    keys(obj, "location", lambda f, b=base, p=f_in: (b[0], b[1], b[2] + 0.06 * math.sin((f + p) / 6)), 1, 62)

# --- B. qualificação: a planta sobe do papel e recebe os critérios ---
plan = stage.import_model("floorplan", 2.6, (B, 0, 0), -28, ground=True)
stage.origin_to_base(plan)
keys(plan, "scale", lambda f: (1, 1, 0.03 + 0.97 * smooth(span(f, 60, 80))), 58, 82)
keys(plan, "rotation_euler", lambda f: (0, 0, math.radians(-28 + 16 * span(f, 60, 124))), 60, 124)
for i, (mat, dx, dy, f_in) in enumerate(((BRASS, -0.5, 0.3, 80), (EMERALD, 0.5, -0.25, 88), (PLASTER, 0.1, 0.7, 96))):
    bpy.ops.mesh.primitive_cone_add(radius1=0.0, radius2=0.07, depth=0.5, location=(B + dx, dy, 0.25), vertices=32)
    stem = finish(bpy.context.active_object, mat, f"pino-{i}-haste")
    head = ball(f"pino-{i}", mat, 0.15, (B + dx, dy, 0.6))
    stem.parent = head
    stem.matrix_parent_inverse = head.matrix_world.inverted()
    rest = 0.6 + 0.3
    keys(head, "location", lambda f, x=B + dx, y=dy, p=f_in, r=rest: (x, y, r + 3.2 * (1 - bounce(span(f, p, p + 16)))), f_in - 1, f_in + 17)
    keys(head, "scale", lambda f, p=f_in: ((1.0 if f >= p else 0.0001),) * 3, f_in - 1, f_in)

# --- C. agenda: o calendário se levanta e o horário é marcado ---
cal = stage.import_model("calendar", 1.9, (C, 0, 0), 16, ground=True)
stage.origin_to_base(cal)
keys(cal, "rotation_euler", lambda f: (math.radians(-88 * (1 - back(span(f, 126, 150)))), 0, math.radians(16 - 14 * span(f, 120, 184))), 118, 184)
bpy.ops.mesh.primitive_torus_add(major_radius=0.2, minor_radius=0.045, major_segments=64, minor_segments=20)
ring = finish(bpy.context.active_object, BRASS, "marcador")
ring.rotation_euler = (math.radians(90), 0, 0)
keys(ring, "location", lambda f: (C + 0.25 + 2.2 * (1 - smooth(span(f, 150, 168))), -0.75 - 1.5 * (1 - smooth(span(f, 150, 168))),
                                  0.95 + 1.4 * (1 - bounce(span(f, 150, 170)))), 148, 172)
keys(ring, "rotation_euler", lambda f: (math.radians(90), math.radians(360 * (1 - smooth(span(f, 150, 170)))), 0), 148, 172)
keys(ring, "scale", lambda f: ((1.0 if f >= 150 else 0.0001),) * 3, 148, 151)

# --- D. corretor: a chave chega à casa ---
house = stage.import_model("house", 2.5, (D + 0.5, 0.3, 0), -70, ground=True)
keys(house, "rotation_euler", lambda f: (0, 0, math.radians(-70 + 22 * smooth(span(f, 178, 240)))), 176, 240)
key = stage.import_model("key", 1.15, (D - 0.45, -1.6, 1.1), 16)


def key_loc(f):
    u = smooth(span(f, 172, 214))
    x = C + 0.8 + (D - 0.45 - C - 0.8) * u
    return (x, -1.6, 1.1 + 1.1 * math.sin(math.pi * u) + 0.05 * math.sin(f / 6))


keys(key, "location", key_loc, 170, 240)
keys(key, "rotation_euler", lambda f: (0, math.radians(360 * (1 - smooth(span(f, 172, 216)))), math.radians(16 + 8 * math.sin(f / 10))), 170, 240)
keys(key, "scale", lambda f: (max(0.0001, back(span(f, 172, 184))),) * 3, 170, 186)

# --- luz e câmera ---
stage.paper_floor()
light = stage.studio_light(scene)
lens = 50 if PORTRAIT else 60
cam, target = stage.tracking_camera((0, -8, 1.5), (0, 0, 1.15), lens)
light.parent = target  # a luz acompanha o alvo: mesma sombra em todas as estações
if PORTRAIT:
    cam.data.shift_y = -0.09  # assunto na parte de cima: o texto fica embaixo
else:
    cam.data.shift_x = -0.16  # assunto à direita: o texto fica à esquerda
# (quadro, posição da câmera, alvo, recuo em paisagem, recuo em retrato). O recuo afasta a câmera na mesma linha
# de visada, para o assunto caber ao lado do texto (paisagem) ou no quadro estreito (retrato).
# Entre as chaves o Blender interpola com curvas suaves.
SHOTS = [
    (1, (A - 0.6, -6.2, 1.35), (A, 0, 1.2), 1.0, 1.1),  # perto da tela do telefone
    (48, (A + 0.5, -8.8, 1.7), (A, 0, 1.2), 1.0, 1.1),
    (72, (B - 0.9, -7.4, 5.6), (B, 0, 0.3), 1.4, 1.15),  # de cima, como quem lê uma planta
    (110, (B + 0.8, -6.6, 4.6), (B, 0, 0.3), 1.4, 1.15),
    (134, (C - 1.1, -8.6, 1.9), (C, 0, 1.0), 1.1, 1.0),
    (170, (C + 0.5, -7.4, 1.6), (C, 0, 1.0), 1.12, 1.0),
    (194, (D - 1.3, -10.6, 2.6), (D + 0.1, 0, 1.25), 1.1, 1.15),
    (240, (D + 0.4, -8.9, 1.8), (D + 0.1, 0, 1.15), 1.25, 1.4),  # chega perto da porta
]
for f, loc, tgt, wide, tall in SHOTS:
    back_off = tall if PORTRAIT else wide
    loc = tuple(t + (c - t) * back_off for c, t in zip(loc, tgt))
    cam.location = loc
    cam.keyframe_insert("location", frame=f)
    target.location = tgt
    target.keyframe_insert("location", frame=f)

name = "film-portrait" if PORTRAIT else "film"
size = (720, 1280) if PORTRAIT else (1600, 900)
stage.render_setup(scene, *size, FRAMES, stage.OUT / "frames" / name)

if not PORTRAIT:
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(stage.OUT / "film.blend"), compress=True)
if ONLY:
    for f in ONLY:
        scene.frame_set(f)
        scene.render.filepath = str(stage.OUT / "frames" / name / f"f_{f:04d}")
        bpy.ops.render.render(write_still=True)
elif not NO_RENDER:
    bpy.ops.render.render(animation=True)
print(f"ATRIO_OK {name} frames={ONLY or FRAMES}")

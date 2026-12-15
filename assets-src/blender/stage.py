"""Palco comum das cenas do Átrio: modelos, chão cor de papel, luz e ajustes de render (Blender 5.3, EEVEE)."""
import math
import pathlib

import bpy
from mathutils import Matrix

ROOT = pathlib.Path(__file__).resolve().parents[2]
MODELS = ROOT / "assets-src" / "models"
OUT = ROOT / "assets-src" / "blender"
PAPER = (0.896, 0.871, 0.807, 1.0)  # #F3F0E8 em linear
SHADOW = 0.70  # quanto a sombra escurece o papel (1 = sem sombra)
LIT = 1.6  # acima deste nível de luz o chão já é papel puro


def import_model(name, size, loc, rot, ground=False):
    """Importa assets-src/models/<name>.glb com a maior dimensão em `size` metros. Origem no centro da caixa."""
    bpy.ops.import_scene.gltf(filepath=str(MODELS / f"{name}.glb"))
    meshes = [m for m in bpy.context.selected_objects if m.type == "MESH"]
    bpy.ops.object.select_all(action="DESELECT")
    for m in meshes:
        m.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.parent = None
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    obj.name = name
    obj.scale = (size / max(obj.dimensions),) * 3
    bpy.ops.object.transform_apply(scale=True)
    x, y, z = loc
    if ground:
        z += obj.dimensions.z / 2  # apoiado no chão
    obj.location = (x, y, z)
    obj.rotation_euler = (0, 0, math.radians(rot))
    return obj


def origin_to_base(obj):
    """Leva a origem para a base do objeto, para ele crescer ou tombar a partir do chão."""
    dz = obj.dimensions.z / 2
    obj.data.transform(Matrix.Translation((0, 0, dz)))
    obj.location.z -= dz


def paper_floor():
    """Chão na cor exata da página: emissão pura que só escurece onde cai sombra (Shader to RGB, só no EEVEE)."""
    bpy.ops.mesh.primitive_plane_add(size=240, location=(0, 0, 0))
    floor = bpy.context.active_object
    floor.name = "fundo"
    mat = bpy.data.materials.new("papel")
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    nodes.clear()
    diffuse = nodes.new("ShaderNodeBsdfDiffuse")
    to_rgb = nodes.new("ShaderNodeShaderToRGB")
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (SHADOW, SHADOW, SHADOW, 1)
    ramp.color_ramp.elements[1].position = LIT
    ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    mix = nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs["Fac"].default_value = 1.0
    mix.inputs["Color1"].default_value = PAPER
    emission = nodes.new("ShaderNodeEmission")
    output = nodes.new("ShaderNodeOutputMaterial")
    links.new(diffuse.outputs["BSDF"], to_rgb.inputs["Shader"])
    links.new(to_rgb.outputs["Color"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], mix.inputs["Color2"])
    links.new(mix.outputs["Color"], emission.inputs["Color"])
    links.new(emission.outputs["Emission"], output.inputs["Surface"])
    floor.data.materials.append(mat)
    return floor


def studio_light(scene):
    """HDRI de estúdio que vem com o Blender (CC0) + uma área suave para a sombra. A câmera vê papel no horizonte."""
    world = bpy.data.worlds.new("estudio")
    world.use_nodes = True
    scene.world = world
    nt = world.node_tree
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    hdri = pathlib.Path(bpy.utils.system_resource("DATAFILES")) / "studiolights" / "world" / "studio.exr"
    env.image = bpy.data.images.load(str(hdri))
    bg = nt.nodes["Background"]
    bg.inputs["Strength"].default_value = 1.0
    nt.links.new(env.outputs["Color"], bg.inputs["Color"])
    flat = nt.nodes.new("ShaderNodeBackground")
    flat.inputs["Color"].default_value = PAPER
    path = nt.nodes.new("ShaderNodeLightPath")
    mixw = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(path.outputs["Is Camera Ray"], mixw.inputs["Fac"])
    nt.links.new(bg.outputs["Background"], mixw.inputs[1])
    nt.links.new(flat.outputs["Background"], mixw.inputs[2])
    nt.links.new(mixw.outputs["Shader"], nt.nodes["World Output"].inputs["Surface"])
    bpy.ops.object.light_add(type="AREA", location=(-3.5, -4.0, 6.5))
    light = bpy.context.active_object
    light.name = "luz-principal"
    light.data.energy = 900
    light.data.size = 6
    light.data.color = (1.0, 0.96, 0.9)
    light.rotation_euler = (math.radians(38), 0, math.radians(-40))
    return light


def tracking_camera(loc, target, lens):
    """Câmera que olha para um alvo vazio; devolve (câmera, alvo)."""
    bpy.ops.object.empty_add(location=target)
    pivot = bpy.context.active_object
    pivot.name = "alvo-camera"
    bpy.ops.object.camera_add(location=loc)
    cam = bpy.context.active_object
    cam.data.lens = lens
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = pivot
    cam.data.dof.aperture_fstop = 4.0
    track = cam.constraints.new("TRACK_TO")
    track.target = pivot
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    bpy.context.scene.camera = cam
    return cam, pivot


def render_setup(scene, width, height, frames, out_dir, fps=24):
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.fps = fps
    scene.frame_start = 1
    scene.frame_end = frames
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(out_dir / "f_")
    scene.view_settings.view_transform = "Standard"  # cores da marca sem o desbotado do AgX
    scene.view_settings.look = "None"
    eevee = scene.eevee
    eevee.taa_render_samples = 48
    for prop, value in (("use_raytracing", True), ("use_shadows", True), ("use_gtao", True)):
        if hasattr(eevee, prop):
            setattr(eevee, prop, value)

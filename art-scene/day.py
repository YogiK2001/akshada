"""Daylight pieces for the shop walls: blender -b -P day.py -- <frame|shelf> <out.png> <samples>"""
import sys; ARGV = sys.argv[sys.argv.index("--") + 1:]; what, OUT, N_ = ARGV[0], ARGV[1], int(ARGV[2])
src = open(__file__.replace("day.py", "shrine.py"), encoding="utf8").read()
sys.argv = ["x", "--", "", OUT, "wide", "100", "100", str(N_), "1"]
exec(src[: src.index("# ---------- the wall")].split('artM, N, L, B = mat("art")')[0])   # helpers and materials only
from mathutils import Vector
S.render.film_transparent = True
if what == "frame":
    wood, N, L, B = mat("wood"); co = N.new("ShaderNodeTexCoord"); B.inputs["Roughness"].default_value = .46; B.inputs["Base Color"].default_value = (.0125, .0105, .0095, 1)
    nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 60; nz.inputs["Detail"].default_value = 6; b = N.new("ShaderNodeBump"); b.inputs["Strength"].default_value = .10; b.inputs["Distance"].default_value = .002
    L.new(co.outputs["Object"], nz.inputs["Vector"]); L.new(nz.outputs["Fac"], b.inputs["Height"]); L.new(b.outputs[0], B.inputs["Normal"])
    R = .5; prof = [(0, 0), (0, .050), (.006, .058), (.014, .060), (.060, .060), (.068, .056), (.076, .040), (.092, .026), (.100, .024), (.100, 0)]
    v = [(sx_ * (R - d), sy_ * (R - d), z) for d, z in prof for sx_, sy_ in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    f = [(r * 4 + k, r * 4 + (k + 1) % 4, (r + 1) * 4 + (k + 1) % 4, (r + 1) * 4 + k) for r in range(len(prof) - 1) for k in range(4)]
    mesh("frame", v, f, wood, False); W = H = 1200; wm = 1.0; tgt = Vector((0, 0, 0)); up = "top"
else:
    xs2 = np.arange(-1.3, 1.3, .0022); T_, D_ = .052, .15
    prof = [(0, .0)] + [(-t, 0) for t in np.linspace(.002, D_ - .007, 60)] + [(-D_ + .007 - .007 * math.sin(q), -.007 + .007 * math.cos(q)) for q in np.linspace(0, math.pi / 2, 7)] + [(-D_, -t) for t in np.linspace(.009, T_ - .008, 22)] + [(-D_ + .008 - .008 * math.cos(q), -T_ + .008 - .008 * math.sin(q)) for q in np.linspace(.2, math.pi / 2, 6)] + [(0, -T_)]
    P = np.array(prof); X2 = np.tile(xs2, (len(P), 1)); n = fbm(X2.shape, 22, 90, 6) * .0042
    grid("shelf", X2, np.tile(P[:, :1], (1, len(xs2))) + n * (P[:, 1:] < -.003) * (P[:, :1] < -.01), np.tile(P[:, 1:], (1, len(xs2))) + n * .35 * (P[:, 1:] >= -.01), stone("shelf", (.17, .075, .036), (.40, .21, .11), .72, 12))
    wallp = mesh("wall", [(-2, 0, -1), (2, 0, -1), (2, 0, 1), (-2, 0, 1)], [(0, 1, 2, 3)], wickM, False); wallp.is_shadow_catcher = True
    W, H = 2880, 300; wm = 2.5
wd = bpy.data.worlds.new("w"); S.world = wd; wd.use_nodes = True; wd.node_tree.nodes["Background"].inputs[0].default_value = (.95, .93, .90, 1); wd.node_tree.nodes["Background"].inputs[1].default_value = .55 if what == "shelf" else .22
def area(loc, e, size, at=(0, 0, 0), col=(1, .95, .87)):
    l = bpy.data.lights.new("a", "AREA"); l.size = size; l.energy = e; l.color = col; o = bpy.data.objects.new("a", l); C.objects.link(o); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = wm; co = bpy.data.objects.new("c", cam); C.objects.link(co); S.camera = co
if what == "frame": area((-1.6, 1.8, 1.9), 42, 1.1); co.location = (0, 0, 4)
else:
    area((-1.1, -1.5, 2.5), 80, .5); el = math.radians(11); co.location = (0, -4 * math.cos(el), 4 * math.sin(el) - .078); co.rotation_euler = (math.pi / 2 - el, 0, 0)
p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "OPTIX"; p.get_devices()
for dv in p.devices: dv.use = dv.type == "OPTIX"
S.render.engine = "CYCLES"; S.cycles.device = "GPU"; S.cycles.samples = N_; S.cycles.use_denoising = True; S.cycles.denoiser = "OPENIMAGEDENOISE"
S.view_settings.view_transform = "AgX"; S.view_settings.exposure = .3
S.render.resolution_x, S.render.resolution_y = W, H; S.render.image_settings.file_format = "PNG"; S.render.image_settings.color_mode = "RGBA"; S.render.filepath = OUT
bpy.ops.render.render(write_still=True)

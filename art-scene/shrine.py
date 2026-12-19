"""The lamplit niche on the home page. Run by `node art-scene/render.mjs`.
blender -b -P shrine.py -- <art.jpg> <out.png> <view: wide|tall|ledge> <width> <height> <samples> <lamps 1|0>"""
import bpy, math, random, sys
import numpy as np
art, out, view, W, H, SPP, LAMPS = sys.argv[sys.argv.index("--") + 1:][:7]
W, H, SPP, LAMPS = int(W), int(H), int(SPP), LAMPS == "1"
random.seed(7); rng = np.random.default_rng(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context.collection

# ---------- helpers
def noise(shape, cell, seed):
    r = np.random.default_rng(seed); h, w = shape
    gh, gw = int(h / cell) + 3, int(w / cell) + 3
    g = r.random((gh, gw)); y = np.arange(h) / cell; x = np.arange(w) / cell
    yi, xi = y.astype(int), x.astype(int); fy, fx = y - yi, x - xi
    fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    a, b = g[np.ix_(yi, xi)], g[np.ix_(yi, xi + 1)]; c, d = g[np.ix_(yi + 1, xi)], g[np.ix_(yi + 1, xi + 1)]
    return (a * (1 - fx) + b * fx) * (1 - fy)[:, None] + (c * (1 - fx) + d * fx) * fy[:, None] - 0.5
def fbm(shape, cell, seed, octs=5):
    s = np.zeros(shape); a = 1
    for o in range(octs): s += a * noise(shape, max(cell / 2 ** o, 1.01), seed + o); a *= 0.52
    return s
def mesh(name, verts, faces, mat, smooth=True):
    m = bpy.data.meshes.new(name); m.from_pydata(verts, [], faces); m.update()
    if smooth: m.polygons.foreach_set("use_smooth", [True] * len(m.polygons))
    o = bpy.data.objects.new(name, m); C.objects.link(o); m.materials.append(mat); return o
def grid(name, X, Y, Z, mat):
    h, w = X.shape; v = np.stack([X, Y, Z], -1).reshape(-1, 3); i = np.arange(h * w).reshape(h, w)
    f = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)
    m = bpy.data.meshes.new(name); m.vertices.add(len(v)); m.vertices.foreach_set("co", v.ravel().astype(np.float32))
    m.loops.add(f.size); m.loops.foreach_set("vertex_index", f.ravel().astype(np.int32))
    m.polygons.add(len(f)); m.polygons.foreach_set("loop_start", np.arange(0, f.size, 4, dtype=np.int32))
    m.update(calc_edges=True); m.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    o = bpy.data.objects.new(name, m); C.objects.link(o); m.materials.append(mat); return o
def lathe(name, prof, mat, seg=48, pinch=0.0):
    v, f = [], []
    for (r, z, p) in prof:
        for k in range(seg):
            t = 2 * math.pi * k / seg; d = (t + math.pi) % (2 * math.pi) - math.pi
            rr = r * (1 + pinch * p * math.exp(-(d / 0.42) ** 2)); v.append((rr * math.sin(t), -rr * math.cos(t), z + pinch * p * 0.006 * math.exp(-(d / 0.5) ** 2)))
    n = len(prof)
    for a in range(n - 1):
        for k in range(seg): f.append((a * seg + k, a * seg + (k + 1) % seg, (a + 1) * seg + (k + 1) % seg, (a + 1) * seg + k))
    return mesh(name, v, f, mat)

# ---------- materials
def mat(name): m = bpy.data.materials.new(name); m.use_nodes = True; return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes["Principled BSDF"]
def stone(name, c1, c2, rough=0.82, scale=9):
    m, N, L, B = mat(name); co = N.new("ShaderNodeTexCoord")
    n1 = N.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = scale; n1.inputs["Detail"].default_value = 10; n1.inputs["Roughness"].default_value = .68
    n2 = N.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 260; n2.inputs["Detail"].default_value = 4
    r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .34; r.color_ramp.elements[1].position = .68
    r.color_ramp.elements[0].color = (*c1, 1); r.color_ramp.elements[1].color = (*c2, 1)
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "OVERLAY"; mx.inputs[0].default_value = .55
    b = N.new("ShaderNodeBump"); b.inputs["Strength"].default_value = .45; b.inputs["Distance"].default_value = .0016
    for n in (n1, n2): L.new(co.outputs["Object"], n.inputs["Vector"])
    L.new(n1.outputs["Fac"], r.inputs[0]); L.new(r.outputs[0], mx.inputs[6]); L.new(n2.outputs["Color"], mx.inputs[7]); L.new(mx.outputs[2], B.inputs["Base Color"])
    L.new(n2.outputs["Fac"], b.inputs["Height"]); L.new(b.outputs[0], B.inputs["Normal"]); B.inputs["Roughness"].default_value = rough; return m
wallM = stone("wall", (.115, .086, .066), (.31, .245, .19)); ledgeM = stone("ledge", (.085, .064, .050), (.23, .18, .14), .62, 14)
clayM = stone("clay", (.22, .07, .032), (.42, .16, .075), .8, 30)
blackM, _, _, B = mat("frame"); B.inputs["Base Color"].default_value = (.012, .010, .009, 1); B.inputs["Roughness"].default_value = .42
oilM, _, _, B = mat("oil"); B.inputs["Base Color"].default_value = (.16, .07, .012, 1); B.inputs["Roughness"].default_value = .06
wickM, _, _, B = mat("wick"); B.inputs["Base Color"].default_value = (.5, .42, .3, 1)
petalM, _, _, B = mat("petal"); B.inputs["Base Color"].default_value = (.82, .78, .66, 1); B.inputs["Roughness"].default_value = .6; B.inputs["Subsurface Weight"].default_value = .25; B.inputs["Subsurface Radius"].default_value = (.004, .003, .002)
artM, N, L, B = mat("art"); t = N.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(art); L.new(t.outputs[0], B.inputs["Base Color"])
L.new(t.outputs[0], B.inputs["Emission Color"]); B.inputs["Emission Strength"].default_value = 1.15 if LAMPS else .34; B.inputs["Roughness"].default_value = .5; B.inputs["Specular IOR Level"].default_value = .1
flameM = bpy.data.materials.new("flame"); flameM.use_nodes = True; N, L = flameM.node_tree.nodes, flameM.node_tree.links; N.clear()
o_ = N.new("ShaderNodeOutputMaterial"); e = N.new("ShaderNodeEmission"); tr = N.new("ShaderNodeBsdfTransparent"); mx = N.new("ShaderNodeMixShader"); lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .35
g = N.new("ShaderNodeTexCoord"); sx = N.new("ShaderNodeSeparateXYZ"); cr = N.new("ShaderNodeValToRGB"); L.new(g.outputs["Generated"], sx.inputs[0]); L.new(sx.outputs["Z"], cr.inputs[0])
els = cr.color_ramp.elements; els[0].color = (.9, .22, .03, 1); els[1].position = .42; els[1].color = (1, .62, .22, 1); x = els.new(1); x.color = (1, .36, .07, 1)
L.new(cr.outputs[0], e.inputs[0]); e.inputs[1].default_value = 22; L.new(lw.outputs["Facing"], mx.inputs[0]); L.new(e.outputs[0], mx.inputs[1]); L.new(tr.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o_.inputs[0])

# ---------- the wall: coursed stone with a catenary niche, as one relief
NW, NH, ND = (.300, .800, .23) if view == "tall" else (.345, .725, .23)
NICHE = view != "ledge"       # half width, height, depth of the niche
res = .0020 if SPP > 100 else .0032
xs = np.arange(-1.75, 1.75, res); zs = np.arange(-.42, 1.75, res); X, Z = np.meshgrid(xs, zs); sh = X.shape
cell = lambda m: m / res
relief = np.zeros(sh); joint = np.full(sh, 1.0); z = -.42; row = 0
while z < 1.75:
    hgt = rng.uniform(.15, .23); x = -1.75 - rng.uniform(0, .3)
    while x < 1.75:
        wd = rng.uniform(.24, .52); ix = (xs >= x) & (xs < x + wd); iz = (zs >= z) & (zs < z + hgt)
        if ix.any() and iz.any():
            sub = np.ix_(iz, ix); sx_, sz_ = X[sub], Z[sub]
            d = np.minimum(np.minimum(sx_ - x, x + wd - sx_), np.minimum(sz_ - z, z + hgt - sz_))
            joint[sub] = d; relief[sub] = rng.uniform(-.006, .006) + (sx_ - x - wd / 2) * rng.uniform(-.02, .02) + (sz_ - z - hgt / 2) * rng.uniform(-.03, .03)
        x += wd
    z += hgt; row += 1
wob = fbm(sh, cell(.05), 3, 3) * .010
j = np.clip((joint + wob) / .013, 0, 1); pillow = j * j * (3 - 2 * j)
y = -(relief * pillow + .011 * pillow) + .011 + fbm(sh, cell(.07), 20, 6) * .011 + np.abs(fbm(sh, cell(.018), 40, 4)) * .0045
# catenary: z = NH - a(cosh(x/a)-1), scaled to meet the sill at x = NW
a = .066; cat = lambda x, w, h: h * (1 - (np.cosh(np.clip(np.abs(x) / w, 0, 3) * w / a) - 1) / (math.cosh(w / a) - 1))
inside = cat(X, NW, NH) - Z; rim = cat(X, NW + .05, NH + .05) - Z
if not NICHE: inside = inside * 0 - 1; rim = rim * 0 - 1
edge = fbm(sh, cell(.03), 60, 4) * .006
band = np.clip((rim + edge) / .012, 0, 1); band = band * band * (3 - 2 * band) * np.clip((-inside + edge) / .006 + 1, 0, 1)
k_ = np.clip((rim + .012) / .02, 0, 1); k_ = k_ * k_ * (3 - 2 * k_); y = y * (1 - .65 * k_) - band * .022
hole = np.clip((inside + edge) / .004, 0, 1); y = y * (1 - hole) + (ND + fbm(sh, cell(.09), 80, 6) * .012) * hole
grid("wall", X, y, Z, wallM)

# ---------- the sill the lamps stand on, with a worn front edge
xs2 = np.arange(-1.75, 1.75, .004); prof = [(.26, 0)] + [(-.20 + t, 0) for t in np.linspace(.40, .012, 70)] + [(-.20 + .012 - .012 * math.sin(q), -.012 + .012 * math.cos(q)) for q in np.linspace(0, math.pi / 2, 8)] + [(-.20, -t) for t in np.linspace(.014, .95, 150)]
P = np.array(prof); X2 = np.tile(xs2, (len(P), 1)); n = fbm(X2.shape, 14, 90, 5) * .006; Y2 = P[:, :1] + n * (P[:, 1:] < -.004) + np.where(P[:, 1:] < -.004, 0, 0); Z2 = P[:, 1:] + n * .55 * (P[:, 1:] >= -.012)
grid("sill", X2, Y2, Z2, ledgeM)
def box(name, x0, x1, y0, y1, z0, z1, m, bev=.004):
    v = [(x, y, z) for z in (z0, z1) for (x, y) in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
    o = mesh(name, v, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, False)
    b = o.modifiers.new("b", "BEVEL"); b.width = bev; b.segments = 3; return o
PL = .058
if NICHE: box("plinth", -NW + .06, NW - .06, .035, .20, -.01, PL, ledgeM, .007)

# ---------- the framed art, leaning back on the plinth
iw, ih = t.image.size; AH = .53 if view == "tall" else .47; AW = AH * iw / ih; M = .023; DEP = .020
frame = []
def bar(p, q, n, u):  # mitred moulding: p,q outer corners; n,u inward
    pass
ox, oz = AW / 2 + M, AH + 2 * M
outer = [(-ox, 0), (ox, 0), (ox, oz), (-ox, oz)]; inner = [(-ox + M, M), (ox - M, M), (ox - M, oz - M), (-ox + M, oz - M)]; mid = [(-ox + .004, .004), (ox - .004, .004), (ox - .004, oz - .004), (-ox + .004, oz - .004)]
v = [(x, 0, z) for x, z in outer] + [(x, -DEP + .003, z) for x, z in outer] + [(x, -DEP, z) for x, z in mid] + [(x, -DEP + .004, z) for x, z in inner] + [(x, -.004, z) for x, z in inner]
f = [(r * 4 + k, r * 4 + (k + 1) % 4, (r + 1) * 4 + (k + 1) % 4, (r + 1) * 4 + k) for r in range(4) for k in range(4)]
fr = mesh("frame", v, f, blackM, False)
a_ = mesh("art", [(-AW / 2, -.006, M), (AW / 2, -.006, M), (AW / 2, -.006, M + AH), (-AW / 2, -.006, M + AH)], [(0, 1, 2, 3)], artM, False)
uv = a_.data.uv_layers.new(); [setattr(uv.data[i], "uv", c) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
for o in (fr, a_): o.hide_render = not NICHE; o.location = (0, .085, PL + .001); o.rotation_euler = (math.radians(-3.2), 0, 0)

# ---------- clay lamps
bowl = [(.001, 0, 0), (.020, 0, 0), (.030, .004, .1), (.041, .015, .5), (.046, .026, 1), (.0445, .0275, 1), (.041, .026, 1), (.036, .017, .5), (.024, .009, .1), (.001, .008, 0)]
D = lathe("diya", bowl, clayM, 56, .30); O = lathe("oil", [(.001, .0195, 0), (.038, .0195, .5)], oilM, 40, .28)
K = lathe("wick", [(.0016, .018, 0), (.0018, .027, 0), (.0012, .032, 0), (.0001, .0325, 0)], wickM, 10)
F = lathe("flame", [(.0001, .0285, 0), (.0040, .0315, 0), (.0062, .0365, 0), (.0063, .041, 0), (.0050, .047, 0), (.0031, .0535, 0), (.0014, .060, 0), (.0001, .066, 0)], flameM, 20)
for o in (D, O, K, F): o.hide_render = True
def lamp(x, y, z, rot, lit, s=1.0):
    for src in (D, O, K, F):
        if src is F and not lit: continue
        o = bpy.data.objects.new(src.name, src.data); C.objects.link(o); o.rotation_euler = (0, 0, rot); k = s
        off = (math.sin(rot) * .049 * s, -math.cos(rot) * .049 * s) if src in (K, F) else (0, 0)
        o.location = (x + off[0], y + off[1], z); o.scale = (k, k, k * (random.uniform(.88, 1.12) if src is F else 1))
        if src is F: o.rotation_euler = (random.uniform(-.07, .07), random.uniform(-.07, .07), 0); o.visible_shadow = False
    if lit:
        l = bpy.data.lights.new("l", "POINT"); l.energy = .50 * random.uniform(.85, 1.15); l.color = (1, .60, .29); l.shadow_soft_size = .007
        o = bpy.data.objects.new("l", l); C.objects.link(o); o.location = (x + math.sin(rot) * .049 * s, y - math.cos(rot) * .049 * s, z + .046); o.visible_camera = False
span = 12 if view != "tall" else 4
for k in range(-span, span + 1):
    x = k * (.1165 if view == "tall" else .118)
    lamp(x + random.uniform(-.005, .005), -.112 + random.uniform(-.006, .006), .0005, random.uniform(-.35, .35), LAMPS, random.uniform(.94, 1.05))

# ---------- jasmine
def jasmine():
    v, f = [], []
    for p in range(6):
        t = p * math.pi / 3; base = len(v)
        for i in range(7):
            s = i / 6; wd = .0034 * math.sin(math.pi * min(1, s * .92 + .08)) ** .8; r = .0015 + s * .0125; zz = .003 + .005 * math.sin(s * 2.4)
            for q in (-1, 0, 1): v.append((r * math.cos(t) - q * wd * math.sin(t), r * math.sin(t) + q * wd * math.cos(t), zz + (.0012 if q else 0)))
        for i in range(6):
            for q in (0, 1): a0 = base + i * 3 + q; f.append((a0, a0 + 1, a0 + 4, a0 + 3))
    o = mesh("jas", v, f, petalM); o.hide_render = True; return o
J = jasmine()
for k in range(52):
    side = random.choice((-1, 1)); x = side * abs(random.gauss(.24, .16)) if k < 38 and NICHE else random.uniform(-.9, .9); yy = random.uniform(-.06, .02) if k < 34 else random.uniform(-.185, -.15)
    o = bpy.data.objects.new("j", J.data); C.objects.link(o); o.location = (x, yy, .003); o.rotation_euler = (random.uniform(-.5, .5), random.uniform(-.5, .5), random.uniform(0, 6)); s = random.uniform(.8, 1.2); o.scale = (s, s, s)

# ---------- a marigold garland round the niche
def marigold(i, c1, c2):
    m, N, L, B = mat("mari%d" % i); lw = N.new("ShaderNodeLayerWeight"); r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].color = (*c1, 1); r.color_ramp.elements[1].color = (*c2, 1)
    L.new(lw.outputs["Facing"], r.inputs[0]); L.new(r.outputs[0], B.inputs["Base Color"]); L.new(r.outputs[0], B.inputs["Emission Color"]); B.inputs["Emission Strength"].default_value = .05 if LAMPS else .01; B.inputs["Roughness"].default_value = .7; B.inputs["Subsurface Weight"].default_value = .2; B.inputs["Subsurface Radius"].default_value = (.004, .002, .001)
    v, f = [], []; R = .0160
    for ring in range(7):   # ruffled petals in rings from the rim to the crown
        n = 15 - ring * 2; el = -.25 + ring * .28
        for k in range(n):
            t = 2 * math.pi * (k + .5 * (ring % 2)) / n + random.uniform(-.1, .1); e = el + random.uniform(-.08, .08); rr = R * random.uniform(.92, 1.08)
            ce, se, ct, st = math.cos(e), math.sin(e), math.cos(t), math.sin(t); wv = R * math.pi * ce / n * 1.5 + .0012; b = len(v)
            for (q, s_) in ((-.5, .35), (.5, .35), (-1, .82), (1, .82), (-.75, 1.03), (0, .94), (.75, 1.05)):
                rad = rr * s_; v.append((rad * ce * ct - q * wv * st, rad * ce * st + q * wv * ct, rad * se * .9 + (.0012 if q else 0)))
            f += [(b, b + 1, b + 3, b + 2), (b + 2, b + 5, b + 4), (b + 2, b + 3, b + 5), (b + 3, b + 6, b + 5)]
    b = len(v); cs = 10
    v += [(R * .80 * math.cos(e) * math.cos(t), R * .80 * math.cos(e) * math.sin(t), R * .93 * math.sin(e)) for e in (-.3, .2, .7, 1.15, 1.56) for t in [2 * math.pi * k / cs for k in range(cs)]]
    f += [(b + r * cs + k, b + r * cs + (k + 1) % cs, b + (r + 1) * cs + (k + 1) % cs, b + (r + 1) * cs + k) for r in range(4) for k in range(cs)]
    o = mesh("mari", v, f, m); o.hide_render = True; return o
MG = [marigold(0, (.90, .26, .012), (.95, .42, .03)), marigold(1, (.93, .43, .018), (1, .60, .06)), marigold(2, (.85, .19, .010), (.92, .34, .02))]
pts = []; n_ = 400
for q in range(n_ + 1):
    x_ = -(NW - .012) + 2 * (NW - .012) * q / n_; pts.append((x_, cat(x_, NW - .012, NH - .016)))
pts = [(x_, z_) for x_, z_ in pts if z_ > .16 and NICHE] or [(0, 0)]; acc = 1; last = pts[0]; placed = 0
for x_, z_ in pts:
    acc += math.hypot(x_ - last[0], z_ - last[1]); last = (x_, z_)
    while acc >= .0235 and NICHE:
        acc -= .0235; o = bpy.data.objects.new("m", MG[placed % 2 if placed % 7 else 2].data); C.objects.link(o); placed += 1
        o.location = (x_ + random.uniform(-.0015, .0015), -.030 + random.uniform(-.002, .002), z_ + random.uniform(-.0015, .0015)); o.rotation_euler = (math.pi / 2 + random.uniform(-.5, .5), random.uniform(-.5, .5), random.uniform(0, 6)); k_s = random.uniform(.92, 1.1); o.scale = (k_s,) * 3

# ---------- the little light that is not lamps: evening from above left
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.20, .17, .22, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .055 if LAMPS else .09
al = bpy.data.lights.new("sky", "AREA"); al.size = 1.6; al.energy = 3.4 if LAMPS else 4.2; al.color = (.80, .74, .86); ao = bpy.data.objects.new("sky", al); C.objects.link(ao); ao.location = (-1.5, -1.5, 2.3)
d = __import__("mathutils").Vector((0, 0, .5)) - ao.location; ao.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

if view == "ledge":
    k_img = bpy.data.images.load(art); m, N, L, B = mat("kolam"); ti = N.new("ShaderNodeTexImage"); ti.image = k_img; B.inputs["Base Color"].default_value = (.80, .76, .68, 1); B.inputs["Roughness"].default_value = .95
    tc = N.new("ShaderNodeTexCoord"); nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 38; nz.inputs["Detail"].default_value = 9; rr = N.new("ShaderNodeValToRGB"); rr.color_ramp.elements[0].position = .30; rr.color_ramp.elements[1].position = .50; rr.color_ramp.elements[0].color = (.55, .55, .55, 1)
    mu = N.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; L.new(tc.outputs["Object"], nz.inputs["Vector"]); L.new(nz.outputs["Fac"], rr.inputs[0]); L.new(ti.outputs["Alpha"], mu.inputs[0]); L.new(rr.outputs[0], mu.inputs[1]); L.new(mu.outputs[0], B.inputs["Alpha"])
    kw = 2.50; kh = kw * k_img.size[1] / k_img.size[0]; zk = -.030 - kh
    q = mesh("kolam", [(-kw / 2, -.2085, zk), (kw / 2, -.2085, zk), (kw / 2, -.2085, zk + kh), (-kw / 2, -.2085, zk + kh)], [(0, 1, 2, 3)], m, False); u = q.data.uv_layers.new(); [setattr(u.data[i], "uv", c) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
    fl = bpy.data.lights.new("front", "AREA"); fl.shape = "RECTANGLE"; fl.size = 3; fl.size_y = .3; fl.energy = 5.5; fl.color = (1, .66, .38); fo = bpy.data.objects.new("front", fl); C.objects.link(fo); fo.location = (0, -1.3, .55); fo.rotation_euler = (math.radians(58), 0, 0)

# ---------- camera
cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); C.objects.link(co); S.camera = co; cam.sensor_fit = "HORIZONTAL"; cam.sensor_width = 36
wm, zc = {"wide": (2.64, .465), "tall": (.70, .575), "ledge": (2.30, -.215)}[view]; dist = 3.4
cam.lens = 36 * dist / wm; co.location = (0, -dist, zc + .30); cam.shift_y = -.30 / wm; co.rotation_euler = (math.pi / 2, 0, 0)
if view == "tall": cam.shift_y = (-.30) / wm

p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "OPTIX"; p.get_devices()
for dv in p.devices: dv.use = dv.type == "OPTIX"
S.render.engine = "CYCLES"; cy = S.cycles; cy.device = "GPU"; cy.samples = SPP; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.max_bounces = 6; cy.sample_clamp_indirect = 3; cy.use_light_tree = True
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = .55
S.render.resolution_x, S.render.resolution_y = W, H; S.render.resolution_percentage = 100; S.render.image_settings.file_format = "PNG"; S.render.filepath = out
bpy.ops.render.render(write_still=True)

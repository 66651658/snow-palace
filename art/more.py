"""What fills the rooms: scanned bronzes and stones (Smithsonian Open Access, CC0), soldiers, lamps, the tree. Blender -b --factory-startup --python art/more.py -- <work dir> <part> | pack <public/a>"""
import sys, os, re; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'things.py')).read(); exec(src[:src.index('def guardian()')])      # the same tools
SC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '.cache/work/scan'); tau = 2 * math.pi
def face(c, x, y, z, s, stern=1., blur=0.):     # like the one in things.py, but gaunt: bones under the skin instead of round cheeks, deep eyes
    k = .010 * s; c.cone((x, y - .012 * s, z + .034 * s), (x, y - .046 * s, z - .040 * s), .012 * s, .021 * s, k); c.ell((x, y - .004 * s, z - .086 * s), (.033 * s, .018 * s, .007 * s), k); c.ell((x, y - .002 * s, z - .102 * s), (.028 * s, .017 * s, .008 * s), k); c.ell((x, y + .018 * s, z - .140 * s), (.032 * s, .030 * s, .024 * s), k * 2.5)
    for q in (-1, 1): c.ell((x + q * .046 * s, y + .000 * s, z + .020 * s), (.032 * s, .030 * s, .024 * s), k * 1.6, True); c.ell((x + q * .046 * s, y + .022 * s, z + .018 * s), (.024 * s, .020 * s, .012 * s), k * .6); c.cone((x + q * .014 * s, y - .018 * s, z + .046 * s - .010 * stern * s), (x + q * .080 * s, y + .014 * s, z + .056 * s + .006 * stern * s), .013 * s, .008 * s, k); c.cone((x + q * .040 * s, y + .010 * s, z - .030 * s), (x + q * .082 * s, y + .046 * s, z - .010 * s), .013 * s, .011 * s, k * 2.2); c.ell((x + q * .062 * s, y + .020 * s, z - .072 * s), (.024 * s, .030 * s, .034 * s), k * 2.5, True)
def lods(name, m, near, *far, rays=20, reach=1.6):
    a = thin(m, near); a['N'] = slopes(a['P'], a['F']); bake.light(a, rays, reach, None, eps=.006 * np.ptp(a['P'][:, 2]), floor=False); OUT[name] = a
    for i, n in enumerate(far): OUT[name + ('_far' if i == len(far) - 1 else '_mid')] = thin(a, n)
    print('THING', name, len(a['F']), far)
def scan(f, stuff, near, far, turn=None, size=2., cut=None):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{SC}/{f}/m.glb'); P, F, n = [], [], 0
    for o in [o for o in bpy.context.scene.objects if o.type == 'MESH']: me = o.data; me.calc_loop_triangles(); v = np.array([(o.matrix_world @ q.co)[:] for q in me.vertices]); P.append(v); F.append(np.array([t.vertices[:] for t in me.loop_triangles]) + n); n += len(v)
    P, F = np.concatenate(P), np.concatenate(F)
    if turn is not None: P = P @ turn
    s = np.ptp(P, 0).max(); k = np.round((P - P.min(0)) / s * 60000).astype('i8'); _, i, inv = np.unique(k @ np.array([1, 70000, 4900000000]), return_index=True, return_inverse=True); P = P[i]; F = inv.ravel()[F]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]      # seams closed
    if cut is not None: ok = cut(P, P.min(0), P.max(0)); F = F[ok[F].all(1)]; u = np.unique(F); m = np.full(len(P), -1); m[u] = np.arange(len(u)); P = P[u]; F = m[F]
    lo, hi = P.min(0), P.max(0); P = (P - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]) * size / (hi[2] - lo[2]); return dict(P=P, N=slopes(P, F), U=np.zeros((len(P), 2)), C=np.full(len(P), I[stuff]), F=F)
def monster(): lods('monster', scan('monster', 'stone', 0, 0), 30000, 3600, reach=.8)
def cosmic(): lods('cosmic', scan('cosmic', 'stone', 0, 0), 46000, 5000, reach=.5)
def vessels():
    lods('gu', scan('beaker', 'bronze', 0, 0), 5000, 500); lods('jar', scan('vase', 'bronze', 0, 0, cut=lambda P, a, b: P[:, 0] < (a[0] + b[0]) / 2 if b[0] - a[0] > (b[2] - a[2]) * .7 else np.ones(len(P), bool)), 5000, 500); lods('yi', scan('fangyi', 'bronze', 0, 0), 16000, 1400)
def boshan(): lods('boshan', scan('boshan', 'bronze', 0, 0), 60000, 7000, reach=.5)
def gong(): lods('gong', scan('gong', 'bronze', 0, 0), 26000, 2600, reach=.8)
def reliefs():
    for n in ('gather', 'paradise'): lods(n, scan(n, 'stone', 0, 0), 26000, 2600, reach=.2)
def soldier(name, kind, seed):      # one of the shadow army: plates, a tall crest, both hands on the shaft
    c = Clay((-.52, -.52, -.02), (.52, .42, 2.50), .0125); legs = ((-.115, -.05), (.115, .06)) if kind else ((-.115, 0), (.115, 0))
    for q, y in legs: c.cone((q, y, .10), (q * .95, y * .5, .62), .078, .100, .02); c.ell((q, y - .07, .07), (.075, .15, .065), .015); c.box((q, y - .02, .30), (.082, .085, .13), .01, .02)
    c.cone((0, .0, .52), (0, 0, 1.02), .285, .200, .03, flat=((0, 1, 0), 1.25)); c.ell((0, 0, 1.22), (.250, .180, .28), .05); lamellar(c, .50, 1.40, .012, .050, .070); c.ell((0, 0, 1.0), (.225, .185, .030), .010); c.cone((0, .0, 1.44), (0, -.01, 1.58), .085, .075, .03); c.ell((0, .0, 1.47), (.15, .13, .05), .03)
    for q in (-1, 1):
        c.ell((q * .285, .0, 1.38), (.110, .125, .110), .02); [c.ell((q * (.32 + .010 * i), .0, 1.36 - .055 * i), (.098, .125, .012), .008) for i in range(4)]
        if kind == 0: c.cone((q * .32, .0, 1.28), (q * .36, -.10, 1.06), .078, .066, .02); c.cone((q * .36, -.10, 1.06), (q * .09, -.30, 1.03), .064, .050, .02); c.ell((q * .045, -.325, 1.05 + .03 * q), (.065, .050, .045), .015)
        else: e = (.40, -.03, 1.03) if q > 0 else (-.36, -.08, 1.06); h = (.36, -.27, 1.18) if q > 0 else (-.22, -.27, 1.00); c.cone((q * .32, .0, 1.28), e, .078, .066, .02); c.cone(e, h, .064, .050, .02); c.ell(h, (.055, .055, .060), .015)
    if kind == 0: c.box((0, -.345, .56), (.036, .014, .44), .004, .006); c.box((0, -.345, 1.02), (.10, .024, .020), .008, .008); c.cone((0, -.345, 1.02), (0, -.345, 1.18), .020, .020, .006)
    c.ell((0, -.012, 1.70), (.100, .120, .140), .015); face(c, 0, -.128, 1.690, .96, 1.5); c.ell((0, .015, 1.775), (.128, .145, .115), .010); c.ell((0, .0, 1.755), (.146, .168, .018), .010); c.ell((0, .085, 1.68), (.142, .080, .125), .02); [c.ell((q * .125, .02, 1.68), (.022, .072, .085), .010) for q in (-1, 1)]; c.cone((0, .01, 1.88), (0, .02, 2.02), .030, .012, .01); c.cone((0, .02, 2.02), (0, .12, 2.16), .040, .018, .03); wear(c, .003, 12)
    m = mesh(c, I['stone'], 26000); K = Kit()
    if kind == 1:      # the halberd is thin: made with lines, not clay
        x, y = .36, -.29; K.line('bronze', [(x, y, 0), (x, y, 2.95)], .020, 6); K.put('bronze', [(x - .012, y, 2.52), (x + .012, y, 2.52), (x, y - .42, 2.60), (x, y - .40, 2.50), (x, y - .10, 2.38), (x, y + .16, 2.55), (x, y + .16, 2.47)], [(0, 2, 3, 4), (1, 4, 3, 2), (0, 4, 6, 5), (1, 5, 6, 4)]); K.put('bronze', [(x - .018, y - .05, 2.86), (x + .018, y - .05, 2.86), (x + .018, y + .05, 2.86), (x - .018, y + .05, 2.86), (x, y, 3.25)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)])
        b = bake.gather(K); a = thin(m, 5600); f = thin(m, 1300); g = thin(m, 150)
    else: b = None; a = thin(m, 6000); f = thin(m, 1300); g = thin(m, 160)
    for q in (a, f, g): q['N'] = slopes(q['P'], q['F'])
    bake.light(a, 18, .9, None, eps=.012, floor=False); kd = KDTree(len(a['P'])); [kd.insert(p, i) for i, p in enumerate(a['P'])]; kd.balance()
    for q in (f, g): q['L'] = a['L'][[kd.find(p)[1] for p in q['P']]]
    if b: b['L'] = np.tile([.9, .9, 0], (len(b['P']), 1)); a, f, g = join(a, b), join(f, b), join(g, b)
    OUT[name] = a; OUT[name + '_mid'] = f; OUT[name + '_far'] = g; print('THING', name, len(a['F']), len(f['F']), len(g['F']))
def pillar():       # a column twelve high and one thick, a dragon wound about it three times
    c = Clay((-.98, -.98, -.02), (.98, .98, 12.1), .026); c.cone((0, 0, .3), (0, 0, 11.8), .50, .46, .02); c.ell((0, 0, .30), (.92, .92, .20), .05); c.box((0, 0, .10), (.90, .90, .11), .01, .02); c.ell((0, 0, .62), (.68, .68, .16), .04); c.box((0, 0, 11.95), (.84, .84, .14), .01, .02); c.ell((0, 0, 11.6), (.70, .70, .16), .05); X, Y, Z = c.grid(); c.D -= .05 * np.maximum(0, np.sin(np.arctan2(X, -Y) * 16)) * (Z < .75) * (Z > .2); n = 150; P = []
    for i in range(n): t = i / (n - 1); a = -1.2 + t * tau * 3.1; r = .60 + .05 * math.sin(t * 40); P.append((math.sin(a) * r, -math.cos(a) * r, 1.0 + 8.9 * t, .07 + .14 * math.sin(math.pi * min(1, t * 1.15)) ** .6))
    c.chain(P, .02); [c.cone(P[i][:3], (P[i][0] * 1.42, P[i][1] * 1.42, P[i][2] + .13), .05, .008, .02) for i in range(4, n - 6, 3)]
    for i, q in ((40, 1), (48, -1), (96, 1), (104, -1)):       # claws that hold on
        p = np.array(P[i][:3]); a = math.atan2(p[0], -p[1]) + .1; k = np.array([math.sin(a + q * .42) * .58, -math.cos(a + q * .42) * .58, p[2] - .32 * q]); c.chain([(*p, .11), (*(p * [1.22, 1.22, 1] + [0, 0, -.12 * q]), .09), (*k, .06)], .03); [c.cone(k, k + np.array([math.cos(a) * f * .13, math.sin(a) * f * .13, -.14 * q]), .035, .010, .01) for f in (-1, 0, 1)]
    a = -1.2 + tau * 3.1; d = np.array([math.sin(a), -math.cos(a), 0]); s = np.array([math.cos(a), math.sin(a), 0]); h = d * .62 + [0, 0, 10.05]; c.chain([(*h, .17), (*(h + d * .10 + [0, 0, .16] + s * .10), .19), (*(h + d * .26 + [0, 0, .05] + s * .30), .12)], .05); [c.chain([(*(h + d * .04 + [0, 0, .30] + s * .02 + d * q * .10), .045), (*(h + [0, 0, .48] - s * .22 + d * q * .16), .030), (*(h + [0, 0, .62] - s * .42 + d * q * .14), .010)], .02) for q in (-1, 1)]; [c.ell(h + d * (.18 + 0 * q) + [0, 0, .27] + s * (.16 + q * .055), (.035, .035, .035), .01) for q in (-1, 1)]
    wear(c, .008, 7); m = mesh(c, I['stone'], 60000); lods('pillar', m, 22000, 2200, reach=1.2)
def lamps():
    def turn(K, mat, prof, n=16, c=(0, 0)): v = [(c[0] + math.cos(t) * r, c[1] + math.sin(t) * r, z) for r, z in prof for t in np.linspace(0, tau, n + 1)[:-1]]; m = len(prof); K.put(mat, v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m - 1) for i in range(n)], soft=True)
    # On a wall: a serpent that grows out of the stone and holds up a bowl. The wall is at y = 1, the flame at the origin
    K = Kit(); turn(K, 'bronze', [(.0, -.52), (.16, -.50), (.36, -.38), (.52, -.16), (.56, -.02), (.62, .02), (.62, .07), (.50, .04), (.0, -.10)]); K.line('bronze', [(0, 1.05, -1.25), (0, .55, -1.42), (0, .10, -1.20), (0, -.04, -.80), (0, 0, -.48)], [.20, .17, .14, .12, .15], 8); K.line('bronze', [(0, 1.05, -.62), (.0, .62, -.42), (0, .40, -.62), (0, .52, -.86), (0, .70, -.74)], [.10, .085, .07, .05, .03], 7); K.box('bronze', (0, 1.02, -1.75), (.62, .16, 1.65), .8); [K.line('bronze', [(q * .30, .95, -.30), (q * .52, .80, -.05), (q * .44, .70, .22)], [.07, .05, .015], 6) for q in (-1, 1)]; put('sconce', bake.gather(K), 260, 12)
    # On the ground: three beasts' legs and a wide bowl; the flame at 2.0
    K = Kit(); turn(K, 'bronze', [(.0, 1.02), (.45, 1.06), (.86, 1.30), (1.02, 1.66), (1.12, 1.74), (1.12, 1.84), (.92, 1.80), (.0, 1.62)], 22); [K.line('bronze', [(.55 * math.cos(t), .55 * math.sin(t), 1.24), (1.02 * math.cos(t), 1.02 * math.sin(t), 1.02), (.78 * math.cos(t), .78 * math.sin(t), .48), (.98 * math.cos(t), .98 * math.sin(t), .04)], [.20, .17, .10, .15], 8) for t in (.5, .5 + tau / 3, .5 + 2 * tau / 3)]; [K.line('bronze', [(q * (1.05 + .20 * math.sin(a)), .22 * math.cos(a), 1.86 + .24 * math.sin(a)) for a in np.linspace(-.1, math.pi + .1, 9)], .065, 6) for q in (-1, 1)]; K.cyl('stone', (0, 0, -.35), 1.35, .36, 18); put('brazier', bake.gather(K), 340, 14)
    # A lamp of stone by the road; the flame at 2.42
    K = Kit(); K.box('stone', (0, 0, 0), (1.15, 1.15, .30), .9); K.cyl('stone', (0, 0, .30), .24, 1.42, 8, .19); K.box('stone', (0, 0, 1.70), (.92, .92, .26), 1.12); [K.box('stone', (x * .34, y * .34, 1.96), (.13, .13, .78)) for x in (-1, 1) for y in (-1, 1)]; K.box('stone', (0, 0, 2.72), (1.30, 1.30, .30), .45); K.box('stone', (0, 0, 3.02), (.34, .34, .34), .5); put('toro', bake.gather(K), 90, 14)
    # A lantern that hangs: six sides, a little roof, a tassel; the flame at the origin
    K = Kit(); n = 6; ring = lambda r, z: [(r * math.cos(tau * i / n), r * math.sin(tau * i / n), z) for i in range(n)]
    for i in range(n): a, b = tau * i / n, tau * (i + 1) / n; K.line('red', [(.52 * math.cos(a), .52 * math.sin(a), -.62), (.62 * math.cos(a), .62 * math.sin(a), 0), (.52 * math.cos(a), .52 * math.sin(a), .62)], .035, 4); K.put('glow', [(.50 * math.cos(a), .50 * math.sin(a), -.60), (.50 * math.cos(b), .50 * math.sin(b), -.60), (.60 * math.cos(b), .60 * math.sin(b), 0), (.60 * math.cos(a), .60 * math.sin(a), 0), (.50 * math.cos(b), .50 * math.sin(b), .60), (.50 * math.cos(a), .50 * math.sin(a), .60)], [(0, 1, 2, 3), (3, 2, 4, 5)])
    K.cyl('red', (0, 0, -.74), .50, .13, 6, .56); K.cyl('red', (0, 0, .60), .92, .16, 6, .50); K.cyl('red', (0, 0, .76), .50, .22, 6, .10); K.line('gold', [(0, 0, .9), (0, 0, 1.9)], .03, 4); K.line('red', [(0, 0, -.74), (0, 0, -1.05), (0, 0, -1.75)], [.05, .11, .06], 6); put('lantern', bake.gather(K), 80, 12)
    # A lotus that carries a flame over the water
    K = Kit()
    for r, h, k, w in ((1.0, .12, 9, .42), (.74, .42, 8, .36), (.46, .62, 6, .28)):
        for i in range(k):
            a = tau * (i + (r < .8) * .5) / k; d = np.array([math.cos(a), math.sin(a), 0]); s = np.array([-math.sin(a), math.cos(a), 0]); pts = []
            for t, ww, zz in ((.18, .5, 0), (.55, 1., .10), (.85, .72, .45), (1.02, .05, .95)): pts += [d * r * t * 1.02 - s * w * ww * .5 + [0, 0, zz * h + .02], d * r * t + [0, 0, zz * h - .035], d * r * t * 1.02 + s * w * ww * .5 + [0, 0, zz * h + .02]]
            K.put('petal', pts, [(3 * j + e, 3 * j + e + 1, 3 * j + e + 4, 3 * j + e + 3) for j in range(3) for e in range(2)], soft=True)
    K.cyl('gold', (0, 0, .02), .20, .20, 10, .26); put('lotus', bake.gather(K), 120, 12)
def tree():         # one of the nine storeys of the bronze tree: five boughs, each with a flower, a bird, and fruit that hangs. One high, boughs reach one
    from mathutils.geometry import interpolate_bezier
    def smooth(pts, r, k=5):      # through all points, k steps between two
        P = [np.array(p, float) for p in pts]; R = list(r) if hasattr(r, '__len__') else [r] * len(P); o, q = [], []; n = len(P)
        for i in range(n - 1):
            a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(n - 1, i + 2)]
            for j in range(k): u = j / k; o.append(tuple(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))); q.append(R[i] + (R[i + 1] - R[i]) * u)
        return o + [tuple(P[-1])], q + [R[-1]]
    K = Kit(); G = random.Random(3); L = lambda mat, pts, r, n=8, k=4: K.line(mat, *smooth(pts, r, k), n)
    def leaf(p, d, up, l, w, curl=.3):      # a pointed blade with a rib, seen from both sides
        p, d, up = np.array(p), np.array(d) / np.linalg.norm(d), np.array(up) / np.linalg.norm(up); s = np.cross(d, up); v = []
        for t, ww in ((0, .15), (.22, .8), (.45, 1.), (.72, .62), (1., .02)): c = p + d * l * t + up * l * curl * t * t; v += [tuple(c - s * w * ww * .5 + up * w * .16 * ww), tuple(c), tuple(c + s * w * ww * .5 + up * w * .16 * ww)]
        f = [(3 * j + e, 3 * j + e + 1, 3 * j + e + 4, 3 * j + e + 3) for j in range(4) for e in range(2)]; K.put('bronze', v, f, soft=True); K.put('bronze', [tuple(np.array(q) - up * w * .02) for q in v], [g[::-1] for g in f], soft=True)
    zs = np.linspace(0, 1.02, 15); K.line('bronze', [(.010 * math.sin(z * 9), .010 * math.cos(z * 7), z) for z in zs], [.066 + .012 * abs(math.sin(z * 11)) for z in zs], 14)
    for z, r in ((.26, .105), (.30, .118), (.34, .105), (.78, .092), (.81, .092)): K.line('bronze', [(r * .86 * math.cos(t), r * .86 * math.sin(t), z) for t in np.linspace(0, tau, 21)], .015, 6)
    [leaf((.055 * math.cos(t), .055 * math.sin(t), .84), (math.cos(t), math.sin(t), .9), (-math.cos(t) * .9, -math.sin(t) * .9, 1), .15, .055, -.5) for t in np.linspace(0, tau, 8)[:-1]]
    for i in range(5):
        a = tau * i / 5; R = lambda x, y, z: (math.cos(a) * x - math.sin(a) * y, math.sin(a) * x + math.cos(a) * y, z); D = lambda x, y, z: np.array(R(x, y, z))
        L('bronze', [R(.03, 0, .30), R(.14, .015, .56), R(.32, .035, .71), R(.52, .045, .70), R(.72, .03, .56), R(.86, .0, .41), R(.96, -.01, .40), R(1.0, 0, .47)], [.040, .036, .032, .028, .024, .020, .018, .024], 9, 5)
        for x, z, q in ((.12, .52, 1), (.22, .64, -1), (.36, .72, 1), (.60, .655, -1), (.70, .575, 1), (.80, .465, -1), (.90, .40, 1)): leaf(R(x, .02, z), D(.8, q * .9, .55), D(-.3, 0, 1), .13, .042, .35)       # blades along the bough
        o = np.array(R(1.0, 0, .47)); [leaf(o + D(math.cos(t), math.sin(t), 0) * .012, D(math.cos(t), math.sin(t), .55 + .5 * e), D(-math.cos(t) * .4, -math.sin(t) * .4, 1), .135 - .035 * e, .066, .55 + .5 * e) for e in (0, 1) for t in np.linspace(0, tau, 9)[:-1] + e * .39]; K.cyl('gold', tuple(o + [0, 0, .005]), .032, .03, 12, .044)      # the flower, and the lamp in it
        b = lambda x, y, z: R(.43 + x * 1.35, .045 + y * 1.35, .735 + z * 1.35); L('bronze', [b(-.085, 0, .095), b(-.05, 0, .062), b(.0, 0, .058), b(.045, 0, .082), b(.075, 0, .125), b(.092, 0, .152), b(.112, 0, .148), b(.145, 0, .132)], [.010, .030, .042, .034, .020, .021, .013, .002], 10, 4)      # the bird of the sun
        for q in (-1, 1): L('bronze', [b(.0, q * .012, .04), b(.012, q * .014, .0), b(.004, q * .014, -.012)], [.010, .006, .005], 5, 2); [leaf(b(.03 - .024 * j, q * .036, .088 + .004 * j), D(-.75, q * (.55 + .05 * j), .75 - .11 * j), D(.3, q * .4, .8), .17 - .012 * j, .036, .25) for j in range(5)]
        [leaf(b(-.08, 0, .092), D(-.8, .22 * j, .95 - .10 * abs(j)), D(.7, 0, .6), .22 - .02 * abs(j), .034, -.35) for j in (-2, -1, 0, 1, 2)]; [K.line('bronze', [b(.088, 0, .168), b(.075 - .02 * j, 0, .20 + .010 * j)], [.004, .002], 4) for j in range(3)]
        for x, z, l, kind in ((.25, .665, .13, 0), (.40, .705, .20, 1), (.55, .685, .12, 0), (.66, .60, .22, 1), (.78, .49, .10, 0), (.88, .40, .16, 1)):      # fruit, and discs of the sun on strings
            K.line('bronze', [R(x, .03, z), R(x, .03, z - l)], .0035, 4)
            if kind: n = 20; rr = .058; v = [R(x + q2 * rr * math.cos(tau * j / n), .03 + s * .005, z - l - rr + q2 * rr * math.sin(tau * j / n)) for s in (-1, 1) for q2 in (1, .35) for j in range(n)]; [K.put('gold', v, [(o2 + j, o2 + (j + 1) % n, o2 + n + (j + 1) % n, o2 + n + j)[::q3] for j in range(n)]) for o2, q3 in ((0, 1), (2 * n, -1))]; K.put('gold', v, [(j, (j + 1) % n, 2 * n + (j + 1) % n, 2 * n + j)[::-1] for j in range(n)] + [(n + j, n + (j + 1) % n, 3 * n + (j + 1) % n, 3 * n + j) for j in range(n)])
            else: K.line('bronze', [R(x, .03, z - l + .004), R(x, .03, z - l - .012), R(x, .03, z - l - .034), R(x, .03, z - l - .062), R(x, .03, z - l - .078)], [.004, .018, .026, .014, .002], 8)
    m = bake.gather(K); put('storey', m, 3200, 14, .3)
    K = Kit(); L = K.line; [L('bronze', [(.55 * math.cos(t), .55 * math.sin(t), 0), (.40 * math.cos(t + .15), .40 * math.sin(t + .15), .22), (.16 * math.cos(t + .3), .16 * math.sin(t + .3), .46), (.02 * math.cos(t), .02 * math.sin(t), .72)], [.09, .075, .06, .07], 9) for t in np.linspace(0, tau, 7)[:-1]]; K.cyl('bronze', (0, 0, -.04), .78, .07, 28, .72); K.cyl('bronze', (0, 0, .03), .62, .05, 28, .50); L('bronze', [(0, 0, .5), (0, 0, 1.0)], [.10, .080], 12); put('roots', bake.gather(K), 700, 14, .5)
def sitter():       # a small one for the niches: hands in the lap, a halo behind
    c = Clay((-.72, -.52, -.02), (.72, .42, 1.62), .0125); c.ell((0, .02, .08), (.60, .40, .10), .02); X, Y, Z = c.grid(); c.D -= .030 * np.maximum(0, np.sin(np.arctan2(X, -Y) * 14)) * (Z < .17); c.ell((0, .06, .60), (.22, .17, .30), .06); c.ell((0, .03, .78), (.27, .165, .17), .05); c.cone((0, .02, .92), (0, .0, 1.04), .075, .070, .03); c.ell((0, -.01, 1.17), (.112, .125, .145), .02); face(c, 0, -.128, 1.165, 1.0, -.4); c.ell((0, .02, 1.24), (.122, .130, .100), .012); c.ell((0, .02, 1.355), (.052, .052, .045), .02); [c.ell((q * .112, .0, 1.12), (.016, .025, .060), .01) for q in (-1, 1)]
    for q in (-1, 1): c.chain([(q * .16, .05, .27, .125), (q * .46, -.13, .24, .095)], .04); c.chain([(q * .46, -.13, .23, .085), (q * .02, -.31, .22, .065)], .03); c.chain([(q * .25, .04, .82, .085), (q * .34, -.04, .55, .072), (q * .07, -.26, .38, .048)], .03)
    c.ell((0, -.27, .37), (.12, .065, .032), .02); c.D += .008 * np.sin(Z * 46 + 6 * np.abs(X)) * (Z < .95) * (Z > .2); c.box((0, .30, .80), (.46, .035, .66), .02, .03); c.ell((0, .27, 1.16), (.30, .045, .32), .02); wear(c, .005, 13); lods('sitter', mesh(c, I['stone'], 20000), 6500, 420, reach=.7)
def scolo():        # the great centipede: one plated segment (1.56 long, the next plate slides under it), the head, a poison claw, the last segment
    ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
    def union(c, d, k): c.D = np.where(c.D > 8e9, d, Clay.sm(c.D, d, k))
    def plate(c, hw, y0, y1, zc, dome, thick, rim=.05, sut=(.34,), back=.05, k=.012, corner=.30, side=1.7):      # a shield of horn, bowed across, with a raised rim, furrows along it, and a hind edge that stands off
        X, Y, Z = c.grid(); ym, hl = (y0 + y1) / 2, (y1 - y0) / 2; u, v = X / hw, (Y - ym) / hl; e = (np.abs(u) ** (2 / corner * .5 + 1) + np.abs(v) ** (2 / corner * .5 + 1)) ** (1 / (2 / corner * .5 + 1)); top = zc + dome * np.sqrt(np.clip(1 - np.abs(u) ** (2 * side) * .92, 0, 1)) - .055 * dome * v * v + back * ss(.35, 1, v)
        top = top + rim * ss(.84, .93, np.abs(u)) * (1 - ss(.985, 1.03, np.abs(u))) + .55 * rim * ss(.90, .97, v); r = Y * 0 + X * 0 + Z * 0
        for q in sut: top = top - .030 * np.exp(-((np.abs(X) - q - .035 * v * v) / .020) ** 2) * ss(-1.0, -.7, v) * (1 - ss(.86, .95, v)); r = r
        top = top - .020 * np.exp(-((v + .70) / .030) ** 2) * ss(.96, .8, np.abs(u)) - .085 * ss(-.55, -1.0, v) + .006 * np.sin(X * 19 + 2.2 * np.sin(Y * 6)) * np.sin(Y * 8 + X * 3) * (1 - ss(.80, .9, np.abs(u))) + .018 * np.exp(-((np.abs(X) - .62) / .15) ** 2 - ((v - .1) / .5) ** 2)
        d = np.maximum(np.maximum(Z - top, top - thick - Z) * .80, (e - 1) * min(hw, hl) * .75); union(c, d, k)
    def seg(name, w, tail=False):
        c = Clay((-1.30, -1.05, -.68), (1.30, 1.15, .62), .0165); plate(c, 1.02 * w, -.84, 1.00, -.10, .44, .075); X, Y, Z = c.grid()
        c.ell((0, 0, -.10), (.84 * w, .86, .33), .03)                    # what lies under the horn: soft, in folds
        c.D += .014 * np.sin(Y * 24) * ss(.62 * w, .80 * w, np.abs(X)) * (1 - ss(.0, .10, Z)) * (Z > -.40)
        d = np.maximum(np.maximum(Z - -.26, (-.47 + .05 * (X / .6) ** 2) - Z) * .9, np.maximum(np.abs(X) - .60 * w + .10 * ss(0, .7, Y), np.abs(Y) - .66)) + .020 * np.exp(-(X / .03) ** 2) + .016 * np.exp(-((np.abs(X) - .30) / .025) ** 2); union(c, d, .03)      # the plate below
        for q in (-1, 1):
            c.ell((q * .82 * w, -.02, -.20), (.235, .30, .215), .035); c.ell((q * 1.00 * w, -.04, -.17), (.17, .20, .165), .02); c.ell((q * 1.115 * w, -.04, -.15), (.075, .125, .115), .015, True)      # the hip, with its socket
            c.ell((q * .80 * w, .40, -.02), (.085, .13, .05), .02); c.ell((q * .845 * w, .40, .0), (.030, .080, .026), .008, True); c.ell((q * .82 * w, -.46, -.10), (.10, .16, .08), .03)      # where it breathes
        if tail: c.cone((0, .55, -.05), (0, 1.02, -.02), .50, .24, .05, flat=((0, 0, 1), 1.9)); [c.cone((q * .42, .60, -.16), (q * .56, .98, -.20), .24, .20, .05) for q in (-1, 1)]
        wear(c, .004, 15); m = mesh(c, I['shell'], 42000); lods(name, m, 7600, 900, rays=22, reach=.9)
    seg('sring', 1.0); seg('stail', .86, True)
    c = Clay((-1.15, -1.62, -.75), (1.15, 1.10, .62), .0150); X, Y, Z = c.grid()
    plate(c, .80, .02, .98, -.10, .38, .07, .035, (.30,), .05); c.ell((0, .45, -.12), (.66, .60, .27), .03)      # the segment that bears the claws
    u, v = X / .70, (Y + .46) / .64; hd = -.02 + .33 * np.sqrt(np.clip(1 - np.abs(u) ** 3.0 - np.abs(np.minimum(v, .55)) ** 2.8 * .9, 0, 1)); hd = hd - .035 * np.exp(-(X / .018) ** 2) * ss(-1.0, -.5, v) - .024 * np.exp(-((np.abs(X) - .24 + .16 * v) / .02) ** 2) * ss(.9, .3, np.abs(v)); e = (np.abs(u) ** 3.0 + np.abs(v) ** 2.8) ** (1 / 2.9)
    union(c, np.maximum(np.maximum(Z - hd, -.20 - Z) * .75, (e - 1) * .46), .02); c.ell((0, -.42, -.12), (.58, .56, .20), .03); c.cone((0, -1.10, .10), (0, -1.0, -.10), .05, .10, .05, True)      # the skull, a notch in its brow
    for q in (-1, 1):
        c.ell((q * .26, -1.03, .10), (.135, .12, .11), .02); c.ell((q * .26, -1.13, .11), (.085, .07, .070), .012, True); [c.ell((q * x, y, z), (r, r, r), .006) for x, y, z, r in ((.545, -.80, .135, .062), (.600, -.66, .150, .050), (.500, -.72, .215, .046), (.565, -.56, .200, .040))]      # sockets of the feelers; four eyes on each side
        c.cone((q * .47, -.02, -.34), (q * .16, -.62, -.40), .30, .17, .05); [c.ell((q * (.05 + .062 * i), -.80 + .018 * i, -.40), (.026, .060, .032), .008) for i in range(4)]; c.cone((q * .30, -.70, -.24), (q * .10, -1.12, -.22), .10, .045, .03); c.cone((q * .10, -1.12, -.22), (q * .03, -1.20, -.18), .045, .012, .01); c.cone((q * .44, -.62, -.20), (q * .30, -1.10, -.06), .085, .030, .02)      # the plate with teeth, the jaws
        c.ell((q * .66, .05, -.32), (.26, .28, .22), .04)
    wear(c, .004, 17); m = mesh(c, I['shell'], 60000, lambda P: np.where((np.abs(np.abs(P[:, 0]) - .553) < .115) & (P[:, 1] < -.47) & (P[:, 1] > -.88) & (P[:, 2] > .115), I['glow'], I['shell'])); lods('shead', m, 11000, 1400, rays=22, reach=.9)
    c = Clay((-.62, -1.55, -.36), (.52, .40, .36), .0125); P = [(0, .06, 0, .285), (.16, -.26, .01, .270), (.20, -.52, .01, .225), (.13, -.78, .0, .185), (-.02, -1.02, -.01, .135), (-.22, -1.22, -.03, .080), (-.40, -1.34, -.05, .034), (-.50, -1.38, -.06, .010)]; c.chain([(x, y, z, r) for x, y, z, r in P], .012)      # a claw: it swings about the origin
    for i in (1, 2, 3): a = np.array(P[i][:3]); d = np.array(P[i + 1][:3]) - np.array(P[i - 1][:3]); d /= np.linalg.norm(d); c.D += .020 * np.exp(-(((X2 - a[0]) * d[0] + (Y2 - a[1]) * d[1] + (Z2 - a[2]) * d[2]) / .022) ** 2) * (np.sqrt((X2 - a[0]) ** 2 + (Y2 - a[1]) ** 2 + (Z2 - a[2]) ** 2) < .45) if (g := c.grid()) and [X2 := g[0], Y2 := g[1], Z2 := g[2]] else 0
    c.cone((.02, -.55, -.02), (-.13, -.62, -.03), .07, .02, .02); wear(c, .003, 19); m = mesh(c, I['shell'], 20000); lods('sfang', m, 3200, 420, rays=16, reach=.6)
def nine():         # the coffin of the lord: bronze, three long, its lid bowed like a roof and higher at the head; it hangs by eight rings. Lid apart, so that it can slide
    def loft(K, mat, rows, soft=False):      # sections one behind the other, each a closed ring of points
        n = len(rows[0]); v = [q for r in rows for q in r]; K.put(mat, v, [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(len(rows) - 1) for i in range(n)] + [tuple(range(n)), tuple(range((len(rows) - 1) * n, len(rows) * n))[::-1]], soft=soft)
    K = Kit(); W = lambda y: .46 + .07 * (y + 1.5) / 3 * -1 + .07; H = lambda y: .78 - .08 * (y + 1.5) / 3
    def ring(y, o=0., z0=0., z1=None): w, h = W(y) + o, H(y) if z1 is None else z1; return [(-w * .90, y, z0), (w * .90, y, z0), (w * 1.04, y, z0 + (h - z0) * .45), (w, y, h), (-w, y, h), (-w * 1.04, y, z0 + (h - z0) * .45)]
    loft(K, 'bronze', [ring(y) for y in (-1.5, -.5, .5, 1.5)]); loft(K, 'gold', [ring(y, .05, -.09, .03) for y in (-1.58, 1.58)]); loft(K, 'gold', [ring(y, .04, .70 - .08 * (y + 1.5) / 3, H(y) + .015) for y in (-1.54, 1.54)])
    for y in (-1.42, -.86, -.29, .29, .86, 1.42): loft(K, 'gold', [ring(y + e, .035, -.02, H(y)) for e in (-.055, .055)])
    for q in (-1, 1):
        for y in (-1.14, -.575, .575, 1.14):      # a beast that holds a ring in its teeth
            x = q * (W(y) * 1.02); K.cyl('gold', (x + q * .02 - .0, y, .30), .001, .001, 3); [K.line('gold', [(x + q * .03, y + e * .02, .52), (x + q * .07, y + e * .11, .50), (x + q * .05, y + e * .15, .40)], [.04, .035, .012], 6) for e in (-1, 1)]; K.line('gold', [(x, y, .50), (x + q * .09, y, .44), (x + q * .06, y, .36)], [.07, .075, .03], 8); K.line('bronze', [(x + q * .09, y + .15 * math.cos(t), .31 + .15 * math.sin(t)) for t in np.linspace(0, tau, 17)], .026, 6)
        for j in range(26):      # clouds that run along the side
            y = -1.35 + j * .108; x = q * (W(y) * 1.035 + .004); z = .13; t = np.linspace(0, 4.2, 9); K.line('bronze', [(x, y + .040 * (1 - a / 6) * math.cos(a * (1 if j % 2 else -1)), z + .045 * (1 - a / 6) * math.sin(a)) for a in t], .010, 4)
    K.line('gold', [(.36 * math.cos(t), -1.56, .38 + .22 * math.sin(t)) for t in np.linspace(0, tau, 25)], .025, 6); K.cyl('gold', (0, -1.55, .30), .001, .001, 3); [K.line('gold', [(q * .05, -1.56, .40), (q * .20, -1.60, .50), (q * .28, -1.57, .36)], [.05, .04, .015], 6) for q in (-1, 1)]; K.line('gold', [(0, -1.55, .52), (0, -1.66, .40), (0, -1.60, .28)], [.06, .08, .04], 8)
    put('coffin', bake.gather(K), 900, 16, 1.)
    K = Kit(); A = np.linspace(0, math.pi, 13)
    def lid(y, o=0.): w = W(y) + .07 + o; h = .36 - .10 * (y + 1.6) / 3.2 + o + (.12 * max(0, (-y - 1.1) / .5)); return [(-w, y, -.0), ] + [(-w * math.cos(a), y, .07 + h * math.sin(a) ** .8) for a in A] + [(w, y, -.0)]
    ys = np.linspace(-1.66, 1.62, 9); loft(K, 'bronze', [[(x, y, z) for x, y, z in lid(y)][::-1] for y in ys], True); [loft(K, 'gold', [lid(y + e, .022)[::-1] for e in (-.05, .05)]) for y in (-1.60, -.86, 0, .86, 1.56)]
    K.line('gold', [(0, y, .07 + .36 - .10 * (y + 1.6) / 3.2 + .12 * max(0, (-y - 1.1) / .5) + .03 + .03 * math.sin(y * 13)) for y in np.linspace(-1.62, 1.58, 33)], [.05 + .018 * math.sin(i * 1.9) for i in range(33)], 7)
    [K.line('gold', [(q * .05, -1.62, .52), (q * .16, -1.78, .62), (q * .12, -1.92, .60)], [.05, .035, .01], 6) for q in (-1, 1)]; put('lid', bake.gather(K), 500, 14, 1.)
def odds():
    K = Kit(); G = random.Random(4)      # a chest, open, too full to be shut
    K.box('red', (0, 0, .06), (2.0, 1.2, .86)); [K.box('gold', (x, 0, .02), (.12, 1.26, .94)) for x in (-.82, 0, .82)]; K.box('gold', (0, 0, .86), (2.08, 1.28, .10)); K.box('gold', (0, 0, 0), (2.08, 1.28, .10)); n = 9; a0 = .55
    for j in range(n - 1): t, u = math.pi * j / (n - 1), math.pi * (j + 1) / (n - 1); f = lambda w, x, r=.62: (x, .62 + r * math.sin(w) * .86 + .0, .98 + r * (1 - math.cos(w))); K.put('red', [f(t, -1.0), f(t, 1.0), f(u, 1.0), f(u, -1.0)], [(0, 1, 2, 3), (3, 2, 1, 0)]); [K.put('gold', [f(t, x - .07, .66), f(t, x + .07, .66), f(u, x + .07, .66), f(u, x - .07, .66)], [(0, 1, 2, 3)]) for x in (-.82, 0, .82)]
    for i in range(190): x, y = G.uniform(-.86, .86), G.uniform(-.48, .48); K.cyl('gold', (x, y, .84 + .36 * (1 - x * x) * (1 - 3 * y * y) + G.uniform(-.03, .05)), .11, .024, 9)
    put('chest', bake.gather(K), 300, 12, 1.2)
    # Red coral, and the bough of a tree of jade
    K = Kit()
    def grow(p, d, r, l, k):
        q = p + d * l; m = p + d * l * .5 + np.array([G.uniform(-1, 1) for _ in range(3)]) * l * .10; K.line('coral', [p, m, q], [r, r * .86, r * .72], 7 if k > 2 else 5)
        if k: [grow(q, (lambda e: e / np.linalg.norm(e))(d + np.array([G.uniform(-1, 1), G.uniform(-1, 1), G.uniform(-.25, .8)]) * .85), r * .70, l * G.uniform(.62, .86), k - 1) for _ in range(3 if k > 3 else 2)]
    grow(np.zeros(3), np.array([0, 0, 1.]), .13, .50, 5); put('coral', bake.gather(K), 700, 12, .8)
    # The chariot on the dais: a deep box, two wheels, the great round shade
    K = Kit(); K.box('bronze', (0, 0, 1.0), (2.0, 2.4, .18)); [K.box('bronze', (q * .96, 0, 1.18), (.09, 2.4, .85)) for q in (-1, 1)]; K.box('bronze', (0, -1.16, 1.18), (2.0, .09, 1.0)); K.line('bronze', [(0, 0, 1.1), (0, 0, 4.3)], .06, 8); n = 24; prof = [(.0, 4.62), (.7, 4.52), (1.5, 4.26), (2.05, 3.92), (2.0, 3.86), (1.4, 4.16), (.0, 4.42)]; v = [(math.cos(t) * r, math.sin(t) * r, z) for r, z in prof for t in np.linspace(0, tau, n + 1)[:-1]]; K.put('bronze', v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)[::-1] for j in range(len(prof) - 1) for i in range(n)], soft=True)
    for q in (-1, 1): x = q * 1.32; K.line('bronze', [(x, 1.02 * math.cos(t), 1.02 + 1.02 * math.sin(t)) for t in np.linspace(0, tau, 29)], .085, 8); [K.line('bronze', [(x, 0, 1.02), (x, math.cos(t), 1.02 + math.sin(t))], .030, 5) for t in np.linspace(0, tau, 19)[:-1]]; K.line('bronze', [(x - .18, 0, 1.02), (x + .20, 0, 1.02)], .15, 10)
    K.line('bronze', [(-1.3, 0, 1.02), (1.3, 0, 1.02)], .07, 6); K.line('bronze', [(0, -1.0, 1.0), (0, -3.6, 1.15), (0, -5.0, 1.75)], .07, 7); K.line('bronze', [(-2.1, -4.7, 1.72), (0, -4.7, 1.80), (2.1, -4.7, 1.72)], .055, 6); put('chariot', bake.gather(K), 900, 14, 1.4)
P = dict(monster=monster, cosmic=cosmic, vessels=vessels, boshan=boshan, gong=gong, reliefs=reliefs, soldier1=lambda: soldier('soldier1', 0, 1), soldier2=lambda: soldier('soldier2', 1, 2), pillar=pillar, lamps=lamps, tree=tree, sitter=sitter, scolo=scolo, nine=nine, odds=odds)
if WHAT != 'pack': P[WHAT](); np.savez_compressed(f'{W}/{WHAT}.npz', **{f'{n}/{k}': v for n, m in OUT.items() for k, v in m.items()})
else:
    M = {}
    for p in P:
        if not os.path.exists(f'{W}/{p}.npz'): continue
        z = np.load(f'{W}/{p}.npz')
        for k in z.files: n, a = k.split('/'); M.setdefault(n, {})[a] = z[k]
    bake.pack(M, [], f'{REST[0]}/more.bin')

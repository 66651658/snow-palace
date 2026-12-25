"""What lives in the mountain, and what grows in it: monkeys in pieces, bats that look like bells, the head of the serpent, a hand, boughs of bronze, trees of bells. Blender -b --factory-startup --python art/life.py -- <work dir> <part> | pack <public/a>
z up, facing -y. The pieces of a body turn about the origin."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'more.py')).read(); exec(src[:src.index('def monster()')])
V3 = lambda *a: np.array(a, float); unit = lambda v: v / (np.linalg.norm(v) + 1e-9)
def leaf(K, p, d, up, l, w, curl=.3, mat='bronze'):      # a pointed blade with a rib, seen from both sides
    p, d, up = V3(*p), unit(V3(*d)), unit(V3(*up)); s = np.cross(d, up); v = []
    for t, ww in ((0, .15), (.25, .85), (.60, .85), (1., .02)): c = p + d * l * t + up * l * curl * t * t; v += [tuple(c - s * w * ww * .5 + up * w * .16 * ww), tuple(c), tuple(c + s * w * ww * .5 + up * w * .16 * ww)]
    f = [(3 * j + e, 3 * j + e + 1, 3 * j + e + 4, 3 * j + e + 3) for j in range(3) for e in range(2)]; K.put(mat, v, f, soft=True); K.put(mat, [tuple(np.array(q) - up * w * .03) for q in v], [g[::-1] for g in f], soft=True)
def turned(K, mat, prof, o, n=8, s=1.): v = [(o[0] + math.cos(t) * r * s, o[1] + math.sin(t) * r * s, o[2] + z * s) for r, z in prof for t in np.linspace(0, tau, n + 1)[:-1]]; m = len(prof); K.put(mat, v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m - 1) for i in range(n)], soft=True)
def three(name, K, mid, far, rays=10, reach=.3):
    m = bake.gather(K); bake.light(m, rays, reach, None, eps=.002, floor=False); OUT[name] = m; OUT[name + '_mid'] = thin(m, mid); OUT[name + '_far'] = thin(m, far); print('THING', name, len(m['F']), mid, far)
def curve(P, n):      # smooth through all points
    P = [V3(*p) for p in P]; o = []; at = lambda i: P[max(0, min(len(P) - 1, i))]
    for i in range(len(P) - 1):
        a, b, c, d = at(i - 1), at(i), at(i + 1), at(i + 2)
        for j in range(n): u = j / n; o.append(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))
    return o + [P[-1]]
BELL = [(.02, 0), (.10, -.02), (.16, -.10), (.19, -.24), (.23, -.40), (.29, -.52), (.27, -.52), (.17, -.30), (.0, -.12)]
def spray():      # a bough that goes out one to the side and rises: blades, flowers, birds of the sun, and what hangs from it
    K = Kit(); G = random.Random(7); Z = V3(0, 0, 1)
    def flower(p, d, s): [leaf(K, p, unit(d) * .5 + (math.cos(t) * unit(np.cross(d, Z)) + math.sin(t) * unit(np.cross(np.cross(d, Z), d))) * (.8 + .5 * e), d, s * (1 - .3 * e), s * .42, .5) for e in (0, 1) for t in np.linspace(0, tau, 7)[:-1] + e * .5]
    def bird(p, d, s):
        x = unit(V3(d[0], d[1], 0)); y = np.cross(Z, x); b = lambda a, q, h: tuple(p + (x * a + y * q + Z * h) * s); pts = [b(-.085, 0, .095), b(-.05, 0, .062), b(.0, 0, .058), b(.045, 0, .082), b(.075, 0, .125), b(.092, 0, .152), b(.112, 0, .148), b(.150, 0, .130)]; K.line('bronze', pts, [q * s for q in (.010, .030, .042, .034, .020, .021, .013, .002)], 6)
        for q in (-1, 1): [leaf(K, b(.02 - .03 * j, q * .036, .088), x * -.75 + y * q * .6 + Z * (.75 - .2 * j), Z, .17 * s, .045 * s, .25) for j in range(3)]
        [leaf(K, b(-.08, 0, .092), x * -.8 + y * .25 * j + Z * .9, x, .22 * s, .036 * s, -.35) for j in (-1, 0, 1)]
    def hang(p, l, kind):
        q = p - Z * l; K.line('bronze', [tuple(p), tuple(q)], .0022, 3)
        if kind == 0: turned(K, 'bronze', BELL, q, 8, .085)
        elif kind == 1: n = 12; x = unit(V3(G.uniform(-1, 1), G.uniform(-1, 1), 0)); r = .034; v = [tuple(q - Z * r + x * math.cos(t) * r + Z * math.sin(t) * r + np.cross(Z, x) * e * .003) for e in (-1, 1) for t in np.linspace(0, tau, n + 1)[:-1]]; K.put('gold', v, [tuple(range(n)), tuple(range(n, 2 * n))[::-1]] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)])
        else: turned(K, 'bronze', [(.001, 0), (.35, -.12), (.5, -.45), (.3, -.8), (.02, -1.)], q, 6, .040)
    def grow(P, r, n, deep):
        C = curve(P, n); N = len(C); K.line('bronze', [tuple(c) for c in C], [r * (1 - .72 * i / (N - 1)) + r * .16 * (i % 4 == 2) for i in range(N)], 8 if deep == 0 else 6)
        for i in range(2, N - 1, 2 if deep else 1):
            d = unit(C[min(N - 1, i + 1)] - C[i - 1]); s = unit(np.cross(d, Z)); q = 1 if i % 2 else -1; leaf(K, C[i] + s * q * r * .5, d * .8 + s * q * (.7 + .3 * G.random()) + Z * G.uniform(.1, .6), Z, G.uniform(.075, .115), .030, .35)
            if G.random() < (.42 if deep else .30): hang(C[i] - Z * r * .5, G.uniform(.05, .15), G.choice((0, 0, 1, 1, 2)))
        d = unit(C[-1] - C[-2]); flower(C[-1], d, .075 if deep else .10); return C
    C = grow([(0, 0, 0), (.22, .02, .05), (.46, -.03, .17), (.70, .02, .25), (.88, .0, .40)], .030, 5, 0); bird(C[-1], V3(1, 0, 0), .8)
    for i, (at, q, l) in enumerate(((4, 1, .44), (7, -1, .42), (10, 1, .36), (13, -1, .30), (16, 1, .22))):
        p = C[at]; d = unit(V3(.62, q * .78, .22 + .1 * (i % 2))); E = grow([p, p + d * l * .35 + V3(0, 0, -.015), p + d * l * .72 + V3(.02, 0, .045), p + d * l + V3(.03, q * -.02, .13)], .015, 4, 1); (i % 2 == 0) and bird(E[-1], d, .62)
    three('spray', K, 1500, 330)
def bells():      # a tree that died standing, and what somebody hung in it
    for name, seed in (('belltree1', 3), ('belltree2', 8)):
        K = Kit(); G = random.Random(seed); tips = []
        def grow(p, d, r, l, k):
            m = 3 if k > 2 else 2; pts = [p]; e = d
            for i in range(m): e = unit(e + V3(G.uniform(-.28, .28), G.uniform(-.28, .28), G.uniform(-.10, .16))); pts.append(pts[-1] + e * l / m)
            K.line('wood', [tuple(q) for q in pts], [r * (1 - .38 * i / m) for i in range(m + 1)], 9 if k == 5 else 6 if k > 2 else 4)
            if k <= 3: tips.append(pts[-1])
            if k == 0: return
            for j in range(3 if k in (5, 4) else 2):
                a = G.uniform(0, tau); s = unit(np.cross(e, V3(math.cos(a), math.sin(a), .1))); grow(pts[-1] if j else pts[-2] + (pts[-1] - pts[-2]) * G.uniform(.2, .9), unit(e * .62 + s * .85 + V3(0, 0, .16)), r * (.60 if j else .50), l * G.uniform(.60, .80), k - 1)
        grow(V3(0, 0, -.03), V3(G.uniform(-.1, .1), .05, 1), .036, .34, 5); [K.line('wood', [(0, 0, .06), (.07 * math.cos(t), .07 * math.sin(t), .015), (.15 * math.cos(t + .3), .15 * math.sin(t + .3), -.03)], [.028, .018, .006], 5) for t in np.linspace(0, tau, 6)[:-1]]
        G.shuffle(tips)
        for p in tips[:26]:
            l = G.uniform(.02, .09); s = G.uniform(.045, .085)
            if p[2] - l - s * .6 < .14: continue
            K.line('bronze', [tuple(p), tuple(p - V3(0, 0, l))], .0016, 3); turned(K, 'bronze', BELL, p - V3(0, 0, l), 8, s)
        three(name, K, 1500, 330)
def bat():      # hanging, the wings wrapped round: just like a small bell. Flying: a rag with ears
    K = Kit(); turned(K, 'bronze', [(.0, .02), (.06, .0), (.12, -.05), (.17, -.16), (.20, -.34), (.235, -.50), (.29, -.62), (.27, -.625), (.17, -.55), (.0, -.50)], (0, 0, 0), 12); [K.line('bronze', [(q * .035, 0, .0), (q * .045, 0, .07), (q * .02, -.04, .10)], [.014, .012, .005], 4) for q in (-1, 1)]; c = Clay((-.16, -.18, -.80), (.16, .16, -.42), .012); c.ell((0, 0, -.60), (.085, .095, .10), .02); c.cone((0, -.06, -.64), (0, -.13, -.67), .045, .028, .02); [c.cone((q * .045, .01, -.67), (q * .10, .02, -.79), .035, .008, .01) for q in (-1, 1)]; m = join(bake.gather(K), mesh(c, I['fur'], 500)); bake.light(m, 12, .5, None, eps=.01, floor=False); OUT['batb'] = m; OUT['batb_far'] = thin(m, 70)
    c = Clay((-.2, -.42, -.2), (.2, .36, .22), .013); c.ell((0, .02, 0), (.10, .20, .095), .03); c.ell((0, -.20, .02), (.078, .092, .076), .03); c.cone((0, -.26, .01), (0, -.33, .0), .042, .026, .02); [c.cone((q * .045, -.19, .07), (q * .085, -.17, .19), .036, .008, .01) for q in (-1, 1)]; body = mesh(c, I['fur'], 420); W = []
    for q in (-1, 1):
        n = 9; t = np.linspace(0, 1, n); lead = np.stack([.06 + .92 * t, -.10 - .16 * np.sin(t * 2.4) + .10 * t * t, .02 * np.sin(t * 3)], 1); tail = np.stack([.05 + .90 * t, .22 - .02 * t - .16 * t ** 2 - .085 * np.abs(np.sin(t * math.pi * 3)), np.zeros(n) - .01], 1); P = np.concatenate([lead, (lead + tail) / 2 + [0, 0, .028], tail]) * [q, 1, 1]; T = np.array([a for j in range(2) for i in range(n - 1) for o in [j * n + i] for a in ((o, o + 1, o + n + 1), (o, o + n + 1, o + n))]); W.append(dict(P=P, N=slopes(P, T), U=np.zeros((len(P), 2)), C=np.full(len(P), I['fur']), F=T))
    m = join(body, *W); bake.light(m, 8, .5, None, eps=.01, floor=False); OUT['bat'] = m; OUT['bat_far'] = thin(m, 60); print('THING bat', len(m['F']), len(OUT['batb']['F']))
def tufts(c, a=.010, f=34.): X, Y, Z = c.grid(); c.D += a * (np.sin(X * f + 3 * np.sin(Z * f * .23)) * np.sin(Y * f * 1.1 + 2 * np.sin(X * f * .31)) + .7 * np.sin(Z * f * .55 + 3 * np.sin((X + Y) * f * .27)))
def part(name, m, n, far): a = thin(m, n); a['N'] = slopes(a['P'], a['F']); bake.light(a, 14, .5, None, eps=.006, floor=False); OUT[name] = a; OUT[name + '_far'] = thin(a, far); print('THING', name, len(a['F']), far)
def monkey():
    c = Clay((-.40, -.42, -.24), (.40, .34, .86), .0135); c.ell((0, .02, .03), (.20, .19, .17), .05); c.ell((0, -.02, .28), (.185, .180, .25), .08); c.ell((0, -.05, .52), (.225, .185, .18), .08); [c.ell((q * .20, -.05, .60), (.10, .105, .10), .06) for q in (-1, 1)]; c.ell((0, .06, .60), (.20, .13, .16), .08); c.cone((0, -.06, .62), (0, -.14, .76), .115, .095, .05); [c.cone((.10 * math.cos(t) * 1.3, .04 + .03 * math.sin(t), .66), (.17 * math.cos(t) * 1.3, .10 + .05 * math.sin(t), .50), .05, .014, .03) for t in np.linspace(.2, 2.9, 6)]; tufts(c, .013); part('mbody', mesh(c, I['fur'], 9000), 1300, 170)
    c = Clay((-.32, -.30, -.26), (.32, .32, .36), .0115); c.ell((0, .02, .07), (.165, .175, .165), .03); c.ell((0, -.06, -.03), (.125, .13, .12), .04); [c.ell((q * .165, .02, .06), (.030, .050, .060), .012) for q in (-1, 1)]; c.ell((0, -.165, .03), (.105, .06, .115), .02, True)
    for t in np.linspace(-.9, math.pi + .9, 15): c.cone((.12 * math.cos(t), -.02, .06 + .13 * math.sin(t)), (.235 * math.cos(t), .06, .07 + .25 * math.sin(t)), .055, .010, .03)
    tufts(c, .008, 40); part('mhead', mesh(c, I['fur'], 9000, lambda P: np.where((np.abs(P[:, 0]) < .10) & (P[:, 1] < -.055) & (P[:, 2] < .125) & (P[:, 2] > -.08), I['dark'], I['fur'])), 1100, 130)
    # The mask: a calm face of bone with a rim of gold; it hangs before the head on a cord
    c = Clay((-.19, -.32, -.22), (.19, -.04, .25), .0072); c.ell((0, -.115, .02), (.150, .115, .200), .012); face(c, 0, -.215, .015, 1.26, -.8); c.ell((0, -.045, .02), (.128, .115, .180), .008, True); c.box((0, .08, 0), (.3, .11, .3), .004, .004, True)
    for q in (-1, 1): c.ell((q * .063, -.215, .042), (.030, .060, .0095), .004, True); c.cone((q * .02, -.232, -.108), (q * .055, -.220, -.088), .008, .004, .006, True)
    c.ell((0, -.226, .125), (.020, .016, .024), .008); part('mmask', mesh(c, I['bone'], 24000, lambda P: np.where(((np.abs(P[:, 0]) / .150) ** 2 + ((P[:, 2] - .02) / .2) ** 2 > .82) | ((np.abs(P[:, 0]) < .022) & (P[:, 2] > .10) & (P[:, 2] < .15)), I['gold'], I['bone'])), 1900, 170)
    c = Clay((-.13, -.13, -.44), (.13, .13, .13), .0115); c.chain([(0, 0, .0, .088), (0, .012, -.16, .080), (0, 0, -.33, .062)], .03); [c.cone((.05 * math.cos(t), .05 * math.sin(t), -.10 - .03 * (i % 3)), (.085 * math.cos(t), .085 * math.sin(t), -.24 - .04 * (i % 3)), .03, .008, .02) for i, t in enumerate(np.linspace(0, tau, 9)[:-1])]; tufts(c, .007, 40); part('marm', mesh(c, I['fur'], 5000), 420, 60)
    c = Clay((-.13, -.16, -.60), (.13, .12, .11), .0095); c.chain([(0, 0, 0, .064), (0, 0, -.18, .054), (0, 0, -.34, .034)], .025); c.ell((0, -.005, -.385), (.042, .024, .055), .015); [c.chain([((i - 1.5) * .020, -.005, -.42, .015), ((i - 1.5) * .026, -.02, -.49, .013), ((i - 1.5) * .027, -.055, -.535, .009)], .006) for i in range(4)]; c.chain([(.035, -.01, -.37, .015), (.060, -.03, -.42, .012), (.055, -.055, -.455, .009)], .008); tufts(c, .004, 44); part('mfore', mesh(c, I['fur'], 9000, lambda P: np.where(P[:, 2] < -.36, I['dark'], I['fur'])), 620, 80)
    c = Clay((-.17, -.17, -.42), (.17, .17, .16), .0125); c.chain([(0, 0, 0, .125), (0, -.01, -.15, .110), (0, 0, -.31, .070)], .04); tufts(c, .009, 38); part('mthigh', mesh(c, I['fur'], 5000), 420, 60)
    c = Clay((-.12, -.30, -.46), (.12, .12, .10), .0105); c.chain([(0, 0, 0, .070), (0, .015, -.15, .058), (0, 0, -.30, .036)], .025); c.chain([(0, .03, -.335, .036), (0, -.07, -.345, .036), (0, -.14, -.350, .026)], .015); [c.cone(((i - 1.5) * .020, -.14, -.350), ((i - 1.5) * .030, -.225, -.360), .015, .010, .006) for i in range(4)]; tufts(c, .004, 44); part('mshin', mesh(c, I['fur'], 7000, lambda P: np.where(P[:, 2] < -.31, I['dark'], I['fur'])), 520, 70)
    c = Clay((-.10, -.10, -.10), (.10, 1.02, .52), .012); c.chain([(0, 0, 0, .052), (0, .24, -.03, .046), (0, .50, .06, .042), (0, .72, .24, .036), (0, .80, .42, .026), (0, .74, .46, .016)], .02); tufts(c, .006, 40); part('mtail', mesh(c, I['fur'], 5000), 420, 60)
def snake():      # the watcher with one eye: it lies along -y, the neck ends at y = 0 with a radius of one
    ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1)); c = Clay((-1.75, -4.55, -1.30), (1.75, .50, 1.95), .030)
    c.chain([(0, .4, 0, 1.0), (0, -.3, .02, 1.0), (0, -1.0, .10, 1.02)], .10); c.ell((0, -1.75, .22), (1.30, 1.25, .86), .25); c.ell((0, -2.75, .06), (.92, 1.35, .60), .30); c.ell((0, -3.65, -.02), (.62, .62, .44), .25)
    for q in (-1, 1):
        c.ell((q * .98, -1.45, -.02), (.52, .82, .56), .22); c.cone((q * .62, -1.05, .72), (q * .86, -2.30, .66), .24, .15, .10); c.cone((q * .86, -2.30, .66), (q * .40, -3.55, .32), .15, .08, .10); c.ell((q * .30, -4.02, .20), (.085, .10, .07), .03, True)      # jowls, the brow, nostrils
        c.ell((q * 1.02, -2.05, .40), (.24, .30, .15), .05, True); c.cone((q * 1.00, -1.86, .47), (q * .99, -2.30, .36), .075, .05, .03)      # where eyes were: grown over
        P = [(q * .66, -.86, .86, .235), (q * .92, -.45, 1.18, .205), (q * 1.06, .02, 1.36, .165), (q * 1.02, .40, 1.62, .115), (q * 1.10, .46, 1.88, .045)]; c.chain(P, .05); c.cone(P[1][:3], (q * 1.42, -.62, 1.56), .15, .035, .05); c.cone(P[2][:3], (q * 1.46, -.10, 1.72), .12, .030, .04)      # horns, forked like a stag's
        for i in range(7): t = i / 6; c.ell((q * (1.18 - .62 * t ** 1.5), -1.55 - 2.35 * t, -.12 - .02 * t), (.12, .20, .075), .03)      # the lip
    c.ell((0, -1.98, 1.05), (.52, .74, .42), .16); c.ell((0, -2.06, 1.22), (.33, .52, .40), .05, True)      # the lid of the one eye
    c.cone((0, -2.75, .72), (0, -3.95, .38), .13, .06, .10); [c.cone((0, -1.05 + .26 * i, .98 - .03 * i), (0, -.75 + .30 * i, 1.42 - .10 * i), .13, .02, .05) for i in range(4)]
    X, Y, Z = c.grid(); mz = -.18 - .06 * np.sin((Y + 2) * 1.6); c.D = np.maximum(c.D, -np.maximum(np.maximum(np.abs(Z - mz) - .035, Y + 1.30), -4.6 - Y)); up = c.D.copy()
    rows = np.sin((Y * 1.0) * 17 + 1.6 * np.cos(np.arctan2(X, Z + .4) * 14)); c.D -= .022 * rows * ss(-3.4, -2.2, Y) * (Z > -.2)
    P0 = c.D.copy(); c.D = np.maximum(P0, np.where(Y < -1.25, mz - Z, -9)); wear(c, .008, 9); eye = lambda P: np.where((np.abs(P[:, 2] + .18) < .10) & (np.abs(P[:, 0]) < 1.0 - .1 * (P[:, 1] < -3)) & (P[:, 1] < -1.45) & (P[:, 1] > -3.9) & (np.abs(P[:, 0]) < .9 + .15 * (P[:, 1] + 1.5)), I['dark'], I['scale'])
    a = mesh(c, I['scale'], 60000); K = Kit()
    for q in (-1, 1): [K.line('bone', [(q * x, y, -.05), (q * (x + .03), y - .10, -.05 - l * .55), (q * x, y - .02, -.05 - l)], [r, r * .7, r * .08], 7) for x, y, l, r in ((.44, -3.72, 1.10, .105), (.62, -3.30, .42, .06), (.80, -2.80, .36, .055), (.93, -2.35, .32, .05))]
    t = bake.gather(K); h = thin(a, 13000); h['N'] = slopes(h['P'], h['F']); h['U'] = np.column_stack([np.arctan2(h['P'][:, 0], h['P'][:, 2] + .3) * 3.2, h['P'][:, 1] * 2.6]); h = join(h, t); bake.light(h, 18, 1.4, None, eps=.02, floor=False); OUT['snakehead'] = h; OUT['snakehead_far'] = thin(h, 1500)
    c.D = np.maximum(up, np.maximum(Z - mz, Y + 1.22)); wear(c, .008, 9); a = mesh(c, I['scale'], 30000); K = Kit(); [K.line('bone', [(q * x, y, -.22), (q * x, y - .05, -.22 + l * .6), (q * x, y + .02, -.22 + l)], [r, r * .7, r * .08], 6) for q in (-1, 1) for x, y, l, r in ((.40, -3.60, .52, .08), (.60, -3.10, .28, .05), (.76, -2.6, .26, .05))]; K.line('petal', [(0, -1.6, -.30), (0, -2.6, -.24), (0, -3.3, -.30)], [.30, .22, .10], 8); h = thin(a, 4200); h['N'] = slopes(h['P'], h['F']); h['U'] = np.column_stack([np.arctan2(h['P'][:, 0], h['P'][:, 2] + .3) * 3.2, h['P'][:, 1] * 2.6]); h = join(h, bake.gather(K)); bake.light(h, 14, 1.0, None, eps=.02, floor=False); OUT['snakejaw'] = h; OUT['snakejaw_far'] = thin(h, 500); print('THING snake', len(OUT['snakehead']['F']), len(h['F'])); void = eye
def hand():      # what reaches out of the open beak: an arm too long, fingers too thin. It comes out along -y
    c = Clay((-.22, -1.42, -.20), (.22, .10, .20), .010); c.chain([(0, .05, 0, .060), (0, -.35, .012, .052), (0, -.78, -.01, .036)], .02); c.ell((0, -.90, -.005), (.070, .10, .030), .02); [c.chain([((i - 1.5) * .034, -.97, .0, .017), ((i - 1.5) * .048, -1.13, .018, .015), ((i - 1.5) * .056, -1.27, -.010, .012), ((i - 1.5) * .058, -1.37, -.050, .007)], .008) for i in range(4)]; c.chain([(.060, -.88, -.01, .020), (.120, -.98, -.02, .015), (.135, -1.08, -.05, .010)], .01); wear(c, .003, 22); part('hand', mesh(c, I['bone'], 12000), 1100, 160)
def loot():      # what the monkeys have carried together
    K = Kit(); G = random.Random(12)
    def tube(p, a, l, r, glow): d = V3(math.cos(a), math.sin(a), G.uniform(-.1, .25)); K.line('dark', [tuple(p), tuple(p + d * l * .72)], r, 9); K.line('dark', [tuple(p + d * l * .72), tuple(p + d * l * .82), tuple(p + d * l)], [r, r * 1.5, r * 1.5], 9); glow and K.line('glow', [tuple(p + d * l), tuple(p + d * l * 1.02)], r * 1.3, 9)
    for i in range(26): r = .92 * math.sqrt(G.random()); a = G.uniform(0, tau); h = .62 * (1 - r) ** 1.1; p = V3(math.cos(a) * r, math.sin(a) * r, h); k = i % 6; (tube(p, G.uniform(0, tau), .34, .034, i % 12 == 0) if k == 0 else turned(K, 'gold', [(.0, .0), (.42, .0), (.60, .10), (.72, .28), (.69, .30), (.55, .14), (.0, .08)], p, 16, .22) if k == 1 else turned(K, 'bronze', BELL, p + V3(0, 0, .20), 12, .40) if k == 2 else K.cyl('gold', tuple(p), .10, .03, 14) if k == 3 else turned(K, 'gold', [(.0, 0), (.30, 0), (.18, .16), (.44, .55), (.50, .85), (.17, 1.35), (.26, 1.82), (.12, 1.65)], p, 12, .22) if k == 4 else K.box('red', tuple(p), (.26, .18, .14)))
    for i in range(170): r = 1.05 * math.sqrt(G.random()); a = G.uniform(0, tau); K.cyl('gold', (math.cos(a) * r, math.sin(a) * r, .58 * max(0, 1 - r) ** 1.1 + G.uniform(0, .04)), .055, .012, 9)
    n = 15; [K.line('gold', [(math.cos(tau * i / n) * r, math.sin(tau * i / n) * r, .1 + .2 * (1 - r)), (math.cos(tau * i / n) * (r + .05), math.sin(tau * i / n) * (r + .05), .14 + .2 * (1 - r))], .02, 5) for i, r in ((i, .5 + .3 * ((i * 7) % 5) / 5) for i in range(n))]; put('loot', bake.gather(K), 700, 12, .6)
def fruit():      # one of the nine suns: a cage of bronze ribs, and in it a light
    K = Kit(); n = 9; [K.line('bronze', [(math.sin(u) * math.cos(t + .5 * u) * .5, math.sin(u) * math.sin(t + .5 * u) * .5, -math.cos(u) * .5) for u in np.linspace(.12, math.pi - .12, 10)], .028, 5) for t in np.linspace(0, tau, n + 1)[:-1]]; turned(K, 'glow', [(.001, -.40), (.24, -.32), (.37, -.12), (.37, .12), (.24, .32), (.001, .40)], (0, 0, 0), 12); [K.cyl('bronze', (0, 0, z), .12, .06, 10) for z in (-.54, .48)]; K.line('bronze', [(0, 0, .5), (0, 0, .95)], .022, 5); [leaf(K, (0, 0, .50), (math.cos(t), math.sin(t), -.05), (0, 0, 1), .40, .20, -.5) for t in np.linspace(0, tau, 7)[:-1]]; put('fruit', bake.gather(K), 260, 10, .4)
P = dict(spray=spray, bells=bells, bat=bat, monkey=monkey, snake=snake, hand=hand, loot=loot, fruit=fruit)
if WHAT != 'pack': P[WHAT](); np.savez_compressed(f'{W}/{WHAT}.npz', **{f'{n}/{k}': v for n, m in OUT.items() for k, v in m.items()})
else:
    M = {}
    for p in P:
        if not os.path.exists(f'{W}/{p}.npz'): continue
        z = np.load(f'{W}/{p}.npz')
        for k in z.files: n, a = k.split('/'); M.setdefault(n, {})[a] = z[k]
    bake.pack(M, [], f'{REST[0]}/life.bin')

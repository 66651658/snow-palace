"""What lies under the ice: one corner of a palace, seen in falling. Blender -b --factory-startup --python art/deep.py -- <public/a>
Vertices carry a colour number and how much of the light from above reaches them."""
import sys, os, math, gzip, random, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from hall import Kit; from mathutils import Vector; from mathutils.bvhtree import BVHTree
OUT = sys.argv[sys.argv.index('--') + 1]; random.seed(8); K = Kit(); R = random.uniform
def bell(p, s):     # a six-sided bronze bell on a chain: bands, studs in rows, a lip that swings out between the corners
    X = lambda r, t, z: (p[0] + math.cos(t) * r * s, p[1] + math.sin(t) * r * s, p[2] + z * s); prof = [(-.02, .10), (.0, .34), (-.10, .60), (-.24, .70), (-.27, .76), (-.33, .76), (-.36, .71), (-1.0, .80), (-1.03, .87), (-1.12, .87), (-1.15, .82), (-1.75, .95), (-1.78, 1.03), (-1.88, 1.04), (-1.92, 1.0), (-2.25, 1.20), (-2.30, 1.18), (-2.2, 1.08), (-1.7, .86), (-.5, .62)]; n = 48; v = []
    for z, r in prof:
        for i in range(n): t = 2 * math.pi * i / n; f = (t + math.pi / 6) % (math.pi / 3) - math.pi / 6; six = math.cos(math.pi / 6) / math.cos(math.pi / 6 - abs(f)) if r > .4 else 1; w = abs(f) / (math.pi / 6); six = (1 - .13 * (1 - w ** 2)) if r > .4 else 1; v.append(X(r * six, t, z + (.30 * (1 - w ** 1.6) if z < -2.0 and r > 1.0 else 0)))
    m = len(prof); K.put('beast', v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m - 1) for i in range(n)])
    for k in range(6):
        t = k * math.pi / 3 + math.pi / 6; K.line('beast', [X(r + .02, t, z) for z, r in [(-.26, .72), (-1.05, .84), (-1.8, 1.0), (-2.28, 1.2)]], [.035 * s] * 4, 8)
        for row, (z, r) in enumerate([(-.52, .735), (-.70, .76), (-.88, .785), (-1.30, .845), (-1.46, .875), (-1.62, .905)]):
            for u in (-.24, 0., .24): t = k * math.pi / 3 + u; c = r * (1 - .13 * (1 - (abs(u) / (math.pi / 6)) ** 2)); K.line('beast', [X(c - .02, t, z), X(c + .05, t, z), X(c + .10, t, z)], [.060 * s, .048 * s, .012 * s], 9)
    for i in range(9): z = .10 + i * .26; q = i % 2; K.line('beast', [(p[0] + (math.cos(u) * .10 * s if q else 0), p[1] + (0 if q else math.cos(u) * .10 * s), p[2] + (z + math.sin(u) * .17) * s) for u in np.linspace(0, 2 * math.pi, 13)], .035 * s, 7)
    K.line('beast', [X(0, 0, -.3), X(.05, 1, -1.6), X(.08, 1, -2.35)], [.03 * s, .04 * s, .05 * s], 8); K.line('beast', [X(.08, 1, z) for z in (-2.30, -2.42, -2.62, -2.76)], [.03 * s, .22 * s, .22 * s, .04 * s], 14)
    for k in range(26): t = R(0, 6.28); f = (t + math.pi / 6) % (math.pi / 3) - math.pi / 6; w = abs(f) / (math.pi / 6); z = -2.27 + .30 * (1 - w ** 1.6); r = 1.15 * (1 - .13 * (1 - w ** 2)); l = .15 + .95 * random.random() ** 2.2; K.line('ice', [X(r, t, z + .04), X(r, t, z - l * .4), X(r, t, z - l)], [.055 * s, .034 * s, .004 * s], 6)
K.terrace((0, 0, -9), 50, 30, 4.2, 2, 1.2); a, b, H = 38, 20, 23; top = K.hall((0, 0, 0), a, b, 2, H, 8.4, glow=False, pitch=1.15, rise=.66, up=.13)
for q in (-1, 1):
    for r in (-1, 1):  K.cyl('red', (q * (a + 1.4), r * (b + 1.4), -1), 1.7, H + 1.8, 20); K.cyl('stone', (q * (a + 1.4), r * (b + 1.4), -1), 2.7, 1.5, 20, 2.0)
tm = K.m['tile']; V = np.concatenate(tm[0])       # icicles along the edges of the roofs
for q in (-1, 1):
    for r in (-1, 1): w = V[V[:, 2] < H + 8]; c = w[np.argmax(w[:, 0] * q + w[:, 1] * r)]; print('corner', c); bell((c[0] - q * 1.0, c[1] - r * 1.0, c[2] - 4.6), 1.75)
low = {}
for x, y, z in V[::3]:
    k = (round(x / 1.1), round(y / 1.1)); low[k] = min(low.get(k, (9e9,))[0:1] + ((z,)), default=None) if False else (z, x, y) if k not in low or low[k][0] > z else low[k]
for z, x, y in low.values():
    if (abs(x) > a + 3.2 or abs(y) > b + 3.2) and random.random() < .85: l = .7 + (5.0 + 3.0 * (abs(x) > a and abs(y) > b)) * random.random() ** 2.4; r = .10 + .055 * l; K.line('ice', [(x, y, z), (x + R(-.05, .05), y, z - l * .45), (x + R(-.08, .08), y, z - l)], [r, r * .6, .01], 5)
for x, y in [(q * (a + 1.4), r * (b + 1.4)) for q in (-1, 1) for r in (-1, 1)]:      # ice run down the columns
    for k in range(30): t = R(0, 6.28); z = R(8, 22); l = R(4, 15); K.line('ice', [(x + math.cos(t) * 1.6, y + math.sin(t) * 1.6, z), (x + math.cos(t) * 1.95, y + math.sin(t) * 1.95, z - l * .3), (x + math.cos(t) * 1.6, y + math.sin(t) * 1.75, z - l)], [.08, .20, .03], 7)
ID = dict(tile=0, ridge=1, wood=2, red=3, wall=4, paint=5, bracket=6, stone=7, beast=8, ice=9, glow=4); P, C, F, n = [], [], [], 0
for k, (v, f, _) in K.m.items():
    v = np.concatenate(v); P.append(v); C.append(np.full(len(v), ID[k])); F += [(q[0] + n, q[i] + n, q[i + 1] + n) for q in f for i in range(1, len(q) - 1)]; n += len(v)
P = np.concatenate(P); C = np.concatenate(C); F = np.array(F, 'u4'); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); N = np.zeros_like(P); [np.add.at(N, F[:, i], fn) for i in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
tree = BVHTree.FromPolygons([Vector(p) for p in P], F.tolist(), all_triangles=True); D = [Vector((math.cos(t) * r, math.sin(t) * r, z)) for i in range(14) for t, z in [(i * 2.39996, .35 + .65 * (i + .5) / 14)] for r in [math.sqrt(1 - z * z)]]; A = np.zeros(n)
for i in range(n): o = Vector(P[i] + N[i] * .06); A[i] = sum(max(0., .35 + .65 * d.dot(Vector(N[i]))) for d in D if tree.ray_cast(o, d, 60.)[0] is None) / len(D)
P = P[:, [0, 2, 1]] * [1, 1, -1]; s = 100.; print('DEEP verts', n, 'tris', len(F), 'box', P.min(0), P.max(0), 'light', A.mean()); blob = np.array([n, F.size], '<u4').tobytes() + np.column_stack([np.round(P / s * 32767), C * 256 + np.round(np.clip(A, 0, 1) * 255)]).astype('<i4').astype('<u2').tobytes() + F.astype('<u4').tobytes(); open(f'{OUT}/deep.bin', 'wb').write(gzip.compress(blob, 9))

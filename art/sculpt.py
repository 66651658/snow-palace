"""Sculpting with distances: add and cut round shapes on a grid, take the skin off as a mesh (surface nets)."""
import numpy as np
class Clay:
    def __init__(s, lo, hi, cell):
        s.lo = np.array(lo, 'f4'); s.c = cell; s.n = np.ceil((np.array(hi) - s.lo) / cell).astype(int) + 1; s.D = np.full(s.n, 9e9, 'f4'); s.ax = [s.lo[i] + np.arange(s.n[i], dtype='f4') * cell for i in range(3)]
    def win(s, lo, hi):      # only the part of the grid a shape can reach
        a = np.clip(np.floor((np.array(lo) - s.lo) / s.c).astype(int), 0, s.n - 1); b = np.clip(np.ceil((np.array(hi) - s.lo) / s.c).astype(int) + 1, a + 1, s.n); w = tuple(slice(i, j) for i, j in zip(a, b)); return w, np.meshgrid(*[s.ax[i][w[i]] for i in range(3)], indexing='ij', sparse=True)
    @staticmethod
    def sm(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
    def put(s, w, d, k, cut=False):
        o = s.D[w]; s.D[w] = -s.sm(-o, d, k) if cut else np.where(o > 8e9, d, s.sm(o, d, k))
    def ell(s, c, r, k=.02, cut=False, R=None):       # R: 3x3 turn
        c, r = np.array(c, 'f4'), np.array(r, 'f4'); m = (max(r) if R is not None else r) + 4 * k + 3 * s.c; w, (X, Y, Z) = s.win(c - m, c + m); X, Y, Z = X - c[0], Y - c[1], Z - c[2]
        if R is not None: X, Y, Z = (R[0][i] * X + R[1][i] * Y + R[2][i] * Z for i in range(3))
        a = np.sqrt((X / r[0]) ** 2 + (Y / r[1]) ** 2 + (Z / r[2]) ** 2); b = np.sqrt((X / r[0] ** 2) ** 2 + (Y / r[1] ** 2) ** 2 + (Z / r[2] ** 2) ** 2); s.put(w, a * (a - 1) / (b + 1e-6), k, cut)
    def cone(s, a, b, ra, rb=None, k=.02, cut=False, flat=None):    # flat: (direction, how much thinner)
        a, b = np.array(a, 'f4'), np.array(b, 'f4'); rb = ra if rb is None else rb; m = max(ra, rb) + 4 * k + 3 * s.c; w, (X, Y, Z) = s.win(np.minimum(a, b) - m, np.maximum(a, b) + m); d = b - a; h = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d + 1e-9), 0, 1); p = X - a[0] - d[0] * h, Y - a[1] - d[1] * h, Z - a[2] - d[2] * h; q = p[0] ** 2 + p[1] ** 2 + p[2] ** 2
        if flat is not None: f = np.array(flat[0], 'f4'); f /= np.linalg.norm(f); u = p[0] * f[0] + p[1] * f[1] + p[2] * f[2]; q = q + u * u * (flat[1] ** 2 - 1)
        s.put(w, np.sqrt(q) - (ra + (rb - ra) * h), k, cut)
    def box(s, c, r, k=.02, round=.02, cut=False, R=None):
        c, r = np.array(c, 'f4'), np.array(r, 'f4'); m = (np.full(3, np.linalg.norm(r)) if R is not None else r) + 4 * k + 3 * s.c; w, (X, Y, Z) = s.win(c - m, c + m); X, Y, Z = X - c[0], Y - c[1], Z - c[2]
        if R is not None: X, Y, Z = (R[0][i] * X + R[1][i] * Y + R[2][i] * Z for i in range(3))
        x, y, z = np.abs(X) - r[0] + round, np.abs(Y) - r[1] + round, np.abs(Z) - r[2] + round; s.put(w, np.sqrt(np.maximum(x, 0) ** 2 + np.maximum(y, 0) ** 2 + np.maximum(z, 0) ** 2) + np.minimum(np.maximum(x, np.maximum(y, z)), 0) - round, k, cut)
    def chain(s, P, k=.02): [s.cone(P[i][:3], P[i + 1][:3], P[i][3], P[i + 1][3], k) for i in range(len(P) - 1)]
    def grid(s): return np.meshgrid(*s.ax, indexing='ij', sparse=True)
    def skin(s):
        g = s.D < 0; D = s.D; n = s.n; P = np.zeros(tuple(n - 1) + (3,), 'f4'); W = np.zeros(tuple(n - 1), 'f4'); of = lambda o: tuple(slice(o[i], n[i] - 1 + o[i]) for i in range(3))
        for ax in range(3):
            u, v = [i for i in range(3) if i != ax]
            for i in (0, 1):
                for j in (0, 1):
                    o = [0, 0, 0]; o[u], o[v] = i, j; e = list(o); e[ax] = 1; a, b = D[of(o)], D[of(e)]; c = (a < 0) != (b < 0); t = np.where(c, a / np.where(c, a - b, 1), 0); W += c
                    for q in range(3): P[..., q] += c * (t if q == ax else o[q])
        act = W > 0; I = np.full(act.shape, -1, 'i4'); I[act] = np.arange(act.sum()); idx = np.argwhere(act); V = s.lo + (idx + P[act] / W[act][:, None]) * s.c; F = []
        for ax in range(3):
            u, v = [(1, 2), (2, 0), (0, 1)][ax]; a = np.moveaxis(D, (ax, u, v), (0, 1, 2)); J = np.moveaxis(I, (ax, u, v), (0, 1, 2)); c = (a[:-1, 1:-1, 1:-1] < 0) != (a[1:, 1:-1, 1:-1] < 0); s0 = (a[:-1, 1:-1, 1:-1] < 0)[c]; k = np.argwhere(c); x, y, z = k.T; q = np.stack([J[x, y, z], J[x, y + 1, z], J[x, y + 1, z + 1], J[x, y, z + 1]], 1); q = np.where(s0[:, None], q, q[:, ::-1]); F.append(q)
        Q = np.concatenate(F); Q = Q[(Q >= 0).all(1)]; return V.astype('f8'), Q
def slopes(P, T): N = np.zeros_like(P); fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); [np.add.at(N, T[:, i], fn) for i in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)
def mesh(clay, stuff, tris=None, C=None):
    """Skin → dict for bake.pack, thinned by Blender when tris is given. C(P) may give a stuff number for every vertex."""
    P, Q = clay.skin(); T = np.concatenate([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]])
    if tris and len(T) > tris:
        import bpy; me = bpy.data.meshes.new('x'); me.from_pydata(P.tolist(), [], T.tolist()); o = bpy.data.objects.new('x', me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / len(T); bpy.ops.object.modifier_apply(modifier='d'); me = o.data; me.calc_loop_triangles(); P = np.array([v.co[:] for v in me.vertices], 'f8'); T = np.array([t.vertices[:] for t in me.loop_triangles]); bpy.data.objects.remove(o)
    return dict(P=P, N=slopes(P, T), U=np.zeros((len(P), 2)), C=np.full(len(P), stuff) if C is None else C(P), F=T)
def join(*ms):
    n = 0; F = []
    for m in ms: F.append(m['F'] + n); n += len(m['P'])
    return {**{k: np.concatenate([m[k] for m in ms]) for k in ms[0] if k != 'F'}, 'F': np.concatenate(F)}

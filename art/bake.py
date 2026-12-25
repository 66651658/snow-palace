"""Common ground for everything that is made in Blender for the dark: sculpting with distances, baking of light, packing.
Vertices carry a place, a slope, a stuff number, how open they lie (ao), how much falls on them from above (up) and from the windows (warm)."""
import math, json, struct, gzip, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
ID = dict(tile=0, ridge=1, wood=2, red=3, wall=4, paint=5, bracket=6, stone=7, bronze=8, ice=9, glow=10, wall2=11, dark=12, gold=13, jade=14, bone=15, shell=16, skin=17, coral=18, petal=19, fur=21, scale=22, cliff=7)
def explode(P, F, uv, soft, big=3.6):
    """Cut faces get corners of their own; large ones are laid out in smaller squares so that light can change across them."""
    oP, oU, oN, oF = [], [], [], []; n = 0
    sm = [q for q, t in zip(F, soft) if t]; ha = [q for q, t in zip(F, soft) if not t]
    if sm:
        T = np.array([(q[0], q[i], q[i + 1]) for q in sm for i in range(1, len(q) - 1)]); N = np.zeros_like(P); fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); [np.add.at(N, T[:, i], fn) for i in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; use = np.unique(T); m = np.full(len(P), -1); m[use] = np.arange(len(use)); oP.append(P[use]); oU.append(uv[use]); oN.append(N[use]); oF.append(m[T]); n = len(use)
    for q in ha:
        p = P[list(q)]; nn = np.zeros(3)
        for i in range(1, len(q) - 1): nn += np.cross(p[i] - p[0], p[i + 1] - p[0])
        l = np.linalg.norm(nn)
        if l < 1e-9: continue
        nn /= l
        if len(q) == 4:
            a = max(np.linalg.norm(p[1] - p[0]), np.linalg.norm(p[2] - p[3])); b = max(np.linalg.norm(p[3] - p[0]), np.linalg.norm(p[2] - p[1])); i = min(40, max(1, math.ceil(a / big))) if min(a, b) > .5 else min(40, max(1, math.ceil(a / 7))); j = min(40, max(1, math.ceil(b / big))) if min(a, b) > .5 else min(40, max(1, math.ceil(b / 7))); u = np.linspace(0, 1, i + 1)[None, :, None]; v = np.linspace(0, 1, j + 1)[:, None, None]
            g = ((p[0] * (1 - u) + p[1] * u) * (1 - v) + (p[3] * (1 - u) + p[2] * u) * v).reshape(-1, 3); r, c = np.meshgrid(np.arange(j), np.arange(i), indexing='ij'); o = (r * (i + 1) + c).ravel(); w = i + 1; t = np.concatenate([np.column_stack([o, o + 1, o + w + 1]), np.column_stack([o, o + w + 1, o + w])])
        else: g = p; t = np.array([(0, i, i + 1) for i in range(1, len(q) - 1)])
        oP.append(g); oN.append(np.repeat(nn[None], len(g), 0)); oU.append(np.zeros((len(g), 2))); oF.append(t + n); n += len(g)
    return np.concatenate(oP), np.concatenate(oN), np.concatenate(oU), np.concatenate(oF)
def gather(K):
    P, N, U, C, F, n = [], [], [], [], [], 0
    for k, (v, f, _) in K.m.items():
        a, b, u, t = explode(np.concatenate(v), f, np.concatenate(K.x[k][0]), K.x[k][1]); P.append(a); N.append(b); U.append(u); C.append(np.full(len(a), ID[k])); F.append(t + n); n += len(a)
    return dict(P=np.concatenate(P), N=np.concatenate(N), U=np.concatenate(U), C=np.concatenate(C), F=np.concatenate(F))
def dome(n, lo=-1.): return [Vector((math.cos(i * 2.39996) * r, math.sin(i * 2.39996) * r, z)) for i in range(n) for z in [lo + (1 - lo) * (i + .5) / n] for r in [math.sqrt(max(0, 1 - z * z))]]
def light(m, rays=16, far=40., lamps=None, cone=5, eps=.05, floor=True):
    """lamps: list of (place, facing, area). z is up."""
    P, N, F = m['P'], m['N'], m['F']; n = len(P); keep = m['C'][F[:, 0]] != 10; T = BVHTree.FromPolygons(P.tolist(), F.tolist(), all_triangles=True); D = dome(rays); up = [Vector((.30 * math.cos(k * 2.4) * (k > 0), .30 * math.sin(k * 2.4) * (k > 0), 1)).normalized() for k in range(cone)]; A = np.zeros((n, 3)); ray = T.ray_cast; void = keep.size
    if lamps: LP = np.array([l[0] for l in lamps]); LN = np.array([l[1] for l in lamps]); LA = np.array([l[2] for l in lamps])
    for i in range(n):
        q = Vector(N[i]); o = Vector(P[i]) + q * eps; s = w = 0.
        for d in D:
            c = d.dot(q)
            if c <= 0.02: continue
            w += c
            if (floor and d.z < 0 and o.z + d.z * far < m.get('floor', -1e9)): continue
            h = ray(o, d, far)[3]; s += c * (1 if h is None else (h / far) ** .7 * .8)
        A[i, 0] = s / max(w, 1e-6)
        if q.z > -.35: A[i, 1] = sum(max(.0, .25 + .75 * d.dot(q)) for d in up if ray(o, d, 90.)[0] is None) / cone
        if lamps:
            v = LP - P[i]; d2 = (v * v).sum(1); near = np.argsort(d2)[:14] if len(d2) > 14 else np.arange(len(d2)); e = 0.
            for j in near:
                l = math.sqrt(d2[j]); u = v[j] / max(l, 1e-3); c = u @ N[i]; g = -(u @ LN[j])
                if m['C'][i] == 10: e = 1; break
                if c <= -.05 or g <= 0: continue
                if ray(o, Vector(u), max(.02, l - .25))[0] is None: e += max(c, .05) * g * LA[j] / (d2[j] + LA[j] * .32)
            A[i, 2] = e
    m['L'] = np.clip(A, 0, 1); return m
def pack(meshes, put, out):
    """meshes: name -> dict(P, N, U, C, L, F) with z up; the file has y up and is made of planes so that it squeezes well."""
    head = dict(m=[], put=put); blob = b''; zz = lambda d: np.where(d < 0, -2 * d - 1, 2 * d)
    def planes(a, bits):    # differences, folded, byte by byte
        a = a.astype('i8'); d = np.diff(a, prepend=0)
        if bits == 16: d = (d + 32768) % 65536 - 32768; d = zz(d); return (d & 255).astype('u1').tobytes() + (d >> 8).astype('u1').tobytes()
        if bits == 8: return ((d % 256).astype('u1')).tobytes()
        d = zz(d); return b''.join(((d >> (8 * k)) & 255).astype('u1').tobytes() for k in range(3))
    for name, m in meshes.items():
        P = m['P'][:, [0, 2, 1]] * [1, 1, -1]; N = m['N'][:, [0, 2, 1]] * [1, 1, -1]; s = float(np.abs(P).max()) * 1.0001; U = m.get('U', np.zeros((len(P), 2))); n = len(P); F = m['F']; assert n < (1 << 23)
        b = b''.join(planes(np.round(P[:, k] / s * 32767), 16) for k in range(3)) + b''.join(planes(np.round(N[:, k] * 127), 8) for k in range(3)) + b''.join(planes(np.round(U[:, k] * 64), 16) for k in range(2)) + planes(m['C'], 8) + b''.join(planes(np.round(np.sqrt(np.clip(m['L'][:, k], 0, 1)) * 255), 8) for k in range(3)) + planes(F.ravel(), 24)
        head['m'].append(dict(name=name, n=n, k=int(F.size), s=round(s, 5), at=len(blob))); blob += b
    j = json.dumps(head, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); raw = struct.pack('<I', len(j)) + j + blob; open(out, 'wb').write(gzip.compress(raw, 9)); print('PACK', out, len(raw) / 1e6, 'MB', {h['name']: (h['n'], h['k'] // 3) for h in head['m']})
def save(m, f): np.savez_compressed(f, **m)
def load(f): z = np.load(f); return {k: z[k] for k in z.files}

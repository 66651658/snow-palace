"""Timber halls for Blender: curved tiled roofs, bracket sets, columns, terraces, stairs. Metres, z up."""
import bpy, math, numpy as np
from mathutils import Vector
class Kit:
    """Gathers boxes and roof sheets by material, then makes one mesh for each."""
    def __init__(s): s.m = {}; s.x = {}
    def put(s, mat, v, f, uv=None, soft=False):      # uv: where on the tiles; soft: rounded, not cut
        v = np.asarray(v, float); e = s.x.setdefault(mat, [[], []]); e[0].append(np.zeros((len(v), 2)) if uv is None else np.asarray(uv, float)); e[1] += [soft] * len(f)
        a = s.m.setdefault(mat, [[], [], 0]); a[0].append(v); a[1] += [tuple(i + a[2] for i in q) for q in f]; a[2] += len(v)
    def box(s, mat, c, d, taper=1.):
        x, y, z = c; a, b, h = d[0] / 2, d[1] / 2, d[2]; v = [(x + i * a * (1 if k == 0 else taper), y + j * b * (1 if k == 0 else taper), z + k * h) for k in (0, 1) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        s.put(mat, v, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    def cyl(s, mat, c, r, h, n=10, r2=None):
        if s.low: n = min(n, 6)
        if s.low and r < .3: return
        r2 = r if r2 is None else r2; v = [(c[0] + math.cos(2 * math.pi * i / n) * q, c[1] + math.sin(2 * math.pi * i / n) * q, c[2] + z) for q, z in ((r, 0), (r2, h)) for i in range(n)]; s.put(mat, v, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n, 2 * n))], soft=True)
    def line(s, mat, pts, r, n=6):
        if s.low: n = min(n, 4)
        P = [Vector(p) for p in pts]; v, f = [], []
        for i, p in enumerate(P):
            t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); a = t.cross(Vector((0, 0, 1))); a = a.normalized() if a.length > 1e-3 else Vector((1, 0, 0)); b = a.cross(t); q = r[i] if hasattr(r, '__len__') else r
            v += [tuple(p + a * math.cos(2 * math.pi * k / n) * q + b * math.sin(2 * math.pi * k / n) * q) for k in range(n)]
            if i: f += [((i - 1) * n + k, (i - 1) * n + (k + 1) % n, i * n + (k + 1) % n, i * n + k) for k in range(n)]
        e = (len(P) - 1) * n; s.put(mat, v, f + [tuple(range(n))[::-1], tuple(range(e, e + n))], soft=True)
    def roof(s, c, a, b, rise, up=.10, ridge=.45, pitch=.62, hip=True, tile='tile', nv=11):
        """A hipped roof: a, b half width and depth at the eaves, ridge = its half length as a share of a."""
        x0, y0, z0 = c; ra = max(a - b, a * ridge * 1.0) if hip else a * ridge; curve = lambda t: rise * (1 - (1 - t) ** 1.0) ** 1.55; sides = [((-1, -1), (1, -1), 0), ((1, -1), (1, 1), 1), ((1, 1), (-1, 1), 0), ((-1, 1), (-1, -1), 1)]
        for (p, q, end) in sides:
            L = 2 * (b if end else a); rows = max(6, int(L / pitch)); nu = max(9, rows // 6 | 1) if s.low else rows * 4 + 1; nv = 6 if s.low else nv; v = []
            for j in range(nv):
                t = j / (nv - 1); sx, sy = a + (ra - a) * t, b * (1 - t) + .02
                for i in range(nu):
                    k = i / (nu - 1); u = p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k; w = abs(2 * k - 1); lift = up * min(a, b) * w ** 6 * (1 - t) ** 3 * 2.2; out = 1 + .02 * w ** 6 * (1 - t) ** 3; h = 0 if s.low else .11 * pitch * 1.6 * max(0, math.cos((k * L / pitch) * 2 * math.pi)); v.append((x0 + u[0] * sx * out, y0 + u[1] * sy * out, z0 + curve(t) + lift + h))
            f = [(j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu - 1)]; s.put(tile, v, f, [(k * rows / (nu - 1) + .5, j / (nv - 1) * math.hypot(b, rise) / (pitch * 1.5)) for j in range(nv) for k in range(nu)], True); s.caps(v[:nu], pitch, sx if end else 0, (p, q))
            m = len(v); s.put('wood', [(x, y, z - .5 * pitch - .12) for x, y, z in v[:nu]] + v[:nu] + [(x0 + (x - x0) * .72, y0 + (y - y0) * .72, z0 - .1) for x, y, z in v[:nu]], [(i, i + 1, nu + i + 1, nu + i) for i in range(nu - 1)] + [(2 * nu + i, 2 * nu + i + 1, i + 1, i) for i in range(nu - 1)])
        r = .028 * b + .16
        for sx in (-1, 1):
            for sy in (-1, 1): pts = [(x0 + sx * (a + (ra - a) * t) * (1 + .02 * (1 - t) ** 3), y0 + sy * (b * (1 - t) + .02) * (1 + .02 * (1 - t) ** 3), z0 + curve(t) + up * min(a, b) * (1 - t) ** 3 * 2.2 + r * .9) for t in np.linspace(0, 1, 12)]; s.line('ridge', pts, r * .8); e = Vector(pts[0]); d = (e - Vector(pts[1])).normalized(); Q = np.linspace(0, 1, 3 if s.low else 8) * math.pi / 2; s.line('ridge', [e + d * r * 2.7 * math.sin(u) + Vector((0, 0, r * 3.1 * (1 - math.cos(u)))) for u in Q], [r * (.74 * (1 - u / math.pi * 2) ** .85 + .05) for u in Q])
        s.box('ridge', (x0, y0, z0 + rise - r * .2), (2 * ra + r * 2, r * 1.9, r * 2.6))
        for q in (-1, 1): e = Vector((x0 + q * ra, y0, z0 + rise + r * 1.6)); s.line('ridge', [e, e + Vector((q * r * 1.2, 0, r * 2.4)), e + Vector((q * r * .3, 0, r * 4.6)), e + Vector((-q * r * 1.4, 0, r * 5.4))], [r * 1.5, r * 1.3, r * .8, r * .15])
        return z0 + rise
    ends = False; low = False      # low: the plain shape for far away; the waves of the tiles are left to the eye
    def caps(s, eave, pitch, _, pq):     # round ends of the cover tiles, a hanging lip between them
        if not s.ends or s.low: return
        (px, py), (qx, qy) = pq; ox, oy = (px + qx) / 2, (py + qy) / 2; r = pitch * .27
        for i in range(0, len(eave), 4):
            x, y, z = eave[i]; a = (-oy, ox); c = [(x + ox * .10 + a[0] * math.cos(t) * r, y + oy * .10 + a[1] * math.cos(t) * r, z - r * .55 + math.sin(t) * r) for t in np.linspace(0, 2 * math.pi, 9)[:-1]]; s.put('ridge', c + [(p - ox * .5, q - oy * .5, w) for p, q, w in c] + [(x + ox * .15, y + oy * .15, z - r * .55)], [(k, (k + 1) % 8, 8 + (k + 1) % 8, 8 + k) for k in range(8)] + [(16, (k + 1) % 8, k) for k in range(8)], soft=True)
            if i + 4 < len(eave): X, Y, Z = eave[i + 2]; w = pitch * .20; s.put('ridge', [(X + a[0] * u + ox * o, Y + a[1] * u + oy * o, Z + h) for u, h in ((-w, .02), (w, .02), (w * .6, -r * 1.25), (-w * .6, -r * 1.25)) for o in (.06, -.10)], [(0, 2, 4, 6), (1, 7, 5, 3), (0, 1, 3, 2), (2, 3, 5, 4), (4, 5, 7, 6), (6, 7, 1, 0)])
    def terrace(s, c, a, b, h, n=1, step=1.6, rail=True):
        x, y, z = c
        for i in range(n):
            A, B, Z = a + (n - 1 - i) * step * h, b + (n - 1 - i) * step * h, z + i * h; s.box('stone', (x, y, Z), (2 * A, 2 * B, h * .9)); s.box('stone', (x, y, Z + h * .86), (2 * A + .5, 2 * B + .5, h * .14))
            if rail:
                for sx, sy, L in ((0, -1, A), (0, 1, A), (1, 0, B), (-1, 0, B)):
                    m = max(3, int(2 * L / (9 if s.low else 2.2))); s.box('stone', (x + sx * A, y + sy * B, Z + h + .55), (2 * L if sy else .16, 2 * L if sx else .16, .16)); s.box('stone', (x + sx * A, y + sy * B, Z + h + .05), (2 * L if sy else .10, 2 * L if sx else .10, .34))
                    for k in range(m + 1): o = -L + 2 * L * k / m; s.box('stone', (x + (o if sy else sx * A), y + (o if sx else sy * B), Z + h), (.24, .24, 1.05))
        return z + n * h
    def stairs(s, c, w, run, rise, n):   # climbs towards +y
        x, y, z = c; n = max(3, n // 4) if s.low else n
        for i in range(n): s.box('stone', (x, y + run * (i + .5) / n, z), (w, run / n * 1.02, rise * (i + 1) / n))
        for q in (-1, 1): s.put('stone', [(x + q * (w / 2 + d), y + (0 if e == 0 else run), z + (0 if e == 0 else rise) + h) for d in (0, .5) for e in (0, 1) for h in (-.5, .8)], [(0, 1, 3, 2), (4, 6, 7, 5), (1, 5, 7, 3), (0, 4, 5, 1), (2, 3, 7, 6)])
    def hall(s, c, a, b, tiers=1, col=6.5, bay=4.6, glow=True, up=.10, pitch=.62, rise=.62):
        """Columns, brackets, wall behind them, roof; a second and third roof stand further in."""
        x, y, z = c
        for t in range(tiers):
            last = t == tiers - 1; h = col * (1 if t == 0 else .46); n = max(2, int(round(2 * a / bay))); m = max(1, int(round(2 * b / bay)))
            for i in range(n + 1):
                for sy in (-1, 1): s.cyl('red', (x - a + 2 * a * i / n, y + sy * b, z), .30 + .012 * a, h)
            for j in range(1, m):
                for sx in (-1, 1): s.cyl('red', (x + sx * a, y - b + 2 * b * j / m, z), .30 + .012 * a, h)
            s.box('wall', (x, y, z), (2 * a - 2.6, 2 * b - 2.6, h))
            for i in range(n):
                X = x - a + 2 * a * (i + .5) / n; w = 2 * a / n * .72
                if t == 0:
                    for sy in (-1, 1): s.box('glow' if glow else 'red', (X, y + sy * (b - 1.26), z + .5), (w, .06, h * .72)); s.low or [s.box('red', (X - w / 2 + w * k / 6, y + sy * (b - 1.20), z + .5), (.09, .1, h * .72)) for k in range(7)]; s.low or [s.box('red', (X, y + sy * (b - 1.19), z + .5 + h * .72 * k / 5), (w, .1, .09)) for k in range(6)]
            s.box('paint', (x, y, z + h - .85), (2 * a + .5, 2 * b + .5, .85)); g = 5. if s.low else 1.25; q = max(6, int(2 * a / g)); r = max(4, int(2 * b / g))
            for lv in range(3):
                o = .35 + lv * .48; Z = z + h + lv * .34
                for i in range(q + 1):
                    for sy in (-1, 1): s.box('bracket', (x - a + 2 * a * i / q, y + sy * (b + o / 2), Z), (.30 + .26 * lv, o + .4, .24))
                for j in range(r + 1):
                    for sx in (-1, 1): s.box('bracket', (x + sx * (a + o / 2), y - b + 2 * b * j / r, Z), (o + .4, .30 + .26 * lv, .24))
            s.box('bracket', (x, y, z + h), (2 * a + .2, 2 * b + .2, 1.05)); e = 2.2 + .07 * a; Z = z + h + 1.0
            if last: s.roof((x, y, Z), a + e, b + e, (b + e) * rise, up, pitch=pitch); return Z + (b + e) * rise
            na, nb = a - .13 * a - .9, b - .13 * a - .9; s.skirt((x, y, Z), a + e, b + e, na, nb, (a + e - na) * .48, up, pitch); z = Z + (a + e - na) * .48 - .2; a, b = na, nb
    def skirt(s, c, a, b, a2, b2, rise, up=.10, pitch=.62, nv=7):   # a lower roof that runs round the wall of the storey above
        x0, y0, z0 = c
        for (p, q, end) in [((-1, -1), (1, -1), 0), ((1, -1), (1, 1), 1), ((1, 1), (-1, 1), 0), ((-1, 1), (-1, -1), 1)]:
            L = 2 * (b if end else a); rows = max(6, int(L / pitch)); nu = max(9, rows // 6 | 1) if s.low else rows * 4 + 1; nv = 5 if s.low else nv; v = []
            for j in range(nv):
                t = j / (nv - 1); sx, sy = a + (a2 - a) * t, b + (b2 - b) * t
                for i in range(nu): k = i / (nu - 1); u = p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k; w = abs(2 * k - 1); l = up * min(a, b) * w ** 6 * (1 - t) ** 3 * 2.2; o = 1 + .02 * w ** 6 * (1 - t) ** 3; v.append((x0 + u[0] * sx * o, y0 + u[1] * sy * o, z0 + rise * t ** 1.45 + l + (0 if s.low else .176 * pitch * max(0, math.cos(k * L / pitch * 2 * math.pi)))))
            s.put('tile', v, [(j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu - 1)], [(k * rows / (nu - 1) + .5, j / (nv - 1) * math.hypot(a - a2, rise) / (pitch * 1.5)) for j in range(nv) for k in range(nu)], True); s.caps(v[:nu], pitch, 0, (p, q)); s.put('wood', [(x, y, z - .45) for x, y, z in v[:nu]] + v[:nu] + [(x0 + (x - x0) * .8, y0 + (y - y0) * .8, z0 - .1) for x, y, z in v[:nu]], [(i, i + 1, nu + i + 1, nu + i) for i in range(nu - 1)] + [(2 * nu + i, 2 * nu + i + 1, i + 1, i) for i in range(nu - 1)])
        for sx in (-1, 1):
            for sy in (-1, 1): pts = [(x0 + sx * (a + (a2 - a) * t) * (1 + .02 * (1 - t) ** 3), y0 + sy * (b + (b2 - b) * t) * (1 + .02 * (1 - t) ** 3), z0 + rise * t ** 1.45 + up * min(a, b) * (1 - t) ** 3 * 2.2 + .3) for t in np.linspace(0, 1, 9)]; s.line('ridge', pts, .26 + .012 * b); e = Vector(pts[0]); d = (e - Vector(pts[1])).normalized(); s.line('ridge', [e, e + d * .6 + Vector((0, 0, .3)), e + d * .9 + Vector((0, 0, 1.2))], [.3, .26, .04])
    def make(s, mats):
        for k, (v, f, _) in s.m.items():
            me = bpy.data.meshes.new(k); me.from_pydata(np.concatenate(v).tolist(), [], f); me.update(); o = bpy.data.objects.new(k, me); bpy.context.collection.objects.link(o); me.materials.append(mats[k])
def mat(name, col, rough=.6, metal=0., emit=None, power=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = power
    return m

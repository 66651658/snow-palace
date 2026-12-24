"""Builds the gyrfalcon feather by feather. Blender -b --factory-startup --python art/falcon.py -- <public/a> [preview.png]
Axes: x right, y up, -z ahead, metres. Bones: 0 body 1 head 2 tail, right wing 3 upper arm 4 forearm 5 hand, left wing 6 7 8."""
import sys, math, gzip, numpy as np
from mathutils import Vector; from mathutils.bvhtree import BVHTree
OUT, *REST = sys.argv[sys.argv.index('--') + 1:]
rng = np.random.default_rng(3); P, NR, UV, PV, FO, BO, WT, TH, F = [], [], [], [], [], [], [], [], []; count = 0
nrm = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9); V = lambda *a: np.array(a, float)
def spline(T, t):    # smooth curve through rows of T, first column = parameter
    T = np.asarray(T, float); t = np.atleast_1d(t); x = T[:, 0]; k = np.clip(np.searchsorted(x, t) - 1, 0, len(x) - 2); m = np.gradient(T[:, 1:], x, axis=0); h = (x[k + 1] - x[k])[:, None]; s = np.clip((t - x[k])[:, None] / h, 0, 1)
    return (2 * s**3 - 3 * s**2 + 1) * T[k, 1:] + (s**3 - 2 * s**2 + s) * h * m[k] + (-2 * s**3 + 3 * s**2) * T[k + 1, 1:] + (s**3 - s**2) * h * m[k + 1]
def add(p, n, uv, f, bone, wt=None, pivot=None, fold=0., thin=0., b2=None):
    global count; p = np.asarray(p, float); m = len(p); P.append(p); NR.append(nrm(np.asarray(n, float))); UV.append(np.asarray(uv, float)); F.append(np.asarray(f, int) + count); count += m
    PV.append(np.tile(pivot if pivot is not None else p.mean(0), (m, 1))); FO.append(np.full(m, fold)); BO.append(np.tile([bone, bone if b2 is None else b2], (m, 1))); WT.append(np.ones(m) if wt is None else np.broadcast_to(wt, (m,))); TH.append(np.full(m, thin))
def grid(nu, nv, flip=False):
    q = []
    for j in range(nv - 1):
        for i in range(nu - 1): a = j * nu + i; q += [(a, a + 1, a + nu), (a + 1, a + nu + 1, a + nu)] if flip else [(a, a + nu, a + 1), (a + 1, a + nu, a + nu + 1)]
    return q
L = .2; g = .006
def cell(row, col): return (col * L + g, {0: g, 1: .5 + g, 2: .75 + g}[row], L - 2 * g, {0: .5, 1: .25, 2: .25}[row] - 2 * g)
def card(root, d, up, length, width, tile, bone, nl=5, nw=3, rach=.5, lift=0., droop=0., camber=.10, sweep=0., fold=0., thin=0., wt=None, b2=None, mirror=False, twist=0.):
    """One feather: a strip that bends along its length and is hollow across it."""
    d = nrm(d); up = nrm(up - d * np.dot(up, d)); s = np.cross(d, up); u0, v0, du, dv = cell(*tile); pp, nn, uu = [], [], []
    for j in range(nl):
        t = j / (nl - 1); t = t ** .9
        for i in range(nw):
            a = i / (nw - 1); x = (a - rach); xs = -x if mirror else x; y = lift * t - droop * t * t - camber * width * (2 * x) ** 2 * (.5 + .5 * t); ww = width
            pp.append(root + d * length * t + s * (xs * ww + sweep * t * t * length) + up * (y + twist * xs * ww * t)); nn.append(up + s * (2 * camber * 4 * x * (-1 if mirror else 1)) * .8 + d * (2 * droop * t - lift) / length); uu.append((u0 + du * a, v0 + dv * t))
    add(pp, nn, uu, grid(nw, nl, mirror), bone, wt, root, fold, thin, b2)

# ---- body: rings from the face to the root of the tail (z, y, half width, up, down)
BODY = [(-.2125, .0335, .0085, .009, .010), (-.207, .0350, .0170, .0165, .0160), (-.196, .0370, .0260, .0232, .0235), (-.178, .0380, .0330, .0268, .0300), (-.156, .0355, .0362, .0285, .0335), (-.130, .0300, .0385, .0305, .0370), (-.100, .0220, .0435, .0330, .0435), (-.062, .0110, .0570, .0420, .0550), (-.020, .0040, .0635, .0460, .0610), (.030, .0010, .0610, .0440, .0590), (.080, .0010, .0520, .0370, .0490), (.130, .0030, .0375, .0270, .0350), (.172, .0055, .0255, .0175, .0230), (.212, .0075, .0150, .0095, .0120)]
def body(z, a, off=0.):   # a: 0 = back, pi = belly
    y, rx, ru, rd = spline(BODY, z).T; c, s = np.cos(a), np.sin(a); r = np.where(c > 0, ru, rd); k = np.abs(c) ** 2.3 + np.abs(s) ** 2.3; k = k ** (-1 / 2.3); return np.stack([s * k * (rx + off), y + c * k * (r + off), np.broadcast_to(z, np.shape(s * rx))], -1)
def bodyn(z, a): e = 2e-3; p = body(z, a); u = body(z, a + 1e-2) - body(z, a - 1e-2); v = body(z + e, a) - body(z - e, a); n = nrm(np.cross(v, u)); return n if np.dot((n * (p - body(z, a + np.pi))).ravel(), np.ones(p.size)) > 0 else -n
hw = lambda z: float(np.clip((-.105 - z) / .055, 0, 1)); hw2 = lambda z: hw(z) ** 2 * (3 - 2 * hw(z))
zs = np.concatenate([np.linspace(-.2125, -.15, 14), np.linspace(-.14, .212, 26)]); nu = 33; pp, nn, uu, ww = [], [], [], []
for z in zs:
    for i in range(nu): a = i / (nu - 1) * 2 * np.pi; pp.append(body(np.array([z]), np.array([a]), -.0015)[0]); nn.append(bodyn(np.array([z]), np.array([a]))[0]); u0, v0, du, dv = cell(2, 0); uu.append((u0 + du * (.62 + .2 * abs(math.sin(a / 2))), v0 + dv * (.55 + .2 * ((z * 9) % 1)))); ww.append(1 - hw2(z))
add(pp, nn, uu, grid(nu, len(zs), True), 0, np.array(ww), V(0, 0, 0), b2=1)
# feathers over it, laid like tiles from the tail to the head
z = .205
while z > -.203:
    k = np.interp(z, [-.21, -.18, -.13, -.06, .05, .2], [.0085, .0125, .020, .034, .040, .040]); w = k * np.interp(z, [-.21, -.13, .1], [.62, .72, .80]); rx = float(spline(BODY, z)[0][1]); n = max(5, int(2 * np.pi * rx * 1.02 / (w * .50))); ph = rng.random()
    for i in range(n):
        a = (i + ph + rng.uniform(-.18, .18)) / n * 2 * np.pi; zz = z + rng.uniform(-.15, .15) * k; A = np.array([a]); Z = np.array([zz]); p, q = body(Z, A)[0], bodyn(Z, A)[0]; p2 = body(np.array([min(zz + k * .8, .212)]), A)[0]; d = p2 - p; back = math.cos(a)
        if zz < -.183 and abs(p[0]) > .017 and p[1] > .030 and p[1] < .048 and zz < -.1835 and zz > -.198: continue       # the eye
        if zz > -.105: t = (1, 1 + int(rng.random() > .45)) if back > .30 else (1, 4) if back > .0 else (2, 1 if rng.random() > .35 else 0)
        else: t = (1, 4) if abs(p[0]) > .016 and -.05 > zz + .10 > -.098 and p[1] < .034 and p[1] > .016 and rng.random() > .25 else (2, 2) if back > .0 and rng.random() > .22 else (2, 3)
        if back > .3 and rng.random() > .80: t = (1, 3)
        card(p - q * .0012, d + q * k * .05, q, k * rng.uniform(.92, 1.12), w * rng.uniform(.9, 1.1), t, 0, nl=3, nw=3, lift=k * .10, droop=k * .05, camber=.10, wt=1 - hw2(zz), b2=1, twist=rng.uniform(-.1, .1), mirror=rng.random() > .5)
    z -= k * np.interp(z, [-.2, -.12, .1], [.34, .36, .40])
# ---- face: bill, cere, eyes. Their colours sit in uv.x > 1 (u = 1 + n / 16)
def solid(p, n, f, c, bone=1, thin=0.): add(p, n, np.tile([1 + (c + .5) / 16, .5], (len(p), 1)), f, bone, None, V(0, 0, 0), 0, thin)
def tube(path, rads, c, bone=1, m=12, thin=0.):
    path = np.asarray(path, float); pp, nn = [], []
    for i, p in enumerate(path):
        t = nrm(path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]); sx = nrm(np.cross(t, V(0, 1, 0)) if abs(t[1]) < .95 else V(1, 0, 0)); sy = np.cross(sx, t); r = rads[i] if np.ndim(rads[i]) else (rads[i], rads[i])
        for k in range(m + 1): a = k / m * 2 * np.pi; e = sx * math.cos(a) * r[0] + sy * math.sin(a) * r[1]; pp.append(p + e); nn.append(nrm(sx * math.cos(a) / max(r[0], 1e-4) + sy * math.sin(a) / max(r[1], 1e-4)))
    solid(pp, nn, grid(m + 1, len(path), True), c, bone, thin)
tube([(0, .0375, -.2045), (0, .0374, -.2095), (0, .0365, -.2125)], [(.0106, .0112), (.0092, .0102), (.0080, .0090)], 1)                                                  # cere
tube([(0, .0362, -.2115), (0, .0350, -.2165), (0, .0318, -.2208), (0, .0268, -.2230), (0, .0222, -.2228), (0, .0188, -.2214)], [(.0082, .0092), (.0074, .0084), (.0058, .0068), (.0036, .0044), (.0018, .0022), (.0002, .0002)], 0)   # hooked bill
tube([(0, .0275, -.2040), (0, .0262, -.2110), (0, .0258, -.2160)], [(.0076, .0044), (.0058, .0036), (.0014, .0014)], 0)
for s in (1, -1):
    c = V(s * .0236, .0405, -.1915); r = .0078; pp, nn, cc = [], [], []
    for j in range(9):
        for i in range(17): a, b = i / 16 * 2 * np.pi, j / 8 * np.pi; n = V(math.sin(b) * math.cos(a), math.cos(b), math.sin(b) * math.sin(a)); pp.append(c + n * r * V(.8, 1, 1)); nn.append(n)
    solid(pp, nn, grid(17, 9), 2)
    ring = [c + V(s * (.0030 + .0018 * abs(math.cos(a)) * 0), math.cos(a) * .0072, math.sin(a) * .0078) for a in np.linspace(0, 2 * np.pi, 17)]; tube(ring, [.0011] * 17, 1, m=6)
    tube([c + V(s * .0022, .0075, .0085), c + V(s * .0045, .0092, .001), c + V(s * .0010, .0076, -.0085)], [(.0012, .0016), (.0026, .0028), (.0012, .0014)], 3, m=8)      # brow
# ---- legs drawn up under the tail, and the bronze lamp they carry
for s in (1, -1):
    k, f = V(s * .020, -.050, .055), V(s * .017, -.066, .105); tube([k, (k + f) / 2 + V(0, -.004, 0), f], [.0085, .0058, .0050], 1, 0, 10)
    for a in (-.55, 0, .55, 2.9): d = V(math.sin(a) * .9, -.42, math.cos(a)); d = nrm(d); q = f + d * .016; e = f + d * .027 + V(0, -.009, 0); h = e + V(0, -.012, -.004 if a < 2 else .004); tube([f, q, e], [.0042, .0036, .0030], 1, 0, 8); tube([e, (e + h) / 2 + d * .004, h], [.0026, .0018, .0002], 0, 0, 6)
def lamp(c, h):     # six-sided bell: roof, frame, glowing panes, cord
    pr = [(.000, h * .62), (.006, h * .60), (.012, h * .50), (.020, h * .40), (.031, h * .30), (.030, h * .27), (.022, h * .26)]
    def ring(pr, col, sharp=True, thin=0.):
        pp, nn, ff = [], [], []
        for k in range(6):
            a, b = k / 6 * 2 * np.pi, (k + 1) / 6 * 2 * np.pi
            for i in range(len(pr) - 1):
                (r0, y0), (r1, y1) = pr[i], pr[i + 1]; q = [c + V(r0 * math.cos(a), y0, r0 * math.sin(a)), c + V(r0 * math.cos(b), y0, r0 * math.sin(b)), c + V(r1 * math.cos(b), y1, r1 * math.sin(b)), c + V(r1 * math.cos(a), y1, r1 * math.sin(a))]; n = np.cross(q[2] - q[0], q[3] - q[1]); m = (a + b) / 2; n = n if np.dot(n, V(math.cos(m), .3 if y0 > 0 else -.3, math.sin(m))) > 0 else -n; j = len(pp); pp += q; nn += [n] * 4; ff += [(j, j + 1, j + 2), (j, j + 2, j + 3)]
        solid(pp, nn, ff, col, 0, thin)
    ring(pr, 4); ring([(.0195, h * .26), (.0205, -h * .22)], 5, thin=1.); ring([(.022, -h * .20), (.0255, -h * .24), (.024, -h * .33), (.014, -h * .38), (.0, -h * .40)], 4)
    for k in range(6): a = k / 6 * 2 * np.pi; tube([c + V(.0205 * math.cos(a), h * .27, .0205 * math.sin(a)), c + V(.0215 * math.cos(a), -h * .22, .0215 * math.sin(a))], [.0019, .0019], 4, 0, 6)
    tube([c + V(0, h * .60, 0), c + V(0, h * .60 + .02, 0), V(0, -.070, .108)], [.0013, .0012, .0012], 6, 0, 5)
lamp(V(0, -.150, .112), .072)
# ---- tail: twelve feathers, fanned
for i in range(12):
    s = 1 if i >= 6 else -1; k = (i - 5.5) / 5.5; a = k * .30; t = (0, 3) if abs(k) < .5 else (0, 4); card(V(k * .013, .009 - abs(k) * .0035, .176), V(math.sin(a), -.02, math.cos(a)), V(k * -.10, 1, 0), .232 - .020 * k * k, .036, t, 2, nl=7, nw=5, rach=.5 if t[1] == 3 else .38, droop=.010, camber=.05, mirror=s < 0, fold=-a * 1.0, thin=1.)
for i in range(9): k = (i - 4) / 4; card(V(k * .016, .0125 - abs(k) * .003, .158), V(k * .24, -.01, 1), V(k * -.2, 1, 0), .088, .030, (1, 0), 2, nl=4, lift=.002, thin=.3, fold=-k * .2); card(V(k * .015, .001 + abs(k) * .003, .150), V(k * .22, .02, 1), V(k * .2, -1, 0), .098, .032, (2, 0), 2, nl=4, lift=.002, thin=.3, fold=-k * .2)

# ---- right wing (mirrored afterwards)
W0 = count; mark0 = len(P); SH = V(.050, .030, -.068); EL = SH + V(.100, .010, .040); WR = EL + V(.135, .004, -.058); HT = WR + V(.100, -.004, .012)
YAW = np.radians([50, -55, 86])                                     # how far each bone has turned back when the wing is shut
def flight(root, phi, length, width, tile, bone, final, up=1, **k):  # phi: from straight back towards the tip
    a = math.radians(phi); rest = math.pi / 2 - a; k = {'nl': 9, 'nw': 5, 'camber': .07, 'thin': 1., **k}; card(root, V(math.sin(a), 0, math.cos(a)), V(0, up, 0), length, width, tile, bone, fold=math.radians(final) - rest - YAW[bone - 3], **k)
prim = [(20, .196), (26, .202), (32, .212), (38.5, .228), (45, .250), (51.5, .276), (58, .302), (64.5, .324), (71, .332), (78, .306)]
lift = lambda i, n: V(0, -.0009 * i, 0)
for i, (phi, ln) in enumerate(prim):
    t = i / 9; r = WR * (1 - t) + HT * t + V(-.004, 0, .006 * (1 - t)); flight(r + V(0, .0012 * (i - 9), 0), phi, ln, .047 - .012 * t * t, (0, 0) if i > 5 else (0, 1), 5, 87 + .7 * (9 - i), rach=.30 if i > 5 else .36, droop=-.004 - .012 * t, sweep=.05 + .05 * t, twist=.10)
sec = 13
for i in range(sec):
    t = i / (sec - 1); r = WR * (1 - t) + EL * t + V(-.004, 0, .010); flight(r + V(0, -.0010 * i - .013, 0), 15 - 21 * t, .196 - .016 * t, .043, (0, 2), 4, 84 + 3 * t, rach=.42, droop=.006, sweep=.03, camber=.10)
for i in range(6):
    t = i / 5; r = EL * (1 - t) + SH * t + V(.002, -.006 + .004 * t, .012); flight(r + V(0, -.0008 * i, 0), -6 - 2 * t, .176 - .034 * t, .046, (0, 2), 3, 88, rach=.46, droop=.010, camber=.10)
# the arm itself: a thin wedge from the front edge backwards; its small feathers lie on it
ST = np.array([[0, *SH + V(-.018, .004, -.006), .085, .017], [.16, *SH + V(.030, .008, -.016), .100, .017], [.40, *SH * .45 + WR * .55 + V(-.02, .010, -.024), .098, .0145], [.66, *WR + V(-.022, .006, -.020), .066, .0115], [.80, *WR + V(.022, .002, -.016), .046, .009], [1.0, *HT + V(.018, 0, -.003), .018, .004]])
def arm(s, c, up):     # s along, c 0 front .. 1 back
    q = spline(ST, s)[0]; return V(q[0], q[1] + up * q[4] * (1.9 * math.sqrt(max(c, 0)) * (1 - c) + .16 * (1 - c)) - .010 * c * c * (up < 0) - .006 * c, q[2] + q[3] * c)
def bone(s): return (3, 4, float(np.clip((s - .30) / .16, 0, 1))) if s < .56 else (4, 5, float(np.clip((s - .60) / .10, 0, 1)))
for up in (1, -1):
    ns, nc = 25, 9; pp, nn, uu = [], [], []; bb = []
    for j in range(ns):
        s = j / (ns - 1)
        for i in range(nc): c = (i / (nc - 1)) ** 1.6; pp.append(arm(s, c, up)); e = .004; nn.append(up * np.cross(arm(s, min(c + e, 1), up) - arm(s, max(c - e, 0), up), arm(min(s + e, 1), c, up) - arm(max(s - e, 0), c, up))); u0, v0, du, dv = cell(2, 0 if up > 0 else 4); uu.append((u0 + du * (.65 + .1 * (i % 2)), v0 + dv * .7)); bb.append(bone(s))
    add(pp, nn, uu, grid(nc, ns, up > 0), 3, None, V(0, 0, 0)); B = np.array(bb); BO[-1] = B[:, :2].astype(int); WT[-1] = 1 - B[:, 2]
def coat(s, c, up, ln, wd, tile, da=0., **k):
    p = arm(s, c, up); q = arm(s, min(c + .15, 1.), up); d = q - p; d[1] *= .8; phi = float(np.interp(s, [0, .5, .66, .85, 1.], [-.06, .02, .30, .85, 1.25])) + da; ln3 = np.linalg.norm(d); d = V(math.sin(phi), d[1] / ln3 * .9, math.cos(phi)); e = 1e-2; n = up * np.cross(arm(s, min(c + e, 1), up) - arm(s, max(c - e, 0), up), arm(min(s + e, 1), c, up) - arm(max(s - e, 0), c, up)); a, b, w = bone(s); y = YAW[a - 3] * (1 - w) + YAW[b - 3] * w; fold = (math.radians(87) - (math.pi / 2 - phi) - y) * float(np.clip((s - .2) * 3, 0, 1)); card(p - nrm(n) * .001, d, nrm(n), ln, wd, tile, a, b2=b, wt=1 - w, fold=fold, **k)
# rows of coverts, each a little shorter than the one behind it
for up in (1, -1):
    y = .0045 * up
    for i, (phi, ln) in enumerate(prim): t = i / 9; r = WR * (1 - t) + HT * t + V(-.004, y + (.0004 * (i - 9)) * up, .000); flight(r, phi - 1, ln * .36, .034, (1, 0) if up > 0 else (2, 4), 5, 87, up=up, nl=5, nw=3, rach=.4, camber=.08, thin=.5, lift=.002, mirror=up < 0)
    for i in range(sec): t = i / (sec - 1); r = WR * (1 - t) + EL * t + V(-.004, y + (-.0004 * i - .007) , .004); flight(r, 13 - 19 * t, .094, .036, (1, 0) if up > 0 else (2, 4), 4, 85, up=up, nl=5, nw=3, rach=.45, camber=.10, thin=.5, lift=.004, mirror=up < 0)
    for i in range(6): t = i / 5; r = EL * (1 - t) + SH * t + V(0, y, .006); flight(r, -6, .090, .040, (1, 1) if up > 0 else (2, 0), 3, 88, up=up, nl=5, nw=3, thin=.4, lift=.004, mirror=up < 0)
    for c0, ln, wd, n, T in [(.80, .052, .030, 24, (1, 2)), (.62, .044, .027, 27, (1, 1)), (.46, .036, .023, 31, (1, 1)), (.32, .029, .019, 36, (1, 4)), (.20, .023, .016, 42, (1, 4)), (.10, .018, .013, 48, (1, 4)), (.03, .013, .011, 54, (2, 3))]:
        for i in range(n):
            s = (i + .5 + rng.uniform(-.2, .2)) / n; k = 1 - .50 * max(0, (s - .55) / .45); T2 = T if up > 0 else (2, 0) if rng.random() > .3 else (2, 1); T2 = (1, 3) if up > 0 and T[0] == 1 and rng.random() > .85 else T2
            coat(s, min(.95, c0 + rng.uniform(-.03, .03)), up, ln * k * rng.uniform(.93, 1.1), wd * (k * .5 + .5), T2, nl=4 if c0 > .4 else 3, nw=3, lift=ln * .07, droop=ln * .05, camber=.10, mirror=rng.random() > .5, twist=rng.uniform(-.08, .08))
# shoulder feathers, half on the body and half on the arm
for r in range(3):
    for i in range(9 - r):
        t = i / (8 - r); p = V(.018 + .026 * t + .008 * r, .046 - .010 * t - .003 * r, -.080 + .085 * t * .6 + .03 * r); card(p, V(.16 - .16 * t, -.16, 1), V(.30, 1, 0), .105 - .020 * r, .040, (1, 1 + (i + r) % 2), 0, nl=5, nw=3, lift=.004, droop=.012, wt=.62, b2=3)
for i in range(3): r = WR + V(.004 + .010 * i, .0075 - .001 * i, -.012); flight(r, 58 + 6 * i, .070 - .012 * i, .018, (0, 0), 5, 87, nl=5, nw=3, rach=.3, thin=.3, sweep=.06)     # alula
# ---- the other wing
X = V(-1, 1, 1); M = len(P)
for i in range(mark0, M): P.append(P[i] * X); NR.append(NR[i] * X); UV.append(UV[i]); PV.append(PV[i] * X); FO.append(-FO[i]); b = BO[i].copy(); b[b >= 3] += 3; BO.append(b); WT.append(WT[i]); TH.append(TH[i]); F.append(F[i][:, ::-1] + (count - W0))
P, NR, UV, PV, FO, BO, WT, TH, F = (np.concatenate(a) for a in (P, NR, UV, PV, FO, BO, WT, TH, F)); n = len(P)
# ---- how much sky each point sees
tree = BVHTree.FromPolygons([Vector(p) for p in P], F.tolist(), all_triangles=True); k = 40; i = np.arange(k) + .5; th = np.pi * (1 + 5 ** .5) * i; zz = 1 - i / k; rr = np.sqrt(1 - zz * zz); dirs = np.stack([np.cos(th) * rr, np.sin(th) * rr, zz], -1); AO = np.zeros(n); NN = nrm(NR)
for a in range(n):
    m = NN[a]; t = nrm(np.cross(m, V(0, 1, 0) if abs(m[1]) < .9 else V(1, 0, 0))); b = np.cross(m, t); o = Vector(P[a] + m * .0022); h = 0.
    for d in (dirs @ np.stack([t, b, m])): q = tree.ray_cast(o, Vector(d), .10); h += 1. if q[0] is None else min(1., q[3] / .10) * .7
    AO[a] = h / k
print('verts', n, 'tris', len(F), 'ao', AO.mean(), 'extent', P.min(0), P.max(0))
i16 = lambda x: np.clip(np.round(x * 32767), -32767, 32767).astype('<i2'); blob = np.array([n, len(F) * 3], '<u4').tobytes() + i16(np.column_stack([P, FO / 4])).tobytes() + i16(np.column_stack([PV, np.zeros(n)])).tobytes() + np.column_stack([np.round(NN * 127), AO * 127]).astype('i1').tobytes() + np.round(np.clip(UV / 2, 0, 1) * 65535).astype('<u2').tobytes() + np.column_stack([BO, WT * 255, TH * 255]).astype('u1').tobytes() + F.astype('<u2' if n < 65536 else '<u4').tobytes()
open(f'{OUT}/falcon.bin', 'wb').write(gzip.compress(blob, 9)); np.savez('/tmp/falcon_dbg.npz', P=P, F=F) if 0 else None

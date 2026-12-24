"""The child in the ice, five storeys tall, as a block of distances (112 x 144 x 96, 8 bit). child.py <out.bin> [preview.png]
x: it faces -x. y up. z towards the one who looks. The block spans x -.42...42, y -.54...54, z -.36...36."""
import sys, gzip, numpy as np
NX, NY, NZ = 112, 144, 96; BX, BY, BZ = .42, .54, .36; R = .10
x = (np.arange(NX) + .5) / NX * 2 * BX - BX; y = (np.arange(NY) + .5) / NY * 2 * BY - BY; z = (np.arange(NZ) + .5) / NZ * 2 * BZ - BZ
Z, Y, X = (a.astype(np.float32) for a in np.meshgrid(z, y, x, indexing='ij')); D = np.full(X.shape, 9., np.float32)
sm = lambda a, b, k: (lambda h: b * (1 - h) + a * h - k * h * (1 - h))(np.clip(.5 + .5 * (b - a) / k, 0, 1))
def ell(c, r, a=0.):
    p = [X - c[0], Y - c[1], Z - c[2]]; s, t = np.sin(a), np.cos(a); p[0], p[1] = p[0] * t + p[1] * s, -p[0] * s + p[1] * t
    k0 = np.sqrt(sum((q / w) ** 2 for q, w in zip(p, r))); k1 = np.sqrt(sum((q / w ** 2) ** 2 for q, w in zip(p, r))); return k0 * (k0 - 1) / (k1 + 1e-6)
def cone(a, b, ra, rb): a, b = np.array(a, float), np.array(b, float); d = b - a; h = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1); return np.sqrt((X - a[0] - d[0] * h) ** 2 + (Y - a[1] - d[1] * h) ** 2 + (Z - a[2] - d[2] * h) ** 2) - (ra + (rb - ra) * h)
def add(d, k=.02): global D; D = sm(D, d, k)
def cut(d, k=.012): global D; D = -sm(-D, d, k)
def chain(P, k): [add(cone(P[i][:3], P[i + 1][:3], P[i][3], P[i + 1][3]), k) for i in range(len(P) - 1)]
# Trunk, bent like a hook
chain([(.045, .075, 0, .078), (.090, -.010, 0, .098), (.118, -.115, 0, .115), (.108, -.215, 0, .118), (.050, -.305, 0, .110), (-.010, -.345, 0, .092)], .05); add(ell((.03, -.12, 0), (.125, .150, .112)), .05); add(ell((-.045, -.125, 0), (.075, .085, .085)), .05)
for i in range(6): add(cone((.02 - .01 * i, .015 - .030 * i, .108 - .002 * i), (.13, -.005 - .036 * i, .070), .0075, .0075), .018); add(cone((.02 - .01 * i, .015 - .030 * i, -.108 + .002 * i), (.13, -.005 - .036 * i, -.070), .0075, .0075), .018)
sp = np.array([(.118, .080), (.160, .030), (.197, -.030), (.222, -.095), (.230, -.165), (.220, -.235), (.188, -.300), (.140, -.355), (.085, -.395)])
for t in np.linspace(0, 1, 19): i = min(int(t * 8), 7); q = sp[i] + (sp[i + 1] - sp[i]) * (t * 8 - i); add(ell((q[0], q[1], 0), (.013, .013, .018)), .016)
# The great head, bowed on the breast
add(ell((.030, .285, 0), (.222, .196, .172), -.18), .05); add(ell((-.105, .300, 0), (.120, .125, .134)), .06); add(ell((-.128, .182, 0), (.092, .098, .100)), .04); add(ell((-.122, .112, 0), (.062, .046, .062)), .03)
for s in (1, -1): cut(ell((-.205, .206, s * .062), (.030, .026, .040)), .03); add(ell((-.186, .200, s * .060), (.030, .027, .034)), .010); cut(ell((-.212, .193, s * .063), (.020, .0032, .036), .1), .006); add(ell((-.190, .236, s * .060), (.035, .012, .045), .2), .025); add(ell((-.165, .145, s * .062), (.045, .040, .040)), .03)      # lids shut over the eyes, brow, cheek
add(cone((-.212, .212, 0), (-.234, .170, 0), .011, .017), .018); [add(ell((-.222, .164, s * .016), (.014, .010, .011)), .008) for s in (1, -1)]; add(ell((-.208, .134, 0), (.020, .010, .030)), .008); add(ell((-.200, .116, 0), (.018, .010, .025)), .008); cut(ell((-.224, .125, 0), (.016, .0026, .030)), .005)
for s in (1, -1): e = ell((.030, .185, s * .158), (.034, .050, .016), .25); add(e, .008); cut(ell((.026, .187, s * .172), (.020, .033, .012), .25), .008); cut(ell((.125, .270, s * .172), (.08, .05, .02)), .05)
cut(ell((-.03, .492, 0), (.09, .020, .035)), .05)                                                                                               # the soft place on the crown
# Arms folded under the chin, knees drawn up, feet crossed
for s in (1, -1):
    o = .012 * s; chain([(.040, .035, s * .112, .046), (-.085, -.075 + o, s * .142, .036), (-.160, .035 + o, s * .070, .026)], .022); add(ell((-.178, .062 + o, s * .056), (.026, .034, .020), .4), .015)
    for f in range(4): a = (-.186 - .006 * f, .080 + o + .002 * f, s * (.066 - .014 * f)); b = (-.214 - .003 * f, .092 + o - .004 * f, s * (.060 - .013 * f)); c = (-.208, .066 + o - .003 * f, s * (.054 - .012 * f)); add(cone(a, b, .0092, .0082), .006); add(cone(b, c, .0082, .0070), .004)
    add(cone((-.168, .070 + o, s * .036), (-.196, .098 + o, s * .030), .0095, .0080), .006)
    chain([(.000, -.315, s * .070, .076), (-.205, -.130 + o, s * .098, .050)], .035); chain([(-.205, -.130 + o, s * .098, .047), (-.120, -.350, s * .055, .029)], .02); q = -.375 - .010 * s; add(cone((-.105, q, s * .045), (-.190, q - .022, s * .020), .027, .022), .018); add(ell((-.100, q + .002, s * .048), (.030, .024, .024)), .015)
    for f in range(5): add(ell((-.212 + .004 * f, q - .024 + .002 * f, s * (.004 + .0115 * f)), (.0125 - .001 * f, .0095, .0068)), .005)
# The cord
CP = np.array([(-.10, -.125, .02), (-.20, -.215, .09), (-.300, -.150, .13), (-.325, -.010, .10), (-.285, .105, .07), (-.300, .225, .02), (-.350, .330, -.03), (-.330, .440, -.06), (-.375, .535, -.09)]); t = np.linspace(0, 1, 46); from scipy.interpolate import CubicSpline; px, py, pz = CubicSpline(np.linspace(0, 1, len(CP)), CP)(t).T
for i in range(45): tw = .0035 * np.sin(i * 2.1); add(cone((px[i], py[i] + tw, pz[i]), (px[i + 1], py[i + 1] - tw, pz[i + 1]), .0120 - .003 * t[i], .0120 - .003 * t[i]), .004)
q = np.clip(np.round((D / R * .5 + .5) * 255), 0, 255).astype(np.uint8); d = q.copy(); d[..., 1:] -= q[..., :-1]; open(sys.argv[1], 'wb').write(gzip.compress(d.tobytes(), 9))
if len(sys.argv) > 2:
    from scipy.ndimage import map_coordinates as mc; from PIL import Image; W, H = 420, 540; out = []
    for ang in (0., .7):
        u, v = np.meshgrid((np.arange(W) + .5) / W * 1.0 - .5, .56 - (np.arange(H) + .5) / H * 1.12); ca, sa = np.cos(ang), np.sin(ang); f = np.array([sa, 0, -ca]); P = np.stack([u * ca - sa * .6, v, u * sa + ca * .6]); G = lambda P: mc(D, [(P[2] + BZ) / (2 * BZ) * NZ - .5, (P[1] + BY) / (2 * BY) * NY - .5, (P[0] + BX) / (2 * BX) * NX - .5], order=1, mode='nearest')
        for _ in range(70): P = P + f[:, None, None] * np.where(G(P) > .003, np.maximum(G(P), .002), 0)[None] * .8
        h = G(P) < .006; e = .006; n = np.stack([G(P + np.array(o)[:, None, None] * e) - G(P - np.array(o)[:, None, None] * e) for o in ((1, 0, 0), (0, 1, 0), (0, 0, 1))]); n /= np.linalg.norm(n, axis=0) + 1e-6; L = np.array([-.55, .55, .62]); c = np.clip(np.tensordot(L, n, 1), 0, 1) * .85 + .12; out.append(np.where(h, c, .05))
    Image.fromarray((np.hstack(out) ** .5 * 255).astype(np.uint8)).save(sys.argv[2])

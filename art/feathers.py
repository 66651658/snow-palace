"""Paints the falcon's feathers, barb by barb, into one picture. feathers.py <out.webp> [preview.png]"""
import sys, numpy as np
from PIL import Image
N = 2048; rng = np.random.default_rng(7); A = np.zeros((N, N, 4), np.float32)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
WH, DK, MID = np.array([.93, .915, .885]), np.array([.165, .150, .150]), np.array([.50, .47, .45])
def feather(cx, cy, w, h, rach=.5, shape=(.35, .72, .9), pat=None, down=.12, barbs=150, ang=.55, notch=5, dark=0.):
    W, H = int(w * N), int(h * N); v, u = np.mgrid[0:H, 0:W].astype(np.float32); v = (v + .5) / H; u = (u + .5) / W; asp = H / W      # v: 0 root, 1 tip
    bend = .02 * np.sin(v * 3.1); x = (u - rach - bend); side = (x > 0); wl = np.where(side, 1 - rach, rach) - .035; ax = np.abs(x) / wl                                      # 0 rachis, 1 edge
    q = v - np.abs(x) / asp * ang * 1.6; i = np.floor(q * barbs).astype(int) % 997; f = q * barbs - np.floor(q * barbs); R = rng.random((4, 997)).astype(np.float32); k = i + 0
    r0, r1 = np.where(side, R[0][k], R[1][k]), np.where(side, R[2][k], R[3][k])
    a, b, c = shape; prof = ss(-.02, a, v) ** .6 * np.clip(1 - np.clip((v - b) / (.992 - b), 0, 1) ** 2.3, 0, 1) ** .62; prof = np.minimum(prof, 1) * (c + (1 - c) * ss(.1, .6, v))
    edge = prof * (1 - .05 * r0 - .10 * (r1 > .93))
    for _ in range(notch):                                                                                                                # places where the barbs have come apart
        p, d, s = rng.uniform(.25, .95), rng.uniform(.12, .5), rng.random() > .5; edge = np.where((side == s) & (np.abs(q - p) < .0045 + .004 * (ax - 1 + d)), np.minimum(edge, 1 - d), edge)
    px = 1.5 / (wl * W); al = 1 - ss(edge - px, edge + px, ax); al *= ss(-.002, .004, v)
    fuzz = 1 - ss(down * .5, down * 1.6, v); al *= 1 - fuzz * .55 * (r1 > .45) * ss(.2, .7, ax)
    m = np.clip(pat(u, v, x / wl, ax, q), 0, 1)[..., None] if pat else 0 * u[..., None]
    col = WH * (1 - m) + DK * m; col = col * (1 - .09 * (np.abs(f - .5) * 2) ** 2 * ss(0, .1, ax))[..., None] * (.95 + .10 * r1)[..., None]
    sh = np.exp(-(np.abs(x) * W / (2.2 + 4.2 * (1 - v) * W / 400)) ** 2)[..., None]; rc = np.array([.80, .77, .70]) * (1 - .55 * m) ; col = col * (1 - sh) + rc * sh; al = np.maximum(al, sh[..., 0] * ss(0, .01, v) * (1 - ss(.985, 1., v)))
    dv = np.exp(-(np.abs(np.abs(x) * W - (5 + 6 * (1 - v))) / 3) ** 2)[..., None]; col = col * (1 - .16 * dv)
    col = col * (1 - .30 * (1 - ss(0, .55, v)))[..., None] * (1 - dark)
    X, Y = int(cx * N), int(cy * N); A[Y:Y + H, X:X + W, :3] = col; A[Y:Y + H, X:X + W, 3] = al
wob = lambda q, n, p: .0045 * np.sin(q * n * .6 + p) + .002 * np.sin(q * n * 2.7 + p * 2)
def bars(n, th, v0=.1, v1=.96, soft=.02, inner=.0, tip=0., slant=.0, strong=.84):
    def f(u, v, x, ax, q):
        t = (v + slant * np.abs(x) + wob(u, 18, n)) ; b = np.zeros_like(v); P = np.linspace(v0, v1, n)
        for i, p in enumerate(P): b = np.maximum(b, 1 - ss(th * (.8 + .4 * ((i * 7) % 5) / 5) - soft, th * (.8 + .4 * ((i * 7) % 5) / 5) + soft, np.abs(t - p)))
        b *= (ss(inner - .25, inner + .1, ax) * .8 + .2 if inner else 1) * strong; return np.maximum(b, tip * ss(.80, .93, v) * (1 - .8 * ss(.975, .995, v)))
    return f
def mark(v0, wd, th, arrow=.2, more=None):                                                                                                # a dark arrowhead before the tip
    def f(u, v, x, ax, q):
        t = v + arrow * np.abs(x) - v0; m = (1 - ss(th * .55, th, np.abs(t + .02 * np.sin(u * 23)))) * (1 - ss(wd * .8, wd, np.abs(x))); m = np.maximum(m, (1 - ss(.03, .07, np.abs(x))) * ss(.2, .5, v) * (1 - ss(v0, v0 + .06, v)) * .8)
        if more: m = np.maximum(m, (1 - ss(more[1] * .5, more[1], np.abs(v + arrow * np.abs(x) - more[0]))) * .8 * (1 - ss(.75, .95, np.abs(x))))
        return m * .9
    return f
g = .004; L = .2
# Long ones: outer primary, inner primary, secondary, middle tail, outer tail
feather(0 * L + g, g, L - 2 * g, .5 - 2 * g, .30, (.14, .60, .82), bars(8, .014, .16, .74, inner=.35, tip=.95, slant=-.05), barbs=210, notch=7)
feather(1 * L + g, g, L - 2 * g, .5 - 2 * g, .36, (.12, .74, .92), bars(8, .014, .14, .84, inner=.3, tip=.35, slant=-.05), barbs=190, notch=6)
feather(2 * L + g, g, L - 2 * g, .5 - 2 * g, .42, (.12, .86, .95), bars(7, .014, .14, .88, inner=.2, slant=-.04), barbs=180, notch=5)
feather(3 * L + g, g, L - 2 * g, .5 - 2 * g, .50, (.12, .84, .86), bars(11, .012, .10, .93, slant=-.04), barbs=190, notch=4)
feather(4 * L + g, g, L - 2 * g, .5 - 2 * g, .38, (.12, .82, .86), bars(11, .012, .10, .91, inner=.2, slant=-.04), barbs=190, notch=5)
# Coverts and back
for i, p in enumerate([bars(4, .032, .34, .86, slant=.05), mark(.78, .74, .085, .22, (.5, .05)), mark(.72, .86, .10, .12, (.42, .06)), bars(3, .045, .40, .82, slant=.10), mark(.80, .38, .09, .3)]): feather(i * L + g, .5 + g, L - 2 * g, .25 - 2 * g, .47, (.2, .70 if i != 3 else .78, .9), p, down=.2, barbs=100, notch=3)
# Breast, breast with a drop, head with a streak, plain, underwing
for i, p in enumerate([None, mark(.80, .13, .10, .5), mark(.74, .10, .22, .2), None, bars(3, .03, .45, .85, strong=.45)]): feather(i * L + g, .75 + g, L - 2 * g, .25 - 2 * g, .5, (.24, .55, .9), p, down=.3, barbs=84, notch=5)
# Colour runs on past the edge, so that no dark rim shows
from scipy import ndimage as nd
a = A[..., 3]; idx = nd.distance_transform_edt(a < .6, return_distances=False, return_indices=True); rgb = A[..., :3][idx[0], idx[1]]
im = np.dstack([np.clip(rgb, 0, 1), a]); out = Image.fromarray((im * 255 + .5).astype(np.uint8)); out.save(sys.argv[1], quality=86, method=6, exact=True)
if len(sys.argv) > 2: bg = Image.new('RGBA', out.size, (70, 90, 120, 255)); bg.alpha_composite(out); bg.convert('RGB').resize((1024, 1024), Image.LANCZOS).save(sys.argv[2])

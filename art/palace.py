"""The palace inside the mountain. Blender -b --factory-startup --python art/palace.py -- <work dir> <part>   makes and lights one part
                                                                         ... -- <work dir> pack <public/a>    puts them together
Parts are in metres round their own middle, z up, front towards -y."""
import sys, os, math, random, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from hall import Kit; import bake; from mathutils import Vector
W, WHAT, *REST = sys.argv[sys.argv.index('--') + 1:]; random.seed(3); K = Kit(); K.ends = True; K.low = WHAT.endswith('_far'); WHAT = WHAT.removesuffix('_far')
def beasts(z0=None):        # the row of little guardians on every hip, and the horned head that ends the ridge
    pass
def great():
    z = K.terrace((0, 0, 0), 69, 39, 7.8, 3, 1.3); K.hall((0, 0, z), 50, 23, 3, 14, 7.8, pitch=1.05, rise=.70, up=.13); K.box('gold', (0, -26.6, z + 19.5), (13, .5, 4.6)); K.box('dark', (0, -26.9, z + 20.1), (11.6, .3, 3.4))
    for i in range(3): K.stairs((0, -39 - (2 - i) * 10.2 - 8.2, i * 7.8), 17 - i, 8.2, 7.8, 13)
def pavilion(): z = K.terrace((0, 0, 0), 25.5, 21, 6, 2, 1.2); K.hall((0, 0, z), 18, 13.5, 3, 10.5, 6, pitch=.95, rise=.8, up=.13); [K.stairs((0, -21 - (1 - i) * 7.2 - 6, i * 6), 9 - i, 6, 6, 11) for i in range(2)]
def gallery(): K.box('stone', (0, 0, -16), (46, 17, 16)); K.box('stone', (0, 0, -.3), (47, 18, .5)); K.hall((0, 0, .2), 21, 6.3, 1, 9, 5.6, pitch=.9, up=.12)
def pagoda():
    z = K.terrace((0, 0, 0), 18, 18, 6, 2, 1.1)
    for i in range(5): r = 12.9 - i * 1.72; z = K.hall((0, 0, z - (0 if i == 0 else 3.6)), r, r, 1, 8.1 - i * .6, 5.4, pitch=.85, rise=.42 if i < 4 else .95, up=.14)
    for i in range(7): K.cyl('gold', (0, 0, z - .6 + i * 1.5), 1.5 - i * .17, .5, 14)
    K.line('gold', [(0, 0, z - 1), (0, 0, z + 14)], [.5, .05], 8)
def middle(): z = K.terrace((0, 0, 0), 90, 25.5, 6, 2, 1.2); K.hall((0, 0, z), 37.5, 14, 2, 11, 6.9, pitch=1., up=.13); [K.stairs((0, -25.5 - (1 - i) * 7.2 - 6, i * 6), 13 - i, 6, 6, 11) for i in range(2)]
def side(): K.hall((0, 0, 0), 16.5, 9, 2, 9, 5.6, pitch=.95, up=.13); K.box('stone', (0, 0, -.5), (38, 23, .6))
def gate():
    z = K.terrace((0, 0, 0), 66, 22.5, 6.75, 2, 1.2)
    # A wall with three ways through it: piers, and arches made of slices
    xs = [-43.5, -24.5, -14.5, -5.5, 5.5, 14.5, 24.5, 43.5]; H = 16.5
    for a, b in ((-43.5, -24.5), (-14.5, -5.5), (5.5, 14.5), (24.5, 43.5)): K.box('wall2', ((a + b) / 2, 0, z), (b - a, 25.5, H))
    for c, w in ((-19.5, 5.), (0, 5.5), (19.5, 5.)):
        n = 14; top = [(c + w * math.cos(t), z + 7.2 + w * math.sin(t)) for t in np.linspace(math.pi, 0, n)]
        for i in range(n - 1): (x0, h0), (x1, h1) = top[i], top[i + 1]; v = [(x, y, h) for y in (-12.75, 12.75) for x, h in ((x0, h0), (x1, h1), (x1, z + H), (x0, z + H))]; K.put('wall2', v, [(0, 1, 2, 3), (7, 6, 5, 4), (4, 5, 1, 0)])
        for y in (-12.95, 12.95): K.line('stone', [(x, y, h) for x, h in [(c - w - .3, z)] + [(c + (w + .35) * math.cos(t), z + 7.2 + (w + .35) * math.sin(t)) for t in np.linspace(math.pi, 0, n)] + [(c + w + .3, z)]], .55, 6)
        for q in (-1, 1): K.box('red', (c + q * (w - .3), 3.4, z), (.5, 7.2, 11.4)); [K.cyl('gold', (c + q * (w - .62), .6 + 1.1 * i, z + 1.2 + 1.5 * j), .22, .22, 6) for i in range(6) for j in range(6)]
    K.box('stone', (0, 0, z + H), (89, 27, .9)); K.hall((0, 0, z + H + .9), 36, 9.75, 2, 9, 6.3, pitch=.95, up=.13)
    for q in (-1, 1):
        K.box('wall2', (q * 57, -12, z - 6), (18, 39, 24)); K.box('stone', (q * 57, -12, z + 18), (19.5, 40.5, .9)); K.hall((q * 57, -21, z + 18.9), 7.5, 7.5, 2, 7.5, 5, pitch=.85, rise=.9, up=.14)
def stairs():       # the long way up, the bridge, the paved way
    n = 52
    for i in range(n): t = i / n; K.box('stone', (0, -192 + 93 * (i + .5) / n, -51), (21, 93 / n * 1.02, 54 * (i + 1) / n))
    for q in (-1, 1):
        for i in range(9): t = i / 9; y = -192 + 93 * t; K.box('stone', (q * 12.2, y + 5.2, -51), (2.2, 10.4, 54 * (i + 1) / 9 + 2.2)); K.box('stone', (q * 12.2, y + 1.2, -51 + 54 * (i + 1) / 9 + 2.2), (1.5, 1.5, 2.6)); K.box('stone', (q * 12.2, y + 1.2, -51 + 54 * (i + 1) / 9 + 4.8), (2.2, 2.2, .5))
    K.stairs((0, -42, 16.5), 16.5, 24, 28.5, 40); K.stairs((0, 33, 57), 18, 21, 30, 40)
    m = 44; arch = lambda y: -49.4 + 13 * max(0, 1 - ((y + 374) / 62) ** 2) ** .8      # humpback bridge
    for i in range(m):
        a, b = -436 + 124 * i / m, -436 + 124 * (i + 1) / m; h = arch((a + b) / 2); K.box('stone', (0, (a + b) / 2, h - 3), (18, 124 / m * 1.03, 3.2))
        for q in (-1, 1): K.box('stone', (q * 8.8, (a + b) / 2, h), (.7, 124 / m * 1.03, 1.5)); (i % 4 == 0) and (K.box('stone', (q * 8.8, a, h), (1.2, 1.2, 2.6)), K.line('stone', [(q * 8.8, a, h + 2.6), (q * 8.8, a, h + 3.1), (q * 8.8, a, h + 3.8)], [.45, .75, .1], 8))
    for k in range(5):
        y = -436 + 124 * (k + .5) / 5; w = 8.2; t0 = arch(y) - 3
        for i in range(12):
            a, b = math.pi * i / 12, math.pi * (i + 1) / 12; Y0, Y1 = y + w * math.cos(a), y + w * math.cos(b); Z0, Z1 = -66 + (t0 + 63) * math.sin(a), -66 + (t0 + 63) * math.sin(b); K.put('stone', [(x, Y, Z) for x in (-8.6, 8.6) for Y, Z in ((Y0, Z0), (Y1, Z1), (Y1, arch(Y1) - 2.6), (Y0, arch(Y0) - 2.6))], [(0, 1, 2, 3), (7, 6, 5, 4), (4, 5, 1, 0)])
    for k in range(6): y = -436 + 124 * k / 5; K.box('stone', (0, y, -100), (17.2, 8.6, max(4, arch(y) + 97)))
    for y0, y1 in ((-312, -192), (-560, -436)):
        for i in range(int((y1 - y0) / 6)): y = y0 + 6 * i + 3; K.box('stone', (0, y, -50.6), (15.5, 5.9, 1.4)); [K.box('stone', (q * 8.6, y, -50.6), (1.4, 5.9, 1.75)) for q in (-1, 1)]
PARTS = dict(great=great, pavilion=pavilion, gallery=gallery, pagoda=pagoda, middle=middle, side=side, gate=gate, stairs=stairs)
# part, x, y (height), z, turn, size, which group of windows
PUT = [['great', 0, 84, -93, 0, 1, 8]] + [p for q in (-1, 1) for p in ([['pavilion', q * 117, 66, -99, 0, 1, 6], ['gallery', q * 86, 100, -112, 0, .9, 7], ['pagoda', q * 183, 42, -129, 0, 1, 5], ['gallery', q * 151, 76, -119, 0, .62, 7], ['side', q * 67.5, 52.5, -10, 0, 1, 4], ['pavilion', q * 126, 28, -14, 0, .78, 2], ['gallery', q * 99, 54, -24, 0, .6, 7], ['gallery', q * 99, 3, 62, 0, 1.05, 1]])] + [['middle', 0, 40, -11, 0, 1, 3], ['gate', 0, 1, 70, 0, 1, 0], ['stairs', 0, 0, 0, 0, 1, 1]]
if WHAT != 'pack':
    PARTS[WHAT](); m = bake.gather(K); C, P, N, F = m['C'], m['P'], m['N'], m['F']; lamps = []
    if 'glow' in K.m:
        g = np.concatenate(K.m['glow'][0]).reshape(-1, 8, 3)
        for b in g: c = b.mean(0); d = b.max(0) - b.min(0); f = np.zeros(3); a = 1 if d[1] < d[0] else 0; f[a] = np.sign(c[a]) or 1; lamps.append((c + f * .12, f, d[1 - a] * d[2]))
    NAME = WHAT + ('_far' if K.low else ''); print('PART', NAME, len(P), len(F), 'lamps', len(lamps)); bake.light(m, 14 if len(P) > 150000 else 18, 26., lamps or None); bake.save(m, f'{W}/{NAME}.npz'); print('DONE', NAME, m['L'].mean(0))
else: bake.pack({k: bake.load(f'{W}/{k}.npz') for p in PARTS for k in (p, p + '_far')}, PUT, f'{REST[0]}/palace.bin')

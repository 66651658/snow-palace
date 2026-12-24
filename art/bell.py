"""A six-sided bronze bell on a chain."""
import math, random, numpy as np
def bell(K, p, s):     # a six-sided bronze bell on a chain: bands, studs in rows, a lip that swings out between the corners
    X = lambda r, t, z: (p[0] + math.cos(t) * r * s, p[1] + math.sin(t) * r * s, p[2] + z * s); prof = [(-.02, .10), (.0, .34), (-.10, .60), (-.24, .70), (-.27, .76), (-.33, .76), (-.36, .71), (-1.0, .80), (-1.03, .87), (-1.12, .87), (-1.15, .82), (-1.75, .95), (-1.78, 1.03), (-1.88, 1.04), (-1.92, 1.0), (-2.25, 1.20), (-2.30, 1.18), (-2.2, 1.08), (-1.7, .86), (-.5, .62)]; n = 48; v = []
    for z, r in prof:
        for i in range(n): t = 2 * math.pi * i / n; f = (t + math.pi / 6) % (math.pi / 3) - math.pi / 6; six = math.cos(math.pi / 6) / math.cos(math.pi / 6 - abs(f)) if r > .4 else 1; w = abs(f) / (math.pi / 6); six = (1 - .13 * (1 - w ** 2)) if r > .4 else 1; v.append(X(r * six, t, z + (.30 * (1 - w ** 1.6) if z < -2.0 and r > 1.0 else 0)))
    m = len(prof); K.put('bronze', v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m - 1) for i in range(n)])
    for k in range(6):
        t = k * math.pi / 3 + math.pi / 6; K.line('bronze', [X(r + .02, t, z) for z, r in [(-.26, .72), (-1.05, .84), (-1.8, 1.0), (-2.28, 1.2)]], [.035 * s] * 4, 8)
        for row, (z, r) in enumerate([(-.52, .735), (-.70, .76), (-.88, .785), (-1.30, .845), (-1.46, .875), (-1.62, .905)]):
            for u in (-.24, 0., .24): t = k * math.pi / 3 + u; c = r * (1 - .13 * (1 - (abs(u) / (math.pi / 6)) ** 2)); K.line('bronze', [X(c - .02, t, z), X(c + .05, t, z), X(c + .10, t, z)], [.060 * s, .048 * s, .012 * s], 9)
    for i in range(9): z = .10 + i * .26; q = i % 2; K.line('bronze', [(p[0] + (math.cos(u) * .10 * s if q else 0), p[1] + (0 if q else math.cos(u) * .10 * s), p[2] + (z + math.sin(u) * .17) * s) for u in np.linspace(0, 2 * math.pi, 13)], .035 * s, 7)
    K.line('bronze', [X(0, 0, -.3), X(.05, 1, -1.6), X(.08, 1, -2.35)], [.03 * s, .04 * s, .05 * s], 8); K.line('bronze', [X(.08, 1, z) for z in (-2.30, -2.42, -2.62, -2.76)], [.03 * s, .22 * s, .22 * s, .04 * s], 14)


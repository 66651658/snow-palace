"""The great house centipede of the mountain (one ring of its body, one leg, the head, the tail). Blender -b --factory-startup --python art/giant.py -- <public/a>
Lengths in half widths of the body. The creature looks towards -y, z is up. Legs are laid out straight along +x; the game bends them.
U.x of a leg vertex is the number of the joint it hangs on (0..5) with how far along (0..1), times 8."""
import sys, os, math, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import bake; from sculpt import Clay, mesh, join; OUT = sys.argv[sys.argv.index('--') + 1]
SH, SK, EY = bake.ID['shell'], bake.ID['skin'], bake.ID['glow']; rng = np.random.default_rng(4)
def ring():
    c = Clay((-1.5, -1.1, -.75), (1.5, 1.1, .75), .030); X, Y, Z = c.grid()
    c.ell((0, 0, -.10), (.80, .72, .42), .1); c.ell((0, .1, -.30), (.58, .62, .22), .1)          # soft body below
    # The back plate: broad, arched, longer behind, with a raised rim, a keel and scars
    w = 1.10 - .16 * np.clip((-Y - .2), 0, 1) ** 1.5 + .05 * np.clip(Y, 0, 1); top = .40 - .30 * (np.abs(X) / w) ** 2.6 - .05 * Y; rear = Y - .84 + .20 * np.cos(np.clip(np.abs(X) / w, 0, 1) * 3.1) ; front = -Y - .74 - .05 * np.cos(X * 3)
    rim = .040 * np.exp(-((np.abs(X) - w + .10) / .05) ** 2) + .035 * np.exp(-((Y - .66 + .20 * np.cos(np.clip(np.abs(X) / w, 0, 1) * 3.1) * .9) / .05) ** 2); keel = .055 * np.exp(-(X / .055) ** 2) * np.clip(1 - np.abs(Y) * .9, 0, 1) + .03 * np.exp(-((np.abs(X) - .42 - .10 * Y) / .06) ** 2) - .035 * np.exp(-((np.abs(X) - .24) / .05) ** 2)
    pit = .012 * np.sin(X * 31 + 3 * np.sin(Y * 9)) * np.sin(Y * 27 + 2 * np.sin(X * 13)); t = .062; d = np.maximum(np.maximum(np.abs(Z - top - rim - keel - pit) - t * (1 - .5 * np.clip(np.abs(X) / w - .7, 0, 1)), np.abs(X) - w), np.maximum(rear, front)) * .8; c.put(tuple(slice(None) for _ in range(3)), np.broadcast_to(d, c.D.shape).astype('f4'), .03)
    for q in (-1, 1):
        for k in range(5): y = -.55 + .28 * k; c.cone((q * (1.06 + .03 * k), y, .13), (q * (1.20 + .05 * k), y + .16, .10), .045, .008, .03)       # teeth along the edge
        c.ell((q * .92, .05, -.10), (.24, .26, .22), .08); c.cone((q * .96, .05, -.10), (q * 1.10, .05, -.12), .17, .15, .05); c.ell((q * .74, -.36, -.12), (.10, .07, .09), .03); c.ell((q * .76, -.36, -.12), (.05, .035, .05), .02, True)       # hip, breathing hole
    for k in range(5): c.ell((0, -.55 + .27 * k, -.52), (.62, .035, .05), .05, True)
    m = mesh(c, SH, 15000, lambda P: np.where((np.abs(P[:, 2] - (.40 - .30 * (np.abs(P[:, 0]) / 1.1) ** 2.6 - .05 * P[:, 1])) < .16) & (np.abs(P[:, 0]) > -1), SH, SK)); return m
J = [0., .42, .92, 2.55, 4.05, 5.6, 7.2]        # joints along a leg
def leg():
    c = Clay((-.15, -.32, -.32), (7.5, .32, .32), .030); R = [.150, .150, .165, .120, .078, .045, .012]
    for i in range(6):
        a, b = J[i], J[i + 1]; ra, rb = R[i], R[i + 1]; bulge = .13 if i == 2 else .05
        for k in range(6): t0, t1 = k / 6, (k + 1) / 6; r = lambda t: (ra * (1 - t) + rb * .86 * t) * (1 + bulge * math.sin(t * math.pi)) * (1 + .16 * math.exp(-((t - .97) / .05) ** 2)); c.cone((a + (b - a) * t0, 0, 0), (a + (b - a) * t1, 0, 0), r(t0), r(t1), .015, flat=((0, 1, 0), 1.35))
        if i > 1:
            for k in range(7): t = .2 + .12 * k; x = a + (b - a) * t; c.cone((x, 0, -ra * .8), (x + .10, 0, -ra * .8 - .11 * (1.2 - .1 * i)), .022, .004, .012)
            for s in (-1, 1): c.cone((b - .05, s * .03, -rb * .6), (b + .10, s * .07, -rb - .14 * (1.4 - .14 * i)), .026, .005, .012)
        c.ell((b, 0, 0), (rb * 1.25, rb * 1.05, rb * 1.2), .02)
    m = mesh(c, SH, 5200); x = np.clip(m['P'][:, 0], 0, 7.19); k = np.clip(np.searchsorted(J, x, 'right') - 1, 0, 5); m['U'][:, 0] = np.clip(k + (x - np.array(J)[k]) / np.diff(J)[k], 0, 5.99) * 8; return m
def head():
    c = Clay((-1.35, -2.1, -.85), (1.35, .75, .85), .032); c.ell((0, -.25, .02), (.92, .86, .40), .1); c.ell((0, -.72, .02), (.62, .50, .30), .15); c.ell((0, .35, -.05), (.80, .45, .36), .12)
    for q in (-1, 1):
        c.ell((q * .66, -.62, .16), (.30, .36, .27), .05); c.ell((q * .70, -.66, .19), (.27, .33, .24), .01)    # compound eyes
        c.cone((q * .30, -1.02, .16), (q * .42, -1.30, .20), .12, .09, .05); c.ell((q * .28, -.55, .40), (.05, .30, .06), .05, True)
        # poison claws, folded under the head
        c.chain([(q * .55, .05, -.30, .24), (q * .88, -.55, -.42, .23), (q * .80, -1.10, -.46, .17)], .07); c.chain([(q * .80, -1.10, -.46, .15), (q * .58, -1.52, -.44, .10), (q * .20, -1.76, -.38, .02)], .03)
        c.chain([(q * .34, -.80, -.32, .10), (q * .52, -1.22, -.34, .07), (q * .30, -1.50, -.30, .03)], .04)
        for k in range(9): a = k * .35 - 1.2; c.cone((q * .5, -.2 + .1 * k, .30), (q * (.62 + .02 * k), -.24 + .1 * k, .42), .020, .004, .015)
    for k in range(6): c.ell((0, -.62 + .20 * k, .425), (.55 - .05 * abs(k - 2), .018, .03), .03, True)
    return mesh(c, SH, 16000, lambda P: np.where((((np.abs(P[:, 0]) - .70) / .30) ** 2 + ((P[:, 1] + .66) / .36) ** 2 + ((P[:, 2] - .19) / .27) ** 2) < 1.12, EY, SH))
def feeler():       # a long feeler, laid along -y, 11 long; U.x tells how far along
    n, k = 90, 8; t = np.linspace(0, 1, n); r = .085 * (1 - t) ** .8 + .010; r = r * (1 + .16 * (np.arange(n) % 2)); a = np.arange(k) * 2 * math.pi / k; P = np.stack([np.outer(r, np.cos(a)), np.repeat(-t[:, None] * 11, k, 1), np.outer(r, np.sin(a))], -1).reshape(-1, 3); T = np.array([q for j in range(n - 1) for i in range(k) for b in [(j * k + i, j * k + (i + 1) % k, (j + 1) * k + (i + 1) % k, (j + 1) * k + i)] for q in ((b[0], b[2], b[1]), (b[0], b[3], b[2]))]); from sculpt import slopes; return dict(P=P, N=slopes(P, T), U=np.column_stack([np.repeat(t, k) * 48, np.zeros(n * k)]), C=np.full(n * k, SH), F=T)
M = dict(ring=ring(), leg=leg(), head=head(), feeler=feeler())
for k, m in M.items(): bake.light(m, 20, 1.6, None, eps=.02, floor=False); m['L'][:, 1] = 0; print(k, len(m['P']), len(m['F']), m['L'].mean(0))
def far(m, n): 
    import bpy; me = bpy.data.meshes.new('x'); me.from_pydata(m['P'].tolist(), [], m['F'].tolist()); o = bpy.data.objects.new('x', me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o; d = o.modifiers.new('d', 'DECIMATE'); d.ratio = n / len(m['F']); bpy.ops.object.modifier_apply(modifier='d'); me = o.data; me.calc_loop_triangles(); P = np.array([v.co[:] for v in me.vertices], 'f8'); T = np.array([t.vertices[:] for t in me.loop_triangles]); from mathutils.kdtree import KDTree; kd = KDTree(len(m['P'])); [kd.insert(p, i) for i, p in enumerate(m['P'])]; kd.balance(); near = np.array([kd.find(p)[1] for p in P]); return dict(P=P, F=T, **{k: m[k][near] for k in ('N', 'U', 'C', 'L')})
M['ring_far'] = far(M['ring'], 1800); M['leg_far'] = far(M['leg'], 420); M['ring'] = far(M['ring'], 9000); M['leg'] = far(M['leg'], 2600); bake.pack(M, [], f'{OUT}/giant.bin')

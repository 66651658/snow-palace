"""Everything that stands, sits or hangs in the mountain besides the palace. Blender -b --factory-startup --python art/things.py -- <work dir> <part> | pack <public/a>
z up, facing -y. Statues are about two units tall and are made larger where they stand."""
import sys, os, math, random, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import bake, bpy; from sculpt import Clay, mesh, join, slopes; from hall import Kit; from mathutils.kdtree import KDTree
W, WHAT, *REST = sys.argv[sys.argv.index('--') + 1:]; I = bake.ID; random.seed(5); rng = np.random.default_rng(5); OUT = {}
def rot(ax, a): c, s = math.cos(a), math.sin(a); return np.array({'x': [[1, 0, 0], [0, c, -s], [0, s, c]], 'y': [[c, 0, s], [0, 1, 0], [-s, 0, c]], 'z': [[c, -s, 0], [s, c, 0], [0, 0, 1]]}[ax]).T
def thin(m, n):
    if len(m['F']) <= n: return m
    me = bpy.data.meshes.new('x'); me.from_pydata(m['P'].tolist(), [], m['F'].tolist()); o = bpy.data.objects.new('x', me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o; d = o.modifiers.new('d', 'DECIMATE'); d.ratio = n / len(m['F']); bpy.ops.object.modifier_apply(modifier='d'); me = o.data; me.calc_loop_triangles(); P = np.array([v.co[:] for v in me.vertices], 'f8'); T = np.array([t.vertices[:] for t in me.loop_triangles]); bpy.data.objects.remove(o); kd = KDTree(len(m['P'])); [kd.insert(p, i) for i, p in enumerate(m['P'])]; kd.balance(); near = np.array([kd.find(p)[1] for p in P]); return dict(P=P, F=T, **{k: m[k][near] for k in ('N', 'U', 'C', 'L') if k in m})
def put(name, m, far=0, rays=18, reach=1.6): bake.light(m, rays, reach, None, eps=.012, floor=False); OUT[name] = m; far and OUT.__setitem__(name + '_far', thin(m, far)); print('THING', name, len(m['F']), far)
def wear(c, a=.006, f=9.): X, Y, Z = c.grid(); c.D += a * (np.sin(X * f + 2 * np.sin(Z * f * .7)) * np.sin(Y * f * 1.1 + 1.3 * np.sin(X * f * .6)) * np.sin(Z * f * .9 + 2 * np.sin(Y * f * .5)))
def face(c, x, y, z, s, stern=1., blur=0.):     # y: the front of the skull
    k = .010 * s * (1 + blur * 2); c.cone((x, y - .02 * s, z + .03 * s), (x, y - .055 * s, z - .035 * s), .013 * s, .024 * s, k); c.ell((x, y - .012 * s, z - .085 * s), (.035 * s, .022 * s, .008 * s), k); c.ell((x, y - .010 * s, z - .103 * s), (.030 * s, .020 * s, .009 * s), k); c.ell((x, y + .012 * s, z - .145 * s), (.036 * s, .034 * s, .028 * s), k * 2)
    for q in (-1, 1): c.ell((x + q * .052 * s, y - .010 * s, z + .022 * s), (.034 * s, .026 * s, .022 * s), k * 1.6, True); c.ell((x + q * .052 * s, y + .010 * s, z + .020 * s), (.026 * s, .022 * s, .014 * s), k * .6); c.cone((x + q * .016 * s, y - .026 * s, z + .048 * s - .008 * stern * s), (x + q * .095 * s, y - .005 * s, z + .058 * s + .006 * stern * s), .013 * s, .009 * s, k); c.ell((x + q * .068 * s, y + .012 * s, z - .050 * s), (.036 * s, .034 * s, .034 * s), k * 2.4); c.ell((x + q * .132 * s, y + .100 * s, z - .005 * s), (.014 * s, .032 * s, .055 * s), k)
def lamellar(c, z0, z1, a=.012, w=.055, h=.075, box=None):       # rows of small plates
    X, Y, Z = c.grid(); t = np.arctan2(X, -Y) * .30; r = np.floor(Z / h); u = (t / w + .5 * (r % 2)) % 1 - .5; v = (Z / h) % 1 - .5; p = np.clip(1.15 - 2.2 * np.maximum(np.abs(u), np.abs(v) * .9), 0, 1) ** .5; k = np.clip((Z - z0) / .03, 0, 1) * np.clip((z1 - Z) / .03, 0, 1); k = k if box is None else k * box(X, Y, Z); c.D -= a * p * k
def guardian():
    c = Clay((-.62, -.55, -.02), (.62, .50, 2.32), .0135); c.cone((0, .02, .16), (0, 0, 1.02), .335, .225, .03, flat=((0, 1, 0), 1.25)); c.ell((0, 0, 1.24), (.285, .205, .30), .06); c.ell((0, -.04, 1.34), (.25, .19, .17), .05); lamellar(c, .52, 1.42)
    X, Y, Z = c.grid(); c.D -= .016 * np.maximum(0, np.sin(np.arctan2(X, -Y) * 15)) * np.clip((.55 - Z) / .1, 0, 1) * np.clip((Z - .12) / .1, 0, 1)
    for z, r in ((.98, .245), (1.03, .240)): c.ell((0, 0, z), (r + .02, r * .85, .028), .012)
    c.ell((0, -.22, 1.0), (.075, .035, .065), .012); c.cone((0, .0, 1.48), (0, -.01, 1.62), .105, .085, .04); c.ell((0, 0, 1.51), (.19, .15, .06), .04)
    for q in (-1, 1):
        c.ell((q * .32, .01, 1.43), (.135, .150, .125), .03); c.ell((q * .365, .01, 1.33), (.115, .140, .14), .02); [c.ell((q * (.36 + .012 * i), .0, 1.41 - .055 * i), (.115, .150, .012), .010) for i in range(5)]
        c.cone((q * .36, .0, 1.30), (q * .40, -.10, 1.08), .092, .080, .03); c.cone((q * .40, -.10, 1.08), (q * .10, -.33, 1.06), .078, .060, .03); [c.ell((q * (.37 - .075 * i), -.13 - .055 * i, 1.075), (.030, .078, .078), .008) for i in range(4)]
        c.ell((q * .055, -.355, 1.07 + .03 * q), (.075, .055, .050), .02); [c.cone((q * .02, -.41, 1.095 - .022 * i + .03 * q), (q * .10, -.40, 1.095 - .022 * i + .03 * q), .013, .013, .006) for i in range(4)]
        c.ell((q * .14, -.14, .12), (.105, .20, .075), .02); c.ell((q * .14, -.30, .115), (.085, .07, .055), .02)
    c.box((0, -.375, .58), (.045, .020, .46), .008, .008); c.box((0, -.375, 1.03), (.135, .032, .026), .012, .01); c.cone((0, -.375, 1.03), (0, -.375, 1.22), .024, .024, .008); c.ell((0, -.375, 1.24), (.045, .035, .035), .01)
    c.ell((0, -.015, 1.75), (.120, .138, .165), .02); face(c, 0, -.150, 1.735, 1.12, 1.6); c.cone((0, -.10, 1.61), (0, -.16, 1.42), .055, .022, .03); [c.cone((q * .03, -.13, 1.62), (q * .045, -.175, 1.46), .018, .006, .012) for q in (-1, 1)]
    c.ell((0, .015, 1.83), (.148, .165, .135), .012); c.ell((0, .0, 1.80), (.176, .20, .026), .015); c.cone((0, .01, 1.94), (0, .01, 2.12), .045, .012, .02); c.ell((0, .01, 2.13), (.032, .032, .032), .01); c.ell((0, .10, 1.72), (.165, .09, .14), .03); [c.ell((q * .148, .02, 1.72), (.026, .085, .10), .012) for q in (-1, 1)]
    c.box((0, 0, .02), (.56, .48, .085), .012, .012); wear(c, .0045, 11); put('guardian', mesh(c, I['stone'], 30000), 2600)
def horse():
    c = Clay((-.42, -1.15, -.02), (.42, .95, 1.75), .0145); c.ell((0, .10, .92), (.235, .60, .245), .06); c.ell((0, -.36, .96), (.225, .27, .27), .08); c.ell((0, .52, .94), (.225, .26, .26), .08); c.chain([(0, -.48, 1.05, .19), (0, -.68, 1.30, .145), (0, -.78, 1.48, .110)], .06); c.chain([(0, -.77, 1.49, .105), (0, -.94, 1.38, .080), (0, -1.05, 1.27, .062)], .03); c.ell((0, -1.055, 1.265), (.062, .06, .055), .02); c.ell((0, -.86, 1.36), (.062, .10, .07), .03)
    for q in (-1, 1):
        c.cone((q * .055, -.745, 1.55), (q * .070, -.735, 1.68), .030, .008, .02); c.ell((q * .080, -.86, 1.465), (.022, .032, .022), .01); c.ell((q * .032, -1.10, 1.28), (.014, .015, .014), .01, True)
        for y, k in ((-.40, -1), (.50, 1)): c.chain([(q * .135, y, .80, .105), (q * .140, y + .03 * k, .48, .062), (q * .140, y - .015 * k, .24, .044), (q * .140, y - .03, .13, .055)], .03); c.cone((q * .140, y - .05, .115), (q * .140, y - .06, .07), .062, .078, .01); c.ell((q * .140, y + .03 * k, .48), (.062, .066, .07), .02)
        [c.cone((q * .235, -.05 + .10 * i, .92), (q * .245, -.03 + .10 * i, .62 - .03 * (i % 2)), .020, .012, .012) for i in range(5)]
    for i in range(13): t = i / 12; c.cone((.0, -.70 + .40 * t, 1.60 - .42 * t), (.045 * (1 if i % 2 else -1), -.60 + .42 * t, 1.42 - .36 * t), .034, .016, .012)
    c.box((0, .08, 1.12), (.245, .235, .085), .03, .04); c.ell((0, -.16, 1.24), (.13, .035, .065), .02); c.ell((0, .30, 1.23), (.15, .04, .06), .02); X, Y, Z = c.grid(); c.D -= .006 * np.maximum(0, np.sin(Y * 60)) * (np.abs(Y - .08) < .24) * (Z > .85); c.chain([(0, .76, 1.02, .06), (0, .88, .82, .055), (0, .87, .50, .025)], .03); c.box((0, -.02, .035), (.34, .86, .075), .012, .012); wear(c, .005, 10); put('horse', mesh(c, I['stone'], 26000), 2200)
def figure(name, hat, seed):        # one of the ten thousand in the moat: robes, sleeves, a face the water has taken
    c = Clay((-.40, -.42, -.02), (.40, .36, 2.05), .0155); s = seed; c.cone((0, .01, .10), (0, 0, 1.05), .285, .205, .03, flat=((0, 1, 0), 1.3)); c.ell((0, .01, 1.22), (.245, .170, .28), .06); X, Y, Z = c.grid(); an = np.arctan2(X, -Y); c.D -= .014 * np.maximum(0, np.sin(an * 11 + s + .8 * np.sin(Z * 5))) * np.clip((1.0 - Z) / .5, 0, 1) * (Z > .06); c.cone((0, .0, 1.45), (0, -.02, 1.60), .085, .072, .03)
    for q in (-1, 1): c.ell((q * .215, .01, 1.38), (.115, .115, .105), .04); c.cone((q * .25, .0, 1.36), (q * .285, -.06, 1.10), .085, .090, .04); c.cone((q * .285, -.06, 1.10), (q * .05, -.24, 1.12), .095, .085, .03); c.cone((q * .16, -.20, 1.10), (q * .13, -.23, .80), .085, .050, .04, flat=((0, 1, 0), 1.7))
    [c.cone((q * .015, -.175 - .004 * q, 1.43), (-q * .13, -.150, 1.18), .014, .014, .012) for q in (-1, 1)]; c.ell((0, .0, 1.02), (.225, .165, .030), .012); c.ell((0, -.035, 1.715), (.103, .120, .145), .02); face(c, 0, -.150, 1.700, .95, .2, 1.6)
    if hat: c.box((0, .02, 1.865), (.105, .10, .050), .02, .02); c.box((0, .05, 1.93), (.075, .06, .045), .02, .02); [c.cone((q * .10, .06, 1.87), (q * .27, .06, 1.90), .020, .014, .01) for q in (-1, 1)]
    else: c.ell((0, .02, 1.79), (.112, .125, .100), .015); c.ell((0, .06, 1.915), (.050, .050, .050), .02); c.cone((-.08, .06, 1.915), (.08, .06, 1.915), .010, .010, .006)
    wear(c, .008, 9 + s); c.box((0, 0, .02), (.31, .27, .06), .01, .01); m = mesh(c, I['stone'], 9000); put(name, thin(m, 5200), 700)
def slave():        # the lamp bearer: a kneeling man, a bowl on his head, and his hands steadying it
    c = Clay((-.55, -.62, -.02), (.55, .55, 1.95), .0125)
    for q in (-1, 1): c.chain([(q * .115, .12, .30, .125), (q * .185, -.34, .235, .095)], .04); c.chain([(q * .185, -.34, .22, .080), (q * .150, .10, .125, .065), (q * .135, .34, .11, .045)], .03); c.ell((q * .135, .42, .095), (.05, .10, .035), .02); c.chain([(q * .225, .0, 1.02, .075), (q * .345, -.05, 1.20, .062), (q * .215, -.02, 1.46, .045)], .03); c.ell((q * .195, -.02, 1.51), (.030, .060, .065), .02); [c.cone((q * .20, -.055 + .028 * i, 1.53), (q * .170, -.055 + .028 * i, 1.60), .013, .010, .006) for i in range(4)]; c.ell((q * .20, .01, 1.03), (.095, .095, .085), .04)
    c.ell((0, .14, .33), (.215, .18, .16), .05); c.ell((0, .06, .62), (.165, .130, .24), .06); c.ell((0, .02, .88), (.205, .135, .185), .06); c.ell((0, -.08, .70), (.10, .06, .10), .05); [c.ell((q * .085, -.085, .93), (.085, .05, .06), .04) for q in (-1, 1)]; c.ell((0, .04, .47), (.20, .165, .045), .015); X, Y, Z = c.grid(); c.D -= .010 * np.maximum(0, np.sin(np.arctan2(X, -Y - .05) * 13)) * (Z < .47) * (Z > .16) * np.clip(-Y * 3 + 1.2, 0, 1)
    c.cone((0, .0, 1.05), (0, -.03, 1.20), .070, .062, .03); c.ell((0, -.045, 1.31), (.100, .118, .135), .02); face(c, 0, -.158, 1.295, .92, -.6); c.ell((0, .01, 1.38), (.108, .115, .085), .015)
    c.cone((0, -.02, 1.44), (0, -.02, 1.55), .075, .10, .02); c.ell((0, -.02, 1.78), (.335, .335, .235), .02); c.ell((0, -.02, 1.86), (.300, .300, .245), .008, True); c.box((0, -.02, 2.02), (.5, .5, .17), .004, .004, True); c.ell((0, -.02, 1.845), (.345, .345, .022), .008); c.cone((0, -.02, 1.60), (0, -.02, 1.80), .035, .016, .02); wear(c, .003, 13); c.box((0, 0, .02), (.40, .53, .055), .01, .01); put('slave', mesh(c, I['bronze'], 26000), 2400)
def king():         # Wannu, lord of the mountain: twelve arms, seated in the rock
    c = Clay((-1.75, -1.05, -.05), (1.75, .75, 2.75), .0215); c.box((0, .05, .10), (1.12, .74, .20), .03, .03); X, Y, Z = c.grid(); c.D -= .030 * np.maximum(0, np.sin(np.arctan2(X, -Y) * 22)) * (Z < .32) * (Z > .02)
    for q in (-1, 1):
        c.chain([(q * .22, .10, .50, .235), (q * .72, -.32, .44, .165)], .06); c.chain([(q * .72, -.32, .42, .150), (q * .10, -.62, .40, .110)], .05); c.ell((-q * .02 + q * .06, -.66, .40), (.19, .10, .06), .03)
        c.ell((q * .38, .06, 1.44), (.18, .17, .16), .05); c.chain([(q * .40, .04, 1.42, .135), (q * .56, -.06, 1.02, .112), (q * .15, -.50, .78, .082)], .04); c.ell((q * .08, -.58, .775), (.13, .115, .038), .03)
        [c.ell((q * (.52 + .02 * k), -.03 - .02 * k, 1.12 + .05 * k), (.135, .135, .017), .01) for k in range(3)]
        for a in range(5):      # five more on each side, spread like the ribs of a fan
            t = math.radians(-14 + 27 * a); el = np.array([q * (.42 + .52 * math.cos(t)), .16 + .03 * a, 1.42 + .52 * math.sin(t)]); u = t + math.radians(26 + 6 * a); ha = el + np.array([q * .50 * math.cos(u), -.10 - .03 * a, .50 * math.sin(u)]); c.chain([(q * .36, .14, 1.44, .105), (*el, .080), (*ha, .055)], .035); d = (ha - el) / np.linalg.norm(ha - el); p = ha + d * .08; c.ell(p, (.075, .040, .075), .02)
            for f in range(4): w = u + (f - 1.5) * .20; c.cone(p, p + np.array([q * .17 * math.cos(w), -.02, .17 * math.sin(w)]), .020, .010, .010)
            c.cone(p, p + np.array([-q * .10 * math.sin(u), -.09, .10 * math.cos(u)]), .020, .011, .01); [c.ell(ha - d * (.10 + .05 * j), (.074, .074, .074), .012) for j in range(2)]
    c.ell((0, .06, .92), (.34, .25, .42), .08); c.ell((0, .02, 1.28), (.40, .26, .30), .08); c.ell((0, -.17, .82), (.22, .12, .20), .08); [c.ell((q * .16, -.17, 1.33), (.16, .08, .10), .06) for q in (-1, 1)]; c.ell((0, 0, 1.52), (.30, .20, .055), .02); [c.ell((.33 * math.sin(t), -.235 * math.cos(t) - .01, 1.44 - .16 * math.cos(t) ** 2), (.032, .032, .032), .008) for t in np.linspace(-1.4, 1.4, 17)]
    c.D -= .020 * np.maximum(0, np.sin(X * 26 + 7 * Z)) * (Z < .72) * (Z > .28) * (Y < .1); c.cone((0, .03, 1.52), (0, .0, 1.74), .135, .115, .05); c.ell((0, -.02, 1.95), (.205, .230, .265), .03); face(c, 0, -.240, 1.93, 1.95, .3); c.ell((0, .06, 2.10), (.225, .225, .15), .02)
    for q in (-1, 1): c.ell((q * .215, .0, 1.80), (.030, .045, .115), .02); [c.cone((q * .10 * k, -.17 + .02 * k * k, 2.19), (q * .115 * k, -.20 + .03 * k * k, 2.40 - .035 * k), .050, .012, .02) for k in (0, 1, 2)]
    c.ell((0, .0, 2.18), (.235, .235, .035), .012); c.cone((0, .04, 2.20), (0, .04, 2.52), .11, .05, .03); c.ell((0, .04, 2.56), (.06, .06, .07), .02); wear(c, .007, 7); m = mesh(c, I['stone'], 90000); put('king', m, 9000, 20, 2.)
def birds():
    # Hanging by the feet, wings wrapped round: laid out with the feet at the origin and the head down
    def body(c, hang):
        c.ell((0, 0, -1.15), (.30, .28, .52), .08); c.ell((0, -.05, -.78), (.24, .22, .26), .08); c.ell((0, -.04, -1.78), (.185, .20, .22), .05)
        for q in (-1, 1): c.chain([(q * .11, .0, -.72, .085), (q * .10, .0, -.38, .040), (q * .10, .0, -.08, .034)], .03); [c.cone((q * .10, .0, -.08), (q * .10 + .05 * a, -.10 * b, .02), .024, .010, .012) for a, b in ((-1, .9), (0, 1.1), (1, .9), (0, -1))]
        # a pale human face on a bird's head, upside down
        k = Clay((-.22, -.24, -.24), (.22, .22, .24), .011); k.ell((0, 0, 0), (.150, .150, .185), .02); face(k, 0, -.140, -.005, 1.18, -1.2); [k.ell((q * .066, -.150, .022), (.030, .040, .020), .012, True) for q in (-1, 1)]; k.ell((0, -.150, -.115), (.044, .045, .036), .012, True); m = mesh(k, I['bone'], 3000); m['P'] = m['P'] * [1, 1, -1] + [0, -.10, -1.82]; m['F'] = m['F'][:, ::-1]; m['N'] = m['N'] * [1, 1, -1]; return m
    c = Clay((-.62, -.55, -2.2), (.62, .55, .08), .019); m1 = body(c, True)
    for q in (-1, 1): c.chain([(q * .28, .05, -1.42, .10), (q * .40, -.02, -.80, .085), (q * .34, -.12, -1.55, .055), (q * .14, -.26, -2.02, .02)], .05); c.ell((q * .26, -.06, -1.25), (.15, .28, .62), .06, R=rot('y', q * .10))
    X, Y, Z = c.grid(); c.D -= .016 * np.maximum(0, np.sin(np.arctan2(X, -Y) * 17 + 3 * Z)) * (Z < -.6) * (Z > -2.0); m = join(mesh(c, I['shell'], 7000), m1); put('roost', m, 700)
    c = Clay((-.40, -.40, -2.2), (.40, .42, .08), .019); m1 = body(c, False); c.chain([(0, .1, -.62, .12), (0, .16, -.20, .10), (0, .2, .02, .03)], .05); m = join(mesh(c, I['shell'], 5000), m1); T = lambda v: np.column_stack([v[:, 0], v[:, 2] * 1., -v[:, 1]]); m['P'] = T(m['P'] + [0, 0, 1.1]); m['N'] = T(m['N'])       # flying: the head towards -y, the belly down
    wing = []; n = 22; w = 9
    for q in (-1, 1):
        t = np.linspace(0, 1, n)[:, None]; v = np.linspace(0, 1, w)[None, :]; ch = .95 * (1 - t) ** .55 + .12; le = -.45 + .35 * np.sin(t * 2.6) * -1 + .55 * t ** 2; x = q * (.16 + 2.75 * t); y = le + ch * v + .05 * np.abs(((t * 11) % 1) - .5) * v * 2 * (t > .3); z = .10 * np.sin(v * 3.1) * (1 - t) + .06 * np.sin(t * 3); P = np.stack([np.broadcast_to(x, y.shape), y, np.broadcast_to(z, y.shape)], -1).reshape(-1, 3); T2 = np.array([a for i in range(n - 1) for j in range(w - 1) for o in [i * w + j] for a in ((o, o + 1, o + w + 1), (o, o + w + 1, o + w))]); wing.append(dict(P=P, N=slopes(P, T2) * 1., U=np.column_stack([np.repeat(np.linspace(0, 1, n), w) * 64, np.tile(np.linspace(0, 1, w), n) * 8]), C=np.full(len(P), I['skin']), F=T2))
    put('fly', join(m, *wing), 0, 14)
def gate():         # two leaves of bronze, each forty metres wide and a hundred high: a height for every point of a net
    nx, nz = 150, 330; u, v = np.meshgrid(np.linspace(0, 1, nx), np.linspace(0, 1, nz), indexing='ij'); X, Z = u * 40, v * 100; fr = lambda a, w: np.clip(1 - np.abs(a) / w, 0, 1); sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); H = np.zeros_like(X)
    edge = np.minimum(np.minimum(X, 40 - X), np.minimum(Z, 100 - Z)); H += 1.1 * sm(3.4, 3.0, edge) + .35 * sm(5.4, 5.1, edge) * sm(4.4, 4.7, edge); cells = [(4.6, 35.4, 5, 24), (4.6, 35.4, 27, 73), (4.6, 35.4, 76, 95)]
    def meander(x, z, s):   # squared spirals, the thunder pattern
        a, b = (x / s) % 1 - .5, (z / s) % 1 - .5; f = np.where((np.floor(x / s) + np.floor(z / s)) % 2 > 0, 1, -1); a = a * f; r = np.maximum(np.abs(a), np.abs(b)); t = np.arctan2(b, a) / (2 * np.pi); return .5 + .5 * np.sign(np.sin(2 * np.pi * (r * 5.2 + t)))
    for x0, x1, z0, z1 in cells:
        k = sm(x0 - .3, x0 + .3, X) * sm(x1 + .3, x1 - .3, X) * sm(z0 - .3, z0 + .3, Z) * sm(z1 + .3, z1 - .3, Z); H += k * (.30 * meander(X, Z, 2.4) - .35)
    cx, cz = X - 40, Z - 50; A = np.abs(cx)      # half a mask on each leaf; the two make one face when the gate is shut
    def lump(px, pz, rx, rz, h, p=2.): return h * np.clip(1 - (np.abs((A - px) / rx) ** p + np.abs((cz - pz) / rz) ** p), 0, 1) ** .5
    F = np.maximum.reduce([lump(11, 4, 7.0, 4.6, 2.4), lump(11, 4, 3.4, 2.6, 3.6), lump(0, -2, 3.4, 12, 3.0), lump(12, 13, 13, 3.0, 2.2), lump(26, 14, 5, 9, 1.9), lump(0, -15, 12, 3.4, 2.6), lump(20, -12, 7, 5, 1.8), lump(0, 18, 4, 7, 2.6)]); horn = np.hypot(A - 19, cz - 14); F = np.maximum(F, 2.0 * sm(1.7, .8, np.abs(horn - 6.5)) * (cz > 11)); [F := np.maximum(F, 2.2 * np.clip(1 - np.abs(A - 2.2 - 3.4 * i) / 1.3, 0, 1) * sm(-26, -17, cz) * (cz < -16.5)) for i in range(4)]; inn = sm(.2, .9, F); mask = (Z > 27) & (Z < 73); H = np.where(mask, H * (1 - inn) + F * 1. + .15 * inn * (np.sin(A * 3) * np.sin(cz * 3) > .2), H)
    for z in (15, 85.5):
        for x in np.arange(9, 36, 5.4): r = np.hypot(X - x, Z - z); H = np.maximum(H, 1.9 * np.sqrt(np.clip(1 - (r / 1.7) ** 2, 0, 1))); H += .3 * (np.abs(r - 2.2) < .25)
    H += .06 * np.sin(X * 1.7 + np.sin(Z)) * np.sin(Z * 1.3); P = np.stack([X, -H * .8, Z], -1).reshape(-1, 3); o = (np.arange(nx - 1)[:, None] * nz + np.arange(nz - 1)[None]).ravel(); T = np.concatenate([np.column_stack([o, o + nz, o + nz + 1]), np.column_stack([o, o + nz + 1, o + 1])]); m = dict(P=P, N=slopes(P, T), U=np.zeros((len(P), 2)), C=np.full(len(P), I['bronze']), F=T)
    K = Kit(); K.box('bronze', (20, 2, 0), (40, 4, 100)); b = bake.gather(K); m = join(m, b); put('leaf', m, 9000, 14, 9.)
    K = Kit()
    for q in (-1, 1): K.box('stone', (q * 47, 2, -4), (13, 12, 112)); K.box('bronze', (q * 41.2, -3.2, 0), (2.4, 3, 101))
    K.box('stone', (0, 2, 101), (120, 13, 15)); K.box('stone', (0, 1, 116), (132, 17, 4)); K.box('stone', (0, -6, -5), (112, 26, 5)); K.box('stone', (0, -22, -5), (126, 12, 2.6)); [K.box('bronze', (-36 + 12 * i, -5, 104), (6.5, 1.6, 8)) for i in range(7)]; put('frame', bake.gather(K), 0, 14, 20.)
def small():
    from bell import bell; K = Kit(); bell(K, (0, 0, 0), 1.); m = bake.gather(K); m['C'][:] = I['bronze']; put('bell', m, 900, 14)
    K = Kit(); n = 20; r, l = .30, .62; pts = [((r if math.cos(t) > 0 else -r) * abs(math.cos(t)) ** .8, 0, (l * (1 if math.sin(t) > 0 else -1) + r * math.sin(t))) for t in np.linspace(0, 2 * math.pi, n + 1)]; K.line('bronze', pts, .115, 8); m = bake.gather(K); m['F'] = m['F']; put('link', m, 90, 12)
    # The stone gate of heaven at the end of the way
    K = Kit(); K.ends = True
    for x, h in ((-23, 26), (-9, 34), (9, 34), (23, 26)): K.box('stone', (x, 0, 0), (3.4, 3.6, h)); K.box('stone', (x, 0, 0), (5.6, 8.5, 3.4)); K.box('stone', (x, 0, 3.4), (4.8, 6.4, 1.2)); [K.box('stone', (x, q * 3.6, 0), (2.2, 2.6, 8.5), .5) for q in (-1, 1)]
    for a, b, h in ((-23, -9, 20), (9, 23, 20), (-9, 9, 27)):
        c, w = (a + b) / 2, b - a; K.box('stone', (c, 0, h), (w + 4.4, 2.6, 2.4)); K.box('stone', (c, 0, h - 5.4), (w, 2.0, 1.8)); K.box('stone', (c, 0, h - 3.6), (w * .5, 1.2, 3.6)); [K.box('stone', (c + w * (i / 5 - .5) * .86, 0, h + 2.4), (1.1, 4.4, 1.6)) for i in range(6)]; K.roof((c, 0, h + 4.4), w / 2 + 2.4, 3.6, 3.4, .16, pitch=.8, tile='ridge')
    put('heaven', bake.gather(K), 0, 14, 12.)
    # The bed of the coffin: nine steps, a ring, and a chest of white stone
    K = Kit()
    for i in range(9): K.cyl('stone', (0, 0, i * 1.6), 34 - i * 2.4, 1.45, 48); K.cyl('stone', (0, 0, i * 1.6 + 1.4), 34.4 - i * 2.4, .25, 48)
    K.stairs((0, -36.5, 0), 6, 22.5, 14.6, 27); K.box('jade', (0, 0, 14.6), (8.4, 17.6, 1.6)); K.box('jade', (0, 0, 16.2), (7.2, 16, 5.4), 1.04); K.box('jade', (0, 0, 21.6), (8.6, 17.6, 1.1)); K.box('jade', (0, 0, 22.7), (7.4, 16.4, 1.2), .82); [K.box('gold', (q * 3.72, y, 16.6), (.24, 1.1, 4.6)) for q in (-1, 1) for y in (-6, -2, 2, 6)]
    put('bed', bake.gather(K), 0, 14, 14.)
def gold():
    G = I['gold']; tau = 2 * math.pi
    def turn(K, prof, n=20): v = [(math.cos(t) * r, math.sin(t) * r, z) for r, z in prof for t in np.linspace(0, tau, n + 1)[:-1]]; m = len(prof); K.put('gold', v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(m - 1) for i in range(n)], soft=True)
    K = Kit(); turn(K, [(.0, .55), (.50, .60), (.62, .72), (.66, 1.0), (.62, 1.25), (.70, 1.28), (.70, 1.36), (.58, 1.36), (.54, .8), (.0, .7)]); [K.line('gold', [(.42 * math.cos(t), .42 * math.sin(t), .7), (.52 * math.cos(t), .52 * math.sin(t), .3), (.46 * math.cos(t), .46 * math.sin(t), 0)], [.12, .09, .11], 8) for t in (.5, .5 + tau / 3, .5 + 2 * tau / 3)]; [K.line('gold', [(q * .60, y * .2, 1.3) if 0 else (q * (.62 + .16 * math.sin(a)), 0 + .16 * math.cos(a), 1.42 + .16 * math.sin(a)) for a in np.linspace(-.2, math.pi + .2, 9)], .05, 6) for q in (-1, 1) for y in (0,)]; put('ding', bake.gather(K), 300, 12)
    K = Kit(); turn(K, [(.0, 0), (.30, 0), (.33, .05), (.18, .16), (.16, .22), (.44, .55), (.50, .85), (.40, 1.15), (.17, 1.35), (.15, 1.65), (.26, 1.82), (.24, 1.84), (.12, 1.65)]); put('vase', bake.gather(K), 240, 12)
    K = Kit(); turn(K, [(.0, .0), (.42, .0), (.60, .10), (.72, .28), (.69, .30), (.55, .14), (.0, .08)], 24); put('dish', bake.gather(K), 160, 12)
    K = Kit(); [K.cyl('gold', (random.uniform(-.02, .02), random.uniform(-.02, .02), i * .045), .20, .038, 14) for i in range(9)]; put('coins', bake.gather(K), 120, 10)
    c = Clay((-.55, -.30, -.02), (.55, .30, .50), .022); c.ell((0, 0, .12), (.42, .20, .14), .04); c.ell((0, 0, .25), (.17, .15, .13), .05); [c.ell((q * .40, 0, .24), (.12, .17, .13), .06) for q in (-1, 1)]; put('ingot', mesh(c, G, 900), 160, 12)
def beast():        # what sits on the hips of the roof: part lion, part dragon, looking out
    c = Clay((-.36, -.52, -.03), (.36, .50, 1.14), .0085); c.ell((0, .16, .24), (.20, .24, .22), .06); c.chain([(0, .12, .30, .185), (0, -.04, .48, .175), (0, -.10, .66, .135)], .07); c.ell((0, -.13, .50), (.145, .11, .16), .06)
    c.ell((0, -.15, .84), (.135, .15, .125), .04); c.cone((0, -.22, .80), (0, -.40, .775), .098, .078, .03); c.ell((0, -.44, .800), (.060, .034, .034), .02); c.ell((0, -.30, .690), (.074, .125, .032), .015); c.box((0, -.35, .738), (.070, .085, .010), .006, .004, True)
    for q in (-1, 1):
        c.ell((q * .030, -.468, .806), (.011, .012, .010), .008, True); c.ell((q * .078, -.255, .872), (.034, .034, .031), .012); c.ell((q * .083, -.283, .874), (.013, .012, .013), .004, True); c.cone((q * .025, -.285, .915), (q * .125, -.215, .925), .022, .018, .015); c.cone((q * .058, -.425, .735), (q * .055, -.43, .775), .013, .004, .004); c.cone((q * .066, -.36, .742), (q * .066, -.36, .765), .010, .004, .004)
        c.chain([(q * .052, -.11, .95, .030), (q * .072, .00, 1.005, .026), (q * .078, .12, 1.015, .020), (q * .070, .22, 1.055, .008)], .02); c.cone((q * .070, .00, 1.005), (q * .108, .055, 1.075), .018, .006, .012); c.chain([(q * .118, -.08, .885, .036), (q * .150, .00, .900, .010)], .02)
        [c.ell((q * (.115 + .012 * (i % 2)), -.07 + .052 * i, .80 - .075 * i + .02 * (i % 2)), (.050, .055, .050), .012) for i in range(5)]; [c.ell((q * .060, .02 + .055 * i, .84 - .085 * i), (.050, .055, .055), .012) for i in range(5)]
        c.chain([(q * .115, -.10, .50, .085), (q * .130, -.17, .30, .062), (q * .130, -.18, .10, .052)], .03); c.ell((q * .130, -.225, .055), (.070, .090, .052), .02); [c.cone((q * .130 + (i - 1) * .040, -.27, .06), (q * .130 + (i - 1) * .043, -.325, .025), .022, .012, .008) for i in range(3)]
        c.ell((q * .165, .15, .22), (.095, .20, .175), .03); c.ell((q * .185, -.045, .050), (.062, .115, .048), .02); [c.ell((q * (.18 + .02 * i), .30 - .05 * i, .36 - .06 * i), (.045, .05, .045), .012) for i in range(3)]
    c.chain([(0, .34, .16, .070), (0, .44, .34, .060), (.02, .40, .54, .058), (0, .30, .66, .050), (.01, .36, .78, .022)], .03); [c.ell((.0, .24 + .02 * (i % 2), .30 + .075 * i), (.045, .05, .045), .012) for i in range(5)]
    X, Y, Z = c.grid(); c.D -= .0045 * np.maximum(0, np.sin(Z * 70 + 9 * np.abs(X)) * np.sin(np.arctan2(X, -Y - .1) * 13)) * (Z < .74) * (Z > .22) * (np.abs(Y + .10) < .16); c.box((0, .02, 0), (.29, .40, .040), .012, .012); wear(c, .003, 16); put('beast', mesh(c, I['stone'], 16000), 700)
P = dict(beast=beast, guardian=guardian, horse=horse, figure1=lambda: figure('figure1', True, 1), figure2=lambda: figure('figure2', False, 3), slave=slave, king=king, birds=birds, gate=gate, small=small, gold=gold)
if WHAT != 'pack': P[WHAT](); np.savez_compressed(f'{W}/{WHAT}.npz', **{f'{n}/{k}': v for n, m in OUT.items() for k, v in m.items()})
else:
    M = {}
    for p in P:
        z = np.load(f'{W}/{p}.npz')
        for k in z.files: n, a = k.split('/'); M.setdefault(n, {})[a] = z[k]
    bake.pack(M, [], f'{REST[0]}/things.bin')

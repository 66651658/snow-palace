"""The palace that stands in the evening light above the peaks. Blender -b --factory-startup --python art/mirage.py -- <out.png> <width> <samples>"""
import bpy, sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from hall import Kit, mat; from mathutils import Vector
out, W, N = sys.argv[sys.argv.index('--') + 1:]; W, N = int(W), int(N); bpy.ops.wm.read_factory_settings(use_empty=True); random.seed(4); K = Kit()
def stage(x, y, z, a, b, down): K.box('cliff', (x, y, z - down), (2 * a + 8, 2 * b + 8, down)); return z
# A hill of terraces; the great hall on top, gates and towers climbing towards it
z = K.terrace((0, 62, 58), 46, 26, 5.2, 3, 1.3); K.hall((0, 62, z), 33, 15, 3, 9.5, 5.2, rise=.70); K.box('cliff', (0, 66, -60), (150, 90, 118))
for q in (-1, 1):
    z1 = K.terrace((q * 78, 66, 50), 17, 14, 4, 2, 1.2); K.hall((q * 78, 66, z1), 12, 9, 3, 7, 4, rise=.8); K.box('cliff', (q * 78, 68, -60), (46, 60, 110))
    K.hall((q * 53, 74, 63), 14, 4.2, 1, 6, 4)
    z2 = K.terrace((q * 122, 84, 38), 12, 12, 4, 2, 1.1); z3 = z2
    for i in range(5): r = 8.6 - i * 1.15; z3 = K.hall((q * 122, 84, z3 - (0 if i == 0 else 2.4)), r, r, 1, 5.4 - i * .4, 3.6, rise=.42 if i < 4 else .95)
    K.line('gold', [(q * 122, 84, z3), (q * 122, 84, z3 + 9)], [.8, .08]); K.box('cliff', (q * 122, 86, -60), (40, 50, 98)); K.box('stone', (q * 100, 78, 50), (26, 6, 2)); K.hall((q * 100, 78, 52), 11, 3.4, 1, 4.6, 3.6)
z = K.terrace((0, 6, 30), 60, 17, 4, 2, 1.2); K.hall((0, 6, z), 25, 9.5, 2, 7.5, 4.6); K.box('cliff', (0, 14, -60), (160, 62, 90)); K.stairs((0, 22, z), 12, 14, 20, 34); K.stairs((0, 34, 56), 12, 5, 4, 6)
for q in (-1, 1):
    K.hall((q * 45, 8, z), 11, 6, 2, 6, 3.8); z1 = K.terrace((q * 84, 8, 22), 13, 12, 4, 2, 1.1); K.hall((q * 84, 8, z1), 9, 8, 3, 6, 3.6, rise=.85); K.box('cliff', (q * 84, 12, -60), (40, 44, 82)); K.hall((q * 66, 14, z - 2), 9, 3.6, 1, 5, 3.6)
z = K.terrace((0, -48, 2), 44, 15, 4.5, 2, 1.2); K.box('wall2', (0, -48, z), (58, 17, 11)); K.hall((0, -48, z + 11), 24, 6.5, 2, 6, 4.2); K.box('cliff', (0, -40, -60), (128, 50, 62)); K.stairs((0, -28, z), 11, 16, 19, 34)
for q in (-1, 0, 1): K.box('dark', (q * 13, -56.6, z), (5.5, .6, 7.5))
for q in (-1, 1): K.box('wall2', (q * 38, -56, z - 4), (12, 26, 15)); K.hall((q * 38, -62, z + 11), 5, 5, 2, 5, 3.3, rise=.9); K.hall((q * 66, -40, 4), 15, 5, 1, 6, 4); K.box('cliff', (q * 66, -38, -60), (46, 30, 64))
K.stairs((0, -128, -34), 14, 62, 36, 60); K.box('cliff', (0, -90, -80), (40, 80, 40))
g = (1., .62, .22); M = dict(tile=mat('t', (.60, .33, .05), .32, .55), ridge=mat('r', (.70, .42, .08), .3, .6), wood=mat('w', (.20, .07, .03)), red=mat('c', (.34, .055, .025), .45), wall=mat('l', (.30, .07, .035)), wall2=mat('l2', (.42, .13, .06), .8), glow=mat('g', (.8, .5, .2), .5, 0, (1., .50, .13), 1.5), paint=mat('p', (.10, .20, .19), .5), bracket=mat('b', (.22, .20, .10), .5), stone=mat('s', (.72, .66, .58), .7), dark=mat('d', (.02, .01, .01)), gold=mat('go', (.9, .6, .15), .2, 1.), cliff=mat('cl', (.24, .19, .16), .9))
for k in list(M):
    if k in ('stone', 'cliff', 'wall2', 'tile'):
        t = M[k].node_tree; n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = .09 if k == 'cliff' else .5; n.inputs['Detail'].default_value = 8; b = t.nodes.new('ShaderNodeBump'); b.inputs['Distance'].default_value = 5 if k == 'cliff' else .15; b.inputs['Strength'].default_value = .8; co = t.nodes.new('ShaderNodeTexCoord'); t.links.new(co.outputs['Object'], n.inputs['Vector']); t.links.new(n.outputs[0], b.inputs['Height']); t.links.new(b.outputs[0], t.nodes['Principled BSDF'].inputs['Normal'])
K.make(M); sc = bpy.context.scene; bpy.data.objects['cliff'].visible_camera = False
s = bpy.data.lights.new('s', 'SUN'); s.energy = 8.; s.color = (1., .60, .28); s.angle = .01; o = bpy.data.objects.new('s', s); sc.collection.objects.link(o); o.rotation_euler = Vector((.86, .42, -.26)).to_track_quat('-Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.42, .40, .62, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .42
c = bpy.data.cameras.new('c'); c.lens = 135; o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); o.location = (-150, -1230, -40); o.rotation_euler = (Vector((0, 0, 47)) - o.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = o; c.clip_end = 5000
sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d, 'use', True) for d in pr.devices]; sc.cycles.device = 'GPU'; sc.cycles.samples = N; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5
sc.render.film_transparent = True; sc.render.resolution_x = W; sc.render.resolution_y = int(W * .56); sc.render.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = -.6; sc.render.filepath = out; bpy.ops.render.render(write_still=True)

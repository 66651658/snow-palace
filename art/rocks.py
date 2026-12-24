"""Scanned rocks (Poly Haven, CC0), thinned and packed. Blender -b --factory-startup --python art/rocks.py -- <gltf dir> <public/a> name:tris ..."""
import bpy, sys, gzip, numpy as np
src, out, *names = sys.argv[sys.argv.index('--') + 1:]
for a in names:
    n, t = a.split(':'); bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{src}/{n}/{n}.gltf'); obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']; bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); m = o.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t'); k = len(o.data.polygons)
    if k > int(t): m = o.modifiers.new('d', 'DECIMATE'); m.ratio = int(t) / k; bpy.ops.object.modifier_apply(modifier='d')
    me = o.data; L = len(me.loops); P = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); vi = np.zeros(L, 'i4'); me.loops.foreach_get('vertex_index', vi); uv = np.zeros(L * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); nn = np.zeros(L * 3, 'f4'); me.corner_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3)
    P = P[:, [0, 2, 1]] * [1, 1, -1]; nn = nn[:, [0, 2, 1]] * [1, 1, -1]; c = (P.min(0) + P.max(0)) / 2; s = float(np.abs(P - c).max()); P = (P - c) / s
    K = np.column_stack([np.round(P[vi] * 32767), np.round(nn * 100), np.round(uv * 8192)]).astype('i4'); q, inv = np.unique(K, axis=0, return_inverse=True); q = q.astype('f8'); N = len(q); assert N < 65536
    blob = np.array([N, L], '<u4').tobytes() + np.column_stack([q[:, :3], np.zeros(N)]).astype('<i2').tobytes() + np.column_stack([np.clip(q[:, 3:6] * 1.27, -127, 127), np.zeros(N)]).astype('i1').tobytes() + (q[:, 6:8] / 8192 * 65535 % 65536).astype('<u2').tobytes() + inv.ravel().astype('<u2').tobytes(); open(f'{out}/{n}.bin', 'wb').write(gzip.compress(blob, 9)); print('ROCK', n, k, '->', L // 3, 'verts', N, 'size', s, 'box', np.ptp(P * s, axis=0), 'uv', uv.min(0), uv.max(0))

"""Scanned stuff (Poly Haven, CC0) as a strip of layers: brightness, slope x, slope y. stuff.py <work dir> <public/a>"""
import sys, numpy as np
from PIL import Image
W, O = sys.argv[1:3]; S = 512; L = [('wood_peeling_paint_weathered', 1), ('rough_wood', 0), ('rough_block_wall', 0), ('rusty_metal_04', 0), ('worn_cracked_plaster', 0), ('monastery_stone_floor', 0)]; out = []
for n, turn in L:
    c = np.asarray(Image.open(f'{W}/stuff/{n}_diff.jpg').convert('RGB').resize((S, S), Image.LANCZOS)).astype('f4') @ np.array([.3, .5, .2]); m = np.asarray(Image.open(f'{W}/stuff/{n}_nor_gl.jpg').convert('RGB').resize((S, S), Image.LANCZOS)).astype('f4')
    c = np.clip((c - c.mean()) / (c.std() * 5) + .5, 0, 1) * 255; x, y = m[..., 0], m[..., 1]
    if turn: c = np.rot90(c); x, y = np.rot90(255 - y), np.rot90(x)
    out.append(np.dstack([c, x, y]))
Image.fromarray(np.vstack(out).astype('u1')).save(f'{O}/stuff.webp', quality=90, method=6)

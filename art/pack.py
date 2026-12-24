"""Pack baked land and skies for the web. pack.py <work dir> <public/a>"""
import sys, gzip, os, numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
W, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True); what = sys.argv[3:] or ['near', 'far', 'sky']
def land(n):
    h = np.fromfile(f'{W}/land/{n}_h.f32', '<f4').reshape(2048, 2048); lo, hi = float(h.min()), float(h.max())
    q = np.round((h - lo) / (hi - lo) * 65535).astype(np.int32); d = q.copy(); d[:, 1:] -= q[:, :-1]; d[1:, 0] = q[1:, 0] - q[:-1, 0]; d[1:, 1:] = (q[1:, 1:] - q[1:, :-1]) - (q[:-1, 1:] - q[:-1, :-1])
    d = d.astype(np.int16).astype(np.uint16); z = ((d << 1) ^ (np.where(d & 0x8000, 0xffff, 0)).astype(np.uint16)).astype(np.uint16); b = z.tobytes(); raw = np.frombuffer(b, np.uint8).reshape(-1, 2)
    open(f'{O}/{n}.bin', 'wb').write(gzip.compress(np.array([lo, hi], '<f4').tobytes() + raw[:, 0].tobytes() + raw[:, 1].tobytes(), 9))
    Image.fromarray(np.fromfile(f'{W}/land/{n}_m.rgb', np.uint8).reshape(2048, 2048, 3)).save(f'{O}/{n}.webp', quality=90, method=6)
def sky(src, out, w):
    from hdr import load
    a = load(src); H, Wd, _ = a.shape; l = a @ np.array([.2126, .7152, .0722]); y, x = np.unravel_index(l.argmax(), l.shape); a = np.roll(a, Wd // 2 - x, 1)[:H // 2 + H // 32]; a = a / np.median(l[:H // 2])
    a = a / (1 + a / 6); im = np.clip(a / 6, 0, 1) ** (1 / 2.2) * 255 + np.random.rand(*a.shape) - .5   # value = 6 * v / (1 - v), v = c ** 2.2
    Image.fromarray(np.clip(np.round(im), 0, 255).astype(np.uint8)).resize((w, int(w * a.shape[0] / a.shape[1])), Image.LANCZOS).save(f'{O}/{out}.webp', quality=92, method=6)
if 'near' in what: land('near')
if 'far' in what: land('far')
if 'sky' in what:
    sky(f'{W}/ph/sun4k.hdr', 'sky0', 4096); sky(f'{W}/ph/hdr/qwantani_dusk_2_puresky.hdr', 'sky1', 1024)
def pair(col, nor, out, size, q=None):   # brightness + slope of a scanned surface in one picture
    c = Image.open(col).convert('RGB').resize((size, size), Image.LANCZOS); n = np.asarray(Image.open(nor).convert('RGB').resize((size, size), Image.LANCZOS)); l = np.asarray(c).astype(np.float32) @ np.array([.3, .5, .2]); l = np.clip((l - l.mean()) / (l.std() * 5) + .5, 0, 1) * 255
    Image.fromarray(np.dstack([l.astype(np.uint8), n[..., 0], n[..., 1]])).save(f'{O}/{out}.webp', lossless=True, quality=100, method=6)
if 'mat' in what:
    M = f'{W}/mat'; pair(f'{M}/marble_cliff_03_diff.jpg', f'{M}/marble_cliff_03_nor_gl.jpg', 'rock', 1024); pair(f'{M}/rock_face_03_diff.jpg', f'{M}/rock_face_03_nor_gl.jpg', 'rock2', 512)
    pair(f'{M}/Snow010A/Snow010A_1K-JPG_Displacement.jpg', f'{M}/Snow010A/Snow010A_1K-JPG_NormalGL.jpg', 'snow', 512); pair(f'{M}/snow_02_diff.jpg', f'{M}/snow_02_nor_gl.jpg', 'snow2', 512)
if 'rocks' in what:
    for r in ('rock_face_01', 'rock_face_02', 'moon_rock_03'):
        d = f'{W}/ph/rock/{r}/textures/{r}'; s = 512 if r[0] == 'm' else 1024; pair(f'{d}_diff_1k.jpg', f'{d}_nor_gl_1k.jpg', r, s); Image.open(f'{O}/{r}.webp').save(f'{O}/{r}.webp', quality=90, method=6)
if 'mirage' in what:
    i = Image.open(f'{W}/n/mirage2k.png'); w, h = i.size; i.crop((0, int(h * .12), w, int(h * .96))).save(f'{O}/mirage.webp', quality=88, method=6)

# mirage.py colour.png cover.png : cuts what art/mirage.js drew to size, and packs it as public/a/mirage.webp
import sys
from pathlib import Path
from PIL import Image, ImageFilter
c = Image.open(sys.argv[1]).convert('RGB'); a = Image.open(sys.argv[2]).convert('L'); W, H = c.size; box = (int(W * .165), int(H * .155), int(W * .875), int(H * .80)); c = c.crop(box); a = a.crop(box)
# colour runs on a little past the edge, so that no dark line is left when it is made smaller
s = c.copy(); m = a.point(lambda v: 255 if v > 250 else 0)
for r in (3, 7, 15, 31): b = Image.composite(c, Image.new('RGB', c.size), m).filter(ImageFilter.GaussianBlur(r)); w = m.filter(ImageFilter.GaussianBlur(r)); px = Image.merge('RGB', [Image.eval(q, lambda v: v) for q in b.split()]); s = Image.composite(s, px, m)
s.putalpha(a); out = Path(__file__).parent.parent / 'public/a/mirage.webp'; s.save(out, quality=88, method=6, exact=True); print(s.size, out.stat().st_size)

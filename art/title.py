"""The four characters of the title, taken from Ma Shan Zheng (OFL 1.1) as outlines, one under the other. python art/title.py <font.woff2> <out.svg>"""
import sys, re; from fontTools.ttLib import TTFont; from fontTools.pens.svgPathPen import SVGPathPen; from fontTools.pens.transformPen import TransformPen; from fontTools.pens.boundsPen import BoundsPen
f = TTFont(sys.argv[1]); gs, cm = f.getGlyphSet(), f.getBestCmap(); out, y, W = [], 0, 1000
for c in '云顶天宫':
    g = gs[cm[ord(c)]]; b = BoundsPen(gs); g.draw(b); x0, y0, x1, y1 = b.bounds; k = 860 / max(x1 - x0, y1 - y0); k = min(k, 1.15); p = SVGPathPen(gs, lambda v: str(round(v))); g.draw(TransformPen(p, (k, 0, 0, -k, 500 - k * (x0 + x1) / 2, y + 450 + k * (y0 + y1) / 2))); out.append(f'<path d="{p.getCommands()}"/>'); y += 940
open(sys.argv[2], 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {y - 40}" fill="currentColor">{"".join(out)}</svg>'); print(y, len(open(sys.argv[2]).read()))

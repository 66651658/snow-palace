// 从两份完整字体里挑出游戏用到的字，写进 public/font。改了文案以后跑一次：npm run font
// 完整字体放在 .cache/fonts（不进仓库）：
//   wenkai.ttf  霞鹜文楷  https://github.com/lxgw/LxgwWenKai
//   mashan.ttf  马善政毛笔楷书  https://github.com/googlefonts/mashanzheng
import { copyFileSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import subset from 'subset-font';

const root = new URL('..', import.meta.url).pathname, src = join(root, '.cache/fonts'), out = join(root, 'public/font');
const files = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.(ts|css|html)$/.test(f) ? [p] : []; });
let text = ''; for (let i = 32; i < 127; i++) text += String.fromCharCode(i);
for (const f of [...files(join(root, 'src')), join(root, 'index.html')]) text += readFileSync(f, 'utf8');
const all = [...new Set(text)].filter((c) => c >= ' ').join('');
mkdirSync(out, { recursive: true });
for (const n of ['wenkai', 'mashan']) {
  const b = await subset(readFileSync(join(src, n + '.ttf')), all, { targetFormat: 'woff2' });
  writeFileSync(join(out, n + '.woff2'), b); copyFileSync(join(src, `OFL-${n}.txt`), join(out, `OFL-${n}.txt`));
  console.log(n, all.length, '字', Math.round(b.length / 1024) + ' KB');
}

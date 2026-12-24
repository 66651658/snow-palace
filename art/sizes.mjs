// Lists what has to be loaded and how big it is: node art/sizes.mjs
import { readdirSync, statSync, writeFileSync } from 'node:fs';
const d = new URL('../public/a/', import.meta.url).pathname, o = {}; for (const f of readdirSync(d).sort()) if (!f.startsWith('.') && f !== 'title.webp') o[f] = statSync(d + f).size;
writeFileSync(new URL('../src/sizes.json', import.meta.url), JSON.stringify(o, null, 1) + '\n'); console.log(Object.values(o).reduce((a, b) => a + b, 0) / 1e6, 'MB');

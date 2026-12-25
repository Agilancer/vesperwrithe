import { PAL } from '../tools/art/foes/redo/_kit.mjs';
const h = (n) => '#' + [n & 255, (n >> 8) & 255, (n >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
for (const q of process.argv.slice(2)) { const [g, r] = q.split('.'); const G = PAL[g]; for (const k of r ? [r] : Object.keys(G)) console.log(g + '.' + k, (G[k].map ? G[k].map(h) : [h(G[k])]).join(' ')); }

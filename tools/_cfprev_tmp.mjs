import { bakeWoods } from './art/woods.mjs';
import { Img } from './art/px.mjs';
const t = bakeWoods(), b = t.woods.atlas.build(), names = process.argv.slice(3);
let W = 8, H = 0; for (const n of names) { const f = b.frames[n]; W += f.w + 8; H = Math.max(H, f.h); }
const o = new Img(W, H + 16); o.rect(0, 0, W, H + 16, 0xff5a2c28 >>> 0); let x = 8;
for (const n of names) { const f = b.frames[n]; for (let j = 0; j < f.h; j++) for (let i = 0; i < f.w; i++) { const c = b.img.get(f.x + i, f.y + j); if (c >>> 24) o.px(x + i, 8 + j, c); } x += f.w + 8; }
o.save(process.argv[2], 4);

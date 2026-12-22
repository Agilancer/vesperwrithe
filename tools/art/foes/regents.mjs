// The Twin Regent (atlas foe_regents), painted in panoply/great.mjs on the skeleton Lord Straker was remade with, and the
// shock his leap sends along the floor.
import { Atlas } from '../px.mjs';
import { ENV } from '../palette.mjs';
import { bakeFamily, keepTones, frames } from './_garrison.mjs';
import { kinds as PANOPLY } from './panoply/index.mjs';

// the floor breaking where the blades bite and running on both ways: a ridge of flags thrown up and falling back
const quake = frames(6, (L, c, i) => { const h = [3, 7, 10, 8, 5, 2][i]; for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); if (y <= 0) continue; for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ENV.stone[6] : j > y - 4 ? ENV.stone[5] : ENV.stone[3]); } for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ENV.stone[6]); } }, 32, { oy: 28 });
export function bake() {
  return keepTones(bakeFamily('rg',{ twinregent: PANOPLY.twinregent() },new Atlas(1024),{ shots:{ quake } }));
}

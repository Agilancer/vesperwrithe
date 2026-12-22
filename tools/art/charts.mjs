// The surveyor's charts (src/charts.js; the lazy pack `charts`, baked by tools/art/packs/charts.mjs):
//   stand_0   Ansgar Pike's easel with a finished sheet pinned to its board   stand_1  the same with the sheet taken
//             (origin: the middle of its foot; a man's chest high, its three legs on the floor)
//   icon      a chart half unrolled, its wax seal hanging: 24 x 24, all that matters in the middle 18
// Preview: node tools/art/charts.mjs <out.png>
import { Town, M, Img, E, ST, still } from './town_light.mjs';
import { INK } from './palette.mjs';
const rgb = (h) => (0xff000000 | (parseInt(h.slice(5, 7), 16) << 16) | (parseInt(h.slice(3, 5), 16) << 8) | parseInt(h.slice(1, 3), 16)) >>> 0;   // (blood, as the sealing wax)
const { max } = Math, WD = E.wood, BZ = E.bronze, PA = M.cream.R, BL = ['#5e0818', '#981020', '#d42a2a'].map(rgb), W = 46, H = 58;
const line = (I) => { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) if (!(I.get(x, y) >>> 24) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && Y >= 0 && X < I.w && Y < I.h && I.get(X, Y) >>> 24; })) O.px(x, y, INK); return O; };
// the plan on the sheet: rooms and ways in brown ink, one of them washed, and under it a line or two in his hand
const PLAN = ['..xxxxxx........xxxxx', '..x....x........x...x', '..x....xxxxxxxxxx...x', '..x....x........x...x', '..xxxxxx...xxx..xx.xx', '.....x.....x.x...x.x.', '.....x.....x.xxxxx.x.', 'xxxxxxxxx..x.......x.', 'x.......xxxx.xxxxxxx.', 'x.......x..x.x.......', 'xxxxxxxxx..xxx.......'];
export function stand(taken) {
  const cx = W / 2, y0 = H - 1, P = { W, H, FLY: H, back: new Img(W, H), lamps: [], moon: 1 }, K = new Town(P, 0, 0, W, H);
  // the back leg, then the two before it, a stretcher between them and the ledge the board stands on
  K.timber(cx + 1, 9, cx + 5, y0, 3, M.oakD, { z: 0 }); K.timber(cx, 1, cx, 12, 4, M.oak, { z: 7, wob: 0 });   // (and the mast, that stands up past the board)
  K.timber(cx - 3, 6, cx - 15, y0, 3.6, M.oak, { z: 4 }); K.timber(cx + 3, 6, cx + 15, y0, 3.6, M.oak, { z: 4, t: 0.3 }); K.timber(cx - 12, 46, cx + 12, 46, 2.6, M.oak, { z: 3 });
  K.slab([[cx - 3, 5], [cx + 3, 5], [cx + 3, 8], [cx - 3, 8]], M.bronze, { z: 10, bev: 1.2, h: 1.6 });   // the clamp that holds it
  // the board: three planks and a cleat across each end
  for (let i = 0; i < 3; i++) K.slab([[cx - 17, 9 + i * 8.4], [cx + 17, 9 + i * 8.4], [cx + 17, 17 + i * 8.4], [cx - 17, 17 + i * 8.4]], M.plank, { z: 9, bev: 0.9, h: 1.4, t: (i - 1) * 0.3 }); for (const s of [-1, 1]) K.slab([[cx + s * 15, 8], [cx + s * 18, 8], [cx + s * 18, 35], [cx + s * 15, 35]], M.oak, { z: 11, bev: 1, h: 1.4, t: s * 0.25 });
  K.timber(cx - 18, 35.5, cx + 18, 35.5, 3.6, M.oak, { z: 12 });
  if (!taken) { K.slab([[cx - 14, 10], [cx + 14, 9.4], [cx + 14.4, 33], [cx + 9, 33.6], [cx - 14, 33.4]], still(M.cream), { z: 12, bev: 1.6, h: 1.1, t: 2.1 }); K.slab([[cx + 8, 33.6], [cx + 14.4, 28], [cx + 13, 33]], still(M.cream), { z: 14, bev: 1.4, h: 1.8, t: 2 }); }
  // his spare sheets, rolled, stood in a boot of leather against the leg
  for (const [x, y, w] of [[cx - 13, 38, 3], [cx - 10, 40, 3], [cx - 15.6, 41, 2.6]]) K.timber(x, y, x + 0.6, 53, w, still(M.cream), { z: 15, wob: 0, t: x === cx - 10 ? 0.4 : 0 }); K.slab([[cx - 18, 46], [cx - 7, 46], [cx - 8, y0], [cx - 17, y0]], M.oakD, { z: 18, bev: 2.6, h: 3.2, t: 0.6 });
  K.after.push((I) => {
    if (!taken) PLAN.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; I.px(cx - 10 + i, 14 + j, c === 'r' ? BL[2] : WD[2]); })); if (!taken) { for (let y = 15; y < 18; y++) for (let x = cx - 7; x < cx - 3; x++) I.px(x, y, PA[max(0, PA.length - 3)]); for (let x = cx - 5; x < cx + 3; x++) I.px(x, 28, WD[3]); for (let x = cx - 5; x < cx + 1; x++) if (x % 4) I.px(x, 30, WD[3]); }
    for (const [x, y] of taken ? [[cx - 12, 11], [cx + 12, 11]] : [[cx - 12, 11], [cx + 12, 11]]) { I.px(x, y, BZ[6]); I.px(x - 1, y, BZ[4]); I.px(x, y + 1, BZ[2]); I.px(x - 1, y + 1, BZ[1]); }
    if (taken) for (const [x, y, w] of [[cx - 13, 12, 5], [cx - 12, 13, 3], [cx + 10, 12, 4], [cx + 11, 13, 2]]) for (let i = 0; i < w; i++) I.px(x + i, y, PA[i > w / 2 ? 4 : 3]);   // (what the pins kept of it)
    // his dividers, left on the ledge, and the pot of ink
    for (let i = 0; i < 7; i++) { I.px(cx + 6 - (i >> 1), 28 + i, BZ[i < 2 ? 6 : 4]); I.px(cx + 7 + (i >> 1), 28 + i, BZ[i < 2 ? 6 : 5]); } ['....w', '...wW', '...w.', '..w..', '.nn..', 'aNnb.', 'aNbb.', '.ab..'].forEach((r, j) => [...r].forEach((c, i) => { const C = { w: PA[PA.length - 1], W: PA[PA.length - 3], n: ST[2], N: ST[6], a: ST[3], b: ST[4] }; if (C[c]) I.px(cx + 12 + i, 26 + j, C[c]); }));
    // and on the finished sheet the seal, on its ribbon
    if (!taken) ['.r.r.', 'r...r', '.RRr.', '.Rrb.', '.rbb.'].forEach((r, j) => [...r].forEach((c, i) => { const C = { r: BL[1], R: BL[2], b: BL[0] }; if (C[c]) I.px(cx - 11 + i, 26 + j, C[c]); })); });
  K.put(); return line(P.back); }
export function icon() {
  const I = new Img(24, 24), G = ['....pppppppppp....', '...pPPPPPPPPPPPp..', '...ppddddddddpPp..', '....LxxxxLLLLLp...', '....LxLLxLxxxLp...', '....LxLLxxxLxLp...', '....LxxxxLLLxLp...', '....LLLxLLxxxLp...', '....LLLxxxxLLLp...', '....LLLLLLLrLLp...', '....LLLLLLrrrLp...', '...pppppppppprp...', '..pPPPPPPPPPPrrp..', '..pppddddddddbrpp.', '............brrb..', '.............bb...'], C = { p: PA[2], P: PA[PA.length - 1], d: PA[1], L: PA[PA.length - 2], x: WD[2], r: BL[2], b: BL[1] };
  G.forEach((r, j) => [...r].forEach((c, i) => { if (C[c]) I.px(3 + i, 4 + j, C[c]); })); return line(I); }
export function chartFrames() { return [{ name: 'stand_0', img: stand(false), ox: W / 2, oy: H - 1 }, { name: 'stand_1', img: stand(true), ox: W / 2, oy: H - 1 }, { name: 'icon', img: icon(), ox: 0, oy: 0 }]; }
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { const S = new Img(150, 80); S.rect(0, 0, 150, 80, E.stone[2]); S.rect(0, 70, 150, 10, E.stone[1]); const f = chartFrames(); S.blit(f[0].img, 30 - f[0].ox, 70 - f[0].oy); S.blit(f[1].img, 80 - f[1].ox, 70 - f[1].oy); S.blit(f[2].img, 116, 40); S.save(process.argv[2] || 'charts.png', 6); }


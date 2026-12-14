// Rookeries parallax, part E: the twelve silhouettes (a wrapping mask in up to three depths, far lighter, a moon rim on tops and right edges, clear air elsewhere; a few dim lights after).
//  par_sil_skyline     the far skyline of leaning tenement tops with crowds of chimney pots                     - the district from far
//  par_sil_shacks      a rooftop shack city on the ridge: tin sheds, stove pipes, lashed poles, plank walks     - lodgers on the roofs
//  par_sil_ropebridges rope bridges slung between roof posts, hangers and decks                                   - the rooftop ways
//  par_sil_washing     washing lines across the lane from post to post, flat sheets and shirts                    - laundry against the sky
//  par_sil_lofts       a pigeon-loft tower and dovecote roofs, small grey pigeons on the ledges only              - the birds' houses
//  par_sil_cisterns    water tanks and cisterns on braced stilts with ladders and pipes                           - the roofs' water
//  par_sil_walkways    plank walkways with rail posts joining roofs at two heights, ladders                       - the plank ways
//  par_sil_scaffold    lashed-pole scaffold, planks and ladders against a half-built front                        - the patching of the slum
//  par_sil_privies     stilted privies and gantries over a drop, a hoist beam and its basket                      - the edge of the roofs
//  par_sil_ruin        a broken tenement: rafters and lath against the sky through the missing roof               - what fell
//  par_sil_ropetangle  hoists, pulleys, ropes and hung baskets between roofs                                      - the lifting of loads
//  par_sil_treetops    a bare tree crown behind the roofs (no birds in it)                                        - the one old tree
import { silStrip, Sil, slit, K, Dp, St, Sh, Wd, Ir, Gm, Rg, at, hash, W, pn, fb, Bk, Rp } from './_parallax_kit.mjs';

const pots = (S, cx, y, n, v = 1) => { for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * 7; S.rect(x - 2.5, y - 9 - (i % 2) * 3, x + 3, y, v); S.rect(x - 3.5, y - 10 - (i % 2) * 3, x + 4, y - 8 - (i % 2) * 3, v); } };
const stack = (S, cx, y, w, h, n, v = 1) => { S.rect(cx - w / 2, y - h, cx + w / 2, y, v); S.rect(cx - w / 2 - 1, y - h - 2, cx + w / 2 + 1, y - h, v); pots(S, cx, y - h - 2, n, v); };
// a house mass with a flat, shed or gable top; windows are cut as value 3 (darker) panes
const blk = (S, x0, w, top, yb, roof, rise, v, o = {}) => { S.house(x0, x0 + w, yb, top, roof, rise, v); for (let i = 0; i < (o.win ?? 0); i++) S.rect(x0 + 8 + i * 22, top + 12, x0 + 18 + i * 22, top + 26, v === 2 ? 1 : 3); };
// a lit pane or a dark window ATTACHED to a wall: find the top of the mass at x and set it 12 below, only if the wall is there
const topAt = (S, x) => { for (let y = 0; y < S.h; y++) if (S.get(x, y)) return y; return -1; };
const lights = (S, list) => { for (const [x, , w, h] of list) { const t = topAt(S, x); if (t < 0) continue; const y = t + 12, ww = w ?? 4, hh = h ?? 6; if (S.get(x, y) && S.get(x + ww, y + hh) && S.get(x, y + hh) && S.get(x + ww, y)) slit(S, x, y, ww, hh); } };
const win3 = (S, x, w = 6, h = 9) => { const t = topAt(S, x); if (t < 0) return; const y = t + 12; if (S.get(x, y) && S.get(x + w, y + h)) S.rect(x, y, x + w, y + h, 3); };
// a wharf crane: mast, jib on a stay, hoist line and hook block
const crane = (S, x, yb, h, dir = 1) => { S.seg(x, yb - h, x, yb, 4, 1); S.seg(x - 5 * dir, yb - h + 8, x + 44 * dir, yb - h - 12, 2, 1); S.seg(x, yb - h - 4, x + 44 * dir, yb - h - 12, 1, 1); S.seg(x - 1, yb - h + 2, x + 30 * dir, yb - h - 8, 1, 1); S.seg(x + 40 * dir, yb - h - 10, x + 40 * dir, yb - h + 26, 1, 1); S.rect(x + 37 * dir - 2, yb - h + 26, x + 37 * dir + 5, yb - h + 33, 1); };

export const silSkyline = silStrip(176, (S, T, H) => { const yb = H;
  let x = -10, k = 0; while (x < W - 10) { const w = 30 + Math.floor(hash(k, 1, 2) * 50), top = yb - (70 + Math.floor(hash(k, 2, 2) * 50)), r = ['flat', 'shed', 'gable', 'shedR', 'eave'][k % 5]; blk(S, x, w, top, yb, r, 8 + k % 4 * 3, 2); if (k % 2 === 0) stack(S, x + 8 + (k % 3) * 6, top, 10, 8 + k % 3 * 6, 2 + k % 4, 2); x += w - 2 - (k % 3); k++; }
  x = 0; k = 0; while (x < W) { const w = 40 + Math.floor(hash(k, 3, 3) * 60), top = yb - (30 + Math.floor(hash(k, 4, 3) * 50)), r = ['flat', 'gable', 'shed', 'eave'][k % 4]; blk(S, x, w, top, yb, r, 10 + (k % 3) * 4, 1); if (k % 3 !== 1) stack(S, x + w - 12 - (k % 2) * 8, top, 12, 10 + (k % 4) * 5, 3 + (k % 4), 1); x += w; k++; }
  for (const x of [44, 100, 150, 208, 260, 310, 350, 410, 470]) win3(S, x); crane(S, 120, yb - 56, 40, 1); crane(S, 400, yb - 50, 44, -1); lights(S, [[48, 0], [214, 0], [356, 0], [474, 0]]); });

export const silShacks = silStrip(176, (S, T, H) => { const yb = H;
  for (let x = 0; x < W; x += 6) S.rect(x, yb - 40 - Math.round(pn(x, 64, 3) * 18), x + 6, yb, 2); // the ridge of roofs under the shacks
  let x = 6, k = 0; while (x < W - 30) { const w = 36 + (k * 13) % 34, h = 30 + (k * 7) % 26, base = yb - 44 - Math.round(pn(x, 64, 3) * 18) + 3;
    S.rect(x, base - h, x + w, base, 1); const rk = k % 3; if (rk === 0) S.poly([[x - 4, base - h], [x + w + 4, base - h - 6], [x + w + 4, base - h - 2], [x - 4, base - h + 2]], 1); else if (rk === 1) S.rect(x - 3, base - h - 3, x + w + 3, base - h, 1); else S.poly([[x, base - h], [x + w / 2, base - h - 12], [x + w, base - h]], 1);
    if (k % 2 === 0) S.rect(x + w - 10, base - h - 18, x + w - 6, base - h, 1); S.rect(x + 8, base - 24, x + 16, base, 3); if (k % 3 === 1) S.rect(x + w - 16, base - 22, x + w - 8, base - 12, 3);
    if (k % 2 === 1) { S.seg(x - 8, base, x - 8, base - h - 16, 2, 1); S.seg(x - 12, base - h - 16, x - 4, base - h - 16, 2, 1); } x += w + 8 + (k * 5) % 14; k++; }
  for (let xx = 0; xx < W; xx += 96) { S.rect(xx + 40, yb - 52 - Math.round(pn(xx + 40, 64, 3) * 18), xx + 78, yb - 50 - Math.round(pn(xx + 40, 64, 3) * 18), 1); }
  lights(S, [[44, 0], [168, 0], [300, 0], [420, 0]]); for (let x = 20; x < W; x += 110) stack(S, x, yb - 48 - Math.round(pn(x, 64, 3) * 18) + 2, 10, 16 + (x % 3) * 6, 2 + (x % 3), 2); });

export const silRopebridges = silStrip(192, (S, T, H) => { const yb = H;
  for (const [x0, w, h, r] of [[0, 56, 96, 'flat'], [86, 50, 120, 'shed'], [170, 66, 100, 'flat'], [262, 48, 130, 'gable'], [344, 64, 92, 'shedR'], [440, 72, 112, 'flat']]) blk(S, x0, w, yb - h, yb, r, 10, 1, { win: 2 });
  const bridge = (xa, ya, xb, yb2, sag) => { S.cat(xa, ya, xb, yb2, sag, 2, 3); S.cat(xa, ya - 26, xb, yb2 - 26, sag * 0.7, 1, 3); for (let i = 1; i < 12; i++) { const t = i / 12, x = xa + (xb - xa) * t, yd = ya + (yb2 - ya) * t + 4 * sag * t * (1 - t), yr = ya - 26 + (yb2 - ya) * t + 4 * sag * 0.7 * t * (1 - t); S.seg(x, yd, x, yr, 1, 3); } S.seg(xa, ya - 40, xa, ya + 6, 3, 3); S.seg(xb, yb2 - 40, xb, yb2 + 6, 3, 3); };
  bridge(56, yb - 96, 86, yb - 100, 2); bridge(136, yb - 112, 170, yb - 96, 4); bridge(236, yb - 94, 262, yb - 112, 3); bridge(310, yb - 120, 344, yb - 90, 5); bridge(408, yb - 88, 440, yb - 106, 3); bridge(500, yb - 100, 552, yb - 96, 4);
  lights(S, [[24, 0], [100, 0], [190, 0], [284, 0], [372, 0]]); stack(S, 24, yb - 96, 12, 18, 3, 1); stack(S, 202, yb - 100, 12, 14, 2, 1); crane(S, 470, yb - 112, 50, -1); });

export const silWashing = silStrip(176, (S, T, H) => { const yb = H;
  for (const [x0, w, h, r] of [[0, 70, 60, 'flat'], [74, 60, 86, 'shed'], [150, 92, 64, 'gable'], [258, 54, 92, 'flat'], [330, 70, 70, 'shedR'], [420, 92, 80, 'eave']]) blk(S, x0, w, yb - h, yb, r, 12, 2);
  const posts = [[8, 140], [122, 150], [240, 138], [352, 148], [476, 144]];
  for (const [x, h] of posts) { S.seg(x, yb - h, x, yb, 3, 3); S.seg(x - 5, yb - h + 8, x + 5, yb - h + 8, 2, 3); }
  for (let i = 0; i < posts.length; i++) { const [xa, ha] = posts[i], [xb, hb] = posts[(i + 1) % posts.length], xb2 = xb + (i === posts.length - 1 ? W : 0), ya = yb - ha + 8, y2 = yb - hb + 8; S.cat(xa, ya, xb2, y2, 6, 1, 3);
    for (let x = xa + 8; x < xb2 - 14; x += 14 + (x % 5)) { const t = (x - xa) / (xb2 - xa), yy = Math.round(ya + (y2 - ya) * t + 4 * 6 * t * (1 - t)) + 1, kind = (x + i) % 4; if (kind === 0) S.rect(x, yy, x + 11, yy + 28, 1); else if (kind === 1) S.rect(x, yy, x + 9, yy + 20, 1); else if (kind === 2) { S.rect(x, yy, x + 12, yy + 18, 1); S.rect(x - 4, yy, x + 16, yy + 7, 1); } else S.rect(x, yy, x + 8, yy + 12, 1); } } });

const bird = (S, x, y, d = 1) => S.lights.push((T) => K.pigeon(T, x, y, d));
export const silLofts = silStrip(224, (S, T, H) => { const yb = H;
  for (let x = 0; x < W; x += 4) S.rect(x, yb - 36 - Math.round(pn(x, 64, 7) * 14), x + 4, yb, 2);
  // the tower: a square loft stage on a stout base, a pitched cap; rows of holes cut through
  const tower = (x0, w, h, hole) => { S.rect(x0, yb - h, x0 + w, yb, 1); S.poly([[x0 - 6, yb - h], [x0 + w / 2, yb - h - 26], [x0 + w + 6, yb - h]], 1); for (let r = 0; r < 4; r++) for (let c = 0; c < Math.floor((w - 8) / 10); c++) S.rect(x0 + 6 + c * 10, yb - h + 18 + r * 16, x0 + 12 + c * 10, yb - h + 24 + r * 16, 0); for (let r = 0; r < 4; r++) S.rect(x0 - 3, yb - h + 26 + r * 16, x0 + w + 3, yb - h + 28 + r * 16, 1); };
  tower(40, 70, 150, 1); tower(330, 56, 120, 1); // landing ledges stick out under each row of holes
  for (const [x0, w, y] of [[40, 70, yb - 150 + 28], [40, 70, yb - 150 + 44], [330, 56, yb - 120 + 28]]) for (let i = 0; i < 3; i++) bird(S, x0 - 2 + i * 22 + 4, y, i % 2 ? -1 : 1);
  for (const [x0, w, h] of [[130, 60, 78], [214, 74, 96], [400, 80, 84], [468, 40, 70]]) { S.rect(x0, yb - h, x0 + w, yb, 1); S.rect(x0 - 3, yb - h - 3, x0 + w + 3, yb - h, 1); for (let c = 0; c < Math.floor(w / 12); c++) S.rect(x0 + 6 + c * 12, yb - h + 8, x0 + 10 + c * 12, yb - h + 13, 0); }
  stack(S, 156, yb - 78, 12, 18, 3, 1); stack(S, 440, yb - 84, 12, 14, 2, 1); crane(S, 20, yb - 36, 60, 1); lights(S, [[150, 0], [226, 0], [410, 0]]); });

export const silCisterns = silStrip(208, (S, T, H) => { const yb = H;
  for (const [x0, w, h, r] of [[0, 64, 72, 'flat'], [70, 54, 96, 'shed'], [150, 72, 80, 'flat'], [236, 56, 104, 'gable'], [300, 62, 70, 'flat'], [370, 70, 92, 'shedR'], [450, 62, 76, 'flat']]) blk(S, x0, w, yb - h, yb, r, 8, 2);
  const tank = (cx, top, w, h, lg) => { for (const dx of [-w / 2 + 3, w / 2 - 3]) S.seg(cx + dx, top + h, cx + dx, top + h + lg, 3, 1); S.seg(cx - w / 2 + 3, top + h + lg - 4, cx + w / 2 - 3, top + h + 6, 2, 1); S.seg(cx + w / 2 - 3, top + h + lg - 4, cx - w / 2 + 3, top + h + 6, 2, 1); S.rect(cx - w / 2, top, cx + w / 2, top + h, 1); S.rect(cx - w / 2 - 1, top - 3, cx + w / 2 + 1, top, 1); for (const q of [0.25, 0.7]) S.rect(cx - w / 2 - 1, top + h * q, cx + w / 2 + 1, top + h * q + 2, 3); S.seg(cx + w / 2 + 1, top + h - 4, cx + w / 2 + 14, top + h + 14, 2, 1); S.seg(cx + w / 2 + 14, top + h + 14, cx + w / 2 + 14, top + h + lg, 2, 1); S.seg(cx - w / 2 - 4, top + h + lg, cx - w / 2 - 4, top - 4, 1, 3); for (let y = top + 6; y < top + h + lg - 4; y += 8) S.rect(cx - w / 2 - 6, y, cx - w / 2 - 1, y + 1, 3); };
  tank(100, yb - 96 - 78 - 40, 64, 44, 44); tank(268, yb - 104 - 70, 52, 38, 36); tank(404, yb - 92 - 80 - 8, 72, 50, 40); tank(32, yb - 72 - 52 - 20, 36, 28, 26); stack(S, 180, yb - 80, 12, 30, 3, 2); stack(S, 330, yb - 70, 12, 22, 2, 2); lights(S, [[30, 0], [160, 0], [250, 0], [320, 0], [470, 0]]); });

export const silWalkways = silStrip(176, (S, T, H) => { const yb = H;
  for (const [x0, w, h, r] of [[0, 70, 70, 'flat'], [70, 58, 104, 'flat'], [150, 76, 74, 'shed'], [226, 60, 108, 'flat'], [310, 74, 80, 'gable'], [394, 56, 100, 'flat'], [450, 62, 76, 'shedR']]) blk(S, x0, w, yb - h, yb, r, 9, 2, { win: 2 });
  const walk = (xa, xb, y, v = 1) => { S.rect(xa, y, xb, y + 5, v); for (let x = xa + 4; x < xb; x += 26) { S.seg(x, y - 30, x, y, 3, v); } S.rect(xa, y - 30, xb, y - 28, v); S.rect(xa, y - 14, xb, y - 13, v); for (let x = xa + 8; x < xb - 6; x += 26) S.seg(x, y + 5, x + 8, y + 14, 2, v); };
  walk(60, 160, yb - 106); walk(222, 320, yb - 110); walk(380, 460, yb - 100); walk(120, 232, yb - 76, 3); walk(310, 400, yb - 82, 3); walk(468, 522, yb - 78, 3);
  for (const [x, y] of [[148, yb - 106], [300, yb - 110], [440, yb - 100]]) { S.seg(x, y, x + 3, y + 30, 3, 3); for (let i = 0; i < 4; i++) S.rect(x - 2, y + 6 + i * 8, x + 6, y + 7 + i * 8, 3); }
  lights(S, [[20, 0], [100, 0], [176, 0], [340, 0], [420, 0]]); stack(S, 36, yb - 70, 12, 22, 3, 2); stack(S, 340, yb - 80, 12, 18, 4, 2); });

export const silScaffold = silStrip(224, (S, T, H) => { const yb = H;
  for (let x = 0; x < W; x++) { S.rect(x, yb - 40 - Math.round(pn(x, 32, 9) * 10), x + 1, yb, 2); }
  const frame = (x0, w, h, lv) => { const bays = Math.round(w / 40), bw = w / bays; for (let i = 0; i <= bays; i++) S.seg(x0 + i * bw, yb - h, x0 + i * bw, yb, 3, 3); for (let l = 0; l * 56 < h; l++) { const y = yb - 24 - l * 56; S.rect(x0 - 6, y, x0 + w + 6, y + 4, 3); S.rect(x0 - 6, y - 30, x0 + w + 6, y - 28, 3); for (let i = 0; i < bays; i++) if ((i + l) % 2 === 0) S.seg(x0 + i * bw, y, x0 + (i + 1) * bw, y - 52, 2, 3); } };
  frame(18, 160, 168, 1); frame(250, 120, 132, 1); frame(414, 84, 150, 1);
  S.rect(18, yb - 138, 178, yb - 24, 1); S.rect(250, yb - 100, 370, yb - 24, 1); S.rect(414, yb - 120, 498, yb - 24, 1);
  for (const [x, y0, y1] of [[204, yb, yb - 144], [376, yb, yb - 108], [500, yb, yb - 120]]) { S.seg(x, y0, x, y1, 3, 3); S.seg(x + 12, y0, x + 12, y1, 3, 3); for (let y = y0 - 8; y > y1; y -= 10) S.rect(x, y, x + 14, y + 2, 3); }
  for (const x of [40, 280, 440]) stack(S, x, yb - 24, 12, 20, 3, 2); lights(S, [[60, 0], [300, 0]]); });

export const silPrivies = silStrip(208, (S, T, H) => { const yb = H;
  // the roofs end at a drop: masses at the left of each run, stilted cabins and gantries over the edge, a hoist beam out of a wall with a rope and basket
  const run = (x0, w, h) => { S.rect(x0, yb - h, x0 + w, yb, 2); S.rect(x0 - 3, yb - h - 3, x0 + w + 3, yb - h, 2); };
  run(-24, 114, 120); run(170, 80, 130); run(330, 100, 112); for (const [x, h] of [[24, 10], [208, 16], [372, 12]]) stack(S, x, yb - 120 - (x === 208 ? 10 : x === 372 ? -8 : 0), 12, h, 3, 2);
  const cabin = (x, y, w, h) => { S.rect(x, y - h, x + w, y, 1); S.poly([[x - 3, y - h], [x + w + 3, y - h - 5], [x + w + 3, y - h - 2], [x - 3, y - h + 2]], 1); S.rect(x + 6, y - h + 10, x + 14, y - 2, 3); for (const dx of [2, w - 4]) S.seg(x + dx, y, x + dx, y + 54, 3, 1); S.seg(x + 2, y + 20, x + w - 2, y + 48, 2, 1); S.seg(x + w - 2, y + 20, x + 2, y + 48, 2, 1); S.rect(x - 4, y, x + w + 4, y + 3, 1); };
  cabin(90, yb - 150, 34, 38); cabin(250, yb - 148, 40, 40); cabin(430, yb - 140, 36, 38);
  S.rect(130, yb - 150 + 6, 170, yb - 150 + 9, 1); S.seg(140, yb - 150, 140, yb - 150 + 6, 3, 1); S.seg(168, yb - 150 + 8, 168, yb - 100, 1, 1); S.rect(160, yb - 100, 176, yb - 88, 1);
  S.rect(250 + 40, yb - 130, 330, yb - 127, 1); S.seg(322, yb - 128, 322, yb - 96, 1, 1); S.rect(314, yb - 96, 330, yb - 84, 1);
  S.rect(100, yb - 112, 104, yb - 40, 1); S.rect(396, yb - 112, 400, yb - 44, 1); lights(S, [[30, 0], [190, 0], [350, 0]]); });

export const silRuin = silStrip(192, (S, T, H) => { const yb = H;
  for (let x = 0; x < W; x += 4) S.rect(x, yb - 30 - Math.round(pn(x, 48, 5) * 12), x + 4, yb, 2);
  // a half-fallen tenement: a standing end wall with its stair of broken storeys, rafters (thin diagonal runs) and lath fans against the sky, a leaning chimney stack
  S.rect(120, yb - 150, 148, yb, 1); S.rect(148, yb - 110, 170, yb, 1); S.rect(170, yb - 70, 200, yb, 1); S.rect(200, yb - 40, 220, yb, 1);
  for (let i = 0; i < 6; i++) S.seg(120 + i * 3, yb - 150, 190 - i * 2, yb - 100 - i * 4, 2, 3); for (let i = 0; i < 4; i++) S.seg(148 + i * 3, yb - 110, 210, yb - 80 + i * 2, 1, 3);
  for (let i = 0; i < 9; i++) S.seg(150 + i * 6, yb - 112, 154 + i * 6, yb - 124 - (i % 3) * 5, 1, 1);
  S.rect(124, yb - 128, 134, yb - 102, 3); S.rect(124, yb - 84, 134, yb - 56, 3); S.rect(152, yb - 80, 162, yb - 56, 3);
  S.rect(300, yb - 120, 322, yb, 1); S.rect(322, yb - 90, 350, yb, 1); S.rect(350, yb - 60, 380, yb, 1); S.seg(300, yb - 120, 330, yb - 150, 2, 1); S.seg(300, yb - 120, 355, yb - 134, 2, 1); S.seg(322, yb - 90, 380, yb - 112, 2, 1); S.seg(322, yb - 118, 322, yb - 90, 2, 1);
  S.rect(430, yb - 100, 446, yb, 1); S.rect(446, yb - 100, 470, yb - 60, 1); S.seg(440, yb - 100, 470, yb - 136, 2, 1); S.seg(448, yb - 100, 484, yb - 128, 2, 1); for (let i = 0; i < 5; i++) S.seg(456 + i * 8, yb - 62 + i, 456 + i * 8, yb - 8 - i * 3, 1, 1);
  stack(S, 62, yb - 90, 14, 40, 3, 1); S.rect(40, yb - 90, 90, yb, 1); S.rect(36, yb - 94, 94, yb - 90, 1); lights(S, [[56, yb - 60, 5, 7]]); });

export const silRopetangle = silStrip(208, (S, T, H) => { const yb = H;
  for (const [x0, w, h, r] of [[0, 80, 100, 'flat'], [86, 62, 126, 'shed'], [170, 70, 108, 'flat'], [262, 54, 136, 'gable'], [338, 66, 98, 'flat'], [420, 92, 118, 'shedR']]) blk(S, x0, w, yb - h, yb, r, 10, 2, { win: 2 });
  const hoist = (x, y, dir) => { S.seg(x, y, x + dir * 30, y - 4, 3, 1); S.seg(x + dir * 4, y + 4, x + dir * 24, y - 4, 2, 1); S.ell(x + dir * 30, y - 2, 5, 5, 1); S.ell(x + dir * 30, y - 2, 2, 2, 0); S.seg(x + dir * 35, y - 2, x + dir * 35, y + 36, 1, 1); S.rect(x + dir * 35 - 7, y + 36, x + dir * 35 + 7, y + 36 + 11, 1); S.rect(x + dir * 35 - 6, y + 34, x + dir * 35 + 6, y + 35, 1); };
  hoist(80, yb - 134, 1); hoist(268, yb - 150, -1); hoist(340, yb - 110, 1); hoist(426, yb - 134, -1);
  S.cat(86, yb - 128, 170, yb - 112, 6, 1, 3); S.cat(240, yb - 108, 262, yb - 138, 5, 1, 3); S.cat(316, yb - 136, 340, yb - 100, 4, 1, 3); S.cat(404, yb - 98, 424, yb - 120, 4, 1, 3);
  for (const [x, y] of [[150, yb - 112], [288, yb - 100]]) { S.ell(x, y, 5, 5, 1); S.ell(x, y, 2, 2, 0); S.seg(x, y + 5, x, y + 26, 1, 1); S.rect(x - 6, y + 26, x + 6, y + 36, 1); } });

export const silTreetops = silStrip(192, (S, T, H) => { const yb = H;
  for (let x = 0; x < W; x += 4) S.rect(x, yb - 36 - Math.round(pn(x, 48, 8) * 14), x + 4, yb, 2);
  for (const [x0, w, h, r] of [[0, 60, 64, 'flat'], [66, 50, 78, 'shed'], [380, 70, 70, 'gable'], [456, 56, 60, 'flat']]) blk(S, x0, w, yb - h, yb, r, 10, 1, { win: 1 });
  // the old tree: a thick trunk out of a yard, forking; boughs as tapering stepped runs, twig fans; bare, no foliage, no birds
  const br = (x, y, ang, len, w, d) => { if (d > 5 || len < 6) return; const x2 = x + Math.cos(ang) * len, y2 = y - Math.sin(ang) * len; S.seg(x, y, x2, y2, Math.max(1, w), 3); const k = Math.floor(hash(Math.round(x), d, 6) * 3); br(x2, y2, ang + 0.5 + k * 0.08, len * 0.72, w - 1, d + 1); br(x2, y2, ang - 0.45 - k * 0.07, len * 0.74, w - 1, d + 1); if (d > 1 && k === 0) br(x2, y2, ang + 0.05, len * 0.6, w - 1, d + 1); };
  S.seg(236, yb, 236, yb - 70, 9, 3); S.seg(236, yb - 62, 228, yb - 90, 7, 3); S.seg(236, yb - 62, 250, yb - 86, 6, 3); br(228, yb - 90, 1.9, 38, 5, 1); br(228, yb - 90, 1.45, 34, 4, 1); br(250, yb - 86, 1.3, 36, 4, 1); br(250, yb - 86, 0.8, 30, 4, 1); br(236, yb - 70, 2.5, 34, 4, 2); br(236, yb - 70, 0.6, 32, 4, 2);
  S.rect(222, yb - 12, 250, yb, 3); });

export const E = [
  { k: 'par_sil_skyline', title: 'Silhouette: the far skyline of leaning tenement tops, crowds of chimney pots', paint: silSkyline },
  { k: 'par_sil_shacks', title: 'Silhouette: a rooftop shack city on the ridge', paint: silShacks },
  { k: 'par_sil_ropebridges', title: 'Silhouette: rope bridges slung between roof posts', paint: silRopebridges },
  { k: 'par_sil_washing', title: 'Silhouette: washing lines of flat sheets across the lane', paint: silWashing },
  { k: 'par_sil_lofts', title: 'Silhouette: a pigeon-loft tower and dovecote roofs, grey pigeons on ledges', paint: silLofts },
  { k: 'par_sil_cisterns', title: 'Silhouette: water tanks and cisterns on braced stilts', paint: silCisterns },
  { k: 'par_sil_walkways', title: 'Silhouette: plank walkways with rail posts at two heights', paint: silWalkways },
  { k: 'par_sil_scaffold', title: 'Silhouette: lashed-pole scaffold against a half-built front', paint: silScaffold },
  { k: 'par_sil_privies', title: 'Silhouette: stilted privies and gantries over a drop, a hoist beam', paint: silPrivies },
  { k: 'par_sil_ruin', title: 'Silhouette: a broken tenement against the sky', paint: silRuin },
  { k: 'par_sil_ropetangle', title: 'Silhouette: hoists, pulleys, ropes and hung baskets', paint: silRopetangle },
  { k: 'par_sil_treetops', title: 'Silhouette: a bare tree crown behind the roofs (no birds)', paint: silTreetops },
];

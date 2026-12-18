// The Foundry scenery, FLOOR builder, part d: the founders themselves and the last of the trade (their bench at bait time, the oak for
// the furnace, hair for the loam, the yard pump, a pattern, the scrap for the next melt, the founder's profile board). Roster and
// conventions at the top of _scenery_a.mjs.
import { Img, mk, item, beam, post, member, rod, ringFace, ball, nail, strap, bell, bellHW, heap, step, on, grid,
  H, idx, OL, BZ, VG, I, WD, DP, BK, ST, LS, CR, EA, DT, RG, RB, GB, BT, RU, LM, TN, GR, SW, LE } from './_scenery_kit.mjs';

// a filled mask polygon (the px poly needs a colour with alpha)
const mask = (w, h, pts) => { const m = new Img(w, h); m.poly(pts, 0xffffffff); return m; };

// ---------------------------------------------------------------- sf_bait_bench
// the founders' bench at bait time: a plank on splayed legs (seat 17); a cloth spread on it, a cut loaf, a wedge of cheese, an onion,
// the knife, a leather costrel on its strap, a felt cap at the end; under it the rush basket it all came in, its handle up
function baitBench() { return mk(56, 32, (img) => {
  const yb = 31, st = yb - 17;
  for (const [x, s] of [[5, 0], [44, 1]]) { member(img, x + 3, st + 2, x, yb + 1, 3, { b: 2 + s, seed: x }); member(img, x + 6, st + 2, x + 9, yb + 1, 3, { b: 2 + s, seed: x + 2 }); }
  beam(img, 1, st, 54, 3, { seed: 5, checks: [[30, 1, 8]], knots: [[12, 1]] });
  // the basket under it: rows of rush (each row its own run of light), a bow handle
  for (let j = 0; j < 8; j++) { const hw = 7 - (j > 5 ? 1 : 0); for (let x = 26 - hw; x < 26 + hw; x++) { const u = (x + 0.5 - 26) / hw; let t = 2 + (u > 0.45 ? 1 : u < -0.6 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 7 ? 1 : 0);
      if (j > 0 && j < 7 && ((x + (j >> 1) * 3) % 4 === 0)) t -= 1; img.px(x, yb - 7 + j, idx(SW, t)); } }
  for (let k = 0; k < 13; k++) { const a = Math.PI * k / 12, x = Math.round(26 - 6 * Math.cos(a)), y = Math.round(yb - 8 - 4.5 * Math.sin(a)); img.px(x, y, SW[k > 6 ? 3 : 2]); }
  grid(img, 21, yb - 9, ['ccl.', '.cll'], { c: GB[0], l: GB[1] });
  // the cloth on the bench, one corner hanging over its edge
  for (let x = 7; x < 33; x++) img.px(x, st - 1, idx(GB, 1 + (x > 26 ? 1 : 0) - (x === 7 ? 1 : 0)));
  for (let j = 0; j < 5; j++) for (let x = 14 + j; x < 20 - (j >> 1); x++) img.px(x, st + j, idx(GB, j === 0 ? 1 : 0 + (x === 19 - (j >> 1) ? 1 : 0)));
  // the loaf, a slice off its right end showing the crumb
  for (let j = 0; j < 6; j++) { const hw = [3.5, 5, 5.5, 5.5, 5.5, 5][j]; for (let x = Math.round(14 - hw); x < Math.round(14 + hw); x++) { const u = (x + 0.5 - 14) / hw; let c = idx(BT, 3 + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 5 ? 1 : 0));
      if (x >= 18) c = j === 0 ? BT[4] : idx(CR, 1 + (j < 3 ? 1 : 0)); img.px(x, st - 7 + j, c); } }
  // the cheese wedge, the onion, the knife
  for (let j = 0; j < 4; j++) for (let i = 0; i <= j * 1.5 + 1; i++) img.px(23 + i, st - 5 + j, i === Math.floor(j * 1.5 + 1) ? GB[2] : j === 3 ? GB[1] : idx(CR, 1 + (j === 0 ? 1 : 0)));
  grid(img, 29, st - 5, ['.l..', 'cbl.', 'cbbl', '.cc.'], { l: RU[3], b: RU[2], c: RU[1] });
  for (let i = 0; i < 4; i++) img.px(31 + i, st - 1, WD[3]); for (let i = 0; i < 5; i++) img.px(26 + i, st - 1, I[i === 0 ? 2 : 3]);
  // the costrel: a flat leather bottle on its side lugs, the strap
  for (let j = 0; j < 8; j++) { const hw = [2, 3.5, 4, 4, 4, 4, 3.5, 3][j]; for (let x = Math.round(40 - hw); x < Math.round(40 + hw); x++) { const u = (x + 0.5 - 40) / hw; img.px(x, st - 8 + j, idx(LE, 2 + (u > 0.35 ? 1 : u < -0.55 ? -1 : 0) + (j === 1 ? 1 : 0) - (j === 7 ? 1 : 0))); } }
  grid(img, 39, st - 10, ['cl', 'bc'], { l: WD[4], c: WD[3], b: WD[2] });
  for (let k = 0; k < 9; k++) { const a = Math.PI * (0.15 + 0.7 * k / 8), x = Math.round(40 + 5 * Math.cos(a)), y = Math.round(st - 6 - 6 * Math.sin(a)); img.px(x, y, LE[k < 4 ? 3 : 2]); }
  // the cap
  for (let j = 0; j < 4; j++) for (let x = 46 + (j === 0 ? 2 : j === 1 ? 1 : 0); x < 53 - (j === 0 ? 1 : 0); x++) img.px(x, st - 4 + j, idx(RB, 1 + (x > 50 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0)));
  for (let x = 45; x < 54; x++) img.px(x, st - 1, RB[x > 50 ? 2 : 1]);
}); }

// ---------------------------------------------------------------- sf_billets
// oak for the bell furnace (it burns wood, not coal): split billets stacked ends-on between two driven stakes on bearers, every one its
// own: whole rounds, halves, quarters and wedges, bark on the round side, the end grain lighter with its heart; the beetle and an iron
// wedge left at the foot, a split piece fallen
function billet(img, x, y, w, h, kind, flip, s) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const I_ = flip ? w - 1 - i : i; let u, v, d, rim;
    if (kind === 'r') { u = (i + 0.5) / w * 2 - 1; v = (j + 0.5) / h * 2 - 1; d = u * u + v * v; }
    else if (kind === 'h') { u = (i + 0.5) / w * 2 - 1; v = (j + 0.5) / h - 1; d = u * u + v * v; }               // flat side down
    else if (kind === 'q') { u = (I_ + 0.5) / w - 1; v = (j + 0.5) / h - 1; d = u * u + v * v; }               // quarter: the round toward the corner
    else { u = (i + 0.5) / w * 2 - 1; v = (j + 0.5) / h; d = Math.abs(u) <= v * 1.05 ? 0.5 * v * v : 2; }         // wedge: the bark side down
    if (d > 1.02) continue; rim = kind === 'w' ? j === h - 1 : d > 0.6; if (kind === 'h' && j === h - 1) rim = false; if (kind === 'q' && (j === h - 1 || I_ === w - 1)) rim = false;
    let c; if (rim) c = BK[1 + ((flip ? -u : u) > 0.2 && v < 0.2 ? 1 : 0)];
    else { c = idx(WD, 3 + (i > w * 0.6 ? 1 : 0) - (j === h - 1 ? 1 : 0) + (H(i >> 1, j, s) < 0.12 ? -1 : 0)); if (d < 0.08) c = WD[2]; else if (d > 0.25 && d < 0.36 && H(i, j, s) < 0.6) c = WD[3]; }
    img.px(x + i, y + j, c); } }
function billets() { return mk(58, 36, (img) => {
  const yb = 35, x0 = 7, x1 = 46;
  for (const x of [8, 36]) for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) img.px(x + i, yb - 2 + j, idx(WD, 3 + (i === 5 ? 1 : 0) - (i === 0 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0)));
  // the dark behind the stack, then the billets row on row; the top row thinned where the stoker took from it
  const rows = [[yb - 9, 7, 40], [yb - 15, 6, 40], [yb - 21, 7, 39], [yb - 26, 6, 30]];
  for (const [y, h, w] of rows) for (let j = 0; j < h; j++) for (let x = x0; x < x0 + w; x++) img.px(x, y + j + 1, DP[0]);
  const K = ['r', 'h', 'q', 'w', 'r', 'q', 'h', 'w', 'q', 'r'];
  rows.forEach(([y, h, w], r) => { let x = x0, n = 0; while (x < x0 + w - 3) { const s = r * 17 + n, bw = Math.min(6 + Math.floor(H(s, 1, 4) * 5), x0 + w - x), bh = h + 1 - (H(s, 2, 4) < 0.3 ? 1 : 0), kind = bw < 5 ? 'q' : K[(s * 7 + r) % K.length];
    billet(img, x, y + (h + 1 - bh), bw, bh, kind, H(s, 3, 4) < 0.5, s); x += bw; n++; } });
  // the stakes, driven, their tops axed to a point
  for (const [x, h] of [[4, 29], [x1 + 1, 27]]) { post(img, x, yb - h + 1, 3, h, { seed: x, b: 2 }); img.px(x, yb - h + 1, OL); img.px(x + 1, yb - h, BK[2]); }
  // a split piece fallen, the beetle (a mallet of elm, iron rings on its head) and a wedge at the foot
  billet(img, 0, yb - 3, 7, 4, 'h', false, 99);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { let t = 3 + (j === 0 ? 1 : 0) + (i === 5 ? 1 : 0) - (i === 0 ? 1 : 0) - (j === 5 ? 1 : 0); img.px(49 + i, yb - 5 + j, (i === 1 || i === 4) ? idx(I, t - 1) : idx(WD, t)); }
  rod(img, 49, yb - 3, 42, yb - 2, 0.9, { R: WD, b: 3 });
  grid(img, 55, yb - 2, ['.l', 'cl', 'bc'], { l: I[4], c: I[3], b: I[2] });
}); }

// ---------------------------------------------------------------- sf_hair_truck
// cow hair for the loam, come in bales of sacking on a sack truck: the truck stood up on its toe and wheel, two bales tied on it; a
// third bale lies cut open on the floor, the hair (red, black and grey together) pulled out of it in tangles
function sack(img, x, y, w, h, o = {}) { const b = o.b ?? 2, s = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, w - 1 - i, j, h - 1 - j), ci = Math.min(i, w - 1 - i), cj = Math.min(j, h - 1 - j); if (ci + cj < 2 || (ci === 0 && (cj < 3 || cj > h - 4))) continue;
    const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; let t = b + (v < -0.55 ? 1 : v > 0.6 ? -1 : 0) + (u > 0.55 ? 1 : u < -0.7 ? -1 : 0); if (j === 0) t = b + 1 + (u > 0.2 ? 1 : 0);
    if (H((x + i) >> 1, (y + j) >> 2, s) < 0.12 && e > 0) t -= 1; img.px(x + i, y + j, idx(RG, t)); }
  for (const c of o.cords || []) for (let j = 0; j < h; j++) { img.px(x + c, y + j, BT[j === 0 ? 3 : 2]); img.px(x + c + 1, y + j, BT[j < 2 ? 2 : 1]); } }
function hair(img, x, y, n, s) { const C = [RU[2], RU[1], BT[1], GB[1], RU[3], BT[2]];
  for (let k = 0; k < n; k++) { let X = x + Math.floor(H(k, 1, s) * 12), Y = y + Math.floor(H(k, 2, s) * 6); const c = C[Math.floor(H(k, 3, s) * C.length)], dx = H(k, 4, s) < 0.5 ? 1 : -1;
    for (let q = 0; q < 4; q++) { img.px(X, Y, c); X += dx; Y += (q === 1 ? -1 : q === 2 ? 1 : 0); } } }
function hairTruck() { return mk(46, 42, (img) => {
  const yb = 41;
  // the third bale, cut open, hair pulled out over its mouth and onto the floor
  sack(img, 26, yb - 8, 15, 9, { b: 1, seed: 5, cords: [8] });
  for (let x = 26; x < 30; x++) img.px(x, yb - 8, RG[3]);
  hair(img, 24, yb - 12, 14, 7); hair(img, 34, yb - 4, 8, 9);
  for (let x = 30; x < 44; x++) on(img, x, yb, RU[1]);
  // the truck: its rail leaning back, the grip, the toe plate, the wheel behind
  ringFace(img, 12, yb - 4, 2.5, 4.5, { R: I, b: 2 }); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) img.px(12 + i, yb - 4 + j, I[i + j > 0 ? 3 : 2]);
  for (let i = 0; i < 12; i++) { img.px(12 + i, yb - 1, I[i > 8 ? 4 : 3]); img.px(12 + i, yb, I[1]); }
  // two bales tied on, leaning back with it
  sack(img, 14, yb - 12, 13, 11, { b: 2, seed: 2, cords: [4, 9] });
  sack(img, 11, yb - 23, 13, 11, { b: 2, seed: 3, cords: [3, 9] });
  member(img, 14, yb - 1, 7, yb - 37, 2, { R: I, b: 2, grain: false });
  for (const y of [yb - 8, yb - 19]) for (let i = 0; i < 16; i++) on(img, 7 + Math.round((yb - y) * 0.19) + i, y, BT[i > 11 ? 3 : 2]);
  rod(img, 3, yb - 37, 8, yb - 37, 1, { R: WD, b: 3 });
}); }

// ---------------------------------------------------------------- sf_pump
// the yard pump that wets the loam: a squared oak trunk on a stone well-cap, iron hoops round it, the handle on its pivot at the top
// (resting up, its grip worn), the spout with its iron lip; a pail stood under it
function pump() { return mk(36, 54, (img) => {
  const yb = 53;
  // the well-cap: one stone, dressed, a chip off its corner
  for (let j = 0; j < 4; j++) for (let x = 2; x < 31; x++) { if (j === 0 && x > 27) continue; let t = 3 + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0) + (x === 30 ? 1 : 0) - (x === 2 ? 1 : 0); if (j === 2 && H(x >> 2, 1, 3) < 0.3) t -= 1; img.px(x, yb - 3 + j, idx(ST, t)); }
  // the trunk, the cap, the hoops
  post(img, 9, yb - 43, 7, 40, { seed: 4, checks: [[3, 14, 9]] });
  beam(img, 8, yb - 45, 9, 3, { seed: 6 });
  for (const y of [yb - 36, yb - 10]) strap(img, 9, y, 7);
  // the spout: a bored block out of the trunk's right face, an iron lip
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) img.px(16 + i, yb - 28 + j, idx(WD, 3 + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0) + (i === 6 ? 1 : 0)));
  for (let j = 0; j < 4; j++) img.px(23, yb - 28 + j, I[j === 0 ? 4 : 2]); img.px(23, yb - 25, DP[0]);
  // the pivot bracket and the handle, resting up to the left, its grip worn round
  for (let j = 0; j < 5; j++) { img.px(16, yb - 49 + j, I[3]); img.px(17, yb - 49 + j, I[2]); }
  member(img, 17, yb - 47, 3, yb - 52, 2, { R: I, b: 2, grain: false });
  rod(img, 1, yb - 53, 5, yb - 51, 1, { R: WD, b: 3 });
  for (let j = 0; j < 7; j++) { img.px(12, yb - 51 + j, I[2]); }
  // the pail: staves, two hoops, the bail
  for (let j = 0; j < 9; j++) { const hw = 4.5 - j * 0.12; for (let x = Math.round(26 - hw); x < Math.round(26 + hw); x++) { const u = (x + 0.5 - 26) / hw; let t = 2 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) + (j === 0 ? 1 : 0); if (j === 2 || j === 7) t = 2 + (u > 0.3 ? 1 : 0); img.px(x, yb - 12 + j, j === 2 || j === 7 ? idx(I, t) : idx(WD, t)); } }
  for (let x = 23; x < 29; x++) img.px(x, yb - 12, DP[1]);
  for (let k = 0; k < 9; k++) { const a = Math.PI * k / 8, x = Math.round(26 - 4.5 * Math.cos(a)), y = Math.round(yb - 12 - 3 * Math.sin(a)); img.px(x, y, I[k > 4 ? 3 : 2]); }
}); }

// ---------------------------------------------------------------- sf_bell_pattern
// a pattern of a bell's outside, coopered in staves of pear like a cask and turned true, stood mouth down on a turning board on two
// blocks: the stave joints follow the profile round, the fillets stand proud, the print for the crown sticks up from the top; the gouge
// laid on the board, shavings off it
function bellPattern() { return mk(48, 46, (img) => {
  const yb = 45, cx = 19, h = 31, r = 15, top = yb - 7 - h + 1;
  for (const x of [5, 27]) for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) img.px(x + i, yb - 3 + j, idx(WD, 2 + (i === 5 ? 1 : 0) - (i === 0 ? 1 : 0) + (j === 0 ? 1 : 0)));
  beam(img, 1, yb - 6, 44, 3, { seed: 4, checks: [[30, 1, 9]] });
  const rows = bell(img, cx, top, h, r, { R: WD, b: 2, lines: [0.17, 0.6, 0.85, 0.89] });
  // stave joints: each its own place round the body, drawn down the profile
  for (const u of [-0.78, -0.47, -0.12, 0.2, 0.52, 0.8]) rows.forEach(([x0, x1], j) => { if (j < 2 || j > h - 2) return; const hw = (x1 - x0) / 2, x = Math.round(cx + u * hw); on(img, x, top + j, step(img.get(x, top + j), -1)); });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) img.px(cx - 3 + i, top - 3 + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === 5 ? 1 : 0) - (i === 0 ? 1 : 0)));
  for (let i = 0; i < 6; i++) img.px(36 + i, yb - 7, I[3 + (i > 3 ? 1 : 0)]); for (let i = 0; i < 5; i++) img.px(31 + i, yb - 7, WD[i === 4 ? 4 : 3]);
  for (const [x, rows_] of [[37, ['.lc', 'c.l']], [42, ['lc', '.c']], [8, ['c.l']]]) grid(img, x, yb - rows_.length + 1 - (x > 40 ? 0 : 0), rows_, { l: CR[1], c: CR[0] });
}); }

// ---------------------------------------------------------------- sf_bell_scrap
// the scrap for the next melt: an old bell broken up with the sledge, the pieces heaped on a sacking: curved sherds of the waist and
// sound bow (dull bronze outside with green where the weather ran, the fillets on them), their breaks grey and crystalline; a few
// broken copper cakes
function bellScrap() { return mk(50, 30, (img) => {
  const yb = 29;
  for (let x = 2; x < 47; x++) { img.px(x, yb, idx(RG, 1 + (x > 38 ? 1 : 0))); if (x > 4 && x < 44 && H(x >> 2, 0, 5) < 0.3) img.px(x, yb - 1, RG[2]); }
  const piece = (pts, o) => { const m = mask(img.w, img.h, pts); const s = o.seed ?? 1;
    for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue; const top = !m.a(x, y - 1), rt = !m.a(x + 1, y), lt = !m.a(x - 1, y), bot = !m.a(x, y + 1);
      let c; const brk = o.brk && (o.brk === 'l' ? x < o.bx : x >= o.bx);
      if (brk) c = idx(GR, 2 + (top ? 1 : 0) + (rt ? 1 : 0) - (bot ? 1 : 0) + (H(x >> 1, y >> 1, s) < 0.25 ? -1 : 0));
      else { let t = (o.b ?? 2) + (top ? 2 : 0) + (rt ? 1 : 0) - (lt || bot ? 1 : 0); if (o.fillet && (y === o.fillet || y === o.fillet + 3)) t += 1; if (o.fillet && (y === o.fillet + 1 || y === o.fillet + 4)) t -= 1; c = idx(BZ, t);
        if (o.green && !top && H(x >> 2, y >> 1, s) < 0.2) c = VG[H(x >> 1, y, s) < 0.5 ? 0 : 1]; if (o.sheen && y === o.sheen[1] && x >= o.sheen[0] && x < o.sheen[0] + 3) c = BZ[5]; }
      img.px(x, y, c); } };
  piece([[3, yb], [5, yb - 7], [12, yb - 10], [18, yb - 9], [17, yb]], { seed: 1, brk: 'r', bx: 15, green: true, sheen: [10, yb - 8] });
  piece([[14, yb], [16, yb - 14], [24, yb - 18], [29, yb - 15], [31, yb]], { seed: 2, brk: 'l', bx: 18, green: true, fillet: yb - 11, sheen: [24, yb - 15] });
  piece([[27, yb], [30, yb - 9], [37, yb - 11], [41, yb - 6], [43, yb]], { seed: 3, b: 3, brk: 'r', bx: 38, sheen: [33, yb - 9] });
  piece([[19, yb - 13], [23, yb - 18], [31, yb - 19], [36, yb - 15], [30, yb - 12]], { seed: 4, b: 2, brk: 'r', bx: 32, green: true });
  // broken copper cakes at the foot
  for (const [x, w, s] of [[40, 5, 1], [44, 4, 2], [1, 4, 3]]) for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 2 + j, idx(RU, 2 + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 ? 1 : 0) - (H(i, s, 4) < 0.2 ? 1 : 0)));
}); }

// ---------------------------------------------------------------- sf_drafting_desk
// the founder's profile board: a standing desk (board at chest height, a ledge on its foot), a sheet pinned on it with half a bell's
// profile set out in charcoal (the axis, the outside curve, the inside, the arcs he swung to find them), the dividers and the charcoal
// on the ledge; a stool at it
function draftingDesk() { return mk(44, 58, (img) => {
  const yb = 57, bt = yb - 50, bb = yb - 33;
  // legs, stretcher, the stool
  for (const [x, s] of [[8, 0], [29, 1]]) post(img, x, bb + 1, 3, yb - bb, { seed: x, b: 2 + s });
  beam(img, 9, yb - 10, 22, 2, { b: 2, seed: 7 });
  member(img, 36, yb - 18, 34, yb + 1, 2, { b: 2, grain: false }); member(img, 41, yb - 18, 43, yb + 1, 2, { b: 3, grain: false }); beam(img, 33, yb - 20, 11, 3, { seed: 9 });
  // the board: a frame, the sheet on it
  for (let y = bt; y <= bb; y++) for (let x = 5; x < 36; x++) { const e = Math.min(x - 5, 35 - x, y - bt, bb - y); let c = e < 2 ? idx(WD, 3 + (y === bt ? 1 : 0) + (x >= 34 ? 1 : 0) - (x <= 6 ? 1 : 0)) : idx(GB, 1 + (x > 26 && y < bt + 8 ? 1 : 0)); if (e === 2 && y > bt + 2) c = GB[0]; img.px(x, y, c); }
  for (const [x, y] of [[8, bt + 2], [32, bt + 2], [8, bb - 2], [32, bb - 2]]) img.px(x, y, I[3]);
  // a whole bell set out: the axis dashed down the middle, the outside both sides, the inside on one, the arc he swung for the bow
  const ax = 20, top = bt + 3, h = bb - bt - 5, rr = 11;
  for (let y = bt + 3; y < bb - 1; y++) if ((y % 4) !== 3) img.px(ax, y, BT[1]);
  for (let k = 0; k <= h; k++) { const v = k / h, w = rr * bellHW(v), xl = Math.round(ax - w), xr = Math.round(ax + w); img.px(xl, top + k, DP[0]); img.px(xr, top + k, DP[0]);
    if (k > 1 && k < h) img.px(Math.round(ax + w * 0.82 - (v > 0.8 ? 1.5 * (v - 0.8) / 0.2 : 0)), top + k, BT[1]); }
  for (let x = Math.round(ax - rr * bellHW(0)); x <= Math.round(ax + rr * bellHW(0)); x++) img.px(x, top, DP[0]);
  for (let x = Math.round(ax - rr); x <= Math.round(ax + rr); x++) if ((x & 1) === 0) img.px(x, top + h + 1, BT[1]);
  for (let k = 0; k < 7; k++) { const a = 0.15 + k * 0.13; img.px(Math.round(ax + 13 * Math.cos(a)), Math.round(top + h - 13 * Math.sin(a) * 0.55), BT[2]); }
  // the ledge, the dividers and the charcoal on it
  beam(img, 3, bb + 1, 35, 2, { seed: 3 });
  for (let i = 0; i < 6; i++) { img.px(22 + i, bb, I[3]); } img.px(21, bb, I[2]); img.px(28, bb - 1, I[4]);
  for (let i = 0; i < 3; i++) img.px(14 + i, bb, DP[2]);
}); }

export const ITEMS = [
  item('sf_bait_bench', "the founders' bench at bait time", baitBench),
  item('sf_billets', 'oak billets for the bell furnace', billets),
  item('sf_hair_truck', 'bales of cow hair on a sack truck', hairTruck),
  item('sf_pump', 'the yard pump, a pail under it', pump),
  item('sf_bell_pattern', "a coopered pattern of a bell's outside", bellPattern),
  item('sf_bell_scrap', 'an old bell broken up for the melt', bellScrap),
  item('sf_drafting_desk', "the founder's profile board", draftingDesk),
];

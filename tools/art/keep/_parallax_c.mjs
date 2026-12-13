// The Castle Keep's parallax strips, part C: SILHOUETTES (alpha above, an opaque base on the floor line). ROSTER
//   far_towers        256  the far curtain of pale towers, nearer dark ones with a few lit windows, and the Throne Spire's black needle in a red glow
//   keep_rooflines    224  steep slate roofs, gables, chimney stacks, dormers lit below the eaves, a bell-cote
//   gargoyle_row      200  a parapet with water-spout pinnacles and four different crouching gargoyles (winged, hunched, chin on fists, mouth open)
//   curtain_torches   224  a far curtain wall with towers; torches along its walk, a gatehouse with its drawbridge raised
//   belfry_rooks      256  a belfry with its bell in the louvred arches, rooks perched on the ridge and a flock wheeling
//   machicolated_crowns 240 near tower tops on corbelled machicolations, conical roofs, bell pennons
//   pinnacles_flyers  256  flying buttresses springing from the wall to pinnacled piers, crocketed spires, a rose-window gable
//   standards_walk    224  a crenellated wall-walk, tall standards with long streaming banners and pennons, a watch-brazier
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Bn, Gl, Cl, bayer, brace, stroke, lancet, roundArch, inside, drape, bell, chainV, flame, rimLight, cutAbove, pool } from './_parallax_kit.mjs';
// a masonry mass: rect x..x+w from top to yb with bed joints every 8 and a lit right edge
function mass(T, x, w, top, yb, R, b, o = {}) { for (let y = top; y < yb; y++) for (let i = 0; i < w; i++) { let t = b + (i >= w - 2 ? 0.8 : i < 2 ? -0.5 : 0); if ((y - top) % 8 === 7) t -= 0.8; if (y === top) t += 0.8; T.px(x + i, y, at(R, t)); } }
function roof(T, x0, x1, base, apex, R, b, o = {}) { const mid = (x0 + x1) / 2; T.poly([[x0 - 2, base], [x1 + 2, base], [mid, apex]], (px, py) => { const row = Math.floor((py - apex) / 4); let t = b + (px > mid ? 0.8 : -0.2); if ((py - apex) % 4 === 3) t -= 0.8; else if ((py - apex) % 4 === 0) t += 0.5; if (o.tile && ((px + row * 4) % 8 === 0)) t -= 0.6; return at(R, t); }); }
const merlons = (T, x, w, top, R, b, mw = 6, gap = 5) => { for (let i = 0; i < w; i += mw + gap) for (let y = top - 6; y < top; y++) for (let j = 0; j < mw && i + j < w; j++) T.px(x + i + j, y, at(R, b + (j >= mw - 1 ? 0.8 : 0) + (y === top - 6 ? 0.8 : 0))); };
const win = (T, x, y, w, h, c = at(Fl, 1.6)) => { T.rect(x, y, w, h, c); T.rect(x, y + h, w, 1, at(Fl, 0.6)); };
const base = (T, y0, R, b) => { for (let y = y0; y < T.h; y++) for (let x = 0; x < W; x++) T.px(x, y, at(R, b + (y === y0 ? 0.8 : 0) - ((y - y0) % 8 === 7 ? 0.8 : 0) + ((x + ((y - y0) >> 3) * 24) % 48 === 0 ? -0.8 : 0))); };

// 23. the far curtain of towers and the Spire's needle
export function farTowers() { const T = new Tx(256);
  for (const [x, w, top, rf, b] of [[10, 22, 150, 40, 5], [48, 18, 132, 0, 5], [86, 24, 158, 38, 5], [140, 20, 126, 0, 5], [182, 26, 146, 44, 5], [226, 20, 120, 0, 5], [300, 24, 150, 36, 5], [340, 20, 136, 0, 5], [372, 26, 154, 40, 5], [420, 22, 124, 0, 5], [456, 24, 148, 34, 5]]) { mass(T, x, w, top, 220, Sk, b); if (rf) roof(T, x, x + w, top, top - rf, Sk, b + 0.4); else merlons(T, x, w, top, Sk, b, 4, 4); }
  for (let y = 212; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 4 + (y < 214 ? 0.6 : 0)));
  // the Spire: a black needle, windows lit in red, a glow behind its point
  const sx = 250, tip = 34; for (let y = 0; y < 150; y++) for (let x = 0; x < 80; x++) { const d = Math.hypot((x - 40), (y - 36) * 0.9); if (d < 62) { const t = (1 - d / 62) * 3 + (bayer(sx - 40 + x, y) - 0.5) * 0.9; const k = Math.floor(t); if (k >= 1) T.px(sx - 40 + x, y, at(E.carpet, k - 1 + (k > 2 ? 0 : 0))); } }
  for (let y = tip; y < 224; y++) { const t = (y - tip) / (224 - tip), hw = 1 + Math.round(Math.pow(t, 1.4) * 15 + (y > 150 ? 4 : 0)); for (let x = -hw; x <= hw; x++) T.px(sx + x, y, at(Dp, 0.6 + (x > hw * 0.4 ? 0.8 : 0))); if (y % 26 === 18) for (let x = -hw - 3; x <= hw + 3; x++) T.px(sx + x, y, at(Dp, 1.4)); }
  for (const [y, n] of [[70, 1], [110, 2], [150, 2]]) for (let i = 0; i < n; i++) T.rect(sx - (n === 2 ? 5 : 0) + i * 8 - 1 + (n === 1 ? -1 : 0), y, 2, 6, at(Fl, 0.6));
  for (let y = 190; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y < 193 ? 0.8 : 0) + ((x + (((y - 190) / 8) | 0) * 16) % 32 === 0 ? -0.6 : 0)));
  rimLight(T, 1); return T; }
// 24. steep roofs, gables and chimneys
export function keepRooflines() { const T = new Tx(224);
  const house = (x, w, ridge, eave, b, wins, ch) => { mass(T, x + 3, w - 6, eave, 224, Dp, b - 2); roof(T, x, x + w, eave, ridge, Sk, b, { tile: true }); for (let i = 0; i < wins; i++) win(T, x + 8 + i * Math.floor((w - 16) / Math.max(1, wins)), eave + 14, 4, 8, at(Fl, 1.6)); if (ch) { const cx = x + w * 0.62; mass(T, cx, 8, ridge + (eave - ridge) * 0.35 - 14, ridge + (eave - ridge) * 0.35 + 8, Dp, b - 1); T.rect(cx - 1, ridge + (eave - ridge) * 0.35 - 17, 10, 4, at(Dp, b)); } };
  house(6, 84, 70, 130, 3, 3, 1); house(100, 66, 92, 140, 2.4, 2, 0); house(180, 96, 52, 124, 3, 3, 1); house(290, 70, 84, 140, 2.2, 2, 1); house(370, 92, 60, 130, 3, 3, 0); house(470, 46, 100, 142, 2.4, 1, 1);
  // dormers on the larger roofs
  for (const [x, ry] of [[40, 108], [230, 96], [408, 100]]) { mass(T, x, 12, ry, ry + 14, Dp, 1.4); roof(T, x - 1, x + 13, ry, ry - 10, Sk, 3.4); win(T, x + 4, ry + 3, 4, 8); }
  // a bell-cote on the long roof
  const bx = 218; mass(T, bx, 14, 24, 54, Dp, 1.6); roof(T, bx - 2, bx + 16, 24, 6, Sk, 3.4); T.rect(bx + 4, 30, 6, 10, at(Dp, 0)); bell(T, bx + 7, 31, Bz, 1); mass(T, bx + 2, 10, 54, 66, Dp, 1.6);
  for (let y = 196; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + ((x + (((y - 196) / 8) | 0) * 16) % 32 === 0 ? -0.6 : 0) + (y < 199 ? 0.8 : 0)));
  rimLight(T, 1); return T; }

// a crouching gargoyle on a plinth: pose 0 winged, 1 hunched on its haunches, 2 chin on fists, 3 mouth open; (x, yb) at its feet; facing dir
function garg(T, x, yb, pose, dir) { const P = (pts, t) => T.poly(pts.map(([a, c]) => [x + a * 1.6 * dir, yb + c * 1.6]), (px, py) => at(Dp, t + ((px - x) * dir > 6 ? 0.8 : 0) + (py < yb - 32 ? 0.4 : 0)));
  const D = 1.2; P([[-12, 0], [-14, -8], [-9, -16], [0, -18], [8, -14], [13, -12], [14, 0]], D); P([[8, -14], [12, -20], [18, -22], [22, -18], [20, -13], [14, -11]], D + 0.2);
  P([[18, -22], [16, -29], [19, -27]], D); P([[23, -19], [26, -26], [25, -18]], D); P([[18, -20], [26, -20], [27, -16], [24, -12], [18, -13]], D + 0.4);
  P([[-14, -4], [-24, -6], [-24, -3], [-14, 0]], D); P([[2, 0], [6, 0], [8, -10], [4, -10]], D + 0.3); P([[10, 0], [15, 0], [14, -9], [10, -9]], D + 0.3);
  if (pose === 0) { P([[-6, -16], [-24, -34], [-20, -12]], D + 0.2); P([[0, -17], [-12, -38], [-4, -14]], D + 0.4); }
  if (pose === 1) { P([[-8, -16], [-12, -26], [-4, -24], [0, -17]], D); P([[12, -14], [16, -12], [18, -2], [12, -2]], D + 0.3); P([[-8, -16], [-22, -22], [-12, -12]], D + 0.2); }
  if (pose === 2) { P([[12, -12], [20, -14], [23, -8], [14, -6]], D + 0.5); P([[-5, -17], [-18, -30], [-12, -14]], D + 0.2); }
  if (pose === 3) { P([[18, -16], [28, -13], [27, -11], [17, -12]], D - 0.5); P([[-6, -16], [-20, -30], [-14, -12]], D + 0.2); T.rect(x + 38 * dir, yb - 24, 2, 2, at(Fl, 1.2)); }
  T.rect(x + 35 * dir - (dir < 0 ? 1 : 0), yb - 29, 2, 2, at(Fl, 1.4)); }
// 25. a parapet with spouts, pinnacles and four gargoyles
export function gargoyleRow() { const T = new Tx(200);
  for (let y = 150; y < 200; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1.4 + (y < 153 ? 0.8 : 0) - ((y - 150) % 8 === 7 ? 0.8 : 0) + ((x + (((y - 150) >> 3) & 1) * 16) % 32 === 0 ? -0.6 : 0)));
  for (let y = 138; y < 150; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 2.2 + (y < 140 ? 1 : 0) - (y > 146 ? 0.8 : 0)));
  for (let k = 0; k < 8; k++) { const x = k * 64; for (let y = 104; y < 138; y++) for (let i = 0; i < 10; i++) T.px(x + 4 + i, y, at(Dp, 1.6 + (i > 7 ? 0.8 : i < 2 ? -0.6 : 0) + ((y - 104) % 8 === 7 ? -0.8 : 0))); T.poly([[x + 2, 104], [x + 16, 104], [x + 9, 84]], (px) => at(Dp, 1.6 + (px > x + 9 ? 0.8 : 0))); for (let j = 0; j < 4; j++) { T.rect(x + 1, 94 + j * 4, 2, 2, at(Dp, 2.6)); T.rect(x + 15, 94 + j * 4, 2, 2, at(Dp, 2.6)); } T.rect(x + 8, 80, 2, 5, at(Dp, 2.4)); }
  // between pinnacles: gargoyles on corbels, spouts and arched balustrade
  const spec = [[0, 1], [1, -1], [2, 1], [3, -1], [0, -1], [2, 1], [1, 1], [3, -1]];
  for (let k = 0; k < 8; k++) { const x = k * 64 + 40; for (let y = 120; y < 138; y++) for (let i = -14; i <= 14; i++) T.px(x + i, y, at(Dp, 1.8 + (i > 8 ? 0.8 : 0))); for (let j = 0; j < 8; j++) for (let i = -10 + j; i <= 10 - j; i++) T.px(x + i, 138 + j * 1, at(Dp, 1.6 + (i > 4 ? 0.6 : 0))); if (k % 2 === 0) garg(T, x, 120, spec[k][0], spec[k][1]); else { T.rect(x - 2, 126, 14, 4, at(Dp, 2.4)); T.rect(x + 10, 128, 2, 8, at(Dp, 2)); } }
  for (let x = 0; x < W; x += 8) T.px(x + 1, 130, 0);
  rimLight(T, 1); return T; }
// 26. a far curtain wall with towers and torches, a gatehouse with the bridge raised
export function curtainTorches() { const T = new Tx(224);
  for (let y = 150; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 2.2 + (y < 153 ? 0.8 : 0) - ((y - 150) % 8 === 7 ? 0.8 : 0) + ((x + (((y - 150) >> 3) & 1) * 16) % 32 === 0 ? -0.6 : 0)));
  merlons(T, 0, W, 150, Sk, 2.4, 10, 8);
  for (const [x, w, top, rf] of [[24, 40, 96, 36], [150, 32, 70, 0], [330, 44, 104, 40], [440, 34, 80, 0]]) { mass(T, x, w, top, 150, Sk, 2.6); if (rf) roof(T, x - 2, x + w + 2, top, top - rf, Sk, 3); else { for (let i = 0; i < w; i += 10) T.rect(x + i, top - 6, 6, 6, at(Sk, 3)); T.rect(x - 2, top - 1, w + 4, 2, at(Sk, 3)); } T.rect(x + w / 2 - 1, top + 14, 3, 10, at(Dp, 0)); }
  // the gatehouse: two squat towers, an arch, a raised bridge leaf and its chains
  const gx = 236; mass(T, gx, 28, 100, 150, Sk, 1.8); mass(T, gx + 64, 28, 100, 150, Sk, 1.8); for (const x of [gx, gx + 64]) { merlons(T, x, 28, 100, Sk, 2, 6, 5); } mass(T, gx + 28, 36, 112, 150, Sk, 1.4); const o = roundArch(gx + 46, 134, 14); inside(T, o, gx + 30, 118, gx + 62, 150, () => at(Dp, 0)); for (let y = 118; y < 150; y += 5) for (let x = gx + 32; x < gx + 60; x++) if (o(x, y)) T.px(x, y, at(Ir, 1.4)); for (let x = gx + 34; x < gx + 60; x += 5) for (let y = 118; y < 150; y++) if (o(x, y)) T.px(x, y, at(Ir, 1.4));
  T.poly([[gx + 34, 150], [gx + 58, 150], [gx + 62, 116], [gx + 30, 116]], (px, py) => at(Wd, 0.6 + (py % 8 === 7 ? -0.6 : 0))); chainV(T, gx + 32, 112, 140, Ir, 2); chainV(T, gx + 60, 112, 140, Ir, 2);
  // torches along the walk
  [12, 47, 96, 131, 178, 229, 306, 361, 392, 443, 481].forEach((x, i) => { const y = 136 + (i * 5 % 3) * 2; T.rect(x, y, 2, 7 + (i % 2), at(Ir, 2)); flame(T, x, y, 5 + (i % 3), 2); });
  for (let y = 190; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y < 193 ? 0.8 : 0) - ((x + (((y - 190) / 8) | 0) * 16) % 32 === 0 ? 0.6 : 0)));
  rimLight(T, 1); return T; }
// 27. a belfry and rooks
function rook(T, x, y, p) { const c = at(Dp, 0.4); if (p === 0) { T.poly([[x, y], [x - 8, y - 5], [x - 11, y - 2], [x - 4, y + 1]], c); T.poly([[x, y], [x + 8, y - 5], [x + 11, y - 2], [x + 4, y + 1]], c); } else if (p === 1) { T.poly([[x, y], [x - 8, y + 4], [x - 11, y + 2], [x - 3, y - 1]], c); T.poly([[x, y], [x + 8, y + 4], [x + 11, y + 2], [x + 3, y - 1]], c); } else { T.poly([[x, y], [x - 10, y - 1], [x - 12, y + 1], [x - 2, y + 2]], c); T.poly([[x, y], [x + 10, y - 1], [x + 12, y + 1], [x + 2, y + 2]], c); } T.rect(x - 2, y - 1, 4, 3, c); T.px(x + 3, y, c); T.px(x + 4, y, c); T.px(x - 3, y + 1, c); T.px(x - 4, y + 2, c); }
export function belfryRooks() { const T = new Tx(256);
  for (const [x, w, top, rf] of [[16, 26, 170, 40], [120, 24, 160, 0], [330, 28, 176, 44], [420, 22, 164, 0]]) { mass(T, x, w, top, 230, Sk, 4); if (rf) roof(T, x, x + w, top, top - rf, Sk, 4.4); else merlons(T, x, w, top, Sk, 4, 4, 4); }
  const bx = 196, bw = 74; mass(T, bx, bw, 96, 230, Dp, 1.4); for (let k = 0; k < 2; k++) { const cx = bx + 20 + k * 34, o = lancet(cx, 130, 10); inside(T, lancet(cx, 130, 10, 4), cx - 14, 90, cx + 14, 170, (x, y) => (o(x, y) ? at(Dp, 0) : at(Dp, 2.4))); for (let y = 112; y < 170; y += 3) for (let x = cx - 10; x < cx + 10; x += 1) if (o(x, y) && (x + y) % 4 < 2 && y > 140) T.px(x, y, at(Dp, 1)); if (k === 0) bell(T, cx, 140, Bz, 0.4); }
  roof(T, bx - 4, bx + bw + 4, 96, 40, Dp, 2); T.rect(bx + bw / 2 - 1, 16, 2, 26, at(Dp, 1.6)); T.rect(bx + bw / 2 - 5, 24, 10, 2, at(Dp, 1.6)); mass(T, bx - 3, bw + 6, 96, 100, Dp, 2.4);
  for (let y = 214; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y < 217 ? 0.8 : 0) + ((x + (((y - 214) / 8) | 0) * 16) % 32 === 0 ? -0.6 : 0)));
  rimLight(T, 1);
  // rooks perched on the ridge and eaves; a flock wheeling
  for (const [x, y] of [[bx + 18, 52], [bx + 50, 70], [60, 134], [340, 140], [bx + 8, 94]]) { T.rect(x - 3, y - 6, 6, 6, at(Dp, 0.2)); T.rect(x + 2, y - 8, 4, 4, at(Dp, 0.2)); T.px(x + 6, y - 6, at(Dp, 0.2)); T.px(x + 7, y - 6, at(Dp, 0.2)); T.px(x - 4, y - 1, at(Dp, 0.2)); T.px(x - 5, y - 1, at(Dp, 0.2)); }
  [[40, 40, 0], [78, 28, 1], [110, 56, 2], [148, 36, 0], [300, 30, 1], [352, 60, 0], [390, 38, 2], [432, 24, 1], [470, 52, 0], [90, 80, 1], [410, 90, 0]].forEach(([x, y, p]) => rook(T, x, y, p));
  return T; }
// 28. near tower tops on machicolated crowns
export function machicolatedCrowns() { const T = new Tx(240);
  for (const [cx, w, top, rf, k] of [[70, 56, 100, 52, 0], [210, 44, 120, 0, 1], [346, 60, 92, 56, 2], [458, 40, 124, 0, 3]]) { const x0 = cx - w / 2; mass(T, x0, w, top + 20, 240, Dp, 1.8);
    // the corbelled crown: stepped corbels, a gallery, then roof or merlons
    for (let j = 0; j < 20; j++) { const g = Math.round(j < 12 ? (j / 12) * 6 : 6); for (let x = -g; x < w + g; x++) { const slot = ((x + g + 0) % 8) < 3 && j > 5 && j < 16; T.px(x0 + x, top + j, slot ? at(Dp, 0) : at(Dp, 2 + (x > w * 0.7 ? 0.8 : 0) + (j > 12 ? -0.6 : 0))); } }
    for (let x = -6; x < w + 6; x++) { T.px(x0 + x, top - 1, at(Dp, 3)); }
    if (rf) { roof(T, x0 - 6, x0 + w + 6, top - 1, top - rf, Dp, 2.8, { tile: true }); T.rect(cx, top - rf - 14, 2, 16, at(Dp, 1.6)); drape(T, cx + 2, top - rf - 14, 20, 10, CP, 1.4, { hem: 'pennon', fw: 5, seed: k }); } else { merlons(T, x0 - 6, w + 12, top - 1, Dp, 2.6, 8, 5); }
    for (let y = top + 44; y < 220; y += 40) { T.rect(cx - 1, y, 3, 12, at(Fl, 0.4 + (k % 2) * 0.6)); T.rect(cx - 2, y - 1, 5, 1, at(Dp, 3)); } }
  for (let y = 214; y < 240; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 0.8 + (y < 217 ? 0.8 : 0) + ((x + (((y - 214) / 8) | 0) * 16) % 32 === 0 ? -0.6 : 0)));
  rimLight(T, 1); return T; }
// 29. flying buttresses and pinnacles
export function pinnaclesFlyers() { const T = new Tx(256);
  for (let y = 120; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 2.2 - ((y - 120) % 8 === 7 ? 0.8 : 0) + ((x + (((y - 120) >> 3) & 1) * 16) % 32 === 0 ? -0.5 : 0)));
  for (let k = 0; k < 4; k++) for (const lx of [k * 128 + 50, k * 128 + 70]) { const o = lancet(lx, 164, 7); inside(T, o, lx - 7, 150, lx + 7, 236, () => at(Dp, 0)); } T.rect(0, 118, W, 3, at(Sk, 3));
  for (let k = 0; k < 4; k++) { const px = k * 128 + 90, wx = k * 128;
    // the pier and its pinnacle
    for (let y = 56; y < 256; y++) for (let i = 0; i < 22; i++) T.px(px + i, y, at(Sk, 3 + (i > 16 ? 0.8 : i < 3 ? -0.6 : 0) - ((y - 56) % 8 === 7 ? 0.8 : 0))); roof(T, px - 2, px + 24, 56, 8, Sk, 3.4); for (const [dy, s] of [[44, 1], [32, 1], [20, 1]]) { T.rect(px - 2, dy, 3, 3, at(Sk, 4)); T.rect(px + 21, dy, 3, 3, at(Sk, 4)); } T.rect(px + 10, 0, 2, 10, at(Sk, 4));
    // the flyer: a quadrant arch from the wall to the pier under a sloping coping
    const pts = []; for (let a = 0; a <= 1.001; a += 0.02) { const t = a * Math.PI / 2; pts.push([px - 70 + 70 * Math.sin(t), 130 - 56 * (1 - Math.cos(t))]); } stroke(T, pts, 10, Sk, 3); for (const [x, y] of pts) { T.px(Math.round(x), Math.round(y) - 6, at(Sk, 4)); }
    for (let i = 0; i < 6; i++) { const x = px - 66 + i * 11, y = 112 + Math.round(Math.pow(i / 5, 2) * -20); T.rect(x, 100 - Math.round(i * 0), 1, 0, 0); }
    // wall pinnacle with crockets, a rose-window gable between piers
    const gx = wx + 22; mass(T, gx, 28, 68, 120, Sk, 3.2); roof(T, gx - 2, gx + 30, 68, 20, Sk, 3.4); for (let j = 0; j < 4; j++) T.rect(gx + 29, 72 - j * 12 + 40 - 40 + 0, 3, 3, at(Sk, 4)); T.ellipse(gx + 14, 90, 7, 7, (x, y, u, v) => (Math.hypot(u, v) > 0.45 ? at(Sk, 2) : at(Dp, 0))); }
  rimLight(T, 1); return T; }
// 30. a wall-walk with standards
export function standardsWalk() { const T = new Tx(224);
  for (let y = 176; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1.8 + (y < 179 ? 0.8 : 0) - ((y - 176) % 8 === 7 ? 0.8 : 0) + ((x + (((y - 176) >> 3) & 1) * 16) % 32 === 0 ? -0.6 : 0)));
  merlons(T, 0, W, 176, Dp, 2.4, 14, 8);
  const polesx = [30, 118, 204, 290, 372, 456];
  polesx.forEach((x, i) => { const top = 18 + (i * 29) % 40; for (let y = top; y < 176; y++) { T.px(x, y, at(Wd, 1.4)); T.px(x + 1, y, at(Wd, 2.6)); } T.rect(x - 1, top - 5, 4, 5, at(Gd, 3)); T.px(x, top - 7, at(Gd, 3.6)); T.px(x + 1, top - 8, at(Gd, 4));
    const w = [46, 36, 52, 40, 30, 44][i], h = [96, 64, 110, 72, 120, 84][i]; const R = [CP, Ir, CP, Gl, Ir, CP][i];
    if (i % 2 === 0) drape(T, x + 2, top + 2, w, h, R, R === Ir ? 1.6 : 1.4, { hem: 'swallow', tail: 12, fw: 7, seed: i, trim: true, dev: (a, b, ww, hh) => null }); else drape(T, x + 2, top + 2, w, Math.round(h * 0.4), R, 1.6, { hem: 'pennon', fw: 6, seed: i });
    if (i % 2 === 0) bell(T, x + 2 + Math.round(w / 2), top + 2 + Math.round(h * 0.3), Gd, -1); });
  // a watch brazier on a post
  for (const x of [66, 330]) { for (let y = 144; y < 176; y++) { T.px(x, y, at(Ir, 2)); T.px(x + 1, y, at(Ir, 3)); } for (let j = 0; j < 8; j++) for (let i = -6; i <= 6; i++) if (Math.abs(i) < 7 - j * 0.5) T.px(x + 1 + i, 136 + j, at(Ir, 2 + (i > 1 ? 1 : 0) + (j === 0 ? 1 : 0))); flame(T, x + 1, 136, 14, 4); }
  for (let y = 206; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 0.8 + (y < 209 ? 0.8 : 0)));
  rimLight(T, 1); return T; }

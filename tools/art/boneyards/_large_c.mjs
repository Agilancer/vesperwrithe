// The Bone Yards large C (roster in _large_a.mjs): the coffin hoist over an open grave, the two-wheeled hand hearse, the kirkyard watch-box.
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, ba, shade, post, beam, pole, cord, rope, bar, rivet, ring, padlock, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, slate,
  earthHeap, sod, turf, watchLantern, handBell, wheel, drape, H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, BN, DT, RU, GB, RB, AS, HL, FS, LS, CRM, BZ, CP, FL } from './_large_kit.mjs';

// a coffin lying side-on: elm sides with a raised lid moulding over them (the lid narrower than the sides, stepped back), a border of
// close-set upholstery studs, iron grips on drop hinges at head and foot, a base moulding run out past the sides (no plate on the side: it
// rides on the lid, out of sight); (x, y) top left of the lid, w x h
function coffin(img, x, y, w, h) { const lid = 5;
  for (let j = 0; j < lid; j++) { const ins = j < 2 ? 3 : j < 4 ? 1 : 0; for (let i = ins; i < w - ins; i++) img.px(x + i, y + j, WD[j === 0 ? 4 : j === 1 ? 3 : j === 2 ? 3 : j === 3 ? 2 : 1]); img.px(x + w - ins - 1, y + j, WD[j < 2 ? 4 : 3]); }
  for (let j = lid; j < h; j++) for (let i = 0; i < w; i++) { let t = 2; if (j === h - 1) t = 1; else if (i === w - 1) t = 3; else if (i === 0) t = 1; if (j > lid && j < h - 1 && H((x + i) >> 3, j >> 1, 4) > 0.84) t -= 1; img.px(x + i, y + j, WD[t]); }
  hl(img, x, h + y - 2, w, WD[1]);
  for (let i = 3; i < w - 2; i += 3) { img.px(x + i, y + lid + 1, I[4]); img.px(x + i, y + h - 3, I[3]); } for (let j = lid + 4; j < h - 4; j += 3) { img.px(x + 2, y + j, I[3]); img.px(x + w - 3, y + j, I[4]); }
  for (const gx of [x + 10, x + w - 18]) { rc(img, gx + 1, y + lid + 4, 2, 2, I[2]); rc(img, gx + 5, y + lid + 4, 2, 2, I[3]); hl(img, gx, y + lid + 7, 8, I[3]); hl(img, gx, y + lid + 8, 8, I[1]); img.px(gx, y + lid + 6, I[3]); img.px(gx + 7, y + lid + 6, I[4]); }
  // the base moulding: a plinth run out a pixel past the sides at head and foot
  hl(img, x - 1, y + h - 2, w + 2, WD[2]); hl(img, x - 1, y + h - 1, w + 2, WD[1]); img.px(x + w, y + h - 2, WD[3]); }

// ---------------------------------------------------------------- the coffin hoist
const hoist = () => mk(172, 136, (img) => {
  const yb = 135, ax = 88, ay = 22;
  // the spoil from the grave banked behind the left leg, the grave's lip, two putlog boards across it (seen end-on)
  earthHeap(img, 0, yb, 46, 24, (u) => Math.pow(Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.95), 0.7), { seed: 12, layers: [[99, DT, 3]], foot: [7, EA, 3], clods: 20 });
  for (let x = 46; x < 132; x++) { img.px(x, yb, DP[0]); img.px(x, yb - 1, DP[1]); if (x < 49 || x > 128) img.px(x, yb - 1, DT[2]); }
  for (const x of [58, 112]) { box(img, x, yb - 6, 9, 5, GB, 1, { hi: 2 }); hl(img, x, yb - 1, 9, GB[0]); }
  // the sheerlegs: two spars from iron shoes, crossed and lashed at the head
  pole(img, 30, yb - 2, ax + 3, ay - 10, GB, 2, 4); pole(img, 146, yb - 2, ax - 3, ay - 10, GB, 2, 4);
  for (const [x, y] of [[29, yb - 4], [143, yb - 4]]) { rc(img, x, y, 6, 4, I[2]); hl(img, x, y, 6, I[3]); }
  for (let j = -3; j < 5; j++) { hl(img, ax - 4 + (j % 2), ay + j - 2, 9, RB[j % 2 ? 2 : 3]); img.px(ax + 4 + (j % 2), ay + j - 2, RB[1]); }
  // the block: an iron-strapped wooden shell with its sheave, hung by a strop; a hook under it
  rope(img, ax - 1, ay + 3, ax - 1, ay + 9, RB, 2);
  box(img, ax - 5, ay + 10, 10, 16, WD, 2, { hi: 2 }); vl(img, ax - 5, ay + 10, 16, I[2]); vl(img, ax + 4, ay + 10, 16, I[3]); hl(img, ax - 5, ay + 10, 10, I[4]);
  for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; img.px(Math.round(ax + Math.cos(t) * 3), Math.round(ay + 18 + Math.sin(t) * 3), Math.cos(t) - Math.sin(t) > 0.4 ? I[4] : I[2]); } rc(img, ax - 1, ay + 17, 2, 2, I[3]);
  rc(img, ax - 1, ay + 26, 2, 3, I[3]); for (const [i, j] of [[0, 29], [0, 30], [-1, 31], [-2, 31], [-3, 30]]) img.px(ax + i, ay + j, I[3]); img.px(ax + 1, ay + 29, I[4]);
  // the fall: down from the sheave to the spreader, and its running end down the left leg to the windlass drum
  rope(img, ax - 1, ay + 31, ax - 1, 80, RB, 2);
  for (let s = 0; s <= 60; s++) { const t = s / 60, x = Math.round(ax - 4 - (ax - 4 - 50) * t), y = Math.round(ay + 16 + (96 - ay - 16) * t); img.px(x, y, RB[(s >> 1) % 2 ? 3 : 2]); }
  // the spreader bar with iron eyes, two slings down round the coffin
  beam(img, 52, 80, 74, 4, WD, 2, { seed: 9 }); for (const x of [54, 122]) { ring(img, x, 85, 2, I, 3); } ring(img, ax - 1, 79, 2, I, 3);
  for (const [x0, x1] of [[54, 60], [122, 116]]) for (let s = 0; s <= 20; s++) { const t = s / 20; img.px(Math.round(x0 + (x1 - x0) * t), Math.round(87 + 14 * t), RB[s % 3 ? 2 : 3]); }
  coffin(img, 52, 102, 74, 20);
  for (const x of [60, 116]) { for (let j = 101; j < 124; j++) img.px(x, j, RB[j % 3 ? 2 : 1]); hl(img, x - 1, 123, 3, RB[1]); }
  // the windlass lashed to the left leg: a ratchet wheel on the drum's end, a pawl dropped in its teeth, a crank with a turned handle
  const wx = 50, wy = 100;
  for (let j = -2; j < 3; j++) hl(img, wx - 6, wy + j + 8, 6, RB[j % 2 ? 2 : 3]);
  // the drum's end flange: a plain iron-bound wooden disc (its outline whole), the ratchet small on its face, teeth inside the flange
  for (let y = wy - 8; y <= wy + 8; y++) for (let x = wx - 8; x <= wx + 8; x++) { const d = Math.hypot(x + 0.5 - wx, y + 0.5 - wy), a = Math.atan2(y + 0.5 - wy, x + 0.5 - wx), tooth = ((a + Math.PI) / (Math.PI * 2) * 10) % 1 < 0.5, l = (x - wx) * 0.6 - (y - wy) * 0.8;
    if (d > 7.6) continue; img.px(x, y, d > 6.6 ? I[l > 2 ? 4 : l > -2 ? 3 : 2] : d > 4.8 ? WD[l > 2 ? 4 : l > -2 ? 3 : 2] : d > 3.6 ? (tooth ? I[l > 0 ? 4 : 3] : WD[1]) : I[l > 0 ? 3 : 2]); }
  rc(img, wx - 1, wy - 1, 2, 2, I[4]);
  for (let k = 0; k < 9; k++) { img.px(wx + 9 - k, wy - 12 + Math.round(k * 0.4), I[3]); img.px(wx + 9 - k, wy - 11 + Math.round(k * 0.4), I[1]); } rc(img, wx + 8, wy - 14, 3, 3, I[2]); img.px(wx + 1, wy - 8, I[4]);
  for (let k = 0; k < 13; k++) { img.px(wx + k, wy + k, I[3]); img.px(wx + k + 1, wy + k, I[2]); } pole(img, wx + 13, wy + 12, wx + 13, wy + 20, WD, 3, 3);
  // the guy from the head down to a stake on the right
  for (let s = 0; s <= 140; s++) { const t = s / 140, x = Math.round(ax + 4 + (166 - ax - 4) * t), y = Math.round(ay - 6 + (yb - 8 - ay + 6) * t + Math.sin(t * Math.PI) * 4); img.px(x, y, RB[(s >> 2) % 2 ? 2 : 3]); }
  pole(img, 163, yb, 168, yb - 12, WD, 3, 3); hl(img, 163, yb - 9, 5, RB[3]);
  turf(img, 0, yb, 46, { seed: 3 }); turf(img, 132, yb, 40, { seed: 8 });
  return []; });

// ---------------------------------------------------------------- the two-wheeled hand hearse
// a turned post: a column of rings and swells about cx from y0 to y1, w wide at its widest
function turnedPost(img, cx, y0, y1, w, R, b) { const L = y1 - y0, prof = [[0, w * 0.5], [3, w * 0.5], [3, w * 0.32], [L * 0.3, w * 0.32], [L * 0.3, w * 0.5], [L * 0.3 + 2, w * 0.5], [L * 0.3 + 2, w * 0.36], [L * 0.7, w * 0.36], [L * 0.7, w * 0.52], [L * 0.7 + 2, w * 0.52], [L * 0.7 + 2, w * 0.34], [L - 3, w * 0.34], [L - 3, w * 0.5], [L, w * 0.5]];
  shape(img, (s) => s.turn(cx, prof.map(([y, hw]) => [Math.round(y0 + y), hw]), 1), { 1: cy(R, b, { hi: 1 }) }); }
// a little turned urn finial on (cx, yb)
function urnFinial(img, cx, yb, R, b) { shape(img, (s) => s.turn(cx, [[yb - 9, 0.8], [yb - 8, 1.6], [yb - 7, 2.6], [yb - 5, 3.2], [yb - 3, 2.2], [yb - 2, 1.4], [yb - 1, 2.6], [yb, 2.6]], 1), { 1: cy(R, b, { hi: 1 }) }); }
const hearse = () => mk(176, 106, (img) => {
  const yb = 105;
  // the shafts out to the left, propped on a stand; a rear step
  for (let x = 2; x < 34; x++) { const y = 74 - Math.round((34 - x) * 0.12); img.px(x, y, WD[4]); img.px(x, y + 1, WD[3]); img.px(x, y + 2, WD[2]); } rc(img, 1, 70, 3, 3, I[3]);
  post(img, 8, 74, 3, 31, WD, 2, { seed: 2 }); rc(img, 6, 103, 7, 2, WD[1]);
  for (let j = 0; j < 12; j++) { img.px(152 + Math.round(j * 0.3), 74 + j, I[2]); img.px(153 + Math.round(j * 0.3), 74 + j, I[3]); } rc(img, 152, 86, 12, 2, I[3]); hl(img, 152, 86, 12, I[4]); vl(img, 163, 80, 6, I[3]); for (let i = 154; i < 163; i += 3) img.px(i, 87, I[1]);
  // the leaf springs over the axle with their shackles, the bed's sill beam
  for (let k = 0; k < 3; k++) for (let i = 0; i < 34 - k * 8; i++) { const x = 79 + k * 4 + i, t = (i + 0.5) / (34 - k * 8), y = 80 - Math.round(4 * Math.sin(t * Math.PI)) + k; img.px(x, y, I[k === 0 ? 4 : 3 - k]); }
  for (const x of [79, 112]) { rc(img, x, 74, 2, 6, I[3]); } rc(img, 94, 78, 4, 4, I[3]);
  // the bed: black-panelled oak on a sill, three raised panels with silvered mouldings
  beam(img, 28, 70, 124, 4, WD, 2, { seed: 5 });
  box(img, 30, 56, 120, 14, BK, 2, { hi: 1 }); for (const [x, w] of [[33, 36], [72, 36], [111, 36]]) { rc(img, x, 58, w, 10, BK[3]); hl(img, x, 58, w, GB[1]); vl(img, x, 58, 10, GB[0]); vl(img, x + w - 1, 58, 10, GB[2]); hl(img, x, 67, w, BK[1]); rc(img, x + 3, 60, w - 6, 6, BK[2]); hl(img, x + 3, 60, w - 6, BK[4]); }
  hl(img, 28, 55, 124, GB[2]); hl(img, 28, 56, 124, BK[1]);
  // the canopy: three turned posts, a cornice with a scalloped valance, a flat leaded roof edge, turned urn finials
  const posts = [33, 90, 147];
  for (let y = 18; y < 56; y++) for (let x = 34; x < 146; x++) { const k = Math.floor((x - 34) / 11), f = (x - 34) % 11, crest = 4 + Math.floor(H(k, 1, 4) * 3); img.px(x, y, y < 22 ? DP[0] : f === crest ? DP[2] : f === 0 ? DP[0] : DP[1]); } hl(img, 34, 53, 112, BK[0]);
  for (const x of [40, 52, 64, 76, 104, 116, 128, 140]) rc(img, x, 52, 4, 2, I[2]);                       // the coffin rollers on the bed floor
  for (const x of posts) turnedPost(img, x, 18, 56, 6, BK, 3);
  box(img, 28, 9, 124, 9, BK, 2, { hi: 2 }); hl(img, 28, 12, 124, GB[1]); hl(img, 28, 15, 124, GB[0]); for (let x = 32; x < 150; x += 12) rc(img, x, 13, 2, 2, GB[2]);
  box(img, 26, 6, 128, 3, I, 2, { hi: 1 });
  for (let x = 34; x < 146; x++) { const ph = (x - 34) % 8, d = ph < 1 || ph > 6 ? 0 : ph < 2 || ph > 5 ? 1 : 2; for (let j = 0; j <= d; j++) img.px(x, 18 + j, j === d ? BK[1] : BK[2]); }
  for (const x of [29, 151]) urnFinial(img, x, 5, BK, 3); urnFinial(img, 90, 5, BK, 3);
  // the curtains: black cloth hung from the cornice, gathered and tied back to each post with a cord, falling in folds to the bed
  for (const [px, dir] of [[33, 1], [90, -1], [90, 1], [147, -1]]) { for (let y = 21; y < 54; y++) { const tieY = 36, wAt = y < tieY ? Math.round(3 + (tieY - y) * 0.45) : y < tieY + 3 ? 3 : Math.round(3 + (y - tieY - 3) * 0.28);
      for (let i = 0; i < wAt; i++) { const X = px + (dir > 0 ? 3 + i : -3 - i), f = (i + (y >> 3)) % 3; img.px(X, y, BK[i === wAt - 1 ? 1 : f === 0 ? 3 : 2]); } }
    for (let i = -1; i < 4; i++) img.px(px + dir * (3 + i), 36, CP[1]); img.px(px + dir * 3, 37, CP[0]); }
  // the wheel (44 across) on its axle under the springs
  wheel(img, 96, 83, 22, { n: 14, R: WD, b: 3, nave: 5, fel: 4 });
  return []; });

// ---------------------------------------------------------------- the kirkyard watch-box
const watchBox = () => mk(72, 108, (img) => {
  const yb = 107, cx = 36, sp = 38, sill = 100;            // the arch springs at y = sp; he stands on the sill board at y = sill
  // the footing: a low knapped-flint plinth with a freestone cap (6 in all), keeping the box off the wet ground
  flintWall(img, 8, 104, 56, 4, { ch: 4, seed: 6, nw: 4, nwr: 3 }); ashlar(img, 6, 102, 60, 2, { b: 1, hi: 2, tool: false });
  // the box: oak frame, stiles with fielded panels, an arched frieze; the hood over it in lead with standing seams
  for (let y = 4; y < sill; y++) for (let x = 12; x < 60; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - sp, d = Math.hypot(dx, dy);
    if (y < sp && d > 24) continue; if (y < sp && d > 21) { const seam = Math.round(Math.atan2(dy, dx) * 9) % 2 === 0, l = dx * 0.6 - dy * 0.8; img.px(x, y, I[cl((d > 23 ? 3 : 2) + (l > 10 ? 1 : l < -6 ? -1 : 0) + (seam && d < 23.5 ? -1 : 0), 0, 5)]); continue; }
    if (y >= sp && (x < 14 || x > 57)) { img.px(x, y, I[x < 14 ? 2 : 4]); continue; }
    img.px(x, y, WD[2]); }
  for (let y = sp; y < sill; y++) { img.px(12, y, I[1]); img.px(13, y, I[2]); img.px(58, y, I[3]); img.px(59, y, I[4]); }
  // the stiles: framed, two fielded panels each side, lit on the right
  for (const [x0, w] of [[14, 8], [50, 8]]) { rc(img, x0, sp, w, sill - sp, WD[2]); vl(img, x0 + w - 1, sp, sill - sp, WD[3]); vl(img, x0, sp, sill - sp, WD[1]);
    for (const [py, ph] of [[sp + 4, 26], [sp + 34, 24]]) { rc(img, x0 + 2, py, w - 4, ph, WD[3]); hl(img, x0 + 2, py, w - 4, WD[4]); vl(img, x0 + w - 3, py + 1, ph - 1, WD[4]); vl(img, x0 + 2, py + 1, ph - 1, WD[2]); hl(img, x0 + 2, py + ph - 1, w - 4, WD[1]); } }
  // the arched frieze round the mouth (a moulded architrave), the keystone block, a lettered panel in the spandrel
  for (let y = sp - 24; y < sp + 1; y++) for (let x = 14; x < 58; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sp); if (d > 21 || d < 14) continue; const ring = d > 19.5 ? 3 : d > 16 ? 2 : d > 15 ? 4 : 1, l = (x - cx) * 0.6 - (y - sp) * 0.8; img.px(x, y, WD[cl(ring + (l > 8 ? 1 : 0), 0, 5)]); }
  box(img, cx - 3, sp - 22, 7, 6, WD, 3, { hi: 2 }); letters(img, cx - 2, sp - 20, 5, [4, 3], WD, 3, { lh: 2, seed: 4 });
  // the mouth: round-headed, 28 wide, 76 clear inside from the sill to its crown; dark within, a bench at the back, the Watch's cloak folded on it
  for (let y = sp - 15; y < sill; y++) for (let x = 22; x < 50; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sp); if (y < sp && d > 14) continue; img.px(x, y, y < sp - 10 || x < 24 ? DP[0] : DP[1]); }
  for (let y = sp - 10; y < sill; y += 9) hl(img, 26, y, 22, DP[0]);
  rc(img, 22, sill - 20, 28, 2, WD[2]); hl(img, 22, sill - 20, 28, WD[3]); vl(img, 24, sill - 18, 18, WD[1]); vl(img, 46, sill - 18, 18, WD[1]);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 14; i++) { if (j === 0 && (i < 1 || i > 12)) continue; img.px(30 + i, sill - 25 + j, CP[cl((j === 0 ? 2 : j === 4 ? 0 : 1) + (i > 10 && j < 3 ? 1 : 0) - (i % 5 === 0 && j > 0 ? 1 : 0), 0, 2)]); } hl(img, 31, sill - 23, 12, CP[0]);
  for (const y of [sp + 14, sp + 22]) { rc(img, 40, y, 3, 2, I[3]); img.px(42, y, I[4]); }
  // the sill board; the ball finial on the hood's crown
  rc(img, 20, sill, 32, 2, WD[3]); hl(img, 20, sill, 32, WD[4]); hl(img, 20, sill + 1, 32, WD[1]);
  shape(img, (s) => { s.rect(cx - 3, sp - 26, 7, 2, 1); s.ell(cx + 0.5, sp - 29.5, 3.5, 3.5, 2); }, { 1: bx(I, 3, { hi: 1 }), 2: { R: I, b: 3, mode: 'ball' } });
  // weather: rain marks off the hood
  for (const [x, l] of [[16, 6], [55, 9]]) for (let j = 0; j < l; j++) on(img, x, sp + 1 + j, WD[1]);
  turf(img, 0, yb, 72, { seed: 17 });
  return []; });

export const ITEMS = [
  lg('lg_coffin_hoist', 'A coffin hoist over an open grave: sheerlegs of two silvered spars on iron shoes, crossed and lashed at the head (113), an iron-strapped block with its sheave and hook, the fall down to a spreader bar and two slings round an elm coffin (iron grips, lead name plate) hanging over two putlog boards; the running end down to a windlass on the left leg (ratchet wheel, pawl, crank); a guy to a stake; the spoil banked behind', 'floor', hoist),
  lg('lg_hearse_cart', 'A two-wheeled hand hearse: a wheel of 44 with fourteen spokes on leaf springs and shackles, a black-panelled bed (47) with silvered mouldings and coffin rollers, a canopy on three turned posts with a scalloped valance, black curtains tied back with oxblood cords, urn finials; its shafts propped on a stand, a rear step', 'floor', hearse),
  lg('lg_watch_box', 'A kirkyard watch-box for guarding new graves: a panelled oak sentry box with a round-arched mouth (76 clear inside, on a 6 px plinth), its hood leaded with standing seams under a ball finial (91), an arched architrave with a lettered keystone, a bench inside with the Watch\'s oxblood cloak folded on it, on a knapped-flint footing', 'floor', watchBox),
];

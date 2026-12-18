// Thorn Conservatory parallax, part b (roster in _parallax_a.mjs): the potting range, the fernery, the vinery.
import * as P from './_parallax_kit.mjs';
const { W, strip, roofBand, plate, hang, farView, K, at, hash, pmod, lit, darken, GL, PI, E, Z } = P;
const { IR, RU, FS, DR, WD, LF, FN, BR, AL, HS, Dp, SK, TC, DW, RK } = K;

// ---- small things of the gardeners' trade ----------------------------------------------------------------------------------------------------------------------
// a clay pot, w across the rim, h tall: a rolled rim band (lit top), a tapering body lit at the right, its shadow side dark
export function pot(T, x, yb, w, h, o = {}) { const b = o.b ?? 0; for (let j = 0; j < h; j++) { const rim = j < 3, hw = rim ? w / 2 : w / 2 - 1 - (j - 3) * 0.18; for (let i = Math.round(-hw); i < Math.round(hw); i++) { const q = (i + 0.5) / hw;
      T.px(x + i, yb - h + j, at(TC, b + (rim ? (j === 0 ? 1 : 0) : 0) + (q > 0.45 ? 1 : q < -0.5 ? -1 : 0) - (j === 3 ? 1 : 0))); } } }
// a stack of nested pots, each showing its rim 4 px above the last, the stack leaning a little
export function potStack(T, x, yb, n, w, lean = 0, sd = 1) { for (let i = 0; i < n; i++) pot(T, Math.round(x + lean * i), yb - i * 4, w, 7 + (i === n - 1 ? 3 : 0), { b: hash(i, 1, sd) > 0.8 ? 1 : 0 }); }
// a sieve (garden riddle) hung on a peg: a deal rim seen a little from below, its mesh a grid of dark wire
function riddle(T, cx, cy, r) { for (let y = Math.floor(cy - r * 0.45) - 1; y <= cy + r * 0.45 + 1; y++) for (let x = cx - r - 1; x <= cx + r + 1; x++) { const d = Math.hypot((x + 0.5 - cx) / r, (y + 0.5 - cy) / (r * 0.45));
    if (d > 1.05) continue; if (d > 0.78) T.px(x, y, at(WD, (y < cy ? 3 : 1) + (x > cx + r * 0.5 ? 1 : 0))); else T.px(x, y, (pmod(x, 3) === 0 || pmod(y, 2) === 0) ? IR[1] : E.bark[0]); }
  for (let y = Math.floor(cy + r * 0.45); y < cy + r * 0.45 + 4; y++) for (let x = cx - r + 2; x < cx + r - 1; x++) T.px(x, y, at(WD, y === Math.floor(cy + r * 0.45) + 3 ? 0 : 2)); T.px(cx, cy - r * 0.45 - 2, IR[2]); T.px(cx, cy - r * 0.45 - 1, IR[1]); }
// a deal shelf on two iron brackets
function shelf(T, x0, x1, y) { for (let x = x0; x < x1; x++) { T.px(x, y, at(WD, 3)); T.px(x, y + 1, at(WD, 2)); T.px(x, y + 2, at(WD, 1)); T.px(x, y + 3, E.bark[0]); }
  for (const bx of [x0 + 6, x1 - 8]) { T.vline(bx, y + 4, y + 12, IR[1]); K.line(T, bx, y + 12, bx + 8, y + 4, IR[2]); T.hline(bx, bx + 8, y + 4, IR[1]); } }
// a galvanised watering can: a drum, a long spout raked up to a rose, a hoop handle
function can(T, x, yb) { for (let y = yb - 14; y < yb; y++) for (let i = 0; i < 16; i++) T.px(x + i, y, at(IR, (i === 0 ? 1 : i > 11 ? 4 : 3) - (y === yb - 1 ? 1 : 0) - (pmod(y - yb, 5) === 0 ? 1 : 0)));
  K.line(T, x + 15, yb - 4, x + 27, yb - 18, IR[3]); K.line(T, x + 15, yb - 3, x + 27, yb - 17, IR[2]); T.rect(x + 26, yb - 21, 3, 4, IR[4]); T.px(x + 26, yb - 21, IR[5]);
  for (let a = 0; a <= 16; a++) { const t = Math.PI * a / 16; T.px(x + 8 - Math.cos(t) * 7, yb - 14 - Math.sin(t) * 6, at(IR, Math.cos(t) < 0 ? 4 : 2)); } }

// ---- the potting range ---------------------------------------------------------------------------------------------------------------------------------------------
function potting(T, H) { const yb = H, cb = 22, by = yb - 30;
  // the shed's boarded ceiling on joists (dark); its back wall upright match-boarding, tarred black, nailed to rails behind
  for (let y = 0; y < cb; y++) for (let x = 0; x < W; x++) { const j = pmod(y, 6); T.px(x, y, j === 5 ? E.wood[0] : at(WD, j === 0 ? 1 : 0)); }
  for (let x = 0; x < W; x += 64) for (let y = 0; y < cb + 4; y++) for (let i = 0; i < 8; i++) T.px(x + i, y, at(WD, i === 0 ? 0 : i === 7 ? 3 : y === cb + 3 ? 0 : 2));
  P.tarBoards(T, 0, cb, W, yb, { seed: 111, rails: [cb + 12, 112, yb - 16] }); for (let x = 0; x < W; x++) T.px(x, cb, E.bark[0]);
  // a window into the glass next door: a deal frame, four lights, and through them the house's green with a palm crown pressing on it
  const wx = 384, wy = 52, ww = 56, wh = 44;
  { const B = new P.Cv(W, T.h, true); K.night(B, wx, wy, wx + ww, wy + wh, { top: 2.4, bot: 3.2, hard: true }); K.palm(B, wx + 36, wy + wh + 60, { h: 84, lean: -6, n: 9, L: 40, seed: 113 }); darken(B, 1);
    for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) T.px(x, y, B.get(x, y)); }
  K.glazing(T, wx, wy, wx + ww, wy + wh, { xs: [wx + 26], ys: [wy + 20], bw: 4, th: 4, lap: 10, seed: 115, footRust: false, fog: () => 1.2, runs: true, glint: 0.4 });
  for (let y = wy - 4; y < wy + wh + 4; y++) for (let x = wx - 4; x < wx + ww + 4; x++) if (x < wx || x >= wx + ww || y < wy || y >= wy + wh) T.px(x, y, at(WD, (y < wy ? 3 : 2) + (x >= wx + ww ? 1 : 0) - (y >= wy + wh ? 1 : 0)));
  for (let y = wy; y < wy + wh; y++) for (let x = wx + 26; x < wx + 30; x++) T.px(x, y, at(WD, x === wx + 29 ? 3 : 2)); for (let x = wx; x < wx + ww; x++) for (let y = wy + 20; y < wy + 24; y++) T.px(x, y, at(WD, y === wy + 20 ? 3 : 1));
  for (let x = wx - 6; x < wx + ww + 6; x++) { T.px(x, wy + wh + 4, at(WD, 3)); T.px(x, wy + wh + 5, at(WD, 2)); T.px(x, wy + wh + 6, E.bark[0]); }
  // pegs with riddles, a coil of bast on a nail, the gardeners' little hand bell on a bracket (the castle's device, used)
  for (const [x, r] of [[60, 11], [92, 9], [236, 12]]) riddle(T, x, 62, r);
  { const bx = 470; T.hline(bx - 2, bx + 8, 58, IR[2]); T.vline(bx - 2, 58, 66, IR[1]); K.line(T, bx - 2, 66, bx + 6, 58, IR[1]); T.vline(bx + 6, 59, 61, IR[1]); K.bell(T, bx + 6, 62, 8); }
  { const bx = 150; for (let j = 0; j < 22; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) <= 2 + (j > 3 && j < 16 ? 1 : 0) && hash(i + 9, j >> 1, 125) > 0.15) T.px(bx + i + (j > 12 ? Math.round((j - 12) * 0.2 * Math.sign(i)) : 0), 56 + j, at(DW, (i > 0 ? 3 : 2) - (pmod(i + j, 3) === 0 ? 1 : 0))); T.hline(bx - 3, bx + 3, 60, E.bark[1]); T.px(bx, 54, IR[2]); T.px(bx, 55, IR[1]); }
  // two shelves of seed pans and pots, the potting bench under them: a thick top, a deal front, the soil heap on it, a sieve, a seed tray, stacks of pots
  shelf(T, 20, 330, 96); shelf(T, 20, 330, 128);
  for (let x = 28; x < 320; x += 14 + Math.floor(hash(x, 1, 117) * 8)) { const k = hash(x, 2, 117); if (k < 0.45) pot(T, x, 96, 10, 8); else if (k < 0.75) potStack(T, x, 96, 2 + Math.floor(hash(x, 3, 117) * 2), 9, 0.3, x); else { for (let i = -10; i < 10; i++) { T.px(x + i, 92, at(WD, 2)); T.px(x + i, 93, at(WD, 1)); T.px(x + i, 94, at(WD, 1)); T.px(x + i, 95, E.wood[0]); } for (let i = -8; i < 8; i += 3) K.leaflet(T, x + i, 92, -Math.PI / 2 - 0.3, 3, 1, LF, { b: 1 }); x += 8; } }
  for (let x = 32; x < 320; x += 20 + Math.floor(hash(x, 4, 117) * 10)) { if (hash(x, 5, 117) < 0.5) potStack(T, x, 128, 3 + Math.floor(hash(x, 6, 117) * 3), 12, (hash(x, 7, 117) - 0.5) * 0.8, x); else pot(T, x, 128, 14, 11); }
  for (let x = 8; x < 360; x++) { T.px(x, by, at(WD, 4)); T.px(x, by + 1, at(WD, 3)); T.px(x, by + 2, at(WD, 2)); T.px(x, by + 3, at(WD, 2)); T.px(x, by + 4, E.wood[0]); for (let y = by + 5; y < by + 12; y++) T.px(x, y, at(WD, pmod(x, 48) === 0 ? 0 : 1)); }
  for (const lx of [10, 120, 240, 352]) for (let y = by + 12; y < yb; y++) for (let i = 0; i < 5; i++) T.px(lx + i, y, at(WD, i === 0 ? 0 : i === 4 ? 2 : 1));
  for (let i = 0; i < 60; i++) { const hx = 150 + i, hh = Math.round(12 * Math.sin(Math.PI * i / 60) + hash(i >> 1, 1, 119) * 2); for (let j = 0; j < hh; j++) T.px(hx, by - 1 - j, at(E.earth, j === hh - 1 ? 3 : hash(hx >> 1, j >> 1, 119) > 0.7 ? 2 : 1)); }
  riddle(T, 236, by - 5, 14); for (let i = 0; i < 34; i++) for (let j = 0; j < 5; j++) T.px(42 + i, by - 5 + j, at(WD, j === 0 ? 3 : i === 33 ? 2 : 1)); for (let i = 0; i < 34; i += 4) K.leaflet(T, 44 + i, by - 5, -Math.PI / 2 - 0.4, 4, 1.2, LF, { b: 2 });
  for (const [x, n, l] of [[100, 5, 0.4], [300, 4, -0.3], [330, 6, 0.2]]) potStack(T, x, by - 1, n, 12, l, x);
  // under the bench: pots lying in rows, a sack, the can; in the bay to the right, a barrow of soil and a heap of crocks
  for (let x = 30; x < 110; x += 12) potStack(T, x, yb - 1, 3, 10, 0, x); for (let y = yb - 22; y < yb; y++) for (let x = 130; x < 166; x++) { const q = (x - 148) / 18, top = yb - 22 + Math.round(Math.abs(q) ** 2 * 6); if (y < top) continue; T.px(x, y, at(DW, (q > 0.3 ? 3 : 2) - (y === top ? 0 : 0) - (hash(x >> 1, y >> 2, 121) > 0.8 ? 1 : 0))); }
  can(T, 190, yb); for (let x = 260; x < 340; x += 9) potStack(T, x, yb - 1, 2, 9, 0, x + 1);
  for (let i = 0; i < 40; i++) { const x = 400 + i, hh = Math.round(10 * Math.sin(Math.PI * i / 40)); for (let j = 0; j < hh; j++) T.px(x, yb - 1 - j, hash(x >> 1, j >> 1, 123) > 0.5 ? at(TC, hash(x, j, 123) > 0.6 ? 2 : 1) : E.bark[1]); }
  for (let x = 0; x < W; x++) T.px(x, yb - 1, at(E.earth, 1)); }

// ---- the fernery ---------------------------------------------------------------------------------------------------------------------------------------------------
// a hart's-tongue fern: strap fronds, glossy, arching out of a crevice
function hartsTongue(T, x, y, sd, dir = 0) { for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + dir + (hash(i, 1, sd) - 0.5) * 2.4, L = 9 + hash(i, 2, sd) * 7; K.leaflet(T, x + (hash(i, 3, sd) - 0.5) * 3, y, a + (a > -Math.PI / 2 ? 0.35 : -0.35), L, 2.2, FN, { b: 2 + (i % 3 === 0 ? 1 : 0) }); } }
function fernery(T, H) { const yb = H, rb = 40, pool0 = 168, pool1 = 352, py = yb - 12;
  roofBand(T, 0, rb, { p: 32, purlins: [14, 28], seed: 131, fog: (x, y) => 2 + y / rb * 1.2, max: 6 });
  // the rock: Pulhamite cement rock in bedded strata from the floor to the plate, two grotto recesses (ragged mouths, dark inside), ledges of moss
  const caves = [[100, 158, 40, 46, 1], [420, 176, 28, 34, 2]], wob = (x, y, s) => 1 + (P.fb(x * 2 + y, 200 + s) - 0.5) * 0.3;
  const inCave = (x, y) => caves.some(([cx, cy, rw, rh, s]) => { const dx = (pmod(x - cx + 256, W) - 256) / rw, dy = (y - cy) / rh; if (dy >= 1) return false; const r = dy > 0 ? Math.abs(dx) : Math.hypot(dx, dy * 1.1); return r < wob(x, y, s); });
  P.strata(T, () => true, rb + 6, yb, { bed: 26, seed: 133 });
  plate(T, rb, RK);
  // the recesses: the same rock set back in shadow, deepest under the overhang of the lip, a lit lip where the rock turns in
  for (const [cx, cy, rw, rh] of caves) for (let y = cy - rh - 4; y < cy + rh; y++) for (let x = cx - rw - 6; x < cx + rw + 6; x++) { if (!inCave(x, y)) continue; let up = 0; while (up < 12 && inCave(x, y - up - 1)) up++; let side = 0; while (side < 6 && inCave(x - side - 1, y) && inCave(x + side + 1, y)) side++;
    const c = T.get(x, y); T.px(x, y, up < 3 ? E.bark[0] : up < 8 ? lit(c, -3) : side < 3 ? lit(c, -3) : lit(c, -2)); }
  for (const [cx, cy, rw, rh] of caves) for (let y = cy - rh - 6; y < cy + rh; y++) for (let x = cx - rw - 6; x < cx + rw + 6; x++) if (!inCave(x, y) && inCave(x, y + 1)) { T.px(x, y, at(RK, 3)); T.px(x, y - 1, at(RK, 2)); }
  // the cascade: a lip of rock, a sheet of water down two threads into the pool, the pool with its stone kerb and ripples, wet rock round it darker
  for (let y = 96; y < py; y++) for (const [x, ph] of [[258, 0], [261, 3]]) { const c = pmod(y + ph, 7) < 2 ? E.water[3] : E.water[2]; T.px(x, y, c); T.px(x + 1, y, pmod(y + ph, 5) === 0 ? E.ice[2] : E.water[1]); }
  for (let x = 252; x < 270; x++) { T.px(x, 95, at(RK, 3)); T.px(x, 96, at(RK, 1)); }
  for (let y = 100; y < py; y++) for (let x = 248; x < 274; x++) { if (x >= 258 && x <= 262) continue; const c = T.get(x, y); if (RK.includes(c) && hash(x >> 1, y >> 2, 135) > 0.45) T.px(x, y, lit(c, -1)); }
  for (let x = pool0; x < pool1; x++) { for (let y = py; y < yb - 3; y++) T.px(x, y, y === py ? (hash(x >> 2, 1, 137) > 0.6 ? E.water[3] : E.water[2]) : E.water[y < py + 3 ? 1 : 0]);
    if (x > 238 && x < 282 && pmod(x, 6) < 3) T.px(x, py + 2, E.water[2]); for (let y = yb - 3; y < yb; y++) T.px(x, y, at(RK, y === yb - 3 ? 3 : 1)); }
  for (const x0 of [pool0 - 4, pool1]) for (let y = py - 2; y < yb; y++) for (let i = 0; i < 4; i++) T.px(x0 + i, y, at(RK, y === py - 2 ? 3 : i === 3 ? 2 : 1));
  for (let x = 0; x < W; x++) if (x < pool0 - 4 || x >= pool1 + 4) { for (let y = yb - 4; y < yb; y++) T.px(x, y, y === yb - 4 ? AL[2] : at(E.earth, hash(x >> 1, y, 139) > 0.7 ? 2 : 1)); }
  // drips off the recess lips
  for (const [cx, cy, rw, rh] of caves) { K.drip(T, cx + Math.round(rw * 0.3), cy - rh + 4, cy - rh + 22); K.drip(T, cx - Math.round(rw * 0.4), cy - rh + 10, cy - rh + 18); }
  // ferns: shuttlecocks on the ledges, hanging ferns out of the cracks, hart's-tongue in the crevices, mosses at the pool, a tree fern in the corner
  K.treeFern(T, 480, yb - 3, { h: 104, L: 48, n: 11, seed: 141, dim: 1 }); K.treeFern(T, 30, yb - 3, { h: 70, L: 40, n: 10, seed: 142, dim: 1 });
  for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 1, 143) * W), y = rb + 24 + Math.floor(hash(i, 2, 143) * (py - rb - 40)); if (inCave(x, y) || inCave(x, y + 6) || Math.abs(x - 260) < 16) continue; const k = hash(i, 3, 143);
    if (k < 0.45) K.fern(T, x, y, { n: 6, L: 10 + Math.floor(hash(i, 4, 143) * 8), seed: 150 + i }); else if (k < 0.75) hartsTongue(T, x, y, 160 + i, (hash(i, 5, 143) - 0.5) * 1.4); else K.fern(T, x, y, { n: 5, L: 12, seed: 170 + i, dir: hash(i, 6, 143) > 0.5 ? 1 : -1 }); }
  for (const [cx, cy, rw, rh] of caves) { K.fern(T, cx - rw + 6, cy + rh - 2, { n: 6, L: 14, seed: cx, dim: 1 }); hartsTongue(T, cx + rw - 8, cy + rh - 1, cx + 1); K.fern(T, cx, cy - rh + 2, { n: 5, L: 12, seed: cx + 2, dir: 1 }); }
  for (const x of [190, 216, 300, 330]) K.fern(T, x, py - 1, { n: 7, L: 14, seed: x }); for (const x of [120, 400, 444]) hartsTongue(T, x, yb - 4, x); }

// ---- the vinery ------------------------------------------------------------------------------------------------------------------------------------------------------
// a dead vine leaf: five-lobed, curled, brown going black
function vineLeaf(T, x, y, s, sd) { const R = [E.bark[1], E.bark[2], Z.ragB[1], Z.ragB[2]]; for (let j = -s; j <= s; j++) for (let i = -s; i <= s; i++) { const a = Math.atan2(j, i), r = Math.hypot(i, j), lobe = s * (0.7 + 0.3 * Math.abs(Math.cos(a * 2.5 + sd))); if (r > lobe || (j > s * 0.3 && Math.abs(i) < 1)) continue; T.px(x + i, y + j, at(R, (i - j > 0 ? 2 : 1) + (hash(i, j, sd) > 0.85 ? -1 : 0))); }
  T.px(x, y - s - 1, E.bark[1]); }
// a shrivelled bunch: a hanging cone of dried berries (dark, a pale bloom on a few), its stalk
function bunch(T, x, y, L, sd) { T.vline(x, y, y + 3, E.bark[2]); for (let j = 0; j < L; j++) { const hw = Math.max(0.6, (1 - j / L) * L * 0.32); for (let i = Math.round(-hw); i <= Math.round(hw); i += 2) { const bx = x + i + (j % 2), by = y + 3 + j; if (hash(bx, by, sd) < 0.2) continue; T.px(bx, by, hash(bx, by, sd + 1) > 0.8 ? Z.rot[1] : Z.rot[0]); if (hash(bx, by, sd + 2) > 0.85) T.px(bx, by, E.sky[3]); } } }
function vinery(T, H) { const yb = H, rb = 46, wy = rb + 6;
  roofBand(T, 0, rb, { p: 64, purlins: [15, 30], seed: 181, fog: (x, y) => 1 + y / rb, holes: [[300, 22, 8]], top: 0.9, bot: 2.3 });
  // the back wall: garden brick, limewashed long ago (a cold grey wash), the wash flaking off in sheets (lighter where it holds), green at the foot
  K.brick(T, 0, wy, W, yb, { yb, seed: 183, tile: true, damp: 8 });
  for (let y = wy; y < yb - 8; y++) for (let x = 0; x < W; x++) { const v = P.fb2(x, y, 185, 10) * 0.55 + P.fb2(x, y, 186, 5) * 0.45, th = 0.3 + ((y - wy) / (yb - wy)) ** 3 * 0.08; if (v < th) { if (v > th - 0.03) T.px(x, y, E.bark[1]); continue; } const c = T.get(x, y), joint = c === E.bark[1];
    T.px(x, y, joint ? Z.helm[0] : v > th + 0.03 ? (hash(x >> 2, y >> 1, 187) > 0.9 ? Z.helm[0] : Z.helm[1]) : Z.helm[2]); }
  plate(T, rb);
  // the wires on the wall (on vine eyes at no fixed pitch, one span snapped where a rod tore away), the pipes at the foot
  P.vineWires(T, [84, 108, 132, 156, 180], { seed: 188, gaps: [38, 86], broken: [0, 6], shade: E.stone[1] });
  K.pipes(T, 0, W, yb - 22, { n: 2, p: 64, cp: 128, coff: 50, chairH: 6, seed: 189 });
  // the rods: four old vines, none alike: each stem gnarled out of the border, taken up the wall and along under the rafters, spurs knuckled on it with
  // the dead canes of the last year left on them, the shrivelled bunches still hanging, a few dead leaves; one cut back to a sawn stump with a thin new
  // shoot, one torn off its wires and hanging in a loop to the ground
  for (const [rx, kind, g] of [[40, 'full', 7], [158, 'cut', 6], [262, 'full', 8.5], [396, 'down', 6.5]]) { const sd = rx;
    const Pt = kind === 'cut' ? [[rx, yb], [rx + 2, yb - 30], [rx - 1, yb - 64]] : kind === 'down' ? [[rx, yb], [rx + 2, yb - 40], [rx - 1, yb - 96], [rx + 10, yb - 128], [rx + 34, yb - 130], [rx + 52, yb - 100], [rx + 60, yb - 56], [rx + 70, yb - 12]] : [[rx, yb], [rx + 2, yb - 40], [rx - 2, yb - 80], [rx + 1, yb - 120], [rx, rb + 10], [rx + 2, rb + 2]];
    const KP = K.kink(Pt, sd, 1.6), S0 = K.walk(KP, 1); K.tube(T, KP, (t) => kind === 'cut' ? g - t * 1.2 : kind === 'down' ? Math.max(1.4, g - t * 4.6) : g - t * 2.5, K.DW, { b: 1, hi: 1, edge: 0.4 });
    if (kind === 'cut') { const [tx, ty] = S0[S0.length - 1]; for (let i = -2; i <= 2; i++) { T.px(tx + i, ty - 1, DW[i > 0 ? 4 : 3]); T.px(tx + i, ty, DW[2]); } K.tube(T, K.qbez([tx - 2, ty + 6], [tx - 12, ty - 6], [tx - 8, ty - 26], 12), (t) => 1.6 - t * 0.6, K.DW, { b: 1, hi: 1 }); vineLeaf(T, tx - 8, ty - 24, 3, sd + 7); }
    const step = kind === 'down' ? 10 : 12; for (let k = 14; k < S0.length - (kind === 'cut' ? 4 : 8); k += step + Math.floor(hash(k, 1, sd) * 5)) { const [x, y] = S0[k], s2 = (k / 13 | 0) % 2 ? 1 : -1; T.rect(x + s2 * 3 - 1, y - 1, 3, 3, DW[1]); T.px(x + s2 * 3, y - 1, DW[3]);
      if (hash(k, 2, sd) < (kind === 'down' ? 0.5 : 0.7)) { const L = 14 + hash(k, 3, sd) * 22, droop = kind === 'down' && y > yb - 120 ? 14 : 0, P1 = K.qbez([x + s2 * 3, y], [x + s2 * L * 0.6, y - 6 + droop], [x + s2 * L, y + 4 + hash(k, 4, sd) * 6 + droop * 1.5], 10); K.tube(T, P1, 1.6, K.DW, { b: 1, hi: 1 });
        const [ex, ey] = P1[6]; if (hash(k, 5, sd) < 0.45) bunch(T, Math.round(ex), Math.round(ey) + 1, 9 + Math.floor(hash(k, 6, sd) * 6), sd + k); else if (hash(k, 7, sd) < 0.6) vineLeaf(T, Math.round(P1[10][0]), Math.round(P1[10][1]) + 4, 4, k + sd); } } }
  // a briar cane come in at the broken pane over it all, and the border at the foot
  hang(T, 300, 26, 100, { seed: 191, dx: -16, leaves: 5 }); hang(T, 304, 28, 64, { seed: 192, dx: 12, leaves: 3 });
  for (let x = 0; x < W; x++) for (let y = yb - 4; y < yb; y++) T.px(x, y, y === yb - 4 ? at(E.earth, 3) : at(E.earth, hash(x >> 1, y, 193) > 0.75 ? 2 : 1)); }

export const ITEMS = [
  { k: 'par_potting_range', title: 'Potting range: tarred upright boarding, bench, stacked pots, riddles, window into the glass', paint: strip(208, potting) },
  { k: 'par_fernery', title: 'Fernery: Pulhamite rock, grottoes, cascade, ferns', paint: strip(224, fernery) },
  { k: 'par_vinery', title: 'Vinery: limewashed wall, four old rods (one cut back, one torn down), shrivelled bunches', paint: strip(224, vinery) },
];

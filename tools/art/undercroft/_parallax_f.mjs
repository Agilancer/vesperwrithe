// The Undercroft's parallax strips, part F (the owner's raised count). ROSTER
//   tasting_hall   224 opaque  plank counter with pewter tankards, tankards hung on hooks, slate price boards, benches, a decanter, a candle
//   still_room     224 opaque  three copper pot-stills on brick furnaces with fire doors, swan-neck pipes into a worm tub
//   crate_wall     208 opaque  a wall of stacked slatted crates packed with straw and bottle necks, stencilled bells, a tallying slate
//   pickle_shelves 224 opaque  shelves of big preserving jars: green, amber and red glass, cloth lids tied down, a ladder-step
//   floor_clutter  160 alpha   leaning ladders, brooms, buckets, a mop and a barrow in near-black silhouette
//   chain_hooks    208 alpha   a vault beam hung with chains, S-hooks, a block-and-tackle and empty gambrels
import { bottle } from "./_bgobj_kit.mjs";
import { Tx, W, E, hash, at, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Ea, Bz, Bn, Rg, Mb, Mi, pool, beam, post, brace, inside, flame, chainV, flemish, barrel, sack, crock, candle, lantern, chalk, Gn, ladder, hoopFace, rim, floorLine, darkFloor, stain, bellBig, jug, plaster } from './_parallax_kit.mjs';
const slate = (T, x, y, w, h, n) => { T.rect(x - 1, y - 1, w + 2, h + 2, at(Wd, 2)); T.rect(x, y, w, h, at(Dp, 1)); chalk(T, x + 2, y + 3, n, at(Bn, 1.6)); };
const tank = (T, x, yb, h = 9, R = Mi, b = 2) => { for (let j = 0; j < h; j++) { const hw = 3 + (j > h / 2 ? 1 : 0); for (let i = -hw; i <= hw; i++) T.px(x + i, yb - h + j, at(R, b + (i > hw * 0.3 ? 1 : i < -hw * 0.5 ? -0.8 : 0))); } T.rect(x - 6, yb - h + 2, 2, h - 4, at(R, b - 0.5)); };

export function tastingHall() { const H = 224, T = new Tx(H), FL = 212;
  flemish(T, 0, 0, W, H, Ea, 2.2, { seed: 14 }); T.map(0, 0, W, 80, (c) => lit(c, -1));
  for (let k = 0; k < 4; k++) { const x0 = 128 * k + 8; // a hook rail with tankards, and a slate board
    T.rect(x0, 60, 100, 4, at(Wd, 3)); T.rect(x0, 60, 100, 1, at(Wd, 4)); for (let i = 0; i < 5; i++) { const hx = x0 + 10 + i * 20; T.rect(hx, 64, 2, 5, at(Ir, 3)); tank(T, hx, 80 + (i % 2) * 2, 9, Mi, 1.6 + (i % 3) * 0.4); }
    slate(T, x0 + 20, 100, 50, 30, 4 + k); chalk(T, x0 + 24, 118, 3); }
  // the counter: a slab top on trestle legs at belt height, cloth runner, tankards, a decanter and a cut cheese; benches beyond
  T.rect(0, FL - 40, W, 6, at(Wd, 3.6)); T.rect(0, FL - 40, W, 1, at(Wd, 4.8)); T.rect(0, FL - 35, W, 1, at(Wd, 1)); for (let x = 20; x < W; x += 96) { T.rect(x, FL - 34, 8, 34, at(Wd, 2.6)); T.rect(x + 6, FL - 34, 2, 34, at(Wd, 3.4)); } T.rect(0, FL - 14, W, 3, at(Wd, 2.4));
  for (let x = 30; x < W; x += 64) { T.rect(x, FL - 41, 44, 2, at(CP, 1.6)); const k = (x >> 6) % 3; if (k === 0) { tank(T, x + 8, FL - 41, 9, Mi, 2); tank(T, x + 24, FL - 41, 9, Mi, 1.6); } if (k === 1) { jug(T, x + 14, FL - 41, 12, 20, E.glass, 1.8); T.rect(x + 30, FL - 49, 10, 8, at(Gd, 1)); } if (k === 2) { T.ellipse(x + 20, FL - 46, 12, 5, (xx, yy, u, v) => (v > 0.2 ? 0 : at(Gd, 1.4 + (u > 0.2 ? 0.6 : 0)))); candle(T, x + 38, FL - 41, 5, 4); pool(T, x + 38, FL - 50, 22, 22, 2, { up: 1 }); } }
  T.rect(0, 0, W, 6, at(Wd, 2.6)); floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

export function stillRoom() { const H = 224, T = new Tx(H), FL = 212;
  flemish(T, 0, 0, W, H, Hl, 2, { seed: 24 }); T.map(0, 0, W, 90, (c) => lit(c, -1));
  const worm = [60, 200, 340, 470]; void worm;
  for (const [k, cx] of [[0, 66], [1, 236], [2, 420]].map(([a, b]) => [a, b])) { const r = 30 + k * 4; // brick furnace with an arched fire door, the pot above, a long swan neck rising and bending over
    for (let j = 0; j < 56; j++) for (let i = -r - 6; i < r + 6; i++) { const t = 2.6 + (i > r * 0.5 ? 0.8 : i < -r * 0.6 ? -0.8 : 0) + (j % 4 === 3 ? -1 : 0) + (((i + 99) >> 3) + (j >> 2)) % 2 * 0.4; T.px(cx + i, FL - 56 + j, at(Hl, t)); }
    T.rect(cx - 14, FL - 34, 28, 34, at(Ir, 1.4)); T.ellipse(cx, FL - 34, 14, 10, (x, y, u, v) => (v > 0 ? 0 : at(Ir, 1.4))); for (let j = 0; j < 26; j++) for (let i = -10; i < 10; i++) T.px(cx + i, FL - 26 + j, at(E.flame, 0.6 + (j > 14 ? 0.8 : 0) + (hash(i, j, k) < 0.2 ? 1 : 0))); flame(T, cx, FL - 16, 8, 2);
    T.ellipse(cx, FL - 56 - r * 0.9, r, r * 0.95, (x, y, u, v) => at(Bz, 3 + (u * 0.5 - v * 0.7 > 0.3 ? 1.4 : u * 0.5 - v * 0.7 < -0.3 ? -1 : 0.2) + (Math.abs(v + 0.1) < 0.03 ? -0.8 : 0)));
    T.rect(cx - r * 0.5, FL - 56 - r * 1.8, r, 8, at(Bz, 3)); T.rect(cx - r * 0.5, FL - 56 - r * 1.8, r, 1, at(Bz, 4.4)); T.rect(cx - 8, FL - 56 - r * 1.8 - 14, 16, 14, at(Bz, 3)); T.line(cx + 6, FL - 56 - r * 1.8 - 14, cx + 70, FL - 56 - r * 1.8 - 24, at(Bz, 3.6)); T.line(cx + 6, FL - 56 - r * 1.8 - 13, cx + 70, FL - 56 - r * 1.8 - 23, at(Bz, 2.6)); T.rect(cx + 68, FL - 56 - r * 1.8 - 24, 3, 70, at(Bz, 3)); barrel(T, cx + 52, FL - 40, 34, 40, { R: Wd, b: 2.2, seed: k }); T.rect(cx + 68, FL - 56 - r * 1.8 + 40, 3, 20, at(Bz, 2.6)); pool(T, cx, FL - 20, 46, 40, 3, { up: 1 }); }
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

export function crateWall() { const H = 208, T = new Tx(H), FL = 200;
  flemish(T, 0, 0, W, H, Ea, 1.6, { seed: 33 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 70 ? -1 : 0));
  const cols = [[4, 120, 5], [140, 100, 4], [250, 130, 6], [392, 116, 5]];
  cols.forEach(([x0, w, rows], ci) => { for (let r = 0; r < rows; r++) { const ch = 30, y = FL - (r + 1) * ch; let x = x0 + (r & 1 ? 12 : 0); while (x + 40 <= x0 + w + 6) { const cw = hash(x, r, ci) < 0.5 ? 56 : 40; if (x + cw > x0 + w + 10) break;
      T.rect(x, y, cw, ch - 1, at(Wd, 2.2)); for (let j = 4; j < ch - 6; j += 6) { T.rect(x + 3, y + j, cw - 6, 4, at(Dp, 0.8)); } for (let i = 4; i < cw - 5; i += 5) { const g = hash(i, r + x, 4); if (g < 0.5) { T.rect(x + i, y + 6 + (g * 10 | 0), 2, 5, at(Gd, 1.2)); } else { T.rect(x + i, y + 12, 3, 10, at(Gn, 1.4)); T.rect(x + i, y + 12, 1, 10, at(Gn, 0.6)); T.rect(x + i + 2, y + 13, 1, 8, at(Gn, 3)); T.rect(x + i + 1, y + 9, 2, 4, at(Gn, 1.8)); T.rect(x + i + 1, y + 8, 2, 1, at(Gd, 2)); } }
      for (const sx of [0, cw - 4]) T.rect(x + sx, y, 4, ch - 1, at(Wd, 2.8 + (sx ? 0.8 : -0.4))); T.rect(x, y, cw, 2, at(Wd, 4)); T.rect(x, y + ch - 2, cw, 1, at(Wd, 1)); if (hash(x, r, 8) < 0.4) bellBig(T, x + (cw >> 1), y + 11, 8, CP, 1.6); x += cw + 2; } } });
  slate(T, 118, 40, 26, 18, 5); slate(T, 238, 60, 22, 16, 3); lantern(T, 372, 30, { len: 24, h: 9, w: 7 }); pool(T, 372, 48, 36, 40, 2, { up: 1 });
  T.rect(0, 0, W, 6, at(Wd, 2.6)); floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

export function pickleShelves() { const H = 224, T = new Tx(H), FL = 214;
  flemish(T, 0, 0, W, H, Hl, 2, { seed: 44 }); T.map(0, 0, W, 70, (c) => lit(c, -1));
  const sh = [46, 78, 110, 142, 174, FL - 4]; const glass = [[Gn, 0.8], [Gd, 0.3], [E.carpet, 0.4], [E.glass, 0.5]];
  for (const [bx0, bx1] of [[0, 164], [180, 340], [352, 512]]) { post(T, bx0 - 4, 24, FL + 4, 9, Wd, 3); post(T, bx1 - 5, 24, FL + 4, 9, Wd, 3); for (const y of sh) { T.rect(bx0 - 4, y, bx1 - bx0 + 8, 4, at(Wd, 3.2)); T.rect(bx0 - 4, y, bx1 - bx0 + 8, 1, at(Wd, 4.4)); } }
  sh.forEach((y, ri) => { let x = -12; while (x < W - 34) { const hv = hash(x, ri, 6); if (x % 170 > 150 || (x + 14) % 340 < 22 && false) { x += 12; continue; } const w = 12 + (hv * 6 | 0), h = 18 + (hv * 7 | 0), g = glass[(hv * 40 | 0) % 4];
      if (hash(x >> 2, 3, 4) > 0.97) { x += 12; continue; } const bx = x; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = (i < 2 || i > w - 3) ? 0.6 : 0; if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; let t = g[1] + (i > w * 0.7 ? 1.0 : i < 3 ? -0.4 : 0.2) + (j < 3 ? 0.4 : 0) - (j > h - 4 ? 0.4 : 0) - c; if (j > h * 0.3 && hash(i >> 2, j >> 2, bx) < 0.2) t += 0.5; T.px(bx + i, y - h + j, at(g[0], t)); }
      T.rect(bx - 1, y - h - 1, w + 2, 3, at(Bn, 1.4)); T.rect(bx - 1, y - h + 1, w + 2, 1, at(Rg, 2)); T.rect(bx + 2, y - h + 5, w - 6, 3, at(Bn, 0.9)); x += w + 2 + (hv * 5 | 0); } });
  slate(T, 70, 30, 24, 16, 4); candle(T, 262, 24, 4, 3); pool(T, 262, 40, 30, 34, 2, { up: 1 }); T.rect(0, 0, W, 6, at(Wd, 2.6)); floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

export function floorClutter() { const H = 160, T = new Tx(H), FL = 156;
  const D = (R, b) => at(R, b);
  for (const [x, len, lean] of [[24, 120, 18], [60, 100, -14], [300, 130, 22]]) { for (const dx of [0, 12]) { T.line(x + dx, FL, x + dx + lean, FL - len, D(Wd, 1.4)); T.line(x + dx + 1, FL, x + dx + 1 + lean, FL - len, D(Wd, 1)); } for (let y = 10; y < len; y += 11) T.line(x + 1 + lean * y / len, FL - y, x + 12 + lean * y / len, FL - y, D(Wd, 1.2)); }
  for (const x of [110, 410]) { T.line(x, FL, x + 6, FL - 80, D(Wd, 1.2)); T.line(x + 1, FL, x + 7, FL - 80, D(Wd, 1)); T.poly([[x + 2, FL - 80], [x + 12, FL - 80], [x + 14, FL - 66], [x - 2, FL - 66]], D(Rg, 0.8)); }
  for (const [x, w] of [[150, 26], [200, 22], [370, 28]]) { T.poly([[x, FL - 26], [x + w, FL - 26], [x + w - 3, FL], [x + 3, FL]], D(Wd, 1.2)); T.rect(x, FL - 26, w, 2, D(Ir, 1.6)); T.rect(x + 2, FL - 14, w - 4, 2, D(Ir, 1.4)); for (let i = 0; i < w; i += 4) T.px(x + i, FL - 28 + (i > w / 2 ? 1 : 0), D(Ir, 1.4)); T.line(x + 2, FL - 26, x + w / 2, FL - 38, D(Ir, 1.4)); T.line(x + w - 2, FL - 26, x + w / 2, FL - 38, D(Ir, 1.4)); }
  const bx = 240; T.poly([[bx, FL - 22], [bx + 50, FL - 22], [bx + 44, FL - 8], [bx + 6, FL - 8]], D(Wd, 1.2)); wheelFaceS(T, bx + 20, FL - 8, 8); T.line(bx + 50, FL - 22, bx + 80, FL - 38, D(Wd, 1)); T.line(bx, FL - 22, bx - 20, FL - 6, D(Wd, 1));
  barrel(T, 440, FL - 34, 28, 34, { R: Wd, b: 0.8, seed: 3, hR: Ir, hb: 1.2 }); barrel(T, 474, FL - 28, 24, 28, { R: Wd, b: 0.6, seed: 4, hR: Ir, hb: 1.2 });
  rim(T, 1); return T; }
function wheelFaceS(T, cx, cy, r) { T.ellipse(cx, cy, r, r, (x, y, u, v) => (Math.hypot(u, v) > 0.7 ? at(Ir, 1.4) : Math.abs(u) < 0.2 || Math.abs(v) < 0.2 ? at(Wd, 1.2) : 0)); }

export function chainHooks() { const H = 208, T = new Tx(H);
  beam(T, 0, 0, W, 18, Wd, 2.4); for (let x = 20; x < W; x += 64) { T.rect(x, 18, 10, 6, at(Wd, 1.8)); }
  const hook = (x, y, len, kind) => { T.rect(x - 1, 18, 3, 5, at(Ir, 3)); chainV(T, x, 23, 23 + len, Ir, 2.8); const yy = 23 + len; if (kind === 's') { for (let j = 0; j < 12; j++) T.px(x + Math.round(Math.sin(j / 11 * Math.PI * 1.2) * 3), yy + j, at(Ir, 3.4)); T.px(x - 2, yy + 11, at(Ir, 3.4)); }
    if (kind === 'g') { T.rect(x - 14, yy, 29, 2, at(Ir, 3)); T.line(x - 14, yy, x - 16, yy + 14, at(Ir, 3)); T.line(x + 14, yy, x + 16, yy + 14, at(Ir, 3)); T.rect(x - 17, yy + 13, 4, 3, at(Ir, 3.6)); T.rect(x + 14, yy + 13, 4, 3, at(Ir, 3.6)); }
    if (kind === 'b') { T.rect(x - 5, yy, 10, 14, at(Ir, 2.6)); T.rect(x - 5, yy, 10, 1, at(Ir, 4)); hoopFace(T, x, yy + 7, 3, 1, Ir, 3.6); T.rect(x - 1, yy + 14, 3, 10, at(Ir, 3)); T.rect(x - 4, yy + 22, 9, 2, at(Ir, 3.4)); T.rect(x + 3, yy + 24, 2, 5, at(Ir, 3.4)); chainV(T, x + 14, 23, yy + 40, Ir, 2.6); } };
  [[30, 40, 's'], [90, 90, 'g'], [160, 60, 's'], [230, 110, 'b'], [330, 70, 'g'], [390, 40, 's'], [440, 100, 'g'], [490, 55, 's']].forEach(([x, l, k]) => hook(x, 0, l, k));
  rim(T, 1); return T; }

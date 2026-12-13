// The Undercroft's parallax strips, part D: silhouette layers (alpha), hung from the vault or standing on the floor. ROSTER
//   root_ceiling    176 alpha  a ceiling of packed earth and stones with tap-roots and rootlets hanging down, a few with water beads
//   cobweb_beams    192 alpha  heavy oak beams and a joist, a corner web in each bay, a hanging dusty hook, rope ends
//   gantry_pulleys  256 alpha  two timber gantries: one hoists a cask in a rope sling on a block and a windlass, one a basket of sacks
//   cask_silhouettes160 alpha  near-black ranks of casks end-on in pyramids, a stack of standing barrels, a tun with a ladder, rim-lit
//   hung_stores     192 alpha  oak joists with onion and garlic plaits, herb bundles, a ham in a net, baskets, apples on strings, a lantern on a hook
//   lantern_ribs    160 alpha  a brick vault ceiling cut by pointed wall-ribs with carved bosses (a bell, a grape cluster), lanterns on chains
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Lt, Mi, bayer, pool, beam, post, brace, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, sack, crock, candle, lantern, chalk, Gn, ladder, hoopFace, rim, mod, bellBig, grapes, Bk } from './_parallax_kit.mjs';

const wob = (x, a, p, s = 0) => Math.sin((x / W) * Math.PI * 2 * p + s) * a;
// a root: from (x, y0) down len px, drifting, tapering from w0 to 1, with side rootlets
const root = (T, x, y0, len, sd, w0 = 3, R = Bk, b = 3) => { let cx = x; for (let j = 0; j < len; j++) { if (hash(j >> 2, sd, 5) < 0.28) cx += hash(j >> 2, sd, 9) < 0.5 ? -1 : 1; const w = Math.max(1, Math.round(w0 * (1 - j / len * 0.8))); for (let i = 0; i < w; i++) T.px(cx + i, y0 + j, at(R, b + (i === w - 1 ? 0.8 : i === 0 ? -0.8 : 0))); if (j > 10 && j % 11 === 0 && j < len - 8) { const dir = hash(j, sd, 2) < 0.5 ? -1 : 1; for (let q = 1; q < 6; q++) T.px(cx + dir * q, y0 + j + Math.floor(q * 0.6), at(R, b - 0.6)); } } return cx; };

// 18. a ceiling of earth and roots
export function rootCeiling() { const H = 176, T = new Tx(H);
  for (let x = 0; x < W; x++) { const e = 18 + Math.round(wob(x, 5, 3, 1) + wob(x, 3, 7, 2) + wob(x, 2, 13) + (hash(x >> 2, 1, 4) - 0.5) * 4); for (let y = 0; y < e; y++) { const f = y / e; let t = 2 + (hash(x >> 3, y >> 3, 6) < 0.25 ? -0.8 : hash(x >> 3, y >> 3, 6) > 0.8 ? 0.8 : 0) - (f < 0.3 ? 0.8 : 0) + (y > e - 3 ? 0.8 : 0) + (x % 64 > 56 ? 0 : 0); T.px(x, y, at(Ea, t)); } }
  // stones set in the earth, lit on their lower left edge from below? no: one light from the upper right
  for (const [cx, cy, rx, ry] of [[40, 12, 14, 8], [150, 9, 10, 6], [300, 14, 16, 9], [410, 10, 12, 7], [488, 13, 9, 6]]) T.ellipse(cx, cy, rx, ry, (x, y, u, v) => at(St, 2.2 + (u * 0.5 - v * 0.7 > 0.3 ? 1.2 : u * 0.5 - v * 0.7 < -0.4 ? -0.8 : 0)));
  for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 1, 3) * W), e = 18 + Math.round(wob(x, 5, 3, 1) + wob(x, 3, 7, 2)), len = 14 + Math.floor(Math.pow(hash(i, 2, 3), 1.6) * 120), w0 = len > 80 ? 4 : len > 40 ? 3 : 2; const ex = root(T, x, e - 3, len, i, w0, Bk, 2.8 + hash(i, 4, 3));
    if (i % 5 === 0) { T.px(ex, e - 3 + len + 2, at(E.mist, 2)); T.px(ex, e - 3 + len + 3, at(E.mist, 1)); } }
  // a thick knotted tap-root with a fork, over the middle
  const c0 = root(T, 220, 10, 90, 91, 7, Bk, 3.2); root(T, c0 - 1, 70, 40, 92, 3, Bk, 3); root(T, 232, 40, 60, 93, 3, Bk, 2.8);
  rim(T, 1); return T; }

// 19. cobwebs between the beams
export function cobwebBeams() { const H = 192, T = new Tx(H), cb = [0, 128, 256, 384];
  // joists run front to back (seen end-on as squares) and a main beam runs along
  beam(T, 0, 0, W, 26, Wd, 2.2); for (let x = 0; x < W; x++) if (hash(x >> 4, 2, 3) < 0.2) T.px(x, 12, at(Wd, 1.6));
  for (const x of cb) { T.rect(x - 10, 26, 20, 16, at(Wd, 2.2)); T.rect(x - 10, 26, 20, 2, at(Wd, 3)); T.rect(x - 10, 38, 20, 4, at(Wd, 1.2)); T.rect(x - 1, 42, 3, 4, at(Ir, 2.6)); T.rect(x - 4, 46, 9, 2, at(Ir, 3)); }
  const C1 = at(Mi, 2), C2 = at(E.cloud, 2.4);
  // a web in each bay: a corner web hung from the joist to the beam, three sagging swags and the radial strands between; its spider far above
  for (let k = 0; k < 4; k++) { const x0 = cb[k] + 10, x1 = cb[(k + 1) % 4] + (k === 3 ? W : 0) - 10, w = x1 - x0, depth = 44 + k * 12, fromBeam = [0.2, 0.6, 0.35, 0.8][k];
    const ax = x0 + (k % 2 ? w - 2 : 2), ay = 26;
    for (let s = 1; s <= 4; s++) { const sw = (n) => { const u = n / (w * 0.9); return Math.round(Math.sin(u * Math.PI) * depth * s / 4.4); }; for (let n = 0; n < w * 0.9; n++) { const x = k % 2 ? x1 - n : x0 + n, y = 28 + sw(n); T.px(x, y, s % 2 ? C1 : C2); } }
    for (let r = 0; r < 7; r++) { const n = Math.round((r + 1) * w * 0.9 / 8), x = k % 2 ? x1 - n : x0 + n, ymax = 28 + Math.round(Math.sin(n / (w * 0.9) * Math.PI) * depth * 0.9); T.line(x, 27, x, ymax, C2); }
    T.line(k % 2 ? x1 : x0, 27, k % 2 ? x1 - 8 : x0 + 8, 27 + depth * 0.5, C1);
    // a dusty hook or a rope end hangs from the beam, trailing a wisp of web
    const hx = cb[k] + 64; if (k % 2 === 0) { T.rect(hx, 26, 2, 14, at(Ir, 2.4)); T.rect(hx - 3, 40, 3, 2, at(Ir, 3)); T.rect(hx - 3, 38, 2, 3, at(Ir, 3)); } else { for (let j = 0; j < 38; j++) { T.px(hx, 26 + j, at(Rg, 2 - (j > 30 ? 0.5 : 0))); T.px(hx + 1, 26 + j, at(Rg, 1.4)); } for (let q = 0; q < 6; q++) T.px(hx - 1 + (q % 3), 62 + q, at(Rg, 1.6)); } }
  rim(T, 1); return T; }

// 20. two gantries
export function gantryPulleys() { const H = 256, T = new Tx(H), FL = 252;
  const sheave = (cx, cy, r) => { T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v); if (d > 0.75) return at(Ir, 3 + (u * 0.5 - v * 0.7 > 0.2 ? 0.8 : -0.6)); return at(Ir, 1.4); }); T.px(cx, cy, at(Ir, 4)); };
  const rope = (x0, y0, x1, y1, w = 2) => { for (let i = 0; i < w; i++) T.line(x0 + i, y0, x1 + i, y1, at(Rg, 2.4 + (i ? 0.8 : -0.4))); };
  // gantry A: two posts braced to a head-beam; a trolley carries a sheave; the rope runs to a block that lifts a cask in a sling; a windlass drum at the left post
  const a0 = 40, a1 = 220; for (const x of [a0, a1]) { post(T, x - 8, 18, FL, 16, Wd, 2.6); T.rect(x - 12, FL - 6, 24, 6, at(St, 2.6)); T.rect(x - 12, FL - 6, 24, 1, at(St, 4)); }
  beam(T, a0 - 20, 6, a1 - a0 + 40, 14, Wd, 3.2); brace(T, a0 + 8, 90, a0 + 50, 20, 7, Wd, 2.8); brace(T, a1 - 8, 90, a1 - 50, 20, 7, Wd, 2.8); brace(T, a0 + 8, 130, a0 + 8 + 0, 90, 4, Wd, 2.6);
  const tx = 128; T.rect(tx - 12, 20, 24, 6, at(Ir, 2.8)); T.rect(tx - 12, 20, 24, 1, at(Ir, 4)); sheave(tx - 6, 32, 6); sheave(tx + 6, 32, 5);
  rope(tx - 12, 32, tx - 12, 104); rope(tx + 11, 32, tx + 11, 104); T.rect(tx - 14, 100, 28, 8, at(Ir, 2.6)); T.rect(tx - 14, 100, 28, 1, at(Ir, 4)); sheave(tx - 5, 104, 3); sheave(tx + 5, 104, 3); T.rect(tx - 1, 108, 3, 10, at(Ir, 3)); T.rect(tx - 4, 116, 9, 3, at(Ir, 3));
  // the cask in a two-legged rope sling, hanging by its middle two ropes from the hook ring
  const cy = 156, cw = 70, chh = 44; barrel(T, tx - cw / 2, cy - chh / 2 + 6, cw, chh, { axis: 'h', R: Wd, b: 2.2, seed: 6, bulge: 0.14, hoops: [0.1, 0.24, 0.76, 0.9] });
  for (const dx of [-16, 16]) { T.line(tx, 119, tx + dx, cy - chh / 2 + 6, at(Rg, 3)); T.line(tx + 1, 119, tx + dx + 1, cy - chh / 2 + 6, at(Rg, 2.2)); for (let j = 0; j < chh; j++) { T.px(tx + dx, cy - chh / 2 + 6 + j, at(Rg, 2.6)); T.px(tx + dx + 1, cy - chh / 2 + 6 + j, at(Rg, 1.8)); } }
  // windlass: a drum on an axle between the left post and a stud, a four-spoke crank, a pawl, its rope up to the beam sheave
  const wy = 190; T.rect(a0 + 8, wy - 12, 70, 24, at(Wd, 2.6)); for (let i = 0; i < 70; i += 5) T.rect(a0 + 8 + i, wy - 12, 1, 24, at(Wd, 1.4)); T.rect(a0 + 8, wy - 12, 70, 2, at(Wd, 3.8)); T.rect(a0 + 78, wy - 3, 14, 6, at(Ir, 3)); T.rect(a0 + 88, wy - 22, 3, 44, at(Ir, 3.2)); T.rect(a0 + 88, wy - 22, 18, 3, at(Ir, 3.2)); T.rect(a0 + 103, wy - 24, 4, 8, at(Wd, 3.6)); T.rect(a0 + 14, wy - 20, 3, 8, at(Ir, 2.6)); T.poly([[a0 + 12, wy - 20], [a0 + 22, wy - 20], [a0 + 17, wy - 12]], at(Ir, 3));
  rope(a0 + 40, wy - 12, a0 + 40, 70); T.line(a0 + 40, 70, tx - 12, 36, at(Rg, 2.8));
  // gantry B: a taller crane post with a jib, a basket of sacks on a chain, a ladder
  const bx = 340; post(T, bx - 7, 30, FL, 14, Wd, 2.4); T.rect(bx - 12, FL - 6, 24, 6, at(St, 2.6)); T.rect(bx - 12, FL - 6, 24, 1, at(St, 4)); brace(T, bx, 90, bx + 70, 30, 6, Wd, 2.6); beam(T, bx - 10, 24, 120, 8, Wd, 3); T.rect(bx + 112, 16, 6, 18, at(Ir, 3)); sheave(bx + 115, 40, 5); chainV(T, bx + 115, 44, 118, Ir, 3);
  T.rect(bx + 98, 118, 34, 3, at(Wd, 3)); for (let j = 0; j < 22; j++) for (let i = 0; i < 34; i++) { const e = i === 0 || i === 33 || j === 21; T.px(bx + 98 + i, 121 + j, e ? at(Wd, 2) : at(Rg, 2 + (i % 4 === 0 ? 0.6 : 0))); } sack(T, bx + 108, 121, 14, 18, { R: Rg, b: 1.8 }); sack(T, bx + 122, 121, 14, 14, { R: Rg, b: 1.4 }); for (const dx of [0, 34]) { T.line(bx + 98 + dx, 121, bx + 115, 108, at(Ir, 3)); }
  ladder(T, bx + 10, 110, FL, 14); T.rect(bx + 40, FL - 18, 34, 18, at(Wd, 2.4)); barrel(T, bx + 80, FL - 36, 26, 36, { R: Wd, b: 2, seed: 4 });
  rim(T, 1); return T; }

// 21. near-black ranks of casks
export function caskSilhouettes() { const H = 160, T = new Tx(H), FL = 156;
  const head = (cx, cy, r, sd) => { T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v), li = u * 0.5 - v * 0.7; if (d > 1 - 1.2 / r) return at(Dp, 0.4); if (d > 1 - 3 / r) return at(Ir, 0.8 + (li > 0.3 ? 0.8 : 0)); const pj = Math.floor((u + 1) / 2 * 4); return at(Wd, 0.6 + (pj % 2 ? 0.3 : 0) + (li > 0.4 ? 0.5 : 0) - (((u + 1) / 2 * 4) % 1 < 0.12 ? 0.8 : 0)); }); };
  // a pyramid of four rows (r 13), a tun on its cradle with a ladder, a stack of standing barrels three high, a pyramid of three rows (r 17)
  let r = 13; rowsPyr(T, 4, 4, 52, FL, r, head, 0);
  const tr = 48; head(150, FL - 6 - tr, tr, 3); T.rect(98, FL - 6, 104, 6, at(Wd, 0.8)); ladder(T, 204, FL - 96, FL, 12, Wd, 1.4);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - i; j++) barrel(T, 240 + j * 30 + i * 15, FL - 40 - i * 38, 28, 38, { R: Wd, b: 1, seed: i * 5 + j, hoops: [0.14, 0.34, 0.66, 0.86], hR: Ir, hb: 1.4 });
  rowsPyr(T, 3, 3, 380, FL, 17, head, 7);
  for (let x = 0; x < W; x++) if (T.get(x, FL - 1) >>> 24 === 0) { } 
  rim(T, 1); return T; }
function rowsPyr(T, rows, n0, x0, FL, r, head, sd) { for (let ri = 0; ri < rows; ri++) { const n = n0 - ri; for (let i = 0; i < n; i++) head(Math.round(x0 + ri * (r + 0.5) + i * (2 * r + 1)) + r, Math.round(FL - r - 4 - ri * r * 1.74), r, sd + i + ri); } for (let i = 0; i < n0; i++) { const cx = Math.round(x0 + i * (2 * r + 1)) + r; T.poly([[cx - 8, FL], [cx + 8, FL], [cx + 5, FL - 4], [cx - 5, FL - 4]], at(Wd, 0.8)); } }

// 22. hung stores
export function hungStores() { const H = 192, T = new Tx(H);
  beam(T, 0, 0, W, 14, Wd, 2.6); for (let x = 14; x < W; x += 54) { T.rect(x + (x >> 4) % 6, 14, 8, 8, at(Wd, 2)); T.rect(x + (x >> 4) % 6, 14, 8, 1, at(Wd, 3)); }
  const item = (kind, x, y) => { if (kind === 'onion') { const n = 5 + Math.floor(hash(x, 1, 2) * 3); T.rect(x, y, 1, 3, at(Rg, 2)); for (let i = 0; i < n; i++) { const cy2 = y + 5 + i * 8, bw = 4 - (i === n - 1 ? 1 : 0); T.ellipse(x + (i % 2 ? 2 : -2) + 0, cy2 + 3, bw, 4, (xx, yy, u, v) => at(Rg, 3.2 + (u > 0.25 ? 0.8 : -0.3) - (v > 0.5 ? 0.6 : 0))); T.px(x, cy2 - 1, at(Rg, 2)); T.px(x, cy2, at(Rg, 2)); } T.rect(x, y + 5, 1, n * 8, at(Rg, 1.6)); }
    if (kind === 'garlic') { const n = 6; for (let i = 0; i < n; i++) { const cy2 = y + 4 + i * 6; T.ellipse(x + (i % 2 ? 2 : -2), cy2 + 3, 3, 3, (xx, yy, u, v) => at(Mb, 0.5 + (u > 0.2 ? 1 : 0) - (v > 0.5 ? 0.6 : 0))); } T.rect(x, y, 1, n * 6 + 4, at(Rg, 1.6)); }
    if (kind === 'herbs') { T.rect(x - 1, y, 3, 3, at(Rg, 2.4)); for (let j = 0; j < 24; j++) { const hw = 2 + Math.round(j * 0.28); for (let i = -hw; i <= hw; i++) if (hash(i, j, x) < 0.82) T.px(x + i, y + 3 + j, at(Gn, 0.8 + (i > 0 ? 0.8 : -0.2) + hash(j, i, 3) * 0.8)); } }
    if (kind === 'ham') { T.rect(x, y, 1, 18, at(Rg, 2)); for (let j = 0; j < 24; j++) { const hw = Math.round(7 * Math.sin(Math.min(1, 0.3 + j / 20) * Math.PI * 0.55)); for (let i = -hw; i <= hw; i++) { const mesh = (i + j) % 3 === 0 || (i - j + 99) % 3 === 0; T.px(x + i, y + 18 + j, at(mesh ? Rg : E.bark, mesh ? 2.4 : 3.4 + (i > 0 ? 0.6 : -0.4))); } } }
    if (kind === 'basket') { T.line(x - 8, y, x, y - 0, at(Rg, 1.6)); T.rect(x - 1, y, 1, 14, at(Rg, 2)); T.rect(x - 6, y - 0 + 14, 14, 1, at(Wd, 3)); for (let j = 0; j < 12; j++) for (let i = -9; i <= 9; i++) { const hw = 9 - Math.floor(j / 4); if (Math.abs(i) > hw) continue; T.px(x + i, y + 15 + j, at(Wd, 2 + (((i + j) >> 1) % 2 ? 0.8 : -0.4) + (i > 4 ? 0.5 : 0))); } for (let i = -6; i <= 6; i += 3) T.ellipse(x + i, y + 15, 2, 2, (xx, yy, u, v) => at(E.carpet, 1.2 + (u > 0.2 ? 1 : 0))); }
    if (kind === 'apples') { T.rect(x, y, 1, 30, at(Rg, 1.8)); for (let i = 0; i < 5; i++) T.ellipse(x + (i % 2 ? 2 : -2), y + 6 + i * 6, 3, 3, (xx, yy, u, v) => at(E.carpet, 1 + (u * 0.5 - v * 0.7 > 0.3 ? 1.4 : 0))); }
    if (kind === 'lantern') { T.rect(x - 1, y, 3, 2, at(Ir, 3)); T.rect(x, 2, 1, y - 2, at(Ir, 2.6)); lantern(T, x, y + 4, { len: 0, h: 10, w: 7 }); pool(T, x, y + 16, 28, 30, 2, { up: 1 }); } };
  const seq = ['onion', 'herbs', 'garlic', 'basket', 'herbs', 'ham', 'onion', 'lantern', 'apples', 'herbs', 'garlic', 'ham', 'onion', 'basket', 'apples', 'herbs'];
  seq.forEach((k, i) => { const x = 14 + i * 32 + Math.floor(hash(i, 5, 3) * 8); T.rect(x, 21, 2, 4, at(Ir, 2.6)); T.px(x, 24, at(Ir, 3.6)); item(k, x, 25 + (k === 'lantern' ? 8 : 0) + (i % 3) * 5); });
  // a second, denser row on a lower rail: short plaits, dried herbs and apple strings between the first row
  T.rect(0, 96, W, 3, at(Wd, 2.2)); T.rect(0, 96, W, 1, at(Wd, 3.2)); for (let x = 40; x < W; x += 128) { chainV(T, x, 22, 96, Ir, 3); T.rect(x - 1, 94, 4, 3, at(Ir, 3.4)); }
  for (let i = 0; i < 30; i++) { const x = 8 + i * 17 + Math.floor(hash(i, 6, 3) * 5); T.rect(x, 99, 1, 3, at(Ir, 2.6)); item(['garlic', 'herbs', 'apples', 'onion', 'herbs', 'garlic'][i % 6], x, 101 + (i % 4) * 4); }
  rim(T, 1); return T; }

// 23. rib-vaulted ceiling with lanterns: brick webbing above, a pointed stone rib per bay, a carved boss at each crown, a lantern chained from it
export function lanternRibs() { const H = 168, T = new Tx(H), hw = 64, R_ = 74, ys = 104;
  const hOf = (x, c) => { const dx = x + 0.5 - c, off = R_ - hw, ctr = dx < 0 ? c + off : c - off; return Math.sqrt(Math.max(0, R_ * R_ - Math.pow(x + 0.5 - ctr, 2))); };
  for (let x = 0; x < W; x++) { const bay = Math.floor(x / 128), c = 64 + 128 * bay, yi = Math.round(ys - hOf(x, c)); const rb = 10;
    for (let y = 0; y <= yi; y++) { if (y > yi - rb) { const j = yi - y; T.px(x, y, at(St, [1.6, 2.4, 3, 3.4, 3.8, 4.2, 4.6, 4.6, 4.2, 3.8][Math.min(j, 9)] + ((x >> 3) % 2 && j > 2 ? -0.5 : 0) - (j === 0 ? 0.5 : 0))); } else { const hv = hash(x >> 3, y >> 2, 4); T.px(x, y, at(Hl, 2 + (hv < 0.2 ? -0.7 : hv > 0.85 ? 0.7 : 0) - (y < 14 ? 0.8 : 0) - (x % 8 === 0 && (y >> 2) % 2 ? 0.9 : 0) + (y % 4 === 3 ? -0.8 : 0))); } } }
  for (let k = 0; k < 4; k++) { const c = 64 + 128 * k, yb = Math.round(ys - hOf(c, c));
    // the boss: a stone disc over the rib crossing, carved with a bell or a grape bunch; the lantern's chain holds to an iron eye in it
    T.ellipse(c, yb + 4, 13, 12, (x, y, u, v) => at(St, 3.6 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0) - (Math.hypot(u, v) > 0.86 ? 0.8 : 0)));
    if (k % 2 === 0) bellBig(T, c, yb - 1, 11, Bz, 3); else grapes(T, c, yb - 2, 4, 2, E.glassV, 1.4);
    T.rect(c - 1, yb + 15, 3, 3, at(Ir, 3)); const ln = 18 + (k % 3) * 10; chainV(T, c, yb + 17, yb + 17 + ln, Ir, 3); lantern(T, c, yb + 17 + ln, { len: 0, h: 11, w: 8 }); pool(T, c, yb + 17 + ln + 14, 30, 34, 2, { up: 1 }); }
  // the springers: where two ribs meet over the wall piers a corbel carries them, drawn as a downward wedge with a chamfer
  for (let k = 0; k < 4; k++) { const c = 128 * k, yb = Math.round(ys - hOf(c + 0.5, c + 64)); for (let j = 0; j < 22; j++) { const hh = Math.max(1, 11 - Math.floor(j * 0.5)); for (let x = -hh; x < hh; x++) T.px(c + x, yb + j - 4, at(St, 3.8 - j * 0.1 + (x > hh * 0.3 ? 0.8 : x < -hh * 0.5 ? -0.8 : 0))); } }
  rim(T, 1); return T; }

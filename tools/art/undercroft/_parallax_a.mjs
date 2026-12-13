// The Undercroft's parallax strips, part A: the vaulted cellars proper. ROSTER (all 512 wide, seamless left-right)
//   brick_arcade    240 opaque  segmental brick arcade on squat stone piers; each bay opens on a different cellar (casks, a tun, a candle-lit door, sacks)
//   cask_cradles    224 opaque  four oak-posted bays of casks stacked in pyramids on their chocks, heads out: kegs, hogsheads, puncheons, one great tun
//   bottle_bins     224 opaque  brick-and-oak bottle bins: rows of bin mouths full of green and brown glass bases, slate labels, some bins bare
//   larder_shelves  224 opaque  the dairy larder: deep plank shelves of cheese wheels, butter crocks in cloth, a cut cheese, a hanging net, a candle stub
//   smokehouse      240 opaque  a soot-black vault: hams, flitches and sausage strings on rails over a bed of embers, smoke rising through the rafters
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Lt, bayer, shade, sink, pool, beam, post, brace, strap, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, bottleBase, cheeseDrum, ham, sack, crock, candle, lantern, chalk, stain, floorLine, Gn, Wxx, ashlar, boards, planksH, bell, spr } from './_parallax_kit.mjs';

// a brick dentil cornice, 8 rows: the corbel table under a vault springing
const dentil = (T, y, R, b) => { for (let x = 0; x < W; x++) { const d = (x >> 2) % 2; for (let j = 0; j < 8; j++) { let t; if (j === 0) t = b + 1.4; else if (j < 3) t = b + 0.4; else if (j === 3) t = b - 1.6; else if (j < 6) t = d ? b + 0.4 - (j === 5 ? 1 : 0) : b - 1.8; else t = d ? b - 1.4 : b - 2; T.px(x, y + j, at(R, t)); } } };
// a cask-head chalk mark: a bell (the vintners' brand) in bronze, or numerals in chalk
const bellBrand = (T, cx, cy, r) => { const s = Math.max(5, Math.round(r * 0.55)); for (let j = 0; j < s; j++) { const t = j / s, hw = Math.max(1, Math.round((s / 2) * (0.35 + 0.75 * Math.sqrt(t)))); for (let i = -hw; i <= hw; i++) T.px(cx + i, cy - Math.floor(s / 2) + j, at(Bz, 2.2 + (i > 0 ? 0.8 : -0.3))); } T.rect(cx - Math.floor(s / 2) - 1, cy - Math.floor(s / 2) + s, s + 2, 1, at(Bz, 2.8)); T.px(cx, cy - Math.floor(s / 2) + s + 1, at(Bz, 1.6)); };

// 1. a segmental brick arcade
export function brickArcade() { const H = 240, T = new Tx(H), FL = 230, ys = 124, hw = 46, rise = 20;
  flemish(T, 0, 0, W, H, Hl, 2.4, { seed: 11, fn: (x, y) => (y > 150 && y < 200 && hash(x >> 3, y >> 2, 4) < 0.18 ? -1 : 0) });
  const L = new Tx(H), bays = [];
  for (let k = 0; k < 4; k++) { const c = 64 + 128 * k, x0 = c - hw - 1, x1 = c + hw + 1;
    flemish(L, x0, 0, x1, FL, Ea, 1.2, { seed: 30 + k, bh: 4 });
    if (k === 0) { // three tiers of lying casks, heads out, pyramid-stacked
      for (const [n, yc, off] of [[3, FL - 15, 0], [2, FL - 15 - 26, 15], [1, FL - 15 - 52, 30]]) for (let i = 0; i < n; i++) caskEnd(L, c - 30 + off + i * 30, yc, 14, { b: 1.4, seed: i + n * 3 + 1, hR: Ir });
      L.rect(x0, FL - 4, x1 - x0, 4, at(Ea, 1)); }
    if (k === 1) { // a small far arched door, candle-lit, with its jamb stones
      const dc = c, dy = FL - 46; for (let y = dy - 12; y < FL; y++) for (let x = dc - 14; x < dc + 14; x++) if (segPred(dc, dy, 13, 13)(x, y)) L.px(x, y, at(Dp, 0.4 + (y > dy ? 0.5 : 0)));
      brickArch(L, dc, dy, 13, 13, 5, Hl, 2, { seed: 8, layers: 1 }); for (let y = dy; y < FL; y++) { L.rect(dc - 18, y, 4, 1, at(Hl, 2 + ((y >> 2) & 1 ? 0.4 : -0.6))); L.rect(dc + 14, y, 4, 1, at(Hl, 2 + ((y >> 2) & 1 ? -0.6 : 0.4))); }
      pool(L, dc, dy + 10, 26, 30, 2, { up: 1 }); }
    if (k === 2) { caskEnd(L, c, FL - 42, 40, { b: 1.5, seed: 4, hoop: true, mark: (t, cx, cy, r) => { bellBrand(t, cx - 2, cy - 6, 14); } }); L.rect(x0, FL - 5, x1 - x0, 5, at(Ea, 1)); for (const sx of [-26, 26]) L.poly([[c + sx - 8, FL], [c + sx + 8, FL], [c + sx + (sx < 0 ? 6 : -6), FL - 14], [c + sx + (sx < 0 ? -2 : 2), FL - 14]], at(Wd, 1.4)); }
    if (k === 3) { for (const [x, yb, w, h] of [[-26, FL, 26, 34], [0, FL, 26, 34], [26, FL, 26, 34], [-13, FL - 30, 26, 32], [13, FL - 30, 26, 32], [0, FL - 58, 26, 32]]) sack(L, c + x, yb, w, h, { R: Rg, b: 1.2, seed: x + 3 }); }
    inside(T, segPred(c, ys, hw, rise), x0, ys - rise - 2, x1, FL, (x, y) => { const px = L.get(x, y), dd = Math.abs(x - c) / hw; return lit(px || at(Dp, 0.6), -(1 + (dd > 0.82 ? 1 : 0) + (y < ys - 10 ? 1 : 0))); }); bays.push(c); }
  // arch rings of rowlock brick, a lit edge, and the soffit shaded
  for (const c of bays) brickArch(T, c, ys, hw, rise, 8, Hl, 4.2, { seed: c, layers: 2 });
  // piers: stone ashlar in 8 px courses, with an impost and a plinth
  for (let k = 0; k < 4; k++) { const c = 128 * k, pw = 36; ashlar(T, c - pw / 2, ys - 2, c + pw / 2, FL - 8, St, 3.4, { seed: 50 + k, ws: [36, 18, 18] });
    for (let j = 0; j < 7; j++) for (let x = c - pw / 2 - 4; x < c + pw / 2 + 4; x++) T.px(x, ys - 2 + j - 3 + 1, at(St, [5, 4.4, 3.6, 3, 2.6, 2, 1.4][j] - (x < c - pw / 2 ? 0.6 : 0)));
    for (let j = 0; j < 8; j++) for (let x = c - pw / 2 - 3; x < c + pw / 2 + 3; x++) T.px(x, FL - 8 + j, at(St, [4.6, 4, 3.4, 3, 2.6, 2.2, 1.6, 1][j])); }
  dentil(T, 0, Hl, 3.4); stain(T, 20, 12, 90, 80, 1, { seed: 3 }); stain(T, 300, 12, 360, 70, 1, { seed: 9 });
  // the hanging lantern in bay 1 reaches the crown of its arch
  const lc = 64 + 128; chainV(T, lc, ys - rise - 1, ys - rise + 30, Ir, 3); lantern(T, lc, ys - rise + 30, { len: 0, h: 11, w: 7 }); pool(T, lc, ys - rise + 40, 34, 44, 3, { up: 1 });
  floorLine(T, FL, St, 3); T.rect(0, FL + 4, W, H - FL - 4, at(Dp, 1)); for (let x = 0; x < W; x += 32) T.rect(x + (x >> 5) % 2 * 8, FL + 4 + (x >> 5) % 3 * 2, 1, H - FL, at(Dp, 0.2)); return T; }

// 2. ranks of casks in oak-posted bays, each bay a different cooper's size, with what the cellarman hangs above them
export function caskCradles() { const H = 224, T = new Tx(H), FL = 214;
  flemish(T, 0, 0, W, H, Ea, 1.8, { seed: 21 }); stain(T, 10, 20, 500, 120, 1, { seed: 6, dens: 0.3 });
  const rack = [[0, 128, 14, [4, 3, 2, 1]], [128, 256, 11, [5, 4, 3, 2, 1]], [256, 384, 20, [2, 1]], [384, 512, 42, [1]]];
  rack.forEach(([bx0, bx1, r, rows], bi) => { const cx0 = (bx0 + bx1) / 2;
    rows.forEach((n, ri) => { const yc = FL - 6 - r - ri * r * 1.74, span = (rows[0] - 1) * (2 * r + 1); for (let i = 0; i < n; i++) { const cx = Math.round(cx0 - span / 2 + ri * (r + 0.5) + i * (2 * r + 1)); const hv = hash(i + ri * 7, bi, 5);
      caskEnd(T, cx, Math.round(yc), r, { b: 2.3 + (hv - 0.5) * 1.6, seed: bi * 17 + i + ri * 5, hR: Ir, mark: hv < 0.28 && r > 11 ? (t, x, y) => chalk(t, x - 5, y - 2, 3) : hv > 0.78 && r >= 14 ? (t, x, y) => bellBrand(t, x - 1, y + 2, r) : null }); } });
    for (let i = 0; i < rows[0]; i++) { const cx = Math.round(cx0 - (rows[0] - 1) * (2 * r + 1) / 2 + i * (2 * r + 1)); T.poly([[cx - 8, FL], [cx + 8, FL], [cx + 5, FL - 6], [cx - 5, FL - 6]], at(Wd, 2.4)); } });
  // above the stacks: iron hoops on a peg rail (face on, rings), a cooper's tool board, a tally slate, a ladder and a gauging rod
  const ring = (cx, cy, r, R = Ir, b = 2.6) => T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v); if (d < 1 - 2.2 / r) return 0; const li = u * 0.5 - v * 0.7; return at(R, b + (li > 0.3 ? 1 : li < -0.3 ? -1 : 0)); });
  T.rect(8, 40, 112, 4, at(Wd, 3)); T.rect(8, 40, 112, 1, at(Wd, 4)); for (const [cx, r] of [[28, 16], [60, 18], [96, 14]]) { T.rect(cx - 1, 44, 3, 4, at(Ir, 2)); ring(cx, 48 + r, r); ring(cx, 49 + r, r - 4, Ir, 2); }
  T.rect(140, 34, 104, 72, at(Wd, 2)); for (let x = 140; x < 244; x += 13) T.rect(x, 34, 1, 72, at(Wd, 1)); T.rect(140, 34, 104, 3, at(Wd, 4)); T.rect(140, 103, 104, 3, at(Wd, 1.4));
  const tools = [[150, 'adze'], [172, 'draw'], [196, 'mallet'], [220, 'bung']]; for (const [tx, k] of tools) { T.rect(tx, 42, 2, 26, at(Wd, 4)); T.px(tx + 1, 42, at(Wd, 5)); if (k === 'adze') T.rect(tx - 6, 42, 8, 4, at(Ir, 3.4)); if (k === 'draw') { T.rect(tx - 4, 66, 10, 2, at(Wd, 4)); T.rect(tx - 5, 68, 2, 4, at(Wd, 3)); T.rect(tx + 5, 68, 2, 4, at(Wd, 3)); T.rect(tx - 1, 62, 4, 4, at(Ir, 3.4)); } if (k === 'mallet') T.rect(tx - 3, 46, 8, 10, at(Wd, 3.6)); if (k === 'bung') { T.rect(tx - 2, 50, 6, 6, at(Wd, 4.2)); } }
  for (const lx of [150, 180, 210]) T.rect(lx, 80, 22, 18, at(Dp, 0.4)); chalk(T, 154, 86, 4); chalk(T, 184, 90, 3); chalk(T, 212, 84, 2);
  // a great tun's stairs: a ladder of oak against the tun and a gauging rod hung on two pegs, a cresset hung from a bracket
  const lx = 440; for (const dx of [0, 14]) T.rect(lx + dx, 90, 3, 118, at(Wd, 3.4)); for (let y = 100; y < 208; y += 12) T.rect(lx, y, 17, 3, at(Wd, 2.8 + ((y / 12) % 2) * 0.4)); T.rect(lx, 90, 17, 3, at(Wd, 4));
  T.rect(478, 70, 2, 70, at(Wd, 4)); T.rect(476, 70, 6, 2, at(Ir, 2)); T.rect(476, 138, 6, 2, at(Ir, 2));
  for (let k = 0; k < 4; k++) { const px = 128 * k; post(T, px - 6, 14, FL + 4, 12, Wd, 3); T.rect(px - 7, 40, 14, 3, at(Ir, 2.2)); T.rect(px - 7, 150, 14, 3, at(Ir, 2.2)); }
  beam(T, 0, 0, W, 14, Wd, 3.2); for (let x = 6; x < W; x += 64) T.rect(x, 14, 10, 5, at(Wd, 2.4));
  floorLine(T, FL, Ea, 3); T.rect(0, FL + 4, W, H - FL - 4, at(Dp, 1));
  lantern(T, 250, 36, { len: 22, h: 9, w: 7 }); T.rect(247, 14, 7, 4, at(Ir, 2.4)); pool(T, 250, 56, 34, 40, 2, { up: 1 }); lantern(T, 380, 40, { len: 26, h: 9, w: 7 }); pool(T, 380, 60, 30, 36, 2, { up: 1 });
  return T; }


// 3. bottle bins
export function bottleBins() { const H = 224, T = new Tx(H), FL = 212, widths = [64, 48, 56, 40, 64, 48, 56, 64, 72], rows = 5, bh = 36, gap = 4, top = 18;
  flemish(T, 0, 0, W, H, Hl, 2.2, { seed: 5 }); beam(T, 0, 0, W, 14, Wd, 3.2);
  let x = 0; const cols = widths.map((w) => { const c = { x, w }; x += w; return c; });
  for (let r = 0; r < rows; r++) { const y0 = top + r * (bh + gap);
    cols.forEach((c, ci) => { const ix0 = c.x + 3, ix1 = c.x + c.w - 1, hv = hash(ci, r, 12), fill = hv < 0.14 ? 0 : hv < 0.3 ? 0.5 : 1; T.rect(ix0, y0, ix1 - ix0, bh, at(Dp, 0.8));
      const pitch = 7; const ncol = Math.floor((ix1 - ix0 - 2) / pitch), nrow = Math.floor((bh - 3) / 6);
      if (fill > 0) for (let j = 0; j < nrow; j++) for (let i = 0; i < ncol; i++) { if (fill < 1 && (i + j) % 2 && hash(i, j, ci + r) < 0.55) continue; const cx = ix0 + 4 + i * pitch + (j & 1 ? 3 : 0), cy = y0 + 5 + j * 6, hv2 = hash(i + ci, j + r, 3); if (cx > ix1 - 3) continue;
        bottleBase(T, cx, cy, 3, hv2 < 0.1 ? E.carpet : hv2 < 0.34 ? Ea : Gn, hv2 < 0.1 ? 0.9 : hv2 < 0.34 ? 2.2 : 1.5); }
      else { for (let i = 0; i < 6; i++) T.rect(ix0 + 2 + i * 7, y0 + bh - 3 - (i % 2), 6, 2, at(Wd, 2 + (i % 3) * 0.5)); T.rect(ix0 + 4, y0 + bh - 6, ix1 - ix0 - 8, 1, at(Wd, 1.4)); }
      T.rect(ix0, y0, ix1 - ix0, 3, at(Dp, 0.2)); // the shelf above casts its shadow
      if (r === 2 && hv > 0.4 && c.w >= 48) { const sx = ix0 + ((ix1 - ix0) >> 1) - 7; T.rect(sx, y0 + bh - 9, 15, 8, at(Ir, 1.4)); T.rect(sx + 1, y0 + bh - 8, 13, 6, at(Wd, 2)); chalk(T, sx + 3, y0 + bh - 6, 3, at(Bn, 1.6)); } });
    cols.forEach((c) => { for (let j = 0; j < bh; j++) { T.px(c.x, y0 + j, at(Wd, 1.8)); T.px(c.x + 1, y0 + j, at(Wd, 3)); T.px(c.x + 2, y0 + j, at(Wd, 3.8)); } });
    for (let xx = 0; xx < W; xx++) { T.px(xx, y0 + bh, at(Wd, 4)); T.px(xx, y0 + bh + 1, at(Wd, 3)); T.px(xx, y0 + bh + 2, at(Wd, 2.2)); T.px(xx, y0 + bh + 3, at(Wd, 1)); } }
  // a bin of straw-packed demijohn-shoulders is not drawn: the plinth below holds the empties
  floorLine(T, FL, Ea, 3); for (let i = 0; i < 12; i++) { const bx = 14 + i * 41 + (hash(i, 1, 2) * 12 | 0); sack(T, bx, FL, 8, 10, { R: Rg, b: 1.2 }); }
  T.rect(0, FL + 4, W, H - FL - 4, at(Dp, 1)); pool(T, 200, 90, 70, 60, 2, { up: 1 }); pool(T, 440, 120, 60, 60, 2, { up: 1 });
  return T; }

// 4. the dairy larder
export function larderShelves() { const H = 224, T = new Tx(H), FL = 214;
  flemish(T, 0, 0, W, H, Ea, 2, { seed: 40, fn: (x, y) => (y > 100 && hash(x >> 4, y >> 3, 6) < 0.1 ? -1 : 0) });
  const shelves = [34, 88, 142, FL - 4], bays = [[0, 160], [176, 336], [352, 512]];
  // uprights and shelf boards, deep (their front edge lit)
  for (const [bx0, bx1] of bays) { post(T, bx0 - 5, 20, FL + 4, 10, Wd, 3); post(T, bx1 - 5, 20, FL + 4, 10, Wd, 3);
    for (const sy of shelves) { for (let j = 0; j < 5; j++) for (let x = bx0 - 5; x < bx1 + 5; x++) T.px(x, sy + j, at(Wd, [4.4, 3.6, 3, 2.2, 1.2][j])); } }
  const cw = (x, y, n, w, h, R, b) => { for (let i = 0; i < n; i++) cheeseDrum(T, x, y - (i + 1) * h, w, h, R, b + (i % 2 ? 0.4 : 0)); };
  const bay = (k) => { const [bx0, bx1] = bays[k], x0 = bx0 + 8;
    if (k === 0) { cw(x0 + 4, shelves[0], 4, 34, 7, Gd, 1.0); cw(x0 + 48, shelves[0], 3, 26, 8, Bz, 2.6); cw(x0 + 86, shelves[0], 5, 30, 6, Gd, 0.9);
      // butter crocks tied with cloth
      for (let i = 0; i < 4; i++) { crock(T, x0 + 12 + i * 34, shelves[1], 24, 22, Ea, 3.4, { band: true }); T.rect(x0 + 12 + i * 34 - 8, shelves[1] - 24, 16, 3, at(Bn, 1.6 + (i % 2) * 0.4)); T.rect(x0 + 12 + i * 34 - 8, shelves[1] - 22, 16, 1, at(Bn, 0.8)); }
      // a wire of hanging cloth-bound cheeses under the top shelf
      for (let i = 0; i < 4; i++) { const hx = x0 + 18 + i * 32; chainV(T, hx, shelves[0] + 5, shelves[0] + 18, Ir, 2); for (let j = 0; j < 14; j++) { const hw = Math.round(8 * Math.sqrt(Math.max(0, 1 - Math.pow((j - 7) / 7.2, 2)))); for (let q = -hw; q <= hw; q++) T.px(hx + q, shelves[0] + 18 + j, at(Bn, 1.4 + (q > hw * 0.3 ? 0.8 : q < -hw * 0.4 ? -0.6 : 0) - (j > 11 ? 0.5 : 0))); } T.rect(hx - 1, shelves[0] + 17, 3, 2, at(Rg, 2)); }
      for (let i = 0; i < 5; i++) crock(T, x0 + 8 + i * 28, shelves[2], 18, 14 + (i % 2) * 4, Ea, 2.6 + (i % 3) * 0.4); cw(x0 + 4, shelves[3], 3, 40, 12, Bz, 2.2); cw(x0 + 56, shelves[3], 2, 40, 12, Gd, 1.0); sack(T, x0 + 118, shelves[3], 24, 30, { R: Rg, b: 1.4 }); }
    if (k === 1) { // a great cheese cut: the wedge shows pale
      cheeseDrum(T, x0 + 4, shelves[0] - 14, 50, 14, Gd, 1.0); cheeseDrum(T, x0 + 60, shelves[0] - 18, 48, 18, Bz, 2.6); T.poly([[x0 + 112, shelves[0]], [x0 + 144, shelves[0]], [x0 + 144, shelves[0] - 14], [x0 + 112, shelves[0] - 6]], at(Gd, 2.2)); T.rect(x0 + 112, shelves[0] - 6, 32, 1, at(Gd, 3));
      for (let i = 0; i < 6; i++) T.rect(x0 + 2 + i * 22, shelves[1] - 8 - (i % 3) * 2, 14, 8 + (i % 3) * 2, at(Bn, 1.2 + (i % 2) * 0.6)); // butter pats wrapped in muslin
      for (let i = 0; i < 3; i++) crock(T, x0 + 14 + i * 50, shelves[1] - 10, 32, 30, Ea, 2.4, { band: true }); // (stands on the pats' shelf-board: drawn behind the front row)
      for (let i = 0; i < 6; i++) { const w = 26 + (i % 3) * 6; cheeseDrum(T, x0 + 4 + i * 24, shelves[2] - 10, 20, 10, i % 2 ? Gd : Bz, i % 2 ? 0.9 : 2.4); }
      cw(x0 + 8, shelves[3], 4, 48, 8, Bz, 2.2); cw(x0 + 68, shelves[3], 6, 26, 7, Gd, 0.9); crock(T, x0 + 124, shelves[3], 34, 36, Ea, 3, { band: true }); }
    if (k === 2) { for (let i = 0; i < 3; i++) crock(T, x0 + 14 + i * 32, shelves[0], 24, 22 + (i % 2) * 4, Ea, 2.8 + i * 0.3, { band: true, bandR: true }); candle(T, x0 + 118, shelves[0], 5, 4); pool(T, x0 + 118, shelves[0] - 14, 20, 20, 3, { up: 1 });
      for (let i = 0; i < 8; i++) { cheeseDrum(T, x0 + 2 + i * 20, shelves[1] - 30, 16, 7, Gd, 0.8); cheeseDrum(T, x0 + 2 + i * 20, shelves[1] - 23, 16, 7, Bz, 2.2); cheeseDrum(T, x0 + 2 + i * 20, shelves[1] - 16, 16, 7, Gd, 0.8 + (i % 3) * 0.3); cheeseDrum(T, x0 + 2 + i * 20, shelves[1] - 9, 16, 9, Bz, 2.6); }
      barrel(T, x0 + 6, shelves[2] - 40, 30, 40, { R: Wd, b: 2.6, seed: 4, hoops: [0.14, 0.34, 0.66, 0.86] }); barrel(T, x0 + 44, shelves[2] - 36, 28, 36, { R: Wd, b: 2.2, seed: 9 }); for (let i = 0; i < 3; i++) crock(T, x0 + 92 + i * 22, shelves[2], 18, 22, Ea, 2.6, { band: true });
      for (let i = 0; i < 6; i++) crock(T, x0 + 10 + i * 24, shelves[3], 20, 18 + (i % 3) * 4, Ea, 2.4 + (i % 2) * 0.6); } };
  [0, 1, 2].forEach(bay);
  for (const c of [64, 256, 444]) T.rect(c - 1, 1, 2, 14, at(Ir, 2)); // a drip-rail along the top beam
  beam(T, 0, 0, W, 16, Wd, 3.2); floorLine(T, FL, Ea, 3); T.rect(0, FL + 4, W, H - FL - 4, at(Dp, 1)); pool(T, 256, 150, 90, 70, 2, { up: 1 });
  return T; }

// 5. the smokehouse: two hearths under brick flue-hoods, rails of hung meat, soot-black vault
export function smokehouse() { const H = 240, T = new Tx(H), FL = 228;
  flemish(T, 0, 0, W, H, Ea, 1.4, { seed: 61, v: 0.8 }); shade(T, 0, 0, W, 96, 1); stain(T, 0, 0, W, 200, 1, { seed: 15, dens: 0.35 });
  const HB = new Tx(H); flemish(HB, 0, 0, W, H, Hl, 2.6, { seed: 77 });
  const hearths = [{ x: 110, w: 76, top: 62 }, { x: 372, w: 56, top: 78 }];
  // the flue hood over each hearth: a tapering brick funnel rising to the vault, with a stone lintel
  for (const hh of hearths) { const hw0 = hh.w / 2 + 14; for (let y = 0; y < FL - 62; y++) { const t = y / (FL - 62), hw = Math.round(8 + (hw0 - 8) * Math.pow(t, 1.8)); for (let x = -hw; x <= hw; x++) T.px(hh.x + x, y, lit(HB.get(hh.x + x, y), (x > hw * 0.5 ? 1 : x < -hw * 0.6 ? -1 : 0) + (Math.abs(x) > hw - 2 ? -1 : 0))); }
    T.rect(hh.x - hw0 - 3, FL - 64, hw0 * 2 + 7, 5, at(St, 3.4)); T.rect(hh.x - hw0 - 3, FL - 64, hw0 * 2 + 7, 1, at(St, 4.6)); T.rect(hh.x - hw0 - 3, FL - 60, hw0 * 2 + 7, 1, at(St, 1.4));
    for (const sx of [-hw0 - 3, hw0 - 2]) for (let y = FL - 59; y < FL - 6; y++) T.rect(hh.x + sx, y, 6, 1, at(St, 2.6 + ((y >> 3) % 2 ? 0.4 : -0.4) + (sx > 0 ? 0.6 : 0)));
    inside(T, (x, y) => x > hh.x - hw0 + 3 && x < hh.x + hw0 - 3 && y > FL - 59 && y < FL - 6, hh.x - hw0, FL - 59, hh.x + hw0, FL - 6, () => at(Dp, 0.2));
    // the fire-basket: iron cage with glowing coals and a very small flame, on a stone sill
    const bw = hh.w - 28, bx = hh.x - bw / 2; T.rect(hh.x - hw0 + 3, FL - 8, hw0 * 2 - 6, 3, at(St, 2.8)); for (let j = 0; j < 12; j++) for (let i = 0; i < bw; i++) { const e = i < 2 || i >= bw - 2 || j >= 10; if (e) T.px(bx + i, FL - 22 + j, at(Ir, 2.4 + (i > bw / 2 ? 0.8 : 0))); else T.px(bx + i, FL - 22 + j, at(E.flame, (hash(i, j, 3) < 0.32 ? 1.3 : 0.2) + (j > 6 ? 0.6 : 0) + (hash(i, j, 9) < 0.06 ? 1 : 0))); }
    for (const lx of [bx + 2, bx + bw - 4]) T.rect(lx, FL - 10, 3, 6, at(Ir, 2)); flame(T, hh.x - 5, FL - 22, 5, 1); flame(T, hh.x + 7, FL - 22, 4, 1); pool(T, hh.x, FL - 70, hh.w + 30, 110, 3, { up: 1 }); }
  // the rails: oak poles keyed into the brick at both piers, meat hung on iron hooks in groups, never the same twice
  const rails = [48, 98, 150];
  rails.forEach((ry, ri) => { beam(T, 0, ry, W, 5, Wd, 2.4 - ri * 0.2, { s: ri }); for (let x = 20; x < W; x += 128) T.rect(x + ri * 30, ry - 3, 5, 12, at(Ir, 1.8));
    let x = 4 + ri * 23; while (x < W - 30) { const hv = hash(x, ri, 77); const near = hearths.some((h) => Math.abs(x - h.x) < h.w / 2 + 20 && ry > 100); if (near) { x += 12; continue; }
      if (hv < 0.3) { const n = 1 + Math.floor(hv * 10) % 3; for (let q = 0; q < n; q++) { ham(T, x + 5, ry + 5, 1.2 + (q % 2) * 0.15, E.bark, 3.2 - (hv * 5 % 1)); x += 14; } x += 6; }
      else if (hv < 0.52) { const fw = 20, fh = 30 + Math.floor(hv * 40) % 10; for (let j = 0; j < fh; j++) { const hw = Math.round(fw / 2 * (j < 3 ? 0.7 : j > fh - 6 ? 0.6 + (fh - j) / 15 : 1)); for (let i = -hw; i < hw; i++) { let t = 2.6 + (i > hw * 0.4 ? 1 : i < -hw * 0.6 ? -1 : 0) - (j % 6 === 5 ? 0.9 : 0) - (j > fh - 4 ? 0.6 : 0); if (j < 3 || i === -hw) t = 1.4; T.px(x + 10 + i, ry + 7 + j, at(E.bark, t)); } } for (let i = 3; i < fw - 3; i += 7) T.rect(x + i, ry + 5, 1, 3, at(Ir, 2.2)); x += fw + 9; }
      else if (hv < 0.8) { const n = 3 + Math.floor(hv * 9) % 3; for (let s = 0; s < n; s++) { const sx = x + s * 7; T.rect(sx, ry + 5, 1, 3, at(Rg, 1.4)); for (let j = 0; j < 14 + (s % 2) * 4; j++) { const hw = j < 1 || j > 12 + (s % 2) * 4 ? 1 : 2; for (let i = -hw + 1; i <= hw; i++) T.px(sx + i, ry + 8 + j, at(E.bark, 3.4 + (i > 0 ? 0.8 : -0.6) - (j % 5 === 4 ? 0.8 : 0))); } } x += n * 7 + 6; }
      else { const n = 2 + Math.floor(hv * 7) % 2; for (let s = 0; s < n; s++) { const sx = x + s * 8; for (let j = 0; j < 20; j++) { const hw = j < 3 ? 1 : j < 13 ? 2 : j < 17 ? 1 : 1; for (let i = -hw + 1; i <= hw; i++) T.px(sx + i, ry + 6 + j, at(Ea, 4.2 + (i > 0 ? 0.6 : -0.5) - (j > 16 ? 1 : 0) + (j % 6 === 0 ? -0.6 : 0))); } T.px(sx, ry + 5, at(Ir, 2)); } x += n * 8 + 8; } } });
  // smoke from each hearth climbs the hood into the vault: dithered, cold
  for (const hh of hearths) for (let s = 0; s < 2; s++) for (let j = 0; j < 150; j++) { const t = j / 150, y = FL - 66 - j, cx2 = hh.x - 5 + s * 10 + Math.round(Math.sin(j / 12 + s * 2) * (2 + t * 5)), w = 2 + Math.floor(t * 4); for (let i = -w; i <= w; i++) { const d = Math.abs(i) / w; if (d + (bayer(cx2 + i, y) - 0.5) * 0.9 < 0.8 - t * 0.55) { const c = T.get(cx2 + i, y); if (c >>> 24) T.px(cx2 + i, y, lit(c, 1)); } } }
  floorLine(T, FL, St, 2.4); T.rect(0, FL + 4, W, H - FL - 4, at(Dp, 1));
  return T; }


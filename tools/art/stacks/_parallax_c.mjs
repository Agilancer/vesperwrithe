import { Tx, W, at, hash, cl, E, lit, pool, shade, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, mod, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, girder, skirting, panels, fillBox, globe, turned, dusk, BK, pile, bundle, ironCol } from './_parallax_kit.mjs';
import * as K from './_parallax_kit.mjs';

export function skylightIron() { const H = 224, T = new Tx(H);
  fillBox(T, 0, 0, W, H, () => at(Ir, 1.4));
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32, hw = 26, ys = 56, glass = K.roundArch(cx, ys, hw);
    for (let y = 8; y < 104; y++) for (let x = cx - hw; x < cx + hw; x++) { if (!glass(x, y)) continue; const t = (y - 8) / 96; let c = at(E.sky, 2.4 + t * 2.6); T.px(x, y, c); }
    if (k === 3) K.moon(T, cx + 6, 44, 7, 2);
    for (let q = 0; q < 5; q++) { const sx = cx - 18 + Math.floor(hash(k, q, 8) * 36), sy = 16 + Math.floor(hash(k, q + 9, 8) * 40); if (glass(sx, sy) && !(k === 3)) { T.px(sx, sy, at(E.moon, 1)); T.px(sx + 1, sy, at(E.sky, 6)); } }
    for (let y = 8; y < 104; y++) for (let x = cx - hw; x < cx + hw; x++) { if (!glass(x, y)) continue; const lx = (x - (cx - hw)) % 13, ly = (y - 8) % 16; if (lx === 0 || ly === 0) T.px(x, y, at(Ir, lx === 0 ? 2.2 : 3.4)); }
    K.ring(T, 'round', cx, ys, hw, 4, 104, E.iron, 3.2, { seed: k + 3, n: 8 });
    // a rosette in the spandrel above each arch and an iron plate band
    T.ellipse(cx - hw - 3, 14, 4, 4, (x, y, u, v) => at(Ir, 2.2 + (u * 0.4 - v * 0.6 > 0.3 ? 1 : 0))); }
  for (let k = 0; k <= 8; k++) ironCol(T, k * 64, 10, 104, 7);
  for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Ir, y < 2 ? 4 : y < 5 ? 3 : 1.6));
  for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) T.px(x, 104 + j, at(Wd, [4.4, 3.4, 2.6, 2.2, 1.6, 1.2, 0.8, 0.4][j]));
  for (let k = 0; k < 8; k++) bookcase(T, k * 64 + 3, 112, k * 64 + 61, 216, { seed: 170 + k, up: 3, top: 2, plinth: 4, dim: 0.2 });
  for (const cx of [128, 352]) { hangLamp(T, cx, 112, 126, { r: 6 }); pool(T, cx, 150, 40, 38, 3); }
  skirting(T, 216, 8); dusk(T, 1); return T; }

export function globeHall() { const H = 224, T = new Tx(H), FL = 216;
  // damask wall: dark green lattice with a gilt rosette at the crossings, a dado of oak
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 24, d = ((x - y) % 24 + 24) % 24; let t = 1.4; if (a === 0 || d === 0) t = 0.5; if (a === 12 && d === 12) t = 0; if (a === 0 && d === 0) t = 0; T.px(x, y, at(Gs, t + (x % 24 > 12 ? 0.2 : 0))); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 24, d = ((x - y) % 24 + 24) % 24; if (a === 12 && d === 12 || a === 0 && d === 0) T.px(x, y, at(Gd, 1.2)); }
  for (let y = 0; y < 10; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4 : y < 7 ? 3 : 1.4));
  K.cornice(T, 10, Wd, 3);
  for (let y = 170; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 172 ? 4 : y < 174 ? 3 : 2 + (x % 32 === 0 ? -0.8 : 0)));
  const G = [[84, 46, 3], [262, 36, 7], [418, 28, 11]]; // cx, radius, seed
  for (const [cx, r, sd] of G) { const cy = FL - r - 26;
    // the stand: four turned legs from the horizon ring (at the equator) to the floor, a stretcher ring low down; the back pair hide behind the globe
    for (const dx of [r * 0.45, -r * 0.45]) turned(T, Math.round(cx + dx), cy, FL - 2, Math.max(4, Math.round(r * 0.1)), 2.2);
    globe(T, cx, cy, r, { seed: sd, tilt: 0.38 });
    for (let a = 0; a < 720; a++) { const t = a / 720 * Math.PI * 2, x = Math.round(cx + Math.cos(t) * (r + 3)), y = Math.round(cy + Math.sin(t) * (r + 3)); T.px(x, y, at(Bz, 3.2 + (Math.cos(t) > 0.3 && Math.sin(t) < 0.3 ? 1.4 : 0) + (Math.cos(t) < -0.3 ? -1.2 : 0))); if (r > 36) T.px(x + (Math.cos(t) > 0 ? -1 : 1), y, at(Bz, 2)); }
    for (const s of [-1, 1]) turned(T, Math.round(cx + s * (r + 6)), cy, FL - 2, Math.max(5, Math.round(r * 0.12)), 3);
    for (let x = cx - r - 10; x <= cx + r + 10; x++) for (let j = 0; j < 5; j++) T.px(x, cy - 2 + j, at(Wd, [4.8, 4, 3, 2.2, 1][j]));
    for (let x = cx - r - 8; x <= cx + r + 8; x++) for (let j = 0; j < 3; j++) T.px(x, FL - Math.round(r * 0.35) + j, at(Wd, [3.6, 2.6, 1.4][j]));
    for (let j = 0; j < 7; j++) T.px(cx, cy - r - 4 - j, at(Bz, 3)); T.rect(cx - 1, cy - r - 11, 3, 2, at(Bz, 4)); }
  for (const [cx, r] of G) pool(T, cx, 120, r + 50, 96, 2, { under: false });
  skirting(T, FL, 8); dusk(T, 1); return T; }

export function heapedArchive() { const H = 224, T = new Tx(H), FL = 216;
  for (let k = 0; k < 4; k++) bookcase(T, k * 128 + 3, 8, k * 128 + 125, FL - 2, { seed: 190 + k, up: 3, top: 3, plinth: 3, dim: 0.5, gap: 0.3 });
  // sacks of loose pages and floor piles in front, unlike heights; two crates; a tied-bundle stack
  const piles = [[40, 26, 10], [100, 20, 6], [142, 28, 15], [214, 22, 8], [262, 30, 12], [330, 18, 5], [372, 26, 13], [446, 24, 9], [490, 18, 7]];
  piles.forEach(([cx, w, n], i) => { K.pile(T, cx, FL, w, n, 7 + i * 3, { far: false }); });
  for (const [x, w] of [[170, 34], [300, 30]]) { for (let j = 0; j < 26; j++) for (let i = 0; i < w; i++) { const fr = i < 2 || i >= w - 2 || j < 2 || j >= 24; let t = fr ? 3.4 : 2 + ((j - 2) % 6 === 5 ? -0.8 : 0); if (j === 0) t += 1; if (i === 0) t -= 0.8; T.px(x + i, FL - 26 + j, at(Wd, t)); } for (let q = 0; q < w - 4; q++) T.px(x + 2 + q, FL - 24 + Math.round(q * 20 / (w - 4)), at(Wd, 3.2)); }
  K.pile(T, 187, FL - 26, 22, 5, 71); K.pile(T, 315, FL - 26, 20, 6, 73);
  for (let k = 0; k < 4; k++) K.bundle(T, 70 + k * 7, FL - 4 * 0, 6, 8 + k * 3);
  // low trolley: a deck on two wheels with a tall load
  { const x0 = 400, wy = FL; for (let j = 0; j < 4; j++) for (let i = 0; i < 50; i++) T.px(x0 + i, wy - 14 + j, at(Wd, [4, 3, 2, 1][j])); for (const wx of [x0 + 8, x0 + 42]) T.ellipse(wx, wy - 6, 6, 6, (x, y, u, v) => at(Wd, Math.hypot(u, v) < 0.4 ? 3.8 : Math.hypot(u, v) > 0.8 ? 1.4 : 2.4 + (u > 0.3 ? 0.8 : 0)));
    for (let j = 0; j < 8; j++) { T.px(x0 + 2, wy - 14 - j, at(Wd, 3)); T.px(x0 + 3, wy - 14 - j, at(Wd, 3.8)); } K.pile(T, x0 + 26, wy - 14, 36, 12, 91); }
  skirting(T, FL, 8); dusk(T, 1); return T; }

export function spiralStairs() { const H = 224, T = new Tx(H), FL = 216, GY = 72;
  for (let k = 0; k < 4; k++) { bookcase(T, k * 128 + 3, GY + 12, k * 128 + 125, FL - 2, { seed: 210 + k, up: 3, plinth: 3, dim: 0.4 }); bookcase(T, k * 128 + 3, 6, k * 128 + 125, GY - 2, { seed: 230 + k, up: 3, plinth: 3, dim: 0.5 }); }
  const stairs = [64, 256, 400];
  for (const cx of stairs) panels(T, cx - 44, GY + 12, cx + 44, FL - 2, 0.9, 22);
  // the gallery floor, open over each stair
  for (let j = 0; j < 12; j++) for (let x = 0; x < W; x++) { if (stairs.some((s) => Math.abs(x - s) < 30)) continue; T.px(x, GY - 2 + j, at(Wd, [4.4, 4, 3, 2.4, 2.6, 2.6, 2.2, 2.2, 1.8, 1.4, 1, 0.6][j])); }
  for (const cx of stairs) { const R = 28, n = 10, ph = hash(cx, 1, 2) * 3;
    const tread = (k) => { const th = k * 0.52 + ph, y = FL - 16 * (k + 1) + 0, c = Math.cos(th), tip = Math.round(cx + R * Math.sin(th)), front = c > 0;
      const col = front ? 0 : -1; const x0 = Math.min(cx, tip), x1 = Math.max(cx, tip);
      for (let x = x0; x <= x1; x++) { T.px(x, y, at(Ir, 5 + col)); T.px(x, y + 1, at(Ir, 4 + col)); T.px(x, y + 2, at(Ir, 2.6 + col)); T.px(x, y + 3, at(Dp, 0.5)); }
      // the baluster from the tread's tip up 30 px, and the handrail's thread
      for (let j = 3; j < 33; j++) T.px(tip, y - j, at(Ir, front ? 4.2 : 2.6)); T.px(tip, y - 33, at(Bz, front ? 4 : 2.4)); return [tip, y - 33]; };
    const tops = []; for (let k = 0; k < n; k++) tops.push([k, Math.cos(k * 0.52 + ph)]);
    const draw = (front) => { for (let k = 0; k < n; k++) { const t = tread(k), isF = Math.cos(k * 0.52 + ph) > 0; if (isF !== front) { /* repaint handled below */ } } };
    // back half first, then the centre post, then the front half
    for (let k = 0; k < n; k++) if (Math.cos(k * 0.52 + ph) <= 0) tread(k);
    for (let y = FL - 16 * n - 6; y < FL; y++) for (let i = -4; i <= 4; i++) T.px(cx + i, y, at(Ir, 3.6 + (i < -2 ? -1.2 : i > 2 ? 1.6 : 0.4)));
    for (let k = 0; k < n; k++) if (Math.cos(k * 0.52 + ph) > 0) tread(k);
    // handrail: a line from baluster top to baluster top
    let prev = null; for (let k = 0; k < n; k++) { const th = k * 0.52 + ph, tip = Math.round(cx + R * Math.sin(th)), y = FL - 16 * (k + 1) - 33; if (prev) T.line(prev[0], prev[1], tip, y, at(Bz, Math.cos(th) > 0 ? 3.6 : 2.2)); prev = [tip, y]; }
    // the newel cap and the foot plate
    T.rect(cx - 4, FL - 16 * n - 9, 9, 3, at(Bz, 3)); T.rect(cx - 6, FL - 2, 13, 2, at(Ir, 3)); }
  for (let x = 0; x < W; x += 5) if (!stairs.some((s) => Math.abs(x - s) < 33)) { for (let j = 0; j < 26; j++) T.px(x + 2, GY - 28 + j, at(Wd, 3)); } 
  for (let x = 0; x < W; x++) if (!stairs.some((s) => Math.abs(x - s) < 33)) for (let j = 0; j < 3; j++) T.px(x, GY - 30 + j, at(Wd, [4.6, 3.4, 2][j]));
  skirting(T, FL, 8); dusk(T, 0); return T; }

export function lampTables() { const H = 192, T = new Tx(H), FL = 184;
  for (let k = 0; k < 4; k++) bookcase(T, k * 128 + 3, 8, k * 128 + 125, FL - 6, { seed: 250 + k, up: 3, plinth: 3, dim: 0.4 });
  // three long tables with unlike lamps and things on them; top at 40 over the floor
  const TY = FL - 40;
  for (const [x0, x1] of [[6, 166], [182, 330], [346, 506]]) { for (let j = 0; j < 4; j++) for (let x = x0; x < x1; x++) T.px(x, TY + j, at(Wd, [4.8, 4, 2.8, 1.4][j]));
    for (let y = TY + 4; y < TY + 10; y++) for (let x = x0 + 6; x < x1 - 6; x++) T.px(x, y, at(Wd, y === TY + 4 ? 1.2 : 2.2 - (y > TY + 7 ? 0.6 : 0)));
    for (const lx of [x0 + 8, x1 - 14]) for (let y = TY + 4; y < FL; y++) for (let i = 0; i < 6; i++) T.px(lx + i, y, at(Wd, 2.6 + (i === 0 ? -1 : i === 5 ? 1 : 0)));
    if (x1 - x0 > 150) for (let y = TY + 10; y < TY + 14; y++) for (let x = (x0 + x1) / 2 - 3; x < (x0 + x1) / 2 + 3; x++) T.px(x, y, at(Wd, 2)); }
  const things = [[22, 'lamp'], [46, 'book'], [80, 'ink'], [108, 'lamp2'], [138, 'pile'], [196, 'book'], [224, 'candle'], [262, 'lamp'], [296, 'glass'], [360, 'pile'], [388, 'lamp2'], [420, 'ink'], [450, 'book'], [482, 'lamp']];
  for (const [x, kind] of things) { if (kind === 'lamp') { lampG(T, x, TY); pool(T, x - 2, TY - 6, 30, 22, 2, { under: false }); }
    if (kind === 'lamp2') { T.rect(x - 3, TY - 3, 7, 3, at(Bz, 3)); for (let j = 0; j < 14; j++) { T.px(x, TY - 4 - j, at(Bz, 3)); T.px(x + 1, TY - 4 - j, at(Bz, 4.4)); } for (let j = 0; j < 9; j++) for (let i = -2; i <= 2; i++) T.px(x + i, TY - 26 + j, at(E.glass, 3.4 + (i > 0 ? 1 : -0.6) - (j > 6 ? 0.6 : 0))); T.px(x, TY - 22, at(E.flame, 2.6)); T.px(x, TY - 21, at(E.flame, 1.6)); pool(T, x, TY - 12, 28, 22, 2); }
    if (kind === 'book') { for (let j = 0; j < 3; j++) { for (let i = 0; i < 24; i++) T.px(x - 12 + i, TY - 3 + j, at(Wx, i === 11 || i === 12 ? 0 : (j === 0 ? 1.2 : 0.5))); T.px(x - 13, TY - 3 + j, at(E.carpet, 1.6)); T.px(x + 12, TY - 3 + j, at(E.carpet, 1.6)); } for (let i = 0; i < 8; i++) { T.px(x - 20 + i, TY - 6 + (i >> 1) * 0, 0); } }
    if (kind === 'ink') { for (let j = 0; j < 5; j++) for (let i = -3; i <= 3; i++) T.px(x + i, TY - 5 + j, at(Dp, 1.4 + (i > 1 ? 1.4 : 0) + (j === 0 ? 0.8 : 0))); T.px(x + 2, TY - 6, at(Dp, 3)); for (let j = 0; j < 14; j++) { T.px(x + 1 + (j >> 1), TY - 6 - j, at(Wx, 1.2 + (j % 3 === 0 ? -0.8 : 0))); } for (let j = 0; j < 6; j++) T.px(x + 2 + (j >> 1), TY - 6 - j, at(Wx, 0)); }
    if (kind === 'pile') K.pile(T, x, TY, 22, 5, x);
    if (kind === 'candle') { T.rect(x - 4, TY - 2, 9, 2, at(Bz, 3)); T.rect(x - 1, TY - 8, 3, 6, at(Bz, 3.4)); T.rect(x - 2, TY - 11, 5, 3, at(Bz, 3)); T.rect(x - 1, TY - 18, 3, 7, at(Wx, 1.2)); T.px(x, TY - 19, at(E.flame, 3)); T.px(x, TY - 20, at(E.flame, 2)); pool(T, x, TY - 14, 24, 20, 2); }
    if (kind === 'glass') { T.rect(x - 6, TY - 2, 12, 2, at(Wd, 2)); T.rect(x - 1, TY - 8, 2, 6, at(Bz, 3)); T.ellipse(x, TY - 14, 6, 6, (px, py, u, v) => (Math.hypot(u, v) > 0.78 ? at(Bz, 3 + (u > 0 ? 1 : 0)) : at(E.glass, 3 + (u * 0.5 - v * 0.6 > 0.4 ? 1.8 : 0)))); } }
  skirting(T, FL, 8); dusk(T, 1); return T; }

export function celestialWall() { const H = 224, T = new Tx(H), FL = 216;
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, at(E.sky, 1.3 + (y / 150) * 1.2 * (y < 150 ? 1 : 0.2)));
  const disc = (cx, cy, r, kind, sd) => { T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.94 ? at(Gd, 1.6 + (u * 0.5 - v * 0.6 > 0.2 ? 0.8 : 0)) : d > 0.72 ? at(E.sky, 2.6 + (u * 0.4 - v * 0.5 > 0.3 ? 0.5 : 0)) : at(E.sky, 1.6); });
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; T.px(Math.round(cx + Math.cos(a) * r * 0.83), Math.round(cy + Math.sin(a) * r * 0.83), at(Gd, 2.4)); T.px(Math.round(cx + Math.cos(a) * r * 0.83) + 1, Math.round(cy + Math.sin(a) * r * 0.83), at(Gd, 1.6)); for (let t = 0.2; t < 0.7; t += 0.03) T.px(Math.round(cx + Math.cos(a) * r * t), Math.round(cy + Math.sin(a) * r * t), at(Gd, 0.9)); }
    for (const rr of [0.2, 0.45]) for (let a = 0; a < 360; a += 3) { const t = a * Math.PI / 180; T.px(Math.round(cx + Math.cos(t) * r * rr), Math.round(cy + Math.sin(t) * r * rr), at(Gd, 1.2)); }
    if (kind === 0) { T.ellipse(cx, cy, r * 0.2, r * 0.2, (x, y, u, v) => at(Gd, 3 + (u * 0.4 - v * 0.5 > 0.3 ? 1 : -0.4))); for (let a = 0; a < 12; a++) { const t = a / 12 * Math.PI * 2; for (let q = 0; q < 4; q++) T.px(Math.round(cx + Math.cos(t) * (r * 0.2 + 1 + q)), Math.round(cy + Math.sin(t) * (r * 0.2 + 1 + q)), at(Gd, 2.4)); } }
    else { T.ellipse(cx, cy, r * 0.22, r * 0.22, (x, y, u, v) => at(E.moon, 1 + (u * 0.4 - v * 0.5 > 0.3 ? 1 : 0))); T.ellipse(cx + r * 0.12, cy - r * 0.04, r * 0.2, r * 0.2, () => at(E.sky, 1.6)); } };
  disc(70, 80, 50, 0, 1); disc(250, 76, 38, 1, 2); disc(420, 84, 46, 0, 3);
  // constellations: dots joined by thin lines
  const cons = [[[150, 30], [162, 40], [176, 38], [188, 50], [182, 66], [168, 60]], [[330, 26], [344, 36], [352, 52], [366, 48], [378, 60]], [[480, 28], [496, 40], [504, 58]], [[10, 34], [22, 30], [34, 40], [30, 52]], [[110, 140], [126, 128], [142, 134], [150, 120]], [[300, 130], [314, 140], [330, 134], [340, 146], [352, 130]]];
  for (const c of cons) { for (let i = 0; i + 1 < c.length; i++) T.line(c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], at(E.sky, 4.4)); for (const [x, y] of c) { T.px(x, y, at(E.moon, 2)); T.px(x - 1, y, at(E.moon, 0.6)); T.px(x + 1, y, at(E.moon, 0.6)); T.px(x, y - 1, at(E.moon, 0.6)); T.px(x, y + 1, at(E.moon, 0.6)); } }
  for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4 : y < 6 ? 3 : 1.4));
  for (let k = 0; k <= 8; k++) for (let y = 8; y < 150; y++) for (let i = -3; i < 4; i++) if (!(k === 8)) T.px(k * 64 + i, y, at(Wd, 0.4)), 0;
  for (let y = 150; y < 156; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, [4.6, 3.4, 2.4, 1.8, 1, 0.5][y - 150]));
  for (let k = 0; k < 4; k++) bookcase(T, k * 128 + 3, 156, k * 128 + 125, FL - 2, { seed: 270 + k, up: 3, top: 2, plinth: 3, pitch: 14 });
  skirting(T, FL, 8); dusk(T, 1); return T; }

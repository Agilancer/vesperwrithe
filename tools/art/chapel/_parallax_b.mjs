// Chapel parallax, part B: reredos, painted vault, tombs, hatchments, doom, bell loft.
import { Tx, W, at, hash, E, Mb, St, Dp, Wd, Ir, Gd, Bz, Fl, Sk, lit, pool, shade, ashlar, ring, plinth, shaft, lancet, roundArch, paste, figure, bell, bellBig, chainV,
  Glass, lancetGlass, glassPaint, leafCap, pier, ribArc, boss, corbel, pinnacle, oak, raven, fleur, glassLight, toPool, fillP, rectP, ogee, spr, foilP } from './_parallax_kit.mjs';
import { stringCourse, glazed } from './_parallax_a.mjs';
const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, GV = E.glassV, Pl = E.pool, Hl = E.hall;
const star = (T, x, y, R, b) => { T.px(x, y, at(R, b + 1)); T.px(x - 1, y, at(R, b)); T.px(x + 1, y, at(R, b)); T.px(x, y - 1, at(R, b)); T.px(x, y + 1, at(R, b - 0.4)); };
// a gilt frame (ring of a lancet) with a lit inner lip
const gilt = (T, cx, ys, hw, t, y1, sd) => ring(T, 'lancet', cx, ys, hw, t, y1, Gd, 2.7, { seed: sd, n: 6 });

// ---------------------------------------------------------------- 7
const EMBL = {
  lily: ['....a....', '...aaa...', '..aaaaa..', '.aa.a.aa.', 'aaa.a.aaa', 'aaaaaaaaa', '..aaaaa..', '...aaa...', '..aa.aa..'],
  bell: ['....a....', '...aaa...', '..aaaaa..', '..aaaaa..', '.aaaaaaa.', '.aaaaaaa.', 'aaaaaaaaa', 'aaaaaaaaa', '....a....'],
  cross: ['...aaa...', '...aaa...', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa', '...aaa...', '...aaa...', '...aaa...', '...aaa...'],
  sun: ['a..a.a..a', '.a.aaa.a.', '..aaaaa..', 'aaaaaaaaa', '.aaaaaaa.', 'aaaaaaaaa', '..aaaaa..', '.a.aaa.a.', 'a..a.a..a'],
  chalice: ['aaaaaaaaa', 'aaaaaaaaa', '.aaaaaaa.', '..aaaaa..', '...aaa...', '....a....', '....a....', '..aaaaa..', '.aaaaaaa.'],
  crown: ['a...a...a', 'aa.aaa.aa', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa', 'aaaaaaaaa'],
  dove: ['..aa.....', '.aaaa..aa', 'aaaaaaaaa', '.aaaaaaa.', '..aaaaa..', '...aaa...', '..a..a...'],
  key: ['..aaa....', '.a...a...', '.a...a...', '..aaa....', '...a.....', '...aaaaaa', '...a.a.a.', '...a.a.a.'],
};
export function reredosTiers() { const H = 240, T = new Tx(H), FL = 216;
  // the dark painted wall behind and the stepped gilt frame
  ashlar(T, 0, 0, W, FL, E.deep, 1.8, { seed: 71, ws: [24, 32] });
  const niche = (cx, ys, hw, y1, sd, fh, pose, tier) => { const L = lancet(cx, ys, hw);
    fillP(T, L, cx - hw, Math.floor(ys - Math.sqrt(3) * hw) - 1, cx + hw + 1, y1, (x, y) => { const lat = ((x + y) % 8 === 0 || ((x - y) % 8 + 8) % 8 === 0); return at(tier === 1 ? E.glass : E.carpet, (tier === 1 ? 0.8 : 0.9) + (lat ? -0.5 : 0) + (x > cx ? 0.3 : 0) + (hash(x >> 3, y >> 3, sd) > 0.92 ? 0.5 : 0)); });
    figure(T, cx, y1 - 6, fh, { R: Mb, b: 4, pose, seed: sd }); T.ellipse(cx, y1 - 6 - fh + Math.round(fh * 0.075), 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(Gd, 2.8 + (u * 0.5 - v * 0.7 > 0.2 ? 1 : 0)) : 0));
    gilt(T, cx, ys, hw, 4, y1, sd); for (let x = cx - hw - 4; x <= cx + hw + 4; x++) { T.px(x, y1, at(Gd, 4)); T.px(x, y1 + 1, at(Gd, 2.6)); T.px(x, y1 + 2, at(Gd, 1.4)); } };
  const poses = ['robed', 'book', 'sword', 'orant', 'spear', 'urn', 'angel', 'robed'];
  for (let k = 0; k < 8; k++) niche(32 + 64 * k, 126, 24, 176, k + 1, 54, poses[k], 1);
  for (let k = 0; k < 8; k++) niche(64 * k, 66, 17, 112, k + 20, 38, poses[(k + 3) % 8], 2);
  // the cresting: gilt ogee gablets with crockets and finials, a pinnacle between
  for (let k = 0; k < 8; k++) { const cx = 64 * k, O = ogee(cx, 24, 28, 24); fillP(T, (x, y) => O(x, y) && y < 24, cx - 28, 0, cx + 29, 24, (x, y) => { const e = !O(x - 1, y) || !O(x + 1, y) || !O(x, y - 1); const inr = !(O(x - 3, y) && O(x + 3, y) && O(x, y - 3)); return at(e ? Gd : inr ? Gd : E.carpet, e ? 3.4 + (x > cx ? 0.6 : 0) : inr ? 2.2 : 1.2); });
    for (let j = 0; j < 7; j++) { const c = k % 2 ? 5 : 3; T.px(cx + (j - 3) * 2, 12 - Math.abs(j - 3) + (k % 2 ? 2 : 0), at(Gd, c - 1)); } }
  for (let k = 0; k < 8; k++) pinnacle(T, 32 + 64 * k, 40, 30, 5, Gd, 2.8);
  // string courses of gilt between tiers, then the predella: sixteen small panels
  for (const y of [112, 176]) for (let j = 0; j < 4; j++) for (let x = 0; x < W; x++) T.px(x, y + (y === 112 ? 0 : 0) + j - (y === 176 ? 0 : 0), at(Gd, [4, 3, 2.2, 1.2][j] + ((x % 8) < 3 && j === 1 ? -0.6 : 0)));
  for (let y = 180; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Gd, y === 180 ? 3 : 1.2));
  for (let k = 0; k < 16; k++) { const x0 = 32 * k + 2, kinds = Object.keys(EMBL), em = kinds[(k * 3 + (k >> 3)) % 8], ground = [E.glass, CP, Vd, GV][(k + (k >> 2)) % 4]; T.rect(x0, 183, 28, 31, at(ground, 1.2 + (hash(k, 3, 3) > 0.6 ? 0.4 : 0))); for (let y = 183; y < 214; y++) { T.px(x0, y, at(ground, 0.4)); T.px(x0 + 27, y, at(ground, 2)); } for (let x = x0; x < x0 + 28; x++) { T.px(x, 183, at(ground, 2)); T.px(x, 213, at(ground, 0.2)); }
    spr(T, x0 + 9, 190, EMBL[em], { a: at(Gd, 3.2) }); for (let q = 0; q < 3; q++) star(T, x0 + 5 + q * 9 + (k % 3), 207 + (q % 2), Gd, 2); }
  plinth(T, FL, H, Mb, 3.8, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 8
export function vaultSpringing() { const H = 224, T = new Tx(H), FL = 204, bay = 128;
  // the painted web: a blue ground with gold stars, in four bays under pointed wall ribs
  ashlar(T, 0, 0, W, FL, Mb, 3.6, { seed: 81, ws: [16, 24, 32], v: 0.5 });
  for (let k = 0; k < 4; k++) { const cx = 64 + bay * k, L = lancet(cx, 120, 58);
    fillP(T, L, cx - 60, 0, cx + 61, 120, (x, y) => { const rad = Math.hypot(x - cx, y - 120) / 62; return at(E.glass, 0.7 + (y < 40 ? 0.6 : 0) + ((x - cx) * 0.5 - (y - 40)) * 0 + (hash(x >> 4, y >> 4, k) > 0.85 ? 0.5 : 0)); });
    for (let q = 0; q < 14; q++) { const sx = cx - 46 + Math.floor(hash(q, 1, k + 3) * 92), sy = 20 + Math.floor(hash(q, 2, k + 3) * 88); if (L(sx, sy) && L(sx - 6, sy) && L(sx + 6, sy)) star(T, sx, sy, Gd, 2.4 + (hash(q, 3, k) > 0.6 ? 0.8 : 0)); }
    // the two diagonal ribs from the springers meet at a boss; the wall rib is the arch itself
    ring(T, 'round', cx, 120, 58, 5, 120, Mb, 4.2, { seed: k + 40, n: 8 }); ring(T, 'lancet', cx, 120, 58, 7, 120, Mb, 4.6, { seed: k + 10, n: 9 });
    const bc = cx, by = 120 - 58; boss(T, bc, by, 7, Mb, 4.2, { R2: Gd, b2: 3, petals: [6, 8, 5, 7][k] });
    if (k === 1) for (let q = 0; q < 14; q++) T.px(cx + 8 + q * 2, by + 6 + (q >> 1), at(E.iron, 2.8)); // a crack and a cobweb thread
  }
  // springing: capitals on wall shafts, shafts down to a string course and a dado of painted consecration crosses
  for (let k = 0; k < 4; k++) { const px = k * bay; corbel(T, px, 116, 14, 12, Mb, 4); leafCap(T, px, 112, 14, 6, Mb, 4.6, k); shaft(T, px, 128, FL, 6, Mb, 4.1, { cap: 0, base: 8 }); }
  stringCourse(T, 132, Mb, 4.6, 3);
  for (let k = 0; k < 4; k++) { const cx = 64 + bay * k; T.ellipse(cx, 164, 15, 15, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(CP, 2.4 + (u > 0.3 ? 0.6 : 0)) : at(Mb, 5 + (u * 0.4 - v * 0.6 > 0.3 ? 0.5 : 0))));
    for (let j = -10; j <= 10; j++) { T.px(cx + j, 164, at(CP, 2.4)); T.px(cx, 164 + j, at(CP, 2.4)); T.px(cx + j, 165, at(CP, 1.4)); T.px(cx + 1, 164 + j, at(CP, 1.4)); }
    for (const s of [-1, 1]) { T.rect(cx + s * 24 - 1, 168, 3, 10, at(Ir, 3)); T.rect(cx + s * 24 - 4, 178, 9, 2, at(Ir, 3.6)); T.rect(cx + s * 24 - 1, 172, 3, 6, at(Wx, 1.8)); T.px(cx + s * 24, 170, at(Fl, 3.2)); T.px(cx + s * 24, 171, at(Fl, 2.2)); } }
  for (let x = 0; x < W; x++) { T.px(x, 144, at(CP, 1)); T.px(x, 145, at(Gd, 1.6)); }
  plinth(T, FL, H, Mb, 3.6, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 9
// a recumbent effigy in profile on a chest top at y (surface), head left; kind 0 knight (crossed legs, a dog at the feet), 1 lady (long gown, a lap-dog), 2 priest (chasuble)
export function effigy(T, x0, y, kind, R, b) { const len = 58, ps = (px, py, t) => T.px(x0 + px, y - py, at(R, t));
  const prof = [2, 3, 3, 4, 6, 7, 6, 7, 9, 9, 8, 7, 7, 8, 8, 7, 6, 6, 5, 5, 6, 6, 5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 5, 5, 5, 5, 5, 4, 3, 3, 3, 3];
  for (let i = 0; i < len; i++) { let h = Math.round((prof[i] ?? 3) * 1.6); if (kind === 1 && i > 20) h = 6 + (i % 9 === 0 ? 1 : 0); if (kind === 2 && i > 10 && i < 44) h = 9 + (i % 7 === 3 ? 1 : 0); if (kind === 0 && i > 34 && i < 46) h = 6 + (i % 4 < 2 ? 2 : 0);
    for (let j = 0; j < h + 1; j++) { const t = b + (j === h ? 1.6 : j > h * 0.6 ? 0.6 : -0.6) - (i % 6 === 5 ? 0.7 : 0); ps(i, j + 1, t); } }
  // the praying hands: upright, joined, on the breast
  const hx = kind === 1 ? 24 : 20; for (let j = 0; j < 6; j++) { ps(hx, 14 + j, b + 1); ps(hx + 1, 14 + j, b + 0.2); } ps(hx, 20, b + 1.8);
  // head on a cushion with tassels, a helm under the knight's head
  for (let i = -1; i < 11; i++) { ps(i, 1, b - 1.2); } ps(-1, 2, b - 0.4); ps(-1, 3, b - 1); ps(11, 2, b - 1.4);
  if (kind === 0) { for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) ps(len + i, 1 + j, b - 0.4 + (j === 2 ? 1 : 0) - (i > 5 ? 0.6 : 0)); ps(len + 6, 5, b + 0.8); ps(len + 7, 4, b + 0.4); ps(len + 7, 3, b - 0.5); ps(len, 5, b + 0.8); for (const i of [2, 3]) ps(len + i + 1, 4, b + 1.2); }
  else if (kind === 1) { for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) if (!(i > 3 && j > 1)) ps(len + 1 + i, 1 + j, b + 0.4 - (i > 4 ? 0.6 : 0) + (j === 2 ? 1 : 0)); }
  else { for (let i = 0; i < 4; i++) ps(len + i, 1 + (i > 1 ? 1 : 0), b - 0.6); ps(len + 1, 3, b + 0.8); } }
export function tombRecesses() { const H = 224, T = new Tx(H), FL = 204; ashlar(T, 0, 0, W, FL, St, 3.1, { seed: 91, ws: [16, 24, 32] });
  const heads = ['lancet', 'ogee', 'round', 'lancet'];
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, hw = 54, kind = heads[k], ys = 112, P = kind === 'lancet' ? lancet(cx, ys, hw) : kind === 'round' ? roundArch(cx, ys, hw) : ogee(cx, ys, hw, 50);
    const I = new Tx(H); ashlar(I, cx - hw - 2, 20, cx + hw + 3, FL, E.deep, 1.6 + (k === 2 ? 0.6 : 0), { seed: k + 3, ws: [16, 24] }); paste(T, I, P, cx - hw - 1, 20, cx + hw + 1, FL);
    if (kind === 'lancet') ring(T, 'lancet', cx, ys, hw, 7, FL, Mb, 4.3, { seed: k, n: 9 }); else if (kind === 'round') ring(T, 'round', cx, ys, hw, 7, FL, Mb, 4.3, { seed: k, n: 9 });
    else { const O2 = ogee(cx, ys, hw + 7, 57); fillP(T, (x, y) => O2(x, y) && !P(x, y), cx - hw - 8, ys - 60, cx + hw + 8, FL, (x, y) => at(Mb, 4.1 + (x > cx ? 0.5 : -0.2) + (!O2(x, y - 1) ? 1 : 0) + (y > ys && (hash(y >> 3, x < cx ? 0 : 1, 6) > 0.8) ? -0.5 : 0))); fleur(T, cx, ys - 63, Gd, 3); for (let q = 1; q < 5; q++) { T.px(cx - q * 9 - 1, ys - 56 + q * 9 - 18, at(Mb, 5)); T.px(cx + q * 9 + 1, ys - 56 + q * 9 - 18, at(Mb, 5.4)); } }
    // a canopy vault soffit and a brass on the back wall
    const by = 86; for (let q = 0; q < 2; q++) { lancetGlass(T, cx + (q ? 28 : -28), 54, 7, 80, { paint: glassPaint(q ? 'lilies' : 'medal', k + q), seed: k + q, dim: -1.4 }); ring(T, 'lancet', cx + (q ? 28 : -28), 54, 7, 2, 80, E.deep, 3.6, { n: 3 }); } T.rect(cx - 8, by, 17, 24, at(Bz, 3.6)); T.rect(cx - 8, by, 17, 1, at(Bz, 5)); T.rect(cx + 8, by, 1, 24, at(Bz, 4.4)); T.rect(cx - 8, by + 23, 17, 1, at(Bz, 1.8)); for (let q = 0; q < 6; q++) T.rect(cx - 6, by + 4 + q * 3, 13 - (q % 3) * 3, 1, at(Bz, 2.2)); T.ellipse(cx, by + 6, 2, 2, (x, y) => at(Bz, 2.6));
    // the tomb chest: slab, panels of quatrefoils with painted shields, an effigy on top
    const cy = FL - 40, cx0 = cx - 40; for (let y = cy; y < FL; y++) for (let x = cx0; x < cx0 + 81; x++) { const dx = x - cx0, ed = dx < 2 || dx > 78; T.px(x, y, at(Mb, 3.6 + (y === cy ? 1.8 : 0) + (dx > 60 ? 0.4 : 0) - (ed ? 1 : 0) - (y > FL - 3 ? 0.8 : 0))); }
    for (let q = 0; q < 4; q++) { const qx = cx0 + 10 + q * 20, qy = cy + 21; T.ellipse(qx, qy, 8, 8, (x, y, u, v) => (Math.abs(u) + Math.abs(v) < 0.7 || Math.hypot(u, v) > 0.75 ? 0 : at(E.deep, 1.4))); for (const [dx, dy] of [[0, -5], [0, 5], [-5, 0], [5, 0]]) T.ellipse(qx + dx, qy + dy, 3.4, 3.4, (x, y, u, v) => at(E.deep, 1.1 + (u > 0.3 ? 0.4 : 0)));
      T.rect(qx - 3, qy - 3, 7, 8, at(Mb, 4)); const sh = [[CP, 2.4], [E.glass, 2.4], [Gd, 2.6], [Vd, 1.6]][(q + k) % 4]; for (let j = 0; j < 7; j++) { const hw = j < 4 ? 3 : 3 - (j - 3); for (let i = -hw; i <= hw; i++) T.px(qx + i, qy - 3 + j, at(sh[0], sh[1] + (i > 0 ? 0.5 : -0.3))); } }
    effigy(T, cx - 40, cy - 1 + 0, k % 3, Mb, 4.4); for (let x = cx0 - 3; x < cx0 + 84; x++) { T.px(x, cy - 1, at(Mb, 5.4)); T.px(x, cy, at(Mb, 6)); T.px(x, cy + 1, at(Mb, 2.6)); } }
  for (let k = 0; k < 4; k++) { const px = k * 128; shaft(T, px, 30, FL, 8, Mb, 4.2, { cap: 8, base: 8 }); }
  raven(T, 64 + 128 * 2 + 30, 112 - 50 + 7, 2, -1);
  plinth(T, FL, H, St, 4.6, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 10
const SHIELDS = [(T, x, y, w, h) => { fillP(T, () => true, x, y, x + w, y + h, (X, Y) => at(CP, 2.2 + (X > x + w / 2 ? 0.4 : 0))); for (let i = 0; i < w; i++) T.rect(x + i, y + Math.round(i * 0.8) + 2, 1, 4, at(Wx, 1.6)); },
  (T, x, y, w, h) => { fillP(T, () => true, x, y, x + w, y + h, (X, Y) => at(E.glass, 2.4 + (X > x + w / 2 ? 0.5 : -0.2))); T.rect(x + w / 2 - 1, y, 3, h, at(Gd, 3)); T.rect(x, y + h / 2 - 1, w, 3, at(Gd, 3)); },
  (T, x, y, w, h) => { fillP(T, () => true, x, y, x + w, y + h, (X, Y) => at(((X - x < w / 2) === (Y - y < h / 2)) ? Gd : E.iron, ((X - x < w / 2) === (Y - y < h / 2)) ? 3 : 1.6)); }];
function lozenge(T, cx, cy, r, k) { const D = (rr) => [[cx, cy - rr], [cx + rr, cy], [cx, cy + rr], [cx - rr, cy]];
  T.poly(D(r), (x, y) => at(Gd, 2.6 + (x > cx && y < cy ? 0.8 : -0.4))); T.poly(D(r - 2), (x, y) => at(E.iron, 0.8 + (x > cx && y < cy ? 0.4 : 0))); T.poly(D(r - 4), (x, y) => at(E.iron, 1.0));
  const sw = Math.round(r * 0.52), sh = Math.round(r * 0.62), sx = cx - (sw >> 1), sy = cy - Math.round(sh * 0.45); SHIELDS[k % 3](T, sx, sy, sw, sh - 3); for (let j = 0; j < 3; j++) for (let i = 0; i < sw; i++) if (i === 0 || i === sw - 1 || j === 2 && i > 1 && i < sw - 2) T.px(sx + i, sy + sh - 3 + j, at(Gd, 2.6));
  // mantling over the shield and a helm crest above; a motto scroll below
  for (let i = -6; i <= 6; i++) { T.px(cx + i, sy - 3 - Math.round(Math.abs(i) * 0.3), at(Wx, 1)); T.px(cx + i, sy - 4 - Math.round(Math.abs(i) * 0.3), at(Wx, 0.4)); } T.rect(cx - 3, sy - 6, 7, 3, at(Ir, 3.2)); T.rect(cx - 1, sy - 8, 3, 2, at(Gd, 3));
  T.rect(cx - 9, cy + Math.round(r * 0.52), 19, 3, at(Wx, 1.4)); T.rect(cx - 9, cy + Math.round(r * 0.52), 19, 1, at(Wx, 2.2)); T.px(cx - 10, cy + Math.round(r * 0.52) + 1, at(Wx, 0.5)); T.px(cx + 10, cy + Math.round(r * 0.52) + 1, at(Wx, 0.5)); }
export function hatchmentWall() { const H = 208, T = new Tx(H), FL = 180; ashlar(T, 0, 0, W, FL, E.deep, 3.0, { seed: 101, ws: [24, 32] });
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) if (y > 90 && y < FL && hash(x >> 5, y >> 4, 4) > 0.97) T.px(x, y, at(E.deep, 2.2));
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k;
    // a lozenge hatchment hung from a nail by a cord
    const r = 34 + (k % 2) * 4, cy = 62 + (k % 2) * 4; T.rect(cx, cy - r - 12, 1, 12, at(Wx, 0.6)); T.rect(cx - 1, cy - r - 14, 3, 3, at(Ir, 4)); lozenge(T, cx, cy, r, k);
    // below: a ledger tablet of marble with a pediment and a drape, letters as dashes
    const ty = 108 + (k === 2 ? 4 : 0), tw = 44, th = 54; T.rect(cx - tw / 2, ty, tw, th, at(Mb, 4.0)); for (let y = ty; y < ty + th; y++) { T.px(cx - tw / 2, y, at(Mb, 2.6)); T.px(cx + tw / 2 - 1, y, at(Mb, 5)); } for (let x = cx - tw / 2; x < cx + tw / 2; x++) { T.px(x, ty, at(Mb, 5.6)); T.px(x, ty + th - 1, at(Mb, 2)); }
    T.poly([[cx - tw / 2 - 3, ty], [cx, ty - 10], [cx + tw / 2 + 3, ty]], (x, y) => at(Mb, 4.6 + (x > cx ? 0.6 : -0.2))); for (let x = cx - tw / 2 - 3; x < cx + tw / 2 + 3; x++) T.px(x, ty, at(Mb, 2.4));
    for (let q = 0; q < 6; q++) { const lw = 30 - (q % 3) * 6 - (q === 5 ? 8 : 0); T.rect(cx - lw / 2, ty + 8 + q * 6, lw, 2, at(Mb, 2.4)); } T.rect(cx - 5, ty - 18, 11, 2, at(Mb, 3.4)); // an urn on the pediment
    for (let j = 0; j < 8; j++) { const hw = [2, 3, 4, 4, 4, 3, 2, 1][j]; for (let i = -hw; i <= hw; i++) T.px(cx + i, ty - 18 + 2 + j - 8 + 8 - 8, at(Mb, 4.2 + (i > 0 ? 1 : -0.6))); }
    // between: a funeral helm on a bracket, and tattered colours on a rod
    const hx = cx + 64; T.rect(hx - 6, 104, 13, 2, at(Ir, 4)); T.rect(hx - 1, 104, 3, 8, at(Ir, 2.6)); for (let j = 0; j < 12; j++) { const w2 = Math.round(5 - Math.abs(j - 6) * 0.2 - (j > 9 ? 1 : 0)); for (let i = -w2; i <= w2; i++) T.px(hx + i, 92 + j, at(E.iron, 3.2 + (i > 1 ? 1.2 : i < -2 ? -1 : 0) + (j === 0 ? 0.8 : 0))); } T.rect(hx - 1, 88, 3, 5, at(CP, 2)); T.px(hx, 87, at(CP, 3)); T.rect(hx - 4, 96, 9, 1, at(E.iron, 0.6)); T.rect(hx - 4, 98, 9, 1, at(E.iron, 0.6)); }
  for (const bx of [0, 2]) { const x0 = 64 + 128 * bx + 64 - 20; T.rect(x0 - 3, 20, 46, 3, at(Wd, 3.6)); for (let q = 0; q < 2; q++) { const fx = x0 + q * 24 + 1; for (let j = 0; j < 44; j++) { const wv = Math.round(Math.sin(j * 0.18 + q) * 1.4), len = j > 36 ? 14 - (j - 36) * 2 : 14; for (let i = 0; i < len; i++) if (!(j > 30 && (i + j) % 5 === 0)) T.px(fx + i + wv, 23 + j, at(q ? E.glass : CP, 1.6 + (i > len * 0.6 ? 0.8 : i < 3 ? -0.8 : 0) - (j > 38 ? 0.6 : 0))); } for (let i = 0; i < 5; i++) T.px(fx + i * 3, 23, at(Ir, 3)); } }
  plinth(T, FL, H, Mb, 3.4, { slab: 32 }); for (let y = FL + 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2.2 + (y % 8 === 0 ? -0.8 : 0) + (hash(x >> 4, y >> 3, 5) > 0.82 ? 0.6 : 0)));
  return T; }

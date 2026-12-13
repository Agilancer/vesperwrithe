// Chapel bgobj, part B: bell, font, tomb, rood, screen, crypt gate, nave bay.
import { mk, puff, P, Ee, bar, Tx, W, at, hash, E, Mb, St, Dp, Wd, Ir, Gd, Bz, Fl, lit, Glass, GPAL, lancetGlass, glassPaint, leafCap, pier, boss, corbel, pinnacle, raven, fleur, fillP, rectP, ogee, lancet, roundArch,
  ashlar, ring, plinth, shaft, paste, foilP, statue, gableG, tap, hand, face, shade, pool, bellBig, chainV, glassLight, spr } from './_bgobj_kit.mjs';
import { stringCourse } from './_parallax_a.mjs';
import { effigy } from './_parallax_b.mjs';
import { wheelBell } from './_parallax_c.mjs';
const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, GV = E.glassV, Pl = E.pool, Hl = E.hall, Gl = E.glass;
const polyBar = (T, x0, y0, x1, y1, w, fn) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; T.poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], fn); };
const slab = (T, x, y, w, h, b, R = Mb, c = 0) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 2 ? 0.8 : 0); if (j === 0) t = b + 1.6; if (j === h - 1) t = b - 1.4; else if (c && j % c === c - 1) t = b - 0.9; T.px(x + i, y + j, at(R, t)); } };
const wallIn = (T, pred, x0, y0, x1, y1, R, b, sd = 1) => { const S = new Tx(T.h); ashlar(S, x0 - 2, y0, x1 + 2, y1, R, b, { seed: sd, ws: [16, 24, 32] }); paste(T, S, pred, x0, y0, x1, y1); };
const oakBeam = (T, x, y, w, h, b = 3) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, b + (j === 0 ? 1.4 : j === h - 1 ? -1.4 : 0) + (i === 0 ? -0.6 : i === w - 1 ? 0.4 : 0))); };

// ---------------------------------------------------------------- 6 great bell
export function greatBell() { return mk(220, (T, cx) => { const FL = 212; wheelBell(T, cx, 82, 124, 0, { FL });
  // a stone sill under the frame and a trap with the rope going down
  for (let j = 0; j < 4; j++) T.rect(cx - 124 + j, FL + j, 248 - j * 2, 1, at(St, 4.6 - j * 0.6)); }); }

// ---------------------------------------------------------------- 7 font and cover
export function fontCover() { return mk(158, (T, cx) => { const FL = 152;
  slab(T, cx - 56, FL - 6, 112, 6, 3.4); slab(T, cx - 46, FL - 12, 92, 6, 3.8); slab(T, cx - 34, FL - 18, 68, 6, 4.2);
  // the stem: a stout core and four slim shafts, a moulded base and a capital
  T.rect(cx - 11, FL - 46, 22, 28, at(Mb, 4)); for (let y = FL - 46; y < FL - 18; y++) { T.px(cx - 11, y, at(Mb, 2.4)); T.px(cx - 10, y, at(Mb, 3.2)); T.px(cx + 10, y, at(Mb, 5.2)); T.px(cx + 9, y, at(Mb, 4.8)); }
  for (const dx of [-17, -9, 9, 17]) { T.rect(cx + dx - 2, FL - 44, 4, 26, at(Mb, 3.6 + (dx > 0 ? 0.8 : -0.6))); T.rect(cx + dx - 3, FL - 24, 6, 3, at(Mb, 4)); T.rect(cx + dx - 3, FL - 46, 6, 3, at(Mb, 4.6)); }
  // the bowl: an octagon of three visible faces, each carved with a shield or quatrefoil, a lip
  const top = FL - 78, bot = FL - 46; for (const [a, b, tn, k] of [[-40, -14, 3.0, 0], [-14, 14, 4.0, 1], [14, 40, 5.0, 2]]) { for (let y = top; y < bot; y++) { const t = (y - top) / (bot - top), w2 = 1 - t * 0.12; for (let x = cx + a; x < cx + b; x++) T.px(x, y, at(Mb, tn + (x === cx + a ? -0.8 : x === cx + b - 1 ? 0.6 : 0) - (y > bot - 3 ? 0.8 : 0))); }
    const mx = cx + (a + b) / 2, fy = top + 16; if (k === 1) { const P2 = foilP(mx, fy, 9, 4); fillP(T, P2, mx - 12, fy - 12, mx + 13, fy + 13, (x, y) => at(Mb, !P2(x - 1, y) || !P2(x, y - 1) ? 2.2 : 3.2)); T.rect(mx - 2, fy - 2, 5, 5, at(Gd, 3)); } else { for (let j = 0; j < 14; j++) { const hw = j < 8 ? 6 : Math.round(6 - (j - 7) * 0.9); for (let i = -hw; i <= hw; i++) T.px(mx + i, fy - 7 + j, at(k ? E.glass : CP, 2 + (i > 0 ? 0.6 : -0.3))); } T.rect(mx - 6, fy - 7, 13, 1, at(Gd, 3)); } }
  for (let x = cx - 44; x < cx + 44; x++) for (let j = 0; j < 4; j++) T.px(x, top - 4 + j, at(Mb, [5.8, 4.6, 3.4, 2][j]));
  // the cover: a tall octagonal oak spire in tiers with crockets, a gilt finial, resting on the lip
  for (let j = 0; j < 62; j++) { const t = j / 62, hw = Math.max(2, Math.round(40 * (1 - Math.pow(t, 0.8)) + 2)); const y = top - 5 - j; for (let i = -hw; i <= hw; i++) T.px(cx + i, y, at(Wd, 3 + (i > hw * 0.3 ? 1 : i < -hw * 0.4 ? -0.8 : 0) + (j % 8 === 0 ? -0.8 : 0) + (j % 16 === 0 ? -0.6 : 0))); if (j % 8 === 4) { T.px(cx - hw - 1, y, at(Wd, 3.4)); T.px(cx + hw + 1, y, at(Wd, 4.4)); T.px(cx - hw - 2, y + 1, at(Wd, 2.6)); T.px(cx + hw + 2, y + 1, at(Wd, 3.6)); } }
  for (let q = -3; q <= 3; q++) for (let y = top - 66; y < top - 8; y++) { const hw = Math.round(40 * (1 - Math.pow((top - 5 - y) / 62, 0.8)) + 2); if (Math.abs(q * hw / 3.2) < hw) T.px(cx + Math.round(q * hw / 3.4), y, at(Wd, 1.6)); }
  T.rect(cx - 1, top - 78, 3, 12, at(Wd, 3)); T.ellipse(cx, top - 80, 3, 3, (x, y, u) => at(Gd, 3.4 + (u > 0.2 ? 0.8 : 0))); T.rect(cx, top - 88, 1, 6, at(Gd, 3)); }); }

// ---------------------------------------------------------------- 8 canopied tomb
export function canopiedTomb() { return mk(262, (T, cx) => { const FL = 256;
  // the recess: a dark back wall of ashlar, a painted vault soffit with stars
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 112 && y > 34 && y < FL, cx - 112, 34, cx + 112, FL, E.deep, 1.8, 4);
  for (let y = 44; y < 64; y++) for (let x = cx - 108; x < cx + 108; x++) T.px(x, y, at(E.glass, 1 + (((x + y) % 14) === 0 ? 0.6 : 0)));
  for (let q = 0; q < 9; q++) { const sx = cx - 96 + q * 24, sy = 54 + (q % 2) * 4; T.px(sx, sy, at(Gd, 3)); T.px(sx - 1, sy, at(Gd, 2)); T.px(sx + 1, sy, at(Gd, 2)); T.px(sx, sy - 1, at(Gd, 2)); T.px(sx, sy + 1, at(Gd, 2)); }
  // the chest: slab top, six niched weepers on the side, the knight and his lady lying on it, a dog and a lion at their feet
  const cy = FL - 46; for (let y = cy; y < FL; y++) for (let x = cx - 100; x < cx + 100; x++) { const dx = x - (cx - 100), ed = dx < 2 || dx > 197; T.px(x, y, at(Mb, 3.8 + (y === cy ? 1.8 : y === cy + 1 ? 0.6 : 0) + (dx > 150 ? 0.4 : 0) - (ed ? 1 : 0) - (y > FL - 3 ? 0.8 : 0))); }
  for (let k = 0; k < 6; k++) { const wx = cx - 83 + k * 33, L = lancet(wx, cy + 18, 9); fillP(T, (x, y) => L(x, y) && y < FL - 6, wx - 9, cy + 4, wx + 10, FL - 6, (x, y) => at(E.deep, !L(x - 1, y) || !L(x, y - 1) ? 0.6 : 1.4)); statue(T, wx, FL - 7, 28, { R: Mb, b: 3.8, pose: ['mourn', 'book', 'prayer', 'lily', 'mourn', 'orant'][k], seed: k + 1 }); ring(T, 'lancet', wx, cy + 18, 9, 2, FL - 6, Mb, 4.2, { n: 3, seed: k }); }
  effigy(T, cx - 94, cy - 1, 0, Mb, 4.4); effigy(T, cx + 6, cy - 1, 1, Mb, 4.4);
  // the canopy: an ogee arch of cusped stone springing from slim shafts, a crocketed gablet, a pierced cresting, a pinnacle on each shaft
  for (const s of [-1, 1]) { const px = cx + s * 108; shaft(T, px, 74, cy, 12, Mb, 4.1, { cap: 8, base: 6 }); pinnacle(T, px, 58, 46, 9, Mb, 4.2); }
  const O = ogee(cx, 100, 108, 62); fillP(T, (x, y) => O(x, y) && y < 100, cx - 108, 36, cx + 109, 100, (x, y) => { const e = !O(x - 1, y) || !O(x + 1, y) || !O(x, y - 1), inn = !(O(x - 4, y) && O(x + 4, y) && O(x, y - 4)); return at(Mb, 4.2 + (x > cx ? 0.5 : -0.3) + (e ? 1.0 : inn ? 0.3 : -0.8)); });
  for (let q = -4; q <= 4; q++) { const ax = cx + q * 22; for (let j = 0; j < 8; j++) { const hw = 5 - Math.floor(j * 0.7); for (let i = -hw; i <= hw; i++) if (hw > 0) T.px(ax + i, 98 + j, at(Mb, 4.2 + (i > 0 ? 0.8 : -0.4) - (j > 5 ? 0.6 : 0))); } }
  for (let x = cx - 108; x <= cx + 108; x++) for (let j = 0; j < 4; j++) T.px(x, 97 - 0 + j - 3, at(Mb, [5.4, 4.4, 3.2, 2][j]));
  fleur(T, cx, 24, Gd, 3); for (let q = 1; q < 6; q++) for (const s of [-1, 1]) { const t = q / 6, ex = cx + s * 108 * t, ey = 100 - 62 * (t < 0.5 ? 1 - Math.pow(1 - 2 * t, 2) * 0.9 : 0.9 + 0.1 * (t - 0.5) * 2) - 3; T.px(Math.round(ex), Math.round(ey) - 1, at(Mb, s > 0 ? 5.6 : 4.4)); T.px(Math.round(ex) + s, Math.round(ey) - 2, at(Mb, s > 0 ? 5.8 : 4.6)); }
  slab(T, cx - 112, FL, 224, 6, 3.4); }); }

// ---------------------------------------------------------------- 9 rood
// Christ crucified, h tall from the crown to the feet: a head with a crown of thorns drooping to the right, arms along the beam, a ribbed chest,
// a knotted loincloth, legs and crossed feet nailed to the stipes
function crucified(T, cx, y0, h) { const u = h / 7.2, R = Wx, B = 1.9, part = (parts, b, r, tone) => puff(T, parts, R, b, { r, tone });
  const post = (x, y1, y2, w, b) => { for (let y = y1; y < y2; y++) for (let i = 0; i < w; i++) T.px(x - (w >> 1) + i, y, at(Wd, b + (i === 0 ? -1.2 : i >= w - 1 ? 0.8 : 0) + (y % 24 === 0 ? -0.4 : 0))); };
  post(cx, y0 - 0.7 * u, y0 + h + 0.8 * u, Math.max(5, Math.round(0.5 * u)), 3); const by = y0 + 0.78 * u, bw = 2.8 * u; for (let j = 0; j < Math.round(0.46 * u); j++) for (let x = cx - bw; x < cx + bw; x++) T.px(Math.round(x), Math.round(by - 0.2 * u) + j, at(Wd, 3 + (j === 0 ? 1.4 : j >= 0.4 * u ? -1.2 : 0) + (x > cx + bw - 3 ? 0.6 : 0)));
  for (const s of [-1, 1]) { fleurEnd(T, cx + s * bw, by + 0.03 * u, u); } fleurEnd(T, cx, y0 - 0.72 * u, u, true);
  // the body
  const sh = y0 + 0.98 * u, wst = y0 + 2.5 * u;
  part([tap([cx - 0.5 * u, sh], [cx - 2.0 * u, by + 0.05 * u], 0.34 * u, 0.2 * u)], B - 0.2, 2); part([tap([cx + 0.5 * u, sh], [cx + 2.0 * u, by + 0.05 * u], 0.34 * u, 0.2 * u)], B + 0.4, 2);
  part([P([[cx - 0.62 * u, sh - 0.05 * u], [cx + 0.62 * u, sh - 0.05 * u], [cx + 0.56 * u, sh + 0.8 * u], [cx + 0.36 * u, wst], [cx - 0.36 * u, wst], [cx - 0.56 * u, sh + 0.8 * u]])], B, Math.max(2, Math.round(0.3 * u)), (X, Y) => (((Y - sh) % Math.round(0.3 * u) === 0) && Math.abs(X - cx) > 0.1 * u && Y < sh + 1.1 * u ? -0.8 : 0));
  part([P([[cx - 0.4 * u, wst - 0.05 * u], [cx + 0.4 * u, wst - 0.05 * u], [cx + 0.55 * u, wst + 1.5 * u], [cx + 0.1 * u, wst + 1.7 * u], [cx - 0.45 * u, wst + 1.4 * u]])], B + 1.4, 3, (X, Y) => ((X - cx + 40) % 5 < 1 ? -0.8 : 0));
  part([tap([cx - 0.2 * u, wst + 1.4 * u], [cx - 0.08 * u, y0 + h - 0.2 * u], 0.34 * u, 0.2 * u), tap([cx + 0.2 * u, wst + 1.4 * u], [cx + 0.02 * u, y0 + h - 0.2 * u], 0.34 * u, 0.2 * u)], B, 2);
  T.rect(Math.round(cx - 0.18 * u), Math.round(y0 + h - 0.32 * u), Math.round(0.4 * u), Math.max(2, Math.round(0.22 * u)), at(R, B + 0.6));
  // nails and wounds, then the head with a cruciform halo and a crown of thorns
  for (const [nx, ny] of [[cx - 2.0 * u, by + 0.05 * u], [cx + 2.0 * u, by + 0.05 * u], [cx, y0 + h - 0.25 * u]]) { T.rect(Math.round(nx) - 1, Math.round(ny) - 1, 3, 3, at(CP, 2.4)); T.px(Math.round(nx), Math.round(ny), at(CP, 4)); } for (let q = 0; q < 3; q++) T.px(Math.round(cx + 0.3 * u), Math.round(sh + 0.5 * u + q * 2), at(CP, 2.4));
  const hx = cx + 0.18 * u, hy = y0 + 0.5 * u; T.ellipse(Math.round(hx), Math.round(hy), Math.round(0.92 * u), Math.round(0.92 * u), (x, y, uu, v) => (Math.hypot(uu, v) > 0.8 ? at(Gd, 2.8 + (uu * 0.5 - v * 0.7 > 0.2 ? 1 : 0)) : at(Gd, 1.8)));
  part([Ee(hx, hy, 0.36 * u, 0.46 * u)], B + 0.2, 3); face(T, Math.round(hx), Math.round(hy), Math.round(0.9 * u), R, B + 0.2, { dir: 0 });
  part([P([[hx - 0.4 * u, hy - 0.1 * u], [hx - 0.34 * u, hy - 0.46 * u], [hx, hy - 0.58 * u], [hx + 0.34 * u, hy - 0.46 * u], [hx + 0.4 * u, hy - 0.1 * u], [hx + 0.3 * u, hy - 0.26 * u], [hx, hy - 0.34 * u], [hx - 0.3 * u, hy - 0.26 * u]]), P([[hx - 0.42 * u, hy + 0.1 * u], [hx - 0.5 * u, hy + 0.9 * u], [hx - 0.28 * u, hy + 0.9 * u], [hx - 0.3 * u, hy + 0.2 * u]])], 0.8, 2);
  for (let i = -4; i <= 4; i++) T.px(Math.round(hx + i * 0.09 * u * 4 / 4 * 1.2), Math.round(hy - 0.43 * u + Math.abs(i) * 0.4 * 0 + (i & 1)), at(E.bark, 2.4)); }
function fleurEnd(T, x, y, u, up) { const s = Math.max(3, Math.round(0.34 * u)); T.ellipse(Math.round(x), Math.round(y), s, s, (X, Y, uu, v) => at(Gd, 3 + (uu * 0.5 - v * 0.7 > 0.2 ? 1 : -0.4))); }
export function roodBeam() { return mk(296, (T, cx) => { const FL = 290;
  // the screen: a painted dado of panels, open tracery lights, a vine cornice, then the loft front with a crested cresting
  const sx0 = cx - 160, sx1 = cx + 160;
  for (let y = FL - 56; y < FL; y++) for (let x = sx0; x < sx1; x++) { const q = (x - sx0) % 40, hv = hash(Math.floor((x - sx0) / 40), 5, 3); T.px(x, y, q < 2 ? at(Wd, 3.8) : q === 2 ? at(Wd, 1.2) : at(hv > 0.5 ? E.glass : CP, 0.8 + (y === FL - 56 ? 0.5 : 0))); }
  for (let k = 0; k < 8; k++) { const px = sx0 + 20 + k * 40, hy = FL - 44, [R2, b2] = [[CP, 2.4], [E.glass, 2.6], [Vd, 1.6], [GV, 2.6]][k % 4]; T.ellipse(px, hy, 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.74 ? at(Gd, 2.6 + (u * 0.5 - v * 0.7 > 0.2 ? 1 : 0)) : at(E.deep, 2))); T.ellipse(px, hy + 0.5, 3.4, 4.2, (x, y, u) => at(Wx, 1.5 + (u > 0.2 ? 0.7 : 0))); T.poly([[px - 4, hy + 6], [px + 4, hy + 6], [px + 9, hy + 12], [px + 10, FL - 3], [px - 10, FL - 3], [px - 9, hy + 12]], (x, y) => at(R2, b2 + (((x - px + 40) % 6) < 1.4 ? -1 : ((x - px + 40) % 6) > 4.2 ? 0.8 : 0))); }
  for (let x = sx0; x < sx1; x++) for (let j = 0; j < 6; j++) T.px(x, FL - 62 + j, at(Wd, [4.6, 3.6, 3, 2.4, 1.8, 1.0][j]));
  for (let k = 0; k < 8; k++) { const xa = sx0 + k * 40, c = xa + 20; for (let y = FL - 130; y < FL - 62; y++) { T.px(xa, y, at(Wd, 3.4)); T.px(xa + 1, y, at(Wd, 4.4)); } const O = ogee(c, FL - 100, 17, 30); fillP(T, (x, y) => !O(x, y) && x > xa + 2 && x < xa + 38 && y < FL - 63, xa + 2, FL - 130, xa + 38, FL - 62, (x, y) => at(Wd, O(x - 1, y) || O(x + 1, y) || O(x, y + 1) ? 4.2 + (x > c ? 0.6 : 0) : 2.4 + (x > c ? 0.5 : -0.4))); T.px(c, FL - 125, at(Gd, 3.6)); }
  for (let y = FL - 130; y < FL - 62; y++) T.px(sx1 - 1, y, at(Wd, 4.4));
  for (let x = sx0; x < sx1; x++) { for (let j = 0; j < 8; j++) T.px(x, FL - 138 + j, at(Wd, [4.4, 3.4, 3, 2.4, 2.8, 2.2, 1.6, 0.8][j] + (j >= 2 && j <= 5 && (x % 6) < 2 ? 0.8 : 0))); }
  for (let y = FL - 168; y < FL - 138; y++) for (let x = sx0; x < sx1; x++) { const rel = y - (FL - 168); T.px(x, y, at(Wd, rel < 2 ? 4.4 : rel > 26 ? 1.2 : 2.8 + ((x - sx0) % 32 === 0 ? -0.8 : 0))); }
  for (let k = 0; k < 10; k++) { const c2 = sx0 + 16 + k * 32, col = [CP, E.glass, Gd, E.glass][k % 4]; for (let j = 0; j < 20; j++) { const hw = Math.round(9 - Math.max(0, j - 10) * 0.9); for (let i = -hw; i <= hw; i++) T.px(c2 + i, FL - 164 + j, at(col, (k % 4 === 2 ? 3 : 1.6) + (i > hw * 0.4 ? 0.6 : 0) - (j === 19 ? 0.8 : 0) - (Math.abs(i) === hw ? 0.8 : 0))); } }
  for (let x = sx0; x < sx1; x++) { const q = x % 8; T.px(x, FL - 170, at(Gd, q < 2 ? 3.4 : q < 4 ? 2.2 : 0.4)); T.px(x, FL - 169, at(Gd, q < 4 ? 2.4 : 1.2)); if (q < 4) T.px(x, FL - 171, at(Gd, 3 - q * 0.5)); }
  // the rood on the loft: Christ crucified, 104 px, with Mary on the left and John on the right, each about 66 px
  crucified(T, cx, FL - 170 - 118, 104);
  statue(T, cx - 108, FL - 170, 66, { R: Mb, b: 3.6, pose: 'mourn', seed: 2, halo: true }); statue(T, cx + 108, FL - 170, 66, { R: Mb, b: 3.6, pose: 'book', seed: 5, halo: true });
  for (let x = cx - 134; x < cx - 80; x++) T.px(x, FL - 170, at(Wd, 3.2)); }); }

// ---------------------------------------------------------------- 10 parclose
export function parcloseScreen() { return mk(150, (T, cx) => { const FL = 144, x0 = cx - 154, x1 = cx + 154;
  for (let y = FL - 48; y < FL; y++) for (let x = x0; x < x1; x++) { const q = (x - x0) % 28; T.px(x, y, q < 2 ? at(Wd, 3.8) : q === 2 ? at(Wd, 1.2) : at(Wd, 2.0 + (y === FL - 48 ? 0.6 : 0))); }
  for (let k = 0; k < 11; k++) { const px = x0 + 14 + k * 28, L = lancet(px, FL - 22, 9); fillP(T, (x, y) => L(x, y) && y < FL - 6, px - 9, FL - 42, px + 10, FL - 6, (x, y) => at(Wd, !L(x - 1, y) || !L(x, y - 1) ? 0.8 : 1.4 + (x > px ? 0.4 : 0))); if (k % 3 === 1) T.ellipse(px, FL - 28, 3, 3, (x, y, u, v) => at(Gd, 2.8 + (u > 0.2 ? 1 : 0))); }
  for (let x = x0; x < x1; x++) for (let j = 0; j < 6; j++) T.px(x, FL - 54 + j, at(Wd, [4.6, 3.6, 3, 2.4, 1.8, 1.0][j]));
  // the open lights with cusped ogee heads; the gate in the middle, narrower, with a crowned arch
  for (let k = 0; k < 11; k++) { const xa = x0 + k * 28, c = xa + 14, gate = k === 5; for (let y = FL - 106; y < FL - 54; y++) { T.px(xa, y, at(Wd, 3.4)); T.px(xa + 1, y, at(Wd, 4.4)); T.px(xa - 1, y, at(Wd, 1.8)); }
    const O = ogee(c, FL - 80, 12, 24); fillP(T, (x, y) => !O(x, y) && x > xa + 2 && x < xa + 26 && y < FL - 55, xa + 2, FL - 106, xa + 26, FL - 54, (x, y) => at(Wd, O(x - 1, y) || O(x + 1, y) || O(x, y + 1) ? 4.2 + (x > c ? 0.6 : 0) : (gate ? 1.4 : 0.2) + (x > c ? 0.3 : 0))); T.px(c, FL - 102, at(Gd, 3.6)); T.px(c - 4, FL - 96, at(Gd, 3)); T.px(c + 4, FL - 96, at(Gd, 3)); }
  for (let y = FL - 106; y < FL - 54; y++) T.px(x1 - 1, y, at(Wd, 4.4));
  for (let k = 0; k < 11; k++) { const xa = x0 + k * 28; if (k === 5) continue; }
  // the gate: two leaves with a latch ring and strap hinges
  { const gx = x0 + 5 * 28; for (let y = FL - 54 - 0; y < FL - 48; y++) {} T.rect(gx + 3, FL - 44, 22, 38, at(Wd, 2.6)); for (let y = FL - 44; y < FL - 6; y++) { T.px(gx + 3, y, at(Wd, 1.4)); T.px(gx + 24, y, at(Wd, 4)); T.px(gx + 14, y, at(Wd, 1.4)); } T.rect(gx + 3, FL - 38, 22, 3, at(Ir, 2.6)); T.rect(gx + 3, FL - 14, 22, 3, at(Ir, 2.6)); T.rect(gx + 11, FL - 28, 5, 5, at(Ir, 4)); }
  for (let x = x0 - 6; x < x1 + 6; x++) for (let j = 0; j < 9; j++) T.px(x, FL - 114 + j, at(Wd, [4.8, 3.8, 3.2, 2.6, 2.2, 1.8, 1.4, 1, 0.6][j] + (j >= 2 && j <= 5 && (x % 8) < 2 ? 0.8 : 0)));
  for (let x = x0 - 6; x < x1 + 6; x += 12) { for (let j = 0; j < 9; j++) { const hw = 4 - (j >> 1); for (let i = -hw; i <= hw; i++) T.px(x + 6 + i, FL - 115 - j, at(Gd, 2.6 + (i > 0 ? 0.8 : -0.4))); } }
  for (const s of [-1, 1]) for (let y = FL - 116; y < FL; y++) for (let i = 0; i < 8; i++) T.px(cx + s * 158 + (s > 0 ? i - 2 : -i + 1), y, at(Wd, 3 + (i < 2 ? -1 : i > 5 ? 1 : 0))); for (let x = x0; x < x1; x++) { T.px(x, FL - 1, at(Wd, 1)); T.px(x, FL, at(Wd, 0.6)); } }); }

// ---------------------------------------------------------------- 11 crypt gate
export function cryptGate() { return mk(200, (T, cx) => { const FL = 194;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 84 && y > 28 && y < FL, cx - 84, 24, cx + 84, FL, St, 3.4, 8);
  const hw = 40, ys = 120, A = roundArch(cx, ys, hw);
  fillP(T, (x, y) => A(x, y) && y < FL, cx - hw, ys - hw, cx + hw + 1, FL, (x, y) => at(E.deep, 0.4 + (hash(x >> 3, y >> 3, 3) > 0.9 ? 0.3 : 0)));
  // the dark stair going down: three treads seen at the foot, then black
  for (let k = 0; k < 3; k++) { T.rect(cx - 38 + k * 6, FL - 6 - k * 0, 76 - k * 12, 6, at(St, 2.2 - k * 0.5)); }
  // the gate: an iron grille of verticals and two transoms, spear heads, a hasp and a padlock
  for (let x = cx - hw + 3; x <= cx + hw - 3; x += 7) { T.rect(x, ys - hw + 4, 2, FL - (ys - hw) - 4, at(Ir, 3 + (x > cx ? 0.8 : 0))); for (let j = 0; j < 5; j++) T.rect(x - Math.floor((4 - j) / 2) + 0, ys - hw + 4 - j, 2 + (4 - j > 2 ? 2 : 0), 1, at(Ir, 4.4)); }
  for (const y of [ys - 14, ys + 18, FL - 30]) T.rect(cx - hw + 2, y, hw * 2 - 3, 3, at(Ir, 3.4)); for (const y of [ys - 14, ys + 18, FL - 30]) T.rect(cx - hw + 2, y, hw * 2 - 3, 1, at(Ir, 5));
  T.rect(cx - 6, ys + 2, 13, 11, at(Ir, 1.8)); T.rect(cx - 6, ys + 2, 13, 1, at(Ir, 3.6)); T.rect(cx - 2, ys - 4, 5, 6, at(Ir, 4)); T.rect(cx - 1, ys + 6, 3, 4, at(E.deep, 0.4));
  // three orders of the arch: a roll moulding, a chevron order, a plain voussoir ring, the lily boss at the crown
  ring(T, 'round', cx, ys, hw, 6, ys, Mb, 4.4, { seed: 2, n: 9 }); ring(T, 'round', cx, ys, hw + 6, 6, ys, Mb, 4.0, { seed: 4, n: 11 }); ring(T, 'round', cx, ys, hw + 12, 7, ys, Mb, 4.6, { seed: 9, n: 13 });
  for (let q = 0; q < 16; q++) { const a = Math.PI + q * Math.PI / 15, rx = cx + Math.cos(a) * (hw + 9), ry = ys + Math.sin(a) * (hw + 9); T.px(Math.round(rx), Math.round(ry), at(Mb, 2.2)); T.px(Math.round(rx + 1), Math.round(ry + 1), at(Mb, 2.8)); }
  for (const s of [-1, 1]) for (const [off, w, b] of [[0, 6, 4.4], [6, 6, 4.0], [12, 7, 4.6]]) { const x = cx + s * (hw + off) + (s > 0 ? 0 : -w); for (let y = ys; y < FL; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(Mb, b + (s > 0 ? (i > w - 3 ? 0.8 : 0) : (i < 2 ? -0.8 : 0)) + (((y - ys) % 8) === 7 ? -1.4 : 0))); }
  boss(T, cx, ys - hw - 5, 8, Mb, 4.4, { R2: Gd, b2: 3, petals: 6 });
  // a lamp on an iron bracket at the right jamb, and the sill step
  T.rect(cx + 68, 96, 3, 4, at(Ir, 3.4)); T.rect(cx + 60, 98, 10, 2, at(Ir, 3.6)); chainV(T, cx + 62, 100, 108, Ir, 3); T.rect(cx + 58, 108, 9, 11, at(Ir, 2)); T.rect(cx + 60, 110, 5, 7, at(E.flame, 2.2)); T.rect(cx + 61, 112, 3, 3, at(E.flame, 3.4)); T.rect(cx + 57, 107, 11, 2, at(Ir, 4)); pool(T, cx + 62, 114, 22, 22, 3, { dither: 0.7 });
  slab(T, cx - 94, FL, 188, 6, 3.4); }); }

// ---------------------------------------------------------------- 12 nave bay
export function naveBay() { return mk(344, (T, cx) => { const FL = 336, pr = 96;
  // the wall of a bay, pier to pier, the aisle dark behind the arcade, the string courses, a cornice
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < pr + 16 && y > 8 && y < FL, cx - pr - 16, 8, cx + pr + 16, FL, St, 3.4, 10);
  const A = lancet(cx, 270, 64), S = new Tx(T.h); ashlar(S, cx - 70, 150, cx + 70, FL, E.deep, 2.4, { seed: 5, ws: [16, 24] }); paste(T, S, A, cx - 65, 150, cx + 65, FL);
  lancetGlass(T, cx, 220, 15, 288, { paint: glassPaint('lilies', 3), seed: 2, dim: -1.1 }); ring(T, 'lancet', cx, 220, 15, 4, 288, St, 4.2, { n: 5, seed: 3 }); T.rect(cx - 20, 288, 41, 3, at(St, 4.6)); shade(T, cx - 65, 296, cx + 65, FL, 1, A);
  ring(T, 'lancet', cx, 270, 64, 8, 270, Mb, 4.3, { seed: 11, n: 10 });
  // triforium: four small heads in a dark gallery, a string course each side
  for (let k = 0; k < 4; k++) { const tx = cx - 54 + k * 36, kind = k % 2 ? 'round' : 'lancet', P2 = kind === 'lancet' ? lancet(tx, 140, 12) : roundArch(tx, 134, 12); fillP(T, (x, y) => P2(x, y) && y < 152, tx - 12, 104, tx + 13, 152, (x, y) => at(E.deep, 0.8)); ring(T, kind, tx, kind === 'lancet' ? 140 : 134, 12, 3, 152, Mb, 4.6, { n: 4, seed: k }); }
  for (const y of [152, 98]) for (let x = cx - pr - 16; x < cx + pr + 16; x++) for (let j = 0; j < 3; j++) T.px(x, y + j, at(Mb, [5.6, 4.4, 2.6][j]));
  // clerestory glass and its ring
  lancetGlass(T, cx, 56, 22, 94, { paint: glassPaint('saint', 7), seed: 7, dim: -0.5 }); ring(T, 'lancet', cx, 56, 22, 7, 94, Mb, 4.6, { seed: 12, n: 8 }); for (let x = cx - 32; x <= cx + 32; x++) for (let j = 0; j < 3; j++) T.px(x, 94 + j, at(Mb, [5.6, 4.4, 2.6][j]));
  // piers: clustered, leaf capitals at the springing, bases; vault shafts rising to a corbelled cornice
  for (const s of [-1, 1]) { const px = cx + s * pr; pier(T, px, 262, FL, { R: Mb, b: 4.1, w: 12, cap: 12, bs: 10, seed: s + 3 }); shaft(T, px, 24, 260, 6, Mb, 4.2, { cap: 0, base: 0 }); for (const y of [98, 152]) T.rect(px - 5, y, 11, 3, at(Mb, 5)); leafCap(T, px, 16, 14, 9, Mb, 4.6, s + 5); }
  for (let x = cx - pr - 18; x < cx + pr + 18; x++) for (let j = 0; j < 8; j++) T.px(x, 4 + j, at(Mb, [5.6, 4.6, 3.8, 3.2, 3, 2.6, 2.2, 1.6][j] + (j > 2 && j < 6 && (x % 8) < 2 ? 0.6 : 0))); // cornice
  slab(T, cx - pr - 22, FL, 2 * pr + 44, 8, 3.8); }); }

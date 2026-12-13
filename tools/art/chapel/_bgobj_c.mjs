// Chapel bgobj, part C: sedilia, throne, stair, door, lychgate, yew, angel, shrine, bier, tabernacle, monument, well, ringers, gatehouse, crosses, porch, stalls.
import { mk, puff, P, Ee, Tx, W, at, hash, E, Mb, St, Wd, Ir, Gd, Bz, Fl, Glass, GPAL, lancetGlass, glassPaint, leafCap, pinnacle, boss, corbel, raven, fleur, fillP, ogee, lancet, roundArch,
  ashlar, ring, shaft, paste, foilP, statue, gableG, tap, hand, face, shade, pool, chainV, crown } from './_bgobj_kit.mjs';
const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, Gl = E.glass, Lf = E.leaf;
const slab = (T, x, y, w, h, b, R = Mb, c = 0) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 2 ? 0.8 : 0); if (j === 0) t = b + 1.6; if (j === h - 1) t = b - 1.4; else if (c && j % c === c - 1) t = b - 0.9; T.px(x + i, y + j, at(R, t)); } };
const wallIn = (T, pred, x0, y0, x1, y1, R, b, sd = 1) => { const S = new Tx(T.h); ashlar(S, x0 - 2, y0, x1 + 2, y1, R, b, { seed: sd, ws: [16, 24, 32] }); paste(T, S, pred, x0, y0, x1, y1); };
const beam = (T, x0, y0, x1, y1, w, b = 3) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; T.poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], (x, y) => at(Wd, b + (x > (x0 + x1) / 2 ? 0.7 : -0.3))); };
const post = (T, x, y0, y1, w, b = 3, R = Wd) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x - (w >> 1) + i, y, at(R, b + (i === 0 ? -1.2 : i >= w - 1 ? 0.8 : 0) + (y % 24 === 0 ? -0.4 : 0))); };
const roofSides = (T, cx, yb, hw, ph, R, b, shingle = true) => { T.poly([[cx - hw, yb], [cx, yb - ph], [cx + hw, yb]], (x, y) => at(R, b + (x > cx ? 0.7 : -0.3) + (shingle && ((y >> 2) & 1) ? 0.3 : 0) + (shingle && (y % 4 === 0) ? -0.5 : 0))); for (let i = 0; i <= hw; i++) { const y = Math.round(yb - ph * (1 - i / hw)); T.px(cx + i, y, at(R, b + 1.6)); T.px(cx - i, y, at(R, b + 1)); } };

// 13 sedilia
export function sedilia() { return mk(150, (T, cx) => { const FL = 144;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 116 && y > 10 && y < FL, cx - 116, 10, cx + 116, FL, St, 3.4, 12);
  for (let k = 0; k < 3; k++) { const c = cx - 72 + k * 72, seat = FL - 18 - (2 - k) * 0 - (k === 0 ? 7 : k === 1 ? 3 : 0), O = ogee(c, 70, 30, 34);
    fillP(T, (x, y) => O(x, y) && y < seat, c - 30, 30, c + 31, seat, (x, y) => at(E.deep, !O(x - 1, y) || !O(x + 1, y) || !O(x, y - 1) ? 0.4 : 1.0));
    fillP(T, (x, y) => !O(x, y) && Math.abs(x - c) < 36 && y < 76 && y > 24 && O(x, y + 7) , c - 36, 24, c + 37, 76, (x, y) => at(Mb, 4.6 + (x > c ? 0.6 : -0.2)));
    for (let q = -3; q <= 3; q++) { const ax = c + q * 8, ay = 74 + Math.round(Math.abs(q) * -0.3); for (let j = 0; j < 7; j++) { const hw = 3 - (j >> 1); for (let i = -hw; i <= hw; i++) if (hw >= 0 && Math.abs(q * 8) < 30) T.px(ax + i, ay + j, at(Mb, 4.4 + (i > 0 ? 0.8 : -0.4))); } }
    for (let j = 0; j < 4; j++) for (let x = c - 33; x <= c + 33; x++) T.px(x, seat + j - 0, at(Mb, [5.6, 4.4, 3, 2][j])); T.rect(c - 28, seat + 4, 56, FL - seat - 4, at(Mb, 3.2)); fleur(T, c, 14 + k * 0, Gd, 3); gableG(T, c, 40, 56, 28, Mb, 4.4, { fin: false, n: 3 }); }
  for (let k = 0; k <= 3; k++) { const px = cx - 108 + k * 72; shaft(T, px, 40, FL - 2, 7, Mb, 4.1, { cap: 8, base: 8 }); pinnacle(T, px, 38, 30, 7, Mb, 4.4); }
  slab(T, cx - 120, FL, 240, 6, 3.4); }); }
// 14 cathedra
export function cathedra() { return mk(236, (T, cx) => { const FL = 230;
  slab(T, cx - 62, FL - 8, 124, 8, 3.4); slab(T, cx - 52, FL - 16, 104, 8, 3.8);
  for (let y = FL - 96; y < FL - 16; y++) for (let x = cx - 40; x < cx + 40; x++) T.px(x, y, at(Mb, 3.6 + (x < cx - 34 ? -1 : x > cx + 34 ? 1 : 0) + (y > FL - 40 ? -0.3 : 0)));
  const sy = FL - 16 - 18; slab(T, cx - 42, sy - 4, 84, 6, 5.0); for (let j = 0; j < 12; j++) T.rect(cx - 36, sy + 2 + j, 72, 1, at(CP, 2 + (j === 0 ? 0.6 : 0)));
  for (let k = 0; k < 3; k++) { const px = cx - 22 + k * 22, L = lancet(px, FL - 60, 8); fillP(T, (x, y) => L(x, y) && y < FL - 26, px - 8, FL - 76, px + 9, FL - 26, (x, y) => at(E.deep, !L(x - 1, y) || !L(x, y - 1) ? 0.6 : 1.4)); }
  for (const s of [-1, 1]) { slab(T, cx + s * 42 - 7, sy - 18, 14, 22, 4.4); T.ellipse(cx + s * 42, sy - 20, 7, 4, (x, y) => at(Mb, 4.8)); }
  const bk = FL - 150; for (let y = bk; y < sy - 4; y++) for (let x = cx - 34; x < cx + 35; x++) { const q = (x - cx + 34) % 23; T.px(x, y, at(Wx, 0) && at(E.deep, 1.6 + (q === 0 ? -1 : 0))); }
  for (let k = 0; k < 3; k++) { const px = cx - 23 + k * 23, L = lancet(px, bk + 40, 9); fillP(T, (x, y) => L(x, y) && y < sy - 6, px - 9, bk + 14, px + 10, sy - 6, (x, y) => at(CP, 1.6 + (x > px ? 0.5 : -0.2) + (!L(x - 1, y) || !L(x, y - 1) ? -0.8 : 0))); }
  for (const s of [-1, 1]) shaft(T, cx + s * 38, bk - 4, sy, 8, Mb, 4.2, { cap: 8, base: 0 });
  const O = ogee(cx, bk - 4, 46, 30); fillP(T, (x, y) => O(x, y) && y < bk - 4, cx - 46, bk - 40, cx + 47, bk - 4, (x, y) => at(Mb, 4.4 + (x > cx ? 0.5 : -0.3) + (!O(x - 1, y) || !O(x + 1, y) || !O(x, y - 1) ? 1 : 0)));
  for (let j = 0; j < 62; j++) { const hw = Math.max(1, Math.round(13 * (1 - j / 66))); for (let i = -hw; i <= hw; i++) T.px(cx + i, bk - 36 - j, at(Mb, 4 + (i > 0 ? 0.8 : -0.4) + (j % 10 === 0 ? -0.6 : 0))); if (j % 9 === 4) { T.px(cx - hw - 1, bk - 36 - j, at(Mb, 4)); T.px(cx + hw + 1, bk - 36 - j, at(Mb, 5)); } } fleur(T, cx, bk - 106, Gd, 3);
  for (const s of [-1, 1]) pinnacle(T, cx + s * 44, bk - 10, 40, 8, Mb, 4.4); }); }
// 15 spiral stair cutaway
export function spiralStair() { return mk(308, (T, cx) => { const FL = 300, hw = 62;
  for (const s of [-1, 1]) wallIn(T, (x, y) => s * (x + 0.5 - cx) > hw - 4 && s * (x + 0.5 - cx) < hw + 14 && y < FL, cx + s * (hw - 4) - (s < 0 ? 18 : 0), 0, cx + s * (hw - 4) + (s > 0 ? 18 : 0), FL, St, 3.2, s + 3);
  for (let y = 0; y < FL; y++) for (let x = cx - hw + 4; x < cx + hw - 3; x++) T.px(x, y, at(E.deep, 0.8 + (x > cx + 20 ? 0.3 : 0) + (hash(x >> 3, y >> 3, 3) > 0.92 ? 0.3 : 0)));
  for (let y = 6; y < FL; y++) for (let i = 0; i < 12; i++) T.px(cx - 6 + i, y, at(Mb, 3.8 + (i < 2 ? -1 : i > 8 ? 1.2 : i > 5 ? 0.6 : 0)));
  // treads wrap the newel: each at its own angle (45 degrees a step, risers of 12), rear ones dark and high, front ones wide and lit crossing the newel; a curved outer rail on balusters
  const R0 = hw - 8, pts = [];
  for (let pass = 0; pass < 2; pass++) for (let k = 0; k < 24; k++) { const th = k * Math.PI / 4, cs = Math.cos(th), sn = Math.sin(th), y = FL - 14 - k * 11, front = cs > 0; if ((pass === 0) === front) continue; const ex = cx + sn * R0, yo = y - cs * 5, tone = front ? 4.4 + cs * 0.6 : 2.6;
    T.poly([[cx - 2, yo], [cx + 2, yo], [ex + 3, yo + cs * 7 * 0 - 1], [ex - 3, yo + 2 + 0]].map(([a, b]) => [a, b]), (x, yy) => at(Mb, tone));
    const x0 = Math.min(cx, ex), x1 = Math.max(cx, ex); for (let x = Math.round(x0); x <= Math.round(x1); x++) { T.px(x, Math.round(yo), at(Mb, tone + 1.4)); T.px(x, Math.round(yo) + 1, at(Mb, tone)); T.px(x, Math.round(yo) + 2, at(Mb, tone - 0.8)); T.px(x, Math.round(yo) + 3, at(Mb, tone - 1.6)); }
    if (front) { T.rect(Math.round(ex) - 1, Math.round(yo) - 26, 2, 26, at(Wd, 2.8)); } pts.push([ex, yo - 26, front]); }
  for (let i = 1; i < pts.length; i++) { const [x0, y0, f0] = pts[i - 1], [x1, y1, f1] = pts[i]; if (!(f0 && f1)) continue; for (let t = 0; t <= 1; t += 0.05) T.px(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), at(Wd, 4.4)); }
  for (let y = 6; y < FL; y++) for (let i = 0; i < 12; i++) T.px(cx - 6 + i, y, at(Mb, 3.8 + (i < 2 ? -1 : i > 8 ? 1.2 : i > 5 ? 0.6 : 0)));
  for (let k = 0; k < 24; k++) { const th = k * Math.PI / 4, cs = Math.cos(th), y = FL - 14 - k * 11 - cs * 5; if (cs <= 0.1) continue; const ex = cx + Math.sin(th) * (hw - 8); for (let x = Math.min(cx, Math.round(ex)); x <= Math.max(cx, Math.round(ex)); x++) { T.px(x, Math.round(y), at(Mb, 5.4)); T.px(x, Math.round(y) + 1, at(Mb, 4.4)); T.px(x, Math.round(y) + 2, at(Mb, 3.4)); T.px(x, Math.round(y) + 3, at(Mb, 2.4)); } }
  for (const s of [-1, 1]) { const L = lancet(cx + s * 54, 90, 4); fillP(T, (x, y) => L(x, y) && y < 120, cx + s * 54 - 4, 66, cx + s * 54 + 5, 120, () => at(E.glass, 0.9)); }
  slab(T, cx - hw - 18, FL, 2 * hw + 36, 8, 3.4); T.rect(cx - 6, 0, 12, 6, at(Mb, 5)); }); }
// 16 west door
export function westDoor() { return mk(310, (T, cx) => { const FL = 304, hw = 38, ys = 170;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 124 && y > 36 + Math.abs(x + 0.5 - cx) * 0.0 && y < FL, cx - 124, 30, cx + 124, FL, St, 3.6, 14);
  gableG(T, cx, 40, 252, 40, St, 3.8, { n: 6 });
  const A = lancet(cx, ys, hw + 30); fillP(T, A, cx - hw - 30, 40, cx + hw + 31, FL, (x, y) => at(E.deep, 1.0));
  // tympanum: Christ in a mandorla between two angels in low relief, on a ground of azure
  const T0 = lancet(cx, ys - 38, hw); fillP(T, (x, y) => T0(x, y) && y < ys - 38 + 4, cx - hw, ys - 38 - 66, cx + hw + 1, ys - 34, (x, y) => at(Gl, 1.2 + (((x + y) % 8 === 0) ? -0.5 : 0)));
  const al = (x, y) => { const t = (y - (ys - 90)) / 56, w = Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * 15; return t > 0 && t < 1 && Math.abs(x + 0.5 - cx) < w; }; fillP(T, al, cx - 16, ys - 92, cx + 17, ys - 32, (x, y) => at(Mb, 4.4 + (x > cx ? 0.8 : -0.4)));
  statue(T, cx, ys - 36, 52, { R: Mb, b: 4.6, pose: 'orant', seed: 2, halo: true });
  for (const s of [-1, 1]) statue(T, cx + s * 27, ys - 36, 36, { R: Mb, b: 4.2, pose: 'angel', seed: 4, mantle: false });
  for (let x = cx - hw; x <= cx + hw; x++) for (let j = 0; j < 5; j++) T.px(x, ys - 34 + j, at(Mb, [5.6, 4.6, 3.4, 2.4, 1.8][j]));
  // doors: oak planks with iron straps and ring pulls
  const dh = 112, dy = FL - dh; for (let k = 0; k < 2; k++) { const dx = cx - hw + 3 + k * (hw - 1); for (let y = dy; y < FL; y++) for (let x = dx; x < dx + hw - 3; x++) { const q = (x - dx) % 9; T.px(x, y, at(Wd, 2.4 + (q === 0 ? -1 : q > 6 ? 0.6 : 0) + (y === dy ? 1 : 0))); }
    for (const fy of [dy + 16, dy + 56, dy + 94]) { T.rect(dx, fy, hw - 3, 3, at(Ir, 2.6)); T.rect(dx, fy, hw - 3, 1, at(Ir, 4.4)); for (let rx = dx + 4; rx < dx + hw - 6; rx += 9) T.px(rx, fy + 1, at(Ir, 5.4)); T.ellipse(dx + 6 * (k ? 5 : 1) * 0 + (k ? hw - 6 : 4), fy + 1, 3, 3, (x, y) => at(Ir, 3.4)); } T.ellipse(dx + (k ? 5 : hw - 9), dy + 56, 4, 4, (x, y, u, v) => (Math.hypot(u, v) > 0.6 ? at(Bz, 4.2) : 0)); }
  const AR = lancet(cx, dy, hw + 0); for (let j = 0; j < 0; j++);
  // five orders: shafts with leaf capitals each side, five rings of voussoirs, the label
  for (let o = 0; o < 4; o++) { const w2 = hw + o * 7; ring(T, 'lancet', cx, ys, w2, 6, ys, Mb, 4.2 + (o % 2 ? 0.3 : 0), { seed: o + 3, n: 9 + o }); for (const s of [-1, 1]) { const x = cx + s * (w2 + 3) - 3; shaft(T, x + 3, ys - 4, FL, 5, Mb, 4 + (o % 2) * 0.3, { cap: 7, base: 7 }); } }
  ring(T, 'lancet', cx, ys, hw + 28, 8, ys, Mb, 4.6, { seed: 21, n: 14 }); fleur(T, cx, 36 + 0, Gd, 3);
  slab(T, cx - 130, FL, 260, 6, 3.4); T.rect(cx - 24, FL - 6, 48, 6, at(St, 4)); }); }
// 17 lychgate
export function lychgate() { return mk(170, (T, cx) => { const FL = 164;
  for (const dx of [-100, -88, 88, 100]) post(T, cx + dx, 56, FL, 8, 2.6);
  for (const dx of [-94, 94]) T.rect(cx + dx - 6, FL - 4, 13, 4, at(St, 3.4));
  beam(T, cx - 104, 62, cx + 104, 62, 6, 3.4); beam(T, cx - 100, 90, cx - 40, 62, 5, 2.8); beam(T, cx + 100, 90, cx + 40, 62, 5, 2.8);
  roofSides(T, cx, 60, 116, 52, Wd, 2.2); for (let y = 8; y < 60; y++) { const t = (60 - y) / 52, hw = Math.round(116 * (1 - t)); T.px(cx - hw, y, at(Wd, 4.6)); T.px(cx + hw, y, at(Wd, 3.6)); } fleurCross(T, cx, 4);
  for (let i = 0; i < 12; i++) { const x = cx - 104 + i * 18; for (let j = 0; j < 5; j++) T.px(x, 58 + j, at(Wd, 1.6)); T.ellipse(x + 4, 63, 3, 2, (X, Y) => at(Wd, 3)); }
  // coffin rest: a bench seat 18 high between the right-hand posts, and the two swing gates with spars
  beam(T, cx + 90, FL - 18, cx + 100, FL - 18, 4, 3.4); for (let x = cx + 70; x < cx + 100; x++) { T.px(x, FL - 18, at(Wd, 4.2)); T.px(x, FL - 17, at(Wd, 3)); T.px(x, FL - 16, at(Wd, 1.6)); } for (const x of [cx + 72, cx + 96]) post(T, x, FL - 16, FL, 4, 2.4);
  for (const s of [-1, 1]) { const gx = cx + s * 40; for (let k = 0; k < 4; k++) T.rect(gx - 30, FL - 52 + k * 12, 60, 3, at(Wd, 3)); for (const dx of [-30, 0, 29]) T.rect(gx + dx, FL - 56, 3, 56, at(Wd, 2.6)); beam(T, gx - 28, FL - 4, gx + 28, FL - 52, 3, 2.4); }
  for (let x = cx - 108; x < cx + 108; x++) T.px(x, FL, at(St, 3.4)); }); }
function fleurCross(T, x, y) { T.rect(x, y, 2, 12, at(Wd, 3)); T.rect(x - 3, y + 3, 8, 2, at(Wd, 3.4)); }
// 18 church yew
export function churchYew() { return mk(312, (T, cx) => { const FL = 304;
  // a vast trunk of fluted columns grown together with a dark hollow in it, roots, a ring bench round the foot
  for (let y = 170; y < FL; y++) { const t = (y - 170) / 134, hw = Math.round(30 + t * t * 44); for (let x = cx - hw; x <= cx + hw; x++) { const u = (x - cx) / hw, fl = Math.floor((x + Math.sin(y / 20) * 3) / 6); let tn = 1.6 + (u > 0.35 ? 1.4 : u < -0.5 ? -0.8 : 0.3) + (fl % 3 === 0 ? -0.6 : fl % 3 === 1 ? 0.4 : 0); T.px(x, y, at(E.bark, tn)); } }
  const H2 = (x, y) => ((x - cx - 6) / 13) ** 2 + ((y - 252) / 34) ** 2 < 1; fillP(T, H2, cx - 10, 214, cx + 22, 290, (x, y) => at(E.bark, ((x - cx - 6) / 13) ** 2 + ((y - 252) / 34) ** 2 > 0.7 ? 0.6 : 0));
  for (let q = 0; q < 6; q++) { const rx = cx + (q - 2.5) * 30; for (let j = 0; j < 22; j++) T.px(Math.round(rx + (q < 3 ? -1 : 1) * j * 0.8), FL - 2 - Math.round(j * 0.2) + 0, at(E.bark, 1.4)); }
  // crown: many clustered ragged masses of dark leaf in three tones
  for (let q = 0; q < 26; q++) { const a = q / 26 * Math.PI * 2, rr = 40 + hash(q, 1, 3) * 70, x = cx + Math.cos(a) * rr * 1.5 * (q % 2 ? 0.7 : 1), y = 110 + Math.sin(a) * rr * 0.55 + hash(q, 2, 3) * 30; crown(T, Math.round(x), Math.round(y), 22 + Math.round(hash(q, 3, 3) * 16), 14 + Math.round(hash(q, 4, 3) * 12), Lf, 1.6 + (y < 100 ? 0.5 : 0), { seed: q + 4, sc: 0.2, lobes: 6 }); }
  for (let q = 0; q < 12; q++) crown(T, cx + Math.round((hash(q, 5, 3) - 0.5) * 160), 150 + Math.round(hash(q, 6, 3) * 40), 26, 18, Lf, 1.2, { seed: q + 40, sc: 0.2, lobes: 6 });
  for (let q = 0; q < 10; q++) crown(T, cx + Math.round((hash(q, 7, 3) - 0.5) * 120), 60 + Math.round(hash(q, 8, 3) * 40), 24, 16, Lf, 2.1, { seed: q + 70, sc: 0.2, lobes: 6 });
  beam(T, cx - 70, 214, cx - 52, 180, 5, 1.6); raven(T, cx + 58, 128, 2, -1); raven(T, cx - 82, 142, 2, 1);
  // headstones round it and a bench ring (a plank seat 18 high on stone stubs)
  for (const [x, h, w] of [[cx - 120, 30, 14], [cx - 86, 22, 12], [cx + 96, 26, 13], [cx + 128, 34, 15]]) { for (let j = 0; j < h; j++) { const hh = j < w / 2 ? Math.round(Math.sqrt((w / 2) ** 2 - (w / 2 - j) ** 2)) : w / 2; for (let i = -hh; i < hh; i++) T.px(x + i, FL - h + j, at(St, 3.6 + (i > hh * 0.3 ? 1 : 0))); } }
  for (let x = cx - 70; x < cx + 70; x++) { T.px(x, FL - 18, at(Wd, 4.4)); T.px(x, FL - 17, at(Wd, 3)); T.px(x, FL - 16, at(Wd, 1.4)); } for (const x of [cx - 66, cx - 20, cx + 20, cx + 62]) T.rect(x, FL - 15, 6, 15, at(St, 3.4)); }); }
// 19 weeping angel
export function weepingAngel() { return mk(254, (T, cx) => { const FL = 248;
  slab(T, cx - 62, FL - 8, 124, 8, 3.4); slab(T, cx - 50, FL - 20, 100, 12, 3.8); slab(T, cx - 40, FL - 56, 80, 36, 4.0, Mb, 12); slab(T, cx - 46, FL - 62, 92, 6, 4.8);
  for (let k = 0; k < 3; k++) T.rect(cx - 22 + k * 16, FL - 44, 12, 2, at(Mb, 2.4));
  statue(T, cx, FL - 62, 170, { R: Mb, b: 4.6, pose: 'angel', seed: 3, halo: false }); }); }
// 20 shrine
export function shrine() { return mk(160, (T, cx) => { const FL = 154;
  for (let k = 0; k < 4; k++) { const px = cx - 66 + k * 44; shaft(T, px, FL - 52, FL, 9, Mb, 4.0, { cap: 8, base: 8 }); }
  for (let k = 0; k < 3; k++) { const ac = cx - 44 + k * 44, A = lancet(ac, FL - 40, 16); fillP(T, (x, y) => A(x, y) && y < FL, ac - 16, FL - 70, ac + 17, FL, (x, y) => at(E.deep, 0.5)); }
  slab(T, cx - 84, FL - 60, 168, 8, 4.6);
  // the chest: gilt copper with blue enamel panels, a ridged roof with a gilt crest, finials
  for (let y = FL - 100; y < FL - 60; y++) for (let x = cx - 76; x < cx + 76; x++) { const q = (x - cx + 76) % 38; T.px(x, y, at(Gd, 2.6 + (q < 2 ? 0.6 : q > 35 ? -0.8 : 0) + (y === FL - 100 ? 1 : 0))); }
  for (let k = 0; k < 4; k++) { const px = cx - 76 + 2 + k * 38 + 3, A = roundArch(px + 14, FL - 84, 14); fillP(T, A, px, FL - 98, px + 29, FL - 62, (x, y) => at(k % 2 ? CP : Gl, 1.6 + (x > px + 14 ? 0.5 : 0))); T.ellipse(px + 14, FL - 82, 5, 5, (x, y, u) => at(Gd, 3.2 + (u > 0.2 ? 0.8 : 0))); }
  T.poly([[cx - 80, FL - 100], [cx - 62, FL - 138], [cx + 62, FL - 138], [cx + 80, FL - 100]], (x, y) => at(Gd, 2.4 + (x > cx ? 0.6 : -0.2) + (((x + y) % 8 === 0) ? -0.5 : 0)));
  for (let x = cx - 62; x < cx + 62; x += 8) { T.px(x, FL - 142, at(Gd, 3.8)); T.px(x + 1, FL - 141, at(Gd, 3)); T.px(x, FL - 140, at(Gd, 3.4)); } for (const s of [-1, 1]) { T.rect(cx + s * 62 - 1, FL - 150, 3, 12, at(Gd, 3)); T.ellipse(cx + s * 62, FL - 151, 3, 3, (x, y, u) => at(Gd, 3.6 + (u > 0.2 ? 0.8 : 0))); } }); }
// 21 catafalque
export function catafalque() { return mk(140, (T, cx) => { const FL = 134;
  for (const dx of [-60, 60]) { beam(T, cx + dx - 10, FL, cx + dx, FL - 36, 5, 2.4); beam(T, cx + dx + 10, FL, cx + dx, FL - 36, 5, 2.4); }
  for (let y = FL - 40; y < FL - 34; y++) for (let x = cx - 76; x < cx + 76; x++) T.px(x, y, at(Wd, y === FL - 40 ? 4.6 : y === FL - 35 ? 1.6 : 3));
  // the coffin with a pall of oxblood hanging in folds with a gilt cross and a fringe
  T.poly([[cx - 62, FL - 40], [cx - 54, FL - 62], [cx + 54, FL - 62], [cx + 62, FL - 40]], (x, y) => { const q = (x - cx + 80) % 9; return at(CP, 2.2 + (q < 1.6 ? -1 : q > 6 ? 0.8 : 0)); });
  for (let x = cx - 66; x < cx + 66; x++) { const f = Math.round(Math.sin(x * 0.4) * 1.5) + 4; for (let j = 0; j < 16 + f - 4; j++) T.px(x, FL - 40 + j, at(CP, 2 + (((x + 80) % 9) < 1.6 ? -1 : ((x + 80) % 9) > 6 ? 0.8 : 0) - (j > 12 ? 0.6 : 0))); T.px(x, FL - 40 + 16 + f - 4, at(Gd, 3)); }
  for (let j = 0; j < 14; j++) T.px(cx, FL - 60 + j, at(Gd, 3.2)); T.rect(cx - 6, FL - 56, 13, 2, at(Gd, 3.2));
  // four standards with a candle each, tall iron stems on tripod feet
  for (const dx of [-72, -24, 24, 72]) { T.rect(cx + dx - 1, FL - 96, 3, 90, at(Ir, 3)); for (let j = 0; j < 6; j++) T.rect(cx + dx - 2 - j, FL - 6 + 0 - 0, 5 + 2 * j, 1, at(Ir, 2.6)); T.rect(cx + dx - 6, FL - 96, 13, 2, at(Ir, 3.8)); T.rect(cx + dx - 2, FL - 112, 5, 16, at(Wx, 1.6)); T.px(cx + dx, FL - 114, at(Fl, 3)); T.px(cx + dx, FL - 115, at(Fl, 2)); }
  slab(T, cx - 90, FL, 180, 6, 3.2); }); }
// 22 sacrament house
export function sacramentHouse() { return mk(210, (T, cx) => { const FL = 204;
  for (let y = FL - 40; y < FL; y++) for (let i = -10; i <= 10; i++) T.px(cx + i, y, at(Mb, 3.8 + (i < -8 ? -1 : i > 8 ? 1.2 : i > 3 ? 0.5 : 0)));
  for (let j = 0; j < 16; j++) { const hw = 12 + j; for (let i = -hw; i <= hw; i++) T.px(cx + i, FL - 70 + 0 - j + 16 - 16, 0); }
  corbel(T, cx, FL - 46, 40, 12, Mb, 4.0);
  // three stages: each a box with ogee-headed openings in traceried frames, crocketed gablets, pinnacled corners, narrowing upward
  let y = FL - 50; [[44, 32], [36, 26], [28, 22]].forEach(([w, h], s) => { const x0 = cx - w / 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x0 + i, y - h + j, at(Mb, 3.8 + (i < 3 ? -1 : i > w - 4 ? 1.2 : 0) + (j === 0 ? 1.2 : 0)));
    const O = ogee(cx, y - 8, w / 2 - 8, 18); fillP(T, (x, yy) => O(x, yy) && yy < y - 8, x0 + 8, y - h + 8, x0 + w - 8, y - 8, (x, yy) => at(E.deep, !O(x - 1, yy) || !O(x, yy - 1) ? 0.4 : 1.2)); if (s === 0) { T.rect(cx - 6, y - 24, 13, 14, at(Bz, 3.8)); T.rect(cx - 6, y - 24, 13, 1, at(Bz, 5)); T.rect(cx - 1, y - 18, 3, 4, at(E.deep, 0.5)); }
    for (const sd of [-1, 1]) pinnacle(T, cx + sd * (w / 2 - 3), y - h, 26, 6, Mb, 4.4); for (let x = x0 - 3; x < x0 + w + 3; x++) for (let j = 0; j < 3; j++) T.px(x, y - h - 3 + j + 3, at(Mb, [5.6, 4.4, 2.6][j])); y -= h + 8; });
  for (let j = 0; j < 46; j++) { const hw = Math.max(1, Math.round(11 * (1 - j / 52))); for (let i = -hw; i <= hw; i++) T.px(cx + i, y - j, at(Mb, 4 + (i > 0 ? 0.8 : -0.4) + (j % 12 === 0 ? -0.6 : 0))); if (j % 9 === 4) { T.px(cx - hw - 1, y - j, at(Mb, 4)); T.px(cx + hw + 1, y - j, at(Mb, 5)); T.px(cx - hw - 2, y - j + 1, at(Mb, 3)); T.px(cx + hw + 2, y - j + 1, at(Mb, 5.4)); } } fleur(T, cx, y - 54, Gd, 3);
  slab(T, cx - 28, FL, 56, 6, 3.4); T.rect(cx - 52, FL, 104, 6, at(St, 3.6)); }); }
// 23 wall monument
export function wallMonument() { return mk(296, (T, cx) => { const FL = 290;
  // a black marble back panel, an aedicule of two columns and a broken pediment with arms, strapwork below, a kneeling pair at desks
  slab(T, cx - 96, FL - 56, 192, 14, 4.4); for (let k = 0; k < 4; k++) T.rect(cx - 80 + k * 52, FL - 44, 26, 5, at(Mb, 2.4));
  for (let y = FL - 190; y < FL - 56; y++) for (let x = cx - 70; x < cx + 70; x++) T.px(x, y, at(E.deep, 0.8 + (x > cx + 40 ? 0.3 : 0)));
  for (const s of [-1, 1]) { shaft(T, cx + s * 78, FL - 200, FL - 56, 16, Mb, 4.2, { cap: 12, base: 10 }); leafCap(T, cx + s * 78, FL - 200, 22, 10, Mb, 4.6, s + 4); }
  for (let y = FL - 214; y < FL - 198; y++) for (let x = cx - 100; x < cx + 100; x++) T.px(x, y, at(Mb, 4.4 + (y === FL - 214 ? 1.4 : y > FL - 202 ? -1 : 0) + (x % 12 < 2 && y > FL - 208 && y < FL - 202 ? -0.6 : 0)));
  for (const s of [-1, 1]) T.poly([[cx + s * 100, FL - 214], [cx + s * 6, FL - 244], [cx + s * 6, FL - 232], [cx + s * 100, FL - 214 + 0]].map(([a, b]) => [a, b + 0]), (x, y) => at(Mb, 4.6 + (s > 0 ? 0.6 : -0.3)));
  // the arms in the pediment gap: a shield of lilies on a lozenge, a helm and mantling
  for (let j = 0; j < 22; j++) { const hw = j < 14 ? 10 : Math.round(10 - (j - 13) * 1.3); for (let i = -hw; i <= hw; i++) T.px(cx + i, FL - 262 + j, at(E.glass, 2 + (i > 0 ? 0.5 : -0.3))); } for (const dx of [-4, 0, 4]) T.rect(cx + dx - 1, FL - 258, 3, 5, at(Gd, 3.4)); T.rect(cx - 5, FL - 270, 11, 8, at(Ir, 3.6)); T.rect(cx - 1, FL - 276, 3, 6, at(Gd, 3));
  // the pair kneeling in profile at prie-dieus, facing each other: bent legs on a cushion, a leaning back, shoulders, arms to clasped hands on a book, a head with face in profile
  for (const [x, dir, cl] of [[cx - 40, 1, CP], [cx + 40, -1, E.glass]]) { const yb = FL - 62, X = (d) => x + d * dir;
    slab(T, X(-14) - (dir > 0 ? 0 : 28), yb - 4, 28, 4, 3.6, Wd); T.rect(X(10) - 3, yb - 26, 7, 22, at(Wd, 2.6)); T.rect(X(8) - (dir > 0 ? 0 : 14), yb - 34, 22, 4, at(Wd, 3.8)); T.rect(X(10) - (dir > 0 ? 0 : 10), yb - 38, 12, 4, at(Wx, 1.6));
    puff(T, [P([[X(-14), yb - 4], [X(4), yb - 4], [X(4), yb - 14], [X(-4), yb - 18], [X(-14), yb - 14]])], Mb, 4.0, { r: 3, tone: (Xp, Y) => (((Xp + 40) % 5) < 1 ? -1 : 0) });
    puff(T, [P([[X(-12), yb - 16], [X(-2), yb - 16], [X(4), yb - 46], [X(-2), yb - 52], [X(-12), yb - 36]])], Mb, 4.4, { r: 4, tone: (Xp, Y) => (cl === CP && Y > yb - 24 ? -0.6 : 0) });
    puff(T, [tap([X(0), yb - 46], [X(10), yb - 34], 6, 4), tap([X(10), yb - 34], [X(14), yb - 33], 4, 3)], Mb, 4.8, { r: 2 });
    T.ellipse(X(15), yb - 33, 2, 2, (a, b, u) => at(Mb, 5)); for (let q = 0; q < 3; q++) T.px(X(16 + q), yb - 34 + q % 2, at(Mb, 5.2 - q * 0.4));
    puff(T, [Ee(X(4), yb - 59, 7, 8), tap([X(2), yb - 54], [X(2), yb - 48], 5, 7)], Mb, 5, { r: 4 });
    T.rect(X(2), yb - 68, 10 * dir > 0 ? 10 : -10, 0, 0); for (let i = 0; i < 9; i++) T.px(X(-2 + i), yb - 65 + (i > 6 ? 1 : 0), at(Mb, 3 - (i === 0 ? 0 : 0))); T.px(X(10), yb - 59, at(Mb, 6)); T.px(X(11), yb - 57, at(Mb, 5.6)); T.px(X(10), yb - 62, at(Mb, 2.6)); T.px(X(9), yb - 55, at(Mb, 3)); T.px(X(8), yb - 56, at(Mb, 3.4)); T.px(X(9), yb - 60, at(Mb, 2)); }
  // strapwork cartouche below with an inscription
  for (let k = 0; k < 6; k++) T.rect(cx - 36, FL - 24 + k * 0, 0, 0, 0); for (let q = 0; q < 4; q++) T.rect(cx - 30 + (q % 2) * 4, FL - 40 + q * 5, 60 - (q % 2) * 8, 2, at(Mb, 3));
  slab(T, cx - 104, FL, 208, 6, 3.6); }); }
// 24 well house
export function wellHouse() { return mk(190, (T, cx) => { const FL = 184;
  for (let y = FL - 40; y < FL; y++) for (let x = cx - 40; x < cx + 40; x++) { const j = (y - FL + 40) % 8; T.px(x, y, at(St, 3.4 + (j === 7 ? -1.2 : j === 0 ? 0.8 : 0) + (x < cx - 34 ? -0.8 : x > cx + 34 ? 1 : 0) + (((x + (((y - FL + 40) >> 3) & 1) * 8) % 16 === 0) ? -0.6 : 0))); }
  for (let x = cx - 44; x < cx + 44; x++) { T.px(x, FL - 42, at(St, 5.4)); T.px(x, FL - 41, at(St, 4)); }
  for (const s of [-1, 1]) post(T, cx + s * 36, 60, FL - 42, 8, 2.8);
  beam(T, cx - 46, 70, cx + 46, 70, 7, 3.4); beam(T, cx - 36, 100, cx - 10, 72, 4, 2.6); beam(T, cx + 36, 100, cx + 10, 72, 4, 2.6);
  roofSides(T, cx, 66, 58, 46, Wd, 2.2); T.rect(cx - 1, 14, 3, 8, at(Ir, 3.4)); T.rect(cx - 4, 8, 9, 3, at(Ir, 3.4));
  // the windlass: a drum with a crank and a rope, a bucket hanging in the shaft, a pawl on the post
  T.rect(cx - 34, 92, 68, 10, at(Wd, 3)); T.rect(cx - 34, 92, 68, 1, at(Wd, 4.4)); T.rect(cx - 34, 101, 68, 1, at(Wd, 1.4)); for (let x = cx - 30; x < cx + 30; x += 4) T.px(x, 97, at(Wx, 1.2)); for (let j = 0; j < 36; j++) T.rect(cx - 4, 102 + j, 2, 1, at(Wx, 1.4 + (j % 3 ? 0 : 0.5)));
  T.rect(cx + 34, 94, 14, 3, at(Ir, 3.6)); T.rect(cx + 46, 94, 3, 18, at(Ir, 3.4)); T.rect(cx + 40, 110, 10, 3, at(Wd, 3.4)); T.rect(cx - 36, 84, 8, 4, at(Ir, 3.8)); T.px(cx - 30, 88, at(Ir, 4.8));
  const by = 138; T.rect(cx - 8, by, 14, 14, at(Wd, 2.6)); for (const dy of [3, 10]) T.rect(cx - 8, by + dy, 14, 2, at(Ir, 3)); T.rect(cx - 8, by, 14, 1, at(Wd, 4)); for (let q = 0; q < 6; q++) T.px(cx - 8 + q * 3, by - 1 - (q === 2 || q === 3 ? 4 : 0), at(Ir, 3));
  slab(T, cx - 50, FL, 100, 6, 3.4); }); }
// 25 ringers' gallery
export function ringersGallery() { return mk(236, (T, cx) => { const FL = 230;
  for (let y = 0; y < 44; y++) for (let x = cx - 140; x < cx + 140; x++) T.px(x, y, at(Wd, 1.6 + (y === 43 ? -0.8 : y === 42 ? 0.6 : 0) + (((x - cx + 140) % 14) === 0 ? -0.8 : 0)));
  for (let k = 0; k < 6; k++) { const rx = cx - 105 + k * 42; T.ellipse(rx, 43, 6, 3, (x, y, u, v) => (v > 0 ? at(E.deep, 0.3) : 0)); T.rect(rx - 5, 40, 11, 4, at(E.deep, 0.3)); }
  // six ropes drop from the holes: a thin hemp line, a woollen striped sally at hand height, a tail loop above it
  for (let k = 0; k < 6; k++) { const rx = cx - 105 + k * 42, sy = FL - 130 + (k % 3) * 8; for (let y = 44; y < sy; y++) { T.px(rx, y, at(Wx, 1.4 + (y % 4 < 2 ? 0.5 : 0))); T.px(rx + 1, y, at(Wx, 0.4)); } for (let y = sy; y < sy + 26; y++) T.rect(rx - 2, y, 5, 1, at(y % 5 < 2 ? CP : y % 5 < 4 ? Wx : E.glass, y % 5 < 2 ? 2.4 : 1.8)); for (let y = sy + 26; y < sy + 34; y++) { T.px(rx, y, at(Wx, 1.2)); } T.ellipse(rx + 1, sy + 40, 2, 5, (x, y, u, v) => (Math.hypot(u, v) > 0.6 ? at(Wx, 1.4) : 0)); }
  // the ringers' bench along the wall, seat 18 high on trestle legs; a board of peal records on the wall; a stone floor
  for (let x = cx - 130; x < cx + 130; x++) { T.px(x, FL - 18, at(Wd, 4.6)); T.px(x, FL - 17, at(Wd, 3.4)); T.px(x, FL - 16, at(Wd, 2)); T.px(x, FL - 15, at(Wd, 1)); } for (const dx of [-120, -60, 0, 60, 120]) { T.rect(cx + dx - 2, FL - 14, 4, 14, at(Wd, 2.4)); }
  for (let y = 56; y < 116; y++) for (let x = cx - 70; x < cx + 22; x++) T.px(x, y, at(E.deep, 0.8)); for (let y = 56; y < 116; y++) { T.px(cx - 70, y, at(Gd, 2.2)); T.px(cx + 21, y, at(Gd, 3)); } for (let x = cx - 70; x < cx + 22; x++) { T.px(x, 56, at(Gd, 3.4)); T.px(x, 115, at(Gd, 1.6)); } for (let q = 0; q < 7; q++) T.rect(cx - 62, 66 + q * 6, 70 - (q % 3) * 12, 2, at(Gd, 2.6));
  for (let x = cx - 140; x < cx + 140; x++) { T.px(x, FL, at(St, 4.2)); T.px(x, FL + 1, at(St, 3)); } T.rect(cx - 140, 44, 280, 0, 0); }); }
// 26 priory gate
export function prioryGate() { return mk(262, (T, cx) => { const FL = 256;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 150 && y > 60 && y < FL, cx - 150, 60, cx + 150, FL, St, 3.4, 16);
  for (let x = cx - 154; x < cx + 154; x += 14) { T.rect(x, 52, 9, 8, at(St, 3.8)); T.rect(x, 52, 9, 1, at(St, 5.2)); } T.rect(cx - 152, 60, 304, 4, at(St, 4.8));
  const big = roundArch(cx - 56, 170, 46), small = roundArch(cx + 78, 190, 22);
  fillP(T, (x, y) => big(x, y) && y < FL, cx - 102, 120, cx - 9, FL, (x, y) => at(E.deep, 0.5 + (hash(x >> 3, y >> 3, 2) > 0.92 ? 0.3 : 0))); ring(T, 'round', cx - 56, 170, 46, 9, 170, Mb, 4.3, { seed: 3, n: 9 });
  fillP(T, (x, y) => small(x, y) && y < FL, cx + 56, 168, cx + 101, FL, (x, y) => at(E.deep, 0.6)); ring(T, 'round', cx + 78, 190, 22, 7, 190, Mb, 4.3, { seed: 6, n: 6 });
  for (const [px, x0, w] of [[cx - 56, cx - 112, 9], [cx - 56, cx - 11, 9], [cx + 78, cx + 49, 7], [cx + 78, cx + 100, 7]]) for (let y = (px === cx - 56 ? 170 : 190); y < FL; y++) for (let i = 0; i < w; i++) T.px(x0 + i, y, at(Mb, 4.2 + (i > w - 3 ? 0.8 : i < 2 ? -0.8 : 0) + (((y - 170) % 8) === 7 ? -1.2 : 0)));
  // a statue niche over the small arch holding the patron, a shield above the great arch, a lamp
  const L = lancet(cx + 78, 132, 14); fillP(T, (x, y) => L(x, y) && y < 160, cx + 64, 106, cx + 93, 160, (x, y) => at(E.deep, 0.8)); statue(T, cx + 78, 158, 44, { R: Mb, b: 4.4, pose: 'bishop', seed: 6, halo: true }); ring(T, 'lancet', cx + 78, 132, 14, 4, 160, Mb, 4.6, { n: 4, seed: 2 }); gableG(T, cx + 78, 108, 40, 28, Mb, 4.6, { n: 3 });
  const sx = cx - 56; for (let j = 0; j < 24; j++) { const hw = j < 16 ? 11 : Math.round(11 - (j - 15) * 1.4); for (let i = -hw; i <= hw; i++) T.px(sx + i, 92 + j, at(E.glass, 2 + (i > 0 ? 0.5 : -0.3))); } for (const dx of [-5, 0, 5]) T.rect(sx + dx - 1, 98, 3, 6, at(Gd, 3.4)); for (let x = sx - 12; x <= sx + 12; x++) T.px(x, 91, at(Gd, 3.6));
  T.rect(cx - 6, 126, 3, 4, at(Ir, 3.4)); T.rect(cx - 6, 128, 14, 2, at(Ir, 3.6)); chainV(T, cx + 6, 130, 138, Ir, 3); T.rect(cx + 2, 138, 9, 11, at(Ir, 2)); T.rect(cx + 4, 140, 5, 7, at(E.flame, 2.2)); T.rect(cx + 5, 142, 3, 3, at(E.flame, 3.4)); T.rect(cx + 1, 137, 11, 2, at(Ir, 4));
  slab(T, cx - 160, FL, 320, 6, 3.4); }); }
// 27 high cross
export function highCross() { return mk(270, (T, cx) => { const FL = 264;
  for (let k = 0; k < 4; k++) slab(T, cx - 54 + k * 8, FL - (k + 1) * 10, 108 - k * 16, 10, 3.6 + k * 0.1, Mb, 0);
  for (let y = FL - 110; y < FL - 40; y++) for (let x = cx - 14; x < cx + 14; x++) T.px(x, y, at(Mb, 4 + (x < cx - 10 ? -1 : x > cx + 8 ? 1.2 : 0) + (y === FL - 110 ? 1.4 : 0))); for (let q = 0; q < 3; q++) T.rect(cx - 8, FL - 100 + q * 20, 17, 12, at(Mb, 3 - 0.2 * q));
  for (let y = 24; y < FL - 110; y++) for (let x = cx - 8; x < cx + 9; x++) { const u = (x - cx) / 8; T.px(x, y, at(Mb, 4.4 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) + (((x + y) % 10) === 0 && Math.abs(u) < 0.5 ? -0.8 : 0))); }
  for (let y = 66; y < 92; y++) for (let x = cx - 56; x < cx + 57; x++) { const u = (y - 66) / 26; T.px(x, y, at(Mb, 4.4 + (u < 0.15 ? 1.2 : u > 0.85 ? -1.2 : 0) + (x > cx + 40 ? 0.5 : 0))); }
  T.ellipse(cx, 79, 36, 36, (x, y, u, v) => (Math.hypot(u, v) > 0.74 && Math.hypot(u, v) < 1 ? at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.2 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0)) : 0));
  for (let q = 0; q < 8; q++) { const a = q * Math.PI / 4; T.px(Math.round(cx + Math.cos(a) * 28), Math.round(79 + Math.sin(a) * 28), at(Mb, 2.4)); }
  for (const [x, y] of [[cx - 52, 79], [cx + 52, 79], [cx, 30]]) T.ellipse(x, y, 5, 5, (X, Y, u) => at(Gd, 3 + (u > 0.2 ? 1 : -0.4)));
  T.ellipse(cx, 79, 6, 6, (x, y, u, v) => at(CP, 2.4 + (u > 0.2 ? 0.8 : 0))); for (let j = 0; j < 18; j++) T.px(cx - 1, 40 + j, at(Mb, 2.2)); }); }
// 28 lantern of the dead
export function lanternDead() { return mk(262, (T, cx) => { const FL = 256;
  for (let k = 0; k < 3; k++) slab(T, cx - 50 + k * 8, FL - (k + 1) * 8, 100 - k * 16, 8, 3.6, Mb, 0);
  for (let y = 70; y < FL - 24; y++) for (let x = cx - 14; x < cx + 14; x++) { const u = (x - cx) / 14; T.px(x, y, at(Mb, 4 + (u < -0.5 ? -1.2 : u > 0.5 ? 1.2 : u > 0 ? 0.5 : 0) + (((y - 70) % 8) === 7 ? -0.8 : 0))); }
  for (let j = 0; j < 8; j++) for (let x = cx - 22 + j; x < cx + 22 - j; x++) T.px(x, 70 - j, at(Mb, 4.4 + (j === 7 ? 1.4 : -j * 0.1)));
  // the lantern house: four little arches through which a lamp shows, a stone spire with crockets and a cross
  for (let y = 22; y < 62; y++) for (let x = cx - 18; x < cx + 18; x++) T.px(x, y, at(Mb, 4 + (x < cx - 14 ? -1 : x > cx + 13 ? 1.2 : 0)));
  for (const dx of [-9, 9]) { const L = roundArch(cx + dx, 46, 5); fillP(T, (x, y) => L(x, y) && y < 58, cx + dx - 5, 38, cx + dx + 6, 58, (x, y) => at(E.deep, !L(x - 1, y) || !L(x, y - 1) ? 0.2 : 0.8)); } T.rect(cx - 10, 50, 3, 4, at(E.flame, 1.4)); T.rect(cx + 8, 50, 3, 4, at(E.flame, 1.2));
  for (let x = cx - 22; x < cx + 22; x++) for (let j = 0; j < 4; j++) T.px(x, 62 + j, at(Mb, [5.6, 4.4, 3, 2][j]));
  for (let j = 0; j < 20; j++) { const hw = Math.round(20 * (1 - j / 22)); for (let i = -hw; i <= hw; i++) T.px(cx + i, 22 - j, at(Mb, 4.2 + (i > 0 ? 0.8 : -0.4))); } T.rect(cx - 1, 0, 3, 12, at(Mb, 4.4)); T.rect(cx - 4, 4, 9, 3, at(Mb, 4.8));
  for (let y = 70; y < 76; y++) {} slab(T, cx - 20, FL - 24, 40, 2, 4); }); }
// 29 vestry porch
export function vestryPorch() { return mk(212, (T, cx) => { const FL = 206;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 100 && y > 80 && y < FL, cx - 100, 80, cx + 100, FL, St, 3.4, 18);
  T.poly([[cx - 112, 84], [cx, 14], [cx + 112, 84]], (x, y) => at(St, 3.2 + (x > cx ? 0.5 : -0.2) + (((y >> 3) & 1) ? 0.2 : 0))); for (let i = 0; i <= 112; i++) { const y = Math.round(84 - 70 * (1 - i / 112)); for (let t = 0; t < 3; t++) { T.px(cx + i, y + t, at(Mb, 5.2 - t)); T.px(cx - i, y + t, at(Mb, 4.4 - t)); } }
  for (let y = 40; y < 84; y++) for (let x = cx - 90; x < cx + 91; x++) { const dy = (84 - y) / 70; if (Math.abs(x - cx) < 112 * (1 - (84 - y) / 70) - 6) { const j = (y - 40) % 4; T.px(x, y, at(St, 2.6 + (j === 0 ? 0.6 : j === 3 ? -0.8 : 0) + (((x + ((y >> 2) & 1) * 4) % 8) === 0 ? -0.6 : 0))); } }
  const A = lancet(cx, 128, 26); fillP(T, (x, y) => A(x, y) && y < FL, cx - 26, 80, cx + 27, FL, (x, y) => { const q = (x - cx + 40) % 9; return at(Wd, 2.4 + (q === 0 ? -1 : q > 6 ? 0.6 : 0) + (!A(x - 1, y) || !A(x, y - 1) ? -1 : 0)); });
  for (const fy of [150, 188]) { T.rect(cx - 26, fy, 53, 3, at(Ir, 2.6)); for (let rx = cx - 22; rx < cx + 24; rx += 8) T.px(rx, fy + 1, at(Ir, 5.2)); } T.rect(cx + 14, 168, 3, 3, at(Ir, 4.6)); T.rect(cx - 1, 120, 3, 60, at(Wd, 1.2));
  ring(T, 'lancet', cx, 128, 26, 8, FL, Mb, 4.4, { seed: 8, n: 8 });
  T.rect(cx - 82, 112, 3, 4, at(Ir, 3.4)); T.rect(cx - 82, 114, 14, 2, at(Ir, 3.6)); T.rect(cx - 76, 120, 9, 11, at(Ir, 2)); T.rect(cx - 74, 122, 5, 7, at(E.flame, 2.2)); T.rect(cx - 73, 124, 3, 3, at(E.flame, 3.4)); T.rect(cx - 77, 119, 11, 2, at(Ir, 4)); chainV(T, cx - 70, 116, 119, Ir, 3); pool(T, cx - 72, 126, 20, 20, 3, { dither: 0.7 });
  for (const s of [-1, 1]) { T.rect(cx + s * 56 - 3, 110, 6, 30, at(Ir, 3)); } slab(T, cx - 108, FL, 216, 6, 3.4); fleur(T, cx, 4, Gd, 3); }); }
// 30 bishop's stalls
export function bishopsStalls() { return mk(200, (T, cx) => { const FL = 194;
  for (let y = FL - 8; y < FL; y++) for (let x = cx - 98; x < cx + 98; x++) T.px(x, y, at(Wd, 2.4 + (y === FL - 8 ? 1.4 : 0)));
  [[cx - 48, 84, 0], [cx + 52, 72, 1]].forEach(([c0, w, s]) => { const x0 = c0 - w / 2, top = FL - 100;
    for (let y = top; y < FL - 26; y++) for (let x = x0 + 3; x < x0 + w - 3; x++) T.px(x, y, at(Wd, 1.4 + (((x - x0) % 14) === 0 ? -0.5 : 0)));
    for (let k = 0; k < Math.floor(w / 24); k++) { const px = x0 + 14 + k * 24, L = lancet(px, FL - 66, 8); fillP(T, (x, y) => L(x, y) && y < FL - 34, px - 8, FL - 82, px + 9, FL - 34, (x, y) => at(Wd, !L(x - 1, y) || !L(x, y - 1) ? 0.6 : 2.2 + (x > px ? 0.4 : 0))); }
    // a flat seat 22 high with a front panel of three blind arches below it, an arm at each end
    for (let x = x0 + 3; x < x0 + w - 3; x++) { for (let j = 0; j < 3; j++) T.px(x, FL - 24 + j, at(Wd, [4.8, 3.4, 1.4][j])); } for (let y = FL - 21; y < FL - 8; y++) for (let x = x0 + 3; x < x0 + w - 3; x++) T.px(x, y, at(Wd, 2.4 + (((x - x0) % 14) === 0 ? -0.8 : 0)));
    for (const sd of [0, w - 5]) { for (let y = top - 4; y < FL - 8; y++) for (let i = 0; i < 6; i++) T.px(x0 + sd + i - (sd ? 1 : 0), y, at(Wd, 3.2 + (i < 1 ? -1.2 : i > 3 ? 1 : 0))); T.rect(x0 + sd - 2, FL - 46, 9, 4, at(Wd, 4)); T.rect(x0 + sd - 2, FL - 46, 9, 1, at(Wd, 5.2)); }
    for (let x = x0; x < x0 + w; x++) for (let j = 0; j < 8; j++) T.px(x, top - 8 + j, at(Wd, [4.8, 3.8, 3.2, 2.6, 2.2, 1.8, 1.0, 0.6][j] + (j >= 2 && j <= 5 && (x % 8) < 2 ? 0.8 : 0)));
    const rise = s ? 18 : 26, O = ogee(c0, top - 8, w / 2, rise); fillP(T, (x, y) => O(x, y) && y < top - 8, x0, top - 8 - rise - 2, x0 + w, top - 8, (x, y) => at(Wd, 3.2 + (x > c0 ? 0.7 : -0.2) + (!O(x - 1, y) || !O(x + 1, y) || !O(x, y - 1) ? 1 : 0)));
    const ty = top - 8 - rise, sp = s ? 22 : 40; for (let j = 0; j < sp; j++) { const hw = Math.max(1, Math.round((s ? 7 : 10) * (1 - j / (sp + 4)))); for (let i = -hw; i <= hw; i++) T.px(c0 + i, ty - j, at(Wd, 3 + (i > 0 ? 0.8 : -0.4) + (j % 9 === 0 ? -0.6 : 0))); } fleur(T, c0, ty - sp - 6, Gd, 3);
    pinnacle(T, x0 + 2, top - 6, 26, 6, Wd, 3.8); pinnacle(T, x0 + w - 3, top - 6, 26, 6, Wd, 3.8); });
  // a book-desk shelf between them, flat
  T.rect(cx - 6, FL - 40, 12, 3, at(Wd, 4.4)); }); }

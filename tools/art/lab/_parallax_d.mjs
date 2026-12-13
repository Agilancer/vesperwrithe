// The Alchemist's Laboratory parallax, part d: 19 study_wall .. 24 gauge_wall (roster: see _parallax_a.mjs).
import { facets, gl, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Lf, Wx, St, Lt, Sk, Bn, sootBrick, sootFan, streak, plates, rivets, skirt, girderI, vpipe, hpipe, collar, elbowRound, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, GLS, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, leaf, fern, pot, K, hv, roundArch, lancet, chainV, post } from './_parallax_kit.mjs';
const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };
const BN = E.wax; // used only for small chalk-pale fittings

// a small skull seen from the side: cranium, brow, cheek, upper jaw and a separate lower jaw (about 11 px long)
function skull(T, x, yb, b = 0) { const rows = ['..aaaaa..', '.abbbbbc.', 'abbbbbbbc', 'abbdbbbbc', 'abbbbbbcc', '.abbbbec.', '..ccbbbc.', '..cddddd.', '..cccccc.']; const P = { a: at(Bn, 2.2 + b), b: at(Bn, 2.9 + b), c: at(Bn, 1.4 + b), d: at(Bn, 0.2), e: at(Bn, 3.6 + b) };
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = P[r[i]]; if (c) T.px(x + i, yb - 9 + j, c); } }); T.px(x + 3, yb - 6, at(Dp, 0)); T.px(x + 4, yb - 6, at(Dp, 0)); }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 19 the study: a cold fireplace with a mantel (a skull, an hourglass, a candle), a slope desk with a folio, a candle and a stool, a hung astrolabe, a chart, a glazed curio case
export function studyWall() { const H = 192, FL = 182, T = new Tx(H);
  // plaster in tall panels: dull dark brown, a picture rail near the top
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) { const lx = x % 64; let t = 1.9 + (lx === 0 ? -0.7 : lx === 1 ? 0.5 : 0) + (y === 30 ? 0.9 : y === 31 ? -0.8 : 0); T.px(x, y, at(Ea, t)); }
  for (let x = 0; x < W; x++) { T.px(x, 22, at(Cu, 3.4)); T.px(x, 23, at(Cu, 1.6)); }
  // (a) the fireplace: a stone surround, a cold hearth with grey ash and a dull ember, a mantel shelf
  const fx = 20, fw = 120; fillRect(T, fx, 50, fx + fw, FL, (x, y) => at(St, 2.6 + (x < fx + 10 ? -0.4 : x > fx + fw - 12 ? 0.9 : 0.2) + ((y - 50) % 16 === 0 ? -0.7 : 0)));
  fillRect(T, fx + 14, 82, fx + fw - 14, FL, (x, y) => at(Dp, 0.3 + (y > 100 ? 0 : 0.3))); for (let j = 0; j < 5; j++) fillRect(T, fx + 14, 82 + j, fx + fw - 14, 83 + j, at(Ea, 0.4));
  for (let x = fx + 26; x < fx + fw - 24; x++) { T.px(x, FL - 5, at(St, 1.6)); T.px(x, FL - 4, at(St, 1)); } T.rect(fx + 46, FL - 6, 10, 2, at(Fl, 0.6)); T.rect(fx + 49, FL - 7, 4, 1, at(Fl, 1.4));
  for (const sx of [fx + 24, fx + fw - 38]) { T.rect(sx, FL - 22, 3, 16, at(Ir, 3.4)); bulge(T, sx + 1, FL - 24, 4, 3, Ir, 3.6); }  // iron fire-dogs
  fillRect(T, fx - 8, 44, fx + fw + 8, 50, (x, y) => at(St, y === 44 ? 5 : y === 49 ? 1.2 : 3.2)); // mantel
  skull(T, fx + 12, 44, 0.2); const hgx = fx + 60; T.rect(hgx - 5, 24, 11, 2, at(Wd, 4)); T.rect(hgx - 5, 42, 11, 2, at(Wd, 4)); for (const sx of [hgx - 5, hgx + 5]) T.rect(sx, 26, 1, 16, at(Wd, 3)); // hourglass
  for (let j = 0; j < 16; j++) { const hw = Math.abs(8 - j) > 6 ? 3 : Math.round(Math.abs(j - 8) * 0.5); for (let i = -hw; i <= hw; i++) if (hw >= 0 && j < 16) T.px(hgx + i, 26 + j, at(GB, 1.6 + (i > 0 ? 1.2 : 0))); } T.rect(hgx - 1, 36, 3, 6, at(GA, 2.6)); T.rect(hgx, 30, 1, 3, at(GA, 3));
  T.rect(fx + 96, 36, 6, 8, at(Cu, 3.4)); T.rect(fx + 97, 28, 4, 8, at(Wx, 1.8)); flame(T, fx + 99, 28, 6, 1);
  // a framed chart over the mantel: a circle diagram in a frame
  fillRect(T, fx + 20, 4, fx + 100, 22, at(Wx, 0.6)); for (let i = 0; i < 80; i++) { T.px(fx + 20 + i, 4, at(Cu, 3.6)); T.px(fx + 20 + i, 21, at(Cu, 1.4)); } for (let j = 0; j < 18; j++) { T.px(fx + 20, 4 + j, at(Cu, 2.2)); T.px(fx + 99, 4 + j, at(Cu, 4)); }
  for (let k = 0; k < 3; k++) { const ccx = fx + 36 + k * 24; for (let a = 0; a < 6.3; a += 0.35) T.px(Math.round(ccx + Math.cos(a) * 6), Math.round(13 + Math.sin(a) * 6), at(Dp, 1.2)); T.line(ccx - 6, 13, ccx + 6, 13, at(Dp, 1.4)); T.line(ccx, 7, ccx, 19, at(Dp, 1.4)); }
  // (b) the slope desk: a tall desk on four legs, an open folio, candle, ink and quill; a stool
  const dx = 176; for (const lx of [dx + 2, dx + 52]) K.post(T, lx, 108, FL, 6, Wd, 2.8); K.beam(T, dx + 6, 150, dx + 52, 4, Wd, 2.2);
  fillRect(T, dx - 4, 100, dx + 66, 108, (x, y) => at(Wd, y === 100 ? 4.8 : y === 107 ? 1.3 : 3.2 + (x > dx + 58 ? 0.6 : 0)));
  T.poly([[dx + 2, 100], [dx + 60, 100], [dx + 60, 88], [dx + 2, 96]], (x, y) => at(Wd, 3.4 + (y < 92 ? 0.6 : 0))); T.poly([[dx + 8, 97], [dx + 54, 97], [dx + 54, 90], [dx + 8, 94]], (x, y) => at(Wx, 1.4 + (x > dx + 31 ? 0.4 : 0))); for (let q = 0; q < 5; q++) T.line(dx + 12, 94 + (q >> 1) - (q === 0 ? 1 : 0) - q % 1, dx + 28, 95, at(Dp, 1.4));
  T.rect(dx + 62, 90, 4, 10, at(Cu, 3.4)); T.rect(dx + 63, 84, 2, 6, at(Wx, 1.8)); flame(T, dx + 64, 84, 5, 1); bottle(T, dx + 70, 108, 'sm', [Dp, 1], 0.9, { R: Ir }); for (let j = 0; j < 8; j++) T.px(dx + 14 + j, 92 - j, at(Wx, 1.6)); // quill
  K.post(T, dx + 24, 138, 148, 3, Wd, 3); fillRect(T, dx + 14, 134, dx + 38, 138, (x, y) => at(Wd, y === 134 ? 4.4 : 2.6)); for (const lx of [dx + 17, dx + 33]) K.post(T, lx, 138, FL, 3, Wd, 2.6);
  // (c) an astrolabe hung on a hook over the desk; a folio rack on the wall
  const ax = dx + 34, ay = 52; T.rect(ax, 28, 2, 8, at(Cu, 3)); T.ellipse(ax + 1, ay, 14, 14, (x, y, u, v) => (Math.hypot(u, v) > 0.78 ? at(Cu, 3.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1.6 : -0.8)) : at(Cu, 2 + (Math.hypot(u, v) < 0.3 ? 0.8 : 0)))); for (let a = 0; a < 6.28; a += 0.4) T.px(Math.round(ax + 1 + Math.cos(a) * 9), Math.round(ay + Math.sin(a) * 9), at(Cu, 4.4)); T.line(ax - 12, ay + 4, ax + 14, ay - 6, at(Cu, 5)); T.line(ax + 1, ay - 13, ax + 1, ay + 13, at(Cu, 1.2)); T.rect(ax - 2, 34, 6, 5, at(Cu, 4));
  slab(T, dx + 68, dx + 120, 60, 3, Wd, 3.6); for (let q = 0; q < 5; q++) { const h = 20 + (q * 7) % 9; T.rect(dx + 70 + q * 8, 60 - h, 7, h, at([E.carpet, Gn, Wd, Lt, Ic][q], 2 + (q & 1) * 0.6)); T.rect(dx + 70 + q * 8, 60 - h, 1, h, at(Dp, 1)); T.rect(dx + 72 + q * 8, 62 - h, 3, 2, at(Gd(), 3)); }
  // (d) a glazed curio case of minerals and a standing lamp
  const cx0 = 340; fillRect(T, cx0, 60, cx0 + 76, FL, (x, y) => at(Wd, 2 + (x < cx0 + 3 ? -0.6 : x > cx0 + 72 ? 0.8 : 0)));
  for (let y = 66; y < 140; y++) for (let x = cx0 + 5; x < cx0 + 71; x++) T.px(x, y, at(Dp, 0.7 + ((x + y) % 23 < 2 ? 1 : 0)));
  for (const sy of [90, 114, 138]) { slab(T, cx0 + 5, cx0 + 71, sy, 3, Wd, 3.4); } for (let q = 0; q < 5; q++) { crystal(T, cx0 + 14 + q * 12, 90, 5 + (q & 1), 14 + (q % 3) * 3, q % 2 ? GVi : Ic, 3, { lean: q - 2 }); } for (let q = 0; q < 4; q++) bulge(T, cx0 + 16 + q * 15, 109, 5, 4, q & 1 ? Cu : St, 3); for (let q = 0; q < 3; q++) { bottle(T, cx0 + 14 + q * 20, 138, 'sm', LIQ[q + 2], 0.7); } T.rect(cx0 - 2, 56, 80, 5, at(Wd, 3.6)); T.rect(cx0 - 2, 56, 80, 1, at(Wd, 5));
  fillRect(T, 436, 100, 440, FL, at(Cu, 3)); T.rect(430, FL - 4, 16, 4, at(Cu, 2.6)); lampGlass(T, 438, 82, 82, { R: GA }); pool(T, 438, 100, 40, 50, 2); pool(T, 150, 100, 70, 60, 2);
  skirt(T, FL, 10, { b: 2.2 }); return T; }
const Gd = () => E.gold;

// ---------------------------------------------------------------------------------------------------------------------------------------
// 20 crocodile vault: a brick vault with a stuffed crocodile on two chains, a hung ray, a whale-rib arch, strings of knuckle-bones, a shelf of skulls
export function croc(T, x0, cy, len) { const top = (t) => -Math.round(Math.sin(Math.PI * Math.min(1, t * 1.1)) * 7 + (t < 0.2 ? -3 : 0)), bot = (t) => Math.round(Math.sin(Math.PI * Math.min(1, t * 1.05)) * 5 + 2);
  for (let i = 0; i < len; i++) { const t = i / len; const tail = t > 0.62, taper = tail ? (1 - (t - 0.62) / 0.38) : 1, tp = t < 0.22 ? -3 + Math.round(t * 8) : top(t - 0.1) * taper - 2, bt = t < 0.18 ? 1 : Math.round(bot(t - 0.1) * taper) + 1 + (tail ? Math.round((t - 0.62) * 8) : 0);
    const yc = cy + (tail ? Math.round(Math.sin((t - 0.62) * 9) * 4 + (t - 0.62) * 24) : 0);
    for (let y = yc + tp; y <= yc + bt; y++) { const k = (y - (yc + tp)) / Math.max(1, bt - tp); let c = k < 0.18 ? at(Gn, 3.6) : k < 0.55 ? at(Gn, 2.4) : k < 0.78 ? at(Gn, 1.6) : at(Hl, 3.4); if (k < 0.5 && i % 5 < 2 && t > 0.2) c = at(Gn, 3.2); T.px(x0 + i, y, c); }
    if (t > 0.18 && i % 5 === 0) T.px(x0 + i, yc + tp - 1, at(Gn, 3.8)); }
  // head: the long snout from the front of the body, jaws a little open with teeth, an eye
  const hl = Math.round(len * 0.2); for (let i = 0; i < hl; i++) { T.px(x0 + i, cy - 4 + Math.round(i * 0.05), at(Gn, 3.4)); T.px(x0 + i, cy - 3, at(Gn, 2.6)); T.px(x0 + i, cy - 2, at(Gn, 1.6)); if (i > 3) { T.px(x0 + i, cy + 1, at(Gn, 1.4)); T.px(x0 + i, cy + 2, at(Gn, 2.2)); T.px(x0 + i, cy + 3, at(Hl, 3.2)); if (i % 3 === 0) { T.px(x0 + i, cy + 0, at(Wx, 2)); T.px(x0 + i, cy - 1, at(Wx, 1.4)); } } } T.rect(x0 + 2, cy - 7, 4, 3, at(Gn, 3.6)); T.px(x0 + 4, cy - 6, at(GA, 3.6)); T.rect(x0 + 1, cy - 4, 2, 2, at(Gn, 1.2));
  // legs hanging: four short bent limbs
  for (const f of [0.28, 0.34, 0.5, 0.56]) { const lx = x0 + Math.round(len * f); for (let j = 0; j < 8; j++) { T.px(lx + (j > 4 ? 1 : 0), cy + 6 + j, at(Gn, 2 + (f > 0.3 && f < 0.4 || f > 0.54 ? 0.8 : 0))); T.px(lx + 1 + (j > 4 ? 1 : 0), cy + 6 + j, at(Gn, 1.4)); } T.rect(lx - 1, cy + 13, 4, 2, at(Gn, 2.6)); } }
export function crocVault() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.8, { seed: 81 }); T.map(0, 0, W, 30, (c) => lit(c, -1));
  // iron ring bolts on rafters of brick (a flat soffit band) and chains to the crocodile at two points
  fillRect(T, 0, 0, W, 12, (x, y) => at(Ea, y === 11 ? 0.6 : y === 0 ? 1.4 : 1.2)); K.beam(T, 0, 12, W, 8, Wd, 2.4);
  for (let k = 0; k < 3; k++) { const acx = 85 + k * 171; const out = (x, y) => y > 20 && K.segArch(acx, 78, 80, 52, 8)(x, y), inn = K.segArch(acx, 78, 80, 52, 0); for (let y = 20; y < 80; y++) for (let x = acx - 90; x < acx + 90; x++) { if (!out(x, y) || inn(x, y)) continue; T.px(x, y, at(St, 2.2 + (!out(x, y - 1) || !out(x + 1, y) ? 1.4 : 0) + (Math.floor(Math.atan2(y - 78, x - acx) * 12) % 2 ? 0.3 : -0.3))); } }
  const cx = 70, cy = 112; croc(T, cx, cy, 160); for (const [x, y0] of [[cx + 40, 20], [cx + 120, 20]]) { T.rect(x - 2, 20, 5, 3, at(Ir, 3.4)); chainV(T, x, 23, cy - 8, Ir, 3); T.rect(x - 2, cy - 9, 5, 3, at(Ir, 3.2)); }
  // a ray (flat, a diamond with a thin tail) hung from one chain; a pufferfish (round, spined) from another
  const rx = 288, ry = 100; chainV(T, rx, 20, ry - 12, Ir, 3); T.poly([[rx - 30, ry], [rx, ry - 14], [rx + 30, ry], [rx, ry + 14]], (x, y) => at(Hl, 4.6 + (x > rx ? 0.8 : -0.7) + (y < ry ? 0.3 : -0.4))); for (let i = 0; i < 38; i++) T.px(rx + 2 + Math.round(i * 0.3), ry + 14 + i, at(Hl, 3.6)); T.px(rx - 6, ry - 2, at(Dp, 0)); T.px(rx + 6, ry - 2, at(Dp, 0));
  chainV(T, 366, 20, 54, Ir, 3); bulge(T, 366, 70, 15, 15, Hl, 4.6); for (let q = 0; q < 14; q++) { const a = q * 0.45, x = Math.round(366 + Math.cos(a) * 16), y = Math.round(70 + Math.sin(a) * 16); T.px(x, y, at(Hl, 6)); T.px(x + Math.round(Math.cos(a)), y + Math.round(Math.sin(a)), at(Hl, 5)); }
  T.px(361, 66, at(Dp, 0)); T.px(362, 66, at(Dp, 0)); T.px(371, 66, at(Dp, 0)); T.px(372, 66, at(Dp, 0)); T.rect(362, 76, 8, 2, at(Dp, 1)); 
  // strings of knuckle-bones from a hook
  for (const x of [20, 438, 478]) { chainV(T, x, 20, 26, Wd, 2.6); for (let j = 0; j < 8; j++) { T.ellipse(x + (j & 1), 30 + j * 7, 3, 3, (X, Y, u, v) => at(Bn, 2.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1 : -0.5))); T.px(x + (j & 1), 27 + j * 7 + 6, at(Wd, 3)); } }
  // a whale's ribcage hung level from two chains: a spine of vertebrae on a beam, eight ribs curving down and in
  const sx0 = 380, sy = 96; for (const cxx of [sx0 + 8, sx0 + 88]) { chainV(T, cxx, 20, sy - 4, Ir, 3); }
  for (let k = 0; k < 8; k++) { const vx = sx0 + k * 12; bulge(T, vx + 4, sy, 6, 5, Bn, 3); for (let j = 0; j < 46; j++) { const t = j / 46, rx2 = vx + 5 + Math.round(Math.sin(t * 1.7) * 6 + t * 9), ry2 = sy + 4 + j; T.px(rx2, ry2, at(Bn, 3.4)); T.px(rx2 + 1, ry2, at(Bn, 2.2)); T.px(rx2 + 2, ry2, at(Bn, 1)); } }
  // a shelf of skulls on iron brackets at the foot, a row of them
  slab(T, 150, 350, 168, 4, St, 3.2); for (const x of [158, 330]) corbel(T, x, 172, 10); for (let q = 0; q < 8; q++) skull(T, 156 + q * 24, 168, (q % 3) * 0.3 - 0.2); 
  pool(T, 130, 110, 100, 80, 2); pool(T, 300, 100, 70, 60, 1);
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 21 vat hall: brass-ringed oak vats on stone plinths with sight glasses and taps, a catwalk with a rail behind, a manifold of copper pipes above feeding each vat
export function vatHall() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.8, { seed: 91 }); T.map(0, 0, W, 24, (c) => lit(c, -1));
  // the catwalk: an iron plate floor at y 96 on corbels, a rail of posts and two bars, an iron ladder to it
  fillRect(T, 0, 98, W, 104, (x, y) => at(Ir, y === 98 ? 4.6 : y === 103 ? 1 : y === 99 ? 3.2 : 2.4)); rivets(T, 4, W, 101, 12, Ir, 3.6); for (let x = 12; x < W; x += 64) corbel(T, x, 104, 14);
  for (let x = 0; x < W; x += 24) { T.rect(x, 74, 2, 24, at(Ir, 3)); T.px(x + 1, 74, at(Ir, 5)); } for (const y of [74, 84]) { T.rect(0, y, W, 2, at(Ir, 3.4)); T.rect(0, y, W, 1, at(Ir, 5)); }
  // the manifold: a copper header overhead with branch pipes dropping to the vats
  hpipe(T, 0, W, 40, 12, Cu, 3.2); for (let x = 20; x < W; x += 72) collar(T, x, 40, 12, false, Cu, 3.2);
  const vats = [[24, 84, 92], [140, 70, 76], [236, 96, 96], [356, 76, 80], [448, 56, 70]];
  vats.forEach(([x0, w, h], i) => { const y0 = FL - 10 - h, cxv = x0 + (w >> 1);
    // stone plinth, the vat (staved, three brass hoops), a rim lip, a sight glass, a tap and a bucket
    fillRect(T, x0 - 4, FL - 10, x0 + w + 4, FL, (x, y) => at(St, y === FL - 10 ? 4.6 : 2.2 + (x > x0 + w ? 0.6 : 0)));
    tub(T, x0, y0, w, h, [8, Math.round(h * 0.45), h - 14], { seed: i + 1 }); T.rect(x0 - 2, y0 - 2, w + 4, 3, at(Cu, 4.2)); T.rect(x0 - 2, y0 + 1, w + 4, 1, at(Cu, 1.4));
    const sgx = x0 + w - 12; vessel(T, sgx, y0 + 18, Pf.cyl(3, Math.round(h * 0.55)), { R: GB, b: 3.2, LR: [Gn, GA, Ic][i % 3], lb: 3, fill: Math.round(h * 0.35) }); T.rect(sgx - 4, y0 + 16, 9, 2, at(Cu, 4)); T.rect(sgx - 4, y0 + 18 + Math.round(h * 0.55), 9, 2, at(Cu, 2.4));
    vpipe(T, cxv - 4, 46, y0 - 2, 5, Cu, 3.4); collar(T, cxv - 4, y0 - 6, 5, true, Cu, 3.4); valve(T, cxv - 4, y0 - 26 > 60 ? y0 - 20 : 70);
    T.rect(x0 + 8, FL - 22, 8, 3, at(Cu, 3.8)); T.rect(x0 + 13, FL - 19, 3, 5, at(Cu, 3)); T.rect(x0 + 6, FL - 14, 12, 4, at(Wd, 2.6)); T.rect(x0 + 6, FL - 14, 12, 1, at(Wd, 4.2)); T.rect(x0 + 6, FL - 12, 12, 1, at(Cu, 3)); // tap and bucket under it
    // a stirring paddle leaning on the rim, a pole with a flat blade
    const px = x0 + (i % 2 ? w - 14 : 12); for (let j = 0; j < 34; j++) T.px(px - Math.round(j * 0.15), y0 - 34 + j + 4, at(Wd, 3.6)); T.rect(px - 7, y0 - 36, 7, 8, at(Wd, 3.2)); T.rect(px - 7, y0 - 36, 7, 1, at(Wd, 4.6)); });
  // an iron ladder: two rails and rungs every 12, hooked on the catwalk edge
  const lx = 336; for (let y = 98; y < FL; y++) { T.px(lx, y, at(Ir, 3)); T.px(lx + 1, y, at(Ir, 4.4)); T.px(lx + 13, y, at(Ir, 3)); T.px(lx + 14, y, at(Ir, 4.4)); } for (let y = 110; y < FL - 6; y += 12) T.rect(lx + 1, y, 13, 2, at(Ir, 3.6));
  pool(T, 120, 150, 120, 80, 2); pool(T, 400, 150, 90, 80, 2);
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 22 bench row: slate benches on trestles with spirit burners, a retort on a stand, a microscope, test-tube racks, hung lamps and stools against brick
function microscope(T, cx, yb) { fillRect(T, cx - 7, yb - 3, cx + 8, yb, at(Cu, 2.8)); T.rect(cx - 7, yb - 3, 15, 1, at(Cu, 4.8)); for (let y = yb - 24; y < yb - 3; y++) { T.px(cx - 1, y, at(Cu, 3.2)); T.px(cx, y, at(Cu, 4.4)); T.px(cx + 1, y, at(Cu, 3)); }
  for (let j = 0; j < 20; j++) { const x = cx - 1 + Math.round(j * 0.25), y = yb - 28 + j; T.px(x + 3, y, at(Cu, 4.4)); T.px(x + 4, y, at(Cu, 2.8)); T.px(x + 5, y, at(Cu, 2)); } T.rect(cx + 2, yb - 31, 5, 2, at(Ir, 3.4)); T.rect(cx - 5, yb - 14, 10, 2, at(Ir, 3.6)); T.rect(cx - 5, yb - 14, 10, 1, at(Ir, 5));
  for (let j = 0; j < 8; j++) { T.px(cx + 5 + j, yb - 8 + j * 0, at(Cu, 3.4)); } T.rect(cx - 2, yb - 9, 7, 2, at(GB, 4)); }
export function benchRow() { const H = 192, FL = 182, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 2.2, { seed: 101 }); T.map(0, 0, W, 20, (c) => lit(c, -1));
  // a shelf of jars along the wall, on iron corbels
  slab(T, 0, W, 66, 4, St, 3.2); for (let x = 10; x < W; x += 64) corbel(T, x, 70, 10); for (let x = 14; x < W - 12; x += 22) { const k = Math.floor(hv(x, 1, 3) * 5); bottle(T, x, 66, ['jar', 'wine', 'sq', 'tall', 'flask'][k], LIQ[(x >> 3) % LIQ.length], [0.3, 0.6, 0.8][(x >> 4) % 3]); }
  // three benches: slate top at belt height, trestle legs and a lower shelf
  const by = FL - 38; for (const [x0, w] of [[8, 150], [178, 160], [358, 146]]) { fillRect(T, x0, by, x0 + w, by + 5, (x, y) => at(St, y === by ? 5 : y === by + 4 ? 1.2 : 3 + (x > x0 + w - 3 ? 0.6 : 0))); for (const lx of [x0 + 6, x0 + w - 12]) { K.post(T, lx, by + 5, FL, 6, Wd, 2.6); } K.beam(T, x0 + 8, FL - 18, x0 + w - 8, 4, Wd, 2.4); for (let q = 0; q < 5; q++) bottle(T, x0 + 24 + q * 20, FL - 18, ['sq', 'wine', 'jar', 'sm', 'tall'][q], LIQ[(q + x0) % LIQ.length], 0.6); }
  // on the benches
  microscope(T, 30, by); const tripod = (cx, sy) => { for (const s of [-1, 1]) T.line(cx, sy - 14, cx + s * 7, sy, at(Ir, 3.6)); T.rect(cx - 6, sy - 15, 13, 2, at(Ir, 4)); T.rect(cx - 4, sy - 5, 9, 5, at(Cu, 3)); T.rect(cx - 4, sy - 5, 9, 1, at(Cu, 4.8)); flame(T, cx, sy - 5, 6, 1); vessel(T, cx, sy - 36, Pf.flask(8, 2, 10), { R: GB, b: 3, LR: Ic, lb: 3.2, fill: 9 }); };
  tripod(74, by); tripod(120, by);
  // a retort clamped on an iron stand with a lamp under it
  const stand = (cx, sy) => { fillRect(T, cx - 9, sy - 3, cx + 9, sy, at(Ir, 3)); for (let y = sy - 46; y < sy - 3; y++) { T.px(cx - 1, y, at(Ir, 2.4)); T.px(cx, y, at(Ir, 4.6)); } T.rect(cx - 1, sy - 40, 12, 2, at(Ir, 4)); vessel(T, cx + 10, sy - 38, Pf.round(8), { R: Gn, b: 2.6, LR: GA, lb: 2.2, fill: 7 }); tube(T, [[cx + 15, sy - 36], [cx + 24, sy - 42], [cx + 32, sy - 34], [cx + 36, sy - 22]], 3, Gn, 2.8); vessel(T, cx + 36, sy - 18, Pf.cone(5, 14, 1, 2), { R: GB, b: 3, LR: Gn, lb: 3, fill: 5 }); T.rect(cx + 8, sy - 10, 6, 6, at(Cu, 3)); flame(T, cx + 11, sy - 10, 5, 1); }; stand(206, by); stand(300, by);
  // test-tube racks, a mortar, a stool beside each bench
  const rack = (x, sy) => { fillRect(T, x, sy - 3, x + 36, sy, at(Wd, 3)); for (let q = 0; q < 6; q++) vessel(T, x + 4 + q * 5, sy - 20, Pf.cyl(1, 17), { R: GB, b: 3.2, LR: LIQ[q % 6][0], lb: LIQ[q % 6][1], fill: 8 + (q % 3) * 2 }); T.rect(x, sy - 12, 36, 2, at(Wd, 4)); }; rack(368, by); rack(430, by); bulge(T, 192 + 0, by - 7, 0, 0, Cu, 3); bulge(T, 148, by - 7, 9, 7, Cu, 3); T.rect(138, by - 14, 21, 3, at(Cu, 4.4)); T.rect(150, by - 25, 3, 12, at(Wd, 3.8));
  for (const x of [162, 340, 508]) { for (const lx of [x - 8, x + 6]) K.post(T, lx, FL - 22, FL, 3, Wd, 2.4); fillRect(T, x - 11, FL - 25, x + 11, FL - 21, (X, Y) => at(Wd, Y === FL - 25 ? 4.6 : 2.8)); }
  for (const x of [80, 260, 440]) { lampGlass(T, x, 0, 34, { R: GA }); pool(T, x, 100, 60, 70, 2); }
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 23 observation windows: iron-framed windows with thick green glass in a brick wall, a vat room beyond lit green
export function observationWindows() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 2.0, { seed: 111 }); T.map(0, 0, W, 24, (c) => lit(c, -1));
  const wins = [[12, 108], [144, 108], [276, 108], [404, 96]];
  wins.forEach(([x0, w], k) => { const y0 = 52, y1 = 176;
    // the room beyond: a green-lit brick wall, then what is in it
    sootBrick(T, x0, y0, x0 + w, y1, 1.8, { R: Gn, seed: 5 + k, bw: 16, bh: 8 }); T.map(x0, y0, x0 + w, y1, (c, x, y) => lit(c, y < y0 + 30 ? -1 : 0));
    const inner = (cx) => cx; fillRect(T, x0, y1 - 14, x0 + w, y1, (x, y) => at(Gn, y === y1 - 14 ? 2.4 : 1.2));
    if (k === 0) { cyl(T, x0 + 14, y0 + 18, 60, 100, Cu, 2.2, { hoops: [10, 40, 74], HR: Cu, hb: 2.6 }); vessel(T, x0 + 80, y0 + 40, Pf.cyl(3, 56), { R: GB, b: 3, LR: Gn, lb: 3.8, fill: 36 }); }
    else if (k === 1) { vpipe(T, x0 + 24, y0, y1 - 14, 10, Cu, 2.4); vpipe(T, x0 + 50, y0, y1 - 14, 7, Cu, 2.4); hpipe(T, x0 + 24, x0 + w, y0 + 34, 8, Cu, 2.4); vpipe(T, x0 + 84, y0 + 34, y1 - 14, 6, Cu, 2.2); gauge(T, x0 + 66, y0 + 70, 9, -1.3); valve(T, x0 + 24, y0 + 78); }
    else if (k === 2) { tub(T, x0 + 8, y0 + 40, 46, 82, [8, 40, 68], { seed: 2 }); tub(T, x0 + 62, y0 + 62, 38, 60, [8, 32, 50], { seed: 3 }); for (let y = y0 + 6; y < y0 + 40; y++) { T.px(x0 + 30, y, at(Ir, 2.4)); } for (let y = y0 + 36; y < y1 - 14; y += 10) { T.rect(x0 + 100, y, 8, 2, at(Ir, 2.6)); } T.rect(x0 + 100, y0 + 6, 2, 100, at(Ir, 2)); T.rect(x0 + 106, y0 + 6, 2, 100, at(Ir, 3)); }
    else { chainV(T, x0 + 50, y0, y0 + 40, Ir, 2.4); T.rect(x0 + 46, y0 + 40, 9, 3, at(Ir, 2.6)); for (let j = 0; j < 12; j++) T.px(x0 + 46 + (j >> 2), y0 + 43 + j, at(Ir, 2.2)); bulge(T, x0 + 50, y1 - 40, 30, 22, Cu, 2.2); T.rect(x0 + 22, y1 - 60, 56, 4, at(Cu, 3)); }
    // the green light itself: a glow patch low in the room
    T.map(x0, y0, x0 + w, y1, (c, x, y) => { const d = Math.hypot((x - (x0 + w * 0.5)) / (w * 0.55), (y - (y1 - 30)) / 55); return d < 0.5 ? lit(c, 2) : d < 1 ? lit(c, 1) : c; });
    // glass: a diagonal sheen band, hard-edged, one tone up; a mullion cross of iron
    T.map(x0, y0, x0 + w, y1, (c, x, y) => { const q = (x - x0) + (y - y0) * 0.9; return (q > 36 && q < 50) || (q > 62 && q < 66) ? lit(c, 1) : c; });
    // frame: iron, rivets, a sill slab; mullions
    for (let y = y0 - 5; y < y1 + 5; y++) for (let x = x0 - 5; x < x0 + w + 5; x++) { if (x >= x0 && x < x0 + w && y >= y0 && y < y1) continue; T.px(x, y, at(Ir, 3 + (y === y0 - 5 || x === x0 + w + 4 ? 1.6 : 0) - (y === y1 + 4 || x === x0 - 5 ? 1.2 : 0))); }
    const mx = x0 + (w >> 1), my = y0 + 56; fillRect(T, mx - 1, y0, mx + 2, y1, (x, y) => at(Ir, x === mx + 1 ? 4.4 : 2.6)); fillRect(T, x0, my, x0 + w, my + 3, (x, y) => at(Ir, y === my ? 4.6 : 2.4));
    rivets(T, x0 - 3, x0 + w + 3, y0 - 2, 10, Ir, 4.4); rivets(T, x0 - 3, x0 + w + 3, y1 + 2, 10, Ir, 4.4); slab(T, x0 - 9, x0 + w + 9, y1 + 5, 5, St, 3.2); pool(T, mx, y1 + 20, w * 0.5, 22, 1); });
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 24 gauge wall: riveted iron panels carrying dials, handwheels, levers, indicator lamps and a pipe manifold above a gutter
export function gaugeWall() { const H = 192, FL = 182, T = new Tx(H);
  plates(T, -20, 0, W - 20, FL, 64, 64, 2.2, { seed: 2 }); // iron-toned panels: recolour copper to iron
  T.map(0, 0, W, FL, (c) => { const L = [Cu, Vd]; for (const R of L) { const i = R.indexOf(c); if (i >= 0) return R === Cu ? at(Ir, 1.6 + i * 0.5) : at(Ea, 1.6); } return c; });
  for (let x = -20; x < W; x += 64) for (let y = 6; y < FL; y += 64) rivets(T, x + 6, x + 58, y, 12, Ir, 4);
  // a header pipe over the whole strip with six branch pipes down to a gutter at the foot
  hpipe(T, 0, W, 20, 10, Cu, 3); for (let x = 8; x < W; x += 64) collar(T, x, 20, 10, false, Cu, 3.2);
  for (let k = 0; k < 8; k++) { const x = 38 + k * 64; vpipe(T, x, 25, 152, 5, Cu, 3.2); collar(T, x, 60, 5, true, Cu, 3.2); collar(T, x, 120, 5, true, Cu, 3.2); }
  // dials of three sizes at two heights; handwheels (face-on: ring, four spokes, hub); levers in slotted quadrants; lamps
  const wheel = (cx, cy, r) => { T.ellipse(cx, cy, r, r, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(Cu, 3.4 + (u * 0.5 - v * 0.6 > 0.3 ? 1.6 : -1)) : null)); for (const [dx, dy] of [[1, 0], [0, 1]]) for (let i = -r + 2; i <= r - 2; i++) T.px(cx + dx * i, cy + dy * i, at(Cu, 3 + (i > 0 ? 0.6 : -0.4))); T.rect(cx - 1, cy - 1, 3, 3, at(Cu, 4.6)); };
  const rows = [48, 98]; rows.forEach((y, ri) => { for (let k = 0; k < 8; k++) { const cx = 70 + k * 64 - 38 + (ri ? 0 : 0), cxs = 8 + k * 64 + 12; const kind = Math.floor(hv(k, ri, 6) * 4);
    if (kind === 0) gauge(T, cxs + 10, y + 12, 12, -2.2 + hv(k, ri, 7) * 2.6); else if (kind === 1) { gauge(T, cxs + 4, y + 8, 7, -1.6); gauge(T, cxs + 22, y + 8, 7, -0.6); gauge(T, cxs + 13, y + 24, 7, -2); } else if (kind === 2) { wheel(T, cxs + 12, y + 14, 11); } else { // lever in a slotted quadrant
      T.rect(cxs, y + 4, 24, 22, at(Ir, 1.4)); T.rect(cxs + 11, y + 6, 2, 16, at(Dp, 0)); const ly = y + 8 + Math.round(hv(k, ri, 8) * 10); T.rect(cxs + 9, ly, 6, 3, at(Ir, 4.6)); for (let j = 0; j < 10; j++) T.px(cxs + 12, ly + 3 + j, at(Ir, 3.4)); T.rect(cxs + 9, ly + 12, 6, 6, at(Cu, 4)); }
    // a brass nameplate with a glyph under each, and an indicator lamp
    T.rect(cxs + 2, y + 32, 20, 7, at(Cu, 2.6)); T.rect(cxs + 2, y + 32, 20, 1, at(Cu, 4.8)); glyph(T, cxs + 5, y + 33, k * 3 + ri, at(Dp, 0.8)); glyph(T, cxs + 12, y + 33, k * 3 + ri + 9, at(Dp, 0.8)); const lc = [Gn, GA, GR][Math.floor(hv(k, ri, 9) * 3)]; T.ellipse(cxs + 20, y + 4, 3, 3, (x, yy, u, v) => at(lc, 3 + (u * 0.5 - v * 0.6 > 0.2 ? 1 : -1))); } });
  // the gutter along the foot: a trough with a lip and a drain
  fillRect(T, 0, 154, W, 164, (x, y) => at(Ir, y === 154 ? 4.6 : y === 163 ? 0.8 : y < 158 ? 2.8 : 1.6)); for (let x = 30; x < W; x += 64) T.rect(x, 158, 10, 4, at(Dp, 0.2));
  skirt(T, FL, 10, { b: 2, R: Ir }); return T; }

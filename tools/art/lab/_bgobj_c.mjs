// The Alchemist's Laboratory bgobj, part c: 17 giant_mortar .. 24 carboy_stack (roster: see _bgobj_a.mjs).
import { mk, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Lf, Wx, St, Lt, Bn, Gd, sootBrick, rivets, vpipe, hpipe, collar, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, gl, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, K, hv, ironPost, braceL, gear, wicker, chainV, rockPoly } from './_bgobj_kit.mjs';
const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };
const timber = (T, x0, y0, w, h, b = 3) => { fillRect(T, x0, y0, x0 + w, y0 + h, (x, y) => at(Wd, b + (y === y0 ? 1.4 : y === y0 + h - 1 ? -1.4 : 0) + (x === x0 ? -0.8 : x === x0 + w - 1 ? 0.8 : 0))); };

// 17 -----------------------------------------------------------------------------------------------------------------------------------
export function giantMortar() { return mk(230, (T, cx) => { const FL = 226, mx = cx + 10, rimY = FL - 82;
  // three stone blocks as a footing, the bronze bowl on a turned foot, two lugs, a thick rim
  for (const [x0, w, y0] of [[mx - 84, 168, FL - 24], [mx - 66, 132, FL - 44]]) fillRect(T, x0, y0, x0 + w, y0 + (y0 === FL - 24 ? 24 : 20), (x, y) => at(St, y === y0 ? 4.6 : 2.4 + (x < x0 + 3 ? -0.6 : x > x0 + w - 4 ? 0.8 : 0) + ((y - y0) % 11 === 10 ? -1 : 0) + (((x - x0) % 56) === 0 ? -0.8 : 0)));
  cyl(T, mx - 22, FL - 54, 44, 10, Cu, 3, { hoops: [] }); T.rect(mx - 24, FL - 56, 49, 3, at(Cu, 4.6));
  T.ellipse(mx, rimY, 66, 60, (x, y, u, v) => (y < rimY ? null : at(Cu, 3 + (u * 0.55 - v * 0.65 > 0.5 ? 1.8 : u * 0.55 - v * 0.65 > 0.2 ? 0.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.6 : -0.4) + (v > 0.85 ? -0.6 : 0))));
  fillRect(T, mx - 70, rimY - 8, mx + 71, rimY + 6, (x, y) => at(Cu, y === rimY - 8 ? 5.6 : y === rimY - 7 ? 4.4 : y === rimY + 5 ? 1.2 : 3.4 + (x > mx + 50 ? 0.8 : x < mx - 56 ? -0.8 : 0))); rivets(T, mx - 64, mx + 66, rimY - 2, 12, Cu, 4.6);
  for (const s of [-1, 1]) { const lx = mx + s * 74; T.rect(lx - (s < 0 ? 12 : 0), rimY + 8, 12, 12, at(Cu, 3 + (s > 0 ? 1 : -0.6))); T.ellipse(lx + s * 6, rimY + 14, 9, 9, (x, y, u, v) => (Math.hypot(u, v) > 0.55 ? at(Cu, 3.4 + (u * 0.5 - v * 0.6 > 0.2 ? 1.6 : -1)) : null)); }
  for (const [x, y, h] of [[mx - 30, rimY + 22, 36], [mx + 10, rimY + 30, 30], [mx + 42, rimY + 18, 26]]) verd(T, x, y, h, 3);
  // a pile of pale powder spilled at the foot
  for (let j = 0; j < 10; j++) { const hw = 30 - j * 2.6; for (let i = -hw; i <= hw; i++) T.px(mx + 70 + i, FL - 1 - 24 + 24 - j - 0, at(Wx, 0.8 + (i > hw * 0.3 ? 1 : -0.3) + (j > 7 ? 0.5 : 0))); }
  // the pestle: a long shaft of ash wood with an iron-shod head, hung by a rope from a springy pole bent over from a post to the right of the footing
  const px = mx - 6, ptop = FL - 190; for (let y = ptop + 8; y < rimY + 14; y++) for (let i = 0; i < 11; i++) T.px(px + i, y, at(Wd, 3.2 + (i === 0 ? -1.4 : i > 7 ? 1.6 : i > 4 ? 0.6 : 0))); T.rect(px - 1, rimY - 24, 13, 5, at(Ir, 3.4)); T.rect(px - 1, rimY - 24, 13, 1, at(Ir, 5)); T.rect(px - 1, ptop + 4, 13, 5, at(Ir, 3.4));
  chainV(T, px + 5, FL - 234, ptop + 4, Ir, 3.4); T.rect(px + 1, FL - 240, 9, 5, at(Ir, 3.6)); T.rect(px + 1, FL - 240, 9, 1, at(Ir, 5));
  const sx = cx - 120, sh = FL - 240; K.post(T, sx, FL - 214, FL - 24, 12, Wd, 3); timber(T, sx - 18, FL - 24, 48, 24, 2.6);
  for (let i = 0; i <= 90; i++) { const t = i / 90, x = sx + 6 + t * (px + 5 - sx - 6), y = FL - 214 - Math.round(24 * t) - Math.round(9 * Math.sin(t * Math.PI)), th = Math.round(9 - 4 * t); for (let q = 0; q < th; q++) T.px(Math.round(x), y + q, at(Wd, 3.4 + (q === 0 ? 1.4 : q === th - 1 ? -1.2 : 0))); }
  T.rect(sx - 3, FL - 218, 18, 4, at(Ir, 3.4)); braceL(T, sx + 10, FL - 150, sx + 40, FL - 24, 4, Wd, 2.8); }); }

// 18 -----------------------------------------------------------------------------------------------------------------------------------
export function sigilBrazier() { return mk(230, (T, cx) => { const FL = 226, rcy = FL - 120, R = 92;
  // the bronze ring standing in a slotted stone foot: a thick band with eight studs carrying glyphs, a thinner inner ring
  T.ellipse(cx, rcy, R, R, (x, y, u, v) => { const d = Math.hypot(u, v); if (d < 0.84) return null; return at(Cu, 3.2 + (u * 0.55 - v * 0.65 > 0.45 ? 1.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.4 : 0) + (d > 0.97 ? -0.4 : 0)); });
  T.ellipse(cx, rcy, R - 16, R - 16, (x, y, u, v) => { const d = Math.hypot(u, v); if (d < 0.94) return null; return at(Cu, 2.4 + (u * 0.55 - v * 0.65 > 0.45 ? 1.4 : -0.6)); });
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.39, x = Math.round(cx + Math.cos(a) * (R - 8)), y = Math.round(rcy + Math.sin(a) * (R - 8)); T.ellipse(x, y, 7, 7, (X, Y, u, v) => at(Cu, 4 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -1))); glyph(T, x - 2, y - 2, k * 5 + 2, at(Cu, 0.6)); }
  for (const dx of [-30, 30]) { fillRect(T, cx + dx - 14, FL - 36, cx + dx + 14, FL, (x, y) => at(St, y === FL - 36 ? 4.6 : 2.4 + (x < cx + dx - 11 ? -0.6 : x > cx + dx + 10 ? 0.8 : 0))); } for (const dx of [-30, 30]) T.rect(cx + dx - 4, FL - 42, 9, 8, at(Cu, 3));
  // the iron tripod brazier before the ring: a bowl, a bed of coals with three flames, three legs braced by a hoop
  const bx = cx + 0, by = FL - 64; for (const [lx0, lx1] of [[-34, -50], [34, 50], [-2, 2]]) braceL(T, bx + lx0, by + 4, bx + lx1, FL - 2, 4, Ir, lx0 < 0 ? 2.6 : lx0 > 10 ? 3.8 : 3.2); for (let x = bx - 44; x <= bx + 44; x++) { T.px(x, FL - 28, at(Ir, 4)); T.px(x, FL - 27, at(Ir, 2)); }
  T.ellipse(bx, by - 6, 46, 30, (x, y, u, v) => (y < by - 6 ? null : at(Ir, 3 + (u * 0.55 - v * 0.65 > 0.4 ? 1.6 : u * 0.55 - v * 0.65 < -0.4 ? -1.4 : 0))));
  fillRect(T, bx - 50, by - 12, bx + 51, by - 5, (x, y) => at(Ir, y === by - 12 ? 5 : y === by - 6 ? 1 : 3.2 + (x > bx + 34 ? 0.8 : 0))); for (let x = bx - 44; x < bx + 44; x += 3) { const h = 5 + Math.round(hv(x, 2, 3) * 5); fillRect(T, x, by - 12 - h, x + 3, by - 12, (X, Y) => at(Fl, 0.4 + (by - 12 - Y) * 0.18 + (hv(x, 5, 5) > 0.7 ? 0.8 : 0))); }
  for (const [dx, h] of [[-24, 34], [4, 46], [28, 30]]) flame(T, bx + dx, by - 22, h, 4); pool(T, bx, by - 30, 90, 70, 3, { under: true }); }); }

// 19 -----------------------------------------------------------------------------------------------------------------------------------
export function astrolabeTripod() { return mk(250, (T, cx) => { const FL = 246, r = 62, cy = FL - 176;
  // brass tripod: two splayed legs and one upright, a collar, a cradle ring that holds the instrument by its throne
  for (const [x1, w] of [[-52, 7], [52, 7]]) braceL(T, cx + (x1 < 0 ? -3 : 3), FL - 96, cx + x1, FL - 4, w, Cu, x1 < 0 ? 2.6 : 3.6); K.post(T, cx - 4, FL - 100, FL - 2, 8, Cu, 3.2); for (const x of [cx - 58, cx - 4, cx + 48]) { T.rect(x, FL - 5, 14, 5, at(Cu, 3.2)); T.rect(x, FL - 5, 14, 1, at(Cu, 5)); }
  T.rect(cx - 14, FL - 112, 28, 16, at(Cu, 3.4)); T.rect(cx - 14, FL - 112, 28, 2, at(Cu, 5.4)); T.rect(cx + 8, FL - 112, 6, 16, at(Cu, 4.4)); bulge(T, cx, FL - 118, 8, 6, Cu, 4); for (let y = FL - 130; y < FL - 112; y++) for (let i = 0; i < 6; i++) T.px(cx - 3 + i, y, at(Cu, 2.6 + (i > 3 ? 1.6 : 0)));
  // the astrolabe: a heavy rim with degree ticks, the mater plate with horizon, tropics and almucantar arcs, a rete of curled pointers, an alidade across it
  T.ellipse(cx, cy, r, r, (x, y, u, v) => at(Cu, 3 + (u * 0.55 - v * 0.65 > 0.5 ? 1.8 : u * 0.55 - v * 0.65 > 0.2 ? 0.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.2 : -0.2)));
  T.ellipse(cx, cy, r - 9, r - 9, (x, y, u, v) => at(Cu, 1.6 + (u * 0.5 - v * 0.6 > 0.3 ? 0.6 : 0)));
  for (let a = 0; a < 360; a += 5) { const t = a * Math.PI / 180, major = a % 30 === 0, r0 = r - (major ? 8 : 4), x0 = Math.round(cx + Math.cos(t) * r0), y0 = Math.round(cy + Math.sin(t) * r0), x1 = Math.round(cx + Math.cos(t) * (r - 2)), y1 = Math.round(cy + Math.sin(t) * (r - 2)); T.line(x0, y0, x1, y1, at(Cu, major ? 0.6 : 1.4)); }
  const circ = (ccx, ccy, rr, b) => { for (let a = 0; a < 6.3; a += 1 / Math.max(8, rr)) { const x = Math.round(ccx + Math.cos(a) * rr), y = Math.round(ccy + Math.sin(a) * rr); if (Math.hypot(x - cx, y - cy) < r - 10) T.px(x, y, at(Cu, b)); } };
  circ(cx, cy, r - 14, 3.4); circ(cx, cy, r - 26, 3); circ(cx, cy, 14, 3.4); for (const [dx, dy, rr] of [[0, 14, 30], [0, 22, 24], [0, 6, 34], [0, -4, 40]]) circ(cx + dx, cy + dy, rr, 2.6); T.line(cx - r + 10, cy, cx + r - 10, cy, at(Cu, 3.4)); T.line(cx, cy - r + 10, cx, cy + r - 10, at(Cu, 3.4));
  // rete: curled tracery pointing to stars
  for (const [a, rr] of [[0.6, 36], [1.7, 30], [2.6, 40], [3.5, 34], [4.4, 38], [5.4, 32]]) { const x = Math.round(cx + Math.cos(a) * rr), y = Math.round(cy + Math.sin(a) * rr); T.line(cx, cy, x, y, at(Cu, 4.8)); T.rect(x - 1, y - 1, 3, 3, at(Cu, 5.8)); circ(Math.round(cx + Math.cos(a) * rr * 0.5), Math.round(cy + Math.sin(a) * rr * 0.5), 7, 4.8); }
  // the alidade: a bar through the centre with a vane at each end
  const ad = -0.55; for (let w = -1; w <= 1; w++) T.line(Math.round(cx - Math.cos(ad) * (r - 8)), Math.round(cy - Math.sin(ad) * (r - 8)) + w, Math.round(cx + Math.cos(ad) * (r - 8)), Math.round(cy + Math.sin(ad) * (r - 8)) + w, at(Cu, 3.4 + (w < 0 ? 1.8 : w > 0 ? -1 : 0)));
  for (const s of [-1, 1]) { const x = Math.round(cx + Math.cos(ad) * (r - 8) * s), y = Math.round(cy + Math.sin(ad) * (r - 8) * s); T.rect(x - 2, y - 4, 5, 8, at(Cu, 4.2)); T.px(x, y - 1, at(Dp, 0)); } bulge(T, cx, cy, 5, 5, Cu, 4.2);
  // the throne and ring: a shackle at the top, hung from a hook of the cradle
  T.rect(cx - 6, cy - r - 12, 13, 14, at(Cu, 3.4)); T.rect(cx - 6, cy - r - 12, 13, 2, at(Cu, 5.2)); T.ellipse(cx, cy - r - 20, 7, 7, (x, y, u, v) => (Math.hypot(u, v) > 0.5 ? at(Cu, 3.4 + (u * 0.5 - v * 0.6 > 0.2 ? 1.6 : -1)) : null)); for (let y = cy + r; y < FL - 130; y++) { T.px(cx - 2, y, at(Cu, 2.6)); T.px(cx - 1, y, at(Cu, 3.6)); T.px(cx, y, at(Cu, 4.6)); T.px(cx + 1, y, at(Cu, 2.8)); } }); }

// 20 -----------------------------------------------------------------------------------------------------------------------------------
export function greatScale() { return mk(264, (T, cx) => { const FL = 260, top = FL - 236;
  // stone base, an iron post with a boss, a dial arc with ticks on the post and the pointer hanging from the beam's pivot
  fillRect(T, cx - 40, FL - 22, cx + 40, FL, (x, y) => at(St, y === FL - 22 ? 4.6 : 2.4 + (x < cx - 37 ? -0.6 : x > cx + 36 ? 0.8 : 0))); fillRect(T, cx - 28, FL - 34, cx + 28, FL - 22, (x, y) => at(St, y === FL - 34 ? 4.6 : 2.8));
  for (let y = top + 8; y < FL - 34; y++) for (let i = 0; i < 12; i++) T.px(cx - 6 + i, y, at(Ir, 3 + (i === 0 ? -1.2 : i > 8 ? 1.6 : i > 5 ? 0.6 : 0)));
  T.rect(cx - 10, top + 4, 21, 8, at(Ir, 3.4)); T.rect(cx - 10, top + 4, 21, 1, at(Ir, 5)); bulge(T, cx, top + 8, 7, 7, Cu, 4);
  // the dial: a half-ring of brass below the pivot with ticks
  for (let a = 0.2; a < Math.PI - 0.2; a += 0.04) { const x = Math.round(cx + Math.cos(a) * 34), y = Math.round(top + 36 + Math.sin(a) * 26); T.px(x, y, at(Cu, 4)); T.px(x, y + 1, at(Cu, 2)); } for (let a = 0.2; a <= Math.PI - 0.2; a += 0.2) T.line(Math.round(cx + Math.cos(a) * 28), Math.round(top + 36 + Math.sin(a) * 22), Math.round(cx + Math.cos(a) * 34), Math.round(top + 36 + Math.sin(a) * 26), at(Cu, 5));
  const tilt = 14; for (let y = top + 10; y < top + 56; y++) { T.px(cx + Math.round((y - top - 10) * -0.13), y, at(Ir, 4.4)); T.px(cx + 1 + Math.round((y - top - 10) * -0.13), y, at(Ir, 2.4)); }
  // the beam: tilted, heavier on the left; end knobs; three chains each side meeting at a ring over the pan
  for (let i = -96; i <= 96; i++) { const y = top + 6 + Math.round(-i / 96 * tilt * -1); for (let q = 0; q < 6; q++) T.px(cx + i, y + q, at(Ir, 3 + (q === 0 ? 1.8 : q === 5 ? -1.4 : q > 3 ? -0.6 : 0.2))); }
  const pans = [[cx - 96, top + 6 - tilt * -1 + 3 + 0], [cx + 96, top + 6 - tilt + 3]]; const ly = (xx) => top + 6 + Math.round(-(xx - cx) / 96 * tilt * -1);
  const yl = ly(cx - 96) + 3, yr = ly(cx + 96) + 3; for (const [px, py] of [[cx - 96, yl], [cx + 96, yr]]) { bulge(T, px, py, 5, 5, Ir, 4.2); const ry = py + 70; for (const dx of [-30, 0, 30]) T.line(px, py + 4, px + dx, ry, at(Ir, dx === 0 ? 3.6 : 2.8)); T.ellipse(px, ry + 2, 4, 4, (x, y, u, v) => at(Ir, 4)); }
  const rl = yl + 70, rr = yr + 70;
  const pan = (px, py) => { T.ellipse(px, py, 40, 14, (x, y, u, v) => (y < py ? null : at(Cu, 3.2 + (u * 0.55 - v * 0.65 > 0.4 ? 1.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.4 : 0)))); fillRect(T, px - 40, py - 2, px + 41, py + 2, (x, y) => at(Cu, y === py - 2 ? 5.4 : y === py + 1 ? 1.6 : 3.8 + (x > px + 24 ? 0.8 : 0))); };
  pan(cx - 96, rl + 6); pan(cx + 96, rr + 6);
  // sulphur: ochre lumps heaped on the left pan; iron weights, a stack of five discs with knobs, on the right
  for (const [dx, w, h, dy] of [[-26, 24, 16, 0], [-6, 28, 22, 0], [14, 24, 14, 0], [-16, 20, 14, -14], [2, 20, 16, -18], [-34, 14, 10, 0], [26, 14, 10, 0]]) { const x = cx - 96 + dx, y = rl + 4 + dy; T.poly([[x, y], [x + 2, y - h * 0.6], [x + w * 0.4, y - h], [x + w * 0.8, y - h * 0.7], [x + w, y]], (X, Y) => at(Gd, 0.7 + ((X - x) / w > 0.55 ? 1 : -0.2) + (Y < y - h * 0.6 ? 0.5 : 0))); }
  for (let k = 0; k < 4; k++) { const w = 50 - k * 6, y = rr + 4 - (k + 1) * 11; fillRect(T, cx + 96 - w / 2, y, cx + 96 + w / 2, y + 11, (x, yy) => at(Ir, yy === y ? 5 : yy === y + 10 ? 1 : 3 + (x > cx + 96 + w * 0.2 ? 0.8 : x < cx + 96 - w * 0.4 ? -0.8 : 0))); T.rect(cx + 96 - w / 2, y + 5, w, 1, at(Ir, 1.4)); } T.rect(cx + 96 - 5, rr + 4 - 4 * 11 - 8, 11, 8, at(Ir, 3.8)); T.rect(cx + 96 - 5, rr + 4 - 4 * 11 - 8, 11, 1, at(Ir, 5)); }); }

// 21 -----------------------------------------------------------------------------------------------------------------------------------
export function steamBoiler() { return mk(236, (T, cx) => { const FL = 232, x0 = cx - 140, x1 = cx + 124, th = 84, cy = FL - 112;
  // two brick cradles carrying the shell; a firebox with a glowing door at the left under it; a stack at the right end
  for (const dx of [x0 + 36, x1 - 66]) { sootBrick(T, dx, cy + 30, dx + 36, FL, 3.2, { R: Hl, seed: dx & 7 }); slab(T, dx - 2, dx + 38, cy + 28, 4, Ea, 4.4); }
  sootBrick(T, x0 + 78, FL - 60, x0 + 138, FL, 3.3, { R: Hl, seed: 3 }); fillRect(T, x0 - 4, FL - 82, x0 + 78, FL, 0); 
  hpipe(T, x0, x1, cy, th, Cu, 2.7); for (let k = 0; k < 5; k++) { const bx = x0 + 22 + k * 54; for (let y = cy - th / 2; y < cy + th / 2; y++) { T.px(bx, y, at(Cu, 1.6)); T.px(bx + 1, y, at(Cu, 4.4)); } for (let y = cy - th / 2 + 4; y < cy + th / 2 - 3; y += 8) { T.px(bx - 2, y, at(Cu, 4.6)); T.px(bx + 3, y, at(Cu, 1.6)); T.px(bx - 3, y, at(Cu, 3)); } }
  for (let y = cy - th / 2; y < cy + th / 2; y++) { T.px(x0, y, at(Cu, 1.4)); T.px(x0 + 1, y, at(Cu, 2.4)); T.px(x1 - 1, y, at(Cu, 4.6)); T.px(x1 - 2, y, at(Cu, 3.4)); }
  for (let x = x0 + 3; x < x1 - 3; x++) { T.px(x, cy - th / 2, at(Cu, 5.2)); } // the lit crown line
  // verdigris at the seams
  for (const [x, y, h] of [[x0 + 24, cy + 6, 26], [x0 + 78, cy + 2, 30], [x0 + 132, cy + 10, 22], [x0 + 186, cy - 4, 34]]) verd(T, x, y, h, 3);
  // the firebox door (iron, a glowing slit) under the left end
  fillRect(T, x0 + 6, FL - 56, x0 + 72, FL, (x, y) => at(Hl, 3.2 + (y === FL - 56 ? 1.4 : 0))); sootBrick(T, x0 + 6, FL - 56, x0 + 72, FL, 3.3, { R: Hl, seed: 9 }); slab(T, x0 + 2, x0 + 76, FL - 59, 4, Ea, 4.6);
  fireMouth(T, x0 + 24, FL - 42, 30, 32, { heat: 2.3 }); for (let x = x0 + 22; x < x0 + 56; x++) { T.px(x, FL - 44, at(Ir, 4.6)); T.px(x, FL - 43, at(Ir, 2.4)); } for (let y = FL - 43; y < FL - 10; y++) { T.px(x0 + 22, y, at(Ir, 2.4)); T.px(x0 + 55, y, at(Ir, 4)); } pool(T, x0 + 40, FL - 30, 70, 50, 3);
  // the dome on top with a spring safety valve, a whistle and a steam pipe; the stack at the right
  dome(T, cx - 20, cy - th / 2, 32, 26, Cu, 3.2); T.rect(cx - 28, cy - th / 2 - 30, 17, 5, at(Cu, 4.2)); for (let y = cy - th / 2 - 56; y < cy - th / 2 - 30; y++) { T.px(cx - 24, y, at(Cu, 2.6)); T.px(cx - 23, y, at(Cu, 3.6)); T.px(cx - 22, y, at(Cu, 4.8)); T.px(cx - 21, y, at(Cu, 3)); } T.rect(cx - 28, cy - th / 2 - 58, 12, 4, at(Cu, 4.6));
  for (let i = 0; i < 38; i++) { T.px(cx - 22 + i, cy - th / 2 - 52 + Math.round(i * 0.05), at(Ir, 4.4)); T.px(cx - 22 + i, cy - th / 2 - 51, at(Ir, 2.4)); } bulge(T, cx + 18, cy - th / 2 - 48, 6, 6, Ir, 3.6); T.rect(cx + 24, cy - th / 2 - 50, 9, 3, at(Ir, 3.4));
  vpipe(T, cx + 52, cy - th / 2 - 36, cy - th / 2 + 2, 9, Cu, 3.2); T.rect(cx + 46, cy - th / 2 - 42, 22, 6, at(Cu, 4.2)); T.rect(cx + 48, cy - th / 2 - 54, 18, 12, at(Cu, 3)); T.rect(cx + 48, cy - th / 2 - 54, 18, 1, at(Cu, 5)); gauge(T, cx + 100, cy - th / 2 - 16, 13, -1.0); vpipe(T, cx + 100, cy - th / 2 - 4, cy - th / 2 + 2, 5, Cu, 3.2);
  const sx = x1 - 22; cyl(T, sx - 14, FL - 216, 30, (cy - th / 2 + 4) - (FL - 216), Ir, 2.8, { hoops: [20, 50], HR: Ir, hb: 3.8 }); T.rect(sx - 18, cy - th / 2 - 4, 37, 5, at(Ir, 4)); fillRect(T, sx - 18, FL - 222, sx + 19, FL - 214, (x, y) => at(Ir, y === FL - 222 ? 5 : y === FL - 215 ? 1 : 3.6)); T.rect(sx - 16, FL - 232, 33, 10, at(Ir, 3)); T.rect(sx - 16, FL - 232, 33, 1, at(Ir, 5));
  // sight glass on the front of the shell near the left end: a brass-capped tube
  vessel(T, x0 + 40, cy - 28, Pf.cyl(3, 56), { R: GB, b: 3.2, LR: Ic, lb: 3, fill: 34 }); T.rect(x0 + 35, cy - 30, 11, 3, at(Cu, 4.6)); T.rect(x0 + 35, cy + 26, 11, 3, at(Cu, 3)); }); }

// 22 -----------------------------------------------------------------------------------------------------------------------------------
function herbBunch(T, cx, y0, len, wid, seed, kind) { const R = kind === 0 ? Gn : kind === 1 ? Gn : kind === 2 ? GVi : Wd, base = kind === 0 ? 2.8 : kind === 1 ? 2.1 : kind === 2 ? 1.9 : 2.8;
  for (let j = 0; j < 4; j++) T.px(cx, y0 + j, at(Wd, 3.4)); const tie = y0 + 11;
  for (let j = 0; j < len; j++) { const y = y0 + 4 + j; let hw = j < 7 ? 1 + Math.floor(j * 0.25) : Math.round(wid / 2 * Math.min(1, 0.35 + (j - 7) / (len * 0.55))); if (j > len * 0.78) hw = Math.round(hw * (1 - (j - len * 0.78) / (len * 0.22) * 0.8) + (hv(j, seed, 6) - 0.5) * 2);
    for (let i = -hw; i <= hw; i++) { const col = ((i + 20) % 4); let t = base + (col === 0 ? -0.8 : col === 2 ? 0.6 : 0) + (i > hw * 0.5 ? 0.5 : 0) + (j > len * 0.6 && col === 1 ? 0.6 : 0) - (j < 9 ? 0.6 : 0); T.px(cx + i, y, at(R, t)); } }
  T.rect(cx - 2, tie, 5, 2, at(Wd, 3.6)); T.px(cx + 2, tie, at(Wd, 5)); }
export function herbRack() { return mk(224, (T, cx) => { const FL = 220, hw = 100;
  // two A-leg posts, three poles that pass through them, corner braces, a ground rail
  for (const dx of [-hw, hw - 10]) { K.post(T, cx + dx, FL - 204, FL, 10, Wd, 3); timber(T, cx + dx - 14, FL - 8, 38, 8, 2.6); braceL(T, cx + dx + (dx < 0 ? 10 : -4), FL - 120, cx + dx + (dx < 0 ? 40 : -34), FL - 90, 4, Wd, 2.8); }
  const poles = [FL - 196, FL - 136, FL - 76]; for (const y of poles) { timber(T, cx - hw - 12, y, 2 * hw + 24, 7, 3.2); T.rect(cx - hw - 12, y, 2 * hw + 24, 1, at(Wd, 5)); }
  poles.forEach((y, ri) => { let x = cx - hw + 12 + (ri & 1) * 6; let k = 0; while (x < cx + hw - 18) { const len = [38, 30, 22][ri] + Math.floor(hv(k, ri, 3) * 8), w = 12 + Math.floor(hv(k, ri, 4) * 5); herbBunch(T, x, y + 7, len, w, k + ri * 9, Math.floor(hv(k, ri, 5) * 4)); x += w + 6 + Math.floor(hv(k, ri, 6) * 5); k++; } });
  // a wicker basket under the lowest bunches with cut herbs on top, and a coil of cord on a peg
  wicker(T, cx - 40, FL - 34, cx + 40, FL, 3.6); fillRect(T, cx - 44, FL - 38, cx + 44, FL - 33, (x, y) => at(Hl, y === FL - 38 ? 5.2 : 3.2)); for (let q = 0; q < 10; q++) T.rect(cx - 36 + q * 8, FL - 46 + (q % 3) * 2, 3, 10 - (q % 3) * 2, at(Gn, 2.4 + (q % 3) * 0.6)); T.rect(cx + 44, FL - 30, 6, 28, at(Wd, 2.6)); for (let q = 0; q < 4; q++) T.rect(cx + 50, FL - 30 + q * 5, 8, 2, at(Wd, 4)); }); }

// 23 -----------------------------------------------------------------------------------------------------------------------------------
export function bagPress() { return mk(250, (T, cx) => { const FL = 246;
  // the frame: a sill, two stout posts, a head beam carrying a great timber screw with a capstan bar through it
  timber(T, cx - 84, FL - 14, 168, 14, 2.6); for (const dx of [-70, 54]) { K.post(T, cx + dx, FL - 226, FL - 14, 16, Wd, 3); T.rect(cx + dx - 2, FL - 150, 20, 5, at(Ir, 3)); }
  timber(T, cx - 78, FL - 230, 156, 26, 3.2); T.rect(cx - 78, FL - 230, 156, 1, at(Wd, 5)); braceL(T, cx - 54, FL - 180, cx - 30, FL - 204, 7, Wd, 3); braceL(T, cx + 54, FL - 180, cx + 30, FL - 204, 7, Wd, 3.2);
  const sx = cx - 11, sy0 = FL - 262, sy1 = FL - 98; for (let y = sy0; y < sy1; y++) for (let i = 0; i < 22; i++) { const u = i / 21, th = ((y + Math.round(i * 0.6)) % 10) < 4; T.px(sx + i, y, at(Wd, 3.2 + (u < 0.2 ? -1.2 : u > 0.7 ? 1.2 : 0) + (th ? 0.7 : -0.5))); }
  // the capstan bar through the screw's head, with a rope-wrapped grip at each end, and a boss under the beam
  fillRect(T, cx - 110, sy0 + 8, cx + 110, sy0 + 17, (x, y) => at(Wd, y === sy0 + 8 ? 5 : y === sy0 + 16 ? 1.4 : 3.4)); for (const ex of [cx - 112, cx + 104]) { T.rect(ex, sy0 + 4, 8, 18, at(Wd, 3.8)); T.rect(ex, sy0 + 4, 8, 1, at(Wd, 5)); } T.rect(cx - 14, sy0 + 5, 29, 4, at(Ir, 3.4)); T.rect(cx - 14, sy0 + 5, 29, 1, at(Ir, 5)); T.rect(cx - 14, sy0 + 17, 29, 4, at(Ir, 3)); 
  // the platen under the screw, and the cage: a staved cylinder with iron hoops, slits between the staves, on a grooved slab
  timber(T, cx - 40, sy1, 80, 16, 3.4); const cy0 = FL - 100, cw = 76; fillRect(T, cx - cw / 2, cy0, cx + cw / 2, FL - 28, (x, y) => { const i = x - (cx - cw / 2), u = i / cw, st = i % 10; return at(Wd, st === 0 || st === 9 ? 0.6 : 2.4 + (u < 0.15 ? -0.8 : u > 0.65 ? 1.2 : 0) + (st === 1 ? 0.8 : 0)); });
  for (const hy of [cy0 + 4, cy0 + 28, cy0 + 56]) { fillRect(T, cx - cw / 2 - 3, hy, cx + cw / 2 + 3, hy + 4, (x, y) => at(Ir, y === hy ? 5 : y === hy + 3 ? 1 : 3)); rivets(T, cx - cw / 2, cx + cw / 2 + 2, hy + 2, 10, Ir, 4.6); }
  for (let q = 0; q < 6; q++) T.rect(cx - cw / 2 + 9 + q * 12, cy0 + 10, 2, 14, at(Gd, 2.2 - (q > 3 ? 0.4 : 0.8))); // oil seeping through the slits
  fillRect(T, cx - 56, FL - 28, cx + 70, FL - 14, (x, y) => at(St, y === FL - 28 ? 4.6 : 2.4 + (x > cx + 64 ? 0.7 : 0))); T.rect(cx + 40, FL - 26, 30, 4, at(Dp, 0.6)); T.rect(cx + 64, FL - 25, 12, 3, at(St, 3)); for (let j = 0; j < 14; j++) T.px(cx + 76, FL - 22 + j, at(Gd, 2.4));
  // a jar under the spout and two sacks leaning at the left
  vessel(T, cx + 76, FL - 36, Pf.jar(11, 28, 6, 2), { R: Gn, b: 2.6, LR: Gd, lb: 2.2, fill: 12 }); T.rect(cx + 70, FL - 38, 13, 2, at(Wd, 3.4));
  for (const [dx, w, h] of [[-110, 38, 50], [-86, 34, 42]]) { for (let j = 0; j < h; j++) { const hh = Math.round(w / 2 * (0.85 + 0.15 * Math.sin(j / h * Math.PI)) * (j < 5 ? 0.5 + j * 0.1 : 1)); for (let i = -hh; i <= hh; i++) T.px(cx + dx + i, FL - h + j, at(Hl, 3.4 + (i > hh * 0.3 ? 0.9 : i < -hh * 0.4 ? -0.9 : 0) + (j % 12 === 11 ? -0.6 : 0))); } T.rect(cx + dx - 6, FL - h + 4, 13, 3, at(Wd, 3)); } }); }

// 24 -----------------------------------------------------------------------------------------------------------------------------------
export function carboyStack() { return mk(250, (T, cx) => { const FL = 246, rw = 168, rx = cx - rw / 2;
  // an iron stack: two stout posts, three shelves of plate with a lip, head rail
  for (const dx of [0, rw - 8]) { ironPost(T, rx + dx, FL - 232, FL, 8, 3); T.rect(rx + dx - 4, FL - 4, 16, 4, at(Ir, 3)); T.rect(rx + dx - 4, FL - 4, 16, 1, at(Ir, 4.8)); }
  fillRect(T, rx - 6, FL - 236, rx + rw + 4, FL - 226, (x, y) => at(Ir, y === FL - 236 ? 5 : y === FL - 227 ? 1 : 3)); rivets(T, rx - 2, rx + rw, FL - 231, 14, Ir, 4.6);
  [FL - 10, FL - 90, FL - 170].forEach((y, ri) => { fillRect(T, rx - 2, y, rx + rw - 2, y + 6, (x, yy) => at(Ir, yy === y ? 5 : yy === y + 5 ? 1 : 3)); rivets(T, rx + 4, rx + rw - 4, y + 3, 16, Ir, 4.6);
    for (let k = 0; k < 3; k++) { const bx = rx + 30 + k * 54, [gR, gb] = gl(hv(k, ri, 2) * 7), L = LIQ[Math.floor(hv(k, ri, 3) * LIQ.length)];
      // the carboy: a glass ball with a neck, then its wicker basket over the lower part, ropes and handles
      vessel(T, bx, y - 74, Pf.flask(24, 6, 14, 2), { R: gR, b: gb, LR: L[0], lb: L[1], fill: 34 + (k + ri) % 3 * 6 }); cork(T, bx, y - 76, 5, 4);
      wicker(T, bx - 26, y - 38, bx + 27, y, 3.6); fillRect(T, bx - 29, y - 42, bx + 30, y - 37, (x, yy) => at(Hl, yy === y - 42 ? 5.4 : 3.2)); T.rect(bx - 28, y - 3, 57, 3, at(Hl, 1.6));
      for (const s of [-1, 1]) { T.rect(bx + s * 29 - (s < 0 ? 2 : 0), y - 50, 3, 14, at(Wd, 3.8)); T.rect(bx + s * 29 - (s < 0 ? 2 : 0), y - 50, 3, 1, at(Wd, 5)); } } }); }); }

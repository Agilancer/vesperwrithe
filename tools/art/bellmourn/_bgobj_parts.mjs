// Bellmourn: reusable parts for the background objects (barrels, bells, a clock face, a pointed portal, saints in niches, board walls,
// troughs, buttresses). Every part draws side-on, lit from the upper right, on any canvas with px / poly / map.
import * as K from './_bgobj_kit.mjs';
const { at, hash, lit, vn, beamH, beamV, brace, slab, ashlar, shadow, rampOf, Wd, Ir, Hl, Gr, Gl, Cp, St, Ea, Dp, Fl, Bz, Wx, Wt, Mo, Cd, Bk } = K;

// a standing barrel: bulged staves, three hoops (iron), lit on the right; (cx, yb) is the foot
export function barrel(T, cx, yb, h = 36, w = 26, o = {}) {
  const y0 = yb - h, R = o.R || Wd, b = o.b ?? 3.3;
  for (let j = 0; j < h; j++) { const u = (j + 0.5) / h, bulge = 1 - 0.14 * Math.pow(2 * u - 1, 2), hw = (w / 2) * bulge, xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { const t = (x - xa) / Math.max(1, xb - xa - 1), stave = Math.floor((x - xa) / 4); let tone = b + (t < 0.12 ? -1.3 : t < 0.3 ? -0.5 : t > 0.88 ? 0.5 : t > 0.68 ? 1.1 : 0.2) + (hash(stave, 3, 7) < 0.25 ? -0.3 : 0);
      if ((x - xa) % 4 === 0 && t > 0.1) tone -= 0.8; if (j === 0 || j === h - 1) tone = b - 1.6 + (t > 0.7 ? 0.8 : 0); T.px(x, y0 + j, at(R, tone)); } }
  const hoops = o.hoops || [0.16, 0.34, 0.66, 0.84]; for (const f of hoops) { const j = Math.round(h * f), u = (j + 0.5) / h, hw = (w / 2) * (1 - 0.14 * Math.pow(2 * u - 1, 2)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const t = (x - (cx - hw)) / (2 * hw); for (let k = 0; k < 2; k++) T.px(x, y0 + j + k, at(Ir, (k === 0 ? 3.6 : 2.2) + (t > 0.7 ? 0.8 : t < 0.15 ? -0.8 : 0))); } }
}
// a barrel on its side (a cask on a rack): length L, height h
export function cask(T, x0, yb, L = 34, h = 24, o = {}) {
  const y0 = yb - h, R = o.R || Wd, b = o.b ?? 3.3;
  for (let x = 0; x < L; x++) { const u = (x + 0.5) / L, bulge = 1 - 0.1 * Math.pow(2 * u - 1, 2), hh = (h / 2) * bulge, ya = Math.round(y0 + h / 2 - hh), yz = Math.round(y0 + h / 2 + hh);
    for (let y = ya; y < yz; y++) { const t = (y - ya) / Math.max(1, yz - ya - 1); let tone = b + (t < 0.15 ? 1.2 : t > 0.85 ? -1.5 : t > 0.6 ? -0.5 : 0.3); if ((y - ya) % 4 === 0 && t > 0.15 && t < 0.85) tone -= 0.6; if (x === 0 || x === L - 1) tone = b - 1.5; T.px(x0 + x, y, at(R, tone)); } }
  for (const f of [0.15, 0.32, 0.68, 0.85]) { const x = x0 + Math.round(L * f), u = f, hh = (h / 2) * (1 - 0.1 * Math.pow(2 * u - 1, 2)); for (let y = Math.round(y0 + h / 2 - hh); y < Math.round(y0 + h / 2 + hh); y++) { T.px(x, y, at(Ir, 3.4)); T.px(x + 1, y, at(Ir, 2)); } }
  for (let x = x0 + Math.round(L * 0.45); x < x0 + Math.round(L * 0.55); x++) for (let y = y0 + Math.round(h * 0.4); y < y0 + Math.round(h * 0.6); y++) T.px(x, y, at(Dp, 1 + (x === x0 + Math.round(L * 0.45) ? 0.5 : 0)));
}
// a bell hung on its crown (bronze), a clapper below; cx, y top of crown, h overall height
export function bell(T, cx, y, h, o = {}) {
  const w = Math.round(h * 0.95), R = Bz;
  for (let j = 0; j < h; j++) { const u = j / (h - 1); let hw = u < 0.12 ? h * 0.12 : u < 0.7 ? h * (0.2 + 0.2 * Math.pow((u - 0.12) / 0.58, 1.4)) : h * (0.4 + (u - 0.7) * 0.5); if (j === h - 1) hw = h * 0.5 + 1; const xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { const t = (x - xa) / Math.max(1, xb - xa - 1); let tone = 3.3 + (t < 0.15 ? -1.6 : t < 0.4 ? -0.6 : t > 0.82 ? 1.5 : t > 0.6 ? 0.8 : 0.1); if (j >= h - 3) tone += -0.5 + (j === h - 3 ? 0.9 : 0); if (j > 0.55 * h && j < 0.55 * h + 2) tone -= 0.8; T.px(x, y + j, at(R, tone)); } }
  for (let j = -3; j < 0; j++) for (let i = -2; i <= 2; i++) T.px(cx + i, y + j, at(Ir, 3 + (i > 0 ? 0.8 : -0.5)));
  for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) T.px(cx + i, y + h + j - 1, at(Ir, j === 3 ? 4.6 : 3 + (i > 0 ? 0.8 : 0)));
}
// a round clock face seen full on: a stone ring, a pale dial, twelve marks, two hands (the time is a quarter to ten)
export function clockFace(T, cx, cy, r) {
  for (let y = cy - r - 3; y <= cy + r + 3; y++) for (let x = cx - r - 3; x <= cx + r + 3; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r + 3) continue;
    if (d > r) { const l = dx / d * 0.6 - dy / d * 0.75; T.px(x, y, at(St, 3.8 + (l > 0.3 ? 1.4 : l < -0.3 ? -1.2 : 0.2))); }
    else if (d > r - 2) T.px(x, y, at(Bz, 3.6 + (dx > 0 ? 1 : -0.6))); else T.px(x, y, at(Mo, 0.9 + (dx - dy > r * 0.5 ? 0.4 : 0) - (d < 3 ? 0 : 0))); }
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), q = k % 3 === 0 ? 3 : 2; for (let i = 0; i < q; i++) T.px(Math.round(cx + c * (r - 3 - i)), Math.round(cy + s * (r - 3 - i)), at(Dp, 1)); }
  const hand = (a, L, th) => { for (let i = 0; i <= L; i++) { const x = Math.round(cx + Math.cos(a) * i), y = Math.round(cy + Math.sin(a) * i); for (let t = 0; t < th; t++) T.px(x + (Math.abs(Math.cos(a)) < 0.7 ? t : 0), y + (Math.abs(Math.cos(a)) >= 0.7 ? t : 0), at(Dp, 1)); } };
  hand(202.5 * Math.PI / 180, Math.round(r * 0.55), 2); hand(Math.PI, Math.round(r * 0.8), 1);
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) T.px(cx + i, cy + j, at(Bz, 4)); }
// a pointed arch (equilateral) membership test: centre cx, half-span hw, springing height ys, y grows down
export const inPoint = (x, y, cx, hw, ys) => { if (y >= ys) return Math.abs(x + 0.5 - cx) < hw; const px = x + 0.5, py = y + 0.5; return Math.hypot(px - (cx + hw), py - ys) < 2 * hw && Math.hypot(px - (cx - hw), py - ys) < 2 * hw; };
// a pointed portal of `n` orders: opening half-width hw, springing hs over the floor yb, order thickness t; stone voussoirs, jamb courses, a dark opening
export function pointedPortal(T, cx, yb, hw, hs, o = {}) {
  const n = o.n ?? 3, t = o.t ?? 7, ys = yb - hs, R = o.R || St, rise = Math.sqrt(3) * hw, apexY = ys - rise;
  const outer = hw + n * t;
  for (let y = Math.floor(ys - Math.sqrt(3) * outer) - 2; y < yb; y++) for (let x = Math.floor(cx - outer) - 1; x <= Math.ceil(cx + outer); x++) {
    if (!inPoint(x, y, cx, outer, ys)) continue;
    if (inPoint(x, y, cx, hw, ys)) { const u = (y - (apexY)) / (yb - apexY); const left = x < cx - hw + 3; T.px(x, y, o.glow && !left ? at(Hl, 1 + u * 1.2) : at(Dp, 0.8 + u * 0.8 + (left ? -0.4 : 0))); continue; }
    let k = 0; while (k < n && !inPoint(x, y, cx, hw + (k + 1) * t, ys)) k++; // order k from the inside (0 = innermost)
    const hk = hw + (k + 1) * t, tone0 = 3.2 + (k % 2 ? 0.8 : 0);
    let tone;
    if (y >= ys) { const row = Math.floor((yb - y - 1) / 9), ry = (yb - y - 1) % 9, ox = Math.abs(x + 0.5 - cx) - (hk - t); tone = tone0 + (ry === 0 ? -1.6 : ry === 8 ? 0.7 : 0) + (hash(row, k + (x < cx ? 0 : 5), 4) < 0.2 ? -0.6 : hash(row, k, 6) > 0.78 ? 0.5 : 0) + (x > cx ? 0.5 : -0.3) + (ox > t - 1.2 ? 0.7 : ox < 1 ? -0.7 : 0); }
    else { const side = x < cx ? -1 : 1, ax = cx - side * hk, ang = Math.atan2(y + 0.5 - ys, x + 0.5 - ax), d = Math.hypot(x + 0.5 - ax, y + 0.5 - ys), seg = Math.floor(ang * 2 * hk / 9), edge = (ang * 2 * hk / 9) - seg, dd = d - (2 * hk - t);
      tone = tone0 + (hash(seg, k + 7 * (side > 0 ? 1 : 0), 5) < 0.2 ? -0.6 : hash(seg, k, 8) > 0.78 ? 0.5 : 0) + (edge * 9 < 1 ? -1.6 : 0) + (x > cx ? 0.4 : -0.3) + (dd > t - 1.2 ? 0.7 : 0) + (dd < 0 ? 0 : 0); }
    T.px(x, y, at(R, tone)); }
  // a dividing line between orders reads as a dark joint
  void rise;
  return { top: Math.floor(ys - Math.sqrt(3) * outer), outer };
}
// a saint on a bracket in a niche: a hooded robe, head, a book. (cx, yb) is the niche floor; h the figure height
export function saint(T, cx, yb, h = 34, o = {}) {
  const R = o.R || E_marble;
  for (let j = 0; j < h; j++) { const u = j / h; let hw = u < 0.16 ? Math.round(h * 0.095) : u < 0.22 ? Math.max(1, Math.round(h * 0.045)) : u < 0.34 ? Math.round(h * 0.2) : Math.round(h * (0.18 + (u - 0.34) * 0.22)); if (u < 0.1) hw = Math.round(h * 0.085);
    for (let x = cx - hw; x < cx + hw; x++) { const t = (x - (cx - hw)) / Math.max(1, 2 * hw - 1); let tone = 4.2 + (t < 0.2 ? -1.2 : t > 0.8 ? 1.2 : 0) + (u > 0.6 && (x - cx) % 4 === 0 ? -0.5 : 0); T.px(x, yb - h + j, at(R, tone)); } }
  for (let i = -3; i <= 3; i++) T.px(cx + i, yb - 1, at(R, 2.6)); }
const E_marble = K.E.marble;
// niche: an arched recess in a wall, dark, with a saint inside; w x h outer; the figure stands on a bracket
export function niche(T, cx, y0, w, h, o = {}) {
  const x0 = Math.round(cx - w / 2);
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { if (!K.inShape(x, y, x0, y0, w, h, 'pointed')) continue; const u = (y - y0) / h; T.px(x, y, at(Dp, 0.8 + u * 0.9 + (x < x0 + 3 ? -0.4 : 0))); }
  for (let y = y0 - 1; y < y0 + h + 1; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) { if (K.inShape(x, y, x0, y0, w, h, 'pointed') || !K.inShape(x, y, x0 - 2, y0 - 3, w + 4, h + 5, 'pointed')) continue; T.px(x, y, at(St, 4.2 + (x > cx ? 0.6 : -0.4))); }
  if (o.saint !== false) { for (let i = -w / 2 + 3; i < w / 2 - 3; i++) T.px(cx + Math.round(i), y0 + h - 4, at(St, 3.8)); saint(T, cx, y0 + h - 4, Math.round(h * 0.62)); } }
// vertical board-and-batten walling in a box (stables, barns, lofts)
export function boards(T, x0, y0, x1, y1, b = 2.4, o = {}) {
  const pw = o.pw ?? 7, R = o.R || Wd;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const lx = (x - x0) % pw, k = Math.floor((x - x0) / pw); let t = b + (hash(k, 2, 6) < 0.25 ? -0.4 : hash(k, 3, 6) > 0.8 ? 0.4 : 0); if (lx === 0) t = b - 1.4; else if (lx === pw - 1) t += 0.5; else if (hash(x, Math.floor((y + k * 5) / 6), 4) < 0.1) t -= 0.5; T.px(x, y, at(R, t)); }
  if (o.rails) for (const yy of o.rails) { beamH(T, x0, yy, x1, 4, b + 0.2); } }
// a stone trough with water: x0..x1, foot yb, height h
export function trough(T, x0, x1, yb, h = 22) {
  for (let y = yb - h; y < yb; y++) for (let x = x0; x < x1; x++) { const j = y - (yb - h), t = (x - x0) / (x1 - x0); let tone = 3.4 + (t > 0.92 ? 1 : t < 0.06 ? -1 : 0) + (j === 0 ? 1.6 : 0); if (j > h - 3) tone -= 1.4; if (hash(Math.floor((x - x0) / 14), 1, 3) < 0.1 && j > 1) tone -= 0.4; if (j === 0 || j === 1) tone = 4.8 + (j === 1 ? -1.4 : 0); T.px(x, y, at(St, tone)); }
  for (let x = x0 + 3; x < x1 - 3; x++) { T.px(x, yb - h + 2, at(Gl, 2.4)); T.px(x, yb - h + 3, at(Gl, 3)); T.px(x, yb - h + 4, at(Gl, 1.6)); if (hash(x >> 2, 5, 3) < 0.3) T.px(x, yb - h + 2, at(Cd, 3.2)); }
  for (let x = x0 + 6; x < x1 - 6; x += 18) for (let y = yb - h + 6; y < yb - 2; y++) T.px(x, y, at(St, 2.4)); }
// a buttress or pilaster (front view): a column of offsets narrowing upward, ashlar with a sloped cap line
export function buttress(T, xl, yb, w, h, o = {}) {
  const steps = o.steps ?? 3, R = St;
  for (let s = 0; s < steps; s++) { const hh = Math.round(h * (s === 0 ? 1 : 1 - s * 0.22)), ww = w - s * 2, x0 = xl + s; const y0 = yb - hh;
    ashlar(T, x0, y0, x0 + ww, s === 0 ? yb : yb - Math.round(h * (1 - (s - 1) * 0.22)) + 0, 3.5 + (s % 2 ? 0.3 : 0), { seed: 5 + s, bh: 9, bw: Math.max(8, w) }); }
  for (let s = 0; s < steps; s++) { const hh = Math.round(h * (1 - s * 0.22)), ww = w - s * 2, x0 = xl + s; for (let x = x0 - 1; x < x0 + ww + 1; x++) { T.px(x, yb - hh, at(St, 5.4)); T.px(x, yb - hh + 1, at(St, 4.4)); T.px(x, yb - hh + 2, at(St, 1.8)); } }
}
// a round window with tracery (rose): stone ring, a ring of spokes and a lit or dark glass
export function rose(T, cx, cy, r, o = {}) {
  for (let y = cy - r - 3; y <= cy + r + 3; y++) for (let x = cx - r - 3; x <= cx + r + 3; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r + 3) continue;
    if (d > r) { const l = dx / d * 0.6 - dy / d * 0.75; T.px(x, y, at(St, 3.9 + (l > 0.3 ? 1.3 : l < -0.3 ? -1.3 : 0))); continue; }
    const a = Math.atan2(dy, dx), spokes = o.spokes ?? 8, sp = Math.abs(((a + Math.PI * 4) % (Math.PI * 2 / spokes)) - Math.PI / spokes) < 0.12 * 8 / spokes * (r > 10 ? 1 : 1.5) && d > 3, ring = Math.abs(d - r * 0.55) < 0.9, hub = d < 3;
    if (sp || ring || hub) T.px(x, y, at(St, 3.4 + (dx > 0 ? 0.8 : -0.4))); else { const e = 1 - d / r; T.px(x, y, o.lit ? at(Fl, 1.8 + e * 2) : at(Gl, 1.2 + (dx - dy > r * 0.6 ? 0.8 : 0) + (hash(Math.floor(a * 3), Math.floor(d / 4), 3) < 0.25 ? 0.5 : 0))); } } }
// a slate or tile pyramid roof / spire, front view: a triangle from base half-width hw, height h, courses by the roof painter
export function spire(T, cx, yb, hw, h, kind = 'slate', o = {}) {
  const apex = yb - h;
  T.poly([[cx - hw, yb], [cx, apex], [cx + hw, yb]], (x, y) => { const f = (yb - y) / h, bias = x > cx ? 0.5 : -0.5; return K.roofTone(kind, x, y, yb, cx - hw, bias + ((x - cx) / hw) * 0.4, 3); });
  for (let y = apex; y < yb; y++) { const f = (y - apex) / h, xl = Math.round(cx - hw * f), xr = Math.round(cx + hw * f); T.px(xl, y, at(K.ROOF[kind].R, K.ROOF[kind].b - 1.4)); T.px(xr - 1, y, at(K.ROOF[kind].R, K.ROOF[kind].b + 1.6)); }
  for (let x = cx - hw - 3; x < cx + hw + 3; x++) { T.px(x, yb, at(Wd, 3.2)); T.px(x, yb + 1, at(Wd, 2.2)); T.px(x, yb + 2, at(Wd, 1)); }
  if (o.vane !== false) { for (let j = 0; j < 14; j++) T.px(cx, apex - j, at(Ir, 3.4 + (j > 10 ? 1 : 0))); for (let i = 0; i < 9; i++) { T.px(cx + 1 + i, apex - 13 + (i < 3 ? 0 : 1), at(Ir, 4.2)); } for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) T.px(cx - 1 + i, apex - 8 + j, at(Bz, 4)); T.px(cx - 1, apex - 14, at(Bz, 4)); T.px(cx, apex - 15, at(Bz, 5)); } }
// a lamp standard: iron post with a lantern head
export function lampPost(T, x, yb, h = 120) { for (let y = yb - h + 14; y < yb; y++) for (let i = 0; i < 4; i++) T.px(x + i, y, at(Ir, 2.4 + (i === 0 ? -1 : i === 3 ? 1.4 : i === 2 ? 0.6 : 0))); for (let i = -2; i < 6; i++) { T.px(x + i, yb - 8, at(Ir, 3)); T.px(x + i, yb - 9, at(Ir, 4.2)); T.px(x + i, yb - 7, at(Ir, 1.8)); }
  K.lantern(T, x - 2, yb - h, 1); }

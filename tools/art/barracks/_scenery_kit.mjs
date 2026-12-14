// Barracks Ward prop kit (scenery and large). The look: cool slate-grey SCRUBBED stone laid in stretcher-and-header bond (long and short blocks
// alternating, bevelled, no soot), lime-washed walls chipped back to stone at the plinth, scrubbed pale deal boarding, iron-strapped studs, brick for
// cookhouse stacks only, beaten gravel with broken chalk lines, dull red and slate regimental colours. One light, the moon, upper right: rim on tops and
// right edges only. Warmth is never baked: lamps and lit panes return `flames` points. Master ramps only (ENV, ZOMBIE, HERO), stains in runs of 2 to 4 px.
import { Img, outline, idx, hash, cylTone, E, Z, block } from '../deco/_brush.mjs';
export { Img, idx, hash, cylTone, E, Z };
export const ST = E.stone, DP = E.deep, WD = E.wood, BK = E.bark, EA = E.earth, I = E.iron, FL = E.flame, GR = E.grass, CL = E.cloud, WT = E.water, GL = E.glass,
  LM = Z.gambeson, BN = Z.bone, TB = Z.tabard, HM = Z.helm, RG = Z.ragB, RP = Z.rag, HY = Z.fleshC, HL = E.hall, DT = Z.dirt, LT = Z.boot;
export const GD = E.gold;
export const OL = DP[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// a prop: fn(img) paints (leave 1 px free all round for the outline) and may return flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, at, paint, layer) => ({ k, title, at, paint, ...(layer ? { layer } : {}) });
// a wall item whose lowest edge must hang `foot` px over the floor (default mount 48): the baker crops transparent rows, so the anchor carries the lift.
// anchor = [centre x, h + (foot - 48)] with h the height of the opaque bounds
export function lifted(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
export const box = (img, x, y, w, h, R, b, o = {}) => block(img, x, y, w, h, R, b, o);
export function cylV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0) t += 1; if (j === h - 1) t -= 1; if (o.grain && H(i, (j + (o.seed ?? 0)) >> 3, 4) > 0.84) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
export function cylH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.75 ? 0 : v < 0.92 ? -1 : -2); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain && H(i >> 3, j, 6) > 0.85 ? -1 : 0))); } }
// a flat iron bar: lit on top (horizontal) or on its right (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a straight rod between two points, w thick
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(flat ? x : x + i, flat ? y + i : y, idx(R, b + (i === 0 && w > 1 ? 1 : i === w - 1 && w > 1 ? -1 : 0))); } }
// moon rim on the top and right edge of a rect (stone)
export const rim = (img, x, y, w, h, top = true, right = true) => { if (top) for (let i = 0; i < w; i++) if (img.a(x + i, y)) img.px(x + i, y, ST[5]); if (right) for (let j = top ? 1 : 0; j < h; j++) if (img.a(x + w - 1, y + j)) img.px(x + w - 1, y + j, ST[4]); };
// ---------------------------------------------------------------- stone: stretcher-and-header bond
// courses 8 tall; a stretcher is 16 wide, a header 8 wide; a course runs S H S H ..., the next H S H S ..., so every header sits over a stretcher.
// three close values of E.stone (2..4) per wall, mortar E.stone 1, a bevel on the top and right of each block; the wall's own top and right edge take the moon.
export function ashlar(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, R = o.R || ST, b = o.b ?? 3, ch = o.ch ?? 8;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy); let xx = x - (r % 2 === 0 ? 0 : 8) - (o.shift ?? 0), k = 0, hdr = r % 2 === 1;
    while (xx < x + w) { const bw = hdr ? 8 : 16, hh = H(k + r * 7, r, seed), t0 = b + (hh < 0.28 ? -1 : hh > 0.74 ? 1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue;
        let c; if (j === rh - 1 && rh === ch || i === 0) c = idx(R, 1); else { let t = t0; if (j === 0) t += 1; if (i === bw - 1) t += 1; if (j > rh - 3 && rh === ch) t -= 1; if (H(X >> 1, Y >> 1, seed + 3) > 0.93) t -= 1; c = idx(R, t); } img.px(X, Y, c); }
      xx += bw; k++; hdr = !hdr; } }
  if (o.rim !== false) rim(img, x, y, w, h, o.top !== false, true); }
// lime-wash: ZOMBIE.gambeson dimmed (2..3), chipped to stone in patches of 3 to 4 px at the foot (chip height up the wall `chip`)
export function lime(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, chip = o.chip ?? 10;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j, up = h - 1 - j; let c = LM[2];
    if (H(X >> 3, Y >> 3, seed) > 0.8) c = LM[1] ? LM[2] : c; if ((i + (j >> 3) * 5) % 31 === 0 && H(X, Y >> 2, seed) > 0.4) c = LM[1];
    if (j === 0) c = LM[3]; if (i === w - 1) c = LM[3];
    img.px(X, Y, c); }
  ashlar(img, x, y + h - chip, w, chip, { seed: seed + 5, rim: false }); for (let k = 0; k < w; k += 5) { const hh = 1 + Math.floor(H(k, seed, 9) * 4); for (let q = 0; q < hh; q++) for (let p = 0; p < 4; p++) if (H(k, q, seed + 2) > 0.2) img.px(x + k + p, y + h - chip - q - 1, ST[2 + (q < 2 ? 1 : 0)]); } }
// boards, upright (vert) or laid, `bw` wide, one pale deal family: lit edge, dark seam, grain in runs of 3 to 5
export function boards(img, x, y, w, h, o = {}) { const bw = o.bw ?? 7, seed = o.seed ?? 1, vert = o.vert !== false, R = o.R || WD, b = o.b ?? 3;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, al = vert ? j : i, k = Math.floor(a / bw), p = a % bw; let t = b + (H(k, 3, seed) > 0.62 ? 1 : H(k, 3, seed) < 0.2 ? -1 : 0);
    if (p === bw - 1) t -= 2; else if (p === 0) t += 1; const seg = Math.floor((al + H(k, 9, seed) * 40) / 6), q = H(k, seg, seed + 7); if (q > 0.84 && p > 0 && p < bw - 1) t -= 1;
    if (!vert && i === w - 1) t += 1; if (vert && j === 0) t += 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.rimR !== false && vert) for (let j = 0; j < h; j++) if (img.a(x + w - 1, y + j) && (w - 1) % bw === bw - 1) img.px(x + w - 1, y + j, idx(R, b + 1)); }
// running-bond brick (cookhouse), E.earth with E.stone mortar
export function brick(img, x, y, w, h, o = {}) { const ch = o.ch ?? 6, bw = o.bw ?? 12, seed = o.seed ?? 2;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy), off = (r % 2) * (bw >> 1);
    for (let k = -1, xx = x - off; xx < x + w; k++, xx += bw) { const hh = H(k, r, seed), t0 = 3 + (hh < 0.3 ? -1 : hh > 0.72 ? 1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue; let c = (j === rh - 1 && rh === ch) || i === 0 ? ST[2] : idx(EA, t0 + (j === 0 ? 1 : 0) + (i === bw - 1 ? 1 : 0)); img.px(X, Y, c); } } }
  if (o.rim !== false) { for (let i = 0; i < w; i++) img.px(x + i, y, EA[5]); for (let j = 1; j < h; j++) img.px(x + w - 1, y + j, EA[5]); } }
// a sack slumped: tied neck, vertical folds. cx centre, yb foot
export function sack(img, cx, yb, w, h, R, b, o = {}) { const y0 = yb - h;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = (w / 2) * (0.84 + 0.16 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62)) + (j < 4 ? 0 : 1), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u) * 0.8; if (j < 4) tn += 1; if (j === 4) tn -= 2; if (j === h - 1) tn -= 1; if (j > 6 && (x - x0) % 6 === 3 && j % 7 < 5) tn -= 1; if (j >= 5 && j <= 6) tn = b - 2 + (u > 0.6 ? 1 : 0); img.px(x, y0 + j, idx(R, tn)); } }
  for (let j = 5; j <= 6; j++) for (let x = Math.round(cx - w / 2) + 1; x < Math.round(cx + w / 2) - 1; x++) img.px(x, y0 + j, o.tie || RP[2]); }
// a stave barrel: bulged, iron hoops at `hoops` (y offsets). R/b the stave ramp
export function barrel(img, cx, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, hoops = o.hoops || [3, Math.round(h * 0.3), Math.round(h * 0.68), h - 5];
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = (w / 2) * (0.9 + 0.1 * Math.sin(t * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if ((x - x0) % 5 === 0 && x > x0 + 1 && x < x1 - 2) tn -= 1; if (j < 2) tn += 1; if (j === h - 1) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  for (const hy of hoops) for (let j = 0; j < 2; j++) { const t = (hy + j + 0.5) / h, hw = (w / 2) * (0.9 + 0.1 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(I, 2 + (j === 0 ? 1 : 0) + Math.round(cylTone(u) * 0.7))); } } }
// a plank crate with end battens and one diagonal brace
export function crate(img, x, y, w, h, o = {}) { const b = o.b ?? 3, R = o.R || WD; boards(img, x, y, w, h, { bw: o.bw ?? 5, seed: o.seed ?? 2, R, b, vert: false, rimR: false });
  for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) { img.px(x + i, y + j, idx(R, b + (i === 2 ? 0 : -1) - (j === h - 1 ? 1 : 0))); img.px(x + w - 1 - i, y + j, idx(R, b + (i === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); }
  for (let i = 3; i < w - 3; i++) img.px(x + i, y, idx(R, b + 2)); const L = Math.min(w - 8, h - 4); for (let k = 0; k < L; k++) { const X = x + 4 + Math.round(k * (w - 8) / L), Y = y + h - 3 - Math.round(k * (h - 5) / L); img.px(X, Y, idx(R, b - 1)); img.px(X + 1, Y, idx(R, b + 1)); } }
// a stave pail: tapered, two iron hoops, a bail; cx centre, yb foot, w wide at the lip
export function pail(img, cx, yb, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, y0 = yb - h;
  for (let j = 0; j < h; j++) { const hw = (w / 2) * (0.78 + 0.22 * (j / (h - 1))), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if ((x - x0) % 4 === 0 && x > x0) tn -= 1; if (j === 0) tn += 1; if (j === h - 1) tn -= 1; img.px(x, y0 + j, idx(R, tn)); } }
  for (const hy of [2, h - 4]) { const hw = (w / 2) * (0.78 + 0.22 * (hy / (h - 1))); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y0 + hy, I[x > cx ? 4 : 2]); }
  if (o.water) for (let x = Math.round(cx - w / 2) + 1; x < Math.round(cx + w / 2) - 1; x++) img.px(x, y0, WT[3]);
  if (o.bail) { for (let k = 0; k < w / 2 + 1; k++) { img.px(cx - Math.round(w / 2) + k, y0 - 1 - Math.round(Math.sin((k / (w / 2 + 1)) * Math.PI * 0.5) * 0) , I[3]); } rod(img, cx - Math.round(w / 2), y0, cx, y0 - 4, I, 3, 1); rod(img, cx, y0 - 4, cx + Math.round(w / 2) - 1, y0, I, 3, 1); } }
// a tin mug: 5 wide, 6 tall with a handle on the right
export function mug(img, x, yb) { for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) img.px(x + i, yb - 6 + j, HM[j === 0 ? 5 : i === 0 ? 2 : i >= 3 ? 4 : 3]); for (let i = 0; i < 5; i++) img.px(x + i, yb - 6, HM[i === 4 ? 5 : 4]); img.px(x + 5, yb - 5, HM[3]); img.px(x + 6, yb - 4, HM[3]); img.px(x + 5, yb - 2, HM[2]); img.px(x + 6, yb - 3, HM[3]); }
// a loaf (round, 8 wide, 4 tall)
export function loaf(img, x, yb, w = 8) { for (let j = 0; j < 4; j++) { const hw = w / 2 * (0.7 + 0.3 * Math.sin(((j + 1) / 5) * Math.PI)); for (let i = Math.round(w / 2 - hw); i < Math.round(w / 2 + hw); i++) img.px(x + i, yb - 4 + j, j === 0 ? HY[4] : (i > w * 0.6 ? HY[3] : j === 3 ? RP[2] : RP[3])); } img.px(x + 2, yb - 4, RP[4]); img.px(x + 4, yb - 4, RP[4]); }
// a rope run (stepped), 2 px thick, lit at the upper right
export function rope(img, x0, y0, x1, y1, o = {}) { const w = o.w ?? 1, n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, sag = o.sag ?? 0;
  for (let s = 0; s <= n; s++) { const t = s / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag); for (let i = 0; i < w; i++) img.px(x, y + i, (s >> 1) % 3 === 0 ? RP[2] : RP[3]); } }
// cloth hung or laid: three-tone vertical folds (period `p`), a lit right edge. never checker.
export function cloth(img, x, y, w, h, R, b, o = {}) { const p = o.p ?? 5, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = ((i + Math.floor(H(Math.floor(j / 9), seed, 3) * 3)) % p), t = b + (f === 0 ? -1 : f >= p - 2 ? 1 : 0); img.px(x + i, y + j, idx(R, t + (j === 0 ? 0 : 0) + (i === w - 1 ? 1 : 0) + (j === h - 1 ? -1 : 0))); } }
// a lantern with a hood and a dim pane: hooded cap, body 9 wide x `h`, base plate; the pane is dim glass with a 2 x 2 ember. cx centre, y top. returns the flame point (pane centre low)
export function lantern(img, cx, y, o = {}) { const w = o.w ?? 9, h = o.h ?? 16, x0 = cx - (w >> 1), x1 = x0 + w - 1;
  for (let j = 0; j < 5; j++) for (let x = x0 + 2 - Math.min(2, 4 - j) ; x <= x1 - 2 + Math.min(2, 4 - j); x++) img.px(x, y + j, I[j === 0 ? 4 : x > cx ? 4 : 3]);
  for (let x = x0 - 1; x <= x1 + 1; x++) { img.px(x, y + 5, I[x > cx ? 4 : 2]); }
  img.px(cx, y - 1, I[4]); img.px(cx - 1, y - 1, I[3]); img.px(cx, y - 2, I[3]);
  for (let j = y + 6; j < y + h - 2; j++) for (let x = x0; x <= x1; x++) { const edge = x === x0 || x === x1; img.px(x, j, edge ? I[x === x1 ? 4 : 2] : GL[0]); }
  for (let x = x0; x <= x1; x++) { img.px(x, y + h - 2, I[x > cx ? 4 : 2]); img.px(x, y + h - 1, I[1]); }
  const ey = y + Math.round(h / 2) + 1; img.px(cx - 1, ey, GD[2]); img.px(cx, ey, GD[2]); img.px(cx - 1, ey + 1, GD[1]); img.px(cx, ey + 1, GD[1]);
  return [cx, ey + 2]; }
// a plain iron cresset: an open iron bowl (no ribs) on a stem; cx centre, y top of the bowl; foot at y + h. returns the flame point
export function cresset(img, cx, y, h = 40) { for (let j = 0; j < 5; j++) { const hw = 6 - Math.round(j * 0.9), x0 = cx - hw, x1 = cx + hw; for (let x = x0; x < x1; x++) img.px(x, y + 4 + j - 4, I[cl((j === 0 ? 4 : 3) + (x > cx + 1 ? 1 : x < cx - 2 ? -1 : 0), 0, 5)]); }
  for (let x = cx - 7; x <= cx + 6; x++) img.px(x, y - 1, I[x > cx ? 5 : 3]); for (let x = cx - 5; x <= cx + 4; x++) img.px(x, y, DP[x > cx ? 3 : 1]);
  cylV(img, cx - 1, y + 5, 3, h - 11, I, 3); bar(img, cx - 3, y + 7, 7, 2, 3);
  for (const s of [-1, 1]) { rod(img, cx + s, y + h - 6, cx + s * 6, y + h - 1, I, 3, 1); } bar(img, cx - 6, y + h - 1, 13, 1, 2);
  return [cx, y + 1]; }
// a stone block with a bevel: cut stone (mounting block, socket)
export function stoneBox(img, x, y, w, h, o = {}) { ashlar(img, x, y, w, h, { ch: o.ch ?? 8, seed: o.seed ?? 4, b: o.b ?? 3, rim: false }); for (let i = 0; i < w; i++) img.px(x + i, y, ST[5]); for (let j = 1; j < h; j++) img.px(x + w - 1, y + j, ST[4]); }
// grass-and-damp moss at a foot: patches of 3 px
export function moss(img, x, y, w) { for (let i = 0; i < w; i += 4) { const hh = H(i, x, 21); if (hh > 0.45) { for (let p = 0; p < 3; p++) img.px(x + i + p, y, GR[1 + (hh > 0.8 ? 1 : 0)]); if (hh > 0.7) for (let p = 0; p < 2; p++) img.px(x + i + p, y - 1, GR[2]); } } }
// a gravel scatter of 2 to 4 px flecks along a row
export function gravel(img, x, y, w, seed = 1) { for (let i = 0; i < w; i += 3) { const hh = H(i, seed, 5); if (hh > 0.5) { const len = 2 + Math.floor(hh * 2.5); for (let p = 0; p < len; p++) img.px(x + i + p, y, hh > 0.8 ? ST[4] : ST[3]); img.px(x + i + 1, y - 1, ST[2]); } } }
// chalk: broken 2 px dashes on a row
export function chalk(img, x, y, w, seed = 1, thick = 1) { for (let i = 0; i < w;) { const len = 4 + Math.floor(H(i, seed, 8) * 6), gap = 2 + Math.floor(H(i, seed, 9) * 4); for (let p = 0; p < len && i + p < w; p++) for (let q = 0; q < thick; q++) img.px(x + i + p, y + q, BN[3 - (p === len - 1 ? 1 : 0)]); i += len + gap; } }
export function put(img, r, x, y, fl) { const im = r.img || r; img.blit(im, x, y); if (fl && r.flames) for (const [fx, fy] of r.flames) fl.push([fx + x, fy + y]); return im; }

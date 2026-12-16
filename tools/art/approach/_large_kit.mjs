// The Castle Approach's showpiece kit (the large set pieces and the extras share it). The road up the crag: columnar BASALT that breaks in
// tall six-sided prisms, CYCLOPEAN retaining walls of huge unmortared many-sided blocks fitted tight, blackened iron, tarred timber,
// blood-red paint and cloth with Velscour's mark of two FLAME HORNS, wind-bent black thorn, scree and grit. One light: the cold moon,
// upper right (tops +2, right faces +1, left faces and feet -1), hard bands, clusters never single pixels. Fire only at the coals, and
// every piece that burns returns `flames`. Master ramps only (ENV, ZOMBIE). Outline ink ENV.deep[0], selective (lit side takes the
// darkest tone of the ramp it borders).
import { Img, Shape, render, outline, idx, hash, block, E, Z, cylTone, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, E, Z, cylTone, lerp };
export const ST = E.stone, DP = E.deep, LS = E.lampstone, I = E.iron, WD = E.wood, BK = E.bark, CP = E.carpet, BL = E.blood, LF = E.leaf, GR = E.grass,
  FL = E.flame, BZ = E.bronze, CL = E.cloud, IC = E.ice, MN = E.moon, EA = E.earth, HL = E.hall, HM = Z.gambeson, RB = Z.ragB, FB = Z.fleshB, BN = Z.bone, DT = Z.dirt;
export const OL = DP[0];
// basalt: black with blue-violet facets, the moon on its arrises (5..7 are ENV.stone 4..6); the cyclopean work's warm grey (bark darks rising
// into a dry grey) so the two read apart. The same ramps as the floor scenery's, so the area speaks with one voice.
export const BAS = [DP[0], DP[1], DP[2], DP[3], DP[4], ST[4], ST[5], ST[6]];
export const CYC = [BK[0], BK[1], BK[2], BK[3], BK[4], HM[1], HM[2]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// a finished piece: fn paints (leave a pixel free all round for the outline) and may return flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// step a painted pixel up or down its own ramp (a hard band of shade or of moon over what is there, never noise)
const RAMPS = [ST, DP, LS, I, WD, BK, CP, BL, LF, GR, EA, HL, BZ, CL, IC, HM, RB, FB, BN, DT, Z.rag];
const LOOK = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shift(img, x, y, d) { if (!img.a(x, y)) return; const e = LOOK.get(img.get(x, y)); if (e) img.px(x, y, idx(e[0], e[1] + d)); }
export function shade(img, x, y, w, h, d = -1, keep) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!keep || keep(x + i, y + j)) shift(img, x + i, y + j, d); }

// ---------------------------------------------------------------- basalt
// One standing basalt prism, six-sided, seen square to a face: a narrow left facet in the blue-violet shade, the face, a narrow lit right
// facet with the moon on its arris in short runs. Cross-joints at random heights run straight across all three faces, cupped a pixel (the
// ball-and-socket joints of columnar basalt): a dark line, the drum below it lit on top. Chips bite the arrises. o.top: 'flat' (the hex
// end lit), 'broken' (a fracture stepping down to the left), or none.
export function prism(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, R = o.R ?? BAS, b = o.b ?? 3, fl = Math.max(2, Math.round(w * 0.25)), fr = Math.max(2, Math.round(w * 0.24)), fc = w - fl - fr;
  const joints = o.joints ?? (() => { const js = []; let yy = (o.j0 ?? 9 + Math.floor(H(seed, 1, 3) * 16)); while (yy < h - 7) { js.push(yy); yy += (o.jmin ?? 14) + Math.floor(H(yy, seed, 5) * (o.jvar ?? 22)); } return js; })();
  const face = (i) => (i < fl ? 0 : i < fl + fc ? 1 : 2), jrow = (jy, i) => jy + (face(i) === 1 ? 1 : 0);   // the joint dips a row on the face: a cupped joint seen across three faces
  let topCut = () => 0; if (o.top === 'broken') { const a = 2 + Math.floor(H(seed, 9) * 4), lo = H(seed, 4) > 0.5; topCut = (i) => Math.max(0, Math.round((lo ? w - 1 - i : i) * a / w)); }
  for (let i = 0; i < w; i++) { const f = face(i), t0 = topCut(i);
    for (let j = t0; j < h; j++) { let k = 0; for (const jy of joints) if (j > jrow(jy, i)) k++;
      const sv = H(k, seed, 7), segT = sv < 0.25 ? -1 : sv > 0.8 ? 1 : 0, onJ = joints.some((jy) => j === jrow(jy, i)), lip = joints.some((jy) => j === jrow(jy, i) + 1);
      let t = b + (f === 0 ? -1 : f === 2 ? 1 : 0) + (f === 1 ? segT : 0);
      if (f === 2 && i === fl + fc) t += 1;                                             // the east arris catches the moon
      if (f === 2 && i === w - 1 && H(k, j >> 2, seed + 3) > 0.55) t += 1;
      if (onJ) t = f === 2 ? 2 : 1; else if (lip || j === t0) t += f === 0 ? 1 : 2;
      if (j >= h - 2 && o.foot !== false) t -= 1;
      img.px(x + i, y + j, idx(R, cl(t, 0, o.max ?? 7))); } }
  // vesicles and frost pits: small dark clusters on the faces; chips bite the arrises (the bitten face darker, a lit lip under it)
  for (let k = 0; k < Math.round(w * h / 110); k++) { const cx = x + 1 + Math.floor(H(k, 1, seed) * (w - 3)), cy = y + 3 + Math.floor(H(k, 2, seed) * (h - 6)); if (!img.a(cx, cy - 2)) continue; shift(img, cx, cy, -1); shift(img, cx + 1, cy, -1); if (H(k, 3, seed) > 0.5) shift(img, cx + 1, cy + 1, -1); }
  for (let c = 0; c < (o.chips ?? Math.round(h / 36)); c++) { const cy = y + 6 + Math.floor(H(c, seed, 11) * (h - 12)), right = H(c, seed, 13) > 0.45, cw = 2 + Math.floor(H(c, seed, 15) * 2), ch = 3 + Math.floor(H(c, seed, 17) * 3);
    for (let j = 0; j < ch; j++) for (let i = 0; i < cw - (j === 0 || j === ch - 1 ? 1 : 0); i++) { const X = right ? x + w - 1 - i : x + i; img.px(X, cy + j, j === ch - 1 ? (right ? R[6] : R[3]) : (right ? R[3] : R[1])); } }
  return joints; }
// a run of prisms side by side (a basalt face or a plinth of stubs): widths from o.widths or 10..18, heights h(i) each
export function prismRun(img, x, yb, w, hOf, o = {}) { let xx = x, k = 0; const out = [];
  while (xx < x + w) { const pw = Math.min(x + w - xx, o.widths ? o.widths[k % o.widths.length] : 10 + Math.floor(H(k, o.seed ?? 3, 2) * 8)); if (pw < 5) break; const ph = hOf(k, pw);
    prism(img, xx, yb - ph, pw, ph, { seed: (o.seed ?? 3) * 31 + k, b: o.b ?? 3, top: o.top ?? 'flat', chips: o.chips }); out.push([xx, pw, ph]); xx += pw; k++; }
  return out; }

// ---------------------------------------------------------------- cyclopean masonry
// Huge unmortared blocks of five to seven sides fitted tight: Voronoi cells of jittered sites cs apart (a little wider than tall). Each block
// is lit on its upper and right edges (a two-pixel chamfer on top), dark on its lower and left, with a slight bulge to the upper right and
// pocks in 2 px groups; joints are one tight dark pixel. o.inside(x, y) masks the outline (a battered pier, a coping end).
export const CY = CYC;
export function cyclo(img, x, y, w, h, o = {}) {
  const cs = o.cs ?? 24, sy = o.sy ?? 0.72, seed = o.seed ?? 1, R = o.R ?? CY, b = o.b ?? 2, inside = o.inside ?? (() => true);
  const site = (gx, gy) => [(gx + 0.18 + 0.64 * H(gx, gy, seed)) * cs, (gy + 0.18 + 0.64 * H(gx, gy, seed + 1)) * cs * sy];
  const id = new Int32Array(w * h).fill(-1), d12 = new Float32Array(w * h), sx = new Float32Array(w * h), syy = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(x + i, y + j)) continue; const gx = Math.floor(i / cs), gy = Math.floor(j / (cs * sy)); let d1 = 1e9, d2 = 1e9, best = 0, bx = 0, by = 0;
    for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) { const [px, py] = site(gx + a, gy + c), d = Math.hypot(i + 0.5 - px, (j + 0.5 - py) * (o.ay ?? 1.15)); if (d < d1) { d2 = d1; d1 = d; best = (gx + a) * 977 + (gy + c); bx = px; by = py; } else if (d < d2) d2 = d; }
    id[j * w + i] = best; d12[j * w + i] = d2 - d1; sx[j * w + i] = bx; syy[j * w + i] = by; }
  const at = (i, j) => (i < 0 || j < 0 || i >= w || j >= h ? -2 : id[j * w + i]);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const me = id[j * w + i]; if (me === -1) continue;
    if (d12[j * w + i] < (o.jw ?? 1.05)) { img.px(x + i, y + j, o.joint ?? LS[0]); continue; }
    const hv = H(me, 3, seed); let t = b + (hv < 0.28 ? -1 : hv > 0.74 ? 1 : 0);
    const up = at(i, j - 1) !== me, up2 = at(i, j - 2) !== me, rt = at(i + 1, j) !== me || at(i + 1, j - 1) !== me, dn = at(i, j + 1) !== me, lf = at(i - 1, j) !== me;
    if (up) t += 2; else if (up2) t += 1; else if (rt) t += 1; else if (dn) t -= 1; else if (lf) t -= 1;
    else { const du = (i + 0.5 - sx[j * w + i]) / cs, dv = (j + 0.5 - syy[j * w + i]) / cs; if (du - dv > 0.42 && hv > 0.35) t += 1; else if (dv - du > 0.5) t -= 1;
      if (H((x + i) >> 1, (y + j) >> 1, seed + 9) > 0.93) t -= 1; }
    img.px(x + i, y + j, idx(R, cl(t, 0, o.max ?? 6))); }
  return img; }

// rock-faced block (rusticated): a drafted margin round a bulging rough face; w x h at (x, y). Used for voussoirs, gate-stones, bollards.
export function rockFace(img, x, y, w, h, o = {}) { const R = o.R ?? CY, b = o.b ?? 2, seed = o.seed ?? 1, m = o.margin ?? 2, inside = o.inside ?? (() => true);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; const edge = i < m || j < m || i >= w - m || j >= h - m; let t = b;
    if (edge) { t = b - 1; if (j === 0) t = b + 2; else if (i === w - 1) t = b; if (j === h - 1) t = b - 2; }
    else { const u = (i - m + 0.5) / (w - 2 * m), v = (j - m + 0.5) / (h - 2 * m), l = (u - 0.5) * 0.9 - (v - 0.5) * 1.1, q = H((x + i) >> 1, (y + j) >> 1, seed);
      t = b + (l > 0.32 ? 2 : l > 0 ? 1 : l < -0.42 ? -1 : 0) + (q > 0.86 ? -1 : q < 0.08 ? 1 : 0); if (j === m) t += 1; }
    img.px(x + i, y + j, idx(R, cl(t, 0, 6))); } }

// ---------------------------------------------------------------- timber and iron
// tarred, weathered timber: wood 1..3 with dark checks running along the grain in runs of 4 to 9, lit on its top (laid) or right (upright)
export function timber(img, x, y, w, h, o = {}) { const vert = o.vert ?? h > w, b = o.b ?? 2, seed = o.seed ?? 1, R = o.R ?? WD, n = vert ? w : h;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, al = vert ? j : i; let t = b;
    if (vert) { if (a === n - 1) t += 1; else if (a === 0) t -= 1; if (j === 0 && o.endLit !== false) t += 1; } else { if (a === 0) t += 1; else if (a === n - 1) t -= 1; if (i === w - 1 && o.endLit !== false) t += 1; }
    if (a > 0 && a < n - 1) { const g = H(Math.floor((al + a * 5) / 7), a, seed); if (g > 0.86) t -= 1; else if (g < 0.05 && a < n - 2) t += 1; }
    img.px(x + i, y + j, idx(R, t)); }
  const nk = Math.max(1, Math.round((vert ? h : w) / 22)); for (let k = 0; k < nk; k++) { if (n < 4) break; const a = 1 + Math.floor(H(k, seed, 21) * (n - 2)), L = 4 + Math.floor(H(k, seed, 23) * 6), s0 = Math.floor(H(k, seed, 25) * Math.max(1, (vert ? h : w) - L));
    for (let s = 0; s < L; s++) img.px(vert ? x + a : x + s0 + s, vert ? y + s0 + s : y + a, BK[1]); } }
// an iron strap round a timber: lit top row, dark foot, two rivet heads
export function strap(img, x, y, w, h = 3, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, I[j === 0 ? 3 : j === h - 1 ? 1 : 2 + (i === w - 1 ? 1 : 0)]); if (o.rivets !== false && w > 5) for (const rx of [x + 1, x + w - 3]) { img.px(rx, y + (h >> 1), I[4]); img.px(rx + 1, y + (h >> 1), I[5]); } }
export const rivet = (img, x, y) => { img.px(x, y, I[4]); img.px(x + 1, y, I[5]); img.px(x, y + 1, I[1]); img.px(x + 1, y + 1, I[2]); };
// a straight rod between two points, w thick, lit on its upper right
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const X = Math.round(x0 + (x1 - x0) * s / n), Y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) { const t = b + (w > 1 ? (flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)) : 0); img.px(flat ? X : X + i, flat ? Y + i : Y, idx(R, t)); } } }
// a chain hanging straight down, link by link (a face-on ring, then an edge-on bar), links s long
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, R = o.R ?? I, b = o.b ?? 3; let k = 0;
  for (let y = y0; y + s - 1 <= y1 + 1; y += s - 2, k++) { if (k % 2 === 0) { for (let j = 0; j < s; j++) { const e = j === 0 || j === s - 1; if (e) { img.px(x, y + j, idx(R, b + (j === 0 ? 1 : -1))); } else { img.px(x - 1, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); } } }
    else for (let j = 0; j < s; j++) { img.px(x, y + j, idx(R, b + (j < 2 ? 1 : 0))); } } }
// a chain along a slant: links alternate a ring (3 px across) and a bar, s apart
export function chainLine(img, x0, y0, x1, y1, o = {}) { const R = o.R ?? I, b = o.b ?? 3, L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 2.5)), sag = o.sag ?? 0;
  for (let i = 0; i <= n; i++) { const t = i / n, X = Math.round(lerp(x0, x1, t)), Y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); if (i % 2) { img.px(X, Y, idx(R, b + 1)); img.px(X + 1, Y, idx(R, b - 1)); } else { img.px(X, Y, idx(R, b)); img.px(X, Y + 1, idx(R, b - 2)); } } }
// a hemp rope (laid, two tones every two pixels), from a to b with a sag
export function rope(img, x0, y0, x1, y1, o = {}) { const R = o.R ?? RB, b = o.b ?? 2, sag = o.sag ?? 0, n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6)), w = o.w ?? 1;
  for (let i = 0; i <= n; i++) { const t = i / n, X = Math.round(lerp(x0, x1, t)), Y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag), tw = ((i >> 1) % 3 === 0) ? 1 : 0;
    img.px(X, Y, idx(R, b + tw)); if (w > 1) { if (Math.abs(x1 - x0) > Math.abs(y1 - y0)) img.px(X, Y + 1, idx(R, b - 1)); else img.px(X + 1, Y, idx(R, b + 1 - tw)); } } }
// a pulley seen side-on: an iron shell round a sheave (the disc face-on, a groove ring and a pin), a shackle on top; r the sheave radius
export function pulley(img, cx, cy, r = 4, o = {}) { const R = o.R ?? I;
  for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), l = (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
    if (d > r + 1.2) continue; let t; if (d > r) t = 1 + (l > 0 ? 2 : 0); else if (d > r - 1.3) t = 2 + (l > r * 0.3 ? 2 : l > 0 ? 1 : 0); else if (d > 1.6) t = 2 + (l > 1 ? 1 : 0) - (l < -2 ? 1 : 0); else t = 5 - (d > 0.8 ? 1 : 0); img.px(x, y, idx(R, t)); }
  for (let j = 0; j < 4; j++) { img.px(cx - 1, cy - r - 2 - j, R[2]); img.px(cx, cy - r - 2 - j, R[4]); } hl(img, cx - 2, cy - r - 6, 4, R[3]); img.px(cx + 1, cy - r - 6, R[5]); }
// a hook from (x, y): a shank then a curl opening right
export function hook(img, x, y, o = {}) { const R = o.R ?? I; for (let j = 0; j < 4; j++) { img.px(x, y + j, R[2]); img.px(x + 1, y + j, R[4]); } img.px(x, y + 4, R[3]); img.px(x + 1, y + 5, R[3]); img.px(x + 2, y + 5, R[4]); img.px(x + 3, y + 4, R[4]); img.px(x + 3, y + 3, R[3]); img.px(x + 1, y + 4, R[1]); }

// ---------------------------------------------------------------- Velscour's mark: two flame horns
// Two horns sweep up and out from a boss, thick at the root, their tips turning up and flickering like a flame's tongue; a flame rises
// between them (the floor scenery's small `horns` grid drawn large). sz is the height (8..22); col(x, y, edge, isFlame) paints a pixel
// (flat paint, incised stone, black on a banner). The device is about 1.2 sz wide.
const HORN_O = [[1.2, -0.3], [3.8, 0.0], [6.2, 1.2], [7.9, 3.4], [8.7, 6.4], [8.4, 9.0], [7.5, 10.2], [8.0, 11.6], [7.3, 14.0]];
const HORN_I = [[7.3, 14.0], [6.0, 11.4], [5.4, 8.6], [4.6, 6.0], [3.2, 4.2], [1.2, 3.8]];
const FLAME = [[0.0, 1.8], [-2.2, 3.4], [-2.5, 5.6], [-1.8, 7.8], [-0.7, 9.6], [-0.4, 12.6], [0.9, 10.6], [2.2, 8.6], [2.6, 6.0], [2.0, 3.4]];
export function flameHorns(img, cx, yb, sz, col, xf) {
  const m = new Shape(img.w, img.h), s = sz / 14, T = xf || ((x, y) => [x, y]), Y = (v) => yb + 0.5 - v * s, bw = Math.round(2.6 * s), bh = Math.max(2, Math.round(1.8 * s));
  for (const side of [-1, 1]) m.poly([...HORN_O, ...HORN_I].map(([u, v]) => T(cx + side * u * s, Y(v))), 1);
  m.poly(FLAME.map(([u, v]) => T(cx + u * s + 0.5, Y(v))), 2);
  m.poly([[cx - bw, yb + 1], [cx + bw, yb + 1], [cx + bw, yb + 1 - bh], [cx - bw, yb + 1 - bh]].map(([x, y]) => T(x, y)), 1);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const p = m.get(x, y); if (!p) continue; const e = m.get(x + 1, y) !== p ? 'r' : m.get(x, y - 1) !== p ? 't' : m.get(x - 1, y) !== p ? 'l' : m.get(x, y + 1) !== p ? 'b' : ''; col(x, y, e, p === 2); }
  return m; }

// ---------------------------------------------------------------- cloth
// a hanging cloth (banner, pennon) in blood red: vertical folds in three tones, a sleeve at the top, a hem; sway(j) shifts rows sideways (the
// wind, drawn row by row, never a rotated bitmap); o.tail 'swallow' | 'dag' | 'flat'; o.device draws the flame horns at o.dy below the top
export function banner(img, x, y, w, h, o = {}) { const R = o.R ?? CP, b = o.b ?? 2, per = o.per ?? 7, sway = o.sway ?? (() => 0), tail = o.tail ?? 'swallow', seed = o.seed ?? 1;
  const foldT = (i) => { const p = ((i + (o.ph ?? 0)) % per + per) % per, f = p / per; return f < 0.18 ? -1 : f < 0.5 ? 0 : f < 0.72 ? 1 : 0; };
  const len = (i) => { const u = (i + 0.5) / w; if (tail === 'swallow') { const v = Math.abs(u - 0.5) * 2; return h - Math.round((1 - v) * (o.notch ?? 10)); } if (tail === 'dag') { const k = Math.floor(u * 3); return h - (((i - Math.floor(k * w / 3)) % Math.ceil(w / 3)) > w / 6 ? 0 : 4); } return h; };
  const grid = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (j >= len(i)) continue; const X = x + i + Math.round(sway(j)), Y = y + j; let t = b + foldT(i);
    if (j < 3) t = b + (j === 0 ? 2 : 1) - (i === 0 ? 1 : 0); else if (j === 3) t = b - 1; if (i === w - 1 && j >= 3) t += 1; if (i === 0 && j >= 3) t -= 1; if (j >= len(i) - 2) t -= (j === len(i) - 1 ? 1 : 0);
    img.px(X, Y, idx(R, cl(t, 0, R.length - 2))); grid.push([i, j, X, Y]); }
  if (o.device) { const dcx = x + Math.round(w / 2), dyb = y + (o.dy ?? 4) + (o.dsz ?? 14); flameHorns(img, dcx, dyb, o.dsz ?? 14, (X, Y, e) => { const j = Y - y, i = X - x; if (!img.a(X + Math.round(sway(j)), Y) || i < 1 || i > w - 2) return; const f = foldT(i); img.px(X + Math.round(sway(j)), Y, f > 0 ? DP[2] : f < 0 ? DP[0] : DP[1]); }); }
  if (o.hemBand) for (let i = 0; i < w; i++) { const j = len(i) - 4; if (j > 4) { img.px(x + i + Math.round(sway(j)), y + j, DP[1]); } }
  return grid; }

// ---------------------------------------------------------------- the crag's growth and grit
// wind-bent black thorn: stems from a root fork, every branch leaning left with the wind, spurs in 2 px ticks, a few dark leaf clusters
export function thorn(img, x, yb, h, o = {}) { const seed = o.seed ?? 1, lean = o.lean ?? -0.55, n = o.stems ?? 3;
  const twig = (x0, y0, ang, len, wd, d) => { let fx = x0, fy = y0, a = ang; for (let s = 0; s < len; s++) { a += (H(s, d * 13 + seed, 3) - 0.5) * 0.34 + (lean * 0.06); fx += Math.cos(a); fy += Math.sin(a); const X = Math.round(fx), Y = Math.round(fy);
      for (let k = 0; k < wd; k++) img.px(X + k, Y, k === wd - 1 && wd > 1 ? BK[3] : wd > 1 && k === 0 ? BK[1] : BK[2]);
      if (s % 5 === 3 && wd <= 2) { const sd = (s >> 2) % 2 ? 1 : -1; img.px(X + sd, Y - 1, BK[2]); img.px(X + 2 * sd, Y - 2, BK[1]); }
      if (d < 3 && s > 3 && H(s, d + seed, 7) > 0.8 && len - s > 4) twig(X, Y, a + (H(s, d, seed) > 0.5 ? 0.7 : -0.8), Math.floor((len - s) * 0.6), Math.max(1, wd - 1), d + 1);
      if (d >= 1 && s === len - 1 && o.leaves !== false && H(X, Y, seed) > 0.4) { img.px(X - 1, Y - 1, LF[2]); img.px(X, Y - 1, LF[3]); img.px(X - 1, Y, LF[1]); } } };
  for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + lean * 0.9 + (k - (n - 1) / 2) * 0.42 + (H(k, seed) - 0.5) * 0.3; twig(x + k - (n >> 1), yb, a, Math.round(h * (0.75 + 0.35 * H(k, seed, 2))), k === (n >> 1) ? 2 : 2, 0); } }
// angular grit and scree: Voronoi stones cs across in a heap of profile prof(u) (0..1), basalt-dark with lit tops
export function scree(img, x, yb, w, h, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, R = o.R ?? BAS, b = o.b ?? 3, prof = o.prof ?? ((u) => Math.pow(Math.sin(u * Math.PI), 0.7));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bx = 0, by = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + H(cx, cy, seed)) * cs, oy = (cy + H(cx, cy, seed + 1)) * cs, d = Math.max(Math.abs(px - ox), Math.abs(py - oy) * 1.2) / cs; if (d < d1) { d2 = d1; d1 = d; bx = ox; by = oy; bh = H(cx, cy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bx, by, bh }; };
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 200, Y + 200), lx = (i + 200 - c.bx) / cs, ly = (Y + 200 - c.by) / cs; let tn = b + (c.bh < 0.3 ? -1 : c.bh > 0.75 ? 1 : 0);
      if (ly < -0.25) tn += 1; else if (lx > 0.3) tn += 1; else if (ly > 0.3 || lx < -0.35) tn -= 1; if (c.d2 - c.d1 < 0.16) tn = b - 2; if (j === 0) tn += 1;
      img.px(X, Y, o.warm && c.bh > 0.62 ? idx(CY, cl(tn, 0, 5)) : idx(R, cl(tn, 0, 6))); } } }

// ---------------------------------------------------------------- arms and gear
// a halberd standing blade up: an ash shaft (2 wide) from the foot yb up h px (2 m is 76), an iron shoe, langets riveted down the shaft, the
// head pixelled by hand: a long top spike, a broad axe blade (its bevelled edge bright) and a back fluke hooking down. o.flip turns it.
const HALB = ['.....d.......', '.....d.......', '.....cd......', '.....cd......', '.....cd......', '.....bc......', '.....bc......', '....abcb..d..', '....abcbbccd.',
  '.k..abcbbbbcd', 'kk..abcbbbbcd', '.kkkabcbbbbbd', '....abcabbbbd', '....abcabbbcd', '....abcaabbcd', '....abc.aabcd', '....abc...acd', '....abc....d.', '.....ww......', '....kbck.....'];
export function halberd(img, x, yb, h, o = {}) { const top = yb - h, f = !!o.flip, C = { a: I[2], b: I[3], c: I[4], d: I[5], k: I[1], w: WD[3] };
  for (let j = top + HALB.length; j < yb; j++) { const g = H(x, j >> 3, 4) > 0.82; img.px(x, j, g ? WD[2] : WD[3]); img.px(x + 1, j, WD[4]); }
  for (let j = top + 20; j < top + 30; j++) { img.px(f ? x + 2 : x - 1, j, I[2]); } img.px(f ? x + 2 : x - 1, top + 24, I[4]);
  for (let j = yb - 4; j < yb; j++) { img.px(x, j, I[2]); img.px(x + 1, j, I[3]); }
  HALB.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const X = f ? x + 1 - (i - 5) : x + (i - 5); img.px(X, top + j, C[ch]); } }); }
// a pavise: a tall standing shield of boards under hide, gesso and paint: a flat face with a raised keel down its middle, its head a shallow
// arch, a dark bordure, the field blood red over a black base parted by three flame tongues, the flame horns on the red; two iron foot-spikes
// to plant it. pavCol(u, v) gives the face's colour at a pixel of it, so it can be laid straight (pavise) or leaning (paviseLean), rasterised
// at its angle. (x, y) top left, h to the foot of the board (the spikes go 3 below); o.wear chips to pale gesso; o.bolt [u, v] a bolt in it.
function pavCol(w, h, o) { const sp = Math.max(4, Math.round(w * 0.2)), s0 = Math.round((w - sp) / 2), F = o.R ?? CP, fb = o.b ?? 2, arch = o.arch ?? 3, base = o.base ?? 0.84, seed = o.seed ?? 1;
  const topAt = (u) => arch - Math.round(arch * (1 - Math.pow(((u + 0.5) / w - 0.5) * 2, 2)));
  const wear = new Set(); for (let k = 0; k < (o.wear ?? 3); k++) { const ex = 3 + Math.floor(H(k, seed, 3) * (w - 7)), ey = 5 + Math.floor(H(k, seed, 5) * (h - 10)), ww = 2 + Math.floor(H(k, seed, 7) * 2); for (let i = 0; i < ww; i++) { wear.add(ex + i + ',' + ey); if (i < ww - 1) wear.add(ex + i + ',' + (ey + 1) + 'd'); } }
  return (u, v) => { if (u < 0 || u >= w || v < topAt(u) || v >= h + 3) return 0;
    if (v >= h) return (u === 3 || u === w - 5) ? I[2] : (u === 4 || u === w - 4) && v < h + 2 ? I[3] : 0;
    const t0 = topAt(u), rim = u === 0 || u === w - 1 || v === t0 || v === h - 1, inner = u === 1 || u === w - 2 || v === t0 + 1 || v === h - 2;
    if (rim) { const rv = (v - t0) % 9 === 4 && (u === 0 || u === w - 1); return v === t0 ? I[u > w * 0.45 ? 4 : 3] : u === w - 1 ? I[rv ? 5 : 3] : u === 0 ? I[rv ? 3 : 1] : I[1]; }
    if (inner) return v === t0 + 1 && u > 1 && u < w - 2 ? DP[2] : DP[1];
    const keel = u >= s0 && u < s0 + sp, kv = (u - s0 + 0.5) / sp, tongue = Math.round(Math.pow(Math.abs(Math.sin(((u - 2) / (w - 4)) * Math.PI * 3)), 2) * 3), black = v >= Math.round(h * base) - tongue;
    if (o.broken && u > w - 10 && v < t0 + 12 - Math.round((w - 1 - u) * 1.1) + ((u * 7) % 3)) return 0;
    if (o.broken && u > w - 11 && v < t0 + 14 - Math.round((w - 1 - u) * 1.1) + ((u * 7) % 3)) return WD[3 + (u & 1)];
    if (wear.has(u + ',' + v)) return HM[2]; if (wear.has(u + ',' + v + 'd')) return HM[1];
    if (black) { const t = 1 + (keel ? (kv < 0.3 ? 0 : kv > 0.6 ? 2 : 1) : u > w - 5 ? 1 : 0) + (v === Math.round(h * base) - tongue ? 1 : 0); return DP[cl(t, 0, 4)]; }
    let t = fb; if (keel) t = fb + (kv < 0.3 ? -1 : kv > 0.65 ? 1 : 0) + (kv > 0.85 && v < h * 0.3 ? 1 : 0); else { if (u === s0 - 1) t -= 1; if (u >= w - 4) t += 1; if (u < 4) t -= 1; }
    if (v === t0 + 2) t += 1; return idx(F, cl(t, 0, 4)); }; }
const pavDev = (o) => (img, X, Y, e, fl) => { const D = o.dev; if (D) img.px(X, Y, idx(D, (fl ? 3 : 2) + (e === 'r' || e === 't' ? 1 : 0))); else img.px(X, Y, fl ? (e === 'r' ? DP[2] : DP[1]) : e === 'r' || e === 't' ? DP[2] : DP[0]); };
export function pavise(img, x, y, w, h, o = {}) { const f = pavCol(w, h, o); for (let v = 0; v < h + 3; v++) for (let u = 0; u < w; u++) { const c = f(u, v); if (c && (o.feet !== false || v < h)) img.px(x + u, y + v, c); }
  const dsz = o.dsz ?? Math.max(9, Math.round(Math.min((w - 6) / 1.3, h * 0.32))), dcx = x + Math.round(w / 2), dyb = y + Math.round(h * 0.58), D = pavDev(o);
  if (o.device !== false) flameHorns(img, dcx, dyb, dsz, (X, Y, e, fl) => D(img, X, Y, e, fl));
  if (o.bolt) boltIn(img, x + o.bolt[0], y + o.bolt[1]); }
// a pavise leaning at ang (radians, + leans its head to the right) with its foot corner at (fx, fy): rasterised at the angle, device and all
export function paviseLean(img, fx, fy, ang, w, h, o = {}) { const f = pavCol(w, h, o), c = Math.cos(ang), s = Math.sin(ang), ox = fx, oy = fy - (h + 3) * c, X0 = ox + (h + 3) * s;
  // local (u, v) -> image: p = O + u * (c, s) + v * (-s, c) with O the top-left corner
  const Ox = fx + (h + 3) * s, Oy = fy - (h + 3) * c, xf = (lx, ly) => [Ox + lx * c - ly * s, Oy + lx * s + ly * c];
  tilted(img, Ox, Oy, ang, w, h + 3, (u, v) => (o.feet === false && v >= h ? 0 : f(u, v)));
  const dsz = o.dsz ?? Math.max(9, Math.round(Math.min((w - 6) / 1.3, h * 0.3))), D = pavDev(o);
  if (o.device !== false) flameHorns(img, Math.round(w / 2), Math.round(h * 0.58), dsz, (X, Y, e, fl) => D(img, X, Y, e, fl), (lx, ly) => xf(lx, ly));
  void X0; void ox; void oy; }
// a crossbow bolt shot into a board: the shaft standing out to the left and a little down, red vanes, a dark split at the entry
export function boltIn(img, bx, by) { for (let i = 0; i < 10; i++) img.px(bx - i, by + (i > 6 ? 1 : 0), i < 7 ? WD[i & 1 ? 3 : 4] : CP[i & 1 ? 2 : 3]); img.px(bx - 8, by - 1, CP[3]); img.px(bx - 9, by + 2, CP[1]); img.px(bx, by + 1, DP[0]); img.px(bx + 1, by, DP[0]); }
// a spoked cart wheel side-on: an iron tyre, felloe segments, n spokes (o.broken: indexes of snapped spokes), a nave with an iron band
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? 10, broke = new Set(o.broken ?? []), lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8, hub = o.hub ?? Math.max(3, Math.round(r * 0.26));
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.15), L = broke.has(k) ? 0.45 : 1; for (let s = hub; s <= (r - 4) * L + (L < 1 ? 0 : 1); s += 0.5) { const X = Math.round(cx + Math.cos(a) * s), Y = Math.round(cy + Math.sin(a) * s); img.px(X, Y, WD[2]); img.px(X + (Math.abs(Math.sin(a)) > 0.5 ? 1 : 0), Y + (Math.abs(Math.sin(a)) > 0.5 ? 0 : 1), WD[3]); }
    if (broke.has(k)) { const s = (r - 4); img.px(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), WD[1]); } }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y), ang = Math.atan2(y + 0.5 - cy, x + 0.5 - cx);
    if (d >= r - 1.5) img.px(x, y, I[cl(2 + (l > r * 0.45 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0), 0, 5)]);
    else if (d >= r - 4.2) { const seg = ((ang + Math.PI) / (Math.PI * 2) * (n / 2)) % 1; img.px(x, y, seg < 0.06 ? WD[0] : idx(WD, 2 + (l > r * 0.35 ? 1 : l < -r * 0.4 ? -1 : 0) + (d < r - 3.4 ? -1 : 0))); } }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > hub) continue; const l = lit(x, y);
    img.px(x, y, d < hub * 0.42 ? I[0] : d > hub - 1.2 ? I[cl(2 + (l > 0 ? 2 : 0), 0, 5)] : idx(WD, 2 + (l > 0 ? 1 : -1))); } }
// a hemp sack standing slumped: a full rounded body, the mouth gathered and tied with a cord, a ruffled tuft over the tie, creases; cx centre,
// yb foot. o.lie: lying on its side (w long, h high), the tied end to the right
export function sack(img, cx, yb, w, h, o = {}) { const R = o.R ?? HM, b = o.b ?? 1, seed = o.seed ?? 1;
  if (o.lie) { const x0 = Math.round(cx - w / 2), y0 = yb - h;
    for (let i = 0; i < w - 4; i++) { const u = (i + 0.5) / (w - 4), hw = h * (0.86 + 0.14 * Math.sin(u * Math.PI)) * (u > 0.88 ? 1 - (u - 0.88) * 2.2 : 1), top = yb - Math.round(hw);
      for (let y = top; y < yb; y++) { const v = (y - top + 0.5) / (yb - top); let t = b + (v < 0.22 ? 1 : v < 0.5 ? 0 : v < 0.82 ? -1 : -1) + (v < 0.1 ? 1 : 0); if (i % 7 === 3 && v > 0.3 && v < 0.85) t -= 1; if (i === 0) t -= 1; img.px(x0 + i, y, idx(R, t)); } }
    const ny = yb - Math.round(h * 0.55); for (let j = -2; j <= 1; j++) { img.px(x0 + w - 4, ny + j, RB[1]); } for (const [dx, dy, t] of [[1, -3, 2], [2, -2, 3], [1, -1, 1], [2, 0, 2], [3, 1, 3], [1, 1, 1], [2, 2, 1]]) img.px(x0 + w - 4 + dx, ny + dy, idx(R, b + t - 1)); return; }
  const y0 = yb - h, body = h - 4;
  for (let j = 0; j < body; j++) { const v = j / (body - 1), hw = (w / 2) * (v < 0.3 ? 0.62 + v * 1.0 : 0.92 + 0.08 * Math.sin((v - 0.3) / 0.7 * Math.PI * 0.8)) , x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + cylTone(u) * 0.8; if (j < 2) t += 1; if (j === body - 1) t -= 1; if (j > 3 && (x - x0) % 6 === 4 && H(x, j >> 2, seed) > 0.35) t -= 1; img.px(x, y0 + 4 + j, idx(R, Math.round(t))); } }
  // the neck: gathered folds, a cord round it, a tuft above
  for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) img.px(cx + i, y0 + 1 + j, idx(R, b + (i === 2 ? 1 : i === -2 ? -1 : 0) + (j === 0 ? 1 : 0)));
  for (const [i, j, t] of [[-3, 0, 0], [-2, -1, 1], [0, -1, 2], [1, 0, 2], [3, 0, 1], [2, -1, 1]]) img.px(cx + i, y0 + 1 + j, idx(R, b + t));
  for (let i = -3; i <= 2; i++) img.px(cx + i, y0 + 4, RB[i > 0 ? 2 : 1]); }
// spilled meal: a low pale heap that runs out from a slit, grains at its edge in 2 px groups (dull, never gold)
export function spill(img, x, yb, w, h, o = {}) { const R = o.R ?? HM; for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = Math.max(1, Math.round(h * Math.pow(Math.max(0, 1 - u), 0.7))); for (let j = 0; j < t; j++) img.px(x + i, yb - 1 - j, idx(R, (o.b ?? 2) + (j === t - 1 ? 1 : 0) - (j === 0 ? 1 : 0))); }
  for (let k = 0; k < Math.round(w / 6); k++) { const gx = x + w + 1 + Math.floor(H(k, 2, o.seed ?? 1) * 6), gy = yb - 1; img.px(gx + k * 3, gy, idx(R, 2)); img.px(gx + k * 3 + 1, gy, idx(R, 1)); } }
// a bed of dull coals in a fire vessel: lumps of black with a few ember clusters (carpet and flame darks, never a glow); returns the flame point
export function coals(img, cx, y, w, o = {}) { const n = Math.max(3, Math.round(w / 3));
  for (let k = 0; k < n; k++) { const lx = Math.round(cx - w / 2 + k * (w / n) + H(k, y, 3) * 1.5), lh = 2 + (Math.abs(k - n / 2) < n / 3 ? 1 : 0); for (let j = 0; j < lh; j++) for (let i = 0; i < 3; i++) img.px(lx + i, y - j, j === lh - 1 ? (H(k, i, 7) > 0.5 ? EA[2] : BK[2]) : BK[1]); }
  for (let k = 0; k < Math.max(2, n >> 1); k++) { const ex = Math.round(cx - w / 2 + 2 + H(k, y, 11) * (w - 5)); img.px(ex, y - 1, CP[1]); img.px(ex + 1, y - 1, FL[0]); if (k % 2 === 0) img.px(ex, y, CP[0]); }
  return [Math.round(cx), y - 3]; }

// ---------------------------------------------------------------- single stones, carving, things laid at an angle
// one irregular stone (a footing block, a cap, a boulder) inside the rect x, y, w, h: its corners cut at random so it has five to seven
// sides, lit top and right edges, dark foot and left, pocks in 2 px groups. Returns the Shape mask.
export function stone(img, x, y, w, h, o = {}) { const R = o.R ?? CYC, b = o.b ?? 2, seed = o.seed ?? 1, c = (k, m) => Math.round(H(k, seed, 31) * m);
  const pts = o.pts ?? [[x + c(1, w * 0.3), y], [x + w - c(2, w * 0.25), y + c(3, h * 0.2)], [x + w, y + c(4, h * 0.45) + 1], [x + w - c(5, 2), y + h], [x + c(6, 3), y + h], [x, y + h - c(7, h * 0.4)], [x, y + c(8, h * 0.35)]];
  const sh = new Shape(img.w, img.h); sh.poly(pts, 1);
  for (let j = y - 1; j <= y + h + 1; j++) for (let i = x - 1; i <= x + w + 1; i++) { if (!sh.get(i, j)) continue; let t = b + (H(i >> 2, j >> 2, seed) > 0.8 ? -1 : 0);
    if (!sh.get(i, j - 1)) t = b + 2; else if (!sh.get(i, j - 2)) t = b + 1; else if (!sh.get(i + 1, j) || !sh.get(i + 1, j - 1)) t = b + 1; else if (!sh.get(i, j + 1)) t = b - 1; else if (!sh.get(i - 1, j)) t = b - 1;
    img.px(i, j, idx(R, cl(t, 0, R.length - 1))); }
  return sh; }
// carve a mask into stone: pixels where m(x, y) holds become a groove (the wall facing up or right lit, the wall facing down or left in shade)
export function incise(img, m, R = BAS, b = 3) { const pts = []; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (m(x, y)) pts.push([x, y]);
  for (const [x, y] of pts) { const top = !m(x, y - 1), right = !m(x + 1, y), left = !m(x - 1, y), bot = !m(x, y + 1); let t = b - 2; if (bot && !top) t = b; else if (left && !right) t = b; if (top || right) t = b - 2; img.px(x, y, idx(R, cl(t, 0, R.length - 1))); } }
// paint a rectangle w x h laid at an angle (a tilted cart bed, a sloping beam): fn(u, v) colours the cell at (u, v) of the rectangle; (ox, oy)
// is its corner u = v = 0 and ang its slope in radians. Rasterised at the angle, pixel by pixel (never a rotated bitmap).
export function tilted(img, ox, oy, ang, w, h, fn) { const c = Math.cos(ang), s = Math.sin(ang), xs = [ox, ox + w * c, ox - h * s, ox + w * c - h * s], ys = [oy, oy + w * s, oy + h * c, oy + w * s + h * c];
  for (let y = Math.floor(Math.min(...ys)) - 1; y <= Math.ceil(Math.max(...ys)) + 1; y++) for (let x = Math.floor(Math.min(...xs)) - 1; x <= Math.ceil(Math.max(...xs)) + 1; x++) {
    const dx = x + 0.5 - ox, dy = y + 0.5 - oy, u = dx * c + dy * s, v = -dx * s + dy * c; if (u < 0 || v < 0 || u >= w || v >= h) continue; const col = fn(Math.floor(u), Math.floor(v)); if (col) img.px(x, y, col); } }
// billets stacked end-on: rounds and halves of split log (pale end grain, a growth ring, the pith, a bark rim lit on its upper right, the fresh
// split face brightest), rows of n from (x, yb), each row nested in the one under it
export function billets(img, x, yb, rows, seed = 1, r = 4.6) { const d = Math.round(r * 2);
  for (let k0 = 0; k0 < rows.length; k0++) { const n = rows[k0], y0 = yb - d - k0 * (d - 1), off = Math.round(k0 * r);
    for (let k = 0; k < n; k++) { const cx = x + off + k * d + r, cy = y0 + r, kind = H(k, k0, seed) > 0.62 ? 1 : 0, cutA = H(k, k0, seed + 2) * Math.PI;
      for (let j = 0; j < d; j++) for (let i = 0; i < d; i++) { const px = x + off + k * d + i, py = y0 + j, u = px + 0.5 - cx, v = py + 0.5 - cy, dd = Math.hypot(u, v); if (dd > r) continue;
        const sd = u * Math.cos(cutA) + v * Math.sin(cutA); if (kind && sd > 0.6) continue;
        const lit = u * 0.6 - v * 0.8; let c; if (kind && sd > -0.6) c = WD[5]; else if (dd > r - 1.1) c = lit > 1.5 ? BK[4] : lit > -1 ? BK[3] : BK[2]; else if (Math.abs(dd - r * 0.5) < 0.55) c = WD[3]; else if (dd < 0.9) c = WD[2]; else c = WD[4];
        img.px(px, py, c); } } } }
// split cordwood stacked side-on (never end-grain discs): rows of [dx, len] logs 4 tall from the foot yb up, each barked or split (the
// split face pale with a grain line), dark checks along the bark, the cut ends a step of bare wood (the right end lit)
export function cordwood(img, x, yb, rows, seed = 1) { rows.forEach((row, k) => { const y0 = yb - 4 * (k + 1); for (const [dx, len] of row) { const split = H(dx, k, seed) > 0.5;
    for (let i = 0; i < len; i++) for (let j = 0; j < 4; j++) { const X = x + dx + i, Y = y0 + j; let c;
      if (i === 0) c = j === 0 ? WD[2] : WD[1]; else if (i === len - 1) c = j === 3 ? WD[1] : WD[3];
      else if (j === 0) c = split ? (H(i >> 2, k, seed + 3) > 0.7 ? WD[2] : WD[3]) : BK[3]; else if (j === 3) c = BK[1]; else c = split && j === 1 ? WD[2] : (H((i + j * 3) >> 2, j + k * 7, seed) > 0.8 ? BK[1] : BK[2]);
      img.px(X, Y, c); } } }); }
// a kettle hat (a brimmed iron war hat) side-on, its brim at y; w wide at the brim
export function kettleHat(img, cx, y, w = 12) { const hw = w / 2;
  for (let j = 0; j < 6; j++) { const r = (hw - 2.5) * Math.sqrt(1 - Math.pow((5.5 - j) / 6, 2)); for (let i = Math.round(-r); i < Math.round(r); i++) img.px(cx + i, y - 6 + j, I[cl(2 + (i > r * 0.2 ? 1 : 0) + (i > r * 0.55 && j < 4 ? 1 : 0) - (i < -r * 0.6 ? 1 : 0), 0, 5)]); }
  for (let i = Math.round(-hw); i < Math.round(hw); i++) { img.px(cx + i, y, I[i > 0 ? 4 : 3]); img.px(cx + i, y + 1, I[1]); } img.px(cx - 1, y - 7, I[4]); }
// a crossbow bolt (quarrel) lying from (x, y) pointing in direction d (+1 right, -1 left), len long: a square iron head, an ash shaft, two vanes
export function bolt(img, x, y, d = 1, len = 16, o = {}) { const V = o.vane ?? CP; for (let i = 0; i < len; i++) { const X = x + d * i; if (i < 3) { img.px(X, y, I[i === 0 ? 3 : 4]); if (i === 1) { img.px(X, y - 1, I[3]); img.px(X, y + 1, I[1]); } } else if (i > len - 5) { img.px(X, y, WD[3]); img.px(X, y - 1, idx(V, 3 - (i > len - 3 ? 1 : 0))); img.px(X, y + 1, idx(V, 1)); } else img.px(X, y, WD[(i & 3) === 1 ? 3 : 4]); } }
// a coil of rope hung on a hook: loops hanging in the plane of the wall (seen face-on), lit on the right; the hook through the top
export function coil(img, cx, y, w = 10, h = 14) { for (let k = 0; k < 3; k++) { const rx = w / 2 - k * 1.2, ry = h / 2 - k * 0.6, cy = y + h / 2 + k * 0.4;
    for (let a = 0; a < 90; a++) { const t = a / 90 * Math.PI * 2, X = Math.round(cx + Math.cos(t) * rx - 0.5), Y = Math.round(cy + Math.sin(t) * ry - 0.5); img.px(X, Y, Math.cos(t) > 0.35 ? RB[3 - (k > 1 ? 1 : 0)] : Math.cos(t) < -0.4 ? RB[1] : RB[2]); } }
  for (let j = 0; j < 3; j++) img.px(cx - 1 + (j & 1), y + h - 1 + j, RB[2]); }

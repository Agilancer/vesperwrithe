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
// Two horns rise from a boss and sweep out, then curl in at the tip like a flame's tongue; each throws a lick outward two-thirds up. sz is
// the device's height (9..20); col(x, y, edge) paints a pixel (flat paint, incised stone, black on a banner); the boss is at (cx, yb).
export function flameHorns(img, cx, yb, sz, col) {
  const m = new Shape(img.w, img.h), s = sz / 14, W = (t) => Math.max(0.55, (2.0 - 1.7 * t) * s), pts = [[0.6, 0], [2.6, 2.2], [4.6, 5.4], [5.3, 8.8], [4.4, 11.6], [2.5, 14]];
  const curve = (t) => { const k = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1))), u = t * (pts.length - 1) - k, a = pts[k], b2 = pts[k + 1]; return [lerp(a[0], b2[0], u) * s, lerp(a[1], b2[1], u) * s]; };
  for (const side of [-1, 1]) { for (let q = 0; q <= 160; q++) { const t = q / 160, [px, py] = curve(t), w = W(t); for (let j = -Math.ceil(w); j <= Math.ceil(w); j++) for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) if (i * i + j * j <= w * w + 0.15) m.set(Math.round(cx + side * px + i - (side < 0 ? 1 : 0)), Math.round(yb - py + j), 1); }
    // the lick: a short tongue off the outer edge, two-thirds up, pointing up and out
    for (let q = 0; q <= 40; q++) { const t = q / 40, bx = 5.0 + 2.2 * t, by = 7.6 + 3.6 * t - t * t * 0.8, w = Math.max(0.5, 1.05 * (1 - t) * s); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i * i + j * j <= w * w + 0.1) m.set(Math.round(cx + side * bx * s + i - (side < 0 ? 1 : 0)), Math.round(yb - by * s + j), 1); } }
  // the boss: a short bar joining the horns at the foot
  for (let i = -Math.round(2 * s); i < Math.round(2 * s); i++) for (let j = 0; j < Math.max(1, Math.round(1.6 * s)); j++) m.set(cx + i, yb - j, 1);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (m.get(x, y)) { const e = !m.get(x - 1, y) ? 'l' : !m.get(x + 1, y) ? 'r' : !m.get(x, y - 1) ? 't' : !m.get(x, y + 1) ? 'b' : ''; col(x, y, e); }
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
export function scree(img, x, yb, w, h, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, R = o.R ?? ST, b = o.b ?? 2, prof = o.prof ?? ((u) => Math.pow(Math.sin(u * Math.PI), 0.7));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bx = 0, by = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const cx = gx + a, cy = gy + c, ox = (cx + H(cx, cy, seed)) * cs, oy = (cy + H(cx, cy, seed + 1)) * cs, d = Math.max(Math.abs(px - ox), Math.abs(py - oy) * 1.2) / cs; if (d < d1) { d2 = d1; d1 = d; bx = ox; by = oy; bh = H(cx, cy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bx, by, bh }; };
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 200, Y + 200), lx = (i + 200 - c.bx) / cs, ly = (Y + 200 - c.by) / cs; let tn = b + (c.bh < 0.3 ? -1 : c.bh > 0.75 ? 1 : 0);
      if (ly < -0.25) tn += 1; else if (lx > 0.3) tn += 1; else if (ly > 0.3 || lx < -0.35) tn -= 1; if (c.d2 - c.d1 < 0.16) tn = b - 2; if (j === 0) tn += 1;
      img.px(X, Y, o.warm && c.bh > 0.62 ? idx(CY, cl(tn, 0, 5)) : idx(R, cl(tn, 0, 6))); } } }

// ---------------------------------------------------------------- arms and gear
// a halberd standing blade up: an ash shaft (2 wide) from the foot yb up h px, iron langets, the head: a top spike, an axe blade to the
// right (cutting edge bright), a back fluke to the left. o.flip turns the axe to the left.
export function halberd(img, x, yb, h, o = {}) { const top = yb - h, f = o.flip ? -1 : 1, hy = top + 12;
  for (let j = top + 9; j < yb; j++) { img.px(x, j, WD[3]); img.px(x + 1, j, WD[4]); if (H(x, j >> 3, 4) > 0.8) img.px(x, j, WD[2]); }
  for (let j = yb - 3; j < yb; j++) { img.px(x, j, I[2]); img.px(x + 1, j, I[3]); }
  for (let j = hy; j < hy + 12; j++) { img.px(x - 1 + (f > 0 ? 0 : 3), j, I[2]); }
  // spike
  for (let j = 0; j < 10; j++) { const w2 = j < 3 ? 1 : 2; for (let i = 0; i < w2; i++) img.px(x + i, top + j, I[i === w2 - 1 ? (j < 4 ? 5 : 4) : 3]); }
  // axe blade: a broad crescent edge facing out, its neck on the shaft
  for (let j = 0; j < 10; j++) { const reach = j < 1 ? 3 : j < 8 ? 6 + (j > 2 && j < 6 ? 1 : 0) : 4 - (j - 8); for (let i = 1; i <= reach; i++) { const X = x + (f > 0 ? 1 + i : -i), edge = i === reach; img.px(X, hy - 1 + j, edge ? I[j < 5 ? 5 : 4] : I[i < 3 ? 2 : 3 + (j < 3 ? 1 : 0)]); } }
  // back fluke: a hooked spur curving up
  for (const [dx, dy] of [[1, 2], [2, 2], [3, 1], [4, 0], [4, -1]]) img.px(x + (f > 0 ? -dx : 1 + dx), hy + dy, I[dx > 2 ? 3 : 2]);
  img.px(x, hy - 2, I[4]); img.px(x + 1, hy - 2, I[5]); }
// a pavise: a tall standing shield of boards under gesso and paint, a raised spine down its middle, the corners of its top clipped, painted
// blood red with a black border and the flame horns. (x, y) its top left; o.wear chips (pale gesso), o.bolt a crossbow bolt stuck in it.
export function pavise(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, sp = Math.max(4, Math.round(w * 0.22)), s0 = Math.round((w - sp) / 2), F = o.R ?? CP, fb = o.b ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const clip = j < 3 && (i < 3 - j || i > w - 4 + j); if (clip) continue; let c, t = fb;
    const border = i < 2 || i >= w - 2 || j < 2 || j >= h - 3, spine = i >= s0 && i < s0 + sp;
    if (j >= h - 2) { c = idx(WD, 1 + (i > w - 4 ? 1 : 0)); img.px(x + i, y + j, c); continue; }
    if (border) { c = (o.border ?? DP)[i === w - 1 || j === 0 ? 2 : i >= w - 2 ? 2 : 1]; img.px(x + i, y + j, c); continue; }
    if (spine) { const u = (i - s0 + 0.5) / sp; t = fb + (u < 0.2 ? -1 : u > 0.62 ? 1 : 0) + (u > 0.85 ? 1 : 0); if (j === 2) t += 1; }
    else { t = fb + (i > s0 + sp ? 0 : -1); if (i === s0 - 1) t -= 1; if (i === s0 + sp) t += 0; if (j === 2) t += 1; }
    img.px(x + i, y + j, idx(F, cl(t, 0, 5))); }
  if (o.device !== false) flameHorns(img, x + Math.round(w / 2), y + Math.round(h * 0.52), o.dsz ?? Math.round(Math.min(w * 0.62, h * 0.38)), (X, Y, e) => { const onSpine = X >= x + s0 && X < x + s0 + sp; img.px(X, Y, e === 'r' || e === 't' ? (onSpine ? DP[2] : DP[1]) : DP[0]); });
  // a lower band: a black bar across under the device
  if (o.band !== false) for (let i = 2; i < w - 2; i++) for (let j = 0; j < 2; j++) img.px(x + i, y + Math.round(h * 0.72) + j, DP[j === 0 ? 1 : 0]);
  // wear: the paint chipped back to pale gesso at the edges and where the bearer's hand went
  for (let k = 0; k < (o.wear ?? 3); k++) { const ex = x + 2 + Math.floor(H(k, seed, 3) * (w - 6)), ey = y + 3 + Math.floor(H(k, seed, 5) * (h - 8)), ww = 2 + Math.floor(H(k, seed, 7) * 2);
    for (let i = 0; i < ww; i++) { over(img, ex + i, ey, HM[2]); if (i < ww - 1) over(img, ex + i, ey + 1, HM[1]); } }
  if (o.bolt) { const [bx, by] = o.bolt; for (let i = 0; i < 9; i++) img.px(bx - i, by + (i >> 2), i < 6 ? WD[3 + (i & 1)] : HM[3 - (i & 1)]); img.px(bx + 1, by, I[3]); img.px(bx, by - 1, DP[0]); } }
// a spoked cart wheel side-on: an iron tyre, felloe segments, n spokes (o.broken: indexes of snapped spokes), a nave with an iron band
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? 10, broke = new Set(o.broken ?? []), lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8, hub = o.hub ?? Math.max(3, Math.round(r * 0.26));
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.15), L = broke.has(k) ? 0.45 : 1; for (let s = hub; s <= (r - 4) * L + (L < 1 ? 0 : 1); s += 0.5) { const X = Math.round(cx + Math.cos(a) * s), Y = Math.round(cy + Math.sin(a) * s); img.px(X, Y, WD[2]); img.px(X + (Math.abs(Math.sin(a)) > 0.5 ? 1 : 0), Y + (Math.abs(Math.sin(a)) > 0.5 ? 0 : 1), WD[3]); }
    if (broke.has(k)) { const s = (r - 4); img.px(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), WD[1]); } }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y), ang = Math.atan2(y + 0.5 - cy, x + 0.5 - cx);
    if (d >= r - 1.5) img.px(x, y, I[cl(2 + (l > r * 0.45 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0), 0, 5)]);
    else if (d >= r - 4.2) { const seg = ((ang + Math.PI) / (Math.PI * 2) * (n / 2)) % 1; img.px(x, y, seg < 0.06 ? WD[0] : idx(WD, 2 + (l > r * 0.35 ? 1 : l < -r * 0.4 ? -1 : 0) + (d < r - 3.4 ? -1 : 0))); } }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > hub) continue; const l = lit(x, y);
    img.px(x, y, d < hub * 0.42 ? I[0] : d > hub - 1.2 ? I[cl(2 + (l > 0 ? 2 : 0), 0, 5)] : idx(WD, 2 + (l > 0 ? 1 : -1))); } }
// a hemp sack slumped on the ground: a tied neck, folds, seam; cx centre, yb foot; o.split spills meal from a slit
export function sack(img, cx, yb, w, h, o = {}) { const R = o.R ?? HM, b = o.b ?? 1, y0 = yb - h, lean = o.lean ?? 0;
  for (let j = 0; j < h; j++) { const t = j / (h - 1), neck = j < 4, hw = neck ? 1.6 + j * 0.5 : (w / 2) * (0.78 + 0.22 * Math.sin(Math.min(1, (t - 0.1) * 1.3) * Math.PI * 0.62)), off = Math.round(lean * (1 - t) * 3);
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u) * 0.8; if (j === 4) tn -= 1; if (j === h - 1) tn -= 1; if (!neck && (x - Math.round(cx - hw)) % 6 === 2 && j % 9 < 6 && j > 6) tn -= 1; if (j === 5 && !neck) tn += 1; img.px(x + off, y0 + j, idx(R, Math.round(tn))); } }
  for (let x = cx - 2; x <= cx + 1; x++) img.px(x + Math.round(lean * 3), y0 + 3, RB[1]); }
// a bed of dull coals in a fire vessel: lumps of black with a few ember clusters (carpet and flame darks, never a glow); returns the flame point
export function coals(img, cx, y, w, o = {}) { const n = Math.max(3, Math.round(w / 3));
  for (let k = 0; k < n; k++) { const lx = Math.round(cx - w / 2 + k * (w / n) + H(k, y, 3) * 1.5), lh = 2 + (Math.abs(k - n / 2) < n / 3 ? 1 : 0); for (let j = 0; j < lh; j++) for (let i = 0; i < 3; i++) img.px(lx + i, y - j, j === lh - 1 ? (H(k, i, 7) > 0.5 ? EA[2] : BK[2]) : BK[1]); }
  for (let k = 0; k < Math.max(2, n >> 1); k++) { const ex = Math.round(cx - w / 2 + 2 + H(k, y, 11) * (w - 5)); img.px(ex, y - 1, CP[1]); img.px(ex + 1, y - 1, FL[0]); if (k % 2 === 0) img.px(ex, y, CP[0]); }
  return [Math.round(cx), y - 3]; }

// Thorn Conservatory showpiece kit (the LARGE builder's helpers for lg_ and ex_ pieces; the other builders keep their own kits).
// The look (docs/briefs/art-conservatory.md): the castle's great glasshouses gone to thorn. Cast iron and glazing bars once painted WHITE,
// now a dirty lilac-grey flaking in 2..4 px clusters to black iron and rust; old horticultural glass, dim and GREEN (verdigris and leaf
// ramps), fogged by condensation, furred with algae at the foot of every pane, its lit edge a thin broken moon line; terracotta (firestone
// with a rust bloom), weathered deal, black-leaded cast iron for the stoves and pipes, slate for the cisterns, dull brass on fittings;
// and over everything the BRIAR: black-red canes (bark / rot) with small hooked thorns (bone tips), dark compound leaves and a few dull hips.
// ONE light, cold and green through the glass from the upper right: tops +2, east faces +1, west faces and feet -1, hard bands.
// Outline ink ENV.leaf[0], selective. Bodies stay under Straker's brightness (mean <= 80, p90 <= 130): white paint is held two steps
// down its ramp, its top value only on lit arrises. Fire is never baked as a glow: a flame's hot core is returned in `flames`.
// A piece never carries its own patch of wall. Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp };

// ---------------------------------------------------------------- ramps
export const DP = E.deep, ST = E.stone, IR = E.iron, BK = E.bark, WD = E.wood, GR = E.grass, LF = E.leaf, VG = E.verdigris, MS = E.mist, MO = E.moon,
  FL = E.flame, FS = E.firestone, BZ = E.bronze, GD = E.gold, EA = E.earth, WT = E.water, GL = E.glass, HL = E.hall;
export const BN = Z.bone, RT = Z.rot, RU = Z.rust, DT = Z.dirt, FB = Z.fleshB, RB = Z.ragB, NT = Z.flesh;
export const OL = LF[0];
// PW: the white paint, dimmed (2 the body, +1 east face, +2 lit top, +3 a glint, -1 west, -2 a crevice)
export const PW = [DP[1], ST[2], BN[0], FB[2], BN[1], BN[2]];
// GZ: old horticultural glass, green (2 the body); its glint is moon[0] in thin runs
export const GZ = [LF[1], LF[2], VG[0], LF[3], VG[1], VG[2]];
// TC: terracotta (3 the body)
export const TC = [FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]];
// CANE: briar (2 the body: rot black-red; +1 the lit side; +2 a crest on thick canes)
export const CANE = [BK[0], BK[1], RT[0], RT[1], RT[2]];
// LV: the briar's and ferns' dark leaves (2 the body)
export const LV = [LF[0], LF[1], LF[2], LF[3], GR[3], GR[4]];
// SL: slate (blue-black)
export const SL = [DP[1], IR[1], IR[2], ST[3], IR[3], ST[4]];
// DL: weathered deal (silvered grey-brown; 2 the body)
export const DL = [BK[1], RB[0], RB[1], RB[2], RB[3]];
// MH: dark-stained mahogany (2 the body)
export const MH = [BK[1], WD[1], WD[2], WD[3], WD[4]];
// LD: lead (3 the body)
export const LD = [DP[1], ST[1], ST[2], ST[3], ST[4], ST[5]];
// BR: dull brass
export const BR = [BZ[1], BZ[2], BZ[3], BZ[4], GD[2]];

export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- items
// a piece: fn(img) paints (keep 1 px free round it for the outline) and may return flame points; img._post runs after the outline (fire)
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); for (const f of img._post || []) f(); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// ---------------------------------------------------------------- pixels
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clr = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
export const line = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, typeof c === 'function' ? c(x + i, y + j, s / n) : c); } };
// a polyline sampled finely: fn(x, y, t, s, nx, ny, dx, dy); (nx, ny) the normal turned toward the light (up or east)
export function along(pts, fn, step = 0.5) { let s = 0; const L = []; for (let i = 0; i + 1 < pts.length; i++) L.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])); const tot = L.reduce((a, b) => a + b, 0) || 1;
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], l = L[i] || 1e-6, dx = (x1 - x0) / l, dy = (y1 - y0) / l; let nx = dy, ny = -dx; if (ny > 0.05 || (Math.abs(ny) <= 0.05 && nx < 0)) { nx = -nx; ny = -ny; }
    for (let d = 0; d < l; d += step) fn(x0 + dx * d, y0 + dy * d, (s + d) / tot, s + d, nx, ny, dx, dy); s += l; } }
// a smooth curve (Catmull-Rom) through points, as a dense polyline
export function spline(pts, n = 12) { if (pts.length < 3) return pts; const out = []; for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  for (let s = 0; s < n; s++) { const t = s / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(pts[pts.length - 1]); return out; }
export const sag = (x0, y0, x1, y1, dip, n = 16) => { const p = []; for (let i = 0; i <= n; i++) { const t = i / n; p.push([lerp(x0, x1, t), lerp(y0, y1, t) + 4 * dip * t * (1 - t)]); } return p; };
// step a colour along whichever master ramp it sits on
const RAMPS = [PW, GZ, TC, CANE, LV, SL, DL, MH, LD, BR, DP, ST, IR, BK, WD, GR, LF, VG, MS, FS, BZ, GD, EA, BN, RT, RU, DT, FB, RB, NT, MO, GL, WT, HL], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), d)); } }

// ---------------------------------------------------------------- solids
// a lit block: top +hi, east +1, foot -1, west -1
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0 && o.top !== false) t += o.hi ?? 2; else if (i === w - 1 && w > 1 && o.east !== false) t += o.rt ?? 1; if (j === h - 1 && h > 1 && o.foot !== false) t -= o.lo ?? 1; else if (i === 0 && w > 2 && o.west !== false) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a standing cylinder: banded across its width, lit top row, dark foot row
export function drum(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0 && o.top !== false) t += o.hi ?? 1; else if (j === h - 1 && h > 2 && o.foot !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// a lying cylinder (a pipe): banded down its height, the moon on its upper row
export const pipeTone = (v) => (v < 0.22 ? 1 : v < 0.48 ? 2 : v < 0.74 ? 0 : -1);
export function pipeH(img, x, y, w, d, R, b, o = {}) { for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) { let t = b + pipeTone((j + 0.5) / d); if (i === w - 1 && o.end) t += 1; img.px(x + i, y + j, idx(R, t)); } }
export function pipeV(img, x, y, d, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < d; i++) { let t = b + cylTone((i + 0.5) / d); if (j === 0 && o.top) t += 1; img.px(x + i, y + j, idx(R, t)); } }
// a turned profile about cx: prof [[y, halfWidth], ...] top down; banded round, lit where it widens downward, dark where it narrows
export function lathe(img, cx, prof, R, b, o = {}) { const y0 = prof[0][0], y1 = prof[prof.length - 1][0];
  const hwAt = (y) => { if (y < y0 || y > y1) return -1; for (let k = 0; k + 1 < prof.length; k++) { const [ya, ha] = prof[k], [yb, hb] = prof[k + 1]; if (y >= ya && y <= yb) { if (yb === ya) return Math.max(ha, hb); let t = (y - ya) / (yb - ya); if (o.smooth) t = t * t * (3 - 2 * t); return lerp(ha, hb, t); } } return -1; };
  const rows = []; for (let y = y0; y <= y1; y++) { let hw = hwAt(y + 0.5); if (y === y1) hw = hwAt(y1); rows.push(hw); }
  for (let y = y0; y <= y1; y++) { const hw = rows[y - y0]; if (hw <= 0) continue; const up = rows[y - y0 - 1] ?? -1, dn = rows[y - y0 + 1] ?? -1, sl = (dn < 0 ? hw : dn) - (up < 0 ? 0 : up);
    let v = 0; if (up < 0 || up < hw - 0.6) v = o.topHi ?? 2; else if (sl > 0.9) v = 2; else if (sl > 0.25) v = 1; else if (sl < -0.9) v = -2; else if (sl < -0.25) v = -1;
    if (dn >= 0 && dn < hw - 0.6 && v < 1) v = -1;
    const xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { const u = (x - xa + 0.5) / Math.max(1, xb - xa); let t = b + v;
      if (o.flat) { if (x === xb - 1 && xb - xa > 2) t += 1; else if (x === xa && xb - xa > 2) t -= 1; } else t += cylTone(u);
      if (o.tone) t += o.tone(x, y, u, v) || 0; img.px(x, y, idx(R, t)); } }
  return hwAt; }
// a member between two points, w thick, lit on its upper/east side
export function strut(img, x0, y0, x1, y1, w, R, b, o = {}) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, dx = (x1 - x0) / L, dy = (y1 - y0) / L; let nx = dy, ny = -dx; if (ny > 0.05 || (Math.abs(ny) <= 0.05 && nx < 0)) { nx = -nx; ny = -ny; }
  for (let y = Math.floor(Math.min(y0, y1) - w); y <= Math.ceil(Math.max(y0, y1) + w); y++) for (let x = Math.floor(Math.min(x0, x1) - w); x <= Math.ceil(Math.max(x0, x1) + w); x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0, al = px * dx + py * dy, ac = px * nx + py * ny; if (al < -0.2 || al > L + 0.2 || Math.abs(ac) > w / 2) continue;
    const v = (ac + w / 2) / w; img.px(x, y, idx(R, b + (w < 2 ? 0 : v > 0.66 ? 1 : v < 0.34 ? -1 : 0) + (o.tone ? o.tone(x, y, al / L) : 0))); } }
// a bolt or rivet head 2 x 2, lit upper right
export function bolt(img, x, y, R = IR, b = 3) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// rust bleeding down from an iron fixing over what is under it (a run 1..2 px wide, darkening as it goes)
export function rustRun(img, x, y, len, o = {}) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.6 ? (o.drift ?? 0) : 0), c = j < 2 ? RU[2] : j < len * 0.6 ? RU[1] : RU[0]; on(img, X, y + j, c); if (o.w2 !== false && j < Math.min(3, len - 1)) on(img, X + 1, y + j, j < 2 ? RU[1] : RU[0]); } }

// ---------------------------------------------------------------- white paint flaking off iron
const PWS = new Set(PW);
// flakes over every white-painted pixel of a rect: in 2..4 px clusters the paint is gone to bare black iron with a rust bloom at its heart;
// the paint's broken edge UNDER a flake catches the light (+1). Where water runs (o.wet: a column x range) the flakes run in a line.
export function flake(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, dens = o.dens ?? 0.12, cw = o.cw ?? 4, ch = o.ch ?? 3;
  for (let cy = y; cy < y + h; cy += ch) for (let cx = x - (Math.floor(cy / ch) % 2) * 2; cx < x + w; cx += cw) { if (H(cx, cy, seed) > dens) continue;
    const fw = 2 + Math.floor(H(cx, cy, seed + 1) * (cw - 1)), fh = 1 + Math.floor(H(cx, cy, seed + 2) * Math.min(2, ch)), ox = cx + Math.floor(H(cx, cy, seed + 3) * 2), oy = cy;
    let n = 0; for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) { const X = ox + i, Y = oy + j; if (X < x || X >= x + w || Y < y || Y >= y + h || !PWS.has(img.get(X, Y))) continue; if ((i === 0 || i === fw - 1) && j === fh - 1 && fh > 1) continue; n++; }
    if (n < 2) continue;
    for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) { const X = ox + i, Y = oy + j; if (X < x || X >= x + w || Y < y || Y >= y + h || !PWS.has(img.get(X, Y))) continue; if ((i === 0 || i === fw - 1) && j === fh - 1 && fh > 1) continue;
      img.px(X, Y, (i === 1 || i === 2) && j === 0 && fw > 2 && H(X, Y, seed + 5) > 0.4 ? RU[1] : IR[j === 0 ? 1 : 2]); }
    for (let i = 0; i < fw; i++) { const X = ox + i, Y = oy + fh; if (PWS.has(img.get(X, Y)) && X >= x && X < x + w && Y < y + h) img.px(X, Y, step(img.get(X, Y), 1)); } } }
// a cast-iron member painted white: box-lit, then flaked
export function painted(img, x, y, w, h, o = {}) { const b = o.b ?? 2; box(img, x, y, w, h, PW, b, o); if (o.flake !== false) flake(img, x, y, w, h, { seed: o.seed ?? (x * 7 + y), dens: o.dens ?? 0.1 }); }
// a round painted column shaft (banded), flaked
export function paintedCol(img, x, y, w, h, o = {}) { drum(img, x, y, w, h, PW, o.b ?? 2, { top: false, foot: false }); if (o.flake !== false) flake(img, x, y, w, h, { seed: o.seed ?? (x * 5 + y), dens: o.dens ?? 0.1 }); }

// ---------------------------------------------------------------- glass
// one pane of old glass at (x, y, w, h). Bands, not a gradient: a darker head under the bar, a body, an ALGAE film furred up from the
// foot (grass 1..2, its top edge ragged in 2 px steps), a FOG patch of condensation (mist 0) and condensation RUNS from the head (1 px
// wide, beaded at the end); a broken MOON line along the lit (east and top) edge; a reflection in the upper east (two short diagonal
// strokes, verdigris 2 with a moon core). o.behind(x, y) -> a colour seen through the glass (plants pressing dark) or 0;
// o.crack [cx, cy]: a star crack; o.hole: a polygon knocked out (transparent) with a lit jagged lip; o.algae 0..1 how far it climbs.
export function pane(img, x, y, w, h, o = {}) { const seed = o.seed ?? (x * 31 + y * 7), al = o.algae ?? 0.28, fog = o.fog ?? 0.5, sh = o.hole ? new Shape(img.w, img.h).poly(o.hole, 1) : null;
  const algTop = (i) => Math.round(h * (1 - al) + (H(Math.floor(i / 2), seed, 3) - 0.5) * 3 + Math.sin((i + seed) * 0.7) * 1.2);
  const fx = x + Math.round(w * (0.18 + 0.3 * H(seed, 1, 9))), fy = y + Math.round(h * (0.3 + 0.25 * H(seed, 2, 9))), frx = Math.max(2, w * 0.32), fry = Math.max(2, h * 0.2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (sh && sh.get(X, Y)) { img.px(X, Y, 0); continue; }
    let t = j < 2 ? 1 : 2; if (i === 0) t -= 1;
    const at = algTop(i); if (j >= at) t = j > at + 1 ? 2 : 3;
    const fogD = ((X - fx) / frx) ** 2 + ((Y - fy) / fry) ** 2 + (H(X >> 1, Y >> 1, seed + 4) - 0.5) * 0.5;
    let c = idx(GZ, t); if (j >= at) c = j === at ? GR[2] : (H(X >> 1, Y >> 1, seed + 6) > 0.7 ? GR[2] : GR[1]);
    else if (fogD < fog) c = fogD < fog * 0.45 ? MS[1] : MS[0];
    if (o.behind && j < at) { const b2 = o.behind(X, Y); if (b2) c = b2; }
    img.px(X, Y, c); }
  // runs of condensation from the head, beaded at their feet
  const nr = Math.max(1, Math.round(w / 7)); for (let k = 0; k < nr; k++) { const rx = x + 2 + Math.floor(H(k, seed, 11) * Math.max(1, w - 4)), len = 3 + Math.floor(H(k, seed, 12) * Math.min(10, h * 0.45)), ry = y + 2 + Math.floor(H(k, seed, 13) * 3);
    if (sh && sh.get(rx, ry)) continue; for (let j = 0; j < len; j++) if (!sh || !sh.get(rx, ry + j)) on(img, rx, ry + j, GZ[4]); on(img, rx, ry + len, GZ[5]); on(img, rx + 1, ry + len, GZ[4]); on(img, rx, ry + len + 1, GZ[3]); }
  // the reflection: one short diagonal stroke down-left from the upper east corner and a shorter one beside it (never a letter-like pair)
  if (o.glint !== false && w >= 7 && h >= 9) { const gx = x + w - 3, gy = y + 3, n = Math.min(5, h - 5); for (let s = 0; s < n; s++) { on(img, gx - s, gy + s, s < 2 ? MO[0] : GZ[5]); on(img, gx - s - 1, gy + s, GZ[4]); } for (let s = 0; s < 2; s++) on(img, gx - s - 3, gy + s + 4, GZ[5]); }
  // the lit edge: a broken moon line along the head and the top of the east edge
  if (o.edge !== false) { for (let j = 1; j < Math.min(h - 2, Math.round(h * 0.3)); j++) on(img, x + w - 1, y + j, GZ[5]); for (let i = Math.floor(w / 3); i < w - 1; i++) if (H(Math.floor(i / 3), seed, 16) > 0.4) on(img, x + i, y, i > w * 0.7 ? MO[0] : GZ[5]); }
  // a star crack: rays from a point, dark with a lit lip on their east
  if (o.crack) { const [cx, cy] = o.crack; for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + H(k, seed, 17), L = 3 + H(k, seed, 18) * (Math.min(w, h) * 0.55);
    for (let s = 0; s < L; s += 0.5) { const X = Math.round(cx + Math.cos(a) * s + Math.sin(s * 0.9 + k) * 0.6), Y = Math.round(cy + Math.sin(a) * s); if (X <= x || X >= x + w - 1 || Y <= y || Y >= y + h - 1) break; on(img, X, Y, LF[0]); if (img.a(X + 1, Y) && img.get(X + 1, Y) !== LF[0]) img.px(X + 1, Y, GZ[5]); } } on(img, cx, cy, MO[0]); }
  // the knocked-out hole's lip: the glass edge left in the frame catches the light where it faces up/east
  if (sh) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (sh.get(X, Y) || !img.a(X, Y)) continue; if (sh.get(X, Y - 1) || sh.get(X - 1, Y)) img.px(X, Y, H(X, Y, seed) > 0.4 ? MO[0] : GZ[5]); else if (sh.get(X, Y + 1) || sh.get(X + 1, Y)) img.px(X, Y, GZ[1]); } }
// a glazing bar (painted iron or timber sash bar) with a putty fillet each side
export function sashV(img, x, y, h, w = 3, o = {}) { for (let j = 0; j < h; j++) { for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(PW, (o.b ?? 2) + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); if (o.putty !== false) { on(img, x - 1, y + j, DT[2]); on(img, x + w, y + j, DT[2]); } } if (o.flake !== false) flake(img, x, y, w, h, { seed: x * 3 + y, dens: o.dens ?? 0.16, cw: 3, ch: 3 }); }
export function sashH(img, x, y, w, h = 3, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(PW, (o.b ?? 2) + (j === 0 ? 2 : j === h - 1 ? -1 : 0))); if (o.putty !== false) for (let i = 0; i < w; i++) on(img, x + i, y + h, DT[2]); if (o.flake !== false) flake(img, x, y, w, h, { seed: x + y * 3, dens: o.dens ?? 0.14, cw: 4, ch: 2 }); }

// ---------------------------------------------------------------- briar
// a briar cane along a curve: w 1..4 px, black-red (rot) with its lit side a step up and a crest on thick canes; hooked thorns every tp px,
// alternating sides, each a 2..3 px hook bent back toward the root, its tip pale (bone 1, the shadowed ones bone 0); o.leaves every lp px
// a compound leaf on a 1..2 px stalk; o.hips a few dull hips at the tips of side shoots. Returns the dense point list.
export function cane(img, pts0, w = 2, o = {}) { const pts = o.raw ? pts0 : spline(pts0, o.n ?? 10), seed = o.seed ?? 1, tp = o.tp ?? 8, R = o.R || CANE, b = o.b ?? 2, taper = o.taper ?? 0.35;
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  along(pts, (x, y, t, s, nx, ny) => { const ww = Math.max(1, w * (1 - taper * t)), node = ww >= 2.5 && (s % 13) < 0.6; for (let q = -(ww - 1) / 2; q <= (ww - 1) / 2 + 0.01; q += 0.5) { const X = Math.round(x + nx * q), Y = Math.round(y + ny * q), v = ww < 1.5 ? 0.6 : (q + (ww - 1) / 2) / Math.max(1, ww - 1);
    let tt = b + (v > 0.72 ? 1 : v < 0.28 ? -1 : 0); if (ww >= 2.8 && v > 0.86 && H(Math.floor(s / 5), 3, seed) > 0.72) tt = b + 2; if (node && v < 0.8) tt = b - 1;
    let c = idx(R, tt); if (o.bloom && ww >= 2.5 && v > 0.45 && v < 0.85 && H(Math.floor(s / 6), 5, seed) > 0.78) c = ST[2]; img.px(X, Y, c); } }, 0.3);
  if (o.thorns !== false) { let k = 0; along(pts, (x, y, t, s, nx, ny, dx, dy) => { if (s < (k + 0.5) * tp + H(k, seed, 7) * 2 || s > tot - 2) return; k++; const sd = k % 2 ? 1 : -1, ww = Math.max(1, w * (1 - taper * t)), r = ww / 2 + 0.5, lit = sd > 0, big = ww >= 2.8;
    const bx = Math.round(x + nx * sd * r), by = Math.round(y + ny * sd * r), tx = Math.round(x + nx * sd * (r + 1) - dx * 1.4), ty = Math.round(y + ny * sd * (r + 1) - dy * 1.4);
    if (!img.a(bx, by)) img.px(bx, by, lit ? R[3] : R[2]); if (big) { const cx2 = Math.round(x + nx * sd * r - dx * 1), cy2 = Math.round(y + ny * sd * r - dy * 1); if (!img.a(cx2, cy2)) img.px(cx2, cy2, lit ? R[3] : R[2]); const ux = Math.round(x + nx * sd * (r + 2) - dx * 2.6), uy = Math.round(y + ny * sd * (r + 2) - dy * 2.6); if (!img.a(tx, ty)) img.px(tx, ty, lit ? R[3] : R[2]); if (!img.a(ux, uy)) img.px(ux, uy, lit ? BN[0] : R[3]); }
    else if (!img.a(tx, ty)) img.px(tx, ty, lit ? BN[0] : R[3]); }, 0.3); }
  if (o.leaves) { let k = 0; along(pts, (x, y, t, s, nx, ny, dx, dy) => { if (s < (k + 0.6) * o.leaves || s > tot - 1) return; k++; if (t < (o.leafFrom ?? 0)) return; if (H(k, seed, 21) < (o.leafSkip ?? 0.15)) return; const sd = H(k, seed, 22) > 0.5 ? 1 : -1, d = (w / 2) + 2;
    leaf(img, Math.round(x + nx * sd * d + dx * 1.5), Math.round(y + ny * sd * d + dy * 1.5), { seed: seed * 13 + k, size: o.leafSize ?? (H(k, seed, 23) > 0.6 ? 2 : 1), dir: [nx * sd + dx * 0.6, ny * sd + dy * 0.6], b: o.leafB }); }, 0.3); }
  return pts; }
// a compound briar leaf: a terminal leaflet and one or two pairs, each a pointed oval rasterised along its own axis (never a stamp), dark
// green-black, its upper/east half a step lit, a single lit pixel on the lit edge of the bigger ones
export function leaflet(img, cx, cy, ux, uy, len, wid, b = 2) { const nx = -uy, ny = ux, sd = (ny < 0 || (ny === 0 && nx > 0)) ? 1 : -1;
  for (let y = Math.floor(cy - len); y <= Math.ceil(cy + len); y++) for (let x = Math.floor(cx - len); x <= Math.ceil(cx + len); x++) { const px = x + 0.5 - cx, py = y + 0.5 - cy, a = px * ux + py * uy, c = (px * nx + py * ny) * sd; const f = a / (len / 2); if (Math.abs(f) > 1) continue;
    const hw = (wid / 2) * Math.sqrt(Math.max(0, 1 - f * f)) * (f > 0 ? 1 - 0.35 * f : 1); if (Math.abs(c) > hw + 0.15) continue;
    let t = b + (c > 0.35 ? 1 : c < -0.35 ? -1 : 0); if (Math.abs(f) > 0.7) t = Math.min(t, b); img.px(x, y, idx(LV, t)); }
  if (len >= 4) { const X = Math.round(cx + nx * sd * (wid / 2 - 0.4) - ux * 0.5), Y = Math.round(cy + ny * sd * (wid / 2 - 0.4) - uy * 0.5); if (img.a(X, Y)) img.px(X, Y, idx(LV, b + 2)); } }
export function leaf(img, x, y, o = {}) { const seed = o.seed ?? 1, [ddx, ddy] = o.dir || [1, -0.5], L = Math.hypot(ddx, ddy) || 1, ux = ddx / L, uy = ddy / L, sz = o.size ?? 1, b = o.b ?? 2, big = sz >= 2;
  for (let s = 0; s < 2; s++) img.px(Math.round(x - ux * (1.5 - s)), Math.round(y - uy * (1.5 - s)), LV[1]);
  const len = big ? 5 : 4, wid = big ? 3 : 2.4; leaflet(img, x + ux * (len / 2 + 0.5), y + uy * (len / 2 + 0.5), ux, uy, len, wid, b);
  const ang = 0.95 + H(seed, 3, 5) * 0.3; for (const sd of [-1, 1]) { if (!big && H(seed, sd + 5, 4) < 0.3) continue; const ca = Math.cos(ang * sd), sa = Math.sin(ang * sd), vx = ux * ca - uy * sa, vy = ux * sa + uy * ca;
    leaflet(img, x - ux * 0.5 + vx * (len / 2 - 0.5), y - uy * 0.5 + vy * (len / 2 - 0.5), vx, vy, len - 1, wid - 0.4, b - (sd < 0 ? 1 : 0)); } }
// ---- a cane GROWN, not drawn with a compass (the critics' rule: from a crown or a break, taper 3 -> 1, curvature changing along it,
// crossing, ending in a tip; body bark 1-2 and rot 0-1, rot 2 only as broken 2-3 px crests on the upper-right side; 2 px hooked thorns
// at irregular spacing hooking back toward the root).
// growPath: from (x0, y0) heading a0 (screen radians, -PI/2 straight up), L long. It starts nearly straight (a springy rise) and bends
// ever more toward `side` (+1 east, -1 west) as its weight tells (c1 the early bend, c2 the late droop, both in half-turns, p how late
// the droop comes), with a small wander; o.kink [[s, rad]] a sudden turn at s (a break, a snag). Never more than about a half-turn and a
// bit, so it never closes on itself. Returns dense points (every 1.5 px).
export function growPath(x0, y0, a0, L, side, o = {}) { const c1 = o.c1 ?? 0.12, c2 = o.c2 ?? 0.7, p = o.p ?? 2.2, seed = o.seed ?? 1, wd = o.wander ?? 0.12, st = 1.5, pts = [[x0, y0]]; let x = x0, y = y0, kick = 0;
  for (let s = st; s <= L + 0.01; s += st) { const u = s / L; for (const [ks, ka] of o.kink || []) if (s >= ks && s - st < ks) kick += ka;
    const th = a0 + kick + side * Math.PI * (c1 * u + c2 * Math.pow(u, p)) + wd * Math.sin(s * 0.17 + seed * 2.3) * Math.min(1, s / 10) + wd * 0.6 * Math.sin(s * 0.41 + seed);
    x += Math.cos(th) * st; y += Math.sin(th) * st; pts.push([x, y]); }
  return pts; }
// grow: paint a cane along dense points pts (root first), w0 -> w1 wide. o.far: a cane deep in the mass (a step darker, no crests);
// o.thorns false to skip them; o.gap the mean thorn spacing; o.leaves the mean leaf spacing (from o.leafFrom of the way out); o.tip false
// for a cut or snapped end (no fresh tip). Returns samples [{ x, y, s, t, w, dx, dy }] every px (for branching from it).
export function grow(img, pts, o = {}) { const w0 = o.w0 ?? 3, w1 = o.w1 ?? 1, seed = o.seed ?? 1, far = !!o.far, out = [];
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  const W = (t) => w1 + (w0 - w1) * Math.pow(1 - t, o.tp ?? 0.85), lastS = { v: -1 };
  along(pts, (x, y, t, s, nx, ny, dx, dy) => { const ww = W(t); if (s - lastS.v >= 1) { out.push({ x, y, s, t, w: ww, dx, dy }); lastS.v = s; }
    const faceUR = nx * 0.6 - ny * 0.8, cl3 = H(Math.floor(s / 3), seed, 31), cl4 = H(Math.floor((s + 1) / 4), seed, 33);
    if (ww < 1.6) { let c = far ? (cl4 > 0.5 ? BK[1] : RT[0]) : faceUR > 0.25 && cl3 > 0.35 ? RT[1] : RT[0]; if (!far && o.tip !== false && s > tot - 2.2) c = RT[1]; img.px(Math.round(x), Math.round(y), c); return; }
    for (let q = -(ww - 1) / 2; q <= (ww - 1) / 2 + 0.01; q += 0.5) { const X = Math.round(x + nx * q), Y = Math.round(y + ny * q), v = (q + (ww - 1) / 2) / Math.max(1, ww - 1);
      let c; if (v < 0.3) c = far ? BK[0] : BK[1]; else if (v > 0.7) c = far ? (cl4 > 0.6 ? BK[2] : RT[0]) : cl4 > 0.78 ? BK[3] : RT[1]; else c = far ? BK[1] : cl4 > 0.5 ? BK[2] : RT[0];
      if (!far && ww >= 2.4 && v > 0.84 && faceUR > 0.35 && cl3 > 0.62) c = RT[2];
      img.px(X, Y, c); } }, 0.3);
  if (o.thorns !== false) { let next = 2 + H(1, seed, 41) * 4, k = 0, side = H(2, seed, 41) > 0.5 ? 1 : -1;
    along(pts, (x, y, t, s, nx, ny, dx, dy) => { if (s < next || s > tot - 3) return; const ww = W(t); k++; next = s + (o.gap ?? 6) * (0.55 + 0.9 * H(k, seed, 43)); if (ww < 1.3 || t > 0.93) return;
      side = H(k, seed, 45) > 0.25 ? -side : side; const r = ww / 2 + 0.5, bx = x + nx * side * r, by = y + ny * side * r, lit = nx * side * 0.6 - ny * side * 0.8 > 0;
      const X0 = Math.round(bx), Y0 = Math.round(by), X1 = Math.round(bx + nx * side * 1.0 - dx * 1.2), Y1 = Math.round(by + ny * side * 1.0 - dy * 1.2);
      img.px(X0, Y0, far ? BK[1] : lit ? RT[1] : RT[0]); if (X1 !== X0 || Y1 !== Y0) img.px(X1, Y1, far ? BK[2] : lit ? BN[0] : BK[3]); }, 0.3); }
  if (o.leaves) { let next = tot * (o.leafFrom ?? 0.35) + H(3, seed, 51) * o.leaves, k = 0;
    along(pts, (x, y, t, s, nx, ny, dx, dy) => { if (s < next || s > tot - 1) return; k++; next = s + o.leaves * (0.6 + 0.8 * H(k, seed, 53)); const sd = H(k, seed, 55) > 0.5 ? 1 : -1, d = W(t) / 2 + 2;
      leaf(img, Math.round(x + nx * sd * d + dx * 1.5), Math.round(y + ny * sd * d + dy * 1.5), { seed: seed * 13 + k, size: o.leafSize ?? (H(k, seed, 57) > 0.55 ? 2 : 1), dir: [nx * sd + dx * 0.7, ny * sd + dy * 0.7 + 0.25], b: o.leafB ?? (far ? 1 : 2) }); }, 0.3); }
  return out; }
// a lateral off a grown cane: from the parent's sample nearest s along it, turned `turn` rad off its heading (toward side), L long
export function branchOf(par, s, turn, L, side, o = {}) { const q = par.reduce((a, b) => (Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a), par[0]); const a0 = Math.atan2(q.dy, q.dx) + turn;
  return growPath(q.x, q.y, a0, L, side, o); }
// a dull hip (orange-red, never blood): 2 x 3, a dark calyx tip
export function hip(img, x, y) { img.px(x, y, RT[1]); img.px(x + 1, y, FS[4]); img.px(x, y + 1, FS[3]); img.px(x + 1, y + 1, FS[5]); img.px(x, y + 2, RT[1]); img.px(x + 1, y + 2, FS[3]); img.px(x + 1, y + 3, BK[1]); }
// a briar mass: n canes rising and arching from a root at (cx, yb), within a box rx x ry; o.hips how many hips
export function thicket(img, cx, yb, rx, ry, o = {}) { const seed = o.seed ?? 1, n = o.n ?? 7, out = [];
  for (let k = 0; k < n; k++) { const f = n === 1 ? 0 : k / (n - 1) * 2 - 1, lean = f * rx * (0.6 + 0.5 * H(k, seed, 1)), top = ry * (0.55 + 0.45 * H(k, seed, 2)) * (1 - Math.abs(f) * 0.35), arch = (H(k, seed, 3) - 0.5) * rx * 0.5;
    const pts = [[cx + f * 3, yb], [cx + f * 5 + lean * 0.25, yb - top * 0.45], [cx + lean * 0.75 + arch, yb - top], [cx + lean * 1.1 + arch * 1.3, yb - top * 0.72 + H(k, seed, 4) * top * 0.25]];
    out.push(cane(img, pts, k % 3 === 0 ? 3 : 2, { seed: seed * 7 + k, leaves: o.leaves ?? 7, tp: 5 + (k % 3) })); }
  for (let k = 0; k < (o.hips ?? 3); k++) { const p = out[(k * 3 + 1) % out.length]; const q = p[Math.floor(p.length * (0.75 + 0.2 * H(k, seed, 9)))]; if (q) hip(img, Math.round(q[0]) + 1, Math.round(q[1]) + 2); }
  return out; }

// ---------------------------------------------------------------- terracotta
// a clay pot side-on: a rolled rim band over a tapered body; algae green on its shaded foot, a salt bloom under the rim. kind: 'pot' (w ~ h),
// 'tom' (a long tom, narrow and tall), 'pan' (shallow, wide). Returns the soil line's y.
export function pot(img, cx, yb, w, h, o = {}) { const kind = o.kind ?? 'pot', rimH = kind === 'pan' ? 2 : h >= 10 ? 3 : 2, seed = o.seed ?? (cx * 3 + yb), b = o.b ?? 3, taper = kind === 'tom' ? 0.86 : kind === 'pan' ? 0.82 : 0.72;
  const top = yb - h, hwT = w / 2, hwB = (w / 2) * taper;
  for (let j = 0; j < h; j++) { const y = top + j, isRim = j < rimH, hw = isRim ? hwT : lerp(hwT - 1, hwB, (j - rimH) / Math.max(1, h - rimH - 1)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = b + cylTone(u); if (isRim && j === 0) t += 1; if (isRim && j === rimH - 1) t -= 1; if (!isRim && j === rimH) t -= 1; if (j === h - 1) t -= 1;
      let c = idx(TC, t);
      if (o.algae !== false && !isRim && j > h * 0.55 && u < 0.45 && H(x >> 1, y >> 1, seed) > 0.45) c = H(x, y >> 1, seed + 1) > 0.5 ? GR[1] : GR[2];
      if (!isRim && j > rimH && j < rimH + 3 && H(x >> 1, seed, 4) > 0.72 && u > 0.2) c = BN[0];
      img.px(x, y, c); } }
  if (o.soil !== false) { const x0 = Math.round(cx - hwT) + 1, x1 = Math.round(cx + hwT) - 1; for (let x = x0; x < x1; x++) img.px(x, top, H(x >> 1, seed, 6) > 0.6 ? DT[2] : DT[1]); }
  return top; }
// a fern: arching fronds from a crown at (cx, y); each frond a 1 px rachis with pinnae alternating along it, shortening to the tip,
// the upper pinnae lit. fronds: [[dx, dy] tip offsets], o.R its ramp (LV), o.b
export function fern(img, cx, y, fronds, o = {}) { const R = o.R || LV, b = o.b ?? 3, seed = o.seed ?? 1;
  fronds.forEach(([tx, ty], k) => { const mx = cx + tx * 0.45, my = y + ty * 0.85 - Math.abs(tx) * 0.25, pts = spline([[cx, y], [mx, my], [cx + tx, y + ty]], 10); let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    let n = 0; along(pts, (x, yy, t, s, nx, ny, dx, dy) => { img.px(Math.round(x), Math.round(yy), idx(R, b - 1)); if (s < 2 || s < n * 2) return; n = Math.ceil(s / 2); const len = Math.max(1, Math.round((o.pin ?? 4) * Math.sin(Math.min(1, t * 1.15) * Math.PI) + 0.3)), sd = n % 2 ? 1 : -1;
      for (let q = 1; q <= len; q++) { const X = Math.round(x + nx * sd * q + dx * q * 0.5), Y = Math.round(yy + ny * sd * q + dy * q * 0.5); img.px(X, Y, idx(R, b + (sd > 0 ? (q === len ? 2 : 1) : (q === len ? -1 : 0)) + (H(n, k, seed) > 0.8 ? -1 : 0))); } }, 0.4); }); }
// a heap of potting compost (dirt), lumpy, lit on its upper east, a few 2 px crumbs and grit
export function compost(img, x, yb, w, h, o = {}) { const seed = o.seed ?? 1; for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.max(1, Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.7) * (0.85 + 0.3 * H(i >> 1, seed, 3)))); for (let j = 0; j < th; j++) { const Y = yb - j; let t = 1; if (j === th - 1) t = u > 0.45 ? 3 : 2; else if (j === th - 2 && u > 0.55) t = 2; if (j === 0) t = 0; if (H(i >> 1, Y >> 1, seed + 5) > 0.8) t = Math.max(0, t - 1); img.px(x + i, Y, DT[t]); } }
  for (let k = 0; k < Math.max(1, w / 7); k++) { const cx = x + 2 + Math.floor(H(k, seed, 7) * (w - 4)), cy = yb - 1 - Math.floor(H(k, seed, 8) * Math.max(1, h - 3)); on(img, cx, cy, H(k, seed, 9) > 0.5 ? TC[3] : DT[3]); on(img, cx + 1, cy, H(k, seed, 9) > 0.5 ? TC[4] : DT[4]); } }

// ---------------------------------------------------------------- weathered deal: boards with grain along them and a few dark knots
export function plank(img, x, y, w, h, o = {}) { const R = o.R || DL, b = o.b ?? 2, seed = o.seed ?? (x + y * 3), vert = o.vert ?? h > w;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (vert) { if (i === w - 1 && w > 2) t += 1; else if (i === 0 && w > 2) t -= 1; if (j === 0 && o.top !== false) t += 1; } else { if (j === 0 && o.top !== false) t += o.hi ?? 2; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && o.end !== false && j > 0) t += 1; else if (i === 0 && o.end !== false && j > 0 && w > 3) t -= 1; } img.px(x + i, y + j, idx(R, t)); }
  const n = vert ? w : h, L = vert ? h : w; if (n >= 3) for (let c = 1; c < n - 1; c++) { let a = 1 + Math.floor(H(c, seed, 3) * 6); while (a < L - 2) { const len = 3 + Math.floor(H(a, c, seed) * 6); if (H(c, a, seed + 1) > 0.5) for (let k = 0; k < len && a + k < L - 1; k++) { if (vert) img.px(x + c, y + a + k, idx(R, b - 1)); else img.px(x + a + k, y + c, idx(R, b - 1)); } a += len + 5 + Math.floor(H(a, c, seed + 2) * 9); } }
  if (o.knot && L > 10) { const a = 3 + Math.floor(H(seed, 1, 5) * (L - 6)), c = Math.max(1, (n >> 1) - 1); if (vert) { img.px(x + c, y + a, idx(R, b - 2)); img.px(x + c + 1, y + a, idx(R, b - 1)); } else { img.px(x + a, y + c, idx(R, b - 2)); img.px(x + a + 1, y + c, idx(R, b - 1)); } } }

// ---------------------------------------------------------------- fire behind bars (painted after the outline: it reads as light)
// a bed of coke at (x..x+w, yb) with tongues of flame h tall in a firebox; only a 2 px core touches flame 3. Returns the hot core.
export function fire(img, x, yb, w, h, o = {}) { const seed = o.seed ?? 1, n = o.tongues ?? Math.max(2, Math.round(w / 5));
  const paint = () => { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; for (let j = 0; j < 2; j++) img.px(x + i, yb - j, j === 0 ? (H(i >> 1, seed, 2) > 0.5 ? FS[2] : DP[1]) : (H(i >> 1, seed, 3) > 0.45 ? FL[0] : FS[3])); }
    for (let k = 0; k < n; k++) { const tx = x + (k + 0.5) / n * w + (H(k, seed, 5) - 0.5) * 2, th = Math.max(3, Math.round(h * (0.55 + 0.45 * H(k, seed, 6)))), tw = 1.6 + H(k, seed, 7) * 0.8;
      for (let j = 0; j < th; j++) { const v = j / th, hw = tw * (v < 0.3 ? 1 : Math.pow((1 - v) / 0.7, 1.2)), ox = Math.sin(v * 4 + k) * 0.8 * v; for (let X = Math.round(tx + ox - hw); X <= Math.round(tx + ox + hw - 0.01); X++) { const uu = Math.abs(X + 0.5 - tx - ox) / Math.max(0.5, hw); img.px(X, yb - 2 - j, v > 0.66 || uu > 0.7 ? FL[0] : v < 0.4 && uu < 0.4 ? FL[2] : FL[1]); } } }
    const c0 = Math.round(x + w / 2); img.px(c0, yb - 2, FL[3]); img.px(c0 + 1, yb - 2, FL[3]); img.px(c0, yb - 3, FL[2]); };
  (img._post ||= []).push(paint); return [Math.round(x + w / 2), yb - 3]; }
// a small lamp flame on a wick (inside a chimney): 2 px wide, core flame 3, tip flame 1. Painted after the outline. Returns its core.
export function wickFlame(img, cx, yb, h = 5) { (img._post ||= []).push(() => { for (let j = 0; j < h; j++) { const v = j / h, c = v < 0.3 ? FL[3] : v < 0.7 ? FL[2] : FL[1]; img.px(cx, yb - j, c); if (j > 0 && j < h - 1) img.px(cx + 1, yb - j, v < 0.5 ? FL[2] : FL[1]); } img.px(cx, yb + 1, FL[0]); }); return [cx, yb - 1]; }

// ---------------------------------------------------------------- a gauge dial seen face-on: a brass bezel, a dulled face, ticks, a needle
export function dial(img, cx, cy, r, o = {}) { for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r + 0.5) continue; const lit = (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
    img.px(x, y, d > r - 1 ? idx(BR, lit > 0.5 ? 3 : lit > -0.5 ? 2 : 0) : (o.face ?? (d < r - 2.5 && lit > 0 ? BN[1] : BN[0]))); }
  for (const a of [-2.4, -1.57, -0.7]) { const X = Math.round(cx + Math.cos(a) * (r - 1.6)), Y = Math.round(cy + Math.sin(a) * (r - 1.6)); img.px(X, Y, DP[2]); }
  const na = o.needle ?? -0.9; for (let s = 0; s < r - 1; s += 0.5) img.px(Math.round(cx - 0.5 + Math.cos(na) * s), Math.round(cy - 0.5 + Math.sin(na) * s), DP[1]); img.px(Math.round(cx - 0.5), Math.round(cy - 0.5), RT[1]); }

// ---------------------------------------------------------------- a gate bell (the castle's device): a small bronze bell, crown loop, lip
export function bellSmall(img, cx, y, h = 9, o = {}) { const w = o.w ?? h; const prof = (v) => { const hw = w / 2; return v < 0.14 ? hw * (0.45 + v * 1.8) : v < 0.66 ? hw * (0.7 + (v - 0.14) * 0.3) : hw * (0.86 + Math.pow((v - 0.66) / 0.34, 1.6) * 0.14); };
  for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, hw = prof(v), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { const u = (x + 0.5 - x0) / (x1 - x0); let t = 3 + cylTone(u); if (j === 0) t += 1; if (j === h - 1) t -= 1; else if (j === h - 2) t += 1; if (j === Math.round(h * 0.38)) t -= 1; img.px(x, y + j, idx(BZ, t)); } }
  img.px(cx - 1, y - 1, BZ[3]); img.px(cx, y - 2, BZ[4]); img.px(cx + 1, y - 1, BZ[5]); img.px(cx, y - 1, DP[1]);
  if (o.clapper !== false) { img.px(cx, y + h, IR[2]); img.px(cx, y + h + 1, IR[3]); } }

// set a finished sprite into a bigger picture; its flames join fl shifted
export function put(img, r, x, y, fl) { const im = r.img || r; img.blit(im, x, y); if (fl && r.flames) for (const [fx, fy] of r.flames) fl.push([fx + x, fy + y]); return im; }

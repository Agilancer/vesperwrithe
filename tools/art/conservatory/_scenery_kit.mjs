// Thorn Conservatory FLOOR-prop kit (the FLOOR builder's helpers for the sf_ pieces; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-conservatory.md): the castle's great glasshouses gone to thorn. TERRACOTTA (firestone, rust) with salt bloom
// and algae at the foot; CAST IRON once painted white (fleshB / bone) flaking to iron and rust; ZINC (iron / mist), LEAD (helm), BRASS
// (bronze); GLASS held dim (glass 0..2, mist) with thin moon lines on lit edges only; slatted deal staging silvered and green-stained;
// plants drawn as the plants they are (leaf shapes, how they grow, what they stand in) in grass / leaf; nettles in Z.flesh; BRIAR as
// black-red canes (bark / rot) with small hooked bone thorns that hook BACK down the cane, dark leaves, hips small and dull and never low.
// One light, cold and green, from the UPPER RIGHT: tops +2, right faces +1, left faces and feet -1, hard bands. Outline ink ENV.leaf[0],
// selective. Texture in 2..4 px clusters placed with intent (where water runs, where hands touch, where feet scuff), never single-pixel
// noise. Brightness held to the run's yardstick (Straker mean 57, p90 97: a prop body keeps its mean <= 80 and p90 <= 130).
// Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp };

export const GR = E.grass, LF = E.leaf, BK = E.bark, I = E.iron, ST = E.stone, DP = E.deep, WD = E.wood, FS = E.firestone, BZ = E.bronze,
  GL = E.glass, MS = E.mist, MO = E.moon, EA = E.earth, CPP = E.carpetPool, BL = E.blood, PL = E.pool, WT = E.water, VG = E.verdigris,
  CRM = E.creamH, MB = E.marble, HL = E.hall, LM = E.limeH;
export const NT0 = Z.flesh, RT = Z.rot, BN = Z.bone, FB = Z.fleshB, RU = Z.rust, DT = Z.dirt, RB = Z.ragB, RG = Z.rag, HM = Z.helm, HR = Z.hair,
  GB = Z.gambeson, BT = Z.boot;
export const OL = LF[0];

// ---------------------------------------------------------------- the area's materials as ramps (every colour on a master ramp)
export const TC = [FS[1], FS[2], FS[3], FS[4], FS[5], RU[3]];            // terracotta, fresh: body 3 (84), lit 4, rim crown 5
export const TO = [EA[1], RU[0], RU[1], RU[2], RU[3], RU[4]];             // terracotta, old and brown: body 2 (55), lit 3, crown 4
export const WP = [DP[2], FB[0], FB[1], FB[2], BN[1], BN[2]];            // white paint on iron, in the green gloom: body 2..3, edges 4
export const ZN = [I[0], I[1], I[2], MS[1], I[3], MS[2], I[4]];          // galvanised zinc: body 3..4
export const LD = [DP[1], HM[0], HM[1], ST[3], HM[2], HM[3]];            // cast lead: body 2..3, a dull blue-grey
export const DL = [BK[1], BK[2], BK[3], BK[4], GB[1], GB[2]];            // weathered deal (staging, frames), silvered: body 2..3
export const BC = [BK[0], BK[1], RT[0], RT[1], RT[2]];                    // briar cane, black-red: body 2..3, lit 4
export const GN = [LF[1], LF[2], GR[2], GR[3], GR[4], GR[5]];            // leaf green: body 2..3, lit 4, a crest 5
export const DK = [LF[0], LF[1], LF[2], GR[2], GR[3], GR[4]];            // briar's dark leaves: body 2, lit 3
export const NT = [LF[1], NT0[0], NT0[1], NT0[2], NT0[3]];               // nettle grey-green: body 2, lit 3
export const SO = [EA[1], EA[2], DT[1], DT[2], DT[3], DT[4]];            // loam and compost: body 2..3
export const GS = [GL[0], GL[1], MS[1], GL[2], MS[2]];                   // horticultural glass, dim: body 1..2
export const RUB = [DP[0], DP[1], HR[0], HR[1], HR[2]];                  // black rubber hose
export const BMB = [RB[0], RB[1], RB[2], RB[3], CRM[1]];                 // bamboo cane: body 2, lit 3
export const SLV = [DP[2], FB[0], FB[1], ST[4], FB[2]];                  // silvered dead wood: body 2..3
export const PALM = [LF[1], LF[2], VG[0], VG[1], VG[2], GR[4]];          // the palms' blue-green: body 3, lit 4
export const CORK = [EA[1], DT[1], Z.fleshC[1], DT[3], Z.fleshC[2], Z.fleshC[3]]; // cork bark: body 2..3

export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const tp = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// the direction the light comes FROM (upper right), in screen space
const LX = 0.6, LY = -0.8;

// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may
// return flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (o && o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });

// part-map styles for render()
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }

// ---------------------------------------------------------------- curves
// a Catmull-Rom spline through pts, sampled finely: [{ x, y, tx, ty, t (0..1 along its length), s (px along it) }]
export function spline(pts, step = 0.3) {
  const raw = [];
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); raw.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  raw.push([...pts[pts.length - 1]]);
  const L = [0]; for (let i = 1; i < raw.length; i++) L.push(L[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1])); const T = L[L.length - 1] || 1;
  return raw.map((p, i) => { const a = raw[Math.max(0, i - 1)], b = raw[Math.min(raw.length - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; return { x: p[0], y: p[1], tx: tx / l, ty: ty / l, t: L[i] / T, s: L[i] }; });
}
// a one-pixel curve with no doubled corners (pixel-perfect): col(t, k, sample) -> colour (or 0 to skip). Returns the pixels [[x, y, t]]
export function stroke(img, pts, col, o = {}) {
  const S = spline(pts, 0.2), P = [];
  for (const s of S) { const x = Math.floor(s.x), y = Math.floor(s.y), q = P[P.length - 1]; if (q && q[0] === x && q[1] === y) continue; P.push([x, y, s.t, s]); }
  for (let i = 1; i + 1 < P.length; i++) { const a = P[i - 1], c = P[i + 1]; if (Math.abs(a[0] - c[0]) === 1 && Math.abs(a[1] - c[1]) === 1) { P.splice(i, 1); i--; } }
  const from = o.from ?? 0, to = o.to ?? 1;
  P.forEach((p, k) => { if (p[2] < from || p[2] > to) return; const c = typeof col === 'function' ? col(p[2], k, p[3]) : col; if (c) img.px(p[0], p[1], c); });
  return P;
}
// a ribbon along a curve: width wfn(t) px, colour col(t, u, lit, sample) where u runs -1..1 across it and lit is how much that side faces the
// light (-1..1). Thin ribbons (under 1.3 px) fall back to the pixel-perfect stroke.
export function ribbon(img, pts, wfn, col, o = {}) {
  const S = spline(pts, 0.25), done = new Set();
  for (const s of S) { const w = typeof wfn === 'function' ? wfn(s.t) : wfn; if (w <= 0) continue; const nx = -s.ty, ny = s.tx, hw = w / 2;
    const steps = Math.max(1, Math.ceil(w * 2.2));
    for (let k = 0; k <= steps; k++) { const off = -hw + (w * k) / steps, x = Math.floor(s.x + nx * off), y = Math.floor(s.y + ny * off), key = y * 4096 + x;
      if (o.once && done.has(key)) continue; done.add(key);
      const u = hw > 0 ? off / hw : 0, sd = u < 0 ? -1 : 1, lit = (nx * sd) * LX + (ny * sd) * LY; const c = col(s.t, u, lit, s); if (c) img.px(x, y, c); } }
  return S;
}

// ---------------------------------------------------------------- leaves
// width profiles of leaf blades, t 0..1 from the stalk to the tip
export const LEAFW = {
  lance: (t) => Math.pow(t < 0.32 ? Math.sin((t / 0.32) * Math.PI / 2) : Math.cos(((t - 0.32) / 0.68) * Math.PI / 2), 0.75),
  ovate: (t) => Math.pow(Math.sin(Math.PI * Math.pow(t, 0.7)), 0.8),
  strap: (t) => (t < 0.08 ? 0.5 + t * 6 : t < 0.78 ? 1 : Math.max(0, (1 - t) / 0.22)),
  paddle: (t) => (t < 0.1 ? t * 10 : t < 0.86 ? 1 : Math.max(0, (1 - t) / 0.14) * 0.9 + 0.1),
  grass: (t) => Math.max(0, 1 - t * 0.85),
};
// a leaf blade along pts: max width w, ramp R, body tone b. The half that faces the light is a step up, the far half a step down, a midrib
// line down its middle (o.rib: tone offset or false); o.tip darkens the last part (a drying tip); o.tear(t) -> true leaves a gap row
export function blade(img, pts, w, R, b, o = {}) { const prof = typeof o.shape === 'function' ? o.shape : LEAFW[o.shape || 'lance'], rib = o.rib ?? (w >= 3 ? 0 : false);
  return ribbon(img, pts, (t) => w * prof(t), (t, u, lit, s) => {
    if (o.tear && Math.abs(u) > 0.28 && o.tear(t, u, s)) return 0;
    let tn = b + (lit > 0.25 ? 1 : lit < -0.3 ? -1 : 0);
    if (rib !== false && Math.abs(u) < 0.3 && t > 0.04 && t < 0.92) tn = b + rib + (lit > 0 ? 0 : 0);
    if (o.edge && Math.abs(u) > 0.8 && lit > 0.25) tn += o.edge;
    if (o.tip && t > 1 - o.tip) return o.tipR ? idx(o.tipR, (o.tipB ?? 2) + (lit > 0.25 ? 1 : 0)) : idx(R, tn - 1);
    return idx(R, tn); });
}
// a fan (palmate) leaf of a palm, seen face-on: the blade a pleated half-disc about (hx, hy) between the angles a0..a1 (screen radians,
// -PI/2 is straight up), radius r; the outer part split into ribs whose tips droop with their weight. Pleats alternate lit and shade.
export function fanLeaf(img, hx, hy, a0, a1, r, R, b, o = {}) { const n = o.n ?? Math.max(5, Math.round((a1 - a0) * r / 2.4)), solid = o.solid ?? 0.6, da = (a1 - a0) / n, sx = o.sx ?? 1, sy = o.sy ?? 1;
  for (let y = Math.floor(hy - r * sy); y <= Math.ceil(hy + r * sy); y++) for (let x = Math.floor(hx - r * sx); x <= Math.ceil(hx + r * sx); x++) {
    const dx = (x + 0.5 - hx) / sx, dy = (y + 0.5 - hy) / sy, d = Math.hypot(dx, dy); if (d > r * solid || d < 0.5) continue; let a = Math.atan2(dy, dx); if (a < a0 - 0.02 && a + 2 * Math.PI > a1 + 0.02) continue; if (a < a0 - 0.02) a += 2 * Math.PI; if (a > a1 + 0.02) continue;
    const k = Math.floor((a - a0) / da), f = ((a - a0) / da) - k, side = Math.cos(a0 + (k + 0.5) * da) * LX + Math.sin(a0 + (k + 0.5) * da) * LY;
    let tn = b + (f < 0.5 ? (side > -0.2 ? 1 : 0) : (side > 0.3 ? 0 : -1)); if (d > r * solid - 1.2 && f > 0.6) tn -= 1; if (d < 2.2) tn = b + 1; img.px(x, y, idx(R, tn)); }
  for (let k = 0; k < n; k++) { const a = a0 + (k + 0.5) * da, ca = Math.cos(a), sa = Math.sin(a), r0 = r * solid - 1, droop = (o.droop ?? 0.35) * r * (0.6 + 0.4 * Math.abs(ca)) * (sa > 0.3 ? 0.4 : 1), len = r * (0.9 + 0.1 * H(k, o.seed ?? 1, 3));
    const P = (rr, dd) => [hx + ca * rr * sx, hy + sa * rr * sy + dd];
    const side = ca * LX + sa * LY; stroke(img, [P(r0, 0), P(r0 + (len - r0) * 0.5, droop * 0.25), P(len * 0.98, droop)], (t) => idx(R, b + (k % 2 ? (side > -0.2 ? 1 : 0) : (side > 0.3 ? 0 : -1)) - (t > 0.82 ? 1 : 0))); }
}
// cut tears into a leaf already drawn from samples S (as ribbon() returns): at arc positions `at` (px from the stalk) on side sd (-1 or 1),
// from depth x the half-width out past the edge, along a line leaning `lean` rad toward the tip (the way a banana's veins run)
export function tearCut(img, S, w, at, o = {}) { const prof = o.prof || LEAFW.paddle, lean = o.lean ?? 0.45;
  for (const [s0, sd, depth] of at) { const s = S.find((q) => q.s >= s0); if (!s) continue; const hw = (w * prof(s.t)) / 2, nx = -s.ty * sd, ny = s.tx * sd, dx = nx * Math.cos(lean) + s.tx * Math.sin(lean), dy = ny * Math.cos(lean) + s.ty * Math.sin(lean);
    for (let r = hw * depth; r <= hw / Math.cos(lean) + 1.5; r += 0.4) img.px(Math.floor(s.x + dx * r), Math.floor(s.y + dy * r), 0); } }
// a broad leaf with a pale midrib and fine parallel veins running out to the edge (lit half only), torn: banana, canna
export function broadLeaf(img, pts, w, R, b, o = {}) { const prof = o.prof || LEAFW.paddle, vg = o.vein ?? 3;
  const S = ribbon(img, pts, (t) => w * prof(t), (t, u, lit, s) => { const hw = (w * prof(t)) / 2; let tn = b + (lit > 0.25 ? 1 : lit < -0.3 ? -1 : 0);
    if (vg && lit > 0.25 && Math.abs(u) > 0.22 && ((s.s - Math.abs(u) * hw * 0.55) % vg + vg) % vg < 0.9) tn -= 1;
    if (Math.abs(u) < 0.18 && t < 0.95) tn = b + (o.rib ?? 1);
    if (o.tip && t > 1 - o.tip) return idx(o.tipR || R, (o.tipB ?? b) + (lit > 0.25 ? 1 : 0) - (t > 1 - o.tip * 0.4 ? 1 : 0));
    if (o.brown && Math.abs(u) > 0.82 && o.brown(t, s)) return idx(o.tipR || R, (o.tipB ?? b));
    return idx(R, tn); });
  if (o.tears) tearCut(img, S, w, o.tears, { prof, lean: o.lean });
  return S; }
// a pinnate frond: a rachis along pts with pinnae paired down both sides, each a short stroke leaning toward the tip.
// o.len(t) pinna length, o.gap spacing in px, o.ang angle off the rachis (rad), o.droop how far the pinna tips bend down
export function frond(img, pts, R, b, o = {}) { const S = spline(pts, 0.25), gap = o.gap ?? 1.6, ang = o.ang ?? 0.9, lenf = o.len || ((t) => 5 * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95))), w = o.w ?? 1;
  let next = o.start ?? 2;
  for (const s of S) { if (s.s < next) continue; next = s.s + gap; const L = lenf(s.t); if (L < 0.8) continue;
    for (const sd of [-1, 1]) { const ca = Math.cos(ang * sd), sa = Math.sin(ang * sd), dx = s.tx * ca - s.ty * sa, dy = s.tx * sa + s.ty * ca, lit = -sd * (s.ty * LX - s.tx * LY) > 0;
      const dr = (o.droop ?? 0.3) * L, ex = s.x + dx * L, ey = s.y + dy * L + dr, mx = s.x + dx * L * 0.55, my = s.y + dy * L * 0.55 + dr * 0.3;
      const tn = b + (lit ? 1 : -1) * (o.contrast ?? 1);
      if (w > 1 && L > 2.5) ribbon(img, [[s.x, s.y], [mx, my], [ex, ey]], (t) => w * Math.sin(Math.PI * Math.min(1, 0.25 + t * 0.85)), () => idx(R, tn));
      else stroke(img, [[s.x, s.y], [mx, my], [ex, ey]], () => idx(R, tn)); } }
  if (o.rachis !== false) stroke(img, pts, () => idx(o.rR || R, o.rb ?? b + 1));
  return S;
}
// a briar cane: a tapering stroke w0 -> w1 wide, black-red, lit on its upper right, with small thorns every `gap` px that hook BACK
// toward the root (rose thorns hook down the cane); returns the samples
export function cane(img, pts, w0 = 2, w1 = 1, o = {}) { const R = o.R || BC, b = o.b ?? 2, gap = o.gap ?? 6, TH = o.TH || [BN[0], BN[1]];
  const S = w0 <= 1.2 && w1 <= 1.2 ? null : ribbon(img, pts, (t) => lerp(w0, w1, t), (t, u, lit) => idx(R, b + (lit > 0.2 ? 1 : lit < -0.4 ? -1 : 0)));
  const SS = S || spline(pts, 0.25); if (!S) stroke(img, pts, (t, k, s) => idx(R, b + ((-s.ty) * LX + (s.tx) * LY > 0 ? 1 : 0)));
  if (o.thorns === false) return SS;
  let next = o.first ?? 3, side = o.side ?? 1, k = 0;
  for (const s of SS) { if (s.s < next) continue; next = s.s + gap + (H(k, o.seed ?? 1, 2) > 0.6 ? 1 : 0); k++;
    if (s.t > (o.thornTo ?? 0.95)) break; const w = lerp(w0, w1, s.t), nx = -s.ty * side, ny = s.tx * side, r = w / 2 + 0.6, litSide = nx * LX + ny * LY > 0.1;
    const bx = Math.floor(s.x + nx * r), by = Math.floor(s.y + ny * r), tx = Math.floor(s.x + nx * (r + 1.1) - s.tx * 1.0), ty = Math.floor(s.y + ny * (r + 1.1) - s.ty * 1.0);
    if (!(o.noUp && ny < -0.7)) { img.px(bx, by, litSide ? TH[0] : RT[2]); if (tx !== bx || ty !== by) img.px(tx, ty, litSide ? TH[1] : TH[0]); }
    side = -side; }
  return SS; }
// a briar or bramble leaf: a short stalk from (x, y) along ang (rad), leaflets in pairs along it and one at the tip, each a small separate
// lens (a dark gap between them), lit on its upper right. n 3 or 5 (bramble: five held like a hand, o.palm)
export function briarLeaf(img, x, y, ang, s = 1, o = {}) { const R = o.R || DK, b = o.b ?? 2, n = o.n ?? 5, ca = Math.cos(ang), sa = Math.sin(ang), L = (n >= 5 ? 4.2 : 2.6) * s;
  stroke(img, [[x, y], [x + ca * L, y + sa * L]], () => idx(R, b - 1));
  const lf = (px, py, a, l, w) => blade(img, [[px, py], [px + Math.cos(a) * l * 0.55, py + Math.sin(a) * l * 0.55 + 0.2], [px + Math.cos(a) * l, py + Math.sin(a) * l + 0.4]], w, R, b, { shape: 'ovate', rib: false });
  const pairs = n >= 5 ? [1.4, 3.0] : [1.6]; for (const d of pairs) for (const sd of [-1, 1]) { const a = ang + sd * (o.palm ? 1.25 : 1.0); lf(x + ca * d, y + sa * d, a, 2.8 * s, 1.9 * s); }
  lf(x + ca * L, y + sa * L, ang, 3.2 * s, 2.1 * s); }
// ---------------------------------------------------------------- terracotta
// a turned terracotta pot, side-on: a rim band (rh rows, 1 px proud each side), a body tapering to the foot; cx centre, yb foot row.
// o.R ramp (TC fresh, TO old), o.b body tone; o.bloom salt bloom clusters by the rim and foot; o.algae green at the shaded foot;
// o.chip [x offsets] rim chips; o.crack x offset of a crack down from the rim. Returns the shape (part 1 rim, 2 body)
export function pot(img, cx, yb, w, h, o = {}) { const R = o.R || TC, b = o.b ?? 2, rh = o.rh ?? Math.max(2, Math.round(h * 0.18)), top = yb - h + 1, taper = o.taper ?? Math.max(1, w * 0.16);
  const sh = new Shape(img.w, img.h);
  sh.turn(cx, [[top + rh, w / 2 - 1], [yb, w / 2 - 1 - taper]], 2); sh.rect(Math.round(cx - w / 2), top, w, rh, 1);
  render(img, sh, { 1: { R, b: b, mode: 'box', hi: 1, lo: 0 }, 2: { R, b, mode: 'cyl', hi: 0, lo: 1 } });
  // the rim casts a shadow row on the body under it, darker at the lip's under-edge
  for (let x = 0; x < img.w; x++) if (sh.get(x, top + rh) === 2) img.px(x, top + rh, idx(R, b - 1 + (sh.get(x + 2, top + rh) === 2 ? 0 : 0)));
  const x0 = Math.round(cx - w / 2), seed = o.seed ?? 1;
  if (o.bloom) for (let k = 0; k < o.bloom; k++) { const bxp = x0 + 2 + Math.floor(H(k, seed, 5) * (w - 6)), byp = H(k, seed, 6) > 0.5 ? top + rh + 1 : yb - 2 - Math.floor(H(k, seed, 7) * 3), n = 2 + Math.floor(H(k, seed, 8) * 2);
    for (let i = 0; i < n; i++) { on(img, bxp + i, byp, FB[1]); if (i > 0 && i < n - 1 && H(i, k, seed) > 0.4) on(img, bxp + i, byp + 1, FB[0]); } }
  if (o.algae) for (let x = x0; x < x0 + w; x++) { const u = (x - x0) / w; if (u > o.algae) continue; const n = 1 + Math.floor(H(x >> 1, seed, 9) * 3 * (1 - u / o.algae)); for (let j = 0; j < n; j++) on(img, x, yb - j, j === n - 1 ? GR[2] : GR[1]); }
  for (const c of o.chip || []) { const X = x0 + c; img.px(X, top, 0); img.px(X + 1, top, 0); on(img, X, top + 1, idx(R, b - 1)); on(img, X + 1, top + 1, idx(R, b)); }
  if (o.crack != null) { let X = x0 + o.crack; for (let j = 0; j < (o.crackLen ?? Math.round(h * 0.6)); j++) { if (H(j, seed, 11) > 0.62) X += H(j, seed, 12) > 0.5 ? 1 : -1; on(img, X, top + j, idx(R, 0)); on(img, X + 1, top + j, idx(R, b + 1)); } }
  return sh; }
// a terracotta shard (a curved bit of pot wall), lying: x, y top-left, len long, curve up (convex) or down; lit rim on top
export function shard(img, x, y, len, o = {}) { const R = o.R || TC, b = o.b ?? 3, th = o.th ?? 2, bow = o.bow ?? 1;
  for (let i = 0; i < len; i++) { const u = (i + 0.5) / len, dy = Math.round(-bow * Math.sin(u * Math.PI)); for (let j = 0; j < th; j++) img.px(x + i, y + dy + j, idx(R, b + (j === 0 ? 1 : -1) + (i === len - 1 ? 1 : i === 0 ? -1 : 0))); }
  if (o.inside) for (let i = 1; i < len - 1; i++) { const u = (i + 0.5) / len, dy = Math.round(-bow * Math.sin(u * Math.PI)); img.px(x + i, y + dy - 1, idx(R, b - 2)); } }
// side-on quarry tiles (15 cm square, 2 px thick) along the floor, some heaved: list of [x, w, lift, tilt]
export function tiles(img, yb, list, o = {}) { const R = o.R || TC, b = o.b ?? 3;
  for (const [x, w, lift = 0, tilt = 0] of list) for (let i = 0; i < w; i++) { const dy = lift + Math.round(tilt * (i - w / 2)); for (let j = 0; j < 2; j++) img.px(x + i, yb - 1 - dy - (1 - j), idx(R, b + (j === 0 ? 1 : -1) + (i === w - 1 && j === 1 ? 1 : 0))); } }

// ---------------------------------------------------------------- timber, iron, glass
// a squared timber lying (top lit, foot dark), grain in runs along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0 && o.end !== false) t += 1; else if (i === 0 && j > 0 && o.end !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.5) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// a squared timber standing (right face lit, left arris dark), grain in runs down it
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3 && o.grain !== false) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1)); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  return img; }
// a straight round bar or pipe between two points, w thick, lit on its upper right (any angle)
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { ribbon(img, [[x0, y0], [x1, y1]], w, (t, u, lit) => idx(R, b + (w >= 3 && Math.abs(u) < 0.34 ? 0 : lit > 0.2 ? 1 : lit < -0.2 ? -1 : 0) + (w >= 4 && lit > 0.2 && Math.abs(u) > 0.6 ? 0 : 0))); }
// a flat strap: lit on top (lying) or on its right (standing)
export function strap(img, x, y, w, h, R = I, b = 2) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h <= w ? (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 && w > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a bolt or rivet head: a lit 2 x 2 cluster
export function rivet(img, x, y, R = I, b = 2) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// white paint flaking off iron: over pixels of the WP ramp inside the rect, swap 2..4 px clusters for bare iron and rust (more at the
// foot, where water stands, and on the shaded left); k is the share flaked
export function flake(img, x, y, w, h, k = 0.25, seed = 1) { const isWP = new Set(WP);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!isWP.has(img.get(X, Y))) continue;
    const bx = (X + ((Y >> 1) % 2)) >> 1, by = Y >> 1, q = H(bx, by, seed), foot = j / h; if (q > k * (0.6 + foot * 0.9)) continue;
    img.px(X, Y, H(bx, by, seed + 5) > 0.45 ? RU[1 + (H(bx + 1, by, seed) > 0.7 ? 1 : 0)] : I[1 + (H(bx, by + 3, seed) > 0.5 ? 1 : 0)]); } }
// rust weeping from a fixing down whatever is painted under it
export function weep(img, x, y, len, o = {}) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.6 ? (o.dx ?? 0) : 0); on(img, X, y + j, j < 2 ? RU[2] : RU[1]); if (o.w2 && j < len - 2) on(img, X + 1, y + j, RU[1]); } }
// a glass pane in a frame opening, held dim: glass body, a fogged band of condensation at the foot with runs down from it, algae in the
// lower corner, a lit edge in thin moon lines on the top and right only, a reflection streak across it. o.crack: [[x,y]...] polyline
export function pane(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, b = o.b ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = j / h; let t = b; if (v > 0.72) t = b + 1; if (o.dark) t -= 1; img.px(x + i, y + j, idx(GS, t)); }
  // condensation runs: short vertical runs of the fog tone down from the fogged band and a few beads under the top
  for (let i = 1; i < w - 1; i += 3) { const L = 2 + Math.floor(H(i, seed, 3) * Math.min(6, h * 0.3)); if (H(i, seed, 4) < 0.45) continue; for (let j = 0; j < L; j++) on(img, x + i, y + Math.floor(h * 0.72) - L + j + 1, GS[2]); }
  // algae film creeping up from the lower left corner in a stepped edge
  if (o.algae !== false) for (let i = 0; i < Math.min(w, Math.ceil(w * (o.algae ?? 0.45))); i++) { const n = Math.max(0, Math.round((1 - i / (w * (o.algae ?? 0.45))) * h * 0.35) + (H(i >> 1, seed, 6) > 0.6 ? 1 : 0)); for (let j = 0; j < n; j++) img.px(x + i, y + h - 1 - j, j === n - 1 ? GR[2] : GR[1]); }
  // a reflection: one short diagonal band, two px wide, in the upper right
  if (o.sheen !== false && w >= 6 && h >= 8) { const sx = x + Math.floor(w * 0.55), sy = y + 2; for (let k = 0; k < Math.min(h * 0.4, w * 0.5); k++) { on(img, sx + Math.floor(k * 0.5), sy + k, GS[4]); on(img, sx + 1 + Math.floor(k * 0.5), sy + k, GS[3]); } }
  if (o.crack) { const C = o.crack; for (let i = 0; i + 1 < C.length; i++) stroke(img, [[x + C[i][0], y + C[i][1]], [x + C[i + 1][0], y + C[i + 1][1]]], (t, k) => (k % 3 === 2 ? GS[4] : GL[0])); } }

// ---------------------------------------------------------------- earth and brick
// a heap of loam: a smooth mound profile prof(u) (0..1) of soil tones, lumps in 2..3 px clusters, lit crest on the right
export function loam(img, x, yb, w, h, o = {}) { const R = o.R || SO, b = o.b ?? 2, seed = o.seed ?? 3, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.7));
  const tops = []; for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, t = Math.max(1, Math.round(h * prof(u))); tops.push(t);
    for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, q = H(X >> 1, Y >> 1, seed); let tn = b + (u > 0.58 ? 1 : u < 0.2 ? -1 : 0) - (j > t - 2 && t > 3 ? 1 : 0); if (j === 0) tn += 1; if (q > 0.86 && j > 0) tn -= 1; else if (q < 0.1 && j > 1) tn += 1; img.px(X, Y, idx(R, tn)); } }
  return tops; }
// brick (the flues' dark red brick, firestone 1..3), courses of ch rows (a mortar row under each), bw bricks in running bond
export function bricks(img, x, y, w, h, o = {}) { const ch = o.ch ?? 4, bw = o.bw ?? 9, seed = o.seed ?? 1, R = o.R || FS, b = o.b ?? 2, M = o.M ?? EA[2];
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const off = (r % 2) * Math.floor(bw / 2);
    for (let xx = x - off - bw; xx < x + w; xx += bw) { const k = H(xx, r, seed), t0 = b + (k > 0.72 ? 1 : k < 0.25 ? -1 : 0);
      for (let j = 0; j < ch; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w || Y >= y + h) continue; let c;
        if (j === ch - 1 || i === bw - 1) c = M; else c = idx(R, t0 + (j === 0 ? 1 : 0) + (r === 0 && j === 0 ? 1 : 0)); img.px(X, Y, c); } } }
  return img; }
// a wheel seen face-on: iron tyre, wooden felloe, n spokes, a hub with a lit boss; R/b the timber
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? 10, R = o.R || WD, b = o.b ?? 2, rt = o.rt ?? 1.3, rf = o.rf ?? 2.2, hub = o.hub ?? Math.max(2, r * 0.24), TR = o.TR || I;
  const lit = (x, y) => ((x + 0.5 - cx) * LX + (y + 0.5 - cy) * LY) / r;
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.15); rod(img, cx + Math.cos(a) * hub * 0.8, cy + Math.sin(a) * hub * 0.8, cx + Math.cos(a) * (r - rt - rf + 0.6), cy + Math.sin(a) * (r - rt - rf + 0.6), R, b + (Math.cos(a) * LX + Math.sin(a) * LY > 0.3 ? 1 : 0), o.sw ?? 1); }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y);
    if (d > r - rt) img.px(x, y, idx(TR, (o.tb ?? 2) + (l > 0.45 ? 2 : l > 0 ? 1 : l < -0.5 ? -1 : 0)));
    else if (d > r - rt - rf) img.px(x, y, idx(R, b + (d > r - rt - 1 ? 0 : -1) + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0)));
    else if (d <= hub) img.px(x, y, d < hub * 0.45 ? idx(TR, 1) : idx(o.HR || R, b + (l > 0.1 ? 1 : -1) + 1)); }
  return img; }

// a stinging nettle (critics' round 1): a square stem 2 px (its west face a step darker) rising with a lean, its top drooping over; at every node an
// opposite pair of serrated leaves hanging out and down (drawn leaves, 5, 4 and 3 px, smaller up the stem: the upper edge cut in 2 px steps lit a
// tone up, the under edge a tone down, a pointed tip); a small pair at the drooping tip; o.catkins hang strands from the upper axils.
// R a ramp whose b is the body (NT here with b 2; Z.flesh with b 1). Returns nothing.
const FRONT = [['ab', 'bb', 'ba', 'cb', '.c'], ['ab', 'ba', 'cb', '.c']], NETTLE_LEAF = [['aa...', 'bbaa.', '.bbba', '..bc.', '...c.'], ['aa..', 'bba.', '.bba', '..c.'], ['aa.', 'bba', '.c.']];
export function nettle(img, x0, fy, h, lean, R, b, o = {}) { const seed = o.seed ?? 1, sd = lean >= 0 ? 1 : -1, pts = []; let x = x0 + 0.5, y = fy + 0.5;
  for (let s = 0; s <= h * 1.12; s += 0.5) { const u = s / h, bend = Math.max(0, (u - 0.84) / 0.24), th = -Math.PI / 2 + lean * 0.08 + sd * Math.PI * 0.5 * Math.pow(bend, 1.3); pts.push([x, y, u]); x += Math.cos(th) * 0.5; y += Math.sin(th) * 0.5; }
  const T = { a: b + 1, b, c: b - 1 }, lf = (X, Y, d, n) => NETTLE_LEAF[n].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') img.px(X + d * i, Y + j, idx(R, T[ch])); }));
  // the stem
  for (const [px, py, u] of pts) { const X = Math.round(px - 0.5), Y = Math.round(py - 0.5); if (u < 0.8) { img.px(X, Y, idx(R, b - 1)); img.px(X + 1, Y, idx(R, b)); } else img.px(X, Y, idx(R, b)); }
  // the nodes: opposite pairs, big below, small above; strands from the upper axils
  let k = 0; for (let s = 4 + (seed % 2); s < h * 0.86; s += 6 + ((k + seed) % 2), k++) { const p = pts[Math.min(pts.length - 1, Math.round(s / 0.5))], u = p[2], n = u < 0.4 ? 0 : u < 0.68 ? 1 : 2, X = Math.round(p[0] - 0.5), Y = Math.round(p[1] - 0.5);
    // each next pair turned a quarter: one leaf of it out to the side, the other hanging down in front of the stem
    if (k % 2 === 0) { lf(X + 2, Y, 1, n); lf(X - 1, Y, -1, n); } else { const d = (k + seed) % 4 < 2 ? 1 : -1; lf(d > 0 ? X + 2 : X - 1, Y, d, n); FRONT[Math.min(n, 1)].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') img.px(X + i, Y + 1 + j, idx(R, T[ch])); })); }
    if (o.catkins && u > 0.4 && (k + seed) % 2 === 0) { const cxs = X + (k % 2 ? 2 : -1), cy = Y + 2; for (let j = 0; j < 4; j++) img.px(cxs + (j > 1 ? (k % 2 ? 1 : -1) : 0), cy + j, idx(R, j < 2 ? b + 1 : b)); } }
  // the drooping tip: a small pair under the bend
  const t = pts[pts.length - 1]; lf(Math.round(t[0] - 0.5) + (sd > 0 ? 0 : 0), Math.round(t[1] - 0.5), sd, 2);
}

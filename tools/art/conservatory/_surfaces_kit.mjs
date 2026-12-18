// Thorn Conservatory surface kit (SURF builder): painting on a square torus S (64, 128 or 256), master ramps only (ENV / ZOMBIE /
// HERO), one light through the glass from the UPPER RIGHT (tops +, east faces +, west faces and feet -), hard bands, texture in 2..4 px
// clusters. The wing is GLASS AND IRON grown over by BRIAR: old green-tinged horticultural glass (never coloured leading) in cast-iron
// bars once painted white and flaking to rust; cracked, fogged, algae-furred panes; black-red briar canes with small hooked thorns and
// dark leaves; brick flues and iron hot-water pipes; terracotta. Everything wraps both ways (P() writes modulo S).
// Walls stay dark (mean luma <= 65, p90 <= 110: stats()); floors keep row 0 as the lit walking crust (the game shows their top 32 rows);
// ceilings keep their soffit on the last rows (the game shows their bottom 32 rows).
import { P, G, rect, line, lift, field, mkI, wrap, hash, idx, E, Z, HP, Img, disc, ring, blot, settle, drip } from '../lab/_surfaces_kit.mjs';
export { P, G, rect, line, lift, field, mkI, wrap, hash, idx, E, Z, HP, Img, disc, ring, blot, settle, drip };

// the wing's ramps (docs/briefs/art-conservatory.md: Palette)
export const LF = E.leaf, GR = E.grass, VG = E.verdigris, FL = Z.flesh, BN = Z.bone, FB = Z.fleshB, IR = E.iron, RU = Z.rust, FS = E.firestone,
  BK = E.bark, RT = Z.rot, WD = E.wood, EA = E.earth, MO = E.moon, IC = E.ice, SK = E.sky, DP = E.deep, RB = Z.ragB, GM = Z.gambeson,
  DT = Z.dirt, ST = E.stone, MI = E.mist, BL = E.blood, HL = E.hall, CL = E.cloud;
export const T = (im, x, y, R, t) => P(im, x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
// a character grid on the torus: '.' leaves the pixel; pal maps a letter to a colour
export const glyph = (im, x, y, rows, pal) => rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } });
// roll a finished torus picture by (dx, dy) so its seam falls where the design is quiet
export function roll(im, dx, dy) { const S = im.w, o = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) o.d[y * S + x] = im.d[wrap(y - dy, S) * S + wrap(x - dx, S)]; return o; }
// the brightness yardstick (run brief): a back wall keeps its mean luma <= 65 and its p90 <= 110
export const luma = (c) => 0.299 * (c & 255) + 0.587 * ((c >>> 8) & 255) + 0.114 * ((c >>> 16) & 255);
export function stats(im, y0 = 0, y1 = im.h) { const v = []; for (let y = y0; y < y1; y++) for (let x = 0; x < im.w; x++) v.push(luma(im.d[y * im.w + x])); v.sort((a, b) => a - b); return { mean: v.reduce((s, a) => s + a, 0) / v.length, p90: v[Math.floor(v.length * 0.9)] }; }
// shift every pixel of a region along its own ramp (dims or lifts a whole picture onto the ramps)
export function shade(im, x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) lift(im, x + i, y + j, d); }

// ---------------------------------------------------------------- curves
// Catmull-Rom through pts, sampled about every `step` px: [{ x, y, tx, ty }] (tangent unit)
export function spline(pts, step = 0.35) {
  const out = [], P4 = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) { const p0 = P4(i - 1), p1 = P4(i), p2 = P4(i + 1), p3 = P4(i + 2), L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3),
      g = (a, b, c, d) => 0.5 * ((-a + c) + 2 * (2 * a - 5 * b + 4 * c - d) * t + 3 * (-a + 3 * b - 3 * c + d) * t2);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); let tx = g(p0[0], p1[0], p2[0], p3[0]), ty = g(p0[1], p1[1], p2[1], p3[1]); const m = Math.hypot(tx, ty) || 1; out.push({ x, y, tx: tx / m, ty: ty / m }); } }
  const q = pts[pts.length - 1], a = out[out.length - 1] || { tx: 1, ty: 0 }; out.push({ x: q[0], y: q[1], tx: a.tx, ty: a.ty }); return out;
}
// a round stem along a spline, w px thick (w may taper: fn(u) with u 0..1 along it), lit from the upper right: each pixel takes the tone
// of the nearest sample's side (the lit side faces up-right); fn tone(R, b, s) where s in [-1, 1] across (+ is the lit side)
export function stem(im, pts, w, R, b, o = {}) {
  const S = spline(pts), zb = new Map(), lx = 0.7, ly = -0.7, out = [];
  S.forEach((p, k) => { const u = k / (S.length - 1), ww = typeof w === 'function' ? w(u) : w, hw = ww / 2, nx = -p.ty, ny = p.tx, lit = nx * lx + ny * ly >= 0 ? 1 : -1;
    for (let s = -hw + 0.25; s <= hw - 0.25 + 1e-6; s += 0.5) { const X = Math.round(p.x + nx * s - 0.5 + 0.5), Y = Math.round(p.y + ny * s - 0.5 + 0.5), key = wrap(X, im.w) + ',' + wrap(Y, im.h), a = Math.abs(s) / Math.max(0.5, hw);
      const prev = zb.get(key); if (prev !== undefined && prev <= a) continue; zb.set(key, a);
      const side = (s >= 0 ? 1 : -1) * lit;                                                    // + on the side facing the light
      let t = b; if (ww >= 2.5) t += a > 0.55 ? (side > 0 ? 1 : -1) : 0; else t += side > 0 ? 0.6 : -0.6;
      if (o.tone) t = o.tone(t, u, side, a);
      P(im, X, Y, idx(o.R2 && side < 0 && a > 0.55 ? o.R2 : R, t)); } out.push(p); });
  return S;
}

// ---------------------------------------------------------------- briar (the Thorn)
// a briar cane: black-red (bark in the shadow, rot through the body, one lit stripe of rot up its lit side), w 2..4, a dark outline
// (the wing's ink, leaf 0) under its shadow side; small hooked thorns (2 px: a lit base and a pale bone tip) every 4..7 px on
// alternate sides, hooked back toward the cane's root; o.leaves sets rose leaves along it, o.hips a few dull hips
export function cane(im, pts, w = 3, o = {}) {
  const Wf = typeof w === 'function' ? w : () => w, mine = new Set(), S = spline(pts), lx = 0.7, ly = -0.7, zb = new Map();
  S.forEach((p, k) => { const u = k / (S.length - 1), ww = Wf(u), hw = ww / 2, nx = -p.ty, ny = p.tx, lit = nx * lx + ny * ly >= 0 ? 1 : -1;
    for (let s = -hw + 0.25; s <= hw - 0.25 + 1e-6; s += 0.5) { const X = Math.round(p.x + nx * s), Y = Math.round(p.y + ny * s), key = wrap(X, im.w) + ',' + wrap(Y, im.h), a = Math.abs(s) / Math.max(0.5, hw);
      const prev = zb.get(key); if (prev !== undefined && prev <= a) continue; zb.set(key, a); mine.add(key);
      const side = (s >= 0 ? 1 : -1) * lit; let c;
      if (ww < 2.2) c = side > 0 ? idx(RT, 1.4) : idx(RT, 0.6);
      else if (side > 0 && a > 0.3 && a <= 0.8) c = idx(RT, o.lit ?? 2);                                         // the lit stripe
      else if (side < 0 && a > 0.55) c = idx(BK, 1); else c = idx(RT, 1);
      P(im, X, Y, c); } });
  if (o.ink !== false) S.forEach((p, k) => { const hw = Wf(k / (S.length - 1)) / 2, nx = -p.ty, ny = p.tx, lit = nx * lx + ny * ly >= 0 ? 1 : -1, s = -(hw + 0.5) * lit;
    const X = Math.round(p.x + nx * s), Y = Math.round(p.y + ny * s), key = wrap(X, im.w) + ',' + wrap(Y, im.h); if (!mine.has(key)) P(im, X, Y, idx(LF, 0)); });
  let next = 3 + Math.floor(h3(pts.length, 1, o.seed ?? 3) * 4), side = 1, d = 0;
  for (let k = 1; k < S.length; k++) { d += Math.hypot(S[k].x - S[k - 1].x, S[k].y - S[k - 1].y); if (d < next) continue; next = d + (o.thornGap ?? 4) + Math.floor(h3(k, 2, o.seed ?? 3) * 4); side = -side;
    if (o.thorns === false) continue; const p = S[k], nx = -p.ty * side, ny = p.tx * side, hw = Wf(k / (S.length - 1)) / 2;
    if (o.noThornDown && ny > 0.5) continue;
    const bx = Math.round(p.x + nx * (hw + 0.5)), by = Math.round(p.y + ny * (hw + 0.5)), tx = Math.round(p.x + nx * (hw + 1.5) - p.tx * 1.2), ty = Math.round(p.y + ny * (hw + 1.5) - p.ty * 1.2);
    P(im, bx, by, idx(RT, 2)); if (tx !== bx || ty !== by) P(im, tx, ty, idx(BN, ny < 0.3 || nx > 0.3 ? 1 : 0.4)); }
  if (o.leaves) { const n = o.leaves; for (let i = 0; i < n; i++) { const k = Math.floor(((i + 0.5 + (h3(i, 4, o.seed ?? 3) - 0.5) * 0.6) / n) * (S.length - 1)), p = S[k], sd = i % 2 ? 1 : -1;
    const ang = Math.atan2(p.tx * sd, -p.ty * sd) * 0 + Math.atan2(p.ty, p.tx) + sd * (0.9 + h3(i, 5, o.seed ?? 3) * 0.5) * -1; briarLeaf(im, p.x, p.y, ang, (o.leafB ?? 2) + (h3(i, 6, o.seed ?? 3) < 0.3 ? -0.6 : 0), o.leafL ?? 5.5); } }
  if (o.hips) for (const u of o.hips) { const p = S[Math.floor(u * (S.length - 1))]; hip(im, Math.round(p.x - p.ty * 3) - 1, Math.round(p.y + p.tx * 3)); }
  return S;
}
// a rose leaf on its stalk from (x, y) heading `ang` (radians, screen y down): a petiole, two or three pairs of small oval leaflets and a
// terminal one, each lit on its up-right half, dark below; L its length (4..7)
export function briarLeaf(im, x, y, ang, b = 2, L = 5.5) {
  const dx = Math.cos(ang), dy = Math.sin(ang), nx = -dy, ny = dx, put = (cx, cy, ax, ay, rx, ry) => {
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const X = Math.round(cx) + i, Y = Math.round(cy) + j, px = X + 0.5 - cx - 0.5, py = Y + 0.5 - cy - 0.5, s = px * ax + py * ay, t = -px * ay + py * ax;
      if ((s * s) / (rx * rx) + (t * t) / (ry * ry) > 1) continue; const l = px * 0.7 - py * 0.7; T(im, X, Y, l > 0.3 ? GR : l < -0.5 ? LF : GR, l > 0.3 ? b + 1 : l < -0.5 ? b - 0.2 : b); } };
  for (let s = 0; s < L; s += 0.7) T(im, Math.round(x + dx * s), Math.round(y + dy * s), RT, 0.6);
  for (const [s, f] of [[1.6, 1], [3.2, 0.9], ...(L > 5 ? [[4.6, 0.75]] : [])]) for (const sd of [-1, 1]) { const a = ang + sd * 0.9, ax = Math.cos(a), ay = Math.sin(a); put(x + dx * s + ax * 1.7 * f, y + dy * s + ay * 1.7 * f, ax, ay, 1.6 * f, 1.05); }
  put(x + dx * (L + 0.8), y + dy * (L + 0.8), dx, dy, 1.8, 1.1);
}
// a rose hip: small and dull (rot 2 with a blood shade), a dark calyx tuft; never on a walking row
export function hip(im, x, y) { glyph(im, x, y, '.d.|abc|.e.', { a: idx(RT, 1), b: idx(RT, 2), c: idx(BL, 2), d: idx(LF, 2), e: idx(RT, 0) }); }

// ---------------------------------------------------------------- ferns, nettles
// a fern frond along a spline from its crown: a 1 px rachis, pinnae alternating, short strokes (2..4) set back toward the crown, shrinking
// to the tip; R a green ramp, b its tone
export function frond(im, pts, R = GR, b = 2, o = {}) {
  const S = spline(pts, 0.5), n = S.length, len = o.len ?? 4; let d = 0, next = 1.5, side = 1;
  for (let k = 0; k < n; k++) { const p = S[k], u = k / (n - 1); T(im, Math.round(p.x), Math.round(p.y), R, b - 0.4);
    if (k) d += Math.hypot(p.x - S[k - 1].x, p.y - S[k - 1].y); if (d < next) continue; next = d + (o.pitch ?? 1.6); side = -side;
    const L = Math.max(1, Math.round(len * (u < 0.15 ? 0.6 + u * 2.6 : 1 - (u - 0.15) * 0.95))), nx = -p.ty * side, ny = p.tx * side, up = ny < 0 || nx > 0.3;
    for (let j = 1; j <= L; j++) { const X = Math.round(p.x + nx * j - p.tx * j * 0.45), Y = Math.round(p.y + ny * j - p.ty * j * 0.45); T(im, X, Y, R, b + (up ? (j === L ? 0.4 : 0.8) : -0.2)); } }
  return S;
}
// a nettle: a square stem (2 px) with pairs of opposite heart-based, pointed, toothed leaves that droop; the pairs cross (decussate), so
// every other pair is seen spread left and right and the next one end-on (two short leaves over the stem); strings of flower tassels hang
// from some axils. Nettles are grey-green (Z.flesh), duller than the briar's leaves
export function nettle(im, x, y0, h, seed, o = {}) {
  const lean = (h3(seed, 1, 77) - 0.5) * 0.22, b = o.b ?? 1.4, X = (j) => Math.round(x + lean * j);
  for (let j = 0; j < h; j++) { T(im, X(j), y0 - j, FL, b - 0.6); T(im, X(j) + 1, y0 - j, FL, b + 0.2); }
  const leaf = (ax, ay, sd, L, W, a) => { const dx = sd * Math.cos(a), dy = Math.sin(a);
    for (let j = -W - 2; j <= L + 2; j++) for (let i = -L - 2; i <= L + 2; i++) { const px = i + 0.5, py = j + 0.5, s = px * dx + py * dy, t = -px * dy + py * dx; if (s < 0 || s > L) continue;
      const u = s / L, half = W * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.08)), 0.9) * (u > 0.85 ? (1 - u) / 0.15 : 1); if (Math.abs(t) > half + 0.2) continue;
      const upper = t * sd < 0 === (sd > 0), edge = Math.abs(t) > half - 0.9, tooth = edge && Math.floor(s) % 2 === 0;
      T(im, ax + i, ay + j, FL, b + (upper ? 1 : -0.2) + (Math.abs(t) < 0.5 ? 0.4 : 0) - (tooth ? 0.8 : 0)); } };
  for (let j = 7, k = 0; j < h - 3; j += 9 + (k % 2), k++) { const ax = X(j), ay = y0 - j, L = Math.max(4, Math.round(7 - (j / h) * 3)), W = Math.max(1.6, L * 0.38);
    if (k % 2 === 0) { leaf(ax + 2, ay, 1, L, W, 0.5); leaf(ax - 1, ay, -1, L, W, 0.5); }
    else { leaf(ax + 1, ay - 1, 1, Math.round(L * 0.45), W * 0.9, 1.15); leaf(ax, ay - 1, -1, Math.round(L * 0.4), W * 0.8, 1.25); }
    if (o.tassels !== false && k % 3 === 1 && j < h - 10) for (const sd of [-1, 1]) for (let q = 0; q < 6; q++) T(im, ax + (sd > 0 ? 3 : -2) + Math.round(q * 0.2 * sd), ay + 1 + q, FL, b + 0.8 - (q % 2) * 0.7); }
  for (let q = 0; q < 3; q++) T(im, X(h) + (q === 1 ? 1 : 0), y0 - h - q, FL, b + 0.8);
}

// ---------------------------------------------------------------- glass
// a pane of old horticultural glass, dark night and cold green: kind 'clear' (leaf/grass dark), 'fog' (grey-green condensation, Z.flesh),
// 'algae' (green film), 'dark' (deep shadow); a faint lift up its east edge and a hard diagonal sheen where the moon catches it (o.sheen)
export const PANE = { clear: [[LF, 1.6], [GR, 1], [VG, 0]], fog: [[FL, 0.6], [FL, 0.9], [GR, 1.4]], algae: [[GR, 2], [GR, 1.6], [VG, 0.6]], dark: [[LF, 1], [LF, 0.6], [GR, 0.6]] };
export function pane(im, x, y, w, h, kind, seed, o = {}) {
  const [R, b] = PANE[kind][Math.floor(h3(x, y, seed) * 3)];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (i === w - 1) t += 0.5; if (j === 0) t -= 0.5;
    T(im, x + i, y + j, R, t); }
  if (o.sheen) { const s0 = o.sheen; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = (w - 1 - i) + j * 0.7 - s0; if (d >= 0 && d < (o.sheenW ?? 3)) lift(im, x + i, y + j, 1); } }
  return [R, b];
}
// a crack in a pane: a broken line from (x0, y0) by segments, dark in the break with a lit lip on its upper-right side
export function crack(im, x0, y0, segs, o = {}) {
  let x = x0, y = y0; const pts = [[x, y]];
  for (const [dx, dy] of segs) { const n = Math.max(Math.abs(dx), Math.abs(dy)); for (let s = 1; s <= n; s++) { const X = Math.round(x + (dx * s) / n), Y = Math.round(y + (dy * s) / n); pts.push([X, Y]); } x += dx; y += dy; }
  for (const [X, Y] of pts) { lift(im, X + 1, Y - (o.flat ? 0 : 1), o.lip ?? 1); }
  for (const [X, Y] of pts) P(im, X, Y, o.c ?? idx(LF, 0));
  return pts;
}
// a condensation run on a fogged pane: the drop wiped a clear trail down (1 px, the pane's clear tone), its bead at the foot (2 px, lit)
export function run(im, x, y, len, clear, o = {}) { for (let j = 0; j < len; j++) P(im, x + (o.wob && j > len / 2 ? 1 : 0), y + j, clear); const X = x + (o.wob ? 1 : 0); P(im, X, y + len, idx(FL, 2)); P(im, X + 1, y + len, idx(FL, 1.4)); }

// ---------------------------------------------------------------- iron and paint
// white-painted cast iron (bone) that the damp has flaked back to iron and rust; flaky(i, j, seed) -> 0 painted, 1 bare iron, 2 rust
// flakes run along the member (vert: tall cells; else long ones), the bare iron dark, rust only round the flake's lower edge
export function flaky(x, y, seed, amt = 0.16, vert = true) { const cx = vert ? Math.floor(x / 4) : Math.floor(x / 9), cy = vert ? Math.floor(y / 9) : Math.floor(y / 4), f = h3(cx, cy, seed);
  if (f >= amt) return 0; const fy = vert ? y - cy * 9 : y - cy * 4, lim = vert ? 2 + Math.floor(h3(cx, cy, seed + 3) * 6) : 3; if (vert && fy > lim + 1) return 0; return (vert ? fy === lim + 1 : fy === 3) ? 2 : 1; }
// the tone of a white-painted iron member at u across it (-1 west/shadow .. 1 east/lit) with its paint state: [R, t]. The white lead paint
// has gone to a warm lime grey (E.limeH) in the green dark, its shadow face plum (Z.gambeson 0); where it has flaked the iron shows
// black-blue (E.iron) and the flake's rim and weep are rust (Z.rust). lit 0 for members recessed behind others (one step down)
export const WP = E.limeH;
export function ironPaint(u, state, lit = 1) {
  if (state === 2) return [RU, u > 0.5 ? 2 : 1];
  if (state === 1) return [IR, u > 0.5 ? 2 : 1];
  if (lit) return u > 0.5 ? [WP, 2] : u < -0.5 ? [GM, 0] : u < -0.1 ? [WP, 0] : [WP, 1];
  return u > 0.5 ? [WP, 1] : u < -0.5 ? [EA, 2] : [WP, 0];
}
// a vertical glazing bar w wide (3..5) from y0 for h rows, putty beads (o.putty) either side
export function barV(im, x, y0, h, w = 4, seed = 1, o = {}) {
  for (let j = 0; j < h; j++) { for (let i = 0; i < w; i++) { const u = w === 1 ? 0 : (i / (w - 1)) * 2 - 1, st = o.bare ? 1 : flaky(x + i, y0 + j, seed, o.flake ?? 0.12, true), [R, t] = ironPaint(u, st, o.lit ?? 1); T(im, x + i, y0 + j, R, t); }
    if (o.putty) { T(im, x - 1, y0 + j, RB, 1); T(im, x + w, y0 + j, RB, 1.6); } }
}
// a horizontal bar (transom, rail, sill), lit on its top row, dark on its foot
export function barH(im, x0, y, w, h = 4, seed = 1, o = {}) {
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { const u = h === 1 ? 0 : 1 - (j / (h - 1)) * 2, st = o.bare ? 1 : flaky(x0 + i, y + j, seed, o.flake ?? 0.12, false), [R, t] = ironPaint(u, st, o.lit ?? 1); T(im, x0 + i, y + j, R, t); }
}
// a 2 x 2 bolt head (iron, lit up-right), or a painted one (bone)
export const bolt = (im, x, y, painted) => glyph(im, x, y, 'ab|cd', painted ? { a: idx(BN, 0), b: idx(BN, 1), c: idx(FB, 0), d: idx(BN, 0) } : { a: idx(IR, 2), b: idx(IR, 3), c: idx(IR, 1), d: idx(IR, 2) });
// rust weeping down from a point (a bolt, a lap): 1..2 px wide, tapering, clusters not dots
export function weep(im, x, y, len, w = 2) { for (let j = 0; j < len; j++) { const ww = j > len * 0.6 ? 1 : w; for (let i = 0; i < ww; i++) T(im, x + i, y + j, RU, j < len * 0.4 ? 1 : 0.6); } }

// ---------------------------------------------------------------- brick and pipe
// handmade brick in 8 px courses (the castle's course), on the torus: the course sequence is `bond` (a string per course: 's' stretchers,
// 'h' headers), stretchers 16 long, headers 8; pick(n, j, v) -> [R, b] the brick's ramp and tone; joints in jt; o.region(x, y) limits it
export function brick(im, x0, y0, w, h, o = {}) {
  const bond = o.bond || 'sshs', jt = o.jt || [EA, 1.4], rows = Math.ceil(h / 8);
  for (let r = 0; r < rows; r++) { const kind = bond[r % bond.length], L = kind === 'h' ? 8 : 16, off = kind === 'h' ? 4 : (r % 2) * 8 + (o.shift ? o.shift(r) : 0);
    for (let j = 0; j < 8; j++) { const y = y0 + r * 8 + j; if (y >= y0 + h) break;
      for (let i = 0; i < w; i++) { const x = x0 + i; if (o.region && !o.region(x, y)) continue; const xx = wrap(x - off, 4096), n = Math.floor(xx / L), kx = xx % L;
        if (j === 7 || kx === L - 1) { T(im, x, y, jt[0], jt[1] + (j === 7 && kx === 0 ? -0.4 : 0)); continue; }
        const v = h3(n, r + (o.seed ?? 0) * 31, 501), [R, b] = o.pick ? o.pick(n, r, v, kind) : [FS, 2 + (v < 0.3 ? -0.5 : v > 0.8 ? 0.5 : 0)];
        let t = b; if (j === 0) t += 0.8; else if (j === 6) t -= 0.7; if (kx === L - 2) t += 0.5; else if (kx === 0) t -= 0.4;
        if (o.tex) t += o.tex(x, y, n, r, kx, j) || 0;
        T(im, x, y, R, t); } } }
}
// a horizontal hot-water pipe of diameter d (4..7) from x0, w long, its top at y: cast iron, the top lit, the underside dark;
// socket collars every `pitch` (a collar 4 px wide, 1 px proud top and bottom)
export function pipeH(im, x0, y, w, d = 5, o = {}) {
  const pitch = o.pitch ?? 64, R = o.R || IR, b = o.b ?? 2;
  for (let i = 0; i < w; i++) { const x = x0 + i, kx = wrap(x - (o.off ?? 0), pitch), collar = kx < 4;
    for (let j = -(collar ? 1 : 0); j < d + (collar ? 1 : 0); j++) { const u = (j + 0.5) / d; let t = b + (u < 0.25 ? 1 : u < 0.5 ? 0.4 : u > 0.8 ? -1 : -0.3); if (collar) t += kx === 3 ? 0.6 : kx === 0 ? -0.6 : 0.2;
      if (o.rust && h3(Math.floor(x / 3), j, o.rust) < 0.18 && j > d / 2) { T(im, x, y + j, RU, u > 0.8 ? 0.4 : 1); continue; }
      T(im, x, y + j, R, t); } }
}

// ---------------------------------------------------------------- grown briar (critics' round 1)
// A briar cane GROWN from its base (a crown, a break in the glass, the tile's edge) to its tip: pts run base -> tip and change
// curvature along the way (a springy rise, then a droop: never one radius); it tapers w0 (3) -> 1 px, the last few px a single row.
// Its body is bark and rot in the shade (bark 1 on the shadow side, bark 2 / rot 0 through it, rot 1 on the lit side); rot 2 shows
// only as broken 2..3 px crests on the upper-right side where the cane faces the light. Hooked thorns, 2 px (a base on the cane and a
// tip one out and one back toward the base), at irregular gaps of 5..11 px, mostly alternating sides. o.noThornDown keeps thorns off
// the underside (hung canes); o.leaves: [u, ...] places a small dark rose leaf at those fractions; o.ink: a dark line on the shadow side.
export function grow(im, pts, o = {}) {
  const S = spline(pts, 0.3), n = S.length, w0 = o.w0 ?? 3, seed = o.seed ?? 1, lx = 0.7071, ly = -0.7071, zb = new Map(), mine = new Set();
  const D = [0]; for (let k = 1; k < n; k++) D.push(D[k - 1] + Math.hypot(S[k].x - S[k - 1].x, S[k].y - S[k - 1].y)); const L = D[n - 1] || 1;
  const tipL = o.tip ?? Math.min(6, L * 0.18), W = (k) => { const d = D[k]; if (d > L - tipL) return 1; const u = d / (L - tipL); return 1 + (w0 - 1) * Math.pow(1 - u, o.pow ?? 0.85); };
  // crests: broken runs of rot 2 on the lit rim where it faces up-right
  let crestOn = false, crestNext = 2 + h3(seed, 9, 41) * 5;
  const crest = new Array(n).fill(false);
  for (let k = 0; k < n; k++) { if (D[k] >= crestNext) { crestOn = !crestOn; crestNext = D[k] + (crestOn ? 2 + Math.floor(h3(k, seed, 42) * 2) : 3 + Math.floor(h3(seed, k, 43) * 6)); } crest[k] = crestOn; }
  S.forEach((p, k) => { const ww = W(k), hw = ww / 2, nx = -p.ty, ny = p.tx, lit = nx * lx + ny * ly >= 0 ? 1 : -1, face = Math.abs(nx * lx + ny * ly);
    for (let s = -hw + 0.25; s <= hw - 0.25 + 1e-6; s += 0.5) { const X = Math.round(p.x + nx * s), Y = Math.round(p.y + ny * s), key = wrap(X, im.w) + ',' + wrap(Y, im.h), a = Math.abs(s) / Math.max(0.5, hw);
      const prev = zb.get(key); if (prev !== undefined && prev <= a) continue; zb.set(key, a); mine.add(key);
      const side = (s >= 0 ? 1 : -1) * lit; let c;
      if (ww < 1.6) c = idx(RT, side > 0 || D[k] > L - 2 ? 1 : 0);
      else if (side > 0 && a > 0.45) c = crest[k] && face > 0.55 && ww >= 2.2 ? idx(RT, 2) : idx(RT, 1);
      else if (side < 0 && a > 0.45) c = idx(BK, 1);
      else c = ww >= 2.4 ? idx(RT, 0) : idx(BK, 2);
      P(im, X, Y, c); } });
  if (o.ink !== false) S.forEach((p, k) => { const ww = W(k); if (ww < 1.9) return; const hw = ww / 2, nx = -p.ty, ny = p.tx, lit = nx * lx + ny * ly >= 0 ? 1 : -1, s = -(hw + 0.5) * lit;
    const X = Math.round(p.x + nx * s), Y = Math.round(p.y + ny * s), key = wrap(X, im.w) + ',' + wrap(Y, im.h); if (!mine.has(key)) P(im, X, Y, idx(LF, 0)); });
  // thorns
  let next = 4 + h3(seed, 1, 44) * 4, side = h3(seed, 2, 44) < 0.5 ? 1 : -1;
  for (let k = 1; k < n; k++) { if (D[k] < next) continue; next = D[k] + 5 + Math.floor(h3(k, seed, 45) * 7); if (h3(seed, k, 46) < 0.78) side = -side;
    if (o.thorns === false || D[k] > L - tipL - 1) continue; const p = S[k], nx = -p.ty * side, ny = p.tx * side, hw = W(k) / 2;
    if (o.noThornDown && ny > 0.45) continue;
    const bx = Math.round(p.x + nx * (hw + 0.5)), by = Math.round(p.y + ny * (hw + 0.5)), tx = Math.round(p.x + nx * (hw + 1.5) - p.tx * 1.3), ty = Math.round(p.y + ny * (hw + 1.5) - p.ty * 1.3);
    if (mine.has(wrap(bx, im.w) + ',' + wrap(by, im.h))) continue; const litSide = nx * lx + ny * ly > 0;
    P(im, bx, by, idx(litSide ? RT : BK, litSide ? 1 : 2)); if (tx !== bx || ty !== by) P(im, tx, ty, idx(BK, litSide ? 4 : 3)); }
  if (o.leaves) o.leaves.forEach((u, i) => { const k = Math.min(n - 1, Math.floor(u * (n - 1))), p = S[k], sd = (i + seed) % 2 ? 1 : -1, ang = Math.atan2(p.ty, p.tx) - sd * (0.8 + h3(i, seed, 47) * 0.6);
    roseLeaf(im, p.x - p.ty * sd * (W(k) / 2 + 0.5), p.y + p.tx * sd * (W(k) / 2 + 0.5), ang, o.leafB ?? 1.6, 4 + Math.floor(h3(seed, i, 48) * 2)); });
  return { S, D, L, W };
}
// a small dark rose leaf on a short stalk: three leaflets (two at the sides, one at the end), solid, notched at the tips, lit up-right
export function roseLeaf(im, x, y, ang, b = 1.6, L = 4) {
  const dx = Math.cos(ang), dy = Math.sin(ang);
  for (let s = 0; s < 2; s++) T(im, Math.round(x + dx * s), Math.round(y + dy * s), BK, 2);
  const lobe = (cx, cy, ax, ay, rx, ry) => { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const X = Math.round(cx) + i, Y = Math.round(cy) + j, px = X - cx, py = Y - cy, s = px * ax + py * ay, t = -px * ay + py * ax;
    if ((s * s) / (rx * rx) + (t * t) / (ry * ry) > 1) continue; const l = px * 0.7 - py * 0.7; T(im, X, Y, l > 0.4 ? GR : LF, l > 0.4 ? b + 0.4 : l < -0.4 ? b + 0.6 : b + 1.2); } };
  for (const sd of [-1, 1]) { const a = ang + sd * 0.75, ax = Math.cos(a), ay = Math.sin(a); lobe(x + dx * 2 + ax * 1.8, y + dy * 2 + ay * 1.8, ax, ay, 1.7, 1.0); }
  lobe(x + dx * (L + 0.4), y + dy * (L + 0.4), dx, dy, 2.0, 1.15);
}

// ---------------------------------------------------------------- the glazing family's one grid (cv_glazing, cv_briar_burst, cv_algae_glass)
// bars 4 px at GXS (cv_glazing's ~21 px pitch), putty a pixel either side, the panes lapped (no transoms) at the same rows in every bay
export const GXS = [0, 21, 42, 64, 85, 106, 128], GJIT = [0, 2, 0, -2, 1, 0];
export const glazeLaps = (b) => [0, 26, 51, 77, 102].map((y) => y + GJIT[b]);
// the panes of the grid: [{ b, q, x, y, w, h }] (x, y the pane's top-left inside the putty; h to the next lap, wrapping)
export function glazePanes(S = 128) { const out = []; for (let b = 0; b < 6; b++) { const x0 = GXS[b] + 5, w = GXS[b + 1] - GXS[b] - 6, laps = glazeLaps(b);
  laps.forEach((ly, q) => out.push({ b, q, x: x0, y: ly, w, h: (q < 4 ? laps[q + 1] : laps[0] + S) - ly })); } return out; }

// ---------------------------------------------------------------- glass that carries light (the flat-pane fills)
// a pane seen from inside at night: the moonlight it lets through is a soft value from the top (o.from: 'top') or the upper right, in
// two or three hard bands; one or two hard reflection streaks run up-right across some panes; o.dim steps it all down
export function paneT(im, x, y, w, h, seed, o = {}) {
  const v = h3(x, y, seed), R = o.R || (v < 0.5 ? LF : GR), b = (o.b ?? (R === LF ? 1.6 : 1)) - (o.dim ?? 0);
  const k = v < 0.33 ? 0.9 : v < 0.7 ? 0.6 : 0.3;                                             // how much moon this pane lets through
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = (j / h) * 0.8 + (1 - i / Math.max(1, w - 1)) * 0.35;  // 0 at the upper right
    let t = b + (f < 0.22 ? k : f < 0.5 ? k * 0.45 : f > 0.92 ? -0.5 : 0); if (i === w - 1) t += 0.4; T(im, x + i, y + j, R, t); }
  const ns = o.streaks ?? (h3(y, x, seed + 1) < 0.45 ? 1 + (h3(x, seed, 5) < 0.3 ? 1 : 0) : 0);
  for (let s = 0; s < ns; s++) { const c0 = Math.floor(h3(s, x + y, seed + 2) * (w + h * 0.6)), sw = 1 + (h3(s, seed, 3) < 0.4 ? 1 : 0);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = i + j * 0.6 - c0; if (d >= 0 && d < sw) lift(im, x + i, y + j, 1); } }
}
// what a stone leaves of a pane: a few jagged triangles of glass still held in the putty round the hole (bigger at the corners), their
// broken edges lit where they face up-right (a moon glint at one apex), dark where they face down-left; R/b the glass's ramp and tone
export function teeth(im, x, y, w, h, seed, o = {}) {
  const S = im.w, M = new Set(), R = o.R || FL, b = o.b ?? 0.9, key = (X, Y) => wrap(X, S) + ',' + wrap(Y, S), apexes = [];
  const shard = (edge, pos, base, depth, skew) => { for (let d = 0; d < depth; d++) { const f = 1 - d / depth, c = pos + base / 2 + skew * d, hw = (base / 2) * f;
      for (let u = Math.floor(c - hw); u <= Math.ceil(c + hw - 1); u++) { if (u < 0 || u >= (edge % 2 ? h : w)) continue; const [X, Y] = edge === 0 ? [x + u, y + d] : edge === 1 ? [x + w - 1 - d, y + u] : edge === 2 ? [x + u, y + h - 1 - d] : [x + d, y + u]; M.add(key(X, Y)); } }
    const ad = depth - 1, ac = Math.round(pos + base / 2 + skew * ad); apexes.push(edge === 0 ? [x + ac, y + ad] : edge === 1 ? [x + w - 1 - ad, y + ac] : edge === 2 ? [x + ac, y + h - 1 - ad] : [x + ad, y + ac]); };
  for (let e = 0; e < 4; e++) { const len = e % 2 ? h : w, n = 1 + Math.floor(h3(e, seed, 601) * (e === 2 ? 3 : 2.4)); let pos = Math.floor(h3(seed, e, 602) * 3);
    for (let k = 0; k < n && pos < len - 2; k++) { const corner = pos < 2 || k === n - 1, base = 3 + Math.floor(h3(k, e + seed, 603) * (corner ? 7 : 5)), depth = 2 + Math.floor(h3(e, k + seed, 604) * (corner ? 6 : 4)), skew = (h3(k, seed, 605 + e) - 0.5) * 1.1;
      shard(e, Math.min(pos, len - base), base, depth, skew); pos += base + 1 + Math.floor(h3(seed, k + e, 606) * Math.max(2, len / n - base)); } }
  for (const k of M) { const [X, Y] = k.split(',').map(Number), up = !M.has(key(X, Y - 1)), rt = !M.has(key(X + 1, Y)), dn = !M.has(key(X, Y + 1)), lt = !M.has(key(X - 1, Y));
    const inner = (up && Y > y) || (rt && X < x + w - 1), shade = (dn && Y < y + h - 1) || (lt && X > x);
    T(im, X, Y, R, inner && !shade ? b + 1.2 : shade && !inner ? b - 0.6 : b); }
  apexes.forEach(([X, Y], i) => { if (i % 2 === 0 && M.has(key(X, Y))) T(im, X, Y, MO, 0); });
  return M;
}

// ---------------------------------------------------------------- floors in section (critics' round 1)
// a course of tiles seen in section along the torus: widths (summing to S) from x0, each tile d rows deep: row 0 its worn top (the
// top value, FS 5, a step less on dark-fired tiles), the body FS 3 (the firing shifts it half a step), its east arris lit, its west dark;
// 1 px lime joints; the dark line of the bed joint under the course (row d). o.skip(i) leaves tile i for the caller. Returns the tiles
export function tileCourse(im, x0, widths, d, seed, o = {}) {
  const S = im.w, tiles = []; let x = x0;
  widths.forEach((w, i) => { const v = h3(i, seed, 701), R = v < 0.1 ? RU : FS, b = R === RU ? 2 : 3 + (v < 0.3 ? -0.4 : v > 0.82 ? 0.4 : 0), t0 = { i, x, w, v, R, b };
    tiles.push(t0); if (!(o.skip && o.skip(i))) for (let j = 0; j < d; j++) for (let k = 0; k < w; k++) { const X = x + k;
      if (k === w - 1) { T(im, X, j, GM, j === 0 ? 1 : 0); continue; }                                                     // the joint
      let t = b; if (j === 0) { T(im, X, j, R === RU ? RU : FS, R === RU ? 3 : v < 0.3 ? 4 : 5); continue; }
      if (k === w - 2) t += 0.6; else if (k === 0) t -= 0.6; if (j === d - 1) t -= 0.5; if (o.t) t += o.t(i, k, j) || 0; T(im, X, j, R, t); }
    x += w; });
  for (let X = 0; X < S; X++) T(im, X, d, EA, 0);
  return tiles;
}
// clean single pixels out of rows y0..y1: a pixel unlike all eight neighbours takes the commonest of them
export function despeckle(im, y0 = 0, y1 = im.h) { const S = im.w, src = Uint32Array.from(im.d);
  for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) { const c = src[wrap(y, S) * S + wrap(x, S)], cnt = new Map(); let same = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const n = src[wrap(y + j, S) * S + wrap(x + i, S)]; if (n === c) same++; cnt.set(n, (cnt.get(n) || 0) + 1); }
    if (!same) { let best = c, bn = 0; for (const [k, v] of cnt) if (v > bn) { bn = v; best = k; } im.d[wrap(y, S) * S + wrap(x, S)] = best; } }
  return im; }

// ---------------------------------------------------------------- shelving fills (critics' round 1)
// a shelving fill is 256 square in bays of different shelf heights (the bays' shelves staggered), each shelf laid with groups and gaps
// lay(x0, x1, seed, pick): walk a shelf run from x0 to x1; pick(k, v, room) -> { w, draw(x) } (or null to leave the rest bare) for the
// k-th group with room px left; 2..6 px between groups, now and then a bare stretch of shelf
export function lay(x0, x1, seed, pick) {
  let x = x0 + 1 + Math.floor(h3(x0, seed, 11) * 7);
  for (let k = 0; k < 40 && x < x1 - 5; k++) {
    if (k > 0 && h3(k, seed, 14) < 0.18) { x += 9 + Math.floor(h3(k, seed, 15) * 20); continue; }
    const g = pick(k, h3(k, seed, 12), x1 - x - 1); if (!g) break; if (g.w > x1 - x - 1) continue;
    g.draw(x); x += g.w + 2 + Math.floor(h3(k, seed, 13) * 5); }
}
// the shelves of a bay with the clear height over each: [{ y, clear }] (the bay's shelves wrap: the first one's clear runs up to the last)
export const shelvesOf = (ys, S, th = 4) => ys.map((y, i) => ({ y, clear: y - (i ? ys[i - 1] : ys[ys.length - 1] - S) - th }));
// board edges for a boarded back of about pitch p that wraps on S (the boards differ by a pixel, so none falls at the seam)
export const boards = (S, p) => { const n = Math.round(S / p), xs = []; for (let i = 0; i <= n; i++) xs.push(Math.round((i * S) / n)); return xs; };

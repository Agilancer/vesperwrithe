// The Gallowswood's tree kit (woods_trees.mjs paints the species with it): limbs laid along splines and lit by their own
// turning surface, boles in bands with bark that has a grain of its own (oak plates, alder fissures, yew flutes, birch
// lenticels, willow braids, char checks), roots that flare into the ground, and leaf masses built of lobed clumps, lit as
// one form first and clump by clump second, with sky through them and tips hung under. Rules (docs/ART_BIBLE.md): master
// ramps only, one light (the moon, upper right: LIGHT), hard bands, texture in clusters, nothing rotated or scaled.
import { Img, hash, rng, clamp, lerp } from './px.mjs';
import { idx, LIGHT, BK, LF, GR, MO, CL, RT, LICH, SKY, OL, FUNG, BIR, CHAR } from './woods_kit.mjs';

const [L0, L1, L2] = LIGHT;
const fr = (v) => v - Math.floor(v);
// value noise on a lattice that may wrap in y (period py cells): smooth, so a warp made of it never tears
const vn = (x, y, sd, py = 0) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = (t) => t * t * (3 - 2 * t), w = (b) => (py ? ((b % py) + py) % py : b), h = (a, b) => hash(a, w(b), sd);
  return lerp(lerp(h(i, j), h(i + 1, j), s(u)), lerp(h(i, j + 1), h(i + 1, j + 1), s(u)), s(v)); };

// ---------------------------------------------------------------- curves
// Catmull-Rom through pts, a sample every `step` px: { x, y, s (arc length), tx, ty (unit tangent) }
export function curve(pts, step = 0.5) {
  const out = []; if (pts.length === 1) return [{ x: pts[0][0], y: pts[0][1], s: 0, tx: 0, ty: -1 }];
  const P = [pts[0], ...pts, pts[pts.length - 1]]; let s = 0, px = null, py = null;
  for (let i = 1; i < P.length - 2; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], [x2, y2] = P[i + 1], [x3, y3] = P[i + 2], n = Math.max(2, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let j = i === 1 ? 0 : 1; j <= n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t, cr = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3), x = cr(x0, x1, x2, x3), y = cr(y0, y1, y2, y3);
      if (px !== null) s += Math.hypot(x - px, y - py); out.push({ x, y, s }); px = x; py = y; } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; out[i].tx = (b.x - a.x) / l; out[i].ty = (b.y - a.y) / l; }
  return out;
}
// a point along a polyline at fraction f of its length (for hanging things off a limb)
export function along(pts, f) { const C = curve(pts, 1), s = f * C[C.length - 1].s; return C.find((p) => p.s >= s) || C[C.length - 1]; }

// ---------------------------------------------------------------- limbs
// A limb along a spline through pts, w0 wide at its root and w1 at its tip. Every pixel is lit by the surface it is on (a
// round limb turning under the moon), in hard bands; thick limbs carry a grain along their length. o.R ramp (BK), o.b
// base, o.rim a moon rim on the lit crest, o.moss moss along the top (0..1), o.broken a torn pale end, o.twigs n twigs off
// the tip, o.clip(x, y) -> false to keep a pixel off, o.ease taper curve, o.dark shade the whole limb (back limbs).
export function limb(img, pts, w0, w1, o = {}) {
  const R = o.R || BK, b = (o.b ?? 2) - (o.dark ?? 0), C = curve(pts, 0.45), tot = C[C.length - 1].s || 1, seed = o.seed ?? (Math.round(pts[0][0] * 7 + pts[0][1] * 13) & 1023), best = new Map();
  for (const p of C) { const f = p.s / tot, r = Math.max(0.5, lerp(w0, w1, o.ease ? Math.pow(f, o.ease) : f) / 2), nx = -p.ty, ny = p.tx, rr = Math.max(r, 0.72), K = Math.ceil(rr + 1);
    for (let dy = -K; dy <= K; dy++) for (let dx = -K; dx <= K; dx++) { const X = Math.floor(p.x) + dx, Y = Math.floor(p.y) + dy; if (!img.in(X, Y) || (o.clip && !o.clip(X, Y))) continue;
      const ox = X + 0.5 - p.x, oy = Y + 0.5 - p.y, d = Math.hypot(ox, oy) / rr; if (d > 1) continue; const key = Y * img.w + X, e = best.get(key);
      if (!e || e[0] > d) best.set(key, [d, clamp((ox * nx + oy * ny) / rr, -1, 1), p.s, r, nx, ny]); } }
  for (const [key, [d, q, s, r, nx, ny]] of best) { const X = key % img.w, Y = (key / img.w) | 0, nz = Math.sqrt(Math.max(0, 1 - q * q)), Nx = q * nx, Ny = q * ny, l = Nx * L0 + Ny * L1 + nz * L2;
    let t = b + (l > 0.78 ? 2 : l > 0.46 ? 1 : l > 0.08 ? 0 : l > -0.32 ? -1 : -2);
    if (r >= 2.6 && Math.abs(q) < 0.86) { const g = q * r + 1.4 * Math.sin(s / 11 + seed) + 0.8 * Math.sin(s / 4.3 + seed * 2), sp = r > 6 ? 3.4 : 2.8; if (fr(g / sp) < 1 / sp + 0.04 && hash(Math.floor(s / 7), Math.floor(g / sp), seed) > 0.28) t -= 1; }
    let c = idx(R, t);
    if (o.moss && -Ny > 0.5 && vn(s / 5, q * 2, seed + 9) < o.moss) c = idx(MO, 2 + (l > 0.5 ? 2 : l > 0.1 ? 1 : 0));
    if (o.rim && l > 0.8 && Math.abs(q) > 0.72 && r > 1.6) c = o.rim === true ? CL[3] : o.rim;
    img.px(X, Y, c); }
  const tip = C[C.length - 1];
  if (o.broken) { const r = Math.max(1, w1 / 2), n = Math.max(2, Math.round(r * 1.6));   // splinters along the tangent, the pale heart of the wood in the break
    for (let k = 0; k < n; k++) { const q = (k / (n - 1)) * 2 - 1, L = 1 + Math.floor(hash(k, 3, seed) * (r + 2)), bx = tip.x - tip.ty * q * r, by = tip.y + tip.tx * q * r;
      for (let j = 0; j < L; j++) { const X = Math.floor(bx + tip.tx * j), Y = Math.floor(by + tip.ty * j); if (!o.clip || o.clip(X, Y)) img.px(X, Y, (o.brokenR || RT)[j === L - 1 ? 3 : q < 0.2 ? 5 : 4]); } } }
  if (o.twigs) twigs(img, tip.x, tip.y, tip.tx, tip.ty, o.twigs, { R, b: b - 1, seed: seed + 5, len: o.twigLen ?? 14, clip: o.clip });
  return C;
}
// fine twigs fanned from (x, y) along (tx, ty): one pixel wide, forking once
export function twigs(img, x, y, tx, ty, n, o = {}) { const r = rng((o.seed || 1) * 31 + 7), len = o.len ?? 14, R = o.R || BK, b = o.b ?? 1;
  for (let k = 0; k < n; k++) { const a = Math.atan2(ty, tx) + (r() - 0.5) * (o.spread ?? 1.5), L = len * (0.5 + r() * 0.7), ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L - (o.lift ?? 0) * L * 0.3;
    const mx = x + Math.cos(a) * L * 0.5 + (r() - 0.5) * 3, my = y + Math.sin(a) * L * 0.5 + (r() - 0.5) * 3;
    seg(img, [[x, y], [mx, my], [ex, ey]], idx(R, b), o.clip);
    if (r() < 0.6) { const a2 = a + (r() < 0.5 ? -1 : 1) * (0.4 + r() * 0.5), L2 = L * 0.45; seg(img, [[mx, my], [mx + Math.cos(a2) * L2, my + Math.sin(a2) * L2]], idx(R, b), o.clip); } } }
// a one-pixel line along a polyline (no gaps, no doubled corners)
export function seg(img, pts, c, clip) { let lx = null, ly = null; for (const p of curve(pts, 0.4)) { const X = Math.floor(p.x), Y = Math.floor(p.y); if (X === lx && Y === ly) continue; if (!clip || clip(X, Y)) img.px(X, Y, c); lx = X; ly = Y; } }

// ---------------------------------------------------------------- boles
// A standing bole from row y0 down to y1: cx(y) its middle, w(y) its width. Lit as a cylinder in four bands, a moon rim
// down its east edge broken where the furrows reach it. style: 'oak' (plates and cross-checks), 'alder' (finer, darker
// fissures), 'willow' (a braided net), 'yew' (flutes and flakes), 'birch' (white, lenticels, a black foot), 'char'
// (alligator checks), 'ash' (smooth, faint). o.period: the bark repeats every `period` rows (a stacked trunk: rows are
// read as (y + o.phase) mod period, so rounds stack seamlessly). o.knots [{ y, u, r }]: burrs the grain flows around.
// o.moss { west, foot, n }: damp moss on the shaded side and round the foot. o.lichen n patches. o.R, o.b ramp and base.
export function bole(img, o) {
  const st = o.style || 'oak', seed = o.seed ?? 3, R = o.R || { oak: BK, alder: BK, willow: BK, yew: RT, birch: BIRCH, char: CHARR, ash: BK }[st] || BK, b = o.b ?? { oak: 2, alder: 1, willow: 2, yew: 2, birch: 3, char: 1, ash: 2 }[st] ?? 2;
  const P = o.period || 0, cyc = (y) => (P ? (((y + (o.phase || 0)) % P) + P) % P : y), pw = o.plate ?? { oak: 5, alder: 4, willow: 4.5, yew: 9, birch: 99, char: 4.5, ash: 7 }[st] ?? 5;
  const cx = typeof o.cx === 'function' ? o.cx : () => o.cx, wf = typeof o.w === 'function' ? o.w : () => o.w, knots = o.knots || [], moss = o.moss || {}, rimC = o.rim ?? CL[3], rimC2 = o.rim2 ?? CL[2];
  const segL = { oak: 12, alder: 16, willow: 8, yew: 32, char: 6, ash: 24 }[st] ?? 12, chk = { oak: 16, alder: 24, willow: 0, yew: 0, char: 6, ash: 0 }[st] ?? 0;
  const out = [];   // the rows, for callers: [y, x0, x1]
  for (let y = o.y0; y < o.y1; y++) { const c = cx(y), ww = wf(y), x0 = c - ww / 2, x1 = c + ww / 2, Y = cyc(y), X0 = Math.round(x0), X1 = Math.round(x1); out.push([y, X0, X1]);
    // the grain coordinate across the bole: angle round the cylinder in plates, warped by smooth noise (periodic in y)
    const phi = (x) => { const u = clamp((x - x0) / (x1 - x0), 0, 1), th = Math.asin(u * 2 - 1) + Math.PI / 2, ph0 = (th * Math.max(8, ww)) / (2 * pw);
      let w = (vn(ph0 * 0.7, Y / 14, seed, P ? P / 14 : 0) - 0.5) * (st === 'willow' ? 2.6 : st === 'yew' ? 0.9 : 1.3);
      for (const k of knots) { const dy = (y - k.y) / (k.r * 2.2), du = (u - k.u) * ww / (k.r * 2.2), f = Math.exp(-(dy * dy + du * du) * 1.6); w += f * Math.sign(u - k.u || 1) * 1.1; }
      return ph0 + w; };
    for (let x = X0; x < X1; x++) { if (o.clip && !o.clip(x, y)) continue; const u = (x + 0.5 - x0) / (x1 - x0), nx = clamp(u * 2 - 1, -1, 1), nz = Math.sqrt(1 - nx * nx), l = nx * L0 + nz * L2;
      let t = b + (l > 0.7 ? 1 : l > 0.44 ? 0 : l > 0.04 ? -1 : -2), c = 0;
      const p0 = phi(x), p1 = phi(x + 1), p2 = phi(x + 2), p3 = phi(x + 3), k = Math.floor(p0), f = fr(p0), wide = ww >= 30 && Math.abs(nx) < 0.62 && st !== 'yew' && st !== 'birch';
      const c0 = Math.floor(p1) !== k, c1 = Math.floor(p2) !== Math.floor(p1), c2 = Math.floor(p3) !== Math.floor(p2), cross = c0 || (wide && c1), kk = c0 ? k : Math.floor(p1);
      const segN = Math.floor((Y + hash(kk, 5, seed) * segL) / segL), open = (P ? hash(kk, ((segN % (P / segL)) + P / segL) % (P / segL), seed) : hash(kk, segN, seed)) > (st === 'alder' ? 0.12 : st === 'oak' ? 0.22 : 0.3);
      const seam = cross && open;
      if (st === 'yew') { const g = Math.sin(f * Math.PI * 2); t = Math.min(b + 1, t + (g > 0.55 ? 1 : g < -0.6 ? -1 : 0)); if (cross) t -= 1;
        if (hash(Math.floor(x / 3), Math.floor((Y + hash(k, 1, seed) * 9) / 5), seed + 4) > 0.88 && l > 0.3) c = idx(R, b + 1); }   // flakes lifting, the red under them   // flakes lifting, the red under them
      else if (st === 'birch') { if (!birchFoot(o, y, x, seed)) { t = b + (l > 0.6 ? 1 : l > 0.0 ? 0 : -1); const lb = Math.floor(Y / 4), h = hash(lb, Math.floor(x / 4), seed), sx = hash(lb, 2, seed);
          if (Y % 4 === 1 && h > 0.55 && u > 0.08 && u < 0.92) t = 0;   // lenticels: dark dashes across the stem
          else if (Y % 4 === 2 && h > 0.84 && u > 0.2 && u < 0.85) t = 1;
          if (sx > 0.93 && Y % 4 < 2 && Math.abs(u - 0.5) < 0.3) t = 0; }
        else { // the foot: black plates split by pale fissures, the white running down into them in tongues
          const fis = hash(Math.floor((x + (y >> 3)) / 3), Math.floor(y / 5), seed + 6) > 0.7 && (x + (y >> 3)) % 3 === 1;
          c = fis ? BIRCH[2 + (l > 0.4 ? 1 : 0)] : idx(CHARR, 1 + (l > 0.5 ? 1 : 0) + (hash(x >> 1, y >> 2, seed) > 0.82 ? 1 : 0)); } }
      else { if (seam) t -= st === 'oak' || st === 'char' ? 2 : 1;
        else { // a plate: its east lip takes the light where a furrow follows it; cross-checks break it into blocks; a plate here
          // and there sits proud or sunk (its own tone)
          if ((wide ? c2 : c1) && l > 0.05 && st !== 'ash') t += 1;
          else if (cross && !open && l > 0.3) t += 1;   // where a furrow closes, the plates meet in a ridge
          if ((st === 'oak' || st === 'char' || st === 'willow') && hash(kk, P ? ((segN % (P / segL)) + P / segL) % (P / segL) : segN, seed + 13) < 0.16) t -= 1;
          const hc = chk >> 1, yc = chk ? Y + Math.floor(hash(k, 9, seed) * chk) : 0, ci = chk ? Math.floor(yc / hc) : 0, cn = P && chk ? ((ci % (P / hc)) + P / hc) % (P / hc) : ci, on = chk && hash(k, cn, seed + 20) > 0.42;
          if (on && yc % hc === 0 && f > 0.12 && f < 0.88) t -= st === 'char' ? 2 : 1;
          else if (on && yc % hc === 1 && f > 0.2 && f < 0.8 && l > 0) t += 1; } }
      if (x === X1 - 1 && o.rim !== false && !seam) c = (Y + Math.floor(hash(k, 4, seed) * 5)) % 9 < 6 ? rimC : rimC2;
      if (x === X0) t = Math.min(t, b - 2);
      // damp moss: the shaded side and the foot, in patches that gather in the furrows
      if (!c && (moss.west || moss.foot)) { const fy = moss.foot ? clamp(1 - (o.y1 - y) / moss.foot, 0, 1) : 0, fw = moss.west ? clamp((0.42 - u) / 0.42, 0, 1) * moss.west : 0, n = vn(x / 3.2, Y / 4.5, seed + 21, P ? P / 4.5 : 0) + (seam ? 0.12 : 0);
        if (n < Math.max(fy * 0.9, fw) * 0.75) c = idx(MO, (moss.b ?? 2) + (l > 0.4 ? 2 : l > 0 ? 1 : 0) + (seam ? -1 : 0)); }
      img.px(x, y, c || idx(R, t)); } }
  // burrs: a swelling with a dark eye, its lower lip in the light
  for (const k of knots) { const row = out.find((r) => r[0] === Math.round(k.y)); if (!row) continue; const kx = row[1] + k.u * (row[2] - row[1]);
    img.ellipse(kx, k.y, k.r, k.r * 0.8, (x, y, u, v) => { const d = Math.hypot(u, v), l = u * L0 + v * L1; return idx(R, b + (d < 0.38 ? -2 : d < 0.62 ? (l < 0 ? -1 : 1) : l > 0.2 ? 1 : l < -0.3 ? -1 : 0)); }); }
  for (let n = 0; n < (o.lichen || 0); n++) { const r = rng(seed * 17 + n), y = o.y0 + 8 + r() * (o.y1 - o.y0 - 16), row = out.find((q) => q[0] === Math.round(y)); if (!row) continue;
    const x = row[1] + (0.45 + r() * 0.4) * (row[2] - row[1]), rx = 1.6 + r() * 2.2; img.ellipse(x, y, rx, rx * 0.75, (px, py, u, v) => (img.a(px, py) ? idx(LICH, 1 + (u + v < -0.2 ? 0 : 1) + (Math.hypot(u, v) < 0.4 ? 1 : 0)) : 0)); }
  return out;
}
const birchFoot = (o, y, x, seed) => o.foot !== undefined && y > o.y1 - o.foot * (0.55 + 0.35 * vn(x / 2.5, 0, seed + 3) + 0.5 * (hash(Math.floor(x / 2), 7, seed) > 0.6 ? hash(Math.floor(x / 2), 8, seed) : 0));
// the birch's own ramp: night shadow up to moon-white (bone ash), and charcoal for the black of its foot
export const BIRCH = BIR, CHARR = CHAR;

// ---------------------------------------------------------------- roots
// Root toes spreading from the foot of a bole of width w standing at (cx, yb): each springs from the flare well up the
// bole, arches over and runs down into the ground, where the ground line swallows it (nothing of a toe shows under yb
// but `fall`). o.ext [west, east]: how far a toe may reach each way. o.fall [{ s, at, run }]: the ground drops away at
// 45 degrees from `at` px out on side s, and one root goes down that bank, lying on it (the picture is `run` rows deeper).
export function rootFlare(img, cx, yb, w, o = {}) {
  const R = o.R || BK, b = o.b ?? 2, r = rng((o.seed || 1) * 7 + 3), n = o.n ?? 2, ext = o.ext || [1e9, 1e9], keep = (X, Y) => Y <= yb;
  for (const s of [-1, 1]) for (let k = n - 1; k >= 0; k--) { let len = (o.len ?? 22) * (0.75 + r() * 0.6) + k * 10; const x0 = cx + s * w * (0.18 + k * 0.1), y0 = yb - (o.rise ?? 22) * (1 - k * 0.22), lim = ext[s < 0 ? 0 : 1] - Math.abs(x0 - cx);
    if (lim < 4) continue; len = Math.min(len, lim); const th = (o.thick ?? 11) - k * 2.5;
    limb(img, [[x0 - s * 2, y0 - 6], [x0 + s * len * 0.3, yb - th * 0.55], [x0 + s * len * 0.7, yb - 1], [x0 + s * len, yb + th * 0.4]], th, 2.6, { R, b: b + (s > 0 ? 0 : -1), clip: keep, moss: o.moss, seed: (o.seed || 1) + k * 3 + (s > 0 ? 50 : 0) }); }
  for (const { s, at, run } of o.fall || []) { const gl = yb - 2, x = cx + s * at;
    limb(img, [[x - s * Math.min(14, at * 0.6), gl - 9], [x - s * 2, gl - 3], [x + s * 6, gl + 3], [x + s * run, gl + run - 2]], 8, 2.4, { R, b: b + (s > 0 ? 0 : -1), moss: o.moss });
    if (run > 20) limb(img, [[x + s * run * 0.45, gl + run * 0.45 - 3], [x + s * run * 0.7, gl + run * 0.45 + 3], [x + s * (run * 0.7 + 4), gl + run * 0.7 + 4]], 3.4, 1.4, { R, b: b - 1 }); }
}

// ---------------------------------------------------------------- leaves
// Clump outlines by kind (a in radians round the clump, k its own seed): how far its edge stands out at that angle.
// oak: broad lobes; round: barely broken; spray: leaf tips hung down; pad: flat, needled, ragged at its ends; fine: small
// and open (birch, thorn); strand: long and narrow (willow).
const SHAPE = {
  oak: (a, k) => 0.16 * Math.max(0, Math.cos(5 * a + k * 6)) + 0.08 * Math.cos(9 * a + k * 3) - 0.06,
  round: (a, k) => 0.07 * Math.cos(7 * a + k * 6),
  spray: (a, k) => (Math.sin(a) > 0 ? 0.42 * Math.pow(Math.max(0, Math.cos(4 * (a - Math.PI / 2) + k * 4)), 6) : 0.1 * Math.cos(6 * a + k * 5)),
  pad: (a, k) => 0.22 * Math.pow(Math.abs(Math.cos(a)), 6) * (0.6 + 0.4 * Math.cos(11 * a + k * 7)) + 0.05 * Math.cos(13 * a + k * 2),
  fine: (a, k) => 0.24 * Math.max(0, Math.cos(4 * a + k * 6)) - 0.12,
  strand: (a, k) => 0.1 * Math.cos(3 * a + k * 6),
};
// A leaf mass: `masses` [{ x, y, rx, ry, z?, cs? }] laid back to front, each a form lit as a whole (its upper right to the
// moon, its belly and lower left in shade, z lifting or sinking it a band) and built of lobed clumps, each with its own lit
// crest and a dark lip on its shaded side, so the form reads first and the leaves second. Clumps thin out towards a
// mass's edge (a ragged silhouette, never a drawn curve); holes let the sky through; tips hang under its lower edges.
// o: R ramp (dark to light) and b base; cell clump size; shape (SHAPE); flat (clumps squashed: pads); crest a colour for
// the very lightest clusters; holes (how many per mass); tips (longest hung tip, px); ao (belly shade); clip(x,y);
// under: paint only under what is already there (leaves behind); seed.
export function leafMass(img, masses, o = {}) {
  const R = o.R || LF, b = o.b ?? 2, seed = o.seed ?? 1, sh = SHAPE[o.shape || 'oak'], cell = o.cell ?? 7, lay = new Img(img.w, img.h), T = new Int8Array(img.w * img.h).fill(-99), M = new Int16Array(img.w * img.h).fill(-1);
  // the form the masses make together (o.form, or their bounds): its upper right is the moon's, its lower left the night's
  let F = o.form; if (!F) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const m of masses) { x0 = Math.min(x0, m.x - m.rx); x1 = Math.max(x1, m.x + m.rx); y0 = Math.min(y0, m.y - m.ry); y1 = Math.max(y1, m.y + m.ry); } F = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, rx: (x1 - x0) / 2, ry: (y1 - y0) / 2 }; }
  const gw = o.global ?? 0.5, cw = o.clump ?? 1;
  masses.forEach((m, mi) => { const r = rng(seed * 97 + mi * 13 + 1), cs = cell * (m.cs ?? 1), sx = cs * 0.9, sy = cs * (o.flat ? 0.46 : 0.7), clumps = [];
    for (let gy = m.y - m.ry - cs; gy < m.y + m.ry + cs; gy += sy) for (let gx = m.x - m.rx - cs; gx < m.x + m.rx + cs; gx += sx) {
      const x = gx + (r() - 0.5) * sx * 0.8 + (Math.round((gy - m.y) / sy) & 1) * sx * 0.5, y = gy + (r() - 0.5) * sy * 0.7, U = (x - m.x) / m.rx, V = (y - m.y) / m.ry, d = Math.hypot(U, V);
      if (d > 1.0 || (d > 0.78 && r() > (1.0 - d) / 0.22 + 0.2)) continue;
      const ax = cs * (0.62 + r() * 0.3) * (d > 0.75 ? 0.85 : 1), ay = ax * (o.flat ? 0.4 + r() * 0.12 : 0.7 + r() * 0.14); clumps.push([x, y, ax, ay, r() * 10]); }
    clumps.sort((p, q) => (o.down ? p[1] - q[1] : q[1] - p[1]) || p[0] - q[0]);   // the lower bunches first: each hangs its shadowed lip over the one under it
    for (const [x, y, ax, ay, k] of clumps) { const K = Math.ceil(Math.max(ax, ay) * 1.5), U = (x - m.x) / m.rx, V = (y - m.y) / m.ry, Lm = U * L0 + V * L1, Lg = ((x - F.x) / F.rx) * L0 + ((y - F.y) / F.ry) * L1;
      const mac = Lm * 0.75 + Lg * gw + (m.z ?? 0) * 0.4 - (V > 0.25 ? (V - 0.25) * (o.ao ?? 1.0) : 0) + (k / 10 - 0.5) * 0.16, tb = mac > 0.42 ? 2 : mac > 0.02 ? 1 : mac > -0.42 ? 0 : -1;
      for (let Y = Math.floor(y - K); Y <= y + K; Y++) for (let X = Math.floor(x - K); X <= x + K; X++) { if (!img.in(X, Y) || (o.clip && !o.clip(X, Y))) continue;
        const a = (X + 0.5 - x) / ax, q = (Y + 0.5 - y) / ay, rr = Math.hypot(a, q), lim = 1 + sh(Math.atan2(q, a), k); if (rr > lim) continue;
        const lc = (a * L0 + q * L1) / lim, e = rr / lim;
        // the form in bands, read at the bunch's own heart (so a band ends where a bunch ends), then the bunch: a lit
        // crescent on its moon side, a dark lip where it hangs over the next
        let t = tb;
        if (cw && e > 0.5 && lc > 0.34 && t >= 0) t += 1;
        else if (cw && e > 0.66 && lc < -0.38 && t <= 1) t -= 1;
        const i = Y * img.w + X; T[i] = t; M[i] = mi; } }
    // a mass laid over another is parted from it by a line of its own darkest tone, on its shaded side only
    for (let Y = 0; Y < img.h; Y++) for (let X = 0; X < img.w; X++) { const i = Y * img.w + X; if (M[i] !== mi) continue; const below = Y + 1 < img.h ? M[i + img.w] : -1, left = X > 0 ? M[i - 1] : -1;
      if ((below >= 0 && below < mi) || (left >= 0 && left < mi && Math.abs((Y - m.y) / m.ry) < 0.9)) T[i] = Math.min(T[i], -1); } });
  // pockets: deep shade inside the crown, a few of them open to the sky (o.sky of them), nearer its edge than its heart
  const H = o.holes ?? 2; if (H) masses.forEach((m, mi) => { const r = rng(seed * 61 + mi * 7 + 3), n = Math.round(H * Math.min(1.8, (m.rx * m.ry) / 2400));
    for (let h = 0; h < n; h++) { const a = -Math.PI * (0.1 + r() * 1.2), d = 0.42 + r() * 0.4, hx = m.x + Math.cos(a) * m.rx * d, hy = m.y + Math.sin(a) * m.ry * d * 0.7, hr = cell * (0.5 + r() * 0.6), open = r() < (o.sky ?? 0.4);
      for (let j = 0; j < 2; j++) { const ex = hx + (r() - 0.5) * hr * 1.6, ey = hy + (r() - 0.5) * hr * 0.5, er = hr * (0.6 + r() * 0.4), k = r() * 10;
        for (let Y = Math.floor(ey - er * 1.3); Y <= ey + er * 1.3; Y++) for (let X = Math.floor(ex - er * 1.3); X <= ex + er * 1.3; X++) { if (!img.in(X, Y)) continue; const u = (X + 0.5 - ex) / er, v = (Y + 0.5 - ey) / (er * 0.75); if (Math.hypot(u, v) < 1 + sh(Math.atan2(v, u), k) && M[Y * img.w + X] === mi) T[Y * img.w + X] = open ? -99 : -2; } } } });
  // no tone stands alone: a pixel unlike all four of its neighbours takes theirs (texture in clusters, never specks)
  for (let pass = 0; pass < 2; pass++) for (let Y = 1; Y < img.h - 1; Y++) for (let X = 1; X < img.w - 1; X++) { const i = Y * img.w + X, t = T[i]; if (t === -99) continue; const n = [T[i - 1], T[i + 1], T[i - img.w], T[i + img.w]];
    if (n.some((v) => v === -99) || n.some((v) => v === t)) continue; const cnt = {}; for (const v of n) cnt[v] = (cnt[v] || 0) + 1; T[i] = +Object.entries(cnt).sort((p, q) => q[1] - p[1] || Math.abs(+p[0] - t) - Math.abs(+q[0] - t))[0][0]; }
  // edges: a crest where the light finds a clump's top against the sky, the underside dark, tips hung under it
  const at = (X, Y) => (X >= 0 && Y >= 0 && X < img.w && Y < img.h ? T[Y * img.w + X] : -99);
  for (let Y = 0; Y < img.h; Y++) for (let X = 0; X < img.w; X++) { const t = at(X, Y); if (t === -99) continue; let tt = t;
    if (at(X, Y - 1) === -99 && t >= 1) tt = t + 1; else if (at(X, Y + 1) === -99 && t <= 1) tt = Math.min(t, 0) - 1; else if (at(X - 1, Y) === -99 && t <= 0) tt = t - 1;
    lay.px(X, Y, tt >= 3 && o.crest ? (tt > 3 || hash(X >> 1, Y >> 1, seed) > 0.5 ? o.crest : idx(R, b + 2)) : idx(R, b + Math.min(tt, 2))); }
  if (o.tips !== 0) { const len = o.tips ?? 3; for (let X = 0; X < img.w; X++) for (let Y = img.h - 2; Y >= 0; Y--) { if (at(X, Y) === -99 || at(X, Y + 1) !== -99) continue; const h = Math.floor(hash(Math.floor(X / 2), Math.floor(Y / 6), seed + 77) * (len + 1)) - (X & 1 ? 1 : 0);
    for (let j = 1; j <= h; j++) if (!o.clip || o.clip(X, Y + j)) lay.px(X, Y + j, idx(R, b - 1 - (j === h ? 1 : 0))); } }
  // composite: over what is drawn, or (o.under) only into the empty pixels
  for (let i = 0; i < lay.d.length; i++) if (lay.d[i] >>> 24 && (!o.under || !(img.d[i] >>> 24))) img.d[i] = lay.d[i];
  return lay;
}
// leaves that hug a bole (ivy): small clumps over the bole's shaded side, up from its foot. rows: bole()'s rows
export function ivy(img, rows, o = {}) { const r = rng(o.seed ?? 9), masses = [], top = o.top ?? 0.5, n = o.n ?? 9;
  const y0 = rows[0][0], y1 = rows[rows.length - 1][0];
  for (let k = 0; k < n; k++) { const v = 1 - Math.pow(r(), 1.4) * top, y = y0 + v * (y1 - y0), row = rows[Math.min(rows.length - 1, Math.round(y - y0))], u = (o.side ?? 0.25) + (r() - 0.5) * 0.4;
    masses.push({ x: row[1] + u * (row[2] - row[1]), y, rx: 4 + r() * 7, ry: 5 + r() * 9, z: -0.3 }); }
  // the vine itself, under its leaves
  const st = rows.filter((q, i) => i % 12 === 0).map((q) => [q[1] + (o.side ?? 0.25) * (q[2] - q[1]) + Math.sin(q[0] / 9) * 3, q[0]]).filter((p) => p[1] > y1 - (y1 - y0) * top - 8);
  if (st.length > 1) seg(img, st, RT[1]);
  leafMass(img, masses, { R: o.R || IVY, b: 2, cell: 3.6, shape: 'oak', seed: o.seed ?? 9, holes: 0, tips: 1 });
}
export const IVY = [CL[0], LF[0], LF[1], LF[2], LF[3], LF[4], LF[5]];

// ---------------------------------------------------------------- outlines
// A selective outline: the dark (o, a tinted plum) round the shaded and lower sides, a tinted dark of the surface (lit)
// round the lit sides (top and east) or nothing there (lit === null), so the moon side is never shut in by a line.
export function selOutline(img, dark = OL, lit = null, o = {}) {
  const src = new Uint32Array(img.d), w = img.w, h = img.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] >>> 24 : 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (A(x, y) || (o.only && !o.only(x, y))) continue; const W = A(x + 1, y), E = A(x - 1, y), N = A(x, y + 1), S = A(x, y - 1);
    if (!(W || E || N || S)) continue; const litSide = (E || N) && !W && !S; if (litSide) { if (lit) img.d[y * w + x] = lit; } else img.d[y * w + x] = dark; }
  return img;
}
// bracket fungus stepping up a bole's lit side: shelves with lit tops, gills dark under
export function brackets(img, x, y, n, s = 1) { for (let k = 0; k < n; k++) { const w = 8 - k * 2 + (k & 1) * 3, yy = y - k * 7, xx = x + s * (k & 1) * 2;
  for (let i = 0; i < w; i++) { const X = xx + s * i, e = i > w - 3; img.px(X, yy - 1, FUNG[e ? 4 : 3]); img.px(X, yy, FUNG[e ? 3 : 2]); if (i < w - 1) img.px(X, yy + 1, FUNG[1]); if (i < w - 3) img.px(X, yy + 2, FUNG[0]); } } }
export { vn, fr };

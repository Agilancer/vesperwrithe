import {harness} from './_recast.mjs';
import * as PAL from '../palette.mjs';
// The plate rig: the Bulwark Knight's way of drawing (tools/art/foes/_bulwark.mjs), opened up so every sworn armour of
// the garrison can be painted on it with its own metal, build, helm, cloth and weapon. A skeleton measured off the hero
// (torso 17, thigh 15, shin 14.5), plates drawn as contours in the space of the bone they ride on with hard banded
// light, helm, gauntlets and sabatons pixelled by hand as grids, cloth on springs driven by the clip's real motion.
// Nothing is rotated or scaled as a bitmap: weapons are rasterised at angles where a line steps evenly, a loose helm
// is its grid slid row by row or turned a clean quarter. A kind gives plateRig() its look and gets back solve / figure
// and the helpers its clips need.
import { FG, ENV, HERO, C, clamp, lerp, bayer, grid, Frame, ribbon as ribbon0, dir, add as add0, sub, len, ikp, blend, LIGHT, unit, perp, dissolve, f, withAir, airOf } from './_garrison.mjs';
// A kind's own painters (its weapon, what hangs on him) are written in the pixels of a man of Straker's size. While
// the rig of a bigger man (cfg.Z) calls one, SC is that Z: every length such a painter lays off with add(), bar(),
// local() and ribbon() grows by it, and the tones it asks for are still asked in its own numbers. The contours are
// evaluated afresh at every pixel, so the weapon is the same weapon drawn larger, not a picture of it enlarged.
let SC = 1;
export const scaled = (Z, fn) => { const s0 = SC; SC = Z; try { return fn(); } finally { SC = s0; } };
export const scaleNow = () => SC;
const add = (a, u, t) => (t === undefined ? (SC === 1 ? add0(a, u) : [a[0] + u[0] * SC, a[1] + u[1] * SC]) : add0(a, u, t * SC));
const ribbon = (L, pts, ws, shade, o) => (SC === 1 ? ribbon0(L, pts, ws, shade, o) : ribbon0(L, pts, ws.map((w) => w * SC), (s, u, x, y, nx, ny) => shade(s, u / SC, x, y, nx, ny), o));

export { FG, ENV, HERO, C, clamp, lerp, bayer, grid, ribbon, dir, add, sub, len, blend, unit, perp, f, airOf };
export const O = FG.oath, GD = ENV.gold, LE = HERO.leather, WD = ENV.wood, SM = HERO.smear, VOID = C('#0e0814');
export const L2 = [LIGHT[0], LIGHT[1]], LZ = LIGHT[2];
export const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
export const neg = (v) => [-v[0], -v[1]];
export const px = (L, x, y, c) => L.px(Math.floor(x), Math.floor(y), c);
export const on = (L, q, c) => { const x = Math.floor(q[0]), y = Math.floor(q[1]); if (L.a(x, y)) L.px(x, y, c); };
// every pixel whose centre lies within ext of q0, in the frame (u along, n across): fn(a, b, x, y) -> colour or 0
export function local(L, q0, u, n, ext, fn) {
  if (SC !== 1) { const f0 = fn, k = SC; ext *= k; fn = (a, b, x, y) => f0(a / k, b / k, x, y); }
  const x0 = Math.floor(q0[0] - ext), x1 = Math.ceil(q0[0] + ext), y0 = Math.floor(q0[1] - ext), y1 = Math.ceil(q0[1] + ext);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + 0.5 - q0[0], dy = y + 0.5 - q0[1], c = fn(dx * u[0] + dy * u[1], dx * n[0] + dy * n[1], x, y);
    if (c) L.px(x, y, c);
  }
}
// angles at which a line steps evenly across the grid; a weapon is always drawn at the nearest of them
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
const ANG = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANG.push([v[0] / l, v[1] / l]); }
export const snapU = (u) => { let b = ANG[0], bd = -2; for (const a of ANG) { const d = a[0] * u[0] + a[1] * u[1]; if (d > bd) { bd = d; b = a; } } return b; };
// the side of a weapon the light falls on
export const litSide = (n) => (dot2(n, L2) >= 0 ? 1 : -1);
// rows slid along so the top leads (k > 0 forward): a grid nodding or thrown back with no pixel resampled
export const shear = (h, k) => {
  const rows = h.g, n = rows.length, sh = rows.map((_, r) => Math.round((n - 1 - r) * k)), lo = Math.min(...sh), w = Math.max(...rows.map((r) => r.length)) + Math.max(...sh) - lo;
  const mv = (q) => q && [q[0] + sh[clamp(q[1], 0, n - 1)] - lo, q[1]];
  return { ...h, g: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), at: mv(h.at), mt: mv(h.mt) };
};
// a grid turned a clean quarter, its front uppermost (the light still falls on what was its face)
export const quarter = (rows) => { const w = Math.max(...rows.map((r) => r.length)), R = rows.map((r) => r.padEnd(w, '.')); return Array.from({ length: w }, (_, r) => R.map((row) => row[w - 1 - r]).join('')); };

// a crescent smear about c from angle a0 to a1 (screen radians, clockwise), its outer edge the point's own path:
// a white rim against the blade, a pale band, the blue body breaking into dither toward the tail
export function drawSmear(L, sm, T) {
  const c = T(sm.c), a0 = sm.a0, a1 = sm.a1, R0 = Math.max(sm.ra, sm.rb) + 2, ccw = a1 < a0, sy = sm.sy || 1;
  for (let y = Math.floor(c[1] - R0); y <= Math.ceil(c[1] + R0); y++) for (let x = Math.floor(c[0] - R0); x <= Math.ceil(c[0] + R0); x++) {
    const dx = x + 0.5 - c[0], dy = (y + 0.5 - c[1]) / sy, r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const ro = lerp(sm.ra, sm.rb, t), w = sm.hard ? 1 + (Math.min(sm.w, 10) - 1) * Math.sin(Math.PI * Math.min(1, t * 1.1)) ** 0.85 : lerp(0.6, sm.w, t ** 1.3), d = ro - r; if (d < 0 || d > w) continue;
    const k = d / Math.max(1, w), fade = t * (1 - k * 0.8);
    const Z = sm.pal || SM;
    const c2 = sm.hard   // hard: solid bands of the ramp (a lit rim on the point's path, one body tone), no dither
      ? (d < Math.max(1, w * 0.34) ? Z[t > 0.22 ? 3 : 2] : Z[t > 0.5 ? 2 : 1])
      : d < 1.4 && t > 0.3 ? SM[t > 0.75 ? 3 : 2] : fade > 0.62 ? SM[2] : fade > 0.14 && bayer(x, y) < fade * 1.5 ? SM[fade > 0.35 ? 1 : 0] : 0;
    if (c2) L.px(x, y, c2);
  }
}
// the smear a point leaves going from ta to tb about c; dirn +1 clockwise on screen (over the top, forward), -1 the other way
export const arcOf = (c, ta, tb, w = 6, from = 0.4, dirn = 1, sy = 1) => {
  const qa = [ta[0] - c[0], (ta[1] - c[1]) / sy], qb = [tb[0] - c[0], (tb[1] - c[1]) / sy];
  const ra = len(qa), rb = len(qb), s0 = Math.atan2(qa[1], qa[0]); let a1 = Math.atan2(qb[1], qb[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  return { c, a0: lerp(s0, a1, from), a1, ra: lerp(ra, rb, from), rb, w, sy };
};
// a blade's smear: the whole sector its edge swept about the fist c, from angle a0 (the tail) to a1 (the blade as it
// is drawn), between radius r0 (a third of the way out) and r1 (the point): a white rim on the point's path, a pale
// band against the blade, the blue body behind it, breaking into dither toward the tail and toward the fist
export function drawFan(L, fn, T) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1 + 1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r < fn.r0 || r > fn.r1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = (r - fn.r0) / (fn.r1 - fn.r0), v = t * (0.45 + 0.55 * k);          // thinner toward the fist and the tail
    let c2 = 0;
    if (fn.hard) {   // solid, no dither: a crescent on the point's path (a lit rim, a pale band, one body tone), broad by the blade and tapering to nothing at its tail; a thin pale band lies along the blade itself
      // (one hard two-tone crescent: about 9 px at its widest, a pixel at the tail and a pixel where it meets the blade)
      const wid = 1 + (Math.min(9 * SC, (fn.r1 - fn.r0) * 0.5) - 1) * Math.sin(Math.PI * Math.min(1, t * 1.12)) ** 0.85, dp = fn.r1 - r;
      if (dp < wid) c2 = dp < Math.max(1, wid * 0.34) ? (t > 0.22 ? SM[3] : SM[2]) : SM[t > 0.5 ? 2 : 1];
      if (c2) L.px(x, y, c2); continue;
    }
    if (r > fn.r1 - 1.5) c2 = t > 0.55 ? SM[3] : t > 0.2 ? SM[2] : bayer(x, y) < t * 4 ? SM[1] : 0;
    else if (t > 0.86 && k > 0.2) c2 = SM[2];                                     // the pale band against the blade
    else if (v > 0.66) c2 = SM[1];
    else if (v > 0.1 && bayer(x, y) < v * 1.5) c2 = SM[v > 0.36 ? 1 : 0];
    if (c2) L.px(x, y, c2);
  }
}
// the fan a blade leaves about the fist c going from where its point was (ta) to where it is (tb); at most `sweep` rad of it
export const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7, r0 = 0.34) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { fan: 1, c, a0, a1, r0: r1 * r0, r1 };
};
// a thrust's streak: hard lines laid back along the weapon from its point, longest at the middle
export function drawStreak(L, st, T) {
  const tip = T(st.at), u = st.u, n = perp(u);
  for (const [off, l0, l1, c] of [[0, 2, st.len, SM[3]], [-1.5, 5, st.len * 0.8, SM[2]], [1.5, 6, st.len * 0.7, SM[2]], [-3, 9, st.len * 0.55, SM[1]], [3, 11, st.len * 0.45, SM[1]]])
    for (let t = l0; t < l1; t += 0.5) { const q = add(add(tip, u, -t), n, off); if (t > l1 * 0.6 && (st.hard ? t > l1 * 0.85 : bayer(Math.floor(q[0]), Math.floor(q[1])) < 0.45)) continue; px(L, q[0], q[1], c); }
}
// the oath-light leaving: a flame of it climbing out of the empty gorget, thinning as it goes
export function drawWisp(L, q, t) {
  const r = lerp(2.6, 0.9, t), h = lerp(4, 7, t);
  for (let y = -Math.ceil(h * 2); y <= Math.ceil(r + 1); y++) for (let x = -4; x <= 4; x++) {
    const yy = y + 0.5, xx = x + 0.5 + Math.sin(yy * 0.6 + t * 5) * 0.8 * (yy < 0 ? -yy / h : 0);
    const w = yy > 0 ? Math.sqrt(Math.max(0, r * r - yy * yy)) : r * Math.max(0, 1 + yy / (h * 2)) ** 0.8;
    if (Math.abs(xx) > w) continue;
    const core = Math.abs(xx) < w * 0.45 && yy > -h * 0.8, edge = Math.abs(xx) > w * 0.75;
    if (t > 0.45 && bayer(x + 9, y + 9) < (t - 0.45) * 1.6) continue;
    L.px(Math.floor(q[0]) + x, Math.floor(q[1]) + y, core ? O[yy < -h * 0.3 ? 3 : 4] : edge ? O[1] : O[2]);
  }
}
// a straight bar along a snapped direction, hw px to each side: tone(t, s) -> colour (s across, + the lit side)
export function bar(L, a, u, t0, t1, hw, tone) {
  const n = perp(u), lit = litSide(n), k = SC;
  for (let t = t0 * k; t <= t1 * k; t += 0.35) for (let s = -hw * k; s <= hw * k + 0.01; s += 0.35) { const q = add0(add0(a, u, t), n, s), c = tone(t / k, (s * lit) / k); if (c) px(L, q[0], q[1], c); }
}

// sabatons: lames over the instep, a pointed toe. Drawn with the ankle at `at`
const SAB = {
  flat: { at: [2, 1], g: ['.3443.....', '.244551...', '.2344556..', '1233445565'] },
  tip: { at: [2, 1], g: ['.343.....', '.24451...', '.234451..', '.1234555.', '...12345.', '.....123.'] },
  heel: { at: [2, 1], g: ['.343...56', '.244515..', '.23445...', '.1233....'] },
};
// gauntlets: the wrist's dark cuff line at the left, the knuckle ridge catching the light at the right
const GAUNT = {
  fist: { r: ['0345..', '034565', '023454', '0.233.'], dr: ['03....', '0345..', '.03565', '..2344', '...22.'], d: ['0000', '3455', '2345', '2356', '.24.'] },
  open: { r: ['0345...', '0345565', '0234443', '0.22...'], dr: ['03....', '0345..', '.03555', '..2.44', '....22'], d: ['0000', '3455', '2345', '2.3.4', '2.3.3'] },
};

// ------------------------------------------------------------------------------------------------ the rig
// cfg: M (a seven-tone metal ramp), k (how much taller than a man: bones and plates grow, pixels do not), wide (plate
// girth, default k), helm { g rows, at (top of the neck), mt (where a crest hangs from), pal (its own chars) }, torso
// (q) -> colour | undefined to paint over the breastplate, shN / shF (how far forward the near and far shoulders sit), mail (ramp: upper arms in mail), pauldron (size) and
// pauldronTrim (ramp), sab (sabaton grids), weapon (L, hand, u, p, R, n) and wlen (fist to point), hooks back / skirt /
// over / crest (L, ctx) drawn behind everything, over the legs, over the chest, behind the helm; springs { field:
// [from 'neck' | 'hip', K, C, gx, gy] }; stand (the pose every other is given over).
// Pose fields (feet at y = 0, x forward, heights up): hip [x, h], lean, curl, tw (shoulders turned), an [upper, bend]
// or anT [x, h] the near arm, af / afT the far one, both (the far hand on the weapon, that far along it from the near),
// w the weapon's angle (dir(): 0 down, 90 forward, 180 up), wn: null (hand empty), wf (the same thing in the far hand, at that angle), wBack (weapon behind the body),
// floorW [x, h, angle] (floorBack: under the body), pz (the near pauldron drawn smaller, tucked), fn / ff feet [x, ankle h, pitch], ht the helm's nod, hx / hy its nudge, eye (the oath-light:
// 0 steady, 1 flared, 2 and 3 failing, 4 out), helmOff { x, h, k: 'air' | 'side', eye }, wisp { at, t }, smear, streak.
export function plateRig(cfg) {
  const Z = cfg.Z || 1, grow = (p) => growPose(p, Z);
  const S = cfg.M || FG.steel, k = (cfg.k || 1) * Z, wd = (cfg.wide || cfg.k || 1) * Z, top = S.length - 1, RIM = cfg.rim ?? 4, cw = cfg.chest || 1, aw = cfg.armW || 1;
  const B = { T: 17 * k, UA: 8.6 * k, FA: 7.8 * k, TH: 15 * k, SH: 14.5 * k, ANK: 3 * Z, ...Object.fromEntries(Object.entries(cfg.B || {}).map(([key, v]) => [key, v * Z])) };
  const st = (i, far) => S[clamp(i - (far ? 1 : 0), 0, top)];
  const steelMap = (far = 0) => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [String(i), S[clamp(i - far, 0, top)]]));
  const G = (rows, extra = {}, far = 0) => grid(rows, { ...steelMap(far), ...extra });
  const sabs = cfg.sab || SAB;
  const SABATON = Object.fromEntries(Object.entries(sabs).map(([key, v]) => [key, [0, 1].map((far) => ({ im: G(v.g, {}, far), at: v.at }))]));
  const HC = new Map();
  function handImg(shape, u, far) {
    const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
    if (HC.has(key)) return HC.get(key);
    const H = GAUNT[shape] || GAUNT.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-6]/g, (c) => String(clamp(7 - +c, 1, 6))));
    const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
    const img = G(rows, {}, far ? 1 : 0), r = { img, c: [img.w / 2, img.h / 2] }; HC.set(key, r); return r;
  }

  // ---- the skeleton
  function solve(p0) {
    if (SC !== 1) return scaled(1, () => solve(p0));
    const p = grow(p0);
    const hip = [Math.round(p.hip[0]), -Math.round(p.hip[1])], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), f1 = perp(u1), f2 = perp(u2), tw = p.tw || 0;
    const bt = p.sq ? B.T * (1 - p.sq) : B.T, mdl = add(hip, u1, bt / 2), neck = add(mdl, u2, bt / 2);
    const shN = add(add(neck, u2, -2.4 * k), f2, ((cfg.shN ?? -1.6) + tw * 1.6) * k), shF = add(add(neck, u2, -2.8 * k), f2, ((cfg.shF ?? 2.4) - tw * 0.8) * k);
    const arm = (sh, a, tgt, bend) => {
      if (tgt) { const r = ikp(sh, [tgt[0], -tgt[1]], B.UA, B.FA, bend); return { sh, el: r.mid, hand: r.end }; }
      const el = add(sh, dir(a[0]), B.UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), B.FA) };
    };
    const armN = arm(shN, p.an || [10, 40], p.anT, p.anB ?? 1);
    let afT = p.afT; const wu = snapU(dir(p.w ?? 90));
    if (p.both !== undefined) { const q = add(armN.hand, wu, p.both); afT = [q[0], -q[1]]; }
    const armF = arm(shF, p.af || [-8, 30], afT, p.afB ?? 1);
    const leg = (root, ft) => { const r = ikp(root, [ft[0], -ft[1] - B.ANK], B.TH, B.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: ft[2] || 0 }; };
    const at = (u0, v0 = 0) => { const u = u0 * Z, v = v0 * Z; return at1(u, v); };
    const at1 = (u, v = 0) => (u < bt / 2 ? add(add(hip, u1, u), f1, v) : add(add(mdl, u2, u - bt / 2), f2, v));
    return { bt, hip, mdl, neck, u1, u2, f1, f2, at, shN, shF, armN, armF, wu, legN: leg(add(hip, f1, 0.8 * k), p.fn || [5, 0, 0]), legF: leg(add(hip, f1, -1 * k), p.ff || [-6, 0, 0]) };
  }

  // ---- plates
  // which way a limb's front lies: on the side its middle joint stands out
  function frontOf(a, m, b, fallback) {
    const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d)));
    return len(off) < 0.4 ? fallback : unit([0, 0], off);
  }
  // a plate along a bone: prof(t, a) -> [front edge, back edge] across it. Tones go by pixel distance from the lit edge
  // and from the shadowed one, so the bands run clean and parallel: the lit edge, a glint one pixel in, the body, the
  // shadow, the dark edge. extra(a, b, t, dl, dd, l) may set a tone (or 0).
  function piece(L, p0, p1, fr, prof, o = {}) {
    const far = o.far, u = unit(p0, p1), l = len(sub(p1, p0)), n0 = perp(u), n = dot2(n0, fr) >= 0 ? n0 : neg(n0);
    const litFront = o.lit ?? dot2(n, L2) > -0.2, cap = far ? 3 : 6, R = o.ramp || S;
    local(L, p0, u, n, l + 8, (a, b) => {
      if (a < (o.a0 ?? -0.5) || a > l + (o.a1 ?? 0.5)) return 0; const t = clamp(a / l), [bf, bb] = prof(t, a);
      if (b > bf || b < bb) return 0;
      const dl = litFront ? bf - b : b - bb, dd = litFront ? b - bb : bf - b;
      const x = o.extra && o.extra(a, b, t, dl, dd, l); if (x !== undefined && x !== null) return x === 0 ? 0 : typeof x === 'number' && x > 99 ? x : R[clamp(Math.min(x - (far ? 1 : 0), cap), 0, R.length - 1)];
      const gl = !far && dl >= 1 && dl < 2 && o.glint && o.glint(a, l);
      const i = gl ? RIM + 1 : dl < 1 ? RIM : dd < 1 ? 1 : dd < (o.shade ?? 2.1) ? 2 : 3;
      return R[clamp(Math.min(i - (far ? 1 : 0), cap), 0, R.length - 1)];
    });
  }
  function drawLeg(L, T, g, lg, far) {
    const hip = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
    // cuisse: full under the faulds, narrowing to the knee; its glint a short run stopping short of the poleyn
    piece(L, hip, kn, fr, (t) => [lerp(3.1, 2.4, t) * wd, (-lerp(3.5, 2.5, t) - Math.sin(t * Math.PI) * 0.5) * wd], { far, a0: -1.5, glint: (a, l) => a > l - 8 * k && a < l - 3.5,
      extra: (a, b, t, dl, dd, l) => {
        if (a > l - 2.4 && a < l - 1.4) return dl < 1 ? 3 : 1;
        // cfg.fine: the cuisse in two lames over the thigh, each closing under the one above, its roll lit
        if (cfg.fine) for (const f of [0.34, 0.62]) { const y = f * l; if (a > y && a < y + 1) return dl < 1 ? 3 : 1; if (a >= y + 1 && a < y + 2 && dl < 2.6) return dl < 1 ? RIM : 5; }
        return null;
      } });
    // greave: a straight shin, the calf swelling behind it, a narrow ankle; a joint line under the knee and at the ankle
    piece(L, kn, an, fr, (t) => [lerp(2.7, 1.9, t) * wd, -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.6) * wd], { far, a1: 0.9, glint: (a, l) => a > 2.6 && a < l - 3,
      extra: (a, b, t, dl, dd, l) => (a < 1.2 ? (dl < 1.5 ? 3 : 1) : a > l - 0.4 ? 1 : null) });
    // poleyn: an almond cop over the knee with its own glint, a ribbed fan on its outer side
    {
      const ut = unit(hip, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), lf = dot2(n, L2) > -0.2 ? 1 : -1;
      const wr = cfg.fine ? 4.2 : 3;   // (cfg.fine: a broader fan, the wing of a knight's poleyn)
      local(L, add(kn, n, -1.6 * wd), ax, n, 7, (a, b) => {
        const r = Math.hypot(a * 0.95, b * 1.2) / wd; if (r > wr || b > 1) return 0;
        if (cfg.fine && r > wr - 0.9) return st(r > wr - 0.45 ? 1 : 4, far);
        const ang = Math.atan2(a, -b), rib = r > 1.2 && Math.abs(((ang + 3.2) % 0.95) - 0.47) < 0.16;
        return st(rib ? 1 : a < -0.4 ? 3 : 2, far);
      });
      local(L, add(kn, n, 0.9 * wd), ax, n, 5, (a, b) => {
        const e = (a / (2.8 * wd)) ** 2 + (b / (2.1 * wd)) ** 2; if (e > 1) return 0;
        const v = -a / (2.8 * wd) * 0.7 + (b / (2.1 * wd)) * lf * 0.7;
        return S[clamp(far ? (v > -0.25 ? 3 : v > -0.7 ? 2 : 1) : v > 0.3 && e < 0.42 ? (v > 0.5 ? 6 : 5) : v > -0.25 ? 4 : v > -0.7 ? 3 : 1, 0, top)];
      });
    }
    const ft = SABATON[lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat'][far ? 1 : 0];
    L.blit(ft.im, Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
  }

  // ---- the torso, in its own space: u up the spine from the hip (0) to the neck (18), v forward. A globose
  // breastplate with its keel, faulds under it, a sword belt slung low across the hips, the gorget at the throat
  const back = (u) => (u < 4 ? -4.8 : u < 7.5 ? lerp(-4.8, -4.6, (u - 4) / 3.5) : u < 15 ? lerp(-4.6, -6.4, (u - 7.5) / 7.5) : lerp(-6.4, -3.6, (u - 15) / 3.4));
  const front = (u) => (u < 4 ? 4.4 : u < 7.5 ? lerp(4.4, 4.6, (u - 4) / 3.5) : u < 11.5 ? lerp(4.6, 6.6, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(6.6, 5.2, (u - 11.5) / 4) : lerp(5.2, 3.4, (u - 15.5) / 2.6));
  const beltAt = (v) => 2.4 - v * 0.16;
  const BACK = (cfg.prof && cfg.prof.back) || back, FRONT = (cfg.prof && cfg.prof.front) || front;
  function drawTorso(L, T, g, p) {
    const c0 = T(g.mdl), ext = 16 * k + 2;
    L.fill(Math.floor(c0[0] - ext), Math.floor(c0[1] - ext), Math.ceil(c0[0] + ext), Math.ceil(c0[1] + ext), (x, y) => {
      const q = sub([x + 0.5, y + 0.5], T([0, 0])), d0 = sub(q, g.hip); let u = dot2(d0, g.u1), v = dot2(d0, g.f1);
      const bt = g.bt;
      if (u > bt / 2) { const d1 = sub(q, g.mdl); u = bt / 2 + dot2(d1, g.u2); v = dot2(d1, g.f2); }
      if (u < -0.6 || u > bt + 0.4) return 0; u *= 18 / bt; v /= wd * cw;
      const bk = BACK(u), fr = FRONT(u); if (v < bk || v > fr) return 0;
      const df = (fr - v) * wd * cw, db = (v - bk) * wd * cw, s = (v - (bk + fr) / 2) / ((fr - bk) / 2), bl = beltAt(v);
      if (cfg.torso) { const c = cfg.torso({ u, v, df, db, s, bl, x, y, p }); if (c !== undefined) return c; }
      // the sword belt, slung low and slanting to the front, its gilt buckle
      if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.4 && v < 3.4) return GD[u > bl ? 4 : 2]; return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
      if (cfg.fine && cfg.trim) {
        const TR = cfg.trim;
        // a roped edge round the neck of the breastplate, twisted in two tones
        if (u > 15.3 && u < 16.4) return TR[((x + 2 * y) & 3) < 2 ? 5 : 3];
        // the faulds' gilt hem, and a rivet at the front of each lame
        if (u < 0.9) return TR[df < 3 ? 4 : db < 1.5 ? 2 : 3];
        if (u < 5.2 && df > 1.4 && df < 3.4) { const fl = ((5.2 - u) / 2.6) % 1; if (fl > 0.42 && fl < 0.78) return S[Math.min(top, RIM + 1)]; }
      }
      // faulds: two lames, each shadowed under the one above and lit along its roll
      if (u < 5.2) { const fl = ((5.2 - u) / 2.6) % 1; if (fl < 0.34) return S[db < 1 ? 0 : 1]; if (fl > 0.7 && df < 5) return S[df < 1 ? 2 : 3]; return S[db < 1 ? 1 : 2]; }
      // gorget, in the shadow of the helm
      if (u > 16.3) return S[u < 17.1 && db > 2.5 ? 3 : 1];
      // the plackart: the lower plate, its upper edge arching up to the front
      const pk = 7.2 + Math.max(0, v) * 0.32;
      if (u < pk) { if (u > pk - 0.8) return cfg.trim ? cfg.trim[df < 2.5 ? 4 : 3] : S[df < 2.5 ? 4 : 3]; return S[db < 1 ? 1 : df < 2 ? 3 : 2]; }
      if (u < pk + 0.8) return S[1];
      // the breastplate: the side in shadow, the keel, the front plane and the crest of its globe, brightest at the crown
      const ridge = 1.2 + (u - 8) * 0.1;
      if (v > ridge - 0.5 && v < ridge + 0.5 && u > 9.5 && u < 15.6) return S[4];
      if (v > ridge) { if (df < 1) return S[cfg.rim ? RIM : 2]; if (df < 2.4 && u > 10 && u < 15.4) return S[u > 11.8 && u < 13.8 && !cfg.rim ? 5 : 4]; return S[3]; }
      return S[db < 1 ? 1 : 2];
    });
  }

  // ---- arms
  function drawArm(L, T, a, g, far, o = {}) {
    const sh = T(a.sh), el = T(a.el), hd = T(a.hand), uf = unit(el, hd);
    const tube = (p0, p1, w0, w1, tones, ramp) => {
      const u = unit(p0, p1), n0 = perp(u), fr = dot2(n0, L2) >= 0 ? n0 : neg(n0);
      piece(L, p0, p1, fr, (t) => [lerp(w0, w1, t) / 2, -lerp(w0, w1, t) / 2], { far, ramp, a0: -0.8, a1: 0.6, extra: (aa, b, t, dl, dd) => tones(aa, dl, dd, len(sub(p1, p0)), b) });
    };
    // rerebrace: a plain tube in the mid tone, a lame line across it; or a sleeve of mail, its rows of links hanging level
    if (cfg.mail) { const M = cfg.mail; tube(sh, el, 5.4 * wd * aw, 4.8 * wd * aw, (aa, dl, dd) => { const row = Math.floor(aa / 1.5) % 2; return row ? (dd < 1 ? 1 : 2) : dl < 1.4 ? 4 : dd < 1 ? 1 : 3; }, M); }
    else tube(sh, el, 5 * wd * aw, 4.4 * wd * aw, (aa, dl, dd) => (Math.abs(aa - 3.4 * k) < 0.5 ? (dl < 1 ? 3 : 1) : dl < 1 ? 4 : dd < 1 ? 1 : dd < 2 ? 2 : 3));
    // vambrace: lit on top, dark beneath, a hard line where the gauntlet's cuff closes over it
    const wr = add(hd, uf, -1.6);
    tube(el, wr, 4.4 * wd * aw, 3.8 * wd * aw, (aa, dl, dd, l) => (aa > l - 0.6 ? 0 : dl < 1 ? 5 : dl < 2 ? 4 : dd < 1 ? 1 : 2));
    // the gauntlet's cuff, flared over the wrist, and its dark lip
    if (cfg.fine) {   // a long flared cuff, its lip turned and gilt
      const n = perp(uf), lf = Math.sign(dot2(n, L2) || 1), TR = cfg.trim || S;
      local(L, add(wr, uf, -0.6), uf, n, 6, (aa, b) => { if (aa < -2.2 || aa > 1.2 || Math.abs(b) > (2.5 + (aa + 2.2) * 0.42) * wd) return 0; if (aa < -1.4) return st(far ? 1 : 0); if (aa > 0.3) return far ? TR[2] : TR[b * lf > 0 ? 5 : 3]; return st(b * lf > 0.6 ? 5 : b * lf > -0.8 ? 4 : 2, far); });
    } else
    { const n = perp(uf), lf = Math.sign(dot2(n, L2) || 1); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.1 || aa > 0.9 || Math.abs(b) > (2.4 + aa * 0.5) * wd) return 0; if (aa < -0.3) return st(far ? 1 : 0); return st(b * lf > 0.6 ? 5 : b * lf > -0.8 ? 4 : 2, far); }); }
    // couter: a round cop on the point of the elbow and a one-pixel fan toward the crook
    { const ua = unit(sh, el), kk = sub(uf, ua), out = len(kk) > 0.25 ? unit([0, 0], neg(kk)) : perp(ua), c = add(el, out, 0.6);
      if (len(kk) > 0.25) on(L, add(el, unit([0, 0], kk), 1.8), st(3, far));
      // cfg.fine: a shell-shaped wing on the outside of the couter, ribbed like the poleyn's
      if (cfg.fine) { const o2 = len(kk) > 0.25 ? unit([0, 0], neg(kk)) : perp(ua), w0 = add(el, o2, 1.2 * wd), ax2 = perp(o2);
        local(L, w0, o2, ax2, 6, (aa, b) => { const r = Math.hypot(aa * 1.1, b) / wd; if (r > 3.2 || aa < -0.6) return 0; if (r > 2.7) return st(1, far); const ang = Math.atan2(b, aa); return st(Math.abs(((ang + 3.2) % 0.8) - 0.4) < 0.13 ? 2 : (b * Math.sign(dot2(ax2, L2) || 1) > 0 ? 5 : 3), far); }); }
      const r = 1.5 * wd; local(L, c, [1, 0], [0, 1], 4, (aa, b) => { if (Math.abs(aa) > r || Math.abs(b) > r || (Math.abs(aa) > r - 0.5 && Math.abs(b) > r - 0.5)) return 0; const v = aa * 0.6 - b * 0.8; return st(v > 0.5 ? 6 : v > -0.3 ? 4 : 2, far); }); }
    if (o.hand !== 'none') stampHand(L, hd, uf, o.hand, far);
  }
  function stampHand(L, hd, uf, shape, far) { const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }
  // pauldron: a domed cop and two lames, carried half by the arm and half by the chest so it neither sticks to a raised
  // arm nor leaves it; one glint on the dome, and for the great a gilt border along its lowest lame
  function drawPauldron(L, T, a, g, far, pz = 1) {
    const z = (cfg.pauldron || 1) * wd * pz * (far ? cfg.farPauldron ?? 1 : 1), sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
    const c = add(sh, ax, -0.6), tr = cfg.pauldronTrim;
    if (cfg.fine) return finePauldron(L, c, ax, n, z, far, tr);
    local(L, c, ax, n, 9 * z + 2, (A0, B0, X, Y) => {
      const aa = A0 / z, b = B0 / z;
      const dome = (aa / 4.2) ** 2 + (b / 5) ** 2 <= 1 && aa < 1.8;
      const l1 = aa >= 1.2 && aa < 3.6 && Math.abs(b) < 4.6 - (aa - 1.2) * 0.2;
      const l2 = aa >= 3.4 && aa < 5.6 && Math.abs(b) < 4 - (aa - 3.4) * 0.3;
      if (!dome && !l1 && !l2) return 0;
      const s = b / 5;
      if (dome && aa < 1.8 && (aa > 1.1 || !l1)) {
        if (aa > 1.1) return st(1, far);
        const up = ((X + 0.5 - c[0]) * L2[0] + (Y + 0.5 - c[1]) * L2[1]) / (4.6 * z);
        if (!far && up > 0.62) return S[Math.min(top, RIM + 1)];
        if (!far && up > 0.36) return S[RIM];
        const v = s * 0.8 - aa / 4.2 * 0.5; return st(v > 0.35 ? (far ? 4 : 3) : v > -0.45 ? 3 : 2, far);
      }
      if (l1 && aa < 3.4) { if (aa > 3) return st(1, far); return st(s > 0.6 ? 4 : s > -0.3 ? 3 : 2, far); }
      if (aa > 5.6 - 1 / z) return tr ? tr[far ? 2 : s > 0.2 ? 4 : 3] : st(1, far);
      return st(s > 0.6 ? 4 : s > -0.2 ? 3 : 2, far);
    });
  }

  // cfg.fine's pauldron: the dome with a gilt rim, an upright haute-piece standing off its crown to guard the neck, and
  // three lames under it, each closing under the one above with its roll lit and a rivet at the front
  function finePauldron(L, c, ax, n, z, far, tr) {
    const TR = tr || S, lt = (X, Y) => ((X + 0.5 - c[0]) * L2[0] + (Y + 0.5 - c[1]) * L2[1]) / (4.6 * z);
    const LAMES = [[1.0, 3.0, 4.8], [2.8, 4.8, 4.3], [4.6, 6.6, 3.7]];
    local(L, c, ax, n, 9 * z + 4, (A0, B0, X, Y) => {
      const aa = A0 / z, b = B0 / z, e = (aa / 4.2) ** 2 + (b / 5) ** 2, s = b / 5, up = lt(X, Y);
      // the haute-piece: an arched flange above the dome's crown
      const de = -4.2 * Math.sqrt(Math.max(0, 1 - (b / 5) ** 2));
      if (Math.abs(b) < 3.4 && aa < de + 0.4 && aa > -5.9 + 1.3 * (b / 3.4) ** 2) {
        if (aa < -5.3 + 1.3 * (b / 3.4) ** 2) return far ? TR[2] : TR[s > -0.1 ? 5 : 3];
        if (aa > de - 0.3) return st(1, far);
        return st(s > 0.25 ? 5 : s > -0.3 ? 4 : 2, far);
      }
      if (e <= 1 && aa < 1.4) {
        if (e > 0.8) return far ? TR[2] : TR[up > 0.2 ? 5 : up > -0.4 ? 4 : 2];   // the gilt rim
        if (!far && up > 0.6) return S[Math.min(top, RIM + 1)];
        if (!far && up > 0.34) return S[RIM];
        const v = s * 0.8 - aa / 4.2 * 0.5; return st(v > 0.35 ? (far ? 4 : 3) : v > -0.45 ? 3 : 2, far);
      }
      for (let i = LAMES.length - 1; i >= 0; i--) {
        const [a0, a1, hw] = LAMES[i];
        if (aa < a0 || aa >= a1 || Math.abs(b) > hw - (aa - a0) * 0.18) continue;
        if (aa < a0 + 0.55) return st(1, far);                                         // the shadow under the lame above
        if (i === LAMES.length - 1 && aa > a1 - 0.7) return far ? TR[2] : TR[s > 0.2 ? 4 : 3];   // the gilt hem
        if (aa > a1 - 0.7 && s > -0.1) return st(far ? 3 : 5, far);                   // its roll, lit
        const rv = Math.abs(A0 - (a0 + 1.1) * z) < 1 && Math.abs(B0 - 2.6 * z) < 1;      // a rivet toward the light
        if (rv && !far) return S[top];
        return st(s > 0.55 ? 4 : s > -0.25 ? 3 : 2, far);
      }
      return 0;
    });
  }
  // cfg.fine's tassets: a plate hung from the faulds over each thigh, two lames and a gilt hem, a rivet at its head
  function drawTasset(L, T, lg, far) {
    const r = T(lg.root), kn = T(lg.knee), e = [lerp(r[0], kn[0], 0.56), lerp(r[1], kn[1], 0.56)], fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]), TR = cfg.trim || S;
    piece(L, add(r, unit(r, kn), -2.5), e, fr, (t) => [lerp(3.9, 4.6, t) * wd, -lerp(4.2, 4.9, t) * wd], { far, a1: 0.6,
      extra: (a, b, t, dl, dd, l) => {
        if (a > l - 1.2) return far ? TR[2] : TR[dl < 2.5 ? 5 : dd < 1 ? 2 : 4];
        for (const f of [0.36, 0.68]) { const y = f * l; if (a > y && a < y + 1) return dl < 1 ? 3 : 1; if (a >= y + 1 && a < y + 2 && dl < 2.6) return dl < 1 ? RIM : 5; }
        if (!far && a > 0.8 && a < 2.6 && dl > 1.4 && dl < 3.2) return top;
        return null;
      } });
  }

  // ---- the helm, at the angles it is seen (its rows slid along), and knocked loose (in the air, and lying face up)
  const HP = { g: GD[2], G: GD[4], e: O[3], E: O[4], c: O[2], k: VOID, ...(cfg.helm.pal || {}) };
  const EYES = { 0: {}, 1: { e: O[4], c: O[3] }, 2: { e: O[2], E: O[3], c: O[1] }, 3: { e: O[1], E: O[2], c: VOID }, 4: { e: VOID, E: VOID, c: VOID } };
  const HK = cfg.helm.shear ?? 0.24, HELMS = { level: cfg.helm, nod: shear(cfg.helm, HK), back: shear(cfg.helm, -HK), air: shear(cfg.helm, 0.5), rest: shear(cfg.helm, 0.36) };
  { const q = quarter(cfg.helm.g); HELMS.side = { g: q, at: [Math.floor(q[0].length / 2), q.length - 1] }; for (const key of ['air', 'rest']) HELMS[key].at = [Math.floor(HELMS[key].g[0].length / 2), HELMS[key].g.length - 1]; }
  const HELMC = new Map();
  const helmImg = (key, eye = 0) => { const id = key + eye; if (!HELMC.has(id)) HELMC.set(id, G(HELMS[key].g, { ...HP, ...EYES[eye] })); return HELMC.get(id); };
  const helmFor = (deg) => (deg > 9 ? 'nod' : deg < -9 ? 'back' : 'level');

  // ---- the figure. A kind not in plate paints its own limbs: cfg.arm (L, T, arm, g, far, { hand, p }), cfg.leg (L, T, g,
  // leg, far, p) and cfg.hand (L, at, u, shape, far) stand in for the rig's, and cfg.prof { back, front } for its torso's outline
  const ARM = cfg.arm || drawArm, LEG = cfg.leg || drawLeg, HAND = cfg.hand || stampHand;
  const FW = cfg.frame || (Z > 1 ? [380, 300, 180, 240] : [300, 230, 140, 180]);
  function figure(p0, o = {}) {
    const F = new Frame(FW[0], FW[1], FW[2], FW[3]), g = solve(p0), p = grow(p0), T = (q) => F.P(q);
    const hq = add(add(g.neck, g.u2, (cfg.neck ?? 0.6) * Z), [p.hx || 0, -(p.hy || 0)]), hdeg = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0));
    const hk = p.helm || helmFor(hdeg), H = HELMS[hk], him = helmImg(hk, p.eye || 0), head = !p.helmOff;
    const hpx = T(hq), hx = Math.round(hpx[0] - H.at[0]), hy = Math.round(hpx[1] - H.at[1]);
    const ctx = { F, T, g, p, R, k, head: head && { x: hx, y: hy, H, mt: H.mt && [hx + H.mt[0] + 0.5 - F.ox, hy + H.mt[1] + 0.5 - F.oy] } };
    const skin = cfg.skin ? cfg.skin(F, g, p, T, ctx) : harness(F,g,p,T);
    const armed = p.wn !== null && cfg.weapon;
    const WP = (L, h, u, pp) => scaled(Z, () => cfg.weapon(L, h, u, pp, R, ctx));
    const weapon = () => { if (armed) F.part((L) => WP(L, T(g.armN.hand), g.wu, p), { sep: p.wSep ?? S[1] }); };
    const nearArm = () => F.part((L) => { if(skin)return skin.arm(L,g.armN,false); ARM(L, T, g.armN, g, false, { hand: p.hn, p }); if (cfg.pauldron !== 0) drawPauldron(L, T, g.armN, g, false, p.pz); }, { sep: S[1] });
    const hook = (name, sep) => { if (cfg[name] && !(skin && skin.own && (cfg.drop || []).includes(name))) F.part((L) => scaled(Z, () => cfg[name](L, ctx)), sep ? { sep } : {}); };
    if (p.floorW && cfg.weapon && p.floorBack) F.part((L) => { const [x, h, w] = p.floorW; WP(L, T([x, -h]), snapU(dir(w)), { ...p, w, lying: 1 }); }, { sep: S[1] });
    skin?.back();
    hook('back', cfg.backSep);
    if (p.wBack) weapon();
    F.part((L) => skin ? skin.arm(L,g.armF,true) : ARM(L, T, g.armF, g, true, { hand: p.hf, p }), { sep: S[0] });
    F.part((L) => skin ? skin.leg(L,g.legF,true) : LEG(L, T, g, g.legF, true, p), { sep: S[0] });
    F.part((L) => skin ? skin.leg(L,g.legN,false) : LEG(L, T, g, g.legN, false, p), { sep: S[1] });
    if (cfg.fine && cfg.tassets !== false && !skin) { F.part((L) => drawTasset(L, T, g.legF, true), { sep: S[0] }); F.part((L) => drawTasset(L, T, g.legN, false), { sep: S[1] }); }
    hook('skirt', cfg.skirtSep);
    if (!skin && cfg.pauldron !== 0) F.part((L) => drawPauldron(L, T, g.armF, g, true), { sep: S[0] });
    F.part((L) => skin ? skin.chest(L) : drawTorso(L, T, g, p), { sep: S[1] });
    if (!head) F.part((L) => { const q = T(add(g.neck, g.u2, 0.6)); local(L, q, g.u2, g.f2, 5, (a, b) => (Math.abs(b) < 3.4 * wd && a > -0.6 && a < 1.2 ? (a > 0.4 || Math.abs(b) < 2.4 * wd ? VOID : S[3]) : 0)); });   // the gorget, open and empty
    if (skin && skin.skirt) skin.skirt();
    hook('over', cfg.overSep);
    if (head) { if(!skin || skin.own)hook('crest', cfg.crestSep); F.part((L) => { if (!skin || skin.head(L, hpx) === false) L.blit(him, hx, hy); }, { sep: S[0] }); }
    if (p.armBehind) nearArm();
    if (p.floorW && cfg.weapon && !p.floorBack) F.part((L) => { const [x, h, w] = p.floorW; WP(L, T([x, -h]), snapU(dir(w)), { ...p, w, lying: 1 }); }, { sep: S[1] });
    if (p.echo && armed && !p.wBack) echo(F, T, g, p, ctx);
    // cfg.smearUnder: the smear is laid under the weapon (and the near arm), so the blade reads whole on its own trail
    const hs = (o) => (cfg.hardSmear ? { ...o, hard: 1 } : o);
    if (p.smear && cfg.smearUnder) F.part((L) => (p.smear.fan ? drawFan : drawSmear)(L, hs(p.smear), T));
    if (!p.wBack) weapon();
    if (p.wf !== undefined && cfg.weapon) { F.part((L) => WP(L, T(g.armF.hand), snapU(dir(p.wf)), { ...p, far: 1 }), { sep: S[0] }); F.part((L) => HAND(L, T(g.armF.hand), unit(g.armF.el, g.armF.hand), 'fist', true), { sep: S[0], sepAll: true }); }
    if (p.both !== undefined && armed && !p.wBack) F.part((L) => HAND(L, T(g.armF.hand), unit(g.armF.el, g.armF.hand), p.hf, true), { sep: S[0], sepAll: true });
    if (!p.armBehind) nearArm();
    if(p.recast?.s.id!=='hammerknight')hook('front');
    if (p.helmOff && skin?.loose) F.part((L) => skin.loose(L, T([p.helmOff.x, -p.helmOff.h]), p.helmOff.k || 'rest', p.helmOff.eye), { sep: S[0], sepAll: true }); else
    if (p.helmOff) { const { x, h, eye } = p.helmOff, hk2 = p.helmOff.k || 'rest', h0 = HELMS[hk2], hh = { ...h0, at: [Math.floor(h0.g[0].length / 2), h0.g.length - 1] }, im = helmImg(hk2, eye ?? 4), q = T([x, -h]); if (cfg.looseCrest) F.part((L) => cfg.looseCrest(L, { ...ctx, at: [Math.round(q[0] - hh.at[0]), Math.round(q[1] - hh.at[1])], hh, key: hk2 })); F.part((L) => L.blit(im, Math.round(q[0] - hh.at[0]), Math.round(q[1] - hh.at[1])), { sep: S[0], sepAll: true }); }
    if (p.smear && !cfg.smearUnder) F.part((L) => (p.smear.fan ? drawFan : drawSmear)(L, hs(p.smear), T));
    if (p.streak) F.part((L) => drawStreak(L, hs(p.streak), T));
    if (p.wisp) F.part((L) => drawWisp(L, T(p.wisp.at), p.wisp.t));
    if (skin && skin.after) skin.after();
    if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
    const pre = cfg.selout === 'ramp' && F.img.d.slice();
    F.finish({selout:(!skin || skin.own) && !pre});
    if (pre) rampSelout(F, pre);
    if (cfg.glow) { const L = F.layer(); cfg.glow(L, ctx); F.img.blit(L, 0, 0); }
    if (!p.air) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
    if (o.dissolve) dissolve(F.img, o.dissolve, 5);
    F.g = g; F.tipAt = add0(g.armN.hand, g.wu, (cfg.wlen ?? 26) * Z); if (cfg.sim) F.simOf = (an) => { for (const fr of an.frames) { fr.p = { ...fr.p }; delete fr.p.sim; } swingClear(an); return cfg.sim(an, 'move', R); };
    // (rx: a frame keyed with the body a way off its root is drawn back onto it, and the clip carries that way as root
    // motion instead: see reroot)
    if (p0.rx) F.ox += Math.round(p0.rx * Z);
    return F;
  }
  // afterimages of the weapon (p.echo: the angles it passed through, oldest first), in the smear's own tones, the older
  // broken into dither: a heavy blow reads as one sweep without a pixel resampled
  function echo(F, T, g, p, ctx) {
    F.part((L) => {
      const ws = p.echo, n = ws.length;
      ws.forEach((ew, j) => {
        const E = F.layer(); scaled(Z, () => cfg.weapon(E, T(g.armN.hand), snapU(dir(ew)), { ...p, w: ew, echo: 1 }, R, ctx));
        for (let i = 0; i < E.d.length; i++) {
          if (!(E.d[i] >>> 24)) continue; const x = i % F.w, y = (i / F.w) | 0;
          if (j < n - 1 && !cfg.hardSmear && bayer(x, y) < 0.5) continue;
          if (cfg.hardSmear && j < n - 1) break;   // solid: only the newest afterimage, one tone (an older one reads as a slab)
          L.d[i] = SM[j < n - 1 ? 0 : 1];
        }
      });
    });
  }
  // where the weapon's point is in a pose (world space, y down)
  const tipOf = (p, l = cfg.wlen ?? 26) => { const g = solve(p); return add(g.armN.hand, g.wu, l * Z); };

  // ---- secondary motion: cloth on springs driven by how the neck and the hip really move, tick by tick, through the
  // clip (root motion included), so it lags the body, overshoots and settles after it
  const SPR = cfg.springs || {};
  function secondary(frames, loop) {
    const ticks = [], n = frames.length; let x0 = 0;
    frames.forEach((fr, i) => { const g = solve(fr.p); for (let t = 0; t < fr.dur; t++) { const xr = x0 - (fr.p.rx || 0) * Z; ticks.push({ i, neck: [g.neck[0] + xr, g.neck[1]], hip: [g.hip[0] + xr, g.hip[1]] }); } x0 += (fr.adv || 0) * Z; });
    for (const [field, [key, K, Cd, gx, gy]] of Object.entries(SPR)) {
      let th = 0, v = 0; const out = new Array(n).fill(0), cnt = new Array(n).fill(0), cyc = loop ? 3 : 1;
      for (let c = 0; c < cyc; c++) for (let i = 0; i < ticks.length; i++) {
        const a = ticks[i][key], pv = ticks[(i + ticks.length - 1) % ticks.length][key], wrap = i === 0 ? (loop ? x0 : 0) : 0;
        const vx = i === 0 && !loop ? 0 : a[0] - pv[0] + wrap, vy = i === 0 && !loop ? 0 : a[1] - pv[1];
        v += vx * gx + vy * gy; v += -K * th - Cd * v; th += v;
        if (c === cyc - 1) { out[ticks[i].i] += th; cnt[ticks[i].i]++; }
      }
      frames.forEach((fr, i) => { if (fr.p[field] === undefined) fr.p[field] = +(out[i] / Math.max(1, cnt[i])).toFixed(2); });
    }
    return frames;
  }
  const finish = (A) => { for (const an of Object.values(A)) secondary(an.frames, an.loop); if (cfg.sim) for (const [name, an] of Object.entries(A)) cfg.sim(an, name, R); return A; };
  const STAND = cfg.stand || {}, P = (o) => { const r = { ...STAND, ...o }; if (o.an) delete r.anT; if (o.af || o.both !== undefined) delete r.afT; if (o.anT) delete r.an; if (o.afT) delete r.af; return r; };
  // a marching foot: planted pl frames of n, carried back `adv` a frame (root motion is taken as a frame is left), then
  // swung through low; the heel peels on the last planted frame (the ankle lifts, the toe stays down)
  const stepFoot = (i, o) => {
    const n = o.n || 8, pl = o.pl || 5, A = o.adv, X0 = o.x0 ?? 6; i = ((i % n) + n) % n;
    if (i < pl) return i === pl - 1 ? [X0 - A * i, 2, 16] : [X0 - A * i, 0, 0];
    const sw = n - pl, j = i - pl, t = (j + 1) / (sw + 1), lift = o.lift || [2.6, 4.4, 2.4], pit = [20, 4, -12];
    return [lerp(X0 - A * (pl - 1), X0, t), lift[Math.min(j, lift.length - 1)], pit[Math.min(j, 2)]];
  };
  // a lunge keyed by sending the hips out over the front foot leaves the man a body ahead of the place the game holds
  // him at (his own box, where a blow must land). reroot hands that way to the clip's root motion: each frame is drawn
  // back onto its root (rx), the way it stood off is taken as the frame before it is left, and its boxes and points
  // move with it. A wall stops the body now, as it should.
  const reroot = (frames) => { const b = frames[0].p.hip[0]; let was = 0;
    frames.forEach((fr, i) => { const dx = Math.round(fr.p.hip[0] - b); if (dx) { fr.p = { ...fr.p, rx: dx }; if (Array.isArray(fr.hit)) fr.hit = [fr.hit[0] - dx, ...fr.hit.slice(1)]; if (Array.isArray(fr.pt)) fr.pt = [fr.pt[0] - dx, ...fr.pt.slice(1)]; }
      if (i > 0 && dx !== was) frames[i - 1].adv = (frames[i - 1].adv || 0) + dx - was; was = dx; });
    return frames; };
  const kindOf = (anims) => ({ look: null, anims: () => growClips(finish(anims()), Z), draw: (p, o) => figure(p, o) });
  // jump and land for a kind on this rig (tools/art/foes/_garrison.mjs airOf), its cloth set swinging by the springs
  const air = (kd, o = {}) => withAir(kd, { strip: [...Object.keys(SPR), 'sim'], after: (an) => { secondary(an.frames, an.loop); if (cfg.sim) cfg.sim(an, 'air', R); return an; }, ...o });
  const R = { cfg, Z, S, B, k, wd, st, G, solve, figure, tipOf, secondary, finish, P, stepFoot, reroot, kindOf, air, piece, stampHand, HELMS };
  // Expose the same part painters to the detached poses, without the weapon.
  R.parts = (F, g, p, T) => ({
    part: fn => F.part(fn, { sep: S[0] }),
    back() {},
    leg: (L, leg, far) => LEG(L, T, g, leg, far, p),
    chest: L => drawTorso(L, T, g, p),
    arm(L, arm, far) {
      ARM(L, T, arm, g, far, { hand: 'open', p });
      drawPauldron(L, T, arm, g, far);
    },
    head(L, q) {
      const key = p.recast.flat ? 'side' : helmFor(p.lean), h = HELMS[key];
      const x = Math.round(q[0] - h.at[0]), y = Math.round(q[1] - h.at[1]);
      if (cfg.looseCrest) cfg.looseCrest(L, { F, T, g, p, R, k, at: [x, y], hh: h, key });
      L.blit(helmImg(key, 4), x, y);
    },
  });
  R.limbs = { arm: drawArm, leg: drawLeg };   // the rig's own limbs, for a kind whose cfg.arm / cfg.leg paints over them
  return R;
}
const swingClear = (an) => an;
// cfg.Z: a pose keyed for a man of the hero's size, given to a bigger one. Every length in it grows (where the hips,
// the feet and the hands are, how far along the weapon the far hand sits, where a loose helm or a dropped weapon lies);
// angles stay. The rig grows its bones and plates by the same number, so the pose is the same pose, drawn larger with
// more in it (nothing is scaled as a bitmap).
const GROWN = new WeakMap();
export function growPose(p, Z) {
  if (Z === 1 || !p) return p; if (GROWN.has(p)) return GROWN.get(p);
  const q = { ...p }, v2 = (a) => a && [a[0] * Z, a[1] * Z, ...a.slice(2)];
  for (const key of ['hip', 'fn', 'ff', 'anT', 'afT', 'floorW', 'sd']) if (Array.isArray(q[key])) q[key] = v2(q[key]);
  for (const key of ['both', 'hx', 'hy']) if (typeof q[key] === 'number') q[key] *= Z;
  if (q.helmOff) q.helmOff = { ...q.helmOff, x: q.helmOff.x * Z, h: q.helmOff.h * Z };
  if (q.wisp) q.wisp = { ...q.wisp, at: [q.wisp.at[0] * Z, q.wisp.at[1] * Z] };
  if (q.streak) q.streak = { ...q.streak, len: q.streak.len * Z };
  if (q.lines && typeof q.lines === 'object') q.lines = { ...q.lines, len: q.lines.len * Z };                  // (its `at` is a solved point already)
  if (Array.isArray(q.bkAt)) q.bkAt = [q.bkAt[0] * Z, q.bkAt[1] * Z, ...q.bkAt.slice(2)];                        // a buckler loose in the air
  if (Array.isArray(q.spill)) q.spill = q.spill.map((a) => [a[0] * Z, a[1] * Z, ...a.slice(2)]);                  // javelins spilt on the floor
  if (q.shroud) q.shroud = { ...q.shroud, top: q.shroud.top.map((a) => [a[0] * Z, a[1] * Z]), peaks: (q.shroud.peaks || []).map((a) => [a[0] * Z, a[1] * Z]) };
  if (q.smear && !q.smear.fan) q.smear = { ...q.smear, w: q.smear.w * Z };
  q.Z = Z; GROWN.set(p, q); return q;
}
// the clips' own numbers the game reads (root motion, the blows' boxes, the events' points) grow with him
export function growClips(A, Z) {
  if (Z === 1) return A; const box = (b) => (Array.isArray(b) ? b.map((v) => Math.round(v * Z)) : b);
  for (const an of Object.values(A)) { if (an._grown) continue; an._grown = true; if (Array.isArray(an.box)) an.box = box(an.box);
    an.frames = an.frames.map((fr) => { const r = { ...fr }; if (fr.adv) r.adv = +(fr.adv * Z).toFixed(3); if (Array.isArray(fr.hit)) r.hit = box(fr.hit); if (Array.isArray(fr.pt)) r.pt = box(fr.pt); return r; }); }
  return A;
}
// palette-locked sel-out (cfg.selout 'ramp'): the outline pixels on the lit side (over the top of a part, ahead of its
// front) take the dark of the very ramp they border, so a lit plate is edged in its own blue and a lit cloth in its own
// wine; on the shadow side the outline stays ink. Only master tones are written.
const TONE = new Map();
(function walk(o) { if (Array.isArray(o) && o.length > 2 && o.every((v) => typeof v === 'number')) { o.forEach((c, i) => { if (!TONE.has(c)) TONE.set(c, [o, i]); }); return; } if (o && typeof o === 'object' && !Array.isArray(o)) for (const k of Object.keys(o)) walk(o[k]); })(PAL);
export function rampSelout(F, pre) {
  const w = F.w, h = F.h, d = F.img.d, A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && pre[y * w + x] >>> 24;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (A(x, y) || !(d[i] >>> 24) || A(x, y - 1)) continue;
    const nb = A(x, y + 1) ? pre[i + w] : A(x - 1, y) && !A(x + 1, y) ? pre[i - 1] : 0; if (!nb) continue;
    const at = TONE.get(nb); if (!at || at[1] < 3 || at[0].length < 5) continue;
    d[i] = at[0][at[1] >= 5 ? 1 : 0];
  }
}
export const MASTER = new Set([0, ...TONE.keys()]);
// the oath lets go, the same for every armour: 14 frames on the garrison's clock (4 7 5 10 4 4 4 5 6 8 30 5 5 5). o:
// reel, stagger, buckle, kneel, sink (two poses going down), heap; helm: five places the loose helm passes [x, h, k];
// wisp: where the light leaves from [x, h]; pts: [clang, heap] as the old clip had them
export function collapse(o) {
  const hm = (i, eye) => ({ helmOff: { x: o.helm[i][0], h: o.helm[i][1], k: o.helm[i][2], eye } });
  const ws = (t) => ({ wisp: { at: [o.wisp[0] + Math.round(t * 3), -Math.round(o.wisp[1] + t * 26)], t } });
  const rest = hm(4, 4);
  return { loop: false, frames: [
    f(4, o.reel), f(7, o.stagger), f(5, o.buckle), f(10, o.kneel),
    f(4, { ...o.sink[0], ...hm(0, 1), ...ws(0) }, { ev: 'clang', pt: o.pts[0] }),
    f(4, { ...o.sink[1], ...hm(1, 2), ...ws(0.18) }),
    f(4, { ...o.heap, ...hm(2, 3), ...ws(0.36) }, { ev: 'heap', pt: o.pts[1] }),
    f(5, { ...o.heap, ...hm(3, 4), ...ws(0.55) }),
    f(6, { ...o.heap, ...rest, ...ws(0.74) }),
    f(8, { ...o.heap, ...rest, ...ws(0.9) }),
    f(30, { ...o.heap, ...rest }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...o.heap, ...rest }, { o: { dissolve: d } })),
  ] };
}

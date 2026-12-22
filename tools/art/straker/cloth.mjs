// The skirts of Straker's coat: real cloth, worked out at the bake.
//
// Fourteen threads hang from his belt, from the far front edge round behind him to the near front edge; each is a chain of
// nodes, and neighbours are sewn together, except up the back vent. The chains are carried by his hips, thrown by his
// steps and pushed off his legs, and pulled the way a key asks (`cw`: degrees the cloth is blown behind him; 0 hangs, 90
// streams level, 180 stands straight up; negative is thrown ahead). The pull is a force, never a pose, so the hem is always
// late, overshoots and settles. It is a HEAVY coat, and there is no wind in a castle: it hangs plumb whenever he is still, and it
// answers a key's pull only by WEIGHT (`k` in a clip's coat options says otherwise, where he himself throws it: a dive, a slide).
// Nothing here is random: the same keys bake the same cloth to the pixel.
import { clamp, lerp } from '../px.mjs';
import { v3 } from './raster.mjs';

export const TH = 14, KN = 8;                          // threads, nodes on each
const MIDT = (TH - 1) / 2, SPREAD = 152;               // the last threads hang this many degrees round from the middle of his back: the coat is open in front
export const phi = (j) => ((j - MIDT) / MIDT) * SPREAD;   // -: round the far side; +: round the near side; 0: the back vent
const rad = Math.PI / 180;
// how long the cloth is at each thread: to the ankle, a finger shorter in front, so the hem hangs level
export const drop = (j) => { const a = Math.abs(phi(j)) / SPREAD; return lerp(30.4, 28.6, a * a); };
const WEIGHT = 0.72;                                   // how much of a pull the cloth gives way to, and (squared) how far it flares
const BELT = 4.2, RF = 4.7, RS = 6.4;                   // where the skirts are sewn on (up the spine from the hip), and the belt's half depth and half width

// the belt line in the world for a solved pose g (see figure.mjs): where each thread hangs from, and which way is out
export function belt(g) {
  const o = [];
  for (let j = 0; j < TH; j++) { const a = phi(j) * rad, f = -Math.cos(a), r = Math.sin(a); o.push({ p: g.at(BELT, f * RF, r * RS, g.yawP), out: g.dir(0, f, r, g.yawP) }); }
  return o;
}
// the near front edge hangs back from the pull and the far one runs ahead of it, so a blown coat is always a sail spread
// towards the eye, never a blade seen edge on
const lag = (j, cw) => { const f = phi(j) / SPREAD; return cw >= 0 ? (f > 0 ? 1 - 0.34 * f : 1 - 0.05 * f) : 0.72 + 0.28 * Math.abs(f); };
const segOf = (j) => drop(j) / (KN - 1);
// lateral spacing the cloth would like at node k between thread j and the next: wider towards the hem (the flare)
const span = (k, fl) => (2 * SPREAD * rad * 5.6 / (TH - 1)) * (1 + (k / (KN - 1)) * (0.95 + fl));

function start(g, cw) {
  const B = belt(g); return B.map((b, j) => { const L = segOf(j), out = []; for (let k = 0; k < KN; k++) { const d = k * L, t = k / (KN - 1), a = -cw * lag(j, cw) * rad * (0.6 + 0.4 * t); out.push({ p: [b.p[0] + Math.sin(a) * d + b.out[0] * t * 3.2, b.p[1] + Math.cos(a) * d * 0.98, b.p[2] + b.out[2] * t * 3.4], q: null }); } for (const n of out) n.q = n.p.slice(); return out; });
}
// push a point out of a rounded limb
function clear(p, a, b, r) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l2 = dx * dx + dy * dy + dz * dz || 1e-6, t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy + (p[2] - a[2]) * dz) / l2), ex = p[0] - a[0] - dx * t, ey = p[1] - a[1] - dy * t, ez = p[2] - a[2] - dz * t, d = Math.hypot(ex, ey, ez);
  if (d >= r || d < 1e-4) return; const k = (r - d) / d; p[0] += ex * k; p[1] += ey * k; p[2] += ez * k;
}
// run the cloth through a clip. frames: the keyed poses, each with its solved body `g`, its ticks `d` and its pull `cw`.
// a key's `sp` splits the tails: degrees the near half is blown further back than the pull says, and the far half less (or the other way
// about), so the two part at the vent and the coat never hangs as one closed bell; `op` opens the front: degrees its two edges are blown back beyond the rest, to bare the thighs. o.sew: how many nodes down the vent is sewn shut (2).
// o.pile: how deep it lies in folds on the floor; o.k: how much of a pull it gives way to (WEIGHT); o.pre: the pull it has been hanging in before the clip starts; o.rip: how hard the draught ripples it; o.freq: how often.
// -> for each frame the threads as [[x, y, z] ...] from the feet
export function hang(frames, loop, o = {}) {
  const sew = o.sew ?? 2, K = o.k ?? WEIGHT, n = frames.length, G = frames.map((f) => f.g), rip = o.rip ?? 1.6, pull = o.pull ?? 0.62, damp = o.damp ?? 0.86, total = frames.reduce((s, f) => s + Math.min(f.d, 40), 0);
  let N = start(G[0], (o.pre ?? frames[0].cw) * K), tick = 0; const out = [];
  const step = (g0, g1, u, cw, fl, air, wind, sp = 0, op = 0) => {
    const A = belt(g0), Bb = belt(g1), ph = (tick / (loop ? total : 48)) * Math.PI * 2 * (o.freq ?? 1);
    for (let j = 0; j < TH; j++) { const f = phi(j) / SPREAD, a = -(cw * lag(j, cw) + sp * clamp(f * 2.5, -1, 1) + op * Math.max(0, Math.abs(f) - 0.35) * 1.54) * rad, gx = Math.sin(a) * pull, gy = Math.cos(a) * pull; for (let k = 1; k < KN; k++) { const c = N[j][k], t = k / (KN - 1), vx = clamp(c.p[0] - c.q[0], -5, 5) * damp, vy = clamp(c.p[1] - c.q[1], -5, 5) * damp, vz = clamp(c.p[2] - c.q[2], -4, 4) * damp, out_ = Bb[j].out, w = Math.sin(ph - t * 3.4 + j * 0.42) * rip * 0.05 * (0.25 + t);
      c.q[0] = c.p[0]; c.q[1] = c.p[1]; c.q[2] = c.p[2];
      c.p[0] += vx + gx + out_[0] * fl * 0.06 * (0.4 + t) + w * Math.cos(a) + (wind ? wind[0] * t : 0); c.p[1] += vy + gy + w * Math.sin(-a) + (wind ? wind[1] * t : 0); c.p[2] += vz + out_[2] * fl * 0.06 * (0.4 + t) + w * 0.5 * Math.sign(phi(j) || 1); } }
    const legs = g1.limbs;
    for (let it = 0; it < 7; it++) {
      for (let j = 0; j < TH; j++) { const r = N[j][0]; for (let c = 0; c < 3; c++) r.p[c] = lerp(A[j].p[c], Bb[j].p[c], u); }
      for (let j = 0; j < TH; j++) { const L = segOf(j); for (let k = 1; k < KN; k++) { const p = N[j][k - 1].p, q = N[j][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, e = (d - L) / d, w = k === 1 ? 0 : 0.35; for (let c = 0; c < 3; c++) { const m = (q[c] - p[c]) * e; p[c] += m * w; q[c] -= m * (1 - w); } }
        for (let k = 2; k < KN; k++) { const p = N[j][k - 2].p, q = N[j][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, want = L * 1.8; if (d < want) { const e = ((d - want) / d) * 0.35; for (let c = 0; c < 3; c++) { const m = (q[c] - p[c]) * e; if (k > 2) p[c] += m * 0.5; q[c] -= m * 0.5; } } } }   // it bends, it does not crease
      for (let j = 0; j + 1 < TH; j++) for (let k = 1; k < KN; k++) { if (vent(j) && k > sew) continue; const p = N[j][k].p, q = N[j + 1][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, w = span(k, fl * 0.12), e = d > w * 1.25 ? (d - w * 1.25) / d : d < w * 0.62 ? (d - w * 0.62) / d : 0; if (!e) continue; for (let c = 0; c < 3; c++) { const m = (q[c] - p[c]) * e * 0.4; p[c] += m; q[c] -= m; } }
      for (let j = 0; j < TH; j++) for (let k = 1; k < KN; k++) { const p = N[j][k].p; for (const [a1, b1, r1] of legs) clear(p, a1, b1, r1 + 0.7); const fl0 = -0.9 - (o.pile || 0) * (0.5 + 0.5 * Math.sin(j * 1.15 + k * 0.8)); if (!air && p[1] > fl0) { p[1] = fl0; N[j][k].q[0] = lerp(N[j][k].q[0], p[0], 0.4); } }
    }
    tick++;
  };
  const cwOf = (f) => (f.cw ?? 0) * K, flOf = (f) => (f.fl ?? 0) * K * K, spOf = (f) => f.sp ?? 0, opOf = (f) => f.op ?? 0;
  const run = (rec) => { for (let i = 0; i < n; i++) { const f = frames[i], pr = loop ? frames[(i + n - 1) % n] : frames[Math.max(0, i - 1)], d = Math.min(f.d, 40), ease = Math.min(d, 3), mark = f.d > 40 ? 9 : Math.max(1, Math.ceil(d / 2));
      for (let t = 1; t <= d; t++) { const u = clamp(t / ease); step(pr.g, f.g, u, lerp(cwOf(pr), cwOf(f), u), lerp(flOf(pr), flOf(f), u), f.air, t === 1 && f.kick ? f.kick : null, lerp(spOf(pr), spOf(f), u), lerp(opOf(pr), opOf(f), u)); if (rec && t === mark) { out[i] = N.map((th) => th.map((c) => c.p.slice())); out[i].sew = sew; } } } };
  if (loop) { for (let k = 0; k < Math.max(2, Math.ceil(150 / total)); k++) run(false); tick = tick % total; run(true); }
  else { for (let t = 0; t < 46; t++) step(G[0], G[0], 1, o.pre === undefined ? cwOf(frames[0]) : o.pre * K, o.preFl ?? flOf(frames[0]), frames[0].air, null, o.preSp ?? spOf(frames[0]), opOf(frames[0])); run(true); }
  return out;
}
// the back vent: the cells either side of the middle thread are not sewn below its head (o.sew above)
export const vent = (j) => j === Math.floor(MIDT);

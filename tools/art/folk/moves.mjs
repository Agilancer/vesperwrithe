// How a clip of the folk is laid out: keys held for so many ticks (60 a second) with breakdowns between them, a stroll
// made of a man's own gait, and dress(), which solves every frame and lets his clothes hang and swing on them (cloth.mjs).
import { clamp, lerp } from '../px.mjs';
import { solve, peel, ANK } from './body.mjs';
import { hang } from './cloth.mjs';

const PI2 = Math.PI * 2;
export function mix(a, b, t) {
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, t);
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((v, i) => mix(v, b[i], t));
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) { const o = { ...(t < 0.5 ? a : b) }; for (const k of Object.keys(a)) if (k in b) o[k] = mix(a[k], b[k], t); return o; }
  return t < 0.5 ? a : b;
}
const EASE = { io: (t) => t * t * (3 - 2 * t), in: (t) => t * t, out: (t) => 1 - (1 - t) * (1 - t), lin: (t) => t, back: (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2 };
// keys: [pose, ticks, how many breakdowns to the next key, { ev, tb (their ticks), e (how they run) }]
export function clip(keys, o = {}) {
  const out = [];
  keys.forEach(([pose, d, n = 0, x = {}], i) => { out.push({ pose, t: d, ev: x.ev }); const nx = keys[i + 1] || (o.loop ? keys[0] : null);
    if (nx && n) for (let k = 1; k <= n; k++) out.push({ pose: mix(pose, nx[0], EASE[x.e || 'io'](k / (n + 1))), t: x.tb || o.tb || 3, bd: true }); });
  if (o.max) thin(out, o.max);
  return { frames: out, loop: !!o.loop, move: o.move || 0, total: out.reduce((s, f) => s + f.t, 0) };
}
// a phone holds the whole town at once: over `max` frames, the breakdown that moves the hands and the head least goes, and the
// frame before it is held for its ticks too
function thin(fs, max) {
  const at = (p, i) => (p || [0, 0])[i] || 0, far = (a, b) => { let d = 0; for (const k of ['hn', 'hf', 'an', 'af', 'hip']) if (a[k] && b[k]) d += Math.hypot(at(a[k], 0) - at(b[k], 0), at(a[k], 1) - at(b[k], 1)) * (k[0] === 'a' ? 0.3 : 1); return d + Math.abs((a.lean || 0) - (b.lean || 0)) * 0.5 + Math.abs((a.yaw || 0) - (b.yaw || 0)) * 0.1; };
  while (fs.length > max) { let b = -1, d = 1e9; fs.forEach((f, i) => { if (!f.bd || !i) return; const q = far(f.pose, fs[i - 1].pose) + fs[i - 1].t * 0.15; if (q < d) { d = q; b = i; } }); if (b < 0) return; fs[b - 1].t += fs[b].t; fs.splice(b, 1); }
}
// the clothes: every frame solved, each piece of cloth run through the clip, a wide sleeve's mouth left behind by the hand
export function dress(S, cl) {
  const fs = cl.frames, n = fs.length, P = fs.map((f) => { f.pose = { ...f.pose, d: f.t }; f.pose.g = solve(f.pose, S.B); return f.pose; }), V = [0, 0];
  for (const [name, C] of Object.entries(S.cloth || {})) { const N = hang(P, cl.loop, C); P.forEach((p, i) => { (p.cloth = p.cloth || {})[name] = N[i]; }); }
  for (let pass = 0; pass < (cl.loop ? 2 : 1); pass++) P.forEach((p, i) => { const q = P[cl.loop ? (i + n - 1) % n : Math.max(0, i - 1)]; ['N', 'F'].forEach((s, k) => { const dx = p.g['arm' + s].hand[0] - q.g['arm' + s].hand[0]; V[k] = clamp(V[k] * 0.35 - dx * 0.55, -3.4, 3.4); p['swing' + s] = V[k]; }); });
  return cl;
}

// The stroll before the stall. Eight frames; the planted foot goes back `st` px a frame, so the body goes st px a frame in the
// game (`move`) and no foot slides: it comes down on its heel, stands flat, and its heel peels while the toe stays put.
// What makes a gait a man's own (w): lift (how high he picks his feet up), bob (how much he rises over the standing leg),
// roll (how far his weight goes over it), sw / swF (how far each free arm swings, deg), tw (how his shoulders turn), lean,
// nod (his head's own beat), knee (bent all the way, the old), drag (the near foot hardly leaves the floor: a limp).
const X = [2, 1, 0, -1, -2, -1.15, 0.35, 1.5], LIFT = [0, 0, 0, 0, 0, 3.2, 4.6, 1.8], PITCH = [-15, 0, 0, 0, 24, 40, 12, -13], UP = [-0.9, -0.5, 0.7, 0.4, -0.9, -0.5, 0.7, 0.4];
export function stroll(base, w) {
  const mid = (base.fn[0] + base.ff[0]) / 2 + (w.mid || 0), foot = (i, k) => { i %= 8; const x = mid + X[i] * w.st, pk = PITCH[i] * (w.heel ?? 1); if (i === 4) return peel(x, pk); return [x, ANK + LIFT[i] * (w.lift ?? 1) * k, i > 4 && LIFT[i] * k < 1 ? 0 : pk * (i > 4 ? k : 1)]; };
  return { loop: true, move: w.st / w.t, total: w.t * 8, frames: Array.from({ length: 8 }, (_, i) => {
    const ph = (i / 8) * PI2, c = Math.cos(ph), cl = Math.cos(ph - 0.7), b = UP[i] * (w.bob ?? 1), o = { ...base, hip: [base.hip[0] + (w.hx || 0) + Math.cos(ph * 2 - 0.6) * 0.3, base.hip[1] + b - (w.knee || 0)], lean: (base.lean || 0) + (w.lean ?? 2) + Math.cos(ph * 2) * 0.7, yaw: (base.yaw ?? 38) + c * (w.tw ?? 7), yawP: (base.yawP ?? 22) - c * (w.roll ?? 6), sy: (base.sy || 0) + (w.shr || 0) * c, fn: foot(i, w.drag ? 0.3 : 1), ff: foot(i + 4, 1), hd: (base.hd || 0) + (i % 4 === 1 ? w.nod || 0 : 0), hy: i % 4 === 0 && (w.bob ?? 1) > 0.7 ? 0 : 0, cw: w.cw ?? 11, fl: 0.6 };
    // a hand that carries something keeps it, riding the step a frame late; a free one swings against its leg
    const late = UP[(i + 7) % 8] * (w.bob ?? 1); if (base.hn) o.hn = [base.hn[0] + (w.cx ?? 0.7) * -cl, base.hn[1] - late * 0.7]; else o.an = [base.an[0] - c * (w.sw ?? 16), base.an[1] + 4 - cl * (w.sw ?? 16) * 0.5];
    if (base.hf) o.hf = [base.hf[0] + (w.cx ?? 0.7) * cl, base.hf[1] - late * 0.7]; else o.af = [base.af[0] + c * (w.swF ?? w.sw ?? 16), base.af[1] + 4 + cl * (w.swF ?? w.sw ?? 16) * 0.5];
    if (w.hold) w.hold(o, i, c, late); return { t: w.t, pose: o }; }) };
}
// standing about: three seconds and a bit under two of them on the way out of a breath, a blink, his weight going from one leg to the other
export function idle(base, w = {}) {
  const D = [15, 14, 14, 13, 5, 14, 14, 14], n = 8;
  return { loop: true, move: 0, total: 103, frames: D.map((t, i) => { const ph = (i / n) * PI2, b = (1 - Math.cos(ph)) / 2, s = Math.sin(ph - 0.5), k = w.shift ?? 1, o = { ...base, br: b, sy: (base.sy || 0) + (b > 0.6 ? (w.rise ?? 1) : 0), hip: [base.hip[0] + s * 0.5 * k, base.hip[1] - Math.abs(s) * 0.25 * k], lean: (base.lean || 0) - b * (w.sway ?? 1), yaw: (base.yaw ?? 38) + s * 2 * k, face: i === 4 ? 'blink' : base.face || 'n', hy: 0, cw: (base.cw ?? 5) + s * (w.air ?? 3) };
    if (base.hn) o.hn = [base.hn[0], base.hn[1] - (b > 0.55 ? 1 : 0) * (w.hand ?? 1)]; else o.an = [base.an[0] - b * 2.4, base.an[1] + b * 3];
    if (base.hf) o.hf = [base.hf[0], base.hf[1] - (b > 0.7 ? 1 : 0) * (w.handF ?? w.hand ?? 1)]; else o.af = [base.af[0] + b * 2, base.af[1] + b * 2.4];
    if (w.hold) w.hold(o, i, b, s); return { t, pose: o }; }) };
}

// How a man of the line's clips are made up: every painter of a soldier gives keys, this gives the bake its frames.
// A key is [ticks, pose, x]. x: { hit: [x, y, w, h] where the blow bites (px from his feet, ahead and up), sm: his smear,
// tell: [kind, ticks] (its star stands on the weapon's point), ev, pt: [x, h], go: px he goes on as he comes to it }.
// Feet are given where they stand from where the clip began: one that is planted stays, whatever he goes on by.
import { V3, clamp, lerp, sweep, PAL } from '../../panoply/body.mjs'; import { f, march } from '../../panoply/rig.mjs';
export { march };
const ST = PAL.FOES_GARRISON.steel, rad = Math.PI / 180;
export const PALE = [ST[5], ST[5], ST[6], ST[6]];
// between two poses: what only one of them says is taken as it is at rest
const ZERO = { wz: 0, wr: 0, ha: 0, curl: 0, gs: 0, sq: 0 };
export function mx(a, b, t, o = {}) { const r = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = k in a ? a[k] : k in ZERO ? 0 : k === 'yawP' ? a.yaw * 0.55 : b[k], y = k in b ? b[k] : k in ZERO ? 0 : k === 'yawP' ? b.yaw * 0.55 : a[k];
    r[k] = k === 'sh' ? mx(x || {}, y || {}, t) : typeof x === 'number' && typeof y === 'number' ? lerp(x, y, t) : Array.isArray(x) && Array.isArray(y) ? x.map((v, i) => lerp(v, y[i] ?? v, t)) : t < 0.5 ? x : y; }
  if (r.both !== undefined && Math.sign(a.both ?? r.both) !== Math.sign(b.both ?? r.both)) r.both = t < 0.5 ? a.both : b.both; if (r.both !== undefined) delete r.hf; return { ...r, ...o }; }

// ---- what a blow leaves in the air. arc: a long thin blade of light along the way its point came, no corner where two keys
// meet. flat: the same for a blow that comes round him, level. dart: for a thrust, along the haft behind the point
const even = (q) => { let r = q; for (let n = 0; n < 14; n++) r = r.map((v, i) => (i && i < r.length - 1 ? [0, 1].map((k) => (r[i - 1][k] + v[k] * 2 + r[i + 1][k]) / 4) : v)); return r; };
export const arc = (o = {}) => (rig, fr, i) => { const back = o.back ?? 1, L = o.s1 ?? rig.suit.wlen, m = sweep(rig.sk, fr.slice(Math.max(0, i - back), i + 1).map((q) => q.p), L - (o.th ?? 5), L, { from: o.from ?? 0 }); return [{ a: even(m.a), b: even(m.b), R: o.R || PALE, pow: o.pow ?? 0.7 }]; };
// crest: for a cut that rises. The way its point came, and no more: a thin bowed line that leaves off 3 px short of the point (so that
// the blade stays the brightest thing), o.th px at its broadest and one at its ends, a lit px along its outer edge
const LIT = PAL.HERO.steel[3], AIR = PAL.ENV.iron[5];
export const crest = (o = {}) => (rig, fr, i) => {
  const m = sweep(rig.sk, fr.slice(Math.max(0, i - (o.back ?? 1)), i + 1).map((q) => q.p), 0, o.s1 ?? rig.suit.wlen, { from: o.from ?? 0, e1: o.e1 || 0 }), E0 = m.a.at(-1), g = rig.solve(fr[i].p), S0 = m.a[0], bow = o.bow ?? 5.5, th = o.th ?? 3, off = o.off || [0, 0], N = 80;
  const d0 = [E0[0] - S0[0], E0[1] - S0[1]], l0 = Math.hypot(...d0), o0 = [-d0[1] / l0, d0[0] / l0], sd = o0[0] * (S0[0] - g.hip[0]) + o0[1] * (S0[1] - g.hip[1] + 8) > 0 ? 1 : -1, out = [o0[0] * sd, o0[1] * sd];                          // away from him
  const Q = Array.from({ length: N + 1 }, (_, j) => { const t = j / N, b = 4 * bow * t * (1 - t); return [S0[0] + d0[0] * t + out[0] * b + off[0], S0[1] + d0[1] * t + out[1] * b + off[1]]; }); let n = N, run = 0; while (n > 8 && run < (o.gap ?? 5)) { run += Math.hypot(Q[n][0] - Q[n - 1][0], Q[n][1] - Q[n - 1][1]); n--; }
  return (F) => { const w = F.w, D = F.img.d, xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]);
    for (let y = Math.floor(Math.min(...ys)) - 4; y <= Math.max(...ys) + 4; y++) for (let x = Math.floor(Math.min(...xs)) - 4; x <= Math.max(...xs) + 4; x++) {
      const cx = x + 0.5, cy = y + 0.5; let b = 0, bd = 1e9; for (let j = 0; j <= n; j++) { const e = (cx - Q[j][0]) ** 2 + (cy - Q[j][1]) ** 2; if (e < bd) { bd = e; b = j; } } if (b === 0 || b === n) continue; const T = [Q[b + 1][0] - Q[b - 1][0], Q[b + 1][1] - Q[b - 1][1]], L = Math.hypot(...T), nx = -T[1] / L * sd, ny = T[0] / L * sd, v = (cx - Q[b][0]) * nx + (cy - Q[b][1]) * ny;
      const W = 1 + (th - 1) * Math.pow(Math.sin(Math.PI * Math.min(1, b / n)), 0.8); if (v > 0.5 || v <= 0.5 - W) continue; const X = x + F.ox, Y = y + F.oy; if (X < 0 || Y < 0 || X >= w || Y >= F.h) continue; const k = Y * w + X; if (D[k]) continue; D[k] = W > 1.6 && v > -0.5 ? LIT : AIR; } };
};
export const flat = (o) => () => { const a = [], b = [], n = 26, t0 = o.t0 ?? 168, t1 = o.t1 ?? 8, cx = (o.x0 + o.x1) / 2, rx = (o.x1 - o.x0) / 2; for (let i = 0; i <= n; i++) { const t = lerp(t0, t1, i / n) * rad, th = o.th ?? 5; a.push([cx + rx * Math.cos(t), -(o.y - (o.ry ?? 6) * Math.sin(t))]); b.push([cx + (rx - th * 0.9) * Math.cos(t), -(o.y - ((o.ry ?? 6) - th) * Math.sin(t))]); } return [{ a, b, R: o.R || PALE, pow: o.pow ?? 0.8 }]; };
export const dart = (len = 40, th = 4.6) => (rig, fr, i) => { const p = fr[i].p, g = rig.solve(p), H = g.armN.hand, L = rig.suit.wlen, N = [-g.U[1], g.U[0]], a = [], b = [], n = 20; for (let j = 0; j <= n; j++) { const s = L - 6 - len * (1 - j / n), c = [H[0] + g.U[0] * s, H[1] + g.U[1] * s]; a.push([c[0] - N[0] * th / 2, c[1] - N[1] * th / 2]); b.push([c[0] + N[0] * th / 2, c[1] + N[1] * th / 2]); } return [{ a, b, R: PALE, pow: 0.6 }]; };

// ---- a drilled blow, on the line's own clock: into it (5), coiled past it (5), held with its star (n), let go (3), the two
// keys it bites on (3, 4), and what it costs him: carried through (6), found again (7), home (5)
export function blow(P, o) {
  const I = P(), T = o.tell, d = o.dur || {}, coil = P({ ...T, ...(o.coil || { hip: [T.hip[0] - 1, T.hip[1] - 1.2], hn: [T.hn[0] - 1.4, T.hn[1] - 0.6, T.hn[2]] }) }), n = d.held ?? 16, h1 = d.first ?? Math.ceil(n * 0.6), low = P({ ...T, hip: [T.hip[0] - 0.5, T.hip[1] - 0.8], curl: (T.curl || 0) + 1.4, ha: (T.ha || 0) + 2 });
  const K = [[d.in ?? 5, o.into || mx(I, T, 0.55), {}], [d.coil ?? 5, coil, {}], [h1, T, { tell: [o.star || 'glint', n], ...(o.at ? { at: o.at } : {}), ...(o.ev || {}) }], [n - h1, low, {}], ...(o.pre ? [[d.pre ?? 3, o.pre, {}]] : [])];
  o.live.forEach(([p, x, t], i) => K.push([t ?? [3, 4][i] ?? 3, p, x])); const C = o.over, back = [].concat(o.home || []);
  K.push([d.over ?? 6, C, o.overX || {}], [d.found ?? 7, back[0] || mx(C, I, 0.5), {}], [d.home ?? 5, back[1] || mx(C, I, 0.86), {}]); return K;
}
export const backOf = (w, k = 0.5) => ({ loop: 1, raw: w.map(([d, p, x = {}]) => [Math.max(2, Math.round((x.go || d) / k)), p]).reverse() });

// ---- the clips cooked: grips, cloth and feet by the rig, then the smears along the weapon's own way
export function cook(rig, C) {
  const src = {}; for (const [name, c] of Object.entries(C)) { const keys = c.raw || c.keys, go = keys.map((q) => (q[2] && q[2].go) || 0); let w = 0;
    src[name] = { loop: !!c.loop, go, X: keys.map((q) => q[2] || {}), frames: keys.map(([d, p, x = {}], i) => { w += go[i]; const q = { ...p }; if (!c.loop && w) { q.fn = [p.fn[0] - w, p.fn[1], p.fn[2]]; q.ff = [p.ff[0] - w, p.ff[1], p.ff[2]]; } return f(d, q, { adv: c.loop ? go[(i + 1) % go.length] : go[i + 1] || 0, ...(x.hit ? { hit: x.hit } : {}), pt: 'tip' }); }) }; }
  const made = rig.kindOf(() => src).anims();
  for (const [n, a] of Object.entries(made)) { (a.X || []).forEach((x, i) => { const q = a.frames[i]; if (x.sm) { const r = x.sm(rig, a.frames, i); q.p = { ...q.p, ...(typeof r === 'function' ? { fx: r } : { smear: r }) }; } }); if (C[n] && C[n].after) C[n].after(a, rig); }
  return made;
}
// where his body is in a key, hips to hat: what can be struck of him
const bodyOf = (rig, p) => { const g = rig.sk.solve(p), A = g.at(0, 0, 0), B = g.at(15, 0, 0), x = Math.round(Math.min(A[0], B[0]) - 8), w = Math.round(Math.max(A[0], B[0]) + 8) - x, h = Math.round(Math.min(57, -B[1] + 13)); return [x, -h, w, h]; };
export function clipOf(rig, a) {
  const X = a.X || [], fr = a.frames, out = { body: [], frames: [], dur: fr.map((q) => q.dur), loop: !!a.loop, hit: {}, ev: {}, tell: {}, pt: {} }; if (a.go && a.go.some(Boolean)) out.adv = a.go;
  fr.forEach((q, i) => { const x = X[i] || {}; out.frames.push(rig.figure(q.p, {})); out.body.push(bodyOf(rig, q.p)); if (x.hit) out.hit[i] = x.hit; if (x.ev) out.ev[i] = x.ev; if (x.pt) out.pt[i] = [x.pt[0], -x.pt[1]]; if (x.tell) { const t = x.at ? [x.at[0], -x.at[1]] : q.pt; out.tell[i] = [[Math.round(t[0]) - 2, Math.round(Math.min(t[1], -5)) - 2, 4, 4], x.tell[0], x.tell[1]]; } });
  for (const k of ['hit', 'ev', 'tell', 'pt']) if (!Object.keys(out[k]).length) delete out[k]; return out;
}
export const maker = (rig, C) => { let M = null; const A = () => (M ??= cook(rig, C)); return { cooked: A, ALL: () => Object.keys(A()), clipOf: (n) => clipOf(rig, A()[n]), bakeKind: () => { const clips = {}; for (const n of Object.keys(A())) clips[n] = clipOf(rig, A()[n]); return { clips }; } }; };

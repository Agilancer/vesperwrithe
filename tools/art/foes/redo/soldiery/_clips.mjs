// How a man of the line's clips are made up: every painter of a soldier gives keys, this gives the bake its frames.
// A key is [ticks, pose, x]. x: { hit: [x, y, w, h] where the blow bites (px from his feet, ahead and up), sm: his smear,
// tell: [kind, ticks] (its star stands on the weapon's point), ev, pt: [x, h], go: px he goes on as he comes to it }.
// Feet are given where they stand from where the clip began: one that is planted stays, whatever he goes on by.
import { V3, clamp, lerp, sweep, PAL } from '../../panoply/body.mjs'; import { f, march } from '../../panoply/rig.mjs'; import { Img } from '../../../px.mjs'; import { INK } from '../../../palette.mjs';
export { march };
const ST = PAL.FOES_GARRISON.steel, rad = Math.PI / 180;
export const PALE = [ST[5], ST[5], ST[6], ST[6]];
// between two poses: what only one of them says is taken as it is at rest
const ZERO = { wz: 0, wr: 0, ha: 0, curl: 0, gs: 0, sq: 0 };
export function mx(a, b, t, o = {}) { const r = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = k in a ? a[k] : k in ZERO ? 0 : k === 'yawP' ? a.yaw * 0.55 : b[k], y = k in b ? b[k] : k in ZERO ? 0 : k === 'yawP' ? b.yaw * 0.55 : a[k];
    r[k] = k === 'sh' ? mx(x || {}, y || {}, t) : typeof x === 'number' && typeof y === 'number' ? lerp(x, y, t) : Array.isArray(x) && Array.isArray(y) ? x.map((v, i) => lerp(v, y[i] ?? v, t)) : t < 0.5 ? x : y; }
  if (r.both !== undefined && Math.sign(a.both ?? r.both) !== Math.sign(b.both ?? r.both)) r.both = t < 0.5 ? a.both : b.both; if (r.both !== undefined) delete r.hf; return { ...r, ...o }; }

// ---- what a blow leaves in the air: one hand for the whole line. A bowed line o.th px at its broadest (3 at most) and one at its
// ends, a lit px along its outer edge, never as bright as the steel, and air between it and the steel. crest: a cut that rises. arc:
// one that comes down (from: how much of the way is already gone). flat: one that comes round him, level. dart: a thrust, along the haft
// crest: for a cut that rises. The way its point came, and no more: a thin bowed line that leaves off 3 px short of the point (so that
// the blade stays the brightest thing), o.th px at its broadest and one at its ends, a lit px along its outer edge
const LIT = PAL.HERO.steel[3], AIR = PAL.ENV.iron[5];
export const crest = (o = {}) => (rig, fr, i) => {
  const m = sweep(rig.sk, fr.slice(Math.max(0, i - (o.back ?? 1)), i + 1).map((q) => q.p), 0, o.s1 ?? rig.suit.wlen, { from: o.from ?? 0, e1: o.e1 || 0 }), E0 = m.a.at(-1), g = rig.solve(fr[i].p), S0 = m.a[0], bow = o.bow ?? 5.5, th = o.th ?? 3, off = o.off || [0, 0], N = 80;
  const d0 = [E0[0] - S0[0], E0[1] - S0[1]], l0 = Math.hypot(...d0), o0 = [-d0[1] / l0, d0[0] / l0], sd = o0[0] * (S0[0] - g.hip[0]) + o0[1] * (S0[1] - g.hip[1] + 8) > 0 ? 1 : -1, out = [o0[0] * sd, o0[1] * sd];                          // away from him
  const Q = Array.from({ length: N + 1 }, (_, j) => { const t = j / N, b = 4 * bow * t * (1 - t); return [S0[0] + d0[0] * t + out[0] * b + off[0], S0[1] + d0[1] * t + out[1] * b + off[1]]; }); let n = N, run = 0; while (n > 8 && run < (o.gap ?? 5)) { run += Math.hypot(Q[n][0] - Q[n - 1][0], Q[n][1] - Q[n - 1][1]); n--; }
  return (F) => stroke(F, Q, n, th, sd);
};
// the line itself, along Q as far as its point n; sd: which side of it is the outer one
function stroke(F, Q, n, th, sd) { const w = F.w, D = F.img.d, xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]);
    for (let y = Math.floor(Math.min(...ys)) - 4; y <= Math.max(...ys) + 4; y++) for (let x = Math.floor(Math.min(...xs)) - 4; x <= Math.max(...xs) + 4; x++) {
      const cx = x + 0.5, cy = y + 0.5; let b = 0, bd = 1e9; for (let j = 0; j <= n; j++) { const e = (cx - Q[j][0]) ** 2 + (cy - Q[j][1]) ** 2; if (e < bd) { bd = e; b = j; } } if (b === 0 || b === n) continue; const T = [Q[b + 1][0] - Q[b - 1][0], Q[b + 1][1] - Q[b - 1][1]], L = Math.hypot(...T), nx = -T[1] / L * sd, ny = T[0] / L * sd, v = (cx - Q[b][0]) * nx + (cy - Q[b][1]) * ny;
      const W = 1 + (th - 1) * Math.pow(Math.sin(Math.PI * Math.min(1, b / n)), 0.8); if (v > 0.5 || v <= 0.5 - W) continue; const X = x + F.ox, Y = y + F.oy; if (X < 0 || Y < 0 || X >= w || Y >= F.h) continue; const k = Y * w + X; if (D[k]) continue; D[k] = W > 1.6 && v > -0.5 ? LIT : AIR; } }
// how far along Q it may go and leave o.air px clear before the steel
const short = (F, c, Q, air = 3.6) => { const g = c.ids.get('weapon'), w = F.w, r = Math.ceil(air) + 1; let n = Q.length - 1; for (; n > 8; n--) { const x0 = Math.floor(Q[n][0]) + F.ox, y0 = Math.floor(Q[n][1]) + F.oy; let hit = false; for (let y = -r; y <= r && !hit; y++) for (let x = -r; x <= r; x++) { const X = x0 + x, Y = y0 + y; if (X < 0 || Y < 0 || X >= w || Y >= F.h || Math.hypot(x, y) > air) continue; const k = Y * w + X; if (F.grp[k] === g && F.img.d[k]) { hit = true; break; } } if (!hit) break; } return Math.min(n, Q.length - 2); };
export const arc = (o = {}) => (rig, fr, i) => { const m = sweep(rig.sk, fr.slice(Math.max(0, i - (o.back ?? 1)), i + 1).map((q) => q.p), 0, o.s1 ?? rig.suit.wlen, { from: o.from ?? 0 }), S0 = m.a[0], E0 = m.a.at(-1), d0 = [E0[0] - S0[0], E0[1] - S0[1]], l0 = Math.hypot(...d0), nn = [-d0[1] / l0, d0[0] / l0], dev = m.a.map((q) => (q[0] - S0[0]) * nn[0] + (q[1] - S0[1]) * nn[1]), way = dev.reduce((a, v) => (Math.abs(v) > Math.abs(a) ? v : a), 0), bow = Math.sign(way) * (o.bow ?? Math.max(4, Math.min(12, Math.abs(way)))), N = 90;
  const Q = Array.from({ length: N + 1 }, (_, j) => { const t = j / N, b = 4 * bow * t * (1 - t); return [S0[0] + d0[0] * t + nn[0] * b, S0[1] + d0[1] * t + nn[1] * b]; }); return (F, c) => stroke(F, Q, short(F, c, Q), o.th ?? 3, Math.sign(bow) || 1); };
export const flat = (o) => () => { const t0 = o.t0 ?? 110, t1 = o.t1 ?? 40, cx = (o.x0 + o.x1) / 2, rx = (o.x1 - o.x0) / 2, N = 90, Q = Array.from({ length: N + 1 }, (_, i) => { const t = lerp(t0, t1, i / N) * rad; return [cx + rx * Math.cos(t), -(o.y - (o.ry ?? 6) * Math.sin(t))]; }); return (F, c) => stroke(F, Q, short(F, c, Q, o.air), o.th ?? 3, 1); };
export const dart = (len = 40, th = 4.6) => (rig, fr, i) => { const p = fr[i].p, g = rig.solve(p), H = g.armN.hand, L = rig.suit.wlen, N = [-g.U[1], g.U[0]], a = [], b = [], n = 20; for (let j = 0; j <= n; j++) { const s = L - 6 - len * (1 - j / n), c = [H[0] + g.U[0] * s, H[1] + g.U[1] * s]; a.push([c[0] - N[0] * th / 2, c[1] - N[1] * th / 2]); b.push([c[0] + N[0] * th / 2, c[1] + N[1] * th / 2]); } return [{ a, b, R: PALE, pow: 0.6 }]; };

// ---- for a man down in the dark. ridge: one lit px along the top of these limbs, where nothing of him lies over them. part: a dark
// line where the first of them lie before the second
const idsOf = (c, N) => new Set(N.map((n) => c.ids.get(n)).filter(Boolean));
export const ridge = (names, tone, o = {}) => (F, c) => { const on = idsOf(c, names), w = F.w, g = F.grp, D = F.img.d, S = Uint32Array.from(D); for (let y = 1; y < F.h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (S[i] && on.has(g[i]) && !on.has(g[i - w]) && (!g[i - w] || !S[i - w] || o.any)) D[i] = tone; } };
export const part = (a, b, tone, o = {}) => (F, c) => { const A = idsOf(c, a), B = idsOf(c, b), w = F.w, g = F.grp, D = F.img.d; for (let y = 1; y < F.h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (B.has(g[i]) && D[i] && (A.has(g[i - w]) || A.has(g[i + w]) || (o.side && (A.has(g[i - 1]) || A.has(g[i + 1]))))) D[i] = tone; } };
export const all = (...f) => (F, c) => f.forEach((q) => q(F, c));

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
  const src = {}, K = rig.sk.k || 1;   // (K: a man grown: his feet are given at a man's size, the ground he covers in the picture's own px)
  for (const [name, c] of Object.entries(C)) { const keys = c.raw || c.keys, go = keys.map((q) => (q[2] && q[2].go) || 0); let w = 0;
    src[name] = { loop: !!c.loop, go, X: keys.map((q) => q[2] || {}), frames: keys.map(([d, p, x = {}], i) => { w += go[i] / K; const q = { ...p }; if (!c.loop && w) { q.fn = [p.fn[0] - w, p.fn[1], p.fn[2]]; q.ff = [p.ff[0] - w, p.ff[1], p.ff[2]]; } return f(d, q, { adv: c.loop ? go[(i + 1) % go.length] : go[i + 1] || 0, ...(x.hit ? { hit: x.hit } : {}), pt: 'tip' }); }) }; }
  const made = rig.kindOf(() => src).anims();
  for (const [n, a] of Object.entries(made)) { (a.X || []).forEach((x, i) => { const q = a.frames[i]; if (x.sm) { const r = x.sm(rig, a.frames, i); q.p = { ...q.p, ...(typeof r === 'function' ? { fx: q.p.fx ? ((a, b) => (F, c) => { a(F, c); b(F, c); })(q.p.fx, r) : r } : { smear: r }) }; } }); if (C[n] && C[n].after) C[n].after(a, rig); }
  return made;
}
// where his body is in a key, hips to hat: what can be struck of him
const bodyOf = (rig, p) => { const g = rig.sk.solve(p), K = rig.sk.k || 1, A = g.at(0, 0, 0), B = g.at(15, 0, 0), x = Math.round(Math.min(A[0], B[0]) - 8 * K), w = Math.round(Math.max(A[0], B[0]) + 8 * K) - x, h = Math.round(Math.min(57 * K, -B[1] + 13 * K)); return [x, -h, w, h]; };
export function clipOf(rig, a) {
  const X = a.X || [], fr = a.frames, out = { body: [], frames: [], dur: fr.map((q) => q.dur), loop: !!a.loop, hit: {}, ev: {}, tell: {}, pt: {} }; if (a.go && a.go.some(Boolean)) out.adv = a.loop ? a.go : [...a.go.slice(1), 0];   // (the game takes a key's step as it leaves it)
  fr.forEach((q, i) => { const x = X[i] || {}; out.frames.push(rig.figure(q.p, {})); out.body.push(x.body || bodyOf(rig, q.p)); if (x.hit) out.hit[i] = x.hit; if (x.ev) out.ev[i] = x.ev; if (x.pt) out.pt[i] = [x.pt[0], -x.pt[1]]; if (x.tell) { const t = x.at ? [x.at[0], -x.at[1]] : q.pt; out.tell[i] = [[Math.round(t[0]) - 2, Math.round(Math.min(t[1], -5)) - 2, 4, 4], x.tell[0], x.tell[1]]; } });
  if (rig.suit.lampAt) out.cl = { lamp: fr.map((q) => rig.suit.lampAt(rig.solve(q.p), q.p)) };
  for (const k of ['hit', 'ev', 'tell', 'pt']) if (!Object.keys(out[k]).length) delete out[k]; return out;
}
export const maker = (rig, C, shots) => { let M = null; const A = () => (M ??= cook(rig, C)); return { cooked: A, ALL: () => Object.keys(A()), clipOf: (n) => clipOf(rig, A()[n]), bakeKind: () => { const clips = {}; for (const n of Object.keys(A())) clips[n] = clipOf(rig, A()[n]); return shots ? { clips, shots: shots() } : { clips }; } }; };

// a shooter's missile, painted at each of sixteen angles: a shaft of wood, a steel head with the light on its upper edge, two vanes
export const shaft = (ln, o) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], up = n[1] > 0 ? -1 : 1, L = new Img(40, 40), half = ln / 2;
  for (let y = 0; y < 40; y++) for (let x = 0; x < 40; x++) { const X = x - 20, Y = y - 20, s = X * u[0] + Y * u[1], t = (X * n[0] + Y * n[1]) * up; if (s > half - 4.4 && s <= half + 0.5) { if (Math.abs(t) < (half + 0.6 - s) * 0.5 + 0.35) L.px(x, y, o.head[t > 0.1 ? 1 : 0]); } else if (s >= -half - 0.4 && s <= half - 4.4 && Math.abs(t) <= 0.62) L.px(x, y, s < -half + 1 ? o.wood[1] : o.wood[0]); else if (s >= -half - 0.4 && s < -half + (o.vane || 4) && Math.abs(t) < 2.1 - Math.max(0, (s + half - (o.vane || 4) + 2)) * 0.8) L.px(x, y, o.fl[t > 0 ? 1 : 0]); }
  L.outline(INK); return { img: L, ox: 20, oy: 20 }; });

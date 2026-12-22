// How the three beasts of this folder are moved: a clip is a list of keys, each a pose (numbers), how many ticks it is held
// and how far the root goes meanwhile; what hangs on them (mane, beard, tail, fleece, fronds) is not keyed but follows, on
// springs run tick by tick through the clip: left behind by a rush, thrown forward by a halt, a little late in every turn of the back.
export const mix = (a, b, t) => (typeof a === 'number' ? (typeof b === 'number' ? a + (b - a) * t : a) : Array.isArray(a) && Array.isArray(b) ? (a.length >= b.length ? a.map((v, i) => mix(v, b[i] ?? v, t)) : b.map((v, i) => mix(a[i] ?? v, v, t))) : t < 0.5 ? a : b);
export const pose = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const v = a[k] === undefined ? b[k] : b[k] === undefined ? a[k] : mix(a[k], b[k], t); if (v !== undefined) o[k] = v; } return o; };
// keys: [[ticks, pose, root px gone in it], ...] -> the poses with what hangs on them where the springs have it.
//   hang(now, was, v) reads two poses a tick apart and the root's speed and gives what each spring is drawn to: { name: [aim, kick] }; put(pose, state) writes them in
export function springs(keys, { loop = false, K = {}, hang, put, from = 0, start }) {
  const T = [], at = []; let t = 0; keys.forEach(([d], j) => { at[j] = t + d / 2; t += d; }); const N = t, n = keys.length, S = {}, out = [];
  const poseAt = (u) => { let j = 0; while (j < n - 1 && at[j + 1] <= u) j++; if (u < at[0]) return loop ? pose(keys[n - 1][1], keys[0][1], (u + N - at[n - 1]) / (N - at[n - 1] + at[0])) : keys[0][1]; if (j === n - 1) return loop ? pose(keys[n - 1][1], keys[0][1], (u - at[n - 1]) / (N - at[n - 1] + at[0])) : keys[n - 1][1]; return pose(keys[j][1], keys[j + 1][1], (u - at[j]) / (at[j + 1] - at[j])); };
  const goes = (u) => { let a = 0; for (const [d, , x = 0] of keys) { if (u < a + d) return x / d; a += d; } return 0; };
  for (let u = 0; u < N; u++) T.push(poseAt(u + 0.5));
  const runs = loop ? 5 : 1; let was = loop ? T[N - 1] : T[0], first = true, v1 = from;
  for (let r = 0; r < runs; r++) for (let u = 0; u < N; u++) {
    const now = T[u], vb = now.b[0] - was.b[0], v = goes(u) + vb; v1 += (v - v1) * 0.5; const A = hang(now, was, v1);
    for (const [k, [aim, kick = 0]] of Object.entries(A)) { const s = (S[k] ??= { x: start?.[k] ?? aim, v: 0 }), [k1, c] = K[k] || [0.08, 0.3]; s.v += (aim - s.x) * k1 - s.v * c + kick; s.x += s.v; }
    if (r === runs - 1) for (let j = 0; j < n; j++) if (Math.floor(at[j]) === u) out[j] = put(keys[j][1], Object.fromEntries(Object.entries(S).map(([k, s]) => [k, s.x])));
    was = now; first = false;
  }
  return out;
}
export const clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));

// What the two officers of the Barbican share beyond the garrison's own hand (soldiery/_soldier.mjs, _clips.mjs): steps given from
// where he is, not from where the clip began; light laid on the picture; and a man down on his knees and on his face.
// feet from where he stands in that key: the clips' cook wants them from where the clip began
export const rel = (K) => { let w = 0; return K.map(([d, p, x = {}]) => { w += x.go || 0; return [d, w ? { ...p, fn: [p.fn[0] + w, p.fn[1], p.fn[2]], ff: [p.ff[0] + w, p.ff[1], p.ff[2]] } : p, x]; }); };
// the figure is grown by k, and the ground he covers with it; tall: how high he can be struck
export const grown = (M0, k, RIG, tall, tidy) => {
  let done = null; const cooked = () => (done ??= tidy ? tidy(M0.cooked()) : M0.cooked()), M = { ...M0, cooked, clipOf: (n) => { cooked(); return M0.clipOf(n); }, bakeKind: () => { cooked(); return M0.bakeKind(); } };
  const go = (n, c) => { if (c.adv) c.adv = c.adv.map((v) => +(v * k).toFixed(2)); M.cooked()[n].frames.forEach((q, i) => { const g = RIG.sk.solve(q.p), A = g.at(0, 0, 0), B = g.at(15, 0, 0), x = Math.round(Math.min(A[0], B[0]) - 9), h = Math.round(Math.min(tall, -B[1] + 17)); c.body[i] = [x, -h, Math.round(Math.max(A[0], B[0]) + 9) - x, q.p.air ? Math.min(h, 60) : h]; }); return c; };
  return { ...M, clipOf: (n) => go(n, M.clipOf(n)), bakeKind: () => { const r = M.bakeKind(); Object.entries(r.clips).forEach(([n, c]) => go(n, c)); return r; } }; };
// a cloth that hangs from a level bar: every row of it goes across as one, never past `most` degrees from plumb, never above its bar
export const plumb = (made, id, most = 40) => { for (const a of Object.values(made)) for (const q of a.frames) { const N = q.p.cloth && q.p.cloth[id]; if (!N) continue; const n = N[0].length, L = N.map((c) => c.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - c[i][0], p[1] - c[i][1], p[2] - c[i][2]), 0) / (n - 1)), out = N.map((c) => [c[0]]); let was = null;
  for (let i = 0; i + 1 < n; i++) { let dx = 0, dy = 0; for (const c of N) { dx += c[i + 1][0] - c[i][0]; dy += c[i + 1][1] - c[i][1]; } let t = Math.atan2(dx, Math.max(0, dy)) * 180 / Math.PI; t = Math.max(-most, Math.min(most, t)); if (was !== null) t = Math.max(was - 12, Math.min(was + 12, t)); was = t; const S = Math.sin(t * Math.PI / 180), C = Math.cos(t * Math.PI / 180); out.forEach((c, j) => { const p = c[i]; c.push([p[0] + S * L[j], p[1] + C * L[j], c[0][2]]); }); }
  q.p = { ...q.p, cloth: { ...q.p.cloth, [id]: out } }; } return made; };
// a line of light on the air along Q, w0 px broad at its tail and w1 at its head; tones head to tail; over: in front of whatever is there
export const swish = (Q, w0, w1, T, over) => (F, c) => { for (const v of T) c.keep.add(v); const n = Q.length - 1; Q.forEach(([x, y], i) => { const t = i / n, w = Math.round(w0 + (w1 - w0) * t), v = T[Math.min(T.length - 1, Math.floor((1 - t) * T.length))]; for (let q = 0; q < w; q++) lit(F, x, y - q, v, over && over(F, c, x, y - q)); }); };
export const bez = (a, b, c, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], -(u * u * a[1] + 2 * u * t * b[1] + t * t * c[1])]; });
export const KNEEL = { n: [[4, 4.4, 8], [-13, 3.6, 9], 150], f: [[1, 4.4, -6], [-16, 3.6, -7], 154] };
export const PRONE = { curl: 4, yaw: 78, hyaw: 40, hn: [-14, 3, 17], hf: [25, 3, -4], fn: [-42, 1, 76], ff: [-44, 1, 76], ha: 0, eye: 4, legs: { n: [[-29, 4.6, 6], [-45, 3.4, 8], 164], f: [[-31, 4.4, -7], [-47, 3.2, -8], 168] } };
export const SUPINE = { n: [[1, 5.4, 8], [17, 3.6, 8], -76], f: [[0, 5, -5], [15, 3.6, -7], -64] };
// a px of light, on the empty air or (over) on whatever is there
export const lit = (F, x, y, v, over) => { const X = Math.round(x) + F.ox, Y = Math.round(y) + F.oy; if (X < 0 || Y < 0 || X >= F.w || Y >= F.h) return; const i = Y * F.w + X; if (over || !F.img.d[i]) F.img.d[i] = v; };

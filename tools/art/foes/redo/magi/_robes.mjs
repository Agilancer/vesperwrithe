// What the Necromancer (_necromancer.mjs) and the Ember Cultist (../casters/_cultist.mjs) share: a man in a robe to his ankles
// and a long cape, on the robbers' body (../rogues/_men.mjs). The rig is the Blood Acolyte's (_acolyte.mjs) with a longer skirt.
//   rigOf(B, D)(p, P)   the joints of a pose. B: { TH, SH, UA, FA } his bones; D: { sn, sf, nk, sl, hem } near and far shoulder and
//                       the neck in the trunk's space, how long his skirts are, how high their hem hangs
//   -> m the trunk's space, sk the skirts' (x forward, y up from the hips, plumb), cp the cape's (x forward, y DOWN its length)
//   sprung(rig, IDLE, S)(keys, loop, o)   the keys with the cape, the skirts and what hangs from the neck or belt on springs
//   sleeve(L, a, M, i, o)   a wide sleeve: the arm in it, its mouth hanging from the wrist, slid down a raised arm
import { shape, tube, bodyOf, legOf, armTo, add, sub, clamp, lerp } from '../rogues/_men.mjs';
import { whip } from '../servants/_springs.mjs';
export const rigOf = (B, D) => (p, P = (q) => q) => {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), H = hip, tw = p.tw || 0, SN = m(D.sn[0] + tw, D.sn[1]), SF = m(D.sf[0] - tw * 0.8, D.sf[1]), sa0 = p.sa || 0, r = (sa0 * Math.PI) / 180, ca = Math.cos(r), sa = Math.sin(r), fy = H[1] + p.hip[1];
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(D.nk[0] + tw * 0.3 + (p.hx || 0), D.nk[1] + (p.hy || 0)), top = m(0, 12.6);
  const lN = legOf(P, hip, 0.8, p.fn, B), lF = legOf(P, hip, -0.8, p.ff, B), SL = D.sl;
  // the skirts hang plumb from the belt (sa turns them with him when he is down), pushed out before by a knee, behind by a heel
  const kf = sa0 ? 0 : Math.max(0, Math.max(lN.kn[0], lF.kn[0]) + 3.6 - H[0] - 9), ft = sa0 ? 0 : Math.max(0, Math.max(lN.an[0], lF.an[0]) + 2 - H[0] - 9.6), kb = sa0 ? 0 : 1.25 * Math.max(0, H[0] - Math.min(lN.an[0], lF.an[0]) - 5), sw = Math.tan((clamp(p.sw || 0, -28, 28) * Math.PI) / 180), len0 = sa0 ? 1 : clamp((p.hip[1] - D.hem) / SL, 0.35, 1);
  const sk = (x, y) => { const d = clamp(-y / SL); let X = x + (x > 3 ? (d < 0.55 ? kf * Math.pow(d / 0.55, 0.6) : lerp(kf, Math.max(ft, kf * 0.6), (d - 0.55) / 0.45)) : x < -2 ? -kb * d : 0) + sw * Math.max(0, -y); const Y = y < 0 ? y * len0 : y; if (!sa0) return [H[0] + X, H[1] - Y]; X *= 1 - 0.3 * d; return [H[0] + X * ca + Y * sa, Math.min(H[1] + X * sa - Y * ca, fy - 1)]; };
  // the cape: four lengths, each swung by its spring; what lies on his back lies on his back, what meets the floor lies along it
  const tilt = m.tilt, bow = sa0 ? 1 : clamp((Math.abs(tilt) - 12) / 16), RD = Math.PI / 180, A = p.cape.map((a) => clamp(a, -300, 10));
  const cp = (x, y) => { if (y <= 0) return m(x, 12.6 - y); const f = lerp(clamp((4 - x) / 12, 0.12, 1), 1, bow); let q = [top[0], top[1]], a = 0;
    for (let s = 0; s < y; s++) { const d = Math.min(1, y - s); a = A[Math.min(3, Math.floor(s / 9))] * f; if (s < 13 && tilt > 6) a = Math.min(a, -tilt + 3); if (q[1] >= fy - 2.4 && Math.abs(a) < 88) a = -90; q = [q[0] + Math.sin(a * RD) * d, q[1] + Math.cos(a * RD) * d]; }
    const k = Math.max(bow, 1 - y / 5), t = (y < 5 ? -tilt * (1 - y / 5) + a * (y / 5) : a) * RD; let n = [Math.cos(t * k), -Math.sin(t * k)]; if (q[1] >= fy - 6 && a < -50) n = [n[0], n[1] * 0.3]; return [q[0] + x * n[0], Math.min(q[1] + x * n[1], fy - 1)]; };
  return { m, hip, SN, SF, aN, aF, nk, lN, lF, sk, cp, top };
};
export const same = (x, y) => [x, y];
// o: { trim: [ramp, tone] the edge of its mouth, skin: ramp of the bared arm, in: tone of the dark inside, w: how wide it hangs }
export function sleeve(L, a, M, i, o = {}) {
  const w = o.w ?? 1, d = sub(a.wr, a.el), l = Math.hypot(...d) || 1, u = [d[0] / l, d[1] / l], n = [u[1], -u[0]], fl = Math.abs(u[0]), up = clamp((-u[1] - 0.45) / 0.4), end = add(a.el, u, l * (1 - (o.bare ?? 0.52) * up) - 0.6), k = 1 - up * 0.45;
  if (up > 0) tube(L, a.el, a.wr, [[0, 2.5, 2.4], [0.5, 2.4, 2.2], [1, 1.7, 1.6]], o.skin, 3, { cap1: 0.4 });
  const e0 = add(a.el, u, Math.min(2, l * 0.2)), s = n[1] < 0 ? 1 : -1;   // s: which side of the arm is its upper one
  const hi = add(end, n, s * (2.8 + (1 - fl) * 0.7 * w)), lo = add(add(add(end, n, -s * (2.9 + (1 - fl) * 0.9 * w)), [0, 1], 5.2 * fl * w * k), u, -1.4 * fl);
  shape(L, same, [[...add(e0, n, s * 2.9), 1], [...hi, 1], [...lo, 1], [...add(add(e0, n, -s * 2.8), [0, 1], fl), 1]], M, i, { planes: [[i - 1, [add(e0, n, -s * 0.4), add(end, n, -s * 0.6), lo, add(add(e0, n, -s * 3.4), [0, 2], fl)]], [i + 1, [add(e0, n, s * 3.4), hi, add(end, n, s * 1.2), add(e0, n, s * 1.6)]]], sharp: 1, top: 1, under: -1, back: 0 });
  tube(L, a.sh, a.el, [[0, 4 * w, 3.9 * w], [0.6, 3.7, 3.6], [1, 3.3, 3.2]], M, i, { cap0: 2.2, cap1: 2.9, map: ['.....', '.....', '..-..', '.-...', '.....'] });
  const I = (p, q, c) => { const N = Math.ceil(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])) * 2); for (let j = 0; j <= N; j++) L.px(Math.floor(lerp(p[0], q[0], j / N)), Math.floor(lerp(p[1], q[1], j / N)), c); };
  I(add(add(hi, u, -1), n, -s * 0.8), add(add(lo, u, -0.9), n, s * 0.7), M[o.in ?? 0]); if (o.trim) I(hi, lo, o.trim[0][o.trim[1]]);
}
// S: { cape: the angles its four lengths rest at, g: how hard it hangs }; o.ca: what his going puts on the cape
export const sprung = (rig, IDLE, S) => (cl, loop, o = {}) => {
  const gs = cl.map(({ p }) => rig({ ...IDLE, ...p })), dur = cl.map((c) => c.dur), rt = (n, a) => gs.map((g, j) => ({ p: g[n], a: a(cl[j].p) })), wave = (k, w, u) => (j, i) => k * Math.sin(j * w + i * u);
  const a = whip(rt('top', (p) => (p.ca || 0) + (o.ca || 0)), dur, { rest: S.cape, k: 0.13, g: S.g ?? 0.06, c: 0.2, l: 11, loop, wind: loop ? wave(0.006, (2 * Math.PI) / cl.length, -0.8) : null });
  const b = whip(rt('hip', (p) => p.sx || 0), dur, { rest: [0, 0], k: 0.16, g: 0.2, c: 0.24, l: 9, loop }), h = whip(rt('nk', () => 0), dur, { rest: [0, 0], k: 0.16, g: 0.22, c: 0.22, l: 8, loop });
  const q = capes(rig, IDLE, S, cl, a, loop);
  return cl.map((k, j) => ({ ...k, p: { cape: q[j], sw: b[j][1] * 0.7, cs: b[j], bd: h[j], ...k.p } }));
};
// How a cape may move: its first third hangs from the shoulder, only what is under it swings; its hem stays within 14 px of the
// floor, shows behind his robe (S.show), goes no more than 7.5 px a key, and comes back to where idle holds it on a clip's last key
function capes(rig, IDLE, S, cl, a, loop) {
  const N = cl.length, full = cl.map(({ p }) => ({ ...IDLE, ...p })), own = full.map((p, j) => cl[j].p.cape || ((p.sa || 0) < -20 ? a[j] : null)), lim = (v, m) => clamp(v, -m, m), at = (p, A) => rig({ ...p, cape: A }).cp(-7, 34);
  const low = (p, A) => { for (let n = 0; n < 20 && at(p, A)[1] < -11.6; n++) A = A.map((v, i) => v * (i ? 0.9 : 0.96)); return A; }, add2 = (A, s) => A.map((v, i) => clamp(v + s * [0, 0.45, 1, 1][i], -86, 10));
  const L = a.map((r, j) => own[j] || low(full[j], r.map((v, i) => S.cape[i] + lim((v - S.cape[i]) * [0.3, 0.7, 1, 1][i], [5, 14, 24, 28][i])))), home = at({ ...IDLE }, S.cape)[0], lie = (j) => (full[j].sa || 0) < -20;
  const x = L.map((A, j) => { const h = at(full[j], A)[0]; return own[j] ? h : Math.min(h, rig({ ...full[j], cape: A }).sk(-6, -28)[0] - (S.show ?? 4)); }), near = (j, k) => { if (!own[j] && !lie(k)) x[j] = clamp(x[j], x[k] - 7.5, x[k] + 7.5); };
  if (!loop) { if (!own[N - 1]) x[N - 1] = clamp(x[N - 1], home - 1, home + 1); if (!own[0]) x[0] = clamp(x[0], home - 7, home + 7); for (let j = N - 2; j >= 0; j--) near(j, j + 1); for (let j = 1; j < N; j++) near(j, j - 1); }
  return L.map((A, j) => { if (own[j] || loop) return A; let lo = -70, hi = 70; for (let n = 0; n < 12; n++) { const m = (lo + hi) / 2; if (at(full[j], add2(A, m))[0] < x[j]) lo = m; else hi = m; } return low(full[j], add2(A, (lo + hi) / 2)); });
}

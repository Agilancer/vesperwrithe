// The Creeping Rug, remade: a runner of the lord's own weaving, blood red with a gold border, a tassel at every corner; and at its better end, where a rug has a medallion,
// two lozenges and a row of fringe that nobody takes for eyes and teeth until it stands up.
import { INK, stage, clay, egg, ball, bar, rope, join, STUFF, PAL, bakeTable, casts, S, TAU, lerp, clamp, turn3 } from '../small/_small.mjs';
const { ENV: G } = PAL, C = G.carpet, AU = G.gold, RM = [C, AU];
export const K = { w: 16, h: 10, back: -90, canvas: { w: 230, h: 130, ox: 100 } };
const N = 22, SEG = 2.2, WD = 7.4, TH = 1.05, D = Math.PI / 180;                 // links in it, how long each, half its breadth, half its thickness
// a run of bends: [[how many links, from angle, to angle] ...], angles up from the floor; from its tail at [x, up]
const lay = (x, u, runs) => { const P = [[x, u]]; for (const [n, a0, a1] of runs) for (let i = 0; i < n; i++) { const a = lerp(a0, a1 ?? a0, n > 1 ? i / (n - 1) : 0) * D, q = P[P.length - 1]; P.push([q[0] + Math.cos(a) * SEG, q[1] + S(a) * SEG]); } return P; };
const wave = (x, u, amp, ph, k = 1) => { const P = []; for (let i = 0; i <= N; i++) { const s = i / N; P.push([x + i * SEG * 0.94, u + Math.max(0, S(ph - s * TAU * k)) ** 1.5 * amp * S(clamp(s * 1.1 + 0.05) * Math.PI) ** 0.5]); } return P; };
const coil = (x, u, n, r0, a0) => { const P = [[x, u]]; let a = a0; const T = []; for (let i = 0; i < n; i++) { const r = r0 - i * 0.34; T.push([a, r]); a += (SEG / Math.max(1.6, r)) / D; } const c = [x, u]; return T.map(([q, r]) => [c[0] + Math.cos(q * D) * r, c[1] + S(q * D) * r]).concat(P.slice(1)); };
// which thread goes where: u 0 at its tail .. 1 at its head, v -1 far .. 1 near
const weave = (u, v, low) => { const x = u * N * SEG, z = v * WD, e = Math.min(x, N * SEG - x, WD - Math.abs(z)); if (e < 1.15) return AU[3]; if (e < 2.1) return C[0];
  const hd = N * SEG - x, q = Math.abs(hd - 8.6) / 6.4 + Math.abs(z) / 6.2; if (hd < 16) return low ? C[2] : q < 0.92 ? C[0] : q < 1.16 ? AU[3] : C[2];   // the dark plate its eyes are in
  for (const m of [6.6, 17, 27.4]) { const k = Math.abs(x - m) / 4.7 + Math.abs(z) / 5; if (k < (low ? 0.42 : 0.34)) return AU[3]; if (k < 0.72 && !low) return C[1]; if (k < 1.02) return C[4]; } return C[2]; };   // three lozenges down it
// ... and those: two lozenges of gold thread, a dark stitch in each, always the same
const WD9 = AU[0];
const EYE = [[1, -1], [2, -1], [0, 0], [1, 0], [3, 0], [1, 1], [2, 1]];
// p: P its line; yaw, how far its back is turned to us; k how far its near edge is drawn below the far one; lies; dust [[x, up, r] ...]; loose [[x, up, ang] ...] threads; sm: where its head has been
export const paint = (st, f, p) => {
  const c = clay(st), P = p.P, yaw = -(p.yaw ?? 16), k0 = p.k ?? 0.4, SH = WD * k0;
  // its own space: along x, up -y, across z, its near edge drawn lower than the far one (k), and the whole turned to us by yaw
  const m0 = P[0][0], place = [m0, 0, 0], X = P.map(([x, u]) => [x - m0, -u]), mid = [(Math.min(...X.map((q) => q[0])) + Math.max(...X.map((q) => q[0]))) / 2, (Math.min(...X.map((q) => q[1])) + Math.max(...X.map((q) => q[1]))) / 2], R = Math.max(...X.map((q) => Math.hypot(q[0] - mid[0], q[1] - mid[1]))) + 3;
  const near = (x, y) => { let b = 1e9, at = 0, sd = 1; for (let i = 0; i < X.length - 1; i++) { const [ax, ay] = X[i], dx = X[i + 1][0] - ax, dy = X[i + 1][1] - ay, L = dx * dx + dy * dy || 1, t = clamp(((x - ax) * dx + (y - ay) * dy) / L), ex = x - ax - dx * t, ey = y - ay - dy * t, d = ex * ex + ey * ey; if (d < b) { b = d; at = (i + t) / (X.length - 1); sd = dx * ey - dy * ex < 0 ? 1 : -1; } } return [Math.sqrt(b), at, sd]; };
  const turn = [yaw, 0, 0];
  const cloth = c.body({ f: (x, y, z) => { const q = Math.abs(z) - WD; if (q > 4) return q; const [d] = near(x, y - z * k0 + SH), a = (d - TH) * 0.94; return q > 0 && a > 0 ? Math.hypot(q, a) : Math.max(q, a); }, at: place, turn, mid: [mid[0], mid[1] - SH, 0], r: Math.hypot(R, WD) + SH + 1, R: C, d: 0, lo: 0, th: STUFF.matte, id: 10, ramps: RM, ao: 0.6, tone: ({ x, y, z, v }) => {
    const [d9, u, sd] = near(x, y - z * k0 + SH); if (z > WD - 0.12) return { c: k0 >= 0.3 && sd < 0 ? AU[1] : d9 < 0.62 ? AU[v > 0.5 ? 4 : 3] : WD9 }; const k0w = weave(u, clamp(z / WD, -1, 1), k0 >= 0.3), top = sd > 0, k = k0w, rr = AU.includes(k) ? AU : C, i = rr.indexOf(k), sh = v > 0.74 ? 1 : v > 0.42 ? 0 : v > 0.2 ? -1 : -2; if (!top) return { c: AU.includes(k) ? AU[clamp(1 + (sh > 0 ? 1 : 0), 0, 5)] : C[clamp(1 + sh, 0, 3)] }; return { c: rr[clamp(i + sh, 0, rr.length - 1)] }; } });
  if (!p.noeye) { const n = X.length - 1, t = n - 8.6 / SEG, i = Math.floor(t), a = X[i], b = X[i + 1], q = [lerp(a[0], b[0], t - i), lerp(a[1], b[1], t - i)], lying = k0 >= 0.3, nx = b[1] - a[1], ny = a[0] - b[0], l = Math.hypot(nx, ny) || 1; for (const s of [-1, 1]) c.dot(cloth, [q[0] + (nx / l) * TH, q[1] + (ny / l) * TH + s * (lying ? 4.4 : 3.5) * k0 - SH, s * (lying ? 4.4 : 3.5)], lying ? [[-2, 0, AU[5]], [-1, 0, AU[5]], [0, 0, INK], [1, 0, AU[5]], [2, 0, AU[5]], [-1, -s, AU[5]], [0, -s, AU[5]], [1, -s, AU[5]]] : [...EYE.map(([x, y]) => [x - 2, y, AU[5]]), [0, 0, INK]], 2.6); }
  // tassels: a row at each end
  const turnM = turn3(turn), go3 = (q) => [m0 + turnM[0][0] * q[0] + turnM[0][1] * q[1] + turnM[0][2] * q[2], turnM[1][0] * q[0] + turnM[1][1] * q[1] + turnM[1][2] * q[2], turnM[2][0] * q[0] + turnM[2][1] * q[1] + turnM[2][2] * q[2]];
  for (const end of [0, 1]) { const n = X.length - 1, a = end ? X[n] : X[0], b = end ? X[n - 1] : X[1], l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, d = [(a[0] - b[0]) / l, (a[1] - b[1]) / l], len = end ? (p.fr ?? 3.2) : 2.6;
    c.body({ f: join(0, ...[-6.4, -3.2, 0, 3.2, 6.4].map((z, i) => { const s = go3([a[0], a[1] + z * k0 - SH, z]), e = go3([a[0] + d[0] * len, a[1] + d[1] * len + (p.air ? 0 : 0.6) + z * k0 - SH, z + (i - 2) * 0.12]); if (!p.air) e[1] = Math.min(e[1], -0.7); return bar(s, e, 0.95, 0.6); })), at: [0, 0, 0], mid: go3([a[0], a[1] - SH, 0]), r: 13, R: AU, d: 1, lo: 2, th: STUFF.matte, id: 11 + end, ramps: RM }); }
  for (const [i, [x, u, r]] of (p.dust || []).entries()) c.body({ f: join(1, ball([0, 0, 0], r), ball([r * 0.9, r * 0.3, 0], r * 0.7), ball([-r * 0.9, r * 0.4, 0], r * 0.6)), at: [x, -u, 12], mid: [0, 0, 0], r: r * 2.4, R: PAL.FOES_DEAD.parch, d: -2, lo: 1, hi: 3, id: 40 + i, ghost: 0, th: STUFF.matte });
  for (const [i, [x, u, a]] of (p.loose || []).entries()) c.body({ f: rope([[0, 0, 0], [Math.cos(a * D) * 3, -S(a * D) * 3, 0], [Math.cos(a * D) * 5, -S(a * D) * 3 + 1.6, 0]], [0.8, 0.7, 0.5]), at: [x, -Math.max(0.7, u), 11], mid: [2, 0, 0], r: 7, R: i & 1 ? AU : C, d: 1, lo: 2, id: 50 + i, th: STUFF.matte });
  const { box: q } = c.bake();
  // where its head has been: one sheet of red, as thick as the head at the fringe. [cx, up, how many degrees back]
  const after = p.sm ? (L) => { const [x0, u0, back] = p.sm, E = P[P.length - 1], R9 = Math.hypot(E[0] - x0, E[1] - u0), a1 = Math.atan2(u0 - E[1], E[0] - x0) / D, W9 = Math.ceil(R9 + 8), ox = st.frame.ox + x0, oy = st.frame.oy - u0; for (let y = Math.floor(oy - W9); y <= oy + 2; y++) for (let x = Math.floor(ox - W9); x <= ox + W9; x++) { const u = x + 0.5 - ox, v = y + 0.5 - oy; let an = Math.atan2(v, u) / D; if (an > a1 + 180) an -= 360; const t = 1 - (a1 - an) / back; if (t < 0 || t > 1) continue; const hw = 0.5 + 4 * t ** 0.8, o = Math.hypot(u, v) - R9; if (Math.abs(o) > hw || L.a(x, y)) continue; L.px(x, y, o > hw - 1.5 ? AU[4] : o > -hw * 0.2 ? C[5] ?? C[4] : C[3]); } } : undefined;
  return { after, lies: p.lies, body: p.body || [q[0], Math.max(-44, q[1]), q[2], Math.max(10, Math.min(44, q[3]))], keep: (v) => v === AU[4] || v === AU[5] };
};
const flat = (x = -20, u = 1.6) => lay(x, u, [[N, 0]]), cy4 = (i, n) => (i / n) * TAU;
// up on its tail like a hood: b links lie, then it climbs; bow: how it bends at the top
const rear = (x, b, a, top, n = 5) => lay(x, 1.6, [[b, 0], [n, 6, a], [N - b - n, a, top]]);
const roll = (x, a0, n = N, r = 7.4) => coil(x, 8.6, n, r, a0);
const TABLE = {
  idle: { loop: true, keys: [[46, { P: flat() }], [7, { P: lay(-20, 1.6, [[16, 0], [3, 0, 24], [3, 24, 30]]) }], [9, { P: lay(-20, 1.6, [[14, 0], [4, 4, 40], [4, 34, 16]]) }], [7, { P: lay(-20, 1.6, [[16, 0], [3, 0, 24], [3, 24, 30]]) }]] },
  walk: { loop: true, speed: 0.4, sfx: { 0: 'step' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, { P: wave(-20 + S(cy4(i, 8)) * 0.8, 1.6, 7.4, cy4(i, 8) + 1) }]) },
  jump: { keys: [[5, { P: lay(-14, 1.6, [[6, 0], [6, 10, 60], [5, 50, -50], [5, -40, 0]]) }], [7, { air: 1, P: lay(-18, 4, [[11, 26, 4], [11, 0, -30]]) }], [7, { air: 1, P: lay(-19, 8, [[8, -30, 0], [14, 4, 30]]) }]] },
  land: { sfx: { 0: 'step' }, keys: [[4, { P: wave(-20, 1.6, 4, 2.4, 1.5) }], [5, { P: flat() }]] },
  // up goes its better end like a hood, fringe out; and over him, and shut
  wrap: { tell: [1, 'glint', 0, [4, -40, 12, 10]], sfx: { 0: 'creak', 1: 'groan', 4: 'swing', 5: 'clang' }, go: { 4: 2 }, hit: { 4: [0, -32, 32, 28], 5: [4, -21, 34, 21] }, keys: [[6, { P: rear(-18, 9, 74, 60), yaw: 34 }], ...[0, 1, 2].map((i) => [i ? 8 : 6, { P: rear(-19 - (i > 1 ? 1 : 0), 6, 104, [22, 12, 6][i]), yaw: 56, k: 0.23, fr: 4.6 }]), [4, { P: lay(-10, 1.6, [[3, 0], [8, 48, 72], [11, 44, -38]]), yaw: 40, k: 0.25, fr: 5, sm: [-4, 4, 78] }], [5, { P: lay(-6, 1.6, [[4, 0], [5, 14, 58], [13, 34, -62]]), yaw: 34, k: 0.30, fr: 4.6, sm: [0, 2, 52] }], [9, { P: lay(-14, 1.6, [[7, 0], [5, 10, 44], [10, 20, -130]]), yaw: 30, k: 0.33 }], [7, { P: lay(-18, 1.6, [[12, 0], [5, 8, 24], [5, 10, -18]]) }]] },
  // flat as water, and away under his very feet
  slip: { loop: true, keys: [0, 1].map((i) => [4, { P: wave(-20, 1.6, 2.6, i * Math.PI + 1, 2), k: 0.30 }]) },
  // new: it rolls itself up from the tail, tight, rocks back on itself, and comes along the floor like a barrel
  furl: { tell: [2, 'heavy', 0, [0, -22, 12, 12]], sfx: { 0: 'creak', 2: 'groan' }, keys: [[6, { P: lay(-16, 1.6, [[14, 0], [8, 10, 150]]) }], [7, { P: [...lay(-14, 1.6, [[8, 0]]), ...roll(6, -90, 14, 5.8)].slice(0, 23) }], ...[0, 1, 2].map((i) => [8, { P: roll([-1, -3, -3.6][i], [-100, -128, -136][i]).reverse(), yaw: 24, k: 0.20 }])] },
  bowl: { loop: true, hit: { 0: [-10, -18, 21, 18], 1: [-10, -18, 21, 18], 2: [-10, -18, 21, 18], 3: [-10, -18, 21, 18] }, keys: [0, 1, 2, 3].map((i) => [4, { air: 1, P: roll(0, -90 - i * 90).reverse(), yaw: 24, k: 0.20 }]) },
  // it has run out of itself, and does not know which way up it is
  spent: { sfx: { 0: 'thud' }, keys: [[5, { P: lay(-22, 1.6, [[9, 0], [6, 10, 170], [7, 190, 330]]) }], ...[0, 1, 2, 3].map((i) => [10, { P: lay(-22, 1.6, [[10, 0], [4, 10, 60], [4, 40, -50], [4, -20 + (i & 1) * 24, 20 + (i & 1) * 20]]) }]), [6, { P: lay(-20, 1.6, [[14, 0], [4, 0, 20], [4, 12, -12]]) }]] },
  // hung up on nothing, like a rug on a line; a blade only beats the dust out of it
  guard: { sfx: { 0: 'creak' }, keys: [[4, { P: rear(-8, 4, 88, 96, 4), yaw: 40, k: 0.17 }], [15, { P: lay(-2, 1.6, [[2, 0], [2, 40, 84], [16, 88, 92], [2, 120, 200]]), yaw: 58, k: 0.10 }], [15, { P: lay(-2, 1.6, [[2, 0], [2, 40, 84], [16, 92, 87], [2, 120, 200]]), yaw: 58, k: 0.10 }], [4, { P: rear(-10, 5, 80, 70, 5), yaw: 40, k: 0.20 }]] },
  jolt: { sfx: { 0: 'thud' }, keys: [[4, { P: lay(-1, 1.6, [[2, 0], [2, 60, 110], [8, 128, 96], [8, 80, 60], [2, 100, 190]]), yaw: 56, k: 0.10, dust: [[-15, 24, 3.4], [-18, 13, 2.4]] }], [5, { P: lay(-2, 1.6, [[2, 0], [2, 40, 84], [9, 100, 92], [7, 84, 86], [2, 120, 200]]), yaw: 58, k: 0.10, dust: [[-20, 29, 2.6]] }], [3, { P: rear(-10, 5, 80, 70, 5), yaw: 40, k: 0.20 }]] },
  hurt: { sfx: { 0: 'step' }, keys: [[4, { P: lay(-20, 1.6, [[6, 0], [5, 20, 110], [5, 90, 20], [6, 30, 80]]), loose: [[10, 26, 40], [14, 18, -20]] }], [7, { P: lay(-20, 1.6, [[12, 0], [5, 10, 40], [5, 30, -30]]) }]] },
  // it stands up the whole height of itself, and there is nothing holding it: down in folds
  death: { sfx: { 0: 'groan', 3: 'thud' }, keys: [[6, { P: lay(-6, 1.6, [[3, 0], [3, 30, 90], [8, 96, 70], [8, 80, 130]]), yaw: 48, k: 0.13, loose: [[12, 34, 30], [-14, 26, 150]] }], [6, { P: lay(-10, 1.6, [[4, 0], [4, 20, 110], [7, 70, -40], [7, -60, 60]]), yaw: 40, k: 0.23, loose: [[16, 24, -20], [-16, 14, 170]] }], [6, { P: lay(-14, 1.6, [[6, 0], [4, 20, 150], [5, 160, 20], [7, 0, -40]]), yaw: 40, k: 0.33, loose: [[18, 10, -30], [-18, 5, 170]] }], [7, { lies: 1, P: lay(-13, 1.6, [[8, 0], [3, 10, 172], [5, 180, 178], [3, 150, 10], [3, 0, -14]]), yaw: 30, k: 0.37, loose: [[20, 0, 10], [-20, 0, 170]] }], [40, { lies: 1, P: lay(-14, 1.6, [[9, 0], [2, 40, 150], [6, 180, 180], [2, 140, 40], [3, 0, -8]]), yaw: 30, k: 0.40, loose: [[21, 0, 10], [-21, 0, 170], [27, 0, 20]] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [INK, egg, stage];

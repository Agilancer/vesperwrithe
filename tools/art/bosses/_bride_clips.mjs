// The Siege Bride's movements, keyed on the figure of _bride.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between two keys are made here, and the names go into the atlas (`key`), so that the
// fight counts from names and never from numbers. Then the clip is gone through tick by tick (hang, below): her gown is a bell hung from her waist, and goes on when she stops; her veil is a chain
// from her crown, over her back and the back of the gown, and along the floor. There is no wind: standing still they hang.
// She has a good opinion of herself and a very heavy tread. She does everything with her whole back, as somebody does who has dragged a siege across a country in a dress.
import { BASE, solve, gownAt, tipOf } from './_bride.mjs';
import { V, rad } from './_solid.mjs';
const { sin, cos, max, min, abs, PI, round, hypot } = Math, EASE = { '': (t) => t, in: (t) => t * t, in3: (t) => t ** 3, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(face|eye|bq|hp|two|lit|rg|soot|smear|go)$/;
const mv = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => mv(v, y[i], t)) : x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) ? mix(x, y, t) : t < 0.5 ? x : y ?? null);
const mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = STEPS.test(k) ? (t < 0.5 ? a[k] : b[k]) : mv(a[k], b[k], t); return o; };
const lerp1 = (a, b, t) => a + (b - a) * t;
function clip(L, o = {}) {
  const d = [], p = [], key = {}; let was = o.from || null;
  for (const [q, T, n = 1, ease = '', name] of L) { for (let i = 1; i <= n; i++) { p.push(was && i < n ? { ...mix(was, q, EASE[ease](i / n)), smear: null } : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  const R = hang(p, d, o); if (o.hop) { // she jumps on the spot: the foot of it stays where it lies, and what is over that goes up and down with her, a little late
    const A = hang([p[0]], [1])[0].vl, n = R.length, h = R.map((q) => q.vl[0]); R.forEach((q, i) => { const a = h[i], b = h[(i + n - 1) % n]; q.vl = A.map(([x, y, , lo], k) => { const w = max(0, 1 - k / 9), l = min(1, k / 5), dx = lerp1(a[0], b[0], l) - A[0][0], dy = lerp1(a[1], b[1], l) - A[0][1]; return [+(x + dx * w).toFixed(1), +max(2, y + dy * w).toFixed(1), 0, lo || 0]; }); }); }
  if (o.lay) { // let down behind her as she goes, and never dropped in a heap: from how it hung to how it is going to lie
    const A = hang([o.from], [1])[0].vl, Z = hang([o.lay], [40], { loop: 1 })[0].vl, all = d.reduce((a, b) => a + b, 0); let t = 0;
    R.forEach((q, i) => { const u = EASE.io(min(1, (t + d[i] / 2) / (all * 0.7))), h = q.vl[0]; t += d[i]; const S = A.map((a, k) => [a[0] + (Z[k][0] - a[0]) * u, a[1] + (Z[k][1] - a[1]) * u]), dx = h[0] - S[0][0], dy = h[1] - S[0][1]; q.vl = S.map(([x, y], k) => { const w = max(0, 1 - k / 5); return [+(x + dx * w).toFixed(1), +max(2, y + dy * w).toFixed(1), 0, u > 0.5 ? Z[k][3] : 0]; }); }); }
  return { d, p: R, key, loop: !!o.loop };
}

// ---------------------------------------------------------------- what hangs from her, worked out tick by tick
// o.go: how fast the ground goes by, for the whole clip or a list for each picture; o.start: the poses before it (so that a clip begins as the last one left it)
const N = 15, LEN = 13.4;
function hang(P, D, { loop, go = 0, still = 0 } = {}) {
  const T = []; P.forEach((p, i) => { for (let t = 0; t < D[i]; t++) { const q = P[i + 1] || (loop ? P[0] : p), u = t / D[i], h = (a, b) => a + (b - a) * u; T.push({ p, i, mid: t === D[i] >> 1, hip: [h(p.hip[0], q.hip[0]), h(p.hip[1], q.hip[1])], lean: h(p.lean, q.lean), bend: h(p.bend, q.bend), v: Array.isArray(go) ? go[i] || 0 : go }); } });
  let X = null, O = null, sx = 0, sv = 0, vz = 0, last = null, lv = 0, root = 0; const out = P.map(() => null), pre = loop ? T.length * 2 + 60 : 60;
  for (let n = -pre; n < T.length; n++) {
    const t = n < 0 ? (loop ? T[((n % T.length) + T.length) % T.length] : T[0]) : T[n], p = { ...t.p, hip: t.hip, lean: t.lean, bend: t.bend, yaw: 32, twist: 0 }; if (n >= 0 || loop) root += t.v;
    const S = solve({ ...p, sway: [sx, 0], tip: [0, 0] }), at = gownAt(S), hx = root + t.hip[0], hv = last === null ? 0 : hx - last, ha = hv - lv; last = hx; lv = hv;
    // the gown: a bell
    const f = -0.034 * sx - 0.075 * sv - ha * 1.05; sv += f; sx = max(-20, min(20, sx + sv)); void vz;
    // the veil: a chain
    const h0 = S.hd.at(-9, 13), h1 = S.hd.at(-15, 2), low = p.drop, back = S.ch.at(-17, 8), wst = S.pel.at(-17, 4), G = p.two && 0 ? null : [[64, 27], [50, 38], [34, 44], [12, 54], [4, 56]].map(([h, r]) => { const q = at(h, PI, r); return [q[0], -q[1] - low * (h > 56 ? 40 : h > 36 ? 17 : 0)]; }), wall = [[h1[0] + 2, -h1[1]], [back[0], -back[1]], [wst[0] + 1, max(-wst[1], G[0][1] + 6)], ...G].sort((a, b) => b[1] - a[1]);
    const lim = (h) => { if (h > wall[0][1]) return 1e9; for (let i = 0; i + 1 < wall.length; i++) if (h >= wall[i + 1][1]) { const [a, b] = [wall[i], wall[i + 1]]; return b[0] + (a[0] - b[0]) * (h - b[1]) / max(1, a[1] - b[1]); } return wall.at(-1)[0]; };
    if (!X) { X = []; let q = [root + h0[0], -h0[1]]; for (let i = 0; i < N; i++) { X.push([...q]); const hh = q[1] - LEN; q = hh > 4 ? [min(q[0] - 2, root + lim(hh) - 2), hh] : [q[0] - LEN, 2]; } O = X.map((q2) => [...q2]); }
    for (let i = 1; i < N; i++) { const [x, y] = X[i], fl = y < 4, vx = (x - O[i][0]) * (fl ? 0.55 : 0.93), vy = (y - O[i][1]) * 0.93; O[i] = [x, y]; X[i] = [x + max(-14, min(14, vx)), y + max(-12, min(12, vy)) - 0.42]; }
    for (let r = 0; r < 16; r++) { X[0] = [root + h0[0], -h0[1]]; X[1][0] += (root + h1[0] - 1 - X[1][0]) * 0.5; X[1][1] += (-h1[1] - X[1][1]) * 0.5;
      for (let i = 0; i + 1 < N; i++) { const a = X[i], b = X[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], d = hypot(ex, ey) || 0.01, e = (d - LEN) / d, wa = i ? 0.5 : 0; a[0] += ex * e * wa; a[1] += ey * e * wa; b[0] -= ex * e * (1 - wa); b[1] -= ey * e * (1 - wa); }
      if (t.hip[1] < 44 && !p.drop) for (let i = 4; i < N; i++) if (X[i][1] > 5 && X[i][0] < root + wst[0] - 22) { X[i][1] -= (X[i][1] - 5) * 0.03; X[i][0] -= 0.05 * i; }   // (a heap of it settles, and spreads)
      for (let i = 1; i < N; i++) { const L = root + lim(X[i][1]) - 1.5; if (X[i][0] > L) X[i][0] += (L - X[i][0]) * 0.7; if (X[i][1] < 2) X[i][1] = 2; } }
    if (n >= 0 && t.mid) { const lo = t.hip[1] < 46 && !p.drop ? 1 : 0; out[t.i] = { vl: X.map((q, i) => [q[0] - root, q[1], lo && q[1] < 24 && q[0] < root + wst[0] - 8 ? 1 : 0]), sx: still ? 0 : sx }; }
  }
  // seen from as far round as she has turned: what is behind her goes in behind her
  return P.map((p, i) => { const q = out[i], k = max(0, min(1, (p.yaw - 32) / 58)) * PI / 2, c = cos(k), s = sin(k), hx = p.hip[0]; return { ...p, vl: q.vl.map(([x, h, lo]) => [+(hx + (x - hx) * c).toFixed(1), +h.toFixed(1), +(-abs(x - hx) * s).toFixed(1), lo]), sway: [+(p.sway[0] + q.sx * c).toFixed(1), p.sway[1]], tip: [+(p.tip[0] - q.sx * 0.34).toFixed(1), p.tip[1]] }; });
}
// the way the point of a thing goes between two poses, for its smear
const path = (a, b, k, e = 'in', n = 9, from = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = from + (1 - from) * i / n, m = tipOf(mix(a, b, EASE[e](t)))[k]; return m ? [+m[0].toFixed(1), +(-m[1]).toFixed(1)] : null; }).filter(Boolean);
const swept = (a, b, k, w, o = {}) => ({ ...b, smear: [[path(a, b, k, o.e, 9, o.from || 0), w, o.T || null, o.over || 0]] });

const T = (o = {}) => ({ ...BASE, ...o });
// both hands on the bouquet: the near one at the ribbon, the far one at the foot of the stalks
const both = (hN, bd) => { const a = bd[0] * rad; return { bq: 1, hN, bd, hF: [hN[0] - cos(a) * 9, hN[1] - sin(a) * 9, hN[2] - 9], cN: 0.9, cF: 0.9 }; };
export const STRIDE = 44, RUN = 98;
const step = (u, S, up, st = 0.6) => { const t = ((u % 1) + 1) % 1; if (t < st) return [S * (0.5 - t / st), 0]; const k = (t - st) / (1 - st); return [S * (-0.5 + k * k * (3 - 2 * k)), up * sin(k * PI)]; };

// ---------------------------------------------------------------- what she does in both halves of it; t: what is different in the second
function shared(t) {
  const C = {}, E = t.two ? { ...t, lean: 5, bend: 7, hip: [0, 79], fN: [-8, 0, 12], fF: [28, 0, -10] } : t, Q = (o = {}) => T({ ...E, ...o }), H = E.hip ? E.hip[1] : 82;
  const I = Q();
  C.idle = clip([[Q(), 16], [Q({ breath: 1, hip: [0, H - 0.6], hd: 6 }), 14], [Q({ breath: 1.8, hip: [0.6, H - 0.2], hd: 10, eye: 'shut', bd: [80, 0], hN: [25, 90, 30], hF: [31, 85, -4] }), 16], [Q({ breath: 2, hip: [0.6, H], hd: 6, bd: [80, 0], hN: [25, 90, 30], hF: [31, 85, -4] }), 14], [Q({ breath: 1, hip: [0, H - 0.4], bd: [77, 0] }), 14]], { loop: 1 });
  C.walk = clip(Array.from({ length: 8 }, (_, i) => { const u = i / 8, a = step(u, STRIDE * 0.6, 9), b = step(u + 0.5, STRIDE * 0.6, 9), s = sin(u * 2 * PI), c = cos(u * 4 * PI + 0.5); return [Q({ hip: [2, H - 1 + 1.9 * c], lean: (E.lean ?? 1) + 3, fN: [4 + a[0], a[1], 12], fF: [16 + b[0], b[1], -10], kN: a[1] > 1 ? 14 : 0, kF: b[1] > 1 ? 14 : 0, yaw: 32 + 4 * s, twist: -6 * s, tip: [0, 5 * s], hr: 2 * s, hN: [27 + 2 * s, 87 + 1.5 * c, 30], hF: [33 + 2 * s, 82 + 1.5 * c, -4], bd: [74 + 4 * c, 0] }), 5]; }), { loop: 1, go: STRIDE / 40 });
  const F = { hN: [6, 90, 40], hF: [4, 82, 34], bd: [82, 10] };
  C.turn = clip([[Q({ yaw: 58, hip: [0, H - 2], ...F, hN: [18, 88, 38], fN: [2, 3, 14], fF: [16, 0, -10] }), 4], [Q({ yaw: 86, hip: [0, H - 3], ...F, fN: [-8, 0, 12], fF: [10, 4, 6], face: 'set' }), 4], [Q({ yaw: 86, hip: [0, H - 3], ...F, fN: [-8, 3, 12], fF: [10, 0, 6] }), 4, 1, '', 'half'], [Q({ yaw: 58, hip: [0, H - 1], ...F, hN: [18, 88, 38], fN: [-4, 0, 12], fF: [20, 5, -8] }), 4], [Q({ hip: [0, H - 1] }), 5]]);

  // ---- the bouquet: up over her head in both hands, and down
  const up = Q({ hip: [-6, H - 1], lean: -7, bend: -7, yaw: 40, hd: -6, ...both([-12, 154, 18], [128, 0]), eN: [-0.4, 0.5, 1], eF: [0.9, 0.2, -0.6], face: 'shout', fN: [-12, 0, 12], fF: [24, 6, -10], kF: -10 }), up2 = { ...up, hip: [-9, H - 3], lean: -11, ...both([-17, 150, 16], [146, 0]), fF: [26, 9, -10] };
  const dn = Q({ hip: [22, H - 20], lean: 24, bend: 18, yaw: 24, hd: 8, ...both([58, 47, 14], [-12, 0]), eN: [-0.4, 0.2, 1], eF: [0, -0.6, -0.8], face: 'shout', fN: [-16, 0, 12], fF: [52, 0, -10], kN: 16 }), dn2 = { ...dn, hip: [21, H - 18], ...both([57, 51, 14], [-6, 0]) };
  C.smashWind = clip([[Q({ hip: [-2, H - 5], lean: 6, ...both([22, 78, 26], [60, 0]), hd: 6 }), 6], [up, 16, 3, 'out', 'up']]); C.smashHold = clip([[up2, 8], [{ ...up2, hip: [-9, H - 2.4], ...both([-16, 152, 16], [143, 0]) }, 6]], { loop: 1 });
  C.smash = clip([[{ ...swept(up2, mix(up2, dn, 0.55), 'bqTip', 9, { e: 'in' }), face: 'shout' }, 3], [{ ...swept(up2, dn, 'bqTip', 12, { e: 'in', from: 0.3 }), face: 'shout' }, 4, 1, '', 'hit'], [dn2, 9], [dn, 9], [{ ...dn, face: 'set', hd: 4 }, 8, 1, '', 'stuck'], [Q({ hip: [8, H - 9], lean: 10, bend: 8, ...both([40, 74, 20], [24, 0]), fN: [-12, 0, 12], fF: [36, 0, -10] }), 8, 1, 'io'], [I, 9, 2, 'io']], { go: 0 });

  // ---- the toss. She has turned her back to him (what she faces is the wall): a wish first, with her eyes shut
  const wish = Q({ hip: [2, H - 9], lean: 12, bend: 12, hd: 14, eye: 'shut', face: 'kiss', ...both([28, 74, 22], [40, 0]) }), wish2 = { ...wish, hip: [2, H - 14], ...both([26, 62, 22], [22, 0]), face: 'glad' };
  const over = Q({ hip: [4, H + 2], lean: -9, bend: -12, hd: -14, eye: 'shut', face: 'glad', yaw: 40, bq: 0, hN: [-20, 154, 22], hF: [-8, 154, -10], eN: [-0.6, 0.5, 1], eF: [0.9, 0.1, -0.5], cN: 0.1, cF: 0.1, dN: [-0.6, 0.8, 0], dF: [-0.6, 0.8, 0] });
  const clasp = Q({ bq: 0, hip: [0, H - 1], hN: [22, 104, 12], hF: [23, 104, 4], cN: 0.6, cF: 0.6, dN: [0.3, 0.9, -0.2], dF: [0.3, 0.9, 0.2], eN: [-0.6, -0.8, 0.6], eF: [-0.4, -0.9, -0.5], hd: -4, eye: 'shut', face: 'glad' });
  C.tossWind = clip([[wish, 12, 2, 'io'], [wish2, 10, 2, 'io', 'down']], { from: I }); C.tossHold = clip([[wish2, 7], [{ ...wish2, hip: [2, H - 13], hd: 11 }, 7]], { loop: 1 });
  C.toss = clip([[{ ...mix(wish2, { ...over, bq: 1, bd: [118, 0] }, 0.6), bq: 1, bd: [70, 0], face: 'glad' }, 3], [over, 4, 1, '', 'let'], [{ ...over, hip: [3, H + 3], lean: -7 }, 8], [clasp, 10, 2, 'io', 'done']]);
  C.hope = clip([[clasp, 8], [{ ...clasp, hip: [0, H - 3], hd: -8 }, 8], [{ ...clasp, hd: -2, eye: '' }, 9], [{ ...clasp, hip: [0, H - 2] }, 8]], { loop: 1 });
  C.back = clip([[Q({ bq: 0, hN: [30, 112, 26], hF: [24, 96, -6], cN: 0.2, hd: -4, face: 'set' }), 8, 2, 'io'], [Q({ hN: [34, 104, 26], bd: [60, 0], hip: [-1, H - 3], face: 'set' }), 5, 1, '', 'got'], [I, 9, 2, 'io']], { from: clasp });
  // somebody has caught it
  const ch = (o) => Q({ bq: 0, face: 'glad', eye: 'glad', hN: [13, 113, 17], hF: [19, 114, -6], dN: [-0.25, 1, 0], dF: [0.1, 1, 0], nN: [-0.4, 0, -0.9], nF: [-0.9, 0, 0.3], cN: 0.12, cF: 0.12, eN: [0.4, -1, 0.8], eF: [0.6, -1, -0.5], ...o });
  C.gasp = clip([[Q({ bq: 0, yaw: 60, face: 'gasp', eye: 'wide', hip: [0, H + 1], hN: [26, 118, 34], hF: [30, 108, 0], cN: 0.1, cF: 0.1 }), 8], [Q({ bq: 0, yaw: 84, face: 'gasp', eye: 'wide', hN: [14, 116, 40], hF: [14, 104, 32], cN: 0.1, cF: 0.1 }), 4, 1, '', 'half'], [ch({ hip: [0, H + 3], face: 'gasp', eye: 'wide' }), 8, 1]], { from: clasp });
  const joy = (o) => ch({ hN: [25, 101, 12], hF: [26, 101, 3], dN: [0.35, 0.9, -0.2], dF: [0.35, 0.9, 0.2], nN: null, nF: null, cN: 0.62, cF: 0.62, eN: [-0.6, -0.8, 0.6], eF: [-0.4, -0.9, -0.5], hd: -5, ...o });
  const wild = (o) => joy({ hN: [30, 146, 30], hF: [30, 142, -22], dN: [0.3, 1, 0.1], dF: [0.4, 1, -0.1], cN: 0.05, cF: 0.05, eN: [1, -0.2, 0.9], eF: [1, -0.3, -0.9], hd: -12, ...o });
  C.glee = clip([[joy({ hip: [0, H - 2], hr: 4 }), 8], [joy({ hip: [0, H - 13], lean: 7, hr: 2, hd: 6, hN: [22, 90, 16], hF: [23, 90, 4] }), 6, 1, '', 'crouch'], [wild({ hip: [2, H + 11], air: 9, fN: [-10, 6, 12], fF: [18, 3, -10], kN: 34, kF: 26 }), 4, 1, '', 'off'], [wild({ hip: [2, H + 19], air: 17, hr: -4, hN: [28, 154, 30], hF: [30, 150, -22], fN: [-18, 13, 12], fF: [32, 9, -10], kN: 44, kF: -30, eye: 'glad', face: 'shout' }), 7, 1, '', 'top'], [wild({ hip: [2, H + 9], air: 7, hr: -4, hN: [32, 136, 34], hF: [34, 132, -26], fN: [-8, 9, 12], fF: [28, 8, -10], kN: 14, kF: 10 }), 4], [joy({ hip: [0, H - 17], lean: 5, bend: 8, puff: 0.16, drop: 0.16, hd: 8, hr: 0, hN: [30, 82, 40], hF: [36, 82, -22], dN: [1, -0.1, 0.4], dF: [1, -0.1, -0.4], cN: 0.05, cF: 0.05 }), 6, 1, '', 'land'], [joy({ hip: [0, H - 5], hr: -4 }), 6]], { loop: 1, hop: 1 });
  C.sorry = clip([[ch({ face: 'set', eye: '', hip: [0, H - 2] }), 12], [Q({ bq: 0, hN: [30, 60, 28], hF: [28, 74, -8], hip: [6, H - 10], lean: 18, bend: 12, hd: 12, cN: 0.3 }), 10, 2, 'io', 'reach'], [Q({ hN: [30, 66, 28], hip: [4, H - 8], lean: 12, bend: 10, hd: 10, bd: [40, 0] }), 6, 1, '', 'got'], [I, 9, 2, 'io']]);

  // ---- a harpoon off her back; down, and level with the top of the wall
  const aim = Q({ hip: [-6, 56], lean: 8, bend: 8, yaw: 20, hd: 0, hy: -2, bq: 2, bd: [58, 0], hF: [34, 72, -10], hp: 1, hl: [0, 0, 30], hN: [-20, 48, 30], eN: [-1, 0.4, 0.7], cN: 0.95, dN: null, fN: [-18, 0, 12], fF: [34, 0, -10], eye: '', face: 'set' }), aim2 = { ...aim, hip: [-10, 54], hN: [-28, 48, 30] };
  C.harpWind = clip([[Q({ bq: 2, bd: [66, 0], hF: [34, 84, -6], hN: [2, 128, 28], eN: [0.4, 0.4, 1], hd: -4 }), 7], [Q({ bq: 2, bd: [64, 0], hF: [34, 82, -6], hN: [-20, 128, 16], eN: [-0.2, 0.8, 0.8], cN: 0.9, lean: -3, hd: -4 }), 6, 1, '', 'take'], [Q({ bq: 2, bd: [62, 0], hF: [34, 80, -8], hN: [4, 146, 28], hl: [66, 0, 34], hp: 1, eN: [0.4, -0.2, 1], cN: 0.95 }), 7], [aim, 12, 2, 'io', 'level']], { from: I });
  C.harpHold = clip([[aim2, 8], [{ ...aim2, hip: [-10, 54.6], hN: [-27, 48.6, 30] }, 7]], { loop: 1 });
  const thr = Q({ hip: [16, 58], lean: 22, bend: 8, yaw: 26, bq: 2, bd: [40, 0], hF: [18, 58, -26], hp: 1, hN: [58, 56, 18], cN: 0.15, dN: [1, 0, 0], fN: [-20, 0, 12], fF: [40, 0, -10], kN: 18, face: 'shout' });
  C.harp = clip([[{ ...mix(aim2, thr, 0.45), hl: [0, 0, 30], face: 'shout' }, 2], [thr, 4, 1, '', 'let'], [{ ...thr, hip: [15, 59] }, 8], [Q({ bq: 2, bd: [50, 0], hp: 1, hip: [4, 70], lean: -6, hN: [38, 62, 22], hF: [30, 70, -12], cN: 0.95, face: 'glad', fF: [34, 0, -10] }), 12, 2, 'io', 'taut']]);
  // she picks up her skirts, and goes along the rope
  const run = (i, o = {}) => { const u = i / 6, a = step(u, 58, 25, 0.42), b = step(u + 0.5, 58, 25, 0.42), c = cos(u * 4 * PI); return Q({ hip: [8, 84 + 3 * c], lean: 18, bend: 4, yaw: 28, hd: -8, bq: 2, bd: [34, 0], hF: [48, 82 + 2 * c, -14], cF: 0.95, hp: 1, hN: [27, 62 + 2 * c, 42], cN: 0.95, eN: [-1, 0.2, 0.9], up: 1, hitch: 6, fN: [8 + a[0], a[1], 12], fF: [12 + b[0], b[1], -10], kN: a[1] > 2 ? 28 : a[0] > 14 ? -14 : 0, kF: b[1] > 2 ? 28 : b[0] > 14 ? -14 : 0, face: i % 6 < 3 ? 'shout' : 'glad', twist: 8 * sin(u * 2 * PI), tip: [0, 6 * sin(u * 2 * PI)], ...o }); };
  C.go = clip([[Q({ hip: [2, 66], lean: 14, bend: 10, hd: 8, bq: 2, bd: [46, 0], hF: [36, 78, -14], hp: 1, hN: [26, 28, 44], cN: 0.7, face: 'set' }), 6], [Q({ hip: [-4, 86], lean: -8, bq: 2, bd: [48, 0], hF: [34, 86, -14], hp: 1, hN: [22, 68, 42], cN: 0.95, eN: [-1, 0.2, 0.9], up: 1, face: 'glad', fN: [-4, 0, 12], fF: [30, 16, -10], kF: -16 }), 7, 2, 'out', 'up'], [run(0), 5]]);
  C.run = clip(Array.from({ length: 6 }, (_, i) => [run(i), 3]), { loop: 1, go: RUN / 18 });
  const pull = (k, o = {}) => Q({ hip: [-10 - k * 7, 62 - k * 3], lean: -16 - k * 12, bend: -2 + k * 6, yaw: 26, hd: 6 - k * 10, hp: 1, bq: 0, hl: [1, 0, 26, 1], hN: [27 - k * 6, 52, 22], hF: [40 - k * 6, 52, -2], cN: 0.98, cF: 0.98, eN: [-0.6, -0.6, 0.9], fN: [-4, 0, 12], fF: [50, 26, -10], kF: -62, face: k > 0.6 ? 'shout' : 'set', eye: k > 0.6 ? 'shut' : '', hitch: 12, ...o });
  C.crash = clip([[Q({ hip: [6, 74], lean: -18, bend: -4, yaw: 30, hp: 1, bq: 0, hN: [38, 74, 26], hF: [44, 82, -14], cN: 0.1, cF: 0.1, dN: [0.6, 0.8, 0], dF: [0.6, 0.8, 0], fN: [22, 0, 12], fF: [42, 0, -10], kN: -16, kF: -16, face: 'gasp', eye: 'wide', hitch: 6, up: 0.7 }), 9, 1, '', 'bump'], [Q({ hip: [0, 78], hp: 1, bq: 0, hN: [28, 66, 24], hF: [34, 60, -4], hd: 14, face: 'set' }), 9, 1, 'io'], [pull(0), 8, 2, 'io', 'hold']], { go: [3, 0, 0, 0] });
  C.haul = clip([[pull(0.2), 7], [pull(1), 7, 1, '', 'tug'], [pull(0.85), 8], [pull(0.3, { face: 'sad' }), 9]], { loop: 1 });
  C.free = clip([[Q({ hip: [-24, 66], lean: -26, bend: 0, hp: 1, bq: 0, hl: [24, 0, 26], hN: [-4, 78, 26], hF: [10, 84, -4], cN: 0.95, cF: 0.95, fN: [-30, 0, 12], fF: [6, 14, -10], kF: -20, face: 'gasp', eye: 'wide' }), 6, 1, '', 'out'], [Q({ hip: [-10, 74], lean: -4, hp: 1, bq: 0, hl: [70, 0, 34], hN: [8, 108, 28], hF: [26, 70, -6], cN: 0.95 }), 9, 2, 'io'], [Q({ bq: 0, hN: [-20, 128, 16], hF: [28, 74, -6], eN: [-0.2, 0.8, 0.8] }), 6, 1, '', 'home'], [I, 10, 2, 'io', 'done']]);
  return { C, Q, I, H };
}

// ---------------------------------------------------------------- the first half: a tower with a bride in the top of it
function one() {
  const { C, Q, I, H } = shared({}), side = (o) => Q({ bq: 2, bd: [64, -20], hF: [22, 66, -46], hN: [18, 64, 47], eN: [-0.5, 0.2, 1], eF: [-0.2, 0.2, -1], cN: 0.9, cF: 0.9, ...o });
  // ---- before he comes: her back to the door, at the place where it was to have been
  const sob = (o) => Q({ hip: [0, H - 3], lean: 7, bend: 13, hd: 15, eye: 'shut', face: 'sad', ...both([24, 76, 22], [58, 0]), ...o });
  C.sob = clip([[sob(), 16], [sob({ breath: 2, hip: [0, H - 1.6], bend: 9, hd: 12 }), 5], [sob({ breath: 0.6, hip: [0, H - 4] }), 5], [sob({ breath: 2, hip: [0, H - 2], bend: 10 }), 5], [sob({ breath: 0.4, hip: [0, H - 4] }), 20]], { loop: 1 });
  C.wake = clip([[Q({ hip: [0, H], hd: -4, eye: 'wide', face: 'sad', ...both([24, 80, 24], [64, 0]) }), 18, 2, 'out', 'hears'], [Q({ hF: [16, 134, -4], hN: [26, 82, 28], cF: 0.4, eye: 'shut', face: 'sad', hd: 2, dF: [-0.2, 1, 0] }), 12, 2, 'io', 'wipes'], [Q({ yaw: 60, hN: [18, 88, 38], hF: [20, 92, 6], eye: 'wide', face: 'gasp' }), 5], [Q({ yaw: 86, hN: [6, 90, 40], hF: [4, 82, 34], bd: [82, 10], eye: 'wide', face: 'gasp' }), 5, 1, '', 'half'],
    [Q({ yaw: 40, hip: [4, H + 2], eye: 'glad', face: 'glad', hN: [40, 112, 30], hF: [44, 104, -18], cF: 0.1, dF: [0.8, 0.5, 0], bd: [84, 0] }), 10, 2, 'out', 'glad'], [Q({ yaw: 36, hip: [6, H + 1], eye: 'glad', face: 'glad', hN: [42, 114, 30], hF: [46, 106, -18], cF: 0.1, dF: [0.8, 0.5, 0], bd: [86, 0] }), 26], [Q({ hip: [8, H - 3], lean: 10, bend: 6, eye: 'wide', face: 'set', hN: [36, 100, 30], hF: [38, 92, -16], cF: 0.2, bd: [80, 0] }), 20, 2, 'io', 'looks'], [Q({ eye: '', face: 'sad', hN: [28, 84, 30], hF: [32, 74, -8], hd: 8, bd: [66, 0] }), 18, 2, 'io', 'not'],
    [Q({ hip: [-4, H + 1], lean: -6, bend: -6, hd: -8, face: 'shout', hN: [-6, 146, 32], hF: [36, 96, -16], cF: 0.95, bd: [100, 0], eN: [-0.7, 0.3, 1] }), 10, 2, 'out', 'war'], [Q({ hip: [-4, H], lean: -6, bend: -6, hd: -8, face: 'shout', hN: [-9, 143, 32], hF: [36, 94, -16], cF: 0.95, bd: [108, 0], eN: [-0.7, 0.3, 1] }), 22], [I, 10, 2, 'io', 'done']], { from: sob() });

  // ---- a curtsey: the lamps come up in one storey of her, and that storey shoots
  const dip = (k, o = {}) => side({ hip: [-2, 71], lean: 9, bend: 7, hd: 15, eye: 'shut', face: 'kiss', lit: k, fN: [-20, 0, 12], fF: [26, 0, -10], kN: 18, ...o });
  C.volleyWind = clip([[side({ hip: [0, H + 1], bd: [70, -20], hd: -4 }), 8, 1, 'io'], [dip(1), 14, 3, 'io', 'down']], { from: I });
  C.low = clip([[dip(3), 5], [dip(3, { hip: [-2, 70] }), 5]], { loop: 1 }); C.high = clip([[dip(2), 5], [dip(2, { hip: [-2, 70] }), 5]], { loop: 1 });
  const kick = (k) => clip([[dip(k, { hip: [-8, 73], lean: 3, puff: 0.36, eye: 'wide', face: 'gasp', tip: [-7, 0] }), 4, 1, '', 'shot'], [dip(0, { hip: [-6, 72], lean: 5, puff: 0.12, eye: 'shut', face: 'gasp', tip: [-4, 0] }), 5], [dip(1), 6]]);
  C.lowShot = kick(3); C.highShot = kick(2);
  C.volleyUp = clip([[side({ hip: [0, H - 3], face: 'gasp', eye: 'shut', lit: 0, hN: [16, 122, 18], hF: [26, 72, -30], cN: 0.7 }), 9, 2, 'io', 'cough'], [side({ hip: [1, H - 6], lean: 12, bend: 10, hd: 12, face: 'shout', eye: 'shut', lit: 0, hN: [18, 120, 18], hF: [26, 72, -30], cN: 0.7 }), 8], [side({ hip: [0, H - 3], face: 'gasp', eye: 'shut', lit: 0, hN: [16, 122, 18], hF: [26, 72, -30], cN: 0.7 }), 10], [I, 10, 2, 'io']], { from: dip(1) });

  // ---- she lets herself down into it, one storey inside another, and looks over the wall
  const sunk = (o = {}) => Q({ bq: 0, drop: 1, hip: [2, 9], lean: 2, bend: 4, yaw: 30, hd: 2, hp: 0, hN: [-10, 48, 37], hF: [33, 48, -16], cN: 0.86, cF: 0.86, dN: [0.3, 0.5, 1], dF: [1, 0.4, -0.3], nN: [0, -1, 0.2], nF: [0.2, -1, 0], eN: [-0.3, -1, 0.3], eF: [0, -1, -0.4], lit: 0, ...o });
  C.sink = clip([[Q({ hip: [0, H + 4], eye: 'wide', face: 'gasp', ...both([18, 96, 22], [84, 0]) }), 5], [Q({ bq: 0, drop: 0.4, hip: [0, 50], eye: 'shut', hN: [16, 78, 28], hF: [22, 76, -16], hp: 1, lit: 0 }), 4], [sunk({ hip: [2, -12], eye: 'shut' }), 6, 2, 'in', 'shut'], [sunk(), 8, 2, 'out']], { from: I, lay: sunk() });
  C.sunk = clip([[sunk(), 22], [sunk({ hip: [2, 12], hd: -3 }), 14], [sunk({ hip: [2, 11], eye: 'wide' }), 20], [sunk({ hip: [2, 3], eye: 'shut' }), 9], [sunk({ hip: [2, 8] }), 12]], { loop: 1 });
  C.popWind = clip([[sunk({ hip: [2, -10], eye: 'shut' }), 6], [sunk({ hip: [2, -16], eye: 'shut' }), 24, 1, '', 'low']]);
  const jack = Q({ hip: [0, 104], lean: -4, bend: -10, puff: 0.42, yaw: 46, hN: [-4, 174, 32], hF: [26, 166, -16], cF: 0.1, dF: [0.4, 1, 0], bd: [84, 0], face: 'shout', eye: 'wide', hd: -10, eN: [0.4, 0, 1], fN: [-8, 14, 14], fF: [22, 18, -12], kN: 34, kF: 30 });
  C.pop = clip([[{ ...mix(sunk({ hip: [0, 40] }), jack, 0.55), drop: 0.3, bq: 1, puff: 0.24, face: 'shout', eye: 'wide' }, 3], [jack, 5, 1, '', 'hit'], [{ ...jack, hip: [0, 98], puff: 0.3 }, 6], [Q({ hip: [0, H - 12], puff: 0.16, lean: 8, hN: [30, 96, 30], hF: [36, 78, -14], face: 'set' }), 7, 1, 'in', 'land'], [I, 12, 2, 'io', 'done']]);
  // struck on the crown: it is over her eyes, and the storeys are fast in one another
  const jam = (o = {}) => sunk({ hip: [0, 26], cw: [2, 9], eye: 'shut', face: 'gasp', hN: [32, 92, 28], hF: [-16, 94, -18], cN: 0.2, cF: 0.2, dN: [0.4, 1, 0], dF: [-0.4, 1, 0], nN: null, nF: null, eN: [0.8, -0.2, 0.8], eF: [-0.9, -0.2, -0.5], hd: -4, ...o });
  C.bop = clip([[sunk({ hip: [2, -14], cw: [1, 9], eye: 'shut' }), 7, 1, '', 'hit'], [jam({ hip: [0, 34], face: 'gasp' }), 6], [jam(), 7]]);
  C.jam = clip([[jam({ hr: 5, tip: [0, 5] }), 7], [jam({ hN: [36, 78, 24], hF: [-22, 100, -18], face: 'shout', hip: [1, 28] }), 7], [jam({ hr: -5, tip: [0, -5], hN: [28, 98, 24], hF: [-10, 82, -18] }), 7], [jam({ hN: [22, 94, 26], hF: [-20, 90, -18], face: 'shout', hip: [-1, 24] }), 7]], { loop: 1 });
  C.unjam = clip([[sunk({ hip: [0, 26], cw: [1, 4], hN: [18, 82, 20], hF: [16, 82, -10], hd: 0, face: 'set' }), 12, 2, 'io', 'crown'], [Q({ drop: 0.3, bq: 0, hip: [0, 66], hN: [26, 66, 30], hF: [30, 66, -20], lit: 0 }), 6, 1, 'in', 'up'], [Q({ bq: 1, hip: [0, H + 4], puff: 0.14 }), 6], [I, 9, 2, 'io']], { from: jam() });

  // ---- one of her own lamps has got at the hide
  const smell = Q({ hip: [0, H - 2], hd: -4, face: 'set', eye: 'wide', hN: [28, 86, 30], lit: 2 });
  C.alight = clip([[smell, 16, 2, 'io', 'smells'], [Q({ hip: [2, H - 6], lean: 14, bend: 12, hd: 15, eye: 'wide', face: 'gasp', bq: 2, bd: [58, -10], hF: [34, 80, -20], hN: [30, 60, 34], cN: 0.1, lit: 2 }), 12, 2, 'io', 'sees'], ...[0, 1, 2, 3].map((i) => [Q({ hip: [2, H - 7 + (i & 1) * 2], lean: 16, bend: 12, hd: 15, eye: 'wide', face: 'gasp', bq: 2, bd: [58, -10], hF: [34, 80, -20], hN: [32, i & 1 ? 44 : 62, 36], cN: 0.1, lit: i & 1 ? 2 : 3 }), 5, 1, '', 'pat' + i]), [Q({ hip: [0, H], hd: 0, face: 'set', eye: 'wide', bq: 2, bd: [70, 0], hF: [34, 80, -14], hN: [24, 66, 36], cN: 0.1, lit: 4 }), 20, 2, 'io', 'looks']], { from: I });
  return C;
}

// ---------------------------------------------------------------- the second half: what was in it
function two() {
  const t = { two: 1, soot: 1 }, { C, Q, I, H } = shared(t);
  C.bang = clip([[Q({ hip: [-6, H + 12], lean: -14, bend: -10, puff: 0.5, hitch: 20, hN: [16, 150, 30], hF: [22, 144, -20], cN: 0.1, cF: 0.1, dN: [0.2, 1, 0], dF: [0.2, 1, 0], bq: 0, hd: -10, face: 'gasp', eye: 'wide', fN: [-10, 16, 12], fF: [24, 20, -10], kN: 30, kF: 30, cw: [-2, -7] }), 7, 1, '', 'bang'], [Q({ hip: [-2, H - 14], lean: 10, bend: 8, puff: 0.2, hN: [26, 76, 34], hF: [32, 78, -22], cN: 0.1, cF: 0.1, bq: 0, face: 'gasp', eye: 'wide' }), 7, 1, 'in', 'down'], [Q({ hip: [0, H], bq: 0, face: 'gasp', eye: 'wide', hN: [24, 72, 34], hF: [30, 78, -16], hd: 2 }), 16, 2, 'io'], [Q({ hip: [0, H - 3], lean: 12, bend: 12, hd: 15, bq: 0, face: 'gasp', eye: 'wide', hN: [28, 62, 36], hF: [32, 70, -20], cN: 0.1, cF: 0.1 }), 22, 2, 'io', 'sees'], [Q({ hip: [0, H - 1], lean: 2, bq: 0, hN: [20, 62, 38], hF: [26, 62, -28], cN: 0.95, cF: 0.95, face: 'set', hd: 6 }), 16, 2, 'io', 'cross'], [Q({ hip: [-4, H + 3], lean: -8, bend: -8, hd: -10, bq: 0, hN: [10, 134, 36], hF: [36, 118, -22], cN: 0.95, cF: 0.95, eN: [0, -0.4, 1], face: 'shout' }), 8, 2, 'out', 'war'], [Q({ hip: [-4, H + 2], lean: -8, bend: -8, hd: -12, bq: 0, hN: [9, 131, 36], hF: [36, 115, -22], cN: 0.95, cF: 0.95, eN: [0, -0.4, 1], face: 'shout' }), 24], [Q({ bq: 0, hN: [30, 112, 26], hF: [28, 84, -8], cN: 0.2, hd: -2 }), 8, 1, 'io', 'reach'], [Q({ hN: [34, 104, 26], bd: [60, 0], hip: [-1, H - 3] }), 5, 1, '', 'got'], [I, 9, 2, 'io']]);

  // ---- a stone in a stocking
  const whirl = (i, o = {}) => { const a = i * 60; return Q({ bq: 2, bd: [52, 0], hF: [32, 74, -12], hN: [4 + 3 * cos(a * rad), 156, 20 + 3 * sin(a * rad)], cN: 0.95, eN: [0.4, 0, 1], sl: [a, 6 + 13 * sin((a + 40) * rad), 46], hip: [0, H - 1 + sin(a * rad)], lean: 2 + 2 * cos(a * rad), hd: -6, face: 'set', tip: [0, 4 * sin(a * rad)], ...o }); };
  C.slingWind = clip([[Q({ bq: 2, bd: [58, 0], hF: [34, 72, -10], hip: [8, H - 28], lean: 30, bend: 18, hd: 12, hN: [40, 20, 26], cN: 0.2, dN: [0.4, -1, 0], fN: [-14, 0, 12], fF: [34, 0, -10] }), 12, 3, 'io', 'stoop'], [Q({ bq: 2, bd: [58, 0], hF: [34, 74, -10], hip: [2, H - 8], lean: 8, hd: 8, hN: [28, 70, 30], cN: 0.95, sl: [30, -30, 14], face: 'glad' }), 14, 2, 'io', 'got'], [whirl(5), 6, 1, 'io']], { from: I });
  C.whirl = clip(Array.from({ length: 6 }, (_, i) => [whirl(i, i % 6 === 2 ? { face: 'shout' } : {}), 3]), { loop: 1 });
  const reel = (i, o = {}) => { const a = 90 - i * 60; return Q({ bq: 2, bd: [58, 0], hF: [34, 78, -14], hip: [2, H - 9 + 1.6 * sin(a * rad)], lean: 9 + 2 * cos(a * rad), bend: 8, hN: [6 + 3 * cos(a * rad), 62 + 3 * sin(a * rad), 46], cN: 0.95, eN: [-1, 0, 0.6], sl: [a, 0, 40, 1], hd: 8, face: 'set', fN: [-16, 0, 12], fF: [32, 0, -10], tip: [0, 0], ...o }); };
  C.reel = clip(Array.from({ length: 6 }, (_, i) => [reel(i, i === 2 ? { face: 'shout' } : {}), 3]), { loop: 1 });
  const bowl = Q({ bq: 2, bd: [34, 0], hF: [10, 66, -30], hip: [20, H - 27], lean: 31, bend: 16, yaw: 22, hN: [56, 32, 20], cN: 0.6, dN: [1, 0, 0], fN: [-24, 0, 12], fF: [50, 0, -10], kN: 24, face: 'shout' });
  C.bowl = clip([[{ ...mix(reel(3), bowl, 0.5), sl: [-70, 0, 38, 1], face: 'shout' }, 3], [{ ...bowl, sl: [4, 0, 26, 1] }, 4, 1, '', 'let'], [{ ...bowl, hip: [19, H - 25], hN: [54, 52, 20] }, 10], [Q({ bq: 2, bd: [58, 0], hF: [34, 74, -10], hip: [2, H - 4], hN: [28, 88, 30], cN: 0.95, sl: [20, -26, 6], hd: 10, face: 'set' }), 10, 2, 'io', 'empty']]);
  const cast = Q({ bq: 2, bd: [30, 0], hF: [12, 70, -28], hip: [18, H - 12], lean: 24, bend: 12, yaw: 22, hN: [54, 74, 16], cN: 0.6, dN: [1, -0.2, 0], fN: [-18, 0, 12], fF: [44, 0, -10], kN: 18, face: 'shout' });
  C.sling = clip([[{ ...mix(whirl(4), cast, 0.5), sl: [10, 16, 46], face: 'shout' }, 3], [{ ...cast, sl: [0, -14, 26] }, 4, 1, '', 'let'], [{ ...cast, hip: [17, H - 11], hN: [50, 66, 18] }, 10], [Q({ bq: 2, bd: [58, 0], hF: [34, 74, -10], hip: [2, H - 4], hN: [28, 88, 30], cN: 0.95, sl: [20, -26, 6], hd: 10, face: 'set' }), 10, 2, 'io', 'empty']]);
  C.slingUp = clip([[Q({ bq: 2, bd: [58, 0], hF: [34, 74, -10], hip: [2, H - 5], hN: [29, 90, 30], cN: 0.95, sl: [20, -26, 6], hd: 12, face: 'sad' }), 16], [I, 8, 2, 'io']]);

  // ---- the first dance. gr is him
  const w = (o) => Q({ bq: 0, cN: 0.8, cF: 0.8, eN: [-0.4, -0.7, 0.9], ...o });
  const hug = w({ gr: { o: [36, 52, 2], a: -4, y: 40, t: 0 }, hN: [32, 84, 22], hF: [34, 62, -16], hd: 4, eye: 'glad', face: 'glad', hip: [0, H] });
  C.beckon = clip([[w({ hN: [50, 116, 24], hF: [22, 74, -10], cN: 0.1, dN: [0.9, 0.5, 0], face: 'glad', eye: '' }), 14, 2, 'io', 'out'], [w({ hN: [46, 112, 24], hF: [30, 80, -14], cN: 0.7, face: 'glad' }), 10, 1, '', 'tug'], [{ ...hug, hip: [-6, H - 2], lean: -4, eye: 'wide' }, 6, 1, '', 'got'], [hug, 14, 2, 'io', 'held']], { from: I });
  const rock = (k, o = {}) => ({ ...hug, gr: { o: [36 + 5 * k, 53 + 2 * abs(k), 2], a: -4 + 13 * k, y: 40, t: 0 }, hip: [5 * k, H - 1 - 4 * abs(k)], lean: 5 * k, twist: 7 * k, hr: 8 * k, tip: [0, 9 * k], hN: [32 + 8 * k, 84 - 2 * k, 22], hF: [34 + 3 * k, 62, -16], fN: [-2, k < 0 ? 0 : 5 * k, 12], fF: [24, k > 0 ? 0 : -5 * k, -10], ...o });
  C.sway = clip([[rock(1, { eye: 'shut' }), 9], [rock(0.25), 5], [rock(-0.7), 6], [rock(-1, { eye: 'shut' }), 9], [rock(-0.25), 5], [rock(0.7), 6]], { loop: 1 });
  // one: he is swept round by the feet, and his hat goes along the floor
  const lowW = w({ gr: { o: [-52, 21, 34], a: -84, y: 84, t: 0 }, hN: [-8, 27, 40], hF: [8, 34, 24], hip: [-8, H - 32], lean: 14, bend: 22, twist: 34, yaw: 50, hy: -30, hd: 2, face: 'glad', fN: [-22, 0, 14], fF: [28, 0, -10], cN: 0.95 });
  const lowH = w({ gr: { o: [76, 17, 6], a: 90, y: 84, t: 0 }, hN: [36, 26, 18], hF: [42, 34, -6], hip: [12, H - 30], lean: 32, bend: 20, twist: -10, yaw: 26, hd: 2, face: 'shout', fN: [-20, 0, 12], fF: [44, 0, -10], kN: 20, eye: '' });
  const lowE = { ...lowH, gr: { o: [70, 24, -16], a: 80, y: 70, t: 0 }, hip: [12, H - 26], hN: [32, 30, 16], hF: [38, 38, -10], face: 'glad' };
  // two: at arm's length, level, at the height of a man's chest
  const highW = w({ gr: { o: [-44, 106, 30], a: -90, y: 84, t: 0 }, hN: [2, 110, 40], hF: [14, 104, 20], eN: [0.2, -1, 0.9], eF: [0.8, -0.6, 0.2], hip: [-6, H + 1], lean: -6, twist: 28, yaw: 50, hy: -26, hd: 0, face: 'glad', fN: [-14, 0, 14], fF: [22, 7, -10], cN: 0.95 });
  const highH = w({ gr: { o: [80, 60, 6], a: 90, y: 84, t: 0 }, hN: [40, 64, 20], hF: [46, 68, -8], hip: [12, H - 10], lean: 18, bend: 8, twist: -12, yaw: 26, hd: 0, face: 'shout', fN: [-18, 0, 12], fF: [40, 0, -10], kN: 18, eye: '' });
  const highE = { ...highH, gr: { o: [72, 66, -18], a: 82, y: 70, t: 0 }, hN: [36, 68, 18], hF: [42, 72, -12], hip: [11, H - 8], face: 'glad' };
  // three: up, and down on his feet
  const dipW = w({ gr: { o: [14, 128, 8], a: -14, y: 50, t: 0 }, hN: [18, 122, 24], hF: [22, 120, -14], hip: [-6, H + 2], lean: -10, bend: -8, hd: -10, face: 'glad', fN: [-12, 0, 12], fF: [24, 8, -10], eN: [0.2, -0.8, 1] });
  const dipH = w({ gr: { o: [60, 46, 6], a: 6, y: 40, t: 0 }, hN: [44, 62, 24], hF: [50, 66, -14], hip: [16, H - 20], lean: 24, bend: 12, hd: 6, face: 'shout', fN: [-16, 0, 12], fF: [46, 0, -10], kN: 18 });
  const beat = (W, X, En, sm) => ({ wind: clip([[W, 14, 3, 'io', 'back']], { from: hug }), hit: clip([[{ ...mix(W, X, 0.5), face: 'shout', gr: { ...mix(W.gr, X.gr, 0.55), a: (W.gr.a + X.gr.a) / 2 } }, 3], [sm ? { ...X, smear: sm } : X, 4, 1, '', 'hit'], [En, 7, 1, 'out'], [hug, 8, 2, 'io', 'on']]) });
  const L = beat(lowW, lowH, lowE, [[[[-92, 13], [-30, 5], [40, 5], [124, 15]], 14, null, 0]]), Hh = beat(highW, highH, highE, [[[[-92, 100], [-34, 66], [42, 50], [128, 62]], 20, null, 0]]), Dp = beat(dipW, dipH, { ...dipH, hip: [15, H - 18] }, null);
  C.oneWind = L.wind; C.one = L.hit; C.twoWind = Hh.wind; C.two = Hh.hit; C.threeWind = Dp.wind; C.three = Dp.hit;
  C.honour = clip([[w({ hip: [0, H - 14], lean: 18, bend: 12, hd: 15, eye: 'shut', face: 'glad', hN: [20, 62, 46], hF: [24, 62, -42], cN: 0.9, cF: 0.9, fN: [-22, 0, 12], fF: [24, 0, -10], kN: 18 }), 16, 3, 'io', 'bow'], [w({ hip: [0, H - 13], lean: 17, bend: 12, hd: 15, eye: 'shut', face: 'glad', hN: [20, 63, 46], hF: [24, 63, -42], cN: 0.9, cF: 0.9, fN: [-22, 0, 12], fF: [24, 0, -10], kN: 18 }), 20]], { from: { ...hug, bq: 0 } });
  C.dizzy = clip([[w({ hip: [3, H - 5], hr: 8, tip: [0, 7], lean: 6, eye: 'shut', face: 'gasp', hN: [16, 126, 18], hF: [36, 78, -22], cN: 0.3, cF: 0.1 }), 10], [w({ hip: [0, H - 3], hr: 0, lean: 0, eye: 'shut', face: 'gasp', hN: [16, 126, 18], hF: [32, 82, -24], cN: 0.3, cF: 0.1 }), 9], [w({ hip: [-4, H - 5], hr: -8, tip: [0, -7], lean: -6, eye: 'shut', face: 'gasp', hN: [14, 126, 18], hF: [28, 80, -24], cN: 0.3, cF: 0.1 }), 10], [w({ hip: [0, H - 3], hr: 0, lean: 0, eye: 'shut', face: 'gasp', hN: [16, 126, 18], hF: [32, 82, -24], cN: 0.3, cF: 0.1 }), 9]], { loop: 1 });

  // ---- the end of it. She sits down
  const sit = (o = {}) => w({ hip: [-6, 17], lean: -2, bend: 16, yaw: 38, hd: 14, face: 'sad', eye: 'down', fN: [44, 3, 16], fF: [50, 3, -12], kN: -62, kF: -62, tN: 6, tF: -6, hN: [22, 24, 20], hF: [24, 24, 0], cN: 0.4, cF: 0.4, dN: [0.8, -0.4, 0], dF: [0.8, -0.4, 0], eN: [-0.8, -0.2, 0.8], ...o });
  const hold = (o = {}) => sit({ rg: 'F', hF: [40, 52, -2], dF: [0.9, 0.5, 0], nF: [-0.5, 0.8, 0], cF: 0.06, bend: 8, hd: 4, ...o });
  C.death = clip([[Q({ hip: [-10, H - 8], lean: -16, bend: -8, hd: -8, bq: 0, hN: [14, 116, 34], hF: [24, 104, -26], cN: 0.1, cF: 0.1, face: 'gasp', eye: 'wide', fN: [-20, 0, 12], fF: [18, 8, -10] }), 12, 2, 'out', 'hit'], [Q({ hip: [2, H - 7], lean: 8, bend: 10, hd: 12, bq: 0, hN: [22, 60, 30], hF: [28, 62, -14], cN: 0.2, cF: 0.2, face: 'sad', eye: '' }), 16, 2, 'io', 'looks'], [Q({ hip: [-2, H - 14], lean: 2, bend: 14, hd: 14, bq: 0, hN: [18, 54, 32], hF: [22, 52, -18], cN: 0.3, cF: 0.3, face: 'sad', eye: 'shut', hr: 4 }), 18, 2, 'io'], [sit({ hip: [-6, 13], bend: 22, face: 'gasp', eye: 'shut', hN: [10, 40, 40], hF: [20, 42, -26], cN: 0.1, cF: 0.1 }), 11, 3, 'in', 'sat'], [sit(), 14, 2, 'io'], [sit({ breath: 2, bend: 13 }), 6], [sit({ hip: [-6, 16], eye: 'shut' }), 26, 1, '', 'sobs'],
    [sit({ hd: 8, eye: 'wide', bend: 13 }), 12, 1, '', 'sees'], [sit({ lean: 12, bend: 20, hN: [46, 12, 24], cN: 0.2, dN: [0.8, -0.7, 0], eye: '', hd: 12 }), 14, 2, 'io', 'reach'], [sit({ lean: 10, bend: 18, hN: [42, 16, 24], cN: 0.8, rg: 'N', eye: '', hd: 12 }), 8, 1, '', 'got'], [sit({ hN: [28, 46, 20], cN: 0.8, dN: [0.7, 0.6, 0], rg: 'N', eye: 'wide', face: 'sad', hd: 8, bend: 14 }), 24, 2, 'io', 'turns'], [sit({ hN: [30, 42, 10], hF: [34, 42, -2], cN: 0.7, dN: [0.7, 0.2, -0.6], dF: [0.9, 0.3, 0.2], cF: 0.1, rg: 'N', eye: 'down', hd: 12, bend: 16 }), 14, 2, 'io'], [sit({ hN: [36, 44, 8], hF: [34, 42, -2], cN: 0.6, dN: [0.7, 0.2, -0.6], dF: [0.9, 0.3, 0.2], cF: 0.1, rg: 'F', eye: 'down', hd: 12, bend: 16 }), 10, 1, '', 'on'],
    [hold({ eye: '', face: 'sad' }), 18, 3, 'io'], [hold({ hF: [42, 56, -2], face: 'glad', eye: '' }), 34, 1, '', 'smiles'], [hold({ hF: [41, 54, -2], face: 'glad', eye: 'down', hr: -4 }), 34], [sit({ rg: 'F', hF: [20, 48, 2], dF: [-0.3, 1, 0.2], cF: 0.4, face: 'glad', eye: 'shut', hd: 8, bend: 12, hN: [6, 74, 26], cN: 0.7, eN: [0.2, 0, 1] }), 22, 3, 'io', 'heart'], [sit({ rg: 'F', hF: [20, 46, 2], dF: [-0.3, 1, 0.2], cF: 0.4, face: 'glad', eye: 'shut', hd: 10, bend: 13, hN: [20, 78, 22], cN: 0.8, eN: [0.2, 0, 1], over: 0.45 }), 8, 1, '', 'veil'], [sit({ rg: 'F', hF: [22, 38, 2], dF: [0.3, 0.6, 0.2], cF: 0.4, face: 'glad', eye: 'shut', hd: 12, bend: 14, hN: [30, 50, 18], cN: 0.7, eN: [0, 0, 1], over: 1 }), 10, 1], [sit({ rg: 'F', hF: [24, 26, 2], hN: [22, 24, 16], cF: 0.4, eye: 'shut', hd: 14, bend: 17, over: 1 }), 30, 2, 'io', 'still']], { from: I });
  return C;
}
export const clips = () => ({ one: one(), two: two() });
void V; void abs;

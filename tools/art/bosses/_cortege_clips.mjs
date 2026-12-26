// The Last Procession's movements, keyed on the figures of _cortege.mjs (the men, the bier) and _king.mjs. Skipped by tools/bake_packs.mjs.
// A clip is a list of keys, [pose, ticks, pictures on the way to it, how it is eased, its name]; the pictures between two keys are made here, and the names go into the atlas
// (`key`), so that the fight counts from names and never from numbers. The king's mantle and his beard are not keyed but run, tick by tick, off what he really does.
// The men are ordinary men with a weight on them: they give at the knee, they shuffle, they look at one another. The king does everything stiffly and all at once.
import { MAN, BIER } from './_cortege.mjs';
import { KING, solveKing } from './_king.mjs';
const { sin, cos, max, min, abs, PI, round, hypot } = Math, EASE = { '': (t) => t, in: (t) => t * t, in3: (t) => t ** 3, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t) }, STEPS = /^(w|t|crown|cloak|low|smear|down|grip|coin|pall|open|lidOn|far|crook|stubs)$/;
const mv = (x, y, t) => (typeof x === 'number' && typeof y === 'number' ? +(x + (y - x) * t).toFixed(2) : Array.isArray(x) && Array.isArray(y) && x.length === y.length ? x.map((v, i) => mv(v, y[i], t)) : t < 0.5 ? x : y ?? null);
const mix = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = STEPS.test(k) ? (t < 0.5 ? a[k] : b[k]) : mv(a[k], b[k], t); return o; };
function clip(L, o = {}) {
  const d = [], p = [], key = {}; let was = null;
  for (const [q, T, n = 1, ease = '', name] of L) { for (let i = 1; i <= n; i++) { p.push(was && i < n ? { ...mix(was, q, EASE[ease](i / n)), smear: null } : q); d.push(max(1, round((T * i) / n) - round((T * (i - 1)) / n))); } was = q; if (name) key[name] = p.length - 1; }
  const c = { d, p: p.map((q) => ({ ...q })), key, loop: !!o.loop }; return o.king ? hang(c, o.go || 0) : c;
}

// ---------------------------------------------------------------- the six
export const POLE = 50, LOW = 23, HIGH = 65;   // how high the poles go: on their shoulders, run with, and heaved up
const G = 24;   // a short stride
const step = (u, S, up) => { const t = ((u % 1) + 1) % 1; if (t < 0.6) return [S / 2 - (S * t) / 0.6, 0, t > 0.48 ? (t - 0.48) * 180 : 0]; const k = (t - 0.6) / 0.4; return [-S / 2 + S * (k * k * (3 - 2 * k)), up * sin(k * PI), 22 * (1 - k) - 14 * sin(k * PI)]; };   // (sixty in a hundred of it on the floor, and that part of it even: it goes back under him just as fast as he goes on)
const m = (t, o) => ({ ...MAN, t, far: t === 3 ? 1 : 0, ...o });
// how each stands under it at rest
// (the three on this side have it on the shoulder, and their heads up before it; the short one has got his chin over it and his feet off the ground; and those on the far side carry it on the back of the neck, and look along under it)
const under = (t, h, o = {}) => t === 0 ? m(t, { hip: [-2, 28.6 + (h - POLE)], lean: 2, bow: 2, hN: [19, h + 0.6, 12], fN: [5, 0, 0], fF: [-7, 0, 0], ...o }) : t === 1 ? m(t, { hip: [-3, 41 + (h - POLE) * 1.1], lean: -2, bow: 0, hN: [12, h + 0.6, 11], hF: [-9, h + 0.6, 2], fN: [1, max(0, 11 + h - POLE), 34], fF: [-5, max(0, 13 + h - POLE), 38], ...o }) : t === 2 ? m(t, { hip: [-4, 29.6 + (h - POLE)], lean: 10, bow: 4, hN: [18, h + 0.6, 12], fN: [5, 0, 0], fF: [-10, 0, 0], ...o }) : m(t, { hip: [-7, 25.6 + (h - POLE) * 0.8], lean: 40, bow: -22, hN: [13, h - 2, 6], hF: [9, h - 1, -6], fN: [5, 0, 0], fF: [-10, 0, 0], ...o });
const walkP = (t, i, n = 8) => { const u = i / n, b = [0, 0.7, 1, 0.5, 0, 0.7, 1, 0.5][i], a = step(u, G / (0.6 * 2) * 0.6 * 2 * 0.6, 4), c = step(u + 0.5, G * 0.6, 4); if (t === 1) return under(1, POLE, { hip: [sin(u * 2 * PI) * 1.4 - 3, 40.4 + b], fN: [1 + 5 * sin(u * 2 * PI), 11 + 2 * cos(u * 4 * PI), 30], fF: [-5 - 5 * sin(u * 2 * PI), 12 - 2 * cos(u * 4 * PI), 34], bow: 1 + 5 * sin(u * 2 * PI) }); const q = under(t, POLE); return { ...q, hip: [q.hip[0], q.hip[1] - 0.6 + b], fN: a, fF: c, lean: q.lean + 2, bow: q.bow + 3 * b }; };
// run with it at the ends of their arms, bent double: the short one, for once, is the right height for it
const rushP = (t, i, n = 6) => { const u = i / n, s = (q) => { const k = ((q % 1) + 1) % 1; return k < 0.4 ? [15 - 75 * k, 0, 0] : [-15 + 50 * (k - 0.4), 9 * sin((k - 0.4) / 0.6 * PI), 40 - 50 * (k - 0.4)]; }, b = abs(sin(u * 2 * PI)) * 2; const o = { hN: [9, LOW + 1, 11], hF: t === 3 ? [7, LOW, -4] : [-6, 40, -6], fN: s(u), fF: s(u + 0.5) }; return t === 1 ? m(1, { ...o, hip: [0, 29 + b], lean: 16, bow: -4, hF: [10, LOW + 1, 2] }) : m(t, { ...o, hip: [-4, 23 + b], lean: t === 2 ? 48 : 42, bow: -26, }); };
const stoopP = (t, k = 0) => (t === 1 ? m(1, { hip: [-1 - k, 28 - k], lean: 14, bow: -2, hN: [9, LOW + 1, 11], hF: [10, LOW + 1, 2], fN: [6, 0, 0], fF: [-9, 0, 0] }) : m(t, { hip: [-6 - k * 2, 21 - k], lean: t === 2 ? 46 : 40, bow: -24, hN: [9, LOW + 1, 11], hF: t === 3 ? [7, LOW, -4] : [2, 26, -4], fN: [6, 0, 0], fF: [-12, 1, 16] }));
const heaveP = (t, h) => (t === 1 ? m(1, { hip: [0, 46 + (h - 62) * 1.2], lean: -2, bow: -26, hN: [4, h, 9], hF: [-3, h, 2], fN: [4, 15, 20], fF: [-5, 18, 40] }) : m(t, { hip: [-1, t === 2 ? 26 : 29], lean: -6, bow: -34, hN: [6, h, 11], hF: [1, h, t === 3 ? -5 : 0], fN: [7, 0, 0], fF: [-7, 0, 0] }));
const free = (t, o = {}) => m(t, { hip: [0, 28.6], lean: t === 2 ? 18 : 6, bow: t === 2 ? 4 : 12, fN: [3, 0, 0], fF: [-3, 0, 0], hN: [8, t === 1 ? 27 : 33, 8], hF: [8, t === 1 ? 26 : 32, 0], ...o });   // (his hands together before him)
const runP = (t, i, n = 6) => { const u = i / n, s = (q) => { const k = ((q % 1) + 1) % 1; return k < 0.4 ? [12 - 60 * k, 0, 0] : [-12 + 40 * (k - 0.4), 10 * sin((k - 0.4) / 0.6 * PI), 40 - 50 * (k - 0.4)]; }; return m(t, { hip: [0, 27.4 + 2 * abs(sin(u * 2 * PI))], lean: 18, bow: 4, fN: s(u), fF: s(u + 0.5), hN: [9 * -cos(u * 2 * PI) + 4, 32, 11], hF: [9 * cos(u * 2 * PI) + 4, 32, -6] }); };
function men() {
  const C = {}; for (const t of [0, 1, 2, 3]) { const n = 'm' + t, U = (k, o) => under(t, POLE + k, o);
    C[n + 'hold'] = clip([[U(0), 16], [U(-0.7, { bow: U(0).bow + 4 }), 16], [U(-1.2), 14], [U(-0.4, { bow: U(0).bow - 3 }), 14]], { loop: 1 });
    C[n + 'walk'] = clip(Array.from({ length: 8 }, (_, i) => [walkP(t, i), 6]), { loop: 1 });
    // one of them is gone from under it, and here it comes: down at the knee, and his head on one side
    const D = (k, o) => t === 1 ? under(1, POLE - 6, { fN: [5, 0, 0], fF: [-4, 0, 0], ...o }) : { ...U(-6 - k), lean: U(0).lean + (t === 3 ? 4 : 9), bow: U(0).bow - (t === 3 ? 4 : 9), fN: [8, 0, 0], fF: [-14, 1, 20], ...o };
    C[n + 'dip'] = clip([[D(0), 7], [D(1.4), 6], [D(0.4), 7], [D(1), 6]], { loop: 1 });
    C[n + 'stoop'] = clip([[stoopP(t), 7], [stoopP(t, 1.4), 7]], { loop: 1 });
    C[n + 'rush'] = clip(Array.from({ length: 6 }, (_, i) => [rushP(t, i), 2]), { loop: 1 });
    C[n + 'heave'] = clip([[t === 1 ? under(1, POLE - 8) : heaveP(t, 44), 10], [heaveP(t, 56), 5], [heaveP(t, HIGH), 5, 1, '', 'up'], [heaveP(t, HIGH - 1), 5]]);
    C[n + 'lift'] = clip([[m(t, { hip: [-5, t === 1 ? 20 : 15], lean: 34, bow: -10, hN: [9, 7, 10], hF: [6, 7, 0], fN: [6, 0, 0], fF: [-10, 1, 22] }), 8], [stoopP(t), 8], [U(-9), 7]]);   // (up off the floor; and, backward, set down)
    C[n + 'stand'] = clip([[free(t), 26], [free(t, { hip: [0, 28], bow: free(t).bow + 3 }), 26]], { loop: 1 });
    C[n + 'run'] = clip(Array.from({ length: 6 }, (_, i) => [runP(t, i), 4]), { loop: 1 });
    C[n + 'kneel'] = clip([[free(t, { hip: [-1, 22], bow: 24, fN: [6, 0, 0], fF: [-8, 1, 20] }), 5], [m(t, { hip: [-3, 15], lean: 12, bow: 34, fN: [9, 0, 0], fF: [-14, 1, 60], hN: [8, 22, 7], hF: [8, 21, 0] }), 7, 1, '', 'down']]);
    // the end of him: down, and there is nothing in the robe
    C[n + 'fold'] = clip([[m(t, { hip: [-3, 13], lean: 26, bow: 44, fN: [9, 0, 0], fF: [-14, 1, 60], hN: [10, 12, 7], hF: [10, 11, 0] }), 9], [m(t, { hip: [-3, 13], lean: 50, bow: 40, down: 1, fN: [8, 0, 0], fF: [-14, 0, 70], hN: [16, 4, 8], hF: [16, 4, 0] }), 9], [m(t, { hip: [-4, 9.6], lean: 78, bow: 14, down: 1, fN: [-12, 0, 80], fF: [-16, 0, 80], hN: [22, 2, 9], hF: [20, 2, -6], grip: 0 }), 10, 1, '', 'still']]);
    if (t === 3) continue;
    for (const w of ['stand', 'kneel', 'run', 'fold']) C['d' + t + w] = { ...C[n + w], p: C[n + w].p.map((q) => ({ ...q, far: 1 })) };
    // knocked out from under it, over on his back, and up again and after them
    C[n + 'fall'] = clip([[m(t, { hip: [-5, 27], lean: -20, bow: -30, hN: [10, 52, 12], hF: [-12, 50, -6], fN: [8, 2, -20], fF: [0, 0, 0], grip: 0 }), 4], [m(t, { hip: [-12, 19], lean: -48, bow: -30, hN: [-4, 46, 14], hF: [-26, 40, -6], fN: [6, 12, -40], fF: [0, 5, -30], grip: 0, down: 1 }), 5], [m(t, { hip: [-18, 12], lean: -78, bow: -10, hN: [-28, 24, 14], hF: [-36, 20, -8], fN: [4, 20, -60], fF: [-2, 12, -50], grip: 0, down: 1 }), 5, 1, '', 'thud'], [m(t, { hip: [-19, 9.4], lean: -88, bow: 6, hN: [-24, 3, 14], hF: [-44, 3, -8], fN: [8, 1, -60], fF: [4, 6, -40], grip: 0, down: 1 }), 8]]);
    C[n + 'lie'] = clip([[m(t, { hip: [-19, 9.4], lean: -88, bow: 6, hN: [-24, 3, 14], hF: [-44, 3, -8], fN: [8, 1, -60], fF: [4, 3, -40], grip: 0, down: 1 }), 20], [m(t, { hip: [-19, 9.4], lean: -84, bow: 22, hN: [-22, 14, 14], hF: [-44, 3, -8], fN: [8, 1, -60], fF: [2, 8, -40], grip: 0, down: 1 }), 14]], { loop: 1 });
    C[n + 'up'] = clip([[m(t, { hip: [-14, 11], lean: -40, bow: 10, hN: [-26, 3, 14], hF: [-32, 3, -8], fN: [6, 0, 0], fF: [-2, 0, 0], grip: 0, down: 1 }), 8], [m(t, { hip: [-8, 14], lean: 24, bow: 10, hN: [6, 4, 12], hF: [2, 6, -6], fN: [6, 0, 0], fF: [-14, 1, 50], grip: 0 }), 8], [free(t, { hip: [-2, 24], lean: 22 }), 7]]);
    C[n + 'push'] = clip([[m(t, { hip: [-6, 25], lean: 26, bow: -6, hN: [15, 40, 10], hF: [15, 34, 0], fN: [4, 0, 0], fF: [-14, 1, 24], grip: 0 }), 12], [m(t, { hip: [-5, 24], lean: 28, bow: 10, hN: [15, 38, 10], hF: [15, 33, 0], fN: [4, 0, 0], fF: [-14, 1, 24], grip: 0 }), 12]], { loop: 1 });
    C[n + 'pin'] = clip([[m(t, { hip: [-22, 9.4], lean: 86, bow: -40, hN: [16, 12, 12], hF: [14, 3, -4], fN: [-34, 0, 80], fF: [-36, 0, 80], grip: 0, down: 1 }), 9], [m(t, { hip: [-22, 9.4], lean: 86, bow: -30, hN: [18, 3, 12], hF: [14, 14, -4], fN: [-34, 0, 80], fF: [-36, 0, 80], grip: 0, down: 1 }), 9]], { loop: 1 });
    C[n + 'mop'] = clip([[free(t, { lean: 12, hN: [7, t === 1 ? 40 : 50, 9], bow: 24 }), 12], [free(t, { lean: 12, hN: [3, t === 1 ? 42 : 53, 9], bow: 20 }), 10]], { loop: 1 });
  }
  return C;
}

// ---------------------------------------------------------------- the bier: its own height is nothing here (h = 0 is its poles at the picture's foot line), but where it is on the floor it is stood there
const b = (o) => ({ ...BIER, h: POLE, ...o });
export const TILT = [-9, -6, -3, 0, 3, 6, 9], SWAY = [-7, 0, 7], RAISE = [0, 14, 32, 52, 72, 84, 90, 96, 106, 120, 134, 146];
const stood = (a) => { const s = a * PI / 180, L = -93; return b({ pall: a < 20 ? 1 : 0, up: a < 20 ? 0 : a, crown: a < 20 ? 1 : a < 40 ? 2 : a < 60 ? 3 : a < 110 ? 4 : 0, stubs: a < 20 ? 1 : 0, crook: 1, tilt: -a, x: -L * cos(s) + 2, h: 2.8 * abs(cos(s)) - L * sin(s) + 0.4 + max(0, -(21 * sin(s) + 40 * cos(s))) }); };   // (turned up on its butts: they stay where they are, at nothing, and all of it goes round them)
function biers() {
  const C = {}, one = (q, d = 6) => clip([[q, d]]); TILT.forEach((t, i) => { C['bier' + i] = one(b({ tilt: t })); }); C.sway0 = one(b({ sway: SWAY[0] })); C.sway2 = one(b({ sway: SWAY[2] }));
  C.bang = clip([[b({ lid: 2.4 }), 4], [b({ lid: 5 }), 5, 1, '', 'up'], [b({ lid: 1.4 }), 4]]);
  C.plain = one(b({ pall: 0, crown: 0, stubs: 0, crook: 0 })); C.bare = one(b({ open: 1, pall: 0, crown: 0, stubs: 0 })); C.bareup = one(b({ open: 1, pall: 0, crown: 0, stubs: 0, tilt: -4 })); C.baredn = one(b({ open: 1, pall: 0, crown: 0, stubs: 0, tilt: 4 })); for (let i = 0; i < 5; i++) C['shut' + i] = one(b({ pall: 0, crown: 0, lit: i, crook: 1 }));
  RAISE.forEach((a, i) => { C['up' + i] = one(stood(a)); });
  // his arm. It goes up, it looks about it, it has heard something, and it comes down flat
  const A = (lid, wr, d, c, o = {}) => b({ h: 40, tilt: 3, lid, arm: { wr, d, c, ...o } }), O = [0.2, -1, 0.5], sl = [[[112, 150], [138, 128], [146, 96], [142, 58], [132, 20]], 7];
  // (it goes up, and feels about; and then back over his own shoulder, open, and there it stays, shaking, long enough for anybody)
  const BK = (o) => A(17, [34, 142, 14], [-0.56, -0.82], 0, { n: -1, up: [-0.8, -0.3, 0.4], ...o });
  C.arm = clip([[A(6, [74, 80, 12], [0.8, 0.5], 0.5, { up: [0.8, 0.6, 0.6] }), 7], [A(13, [70, 108], [0.5, -0.9], 0.5), 6], [A(17, [86, 134], [0.5, -0.8], 0.1), 8, 1, '', 'high'], [A(15, [102, 118], [0.95, 0.2], 0.3), 9], [A(16, [74, 138], [0, -1], 0.2), 5], [BK(), 6, 1, '', 'set'], [BK({ wr: [31, 140, 14], c: 0.06 }), 4], [BK({ wr: [29, 141, 14] }), 4], [BK({ wr: [31, 140, 14], c: 0.06 }), 4], [A(17, [96, 132, 18], [0.6, -0.6], 0, { up: O, n: 1 }), 2], [A(16, [122, 96, 18], [0.9, 0.5], 0, { up: O, n: 1 }), 2], [{ ...A(13, [116, 26, 20], [0.7, 0.72], 0, { up: O, n: 1 }), smear: [sl] }, 3, 1, '', 'slap'], [A(13, [115, 21, 20], [0.95, 0.3], 0.05, { up: O, n: 1 }), 12], [A(13, [110, 48, 18], [0.5, 0.86], 0.4, { up: O }), 8], [A(12, [94, 92, 14], [0.8, 0.3], 0.6, { up: [-0.2, -1, 0.4] }), 7], [A(6, [74, 80, 12], [0.8, 0.5], 0.7, { up: [0.8, 0.6, 0.6] }), 6]]);
  // wheeled about: the first half of it, toward the eye; the other half is this over again, the other way round
  [34, 58, 80].forEach((y, i) => { C['wheel' + i] = one(b({ yaw: y })); C['bwheel' + i] = one(b({ yaw: y, open: 1, pall: 0, crown: 0, stubs: 0 })); });
  return C;
}

// ---------------------------------------------------------------- the king
const K = (o) => ({ ...KING, ...o });
const LID = [36, 74, 88, 48, -14];   // stood before him on its foot
export const REST = K({ hip: [0, 61], turn: 22, hN: [30, 66, 20], sc: [70, 30], hF: [26, 70, -16], lid: LID });
// the mantle and the beard: two hanging lines, run off where he has them from; the ground goes by under him at `go` px a tick
function line(n, len, a, o) { return Array.from({ length: n + 1 }, (_, i) => [a[0] + (o[0] || 0) * i, a[1] - len * i]); }
function hang(c, go) {
  const n = c.p.length, T = []; c.p.forEach((q, i) => { const nx = c.p[(i + 1) % n], end = !c.loop && i === n - 1; for (let k = 0; k < c.d[i]; k++) T.push({ q: end ? q : mix(q, nx, k / c.d[i]), i, mark: !k }); });
  const v = (t) => (Array.isArray(go) ? go[T[t].i] ?? 0 : go), N = 5, LM = 23.5, NB = 3, LB = 11; let M = null, MO, B = null, BO;
  for (let r = 0; r < (c.loop ? 5 : 2); r++) for (let t = (r === 0 && !c.loop ? -40 : 0); t < T.length; t++) { if (!c.loop && r === 1) break; const q = T[max(0, t)].q, S = solveKing(q), a0 = S.che.at(-11, 28, 0), a = [a0[0], -a0[1]], J = S.hd.at(8.6, -11.4 - q.jaw, 0), j = [J[0], -J[1]], V = t < 0 ? 0 : v(t); if (!M) { M = line(N, LM, a, [-2]); MO = M.map((x) => [...x]); B = line(NB, LB, j, [0]); BO = B.map((x) => [...x]); }
    const run = (P, O, a, l, damp, g, wall) => { for (let i = 1; i < P.length; i++) { const p = P[i], o = O[i], d = [(p[0] - o[0]) * damp, (p[1] - o[1]) * damp]; O[i] = [p[0] - V, p[1]]; P[i] = [p[0] + max(-7, min(7, d[0])) - V, p[1] + max(-7, min(7, d[1])) - g]; } P[0] = [...a]; for (let k = 0; k < 14; k++) { for (let i = 0; i + 1 < P.length; i++) { const x = P[i], y = P[i + 1], ex = y[0] - x[0], ey = y[1] - x[1], D = hypot(ex, ey) || 0.01, f = (D - l) / D, w = i ? 0.5 : 0; x[0] += ex * f * w; x[1] += ey * f * w; y[0] -= ex * f * (1 - w); y[1] -= ey * f * (1 - w); } for (let i = 1; i < P.length; i++) wall(P[i], i, O[i]); } };
    run(M, MO, a, LM, 0.9, 0.42, (p, i, o) => { const h = p[1], hb = q.hip[0] - 13, back = h > q.hip[1] ? hb + (a[0] - hb) * min(1, (h - q.hip[1]) / max(10, a[1] - q.hip[1])) - 2 : min(hb, min(q.fN[0], q.fF[0]) * (1 - h / q.hip[1]) + hb * (h / q.hip[1]) - 6); if (p[0] > back) p[0] = back; if (p[1] < 2) { p[1] = 2; o[0] += (p[0] - o[0]) * 0.3; } });
    for (let i = 1; i < M.length; i++) { const lo = M[i][1] < 9; if (M[i][1] > M[i - 1][1] - 1 && !(q.fling)) M[i][1] = max(2, M[i - 1][1] - 1); if (lo && M[i][0] > M[i - 1][0] - 9) M[i][0] = M[i - 1][0] - 9; }
    run(B, BO, j, LB, 0.88, 0.4, (p) => { const c0 = S.che.at(12, 20, 0), c1 = S.pel.at(11, 4, 0), h = -c0[1], h1 = -c1[1], u = max(0, min(1, (h - p[1]) / max(8, h - h1))), x = c0[0] + (c1[0] - c0[0]) * u + 4; if (p[0] < x) p[0] = x; });
    if (t >= 0 && T[t].mark && (!c.loop || r === 4)) { const o = c.p[T[t].i]; if (!o.mt) o.mt = M.map((x) => x.map((z) => round(z * 2) / 2)); if (!o.bd) o.bd = B.map((x) => [round((x[0] - j[0]) * 2) / 2, round((x[1] - j[1]) * 2) / 2]); } }
  return c;
}
const k = (o) => K({ ...REST, mt: null, bd: null, ...o }), kc = (L, o = {}) => clip(L, { ...o, king: 1 });
// flat out, stiff: his hands crossed on his breast, as he was laid
const LAID = { hip: [0, 64], lean: 0, bend: 0, bow: 2, turn: 24, hN: [13, 92, 13], hF: [13, 97, 2], cN: 0.25, cF: 0.25, fN: [2, 0, 0], fF: [-2, 0, 0], sc: [80, 52, 4], lid: null, low: 0, mt: [[-12, 92], [-15, 68], [-15, 44], [-15, 20], [-15, -2]], bd: [[0, 0], [1, -10], [1, -20], [0, -30]] };
export const PLANK = K({ ...LAID, cloak: 0, crown: 0 });
const pl = (a, o = {}) => ({ ...PLANK, ang: a, ...o }), fw = (a, o = {}) => ({ ...K(LAID), ang: a, piv: a > 0 ? 13 : -4, crown: 2, ...o });
export const STRIDE = 54;
function kings() {
  const C = {}, s = (o) => k(o);
  C.idle = kc([[s({}), 16], [s({ br: 0.8, bow: 14 }), 14], [s({ br: 1.2, hip: [0, 61.6], bow: 13, turn: 16 }), 16], [s({ br: 0.4, turn: 12, bow: 10 }), 18], [s({ hip: [0, 60.6], bow: 14 }), 14]], { loop: 1 });
  // his walk: the lid goes out before him, and is put down, and he goes up to it
  { const W = []; for (let i = 0; i < 8; i++) { const u = i / 8, f = (q) => { const t = ((q % 1) + 1) % 1; if (t < 0.625) return [STRIDE * 0.3125 - STRIDE * t, 0, t > 0.5 ? (t - 0.5) * 150 : 0]; const g = (t - 0.625) / 0.375; return [STRIDE * (-0.3125 + 0.625 * g), 8 * sin(g * PI), 18 * (1 - g) - 16 * sin(g * PI)]; }, lx = u < 0.625 ? 44 - STRIDE * u : 44 - STRIDE * 0.625 + (STRIDE * 0.625) * ((u - 0.625) / 0.375), up = u < 0.625 ? 0 : 9 * sin((u - 0.625) / 0.375 * PI), a = f(u + 0.1), z = f(u + 0.6), dip = 1.6 * cos((u + 0.1) * 4 * PI);
      W.push([s({ hip: [0, 60 - dip], lean: 11 + (u < 0.3 ? 3 : 0), bow: 14 - dip, fN: a, fF: z, hF: [lx - 10, 72 + up, -16], lid: [lx, 74 + up, 88 - up * 0.4, 48, -14], hN: [28 + 3 * sin(u * 2 * PI), 64 - dip, 20], sc: [68 + 4 * sin(u * 2 * PI), 30] }), 7]); } C.walk = kc(W, { loop: 1, go: STRIDE / 56 }); }
  C.turn = kc([[s({ yaw: 34, lid: [22, 76, 88, 30, -14], hF: [16, 74, -14] }), 6], [s({ yaw: 74, hip: [0, 60], turn: 0, fN: [6, 0, 0, 4], fF: [-5, 3, 0, -4], lid: [2, 80, 90, 4, -22], hF: [-4, 80, -22], hN: [16, 66, 26], sc: [82, 30] }), 6, 1, '', 'half'], [s({ yaw: 34, lid: [24, 78, 88, 34, -14], hF: [18, 74, -14] }), 6], [s({}), 5]]);
  const BACK = [-10, 78, 82, 34, -18], ha = [-14, 74, -20];
  // the sceptre, over the top: both his shoulders go into it, and it stays where it lands
  C.smiteWind = kc([[s({ hip: [-4, 58], lean: 0, bend: 0, hN: [6, 98, 22], sc: [112, 26], lid: [14, 76, 86, 40, -16], hF: [4, 74, -16] }), 8], [s({ hip: [-9, 60], lean: -10, bend: -10, twist: 14, bow: 2, hN: [-14, 130, 16], sc: [142, 24], lid: BACK, hF: ha, fN: [16, 6, -14], fF: [-14, 0, 0], coin: 1 }), 8, 2, 'out']]);
  C.smiteHold = kc([[s({ hip: [-10, 59], lean: -12, bend: -11, twist: 16, bow: 0, hN: [-17, 130, 16], sc: [148, 24], lid: BACK, hF: ha, fN: [17, 8, -16], fF: [-14, 0, 0], coin: 1 }), 5], [s({ hip: [-10, 60], lean: -11, bend: -11, twist: 16, bow: 0, hN: [-16, 131, 16], sc: [145, 24], lid: BACK, hF: ha, fN: [17, 7, -16], fF: [-14, 0, 0] }), 5]], { loop: 1 });
  const S1 = s({ hip: [4, 58], lean: 10, bend: 8, bow: 10, hN: [38, 122, 18], sc: [64, 24], lid: BACK, hF: ha, fN: [28, 2, -6], fF: [-14, 0, 0], smear: [[[-66, 150], [-30, 190], [18, 200], [58, 190], [74, 178]].map((q) => q) && [[-60, 160], [-28, 190], [14, 198], [50, 188], [68, 176]], 7] ? [[[[-60, 160], [-28, 190], [14, 198], [50, 188], [68, 176]], 7]] : null });
  const S2 = s({ hip: [13, 48], lean: 34, bend: 20, bow: 4, hN: [58, 40, 18], sc: [-22, 24], lid: [-4, 72, 70, 34, -20], hF: [-4, 68, -20], fN: [30, 0, 0], fF: [-20, 1, 24], smear: [[[[70, 176], [102, 150], [126, 112], [136, 70], [134, 34]], 8]] });
  C.smite = kc([[S1, 2], [S2, 4, 1, '', 'stroke'], [s({ ...S2, smear: null, hip: [13, 46], hN: [58, 37, 18], sc: [-20, 24] }), 10], [s({ hip: [9, 51], lean: 26, bend: 14, bow: 6, hN: [48, 50, 18], sc: [-8, 26], lid: [6, 74, 78, 38, -18], hF: [4, 70, -18], fN: [26, 0, 0], fF: [-17, 0, 10] }), 9], [s({ hip: [3, 58], lean: 14, bend: 8, hN: [36, 60, 20], sc: [34, 28], lid: [24, 74, 86, 44, -16], hF: [16, 70, -16], fN: [16, 0, 0], fF: [-13, 0, 0] }), 8], [s({}), 7]]);
  // and round, along the floor: he goes down on his knee to it
  const LB = [24, 76, 86, 40, -18], lh = [16, 72, -18];
  C.lowWind = kc([[s({ hip: [-4, 54], lean: 14, hN: [6, 56, 26], sc: [150, 26, 20], lid: LB, hF: lh }), 8], [s({ hip: [-10, 44], lean: 22, bend: 12, twist: 22, bow: -4, hN: [-34, 48, 24], sc: [186, 22, 6], lid: LB, hF: lh, fN: [12, 0, 0], fF: [-20, 1, 26], coin: 1 }), 8, 2, 'out']]);
  C.lowHold = kc([[s({ hip: [-11, 43], lean: 23, bend: 12, twist: 24, bow: -5, hN: [-37, 48, 24], sc: [189, 22, 6], lid: LB, hF: lh, fN: [12, 0, 0], fF: [-20, 1, 26], coin: 1 }), 5], [s({ hip: [-11, 44], lean: 22, bend: 12, twist: 23, bow: -5, hN: [-36, 49, 24], sc: [187, 22, 6], lid: LB, hF: lh, fN: [12, 0, 0], fF: [-20, 1, 26] }), 5]], { loop: 1 });
  C.low = kc([[s({ hip: [-2, 42], lean: 30, bend: 14, twist: 6, bow: 0, hN: [0, 36, 34], sc: [-60, 40, 58], lid: BACK, hF: ha, fN: [18, 0, 0], fF: [-20, 1, 30], smear: [[[[-104, 40], [-84, 20], [-50, 9], [-12, 6], [14, 8]], 7]] }), 2], [s({ hip: [8, 41], lean: 34, bend: 18, bow: -2, hN: [50, 32, 26], sc: [-15, 24], lid: BACK, hF: ha, fN: [28, 0, 0], fF: [-20, 1, 34], smear: [[[[14, 8], [44, 4], [78, 3], [104, 5], [120, 9]], 7]] }), 4, 1, '', 'stroke'], [s({ hip: [9, 42], lean: 32, bend: 16, twist: -14, bow: 0, hN: [56, 44, 14], sc: [14, 24], lid: BACK, hF: ha, fN: [28, 0, 0], fF: [-20, 1, 32] }), 10], [s({ hip: [4, 53], lean: 20, bend: 10, hN: [40, 58, 18], sc: [44, 28], lid: [14, 74, 84, 40, -16], hF: [8, 70, -16], fN: [18, 0, 0], fF: [-14, 0, 0] }), 9], [s({}), 8]]);
  // the lid before him, and he behind it: a crown, and four fingers
  const GL = [30, 73, 90, 62, 26], gd = (o) => s({ hip: [-12, 46], lean: 10, bend: 6, bow: 4, turn: 10, hN: [2, 70, 14], sc: [84, 12, 6], hF: [8, 74, -10], lid: GL, fN: [-2, 0, 0], fF: [-24, 0, 0], ...o });
  C.guard = kc([[s({ hip: [-4, 56], lid: [38, 80, 86, 56, 10], hF: [26, 76, 4], hN: [14, 70, 20], sc: [80, 22] }), 5], [gd({}), 6, 1, '', 'shut'], [gd({ hip: [-12, 45] }), 22], [gd({ hip: [-11, 58], bow: -4, turn: 26 }), 8], [gd({ hip: [-11, 59], bow: -2, turn: 34 }), 20], [gd({}), 7], [gd({ hip: [-12, 45] }), 16]]);
  C.unguard = kc([[s({ hip: [-4, 54], lid: [36, 78, 86, 56, 6], hF: [24, 74, 0], hN: [18, 68, 20], sc: [76, 26] }), 7], [s({}), 8]]);
  // it is struck out of his hands
  const RL = (o) => s({ hip: [-14, 45], lean: 14, bend: 18, bow: 22, hN: [26, 42, 24], sc: [84, 41], hF: [16, 40, -16], cF: 0.2, lid: null, fN: [6, 0, 0], fF: [-28, 0, 0], cr: [4, -6], jaw: 3, ...o });
  // (and how he comes by it again: it is lying at his feet, and he stamps on the end of it)
  const HEFT = [[s({ hip: [-4, 61], lean: -2, bend: 0, bow: 12, hN: [22, 72, 20], sc: [74, 30], lid: null, hF: [26, 88, -10], cF: 0.15, fN: [14, 15, -12], fF: [-10, 0, 0] }), 8, 2, 'io'], [s({ hip: [2, 57], lean: 12, bow: 12, hN: [26, 60, 20], lid: [66, 26, 17, 70, 4], hF: [34, 72, -10], cF: 0.15, fN: [13, 0, 0], fF: [-13, 0, 0] }), 3, 1, '', 'up'], [s({ hip: [2, 58], lean: 10, bow: 10, lid: [56, 52, 42, 64, -4], hF: [36, 76, -14], cF: 0.4, fN: [13, 0, 0], fF: [-13, 0, 0] }), 4], [s({ hip: [0, 60], lean: 8, lid: [44, 72, 70, 54, -10], hF: [30, 74, -16] }), 5, 1, '', 'caught'], [s({}), 7]];
  C.reel = kc([[s({ hip: [-14, 56], lean: -16, bend: -12, bow: -18, hN: [14, 106, 22], sc: [124, 30], hF: [14, 112, -18], cF: 0.1, lid: null, fN: [6, 6, -10], fF: [-22, 0, 0], jaw: 4 }), 6], [s({ hip: [-20, 50], lean: -20, bend: -10, bow: -10, hN: [-2, 86, 26], sc: [152, 30], hF: [4, 118, -20], cF: 0.1, lid: null, fN: [2, 0, 0], fF: [-32, 0, 0], cr: [3, -5], jaw: 5 }), 7, 1, '', 'down'], [RL({ hip: [-14, 46], lean: 12, bend: 16, bow: 20, jaw: 2 }), 14, 2, 'io'], [RL({}), 30], [RL({ hip: [-14, 46], lean: 12, bend: 16, bow: 20, turn: 40, jaw: 2 }), 26], [s({ hip: [-8, 55], lean: 6, bow: 10, hN: [24, 58, 22], sc: [80, 40], hF: [10, 116, -8], cF: 0.4, lid: null, fN: [6, 0, 0], fF: [-20, 0, 0] }), 11], ...HEFT]);
  // the sceptre up, and the foot of it down: everybody kneels
  C.bidWind = kc([[s({ hip: [0, 62], lean: 2, bend: 0, bow: 4, hN: [28, 84, 20], sc: [90, 46] }), 8], [s({ hip: [0, 64], lean: -2, bend: -4, bow: -4, turn: 30, hN: [26, 104, 20], sc: [90, 46], coin: 1 }), 8, 2, 'out']]);
  C.bidHold = kc([[s({ hip: [0, 64], lean: -2, bend: -4, bow: -4, turn: 30, hN: [26, 104, 20], sc: [90, 46], coin: 1 }), 6], [s({ hip: [0, 64], lean: -2, bend: -4, bow: -5, turn: 30, hN: [26, 105, 20], sc: [90, 46] }), 6]], { loop: 1 });
  C.bid = kc([[s({ hip: [2, 58], lean: 10, bend: 8, bow: 10, turn: 30, hN: [30, 50, 20], sc: [90, 46], coin: 1 }), 3, 1, '', 'thump'], [s({ hip: [2, 57], lean: 10, bend: 8, bow: 12, turn: 30, hN: [30, 49, 20], sc: [90, 46] }), 26], [s({}), 9]]);
  // the men are to bring it up again: he beats on the floor with the lid
  C.call = kc([[s({ hip: [0, 62], lid: [36, 90, 88, 48, -14], hF: [26, 86, -16], bow: 0 }), 8], [s({ hip: [2, 58], lean: 12, bow: 14 }), 3, 1, '', 'one'], [s({ hip: [2, 58], lean: 12, bow: 14 }), 6], [s({ hip: [0, 62], lid: [36, 90, 88, 48, -14], hF: [26, 86, -16], bow: 0 }), 8], [s({ hip: [2, 58], lean: 12, bow: 14 }), 3, 1, '', 'two'], [s({ hip: [0, 62], turn: 50, bow: 0, hN: [34, 104, 16], sc: [60, 26] }), 24], [s({}), 8]]);
  // he is so tired. The lid goes down flat, and he goes down flat on it
  C.layWind = kc([[s({ hip: [2, 60], lid: [52, 66, 66, 60, 0], hF: [32, 78, -10], hN: [22, 72, 20], sc: [74, 30] }), 7], [s({ hip: [4, 58], lean: 16, lid: [68, 28, 20, 70, 4], hF: [40, 62, -10], cF: 0.2, hN: [24, 62, 20], sc: [70, 30] }), 5], [s({ hip: [0, 63], lean: 2, bend: 0, lid: null, hN: [18, 86, 16], hF: [20, 92, -10], cF: 0.2, sc: [92, 50] }), 9, 1, '', 'down']]);
  C.layHold = kc([[fw(-6), 7], [fw(-8), 6], [fw(-3), 6], [fw(3), 6], [fw(-2), 6], [fw(-7), 6]]);
  C.lay = kc([[fw(12), 3], [fw(30), 3], [fw(56), 2], [fw(79), 5, 1, '', 'slam'], [fw(76), 3], [fw(79), 6]]);
  C.sleep = kc([[fw(79), 22], [fw(79, { br: 1.4 }), 22]], { loop: 1 });
  C.wake = kc([[fw(74), 5], [fw(58), 5], [fw(36), 5], [fw(14), 5], [fw(-4), 6], ...HEFT]);
  // out of the bier, the way he went in; and the pall, and the lid, and the thing to hit people with
  // (the pall is hanging over the side of it, and he picks that up; his crown comes down, and he puts up a hand for it; and then the lid)
  C.rise = kc([[pl(-80), 14, 1, '', 'lain'], [pl(-66), 4], [pl(-48), 4], [pl(-30), 4], [pl(-13), 4], [pl(3), 5, 1, '', 'stood'], [pl(-2), 5], [pl(0), 22], [s({ hip: [0, 63], lean: 2, bend: 2, bow: 14, turn: 30, hN: [22, 72, 22], sc: [84, 40], hF: [18, 80, -12], cF: 0.2, lid: null, crown: 0, cloak: 0 }), 12, 2, 'io'], [s({ hip: [0, 60], lean: 18, bend: 14, bow: 26, hN: [22, 56, 24], sc: [84, 40], hF: [36, 44, 6], cF: 0.5, lid: null, crown: 0, cloak: 0 }), 12, 2, 'io', 'reach'], [s({ hip: [0, 61], lean: 2, bend: 2, bow: 4, hN: [24, 66, 22], sc: [80, 34], hF: [-6, 112, -10], cF: 0.6, lid: null, crown: 0, mt: [[-10, 96], [-32, 106], [-55, 104], [-75, 90], [-86, 70]] }), 7, 1, '', 'flung'], [s({ hip: [0, 62], lean: 0, bend: 0, bow: -4, turn: 30, hN: [24, 66, 22], sc: [78, 32], hF: [16, 122, -8], cF: 0.1, lid: null, crown: 0 }), 12, 2, 'io', 'look'], [s({ hip: [0, 60], lean: 0, bend: 0, bow: 6, hN: [24, 66, 22], sc: [78, 32], hF: [8, 117, -8], cF: 0.4, lid: null, crown: 1, cr: [0, 1] }), 12, 1, '', 'crowned'], [s({ hip: [0, 62], lean: 2, bow: -2, hF: [30, 92, -12], cF: 0.1, lid: null }), 8, 1, '', 'ready'], [s({ hip: [0, 56], lean: 12, bow: 16 }), 4, 1, '', 'lidded'], [s({}), 8], [s({ hip: [0, 62], lean: 2, turn: 34, bow: -2 }), 18]]);
  // the end. He puts down what he has in his hands; he takes the crown off; and he goes over backward, stiff, and does not look where
  const e0 = (o) => s({ lid: null, cF: 0.3, hN: [24, 60, 22], sc: [84, 40], hF: [14, 66, -12], ...o }), z = (o) => ({ ...K(LAID), low: 1, crown: 3, ...o });
  C.death = kc([[e0({ hip: [-6, 54], lean: -8, bend: -6, bow: -14, hN: [14, 82, 22], sc: [108, 30], hF: [8, 84, -16], jaw: 4 }), 8, 1, '', 'struck'], [e0({ hip: [-4, 50], lean: 22, bend: 18, bow: 26, hN: [32, 46, 22], sc: [86, 45], hF: [26, 48, 8], fN: [10, 0, 0], fF: [-18, 0, 0] }), 12, 2, 'io', 'bent'], [e0({ hip: [-4, 50], lean: 24, bend: 18, bow: 28, hN: [32, 46, 22], sc: [86, 45], hF: [26, 48, 8], fN: [10, 0, 0], fF: [-18, 0, 0] }), 26], [e0({ hip: [0, 60], lean: 6, bend: 4, bow: 8, turn: 40 }), 14, 3, 'io', 'look'], [e0({ hip: [0, 61], lean: 4, bend: 2, bow: 4, turn: 50 }), 26], [e0({ hip: [0, 62], lean: 0, bend: 0, bow: 8, hF: [10, 116, -6] }), 12, 2, 'io'], [z({ bow: 16 }), 16, 2, 'io', 'off'], [z({ bow: 6 }), 30], [z({ ang: -8 }), 8], [z({ ang: -26 }), 5], [z({ ang: -52 }), 4], [z({ ang: -80 }), 4, 1, '', 'in'], [z({ ang: -80 }), 6]]);
  return C;
}
export const clips = () => ({ one: { ...men(), ...biers() }, two: kings() });
void cos; void REST;

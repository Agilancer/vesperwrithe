// The Marionette (the Household), remade from scratch. A wooden puppet as tall as a man, hung from a control cross
// that floats over it in a hand nobody sees: lacquered limbs on big ball joints, one leg and one arm painted wine and
// the others bone, a quartered patchwork tunic with brass buttons, a long nose and a painted grin. It dangles: its toes
// only brush the floor, its wrists and a knee are held up by the strings and everything else hangs. The rag at its hip
// is cloth the game hangs on it (src/foes/redo/marionette.js).
import { clip, sculpt, smear, arc, ikp, add, dir, mix, grid, R, PAL } from '../_kit.mjs';
import { figure, STEP, LIFT, T, puff, xf, turn, turnPivot, strings } from './_doll.mjs';

const K = { w: 7, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const WOOD = G.birch, WINE = G.wine.concat([G.rose[5]]), BONE = D.bone, BLK = G.black, BRASS = G.brass, BLUE = G.frost, STR = G.black[6], PEG = D.bone, DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const HEAD = grid(['...kkkkk....', '..kkKKkkk...', '.kkK455kkk..', '.kk4555555..', '.k45555555..', '.k455kkk55..', '.k4555wb5555', '.344o5555544', '.344r55555r.', '..34rtrtrtr.', '..334rrrrr..', '...334444...', '....j34.....'].join('\n'),
  { k: BLK[1], K: BLK[3], 3: WOOD[2], 4: WOOD[4], 5: WOOD[5], w: BONE[5], b: BLUE[3], o: G.rose[4], r: G.wine[3], t: BONE[5], j: WOOD[1] });
const LEG = [12, 12, 1.7], LYING = turn(HEAD, 1), LPIV = turnPivot(HEAD, [5, 12], 1);

const base = () => ({ hip: [0, -24], sh: [1, -37], nh: [8, -36], fh: [-7, -30], nf: [3, -2], ff: [-3, -2], head: [0, 0], cross: [1, -72], ca: 0 });
function paint(st, f, p) {
  const { P } = st, j = f.j, X = xf(p);
  // ---- the cross and its strings, behind everything: head, two wrists, the near knee
  const C = p.cross, cd = dir(90 + p.ca), e0 = add(C, cd, 10), e1 = add(C, cd, -10), e2 = add(C, [3, 2]), knee = ikp(X(add(p.hip, [-1, 0])), X(p.nf), LEG[0], LEG[1], p.lb ?? -1).mid;
  st.part((L) => {
    const ln = (a, b, c) => { const A = P(a).map(R), B = P(b).map(R); L.line(A[0], A[1], B[0], B[1], c); if (c === STR) L.line(A[0] + 1, A[1], B[0] + 1, B[1], c); };
    for (const [a, b] of [[e0, e1], [add(C, [-3, -2]), e2]]) { ln(a, b, WOOD[4]); ln(add(a, [0, 1]), add(b, [0, 1]), WOOD[2]); } const c = P(C).map(R); L.rect(c[0] - 1, c[1] - 1, 3, 3, WOOD[3]); L.px(c[0] - 1, c[1] - 1, WOOD[5]);
  });
  const fig = figure(st, p, {
    armR: [BONE, WINE], legR: [WINE, BONE], Rp: WOOD, Bp: PEG, farDim: 3, arm: [8, 8, 1.4], leg: LEG, sep: BLK[0],
    foot(L, k, far) { const q = P(k.end).map(R), W = far ? WOOD.slice(0, 4) : WOOD.slice(2); L.rect(q[0] - 2, q[1], 6, 2, W[1]); L.rect(q[0] - 2, q[1], 5, 1, W[2]); L.px(q[0] + 3, q[1], W[3]); L.px(q[0] + 4, q[1] + 1, W[1]); },
    hand(L, k, far) { const q = P(k.end).map(R), W = far ? WOOD.slice(0, 4) : WOOD.slice(2); L.rect(q[0] - 1, q[1], 3, 4, W[1]); L.rect(q[0] - 1, q[1], 1, 3, W[3]); L.px(q[0] + 2, q[1] + 1, W[2]); L.px(q[0], q[1] + 4, W[1]); },
    torso(L) {   // the tunic, quartered: wine and bone, patched each on the other
      const Q = (q) => P(X(q)), s = p.sh, h = p.hip, m = mix(s, h, 0.5);
      sculpt(L, [add(s, [-4, -1]), add(s, [4, -1]), add(m, [3, 0]), add(h, [4, 2]), add(h, [-4, 2]), add(m, [-3, 0])].map(Q), WINE, { bevel: 2, base: 0.56, contrast: 0.66 });
      L.poly([add(s, [0.5, 0]), add(s, [3, 0]), add(m, [2, 0]), add(m, [0.5, 0])].map(Q), BONE[4]); L.poly([add(m, [-2, 0]), add(m, [0.5, 0]), add(h, [0.5, 1]), add(h, [-3, 1])].map(Q), BONE[3]);
      for (const [c, d, col] of [[mix(s, m, 0.5), [-2, 0], BONE[4]], [mix(m, h, 0.55), [2, 0], G.wine[3]]]) { const q = Q(add(c, d)).map(R); L.rect(q[0] - 1, q[1] - 1, 2, 3, col); L.px(q[0] - 1, q[1] - 2, BLK[1]); L.px(q[0] + 1, q[1] + 2, BLK[1]); }
      for (let t = 0.12; t < 1; t += 0.22) { const q = Q(mix(s, h, t)).map(R); L.px(q[0], q[1], BRASS[6]); L.px(q[0], q[1] + 1, BRASS[3]); }
      for (let x = -4; x <= 4; x += 2) { const q = Q(add(s, [x, -1])).map(R); L.px(q[0], q[1], BONE[5]); L.px(q[0], q[1] + 1, BONE[3]); }
    },
    head(L) { if (p.lie) st.stamp(L, LYING, LPIV, add(X(add(p.sh, [1, 0])), p.head)); else st.stamp(L, HEAD, [5, 12], add(X(add(p.sh, [1, -1])), p.head)); },
  });
  const foot = fig.nl.end;
  if (p.arc) st.part((L) => smear(L, arc(P(X(add(p.hip, [-1, 0]))), 20, p.arc[0], p.arc[1], 12), 5, [WOOD[2], WOOD[4], BONE[4], BONE[5]], { side: 1 }));
  if (p.dust) st.part((L) => { puff(L, P([-p.dust, -1]), 6, j, DUST); puff(L, P([p.dust, -1]), 6, j + 4, DUST); });
  if (f.live) { if (p.stomp) st.hit([-10, -9], [11, -9], 9); else st.hit(X(add(p.hip, [2, 0])), add(foot, [3, 0]), 7); } else st.aim(X([6, -30]));
  const crown = p.lie ? add(X(add(p.sh, [8, -4])), p.head) : add(X(add(p.sh, [1, -13])), p.head);
  const pairs = p.cut ? [e0, e1, C].map((q) => [add(q, [0, 2]), add(q, [1, 8])]) : [[e0, add(fig.na.end, [0, -1])], [C, crown], [e2, add(knee, [0, -2])]].concat(p.limp ? [] : [[e1, add(fig.fa.end, [0, -1])]]);
  return strings(st.done({ anch: { sash: X(add(p.hip, [-4, 0])) } }), st, pairs, STR);
}

const HEAP = { hip: [-2, -4], sh: [5, -8], nh: [13, -3], fh: [-5, -3], nf: [9, -2], ff: [-10, -2], head: [1, 4] };
const lerp = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t);
const toHeap = (p, t) => { for (const k of Object.keys(HEAP)) p[k] = lerp(p[k], HEAP[k], t); p.lie = t > 0.7; if (p.lie) p.head = [0, 2]; return p; };
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const s = T([0, 1, 1, 0, -1, -1], j), tw = j === 4 ? 1 : 0; p.sh = [1 + s, -37]; p.hip = [s * 0.5, -24]; p.head = T([[0, 0], [0, 1], [1, 1], [1, 0], [0, -1], [0, 0]], j); p.nh = [8 + s, -36 - tw * 4]; p.fh = [-3 + s * 0.5, -21]; p.limp = 1; p.ca = s * 4 + tw * 8; p.nf = [3, -2 - tw]; }
  else if (name === 'walk') {   // jerked along: each knee hauled high on its string and let fall
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [0, -24 + b]; p.sh = [2, -37 + b]; p.nf = [2 + 2 * STEP[j], -2 - LIFT[j] * 2.6]; p.ff = [-2 + 2 * STEP[q], -2 - LIFT[q] * 2.6];
    p.nh = [7 - STEP[j] * 2, -35 - LIFT[q]]; p.fh = [-5 + STEP[j] * 2, -31 - LIFT[j]]; p.ca = STEP[j] * 5; p.head = [0, j & 2 ? 1 : 0];
  } else if (name === 'kick') {   // its knee is hauled to its chest and hangs there (held); the string is let go
    const u = T([0.4, 0.8, 1, 0, 0, 0, 0, 0], j), v = T([0, 0, 0, 1, 0.9, 0.4, 0.1, 0], j); p.tilt = -10 * u + 7 * v; p.ca = -16 * u + 14 * v;
    p.nf = T([[4, -12], [1, -17], [-2, -19], [20, -23], [19, -19], [10, -7], [1, -2], [3, -2]], j); p.nh = [8 - 4 * u - 6 * v, -36 - 8 * u + 4 * v]; p.fh = [-7 + 2 * u, -30 - 10 * u]; p.arc = j === 3 ? [40, 100] : null; p.head = [0, v ? 1 : -u];
  } else if (name === 'drop') { toHeap(p, T([0.35, 0.75, 1, 1], j)); p.cross = [1, T([-70, -66, -62, -62], j)]; p.ca = T([6, 14, 20, 20], j); p.dust = j === 2 ? 9 : 0; }
  else if (name === 'up') { toHeap(p, T([0.9, 0.55, 0.2, 0], j)); p.nh = lerp(p.nh, [8, -40], T([0.3, 0.8, 0.6, 0], j)); p.fh = lerp(p.fh, [-7, -36], T([0.2, 0.7, 0.5, 0], j)); p.cross = [1, T([-66, -72, -74, -72], j)]; p.ca = T([12, -6, 4, 0], j); }
  else if (name === 'hoist') {   // hauled clean off the floor on taut strings (held aloft); and dropped on him with both feet
    const h = T([2, 12, 24, 27, 12, 0, 0, 0, 0], j), sl = j === 5 || j === 6 ? 1 : j === 7 ? 0.5 : 0; p.off = [0, -h]; p.cross = [1, -72 - h * 0.75]; p.ca = T([0, -8, 6, -6, 0, 10, 10, 4, 0], j);
    p.hip = [0, -24 + 6 * sl]; p.sh = [1 + sl, -37 + 7 * sl]; p.nh = T([[8, -40], [10, -42], [12, -43], [12, -44], [9, -46], [11, -22], [11, -23], [9, -30], [8, -36]], j); p.fh = T([[-7, -36], [-9, -41], [-11, -43], [-11, -44], [-8, -46], [-10, -22], [-10, -23], [-8, -28], [-7, -30]], j);
    p.nf = T([[3, -2], [3, -5], [4, -9], [4, -10], [2, -1], [7, -2], [7, -2], [5, -2], [3, -2]], j); p.ff = T([[-3, -2], [-2, -4], [-1, -7], [-1, -8], [-2, -1], [-7, -2], [-7, -2], [-5, -2], [-3, -2]], j); p.stomp = 1; p.dust = j === 5 ? 11 : 0; p.head = [0, sl * 2];
  } else if (name === 'hurt') { p.tilt = T([-9, -15, -6], j); p.nh = [6, -44 + j * 3]; p.fh = [-9, -40 + j * 4]; p.nf = [8, -9 + j * 3]; p.ca = -14; p.head = [-1, -1]; }
  else if (name === 'death') {   // the strings part: it is a heap of sticks, and the cross comes down on it
    const k = Math.min(j, 7); p.cut = k >= 1; toHeap(p, T([0, 0.4, 0.8, 1, 1, 1, 1, 1], k)); if (k === 0) { p.off = [0, -3]; p.nh = [9, -42]; p.fh = [-8, -38]; }
    p.cross = T([[1, -75], [1, -68], [2, -52], [3, -32], [4, -15], [4, -11], [4, -11], [4, -11]], k); p.ca = T([-6, 10, 40, 70, 24, 12, 12, 12], k); p.dust = k === 3 ? 9 : 0;
  } else if (name === 'jump') { p.hip = [0, T([-21, -25, -24], j)]; p.sh = [1, T([-33, -38, -37], j)]; p.nf = [3, T([-2, -8, -4], j)]; p.ff = [-3, T([-2, -6, -5], j)]; p.nh = [8, -38 - j * 2]; p.ca = j ? -6 : 6; }
  else if (name === 'land') { p.hip = [0, T([-19, -22], j)]; p.sh = [2, T([-31, -35], j)]; p.nf = [5, -2]; p.ff = [-5, -2]; p.dust = j === 0 ? 8 : 0; p.ca = 6; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, [6, 8, 8], key),
      land: clip(K, 'land', 2, [4, 6], key),
      kick: clip(K, 'kick', 8, [4, 5, 9, 3, 5, 5, 5, 4], key, { live: [3, 4] }),
      hoist: clip(K, 'hoist', 9, [3, 4, 5, 9, 3, 5, 6, 6, 5], key, { live: [5, 6] }),
      drop: clip(K, 'drop', 4, [3, 3, 4, 36], key, { ev: { 2: 'clatter' } }),
      up: clip(K, 'up', 4, [4, 4, 6, 8], key),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [3, 4, 5, 5, 6, 7, 8, 17], key, { ev: { 3: 'clatter' } }),
    },
  };
}

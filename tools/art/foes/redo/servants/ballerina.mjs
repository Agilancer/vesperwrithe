// The Music-Box Dancer (the Household), remade from scratch. A porcelain ballerina off the lid of a music box: on
// pointe on long jointed legs, a stiff plate of a tutu, a wine bodice trimmed in tarnished gold, her arms held in a
// line, a serene face with its eyes shut and a crack down the cheek, and the brass key turning in her back. The
// ribbon of her bun is cloth the game hangs on her (src/foes/redo/ballerina.js).
import { clip, sculpt, smear, arc, add, sub, dir, mix, lift, grid, R, PAL } from '../_kit.mjs';
import { figure, STEP, LIFT, T, puff, shards, turn, turnPivot } from './_doll.mjs';

const K = { w: 7, h: 50 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const PO = G.porcelain, WINE = G.wine, BLK = G.black, BRASS = G.brass, TUTU = G.linen, BLUE = G.frost, SHOE = G.rose, DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const HEAD = grid(['.KK........', 'KkKKkkk....', 'KKkkkkkkk..', '.kkg45555..', '.kk4555555.', '.kk4555555.', '..k455kkk5.', '..3445c5o5.', '...344c5r..', '...3344r4..', '....3344...', '....34.....'].join('\n'),
  { K: BLK[3], k: BLK[1], g: BRASS[5], 3: PO[2], 4: PO[3], 5: PO[4], c: PO[1], o: D.rosy[3], r: WINE[3] });

const LEGP = lift(PO, 1), LYING = turn(HEAD, 1), LPIV = turnPivot(HEAD, [5, 11], 1);
const base = () => ({ hip: [0, -27], sh: [1, -39], nh: [8, -34], fh: [3, -51], nf: [-1, -4], ff: [4, -4], head: [0, 0], key: 0, tu: 0 });
function paint(st, f, p) {
  const { P } = st, j = f.j;
  const fig = figure(st, p, {
    Rp: PO, legR: LEGP, farDim: 3, arm: [7, 7, 1.2], leg: [11.6, 11.6, 1.6], sep: BLK[0],
    foot(L, k, far) {   // a pointe shoe along the shin's own line, its ribbons crossed up the ankle
      const a = P(k.end), m = P(k.mid), n = Math.hypot(a[0] - m[0], a[1] - m[1]) || 1, d = [(a[0] - m[0]) / n, (a[1] - m[1]) / n], Rp = far ? SHOE.slice(0, 4) : SHOE.slice(2);
      for (let i = 0; i < 4; i++) { const q = add(a, d, i).map(R); L.rect(q[0] - (i < 3 ? 1 : 0), q[1], i < 3 ? 3 : 2, 1, Rp[1]); L.px(q[0] - (i < 3 ? 1 : 0), q[1], Rp[3]); }
      for (const i of [-2, -4]) { const q = add(a, d, i).map(R); L.rect(q[0] - 1, q[1], 3, 1, Rp[0]); }
    },
    hand(L, k, far, Rp) { const a = P(k.end), m = P(k.mid), n = Math.hypot(a[0] - m[0], a[1] - m[1]) || 1, q = a.map(R), t = add(a, [(a[0] - m[0]) / n, (a[1] - m[1]) / n], 2).map(R); L.rect(q[0] - 1, q[1] - 1, 2, 2, Rp[4]); L.px(t[0], t[1], Rp[4]); L.px(t[0], t[1] - 1, Rp[5]); },
    back(L, X) {   // the key: a stem and a butterfly bow, turning
      const a = P(X([-2, -35])), q = P(X([-6 + (p.kx || 0), -35])).map(R), h = [7, 5, 2, 5][p.key & 3]; L.line(R(a[0]), R(a[1]), q[0], q[1], BRASS[3]);
      L.rect(q[0] - 1, q[1] - (h >> 1), 3, h, BRASS[4]); L.rect(q[0] - 1, q[1] - (h >> 1), 1, h, BRASS[6]); L.rect(q[0] + 1, q[1] - (h >> 1), 1, h, BRASS[2]); if (h > 4) { L.px(q[0], q[1] - 2, BRASS[1]); L.px(q[0], q[1] + 2, BRASS[1]); L.px(q[0], q[1], BRASS[6]); }
    },
    torso(L, X) {
      const Q = (q) => P(X(q)), s = p.sh, h = p.hip;
      sculpt(L, [add(s, [-3, 0]), add(s, [3, 0]), add(s, [3, 4]), add(h, [2, -2]), add(h, [2, 2]), add(h, [-2, 2]), add(h, [-2, -2]), add(s, [-3, 4])].map(Q), WINE, { bevel: 2, base: 0.56, contrast: 0.66 });
      for (let x = -3; x <= 3; x++) { const q = Q(add(s, [x, x & 1 ? 0 : 1])).map(R); L.px(q[0], q[1], BRASS[x < 0 ? 6 : 4]); }
      for (let t = 0.3; t < 0.9; t += 0.25) { const q = Q(add(mix(s, h, t), [1, 0])).map(R); L.px(q[0], q[1], BRASS[5]); }
    },
    skirt(L, X) {   // the tutu: a stiff plate, tipped by `tu` degrees about her hips
      const a = (p.tu * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), Q = ([x, y]) => P(X(add(p.hip, [c * x - s * y, s * x + c * y - 1])));
      sculpt(L, [[-13, -1], [-7, -4], [7, -4], [13, -1], [12, 1], [6, 3], [-6, 3], [-12, 1]].map(Q), TUTU, { bevel: 2, base: 0.6, contrast: 0.6 });
      for (const x0 of [-11, -7, -3, 2, 6, 10]) { const u = Q([x0 * 0.3, -3.4]).map(R), v = Q([x0, 0.6 - Math.abs(x0) / 12]).map(R); L.line(u[0], u[1], v[0], v[1], TUTU[2]); }   // pleats from the waist
      for (let x = -12; x <= 12; x += 1) { const yb = 2.4 - Math.abs(x) / 8, q = Q([x, yb]).map(R), u = Q([x, yb - 1]).map(R); L.px(u[0], u[1], BLUE[2]); L.px(q[0], q[1], BLUE[1]); }   // the underside, in the dark
      [[-12, 2], [-9, 1], [-6, 2], [-2, 1], [1, 2], [5, 1], [8, 2], [11, 1], [13, 2]].forEach(([x, dp]) => { for (let k = 0; k < dp; k++) { const q = Q([x, 2.4 - Math.abs(x) / 8 - k]).map(R); L.px(q[0], q[1], 0); if (k === 0) L.px(q[0], q[1] + 1, 0); } });   // its rim: uneven points
      for (let x = -12; x <= 12; x += 3) { const q = Q([x, -1.5 - (1 - Math.abs(x) / 13) * 2]).map(R); L.px(q[0], q[1], TUTU[4]); }
    },
    head(L, X) { if (p.lie) st.stamp(L, LYING, LPIV, X(add(p.sh, [0, -1]))); else st.stamp(L, HEAD, [5, 11], add(X(add(p.sh, [0, -1])), p.head), !!p.flip); },
  });
  const foot = fig.nl.end, X = fig.X;
  if (p.blur) st.part((L) => { for (const s of [-1, 1]) { const a = P(X([s * p.blur, -37])).map(R), b = P(X([s * 13, -28])).map(R); L.rect(Math.min(a[0], a[0] + s * 5), a[1], 6, 1, PO[4]); L.rect(Math.min(b[0], b[0] + s * 5), b[1] - (s > 0 ? 1 : -1), 6, 1, s > 0 ? TUTU[4] : BLUE[3]); } });
  if (p.arc) st.part((L) => smear(L, arc(P(X(add(p.hip, [-1, 0]))), 21, p.arc[0], p.arc[1], 12), 5, [PO[2], BLUE[3], BLUE[4], PO[5]], { side: 1 }));
  if (p.dust) st.part((L) => puff(L, P([p.dust, -1]), 6, j, DUST));
  if (p.bits) st.part((L) => shards(L, P([p.bits, -1]), 7, 5, PO, 12));
  if (f.live) { if (p.jete) st.hit(X([4, -30]), X([15, -30]), 10); else st.hit(X(add(p.hip, [2, 0])), add(foot, [2, 0]), 6); } else st.aim(X([6, -34]));
  return st.done({ anch: { rib: add(fig.X(add(p.sh, [p.flip ? 4 : -4, -10])), p.head) } });
}

function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 0, 1, 1, 0, 0], j); p.key = j; p.head = T([[0, 0], [0, 0], [0, 0], [1, 0], [1, 1], [0, 0]], j); p.nh = [8, -34 + b]; p.fh = [3 + b, -51]; p.tu = T([0, 0, 1, 2, 1, 0], j); }
  else if (name === 'walk') {   // bourrée: tiny quick steps on her points, her arms open
    const q = (j + 4) % 8, b = j & 1; p.key = j; p.nf = [1 + 1.5 * STEP[j], -4 - LIFT[j] * 0.5]; p.ff = [-1 + 1.5 * STEP[q], -4 - LIFT[q] * 0.5]; p.nh = [9, -35 + b]; p.fh = [-9, -36 - b]; p.tu = b ? 2 : -1; p.sh = [2, -39];
  } else if (name === 'spin') {   // she turns on one point, the other foot at her knee, her arms a wheel
    const c = Math.cos((j * Math.PI) / 4), s = Math.sin((j * Math.PI) / 4); p.key = j * 2; p.kx = 3 - 3 * c; p.flip = c < -0.3; p.nf = [-1, -4]; p.ff = [3 * c, -15]; p.nh = [10 * c, -37 - 2 * s]; p.fh = [-10 * c, -37 + 2 * s]; p.ab = c >= 0 ? 1 : -1; p.blur = j & 1 ? 12 : 0; p.tu = 3 * s; p.sh = [0, -39];
  } else if (name === 'leap') {   // a grand jeté: she sinks, and goes over the floor in a split
    const up = T([0, 1, 1, 0.5, 0, 0], j);
    p.hip = T([[0, -21], [0, -36], [0, -38], [0, -31], [0, -21], [0, -25]], j); p.sh = add(p.hip, T([[3, -11], [3, -12], [2, -12], [1, -12], [3, -11], [1, -12]], j));
    p.nf = T([[3, -4], [14, -34], [15, -36], [9, -8], [5, -4], [2, -4]], j); p.ff = T([[-3, -4], [-13, -31], [-14, -34], [-12, -24], [-8, -4], [-2, -4]], j);
    p.nh = add(p.sh, T([[-6, 6], [9, -8], [10, -7], [9, 0], [8, 4], [6, 8]], j)); p.fh = add(p.sh, T([[-8, 4], [-9, -4], [-10, -3], [-9, 1], [-7, 5], [2, -12]], j)); p.jete = up > 0.9; p.tu = T([6, -8, -4, 4, 8, 2], j); p.dust = j === 4 ? 4 : 0; p.key = j;
  } else if (name === 'kick') {   // an arabesque held (the tell): then the leg comes through and up like a fan
    p.sh = T([[1, -39], [3, -38], [5, -37], [5, -37], [2, -39], [-1, -39], [-2, -39], [0, -39], [1, -39]], j); p.ff = [2, -4];
    p.nf = T([[-3, -5], [-11, -22], [-14, -31], [-14, -32], [4, -6], [19, -24], [12, -45], [8, -12], [1, -4]], j); p.lb = j >= 1 && j <= 3 ? 1 : -1;
    p.nh = add(p.sh, T([[6, 8], [8, 0], [9, -6], [9, -7], [6, 4], [-6, 2], [-7, 0], [2, 7], [6, 9]], j)); p.fh = add(p.sh, T([[2, -12], [5, -12], [7, -11], [7, -12], [2, -6], [-9, -3], [-9, -5], [-4, -10], [2, -12]], j));
    p.tu = T([0, 10, 16, 16, 0, -14, -20, -6, 0], j); p.arc = j === 5 ? [20, 105] : j === 6 ? [80, 160] : null; p.key = j;
  } else if (name === 'hurt') { p.tilt = T([-7, -13, -5], j); p.head = [-1, 0]; p.nh = [5, -44 + j * 4]; p.fh = [-6, -46 + j * 3]; p.tu = -8; p.nf = [3, -4]; }
  else if (name === 'death') {   // the spring runs down: she stops, and goes over on her face like a figurine off a shelf
    const k = Math.min(j, 7), u = T([0, 0.3, 0.6, 1, 1, 1, 1, 1], k); p.key = k < 2 ? k : 2; p.head = [u, 2 * u]; p.nh = [7 - 2 * u, -30 + 8 * u]; p.fh = [3 + 3 * u, -51 + 24 * u];
    p.tilt = T([0, 0, 4, 14, 40, 78, 89, 89], k); p.off = T([[0, 0], [0, 0], [0, 0], [0, 0], [-4, -1], [-12, -3], [-14, -3], [-14, -3]], k); p.dust = k === 5 ? 18 : 0; p.bits = k >= 5 ? 20 : 0; p.ff = k >= 5 ? [-5, -8] : [3, -4]; p.lie = k >= 5;
  } else if (name === 'jump') { p.hip = [0, T([-23, -28, -27], j)]; p.sh = [1, T([-34, -40, -39], j)]; p.nf = [2, T([-4, -8, -5], j)]; p.ff = [-2, T([-4, -10, -6], j)]; p.nh = [8, -34 - j * 2]; p.fh = [-7, -36 - j * 2]; p.tu = j ? -5 : 5; }
  else if (name === 'land') { p.hip = [0, T([-22, -25], j)]; p.sh = [2, T([-33, -37], j)]; p.nf = [3, -4]; p.ff = [-3, -4]; p.tu = 6 - j * 4; p.dust = j === 0 ? 0.01 : 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 3, key, { loop: true }),
      jump: clip(K, 'jump', 3, [6, 8, 8], key),
      land: clip(K, 'land', 2, [4, 6], key),
      spin: clip(K, 'spin', 8, 3, key, { loop: true }),
      leap: clip(K, 'leap', 6, [7, 4, 6, 4, 8, 8], key, { live: [1, 2], ev: { 4: 'land' } }),
      kick: clip(K, 'kick', 9, [3, 4, 8, 8, 3, 4, 6, 6, 5], key, { live: [5, 6] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [5, 8, 6, 5, 5, 6, 7, 17], key, { ev: { 2: 'crack', 5: 'shatter' } }),
    },
  };
}

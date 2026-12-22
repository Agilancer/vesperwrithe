// The Hangman (the Gaol), remade from scratch. A tall, thin, patient man in a tar-black frock to the shin, a sack
// hood tied at the neck with two eye-holes and a grin painted on it, coils of rope over one shoulder and across his
// chest, the black cap tucked in his belt, long bony hands that are always at a knot; and strapped to his back the arm
// of a gibbet, standing up over his head with a ring and a short end of rope on it.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// frock's two tails, the hood's tail and the rope's end off the gibbet are cloth the game hangs on him
// (src/foes/redo/hangman.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const FROCK = G.black, SACK = D.sack, HEMP = D.hemp, SKIN = D.porcelain, WOOD = ENV.wood, IRON = G.steel, GRIN = G.motley, BLK = G.black;
const FROCK_F = dim(FROCK, 1), SKIN_F = dim(SKIN, 1);
const SMEAR = [HEMP[2], HEMP[3], HEMP[4], HEMP[5]];
const K = { w: 7, h: 58, n: 7 };
const GLOW = new Set([GRIN[4], IRON[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: h H the sack, k its eye-holes (e the eye in the near one), g the painted grin, r the cord at the neck
const HEAD = [
  '.....hhHHHh',
  '...hhHHHHHHh',
  '..hhHHHHHHHHh',
  '..hHHHkkHHkkH',
  '..hHHHkeHHkeH',
  '.hhHHHHHHHHHH',
  '.hhHHgHgHgHgH',
  '..hHHHggggggh',
  '..hhHHHHHHHh',
  '...rRrRrRrR',
  '....hhhHHh'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => R(((n - 1) / 2 - i) * 0.3 * t);
  g = grid(HEAD.map((r, i) => ('.'.repeat(3 + off(i)) + r).padEnd(20, '.')).join('\n'), { h: SACK[3], H: SACK[5], k: BLK[0], e: eye > 1 ? GRIN[4] : eye ? SKIN[4] : BLK[0], g: GRIN[2], r: HEMP[2], R: HEMP[4] });
  g.pivot = [3 + 7 + off(n - 1), n - 1]; g.tail = [3 + 1 + off(5), 6];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] ?? S[4] });
const BOOT = `
  .bcc....
  .bccc...
  abcccdc.
  aabbccdd`;
// a long bony hand, shut on a rope and open
const FIST = `
  .bcd..
  bcddc.
  bcdcdc
  abccb.
  .abb..`;
const OPEN = `
  ..c.d.d
  .bcdcdd
  .bcddd.
  abcdcd.
  abccc.d
  .abb...`;

// ---------------------------------------------------------------- rope, drawn as rope
// a rope through points (frame px): two px thick, its lay in two tones turning along it
function rope(L, pts, lay = 0) {
  let n = lay;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = Math.max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let k = 0; k < l; k++, n++) { const x = R(a[0] + ((b[0] - a[0]) * k) / l), y = R(a[1] + ((b[1] - a[1]) * k) / l); L.rect(x, y, 2, 2, HEMP[n & 1 ? 4 : 2]); L.px(x, y, HEMP[n & 1 ? 5 : 3]); } }
}
// a loop of it about c: rx, ry; from angle a0 round by `turn` (a whole loop: 6.3)
function loop(L, c, rx, ry, a0 = 0, turn = 6.3, lay = 0) { const pts = []; for (let i = 0; i <= 14; i++) { const t = a0 + (turn * i) / 14; pts.push([c[0] + Math.cos(t) * rx, c[1] + Math.sin(t) * ry]); } rope(L, pts, lay); }
// the hangman's knot: a noose hanging from q
function noose(L, q, r = 5) { rope(L, [q, [q[0], q[1] + 4]]); L.rect(R(q[0]) - 1, R(q[1]) + 3, 4, 5, HEMP[3]); L.rect(R(q[0]) - 1, R(q[1]) + 4, 4, 1, HEMP[1]); L.rect(R(q[0]) - 1, R(q[1]) + 6, 4, 1, HEMP[1]); loop(L, [q[0] + 0.5, q[1] + 8 + r], r * 0.8, r, 0, 6.3, 1); }

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -35], lean: 6, head: 'level', nf: [4, 0], ff: [-5, 0], nh: [11, -31], fh: [9, -37], nhand: 'fist', fhand: 'open', eye: 1, held: 1, flv: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2];
const T = {
  // the cast: the noose lifted and turned over his head, round and round, without hurry; and let go at the neck
  cast: {
    hip: [[0, 0], [0, -1], [0, -1], [0, -1], [0, -1], [-1, -1], [1, 0], [4, 1], [3, 1], [2, 0], [1, 0], [0, 0]],
    lean: [6, 3, 0, 0, 0, -6, 9, 21, 18, 12, 9, 6],
    head: ['level', 'level', 'up', 'up', 'up', 'up', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[8, -44], [5, -58], [3, -63], [2, -63], [3, -63], [-2, -62], [10, -60], [21, -50], [20, -42], [16, -36], [12, -32], [11, -31]],
    fh: [[10, -38], [12, -40], [13, -42], [13, -42], [13, -42], [14, -44], [10, -38], [4, -32], [6, -34], [8, -36], [9, -37], [9, -37]],
    twirl: [0, 1, 2, 3, 4, 5, 0, 0, 0, 0, 0, 0], held: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
  },
  // the trip-rope: he stoops and slings a weighted line out low along the floor, gathers its end in both fists
  // (held), and throws himself back on it
  castTrip: {
    hip: [[0, 3], [0, 8], [1, 10], [3, 10], [2, 9], [2, 9], [0, 8], [-5, 4], [-6, 5], [-4, 4], [-2, 2], [0, 0], [0, 0]],
    lean: [15, 27, 36, 42, 30, 30, 21, -15, -18, -9, 0, 6, 6],
    head: ['level', 'down', 'down', 'level', 'level', 'level', 'level', 'up', 'up', 'level', 'level', 'level', 'level'],
    nh: [[8, -30], [0, -22], [-8, -16], [22, -8], [16, -14], [15, -15], [14, -18], [0, -28], [-2, -30], [4, -30], [8, -31], [11, -31], [11, -31]],
    fh: [[10, -34], [10, -28], [12, -22], [14, -16], [12, -16], [11, -17], [10, -20], [-4, -30], [-6, -32], [2, -34], [8, -36], [9, -37], [9, -37]], fhand: ['open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist', 'open', 'open', 'open', 'open'],
    held: [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1], line: [0, 0, 0, 1, 2, 2, 2, 3, 3, 0, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
    nf: [[5, 0], [7, 0], [9, 0], [10, 0], [10, 0], [10, 0], [10, 0], [8, 0], [8, 0], [6, 0], [5, 0], [4, 0], [4, 0]], ff: [[-6, 0], [-8, 0], [-10, 0], [-10, 0], [-10, 0], [-10, 0], [-10, 0], [-12, 0], [-12, 0], [-9, 0], [-6, 0], [-5, 0], [-5, 0]],
    low: [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  },
  // the wrench: a turn of rope thrown over the blade that comes at him, and hauled down and aside with all his length
  wrench: {
    hip: [[1, 0], [2, 0], [0, 2], [-3, 4], [-4, 4], [-3, 3], [-1, 1], [0, 0]],
    lean: [12, 15, 0, -15, -18, -9, 3, 6], head: ['level', 'level', 'down', 'down', 'down', 'level', 'level', 'level'],
    nh: [[18, -42], [21, -40], [12, -28], [0, -22], [-2, -21], [4, -26], [9, -30], [11, -31]], fh: [[16, -38], [19, -36], [10, -26], [-2, -24], [-4, -24], [4, -30], [8, -36], [9, -37]], fhand: ['fist', 'fist', 'fist', 'fist', 'fist', 'open', 'open', 'open'],
    held: [0, 0, 0, 0, 0, 0, 1, 1], snag: [1, 2, 3, 4, 4, 0, 0, 0], eye: [2, 2, 2, 2, 2, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-6, -15, -6, 3], head: ['up', 'up', 'level', 'level'],
    nh: [[12, -36], [14, -40], [12, -34], [11, -32]], fh: [[-4, -40], [-8, -44], [0, -40], [8, -38]], eye: [2, 2, 2, 1],
    ff: [[-7, 0], [-9, 0], [-8, 0], [-6, 0]], nf: [[3, 2], [1, 0], [1, 0], [3, 0]],
  },
  // struck, he folds at the middle like a rule, goes down on his knees and over; the gibbet's arm comes down with him
  // (the heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 0], [-3, 3], [-2, 10], [-1, 17], [0, 22], [-1, 27]],
    lean: [-9, 9, 24, 36, 60, 82], head: ['up', 'level', 'down', 'down', 'down', 'down'],
    nh: [[12, -40], [12, -32], [12, -24], [14, -14], [16, -6], [18, -2]], fh: [[-6, -42], [6, -34], [10, -22], [12, -12], [14, -5], [16, -2]],
    nf: [[3, 0], [4, 0], [6, 0], [2, 0], [-6, 0], [-11, 0]], ff: [[-7, 0], [-7, 0], [-8, 0], [-11, 0], [-15, 0], [-19, 0]], eye: [2, 1, 1, 0, 0, 0], held: [1, 0, 0, 0, 0, 0], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 7], [0, -2], [0, 0]], lean: [21, 3, 0], head: ['level', 'up', 'down'], nf: [[5, 0], [3, 7], [6, 2]], ff: [[-6, 0], [-5, 3], [-3, 7]], nh: [[12, -26], [10, -38], [8, -42]], fh: [[10, -30], [4, -40], [-2, -48]] },
  land: { hip: [[0, 8], [0, 3]], lean: [24, 12], head: ['down', 'level'], nf: [[6, 0], [5, 0]], ff: [[-7, 0], [-6, 0]], nh: [[12, -24], [11, -28]], fh: [[10, -28], [9, -33]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    // his hands at the knot, unhurried; the hood turns to look
    p.hip = [-1, -35 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.nh = [11, -31 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.fh = [[9, -37], [10, -36], [11, -35], [10, -34], [9, -35], [9, -36], [9, -37], [9, -37]][j];
    p.head = j >= 5 && j <= 6 ? 'down' : 'level'; p.eye = [1, 1, 1, 1, 1, 2, 2, 1][j]; p.sway = [0, 1, 1, 0, -1, -1, 0, 0][j];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3.4 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3.4 * STEP[q2], LIFT[q2]];
    p.hip = [0, -35 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 9; p.nh = [11 + [-2, -1, 0, 1, 2, 1, 0, -1][j], -30]; p.fh = [9, -37]; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.sway = [1, 2, 1, 0, -1, -2, -1, 0][j];
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(21, 0.5), shN = wT(20, -1.5), shF = wT(19.5, 2.5);
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1], lag = p.lag || 0;
  const beam = JT.at(39, 2), anch = { tailN: [p.hip[0] - 7 - lag, p.hip[1] + 20], tailF: [p.hip[0] - 3 - lag, p.hip[1] + 20], hood: W([hx + G0.tail[0], hy + G0.tail[1]]), end: W([beam[0], beam[1] + 3]) };
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? FROCK_F : FROCK, el = ikp(sh, hand, 11, 11, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2.5 / l);
    st.limb(L, sh, el, 2.8, 2.4, C, { belly: 0.06, bevel: 1.8, base: far ? 0.36 : 0.62, contrast: 0.56 });
    st.limb(L, el, wr, 2.3, 2, C, { belly: 0.04, bevel: 1.6, base: far ? 0.36 : 0.62, contrast: 0.56 });
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(far ? SKIN_F : SKIN)) : mk('fist' + far, FIST, SP(far ? SKIN_F : SKIN)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(ENV.iron, 2) : dim(ENV.iron, 1), an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 15.5, 15.5, -1).mid;
    st.limb(L, hj, kn, 2.8, 2.3, B, { belly: 0.08, bevel: 1.8, base: far ? 0.4 : 0.5, contrast: 0.6 });
    st.limb(L, kn, an, 2.3, 1.9, B, { belly: 0.12, bevel: 1.6, base: far ? 0.42 : 0.54, contrast: 0.66 });
    st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(G.hide, 2) : G.hide)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the gibbet's arm on his back (a post, its beam, a brace, the ring), the far arm
  st.part((L) => {
    const JP = joint(JT.at(2, -8), JT.a, 3); haft(L, JP, 0, 39, 1.4, WOOD, { bands: [8, 22], bandR: HEMP });
    sculpt(L, JT.pts([[37.6, -9.6], [40.4, -9.6], [40.4, 3.4], [37.6, 3.4]]), WOOD, { bevel: 1, base: 0.56, contrast: 0.6 });
    const b0 = JT.at(30, -8), b1 = JT.at(38, -1); L.line(R(b0[0]), R(b0[1]), R(b1[0]), R(b1[1]), WOOD[2]); L.line(R(b0[0]) + 1, R(b0[1]), R(b1[0]) + 1, R(b1[1]), WOOD[4]);
    L.rect(R(beam[0]) - 1, R(beam[1]) - 1, 3, 3, IRON[4]); L.px(R(beam[0]) - 1, R(beam[1]) - 1, IRON[6]);
  }, { sep: WOOD[0] });
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand));
  // ---- long legs; the frock's skirt to the shin, tarred and stiff
  st.part((L) => { leg(L, wT(-1, 1.6), p.ff, 1); leg(L, wT(-1, -1.2), p.nf, 0); }, { sep: BLK[0] });
  const xb = min(p.nf[0], p.ff[0]) - 5 - lag, xf = max(p.nf[0], p.ff[0]) - 0 - lag * 0.5, hemY = min(-11, p.hip[1] + 22) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    const m = drape(L, [-4.8, -2.4, 0, 2, 3.8].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0)])), FROCK, { folds: 3, depth: 0.34, base: 0.44, rag: 2, phase: name === 'walk' ? j * 0.25 : 0 });
    inlay(L, m, (M) => { for (let x = 0; x < M.w; x += 3) for (let y = 0; y < M.h; y += 5) if (m.a(x, y) && hash(x, y, 3) < 0.12) M.rect(x, y, 2, 1, IRON[4]); });   // the shine of tar
  }, { sep: FROCK[0] });
  // ---- the narrow trunk; the coils of rope over his shoulder and across his chest; the belt and the black cap in it
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -4.8], [8, -5], [15, -5.6], [20.4, -5], [22.6, -2], [22.6, 2.8], [19, 4.8], [10, 4.2], [0, 4.4], [-1.5, 0]]), FROCK, { bevel: 3.4, base: 0.4, contrast: 0.6 });
    inlay(L, m, (M) => { for (const s of [5, 9, 13, 17]) { const q = JT.at(s, 3); M.rect(R(q[0]), R(q[1]), 2, 1, IRON[4]); } M.poly(JT.pts([[-0.2, -6], [1.8, -6], [1.8, 6], [-0.2, 6]]), (x2, y2) => HEMP[JT.st(x2, y2)[0] > 1 ? 3 : 1]); });
    const c = JT.at(13, -0.6); for (const [rx, ry, lay] of [[5.6, 9.6, 0], [4, 8, 1], [2.6, 6.4, 0]]) { const pts = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * Math.PI * 2, q = [Math.cos(t) * rx, Math.sin(t) * ry], a = (-35 * Math.PI) / 180 - ((JT.a - 180) * Math.PI) / 180; pts.push([c[0] + q[0] * Math.cos(a) - q[1] * Math.sin(a), c[1] + q[0] * Math.sin(a) + q[1] * Math.cos(a)]); } rope(L, pts, lay); }
    const bq = JT.at(-1, 3.4); L.rect(R(bq[0]), R(bq[1]), 4, 5, BLK[1]); L.rect(R(bq[0]), R(bq[1]), 4, 1, BLK[3]);   // the black cap
  }, { sep: FROCK[0] });
  // ---- the head in its sack
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // ---- the near arm, the noose it holds ready
  st.part((L) => { if (p.held) noose(L, [P(p.nh)[0] + (p.sway || 0) * 0.5, P(p.nh)[1] + 1], 5); arm(L, shN, p.nh, 0, p.nhand); }, { sep: FROCK[0] });

  // ---- the moves' own
  let tip = add(p.nh, [2, -4]);
  if (p.twirl) st.part((L) => { const q = P(add(p.nh, [2, -13])), a = p.twirl * 1.3; loop(L, [q[0], q[1]], 18, 5, a, 5.2, p.twirl); rope(L, [P(p.nh), [q[0] + Math.cos(a) * 18, q[1] + Math.sin(a) * 5]]); if (p.twirl > 3) { const g = [q[0] + Math.cos(a + 2.6) * 18, q[1] + Math.sin(a + 2.6) * 5]; L.rect(R(g[0]) - 2, R(g[1]), 5, 1, HEMP[5]); L.rect(R(g[0]), R(g[1]) - 2, 1, 5, HEMP[5]); } });
  if (name === 'cast') { if (j === 6 || j === 7) st.under((L) => smear(L, [[-8, -70], [4, -74], [16, -66], [22, -54]].map(P), 7, SMEAR, { side: -1 })); tip = j >= 6 ? add(p.nh, [4, -4]) : add(p.nh, [0, -10]); }
  if (p.line) st.part((L) => { const a = P(p.nh), s = p.line; if (s === 1) rope(L, [a, P([p.nh[0] + 16, -4]), P([p.nh[0] + 38, -2])]); else if (s === 2) rope(L, [a, P([p.nh[0] + 10, -3]), P([p.nh[0] + 30, -1]), P([p.nh[0] + 56, -1])]); else rope(L, [a, P([p.nh[0] + 30, -16]), P([p.nh[0] + 62, -10])]); });
  if (name === 'castTrip') tip = [p.nh[0] + 20, -4];
  if (p.snag) st.part((L) => { const a = P(p.nh), b = P(p.fh), s = p.snag, c = [(a[0] + b[0]) / 2 + [0, 12, 10, 6, 4][s], (a[1] + b[1]) / 2 + [0, -4, 0, 4, 6][s]]; rope(L, [a, c]); rope(L, [b, c]); loop(L, [c[0] + 5, c[1]], 5, 4, 0, 6.3, s); if (s >= 3) { L.rect(R(c[0]) + 9, R(c[1]) - 1, 6, 1, IRON[6]); L.rect(R(c[0]) + 11, R(c[1]) - 3, 1, 5, IRON[6]); } });
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 6, p.low ? -46 : -58, 14, p.low ? 46 : 58], keep: (c) => GLOW.has(c), anch });
}
// the end of him: the black frock a long low heap, the sack hood at one end, the gibbet's arm fallen across with its noose
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, s = [1, 0.92, 0.88, 0.88][k];
  st.part((L) => {
    const b = P([-27, -1]); L.blit(mk('boot0', BOOT, SP(G.hide)), R(b[0]) - 6, R(b[1]) - 3, { flip: true }); st.limb(L, [-24, -3], [-12, -4], 2.4, 2.8, BLK, { belly: 0.1, bevel: 1.8, base: 0.5, contrast: 0.6 });
    sculpt(L, [[-15, -1], [-14, -6 * s], [-9, -9 * s], [-3, -8 * s], [1, -6 * s], [5, -8 * s], [9, -9 * s], [13, -6 * s], [14, -1]].map(P), FROCK, { bevel: 3, base: 0.54, contrast: 0.62 });
    st.limb(L, [8, -7 * s], [18, -3], 2.6, 2, FROCK, { belly: 0.06, bevel: 1.8, base: 0.8, contrast: 0.5 }); st.stamp(L, mk('open0', OPEN, SP(SKIN)), [2, 3], [21, -2.5]);
  }, { sep: FROCK[0] });
  st.part((L) => { const g = head('down', 0), q = P([13, -1]); L.blit(g, R(q[0]) - g.pivot[0] + 2, R(q[1]) - g.h + 2); }, { sep: BLK[0] });
  st.part((L) => { const J = joint(P([-34, -10 * s - 1]), 96, 3); haft(L, J, 0, 39, 1.4, WOOD, { bands: [8, 22], bandR: HEMP }); sculpt(L, J.pts([[37.6, -3], [40.4, -3], [40.4, 9], [37.6, 9]]), WOOD, { bevel: 1, base: 0.56, contrast: 0.6 }); const q = J.at(39, 8); noose(L, [q[0], q[1] - 2], 3.4); }, { sep: WOOD[0] });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { tailN: [-16, -4], tailF: [-10, -5], hood: [16, -6], end: [4, -8] } });
}

// ---------------------------------------------------------------- his missiles: the noose in the air, a knot of its rope
function nooses() { return [0, 1].map((i) => { const im = new Img(22, 18); loop(im, [11, 9], i ? 7 : 8, i ? 5 : 4, 0, 6.3, i); im.rect(2, 7, 4, 4, HEMP[3]); im.rect(2, 8, 4, 1, HEMP[1]); im.outline(HEMP[0]); return { img: im, ox: 11, oy: 9 }; }); }
function knots() { return [0, 1].map((i) => { const im = new Img(8, 7); im.rect(2, 2, 4, 3, HEMP[i ? 4 : 2]); im.rect(2, 2, 4, 1, HEMP[i ? 5 : 3]); im.px(i ? 2 : 5, 4, HEMP[1]); im.outline(HEMP[0]); return { img: im, ox: 4, oy: 3 }; }); }
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 9, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 4, 5, 6, 6, 6, 3, 3, 4, 5, 5, 4], { ev: { 7: 'noose' } }),
      castTrip: C('castTrip', 13, [3, 4, 4, 3, 8, 8, 4, 3, 5, 5, 5, 4, 4], { ev: { 3: 'line', 7: 'jerk' } }),
      wrench: C('wrench', 8, [3, 3, 5, 5, 6, 6, 5, 4]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { noose: nooses(), rope: knots() },
  };
}

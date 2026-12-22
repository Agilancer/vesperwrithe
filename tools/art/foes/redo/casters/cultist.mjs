// The Ember Cultist (the Coven), remade from scratch. A zealot of the castle's fire: a scorched crimson habit with ash
// on its hem, a char-black scapular with the flame stitched on its breast, a rope about the waist; a shaven, branded
// skull behind a blackened iron mask whose eyes are coals, a tarnished sunburst of brass rays bolted round it; burnt
// bare hands and feet; and a brazier-staff taller than he is, its basket alight.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// cowl's tail, the scapular's two ends and the rope's end are cloth the game hangs on him (src/foes/redo/cultist.js):
// this painter gives their hoists (anch) and the wicks of what burns (fl).
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, mix, dim, grid, Img, R, PAL, hash, sin, cos, PI, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV, FOES_BEASTS: Z } = PAL;
const HAB = G.ember, SCAP = G.black, SKIN = D.skinR, IRON = ENV.iron, BRASS = G.brass, HEMP = D.hemp, ASH = G.ash, FIRE = ENV.flame, COAL = Z.ember;
const HAB_F = dim(HAB, 2), HAB_L = dim(HAB, 1), SKIN_F = dim(SKIN, 1);
const SMEAR = [FIRE[1], FIRE[2], FIRE[3], FIRE[4]];
const K = { w: 8, h: 52, n: 7 };
const GLOW = new Set([FIRE[1], FIRE[2], FIRE[3], FIRE[4], FIRE[5], COAL[3], COAL[4], COAL[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: a..d the shaven scalp, r the brand on it, k the mask's strap, 0-5 blackened iron, m its breathing slots,
// e E the coals behind the eye-slit. Three tilts: the rows are set over by hand (never turned)
const HEAD = [
  '....gGGg.....',
  '..gGccdd555..',
  '.gbccdd44555w',
  '.gcrcdk34444w',
  'gbcrck344333w',
  'abcck23eEE32w',
  'abbck223ee32w',
  '.abbk2233m32w',
  '.aabb223m332w',
  '..aab22m3321w',
  '....a2233214.',
  '.....223321..',
  '......22321..',
  '.......221...'];
const HPAL = { a: SKIN[1], b: SKIN[2], c: SKIN[3], d: SKIN[4], r: HAB[3], g: BRASS[3], G: BRASS[5], k: IRON[1], 0: IRON[0], 1: IRON[1], 2: IRON[2], 3: IRON[3], 4: IRON[4], 5: IRON[5], m: IRON[0], w: HAB[5], e: FIRE[2], E: FIRE[4] };
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 2, 1, 1, 1, 0, 0, 0, -1, -1, -1, -2, -2], up: [-2, -2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2, 2] };
const cache = new Map();
function head(tilt, eyes) {
  const id = tilt + eyes; let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => '.'.repeat(3 + off[i]) + r + '.'.repeat(3 - off[i]));
  g = grid(rows.join('\n'), { ...HPAL, e: eyes > 1 ? FIRE[3] : eyes > 0 ? FIRE[2] : IRON[0], E: eyes > 2 ? FIRE[5] : eyes > 0 ? FIRE[4] : IRON[1] });
  g.pivot = [8 + off[11], 11]; g.skull = [8 + off[4], 4]; g.eye = [12 + off[5], 5];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] });
const FOOT = `
  .bc....
  .bcc...
  abccdc.
  aabccdd`;
const FIST = `
  .bcd.
  bcddc
  bcdcc
  abccb
  .abb.`;
const OPEN = `
  ..cd.d.
  .bcdcdd
  .bcddd.
  abcddcd
  abccc..
  .abb...`;

// ---------------------------------------------------------------- fire, in hard clusters
// tongues of flame standing on points (frame px): [x, y, h, w, wob]; laid tone by tone so that neighbours run together
function tongues(L, list, lo = 1) {
  const shape = ([x, y, h, w, wob = 0], k) => [[x - w * k, y], [x - w * 0.85 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.45 * k + wob * 0.5, y - h * 0.58 * k], [x + w * 0.9 * k, y - h * 0.26 * k], [x + w * k, y]];
  for (const t of list) L.poly(shape(t, 1), FIRE[lo]);
  for (const t of list) L.poly(shape(t, 0.7), FIRE[lo + 1]);
  for (const t of list) if (t[3] >= 2.5) L.poly(shape(t, 0.42), FIRE[lo + 2]);
  for (const t of list) if (t[3] >= 4) L.rect(R(t[0] - 1), R(t[1] - t[2] * 0.22), 2, 2, FIRE[lo + 3]);
}
const sparks = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = PI * (1.1 + hash(i, seed, 1) * 0.8), d = r * (0.5 + hash(i, seed, 2) * 0.6), x = R(q[0] + cos(a) * d), y = R(q[1] + sin(a) * d * 0.8); L.rect(x, y, 2, 1, FIRE[3]); L.px(x, y - 1, FIRE[4]); } };
const smoke = (L, q, n, seed) => { for (let i = 0; i < n; i++) { const x = R(q[0] + (hash(i, seed, 3) - 0.5) * 8), y = R(q[1] - i * 5 - hash(i, seed, 4) * 3), s = 2 + (i & 1); L.rect(x, y, s + 1, s, ASH[3]); L.rect(x, y, s, 1, ASH[4]); } };

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-2, -27], lean: 9, head: 'level', nf: [3, 0], ff: [-5, 0], nh: [16, -34], ang: 165, grip: 30, fh: [19, -46], fhand: 'open', fhS: null, fire: 1, eyes: 1, coal: 0, flv: 0, burn: 0, sheet: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the crawling flame: the staff heaved up over his shoulder in both hands, held, and its butt driven into the floor
  cast: {
    hip: [[0, 0], [-1, 0], [-2, -1], [-3, -2], [-3, -2], [0, 0], [2, 3], [2, 3], [1, 2], [0, 1], [0, 0], [0, 0]],
    lean: [9, 6, 0, -6, -6, 9, 21, 21, 18, 15, 12, 9],
    head: ['level', 'level', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'level', 'level', 'level'],
    nh: [[11, -36], [8, -44], [5, -52], [2, -58], [2, -59], [10, -46], [13, -30], [13, -30], [12, -31], [12, -32], [13, -33], [16, -34]],
    ang: [174, 189, 198, 207, 207, 183, 171, 171, 174, 174, 171, 165],
    fhS: [null, 20, 20, 20, 20, 20, 20, 20, 20, null, null, null],
    fire: [1, 2, 2, 3, 3, 2, 3, 2, 1, 1, 1, 1], eyes: [1, 2, 2, 3, 3, 3, 3, 2, 2, 1, 1, 1],
    nf: [[3, 0], [3, 0], [3, 0], [3, 0], [3, 0], [5, 2], [8, 0], [8, 0], [8, 0], [6, 0], [4, 1], [3, 0]],
  },
  // the ember: his bare hand into the coals, the coal carried back over his head, held, and thrown in a high arc
  lob: {
    hip: [[0, 0], [0, 0], [-1, 0], [-3, 0], [-3, 0], [0, 0], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0]],
    lean: [9, 6, 6, -6, -6, 3, 18, 21, 15, 12, 9, 9],
    head: ['level', 'up', 'up', 'up', 'up', 'level', 'level', 'down', 'level', 'level', 'level', 'level'],
    fh: [[14, -50], [16, -58], [16, -61], [-14, -58], [-15, -60], [0, -66], [25, -52], [26, -40], [16, -34], [11, -36], [9, -38], [8, -39]],
    fhand: ['open', 'open', 'fist', 'fist', 'fist', 'fist', 'open', 'open', 'open', 'open', 'open', 'open'],
    coal: [0, 0, 2, 3, 3, 3, 0, 0, 0, 0, 0, 0],
    nh: [[14, -34], [12, -33], [12, -33], [12, -33], [12, -33], [12, -33], [12, -33], [12, -33], [12, -33], [12, -33], [13, -33], [15, -34]],
    ang: [171, 177, 177, 180, 180, 177, 174, 174, 174, 177, 174, 168],
    fire: [1, 2, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1], eyes: [1, 1, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1],
    ff: [[-5, 0], [-5, 0], [-6, 0], [-8, 0], [-8, 0], [-6, 0], [-5, 0], [-5, 0], [-5, 0], [-5, 0], [-5, 0], [-5, 0]],
  },
  // the breath: down on one knee, the brazier levelled at the floor like a bellows' mouth, his head thrown back to
  // fill his chest, held; then he blows through the coals and a sheet of fire runs out along the ground
  breath: {
    hip: [[0, 2], [-1, 6], [-2, 9], [-4, 9], [-4, 9], [-1, 10], [0, 10], [0, 10], [0, 10], [-1, 9], [-1, 7], [-1, 4], [0, 1], [0, 0]],
    lean: [12, 18, 15, 0, -6, 30, 36, 36, 33, 27, 21, 15, 12, 9],
    head: ['level', 'level', 'up', 'up', 'up', 'down', 'down', 'down', 'down', 'level', 'level', 'level', 'level', 'level'],
    nf: [[6, 0], [9, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [8, 0], [6, 0], [4, 0], [3, 0]],
    ff: [[-7, 0], [-10, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-10, 0], [-8, 0], [-6, 0], [-5, 0]],
    nh: [[13, -28], [17, -22], [19, -20], [18, -21], [18, -21], [21, -17], [22, -16], [22, -16], [22, -16], [20, -18], [17, -22], [13, -28], [13, -32], [16, -34]],
    ang: [162, 135, 108, 99, 99, 84, 84, 84, 84, 93, 117, 150, 168, 165],
    grip: [32, 38, 44, 48, 48, 48, 48, 48, 48, 46, 40, 34, 30, 30],
    fhS: [null, 26, 30, 34, 34, 34, 34, 34, 34, 32, 26, null, null, null],
    fire: [1, 1, 2, 3, 3, 3, 3, 3, 2, 1, 1, 1, 1, 1], eyes: [1, 1, 2, 3, 3, 3, 3, 3, 2, 1, 1, 1, 1, 1],
    sheet: [0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 0, 0, 0, 0],
    low: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  },
  // the mantle: the staff swung up level over his head in both hands, and the brazier's fire comes down over him;
  // he stands in it, burning, till it dies and leaves him smoking and spent
  mantle: {
    hip: [[0, 0], [0, -1], [0, -2], [0, -2], [0, -2], [0, -2], [0, -2], [0, 2], [0, 4], [0, 2]],
    lean: [6, 0, -3, -3, -3, -3, -3, 15, 24, 15],
    head: ['level', 'up', 'level', 'level', 'level', 'level', 'level', 'down', 'down', 'down'],
    nh: [[9, -42], [6, -58], [5, -66], [5, -66], [5, -67], [5, -66], [5, -67], [8, -48], [13, -34], [16, -34]],
    ang: [165, 126, 96, 96, 96, 96, 96, 132, 168, 165],
    grip: [32, 40, 46, 46, 46, 46, 46, 38, 30, 30],
    fhS: [null, 26, 30, 30, 30, 30, 30, 26, null, null],
    fh: [[8, -42], 0, 0, 0, 0, 0, 0, 0, [4, -30], [6, -34]],
    fire: [2, 3, 3, 3, 3, 3, 3, 1, 0, 1], eyes: [2, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    burn: [0, 1, 2, 3, 3, 3, 3, 1, 0, 0], smoke: [0, 0, 0, 0, 0, 0, 0, 1, 2, 2],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-12, -18, -9, 3], head: ['up', 'up', 'up', 'level'],
    nh: [[13, -38], [15, -40], [13, -36], [11, -34]], ang: [168, 159, 168, 174], fh: [[-8, -36], [-11, -38], [-6, -36], [4, -38]],
    fire: [2, 2, 1, 1], eyes: [3, 3, 2, 1], spill: [1, 2, 0, 0], ff: [[-7, 0], [-9, 0], [-8, 0], [-6, 0]], nf: [[2, 2], [0, 0], [0, 0], [2, 0]],
  },
  // struck, he reels; the staff leaves his hand and falls before him; he goes to his knees, his own fire takes the
  // habit, and he pitches down into it (the heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 1], [-4, 2], [-3, 7], [-3, 12], [-2, 16], [-3, 19]],
    lean: [-18, -9, 9, 24, 54, 78], head: ['up', 'up', 'down', 'down', 'down', 'down'],
    nh: [[14, -40], [10, -30], [6, -24], [8, -16], [14, -8], [16, -3]], fh: [[-9, -38], [-4, -30], [2, -26], [6, -14], [12, -6], [18, -2]],
    loose: [null, [[12, -1], 165], [[6, -1], 141], [[-6, -2], 114], [[-22, -2], 96], [[-34, -3], 90]],
    nf: [[1, 0], [0, 0], [2, 0], [-2, 0], [-8, 0], [-12, 0]], ff: [[-8, 0], [-8, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0]],
    fire: [2, 1, 1, 1, 1, 1], eyes: [3, 2, 2, 1, 1, 0], burn: [0, 0, 1, 2, 3, 3], low: [0, 0, 0, 1, 1, 1], fhand: ['open', 'open', 'fist', 'fist', 'open', 'open'],
  },
  jump: { hip: [[0, 5], [0, -2], [0, 0]], lean: [18, 3, 0], head: ['level', 'up', 'down'], nf: [[4, 0], [2, 5], [5, 2]], ff: [[-6, 0], [-6, 3], [-4, 5]], nh: [[11, -29], [10, -38], [9, -40]], ang: [174, 180, 186], fh: [[8, -32], [2, -34], [-4, -48]], grip: [30, 34, 34] },
  land: { hip: [[0, 6], [0, 2]], lean: [21, 15], head: ['down', 'level'], nf: [[5, 0], [4, 0]], ff: [[-7, 0], [-6, 0]], nh: [[12, -28], [11, -31]], ang: [171, 174], fh: [[9, -30], [8, -35]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined || v === 0 && k === 'fh') continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  if (name === 'idle') {
    p.hip = [-2, -27 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [9, 9, 9, 12, 12, 12, 9, 9][j]; p.fh = [19 + [0, 0, 1, 1, 1, 1, 0, 0][j], -46 + [0, 0, 0, 1, 1, 0, 0, 0][j]];
    p.nh = [16, -34 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.grip = 30 + [0, 0, 1, 1, 1, 0, 0, 0][j]; p.eyes = [1, 2, 1, 1, 2, 3, 2, 1][j]; p.fire = [1, 1, 1, 2, 1, 1, 2, 1][j]; p.flv = j; p.head = j === 5 || j === 6 ? 'up' : 'level';
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-3 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [-1, -27 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 15; p.nh = [18, -34 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.ang = [165, 165, 168, 168, 165, 165, 162, 162][j]; p.grip = 32;
    p.fh = [6 + [2, 1, 0, -2, -3, -2, 0, 1][j], -37]; p.fhand = 'fist'; p.flv = j; p.wind = -1; p.eyes = 1 + (j & 1);
  } else p.flv = j;
  return p;
}

// a ray of the sunburst from the skull's middle c (frame px): two px thick to its waist, one to its point, lit along its upper side
function ray(L, c, a, l) { const u = dir(a), b = add(c, u, 4), w = add(c, u, 4 + l * 0.6), tip = add(c, u, 4 + l), o = Math.abs(u[0]) > Math.abs(u[1]) ? [0, 1] : [1, 0]; L.line(R(b[0] + o[0]), R(b[1] + o[1]), R(w[0] + o[0]), R(w[1] + o[1]), BRASS[2]); L.line(R(b[0]), R(b[1]), R(tip[0]), R(tip[1]), BRASS[4]); L.px(R(tip[0]), R(tip[1]), BRASS[6]); }
// ---------------------------------------------------------------- the brazier-staff, in its own frame
function staff(L, JS, p, lying) {
  haft(L, JS, 0, 53, 1.1, IRON, { bands: [16, 34, 49], bandR: BRASS });
  L.poly(JS.pts([[0.5, -1.2], [-3.5, 0], [0.5, 1.2]]), IRON[4]);
  const cup = sculpt(L, JS.pts([[51.5, -2], [54, -5], [57, -6.6], [62, -7.2], [62, 7.2], [57, 6.6], [54, 5], [51.5, 2]]), IRON, { bevel: 1.6, base: 0.52, contrast: 0.62, spec: true });
  const hot = p.fire > 0 || lying;
  inlay(L, cup, (M) => { for (const t of [-4.6, -1, 2.6]) M.poly(JS.pts([[55.6, t], [60.4, t], [60.4, t + 2], [55.6, t + 2]]), (x, y) => (hot ? COAL[JS.st(x, y)[0] > 58 ? (p.fire > 1 ? 5 : 4) : 3] : IRON[0])); });
  for (const t of [-7.4, 5.6]) L.poly(JS.pts([[61.5, t], [66, t + 0.9], [61.5, t + 1.9]]), BRASS[4]);
  if (hot) for (const [s, t, c] of [[63, -4.5, 3], [63, 2.5, 3], [63.5, -1.5, 4], [64.5, -3, 4], [64.5, 0.5, p.fire > 1 ? 5 : 4]]) { const q = JS.at(s, t); L.rect(R(q[0] - 1), R(q[1] - 1), 2, 2, COAL[c]); }
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(19, 0), shN = wT(18.5, -1.5), shF = wT(18, 2.5);
  // the staff: through the near hand, or loose and falling
  const sa = p.loose ? p.loose[1] : p.ang, butt = p.loose ? p.loose[0] : add(p.nh, dir(sa), -p.grip);
  const JS = joint(P(butt), sa, 3), wS = (s, t = 0) => W(JS.at(s, t)), wick = wS(66, 0);
  const fh = p.fhS && !p.loose ? wS(p.fhS, 0) : p.fh;
  const arm = (L, sh, hand, far, kind) => {
    const Hb = far === 2 ? HAB_L : far ? HAB_F : HAB, S = far ? SKIN_F : SKIN, el = ikp(sh, hand, 9.5, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2.5 / l);
    st.limb(L, sh, el, 3.6, 3.2, Hb, { belly: 0.1, bevel: 2.4, base: far ? 0.5 : 0.56, contrast: 0.56 });
    st.limb(L, el, wr, 3, 4.4, Hb, { belly: 0, bevel: 2.4, base: far ? 0.5 : 0.56, contrast: 0.56, cap: 0 });
    const cu = joint(P(wr), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-1, -4.4], [0.6, -4.4], [0.6, 4.4], [-1, 4.4]]), Hb[1]);   // the dark inside the sleeve's mouth
    const g = kind === 'fist' ? mk('fist' + far, FIST, SP(S)) : mk('open' + far, OPEN, SP(S));
    st.stamp(L, g, kind === 'fist' ? [2, 2] : [2, 3], hand);
  };
  const foot = (L, q, far) => st.stamp(L, mk('foot' + far, FOOT, SP(far ? SKIN_F : SKIN)), [2, 3], [q[0], -q[1] - 0.01]);

  // ---- behind him: the far arm, the sunburst's far rays, flames that stand behind
  const G0 = head(p.head, p.eyes), hq = add(neck, dir(180 - p.lean), 4), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const burnAt = [[-11, -1, 27, 6.5], [8, -1, 15, 4.5], [-9, -25, 27, 6.5], [-4, -15, 13, 3.5], [-1, -47, 28, 6.5], [5, -33, 13, 3.5], [10, -19, 24, 5.5]];
  const burning = (L, list, k) => tongues(L, list.map(([x, y, h, w], i) => { const q = y < -27 ? JT.at(-y - 27, x) : P([x + p.hip[0] + 2, (y * p.hip[1]) / -27]); return [q[0], q[1], (h + [0, 4, -2, 3][(j + i) & 3]) * k, w * (k > 0.7 ? 1 : 0.75), [2, -2, 1, -1][(j + i * 3) & 3]]; }));
  const bk = [0, 0.5, 0.8, 1][p.burn];
  if (p.burn) st.part((L) => {
    // the mantle: one great flame standing behind the whole of him, the lesser ones on his back
    if (name === 'mantle' && p.burn > 1) { const q = P([p.hip[0] + 1, 0]), big = p.burn > 2 ? 1 : 0.8, v = (i) => [0, 6, -4, 3, -6, 5][(j + i) % 6]; tongues(L, [[-20, 30, 6.5, -3], [-13, 72, 8, -2], [-4, 46, 8.5, 2], [12, 60, 7.5, 3], [19, 32, 6, 2], [4, 40, 9, -1]].map(([x, h, w, wb], i) => [q[0] + x, q[1], (h + v(i)) * big, w, wb * (j & 1 ? -1 : 1)]), 0); }
    burning(L, [burnAt[0], burnAt[2], burnAt[4], burnAt[6]], bk);
  });
  st.part((L) => arm(L, shF, fh, name === 'lob' ? 2 : 1, p.fhS ? 'fist' : p.fhand));
  // ---- feet, then the habit's skirt over them: its hem follows the feet, charred and ragged, ash in it
  st.part((L) => { foot(L, p.ff, 1); foot(L, p.nf, 0); });
  st.part((L) => {
    const xb = min(p.nf[0], p.ff[0]) - 6.5, xf = max(p.nf[0], p.ff[0]) + 5, up = max(p.nf[1], p.ff[1]) * 0.6, n = 5;
    const top = [-6.4, -3.4, -0.4, 2.6, 5.8].map((t) => JT.at(1, t));
    const hem = Array.from({ length: n }, (_, i) => P([xb + ((xf - xb) * i) / (n - 1), -3.2 - up - (i === 1 || i === 3 ? 0.6 : 0)]));
    const m = drape(L, top, hem, HAB, { folds: 4, depth: 0.36, base: 0.5, rag: 2, phase: name === 'walk' ? j * 0.25 : 0 });
    // ash and char along the hem, in clusters
    for (let x = 0; x < m.w; x++) { let yb = -1; for (let y = m.h - 1; y >= 0; y--) if (m.a(x, y)) { yb = y; break; } if (yb < 0) continue; const tall = hash(x >> 1, 7, 3) < 0.5 ? 3 : 2; for (let d = 0; d < tall + 1; d++) if (m.a(x, yb - d)) L.px(x, yb - d, d === tall ? HAB[1] : hash(x >> 1, d, 5) < 0.35 ? ASH[4] : d === 0 ? ASH[1] : ASH[2]); }
  }, { sep: HAB[0] });
  // ---- the trunk: a hunched back, a hollow chest; the scapular down its front, the rope
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -6.5], [6, -6.8], [12, -7.8], [17, -6.8], [20.5, -3], [20.5, 3], [17, 6], [10, 5.6], [0, 5.9], [-1.5, 0]]), HAB, { bevel: 4, base: 0.52, contrast: 0.58 });
    inlay(L, m, (M) => {
      sculpt(M, JT.pts([[21, 0.5], [21, 6.5], [9, 6.6], [0, 6.8], [0, 1.6], [9, 1.2]]), SCAP, { bevel: 1.4, base: 0.42, contrast: 0.5 });
      // the flame on his breast
      const q = JT.at(11.5, 3.6), x = R(q[0]), y = R(q[1]); M.rect(x - 1, y, 3, 2, FIRE[2]); M.rect(x, y - 2, 2, 2, FIRE[3]); M.px(x, y - 3, FIRE[3]); M.px(x, y, FIRE[4]);
      M.poly(JT.pts([[0.2, -7], [2.4, -7], [2.4, 7], [0.2, 7]]), (x2, y2) => HEMP[JT.st(x2, y2)[0] > 1.3 ? 4 : 2]);   // the rope
    });
    const kn = JT.at(1.2, 5); L.rect(R(kn[0]) - 1, R(kn[1]) - 1, 3, 3, HEMP[3]); L.px(R(kn[0]) - 1, R(kn[1]) - 1, HEMP[5]);
  }, { sep: HAB[0] });
  // ---- the sunburst, the head in its mask, the cowl thrown back about the neck
  st.part((L) => {
    const c = [hx + G0.skull[0], hy + G0.skull[1]], tl = p.head === 'down' ? -18 : p.head === 'up' ? 18 : 0;
    [[150, 7], [180, 10], [210, 8], [240, 10], [270, 7]].forEach(([a, l]) => { ray(L, c, a + tl, l); });
    L.blit(G0, hx, hy);
  }, { sep: IRON[0] });
  st.part((L) => sculpt(L, JT.pts([[16.4, -7.8], [20, -8.4], [22.6, -5.4], [22, -0.5], [20.6, 4], [18.4, 6.8], [17, 6.4], [18.4, 1], [18, -4]]), HAB, { bevel: 2, base: 0.66, contrast: 0.5 }), { sep: HAB[0] });
  // ---- the staff and its fire, the near arm over it
  const wicks = [];
  st.part((L) => {
    staff(L, JS, p);
    if (p.fire > 0) { const q = P(wick), wob = (p.wind || 0) * 2 + [0, 1, 0, -1, 1, 0, -1, 0][p.flv & 7]; tongues(L, [[q[0], q[1] + 1, [0, 9, 13, 18][p.fire] + (p.flv & 1), [0, 3.2, 4, 5][p.fire], wob]]); wicks.push(wick); }
    if (p.spill) sparks(L, P(wick), 5, j, 9 * p.spill);
  }, { sep: IRON[0] });
  if (!p.loose) st.part((L) => arm(L, shN, p.nh, 0, 'fist'), { sep: HAB[0] });
  else st.part((L) => arm(L, shN, p.nh, 0, p.fhand), { sep: HAB[0] });
  // the coal in his bare hand
  if (p.coal) st.part((L) => { const q = P(fh), x = R(q[0]), y = R(q[1]); L.rect(x - 2, y - 2, 4, 4, COAL[3]); L.rect(x - 1, y - 2, 3, 3, COAL[4]); L.px(x, y - 1, COAL[5]); if (p.coal > 2) tongues(L, [[x, y - 2, 7 + (j & 1) * 2, 2.6, j & 1 ? -1 : 1]]); });

  // ---- the moves' own fire
  let tip = wick;
  if (name === 'cast') {
    const foot0 = [butt[0] + 6, 0];
    if (j === 5) st.under((L) => smear(L, [[-14, -82], [-7, -87], [2, -86], [8, -80]].map(P), 9, SMEAR, { side: -1 }));
    if (j === 6 || j === 7) st.part((L) => { const q = P(foot0); tongues(L, j === 6 ? [[q[0] - 4, q[1], 9, 4, -2], [q[0] + 5, q[1], 15, 5, 3], [q[0] + 13, q[1], 8, 3.5, 2]] : [[q[0] + 2, q[1], 7, 4, -1], [q[0] + 11, q[1], 11, 4, 3], [q[0] + 20, q[1], 6, 3, 2]]); sparks(L, [q[0] + 4, q[1] - 6], 5, j, 14); });
    if (j === 8) st.part((L) => smoke(L, P([foot0[0] + 6, -3]), 2, j));
    tip = [foot0[0] + 4, -3];
  } else if (name === 'lob') { tip = j >= 6 ? add(fh, [3, -3]) : fh; if (j === 6) st.under((L) => smear(L, [[-15, -60], [-8, -67], [3, -70], [15, -64], [25, -53]].map(P), 8, SMEAR, { side: -1 })); }
  else if (name === 'breath') {
    const mouth = wS(66, 0);
    if (p.sheet) st.part((L) => {
      const q = P(mouth), fl = P([mouth[0] + 10, 0]), s = p.sheet;
      if (s === 1) { tongues(L, [[q[0] + 3, q[1] + 6, 9, 4, 3]]); sparks(L, [q[0] + 8, q[1] + 2], 4, 3, 9); return; }
      const len = [0, 0, 46, 82, 82, 60][s], hs = [15, 20, 13, 18, 12, 17, 11, 15, 10, 13], x0 = s === 5 ? 30 : 0, list = [];
      // the jet out of the basket's mouth down to the floor, then the sheet along it
      if (s < 5) L.poly([[q[0] - 1, q[1] - 5], [q[0] + 4, q[1] - 6], [fl[0] + 8, fl[1] - 9], [fl[0] + 12, fl[1]], [fl[0] - 3, fl[1]], [q[0] - 1, q[1] + 5]], FIRE[2]);
      for (let i = 0, x = x0; x <= len; x += 11, i++) { const fade = s >= 4 ? (i & 1 ? 0.45 : 0.8) : 1, lead = s === 2 && x > len - 12 ? 0.6 : 1; if (s === 5 && (i & 1)) continue; list.push([fl[0] + x, fl[1], hs[(i + s) % 10] * fade * lead * (s === 5 ? 0.6 : 1), s === 5 ? 3.5 : 6.6, 4]); }
      tongues(L, list);
      if (s < 5) { L.rect(R(fl[0] - 2), R(fl[1]) - 2, len + 4, 2, FIRE[3]); L.rect(R(fl[0]), R(fl[1]) - 1, R(len * 0.55), 1, FIRE[4]); L.poly([[q[0], q[1] - 2], [q[0] + 4, q[1] - 2], [fl[0] + 6, fl[1] - 2], [fl[0], fl[1] - 1]], FIRE[4]); }
      if (s === 5) smoke(L, [fl[0] + 20, fl[1] - 4], 2, 5);
    });
    if (f.live) { const x0 = mouth[0] + 6, len = j === 6 ? 46 : 82; st.hit([x0, -7], [x0 + len + 8, -7], 8); }
    tip = [mouth[0] + 10, -6];
  }
  if (p.burn) st.part((L) => burning(L, [burnAt[1], burnAt[3], burnAt[5]], bk));
  if (p.burn > 1) for (const [x, y] of [[-6, -14], [5, -30], [0, -50]]) wicks.push([x + p.hip[0] + 2, y]);
  if (p.smoke) st.part((L) => { smoke(L, P([p.hip[0] - 4, -50]), 2 + p.smoke, j); smoke(L, P([p.hip[0] + 6, -40]), 2, j + 3); });
  st.aim(tip);
  const low = p.low ? 42 : 52;
  return st.done({ body: [p.hip[0] - 6, -low, 16, low], keep: (c) => GLOW.has(c), fl: wicks, anch: { cowl: wT(20, -8), scapF: wT(0.5, 4.2), scapB: wT(1, -5.6), rope: wT(0.6, 6.2) } });
}
// the end of him: a low heap of burnt habit, the mask and its sunburst on it, the staff lying before it, its last coals
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [9, 7, 6, 6][k];
  st.part((L) => {
    const m = sculpt(L, [[-19, 0], [-17, -h * 0.5], [-10, -h], [-1, -h * 0.9], [7, -h * 0.55], [14, -3], [17, 0]].map(P), k < 1 ? HAB : dim(HAB, 1), { bevel: 3, base: 0.46, contrast: 0.6 });
    inlay(L, m, (M) => { for (let x = -19; x < 18; x += 2) { const q = P([x, 0]), t = hash(x, 3, k > 1 ? 1 : 0) < 0.4 + k * 0.15 ? 3 + (k > 1 ? 2 : 0) : 2; M.rect(R(q[0]), R(q[1]) - t, 2, t, hash(x, 5, 2) < 0.3 ? ASH[4] : ASH[2]); M.rect(R(q[0]), R(q[1]) - 1, 2, 1, ASH[1]); } });
    for (const [x, y] of [[-12, -h * 0.7], [-4, -h * 0.55]]) { const q = P([x, y]); L.rect(R(q[0]), R(q[1]), 4, 1, HAB[0]); L.rect(R(q[0]) + 1, R(q[1]) + 1, 4, 1, HAB[k < 2 ? 3 : 2]); }   // folds
    const q = P([-7, -h + 2]); L.rect(R(q[0]), R(q[1]), 5, 2, SCAP[2]); L.rect(R(q[0]), R(q[1]), 5, 1, SCAP[4]);
  }, { sep: HAB[0] });
  // the mask, face to the floor, its rays up
  st.part((L) => {
    const G0 = head('level', k < 2 ? 1 : 0), q = P([3, -h + 3]), hx = R(q[0]) - G0.pivot[0], hy = R(q[1]) - 13, c = [hx + G0.skull[0], hy + G0.skull[1]];
    [[150, 7], [180, 10], [210, 8], [240, 10], [270, 7]].forEach(([a, l]) => { ray(L, c, a, l); });
    L.blit(G0, hx, hy);
  }, { sep: IRON[0] });
  const JS = joint(P([-34, -3]), 90, 3);
  st.under((L) => staff(L, JS, { fire: k < 2 ? 1 : 0 }, k < 3));
  const wk = [32, -7], wicks = [];
  st.part((L) => {
    if (k === 0) { tongues(L, [[-12, -8, 17, 5, 2], [-2, -8, 22, 5, -2], [8, -5, 13, 4, 1]].map(([x, y, hh, w, wb]) => { const q = P([x, y]); return [q[0], q[1], hh, w, wb]; })); wicks.push([-4, -12], [6, -8]); }
    else if (k === 1) { tongues(L, [[-9, -6, 10, 3.5, -1], [3, -5, 8, 3, 1]].map(([x, y, hh, w, wb]) => { const q = P([x, y]); return [q[0], q[1], hh, w, wb]; })); wicks.push([-4, -8]); smoke(L, P([-2, -18]), 3, j); }
    else { smoke(L, P([-4, -10]), k === 2 ? 3 : 2, j); const q = P([-8, -h + 1]); if (k === 2) { L.rect(R(q[0]), R(q[1]), 2, 2, COAL[3]); L.px(R(q[0]), R(q[1]), COAL[4]); } }
    if (k < 2) { const q = P(wk); tongues(L, [[q[0], q[1], k ? 5 : 8, 2.6, 1]]); wicks.push(wk); }
  });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), fl: wicks, anch: { cowl: [-14, -4], scapF: [2, -3], scapB: [-10, -5], rope: [0, -3] } });
}

// ---------------------------------------------------------------- his missiles
function flameShot(w, h, lists, coal) {
  return lists.map((list) => { const im = new Img(w, h); tongues(im, list); if (coal) { const [x, y] = coal; im.rect(x - 2, y - 2, 4, 4, COAL[2]); im.rect(x - 1, y - 2, 3, 3, COAL[4]); im.px(x, y - 1, COAL[5]); } im.outline(FIRE[0]); return { img: im, ox: w >> 1, oy: coal ? coal[1] : h - 2 }; });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'crawl' } }),
      lob: C('lob', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'ember' } }),
      breath: C('breath', 14, [3, 3, 4, 9, 10, 3, 3, 4, 4, 4, 5, 5, 4, 4], { live: [6, 7, 8], ev: { 5: 'blow' } }),
      mantle: C('mantle', 10, [3, 4, 5, 6, 6, 6, 6, 8, 10, 8]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 4, 4, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: {
      // a flame that runs along the floor (its foot on the floor), the thrown coal, and the fire it leaves where it lands
      crawl: flameShot(26, 20, [[[8, 18, 9, 4, -2], [14, 18, 16, 5, -3], [20, 18, 8, 3.5, -1]], [[7, 18, 11, 4, -3], [14, 18, 14, 5, -1], [20, 18, 10, 3.5, -2]], [[8, 18, 8, 4, -1], [13, 18, 17, 5, -4], [20, 18, 7, 3.5, -2]], [[7, 18, 10, 4, -2], [14, 18, 13, 5, -2], [19, 18, 11, 3.5, -3]]]),
      ember: flameShot(14, 18, [[[7, 12, 9, 3, -1]], [[7, 12, 11, 3, 1]], [[7, 12, 8, 3, 2]], [[7, 12, 10, 3, -2]]], [7, 12]),
      pyre: flameShot(30, 26, [[[7, 24, 12, 4.5, 1], [15, 24, 21, 6, -2], [23, 24, 11, 4, 2]], [[7, 24, 15, 4.5, -1], [15, 24, 18, 6, 2], [23, 24, 14, 4, -1]], [[8, 24, 11, 4.5, 2], [15, 24, 22, 6, 1], [22, 24, 10, 4, -2]], [[7, 24, 14, 4.5, -2], [15, 24, 19, 6, -1], [23, 24, 13, 4, 1]]]),
    },
  };
}

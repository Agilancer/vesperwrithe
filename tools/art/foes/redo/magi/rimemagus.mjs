// The Rime Magus (the magi of Phobos), remade from scratch. A sea-ice sorcerer off the Drowned Wharf: a tall whaler in
// a navy greatcoat crusted white with salt, a high collar of white fur, a yellow oilskin sou'wester over frost-white
// brows and beard, sea boots to the thigh, a coil of rope and a scrap of net at his belt; and a harpoon as tall as he
// is, its head a barbed blade of ice.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// greatcoat's two tails, the rope's loose end and his scarf are cloth the game hangs on him
// (src/foes/redo/rimemagus.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, FOES_ELEMENTS: E, ENV } = PAL;
const COAT = D.sack, FUR = E.wolf, OIL = G.mustard, SKIN = D.skin, SNOW = E.snow, ICE = ENV.ice, FROST = G.frost, WOOD = ENV.wood, HEMP = D.hemp, BLK = G.black, BRASS = G.brass, SALT = G.linen, WOOL = G.moss;
const COAT_F = dim(COAT, 1), BLK_F = dim(BLK, 1);
const SMEAR = [FROST[2], FROST[3], FROST[4], FROST[5]];
const K = { w: 8, h: 54, n: 7 };
const GLOW = new Set([FROST[4], FROST[5], ICE[6], SNOW[5], SALT[4]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: y Y the sou'wester (its long brim down the back of his neck), k the shade under it, w W brows and beard,
// s S the weathered face, e E the eye, n the nose, o the mouth
const HEAD = [
  '.........yYYy',
  '.......yyYYYYy',
  '......yyYYYYYYy',
  '.....yyyYYYYYYy',
  '.....yyYYYYYYYYy',
  '...yyyyYYYYYYYYYYy',
  '.yyyyy.kkkkkkkkk',
  'yyYy...sswwSwwSn',
  'yyy....ssSSkeESnn',
  '.y.....wWSSSSSWW',
  '.......wWWWooWWW',
  '........wWWWWWW',
  '.........wWWWW'];
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 2, 1, 1, 1, 1, 0, 0, 0, -1, -1, -2], up: [-2, -2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2] };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => ('.'.repeat(3 + off[i]) + r).padEnd(26, '.'));
  g = grid(rows.join('\n'), { y: OIL[2], Y: OIL[4], k: BLK[0], w: SNOW[4], W: SNOW[5], s: SKIN[2], S: SKIN[3], e: BLK[0], E: eye > 1 ? FROST[5] : eye ? FROST[4] : SKIN[1], n: SKIN[4], o: BLK[1] });
  g.pivot = [13 + off[11], 11]; g.mouth = [19 + off[10], 10]; g.nape = [6 + off[8], 9];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] });
const BOOT = `
  .bcc....
  .bccc...
  abcccdc.
  aabbccdd`;
const FIST = `
  .bcd.
  bcddc
  bcdcc
  abccb
  .abb.`;
// the sou'wester alone (it lies by what is left of him)
const HAT = `
  .........yYYy.....
  .......yyYYYYy....
  ......yyYYYYYYy...
  .....yyyYYYYYYy...
  ...yyyyYYYYYYYYYYy
  .yyyyy.kkkkkkkkk..
  yyYy..............`;

// ---------------------------------------------------------------- ice and breath, as broken shapes
function shard(L, a, b, w, glint) {
  const d = sub(b, a), l = hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], m = add(a, u, l * 0.34), at2 = (q, s) => add(q, n, s);
  L.poly([a, at2(m, -w * 0.5), b, at2(m, w * 0.5)], ICE[3]); L.poly([a, at2(m, -w * 0.5), b, m], ICE[5]); L.poly([add(a, u, l * 0.1), at2(m, -w * 0.28), add(a, u, l * 0.8), m], ICE[6]);
  L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), ICE[4]);
  if (glint) { const q = add(a, u, l * (0.3 + 0.12 * glint)); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, FROST[5]); L.px(R(q[0]) + 1, R(q[1]) - 2, FROST[5]); L.px(R(q[0]) - 2, R(q[1]) + 1, FROST[5]); }
}
const breath = (L, q, age) => { for (const [x, y, w, c] of [[2, 0, 4, 3], [5 + age, -2 - age, 5, 4], [9 + age * 2, -5 - age * 2, 3, 3], [4 + age * 2, -6 - age * 2, 2, 4]]) { L.rect(R(q[0] + x), R(q[1] + y), w, 2, SNOW[c]); L.rect(R(q[0] + x) + 1, R(q[1] + y) - 1, w - 1, 1, SNOW[c + 1]); } };
const rime = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + hash(i, seed, 1) * 0.9), d = r * (0.4 + hash(i, seed, 2) * 0.6), x = q[0] + (hash(i, seed, 3) - 0.5) * r * 1.8; L.line(R(x), R(q[1]), R(x + Math.cos(a) * d * 0.5), R(q[1] + Math.sin(a) * d), FROST[i & 1 ? 5 : 4]); } L.rect(R(q[0] - r * 0.9), R(q[1]) - 1, R(r * 1.8), 1, FROST[4]); };
const chips = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = hash(i, seed, 1) * Math.PI * 2, d = r * (0.5 + hash(i, seed, 2) * 0.5), c = [q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d * 0.9], l = 4 + hash(i, seed, 3) * 7; shard(L, add(c, [-Math.cos(a) * l * 0.4, -Math.sin(a) * l * 0.4]), add(c, [Math.cos(a) * l * 0.6, Math.sin(a) * l * 0.6]), 2.5 + hash(i, seed, 4) * 2.5, 0); } };
// teeth of ice standing on a floor line: [x, h, lean]
const teeth = (L, by, list) => { for (const [x, h, ln] of list) if (h >= 2) shard(L, [x, by], [x + ln, by - h], 3 + h * 0.14, h > 16 ? 1 : 0); };

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -32], lean: 6, head: 'level', nf: [5, 0], ff: [-7, 0], nh: [15, -38], ang: 168, grip: 30, fh: [7, -30], fhS: null, eye: 1, glint: 1, flv: 0, wall: 0, harp: 1 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the frost: the harpoon lifted in both hands over his head, point down, while the ring finds the hero's feet
  // (held); then driven into the floor, and the ice stands up where the ring lay
  cast: {
    hip: [[0, 0], [0, -1], [0, -2], [-1, -2], [-1, -2], [0, 0], [2, 4], [2, 4], [2, 3], [1, 2], [0, 1], [0, 0], [0, 0]],
    lean: [6, 3, 0, -3, -3, 9, 24, 24, 21, 15, 9, 6, 6],
    head: ['level', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'level', 'level', 'level', 'level'],
    nh: [[13, -44], [9, -56], [6, -63], [5, -65], [5, -66], [10, -50], [14, -34], [14, -34], [14, -35], [15, -37], [15, -38], [15, -38], [15, -38]],
    ang: [150, 96, 39, 24, 24, 12, 6, 6, 60, 120, 153, 165, 168], grip: [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    fhS: [null, 44, 46, 46, 46, 46, 46, 46, 44, null, null, null, null],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1], glint: [1, 2, 3, 4, 4, 2, 1, 1, 1, 1, 1, 1, 1], burst: [0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0],
  },
  // the harpoon: couched back over his shoulder like a whaler's iron, held on a line to the hero; thrown on its rope,
  // and hauled back hand over hand (his hands are empty till it comes)
  throw: {
    hip: [[0, 0], [-1, 0], [-3, 1], [-4, 1], [-4, 1], [1, 1], [5, 2], [4, 2], [3, 2], [3, 2], [3, 2], [1, 1], [0, 0], [0, 0]],
    lean: [6, 0, -6, -9, -9, 12, 30, 24, 21, 21, 21, 12, 9, 6],
    nh: [[10, -44], [2, -50], [-5, -53], [-8, -54], [-8, -55], [10, -52], [24, -42], [20, -38], [14, -36], [19, -37], [14, -36], [15, -37], [15, -38], [15, -38]],
    ang: [132, 108, 96, 93, 93, 93, 96, 96, 96, 96, 96, 120, 156, 168], grip: [30, 26, 24, 24, 24, 24, 24, 24, 24, 24, 24, 26, 30, 30],
    fh: [[9, -34], [14, -40], [18, -44], [20, -45], [20, -46], [14, -40], [6, -30], [14, -36], [20, -37], [14, -36], [19, -37], [10, -32], [7, -30], [7, -30]],
    harp: [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1], rope: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1], glint: [1, 2, 3, 4, 4, 2, 0, 0, 0, 0, 0, 1, 1, 1],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [5, 0], [8, 2], [12, 0], [12, 0], [11, 0], [11, 0], [11, 0], [8, 0], [6, 1], [5, 0]],
  },
  // the wall: the harpoon's butt struck on the floor before him and a slab of sea-ice stands up between them (keys 3
  // to 5: whole, chipped, cracked through); it breaks; he reels
  wall: {
    hip: [[0, 0], [1, 2], [0, 2], [0, 2], [0, 2], [0, 2], [-3, 1], [-4, 2], [-2, 1], [0, 0]],
    lean: [0, 18, 12, 12, 12, 12, -9, -12, 0, 6], head: ['level', 'down', 'level', 'level', 'level', 'level', 'up', 'up', 'level', 'level'],
    nh: [[13, -48], [15, -34], [14, -36], [14, -36], [14, -36], [14, -36], [12, -42], [11, -44], [14, -40], [15, -38]],
    ang: [174, 174, 177, 177, 177, 177, 162, 156, 165, 168], fhS: [40, 40, 40, 40, 40, 40, null, null, null, null], fh: [0, 0, 0, 0, 0, 0, [-8, -36], [-10, -40], [2, -32], [7, -30]],
    wall: [0, 1, 2, 3, 4, 5, 6, 0, 0, 0], eye: [1, 2, 2, 1, 1, 2, 2, 2, 1, 1], glint: [1, 3, 2, 1, 1, 1, 1, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-9, -15, -6, 3], head: ['up', 'up', 'level', 'level'],
    nh: [[16, -44], [18, -46], [16, -42], [15, -39]], ang: [159, 150, 159, 165], fh: [[-6, -34], [-9, -38], [-4, -34], [5, -31]], eye: [2, 2, 2, 1],
    ff: [[-9, 0], [-11, 0], [-10, 0], [-8, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, he sags on the harpoon, slides down it to his knees, and goes over on his face; the hat rolls off (the
  // heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 0], [-2, 3], [-1, 8], [0, 13], [1, 18], [0, 23]],
    lean: [-9, 9, 21, 33, 57, 81], head: ['up', 'level', 'down', 'down', 'down', 'down'],
    nh: [[16, -46], [15, -42], [15, -36], [16, -28], [19, -14], [22, -4]], ang: [162, 171, 174, 168, 141, 96], fh: [[-8, -36], [8, -36], [13, -30], [14, -22], [16, -8], [18, -3]],
    nf: [[4, 0], [5, 0], [7, 0], [3, 0], [-5, 0], [-10, 0]], ff: [[-9, 0], [-8, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0]],
    eye: [2, 1, 1, 1, 0, 0], hatOff: [0, 0, 0, 1, 2, 3], low: [0, 0, 0, 1, 1, 1], puff: [0, 1, 2, 3, 0, 0],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [21, 3, 0], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-8, 0], [-7, 3], [-5, 6]], nh: [[15, -33], [14, -44], [13, -46]], ang: [162, 174, 180], fh: [[8, -26], [2, -34], [-5, -44]] },
  land: { hip: [[0, 7], [0, 3]], lean: [24, 15], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-9, 0], [-8, 0]], nh: [[16, -32], [15, -36]], ang: [159, 165], fh: [[9, -25], [8, -28]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined || (v === 0 && k === 'fh')) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    p.hip = [-1, -32 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [6, 6, 6, 9, 9, 9, 6, 6][j]; p.nh = [15, -38 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.grip = 30 + [0, 0, 1, 1, 1, 0, 0, 0][j];
    p.eye = [1, 1, 1, 2, 2, 1, 1, 0][j]; p.glint = [1, 2, 3, 4, 1, 1, 1, 1][j]; p.puff = [0, 0, 0, 0, 1, 2, 3, 0][j]; p.fh = [7, -30 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -32 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 12; p.nh = [17, -38 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.ang = [165, 165, 168, 168, 165, 165, 162, 162][j]; p.grip = 32;
    p.fh = [5 + [3, 2, 0, -2, -3, -2, 0, 2][j], -29]; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.glint = 1 + (j >> 1);
  }
  return p;
}

// ---------------------------------------------------------------- the harpoon, in its own frame
function harpoon(L, J, glint) {
  haft(L, J, 0, 50, 1.1, WOOD, { bands: [10, 28, 44], bandR: BRASS });
  L.poly(J.pts([[0.5, -1.4], [-3, 0], [0.5, 1.4]]), BRASS[3]); const r = J.at(3, 0); L.rect(R(r[0]) - 1, R(r[1]) - 1, 3, 3, HEMP[3]);   // the butt's ring, the rope's hitch
  sculpt(L, J.pts([[48, -2.4], [52, -3], [53, 3], [48, 2.4]]), BRASS, { bevel: 1, base: 0.6, contrast: 0.5 });
  shard(L, J.at(51, 0), J.at(70, 0), 6.4, glint || 0);
  shard(L, J.at(64, -1.5), J.at(51, -9.5), 4.6, 0); shard(L, J.at(64, 1.5), J.at(51, 9.5), 4.6, 0);   // its two barbs, swept well back
}
// the wall of sea-ice before him (world x from his feet; key w: 1 rising, 2-3 whole, 4 chipped, 5 cracked through)
function iceWall(st, L, x0, w, j) {
  const { P } = st, k = w === 1 ? 0.5 : 1, q = (x, y) => P([x0 + x * 1.4, y * k]);
  L.poly([q(-2, 0), q(-4, -20), q(-1, -44), q(3, -58), q(8, -50), q(12, -30), q(13, 0)], ICE[3]);
  L.poly([q(-2, 0), q(-4, -20), q(-1, -44), q(3, -58), q(3, -30), q(2, 0)], ICE[5]); L.poly([q(-1, -6), q(-2, -22), q(0, -42), q(1, -22)], ICE[6]); L.poly([q(8, 0), q(8, -50), q(12, -30), q(13, 0)], ICE[2]);
  shard(L, q(10, -2), q(19, -22), 6, 0); shard(L, q(0, -2), q(-8, -16), 5, 0); shard(L, q(5, -48), q(9, -66), 5, w === 5 ? 3 : 1);
  const g = q(1 + ((j * 3) % 6), -14 - ((j * 11) % 30)); L.line(R(g[0]), R(g[1]), R(g[0]) + 3, R(g[1]) - 4, FROST[5]);
  const crack = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const a = q(...pts[i]), c = q(...pts[i + 1]); L.line(R(a[0]), R(a[1]), R(c[0]), R(c[1]), FROST[5]); L.line(R(a[0]) + 1, R(a[1]), R(c[0]) + 1, R(c[1]), ICE[1]); } };
  if (w >= 4) { crack([[-3, -30], [3, -26], [1, -18], [7, -14]]); crack([[3, -26], [8, -32]]); }
  if (w >= 5) { crack([[2, -52], [5, -40], [3, -26]]); crack([[1, -18], [-2, -8], [4, -2]]); crack([[7, -14], [12, -10]]); }
  rime(L, q(5, 0), 6, 4, 10);
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(20, 0.5), shN = wT(19, -1.5), shF = wT(18.5, 2.5);
  const butt = add(p.nh, dir(p.ang), -p.grip), JS = joint(P(butt), p.ang, 3), wS = (s, t = 0) => W(JS.at(s, t)), tipS = wS(70, 0);
  const fh = p.fhS && p.harp ? wS(p.fhS, 0) : p.fh;
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1], lag = p.lag || 0;
  const anch = { tailN: [p.hip[0] - 9 - lag, p.hip[1] + 20], tailF: [p.hip[0] - 4 - lag, p.hip[1] + 20], rope: wT(-3, 4), scarf: W([hx + G0.nape[0], hy + G0.nape[1] + 3]) };
  const arm = (L, sh, hand, far) => {
    const C = far ? COAT_F : COAT, el = ikp(sh, hand, 9.5, 10, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2.5 / l);
    st.limb(L, sh, el, 3.8, 3.4, C, { belly: 0.1, bevel: 2.4, base: far ? 0.5 : 0.78, contrast: 0.5 });
    st.limb(L, el, wr, 3.3, 3.6, C, { belly: 0, bevel: 2.4, base: far ? 0.5 : 0.78, contrast: 0.5, cap: 0 });
    const cu = joint(P(wr), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-2, -3.8], [0.4, -3.8], [0.4, 3.8], [-2, 3.8]]), far ? SALT[1] : SALT[3]);   // a cuff white with salt
    st.stamp(L, mk('fist' + far, FIST, SP(far ? dim(HEMP, 1) : HEMP)), [2, 2], hand);   // a mitten of raw wool
  };
  const leg = (L, hj, q, far) => {
    const B = far ? BLK_F : BLK, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 14, 14, -1).mid;
    st.limb(L, hj, kn, 3.7, 3.2, B, { belly: 0.14, bevel: 2.2, base: far ? 0.4 : 0.52, contrast: 0.66, spec: !far });
    st.limb(L, kn, an, 3.2, 2.7, B, { belly: 0.16, bevel: 2, base: far ? 0.4 : 0.56, contrast: 0.7, spec: !far });
    st.stamp(L, mk('boot' + far, BOOT, SP(B)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm
  st.part((L) => arm(L, shF, fh, 1));
  // ---- sea boots; the greatcoat's skirt to the shin, salt on its hem
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  const xb = min(p.nf[0], p.ff[0]) - 6 - lag, xf = max(p.nf[0], p.ff[0]) + 1 - lag * 0.5, hemY = min(-8, p.hip[1] + 21) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    const m = drape(L, [-6.4, -3.2, 0, 2.6, 4.6].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0)])), COAT, { folds: 3, depth: 0.34, base: 0.5, phase: name === 'walk' ? j * 0.25 : 0 });
    for (let x = 0; x < m.w; x++) { let yb = -1; for (let y = m.h - 1; y >= 0; y--) if (m.a(x, y)) { yb = y; break; } if (yb < 0) continue; const tall = hash(x >> 1, 4, 3) < 0.4 ? 2 : hash(x >> 1, 4, 4) < 0.5 ? 1 : 0; for (let d = 0; d < tall; d++) if (m.a(x, yb - d)) L.px(x, yb - d, d ? SALT[2] : SALT[4]); }
  }, { sep: COAT[0] });
  // ---- the trunk: a double row of buttons, the belt; the rope's coil and a scrap of net at the hip; salt on the shoulders
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -6.6], [7, -7], [13, -8], [18.5, -7], [21.5, -2.5], [21.5, 3.4], [17, 6.4], [9, 6], [0, 6.2], [-1.5, 0]]), COAT, { bevel: 4, base: 0.5, contrast: 0.58 });
    inlay(L, m, (M) => {
      for (const s of [5, 9.5, 14]) for (const t of [2.4, 5]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), 2, 2, BRASS[4]); M.px(R(q[0]), R(q[1]), BRASS[6]); }
      M.poly(JT.pts([[-0.2, -7], [2.4, -7], [2.4, 7], [-0.2, 7]]), (x2, y2) => HEMP[(R(JT.st(x2, y2)[1]) & 1) ? 5 : JT.st(x2, y2)[0] > 1.2 ? 4 : 2]);   // a rope for a belt
      for (const [s, t, w] of [[19.6, -5.4, 3], [17, -7.4, 2], [13.4, -8.2, 3]]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), w, 2, SALT[4]); M.rect(R(q[0]) + 1, R(q[1]) + 2, w - 1, 1, SALT[2]); }
    });
    // a scrap of net at the hip
    const c = JT.at(-2.5, 0.5), cx = R(c[0]), cy = R(c[1]); for (let y = 0; y < 7; y += 2) for (let x = -5; x < 4; x += 2) L.px(cx + x + (y & 2 ? 1 : 0), cy + 4 + y, HEMP[2]);
  }, { sep: COAT[0] });
  // ---- the fur collar, the scarf under it; the head over it
  st.part((L) => {
    sculpt(L, JT.pts([[18.4, -8.6], [21, -8], [22, -3], [21, 5], [18.6, 7], [19, 0]]), WOOL, { bevel: 1.4, base: 0.5, contrast: 0.5 });
    sculpt(L, JT.pts([[15.5, -9.6], [20, -11.4], [24.6, -8], [25, -1], [23.4, 6.4], [19.6, 9.4], [15.6, 8], [17.4, 2], [16.6, -4]]), FUR, { bevel: 2.6, base: 0.74, contrast: 0.6 });
    for (const [s, t] of [[17, -9.6], [21.4, -10.2], [24.4, -5], [24, 3.4], [20.4, 8.4], [16.8, 6.4], [18.6, -6]]) { const q = JT.at(s, t); L.rect(R(q[0]), R(q[1]), 2, 2, FUR[5]); L.px(R(q[0]) + 1, R(q[1]) + 2, FUR[2]); }
  }, { sep: FUR[0] });
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // the harpoon's line, coiled over his near shoulder (it is on the iron when he throws)
  if (p.harp && !p.fhS) st.part((L) => { const c = JT.at(15, -5), cx = R(c[0]), cy = R(c[1]); for (const [rx, ry, tn] of [[5.5, 7, 2], [4, 5.4, 4], [2.6, 3.8, 3]]) for (let a = 0; a < 26; a++) { const t = (a / 26) * Math.PI * 2, x = R(cx + Math.cos(t) * rx), y = R(cy + Math.sin(t) * ry); L.rect(x, y, 2, 1, HEMP[t > 3.2 && t < 5.4 ? Math.min(5, tn + 1) : tn]); } }, { sep: HEMP[0] });
  if (p.puff) st.part((L) => breath(L, [hx + G0.mouth[0], hy + G0.mouth[1]], p.puff));
  // ---- the harpoon, the near arm over it
  if (p.harp) st.part((L) => harpoon(L, JS, p.glint), { sep: WOOD[0] });
  if (p.rope) st.under((L) => { const a = P(add(p.nh, [2, 0])), b = P([p.nh[0] + 60, p.nh[1] + 2 + (j & 1)]); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), HEMP[3]); L.line(R(a[0]), R(a[1]) + 1, R(b[0]), R(b[1]) + 1, HEMP[1]); const c = P(p.fh); L.line(R(c[0]), R(c[1]), R(a[0]), R(a[1]), HEMP[3]); });
  st.part((L) => arm(L, shN, p.nh, 0), { sep: COAT[0] });

  // ---- the moves' own
  let tip = tipS;
  if (name === 'cast') {
    if (j === 5) st.under((L) => smear(L, [[18, -80], [24, -62], [22, -40], [17, -18]].map(P), 8, SMEAR, { side: -1 }));
    if (p.burst) st.part((L) => { const q = P([tipS[0], -1]); rime(L, q, 8 + p.burst * 3, j, 9 + p.burst * 5); chips(L, [q[0], q[1] - 5], 4, j, 9); });
    tip = [tipS[0], -2];
  } else if (name === 'throw') { if (j === 6) st.under((L) => smear(L, [[-8, -55], [6, -56], [20, -50], [30, -42]].map(P), 8, SMEAR, { side: -1 })); tip = j <= 5 ? tipS : [p.nh[0] + 14, p.nh[1]]; }
  if (p.wall >= 1 && p.wall <= 5) st.part((L) => iceWall(st, L, p.hip[0] + 24, p.wall, j));
  if (p.wall === 6) st.part((L) => { chips(L, P([p.hip[0] + 28, -28]), 12, 5, 30); chips(L, P([p.hip[0] + 28, -10]), 6, 2, 16); });
  // the hat, coming off
  if (p.hatOff) st.part((L) => { const q = P([[16, -40], [24, -18], [28, -5]][p.hatOff - 1]), g = mk('hat', HAT, { y: OIL[2], Y: OIL[4], k: BLK[0] }); L.blit(g, R(q[0]) - 8, R(q[1]) - 4); });
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 7, p.low ? -44 : -54, 16, p.low ? 44 : 54], keep: (c) => GLOW.has(c), anch });
}
// the end of him: the greatcoat a low heap, its fur collar uppermost; the sou'wester beside it; the harpoon across it,
// its ice going to water
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [10, 9, 8, 8][k];
  st.part((L) => {
    const m = sculpt(L, [[-21, -1], [-19, -h * 0.5], [-12, -h], [-2, -h * 0.9], [6, -h * 0.55], [12, -3], [15, -1]].map(P), COAT, { bevel: 3, base: 0.48, contrast: 0.62 });
    inlay(L, m, (M) => { for (const x of [-9, -4]) { const q = P([x, -h * 0.5]); M.rect(R(q[0]), R(q[1]), 2, 2, BRASS[4]); } for (let x = -20; x < 14; x += 3) { const q = P([x, 0]); if (hash(x, 2, 1) < 0.6) M.rect(R(q[0]), R(q[1]) - 2, 3, 1, SALT[4]); } });
    sculpt(L, [[2, -h * 0.5], [6, -h - 1], [12, -h * 0.9], [15, -4], [10, -2], [4, -3]].map(P), FUR, { bevel: 2, base: 0.74, contrast: 0.6 });
    const b = P([-24, -1]); L.blit(mk('boot0', BOOT, SP(BLK)), R(b[0]) - 6, R(b[1]) - 3, { flip: true });
  }, { sep: COAT[0] });
  st.part((L) => { const g = mk('hat', HAT, { y: OIL[2], Y: OIL[4], k: BLK[0] }), q = P([24, -1]); L.blit(g, R(q[0]) - 8, R(q[1]) - 5); }, { sep: OIL[0] });
  const J = joint(P([-30, -h * 0.5 - 2]), 96, 3);
  st.part((L) => { haft(L, J, 0, 50, 1.1, WOOD, { bands: [10, 28, 44], bandR: BRASS }); if (k < 3) shard(L, J.at(51, 0), J.at([70, 66, 60][k], 0), [6.4, 5, 3.4][k], k ? 0 : 2); }, { sep: WOOD[0] });
  if (k > 0) st.under((L) => { const q = P([34, 0]); L.rect(R(q[0]) - k * 3, R(q[1]) - 1, k * 7, 1, ICE[4]); L.rect(R(q[0]) - k * 2, R(q[1]) - 1, k * 3, 1, FROST[5]); });
  if (k < 3) st.part((L) => breath(L, P([6, -h - 3 - k * 5]), k));
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { tailN: [-16, -4], tailF: [-10, -5], rope: [-2, -4], scarf: [8, -6] } });
}

// ---------------------------------------------------------------- his missiles
// the frost ring under the hero's feet; the ice that stands up out of it; the harpoon in the air (it flies to the right)
function marks() { return [0, 1].map((i) => { const im = new Img(44, 14); rime(im, [22, 12], 12, 3 + i, 16); im.rect(4, 11, 36, 1, FROST[i ? 5 : 3]); im.rect(8, 12, 28, 1, ICE[3]); im.outline(ICE[0]); return { img: im, ox: 22, oy: 12 }; }); }
function ices() { return [0.25, 0.7, 1, 1, 0.5].map((k, i) => { const im = new Img(44, 48), by = 46; teeth(im, by, [[7, 14, -2], [14, 30, 1], [21, 40, -1], [28, 32, 2], [36, 16, 2]].map(([x, h, ln], n) => [x, h * k * (0.85 + ((n + i) & 1) * 0.2), ln])); if (k > 0.5) rime(im, [22, by], 8, i, 16); im.outline(ICE[0]); return { img: im, ox: 22, oy: by }; }); }
function harps() { const im = new Img(84, 18), J = joint([4, 9], 90, 3); harpoon(im, J, 2); im.outline(ICE[0]); return [{ img: im, ox: 70, oy: 9 }]; }
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 13, [3, 4, 5, 9, 9, 4, 3, 3, 4, 4, 4, 4, 4], { ev: { 1: 'lay', 4: 'set', 6: 'ice' } }),
      throw: C('throw', 14, [3, 3, 4, 9, 9, 3, 3, 8, 8, 8, 8, 5, 4, 4], { ev: { 3: 'sight', 6: 'harpoon' } }),
      wall: C('wall', 10, [3, 4, 4, 6, 6, 6, 5, 9, 9, 5]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { mark: marks(), ice: ices(), harp: harps() },
  };
}

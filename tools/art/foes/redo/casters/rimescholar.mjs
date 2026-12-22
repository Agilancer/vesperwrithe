// The Rime Scholar (the Coven), remade from scratch. A frost-bitten savant bent over a long staff: an academic gown of
// cold blue stiff with rime at its hem and shoulders, a dark stole down its front, a great collar of grey fur, a soft
// doctor's cap with icicles along its brim, a white beard with ice in it, a red nose, one pale eye that looks at you,
// blue-white fingers, a frozen book at his hip; and the staff's head is a long shard of clear ice that catches the light.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap (the
// lances are drawn at each of their sixteen angles). The beard, the long scarf and the gown's two tippets are cloth the
// game hangs on him (src/foes/redo/rimescholar.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, FOES_ELEMENTS: E, ENV } = PAL;
const GOWN = E.rimecloth, STOLE = G.nightblue, FUR = E.wolf, SNOW = E.snow, ICE = ENV.ice, FROST = G.frost, WOOD = D.ebony, WINE = G.wine, HIDE = G.hide, BOOK = D.bookB, BRASS = G.brass;
const GOWN_F = dim(GOWN, 2), SNOW_F = dim(SNOW, 2);
const SMEAR = [FROST[2], FROST[3], FROST[4], FROST[5]];
const K = { w: 8, h: 52, n: 7 };
const GLOW = new Set([FROST[4], FROST[5], ICE[6], SNOW[5]]);
const ICED = [ICE[1], ICE[2], ICE[3], ICE[4], ICE[5], ICE[6]];

// ---------------------------------------------------------------- hand-pixelled parts
// the head: a-d the cap, I J the icicles on its brim, s S T the frost-bitten face, r the nose, k e the eye, w W the
// beard's root (the rest of it is cloth)
const HEAD = [
  '..JJabbbbbcccdd',
  '.Jabbbbbbccccddd',
  '.aabbbbbbccccddd',
  '..aabbbbcccddd',
  '.fFFFFFFFFFFFFf',
  '.fFfFFfFFfFFfFF',
  'J.I.kkkkkkkk.J',
  'J...ssSkeESTTr',
  '....sSSSSSTTrr',
  '....wWSSooSWW',
  '....wWWWWWWWW',
  '.....wWWWWWW',
  '......oooooo',];
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 2, 1, 1, 1, 1, 0, 0, 0, -1, -1, -2], up: [-2, -2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2] };
const cache = new Map();
function head(tilt, eye, iced) {
  const id = tilt + eye + (iced ? 'i' : ''); let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => ('.'.repeat(3 + off[i]) + r).padEnd(26, '.'));
  const pal = iced ? { a: ICE[1], b: ICE[2], c: ICE[3], d: ICE[4], f: ICE[4], F: ICE[5], I: ICE[5], J: ICE[6], s: ICE[2], S: ICE[3], T: ICE[4], r: ICE[4], k: ICE[1], e: ICE[5], E: ICE[5], w: ICE[4], W: ICE[5], o: ICE[1] }
    : { a: WINE[0], b: WINE[1], c: WINE[2], d: WINE[3], I: FROST[4], J: FROST[5], f: FUR[3], F: FUR[5], s: SNOW[1], S: SNOW[2], T: SNOW[3], r: WINE[4], k: STOLE[0], e: eye ? FROST[3] : STOLE[0], E: eye > 1 ? FROST[5] : eye ? FROST[4] : STOLE[1], w: SNOW[3], W: SNOW[5], o: STOLE[0] };
  g = grid(rows.join('\n'), pal); g.pivot = [10 + off[11], 11]; g.chin = [12 + off[12], 12]; g.mouth = [17 + off[9], 9];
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
const OPEN = `
  ..cd.d.
  .bcdcdd
  .bcddd.
  abcddcd
  abccc..
  .abb...`;
// the cap alone (it lies on what is left of him)
const CAP = `
  ..JJabbbbbcccdd
  .Jabbbbbbccccddd
  .aabbbbbbccccddd
  ..aabbbbcccddd
  .fFFFFFFFFFFFFf
  .fFfFFfFFfFFfFF
  J.I..I......J`;

// ---------------------------------------------------------------- ice and breath, as broken shapes
// a shard of ice from a to b (frame px), w wide at its waist: a lit face, a dark one, a white edge
function shard(L, a, b, w, glint) {
  const d = sub(b, a), l = hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], m = add(a, u, l * 0.34), at2 = (q, s) => add(q, n, s);
  L.poly([a, at2(m, -w * 0.5), b, at2(m, w * 0.5)], ICE[3]); L.poly([a, at2(m, -w * 0.5), b, m], ICE[5]); L.poly([add(a, u, l * 0.1), at2(m, -w * 0.28), add(a, u, l * 0.8), m], ICE[6]);
  L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), ICE[4]);
  if (glint) { const q = add(a, u, l * (0.3 + 0.12 * glint)); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, FROST[5]); L.px(R(q[0]) + 1, R(q[1]) - 2, FROST[5]); L.px(R(q[0]) - 2, R(q[1]) + 1, FROST[5]); }
}
// breath that smokes: a few torn wisps drifting from q
const breath = (L, q, age) => { for (const [x, y, w, c] of [[2, 0, 4, 3], [5 + age, -2 - age, 5, 4], [9 + age * 2, -5 - age * 2, 3, 3], [4 + age * 2, -6 - age * 2, 2, 4]]) { L.rect(R(q[0] + x), R(q[1] + y), w, 2, SNOW[c]); L.rect(R(q[0] + x) + 1, R(q[1] + y) - 1, w - 1, 1, SNOW[c + 1]); } };
// rime creeping on the floor about q: needles of unequal length
const rime = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + hash(i, seed, 1) * 0.9), d = r * (0.4 + hash(i, seed, 2) * 0.6), x = q[0] + (hash(i, seed, 3) - 0.3) * r * 1.4; L.line(R(x), R(q[1]), R(x + Math.cos(a) * d * 0.5), R(q[1] + Math.sin(a) * d), FROST[i & 1 ? 5 : 4]); } L.rect(R(q[0] - r * 0.5), R(q[1]) - 1, R(r * 1.6), 1, FROST[4]); };
const chips = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = hash(i, seed, 1) * Math.PI * 2, d = r * (0.5 + hash(i, seed, 2) * 0.5), c = [q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d * 0.9], l = 4 + hash(i, seed, 3) * 7; shard(L, add(c, [-Math.cos(a) * l * 0.4, -Math.sin(a) * l * 0.4]), add(c, [Math.cos(a) * l * 0.6, Math.sin(a) * l * 0.6]), 2.5 + hash(i, seed, 4) * 2.5, 0); } };

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-2, -30], lean: 15, head: 'level', nf: [4, 0], ff: [-7, 0], nh: [15, -36], ang: 165, grip: 28, fh: [8, -31], fhand: 'open', fhS: null, eye: 1, glint: 1, flv: 0, iced: 0, block: 0, orbs: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the lance: the staff couched like a spear and drawn back, the shard blazing, held on a sightline; then the thrust
  cast: {
    hip: [[0, 0], [-1, 0], [-3, 1], [-4, 1], [-4, 1], [1, 1], [4, 2], [4, 2], [3, 1], [1, 0], [0, 0], [0, 0]],
    lean: [15, 9, 3, -3, -3, 18, 30, 30, 24, 21, 18, 15],
    nh: [[10, -38], [3, -40], [-3, -41], [-5, -41], [-6, -41], [10, -40], [19, -39], [19, -39], [17, -38], [16, -37], [15, -36], [15, -36]],
    ang: [144, 117, 99, 93, 93, 93, 93, 96, 120, 144, 159, 165], grip: [28, 26, 24, 24, 24, 24, 24, 24, 26, 28, 28, 28],
    fhS: [null, 34, 36, 36, 36, 36, 36, 36, 34, null, null, null],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1], glint: [1, 2, 3, 4, 4, 4, 2, 1, 1, 1, 1, 1],
    nf: [[4, 0], [4, 0], [4, 0], [4, 0], [4, 0], [7, 2], [11, 0], [11, 0], [10, 0], [8, 0], [6, 1], [4, 0]],
  },
  // the fan: the staff lifted upright over his head, three shards drawn out of the air one by one before him, held;
  // then he chops the staff down and they go, one after another
  volley: {
    hip: [[0, 0], [0, -1], [0, -1], [-1, -2], [-1, -2], [-1, -2], [2, 2], [2, 3], [2, 2], [1, 1], [0, 0], [0, 0], [0, 0], [0, 0]],
    lean: [15, 9, 6, 3, 3, 3, 27, 30, 27, 24, 21, 18, 15, 15],
    head: ['level', 'up', 'up', 'up', 'up', 'up', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[13, -42], [9, -52], [6, -58], [5, -60], [5, -61], [5, -60], [17, -44], [18, -40], [17, -38], [16, -37], [15, -36], [15, -36], [15, -36], [15, -36]],
    ang: [171, 180, 186, 189, 189, 189, 126, 117, 129, 147, 159, 165, 165, 165],
    fh: [[9, -34], [14, -44], [19, -52], [22, -56], [22, -57], [22, -56], [14, -36], [10, -32], [8, -31], [8, -31], [8, -31], [8, -31], [8, -31], [8, -31]],
    orbs: [0, 0, 1, 2, 3, 3, 3, 2, 1, 0, 0, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1], glint: [1, 2, 3, 4, 3, 4, 2, 1, 1, 1, 1, 1, 1, 1],
  },
  // the black ice: he crouches and sets the shard to the floor like a pen, rime creeping out from it, held; then he
  // draws it forward and the ice runs out along the ground
  castIce: {
    hip: [[0, 2], [-1, 6], [-2, 9], [-3, 10], [-3, 10], [0, 10], [2, 10], [2, 10], [1, 8], [0, 6], [0, 3], [0, 1], [0, 0]],
    lean: [21, 30, 36, 39, 39, 42, 45, 45, 39, 33, 27, 21, 15],
    head: ['level', 'down', 'down', 'down', 'down', 'down', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[14, -38], [11, -36], [8, -32], [7, -30], [7, -30], [11, -27], [16, -25], [16, -25], [15, -28], [15, -32], [15, -35], [15, -36], [15, -36]],
    ang: [135, 90, 54, 39, 39, 48, 57, 57, 81, 111, 141, 159, 165], grip: [28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    fhS: [null, null, 12, 12, 12, 12, 12, 12, null, null, null, null, null],
    nf: [[6, 0], [8, 0], [10, 0], [10, 0], [10, 0], [10, 0], [11, 0], [11, 0], [10, 0], [8, 0], [6, 0], [5, 0], [4, 0]],
    ff: [[-8, 0], [-10, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-12, 0], [-11, 0], [-10, 0], [-9, 0], [-8, 0], [-7, 0]],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1], glint: [1, 1, 2, 3, 4, 4, 2, 1, 1, 1, 1, 1, 1], creep: [0, 0, 1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0], run: [0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0],
    low: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  },
  // the ward: he hugs the staff to him and the ice closes over him (keys 2 to 5 are the block: whole, chipped, cracked
  // through); it bursts; he is left bent and shivering
  freeze: {
    hip: [[0, 1], [0, 2], [0, 2], [0, 2], [0, 2], [0, 2], [0, 4], [-1, 5], [1, 5], [-1, 4], [0, 1]],
    lean: [18, 21, 21, 21, 21, 21, 30, 33, 33, 30, 21],
    head: ['down', 'down', 'down', 'down', 'down', 'down', 'down', 'down', 'down', 'down', 'level'],
    nh: [[9, -38], [6, -40], [6, -40], [6, -40], [6, -40], [6, -40], [8, -36], [7, -34], [9, -34], [7, -34], [12, -36]],
    ang: [174, 180, 180, 180, 180, 180, 174, 177, 174, 177, 168], grip: [28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    fh: [[6, -34], [3, -38], [3, -38], [3, -38], [3, -38], [3, -38], [5, -32], [3, -31], [5, -31], [3, -31], [7, -31]], fhand: ['fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'open'],
    block: [0, 1, 2, 3, 4, 5, 6, 0, 0, 0, 0], shiver: [0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0], eye: [1, 1, 0, 0, 0, 2, 2, 1, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-6, -12, -3, 9], head: ['up', 'up', 'level', 'level'],
    nh: [[16, -42], [18, -44], [16, -40], [15, -37]], ang: [156, 147, 156, 162], fh: [[-6, -34], [-9, -38], [-4, -34], [5, -32]], eye: [2, 2, 2, 1], chips: [1, 2, 0, 0],
    ff: [[-9, 0], [-11, 0], [-10, 0], [-8, 0]], nf: [[3, 2], [1, 0], [1, 0], [3, 0]],
  },
  // struck, the cold he keeps takes him: it climbs him from the feet, he stands a moment a statue of ice, tips, and
  // breaks on the floor (the heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 1], [-3, 1], [-3, 1], [-2, 2], [1, 8], [4, 17]],
    lean: [-12, -6, -3, 6, 36, 72], head: ['up', 'up', 'up', 'level', 'level', 'level'],
    nh: [[16, -44], [15, -46], [15, -46], [16, -44], [22, -30], [26, -12]], ang: [153, 150, 150, 147, 117, 96], fh: [[-8, -36], [-9, -40], [-9, -40], [-8, -40], [4, -34], [14, -22]],
    nf: [[3, 0], [3, 0], [3, 0], [3, 0], [0, 0], [-6, 0]], ff: [[-9, 0], [-9, 0], [-9, 0], [-9, 0], [-11, 0], [-14, 0]],
    iced: [0, 1, 2, 3, 3, 3], eye: [2, 2, 1, 0, 0, 0], glint: [2, 2, 3, 4, 2, 1], creep: [0, 1, 2, 0, 0, 0], low: [0, 0, 0, 0, 1, 1], chips: [0, 0, 0, 0, 0, 2],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [27, 9, 6], head: ['level', 'up', 'down'], nf: [[5, 0], [3, 5], [6, 2]], ff: [[-8, 0], [-7, 3], [-5, 5]], nh: [[15, -31], [14, -42], [13, -44]], ang: [159, 171, 177], fh: [[9, -27], [2, -34], [-5, -44]] },
  land: { hip: [[0, 7], [0, 3]], lean: [30, 21], head: ['down', 'level'], nf: [[6, 0], [5, 0]], ff: [[-9, 0], [-8, 0]], nh: [[16, -30], [15, -34]], ang: [156, 162], fh: [[10, -25], [9, -29]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    p.hip = [-2, -30 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [15, 15, 15, 18, 18, 18, 15, 15][j]; p.nh = [15 + (j === 6 ? 1 : 0), -36 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
    p.fh = [8 + [0, 1, 0, 1, 0, 0, 0, 0][j], -31 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.eye = [1, 1, 1, 1, 2, 2, 1, 0][j]; p.glint = [1, 2, 3, 4, 1, 1, 1, 1][j]; p.puff = [0, 0, 0, 0, 1, 2, 3, 0][j];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-3 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [-1, -30 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 21; p.nh = [17, -36 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.ang = [162, 162, 165, 165, 162, 162, 159, 159][j];
    p.fh = [6 + [3, 2, 0, -2, -3, -2, 0, 2][j], -29]; p.fhand = 'fist'; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.glint = 1 + (j >> 1);
  }
  return p;
}

// ---------------------------------------------------------------- the staff and its shard, in its own frame
function staff(L, JS, p, iced) {
  haft(L, JS, 0, 52, 1.1, iced ? ICED : WOOD, { bands: [14, 30, 46], bandR: iced ? ICED : BRASS });
  sculpt(L, JS.pts([[50, -2.6], [54, -3.4], [55, 3.4], [50, 2.6]]), iced ? ICED : BRASS, { bevel: 1, base: 0.6, contrast: 0.5 });   // the socket
  shard(L, JS.at(53, -0.5), JS.at(72, 1.5), 7.5, p.glint || 0);
  shard(L, JS.at(54, -2.5), JS.at(63, -6), 3.4, 0); shard(L, JS.at(54, 2.5), JS.at(60, 5.5), 2.6, 0);
}
// the block he freezes himself into (world points; key b: 1 closing over him, 2-3 whole, 4 chipped, 5 cracked through)
const BLOCK = [[-17, 0], [-19, -30], [-13, -58], [2, -71], [16, -61], [21, -28], [18, 0]];
function iceBlock(st, L, p, j) {
  const { P } = st, b = p.block, k = b === 1 ? 0.56 : 1, B = BLOCK.map(([x, y]) => P([x + p.hip[0] + 2, y * k])), q = (x, y) => P([x + p.hip[0] + 2, y * k]);
  L.poly(B, ICE[3]);
  L.poly([q(-17, 0), q(-19, -30), q(-13, -58), q(-7, -40), q(-9, 0)], ICE[5]); L.poly([q(-13, -58), q(2, -71), q(16, -61), q(4, -52), q(-7, -40)], ICE[4]); L.poly([q(11, 0), q(12, -34), q(16, -61), q(21, -28), q(18, 0)], ICE[2]);
  L.poly([q(-15, -30), q(-12, -55), q(-10, -40), q(-12, -4)], ICE[6]);
  if (b > 1) {
    // him inside it: a dark shape, the staff's line, his one eye
    L.poly([q(-7, -2), q(-8, -20), q(-6, -34), q(-7, -43), q(-3, -47), q(8, -47), q(11, -42), q(9, -37), q(7, -30), q(11, -27), q(9, -22), q(8, -2)], ICE[2]); L.poly([q(-6, -49), q(-2, -54), q(3, -58), q(8, -56), q(11, -52), q(15, -48), q(-8, -47)], ICE[1]);
    for (const [x, y, l] of [[5, -42, 7], [3, -40, 5], [7, -40, 4]]) { const c = q(x, y); L.rect(R(c[0]), R(c[1]), 2, l, ICE[3]); }   // his beard
    const s0 = q(10, -4), s1 = q(6, -64); L.line(R(s0[0]), R(s0[1]), R(s1[0]), R(s1[1]), ICE[0]);
    const e = q(8, -45); L.rect(R(e[0]), R(e[1]), 2, 1, b === 5 ? FROST[5] : ICE[5]);
    const g = q(-14 + ((j * 5) % 24), -46 + ((j * 7) % 30)); L.line(R(g[0]), R(g[1]), R(g[0]) + 4, R(g[1]) - 5, FROST[5]); L.line(R(g[0]) + 2, R(g[1]) + 1, R(g[0]) + 5, R(g[1]) - 3, FROST[5]);
  }
  const crack = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const a = q(...pts[i]), c = q(...pts[i + 1]); L.line(R(a[0]), R(a[1]), R(c[0]), R(c[1]), FROST[5]); } };
  if (b >= 4) { crack([[14, -44], [8, -36], [11, -27], [4, -20]]); crack([[8, -36], [2, -38]]); }
  if (b >= 5) { crack([[-16, -22], [-9, -28], [-6, -18], [0, -14], [4, -20]]); crack([[-9, -28], [-10, -40], [-4, -46]]); crack([[0, -14], [-2, -4]]); crack([[11, -27], [18, -24]]); }
  shard(L, q(4, -66), q(7, -86), 7, b === 5 ? 4 : 2);   // the staff's shard stands out of its top
  shard(L, q(-15, -4), q(-27, -22), 7, 0); shard(L, q(16, -3), q(26, -14), 5, 0); shard(L, q(-12, -50), q(-19, -64), 5, 0);   // lesser crystals grown out of its sides
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  if (p.shiver) p.hip = add(p.hip, [p.shiver === 2 ? 1 : 0, 0]);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(18, 0.5), shN = wT(17.5, -1.5), shF = wT(17, 2.5), ic = (lvl, Rp) => (p.iced >= lvl ? ICED : Rp);
  const butt = add(p.nh, dir(p.ang), -p.grip), JS = joint(P(butt), p.ang, 3), wS = (s, t = 0) => W(JS.at(s, t)), tipS = wS(72, 1);
  const fh = p.fhS ? wS(p.fhS, 0) : p.fh;
  const G0 = head(p.head, p.eye, p.iced >= 3), hq = add(add(neck, dir(180 - p.lean), 3), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const anch = { beard: W([hx + G0.chin[0], hy + G0.chin[1]]), scarf: wT(18, -5), tipN: wT(12, -5.5), tipF: wT(13, -3) };
  const body = [p.hip[0] - 6, p.low ? -42 : -52, 16, p.low ? 42 : 52];
  if (p.block >= 2 && p.block <= 5) {
    st.part((L) => iceBlock(st, L, p, j));
    st.aim([p.hip[0], -30]);
    return st.done({ body: [p.hip[0] - 15, -62, 34, 62], keep: (c) => GLOW.has(c), anch: { beard: [p.hip[0] + 8, -44], scarf: [p.hip[0] - 2, -46], tipN: [p.hip[0] - 4, -40], tipF: [p.hip[0] - 3, -40] } });
  }
  const arm = (L, sh, hand, far, kind) => {
    const C = p.iced >= 2 ? ICED : far ? GOWN_F : GOWN, S = p.iced >= 2 ? ICED : far ? dim(HIDE, 1) : HIDE, el = ikp(sh, hand, 9, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2.5 / l);
    st.limb(L, sh, el, 3.6, 3.3, C, { belly: 0.1, bevel: 2.4, base: far ? 0.5 : 0.8, contrast: 0.5 });
    st.limb(L, el, wr, 3.1, 4.2, C, { belly: 0, bevel: 2.4, base: far ? 0.5 : 0.8, contrast: 0.5, cap: 0 });
    const cu = joint(P(wr), angOf(P(el), P(wr)), 3); sculpt(L, cu.pts([[-2, -4.8], [1, -5], [1.4, 5], [-2, 4.8]]), p.iced >= 2 ? ICED : far ? dim(FUR, 1) : FUR, { bevel: 1.2, base: 0.66, contrast: 0.5 });   // the fur cuff
    st.stamp(L, kind === 'open' ? mk('open' + far + (p.iced >= 2), OPEN, SP(S)) : mk('fist' + far + (p.iced >= 2), FIST, SP(S)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, q, far) => {
    const B = p.iced >= 1 ? ICED : far ? dim(HIDE, 1) : HIDE, knee = [(p.hip[0] + q[0]) / 2 + 2, min(-4, max(-16, p.hip[1] + 14)) - q[1] * 0.4], an = [q[0] - 0.5, -3.5 - q[1]];
    st.limb(L, knee, an, 3.2, 2.7, B, { belly: 0.12, bevel: 2, base: far ? 0.45 : 0.56, contrast: 0.6 });
    st.stamp(L, mk('boot' + far + (p.iced >= 1), BOOT, SP(B)), [2, 3], [q[0], -q[1] - 0.01]);
    if (p.iced < 1) { const c = P([q[0] - 0.5, -8 - q[1]]); L.rect(R(c[0]) - 3, R(c[1]), 6, 2, far ? FUR[2] : FUR[4]); L.rect(R(c[0]) - 3, R(c[1]), 3, 1, far ? FUR[3] : FUR[5]); }   // the boot's fur top
  };

  // ---- behind him: the far arm
  st.part((L) => arm(L, shF, fh, 1, p.fhS ? 'fist' : p.fhand));
  // ---- legs; the gown's skirt to the shin, its hem lagging behind his stride and white with rime
  st.part((L) => { leg(L, p.ff, 1); leg(L, p.nf, 0); }, { sep: HIDE[0] });
  const xb = min(p.nf[0], p.ff[0]) - 5 - (p.lag || 0), xf = max(p.nf[0], p.ff[0]) + 4 - (p.lag || 0) * 0.5, hemY = min(-7, p.hip[1] + 21) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    const Rg = ic(1, GOWN), m = drape(L, [-6, -3, 0, 3, 5.8].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0) + (i === 0 ? -1 : 0)])), Rg, { folds: 4, depth: 0.36, base: 0.52, phase: name === 'walk' ? j * 0.25 : 0 });
    if (p.iced < 1) {
      for (let x = 0; x < m.w; x++) { let yb = -1; for (let y = m.h - 1; y >= 0; y--) if (m.a(x, y)) { yb = y; break; } if (yb < 0) continue; const tall = hash(x >> 1, 9, 3) < 0.4 ? 3 : hash(x >> 1, 9, 4) < 0.5 ? 2 : 1; for (let d = 0; d < tall; d++) if (m.a(x, yb - d)) L.px(x, yb - d, d === tall - 1 && tall > 1 ? SNOW[3] : SNOW[5]); }   // rime on the hem
      inlay(L, m, (M) => M.poly([JT.at(1, 2.4), JT.at(1, 5.2), P([xf - 1.5, hemY]), P([xf - 5, hemY])], (x, y) => STOLE[(x + y) % 7 === 0 ? 3 : 2]));   // the stole's fall
      const bq = P([p.hip[0] - 1, p.hip[1] + 6]); L.rect(R(bq[0]) - 2, R(bq[1]), 5, 6, BOOK[2]); L.rect(R(bq[0]) - 2, R(bq[1]), 5, 1, SNOW[5]); L.rect(R(bq[0]) - 2, R(bq[1]) + 1, 1, 5, BOOK[4]); L.rect(R(bq[0]), R(bq[1]) + 3, 2, 1, BRASS[5]);   // the frozen book at his hip
    }
  }, { sep: GOWN[0] });
  // ---- the trunk, the stole down its front, the belt; rime on the shoulders
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -6], [6, -6.6], [12, -7.4], [17, -6.2], [19.5, -2], [19.5, 3], [16, 5.8], [8, 5.6], [0, 5.9], [-1.5, 0]]), ic(2, GOWN), { bevel: 4, base: 0.4, contrast: 0.56 });
    if (p.iced < 2) inlay(L, m, (M) => {
      sculpt(M, JT.pts([[20, 1.6], [20, 6.5], [0, 6.8], [0, 2.4]]), STOLE, { bevel: 1.4, base: 0.56, contrast: 0.5 });
      for (const s of [4.5, 9.5, 14.5]) { const q = JT.at(s, 4.2); M.rect(R(q[0]), R(q[1]), 2, 1, BRASS[5]); }
      M.poly(JT.pts([[-0.2, -7], [2, -7], [2, 7], [-0.2, 7]]), (x2, y2) => HIDE[JT.st(x2, y2)[0] > 1.1 ? 3 : 1]);
      for (const [s, t, w] of [[18.6, -5, 3], [16.4, -7, 2], [13, -7.6, 3], [9.6, -7.2, 2]]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), w, 2, SNOW[5]); M.rect(R(q[0]) + 1, R(q[1]) + 2, w - 1, 1, SNOW[3]); }
    });
  }, { sep: GOWN[0] });
  // ---- the fur collar, in tufts; the head over it
  st.part((L) => {
    const Rf = ic(3, FUR);
    sculpt(L, JT.pts([[13.5, -9.4], [18, -11], [22.6, -7.4], [23, 0], [21.4, 6.4], [17.6, 9.6], [13.6, 8.4], [15.4, 2], [14.6, -4]]), Rf, { bevel: 2.6, base: 0.72, contrast: 0.6 });
    for (const [s, t] of [[15, -9.6], [19.4, -10], [22.4, -4.6], [22, 3.4], [18.4, 8.6], [14.8, 6.6], [16.6, -6], [18, 3]]) { const q = JT.at(s, t); L.rect(R(q[0]), R(q[1]), 2, 2, Rf[5]); L.px(R(q[0]) + 1, R(q[1]) + 2, Rf[2]); }
  }, { sep: FUR[0] });
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: STOLE[0] });
  if (p.puff) st.part((L) => breath(L, [hx + G0.mouth[0], hy + G0.mouth[1]], p.puff));
  // ---- the staff, the near arm over it
  st.part((L) => staff(L, JS, p, p.iced >= 3), { sep: WOOD[0] });
  st.part((L) => arm(L, shN, p.nh, 0, 'fist'), { sep: GOWN[0] });
  if (p.block === 1) st.part((L) => iceBlock(st, L, p, j));

  // ---- the moves' own
  let tip = tipS;
  if (name === 'cast') { if (j === 5 || j === 6) st.under((L) => smear(L, [add(tipS, [-34, 0]), add(tipS, [-22, 0]), add(tipS, [-10, 0]), tipS].map(P), 7, SMEAR, { side: -1 })); }
  else if (name === 'volley') {
    const spots = [[24, -70], [33, -60], [40, -49]];
    if (p.orbs) st.part((L) => spots.forEach((q, i) => { const n = j <= 5 ? p.orbs - i : j - 5 <= i ? 3 : 0; if (n <= 0) return; const a = P(q), l = n >= 3 ? 9 : n === 2 ? 6 : 3; shard(L, [a[0] - l, a[1] + l * 0.4], [a[0] + l, a[1] - l * 0.4], n >= 3 ? 4.4 : 3, n >= 3 ? 1 + ((j + i) & 1) : 0); }));
    if (j === 6) st.under((L) => smear(L, [[2, -84], [14, -82], [26, -74], [34, -62]].map(P), 9, SMEAR, { side: -1 }));
    tip = spots[1];
  } else if (name === 'castIce') {
    const fq = [tipS[0], -1];
    if (p.creep) st.part((L) => rime(L, P(fq), 4 + p.creep * 3, 5, 5 + p.creep * 4));
    if (p.run) st.part((L) => {
      const q = P([fq[0] + 2, 0]), len = [0, 20, 44, 60][p.run];
      L.poly([[q[0] - 4, q[1]], [q[0] + 2, q[1] - 3], [q[0] + len * 0.6, q[1] - 2], [q[0] + len, q[1] - 4], [q[0] + len + 5, q[1]]], ICE[1]); L.rect(R(q[0]) + 3, R(q[1]) - 2, R(len * 0.4), 1, ICE[5]); L.rect(R(q[0] + len * 0.55), R(q[1]) - 2, R(len * 0.2), 1, FROST[5]);
      rime(L, [q[0] + len, q[1]], 7, p.run, 12);
    });
    tip = [fq[0] + 6, -2];
  }
  if (p.creep && name === 'death') st.part((L) => rime(L, P([p.hip[0], -1]), 6 + p.creep * 3, 3, 10 + p.creep * 5));
  if (p.chips) st.part((L) => chips(L, P(name === 'hurt' ? tipS : [p.hip[0] + 14, -8]), 3 + p.chips * 2, j, 8 + p.chips * 5));
  if (p.block === 6) st.part((L) => { chips(L, P([p.hip[0] + 2, -34]), 13, 7, 34); chips(L, P([p.hip[0] + 2, -30]), 7, 3, 20); });
  st.aim(tip);
  return st.done({ body, keep: (c) => GLOW.has(c), anch });
}
// the end of him: broken ice, low on the floor; his cap on it, the staff's shard lying before it
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, sp = [0, 3, 5, 6][k];
  st.part((L) => {
    for (const [x, w, h, s] of [[-17, 9, 6, 1], [-6, 13, 9, 2], [7, 10, 7, 3], [17, 7, 4, 4], [-25, 6, 3, 5]]) {
      const x0 = x + Math.sign(x) * sp * 0.6, hh = h - (k > 0 ? 1 : 0);
      sculpt(L, [[x0 - w * 0.5, 0], [x0 - w * 0.36, -hh * 0.7], [x0 - w * 0.05, -hh], [x0 + w * 0.3, -hh * 0.6 - (s & 1)], [x0 + w * 0.5, 0]].map(P), ICED, { bevel: 1.6, base: 0.5, contrast: 0.7, spec: true });
    }
    if (k === 0) chips(L, P([0, -10]), 9, 4, 22);
    for (const [x, y] of [[-12, -1], [13, -1], [24, -1], [-30, -1]]) { const q = P([x + Math.sign(x) * sp, y]); L.rect(R(q[0]), R(q[1]) - 1, 3, 1, ICE[5]); L.px(R(q[0]) + 1, R(q[1]) - 2, FROST[5]); }
  }, { sep: ICE[0] });
  // the cap, fallen on the biggest piece; a hand of ice
  st.part((L) => { const g = mk('cap', CAP, { a: WINE[0], b: WINE[1], c: WINE[2], d: WINE[3], f: FUR[3], F: FUR[5], I: FROST[4], J: FROST[5] }), q = P([-6, -9 + (k > 0 ? 1 : 0)]); L.blit(g, R(q[0]) - 9, R(q[1]) - 4); }, { sep: STOLE[0] });
  const JS = joint(P([-24 + (k < 2 ? 0 : 0), -2]), 90, 3);
  st.part((L) => staff(L, JS, { glint: [3, 2, 1, 4][k] }, false), { sep: WOOD[0] });
  if (k < 3) st.part((L) => breath(L, P([4, -12 - k * 5]), k));
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { beard: [8, -3], scarf: [-10, -6], tipN: [-14, -4], tipF: [-2, -4] } });
}

// ---------------------------------------------------------------- his missiles
// the lance at each of its sixteen angles (0 flies right, then clockwise): drawn there, never turned
function lances() {
  return Array.from({ length: 16 }, (_, i) => { const im = new Img(30, 30), a = (i / 16) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], c = [15, 15]; shard(im, [c[0] - u[0] * 11, c[1] - u[1] * 11], [c[0] + u[0] * 12, c[1] + u[1] * 12], 5, 1); im.outline(ICE[0]); return { img: im, ox: 15, oy: 15 }; });
}
// the black ice: the crest that runs along the floor, and the sheet it leaves (two cuts of it)
function crests() {
  return [0, 1, 2].map((i) => { const im = new Img(30, 20); rime(im, [14, 18], 9, i + 2, 15); im.poly([[4, 18], [10, 14], [18, 15], [26, 18]], ICE[1]); im.rect(9, 16, 8, 1, ICE[5]); im.outline(ICE[0]); return { img: im, ox: 15, oy: 18 }; });
}
function sheets() {
  return [0, 1].map((i) => { const im = new Img(34, 8); im.poly(i ? [[1, 6], [5, 3], [14, 4], [22, 2], [31, 4], [33, 6]] : [[1, 6], [6, 4], [13, 2], [24, 3], [29, 4], [33, 6]], ICE[1]); im.rect(i ? 7 : 10, 4, i ? 9 : 7, 1, ICE[4]); im.rect(i ? 19 : 20, 4, i ? 5 : 6, 1, FROST[5]); im.rect(4, 5, 3, 1, ICE[3]); im.outline(ICE[0]); return { img: im, ox: 17, oy: 6 }; });
}
function bits() {
  return [0, 1, 2, 3].map((i) => { const im = new Img(16, 16), a = i * 1.1 + 0.4, u = [Math.cos(a), Math.sin(a)]; shard(im, [8 - u[0] * 5, 8 - u[1] * 5], [8 + u[0] * 6, 8 + u[1] * 6], 4, 0); im.outline(ICE[0]); return { img: im, ox: 8, oy: 8 }; });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 3: 'sight', 6: 'lance' } }),
      volley: C('volley', 14, [3, 3, 5, 6, 8, 8, 3, 9, 9, 4, 4, 4, 4, 4], { ev: { 6: 'fan' } }),
      castIce: C('castIce', 13, [3, 4, 4, 9, 9, 3, 3, 4, 4, 4, 4, 4, 4], { ev: { 6: 'ice' } }),
      freeze: C('freeze', 11, [3, 4, 5, 6, 6, 14, 5, 10, 10, 10, 6], { ev: { 6: 'burst' } }),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 8, 4, 4, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { lance: lances(), crest: crests(), sheet: sheets(), bit: bits() },
  };
}

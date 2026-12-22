// The Turnkey (the Gaol), remade from scratch. A stooped, heavy, suspicious warder: a sleeveless leather jerkin over a
// sack shirt and gartered hose, big boots, an iron skullcap with a flap down his neck, a great nose, a
// squint, a jaw of stubble; a horn lantern held out before him at arm's length, a great ring of keys at his belt that
// swings and fans as he moves, and a man-catcher: a long pole with a sprung iron collar at its end, couched low and
// pointing up past your throat.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. A rag
// at his belt and the cap's strap are cloth the game hangs on him (src/foes/redo/turnkey.js): this painter gives their
// hoists. The keys and the lantern are painted here, and lag a key behind the hand and the hip that carry them.
import { clip, joint, sculpt, inlay, haft, angOf, ikp, add, sub, dir, dim, mix, grid, Img, R, PAL, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const JERK = G.hide, SHIRT = D.sack, HOSE = G.moss, CAP = ENV.iron, SKIN = D.skin, WOOD = ENV.wood, IRON = G.steel, BRASS = G.brass, FIRE = ENV.flame, BLK = G.black, BOOTR = ENV.wood;
const JERK_F = dim(JERK, 1), SHIRT_N = dim(SHIRT, 1), SHIRT_F = dim(SHIRT, 2), SKIN_F = dim(SKIN, 1);
const K = { w: 7, h: 54, n: 7 };
const GLOW = new Set([FIRE[2], FIRE[3], FIRE[4], FIRE[5], IRON[6], BRASS[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: K k q the iron skullcap and the flap down his neck, r its leather band, l S s the face, h the brow, e W the
// squinting eye, n N the great nose, b t the stubble, o the mouth. Level, thrown back, pitched forward, face down
const HEADS = {
  level: [`
    .....qkKKkk....
    ...qkkKKKKkk...
    ..qkkkKKKKKkk..
    ..qkkkkKKKkkk..
    ..qrrrrrrrrrrq.
    ..qkqsSShhhhS..
    ..qkssSSSeWSln.
    ..qk.sSlSSSSlnn
    ..qk.ssSSSSSNnn
    ...q.bsSSSoooN.
    .....bbstbStb..
    ......bbbttbb..
    .......bbbbb...`, 8, 12, [2, 9]],
  up: [`
    ...qkkKKk......
    ..qkkKKKKkk....
    .qkkkKKKKKkk...
    .qkkkkKKKkkr...
    .qrrkkkkrrrhh..
    .qkqrrrrsSSeWln
    .qksssSSSSSSlnn
    ..qksSSlSSSSSnn
    ..qk.sSSSSSSSo.
    ...q.bsSSSSoo..
    .....bbsStbb...
    ......bbttb....
    .......bbb.....`, 7, 12, [2, 9]],
  down: [`
    ......qkkkkk...
    ....qkkKKKKKk..
    ...qkkkKKKKKKk.
    ..qkkkkKKKKKkk.
    ..qkkkkkkkkkkr.
    ..qkqrrrrrrrrr.
    ..qkkssSShhhhh.
    ...qkssSSSeWSl.
    ...qk.sSSSSSSln
    ....q.bsSSSSlnn
    ......bbsSooNn.
    .......bbbtbb..
    ........bbbb...`, 8, 12, [3, 9]],
  prone: [`
    ....qkkkkkkk...
    ..qkkkkkKKKKk..
    ..kkrkkkKKKKKk.
    .sSSrkkkkKKKKk.
    .bSSSrkkkkKKKk.
    .bsSSrrkkkkkkq.
    .bbSSheSrkkkq..
    ..bboSSlSrrq...
    ....oSnnl......
    .....snn.......`, 1, 5, [3, 1]],
};
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g; const [px, u, v, flap] = HEADS[tilt];
  g = grid(px, { K: CAP[4], k: CAP[3], q: CAP[1], r: JERK[2], l: SKIN[4], S: SKIN[3], s: SKIN[2], h: BLK[0], e: BLK[0], W: eye > 1 ? FIRE[4] : eye ? SKIN[5] : BLK[0], n: SKIN[4], N: SKIN[2], b: SKIN[1], t: SKIN[2], o: SKIN[0] });
  g.pivot = [u, v]; g.flap = flap; cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[0], b: S[1], c: S[2], d: S[3], e: S[4], f: S[5] ?? S[4] });
// a heavy boot: flat, with the heel off the ground, with the toe let down behind him
const BOOTS = { flat: [`
  .bccd.....
  .bccde....
  abbccdee..
  abbccddeef
  aaaabbbbcc`, 3, 4], heel: [`
  .bccde....
  bbccdde...
  abbccddee.
  .aabbccdef
  ....aabbcc`, 3, 4], toe: [`
  .bcde
  .bcde
  abcdd
  abccd
  .abcd
  .abcd
  ..abb`, 2, 6] };
const FIST = [`
  .dee..
  cdeeed
  cdcdce
  bcdcdc
  .bcbc.`, 2, 2], OPEN = [`
  ....e..e
  ..d.ede.
  .cddee..
  bcdddee.
  bccdd..e
  .bc.....`, 2, 3];

// ---------------------------------------------------------------- the lantern, the keys, the man-catcher
// the horn lantern hung from q (frame px), leaning `lean` px over its height as it swings: shut it glows amber through
// the horn; its shutter thrown open the horn is one white glare
function lantern(L, q, lean = 0, glow = 1, open = 0) {
  const x0 = R(q[0]), y0 = R(q[1]), row = (y, a, w, c) => L.rect(x0 + a + R((lean * y) / 13), y0 + y, w, 1, c), dot = (y, a, c) => row(y, a, 1, c);
  row(-1, -1, 3, BRASS[5]); dot(0, -1, BRASS[4]); dot(0, 1, BRASS[4]); row(1, -1, 3, BRASS[3]);                       // its ring
  row(2, -1, 3, BLK[3]); row(3, -2, 5, BLK[3]); row(4, -3, 7, BLK[2]); dot(3, 1, BLK[5]); dot(4, 2, BLK[4]); row(5, -4, 9, BRASS[5]);   // its cap
  for (let y = 6; y < 12; y++) {
    row(y, -3, 7, glow ? FIRE[open ? 4 : y > 9 ? 2 : 3] : CAP[1]); if (glow) row(y, open ? -2 : -1, open ? 5 : 3, open || y < 10 ? FIRE[5] : FIRE[3]); else dot(y, 1, CAP[3]);
    if (!open) { dot(y, -3, BLK[1]); dot(y, 0, BLK[1]); } dot(y, 3, BLK[1]);
  }
  row(12, -4, 9, BRASS[4]); row(13, -3, 7, BLK[2]);
}
// the glare of it, thrown forward: wedges of light out of the shutter, no two keys alike
function glare(L, c, k) {
  const fan = { 1: [[-26, 13], [4, 17], [30, 12]], 2: [[-58, 14], [-34, 27], [-12, 20], [8, 33], [27, 21], [48, 26]], 3: [[-49, 24], [-24, 21], [-3, 33], [17, 24], [38, 30], [62, 14]], 4: [[-60, 20], [-40, 20], [-15, 32], [6, 23], [24, 32], [52, 20]], 5: [[-30, 14], [-4, 21], [24, 15]] }[k] || [];
  for (const [i, [a, l]] of fan.entries()) { const t = (a * Math.PI) / 180, u = [Math.cos(t), Math.sin(t)], n = [-u[1], u[0]], w = l > 25 ? 2.2 : 1.6;
    L.poly([[c[0] + u[0] * 5 + n[0] * w, c[1] + u[1] * 5 + n[1] * w], [c[0] + u[0] * (5 + l), c[1] + u[1] * (5 + l)], [c[0] + u[0] * 5 - n[0] * w, c[1] + u[1] * 5 - n[1] * w]], FIRE[i & 1 ? 3 : 4]); L.line(R(c[0] + u[0] * 5), R(c[1] + u[1] * 5), R(c[0] + u[0] * (3 + l * 0.5)), R(c[1] + u[1] * (3 + l * 0.5)), FIRE[5]); }
  const r = k === 1 || k === 5 ? 4 : 6; for (let y = -r; y <= r; y++) { const w = R(Math.sqrt(r * r - y * y)); L.rect(c[0] - w + 1, c[1] + y, 2 * w, 1, FIRE[4]); if (Math.abs(y) < r - 1) L.rect(c[0] - w + 3, c[1] + y, max(1, 2 * w - 4), 1, FIRE[5]); }
}
// the lantern on its side on the floor, out, its middle at q
function fallen(L, q, k) { const x = R(q[0]) - 7, y = R(q[1]) - 9; L.rect(x, y, 1, 9, BRASS[5]); L.rect(x - 1, y + 1, 1, 7, BLK[2]); L.rect(x + 1, y + 1, 6, 7, CAP[1]); L.rect(x + 1, y + 1, 6, 1, CAP[4]); L.rect(x + 1, y + 4, 6, 1, BLK[2]); if (k) L.rect(x + 3, y + 5, 2, 2, FIRE[k > 1 ? 3 : 1]); L.rect(x + 7, y, 1, 9, BRASS[4]); L.rect(x + 8, y + 1, 1, 7, BLK[3]); L.rect(x + 9, y + 2, 1, 5, BLK[2]); L.rect(x + 10, y + 3, 1, 3, BLK[2]); L.rect(x + 11, y + 6, 3, 1, BRASS[4]); L.rect(x + 11, y + 8, 3, 1, BRASS[3]); L.rect(x + 13, y + 7, 1, 1, BRASS[5]); }
// the ring at his belt, hung from b, and its three great keys: swung `sw` degrees forward of plumb, fanned `fan` apart.
// A key keeps its bow and its bit square to the pixels whatever way it hangs: only the shank leans
function keys(L, b, sw = 0, fan = 7) {
  const u = dir(sw), c = [b[0] + u[0] * 4, b[1] + u[1] * 4], bow = (x, y, C) => { L.rect(x - 1, y, 3, 3, C[4]); L.rect(x - 1, y, 3, 1, C[5]); L.px(x, y + 1, BLK[0]); };
  for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.283, x = c[0] + Math.cos(a) * 6, y = c[1] + Math.sin(a) * 3.4; L.rect(R(x - 0.5), R(y - 0.5), 2, 2, CAP[Math.sin(a) < -0.3 ? 3 : 2]); }
  for (const [k, len, C] of [[1, 12, IRON], [0, 10, dim(IRON, 1)], [2, 10, IRON]]) {
    const v = dir(sw * 1.2 + (k - 1) * fan), o = [R(c[0] + (k - 1) * 5.4 + u[0] * 2), R(c[1] + 2 + (k === 1 ? 1 : 0) + Math.abs(k - 1) * -1)], e = [R(o[0] + v[0] * len), R(o[1] + v[1] * len)], s = v[0] < -0.75 ? [0, -1] : [1, 0];
    L.line(R(o[0] + v[0] * 3), R(o[1] + v[1] * 3), e[0], e[1], C[4]); for (const t of [0, 2]) { const q = [e[0] - R(v[0] * t), e[1] - R(v[1] * t)]; L.px(q[0] + s[0], q[1] + s[1], C[4]); L.px(q[0] + 2 * s[0], q[1] + 2 * s[1], C[4]); }
    bow(o[0], o[1] - 1 + (v[1] < 0.3 ? -1 : 0), C);
  }
}
// the catchpole in its frame: the haft, and at its head the collar: two sprung jaws (open 0 shut .. 2 wide)
function pole(L, J, open = 1) {
  haft(L, J, 0, 58, 1.1, WOOD, { bands: [18, 40], bandR: BRASS });
  sculpt(L, J.pts([[56, -2.6], [60, -3], [60, 3], [56, 2.6]]), IRON, { bevel: 1, base: 0.5, contrast: 0.6, spec: true });
  const w = [3.4, 5.6, 8][open];
  for (const sg of [-1, 1]) {
    const pts = [[59, sg * 2], [63, sg * w], [69, sg * (w + 0.6)], [73, sg * (w - 1.6)]].map(([s, t]) => J.at(s, t));
    for (let i = 0; i + 1 < pts.length; i++) { L.line(R(pts[i][0]), R(pts[i][1]), R(pts[i + 1][0]), R(pts[i + 1][1]), IRON[5]); L.line(R(pts[i][0]), R(pts[i][1]) + 1, R(pts[i + 1][0]), R(pts[i + 1][1]) + 1, IRON[2]); }
    const a = J.at(73, sg * (w - 1.6)), b = J.at(69, sg * max(0.6, w - 4.4)); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), IRON[6]);   // the spring that lets a neck in and not out
    const t = J.at(64, sg * w); L.rect(R(t[0]), R(t[1]) - (sg < 0 ? 1 : 0), 2, 2, IRON[6]);
  }
}

// ---------------------------------------------------------------- the pose of a key
// ph: where the pole is held, when it is not the near hand; ls: the lantern's lean as it swings, px; ks, kf: the keys'
// swing and fan, degrees; tw: the near shoulder forward; lamp: [x, y] the lantern once it has left his hand
const rest = () => ({ hip: [-1, -30], lean: 15, head: 'level', nf: [6, 0], ff: [-7, 0], nh: [9, -27], ang: 126, fh: [22, -41], nhand: 'fist', fhand: 'fist', eye: 1, glow: 1, open: 1, ls: 0, ks: 0, kf: 7, tw: 0, nk: [0, 0], flash: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], PACE = 3;   // 0.6 px a tick, five ticks a key
const T = {
  // the fork at your neck: the pole drawn back level along his ribs, held; thrust out its whole length
  poke: {
    hip: [[0, 0], [-2, 1], [-4, 2], [-5, 3], [3, 2], [7, 3], [6, 3], [5, 2], [2, 1], [0, 0]],
    lean: [15, 9, 3, 0, 21, 30, 27, 24, 18, 15], head: ['level', 'level', 'down', 'down', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[6, -30], [0, -33], [-6, -34], [-8, -34], [9, -36], [21, -37], [20, -37], [16, -34], [11, -29], [9, -27]],
    ang: [114, 99, 93, 93, 93, 93, 93, 102, 117, 126],
    fh: [[17, -40], [15, -42], [14, -45], [14, -46], [24, -46], [35, -47], [34, -47], [28, -45], [23, -43], [22, -41]],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1], glint: [0, 0, 1, 2, 0, 0, 0, 0, 0, 0], tw: [0, -2, -3, -3, 2, 3, 3, 2, 1, 0],
    ls: [0, 3, 2, -1, -4, -5, 3, 4, -2, 1], ks: [0, 16, 8, 2, -34, -42, 26, 18, -10, 4], kf: [7, 9, 6, 6, 14, 17, 15, 10, 8, 7],
    nf: [[6, 0], [6, 0], [6, 0, 'heel'], [6, 0, 'heel'], [10, 3], [15, 0], [15, 0], [12, 0], [9, 2], [6, 0]], ff: [[-7, 0], [-8, 0], [-8, 0], [-8, 0], [-8, 0], [-8, 0, 'heel'], [-8, 0, 'heel'], [-8, 0], [-7, 0], [-7, 0]],
  },
  // the collar: the pole lifted clean over his head, its jaws sprung wide, held; brought down and out at the throat; (if
  // it shuts on him) hauled back hand over hand, and thrown
  snatch: {
    hip: [[0, 0], [-1, 0], [-3, -1], [-4, 0], [-5, 0], [1, 1], [7, 3], [6, 3], [1, 2], [-3, 2], [-1, 1], [0, 0]],
    lean: [12, 6, -3, -6, -9, 15, 30, 30, 9, -6, 9, 15],
    head: ['level', 'level', 'level', 'level', 'level', 'down', 'level', 'level', 'level', 'up', 'level', 'level'],
    nh: [[4, -36], [-10, -55], [-11, -59], [-13, -60], [-14, -60], [16, -47], [21, -38], [20, -38], [8, -34], [-5, -36], [5, -30], [9, -27]],
    ang: [117, 114, 102, 102, 99, 96, 93, 93, 96, 105, 117, 126],
    fh: [[18, -40], [17, -42], [15, -42], [14, -42], [13, -42], [22, -42], [35, -47], [34, -47], [24, -42], [16, -42], [20, -41], [22, -41]],
    open: [1, 2, 2, 2, 2, 2, 2, 0, 0, 0, 1, 1], eye: [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1], glint: [0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0], tw: [0, -2, -3, -3, -3, 1, 3, 3, 0, -3, 0, 0],
    ls: [0, 2, 3, 0, -1, -4, -5, 2, 5, 3, -3, 1], ks: [0, 10, 14, 4, -2, -26, -40, 22, 34, 14, -12, 4], kf: [7, 8, 8, 6, 6, 12, 17, 16, 15, 10, 8, 7],
    nf: [[6, 0], [6, 0], [6, 0], [6, 0, 'heel'], [6, 0, 'heel'], [10, 3], [15, 0], [15, 0], [11, 0], [7, 0], [6, 0], [6, 0]], ff: [[-7, 0], [-8, 0], [-9, 0], [-9, 0], [-9, 0], [-8, 0], [-8, 0, 'heel'], [-8, 0, 'heel'], [-9, 0], [-9, 0], [-8, 0], [-7, 0]],
  },
  // the dazzle: the lantern thrust out at the full length of his arm and its shutter thrown open in your face, his own
  // turned away behind his shoulder; then he has caught it too: he reels with his forearm over his eyes, the lantern
  // hanging and the pole's head down on the floor
  dazzle: {
    hip: [[0, 0], [4, 1], [6, 2], [6, 2], [6, 2], [5, 2], [-2, 1], [-4, 2], [-1, 1]],
    lean: [12, 21, 24, 24, 21, 18, -3, -9, 9], head: ['level', 'down', 'down', 'down', 'down', 'down', 'up', 'up', 'level'], turn: [0, 0, 1, 1, 1, 1, 0, 0, 0],
    fh: [[20, -42], [30, -45], [33, -46], [33, -45], [33, -46], [31, -44], [15, -28], [13, -26], [20, -38]],
    nh: [[6, -28], [1, -27], [-3, -27], [-4, -28], [-3, -28], [-1, -28], [1, -56], [-1, -57], [9, -30]], ang: [123, 108, 99, 96, 96, 96, 72, 69, 111], ph: [0, 0, 0, 0, 0, 0, [15, -25], [13, -24], [11, -28]],
    tw: [0, -2, -3, -3, -3, -2, 2, 2, 0], flash: [0, 1, 2, 3, 4, 5, 0, 0, 0], eye: [1, 0, 0, 0, 0, 0, 0, 0, 1], glow: [1, 1, 1, 1, 1, 1, 1, 1, 1],
    ls: [0, -4, 1, 0, 0, 1, 5, -3, 1], ks: [0, -16, 6, 2, 0, 4, 22, -10, 3], kf: [7, 10, 8, 7, 7, 7, 12, 9, 7],
    nf: [[6, 0], [11, 1], [13, 0], [13, 0], [13, 0], [12, 0], [4, 2], [2, 0], [5, 0]], ff: [[-7, 0], [-7, 0], [-7, 0, 'heel'], [-7, 0, 'heel'], [-7, 0, 'heel'], [-7, 0], [-9, 0], [-11, 0], [-8, 0]],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [0, -9, 0, 9], head: ['up', 'up', 'level', 'level'],
    nh: [[8, -32], [6, -36], [8, -30], [9, -28]], ang: [135, 144, 135, 129], fh: [[14, -46], [9, -50], [15, -42], [20, -40]], eye: [2, 2, 2, 1], ls: [4, 6, -4, 2], ks: [28, 40, -22, 8], kf: [12, 17, 12, 8], tw: [-1, -3, -1, 0],
    ff: [[-9, 0], [-12, 0], [-11, 0], [-8, 0]], nf: [[4, 3], [2, 0, 'heel'], [2, 0], [5, 0]],
  },
  // struck, the lantern goes from his hand and out; he hangs on the pole, slides down it to his knees, and goes over on
  // his face along it: his shoulder knocks the lantern flat, and the pole lies where it fell
  death: {
    hip: [[-3, 0], [-2, 3], [0, 9], [2, 14], [7, 17], [13, 21], [14, 23], [14, 22], [14, 23], [14, 23]],
    lean: [-6, 6, 18, 30, 51, 75, 90, 87, 90, 90], head: ['up', 'level', 'down', 'down', 'down', 'prone', 'prone', 'prone', 'prone', 'prone'],
    nh: [[8, -34], [11, -33], [14, -29], [17, -22], [20, -13], [23, -6], [23, -3], [23, -3], [23, -3], [23, -3]], ang: [138, 147, 153, 144, 120, 99, 90, 90, 90, 90],
    fh: [[12, -46], [13, -41], [16, -36], [19, -28], [28, -16], [38, -6], [36, -2], [36, -2], [36, -2], [36, -2]], fhand: ['open', 'fist', 'fist', 'fist', 'fist', 'open', 'open', 'open', 'open', 'open'],
    lamp: [[23, -38, 0], [31, -30, 3], [39, -18, 5], [44, -14, 0], [44, -14, 0], [50, -14, 5], 0, 0, 0, 0], side: [0, 0, 0, 0, 0, 0, 55, 57, 57, 57], eye: [2, 1, 1, 0, 0, 0, 0, 0, 0, 0], glow: [1, 1, 1, 1, 0, 0, 2, 1, 0, 0],
    nf: [[5, 0], [5, 0], [4, 0], [-9, 0, 'toe'], [-10, 0, 'toe'], [-11, 0, 'toe'], [-12, 0, 'toe'], [-12, 0, 'toe'], [-12, 0, 'toe'], [-12, 0, 'toe']], ff: [[-9, 0], [-9, 0], [-10, 0, 'heel'], [-13, 0, 'toe'], [-14, 0, 'toe'], [-15, 0, 'toe'], [-16, 0, 'toe'], [-16, 0, 'toe'], [-16, 0, 'toe'], [-16, 0, 'toe']],
    ks: [26, -14, 12, -8, -34, -62, -80, -80, -80, -80], kf: [12, 10, 9, 8, 12, 14, 10, 10, 10, 10], low: [0, 0, 0, 1, 1, 1, 1, 1, 1, 1],
  },
  jump: { hip: [[0, 7], [0, -2], [0, 0]], lean: [24, 9, 6], head: ['level', 'up', 'down'], nf: [[7, 0], [5, 6, 'heel'], [8, 2]], ff: [[-8, 0, 'heel'], [-7, 3, 'heel'], [-5, 6]], nh: [[10, -23], [8, -30], [7, -32]], ang: [120, 132, 138], fh: [[19, -32], [17, -42], [15, -47]], ls: [0, 5, -5], ks: [4, -20, 24], kf: [7, 6, 17] },
  land: { hip: [[0, 8], [0, 3]], lean: [27, 18], head: ['down', 'level'], nf: [[8, 0], [7, 0]], ff: [[-9, 0, 'heel'], [-8, 0]], nh: [[10, -20], [9, -25]], ang: [117, 123], fh: [[20, -29], [21, -36]], ls: [-3, 3], ks: [-18, 12], kf: [16, 11] },
};
const wave = (j, a, lag = 0) => a * Math.sin(((j - lag) / 8) * Math.PI * 2);
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined || (v === 0 && (k === 'ph' || k === 'lamp'))) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  if (name === 'idle') {
    // he peers: the lantern lifted a little and swung, his head after it, the keys settling
    const br = [0, 0, 1, 1, 1, 1, 0, 0][j]; p.hip = [-1, -30 + br]; p.lean = 15 + br * 1.6; p.fh = [[22, -41], [23, -42], [24, -44], [24, -45], [23, -44], [22, -42], [22, -41], [22, -41]][j]; p.ls = [1, -1, -2, -1, 1, 2, 1, 1][j];
    p.nh = [9, -27 + br]; p.eye = [1, 1, 1, 2, 2, 1, 1, 0][j]; p.head = j >= 2 && j <= 4 ? 'up' : 'level'; p.ks = R(wave(j, 4, 2)); p.tw = [0, 0, -1, -1, -1, 0, 0, 0][j]; p.nk = [[0, 0], [0, 0], [1, 0], [1, 0], [1, 0], [0, 0], [0, 0], [0, 0]][j];
  } else if (name === 'walk' || name === 'back') {
    // coming on he shoves the light and the pole before him; giving ground he hangs back off his heels and keeps the
    // collar level between you
    const B = name === 'back', s = B ? -1 : 1, q1 = j, q2 = (j + 4) % 8; p.nf = [(B ? 3 : 2) + s * PACE * STEP[q1], LIFT[q1]]; p.ff = [(B ? 0 : -2) + s * PACE * STEP[q2], LIFT[q2]];
    if (!B) { if (q1 === 4 || q1 === 5) p.nf.push('heel'); if (q2 === 4 || q2 === 5) p.ff.push('heel'); } else { if (q1 === 0 || q1 === 7) p.nf.push('heel'); if (q2 === 0 || q2 === 7) p.ff.push('heel'); }
    const drop = [2, 1, 0, 0, 2, 1, 0, 0][j], lg = [1, 2, 1, 0, 1, 2, 1, 0][j]; p.hip = [B ? -2 : 0, -30 + drop]; p.lean = (B ? 6 : 19) + [3, 2, 0, 0, 3, 2, 0, 0][j]; p.tw = R(wave(j, 2.3, B ? -2 : 2)); p.head = B ? 'level' : [0, 0, 1, 1, 0, 0, 1, 1][j] ? 'level' : 'down'; p.nk = [lg > 1 ? 1 : 0, 0];
    p.nh = [(B ? 5 : 10) + wave(j, 1.6, B ? -2 : 2), (B ? -29 : -27) + lg]; p.ang = B ? 114 : 126 - [0, 3, 3, 0, 0, 3, 3, 0][j]; p.fh = [(B ? 19 : 23) - wave(j, 1.6, B ? -2 : 2), (B ? -43 : -42) + lg]; p.ls = R(wave(j, B ? 3 : 4, 3)); p.ks = R(wave(j, B ? 13 : 18, 3)); p.kf = [9, 11, 8, 7, 9, 11, 8, 7][j]; if (B) p.eye = 2;
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), prone = p.head === 'prone', up = p.nh[1] < -48 && name === 'snatch';
  const neck = add(wT(19, 0.5), p.nk), shN = wT(up ? 18.5 : 17, -2.2 + p.tw), shF = wT(17, 3 - p.tw);
  const ph = p.ph || p.nh, grip = 20, butt = add(ph, dir(p.ang), -grip), JS = joint(P(butt), p.ang, 3), wS = (s, t = 0) => W(JS.at(s, t));
  const G0 = head(p.head, p.eye), hq = add(neck, prone ? [2, 1] : [2 + dir(180 - p.lean)[0] * 2, -1]), hx = R(P(hq)[0]) - (p.turn ? G0.w - 1 - G0.pivot[0] - 3 : G0.pivot[0]), hy = min(oy - G0.h, R(P(hq)[1]) - G0.pivot[1]);
  const anch = { lamp: p.lamp ? [p.lamp[0], p.lamp[1] + 8] : add(p.fh, [1, 12]), rag: wT(0.4, -5.4), strap: W([hx + (p.turn ? G0.w - 1 - G0.flap[0] : G0.flap[0]), hy + G0.flap[1]]) };
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? SHIRT_F : SHIRT_N, J = far ? JERK_F : JERK, el = ikp(sh, hand, 10, 9.6, !far && up ? -1 : 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -3.4 / l), cf = add(hand, d, -5.8 / l), cap = mix(sh, el, 0.42);
    st.limb(L, wr, hand, 1.9, 1.8, far ? SKIN_F : SKIN, { bevel: 1, base: 0.5, contrast: 0.4 });
    st.limb(L, sh, el, 3.7, 3.4, C, { belly: 0.14, bevel: 2.4, base: 0.56, contrast: 0.56 });
    st.limb(L, el, cf, 3.4, 2.7, C, { belly: 0.18, bevel: 2.2, base: 0.58, contrast: 0.56 });
    st.limb(L, cf, wr, 3, 2.9, C, { belly: 0, bevel: 1, base: 0.8, contrast: 0.4, cap: 0 });   // the rolled cuff
    const m = st.limb(L, add(sh, sub(cap, sh), -0.2), cap, 4.2, 4.5, J, { belly: 0, bevel: 2.4, base: 0.6, contrast: 0.6 }).mask, a = P(cap), n = dir(angOf(sh, el) + 90);   // the jerkin's shoulder, and its bound edge
    inlay(L, m, (M) => { for (const o of [-0.6, 0.4]) M.line(R(a[0] + n[0] * 6 + (sh[0] - el[0]) * 0.02 - o), R(a[1] + n[1] * 6 - o), R(a[0] - n[0] * 6 - o), R(a[1] - n[1] * 6 - o), J[1]); });
    const g = kind === 'open' ? OPEN : FIST; st.stamp(L, mk(kind + far, g[0], SP(far ? SKIN_F : SKIN)), [g[1], g[2]], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(HOSE, 1) : HOSE, toe = q[2] === 'toe', an = [q[0] - 0.5, (toe ? -6 : q[2] === 'heel' ? -5 : -4.5) - q[1]], kn = ikp(hj, an, 13, 13.4, -1).mid;
    st.limb(L, hj, kn, 4.4, 3.6, B, { belly: 0.14, bevel: 2.6, base: far ? 0.44 : 0.52, contrast: 0.6 });
    const m = st.limb(L, kn, an, 3.3, 2.5, B, { belly: 0.24, bevel: 2.2, base: far ? 0.44 : 0.54, contrast: 0.62 }).mask;
    inlay(L, m, (M) => { for (const [t, c1] of [[0.2, SHIRT[far ? 1 : 3]], [0.52, B[1]], [0.84, B[1]]]) { const c = P(mix(kn, an, t)); M.line(R(c[0]) - 5, R(c[1]) + 1, R(c[0]) + 5, R(c[1]) - 1, c1); } });   // a garter, and the hose sagging in two folds
    const g = BOOTS[q[2] || 'flat']; st.stamp(L, mk('boot' + (q[2] || '') + far, g[0], SP(far ? dim(BOOTR, 1) : BOOTR)), [g[1], g[2]], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm, the lantern it holds out
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand));
  // ---- legs
  st.part((L) => { leg(L, wT(-1, 2.4), p.ff, 1); leg(L, wT(-1, -1.6), p.nf, 0); }, { sep: BLK[0] });
  // ---- the trunk: a round back, the shirt's tail, the jerkin laced over the belly, the belt
  st.part((L) => {
    sculpt(L, JT.pts([[-5.4, -5], [0, -6], [0, 6], [-4, 5.4], [-6.4, 0]]), SHIRT_N, { bevel: 2, base: 0.5, contrast: 0.5 });
    const m = sculpt(L, JT.pts([[0, -6.4], [6, -7.8], [13, -8.8], [18, -7], [20.5, -2], [20, 3.4], [16, 6.8], [8, 8], [0, 6.8], [-1.5, 0]]), JERK, { bevel: 4.4, base: 0.5, contrast: 0.62 });
    inlay(L, m, (M) => {
      M.poly(JT.pts([[18.4, 3.6], [18, 8], [1, 9], [1, 5.6]]), (x, y) => SHIRT[JT.st(x, y)[0] > 9 ? 4 : 3]); const e0 = JT.at(18.4, 3.4), e1 = JT.at(1, 5.4); M.line(R(e0[0]), R(e0[1]), R(e1[0]), R(e1[1]), JERK[1]);   // the shirt between its edges
      for (const s of [4.4, 8.4, 12.4, 16.2]) { const q = JT.at(s, 5); M.rect(R(q[0]) - 1, R(q[1]), 4, 1, JERK[1]); M.px(R(q[0]) - 1, R(q[1]), BRASS[4]); }   // the lacing, eyelet by eyelet
      const s0 = JT.at(16, -5), s1 = JT.at(3, -4.4); M.line(R(s0[0]), R(s0[1]), R(s1[0]), R(s1[1]), JERK[2]);                                              // the seam down the back
    });
    const b0 = JT.at(0.4, -7.2), b1 = JT.at(0.4, 7.6); L.line(R(b0[0]), R(b0[1]), R(b1[0]), R(b1[1]), BLK[3]); L.line(R(b0[0]), R(b0[1]) + 1, R(b1[0]), R(b1[1]) + 1, BLK[1]);
    const bq = JT.at(0.6, 5.4); L.rect(R(bq[0]) - 1, R(bq[1]) - 1, 3, 4, BRASS[4]); L.px(R(bq[0]) - 1, R(bq[1]) - 1, BRASS[6]); L.rect(R(bq[0]), R(bq[1]) + 1, 1, 1, BLK[1]);
  }, { sep: JERK[0] });
  // ---- the head
  st.part((L) => { L.blit(G0, hx, hy, { flip: !!p.turn }); }, { sep: BLK[0] });
  // ---- the great ring of keys at his near hip
  st.part((L) => { const b = JT.at(-0.5, 5); keys(L, prone ? [b[0] - 3, oy - 5] : [b[0] + 3, b[1]], p.ks, p.kf); }, { sep: BLK[0] });
  // ---- the catchpole, the near arm over it (once he is down it lies on the floor under him)
  const catcher = (L) => { pole(L, JS, p.open); if (p.glint) { const g = JS.at(66, 0); L.rect(R(g[0]) - 2 - p.glint, R(g[1]), 5 + p.glint * 2, 1, IRON[6]); L.rect(R(g[0]), R(g[1]) - 2 - p.glint, 1, 5 + p.glint * 2, IRON[6]); } };
  if (prone && j > 5) st.under(catcher); else st.part(catcher, { sep: WOOD[0] });
  st.part((L) => arm(L, shN, p.nh, 0, p.nhand), { sep: JERK[0] });
  // the lantern's warmth on his near forearm and his chin
  const held = name !== 'death';
  if (held && p.glow && !p.turn && !up && p.fh[0] > 12) st.part((L) => { const h = P(p.nh); L.line(R(h[0]) + 2, R(h[1]) - 3, R(h[0]) + 3, R(h[1]) - 2, SKIN[5]); L.px(hx + 12, hy + 10, SKIN[4]); L.px(hx + 11, hy + 11, SKIN[4]); });
  // the lantern, hung from the far fist out in front of everything
  if (held) st.part((L) => { const q = P(p.fh); lantern(L, [q[0] + 1, q[1] + 4], p.ls, p.glow, p.flash ? 1 : 0); st.stamp(L, mk('fistL', FIST[0], SP(SKIN_F)), [2, 2], p.fh); }, { sep: BLK[0] });
  if (p.flash) st.part((L) => { const q = P(p.fh); glare(L, [R(q[0]) + 2, R(q[1]) + 13], p.flash); });

  // ---- the moves' own
  if (name === 'poke') { if (j === 5) st.under((L) => { for (const [t, a, c] of [[-7, 40, 5], [-5, 30, 4], [7, 42, 4], [5, 32, 3]]) { const q0 = P(wS(73 - a, t)), q1 = P(wS(62, t)); L.line(R(q0[0]), R(q0[1]), R(q1[0]), R(q1[1]), IRON[c]); } }); if (f.live) st.hit(wS(50), wS(68), 6); }
  if (name === 'snatch') {
    // two thin arcs off the tips of the jaws, down into the blow
    if (j === 6) st.under((L) => { for (const [r, a0, a1, c0] of [[63, -64, -18, 6], [55, -52, -19, 5]]) { const pts = []; for (let i = 0; i <= 12; i++) { const t = ((a0 + ((a1 - a0) * i) / 12) * Math.PI) / 180; pts.push(P([14 + Math.cos(t) * r, -30 + Math.sin(t) * r])); } for (let i = 0; i < 12; i++) { const c = max(2, c0 - (i < 4 ? 3 : i < 8 ? 1 : 0)); L.line(R(pts[i][0]), R(pts[i][1]), R(pts[i + 1][0]), R(pts[i + 1][1]), IRON[c]); if (i > 6) L.line(R(pts[i][0]) - 1, R(pts[i][1]), R(pts[i + 1][0]) - 1, R(pts[i + 1][1]), IRON[c - 1]); } } });
    if (f.live) st.hit(wS(52), wS(67), 8);
  }
  if (p.lamp) st.part((L) => lantern(L, P(p.lamp), p.lamp[2], p.glow, 0), { sep: BLK[0] });
  if (p.side) st.part((L) => fallen(L, P([p.side, 0]), p.glow), { sep: BLK[0] });
  st.aim(name === 'dazzle' ? add(p.fh, [1, 8]) : wS(70));
  return st.done({ body: [p.hip[0] - 6, p.low ? -44 : -54, 14, p.low ? 44 : 54], keep: (c) => GLOW.has(c), anch });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 8, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      back: C('back', 8, 5, { loop: true }),
      poke: C('poke', 10, [3, 4, 8, 8, 3, 3, 4, 5, 5, 4], { live: [5, 6] }),
      snatch: C('snatch', 12, [3, 4, 5, 9, 9, 3, 3, 4, 7, 7, 5, 4], { live: [6, 7] }),
      dazzle: C('dazzle', 9, [3, 4, 4, 5, 5, 5, 9, 9, 5]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: {},
  };
}

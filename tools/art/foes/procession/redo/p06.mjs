// The Pickpocket Saint (Black Procession 6, the Chainmarket of Phobos). A little hunched beggar-friar in a sackcloth
// habit and an oxblood cowl, a too-serene painted saint's mask in the hood, a halo of tarnished wire riveted behind
// it, a gabled reliquary strapped to his back (stuffed with other men's purses) and a begging bowl held out before
// him in two hands. Those hands are carved wood: the sleeves are a sham. His own arms, long, thin and corpse-pale,
// come out of slits in the habit at the waist and do the work.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap.
// The cincture's knotted ends, the hood's long tail and a stolen purse on its cord are runtime cloth
// (src/foes/procession_arts/p06.js) hung from the points draw() returns.
import { stage, joint, sculpt, trim, engrave, inlay, smear, angOf, ikp, add, dir, at, mix, dim, key, grid, Img, clamp, lerp, hash, R, sin, cos, abs, min, max, hypot, PI, INK, PAL } from './_stage.mjs';
import { rampOf } from '../../../bosses/_forge.mjs';
import { bayer } from '../../../px.mjs';
import { lungeFoot } from '../timing.mjs';

const { ENV, PHOBOS, ZOMBIE, FOES_DEAD: D, FOES_BEASTS: Z, FOES_GARRISON: GA, ARMS } = PAL;
const SACK = D.sack, HOOD = D.hood, PORC = D.porcelain, FLESH = ZOMBIE.fleshB, WOOD = ENV.wood, GOLD = ENV.gold, HOLY = GA.holy, IRON = ENV.iron;
const STONE = D.stoneG, ROSY = D.rosy, MAR = D.marrow, SMOKE = D.ghostV, SM = PHOBOS.smear, LINEN = ARMS.linen, LEA = PHOBOS.leather, ROPE = PHOBOS.rope, BIRCH = GA.birch, OCHRE = PHOBOS.ochre;
const FLESH_F = dim(FLESH, 1), LINEN_F = dim(LINEN, 1), SACK_F = dim(SACK, 1);
const COLD = [IRON[2], IRON[3], IRON[4], IRON[5]];
const GLOW = new Set([...HOLY, GOLD[5], ...SM, ...COLD, SMOKE[4], SMOKE[5]]);

export const plan = {
  classes: { bless: 'chant', strew: 'sweep' },
  distances: { swipe: 14, bless: 0, strew: 0 },   // (his legs are short: the snatch's reach is his arm's, not a long lunge)
  stride: 4,
  clips(make) {
    // the saint's statue (his ward), the hand out of the stone (its answer), the incense (gone, and behind him)
    make('statue', 9, [3, 3, 4, 7, 7, 7, 4, 3, 3], (j) => ({ guard: [0.4, 0.8, 1, 1, 1, 1, 0.8, 0.45, 0.1][j], stone: [0.3, 0.7, 1, 1, 1, 1, 0.66, 0.33, 0][j] }));
    make('filch', 9, [3, 3, 7, 7, 2, 3, 3, 4, 4], (j) => ({ filch: j, live: j === 5 || j === 6 ? 1 : 0, tip: j === 2, stone: [1, 1, 1, 1, 1, 1, 0.66, 0.33, 0][j] }));
    make('vanish', 10, [3, 3, 3, 3, 5, 4, 3, 3, 3, 3], (j) => ({ van: j }));
  },
};

// ---------------------------------------------------------------- hand-pixelled: the hood and mask, the bowl, the feet
// a-f the cowl, n the dark in it, 0-5 the mask's porcelain, k its painted lids and lips, r its rouge, g a gilt rivet
const HP = { a: HOOD[0], b: HOOD[1], c: HOOD[2], d: HOOD[3], e: HOOD[4], f: HOOD[5], n: MAR[0], m: MAR[1], 0: PORC[0], 1: PORC[1], 2: PORC[2], 3: PORC[3], 4: PORC[4], 5: PORC[5], k: PORC[0], r: ROSY[3], g: GOLD[4], G: GOLD[2] };
const HEAD = [
  '....abccdc...',
  '..abbcddeec..',
  '.aGbcddeeefd.',
  '.agbcdnnmefe.',
  'abbcdn234455.',
  'abccdn3445555',
  'abcdn23kk4kk5',
  'abcdn23444554',
  'abccdn3r44k55',
  '.abcdn23kk44.',
  '.abbcdn2344..',
  '..abbcdnm2...',
  '..aabbccddc..',
  '...aabbbcc...'];
// the same head tipped: its rows slide over one another (the crown goes on or back)
function tipped(off) {
  const W = 17, m = Array.from({ length: HEAD.length }, () => Array(W).fill('.'));
  HEAD.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') m[y][x + 2 + off(y)] = r[x]; });
  return grid(m.map((r) => r.join('')), HP);
}
const HEADS = { level: tipped(() => 0), bow: tipped((y) => (y < 2 ? 2 : y < 6 ? 1 : y > 10 ? -1 : 0)), up: tipped((y) => (y < 2 ? -2 : y < 5 ? -1 : y > 9 ? 1 : 0)) }, HPIV = [7, 13];
// ... and fallen: the hood on the floor, the mask half out of it
const FALLEN = grid([
  '....abccdc......',
  '..abbccddeec....',
  '.abbccdddeeed...',
  'abbccdddeeee3445',
  'abccddddeenm2345',
  '.aabbccccdd.234.'], HP);
// the begging bowl in its two carved hands (the wrists at the left)
const BP = { w: WOOD[1], x: WOOD[2], y: WOOD[3], z: WOOD[4], Z: WOOD[5], n: MAR[0], G: GOLD[5], g: GOLD[3], h: BIRCH[3], i: BIRCH[4], j: BIRCH[5], q: BIRCH[2] };
const BOWL = grid([
  '...xxyyyyyx..',
  '..xnngGnGgny.',
  '..zZZZZZZZZz.',
  '.jxyyzzzzzyx.',
  'ijixyyyzzyxw.',
  'hiihxyyyyxw..',
  'qhiihwxxww...',
  '.qhhhq.......'], BP), BPIV = [1, 5];
const BOWL_DOWN = grid([
  '...wxxyyx...',
  '..xyyzzzyx..',
  '.xyyzzZzzyx.',
  'wxyyyzzzzyxw'], BP);
const FP = { f: FLESH[1], g: FLESH[2], h: FLESH[3], i: FLESH[4], l: LEA[1], m: LEA[3], o: LEA[2] };
const FOOT = grid([
  '.gh.......',
  '.ghh......',
  '.ghmhi....',
  'fghmhhii..',
  'oollooolm.'], FP), FOOT_UP = grid([
  '.gh.....',
  '.ghh....',
  '.ghmh...',
  'fghmhi..',
  '.oolhii.',
  '...ollm.'], FP);
const dimG = (g0) => { const o = new Img(g0.w, g0.h); for (let i = 0; i < g0.d.length; i++) { const c = g0.d[i]; if (!c) continue; const r = rampOf(c); o.d[i] = r && r.i > 0 ? r.R[r.i - 1] : c; } return o; };
const FOOT_F = dimG(FOOT), FOOT_UP_F = dimG(FOOT_UP);

// ---------------------------------------------------------------- measures and poses
const TH = 9.5, SHN = 9.5, UA = 12, FA = 12, S1 = 8, S2 = 14;
// the scuttle: a foot is planted four keys (it goes back a stride a key), then carried forward in four
const STEP = [1.5, 0.5, -0.5, -1.5, -1.1, 0, 1.2, 1.8], LIFT = [0, 0, 0, 0, 2, 4, 3, 1];
function poseOf(f) {
  const { name, j, a } = f, K = (tr) => key(tr, j);
  const p = { hip: [-2, -20], lean: 24, curl: 20, br: 0, head: 'level', fN: [-6, 0], fF: [5, 0], aN: null, hN: 'pinch', aF: null, hF: 'open', halo: 0, hOff: [0, 0], lid: 0, sway: 0, stone: f.stone || 0, coin: 0, van: f.van ?? -1, box: 0 };
  if (name === 'idle') {
    const s1 = sin(a), s2 = sin(a - 0.9);
    p.br = R(s1 * 0.8); p.hOff = [0, -R(s2 * 0.8)];
    p.aN = [[15, -13], [15, -13], [15, -14], [15, -14], [15, -13], [18, -14], [21, -15], [17, -14]][j]; p.hN = j === 5 || j === 6 ? 'open' : 'pinch'; p.coin = [1, 2, 1, 0, 1, 0, 0, 2][j];
    p.head = j === 5 || j === 6 ? 'bow' : 'level';
  } else if (f.walk) {
    const qn = j, qf = (j + 4) % 8, s = f.stride;
    p.fN = [-1 + R(STEP[qn] * s), -LIFT[qn]]; p.fF = [2 + R(STEP[qf] * s), -LIFT[qf]];
    p.hip = [-1, -19 - R(f.bob)]; p.lean = 35 + 3 * sin(a * 2 + 0.6); p.curl = 12; p.sway = 3; p.hOff = [-1, R(f.bob * 0.8)];
    p.aN = [14 - R(2 * cos(a)), -13 + R(abs(sin(a)))]; p.hN = 'fist'; p.box = R(f.bob * 0.8);
  } else if (name === 'hurt') {
    const h = f.hurt;
    p.hip = [-2 - R(3 * h), -20 + R(h)]; p.lean = 26 - 36 * h; p.curl = 14 - 10 * h; p.head = h > 0.5 ? 'up' : 'level';
    p.aN = mix([15, -13], [15, -37], h); p.hN = 'open'; p.aF = mix([12, -16], [20, -28], h); p.fF = [5 + R(2 * h), -R(3 * h)];
    p.hOff = [-R(3 * h), -R(2 * h)]; p.sway = -3 * h; p.spill = h > 0.5 ? j : 0;
  } else if (name === 'dodge') {
    const e = f.dodge;
    p.hip = [-2, -20 - R(5 * e)]; p.lean = 26 + 12 * e; p.fN = [-6 + R(2 * e), -R(5 * e)]; p.fF = [5 - R(2 * e), -R(6 * e)];
    p.aN = [9, -14 - R(5 * e)]; p.hN = 'fist'; p.sway = -4 * e; p.hOff = [R(2 * e), -R(e)]; p.box = -R(2 * e);
  } else if (name === 'death') {
    p.hip = K([[0, [-4, -20]], [1, [-6, -20]], [2, [-6, -16]], [3, [-5, -12]], [4, [-3, -9]], [5, [-1, -7]], [6, [0, -6]], [9, [0, -6]]]);
    p.lean = K([[0, 4], [1, -10], [2, 0], [3, 24], [4, 52], [5, 76], [6, 86], [9, 86]]); p.curl = K([[0, 6], [1, 2], [3, 10], [4, 10], [6, 4], [9, 4]]);
    p.head = j < 2 ? 'up' : j < 4 ? 'level' : j === 4 ? 'bow' : 'fallen';
    p.fN = K([[0, [-6, 0]], [3, [-6, 0]], [5, [-12, 0]], [6, [-14, 0]], [9, [-14, 0]]]); p.fF = K([[0, [5, 0]], [2, [3, 0]], [3, [0, 0]], [5, [-8, 0]], [6, [-10, 0]], [9, [-10, 0]]]);
    p.aN = K([[0, [14, -34]], [1, [10, -40]], [2, [14, -24]], [3, [18, -14]], [4, [22, -6]], [5, [27, -2]], [9, [27, -2]]]); p.hN = 'open';
    p.aF = K([[0, [18, -30]], [1, [16, -38]], [2, [18, -22]], [3, [20, -12]], [4, [24, -5]], [5, [30, -3]], [9, [30, -3]]]);
    if (j >= 1) p.freeHalo = K([[1, [6, -58]], [2, [15, -62]], [3, [25, -52]], [4, [33, -36]], [5, [39, -17]], [6, [42, -10]], [7, [44, -14]], [8, [46, -10]], [9, [46, -10]]]);
    if (j >= 2) p.freeBox = K([[2, [-14, -27, -12]], [3, [-19, -17, -42]], [4, [-24, -8, -75]], [5, [-27, -5, -90]], [9, [-27, -5, -90]]]);
    if (j >= 3) p.freeBowl = K([[3, [20, -15]], [4, [27, -7]], [5, [32, 0]], [9, [33, 0]]]);
    p.lid = j >= 4 ? 1 : 0; p.dead = j; p.sway = [-3, -4, -2, 2, 3, 2, 0, 0, 0, 0][j];
  } else if (name === 'swipe') {
    // the snatch: he coils low, the taking hand drawn far back by his heel, the other marking the purse; then it darts
    p.hip = [K([[0, -2], [3, -6], [4, -7], [5, -3], [6, 2], [7, 4], [8, 4], [10, 1], [13, -2]]), K([[0, -20], [3, -15], [4, -14.5], [5, -16], [6, -17], [8, -17], [10, -19], [13, -20]])];
    p.lean = K([[0, 26], [3, 44], [4, 47], [5, 40], [6, 50], [7, 54], [8, 50], [10, 36], [13, 26]]); p.curl = K([[0, 14], [4, 5], [6, 4], [8, 6], [13, 14]]);
    p.head = j >= 2 && j <= 9 ? 'up' : 'level';
    p.aN = K([[0, [15, -13]], [1, [4, -12]], [2, [-10, -11]], [3, [-17, -12]], [4, [-18, -13]], [5, [4, -20]], [6, [30, -21]], [7, [33, -21]], [8, [25, -20]], [10, [16, -15]], [13, [15, -13]]]);
    p.hN = j <= 6 ? 'open' : j === 7 ? 'grab' : 'fist';
    if (j >= 2 && j <= 5) p.aF = K([[2, [15, -17]], [3, [22, -19]], [4, [23, -19]], [5, [15, -17]]]);
    const lf = lungeFoot(f, 1), ln = lungeFoot(f, -1); p.fF = [5 + lf[0], -lf[1]]; p.fN = [-6 + ln[0], -ln[1]];
    p.sway = [0, -1, -2, -2, -2, 2, 4, 3, 2, 1, 0, 0, 0, 0][j]; p.hOff = [[0, 0, 0, 0, 0, -2, -3, -2, 1, 1, 0, 0, 0, 0][j], 0]; p.coin = j >= 11 ? 1 : 0;
  } else if (name === 'alms') {
    // the alms: he leans right back on one leg, a fan of coins behind his ear, and pitches them
    p.hip = [K([[0, -2], [3, -5], [4, -6], [5, -3], [6, 1], [8, 2], [13, -2]]), K([[0, -20], [3, -21], [4, -21], [6, -19], [13, -20]])];
    p.back = j >= 2 && j <= 5; p.lean = K([[0, 26], [2, 4], [3, -15], [4, -17], [5, 2], [6, 34], [7, 40], [8, 38], [10, 30], [13, 26]]); p.curl = K([[0, 14], [3, 4], [4, 2], [6, 16], [13, 14]]);
    p.aN = K([[0, [15, -13]], [1, [17, -29]], [2, [4, -44]], [3, [-12, -50]], [4, [-13, -51]], [5, [2, -55]], [6, [24, -44]], [7, [27, -30]], [8, [24, -24]], [10, [14, -18]], [13, [15, -13]]]);
    p.hN = j === 1 ? 'fist' : j >= 2 && j <= 5 ? 'coins' : j <= 8 ? 'open' : 'pinch';
    p.fF = K([[0, [5, 0]], [2, [6, -3]], [3, [8, -7]], [4, [8, -7]], [5, [9, -3]], [6, [10, 0]], [9, [10, 0]], [10, [8, -2]], [11, [5, 0]], [13, [5, 0]]]);
    p.head = j === 3 || j === 4 ? 'up' : 'level'; p.sway = [0, 1, 2, 3, 3, 0, -3, -3, -2, -1, 0, 0, 0, 0][j]; p.hOff = [[0, 1, 2, 2, 2, 0, -2, -2, -1, 0, 0, 0, 0, 0][j], 0];
  } else if (name === 'bless') {
    // the benediction: the only time he stands up straight: two fingers raised, the halo catching
    p.hip = K([[0, [-2, -20]], [2, [-1, -21]], [3, [0, -21.5]], [8, [0, -21.5]], [10, [-1, -21]], [13, [-2, -20]]]);
    p.lean = K([[0, 26], [2, 8], [3, 1], [8, 1], [10, 14], [13, 26]]); p.curl = K([[0, 14], [3, 1], [8, 1], [13, 14]]);
    p.head = j >= 3 && j <= 9 ? 'up' : 'level';
    if (j >= 1 && j <= 11) { p.aF = K([[1, [14, -28]], [2, [16, -40]], [3, [17, -50]], [4, [17, -51]], [8, [17, -51]], [9, [16, -42]], [11, [13, -24]]]); p.hF = j >= 2 && j <= 9 ? 'bless' : 'open'; }
    p.aN = K([[0, [15, -13]], [2, [14, -19]], [3, [19, -22]], [8, [19, -22]], [10, [13, -17]], [13, [15, -13]]]); p.hN = j >= 2 && j <= 9 ? 'open' : 'pinch';
    p.halo = [0, 0, 1, 1, 2, 2, 3, 3, 3, 2, 1, 0, 0, 0][j]; p.hOff = [0, j >= 3 && j <= 8 ? -1 : 0];
    p.fN = [K([[0, -6], [1, -6], [2, -4], [10, -4], [11, -6], [13, -6]]), -[0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0][j]];
  } else if (name === 'strew') {
    // the strewing: bent double, both arms over his shoulders into the reliquary; then they cast its irons underfoot
    p.hip = K([[0, [-2, -20]], [3, [-1, -17]], [4, [-1, -17]], [6, [2, -17]], [8, [2, -18]], [13, [-2, -20]]]);
    p.lean = K([[0, 26], [2, 46], [3, 58], [4, 60], [5, 50], [6, 44], [7, 48], [8, 46], [10, 34], [13, 26]]); p.curl = K([[0, 14], [3, 24], [4, 26], [5, 16], [6, 10], [13, 14]]);
    p.head = j >= 2 && j <= 5 ? 'bow' : j <= 8 && j >= 6 ? 'up' : 'level'; p.lid = [0, 0.4, 0.8, 1, 1, 1, 0.6, 0.3, 0, 0, 0, 0, 0, 0][j];
    p.aN = K([[0, [15, -13]], [1, [14, -24]], [5, [14, -36]], [6, [26, -14]], [7, [28, -8]], [8, [26, -8]], [10, [14, -14]], [13, [15, -13]]]);
    if (j >= 1 && j <= 11) p.aF = K([[1, [16, -22]], [5, [17, -38]], [6, [30, -18]], [7, [31, -10]], [8, [28, -9]], [11, [14, -15]]]);
    p.reach = [0, 0.45, 0.9, 1, 1, 0.3, 0, 0, 0, 0, 0, 0, 0, 0][j]; p.hN = j >= 2 && j <= 5 ? 'irons' : j <= 8 && j >= 6 ? 'open' : 'pinch'; p.hF = j >= 2 && j <= 5 ? 'irons' : 'open';
    p.sway = [0, 1, 2, 2, 2, 0, -2, -2, -1, 0, 0, 0, 0, 0][j];
  } else if (name === 'statue' || name === 'filch') {
    const g = name === 'filch' ? [1, 1, 1, 1, 1, 1, 1, 0.6, 0.2][j] : f.guard;
    p.hip = mix([-2, -20], [-1, -21.5], g); p.lean = lerp(26, 2, g); p.curl = lerp(14, 2, g); p.head = g > 0.7 ? 'bow' : 'level'; p.sheen = name === 'statue' && (j === 2 || j === 3) ? j - 2 : -1;
    if (name === 'filch') { p.aN = K([[0, [7, -25]], [1, [3, -29]], [2, [-2, -32]], [3, [-3, -33]], [4, [9, -30]], [5, [28, -28]], [6, [30, -28]], [7, [18, -25]], [8, [10, -18]]]); p.hN = j <= 5 ? 'open' : j === 6 ? 'grab' : 'fist'; }
  } else if (name === 'vanish') {
    p.aN = [[12, -18], [14, -8], [10, -14], null, null, null, null, [15, -13], [15, -13], [15, -13]][j]; p.hN = j < 2 ? 'fist' : 'pinch';
    p.lean = [30, 38, 30, 26, 26, 26, 26, 30, 28, 26][j]; p.hip = [-2, [-20, -18, -19, -20, -20, -20, -20, -18, -19, -20][j]];
  }
  return p;
}
function rig(p) {
  const hip = p.hip, up1 = dir(180 - p.lean), up2 = dir(180 - p.lean - p.curl), fw1 = [-up1[1], up1[0]], fw2 = [-up2[1], up2[0]];
  const waist = add(hip, up1, S1), neck = at(add(waist, up2, S2), 0, -p.br);
  const T = (u, v) => (u <= S1 ? add(add(hip, up1, u), fw1, v) : at(add(add(waist, up2, u - S1), fw2, v), 0, u > 14 ? -p.br : 0));
  return { hip, up1, up2, fw1, fw2, waist, neck, T };
}

// ---------------------------------------------------------------- the parts
const ln = (L, a, b, c) => L.line(a[0], a[1], b[0], b[1], c);
function leg(st, L, hj, foot, far) {
  const Fp = far ? FLESH_F : FLESH, W = far ? LINEN_F : LINEN, an = at(foot, 0, -3), kn = ikp(hj, an, TH, SHN, -1).mid;
  st.limb(L, hj, kn, 2.6, 2.2, Fp, { belly: 0.12 });
  const sh = st.limb(L, kn, an, 2.4, 1.7, W, { belly: 0.3, at: 0.3, base: 0.5, contrast: 0.56 });
  for (const s of [0.28, 0.56, 0.84]) engrave(L, [sh.J.at(sh.n * s - 0.8, -3), sh.J.at(sh.n * s + 0.8, 3)], W, sh.mask, { dark: 0, lip: false });   // the wraps
  const q = st.P(kn); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, Fp[2]); L.rect(R(q[0]), R(q[1]) - 1, 2, 1, Fp[3]);
  const up = foot[1] < -1.5; st.stamp(L, far ? (up ? FOOT_UP_F : FOOT_F) : up ? FOOT_UP : FOOT, [2, 5], foot);
  return kn;
}
// one of his own hands at the end of its arm (frame px, the way the forearm runs): a knot of knuckle and long fingers
function hand(L, q, ang, kind, far) {
  const Fp = far ? FLESH_F : FLESH, J = joint(q, ang, 5), c = J.at(1.5, 0), x = R(c[0]), y = R(c[1]);
  const fingers = { open: [[-44, 5.5], [-15, 6.5], [13, 6.5], [40, 5]], grab: [[-30, 3.4, 70], [-6, 4, 76], [18, 4, 80]], bless: [[-5, 6.5], [9, 6.5]], pinch: [[-16, 3.4], [18, 3.4]], fist: [], coins: [], irons: [] }[kind] || [];
  for (const [da, l, hook] of fingers) {
    const b = J.at(2, 0), t = add(b, dir(J.a + da), l); ln(L, b, t, Fp[3]);
    if (hook) { const t2 = add(t, dir(J.a + da + hook), 2.6); ln(L, t, t2, Fp[3]); L.px(R(t2[0]), R(t2[1]), Fp[4]); } else { const e = add(b, dir(J.a + da), l - 1); L.rect(min(R(t[0]), R(e[0])), min(R(t[1]), R(e[1])), abs(R(t[0]) - R(e[0])) + 1, abs(R(t[1]) - R(e[1])) + 1, Fp[4]); }
  }
  L.rect(x - 1, y - 1, 3, 3, Fp[2]); L.rect(x, y - 1, 2, 2, Fp[3]); L.px(x - 1, y + 1, Fp[1]);
  if (kind === 'bless') { const t = J.at(1, 2.4); L.rect(R(t[0]) - 1, R(t[1]) - 1, 2, 2, Fp[2]); }   // the thumb across the two that are folded
  if (kind === 'pinch' || kind === 'coins') { const n = kind === 'coins' ? 3 : 1; for (let i = 0; i < n; i++) { const t = add(J.at(4.6, 0), dir(J.a + (i - (n - 1) / 2) * 62 + 90), (i - (n - 1) / 2) * 3.4); L.rect(R(t[0]) - 1, R(t[1]) - 1, 2, 2, GOLD[4]); L.px(R(t[0]), R(t[1]) - 1, GOLD[5]); L.px(R(t[0]) - 1, R(t[1]), GOLD[2]); } }
  if (kind === 'irons') for (const [s, t] of [[4, -2], [4.6, 1.6]]) { const u = J.at(s, t); L.rect(R(u[0]) - 1, R(u[1]), 3, 1, IRON[4]); L.rect(R(u[0]), R(u[1]) - 1, 1, 3, IRON[4]); L.px(R(u[0]), R(u[1]) - 1, IRON[5]); }
}
function arm(st, L, root, tgt, kind, far, ha, bend = 1, sl = far ? SACK_F : SACK) {
  const Fp = far ? FLESH_F : FLESH, k = ikp(root, tgt, UA, FA, bend), el = k.mid, h = k.end;
  st.limb(L, root, el, 1.5, 1.3, Fp, { belly: 0.2, base: 0.5, contrast: 0.6 });
  st.limb(L, el, h, 1.3, 1.1, Fp, { belly: 0.26, at: 0.25, base: 0.56, contrast: 0.6 });
  const q = st.P(el); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, Fp[3]); L.px(R(q[0]) - 1, R(q[1]), Fp[1]);   // the elbow's knob
  if (sl) { const c = mix(root, el, 0.72), m = st.limb(L, root, c, 2.9, 3.2, sl, { belly: 0.1, base: far ? 0.5 : 0.74, contrast: 0.5 }); engrave(L, [m.J.at(m.n - 0.5, -3.4), m.J.at(m.n - 0.5, 3.4)], sl, m.mask, { dark: 1, lip: false }); }
  hand(L, st.P(h), ha ?? angOf(st.P(el), st.P(h)), kind, far);
  return { el, h };
}
// the reliquary: a gabled casket of dark wood bound in tarnished gilt, a window with something pale in it; J: its
// frame (s up its height from the foot, t < 0 toward his back's far side). lid 0..1: the roof thrown back on its hinge
function casket(L, J, lid, o = {}) {
  const m = sculpt(L, J.pts([[0, -11], [13, -11], [13, 0], [0, 0]]), WOOD, { bevel: 1.6, base: 0.44, contrast: 0.5 });
  inlay(L, m, (Tm) => {
    for (const [s0, s1] of [[0, 1.2], [11.8, 13]]) Tm.poly(J.pts([[s0, -11], [s1, -11], [s1, 0], [s0, 0]]), (x, y) => GOLD[J.st(x, y)[1] > -3 ? 3 : J.st(x, y)[1] < -9 ? 1 : 2]);   // the gilt bands
    Tm.poly(J.pts([[3.4, -8.4], [8.6, -8.4], [9.8, -5.5], [8.6, -2.6], [3.4, -2.6]]), WOOD[1]);
    Tm.poly(J.pts([[4.4, -7.4], [8, -7.4], [8.8, -5.5], [8, -3.6], [4.4, -3.6]]), MAR[0]);
    Tm.poly(J.pts([[4.6, -6.3], [7.6, -6.3], [7.6, -4.7], [4.6, -4.7]]), PORC[3]); const q = J.at(7.2, -5.5); Tm.px(R(q[0] - 0.5), R(q[1] - 0.5), PORC[5]);   // the relic: a finger, or what passes for one
  });
  // what it is really full of
  if (lid > 0.3) for (const [s, t, i] of [[14.5, -8, 0], [15.5, -4, 1]]) { const q = J.at(s + (o.burst ? 2 : 0), t), x = R(q[0]), y = R(q[1]); L.rect(x - 2, y - 1, 4, 3, OCHRE[2 + i]); L.rect(x - 1, y - 2, 2, 1, OCHRE[3 + i]); L.rect(x - 1, y - 1, 2, 1, OCHRE[4]); }
  const JR = J.sub(13, -11, -lid * 96, 6);
  const rf = sculpt(L, JR.pts([[0, -0.8], [5.6, 5.5], [0, 11.8]]), GOLD, { bevel: 1.6, base: 0.4, contrast: 0.5 });
  engrave(L, [JR.at(0.6, 5.5), JR.at(4.4, 5.5)], GOLD, rf, { dark: 0, lip: false });
  const kq = JR.at(6.2, 5.5); L.rect(R(kq[0]) - 1, R(kq[1]) - 1, 2, 2, GOLD[4]); L.px(R(kq[0]), R(kq[1]) - 1, GOLD[5]);   // the finial
}
// the halo: a ring of wire with five bent rays (frame px). lvl 0 tarnished, 1 catching the light, 2 lit, 3 ablaze
function halo(L, c, lvl, flat, turn = 0) {
  const cx = R(c[0]), cy = R(c[1]), rx = 9, ry = flat ? 2 : 9;
  if (lvl >= 2) { const rr = lvl === 2 ? 12 : 15; for (let y = -rr; y <= rr; y++) for (let x = -rr; x <= rr; x++) { const d = hypot(x, y); if (d <= rr && (d < rr - 3 || bayer(cx + x, cy + y) < 0.5)) L.px(cx + x, cy + y, d < rx + 1 ? HOLY[2] : HOLY[1]); } }
  const rays = lvl < 3 ? [[38, 3], [64, 5], [90, 4], [117, 5], [144, 3], ...(lvl === 2 ? [[12, 3], [170, 3], [-14, 2], [196, 2]] : [])] : Array.from({ length: 14 }, (_, i) => [i * (360 / 14) + 6, i & 1 ? 17 : 34]);
  for (const [deg, len0] of rays) {
    if (flat) continue; const t = ((deg - turn) * PI) / 180, u = [cos(t), -sin(t)], len = lvl === 0 ? len0 : lvl === 1 ? len0 + 2 : lvl === 2 ? len0 * 2 + 4 : len0, a = [cx + u[0] * (rx + 1), cy + u[1] * (ry + 1)], b = [cx + u[0] * (rx + 1 + len), cy + u[1] * (ry + 1 + len)];
    if (lvl >= 2) { const n = [-u[1], u[0]], w = lvl === 3 ? 2.2 : 1.3; L.poly([add(a, n, w), b, add(a, n, -w)], HOLY[3]); ln(L, a, mix(a, b, 0.6), HOLY[4]); }
    else { ln(L, a, b, lvl ? HOLY[3] : GOLD[3]); L.px(R(b[0]), R(b[1]), lvl ? HOLY[4] : GOLD[4]); if (!lvl && !flat && (deg === 64 || deg === 117)) L.rect(R(b[0]) - 1, R(b[1]) - 1, 2, 2, PORC[4]); }
  }
  for (let i = 0; i < 96; i++) {
    const t = (i / 96) * 2 * PI, deg = (i * 360) / 96, li = cos(t - PI / 4), x = cx + R(cos(t) * rx), y = cy - R(sin(t) * ry);
    if (!lvl && deg > 204 && deg < 226) continue;   // where the wire has parted
    const c0 = lvl >= 2 ? HOLY[4] : lvl === 1 ? GOLD[li > 0 ? 5 : 4] : GOLD[li > 0.45 ? 4 : li > -0.3 ? 3 : 2];
    L.px(x, y, c0); if (lvl === 3) L.px(cx + R(cos(t) * (rx - 1)), cy - R(sin(t) * (ry - 1)), HOLY[4]);
  }
}
// incense: hard-edged billows about a point (frame px), n of them, spread wide and `rise` tall
function billow(L, c, n, spread, rise, seed) {
  const puffs = Array.from({ length: n }, (_, i) => { const u = hash(i, seed, 1) * 2 - 1, v = hash(i, seed, 2), r = 3 + hash(i, seed, 3) * 3.6; return [R(c[0] + u * spread * (0.4 + 0.6 * (1 - v))), R(c[1] - v * rise - r), r]; });
  for (const [x, y, r] of puffs) L.ellipse(x - 1, y + 1.5, r, r, SMOKE[2]);
  for (const [x, y, r] of puffs) L.ellipse(x, y, r, r, SMOKE[3]);
  for (const [x, y, r] of puffs) { L.ellipse(x + 1, y - 1, r - 1.7, r - 1.7, SMOKE[4]); if (r > 4.6) L.ellipse(x + 1.5, y - 2, r - 3.6, r - 3.8, SMOKE[5]); }
}
// turned to stone from the floor up (frac 0..1 of his height), every tone to the same step of weathered stone
function petrify(img, frac, oy, sheen) {
  const cut = oy - frac * 76;
  for (let y = max(0, R(cut)); y < img.h; y++) for (let x = 0; x < img.w; x++) {
    const c = img.get(x, y); if (!(c >>> 24)) continue; const r = rampOf(c); if (!r) continue;
    let i = 1 + R((r.i / (r.R.length - 1)) * 4); if (sheen >= 0 && abs(x + y - oy - 100 + sheen * 22 + 30) < 3) i = min(5, i + 1);
    img.px(x, y, STONE[i]);
  }
}

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, { name, j } = f, p = poseOf(f), g = rig(p), { T, hip, neck } = g, oy = st.frame.oy, ox = st.frame.ox, W = (q) => [q[0] - ox, q[1] - oy];
  const dead = p.dead ?? -1, van = p.van, gone = van >= 3 && van <= 5, anch = {};
  const hipN = at(hip, -1.5, 0), hipF = at(hip, 2.5, 0), rootN = T(12, 0.5), rootF = T(12.5, 2.5);
  // the casket's frame on his back (or where it has fallen)
  const JB = p.freeBox ? joint(P([p.freeBox[0], p.freeBox[1]]), 180 + p.freeBox[2], 3) : joint(P(at(T(7, -8.5), 0, -p.box)), 180 - (p.lean + p.curl * 0.5) * 0.62, 3), boxAt = (s, t) => W(JB.at(s, t));
  let aN = p.aN, aF = p.aF;
  if (p.reach) { aN = mix(aN, boxAt(15, -5), p.reach); aF = mix(aF, boxAt(14, -8), p.reach); }
  const headAt = at(neck, 1, 1), hc = at(headAt, 0, -7), haloC = p.freeHalo || at(hc, -2 + p.hOff[0], -4 + p.hOff[1]);
  let knN = hip, knF = hip, robeM = null, handN = null;
  if (!gone) {
    // ---- the far leg, his own far arm, the far sleeve
    st.part((L) => { knF = leg(st, L, hipF, p.fF, true); });
    if (aF) st.part((L) => arm(st, L, rootF, aF, p.hF, true, p.hF === 'bless' ? 180 : undefined), { sep: FLESH_F[0] });
    if (!p.freeBox) st.part((L) => casket(L, JB, p.lid), { sep: WOOD[0] });
    if (dead < 4) st.part((L) => { st.limb(L, T(19.5, 3.5), T(13, 4.5), 3, 3.4, SACK_F, { belly: 0.1, base: 0.44 }); st.limb(L, T(13, 4.5), T(12.5, 10.5), 3.4, 3.8, SACK_F, { belly: 0.1, base: 0.44 }); });
    // ---- the near leg, the habit
    st.part((L) => { knN = leg(st, L, hipN, p.fN, false); }, { sep: FLESH[0] });
    st.part((L) => {
      const kq = clamp((p.lean - 44) / 36), back = [-g.up1[0], -g.up1[1]], kx0 = min(knN[0], knF[0]) - 3, kx1 = max(knN[0], knF[0]) + 3;
      const hem = [[7, 1], [5, -2], [2.5, 1.5], [0, -1.5], [-2.5, 1.5], [-5, -2], [-7.5, 1]].map(([v, zig]) => {
        const b = add(hip, g.fw1, v); let x = hip[0] + (b[0] - hip[0]) * 1.1 - p.sway * (0.5 + abs(v) * 0.06); if (!kq) x = v > 5 ? max(x, kx1) : v < -6 ? min(x, kx0) : x;
        return mix([x, -10 - zig], add(b, back, 9 + zig), kq);
      });
      robeM = st.form(L, [T(22, -3), T(23, 2.5), T(20, 6), T(14, 7.2), T(8, 7.5), T(3, 7.5), ...hem, T(3, -6.5), T(8, -7.6), T(14, -9.6), T(19, -8)], SACK, { bevel: 4.5, base: 0.55, contrast: 0.6, dome: 0.16, fn: (x, y, v) => { const q = W([x, y]), dx = q[0] - g.waist[0], dy = q[1] - g.waist[1], du = dx * g.up2[0] + dy * g.up2[1], dv = dx * g.fw2[0] + dy * g.fw2[1]; return v + (du > -1 && dv < 1 ? 0.18 : dv > 3.5 ? -0.12 : 0); } });
      for (const [i, v, dk] of [[0, 6.4, 0], [1, 4.5, 0], [2, 2.2, 0], [3, 0, 1], [5, -5, 1]]) engrave(L, [P(T(6, v)), P(mix(T(6, v), hem[i], 0.55)), P(at(hem[i], 0, -1.5))], SACK, robeM, { dark: dk, light: dk ? 4 : 2, lip: dk > 0 });   // the folds of the skirt
      inlay(L, robeM, (Tm) => { Tm.poly([T(4.6, -7), T(4.6, -2.6), T(1, -2.2), T(1, -6.6)].map(P), SACK[1]); const q = P(T(4.6, -4.8)); Tm.rect(R(q[0]) - 1, R(q[1]), 3, 1, LINEN[3]); });   // a patch, and its stitch
      // the cincture: three turns of rope, knotted at the front
      inlay(L, robeM, (Tm) => Tm.poly([T(9, -9.5), T(9, 8), T(6.6, 8), T(6.6, -9.5)].map(P), (x, y) => ROPE[((x + y) >> 1) & 1 ? 4 : 2]));
      const kn = P(T(7.6, 7)); L.rect(R(kn[0]) - 1, R(kn[1]) - 1, 3, 3, ROPE[3]); L.rect(R(kn[0]), R(kn[1]) - 1, 2, 1, ROPE[4]);

    }, { sep: SACK[0] });
    // ---- the cowl's cape over the shoulders, the casket's strap across it
    st.part((L) => {
      const cm = st.form(L, [T(23.6, -5), T(24.2, 3), T(21.5, 7.6), T(18, 9), T(15.6, 6.6), T(16.8, 3.4), T(14.6, 0), T(16.4, -3.4), T(14.8, -7), T(17.4, -9.4), T(21, -8.4)], HOOD, { bevel: 3, base: 0.5, contrast: 0.6, dome: 0.16 });
      trim(L, cm, GOLD.slice(0, 5), { w: 1, base: 0.5, only: (x, y) => { const q = W([x, y]), d = (q[0] - g.waist[0]) * g.up2[0] + (q[1] - g.waist[1]) * g.up2[1]; return d < 10.6; } });
      if (!p.freeBox) { const a = P(T(22.5, -5.5)), b = P(T(10, 6.5)), Js = joint(a, angOf(a, b), 3), n = hypot(b[0] - a[0], b[1] - a[1]); sculpt(L, Js.pts([[0, -1], [n, -1], [n, 1], [0, 1]]), LEA, { bevel: 1, base: 0.5, contrast: 0.4 }); }
    }, { sep: HOOD[0] });
    // ---- the near sleeve and the bowl in its wooden hands
    if (dead < 4) st.part((L) => {
      st.limb(L, T(19.5, 1.5), T(12.5, 2.5), 3.2, 3.7, SACK_F, { belly: 0.12, base: 0.4, contrast: 0.44 });
      const fa = st.limb(L, T(12.5, 2.5), T(12, 9.5), 3.7, 4.3, SACK_F, { belly: 0.08, base: 0.42, contrast: 0.44 });
      engrave(L, [fa.J.at(fa.n - 1.4, -4), fa.J.at(fa.n - 1.4, 4)], SACK, fa.mask, { dark: 1, lip: false });
      if (!p.freeBowl) st.stamp(L, BOWL, BPIV, T(12, 10.5));
    }, { sep: SACK[0] });
    if (p.spill) st.part((L) => { const b = P(at(T(12, 16), 0, -6)); for (const [dx, dy] of [[-2, -4], [3, -7], [6, -2]]) { const x = R(b[0] + dx * (1 + (p.spill - 1) * 0.5)), y = R(b[1] + dy * (1 + (p.spill - 1) * 0.4)); L.rect(x, y, 2, 2, GOLD[4]); L.px(x + 1, y, GOLD[5]); } });
    if (aN && p.back) st.part((L) => { handN = arm(st, L, rootN, aN, p.hN, false, undefined, -1); }, { sep: FLESH[0] });
    // ---- the head: the cowl, the mask in it
    st.part((L) => { if (p.head === 'fallen') st.stamp(L, FALLEN, [3, 6], [neck[0] + 1, 0]); else st.stamp(L, HEADS[p.head], HPIV, headAt); }, { sep: HOOD[0] });
  }
  // ---- the halo behind it all (or off and rolling)
  if (!gone || van === 5) st.under((L) => halo(L, P(van === 5 ? at(haloC, 0, 2) : haloC), p.halo, false, dead > 0 ? min(dead, 8) * 48 : 0));
  if (!gone && !p.freeHalo && dead < 0) st.under((L) => { const a = P(at(hc, -6, -3)), b = P(at(haloC, -6, -5)); ln(L, a, b, GOLD[1]); });
  // ---- what has come off him as he falls
  if (p.freeBox) st.part((L) => { casket(L, JB, p.lid, { burst: true }); if (dead >= 5) for (const [dx, i] of [[-13, 0], [-9, 1], [-16, 2], [-6, 3]]) { if (i > dead - 5) continue; const q = P([p.freeBox[0] + dx - 6, -1]); L.rect(R(q[0]), R(q[1]) - 1, 3, 1, GOLD[3]); L.rect(R(q[0]), R(q[1]) - 2, 2, 1, GOLD[(dead + i) & 1 ? 5 : 4]); } }, { sep: WOOD[0] });
  if (p.freeBowl) st.part((L) => { const q = P(p.freeBowl); L.blit(BOWL_DOWN, R(q[0]) - 6, R(q[1]) - 4); if (dead >= 5) for (const [dx, i] of [[9, 0], [13, 1], [-9, 2]]) { const c = P([p.freeBowl[0] + dx, -1]); L.rect(R(c[0]), R(c[1]) - 1, 2, 1, GOLD[(dead + i) & 1 ? 5 : 3]); L.rect(R(c[0]) - 1, R(c[1]), 3, 1, GOLD[2]); } });
  // ---- stone, then the hand that is still flesh
  if (p.stone > 0) petrify(st.frame.img, p.stone, oy, p.sheen ?? -1);
  if (aN && !gone && !p.back) st.part((L) => { handN = arm(st, L, rootN, aN, p.hN, false, undefined, 1, p.stone >= 1 ? STONE.slice(1) : p.stone > 0 ? null : SACK); if (p.coin && p.hN === 'pinch') { const q = P(at(handN.h, 1, -3 - p.coin * 2)); L.rect(R(q[0]), R(q[1]), 2, 2, GOLD[4]); L.px(R(q[0]) + 1, R(q[1]), GOLD[5]); } }, { sep: FLESH[0] });
  else if (!gone && dead < 0 && !p.back) st.part((L) => { const q = P(T(8.6, 5.4)); L.rect(R(q[0]), R(q[1]), 2, 3, FLESH[3]); L.px(R(q[0]) + 1, R(q[1]), FLESH[4]); });   // tucked away: the fingertips at the slit

  // ---- the blows and their looks
  const streak = (L, a, b, w, Rp) => smear(L, [a, mix(a, b, 0.33), mix(a, b, 0.66), b].map(P), w, Rp, { side: -1 });
  let tip = at(hc, 8, 0);
  if (name === 'swipe' || name === 'filch') {
    const liveK = name === 'swipe' ? 6 : 5, h = handN ? handN.h : at(hc, 8, 0), el = handN ? handN.el : h;
    if (j === liveK) st.part((L) => streak(L, at(h, -3, 4), at(h, 12, 3), 7, SM));
    if (j === liveK + 1) st.part((L) => streak(L, at(h, 1, 4), at(h, 10, 3), 4, SM));
    if (f.live) st.hit(mix(el, h, 0.3), at(h, 9, 2), 6);
    tip = at(h, 4, 0);
  } else if (name === 'alms') { tip = handN ? at(handN.h, 3, -2) : tip; if (j === 6 && handN) st.part((L) => smear(L, [at(handN.h, -14, -10), at(handN.h, -8, -8), at(handN.h, -3, -4), at(handN.h, 3, 1)].map(P), 4, [GOLD[2], GOLD[3], GOLD[4], GOLD[5]], { side: -1 })); }
  else if (name === 'bless') tip = aF ? at(aF, 0, -8) : tip;
  else if (name === 'strew') {
    const h = handN ? handN.h : tip;
    if (j <= 5) tip = boxAt(18, -5);
    else { tip = at(h, 4, 2); if (j === 6) st.under((L) => smear(L, [at(h, -12, -22), at(h, -6, -15), at(h, -1, -7), at(h, 3, 1)].map(P), 9, COLD, { side: 1 })); if (f.live) st.hit(mix(rootN, h, 0.5), at(h, 3, 1), 5); }
    if (j === 7 || j === 8) st.part((L) => { for (const [dx, dy] of j === 7 ? [[6, -3], [12, -7], [18, -4]] : [[12, -1], [20, -4], [28, -2]]) { const q = P(at(h, dx, min(-1 - h[1], dy))); L.rect(R(q[0]) - 1, R(q[1]), 3, 1, IRON[4]); L.rect(R(q[0]), R(q[1]) - 1, 1, 3, IRON[4]); L.px(R(q[0]), R(q[1]) - 1, IRON[5]); } });
  } else if (name === 'statue') tip = at(hc, 6, 2);
  st.aim(tip);
  // ---- incense
  if (van >= 0) st.part((L) => {
    const b = P([hip[0] + 2, -1]);
    if (van === 1) billow(L, P([14, -1]), 3, 5, 4, 11);
    else if (van === 2) billow(L, b, 9, 15, 26, 12);
    else if (van === 3) billow(L, b, 15, 17, 52, 13);
    else if (van === 4) { billow(L, at(b, 0, -10), 9, 13, 50, 14); billow(L, b, 3, 16, 4, 24); }
    else if (van === 5) { billow(L, at(b, 0, -4), 11, 15, 40, 15); }
    else if (van === 6) billow(L, at(b, 0, 0), 8, 18, 20, 16);
    else if (van === 7) billow(L, at(b, 0, 0), 4, 20, 8, 17);
  });
  // ---- the body's box, the hoists
  const x0 = min(hip[0] - 9, neck[0] - 10), x1 = max(hip[0] + 9, neck[0] + 8), top = min(-10, neck[1] - 11);
  const body = gone ? [-3, -8, 6, 8] : dead >= 5 ? [hip[0] - 12, -14, 36, 14] : [x0, top, x1 - x0, -top];
  anch.tail = at(headAt, -5, -11).map(R); anch.rope = T(7.6, 7.6).map(R); anch.purse = (p.freeBox ? boxAt(2, -9) : boxAt(1.5, -11.5)).map(R); anch.halo = haloC.map(R);
  if (p.head === 'fallen') anch.tail = [R(neck[0] - 2), -5];
  return st.done({ body, anch, keep: (c) => GLOW.has(c) });
}

// ---------------------------------------------------------------- its missiles
export function props(atlas) {
  const put = (name, rows, pal) => { const gq = grid(rows, pal), im = new Img(gq.w + 2, gq.h + 2); im.blit(gq, 1, 1); im.outline(INK); atlas.add(name, im, { ox: im.w >> 1, oy: im.h >> 1 }); };
  // the alms: a chainmarket crown turning from its face to its edge
  const CP = { w: GOLD[1], x: GOLD[2], y: GOLD[3], z: GOLD[4], Z: GOLD[5] };
  const coins = [['.yzzy.', 'yzZZzy', 'zZyyzx', 'zZyyzx', 'yzzzxw', '.yxxw.'], ['.zz.', 'yZzx', 'zZyx', 'zZyx', 'yzxw', '.xw.'], ['zy', 'Zy', 'Zx', 'zx', 'yx', 'yw']];
  coins.forEach((r, i) => { put('shot' + i, r, CP); put('p06_coin' + i, r, CP); });
  // the irons out of the reliquary: caltrops, tumbling, and one come to rest
  const IP = { a: IRON[1], b: IRON[2], c: IRON[3], d: IRON[4], e: IRON[5] };
  put('p06_cal0', ['...e...', '...ed..', '..ddc..', '..dcc..', '.dcbcc.', 'dcb.bcc', 'cb...bb'], IP);
  put('p06_cal1', ['e.....d', 'dd...dc', '.dc.dc.', '..ccc..', '.dc.cb.', 'dc...cb', 'c.....b'], IP);
  put('p06_cal2', ['dc...cc', 'ddc.ccb', '.dccbb.', '..dcb..', '..dcb..', '..ccb..', '...b...'], IP);
}

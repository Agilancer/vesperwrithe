// The Pickpocket Saint (Black Procession 6, the Chainmarket of Phobos). A small saint in a violet cowl hemmed with gilt, a
// long green nose and a smirk in it, a great gilt halo on a wire behind his head set with teal drops, a belt of other
// people's purses, stout boots, and six thin arms: one gives the blessing, one holds out the bowl, one sits on a purse
// that is his, one holds behind his back a purse that is not, one waves the alms along, and the last is already on its
// way to yours. Faces right, soles on y = 0. Painted on the redo stage; nothing is turned or scaled as a bitmap.
// The cincture's knotted ends, the hood's long tail and a purse on its cord are runtime cloth
// (src/foes/procession_arts/p06.js) hung from the points draw() returns.
import { stage, joint, sculpt, trim, engrave, inlay, arc, angOf, ikp, add, dir, at, mix, dim, key, grid, Img, clamp, lerp, hash, R, sin, cos, abs, min, max, hypot, PI, INK, PAL } from './_stage.mjs';
import { rampOf } from '../../../bosses/_forge.mjs';
import { bayer } from '../../../px.mjs';
import { lungeFoot } from '../timing.mjs';
import { tube, limb, ball, band, light, over, wake, cloud } from './_market.mjs';
import { simulate, sameFight } from './_swing.mjs';

const { ENV, PHOBOS, ZOMBIE, FOES_DEAD: D, FOES_BEASTS: Z, FOES_GARRISON: GA, ARMS } = PAL;
const SACK = D.sack, HOOD = D.hood, PORC = D.porcelain, FLESH = ZOMBIE.fleshB, WOOD = ENV.wood, GOLD = ENV.gold, HOLY = GA.holy, IRON = ENV.iron;
const STONE = D.stoneG, ROSY = D.rosy, MAR = D.marrow, SMOKE = D.ghostV, SM = [ZOMBIE.flesh[3], ZOMBIE.flesh[4], ZOMBIE.flesh[5] ?? ZOMBIE.flesh[4], D.bone[4], D.bone[4]], LINEN = ARMS.linen, LEA = PHOBOS.leather, ROPE = PHOBOS.rope, BIRCH = GA.birch, OCHRE = PHOBOS.ochre;
const FLESH_F = dim(FLESH, 1), LINEN_F = dim(LINEN, 1), SACK_F = dim(SACK, 1);
const COLD = [IRON[2], IRON[3], IRON[4], IRON[5]];
const VIO = [...Z.violet.slice(0, 5), GA.frock[4]], VIOF = dim(VIO, 1), SKIN = ZOMBIE.flesh, SKINF = dim(SKIN, 1), BOOT = ZOMBIE.boot, TEAL = [ARMS.teal[1], ARMS.teal[2], ARMS.teal[3], ARMS.teal[4], D.soul[4]], BRASS = GA.brass.slice(1);
const GLOW = new Set([...HOLY, GOLD[5], ...SM, ...COLD, SMOKE[4], SMOKE[5], TEAL[4]]);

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

// ---------------------------------------------------------------- hand-pixelled: the cowl and the face in it, the hands, the bowl, the boots
// 1-7 the cowl, p-s its gilt hem, a-e his green skin, K the dark, Y the eye, T teeth
const HP = { 1: VIO[0], 2: VIO[1], 3: VIO[2], 4: VIO[3], 5: VIO[4], 6: VIO[5], p: GOLD[1], q: GOLD[2], r: GOLD[3], s: GOLD[4], a: SKIN[0], b: SKIN[1], c: SKIN[2], d: SKIN[3], e: SKIN[4], K: MAR[0], Y: GOLD[5], T: D.bone[4] };
const LEVEL = [
    '....23445.........',
    '..2233445566......',
    '.1223344455566....',
    '.12233444445rss...',
    '122333444qrraaa...',
    '122333444qabbccc..',
    '112333444qKKbcKKd.',
    '112233444qbYKcddd.',
    '.12233344qccbcddde',
    '.11223334qcdccbdde',
    '..1223334qKdddcb.d',
    '..1122333qbKKKKc..',
    '...1122333qcddc...',
    '...11122233qqc....',
    '.....1112223q.....'];
const HEADS = {
  level: grid(LEVEL, HP),
  greedy: grid([
    '......23445.......',
    '...2233445566.....',
    '..223334455566....',
    '.1223334444rss....',
    '122333444qrraaaK..',
    '122333444qaKKcdd..',
    '112333444qKYYcYKd.',
    '112233444qcYKcYKdd',
    '.12233344qcccbdddd',
    '.11223334qKdddcdde',
    '..1223334qKTTTTKdd',
    '..1122333qbKTTTTK.',
    '...1122333qcKKKc..',
    '...11122233qqcc...',
    '.....1112223qq....'], HP) }; HEADS.bow = HEADS.level; HEADS.up = HEADS.level;
const HPIV = [7, 14];
const JP = { a: TEAL[0], b: TEAL[1], c: TEAL[2], d: TEAL[3], E: TEAL[4] };
const DROP = grid(['...d...', '..cdd..', '.bcdEd.', 'abcdEEd', 'abccddd', 'abbccdc', '.abbcc.', '..aab..'], JP), DROPS = grid(['..d..', '.cdE.', 'bcdEd', 'abccd', 'abbcc', '.aab.'], JP);
HEADS.fallen = grid(LEVEL.map((r) => r.replace('bYK', 'bKK')), HP);
// the hands: each drawn for the way it points (b-e the skin). [grid, the wrist in it]
const NP = { b: SKIN[1], c: SKIN[2], d: SKIN[3], e: SKIN[4], w: WOOD[1], x: WOOD[2], y: WOOD[3], z: WOOD[4], Z: WOOD[5], G: GOLD[5], g: GOLD[3], n: MAR[0] };
const HANDS = {
  open: [grid([   // held up, the palm out, the fingers spread
    '...e.....', '.e.e..e..', '.d.e..e..', '.d.d.d..e', '.cd.dd.dd', '..dddddd.', 'e.cddddd.', 'ddcdddde.', '.dccddd..', '..bcdd...', '...bc....'], NP), [4, 10]],
  bless: [grid([   // two fingers up, the thumb across the other two
    '..e.e...', '..e.e...', '..d.e...', '..d.d...', '..dcd...', '..dddde.', '.dddcdee', '.cddddcd', '..cdddc.', '..bcdd..', '...bc...'], NP), [4, 10]],
  reach: [grid([   // stretched out flat, the fingers fanned
    '....de.....', '...dd..ddee', '..cdddd....', 'bcdddddddee', 'ccddddd....', '.cdddddddde', '..ccddd....', '....ccddd..'], NP), [0, 4]],
  creep: [grid([   // palm down, walking on its fingertips
    '..cdde....', 'bcdddddde.', 'ccdddddddd', '.bcdd.dd.d', '..bd.cd.dd', '..c..c..d.', '..c..c..c.'], NP), [0, 2]],
  hold: [grid(['..cdde.', '.cdddde', 'bcdcdcd', 'bcdcdcd', '.bcdcd.', '..bcc..'], NP), [1, 2]],
  bowl: [grid([   // under the bowl, the coins in it
    '...xyyyyyyyx..', '..xnGgnGGgGny.', '..zZZZZZZZZZz.', '..xyyyzzzzzyx.', '.cdxyyyzzzyxd.', 'cdddexyyyxded.', 'bcddddeddee...', '.bbcccccd.....'], NP), [0, 6]] };
HANDS.coins = [grid([   // three crowns fanned between the fingers
    '.ZG...ZG..', 'ZGGg.ZGGg.', '.gg.ZG.gg.', '.d.ZGGg.d.', '.dd.gg.dd.', '.cd.d..dd.', '..dddddde.', 'e.cddddd..', 'ddcdddde..', '.dccddd...', '..bcdd....', '...bc.....'], NP), [4, 11]];
HANDS.grab = HANDS.creep; HANDS.fist = HANDS.hold; HANDS.pinch = HANDS.creep;  HANDS.irons = HANDS.hold;
const BOWL_DOWN = grid(['...wxxyyx...', '..xyyzzzyx..', '.xyyzzZzzyx.', 'wxyyyzzzzyxw'], NP);
const FP = { a: BOOT[0], b: BOOT[1], c: BOOT[2], d: BOOT[3], e: BOOT[4], g: BRASS[2], h: BRASS[4] };
const FOOT = grid(['gghhh.....', '.bcdde....', '.bccde....', '.bccdd....', '.bcccdde..', 'abbcccddde', 'abbbcccccd', 'aaaaaaaaaa'], FP), FOOT_UP = grid(['gghhh....', '.bcdde...', '.bccde...', '.bccdd...', '.bcccdd..', '.abbccdd.', '..aabbccd', '....aaaaa'], FP);
const dimG = (g0) => { const o = new Img(g0.w, g0.h); for (let i = 0; i < g0.d.length; i++) { const c = g0.d[i]; if (!c) continue; const r = rampOf(c); o.d[i] = r && r.i > 0 ? r.R[r.i - 1] : c; } return o; };
for (const h of Object.values(HANDS)) h[2] = dimG(h[0]);
const FOOT_F = dimG(FOOT), FOOT_UP_F = dimG(FOOT_UP);

// ---------------------------------------------------------------- measures and poses
const TH = 9.5, SHN = 9.5, UA = 15, TAKE = [30, -19], OA = 10.5, S1 = 8, S2 = 15.5;
// the scuttle: a foot is planted four keys (it goes back a stride a key), then carried forward in four
const STEP = [1.5, 0.5, -0.5, -1.5, -1.1, 0, 1.2, 1.8], LIFT = [0, 0, 0, 0, 2, 4, 3, 1];
function poseOf(f) {
  const { name, j, a } = f, K = (tr) => key(tr, j);
  const p = { hip: [-2, -20], lean: 12, curl: 14, br: 0, head: 'level', fN: [-6, 0], fF: [5, 0], aN: null, hN: 'creep', aF: null, hF: 'open', halo: 0, hOff: [0, 0], lid: 0, sway: 0, stone: f.stone || 0, coin: 0, van: f.van ?? -1, box: 0 };
  if (name === 'idle') {
    const s1 = sin(a), s2 = sin(a - 0.9);
    p.br = R(s1 * 0.8); p.hOff = [0, -R(s2 * 0.8)];
    p.aN = add(TAKE, [[0, 0], [0, 0], [-1, 1], [-1, 1], [0, 0], [1, 0], [2, -1], [1, 0]][j]); p.hN = 'creep';
    p.o = { bls: [[0, 0], [0, -1], [0, -1], [0, -1], [0, 0], [0, 0], [0, 1], [0, 1]][j], up: [[0, 0], [0, 0], [-1, -1], [-1, -1], [0, -1], [0, 0], [1, 0], [1, 0]][j], bowl: [0, [0, 0, 0, -1, -1, -1, 0, 0][j]] };
    p.head = j === 5 || j === 6 ? 'bow' : 'level';
  } else if (f.walk) {
    const qn = j, qf = (j + 4) % 8, s = f.stride;
    p.fN = [-1 + R(STEP[qn] * s), -LIFT[qn]]; p.fF = [2 + R(STEP[qf] * s), -LIFT[qf]];
    p.hip = [-1, -19 - R(f.bob)]; p.lean = 19 + 3 * sin(a * 2 + 0.6); p.curl = 14; p.hOff = [-1, R(f.bob * 0.8)];
    p.aN = [30 - R(2 * cos(a)), -18 + R(abs(sin(a)))]; p.hN = 'creep'; p.o = { up: [R(-cos(a)), R(sin(a))], bls: [0, R(-sin(a))], bowl: [R(cos(a + 1)), 0] };
  } else if (name === 'hurt') {
    const h = f.hurt;
    p.hip = [-2 - R(3 * h), -20 + R(h)]; p.lean = 12 - 24 * h; p.curl = 14 - 12 * h; p.head = h > 0.5 ? 'up' : 'level';
    p.aN = mix(TAKE, [25, -25], h); p.hN = 'open'; p.aF = mix([24, -42], [19, -52], h); p.fF = [5 + R(2 * h), -R(3 * h)];
    p.hOff = [-R(3 * h), -R(2 * h)]; p.sway = -3 * h; p.spill = h > 0.5 ? j : 0;
  } else if (name === 'dodge') {
    const e = f.dodge;
    p.hip = [-2, -20 - R(5 * e)]; p.lean = 12 + 16 * e; p.fN = [-6 + R(2 * e), -R(5 * e)]; p.fF = [5 - R(2 * e), -R(6 * e)];
    p.aN = add(TAKE, [-12 * e, -4 * e]); p.hN = 'creep'; p.hOff = [R(2 * e), -R(e)];
  } else if (name === 'death') {
    p.hip = K([[0, [-4, -20]], [1, [-6, -20]], [2, [-6, -16]], [3, [-5, -12]], [4, [-3, -9]], [5, [-1, -7]], [6, [0, -6]], [9, [0, -6]]]);
    p.lean = K([[0, 4], [1, -10], [2, 0], [3, 24], [4, 52], [5, 76], [6, 86], [9, 86]]); p.curl = K([[0, 6], [1, 2], [3, 10], [4, 10], [6, 4], [9, 4]]);
    p.head = j < 2 ? 'up' : j < 4 ? 'level' : j === 4 ? 'bow' : 'fallen';
    p.fN = K([[0, [-6, 0]], [3, [-6, 0]], [5, [-15, 0]], [6, [-20, 0]], [9, [-20, 0]]]); p.fF = K([[0, [5, 0]], [2, [3, 0]], [3, [0, 0]], [5, [-10, 0]], [6, [-14, 0]], [9, [-14, 0]]]);
    p.aN = K([[0, [14, -34]], [1, [10, -40]], [2, [14, -24]], [3, [18, -14]], [4, [16, -6]], [5, [10, -2]], [9, [10, -2]]]); p.hN = j < 4 ? 'open' : 'creep';
    p.aF = K([[0, [18, -30]], [1, [16, -38]], [2, [18, -22]], [3, [20, -12]], [4, [24, -5]], [5, [30, -3]], [9, [30, -3]]]);
    if (j >= 1) p.freeHalo = K([[1, [6, -58]], [2, [15, -62]], [3, [32, -52]], [4, [46, -36]], [5, [56, -15]], [6, [62, -13]], [7, [65, -16]], [8, [68, -13]], [9, [68, -13]]]);
    if (j >= 3) p.freeBowl = K([[3, [20, -15]], [4, [36, -7]], [5, [46, 0]], [9, [48, 0]]]);
    p.dead = j; p.sway = [-3, -4, -2, 2, 3, 2, 0, 0, 0, 0][j];
  } else if (name === 'swipe') {
    // the snatch: he coils low, the taking hand drawn far back by his heel, the other marking the purse; then it darts
    p.hip = [K([[0, -2], [3, -6], [4, -7], [5, -3], [6, 2], [7, 4], [8, 4], [10, 1], [13, -2]]), K([[0, -20], [3, -17], [4, -16.5], [5, -17], [6, -17], [8, -17], [10, -19], [13, -20]])];
    p.lean = K([[0, 12], [3, 30], [4, 32], [5, 38], [6, 50], [7, 54], [8, 50], [10, 36], [13, 12]]); p.curl = K([[0, 14], [4, 5], [6, 4], [8, 6], [13, 14]]);
    p.head = j >= 2 && j <= 9 ? 'greedy' : 'level'; p.fan = K([[0, 0], [2, 0.7], [3, 1], [4, 1], [5, 0.4], [6, 0], [13, 0]]);
    p.aN = K([[0, TAKE], [1, [8, -10]], [2, [-18, -10]], [3, [-27, -11]], [4, [-28, -12]], [5, [8, -23]], [6, [36, -22]], [7, [38, -21]], [8, [32, -20]], [10, [16, -15]], [13, TAKE]]);
    p.hN = j <= 5 ? 'open' : j === 6 ? 'reach' : j === 7 ? 'grab' : 'fist'; p.hF = 'reach';
    if (j >= 5 && j <= 8) p.aM = [[14, -17], [29, -10], [31, -10], [22, -10]][j - 5]; p.hM = j === 5 ? 'open' : j === 8 ? 'hold' : 'reach'; p.bowlBack = j >= 6 && j <= 8;
    if (j >= 2 && j <= 5) p.aF = K([[2, [15, -17]], [3, [22, -19]], [4, [23, -19]], [5, [15, -17]]]);
    const lf = lungeFoot(f, 1), ln = lungeFoot(f, -1); p.fF = [5 + lf[0], -lf[1]]; p.fN = [-6 + ln[0], -ln[1]];
    p.sway = [0, -1, -2, -2, -2, 2, 4, 3, 2, 1, 0, 0, 0, 0][j]; p.hOff = [[0, 0, 0, 0, 0, -2, -3, -2, 1, 1, 0, 0, 0, 0][j], 0]; p.coin = j >= 11 ? 1 : 0;
    p.o = { bowl: [K([[0, 0], [4, 0], [5, -8], [9, -12], [12, 0], [13, 0]]), K([[0, 0], [5, -4], [9, 2], [12, 0]])], up: [K([[0, 0], [5, 0], [6, -4], [8, -4], [10, 0]]), K([[0, 0], [5, 0], [6, -5], [8, -5], [10, 0]])] };
  } else if (name === 'alms') {
    // the alms: he leans right back on one leg, a fan of coins behind his ear, and pitches them
    p.hip = [K([[0, -2], [3, -5], [4, -6], [5, -3], [6, 1], [8, 2], [13, -2]]), K([[0, -20], [3, -21], [4, -21], [6, -19], [13, -20]])];
    p.back = j >= 2 && j <= 5; p.lean = K([[0, 12], [2, 4], [3, -15], [4, -17], [5, 2], [6, 34], [7, 40], [8, 38], [10, 30], [13, 12]]); p.curl = K([[0, 14], [3, 4], [4, 2], [6, 16], [13, 14]]);
    p.aN = K([[0, TAKE], [1, [17, -29]], [2, [-12, -52]], [3, [-23, -55]], [4, [-24, -56]], [5, [-6, -62]], [6, [37, -36]], [7, [35, -27]], [8, [30, -21]], [10, [28, -18]], [13, TAKE]]);
    p.o = { up: K([[0, [0, 0]], [2, [0, 10]], [3, [-1, 16]], [4, [-1, 16]], [5, [0, 10]], [7, [0, 0]]]), bowl: K([[0, [0, 0]], [5, [0, 0]], [6, [-3, 11]], [7, [-2, 6]], [9, [0, 0]]]) };
    p.hN = j === 1 ? 'fist' : j >= 2 && j <= 5 ? 'coins' : j <= 8 ? 'open' : 'creep';
    p.fF = K([[0, [5, 0]], [2, [6, -3]], [3, [8, -7]], [4, [8, -7]], [5, [9, -3]], [6, [10, 0]], [9, [10, 0]], [10, [8, -2]], [11, [5, 0]], [13, [5, 0]]]);
    p.head = j === 3 || j === 4 ? 'up' : 'level'; p.sway = [0, 1, 2, 3, 3, 0, -3, -3, -2, -1, 0, 0, 0, 0][j]; p.hOff = [[0, 1, 2, 2, 2, 0, -2, -2, -1, 0, 0, 0, 0, 0][j], 0];
  } else if (name === 'bless') {
    // the benediction: the only time he stands up straight: two fingers raised, the halo catching
    p.hip = K([[0, [-2, -20]], [2, [-1, -21]], [3, [0, -21.5]], [8, [0, -21.5]], [10, [-1, -21]], [13, [-2, -20]]]);
    p.lean = K([[0, 12], [2, 8], [3, 1], [8, 1], [10, 14], [13, 12]]); p.curl = K([[0, 14], [3, 1], [8, 1], [13, 14]]);
    p.head = j >= 3 && j <= 9 ? 'up' : 'level';
    if (j >= 1 && j <= 11) { p.aF = K([[1, [14, -28]], [2, [23, -39]], [3, [26, -48]], [4, [26, -49]], [8, [26, -49]], [9, [23, -40]], [11, [14, -24]]]); p.hF = j >= 2 && j <= 9 ? 'bless' : 'open'; }
    p.aN = K([[0, TAKE], [2, [14, -19]], [3, [19, -22]], [8, [19, -22]], [10, [13, -17]], [13, TAKE]]); p.hN = j >= 2 && j <= 9 ? 'open' : 'creep'; p.o = { bowl: K([[0, [0, 0]], [1, [0, 0]], [2, [2, 5]], [3, [3, 7]], [8, [3, 7]], [10, [0, 0]]]) };
    p.halo = [0, 0, 1, 1, 2, 2, 3, 3, 3, 2, 1, 0, 0, 0][j]; p.hOff = [0, j >= 3 && j <= 8 ? -1 : 0];
    p.fN = [K([[0, -6], [1, -6], [2, -4], [10, -4], [11, -6], [13, -6]]), -[0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0][j]];
  } else if (name === 'strew') {
    // the strewing: bent over his belt, both hands wrist-deep in a purse; then they cast its irons underfoot
    p.hip = K([[0, [-2, -20]], [3, [-1, -17]], [4, [-1, -17]], [6, [2, -17]], [8, [2, -18]], [13, [-2, -20]]]);
    p.lean = K([[0, 12], [2, 34], [3, 44], [4, 46], [5, 40], [6, 24], [7, 27], [8, 27], [10, 22], [13, 12]]); p.curl = K([[0, 14], [3, 24], [4, 26], [5, 16], [6, 10], [13, 14]]);
    p.head = j >= 2 && j <= 5 ? 'bow' : j <= 8 && j >= 6 ? 'up' : 'level';
    p.aN = K([[0, TAKE], [1, [14, -24]], [5, [14, -30]], [6, [25, -13]], [7, [27, -9]], [8, [26, -9]], [10, [26, -15]], [13, TAKE]]);
    if (j >= 1 && j <= 11) p.aF = K([[1, [16, -22]], [5, [17, -38]], [11, [14, -15]]]);
    p.reach = [0, 0.45, 0.9, 1, 1, 0.3, 0, 0, 0, 0, 0, 0, 0, 0][j]; p.hN = j >= 2 && j <= 5 ? 'irons' : j <= 8 && j >= 6 ? 'reach' : 'creep'; p.hF = j >= 2 && j <= 9 ? 'irons' : 'open'; p.keep = j >= 6 && j <= 9;
    p.o = { bowl: [K([[0, 0], [2, -4], [5, -14], [6, -20], [8, -21], [10, -8], [13, 0]]), K([[0, 0], [5, 2], [6, 3], [8, 3], [13, 0]])] };
  } else if (name === 'statue' || name === 'filch') {
    const g = name === 'filch' ? [1, 1, 1, 1, 1, 1, 1, 0.6, 0.2][j] : f.guard;
    p.hip = mix([-2, -20], [-1, -21.5], g); p.lean = lerp(12, 2, g); p.curl = lerp(14, 2, g); p.head = g > 0.7 ? 'bow' : 'level'; p.sheen = name === 'statue' && (j === 2 || j === 3) ? j - 2 : -1;
    if (name === 'filch') { p.aN = K([[0, [7, -25]], [1, [3, -29]], [2, [-2, -32]], [3, [-3, -33]], [4, [9, -30]], [5, [30, -28]], [6, [31, -28]], [7, [18, -25]], [8, [10, -18]]]); p.hN = j < 5 ? 'open' : j === 5 ? 'reach' : j === 6 ? 'grab' : 'fist'; }
  } else if (name === 'vanish') {
    p.aN = [[12, -18], [14, -8], [10, -14], null, null, null, null, [26, -17], [29, -18], TAKE][j]; p.hN = j < 2 ? 'fist' : 'creep';
    p.lean = [20, 30, 22, 26, 12, 12, 12, 20, 16, 12][j]; p.hip = [-2, [-20, -18, -19, -13, -20, -20, -20, -18, -19, -20][j]];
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
  const an = at(foot, 0, -6), kn = ikp(hj, an, TH, SHN, -1).mid, V = far ? VIOF : VIO, B = far ? dim(BOOT, 1) : BOOT, up = foot[1] < -1.5;
  limb(L, st.P(hj), st.P(kn), 3.4, 3.4, 3, dim(V, 1), { over: 1.5 }); limb(L, st.P(kn), st.P(an), 3, 3.2, 2.6, B, { over: 1 });
  st.stamp(L, far ? (up ? FOOT_UP_F : FOOT_F) : up ? FOOT_UP : FOOT, [3, 7], foot); return kn;
}
// one of the six: a short violet sleeve with a gilt cuff, a thin green arm with a knob of an elbow, a bangle, a hand (kind; back: it points the other way)
function arm(st, L, root, tgt, kind, far, o = {}) {
  const S = far ? SKINF : SKIN, V = far ? VIOF : VIO, u = o.u ?? OA, k = ikp(root, tgt, u, u, o.bend ?? 1), el = k.mid, h = k.end, a = st.P(root), e = st.P(el), w = st.P(h);
  limb(L, a, e, 2.4, 2.5, 2, S); const fo = limb(L, e, w, 1.9, 2.4, 1.5, S, { at: 0.3 }); ball(L, e[0], e[1], 2.1, 2.1, S);
  const q = fo.J, n = fo.n; L.poly(q.pts([[n - 3.4, -2.6], [n - 1.2, -2.6], [n - 1.2, 2.6], [n - 3.4, 2.6]]), (x, y) => { const t = q.st(x, y)[1] * (q.n[0] * 0.48 - q.n[1] * 0.62 > 0 ? 1 : -1); return GOLD[(t > 0.6 ? 4 : t > -1 ? 3 : 2) - (far ? 1 : 0)]; });
  const c = mix(a, e, 0.62), n1 = hypot(c[0] - a[0], c[1] - a[1]); if (o.sleeve !== null) limb(L, a, c, 3.2, 3.5, 3.9, o.sleeve || V, { at: 0.6, over: 0.8, fn: (s, kk, v) => (s > n1 - 1 ? { c: GOLD[(kk * (e[1] > a[1] ? -1 : 1) > 0 ? 4 : 3) - (far ? 1 : 0)] } : v) });
  const H = HANDS[kind] || HANDS.open, g = o.stone ? null : far ? H[2] : H[0]; L.blit(g || H[0], R(w[0]) - (o.back ? H[0].w - 1 - H[1][0] : H[1][0]), R(w[1]) - H[1][1], { flip: !!o.back });
  return { el, h };
}
// a purse, drawn shut by its string, a gilt clasp
function purse(L, q, r, Rp = LEA) {
  const x = R(q[0]), y = R(q[1]); L.poly([[x - 2.6, y - r - 2.4], [x + 2.6, y - r - 2.4], [x + 1.2, y - r + 1], [x - 1.2, y - r + 1]], (u) => Rp[u >= x ? 5 : 3]); ball(L, x, y, r, r, Rp.slice(1)); L.rect(x - 1, R(y - r), 3, 1, GOLD[3]); L.rect(x - 1, y - 1, 2, 2, GOLD[4]); L.px(x, y - 1, GOLD[5]);
}
// the halo: a great ring of gilt wire, thick at the crown and thin at the foot, gilt pegs and teal drops along the crown (frame px).
// lvl 0 at rest, 1 catching the light, 2 lit, 3 ablaze
function halo(L, c, lvl, flat, turn = 0) {
  const cx = R(c[0]), cy = R(c[1]), rx = 12.6, ry = flat ? 2.4 : 12.6, pol = (deg, r) => { const t = ((deg - turn) * PI) / 180; return [cx + 0.5 + cos(t) * r, cy + 0.5 - sin(t) * r * (flat ? 0.2 : 1)]; };
  if (lvl >= 2) L.ellipse(cx, cy, lvl === 2 ? 11 : 17, (lvl === 2 ? 11 : 17) * (flat ? 0.2 : 1), HOLY[lvl === 2 ? 1 : 2]);
  if (lvl === 3 && !flat) for (let i = 0; i < 14; i++) { const d = i * (360 / 14) + 6, u = pol(d, 13), v = pol(d, i & 1 ? 23 : 31), n = [-(v[1] - u[1]) * 0.14, (v[0] - u[0]) * 0.14]; L.poly([add(u, n), v, add(u, n, -1)], HOLY[3]); }
  for (let y = R(-ry - 1); y <= ry + 1; y++) for (let x = R(-rx - 1); x <= rx + 1; x++) { const d = hypot(x / rx, y / ry), e = hypot(x / (rx - 0.9), (y - (flat ? 0 : 0.7)) / (ry - (flat ? 1 : 1.5))); if (d > 1 || e <= 1) continue; const l = (x * 0.6 - y) / rx; L.px(cx + x, cy + y, lvl ? HOLY[l > 0 || lvl > 1 ? 4 : 3] : GOLD[l > 0.5 ? 5 : l > -0.35 ? 4 : 3]); }
  if (flat) return;
  for (const d of [-19, 19, -36, 36]) { const u = pol(90 + d, 12), v = pol(90 + d, 17), n = [(v[1] - u[1]) * 0.24, -(v[0] - u[0]) * 0.24]; L.poly([add(u, n), v, add(u, n, -1)], lvl ? HOLY[3] : GOLD[3]); ln(L, u, pol(90 + d, 16), lvl ? HOLY[4] : GOLD[4]); }
  { const u = pol(90, 12), v = pol(90, 19); L.poly([[u[0] - 1.6, u[1]], [v[0] - 0.6, v[1]], [v[0] + 1, v[1]], [u[0] + 1.8, u[1]]], (x) => GOLD[x > u[0] - 0.4 ? 4 : 2]); }
  for (const [d, r, q] of [[0, 21.4, 3.2], [-54, 15.6, 2.4], [54, 15.6, 2.4]]) { const v = pol(90 + d, r), D = q > 3 ? DROP : DROPS; L.blit(D, R(v[0] - D.w / 2), R(v[1] - D.h / 2)); }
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

// ---------------------------------------------------------------- his skirts and what is on his belt, swung through every clip
const SIM = simulate(plan, (name) => (name === 'idle' ? null : { start: 'idle', end: name === 'death' ? null : 'idle' }), {
  robe: { key: (f) => ({ p: poseOf(f).hip, r: [[0, 12]] }), o: { g: 0.3, drag: 0.86, k: () => 0.04 } },
  purse: { key: (f) => ({ p: rig(poseOf(f)).waist, r: [[0, 9]] }), o: { g: 0.3, drag: 0.93, k: () => 0 } },
});

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, { name, j } = f, p = poseOf(f), g = rig(p), { T, hip, neck } = g, sim = SIM(k, f), oy = st.frame.oy, ox = st.frame.ox, W = (q) => [q[0] - ox, q[1] - oy];
  p.sway = clamp(-sim.robe[0][0], -5, 6); p.lag = clamp(-sim.purse[0][0], -5, 5);
  const dead = p.dead ?? -1, van = p.van, gone = van === 4 || van === 5, anch = {};
  const hipN = at(hip, -2.5, 0), hipF = at(hip, 3, 0), o = p.o || {}, off = (n) => o[n] || [0, 0];
  // where the shoulders of the six are: three down each side of him, one under another
  const RN = [T(18.5, -2.5), T(14.5, -3.5), T(11, 1)], RF = [T(18.5, 4), T(14.5, 5), T(11, 4)];
  const sack = at(T(2.4, 5), 0, 1);
  let aN = p.aN, aF = p.aF; if (p.reach) { aN = mix(aN, at(sack, -5, 0), p.reach); aF = mix(aF, at(sack, 5, -1), p.reach); } if (p.keep) aF = at(sack, 5, -1);
  const headAt = at(neck, 1, 1), hc = at(headAt, 1, -7), haloC = p.freeHalo || at(hc, -1 + p.hOff[0], -3 + p.hOff[1]), fan = p.fan || 0;
  let handN = null; const gone0 = gone;
  if (!gone0) {
    // ---- behind him: the far leg, the hand with a purse that is not his, the bowl, the blessing
    st.part((L) => leg(st, L, hipF, p.fF, true));
    if (dead < 4) {
      if (fan < 0.5) st.part((L) => { const h = arm(st, L, RF[2], add(mix(at(hip, -19, -5), at(hip, -6, -4), fan * 2), off('low')), 'hold', true, { back: true, bend: -1, u: 13.5 }).h, d = p.lag; L.line(...P(at(h, -1, 2)), ...P(at(h, -2 - d * 0.3, 4)), LEA[2]); purse(L, P(at(h, -2 - d * 0.5, 8)), 3.6, dim(OCHRE, 1)); }, { sep: SKIN[0] });
      if (!p.freeBowl) st.part((L) => (p.bowlBack ? arm(st, L, RF[1], at(neck, -31, 4), 'bowl', false, { u: 17, back: true, bend: -1 }) : arm(st, L, RF[1], add(mix(at(neck, 21.5, 7), at(neck, 17, 4), fan), off('bowl')), 'bowl', false, { u: 13 })), { sep: SKIN[0] });
      if (!p.back) st.part((L) => arm(st, L, RF[0], aF ? aF : add(at(neck, 19, -1), off('bls')), aF ? p.hF : 'bless', true, { u: aF ? 13.5 : OA }), { sep: SKIN[0] });
    } else {   // down: they lie where they fell, two before him and two at his side
      st.part((L) => { arm(st, L, RF[1], [neck[0] + 17, -3], 'reach', true, { u: 12 }); }, { sep: SKIN[0] });
    }
    // ---- the near leg, the robe
    st.part((L) => leg(st, L, hipN, p.fN, false), { sep: BOOT[0] });
    over(st, (L) => {
      const kq = clamp((p.lean - 44) / 36), back = [-g.up1[0], -g.up1[1]], hem = [[10, -0.5], [7.5, 1.6], [4.5, -1.2], [1.5, 1.4], [-2, -1.6], [-5.5, 1.6], [-8, -0.8], [-11.5, 2.4]].map(([v, z]) => { const b = add(hip, g.fw1, v); return mix([hip[0] + v * 1.06 - p.sway * (0.5 + abs(v) * 0.06), min(-9, hip[1] + 11) - z], add(b, back, 10 + z), kq); });
      const m = new Img(L.w, L.h); m.poly([T(22, -4), T(22.6, 3), T(20, 7), T(14, 8.4), T(8, 8.6), T(3, 8), ...hem, T(3, -8), T(8, -8.8), T(14, -9.8), T(19, -8.6)].map((q) => P(q)), 0xffffffff);
      const b = m.bounds(), hy = b.y + b.h; for (let y = b.y; y < hy; y++) for (let x = b.x; x < b.x + b.w; x++) {
        if (!m.a(x, y)) continue; const q = W([x + 0.5, y + 0.5]), dx = q[0] - g.waist[0], dy = q[1] - g.waist[1], top = dx * g.up2[0] + dy * g.up2[1] >= 0, U = top ? g.up2 : g.up1, V = top ? g.fw2 : g.fw1, u = dx * U[0] + dy * U[1] + 8, w = dx * V[0] + dy * V[1], kw = clamp(w / 10.5, -1, 1);
        let v = light(V[0] * kw * 0.95 + U[0] * clamp((u - 14) / 12, -0.2, 0.7), V[1] * kw * 0.95 + U[1] * clamp((u - 14) / 12, -0.2, 0.7)) - 0.08;
        if (u < 5) { const f0 = sin((w + p.sway * 0.5) * 1.15 + 0.6 - (5 - u) * 0.05); v = v * 0.62 + (f0 > 0.35 ? 0.42 : f0 < -0.5 ? -0.5 : 0) - 0.04; } else if (u < 13 && (abs(w - 1 - (13 - u) * 0.5) < 0.8 || abs(w + 5 + (14 - u) * 0.35) < 0.7)) v -= 0.5;
        L.px(x, y, band(VIO.slice(0, 6), v)); if (!m.a(x, y + 1) || !m.a(x, y + 2)) L.px(x, y, GOLD[(w > 2 ? 4 : w > -5 ? 3 : 2) - (m.a(x, y + 1) ? 0 : 1)]); }
    }, { sep: VIO[0], dx: -1, dy: 3 });
    // ---- the belt and the purses on it
    over(st, (L) => {
      sculpt(L, [T(7.4, -9), T(5.2, 0), T(6, 8.8), T(3, 9), T(2, 0), T(4, -9)].map((q) => P(q)), LEA, { bevel: 1.4, base: 0.62, contrast: 0.4 });
      const bk = P(T(4.4, 4)); L.rect(R(bk[0]) - 2, R(bk[1]) - 2, 5, 5, GOLD[3]); L.rect(R(bk[0]) - 1, R(bk[1]) - 2, 4, 1, GOLD[5]); L.rect(R(bk[0]) - 1, R(bk[1]) - 1, 3, 3, TEAL[2]); L.rect(R(bk[0]), R(bk[1]) - 1, 2, 1, TEAL[4]); L.rect(R(bk[0]) - 2, R(bk[1]) + 2, 4, 1, GOLD[1]);
      purse(L, P(at(T(3.6, -7), -p.lag * 0.6, 4.4)), 3.4, OCHRE); purse(L, P(at(T(2.4, -1), -p.lag * 0.7, 5)), 3.8, OCHRE); purse(L, P(at(T(3.4, 7.6), -p.lag * 0.6, 4.6)), 3.2, OCHRE);
    }, { sep: BOOT[0], dx: -1, dy: 2 });
    // ---- the near arms: one minds his own purse, one waves; then the cowl's cape over their roots
    if (dead < 4 && p.aM) over(st, (L) => { arm(st, L, RN[1], p.aM, p.hM, false, { u: 14.5 }); }, { sep: SKIN[0], dx: -1, dy: 2 }); else if (dead < 4) over(st, (L) => { arm(st, L, RN[1], mix(T(3.6, -5), [neck[0] - 35, neck[1] + 2], fan), fan > 0.4 ? 'reach' : 'hold', false, { back: fan > 0.4, bend: fan > 0.4 ? -1 : 1, u: OA + 4 * fan }); }, { sep: SKIN[0], dx: -1, dy: 2 });
    if (dead < 4) over(st, (L) => { arm(st, L, RN[0], add(mix(at(neck, -20, -3), at(neck, -19, -17), fan), off('up')), 'open', false, { back: true, bend: -1, u: OA + 2.5 * fan }); }, { sep: SKIN[0], dx: -1, dy: 2 });
    if (dead >= 4) over(st, (L) => { arm(st, L, RN[1], [hip[0] - 9, -3], 'open', false, { back: true, bend: -1 }); arm(st, L, RN[0], [neck[0] - 14, -2], 'creep', false, { back: true, bend: -1 }); }, { sep: SKIN[0], dx: 0, dy: 2 });
    over(st, (L) => {
      const m = sculpt(L, [T(23.4, -5), T(24, 3), T(21.6, 7.4), T(18.6, 8.6), T(17.4, 5), T(16.2, 1), T(16, -3), T(17, -7), T(19, -9), T(21.6, -7.6)].map((q) => P(q)), VIO.slice(0, 6), { bevel: 3, base: 0.58, contrast: 0.5, dome: 0.16 });
      trim(L, m, GOLD.slice(1, 6), { w: 1.2, base: 0.6, only: (x, y) => { const q = W([x, y]); return (q[0] - g.waist[0]) * g.up2[0] + (q[1] - g.waist[1]) * g.up2[1] < 11.4; } });
    }, { sep: VIO[0], dx: -1, dy: 2 });
    if (p.spill) st.part((L) => { const b = P(at(T(12, 16), 0, -6)); for (const [dx, dy] of [[-2, -4], [3, -7], [6, -2]]) { const x = R(b[0] + dx * (1 + (p.spill - 1) * 0.5)), y = R(b[1] + dy * (1 + (p.spill - 1) * 0.4)); L.rect(x, y, 2, 2, GOLD[4]); L.px(x + 1, y, GOLD[5]); } });
    if (aN && p.back) st.part((L) => { handN = arm(st, L, RN[2], aN, p.hN, false, { u: UA, bend: -1 }); }, { sep: SKIN[0] });
    over(st, (L) => (p.head === 'fallen' ? st.stamp(L, HEADS.fallen, [3, 14], [neck[0] - 1, 0]) : st.stamp(L, HEADS[p.head] || HEADS.level, HPIV, headAt)), { sep: VIO[0], dx: -1, dy: 2 });
  }
  // ---- the halo behind it all (or off and rolling), on its rod
  if (!gone || van === 5) st.under((L) => halo(L, P(van === 5 ? at(haloC, 0, 2) : haloC), p.halo, false, dead > 0 ? min(dead, 8) * 48 : 0));
  if (p.freeBowl) st.part((L) => { const q = P(p.freeBowl); L.blit(BOWL_DOWN, R(q[0]) - 6, R(q[1]) - 4); if (dead >= 5) for (const [dx, i] of [[9, 0], [13, 1], [-9, 2]]) { const c = P([p.freeBowl[0] + dx, -1]); L.rect(R(c[0]), R(c[1]) - 1, 2, 1, GOLD[(dead + i) & 1 ? 5 : 3]); L.rect(R(c[0]) - 1, R(c[1]), 3, 1, GOLD[2]); } });
  // (on the stone man the cincture's two ends are cut with him: the cloth that hangs there on the living one is off)
  if (name === 'statue' || name === 'filch') st.part((L) => { const q = P(T(7.6, 7.6)), x = R(q[0]), y = R(q[1]); for (const [dx, n] of [[-3, 9], [1, 13]]) { L.rect(x + dx, y, 2, n, ROPE[2]); for (let i = 0; i < n; i += 1) if (i % 4 < 2) L.px(x + dx + 1, y + i, ROPE[4]); else L.px(x + dx + 1, y + i, ROPE[3]); L.rect(x + dx - 1, y + n - 1, 4, 3, ROPE[3]); L.rect(x + dx, y + n - 1, 3, 1, ROPE[4]); L.rect(x + dx - 1, y + n + 1, 3, 1, ROPE[1]); } });
  if (p.stone > 0) petrify(st.frame.img, p.stone, oy, p.sheen ?? -1);
  if (van === 3) { const im = st.frame.img, q = P(haloC); for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.get(x, y), dx = abs(x - q[0]), dy = y - q[1]; if (!(c >>> 24)) continue; if (dy > -7 ? dx > 13.5 : hypot(dx, dy) > 24) { im.d[y * im.w + x] = 0; continue; } const r = rampOf(c), v = r ? r.i / (r.R.length - 1) : 0; im.px(x, y, SMOKE[v > 0.62 ? 2 : v > 0.3 ? 1 : 0]); } }
  // ---- the hand that takes (at the full stretch of the snatch the arm is straight)
  const flung = (name === 'swipe' && (j === 6 || j === 7)) || (name === 'filch' && (j === 5 || j === 6));
  if (aN && !gone && !p.back) over(st, (L) => { handN = arm(st, L, RN[2], aN, p.hN, false, { u: flung ? hypot(aN[0] - RN[2][0], aN[1] - RN[2][1]) / 2 + 0.15 : UA + (name === 'filch' ? 2 : 0), back: aN[0] < RN[2][0] - 6, bend: aN[0] < RN[2][0] - 6 ? -1 : 1, sleeve: p.stone > 0 ? null : undefined }); }, { sep: SKIN[0], dx: -1, dy: 2 });

  // ---- the blows and their looks
  const late = [];
  let tip = at(hc, 8, 0);
  if (name === 'swipe' || name === 'filch') {
    const liveK = name === 'swipe' ? 6 : 5, h = handN ? handN.h : at(hc, 8, 0);
    if (j === liveK) { const y = name === 'swipe' ? -16 : -22, x = R(h[0]) - 2; late.push([[[x - 14, y], [x, y]], [SM[2], SM[3]], 2, 1]); }   // (one short wedge under the forearm, behind the wrist: nothing over the fingers or the robe)
    tip = at(h, 4, 0);
  } else if (name === 'alms') { tip = handN ? at(handN.h, 3, -2) : tip; if (j === 6 && handN) late.push([arc(at(handN.h, -20, -4), 30, 166, 112, 20), [GOLD[4], GOLD[5]], 2, 3]); }
  else if (name === 'bless') tip = aF ? at(aF, 0, -8) : tip;
  else if (name === 'strew') {
    const h = handN ? handN.h : tip;
    if (j > 5) { tip = at(h, 4, 2); }
  } else if (name === 'statue') tip = at(hc, 6, 2);
  st.aim(tip);
  // ---- incense
  if (van >= 1 && van <= 7) st.part((L) => {
    const c = P([0, 0]), S3 = [SMOKE[2], SMOKE[3], SMOKE[4]];
    if (van === 1) cloud(L, P([15, -1]), [[0, -5, 6, 5], [5, -4, 4, 4], [2, -10, 3.4, 3.4]], S3, { seed: 1 });
    else if (van === 2) cloud(L, c, [[2, -7, 12, 7], [-9, -7, 8, 6], [13, -6, 7, 5.4], [6, -14, 8, 6]], S3, { seed: 2 });
    else if (van === 3) cloud(L, c, [[2, -4, 8.5, 5], [-9, -13, 8.6, 6.6], [12.5, -14, 8.6, 7.4], [1, -19, 10, 7.6], [8, -20, 7, 6]], S3, { seed: 3, S: 0.9 });   // it bursts up from his feet and rolls over at the top
    else if (van === 4) cloud(L, c, [[-2, -13, 13, 12], [7, -29, 10.4, 10], [13, -41, 6.4, 6], [-8, -26, 6, 6]], S3, { seed: 4, S: 1, holes: [[-1, -22, 3.4, 2.4], [11, -18, 2.4, 2]] });
    else if (van === 5) for (const w of [[[-9, -14, 2, 3], [-11, -20, 3.4, 4], [-10, -26, 4, 4], [-6, -32, 3.4, 4], [-5, -37, 2, 3.4], [-7, -42, 1.4, 3]], [[5, -22, 2, 2.6], [8, -28, 4, 4], [9, -34, 4.8, 4.6], [6, -41, 4, 4.4], [4, -48, 2.8, 4], [6, -54, 1.6, 3.4]], [[17, -13, 1.8, 2.4], [19, -17, 3, 3.2], [18.4, -22, 3.2, 3.4], [16, -27, 2.4, 3.4], [16.6, -31, 1.5, 2.6]]]) cloud(L, c, w, S3, { seed: 5, rag: 0, S: 2.6 });
    else if (van === 6) cloud(L, c, [[-7, -7, 8, 6.4], [4, -5, 9, 4.6], [-4, -14, 6, 5], [13, -5, 4.4, 4]], S3, { seed: 6 });
    else cloud(L, c, [[-10, -3.4, 6, 3], [-3, -5, 4.4, 3.4], [-12, -8, 3, 3]], S3, { seed: 7 });
  });
  // ---- the body's box, the hoists
  anch.tail = at(headAt, -5, -11).map(R); anch.rope = T(7.6, 7.6).map(R); anch.halo = haloC.map(R);
  if (p.head === 'fallen') anch.tail = [R(neck[0] - 2), -5];
  const F = st.done({ anch, keep: (c) => GLOW.has(c) }); for (const [t, Rp, w, gap] of late) wake(F.F.img, t.map(P), Rp, w, gap);
  return sameFight(6, f, F);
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

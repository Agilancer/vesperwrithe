// The Iron Auctioneer (Black Procession 5, the Chainmarket of Phobos). The market's scales, walking: a huge pot-bellied
// crier in a leather jerkin hooped with straw-gold, round steel caps on his shoulders, bare forearms like hams, a flat
// steel cap, a violet kilt and boots; an ash yoke across his shoulders that bends under a caged lot at each end (a teal
// light in one, a cross red bird in the other), and a double-faced gavel the size of a maul. No armour, no visor: a face.
// Faces right, soles on y = 0. Painted on the redo stage with the forge: every rigid part in its own snapped frame,
// nothing turned or scaled as a bitmap. The cages hang in the sprite and swing by a pendulum run over each clip's
// keys (swings()), and the yoke bends and rocks on a spring under them; the sash is painted with him; the bill of sale, the poise and the lot tags are runtime cloth
// (src/foes/procession_arts/p05.js) hung from the points draw() returns.
import { stage, joint, sculpt, trim, rivets, engrave, chain, haft, smear, arc, drape, lathe, angOf, ikp, add, dir, at, mix, dim, key, grid, lerp, clamp, R, sin, cos, abs, min, max, hypot, floor, PI, INK, PAL, tone, LIGHT } from './_stage.mjs';
import { movement, lungeFoot } from '../timing.mjs';
import { tube, limb, ball, band, light, over } from './_market.mjs';

import { sameFight, simulate, leans, curve } from './_swing.mjs';

const { ENV, HERO, PHOBOS, BOSSES_3, ZOMBIE, FOES_DEAD, FOES_GARRISON: GA } = PAL;
// his skin, the jerkin's leather, its straw-gold hoops, warm iron (the shoulder caps), the steel of his cap, ash wood (the yoke), the kilt, his boots
const SK = FOES_DEAD.skin.slice(1), SKF = FOES_DEAD.skin.slice(0, 5), RUD = FOES_DEAD.skinR, COP = GA.copper.slice(1), STRAW = GA.brass.slice(1), CAPI = GA.burnish.slice(1), STEEL = ZOMBIE.helm, ASH = ZOMBIE.gambeson, VIO = GA.frock, BOOT = ZOMBIE.boot, OCH = PHOBOS.ochre;
const BAR = [ENV.iron[1], ENV.iron[2], ENV.iron[3], ENV.iron[4], ENV.iron[5], HERO.steel[3]], BRASS = BOSSES_3.brass.slice(1), WOOD = ENV.wood, GOLD = ENV.gold, LEA = PHOBOS.leather, MOUTH = FOES_DEAD.marrow, BONE = FOES_DEAD.bone;
const SOUL = FOES_DEAD.soul, VOID = ENV.deep[2], SM = [GA.brass[4], GA.brass[5], GA.brass[6], ENV.gold[5], ENV.gold[5]], DUST = [ENV.stone[2], ENV.stone[3], ENV.stone[4]], RED = PHOBOS.blood;
const GLOW = new Set([SOUL[2], SOUL[3], SOUL[4], SOUL[5], ...SM, FOES_DEAD.porcelain[5]]);

export const plan = {
  classes: { sold: 'heavy', lot: 'sweep' },
  distances: { hammer: 10, sold: 0, lot: 0 },
  stride: 3,
  clips(make) {
    make('ward', 9, [3, 3, 4, 7, 7, 7, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j] }));
    make('reel', 8, [5, 5, 5, 5, 5, 5, 5, 6], (j) => ({ reel: j }));
  },
};

// ---------------------------------------------------------------- hand-pixelled: his head
// 1-6 the steel cap, p-u its brass brim, a-e skin, x-z w his ginger whiskers, m n t the mouth, T teeth, E K the eye
const HP = { 1: STEEL[0], 2: STEEL[1], 3: STEEL[2], 4: STEEL[3], 5: STEEL[4], 6: STEEL[5], p: GOLD[0], q: GOLD[1], r: GOLD[2], s: GOLD[3], t: GOLD[4], u: GOLD[5], a: SK[0], b: SK[1], c: SK[2], d: SK[3], e: SK[4], f: RUD[4], g: RUD[3], x: HERO.hair[1], y: HERO.hair[2], z: HERO.hair[3], w: HERO.hair[4], v: WOOD[5], m: MOUTH[1], n: MOUTH[3], T: BONE[4], E: FOES_DEAD.porcelain[5], K: MOUTH[0] };
const HEADS = {
  // crying the lot: the jaw well down, the moustache over it
  level: grid([
    '......2334444.....',
    '....223344455566..',
    '...22333444555566.',
    '...22333444455556.',
    '.pqqrrrsssstttttu.',
    '.ppqqqrrrrsssssttu',
    '...xyaaabbbaabbb..',
    '...xyabxxxxbbxxx..',
    '..bxybcaxxxxaaxxd.',
    '.cexybccaEKabcKKe.',
    '.ddxyzcdcaadddbdee',
    '.bcxyzbdeeedbdfede',
    '..bxyzbbcdddcbgfe.',
    '...xyzzbazwwzabgf.',
    '...xyzzyzwzzwwwwvv',
    '...xxyzzymmmmmmmwv',
    '....xyzzbmmTTTmmz.',
    '....xxyabmgnnnmb..',
    '.....xyabcmmnmcb..',
    '.....aabbccddccb..',
    '......aabbccddb...',
    '........aabbb.....'], HP),
  // thrown back, bellowing at the roof
  back: grid([
    '......334.........',
    '...2233444........',
    '..22333445555.....',
    '.2233344445556....',
    '.223334444555tu...',
    '.p2333444sssttt...',
    '.ppqrrsssssrbbd...',
    '..pqqrrrbxxxxbxxe.',
    '...xybbcaxxxaaxxee',
    '..bxybcbaEKaabKfee',
    '.cexyzccbaacbbffd.',
    '.ddxyzzcdddzwbgw..',
    '.bcxyzzydzwzzwwwv.',
    '..bxyzzzwzmmmmmmwv',
    '...xyzzyzmmTTTmmmv',
    '...xyzzcmmmgnnnmm.',
    '...xxyzbcmmgnnnmm.',
    '....xyybcdmmnnnm..',
    '....xxybccdmmmmc..',
    '.....aabccdddddd..',
    '.....aaabbccddd...',
    '......aaaabbb.....'], HP) };
HEADS.bow = HEADS.level; const HPIV = [8, 21];

// ---------------------------------------------------------------- the poses
const UA = 16, FA = 14, TH = 18, SHN = 17, HIP_UP = 1, SU = 27 / 31, BEAM = 46, HAFT = 24, CL = 22, S = 3, DRAG = 0.945, GRAV = 0.3, SWMAX = 68;
const REST = [-17, -36], GA0 = -30, STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 5, 8, 4];
function poseOf(f) {
  const { name, j, a } = f, K = (tr) => key(tr, j);
  const p = { hip: [-1, -34], lean: 8, curl: 6, nod: 4, br: 0, fN: [-5, 0], fF: [14, 0], hN: REST, ga: GA0, grip: 30, two: null, hF: null, bp: 0, bs: 0, cF: null, cB: null, head: 'level', handF: 'fist' };
  if (name === 'idle') { const s1 = sin(a), s2 = sin(a - 0.9); p.br = R(s1 * 0.9); p.bp = 7 + 1.8 * sin(a + 0.7); p.hN = [REST[0], REST[1] - R(s2 * 0.9)]; p.ga = GA0 + 2.5 * s2; p.nod = 4 + 2.5 * s2; p.hip = [-1, -34]; p.lean = 8; p.curl = 6; p.fN = [-5, 0]; p.fF = [14, 0]; }
  else if (name === 'march') {
    p.fN = [-3 + R(STEP[j] * S), -LIFT[j]]; p.fF = [3 + R(STEP[(j + 4) % 8] * S), -LIFT[(j + 4) % 8]];
    p.hip = [0, -37 - R(f.bob * 1.6)]; p.lean = 8 + 2.5 * sin(a * 2 + 0.6); p.curl = 3 + 2 * cos(a); p.hN = [-14 - R(4 * cos(a)), -38 + R(abs(sin(a)) * 1.5)]; p.ga = GA0 - 9 * cos(a); p.bp = 5 * sin(a + 0.5); p.bs = 2 * cos(a); p.nod = 3 * sin(a * 2 - 0.8); p.sway = -3 * cos(a);
  } else if (name === 'hurt') { const h = f.hurt; p.hip = [-R(3 * h), -37 + R(2 * h)]; p.lean = 3 - 17 * h; p.curl = 3 - 6 * h; p.nod = -16 * h; p.bp = -15 * h; p.hN = [-17 + 14 * h, -36 - 8 * h]; p.ga = GA0 + 74 * h; p.fN = [-5 - R(3 * h), 0]; p.head = h > 0.5 ? 'back' : 'level'; p.sway = 3 * h; }
  else if (name === 'dodge') { const e = f.dodge; p.hip = [R(2 * e), -37 + R(5 * e)]; p.lean = 3 + 13 * e; p.curl = 3 + 5 * e; p.bp = 9 * e; p.nod = 8 * e; p.fN = [-5 - R(3 * e), -[0, 0, 3, 2, 0, 0, 0, 0][j]]; p.fF = [14 + R(2 * e), -[0, 2, 4, 1, 0, 0, 0, 0][j]]; p.hN = [-17 - 3 * e, -36]; p.ga = GA0 - 34 * e; p.sway = 4 * e; }
  else if (name === 'death') {
    p.hip = K([[0, [-2, -37]], [1, [-4, -36]], [2, [-3, -31]], [3, [-2, -25]], [4, [0, -21]], [5, [2, -19]], [6, [4, -15]], [7, [6, -11]], [9, [6, -11]]]);
    p.lean = K([[0, -10], [1, -15], [2, -5], [3, 6], [4, 15], [5, 34], [6, 62], [7, 82], [9, 82]]); p.curl = K([[0, -3], [3, 4], [4, 10], [5, 14], [9, 6]]); p.nod = K([[0, -16], [1, -20], [3, 8], [4, 22], [5, 26], [9, 10]]);
    p.bp = K([[0, -12], [1, -22], [2, -8], [3, 12], [4, 20], [5, 8], [9, 0]]); p.hN = K([[0, [-16, -38]], [1, [-20, -36]], [3, [6, -20]], [4, [12, -12]], [5, [22, -8]], [9, [30, -5]]]); p.ga = K([[0, GA0 + 6], [1, GA0 - 16], [9, 24]]);
    p.head = j < 2 ? 'back' : 'bow'; p.fN = [K([[0, -8], [3, -10], [5, -14], [6, -20], [7, -25], [9, -25]]), 0]; p.fF = [K([[0, 13], [3, 12], [5, 4], [6, -6], [7, -17], [9, -17]]), 0]; p.hOff = K([[0, [0, 0]], [5, [0, 0]], [6, [6, 6]], [7, [9, 13]], [9, [9, 13]]]); p.dead = j;
    if (j >= 2) p.freeG = K([[2, [-34, -33, -18]], [3, [-44, -32, 6]], [9, [-46, -32, 6]]]);
    if (j >= 4) { p.freeF = K([[4, [50, -14, 70]], [5, [57, -11, 90]], [9, [57, -11, 90]]]); p.freeB = K([[4, [-60, -16, -64]], [5, [-64, -11, -90]], [9, [-64, -11, -90]]]); }
  } else if (name === 'scales') {
    p.bs = K([[0, 0], [2, -3], [3, -8], [4, -9], [5, -5], [6, 1], [7, 2], [8, 1], [10, 0], [13, 0]]); p.bp = K([[0, 0], [3, -15], [4, -15], [5, -4], [6, 7], [7, 9], [8, 6], [13, 0]]);
    p.curl = K([[0, 3], [3, -3], [4, -4], [6, 4], [13, 3]]); p.lean = K([[0, 3], [3, -13], [4, -15], [5, 2], [6, 9], [7, 12], [8, 11], [10, 6], [13, 3]]); p.hip = [K([[0, 0], [3, -8], [4, -9], [5, -4], [6, 0], [7, 1], [8, 1], [10, 1], [13, 0]]), -37 + K([[0, 0], [3, 6], [4, 7], [5, 3], [6, 3], [7, 4], [9, 2], [13, 0]])];
    if (j >= 2 && j <= 8) p.cF = K([[2, 24], [3, 52], [4, 58], [5, 12], [6, 42], [7, 80], [8, 52]]);
    p.fN = [-5, 0]; p.grip = K([[0, 24], [5, 26], [6, 32], [8, 32], [13, 24]]);
    p.hN = K([[0, REST], [4, [-20, -38]], [6, [-16, -40]], [8, [-16, -40]], [13, REST]]); p.ga = K([[0, GA0], [4, -44], [7, -26], [9, -20], [13, GA0]]); p.nod = K([[0, 0], [4, -6], [7, 8], [13, 0]]);
    p.fF = [14, 0];
  } else if (name === 'hammer') {
    p.lean = K([[0, 8], [2, -3], [3, -7], [4, -8], [5, 4], [6, 22], [7, 38], [8, 39], [10, 24], [12, 11], [13, 8]]); p.curl = K([[0, 6], [4, 0], [7, 10], [8, 11], [13, 6]]);
    p.hip = [K([[0, -1], [4, -4], [5, 0], [6, 5], [7, 10], [8, 10], [10, 4], [13, -1]]), -37 + K([[0, 3], [4, 1], [6, 4], [7, 12], [8, 13], [10, 8], [13, 3]])];
    p.hN = K([[0, REST], [1, [-24, -46]], [2, [-27, -64]], [3, [-22, -79]], [4, [-23, -81]], [5, [-2, -90]], [6, [30, -46]], [7, [33, -20]], [8, [33, -19]], [10, [22, -32]], [11, [6, -34]], [13, REST]]);
    p.ga = K([[0, GA0], [1, -78], [2, -128], [3, -154], [4, -148], [5, -190], [6, -263], [7, -286], [8, -285], [10, -308], [11, -334], [13, GA0 - 360]]);
    p.bp = K([[0, 0], [3, -8], [4, -10], [5, 0], [6, 0], [7, -10], [8, -12], [11, 2], [13, 0]]); p.bs = K([[0, 0], [6, -4], [7, -10], [8, -10], [11, 0], [13, 0]]); p.nod = K([[0, 0], [4, -10], [7, 6], [8, 8], [13, 4]]); p.head = j >= 7 && j <= 9 ? 'bow' : j === 3 || j === 4 ? 'back' : 'level';
    const lf = lungeFoot(f, 1), ln = lungeFoot(f, -1); p.fF = [14 + lf[0], -lf[1]]; p.fN = [-5 + ln[0], -ln[1]];
    if (j === 7) { p.cF = 84; p.toss = [-5, -40, -10]; } if (j === 8) { p.cF = 62; p.toss = [-5, -37, 7]; }
  } else if (name === 'bid') {
    const rest = [22, -64];
    p.nod = K([[0, 0], [2, -10], [3, -22], [4, -24], [5, -18], [6, -8], [8, -4], [10, 0]]); p.lean = K([[0, 3], [3, -10], [4, -11], [5, -8], [6, 2], [8, 6], [10, 4], [13, 3]]); p.hip = [K([[0, 0], [3, -3], [4, -3], [6, 1], [13, 0]]), -37]; p.head = j >= 3 && j <= 5 ? 'back' : 'level';
    if (j > 0 && j < 13) { p.hF = K([[0, rest], [1, [18, -70]], [2, [20, -84]], [3, [14, -93]], [4, [15, -94]], [5, [22, -86]], [6, [29, -72]], [7, [33, -58]], [8, [33, -56]], [10, [27, -60]], [12, [24, -63]], [13, rest]]); p.handF = j >= 2 && j <= 8 ? 'point' : 'fist'; }
    p.hN = K([[0, REST], [3, [-18, -38]], [8, [-18, -38]], [13, REST]]); p.ga = K([[0, GA0], [3, -42], [8, -38], [13, GA0]]); p.bp = K([[0, 0], [3, -15], [4, -17], [5, -12], [6, 7], [8, 3], [13, 0]]); p.br = j >= 3 && j <= 4 ? 1 : 0; p.call = j >= 6 && j <= 8 ? j - 5 : 0;
  } else if (name === 'sold') {
    p.two = j < 6 || j > 9 ? null : 8; p.hN = K([[0, REST], [1, [-24, -46]], [2, [-28, -58]], [3, [-26, -66]], [4, [-27, -66]], [5, [-5, -87]], [6, [24, -15]], [7, [24, -15]], [8, [24, -16]], [10, [20, -30]], [13, REST]]);
    p.ga = K([[0, GA0], [1, -76], [2, -98], [3, -108], [4, -106], [5, -184], [6, -280], [7, -280], [8, -282], [10, -304], [11, -330], [13, GA0 - 360]]);
    p.lean = K([[0, 3], [3, -6], [4, -8], [5, 8], [6, 34], [7, 34], [8, 32], [10, 18], [13, 3]]); p.curl = K([[0, 3], [4, -2], [6, 14], [8, 14], [13, 3]]);
    p.hip = [K([[0, 0], [6, 3], [8, 3], [13, 0]]), -37 + K([[0, 3], [2, 7], [3, 12], [4, 13], [5, 3], [6, 20], [7, 20], [8, 19], [10, 9], [13, 3]])]; p.fN = [-5 - [0, 3, 7, 8, 8, 8, 8, 8, 8, 8, 8, 5, 1, 0][j], -[0, 4, 3, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0][j]]; p.fF = [14, 0];
    p.bp = K([[0, 0], [3, -10], [4, -12], [5, 4], [6, 18], [7, 12], [8, 8], [13, 0]]); p.nod = K([[0, 0], [4, -12], [6, 22], [8, 20], [13, 0]]); p.head = j === 3 || j === 4 ? 'back' : j >= 6 && j <= 9 ? 'bow' : 'level';
    if (j === 6) { p.cF = 84; p.toss = [-4, -37, -11]; } if (j === 7) { p.cF = 64; p.toss = [-3, -35, 6]; } if (j === 8) { p.cF = -12; p.toss = [-9, null, -3]; } if (j === 9) p.cF = -20;
  } else if (name === 'lot') {
    p.lean = K([[0, 3], [3, -8], [4, -10], [5, 6], [6, 16], [7, 18], [9, 12], [13, 8]]); p.bs = K([[0, 0], [3, -8], [4, -10], [5, 8], [6, 14], [13, 10]]); p.bp = K([[0, 0], [2, -14], [3, -21], [4, -22], [5, 2], [6, 16], [7, 14], [13, 12]]);
    p.hip = [K([[0, 0], [4, -4], [5, 0], [6, 5], [13, 3]]), -37 + K([[0, 0], [4, 2], [6, 3], [13, 2]])]; p.grip = K([[0, 24], [3, 30], [13, 38]]); p.nod = K([[0, 0], [4, -12], [6, 6], [13, 2]]);
    p.hN = K([[0, REST], [4, [-20, -38]], [6, [-16, -38]], [13, [-17, -37]]]); p.ga = K([[0, GA0], [4, -46], [6, -20], [13, GA0]]);
    if (j === 5) p.cF = 66; if (j >= 6) p.noF = true;
  } else if (name === 'ward') {
    const g = f.guard; p.hip = [-R(2 * g), -37 + R(4 * g)]; p.lean = 3 + 7 * g; p.curl = 3 + 5 * g; p.nod = 8 * g; p.head = g > 0.7 ? 'bow' : 'level'; p.bs = -12 * g; p.bp = 12 * g;
    if (g > 0.2) { p.cF = -48 * g; p.hold = true; } p.hN = mix(REST, [12, -40], g); p.ga = lerp(GA0, 116, g); p.cz = g > 0.5; p.fN = [-5, 0];
  } else if (name === 'reel') {
    p.lean = [14, 8, 14, 8, 13, 8, 6, 4][j]; p.bs = [10, 9, 8, 6, 5, 3, 1, 0][j]; p.bp = [12, 10, 12, 10, 10, 8, 4, 1][j]; p.hip = [[3, 2, 3, 2, 2, 1, 0, 0][j], -37 + [2, 1, 2, 1, 2, 1, 0, 0][j]];
    p.hF = j < 6 ? (j & 1 ? [15, -52] : [27, -63]) : null; p.hN = [-17, -37]; p.ga = GA0; if (j < 6) p.noF = true; else p.cF = [58, 22][j - 6];
  }
  return p;
}
// the skeleton of a pose: every joint, the beam's bearing and its two hooks
function rig(p) {
  // (the poses are keyed with his hip at 37 and a trunk of 31: he stands longer in the leg than that, HIP_UP and SU re-seat them)
  const hip = at(p.hip, 0, -HIP_UP), up = dir(180 - p.lean), up2 = dir(180 - p.lean - p.curl), fw = [-up[1], up[0]], fw2 = [-up2[1], up2[0]], W9 = 9 * SU;
  const waist = add(hip, up, W9), neck = add(waist, up2, 22 * SU + (p.br || 0)), T = (u, v) => ((u *= SU) <= W9 ? add(add(hip, up, u), fw, v) : add(add(waist, up2, u - W9 + (u > 18 ? p.br || 0 : 0)), fw2, v));
  const shN = add(add(neck, up2, -4), fw2, -8), shF = add(add(neck, up2, -4), fw2, 9), headA = 180 - p.lean - p.curl - p.nod;
  const bu = dir(90 - p.bp), piv = add(add(add(neck, up2, -1), fw2, -4), bu, p.bs), tipF = add(piv, bu, BEAM), tipB = add(piv, bu, -BEAM), hookF = at(tipF, 0, 3), hookB = at(tipB, 0, 3);
  const aN = ikp(shN, p.hN, UA, FA, 1), hN = aN.end, gU = dir(p.ga), head = add(hN, gU, HAFT), butt = add(hN, gU, -10);
  return { hip, up, up2, fw, fw2, waist, neck, T, shN, shF, headA, piv, bu, tipF, tipB, hookF, hookB, aN, hN, gU, head, butt };
}
// how the two cages hang on every key of every clip: a pendulum under each hook, carried through the clip's keys at
// their own lengths (so a cage lags a start, swings through a stop and goes on swinging after a blow); a key that
// poses its cage (cF / cB) takes it there. Each key's pose is reached at the middle of its time; the root's travel so
// far rides with the hook (a walk goes at one speed: no pull)
function springs(frames, Ps, loop, from) {
  const n = frames.length, tc = [], o = []; let T = 0; for (const f of frames) { tc.push(T + f.d / 2); T += f.d; } const pv = Ps.map((p) => rig(p).piv[1]), laps = loop ? 5 : 1;
  const at = (A, t) => { const w = loop ? ((t % T) + T) % T : t; let i = n - 1; while (i >= 0 && tc[i] > w) i--; const a = i < 0 ? (loop ? n - 1 : 0) : i, b = i + 1 >= n ? (loop ? 0 : n - 1) : i + 1, ta = i < 0 ? (loop ? tc[n - 1] - T : 0) : tc[a], tb = i + 1 >= n ? (loop ? tc[0] + T : tc[n - 1] + 1) : tc[b]; return lerp(A[a], A[b], clamp((w - ta) / (tb - ta || 1))); }, bps = Ps.map((p) => p.bp);
  let x = loop ? bps[0] : from.bp, v = 0, d = loop ? 0 : from.bend - 4.5, w = 0, nx = 0;
  for (let t = 0; t <= T * laps; t++) { const j = nx % n; if (nx < n * laps && t >= tc[j] + T * floor(nx / n)) { o[j] = { bp: x, bend: clamp(4.5 + d, 1.5, 8.5) }; nx++; }
    v += (at(bps, t) - x) * 0.2 - v * 0.34; x += v; const ay = at(pv, t + 1) - 2 * at(pv, t) + at(pv, t - 1); w += -ay * 0.9 - d * 0.14 - w * 0.2; d += w; }
  if (!loop && frames[0].name !== 'death') for (let i = 1; i <= 3; i++) { const e = o[n - i], u = [0.85, 0.55, 0.25][i - 1]; e.bp = lerp(e.bp, from.bp, u); e.bend = lerp(e.bend, from.bend, u); }
  return o;
}
const SW = new Map();
function swings(k) {
  if (SW.has(k.id)) return SW.get(k.id);
  const out = {}, clips = movement(k, plan);
  for (const [name, { frames, loop }] of Object.entries(clips)) {
    const Ps = frames.map(poseOf), n = frames.length, home = loop || name === 'death' ? null : out.idle[0], sp = springs(frames, Ps, loop, out.idle?.[0]); Ps.forEach((p, j) => { p.bp = sp[j].bp; }); const Gs = Ps.map(rig), res = (out[name] = sp), tc = [], rx = []; let T = 0, x = 0;
    for (let j = 0; j < n; j++) { tc.push(T + frames[j].d / 2); T += frames[j].d; if (!frames[j].walk) x += frames[j].adv || 0; rx.push(x); }
    for (const side of ['F', 'B']) {
      const hook = (j) => at(Gs[j]['hook' + side], rx[j], 0), want = (j) => Ps[j]['c' + side];
      let b = add(hook(0), dir(want(0) ?? (loop ? 0 : out.idle[0]['c' + side])), CL), pb = b.slice();
      for (let lap = 0; lap < (loop ? 6 : 1); lap++) for (let j = 0; j < n; j++) {
        res[j]['c' + side] = angOf(hook(j), b);
        const last = j === n - 1; if (last && !loop) break;
        const j1 = last ? 0 : j + 1, len = R(last ? T - tc[j] + tc[0] : tc[j1] - tc[j]);
        for (let t = 1; t <= len; t++) {
          const u = t / len, piv = mix(hook(j), hook(j1), u);
          if (want(j) != null && want(j1) != null) { pb = b; b = add(piv, dir(lerp(want(j), want(j1), u)), CL); continue; }
          if (want(j1) != null) { const ang = angOf(piv, b); pb = b; b = add(piv, dir(ang + (want(j1) - ang) / (len - t + 1)), CL); continue; }
          const vx = (b[0] - pb[0]) * DRAG, vy = (b[1] - pb[1]) * DRAG; pb = b; b = [b[0] + vx, b[1] + vy + GRAV];
          const an = angOf(piv, b); b = add(piv, dir(max(-SWMAX, min(SWMAX, an))), CL); if (abs(an) > SWMAX) pb = b.slice();
        }
      }
      for (let j = 0; j < n; j++) if (want(j) != null) res[j]['c' + side] = want(j); else if (home && j > n - 4) res[j]['c' + side] = lerp(res[j]['c' + side], home['c' + side], [0.3, 0.6, 0.88][j - n + 3]);
    }
  }
  SW.set(k.id, out); return out;
}

// ---------------------------------------------------------------- the parts
const ln = (L, a, b, c) => L.line(a[0], a[1], b[0], b[1], c);
const litT = (J) => (J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1), litS = (J) => (J.u[0] * LIGHT[0] + J.u[1] * LIGHT[1] > 0 ? 1 : -1);
// the bird in the back cage: small, scarlet, and cross about it
const BIRD = grid(['...rRRo...', '..rRRRRo..', '..RRKERyy.', '..rRRRRyq.', '.rrRRRoo..', 'rrrRRRRRo.', 'grrrRRRRo.', 'gg.rrRRo..', 'g...y.y...'], { r: RED[2], R: RED[4], o: RED[5], E: BONE[4], K: MOUTH[0], y: GOLD[4], q: GOLD[2], g: RED[1] });
// a caged lot hung at `hook` (world), its chain along rig angle `ang`: links, a crown ring, a brass bell of a roof, seven iron bars down a drum that
// widens to a brass tray, a hoop round their middle, the dark behind them and what is in it. Returns where its tag hangs (world)
function cage(st, L, hook, ang, o = {}) {
  const J = joint(st.P(hook), ang, 4), c0 = o.chain ?? 10, a = c0 + 1, s1 = a + 7, s2 = s1 + 14, side = litT(J), hw = (s) => 8 + 1.8 * clamp((s - s1) / 14), roof = (s) => (s < a + 1 ? 1.6 : s < a + 3 ? 1.6 + (s - a - 1) * 1.2 : s < s1 - 1.6 ? 4 + ((s - a - 3) / (s1 - 1.6 - a - 3)) * 4.6 : 9.6);
  if (c0 > 0) for (let i = 0; i * 4 < c0; i++) { const q = J.at(i * 4 + 1.5, 0), x = R(q[0]), y = R(q[1]); if (i & 1) { L.rect(x - 1, y - 2, 2, 5, BAR[2]); L.rect(x, y - 2, 1, 3, BAR[5]); } else { L.rect(x - 2, y - 1, 4, 4, BAR[2]); L.rect(x - 1, y - 1, 3, 1, BAR[4]); L.rect(x - 1, y + 1, 2, 1, BAR[0]); L.rect(x + 1, y, 1, 2, BAR[3]); } }
  L.poly(J.pts(lathe([[s1 - 1, 7.6], [s2 + 1, 9.6]])), VOID);
  const c = J.at(s1 + 8.5, 0), cx = R(c[0]), cy = R(c[1]);
  if (!o.empty && !o.who) {   // the light: a hard-edged flame of it, two dark eyes looking out
    L.poly(J.pts(lathe([[s1 - 0.5, 7], [s2 + 0.5, 9]])), SOUL[1]); L.ellipse(cx, cy + 1, 6.6, 5.6, SOUL[2]); L.poly([[cx - 5, cy + 2], [cx - 3, cy - 2], [cx - 1, cy - 4], [cx + 2, cy - 9], [cx + 3, cy - 3], [cx + 5, cy + 2], [cx + 3, cy + 5], [cx - 3, cy + 5]], SOUL[3]); L.ellipse(cx + 0.5, cy + 1, 3.6, 3.6, SOUL[4]); L.ellipse(cx + 1, cy, 2, 2, SOUL[5]);
  } else if (!o.empty) L.blit(BIRD, cx - 5, R(J.at(s2, 0)[1]) - 9);
  for (const [t, i] of [[-0.98, 2], [-0.5, 3], [0, 3], [0.5, 4], [0.98, 5]]) ln(L, J.at(s1 - 1, t * 8 * side), J.at(s2, t * 9.8 * side), BAR[i]);
  if (!o.empty && !o.who) for (const t of [-2, 2]) L.rect(cx + t, cy, 2, 2, VOID);
  L.poly(J.pts([[s1 + 5.4, -hw(s1 + 6)], [s1 + 6.6, -hw(s1 + 6)], [s1 + 6.6, hw(s1 + 6)], [s1 + 5.4, hw(s1 + 6)]]), (x, y) => BAR[J.st(x, y)[1] * side > 2 ? 4 : 2]);
  if (o.open) { const d1 = J.at(s1 + 7, -17); ln(L, J.at(s1, -10), d1, BAR[3]); ln(L, d1, J.at(s2 - 2, -10), BAR[2]); ln(L, J.at(s1 + 3, -13), J.at(s2 - 4, -13), BAR[2]); }
  const prof = []; for (let s = a - 1; s <= s1 + 0.01; s += 0.5) prof.push([s, roof(s)]);
  sculpt(L, J.pts(lathe(prof)), BRASS, { bevel: 3, base: 0.46, contrast: 0.5, spec: true, fn: (x, y, v) => { const [s, t] = J.st(x, y); return s > s1 - 1.8 ? v + 0.14 : v + (t * side) * 0.035 - (abs(t) > 1.6 && abs(t) < 2.6 ? 0.16 : 0); } });
  sculpt(L, J.pts([[s2, -11], [s2 + 2.6, -11.2], [s2 + 4.4, -8.6], [s2 + 4.4, 8.6], [s2 + 2.6, 11.2], [s2, 11]]), BRASS, { bevel: 1.6, base: 0.44, contrast: 0.5, spec: true, fn: (x, y, v) => { const [s, t] = J.st(x, y); return s > s2 + 2.8 ? { c: BAR[t * side > 3 ? 2 : 1] } : v + t * side * 0.022; } });
  const bo = J.at(s2 + 1.2, 0); L.rect(R(bo[0]) - 1, R(bo[1]) - 1, 3, 3, GOLD[4]); L.rect(R(bo[0]) - 1, R(bo[1]) + 1, 2, 1, GOLD[2]); L.px(R(bo[0]) + 1, R(bo[1]) - 1, GOLD[5]);
  const tg = J.at(s2 + 4, 0); return [tg[0] - st.frame.ox, tg[1] - st.frame.oy];
}
// a hand closed round a pole that runs along J (s0: where along it): the back of the hand, four fingers wrapped over, the thumb across them; `flip`: which side the knuckles are on
function fist(L, J, s0, Rp, flip = 1) {
  const lit = litS(J), up = (J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1]) * flip > 0;
  L.poly(J.pts([[-5, -2.6], [-3.6, -4.8], [3.4, -5], [5, -3], [5.2, 3], [4.2, 4.8], [-4, 4.8], [-5.2, 3.2]].map(([s, t]) => [s0 + s, t * flip])), (x, y) => {
    const [s, t0] = J.st(x, y), t = t0 * flip, u = (s - s0 + 5.2) / 2.6, i = floor(u), q = u - i; if (t < -1) return Rp[t < -3.6 ? (up ? 1 : 4) : (up ? 2 : 3) + (s * lit > 2.4 ? 1 : 0)];
    if (q < 0.34 && i > 0) return Rp[1]; return Rp[(t > 2.6 ? (up ? 4 : 2) : 3) - (i === (lit > 0 ? 0 : 3) ? 1 : 0)]; });
  L.poly(J.pts([[-3, -3.2], [0, -4.2], [3, -1.4], [2, 0.6], [-1, -0.8], [-3.4, -0.6]].map(([s, t]) => [s0 + s * lit, t * flip])), Rp[4]);
}
// the gavel: a dark haft bound in ochre cord, a barrel of a head with flared faces, iron-hooped, its grain running from face to face, a gilt boss
function gavel(st, L, hN, ga) {
  const J = joint(st.P(hN), ga, 3), cs = HAFT, side = litT(J), hb = (t) => { const q = abs(t); return q > 8.6 ? 7.9 - (q - 8.6) * 0.25 : q > 7 ? 7 : 5.9 + (q / 7) * 0.5; }, poly = [];
  L.poly(J.pts([[-11, -1.9], [cs - 4, -1.9], [cs - 4, 1.9], [-11, 1.9]]), (x, y) => { const [s, t] = J.st(x, y), l = t * side; if (s < -8.6) return BRASS[l > 0.4 ? 4 : l < -0.8 ? 1 : 3]; if (s > 7 && (((s + t * 0.9) % 4) + 4) % 4 < 1.9) return OCH[l > 0 ? 5 : 3]; return WOOD[l > 0.5 ? 4 : l < -0.7 ? 1 : 3]; });
  for (let i = 0; i <= 24; i++) poly.push([cs - hb(lerp(-12.5, 12.5, i / 24)), lerp(-12.5, 12.5, i / 24)]); for (let i = 24; i >= 0; i--) poly.push([cs + hb(lerp(-12.5, 12.5, i / 24)), lerp(-12.5, 12.5, i / 24)]);
  const m = sculpt(L, J.pts(poly), OCH, { bevel: 4, base: 0.5, contrast: 0.52, fn: (x, y, v) => {
    const [s, t] = J.st(x, y), q = abs(t), u = s - cs; if (q > 7 && q < 8.7) return { c: tone(BAR, v + 0.06) };
    if (q >= 8.7) return { c: tone(STRAW, v + (q > 11.4 ? 0.14 : 0.02)) };
    const g = floor(u * 0.62 + 20), run = floor((t + g * 5) / 6); return v - ((g & 1) && (run + g) % 3 ? 0.17 : 0); } });
  const bo = J.at(cs, 0); sculpt(L, (M) => M.ellipse(bo[0], bo[1], 3, 3, 0xffffffff), GOLD, { bevel: 2, base: 0.56, contrast: 0.6, spec: true });
  return m;
}
// a leg: the breeches to the knee, a tall boot with its top turned down, a strap and buckle at the ankle
function leg(st, L, hipJ, foot, far) {
  const an = at(foot, 0, -5), kn = ikp(hipJ, an, TH, SHN, -1).mid, V = far ? dim(VIO, 1) : VIO, B = far ? dim(BOOT, 1) : BOOT, C = far ? dim(CAPI, 1).slice(0, 5) : CAPI.slice(0, 5), F = st.P(foot), fx = R(F[0]), fy = R(F[1]);
  limb(L, st.P(hipJ), st.P(kn), 8, 8, 7.2, V, { over: 2.5 });
  const a = mix(kn, an, 0.16); limb(L, st.P(a), st.P(an), 6.2, 6.6, 5, B, { at: 0.3, over: 1.5, fn: (s, k, v) => (abs(s - 7 - k * 3) < 0.9 && k < 0.5 ? v - 0.4 : v) });
  // the foot: a heel, a high instep, a blunt toe, on a thick sole
  L.poly([[fx - 6, fy], [fx - 6.5, fy - 5], [fx - 5, fy - 8], [fx + 4.5, fy - 8], [fx + 9, fy - 6.4], [fx + 13, fy - 4.6], [fx + 14.6, fy - 2.4], [fx + 14.6, fy]], (x, y) => { const u = x - fx, h = fy - y; if (h <= 2) return B[0]; const top = u < 4.5 ? 8 : u < 9 ? 8 - (u - 4.5) * 0.36 : 6.4 - (u - 9) * 0.5; return B[u < -4 ? 1 : h > top - 1.6 && u > 3 ? 4 : h > 4 || u > 11 ? 3 : 2]; });
  L.poly([[fx - 6.5, fy - 8.5], [fx + 5.5, fy - 9], [fx + 6.5, fy - 6.4], [fx - 6.5, fy - 5.8]], (x) => OCH[x < fx - 3 ? 1 : x < fx + 2 ? 2 : 3]); L.rect(fx, fy - 9, 4, 4, GOLD[far ? 2 : 3]); L.rect(fx + 1, fy - 8, 2, 2, B[0]); if (!far) L.rect(fx, fy - 9, 4, 1, GOLD[4]);
  const J = joint(st.P(a), angOf(kn, an), 3); tube(L, J, [[-3.4, 7.2], [-2.4, 7.8], [1.6, 7.6], [2.8, 7]], C, { cap: 0.1, fn: (s, k, v) => (s > 1.8 ? v - 0.5 : v) });
  return kn;
}
// an arm: a short violet sleeve, then bare: the upper arm, a forearm like a ham, a leather cuff with a gilt stud at the wrist
function arm(st, L, sh, el, hand, far) {
  const S = far ? SKF : SK, V = far ? dim(VIO, 1) : VIO, a = st.P(sh), e = st.P(el), h = st.P(hand), nu = hypot(e[0] - a[0], e[1] - a[1]) * 0.62;
  limb(L, a, e, 6.4, 6.6, 5.2, S, { over: 2, fn: (s, k, v) => (abs(k * litT(joint(a, angOf(a, e), 3)) - 0.1) < 0.1 && s > nu ? v - 0.36 : v) });
  limb(L, a, mix(a, e, 0.62), 7.4, 7.4, 7.8, V, { at: 0.6, over: 0.6, fn: (s, k, v) => (s > nu - 1.2 ? v + 0.4 : abs(k * 2 + s * 0.24 - 1.4) < 0.3 ? v - 0.4 : v) });
  const Lf = hypot(h[0] - e[0], h[1] - e[1]), J0 = joint(e, angOf(e, h), 3), ls = litT(J0), fo = limb(L, e, h, 5.2, 7, 4.2, S, { at: 0.36, over: 1.6, fn: (s, k, v) => { const t = k * ls, q = s / Lf; if (q > 0.08 && q < 0.6 && abs(t - 0.02 - q * 0.5) < 0.11) return v - 0.42; if (q > 0.12 && q < 0.56 && t < -0.32 && t > -0.5 - q * 0.2) return v - 0.3; return q < 0.1 && t < 0.3 ? v - 0.2 : v + (t > 0.2 && q < 0.5 ? 0.12 : 0); } }), J = fo.J, n = fo.n, side = litT(J);
  tube(L, J, [[n * 0.6, 5.9], [n * 0.66, 6.1], [n * 0.88, 5.2], [n * 0.92, 5]], far ? dim(OCH, 1).slice(0, 5) : OCH.slice(0, 5), { cap: 0, fn: (s, k, v) => (s < n * 0.6 + 1.1 || s > n * 0.92 - 1.1 ? v + 0.42 : v - 0.12) });
  const q = J.at(n * 0.76, side * 1.4); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, GOLD[far ? 3 : 4]);
}
// the yoke: one long ash pole that bends under what hangs from it, its ends shod in brass with a ring for the hook
function yoke(st, L, piv, bp, bend = 4.5) {
  const J = joint(st.P(piv), 90 - bp, 2), D = bend, mid = (s) => -D * (1 - (s / BEAM) ** 2), hw = (s) => lerp(3.9, 2.4, (abs(s) / BEAM) ** 1.4), poly = [];
  for (let i = 0; i <= 30; i++) { const s = lerp(-BEAM + 2, BEAM - 2, i / 30); poly.push(J.at(s, mid(s) - hw(s))); } for (let i = 30; i >= 0; i--) { const s = lerp(-BEAM + 2, BEAM - 2, i / 30); poly.push(J.at(s, mid(s) + hw(s))); }
  sculpt(L, poly, ASH, { bevel: 2.4, base: 0.7, contrast: 0.56, fn: (x, y, v) => { const [s, t] = J.st(x, y), u = t - mid(s), q = abs(s); if (q > BEAM - 8) return { c: tone(BRASS, v + (q < BEAM - 6.6 ? 0.2 : 0)) }; if (q > BEAM - 17 && q < BEAM - 13) return { c: OCH[(floor(q) & 1 ? 2 : 4) - (u > 1.4 ? 1 : 0)] }; const g = floor(q / 9), a0 = (g * 5) % 4; return u > -0.4 && u < 0.7 && q % 9 > a0 && q % 9 < a0 + 5.4 ? v - 0.22 : v; } });
  for (const s of [-BEAM, BEAM]) { const h = J.at(s, 0), x = R(h[0]), y = R(h[1]); ball(L, x + 0.5, y + 0.5, 4.8, 4.8, GOLD.slice(0, 5), { lift: -0.06 }); L.rect(x - 1, y - 2, 3, 5, BAR[1]); L.rect(x - 2, y - 1, 5, 3, BAR[1]); L.rect(x - 1, y - 1, 2, 2, BAR[0]); L.rect(x, y + 1, 2, 1, BAR[4]); }
}
// a round steel cap on a shoulder, a gilt boss on it
function shoulder(st, L, q, far) {
  const c = st.P(q), C0 = far ? dim(STEEL, 1) : STEEL, x = R(c[0]), y = R(c[1]), r = far ? 7.5 : 9;
  ball(L, x, y, r, r, C0, { lift: -0.1, fn: (u, w, v, d) => { const q = (u - w) * 0.707, e = hypot(u - 0.26, w + 0.26); return d > 0.86 ? { c: C0[q > 0.6 ? 5 : q > 0.1 ? 4 : q > -0.5 ? 2 : 1] } : d > 0.75 ? { c: C0[q > 0.3 ? 2 : 0] } : e > 0.72 ? { c: C0[1] } : e > 0.56 ? { c: C0[2] } : hypot(u - 0.36, w + 0.36) < 0.2 ? { c: C0[5] } : hypot(u - 0.3, w + 0.3) < 0.36 ? { c: C0[4] } : { c: C0[3] }; } });
  ball(L, x + 0.5, y + 0.5, 2.7, 2.7, GOLD, { lift: 0.05 });
}
// a coin purse hung from the belt
function pouch(L, q, r, S = LEA) {
  const x = R(q[0]), y = R(q[1]); L.poly([[x - 3, y - r - 3], [x + 3, y - r - 3], [x + 1.6, y - r + 0.6], [x - 1.6, y - r + 0.6]], (q) => S[q > x ? 5 : 3]); ball(L, x, y, r, r + 0.4, S.slice(1), { lift: -0.05 }); L.rect(x - 2, R(y - r - 0.4), 4, 1, GOLD[2]);
  L.rect(x - 1, y - 1, 2, 2, GOLD[4]); L.px(x, y - 1, GOLD[5]);
}

// his ochre sash, tied at the hip: two tails of heavy cloth that hang from the knot and swing a little with his step (never far off plumb), behind the near arm
const SASH = simulate(plan, (name) => (name === 'idle' ? null : { start: 'idle', end: name === 'death' ? null : 'idle' }), { sash: { key: (f) => ({ p: rig(poseOf(f)).T(3, -6.5), r: [[0, 6], [0, 12], [0, 18]] }), o: { g: 0.4, drag: 0.84, k: () => 0.03 } } });
function sash(st, L, root, pts, floorY) {
  let q = [0, 0]; const a = leans(pts).map((d) => clamp(d, -26, 28)), C = [q, ...a.map((d) => (q = add(q, [-sin(d * PI / 180) * 6, cos(d * PI / 180) * 6])))], tail = (dx, w, len, lo) => { const c = curve(C.slice(1), 36); for (let i = 0; i <= 36 * len; i++) { const v = i / 36, p = P0(add(add(root, c[i]), [dx * min(1, v * 3) + dx * v * 0.5, 0])), y = R(p[1]), x = R(p[0]), h = w, end = 36 * len - i; if (y > floorY) continue;
    for (let t = 0; t < h; t++) { if (end < 5 && t === (h >> 1)) continue; if (end < 2 && t < (h >> 1)) continue; L.px(x - (h >> 1) + t, y, OCH[lo ? (t === 0 ? 1 : t === h - 1 && v < 0.6 ? 3 : 2) : t === 0 ? 2 : t === h - 1 ? 5 : t === 1 && v > 0.45 ? 3 : 4]); } } }, P0 = st.P;
  tail(-3, 4, 0.72, 1); tail(1, 5, 1, 0);
  const k = P0(root), x = R(k[0]), y = R(k[1]); L.rect(x - 3, y - 2, 6, 5, OCH[3]); L.rect(x - 1, y - 2, 4, 2, OCH[5]); L.rect(x - 3, y + 2, 5, 1, OCH[1]); L.rect(x - 1, y - 1, 1, 3, OCH[2]);
}

export function draw(k, f) {
  const st = stage(k, f), { P } = st, { name, j } = f, p = poseOf(f), sw = swings(k)[name][j], g = rig(Object.assign(p, { bp: sw.bp })), { T, hip, neck, waist, up, fw, up2, fw2, shN, shF, piv, bu, hookF, hookB, hN, head, butt } = g;
  const cF = p.cF ?? sw.cF ?? 0, cB = p.cB ?? sw.cB ?? 0, ringF = add(hookF, dir(cF), 7), W = (x, y) => [x + 0.5 - st.frame.ox, y + 0.5 - st.frame.oy];
  const UV = (x, y) => { const q = W(x, y), dx = q[0] - waist[0], dy = q[1] - waist[1], a = dx * up2[0] + dy * up2[1]; return a >= 0 ? [a / SU + 9, (dx * fw2[0] + dy * fw2[1]) / SU] : [(dx * up[0] + dy * up[1]) / SU + 9, (dx * fw[0] + dy * fw[1]) / SU]; };
  let hF = p.hF || at(add(piv, bu, p.grip - p.bs), 0, -1); if (p.hold) hF = ringF; if (p.two != null) hF = add(hN, g.gU, p.two);
  const aF = ikp(shF, hF, UA, FA, 1); hF = aF.end;
  const dead = p.dead ?? -1, sway = p.sway || 0, anch = {}, fy = P([0, 0])[1], wide = name === 'march' ? 0 : 2, fN = at(p.fN, -wide, 0), fF = at(p.fF, wide, 0), JY = joint(P(piv), 90 - p.bp, 2);
  // ---- far leg, the back cage, far shoulder and arm, the yoke, the front cage, the far hand on the yoke
  st.part((L) => leg(st, L, add(hip, g.fw, 6), fF, true));
  const free = (q, who) => (L) => cage(st, L, [q[0], q[1]], q[2], { chain: 0, empty: dead >= 5, who });
  st.part((L) => { anch.tagB = p.freeB ? free(p.freeB, 1)(L) : cage(st, L, hookB, cB, { who: 1 }); });
  st.part((L) => { arm(st, L, shF, aF.mid, hF, true); shoulder(st, L, shF, true); }, { sep: SK[0] });
  st.part((L) => yoke(st, L, piv, p.bp, sw.bend), { sep: ASH[0] });
  // (when he drops with the blow the lit cage has not caught up: it stands in the air over the yoke's end, its chain gone slack under it; then it comes down on the floor)
  const toss = (L) => { const q = P(hookF), down = p.toss[1] == null, c = down ? [hookF[0] + p.toss[0], -28] : at(hookF, p.toss[0], p.toss[1]), e = P(down ? c : at(c, 2, 27)), n = max(2, Math.ceil(hypot(e[0] - q[0], e[1] - q[1]) / 3.4));
    for (let i = 1; i <= n; i++) { const t = i / n, x = R(lerp(q[0], e[0], t) + 2 * sin(t * PI)), y = R(lerp(q[1], e[1], t)); if (i & 1) { L.rect(x - 1, y - 2, 2, 5, BAR[2]); L.rect(x, y - 2, 1, 3, BAR[5]); } else { L.rect(x - 2, y - 1, 4, 3, BAR[2]); L.rect(x - 1, y - 1, 3, 1, BAR[4]); } } return cage(st, L, c, p.toss[2], { chain: 0 }); };
  const frontCage = (L) => { anch.tagF = p.freeF ? free(p.freeF)(L) : p.noF ? at(hookF, 0, 2) : p.toss ? toss(L) : cage(st, L, hookF, cF); };
  if (!p.cz) st.part(frontCage);
  if (p.two == null) st.part((L) => { const q = P(hF), Jh = joint(q, 90 - p.bp, 3); fist(L, Jh, 0, SKF, -1); });
  // ---- near leg, the kilt, the belt, the belly
  let knN; st.part((L) => { knN = leg(st, L, add(hip, g.fw, -5), fN, false); }, { sep: VIO[0] });
  st.part((L) => {
    const hx = hip[0] - sway, hy = min(-3, hip[1] + 17);
    drape(L, [T(4, -14), T(1, -8), T(-1, 0), T(-2, 8), T(-1, 17)].map(P), [[hx - 20, hy + 2], [hx - 11, hy + 3], [hx, hy - 1], [hx + 9, hy - 5], [hx + 18, hy - 8]].map(P), VIO, { folds: 4.2, depth: 0.42, base: 0.52, lean: 0.12, phase: 0.2 + sway * 0.03, turn: -0.12, trim: STRAW, trimW: 1.7 });
  }, { sep: VIO[0] });
  st.part((L) => {
    st.form(L, [T(8, -15), T(3, -15.6), T(-0.5, -14.6), T(-5, -6), T(-7, 4), T(-7, 13), T(-4, 20), T(4, 21), T(8, 10)], LEA, { bevel: 2, base: 0.54, contrast: 0.5 });
  }, { sep: LEA[0] });
  over(st, (L) => {
    // the belly: one great round, straw-gold hoops about it (they dip as they come toward us), a shadow under each
    const H = [6.4, 14.6, 22.8], sagAt = (w) => 3.6 * (1 - ((w - 5) / 21) ** 2);
    const m = new L.constructor(L.w, L.h); m.poly([T(3, -14), T(9, -15.6), T(17, -16), T(25, -14.6), T(31, -9), T(33.5, 0), T(33, 6), T(30, 11), T(26, 14.6), T(21, 19), T(15, 23.4), T(9, 25.4), T(3, 24.6), T(-1.6, 20.5), T(-4.4, 13), T(-4.2, 4), T(-1.6, -6)].map(P), 0xffffffff);
    const b = m.bounds(); for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
      if (!m.a(x, y)) continue; const [u, w] = UV(x, y), kw = clamp((w - 4) / 22, -1, 1), ku = clamp((u - 12) / 21, -1, 1), q = u + sagAt(w);
      const v = light((fw2[0] * kw + up2[0] * ku) * 0.95, (fw2[1] * kw + up2[1] * ku) * 0.95); let c = band(COP, v - 0.36);
      for (const h of H) { if (q > h && q < h + 3.9) c = band(STRAW, v + 0.06 + (q > h + 2.7 ? 0.2 : q < h + 1.2 ? -0.24 : 0)); else if (q > h - 1.3 && q <= h) c = band(COP, v - 0.8); }
      for (const h of H) if ((q > h + 3.9 && q < h + 6.2 - abs(((w + h) % 6) - 2) * 0.9 && ((((w + h) % 6) + 6) % 6) < 3.4) || (q < h - 1.3 && q > h - 3.4 && ((((w - h) % 7) + 7) % 7) < 1.3)) c = band(COP, v - 0.72);
      if (w > -11.6 && w < -10.4) c = band(COP, v - 0.8); L.px(x, y, c); }
    for (const h of H) { const w = 8, q = P(T(h + 2 - sagAt(w), w)), x = R(q[0]), y = R(q[1]); L.rect(x - 2, y - 2, 4, 5, GOLD[3]); L.rect(x - 1, y - 2, 3, 1, GOLD[5]); L.rect(x - 1, y - 1, 2, 3, COP[0]); L.rect(x - 2, y + 2, 4, 1, GOLD[1]); }
    st.form(L, [T(29, -7), T(35, -5), T(36, 6), T(32, 11), T(28.6, 7), T(28, 0)], SK, { bevel: 3, base: 0.3, contrast: 0.4 });
    
  }, { sep: COP[0], dx: -1, dy: 4 });
  anch.bill = T(-6, 15).map(R); anch.poise = at(add(piv, bu, -27), 0, 2).map(R); anch.hookF = hookF.map(R); anch.cord = butt.map(R);
  over(st, (L) => { pouch(L, P(at(T(-6, -11), 0, 1)), 4); pouch(L, P(at(T(-8, -2), 0, 1)), 4.4); pouch(L, P(at(T(-9, 7), 0, 1)), 3.8); }, { sep: BOOT[0], dx: -1, dy: 2 });
  over(st, (L) => sash(st, L, T(3, -6.5), SASH(k, f).sash, fy - 1), { sep: OCH[0], dx: -1, dy: 2 });
  // ---- the head
  over(st, (L) => st.stamp(L, HEADS[p.head], HPIV, add(add(add(neck, dir(g.headA), -4), fw2, 5), p.hOff || [0, 0])), { sep: SK[0], dx: -2, dy: 3 });
  if (p.cz) st.part(frontCage, { sep: BAR[0] });
  // ---- the near arm, the gavel in its fist
  if (p.freeG) st.part((L) => gavel(st, L, [p.freeG[0], p.freeG[1]], p.freeG[2]));
  const high = p.ga > 120;   // (the gavel carried high goes behind the arm that holds it)
  const theGavel = (L) => { gavel(st, L, hN, p.ga); }, J0 = joint(P(hN), p.ga, 3);
  if (!p.freeG) over(st, theGavel, { sep: WOOD[0], dx: -2, dy: 3 });
  over(st, (L) => arm(st, L, shN, g.aN.mid, hN, false), { sep: SK[0], dx: -2, dy: 4, by: 2 });
  st.part((L) => { fist(L, J0, 0, SK, high ? -1 : 1); if (p.two != null) fist(L, joint(P(hF), p.ga, 3), 0, SKF, 1); }, { sep: SK[0] });
  over(st, (L) => shoulder(st, L, at(shN, -1, -1), false), { sep: STEEL[0], dx: -1, dy: 3 });
  // ---- the blows: where each lies, its smear, where its tell glints
  const cageAt = (ang, s) => add(hookF, dir(ang), s), rH = hypot(head[0] - shN[0], head[1] - shN[1]), aH = angOf(shN, head);
  const chips = (L, list) => { for (const [dx, h, w] of list) { const x = P(at(head, dx, 0))[0], s = dx < 0 ? -1 : 1; L.poly([[x - s * w, fy], [x + s * w, fy - h], [x + s * (w + 3), fy - h + 2], [x + s * (w + 2), fy]], (px, py) => DUST[py < fy - h * 0.5 ? 2 : 1]); } };
  if (name === 'scales') {
    if (j === 6 || j === 7) st.part((L) => smear(L, arc(hookF, 21, j === 6 ? -34 : 16, cF, 24).map(P), 3, SM, { side: 1, hard: true }));
  } else if (name === 'hammer') {
    if (j === 6) st.part((L) => smear(L, arc(shN, rH + 4, aH + 64, aH + 5, 24).map(P), 3, SM, { side: -1, hard: true }));
    if (j === 7 || j === 8) st.part((L) => chips(L, j === 7 ? [[-10, 5, 2], [8, 5, 2]] : [[-12, 3, 2], [9, 3, 2]]));
  } else if (name === 'sold') {
    if (j === 5) st.part((L) => smear(L, arc(shN, rH, aH + 60, aH + 5, 24).map(P), 3, SM, { side: -1, hard: true }));
    if (j === 6 || j === 7) st.part((L) => chips(L, j === 6 ? [[-10, 5, 2], [8, 5, 2]] : [[-12, 3, 2], [9, 3, 2]]));
  } else if (name === 'lot') { st.aim(hookF); if (j === 5) st.part((L) => smear(L, arc(hookF, 23, -60, 60, 20).map(P), 3, SM, { side: 1, hard: true })); }
  else if (name === 'bid') {
    st.aim(p.handF === 'point' ? at(hF, 2, -7) : at(hF, 0, -3));
    if (p.call) st.part((L) => { const m = add(add(neck, dir(g.headA), 6), fw2, 17); for (let i = 0; i < p.call; i++) { const pts = arc(m, 5 + i * 5 + (p.call - 1) * 2, 96, 158, 6).map(P); for (let q = 0; q + 1 < pts.length; q++) ln(L, pts[q], pts[q + 1], BRASS[i === p.call - 1 ? 3 : 5]); } });
  } else st.aim(at(hookF, 0, 12));
  if (dead >= 5 && dead <= 7) st.part((L) => { for (const [x, i] of [[70, 0], [-76, 1]]) { const q = P([x + (i ? -1 : 1) * (dead - 5) * 2, -26 - (dead - 5) * 11 - i * 5]); L.poly([[q[0] - 3, q[1] + 5], [q[0], q[1] - 6], [q[0] + 3, q[1] + 2], [q[0] + 1, q[1] + 7]], SOUL[4]); L.rect(R(q[0]) - 1, R(q[1]), 2, 3, SOUL[5]); L.rect(R(q[0]) - 1, R(q[1]) + 8, 2, 3, SOUL[3]); } });
  return sameFight(5, f, st.done({ anch, fl: [], keep: (c) => GLOW.has(c) }));
}

// ---------------------------------------------------------------- its missiles and pieces
export function props(atlas, k) {
  const OK = new Set(); (function walk(o) { if (typeof o === 'number') OK.add(o); else if (o && typeof o === 'object') Object.values(o).forEach(walk); })(PAL);
  // (the outline's lit pixels are tints of what they border: off the ramps, so they go to ink, as the bake does for the body)
  const put = (name, fn, o = {}) => { const st = stage(k, { live: 0 }, { w: 96, h: 96, ox: 48 }); st.part((L) => fn(st, L)); const d = st.done({ keep: (c) => GLOW.has(c) }), px = d.F.img.d; for (let i = 0; i < px.length; i++) if (px[i] && !OK.has(px[i])) px[i] = INK; atlas.add(name, d.F.img, { ox: d.F.ox, oy: d.F.oy - (o.up ?? 24) }); };
  // the lot thrown on its chain, turning (its middle at the missile), and the cage burst open on the floor
  [0, 90, 180, 270].forEach((a, i) => put('p05_cage' + i, (st, L) => cage(st, L, add([0, -24], dir(a), -14), a, { chain: 0 })));
  put('p05_open', (st, L) => cage(st, L, [0, -26], 0, { chain: 0, empty: true, open: true }), { up: 0 });
  // what was in it: a pale shrieking thing, its tatters behind it
  for (let i = 0; i < 3; i++) put('p05_wisp' + i, (st, L) => {
    const c = [0, -24], w = [0, 2, -2][i];
    L.poly([at(c, -4, -5), at(c, 3, -6), at(c, 7, -2), at(c, 6, 3), at(c, 1, 6), at(c, -5, 4 + w), at(c, -12, 7 - w), at(c, -9, 1), at(c, -15, -1 + w), at(c, -8, -3)].map(st.P), SOUL[3]);
    L.poly([at(c, -3, -4), at(c, 3, -5), at(c, 6, -1), at(c, 5, 2), at(c, 0, 4), at(c, -5, 2), at(c, -8, 1 + w)].map(st.P), SOUL[4]);
    L.poly([at(c, 0, -4), at(c, 4, -3), at(c, 5, 0), at(c, 1, 1)].map(st.P), SOUL[5]);
    const q = st.P(c); L.rect(R(q[0]) + 1, R(q[1]) - 2, 2, 2, VOID); L.rect(R(q[0]) + 2, R(q[1]) + 1, 2, 2 + (i & 1), VOID);
  });
  // SOLD: the shock that runs along the floor from the block (its foot on the floor row, the missile 8 px over it)
  for (let i = 0; i < 3; i++) put('p05_shock' + i, (st, L) => {
    const h = [15, 17, 13][i], Q = st.P;
    L.poly([[-9, 0], [-6, -h * 0.45], [-1, -h * 0.8], [5, -h], [8, -h * 0.72], [6, -h * 0.4], [10, -h * 0.5], [9, 0]].map(Q), SM[1]);
    L.poly([[-5, 0], [-2, -h * 0.5], [4, -h * 0.86], [6, -h * 0.6], [3, -h * 0.3], [7, 0]].map(Q), SM[2]); L.poly([[1, 0], [3, -h * 0.5], [5, -h * 0.7], [5, 0]].map(Q), SM[3]);
    for (const [x, y] of [[-13, -3 - i], [-17 + i, -8], [-11, -11 + i * 2]]) { const q = Q([x, y]); L.rect(R(q[0]), R(q[1]), 2, 2, BRASS[4]); L.px(R(q[0]), R(q[1]), BRASS[5]); }
  }, { up: 8 });
  // the lots a bid calls down: brass market weights, each dearer than the last, a streak over each as it falls
  const weight = (w, h, n) => (st, L) => {
    const c = [0, -24], m = sculpt(L, [at(c, -w * 0.55, -h), at(c, w * 0.55, -h), at(c, w, h * 0.5), at(c, w, h), at(c, -w, h), at(c, -w, h * 0.5)].map(st.P), BRASS, { bevel: 2.4, base: 0.5, contrast: 0.56, dome: 0.2, spec: true });
    engrave(L, [st.P(at(c, -w, h * 0.45)), st.P(at(c, w, h * 0.45))], BRASS, m, { dark: 1 });
    const q = st.P(at(c, 0, -h - 2)); L.rect(R(q[0]) - 2, R(q[1]) - 2, 4, 4, BAR[3]); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, VOID); L.rect(R(q[0]) - 2, R(q[1]) - 2, 2, 1, BAR[5]);
    for (let i = 0; i < 2; i++) { const s = st.P(at(c, (i ? 3 : -3) * (w / 7), -h - 9 - ((i + n) & 1) * 5)); L.rect(R(s[0]), R(s[1]), 2, 5 + ((i + n) & 1) * 3, SM[i ? 1 : 2]); }
  };
  [[5, 6], [7, 8], [9, 11]].forEach(([w, h], i) => { for (let n = 0; n < 2; n++) put('p05_lot' + i + '_' + n, weight(w, h, n)); });
  // the roster's own missile, repainted (shot0..2): a chainmarket crown, turning from its face to its edge
  [5, 3, 1].forEach((u, i) => put('shot' + i, (st, L) => {
    const c = st.P([0, -24]), m = sculpt(L, (M) => M.ellipse(c[0], c[1], u + 0.5, 5.5, 0xffffffff), BRASS, { bevel: 2, base: 0.56, contrast: 0.56, spec: true });
    if (u > 2) { trim(L, m, dim(BRASS, 1), { w: 1, inset: 1 }); L.rect(R(c[0]) - 1, R(c[1]) - 2, 2, 4, BRASS[1]); }
  }));
}

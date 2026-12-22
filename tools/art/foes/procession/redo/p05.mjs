// The Iron Auctioneer (Black Procession 5, the Chainmarket of Phobos). The market's scales, walking: a huge man cased
// in riveted black iron and brass, a pot helm with a brass mask whose mouth is a speaking-trumpet, a steelyard beam
// borne across his yoke with a caged lot hung from each end (something pale looks out of each), the sale candle
// burning on its pricket behind his helm, an oxhide apron, a chain across the breast, and a gavel the size of a maul.
// Faces right, soles on y = 0. Painted on the redo stage with the forge: every rigid part in its own snapped frame,
// nothing turned or scaled as a bitmap. The cages hang in the sprite and swing by a pendulum run over each clip's
// keys (swings()); the sash, the bill of sale, the poise, the lot tags and the gavel's cord are runtime cloth
// (src/foes/procession_arts/p05.js) hung from the points draw() returns.
import { stage, joint, sculpt, trim, rivets, engrave, chain, haft, smear, arc, drape, lathe, angOf, ikp, add, dir, at, mix, dim, key, grid, lerp, R, sin, cos, abs, min, max, hypot, INK, PAL, tone } from './_stage.mjs';
import { movement, lungeFoot } from '../timing.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first Auctioneer leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { ENV, HERO, PHOBOS, PHOBOS_B2, BOSSES_2, BOSSES_3, ZOMBIE, FOES_DEAD } = PAL;
// blacked iron (his harness), the bluer iron of bars and chains, brass, the oxblood hide of his apron
const IRON = PHOBOS_B2.plate.slice(1), IRONF = dim(IRON, 1), BAR = [ENV.iron[1], ENV.iron[2], ENV.iron[3], ENV.iron[4], ENV.iron[5], HERO.steel[3]];
const BRASS = BOSSES_3.brass.slice(1), BRASSF = dim(BRASS, 1), LEA = PHOBOS.leather, OX = BOSSES_2.oxblood, WOOD = ENV.wood, WAX = ENV.wax;
const PALE = ZOMBIE.fleshB, SOUL = FOES_DEAD.soul, VOID = ENV.deep[2], SM = PHOBOS.smear;
const GLOW = new Set([SOUL[3], SOUL[4], SOUL[5], ...SM]);

export const plan = {
  classes: { sold: 'heavy', lot: 'sweep' },
  distances: { hammer: 10, sold: 0, lot: 0 },
  stride: 3,
  clips(make) {
    make('ward', 9, [3, 3, 4, 7, 7, 7, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j] }));
    make('reel', 8, [5, 5, 5, 5, 5, 5, 5, 6], (j) => ({ reel: j }));
  },
};

// ---------------------------------------------------------------- hand-pixelled: the helm and the gauntlets
const HP = { a: IRON[0], b: IRON[1], c: IRON[2], d: IRON[3], e: IRON[4], f: IRON[5], p: BRASS[0], q: BRASS[1], r: BRASS[2], s: BRASS[3], t: BRASS[4], u: BRASS[5], k: ENV.deep[1], Y: SOUL[4], y: SOUL[3], m: LEA[2], n: LEA[4] };
const HELM = [
  '......bccdddc...........',
  '....bbccddddeec.........',
  '...bbccdddeeeffd........',
  '..abcccdddeeeefed.......',
  '..abccdddddeeeeed.......',
  '..pqqrrssssttttus.......',
  '..abccddrkskskskt.......',
  '..abccddrksYsYskt.....tu',
  '..abccddrksysyskt....sku',
  '..abcccdqrsssssst..sskku',
  '..abcccddqrrrrrrsssstkkt',
  '...abcccddqqqqqqrrrrskkt',
  '...abbcccddddc.....qqkks',
  '....abbccccccb.......qks',
  '....mabbbbbbam........qr',
  '....mnnmnnmnnm..........',
  '.....mnmnnmnm...........'];
// the same helm tilted: its rows slide over one another (the crown goes on or back) and the trumpet's bell dips or climbs
function helm(rowOff, bellUp) {
  const W = 32, H = HELM.length + 5, m = Array.from({ length: H }, () => Array(W).fill('.'));
  HELM.forEach((r, y) => { for (let x = 0; x < r.length; x++) { const ch = r[x]; if (ch === '.') continue; const X = x + 4 + rowOff(y), Y = y + 2 - (x >= 17 && y >= 7 ? bellUp(x) : 0); m[Y][X] = ch; } });
  return grid(m.map((r) => r.join('')), HP);
}
const HELMS = { level: helm(() => 0, () => 0), bow: helm((y) => (y < 3 ? 2 : y < 6 ? 1 : 0), (x) => (x >= 21 ? -1 : 0)), back: helm((y) => (y < 3 ? -3 : y < 6 ? -2 : y < 9 ? -1 : 0), (x) => (x >= 22 ? 2 : x >= 19 ? 1 : 0)) }, HPIV = [12, 17];
const GP = { a: IRON[0], b: IRON[1], c: IRON[2], d: IRON[3], e: IRON[4], f: IRON[5], s: BRASS[3] };
const FIST = grid(['..bcddd..', '.bcdddee.', 'abcddeeef', 'abcsdsdse', 'abccdddee', '.abccddd.', '..abbcc..'], GP), POINT = grid(['.....de.', '.....de.', '.....de.', '.....dd.', '..bcdde.', '.bcddeef', 'abcsdsde', 'abccddd.', '.abbcc..'], GP), FPIV = [4, 3], PPIV = [4, 6];
const dimG = (g) => { const o = new g.constructor(g.w, g.h); for (let i = 0; i < g.d.length; i++) { const c = g.d[i]; if (!c) continue; const n = IRON.indexOf(c), b = BRASS.indexOf(c); o.d[i] = n > 0 ? IRON[n - 1] : b > 0 ? BRASS[b - 1] : c; } return o; };
const FISTF = dimG(FIST), POINTF = dimG(POINT);

// ---------------------------------------------------------------- the poses
const UA = 16, FA = 14, TH = 18, SHN = 17, HIP_UP = 1, SU = 27 / 31, BEAM = 46, HAFT = 24, CL = 22, S = 3, DRAG = 0.945, GRAV = 0.3, SWMAX = 68;
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 5, 8, 4];
function poseOf(f) {
  const { name, j, a } = f, K = (tr) => key(tr, j);
  const p = { hip: [0, -37], lean: 3, curl: 3, nod: 0, br: 0, fN: [-9, 0], fF: [9, 0], hN: [9, -38], ga: 30, grip: 24, two: null, hF: null, bp: 0, bs: 0, cF: null, cB: null, head: 'level', handF: 'fist' };
  if (name === 'idle') { const s1 = sin(a), s2 = sin(a - 0.9); p.br = R(s1 * 0.9); p.bp = 5 + 1.8 * sin(a + 0.7); p.hN = [9, -38 - R(s2 * 0.9)]; p.ga = 30 + 2.5 * s2; p.nod = 7 + 2.5 * s2; p.hip = [-3, -36]; p.lean = 5; p.fN = [-8, 0]; p.fF = [13, 0]; }
  else if (name === 'march') {
    p.fN = [-3 + R(STEP[j] * S), -LIFT[j]]; p.fF = [3 + R(STEP[(j + 4) % 8] * S), -LIFT[(j + 4) % 8]];
    p.hip = [0, -37 - R(f.bob * 1.6)]; p.lean = 8 + 2.5 * sin(a * 2 + 0.6); p.curl = 3 + 2 * cos(a); p.hN = [8 - R(4 * cos(a)), -42 + R(abs(sin(a)) * 1.5)]; p.ga = 40 + 11 * cos(a); p.bp = 5 * sin(a + 0.5); p.bs = 2 * cos(a); p.nod = 3 * sin(a * 2 - 0.8); p.sway = -3 * cos(a);
  } else if (name === 'hurt') { const h = f.hurt; p.hip = [-R(3 * h), -37 + R(2 * h)]; p.lean = 3 - 17 * h; p.curl = 3 - 6 * h; p.nod = -16 * h; p.bp = -15 * h; p.hN = [8 - 7 * h, -42 + 7 * h]; p.ga = 40 - 30 * h; p.fN = [-9 - R(3 * h), 0]; p.head = h > 0.5 ? 'back' : 'level'; p.sway = 3 * h; }
  else if (name === 'dodge') { const e = f.dodge; p.hip = [R(2 * e), -37 + R(5 * e)]; p.lean = 3 + 13 * e; p.curl = 3 + 5 * e; p.bp = 9 * e; p.nod = 8 * e; p.fN = [-9 - R(3 * e), -[0, 0, 3, 2, 0, 0, 0, 0][j]]; p.fF = [9 + R(2 * e), -[0, 2, 4, 1, 0, 0, 0, 0][j]]; p.hN = [8 + 3 * e, -42 + 3 * e]; p.ga = 40 + 30 * e; p.sway = 4 * e; }
  else if (name === 'death') {
    p.hip = K([[0, [-2, -37]], [1, [-4, -36]], [2, [-3, -31]], [3, [-2, -25]], [4, [0, -21]], [5, [2, -19]], [6, [4, -15]], [7, [6, -11]], [9, [6, -11]]]);
    p.lean = K([[0, -10], [1, -15], [2, -5], [3, 6], [4, 15], [5, 34], [6, 62], [7, 82], [9, 82]]); p.curl = K([[0, -3], [3, 4], [4, 10], [5, 14], [9, 6]]); p.nod = K([[0, -16], [1, -20], [3, 8], [4, 22], [5, 26], [9, 10]]);
    p.bp = K([[0, -12], [1, -22], [2, -8], [3, 12], [4, 20], [5, 8], [9, 0]]); p.hN = K([[0, [5, -36]], [1, [2, -30]], [3, [6, -20]], [4, [12, -12]], [5, [22, -8]], [9, [30, -5]]]); p.ga = K([[0, 20], [1, 8], [9, 8]]);
    p.head = j < 2 ? 'back' : 'bow'; p.fN = [-9 - min(j, 3), 0]; p.dead = j;
    if (j >= 2) p.freeG = K([[2, [20, -22, 60]], [3, [26, -8, 84]], [9, [26, -8, 84]]]);
    if (j >= 4) { p.freeF = K([[4, [36, -14, 70]], [5, [36, -11, 90]], [9, [36, -11, 90]]]); p.freeB = K([[4, [-40, -16, -64]], [5, [-40, -11, -90]], [9, [-40, -11, -90]]]); }
  } else if (name === 'scales') {
    p.bs = K([[0, 0], [2, -3], [3, -8], [4, -9], [5, -5], [6, 1], [7, 2], [8, 1], [10, 0], [13, 0]]); p.bp = K([[0, 0], [3, -18], [4, -20], [5, -4], [6, 7], [7, 9], [8, 6], [13, 0]]);
    p.curl = K([[0, 3], [3, -3], [4, -4], [6, 4], [13, 3]]); p.lean = K([[0, 3], [3, -13], [4, -15], [5, 2], [6, 9], [7, 12], [8, 11], [10, 6], [13, 3]]); p.hip = [K([[0, 0], [3, -8], [4, -9], [5, -4], [6, 0], [7, 1], [8, 1], [10, 1], [13, 0]]), -37 + K([[0, 0], [3, 6], [4, 7], [5, 3], [6, 3], [7, 4], [9, 2], [13, 0]])];
    if (j >= 2 && j <= 8) p.cF = K([[2, 24], [3, 52], [4, 58], [5, 12], [6, 42], [7, 80], [8, 52]]);
    p.fN = [-9 - K([[0, 0], [3, 4], [4, 4], [6, 0], [13, 0]]), 0]; p.grip = K([[0, 24], [5, 26], [6, 32], [8, 32], [13, 24]]);
    p.hN = K([[0, [9, -38]], [4, [0, -40]], [6, [2, -38]], [8, [2, -38]], [13, [9, -38]]]); p.ga = K([[0, 30], [4, 10], [7, -22], [9, -12], [13, 30]]); p.nod = K([[0, 0], [4, -6], [7, 8], [13, 0]]);
    p.fF = [9 + K([[0, 0], [5, 0], [6, 4], [10, 4], [13, 0]]), 0];
  } else if (name === 'hammer') {
    p.lean = K([[0, 3], [2, -6], [3, -12], [4, -14], [5, 2], [6, 24], [7, 58], [8, 58], [10, 28], [13, 3]]); p.curl = K([[0, 3], [4, 0], [7, 12], [8, 12], [13, 3]]);
    p.hip = [K([[0, 0], [4, -4], [5, 0], [7, 4], [8, 4], [13, 0]]), -37 + K([[0, 0], [4, 1], [6, 4], [7, 18], [8, 18], [10, 8], [13, 0]])];
    p.hN = K([[0, [9, -38]], [1, [4, -52]], [2, [-6, -70]], [3, [-12, -80]], [4, [-13, -82]], [5, [4, -90]], [6, [28, -46]], [7, [36, -10]], [8, [36, -10]], [10, [26, -32]], [13, [9, -38]]]);
    p.ga = K([[0, 30], [1, 90], [2, 160], [3, 206], [4, 212], [5, 170], [6, 97], [7, 90], [8, 90], [10, 56], [13, 30]]);
    p.bp = K([[0, 0], [3, -8], [4, -10], [5, 0], [6, 0], [7, -10], [8, -12], [11, 2], [13, 0]]); p.bs = K([[0, 0], [6, -4], [7, -12], [8, -12], [11, 0], [13, 0]]); if (j === 7) p.cF = -35; if (j === 8) p.cF = p.cB = -62; p.nod = K([[0, 0], [4, -10], [7, 18], [8, 18], [13, 0]]); p.head = j >= 7 && j <= 9 ? 'bow' : j === 3 || j === 4 ? 'back' : 'level';
    const lf = lungeFoot(f, 1), ln = lungeFoot(f, -1); p.fF = [9 + lf[0], -lf[1]]; p.fN = [-9 + ln[0], -ln[1]];
  } else if (name === 'bid') {
    const rest = [22, -64];
    p.nod = K([[0, 0], [2, -10], [3, -22], [4, -24], [5, -18], [6, -8], [8, -4], [10, 0]]); p.lean = K([[0, 3], [3, -10], [4, -11], [5, -8], [6, 2], [8, 6], [10, 4], [13, 3]]); p.hip = [K([[0, 0], [3, -3], [4, -3], [6, 1], [13, 0]]), -37]; p.head = j >= 3 && j <= 5 ? 'back' : 'level';
    if (j > 0 && j < 13) { p.hF = K([[0, rest], [1, [18, -70]], [2, [20, -84]], [3, [14, -93]], [4, [15, -94]], [5, [22, -86]], [6, [29, -72]], [7, [33, -58]], [8, [33, -56]], [10, [27, -60]], [12, [24, -63]], [13, rest]]); p.handF = j >= 2 && j <= 8 ? 'point' : 'fist'; }
    p.hN = K([[0, [9, -38]], [3, [11, -40]], [8, [11, -40]], [13, [9, -38]]]); p.ga = K([[0, 30], [3, 20], [8, 18], [13, 30]]); p.bp = K([[0, 0], [3, -15], [4, -17], [5, -12], [6, 7], [8, 3], [13, 0]]); p.br = j >= 3 && j <= 4 ? 1 : 0; p.call = j >= 6 && j <= 8 ? j - 5 : 0;
  } else if (name === 'sold') {
    p.two = j === 0 || j === 13 ? null : 8; p.hN = K([[0, [9, -38]], [1, [14, -52]], [2, [12, -76]], [3, [4, -88]], [4, [3, -89]], [5, [20, -70]], [6, [24, -15]], [7, [24, -15]], [8, [24, -16]], [10, [20, -30]], [13, [9, -38]]]);
    p.ga = K([[0, 30], [1, 110], [2, 160], [3, 186], [4, 188], [5, 120], [6, 80], [7, 80], [8, 78], [10, 56], [13, 30]]);
    p.lean = K([[0, 3], [3, -6], [4, -8], [5, 8], [6, 34], [7, 34], [8, 32], [10, 18], [13, 3]]); p.curl = K([[0, 3], [4, -2], [6, 14], [8, 14], [13, 3]]);
    p.hip = [K([[0, 0], [6, 3], [8, 3], [13, 0]]), -37 + K([[0, 0], [3, -2], [4, -2], [5, 4], [6, 20], [7, 20], [8, 19], [10, 9], [13, 0]])];
    p.bp = K([[0, 0], [3, -10], [4, -12], [5, 4], [6, 18], [7, 12], [8, 8], [13, 0]]); p.nod = K([[0, 0], [4, -12], [6, 22], [8, 20], [13, 0]]); p.head = j === 3 || j === 4 ? 'back' : j >= 6 && j <= 9 ? 'bow' : 'level';
  } else if (name === 'lot') {
    p.lean = K([[0, 3], [3, -8], [4, -10], [5, 6], [6, 16], [7, 18], [9, 12], [13, 8]]); p.bs = K([[0, 0], [3, -8], [4, -10], [5, 8], [6, 14], [13, 10]]); p.bp = K([[0, 0], [2, -20], [3, -34], [4, -38], [5, 2], [6, 16], [7, 14], [13, 12]]);
    p.hip = [K([[0, 0], [4, -4], [5, 0], [6, 5], [13, 3]]), -37 + K([[0, 0], [4, 2], [6, 3], [13, 2]])]; p.grip = K([[0, 24], [3, 30], [13, 30]]); p.nod = K([[0, 0], [4, -12], [6, 6], [13, 2]]);
    p.hN = K([[0, [9, -38]], [4, [2, -40]], [6, [4, -38]], [13, [6, -40]]]); p.ga = K([[0, 30], [4, 8], [6, -16], [13, 20]]);
    if (j === 5) p.cF = 66; if (j >= 6) p.noF = true;
  } else if (name === 'ward') {
    const g = f.guard; p.hip = [-R(2 * g), -37 + R(4 * g)]; p.lean = 3 + 7 * g; p.curl = 3 + 5 * g; p.nod = 8 * g; p.head = g > 0.7 ? 'bow' : 'level'; p.bs = -12 * g; p.bp = 12 * g;
    if (g > 0.2) { p.cF = -48 * g; p.hold = true; } p.hN = mix([9, -38], [15, -45], g); p.ga = lerp(30, 166, g); p.cz = g > 0.5; p.fN = [-9 - R(2 * g), 0];
  } else if (name === 'reel') {
    p.lean = [14, 8, 14, 8, 13, 8, 6, 4][j]; p.bs = [10, 9, 8, 6, 5, 3, 1, 0][j]; p.bp = [12, 10, 12, 10, 10, 8, 4, 1][j]; p.hip = [[3, 2, 3, 2, 2, 1, 0, 0][j], -37 + [2, 1, 2, 1, 2, 1, 0, 0][j]];
    p.hF = j < 6 ? (j & 1 ? [15, -52] : [27, -63]) : null; p.hN = [6, -40]; p.ga = 24; if (j < 6) p.noF = true; else p.cF = [58, 22][j - 6];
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
const SW = new Map();
function swings(k) {
  if (SW.has(k.id)) return SW.get(k.id);
  const out = {}, clips = movement(k, plan);
  for (const [name, { frames, loop }] of Object.entries(clips)) {
    const Ps = frames.map(poseOf), Gs = Ps.map(rig), n = frames.length, res = (out[name] = frames.map(() => ({}))), tc = [], rx = []; let T = 0, x = 0;
    for (let j = 0; j < n; j++) { tc.push(T + frames[j].d / 2); T += frames[j].d; if (!frames[j].walk) x += frames[j].adv || 0; rx.push(x); }
    for (const side of ['F', 'B']) {
      const hook = (j) => at(Gs[j]['hook' + side], rx[j], 0), want = (j) => Ps[j]['c' + side];
      let b = want(0) != null ? add(hook(0), dir(want(0)), CL) : at(hook(0), 0, CL), pb = b.slice();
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
      for (let j = 0; j < n; j++) if (want(j) != null) res[j]['c' + side] = want(j);
    }
  }
  SW.set(k.id, out); return out;
}

// ---------------------------------------------------------------- the parts
const PLATE = { bevel: 3, base: 0.46, contrast: 0.58, spec: true, core: true }, HIDE = { bevel: 4, base: 0.52, contrast: 0.44, dome: 0.16 };
const ln = (L, a, b, c) => L.line(a[0], a[1], b[0], b[1], c);
// a caged lot hung at `hook` (world), its chain along rig angle `ang`: chain, the crown ring, five bars bent in over a
// dome and down a drum, the dark and what is in it behind them, a brass shoulder band and foot. Returns where its tag
// hangs (world)
function cage(st, L, hook, ang, o = {}) {
  const J = joint(st.P(hook), ang, 4), c0 = o.chain ?? 6, a = c0 + 2, s1 = a + 6, s2 = s1 + 15, HW = 9.5;
  if (c0 > 0) chain(L, J.at(0, 0), J.at(c0, 0), BAR.slice(1), { pitch: 4, w: 2 });
  L.poly(J.pts(lathe([[a, 1.5], [a + 2, 5.6], [a + 4, 8.2], [s1, HW], [s2, HW]])), VOID);
  if (!o.empty && !o.who) {   // the lot: kneeling up, looking out between the bars
    L.poly(J.pts([[s1 + 8.5, -7.5], [s1 + 6.5, -4.5], [s1 + 6.5, 4.5], [s1 + 8.5, 7.5], [s2, 8], [s2, -8]]), PALE[1]); L.poly(J.pts([[s1 + 7.5, -3.5], [s1 + 7.5, 3], [s2, 4], [s2, -4]]), PALE[2]);
    const hd = J.at(s1 + 3.6, 0); L.ellipse(hd[0], hd[1], 3.6, 3.6, PALE[3]); L.ellipse(hd[0] - 1, hd[1] - 1, 2, 1.8, PALE[4]);
    for (const t of [-1.8, 1.8]) { const e = J.at(s1 + 3.8, t); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, VOID); }
  } else if (!o.empty) {   // ... or slumped in the corner, one arm hung up on a bar
    L.poly(J.pts([[s1 + 11, -8], [s1 + 8.5, -5], [s1 + 9.5, 3], [s1 + 12, 8], [s2, 8], [s2, -8]]), PALE[1]); L.poly(J.pts([[s1 + 10.5, -5], [s1 + 10.5, 0], [s2, 1], [s2, -6]]), PALE[2]);
    const hd = J.at(s1 + 8, -3.5), e = J.at(s1 + 8.4, -4.6); L.ellipse(hd[0], hd[1], 3.4, 3.4, PALE[3]); L.ellipse(hd[0] - 1, hd[1] - 1, 1.8, 1.6, PALE[4]); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, VOID);
    L.poly(J.pts([[s1 + 10, 3], [s1 + 3, 4], [s1 + 3, 6], [s1 + 11, 5.5]]), PALE[2]);
  }
  for (const [t, i] of [[9, 1], [4.5, 2], [0, 3], [-4.5, 3], [-9, 4]]) { const m = J.at(a + 2.6, t * 0.66), sh = J.at(s1, t); ln(L, J.at(a + 0.5, t * 0.12), m, BAR[i]); ln(L, m, sh, BAR[i]); ln(L, sh, J.at(s2, t), BAR[i]); }
  ln(L, J.at(s1 + 8, HW), J.at(s1 + 8, -HW), BAR[2]);
  if (!o.empty) for (const t of o.who ? [4.5] : [-4.5, 4.5]) { const hn = J.at(s1 + (o.who ? 2.5 : 7.5), t); L.rect(R(hn[0]) - 1, R(hn[1]) - 1, 2, 3, PALE[4]); }
  if (o.open) { const d1 = J.at(s1 + 8, -17); ln(L, J.at(s1, -HW - 1), d1, BAR[3]); ln(L, d1, J.at(s2 - 2, -HW - 1), BAR[2]); ln(L, J.at(s1 + 3, -13), J.at(s2 - 4, -13), BAR[2]); }
  sculpt(L, J.pts([[a - 2, -2], [a + 1, -2.4], [a + 1, 2.4], [a - 2, 2]]), BRASS, { bevel: 1.2, base: 0.56, spec: true });
  sculpt(L, J.pts([[s1 - 1, -HW - 0.8], [s1 + 1.2, -HW - 0.8], [s1 + 1.2, HW + 0.8], [s1 - 1, HW + 0.8]]), BRASS, { bevel: 1.2, base: 0.52, spec: true });
  sculpt(L, J.pts([[s2, -HW - 1.2], [s2 + 3, -HW + 0.4], [s2 + 3, HW - 0.4], [s2, HW + 1.2]]), BRASS, { bevel: 1.6, base: 0.48, contrast: 0.5, spec: true });
  const tg = J.at(s2 + 4, 0); return [tg[0] - st.frame.ox, tg[1] - st.frame.oy];
}
// the gavel: an ash haft shod in brass, a banded barrel of a head with iron faces
function gavel(st, L, hN, ga) {
  const J = joint(st.P(hN), ga, 3), cs = HAFT, hw = (t) => 5.9 - 1.2 * (t / 9.5) ** 2, N = 10, poly = [];
  haft(L, J, -10, cs - 4, 1.8, WOOD, { bands: [-9, -5, cs - 6], bandR: BRASS, bandW: 1.3 });
  for (let i = 0; i <= N; i++) { const t = lerp(-10, 10, i / N); poly.push([cs - hw(t), t]); } for (let i = N; i >= 0; i--) { const t = lerp(-10, 10, i / N); poly.push([cs + hw(t), t]); }
  sculpt(L, J.pts(poly), dim(WOOD, 1), { bevel: 3.2, base: 0.44, contrast: 0.5, fn: (x, y, v) => { const t = J.st(x, y)[1], q = abs(t); if (q > 8.3) return { c: tone(BAR, t > 0 ? v + 0.3 : v + 0.02) }; if (q > 6.3 && q <= 8.3) return { c: tone(BRASS, v + 0.12) }; return v - 0.06; } });
}
function leg(st, L, hipJ, foot, Rp, far) {
  const an = at(foot, 0, -5), kn = ikp(hipJ, an, TH, SHN, -1).mid, B = far ? BRASSF : BRASS;
  st.limb(L, hipJ, kn, 8, 6, Rp, { belly: 0.08, spec: true, base: far ? 0.46 : 0.52, contrast: 0.56 });
  st.limb(L, kn, an, 6.4, 4.4, Rp, { belly: 0.24, at: 0.3, spec: true, base: far ? 0.48 : 0.54, contrast: 0.58 });
  const cop = st.form(L, [at(kn, -4, -5), at(kn, 3, -6), at(kn, 7, -1), at(kn, 6, 5), at(kn, 0, 6), at(kn, -4, 3)], Rp, { bevel: 2.2, base: 0.54, contrast: 0.56, spec: true });
  trim(L, cop, B, { w: 1.2, base: 0.5 });
  const sab = st.form(L, [at(an, -5, -2), at(an, 4, -3), at(foot, 8, -6), at(foot, 13, -3), at(foot, 13, 0), at(foot, -7, 0), at(foot, -7, -3)], Rp, { bevel: 2.2, base: 0.48, contrast: 0.58, spec: true });
  engrave(L, [st.P(at(foot, 5, -6)), st.P(at(foot, 6, -1))], Rp, sab, { dark: 0, lip: false }); engrave(L, [st.P(at(foot, 9, -5)), st.P(at(foot, 10, -1))], Rp, sab, { dark: 0, lip: false });
  sculpt(L, [at(an, -5.4, -2.6), at(an, 5, -3), at(an, 5, -0.4), at(an, -5.4, 0)].map(st.P), B, { bevel: 1.2, base: 0.52 });
  return kn;
}
function arm(st, L, sh, el, hand, Rp, far) {
  const B = far ? BRASSF : BRASS;
  st.limb(L, sh, el, 6.4, 5.4, Rp, { belly: 0.16, spec: true, base: 0.46 });
  st.limb(L, el, hand, 5.6, 4.4, Rp, { belly: 0.22, spec: true, base: 0.48, contrast: 0.58 });
  const cop = st.form(L, [at(el, -5, -3), at(el, 2, -5), at(el, 6, 0), at(el, 3, 5), at(el, -4, 4)], Rp, { bevel: 2.2, base: 0.56, spec: true });
  trim(L, cop, B, { w: 1.2, base: 0.5 });
  const J = joint(st.P(mix(el, hand, 0.7)), angOf(el, hand), 3); sculpt(L, J.pts([[0, -5], [3, -4.8], [3, 4.8], [0, 5]]), B, { bevel: 1.4, base: 0.54, spec: true });
}

export function draw(k, f) {
  const st = stage(k, f), { P } = st, { name, j } = f, p = poseOf(f), g = rig(p), { T, hip, neck, up2, fw2, shN, shF, piv, bu, hookF, hookB, hN, head, butt } = g;
  const sw = swings(k)[name][j], cF = p.cF ?? sw.cF ?? 0, cB = p.cB ?? sw.cB ?? 0, ringF = add(hookF, dir(cF), 7);
  let hF = p.hF || at(add(piv, bu, p.grip - p.bs), 0, 1); if (p.hold) hF = ringF; if (p.two != null) hF = add(hN, g.gU, p.two);
  const aF = ikp(shF, hF, UA, FA, 1); hF = aF.end;
  const dead = p.dead ?? -1, sway = p.sway || 0, anch = {}, fy = P([0, 0])[1], wide = name === 'march' ? 0 : 2, fN = at(p.fN, -wide, 0), fF = at(p.fF, wide, 0);
  // ---- far leg, far arm and pauldron
  st.part((L) => leg(st, L, add(hip, g.fw, 5), fF, IRONF, true));
  st.part((L) => { arm(st, L, shF, aF.mid, hF, IRONF, true); const m = st.form(L, [at(shF, -7, 4), at(shF, -6, -6), at(shF, 1, -9.5), at(shF, 8, -5), at(shF, 9, 4), at(shF, 2, 7)], IRONF, { ...PLATE, bevel: 3.5, dome: 0.2 }); trim(L, m, BRASSF, { w: 1.6, only: (x, y) => y > P(shF)[1] + 2 }); }, { sep: IRON[0] });
  // ---- the sale candle on its pricket, the beam across the yoke, the cages
  const post = add(add(neck, up2, 20), fw2, -5), wick = at(post, 0, -9);
  if (dead < 4) st.part((L) => {
    const a = P(add(add(neck, up2, -2), fw2, -5)), b = P(post); L.poly([[a[0] - 1.5, a[1]], [a[0] + 1.5, a[1]], [b[0] + 1, b[1]], [b[0] - 1, b[1]]], (x) => BRASS[x < R(b[0]) ? 1 : 3]);
    sculpt(L, [[b[0] - 4, b[1] - 1], [b[0] + 4, b[1] - 1], [b[0] + 2.5, b[1] + 2], [b[0] - 2.5, b[1] + 2]], BRASS, { bevel: 1.4, base: 0.56, spec: true });
    const bx = R(b[0]), by = R(b[1]); L.rect(bx - 2, by - 7, 4, 6, WAX[1]); L.rect(bx, by - 7, 2, 6, WAX[2]); L.rect(bx - 2, by - 7, 1, 6, WAX[0]); L.rect(bx + 2, by - 4, 1, 4, WAX[1]);
  });
  const drawBeam = (L) => {
    const J = joint(P(piv), 90 - p.bp, 2);
    sculpt(L, J.pts(lathe([[-BEAM - 2, 1.6], [-BEAM + 3, 2.4], [-16, 3.2], [0, 3.6], [16, 3.2], [BEAM - 3, 2.4], [BEAM + 2, 1.6]])), WOOD, { bevel: 1.8, base: 0.56, contrast: 0.5, fn: (x, y, v) => { const [s, t] = J.st(x, y), q = abs(s); if (q > BEAM - 5) return { c: tone(BRASS, v + 0.1) }; if (abs(s + p.bs) < 5 || abs(q - 22) < 1.2) return { c: tone(BAR, v + 0.04) }; if (t < 0 && q > 8 && Math.floor(q) % 6 === 0) return v - 0.3; return v; } });
    for (const s of [-BEAM + 1, BEAM - 1]) { const h = J.at(s, 3); L.rect(R(h[0]) - 1, R(h[1]) - 1, 3, 3, BAR[2]); L.px(R(h[0]) + 1, R(h[1]) - 1, BAR[4]); }
  };
  const free = (q, who) => (L) => cage(st, L, [q[0], q[1]], q[2], { chain: 0, empty: dead >= 5, who });
  st.part((L) => { anch.tagB = p.freeB ? free(p.freeB, 1)(L) : cage(st, L, hookB, cB, { who: 1 }); });
  st.part(drawBeam, { sep: IRON[0] });
  const frontCage = (L) => { anch.tagF = p.freeF ? free(p.freeF)(L) : p.noF ? at(hookF, 0, 2) : cage(st, L, hookF, cF); };
  if (!p.cz) st.part(frontCage);
  if (p.two == null) st.part((L) => st.stamp(L, p.handF === 'point' ? POINT : FISTF, p.handF === 'point' ? PPIV : FPIV, hF));
  // ---- near leg, the skirts, the trunk
  let knN; st.part((L) => { knN = leg(st, L, add(hip, g.fw, -4), fN, IRON, false); }, { sep: IRON[0] });
  st.part((L) => {
    const fa = st.form(L, [T(9, -14), T(9, 17), T(1, 17.5), T(-5, 14), T(-8, 0), T(-7, -14), T(1, -16)], IRON, { ...PLATE, base: 0.4 });
    engrave(L, [P(T(4, -16)), P(T(3, 2))], IRON, fa, { dark: 0 }); engrave(L, [P(T(-1, -16)), P(T(-2, 0))], IRON, fa, { dark: 0 });
    // the apron's skirt: oxhide from the belt to the knee, heavy enough to lag
    const hx = hip[0] - sway, hy = min(-3, hip[1] + 17), top = [P(T(9, -1)), P(T(9, 9)), P(T(9, 18.5))], hem = [P([hx - 3, hy]), P([hx + 8, min(-2, hy + 2)]), P([max(hx + 19, knN[0] + 7), hy])];
    drape(L, top, hem, OX, { folds: 2, depth: 0.3, base: 0.52, lean: 0.2, phase: 0.1 + sway * 0.03, trim: dim(BRASS, 1), trimW: 1.7 });
    const cu = st.form(L, [T(8, -13.5), T(14, -16.5), T(22, -16.5), T(28, -13), T(32, -8), T(34, -3), T(34, 5), T(31, 11), T(26, 16), T(19, 19), T(12, 19.5), T(8, 17)], IRON, { ...PLATE, bevel: 6, dome: 0.22 });
    rivets(L, [T(12, -12), T(19, -13.5), T(26, -11)].map(P), IRON, cu); engrave(L, [P(T(30, -10)), P(T(20, -6)), P(T(9, -5))], IRON, cu, { dark: 0 });
    // ... and its bib, strapped over the breast
    const bib = st.form(L, [T(30, 2), T(31, 10.5), T(26, 16.6), T(19, 19.6), T(12, 20.2), T(8.5, 18), T(8.5, 0)], OX, HIDE);
    engrave(L, [P(T(29, 3.6)), P(T(20, 2.2)), P(T(9, 1.8))], OX, bib, { dark: 0, light: 3 });
    { const s0 = P(T(32, -6)), s1 = P(T(11, 18)), Js = joint(s0, angOf(s0, s1), 3), n = hypot(s1[0] - s0[0], s1[1] - s0[1]), sm = sculpt(L, Js.pts([[0, -1.8], [n, -1.8], [n, 1.8], [0, 1.8]]), LEA, { bevel: 1.2, base: 0.36, contrast: 0.36 }); rivets(L, [0.2, 0.42, 0.64, 0.86].map((q) => Js.at(n * q, -0.6)), BRASS, sm); }
    const pl = st.form(L, [T(26, 8), T(26.6, 14.6), T(19, 16.8), T(19, 9)], BRASS, { bevel: 1.5, base: 0.56, contrast: 0.5, spec: true }); engrave(L, [P(T(24.5, 10)), P(T(21, 12)), P(T(24.5, 14))], BRASS, pl, { dark: 0, lip: false });
    const be = st.form(L, [T(10, -14.4), T(10, 18.8), T(6.4, 19), T(6.4, -14.8)], LEA, { bevel: 1.2, base: 0.42, contrast: 0.4 });
    rivets(L, [T(9, -10), T(9, -4), T(9, 2)].map(P), BRASS, be); sculpt(L, [T(11, 9), T(11, 15), T(5.4, 15), T(5.4, 9)].map(P), BRASS, { bevel: 1.4, base: 0.56, spec: true });
    const go = st.form(L, [T(29, -10), T(35, -8), T(36, 1), T(34, 7), T(29.5, 8.5), T(28, 0)], IRON, { ...PLATE, bevel: 2.4, base: 0.52 }); trim(L, go, BRASS, { w: 1.6, only: (x, y) => y > P(T(30.5, 0))[1] - 1 });
  }, { sep: IRON[0] });
  anch.sash = T(6, -6).map(R); anch.bill = T(6, -13).map(R); anch.poise = at(add(piv, bu, -27), 0, 4).map(R); anch.hookF = hookF.map(R); anch.cord = butt.map(R);
  // ---- the helm
  st.part((L) => st.stamp(L, HELMS[p.head], HPIV, add(add(neck, dir(g.headA), 1), fw2, 1)), { sep: IRON[0] });
  if (p.cz) st.part(frontCage, { sep: IRON[0] });
  // ---- near pauldron and arm, the gavel in its fist
  if (p.freeG) st.part((L) => gavel(st, L, [p.freeG[0], p.freeG[1]], p.freeG[2]));
  st.part((L) => {
    arm(st, L, shN, g.aN.mid, hN, IRON, false);
    const Ja = joint(P(shN), angOf(shN, g.aN.mid), 3), l2 = sculpt(L, Ja.pts([[3, -7.6], [11.5, -6.4], [11.5, 6.4], [3, 7.6]]), IRON, { bevel: 2.4, base: 0.46, contrast: 0.56, spec: true }); trim(L, l2, BRASS, { w: 1.2, only: (x, y) => Ja.st(x, y)[0] > 9.6 });
    const pc = P(shN), m = st.form(L, [at(shN, -9.5, 1), at(shN, -9, -4), at(shN, -6, -8), at(shN, -1, -10), at(shN, 4, -9), at(shN, 8, -5.5), at(shN, 9.5, -1), at(shN, 8.5, 3.5), at(shN, 4, 6), at(shN, -5, 6), at(shN, -8.5, 4)], IRON, { bevel: 5, base: 0.54, contrast: 0.6, fn: (x, y) => { const dx = x - pc[0], dy = y - pc[1]; return dy < -3 + dx * 0.22 ? 0.8 - 0.014 * (dx + 9) : 0.5 - 0.016 * (dx + 9) - 0.012 * dy; } });
    trim(L, m, BRASS, { w: 1.8, only: (x, y) => y > P(shN)[1] + 2 }); rivets(L, [at(shN, -6, 1), at(shN, -1, 2), at(shN, 4, 1)].map(P), IRON, m);
  }, { sep: IRON[0] });
  if (!p.freeG) st.part((L) => { gavel(st, L, hN, p.ga); st.stamp(L, FIST, FPIV, hN); if (p.two != null) st.stamp(L, FISTF, FPIV, hF); }, { sep: IRON[0] });
  else st.part((L) => st.stamp(L, FIST, FPIV, hN));
  // ---- the blows: where each lies, its smear, where its tell glints
  const cageAt = (ang, s) => add(hookF, dir(ang), s), rH = hypot(head[0] - shN[0], head[1] - shN[1]), aH = angOf(shN, head);
  const chips = (L, list) => { for (const [dx, h, w] of list) { const x = P(at(head, dx, 0))[0], s = dx < 0 ? -1 : 1; L.poly([[x - w, fy], [x + s * (w + 3), fy - h], [x + w, fy]], (px, py) => SM[py < fy - h * 0.55 ? 2 : 1]); } };
  if (name === 'scales') {
    if (j === 6 || j === 7) st.part((L) => smear(L, arc(hookF, 21, j === 6 ? -34 : 16, cF, 12).map(P), 21, SM, { side: 1 }));
    if (f.live) { st.hit(cageAt(cF, 10), cageAt(cF, 30), 10); if (j === 6) st.hit(cageAt(8, 23), cageAt(cF - 6, 23), 8); cutTo(st, f, { top: -60, low: -24, near: 47, far: 92 }); } else st.aim(cageAt(cF, 20));
  } else if (name === 'hammer') {
    if (j === 6 || j === 7) st.part((L) => smear(L, arc(shN, rH, aH + (j === 6 ? 64 : 58), aH + 5, 9).map(P), 13, SM, { side: -1 }));
    if (f.live) st.hit(mix(hN, head, j === 6 ? 0.2 : 0.1), at(head, 3, 3), j === 8 ? 8 : 10); else st.aim(head);
    if (f.live) cutTo(st, f, { top: -60, near: 35, far: 74 });
    if (j === 7 || j === 8) st.part((L) => chips(L, j === 7 ? [[-11, 9, 3], [10, 13, 3], [17, 7, 2]] : [[-15, 5, 2], [14, 8, 3], [22, 4, 2]]));
  } else if (name === 'sold') {
    if (j === 5 || j === 6) st.part((L) => smear(L, arc(shN, rH, aH + (j === 5 ? 60 : 72), aH + 5, 9).map(P), 13, SM, { side: -1 }));
    if (f.live) st.hit(mix(hN, head, 0.4), at(head, 2, 4), j === 6 ? 10 : 8); else st.aim(head);
    if (j === 6 || j === 7) st.part((L) => chips(L, j === 6 ? [[-13, 9, 3], [12, 12, 3], [19, 6, 2]] : [[-17, 6, 2], [16, 8, 3], [24, 4, 2]]));
  } else if (name === 'lot') { st.aim(hookF); if (j === 5) st.part((L) => smear(L, arc(hookF, 23, -60, 60, 8).map(P), 10, SM, { side: 1 })); }
  else if (name === 'bid') {
    st.aim(p.handF === 'point' ? at(hF, 2, -7) : at(hF, 0, -3));
    if (p.call) st.part((L) => { const m = add(add(neck, dir(g.headA), 6), fw2, 17); for (let i = 0; i < p.call; i++) { const pts = arc(m, 5 + i * 5 + (p.call - 1) * 2, 96, 158, 6).map(P); for (let q = 0; q + 1 < pts.length; q++) ln(L, pts[q], pts[q + 1], BRASS[i === p.call - 1 ? 3 : 5]); } });
  } else st.aim(at(hookF, 0, 12));
  if (dead >= 5 && dead <= 7) st.part((L) => { for (const [x, i] of [[52, 0], [-56, 1]]) { const q = P([x + (i ? -1 : 1) * (dead - 5) * 2, -26 - (dead - 5) * 11 - i * 5]); L.poly([[q[0] - 3, q[1] + 5], [q[0], q[1] - 6], [q[0] + 3, q[1] + 2], [q[0] + 1, q[1] + 7]], SOUL[4]); L.rect(R(q[0]) - 1, R(q[1]), 2, 3, SOUL[5]); L.rect(R(q[0]) - 1, R(q[1]) + 8, 2, 3, SOUL[3]); } });
  const x0 = min(hip[0] - 20, neck[0] - 19), x1 = max(hip[0] + 21, neck[0] + 18), top = min(-12, neck[1] - 11);
  return st.done({ body: [x0, top, x1 - x0, -top], anch, fl: dead < 3 ? [wick.map(R)] : [], keep: (c) => GLOW.has(c), crumbleK: dead >= 7 ? [0.3, 0.68, 1][dead - 7] : 0, cell: 8, spread: 22 });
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

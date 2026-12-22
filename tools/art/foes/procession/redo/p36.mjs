// The Starved Astronomer (Black Procession 36, the Frozen Observatory). A man who forgot to eat for looking up. He has
// grown into a heron: one long shank planted and the other drawn up under him, the tatters of an academician's gown
// folded on his back like wings, a starched ruff, and out of it a bare neck twice as long as a neck should be. The
// telescope went into his eye socket the wrong way round and stayed: its great barrel is his face, its draws run out
// thinner and thinner to a point of cold light, a beak, and his jaw hangs under it. Below the ribs there is no belly:
// a little orrery turns there, a lit moon on brass rings. Two fingers of his far hand are a pair of steel dividers; the
// near one, folded back, trails a chart of the stars. Faces right, soles on y = 0. Painted on the redo stage
// (_stage.mjs); head, hands and shoes are hand-pixelled grids; the telescope and the dividers are drawn in snapped
// frames. The gown's longest rags are runtime cloth and the chart swings from his fist by itself
// (src/foes/procession_arts/p36.js): draw() only says where they hang.
import { stage, joint, angOf, sculpt, drape, smear, ikp, add, sub, dir, len, at, mix, dim, grid, clamp, lerp, hash, R, sin, cos, abs, min, max, floor, ceil, PI, PAL, LIGHT } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_DEAD: D, FOES_GARRISON: G, BOSSES_3: B3, ZOMBIE: ZB, BOSSES_2: B2, ARMS } = PAL, V = B2.vellum;
const SKIN = [V[0], V[2], V[3], V[4], V[5], V[6]], BONE = D.bone, GOWN = D.hood, FACE = D.hemp, LINEN = ARMS.silver, BRASS = B3.brass, STEEL = ARMS.silver, HAIR = ZB.fleshB, GLOW = G.storm, PAPER = D.parch, HIDE = D.hemp;
const SKINF = dim(SKIN, 1), SLOP = [HIDE[0], HIDE[1], HIDE[1], HIDE[2], HIDE[3]], HOSE = HAIR, HOSEF = dim(HOSE, 1);
const STONE = PAL.ENV.pool, INKED = D.marrow[0], SMEAR = [GLOW[1], GLOW[2], GLOW[3], GLOW[4]], SHEET = [PAPER[2], PAPER[3], PAPER[4], PAPER[5]], METAL = [STEEL[1], STEEL[2], STEEL[3], STEEL[4]];
const KEEP = new Set([GLOW[2], GLOW[3], GLOW[4], BRASS[6], STEEL[4]]), keep = (c) => KEEP.has(c);

// ---------------------------------------------------------------- hand-pixelled parts
const LEG = {
  a: SKIN[0], b: SKIN[1], c: SKIN[2], d: SKIN[3], e: SKIN[4], f: SKIN[5],
  h: HAIR[1], i: HAIR[2], j: HAIR[3], J: HAIR[4],
    1: BRASS[1], 2: BRASS[2], 3: BRASS[3], 4: BRASS[4], 5: BRASS[5], 6: BRASS[6],
  T: BONE[5], q: BONE[3], x: D.marrow[0], r: GOWN[3],
  k: FACE[0], l: FACE[1], m: FACE[2], n: FACE[3], o: FACE[4],
};
const FARL = { ...LEG, b: SKIN[0], c: SKIN[1], d: SKIN[2], e: SKIN[3], f: SKIN[4], m: FACE[1], n: FACE[2], o: FACE[3], 4: BRASS[3], 5: BRASS[4] };
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));

// the head: a bald crown, the temple and the cheek fallen in, the brass collar the telescope is let into, the upper teeth
// bare. Three tilts: dn (about level), up (thrown back to the sky), low (pitched forward). pivot: the base of the skull;
// eye: where the barrel sits; hair: where the last of it hangs; jaw: where the mandible hinges; mouth: the dark of it
const HEAD_PX = {
  dn: { pivot: [4, 11], eye: [9, 5], hair: [1, 6], jaw: [5, 10], drop: [0, 1], px: `
    ...ddeee.....
    .cdeefffee...
    .cdeeffffee..
    cddeeeffffe..
    cddeedddc44..
    bcddbbbc454..
    bcccbabb543..
    .bddcbbb542..
    .bccddcb432..
    ..bbccdcb32..
    ...bccddccedc
    ....bbdeTbTbT` },
  up: { pivot: [6, 11], eye: [6, 3], hair: [1, 9], jaw: [10, 9], drop: [0.5, 0.2], px: `
    ....2344.....
    ..cb34454b...
    .debc445cbd..
    deedcbbbbdeT.
    effedbabbcdb.
    effeedbbbcdT.
    effeeddcbccb.
    deeeeddccbcT.
    cdeedddcbbb..
    .cdddccbbb...
    ..cccbbbb....
    ...bbcbb.....` },
  low: { pivot: [2, 6], eye: [9, 8], hair: [1, 4], jaw: [2, 7], drop: [-0.6, 0.8], px: `
    ....cddeed...
    ..cddeefffe..
    .cdddeefffee.
    .ccddeeefffe.
    bccdddeeeefe.
    bbccdddbceed.
    .bbccdbabcd4.
    ..bcdccbbb454
    ..dcddccb4543
    .Tbdcdccb4432
    ..bTbdccb332.
    ...bTbdcb3...
    ....bTbb.....` },
};
const HEAD = mk(HEAD_PX, LEG);
const JAW_PX = {
  dn: { pivot: [0, 0], tip: [7, 2], px: `
    bcd.....
    bccd....
    .bcdTbTbT
    .abcdeed
    ...bbcc.` },
  up: { pivot: [0, 6], tip: [1, 0], px: `
    .Td
    .bed
    Tdec
    bdec
    Tced
    bcdc
    cdcb
    bcb.` },
  low: { pivot: [0, 0], tip: [5, 6], px: `
    bc.....
    bcd....
    abcdT..
    .abcdb.
    ..abcdT
    ...abcdb
    ....abcd
    .....abb` },
};
const JAW = mk(JAW_PX, LEG);
// the shoe: a scholar's, buckled, gone at the seams. flat: planted; toe: pushing off; hang: drawn up. pivot: the ankle
const SHOE_PX = {
  flat: { pivot: [3, 3], px: `
    ..mno......
    ..lmmn4....
    .llmmm55n..
    .klmmmm4mno
    kkllmmmmmmo
    kk.kkllllll` },
  toe: { pivot: [3, 3], px: `
    ..mno....
    .llmn4...
    kllmm55..
    kklmmm4n.
    kk.lmmmmo
    ...kllmmn
    .....kllm` },
  hang: { pivot: [3, 1], px: `
    .lmno
    .lmmn4
    kllm55
    kklmm4
    kk.lmno
    ...llmn
    ....lmn
    .....km` },
};
const SHOE = mk(SHOE_PX, LEG), SHOEF = mk(SHOE_PX, FARL);
// the near hand, shut on the roll of the chart. pivot: the wrist
const HAND = { pivot: [2, 0], img: grid(rows(`
    .cdd.
    .cdde.
    bcdeed
    bcdede
    .cdede
    .bcbcd
    ..b.c.`), LEG) };
// the moon that turns where his belly was: lit from the upper left, a sea on it, its far limb dark
const MOON_PX = `
    ..444..
    .44443.
    4443342
    4433332
    4333221
    .32221.
    ..211..`, moonOf = (a, b, c, d) => grid(rows(MOON_PX), { 1: a, 2: b, 3: c, 4: d });
const MOON = moonOf(GLOW[1], GLOW[2], GLOW[3], GLOW[4]);
const MOONS = { 1: moonOf(GLOW[2], GLOW[3], GLOW[4], GLOW[4]), 2: moonOf(GLOW[3], GLOW[4], GLOW[4], GLOW[4]), '-1': moonOf(GLOW[0], GLOW[1], GLOW[2], GLOW[3]), '-2': moonOf(GLOW[0], GLOW[0], GLOW[1], GLOW[2]), '-3': moonOf(D.marrow[1], D.marrow[1], GLOW[0], GLOW[1]) };
// ... and the same held up (the wrist below it)
const HANDUP = { pivot: [2, 6], img: grid(rows(`
    ..d.e.
    .ddeed
    dedeee
    cdedee
    bcdeed
    .ccde.
    .bcd.`), LEG) }, handOf = (A) => (A.w[1] < A.e[1] - 6 && A.w[1] < A.s[1] ? HANDUP : HAND);
// the far hand: the palm and two curled fingers; the dividers' brass head sits where the other two were
const DHAND = { pivot: [1, 2], head: [6, 3], img: grid(rows(`
    .cdd.....
    cdded45..
    bcddd4654
    .bcdc3542
    ..bdcb32.
    ..bcbc...
    ...b.b...`), LEG) };

// ---------------------------------------------------------------- the clips
export const plan = {
  stride: 2,
  classes: { beak: 'heavy' },
  distances: { beak: 0 },
  clips(make) {
    make('march', 16, 4, () => ({ walk: true, adv: 2 }), true);   // twice the keys at the roster's own pace: long slow strides
    make('elsewhere', 11, [3, 3, 3, 3, 5, 4, 4, 6, 7, 6, 5], (j) => ({ away: j }));   // he saw it coming through the lens
  },
};
const TH = 16, SK = 16, UA = 12, FA = 13, NK = [9, 9, 8];   // thigh, shank, upper arm, forearm, the three bends of the neck: none of them ever changes
// a foot in the walk: ten keys planted (2 px back each, as the body goes on), six in the air: folded up, carried over, let down
const STEP = [10, 8, 6, 4, 2, 0, -2, -4, -6, -8, -8, -5, 0, 6, 10, 11], LIFT = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 11, 16, 14, 8, 3];
const run = (a0, steps) => { let a = a0; return steps.map((d) => (a += d)); };

// every move, key by key (14 keys: 0-2 the gather, 3-4 the held tell, 5 the release, 6-8 the blow, 9-13 the recovery).
// Names as in poseOf below.
const MOVES = {
  // the beak to the zenith, the neck run out straight, everything else hung from it: moonlight fills the glass; then the
  // head is flung down and the draws slam shut into the barrel, the moon goes out of it, and the kick throws him back
  lunar: {
    hx: [-3, -4, -4, -3, -3, -2, 0, -1, -2, -8, -7, -5, -4, -3], hy: [-32, -30, -32, -34, -34, -33, -29, -28, -29, -32, -31, -32, -33, -33],
    lean: [10, 15, 4, -4, -5, 6, 30, 33, 30, -5, 2, 6, 8, 8], hd: [[7, -76], [3, -70], [2, -79], [0, -85], [0, -86], [9, -82], [20, -61], [22, -58], [21, -59], [-6, -79], [2, -76], [6, -78], [8, -78], [8, -78]],
    aim: [70, 84, 120, 171, 174, 129, 63, 60, 63, 105, 93, 81, 75, 72], ext: [0.6, 0.4, 0.8, 1.15, 1.15, 1, 0, 0, 0, 0.1, 0.4, 0.65, 0.8, 0.85], jaw: [1, 1, 2, 4, 4, 3, 4, 4, 3, 5, 3, 2, 2, 2],
    aN: [[-12, 22], [-8, 23], [-10, 22], [-8, 23], [-9, 23], [-15, 18], [-20, 12], [-22, 6], [-21, 10], [-9, 22], [-13, 21], [-12, 23], [-12, 23], [-12, 23]],
    aF: [[16, 16], [12, 20], [7, 23], [3, 24], [2, 24], [12, 20], [20, 9], [18, 13], [18, 12], [23, -1], [19, 11], [17, 15], [18, 14], [18, 14]],
    div: [[28, 24], [20, 16], [8, 12], [0, 8], [0, 8], [20, 24], [50, 50], [36, 44], [34, 36], [76, 50], [44, 38], [28, 30], [28, 26], [28, 26]],
    fF: [[7, 13, 'hang'], [6, 10, 'hang'], [7, 15, 'hang'], [8, 18, 'hang'], [8, 18, 'hang'], [12, 9, 'hang'], [14, 0], [14, 0], [14, 0], [14, 0], [13, 2, 'toe'], [10, 8, 'hang'], [8, 12, 'hang'], [7, 14, 'hang']],
    fall: [-16, -21, -12, -6, -5, -18, -38, -48, -38, 2, -10, -19, -15, -15], orb: run(0, [0.35, 0.6, 0.9, 1.2, 1.35, 1.4, 1.2, 0.9, 0.7, 0.6, 0.5, 0.45, 0.4, 0.4]), lit: [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0], glass: [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    ball: [0, 0, 0, 3, 4.5, 4.5, 0, 0, 0, 0, 0, 0, 0, 0], crest: [0, 1, -1, 0, 0, 2, 3, 2, 0, -3, -1, 1, 0, 0],
  },
  // the chart flung open flat over his head, rod to rod, its stars alight; then snapped down before him like a cloth, and
  // they fly off the face of it
  stars: {
    hx: [-3, -2, -4, -6, -6, -3, 3, 5, 4, 2, 0, -2, -3, -3], hy: [-33, -30, -32, -33, -34, -32, -30, -29, -30, -31, -32, -33, -33, -33],
    lean: [12, 22, 8, -5, -6, 8, 27, 31, 26, 20, 15, 11, 9, 8], hd: [[8, -77], [18, -72], [4, -75], [-4, -72], [-5, -72], [9, -76], [28, -71], [32, -67], [28, -69], [22, -72], [16, -75], [11, -77], [9, -78], [8, -78]],
    aim: [70, 60, 84, 90, 90, 81, 72, 63, 69, 72, 75, 72, 72, 72], ext: [0.7, 0.5, 0.3, 0, 0, 0.5, 0.7, 0.6, 0.7, 0.8, 0.85, 0.85, 0.85, 0.85], jaw: [1, 0, 2, 3, 4, 4, 5, 3, 3, 2, 2, 2, 2, 2],
    aN: [[-15, 19], [-18, 12], [-21, -8], [-9, -22], [-10, -22], [6, -23], [13, -13], [14, -4], [13, 6], [9, 21], [0, 23], [-6, 23], [-10, 23], [-12, 23]],
    aF: [[16, 16], [14, 19], [22, 4], [21, -13], [21, -13], [23, -4], [4, 23], [2, 23], [8, 22], [13, 19], [16, 17], [18, 15], [18, 14], [18, 14]],
    div: [[24, 20], [30, 14], [96, 22], [163, 12], [163, 12], [112, 26], [4, 20], [0, 16], [10, 20], [18, 24], [24, 26], [28, 26], [28, 26], [28, 26]],
    fF: [[7, 12, 'hang'], [8, 6, 'hang'], [8, 3, 'toe'], [8, 0], [8, 0], [14, 8, 'hang'], [22, 0], [22, 0], [22, 0], [20, 2, 'toe'], [15, 7, 'hang'], [10, 11, 'hang'], [8, 13, 'hang'], [7, 14, 'hang']],
    fall: [-15, -22, -26, -4, -2, -22, -46, -38, -20, -14, -18, -17, -14, -15], orb: run(0, [0.35, 0.6, 0.9, 1.2, 1.35, 1.4, 1.2, 0.9, 0.7, 0.6, 0.5, 0.45, 0.4, 0.4]), lit: [0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    chart: [
      [[0, 3], [-2, 12], [-6, 20], [-10, 26]], [[0, 2], [-5, 11], [-12, 18], [-20, 21]], [[0, 0], [-8, 9], [-13, 20], [-13, 33], [-8, 45]],
      [[0, -14], [15, -17], [31, -21], [46, -22]], [[0, -14], [15, -19], [31, -23], [46, -23]],
      [[0, 0], [-11, -9], [-26, -11], [-39, -3], [-46, 9]], [[0, 0], [5, 9], [5, 20], [0, 31], [-7, 40]], [[0, 0], [3, 11], [0, 22], [-7, 32], [-16, 39]],
      [[0, 1], [1, 12], [-3, 23], [-9, 33], [-18, 40]], [[0, 3], [3, 14], [2, 25], [-3, 33]], [[0, 5], [1, 13], [0, 21], [-3, 28]], [[0, 5], [-2, 12], [-5, 19], [-9, 26]], [[0, 5], [0, 13], [1, 21], [3, 28]], [[0, 5], [-1, 13], [-2, 21], [-3, 28]]],
    crest: [0, 1, 2, -1, -1, 2, 3, 1, -1, 0, 0, 0, 0, 0],
  },
  // bent double round his own lit belly, both hands cupped under it, the neck hung over like a hook, and everything loose
  // on him lifting; then he springs open
  gravity: {
    hx: [-3, -4, -6, -8, -8, -6, -1, -2, -3, -8, -6, -4, -3, -3], hy: [-34, -32, -32, -31, -30, -31, -34, -33, -32, -32, -33, -33, -33, -33],
    lean: [3, 28, 54, 72, 75, 30, -12, -13, -8, -1, 4, 7, 8, 8], hd: [[6, -81], 0, 0, 0, 0, [16, -76], [-14, -82], [-15, -80], [-9, -80], [-2, -80], [4, -79], [7, -78], [8, -78], [8, -78]],
    na: [0, [136, 92, 62], [128, 76, 30], [116, 60, 6], [113, 55, 0], 0, 0, 0, 0, 0, 0, 0, 0, 0],
    aim: [84, 54, 30, 9, 6, 90, 129, 126, 105, 93, 81, 75, 72, 72], ext: [0.8, 0.5, 0.2, 0, 0, 0.6, 1.1, 1.05, 1, 0.9, 0.85, 0.85, 0.85, 0.85], jaw: [2, 1, 1, 0, 0, 4, 5, 5, 4, 3, 2, 2, 2, 2],
    aN: [[-13, 21], [-9, 21], [-7, 20], [-9, 19], [-10, 18], [6, 19], [-22, -8], [-23, -5], [-21, 6], [-17, 16], [-13, 20], [-12, 22], [-12, 23], [-12, 23]],
    aF: [[20, 9], [12, 19], [4, 19], [1, 17], [0, 16], [18, 6], [23, -8], [24, -5], [24, 2], [22, 9], [19, 13], [18, 14], [18, 14], [18, 14]],
    div: [[50, 30], [10, 12], [24, 10], [38, 10], [44, 10], [60, 30], [112, 56], [106, 54], [84, 44], [54, 34], [34, 28], [28, 26], [28, 26], [28, 26]],
    fF: [[7, 16, 'hang'], [9, 6, 'hang'], [9, 0], [9, 0], [9, 0], [9, 0], [9, 0], [9, 0], [9, 0], [9, 2, 'toe'], [8, 7, 'hang'], [7, 11, 'hang'], [7, 13, 'hang'], [7, 14, 'hang']],
    fall: [-10, -34, -84, -122, -128, -92, -48, -30, -14, -8, -13, -17, -15, -15], flare: [1, 1, 1.1, 1.3, 1.4, 1.3, 1.4, 1.3, 1.1, 1, 1, 1, 1, 1], fan: [0, 0, [9, -4], [35, -10], [38, -12], [14, 5], 0, 0, 0, 0, 0, 0, 0, 0], drop: [-13, -30, -82, -136, -146, -100, -20, -10, -8, -9, -14, -15, -14, -14],
    out: [0, 0, [9, 7], [12, 10], [12, 11], [9, 5], 0, 0, 0, 0, 0, 0, 0, 0],
    orb: run(0, [0.4, 0.7, 1, 1.3, 1.45, 1.5, 1.5, 1.4, 1.2, 0.9, 0.7, 0.5, 0.4, 0.4]), lit: [0, 1, 1, 2, 2, 2, 2, 2, 1, 1, 0, 0, 0, 0], glass: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0], crest: [0, 2, 1, 0, 0, -2, -3, -1, 1, 0, 0, 0, 0, 0],
  },
  // the heron's stab: the neck folded back on itself, the beak run in, one foot drawn up; then the whole neck goes out at
  // once and the draws after it, down at the floor before him, and it sticks there
  beak: {
    hx: [-3, -4, -6, -8, -9, -2, 5, 6, 6, 4, 5, -5, -8, -4], hy: [-34, -32, -29, -26, -25, -29, -27, -26, -26, -28, -26, -27, -32, -33],
    lean: [10, 12, 12, 10, 8, 20, 50, 53, 52, 47, 51, 36, -6, 5], hd: [[8, -80], [5, -74], [-3, -66], [-11, -60], [-13, -59], [17, -64], [52, -35], [53, -33], [53, -33], [47, -35], [50, -34], [38, -43], [-6, -79], [6, -77]],
    aim: [75, 78, 81, 81, 81, 63, 45, 45, 45, 48, 48, 60, 108, 78], ext: [0.85, 0.5, 0.2, 0, 0, 0.5, 1.15, 0.9, 0.95, 1, 1, 1, 0.95, 0.9], jaw: [2, 1, 0, 1, 2, 4, 5, 3, 2, 0, 0, 1, 5, 3],
    stick: [0, 0, 0, 0, 0, 0, [89, -5], [88, -4], [88, -4], [88, -4], [88, -4], 0, 0, 0], hk: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'low', 0, 0],
    aN: [[-13, 21], [-18, 15], [-22, 4], [-22, -9], [-21, -11], [-23, 4], [-23, -4], [-22, 0], [-20, 7], [-16, 15], [-19, 10], [-23, 3], [-20, -4], [-13, 21]],
    aF: [[18, 13], [16, 16], [18, 13], [21, 9], [20, 9], [16, 16], [-6, 22], [-4, 22], [0, 23], [6, 22], [2, 23], [8, 22], [23, 2], [19, 13]],
    div: [[30, 26], [40, 16], [60, 10], [78, 8], [80, 8], [40, 10], [-30, 14], [-26, 14], [-12, 14], [4, 16], [-8, 14], [8, 18], [80, 50], [34, 32]],
    fF: [[7, 17, 'hang'], [9, 10, 'hang'], [11, 3, 'toe'], [11, 0], [11, 0], [17, 8, 'hang'], [23, 0], [23, 0], [23, 0], [23, 0], [23, 0], [22, 2, 'toe'], [15, 6, 'hang'], [9, 12, 'hang']],
    fall: [-10, -20, -30, -34, -36, -40, -66, -56, -36, -26, -38, -44, 6, -19], orb: run(0, [0.4, 0.5, 0.7, 0.9, 1, 1.1, 1, 0.7, 0.5, 0.45, 0.4, 0.4, 0.4, 0.4]), glass: [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    crest: [0, 0, 1, 2, 1, 2, 3, 1, -1, 0, 1, 2, -3, 1],
  },
};
// what is not a drill: struck, hopping back, seeing it come, and the end of him
const ACTS = {
  hurt: {
    hx: [-5, -8, -7, -5, -4], hy: [-32, -32, -31, -32, -33], lean: [2, -14, -10, 1, 6], hd: [[4, -80], [-13, -80], [-13, -76], [2, -77], [7, -78]], aim: [90, 126, 102, 81, 75], ext: [0.6, 0.3, 0.5, 0.7, 0.8], jaw: [4, 5, 4, 3, 2],
    aN: [[-16, 17], [-21, 6], [-18, 14], [-14, 20], [-12, 22]], aF: [[21, 8], [23, -5], [21, 8], [17, 16], [18, 14]], div: [[50, 40], [90, 60], [60, 44], [26, 30], [28, 28]],
    fF: [[9, 5, 'hang'], [11, 0], [11, 0], [9, 5, 'hang'], [7, 12, 'hang']], fall: [-8, 14, 8, -8, -13], orb: run(0, [0.4, 0.2, 0.2, 0.3, 0.4]), crest: [2, 3, -2, -1, 0],
  },
  // a hop back, his gown beaten once like wings, and down again on the one leg
  dodge: {
    hx: [-3, -4, -4, -4, -4, -3, -3, -3], hy: [-32, -26, -40, -45, -43, -33, -28, -32], lean: [12, 26, 18, 6, 2, 14, 20, 10], hd: [[9, -76], [18, -70], [15, -83], [6, -91], [1, -89], [8, -78], [13, -72], [9, -77]], aim: [72, 66, 69, 78, 84, 75, 66, 72], ext: [0.8, 0.5, 0.4, 0.4, 0.5, 0.7, 0.7, 0.85], jaw: [2, 1, 3, 3, 2, 1, 1, 2],
    aN: [[-14, 20], [-16, 17], [-23, -3], [-22, -8], [-24, 1], [-18, 15], [-10, 21], [-12, 23]], aF: [[17, 15], [14, 18], [22, 0], [22, -7], [24, 2], [19, 13], [15, 18], [18, 14]], div: [[28, 26], [20, 16], [60, 40], [80, 50], [60, 40], [30, 30], [20, 24], [28, 26]],
    fN: [[-2, 0], [-2, 0], [2, 7, 'hang'], [2, 14, 'hang'], [-1, 10, 'hang'], [-2, 0], [-2, 0], [-2, 0]], fF: [[7, 10, 'hang'], [7, 0], [9, 14, 'hang'], [8, 22, 'hang'], [8, 18, 'hang'], [8, 10, 'hang'], [8, 8, 'hang'], [7, 13, 'hang']],
    fall: [-16, -14, -46, -84, -72, -30, -6, -14], flare: [1, 1, 1.3, 1.7, 1.6, 1.2, 1, 1], orb: run(0, [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4]), crest: [0, 1, 2, 0, -2, -3, 0, 0],
  },
  // (keys 2 to 5 he is only the stars he is made of; the controller moves him between 3 and 4)
  away: {
    hx: [-4, -5, -4, -4, -3, -3, -3, -4, -2, -3, -3], hy: [-33, -31, -33, -33, -33, -33, -31, -31, -32, -33, -33], lean: [2, -6, 0, 0, 8, 8, 14, 18, 2, 12, 9], hd: [[11, -78], [-4, -80], [0, -82], [0, -82], [8, -78], [8, -78], [15, -74], [22, -70], [-3, -78], [15, -76], [9, -78]],
    aim: [81, 87, 87, 87, 72, 72, 60, 51, 102, 60, 72], ext: [1, 1.1, 1, 1, 0.85, 0.85, 0.5, 0.3, 0.5, 0.7, 0.85], jaw: [3, 3, 2, 2, 2, 2, 2, 4, 5, 4, 2],
    aN: [[-14, 20], [-19, 12], [-20, 10], [-20, 10], [-12, 23], [-12, 23], [-18, 12], [-21, 5], [-20, 8], [-19, 10], [-13, 22]], aF: [[20, 10], [22, 4], [22, 2], [22, 2], [18, 14], [18, 14], [20, 10], [22, 4], [16, 16], [21, 8], [18, 14]], div: [[40, 30], [60, 44], [60, 44], [60, 44], [28, 26], [28, 26], [40, 30], [70, 50], [30, 40], [50, 40], [28, 28]],
    fF: [[7, 14, 'hang'], [7, 16, 'hang'], [7, 16, 'hang'], [7, 16, 'hang'], [7, 14, 'hang'], [7, 14, 'hang'], [10, 6, 'hang'], [14, 0], [13, 0], [12, 3, 'toe'], [8, 11, 'hang']],
    fall: [-14, -6, -10, -10, -15, -15, -30, -26, -4, -22, -14], orb: run(0, [0.4, 0.8, 1, 1, 1, 1, 0.8, 0.6, 0.5, 0.4, 0.4]), lit: [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0], glass: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], crest: [0, -1, 0, 0, 0, 0, 2, 3, -3, 2, 0],
  },
  // he folds up joint by joint: the neck first, then the knees, then the back; the glass breaks on the stone; and the
  // little orrery runs down and stops last of all
  death: {
    hx: [-5, -5, -4, -5, -7, -9, -10, -10, -10, -10], hy: [-33, -32, -28, -22, -18, -15, -13, -12, -12, -12], lean: [-8, -2, 12, 26, 42, 58, 70, 77, 80, 80], hd: [[-9, -82], [1, -81], 0, 0, 0, 0, 0, 0, 0, 0],
    na: [0, 0, [152, 112, 74], [128, 82, 40], [114, 72, 46], [100, 72, 60], [88, 68, 68], [82, 64, 74], [80, 62, 76], [80, 62, 76]],
    aim: [126, 99, 57, 36, 45, 57, 66, 75, 78, 78], ext: [0.7, 0.8, 0.85, 0.7, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6], jaw: [5, 4, 4, 2, 2, 1, 1, 1, 0, 0], stick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    aN: [[-21, 6], [-14, 18], [-8, 23], [-9, 22], [-13, 20], [-16, 17], [-18, 15], [-19, 14], [-19, 15], [-19, 15]], aF: [[23, -5], [20, 10], [12, 21], [10, 22], [14, 18], [18, 13], [21, 9], [22, 8], [22, 8], [22, 8]], div: [[90, 56], [50, 40], [20, 26], [24, 30], [44, 34], [62, 30], [74, 24], [82, 20], [84, 18], [84, 18]],
    fN: [[-2, 0], [-2, 0], [-2, 0], [-4, 1, 'toe'], [-9, 0, 'toe'], [-15, 0, 'toe'], [-20, 0, 'toe'], [-22, 0, 'toe'], [-22, 0, 'toe'], [-22, 0, 'toe']], fF: [[10, 4, 'hang'], [11, 0], [11, 0], [9, 0, 'toe'], [4, 0, 'toe'], [-3, 0, 'toe'], [-9, 0, 'toe'], [-11, 0, 'toe'], [-11, 0, 'toe'], [-11, 0, 'toe']],
    fall: [8, -6, -18, -30, -40, -54, -66, -72, -74, -74], orb: run(0, [0.5, 0.7, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1]), lit: [0, 1, 1, 0, 0, 0, -1, -1, -2, -3], rest: [0, 0, 0, 0, 0, 0, [9, -10], [20, -9], [25, -9], [26, -9]], glass: [0, 0, 0, -1, -1, -1, -1, -1, -1, -1], crest: [3, 0, 1, 2, 1, 1, 0, 0, 0, 0],
  },
};
const TURNED = ['flat', 'toe', 'hang'];

// hx, hy: the hip; lean: the trunk; br: his breath; hd: where the base of the skull is held (the neck finds its own S to
// it), or na: the angles of the neck's three bends; aim: the telescope's angle (90 level, less is down), or stick: the
// spot of floor its end is in; ext: how far its draws are out; jaw: px it hangs; aN, aF: each wrist from its shoulder;
// div: [the dividers' angle, how far they stand open]; fN, fF: [ankle x, px lifted, how the shoe is held]; fall: the
// angle the gown falls at, flare: how it spreads; orb: the orrery's turn, lit: its light; glass: the lens's
function poseOf(f) {
  const j = f.j, a = f.a;
  const p = { hx: -3, hy: -33, lean: 8, br: 0, hd: [8, -78], na: 0, aim: 72, ext: 0.85, jaw: 2, aN: [-12, 23], aF: [18, 14], div: [28, 26], fN: [-2, 0, 'flat'], fF: [7, 14, 'hang'], fall: -15, flare: 1, orb: a, lit: 0, glass: 0, crest: 0, sway: 0, stick: 0, out: 0, rest: 0, fan: 0, hk: 0, drop: undefined, chart: 0, ball: 0 };
  const M = MOVES[f.name] || (f.away !== undefined ? ACTS.away : ACTS[f.name]);
  if (M) { for (const q of Object.keys(M)) if (q !== 'kink') p[q] = M[q][j]; for (const q of ['fN', 'fF']) if (p[q].length < 3) p[q] = [...p[q], 'flat']; return p; }
  if (f.name === 'idle') {
    // he breathes under it, but the head is held dead still in the air; then it is somewhere else, looking at another thing
    const b = sin(a), b2 = sin(a - 1), b3 = sin(a - 1.9), B = j >= 4 && j < 7;
    p.br = R(b * 0.9); p.hd = B ? [12, -80] : j === 7 ? [10, -78] : [8, -78]; p.aim = B ? 78 : 72; p.jaw = [2, 2, 3, 3, 1, 1, 1, 2][j]; p.ext = [0.7, 0.7, 0.85, 1, 1, 1, 0.85, 0.7][j];
    p.div = [28, [26, 26, 30, 38, 42, 38, 30, 26][j]]; p.aN = [-12 - R(b2 * 0.6), 23]; p.aF = [18, 14 + R(b2)]; p.fall = -15 + b3 * 2.4; p.fF = [7, 14 + R(b2), 'hang']; p.crest = [0, 0, 0, 0, 2, 1, 0, -2][j];
  } else if (f.walk) {
    // a wader: the foot comes up slow and folded and is set down with care; the head stays where it is in the room for
    // three keys while he walks under it, then goes to its next place at once
    const pn = j, pf = (j + 8) % 16, md = (q) => (LIFT[q] ? TURNED[q === 10 ? 1 : 2] : 'flat'), n = j & 7, w = sin(a);
    p.fN = [-2 + STEP[pn], LIFT[pn], md(pn)]; p.fF = [-2 + STEP[pf], LIFT[pf], md(pf)];
    p.hy = [-31, -31, -32, -33, -34, -34, -33, -32][n]; p.hx = -2; p.lean = [15, 14, 13, 11, 10, 11, 13, 15][n]; p.sway = R(cos(a) * 2);
    p.hd = [[13, -77], [11, -77], [9, -77], [7, -77], [5, -77], [3, -77], [7, -79], [13, -78]][n]; p.aim = n > 5 ? 78 : 72; p.jaw = [3, 2, 2, 1, 1, 1, 2, 3][n]; p.ext = [0.7, 0.85, 0.85, 0.85, 0.85, 0.85, 0.7, 0.6][n];
    p.aN = [-12 - R(w * 3), 22]; p.aF = [18 + R(w * 2), 13 + R(sin(a * 2))]; p.div = [28 + R(w * 8), [44, 40, 32, 24, 20, 24, 32, 40][n]];   // pacing the floor off with his dividers
    p.fall = [-24, -22, -20, -18, -17, -17, -19, -23][n]; p.crest = [2, 2, 1, 0, 0, 0, -2, 3][n];
  }
  return p;
}

// ---------------------------------------------------------------- the skeleton
// the neck's three bends, folded into an S so that its end comes to where the head is held: tighter the nearer that is
function neckTo(root, q) {
  const c = angOf(root, q), d = min(len(sub(q, root)), 25.9), end = (z) => add(add([dir(c - z)[0] * NK[0], dir(c - z)[1] * NK[0]], dir(c + z), NK[1]), dir(c - z * 0.6), NK[2]);
  let lo = 0, hi = 118; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (len(end(m)) > d) lo = m; else hi = m; }
  const z = (lo + hi) / 2, t = c - angOf([0, 0], end(z)); return [c - z + t, c + z + t, c - z * 0.6 + t];
}
function solve(p) {
  const hip = [p.hx, p.hy], T = (s, t) => add(add(hip, dir(180 - p.lean), s), dir(90 - p.lean), t), up = (q) => at(q, 0, -p.br), sw = p.sway || 0;
  const shN = up(at(T(23, -3), -sw, 0)), shF = up(at(T(23, 4), sw, 0)), root = up(T(27, 2)), na = p.na || neckTo(root, p.hd), N = [];
  na.forEach((a, i) => N.push(add(i ? N[i - 1] : root, dir(a), NK[i])));
  const skull = N[2], hk = p.hk ? p.hk : p.aim > 112 ? 'up' : p.aim < 50 ? 'low' : 'dn', H = HEAD[hk], eye = at(skull, H.eye[0] - H.pivot[0], H.eye[1] - H.pivot[1]);
  if (p.stick) { p.aim = angOf(eye, p.stick); p.ext = clamp((len(sub(p.stick, eye)) - 18) / 22, 0, 1.2); }
  const leg = (h, [x, lift, mode]) => { const an = [x, -3 - lift], q = ikp(h, an, TH, SK, -1); return { h, k: [q.mid[0], min(-3, q.mid[1])], an: q.end, mode }; };
  const arm = (s, v) => { const q = ikp(s, add(s, v), UA, FA, 1); return { s, e: [q.mid[0], min(-3, q.mid[1])], w: [q.end[0], min(-4, q.end[1])] }; };
  return { hip, T, shN, shF, root, N, na, skull, hk, H, eye, lN: leg(at(hip, 1, 0), p.fN), lF: leg(at(hip, 3, 0), p.fF), aN: arm(shN, p.aN), aF: arm(shF, p.aF) };
}

// ---------------------------------------------------------------- the parts
// a stick of an arm: the bone in the skin, a dark hollow between the two of the forearm, the elbow a knob
function armBones(st, L, A, far) {
  const Rp = far ? SKINF : SKIN;
  st.limb(L, A.s, A.e, 1.8, 1.3, Rp, { belly: 0, bevel: 1.3, base: 0.56, contrast: 0.66 }); st.limb(L, A.e, A.w, 1.9, 1.3, Rp, { belly: 0.1, bevel: 1.3, base: 0.56, contrast: 0.66 });
  const g0 = st.P(mix(A.e, A.w, 0.3)), g1 = st.P(mix(A.e, A.w, 0.75)); for (let q = 0; q <= 6; q++) L.px(R(lerp(g0[0], g1[0], q / 6)), R(lerp(g0[1], g1[1], q / 6)), Rp[1]);
  const e = st.P(A.e).map(R); L.rect(e[0] - 2, e[1] - 1, 4, 3, Rp[3]); L.rect(e[0] - 2, e[1] - 1, 3, 1, Rp[5]); L.rect(e[0] - 1, e[1] + 1, 3, 1, Rp[2]);
}
// the near sleeve: gathered at the shoulder, torn off short of the elbow
function sleeve(st, L, A) {
  const J = joint(st.P(A.s), angOf(A.s, A.e), 5);
  const M = sculpt(L, J.pts([[-3, -2.6], [-1, -3.8], [4, -4.2], [8.5, -4.8], [7, -2.6], [10.5, -1.4], [7.5, 0.2], [9.5, 2], [7, 2.8], [8, 4.4], [3, 4], [-1, 3.6], [-3, 2]]), GOWN, { bevel: 2.2, base: 0.58, contrast: 0.6, fn: (x, y, v) => { const [q, t] = J.st(x, y); return q < 0 ? v : v + (abs(t + 1.4 - q * 0.08) < 0.7 || abs(t - 1.8 - q * 0.1) < 0.6 ? -0.26 : 0); } });
  for (let t = -4; t <= 4; t++) { const c = J.at(4.5, t).map(R); if (M.a(c[0], c[1])) L.px(c[0], c[1], FACE[t < 0 ? 4 : 3]); }   // a doctor's braid round it
}
// a cylinder of turned metal (or bound leather) in a frame: hard bands along it, the glint a third of the way down
function tube(L, J, s0, s1, w0, w1, Rp, o = {}) {
  const lit = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1, n = Rp.length;
  L.poly(J.pts([[s0, -w0], [s1, -w1], [s1, w1], [s0, w0]]), (x, y) => {
    const [s, t] = J.st(x, y), w = lerp(w0, w1, clamp((s - s0) / (s1 - s0 || 1))), k = (t / w) * lit;
    let i = k > 0.72 ? n - 3 : k > 0.28 ? n - 1 : k > -0.05 ? n - 3 : k > -0.5 ? n - 4 : n - 5;
    if (o.dull && i === n - 1) i = n - 2; if (o.ring && s > s1 - 1) i--;
    return Rp[clamp(i, 0, n - 1)];
  });
}
// the telescope: the great barrel let into the face, three draws that slide out of it (each keeps its length: what shows
// of it is `ext`), the cup and the glass at the end. glass: 0 as ever, 1 alight, -1 cracked and out
const scopeLen = (ext) => { const v = 1 + ext * 8, w = 1 + ext * 6; return [11, 11 + v, 11 + 2 * v, 11 + 2 * v + w].map(R); };
// (tilted, its edges must climb in even steps: the angle is brought to the nearest slope of whole pixels, 1 in n)
const SLOPES = [0, 5.71, 9.46, 11.31, 14.04, 18.43, 26.57, 33.69, 45, 56.31, 63.43, 71.57, 75.96, 78.69, 84.29, 90];
const even = (a) => { const q = Math.round(a / 90) * 90, d = a - q; return q + Math.sign(d) * SLOPES.reduce((m, v) => (abs(v - abs(d)) < abs(m - abs(d)) ? v : m), 0); };
function scope(st, L, eye, p) {
  const J = joint(st.P(eye), even(p.aim), 0), [a, b, c, e] = scopeLen(p.ext), u = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1;
  tube(L, J, c - 1, e + 0.5, 2, 2, BRASS); tube(L, J, b - 1, c, 2.6, 2.6, BRASS); tube(L, J, a, b, 3.4, 3.4, BRASS);
  tube(L, J, b - 1, b + 1, 4, 4, BRASS, { ring: 1 });                                                                  // the collar between the draws
  tube(L, J, 0, 11, 4.4, 4.4, FACE, { dull: 1 }); tube(L, J, -1, 1.2, 5.4, 5.4, BRASS, { ring: 1 }); tube(L, J, 10, 12, 5.4, 5.4, BRASS, { ring: 1 });   // the barrel, bound in hide, its collar
  const k = J.at(5, -1.5 * u).map(R); L.rect(k[0] - 1, k[1] - 1, 3, 3, BRASS[3]); L.rect(k[0] - 1, k[1] - 1, 2, 2, BRASS[5]); L.px(k[0] + 1, k[1] + 1, BRASS[1]);   // the focusing screw, on its flank
  tube(L, J, e, e + 2.4, 4, 4, BRASS, { ring: 1 });                                                                    // the eye cup
  const GL = p.glass < 0 ? dim(GLOW, 2) : GLOW;
  sculpt(L, J.pts([[e + 2.2, -3.6], [e + 4, -2.8], [e + 5, -0.8], [e + 5, 0.8], [e + 4, 2.8], [e + 2.2, 3.6]]), GL, { bevel: 1.6, base: p.glass > 0 ? 0.86 : 0.66, contrast: 0.5 });
  if (p.glass < 0) { for (const [q, t] of [[2.6, -2], [3.4, -1], [3, 0.4], [3.8, 1.6]]) { const g = J.at(e + q, t).map(R); L.px(g[0], g[1], INKED); } }
  else { const g = J.at(e + 2.8, 1.2 * u).map(R); L.rect(g[0], g[1] - (abs(J.u[0]) > 0.6 ? 1 : 0), abs(J.u[0]) > 0.6 ? 1 : 3, abs(J.u[0]) > 0.6 ? 3 : 1, GLOW[4]); }
  return { J, tip: add(eye, dir(J.a), e + 4), eye };
}
// the neck: skin over a stack of bones, the cords of it in front, a lump where he swallows
function neck(st, L, sk) {
  const C = [add(sk.root, sub(sk.T(24, 0), sk.T(27, 2))), sk.root, ...sk.N], sm = [];
  for (let i = 0; i + 1 < C.length; i++) { const a = C[i], b = C[i + 1], a0 = C[max(0, i - 1)], b1 = C[min(C.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.2) { const t2 = t * t, t3 = t2 * t; sm.push([0, 1].map((n) => 0.5 * (2 * a[n] + (b[n] - a0[n]) * t + (2 * a0[n] - 5 * a[n] + 4 * b[n] - b1[n]) * t2 + (3 * a[n] - a0[n] - 3 * b[n] + b1[n]) * t3))); } }
  sm.push(C[C.length - 1]); const F = sm.map((q) => st.P(q)), n = F.length;
  ribbon(L, F, F.map((_, i) => lerp(3.4, 2.7, i / n)), (s, u, x, y, nx, ny) => {
    const b = nx * s < 0 ? abs(s) : -abs(s);                                // b > 0: the nape
    if (b > 0.45) return floor(u / 1.9) % 2 ? SKIN[4] : SKIN[1];           // the bones of it, one over another
    if (b > 0.05) return SKIN[3]; if (b > -0.3) return SKIN[1]; if (b > -0.7) return SKIN[3]; return SKIN[2];
  }, { flat: true });
  const g = st.P(mix(sk.N[0], sk.N[1], 0.35)).map(R); L.rect(g[0] + 2, g[1] - 1, 2, 3, SKIN[3]); L.rect(g[0] + 2, g[1] - 1, 2, 1, SKIN[4]);
}
// the ruff: a scholar's, gone grey and soft: the hollow the neck stands in, and four deep scallops hung round the front
const RUFF_PX = rows(`
    .....2333333.......
    ...233222222332....
    ..2321111111223....
    .23211000001122332.
    .33221111111223333.
    2333333333333333332
    3332033320333203332
    2321023210232102321
    .210..210..210..21.`), RUFFC = { 0: LINEN[0], 1: LINEN[1], 2: LINEN[2], 3: LINEN[3] };
const RUFF = { pivot: [9, 5], img: grid(RUFF_PX, RUFFC), front: grid(RUFF_PX.map((r, y) => (y > 4 ? r : '.'.repeat(r.length))), RUFFC) };

// the orrery where his belly was: a brass meridian, a hoop that turns inside it, the ring its two moons run on, the lit
// moon in the middle. lit: 0 as ever, 1 quick and bright, 2 blazing, -1 .. -3 run down and out
function orrery(st, L, c, a, lit) {
  const [cx, cy] = st.P(c).map(R), r = 6.9, G2 = lit < 0 ? dim(GLOW, -lit) : lit > 0 ? [GLOW[1], GLOW[2], GLOW[3], GLOW[4], GLOW[4]] : GLOW, pt = (q) => [R(cx + cos(q) * 10.4), R(cy + sin(q) * 3 - cos(q) * 2.6)], moons = [a / 2, a / 2 + PI].map((q) => ({ x: pt(q)[0], y: pt(q)[1], front: sin(q) >= 0 }));
  const orbit = (front) => { for (let q = 0; q < 72; q++) { const t = (q / 72) * PI * 2; if (sin(t) >= 0 !== front) continue; L.px(...pt(t), front ? BRASS[5] : BRASS[2]); } };
  const ball = (m) => { L.rect(m.x - 1, m.y - 1, 3, 3, m.front ? G2[2] : G2[1]); L.rect(m.x - 1, m.y - 1, 2, 2, m.front ? G2[3] : G2[2]); if (m.front) L.px(m.x - 1, m.y - 1, G2[4]); };
  if (lit > 0) for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const d = x * x + y * y; if (d < 40) L.px(cx + x, cy + y, d < 26 || lit > 1 ? GLOW[1] : GLOW[0]); }
  orbit(false); moons.filter((m) => !m.front).forEach(ball);
  for (let q = 0; q < 40; q++) { const t = (q / 40) * PI * 2; L.px(R(cx + cos(t) * r * abs(cos(a * 0.5 + 0.5))), R(cy + sin(t) * r), BRASS[sin(t) < 0 ? 3 : 2]); }
  const M = lit === 0 ? MOON : MOONS[min(2, lit)]; L.blit(M, cx - 3, cy - 3);
  orbit(true); moons.filter((m) => m.front).forEach(ball);
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x, y); if (abs(d - r) > 0.6) continue; const v = (-x - y * 1.2) / d; L.px(cx + x, cy + y, BRASS[v > 0.9 ? 6 : v > 0.2 ? 5 : v > -0.6 ? 4 : 3]); }
  for (const [x, y] of [[-3, -8], [2, 7]]) { L.rect(cx + x, cy + y, 2, 2, BRASS[4]); L.px(cx + x, cy + y, BRASS[6]); }
  if (lit > 1) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let q = 9; q < 9 + 5 * lit; q++) { const w = q < 13 ? 3 : q < 9 + 3.4 * lit ? 2 : 1; L.rect(cx + dx * q - (dy ? w >> 1 : 0), cy + dy * q - (dx ? w >> 1 : 0), dy ? w : 1, dx ? w : 1, GLOW[q < 9 + 3.4 * lit ? 4 : 3]); }   // it blazes: a four-armed star
}
function leg(st, Lg, far) {
  const H = far ? HOSEF : HOSE, K = far ? SKINF : SKIN, B = far ? SLOP : HIDE, S = (far ? SHOEF : SHOE)[Lg.mode];
  st.part((L) => {
    // a shank with no calf left on it, the knee a knob; the stocking has slid to the ankle
    st.limb(L, Lg.k, Lg.an, 1.7, 1.3, K, { belly: 0.12, at: 0.25, bevel: 1.5, base: 0.56, contrast: 0.66 });
    const lo = mix(Lg.k, Lg.an, 0.6); st.limb(L, lo, Lg.an, 1.9, 1.5, H, { belly: 0, bevel: 1.4, base: 0.62, contrast: 0.6 });
    const r = st.P(lo).map(R); L.rect(r[0] - 3, r[1] - 1, 6, 2, H[4]); L.rect(r[0] - 1, r[1], 4, 1, H[3]); L.rect(r[0] - 2, r[1] + 1, 5, 1, H[1]);
    st.stamp(L, S.img, S.pivot, Lg.an);
    // knee breeches with nothing in them, their hem in rags
    st.limb(L, Lg.h, mix(Lg.h, Lg.k, 0.8), 3.4, 2.7, B, { belly: 0.1, bevel: 2, base: 0.5, contrast: 0.6 });
    const k = st.P(mix(Lg.h, Lg.k, 0.82)).map(R); L.rect(k[0] - 3, k[1], 6, 1, B[4]); L.rect(k[0] - 3, k[1] + 1, 2, 2, B[3]); L.rect(k[0] + 1, k[1] + 1, 2, 1, B[2]);
    const n = st.P(Lg.k).map(R); L.rect(n[0] - 1, n[1] - 1, 4, 3, K[4]); L.rect(n[0], n[1] - 1, 2, 1, K[5]); L.rect(n[0] - 1, n[1] + 2, 3, 1, K[2]);
  }, { sep: HIDE[0] });
}
const orbAt = (sk, p) => p.rest || at(sk.T(...(p.out || [7.5, 4])), 0, -p.br);
// the trunk: hips, the bare spine, the cage of ribs standing open underneath
function trunk(st, sk, p) {
  const J = joint(st.P(sk.hip), 180 - p.lean, 3), C = joint(st.P(at(sk.hip, 0, -p.br)), 180 - p.lean, 3);
  st.part((L) => {
    // the dark behind the cage: the gown's far side and its lining
    sculpt(L, C.pts([[27, 5], [22, 10], [14, 11], [6, 10.5], [-2, 9], [-6, 10], [-5, 5], [-8, 2], [-4, -2], [4, -6], [16, -7], [27, -4]]), [GOWN[0], GOWN[0], GOWN[1], GOWN[2], GOWN[3]], { bevel: 2, base: 0.22, contrast: 0.7 });
    for (let s = 1; s < 17; s += 3) { const q = J.at(s, -4.5 - sin((s / 17) * PI) * 1.6).map(R); L.rect(q[0] - 1, q[1] - 1, 4, 2, BONE[3]); L.rect(q[0] - 1, q[1] - 1, 2, 1, BONE[4]); L.rect(q[0], q[1] + 1, 3, 1, BONE[1]); }   // the spine
  });
  st.part((L) => {
    const M = sculpt(L, C.pts([[14, -6], [18, -8], [24, -8], [28, -4], [28, 2], [26, 7], [21, 10.5], [16, 11.5], [13.4, 10.4], [15.6, 6], [16.4, 1], [14.6, -3]]), SKIN, { bevel: 2.4, base: 0.42, contrast: 0.6 });
    for (let i = 0; i < 4; i++) { const pts = [C.at(26 - i * 3, -6), C.at(23.6 - i * 3, 1), C.at(23 - i * 2.7, 10)]; for (let n = 0; n < 2; n++) { const A = pts[n], B = pts[n + 1], m = max(1, ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))); for (let q = 0; q <= m; q++) { const x = R(lerp(A[0], B[0], q / m)), y = R(lerp(A[1], B[1], q / m)); if (M.a(x, y)) L.px(x, y, SKIN[n ? 5 : 4]); if (M.a(x, y + 1)) L.px(x, y + 1, SKIN[1]); } } }
  });
  if (!p.out && !p.rest) st.part((L) => orrery(st, L, orbAt(sk, p), p.orb, p.lit));
  st.part((L) => {
    // the hip bones, and a belt that no longer has anything to hold
    sculpt(L, J.pts([[-4, -5], [1, -6.5], [4, -5], [1.5, 0], [2, 4], [3, 7], [0, 8], [-4, 6]]), HIDE, { bevel: 2, base: 0.6, contrast: 0.5 });
    for (let t = -6; t <= 7; t++) { const q = J.at(1 - abs(t) * 0.1, t).map(R); L.rect(q[0], q[1], 1, 2, FACE[t < 0 ? 3 : 4]); L.px(q[0], q[1] + 1, FACE[2]); } const b = J.at(1, 4).map(R); L.rect(b[0], b[1] - 1, 3, 4, BRASS[5]); L.rect(b[0] + 1, b[1], 1, 2, BRASS[1]);
  }, { sep: HIDE[0] });
}
// (where the hem's rags lie at rest, along and across the line it falls down)
const HEM = [[-29, -21], [-25, -13], [-22, -18], [-18, -7], [-15, -17], [-10, -9], [-10, -21], [-7, -24]].map(([x, y]) => { const v = [x - 0 + 6, y + 55.8], u = dir(-15), n = dir(75); return [v[0] * u[0] + v[1] * u[1], v[0] * n[0] + v[1] * n[1]]; });
// the gown on his back: a hunched yoke and a long torn fall, like a wing folded
// fan: [how far the tatters spread, how much each curls]
const TATTERS = [[-1, 38, 9], [0, 42, 11], [1, 37, 9]];
function tatter(sk, p, [i, n]) {
  const o = at(sk.T(22, -6), 0, -p.br), [spread, curl] = p.fan, pts = [add(o, sk.T(1, 0).map((v, q) => v - sk.T(0, 0)[q]), -i * 2.5)], N = 10; let a = p.fall - i * spread;
  for (let q = 0; q < N; q++) { a += (curl + i * -1.2) * (q / N) * 1.9; const v = add(pts[pts.length - 1], dir(a), n / N); pts.push([v[0], min(-1.5, v[1])]); }
  return pts;
}
function gownFan(st, sk, p) {
  for (const [i, n, w] of [TATTERS[0], TATTERS[2], TATTERS[1]]) {
    const pts = tatter(sk, p, [i, n]), N = 10;
    st.part((L) => {
      const F = pts.map(st.P); ribbon(L, F, F.map((_, q) => (q < 2 ? w - 1 : q < 6 ? w + 2 : lerp(w + 1, 1.6, (q - 6) / (N - 6)))), (s, u, x, y, nx, ny) => {
        if (u > n - 9 && abs(s - 0.25) < (u - n + 9) / 22) return 0;                                                    // torn up the middle at its tip
        const l = (nx * LIGHT[0] + ny * LIGHT[1]) * s, fold = abs(s + 0.15 - sin(u * 0.12) * 0.3) < 0.16 ? -0.24 : abs(s - 0.45) < 0.14 ? -0.16 : 0;
        return GOWN[clamp(floor((0.52 + l * 0.42 + fold - (i === 0 ? 0 : 0.06) + (u > n * 0.6 ? 0.06 : 0)) * 5.99), 0, 5)];
      });
    }, { sep: GOWN[0] });
  }
}
function gown(st, sk, p) {
  if (p.fan) return gownFan(st, sk, p);
  const T = (s, t) => at(sk.T(s, t), 0, -p.br), top = [T(19, -9.5), T(22, -10), T(24.5, -8.5), T(26, -6.5), T(26.5, -4.5), T(25, -3), T(22.5, -3), T(19, -4)];
  const lie = gownLine(sk, p), mid = HEM.map((q, i) => lie(i, 0.5)), hem = HEM.map((q, i) => lie(i, 1));
  st.part((L) => {
    const lo = drape(L, mid.map(st.P), hem.map(st.P), GOWN, { folds: 3.2, depth: 0.55, base: 0.52, turn: 0.06, phase: 0.16, lean: 0.06, fall: 0.02 }), up = drape(L, top.map(st.P), mid.map(st.P), GOWN, { folds: 3.2, depth: 0.5, base: 0.54, turn: 0.08, phase: 0.1, lean: 0.06, fall: 0 });
    const E = [T(19, -4), mid[7], hem[7]].map(st.P); for (let n = 0; n < 2; n++) { const A = E[n], B = E[n + 1], c = ceil(max(abs(B[1] - A[1]), abs(B[0] - A[0]))); for (let q = 0; q <= c; q++) { const x = R(lerp(A[0], B[0], q / c)), y = R(lerp(A[1], B[1], q / c)); for (let i = 0; i < 3; i++) if (up.a(x - i, y) || lo.a(x - i, y)) L.px(x - i, y, i === 0 ? FACE[4] : i === 1 ? FACE[3] : FACE[1]); } }   // the facing down its front edge
  }, { sep: GOWN[0] });
}
// where a point of the gown lies: hem point i, k of the way down it. The upper half falls at `fall`, the lower at `drop`
// (heavier: it hangs nearer the plumb, unless something lifts it), so it bends and never stretches
function gownLine(sk, p) {
  const o = at(sk.T(23, -6), 0, -p.br), a0 = p.fall, a1 = p.drop ?? lerp(p.fall, -13, 0.38), fl = p.flare || 1;
  return (i, k) => { const [s, t] = HEM[i], h = min(k, 0.5), q = add(add(add(o, dir(a0), s * h), dir(a1), s * (k - h)), dir(lerp(a0, a1, k) + 90), t * lerp(0.75, fl, k)); return [q[0], min(-1.5, q[1])]; };
}
function yoke(st, sk, p) {
  const J = joint(st.P(at(sk.hip, 0, -p.br)), 180 - p.lean, 3);
  const edge = [[27, 0], [23, -1.5], [19, -2.5], [17, -4]];
  st.part((L) => {
    const M = sculpt(L, J.pts([[14, -10.5], [20, -13], [25.5, -11], [29, -6], [29, -1], ...edge, [14, -5], [15, -7], [11.5, -9]]), GOWN, { bevel: 3.2, base: 0.56, contrast: 0.55, dome: 0.16, fn: (x, y, v) => { const [a, t] = J.st(x, y), q = (((t + (27 - a) * 0.28 + 20) / 3.6) % 1 + 1) % 1; return a > 26 ? v : v + (q < 0.3 ? -0.24 : q > 0.62 ? 0.12 : 0); } });
    for (let n = 0; n + 1 < edge.length; n++) { const A = J.at(...edge[n]), B = J.at(...edge[n + 1]), c = ceil(abs(B[1] - A[1])); for (let q = 0; q <= c; q++) { const x = R(lerp(A[0], B[0], q / c)) - 1, y = R(lerp(A[1], B[1], q / c)); if (M.a(x - 1, y)) { L.px(x, y, FACE[5]); L.px(x - 1, y, FACE[3]); } } }
  }, { sep: GOWN[0] });
}
// the chart: a sheet of vellum with a constellation inked on it, laid along a line (world points from his hand). At rest
// only the roll of it is in his fist (what hangs from that is runtime cloth). hot: its stars have lit
function chart(st, pts, hot, o = {}) {
  const W = o.w || 13;
  const F = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], a0 = pts[max(0, i - 1)], b1 = pts[min(pts.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.125) { const t2 = t * t, t3 = t2 * t; F.push([0, 1].map((n) => 0.5 * (2 * a[n] + (b[n] - a0[n]) * t + (2 * a0[n] - 5 * a[n] + 4 * b[n] - b1[n]) * t2 + (3 * a[n] - a0[n] - 3 * b[n] + b1[n]) * t3))); } } F.push(pts[pts.length - 1]);
  st.part((L) => {
    const Q = F.map((q) => st.P([q[0], min(-2, q[1])]));
    const past = (x, y, E, P0) => (x + 0.5 - E[0]) * (E[0] - P0[0]) + (y + 0.5 - E[1]) * (E[1] - P0[1]) > 0, n1 = Q.length - 1;   // cut square at its ends
    ribbon(L, Q, Q.map(() => W), (s, u, x, y, nx, ny) => {
      if (past(x, y, Q[0], Q[2]) || past(x, y, Q[n1], Q[n1 - 2])) return 0;
      if (abs(s) > 0.86) return PAPER[(nx * LIGHT[0] + ny * LIGHT[1]) * s > 0 ? 5 : 2];
      const fold = sin(u * 0.21 + (o.ph || 0) + s * 0.7); return PAPER[fold > 0.6 ? 5 : fold > -0.55 ? 4 : 3];
    }, { flat: true });
    // the constellation: each star where it lies on the sheet, the lines ruled between them
    const S = []; let u = 0; for (let n = 0; n + 1 < Q.length; n++) { const d = len(sub(Q[n + 1], Q[n])) || 0.01, n0 = [-(Q[n + 1][1] - Q[n][1]) / d, (Q[n + 1][0] - Q[n][0]) / d]; for (const [i, y] of STARS) if (y >= u && y < u + d) S.push(add(mix(Q[n], Q[n + 1], (y - u) / d), n0, i * W * 0.115).map(R)); u += d; }
    for (let i = 0; i + 1 < S.length; i++) { const n = ceil(max(abs(S[i + 1][0] - S[i][0]), abs(S[i + 1][1] - S[i][1]))); for (let q = 0; q <= n; q++) { const c = mix(S[i], S[i + 1], q / n).map(R); L.px(c[0], c[1], GLOW[2]); } }
    for (const c of S) if (hot) { L.rect(c[0] - 1, c[1] - 1, 3, 3, GLOW[2]); L.rect(c[0] - 2, c[1], 5, 1, GLOW[4]); L.rect(c[0], c[1] - 2, 1, 5, GLOW[4]); } else { L.rect(c[0] - 1, c[1], 3, 1, GLOW[2]); L.rect(c[0], c[1] - 1, 1, 3, GLOW[2]); L.px(c[0], c[1], GLOW[4]); }
    // the rod it is hung by, across its far end
    const rod = (E, P0) => { const d = len(sub(E, P0)) || 1, w = [-(E[1] - P0[1]) / d, (E[0] - P0[0]) / d], h = R(W / 2) + 2, g = o.open ? 14 : h; for (let t = -h; t <= g; t++) { const c = add(E, w, t).map(R), k = t < 2 - h || t > g - 2; L.rect(c[0], c[1], 2, 2, k ? BRASS[4] : FACE[2]); L.px(c[0], c[1], k ? BRASS[6] : FACE[4]); } };
    rod(Q[Q.length - 1], Q[Q.length - 3]); if (o.open) rod(Q[0], Q[2]);
  }, { sep: PAPER[0] });
  return F[F.length - 1];
}
const STARS = [[-3, 4], [3, 9], [-2, 15], [2, 21], [-3, 27], [3, 32], [0, 38], [-3, 43]];
function roll(st, w) {
  st.part((L) => { const r = st.P(at(w, 0, 5)).map(R); L.rect(r[0] - 6, r[1] - 2, 12, 3, PAPER[4]); L.rect(r[0] - 6, r[1] - 2, 11, 1, PAPER[5]); L.rect(r[0] - 6, r[1] + 1, 12, 1, PAPER[2]); L.rect(r[0] + 5, r[1] - 1, 1, 2, PAPER[1]); }, { sep: PAPER[0] });
}
function dividers(st, L, w, [ang, open]) {
  const g = at(w, DHAND.head[0] - DHAND.pivot[0], DHAND.head[1] - DHAND.pivot[1]), o = st.P(g);
  for (const [s, da] of [[1, open / 2], [0, -open / 2]]) { const J = joint(o, ang + da, 2); for (let i = 1; i <= 19; i++) { const q = J.at(i, 0).map(R); if (i < 12) L.px(q[0] + 1, q[1], STEEL[s ? 3 : 1]); L.px(q[0], q[1], i > 16 ? STEEL[4] : STEEL[s ? 4 : 3]); } }
  return add(g, dir(ang), 18);
}
// what is left of his hair: a few lank strands off the back of the skull
function hair(st, sk, p) {
  const H = sk.H, c = st.P(at(sk.skull, H.hair[0] - H.pivot[0], H.hair[1] - H.pivot[1])).map(R), sw = clamp(p.crest || 0, -3, 3);
  st.part((L) => { for (const [dx, y0, n, i] of [[-1, 0, 10, 2], [1, 2, 7, 3], [-2, -1, 6, 3]]) for (let q = 0; q <= n; q++) { const x = c[0] + dx - R((q / n) ** 1.6 * (3 + sw)), y = c[1] + y0 + q; L.rect(x, y, q < n - 2 ? 2 : 1, 1, HAIR[q > n - 3 ? i - 1 : i]); } });
}

// the head: the dark of the mouth, the jaw dropped about its hinge, the skull
function head(L, st, sk, p) {
  const H = sk.H, W = JAW[sk.hk], o = at(sk.skull, -H.pivot[0], -H.pivot[1]), hinge = at(o, H.jaw[0] + H.drop[0] * p.jaw, H.jaw[1] + H.drop[1] * p.jaw), tip = at(hinge, W.tip[0] - W.pivot[0], W.tip[1] - W.pivot[1]);
  if (p.jaw > 0) L.poly([st.P(at(o, ...H.jaw)), st.P(mix(sk.eye, at(sk.eye, ...(sk.hk === 'up' ? [5, -1] : sk.hk === 'low' ? [-5, 3] : [2, 6])), 1)), st.P(tip), st.P(hinge)], INKED);
  st.stamp(L, W.img, W.pivot, hinge); const a = st.P(at(o, ...H.jaw)), b = st.P(at(hinge, 1, 1)), n = ceil(max(abs(b[0] - a[0]), abs(b[1] - a[1]), 1)); for (let i = 0; i <= n; i++) { const q = mix(a, b, i / n).map(R); L.rect(q[0], q[1], 2, 1, SKIN[i % 3 ? 3 : 2]); }
  st.stamp(L, H.img, H.pivot, sk.skull);
}
// a star of so many arms' length
function star(L, q, r, tone = 4) { const [x, y] = q.map(R); if (r < 1) { L.rect(x, y, 2, 2, GLOW[tone - (r < 0 ? 1 : 0)]); return; } if (r > 1) L.rect(x - 1, y - 1, 3, 3, GLOW[tone - 1]); L.rect(x - r, y, 2 * r + 1, 1, GLOW[tone]); L.rect(x, y - r, 1, 2 * r + 1, GLOW[tone]); }
// him as a figure in the sky: a star at every joint, and the lines a chart would draw between them
// only: which of him has gone to stars (all, or 'low' his legs and gown, or 'high' the rest); drift: px they have come apart
function sky(st, sk, p, o) {
  const tip = add(sk.eye, dir(p.aim), scopeLen(p.ext)[3] + 4), lie = gownLine(sk, p), c = orbAt(sk, p);
  const LOW = [[sk.hip, 1], [sk.lN.k, 2], [sk.lN.an, 2], [sk.lF.k, 1], [sk.lF.an, 0], [lie(1, 1), 1], [lie(3, 1), 2], [lie(5, 1), 0], [lie(2, 0.5), -1], [lie(4, 0.6), 0]], HIGH = [[sk.root, 2], [sk.N[0], 0], [sk.N[1], 1], [sk.eye, 3], [tip, 4], [sk.aN.e, 0], [sk.aN.w, 1], [sk.aF.e, 0], [sk.aF.w, 2], [sk.T(23, -8), 1], [mix(sk.eye, tip, 0.45), -1]];
  const nk = [[sk.root, sk.N[0]], [sk.N[0], sk.N[1]], [sk.N[1], sk.eye]], EL = [[sk.hip, sk.lN.k], [sk.lN.k, sk.lN.an], [sk.hip, sk.lF.k], [sk.lF.k, sk.lF.an], [sk.T(23, -8), lie(1, 1)], [lie(1, 1), lie(3, 1)], [lie(3, 1), sk.hip]], EH = [...nk, [sk.eye, tip], [sk.root, sk.aN.e], [sk.aN.e, sk.aN.w], [sk.root, sk.aF.e], [sk.aF.e, sk.aF.w]];
  const J = [...(o.only === 'high' ? [] : LOW), ...(o.only === 'low' ? [] : HIGH)], E = o.lines === 'neck' ? nk : [...(o.only === 'high' ? [] : EL), ...(o.only === 'low' ? [] : EH), ...(o.only ? [] : [[sk.hip, sk.root]])];
  const off = (q) => { if (!o.drift) return q; const v = sub(q, c), l = len(v) || 1, h = 0.7 + hash(R(q[0]), R(q[1]), 7) * 0.6; return [q[0] + (v[0] / l) * o.drift * h, min(-2, q[1] + (v[1] / l) * o.drift * h - o.drift * 0.3)]; };
  st.part((L) => {
    for (const [a, b] of E) { const A = st.P(off(a)), B = st.P(off(b)), n = ceil(len(sub(B, A))); for (let i = 0; i <= n; i++) if (i % 4 < 3) { const q = mix(A, B, i / n).map(R); L.px(q[0], q[1], GLOW[o.lines === 'all' ? 3 : 2]); } }
    for (const [q, r] of J) star(L, st.P(off(q)), r, 4);
  });
  return tip;
}

// ---------------------------------------------------------------- a key
export function draw(k, f, prev) {
  const st = stage(k, f), p = poseOf(f), sk = solve(p), name = f.name, j = f.j, anch = {};
  const top = min(sk.skull[1] - 10, sk.root[1] - 4), x0 = min(sk.hip[0] - 7, sk.root[0] - 10), x1 = max(sk.hip[0] + 8, sk.root[0] + 8, min(sk.skull[0] + 8, sk.root[0] + (name === 'beak' ? 36 : 26))), body = [x0, top, x1 - x0, -top];
  const lie = gownLine(sk, p); anch.ragA = lie(1, 0.92); anch.ragB = lie(3, 0.92); anch.ragC = lie(5, 0.92); anch.chart = at(sk.aN.w, 0, 6); anch.orb = orbAt(sk, p);
  if (p.fan) ['ragA', 'ragB', 'ragC'].forEach((q, i) => { anch[q] = tatter(sk, p, TATTERS[i])[9]; });
  // he goes to stars from the feet up, and is put together again from the feet up
  if (f.away >= 2 && f.away <= 4) { const tip = sky(st, sk, p, [{ lines: 'all' }, { lines: 'neck', drift: 5 }, { lines: 'neck', drift: 7 }][f.away - 2]); st.part((L) => orrery(st, L, orbAt(sk, p), p.orb, 1)); st.aim(tip); return st.done({ body, anch, keep }); }
  if (f.away === 5) { leg(st, sk.lF, true); trunk(st, sk, p); leg(st, sk.lN, false); gown(st, sk, p); yoke(st, sk, p); st.aim(sky(st, sk, p, { only: 'high', lines: 'all' })); return st.done({ body, anch, keep }); }
  const low = f.away !== 1;
  let tipD = null, sc = null;
  if (low) leg(st, sk.lF, true); else sky(st, sk, p, { only: 'low', lines: 'all' });
  st.part((L) => { armBones(st, L, sk.aF, true); st.limb(L, sk.aF.s, mix(sk.aF.s, sk.aF.e, 0.8), 2.8, 3.4, dim(GOWN, 1), { belly: 0, bevel: 1.8 }); tipD = dividers(st, L, sk.aF.w, p.div); st.stamp(L, DHAND.img, DHAND.pivot, sk.aF.w); }, { sep: SKIN[0] });
  trunk(st, sk, p);
  if (low) { leg(st, sk.lN, false); gown(st, sk, p); }
  yoke(st, sk, p);
  st.part((L) => st.stamp(L, RUFF.img, RUFF.pivot, sk.root), { sep: LINEN[0] });
  hair(st, sk, p);
  st.part((L) => neck(st, L, sk), { sep: SKIN[0] });
  st.part((L) => st.stamp(L, RUFF.front, RUFF.pivot, sk.root));
  st.part((L) => { head(L, st, sk, p); sc = scope(st, L, sk.eye, p); }, { sep: SKIN[0] });
  let end = null;
  if (p.chart) end = chart(st, p.chart.map((q) => add(sk.aN.w, q)), j >= 3 && j <= 8, { ph: j * 0.9, open: j === 3 || j === 4, w: j < 2 || j > 8 ? 10 : 13 }); else roll(st, sk.aN.w);
  st.part((L) => { armBones(st, L, sk.aN, false); st.stamp(L, handOf(sk.aN).img, handOf(sk.aN).pivot, sk.aN.w); sleeve(st, L, sk.aN); }, { sep: GOWN[0] });
  if (p.out) { st.part((L) => orrery(st, L, orbAt(sk, p), p.orb, p.lit), { sep: BRASS[0] }); st.part((L) => st.stamp(L, handOf(sk.aN).img, handOf(sk.aN).pivot, sk.aN.w), { sep: SKIN[0] }); }   // in the cup of his hands
  if (p.rest) st.part((L) => orrery(st, L, p.rest, p.orb, p.lit), { sep: BRASS[0] });   // out of the cage and across the floor: it stops last of all
  // ---- what the moves do
  st.aim(sc.tip); anch.lens = sc.tip;
  if (p.ball) st.part((L) => { const c = add(sc.tip, dir(p.aim), p.ball).map((v, i) => R(st.P([v, v])[i])), r = p.ball; for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x, y); if (d > r + 0.3) continue; const v = (-x - y) / r; L.px(c[0] + x, c[1] + y, GLOW[v > -0.2 ? 4 : v > -0.9 ? 3 : 2]); } if (r > 4) star(L, [c[0], c[1]], 8); });
  const was = prev && prev.name === name ? poseOf(prev) : null, k0 = was && solve(was), tip0 = k0 && add(k0.eye, dir(was.aim), scopeLen(was.ext)[3] + 4);
  if (name === 'lunar' && f.live) {
    // the lens brought down across him: all the way it came, slim, from where it hung to where it is; spent by the third key
    const c = sk.eye; if (j < 8) { const T0 = j === 6 ? add(tip0, dir(129), 2) : [sc.tip[0] + 1, sc.tip[1] - 15], M = j === 6 ? [47, -86] : [sc.tip[0] + 3, sc.tip[1] - 8], W = Array.from({ length: 15 }, (_, i) => { const t = i / 14; return mix(mix(T0, M, t), mix(M, sc.tip, t), t); }); st.part((L) => {
      // above a man's head it is only the path the lens came by, a hair of light; the blow is the last of the drop
      if (j === 6) { const Q = W.map(st.P); for (let i = 0; i + 1 < Q.length; i++) { const n = ceil(len(sub(Q[i + 1], Q[i]))); for (let q = 0; q < n; q++) { const c = mix(Q[i], Q[i + 1], q / n).map(R); if (i > 5 || (c[1] & 3) < i) L.px(c[0], c[1], GLOW[i > 7 ? 3 : 2]); } } }
      const E = j === 6 ? W.filter((q) => q[1] > -76) : W; smear(L, E.map(st.P), j === 6 ? 5 : 3.4, SMEAR, { side: -1, hard: true });
    }); }

    st.hit(at(add(c, dir(p.aim), 4), 0, j === 6 ? 1 : 0), add(sc.tip, dir(p.aim), -4), 5); st.aim(sc.tip);
  }
  if (name === 'stars') {
    if (f.live) {
      const w = sk.aN.w, P = p.chart.map((q) => add(w, q)), c = sk.aN.s;
      if (j < 8) st.part((L) => { const a1 = angOf(c, at(P[1], 6, 0)), r = len(sub(at(P[1], 6, 0), c)); smear(L, Array.from({ length: 11 }, (_, i) => st.P(add(c, dir(lerp(a1 + (j === 6 ? 46 : 30), a1, i / 10)), r))), j === 6 ? 6 : 3.4, SHEET, { side: -1, hard: true }); });
      st.hit(at(P[0], -2, 0), at(P[1], -3, 0), 5); st.hit(at(P[1], -3, 0), at(mix(P[1], P[2], 0.7), -3, 0), 5); st.hit(at(P[1], -13, -3), at(P[1], -3, -3), 5);
      cutTo(st, f, { top: -62, low: -35, near: 11, far: 27 }); st.aim(at(P[1], 4, 0));   // (the sheet hangs to his knees; what cuts is the breadth of it at a standing man's chest)
    } else if (j < 6) st.aim(end);
  }
  if (name === 'gravity') {
    const c = orbAt(sk, p); if (f.live) {
      // the light goes out of him, level, at whoever stands before him
      const n = [38, 40, 35][j - 6], h = [7, 5, 2.6][j - 6]; st.part((L) => {
        const lens2 = (l, w, tone) => L.poly([[c[0] + 7, c[1] - w], [c[0] + l * 0.45, c[1] - w * 0.62], [c[0] + l, c[1]], [c[0] + l * 0.45, c[1] + w * 0.62], [c[0] + 7, c[1] + w]].map(st.P), GLOW[tone]);
        lens2(n, h, 2); lens2(n * 0.86, h * 0.64, 3); if (j < 8) lens2(n * 0.72, h * 0.34, 4);
        if (j < 8) for (const [a, l] of [[118, 24], [62, 24]]) for (let q = 12; q < l; q++) { const u = st.P(add(c, dir(a), q)).map(R); L.rect(u[0], u[1], q < 17 ? 2 : 1, q < 17 ? 2 : 1, GLOW[q < 19 ? 4 : 3]); }
      });
      st.hit(at(c, -2, 0), at(c, n - 7, 0), 6);
    }
    st.aim(c);
  }
  if (name === 'beak') {
    if (j === 6) st.part((L) => { smear(L, Array.from({ length: 11 }, (_, i) => st.P(mix(mix(tip0, sc.tip, i / 10), at(mix(tip0, sc.tip, i / 10), 3, -5), sin((i / 10) * PI)))), 4.6, METAL, { side: -1, hard: true }); });
    if (j === 6 || j === 7) { const q = sc.tip; st.hit(add(sk.eye, dir(p.aim), 6), add(q, dir(p.aim), -5), 5); st.aim(q); st.part((L) => { for (const [dx, h, w] of j === 6 ? [[-7, 6, 3], [-3, 11, 2], [3, 9, 2], [8, 4, 3]] : [[-11, 3, 3], [-5, 5, 2], [6, 7, 2], [12, 2, 3]]) { const c = st.P([q[0] + dx, -h]).map(R); L.rect(c[0], c[1], w, 2, STONE[3]); L.rect(c[0], c[1], w - 1, 1, STONE[5]); } }); }
  }
  if (name === 'beak' && j === 11) st.part((L) => { for (const [x, y, w] of [[86, 3, 4], [91, 8, 3], [83, 13, 3], [95, 15, 2], [88, 20, 2], [100, 5, 3]]) { const c = st.P([x, -y]).map(R); L.rect(c[0], c[1], w, 2, STONE[4]); L.rect(c[0], c[1], w - 1, 1, STONE[6]); } });   // it brings the stone out with it
  if (name === 'death' && j >= 3 && j <= 5) st.part((L) => { const q = sc.tip; for (const [dx, dy] of [[[2, -5], [6, -9], [-4, -8]], [[7, -7], [12, -11], [-7, -4]], [[11, -2], [17, -3], [-9, -1]]][j - 3]) { const c = st.P([q[0] + dx, min(-1, -3 + dy)]).map(R); L.rect(c[0], c[1], 2, 2, GLOW[3]); L.px(c[0], c[1], GLOW[4]); } });   // the glass
  anch.div = tipD;
  return st.done({ body, anch, keep });
}

// ---------------------------------------------------------------- what he looses
export function props(atlas, k) {
  // the chart that trails from his fist, painted at every angle it swings to (fifteen degrees apart: forward, plumb, back)
  // and with its foot trailing behind, in line, or ahead; the controller says which (p36.js, sheet)
  for (let i = -6; i <= 6; i++) for (let b = -1; b <= 1; b++) {
    const st = stage(k, { live: 0 }), pts = [[0, -60]]; for (let q = 0; q < 4; q++) pts.push(add(pts[q], dir(i * 15 + b * q * 11), 6));
    chart(st, pts, false, { w: 10, ph: i * 0.4 + b }); const d = st.done({ keep }), I = d.F.img; atlas.add('sheet_' + (i + 6) + '_' + (b + 1), I, { ox: d.F.ox, oy: d.F.oy - 60 });
  }
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint) => { const st = stage(k, { live: 0 }); st.part((L) => paint(L, st.P([0, -60]).map(R))); const d = st.done({ keep: () => true }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy - 60 }); };
  // the moon out of the glass: a sickle, points back, that rolls through its phases as it goes, dragging its light
  for (let i = 0; i < 4; i++) frame('moon' + i, (L, [cx, cy]) => {
    for (let q = 0; q < 3; q++) L.rect(cx - 12 - q * 5 - (i & 1) * 2, cy - 2 + q * 2 - ((i + q) & 1) * 2, 4 - q, 1, GLOW[2 - (q > 1 ? 1 : 0)]);
    const cut = [3.6, 2.6, 1.6, 2.6][i]; for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const d = Math.hypot(x, y); if (d > 7.2) continue; if (Math.hypot(x + cut + 1.6, y) < 5.4) { if (Math.hypot(x + cut + 1.6, y) > 4.2 && d < 6.4) L.px(cx + x, cy + y, GLOW[1]); continue; } L.px(cx + x, cy + y, GLOW[d > 6 ? (x - y > 3 ? 3 : 4) : x > 3 ? 4 : 3]); }
  });
  // a star shaken off the chart: four arms, long and short in turn, a tail of light
  for (let i = 0; i < 3; i++) for (const nm of ['star', 'shot']) frame(nm + i, (L, [cx, cy]) => { L.rect(cx - 10 - i, cy, 6, 1, GLOW[2]); L.rect(cx - 7, cy - 1, 4, 3, GLOW[2]); star(L, [cx, cy], [5, 4, 3][i]); L.rect(cx - 1, cy - 1, 3, 3, GLOW[4]); if (i) for (const [a, b] of [[-1, -1], [1, 1], [1, -1], [-1, 1]]) { L.px(cx + a * 2, cy + b * 2, GLOW[3]); if (i > 1) L.px(cx + a * 3, cy + b * 3, GLOW[2]); } });
  // the well he opens: a dark little moon with its light all round the edge, and a ring that turns about it
  for (let i = 0; i < 4; i++) frame('well' + i, (L, [cx, cy]) => {
    const pt = (q, r) => [R(cx + cos(q) * r), R(cy + sin(q) * r * 0.3 - cos(q) * 2)], ring = (fr) => { for (let q = 0; q < 90; q++) { const t = (q / 90) * PI * 2; if (sin(t) >= 0 !== fr || (q + i * 4) % 15 > 11) continue; L.px(...pt(t, 15), GLOW[fr ? 3 : 1]); } const m = pt(i * PI / 2 + 0.6, 15); if (sin(i * PI / 2 + 0.6) >= 0 === fr) { L.rect(m[0] - 1, m[1] - 1, 3, 3, GLOW[3]); L.rect(m[0] - 1, m[1] - 1, 2, 2, GLOW[4]); } };
    ring(false); for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = Math.hypot(x, y), v = (-x - y) / 8; if (d > 8.2) continue; L.px(cx + x, cy + y, d > 6.6 ? GLOW[v > 0.4 ? 4 : v > -0.5 ? 3 : 2] : d > 5.4 ? GLOW[1] : INKED); } ring(true);
  });
}

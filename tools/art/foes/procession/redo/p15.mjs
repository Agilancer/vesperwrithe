// The Thirteenth Hour (Black Procession 15, under the Clock Tower): the hour nobody lives to hear. A tall, gaunt mourner,
// stooped at the neck, in a long blue-black funeral coat; in the deep cowl, where a face should be, a cracked clock dial
// with thirteen strokes (the thirteenth red), pale as a moon in fog, and his own yellow jaw hanging under it out of the
// dark. The coat hangs open from throat to knee on bare ribs, and among them a brass pendulum swings: the only warm light
// on him. The dial has no hands: he took them down. The long blued minute hand is his sword, held low; the hour hand is
// the dagger at his side, one long hand at rest on it. A clock chain over his shoulder for a sash, its cone weight at his
// hip; a broken strip of carved cornice on his shoulder is all that is left of the case.
//   Time is his body: he moves only on the tick (hold, then step), and when he is about to strike the pendulum stops.
// The pendulum, the stump of a hand that turns on the dial, the weights and keys on their chains and the rags of the coat
// all live in the game (src/foes/procession_arts/p15.js): a bake leaves them out and only says where they hang; every
// other look at him (the sheets of a painter) paints them in, still.
// Faces right, soles on y = 0. Painted on the redo stage (_stage.mjs) with the forge; dials, jaws, hands, shoes, keys and
// weights are hand-pixelled grids; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, lathe, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, inlay, clamp, lerp, hash, LIGHT, Img, R, sin, cos, abs, min, max, floor, ceil, PAL } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { ENV, FOES_GARRISON: G, FOES_DEAD: D, BOSSES_3: B3, BOSSES_4: B4, PHOBOS, HERO } = PAL;
const COAT = G.black, LIN = PHOBOS.violet, HAZE = G.frock;                 // the coat: blue-black, slate, a cold lit edge; its violet lining; the dial's fog
const SIL = HERO.steel, IRON = [G.black[0], ...HERO.steel];                // the cold metals: bezel, chains, weights, keys
const BR = B3.brass, NIGHT = PHOBOS.royal;
const BLU = [B3.blued[1], NIGHT[1], NIGHT[2], NIGHT[3], NIGHT[4], NIGHT[5], G.steel[6]];                 // blued steel
const SWEPT = [NIGHT[3], NIGHT[4], NIGHT[5], G.steel[6]];                 // ... and the arc it leaves
const WAL = ENV.wood;                                                     // old dark walnut
const BONE = D.bone, BONEF = [BONE[0], BONE[0], BONE[1], BONE[2], BONE[3], BONE[4]], JAWB = D.boneOld;
const EN = D.porcelain, GZ = D.gaze, SHOE = B4.blackPlate, K0 = B4.blackPlate[0];
const LIVE = /bake/.test(process.argv[1] || '') && process.env.P15 !== 'whole';   // baking for the game: what the game moves is left out

// ---------------------------------------------------------------- hand-pixelled parts
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));
// the dial: S s m d: its silver bezel, lit upper left; E e f g: enamel; n: twelve hour-strokes; r R: the thirteenth;
// k: the arbor, a pin; h c: the crack. pivot: the middle of the arbor.
// level; thrown back (his chin to the front); pitched forward (his brow over it)
const DIAL = { S: SIL[4], s: SIL[3], m: SIL[2], d: SIL[1], E: EN[5], e: EN[4], f: EN[3], g: EN[2], n: EN[0], r: GZ[2], R: GZ[2], i: EN[5], I: SIL[3], k: K0, c: K0, h: EN[1], C: JAWB[5], B: JAWB[4], b: JAWB[3], a: JAWB[2], T: EN[5], t: JAWB[1] };
const HEAD_PX = {
  level: { pivot: [6, 7], th: 0, q: 1, jaw: [-6, -2], px: `
    ....SSIIs....
    ..SSfirRism..
    .SfnfirRinem.
    .SffnirRinem.
    SnffEEiiEeenm
    SffEEEEEEEefm
    snEEEEkkEEEnd
    sfEEEEkkEEefd
    snEEEEEEEEend
    sfEEEEEhEeegd
    .snEEEEhEEnd.
    .mEEnEEEhefd.
    ..mmnEcnhdd..
    ....mdccd....` },
  up: { pivot: [5, 5], th: -45, q: 0.62, jaw: [-3, 1], px: `
    SSSSSs......
    SrrEnEs.....
    IrrEEEnm....
    SiEEEEEEm...
    SnEEkkEEnm..
    sEEEkkEEEEm.
    .snEEEEEEnd.
    ..sEEEEhEEd.
    ...mnEEEhnd.
    ....mEnEhcc.
    .....mddcc..` },
  down: { pivot: [5, 6], th: 32, q: 0.72, jaw: [-8, 1], px: `
    .....Ssss...
    ....SEnErrI.
    ...SnEEErrm.
    ..SEEEEEiim.
    .SnEEEEEEnm.
    .sEEEEkkEEm.
    snEEEEkkEnm.
    sEEEEEEEEm..
    snEEEEEEnd..
    sEEEEEEhEd..
    smnEEEhnd...
    .mmnEnhd....
    ..mmcd......` },
};
// the thirteenth stroke: at rest, warming, alight; and gone out
const HEADS = [DIAL, { ...DIAL, r: GZ[3], R: GZ[3], i: GZ[5] }, { ...DIAL, r: GZ[3], R: GZ[3], i: GZ[4], I: GZ[4] }].map((q) => mk(HEAD_PX, q));
// his jaw, one to each head: nothing holds it up. It hangs from one hinge, high in the cowl behind the rim, and swings to
// one side, the chin far down; three teeth are left in it, no two of a height
const JAWS = mk({
  level: { px: `
    CBb.......
    CBb.......
    CBb.......
    CBb.......
    CBb.......
    CBb.......
    CBbk......
    CBbkkk....
    CBbkkkk...
    .CBbkkkk..
    .CBbkkkk..
    .CBbkkkkb.
    ..CBbTkkBb
    ..CBbTkTBb
    ..CCBtTtBb
    ...CCBtBBb
    ...CCBBBBa
    ....CCBBBa
    .....CBBa.
    ......bba.` },
  up: { px: `
    .BB.......
    CBbk......
    CBbkkk....
    .CBbkkkk..
    .CBbkkkkb.
    ..CBbTkkBb
    ..CBbTkTBb
    ...CBtTtBb
    ...CCBBBBb
    ....CCBBBa
    ......bba.` },
  down: { px: `
    CBb.....
    CBb.....
    CBb.....
    CBbkk...
    CBbkkk..
    CBbkkkb.
    CBbTkkBb
    CBbTkTBb
    CCBtTtBb
    .CBBBBBa
    .CCBBBa.
    ...bba..` },
}, DIAL);
// the buckled shoe: dull black, the buckle silver
const FOOT = { a: SHOE[1], b: SHOE[2], c: SHOE[4], d: SHOE[6], B: SIL[3], j: SIL[1] };
const FOOT_PX = {
  flat: { pivot: [3, 6], px: `
    .bccB.......
    .abBjBc.....
    bbbjBjbcc...
    bbbbbbbbdcc.
    aaaabbbbbbcd
    aa.aaaaaaaaa` },
  air: { pivot: [2, 5], px: `
    .cc.B.....
    .bcBjB....
    .bbjBbc...
    abbbbbcc..
    aa.abbbcc.
    a...abbbcd
    ......aabb` },
};
FOOT_PX.toe = FOOT_PX.flat;
const FEET = mk(FOOT_PX, FOOT);
// the near hand: laid over the dagger's boss with its long fingers hanging; and one finger put out, to turn his own hour
// back. pivot: the wrist
const BN = { 5: BONE[5], 4: BONE[4], 3: BONE[3], 2: BONE[2], 1: BONE[1], 0: BONE[0] };
const REST = grid(rows(`
    .344....
    344443..
    2344444.
    .2434344
    .2313234
    .3.3.3.4
    .3.3.4.3
    .2.3.3.2
    ...2.3..`), BN), RESTP = [1, 1];
const FINGER = grid(rows(`
    .0000..
    0455500
    0123450
    .000000`), BN), BEHIND = grid(rows(`
    ..223.
    .23322
    233211
    122332
    .12211
    ..211.`), BN);                                                             // ... and the rest of that hand, on the back of the cowl
const POINT = grid(rows(`
    ....45
    ...44.
    ..343.
    .3443.
    34434.
    24332.
    .2321.
    ..32..`), BN), POINTP = [2, 7];
// what hangs from him: the winding key
const PEW = { S: SIL[3], s: SIL[2], m: SIL[1], d: SIL[0], k: G.black[0] };
const KEY = grid(rows(`
    SS.sS
    S.S.s
    .sSs.
    ..s..
    ..s..
    ..sm.
    ..mm.`), PEW);

// steel on steel: at its loudest, and flying apart
const FLY = { w: EN[5], y: BR[7] ?? BR[6], o: BR[5], r: GZ[4] };
const SPARK = [grid(rows(`
    ....o......
    o...yo...oo
    yo......oy.
    ...........
    ...........
    ...........
    .oy.....yo.
    oo...o...y.
    .....yo....`), FLY), grid(rows(`
    ......y......
    .o....y....o.
    ..y...w...y..
    ...yo.w.oy...
    ...owwwwwo...
    ywwwwwwwwwwwy
    ...owwwwwo...
    ...yo.w.oy...
    ..y...w...y..
    .o....y....o.
    ......y......`), FLY)];

// ---------------------------------------------------------------- the clips
// one swing of the pendulum is 24 ticks (BEAT in p15.js): he stands and walks in halves of just that long
export const plan = {
  classes: { shears: 'heavy' }, distances: { shears: 16 },
  clips(make) {
    make('idle', 8, [3, 3, 4, 14, 3, 3, 4, 14], () => ({}), true);
    make('march', 12, [2, 3, 3, 3, 3, 10, 2, 3, 3, 3, 3, 10], (j) => ({ walk: true, adv: [2, 5, 5, 4, 2, 0][j % 6] }), true);
    make('unstruck', 9, [3, 3, 4, 4, 4, 4, 3, 3, 4], (j) => ({ un: j }));       // the blow that struck him a moment ago has not
    make('jam', 8, [3, 5, 4, 6, 4, 6, 5, 7], (j) => ({ jam: j }));             // struck while his hour is running back: it sticks
    make('death', 16, [4, 6, 8, 6, 7, 5, 4, 4, 4, 4, 4, 4, 5, 12, 12, 16], (j, a, t) => ({ death: t, dj: j }));
  },
};
const UA = 14, FA = 14, TH = 21, SK = 20;                                  // upper arm, forearm, thigh, shin
const FN = -9, FF = 8;                                                     // where his feet stand: near (behind), far (the lead foot)

// ---------------------------------------------------------------- the pose
// hip; sh: the shoulders from the hip; hd: the arbor of the dial from the shoulders; tilt: which head; jaw: how far it
// hangs (px); lead arm: aL its wrist from its shoulder (or WL: where the wrist is in the world), wL the minute hand's
// angle, back: it passes behind him; near arm: aR / WR, wR the hour hand's angle, held: the hour hand is in it (else it
// hangs at his side under the hand), point: the hand going up behind the cowl (1), and there, one finger laid on the dial's rim (2); the coat: sw how far its hem swings (px to the right), up
// how far it lifts, fl how far it flares, op how wide it stands open; fr: the lag of what hangs; cw: of the cowl's crown;
// lit: the thirteenth stroke; pend (px), hour: the pendulum and the stump, for a look that is not the game's; ring: the
// thirteen strokes let out of the dial [x, y, radius, from angle, to angle, how bright]; fN, fF: feet [x, lift, how held]
const REST_POSE = { hip: [-2, -45], sh: [0, -21], hd: [12, -7], tilt: 'level', jaw: 0, aL: [19, 19], wL: 72, aR: [2, 21], wR: -3, sw: 0, up: 0, fl: 0, op: 0, fr: 0, cw: 0, lit: 0, pend: 0, hour: 1, fN: [FN, 0, 'flat'], fF: [FF, 0, 'flat'] };
const F_ = 'flat', A_ = 'air', T_ = 'toe', D_ = 'down', U_ = 'up', L_ = 'level';
const rep = (n, v) => Array(n).fill(v);
const MOVES = {
  // the long hand swept up to twelve, all of him drawn up after it; then the whole hour brought down on him
  minute: {
    hip: [[-2, -44], [-3, -43], [-2, -46], [-1, -47], [-1, -48], [0, -45], [3, -41], [4, -38], [4, -34], [4, -36], [3, -40], [1, -43], [-1, -45], [-2, -45]],
    sh: [[-1, -21], [-2, -21], [-3, -22], [-3, -23], [-4, -23], [1, -22], [6, -19], [8, -17], [9, -16], [9, -16], [7, -19], [4, -20], [1, -21], [0, -21]],
    hd: [[11, -8], [10, -9], [9, -10], [8, -11], [7, -11], [10, -9], [13, -5], [13, -2], [13, -1], [13, -2], [13, -4], [13, -5], [12, -6], [12, -7]],
    tilt: [L_, L_, L_, L_, L_, L_, L_, D_, D_, D_, L_, L_, L_, L_], jaw: [0, 0, 1, 1, 2, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    aL: [[18, 17], [18, 7], [16, -14], [19, -21], [18, -22], [19, -20], [20, 6], [17, 6], [18, 3], [12, 25], [15, 20], [18, 18], [19, 18], [19, 19]],
    wL: [84, 120, 156, 180, 183, 162, 95, 89, 87, 65, 66, 69, 72, 72],   // (it is stopped at the height of his breast, over a crouch and a slide, and falls to the floor when it is spent)
    aR: [[2, 23], [1, 23], [-1, 24], [-2, 25], [-2, 25], [-2, 24], [-6, 21], [-8, 19], [-7, 20], [-6, 21], [-3, 22], [0, 23], [2, 23], [2, 23]],
    sw: [0, 1, 1, 0, -1, -3, -6, -6, -2, 3, 2, 0, -1, 0], fl: [0, 0, -1, -2, -2, 0, 1, 2, 2, 1, 0, 0, 0, 0], op: [0, 0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0], lit: [0, 0, 1, 2, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0],
    fN: [[FN, 0, F_], [FN, 0, F_], [FN + 3, 2, A_], [FN + 5, 0, F_], [FN + 5, 0, F_], [FN - 1, 0, F_], [FN - 6, 0, T_], [FN - 5, 4, A_], [FN - 4, 0, F_], [FN - 4, 0, F_], [FN - 4, 0, F_], [FN - 2, 2, A_], [FN, 0, F_], [FN, 0, F_]],
    fF: [[FF, 0, F_], [FF, 0, F_], [FF, 0, F_], [FF, 0, F_], [FF, 0, F_], [FF + 4, 6, A_], [FF + 13, 4, A_], [FF + 13, 0, F_], [FF + 8, 0, F_], [FF + 8, 0, F_], [FF + 8, 0, F_], [FF + 8, 0, F_], [FF + 4, 3, A_], [FF, 0, F_]],
  },
  // both arms put out, the hands of the clock hung from them like weights, the jaw wide, the coat thrown open on the ribs:
  // a bell; and the bell comes down
  chime: {
    hip: [[-2, -44], [-2, -42], [-2, -45], [-2, -46], [-2, -46], [-2, -48], [0, -37], [0, -33], [0, -32], [0, -33], [0, -37], [-1, -42], [-2, -44], [-2, -45]],
    sh: [[0, -20], [3, -18], [-1, -21], [-2, -22], [-3, -22], [-3, -23], [7, -19], [11, -15], [12, -14], [11, -15], [8, -18], [4, -20], [1, -21], [0, -21]],
    hd: [[12, -6], [12, -3], [9, -9], [7, -10], [7, -10], [5, -12], [12, -3], [12, 1], [12, 2], [12, 1], [12, -3], [12, -5], [12, -6], [12, -7]],
    tilt: [L_, D_, L_, L_, L_, U_, D_, D_, D_, D_, L_, L_, L_, L_], jaw: [0, 0, 2, 3, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0],
    aL: [[17, 18], [12, 15], [22, 6], [27, -3], [27, -5], [21, -17], [14, 0], [9, -6], [8, -7], [9, -6], [12, -1], [15, 8], [18, 16], [19, 19]],
    WL: [0, 0, 0, 0, 0, 0, [30, -48], [30, -48], [30, -48], [30, -48], [30, -48], 0, 0, 0],
    wL: [57, 30, 12, 0, 0, 3, 0, 0, 0, 0, 3, 24, 57, 72],
    aR: [[2, 23], [-3, 21], [-17, 11], [-26, -3], [-26, -5], [-20, -16], [8, 18], [8, 18], [8, 18], [8, 18], [6, 19], [4, 21], [3, 22], [2, 23]],
    WR: [0, 0, 0, 0, 0, 0, [13, -28], [13, -26], [13, -26], [13, -26], [11, -29], 0, 0, 0],
    wR: [-3, 0, 0, 0, 0, -3, 0, 0, 0, 0, 0, -3, -3, -3], held: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    sw: [0, 1, 0, 0, 0, 1, -2, -3, -2, 1, 2, 1, 0, 0], up: [0, 0, 1, 2, 2, 5, 0, 0, 0, 0, 0, 0, 0, 0], fl: [0, -1, 3, 7, 8, 7, 4, 3, 4, 3, 2, 1, 0, 0], op: [0, -1, 2, 4, 4, 4, 1, 0, 0, 0, 0, 0, 0, 0], lit: [0, 0, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0],
    ring: [0, 0, 0, 0, 0, 0, [30, -2, 17, 90, 270, 2], [30, -2, 24, 90, 270, 2], [30, -2, 29, 90, 270, 1], [30, -2, 33, 90, 270, 0], 0, 0, 0, 0],
  },
  // bent over backward, his own finger put to the dial to turn it: everything about him lifts and runs the wrong way
  rewind: {
    hip: [[-2, -44], [-1, -44], [2, -43], [5, -42], [6, -41], [3, -43], [-1, -46], [-2, -45], [-2, -43], [-2, -44], [-2, -46], [-2, -44], [-2, -45], [-2, -45]],
    sh: [[-2, -21], [-6, -20], [-11, -18], [-15, -15], [-16, -14], [-10, -18], [1, -22], [4, -20], [4, -19], [2, -20], [-1, -22], [1, -21], [0, -21], [0, -21]],
    hd: [[10, -9], [6, -11], [1, -13], [-4, -13], [-5, -12], [1, -13], [10, -9], [13, -4], [13, -3], [12, -5], [10, -9], [12, -6], [13, -7], [12, -7]],
    tilt: [L_, L_, U_, U_, U_, U_, L_, D_, L_, L_, L_, L_, L_, L_], jaw: [0, 1, 1, 1, 2, 2, 2, 1, 1, 0, 0, 0, 0, 0],
    aL: [[17, 20], [13, 23], [1, 27], [-13, 24], [-16, 22], [-6, 26], [3, 27], [9, 26], [13, 24], [17, 21], [20, 17], [19, 20], [19, 18], [19, 19]],
    wL: [60, 42, 0, -57, -63, -39, -12, 12, 33, 57, 78, 69, 75, 72], back: [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    aR: [[4, 20], [-13, 9], [0, 0], [0, 0], [0, 0], [0, 0], [-13, 8], [-3, 18], [5, 19], [3, 22], [2, 23], [2, 23], [2, 23], [2, 23]], point: [0, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0],
    sw: [0, 3, 7, 11, 12, 8, -3, -5, -3, 2, 1, -1, 1, 0], up: [0, 1, 4, 8, 9, 6, 1, 0, 0, 0, 0, 0, 0, 0], op: [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], lit: [0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0, 0, 0, 0],
    ring: [0, 0, [0, -48, 32, 0, 360, 0], [0, -48, 30, 14, 374, 1], [0, -48, 29, 30, 390, 1], [0, -48, 25, 52, 412, 2], [0, -48, 21, 80, 440, 2], [0, -48, 18, 108, 468, 2], [0, -48, 15, 130, 490, 1], 0, 0, 0, 0, 0],
    fN: [[FN, 0, F_], [FN, 0, F_], [FN, 0, F_], [FN, 0, F_], [FN, 0, F_], [FN, 0, F_], [FN, 0, F_], ...rep(7, [FN, 0, F_])],
    fF: [[FF, 0, F_], [FF, 0, F_], [FF + 2, 2, A_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 3, 2, A_], ...rep(7, [FF, 0, F_])],
  },
  // the long hand and the short one opened on him like shears; and shut
  shears: {
    hip: [[-2, -44], [-4, -41], [-6, -38], [-7, -36], [-8, -35], [-5, -38], [2, -40], [4, -40], [4, -40], [3, -41], [2, -43], [0, -44], [-1, -45], [-2, -45]],
    sh: [[1, -21], [4, -19], [7, -18], [9, -17], [9, -17], [9, -18], [9, -18], [9, -18], [9, -18], [8, -19], [6, -20], [3, -20], [1, -21], [0, -21]],
    hd: [[12, -6], [12, -5], [12, -4], [12, -4], [12, -5], [12, -4], [13, -4], [13, -4], [13, -4], [13, -4], [13, -5], [12, -6], [12, -7], [12, -7]],
    tilt: rep(14, L_), jaw: [0, 0, 1, 2, 3, 3, 2, 1, 1, 0, 0, 0, 0, 0],
    aL: [[18, 13], [18, 0], [17, -11], [16, -16], [15, -17], [16, -12], [13, -2], [11, -1], [7, -1], [13, 3], [18, 13], [19, 16], [19, 18], [19, 19]],
    wL: [84, 105, 123, 132, 135, 126, 102, 66, 69, 102, 90, 78, 72, 72],
    aR: [[5, 22], [15, 18], [23, 12], [26, 8], [26, 9], [26, 7], [24, 12], [23, 15], [19, 15], [20, 15], [12, 19], [6, 22], [3, 23], [2, 23]],
    wR: [0, 21, 33, 39, 36, 48, 84, 120, 117, 69, 45, 9, -3, -3], held: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    sw: [0, 1, 1, 0, 0, -2, -6, -5, -1, 3, 2, 0, 0, 0], lit: [0, 0, 1, 2, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0], spark: [0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 0],
    fN: [[FN, 0, F_], [FN, 0, F_], [FN - 2, 2, A_], [FN - 5, 0, F_], [FN - 5, 0, F_], [FN - 9, 0, T_], [FN - 10, 3, A_], [FN - 4, 0, F_], [FN - 8, 0, F_], [FN - 8, 0, F_], [FN - 5, 3, A_], [FN, 0, F_], [FN, 0, F_], [FN, 0, F_]],
    fF: [[FF, 0, F_], [FF, 0, F_], [FF, 0, F_], [FF, 0, F_], [FF, 0, F_], [FF + 1, 5, A_], [FF + 13, 0, F_], [FF + 9, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 2, 2, A_], [FF, 0, F_]],
  },
};
// he runs down: ticks slower, slower; the long hand for a staff; the pendulum stops at the bottom; he folds up, and the
// dial rolls out of the cowl, spins and falls flat, and the red stroke goes out last
const DEATH = {
  hip: [[-5, -44], [-4, -44], [-1, -41], [-2, -38], [-2, -28], [-2, -26], [-2, -20], [-3, -15], [-4, -13], [-4, -12], ...rep(6, [-4, -11])],
  sh: [[-6, -20], [-2, -21], [4, -19], [2, -19], [5, -19], [6, -18], [11, -13], [14, -7], [15, -4], [15, -2], ...rep(6, [15, -1])],
  hd: [[3, -11], [10, -9], [12, -4], [12, -5], [12, -3], [12, -1], [11, 3], [9, 4], [8, 4], [8, 3], ...rep(6, [8, 2])],
  tilt: [U_, L_, D_, L_, D_, D_, D_, D_, ...rep(8, D_)], jaw: [3, 2, 1, 2, 1, 1, 1, ...rep(9, 0)],
  aL: [[15, 10], [16, 22], ...rep(14, [14, 20])], WL: [0, 0, [30, -34], [30, -34], [31, -36], [31, -35], [32, -21], [29, -10], [27, -6], [26, -5], ...rep(6, [26, -5])],
  wL: [93, 54, 45, 45, 39, 42, 63, 81, 87, 87, ...rep(6, 87)],
  aR: [[-8, 16], [-2, 23], [3, 21], [-1, 22], [4, 20], [4, 20], [10, 14], [12, 9], [12, 7], ...rep(7, [12, 6])],
  sw: [4, 1, -3, 2, 0, 0, -3, -2, ...rep(8, 0)], fl: [0, 0, 0, 1, 5, 6, 8, 9, 10, ...rep(7, 11)], lit: [1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 1, 0],
  fN: [[FN, 0, F_], [FN - 3, 2, A_], [FN - 3, 0, F_], [FN - 3, 0, F_], [-22, 0, T_], [-22, 0, T_], [-23, 0, T_], ...rep(9, [-24, 0, T_])],
  fF: [[FF, 0, F_], [FF, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 5, 0, F_], [FF + 4, 0, F_], ...rep(9, [-16, 0, T_])],
  pend: [3, -3, 3, -2, 1, ...rep(11, 0)], hour: [1, 1, 2, 2, 3, ...rep(11, 3)],
  // the dial let go: [x, y of its middle, turned by, how round it stands, dead]
  dial: [...rep(7, 0), [33, -8, 70, 1], [47, -8, 190, 1], [60, -8, 300, 1], [71, -8, 395, 1], [79, -7, 430, 0.72], [82, -4, 446, 0.42], [82, -4, 446, 0.42], [82, -4, 446, 0.42], [82, -4, 446, 0.42]],
};
function poseOf(f) {
  const j = f.j, p = { ...REST_POSE };
  const M = f.dj !== undefined ? DEATH : MOVES[f.name];
  if (M) { for (const q of Object.keys(M)) p[q] = M[q][j]; p.hour = M.hour ? p.hour : 1; return p; }
  if (f.name === 'idle') {
    // a tick and he has moved; and then he has not. (tick: out; tock: back)
    const k = (v) => v[j], s = j < 4 ? 1 : -1, m = j % 4, o = [0.6, 1.4, 0.8, 1][m];
    p.pend = k([3, 2, 0, -3, -3, -2, 0, 3]); p.hour = j < 4 ? 1 : 2; p.hd = at(p.hd, R(0.5 * (1 + s * o)), R(0.5 * (1 + s * o))); p.sh = at(p.sh, 0, s > 0 ? [0, 1, 0, 0][m] : [1, 0, 1, 1][m]);
    p.aL = at(p.aL, 0, k([1, 2, 1, 1, 0, -1, 0, 0])); p.wL += k([0, -3, 0, 0, 0, 3, 0, 0]); p.aR = at(p.aR, 0, k([0, 1, 1, 1, 1, 0, 0, 0])); p.jaw = k([1, 1, 1, 0, 0, 1, 1, 0]); p.sw = k([0, 1, 2, 1, 1, 0, -1, 0]); p.fr = k([0, 0, 1, 1, 1, 0, -1, 0]); p.cw = k([0, 1, 1, 0, 0, -1, 0, 0]);
  } else if (f.walk) {
    // a step to the tick: he is there; he waits for the next. (first half: the near foot comes through)
    const m = j % 6, near = j < 6, cum = [2, 7, 12, 16, 18, 18][m], pl = [9 - cum, 0, F_], sg = [[-9, 3, T_], [-5, 6, A_], [2, 7, A_], [8, 4, A_], [10, 1, A_], [9, 0, F_]][m];
    p.fN = near ? at3(sg, -1) : at3(pl, -1); p.fF = near ? at3(pl, 1) : at3(sg, 1);
    const k = (v) => v[m], s = near ? 1 : -1;
    p.hip = [-1, -44 + k([1, 0, -1, 0, 2, 1])]; p.sh = [k([4, 6, 5, 3, 2, 3]), -20 + k([1, 0, 0, 0, 1, 0])]; p.hd = [12 + k([-1, -1, 0, 1, 1, 0]), -5 + k([-1, 0, 0, 1, 2, 1])]; p.jaw = k([0, 0, 0, 1, 2, 1]); p.cw = k([-1, -1, 0, 1, 1, 0]);
    p.aL = [18 + s * k([1, 1, 0, -1, -2, -2]), 19 + k([0, -1, 0, 1, 2, 1])]; p.wL = 72 + k([0, 3, 3, 0, -3, 0]); p.aR = [1 + s * k([0, 1, 2, 2, 1, 1]), 22 + k([0, 0, -1, 0, 1, 1])];
    p.sw = k([-2, -4, -5, -3, 0, -1]); p.fr = k([-1, -3, -4, -3, 0, 1]); p.pend = (near ? 1 : -1) * k([3, 2, 1, -1, -2, -3]); p.hour = near ? 1 : 2;
  } else if (f.name === 'hurt' || f.jam !== undefined || f.un !== undefined) {
    // hurt: rocked back, the jaw thrown open. jam: his hour sticks: he shudders between two ticks, the long hand down.
    // unstruck: the same blow, run backward, the thirteen strokes closing on the dial
    const h = f.un !== undefined ? [0.5, 0.84, 1, 0.8, 0.5, 0.22, 0, 0, 0][j] : f.jam !== undefined ? [1, 0.5, 0.86, 0.4, 0.7, 0.3, 0.46, 0.16][j] : [0.7, 1, 0.8, 0.42, 0.14][j];
    p.hip = [-2 - 4 * h, -45 + 2 * h]; p.sh = [-7 * h, -21 + 2 * h]; p.hd = [12 - 9 * h, -7 - 4 * h]; p.tilt = h > 0.72 ? U_ : L_; p.jaw = R(3 * h);
    p.aL = [19 - 6 * h, 19 - 9 * h]; p.wL = 72 + 24 * h; p.aR = [2 - 10 * h, 23 - 8 * h]; p.sw = R(6 * h); p.fr = R(4 * h); p.op = R(h * 1.4);
    p.fN = [[FN - 1, 2, A_], [FN - 5, 0, F_], [FN - 5, 0, F_], [FN - 2, 2, A_], [FN, 0, F_]][min(j, 4)];
    if (f.jam !== undefined) {
      const K = (v) => v[j]; p.tilt = K([U_, D_, D_, D_, D_, D_, D_, L_]); p.turn = K([U_, L_, D_, L_, D_, L_, D_, L_]); p.spring = K([[4, 0], [8, 2], [6, -1], [8, 3], [6, 0], [8, 2], [6, 0], [3, 0]]); p.held = j < 7 ? 1 : 0;
      p.hip = K([[-5, -39], [-6, -30], [-5, -32], [-6, -29], [-5, -31], [-6, -29], [-5, -32], [-3, -40]]); p.sh = K([[-2, -19], [9, -16], [7, -17], [9, -16], [8, -16], [9, -15], [7, -17], [3, -20]]); p.hd = K([[4, -6], [9, -3], [8, -4], [9, -2], [8, -4], [9, -2], [8, -4], [10, -5]]);
      p.WL = K([[22, -30], [25, -14], [24, -15], [25, -14], [25, -15], [25, -14], [24, -16], 0]); p.wL = K([57, 75, 75, 75, 75, 75, 72, 66]); p.aL = [16, 23]; p.WR = K([[-14, -30], [-16, -18], [-16, -19], [-16, -18], [-16, -19], [-16, -18], [-15, -20], 0]); p.wR = K([-30, -57, -54, -57, -54, -57, -51, -3]); p.aR = [2, 22];
      p.fN = j === 7 ? [FN - 1, 0, F_] : [FN - 3, 0, F_]; p.lit = K([2, 0, 1, 0, 1, 0, 0, 0]); p.sw = K([4, -2, 1, -2, 1, -1, 1, 0]); p.fl = K([0, 3, 3, 4, 3, 3, 2, 0]); p.op = K([1, 2, 2, 2, 2, 2, 1, 0]); p.jaw = K([3, 2, 1, 2, 1, 1, 1, 0]); p.pend = K([3, 2, 2, 1, 1, 0, 0, 0]);
    }
    if (f.un !== undefined) { p.fN = [FN - R(3 * h), 0, F_]; p.lit = [1, 1, 2, 2, 2, 2, 2, 1, 0][j]; const rg = [38, 33, 28, 22, 16, 11, 0, 0, 0][j]; if (rg) p.ring = [...neck(p).map(R), rg, 20 + j * 24, 380 + j * 24, j < 2 ? 0 : 1]; if (j === 6) { p.hip = [-1, -47]; p.sh = [1, -22]; p.hd = [12, -8]; p.aL = [19, 15]; p.wL = 78; } if (j === 7) p.hip = [-2, -46]; }
  } else if (f.name === 'dodge') {
    const K = (v) => v[j];
    p.hip = K([[-2, -43], [0, -39], [2, -42], [2, -44], [1, -44], [-3, -39], [-2, -42], [-2, -45]]); p.sh = K([[1, -20], [4, -18], [8, -18], [9, -18], [8, -18], [5, -18], [2, -20], [0, -21]]); p.hd = K([[12, -6], [12, -4], [12, -3], [12, -3], [12, -3], [12, -3], [12, -5], [12, -7]]);
    p.tilt = K([L_, L_, D_, D_, D_, L_, L_, L_]); p.aL = K([[19, 18], [19, 15], [21, 11], [22, 9], [22, 10], [20, 16], [19, 19], [19, 19]]); p.wL = K([72, 78, 87, 90, 87, 75, 69, 72]); p.aR = K([[2, 23], [3, 22], [6, 20], [7, 19], [6, 20], [3, 22], [2, 23], [2, 23]]);
    p.fN = K([[FN, 0, F_], [FN, 0, F_], [FN + 3, 4, A_], [FN + 1, 7, A_], [FN - 1, 5, A_], [FN - 6, 0, F_], [FN - 4, 0, F_], [FN, 0, F_]]); p.fF = K([[FF, 0, F_], [FF, 0, F_], [FF + 5, 0, T_], [FF + 5, 8, A_], [FF + 1, 9, A_], [FF - 1, 2, A_], [FF - 1, 0, F_], [FF, 0, F_]]);
    p.sw = K([0, -1, 6, 11, 10, 6, 1, -1]); p.up = K([0, 0, 2, 5, 5, 1, 0, 0]); p.fr = K([0, -1, 3, 6, 6, 4, 1, 0]); p.jaw = K([0, 1, 1, 1, 1, 2, 1, 0]);
  }
  return p;
}
const at3 = ([x, l, m], o) => [x + o, l, m];
const neck = (p) => [p.hip[0] + p.sh[0] + p.hd[0] + 6, p.hip[1] + p.sh[1] + p.hd[1] - 3];             // the arbor of the dial
function solve(p) {
  const H = p.hip, S = add(H, p.sh), C = neck(p), arm = (s, t, w, bend) => { const e0 = w || add(s, t), q = ikp(s, e0, UA, FA, bend); return { s, e: q.mid, w: q.end }; };
  const leg = (h, [x, lift, mode]) => { const q = ikp(h, [x - 1, -lift - (mode === 'toe' ? 7 : 5)], TH, SK, -1); return { h, k: [max(q.mid[0], min(q.mid[0] + 4, q.end[0] + 2)), min(-3, q.mid[1])], an: q.end, mode, lift }; };
  return { H, S, C, aL: arm(at(S, 14, 8), add(p.aL, [-4, -3]), p.WL, 1), aR: arm(at(S, -6, 3), p.aR, p.point > 1 ? at(C, -13, 6) : p.WR, p.point ? -1 : 1), lN: leg(at(H, -2, 1), p.fN), lF: leg(at(H, 3, 1), p.fF) };
}

// ---------------------------------------------------------------- the parts
const ln = (L, A, B, c) => { const n = max(1, ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))); for (let i = 0; i <= n; i++) L.px(R(lerp(A[0], B[0], i / n)), R(lerp(A[1], B[1], i / n)), c); };
const poly = (L, P, c) => { for (let i = 0; i + 1 < P.length; i++) ln(L, P[i], P[i + 1], c); };
const low = (q, m = -1) => [q[0], min(m, q[1])];                          // cloth lies on the floor, never under it
// a hung length of cloth between two edges (frame pixels, top to hem, as many points in each), cut in folds by hand:
// each fold { t: where it starts across the top (0..1), h: across the hem, k: [[to, tone], ...] its bands from its lit
// side to its channel }. rim: the tone of the cold edge down the lit side. tabs: how far each fold's torn end hangs
function cloth(L, A, B, folds, Rp, o = {}) {
  const n = A.length, m = new Img(L.w, L.h), tab = o.tabs || [], last = n - 1, down = [], fy = o.floor ?? 1e9;
  folds.forEach((q, i) => { const u0 = q.h, u1 = i + 1 < folds.length ? folds[i + 1].h : 1, T = tab[i] ?? 0, c = mix(A[last], B[last], lerp(u0, u1, q.p ?? 0.45)); down.push(mix(A[last], B[last], u0 + 0.001), [c[0], min(fy, c[1] + T)]); }); down.push(B[last]);
  m.poly([...A, ...down, ...B.slice().reverse()], 0xffffffff); const b = m.bounds(); if (!b) return m;
  const side = (P, Q, x, y) => ((Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (x - P[0])) / (Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1);
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const X = x + 0.5, Y = y + 0.5; let i = 0, v = 0;
    for (i = 0; i < last; i++) { const d0 = side(A[i], B[i], X, Y), d1 = -side(A[i + 1], B[i + 1], X, Y); if (d1 >= 0 || i === last - 1) { v = clamp(d0 / ((d0 + d1) || 1)); break; } }
    const P = mix(A[i], A[i + 1], v), Q = mix(B[i], B[i + 1], v), V = (i + v) / last, e = [Q[0] - P[0], Q[1] - P[1]], u = clamp(((X - P[0]) * e[0] + (Y - P[1]) * e[1]) / (e[0] * e[0] + e[1] * e[1] || 1), 0, 0.999);
    const w = V * V * (3 - 2 * V); let k = 0; const at0 = (q) => lerp(q.t, q.h, w) + (q.t > 0 ? sin(V * 5 + q.t * 9) * 0.016 : 0);
    for (let s = 0; s < folds.length; s++) if (u >= at0(folds[s])) k = s;
    const u0 = at0(folds[k]), u1 = k + 1 < folds.length ? at0(folds[k + 1]) : 1, z = (u - u0) / (u1 - u0 || 1); let c = 1; for (const [to, tone] of folds[k].k) if (z <= to) { c = tone; break; }
    if (o.rim !== undefined && !m.a(x - 1, y) && !(o.gap && o.gap(V))) c = o.rim;
    L.px(x, y, Rp[clamp(R(c), 0, Rp.length - 1)]);
  }
  return m;
}
// a small chain: links face on and edge on in turn, along a line of points
function links(L, P, Rp) { let s = 0; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], n = max(1, R(len(sub(b, a)))); for (let q = 0; q < n; q++, s++) { const [x, y] = mix(a, b, q / n).map(R), k = s % 4; if (k === 0) { L.px(x, y, Rp[3]); L.px(x + 1, y, Rp[2]); } else if (k === 1) { L.px(x, y, Rp[2]); L.px(x + 1, y, Rp[1]); } else L.px(x, y, Rp[1]); } } }

// blued steel in the weapon's own frame: a turned profile [[s, half-width], ...], its upper flat lit, its lower flat dark,
// both edges ground bright; the point is the light's
function steel(L, J, prof, o = {}) {
  const m = new Img(L.w, L.h); m.poly(J.pts(lathe(prof)), 0xffffffff); const b = m.bounds(); if (!b) return;
  const side = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), k = t * side, up = !m.a(x, y - 1) || !m.a(x - 1, y), dn = !m.a(x, y + 1) || !m.a(x + 1, y);
    const hot = s > (o.hot ?? 99); let i = k > 0.5 ? 4 : k > -0.7 ? 3 : 2; if (k > 0.5 && up) i = hot ? 6 : 5; else if (dn && k < 0) i = hot ? 4 : 1; else if (hot) i += 1;
    L.px(x, y, BLU[min(6, i)]);
  }
}
// a hand of the clock: its counterpoise under the fist, the boss with the pin it hung by (his guard), a thin stem with one
// bead, the pierced spade and its long point
function clockHand(L, J, o) {
  const n = o.n, m = o.bead;
  if (m) steel(L, J, [[-10, 0.6], [-8.6, 2.2], [-6.8, 2], [-5, 1.1], [0, 1.1]]); else steel(L, J, [[-6, 0.8], [-4.6, 1.8], [-3, 1.1], [0, 1.1]]);
  steel(L, J, [[3, 1.4], [n + 2, 1.1]]);
  if (m) steel(L, J, [[m - 1.6, 1], [m - 0.6, 2.4], [m + 0.8, 2.4], [m + 2, 1]]);
  const c = J.at(6, 0).map(R); for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { if (Math.hypot(x, y) > (m ? 3.3 : 2.4)) continue; L.px(c[0] + x, c[1] + y, BLU[x + y < -3 ? 5 : x + y < 1 ? 3 : x + y < 3 ? 2 : 1]); }
  L.rect(c[0] - 1, c[1] - 1, 2, 2, SIL[3]); L.px(c[0] - 1, c[1] - 1, SIL[4]); L.px(c[0], c[1], SIL[2]);
  steel(L, J, [[n + 1.6, 0.8], [n - 1.6, 2.2], [n - 1.8, o.w - 1], [n - 0.2, o.w], [n + 2.4, o.w - 0.1], [n + 5, o.w * 0.74], [n + 7.6, o.w * 0.44], [n + 10, 1.5], [o.tip - 3, 0.9], [o.tip, 0.4]], { hot: n + 6 });
  { const e = J.at(n + 2.8, 0).map(R); if (m) L.rect(e[0] - 1, e[1] - 1, 3, 3, 0); else L.rect(e[0], e[1] - 1, 1, 2, K0); }                                                             // the long one's spade is pierced
}
const MINUTE = { n: 29, w: 5, tip: 47, bead: 17 }, HOUR = { n: 18, w: 4.4, tip: 30 };

// a bone hand closed on a stem: its back, four knuckles, the fingers folded under
function fist(L, J, far) {
  const B = far ? BONEF : BONE, side = J.n[1] < 0 ? 1 : -1;
  sculpt(L, J.pts([[-3.6, -2], [-2, -3], [3, -3], [4.4, -1.4], [4.2, 1.8], [2, 2.8], [-2.6, 2.8], [-3.8, 1.2]]), B, { bevel: 1.8, base: 0.54, contrast: 0.5 });
  for (let i = 0; i < 3; i++) { const s = -1.6 + i * 2; ln(L, J.at(s, 0.4 * -side), J.at(s, 3 * -side), B[1]); }
  for (let i = 0; i < 4; i += 2) { const q = J.at(-2.4 + i * 2, 1.4 * side).map(R); L.rect(q[0], q[1], 2, 1, B[4]); }
}

// a mourner's sleeve: close to the elbow, then wide, its cuff hanging open under the wrist, violet inside
function sleeve(st, L, A, o, Rp = COAT) {
  const P = st.P, u = dir(angOf(P(A.e), P(A.w))), n = [u[1], -u[0]], e = P(A.e), w = P(add(A.e, sub(A.w, A.e), 0.72)), up = n[1] < 0 || (n[1] === 0 && n[0] < 0) ? 1 : -1, N = (q, k) => add(q, n, k * up);
  // the cuff hangs plumb under a level arm; an arm held up or straight down has less of it to hang
  const lev = abs(u[0]), d = max(4, o.drop * (0.35 + 0.65 * lev)), sx = o.lag || 0, hangs = at(w, -1.4 + sx, d);
  L.poly([N(w, 3.4), at(w, 1.6 + sx, d * 0.5), at(w, -1 + sx, d), N(w, -2)], LIN[1]); ln(L, at(w, 1.4 + sx * 0.6, d * 0.5), at(w, sx, d - 1), LIN[3]);
  if (o.round) { const c = Array.from({ length: 12 }, (_, i) => add(e, dir(i * 30), 4.4)); sculpt(L, c, Rp, { bevel: 2.4, base: 0.4, contrast: 0.52 }); }                                       // a bent elbow, in the round
  st.limb(L, A.s, A.e, 4.2, 3.6, Rp, { belly: 0.08, base: 0.36, contrast: 0.52, bevel: 2.2, fn: o.crease });
  if (lev > 0.3) cloth(L, [N(e, 3.8), N(w, 3.6)].reverse(), [at(e, 0, 3.6), hangs].reverse(), [{ t: 0, h: 0, k: [[0.4, 4], [1, 3]] }, { t: 0.36, h: 0.4, k: [[0.3, 3], [1, 2]] }, { t: 0.7, h: 0.72, k: [[0.4, 2], [1, 1]] }], Rp, {});
  else st.limb(L, A.e, mix(A.e, A.w, 0.76), 3.6, 4.6, Rp, { belly: 0, base: 0.36, contrast: 0.52, bevel: 2.2, cap: 0.4 });
  ln(L, N(e, 3.4), N(w, 3.2), Rp[5]); if (lev > 0.3) ln(L, N(w, 3.2), at(w, -1.2 + sx, d - 0.6), Rp[4]);
  return hangs;
}
// a dead man's leg: the thigh bone, thin and flaring to the knee; the knee a knob; under it a notch, the last of the calf
// behind the shin, and then nothing but the bone, down to the knuckle of the ankle
const KNEE = `
    .4443.
    455432
    454332
    433322
    .3221.`;
function leg(st, Lg, far) {
  const F = FEET[Lg.mode], B = far ? BONE : BONEF, T = dim(BONE, far ? 1 : 2), knee = grid(rows(KNEE), { 5: B[5], 4: B[4], 3: B[3], 2: B[2], 1: B[1] });
  // a form about a bone from a to b: [along, how far to the front, how far to the back]
  const form = (L, a, b, P, Rp, q) => { const A = st.P(a), J = joint(A, angOf(A, st.P(b)), 3), g = J.at(0, 1)[0] > J.at(0, 0)[0] ? 1 : -1; sculpt(L, J.pts([...P.map(([s, f]) => [s, f * g]), ...P.slice().reverse().map(([s, , r]) => [s, -r * g])]), Rp, q); };
  const th = len(sub(Lg.k, Lg.h)), sh = len(sub(Lg.an, Lg.k));
  st.part((L) => {
    form(L, Lg.h, Lg.k, [[-1, 2.2, 2.2], [th * 0.3, 1.8, 1.8], [th * 0.7, 1.5, 1.5], [th - 1, 2.6, 2.4]], T, { bevel: 1.5, base: 0.58, contrast: 0.6 });
    form(L, Lg.k, Lg.an, [[1, 1.2, 0.9], [3.6, 1.2, 0.9], [5, 1.3, 2.4], [sh * 0.36, 1.4, 3.3], [sh * 0.5, 1.2, 2.7], [sh * 0.64, 1, 1.2], [sh * 0.74, 1, 0.8], [sh, 1, 0.9]], B, { bevel: 1.5, base: 0.56, contrast: 0.6 });
    st.stamp(L, F.img, F.pivot, at(Lg.an, 0, Lg.mode === 'toe' ? 7 : 5));
    const n = st.P(Lg.an).map(R); L.rect(n[0] - 2, n[1] - 2, 4, 2, B[3]); L.rect(n[0] - 2, n[1] - 2, 2, 1, B[5]); L.rect(n[0] - 2, n[1], 4, 1, B[2]);
    const k = st.P(Lg.k).map(R); L.blit(knee, k[0] - 3, k[1] - 2); L.rect(k[0] - 1, k[1] + 3, 3, 1, B[0]); L.px(k[0] - 2, k[1] + 3, B[1]);
  }, { sep: BONE[0] });
}

// the edges of the coat: the near half (its back edge A, its open edge B), the far flap turned back on its lining
function edges(sk, p) {
  const { S, H } = sk, { sw, up, fl } = p, op = p.op + 1, b = max(-14, min(0, S[0] - H[0])) * 0.3, m = (q) => low(q);
  return {
    A: [at(S, -1, -4), at(S, -8, 0), at(S, -10, 8), at(H, -7 + b, 0), at(H, -9 + sw * 0.4 - fl * 0.4, 14), at(H, -14 + sw - fl, 31 - up)].map(m),
    B: [at(S, 7, -3), at(S, 5 - op * 0.4, 3), at(S, 2 - op, 10), at(H, 1 - op, 1), at(H, 3 + sw * 0.3 - op, 12), at(H, 5 + sw * 0.7 - op, 24 - up * 0.8)].map(m),
    near: [at(S, 4, 3), at(S, 2 - op, 10), at(H, 1 - op, 1), at(H, 3 - op, 12), at(H, 4 + sw * 0.6 - op, 22 - up)].map(m),
    far: [at(S, 10, 3), at(S, 11 + op * 0.4, 10), at(H, 11 + op * 0.7, 1), at(H, 14 + op + fl * 0.3, 12), at(H, 17 + op + sw * 0.6 + fl * 0.6, 24 - up)].map(m),
    out: [at(S, 12, 3), at(S, 13 + op * 0.5, 10), at(H, 13 + op, 1), at(H, 17 + op * 1.2 + fl * 0.5, 12), at(H, 22 + op * 1.2 + sw * 0.6 + fl, 25 - up)].map(m),
  };
}
// the pendulum, still: a brass rod and its bob, dx px to the right of plumb. pivot: the top of the rod
function pendulum(dx) {
  const g = new Img(15, 23), x = 7 + dx, y = 17 - (abs(dx) > 2 ? 1 : 0); ln(g, [7, 0], [x, y - 3], BR[5]); g.px(7, 0, BR[3]);
  g.rect(x - 1, y - 2, 3, 5, BR[4]); g.rect(x - 2, y - 1, 5, 3, BR[4]); g.rect(x - 1, y - 2, 3, 1, BR[6]); g.rect(x - 2, y - 1, 3, 2, BR[6]); g.rect(x + 1, y - 1, 1, 2, BR[5]); g.rect(x - 1, y + 1, 2, 1, BR[5]); g.rect(x - 1, y + 2, 3, 1, BR[3]); g.rect(x + 2, y, 1, 2, BR[3]);
  return g;
}
// the coat behind and inside: the far flap, the dark, the ribs
function inside(st, sk, p, E) {
  const { S, H } = sk, P = (q) => st.P(q), fy = st.frame.oy - 1;
  st.part((L) => {
    cloth(L, E.far.map((q) => at(P(q), -2)), E.out.map(P), [{ t: 0, h: 0, k: [[0.5, 2], [1, 3]] }, { t: 0.4, h: 0.36, k: [[0.4, 2], [1, 1]] }, { t: 0.7, h: 0.7, k: [[1, 2]] }], LIN, { tabs: [2, 4, 1], floor: fy });
    poly(L, E.out.map((q) => at(P(q), -1)), COAT[3]); poly(L, E.out.map((q) => at(P(q), 0)), COAT[5]);
  }, { sep: COAT[0] });
  if (H[1] > -22) return null;                                            // folded up: the coat has shut on it
  const pv = at(S, 5, 4);
  st.part((L) => {
    const D0 = new Img(L.w, L.h); D0.poly([...E.near.slice(0, 3).map((q) => at(P(q), -1)), P(mix(E.near[2], E.near[3], 0.62)), P(at(H, 5, 10)), P(mix(E.far[2], E.far[3], 0.62)), ...E.far.slice(0, 3).reverse().map(P)], 0xffffffff); const db = D0.bounds(); if (!db) return;
    const c = P(at(S, 5, 6)).map(R), hx = R(P(at(H, 5, 0))[0]), hy = R(P(H)[1]), span = max(8, hy - c[1]), cx = (y) => R(lerp(c[0], hx, clamp((y - c[1]) / span)));
    for (let y = db.y; y < db.y + db.h; y++) for (let x = db.x; x < db.x + db.w; x++) if (D0.a(x, y)) L.px(x, y, LIN[0]);
    inlay(L, D0, (T) => {
      const nr = clamp(floor((span + 2) / 3), 2, 7), by = c[1] + 15, warm = (x, y) => Math.hypot(x - cx(y), (y - by) * 0.8) < 8;
      T.rect(hx - 1, c[1] + nr * 3 - 2, 3, max(2, hy - c[1] - nr * 3 + 8), BONE[1]); for (let y = c[1] + nr * 3 - 1; y < hy + 5; y += 3) T.rect(hx - 1, y, 3, 1, BONE[2]);     // the spine below them
      T.rect(hx - 4, hy + 4, 3, 3, BONE[2]); T.rect(hx + 2, hy + 4, 3, 3, BONE[1]); T.rect(hx - 4, hy + 4, 3, 1, BONE[3]); T.rect(hx - 1, hy + 5, 3, 1, BONE[2]);                                                               // the pelvis
      for (let i = 0; i < nr; i++) for (const g of [-1, 1]) {                                                                                      // the ribs, warm where the brass is
        const y = c[1] - 1 + i * 3, w = [3, 4, 5, 5, 5, 5, 4][i], q0 = i > 3 ? 2 : 1; for (let q = q0; q <= w; q++) { const x = cx(y) + g * q, yy = y + (q < 2 ? 2 : q < 4 ? 1 : 0); T.px(x, yy, warm(x, yy) ? (g < 0 ? BONE[5] : BONE[4]) : BONE[q > 3 ? 2 : 3]); }
      }
      if (!LIVE) { const a = P(pv).map(R); T.blit(pendulum(R(p.pend)), a[0] - 7, a[1]); }
    });
  });
  return pv;
}
// the near half of the coat, from the shoulder to the hem: three deep folds, the middle one dark for the blade to lie on
function coat(st, sk, p, E) {
  const P = st.P;
  st.part((L) => {
    cloth(L, E.A.map(P), E.B.map(P), [
      { t: 0, h: 0, k: [[0.34, 3], [1, 2]], p: 0.4 }, { t: 0.3, h: 0.26, k: [[0.12, 4], [0.32, 2], [1, 1]], p: 0.4 }, { t: 0.84, h: 0.84, k: [[0.3, 2], [1, 3]], p: 0.5 }], COAT, { rim: 5, gap: (V) => (V * 23 | 0) % 7 === 3, tabs: [3, 4, 1], floor: st.frame.oy - 1 });
    poly(L, E.B.map((q) => at(P(q), -1)), COAT[5]); poly(L, E.B.slice(1).map((q) => at(P(q), 0)), LIN[3]);                                                 // the turned edge, and the lining past it
  }, { sep: COAT[0] });
}
// a strip of the case's cornice, broken off at both ends: his one pauldron
function cornice(st, sk) {
  const o = low(at(sk.S, -14, 2), -9), q0 = st.P(o).map(R);
  st.part((L) => { for (let i = 0; i < 17; i++) {
    const y = q0[1] - (i >> 1), a = [3, 1, 1, 0][i] ?? 0, b = 7 - ([2, 0, 1][i] ?? 0), d = i % 4;
    for (let q = a; q < b; q++) L.px(q0[0] + i, y + q, WAL[q === 0 ? (i % 7 < 3 ? 5 : 4) : q === 1 ? 2 : q === 2 ? 0 : q < 5 ? (d < 2 ? (d ? 2 : 3) : 0) : q === 5 ? 2 : 1]);
  } }, { sep: COAT[0] });
}
// the cone of lead at his hip, on the chain he wears for a sash
const hipOf = (sk, p) => (sk.H[1] > -22 ? at([sk.H[0] - 12, 0], 0, -7) : low(at(sk.H, -11 + p.sw * 0.3, 4), -16));
function cone(st, sk, p) {
  const h = hipOf(sk, p);
  st.part((L) => {
    const a = h[1] > -16 ? -78 : clamp(p.fr * 3 + (p.up ? p.up * 6 : 0), -30, 60), J = joint(st.P(h), a, 6), M = sculpt(L, J.pts(lathe([[0, 0.8], [2, 1.2], [3, 4], [5, 4.6], [9, 3.4], [13, 1.8], [16, 0.5]])), IRON, { bevel: 2, base: 0.36, contrast: 0.56 });
    inlay(L, M, (T) => { ln(T, J.at(5.6, -6), J.at(5.6, 6), IRON[1]); ln(T, J.at(6.6, -6), J.at(6.6, 6), IRON[3]); });
  }, { sep: COAT[0] });
}
// the cowl about the arbor of the dial (it turns with the head; its foot stays on his shoulders), and its mouth
const HOOD = [[-0.6, 9.4], [4.8, 7.6], [8.4, 2.4], [9.2, -4], [11, -8], [6.6, -11], [1.6, -12.8], [-3.6, -12.8], [-7.8, -10.6], [-10.2, -6.6], [-11, -1], [-10.4, 4], [-10.4, 8]];
const MOUTH = [[-2.4, 10], [4, 7], [7, 1.6], [7.4, -4], [7, -7], [3.4, -8.6], [-0.8, -8.6], [-4.8, -7], [-7, -2.6], [-7.4, 3], [-7, 8], [-5, 10.6]];
const turned = ([x, y], th) => { const a = (th * Math.PI) / 180; return [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)]; };
const COIL = [SIL[3], SIL[1]];
function cowl(st, sk, p, gone) {
  const empty = gone || p.spring;
  const h = HEADS[p.lit || 0][p.tilt], th = h.th, c = st.P(low(sk.C, -7)).map(R), T = ([x, y]) => { const q = turned([x + (y < -8 ? p.cw * 0.6 : 0), y], th); return [c[0] + q[0], c[1] + q[1]]; }, S = st.P(sk.S), fy = st.frame.oy - 1, F = (q) => [q[0], min(fy, q[1])], M0 = MOUTH.map(T).map(F);
  st.part((L) => {
    const foot = [at(S, -5, 1), at(S, -1, 6), at(S, 4, 9), at(S, 8, 7)], M = sculpt(L, [...HOOD.map(T), ...foot].map(F), COAT, { bevel: 4, base: 0.36, contrast: 0.44, dome: 0.2 });
    inlay(L, M, (Q) => { for (const [d, l, line] of [[0, 4, [[-2.4, -12], [-6.6, -8], [-9, -1.6], [-8.6, 4.4], [-9, 10]]], [1, 3, [[1.6, -11], [6, -9.6], [9.4, -7.4]]]]) { poly(Q, line.map((q) => T([q[0] - 1, q[1]])), COAT[l]); poly(Q, line.map(T), COAT[d]); } });
    const mo = new Img(L.w, L.h); mo.poly(M0, 0xffffffff);
    inlay(L, mo, (Q) => {
      Q.poly(M0, LIN[0]); if (empty) return;
      for (let y = -15; y <= 15; y++) for (let x = -14; x <= 14; x++) { const v = turned([x + 0.5, y + 0.5], -th), d = Math.hypot(v[0] / h.q / 6.4, v[1] / 6.9); if (d < 1.38) Q.px(c[0] + x, c[1] + y, d < 1.2 ? (x + y < 0 ? HAZE[3] : HAZE[2]) : HAZE[1]); }
    });
    poly(L, M0.slice(4, 10), COAT[5]); poly(L, M0.slice(0, 5), COAT[4]);                                                                         // the lip of the cowl
    if (p.lit > 1 && !empty) poly(L, M0.slice(4, 9), COAT[6]);
  }, { sep: COAT[0] });
  const C = low(sk.C, -7);
  st.part((L) => {
    st.stamp(L, JAWS[p.tilt].img, [0, 0], low(at(C, h.jaw[0], h.jaw[1] + p.jaw), -JAWS[p.tilt].img.h));
    if (empty) return;
    face(st, L, HEADS[p.lit || 0][p.tilt], p.tilt, C, p);
  }, {});
  if (!p.spring) return C;
  const D = low(add(C, p.spring), -7), a = st.P(C), b = st.P(D), o = [a[0] - 5, a[1] + 1];                                                      // the coil it stands out on
  st.part((L) => { for (let i = 0; i < 6; i++) { const q0 = mix(o, b, i / 6), q1 = mix(o, b, (i + 1) / 6), s = i & 1 ? 1 : -1; ln(L, [q0[0], q0[1] - 4 * s], [q1[0], q1[1] + 4 * s], COIL[i & 1]); } face(st, L, HEADS[p.lit || 0][p.turn], p.turn, D, p); }, { sep: K0 });
  return D;
}
// the dial, set down with its pin at C; and the stump on it, which in the game is the game's
function face(st, L, h, tilt, C, p) { st.stamp(L, h.img, h.pivot, C); if (!LIVE) stump(L, st.P(C).map(R), p.hour, tilt !== 'level'); }
// the stump of the hand that was broken off the pin: it points to the hour it has got to (of thirteen), and ends in a splinter
function stump(L, c, i, short) {
  const a = ((i + 0.5) / 13) * Math.PI * 2, u = [sin(a), -cos(a)], n = [-u[1], u[0]], o = [c[0] + 1, c[1]], P = (r, t) => [floor(o[0] + u[0] * r + n[0] * t), floor(o[1] + u[1] * r + n[1] * t)], b = short ? 2.2 : 3;
  for (let r = 0.5; r < b + 2; r += 0.5) { if (r < b) { L.px(...P(r, -0.45), K0); L.px(...P(r, 0.55), K0); } else L.px(...P(r, i < 6 ? 1.2 : -1.1), K0); }     // snapped, and bent where it snapped; never plumb over the pin (a slit pupil)
}
// the dial let go: a coin of enamel, turned by `a`, standing `q` round (1 facing us, less: falling), on the floor
function dial(L, c, a, q, lit) {
  const rx = 6.6, ry = 7 * q, r3 = [[EN[1], EN[1]], [GZ[2], GZ[2]], [GZ[3], GZ[3]]][lit], thick = q < 0.95 ? 2 : 1, inside_ = (x, y, k = 1) => (x * x) / (rx * rx * k) + (y * y) / (ry * ry * k) <= 1;
  for (let y = -8; y <= 9; y++) for (let x = -8; x <= 8; x++) {
    const X = x + 0.5, Y = y + 0.5; if (inside_(X, Y - thick)) L.px(c[0] + x, c[1] + y, SIL[1]);
  }
  for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) {
    const X = x + 0.5, Y = y + 0.5; if (!inside_(X, Y)) continue; const l = -(X + Y / q);
    let v = l > 5 ? SIL[4] : l > -1 ? SIL[3] : SIL[2]; if (inside_(X, Y, 0.7)) v = l > 7 ? EN[3] : l < -6 ? EN[3] : EN[5]; if (inside_(X, Y, 0.06)) v = K0; L.px(c[0] + x, c[1] + y, v);
  }
  for (let i = 0; i < 13; i += q < 0.6 ? 3 : 1) { const t = ((i / 13) * 360 + a) * Math.PI / 180; for (const r of q > 0.6 ? [0.8, 0.62] : [0.72]) L.px(c[0] + floor(sin(t) * rx * r + 0.5), c[1] - R(cos(t) * ry * r), i ? EN[0] : r3[r > 0.7 ? 0 : 1]); if (!i && lit) { L.px(c[0] + floor(sin(t) * rx * 0.72 + 1.5), c[1] - R(cos(t) * ry * 0.72), r3[0]); } }
  const t = (a + 150) * Math.PI / 180; ln(L, [c[0] + sin(t) * 1.5, c[1] - cos(t) * 1.5 * q], [c[0] + sin(t) * 5.6, c[1] - cos(t) * 5.6 * q], EN[1]);
}
// the thirteen strokes let out of the dial: short bars standing round (x, y) at radius r, from angle a0 to a1; the
// thirteenth red. tone: 0 going, 1, 2 at its loudest
function ring(L, st, [x, y, r, a0, a1, tone], o = {}) {
  const full = a1 - a0 >= 360, C = [[HAZE[3], HAZE[2]], [EN[3], EN[2]], [EN[5], EN[3]]][tone], n = tone > 1 ? 6 : tone ? 5 : 3;
  for (let i = 0; i < 13; i++) {
    const a = lerp(a0, a1, full ? i / 13 : i / 12), u = dir(a), red = i === 0; if (o.half && (o.half > 0) !== u[0] >= 0) continue;
    // one half hid by him is left out whole (a crumb of it is only dirt); in the blow, those before him are put out as far as his coat's edge
    let A, B, seen = false; for (let g = 0; g <= (o.live && u[0] > 0.7 ? 7 : 0) && !seen; g++) { const q0 = add([x, y], u, r - n / 2 + g), q1 = add([x, y], u, r + n / 2 + g); if (q1[1] > -1 && q0[1] > -1) break;
      A = st.P(low(q0)).map(R); B = st.P(low(q1)).map(R); seen = !o.man || [0, 0.25, 0.5, 0.75, 1].filter((t) => { const [v, w] = mix(A, B, t).map(R); return o.man.a(v, w); }).length < 2; }
    if (!seen) continue;
    const sx = abs(u[1]) >= abs(u[0]); ln(L, A, B, red ? GZ[tone > 1 ? 4 : 3] : C[0]); ln(L, sx ? at(A, 1, 0) : at(A, 0, 1), sx ? at(B, 1, 0) : at(B, 0, 1), red ? GZ[2] : C[1]);
  }
}

const KEEP = new Set([...EN, ...GZ, ...BLU, ...SIL, ...BR.slice(3), ...BONE.slice(1), ...JAWB, ...HAZE, K0, COAT[5], COAT[6]]);
const keep = (c) => KEEP.has(c);
// where the long hand's point is at key j of a clip, from where the root stands at key i (the root goes on by adv)
function pointAt(name, j) { const p = poseOf({ name, j }), sk = solve(p); return { q: add(sk.aL.w, dir(R(p.wL / 3) * 3), MINUTE.tip), c: at(sk.S, 14, 8), a: p.wL, n: add(sk.aR.w, dir(R(p.wR / 3) * 3), HOUR.tip), nc: at(sk.S, -6, 3), na: p.wR }; }
// the way the point has come since the key before, about the shoulder it is swung from: [x, y] in the world, old to new
function swept(c, q0, a0, q1, a1) {
  const A = angOf(c, q0), d0 = len(sub(q0, c)), d1 = len(sub(q1, c)); let B = angOf(c, q1); if (a1 < a0 && B > A) B -= 360; if (a1 > a0 && B < A) B += 360;
  return Array.from({ length: 13 }, (_, i) => add(c, dir(lerp(A, B, i / 12)), lerp(d0, d1, i / 12)));
}
// ... and the line of light it leaves in the air: a hair where it began, two pixels where it ends, no ink about it, and a
// gap between it and all that is drawn, so that it is never taken for a second blade
function streak(F, pts, c) {
  const w = F.w, body = Uint8Array.from(F.img.d, (v) => (v >>> 24 ? 1 : 0)), clear = (x, y) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (abs(i) + abs(j) < 4 && x + i >= 0 && x + i < w && y + j >= 0 && y + j < F.h && body[(y + j) * w + x + i]) return false; return y < F.oy - 1; };
  const N = 160; for (let i = 0; i <= N; i++) { const t = i / N, m = t * 12, j = min(11, floor(m)), q = mix(pts[j], pts[j + 1], m - j), u = sub(c, q), n = len(u) || 1;
    for (let k = 0; k < (t > 0.45 ? 2 : 1); k++) { const x = R(q[0] + (u[0] / n) * k) + F.ox, y = R(q[1] + (u[1] / n) * k) + F.oy; if (clear(x, y)) F.img.px(x, y, t < 0.3 ? SWEPT[1] : k ? SWEPT[2] : SWEPT[3]); } }
}
export function draw(k, f) {
  const st = stage(k, f), p = poseOf(f), sk = solve(p), E = edges(sk, p), JL = joint(st.P(sk.aL.w), p.wL, 3), P = st.P, w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], anch = {}, gone = f.dj > 6, lines = [];
  const lead = () => st.part((L) => { st.limb(L, mix(sk.aL.e, sk.aL.w, 0.5), sk.aL.w, 1.7, 1.4, BONE, { belly: 0, bevel: 1.3, base: 0.54 }); clockHand(L, JL, MINUTE); fist(L, JL, false); anch.c0 = w(sleeve(st, L, sk.aL, { drop: 11, lag: p.sw * 0.3 })); }, { sep: COAT[0] });
  const round = p.ring && f.name !== 'chime'; if (p.ring && !f.alone) st.part((L) => ring(L, st, p.ring, round ? { man: draw(k, { ...f, alone: true }).F.img, live: f.live } : { half: -1 }));
  if (p.back) lead();
  const JR = joint(P(p.held ? sk.aR.w : p.point ? at(sk.H, -11, 5) : at(sk.aR.w, 1, 1)), p.point ? -15 : p.wR, 3);
  if (p.point) st.part((L) => clockHand(L, JR, HOUR));                      // bent over backward: it hangs clear, behind the thigh
  leg(st, sk.lN, false); leg(st, sk.lF, true);
  const pv = inside(st, sk, p, E);
  if (!p.back) lead();
  coat(st, sk, p, E);
  const h = hipOf(sk, p); if (h[1] < -20) st.part((L) => links(L, [at(sk.S, 0, 9), at(mix(sk.S, h, 0.6), 3, 2), at(mix(sk.S, h, 0.86), 3, 2), h].map(P), IRON), { sep: COAT[0] });
  cone(st, sk, p);
  if (!p.held && !gone && !p.point) st.part((L) => clockHand(L, JR, HOUR), { sep: COAT[0] });
  const near = (B = BONE, Rp = COAT) => st.part((L) => {
    st.limb(L, mix(sk.aR.e, sk.aR.w, 0.5), sk.aR.w, 1.7, 1.3, B, { belly: 0, bevel: 1.3, base: 0.54 }); if (p.held) { clockHand(L, JR, HOUR); fist(L, JR, false); }
    else if (p.point) { if (p.point < 2) L.blit(POINT, ...sub(P(sk.aR.w).map(R), POINTP)); } else L.blit(REST, ...sub(P(low(sk.aR.w, -8)).map(R), RESTP));
    anch.c1 = w(sleeve(st, L, sk.aR, { drop: p.point ? 6 : 9, lag: p.sw * 0.3, round: p.point }, Rp)); if (p.point > 1) L.blit(BEHIND, ...sub(P(sk.aR.w).map(R), [2, 5]));
  }, { sep: COAT[0] });
  if (p.point) near(dim(BONE, 2), dim(COAT, 2)); else near();
  cornice(st, sk);
  const C = cowl(st, sk, p, gone); if (p.point > 1) st.part((L) => L.blit(FINGER, ...P(C).map(R).map((v, i) => v + [-10, -1][i])));
  if (p.ring && !round) st.part((L) => ring(L, st, p.ring, { half: 1 }));
  if (p.dial) st.part((L) => dial(L, P(p.dial).map(R), p.dial[2], p.dial[3], p.lit), { sep: K0 });
  if (p.spark) { const a = JL.at(0, 0), u = JL.at(40, 0), b = JR.at(0, 0), v = JR.at(28, 0), d = (u[0] - a[0]) * (v[1] - b[1]) - (u[1] - a[1]) * (v[0] - b[0]), s = ((b[0] - a[0]) * (v[1] - b[1]) - (b[1] - a[1]) * (v[0] - b[0])) / (d || 1), q = mix(a, u, clamp(s, 0.2, 0.9)).map(R), g = SPARK[p.spark - 1]; st.part((L) => L.blit(g, q[0] - (g.w >> 1), q[1] - (g.h >> 1))); }
  // the blow: the crescent the point leaves, and the slices along what is drawn
  const J = f.j, tip = w(JL.at(MINUTE.tip, 0)); st.aim(tip);
  if (f.live && f.name === 'minute') {
    const a = pointAt('minute', J - 1), b = pointAt('minute', J), go = [0, 6, 5, 6, 5][J - 4] || 0;
    if (J === 6) lines.push([swept(b.c, at(a.q, -go), a.a, b.q, b.a), b.c]);
    st.hit(w(JL.at(J === 6 ? -1 : 12, 0)), low(w(JL.at(MINUTE.tip - 4, 0)), -4), 5); cutTo(st, f, { top: -62, low: -36, far: 104 }); st.aim(tip);
  } else if (f.live && f.name === 'shears') {
    const a = pointAt('shears', J - 1), b = pointAt('shears', J);
    if (J === 6) { const u = swept(b.c, at(a.q, -4), a.a, b.q, b.a), v = swept(b.nc, at(a.n, -4), a.na, b.n, b.na); lines.push([u, b.c], [v, b.nc]); for (const q of [u, v]) st.hit(low(q[6], -4), low(q[11], -4), 4); }
    st.hit(w(JL.at(10, 0)), w(JL.at(MINUTE.tip - 4, 0)), 4); st.hit(w(JR.at(6, 0)), w(JR.at(HOUR.tip - 4, 0)), 4); st.aim(tip);
  } else if (f.live && p.ring) {
    const [x, y, r] = p.ring, arc_ = f.name === 'chime' ? [94, 116, 138] : [64, 90, 116];
    for (const a of arc_) { const q = add([x, y], dir(a), r); st.hit(low(q, -5), low(q, -5), 5); } if (f.name === 'chime') st.hit(w(JL.at(8, 0)), low(w(JL.at(40, 0)), -5), 4);
    st.aim(low(add([x, y], dir(100), r), -5));
  } else if (f.tip) st.aim(p.back ? C : tip);
  // where the game hangs what it moves
  const hem = (u, d) => low(at(mix(E.A[5], E.B[5], u), 0, d), -2);
  Object.assign(anch, { eye: C, r0: hem(0.0, 0), r1: hem(0.22, 1) });
  if (pv && !(p.point > 1) && !p.WR) anch.pv = pv; if (!gone) anch[(p.turn || p.tilt) === 'level' ? 'st' : 'su'] = C; if (p.dial) anch.eye = [p.dial[0], p.dial[1]];
  if (!LIVE && !gone) for (const [q, g, n] of [['c0', KEY, 5]]) st.under((L) => {
    const a = P(anch[q]).map(R), dx = R(p.fr * 0.6), y1 = min(a[1] + n, st.frame.oy - g.h); for (let y = a[1]; y < y1; y++) L.px(a[0] + R(dx * 0.4), y, SIL[(y - a[1]) % 2 ? 0 : 1]); L.blit(g, a[0] - 2 + dx, y1); });
  const top = min(sk.C[1] - 8, sk.S[1] - 4), x0 = min(sk.H[0], sk.S[0]) - 8, x1 = max(sk.H[0], sk.S[0]) + 12;
  const out = st.done({ body: f.dj !== undefined ? [-14, -30, 30, 30] : [clamp(x0, -26, -8), max(-84, top), clamp(x1 - x0, 18, 34), -max(-84, top)], anch, keep });
  for (const [q, c] of lines) streak(out.F, q, c); return out;
}
// what the game moves: the pendulum at seven places of its swing, the stump at thirteen hours, a winding key, and the
// strokes his hour is wound back with
export function props(atlas) {
  for (let i = 0; i < 7; i++) atlas.add('pn' + i, pendulum(i - 3), { ox: 7, oy: 0 });
  for (let i = 0; i < 13; i++) { const g = new Img(11, 11); stump(g, [5, 5], i); atlas.add('hr' + i, g, { ox: 5, oy: 5 }); const s = new Img(11, 11); stump(s, [5, 5], i, true); atlas.add('hs' + i, s, { ox: 5, oy: 5 }); }
  const o = new Img(KEY.w + 2, KEY.h + 2); for (const [x, y] of [[0, 1], [2, 1], [1, 0], [1, 2]]) for (let v = 0; v < KEY.h; v++) for (let u = 0; u < KEY.w; u++) if (KEY.a(u, v)) o.px(u + x, v + y, PAL.INK ?? K0); o.blit(KEY, 1, 1); atlas.add('wkey', o, { ox: 3, oy: 1 });
  const l = new Img(o.h, o.w), K = new Img(KEY.h, KEY.w); for (let v = 0; v < KEY.h; v++) for (let u = 0; u < KEY.w; u++) if (KEY.a(u, v)) K.px(v, u, KEY.d[v * KEY.w + u]); for (const [x, y] of [[0, 1], [2, 1], [1, 0], [1, 2]]) for (let v = 0; v < K.h; v++) for (let u = 0; u < K.w; u++) if (K.a(u, v)) l.px(u + x, v + y, PAL.INK ?? K0); l.blit(K, 1, 1); atlas.add('wkeyl', l, { ox: 2, oy: l.h - 1 });
}

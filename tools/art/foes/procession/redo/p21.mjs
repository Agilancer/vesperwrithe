// The Carrion Falconer (Black Procession 21, the Gallowswood, on Gallows Hill). The falconry has been turned about: the
// bird is the falconer and the man is the hawk. A great pale vulture stands on the back of a man it had off the gibbet;
// he wears the hawk's hood, laced down over his eyes, and the jesses and bells on his bare ankles, and the hangman's
// rope still round his neck is the leash, held in its beak. It looks along his crossbow for him; it flies him at you.
// In every blow the bird moves first (it looks, it hauls on the rope) and he answers a beat later, blind.
// Faces right, soles on y = 0. Painted on the redo stage (_stage.mjs) with the forge; the heads, the hands, the feet
// and the talons are hand-pixelled grids in every tilt they are seen in; the flight feathers are painted one by one,
// each in its own frame, so a wing opens and shuts by its quills; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, blade, smear, arc, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, clamp, lerp, R, sin, cos, abs, max, min, floor, PAL, LIGHT, Img, ON, INK } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';
import { lungeFoot } from '../timing.mjs';

const { FOES_BEASTS: Z, FOES_ELEMENTS: EL, FOES_DEAD: D, BOSSES_2: B2, BOSSES_3: B3 } = PAL;
const DOWN = [B2.ossein[2], B2.ossein[3], B2.ossein[4], B2.ossein[5], B2.ossein[6]];        // the bird's coverts and breast: ivory, long unwashed
const QUILL = [EL.crow[0], EL.crow[1], EL.crow[2], EL.crow[3], EL.crow[4], Z.ape[5]];      // its flight feathers: soot, a dun edge
const RUFFR = [B3.wool[0], B3.wool[1], B3.wool[2], B3.wool[3], B3.wool[4]];              // the grey ruff, the grey band of the wing
const BALD = D.gaze;                                                                       // its bare head
const HORN = EL.horn;                                                                      // beak and claws
const JERK = [Z.stem[1], Z.stem[2], Z.stem[3], Z.stem[4], Z.stem[5]];           // his jerkin: mossed leather
const TAN = EL.falcon;                                                                     // the hood, the straps
const PAD = [TAN[0], TAN[0], TAN[1], TAN[2], TAN[3]];                                      // the yoke it stands on: one dark roll
const HOSE = [D.hood[0], D.hood[1], D.hood[2], D.hood[3], D.hood[4]];                      // his breeches: old wine
const SKIN = EL.homun;                                                                     // hanged a while
const HEMP = D.hemp, BR = B3.brass, ST = B2.plate, IV = B2.ossein, OX = B2.oxblood;
const KEEP = new Set([Z.iris[4], BALD[5], IV[7]]);

const COLD = [Z.wolf[2], Z.wolf[3], Z.wolf[4], Z.wolf[5], Z.wolf[6]];                      // the moon down his back

const LEG = {
  a: BALD[0], b: BALD[1], c: BALD[2], d: BALD[3], e: BALD[4], f: BALD[5],
  q: HORN[0], t: HORN[1], h: HORN[2], H: HORN[3], G: HORN[4], s: Z.wolf[2], S: Z.wolf[4],
  k: Z.sting[0], y: Z.iris[4], Y: Z.iris[2], W: IV[7],
  1: TAN[0], 2: TAN[1], 3: TAN[2], 4: TAN[3], 5: TAN[4], 6: TAN[5],
  o: OX[0], O: OX[1], P: OX[2], Q: OX[3],
  l: SKIN[0], m: SKIN[1], n: SKIN[2], N: SKIN[3], M: SKIN[4], L: SKIN[5],
  A: BR[1], B: BR[2], C: BR[3], E: BR[4], F: BR[5], I: BR[6],
  T: IV[6], v: IV[3], V: IV[4], z: IV[3], x: IV[5], X: IV[6], u: HORN[0],
};
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal = LEG) => ({ ...o, img: grid(rows(o.px), pal) });

// ---------------------------------------------------------------- hand-pixelled parts
// the vulture's head: a low flat skull, a heavy brow, a socket as dark as a hole with one small bright eye in it (Y the
// dim it sheds), the skin in folds at the nape, a beak as deep as the skull, old blood dried on the hook.
// pivot: where the neck comes into it; bite: the corner of the beak; eye: the bright pixel's left
const HEAD = {
  level: mk({ pivot: [2, 6], bite: [13, 8], eye: [8, 5], px: `
    .....bccdd............
    ...bccdeeedd..........
    ..bccdeeeeedddd.ddc...
    .bbcddeeekkkkkkdcdSS..
    bbccddekkkkkkkcssSShh..
    abbcdckkkyWkkdcssthhhH.
    abbccdckkYkkdccstthhhHH
    .abbccdkkkddcbkktttthhH
    ..aabbcccccba.kkkkttthh
    ...aabbbbba..uutt..tPhH
    .....aaa......uu....OPh
    .....................OP
    .....................O.` }),
  // stooped, looking along the stock past his ear
  down: mk({ pivot: [3, 4], bite: [10, 10], eye: [7, 5], px: `
    ....bccdd...........
    ..bccdeeedd.........
    .bccdeeeeeddd.......
    bbccdeekkkkeedd.....
    bbccdkkkkkkkeeddc...
    abbcckkyWkkkkdddSSc.
    .abbcckYkkkddcdsSSh.
    .aabbcckkkddccsthhhH
    ..aabbccccccbssthhhHH
    ...aabbccccbkkktthhHH
    ....aaabbbbakkkktthhH
    .......aaaaa.uuukkthH
    .............uuu..tPh
    ...................OP
    ...................OP
    ...................O.` }),
  // thrown back, hauling on the rope: the beak shut and pointing up, its ridge behind
  up: mk({ pivot: [4, 12], bite: [11, 9], eye: [8, 9], px: `
    ..........hPP......
    .........thhPO.....
    ........tthhhPO....
    .......SthhhkhPO...
    ......SSthhhk.OP...
    .....cSStthk..OO...
    ....ddcsttkk..O....
    ...ddkkkstkku......
    ..dekkkkkkckuu.....
    .bdekkkyWkckku.....
    .bcddkkYkkddcb.....
    abcdddkkkdddcb.....
    abbcdddddddccb.....
    aabbccddddccb......
    .aabbcccccba.......
    ..aaabbbbba........
    ....aaaaa..........` }),
  // the scream: the beak wide, the tongue up in it
  cry: mk({ pivot: [2, 7], bite: [11, 9], eye: [8, 6], px: `
    ................SShh...
    .....bccdd....SSShhHH..
    ...bccdeeeddsSShhhhHH..
    ..bccdeeeeeddssthhhhHH.
    .bbcddeeekkkkkstthhhhHH
    bbccddekkkkkkkkkktthhhH
    abbcdckkkyWkkkkkkkktthh
    abbccdckkYkkkkkkkk..tPh
    .abbccdkkkddkkPQQk...OP
    ..aabbcccccbkkPPkk...O.
    ...aabbbbbbuttkkkk.....
    .....aaaaa.uutthhh.....
    ............uuuttt.....` }),
  // round to look straight out: a socket to each side of the beak, and only one of them with anything in it
  front: mk({ pivot: [3, 7], bite: [8, 12], eye: [9, 6], px: `
    ....bccccb...
    ..bbcdddccbb.
    .bbcdeeeddccb
    .bcddeeeedccb
    .bbccdeeddcbb
    .akkkcdedkkkb
    .akkkkdekyWkb
    .abkkkdSkYkba
    ..abbkdSSkcb.
    ..aabcchhcba.
    ...aabthhHa..
    ....akthhHk..
    .....kthhHk..
    .....kkthHk..
    ......ktPP...
    .......OPO...
    .......kO....` }),
  // down: the lids shut, the beak along the ground
  lie: mk({ pivot: [1, 4], bite: [13, 5], eye: null, px: `
    .....bccd............
    ..bbccdeeedc.........
    .bbccdeeeeeddSSS.....
    abbccddeeeddcsSShhh..
    abbcckkkkkkdcsthhhhHH
    .abbbcccdddcckktthhhH
    ..aaabbbbbbauutttthPP
    ....aaaaa.....uu..OO.` }),
};
// the hawk's hood on a man, pulled down over the eyes and sewn there: a shut slit where the eye would be, the stitches
// across it, the knot on the crown and the braces behind. Below its edge he has a nose, a lip that hangs and two teeth,
// all of it a week dead. pivot: the base of the skull; no: the noose's line, from the knot round to the throat (off the pivot)
const HOOD = {
  // hung forward, as he carries it
  level: mk({ pivot: [3, 9], no: [[-3, -3], [-1, 3], [4, 8]], px: `
    ....55............
    ...3443...........
    ..3445554443......
    .234455555544.....
    .2344555555544....
    23344555545454....
    2334444451515152..
    2233444411111113..
    1223344445353532..
    1122334444444332..
    .1122333333332nN..
    .11122222222lnNNM.
    ..lm11111111lmnNMM
    ..lmmnnnnmmllmnNMM
    ..lmmnnnnnmlllmmm.
    ...lmmnnnnmkkTTk..
    ...llmnnnmkkkkk...
    ....lmnnnNmkkTk...
    ....llmnnNNNNm....
    ......lmnNNMm.....` }),
  // bowed: the crown to the front, his face to the floor
  down: mk({ pivot: [3, 4], no: [[-1, -4], [-1, 1], [1, 7]], px: `
    .....2344432......
    ...23344555443....
    ..2234445555443...
    .122334445554443..
    .1222333444544453.
    .11223333415144452
    ..1122233311534443
    ..l112222351154432
    ..lm11122235115332
    ..lmm1111223512322
    ..lmnm1111222222nN
    ..lmnnmm1111llnNMM
    ...lmnnnmlllmnNNM.
    ...lmnnnkkkmmnnm..
    ....lmnnmkkkTT....
    ....llmnNNkkk.....
    .....llmnNTk......
    ......llmNm.......` }),
  // the rope has hauled it back: the slit to the sky, the throat bare, the mouth fallen open
  up: mk({ pivot: [7, 15], no: [[-4, -1], [1, 1], [5, -2]], px: `
    .......23332.......
    .....23445443......
    ..5.23445545132nN..
    ..533444545114nNNM.
    ..33444451153lmNMM.
    .23344451154.lmnM..
    .22334411545llmm...
    .122334443332kTT...
    .112233343322kkkk..
    ..1122233322kkkkkT.
    ...1122222llkkkkmN.
    ....11111llmnkmnNM.
    .....1llllmnnnNNMM.
    ......lllmnnNNNMm..
    .....llmmnnnnnmm...
    ....llmmnnnmm......` }),
  // lying, the crown away from us
  lie: mk({ pivot: [1, 5], no: [[0, -4], [0, 0], [1, 4]], px: `
    .....2333332....
    ..12233444443...
    .1122334455443..
    .l12223345444433
    .l11222341544433
    .lm1122235144332
    .lmm111221533332
    .lmnmm1123122222
    ..lmnkklmnNm222.
    ...lmnNN.NM.....` }),
};
// another man's hood, empty, hung flat by its laces: he is not the first it has flown
const EMPTY = mk({ pivot: [3, 0], px: `
  ...3...
  ..3.2..
  ..212..
  .12221.
  .12222.
  1222121
  1121121
  112222.
  .11212.
  .1.11.1
  ....1..` });
// the ruff of down its neck comes out of: three rows of locks, each a dark root under a lit tip. pivot: the middle of it
const RUFF = mk({ pivot: [6, 6], px: `
  .....2344....
  ...22334455..
  ..1123344455.
  .1122233.4455
  .11223344.344
  11122.2334.33
  112233.2233..
  .1122.112233.
  .11.22.1122..
  ..1122..11...
  ...11........` }, { 1: B3.wool[0], 2: B3.wool[1], 3: B3.wool[2], 4: B3.wool[3], 5: B3.wool[4], '.': 0 });
// his bare feet, the toes long and the nails not cut since; the jess and its bell are laid over the ankle after.
// pivot: the ankle
const FOOT = {
  flat: mk({ pivot: [4, 0], px: `
    ..mnNM........
    ..mnNNM.......
    .lmnNNMM......
    .lmnnNNMML....
    llmmnnNNMMLML.
    llmmmnnnNNNMMG` }),
  toe: mk({ pivot: [3, 0], px: `
    .mnNM.......
    .lmnNM......
    ..lmnNML....
    ...lmnNML...
    ....lmnNMLM.
    .....llmnNMG` }),
  heel: mk({ pivot: [4, 1], px: `
    ..mnNM....LG
    ..mnNNM.MLM.
    .lmnNNNMML..
    llmnnNNMM...
    llmmnnnn....
    .lllmm......` }),
  // hanging: the arch let go, the toes to the ground
  hang: mk({ pivot: [3, 0], px: `
    .mnNM..
    .mnNNM.
    .lmnNNM
    .lmnNNM
    ..lmnNM
    ..lmnNM
    ...lnNM
    ...lnML
    ....lMG` }),
  // on the floor, the sole to the sky behind him. pivot: the ankle, at its right
  lie: mk({ pivot: [9, 2], px: `
    ..LM.......
    .GMMNNN....
    G.LMNNNNNNN
    ...MnNNnnNN
    ....lmmnnnn
    .....llllm.` }),
};
// a hand on the tiller of the crossbow or a hilt, seen from its back; the one that cradles the stock from below; one
// open before him, feeling the air; one flung up after something; one hanging
const HAND = {
  fist: mk({ pivot: [1, 3], px: `
    .nNMML...
    nNNMMMML.
    mNMMnMMnM
    mNNMnMNnM
    lnNNnNNnN
    .lnnlnnln
    ..l..l..l` }),
  cradle: mk({ pivot: [1, 3], px: `
    .......ML.
    nN.MMnMMM.
    mNNMMnMMnM
    mnNNNnNNnN
    lmnnNNNNn.
    .llmmmmm..` }),
  open: mk({ pivot: [1, 4], px: `
    ......MML..
    ...NMMMM...
    nNNMM...MML
    mNNNMMMMML.
    mnNNNMMM...
    lmnnNNNMMML
    .lmnnnN....
    ...lmnNMM..
    ......nNM..` }),
  up: mk({ pivot: [3, 9], px: `
    ....ML..L.
    .M..ML.ML.
    .ML.NM.ML.
    ..M.NMMM.M
    ..NMNMMMML
    L.nNNNNMM.
    MMnnNNNM..
    .NmnnNNN..
    ..lmnnN...
    ..lmnN....` }),
  limp: mk({ pivot: [2, 0], px: `
    .nNM..
    mnNNM.
    mnNNMM
    lnNnNM
    lmNnNM
    lmNmNM
    .lNmNL
    .ln.nM
    ..l.l.` }),
};
// a talon shut on the leather: three toes over it, dark between them, a black claw sunk at the end of each; and one
// let go, the toes spread
const CLAW = mk({ pivot: [3, 1], px: `
  .xXXx......
  VxxxXXXx...
  VxkVxxxXXX.
  xk.kVxk.VxX
  Xk..xXk..VX
  k...kXk..xk
  .....k...k.` });
const CLAWO = mk({ pivot: [3, 1], px: `
  .vxXX.....
  .vxxXX....
  vxkvxXxX..
  xk..vxkxX.
  Xk..xX.kxX
  k...Xk..kX
  ....k....k` });
// the feathered thigh over it, in hanging locks. pivot: the foot of it
const THIGH = mk({ pivot: [6, 13], px: `
  ..233444...
  .1233344...
  .12233344..
  1122333344.
  1122.23334.
  112233.2334
  .1122.12334
  .11.2212.34
  ..1122.123.
  ..11.2212..
  ...1122.2..
  ...11.12...
  ....11.1...
  .....11....` }, { 1: DOWN[0], 2: DOWN[1], 3: DOWN[2], 4: DOWN[3], '.': 0 });
// a hawk bell: a round of brass, slit across the bottom, and the light in it
const BELL = mk({ pivot: [0, 1], px: `
  .BCC.
  BCEIC
  BBCCB
  AkkkA
  .AAA.` });
// ---------------------------------------------------------------- the clips
export const plan = {
  stride: 3,
  clips(make, k, clips) {
    // long quiet keys; then, on one, its head snaps round to look straight out, and a beat later he is jerked upright; then still
    [15, 13, 15, 13, 5, 9, 8, 14].forEach((d, j) => { clips.idle.frames[j].d = d; });
    // the Long Drop (his own): it takes him up by the yoke, carries him over you, and lets him go on the end of the rope
    make('drop', 20, [4, 4, 4, 9, 7, 9, 4, 4, 4, 6, 3, 3, 3, 4, 10, 10, 8, 6, 5, 4], (j) => ({ tip: j === 3, live: j >= 11 && j <= 12 ? 1 : 0 }));
    // the Mantle (his guard): struck from the front, the wings clap to before him; then the crossbow comes out between the quills
    make('mantle', 14, [2, 2, 3, 12, 14, 3, 3, 3, 3, 7, 9, 8, 6, 4], (j) => ({ tip: j === 3 || j === 4, live: j >= 6 && j <= 7 ? 1 : 0 }));
  },
};
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3], TREAD = ['flat', 'flat', 'flat', 'flat', 'toe', 'toe', 'toe', 'heel'];
const TH = 15.5, SK = 14.5, ANK = 5, UA = 10.5, FA = 10;
const FF = 6, FB = -14;                                  // where his ankles stand

// how a wing is held: the wrist off the shoulder, and the way the feathers point (rig degrees: the outermost hand
// feather, the last of the hand, the last of the arm)
const MANTLE = { w: [-9, -10], a: [-50, -14, -10] }, MANTLEF = { w: [-3, -11], a: [-70, -44, -20] };
const UP = { w: [-6, -17], a: [-178, -122, -84] }, UPF = { w: [2, -18], a: [-198, -148, -98] };
const HIGH = { w: [-10, -14], a: [-152, -98, -60] }, HIGHF = { w: [-3, -17], a: [-170, -122, -80] };       // half up, swept back
const LOW = { w: [-15, 0], a: [-46, -6, -4], el: 4 }, LOWF = { w: [-6, 3], a: [-30, 2, 8], el: 3 };                // the bottom of a beat
const OUT = { w: [-17, -10], a: [-106, -58, -34] }, OUTF = { w: [-14, -12], a: [-124, -84, -50] };         // spread behind
const CLAP = { w: [17, -3], a: [15, -1, -8], sl: [40, 34] }, CLAPF = { w: [22, -5], a: [30, 14, 2], sl: [40, 34] };   // shut before him
const VEE = { w: [10, -16], a: [146, 194, 234] };                                                          // the far one, thrown up in front
const BLEND = (A, B, t) => ({ w: mix(A.w, B.w, t), a: A.a.map((v, i) => lerp(v, B.a[i], t)), k: lerp(A.k ?? 1, B.k ?? 1, t), el: lerp(A.el ?? 0, B.el ?? 0, t) });

const BIRD = { d: [0, 0], tilt: 0, hd: [12, -14], beak: 'level', near: MANTLE, far: MANTLEF, fan: 0, blink: 0, bend: [0, 1], on: true, sag: 0, B: null, rope: 1, flare: 0 };
// swN, swF: his arms hang from the shoulders like an ape's, wherever those are; how far they have swung (px at the hand)
const MAN = {
  hx: -8, hy: -30, lean: 49, br: 0, up: 0, fF: [FF, 0, 'flat'], fB: [FB, 0, 'flat'], head: [0, 0], hood: 'level', bird: BIRD,
  bow: { r: null, g: null, a: 70, by: 'far', loosed: 0, bolt: 1 }, hN: null, hF: null, kN: 'limp', kF: 'cradle', knife: null, cut: 0,
};
const bird = (o) => ({ ...BIRD, ...o }), bow = (o) => ({ ...MAN.bow, ...o });
// alone he does nothing: his head hangs, his arms hang, the end of the rope hangs. He waits for it
const SOLO = { ...MAN, bird: null, hx: -8, hy: -29, lean: 50, hood: 'down', bow: bow({ a: 58 }) };

function idle(f) {
  const { j } = f, q = [0, 1, 0, -1, 0, 0, 0, 0][j], w = [0, 1, 1, 0, 0, -3, 1, 1][j];     // one slow breath, held
  const still = { ...(f.second ? SOLO : MAN), br: max(0, q), swN: w, swF: [0, 0, 1, 1, 0, -2, 1, 0][j] };
  still.hy += j === 2 || j === 7 ? 1 : 0; still.bow = bow({ a: (f.second ? 58 : 70) + [0, 0, 2, 2, 0, -6, 4, 1][j] });
  if (f.second) return j === 5 ? { ...still, hx: -5, hy: -30, lean: 30, hood: 'up' } : j === 6 ? { ...still, lean: 44, head: [0, 1] } : still;   // pulled, and nobody there to pull
  const B = { fan: [0, 1, 2, 1, 0, 0, 1, 0][j] };
  if (j === 4) return { ...still, bird: bird({ ...B, beak: 'front', hd: [10, -16], flare: 1, sag: 2 }) };
  if (j === 5) return { ...still, hx: -7, hy: -30, lean: 36, hood: 'up', bird: bird({ beak: 'front', hd: [9, -18], flare: 1, near: BLEND(MANTLE, HIGH, 0.35), far: BLEND(MANTLEF, HIGHF, 0.35) }) };
  if (j === 6) return { ...still, hy: -29, lean: 54, head: [0, 1], bird: bird({ hd: [12, -13], sag: 2 }) };
  return { ...still, bird: bird({ ...B, hd: [12, -14 + (j === 2 || j === 3 ? 1 : 0)], blink: j === 3 }) };
}
function march(f) {
  const { j } = f, n = (j + 4) % 8, S = f.stride;
  const fF = [FF - 1 + S * STEP[j], LIFT[j], TREAD[j]], fB = [FB + 2 + S * STEP[n], LIFT[n], TREAD[n]], B = f.second ? SOLO : MAN;
  // he goes where the rope goes: it takes up the slack at the top of each beat, his head comes on, and his body after it
  const m = { ...B, hx: B.hx + [0, 1, 1, 0, 0, 1, 1, 0][j], hy: B.hy + [1, 1, 0, -1, 1, 1, 0, -1][j], lean: B.lean + [2, 1, -1, -2, 0, 1, 0, 1][j], fF, fB, head: [[0, 0, 1, 1, 0, 0, 1, 1][j], [1, 0, 0, 0, 1, 0, 0, 0][j]],
    swN: [-4, -2, 1, 4, 5, 3, 0, -3][j], swF: [4, 3, 0, -2, -4, -3, 0, 3][j], bow: bow({ a: B.bow.a + [4, 2, -2, -5, -2, 1, 4, 5][j] }) };
  if (f.second) return { ...m, fF: [fF[0], fF[1] * 0.5, fF[2]], fB: [fB[0], fB[1] * 0.5, fB[2]] };
  const w = [0, 0.16, 0.3, 0.14, 0, 0.16, 0.3, 0.14][j];
  return { ...m, bird: bird({ d: [[-1, 0, 1, 1, -1, 0, 1, 1][j], [0, 1, 0, -1, 0, 1, 0, -1][j]], near: BLEND(MANTLE, HIGH, w), far: BLEND(MANTLEF, HIGHF, w), hd: [12 + [0, 1, 3, 2, 0, 1, 3, 2][j], -14 + [0, 1, 0, -1, 0, 1, 0, -1][j]], sag: [2, 1, 0, 0, 2, 1, 0, 0][j] }) };
}
// where his feet come down in a stride forward (the root goes on under them)
const stride = (f) => { const A = lungeFoot(f, 1), B = lungeFoot(f, -1); return { fF: [FF + A[0], A[1] * 0.7, A[1] > 5 ? 'toe' : A[1] ? 'heel' : 'flat'], fB: [FB + B[0], B[1] * 0.45, B[1] || f.j === 5 || f.j === 6 ? 'toe' : 'flat'] }; };
const both = (o) => ({ by: 'both', ...o }), ROPE = [4, 2];

const CLIPS = {
  // the vulture looks, takes in the rope, and lays its head along the stock; he lifts the bow over his own bowed head
  bolt: [
    { bird: { hd: [11, -24], bend: [3, 2], flare: 1 } },
    { hy: -30, lean: 50, hood: 'level', swN: 2, bow: { a: 78 }, bird: { hd: [6, -30], beak: 'up', bend: ROPE, near: BLEND(MANTLE, HIGH, 0.5), far: BLEND(MANTLEF, HIGHF, 0.5) } },
    { hx: -4, hy: -30, lean: 50, head: [0, 1], bow: both({ g: [18, -38], a: 104 }), bird: { hd: [12, -24], near: HIGH, far: HIGHF, flare: 1 } },
    { hx: -3, hy: -29, lean: 56, hood: 'down', bow: both({ g: [17, -47], a: 93 }), bird: { d: [-1, 0], hd: [8, -27], beak: 'down', near: UP, far: UPF, flare: 1 } },
    { hx: -3, hy: -28, lean: 57, hood: 'down', bow: both({ g: [16, -47], a: 90 }), bird: { d: [-1, 0], hd: [8, -26], beak: 'down', near: UP, far: UPF, fan: 5, flare: 2 } },
    { hx: 0, hy: -29, lean: 56, hood: 'down', bow: both({ g: [25, -46], a: 91 }), fB: [FB, 0, 'toe'], bird: { hd: [13, -23], beak: 'down', near: HIGH, far: HIGHF, flare: 2 } },
    { hx: 4, hy: -29, lean: 54, hood: 'down', bow: both({ g: [36, -44], a: 90, loosed: 1, bolt: 0 }), fB: [FB, 0, 'toe'], bird: { hd: [18, -21], beak: 'cry', near: OUT, far: OUTF }, nose: 1 },
    { hx: 4, hy: -28, lean: 55, hood: 'down', bow: both({ g: [38, -41], a: 88, loosed: 1, bolt: 0 }), fB: [FB, 0, 'toe'], bird: { hd: [17, -21], beak: 'cry', near: BLEND(OUT, LOW, 0.5), far: OUTF }, nose: 1 },
    { hx: 3, hy: -28, lean: 54, hood: 'down', bow: both({ g: [36, -40], a: 88, loosed: 1, bolt: 0 }), fB: [FB, 0, 'toe'], bird: { hd: [15, -20], near: LOW, far: LOWF }, nose: 1 },
    { hx: -6, hy: -31, lean: 34, hood: 'up', bow: both({ g: [17, -44], a: 118, loosed: 1, bolt: 0 }), fF: [FF, 0, 'heel'], bird: { hd: [6, -26], beak: 'up', bend: ROPE, near: HIGH, far: HIGHF } },   // the kick
    { hx: -7, hy: -30, lean: 46, hood: 'level', swN: 5, bow: { a: 84, loosed: 1, bolt: 0 }, swF: 5, bird: { hd: [10, -20], near: BLEND(HIGH, MANTLE, 0.5), far: BLEND(HIGHF, MANTLEF, 0.5) } },
    { hx: -7, hy: -29, lean: 54, hood: 'level', head: [0, 1], swN: -2, bow: { a: 76, loosed: 1, bolt: 0 }, swF: -1, bird: { hd: [13, -14], sag: 2 } },
    { hx: -6, hy: -29, lean: 56, cock: 1, kN: 'fist', bow: { a: 68, loosed: 0.9, bolt: 0 }, swF: -3, bird: { hd: [12, -13], sag: 1 } },
    { cock: 1, kN: 'fist', lean: 53, bow: { a: 64, loosed: 0.1, bolt: 0 }, swF: -1, bird: {} },
  ],
  // it gathers itself on his back, treads him down, and goes
  release: [
    { bird: { hd: [12, -23], bend: [3, 2], flare: 1 } },
    { hy: -28, lean: 58, swN: -2, bird: { hd: [15, -20], tilt: 6, near: BLEND(MANTLE, HIGH, 0.6), far: BLEND(MANTLEF, HIGHF, 0.6) } },
    { hy: -25, lean: 62, head: [0, 1], swN: 2, bow: { a: 76 }, bird: { hd: [18, -19], tilt: 14, near: HIGH, far: HIGHF, sag: 3, flare: 1 } },
    { hx: -7, hy: -22, lean: 64, hood: 'down', swN: 3, bow: { a: 82 }, bird: { hd: [21, -19], tilt: 20, near: UP, far: VEE, rope: 0, flare: 1 } },
    { hx: -7, hy: -21, lean: 66, hood: 'down', swN: 4, bow: { a: 84 }, bird: { hd: [22, -18], tilt: 24, near: { w: [-7, -16], a: [-172, -116, -80] }, far: { w: [11, -15], a: [140, 188, 230] }, rope: 0, flare: 2 } },
    { hx: -7, hy: -22, lean: 62, hood: 'down', swN: 2, bow: { a: 80 }, bird: { d: [5, -9], hd: [24, -16], tilt: 30, beak: 'cry', near: LOW, far: LOWF, rope: 0, on: false } },
    { hx: -5, hy: -29, lean: 24, hood: 'up', swN: 6, swF: 5, bow: { a: 82 }, bird: null, lash: 1 },
    { hx: -4, hy: -30, lean: 20, hood: 'up', swN: 8, swF: 6, bow: { a: 86 }, bird: null, lash: 2 },
    { hx: -4, hy: -30, lean: 22, hood: 'up', swN: 6, swF: 4, bow: { a: 80 }, bird: null, lash: 3 },
    { hx: -4, hy: -30, lean: 28, hood: 'level', swN: 2, swF: 1, bow: { a: 70 }, bird: null },
    { hx: -5, hy: -29, lean: 38, hood: 'level', head: [0, 1], swN: -3, swF: -3, bow: { a: 58 }, bird: null },
    { hx: -5, hy: -28, lean: 50, hood: 'down', swN: -2, swF: -2, bow: { a: 52 }, bird: null },
    { hx: -4, hy: -28, lean: 53, hood: 'down', swN: 2, swF: 1, bow: { a: 60 }, bird: null },
    { ...SOLO },
  ],
  // it looks, and reins him in: head up, throat bare, the knife standing; then it gives him the rope
  knife: [
    { bird: { hd: [11, -24], bend: [3, 2], flare: 1 } },
    { hx: -6, lean: 42, hood: 'level', hN: [-6, -26], kN: 'fist', swF: 2, bow: { a: 62 }, bird: { d: [-1, 0], hd: [6, -30], beak: 'up', bend: ROPE, near: BLEND(MANTLE, HIGH, 0.3) } },
    { hx: -7, lean: 24, hood: 'up', hN: [15, -42], kN: 'fist', knife: 120, bow: { a: 50 }, bird: { d: [-1, 0], tilt: -10, hd: [0, -29], beak: 'up', bend: [4, 1], near: OUT, far: OUTF, flare: 1 } },
    { hx: -9, hy: -30, lean: 13, hood: 'up', fF: [FF, 0, 'heel'], hN: [17, -49], kN: 'fist', knife: 158, bow: { a: 44 }, bird: { d: [-1, 0], tilt: -18, hd: [-3, -28], beak: 'up', bend: [4, 0], near: OUT, far: OUTF, flare: 1 } },
    { hx: -9, hy: -29, lean: 12, hood: 'up', fF: [FF, 0, 'heel'], hN: [17, -50], kN: 'fist', knife: 164, bow: { a: 42 }, bird: { d: [-1, 0], tilt: -20, hd: [-4, -28], beak: 'up', bend: [4, 0], near: OUT, far: OUTF, fan: -6, flare: 2 } },
    { hx: -4, hy: -31, lean: 30, hood: 'level', hN: [25, -47], kN: 'fist', knife: 122, swF: -4, bow: { a: 34 }, bird: { hd: [16, -20], beak: 'cry', near: HIGH, far: HIGHF, sag: 4, flare: 1 }, step: 1 },
    { hx: 1, hy: -29, lean: 48, head: [1, 0], hN: [33, -41], kN: 'fist', knife: 92, swF: -9, bow: { a: 24 }, bird: { tilt: 8, hd: [18, -17], beak: 'cry', near: BLEND(HIGH, LOW, 0.6), far: BLEND(HIGHF, LOWF, 0.6), sag: 5 }, cut: 1, step: 1 },
    { hx: 3, hy: -28, lean: 50, head: [1, 1], hN: [34, -41], kN: 'fist', knife: 77, swF: -12, bow: { a: 20 }, bird: { tilt: 10, hd: [18, -16], beak: 'cry', near: LOW, far: LOWF, sag: 5 }, cut: 2, step: 1 },
    { hx: 3, hy: -27, lean: 54, hood: 'down', hN: [28, -38], kN: 'fist', knife: 58, swF: -10, bow: { a: 26 }, bird: { tilt: 8, hd: [16, -16], near: LOW, far: LOWF, sag: 4 }, cut: 3, step: 1 },
    { hx: 1, hy: -27, lean: 57, hood: 'down', hN: [22, -24], kN: 'fist', knife: 26, swF: -6, bow: { a: 38 }, bird: { hd: [13, -17], near: LOW, far: LOWF, sag: 3 }, step: 1 },
    { hx: -3, hy: -28, lean: 57, head: [0, 1], hN: [16, -25], kN: 'fist', knife: 38, swF: 0, bow: { a: 60 }, bird: { hd: [11, -18], near: BLEND(LOW, MANTLE, 0.6), sag: 1 } },
    { hx: -5, hy: -29, lean: 56, hN: [5, -26], kN: 'fist', knife: -58, swF: 3, bow: { a: 76 }, bird: { hd: [12, -16], sag: 1 } },
    { hy: -29, lean: 56, hN: [-7, -22], kN: 'fist', swF: 1, bow: { a: 72 }, bird: { hd: [12, -15] } },
    { bird: {} },
  ],
  // the wings go up like an umbrella blown out, and its head goes back. He is only rocked by it: he does not know he has been struck
  hurt: [
    { hx: -8, lean: 46, head: [1, -1], swN: 5, swF: 6, bow: { a: 84 }, bird: { tilt: -8, hd: [10, -22], beak: 'cry', near: HIGH, far: HIGHF } },
    { hx: -11, hy: -30, lean: 30, hood: 'level', head: [1, 0], fF: [FF, 0, 'heel'], swN: 10, swF: 10, bow: { a: 96 }, bird: { d: [-2, -2], tilt: -18, hd: [2, -27], beak: 'cry', bend: [4, 0], near: UP, far: UPF } },
    { hx: -11, hy: -28, lean: 34, hood: 'level', head: [0, 1], fF: [FF, 0, 'heel'], swN: 7, swF: 6, bow: { a: 88 }, bird: { d: [-2, -1], tilt: -14, hd: [4, -26], beak: 'cry', bend: [4, 0], near: HIGH, far: HIGHF } },
    { hx: -8, hy: -28, lean: 56, hood: 'down', swN: -3, swF: -4, bow: { a: 58 }, bird: { tilt: -4, hd: [10, -18], near: BLEND(MANTLE, HIGH, 0.5), far: BLEND(MANTLEF, HIGHF, 0.5), sag: 2 } },
    { hy: -29, lean: 57, swN: 1, bird: { hd: [12, -15], flare: 1 } },
  ],
  // it hauls him out of the way by the neck: the wings strike forward, his heels leave the ground, all the rest trails after
  dodge: [
    { hx: -6, lean: 46, swN: 3, swF: 2, bird: { hd: [6, -29], beak: 'up', bend: ROPE, near: HIGH, far: HIGHF } },
    { hx: -9, hy: -29, lean: 26, hood: 'up', fF: [FF, 0, 'heel'], swN: 7, swF: 7, bow: { a: 86 }, bird: { d: [-2, -1], tilt: -12, hd: [-1, -28], beak: 'up', bend: [4, 0], near: UP, far: UPF } },
    { hx: -12, hy: -34, lean: 10, hood: 'up', fF: [5, 7, 'heel'], fB: [-9, 4, 'heel'], swN: 14, swF: 12, bow: { a: 98 }, bird: { d: [-3, -3], tilt: -20, hd: [3, -28], near: BLEND(UP, OUT, 0.7), far: OUTF } },
    { hx: -14, hy: -37, lean: 6, hood: 'up', fF: [7, 12, 'heel'], fB: [-4, 7, 'heel'], swN: 17, swF: 15, bow: { a: 104 }, bird: { d: [-3, -4], tilt: -22, hd: [5, -26], near: BLEND(OUT, LOW, 0.7), far: LOWF } },
    { hx: -14, hy: -36, lean: 8, hood: 'up', fF: [8, 9, 'heel'], fB: [-3, 6, 'heel'], swN: 16, swF: 14, bow: { a: 100 }, bird: { d: [-3, -3], tilt: -20, hd: [6, -25], near: LOW, far: LOWF } },
    { hx: -12, hy: -32, lean: 20, hood: 'up', fF: [10, 2, 'heel'], fB: [-9, 0, 'heel'], swN: 9, swF: 8, bow: { a: 90 }, bird: { d: [-2, -1], tilt: -10, hd: [4, -26], near: HIGH, far: HIGHF } },
    { hx: -9, hy: -26, lean: 54, hood: 'down', fF: [10, 0, 'flat'], swN: -3, swF: -3, bow: { a: 60 }, bird: { hd: [11, -18], near: BLEND(HIGH, MANTLE, 0.5), sag: 2 } },
    { hx: -7, hy: -29, swN: 2, bird: { hd: [12, -15] } },
  ],
};
// the wings clap to before him: nothing of him but his feet. Then the nose of the crossbow comes out between the quills
CLIPS.mantle = [
  { hx: -7, lean: 48, swN: 3, bird: { hd: [10, -22], near: HIGH, far: HIGHF, flare: 1 } },
  { hx: -7, hy: -29, lean: 50, hood: 'down', bird: { tilt: 6, hd: [12, -21], near: { w: [6, -15], a: [70, 40, 0] }, far: { w: [14, -12], a: [80, 50, 20] } }, over: 1 },
  { hx: -8, hy: -27, lean: 52, hood: 'down', bow: both({ g: [8, -34], a: 80 }), bird: { d: [1, 1], tilt: 10, hd: [15, -17], near: { ...CLAP, a: [9, -5, -10] }, far: CLAPF }, over: 1 },
  { hx: -8, hy: -26, lean: 52, hood: 'down', bow: both({ g: [7, -36], a: 90 }), bird: { d: [1, 1], tilt: 12, hd: [16, -17], near: CLAP, far: CLAPF, flare: 1 }, over: 1 },
  { hx: -9, hy: -26, lean: 53, hood: 'down', bow: both({ g: [22, -38], a: 90 }), bird: { d: [1, 1], tilt: 12, hd: [15, -19], near: { ...CLAP, a: [20, 0, -8] }, far: CLAPF, flare: 2 }, over: 1 },
  { hx: -5, hy: -27, lean: 54, hood: 'down', bow: both({ g: [25, -38], a: 90 }), bird: { d: [1, 0], tilt: 12, hd: [16, -20], near: { w: [15, -8], a: [40, 12, 0], sl: [40, 32] }, far: CLAPF, flare: 2 }, over: 1 },
  { hx: 0, hy: -28, lean: 55, hood: 'down', bow: both({ g: [31, -38], a: 90, loosed: 1, bolt: 0 }), fB: [FB, 0, 'toe'], bird: { hd: [17, -20], beak: 'cry', near: { w: [-2, -18], a: [-200, -140, -90] }, far: VEE }, nose: 1 },
  { hx: 0, hy: -28, lean: 53, hood: 'down', bow: both({ g: [30, -39], a: 94, loosed: 1, bolt: 0 }), fB: [FB, 0, 'toe'], bird: { hd: [14, -23], beak: 'cry', near: UP, far: UPF }, nose: 1 },
  { hx: -7, hy: -30, lean: 28, hood: 'up', fF: [FF, 0, 'heel'], bow: both({ g: [18, -40], a: 116, loosed: 1, bolt: 0 }), bird: { tilt: -8, hd: [6, -26], near: OUT, far: OUTF } },
  // spent, both of them: the wings hang open to the ground, its head is down
  { hx: -8, hy: -26, lean: 60, hood: 'down', swN: 4, swF: 3, bow: { a: 76, loosed: 1, bolt: 0 }, bird: { hd: [14, -10], beak: 'down', near: LOW, far: LOWF, sag: 4 } },
  { hx: -8, hy: -25, lean: 62, hood: 'down', head: [0, 1], swN: -1, swF: 0, bow: { a: 80, loosed: 1, bolt: 0 }, bird: { hd: [15, -7], beak: 'down', near: LOW, far: LOWF, fan: 4, sag: 5 } },
  { hx: -8, hy: -26, lean: 61, hood: 'down', swN: 1, swF: -1, bow: { a: 78, loosed: 1, bolt: 0 }, bird: { hd: [15, -8], beak: 'down', near: BLEND(LOW, MANTLE, 0.3), far: LOWF, sag: 4 } },
  { hx: -7, hy: -28, lean: 58, cock: 1, kN: 'fist', swF: -3, bow: { a: 72, loosed: 0.9, bolt: 0 }, bird: { hd: [12, -17], near: BLEND(LOW, MANTLE, 0.8), sag: 1 } },
  { cock: 1, kN: 'fist', lean: 53, swF: -1, bow: { a: 64, loosed: 0.1, bolt: 0 }, bird: { hd: [12, -15] } },
];
// hung from its feet: the arms and legs of a man on a rope
const AIR = { legs: 5 }, HUNG = { plumb: 1, hx: -4, hy: -31, lean: 8, hood: 'down', bow: { a: 24 }, fF: [3, -2, 'hang'], fB: [-6, -3, 'hang'] };
const HEAP = { hx: -14, hy: -8, lean: 80, hood: 'lie', head: [1, 2], fF: [-41, -2, 'lie'], fB: [-36, -2, 'lie'], hN: [16, -2], hF: [25, -4], kF: 'limp', bow: { by: 'floor', g: [19, -2], a: 90, bolt: 0, loosed: 1 } };
CLIPS.drop = [
  { bird: { hd: [12, -25], bend: [3, 2], flare: 1 } },
  { hy: -30, lean: 46, swN: 2, bird: { hd: [12, -24], tilt: -4, near: HIGH, far: HIGHF } },
  { hy: -32, lean: 26, hood: 'level', fF: [7, 1, 'toe'], fB: [-12, 1, 'toe'], swN: -2, bow: { a: 40 }, bird: { d: [0, -3], hd: [12, -23], near: LOW, far: LOWF, flare: 1 } },
  { ...HUNG, up: 7, bird: { ...AIR, d: [2, -4], hd: [13, -22], near: UP, far: UPF, flare: 1 } },
  { ...HUNG, up: 10, hx: -5, fF: [0, -2, 'hang'], fB: [-10, -3, 'hang'], swN: -3, swF: -2, bow: { a: 16 }, bird: { ...AIR, d: [2, -4], hd: [13, -22], near: LOW, far: LOWF, flare: 2 } },
  { ...HUNG, up: 8, hx: -3, fF: [6, -1, 'hang'], fB: [-3, -3, 'hang'], swN: 3, swF: 2, bow: { a: 32 }, bird: { ...AIR, d: [2, -4], hd: [14, -21], beak: 'down', near: UP, far: UPF, flare: 1 } },
  { ...HUNG, up: 20, lean: 14, fF: [-6, -1, 'hang'], fB: [-14, -2, 'hang'], swN: -6, swF: -5, bird: { ...AIR, d: [3, -4], tilt: 10, hd: [18, -18], beak: 'down', near: LOW, far: LOWF } },
  { ...HUNG, up: 32, lean: 20, fF: [-10, 1, 'hang'], fB: [-18, 0, 'hang'], swN: -9, swF: -8, bird: { ...AIR, d: [3, -4], tilt: 14, hd: [19, -17], beak: 'down', near: UP, far: UPF } },
  { ...HUNG, up: 46, lean: 16, fF: [-7, 0, 'hang'], fB: [-15, -1, 'hang'], swN: -6, swF: -6, bird: { ...AIR, d: [3, -4], tilt: 10, hd: [18, -18], beak: 'down', near: LOW, far: LOWF } },
  { ...HUNG, up: 54, lean: 4, hood: 'level', fF: [4, 2, 'hang'], fB: [-6, 3, 'hang'], swN: 5, swF: 4, bird: { d: [2, -6], hd: [14, -19], beak: 'down', near: UP, far: UPF, on: false, sag: 4 } },
  { ...HUNG, up: 38, lean: 2, hood: 'up', fF: [8, 3, 'heel'], fB: [-2, 5, 'heel'], hN: [12, -105], kN: 'up', hF: [18, -92], bow: { a: 60 }, bird: { B: [-3, -112], hd: [14, -16], beak: 'down', near: BLEND(UP, OUT, 0.6), far: OUTF, on: false } },
  { ...HUNG, up: 13, lean: 2, hood: 'up', fF: [7, 1, 'heel'], fB: [0, 3, 'heel'], hN: [11, -80], kN: 'up', hF: [18, -68], bow: { a: 70 }, bird: { B: [-4, -106], hd: [14, -15], beak: 'down', near: OUT, far: OUTF, on: false }, fall: 1 },
  { hx: -11, hy: -15, lean: 62, hood: 'down', fF: [4, 0, 'flat'], fB: [-15, 0, 'flat'], hN: [17, -8], hF: [19, -12], kF: 'limp', bow: { by: 'floor', g: [13, -8], a: 74, bolt: 0, loosed: 1 }, bird: { B: [-12, -88], hd: [16, -14], beak: 'down', near: UP, far: UPF, on: false }, slam: 1 },
  { ...HEAP, hy: -11, lean: 70, head: [2, 0], bird: { B: [-8, -80], hd: [15, -14], beak: 'down', near: HIGH, far: HIGHF, on: false, sag: 3 }, slam: 2 },
  { ...HEAP, bird: { B: [-8, -72], hd: [15, -14], beak: 'down', near: LOW, far: LOWF, on: false, sag: 8 } },
  { ...HEAP, hy: -8, bird: { B: [-17, -66], tilt: -8, hd: [11, -20], near: UP, far: UPF, on: false, sag: 1 } },
  { ...HEAP, hy: -10, lean: 66, hood: 'up', head: [2, 0], bird: { B: [-22, -66], tilt: -14, hd: [2, -28], beak: 'up', bend: [4, 0], near: LOW, far: LOWF, on: false } },
  { hx: -10, hy: -17, lean: 34, hood: 'up', fF: [10, 0, 'heel'], fB: [-20, -1, 'toe'], swN: 4, swF: 6, bow: { a: 80, bolt: 0, loosed: 1 }, bird: { B: [-13, -54], tilt: -10, hd: [3, -28], beak: 'up', bend: ROPE, near: UP, far: UPF, on: false } },
  { hx: -10, hy: -26, lean: 40, hood: 'level', fF: [12, 1, 'heel'], fB: [-9, 1, 'heel'], swN: 4, swF: 4, bow: { a: 78, bolt: 0, loosed: 1 }, bird: { d: [-1, -1], tilt: -8, hd: [6, -26], beak: 'up', bend: ROPE, near: HIGH, far: HIGHF } },
  { hx: -6, hy: -28, lean: 55, cock: 1, kN: 'fist', swF: -2, bow: { a: 68, bolt: 0, loosed: 0.4 }, bird: { hd: [12, -16], near: BLEND(HIGH, MANTLE, 0.7) } },
];
// He goes down, and it would be away: but the rope that led him leads it too. It is brought down after him, and lies
// over him with its wings spread, as it stood over all the others.
const DROPT = { by: 'floor', g: [3, -2], a: 90, bolt: 0, loosed: 1 };
CLIPS.death = [
  { hx: -9, hy: -30, lean: 28, hood: 'level', fF: [FF, 0, 'heel'], swN: 8, swF: 8, bow: { a: 92 }, bird: { d: [-2, -2], tilt: -16, hd: [3, -27], beak: 'cry', bend: [4, 0], near: UP, far: UPF } },
  { hx: -8, hy: -26, lean: 34, hood: 'level', head: [0, 1], swN: 3, swF: 2, bow: { a: 50, bolt: 0, loosed: 1 }, bird: { d: [-2, -7], tilt: -8, hd: [10, -25], beak: 'cry', near: LOW, far: LOWF, on: false } },
  { hx: -10, hy: -18, lean: 34, hood: 'down', fF: [6, 0, 'flat'], fB: [-24, -1, 'toe'], swN: 2, hF: [18, -10], kF: 'limp', bow: DROPT, bird: { B: [-6, -58], tilt: 4, hd: [16, -22], near: UP, far: UPF, on: false } },
  { hx: -10, hy: -17, lean: 20, hood: 'up', fF: [5, 0, 'flat'], fB: [-26, -1, 'toe'], swN: -3, hF: [12, -13], kF: 'limp', bow: DROPT, bird: { B: [4, -66], tilt: 16, hd: [16, -20], beak: 'cry', near: LOW, far: LOWF, on: false } },   // the rope comes taut
  { hx: -11, hy: -14, lean: 44, hood: 'up', fF: [2, 0, 'toe'], fB: [-28, -2, 'toe'], hN: [12, -8], hF: [18, -6], kF: 'limp', bow: DROPT, bird: { B: [6, -56], tilt: 34, hd: [16, -10], beak: 'cry', bend: [2, -2], near: UP, far: UPF, on: false } },
  { ...HEAP, bow: DROPT, hy: -10, lean: 70, head: [2, 1], bird: { B: [2, -36], tilt: 40, hd: [18, -6], beak: 'cry', bend: [2, -3], near: UP, far: UPF, on: false } },
  { ...HEAP, bow: DROPT, bird: { B: [-6, -15], tilt: 26, hd: [23, -1], beak: 'cry', bend: [2, -3], near: HIGH, far: { w: [8, -14], a: [150, 190, 230] }, on: false, sag: 3 }, over: 1 },
  { ...HEAP, bow: DROPT, bird: { B: [-8, -9], tilt: 34, hd: [26, 3], beak: 'lie', bend: [2, -3], near: { w: [-18, -1], a: [-102, -66, -40] }, far: { w: [14, -8], a: [110, 80, 60], k: 0.8 }, on: false, sag: 2 }, over: 1 },
  { ...HEAP, bow: DROPT, bird: { B: [-8, -8], tilt: 36, hd: [27, 4], beak: 'lie', bend: [2, -2], near: { w: [-19, 3], a: [-94, -70, -44] }, far: { w: [15, -4], a: [102, 84, 60], k: 0.8 }, on: false, sag: 2 }, over: 1 },
  { ...HEAP, bow: DROPT, bird: { B: [-8, -7], tilt: 36, hd: [27, 3], beak: 'lie', bend: [2, -2], near: { w: [-19, 5], a: [-90, -72, -48] }, far: { w: [15, -2], a: [98, 86, 62], k: 0.8 }, on: false, sag: 2 }, over: 1 },
];
// Struck down alone: his hand comes up the rope to the end of it, and holds it out for something to take
const KNEEL = { ...SOLO, hx: -9, hy: -17, fF: [6, 0, 'flat'], fB: [-24, -1, 'toe'], hF: [12, -11], kF: 'limp', bow: bow(DROPT), kN: 'fist' };
CLIPS.death2 = [
  { ...SOLO, hx: -9, hy: -29, lean: 26, hood: 'level', fF: [8, 0, 'heel'], swN: 8, swF: 7, bow: bow({ a: 90 }) }, { ...SOLO, hx: -8, hy: -24, lean: 44, swN: -2, swF: -1 },
  { ...KNEEL, lean: 34, hN: [11, -24] }, { ...KNEEL, lean: 26, hood: 'level', hN: [16, -36], hold: 1 }, { ...KNEEL, lean: 16, hood: 'up', hN: [17, -45], hold: 1 }, { ...KNEEL, hy: -16, lean: 18, hood: 'up', hN: [17, -44], hold: 1 },
  { ...KNEEL, hx: -11, hy: -14, lean: 48, fF: [0, 0, 'toe'], fB: [-28, -2, 'toe'], hN: [20, -22], hF: [16, -6], hold: 1 },
  { ...SOLO, ...HEAP, hy: -10, lean: 72, head: [2, 1], bow: bow(DROPT), hN: [23, -9], kN: 'fist', hold: 1 }, { ...SOLO, ...HEAP, bow: bow(DROPT), hN: [23, -4], kN: 'fist', hold: 1 }, { ...SOLO, ...HEAP, bow: bow(DROPT), hN: [23, -3], kN: 'fist', hold: 1 },
];
// alone, he does it all just the same, for a rope that nobody is holding
for (const n of ['bolt', 'knife', 'hurt', 'dodge', 'mantle', 'drop']) CLIPS[n + '2'] = CLIPS[n].map((q) => ({ ...q, bird: null }));
CLIPS.release2 = CLIPS.release.map((q, j) => (j < 6 ? { ...SOLO, hy: SOLO.hy + (j > 2 ? 2 : 1) } : q));

function poseOf(f) {
  const n = f.name + (f.second ? '2' : ''), T = CLIPS[n];
  const q = T ? T[f.j] : f.walk ? march(f) : idle(f), p = { ...MAN, ...q };
  if (q.bird) p.bird = bird(q.bird); if (q.bow) p.bow = bow(q.bow);
  if (q.step) Object.assign(p, stride(f));
  if (p.up) { const u = p.up; p.hy -= u; p.fF = [p.fF[0], p.fF[1] + u, p.fF[2]]; p.fB = [p.fB[0], p.fB[1] + u, p.fB[2]]; }
  return p;
}
function solve(p) {
  const hip = [p.hx, p.hy], ax = dir(180 - p.lean), ac = dir(90 - p.lean), up = (s, t) => add(add(hip, ax, s), ac, t), w = p.bow;
  const nape = up(18.5 + p.br * 0.6, 0), sN = up(16 + p.br * 0.6, 1), sF = up(17, 5), J = dir(w.a), hang = (s, sw) => add(s, dir(clamp((sw * 180) / (Math.PI * 20), -70, 80)), 20.3);
  // the crossbow: in both hands (the near one on the tiller, the far one under the stock), hanging from the far one, or dropped
  let g = null, tN = p.hN ?? (p.plumb ? hang(sN, p.swN ?? 0) : add(sN, [7.4 + (p.swN ?? 0) * 0.8, 11 - abs(p.swN ?? 0) * 0.2])), tF = p.hF ?? (p.plumb ? hang(sF, 9 + (p.swF ?? 0)) : add(sF, [13.5 + (p.swF ?? 0) * 0.8, 13.5]));
  if (w.by === 'both') { g = w.r ? at(sN, w.r[0], w.r[1]) : w.g; tN = g; tF = add(g, J, 14); }
  const eF = ikp(sF, tF, UA, FA, 1); if (w.by === 'far') { g = add(eF.end, J, -7); if (p.cock) tN = add(g, J, lerp(6, 17.4, w.loosed)); }
  const eN = ikp(sN, tN, UA, FA, 1); if (w.by === 'both') g = eN.end; else if (w.by !== 'far') g = w.g;
  const leg = (h, [x, l], bend) => { const an = [x, -ANK - l], q = ikp(h, an, TH, SK, bend); return { h, k: q.mid, a: q.end }; };
  return { hip, up, nape, sN, sF, g, aN: { s: sN, e: eN.mid, w: eN.end }, aF: { s: sF, e: eF.mid, w: eF.end }, lN: { ...leg(at(hip, -1, 1), p.fB, -1), foot: p.fB[2] }, lF: { ...leg(at(hip, 3, 1), p.fF, -1), foot: p.fF[2] } };
}

// ---------------------------------------------------------------- feathers
// one flight feather from its root (frame px) down rig angle a, n px long, w half wide: two flat vanes either side of a
// pale shaft, the one to the light a step up with a dun edge, the other in shadow; the finger of it narrowed
function quill(L, o, a, n, w, Rp, finger = 1) {
  const J = joint(o, a, 2), hw = (s) => { const u = s / n; return w * (u < 0.16 ? 0.5 + u * 3.1 : u < 0.5 ? 1 : u < 0.62 ? lerp(1, finger, (u - 0.5) / 0.12) : u < 0.88 ? finger : finger * max(0.25, 1 - ((u - 0.88) / 0.12) ** 2)); }, m = new Img(L.w, L.h);
  const N = 25, P = []; for (let i = 0; i <= N; i++) { const s = (n * i) / N; P.push(J.at(s, -hw(s))); } for (let i = N; i >= 0; i--) { const s = (n * i) / N; P.push(J.at(s, hw(s))); } m.poly(P, ON);
  const b = m.bounds(); if (!b) return m; const lit = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0.12 ? 1 : -1;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), h = hw(s), u = s / n, q = (t / (h || 1)) * lit;
    let i = h - t * lit < 1.1 ? (u > 0.5 ? 4 : 3) : q > -0.15 ? 2 : 1;
    if (u > 0.9) i = finger < 0.9 ? (q > -0.3 ? 4 : 3) : q > 0.2 ? 3 : 2;
    L.px(x, y, Rp[clamp(i, 0, Rp.length - 1)]);
  }
  return m;
}
// one covert: a blunt scale of a feather in three flat tones, lit along one edge only
function covert(L, o, a, n, w, Rp, up = 0) {
  const J = joint(o, a, 5), m = new Img(L.w, L.h); m.poly(J.pts([[0, -w * 0.5], [n * 0.3, -w], [n * 0.6, -w], [n * 0.88, -w * 0.62], [n, 0], [n * 0.88, w * 0.62], [n * 0.6, w], [n * 0.3, w], [0, w * 0.5]]), ON);
  const b = m.bounds(); if (!b) return m; const lit = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), q = (t / w) * lit; L.px(x, y, Rp[clamp((q < -0.3 ? 1 : q > 0.42 && s > n * 0.3 ? 3 : 2) + up, 0, Rp.length - 1)]); }
  return m;
}
// a wing, however it is held. S the shoulder, W the wrist (world); the hand feathers fan from the wrist, a0 the
// outermost to a1; the arm feathers from there to the shoulder (a2 the last); over their roots a grey band, and over
// that rows of ivory coverts up to the leading edge, which is the only part of it the moon gets
function wing(st, S, W, o) {
  const [a0, a1, a2] = o.a, far = o.far, Rp = far ? dim(QUILL, far) : QUILL, Dn = far ? (far > 1 ? FARD : dim(DOWN, 1)) : DOWN, G = far ? (far > 1 ? FARG : dim(RUFFR, 1)) : RUFFR, k = o.k ?? 1, sl = o.sl ?? [30, 21];
  const PN = o.prim ?? 6, SN = o.sec ?? 3, u0 = sub(W, S), l0 = len(u0) || 1, el = o.el ?? 0, sgn = u0[0] > 0 ? 1 : -1;
  // the arm from the wrist (0) to the shoulder (1): straight, or bent at the elbow, which stands up off the line
  const E = at(mix(W, S, 0.36), (u0[1] / l0) * el * sgn, (-u0[0] / l0) * el * sgn), arm = (t) => (el ? (t < 0.36 ? mix(W, E, t / 0.36) : mix(E, S, (t - 0.36) / 0.64)) : add(W, sub(S, W), t));
  for (let i = 0; i < PN; i++) { const t = i / (PN - 1); st.part((L) => quill(L, st.P(arm(t * 0.1)), lerp(a0, a1, t), [39, 43, 45, 44, 41, 36][i] * k, 3.3, Rp, 0.62), { sep: QUILL[0] }); }
  for (let i = 1; i <= SN; i++) { const t = i / SN; st.part((L) => quill(L, st.P(arm(0.1 + t * 0.8)), lerp(a1, a2, t), lerp(sl[0], sl[1], t) * k, 3.5, Rp, 0.94), { sep: QUILL[0] }); }
  // the rows of coverts: u 0 at the outermost feather, 1 at the shoulder; d px down the feathers from the arm
  const root = (u) => (u < 0.42 ? arm((u / 0.42) * 0.1) : arm(0.1 + ((u - 0.42) / 0.58) * 0.86)), fan = (u) => (u < 0.42 ? lerp(a0, a1, u / 0.42) : lerp(a1, a2, (u - 0.42) / 0.58));
  const row = (d, n, w, gap, Rx, up, sep) => {
    const C = []; for (let i = 0; i <= 60; i++) { const u = i / 60; C.push([add(root(u), dir(fan(u)), d), fan(u)]); }
    let acc = 0, next = 0; C.forEach(([q, a], i) => { if (i) acc += len(sub(q, C[i - 1][0])); if (acc >= next - 0.01) { next += gap; st.part((L) => covert(L, st.P(q), a, n, w, Rx, up), { sep }); } });
  };
  row(10.5, 9.5, 3.4, 6, G, -1, G[0]); row(5, 9, 3.3, 5.8, Dn, -1, Dn[0]); row(0, 8, 3.2, 5.6, Dn, 0, Dn[0]);
  // the arm itself, in small feathers: one smooth roll along the leading edge, round at the wrist
  st.part((L) => { for (const [A, Z, end] of el ? [[S, E, 0], [E, W, 1]] : [[S, W, 1]]) {
    const J = joint(st.P(A), angOf(A, Z), 3), n = len(sub(Z, A)); sculpt(L, J.pts(end ? [[-2, -3], [n * 0.4, -3.8], [n - 1, -3.6], [n + 2.4, -2], [n + 3, 0.6], [n + 1.4, 3], [n * 0.5, 3.6], [-2, 3.2]] : [[-2, -3], [n * 0.5, -3.6], [n + 1, -3], [n + 1.6, 0], [n, 3.4], [-2, 3.2]]), Dn, { bevel: 2.6, base: far ? 0.28 : 0.36, contrast: 0.8 });
    // it is all small feathers: the lap of each a short dark stroke with a lit one under it
    for (let s = 3, i = 0; s < n; s += 4.4, i++) { const t = [-0.6, 1.4, 0.2][i % 3]; for (let v = 0; v < 3; v++) { const [x, y] = J.at(s - v * 0.4, t + v - 1).map(R); L.px(x, y, Dn[0]); L.px(x + 1, y, Dn[far ? 1 : 2]); L.px(x + 2, y, Dn[far ? 1 : 2]); } }
  } }, { sep: Dn[0] });
}

// ---------------------------------------------------------------- the man
// the near leg's front, down the thigh and over the knee: a plane two pixels wide that takes the light, to part his
// breeches from dark bark (none where that side of him is turned to the ground)
function lit(L, st, Lg) {
  const h = st.P(Lg.h), k = st.P(Lg.k), a = st.P(Lg.a), run = (p, q, from, to) => {
    const n = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, d = [(q[0] - p[0]) / n, (q[1] - p[1]) / n], f = [d[1], -d[0]]; if (f[1] > 0.5) return;
    const flat = abs(d[0]) > abs(d[1]);                                      // a thigh held out level is lit along its top
    for (let s = from * n; s <= to(n); s += 0.4) for (let u = 8; u > -2; u -= 0.4) {
      const x = floor(p[0] + d[0] * s + f[0] * u), y = floor(p[1] + d[1] * s + f[1] * u); if (HOSE.indexOf(L.get(x, y)) < 1) continue;
      for (const [i, j] of flat ? [[0, 0], [0, 1]] : [[0, 0], [-1, 0]]) if ([0, 1, 2].includes(HOSE.indexOf(L.get(x + i, y + j)))) L.px(x + i, y + j, HOSE[3]);
      break;
    }
  };
  run(h, k, 0.22, (n) => n); run(k, a, 0, () => 4);
}
function leg(st, Lg, far) {
  const H = far ? dim(HOSE, 1) : HOSE, S = far ? dim(SKIN, 1) : SKIN;
  st.part((L) => {
    st.stamp(L, FOOT[Lg.foot].img, FOOT[Lg.foot].pivot, Lg.a);
    // the shin, bare: a sharp bone in front, the calf behind it
    st.limb(L, mix(Lg.k, Lg.a, 0.1), at(Lg.a, 0, Lg.foot === 'lie' ? 0 : 1), 2.9, 1.9, S, { belly: 0.34, at: 0.3, bevel: 2, base: 0.5, contrast: 0.6 });
    // the breeches, gathered under the knee and gone to rags there
    st.limb(L, Lg.h, Lg.k, 4.9, 3.5, H, { belly: 0.2, bevel: 2.8, base: 0.44, contrast: 0.6 });
    const J = joint(st.P(Lg.k), angOf(Lg.k, Lg.a), 3);
    sculpt(L, J.pts([[-3.4, -2], [-1, -4], [2.4, -4], [7, -3], [4.6, -1.6], [8, -0.2], [5, 1], [6.4, 2.8], [2, 3], [-1.4, 3], [-3.4, 1.6]]), H, { bevel: 2.4, base: 0.5, contrast: 0.66, fn: (x, y, v) => { const [s, t] = J.st(x, y); return abs(s - 2.6 + t * 0.4) < 0.7 && t > -2 ? v - 0.24 : v; } });
    if (!far) lit(L, st, Lg);
  }, { sep: HOSE[0] });
  // the jess: a strap round the ankle, and the bell on it
  st.part((L) => { const [x, y] = st.P(Lg.a).map(R); if (Lg.foot !== 'lie') { L.rect(x - 2, y - 4, 5, 2, TAN[far ? 2 : 3]); L.rect(x - 2, y - 2, 5, 1, TAN[1]); } st.stamp(L, BELL.img, BELL.pivot, at(Lg.a, 2, -4)); }, { sep: TAN[0] });
}
function arm(st, A, far) {
  const S = far ? dim(JERK, 2) : JERK, K = far ? dim(SKIN, 1) : SKIN;
  st.part((L) => {
    st.limb(L, A.e, A.w, 2.7, 1.8, K, { belly: 0.3, bevel: 1.8, base: 0.54, contrast: 0.6 });
    st.limb(L, A.s, A.e, 3.9, 3, S, { belly: 0.18, bevel: 2.4, base: far ? 0.36 : 0.5, contrast: 0.62 });
    const J = joint(st.P(A.e), angOf(A.e, A.w), 3); sculpt(L, J.pts([[-2.6, -3], [2, -3.4], [4, -2], [3, 0], [5, 1.4], [2, 3.2], [-2.6, 3]]), S, { bevel: 1.6, base: 0.52, contrast: 0.6 });
  }, { sep: JERK[0] });
}
const hand = (st, k, q, far) => st.part((L) => { st.stamp(L, HAND[k].img, HAND[k].pivot, q); if (far) for (let i = 0; i < L.d.length; i++) { const n = SKIN.indexOf(L.d[i]); if (n > 0) L.d[i] = SKIN[n - 1]; } }, { sep: SKIN[0] });
function torso(st, sk, p) {
  const J = joint(st.P(sk.hip), 180 - p.lean, 3), b = p.br, h = sk.hip;
  st.part((L) => {
    // the skirt of the jerkin, cut in tabs, hanging plumb from the belt
    if (p.lean < 64) for (const [x0, x1, d] of [[-7, -2.4, 9], [-3, 2, 11], [1.4, 6.4, 9]]) st.form(L, [at(h, x0 + 0.6, -3), at(h, x1, -3), at(h, x1 + 0.6, d - 1), at(h, (x0 + x1) / 2 + 1, d - 2.4), at(h, (x0 + x1) / 2 - 0.6, d), at(h, x0 - 0.4, d - 2)], JERK, { bevel: 2, base: 0.38, contrast: 0.6 });
    // the trunk: a round bent back, the chest sunk
    sculpt(L, J.pts([[-1, -5.6], [4, -7], [10, -9], [16 + b, -8.4], [20 + b, -4], [20.6 + b, 1], [18 + b, 6], [13, 7.4], [8, 6.4], [3, 5.4], [-1, 5.4]]), JERK, { bevel: 3.6, base: 0.42, contrast: 0.6, dome: 0.16, fn: (x, y, v) => { const [s, t] = J.st(x, y), c = s * 0.7 - t * 0.8; return (abs(c - 1.5) < 0.8 && t < 3) || (abs(c - 7) < 0.8 && t < -1) ? v - 0.22 : (abs(c - 3.2) < 0.8 && t < 2) || (abs(c - 8.6) < 0.7 && t < -2) ? v + 0.14 : v; } });
    for (let t = -6; t < 6; t++) { const [x, y] = J.at(1.6, t).map(R); L.px(x, y, TAN[3]); L.px(x, y + 1, TAN[2]); L.px(x, y + 2, TAN[1]); }   // the belt
  }, { sep: JERK[0] });
  return J;
}
// the falconer's gauntlet leather, worn where the bird stands: a dark roll over his back, scored by the claws
function yoke(st, J, b) {
  st.part((L) => {
    const m = sculpt(L, J.pts([[7, -9.4], [16 + b, -10], [21 + b, -6], [22 + b, 1], [20 + b, 6], [15 + b, 5.6], [13, 1], [9, -1]]), PAD, { bevel: 2.4, base: 0.42, contrast: 0.6 });
    for (const [s, t] of [[11, -6], [15, -3]]) for (let i = 0; i < 4; i++) { const [x, y] = J.at(s + i * 0.4, t + i).map(R); if (m.a(x, y) && m.a(x + 1, y)) { L.px(x, y, PAD[0]); L.px(x + 1, y, PAD[4]); } }
  }, { sep: TAN[0] });
}
function cap(st, sk) {
  const J = joint(st.P(sk.sN), angOf(sk.aN.s, sk.aN.e), 5);
  st.part((L) => { sculpt(L, J.pts([[-6, -5], [-6.4, 2], [-3, 5.4], [2, 5.4], [5.6, 3], [6, -1.6], [4, -5], [-1, -6]]), PAD, { bevel: 2.4, base: 0.36, contrast: 0.56, dome: 0.2 }); for (let t = -4; t < 4; t++) { const [x, y] = J.at(4 - abs(t) * 0.16, t).map(R); if (L.a(x, y) && floor((t + 8) / 2) % 2) L.px(x, y, PAD[4]); } }, { sep: TAN[0] });
}
// ---------------------------------------------------------------- the rope
// hemp along a line of world points, w px thick: the lay of it in threes, lit and shadowed
function hemp(st, L, pts, w = 2, dk = 0) {
  let u = 0; const P = pts.map(st.P);
  for (let i = 0; i + 1 < P.length; i++) { const A = P[i], B = P[i + 1], X = abs(B[0] - A[0]), Y = abs(B[1] - A[1]), n = max(1, Math.ceil(max(X, Y))), steep = Y > X; for (let q = i ? 1 : 0; q <= n; q++, u++) { const x = R(lerp(A[0], B[0], q / n)), y = R(lerp(A[1], B[1], q / n)), s = steep ? 1 : -1; for (let k = 0; k < w; k++) { const v = (((u + k * s) % 4) + 4) % 4 < 1.5; L.px(x + (steep ? k : 0), y + (steep ? 0 : k), HEMP[clamp((v ? 3 : (steep ? k : !k) ? 5 : 4) - dk, 0, 5)]); } } }
}
const slack = (a, b, s) => Array.from({ length: 9 }, (_, i) => { const t = i / 8, m = at(mix(a, b, 0.5), 0, s * 2); return mix(mix(a, m, t), mix(m, b, t), t); });
// one turn of it, sunk in the neck, a dark line either side, and the knot behind
function noose(st, H, nk) {
  const q = H.no.map(([x, y]) => at(nk, x, y));
  st.part((L) => { hemp(st, L, q, 2); }, { sep: HEMP[0], sepAll: true });
  st.part((L) => { const [x, y] = st.P(q[0]).map(R); L.rect(x - 2, y - 2, 5, 4, HEMP[3]); L.rect(x - 1, y - 2, 4, 2, HEMP[5]); L.rect(x - 2, y + 1, 3, 1, HEMP[2]); }, { sep: HEMP[0] });
}

// ---------------------------------------------------------------- what he is given to hold
// the crossbow: a stock of thorn wood, a prod of two wing bones lashed in the middle, a gut string
function crossbow(st, g, a, o) {
  const J = joint(st.P(g), a, 3), z = lerp(6, 17.4, o.loosed), bend = 0.6 * o.loosed;
  st.part((L) => {
    for (const s of [-1, 1]) L.line(...J.at(18 + bend, s * 12).map(R), ...J.at(z, 0).map(R), IV[5]);
    sculpt(L, J.pts([[-10, -2.6], [-10, 2], [-4, 1.4], [6, 1.6], [20, 1.4], [21, -1], [6, -1.6], [-3, -1.6]]), Z.root, { bevel: 1.4, base: 0.5, contrast: 0.6 });
    for (const s of [-1, 1]) sculpt(L, J.pts([[19, 0], [21.6, s * 1], [22 + bend, s * 6], [20.4 + bend, s * 10], [17.6 + bend * 2, s * 13.6], [16.6 + bend * 2, s * 12.6], [18.6 + bend, s * 9], [19.4, s * 5]]), IV.slice(1), { bevel: 1.2, base: 0.54, contrast: 0.5 });
    for (let i = -2; i <= 2; i++) { const [x, y] = J.at(20, i).map(R); L.rect(x, y, 2, 1, HEMP[3]); }
    // the bolt in the groove: a splinter of shin-bone, two barbs of a black feather, an iron point
    if (o.bolt) for (let s = 5; s <= 26; s++) { const [x, y] = J.at(s, 2.4).map(R); L.px(x, y, s > 22 ? ST[6] : IV[6]); if (s > 21 && s < 25) L.px(x, y + 1, ST[4]); if (s < 11) L.px(x, y - 1, QUILL[3]); }
  }, { sep: Z.root[0] });
  return J;
}
// the jess knife: a short broad flaying blade, nicked, old blood by the hilt
function knifeIn(st, q, a) {
  const J = joint(st.P(q), a, 3);
  st.part((L) => {
    blade(L, J, 3, 23, 2.7, ST.slice(1), { tip: 8, taper: 0.9, notch: [[14, 1]] });
    for (let s = 4; s < 9; s++) for (const t of [0.6, 1.6]) { const [x, y] = J.at(s, t).map(R); if (L.a(x, y)) L.px(x, y, OX[s < 7 ? 2 : 3]); }
    for (let t = -3; t <= 3; t++) { const [x, y] = J.at(2.4, t).map(R); L.px(x, y, BR[4]); const [u, v] = J.at(1.4, t).map(R); L.px(u, v, BR[2]); }
  }, { sep: ST[0] });
  return J;
}

// ---------------------------------------------------------------- the bird
const STAIN = [OX[0], OX[1], TAN[1], TAN[2], TAN[3]];
const turn = ([x, y], a) => { const r = (a * Math.PI) / 180, X = x, Y = y + 6; return [X * cos(r) - Y * sin(r), X * sin(r) + Y * cos(r) - 6]; };   // about its hips
const FARD = [QUILL[1], QUILL[2], DOWN[0], DOWN[0], DOWN[1]], FARG = [QUILL[1], QUILL[2], RUFFR[0], RUFFR[0], RUFFR[1]];   // the far wing against the light
const SHANK = [IV[1], IV[2], IV[3], IV[4], IV[5]];
function vulture(st, sk, b, part) {
  // B0: between its feet. On its legs (legs px of bare shank) the body rides over them; in the air it is all to be seen
  const B0 = (b.B ?? at(sk.nape, -9 + b.d[0], -3 + b.d[1])).map(R), legs = b.legs ?? (b.on ? 0 : 5), air = legs > 0, B = at(B0, 0, -legs), q = (x, y) => add(B, turn([x, y], b.tilt)), H = HEAD[b.beak];
  const S = q(air ? -6 : 0, -17), n0 = q(4, -14), hd = at(B, b.hd[0], b.hd[1]).map(R), off = ([x, y]) => at(hd, x - H.pivot[0], y - H.pivot[1]);
  const o = { B: B0, foot: at(B0, 1, 1), bite: off(H.bite), eye: H.eye && off(H.eye) }, fan = (w, d) => w.a.map((v, i) => v + (i < 2 ? d : 0));
  if (part === 'far') { const w = b.far, s = air ? q(3, -18) : at(S, 1, -1); wing(st, s, at(s, w.w[0], w.w[1]), { ...w, a: fan(w, b.fan), far: air ? 2 : 1, k: 0.92 * (w.k ?? 1), prim: 4, sec: 1 }); return o; }
  const shut = b.on ? CLAW : CLAWO, [cx, cy] = b.claw ?? [0, 0];
  const shank = (L, x, y, Rp) => { const a = q(x, -7), z = at(B0, x + 1 + cx, 1 + cy), k = at(mix(a, z, 0.45), -2, 0); st.limb(L, a, k, 1.7, 1.4, Rp, { bevel: 1, base: 0.5, contrast: 0.5 }); st.limb(L, k, z, 1.4, 1.3, Rp, { bevel: 1, base: 0.5, contrast: 0.5 }); };
  if (part === 'leg') {
    if (air) st.part((L) => shank(L, 6, 0, dim(SHANK, 1)), { sep: TAN[0] });
    st.part((L) => st.stamp(L, shut.img, shut.pivot, at(B0, 7 + cx, (b.on ? 1 : 2) + cy)), { sep: TAN[0] });
    st.part((L) => st.limb(L, q(3, -8), air ? q(6, -3) : at(B, 6, 0), 3.4, 1.7, dim(DOWN, 1), { bevel: 2, base: 0.42, contrast: 0.6 }), { sep: DOWN[0] });
    return o;
  }
  // the tail, short and square, and the feathers of its back over the root of it
  for (const [i, a] of air ? [[0, -84], [1, -74], [2, -65], [3, -56]] : [[0, -78], [1, -62], [2, -48], [3, -34]]) st.part((L) => quill(L, st.P(q((air ? -11 : -8) + i * 1.6, -10 + i * 1.6)), a - b.tilt * 0.9, (air ? 21 : 19) - (air ? 0 : i), 3.2, QUILL, 0.95), { sep: QUILL[0] });
  // its breast, over the keel, soiled down the front of it; off his back the belly runs on behind it to the tail
  st.part((L) => {
    const c = st.P(q(9, -8)); st.form(L, air ? [q(-14, -10), q(-10, -16), q(-2, -20), q(6, -19), q(10, -13), q(10, -7), q(6, -2.4), q(-1, -1.6), q(-9, -5)] : [q(-12, -10), q(-8, -17), q(0, -20), q(6, -18), q(9, -13), q(8.4, -8), q(4, -4), q(-5, -4)], air ? DOWN.slice(0, 5) : DOWN, { bevel: 4.6, base: air ? 0.52 : 0.44, contrast: 0.66, dome: 0.2, fn: (x, y, v) => (Math.hypot((x - c[0]) * 0.8, (y - c[1]) * 0.6) < 5.6 + ((x * 3 + y) % 7 < 3 ? 1 : 0) ? { c: STAIN[clamp(floor(v * 5), 1, 4)] } : v) });
  }, { sep: DOWN[0] });
  for (const [x, y] of [[-10, -9], [-7, -6], [-11, -13], [-7, -11], [-3, -8], [-8, -16], [-4, -13]]) st.part((L) => covert(L, st.P(q(x + 3, y - 2)), -52 - b.tilt, 8.5, 3.3, DOWN, -1), { sep: DOWN[0] });
  // (off his back: the lock of the breast over the root of the thigh, and the near leg under the wing)
  if (air) { for (const [x, y] of [[3, -13], [6, -11], [2, -9]]) st.part((L) => covert(L, st.P(q(x, y)), -14 - b.tilt, 7, 3, DOWN, 0), { sep: DOWN[1] }); st.part((L) => shank(L, 0, 0, SHANK), { sep: TAN[0] }); st.part((L) => { st.limb(L, q(-3, -11), q(0, -2), 5.2, 2.4, DOWN, { belly: 0.2, bevel: 2.6, base: 0.5, contrast: 0.7 }); }, { sep: DOWN[0] }); for (const [x, y, n] of [[-5, -9, 6], [-1, -8, 7], [-3, -5, 6]]) st.part((L) => covert(L, st.P(q(x, y)), -6 - b.tilt, n, 2.6, DOWN, 0), { sep: DOWN[0] }); }
  { const w = b.near; wing(st, S, at(S, w.w[0], w.w[1]), { ...w, a: fan(w, b.fan) }); }
  if (!air) st.part((L) => st.stamp(L, THIGH.img, THIGH.pivot, at(B, 1, 1)), { sep: DOWN[0] });
  if (!b.on) st.part((L) => st.stamp(L, CLAWO.img, CLAWO.pivot, at(B0, 1 + cx, 2 + cy)), { sep: TAN[0] });
  // the neck: bare, ringed with folds, out of the ruff
  st.part((L) => ribbon(L, [n0, at(mix(n0, hd, 0.5), b.bend[0], b.bend[1]), hd].map(st.P), [8, 6.4, 6], (s, u, x, y, nx, ny) => { const v = (nx * LIGHT[0] + ny * LIGHT[1]) * s, fr = ((u + s * s * 1.6) % 5 + 5) % 5; return BALD[(v > 0.55 ? 2 : 1) - (fr < 1.6 && v < 0.7 ? 1 : 0)]; }, { flat: true }), { sep: BALD[0] });
  st.part((L) => st.stamp(L, RUFF.img, RUFF.pivot, n0), { sep: RUFFR[0] });
  st.part((L) => {
    st.stamp(L, H.img, H.pivot, hd); if (!o.eye) return; const [x, y] = st.P(o.eye).map(R);
    if (b.blink) { L.rect(x - 1, y, 4, 1, BALD[1]); L.rect(x - 1, y - 1, 4, 1, BALD[2]); return; }
    // in a wind-up the eye flares: what it sheds on the dark about it, then the core, near white
    if (b.flare) { L.rect(x - 1, y - 1, 4, 3, Z.iris[2]); L.rect(x, y - (b.flare > 1 ? 1 : 0), 2, b.flare > 1 ? 3 : 2, Z.iris[4]); L.rect(x + (b.flare > 1 ? 0 : 1), y, b.flare > 1 ? 2 : 1, 1, IV[7]); L.rect(x + 2, y, b.flare > 1 ? 2 : 1, 1, Z.iris[4]); }
  }, { sep: BALD[0] });
  return o;
}

// ---------------------------------------------------------------- the drawing
const keep = (c) => KEEP.has(c), LUM = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
const far3 = (a, b) => abs((a & 255) - (b & 255)) + abs(((a >> 8) & 255) - ((b >> 8) & 255)) + abs(((a >> 16) & 255) - ((b >> 16) & 255));
// no pixel stands alone: one that shares its colour with none of its eight neighbours takes the nearest of theirs
function tidy(img, inside) {
  const D = img.d.slice(), w = img.w;
  for (let y = 1; y < img.h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const c = D[y * w + x]; if (!c || keep(c)) continue; let best = 0, bd = 1e9, same = 0, edge = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = D[(y + j) * w + x + i]; if (!q) edge = 1; if (q === c) same = 1; if (q && (!i || !j) && far3(q, c) < bd) { bd = far3(q, c); best = q; } }
    if (!same && best && !(inside && edge)) img.d[y * w + x] = best;
  }
}
// the moon behind him: a cold line down whatever of him faces away from the light, where it runs three px or more
const FLIGHT = new Set([...QUILL, ...HEMP, ...IV, ...ST, ...BR, ...BALD]);
function cold(img, y1) {
  const w = img.w, E = new Uint8Array(w * img.h);
  for (let y = 1; y < y1; y++) for (let x = 2; x < w - 1; x++) { const c = img.d[y * w + x]; if (c && !img.d[y * w + x - 1] && !img.d[y * w + x - 2] && !FLIGHT.has(c)) E[y * w + x] = 1; }
  for (let y = 1; y < y1; y++) for (let x = 2; x < w - 1; x++) { if (!E[y * w + x]) continue; let up = 0, dn = 0; for (let i = -1; i <= 1; i++) { up |= E[(y - 1) * w + x + i]; dn |= E[(y + 1) * w + x + i]; } if (up || dn) { const L = LUM(img.d[y * w + x]); img.d[y * w + x] = L > 120 ? ST[6] : L > 60 ? ST[5] : ST[4]; } }
}
export function draw(k, f) {
  const st = stage(k, f), p = poseOf(f), sk = solve(p), b = p.bird, w = p.bow, H = HOOD[p.hood];
  const nk = at(sk.nape, 6 + p.head[0], 5 + p.head[1]).map(R), knot = at(nk, H.no[0][0], H.no[0][1] - 1), v0 = b && vulture(st, sk, b, 'far');
  const alongBow = (J, s, t = 0) => { const q = J.at(s, t); return [q[0] - st.frame.ox, q[1] - st.frame.oy]; };
  let C = null; const loose = w.by !== 'both' && sk.g;
  leg(st, sk.lF, true);
  if (loose) C = crossbow(st, sk.g, w.a, w);
  if (w.by !== 'both') { arm(st, sk.aF, true); hand(st, p.kF, sk.aF.w, true); }
  leg(st, sk.lN, false);
  const J = torso(st, sk, p);
  if (p.lean < 72) st.part((L) => st.stamp(L, EMPTY.img, EMPTY.pivot, at(sk.hip, -4, 1)), { sep: TAN[0] });
  yoke(st, J, p.br);
  if (b) vulture(st, sk, b, 'leg');
  // the leash, from the knot at the back of his neck to the corner of its beak
  const held = b && b.rope ? v0.bite : null;
  if (held && !p.over) st.part((L) => hemp(st, L, slack(knot, held, b ? b.sag : 3), 2), { sep: HEMP[0] });
  st.part((L) => { st.limb(L, at(sk.nape, -1, 2), at(nk, 2, 1), 3.4, 3, SKIN, { bevel: 2, base: 0.3 }); }, { sep: JERK[0] });
  st.part((L) => st.stamp(L, H.img, H.pivot, nk), { sep: TAN[0] });
  if (b && !p.over) vulture(st, sk, b, 'near');
  if (w.by === 'both') { arm(st, sk.aF, true); C = crossbow(st, sk.g, w.a, w); hand(st, 'cradle', sk.aF.w); }
  noose(st, H, nk);
  const KJ = p.knife != null ? knifeIn(st, sk.aN.w, p.knife) : null;
  // three thin streaks of steel down the way the blade has come, broken, the longest at the point
  if (p.cut === 1 || p.cut === 2) {
    const a = p.knife, u = dir(a), r = 41, c = st.P(at(sk.aN.w, (23 - r) * u[0], (23 - r) * u[1])), m = p.cut === 1 ? 1 : 0.8;
    st.under((L) => { for (const [q, bits] of [[r - 1, [[5, 14, 5], [17, 24, 4], [28, 34, 3]]], [r - 5, [[4, 11, 4], [15, 23, 3]]], [r - 9, [[4, 12, 4], [16, 20, 3]]]]) for (const [a0, a1, t] of bits) { let o = null; for (let s = a0 * m; s <= a1 * m; s += 0.4) { const d = dir(a + s), x = R(c[0] + d[0] * q - 0.5), y = R(c[1] + d[1] * q - 0.5); if (o && o[0] === x && o[1] === y) continue; o = [x, y]; L.px(x, y, ST[t]); } } });
  }
  arm(st, sk.aN, false); cap(st, sk); hand(st, w.by === 'both' ? 'fist' : p.kN, sk.aN.w);
  if (b && b.on && !p.over) st.part((L) => st.stamp(L, CLAW.img, CLAW.pivot, v0.foot), { sep: TAN[0] });
  if (b && p.over) { if (held) st.part((L) => hemp(st, L, slack(knot, held, b.sag), 2), { sep: HEMP[0] }); vulture(st, sk, b, 'near'); if (b.on) st.part((L) => st.stamp(L, CLAW.img, CLAW.pivot, v0.foot), { sep: TAN[0] }); }
  if (p.hold) st.part((L) => { const w = sk.aN.w, fl = (y) => min(y, -2); hemp(st, L, slack(knot, at(w, 0, 0), 5), 2); hemp(st, L, [at(w, 4, -1), [w[0] + 7, fl(w[1] + 5)], [w[0] + 6, fl(w[1] + 12)], [w[0] + 8, fl(w[1] + 17)]], 2); }, { sep: HEMP[0] });
  // it has let go of the rope: the end of it goes after it like a whip
  let tip = null; if (p.lash) { tip = [[29, -57], [31, -56], [30, -57]][p.lash - 1]; const m = [[4, -76], [8, -74], [10, -64]][p.lash - 1]; st.part((L) => hemp(st, L, Array.from({ length: 11 }, (_, i) => { const t = i / 10; return mix(mix(knot, m, t), mix(m, tip, t), t); }), 2), { sep: HEMP[0] }); st.part((L) => { const [x, y] = st.P(tip).map(R); L.rect(x, y - 2, 4, 2, HEMP[5]); L.rect(x + 1, y + 1, 4, 1, HEMP[4]); L.rect(x, y + 2, 2, 2, HEMP[3]); }); }
  // where it bites (only the live keys keep it), and where the warning glints before that
  if (p.lash) st.hit(at(tip, -2), at(tip, 0), 5);
  else if (p.nose) { const n = alongBow(C, 19); st.hit(n, n, 4); }
  else if (p.cut) st.hit(alongBow(KJ, 2), alongBow(KJ, 20), 4);
  else if (p.fall) st.hit(at(sk.hip, 3, 24), at(sk.nape, 2, 0), 9);
  else if (p.slam) st.hit([-9, -9], [9, -9], 9);
  else st.aim(KJ ? alongBow(KJ, 20) : b && f.name === 'release' ? [25, -58] : b && f.name === 'drop' ? v0.eye ?? [0, -80] : C ? alongBow(C, 23) : [20, -30]);
  tidy(st.frame.img); cold(st.frame.img, st.frame.oy - 8); tidy(st.frame.img);
  const alone = !b, y = -(p.up || 0), hx = R(p.hx + 5);
  // the box he is struck in: the old one's, upright; down on his knees or his face, no taller than what is drawn
  const tall = alone ? 55 : 65, low = p.hy + (p.up || 0) > -20;
  const d = st.done({ keep, body: f.name === 'death' ? undefined : p.hood === 'lie' ? [-20, -26, 46, 26] : [clamp(-11 + hx, -16, -4), y - (low ? min(tall, R(-sk.nape[1]) + 14) : tall), low ? 32 : 26, low ? min(tall, R(-sk.nape[1]) + 14) : tall], anch: { rope: knot, jA: at(sk.lN.a, -2, -3), jB: at(sk.lF.a, -2, -3) } });
  tidy(d.F.img, true); return d;
}

// ---------------------------------------------------------------- what leaves them: the bird, on the wing; the bolt
export function props(atlas, k) {
  const frame = (name, paint, oy) => { const st = stage(k, { live: 0 }); paint(st); tidy(st.frame.img); const d = st.done({ keep }); tidy(d.F.img, true); atlas.add(name, d.F.img, { ox: d.F.ox, oy: d.F.oy + oy }); };
  // it bites with its beak and its feet: they are where the shot is, the body behind them
  const all = (st, v) => { vulture(st, null, v, 'far'); vulture(st, null, v, 'leg'); vulture(st, null, v, 'near'); };
  const fly = (o) => (st) => all(st, bird({ B: [-27, -34], legs: 4, claw: [16, 1], on: false, tilt: 34, hd: [21, -12], bend: [1, -2], flare: 1, ...o }));
  const beat = [[UP, UPF, 'level'], [OUT, OUTF, 'cry'], [LOW, LOWF, 'cry'], [BLEND(LOW, HIGH, 0.5), BLEND(LOWF, HIGHF, 0.5), 'level']];
  beat.forEach(([near, far, beak], i) => frame('bird' + i, fly({ near, far, beak }), -40));
  // struck out of the air: the wings anyhow, the head under
  frame('fall0', fly({ B: [-16, -30], claw: [0, 0], near: { w: [-4, -15], a: [-196, -110, -60] }, far: { w: [9, -12], a: [150, 190, 230] }, tilt: 70, hd: [16, 4], beak: 'cry', flare: 0 }), -40);
  frame('fall1', fly({ B: [-16, -30], claw: [0, 0], near: OUT, far: { w: [6, -15], a: [170, 215, 250] }, tilt: 10, hd: [14, -18], beak: 'up', flare: 0 }), -40);
  // it turns, over on one wing, and for that long it is looking straight out; then the other way, and it stoops
  const round = (dip, lift, spread) => (st) => {
    const C = [-6, -40], r = (x, y) => { const a = (dip * Math.PI) / 180; return [C[0] + x * cos(a) - y * sin(a), C[1] + x * sin(a) + y * cos(a)]; };
    for (const s of [-1, 1]) { const S = r(s * 6, -6), W = r(s * 20, -6 - lift); wing(st, S, W, { a: [s * (118 + spread) - dip, s * (78 + spread * 0.6) - dip, s * 30 - dip], far: s > 0 ? 0 : 1, prim: 6, sec: 2, k: 0.9 }); }
    for (const a of [-14, 0, 14]) st.part((L) => quill(L, st.P(r(a / 5, 8)), a - dip, 15, 3, QUILL, 0.95), { sep: QUILL[0] });
    st.part((L) => st.form(L, [r(-8, -8), r(0, -12), r(8, -8), r(8.6, 0), r(6, 8), r(0, 12), r(-6, 8), r(-8.6, 0)], DOWN, { bevel: 4.6, base: 0.5, contrast: 0.7, dome: 0.2, fn: (x, y, v) => { const c = st.P(r(0, -5)); return Math.hypot((x - c[0]) * 1.1, (y - c[1]) * 0.8) < 5 + ((x * 3 + y) % 7 < 3 ? 1 : 0) ? { c: STAIN[clamp(floor(v * 5), 1, 4)] } : v; } }), { sep: DOWN[0] });
    for (const s of [-1, 1]) { st.part((L) => { const a = r(s * 4.4, 6), z = r(s * 6 + 4, 13); st.limb(L, a, z, 3.2, 1.6, DOWN, { bevel: 2, base: 0.5, contrast: 0.6 }); }, { sep: DOWN[0] }); st.part((L) => st.stamp(L, CLAWO.img, CLAWO.pivot, r(s * 6 + 4, 14)), { sep: TAN[0] }); }
    st.part((L) => st.stamp(L, RUFF.img, [6, 5], r(0, -9)), { sep: RUFFR[0] });
    st.part((L) => { const h = r(1, -15), F = HEAD.front; st.stamp(L, F.img, [6, 8], h); const [x, y] = st.P(at(h, F.eye[0] - 6, F.eye[1] - 8)).map(R); L.rect(x - 1, y - 1, 3, 3, Z.iris[2]); L.rect(x, y - 1, 2, 3, Z.iris[4]); L.rect(x, y, 2, 1, IV[7]); }, { sep: BALD[0] });
  };
  frame('bank0', round(-20, 8, 14), -40); frame('bank1', round(14, 12, 34), -40);
  // home: the feet come down first, then the weight; the wings shut last (drawn from the soles of the man it lands on)
  const sk = solve(SOLO), down = (o) => (st) => all(st, bird({ rope: 0, ...o })), n = at(sk.nape, -9, -3);
  [{ B: at(n, -5, -13), on: false, tilt: -16, hd: [14, -13], beak: 'down', claw: [5, 1], near: UP, far: UPF, flare: 0 }, { B: at(n, -1, -4), on: false, tilt: -10, hd: [14, -14], beak: 'down', claw: [2, 0], near: HIGH, far: HIGHF }, { B: at(n, 0, 2), legs: 0, on: false, tilt: 4, hd: [16, -9], beak: 'down', bend: [2, -2], near: UP, far: UPF }, { B: at(n, 0, 1), legs: 0, on: false, hd: [13, -14], near: BLEND(HIGH, MANTLE, 0.5), far: BLEND(HIGHF, MANTLEF, 0.5), flare: 1 }].forEach((o, i) => frame('land' + i, down(o), -40));
  // where he will come down: its eye, laid on the ground about you. It draws in, waits, and goes white
  const I = Z.iris, ring = (name, rx, ry, C, thick, claws) => {
    const im = new Img(2 * rx + 9, 2 * ry + 13), cx = rx + 4, cy = ry + 8, dot = (x, y, c) => im.px(cx + x, cy + y, c);
    for (let x = -rx; x <= rx; x++) { const h = R(ry * Math.sqrt(1 - (x / (rx + 0.5)) ** 2)), e = abs(x) / rx; dot(x, -h, C[e > 0.86 ? 1 : 0]); for (let k = 0; k < (e > 0.93 ? 2 : thick); k++) dot(x, h + k, C[e > 0.72 ? 1 : k ? 2 : 3]); }
    for (const s of [-1, 1]) for (let y = 0; y < 3; y++) dot(s * rx, y - 1, C[2]);
    // the light of it standing up at the two ends, and four talons in toward the middle
    for (const s of [-1, 1]) for (const [d, n] of [[0, 6], [2, 4], [4, 2]]) for (let y = 1; y <= n; y++) dot(s * (rx - d), -y - (d ? 2 : 1), C[y > n - 2 ? 0 : 1]);
    for (const s of [-1, 1]) for (const [x0, y0, n] of [[rx - 5, 1, 6], [rx - 13, 3, 4]]) for (let q = 0; q < n - 6 + claws; q++) { dot(s * (x0 - q), y0 - (q > 2 ? 1 : 0), C[2]); if (q < 3) dot(s * (x0 - q), y0 - (q > 2 ? 1 : 0) + 1, C[1]); }
    atlas.add(name, im, { ox: cx, oy: cy });
  };
  const dimC = [I[1], I[2], I[3], I[3]], hot = [I[1], I[2], I[3], I[4]], white = [I[2], I[4], IV[7], IV[7]];
  ring('mark0', 34, 6, dimC, 2, 5); ring('mark1', 28, 5, dimC, 2, 5); ring('mark2', 23, 4, hot, 2, 6); ring('mark3', 22, 4, hot, 2, 7); ring('mark4', 22, 4, dimC, 2, 6); ring('mark5', 22, 4, white, 3, 8);
  for (let i = 0; i < 3; i++) frame('shot' + i, (st) => st.part((L) => {
    // a splinter of shin-bone with an iron point, and its vanes over and over as it goes
    const P = (x, y) => st.P([x, -40 + y]).map(R); for (let x = -11; x <= 6; x++) { const [u, v] = P(x, 0); L.px(u, v, IV[x > 2 ? 7 : 6]); L.px(u, v + 1, IV[4]); }
    for (const [x, y, w, h, c] of [[6, -1, 4, 3, 4], [6, -1, 3, 1, 6], [9, 0, 3, 1, 6]]) { const [u, v] = P(x, y); L.rect(u, v, w, h, ST[c]); }
    const up = [-3, -2, -3][i], dn = [3, 4, 2][i]; for (let x = -13; x < -5; x++) { const e = x < -10 ? 0 : 1, [u, v] = P(x, 0); for (let y = up + (x > -7 ? 1 : 0); y < dn; y++) if (y < 0 || y > 1) L.px(u - (y < 0 ? -y : y - 1), v + y, QUILL[y < -1 ? 4 : e ? 2 : 3]); }
  }, { sep: IV[1] }), -40);
}

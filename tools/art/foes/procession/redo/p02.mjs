// The Skinwalker (Black Procession 2, the Gallowswood). A gaunt flayed thing, all red sinew and pale bone, that walks
// on its toes inside the pelt of a great grey wolf: the wolf's mask pulled down over its skull (its own eye alight
// behind the empty one), its own jaw working under the wolf's fangs, the mane a silvered hump on its shoulders, the
// raw side of the hide a crimson edge wherever the skin turns. Two forms: in the pelt, and out of it (the pelt
// thrown, or struck off it): skinless, lower, quicker. Faces right, soles on y = 0. Painted on the redo stage
// (_stage.mjs) with the forge; skulls, masks, jaws, hands and feet are hand-pixelled grids; nothing is turned or
// scaled as a bitmap. The tail, the pelt's hind leg and its knotted forepaws (and, out of the pelt, the torn strips of
// its own skin) are runtime cloth (src/foes/procession_arts/p02.js): draw() only says where they hang.
import { stage, joint, sculpt, smear, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, clamp, lerp, hash, R, sin, cos, abs, min, max, floor, PAL, LIGHT } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first Skinwalker leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_ELEMENTS: EL, FOES_DEAD: D, BOSSES_1: B1, ZOMBIE: ZB, GORE, PHOBOS, ENV } = PAL;
const W = Z.wolf, SV = EL.wolf, BONE = D.bone, MAR = D.marrow, EYE = Z.iris, BLOOD = GORE.blood;
const FUR = W;                                                                             // the pelt: plum-blue hollows, a warm grey coat
const FURL = [W[1], W[2], W[3], W[4], W[5], W[6], SV[5]];                                  // its moonlit locks: the same, a step up, silver at the crest
const FLESH = [B1.meat[0], B1.meat[1], ZB.gut[1], ZB.gut[2], ZB.gut[3], B1.meat[5]];       // flayed muscle: plum, wine, raw red, salmon, a pale sheen
const FLESHF = dim(FLESH, 2);                                                              // the far limbs
const HIDE = [Z.pink[0], BLOOD[1], BLOOD[2], BLOOD[3]];                                    // the raw side of the pelt
const SMEAR = PHOBOS.smear, LASH = [BLOOD[2], BLOOD[3], BLOOD[4], SMEAR[3]];
const KEEP = new Set([EYE[2], EYE[3], EYE[4], SV[4], SV[5], ...SMEAR, ...LASH]);
const FURSET = new Set([W[2], W[3], W[4], W[5], W[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
const LEG = {
  1: W[0], 2: W[1], 3: W[2], 4: W[3], 5: W[4], 6: W[5], 7: W[6], s: SV[4], S: SV[5], k: W[0],
  p: Z.pink[0], q: Z.pink[1], H: BLOOD[3], h: BLOOD[2], i: BLOOD[1],
  o: MAR[0], x: MAR[1], Y: EYE[4], y: EYE[3], r: EYE[2],
  T: BONE[5], t: BONE[4], u: BONE[3], v: BONE[2], w: BONE[1],
  a: FLESH[0], b: FLESH[1], c: FLESH[2], d: FLESH[3], e: FLESH[4], f: FLESH[5],
  m: ENV.earth[3], n: ENV.earth[4], M: ENV.earth[5],
};
// the same a step into shadow: the far hand and foot, the skull under the hood
const FAR = { ...LEG, b: FLESH[0], c: FLESH[0], d: FLESH[1], e: FLESH[2], f: FLESH[3], T: BONE[3], t: BONE[2], u: BONE[1], v: BONE[1] };
const SHADE = { ...LEG, b: FLESH[0], c: FLESH[1], d: FLESH[2], e: FLESH[3], f: FLESH[4], T: BONE[4], t: BONE[3], u: BONE[2], v: BONE[1] };   // under the hood
const DEAD = { ...LEG, Y: MAR[1], y: MAR[0], r: MAR[0] };   // the mask with its light out
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));

// the bare head: a bone crown, red muscle at the temple and the jaw, a lidless eye deep in its socket. level, and
// thrown back (the howl, a blow taken). pivot: the base of the skull; jaw: where the mandible hinges; eye, maw: for the game
const SKULL_PX = {
  level: { pivot: [3, 10], jaw: [6, 11], eye: [11, 6], maw: [14, 12], px: `
    .....uttttu
    ...cuttTTTTtu
    ..bcutTTTTTTtu
    .bcdutttttttttu
    .bcddvuuuvvvvutu
    abcddcvuoooootTt
    abcdccvooooYytTt
    abccdccoooootutt
    .abccdccuooutxxt
    .abbcddcvuuutxxT
    ..abbcddcuttttTT
    ..aabbcdtTToTToT
    ...aabbc.T...T` },
  up: { pivot: [4, 13], jaw: [8, 11], eye: [13, 4], maw: [15, 9], px: `
    .....uttttu
    ...uttTTTTTtu
    ..utTTTTTTTTvu
    .cuttTTTTtvvoot
    .cdutTTtuvoooYyt
    bcddutttuvooootT
    bcdddcuuuuvootxT
    bccddccuuuuutxxT
    abccdccvuuuuttToT
    abccddcvuutttToT
    .abccdccvutToT
    .abbccdccuToT
    ..abbccddc
    ..aabbccc
    ...aabbc` },
};
const SKULL = mk(SKULL_PX, LEG), SKULLD = mk(SKULL_PX, SHADE);
// the wolf's mask over it (in the pelt): the ears, the brow, the empty eye with the wearer's eye alight behind it, the
// long muzzle and its black nose, the raw lip of the hide and the fangs that hang from it, the ruff behind the jaw.
// at: where it lies on the skull; scruff: where a hand holds it
const HOOD_PX = {
  level: { neck: [9, 16], jaw: [12, 17], scruff: [5, 14], eye: [16, 12], maw: [22, 18], px: `
    ..........S
    .........6S
    .........6SS.....S
    ........56SS....5S
    ........5pqSS...5SS
    .......45pqqS7.54pS
    .......45ppqS7554pS7
    .......45ppq67544pqS
    ......345ppq677745pS7
    .....34455667777766SS7
    ....3445566777337777SSSS
    ...34455667777x3337777SSS77
    ..3445566477776oYy56677SSSS77
    .34455643667776xoo5566677SSSS7kk
    2344554356643566655566666777777kkk
    234455345h54356655hh55666666777kk
    1234453hhi5hhih5hih5hhihh5hhihhh6
    .123344i.....T..TT...T...TT
    ..12334...........T.......T
    .1.1233
    ...1.12` },
  up: { neck: [11, 17], jaw: [12, 16], scruff: [8, 17], eye: [12, 9], maw: [20, 9], px: `
    ..................7kk
    .................S77kk
    ................SS7665
    ...............SS7665h
    ......5S......SS7665hTT
    ......45pS...SS77665h.T
    .......45pq7SS77665iT
    ........4577SS77665h.TT
    6S.......56xoo6655h..T
    56SS....566oYy655h
    .45pqS74566xoo55iTT
    ..45pqq66666555h..T
    ....34566665555i
    ...234556655544
    ...23445555544h
    ...23445555443
    ....2344555443
    ....123445544332
    .....12344544332
    ......12334443322
    .......1.2334332
    .........1223321
    ...........1.12` },
};
const HOOD = mk(HOOD_PX, LEG), HOODX = mk(HOOD_PX, DEAD);
// its own lower jaw (hinge first): level, and thrown back
const JAW_PX = {
  level: { pivot: [0, 0], tip: [9, 2], px: `
    bcd
    abxxxxxxxx
    .abtTtTtTtT
    .aabcdddddc
    ..aabbccc` },
  up: { pivot: [0, 7], tip: [7, 1], px: `
    ......tT
    .....tdc
    ....Tdc
    ...tdc
    ..Tdc
    .bdc
    bcc
    ab` },
};
const JAW = mk(JAW_PX, LEG), JAWD = mk(JAW_PX, SHADE);
// the pelt's own lower jaw, when it flies by itself and snaps (hinge at the left of its lip)
const PELTJAW = grid(rows(`
    ....T..T...T
    455hihhihhih
    34455555566
    .334444555`), LEG);
// ... and the same thrown back, for a skin that bites up out of the earth (hinge at its lower left)
const PELTJAWUP = grid(rows(`
    .......T5
    ......h54
    .....T54
    ....h54
    ...T54
    ..h54
    .554
    454`), LEG);

// the feet: it walks on its toes. flat: planted; toe: pushing off; air: hanging. pivot: the ball of the foot
const FEET_PX = {
  flat: { pivot: [2, 4], px: `
    .cdd.....T
    bcdddcuttT
    bcdeddcc
    abcddddcuttT
    .aabccbcuutTT` },
  air: { pivot: [1, 0], px: `
    bcd
    bcdd
    .cddc
    .bcddc
    ..bcdc
    ..abcut
    ...a.utT
    ......T` },
};
FEET_PX.toe = FEET_PX.flat;
const FEET = mk(FEET_PX, LEG), FEETF = mk(FEET_PX, FAR);

// ---------------------------------------------------------------- the clips
export const plan = {
  classes: { howl: 'chant', flay: 'sweep' },
  distances: { howl: 0, flay: 0 },
  clips(make) {
    make('slough', 9, [2, 2, 3, 3, 4, 3, 3, 3, 3], (j) => ({ slough: j, live: j === 5 ? 1 : 0 }));   // the blow takes the pelt, not it
    make('don', 9, [3, 3, 3, 3, 3, 4, 4, 3, 3], (j) => ({ don: j }));                                // the pelt comes back to it
  },
};
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3];
const UA = 15, FA = 17, TH = 18, SK = 17, MT = 12;   // upper arm, forearm, thigh, shank, the long bone of the foot
const FN = -7, FF = 6;                               // where its feet stand

// every move, key by key (14 keys: 0-2 the gather, 3-4 the held tell, 5 the release, 6-8 the blow, 9-13 the recovery)
const MOVES = {
  // both claws thrown up and back, then raked down through him
  maul: {
    hx: [-5, -6, -7, -8, -8, -4, 3, 6, 6, 5, 2, -2, -4, -5], hy: [-38, -39, -41, -43, -43, -41, -36, -31, -30, -31, -33, -36, -37, -38],
    lean: [24, 16, 6, -4, -6, 12, 42, 64, 66, 60, 50, 38, 30, 24], curl: [16, 12, 6, 0, -2, 10, 20, 24, 24, 24, 22, 20, 18, 16],
    neck: [58, 52, 44, 36, 36, 54, 72, 84, 86, 82, 74, 66, 60, 58], jaw: [0, 0, 1, 2, 3, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    aN: [[5, 27], [0, 16], [-6, -8], [-10, -26], [-11, -27], [4, -28], [24, -8], [22, 16], [15, 23], [12, 25], [9, 26], [7, 27], [5, 27], [5, 27]],
    aF: [[11, 23], [8, 10], [2, -14], [-3, -28], [-4, -29], [10, -26], [27, -12], [25, 10], [18, 20], [15, 22], [13, 23], [12, 23], [11, 23], [11, 23]],
    fF: [[FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF + 6, 4, 'air'], [FF + 11, 0], [FF + 11, 0], [FF + 11, 0], [FF + 11, 0], [FF + 7, 3, 'air'], [FF + 2, 3, 'air'], [FF, 0], [FF, 0]],
    fall: [-8, -4, 2, 8, 6, -14, -34, -40, -30, -18, -8, -4, -8, -8], splay: [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
  },
  // the pelt hauled off over its head and flung: it flies out by itself and comes back
  pelt: {
    hx: [-5, -5, -6, -8, -8, -5, -1, 0, 0, -1, -3, -4, -5, -5], hy: [-38, -38, -39, -40, -40, -39, -36, -35, -35, -35, -35, -35, -35, -35],
    lean: [24, 22, 16, 4, 2, 20, 44, 50, 48, 44, 40, 36, 34, 33], curl: [16, 16, 12, 6, 6, 12, 20, 22, 22, 20, 19, 18, 18, 18],
    neck: [58, 58, 54, 46, 46, 56, 70, 74, 72, 70, 68, 66, 64, 64], jaw: [0, 0, 1, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1],
    aN: [[5, 27], [-9, 12], [-4, -14], [-15, -24], [-16, -25], [14, -14], [27, -4], [24, 10], [18, 18], [13, 22], [10, 24], [9, 25], [8, 25], [8, 25]],
    aF: [[11, 23], [12, 20], [14, 14], [18, 6], [18, 6], [14, 12], [6, 20], [5, 22], [8, 22], [11, 22], [13, 21], [14, 21], [14, 21], [14, 21]],
    pelt: [1, 1, 'lift', 'held', 'held', 'fling', 0, 0, 0, 0, 0, 0, 0, 0], splay: [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
  },
  // down on its hands, haunches up, then over the ground at him claws first
  bound: {
    hx: [-5, -7, -9, -11, -11, -6, 0, 3, 3, 0, -2, -4, -5, -5], hy: [-38, -34, -30, -27, -26, -33, -43, -44, -31, -29, -32, -35, -37, -38],
    lean: [24, 42, 60, 78, 80, 66, 78, 76, 62, 52, 42, 34, 28, 24], curl: [16, 20, 22, 22, 22, 12, 6, 10, 22, 26, 22, 20, 18, 16],
    neck: [58, 60, 62, 60, 60, 72, 86, 88, 78, 70, 64, 60, 58, 58], jaw: [0, 0, 0, 1, 1, 2, 4, 4, 3, 1, 0, 0, 0, 0],
    aN: [[5, 27], [3, 27], [3, 25], [5, 21], [5, 20], [-10, 14], [23, -4], [26, 6], [20, 18], [12, 24], [9, 26], [7, 27], [5, 27], [5, 27]],
    aF: [[11, 23], [10, 25], [10, 24], [11, 21], [11, 20], [-4, 16], [26, -8], [28, 2], [24, 15], [16, 22], [13, 23], [12, 23], [11, 23], [11, 23]],
    fN: [[FN, 0], [FN, 0], [FN, 0], [FN, 0], [FN, 0], [FN - 10, 0, 'toe'], [FN - 11, 9, 'air'], [FN - 6, 11, 'air'], [FN, 0], [FN, 0], [FN, 0], [FN, 0], [FN, 0], [FN, 0]],
    fF: [[FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF - 10, 0, 'toe'], [FF - 13, 12, 'air'], [FF - 5, 11, 'air'], [FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF, 0]],
    fall: [-8, -12, -18, -24, -24, -30, -62, -66, -40, -4, -6, -8, -8, -8], splay: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
  },
  // its head thrown back to the moon: the skins of its old kills hear it, and bite up out of the earth under him
  howl: {
    hx: [-5, -5, -5, -7, -7, -7, -7, -6, -7, -6, -5, -5, -5, -5], hy: [-38, -36, -35, -40, -40, -40, -40, -40, -40, -39, -38, -38, -38, -38],
    lean: [24, 30, 36, -4, -6, -8, -8, -8, -8, 4, 14, 20, 24, 24], curl: [16, 20, 24, -6, -8, -10, -10, -10, -10, 0, 8, 12, 16, 16],
    neck: [58, 64, 70, 16, 12, 8, 8, 8, 8, 26, 40, 50, 56, 58], tilt: [0, 0, 0, -60, -60, -60, -60, -60, -60, -40, 0, 0, 0, 0], jaw: [0, 0, 0, 1, 2, 4, 4, 5, 4, 2, 1, 0, 0, 0],
    aN: [[5, 27], [4, 24], [3, 20], [-8, 26], [-9, 26], [-10, 25], [-10, 25], [-10, 24], [-10, 25], [-6, 26], [0, 27], [3, 27], [5, 27], [5, 27]],
    aF: [[11, 23], [10, 20], [9, 17], [12, 24], [13, 24], [14, 23], [14, 23], [14, 22], [14, 23], [13, 24], [12, 23], [11, 23], [11, 23], [11, 23]],
    fall: [-8, -10, -12, 4, 6, 4, -2, 4, -2, -6, -10, -8, -8, -8], splay: [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
  },
  // a rope of its own sinew drawn out of its arm, whirled up behind it and cracked down the ground at him
  flay: {
    hx: [-5, -6, -8, -9, -9, -5, 0, 1, 1, 0, -2, -4, -5, -5], hy: [-38, -38, -39, -40, -40, -39, -36, -34, -34, -35, -36, -37, -38, -38],
    lean: [24, 18, 10, 2, 0, 16, 38, 46, 46, 42, 36, 30, 26, 24], curl: [16, 14, 10, 6, 6, 12, 18, 20, 20, 20, 18, 17, 16, 16],
    neck: [58, 56, 52, 50, 50, 60, 70, 74, 74, 70, 66, 62, 58, 58], jaw: [0, 0, 1, 1, 2, 3, 3, 2, 1, 1, 0, 0, 0, 0],
    aN: [[5, 27], [-4, 20], [-12, 2], [-14, -20], [-15, -21], [2, -30], [26, -10], [24, 10], [20, 16], [14, 22], [10, 25], [7, 27], [5, 27], [5, 27]],
    aF: [[11, 23], [14, 16], [18, 6], [22, 0], [22, 0], [16, 8], [4, 20], [2, 22], [4, 22], [8, 23], [10, 23], [11, 23], [11, 23], [11, 23]],
    fF: [[FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF, 0], [FF + 3, 3, 'air'], [FF + 6, 0], [FF + 6, 0], [FF + 6, 0], [FF + 6, 0], [FF + 4, 3, 'air'], [FF + 1, 2, 'air'], [FF, 0], [FF, 0]],
    fall: [-8, -4, 0, 6, 4, -12, -30, -34, -26, -14, -8, -6, -8, -8], splay: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
};
// the rope of sinew, key by key: where it runs from the hand that throws it (px, from the wrist)
const LASHES = {
  1: [[0, 0], [-3, 9], [-4, 18]],
  2: [[0, 0], [-5, 12], [-8, 26], [-7, 40], [-12, 50]],
  3: [[0, 0], [-6, 14], [-8, 32], [-5, 50], [-8, 66], [-18, 78], [-30, 81]],
  4: [[0, 0], [-7, 14], [-10, 32], [-7, 50], [-9, 66], [-19, 78], [-31, 81]],
  5: [[0, 0], [-14, -10], [-32, -10], [-48, 2], [-56, 20]],
  6: [[0, 0], [14, -6], [28, 2], [38, 18], [42, 38]],
  7: [[0, 0], [12, 12], [24, 26], [36, 34], [48, 36]],
  8: [[0, 0], [10, 14], [20, 26], [32, 31], [42, 32]],
  9: [[0, 0], [7, 12], [14, 22], [22, 27]],
  10: [[0, 0], [4, 10], [8, 16]],
  11: [[0, 0], [2, 6]],
};

// ---------------------------------------------------------------- the pose
// hx, hy: the hip; lean, curl: the spine; neck; tilt: the head thrown back; jaw (px open); aN, aF: where each wrist
// is from its shoulder; fN, fF: [x of the ball of each foot, px it is lifted, how it is held]; fall: the angle the
// pelt's fall hangs at; splay: the claws spread; pelt: 1 worn, 0 off, or how it is carried
function poseOf(f) {
  const j = f.j, a = f.a, sec = f.second;
  const p = { hx: -5, hy: -38, lean: 24, curl: 16, neck: 58, tilt: 0, jaw: 0, aN: [5, 27], aF: [11, 23], fN: [FN, 0, 'flat'], fF: [FF, 0, 'flat'], fall: -8, splay: 0, pelt: sec ? 0 : 1 };
  const feral = () => { p.hy += 3; p.lean += 9; p.curl += 2; p.neck += 6; p.aN = at(p.aN, 3, -2); p.aF = at(p.aF, 3, -2); p.jaw = max(p.jaw, 1); };
  const M = MOVES[f.name];
  if (M) {
    for (const q of Object.keys(M)) p[q] = M[q][j];
    if (p.fN.length < 3) p.fN = [...p.fN, 'flat']; if (p.fF.length < 3) p.fF = [...p.fF, 'flat'];
    if (sec) { if (f.name === 'pelt') { p.pelt = 0; if (j < 6) feral(); } else feral(); }
    return p;
  }
  if (f.name === 'idle') {
    const b = sin(a), b2 = sin(a - 0.9), b3 = sin(a - 1.8);
    p.br = R(b * 0.9); p.hd = R(b2 * 0.8); p.aN = at(p.aN, R(b3 * 0.9), R(b2)); p.aF = at(p.aF, 0, R(b3)); p.fall = -8 + R(b3 * 1.2) * 5;
    if (sec) { feral(); p.jaw = j === 2 || j === 3 ? 2 : 1; p.splay = j === 2 || j === 3 ? 1 : 0; }
  } else if (f.walk) {
    const pn = j, pf = (j + 4) % 8, s = f.stride, md = (q) => (LIFT[q] ? (q === 5 ? 'toe' : 'air') : 'flat');
    p.fN = [FN + 1 + s * STEP[pn], LIFT[pn], md(pn)]; p.fF = [FF - 2 + s * STEP[pf], LIFT[pf], md(pf)];
    p.hy += 1 - R(f.bob); p.lean += 7 - 3 * f.bob; p.neck += 4; p.br = R(f.bob * 1.4);   // it drops onto each step and rises over it
    p.aN = at(p.aN, R(-STEP[pn] * 4.5) + 1, -1 - R(abs(STEP[pn]))); p.aF = at(p.aF, R(-STEP[pf] * 4.5), -1 - R(abs(STEP[pf]))); p.fall = -16 + R(sin(a * 2 - 1.8) * 1.8) * 5; p.hd = R(sin(a * 2 - 1.2));
    if (sec) feral();
  } else if (f.name === 'hurt') {
    const h = f.hurt;
    p.hx -= R(4 * h); p.hy += R(h); p.lean -= 36 * h; p.curl -= 12 * h; p.neck -= 30 * h; p.tilt = h > 0.8 ? -60 : 0; p.jaw = R(3 * h);
    p.aN = [5 + 12 * h, 27 - 18 * h]; p.aF = [11 + 9 * h, 23 - 22 * h]; p.fall = -8 + 26 * h; p.splay = 1;
    p.fN = [[FN, 0, 'flat'], [FN - 3, 3, 'air'], [FN - 5, 0, 'flat'], [FN - 3, 3, 'air'], [FN, 0, 'flat']][j];
    if (sec) feral();
  } else if (f.name === 'dodge') {
    const K = (v) => v[j];
    p.hx = K([-5, -4, -6, -8, -8, -6, -5, -5]); p.hy = K([-38, -33, -41, -43, -40, -32, -35, -38]); p.lean = K([24, 42, 52, 58, 50, 46, 34, 24]); p.curl = K([16, 22, 16, 12, 16, 24, 20, 16]);
    p.neck = K([58, 62, 70, 74, 70, 66, 60, 58]); p.aN = K([[5, 27], [8, 24], [16, 16], [20, 10], [16, 16], [10, 22], [7, 26], [5, 27]]); p.aF = K([[11, 23], [14, 20], [20, 12], [24, 6], [20, 12], [15, 20], [12, 23], [11, 23]]);
    p.fN = K([[FN, 0, 'flat'], [FN, 0, 'flat'], [FN + 5, 8, 'air'], [FN + 3, 12, 'air'], [FN - 3, 6, 'air'], [FN - 2, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat']]);
    p.fF = K([[FF, 0, 'flat'], [FF, 0, 'toe'], [FF + 4, 12, 'air'], [FF + 2, 14, 'air'], [FF - 4, 8, 'air'], [FF - 2, 0, 'flat'], [FF, 0, 'flat'], [FF, 0, 'flat']]);
    p.fall = K([-8, -4, 20, 34, 28, -20, -12, -8]); p.splay = j > 1 && j < 6 ? 1 : 0;
    if (sec) feral();
  } else if (f.name === 'death') {
    const K = (v) => v[min(j, v.length - 1)];
    p.hx = K([-7, -8, -7, -6, -3, 0]); p.hy = K([-38, -39, -31, -24, -21, -14]); p.lean = K([4, -12, 6, 22, 52, 78]); p.curl = K([8, -6, 10, 22, 26, 20]);
    p.neck = K([40, 16, 30, 60, 80, 96]); p.tilt = j === 1 || j === 2 ? -60 : 0; p.jaw = K([2, 4, 4, 2, 2, 1]);
    p.aN = K([[14, 12], [6, -18], [2, -16], [6, 20], [14, 20], [20, 12]]); p.aF = K([[18, 6], [12, -22], [8, -18], [12, 18], [20, 18], [26, 12]]);
    p.fN = K([[FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN - 2, 0, 'toe'], [FN - 4, 0, 'toe'], [FN - 8, 0, 'toe']]); p.fF = K([[FF, 0, 'flat'], [FF, 0, 'flat'], [FF, 0, 'flat'], [FF, 0, 'flat'], [FF, 0, 'toe'], [FF - 2, 0, 'toe']]);
    p.fall = K([14, 24, 8, -6, -20, -30]); p.splay = 1;
  } else if (f.slough !== undefined) {
    const K = (v) => v[j];
    p.pelt = j === 0 ? 1 : 0;
    p.hx = K([-6, -8, -11, -13, -13, -12, -9, -6, -5]); p.hy = K([-38, -33, -30, -30, -31, -32, -34, -35, -35]); p.lean = K([14, 44, 56, 58, 54, 48, 40, 35, 33]); p.curl = K([10, 22, 24, 24, 22, 20, 19, 18, 18]);
    p.neck = K([50, 70, 76, 74, 70, 68, 66, 64, 64]); p.jaw = K([1, 2, 3, 4, 4, 3, 2, 1, 1]);
    p.aN = K([[8, 20], [12, 22], [14, 24], [14, 24], [12, 24], [10, 25], [9, 25], [8, 25], [8, 25]]); p.aF = K([[14, 16], [18, 18], [20, 20], [20, 20], [18, 20], [16, 21], [15, 21], [14, 21], [14, 21]]);
    p.fall = 10; p.splay = j > 0 && j < 6 ? 1 : 0;
  } else if (f.don !== undefined) {
    const K = (v) => v[j];
    p.pelt = j < 2 ? 0 : j === 2 ? 'drape' : j === 3 ? 'hoodup' : 1;
    p.hx = K([-5, -5, -6, -6, -5, -5, -5, -5, -5]); p.hy = K([-35, -36, -37, -36, -34, -35, -37, -38, -38]); p.lean = K([30, 22, 18, 24, 36, 34, 28, 24, 24]); p.curl = K([18, 14, 12, 18, 26, 24, 18, 16, 16]);
    p.neck = K([52, 46, 50, 60, 70, 66, 60, 58, 58]); p.jaw = K([2, 2, 1, 1, 0, 0, 1, 0, 0]);
    p.aN = K([[14, -18], [0, -26], [-4, -8], [2, -10], [6, 0], [6, 14], [5, 24], [5, 27], [5, 27]]); p.aF = K([[16, 16], [14, 8], [8, -8], [8, -12], [10, -2], [11, 12], [11, 20], [11, 23], [11, 23]]);
    p.fall = K([-8, -8, 24, 10, -20, -2, -12, -8, -8]);
  }
  return p;
}

// ---------------------------------------------------------------- the skeleton
function solve(p) {
  const hip = [p.hx, p.hy], wst = add(hip, dir(180 - p.lean * 0.6), 10), sh = at(add(wst, dir(180 - p.lean - p.curl), 15), 0, -(p.br || 0));
  const nk = at(add(sh, dir(180 - p.neck), 7), 0, -(p.hd || 0));
  const arm = (s, t, bend = 1) => { const q = ikp(s, add(s, t), UA, FA, bend), u = sub(q.end, q.mid), l = len(u) || 1; return { s, e: q.mid, w: q.end, u: [u[0] / l, u[1] / l], tip: add(q.end, u, 12 / l) }; };
  const leg = (h, [x, up, mode]) => {
    const heel = mode === 'toe' ? 198 : mode === 'air' ? 232 : 216, ball = [x, -up - 1], q = ikp(h, add(ball, dir(heel), MT), TH, SK, -1), hock = q.end;
    return { h, k: q.mid, hock, ball: add(hock, dir(heel), -MT), mode };
  };
  return { hip, wst, sh, nk, aN: arm(at(sh, -1, 2), p.aN, p.bN ?? 1), aF: arm(at(sh, 3, 1), p.aF, p.bF ?? 1), lN: leg(at(hip, -1, 1), p.fN), lF: leg(at(hip, 2, 0), p.fF) };
}

// ---------------------------------------------------------------- the parts
// a length of flayed muscle: the forge's tapered limb, a fibre cut along it, a pale band of fascia down its lit side
// and a tendon at its far end
function muscle(st, L, a, b, w0, w1, Rp, o = {}) {
  const A = st.P(a), B = st.P(b), J = joint(A, angOf(A, B), 3), n = Math.hypot(B[0] - A[0], B[1] - A[1]), lit = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1;
  return st.limb(L, a, b, w0, w1, Rp, { belly: 0.3, base: 0.5, contrast: 0.6, ...o, fn: (x, y, v) => {
    const [s, t] = J.st(x, y), k = Math.round(t * lit);
    if (s > n * 0.84 && abs(t) < 1.1) return 0.86;                                                       // the tendon
    if (s > n * 0.14 && s < n * 0.8 && (k === -1 || (o.bands && k === 1 && s > n * 0.3)) && floor((s + k * 2) / 5) % 4 !== 3) return v - 0.22;   // its fibres, broken
    if (o.bands && s > n * 0.1 && s < n * 0.5 && k === 2) return v + 0.17;                               // a pale sheet of fascia
    return v;
  } });
}
const knob = (st, L, q, far) => { const [x, y] = st.P(q).map(R); L.rect(x - 1, y - 1, 3, 2, far ? BONE[2] : BONE[3]); L.rect(x, y - 1, 2, 1, far ? BONE[3] : BONE[4]); };
// a hand in the forearm's own frame: the palm, three claws fanned from the knuckles, the thumb's claw under them
function hand(st, L, A, far, splay) {
  const Rp = far ? FLESHF : FLESH, C = far ? dim(BONE, 2) : BONE, o = st.P(A.w), J = joint(o, angOf(o, st.P(add(A.w, A.u))), 15);
  sculpt(L, J.pts([[-1.5, -2.3], [2.5, -3.2], [5.6, -2.6], [5.6, 2.6], [2.5, 3.2], [-1.5, 2.3]]), Rp, { bevel: 1.5, base: 0.54, contrast: 0.55 });
  for (const [da, t0, lg] of splay ? [[-40, -2.4, 9], [-10, -0.6, 11], [22, 1.6, 10], [70, 2.8, 6]] : [[-26, -2.2, 8], [0, -0.4, 10.5], [26, 1.6, 9.5], [64, 2.6, 5.5]]) {
    // a claw: a line of bone from the knuckle, two pixels thick for its first half, a bright point
    const a = J.at(5, t0), u = dir(J.a + da), n = Math.ceil(lg), sx = abs(u[0]) > abs(u[1]);
    for (let i = 0; i <= n; i++) { const x = R(a[0] + u[0] * i), y = R(a[1] + u[1] * i); if (i < n * 0.55) L.px(sx ? x : x - 1, sx ? y + 1 : y, C[2]); L.px(x, y, i >= n - 1 ? C[5] : i < 2 ? C[3] : C[4]); }
  }
}
function arm(st, A, far, splay) {
  const Rp = far ? FLESHF : FLESH;
  st.part((L) => {
    muscle(st, L, A.s, A.e, 3.2, 2.2, Rp); muscle(st, L, A.e, A.w, 2.7, 1.7, Rp, { belly: 0.28 }); knob(st, L, A.e, far);
    hand(st, L, A, far, splay);
  }, { sep: far ? FLESH[0] : MAR[0], sepAll: !far });
}
function leg(st, Lg, far) {
  const Rp = far ? FLESHF : FLESH, F = (far ? FEETF : FEET)[Lg.mode];
  st.part((L) => {
    muscle(st, L, Lg.h, Lg.k, 5.4, 3.4, Rp, { belly: 0.3, at: 0.3, bands: 1 }); muscle(st, L, Lg.k, Lg.hock, 3.7, 2, Rp, { belly: 0.36, at: 0.26, bands: 1 });
    st.limb(L, Lg.hock, Lg.ball, 2.1, 1.9, Rp, { belly: 0, bevel: 1.4, base: 0.6 });
    knob(st, L, Lg.k, far); knob(st, L, Lg.hock, far);
    for (const q of [mix(Lg.k, Lg.hock, 0.18), mix(Lg.hock, Lg.ball, 0.3)]) { const c = st.P(q).map(R); L.rect(c[0], c[1], 1, 3, far ? BONE[1] : BONE[3]); }   // pale sinew below the knee and the hock
    st.stamp(L, F.img, F.pivot, Lg.ball);
  }, { sep: FLESH[0] });
}
// the trunk: a narrow pelvis, a sunk belly, a deep cage of ribs; out of the pelt the spine stands along its back
function trunk(st, sk, p, bare) {
  const Jh = joint(st.P(sk.hip), 180 - p.lean * 0.6, 3), Jc = joint(st.P(sk.wst), 180 - p.lean - p.curl, 3);
  st.part((L) => {
    sculpt(L, Jh.pts([[-4, -5.5], [2, -6], [7, -4.6], [12, -4], [12, 2], [7, 2.4], [3, 5.5], [-1, 6.5], [-4, 5]]), FLESH, { bevel: 2.4, base: 0.4, contrast: 0.56 });
    if (bare) for (const s of [1, 6]) sculpt(L, Jh.pts([[s - 1.6, -5], [s, -8.6], [s + 1.8, -5]]), BONE, { bevel: 1, base: 0.6 });
    const M = sculpt(L, Jc.pts([[-2, -5], [2, -7.5], [7, -9], [12, -9], [16, -7], [17.6, -3], [17, 3], [14, 6.5], [9, 8.5], [4, 7.5], [0, 5], [-2, 2]]), FLESH, { bevel: 3.2, base: 0.46, contrast: 0.56, dome: 0.12 });
    // the ribs: pale bars swept from the spine to the breastbone, a dark gap under each
    for (let i = 0; i < 5; i++) {
      const s0 = 15 - i * 3, pts = [Jc.at(s0, -6.5), Jc.at(s0 - 1.2, 0), Jc.at(s0 - 3.6, 7.4)];
      for (let n = 0; n < 2; n++) { const A = pts[n], B = pts[n + 1], m = max(1, Math.ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))); for (let q = 0; q <= m; q++) { const x = R(lerp(A[0], B[0], q / m)), y = R(lerp(A[1], B[1], q / m)); if (!M.a(x, y)) continue; L.px(x, y, n ? BONE[4] : BONE[3]); if (M.a(x, y + 1)) L.px(x, y + 1, FLESH[1]); } }
    }
    if (bare) {
      for (const s of [2, 6.5, 11, 15]) sculpt(L, Jc.pts([[s - 1.8, -8], [s + 0.4, -12.4], [s + 2, -8]]), BONE, { bevel: 1, base: 0.62 });   // the spines of its back
      sculpt(L, Jc.pts([[8, -8], [15, -7.4], [16, -3], [12, -1], [8, -3.4]]), FLESH, { bevel: 1.6, base: 0.66, contrast: 0.44 });          // the shoulder blade
    }
  });
  return Jc;
}

// ---- fur
// fur is banded in pointed locks that lie over one another down its flow: fl px along the flow, ac px across it
const locks = (fl, ac) => { const z = abs((((ac + 210) / 7) % 1) - 0.5) * 2, q = (fl + ac * 0.25 + z * 5) / 8, fr = q - floor(q); return fr < 0.17 ? -0.2 : fr > 0.58 ? 0.13 : 0; };
// the pelt on its back, in two rigid pieces (each painted in its own frame): the mane and yoke ride the ribs, the
// fall hangs from the middle of the back and swings. (s, t) of each outline: along its frame, across it
const YOKE = [[19, 4], [21.5, -1], [22, -6], [22, -9.5], [19, -11], [16, -14.5], [15.5, -11.5], [10.5, -16], [10, -12], [5, -15], [5, -11.5], [0.5, -13], [0, -8], [2, -5], [5.5, -4], [4, -1], [8, 0], [9.5, 4], [7.5, 7], [12, 7], [11.5, 10.5], [15, 8.5], [18.5, 7]];
const FALL = [[-4, -5], [-4, 6], [5, 9.5], [4, 6.5], [13, 10], [12, 6.5], [21, 9], [20, 5.5], [30, 5], [25, 2], [28.5, -1.5], [22, -2.5], [24, -6], [15, -5], [6, -5.5]];
function fall(st, Jc, p) {
  const Jf = joint(Jc.at(3, -8), p.fall, 5), w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy];
  st.part((L) => { sculpt(L, Jf.pts(FALL), FUR, { bevel: 3.4, base: 0.4, contrast: 0.4, dome: 0.2, fn: (x, y, v) => { const [s, t] = Jf.st(x, y); return v + locks(s, t); } }); }, { sep: FUR[0] });
  return { tail: w(Jf.at(25, 3)), hind: w(Jf.at(20, -3)) };
}
function yoke(st, Jc) {
  st.part((L) => {
    // the turned edge of the hide, raw: it shows between the locks that hang over it
    const E = [[2, -5], [6, -3], [8, 1], [10, 5], [13, 7.5], [16, 8.5], [18.5, 7]].map((q) => Jc.at(q[0] - 0.9, q[1] + 0.8));
    for (let n = 0; n + 1 < E.length; n++) { const A = E[n], B = E[n + 1], c = max(1, Math.ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))); for (let q = 0; q <= c; q++) { const x = R(lerp(A[0], B[0], q / c)), y = R(lerp(A[1], B[1], q / c)); L.px(x, y, HIDE[2]); L.px(x, y + 1, HIDE[1]); } }
    sculpt(L, Jc.pts(YOKE), FUR, { bevel: 4.4, base: 0.56, contrast: 0.42, dome: 0.26, fn: (x, y, v) => { const [s, t] = Jc.st(x, y); return v + locks(30 - s * 0.72 - t * 0.69, s * 0.69 - t * 0.72); } });
  }, { sep: FUR[0] });
}
// the pelt off its back: a strip of fur along a line (world points from the scruff to the tail, its width at each)
function loose(st, C, Wd, o = {}) {
  const sm = []; for (let i = 0; i + 1 < C.length; i++) for (let t = 0; t < 1; t += 0.25) sm.push([...mix(C[i], C[i + 1], t), lerp(Wd[i], Wd[i + 1], t)]); sm.push([...C[C.length - 1], Wd[Wd.length - 1]]);
  st.part((L) => {
    ribbon(L, sm.map((q) => st.P(q)), sm.map((q, i) => q[2] + (i % 3 === 1 ? 2.4 : 0)), (s, u, x, y, nx, ny) => {
      const k = min(1, abs(s)), v = ((nx * LIGHT[0] + ny * LIGHT[1]) * s + Math.sqrt(1 - k * k * 0.9) * LIGHT[2] + 0.3) / 1.36;
      return FUR[clamp(floor(clamp(v * 0.8 + 0.12 + locks(u, s * 5)) * 6.99) - (o.dark || 0), 0, 6)];
    });
  }, { sep: FUR[0] });
}
// the moon on the fur: the top of its silhouette goes to silver
function moon(img) {
  for (let y = 1; y < img.h; y++) for (let x = 0; x < img.w - 1; x++) { const c = img.d[y * img.w + x]; if (!FURSET.has(c) || img.d[(y - 1) * img.w + x] >>> 24) continue; img.d[y * img.w + x] = img.d[(y - 1) * img.w + x + 1] >>> 24 ? SV[4] : SV[5]; }
}

// the head: the neck, the jaw (it drops about its hinge), the skull; in the pelt the wolf's mask over it
function head(st, sk, p, hood, o = {}) {
  const tk = p.tilt < -25 ? 'up' : 'level', S = (hood ? SKULLD : SKULL)[tk], H = (o.dead ? HOODX : HOOD)[tk], nk = sk.nk;
  const hq = at(nk, o.hx || 0, o.hy || 0), rel = hood ? (q) => at(hq, q[0] - H.neck[0], q[1] - H.neck[1]) : (q) => at(nk, q[0] - S.pivot[0], q[1] - S.pivot[1]), ref = hood ? H : S;
  // its jaw drops about the hinge: far enough open and thrown back, it hangs level
  const wide = tk === 'up' && p.jaw >= 2, Jw = (hood ? JAWD : JAW)[wide ? 'level' : tk], jo = wide ? [1, p.jaw - 2] : tk === 'up' ? [p.jaw, p.jaw] : [p.jaw >= 3 ? -1 : 0, p.jaw], hinge = at(rel(ref.jaw), jo[0], jo[1]);
  st.part((L) => {
    st.limb(L, at(sk.sh, 1, -1), at(nk, 1, 0), 3.2, 2.8, hood ? dim(FLESH, 1) : FLESH, { belly: 0.1, base: 0.5 });
    // the dark of its mouth, and its tongue
    if (p.jaw > 0) { const a = st.P(rel(ref.jaw)), b = st.P(rel(ref.maw)), c = st.P(at(hinge, Jw.tip[0] - Jw.pivot[0], Jw.tip[1] - Jw.pivot[1])); L.poly([a, at(b, 0, -1), c], MAR[0]); if (p.jaw > 2) L.poly([at(a, 3, 1), mix(b, c, 0.6), at(c, -3, 0)], BLOOD[2]); }
    st.stamp(L, Jw.img, Jw.pivot, hinge);
    if (!(hood && tk === 'up')) st.stamp(L, S.img, S.pivot, nk);
  }, { sep: FLESH[0] });
  if (hood) st.part((L) => { st.stamp(L, H.img, H.neck, hq); }, { sep: FUR[0] });
  return { eye: rel(ref.eye), maw: mix(rel(ref.maw), at(hinge, Jw.tip[0] - Jw.pivot[0], Jw.tip[1] - Jw.pivot[1]), 0.5) };
}
// the mask alone (the pelt off it), set down with its scruff at q; jaw: its own lower jaw hangs open by so much
function mask(st, q, o = {}) {
  const H = (o.dead ? HOODX : HOOD).level, sg = o.flip ? -1 : 1;
  st.part((L) => { if (o.jaw !== undefined) st.stamp(L, PELTJAW, [0, 1], at(q, sg * (11 - H.scruff[0] - (o.jaw > 1 ? 1 : 0)), 12 - H.scruff[1] + o.jaw), o.flip); st.stamp(L, H.img, H.scruff, q, o.flip); }, { sep: FUR[0] });
  return at(q, sg * (H.eye[0] - H.scruff[0]), H.eye[1] - H.scruff[1]);
}
// the rope of sinew: a pale cord, twisted red, a bone hook at its end
function lash(st, pts) {
  const sm = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], a0 = pts[max(0, i - 1)], b1 = pts[min(pts.length - 1, i + 2)]; for (let t = 0; t < 1; t += 0.25) { const t2 = t * t, t3 = t2 * t; sm.push([0, 1].map((n) => 0.5 * (2 * a[n] + (b[n] - a0[n]) * t + (2 * a0[n] - 5 * a[n] + 4 * b[n] - b1[n]) * t2 + (3 * a[n] - a0[n] - 3 * b[n] + b1[n]) * t3))); } }
  sm.push(pts[pts.length - 1]);
  const F = sm.map((q) => st.P([q[0], min(-2.5, q[1])]));
  st.part((L) => {
    ribbon(L, F, F.map((_, i) => (i > F.length - 4 ? 1.7 : 2.3)), (s, u) => (floor(u / 2.5) % 5 === 4 ? FLESH[2] : s > 0.1 ? BONE[2] : BONE[4]), { flat: true });
    const e = F[F.length - 1].map(R); L.rect(e[0] - 1, e[1] - 1, 3, 2, BONE[5]); L.rect(e[0], e[1] + 1, 2, 1, BONE[4]);
  }, { sep: FLESH[0] });
  return sm.map((q) => [q[0], min(-2.5, q[1])]);
}
// the path a point swept about c from where it was (q0) to where it is (q1): the long way over the top if `over`
function sweep(c, q0, q1, over, n = 12) {
  let a0 = angOf(c, q0), a1 = angOf(c, q1); const r0 = len(sub(q0, c)), r1 = len(sub(q1, c));
  if (over && a0 < a1) a0 += 360; if (!over && abs(a1 - a0) > 180) a1 += a1 < a0 ? 360 : -360;
  return Array.from({ length: n + 1 }, (_, i) => add(c, dir(lerp(a0, a1, i / n)), lerp(r0, r1, i / n)));
}

// ---------------------------------------------------------------- a key
// the figure, in or out of the pelt; `held` paints what its near hand holds (behind the hand)
function figure(st, sk, p, o = {}) {
  const worn = p.pelt === 1 || p.pelt === 'drape' || p.pelt === 'hoodup', hooded = p.pelt === 1 || p.pelt === 'hoodup', anch = {};
  arm(st, sk.aF, true, p.splay); leg(st, sk.lF, true);
  const Jc = trunk(st, sk, p, !worn);
  leg(st, sk.lN, false);
  if (worn) Object.assign(anch, fall(st, Jc, p));
  if (o.held) o.held();
  arm(st, sk.aN, false, p.splay);
  if (worn) yoke(st, Jc);
  const hd = head(st, sk, p, hooded, { dead: o.dead, hy: p.pelt === 'hoodup' ? -3 : 0, hx: p.pelt === 'hoodup' ? -3 : 0 });
  if (worn) {
    // the forelegs brought round its neck and knotted at the throat
    const knot = at(sk.sh, 9, 1); st.part((L) => { st.limb(L, at(sk.sh, 4, -3), knot, 2.2, 1.8, FURL, { belly: 0, bevel: 1.2, base: 0.6 }); const q = st.P(knot).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, FUR[4]); L.rect(q[0] - 1, q[1] - 1, 2, 1, FUR[6]); L.rect(q[0], q[1] + 1, 2, 1, FUR[2]); }, { sep: FUR[1] });
    anch.pawA = knot; anch.pawB = at(knot, -1, 1);
  } else Object.assign(anch, { sinA: at(sk.nk, -4, -5), sinB: sk.aN.e, sinC: at(sk.wst, -7, 0) });
  anch.eye = hd.eye; anch.maw = hd.maw;
  return { anch, hd };
}
// the hurt box: its trunk and skull (not the mask's muzzle, the mane's tufts, its arms)
const bodyOf = (sk) => { const top = min(sk.nk[1] - 9, sk.sh[1] - 8), x0 = min(sk.hip[0] - 8, sk.sh[0] - 12), x1 = max(sk.hip[0] + 7, sk.sh[0] + 7, sk.nk[0] + 8), low = min(0, max(sk.lN.ball[1], sk.lF.ball[1]) + 1); return [x0, top, max(12, x1 - x0), max(8, low - top)]; };
const keep = (c) => KEEP.has(c);
// the pelt carried: from the hand that holds its scruff (key by key), where its length runs
const CARRY = {
  lift: { pts: [[0, 0], [-5, 9], [-9, 20], [-10, 31]], flip: true, jaw: 1 }, held: { pts: [[0, 0], [-9, -6], [-20, -8], [-31, -3]], flip: true, jaw: 1 }, held2: { pts: [[0, 0], [-10, -3], [-21, -2], [-31, 4]], flip: true, jaw: 2 },
  fling: { pts: [[0, 0], [10, -3], [21, -1], [31, 5]], jaw: 3 },
  catch: { pts: [[0, 0], [9, -4], [20, -5], [30, -1]], flip: true, jaw: 1, head: 0 }, over: { pts: [[0, 0], [-6, -10], [-16, -13], [-26, -6]], jaw: 0, head: 0 },
};
const PELTW = [9, 12, 10, 5];
// the pelt struck off it: where it hangs in the air over the place it stood (the keys of `slough`)
const SHED = { 1: [[13, -72], [3, -75], [-8, -67], [-15, -53]], 2: [[15, -80], [6, -85], [-4, -79], [-9, -66]], 3: [[16, -58], [8, -65], [0, -61], [-4, -50]], 4: [[18, -27], [10, -34], [2, -30], [-3, -19]] };
const cloth = (C) => ({ tail: C[3], hind: C[2], pawA: C[1], pawB: at(C[1], 1, 1) });   // C: from its head to its tail

// what is left when it dies in the pelt: the skin settles over nothing (keys 6-9)
function heap(st, j) {
  const lump = [17, 10, 5, 3][j - 6], C = [[14, -3 - lump * 0.3], [5, -3 - lump * 0.5], [-6, -3 - lump * 0.5], [-17, -3 - lump * 0.2], [-25, -2]];
  if (j < 8) st.part((L) => { st.limb(L, [16, -6], [28, -3 - (7 - j) * 0], 2.4, 1.7, FLESH, { belly: 0.2 }); hand(st, L, { w: [28, -3], u: [1, 0.1] }, false, j === 6); }, { sep: FLESH[0] });   // one arm out from under it, still
  if (j === 6) st.part((L) => { for (const dx of [0, 7]) { muscle(st, L, [-8 + dx, -9], [-21 + dx, -5], 4.4, 3, dx ? FLESH : FLESHF, { bands: 1 }); muscle(st, L, [-21 + dx, -5], [-10 + dx, -2], 3, 1.8, dx ? FLESH : FLESHF); knob(st, L, [-21 + dx, -5], !dx); } }, { sep: FLESH[0] });   // its legs folded under it, going
  loose(st, C, [6 + lump * 0.6, 6 + lump, 6 + lump, 5 + lump * 0.4, 3], { dark: [2, 2, 1, 0][j - 6] });   // still the dark of its back as it sags; it pales as it flattens
  if (j < 9) st.part((L) => { for (const x of j < 8 ? [-2, 5] : [1]) { const q = st.P([x, -5 - lump]).map(R); L.rect(q[0], q[1] - 3, 2, 4, BONE[3]); L.rect(q[0], q[1] - 3, 1, 2, BONE[4]); } });   // a rib or two still holds it up
  const eye = mask(st, [13, -7 - (j === 6 ? 6 : j === 7 ? 2 : 0)], { dead: j >= 8 });
  moon(st.frame.img);
  return st.done({ body: [-22, -8 - lump, 40, 8 + lump], anch: { tail: [-25, -3], hind: [-19, -2], pawA: [10, -2], pawB: [8, -2], eye, maw: [26, -4] }, keep });
}

export function draw(k, f, prev) {
  const st = stage(k, f), name = f.name, j = f.j;
  if (name === 'death' && !f.second && j >= 6) return heap(st, j);
  const p = poseOf(f), sk = solve(p), hN = sk.aN.w;
  let cr = null, carry = null, tip = null;
  if (name === 'pelt' && !f.second && typeof p.pelt === 'string') cr = p.pelt === 'held' && j === 4 ? CARRY.held2 : CARRY[p.pelt];
  if (f.don === 0) cr = CARRY.catch; if (f.don === 1) cr = CARRY.over;
  if (cr) { carry = cr.pts.map((q) => add(hN, q)); if (cr.head !== 0) carry.reverse(); }   // from its head to its tail
  const fig = figure(st, sk, p, { held: cr ? () => { loose(st, carry, PELTW); tip = mask(st, carry[0], { jaw: cr.jaw, flip: cr.flip }); } : null }), anch = fig.anch;
  if (carry) Object.assign(anch, cloth(carry));
  st.aim(fig.hd.maw);
  // ---- the pelt struck off it, hanging where it stood
  if (f.slough > 0 && f.slough < 5) { const C = SHED[f.slough]; loose(st, C, PELTW); mask(st, C[0], { jaw: f.slough > 2 ? 2 : 1 }); Object.assign(anch, cloth(C)); }
  if (f.slough !== undefined) st.aim([14, -5]);   // where it comes to lie
  // ---- the blows
  const sk0 = prev && prev.name === name ? solve(poseOf(prev)) : sk, back = (q) => at(q, -(f.adv || 0), 0);
  if (name === 'maul') {
    if (j === 6 || j === 7) st.part((L) => { smear(L, sweep(sk.aN.s, back(sk0.aN.tip), sk.aN.tip, j === 6).map(st.P), 9, SMEAR, { side: -1 }); });
    st.hit(mix(mix(sk.aN.w, sk.aF.w, 0.5), sk.aN.e, f.second ? 0.95 : 0.7), at(mix(sk.aN.tip, sk.aF.tip, 0.5), 2, j === 8 ? 4 : 0), 8);
    if (f.second) { cutTo(st, f, { near: 32 }); if (j === 6) st.hit(at(fig.hd.maw, -12, -2), at(fig.hd.maw, -5, -2), 4); }   // (close in it is the skull, over a man who ducks)
    cutTo(st, f, { top: -62, near: f.second ? 24 : 28, far: 71 });   // (raked down from overhead, but a jump clears it: the claws bite from his brow to his knees)
    if (j < 6) st.aim(sk.aN.tip);
  } else if (name === 'bound') {
    if (j === 6 || j === 7) st.part((L) => { const q = mix(sk.aN.tip, sk.aF.tip, 0.5); smear(L, [at(q, -44, j === 6 ? 12 : -6), at(q, -30, j === 6 ? 7 : -5), at(q, -15, j === 6 ? 2 : -3), at(q, -1, 0)].map(st.P), 10, SMEAR, { side: -1 }); });
    st.hit(at(fig.hd.maw, -19, 2), at(sk.aN.tip, 1, 0), 8); cutTo(st, f, { top: -64, low: -10, near: 33, far: 105 });
    if (j < 6) st.aim(fig.hd.eye);
  } else if (name === 'flay') {
    const Lp = LASHES[j]; let pts = null;
    if (Lp) pts = lash(st, Lp.map((q) => add(hN, q)));
    if (j === 6 || j === 7) { const t0 = add(sk0.aN.w, LASHES[j - 1][LASHES[j - 1].length - 1]), t1 = pts[pts.length - 1]; st.part((L) => { smear(L, sweep(sk.aN.s, back(t0), t1, j === 6, 18).map(st.P), 7, LASH, { side: -1 }); }); }
    if (pts && f.live) st.hit(pts[min(pts.length - 1, 5)], pts[pts.length - 1], 5); else st.aim(pts ? (j < 6 ? hN : pts[pts.length - 1]) : hN);
  } else if (name === 'pelt') st.aim(j < 6 && tip ? tip : at(hN, 14, 4));
  moon(st.frame.img);
  const dk = name === 'death' && f.second && j >= 6 ? [0.28, 0.52, 0.78, 1][j - 6] : 0;
  return st.done({ body: bodyOf(sk), anch, keep, crumbleK: dk, cell: 7, spread: 22 });
}

// ---------------------------------------------------------------- what it throws and calls up
export function props(atlas, k) {
  // (the stage tints the lit side of the outline: the pack brings a body's frames back to the palette, a prop's are brought back here)
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0) => { const st = stage(k, { live: 0 }); paint(st); moon(st.frame.img); const d = st.done({ keep }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  // the pelt in the air: the mask first, its jaw snapping, the skin rippling behind it, its legs and tail streaming
  const fly = (i) => (st) => {
    const ph = i * 1.57, wv = (n) => sin(ph - n * 0.95) * 3, y = -40, C = [[-8, y + wv(0) * 0.4], [-18, y + wv(1)], [-29, y + wv(2)], [-40, y + wv(3)]];
    st.part((L) => { for (const [n, dx, lg] of [[1, 3, 9], [1, -2, 8], [3, 2, 9], [3, -3, 8]]) st.limb(L, at(C[n], dx, 2), at(C[n], dx - 5 - (i & 1) * 2, 2 + lg + wv(n + 1) * 0.5), 2, 1.3, dx < 0 ? dim(FUR, 1) : FUR, { belly: 0, bevel: 1.2, base: 0.5 }); st.limb(L, C[3], at(C[3], -12, 2 + wv(4)), 2.4, 1, FUR, { belly: 0.3, bevel: 1.4, base: 0.56 }); });
    loose(st, C, [8, 11, 10, 5]); mask(st, at(C[0], 0, 0), { jaw: [0, 2, 3, 1][i] });
  };
  for (let i = 0; i < 4; i++) frame('pelt' + i, fly(i), -40);
  for (let i = 0; i < 3; i++) frame('shot' + i, fly(i), -40);
  // the empty skin on the ground: it lies (husk0: its light out), wakes (husk1), and crawls, a hump running down it
  const crawl = (i, dead) => (st) => {
    const hump = (n) => 2.5 + max(0, sin(i * 1.57 - n * 1.3)) * 4.5, C = [[2, -3 - hump(0) * 0.4], [-8, -3 - hump(1) * 0.5], [-19, -3 - hump(2) * 0.5], [-30, -3 - hump(3) * 0.3], [-38, -2]];
    st.part((L) => { st.limb(L, C[4], at(C[4], -9, 1 - (i & 1)), 2, 1, FUR, { belly: 0.2, bevel: 1.2, base: 0.5 }); });
    loose(st, C, [6 + hump(0), 6 + hump(1), 6 + hump(2), 5 + hump(3) * 0.6, 3]); mask(st, [1, -7 - (dead ? 0 : hump(0) * 0.3)], { dead, jaw: dead ? undefined : i & 1 });
  };
  frame('husk0', crawl(3, true), -5); for (let i = 0; i < 4; i++) frame('husk' + (i + 1), crawl(i, false), -5);
  // what the howl wakes: a skin of an old kill up out of the earth, its muzzle to the sky: it gapes, snaps, and is gone
  // under again (the floor cuts it off: these frames stand on the ground line)
  const bite = (dy, gape, clods) => (st) => {
    const H = HOOD.up, q = [-9, dy], hinge = at(q, H.jaw[0] - H.neck[0] + gape, H.jaw[1] - H.neck[1] + gape);
    loose(st, [at(q, 2, -2), at(q, 1, 9), at(q, 2, 20), at(q, 2, 30)], [13, 15, 16, 16]);
    st.part((L) => {
      if (gape) L.poly([st.P(at(q, 2, -2)), st.P(at(q, 9, -16)), st.P(at(hinge, 8, -6)), st.P(at(hinge, 1, 2))], MAR[0]);
      if (gape > 2) L.poly([st.P(at(hinge, 1, -1)), st.P(at(hinge, 5, -7)), st.P(at(hinge, 7, -6)), st.P(at(hinge, 3, 0))], BLOOD[2]);
      st.stamp(L, PELTJAWUP, [0, 7], hinge); st.stamp(L, H.img, H.neck, q);
    }, { sep: FUR[0] });
    st.part((L) => { for (const [x, y, w] of clods) { const c = st.P([x, y]).map(R); L.rect(c[0], c[1] - 2, w, 3, ENV.earth[3]); L.rect(c[0], c[1] - 2, w - 1, 1, ENV.earth[5]); L.rect(c[0] + 1, c[1] - 1, w - 1, 1, ENV.earth[4]); } });
  };
  frame('bite0', bite(10, 1, [[-13, -1, 4], [7, -1, 5], [-4, -5, 3], [12, -7, 3]]));
  frame('bite1', bite(-4, 4, [[-16, -1, 5], [10, -1, 5], [-19, -9, 3], [16, -12, 3]]));
  frame('bite2', bite(-12, 0, [[-15, -1, 5], [9, -1, 5]]));
  frame('bite3', bite(4, 0, [[-12, -1, 4], [7, -1, 5]]));
}

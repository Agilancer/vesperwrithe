// The Powder Penitent (Black Procession 23, the Barracks). A gunner who blew his own crew apart, and carries the gun
// that did it as another man would carry a cross: the short bronze cannon lies over his nape, his arms are stretched
// along it, the burnt stump of the one lashed to the breech, the hand of the other shackled to the barrel. The powder
// keg hangs in chains from the breech like a censer, its slow-match alight. A tall crimson penitent's hood, blown open
// on the near side, shows what the blast left of his face. A goat-hair shirt, bandaged shanks, bare feet. He sinks
// under the weight, and heaves it up again. Faces right, soles on y = 0. Head, hood, hands and feet are hand-pixelled
// grids; the gun and the keg are rigid parts in their own frames; nothing is turned or scaled as a bitmap. The burnt
// rag of the hood, the beads of musket balls and the shackle's loose chain are runtime cloth
// (src/foes/procession_arts/p23.js): draw() only says where they hang.
import { stage, joint, sculpt, lathe, engrave, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, Img, clamp, lerp, hash, smear, R, sin, cos, abs, min, max, floor, PAL, LIGHT } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_GARRISON: G, FOES_DEAD: D, BOSSES_1: B1, BOSSES_3: B3, PHOBOS: PH, ENV, ARMS } = PAL;
const RED = PH.blood, BRZ = ENV.bronze, VERD = ENV.verdigris, HEMP = D.hemp, GILT = B3.brass, SKIN = D.skin, BURN = B1.meat, CHAR = PH.char, ASH = PH.ash, SMOKE = PH.grey, DUST = PAL.PACK.dun.slice(2), SMEAR = [ENV.bronze[3], ENV.bronze[5], B3.brass[5], B3.brass[6]], FIRE = ENV.flame, STEEL = ENV.iron, WOOD = ENV.wood, HAIR = B3.wool, LINEN = D.parch, ROPE = PH.rope, BONE = D.bone;
const KEEP = new Set([...FIRE, PH.ember[4], PH.ember[5], ENV.iron[0], D.bone[4], D.bone[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
const PX = {
  1: RED[0], 2: RED[1], 3: RED[2], 4: RED[3], 5: RED[4], 6: RED[5],
  k: CHAR[0], K: CHAR[2], q: CHAR[3], e: PH.ember[4], E: FIRE[2], Y: FIRE[3], W: FIRE[5],
  a: BURN[0], b: BURN[1], c: BURN[2], d: BURN[3], f: BURN[4], g: BURN[5],
  T: BONE[5], t: BONE[4], u: BONE[3], v: BONE[2],
  m: SKIN[1], n: SKIN[2], o: SKIN[3], p: SKIN[4], P: SKIN[5],
  l: LINEN[1], L: LINEN[2], x: LINEN[3], X: LINEN[4],
  s: STEEL[2], S: STEEL[4], Z: STEEL[5],
};
const FAR = { ...PX, m: SKIN[0], n: SKIN[1], o: SKIN[2], p: SKIN[2], P: SKIN[3], l: LINEN[0], L: LINEN[1], x: LINEN[1], X: LINEN[2] };
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));

// the head in the wreck of its hood: the point of it burnt and broken over, bites blown out of its front edge, then the
// face in the hole: one eye glaring, the other burnt shut, the lips closed on one side and burnt off the teeth on the
// other. pivot: the base of the skull; eye; rag: the hem at the nape
const HEAD_PX = { pivot: [9, 32], eye: [12, 25], rag: [3, 37], px: `
    ..kK..................
    .kKqKk................
    .KqkKqK...............
    ..k.kKqqk.............
    .....KqeqK............
    .....KqqKEk...........
    ......qKqqKk..........
    ......q3qK3K..........
    ......43q43kk.........
    ......5443q32.........
    ......65443332........
    .....654434kK2........
    .....65544kk33........
    .....655443k3332......
    .....65445433k........
    .....6554443kK........
    .....65444344q3.......
    ....655443444332......
    ....65544333433kq.....
    ....654444333433k.....
    ...6554443q2Kq3322....
    ...654443qeqbcdq322...
    ...654432ebcdffdbq32..
    ..65443qebcdfffffda32.
    ..65432ebcdaaaadfddf2.
    ..6543q3cdaWYYacdkkd2.
    ..6543k3cdcaaacfkkkf2.
    ..65432bcdfdccbfckdd2.
    ..6543eqbcdfdcaakcfd2.
    ..65443qbbcdcaaaacbq2.
    ..654432eabcbTaTaTq2..
    ..654443qabaaTaTaT32..
    ..654433q3aacdaaaaq...
    ..6554433k2bcddcbq2...
    .655444333q3bcccbq2...
    .6554443433k3qbq332...
    .654444333.23qk3332...
    65554443.3.2333k3.22..
    .5544.33...333..3.2...
    .54...4k....3k...k....
    ..k....k.....k........` };
// ... his jaw dropped, for a groan or a blow; and his face thrown back to the sky, bawling
const GROAN = { 31: '..654443qabaaaaaaa32..', 32: '..654433q3aaaaaaaaq...', 33: '..6554433k2baTaTabq...', 34: '.655444333q3bcddcbq...', 35: '.6554443433k3bccbq2...' };
const BACK = {
  21: '...654443qbcdffbq322..', 22: '...65443qcdaaafdkkd2..', 23: '..65443qbcaWYYcfkkkd2.', 24: '..65432ebcdaaacfckddf2', 25: '..6543q3cdfdccaacddf2.', 26: '..6543k3cdfdcaaaacfd2.', 27: '..65432bcdfcbTaTaTcq2.',
  28: '..6543eqbcdcaaaaaaaq2.', 29: '..65443qbccbaaaaaaq32.', 30: '..654432ebcdbaTaTaq2..', 31: '..654443qabcddccbb32..', 32: '..654433q3abccddcbq...', 33: '..6554433k2abbccbq2...', 34: '.655444333q3aabbbq2...' };
const face = (o) => grid(rows(HEAD_PX.px).map((r, i) => o[i] || r), PX), HEAD = { ...HEAD_PX, img: face({}), open: face(GROAN), back: face(BACK) };
// a powder horn: bone, brass at its mouth. pivot: where its thong holds it
const HORN = grid(rows(`
    .yZ...
    yzZz..
    .KqN..
    .KqNM.
    .KKqNM
    ..KqNM
    ..KKqN
    ...KqN
    ....Kq
    ....yz`), { ...PX, y: GILT[2], z: GILT[4], Z: GILT[5], N: PH.leather[4], M: PH.leather[5], q: PH.leather[2], K: PH.leather[1] });
// the far hand closed round the barrel from below: four knuckles on its near side. pivot: under the middle of them
const GRASP = grid(rows(`
    PoPoPn.
    popopon
    nonnonn
    mnonom.`), { ...PX, P: SKIN[4], p: SKIN[3] });
// ... and closed on nothing much: a fist
const FIST = grid(rows(`
    .oPp.
    noPop
    nopon
    mnoom
    .mnm.`), { ...PX, P: SKIN[4], p: SKIN[3] });

// bare feet. flat: planted; toe: the heel up; air: hanging; tuck: behind a knee that is down. pivot: at the ankle
const FEET_PX = {
  flat: { pivot: [4, 1], px: `
    .nopp.......
    .nooppo.....
    nnooopppo...
    nmnooooppPpo
    mmnnnnooopPp
    .mm..mmnmnmn` },
  toe: { pivot: [2, 1], px: `
    .nop.....
    .noop....
    nnoopo...
    mnnoopo..
    .mnnoopp.
    ..mmnoopP
    ....mmnmn` },
  air: { pivot: [2, 1], px: `
    .nop...
    nnoop..
    nnoopo.
    .mnoop.
    ..mnoop
    ...mnop
    ....mnP` },
  tuck: { pivot: [4, 1], px: `
    ..noop
    .nnoop
    nnnoo.
    mnno..
    mnm...` },
};
const FEET = mk(FEET_PX, PX), FEETF = mk(FEET_PX, FAR);

// ---------------------------------------------------------------- the clips
export const plan = {
  classes: { powder: 'heavy' },
  distances: { powder: 0 },
  clips(make) {
    make('yoke', 9, [2, 2, 6, 7, 8, 5, 4, 8, 8], (j) => ({ yoke: j }));    // the gun hauled across him: a blow rings off it
  },
};
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3], DRAG = [0, 0, 0, 0, 0, 1, 1, 0];
const TH = 15.5, SK = 15, UA = 11, FA = 12, LB = 11, CG = 14, FN = -13, FF = 10;   // thigh, shank, upper arm, forearm, loin, ribs; where his feet stand

// hx, hy: the hip; ll, cl: how far the loins and the ribs lean (their difference is the bow of his back); gun: the
// barrel's rig angle; gd: how far the gun is off his nape; gc: its middle, when it is off him; keg: the angle the keg
// hangs at; kat: [x, y, angle] when it does not hang; tilt: the head's lean (px a row); tip: the hood's point lags (px);
// fN, fF: [x, lift, how the foot is held]; kneel: the near knee is down; hF: the far hand, when it is not on the barrel
// (hs: where on the barrel it is); sk: the skirt's sway
const STAND = { hx: -8, hy: -27.5, ll: 10, cl: 50, gun: 96, gd: [0, 0], keg: 0, tilt: 0, tip: 0, fN: [FN, 0], fF: [FF, 0], sk: 0, hs: 24 };
const MOVES = {
  // down on a knee, the muzzle brought down level over his shoulder, the head laid along it; the shot throws him on his heels
  cannon: {
    hx: [-8, -8, -10, -11, -11, -11, -16, -18, -19, -17, -13, -10, -8, -8], hy: [-26, -22, -16, -14, -13, -13, -16, -25, -26, -24, -23, -25, -27, -27.5],
    ll: [10, 16, 24, 30, 30, 32, 12, -16, -22, -12, 8, 16, 12, 10], cl: [52, 58, 66, 70, 72, 76, 48, 6, -2, 14, 48, 60, 54, 50],
    gun: [96, 90, 84, 78, 78, 81, 90, 117, 126, 114, 93, 84, 90, 96], gd: [[0, 0], [2, 1], [6, 2], [10, 3], [10, 3], [11, 3], [-4, 1], [-4, 0], [-3, 1], [-2, 1], [0, 1], [0, 0], [0, 0], [0, 0]],
    sway: [0, 0, 2, -3, 3, 1, -4, -3, 2, 1, -1, 0, 0, 0], keg: [0, 6, -9, 3, -3, -6, 12, 42, 24, 0, -24, -15, 6, 3], tilt: [0, 0.14, 0.3, 0.42, 0.44, 0.5, 0, -0.3, -0.4, -0.25, 0.1, 0.24, 0.1, 0], tip: [0, 0, -1, -1, 0, 0, -3, 5, -2, -3, -1, 1, 1, 0],
    kneel: [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], fN: [[-13, 0], [-15, 0, 'toe'], [-22, 0], [-22, 0], [-22, 0], [-22, 0], [-20, 0, 'toe'], [-24, 0], [-27, 0], [-25, 0], [-19, 2, 'toe'], [-14, 0], [-13, 0], [-13, 0]],
    fF: [[10, 0], [12, 0], [15, 0], [16, 0], [16, 0], [16, 0], [16, 0], [12, 6, 'air'], [10, 9, 'air'], [8, 0], [9, 0], [10, 0], [10, 0], [10, 0]], sk: [0, 0, 1, 1, 1, 1, 3, 5, 3, 0, -2, -1, 0, 0],
  },
  // the breech grounded behind him, the muzzle up before his face, a sack of shot shaken into it; then all of it heaved down
  grape: {
    hx: [-8, -7, -6, -6, -6, -7, -12, -16, -17, -14, -10, -8, -8, -8], hy: [-26, -24, -21, -21, -22, -21, -21, -24, -23, -20, -21, -28, -25, -27.5],
    ll: [10, 8, 4, 2, 2, 8, -2, -14, -12, 6, 14, 6, 14, 10], cl: [46, 46, 48, 48, 50, 54, 38, 18, 22, 46, 58, 42, 56, 50],
    gun: [99, 111, 117, 120, 120, 114, 114, 120, 117, 117, 111, 99, 90, 96], butt: [0, [-33, -20], [-29, -8], [-29, -10], [-29, -9], [-30, -9], [-34, -9], [-37, -11], [-37, -9], [-36, -12], [-34, -24], 0, 0, 0], gd: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, -3], [0, 1], [0, 0]],
    keg: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -30, 18, 3], kat: [0, [-43, -32, 9], [-46, -24.5, 0], [-46, -24.5, 0], [-46, -24.5, 0], [-46, -24.5, 0], [-48, -25.5, -6], [-49, -24.5, 0], [-49, -24.5, 0], [-49, -25, 0], [-47, -30, -12], 0, 0, 0],
    tilt: [0, -0.1, -0.22, -0.32, -0.28, 0.1, -0.1, -0.34, -0.26, 0.1, 0.2, -0.1, 0.2, 0], tip: [0, 0, -1, 0, 1, -2, 2, 3, -2, -2, -1, 2, -1, 0],
    hF: [0, [20, -40], [26, -55], [27, -58], [28, -56], 0, 0, 0, 0, 0, 0, 0, 0, 0], sack: [0, 1, 1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    fN: [[-13, 0], [-14, 0], [-16, 0], [-16, 0], [-16, 0], [-16, 0], [-19, 0], [-24, 0], [-25, 0], [-22, 0], [-17, 2, 'toe'], [-13, 0], [-13, 0], [-13, 0]],
    fF: [[10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [10, 0], [9, 0, 'toe'], [6, 5, 'air'], [4, 0], [5, 0], [8, 0], [10, 0], [10, 0], [10, 0]], sk: [0, 0, 0, 0, 0, 0, 3, 5, 2, -1, -1, 1, 0, 0],
  },
  // the gun flung over his head to point behind him, the breech for a ram, himself coiled under it: and the shot throws him
  recoil: {
    hx: [-8, -8, -9, -13, -14, -11, -9, -8, -6, -5, -6, -7, -8, -8], hy: [-25, -23, -20, -19, -18, -25, -31, -29, -23, -20, -23, -26, -27, -27.5],
    ll: [14, 0, 6, 26, 30, 36, 54, 56, 42, 28, 16, 8, 10, 10], cl: [54, 26, 34, 62, 66, 72, 84, 82, 70, 62, 48, 38, 48, 50],
    gun: [93, 138, 216, 285, 288, 285, 276, 276, 282, 288, 246, 162, 108, 96], gd: [[0, 0], [-3, -2], [-1, -3], [9, 0], [9, 0], [9, 0], [2, 0], [2, 0], [2, 1], [4, 1], [0, -3], [-3, -3], [0, 0], [0, 0]],
    keg: [6, -33, -60, 24, 0, -12, -42, -36, 12, 33, 48, 60, -30, 6], tilt: [0.1, -0.2, -0.1, 0.24, 0.24, 0.3, 0.34, 0.3, 0.2, 0.3, 0, -0.2, 0, 0], tip: [0, -2, 2, 3, 1, -2, -6, -6, -2, 3, 1, 0, 1, 0],
    hs: [24, 18, 10, 14, 14, 16, 18, 18, 16, 14, 10, 18, 24, 24],
    fN: [[-13, 0], [-13, 0], [-15, 0], [-20, 0, 'toe'], [-20, 0, 'toe'], [-26, 0, 'toe'], [-29, 9, 'air'], [-24, 10, 'air'], [-14, 5, 'air'], [-13, 0, 'toe'], [-13, 0], [-13, 0], [-13, 0], [-13, 0]],
    fF: [[10, 0], [10, 0], [10, 0], [8, 0], [8, 0], [0, 0, 'toe'], [-14, 12, 'air'], [6, 10, 'air'], [17, 0], [16, 0], [13, 0], [11, 0], [10, 0], [10, 0]], sk: [0, 1, 0, 0, 0, -3, -7, -7, -3, 2, 2, 0, 0, 0],
  },
  // the keg swung round before him and upended: powder poured in a line along the floor; its own slow-match lights it
  powder: {
    hx: [-8, -8, -7, -5, -5, -7, -10, -13, -13, -12, -10, -9, -8, -8], hy: [-26, -25, -20, -15, -14.5, -19, -24, -26, -27, -27, -26, -26, -27, -27.5],
    ll: [8, 10, 22, 34, 36, 26, 4, -8, -8, -2, 6, 10, 10, 10], cl: [46, 50, 60, 62, 64, 58, 40, 22, 22, 32, 44, 50, 52, 50],
    gun: [102, 99, 78, 57, 57, 75, 99, 108, 108, 105, 99, 93, 93, 96], gd: [[0, 0], [0, 0], [-5, -3], [-11, -7], [-11, -7], [-5, -3], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    keg: [-24, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -36, 15, 3], kat: [0, [-8, -36, 18], [26, -36, 72], [67, -20, 250], [68, -19, 253], [57, -34, 222], [30, -42, 66], [21, -42, 30], [20, -41, 21], [16, -40, 24], [-4, -36, 3], 0, 0, 0],
    hF: [0, [-2, -30], [27, -34], [42, -31], [43, -30], [38, -40], [28, -39], [22, -38], [21, -37], [17, -36], [2, -32], 0, 0, 0], kneel: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    tilt: [0, 0, 0.2, 0.36, 0.4, 0.2, -0.1, -0.34, -0.34, -0.2, 0, 0.1, 0, 0], tip: [0, -1, -3, 0, 1, 2, 3, 1, -1, -1, -1, 0, 0, 0], pour: [0, 0, 0, 1, 2, 3, 4, 5, 0, 0, 0, 0, 0, 0],
    fN: [[-13, 0], [-13, 0], [-15, 0, 'toe'], [-18, 0], [-18, 0], [-17, 0, 'toe'], [-18, 0], [-20, 0], [-20, 0], [-18, 0], [-15, 0], [-13, 0], [-13, 0], [-13, 0]],
    fF: [[10, 0], [11, 0], [16, 2, 'toe'], [18, 0], [18, 0], [16, 0], [12, 0], [9, 3, 'toe'], [8, 0], [8, 0], [9, 0], [10, 0], [10, 0], [10, 0]], sk: [0, 0, -1, -2, -2, 1, 3, 3, 1, 0, 0, 0, 0, 0],
  },
};
function poseOf(f) {
  const j = f.j, a = f.a, p = { ...STAND }, K = (v) => v[min(j, v.length - 1)], M = MOVES[f.name];
  p.jaw = ({ cannon: [6, 7, 8, 9], grape: [6, 7, 8], recoil: [1, 5, 6, 7, 8], powder: [7, 8], hurt: [0, 1, 2], death: [0, 1, 2, 3, 4], idle: [6], march: [4, 5], dodge: [2, 3], yoke: [6, 7] }[f.name] || []).includes(j);
  if (M) { for (const q of Object.keys(M)) p[q] = M[q][j]; return p; }
  if (f.walk) {
    // the far foot steps out; the near one, in its iron, is dragged up after it. He drops onto each footfall, and the
    // muzzle dips, the keg swings and the hood nods a beat later
    const pn = j, pf = (j + 4) % 8, s = f.stride;
    p.fN = [-9 + s * STEP[pn], DRAG[pn], DRAG[pn] || pn === 4 ? 'toe' : 'flat']; p.fF = [7 + s * STEP[pf], LIFT[pf], LIFT[pf] ? (pf === 5 ? 'toe' : 'air') : 'flat'];
    p.hx = K([-7, -7, -6, -6, -5, -6, -7, -8]); p.hy = K([-26.5, -26, -27.5, -28.5, -25.5, -25, -27, -28.5]); p.ll = K([12, 14, 12, 10, 18, 20, 14, 10]); p.cl = K([54, 58, 56, 50, 58, 64, 58, 52]);
    p.gun = K([96, 90, 90, 96, 99, 87, 87, 93]); p.keg = K([-6, -15, -3, 12, 3, -21, -9, 12]); p.tip = K([1, 0, -1, -1, 1, 0, -2, -1]); p.tilt = K([0.05, 0.12, 0.08, 0, 0.1, 0.2, 0.12, 0.04]); p.sk = K([1, 0, -1, 0, 1, 0, -2, -1]);
  } else if (f.name === 'idle') {
    // he sinks under it, key by key, then heaves it up; the keg and the hood's point answer a key late
    p.hy += K([0, 0, 1, 1, 2, 1, -1, 0]); p.cl += K([0, 0, 2, 3, 4, 3, -4, -2]); p.ll += K([0, 0, 0, 0, 0, 2, 4, 0]); p.gun = K([96, 96, 96, 93, 93, 96, 99, 96]);
    p.keg = K([6, 0, -3, 0, 0, -3, 9, 12]); p.tip = K([1, 0, 0, 0, -1, 1, -1, 0]); p.tilt = K([0, 0, 0.03, 0.06, 0.06, 0.03, 0, 0]); p.sk = K([0, 0, 0, 0, 0, 0, 1, 1]);
  } else if (f.name === 'hurt') {
    const h = f.hurt; p.hx -= R(5 * h); p.hy += 2 * h; p.ll -= 26 * h; p.cl -= 40 * h; p.gun = 96 + 21 * h; p.gd = [-2 * h, 0]; p.tilt = -0.36 * h; p.keg = 36 * h; p.sk = R(4 * h); p.tip = [2, 3, -1, -2, 0][j];
    p.fN = [[FN - 3, 2, 'toe'], [FN - 7, 0], [FN - 7, 0], [FN - 4, 1, 'toe'], [FN, 0]][j]; p.fF = [[FF, 0], [FF - 1, 3, 'toe'], [FF - 1, 0], [FF, 0], [FF, 0]][j];
  } else if (f.name === 'dodge') {
    // the keg flung out behind him: it takes him with it
    p.hx = K([-7, -9, -13, -15, -14, -11, -9, -8]); p.hy = K([-24, -23, -27, -28, -26, -22, -25, -27.5]); p.ll = K([18, 0, -14, -18, -12, 6, 12, 10]); p.cl = K([60, 34, 16, 12, 24, 50, 56, 50]);
    p.gun = K([90, 105, 114, 117, 111, 93, 90, 96]); p.keg = K([33, -30, -66, -72, -48, 12, 18, 6]); p.tilt = K([0.2, 0, -0.2, -0.3, -0.2, 0.2, 0.15, 0]); p.tip = K([0, 3, 4, 3, 1, -3, -1, 0]); p.sk = K([-1, 2, 5, 6, 4, -2, -1, 0]);
    p.fN = K([[-13, 0], [-15, 0], [-20, 4, 'air'], [-21, 6, 'air'], [-20, 2, 'toe'], [-17, 0], [-15, 0], [-13, 0]]); p.fF = K([[10, 0], [9, 0, 'toe'], [5, 7, 'air'], [4, 9, 'air'], [6, 5, 'air'], [8, 0], [9, 0], [10, 0]]);
  } else if (f.yoke !== undefined) {
    // the gun hauled off his neck and set slantwise before him, himself small behind it; then it falls back on him
    p.hx = K([-9, -11, -13, -13, -13, -12, -9, -9, -8]); p.hy = K([-25, -23, -19, -20, -19, -21, -23, -22, -26]); p.ll = K([6, 4, 4, 4, 6, 10, 18, 22, 14]); p.cl = K([44, 44, 48, 48, 50, 54, 64, 66, 56]);
    p.gun = K([108, 135, 150, 150, 150, 144, 117, 87, 93]); p.gd = K([[4, 1], [16, 9], [24, 17], [24, 14], [23, 16], [28, 10], [12, 5], [2, 1], [0, 0]]); p.front = j > 0 && j < 6; p.kat = K([0, [-28, -28, -12], [-30, -24.5, 0], [-30, -24.5, 0], [-30, -24.5, 0], [-30, -24.5, 0], 0, 0, 0]);
    p.keg = K([-24, -33, 0, 0, 0, -12, -36, 21, 6]); p.tilt = K([0, 0.05, 0.1, 0.1, 0.14, 0.16, 0.3, 0.3, 0.12]); p.tip = K([1, -1, -1, 0, 0, 0, -3, 2, 0]);
    p.fN = K([[-14, 0], [-17, 0], [-20, 0], [-20, 0], [-20, 0], [-20, 0, 'toe'], [-17, 1, 'toe'], [-14, 0], [-13, 0]]); p.fF = K([[9, 0], [6, 0], [5, 0], [5, 0], [5, 0], [7, 0], [10, 0], [11, 0], [10, 0]]);
  } else if (f.name === 'death') {
    p.hx = K([-10, -12, -11, -9, -7]); p.hy = K([-26, -23, -20, -18, -18]); p.ll = K([-4, -8, 4, 24, 50]); p.cl = K([24, 18, 38, 64, 98]);
    p.gun = K([108, 117, 105, 84, 66]); p.gd = K([[-2, 0], [-4, 1], [1, 1], [5, 3], [0, 0]]); if (j === 4) p.gc = [15, -23]; p.hs = K([24, 22, 22, 20, 18]);
    p.keg = K([30, 36, 12, -21, 0]); if (j === 4) p.kat = [-36, -30, -40]; p.snapped = j >= 4; p.tilt = K([-0.28, -0.36, -0.16, 0.18, 0.6]); p.tip = K([3, 0, -3, -6, -3]); p.sk = K([3, 3, 0, -4, -4]);
    p.fN = K([[-16, 0], [-18, 0], [-17, 0, 'toe'], [-19, 0, 'toe'], [-23, 0, 'toe']]); p.fF = K([[9, 3, 'toe'], [10, 0], [9, 0], [4, 0, 'toe'], [-4, 0, 'toe']]);
  }
  return p;
}
function solve(st, p) {
  const hip = [p.hx, p.hy], md = add(hip, dir(180 - p.ll), LB), sh = add(md, dir(180 - p.cl), CG);
  const rest = p.butt ? add(p.butt, dir(p.gun), 34) : p.gc || at(sh, -5 + p.gd[0], -8 + p.gd[1]), Jg = joint(st.P(rest), p.gun, 3), dn = Jg.n[1] >= 0 ? 1 : -1;
  const w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], g = (s, t) => w(Jg.at(s, t * dn));
  const leg = ([x, up, mode = 'flat'], dx, down) => {
    const h = at(hip, dx, 1); if (down) return { h, k: [hip[0] + 6, -4], a: [hip[0] - 9, -5], mode: 'tuck' };
    const an = [x, -up - (mode === 'flat' ? 6 : 7)], q = ikp(h, an, TH, SK, -1); return { h, k: q.mid, a: q.end, mode };
  };
  const arm = (s, t, l2, b) => { const q = ikp(s, t, UA, l2, b); return { s, e: q.mid, w: q.end }; };
  return { hip, md, sh, Jg, dn, g, w, nk: at(sh, 7, -1), lN: leg(p.fN, -1, p.kneel), lF: leg(p.fF, 3), aN: arm(at(sh, -6, 2), g(-25, 2.5), 14, dn), aF: arm(at(sh, 4, 2), p.hF || g(p.hs, 7), FA, 1) };
}

// ---------------------------------------------------------------- the parts
// a turned bronze or wooden round seen from the side: hard bands across it, the glint a third of the way down
const turned = (J, hw, o = {}) => { const lit = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1; return (x, y, v, d) => { const [s, t] = J.st(x, y), q = (t / (hw(s) || 1)) * lit; let b = q > 0.8 ? 0.66 : q > 0.46 ? 0.93 : q > 0.12 ? 0.72 : q > -0.28 ? 0.54 : q > -0.62 ? 0.36 : q > -0.86 ? 0.2 : 0.3; if (o.fn) b = o.fn(s, q, b); return b; }; };
const GUN = [[-27, 9], [-25, 10], [-9, 9.4], [-8, 8.4], [9, 8], [10, 7.2], [28, 6.2], [31, 6.6], [35, 9], [38, 8.6]];
const halfW = (P) => (s) => { if (s <= P[0][0]) return P[0][1]; for (let i = 0; i + 1 < P.length; i++) if (s <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (s - P[i][0]) / (P[i + 1][0] - P[i][0] || 1)); return P[P.length - 1][1]; };
const gunW = halfW(GUN);
function gun(st, J) {
  st.part((L) => {
    sculpt(L, J.pts(lathe([[-34, 2.2], [-32, 3.6], [-29.5, 3], [-27, 2.2]])), BRZ, { bevel: 2, base: 0.55, spec: true });                          // the cascabel
    // the barrel: cast bronze, black with old fire toward its mouth, green where the wet has stood under its rings
    sculpt(L, J.pts(lathe(GUN)), BRZ, { bevel: 1, fn: turned(J, gunW, { fn: (s, q, b) => {
      const soot = s - 24 + q * 3 + floor(q * 3) % 2 * 3; if (soot > 0) b -= 0.2; if (soot > 7) b -= 0.12;
      if (((s > -23 && s < -20) || (s > 11 && s < 14)) && q < -0.1) return { c: VERD[q < -0.6 ? 0 : 1] };
      return b; } }) });
    for (const [s, w, h] of [[-25, 4, 1], [-9, 3, 1], [9, 3, 1], [28, 2, 0.8]]) { const r = gunW(s) + h; sculpt(L, J.pts([[s - w / 2, -r], [s + w / 2, -r], [s + w / 2, r], [s - w / 2, r]]), GILT, { bevel: 1, fn: turned(J, () => r, { fn: (_, q, b) => b - 0.12 }) }); }   // its rings
    // its mouth: a black round in a lit lip
    sculpt(L, J.pts([[35.5, -9.6], [38.5, -8.6], [40, -4], [40, 4], [38.5, 8.6], [35.5, 9.6]]), GILT, { bevel: 1.4, base: 0.5, fn: turned(J, () => 9.4, { fn: (_, q, b) => b - 0.14 }) });
    L.poly(J.pts([[37.6, -5.6], [39.4, -3.4], [39.4, 3.4], [37.6, 5.6], [36, 3.4], [36, -3.4]]), PAL.INK);
  }, { sep: BRZ[0] });
}
// the keg on its two chains (o.at: [x, y, angle] held or fallen; o.loose: off its chains; o.out: its match is dead)
const KEG = [[8, 6], [11, 7.2], [16, 7.8], [21, 7.2], [24, 6]], kegW = halfW(KEG);
function keg(st, sk, p, o = {}) {
  const J0 = sk.Jg, d = sk.dn, J = p.kat ? joint(st.P(p.kat), p.kat[2], 3) : joint(J0.at(-24, 9 * d), p.keg, 3);
  const coal = J.at(3, 18);
  st.part((L) => {
    // the slow-match: out of the bung, over the back of the keg, its end curling up alight
    const M = [J.at(9, 2), J.at(6, 4), J.at(5, 8), J.at(7, 11), J.at(10, 13), J.at(11, 16), J.at(8, 18), coal]; for (let i = 0; i + 1 < M.length; i++) rope(L, M[i], M[i + 1]);
    if (!o.loose) for (const t of [-4.5, 4.5]) { const b = J.at(8, t), a = o.held ? st.P(sk.aF.w) : J0.at(-24 - t * 0.7 * d, 8 * d), far = len(sub(a, b)); if (p.kat && !o.held && far > 13) { if (t < 0 && far < 42) hang(L, a, b, max(0, min(6, st.P([0, -4])[1] - max(a[1], b[1])))); } else if (far < 42) links(L, a, b); }
    sculpt(L, J.pts(lathe(KEG)), WOOD, { bevel: 1, fn: turned(J, kegW, { fn: (s, q, b) => (abs(((q * 0.96 + 5) * 2.5) % 1) < 0.2 ? b - 0.22 : b - 0.04) }) });
    for (const s of [11, 21]) { const r = kegW(s) + 0.6; sculpt(L, J.pts([[s - 1.2, -r], [s + 1.2, -r], [s + 1.2, r], [s - 1.2, r]]), STEEL, { bevel: 1, fn: turned(J, () => r, { fn: (_, q, b) => max(0.3, b - 0.04) }) }); }
    // a flame daubed on its staves in red lead
    const c = J.at(16, 0).map(R), u = J.u[1] >= 0 ? 1 : -1; L.rect(c[0] - 1, c[1] - 1, 3, 3, RED[4]); L.rect(c[0], u > 0 ? c[1] - 3 : c[1] + 2, 1, 2, RED[4]); L.px(c[0], c[1] + u, RED[2]);
    ember(L, coal.map(R), o.out);
  }, { sep: WOOD[0] });
  return [coal[0] - st.frame.ox, coal[1] - st.frame.oy - 1];
}
const ember = (L, e, out) => { L.rect(e[0] - 1, e[1] - 1, 2, 2, out ? ASH[3] : FIRE[3]); if (!out) { L.px(e[0] - 1, e[1] - 1, FIRE[4]); L.px(e[0], e[1], FIRE[2]); } };
// the keg on its side, seen end on, rolling: its head of planks in a ring of iron, turned by a
function kegEnd(st, q, a, out) {
  const [cx, cy] = st.P(q).map(R); let coal = null;
  st.part((L) => {
    const u = dir(a), m = [cx + u[0] * 6, cy + u[1] * 6], e = [cx + u[0] * 9 - 5, min(cy + u[1] * 9 - 3, st.P([0, -3])[1])]; rope(L, m, e); ember(L, e.map(R), out); coal = e;
    sculpt(L, (M) => M.ellipse(cx, cy, 8, 8, 0xffffffff), STEEL, { bevel: 2, base: 0.5, contrast: 0.5 });
    sculpt(L, (M) => M.ellipse(cx, cy, 6, 6, 0xffffffff), WOOD, { bevel: 1.4, base: 0.62, contrast: 0.4, fn: (x, y, v) => { const t = (x - cx) * u[1] - (y - cy) * u[0]; return ((t + 20.5) % 4) < 1 ? v - 0.34 : v; } });
    const b = [cx + u[0] * 3, cy + u[1] * 3].map(R); L.rect(b[0] - 1, b[1] - 1, 2, 2, WOOD[0]);
  }, { sep: WOOD[0] });
  return out ? null : [coal[0] - st.frame.ox, coal[1] - st.frame.oy - 1];
}
// a length of hemp, two pixels thick, its twist marked
function rope(L, a, b, w = 1) { const n = max(1, Math.ceil(max(abs(b[0] - a[0]), abs(b[1] - a[1])))), v = abs(b[1] - a[1]) > abs(b[0] - a[0]); for (let i = 0; i <= n; i++) { const q = mix(a, b, i / n).map(R), k = i % 3 === 2; L.px(q[0], q[1], HEMP[k ? 3 : 5]); L.px(q[0] + (v ? w : 0), q[1] + (v ? 0 : w), HEMP[k ? 1 : 3]); } }
// iron links: a round one seen face on, one edge on, by turns
function links(L, a, b) {
  const n = max(2, R(len(sub(b, a)) / 3)), q = Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n).map(R)), v = abs(b[1] - a[1]) > abs(b[0] - a[0]);
  q.forEach(([x, y], i) => { if (i & 1) { if (v) { L.rect(x, y - 1, 1, 3, STEEL[5]); L.rect(x + 1, y - 1, 1, 3, STEEL[1]); } else { L.rect(x - 1, y, 3, 1, STEEL[5]); L.rect(x - 1, y + 1, 3, 1, STEEL[1]); } } });
  q.forEach(([x, y], i) => { if (i & 1) return; L.rect(x - 1, y - 1, 3, 3, STEEL[3]); L.rect(x - 1, y - 1, 3, 1, STEEL[5]); L.rect(x + 1, y, 1, 2, STEEL[2]); L.px(x, y, STEEL[0]); });
}
// the same, hanging in a bight between two points
function hang(L, a, b, sag, sway = 0) { const P = []; let q = a, d = 0; P.push(a.map(R)); for (let i = 1; i <= 60; i++) { const t = i / 60, n = [lerp(a[0], b[0], t) + 4 * t * (1 - t) * sway, lerp(a[1], b[1], t) + 4 * t * (1 - t) * sag]; d += len(sub(n, q)); q = n; if (d >= 3) { P.push(n.map(R)); d = 0; } } P.forEach(([x, y], i) => { if (i & 1) { L.rect(x - 1, y - 1, 2, 2, STEEL[1]); L.px(x - 1, y - 1, STEEL[4]); } }); P.forEach(([x, y], i) => { if (i & 1) return; L.rect(x - 1, y - 1, 3, 3, STEEL[3]); L.rect(x - 1, y - 1, 2, 1, STEEL[5]); L.px(x - 1, y, STEEL[4]); L.px(x, y, STEEL[0]); }); }
// a leg. the far one is bare, with old burns on it; the near one bound from the knee, in its iron
function leg(st, Lg, far) {
  const S = far ? dim(SKIN, 2) : SKIN, F = (far ? FEETF : FEET)[Lg.mode];
  st.part((L) => {
    const Jt = joint(st.P(Lg.h), angOf(st.P(Lg.h), st.P(Lg.k)), 3), J = joint(st.P(Lg.k), angOf(st.P(Lg.k), st.P(Lg.a)), 3);
    const burn = (s, t, list) => list.some(([a, b, l, w]) => ((s - a) / l) ** 2 + ((t - b) / w) ** 2 < 1) ? { c: ((s - list[0][0]) + t) % 3 < 1 ? BURN[3] : BURN[2] } : null;
    st.limb(L, Lg.h, Lg.k, 5.6, 3.6, S, { belly: 0.18, at: 0.36, bevel: 2.6, base: far ? 0.62 : 0.55, contrast: 0.56, fn: (x, y, v) => { const [s, t] = Jt.st(x, y); return (far && burn(s, t, [[9, 1, 2.6, 1.7]])) || (s > 4 && s < 13 && t > -0.5 && t < 0.6 ? v - 0.2 : v); } });
    if (far) st.limb(L, Lg.k, Lg.a, 3.5, 2.2, S, { belly: 0.42, at: 0.28, bevel: 2.2, base: 0.62, contrast: 0.56, fn: (x, y, v) => { const [s, t] = J.st(x, y); return burn(s, t, [[5, -1.4, 2.2, 1.4], [10, 1, 1.8, 1.3]]) || v; } });
    else st.limb(L, Lg.k, Lg.a, 3.5, 2.2, LINEN, { belly: 0.46, at: 0.28, bevel: 2.2, base: 0.6, fn: (x, y, v) => { const [s, t] = J.st(x, y), u = (s + t * 0.7 + 20) % 4; if (s > 5.4 && s < 8.6 && t < 1.6 && t > -2 && u >= 1) return { c: RED[3] }; return u < 1 ? v - 0.45 : u < 2 ? v + 0.1 : v; } });
    const kn = st.P(Lg.k).map(R); L.rect(kn[0] - 1, kn[1] - 1, 3, 2, S[4]); L.rect(kn[0] - 1, kn[1] + 1, 3, 1, S[2]);
    st.stamp(L, F.img, F.pivot, Lg.a);
    if (!far) { const c = J.at(13.6, 0).map(R); L.rect(c[0] - 3, c[1] - 1, 6, 3, STEEL[3]); L.rect(c[0] - 3, c[1] - 1, 4, 1, STEEL[5]); L.rect(c[0] - 2, c[1] + 1, 5, 1, STEEL[1]); }
  }, { sep: S[0] });
}
// goat hair: pointed locks lying over one another down its fall
const locks = (y, x) => { const c = floor((x + 200) / 5), z = abs((((x + 200) / 5) % 1) - 0.5) * 2, q = (y + (c % 3) * 4 + z * 5) / 11, fr = ((q % 1) + 1) % 1; return fr < 0.14 ? -0.34 : fr < 0.3 ? -0.14 : fr > 0.68 && z < 0.7 ? 0.2 : 0; };
// the bared trunk, bowed under the gun: sunk loins, ribs drawn in, old stripes of the scourge; the goat-hair shirt torn
// down to a rag about his hips, the girdle and the horn
function trunk(st, sk, p) {
  const Jb = joint(st.P(sk.hip), 180 - p.ll, 3), J = joint(st.P(sk.md), 180 - p.cl, 3), H = st.P(sk.hip).map(R), h = (x, y) => [H[0] + x + (y > 4 ? p.sk : 0), H[1] + y];
  const line = (L, M, A, B, c, c2) => { const m = max(1, Math.ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))); for (let q = 0; q <= m; q++) { const x = R(lerp(A[0], B[0], q / m)), y = R(lerp(A[1], B[1], q / m)); if (!M.a(x, y)) continue; L.px(x, y, c); if (c2 !== undefined && M.a(x, y + 1)) L.px(x, y + 1, c2); } };
  st.part((L) => {
    sculpt(L, Jb.pts([[-3, -5.5], [3, -6.4], [8, -6.8], [13, -6], [14, 6], [9, 5.4], [4, 6], [-3, 7]]), SKIN, { bevel: 2.6, base: 0.5, contrast: 0.5 });
    const M = sculpt(L, J.pts([[-4, -4.6], [-1, -6.8], [4, -8.8], [9, -9.4], [14, -7.6], [17, -3], [17, 4], [14.6, 9.4], [9.4, 10.6], [4, 9.4], [0, 6.4], [-4, 4]]), SKIN, { bevel: 3.2, base: 0.52, contrast: 0.52, dome: 0.1 });
    // the ribs: long bows carried round from the spine to the breastbone, a hollow under each
    for (let i = 0; i < 4; i++) for (let t = -6; t < 7.6 - i * 0.5; t += 0.4) { const q = J.at(12.4 - i * 3.3 - 2.6 * sin((clamp((t + 6) / 14) * Math.PI)), t).map(R); if (!M.a(q[0], q[1])) continue; L.px(q[0], q[1], t < -3 || t > 5.6 ? SKIN[3] : t < 1 ? SKIN[4] : SKIN[5]); if (t > -4 && t < 6 && M.a(q[0] - 1, q[1])) L.px(q[0] - 1, q[1], t < 0 ? SKIN[2] : SKIN[1]); }
    line(L, M, J.at(9.4, -7.4), J.at(4, -3.4), RED[3]); line(L, M, J.at(5, -7.6), J.at(0.4, -3.8), RED[3]);                                                                     // the scourge
  }, { sep: SKIN[0] });
  st.part((L) => {
    const a = Jb.at(4, -7), b = Jb.at(2, 0), c = Jb.at(4, 6);
    sculpt(L, [a, b, c, h(7, 0), h(8, 3), h(6, 1), h(4, 5), h(2, 2), h(0, 6), h(-2, 3), h(-5, 8), h(-6, 4), h(-9, 7), h(-8, 0)], HAIR, { bevel: 4, base: 0.48, contrast: 0.42, dome: 0.16, fn: (x, y, v) => v + locks(y - H[1], x - H[0] + (y - H[1]) * 0.3) });
    for (const o of [0, 2]) { rope(L, at(a, 0, o), at(b, 0, o)); rope(L, at(b, 0, o), at(c, 0, o)); }
  }, { sep: HAIR[0] });
  st.part((L) => { const q = Jb.at(3, -1).map(R); L.blit(HORN, q[0] - 1 + R(p.sk * 0.4), q[1]); }, { sep: HAIR[0] });
  return { beads: sk.w(Jb.at(3, 5)) };
}
// the neck and shoulder that carry it: the great muscle squeezed out under the barrel and up its side, the cap of the
// shoulder pressed flat, two cords strained from it into the neck. It is one flesh with the back (no line round it)
function yokeOf(st, sk, p) {
  const q = (x, y) => st.P(at(sk.sh, x, y)), top = p.rests ? 0 : 2;
  if (p.rests) for (let x = -13; x < 8; x++) for (const n of [1, 2]) { const c = q(x, -5 - n + (x < -8 ? 1 : 0)).map(R); dusk(st.frame.img, c[0], c[1], 2); }   // the crease where the bronze lies in it
  st.part((L) => {
    const M = sculpt(L, (m) => { m.poly([q(-12, 1), q(-10.6, -2.4 + top), q(-7, -4 + top), q(-2, -5 + top), q(3, -5.4 + top), q(6, -4), q(6, 3), q(1, 4.4), q(-3, 5.4), q(-7, 6), q(-11, 4.4)], 0xffffffff); }, SKIN, { bevel: 3, base: 0.6, contrast: 0.52 });
    const cord = (a, b, bow) => { for (let i = 0; i <= 14; i++) { const t = i / 14, c = q(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - bow * 4 * t * (1 - t)).map(R); if (M.a(c[0], c[1])) L.px(c[0], c[1], SKIN[2]); if (M.a(c[0], c[1] - 1)) L.px(c[0], c[1] - 1, SKIN[5]); } };
    cord([-7.6, -0.6], [5, -3.2], 0.5); cord([-6, 2.4], [5, 0.6], 0.8);
    for (const [x, y] of [[-4, 6], [-3, 5], [-2, 5], [-2, 4], [-1, 3]]) { const c = q(x, y).map(R); L.px(c[0], c[1], SKIN[1]); }   // the armpit
  });
}
// the near arm laid back along the gun: lean flesh, burnt off at the wrist, the bone showing; hemp round stump and breech
function armN(st, sk, p = {}) {
  const A = sk.aN, J = joint(st.P(A.e), angOf(st.P(A.e), st.P(A.w)), 3), G2 = sk.Jg, d = sk.dn;
  st.part((L) => {
    st.limb(L, A.s, A.e, 4, 2.8, SKIN, { bevel: 2, base: 0.56, belly: 0.24 });
    st.limb(L, A.e, A.w, 3, 2.8, SKIN, { bevel: 1.6, base: 0.54, contrast: 0.6, fn: (x, y, v) => { const [s] = J.st(x, y); return s > 6 ? { c: BURN[clamp(floor(v * 6), 1, 4)] } : v; } });
  }, p.front ? { sep: SKIN[0] } : {});
  // the stump: burnt to a black knob, the bone sawn off flat in the middle of it, the skin in rags round its neck, two embers
  st.part((L) => {
    const c = J.at(13, 0).map(R), P = (x, y, w, h, k) => L.rect(c[0] + x, c[1] + y, w, h, k);
    P(-2, -3, 5, 7, ASH[1]); P(-3, -2, 7, 5, ASH[1]); P(-2, -3, 4, 1, ASH[4]); P(-3, -2, 1, 2, ASH[4]); P(-2, -2, 5, 2, ASH[3]); P(-1, 0, 5, 1, ASH[2]); P(1, 2, 3, 1, ASH[0]);
    const b = J.at(14.8, 0).map(R); L.rect(b[0] - 1, b[1] - 1, 3, 3, BONE[3]); L.rect(b[0] - 1, b[1] - 1, 2, 2, BONE[4]); L.px(b[0] - 1, b[1] - 1, BONE[5]); L.px(b[0] + 1, b[1] + 1, BONE[2]);
    for (const [q, t, l] of [[9.4, -3, 3], [9, 0, 2], [9.4, 3, 3]]) for (let n = 0; n < l; n++) { const e = J.at(q + n, t).map(R); L.px(e[0], e[1], n ? BURN[3] : SKIN[4]); L.px(e[0], e[1] + 1, BURN[2]); }
    const e1 = J.at(11.4, -1.6).map(R), e2 = J.at(12, 2).map(R); L.rect(e1[0], e1[1], 2, 1, FIRE[3]); L.rect(e2[0] - 1, e2[1], 2, 1, FIRE[2]);
  }, { sep: BRZ[0], sepAll: true });
  // three turns of hemp, hauled round the breech and the stump: each bows with the barrel, dark bronze between; one end frays
  st.part((L) => {
    const lit = G2.n[0] * LIGHT[0] + G2.n[1] * LIGHT[1] > 0 ? 1 : -1;
    for (let i = 0; i < 3; i++) { const s0 = -20.5 + i * 4.4, r = gunW(s0) + 1; for (let t = -r; t <= r; t += 0.4) { const q = (t / r) * lit, k = q > 0.35 ? 0 : q > -0.35 ? 1 : 2, tw = (R(t + 20 + i) % 3) === 0 ? 1 : 0, c = G2.at(s0 + 2.6 * Math.sqrt(max(0, 1 - q * q)), t).map(R), up = G2.u[0] > 0 ? 1 : -1; L.px(c[0], c[1], HEMP[5 - k - tw]); L.px(c[0] + up, c[1], HEMP[max(1, 3 - k)]); } }
    const f = G2.at(-11.7, (gunW(-11) + 1) * d).map(R); L.rect(f[0], f[1], 2, 3, HEMP[4]); L.px(f[0] - 1, f[1] + 3, HEMP[4]); L.px(f[0] - 1, f[1] + 4, HEMP[3]); L.px(f[0] + 1, f[1] + 3, HEMP[5]); L.px(f[0] + 2, f[1] + 4, HEMP[4]); L.px(f[0] + 2, f[1] + 5, HEMP[3]);
  }, { sep: BRZ[0] });
}
function armF(st, sk) {
  const A = sk.aF, S = dim(SKIN, 1);
  st.part((L) => { st.limb(L, A.s, A.e, 3.2, 2.4, S, { bevel: 2 }); st.limb(L, A.e, A.w, 2.5, 2, S, { bevel: 1.6 }); }, { sep: SKIN[0] });
}
// ... and its hand: on the barrel over the gun, or free; an iron cuff at the wrist, chained to the ring at the muzzle
function grasp(st, sk, p) {
  const w = st.P(sk.aF.w).map(R), ring = sk.Jg.at(36, 9.6 * sk.dn);
  st.part((L) => {
    const far = len(sub(ring, w)); if (far < 40 && !p.sack) hang(L, at(w, 1, 5), ring, max(0, 15 - far * 0.5), p.sway || 0);
    if (p.hF) L.blit(FIST, w[0] - 2, w[1] - 3); else L.blit(GRASP, w[0] - 3, w[1] - 3, { flipY: false });
    L.rect(w[0] - 3, w[1] + 1, 5, 3, STEEL[3]); L.rect(w[0] - 3, w[1] + 1, 4, 1, STEEL[5]); L.rect(w[0] - 3, w[1] + 3, 5, 1, STEEL[1]);
  }, { sep: BRZ[0] });
}
// a pixel of the gun a few steps into shadow
const DUSK = new Map(); for (const Rp of [GILT, BRZ]) Rp.forEach((c, i) => DUSK.set(c, [Rp, i]));
function dusk(I, x, y, n) { const q = DUSK.get(I.get(x, y)); if (q) I.px(x, y, q[0][max(0, q[1] - n)]); }
// the skirt of the hood where the gun lies on it: it is dragged out over the top of the barrel and hangs down its near
// side, with its shadow on the bronze
function lap(st, sk, I, at0) {
  const J = sk.Jg, d = sk.dn, back = J.u[0] > 0 ? -1 : 1; let s0 = null;
  for (let y = 0; y < I.h && s0 === null; y++) { let a = 0; while (a < I.w && !(I.get(a, y) >>> 24)) a++; if (a >= I.w) continue; const [s, t] = J.st(...at0(a, y)); if (t * d > -gunW(s) - 0.5) s0 = s; }
  if (s0 === null) return;
  const r = gunW(s0), P = (u, v) => J.at(s0 + back * u, (v - r) * d), M = new Img(st.frame.img.w, st.frame.img.h);
  M.poly([P(-4, -2.4), P(1, -2.6), P(5, -2), P(7.6, 0), P(8, 5), P(6.6, 10), P(5.4, 7.6), P(4, 14), P(2.4, 10.6), P(1, 15), P(-4, 15)], 0xffffffff);
  for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) if (!M.a(x, y) && (M.a(x + 1, y) || M.a(x + 2, y) || M.a(x, y - 1) || M.a(x, y - 2) || M.a(x + 1, y - 2))) dusk(st.frame.img, x, y, 3);
  st.part((L) => { const c = P(0, 0); sculpt(L, M, RED, { bevel: 2.4, base: 0.52, contrast: 0.5, fn: (x, y, v, e) => { const [s, t] = J.st(x, y), u = (s - s0) * back, w = t * d + r; if (w > 8.5 && e < 1.2) return { c: CHAR[3] }; const z = (u * 1.1 + w * 0.25 + 30) % 4; return (w < 1.4 ? 0.86 : w < 6 ? 0.66 : 0.5) + (z < 1 ? -0.26 : z > 2.6 ? 0.1 : 0); } }); void c; });
}
// the hooded head, leaning by whole rows: tilt px a row from the skull up, the point of the hood lagging by tip
function head(st, sk, p) {
  const I = p.tilt <= -0.2 && p.jaw ? HEAD.back : p.jaw ? HEAD.open : HEAD.img, [px, py] = HEAD.pivot, blk = (r) => (r < 20 ? r : r < 28 ? 24 : r < 34 ? 31 : 36), off = (r) => R(clamp(p.tilt, -0.45, 0.6) * (py - blk(r)) + (p.tip || 0) * max(0, (15 - r) / 15) ** 1.4), o = st.P(sk.nk).map(R), rel = (q) => at(sk.nk, q[0] - px + off(q[1]), q[1] - py);
  const at0 = (x, y) => [o[0] + x - px + off(y), o[1] + y - py];
  // the hood's shadow on the bronze to either side of it
  for (let y = 0; y < I.h; y++) { let a = -1, b = -1; for (let x = 0; x < I.w; x++) if (I.get(x, y) >>> 24) { if (a < 0) a = x; b = x; } if (a < 0) continue; for (const [x, n] of [[a - 1, 2], [a - 2, 1], [b + 1, 3], [b + 2, 2]]) dusk(st.frame.img, ...at0(x, y), n); }
  if (p.rests) lap(st, sk, I, at0);
  st.part((L) => { for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const c = I.get(x, y); if (c >>> 24) L.px(...at0(x, y), c); } }, { sep: RED[0] });
  return { eye: rel(HEAD.eye), rag: rel(HEAD.rag) };
}

// ---------------------------------------------------------------- fire and smoke, in hard shapes
const scaled = (pts, o, k) => pts.map(([s, t]) => [o[0] + (s - o[0]) * k, o[1] + (t - o[1]) * k]);
const STAR = [[39, -4], [42, -9], [42, -20], [48, -13], [54, -17], [54, -8], [61, 0], [54, 8], [54, 16], [48, 12], [42, 19], [42, 9], [39, 4]];
const FAN = [[39, -5], [41, -11], [40, -25], [46, -16], [53, -20], [52, -9], [59, -5], [55, 1], [59, 8], [52, 10], [53, 19], [46, 15], [40, 24], [41, 11], [39, 5]];
function puff(L, c, r) { sculpt(L, (M) => { M.ellipse(c[0], c[1], r, r * 0.9, 0xffffffff); M.ellipse(c[0] + r * 0.7, c[1] + r * 0.4, r * 0.62, r * 0.55, 0xffffffff); M.ellipse(c[0] - r * 0.6, c[1] + r * 0.5, r * 0.55, r * 0.5, 0xffffffff); }, SMOKE, { bevel: max(2, r * 0.7), base: 0.46, contrast: 0.5 }); }
// where the burst of a move stands: at the muzzle of its first live key, left behind as the shot carries him on
function blast(st, f) { const p = poseOf({ ...f, j: 6 }), s6 = solve(st, p), [x, y] = s6.w(s6.Jg.at(0, 0)); let d = 0; for (let i = 7; i <= f.j; i++) d += R(f.reach * min(1, (i - 4) / 4)) - R(f.reach * min(1, max(0, (i - 5) / 4))); return joint(st.P([x - d, y]), p.gun, 3); }
// n: 0 the burst, 1 it tears apart, 2 smoke
function flash(st, J, n, shape = STAR, s0 = 0) {
  const o = [38 + s0, 0], S = shape.map(([s, t]) => [s + s0, t]);
  st.part((L) => {
    if (n === 0) [[1, 1], [0.8, 2], [0.58, 3], [0.36, 5]].forEach(([k, c]) => L.poly(J.pts(scaled(S, o, k)), FIRE[c]));
    else if (n === 1) {
      for (const [s, t, r] of [[43, -12, 6], [43, 12, 6], [52, -3, 5]]) puff(L, J.at(s + s0, t), r);
      for (const T of [[[37, -5], [45, -9], [52, -13], [48, -5], [57, -1], [50, 3], [53, 10], [45, 7], [37, 5]], [[40, -14], [44, -22], [46, -14]], [[41, 14], [46, 21], [47, 13]]]) [[1, 1], [0.72, 2], [0.46, 3]].forEach(([k, c]) => L.poly(J.pts(scaled(T.map(([s, t]) => [s + s0, t]), [T[0][0] + s0 + 2, (T[0][1] + T[T.length - 1][1]) / 2], k)), FIRE[c]));
    } else { for (const [s, t, r] of [[42, -8, 6], [44, 8, 6], [50, -3, 5]]) puff(L, J.at(s + s0, t), r); for (const T of [[[39, -1], [47, -4], [53, 1], [46, 3]], [[45, -13], [50, -17], [49, -11]]]) { L.poly(J.pts(T.map(([s, t]) => [s + s0, t])), FIRE[0]); L.poly(J.pts(scaled(T.map(([s, t]) => [s + s0, t]), T[0], 0.6)), FIRE[2]); } }
  });
}
// dust thrown up off the floor where so much bronze comes down on it: n 0 the burst, 1 it settles
function dust(st, x, n) { st.part((L) => { for (const [dx, y, w, h] of n ? [[-15, -2, 6, 2], [14, -2, 6, 2], [-19, -4, 2.4, 1.4], [19, -4, 2.4, 1.4]] : [[-10, -3, 7, 3], [9, -3, 7, 3], [-15, -6, 3, 2.2], [14, -7, 3, 2.2], [-6, -7, 2, 1.6]]) { const c = st.P([x + dx, y]); sculpt(L, (M) => { M.ellipse(c[0], c[1], w, h, 0xffffffff); if (w > 4) M.ellipse(c[0] + (dx < 0 ? 2 : -2), c[1] - h * 0.7, w * 0.5, h * 0.7, 0xffffffff); }, DUST, { bevel: 2, base: 0.52, contrast: 0.5 }); } }); }
// the touch-hole spits: a jet of sparks off the top of the breech, n px tall
function vent(st, sk, n) { const v = sk.Jg.at(-22, -10 * sk.dn).map(R), up = [-sk.Jg.n[0] * sk.dn, -sk.Jg.n[1] * sk.dn]; st.part((L) => { for (let i = 0; i < n; i++) { const q = [v[0] + up[0] * i, v[1] + up[1] * i].map(R), w = i < n * 0.4 ? 3 : i < n * 0.7 ? 2 : 1; L.rect(q[0] - (w >> 1), q[1], w, 1, FIRE[i < n * 0.35 ? 4 : i < n * 0.7 ? 3 : 2]); } if (n > 6) { L.rect(v[0] - 4, v[1] - 5, 2, 1, FIRE[2]); L.rect(v[0] + 4, v[1] - 7, 1, 2, FIRE[3]); } }); }

// ---------------------------------------------------------------- fallen: the gun on the floor and he across it (keys 5-9)
function fallen(st, f, k) {
  const i = f.j - 5, gx = 10, up = [0, 3, 1, 0, 0][i], ga = [90, 93, 90, 90, 90][i], hump = [9, 5, 2, 0, 0][i], sk = {};
  sk.Jg = joint(st.P([gx, -10 - up]), ga, 3); sk.dn = 1; const w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], g = (s, t) => w(sk.Jg.at(s, t));
  const hip = [-11, -17 - hump], sh = [9, -20 - up - hump * 0.7];
  // his legs, trailed out behind it
  const kx = [-22, -24, -25, -26, -26][i], ky = [-12, -8, -6, -5, -5][i], ax = [-34, -37, -39, -40, -40][i];
  leg(st, { h: at(hip, 2, 2), k: [kx + 5, ky - 2], a: [ax + 7, -6], mode: 'toe' }, true);
  leg(st, { h: at(hip, -1, 3), k: [kx, ky], a: [ax, i === 0 ? -9 : -5], mode: i === 0 ? 'air' : 'tuck' }, false);
  const kegs = [[-48, -10, 60], [-54, -9, 130], [-60, -9, 200], [-65, -9, 255], [-67, -9, 280]][i], coal = kegEnd(st, kegs, kegs[2], i > 2);
  st.part((L) => { st.limb(L, at(sh, 6, 1), at(g(20, -9), 0, 0), 2.6, 2.2, dim(SKIN, 1), { bevel: 1.6 }); }, { sep: SKIN[0] });
  gun(st, sk.Jg);
  const P = (x, y) => st.P(at(hip, x, y));
  st.part((L) => {
    // his back, over the breech
    const top = -20 - up - hump, M = sculpt(L, [[-13, -12], [-15, top + 2], [-9, top - 5], [0, top - 8], [8, top - 6], [14, top], [15, -13 - up], [8, -10 - up], [-2, -9 - up], [-8, -8]].map((q) => st.P(q)), SKIN, { bevel: 4, base: 0.5, contrast: 0.52, dome: 0.1 });
    for (let n = 0; n < 4; n++) for (let q = 0; q < 8; q++) { const c = st.P([-1 + n * 3.2 - q * 0.25, top - 1 + q]).map(R); if (M.a(c[0], c[1])) L.px(c[0], c[1], q < 5 ? SKIN[4] : SKIN[3]); if (M.a(c[0] + 1, c[1])) L.px(c[0] + 1, c[1], SKIN[2]); }
    for (const [x, y] of [[-3, -5], [3, -7]]) for (let q = 0; q < 6; q++) { const c = st.P([x + q, top + y + 1 + q * 0.6]).map(R); if (M.a(c[0], c[1])) L.px(c[0], c[1], RED[3]); }
  }, { sep: SKIN[0] });
  st.part((L) => {
    const o = P(0, 0); sculpt(L, [P(5, -7), P(8, -1), P(6, 8), P(3, 5), P(1, 11), P(-2, 7), P(-5, 13), P(-8, 8), P(-11, 14), P(-13, 6), P(-9, -2), P(-3, -8)], HAIR, { bevel: 4, base: 0.48, contrast: 0.42, dome: 0.16, fn: (x, y, v) => v + locks((y - o[1]) - (x - o[0]) * 0.6, x - o[0] + (y - o[1]) * 0.8) });
    rope(L, P(5, -7), P(8, -1)); rope(L, P(8, -1), P(6, 7));
  }, { sep: HAIR[0] });
  // the arm is lashed to it yet
  sk.aN = { s: at(sh, -3, 3), e: [2, -11 - up], w: g(-24, 2.5) }; armN(st, sk);
  // the hood, fallen forward over the barrel, its point on the floor
  const tip = [[42, -26], [44, -10], [45, -5], [45, -3], [45, -3]][i], b = at(sh, 4, 0), q = (x, y) => st.P(at(b, x, y));
  st.part((L) => {
    const M = sculpt(L, [q(-6, -6), q(1, -9), q(8, -7), st.P(at(tip, -14, -7)), st.P(tip), st.P(at(tip, -12, 1)), q(12, 9), q(8, 14), q(5, 10), q(1, 15), q(-2, 9), q(-7, 11), q(-8, 2)], RED, { bevel: 4, base: 0.5, contrast: 0.52, fn: (x, y, v) => { const c = q(0, 0), d = (y - c[1]) - (x - c[0]) * 0.55; const e = st.P(tip), burnt = 15 - Math.hypot(x - e[0], y - e[1]) + ((x + y) % 3); if (burnt > 0) return { c: burnt > 1.5 ? CHAR[v > 0.55 ? 3 : 2] : CHAR[1] }; return abs(((d + 40) % 6) - 3) < 0.7 ? v - 0.2 : v; } });
    // the burnt hole, its light out
    const c = q(5, 5).map(R); for (const [x, y, wd, col] of [[-3, -3, 7, CHAR[0]], [-4, -2, 9, CHAR[0]], [-4, -1, 9, CHAR[0]], [-4, 0, 9, CHAR[0]], [-3, 1, 8, CHAR[0]], [-2, 2, 5, CHAR[0]], [-2, -2, 5, BURN[2]], [-3, -1, 7, BURN[1]], [-3, 0, 6, BURN[2]], [-2, 1, 5, BURN[1]]]) for (let n = 0; n < wd; n++) if (M.a(c[0] + x + n, c[1] + y)) L.px(c[0] + x + n, c[1] + y, col);
    L.rect(c[0] + 1, c[1] + 1, 2, 1, BONE[4]); if (i < 2) L.rect(c[0] - 1, c[1] - 1, 2, 1, FIRE[2]);
    const e = st.P(tip).map(R); L.rect(e[0] - 3, e[1] - 1, 3, 2, CHAR[1]);
  }, { sep: RED[0] });
  st.part((L) => { const h = st.P(g(22, -8)).map(R); L.blit(GRASP, h[0] - 3, h[1] - 2); }, { sep: SKIN[0] });
  if (i < 2) { dust(st, 34, i); dust(st, -20, i); }
  st.aim([0, -10]);
  return st.done({ body: [-24, -24, 54, 24], anch: { rag: at(sh, -3, 4), beads: at(hip, 5, 6), eye: at(sh, 9, 5) }, fl: coal ? [coal] : [], keep: (c) => KEEP.has(c) });
}

// ---------------------------------------------------------------- a key
export function draw(k, f, prev) {
  const st = stage(k, f), name = f.name, j = f.j;
  if (name === 'death' && j >= 5) return fallen(st, f, k);
  const p = poseOf(f), sk = solve(st, p), M = sk.Jg, kegFront = p.kat && p.hF && name === 'powder' && j > 1 && j < 10;
  let coal = null;
  armF(st, sk); leg(st, sk.lF, true);
  if (!p.front) gun(st, M);
  if (!kegFront) coal = keg(st, sk, p, { loose: p.snapped });
  if (!p.front && !p.hF) grasp(st, sk, p);
  leg(st, sk.lN, false); const tr = trunk(st, sk, p); p.rests = !p.front && !p.butt && !p.gc && !(name === 'recoil' && j === 11);
  if (p.front) yokeOf(st, sk, p);
  if (p.front) { const hd = head(st, sk, p); gun(st, M); grasp(st, sk, p); sk.hd = hd; }
  armN(st, sk, p); if (!p.front) yokeOf(st, sk, p);
  const hd = sk.hd || head(st, sk, p);
  if (kegFront) coal = keg(st, sk, p, { held: 1, loose: j > 2 && j < 6 });
  if (p.hF) grasp(st, sk, p);
  // ---- what each move adds
  const mz = sk.w(M.at(40, 0)), out = (s, t = 0) => sk.w(M.at(s, t));
  st.aim(mz);
  if (name === 'cannon') {
    if (j === 3) vent(st, sk, 5); if (j === 4) vent(st, sk, 8); if (j === 5) vent(st, sk, 12);
    if (j >= 6 && j <= 8) { const B = blast(st, f), bo = (n) => sk.w(B.at(n, 0)); flash(st, B, j - 6); st.hit(bo([28, 43, 42][j - 6]), bo([54, 51, 48][j - 6]), 7); st.aim(bo(42)); } else if (j > 2 && j < 6) st.aim(out(-22, -12 * sk.dn));
  } else if (name === 'grape') {
    if (p.sack) {
      const h = st.P(sk.aF.w).map(R);
      st.part((L) => {
        const up = p.sack === 1; sculpt(L, up ? [at(h, -3, 2), at(h, 3, 2), at(h, 6, 9), at(h, 4, 14), at(h, -3, 14), at(h, -5, 8)] : [at(h, -4, -3), at(h, -1, -8), at(h, 5, -10), at(h, 11, -8), at(h, 15, -3), at(h, 13, 1), at(h, 9, 0), at(h, 3, 1), at(h, -2, 1)], D.sack, { bevel: 2.6, base: 0.6, contrast: 0.56, fn: (x, y, v) => ((x + y * 2 + 60) % 7 < 1.4 ? v - 0.24 : v) });
        if (!up) { L.rect(h[0] + 11, h[1] - 1, 4, 3, D.sack[1]); for (const [x, y] of p.sack === 2 ? [[12, 3], [10, 6]] : [[11, 3], [13, 5], [10, 7]]) { L.rect(h[0] + x, h[1] + y, 2, 2, STEEL[3]); L.px(h[0] + x, h[1] + y, STEEL[5]); } }
      }, { sep: D.sack[0] });
    }
    if (j === 4) vent(st, sk, 5); if (j === 5) vent(st, sk, 10); if (j === 2 || j === 3) dust(st, -29, j - 2); if (j === 6 || j === 7) dust(st, -36, j - 6);
    if (j >= 6 && j <= 8) { const B = blast(st, f), bo = (n) => sk.w(B.at(n, 0)); flash(st, B, j - 6, FAN); st.hit(bo([28, 36, 38][j - 6]), bo([52, 50, 48][j - 6]), 7); cutTo(st, f, { top: -60, low: -35, near: 21, far: 47 }); st.aim(bo(42)); } else if (j === 3 || j === 4) st.aim(at(sk.aF.w, 4, 2));
  } else if (name === 'recoil') {
    if (j === 4) vent(st, sk, 6); if (j === 5) vent(st, sk, 10);
    if (j >= 6 && j <= 8) {
      flash(st, blast(st, f), j - 6);
      if (j < 8) { const c = out(-20); st.part((L) => { for (const [a, b, w] of [[152, 122, 4], [110, 72, 5], [60, 34, 4]]) smear(L, Array.from({ length: 7 }, (_, i) => add(c, dir(lerp(a, b, i / 6)), 15 + (j === 7 ? 2 : 0))).map(st.P), w, SMEAR, { side: 1, hard: true }); }); }
      st.hit(out(-4), out(j === 8 ? -29 : -34), 7);
    } else st.aim(j === 3 || j === 4 ? out(-34) : mz);
  } else if (name === 'powder') {
    const n = p.pour;
    if (n) st.part((L) => {
      const m = st.P([61, -2]).map(R), J = joint(st.P(p.kat), p.kat[2], 3), b = J.at(8, 0).map(R);
      if (n < 3) { for (let y = b[1]; y < m[1] - 1; y++) { const x = R(lerp(b[0], m[0], clamp((y - b[1]) / 6))), h = floor((y + j * 2) / 2) % 4; if (h === 3) L.rect(x, y, 2, 1, ASH[2]); else L.rect(x + (h === 1 ? 1 : 0) - 1, y, 3, 1, h ? ASH[3] : ASH[4]); }
      }
      if (n < 5) { const g = [0, 5, 8, 9, 7][n], t = [0, 3, 5, 4, 2][n]; for (let y = 0; y <= t; y++) { const w = R(g * (1 - y / (t + 1)) ** 0.8); L.rect(m[0] - w, m[1] + 1 - y, w * 2 + 1, 1, y > t - 2 ? ASH[3] : CHAR[2]); if (w > 2) L.rect(m[0] - w + 1, m[1] + 1 - y, 2, 1, y & 1 ? ASH[4] : ASH[2]); } }
      if (n >= 3) for (const [k2, c] of [[1, 1], [0.78, 2], [0.55, 3], [0.3, 5]]) { const s = [0, 0, 0, 9, 22, 13][n] * k2; L.poly([[m[0] - s * 0.62, m[1] + 1], [m[0] - s * 0.5, m[1] - s * 0.4], [m[0] - s * 0.2, m[1] - s * 0.55], [m[0] - s * 0.1, m[1] - s], [m[0] + s * 0.2, m[1] - s * 0.6], [m[0] + s * 0.5, m[1] - s * 0.8], [m[0] + s * 0.5, m[1] - s * 0.3], [m[0] + s * 0.8, m[1] + 1]], FIRE[c]); }
    });
    st.aim(j >= 5 ? [60, -5] : [60, -10]);
  } else if (f.yoke !== undefined) { st.aim(out(6)); if (j === 2 || j === 3) dust(st, out(-32)[0], j - 2); }
  const top = min(-46, sk.sh[1] - 14);
  return st.done({ body: [min(-14, R(sk.hip[0]) - 8), R(top), 30, -R(top)], anch: { rag: hd.rag, eye: hd.eye, beads: tr.beads }, fl: coal ? [coal] : [], keep: (c) => KEEP.has(c) });
}

// ---------------------------------------------------------------- what flies from the gun, and what the powder does
export function props(atlas, k) {
  // (the stage tints the lit side of the outline: the pack brings a body's frames back to the palette, a prop's are brought back here)
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0) => { const st = stage(k, { live: 0 }); paint(st); const d = st.done({ keep: (c) => KEEP.has(c) }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  const tongue = (L, st, pts, c) => L.poly(pts.map((q) => st.P(q)), FIRE[c]);
  // the ball: black iron, its hinder side still white from the breech, fire torn off behind it
  for (let i = 0; i < 3; i++) frame('shot' + i, (st) => {
    const y = -40, w = [0, 2, -2][i];
    st.part((L) => { tongue(L, st, [[-2, y - 6], [-10, y - 5 + w], [-16 - i * 2, y - 1 + w], [-9, y + 1], [-13, y + 5 - w], [-2, y + 6]], 1); tongue(L, st, [[-1, y - 5], [-8, y - 2 + w * 0.6], [-12, y + w * 0.6], [-7, y + 3], [-1, y + 5]], 2); tongue(L, st, [[0, y - 4], [-7, y], [0, y + 4]], 3); });
    st.part((L) => { const c = st.P([1, y]); sculpt(L, (M) => M.ellipse(c[0], c[1], 6, 6, 0xffffffff), STEEL, { bevel: 4, base: 0.34, contrast: 0.6, spec: true, fn: (x, yy, v) => (x < c[0] - 3.4 ? { c: FIRE[3] } : x < c[0] - 2 ? { c: FIRE[1] } : v) }); });
  }, -40);
  // grape: three balls of it in a clutch, tumbling
  for (let i = 0; i < 3; i++) frame('grape' + i, (st) => {
    const y = -40; st.part((L) => { tongue(L, st, [[1, y - 5], [-7, y - 3], [-13 - i, y + 1], [-6, y + 2], [1, y + 5]], 1); tongue(L, st, [[1, y - 4], [-6, y - 1], [-9, y + 1], [1, y + 4]], 2); tongue(L, st, [[0, y - 2], [-5, y], [0, y + 2]], 3); });
    for (let n = 0; n < 3; n++) { const a = i * 40 + n * 120, u = dir(a), q = st.P([1 + u[0] * 3, y + u[1] * 3]).map(R); st.part((L) => { L.rect(q[0] - 2, q[1] - 1, 4, 3, STEEL[2]); L.rect(q[0] - 1, q[1] - 2, 2, 5, STEEL[2]); L.rect(q[0] - 1, q[1] - 1, 3, 2, STEEL[4]); L.rect(q[0] - 1, q[1] - 1, 2, 1, STEEL[5]); }); }
  }, -40);
  // the fire that runs down the powder, leaning back from its own haste
  const RUNS = [[[-13, -4], [-9, -9], [-6, -6], [-3, -15], [1, -8], [4, -11], [7, -4]], [[-15, -6], [-10, -5], [-9, -13], [-4, -8], [-1, -17], [3, -8], [7, -4]], [[-12, -7], [-8, -6], [-5, -14], [-1, -8], [2, -13], [5, -6], [8, -3]], [[-15, -3], [-11, -10], [-7, -6], [-4, -12], [0, -9], [1, -15], [6, -5]]];
  RUNS.forEach((q, i) => frame('run' + i, (st) => st.part((L) => {
    for (const [m, c] of [[1, 1], [0.78, 2], [0.54, 3], [0.3, 5]]) tongue(L, st, [[-12 * m, 0], ...q.map(([x, y]) => [x * m + 1 - m, y * m]), [9 * m, 0]], c);
    for (const [x, y] of [[11 + i % 2 * 2, -2 - i], [13 - i, -7 + i]]) { const e = st.P([x, y]).map(R); L.rect(e[0], e[1], 2, 1, FIRE[3]); }
  }), -6));
  // the end of the line going up: a column of fire, torn, then smoke
  const up = (st, dy) => joint(st.P([0, 36 + dy]), 180, 3), COL = [[38, -9], [46, -13], [52, -10], [58, -15], [63, -8], [74, -9], [70, -3], [82, 1], [70, 4], [75, 10], [62, 8], [57, 15], [51, 10], [45, 13], [38, 9]];
  frame('burst0', (st) => st.part((L) => { for (const [m, c] of [[0.62, 1], [0.48, 2], [0.36, 3], [0.22, 5]]) L.poly(up(st, 0).pts(scaled(COL, [36, 0], m)), FIRE[c]); }), -13);
  frame('burst1', (st) => flash(st, up(st, 0), 0, COL), -13);
  frame('burst2', (st) => { flash(st, up(st, 0), 1); st.part((L) => { for (const [m, c] of [[0.5, 1], [0.36, 2], [0.22, 3]]) L.poly(up(st, 0).pts(scaled(COL, [36, 0], m)), FIRE[c]); }); }, -13);
  frame('burst3', (st) => flash(st, up(st, 2), 2), -13);
  frame('burst4', (st) => st.part((L) => { for (const [x, y, r] of [[-5, -30, 4], [6, -37, 4], [2, -22, 3]]) puff(L, st.P([x, y]), r); }), -13);
}

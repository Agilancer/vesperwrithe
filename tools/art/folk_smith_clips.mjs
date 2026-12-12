// Homunculus at work: his clips as key poses, each held for a number of ticks (60 a second), with in-betweens mixed
// from the keys around them. Every clip is drawn facing right; the game mirrors him at the forge, which is behind him
// to the left. Points are in his frame (feet at y = 0, y down), measured from where he stands at that station.
//   the forge: the coals 20 px in front of him (he faces left there), the bellows handle above them;
//   the anvil: its face 24 px up, 18 px in front; the trough: its water 14 px up, 18 px in front;
//   the rack: its hooks 40 px up, 16 px in front.
// Frame events (ev) tell the game what to do on that frame: 'ring' (the blow lands: sparks and a ring), 'hiss' (the
// bar goes into the water: steam), 'take' / 'drop' (the hammer leaves or reaches the anvil), 'rack' (the piece is hung).
import { STAND } from './folk_smith.mjs';
import { SMITHY as Y } from '../../src/town.js';
// the yard's furniture, in his frame at each station (x in front of his feet, y up is negative): src/town.js SMITHY
const AX = Y.anvilTop[0] - Y.anvil, AY = Y.anvilTop[1], WX = Y.water[0] - Y.trough, WY = Y.water[1], HX = Y.hooks[0] - Y.rack, HY = Y.hooks[1], CX = Y.forge - Y.coals[0], CY = Y.coals[1];
import { mix, clip } from './folkrig.mjs';

const BASE = { hip: [0, STAND], lean: 3, an: [-6, 14], af: [6, 30], fn: [6.5, 3, 0], ff: [-6, 3, 0], hd: 0, face: 'n', br: 0 };
const P = (o) => ({ ...BASE, ...o });
// tongs carried empty or with the bar: jaws forward and a little down from the far fist
const CARRY = { k: 'tongs', rel: [12, 7], barA: 96, barLen: 11 };


// ---------------------------------------------------------------- standing about
const stand = P({ holdF: CARRY, an: [-6, 16], hfA: [11, -37], elF: 1 });
const breathe = P({ holdF: CARRY, an: [-6, 16], hfA: [11, -37.6], elF: 1, br: 1, sy: 1 });
export const wait = clip([[P({ ...stand, handN: 'big' }), 24, 2], [breathe, 22, 2], [P({ ...stand, face: 'blink' }), 6, 0], [stand, 18, 2], [breathe, 22, 2]], { loop: true, tb: 5 });
// he greets: the hammer-hand fist comes up to his chest, chin up, a word
const proud = P({ holdF: CARRY, hfA: [11, -37], elF: 1, hd: -9, hnA: [5, -43], elN: 1, handN: 'big', lean: 0, hip: [0, STAND + 0.4], br: 1 });
export const greet = clip([[stand, 6, 1], [P({ ...proud, hnA: [3, -38], hd: -4 }), 5, 1], [P({ ...proud, face: 'talk' }), 14, 0], [proud, 10, 0], [P({ ...proud, face: 'talk' }), 12, 0], [proud, 30, 2], [stand, 8, 0]]);
export const idleProud = clip([[proud, 30, 2], [P({ ...proud, br: 0, hip: [0, STAND] }), 28, 2]], { loop: true, tb: 5 });

// ---------------------------------------------------------------- the walk, tongs out in front
// 8 frames, 4 ticks each, 3 px a frame: 0.75 px a tick
const WN = [6, 3, 0, -3, -6, -3, 1, 4], LN = [0, 0, 0, 0, 0, 3, 4.5, 2], BOB = [-0.8, 0, 0.6, 0, -0.8, 0, 0.6, 0];
export const walk = {
  loop: true, move: 0.75,
  frames: WN.map((x, i) => {
    const j = (i + 4) % 8, sw = Math.sin((i / 8) * Math.PI * 2);
    return { t: 4, pose: P({ hip: [0, STAND + BOB[i]], lean: 5, fn: [x, 3 + LN[i], LN[i] ? -8 : 0], ff: [WN[j], 3 + LN[j], LN[j] ? -8 : 0], an: [-10 - sw * 16, 22 + sw * 6], hfA: [11, -37 + BOB[i] * 0.5 - (i % 4 === 2 ? 0.5 : 0)], elF: 1, holdF: { ...CARRY, rel: [12, 7 - BOB[i] * 1.2] }, hd: 2, apronSw: -sw * 1.2, tw: sw * 0.3 }) };
  }),
};

// ---------------------------------------------------------------- the forge (he faces left: the coals in front)
// bellows: the handle hangs 50 px up, 12 px in front; he hauls it down to his chest and lets it ride up
const tongsIn = { k: 'tongs', to: [CX, CY], barA: 100, barLen: 11, bar: false };   // the tongs' jaws resting in the coals
const pumpTop = P({ hnA: [11, -56], elN: 1, handN: 'fist', hfA: [10, CY - 8], holdF: tongsIn, hd: -4, lean: 0, sy: 1 });
const pumpLow = P({ hnA: [12, -40], elN: 1, handN: 'fist', hfA: [10, CY - 8], holdF: tongsIn, hd: 5, lean: 10, hip: [0, STAND - 2.2], fn: [7.5, 3, 0], ff: [-7, 3, 0], sy: -0.6 });
export const pump = clip([[pumpTop, 6, 2], [pumpLow, 8, 2]], { loop: true, tb: 4 });
// reach into the coals, close the jaws, draw the bar out and up
const reach = P({ hfA: [11, CY - 6], holdF: { ...tongsIn, open: 0.6 }, lean: 11, hip: [0, STAND - 1.4], hd: 8, an: [10, 30] });
const lift = P({ hfA: [11, -39], holdF: { k: 'tongs', rel: [13, 1], barA: 92, barLen: 11 }, lean: 1, hd: 4, an: [-4, 20] });
const carry = P({ hfA: [11, -37], elF: 1, holdF: CARRY, lean: 4 });
export const draw = clip([[pumpTop, 4, 1], [reach, 10, 0], [P({ ...reach, holdF: tongsIn, face: 'strain' }), 8, 2], [lift, 10, 1], [carry, 4, 0]], { tb: 4 });
export const reheat = clip([[carry, 4, 2], [P({ ...reach, holdF: { ...tongsIn, bar: true } }), 10, 0], [P({ ...reach, holdF: { ...tongsIn, open: 0.8 } }), 8, 2], [pumpTop, 6, 0]], { tb: 4 });

// ---------------------------------------------------------------- the anvil
// the bar lies along the face from x AX - 5 to AX + 6; the hammer waits on the anvil's heel when he is not using it
const onAnvil = { k: 'tongs', to: [AX - 4, AY - 2], barA: 90, barLen: 11 }, FACE = [AX + 1, AY - 4];   // where the hammer's head lands
const hold = { hfA: [AX - 13, AY - 7], elF: 1, holdF: onAnvil };
const setDown = P({ ...hold, lean: 8, hd: 10, hip: [0, STAND - 0.8] });
const takeH = P({ ...hold, lean: 13, hd: 12, hip: [0, STAND - 1.8], hnA: [AX - 12, AY - 4], elN: 1, handN: 'grip' });
const ready = P({ ...hold, lean: 8, hd: 12, hnA: [AX - 13, AY - 10], elN: 1, handN: 'grip', holdN: { k: 'hammer', to: [FACE[0] - 1, FACE[1] - 3], face: 1 } });
export const set = clip([[carry, 4, 1], [setDown, 8, 0], [takeH, 8, 1, 'take'], [ready, 8, 0]], { tb: 4 });
// the blow: the elbow leads the hammer up over the shoulder (slow), it hangs at the top, comes over in an arc in front
// of him (fast: two drawn frames), lands flat on the face and is held there while the body sinks, then rebounds
const raise1 = P({ ...hold, lean: 5, hd: 8, hnA: [-2, -47], elN: 1, handN: 'grip', holdN: { k: 'hammer', rel: [-12, -8], face: 1 } });
const top = P({ ...hold, lean: -3, hd: 2, hip: [-0.6, STAND + 0.6], sy: 1, br: 1, hnA: [-8, -60], elN: 1, handN: 'grip', holdN: { k: 'hammer', rel: [-9, -12], face: 1 }, face: 'strain', fn: [7.5, 3, 0] });
const over = P({ ...hold, lean: 3, hd: 6, hip: [0, STAND + 0.2], sy: 1, hnA: [3, -62], elN: 1, handN: 'grip', holdN: { k: 'hammer', rel: [7, -13], face: 1 }, face: 'strain', fn: [7.5, 3, 0] });
const fall = P({ ...hold, lean: 9, hd: 10, hnA: [9, -50], elN: 1, handN: 'grip', holdN: { k: 'hammer', rel: [13, -7], face: 1 }, face: 'strain', fn: [7.5, 3, 0] });
const hit = P({ ...hold, lean: 15, hd: 14, hip: [0.6, STAND - 2.4], hnA: [AX - 12, AY - 5], elN: 1, handN: 'grip', holdN: { k: 'hammer', to: FACE, face: 1 }, face: 'strain', sy: -1, fn: [7.5, 3, 0] });
const sink = P({ ...hit, hip: [0.6, STAND - 3], lean: 16 });
const bounce = P({ ...hold, lean: 11, hd: 12, hip: [0, STAND - 1], hnA: [AX - 13, AY - 10], elN: 1, handN: 'grip', holdN: { k: 'hammer', rel: [13, -4], face: 1 } });
export const strike = clip([[ready, 3, 0], [raise1, 5, 1], [top, 8, 0], [over, 2, 0], [fall, 2, 0], [hit, 3, 0, 'ring'], [sink, 5, 0], [bounce, 5, 1]], { tb: 3 });
// turn the bar over with the tongs between heats of blows
const turnA = P({ ...ready, hfA: [AX - 14, AY - 10], holdF: { ...onAnvil, to: [AX - 5, AY - 5], barA: 84 }, hd: 10 });
export const turnbar = clip([[ready, 3, 1], [turnA, 6, 1], [P({ ...turnA, holdF: { ...onAnvil, to: [AX - 5, AY - 4], barA: 96 } }), 5, 1], [ready, 6, 0]], { tb: 3 });
// lay the hammer back on the heel and lift the bar off the anvil
export const rest = clip([[ready, 4, 1], [P({ ...takeH, face: 'n' }), 8, 0, 'drop'], [setDown, 6, 1], [carry, 6, 0]], { tb: 4 });

// ---------------------------------------------------------------- the trough, the look, the rack
const dip = P({ hfA: [WX - 8, WY - 12], holdF: { k: 'tongs', to: [WX - 1, WY + 2], barA: 0, barLen: 11 }, lean: 20, hd: 14, hip: [0, STAND - 3.4], fn: [8, 3, 0], ff: [-7, 3, 0], an: [24, 20], kn: -1 });
export const quench = clip([[carry, 4, 1], [P({ hfA: [12, -42], holdF: { k: 'tongs', rel: [8, -3], barA: 150, barLen: 11 }, lean: 2, hd: 6 }), 6, 1], [dip, 6, 0, 'hiss'], [P({ ...dip, hip: [0, STAND - 3.8], face: 'blink' }), 24, 0], [P({ ...dip, holdF: { ...dip.holdF, to: [WX - 1, WY + 3] } }), 20, 0], [dip, 16, 2], [P({ ...carry, hd: 4 }), 8, 0]], { tb: 4 });
const look = P({ hfA: [12, -52], elF: 1, holdF: { k: 'tongs', rel: [6, -4], barA: 170, barLen: 11 }, lean: -2, hd: -8, an: [-4, 22] });
export const inspect = clip([[carry, 4, 2], [look, 20, 1], [P({ ...look, holdF: { ...look.holdF, barA: 150 }, face: 'blink' }), 6, 0], [P({ ...look, holdF: { ...look.holdF, barA: 150 } }), 22, 1], [P({ ...look, hd: -11, hip: [0, STAND + 0.4], br: 1 }), 26, 2], [carry, 6, 0]], { tb: 4 });
const hang = P({ hfA: [HX - 8, HY - 4], elF: 1, holdF: { k: 'tongs', to: [HX, HY - 1], barA: 180, barLen: 11 }, lean: 0, hd: -6, sy: 0.6, hip: [0, STAND + 0.4] });
export const rack = clip([[carry, 4, 2], [hang, 10, 0], [P({ ...hang, holdF: { ...hang.holdF, open: 0.9, bar: false } }), 8, 0, 'rack'], [P({ ...hang, hfA: [HX - 9, HY - 1], holdF: { k: 'tongs', to: [HX - 2, HY + 3], open: 0.9, bar: false } }), 6, 2], [P({ ...carry, holdF: { ...CARRY, bar: false } }), 8, 0]], { tb: 4 });

export const CLIPS = { wait, greet, idleProud, walk, pump, draw, reheat, set, strike, turnbar, rest, quench, inspect, rack };
// which clips carry the bar (the game draws it at the 'bar' anchor while it is hot or held)
export const HAMMER_IN_HAND = new Set(['strike', 'turnbar']);

// Homunculus at work: his clips as key poses, each held for a number of ticks (60 a second), with in-betweens mixed
// from the keys around them. Every clip is drawn facing right; the game mirrors him at the forge, which is behind him
// to the left. Points are in his frame (feet at y = 0, y down), measured from where he stands at that station.
//   the forge: the coals 20 px in front of him (he faces left there), the bellows handle above them;
//   the anvil: its face 28 px up, 22 px in front; the trough: its water 14 px up, 22 px in front;
//   the rack: its hooks 40 px up, 20 px in front.
// Frame events (ev) tell the game what to do on that frame: 'ring' (the blow lands: sparks and a ring), 'hiss' (the
// bar goes into the water: steam), 'take' / 'drop' (the hammer leaves or reaches the anvil), 'rack' (the piece is hung),
// 'held' / 'coals' (the tongs shut on the bar, or leave it in the fire).
// His weight does the work: he bends at the hips and knees for the coals, coils away from the anvil and comes round with
// the blow (yaw: 90 is square to us), and is a big man standing still the rest of the time.
import { SMITH } from './folk_smith.mjs';
import { ANK } from './folk/body.mjs';
import { clip, stroll, dress } from './folk/moves.mjs';
import { SMITHY as Y } from '../../src/town.js';
// the yard's furniture, in his frame at each station (x in front of his feet, y up is negative): src/town.js SMITHY
const AX = Y.anvilTop[0] - Y.anvil, AY = Y.anvilTop[1], WX = Y.water[0] - Y.trough, WY = Y.water[1], HX = Y.hooks[0] - Y.rack, HY = Y.hooks[1], CX = Y.forge - Y.coals[0], CY = Y.coals[1];

const BASE = { hip: [-0.6, 0], lean: 3, yaw: 40, yawP: 22, an: [-14, 18], af: [6, 30], fn: [-6, ANK, 0], ff: [7, ANK, 0], hd: 0, face: 'n', br: 0, handN: 'big', handF: 'big' };
const P = (o) => ({ ...BASE, ...o });
// tongs carried empty or with the bar: jaws forward and a little down from the far fist
const CARRY = { k: 'tongs', rel: [12, 7], barA: 96, barLen: 11 }, HOLD = [13, -37], AT = { k: 'tongs', to: [HOLD[0] + 12, HOLD[1] + 7], barA: 96, barLen: 11, barBack: 0 };   // (AT: the same, by where the jaws are)

// ---------------------------------------------------------------- standing about
const stand = P({ holdF: CARRY, hf: HOLD, an: [-16, 16] });
const breathe = P({ holdF: CARRY, hf: [HOLD[0], HOLD[1] - 1], an: [-19, 20], br: 1, sy: 1, lean: 1.6, hip: [-1.2, 0.2] });
const wait = clip([[stand, 24, 2], [breathe, 22, 2], [P({ ...stand, face: 'blink', hip: [0, -0.3] }), 6, 0], [P({ ...stand, hip: [0.2, -0.4], yaw: 36 }), 18, 2], [breathe, 22, 2]], { loop: true, tb: 5 });
// he greets: the hammer-hand fist comes up to his chest, chin up, a word
const proud = P({ holdF: CARRY, hf: HOLD, hd: -9, hn: [8, -42], handN: 'big', lean: -2, hip: [-1.4, 0.4], br: 1, sy: 1, yaw: 48 });
const greet = clip([[stand, 6, 1], [P({ ...proud, hn: [5, -36], hd: 0, lean: 4, sy: 0, hip: [-0.4, -0.8], yaw: 34 }), 5, 1], [P({ ...proud, hn: [9, -44], face: 'talk' }), 14, 0], [proud, 10, 0], [P({ ...proud, hn: [9, -43], face: 'wide' }), 12, 0], [P({ ...proud, face: 'smile' }), 30, 2], [stand, 8, 0]]);
const idleProud = clip([[proud, 30, 2], [P({ ...proud, br: 0, sy: 0, lean: -1, hn: [8, -41], hip: [-1, 0], yaw: 45 }), 28, 2]], { loop: true, tb: 5 });

// ---------------------------------------------------------------- the walk, tongs out in front
// 8 frames, 4 ticks each, 3 px a frame: 0.75 px a tick. He rolls from foot to foot and the bar rides it a frame late
const walk = stroll(P({ holdF: CARRY, hf: HOLD, an: [-14, 22] }), { st: 3, t: 4, tw: 11, roll: 12, lean: 2.4, bob: 1.35, lift: 0.95, sw: 18, cw: 11, shr: 0.6, cx: 0.4, hold: (o, i, c, late) => { o.holdF = { ...CARRY, rel: [12, 7 + Math.round(late)] }; } });

// ---------------------------------------------------------------- the forge (he faces left: the coals in front)
// bellows: the handle hangs 56 px up, 12 px in front; he hauls it down to his chest and lets it ride up
const tongsIn = { k: 'tongs', to: [CX, CY - 1], barA: 90, barLen: 6, barBack: 6, bar: false }, grip = { ...tongsIn, bar: true };   // the tongs' jaws resting in the coals; shut on the bar where it lies there
const pumpTop = P({ hn: [19, -58], handN: 'big', hf: [12, CY - 9], front: true, holdF: tongsIn, hd: -4, lean: 2, sy: 1, hip: [-0.4, 0.2], yaw: 34 });
const pumpLow = P({ hn: [18, -41], handN: 'big', hf: [12, CY - 9], front: true, holdF: tongsIn, hd: 9, lean: 13, hip: [-2.4, -3], sy: -0.8, yaw: 24, face: 'strain' });
const pump = clip([[pumpTop, 6, 2], [pumpLow, 8, 2]], { loop: true, tb: 4 });
// reach into the coals, close the jaws, draw the bar out and up
const reach = P({ hf: [12, CY - 8], front: true, holdF: { ...tongsIn, open: 0.9 }, lean: 15, hip: [-2, -2.6], hd: 9, an: [-20, 30], yaw: 58 });
const lift = P({ hf: [12, -40], holdF: { k: 'tongs', to: [25, -39], barA: 92, barLen: 11, barBack: 0 }, lean: -1, hip: [-1.2, 0.2], hd: 4, an: [-10, 20] });
const carry = P({ hf: HOLD, holdF: AT, lean: 4 });
const draw = clip([[pumpTop, 4, 1], [reach, 10, 0], [P({ ...reach, holdF: grip, face: 'strain', lean: 16 }), 8, 2, { ev: 'held' }], [lift, 10, 1], [carry, 4, 0]], { tb: 4 });
const reheat = clip([[carry, 4, 2], [P({ ...reach, holdF: grip }), 10, 0], [P({ ...reach, lean: 14, holdF: { ...tongsIn, open: 1.1 } }), 8, 2, { ev: 'coals' }], [pumpTop, 6, 0]], { tb: 4 });

// ---------------------------------------------------------------- the anvil
// the bar lies along the face from x AX - 4 to AX + 7; the hammer waits on the anvil's heel when he is not using it
const onAnvil = { k: 'tongs', to: [AX - 4, AY - 2], barA: 90, barLen: 11 };
const hold = { hf: [AX - 14, AY - 8], holdF: onAnvil, front: true };
const ham = (o) => ({ k: 'hammer', face: 1, ...o });
const setDown = P({ ...hold, lean: 9, hd: 10, hip: [-1.4, -1.4] });
const takeH = P({ ...hold, lean: 15, hd: 12, hip: [-1.8, -2.4], hn: [AX - 15, AY - 7.4], handN: 'big', yaw: 22, holdN: ham({ abs: 90 }) });
const ready = P({ ...hold, lean: 9, hd: 12, hip: [-1, -0.8], hn: [AX - 13.4, -39], handN: 'big', yaw: 28, holdN: ham({ abs: 104 }) });
const set = clip([[carry, 4, 1], [setDown, 8, 0], [takeH, 8, 1, { ev: 'take' }], [ready, 8, 0]], { tb: 4 });
// the blow: the elbow leads the hammer up over the shoulder (slow), it hangs at the top, comes over in an arc in front
// of him (fast: two drawn frames), lands flat on the bar and is held there while the body sinks, then rebounds
const raise1 = P({ ...hold, lean: 4, hd: 8, hip: [-1.6, 0], hn: [-4, -47], handN: 'big', yaw: 52, holdN: ham({ abs: 236 }) });
const top = P({ ...hold, lean: -6, hd: 0, hip: [-2.4, 0.6], sy: 1.4, br: 1, hn: [-8, -62], handN: 'big', yaw: 62, holdN: ham({ abs: 213.7 }), face: 'strain' });
const over = P({ ...hold, lean: 4, hd: 6, hip: [-1.2, 0], sy: 1, hn: [-2, -67], zN: 9.6, handN: 'big', yaw: 38, holdN: ham({ abs: 153.4 }), face: 'strain', arc: [[-24, -78], [-14, -86], [-3.6, -83.6]] });
const fall = P({ ...hold, lean: 12, hd: 10, hip: [0, -1.4], hn: [17, -47], handN: 'big', yaw: 20, holdN: ham({ abs: 116.6 }), face: 'strain', arc: [[11, -80], [22, -74], [25.6, -62.4]] });
const hit = P({ ...hold, lean: 17, hd: 12, hip: [0.4, -3.2], hn: [AX - 14.6, AY - 7], handN: 'big', yaw: 8, holdN: ham({ abs: 90, land: true }), face: 'strain', sy: -1 });
const sink = P({ ...hit, hip: [0.4, -3.9], lean: 18 });
const bounce = P({ ...hold, lean: 11, hd: 12, hip: [-0.6, -1.4], hn: [AX - 13.6, -41], handN: 'big', yaw: 22, holdN: ham({ abs: 108.4 }) });
const strike = clip([[ready, 3, 0], [raise1, 5, 1], [top, 8, 0], [over, 2, 0], [fall, 2, 0], [hit, 3, 0, { ev: 'ring' }], [sink, 5, 0], [bounce, 5, 1]], { tb: 3 });
// turn the bar over with the tongs between heats of blows
const turnA = P({ ...ready, hf: [AX - 15, AY - 11], holdF: { ...onAnvil, to: [AX - 5, AY - 5], barA: 84 }, hd: 10, lean: 7 });
const turnbar = clip([[ready, 3, 1], [turnA, 6, 1], [P({ ...turnA, holdF: { ...onAnvil, to: [AX - 5, AY - 4], barA: 96 } }), 5, 1], [ready, 6, 0]], { tb: 3 });
// lay the hammer back on the heel and lift the bar off the anvil
const rest = clip([[ready, 4, 1], [P({ ...takeH, face: 'n' }), 8, 0, { ev: 'drop' }], [setDown, 6, 1], [carry, 6, 0]], { tb: 4 });

// ---------------------------------------------------------------- the trough, the look, the rack
const dip = P({ hf: [WX - 9, WY - 13], front: true, holdF: { k: 'tongs', to: [WX - 1, WY + 2], barA: 0, barLen: 11 }, lean: 25, hd: 14, hip: [-3, -5], an: [-30, 20], yaw: 56 });
const quench = clip([[carry, 4, 1], [P({ hf: [12, -43], holdF: { k: 'tongs', rel: [8, -3], barA: 150, barLen: 11 }, lean: 0, hd: 6, hip: [-1.2, 0.3] }), 6, 1], [dip, 6, 0, { ev: 'hiss' }], [P({ ...dip, hip: [-3.2, -5.4], face: 'blink' }), 24, 0], [P({ ...dip, holdF: { ...dip.holdF, to: [WX - 1, WY + 3] }, face: 'squint' }), 20, 0], [dip, 16, 2], [P({ ...carry, hd: 4 }), 8, 0]], { tb: 4 });
const look = P({ hf: [14, -52], holdF: { k: 'tongs', rel: [6, -4], barA: 170, barLen: 11 }, lean: -3, hd: -8, an: [-10, 22], hip: [-1.4, 0.2], yaw: 46 });
const inspect = clip([[carry, 4, 2], [look, 20, 1], [P({ ...look, holdF: { ...look.holdF, barA: 150 }, face: 'blink' }), 6, 0], [P({ ...look, holdF: { ...look.holdF, barA: 150 }, face: 'squint', lean: -1 }), 22, 1], [P({ ...look, hd: -11, hip: [-1.8, 0.4], br: 1, face: 'smile', lean: -5 }), 26, 2], [carry, 6, 0]], { tb: 4 });
const hang = P({ hf: [HX - 9, HY + 4], front: true, holdF: { k: 'tongs', to: [HX, HY - 1], barA: 0, barLen: 11 }, lean: 1, hd: -8, sy: 0.6, hip: [-0.8, 0.3], yaw: 50 });
const rack = clip([[carry, 4, 2], [hang, 10, 0], [P({ ...hang, holdF: { ...hang.holdF, open: 1.1, bar: false } }), 8, 0, { ev: 'rack' }], [P({ ...hang, hf: [HX - 10, HY + 6], holdF: { k: 'tongs', to: [HX - 2, HY + 3], open: 1.1, bar: false }, lean: 0 }), 6, 2], [P({ ...carry, holdF: { ...CARRY, bar: false } }), 8, 0]], { tb: 4 });

export const CLIPS = { wait, greet, idleProud, walk, pump, draw, reheat, set, strike, turnbar, rest, quench, inspect, rack };
// the game's lengths in ticks (src/folk.js times its forge by them)
const LEN = { wait: 132, greet: 97, idleProud: 78, walk: 32, pump: 30, draw: 52, reheat: 44, set: 36, strike: 36, turnbar: 29, rest: 32, quench: 100, inspect: 108, rack: 52 };
for (const [k, c] of Object.entries(CLIPS)) { if (c.total !== LEN[k]) throw new Error(`homunculus ${k}: ${c.total} ticks, not ${LEN[k]}`); dress(SMITH, c); }
// which clips carry the bar (the game draws it at the 'bar' anchor while it is hot or held)
export const HAMMER_IN_HAND = new Set(['strike', 'turnbar']);

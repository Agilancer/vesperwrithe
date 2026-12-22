// Straker's blows. Every one is driven from the ground: the rear foot presses, the hips turn, the trunk unwinds after them,
// then the arm, and the free hand and the coat answer it. `yaw` does the turning: a wound blow shows his chest (60 and
// more), a landed one his back (below nought), so the sword shoulder travels a hand's length before the arm does anything.
//
//   hn: the sword hand from its shoulder; w: the blade's angle; smear: [from, to] degrees the blade sweeps on that one frame;
//   hit: the blow is live; rem: the smear is dying; behind: the weapon passes behind his head and back on this frame.
// The lengths in ticks are the game's balance (src/heft.js): a kind's live frames open and close when they always did.
import { ANK, STAND_H as ST } from './figure.mjs';

export function blows(def, { KNEEL, peel }) {
  // the stances a blow is struck from: its own hips and feet standing; one fold, kneeling; the legs drawn up, in the air
  const F0 = { fn: [-5.5, ANK, 0], ff: [7.5, ANK, 0] };
  const stand = (legs) => (k, i) => legs[i] || { hip: [-0.6, ST - 0.2], ...F0 };
  const kneel = (k) => ({ ...KNEEL, hip: [KNEEL.hip[0] + (k.lean - 8) * 0.16, KNEEL.hip[1] + 1.2 - Math.max(0, k.lean - 8) * 0.05], lean: Math.max(14, k.lean + 8), hd: (k.hd || 0) - 8, cw: (k.cw || 0) * 0.5 + 24 });
  const AIRL = [[-5, 9, 58, 7, 14, 16], [-4, 11, 62, 6, 17, 22], [-8, 9, 64, 9.5, 11, 4], [-11, 9.6, 72, 11, 6.5, -10], [-10.6, 9.4, 70, 10.4, 6.6, -8], [-7.4, 8.8, 62, 8, 9.4, 4], [-6, 8.4, 58, 7, 11.6, 12]];
  const airOf = (map) => (k, i) => { const l = AIRL[map[i]]; return { air: true, hip: [0, ST], fn: [l[0], l[1], l[2]], ff: [l[3], l[4], l[5]], cw: (k.cw || 0) * 0.6 + 52, fl: (k.fl || 0) + 5, sp: -6, op: 0 }; };
  const atk = (name, U, legs, o = {}) => def(name, U.map((k, i) => ({ handN: 'grip', ...k, ...legs(k, i), ...(k.air2 && /_air$/.test(name) ? k.air2 : {}), face: i < U.length - 2 ? 'atk' : 'n', ...(o.grip2 ? { grip2: true } : {}) })), { coat: { pre: /_air$/.test(name) ? 60 : /_crouch$/.test(name) ? 26 : 6, rip: 1.2, pull: 1.15, damp: 0.78, ...(o.coat || {}) } });

  // ---- slash: swords, sabres, katanas. Over the shoulder and across him: the hand goes back past his ear with the chest
  // thrown open, the lead boot steps in, and the cut falls from behind his head to below his knee as the shoulders come
  // round. He is left in a long low line, his back half turned, the edge out in front of him; it glints, and he gathers it in.
  const SL = [
    { d: 2, hn: [-5, -6], w: 118, lean: -4, yaw: 48, af: [22, 92], handF: 'fist', cw: -8 },
    { d: 3, hn: [-8.5, -11], w: 158, lean: -12, yaw: 58, hd: 4, af: [16, 108], handF: 'fist', cw: -26, behind: 1 },
    { d: 2, hn: [15, 8], w: -42, lean: 18, yaw: -4, hd: 4, af: [-24, 60], handF: 'fist', cw: 62, fl: 4, sp: -6, op: -24, smear: [138, -42], hit: 1 },
    { d: 2, hn: [12, 12.5], w: -34, lean: 24, yaw: -30, hd: 0, af: [-60, 40], handF: 'fist', cw: 74, fl: 5, sp: -6, op: -24, hit: 1, rem: 1 },
    { d: 3, hn: [10.5, 13.4], w: -40, lean: 26, yaw: -38, hd: -4, af: [-72, 30], cw: 74, fl: 3, sp: -6, op: -24, hit: 1, rem: 2 },
    { d: 2, hn: [11, 13], w: -36, lean: 24, yaw: -36, hd: -4, af: [-70, 30], cw: 62, hit: 1 },
    { d: 3, hn: [12, 11], w: -20, lean: 17, yaw: -16, af: [-44, 40], cw: 30 },
    { d: 3, hn: [9, 9], w: 12, lean: 8, yaw: 16, af: [-6, 40], cw: 4 },
    { d: 2, hn: [4, 10], w: 40, lean: 3, yaw: 32, af: [12, 30], cw: 2 },
  ];
  const SLL = [
    { hip: [-2.6, 29.4], fn: [-6.5, ANK, 0], ff: [6.6, ANK, 0] }, { hip: [-5, 28.4], fn: [-7.5, ANK, 0], ff: [6, 4.6, -12] },
    { hip: [5, 27], fn: peel(-7.5, 24), ff: [14.5, ANK, -6] }, { hip: [8, 24.4], fn: peel(-7.5, 40), ff: [15.5, ANK, 0] }, { hip: [8.6, 23.8], fn: peel(-7.5, 44), ff: [15.5, ANK, 0] }, { hip: [8.2, 24.2], fn: peel(-7.5, 42), ff: [15.5, ANK, 0] },
    { hip: [5.6, 26.4], fn: peel(-7, 26), ff: [14, ANK, 0] }, { hip: [2.2, 29], fn: peel(-6, 8), ff: [10.5, 3.8, 0] }, { hip: [0, 30.8], fn: [-5.5, ANK, 0], ff: [8, ANK, 0] }];
  const out3 = (k, i) => (i > 2 && i < 6 ? { ...k, hn: [k.hn[0] + 3, k.hn[1]] } : k);   // on his feet the edge is thrown further out: his own body has gone in after it
  atk('slash_stand', SL.map(out3), stand(SLL));
  atk('slash_air', SL, airOf([0, 1, 2, 3, 3, 4, 5, 6, 0]));
  atk('slash_crouch', SL.map((k, i) => ({ ...k, ...(i > 1 && i < 7 ? { hn: [k.hn[0] + 1, Math.min(8.6, k.hn[1])], w: [0, 0, -24, -24, -26, -20, -4][i], lean: k.lean - 6, ...(i === 2 ? { hn: [16, 11.5], smear: [134, -24] } : {}) } : i <= 1 ? { hn: [k.hn[0] + 1, k.hn[1] + 1] } : {}) })), kneel);

  // ---- crush: maces, hammers, axes, morning stars. A smith's blow: up on the toes with the elbow high and the head hung
  // behind him, then everything drops at once, knees, trunk and wrist, and it bounces off what it hits.
  const CRU = [
    { d: 4, hn: [-7, -6], w: 112, lean: -8, yaw: 60, af: [20, 34], handF: 'fist', cw: -10 },
    { d: 4, hn: [-4.6, -16], w: 142, lean: -13, yaw: 64, hd: -2, af: [14, 30], handF: 'fist', cw: -24, behind: 1 },
    { d: 2, hn: [15.6, 5], w: -30, lean: 20, yaw: 8, hd: 6, af: [-20, 60], handF: 'fist', cw: 64, fl: 6, sp: -6, op: -24, smear: [142, -30], hit: 1 },
    { d: 3, hn: [14, 11.6], w: -45, lean: 36, yaw: -16, hd: 0, af: [-58, 40], handF: 'fist', cw: 80, fl: 5, sp: -6, op: -24, hit: 1, rem: 1 },
    { d: 4, hn: [14.6, 1.4], w: -14, lean: 30, yaw: -14, hd: -6, af: [-52, 44], handF: 'fist', cw: 78, fl: 3, hit: 1, rem: 2 },
    { d: 4, hn: [13.6, 7], w: -34, lean: 27, yaw: -8, hd: -4, af: [-38, 50], cw: 44 },
    { d: 3, hn: [9.6, 10.6], w: -6, lean: 14, yaw: 14, af: [-8, 44], cw: 14 },
    { d: 3, hn: [5, 10], w: 30, lean: 4, yaw: 30, af: [12, 32], cw: 2 },
  ];
  const CRL = [
    { hip: [-3, 29.6], fn: [-7, ANK, 0], ff: [6.6, ANK, 0] }, { hip: [-3.6, 31.8], fn: peel(-7, 26), ff: [6, 5.4, -8] }, { hip: [5.4, 26.4], fn: peel(-7, 30), ff: [13.5, ANK, -4] },
    { hip: [7.4, 20.8], fn: peel(-7, 48), ff: [14.5, ANK, 0] }, { hip: [7.4, 21.6], fn: peel(-7, 46), ff: [14.5, ANK, 0] }, { hip: [6.6, 23], fn: peel(-7, 38), ff: [14.5, ANK, 0] }, { hip: [3.4, 28], fn: peel(-6, 14), ff: [11, 3.8, 0] }, { hip: [0.2, 30.6], fn: [-5.5, ANK, 0], ff: [8, ANK, 0] }];
  atk('crush_stand', CRU, stand(CRL));
  atk('crush_air', CRU, airOf([0, 1, 2, 3, 3, 4, 5, 6]));
  atk('crush_crouch', CRU.map((k, i) => ({ ...k, ...(i > 1 && i < 6 ? { hn: [k.hn[0] + 1.6, Math.min(9, k.hn[1])], w: [0, 0, -10, -20, -12, -14][i], lean: k.lean - 12, ...(i === 2 ? { hn: [16.4, 11], w: -26, smear: [134, -26] } : {}) } : i <= 1 ? { hn: [k.hn[0], k.hn[1] + 2] } : {}) })), kneel);

  // ---- heavy: greatswords, great axes, great hammers. Both hands haul it round behind him, the whole weight sunk on the rear
  // leg; he goes up over the lead foot with it, steps through, and it comes down on the floor with him bent over it.
  const HV = [
    { d: 3, hn: [-6, 5], w: 172, lean: -2, yaw: 56, cw: 10, behind: 1 },
    { d: 5, hn: [-8.6, -6.5], w: 152, lean: -16, yaw: 78, hd: 8, cw: -30, fl: 1, behind: 1 },
    { d: 2, headUp: 1, hn: [-3, -16.4], w: 112, lean: -3, yaw: 48, hd: 2, cw: -20, fl: 2, behind: 1, afBack: 1 },
    { d: 2, hn: [14.4, 1], w: -34, lean: 24, yaw: 6, hd: 6, cw: 50, fl: 6, sp: -6, op: -30, smear: [168, -34], hit: 1 },
    { d: 3, hn: [13, 12], w: -56, lean: 42, yaw: -14, hd: -4, cw: 62, fl: 5, sp: -6, op: -40, hit: 1, rem: 1 },
    { d: 4, hn: [13.4, 9], w: -42, lean: 37, yaw: -12, hd: -10, cw: 60, fl: 4, sp: -6, op: -34, hit: 1, rem: 2 },
    { d: 5, hn: [12.4, 11], w: -48, lean: 32, yaw: -6, hd: -8, cw: 44, sp: -4, op: -20 },
    { d: 4, hn: [9.4, 11], w: -18, lean: 17, yaw: 16, cw: 16 },
    { d: 3, hn: [5.4, 10.6], w: 20, lean: 6, yaw: 32, cw: 4 },
  ];
  const HVL = [
    { hip: [-3, 28.4], fn: [-7.5, ANK, 0], ff: [6.5, ANK, 0] }, { hip: [-7, 26.4], fn: [-9.5, ANK, 0], ff: [6, 4.8, -14] }, { hip: [-0.4, 31.4], fn: peel(-9.5, 24), ff: [9, 5.6, -6] }, { hip: [6.4, 27.4], fn: peel(-9.5, 38), ff: [15, ANK, -6] },
    { hip: [9.4, 19], fn: peel(-9, 52), ff: [17, ANK, 0] }, { hip: [9.4, 20.2], fn: peel(-9, 50), ff: [17, ANK, 0] }, { hip: [8.2, 21.6], fn: peel(-9, 42), ff: [17, ANK, 0] }, { hip: [4, 27], fn: peel(-7, 18), ff: [12.5, 4, 0] }, { hip: [0.4, 30.4], fn: [-5.5, ANK, 0], ff: [8, ANK, 0] }];
  atk('heavy_stand', HV, stand(HVL), { grip2: true, coat: { damp: 0.6, pull: 1.4 } });   // (a heavy pull and little float: the skirts drop with him)
  const HVA = [[0, -5, 11, 62, 6.4, 16, 20], [1.4, -4, 14.6, 72, 5.6, 19.6, 30], [2.4, -4.4, 15, 78, 7.6, 20, 26], [0.6, -8.6, 10.6, 76, 10, 9, 2], [-4.6, -14, 9.6, 88, 4.6, 3.6, -4], [-4.2, -13.6, 9.4, 86, 4.8, 3.8, -4], [-3, -12, 9, 80, 5.4, 4.8, 0], [-1, -8, 8.8, 64, 7, 8, 8], [0, -6, 8.4, 58, 7, 11.6, 12]];
  atk('heavy_air', HV, (k, i) => { const l = HVA[i]; return { air: true, hip: [0, ST + l[0]], fn: [l[1], l[2], l[3]], ff: [l[4], l[5], l[6]], cw: (k.cw || 0) * 0.6 + 52, fl: (k.fl || 0) + 3, sp: -6, op: 0 }; }, { grip2: true });
  atk('heavy_crouch', HV.map((k, i) => ({ ...k, d: [4, 3, 2, 2, 3, 4, 4, 4, 4][i], ...(i > 2 && i < 8 ? { hn: [k.hn[0] + 1.4, Math.min(5.6, k.hn[1])], w: [0, 0, 0, -6, -14, -10, -12, 0][i], lean: k.lean - 16, ...(i === 3 ? { smear: [118, -6] } : {}) } : i <= 2 ? { hn: [[-3, 4], [-5.5, -4], [1, -11]][i], w: [140, 128, 98][i], behind: 0, lean: k.lean + 4 } : {}) })), kneel, { grip2: true });

  // ---- thrust: rapiers, estocs, spears, halberds. A fencer's lunge. He sits back with the hilt drawn to his ribs and the
  // free hand laid along the line; then the sword foot flies out, the trunk goes into profile behind the point, the rear arm
  // is thrown straight back, and he is one line from the rear heel to the tip.
  const TU = [
    { d: 2, hn: [-7, 6], w: 4, lean: -5, yaw: 62, af: [74, 14], cw: -8 },
    { d: 2, hn: [-9, 3.4], w: 2, lean: -9, yaw: 74, hd: 4, af: [84, 8], cw: -22 },
    { d: 2, hn: [18.4, 3.4], w: 0, lean: 21, yaw: -26, hd: -6, af: [-84, 14], cw: 66, fl: 3, sp: -6, op: -24, smear: 1, hit: 1 },
    { d: 5, hn: [20, 1.6], w: 0, lean: 27, yaw: -46, hd: -12, af: [-108, -4], cw: 78, fl: 4, sp: -6, op: -24, hit: 1, rem: 1 },
    { d: 3, hn: [19.4, 2.2], w: 0, lean: 25, yaw: -44, hd: -12, af: [-104, -2], cw: 60, sp: -6, op: -24, hit: 1 },
    { d: 3, hn: [13, 5], w: 3, lean: 13, yaw: -10, af: [-54, 26], cw: 32 },
    { d: 3, hn: [6, 8], w: 12, lean: 4, yaw: 22, af: [-4, 34], cw: 16 },
    { d: 2, hn: [3, 10], w: 24, lean: 2, yaw: 33, af: [12, 28], cw: 4 },
  ];
  const TUL = [
    { hip: [-3.4, 27.8], fn: [4, ANK, 0], ff: [-6, ANK, 0] }, { hip: [-5.4, 26], fn: [5.5, 4.4, -12], ff: [-7, ANK, 0] }, { hip: [10, 21], fn: [22.5, 4.2, -14], ff: [-7, ANK, 4] },
    { hip: [15, 18.6], fn: [26.5, ANK, 0], ff: peel(-7.4, 12) }, { hip: [15, 18.8], fn: [26.5, ANK, 0], ff: peel(-7.4, 12) }, { hip: [8, 24.6], fn: [17, 5, -10], ff: [-7, ANK, 0] }, { hip: [1.6, 29], fn: [6, 4.6, 0], ff: [-5, ANK, 0] }, { hip: [-0.2, 30.8], fn: [-4, 3.4, 4], ff: [6, 3.6, 0] }];
  atk('thrust_stand', TU, stand(TUL), { coat: { damp: 0.6, pull: 1.4 } });   // (he comes up out of the lunge and the skirts drop with him: they never swing on past)
  const TUA = [[4, 12, 20, -5, 9, 56], [5, 14, 22, -5, 9, 56], [2, 8, 40, -9, 9.6, 70], [-3, 6.4, 58, -13, 10.4, 80], [-3, 6.4, 58, -13, 10.4, 80], [0, 7.4, 44, -8, 9, 66], [3, 10, 24, -5, 8.6, 56], [-5, 9, 56, 7, 13, 14]];
  atk('thrust_air', TU, (k, i) => ({ air: true, hip: [0, ST], fn: TUA[i].slice(0, 3), ff: TUA[i].slice(3), cw: (k.cw || 0) * 0.6 + 50, fl: 3, sp: -6, op: 0 }));
  atk('thrust_crouch', TU.map((k, i) => ({ ...k, hn: [k.hn[0], k.hn[1] + (i > 1 && i < 5 ? 6.6 : 5)], lean: k.lean * 0.6 })), kneel);

  // ---- stab: daggers, knives, fists. Nothing is wasted: a tick of coil, the shoulder driven in behind the fist, the other
  // hand kept at his jaw, and it is back.
  const SB = [
    { d: 1, hn: [-4, 5], w: 6, lean: 6, yaw: 44, af: [40, 116], handF: 'fist', cw: 4 },
    { d: 2, hn: [17.6, 0.6], w: 0, lean: 15, yaw: -20, hd: -4, af: [18, 124], handF: 'fist', cw: 34, fl: 2, smear: 1, hit: 1 },
    { d: 3, hn: [18.8, 0.6], w: 0, lean: 19, yaw: -34, hd: -8, af: [4, 122], handF: 'fist', cw: 42, fl: 1, hit: 1, rem: 1 },
    { d: 2, hn: [7, 5], w: 8, lean: 11, yaw: 8, af: [28, 118], handF: 'fist', cw: 12 },
    { d: 3, hn: [2, 8], w: 20, lean: 6, yaw: 28, af: [24, 80], handF: 'fist', cw: 4 },
  ];
  atk('stab_stand', SB, stand([{ hip: [-0.6, 27.6], fn: [-6, ANK, 0], ff: [7.5, ANK, 0] }, { hip: [5.4, 25.6], fn: peel(-6, 22), ff: [12, ANK, -6] }, { hip: [7, 24.8], fn: peel(-6, 32), ff: [12.6, ANK, 0] }, { hip: [3.4, 27], fn: peel(-6, 14), ff: [11, ANK, 0] }, { hip: [0.4, 29.4], fn: [-5.5, ANK, 0], ff: [8.2, 3.4, 0] }]));
  atk('stab_air', SB, airOf([0, 2, 3, 5, 6]));
  atk('stab_crouch', SB.map((k) => ({ ...k, hn: [k.hn[0], k.hn[1] + 6.4], lean: k.lean * 0.7 })), kneel);

  // ---- whip and chain. The arm is cocked back behind his head, the trunk coiled away under it and the lash hanging down his
  // back; it comes over in a high loop and SNAPS out dead level, the shoulder thrown in behind it; a wave runs back and it falls.
  // `lash`: points from the hand as fractions of the whip's length (x ahead, y down).
  const WH = (dy) => [
    { d: 3, hn: [-10, -8 + dy], w: 150, lean: -13, yaw: 70, hd: 6, af: [-38, 24], cw: -22, lash: [[-0.1, 0.05], [-0.22, 0.22], [-0.26, 0.42], [-0.2, 0.56]] },
    { d: 2, hn: [-4, -15.6 + dy], w: 98, lean: -6, yaw: 54, af: [-18, 34], cw: -14, lash: [[-0.14, -0.18], [-0.38, -0.2], [-0.56, -0.04], [-0.62, 0.16]] },
    { d: 2, headUp: 1, hn: [16.6, -8.6 + Math.min(dy, 3)], w: 42, lean: 9, yaw: 20, hd: 4, af: [4, 50], cw: 16, lash: [[0.1, -0.26], [0.4, -0.4], [0.74, -0.3], [0.93, -0.1]], hit: 1 },
    { d: 2, hn: [18.8, 0.6 + dy], w: 0, lean: 19, yaw: -28, hd: -6, af: [-80, 20], cw: 62, fl: 4, lash: [[0.25, 0], [0.5, 0], [0.75, 0], [1, 0]], crack: 1, streak: 1, hit: 1 },
    { d: 2, hn: [18.4, 1 + dy], w: 0, lean: 18, yaw: -28, hd: -6, af: [-78, 22], cw: 60, fl: 2, lash: [[0.25, 0], [0.5, 0], [0.75, 0], [1, 0]], crack: 1, hit: 1 },
    { d: 3, hn: [15, 1.4 + dy], w: 8, lean: 13, yaw: -14, af: [-58, 30], cw: 36, lash: [[0.22, 0.07], [0.46, -0.08], [0.7, 0.09], [0.92, 0.01]], hit: 1 },
    { d: 3, hn: [10, 8 + dy], w: -46, lean: 10, yaw: 6, af: [-26, 40], cw: 12, lash: [[0.16, 0.1], [0.27, 0.36], [0.35, 0.72], [0.6, 0.9], [0.8, 0.9]] },
    { d: 3, hn: [2, 13 + dy * 0.4], w: -100, lean: 4, yaw: 28, af: [6, 30], cw: 4, lash: [[0.05, 0.12], [0.12, 0.24], [0.14, 0.36]] },
  ];
  atk('whip_stand', WH(0), stand([
    { hip: [-5, 28.8], fn: [-8, ANK, 0], ff: [6.4, 4.2, -10] }, { hip: [-2.6, 30.4], fn: peel(-8, 12), ff: [8, 5.4, -6] }, { hip: [3.6, 28.4], fn: peel(-7.6, 22), ff: [13, ANK, -6] }, { hip: [7.4, 25.2], fn: peel(-7.6, 40), ff: [14.6, ANK, 0] }, { hip: [7.4, 25.2], fn: peel(-7.6, 40), ff: [14.6, ANK, 0] }, { hip: [5.6, 26.6], fn: peel(-7, 30), ff: [14, ANK, 0] }, { hip: [2.8, 29], fn: peel(-6, 12), ff: [10.6, 3.8, 0] }, { hip: [0, 30.8], fn: [-5.5, ANK, 0], ff: [8, ANK, 0] }]));
  atk('whip_air', WH(0).map((k, i) => (i === 6 ? { ...k, lash: [[0.16, 0.1], [0.27, 0.36], [0.33, 0.62], [0.34, 0.84], [0.3, 0.98]] } : k)), airOf([0, 1, 2, 3, 3, 4, 5, 6]));
  atk('whip_crouch', WH(5).map((k) => ({ ...k, lean: k.lean * 0.7 })), kneel);

  // ---- throw: knives, glaives, javelins, flasks. Wound right back with the free hand out at the mark; it leaves the hand on
  // the third frame (`gone`), and the arm and the shoulders carry on round after it until his back is to the eye.
  const TH = (dy) => [
    { d: 3, hn: [-9.5, -7 + dy], w: 145, lean: -12, yaw: 78, hd: 4, af: [88, 6], cw: -22 },
    { headUp: 1, d: 2, hn: [-2, -14.6 + dy], w: 104, lean: -4, yaw: 50, af: [64, 24], cw: -12 },
    { d: 2, hn: [18.4, -0.6 + dy], w: 0, lean: 18, yaw: -20, hd: -2, af: [-50, 34], handN: 'open', cw: 56, fl: 4, sp: -6, op: -24, hit: 1, gone: 1 },
    { d: 4, hn: [11.5, 13 + dy * 0.5], w: -30, lean: 28, yaw: -48, hd: -2, af: [-88, 14], handN: 'open', cw: 68, fl: 3, sp: -6, op: -24, gone: 1 },
    { d: 3, hn: [6, 13 + dy * 0.4], w: -60, lean: 14, yaw: -10, af: [-34, 36], handN: 'open', cw: 26, gone: 1 },
    { d: 3, hn: [0, 15 + dy * 0.2], w: -80, lean: 4, yaw: 26, af: [8, 28], handN: 'open', cw: 4, gone: 1 },
  ];
  atk('throw_stand', TH(0), stand([{ hip: [-6, 27.8], fn: [-9, ANK, 0], ff: [7, 4.4, -12] }, { hip: [-2.4, 29.4], fn: peel(-9, 14), ff: [9.6, 5, -8] }, { hip: [6.4, 26.4], fn: peel(-8.6, 36), ff: [14.4, ANK, 0] }, { hip: [8.6, 23.6], fn: peel(-8.2, 48), ff: [14.4, ANK, 0] }, { hip: [4, 28], fn: peel(-6.6, 18), ff: [11, 3.8, 0] }, { hip: [0, 30.6], fn: [-5.5, ANK, 0], ff: [8, ANK, 0] }]));
  atk('throw_air', TH(0), airOf([0, 1, 2, 3, 5, 6]));
  atk('throw_crouch', TH(5).map((k) => ({ ...k, lean: k.lean * 0.7 })), kneel);

  // ---- shoot: pistols and crossbows. The duellist: side-on, the arm up dead level from the shoulder, the free fist behind
  // his back. The muzzle kicks, his shoulders rock back over the rear foot, and he brings it level again before it comes down.
  const SH = (dy) => [
    { d: 4, hn: [9, 7 + dy], w: -26, lean: 1, yaw: 10, af: [-10, 60], handF: 'fist', cw: 0 },
    { d: 4, hn: [18, 0.4 + dy], w: 0, lean: -3, yaw: -40, hd: 2, hf: [-9, 11.5], handF: 'fist', cw: 6 },
    { d: 2, hn: [17, -0.8 + dy], w: 10, lean: -6, yaw: -38, hd: 2, hf: [-9, 11.5], handF: 'fist', cw: -10, hit: 1 },
    { d: 4, hn: [13.4, -7 + dy], w: 32, lean: -14, yaw: -22, hd: 2, hf: [-8, 12], handF: 'fist', cw: -24, fl: 3, sp: 8 },
    { d: 6, hn: [17.4, 0.4 + dy], w: 4, lean: -4, yaw: -36, hf: [-9, 11.5], handF: 'fist', cw: -4 },
    { d: 5, hn: [5, 12 + dy], w: -66, lean: 2, yaw: 18, af: [6, 34], cw: 4 },
  ];
  const DU = { fn: [10, ANK, 0], ff: [-10.5, ANK, 0] };
  const SHL = [{ hip: [-0.6, 30], fn: [6, 4.4, 0], ff: [-6, ANK, 0] }, { hip: [-1.4, 28.6], ...DU }, { hip: [-2, 28.4], ...DU }, { hip: [-5, 27.4], fn: [10, ANK, -18], ff: [-10.5, ANK, 0] }, { hip: [-1.8, 28.6], ...DU }, { hip: [-0.6, 30.6], fn: [-1, 4.4, 0], ff: [4, ANK, 0] }];
  atk('shoot_stand', SH(0), stand(SHL)); atk('shoot_air', SH(0), airOf([0, 1, 2, 2, 5, 6]));
  atk('shoot_crouch', SH(5).map((k) => ({ ...k, lean: k.lean + 4 })), kneel);

  // ---- bow. Braced, the feet wide and the weight back. The far hand carries the bow up and out; the near hand draws the string
  // to the corner of his jaw, holds, and looses: the string snaps forward and the hand flies open behind his ear. `bowFar`: the
  // bow is in the far hand, which `hd` then marks. The bake strings it to the near hand on every frame (tools/art/packs/arms.mjs).
  // `y`: how far under the far shoulder the bow is held; `d`: how far under the near one the string hand is, dead level with it
  const BW = (y, d) => [
    { d: 4, hf: [6, y + 9], w: -22, lean: 3, yaw: 40, hn: [11, d + 8], handF: 'fist', cw: 2, bow: 'nock', bowFar: 1 },
    { d: 6, hf: [16.8, y], w: 0, lean: -8, yaw: 66, hd: 4, hn: [-0.6, d], handF: 'fist', cw: -12, bow: 'draw', bowFar: 1 },
    { d: 2, hf: [17.2, y], w: 0, lean: -9, yaw: 68, hd: 4, hn: [-3.6, d - 0.4], handN: 'open', handF: 'fist', cw: -18, fl: 2, hit: 1, bow: 'rest', bowFar: 1 },
    { d: 4, hf: [16.6, y - 1], w: 4, lean: -11, yaw: 74, hd: 2, an: [-104 + d * 3, 28], handN: 'open', handF: 'fist', cw: -14, fl: 2, bow: 'rest', bowFar: 1 },
    { d: 6, hf: [14, y + 4], w: 0, lean: -3, yaw: 54, an: [-34, 40], handN: 'open', handF: 'fist', cw: 0, bow: 'rest', bowFar: 1 },
    { d: 5, hf: [5, y + 14], w: -60, lean: 2, yaw: 40, an: [-16, 32], handN: 'open', handF: 'fist', cw: 4, bow: 'rest', bowFar: 1 },
  ];
  const BWL = [{ hip: [-0.8, 29.8], fn: [-7, ANK, 0], ff: [8, 4, 0] }, { hip: [-2.8, 27.4], fn: [-11, ANK, 0], ff: [11.5, ANK, 0] }, { hip: [-3, 27.4], fn: [-11, ANK, 0], ff: [11.5, ANK, 0] }, { hip: [-4, 27.6], fn: [-11, ANK, 0], ff: [11.5, ANK, -10] }, { hip: [-2.4, 28.6], fn: [-9.6, ANK, 0], ff: [10.6, ANK, 0] }, { hip: [-0.8, 30.4], fn: [-6, ANK, 0], ff: [8, 3.6, 0] }];
  atk('bow_stand', BW(1.6, -0.6), stand(BWL)); atk('bow_air', BW(1.6, -0.6), airOf([0, 1, 2, 2, 5, 6]));
  atk('bow_crouch', BW(6.6, 9.8).map((k, i) => ({ ...k, lean: k.lean + 4, ...(i === 0 || i === 5 ? { hf: [k.hf[0], 13.4] } : {}) })), kneel);

  // ---- a blow struck straight on from the last (src/player.js, `link`): the same length as the wind-up's first key, but from out
  // over the front foot where the last one left him, so the shoulders never jump back a step in one tick.
  const link = (name, k) => def(name, [{ handN: 'grip', face: 'atk', ...k }], { coat: { pre: 48, rip: 1.2, pull: 1.15, damp: 0.78 } });
  link('slash_link', { d: 2, hip: [3.4, 27], fn: peel(-7, 16), ff: [13.6, ANK, 0], hn: [8.6, 4.4], w: 66, lean: 8, yaw: 12, af: [4, 86], handF: 'fist', cw: 40 });
  link('crush_link', { d: 4, hip: [3.4, 27.4], fn: peel(-7, 18), ff: [13, ANK, 0], hn: [8.6, 3.6], w: 66, lean: 7, yaw: 18, af: [2, 40], handF: 'fist', cw: 36 });
  link('thrust_link', { d: 2, hip: [5.6, 25.6], fn: [14.6, 4.4, -8], ff: [-7, ANK, 0], hn: [0.4, 5], w: 0, lean: 5, yaw: 20, af: [6, 40], cw: 24 });
  link('throw_link', { d: 3, headUp: 1, hip: [2, 28.4], fn: peel(-7, 12), ff: [10.6, 4, 0], hn: [-4, -5], w: 118, lean: 2, yaw: 40, af: [40, 40], cw: 12 });
}

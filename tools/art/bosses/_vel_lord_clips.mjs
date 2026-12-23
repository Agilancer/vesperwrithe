// The Dark Lord's motions (_vel_lord.mjs): which poses, for how many ticks. He does not walk: he is gone, and he is there.
// Skipped by tools/bake_packs.mjs.
import { P } from './_vel_lord.mjs';
const IN = { hN: [10, 96, 12], hF: [14, 92, -10], cN: 0.8, cF: 0.8 };                    // his hands, inside the cloak
const S0 = P({ ...IN, sh: 1 });
const wn = (w, t, o) => ({ w, t, ...o });
const WN = wn([-52, 44], [[-120, 42], [-114, -12], [-86, -54], [-46, -80]]), WF = wn([52, 40], [[124, 36], [116, -16], [90, -56], [54, -82]]);           // both spread
const FN = wn([-34, 30], [[-74, -14], [-62, -50], [-42, -76], [-22, -88]]), FF = wn([30, 26], [[66, -18], [58, -52], [42, -78], [24, -88]], { hem: 8 });   // half drawn in
const BN = wn([-46, 58], [[-96, 86], [-112, 32], [-96, -18], [-54, -62]]), BF = wn([40, 60], [[92, 92], [112, 36], [98, -14], [56, -60]]);                 // up behind him
const DN = wn([-50, 60], [[-108, 112], [-124, 66], [-108, 18], [-64, -22]]), DF = wn([44, 64], [[84, 122], [110, 78], [102, 26], [62, -20]]);              // in the dive
const FLAMES = [
  P({ ...IN, sh: 1, lean: 12, bend: 20, hd: 6, mood: 'hard', hem: 0.86 }), P({ ...IN, sh: 1, lean: 16, bend: 26, hd: 2, mood: 'hard', hem: 0.8, breath: 1 }),
  P({ cloak: 'wing', red: 1, wN: WN, wF: WF, mood: 'rage', jaw: 24, hN: [-34, 132, 26], hF: [58, 130, -18], eF: [0, -1, 0.5], cN: 0, cF: 0, lean: -6, bend: -6, hd: 10, hy: -16, fN: [-20, 0, 0], fF: [22, 0, 0], hip: [0, 78], breath: 1 }),
  P({ cloak: 'wing', red: 1, wN: WN, wF: WF, mood: 'rage', jaw: 14, hN: [-36, 126, 26], hF: [56, 124, -18], eF: [0, -1, 0.5], cN: 0.1, cF: 0.1, lean: -3, bend: -4, hd: 8, hy: -16, fN: [-20, 0, 0], fF: [22, 0, 0], hip: [0, 78] }),
  P({ cloak: 'wing', red: 1, wN: FN, wF: FF, mood: 'hard', hN: [-14, 96, 30], hF: [36, 100, -14], cN: 0.5, cF: 0.5, lean: 2, bend: 4, fN: [-14, 0, 0], fF: [16, 0, 0] }) ];
const OA = { cloak: 'wing', wN: FN, wF: FF, fN: [-18, 0, 0], fF: [20, 0, 0], hip: [0, 78] };
const ORBS = [
  P({ ...OA, mood: 'hard', hN: [-10, 100, 34], hF: [30, 146, -10], cN: 0.6, cF: 0, dF: [0.2, 1, 0], lean: -2, bend: -2 }), P({ ...OA, mood: 'glad', hN: [-16, 96, 34], hF: [22, 186, -6], cN: 0.6, cF: 0, dF: [0.1, 1, 0], lean: -6, bend: -6, hd: 16, hy: -20 }),
  P({ ...OA, mood: 'rage', jaw: 16, hN: [-28, 104, 30], hF: [62, 124, -8], eF: [0, -1, 0.5], cN: 0.4, cF: 0, dF: [1, 0.1, 0], lean: 14, bend: 12, hd: -10, wN: BN, wF: FF }), P({ ...OA, mood: 'hard', hN: [-24, 98, 30], hF: [56, 104, -8], eF: [0, -1, 0.5], cN: 0.4, cF: 0.2, dF: [1, -0.3, 0], lean: 10, bend: 8, hd: -8, wN: FN, wF: FF }) ];
// the cloak's edge as a scythe: gathered up behind his shoulder, brought through along the floor
const RA = { cloak: 'wing', mood: 'hard', fN: [-30, 0, 0], fF: [20, 0, 0], hip: [-4, 68], cN: 0.6, cF: 0.5 };
const REAP = [
  P({ ...RA, wN: wn([-40, 62], [[-104, 78], [-112, 26], [-90, -20], [-50, -62]]), wF: FF, hN: [-34, 126, 24], hF: [34, 96, -18], twist: 26, hy: -34, lean: 0, bend: 2 }),
  P({ ...RA, wN: wn([-34, 74], [[-84, 122], [-112, 80], [-104, 28], [-60, -34]]), wF: FF, hN: [-30, 142, 22], hF: [30, 92, -18], twist: 34, hy: -42, lean: -6, bend: -4, hip: [-10, 70], mood: 'rage' }),
  P({ ...RA, wN: wn([30, -36], [[94, -72], [88, -92], [52, -105], [0, -106]], { hem: -34, low: 104 }), wF: null, hN: [34, 62, 30], hF: [-6, 80, -18], twist: -30, hy: 20, lean: 26, bend: 20, hd: -30, hip: [6, 60], fN: [-34, 0, 20], fF: [26, 0, 0], mood: 'rage', jaw: 20, smear: [[-92, 74], [-66, 30], [-16, 9], [54, 5], [118, 14]], smearR: 5 }),
  P({ ...RA, wN: wn([34, -14], [[96, -40], [92, -66], [60, -88], [14, -94]], { hem: -20, low: 90 }), wF: null, hN: [40, 78, 30], hF: [-8, 84, -18], twist: -34, hy: 26, lean: 22, bend: 16, hd: -26, hip: [6, 62], fN: [-34, 0, 16], fF: [26, 0, 0] }),
  P({ ...RA, wN: FN, wF: FF, hN: [6, 80, 30], hF: [24, 86, -18], lean: 10, bend: 8, hd: -8, hip: [0, 72], fN: [-24, 0, 0], fF: [20, 0, 0] }) ];
// the talon dive: he hangs over the place, folds, falls on it feet and claws first, and must pull them out again
const AIR = { cloak: 'wing', legs: 1, fN: [-22, 22, 40], fF: [4, 34, 30], hip: [0, 96] };
const DIVE = [
  P({ ...AIR, wN: WN, wF: WF, red: 1, mood: 'hard', hN: [-14, 120, 32], hF: [42, 132, -14], cN: 0.2, cF: 0.2, lean: 8, bend: 8, hd: -14 }), P({ ...AIR, wN: BN, wF: BF, red: 1, mood: 'rage', jaw: 12, hN: [-20, 142, 32], hF: [40, 156, -14], cN: 0, cF: 0, lean: 4, bend: 0, hd: -20, hip: [0, 102], fN: [-26, 36, 50], fF: [2, 48, 40] }),
  P({ ...AIR, wN: DN, wF: DF, mood: 'rage', jaw: 24, hN: [44, 40, 24], hF: [58, 52, -14], cN: 0, cF: 0, dN: [0.5, -1, 0], dF: [0.5, -1, 0], lean: 58, bend: 18, hd: -50, hip: [-14, 84], fN: [-62, 62, 60], fF: [-52, 78, 50] }),
  P({ cloak: 'wing', wN: BN, wF: BF, mood: 'rage', jaw: 20, hN: [46, 4, 26], hF: [62, 6, -12], cN: 0.3, cF: 0.3, dN: [0.3, -1, 0], dF: [0.4, -1, 0], lean: 48, bend: 32, hd: -58, hip: [-8, 46], fN: [-34, 0, 24], fF: [16, 0, 0] }),
  P({ cloak: 'wing', wN: wn([-44, 30], [[-104, 18], [-104, -26], [-80, -58], [-42, -44]]), wF: wn([46, 28], [[104, 14], [102, -28], [80, -56], [44, -44]]), mood: 'hard', jaw: 6, hN: [44, 3, 26], hF: [60, 5, -12], cN: 0.4, cF: 0.4, dN: [0.3, -1, 0], dF: [0.4, -1, 0], lean: 40, bend: 36, hd: -48, hip: [-10, 50], fN: [-34, 0, 24], fF: [16, 0, 0] }),
  P({ cloak: 'wing', wN: wn([-46, 40], [[-110, 34], [-108, -14], [-82, -52], [-42, -60]]), wF: wn([48, 36], [[112, 30], [108, -18], [84, -52], [46, -58]]), mood: 'rage', jaw: 14, hN: [38, 8, 26], hF: [54, 10, -12], cN: 0.7, cF: 0.7, dN: [0.3, -1, 0], dF: [0.4, -1, 0], lean: 30, bend: 34, hd: -44, hip: [-14, 60], fN: [-34, 0, 24], fF: [16, 0, 0] }),
  P({ cloak: 'wing', wN: wn([-50, 24], [[-108, 4], [-104, -36], [-78, -62], [-40, -46]]), wF: wn([42, 22], [[98, 2], [96, -34], [74, -58], [40, -46]]), mood: 'shut', jaw: 20, hN: [44, 3, 26], hF: [60, 5, -12], cN: 0.4, cF: 0.4, dN: [0.3, -1, 0], dF: [0.4, -1, 0], lean: 26, bend: 20, hd: -14, hip: [-34, 44], fN: [-40, 0, 6], fF: [12, 0, 20] }),
  P({ cloak: 'wing', wN: wn([-46, 46], [[-112, 48], [-112, 2], [-88, -40], [-44, -52]]), wF: wn([48, 42], [[112, 44], [110, -4], [86, -42], [46, -52]]), mood: 'rage', jaw: 28, hN: [44, 5, 26], hF: [60, 7, -12], cN: 0.5, cF: 0.5, dN: [0.3, -1, 0], dF: [0.4, -1, 0], lean: 34, bend: 40, hd: -40, hip: [-20, 62], fN: [-36, 0, 14], fF: [14, 0, 10] }) ];
export const CLIPS = {
  idle: { p: [S0, P({ ...IN, sh: 1, breath: 0.6, hem: 1.02, sway: 0.8 }), P({ ...IN, sh: 1, breath: 1, hem: 1.03, sway: 1.4, hd: 0 }), P({ ...IN, sh: 1, breath: 0.6, hem: 1.02, sway: 0.6 })], d: [12, 10, 14, 10], loop: 1 },
  flames: { p: FLAMES, d: [8, 22, 8, 16, 10] },
  orbs: { p: ORBS, d: [10, 26, 8, 12] },
  reap: { p: REAP, d: [10, 20, 6, 16, 10] },
  dive: { p: DIVE, d: [10, 22, 60, 8, 30, 12, 8, 8] },
  guard: { p: [P({ ...IN, sh: 1, lean: 10, bend: 16, hd: 20, mood: 'hard', hem: 0.92 }), P({ ...IN, sh: 1, lean: 14, bend: 22, hd: 26, mood: 'glad', hem: 0.9, breath: 1 })], d: [6, 40] },
  reel: { p: [P({ cloak: 'wing', wN: WN, wF: FF, mood: 'wide', jaw: 26, hN: [-40, 112, 26], hF: [34, 126, -18], cN: 0, cF: 0, lean: -22, bend: -14, hd: 14, hip: [-6, 74], fN: [-26, 0, 0], fF: [20, 4, -20] }), P({ cloak: 'wing', wN: FN, wF: FF, mood: 'hurt', jaw: 14, hN: [18, 98, 24], hF: [22, 90, -14], cN: 0.6, cF: 0.6, lean: 24, bend: 26, hd: -8, hip: [-8, 66], fN: [-28, 0, 10], fF: [16, 0, 0] })], d: [10, 30] },
  taunt: { p: [P({ ...OA, wN: WN, wF: WF, red: 1, mood: 'glad', jaw: 12, hN: [-46, 108, 24], hF: [64, 104, -14], cN: 0, cF: 0, dN: [-0.6, 0.6, 0.3], dF: [0.8, 0.5, 0], lean: -8, bend: -8, hd: 16 })], d: [40] },
  swell: { p: [P({ cloak: 'wing', wN: FN, wF: FF, mood: 'rage', jaw: 20, hN: [20, 128, 20], hF: [28, 124, -14], cN: 0.9, cF: 0.9, lean: 18, bend: 24, hd: 0, hip: [-4, 68], fN: [-22, 0, 0], fF: [20, 0, 0], swell: 0.5 }), P({ cloak: 'wing', wN: BN, wF: BF, red: 1, mood: 'rage', jaw: 30, hot: 1, hN: [-36, 140, 24], hF: [54, 140, -14], cN: 0, cF: 0, lean: -14, bend: -14, hd: 24, hip: [0, 74], fN: [-24, 0, 0], fF: [24, 0, 0], swell: 1.6 })], d: [16, 24] },
};

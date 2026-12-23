// What goes in the Foundry (src/foundryair.js runs it; the painters are tools/art/castle/foundrywork.mjs): the blast bellows at each place they stand, the
// tilt hammer and its cams, the pan mill's runners, the crane's trolley and its ladle; and, in an atlas of its own, the great water wheel.
import { Img, Atlas } from '../px.mjs';
import { Town, E } from '../town_light.mjs';
import * as W from '../castle/foundrywork.mjs';
const cell = (A, name, w, h, ox, oy, fn, L) => { const P = { lamps: L || [{ x: ox + w * 0.2, y: oy - h * 0.7, z: 70, r: Math.max(w, h) * 1.6 + 40, k: 1, rake: 1, free: 1 }], lights: [], moon: 0.62, FLY: 4000 }, K = new Town(P, 0, 0, w, h); K.P = P; fn(K); A.add(name, K.shine(), { ox, oy }); };
export function bakePack() { const A = new Atlas(1024), B = new Atlas(1030), { S, N } = W.GW;
  for (let i = 0; i < 7; i++) cell(A, 'bel_' + i, 176, 100, 124, 62, (K) => W.blast(K, 124, 62, i / 6), [{ x: 170, y: 20, z: 60, r: 230, k: 1.1, key: 2, rake: 1, free: 1 }]);
  for (let i = 0; i < 6; i++) cell(A, 'tilt_' + i, 180, 108, 30, 74, (K) => W.tilt(K, 30, 74, i / 5)); for (let i = 0; i < 6; i++) cell(A, 'cam_' + i, 74, 74, 37, 37, (K) => W.cams(K, 37, 37, i / 6));
  for (let i = 0; i < 16; i++) cell(A, 'run_' + i, 196, 140, 98, 116, (K) => W.runners(K, 98, 116, i / 16), [{ x: 30, y: 10, z: 70, r: 260, k: 1.1, rake: 1, free: 1 }]);
  cell(A, 'ladle', 110, 124, 55, 6, (K) => W.greatLadle(K, 55, 6), [{ x: 20, y: 10, z: 60, r: 200, k: 0.9, key: 2, rake: 1, free: 1 }, { x: 100, y: 120, z: 40, r: 120, k: 0.8, key: 2, rake: 1, free: 1 }]); cell(A, 'trolley', 76, 44, 38, 30, (K) => W.trolley(K, 38, 30));
  for (let k = 0; k < N; k++) cell(B, 'whl_' + k, S, S, S / 2, S / 2, (K) => W.greatWheel(K, S / 2, k), [{ x: S - 40, y: 20, z: 80, r: 300, k: 1.05, rake: 1, free: 1 }, { x: 20, y: S, z: 40, r: 170, k: 0.8, key: 3, rake: 1, free: 1 }]);
  return [{ name: 'foundryair', atlas: A, meta: {}, lazy: true }, { name: 'foundrywheel', atlas: B, meta: {}, lazy: true }]; }

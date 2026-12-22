// All of him: the parts of the last form (_vel_all.mjs). Skipped by tools/bake_packs.mjs.
import { P } from './_vel_all.mjs';
const F = (o) => P({ part: 'face', ...o }), A = (o) => P({ part: 'arm', ...o }), M = (o) => P({ part: 'mini', ...o });
export const REACH = [230, 300, 366];
export const CLIPS = {
  back: { p: [P({ part: 'back' })], d: [1] }, horns: { p: [P({ part: 'horns' })], d: [1] }, crown: { p: [P({ part: 'crown' })], d: [1] },
  // the face: at rest, speaking (two), about to, the mouth wide with the fire in it (two), struck, hurt, and going
  face: { p: [F({ mood: 'hard' }), F({ mood: 'hard', jaw: 9 }), F({ mood: 'rage', jaw: 17 }), F({ mood: 'glad', jaw: 5 }), F({ mood: 'rage', jaw: 34, hot: 1 }), F({ mood: 'wide', jaw: 33 }), F({ mood: 'hurt', jaw: 14, crack: 2, weep: 1 }), F({ mood: 'wide', jaw: 26, crack: 3, weep: 1.6 })], d: [10, 10, 10, 10, 10, 10, 10, 10] },
  // the arm: planted; lifted; high; down at each of three places; flat, and along the floor
  rest: { p: [A({ h: [318, 20, 110], c: 0.08, d: [0.62, -0.5, 0.6], n: [0, -1, 0.1] })], d: [1] }, up: { p: [A({ h: [300, 170, 80], c: 0.7, d: [0.1, 1, 0.1] }), A({ h: [262, 262, 60], c: 1, d: [0, 1, 0.1], e: [1, -0.1, 0.2] })], d: [8, 8] },
  // (fall: the same, with the way it came still in the air)
  at: { p: REACH.map((x) => A({ h: [x, 32, 110], c: 1, d: [x > 340 ? 0.3 : 0, -1, 0.1], e: [1, 1, 0.1] })), d: [8, 8, 8] },
  fall: { p: REACH.map((x) => A({ h: [x, 32, 110], c: 1, d: [x > 340 ? 0.3 : 0, -1, 0.1], e: [1, 1, 0.1], smear: [[262, 372], [(262 + x) / 2 + 14, 300], [x + 8, 190], [x, 70]], smearR: 11, fan: [[0, 0, 1], [-30, -14, 0.7], [30, -14, 0.7]] })), d: [8, 8, 8] },
  flat: { p: [A({ h: [346, 88, 96], c: 0, d: [0.3, 0.95, 0.2], n: [-0.8, 0, 0.6], e: [1, 0.7, 0.1] }), A({ h: [336, -8, 120], c: 0.05, d: [-0.3, 0.12, 1], n: [-1, 0, -0.2], e: [1, 0.9, 0.1], smear: [[384, 196], [412, 130], [404, 60], [350, 10]], smearR: 9, fan: [[0, 0, 1], [-26, 0, 0.7], [20, 0, 0.6]] }), A({ h: [232, -8, 128], c: 0.1, d: [-0.4, 0.12, 1], n: [-1, 0, -0.3], e: [1, 0.9, 0.1], smear: [[420, 6], [372, 0], [316, -4], [250, -4]], smearR: 9, fan: [[0, 0, 1], [6, 26, 0.7], [-8, -18, 0.7]] }), A({ h: [232, -8, 128], c: 0.1, d: [-0.4, 0.12, 1], n: [-1, 0, -0.3], e: [1, 0.9, 0.1] }), A({ h: [336, -8, 120], c: 0.05, d: [-0.3, 0.12, 1], n: [-1, 0, -0.2], e: [1, 0.9, 0.1] })], d: [8, 8, 8, 8, 8] },
  hold: { p: [A({ h: [246, 214, 70], c: 0, d: [-0.1, 1, 0.2], n: [0, 0, 1], e: [1, 0, 0.2] })], d: [8] },
  m0: { p: [M({ mood: 'hard' }), M({ mood: 'rage', jaw: 26 })], d: [8, 8] }, m1: { p: [M({ mood: 'calm', turn: 0.7 }), M({ mood: 'calm', jaw: 22, turn: 0.7 })], d: [8, 8] }, m2: { p: [M({ mood: 'hurt', turn: -0.6 }), M({ mood: 'hurt', jaw: 28, turn: -0.6 })], d: [8, 8] }, m3: { p: [M({ mood: 'shut', k: 1.5 }), M({ mood: 'wide', jaw: 26, k: 1.5 })], d: [8, 8] },
};

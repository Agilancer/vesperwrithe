// All of him: the parts of the last form (_vel_all.mjs). Skipped by tools/bake_packs.mjs.
import { P } from './_vel_all.mjs';
const F = (o) => P({ part: 'face', ...o }), A = (o) => P({ part: 'arm', ...o }), M = (o) => P({ part: 'mini', ...o });
export const REACH = [230, 300, 366];
export const CLIPS = {
  back: { p: [P({ part: 'back' }), P({ part: 'back', dark: 1 })], d: [1, 1] }, horns: { p: [0, 7, 16].map((deg) => P({ part: 'horns', deg })), d: [1, 1, 1] }, crown: { p: [P({ part: 'crown' }), P({ part: 'crown', bare: 1, dark: 1 }), P({ part: 'crown', bare: 1, dark: 1, deg: 9 })], d: [1, 1, 1] },
  // (one of its towers, going over)
  top: { p: [6, 22, 42, 64, 86].map((deg) => P({ part: 'top', deg })), d: [6, 5, 4, 3, 40] },
  // the face: at rest, speaking (two), about to, the mouth wide with the fire in it (two), struck, hurt, and going
  // (and 8, 9: the furnace lit behind his teeth, before it comes; 10, going to pieces)
  face: { p: [F({ mood: 'hard' }), F({ mood: 'hard', jaw: 9 }), F({ mood: 'rage', jaw: 17 }), F({ mood: 'glad', jaw: 5 }), F({ mood: 'rage', jaw: 34, hot: 1 }), F({ mood: 'wide', jaw: 33 }), F({ mood: 'hurt', jaw: 14, crack: 2, weep: 1 }), F({ mood: 'wide', jaw: 26, crack: 3, weep: 1.6 }), F({ mood: 'rage', jaw: 7, hot: 0.6 }), F({ mood: 'rage', jaw: 23, hot: 1 }), F({ mood: 'wide', jaw: 32, crack: 7, weep: 1.6 })], d: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10] },
  // the arm: planted; lifted; high; down at each of three places; flat, and along the floor
  rest: { p: [A({ h: [318, 20, 110], c: 0.08, d: [0.62, -0.5, 0.6], n: [0, -1, 0.1] })], d: [1] }, lift: { p: [A({ h: [320, 62, 108], c: 0.25, d: [0.5, -0.7, 0.4], n: [0, -1, 0.3], e: [1, 0.5, 0.2] }), A({ h: [318, 118, 118], c: 0.55, d: [0.35, 0.6, 0.3], n: [-0.3, -0.4, 0.8], e: [1, 0.05, 1] }), A({ h: [286, 220, 70], c: 0.9, d: [0.06, 1, 0.1], e: [1, 0.24, 0.2] })], d: [4, 4, 4] },   // (between lying and high: three)
  up: { p: [A({ h: [306, 170, 84], c: 0.75, d: [0.1, 1, 0.1], e: [1, -0.12, 0.1] }), A({ h: [262, 262, 60], c: 1, d: [0, 1, 0.1], e: [1, -0.1, 0.2] })], d: [8, 8] },
  // (fall: the same, with the way it came still in the air)
  at: { p: REACH.map((x) => A({ h: [x, 32, 110], c: 1, d: [x > 340 ? 0.3 : 0, -1, 0.1], e: [1, 1, 0.1] })), d: [8, 8, 8] },
  fall: { p: REACH.map((x) => A({ h: [x, 32, 110], c: 1, d: [x > 340 ? 0.3 : 0, -1, 0.1], e: [1, 1, 0.1], swathe: [[264, 392], [(264 + x) / 2 + 16, 310], [x + 10, 190], [x, 62]], swatheR: 42 })), d: [8, 8, 8] },
  flat: { p: [A({ h: [352, 152, 84], c: 0.12, d: [0.25, 1, 0.1], n: [-0.55, 0, 0.85], e: [0.1, -1, 0.3] }), A({ h: [336, -8, 120], c: 0.05, d: [-0.3, 0.12, 1], n: [-1, 0, -0.2], e: [1, 0.9, 0.1], swathe: [[372, 230], [400, 160], [398, 90], [360, 30]], swatheR: 34 }), A({ h: [232, -8, 128], c: 0.1, d: [-0.4, 0.12, 1], n: [-1, 0, -0.3], e: [1, 0.9, 0.1], swathe: [[432, 2], [380, -2], [320, -4], [262, -4]], swatheR: 27 }), A({ h: [232, -8, 128], c: 0.1, d: [-0.4, 0.12, 1], n: [-1, 0, -0.3], e: [1, 0.9, 0.1] }), A({ h: [336, -8, 120], c: 0.05, d: [-0.3, 0.12, 1], n: [-1, 0, -0.2], e: [1, 0.9, 0.1] })], d: [8, 8, 8, 8, 8] },
  hold: { p: [A({ h: [246, 214, 70], c: 0, d: [-0.1, 1, 0.2], n: [0, 0, 1], e: [1, 0, 0.2] })], d: [8] },
  m0: { p: [M({ mood: 'hard' }), M({ mood: 'rage', jaw: 26 })], d: [8, 8] }, m1: { p: [M({ mood: 'calm', turn: 0.7 }), M({ mood: 'calm', jaw: 22, turn: 0.7 })], d: [8, 8] }, m2: { p: [M({ mood: 'hurt', turn: -0.6 }), M({ mood: 'hurt', jaw: 28, turn: -0.6 })], d: [8, 8] }, m3: { p: [M({ mood: 'shut', k: 1.5 }), M({ mood: 'wide', jaw: 26, k: 1.5 })], d: [8, 8] },
};

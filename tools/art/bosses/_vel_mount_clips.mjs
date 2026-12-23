// The Larger Still's parts and their motions (_vel_mount.mjs). An arm is one of the right-hand three: a0 the high one (it
// hammers), a1 the middle one (it holds his cup, and slaps), a2 the low one (it props him up, and sweeps). `at` frames are where
// a fist can come down, by how far out. Skipped by tools/bake_packs.mjs.
import { P } from './_vel_mount.mjs';
const B = (o) => P({ part: 'body', ...o }), H = (o) => P({ part: 'head', ...o }), A = (s, o) => P({ part: 'arm', s, ...o });
export const REACH = [128, 170, 212, 250];
const T = (t, m) => [H({ turn: t, mood: 'hard', jaw: 0, ...m }), H({ turn: t, mood: 'rage', jaw: 26, hot: 1, hd: -6 })];
export const CLIPS = {
  body: { p: [B({}), B({ breath: 0.6 }), B({ breath: 1 }), B({ breath: 0.5 })], d: [12, 10, 14, 10], loop: 1 },
  // (he fills himself for a blow, and goes down on it)
  heave: { p: [B({ breath: 1.9 }), B({ breath: -1.5 })], d: [8, 8] },
  gape: { p: [B({ gape: 0.12, breath: 1 }), B({ gape: 0.5, breath: 1.6 }), B({ gape: 1, breath: 2 }), B({ gape: 0.92, breath: 1.7 })], d: [8, 6, 5, 5] },
  choke: { p: [B({ gape: 0.62, choke: 1, hurt: 1, breath: 1 }), B({ gape: 0.48, choke: 1, hurt: -0.6, breath: 0 })], d: [8, 8], loop: 1 },
  h0: { p: T(0), d: [9, 9] }, h1: { p: T(0.5), d: [9, 9] }, h2: { p: T(1), d: [9, 9] },
  hsuck: { p: [H({ turn: 0, mood: 'glad', jaw: 4, hd: 12, drop: 5 }), H({ turn: 0, mood: 'glad', jaw: 12, hd: 8, drop: 4 })], d: [8, 8], loop: 1 },
  hchoke: { p: [H({ turn: 0.3, mood: 'wide', jaw: 30, hd: -14, drop: -3, roll: 6 }), H({ turn: -0.3, mood: 'wide', jaw: 24, hd: -8, drop: 2, roll: -6 })], d: [7, 7], loop: 1 },
  hhurt: { p: [H({ turn: 0.4, mood: 'hurt', jaw: 16, hd: 10, drop: 6, roll: -6 })], d: [20] },
  // the high arm: at rest on his hip; up; held; down at each of four places; and hauled off the floor again
  a0: { p: [A(0, { h: [176, 74, 70], c: 0.85, d: [-0.7, -0.5, 0.4], e: [1, 0.5, 0.2] }), A(0, { h: [178, 82, 70], c: 0.85, d: [-0.7, -0.5, 0.4], e: [1, 0.6, 0.2] })], d: [22, 22], loop: 1 },
  a0up: { p: [A(0, { h: [184, 168, 60], c: 0.9, d: [0.2, 1, 0.1], e: [1, -0.4, 0.2] }), A(0, { h: [150, 238, 46], c: 1, d: [0, 1, 0.1], e: [1, 0.1, 0.2] }), A(0, { h: [206, 230, 46], c: 1, d: [0.3, 1, 0.1], e: [1, 0, 0.2] })], d: [8, 8, 8] },
  a0fall: { p: REACH.map((x) => A(0, { h: [x, 46, 74], c: 1, d: [x > 200 ? 0.35 : 0.05, -1, 0.1], e: [1, 0.9, 0.1], swathe: [[208, 296], [(208 + x) / 2 + 14, 236], [x + 8, 150], [x, 58]], swatheR: 27 })), d: [8, 8, 8, 8] },
  a0at: { p: REACH.map((x) => A(0, { h: [x, 46, 74], c: 1, d: [x > 200 ? 0.35 : 0.05, -1, 0.1], e: [1, 0.9, 0.1] })), d: [8, 8, 8, 8] },
  a0back: { p: REACH.map((x) => A(0, { h: [(x + 178) / 2, 96, 74], c: 0.92, d: [-0.3, -0.9, 0.3], e: [1, 0.5, 0.2] })), d: [8, 8, 8, 8] },
  // the middle arm: his cup, and a drink out of it; drawn back; the slap, at the height of a man's chest; the end of it
  a1: { p: [A(1, { h: [176, 88, 86], c: 0.35, d: [0.1, 0.9, 0.4], e: [1, -0.6, 0.2], cup: 1 }), A(1, { h: [176, 91, 86], c: 0.35, d: [0.1, 0.9, 0.4], e: [1, -0.6, 0.2], cup: 1 })], d: [20, 20], loop: 1 },
  a1sip: { p: [A(1, { h: [104, 128, 112], c: 0.35, d: [-0.7, 0.7, 0.2], e: [1, -0.8, 0.4], cup: 1 }), A(1, { h: [70, 146, 122], c: 0.35, d: [-0.9, 0.4, 0.1], e: [1, -0.7, 0.4], cup: 1 })], d: [10, 24] },
  // he has finished it, and the cup is yours: back over his shoulder, away, and his hand still open after it
  a1toss: { p: [A(1, { h: [112, 176, 92], c: 0.35, d: [-0.5, 0.85, 0.2], e: [1, -0.4, 0.5], cup: 1 }), A(1, { h: [98, 186, 84], c: 0.4, d: [-0.8, 0.6, 0.1], e: [1, -0.3, 0.6], cup: 1 }), A(1, { h: [206, 158, 100], c: 0.05, d: [0.9, 0.3, 0.1], n: [0, -0.4, 1], e: [0.7, 0.5, 0.4] }), A(1, { h: [220, 112, 88], c: 0.2, d: [0.8, -0.5, 0.2], n: [0, 0.3, 1], e: [0.7, 0.6, 0.3] })], d: [10, 12, 6, 16] },
  a1slap: { p: [A(1, { h: [96, 96, 118], c: 0.05, d: [-0.6, 0.6, 0.4], n: [-0.2, 0, 1], e: [1, -0.2, 0.7] }), A(1, { h: [70, 82, 126], c: 0, d: [-1, 0.2, 0.2], n: [-0.1, 0, 1], e: [1, -0.2, 0.8] }), A(1, { h: [194, 76, 96], c: 0, d: [1, 0, 0.2], n: [0, 0, 1], e: [0.6, 1, 0.4], swathe: [[40, 112], [84, 92], [144, 78], [212, 76]], swatheR: 20 }), A(1, { h: [222, 80, 60], c: 0.15, d: [1, 0.3, -0.2], n: [0, 0.2, 1], e: [0.4, 1, 0.4] }), A(1, { h: [212, 84, 74], c: 0.3, d: [0.8, 0.6, 0], n: [-0.2, 0.2, 1], e: [0.8, 0.4, 0.3] }), A(1, { h: [190, 90, 84], c: 0.4, d: [0.4, 0.9, 0.2], n: [-0.3, 0, 1], e: [1, -0.3, 0.2] })], d: [9, 20, 6, 14, 5, 5] },
  // the low arm: his weight is on it; laid out along the floor to its whole length, the hand on edge; dragged in over it
  a2: { p: [A(2, { h: [156, 17, 92], c: 0.12, d: [0.8, -0.35, 0.5], n: [0, -1, 0], e: [1, 0.9, 0.1] }), A(2, { h: [156, 17, 92], c: 0.12, d: [0.8, -0.35, 0.5], n: [0, -1, 0], e: [1, 1.1, 0.1] })], d: [24, 24], loop: 1 },
  a2sweep: { p: [A(2, { h: [224, 34, 80], c: 0.1, d: [1, 0.1, 0.2], n: [-0.3, -0.6, 0.6], e: [0.6, 0.9, 0.2] }), A(2, { h: [246, 15, 76], c: 0, d: [1, 0.05, 0.2], n: [-0.7, -0.2, 0.7], e: [0.4, 1, 0.1] }), A(2, { h: [170, 17, 108], c: 0.05, d: [0.5, 0, 1], n: [-1, 0, 0.4], e: [1, 0.7, 0.2], swathe: [[312, 22], [264, 19], [220, 18], [178, 18]], swatheR: 15 }), A(2, { h: [112, 17, 122], c: 0.1, d: [0.1, 0, 1], n: [-1, 0, 0.1], e: [1, 0.7, 0.1], swathe: [[310, 20], [240, 18], [180, 18], [120, 18]], swatheR: 15 }), A(2, { h: [112, 17, 122], c: 0.2, d: [0.1, 0, 1], n: [-1, 0, 0.1], e: [1, 0.7, 0.1] }), A(2, { h: [136, 24, 108], c: 0.15, d: [0.5, -0.2, 0.8], n: [-0.4, -0.8, 0.2], e: [1, 0.8, 0.1] })], d: [9, 20, 4, 4, 14, 6] },
  // all of them flung out: he is choking, or he is about to be larger
  aout: { p: [A(0, { h: [196, 206, 40], c: 0, d: [0.6, 0.9, 0.1], n: [0, 0, 1], e: [1, -0.3, 0.2] }), A(1, { h: [232, 118, 56], c: 0, d: [1, 0.35, 0.1], n: [0, 0, 1], e: [0.6, 0.9, 0.2] }), A(2, { h: [226, 44, 70], c: 0, d: [1, 0, 0.2], n: [0, 0, 1], e: [0.6, 1, 0.2] })], d: [8, 8, 8] },
};

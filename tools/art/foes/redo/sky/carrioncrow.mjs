// The Crow Flock, remade: hooded crows off the battlements, a third less than the Rampart Raven and nobody's: grey in the body as if they went in an old waistcoat, with
// the wings, the hood and the bib of a common crow. One is nothing much. There is never one.
import { PAL, bakeTable, casts, S, TAU } from '../small/_small.mjs';
import { bird, flap } from './raven.mjs';
const { FOES_ELEMENTS: FE, PHOBOS: P0 } = PAL, CR = FE.crow, AS = P0.ash, RG = P0.rag;
const paint = bird({ k: 0.74, nc: 1, bl: 2, RV: [CR[0], CR[1], CR[2], RG[4], CR[3], CR[4], AS[5]], BD: [CR[1], CR[2], CR[3], CR[4], AS[4], AS[5], AS[5]] });
export { paint };
export const K = { w: 6, h: 12, back: -90, low: 60 };
const TK = { fn: [-5, 5.4, 60], ff: [-8, 4.4, 60], gr: 0.9 }, row = (i, o = {}) => flap(0.25 + i / 6, { ...(i === 2 || i === 4 ? { wg: i === 2 ? [22, 4] : [-14, 0], sw: 52, sf: 70, hang: 4 }  : i === 1 ? { wg: [50, 40], sw: 24, op: 0.85 } : {}), h: 12 - S((0.25 + i / 6) * TAU) * 1.8, pt: 2, hd: [0, -4], hk: 0.1, ...TK, ...o }), dead = (o) => ({ ey: 0, lies: 1, hl: 5, gr: 0.9, ...o });
const TABLE = {
  walk: { loop: true, speed: 0, keys: [0, 1, 2, 3, 4, 5].map((i) => [4, row(i)]) },
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, row(i, { pt: -8 })]) },
  // new: one of them drops out of the line: it stands on its tail in the air, its bill wide, and lets the rest know
  attack: { tell: [1, 'glint', 30, [10, -18, 8, 8]], sfx: { 0: 'caw', 2: 'caw' }, keys: [[5, { h: 13, pt: -24, hd: [0, 8], wg: [54, 58], sw: 26, sf: 0, fan: 0.9, tt: 16, fn: [3, 8], ff: [0, 8.6], gr: 0.2, bk: 0.9, hk: 0.5 }], ...[0, 1, 2, 3].map((i) => [8, { h: 14 + (i & 1), pt: -46, hd: [0, 20], wg: [[72, 48, 74, 52][i], [84, 74, 86, 76][i]], sw: 34, sf: 2, hang: 6, hf: 0, fan: 1, tt: 28, fn: [6, 6.6, -26], ff: [3.4, 7.6, -20], gr: 0, bk: 2 - (i & 1) * 0.3, hk: 1, ey: 2 }])] },
  // and comes down the line of its bill
  stoop: { loop: true, sfx: {}, hit: { 0: [-4, -16, 18, 14], 1: [-4, -16, 18, 14] }, keys: [0, 1].map((i) => [3, { h: 11, pt: 26, hd: [0, -12], wg: [40 - i * 6, 48 - i * 6], sw: 56, sf: 42, op: 0.45, fan: 0.1, ey: 2, bk: 0.4, ...TK }]) },
  // it has missed, or it has not: it labours up again
  climb: { loop: true, sfx: { 0: 'swing' }, keys: [0, 1, 2, 3].map((i) => [4, flap(0.25 + i / 4, { h: 12 - S((0.25 + i / 4) * TAU) * 2.2, pt: -32, hd: [0, 24], bk: 0.4, hk: 0, fan: 0.8, tt: 14, ...(i & 1 ? { sf: 70, sw: 40 } : {}), fn: [-3, 7, 40], ff: [-5, 6, 40], gr: 0.4 })]) },
  // it shuts its wings and drops like a glove
  guard: { sfx: { 0: 'swing' }, keys: [[4, { h: 14, pt: -20, hd: [0, 12], wrap: 0.6, ...TK }], [12, { h: 13, pt: -34, hd: [0, 24], wrap: 1, fan: 0.2, tt: 20, ...TK, ey: 2, hk: 0, body: [-7, -20, 15, 18] }], [10, { h: 13, pt: -30, hd: [0, 22], wrap: 1, fan: 0.2, tt: 20, ...TK, ey: 2, hk: 0, body: [-7, -20, 15, 18] }], [4, row(1)]] },
  jolt: { sfx: { 0: 'caw' }, keys: [[4, { x: -4, h: 13, pt: -58, hd: [0, 36], wrap: 1, fan: 1, tt: 40, bk: 1, hk: 0, fn: [6, 8.6], ff: [3, 9.6], gr: 0.6, body: [-10, -20, 16, 18] }], [5, { x: -2, h: 13.4, pt: -40, hd: [0, 26], wrap: 1, fan: 0.6, tt: 30, hk: 0, ...TK, body: [-8, -20, 15, 18] }], [4, row(1)]] },
  hurt: { sfx: { 0: 'caw' }, keys: [[4, { x: -4, h: 14, pt: -40, hd: [0, -6], wg: [64, -40], sw: 38, sf: -10, fan: 1, bk: 1.6, ey: 0, hk: 1, fn: [6, 7, -20], ff: [3, 8], gr: 0 }], [6, { x: -2, h: 12, pt: 4, hd: [0, 8], wg: [-24, 30], sw: 24, op: 1, fan: 0.6 }]] },
  death: { sfx: { 0: 'caw', 2: 'thud' }, keys: [[5, { h: 14, pt: -50, hd: [0, 6], wg: [70, -36], sw: 38, sf: -10, fan: 1, bk: 1.6, ey: 2, hk: 1, fn: [6, 7, -20], ff: [3, 8], gr: 0 }], [8, { h: 11, pt: 44, hd: [0, 10], wg: [66, 30], sw: 20, op: 0.8, fan: 0.6, ey: 0, fn: [-3, 6], ff: [-5, 5] }], [5, dead({ h: 6.4, pt: 8, roll: 120, hd: [0, -8], wg: [-30, 30], sw: 10, op: 1, hang: 20, fan: 0.8, bk: 1, fn: [2, -6, -70], ff: [-2, -5, -70] })], [6, dead({ h: 5.2, pt: 4, roll: 156, hd: [0, -4], wg: [-16, 20], sw: 6, op: 1, hang: 26, fan: 0.8, bk: 1, fn: [3, -10, -80], ff: [-2, -9, -80] })], [36, dead({ h: 5, pt: 3, roll: 160, hd: [0, 0], wg: [-10, 12], sw: 6, op: 1, hang: 30, fan: 0.8, bk: 0.9, fn: [3, -10, -90], ff: [-2, -8.6, -90] })]] },
};
export const bakeKind = (only) => bakeTable(K, paint, casts(TABLE), only);

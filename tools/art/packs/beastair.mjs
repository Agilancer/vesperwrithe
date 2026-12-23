// The Menagerie's living beasts (src/beastair.js keeps them; their painters are tools/art/castle/beasts.mjs).
import { Atlas } from '../px.mjs';
import { Town } from '../town_light.mjs';
import * as W from '../castle/beasts.mjs';
const cell = (A, name, w, h, ox, oy, fn, L) => { const P = { lamps: L || [{ x: ox + w * 0.42, y: oy - h * 0.8, z: 70, r: Math.max(w, h) * 1.5 + 60, k: K0, rake: 1, free: 1 }], lights: [], moon: 0.7, FLY: 4000 }, K = new Town(P, 0, 0, w, h); K.P = P; fn(K); A.add(name, K.shine(), { ox, oy }); };
import { E, F } from '../castle/spirework.mjs';
const DG = [E.stone[0], E.stone[2], E.stone[3], E.stone[5], E.stone[6], E.stone[7]], BR = [E.hall[0], E.wood[0], E.wood[1], E.wood[2], E.wood[3], F.apron[4]];
const { sin, cos, PI } = Math, TAU = 2 * PI;
let K0 = 0.9;   // (they are kept dimmer than anything that comes at him)
export function bakePack() { const A = new Atlas(1024);
  for (let i = 0; i < 8; i++) { const u = i / 8; cell(A, 'eleph_' + i, 176, 112, 82, 108, (K) => W.elephant(K, 82, 108, { ear: 0.5 - 0.5 * cos(u * TAU), s: sin(u * TAU) })); }
  for (const [i, n, j, w, shut] of [[0, 0, 0, 0, 0], [1, 0, 1.6, 0, 0], [2, 0.5, 0, 0.6, 0], [3, 1, 1.6, 1, 0], [4, 0.5, 0, 0.3, 1], [5, -0.5, 1.6, 0, 0], [6, -1, 0, 0, 0]]) cell(A, 'gir_' + i, 128, 190, 54, 186, (K) => W.giraffe(K, 54, 186, { n, j, w, shut }));
  [[0, 0, 0, 0], [0.5, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 1], [0.5, 0.5, 0, 0], [0, 1, 0, 0], [0.5, 1, 0, 0.6], [1, 1, 0.5, 0], [1, 1, 1, 0]].forEach(([br, up, gape, tl], i) => cell(A, 'lion_' + i, 128, 58, 74, 54, (K) => W.lion(K, 74, 54, { br, up, gape, tl })));
  for (const [n, c] of [['owl', 'brown'], ['snow', 'white']]) [[0, 0], [-1, 0], [1, 0], [0, 1]].forEach(([d, s], i) => cell(A, n + '_' + i, 26, 40, 13, 34, (K) => W.owl(K, 13, 34, d, s, { c })));
  for (const [n, c, w] of [['macr', 'red', 'blue'], ['macb', 'blue', 'gold'], ['macg', 'green', 'red']]) for (let h = 0; h < 3; h++) cell(A, n + '_' + h, 36, 60, 18, 32, (K) => W.macaw(K, 18, 32, h, { c, w }));
  for (const [n, c] of [['bw', 'white'], ['br', 'red'], ['bb', 'blue'], ['bg', 'gold']]) for (let k = 0; k < 4; k++) cell(A, n + '_' + k, 30, 30, 15, 15, (K) => W.wing(K, 15, 15, k, { c }), [{ x: 14, y: -8, z: 60, r: 90, k: 0.42, rake: 1, free: 1 }]);
  for (let i = 0; i < 3; i++) { cell(A, 'pea_' + i, 100, 76, 50, 72, (K) => W.peacock(K, 50, 72, i - 1));  cell(A, 'bear_' + i, 116, 60, 58, 54, (K) => W.curled(K, 58, 54, i / 2, { s: 2.1, round: 1, R: BR, b: 2.4 })); cell(A, 'cat_' + i, 46, 46, 22, 24, (K) => W.moggy(K, 22, 24, i - 1)); cell(A, 'hawk_' + i, 40, 46, 20, 36, (K) => W.hawk(K, 20, 36, i - 1)); } cell(A, 'cat_3', 46, 46, 22, 24, (K) => W.moggy(K, 22, 24, 0, 1)); cell(A, 'hawk_3', 40, 46, 20, 36, (K) => W.hawk(K, 20, 36, 0, 1));
  for (let i = 0; i < 8; i++) cell(A, 'tig_' + i, 118, 54, 66, 50, (K) => W.tiger(K, 66, 50, i / 8)); cell(A, 'tig_8', 118, 54, 66, 50, (K) => W.tiger(K, 66, 50, 0.05, { turn: 1 })); for (let i = 0; i < 5; i++) cell(A, 'mon_' + i, 66, 132, 33, 0, (K) => W.monkey(K, 33, 0, (i - 2) / 2)); cell(A, 'mon_5', 66, 132, 33, 0, (K) => W.monkey(K, 33, 0, 0, 1));
  for (let i = 0; i < 10; i++) cell(A, 'pyth_' + i, 176, 40, 80, 34, (K) => W.python(K, 80, 34, i / 10));
  for (const [n, o] of [['dog', { b: 2.8 }], ['dogg', { R: DG, b: 2.2 }]]) [[0, 0], [0.5, 0], [1, 0], [0.4, 0.5], [0.3, 1], [0.6, 1], [0.3, 1, 1], [0.3, 1, 0, 1]].forEach(([br, up, shut, ear], i) => cell(A, n + '_' + i, 80, 42, 42, 36, (K) => W.hound(K, 42, 36, { ...o, br, up, shut, ear })));
  [[0, 0], [1, 0.8], [4, 0.4], [8, 0], [0, 0, 1]].forEach(([d, br, ear], i) => cell(A, 'rhi_' + i, 148, 74, 68, 70, (K) => W.rhino(K, 68, 70, { d, br, ear }))); for (let i = 0; i < 3; i++) cell(A, 'stk_' + i, 62, 76, 28, 70, (K) => W.stork(K, 28, 70, i)); cell(A, 'stn_0', 62, 52, 28, 46, (K) => W.stork(K, 28, 60, 0, { sit: 1 })); cell(A, 'stn_1', 62, 52, 28, 46, (K) => W.stork(K, 28, 60, 2, { sit: 1 }));
  return [{ name: 'beastair', atlas: A, meta: {}, lazy: true }]; }

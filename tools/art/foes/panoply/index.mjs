// Every knight on the new bones, enlisted for the passes they share (registry.mjs), with their techniques and missiles.
import { enlist, KNIGHTS } from './registry.mjs';
import { techniques, bakeTechniques } from './techs.mjs';
import { PAL, V3 } from './body.mjs';
import { flying } from './shots.mjs';
import * as axe from './axeknight.mjs';
import * as gar from './garrison.mjs';
import * as iron from './ironguard.mjs';
import * as sworn from './sworn.mjs';
import * as oath from './oathbound.mjs';
import * as dead from './dead.mjs';
import * as great from './great.mjs';
const FL = PAL.ENV.flame, FR = PAL.FOES_GARRISON.frost, BO = PAL.PHOBOS.bone;
export const rigs = { axeknight: axe.rig, ...gar.rigs, ...iron.rigs, ...sworn.rigs, ...oath.rigs, ...dead.rigs, ...great.rigs };
export const kinds = { axeknight: axe.kind, ...gar.kinds, ...iron.kinds, ...sworn.kinds, ...oath.kinds, ...dead.kinds, ...great.kinds };
// the arbalest's techniques are shots: the aim of his own clip, one bolt loosed or three
const shoot = (P, n) => { const at = (s) => [4 + s, 45, 11], A = { hip: [-2, 32], lean: 1, yaw: 58, w: 90, both: 12, fn: [10, 0, 0], ff: [-9, 0, 0], pn: [-0.6, 0.6, 0.7] }, S = [[P({ ...A, hip: [-1, 33], hn: [6, 36, 11], w: 84 })], [P({ ...A, hn: at(1) })], [P({ ...A, hn: at(0), hip: [-3, 31], eye: 1 })], [P({ ...A, hn: at(0), hip: [-3, 31], eye: 1 })]]; for (const t of [0, 1, 2]) S.push([P({ ...A, hn: at(-3 - t * 0.5), span: 0, hip: [-4, 31.6], lean: -4, ha: 6, extra: (c) => { for (let j = 0; j < n; j++) { const y = 46 + (j - (n - 1) / 2) * 8, x = 34 + t * 17 - Math.abs(j - (n - 1) / 2) * 5; c.tube([[(x - 7) * c.k, -y * c.k, 9], [(x + 7) * c.k, -y * c.k, 9]], [0.9, 0.9], (q) => (q.q < 0.25 ? BO[4] : PAL.ENV.wood[4]), 'ground'); c.tube([[(x + 7) * c.k, -y * c.k, 9], [(x + 12) * c.k, -y * c.k, 9]], [1.7, 0.3], () => PAL.FOES_GARRISON.steel[5], 'ground'); } } }), { hit: [18 + t * 17, -46 - n * 5, 36, n * 10 + 4] }]); S.push([P({ span: 0, hip: [-2, 32.6], hn: [6, 34, 11], w: 88 })], [P()]); return S; };
const T = (id, o) => { const make = techniques(rigs[id], o); return { moves: make, bake: (page, names) => bakeTechniques(page, id, rigs[id], make, names) }; };
enlist(rigs, {
  axeknight: T('axeknight', { s0: 12 }), shieldknight: T('shieldknight', { s0: 13 }), halberdier: T('halberdier', { grip: 14, s0: 32, reach: 13, h0: 18 }), greatknight: T('greatknight', { grip: 6, s0: 18 }), lancer: T('lancer', { s0: 34, h0: 10 }), flailknight: T('flailknight', { ball: 1 }),
  crossbowman: T('crossbowman', { reach: 11, h0: 0, x: { shoot } }), hollowchamp: T('hollowchamp', { s0: 16 }), executioner: T('executioner', { grip: 11, s0: 18 }), bannerknight: T('bannerknight', { s0: 28, h0: 10 }), bellwarden: T('bellwarden', { grip: 10, s0: 14 }), squire: T('squire', { s0: 8, h0: 0 }), hammerknight: T('hammerknight', { grip: 12, s0: 20, pad: 7 }), javelineer: T('javelineer', { s0: 8, h0: 0, x: { missile: gar.javelin } }),
  charnelknight: T('charnelknight', { s0: 14, x: { ground: BO } }), barnacleknight: T('barnacleknight', { grip: 9, s0: 15, pad: 8 }), hellknight: T('hellknight', { grip: 6, s0: 17, x: { fire: 1 } }), glacialknight: T('glacialknight', { s0: 32, h0: 6, x: { ground: FR } }), hollowplate: T('hollowplate', { s0: 12 }), chainchampion: T('chainchampion', { ball: 1 }),
});
export const missiles = {
  axe: () => flying(rigs.axeknight, axe.waraxe, 8, 84, 8), jav: () => flying(rigs.javelineer, gar.javelin, 16, 64, 4), vow: () => flying(rigs.vowblade, sworn.vowsword, 12, 92, 18), harness: (n) => flying(rigs.hollowplate, dead.harnessSword, n, 80, 15),
  bolt: () => flying(rigs.crossbowman, (c, h, U) => { const { add } = V3; c.tube([add(h, U, -7 * c.k), add(h, U, 7 * c.k)], [0.85, 0.85], (q) => (q.q < 0.28 && Math.abs(q.s) > 0.1 ? BO[4] : PAL.ENV.wood[4]), 'w'); c.tube([add(h, U, -7 * c.k), add(h, U, -2.6 * c.k)], [1.9, 1.2], (q) => (Math.abs(q.s) > 0.45 ? BO[4] : 0), 'w', { flat0: true }); c.tube([add(h, U, 7 * c.k), add(h, U, 12 * c.k)], [1.7, 0.3], () => PAL.FOES_GARRISON.steel[5], 'w'); }, 16, 36, 1),
  arrow: () => flying(rigs.greatbow, (c, h, U) => { const { add } = V3, GN = PAL.PHOBOS.forest; c.tube([add(h, U, -14 * c.k), add(h, U, 12 * c.k)], [0.8, 0.8], () => PAL.ENV.wood[4], 'w'); c.tube([add(h, U, -14 * c.k), add(h, U, -7 * c.k)], [2.1, 1.3], (q) => (Math.abs(q.s) > 0.36 ? GN[q.s > 0 ? 5 : 3] : 0), 'w', { flat0: true }); c.tube([add(h, U, 12 * c.k), add(h, U, 18 * c.k)], [2, 0.3], () => PAL.FOES_GARRISON.steel[5], 'w'); }, 16, 56, 0),
};
export { KNIGHTS };

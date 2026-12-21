// How hard a weapon hits, weighed by how long it takes to swing.
//
// A blow is the weapon's own attack (as its kind hits: `K`) and its edge, then his strength and the arms' attack gift,
// counted by the swing's length: a knife that is back in his hand in six ticks takes a slice of them, a colossal blade
// that takes thirty takes twice a sword's. So strength adds the same damage a second whatever he holds, and the kinds
// stand where `PLACE` sets them against a sword, which hits as it always has (K 1, weight 1):
//   daggers, knives, fists     a little ahead: he must stand in to use them
//   swords, maces, spears ...  level
//   whips and the two-handers  a touch under: they reach further and take a crowd at once
//   thrown things              under again: they fly
//   bows, crossbows, pistols   lowest: he is out of reach when he looses them
// No weapon swings any faster or slower for it; the forging in src/arms.js is untouched (this is laid over it).
// `K` is fitted on the real swings by `node tools/weapon_dps.mjs fit` (each kind's middle weapon, pressed as fast as the
// game takes it); refit and paste it if the forging or the swings change. The book shows `armAtk`, what he hits with.
import { WEAPONS } from './state.js';

// the tick from which a new attack may cut the settle short (never before its last striking frame is over: a heavy blow
// keeps its weight); by the swing's name, its class, or its kind (a javelin is a full cast, a flask a lob: neither is
// flicked out like a knife)
export const CANCEL = { slash: 14, crush: 17, heavy: 26, thrust: 16, stab: 7, whip: 15, throw: 12, shoot: 18 };
export const TYPE_CANCEL = { javelin: 20, flask: 16 };
const REF = 14;   // a sword's swing, in ticks

// where each kind stands, in damage a second against a sword's
export const PLACE = {
  dagger: 1.15, knife: 1.15, fist: 1.15,
  sword: 1, sabre: 1, katana: 1, mace: 1, hammer: 1, axe: 1, morningstar: 1, rod: 1, rapier: 1, estoc: 1, spear: 1, halberd: 1,
  whip: 0.95, chain: 0.95, greatsword: 0.95, greataxe: 0.95, greathammer: 0.95, colossal: 0.95,
  throw: 0.9, glaive: 0.9, flask: 0.9, javelin: 0.9,
  bow: 0.8, pistol: 0.8, crossbow: 0.8,
};
// the weapon's own attack, as its kind hits (fitted: see above)
export const K = {
  sword: 1, dagger: 0.85, mace: 1.23, rapier: 1.46, sabre: 1.04, greatsword: 1.22, whip: 1.56, chain: 1.34, throw: 1, pistol: 1.77,
  katana: 1.04, estoc: 1.34, knife: 0.98, morningstar: 1.09, hammer: 1.17, axe: 1.16, greataxe: 1.06, greathammer: 1.1, spear: 1.18,
  halberd: 1.05, crossbow: 1.71, fist: 0.85, rod: 1.21, bow: 1.55, colossal: 1, glaive: 0.83, javelin: 1.17, flask: 1.4,
};

// how many ticks a swing of it takes before the next may start (at the weapon's own speed; a gift of quickness is not
// counted, so it still adds what it says)
export const swingTicks = (w) => (TYPE_CANCEL[w.type] || CANCEL[w.anim] || CANCEL[w.cls] || REF) / (w.speed || 1);
// the weapon's attack as he hits with it
export const atkOf = (w) => Math.round(w.atk * (K[w.type] ?? 1));
export const armAtk = (id) => (WEAPONS[id] ? atkOf(WEAPONS[id]) : 0);
// what his strength and the arms' attack gift add to one blow of it
export const strPart = (id, str, atkGift = 0) => { const w = WEAPONS[id]; if (!w) return 0; return Math.floor((str * 0.6 + atkGift) * (PLACE[w.type] ?? 1) * (swingTicks(w) / REF)); };

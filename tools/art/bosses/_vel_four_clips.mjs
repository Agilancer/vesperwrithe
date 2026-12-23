// All Four of Him: each head's looks (n0..n3), the wheels of the necks, the heap (_vel_four.mjs). Skipped by tools/bake_packs.mjs.
import { P } from './_vel_four.mjs';
const H = (who, o) => P({ who, ...o }), set = (who, m) => ({ p: [H(who, { ...m }), H(who, { ...m, jaw: 13 }), H(who, { ...m, turn: 0.1 }), H(who, { ...m, ...[{ mood: 'hard', hd: 27 }, { mood: 'rage', hd: -24, jaw: 26 }, { mood: 'rage', hd: -22, jaw: 17, hot: 1 }, { mood: 'shut', hd: 14, weep: 1.4 }][who] }), H(who, { ...m, ...[{ mood: 'wide', hd: 4, jaw: 6 }, { mood: 'rage', hd: 34, jaw: 34 }, { mood: 'rage', hd: 6, jaw: 34, hot: 1, blow: 24 }, { mood: 'hurt', hd: -12, jaw: 30, weep: 2.4 }][who] }), H(who, { mood: 'wide', jaw: 28, hd: -20, roll: 6 }), H(who, { mood: 'shut', jaw: 18, hd: 24, glass: 3 }), ...[[], [H(1, { mood: 'rage', hd: 30, jaw: 6 })], [H(2, { mood: 'rage', hd: -22, jaw: 24, hot: 1.5 }), H(2, { mood: 'rage', hd: -20, jaw: 31, hot: 2.2 })], []][who]], d: [10, 10, 10, 10, 10, 10, 10, 10, 10].slice(0, [7, 8, 9, 7][who]) });
export const RAD = [40, 36, 31, 26, 21];
const N = (o) => ({ p: RAD.map((r) => P({ part: 'neck', r, ...o })), d: [1, 1, 1, 1, 1] }), D = (who, m) => ({ p: [H(who, { ...m, dim: 1 }), H(who, { ...m, jaw: 13, dim: 1 })], d: [10, 10] });
const MO = [{ mood: 'calm' }, { mood: 'hard' }, { mood: 'rage', jaw: 5, hot: 1 }, { mood: 'hurt', weep: 1, jaw: 4 }];
// n<who>: 0 at rest, 1 speaking, 2 seen from the front, 3 about to, 4 at it, 5 struck, 6 dead; and the cross one's 7, his teeth
// shut on it; the raging one's 7 and 8, the fire coming up into his mouth. o<who>: the same two, a step darker, for when it is not his turn. The necks: as they are, darker (spent, or not
// his turn), and with the fire coming up
export const CLIPS = { ...Object.fromEntries(MO.flatMap((m, i) => [['n' + i, set(i, m)], ['o' + i, D(i, m)]])),
  neck: N({}), neckb: N({ lit: 1 }), neckd: N({ dim: 1 }), neckh: N({ hot: 1 }), heap: { p: [P({ part: 'heap' }), P({ part: 'heap', breath: 1 }), P({ part: 'heap', breath: 2 })], d: [12, 12, 12] } };

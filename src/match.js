// How far he is past the man who came to a place by the road, for whatever is to be as hard for him now as it was then: the lords met again in the Trials (src/trials.js) and
// the second night (src/night.js). MAN is that man, by the level of the place's foes: his life, what one sword blow of his does, and what he wears (tools/balance.mjs, its
// columns life, atk and def). What he does now is weighed by the time his weapon takes, so a slow one is not punished for it.
import { G, WEAPONS, clamp } from './state.js';
import { atkPower } from './player.js';
import { defence } from './magic.js';
import { swingTicks } from './heft.js';

const MAN = [[60, 10, 5], [77, 12, 5], [90, 13, 6], [122, 21, 12], [165, 24, 12], [200, 28, 17], [215, 33, 20], [225, 35, 23], [237, 36, 23], [252, 39, 26], [265, 40, 27], [285, 41, 30], [297, 41, 30], [315, 44, 32], [330, 45, 33], [347, 50, 34], [360, 50, 34], [375, 52, 37], [387, 52, 37], [402, 56, 38], [420, 57, 38], [432, 61, 42], [447, 62, 42], [460, 64, 45]];
export const manAt = (lv) => { const [life, atk, def] = MAN[clamp(Math.round(lv || 0), 0, MAN.length - 1)]; return { life, atk, def }; };
export const heNow = () => { const w = WEAPONS[G.save.equip]; return { life: G.save.hpMax, atk: (atkPower() * 14) / (w ? swingTicks(w) : 14), def: defence() }; };
// what a foe's life is multiplied by, for it to take as many of his blows as it took then
export const lifeFor = (he, lv) => clamp(he.atk / manAt(lv).atk, 1, 12);
// what its blow is multiplied by (after his armour has had its share: src/state.js wound), for one of `a` to take as much of his life as it took then
export const biteFor = (he, lv, a) => { const m = manAt(lv); return Math.max(1, (he.life / m.life) * ((a + 3 * he.def) / (a + 3 * m.def))); };

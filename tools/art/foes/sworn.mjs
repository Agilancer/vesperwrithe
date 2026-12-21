// The Sworn (atlas foe_sworn): the Iron Garrison's three great armours, the Vowblade, the Vesperguard and the
// Knellwarden, painted on the plate rig (one file each, tools/art/foes/_<kind>.mjs). They fight as the garrison does
// (src/foes/knights.js) and keep an atlas of their own, with the missiles they throw: the vow-sword at its twelve
// angles and the knell's toll.
import { Atlas } from '../px.mjs';
import { bakeFamily, keepTones } from './_garrison.mjs';
import { knellwarden } from './_knellwarden.mjs';
import { vesperguard } from './_vesperguard.mjs';
import { vowblade, spinning } from './_vowblade.mjs';
import { toll } from './knights.mjs';

export function bake() {
  return keepTones(bakeFamily('sw', { vowblade, vesperguard, knellwarden }, new Atlas(2048), { shots: { vow: spinning, toll } }));
}

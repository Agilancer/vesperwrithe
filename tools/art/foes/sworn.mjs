// The Sworn (atlas foe_sworn): the Iron Garrison's three great armours, the Vowblade, the Vesperguard and the
// Knellwarden, painted in tools/art/foes/panoply/sworn.mjs. They fight as the garrison does
// (src/foes/knights.js) and keep an atlas of their own, with the missiles they throw: the vow-sword at its twelve
// angles and the knell's toll.
import { Atlas } from '../px.mjs';
import { bakeFamily, keepTones } from './_garrison.mjs';
import { kinds as PANOPLY, missiles } from './panoply/index.mjs';
import { toll } from './knights.mjs';

export function bake() {
  return keepTones(bakeFamily('sw', { vowblade: PANOPLY.vowblade(), vesperguard: PANOPLY.vesperguard(), knellwarden: PANOPLY.knellwarden() }, new Atlas(2048), { shots: { vow: missiles.vow(), toll } }));
}

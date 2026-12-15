// Areas whose rooms are laid out by hand from their own art library, instead of grown by src/castle.js buildRoom.
import { buildCloister } from './cloister.js';
import { buildUndercroft } from './undercroft.js';
import { buildChapel } from './chapel.js';
import { buildStacks } from './stacks.js';
import { buildLab } from './lab.js';
import { buildBarbican, planBarbican } from './barbican.js';
import { buildChainmarket, planChainmarket } from './chainmarket.js';
import { buildCinder } from './cinder.js';
export const DESIGNED = { cloister: buildCloister, undercroft: buildUndercroft, chapel: buildChapel, stacks: buildStacks, lab: buildLab, barbican: buildBarbican, chainmarket: buildChainmarket, cinder: buildCinder };
// an area's own changes to the plan the generator grew (door heights, hatch columns, extra ways): called once, after it
export const PLANS = { barbican: planBarbican, chainmarket: planChainmarket };

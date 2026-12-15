// Areas whose rooms are laid out by hand from their own art library, instead of grown by src/castle.js buildRoom.
import { buildCloister } from './cloister.js';
import { buildUndercroft } from './undercroft.js';
import { buildChapel } from './chapel.js';
import { buildStacks } from './stacks.js';
import { buildLab } from './lab.js';
import { buildBarbican } from './barbican.js';
import { buildChainmarket } from './chainmarket.js';
import { buildCinder } from './cinder.js';
export const DESIGNED = { cloister: buildCloister, undercroft: buildUndercroft, chapel: buildChapel, stacks: buildStacks, lab: buildLab, barbican: buildBarbican, chainmarket: buildChainmarket, cinder: buildCinder };

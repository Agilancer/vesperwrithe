// The kinds of the old families that have been remade from scratch: one module each (src/foes/redo/<kind>.js: kind,
// stats it changes, cloth, flame, and its own init / think / hit / die / draw), painted by
// tools/art/foes/redo/<family>/<kind>.mjs into a pack of its own (foe_rd_<kind>). Pure modules: nothing here imports
// the engine.
import witch from './witch.js';
import hexer from './hexer.js';
import cultist from './cultist.js';
import alchemist from './alchemist.js';

export const REDONE = [witch, hexer, cultist, alchemist];

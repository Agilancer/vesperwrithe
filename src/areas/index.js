// Areas whose rooms are laid out by hand from their own art library, instead of grown by src/castle.js buildRoom.
import { buildCloister, planCloister } from './cloister.js';
import { buildUndercroft, planUndercroft } from './undercroft.js';
import { buildChapel, planChapel } from './chapel.js';
import { buildStacks, planStacks } from './stacks.js';
import { buildLab, planLab } from './lab.js';
import { buildOssuary, planOssuary } from './ossuary.js';
import { buildOubliette, planOubliette } from './oubliette.js';
import { buildAqueduct, planAqueduct } from './aqueduct.js';
import { buildArmoury, planArmoury } from './armoury.js';
import { buildConservatory, planConservatory } from './conservatory.js';
import { buildMirrors, planMirrors } from './mirrors.js';
import { buildMenagerie, planMenagerie } from './menagerie.js';
import { buildFoundry, planFoundry } from './foundry.js';
import { buildKeep, planKeep } from './keep.js';
import { buildClock, planClock } from './clock.js';
import { buildRamparts, planRamparts } from './ramparts.js';
import { buildObservatory, planObservatory } from './observatory.js';
import { buildSpire, planSpire } from './spire.js';
import { buildBarbican, planBarbican } from './barbican.js';
import { buildChainmarket, planChainmarket } from './chainmarket.js';
import { buildCinder, planCinder } from './cinder.js';
import { buildRookeries, layRookeries } from './rookeries.js';
import { buildBarracks, layBarracks } from './barracks.js';
import { buildBoneyards, layBoneyards } from './boneyards.js';
import { buildWharf, layWharf } from './wharf.js';
import { buildTanners, layTanners } from './tanners.js';
import { buildMagesrise, layMagesrise } from './magesrise.js';
import { buildDukesrow, layDukesrow } from './dukesrow.js';
import { buildApproach, layApproach } from './approach.js';
export const DESIGNED = { cloister: buildCloister, undercroft: buildUndercroft, chapel: buildChapel, stacks: buildStacks, lab: buildLab, aqueduct: buildAqueduct, armoury: buildArmoury, conservatory: buildConservatory, mirrors: buildMirrors, menagerie: buildMenagerie, foundry: buildFoundry, keep: buildKeep, clock: buildClock, ramparts: buildRamparts, observatory: buildObservatory, ossuary: buildOssuary, oubliette: buildOubliette, barbican: buildBarbican, chainmarket: buildChainmarket, cinder: buildCinder, rookeries: buildRookeries, barracks: buildBarracks, boneyards: buildBoneyards, wharf: buildWharf, tanners: buildTanners, magesrise: buildMagesrise, dukesrow: buildDukesrow, approach: buildApproach };
// an area's own changes to the plan the generator grew (door heights, hatch columns, extra ways): called once, after it
export const PLANS = { cloister: planCloister, undercroft: planUndercroft, chapel: planChapel, stacks: planStacks, lab: planLab, aqueduct: planAqueduct, armoury: planArmoury, conservatory: planConservatory, mirrors: planMirrors, menagerie: planMenagerie, foundry: planFoundry, keep: planKeep, clock: planClock, ramparts: planRamparts, observatory: planObservatory, ossuary: planOssuary, oubliette: planOubliette, barbican: planBarbican, chainmarket: planChainmarket, cinder: planCinder };
Object.assign(DESIGNED, { spire: buildSpire }); Object.assign(PLANS, { spire: planSpire });   // the Throne Spire, laid out by hand (src/areas/spire.js)
// The side rooms of a district laid out by hand, set down where its design wants them (src/phobos.js makes them in this
// order, so their names do not move): [kind, map x, map y, the room it opens off, gate, prize].
// a district whose whole plan is laid by hand: its rooms, its lord's arena, its side rooms (it then has no SIDES of its own)
export const HANDS = { rookeries: layRookeries, barracks: layBarracks, boneyards: layBoneyards, wharf: layWharf, tanners: layTanners, magesrise: layMagesrise, dukesrow: layDukesrow, approach: layApproach };
export const SIDES = {
  rookeries: [], barracks: [], boneyards: [], wharf: [], tanners: [], magesrise: [], dukesrow: [], approach: [],
  barbican: [['warp', -30, 0, 'barbican_8'], ['save', -28, 0, 'barbican_8'], ['warp', -29, 4, 'barbican_4'], ['secret', -32, 2, 'barbican_b', 'grate', 'life'], ['secret', -32, 3, 'barbican_a', 'gaol', 'mana'], ['secret', -30, -1, 'barbican_7', 'slide', 'arms']],
  chainmarket: [['warp', -26, 0, 'chainmarket_d'], ['save', -24, 0, 'chainmarket_d'], ['warp', -27, -3, 'chainmarket_5'], ['save', -19, 4, 'chainmarket_7'], ['secret', -21, 3, 'chainmarket_8', 'slide', 'life'], ['secret', -21, 2, 'chainmarket_9', 'grate', 'mana'], ['secret', -24, -3, 'chainmarket_a', 'gaol', 'arms']],
  cinder: [['warp', -33, -4, 'cinder_a'], ['warp', -29, -8, 'cinder_d'], ['save', -29, -9, 'cinder_c'], ['secret', -29, -10, 'cinder_b', 'spirit', 'life'], ['secret', -27, -8, 'cinder_d', 'high', 'mana'], ['secret', -29, -5, 'cinder_g', 'slide', 'arms']],
};

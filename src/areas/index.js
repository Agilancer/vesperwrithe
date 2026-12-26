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
import { buildBarbican, layBarbican } from './barbican.js';
import { buildChainmarket, layChainmarket } from './chainmarket.js';
import { buildCinder, layCinder } from './cinder.js';
import { buildRookeries, layRookeries } from './rookeries.js';
import { buildBarracks, layBarracks } from './barracks.js';
import { buildBoneyards, layBoneyards } from './boneyards.js';
import { buildWharf, layWharf } from './wharf.js';
import { buildTanners, layTanners } from './tanners.js';
import { buildMagesrise, layMagesrise } from './magesrise.js';
import { buildDukesrow, layDukesrow } from './dukesrow.js';
import { buildApproach, layApproach } from './approach.js';
import { buildGardens, layGardens } from './gardens.js';
import { buildSunken, laySunken } from './sunken.js';
import { buildMines, layMines } from './mines.js';
import { buildCarnival, layCarnival } from './carnival.js';
import { buildInverted, layInverted } from './inverted.js';
export const DESIGNED = { cloister: buildCloister, undercroft: buildUndercroft, chapel: buildChapel, stacks: buildStacks, lab: buildLab, aqueduct: buildAqueduct, armoury: buildArmoury, conservatory: buildConservatory, mirrors: buildMirrors, menagerie: buildMenagerie, foundry: buildFoundry, keep: buildKeep, clock: buildClock, ramparts: buildRamparts, observatory: buildObservatory, ossuary: buildOssuary, oubliette: buildOubliette, barbican: buildBarbican, chainmarket: buildChainmarket, cinder: buildCinder, rookeries: buildRookeries, barracks: buildBarracks, boneyards: buildBoneyards, wharf: buildWharf, tanners: buildTanners, magesrise: buildMagesrise, dukesrow: buildDukesrow, approach: buildApproach };
// an area's own changes to the plan the generator grew (door heights, hatch columns, extra ways): called once, after it
export const PLANS = { cloister: planCloister, undercroft: planUndercroft, chapel: planChapel, stacks: planStacks, lab: planLab, aqueduct: planAqueduct, armoury: planArmoury, conservatory: planConservatory, mirrors: planMirrors, menagerie: planMenagerie, foundry: planFoundry, keep: planKeep, clock: planClock, ramparts: planRamparts, observatory: planObservatory, ossuary: planOssuary, oubliette: planOubliette, };
Object.assign(DESIGNED, { gardens: buildGardens, sunken: buildSunken, mines: buildMines, carnival: buildCarnival, inverted: buildInverted }); Object.assign(DESIGNED, { spire: buildSpire }); Object.assign(PLANS, { spire: planSpire });   // the Throne Spire, laid out by hand (src/areas/spire.js)
// The side rooms of a district laid out by hand, set down where its design wants them (src/phobos.js makes them in this
// order, so their names do not move): [kind, map x, map y, the room it opens off, gate, prize].
// a district whose whole plan is laid by hand: its rooms, its lord's arena, its side rooms (it then has no SIDES of its own)
export const HANDS = { barbican: layBarbican, chainmarket: layChainmarket, cinder: layCinder, rookeries: layRookeries, barracks: layBarracks, boneyards: layBoneyards, wharf: layWharf, tanners: layTanners, magesrise: layMagesrise, dukesrow: layDukesrow, approach: layApproach, gardens: layGardens, sunken: laySunken, mines: layMines, carnival: layCarnival, inverted: layInverted };
export const SIDES = {
  barbican: [], chainmarket: [], cinder: [], rookeries: [], barracks: [], boneyards: [], wharf: [], tanners: [], magesrise: [], dukesrow: [], approach: [],
};

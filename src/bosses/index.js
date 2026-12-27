import {principals} from '../foes/procession.js';
import {caldris} from '../foes/vigil.js';
import {alternate} from './selection.js';
import {roster} from './covenant.js';
import {birth} from './canticle.js';
// One boss for every area, each its own module (src/bosses/<area>.js) with its own art (tools/art/bosses/<area>.mjs,
// atlas boss_<area>) and, in the generated areas, its own arena. Pure data and behaviour, read by the castle builder in
// node too: a boss module imports nothing and gets every helper through F (src/foes.js) at run time.
//
// BOSS MODULE (the same shape as a foe family, plus):
//   export default {
//     area, id, name,
//     hp, atk, def, xp, gold: [lo, hi], w, h, weak, resist, immune, armour, fly, ghost, touch   // depth-0 numbers:
//         the core multiplies hp by (1 + 0.6 lv), atk by (1 + 0.24 lv) with lv = the area's depth (cloister 0 .. spire 17;
//         road and hall 0). A depth-0 boss of hp 150 takes a new hero about 20 blows.
//     arena(r, A)            generated areas: lay out the arena (see ARENA below); called when the room is built
//     field: { room, x0, x1, x, y }   road and hall: the stretch (in tiles) where it wakes and fights, and where it waits
//     init(e, F)  think(e, F)  draw(ctx, e, sx, sy, F)  die(e, F)  hit(e, dmg, a, F)   (as a family: src/foes.js)
//   }
//   e.box = [x, y, w, h] (world px) overrides its body box each tick if it changes shape; e.boxes is not used.
//   Adds: F.spawn(kindId, x, y, { lv: e.lv }) for any foe kind (src/foes/index.js KINDS).
// ARENA (A, in the arena room's tile grid: W x H tiles; the floor row of the bottom cells is A.floor = H - 2):
//   A.W, A.H, A.floor, A.T (tile types), A.set(x, y, t), A.solid(x0, y0, x1, y1), A.air(x0, y0, x1, y1),
//   A.plat(x0, x1, y) one-way ledge, A.liquid('water' | 'lava', x0, y0, x1, y1), A.ring(x, y) grapple ring (tiles),
//   A.ent(type, x, y, o) (tiles; 'candle' and 'foe' { kind } work), A.feat(k, x, y) back-wall furnishing,
//   A.rng() seeded random. Doors are in the bottom cells' side walls, rows floor-5 .. floor-1, at columns 0..3 and
//   W-4..W-1: keep those and the floor under them clear and solid, and keep both doors reachable on foot from each
//   other once the boss is down (tools/check_castle.mjs must still pass).
import alpha from './alpha.js';
import road from './road.js';
import hall from './hall.js';
import cloister from './cloister.js';
import undercroft from './undercroft.js';
import chapel from './chapel.js';
import stacks from './stacks.js';
import lab from './lab.js';
import aqueduct from './aqueduct.js';
import ossuary from './ossuary.js';
import armoury from './armoury.js';
import conservatory from './conservatory.js';
import menagerie from './menagerie.js';
import mirrors from './mirrors.js';
import foundry from './foundry.js';
import clock from './clock.js';
import observatory from './observatory.js';
import ramparts from './ramparts.js';
import oubliette from './oubliette.js';
import keep from './keep.js';
import spire from './spire.js';
import barbican from './barbican.js';
import cinder from './cinder.js';
import rookeries from './rookeries.js';
import chainmarket from './chainmarket.js';
import wharf from './wharf.js';
import tanners from './tanners.js';
import boneyards from './boneyards.js';
import barracks from './barracks.js';
import magesrise from './magesrise.js';
import dukesrow from './dukesrow.js';
import approach from './approach.js';
import hound from './hound.js';
import procession from './procession.js';
import throne from './throne.js';
import bride from './bride.js';
import diver from './diver.js';
import giant from './giant.js';
import malrec from './malrec.js';

// arena sizes in map cells (w, h), fixed: the castle's layout depends on them
export const SHAPES = { alpha: [1, 1], cloister: [2, 1], undercroft: [2, 1], chapel: [2, 2], stacks: [2, 2], lab: [2, 1], aqueduct: [3, 1], ossuary: [2, 2], armoury: [2, 1], conservatory: [2, 2], menagerie: [3, 1], mirrors: [2, 1], foundry: [3, 1], clock: [2, 2], observatory: [2, 2], ramparts: [3, 1], oubliette: [2, 1], keep: [3, 1], spire: [2, 2],
  // the City State of Phobos (src/phobos.js reads these when it lays the districts out)
  barbican: [2, 1], cinder: [2, 1], rookeries: [2, 1], chainmarket: [2, 1], wharf: [2, 1], tanners: [2, 1], boneyards: [2, 2], barracks: [3, 2], magesrise: [2, 2], dukesrow: [2, 2], approach: [3, 2] };   // two storeys high: the wide view (960 x 540) steps out only for a room taller than one cell
// the lesser lords of the Black Procession who have been made again whole, each a module of his own, in the place of his row of the cast (src/foes/procession_cast.js keeps who and where)
const remade = { [hound.area]: hound, [procession.area]: procession, [throne.area]: throne, [bride.area]: bride, [diver.area]: diver, [giant.area]: giant, [malrec.area]: malrec };
export const BOSSES = {};
for (const b of [...principals.map((b) => remade[b.area] || b), caldris, alpha, road, hall, cloister, undercroft, chapel, stacks, lab, aqueduct, ossuary, armoury, conservatory, menagerie, mirrors, foundry, clock, observatory, ramparts, oubliette, keep, spire,
  barbican, cinder, rookeries, chainmarket, wharf, tanners, boneyards, barracks, magesrise, dukesrow, approach]) BOSSES[b.area] = { ...b, boss: true };

if (alternate) for (const design of roster) BOSSES[design.area] = birth(design);

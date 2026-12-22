// The Chainmarket of Phobos, laid out whole by hand (its plan too: `layChainmarket`) and painted whole at the bake
// (tools/art/phobos/chainmarket.mjs, tools/bake_rooms.mjs). The square at the middle of it, two storeys of open air with
// half the market hung over it on chains; west the curfew's bell tower up to the roofs and the way to the Cinder Quarter;
// east the weigh house and the curfew gate to the Barracks; under the square the market that pays no toll, and under the
// weigh house the counting house, its vault, and the Chain Duke. One ring: square, undermarket, counting house, weigh
// house; every way up a stair he walks from one room into the next. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE, T } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these four as in src/areas/barbican.js)
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the toll passage from the Barbican
// (1), the square (2) and the three rooms the ways out start from: the curfew gate (3, east to the Barracks), the Duke's
// gate (4, down to the Wharf) and the roofs (5, up to the Cinder Quarter). Map cells x -27..-20, y -3..4. A room keeps the
// name it always had (MOVED in src/state.js: where the rooms that are gone went).
export function layChainmarket({ A, room, join, relink }) {
  const R = (as, x, y, w, h, kind, o) => room(x, y, w, h, kind, { as, ...o }), id = (n) => 'chainmarket_' + n, J = (a, ax, ay, b, bx, by, o) => join(id(a), ax, ay, id(b), bx, by, o);
  R('d', -26, -2, 1, 3); R('6', -21, 0, 1, 2); R('a', -24, 2, 3, 1); R('9', -21, 2, 2, 2);
  A.arena = R('e', -23, 4, 2, 1, 'boss'); A.relic = R('f', -24, 4, 1, 1, 'relic', { side: 'E', gives: A.gives }); A.approach = { id: id('4') };
  A.warp = R('g', -25, 2, 1, 1, 'warp', { side: 'E' }); R('i', -27, -3, 1, 1, 'warp', { side: 'E' }); R('h', -25, -1, 1, 1, 'save', { side: 'W' }); R('j', -20, 4, 1, 1, 'save', { side: 'W' });
  R('k', -20, 0, 1, 1, 'secret', { side: 'W', gate: 'gaol', prize: 'mana' }); R('l', -22, 3, 1, 1, 'secret', { side: 'E', gate: 'grate', prize: 'life' }); R('m', -27, -2, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'arms' });
  // the bell tower: the square's gallery at its foot, the guild chapel off its middle, the roofs over its bell
  J('d', -26, 0, '2', -25, 0); J('d', -26, -1, 'h', -25, -1); J('2', -25, 0, 'h', -25, -1, { hx: 25 }); J('d', -26, -2, '5', -26, -3, { hx: 13 }); J('i', -27, -3, '5', -26, -3); J('m', -27, -2, 'd', -26, -2);
  relink(id('5'), 'cinder_4', { hx: 14 });
  // the weigh house between the square's street and its gallery; the curfew gate past it
  J('2', -22, 1, '6', -21, 1); J('2', -22, 0, '6', -21, 0); J('6', -21, 1, '3', -20, 1); J('6', -21, 0, 'k', -20, 0);
  // under the paving: the undermarket, the counting house over its vault, the Duke
  J('2', -23, 1, 'a', -23, 2, { hx: 6 }); J('g', -25, 2, 'a', -24, 2); J('a', -22, 2, '9', -21, 2); J('6', -21, 1, '9', -21, 2, { hx: 9 }); J('l', -22, 3, '9', -21, 3);
  J('9', -21, 3, '4', -21, 4, { hx: 11 }); J('e', -22, 4, '4', -21, 4); J('4', -21, 4, 'j', -20, 4); J('f', -24, 4, 'e', -23, 4);
}

const ROOM = {
  // The Chainmarket Square. In by the toll passage at the foot of the guild's own chapel, its gallery over the door; the
  // market's middle hangs from one great mast, stall by stall, over the paving, for a market that touches no ground pays
  // no ground rent; east the stair up the weigh house's front to its gallery. The first time across, the curfew rings.
  chainmarket_2(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.52, y: 66 } }); K.air(1, 0, 158, 47);
    K.solid(1, 23, 37, 24); flight(K, 8, 22, 21, 1); lip(K, 29, 30); K.solid(1, 0, 37, 1);
    flight(K, 20, 47, 12, 1); K.solid(32, 36, 52, 37); flight(K, 50, 35, 13, -1);
    K.plat(43, 50, 24).plat(55, 62, 27).plat(67, 74, 24).plat(78, 85, 20).plat(89, 96, 24).plat(101, 108, 27).plat(114, 121, 24);
    flight(K, 100, 47, 12, 1); K.solid(112, 36, 127, 37); flight(K, 115, 35, 13, 1); K.solid(128, 23, 158, 24);
    K.ent('sign', 15, 48, { text: 'THE CHAINMARKET SQUARE' }).ent('brazier', 60, 48).ent('brazier', 97, 48).ent('candle', 34, 23).ent('candle', 150, 23).ent('candle', 120, 48).ent('candle', 152, 48);
    K.ent('chest', 81, 20, { item: 'gold', id: r.id + ':leads' });
    K.foe('snatcher', 44, 48).foe('watchman', 40, 36).foe('cestusknight', 74, 48).foe('roofrunner', 92, 24).foe('watchman', 118, 36).foe('redbow', 140, 23).foe('bravo', 138, 48);
    r.scen = { type: 'ambush', title: 'THE CURFEW BELL', text: 'THE BELL HAS RUNG. THE WATCH CLEARS THE SQUARE: CUT THEM DOWN.', waves: [[at('watchman', 56, 48), at('watchman', 96, 48)], [at('redsword', 48, 48), at('redbow', 48, 36), at('redsword', 110, 48)], [at('redsword', 98, 48, { elite: true }), at('watchman', 54, 48), at('redbow', 120, 36)]] };
  },
  // The Curfew Gate: the lane past the weigh house, and the gate over its far end that comes down at the ninth bell.
  chainmarket_3(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.3, y: 70 } }); K.air(1, 0, 38, 22).solid(24, 0, 38, 13);
    K.ent('sign', 20, 23, { text: 'NO MAN WALKS PAST THE NINTH BELL. BY ORDER OF THE CHAIN DUKE.' }).ent('candle', 6, 23).ent('candle', 27, 23);
    K.foe('chainback', 23, 23).foe('watchman', 14, 23);
  },
  // The Duke's Gate: the foot of the vault stair, his colours, and one of the Crown Guard before his door. The hatch in the
  // paving goes down to the wharf.
  chainmarket_4(r, K) {
    K.air(1, 2, 38, 22); flight(K, 33, 22, 21, -1); lip(K, 11, 12);
    K.candles(23, 11, 36); K.foe('twinregent', 18, 23);
  },
  // The Roofs: the leads over the bell, open to the night, and the stair up the party wall to the Cinder Quarter's gate.
  chainmarket_5(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.6, y: 60 }, up: 420 }); K.air(1, 0, 38, 22).solid(1, 0, 13, 1).solid(20, 0, 38, 1); flight(K, 36, 22, 21, -1); lip(K, 14, 15);   // (the floor of the gate over it runs wall to wall)
    K.ent('chest', 21, 23, { item: 'arms', id: r.id }).ent('brazier', 7, 23);
    K.foe('redsword', 27, 23);
  },
  // The Weigh House: every bale in the city crosses these pans. The hall on the street with its stair by the clerk's
  // landing; over it the beam loft, where the great scale hangs out of true. A chest in the pan that is too light.
  chainmarket_6(r, K) {
    K.air(1, 2, 38, 47); slab(K, 23); well(K, 23, 19, 25); flight(K, 33, 47, 12, -1); K.solid(12, 36, 21, 37); flight(K, 14, 35, 13, 1);
    K.plat(5, 11, 19).plat(29, 35, 15).plat(30, 34, 19);   // the two pans, and the bales under the light one
    K.candles(48, 4, 36); K.candles(36, 20); K.candles(23, 14, 37);
    K.ent('chest', 32, 15, { item: 'arms', id: r.id });
    K.foe('blinker', 22, 48).foe('bravo', 15, 36).foe('watchman', 28, 23);
  },
  // The Counting House: the clerks' hall over the Duke's vault. Down the hall's long stair the strongroom of the whole
  // market, tithe upon tithe of it, waiting for the castle's carts.
  chainmarket_9(r, K) {
    K.air(1, 2, 78, 47); slab(K, 23); flight(K, 31, 22, 21, -1); lip(K, 9, 10); well(K, 23, 62, 68); flight(K, 45, 47, 25, 1);
    K.candles(23, 6, 36, 50, 74); K.candles(48, 6, 36, 74);
    K.ent('chest', 76, 48, { item: 'gold', id: r.id });
    K.foe('watchman', 45, 23).foe('bravo', 56, 23).foe('snatcher', 74, 23).foe('chainman', 28, 48).foe('watchman', 60, 48);
    r.scen = { type: 'vigil', title: 'THE AUDIT', text: 'THE VAULT IS SEALED. OUTLAST THE AUDIT.', time: 1500, pool: ['watchman', 'bravo', 'snatcher'], points: [P(12, 48), P(40, 48), P(70, 48), P(40, 23)], max: 3, every: 90 };
  },
  // The Undermarket: what is sold where no bell is heard. Vault after vault of it, the dock where its goods come in.
  chainmarket_a(r, K) {
    K.air(1, 2, 118, 22); flight(K, 29, 22, 21, 1); lip(K, 50, 51); K.solid(74, 20, 98, 22); flight(K, 71, 22, 3, 1); flight(K, 101, 22, 3, -1); K.plat(75, 77, 17).plat(80, 90, 15);
    K.candles(23, 12, 40, 62, 108); K.candles(20, 78, 95);
    K.ent('chest', 85, 15, { item: 'gold', id: r.id }).ent('sign', 24, 23, { text: 'NO TOLL. NO NAMES. NO LIGHT CARRIED UP.' });
    K.foe('knifeman', 22, 23).foe('snatcher', 56, 23).foe('chainman', 88, 20).foe('knifeman', 106, 23);
  },
  // The Bell Tower: three storeys and the curfew's own works through all of them: the ringers' floor on the square's
  // gallery, the clock and its weights, and the great bell under the roof.
  chainmarket_d(r, K) {
    K.air(1, 2, 38, 72); slab(K, 48); slab(K, 23);
    well(K, 48, 7, 13); flight(K, 30, 72, 25, -1);
    well(K, 23, 22, 28); flight(K, 33, 47, 12, -1); K.plat(1, 21, 36); flight(K, 17, 35, 13, 1);
    flight(K, 35, 22, 21, -1); lip(K, 13, 14);
    K.candles(73, 4, 35); K.candles(48, 18, 36); K.candles(36, 4); K.candles(23, 4, 37);
    K.ent('chest', 3, 36, { item: 'gold', id: r.id });
    K.foe('watchman', 20, 73).foe('roofrunner', 24, 48).foe('snatcher', 8, 36).foe('watchman', 18, 23);
  },
  // The Guild Chapel over the square's gallery: the merchants' own font.
  chainmarket_h(r, K) { K.air(1, 2, 38, 22).solid(1, 2, 38, 5); K.candles(23, 5, 16, 36); K.ent('save', 11, 23, { id: r.id }); },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };

// The Chain Duke's own hall: he lays its ground himself when he wakes (src/bosses/chainmarket.js), and its decks hang on
// chains from the roof beams, one at each end of every run of ledge. Dressed from the district's library (assets/chainmarket/).
function dukesHall(r, K) {
  K.skin('cm_drafted_marked', 'cm_flags_studded', 'cm_chain_eye_beams', 2, 0.26).fog('#0c0d12').tone(0.72, ['#a8a698', '#74746c', '#4a4c4e', '#2a2c32', '#16171c'], true).platKind('cmp_scaffold_plank');
  K.wall('cm_chain_eyes_stone', 0, 0, K.W - 1, K.H - 1, 0.7).band('par_strongroom_wall', 1, K.W - 2, K.H - 2, { dim: 0.5 }).wall('cm_chain_eyes_stone', 0, 0, K.W - 1, K.H - 10, 0.7, 1);
  K.prop('extras/chain_post', 5.5, K.H - 2).prop('extras/chain_post', K.W - 5.5, K.H - 2).hang('sc_c_festoon_scrap', 20, 2).hang('sc_c_festoon_scrap', K.W - 20, 2).hang('sc_c_scale_pair', K.W / 2, 2);
  const CHAIN = ['#2a2c32', '#a8a698', '#2a2c32']; for (let y = 3; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT && r.g[y * r.w + x - 1] !== T.PLAT) { let b = x; while (r.g[y * r.w + b + 1] === T.PLAT) b++; K.pole(x + 0.1, 2, y, CHAIN).pole(b + 0.4, 2, y, CHAIN); }
}

export function buildChainmarket(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  if (r.id === 'chainmarket_i') { r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.5, y: 118 }, up: 40 }); }   // the open stage of the belfry: the city through its arches
  inside(r); if (r.kind === 'boss') return dukesHall(r, kit(r)); r.noPlate = true;
  if (r.kind === 'relic' || r.kind === 'secret' || r.kind === 'vest') lowVault(r, kit(r), r.kind === 'secret' ? 6 : 7);
}

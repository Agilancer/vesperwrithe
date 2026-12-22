import { alternate } from '../bosses/selection.js';
// The Undercroft, room by room: what the cloister eats and drinks, and the cold and the wet it is kept in. The castle's plan
// (src/castle.js) fixes where each room is and what it joins; this lays out what is in it. He comes down the canons' well into
// its cistern, through the gap under the cistern wall, to the Cellar Head. From there the wine: the cask stair, the long cellar,
// the great cellar and the bottle walk; and the hoist shaft past the giant tun, with the press, the buttery and the salt off it.
// Under the wine the wet: the sump and the rain cistern's stair; and off it the cold stores, coal, ice, hounds and the
// butcher's own walk. Every way up is a stair that runs on through the vault into the next room's floor. Every room but the
// Butcher's own is painted whole at the bake (tools/art/castle/undercroft.mjs, tools/bake_rooms.mjs): what is here is where he
// walks and what waits there. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { cellarDeep } from '../nightsky.js';
import { P, at, flight, turn, lip, deck, canal, doorsWhile, lowVault } from './stairkit.js';

// the vaults beyond a room, seen through its arches: `wet` the cistern's, standing in black water
const beyond = (r, o) => { r.wsky = cellarDeep(o); if (o.wet) r.drift = 'spores'; };
const open = (r, f) => { shellOf(r); r.noPlate = true; doorsWhile(r, f); cutLinks(r); if (!r.wsky) beyond(r, {}); };

const ROOM = {
  // The Well Bottom: he comes down the canons' well into its cistern, by the stair the well-digger left. A wall stands across
  // the cellar with a gap at its foot that only a slide passes; beyond it the first of the casks, and one rat.
  undercroft_j(r, K) {
    beyond(r, { wet: 1 }); K.air(1, 2, 78, 22).solid(38, 2, 41, 20).solid(70, 2, 78, 7); turn(K, 17, 1);
    canal(r, K, 26, 35, 23);
    K.plat(58, 64, 19);                                              // the head of the tun, a hop up from the floor
    K.candles(23, 14, 45, 66, 76);
    K.foe('vaultweaver', 54, 14); K.foe('rat', 62, 23);
  },
  // The Cellar Head: where the cellars part, before the first great tun. One slime, slow, on flat ground.
  undercroft_k(r, K) {
    beyond(r, { dx: 170 });
    K.air(1, 2, 38, 22).solid(1, 2, 7, 8).solid(32, 2, 38, 8);
    K.plat(22, 24, 20).plat(26, 34, 17);                             // the tapster's step, and the boards over the tun
    K.candles(23, 6, 21);
    K.ent('chest', 31, 17, { item: 'gold', id: r.id });
    K.foe('slime', 28, 23);
  },
  // The Cask Stair: three flights down between the stillages, landings stacked with casks, to the long cellar's door and
  // the stair on into the great cellar.
  undercroft_l(r, K) {
    K.air(1, 2, 38, 47); flight(K, 26, 9, 8, -1); lip(K, 17, 18); K.solid(16, 10, 38, 11);
    flight(K, 4, 21, 12, 1); K.solid(1, 22, 14, 23); flight(K, 26, 33, 12, -1); K.solid(22, 34, 38, 35); flight(K, 8, 47, 14, 1);
    K.candles(48, 5, 34); K.candles(34, 28); K.candles(22, 2); K.candles(10, 36);
    K.ent('chest', 36, 34, { item: 'gold', id: r.id });
    K.foe('duskbat', 30, 12).foe('rat', 32, 34);
  },
  // SET PIECE. The Great Tun: four cellar floors round the hoist, and in the lowest of them, four men high, the cask they
  // built the shaft for. Every floor runs right across; the stairs go down through the boards. What is kept is behind the tun.
  undercroft_m(r, K) {
    K.air(1, 2, 38, 97);
    for (const f of [23, 48]) { const o = f === 48 ? 9 : 0; K.solid(1, f, 17, f + 1); flight(K, 30, f + 12, 13, -1); K.solid(26 - o, f + 13, 38, f + 14); flight(K, 14 - o, f + 24, 12, 1); K.solid(31, f, 38, f + 1); deck(r, K, 18, 30, f); }
    K.solid(1, 73, 10, 74); flight(K, 35, 97, 25, -1); K.solid(29, 73, 38, 74); deck(r, K, 11, 28, 73);
    K.candles(23, 4, 34); K.candles(48, 3, 36); K.candles(73, 3, 34); K.candles(98, 4, 33); K.candles(36, 36);
    K.ent('chest', 28, 36, { item: 'gold', id: r.id }).ent('chest', 2, 98, { item: 'gold', id: r.id + ':bay' });
    K.foe('rat', 36, 36).foe('duskbat', 26, 50).foe('rat', 24, 73).foe('slime', 12, 98);   // the slime keeps the tun
  },
  // The Rat Run: a long low cellar of bottle bins, the way to the wayring. The first time through the rats come out of
  // every bin, and their king after them.
  undercroft_n(r, K) {
    K.air(1, 2, 118, 22).solid(40, 2, 43, 9).solid(78, 2, 81, 9).solid(100, 2, 118, 6);
    flight(K, 52, 22, 3, 1); K.solid(55, 20, 68, 22); flight(K, 71, 22, 3, -1); turn(K, 17, 1); K.plat(85, 90, 20).plat(92, 98, 17);
    K.candles(23, 13, 34, 48, 76, 106);
    K.ent('chest', 96, 17, { item: 'gold', id: r.id });
    K.foe('rat', 34, 23).foe('rat', 60, 20).foe('rat', 74, 23).foe('grub', 100, 23);
    r.scen = { type: 'nests', title: 'THE BREEDING CASKS', text: 'THE RATS BREED IN THE CASKS. BREAK EVERY ONE, AND MEET THEIR KING.', note: 'BREAK THE CASKS', lastTitle: 'THE RAT KING', lastNote: 'SLAY THE RAT KING', won: 'THE CELLAR IS CLEAN',
      nests: [P(38, 23), P(58, 20), P(82, 23), P(102, 23)], ref: 'scenery/stave_barrel', broke: 'scenery/burst_cask', hp: 4, pool: ['rat'], brood: 2, every: 150, max: 6, last: at('ratking', 62, 20) };
  },
  // The Press Room: the great beam press on its bed, the stair up to the buttery and the stair down to the salt vault.
  undercroft_o(r, K) {
    K.air(1, 2, 78, 22); turn(K, 17, -1); flight(K, 32, 22, 3, 1); K.solid(35, 20, 52, 22); flight(K, 55, 22, 3, -1);
    K.candles(23, 12, 66, 75);
    K.foe('slime', 44, 20).foe('slime', 70, 23);
  },
  // SET PIECE. The Great Cellar: two storeys of tuns, the far vaults going back behind them. A gallery from the bottle walk,
  // flights down past a landing to the floor; the stair-tower up to the cask stair stands on the landing. The vermin come for
  // him here, the first time.
  undercroft_p(r, K) {
    beyond(r, {}); K.air(1, 2, 78, 47).solid(1, 23, 30, 24); flight(K, 43, 35, 13, -1); K.solid(42, 36, 66, 37); flight(K, 30, 47, 12, 1);
    flight(K, 56, 35, 17, 1); K.plat(73, 78, 18); flight(K, 74, 17, 16, -1); K.plat(57, 58, 2);
    K.candles(48, 6, 46, 70); K.candles(23, 10, 28); K.candles(36, 52); K.candles(18, 77);
    K.foe('slime', 18, 48).foe('rat', 46, 48).foe('rat', 66, 48).foe('hound', 14, 23).foe('duskbat', 50, 38);
    r.scen = { type: 'vigil', title: 'THE CELLAR WAKES', text: 'THE DOORS ARE SEALED. HOLD OUT UNTIL THE VERMIN TIRE.', time: 1800, pool: ['rat', 'rat', 'duskbat', 'slime', 'rat'], points: [P(8, 48), P(38, 48), P(72, 48), P(50, 36), P(22, 23)], max: 5, every: 70 };
  },
  // The Bottle Walk: a dead end of racked bottles, spiders in its vault, a chest on the bank at its west end, and another
  // along the boards over the racks.
  undercroft_q(r, K) {
    K.air(1, 2, 78, 22).solid(1, 20, 6, 22).solid(40, 2, 52, 9); flight(K, 9, 22, 3, -1); K.plat(14, 38, 16).plat(11, 13, 19);   // (the cases stacked at the rack's end are the way up onto it)
    K.candles(23, 33, 60); K.candles(20, 2);
    K.ent('chest', 5, 20, { item: 'arms', id: r.id }).ent('chest', 36, 16, { item: 'gold', id: r.id + ':bins' });
    K.foe('jawjack', 49, 23); K.foe('spider', 24, 2).foe('spider', 46, 10).foe('rat', 35, 23); K.foe('gorehide', 61, 23);
  },
  // The Sump: the lowest drain, entered by one stair and left by the other. Rot carpets on the wet banks, a glutton between.
  undercroft_r(r, K) {
    beyond(r, { wet: 1 }); K.air(1, 2, 78, 22).solid(33, 2, 45, 7); turn(K, 57, -1); turn(K, 17, 1); canal(r, K, 32, 46, 23);
    K.candles(23, 14, 53, 74);
    K.ent('chest', 3, 23, { item: 'gold', id: r.id });
    K.foe('sumpglutton', 39, 24); K.sentry('mold', 28, 23).sentry('mold', 49, 23); K.foe('grub', 69, 23);
    K.foe('vaultweaver', 5.5, 14, { opt: { leash: 88 } });           // a second weaver lairs in the dead bay west of the stair, and keeps to it
  },
  // The Long Cellar: four bays of vats and tuns with the cooper's loft over the third. Quiet: the nests below it are fight
  // enough. The boards over the carved tuns run on from the loft; the chest is at their far end.
  undercroft_s(r, K) {
    K.air(1, 2, 158, 22); turn(K, 17, -1); for (const x of [44, 78, 136]) K.solid(x, 2, x + 3, 9);
    K.solid(100, 14, 128, 15); flight(K, 91, 22, 9, 1); flight(K, 137, 22, 9, -1); deck(r, K, 54, 99, 14);
    K.candles(23, 12, 50, 68, 86, 142); K.candles(14, 104, 125);
    K.ent('chest', 57, 14, { item: 'arms', id: r.id }).ent('chest', 152, 23, { item: 'gold', id: r.id });
    K.foe('rat', 36, 23).foe('rat', 72, 23).foe('rat', 80, 23).foe('duskbat', 94, 2).foe('duskbat', 114, 16).foe('shroom', 144, 23);
  },
  // The Buttery: the larder over the press room, a dead end worth the climb. Something keeps watch over its shelves.
  undercroft_t(r, K) {
    K.air(1, 2, 78, 22); flight(K, 48, 22, 4, 1); K.solid(52, 19, 78, 22);
    K.candles(23, 6, 30); K.candles(19, 54, 76);
    K.ent('chest', 70, 19, { item: 'arms', id: r.id });
    K.foe('rat', 34, 23).foe('slime', 62, 19);
    r.scen = { type: 'ambush', title: 'THE BUTTERY IS WATCHED', text: 'THE HATCH DROPS SHUT. SLAY WHAT KEEPS THE LARDER.', waves: [[at('rat', 30, 23), at('rat', 44, 23), at('rat', 62, 19)], [at('hound', 34, 23), at('hound', 66, 19), at('duskbat', 50, 8)]] };
  },
  // The Sump Head: a chained mastiff keeps the door to the dumbwaiter. Met alone, with the length of its chain to learn.
  undercroft_u(r, K) {
    K.air(1, 2, 38, 22).solid(28, 2, 38, 12);
    K.candles(23, 12, 34);
    K.ent('chest', 36, 23, { item: 'gold', id: r.id });              // what the mastiff is chained to keep
    K.sentry('mastiff', 33, 23);
  },
  // The Coal Hole: a small store off the great cellar, grubs in the coal, the stair down to the ice well.
  undercroft_v(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 12, 10).solid(1, 20, 6, 22); flight(K, 9, 22, 3, -1);
    K.candles(23, 24);
    K.foe('grub', 14, 23).foe('grub', 25, 23);
  },
  // The Dumbwaiter: the through way runs along its floor; a flight and a half climb past the hoist to the west door.
  undercroft_w(r, K) {
    K.air(1, 21, 38, 72).solid(1, 48, 16, 49); flight(K, 15, 72, 12, 1); K.solid(27, 61, 38, 62); flight(K, 29, 60, 13, -1);
    K.candles(73, 9, 35); K.candles(61, 37); K.candles(48, 6);
    K.foe('hound', 22, 73).foe('duskbat', 22, 22).foe('rat', 32, 61);
  },
  // The Still Room: a nook over the long cellar, copper stills and a chest, the barred way on beyond.
  undercroft_x(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 10, 9);
    K.candles(23, 12, 30);
    K.ent('chest', 7, 23, { item: 'gold', id: r.id });
    K.foe('spider', 26, 2).foe('thornling', 12, 23).foe('thornling', 15, 23);   // a clutch hatched by the chest
  },
  // The Cistern Stair: four flights up three storeys beside the rain cistern, to the far wayring.
  undercroft_y(r, K) {
    beyond(r, { wet: 1 }); K.air(1, 2, 38, 72); flight(K, 35, 72, 13, -1); K.solid(1, 60, 22, 61); flight(K, 2, 59, 13, 1); K.solid(15, 47, 38, 48);
    flight(K, 25, 46, 13, -1); K.solid(1, 34, 12, 35); flight(K, 2, 33, 11, 1); K.solid(13, 23, 38, 24);   // the third flight turns short of the sluice
    K.candles(73, 6); K.candles(47, 34); K.candles(23, 20); K.candles(60, 18); K.candles(34, 10);
    K.ent('chest', 3, 73, { item: 'gold', id: r.id });
    K.foe('spider', 10, 36).foe('spider', 30, 49).foe('slime', 26, 23).foe('thornling', 8, 60).foe('thornling', 13, 60);   // and a clutch on the wet landing
  },
  // The Salt Vault: pans and heaps of grey salt under the press room, a quiet store on the way to the font.
  undercroft_z(r, K) {
    K.air(1, 2, 78, 22).solid(1, 2, 14, 8); turn(K, 57, 1); flight(K, 20, 22, 2, 1); K.solid(22, 21, 32, 22); flight(K, 34, 22, 2, -1);
    K.plat(37, 45, 20).plat(4, 8, 19);
    K.candles(23, 8, 35, 54);
    K.ent('chest', 43, 20, { item: 'gold', id: r.id });
    K.foe('grub', 30, 21).foe('grub', 46, 23).foe('slime', 72, 23);
  },
  // The Hound Yard: the last cellar before the butcher's walk. Two hounds, where he has met one; the salt bins and the rack
  // over them are a way across above their heads.
  undercroft_10(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 9, 9).solid(1, 20, 5, 22); flight(K, 8, 22, 3, -1); K.plat(10, 14, 17).plat(17, 21, 14).plat(24, 29, 18);
    K.candles(23, 34);
    K.foe('hound', 11, 23).foe('hound', 25, 23);
  },
  // The Ice Well: the font to the east, the coal hole's stair overhead, a trap of boards between over the ice store. What is
  // kept cold down there is worth the climb back.
  undercroft_11(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 26, 24).solid(34, 23, 38, 24); flight(K, 22, 34, 12, 1); K.plat(27, 32, 23); turn(K, 17, -1);
    flight(K, 4, 47, 13, 1); K.solid(17, 35, 38, 36);
    K.candles(23, 10); K.candles(48, 18); K.candles(35, 36);
    K.ent('chest', 36, 48, { item: 'arms', id: r.id });
    K.foe('slime', 28, 48); K.sentry('mold', 14, 48); K.foe('vaultweaver', 34, 40, { opt: { leash: 88 } });   // the third hangs under the landing, over what the ice store keeps
  },
  // The Butcher's Walk: the way to him. Nothing alive: the carcass rail, the salting troughs, his door at the west end.
  undercroft_12(r, K) {
    K.air(1, 2, 78, 22).solid(60, 2, 78, 8); turn(K, 17, -1);
    K.candles(23, 13, 44, 74);
    K.ent('save', 52, 23, { id: r.id });                             // the last font before him
  },
};
// The Butcher's own ground keeps its old stone (its fight is src/bosses, another's work): one long meat-rail gallery a side,
// hung on chains, the middle of the larder left open.
const LARDER = (K) => K.skin('vault_herring', 'trap_planks', 'joist_hooks', 2, 0.34).fog().tone(0.72, ['#a98a62', '#8a6a4a', '#5c423e', '#30222a', '#1c1420']).wall('vault_herring', 0, 0, K.W - 1, K.H - 1, 0.8).band('smokehouse', 1, K.W - 2, K.H - 2, { dim: 0.45 }).platKind('stave_cradle')
    .prop('extras/pier_brick', 5, K.H - 2).prop('extras/pier_brick', K.W - 5, K.H - 2).prop('coal_brazier', 7.5, K.H - 2).prop('coal_brazier', K.W - 7.5, K.H - 2);

export function buildUndercroft(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  buildRoom(r); const K = kit(r);
  if (r.kind === 'boss') { if (!alternate) { for (let i = 0; i < r.g.length; i++) if (r.g[i] === T.PLAT) r.g[i] = T.AIR; r.plat(6, 20, r.h - 8); r.plat(r.w - 21, r.w - 7, r.h - 8); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); } return LARDER(K); }
  r.noPlate = true; if (r.w === 40) lowVault(r, K, r.kind === 'secret' ? 5 : 4); beyond(r, { wet: r.kind === 'warp' ? 1 : 0 });
}
// The Undercroft's own changes to the castle's plan: four doors between cellars that stand wall to wall, so its branches
// close into loops (the dry store to the upper wayring; the Long Cellar onto the cask landing; the tun shaft's high ledge
// into the buttery; the sump up onto the coal bank).
export function planUndercroft({ join }) {
  join('undercroft_x', 15, 4, 'undercroft_ar', 14, 4);
  join('undercroft_s', 18, 5, 'undercroft_l', 19, 5, { fb: 22 });
  join('undercroft_m', 20, 4, 'undercroft_t', 21, 4);
  join('undercroft_r', 16, 8, 'undercroft_v', 17, 8, { fb: 20 });
}

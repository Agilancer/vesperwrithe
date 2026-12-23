import {alternate} from '../bosses/selection.js';
// The Alchemist's Laboratory, room by room: copper, glass, firebrick and what was left cooking. The castle's plan
// (src/castle.js) fixes where each room is and what it joins; this lays out what is in it. He comes in from the Long Library by
// the wash-house to the Still Hall; under it the coal, the reagents and the Vat Hall, over it the Flue, the laboratory's one
// great chimney, with the Great Work burning beside it and the glassblowers beyond; east of its foot the hoist, the
// glasshouse and the boiler stair climb to the specimen gallery and the Choir. Every way up is a stair that runs on through
// the ceiling into the next room's floor. Every room but the Choir's is painted whole at the bake
// (tools/art/castle/lab.mjs, tools/bake_rooms.mjs): what is here is where he walks and what waits there. Rules:
// docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { T, TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { labDeep } from '../nightsky.js';
import { P, at, flight, turn, deck, canal, doorsWhile, lowVault } from './stairkit.js';

// the works beyond a room, seen through its arches: furnaces and flues, one behind another, their mouths alight
const beyond = (r, o) => { r.wsky = labDeep(o); };
const open = (r, f) => { shellOf(r); r.noPlate = true; doorsWhile(r, f); cutLinks(r); if (!r.wsky) beyond(r, {}); };

const ROOM = {
  // The Wash-house: basins and aprons behind the false wall. Something small is in the sink: the first gremlin, alone.
  lab_2c(r, K) {
    K.air(1, 2, 38, 22); flight(K, 11, 22, 2, 1); K.solid(13, 21, 25, 22); flight(K, 27, 22, 2, -1);
    K.candles(23, 6, 33);
    K.foe('gremlin', 21, 21);
  },
  // The Still Hall: three screens round the great still on its dais, the coal and the reagents under its floor and the Flue
  // over its east end; a gangway runs back from that stair's landing over the benches. Acid jellies drift there.
  lab_2d(r, K) {
    K.air(1, 2, 118, 22); flight(K, 26, 22, 3, 1); K.solid(29, 20, 46, 22); flight(K, 49, 22, 3, -1); turn(K, 97, 1); K.plat(70, 87, 12);
    K.candles(23, 7, 52, 72, 86, 114); K.candles(20, 31, 44);
    K.ent('chest', 72, 12, { item: 'gold', id: r.id });
    K.foe('ironsting', 38, 20).foe('acidjelly', 62, 13);
  },
  // The Reagent Store: shelves of jars under the Still Hall. An alchemist at his bench, alone, throwing what he mixes.
  lab_2e(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 5, 35);
    K.foe('alchemist', 29, 23);
  },
  // The Flue: the laboratory's hub, three storeys of chimney and one stair folding up beside it. Imps ride its draught.
  lab_2f(r, K) {
    K.air(1, 2, 38, 72).solid(1, 23, 8, 24).solid(17, 23, 38, 24).solid(1, 36, 5, 37).solid(18, 48, 38, 49).solid(1, 61, 4, 62);
    flight(K, 16, 72, 12, -1); flight(K, 3, 60, 13, 1); K.solid(16, 48, 17, 49); flight(K, 17, 47, 12, -1); flight(K, 4, 35, 13, 1); deck(r, K, 9, 15, 23); turn(K, 17, 1);
    K.candles(73, 34); K.candles(48, 34); K.candles(23, 5, 34);
    K.foe('imp', 28, 62);
  },
  // SET PIECE. The Great Work: two storeys round the athanor, the furnace that has not gone out. A gallery at either end, the
  // stoker's walk between them round its neck, and a stair folding down before its doors. The first time he stands in it, the
  // work goes on without its master.
  lab_2g(r, K) {
    K.air(1, 2, 78, 47).solid(1, 23, 19, 24).solid(60, 23, 78, 24); flight(K, 32, 35, 13, -1); K.solid(29, 36, 44, 37); flight(K, 56, 47, 12, -1); deck(r, K, 21, 59, 23);
    K.candles(48, 8, 26, 74); K.candles(23, 14, 66); K.candles(36, 38);
    K.foe('alchemist', 14, 23).foe('gremlin', 34, 48).foe('acidjelly', 58, 14);
    r.scen = { type: 'vigil', title: 'THE GREAT WORK', text: 'THE DOORS ARE SEALED. OUTLAST WHAT THE FURNACE BRINGS UP.', time: 2100, pool: ['gremlin', 'acidjelly', 'imp', 'gremlin'], points: [P(14, 48), P(36, 48), P(66, 48), P(50, 30), P(12, 23), P(60, 14)], max: 5, every: 75 };
  },
  // The Vat Hall: four screens of brewing vats, the hoist's stair over it and the Aqueduct under it, a gangway along the vats'
  // heads. The first time through, the vats boil over.
  lab_2h(r, K) {
    K.air(1, 2, 158, 22); flight(K, 12, 22, 3, 1); K.solid(15, 20, 28, 22); flight(K, 31, 22, 3, -1); turn(K, 57, 1); flight(K, 112, 22, 4, 1); K.solid(116, 19, 134, 22); flight(K, 138, 22, 4, -1); flight(K, 126, 18, 7, -1); K.plat(98, 119, 12);
    K.candles(23, 6, 40, 72, 90, 154); K.candles(19, 130);
    K.ent('chest', 100, 12, { item: 'gold', id: r.id });
    K.foe('slime', 42, 23).foe('slime', 84, 23).foe('gremlin', 128, 19);
    r.scen = { type: 'ambush', title: 'THE VATS BOIL OVER', text: 'THE DOORS ARE SEALED. SLAY WHAT CLIMBS OUT OF THE BREW.', waves: [[at('slime', 38, 23), at('slime', 80, 23), at('slime', 106, 23)], [at('slime', 24, 20), at('acidjelly', 44, 12), at('slime', 124, 19), at('acidjelly', 92, 10)], [at('tar', 78, 23, { elite: true }), at('gremlin', 40, 23), at('gremlin', 130, 19)]] };
  },
  // The Drains: under the Great Work, in by one stair and out by the other, beneath a low vault of pipes. What ran off the
  // work lies in its gutters, and something moves in it.
  lab_2i(r, K) {
    K.air(1, 2, 118, 22).solid(36, 2, 84, 11); turn(K, 17, 1); turn(K, 97, 1); canal(r, K, 36, 46, 23); canal(r, K, 70, 80, 23);
    K.candles(23, 30, 58, 88);
    K.ent('chest', 5, 23, { item: 'gold', id: r.id });
    K.foe('glasslung', 30, 23).foe('ironmaw', 54, 23).foe('quicksilver', 64, 23).foe('quicksilver', 106, 23);
  },
  // The Hoist: the shaft the copper comes up by, between the Vat Hall and the Flue's foot, a stair folding round its loads. One
  // of them hangs where a man could step out onto it.
  lab_2j(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 14, 24).solid(25, 36, 38, 37); flight(K, 27, 35, 13, -1); flight(K, 13, 47, 12, 1); K.plat(19, 24, 21).plat(30, 38, 19);
    K.candles(48, 6, 33); K.candles(23, 7);
    K.ent('chest', 35, 19, { item: 'gold', id: r.id });
    K.foe('imp', 28, 14);
  },
  // The Crystal Closet: over the drains, where the geodes are kept; a door at its east end to the foot of the Great Work.
  lab_2k(r, K) {
    K.air(1, 2, 78, 22); flight(K, 21, 22, 3, 1); K.solid(24, 20, 44, 22); flight(K, 47, 22, 3, -1);
    K.candles(23, 14, 53, 72);
    K.ent('chest', 34, 20, { item: 'arms', id: r.id });
    K.foe('quicksilver', 66, 23).foe('ironmaw', 14, 23);
  },
  // The Glasshouse Lobby: between the hoist and the dark room, the stair up to the boilers. A coil of living wire, alone.
  lab_2l(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 5, 35);
    K.foe('coil', 29, 23);
  },
  // SET PIECE. The Glassblowers' Shop: a dead end, the furnaces still lit. A ward is on its burners.
  lab_2m(r, K) {
    K.air(1, 2, 118, 22); flight(K, 14, 22, 4, -1); K.solid(1, 19, 10, 22); flight(K, 49, 22, 3, 1); K.solid(52, 20, 68, 22); flight(K, 71, 22, 3, -1);
    K.candles(23, 18, 42, 76, 90, 110); K.candles(20, 54, 66);
    K.ent('chest', 5, 19, { item: 'arms', id: r.id });
    K.foe('retortimp', 60, 20).foe('imp', 30, 13).foe('imp', 96, 10);
    r.scen = { type: 'snuff', title: 'THE BURNERS', text: 'A WARD BURNS ON THE GLASSBLOWERS\' FLAMES. PUT OUT EVERY ONE.', pool: ['imp', 'retortimp'], points: [P(28, 23), P(60, 12), P(92, 23), P(108, 23)], max: 4, every: 100 };
  },
  // The Dark Room: a closet of lenses beyond the glasshouse, a veiled door at its far end.
  lab_2n(r, K) {
    K.air(1, 2, 38, 22); flight(K, 11, 22, 2, 1); K.solid(13, 21, 25, 22); flight(K, 27, 22, 2, -1);
    K.candles(23, 6);
    K.foe('retortimp', 20, 21);
  },
  // The Coal Cellar: the font's anteroom, coal and coke for the furnaces. Quiet.
  lab_2o(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, -1);
    K.candles(23, 6, 35);
    K.foe('bubbler', 11, 23);
  },
  // The Herb Loft: under the roof, drying racks over the drying floor and a stair between. A homunculus got out of its jar.
  lab_2p(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 14, 24).solid(28, 23, 38, 24).solid(1, 36, 20, 37); flight(K, 32, 47, 12, -1); flight(K, 15, 35, 13, 1); deck(r, K, 15, 27, 23);
    K.candles(48, 7, 36); K.candles(23, 6, 33);
    K.ent('chest', 4, 36, { item: 'gold', id: r.id });
    K.foe('homunculus', 29, 23);
  },
  // SET PIECE. The Condenser: the long way round between the herb loft and the Flue's top, four flights down round the one great
  // glass worm.
  lab_2q(r, K) {
    K.air(1, 2, 38, 72).solid(1, 23, 14, 24); flight(K, 27, 35, 13, -1); K.solid(25, 36, 38, 37); flight(K, 13, 47, 12, 1); K.solid(1, 48, 15, 49); flight(K, 28, 60, 13, -1); K.solid(26, 61, 38, 62); flight(K, 14, 72, 12, 1);
    K.candles(73, 7, 33); K.candles(48, 5); K.candles(23, 6);
    K.ent('chest', 36, 36, { item: 'gold', id: r.id });
    K.foe('acidjelly', 10, 40).foe('bubbler', 25, 73);
  },
  // The Boiler Stair: up past the boilers to the homunculi's door. A clay golem stands at the head of it.
  lab_2r(r, K) {
    K.air(1, 2, 38, 47).solid(1, 36, 4, 37).solid(16, 23, 38, 24); flight(K, 16, 47, 12, -1); flight(K, 3, 35, 13, 1);
    K.candles(48, 34); K.candles(23, 34);
    K.ent('chest', 2, 36, { item: 'gold', id: r.id });
    K.foe('claygolem', 27, 23);
  },
  // SET PIECE. The Specimen Gallery: the way to the Choir. Quiet: jars in rows, a walk over the great tanks, the last font, and
  // below, the sealed way to the Armoury.
  lab_2s(r, K) {
    K.air(1, 2, 78, 47).solid(1, 23, 28, 24).solid(54, 23, 78, 24).solid(32, 36, 44, 37); flight(K, 20, 47, 12, 1); flight(K, 41, 35, 13, 1); deck(r, K, 29, 53, 23);
    K.candles(48, 12, 44, 74); K.candles(23, 8, 58, 74);
    K.ent('save', 66, 23, { id: r.id }).ent('chest', 5, 48, { item: 'gold', id: r.id });
  },
  // The Observatory Stair: a gallery under the roof glass, the far wayring west, a stair to the spirit gate.
  lab_2t(r, K) {
    K.air(1, 2, 78, 22); flight(K, 21, 22, 3, 1); K.solid(24, 20, 37, 22); flight(K, 40, 22, 3, -1); turn(K, 57, 1);
    K.candles(23, 7, 45, 74);
    K.foe('hellcoil', 14, 23).foe('imp', 68, 13);   // a Hellcoil got out of the specimen tanks: it has the gallery floor, its brood the air over it
  },
};
// The Choir's own ground keeps its old plant (its fight is src/bosses, another's work)
const CHAIN = ['#5c3a2e', '#16101a'], COPPER = ['#c08a5a', '#8a5a3a', '#5c3a2e', '#2a1c20', '#16101a'];
const CHOIR = (K) => K.skin('salt_bloom_brick', 'chalk_circle_slate', 'star_chart_vault', 2, 0.26).fog('#0d0a10').tone(0.74, COPPER).wall('soot_brick_chalk', 0, 0, K.W - 1, K.H - 1, 0.8).band('still_hall', 1, K.W - 2, K.H - 2, { dim: 0.48 }).platKind('scale_pan')
    .prop('extras/pillar_alembic', 5, K.H - 2).prop('extras/pillar_alembic', K.W - 5, K.H - 2).prop('brazier_coals', 8, K.H - 2).prop('brazier_coals', K.W - 8, K.H - 2);

export function buildLab(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  buildRoom(r); const K = kit(r);
  // the Choir's own ground: three scale pans hung on their chains, the middle one high
  if (!alternate && r.kind === 'boss') { for (let y = 2; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; r.plat(20, 28, r.h - 6); r.plat(r.w - 29, r.w - 21, r.h - 6); r.plat(33, r.w - 34, r.h - 10); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); }
  if (r.kind === 'boss') {
    CHOIR(K);
    if (!alternate && r.kind === 'boss') {
      for (const [x, y] of [[20, 6], [28.3, 6], [r.w - 29, 6], [r.w - 20.7, 6], [33, 10], [r.w - 33.7, 10]]) K.pole(x, 2, r.h - y, CHAIN);
    }
    if (alternate && r.kind === 'boss') for (let y = 3; y < r.h - 2; y++) {
      for (let x = 1; x < r.w - 1; x++) if (r.at(x,y) === T.PLAT) {
        if (r.at(x-1,y) !== T.PLAT) K.pole(x, 2, y, CHAIN);
        if (r.at(x+1,y) !== T.PLAT) K.pole(x+0.3, 2, y, CHAIN);
      }
    }
    return;
  }
  r.noPlate = true; if (r.w === 40) lowVault(r, K, r.kind === 'secret' ? 5 : 4); beyond(r, {});
}
// The Laboratory's own change to the castle's plan: the Herb Loft's lower floor opens on a balcony high over the Great Work.
// (The Drains stay shut at their east end: the furnace's ovens stand on both sides of that wall.)
export function planLab({ join }) {
  join('lab_2p', 48, -2, 'lab_2g', 47, -2);
  join('lab_2k', 45, -1, 'lab_2g', 46, -1);   // the Crystal Closet opens on the foot of the Great Work: the Drains' spur is a loop
}

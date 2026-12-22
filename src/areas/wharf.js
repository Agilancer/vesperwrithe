// The Drowned Wharf of Phobos, laid out whole by hand (its plan too: `layWharf`) and painted whole at the bake
// (tools/art/phobos/wharf.mjs, tools/bake_rooms.mjs). The river quarter under the water-gate, half drowned since the great
// sluice was shut, and every wall in it is timber that has been in the water: tarred piles, clinker strakes, ships' ribs.
// The Fish Quay (the hub) and the crane loft over it; east, the Barge Basin, crossed on the moored barges under the side of
// a ship that will not sail, the Net Lofts over it and the Water-Gate Tower at its end, three storeys down to the Drowned
// Row; the Row's cut down to the Sluice Stair and the silt where the Slough Hermit lies; under the Fish Quay its piles, and
// under those the Silt Sump, which is the inside of a ship; the sluice culvert, shut by a leaf the wheel lifts. Every hatch
// has a stair that runs through it. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit, crossWall } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const RAIL = ['#1c1d2a', '#4a382c', '#7a6048', '#4a382c', '#2a2024', '#1c1d2a'], TIMBER = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];
const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these four as in src/areas/barbican.js)
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const over = (r, moon, o) => { r.wsky = phobosSky({ moon, river: true, ...o }); };   // the night through the openings of a room that has a roof
const night = (r, moon, o) => { r.outdoor = true; r.wsky = phobosSky({ moon, river: true, ...o }); };
// deep water: the bed dug out between x0 and x1 from row y0 down to y1, and the water in it from row top (freeboard under a barge's gunwale)
const water = (r, K, x0, x1, y0, y1 = r.h - 3, top = y0 + 1) => { K.air(x0, y0, x1, y1); r.liquids.push({ kind: 'water', look: 'woods', x0, y0: top, x1, y1 }); };
const wade = (r, K, x0, x1, y = r.h - 2) => { K.air(x0, y, x1, y); r.liquids.push({ kind: 'water', look: 'woods', wade: true, x0, y0: y, x1, y1: y }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the low road's gatehouse off
// the Rookeries (wharf_1), the hub (wharf_2), the Sluice Stair over the Tanners' lock (wharf_3), the gatehouse under
// the Chainmarket (wharf_4) and the crane loft beside it (wharf_5). Map cells x -23..-14, y 5..8. Rooms are made in
// this order, so their names do not move.
export function layWharf({ A, room, join }) {
  const basin = room(-18, 6, 3, 1), lofts = room(-17, 5, 2, 1), tower = room(-15, 5, 1, 3), row = room(-18, 7, 3, 1), piles = room(-21, 7, 3, 1), sump = room(-22, 8, 3, 1), culv = room(-14, 7, 1, 1);   // 6 7 8 9 a b c
  const arena = room(-17, 8, 2, 1, 'boss'), relic = room(-15, 8, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                                                  // d e
  const warp1 = room(-18, 5, 1, 1, 'warp', { side: 'W' }), save1 = room(-22, 7, 1, 1, 'save', { side: 'E' }), warp2 = room(-14, 8, 1, 1, 'warp', { side: 'W' }), save2 = room(-19, 8, 1, 1, 'save', { side: 'E' });   // f g h i
  const s1 = room(-23, 8, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'life' }), s2 = room(-14, 6, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' }), s3 = room(-14, 5, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'arms' });   // j k l
  const hub = { id: 'wharf_2' }, stair = { id: 'wharf_3' }, crane = { id: 'wharf_5' };
  Object.assign(A, { arena, relic, approach: stair, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the quay: the crane loft over it and its wayring; the basin east, the lofts over that, the tower at its end
  J(crane, -19, 5, hub, -19, 6, { hx: 20 }); J(crane, -19, 5, warp1, -18, 5); J(hub, -19, 6, basin, -18, 6, { fb: 17 });
  J(lofts, -17, 5, basin, -17, 6, { hx: 24 }); J(lofts, -16, 5, tower, -15, 5); J(basin, -16, 6, tower, -15, 6, { fa: 17 });
  J(tower, -15, 5, s3, -14, 5); J(tower, -15, 6, s2, -14, 6); J(tower, -15, 7, culv, -14, 7);
  // down the tower to the Drowned Row (its deck and its well stand apart from its sunk west end), the well to the Sluice Stair and the lord
  J(row, -16, 7, tower, -15, 7, { fa: 17, apartA: true }); J(row, -18, 7, stair, -18, 8, { hx: 28, apartA: true }); J(stair, -18, 8, arena, -17, 8); J(arena, -16, 8, relic, -15, 8);
  // under the quay: its piles (the font, the Row's sunk end), the Silt Sump under them and the font at the lord's door
  J(hub, -20, 6, piles, -20, 7, { hx: 12 }); J(save1, -22, 7, piles, -21, 7); J(piles, -19, 7, row, -18, 7); J(piles, -21, 7, sump, -21, 8, { hx: 20 });
  J(s1, -23, 8, sump, -22, 8, { fb: 20 }); J(sump, -20, 8, save2, -19, 8, { fa: 17, apartA: true }); J(save2, -19, 8, stair, -18, 8);   // the font's door opens on a shelf six rows over the sump: dropped from, never climbed to
  // the short way back: the lord's strongroom, the far wayring, the culvert up to the tower's foot (its leaf lifts with the wheel)
  J(relic, -15, 8, warp2, -14, 8); J(culv, -14, 7, warp2, -14, 8, { hx: 28 });
}

const ROOM = {
  // The Tide House: in from the Rookeries' low road, down where the boats are kept. The heights the river has come to are
  // cut in its wall, a year to each.
  wharf_1(r, K) { over(r, { fx: 0.42, y: 120 }, { up: 44 }); K.air(1, 2, 78, 22).solid(1, 2, 78, 5); crossWall(r, 44); K.candles(23, 8, 70); K.ent('sign', 38, 23, { text: 'THE TIDE HOUSE. EVERY MARK ON THIS WALL IS A YEAR THE RIVER CAME IN. THE TOP ONE IS THIS YEAR.' }); },
  // The Fish Quay: the hub. The fish hall along the back, the gutting channel cut across the quay, the stair down among
  // the piles; east, the tar beacon and the crane house on its legs, with its stair up into the loft. The first of the
  // wharf's knifemen works the quay alone.
  wharf_2(r, K) {
    night(r, { fx: 0.62, y: 60 }); K.air(1, 0, 118, 22); wade(r, K, 66, 69);
    K.solid(88, 0, 99, 1).solid(106, 0, 118, 1); flight(K, 83, 22, 21, 1); lip(K, 104, 105);
    K.ent('sign', 18, 23, { text: 'THE FISH QUAY. THE RIVER HAS HAD THE LOW STREETS SINCE THE SLUICE WAS SHUT.' }).ent('sign', 49, 23, { text: 'UNDER THE QUAY.' });
    K.foe('knifeman', 27, 23);
    r.scen = { type: 'ward', title: 'THE WRECKERS', text: 'THE WRECKERS WANT THE RIVER DARK. KEEP THEM OFF THE TAR BEACON.', note: 'KEEP THE BEACON LIT', won: 'THE BEACON BURNS', lost: 'THE BEACON IS OUT',
      keep: { x: P(75, 23)[0], y: 23 * TILE, ref: 'extras/ex_tar_barrel_beacon', hp: 14, light: 116, flame: 14, reach: 28 },
      waves: [[at('knifeman', 96, 23), at('knifeman', 30, 23)], [at('knifeman', 92, 23), at('knifeman', 34, 23), at('knifeman', 100, 23)], [at('bruiser', 94, 23), at('knifeman', 28, 23), at('knifeman', 100, 23)]] };   // from both ends of the quay; the last a bruiser (no elite: the beacon takes fourteen blows) and two knives
  },
  // The Sluice Stair: quiet. The foot of the Drowned Row's cut, under the great wheel; the lock's stair down to the
  // Tanners' Steps in its floor, the font west, the silt under the wheel east.
  wharf_3(r, K) {
    K.air(1, 2, 38, 22); flight(K, 11, 22, 21, 1); lip(K, 32, 33);
    K.candles(23, 8, 34); K.ent('sign', 25, 23, { text: 'THE GREAT SLUICE. SOMETHING HAS GROWN IN THE SILT UNDER THE WHEEL.' });
  },
  // The Chandlery: the shop at the foot of the Chainmarket's stair, where a ship could be fitted from truck to keel, and
  // the heads of all the ones that came to nothing are kept on the wall.
  wharf_4(r, K) { K.air(1, 2, 78, 22).solid(24, 2, 78, 6); crossWall(r, 42); flight(K, 39, 22, 21, -1); lip(K, 17, 18); K.candles(23, 8, 48, 70); },
  // The crane loft: quiet. The tread wheel that works the quay's crane, the stair up from the quay beside it.
  wharf_5(r, K) { over(r, { fx: 0.8, y: 96 }, { up: 60 }); K.air(1, 2, 38, 22); K.candles(23, 5, 35); K.ent('vessel', 32, 23, { what: 'life', id: r.id }); },
  // The Barge Basin: the quay stops at deep water. Across it on the moored barges and a mooring dolphin, along the side of
  // the ship, to the crane pier and the lofts' stair; one more barge to the far quay under the water-gate. A hook-man on the
  // middle barge, one of the sluice's guards on the far quay.
  wharf_6(r, K) {
    night(r, { fx: 0.24, y: 64 }); K.air(1, 0, 118, 16).solid(1, 17, 118, 22);
    water(r, K, 17, 59, 17, 22, 20); water(r, K, 84, 100, 17, 22, 20);
    K.plat(20, 32, 18).plat(36, 39, 16).plat(43, 56, 18).plat(86, 98, 18);
    K.solid(56, 0, 63, 1).solid(70, 0, 86, 1); flight(K, 80, 16, 15, -1); lip(K, 64, 65);
    K.ent('sign', 10, 17, { text: 'THE BARGE BASIN. DEEP WATER. KEEP TO THE BARGES.' });
    K.foe('dockhook', 50, 18).foe('sluiceguard', 108, 17);
  },
  // The Net Lofts: over the basin. Up out of the pier's stair among the drying nets; a stair to the gallery where the
  // corks and the floats are kept, and what the netmakers hid at the end of it. A frost-mage of the sluice's keepers reads
  // by the lamps; put them out the first time through.
  wharf_7(r, K) {
    over(r, { fx: 0.7, y: 100 }, { up: 60 }); K.air(1, 2, 78, 22); flight(K, 43, 22, 10, 1); K.plat(53, 76, 13);
    K.candles(23, 8, 36, 66); K.candles(13, 58, 74);
    K.ent('chest', 71, 13, { item: 'arms', id: r.id }).ent('vessel', 5, 23, { what: 'mana', id: r.id });   // and what the netmakers left at the dead end
    K.foe('rimemagus', 58, 23);
    r.scen = { type: 'snuff', title: 'THE LOFT LAMPS', text: 'THE KEEPERS READ THE TIDE BY THESE LAMPS. PUT OUT EVERY ONE.', pool: ['knifeman', 'dockhook'], points: [P(10, 23), P(40, 23), P(70, 23)], max: 3, every: 110 };
  },
  // The Water-Gate Tower: three storeys of one stair, and the gate's own leaf hanging in the middle of it on its chains.
  // The lofts' door at the windlass, the far quay's on the middle floor, the Drowned Row's and the culvert's at the foot.
  wharf_8(r, K) {
    over(r, { fx: 0.3, y: 92 }, { up: 60 }); K.air(1, 2, 38, 72); slab(K, 23); slab(K, 48); well(K, 23, 11, 17); well(K, 48, 11, 17);
    flight(K, 34, 72, 25, -1); flight(K, 34, 47, 25, -1);
    K.candles(73, 7); K.candles(48, 6, 26); K.candles(23, 22, 34);
    K.ent('chest', 5, 23, { item: 'gold', id: r.id });
    K.foe('sluiceguard', 20, 73).foe('rimemagus', 26, 23);
  },
  // The Drowned Row: the low street the river took. Its deck runs west from the tower over the sunk roofs: two reaches of
  // deep water, the first crossed on a dolphin and a stack of crates, the second on a barge; at the deck's end the cut and
  // the stair down to the sluice, and a plank over it. West of that the street lies six rows lower: the piles' door, only
  // ever dropped to. The first time along the deck the drowned come up out of both reaches until the tide bell.
  wharf_9(r, K) {
    night(r, { fx: 0.5, y: 62 }); K.air(1, 0, 118, 22).solid(24, 17, 118, 22).air(28, 17, 42, 22); flight(K, 37, 22, 6, 1); K.plat(28, 39, 17);
    water(r, K, 50, 62, 17, 22, 19); water(r, K, 80, 94, 17, 22, 19); K.plat(52, 54, 16).plat(57, 60, 15).plat(82, 92, 17);
    K.ent('sign', 19, 23, { text: 'THE DROWNED ROW. ITS DECK IS REACHED FROM THE WATER-GATE.' }).ent('vessel', 8, 23, { what: 'mana', id: r.id }).ent('sign', 45, 17, { text: 'THE SLUICE STAIR.' }).ent('sign', 26, 17, { text: 'THE SUNK END. NO WAY BACK UP.' });
    K.foe('drowned', 70, 17).foe('drowned', 102, 17);
    r.scen = { type: 'vigil', title: 'THE ROW RISES', text: 'THE DROWNED ARE COMING UP OUT OF THE REACHES. HOLD THE DECK UNTIL THE TIDE BELL.', time: 1400, pool: ['drowned'], points: [P(47, 17), P(64, 17), P(77, 17), P(97, 17)], max: 3, every: 90, zone: [43, 0, 118, 17] };   // a vigil, not an ambush: a foe knocked into a reach cannot hold the doors shut
  },
  // Under the Fish Quay: its piles, standing in the river. The quay's stair comes down among them; the font west, the
  // sump's stair by it; east over the shallows, on the landing stage or through them, the Drowned Row's sunk end. The first
  // of the drowned stands in the water.
  wharf_a(r, K) {
    over(r, { fx: 0.3, y: 104 }); K.air(1, 2, 118, 22); flight(K, 35, 22, 21, 1); lip(K, 56, 57); wade(r, K, 62, 71); wade(r, K, 78, 104); K.plat(80, 98, 20);
    K.candles(23, 8, 32, 75, 110);
    K.ent('sign', 28, 23, { text: 'THE SILT SUMP IS UNDER THIS HATCH.' });
    K.foe('drowned', 101, 24).foe('chainback', 66, 24);   // broke its mooring chain
  },
  // The Silt Sump: the bottom of the wharf, and the inside of a ship. The piles' stair comes down through her deck; her
  // ballast and her cargo where they slid; what went down with her is in her bows, with the bruiser who dives for it. The
  // font's door is a hole in her side six rows up, only ever dropped from.
  wharf_b(r, K) {
    K.air(1, 2, 118, 22); flight(K, 43, 22, 21, 1); lip(K, 64, 65);
    K.solid(1, 20, 14, 22); flight(K, 17, 22, 3, -1); K.solid(106, 17, 118, 22); K.plat(74, 90, 18);
    K.candles(20, 4); K.candles(23, 30, 70, 98); K.candles(17, 115);
    K.ent('chest', 9, 20, { item: 'gold', id: r.id }).ent('sign', 110, 17, { text: 'THE SUMP. NO WAY BACK UP TO THIS DOOR.' });
    K.foe('brineclaw', 58, 23).foe('rimeglaive', 40, 23);   // a Rimeglaive of the Oathbound stands in her waist
    K.foe('bruiser', 26, 23).foe('ironsting', 92, 23);   // it nests in her ballast, under the low deck: the drop from the font's shelf lands short of it
  },
  // The sluice culvert: between the tower's foot and the far wayring. A leaf of the sluice shuts it; the great wheel lifts
  // it. What the keepers left is seen through its bars.
  wharf_c(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 38, 6).solid(18, 7, 18, 17);
    r.bars.push({ kind: 'phobos', look: 'gSluice', needs: 'ph_sluice', text: 'A LEAF OF THE SLUICE SHUTS THE CULVERT. THE GREAT WHEEL LIFTS IT.', x0: 18, y0: 18, x1: 18, y1: 22 }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 18] = 1;
    K.ent('chest', 36, 23, { item: 'gold', id: r.id }); K.candles(23, 5, 23);
  },
  // The wheel house: the great wheel itself, and the hand-crank it will turn for one man on.
  wharf_e(r, K) { K.air(1, 2, 38, 22); },
  // The harbour-master's: the river through the bars of his window.
  wharf_g(r, K) { over(r, { fx: 0.4, y: 78 }, { up: 60 }); },
  // The far wayring, under the culvert: up its stair and the leaf is behind you.
  wharf_h(r, K) { K.air(1, 2, 38, 22); flight(K, 11, 22, 21, 1); lip(K, 32, 33); },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };

// The Slough Hermit's silt is his own ground still: dressed from the wharf's old pieces, as his fight wants it (the lords are another's work)
function oldSilt(r, K) {
  const W = K.W, H = K.H, k = 'wh_sluice_frame', foot = H - 2; r.outdoor = false;
  K.skin('wh_pile_row', 'wh_black_silt', 'wh_ceil_underdeck', 2, 0.26).tone(0.7, TIMBER, true).platKind('whp_landing_stage')
    .wall(k, 0, 0, W - 1, H - 1, 0.7).band('par_sluice_house', 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, 0.7, 1)
    .prop('extras/ex_pile_column', 5, foot).prop('extras/ex_pile_column', W - 5, foot).prop('extras/ex_pile_column', W / 2 - 5, foot).prop('extras/ex_pile_column', W / 2 + 5, foot)
    // the lord's stagings stand 6 and 9 rows up: a crate stack by each end one and a posted one before the middle, so a 4-row jump mounts them
    .plat(16, 19, 20, 'whp_fish_crates').plat(62, 65, 20, 'whp_fish_crates').plat(26, 29, 20, 'whp_fish_crates').plat(30, 32, 17, 'whp_fish_crates').pole(30.3, 17, 23, RAIL).pole(32.4, 17, 23, RAIL)
    .plat(51, 54, 20, 'whp_fish_crates').plat(48, 50, 17, 'whp_fish_crates').pole(48.3, 17, 23, RAIL).pole(50.4, 17, 23, RAIL);
}

export function buildWharf(r, inside) {
  const f = ROOM[r.id];
  if (f && !['relic', 'vest', 'warp', 'save'].includes(r.kind)) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  if (r.kind === 'boss') return oldSilt(r, K);
  if (r.gate === 'dark') { K.air(1, 7, 38, 17); crossWall(r, null, 0); }   // (nothing hangs from the wreckers' vault but the wall over their gate)
  r.noPlate = true;
  if (f) return f(r, K);
  lowVault(r, K, r.kind === 'secret' && r.gate !== 'high' ? 6 : r.kind === 'warp' ? 6 : 4);
}

// The Rookeries of Phobos, laid out whole by hand (its plan too: `layRookeries`) and painted whole at the bake
// (tools/art/phobos/rookeries.mjs, tools/bake_rooms.mjs). The slum that was nailed together against the city wall, and
// round a dead elm older than the wall. He comes out of the postern onto its roofs; the court is under him. Down the
// court's stairs to the Pest House, where the sick were put; along Fever Row, under the roofs, or along the Rope Walks,
// over them; both ways end at the elm, which is hollow, with a stair pegged up the inside of it. The Plague Rook has the
// crown of it. East, the pigeon lofts hang in its boughs and step down to the Low Road Gate and the wharf.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks, GATES } from '../castle.js';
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
const prize = (r, K, x, y) => (r.prize === 'arms' ? K.ent('chest', x, y, { item: 'arms', id: r.id }) : K.ent('vessel', x - 0.5, y, { what: r.prize, id: r.id }));
const grille = (r, x, o) => { r.bars.push({ x0: x, y0: 18, x1: x, y1: 22, ...o }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + x] = 1; };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the postern gate from the Barbican
// (1), the court (2, two storeys, the way in on its upper) and the Low Road Gate (3), where the wharf's opens.
// Map cells x -34..-24, y 5..8. Rooms are made in this order, so their names do not move.
export function layRookeries({ A, room, join, relink }) {
  relink('barbican_4', 'rookeries_1', { hx: 20 });   // the postern's stair comes up in the middle of the ward's floor
  const pest = room(-34, 7, 2, 2), ropes = room(-31, 6, 3, 1), row = room(-32, 7, 4, 1), elm = room(-28, 5, 1, 3), lofts = room(-27, 6, 3, 1);   // 4 5 6 7 8
  const arena = room(-27, 5, 2, 1, 'boss'), relic = room(-25, 5, 1, 1, 'relic', { side: 'W', gives: A.gives });                                    // 9 a
  const save2 = room(-29, 5, 1, 1, 'save', { side: 'E' }), hide = room(-31, 8, 1, 1), save1 = room(-32, 8, 1, 1, 'save', { side: 'W' }), warp2 = room(-27, 7, 1, 1, 'warp', { side: 'W' });   // b c d e
  const s1 = room(-26, 7, 1, 1, 'secret', { gate: 'slide', prize: 'life' }), s2 = room(-24, 5, 1, 1, 'secret', { gate: 'high', prize: 'mana' }), s3 = room(-29, 8, 1, 1, 'secret', { gate: 'grate', prize: 'arms' });   // f g h
  Object.assign(A, { arena, relic, approach: elm, warp: warp2 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), hub = { id: 'rookeries_2' }, stub = { id: 'rookeries_3' };
  J(hub, -32, 6, ropes, -31, 6); J(hub, -34, 6, pest, -34, 7, { hx: 10 }); J(pest, -33, 7, row, -32, 7); J(pest, -33, 8, save1, -32, 8);
  J(ropes, -30, 6, row, -30, 7, { hx: 8 }); J(ropes, -29, 6, elm, -28, 6); J(row, -29, 7, elm, -28, 7); J(row, -31, 7, hide, -31, 8, { hx: 10 }); J(row, -29, 7, s3, -29, 8, { hx: 8 });
  J(save2, -29, 5, elm, -28, 5); J(elm, -28, 5, arena, -27, 5); J(elm, -28, 6, lofts, -27, 6); J(elm, -28, 7, warp2, -27, 7);
  J(arena, -26, 5, relic, -25, 5); J(relic, -25, 5, lofts, -25, 6, { hx: 26 });   // behind what the Rook kept, the stair down into the lofts by the Low Road Gate
  J(warp2, -27, 7, s1, -26, 7); J(lofts, -26, 6, s1, -26, 7, { hx: 30 }); J(lofts, -25, 6, stub, -24, 6); J(stub, -24, 6, s2, -24, 5, { hx: 17, apartA: true });
}

const ROOM = {
  // The Postern Stair: down out of the Barbican by the ward's own trap, and under the inner portcullis onto the roofs.
  rookeries_1(r, K) {
    K.air(42, 2, 78, 22).solid(1, 2, 51, 7).solid(68, 2, 78, 7); flight(K, 43, 22, 21, 1); lip(K, 64, 65);
  },
  // The Washing Galleries: the hub. The postern lets him out on a house's roof, the court two storeys under him: a stair
  // down through the roof, or the rope bridge straight over to the rag house and its galleries. The pump in the middle.
  rookeries_2(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.44, y: 60 }, roofs: 150 }); K.air(1, 0, 118, 47);
    K.solid(72, 23, 118, 24); well(K, 23, 77, 83); flight(K, 100, 47, 25, -1);
    K.plat(36, 71, 23);                                                              // the bridge over the court
    K.solid(1, 23, 35, 24).solid(1, 36, 30, 37); flight(K, 42, 47, 12, -1); well(K, 23, 14, 20); flight(K, 9, 35, 13, 1);
    K.plat(52, 61, 44).plat(56, 60, 40).plat(48, 53, 19);                            // the wash-house's lean-to and its ridge; the bridge's own crow's nest
    K.ent('sign', 98, 23, { text: 'THE WASHING GALLERIES. MIND THE LINES.' }).ent('brazier', 66, 48).ent('candle', 28, 36).ent('candle', 6, 23).ent('candle', 112, 23).ent('candle', 108, 48);
    K.ent('chest', 10, 23, { item: 'gold', id: r.id }).ent('chest', 51, 19, { item: 'gold', id: r.id + ':nest' });
    K.foe('snatcher', 88, 23).foe('roofrunner', 54, 23).foe('duskrend', 72, 48).foe('roofrunner', 24, 36).foe('knifeman', 48, 48).foe('snatcher', 26, 23);
  },
  // The Low Road Gate: the east end of the Rookeries, the wharf's gate beyond. A chimney of a shaft goes up out of
  // sight over the middle of it, with nothing to climb it by. A rimeback came down it, and the watchman is gone.
  rookeries_3(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 14, 8).solid(25, 2, 38, 8);
    K.candles(23, 4, 36); K.ent('sign', 28, 23, { text: 'THE LOW ROAD GATE. LOCKED FROM THE ROOFS: THE ROOF KING KEEPS ITS KEY.' });
    K.foe('rimeback', 18, 23);
  },
  // The Pest House: under the court, where they put the sick. A long ward of curtained cribs under the vault, and below it
  // the still-room and the old well. The first time in, the house wakes.
  rookeries_4(r, K) {
    K.air(1, 2, 78, 47); flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    slab(K, 23); well(K, 23, 57, 63); flight(K, 40, 47, 25, 1);
    K.plat(46, 54, 19).plat(12, 18, 44).plat(19, 28, 40).plat(66, 74, 44);
    K.candles(23, 6, 40, 72); K.candles(48, 5, 34, 60);
    K.ent('chest', 24, 40, { item: 'gold', id: r.id }).ent('chest', 72, 44, { item: 'gold', id: r.id + ':low' });
    K.foe('bruiser', 26, 48).foe('knifeman', 44, 23).foe('censerknight', 54, 48).foe('snatcher', 70, 23);
    r.scen = { type: 'vigil', title: 'THE HOUSE WAKES', text: 'EVERY CURTAIN IN THE WARD HAS MOVED. OUTLAST THE HOUSE.', time: 1500, pool: ['snatcher', 'roofrunner', 'snatcher'], points: [P(40, 23), P(68, 23), P(20, 48), P(58, 48), P(70, 48)], max: 3, every: 90 };
  },
  // The Rope Walks: out of the court by a yard, up over three roofs and two bridges to the elm's lowest bough. The trap in
  // the first yard goes down into Fever Row. The Roof King's men hold it, and a ward burns on their lamps.
  rookeries_5(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.74, y: 58 }, up: 60, roofs: 240 }); K.air(1, 0, 118, 22);
    flight(K, 15, 22, 6, 1); K.solid(21, 17, 38, 22).plat(39, 59, 17).solid(60, 17, 74, 22); flight(K, 44, 22, 6, -1); flight(K, 71, 16, 4, 1); K.solid(75, 13, 84, 22).plat(85, 94, 13).solid(95, 13, 103, 14); flight(K, 113, 22, 10, -1);
    K.plat(63, 68, 12).plat(28, 33, 13);                                             // the water butt's stand; a chimney's pots
    K.candles(23, 8, 90); K.candles(17, 24, 62); K.candles(13, 80, 100);
    K.ent('chest', 66, 12, { item: 'gold', id: r.id }).ent('chest', 92, 23, { item: 'arms', id: r.id + ':yard' });
    K.foe('bravo', 34, 17).foe('roofrunner', 64, 17).foe('knifeman', 80, 13).foe('snatcher', 94, 23).foe('roofrunner', 100, 13);
    r.scen = { type: 'snuff', title: 'THE ROOF KING\'S LAMPS', text: 'A WARD BURNS ON THE LAMPS OF THE WALKS. PUT OUT EVERY ONE.', pool: ['snatcher', 'knifeman'], points: [P(30, 17), P(68, 17), P(99, 13)], max: 3, every: 110 };
  },
  // Fever Row: the street under the roofs, built over till there is no sky in it but down the alleys. Every door has the mark on it. Stoops, pent roofs, a cart left standing; the
  // flight up to the walks' yard; at the far end the elm's roots come through the row, and there is a door in them.
  rookeries_6(r, K) {
    r.wsky = phobosSky({ moon: { fx: 0.62, y: 110 }, up: 20, roofs: 260 }); K.air(1, 2, 158, 22);   // (its sky is down the alleys)
    K.solid(1, 2, 46, 5).solid(62, 2, 83, 5).solid(99, 2, 118, 5).solid(134, 2, 158, 5); flight(K, 71, 22, 21, 1); lip(K, 92, 93);
    flight(K, 18, 22, 2, 1); K.solid(20, 21, 30, 22); flight(K, 32, 22, 2, -1);
    K.plat(20, 29, 16).plat(27, 29, 19).plat(36, 43, 19).plat(56, 61, 20).plat(103, 108, 19).plat(112, 120, 15).plat(128, 133, 19);
    K.candles(23, 6, 48, 96, 138); K.candles(21, 25);
    K.ent('sign', 12, 23, { text: 'FEVER ROW. A CROSS ON THE DOOR MEANS KNOCK AND RUN.' }).ent('chest', 116, 15, { item: 'gold', id: r.id }).ent('chest', 23, 16, { item: 'gold', id: r.id + ':sill' });
    K.foe('watchman', 28, 21).foe('bravo', 118, 23).foe('knifeman', 66, 23).foe('snatcher', 142, 23).foe('censerknight', 104, 23);
  },
  // The Hollow Elm: inside the trunk. Three storeys of floor let into the old wood and a stair pegged up it, a door at
  // each side of every one: roots, boughs and crown.
  rookeries_7(r, K) {
    r.wsky = phobosSky({ moon: { fx: 0.72, y: 70 }, up: 40, near: false });   // (through the holes where its boughs were)
    K.air(1, 2, 38, 72); slab(K, 48); slab(K, 23);
    well(K, 48, 24, 30); flight(K, 7, 72, 25, 1); well(K, 23, 9, 15); flight(K, 32, 47, 25, -1);
    K.plat(4, 10, 64).plat(28, 35, 39).plat(16, 24, 19).plat(14, 18, 15);
    K.candles(73, 20, 34); K.candles(48, 5, 20); K.candles(23, 22, 34);
    K.ent('chest', 16, 15, { item: 'arms', id: r.id, far: true }).ent('chest', 32, 39, { item: 'gold', id: r.id + ':nest' });
    K.foe('rimeback', 24, 73).foe('snatcher', 14, 48).foe('knifeman', 26, 23);
  },
  // The Pigeon Lofts: from the elm's bough down roof by roof to the Low Road Gate. The first time across, the Roof King's
  // men close the roofs behind him: he runs for the far door before their bell.
  rookeries_8(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.7, y: 58 }, up: 60, roofs: 240 }); K.air(1, 0, 118, 22).solid(98, 0, 105, 1).solid(112, 0, 118, 1);
    K.plat(9, 20, 19).plat(23, 34, 15).plat(26, 31, 11); flight(K, 36, 22, 6, 1); K.solid(42, 17, 58, 22); flight(K, 64, 22, 6, -1);
    flight(K, 89, 22, 21, 1); lip(K, 110, 111);
    K.ent('chest', 28, 11, { item: 'gold', id: r.id });
    K.candles(23, 7, 84, 100); K.candles(17, 45, 56);
    K.foe('roofrunner', 28, 15).foe('knifeman', 52, 17).foe('bravo', 80, 23).foe('snatcher', 30, 23);
    r.scen = { type: 'flight', title: 'THE ROOF RUN', text: 'THE ROOF KING\'S MEN ARE CLOSING THE ROOFS. RUN FOR THE FAR DOOR.', note: 'RUN FOR THE FAR DOOR', won: 'OVER THE ROOFS', lateTitle: 'THEIR BELL HAS GONE', lateNote: 'PAY THE ROOF KING\'S MEN IN STEEL',
      goals: [{ x: P(115, 23)[0], y: 23 * TILE, w: 64 }, { x: P(4, 23)[0], y: 23 * TILE, w: 64 }], time: 1500,
      pool: ['snatcher', 'roofrunner', 'knifeman'], points: [P(28, 15), P(34, 23), P(52, 17), P(76, 23), P(94, 23), P(110, 23)], max: 3, every: 110,
      late: [at('bravo', 76, 23), at('knifeman', 52, 17), at('roofrunner', 100, 23)] };
  },
  // What the Rook kept: the key on its hook, a grille across the garret that the key itself opens, and the stair down
  // behind it into the lofts.
  rookeries_a(r, K) {
    r.wsky = phobosSky({ moon: { fx: 0.27, y: 84 }, up: 40, near: false });
    K.air(1, 2, 38, 22);
    for (const e of r.ents) if (e.type === 'relic') e.x = 9 * TILE + 8; else if (e.type === 'candle') e.x = (e.x < 320 ? 4 : 14) * TILE + 8;
    K.solid(20, 2, 21, 17); grille(r, 20, { kind: 'phobos', look: 'gCellar', needs: 'ph_rook', text: 'A GRILLE ACROSS THE GARRET, AND THE ROOF KING\'S OWN LOCK ON IT.' });
  },
  // The Row's cellar: under the flap in Fever Row, what the row keeps quiet about.
  rookeries_c(r, K) {
    K.air(1, 2, 38, 22); flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    K.plat(4, 10, 19); K.candles(23, 20); K.ent('chest', 6, 19, { item: 'arms', id: r.id });
  },
  // Three hides. The pigeon feed store, under a stair in the lofts: what is behind the bins only the Low Road reaches.
  rookeries_f(r, K) {
    K.air(1, 2, 38, 22); flight(K, 13, 22, 21, 1); lip(K, 34, 35); K.solid(24, 13, 38, 14).solid(24, 15, 26, 20);
    K.candles(23, 9, 36); prize(r, K, 33, 23);
  },
  // The dead man's cellar, two doors down from the elm; the row's watch put the grate across it, and lost the key.
  rookeries_h(r, K) {
    K.air(1, 2, 38, 22); flight(K, 30, 22, 21, -1); lip(K, 8, 9); K.solid(32, 2, 33, 17); grille(r, 32, { kind: 'grate', ...GATES.grate });
    K.candles(23, 14); prize(r, K, 36, 23);
  },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };

// The Rook's Ridge: the highest roofs of the slum, one long ridge of them under the open sky, from the elm he comes out of to
// the King's Garret. The ledges are the lord's own (src/bosses/rookeries.js), and what carries each is painted under it
// (tools/art/phobos/rooksridge.mjs). The sky is the palest thing in it, so the lord is black against it: the moon stands in
// the middle of the view and of the city there is only the hill of far roofs. The blue night is laid as a layer, stood on the
// FOOT of the view (p: 0, y: its top above the foot), so that its pale half is behind the lord however tall the screen is; hung
// from the top as a sky's `night` is, a phone and a small window would show the black half alone. The plain dark under it gives
// the moon its halo: two pale rings.
const RIDGE_SKY = () => { const S = phobosSky({ moon: { s: 'woods_moonL', fx: 0.5, y: 112 }, up: 120, near: false }); return { ...S, night: 'uc_dark', L: [{ s: 'woods_nightA', p: 0, y: 430, night: 1 }, ...S.L.filter((l) => l.moon), { s: 'bm_hill', p: 0.06, y: 150, dx: 200 }] }; };
function rooksRidge(r, K) {
  r.outdoor = true; r.noPlate = true; r.wsky = RIDGE_SKY(); r.panes = [[0, -60, K.W * 16, 362]];   // (panes: it is open air, and nothing sticks to it: wallStain, src/fx.js)
  K.air(1, 0, K.W - 2, 1);
}

export function buildRookeries(r, inside) {
  const f = ROOM[r.id];
  if (f && r.kind !== 'relic' && r.kind !== 'vest') { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  if (r.kind === 'boss') return rooksRidge(r, K);
  r.noPlate = true;
  if (f) return f(r, K);
  if (r.kind !== 'warp') lowVault(r, K, r.kind === 'secret' && r.gate !== 'high' ? 6 : r.kind === 'vest' ? 7 : 4);
}

// The Bone Yards of Phobos, laid out whole by hand (its plan too: `layBoneyards`) and painted whole at the bake
// (tools/art/phobos/boneyards.mjs, tools/bake_rooms.mjs). The city's burial ground behind the Cinder Quarter, and the one
// quiet place in it: knapped flint and pale freestone in chequers, yews older than the wall, low mist, and a grave light
// in a green glass wherever the Lantern Watch still pays for one. Lych Row (the hub) under the charnel house; the Yew Walk
// east to the Charnel Gate; over them the Terrace of Mausolea, the Pyre House at its end and the Sexton's Bell Tower up to
// the Warden's lodge and the old yard where the Row Warden digs; under them the Bone-Hole and the Old Crypt, and the
// Charnel Range, half of it still in the earth; the Sunken Way down the east wall to the Ashwardens' postern over the
// Barracks. Every hatch has a stair that runs through it. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit, crossWall } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these four as in src/areas/barbican.js)
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const grille = (r, x, o) => { r.bars.push({ x0: x, y0: 18, x1: x, y1: 22, ...o }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + x] = 1; };
const over = (r, moon, o) => { r.wsky = phobosSky({ moon, near: false, graves: true, ...o }); };   // the night through the openings of a room that has a roof
const night = (r, moon, o) => { r.outdoor = true; r.wsky = phobosSky({ moon, graves: true, ...o }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the lych gatehouse off the
// Cinder Quarter (boneyards_1), the hub (boneyards_2), the Charnel Gate's lodge (boneyards_3, east to the Mages' Rise),
// the Ashwardens' postern over the Barracks (boneyards_4) and the yard beside it (boneyards_5). Map cells x -23..-14,
// y -12..-5. Rooms are made in this order, so their names do not move.
export function layBoneyards({ A, room, join }) {
  const yew = room(-17, -9, 3, 1), hole = room(-21, -8, 3, 1), crypt = room(-21, -7, 3, 1), range = room(-18, -8, 4, 2), way = room(-14, -8, 1, 3);   // 6 7 8 9 a
  const terr = room(-17, -10, 3, 1), pyre = room(-14, -11, 1, 2), bell = room(-18, -12, 1, 3), lodge = room(-19, -11, 1, 1);                         // b c d e
  const arena = room(-21, -12, 2, 2, 'boss'), relic = room(-22, -11, 1, 1, 'relic', { side: 'E', gives: A.gives });                                   // f g
  const warp1 = room(-22, -10, 1, 1, 'warp', { side: 'E' }), save1 = room(-22, -8, 1, 1, 'save', { side: 'E' }), warp2 = room(-15, -6, 1, 1, 'warp', { side: 'E' }), save2 = room(-19, -12, 1, 1, 'save', { side: 'E' });   // h i j k
  const s1 = room(-22, -7, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'life' }), s2 = room(-17, -12, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' }), s3 = room(-15, -11, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'arms' });   // l m n
  const gate = { id: 'boneyards_1' }, hub = { id: 'boneyards_2' }, charnel = { id: 'boneyards_3' }, post = { id: 'boneyards_5' };
  Object.assign(A, { arena, relic, approach: lodge, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the row: Lych Row, the Yew Walk, the Charnel Gate
  J(hub, -18, -9, yew, -17, -9); J(yew, -15, -9, charnel, -14, -9, { apartA: true });   // the walk's tiers are sheer on the west: its east end is reached the long way round
  // under the row: the Bone-Hole under the charnel house, the Old Crypt under that, both out onto the Charnel Range
  J(hub, -20, -9, hole, -20, -8, { hx: 10 }); J(save1, -22, -8, hole, -21, -8); J(hole, -19, -8, range, -18, -8); J(hole, -19, -8, crypt, -19, -7, { hx: 4 });
  J(crypt, -19, -7, range, -18, -7); J(s1, -22, -7, crypt, -21, -7); J(yew, -17, -9, range, -17, -8, { hx: 12 });
  // the east wall: the Sunken Way from the gate's lodge down past the Range to the postern yard
  J(charnel, -14, -9, way, -14, -8, { hx: 28 }); J(range, -15, -7, way, -14, -7); J(warp2, -15, -6, way, -14, -6); J(way, -14, -6, post, -14, -5, { hx: 24 });
  // over the row: the Terrace of Mausolea, the Pyre House, the Bell Tower, the Warden's lodge and his yard
  J(terr, -15, -10, yew, -15, -9, { hx: 8, apartB: true }); J(terr, -15, -10, pyre, -14, -10); J(s3, -15, -11, pyre, -14, -11); J(bell, -18, -10, terr, -17, -10);
  J(lodge, -19, -11, bell, -18, -11); J(bell, -18, -12, s2, -17, -12); J(save2, -19, -12, lodge, -19, -11, { hx: 8 }); J(arena, -20, -11, lodge, -19, -11); J(relic, -22, -11, arena, -21, -11);
  // the short ways back: the tower's foot drops into Lych Row; the Warden's strongroom has a stair down to the watch loft and its wayring, over the lych gatehouse, behind a grille that wants his key
  J(bell, -18, -10, hub, -18, -9, { hx: 8, drop: true }); J(relic, -22, -11, warp1, -22, -10, { hx: 14 }); J(warp1, -22, -10, gate, -22, -9, { hx: 6 });
}

const ROOM = {
  // The Lych Gatehouse: in from the Cinder Quarter under the lych roof, where the bearers set a coffin down; the watch
  // loft and its wayring up its own stair.
  boneyards_1(r, K) { over(r, { fx: 0.34, y: 132 }); K.air(1, 2, 78, 22).solid(1, 2, 38, 4).solid(72, 2, 78, 6); crossWall(r); flight(K, 68, 22, 21, -1); lip(K, 46, 47); },
  // Lych Row: the hub. The first rows of the dead; the charnel house in the middle of it on its porch, its bays stacked to
  // the arch, the bone-hole's stair at the foot of its steps; east, the foot of the Sexton's bell tower (its trap is only
  // ever fallen out of) and the way on under the yews. The first of the risen comes up alone.
  boneyards_2(r, K) {
    night(r, { fx: 0.3, y: 66 }); K.air(1, 0, 158, 22);
    K.solid(66, 20, 96, 22); flight(K, 63, 22, 3, 1); flight(K, 99, 22, 3, -1);
    K.solid(119, 0, 127, 1).solid(134, 0, 143, 1); K.plat(119, 122, 20).plat(124, 138, 17);   // the tower over its foot: a table tomb, and the pent roof of the ringers' door
    K.ent('sign', 20, 23, { text: 'LYCH ROW. THE DEAD OF PHOBOS LIE EAST OF THIS GATE. THE LANTERN WATCH KEEPS THE ROWS.' }).ent('sign', 46, 23, { text: 'THE BONE-HOLE.' }).ent('brazier', 60, 23).ent('brazier', 102, 23);
    K.ent('vessel', 126, 17, { what: 'life', id: r.id });   // on the pent roof, in sight from the row
    K.foe('pallchoir', 29, 23);
    K.foe('risen', 38, 23).foe('boneguard', 84, 20).foe('gravehound', 110, 23);
    K.foe('duskrend', 146, 23);   // a duskrend out of the Rookeries hunts the dark end of the row, under the yews
  },
  // The Charnel Gate's lodge: quiet. The Ashwardens' gate east to the Mages' Rise, the watch box, and the head of the
  // Sunken Way in its floor.
  boneyards_3(r, K) { K.air(1, 2, 38, 22).solid(1, 2, 38, 4); K.candles(23, 8, 23); K.ent('sign', 19, 23, { text: 'THE CHARNEL GATE. THE SUNKEN WAY GOES DOWN TO THE ASHWARDENS\' POSTERN.' }); },
  // The Ashwardens' postern: up out of the Barracks' bell tower, and out to the yard under its hearse arch.
  boneyards_4(r, K) { over(r, { fx: 0.5, y: 140 }); K.air(1, 2, 78, 22).solid(1, 2, 78, 5); crossWall(r); },
  // The postern yard: the foot of the Sunken Way, a corner of the yards shut in by its walls. One of the old knights lies
  // in its clay.
  boneyards_5(r, K) {
    night(r, { fx: 0.24, y: 84 }); K.air(1, 0, 38, 22).solid(19, 0, 23, 1).solid(30, 0, 38, 1); flight(K, 7, 22, 21, 1); lip(K, 28, 29);
    K.plat(32, 36, 20); K.ent('vessel', 34, 20, { what: 'mana', id: r.id }); K.foe('charnelknight', 28, 23);
  },
  // The Yew Walk: the old avenue to the Charnel Gate. The hollow yew at its west end, and the stair inside it down to the
  // Range; the grave tiers heaped in the middle of the walk, climbed over from the gate's side, a witch of the yards on
  // their crown and the stair up through the terrace's own wall.
  boneyards_6(r, K) {
    night(r, { fx: 0.66, y: 60 }); K.air(1, 0, 118, 22);
    K.solid(54, 17, 100, 22); flight(K, 106, 22, 6, -1); K.solid(80, 0, 87, 1).solid(94, 0, 104, 1); flight(K, 77, 16, 15, 1); lip(K, 92, 93);   // the tiers' west face is a sheer retaining wall: only ever dropped down
    K.ent('sign', 24, 23, { text: 'THE YEW WALK.' }).ent('sign', 47, 23, { text: 'THE TIERS. CLIMBED FROM THE CHARNEL GATE.' }).ent('chest', 51, 23, { item: 'gold', id: r.id });
    K.foe('gravehound', 34, 23).foe('bonewitch', 72, 17).foe('risen', 62, 17);
    K.foe('pestwarden', 41, 23);   // one of the Charnel Watch walks the avenue under the tiers
  },
  // The Bone-Hole: the charnel house's undercroft, where the rows are emptied to, and all of it sorted: the walls are
  // built of it. A coffin loft over the crypt's stair; a low vault east to the Range.
  boneyards_7(r, K) {
    K.air(1, 2, 118, 22).solid(100, 2, 118, 8).solid(1, 2, 24, 7); flight(K, 33, 22, 21, 1); lip(K, 54, 55);
    flight(K, 97, 22, 7, -1); K.plat(72, 90, 16);
    K.candles(23, 10, 28, 46, 64, 80, 103, 113); K.candles(16, 76);
    K.ent('vessel', 73, 16, { what: 'mana', id: r.id });   // at the end of the loft, over the necromancer
    K.foe('hivesexton', 46, 23);
    K.foe('necromancer', 80, 23).foe('boneguard', 62, 23).foe('boneguard', 20, 23);
    K.foe('barrowknight', 40, 23);   // a Barrow Knight of the Oathbound digs among the graves
  },
  // The Old Crypt: under the Bone-Hole. The founders on their tombs under a low vault, the old knight who keeps them, and
  // a wall at the west end that is not one.
  boneyards_8(r, K) {
    K.air(1, 2, 118, 22).solid(1, 2, 80, 6); flight(K, 106, 22, 21, -1); lip(K, 84, 85);
    K.plat(20, 27, 20).plat(44, 51, 20).plat(66, 73, 20);   // the lids of three of the founders' tombs
    K.candles(23, 12, 32, 58, 78, 111);
    K.ent('chest', 8, 23, { item: 'gold', id: r.id });   // against the wall that is not one: the wrong turn pays
    K.foe('skullknight', 40, 23).foe('boneguard', 66, 23);
    r.scen = { type: 'snuff', title: 'THE GRAVE LIGHT', text: 'A GRAVE LIGHT BURNS ON THE CRYPT\'S CANDLES. PUT OUT EVERY ONE.', pool: ['boneguard', 'bonewitch'], points: [P(10, 23), P(60, 23), P(112, 23)], max: 3, every: 110 };
  },
  // The Charnel Range: the great yard, on two levels. West, the hollow yew's stair comes down among its roots, under the
  // walk, onto the old terrace; then the earth stops and it is all open: two flights and a landing down to the new rows, a
  // mausoleum among them, and the Sunken Way's door. Under the terrace its vaults, the crypt's door at the end of them.
  // The first time among the new rows the whole range gets up.
  boneyards_9(r, K) {
    night(r, { fx: 0.72, y: 60 }); K.air(1, 0, 158, 47);
    K.solid(1, 23, 68, 37).solid(1, 0, 51, 1).solid(58, 0, 68, 1).solid(1, 2, 26, 4); flight(K, 35, 22, 21, 1); lip(K, 56, 57);
    K.down(69, 23, 12).solid(80, 35, 88, 36).down(89, 35, 13);
    K.plat(122, 141, 41).plat(144, 149, 44);
    K.ent('chest', 137, 41, { item: 'arms', id: r.id }).ent('sign', 8, 23, { text: 'THE CHARNEL RANGE. OLD ROWS ABOVE. NEW ROWS BELOW.' }).ent('brazier', 78, 48).ent('brazier', 152, 48);
    K.foe('bonewitch', 30, 23).foe('risen', 36, 48);   // alone on the old rows; a sleeper under the vaults
    K.foe('charnelknight', 114, 48);   // and the first of the old knights alone among the new
    r.scen = { type: 'ambush', title: 'THE RANGE WAKES', text: 'THE NEW ROWS ARE GETTING UP, AND THE GATES ARE SHUT. PUT THEM BACK IN THE EARTH.', waves: [[at('risen', 106, 48), at('risen', 138, 48)], [at('gravehound', 104, 48), at('boneguard', 146, 48), at('risen', 120, 48)], [at('boneguard', 126, 48, { elite: true }), at('bonewitch', 132, 41), at('risen', 108, 48)]] };
  },
  // The Sunken Way: a lane cut down through the oldest graves, three storeys, a flight each way. The Range's door on the
  // middle landing, the far wayring's at the foot, and the postern yard under it.
  boneyards_a(r, K) {
    K.air(1, 2, 38, 72); slab(K, 23); slab(K, 48); well(K, 23, 4, 10); well(K, 48, 29, 35);
    flight(K, 11, 22, 21, 1); lip(K, 32, 33); flight(K, 27, 47, 25, -1); flight(K, 12, 72, 25, 1);
    K.plat(30, 37, 69); K.candles(48, 14); K.candles(73, 20);
    K.ent('chest', 35, 69, { item: 'gold', id: r.id });
    K.foe('bonewitch', 24, 23).foe('knellwarden', 24, 48);   // the garrison keeps the middle of the way, by the Range's door
  },
  // The Terrace of Mausolea: the rich dead, over the walk, with the whole burning city to look at. The great angel on her
  // steps in the middle of it; the Pyre House at the east end, the bell tower's door at the west.
  boneyards_b(r, K) {
    night(r, { fx: 0.42, y: 62 }, { up: 70 }); K.air(1, 0, 118, 22);
    K.solid(48, 20, 66, 22); flight(K, 45, 22, 3, 1); flight(K, 69, 22, 3, -1); K.plat(24, 35, 19).plat(26, 33, 15);
    K.ent('chest', 31, 15, { item: 'gold', id: r.id }).ent('sign', 12, 23, { text: 'THE TERRACE OF MAUSOLEA.' }).ent('brazier', 78, 23);
    K.foe('bonewitch', 57, 20).foe('skullknight', 80, 23).foe('risen', 40, 23);
  },
  // The Pyre House: the Ashwardens' burning floor under its hood. The cold pyre on its hearth; a stair and its landing up
  // to the ash gallery, and an iron grating over the fire itself.
  boneyards_c(r, K) { over(r, { fx: 0.56, y: 96 }, { up: 60 });
    K.air(1, 2, 38, 47); K.solid(1, 23, 38, 24); K.air(24, 23, 38, 24); K.air(9, 23, 18, 24).plat(9, 18, 23);
    K.solid(8, 46, 16, 47); flight(K, 6, 47, 2, 1); flight(K, 18, 47, 2, -1);
    flight(K, 21, 47, 11, 1); K.plat(32, 38, 37); flight(K, 37, 36, 14, -1); r.stairLands = [[32, 38, 37]];
    K.candles(48, 34); K.candles(23, 6);
    K.ent('chest', 21, 23, { item: 'gold', id: r.id });
    K.foe('necromancer', 13, 46).foe('pestwarden', 26, 48);   // one of the Charnel Watch keeps the burning floor
    K.ent('brazier', 37, 48, { kindle: true }).ent('brazier', 9, 46, { kindle: true }).ent('brazier', 7, 23, { kindle: true });   // the Ashwardens' braziers: the floor, the pyre's hearth, the ash gallery
    r.scen = { type: 'kindle', title: 'THE COLD PYRE', text: 'THE ASHWARDENS\' FIRES ARE OUT, AND THE DARK COMES IN. KINDLE EVERY BRAZIER.', note: 'KINDLE THE BRAZIERS', won: 'THE PYRE HOUSE BURNS AGAIN', pool: ['boneguard', 'bonewitch', 'boneguard'], max: 3, every: 110 };
  },
  // The Sexton's Bell Tower: three storeys of one stair. From the terrace's door past the Warden's to the ringers' floor
  // under the passing bell. Its foot has a trap, down onto Lych Row.
  boneyards_d(r, K) { over(r, { fx: 0.6, y: 88 }, { up: 80 });
    K.air(1, 2, 38, 72); slab(K, 23); slab(K, 48); well(K, 23, 11, 17); well(K, 48, 11, 17);
    flight(K, 34, 72, 25, -1); flight(K, 34, 47, 25, -1);
    K.candles(73, 18); K.candles(48, 6, 26); K.candles(23, 21);
    K.ent('chest', 4, 23, { item: 'gold', id: r.id });   // at the west end of the ringers' floor, past its keepers
    K.foe('necromancer', 22, 23);
    K.foe('knellwarden', 28, 23);   // a knell-warden of the garrison stands the ringers' floor, under the passing bell
  },
  // The Warden's lodge: quiet. His door west, the tower's east, and his stair up to the font.
  boneyards_e(r, K) {
    K.air(1, 2, 38, 22); flight(K, 30, 22, 21, -1); lip(K, 8, 9);
    K.candles(23, 7, 18); K.ent('sign', 6, 23, { text: 'THE OLD YARD. THE ROW WARDEN DIGS HERE, AND HE DIGS ALONE.' });
  },
  // His strongroom, over the watch loft: what he kept, and the stair down behind his own grille.
  boneyards_g(r, K) { K.air(1, 2, 38, 22).solid(1, 2, 38, 5); for (const e of r.ents) if (e.type === 'relic') e.x = 28 * TILE + 8; else if (e.type === 'candle') e.x = (e.x < 320 ? 24 : 32) * TILE + 8; },
  boneyards_h(r, K) { over(r, { fx: 0.7, y: 92 }, { up: 70 });
    for (const e of r.ents) if (e.type === 'warp') e.x = 294;   // clear of the grille
    K.air(1, 2, 38, 22); flight(K, 36, 22, 21, -1); K.solid(12, 2, 13, 17); for (let x = 14; x < 24; x++) K.solid(x, Math.max(3, x - 13), x, 17); K.air(14, 2, 15, 2); lip(K, 14, 15);   // (the stair comes down through the wall itself)
    grille(r, 22, { head: 1, kind: 'phobos', look: 'gCharnel', needs: 'ph_charnel', text: 'A GRILLE ACROSS THE FOOT OF THE STAIR. IT WANTS THE ROW WARDEN\'S KEY.' });
  },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };

// The Warden's Yard: the oldest ground there is here, open to the sky, his lodge at one end of it and a great yew at the other
// (tools/art/phobos/wardensyard.mjs). The ledges are the lord's own (src/bosses/boneyards.js). As on the Rook's Ridge the blue night
// is a layer stood on the foot of the view, so that its pale half is behind the lord however tall the screen is
// (laid three times over: the head of it, which is one plain dark, goes on up a tall one).
const YARD_SKY = () => { const S = phobosSky({ moon: { s: 'woods_moonL', fx: 0.6, y: 172 }, graves: true, up: 120 }); return { ...S, night: 'uc_dark', L: [{ s: 'woods_nightA', p: 0, y: 550, dx: 610, night: 1 }, { s: 'woods_nightA', p: 0, y: 490, dx: 330, night: 1 }, { s: 'woods_nightA', p: 0, y: 430, night: 1 }, ...S.L.filter((l) => l.moon || l.s === 'ph_graves' || l.s === 'woods_mist6')] }; };
function wardensYard(r, K) {
  r.outdoor = true; r.noPlate = true; r.wsky = YARD_SKY(); r.panes = [[0, -60, K.W * 16, 680]];   // (panes: it is open air, and nothing sticks to it: wallStain, src/fx.js)
  K.air(1, 0, K.W - 2, 1);
}

export function buildBoneyards(r, inside) {
  const f = ROOM[r.id];
  if (f && !['relic', 'vest', 'warp'].includes(r.kind)) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  if (r.kind === 'boss') return wardensYard(r, K);
  r.noPlate = true;
  if (f) return f(r, K);
  if (r.id === 'boneyards_k') over(r, { fx: 0.46, y: 110 }, { up: 40 });   // (the ringers' chapel has a window)
  lowVault(r, K, r.kind === 'secret' && r.gate !== 'high' ? 6 : r.kind === 'warp' ? 6 : 4);
}

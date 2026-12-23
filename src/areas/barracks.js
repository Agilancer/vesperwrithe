// The Barracks Ward of Phobos, laid out whole by hand (its plan too: `layBarracks`) and painted whole at the bake
// (tools/art/phobos/barracks.mjs, tools/bake_rooms.mjs). The soldiers' quarter behind the curfew gate, square, scrubbed
// and lime-washed, and everything in it in a row. The Drill Yard lies between two barrack fronts, a stair going up into
// each: the bunk room west, the mess hall east, and out of both again onto the Curtain Walk over their roofs, so a man goes
// from the yard to the wall in one climb. The bell tower stands on the wall, the Charnel Postern at the top of it. East
// of the yard the stables and the Parade Gate; under them the General's stair, his door, and the ground where Varkoth
// keeps the curfew; under the yard the stores and the powder cellar, the short way back his seal opens.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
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
const grille = (r, x, o) => { r.bars.push({ x0: x, y0: 18, x1: x, y1: 22, ...o }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + x] = 1; };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the curfew gatehouse
// (barracks_1), the hub (barracks_2), and the three rooms other districts' gates open off: the Parade Gate east
// (barracks_3), the Charnel Postern north (barracks_4), the General's Door south (barracks_5). Map cells x -19..-11,
// y -4..4. Rooms are made in this order, so their names do not move.
export function layBarracks({ A, room, join, relink }) {
  const bunk = room(-17, 0, 2, 1), mess = room(-15, 0, 2, 1), walk = room(-17, -1, 4, 1), bell = room(-16, -3, 1, 2), stab = room(-13, 1, 2, 1);   // 6 7 8 9 a
  const qm = room(-17, 2, 2, 1), powder = room(-16, 3, 1, 1), stair = room(-12, 2, 1, 2);                                                         // b c d
  const arena = room(-15, 3, 3, 2, 'boss'), relic = room(-16, 4, 1, 1, 'relic', { side: 'E', gives: A.gives });                                    // e f
  const warp1 = room(-18, 0, 1, 1, 'warp', { side: 'E' }), save1 = room(-13, 0, 1, 1, 'save', { side: 'W' }), warp2 = room(-11, 3, 1, 1, 'warp', { side: 'W' }), save2 = room(-11, 4, 1, 1, 'save', { side: 'W' });   // g h i j
  const s1 = room(-18, 2, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'life' }), s2 = room(-17, -3, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'mana' }), s3 = room(-15, -2, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'arms' });   // k l m
  const hub = { id: 'barracks_2' }, gate = { id: 'barracks_3' }, charnel = { id: 'barracks_4' }, door = { id: 'barracks_5' };
  Object.assign(A, { arena, relic, approach: door, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  relink('chainmarket_3', 'barracks_1', { fb: 11 });   // the weigh house's tally gallery comes in on a landing of the curfew gatehouse
  J(hub, -17, 1, bunk, -17, 0, { hx: 30 }); J(hub, -14, 1, mess, -14, 0, { hx: 4 }); J(hub, -17, 1, qm, -17, 2, { hx: 20 }); J(hub, -14, 1, stab, -13, 1); J(stab, -12, 1, gate, -11, 1);
  J(bunk, -16, 0, mess, -15, 0); J(warp1, -18, 0, bunk, -17, 0); J(mess, -14, 0, save1, -13, 0);
  J(bunk, -17, 0, walk, -17, -1, { hx: 4 }); J(mess, -14, 0, walk, -14, -1, { hx: 30 }); J(walk, -16, -1, bell, -16, -2, { hx: 24 });
  J(bell, -16, -3, charnel, -16, -4, { hx: 8 }); J(s2, -17, -3, bell, -16, -3); J(bell, -16, -2, s3, -15, -2); relink('barracks_4', 'boneyards_4', { hx: 31 });
  J(stab, -12, 1, stair, -12, 2, { hx: 20 }); J(stair, -12, 3, door, -12, 4, { hx: 8 }); J(stair, -12, 3, warp2, -11, 3);
  J(save1, -13, 0, stab, -13, 1, { hx: 28 }); J(warp2, -11, 3, save2, -11, 4, { hx: 28 }); J(warp1, -18, 0, { id: 'barracks_1' }, -18, 1, { hx: 6 }); relink('barracks_5', 'dukesrow_4', { hx: 12 });   // the font over the stables; the General's wayring over his font; the yard's wayring over the gatehouse
  J(arena, -13, 4, door, -12, 4); J(door, -12, 4, save2, -11, 4); J(relic, -16, 4, arena, -15, 4);
  J(powder, -16, 3, relic, -16, 4, { hx: 32 }); J(qm, -16, 2, powder, -16, 3, { hx: 6 }); J(s1, -18, 2, qm, -17, 2);   // the short way back from Varkoth: his strongroom, the powder cellar, the stores, the yard
}

const ROOM = {
  // The Curfew Gate: in on the weigh house's landing, down it, under the ward's portcullis; the wayring up its own stair.
  barracks_1(r, K) {
    for (const e of r.ents) if (e.type === 'candle' && e.x < 200) e.x = 26 * TILE; K.air(1, 6, 37, 22).solid(1, 2, 37, 5).solid(1, 11, 4, 22).down(5, 11, 12, 22); K.air(42, 2, 78, 22).solid(59, 2, 78, 7); flight(K, 68, 22, 21, -1); lip(K, 46, 47);
  },
  // The Drill Yard: the hub, between the two barrack fronts, the moon in the gap of them. A stair up into each; the rostrum
  // the curfew is read from in the middle, under his standard. The first time across, it is read to him.
  barracks_2(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.32, y: 70 }, roofs: 60 }); K.air(1, 0, 158, 22);
    K.solid(1, 0, 29, 1).solid(36, 0, 60, 1).solid(99, 0, 123, 1).solid(130, 0, 158, 1);
    flight(K, 52, 22, 21, -1); lip(K, 30, 31); flight(K, 107, 22, 21, 1); lip(K, 128, 129);
    K.solid(73, 21, 86, 22); flight(K, 71, 22, 2, 1); flight(K, 88, 22, 2, -1);
    K.plat(6, 15, 19).plat(17, 25, 15).plat(143, 152, 19).plat(133, 141, 15);           // the sentries' walks on the two fronts
    K.ent('sign', 62, 23, { text: 'THE DRILL YARD' }).ent('brazier', 66, 23).ent('brazier', 94, 23).ent('candle', 6, 23).ent('candle', 152, 23);
    K.ent('chest', 22, 15, { item: 'gold', id: r.id });
    K.foe('vowblade', 80, 21).foe('ironsword', 58, 23).foe('redbow', 137, 15).foe('redbow', 11, 19);
    r.scen = { type: 'ambush', title: 'CURFEW', text: 'THE CURFEW IS CALLED AND THE GATES ARE SHUT. CUT DOWN THE WARD.', waves: [[at('redspear', 40, 23), at('redspear', 118, 23)], [at('redshield', 66, 23), at('redbow', 137, 15), at('redsword', 112, 23)], [at('sergeant', 94, 23, { elite: true }), at('redspear', 40, 23), at('redspear', 120, 23)]] };
  },
  // The Parade Gate: the way out of the ward to the Castle Approach. The portcullis room's gallery over the roadway, a
  // crossbow on it over the shield in the gate.
  barracks_3(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 38, 4); flight(K, 7, 22, 8, 1); K.plat(15, 31, 15);
    K.candles(23, 36); K.ent('sign', 20, 23, { text: 'THE PARADE GATE. IT WANTS GENERAL VARKOTH\'S SEAL.' });
    K.foe('redshield', 27, 23).foe('redbow', 24, 15);
  },
  // The Charnel Postern: the open head of the bell tower, the ward's back way over the curfew wall to the Bone Yards. The
  // Pestwarden has the watch of it, and what the Ashwardens left on their sill pays for the climb.
  barracks_4(r, K) {
    r.wsky = phobosSky({ moon: { fx: 0.24, y: 96 }, up: 30, near: false }); K.air(1, 2, 38, 22); flight(K, 14, 22, 21, 1); lip(K, 35, 36);
    K.plat(26, 34, 19); K.ent('vessel', 31.5, 19, { what: 'mana', id: r.id }); K.candles(23, 4);
    K.foe('pestwarden', 24, 23);
    K.ent('sign', 18, 23, { text: 'THE CHARNEL POSTERN. THE ASHWARDENS\' GATE: SHUT SINCE THEIR KEY WAS TAKEN.' });
  },
  // The General's Door: quiet. One flight down to it, his colours, the font through the east door, the garden postern in
  // the floor, and his own door west.
  barracks_5(r, K) {
    K.air(1, 2, 38, 22); flight(K, 30, 22, 21, -1); lip(K, 8, 9);
    K.candles(23, 6, 34);
  },
  // The Long Barrack Room: up through its floor and on up through its roof; and east under the low joists the bunks,
  // three high, that he can climb.
  barracks_6(r, K) {
    K.air(1, 2, 78, 22).solid(40, 2, 78, 7); flight(K, 26, 22, 21, -1); lip(K, 4, 5);
    for (const x of [43, 53, 63]) K.plat(x, x + 6, 19).plat(x, x + 6, 15);
    K.candles(23, 28, 51, 72); K.ent('chest', 66, 15, { item: 'gold', id: r.id });
    K.foe('redshield', 44, 23).foe('redsword', 60, 23).foe('redbow', 56, 15);
  },
  // The Mess Hall: the long tables, the officers' board on its dais, the pipers' gallery over the door end. The first
  // standard-bearer eats alone.
  barracks_7(r, K) {
    K.air(1, 2, 78, 22); flight(K, 53, 22, 21, 1); lip(K, 74, 75);
    K.solid(8, 21, 21, 22); flight(K, 6, 22, 2, 1); flight(K, 23, 22, 2, -1); flight(K, 40, 22, 7, -1); K.plat(20, 33, 16);
    K.candles(21, 20); K.ent('chest', 22, 16, { item: 'gold', id: r.id });
    K.foe('standardbearer', 17, 21).foe('twinregent', 33, 23);
  },
  // The Curtain Walk: the top of the curfew wall over the barrack roofs, end to end. The bell tower in the middle of it,
  // its stair out on the walk; the bastion the masons are at. The first time along it, the watch comes up every stair.
  barracks_8(r, K) {
    r.outdoor = true; r.wsky = phobosSky({ moon: { fx: 0.62, y: 64 }, roofs: 60 }); K.air(1, 0, 158, 22);
    K.solid(50, 0, 63, 1).solid(70, 0, 82, 1); flight(K, 47, 22, 21, 1); lip(K, 68, 69);
    flight(K, 90, 22, 5, 1); K.solid(95, 18, 121, 22).air(98, 18, 101, 22).air(107, 18, 110, 22); flight(K, 126, 22, 5, -1); K.plat(102, 112, 14).plat(105, 109, 10);
    K.plat(20, 29, 19).plat(136, 145, 19);
    K.ent('chest', 107, 10, { item: 'arms', id: r.id }); K.ent('brazier', 36, 23).ent('brazier', 96, 18).ent('brazier', 118, 18).ent('candle', 16, 23).ent('candle', 146, 23);
    K.foe('sergeant', 34, 23).foe('redbow', 140, 19).foe('redspear', 132, 23).foe('vowblade', 112, 18).foe('redbow', 25, 19);
    r.scen = { type: 'vigil', title: 'HOLD THE WALL', text: 'THE WATCH COMES UP EVERY STAIR. HOLD THE WALL UNTIL THE BELL.', time: 1500, pool: ['redspear', 'redsword', 'redshield'], points: [P(18, 23), P(78, 23), P(108, 18), P(140, 23)], max: 3, every: 90 };
  },
  // The Bell Tower: the curfew bell's own turret. Up one side of it to the bell, and up past the bell to its head.
  barracks_9(r, K) {
    K.air(1, 2, 38, 47); slab(K, 23); well(K, 23, 20, 26); flight(K, 3, 47, 25, 1); flight(K, 30, 22, 21, -1); lip(K, 8, 9);
    K.plat(26, 31, 44).plat(5, 12, 19).air(33, 23, 35, 24).plat(33, 35, 23);   // (the shaft the bell's weight goes up and down in, through the ringers' floor)
    K.candles(48, 18); K.candles(23, 37); K.ent('chest', 31, 44, { item: 'gold', id: r.id });
    K.foe('redbow', 14, 23).foe('redspear', 24, 48);
  },
  // The Stables: the stalls and the hay loft over them, the font's stair, the General's stair through a trap in the floor.
  // The first halberd of the Iron Ward keeps the horses.
  barracks_a(r, K) {
    K.air(1, 2, 78, 22); flight(K, 11, 22, 21, 1); lip(K, 32, 33); flight(K, 38, 22, 7, 1); K.solid(45, 16, 73, 17);
    K.candles(23, 7, 74); K.ent('chest', 70, 16, { item: 'gold', id: r.id });
    K.foe('vesperguard', 60, 16).foe('ironhalberd', 54, 23);
  },
  // The Quartermaster's Stores: under the yard's flap, his racks to the vault, the powder cellar's stair at the foot of
  // the yard's. A captain of the Iron Ward counts the kit.
  barracks_b(r, K) {
    K.air(1, 2, 78, 22).solid(56, 2, 78, 7); flight(K, 42, 22, 21, -1); lip(K, 20, 21);
    K.plat(58, 65, 19).plat(68, 75, 19).plat(63, 70, 15).plat(5, 13, 19);
    K.candles(23, 17, 44, 77); K.ent('chest', 67, 15, { item: 'gold', id: r.id });
    K.foe('knellwarden', 26, 23).foe('knightcaptain', 62, 23);
  },
  // The Powder Cellar: between the stores and Varkoth's strongroom, a grille across it that wants his seal.
  barracks_c(r, K) {
    K.air(1, 2, 38, 22); flight(K, 28, 22, 21, -1); lip(K, 6, 7); K.solid(30, 2, 31, 17);
    grille(r, 30, { kind: 'phobos', look: 'gParade', needs: 'ph_parade', text: 'A GRILLE ACROSS THE POWDER CELLAR. IT WANTS GENERAL VARKOTH\'S SEAL.' });
    K.plat(33, 38, 19); K.ent('chest', 36, 19, { item: 'gold', id: r.id + ':seal' });
  },
  // The General's Stair: down from the stables, a flight each way, his oath-knight on the landing. The first time, the Iron
  // Ward rally to their colours on it: the standard-bearer must fall before the doors open.
  barracks_d(r, K) {
    K.air(1, 2, 38, 47); flight(K, 3, 22, 21, 1); lip(K, 24, 25); slab(K, 23); well(K, 23, 11, 17); flight(K, 34, 47, 25, -1);
    K.candles(48, 6, 26); K.candles(23, 31); K.ent('chest', 37, 23, { item: 'gold', id: r.id });
    K.foe('redhalberd', 20, 48).foe('vowblade', 28, 23);
    r.scen = { type: 'hunt', title: 'THE COLOURS', text: 'THE IRON WARD RALLY TO THEIR COLOURS. CUT DOWN THE STANDARD-BEARER.', note: 'CUT DOWN THE STANDARD-BEARER', won: 'THE COLOURS ARE DOWN',
      mark: { kind: 'standardbearer' }, spots: [P(26, 23), P(20, 48)], guard: [{ kind: 'redsword', dx: 48 }, { kind: 'redspear', dx: -48 }], pool: ['redsword', 'redspear', 'redshield'], points: [P(4, 48), P(18, 48), P(28, 48), P(22, 23), P(34, 23)], max: 3, every: 130 };   // on the landing or at the foot, whichever is farther from where he came in
  },
  // Varkoth's strongroom: what he kept, and behind it the stair to the powder cellar.
  barracks_f(r, K) {
    K.air(1, 2, 38, 22).air(39, 19, 39, 22); flight(K, 15, 22, 21, 1); lip(K, 36, 37);
    for (const e of r.ents) if (e.type === 'relic') e.x = 8 * TILE + 8; else if (e.type === 'candle') e.x = (e.x < 320 ? 4 : 12) * TILE + 8;
  },
  // The font by the General's door, under his wayring.
  barracks_j(r, K) { K.air(1, 2, 38, 22); flight(K, 11, 22, 21, 1); lip(K, 32, 33); K.ent('save', 30.75, 23); K.candles(23, 26, 35.5); },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };

// Varkoth's parade ground is his own ground still: dressed from the ward's old pieces, as his fight wants it (the lords are another's work)
const STONE = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];
function parade(r, K) {
  const W = K.W, H = K.H;
  K.skin('bk_stone_flemish', 'bk_clay_parade', 'bk_ceil_gate', 2, 0.26).fog('#0c0d12').tone(0.7, STONE, true).platKind('bkp_parapet_walk')
    .wall('bk_stone_english_band', 0, 0, W - 1, H - 1, 0.7).band('par_parade_flag', 1, W - 2, H - 2, { dim: 0.5 }).wall('bk_stone_english_band', 0, 0, W - 1, H - 10, 0.7, 1)
    .prop('extras/ex_gate_pier', 5, H - 2).prop('extras/ex_gate_pier', W - 5, H - 2).prop('extras/ex_flagstaff', 20, H - 2).prop('extras/ex_flagstaff', W - 20, H - 2);
}

export function buildBarracks(r, inside) {
  const f = ROOM[r.id];
  if (f && r.kind !== 'relic' && r.kind !== 'vest') { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  if (r.kind === 'boss') return parade(r, K);
  r.noPlate = true;
  if (f) return f(r, K);
  lowVault(r, K, r.kind === 'secret' && r.gate !== 'high' ? 6 : r.kind === 'warp' ? 6 : 4);
}

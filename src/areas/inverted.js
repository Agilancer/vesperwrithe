// The Inverted Keep, laid out whole by hand (the plan too: `layInverted`) and painted whole at the bake (tools/art/castle/inverted.mjs, tools/bake_rooms.mjs).
// The black water under the castle has always shown the castle, the other way up. When its lord fell the castle went quiet; nobody told the water. So its windows are still lit, its lamps still
// stand on their chains toward a floor that is over his head, and on its throne sits the one who came up those stairs, won, and sat down. He is not to be mistaken for Velscour.
// In by the bed of the pump cistern (aqueduct_3e), which opens once the journey is done: he falls out of the water into the water's own cistern, and from there it is all downward, through the
// great rooms he knows, to the throne at the very bottom. Two ways round at the head of it (the bells or the stacks), two in the middle (the mirrors, or the clock and the garden), two at the
// foot (the great hall's floor, or the shaft), and a side of the house (the nave, the armoury, the grand entrance) that is only for those who want what is in it.
// What moves here is src/turnwork.js: the castle's things fall up, and the glass makes them fall down. His wings know which way is up, and it is not this way: the Bat Wing does nothing here
// (`r.noWing`, src/player.js). Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Whether every glass, table and lamp takes him where it should: node tools/check_turn.mjs.
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { underSky } from '../castlesky.js';

// the room each of these is the other side of
export const OTHER = { inverted_1: 'aqueduct_3e', inverted_2: 'foundry_6k', inverted_3: 'stacks_23', inverted_4: 'clock_77', inverted_5: 'chapel_1e', inverted_6: 'mirrors_5v', inverted_7: 'conservatory_4j', inverted_8: 'observatory_7d',
  inverted_9: 'armoury_4e', inverted_a: 'keep_9c', inverted_b: 'keep_94', inverted_c: 'hall', inverted_d: 'spire_a0', inverted_e: 'spire_a3', inverted_f: 'spire_9q', inverted_g: 'spire_dn', inverted_h: 'spire_do', inverted_i: 'keep_di',
  inverted_j: 'spire_dq', inverted_k: 'keep_dk', inverted_l: 'spire_s1', inverted_m: 'keep_dl' };
const dress = (r) => { r.noPlate = true; r.noWing = r.id !== 'inverted_l'; if (!r.wsky) r.wsky = underSky(); };
const open = (r, f) => { shellOf(r); f(); cutLinks(r); dress(r); };
// everything open but the shell, and then what stone there is: [x0, y0, x1, y1] ...
const stone = (K, ...L) => { K.air(1, 2, K.W - 2, K.H - 3); for (const q of L) K.solid(...q); return K; };
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const gold = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'gold', id: r.id + (n && ':' + n) });
const arms = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'arms', id: r.id + (n && ':' + n) });

// The plan (src/phobos.js calls it). Map cells x 38..50, y 11..21, under the castle, as deep as the castle's crown is high. Rooms are made in this order, so their names do not move.
export function layInverted({ A, room, join }) {
  const pool = room(44, 11, 2, 1), bells = room(46, 11, 2, 2), stacks = room(43, 12, 3, 2), clock = room(46, 13, 5, 1), nave = room(40, 14, 3, 2), mirrors = room(43, 14, 3, 2);         // 1 2 3 4 5 6
  const garden = room(46, 14, 2, 2), sky = room(48, 14, 2, 2), arm = room(41, 16, 2, 2), hall = room(43, 16, 3, 2), shaft = room(46, 16, 1, 4), entry = room(38, 16, 3, 1);          // 7 8 9 a b c
  const court = room(43, 18, 3, 2), throne = room(43, 20, 2, 2), ante = room(45, 20, 1, 2);                                                                                        // d e f
  const w1 = room(42, 21, 1, 1, 'warp', { side: 'E' }), w2 = room(43, 11, 1, 1, 'warp', { side: 'E' }), v1 = room(42, 13, 1, 1, 'save', { side: 'E' }), v2 = room(42, 19, 1, 1, 'save', { side: 'E' });   // g h i j
  const s1 = room(47, 16, 1, 1, 'secret', { side: 'W', gate: 'dark', prize: 'life' }), s2 = room(50, 14, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' }), s3 = room(39, 15, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'arms' });   // k l m
  stacks.hub = true; Object.assign(A, { approach: ante, warp: w2, vest: pool });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), well = { id: 'aqueduct_3e' };
  J(well, 45, 10, pool, 45, 11, { hx: 9, drop: true }); J(pool, 44, 11, w2, 43, 11); J(pool, 45, 11, bells, 46, 11);
  J(stacks, 45, 12, bells, 46, 12, { fa: 25 }); J(stacks, 45, 13, clock, 46, 13); J(stacks, 43, 13, v1, 42, 13); J(stacks, 44, 13, mirrors, 44, 14, { hx: 8 });
  J(bells, 47, 12, clock, 47, 13, { hx: 22, drop: true }); J(clock, 47, 13, garden, 47, 14, { hx: 6, drop: true }); J(clock, 49, 13, sky, 49, 14, { hx: 2, drop: true });
  J(mirrors, 45, 14, garden, 46, 14, { fa: 25, fb: 25 }); J(garden, 47, 15, sky, 48, 15); J(sky, 49, 14, s2, 50, 14, { fa: 14 }); J(mirrors, 43, 15, nave, 42, 15); J(mirrors, 44, 15, hall, 44, 16, { hx: 34, drop: true });
  J(nave, 40, 15, s3, 39, 15); J(nave, 41, 15, arm, 41, 16, { hx: 8, drop: true }); J(arm, 41, 16, entry, 40, 16, { fa: 25 }); J(arm, 42, 17, hall, 43, 17);
  J(hall, 45, 16, shaft, 46, 16, { fa: 25, fb: 25 }); J(hall, 45, 17, court, 45, 18, { hx: 4, drop: true }); J(garden, 46, 15, shaft, 46, 16, { hx: 13 }); J(shaft, 46, 16, s1, 47, 16, { fa: 12 });
  J(court, 45, 18, shaft, 46, 18, { fa: 25, fb: 25 }); J(court, 45, 19, shaft, 46, 19); J(court, 43, 19, v2, 42, 19); J(court, 45, 19, ante, 45, 20, { hx: 24 }); J(ante, 45, 21, throne, 44, 21); J(throne, 43, 21, w1, 42, 21);
}

// the ways this place is made of, for tools/check_turn.mjs: [from [x, y] (the end of the floor he leaps off), [the gins in turn, by their place in the room's list], to [x, y]]
export const WAYS = {
  inverted_1: [[[63, 23], [1, 0], [60, 10]]],
  inverted_3: [[[34, 25], [0], [48, 17, 'up']], [[34, 25], [0], [55, 26]], [[53, 26], [0], [31, 25]], [[67, 26], [1], [84, 25]], [[80, 25], [1], [65, 26]], [[50, 17], [], [58, 12]]],
  inverted_4: [[[23, 23], [1], [41, 23]], [[39, 23], [1], [21, 23]], [[95, 23], [3, 4], [122, 23]], [[120, 23], [4, 3], [93, 23]], [[149, 23], [6, 7, 8, 9], [178, 23, 'low']]],
  inverted_5: [[[17, 25], [0, 1, 2], [43, 12]], [[103, 25], [5, 4, 3], [77, 12]]],
  inverted_a: [[[59, 48], [0, 1], [43, 19]], [[61, 18], [1], [43, 19]], [[59, 48], [0, 1], [62, 18]], [[65, 18], [2], [76, 18]]],
  inverted_d: [[[28, 48], [0], [28, 48]], [[41, 48], [0, 1], [53, 48, 'low']]],
  inverted_c: [[[42, 23], [0, 2, 3], [6, 11]]],
};
const ROOM = {
  // The Water Overhead: ARRIVE. He falls out of the water he dived into. Over his head the cistern's bed; the floor he stands on was its vault. West, the way down is a stair. East there is only
  // a drop, and at the foot of it the first glass, with a coffer on a chain over it: struck, the coffer comes down; when the sand has run it goes back up, and he can go with it.
  inverted_1(r, K) {
    stone(K, [1, 2, 23, 7], [1, 8, 13, 12], [56, 2, 58, 5], [31, 10, 36, 22], [41, 10, 54, 13], [45, 14, 54, 22], [59, 10, 78, 12], [37, 19, 44, 22]);
    K.air(14, 8, 30, 9); K.plat(26, 30, 10); flight(K, 13, 22, 13, 1);
    gold(r, K, 42, 19);
  },
  // The Standing Bells: the foundry's bell loft, whose bells hang upward from their beams. Its deck is the loft's old ceiling, broken in two places; under it the floor, where the pourers' presses float.
  inverted_2(r, K) {
    stone(K, [52, 2, 65, 5], [1, 23, 4, 26]); K.plat(5, 31, 26).plat(37, 44, 26).plat(54, 78, 26); flight(K, 32, 47, 22, 1); K.down(5, 23, 3);
    gold(r, K, 74, 26);
  },
  // The Stacks from Beneath: the hub. Two galleries of books that open downward, and between them the great orrery's dark, crossed by two lamps on their chains. Down on the floor, the way on.
  inverted_3(r, K) {
    stone(K, [1, 25, 34, 26], [80, 25, 118, 26]); well(K, 25, 20, 30); flight(K, 8, 47, 23, 1); well(K, 25, 88, 98); flight(K, 110, 47, 23, -1);
    K.plat(53, 67, 26).plat(47, 50, 17).plat(56, 70, 12); arms(r, K, 66, 12);   // (the arms: lean the west lamp under the little ledge, up on that, and over)
  },
  // The Hours Run Back: the long gallery of the clock, whose hands go the other way. Three breaks in its floor: a lamp to lean over the first, two for the second, and for the third a glass whose sand does not wait.
  inverted_4(r, K) {
    stone(K); for (const [a, b] of [[24, 38], [96, 119], [150, 175]]) K.air(a, 23, b, 23);
    gold(r, K, 146, 23); arms(r, K, 193, 23);
  },
  // The Nave Hung Up: the choir's loft, a floor now, with the rose window underfoot of it; two chandeliers stand in the aisles.
  inverted_5(r, K) {
    stone(K, [40, 12, 80, 13], [1, 25, 30, 26], [90, 25, 118, 26]); well(K, 25, 20, 29); flight(K, 7, 47, 23, 1); well(K, 25, 91, 100); flight(K, 113, 47, 23, -1);
    arms(r, K, 60, 12);
  },
  // The Hall of Mirrors: the only things in this house the right way up are in its glasses.
  inverted_6(r, K) {
    stone(K, [1, 25, 6, 26], [104, 25, 118, 26]); K.plat(7, 28, 25); flight(K, 51, 47, 23, -1); flight(K, 28, 24, 23, 1); lip(K, 51, 53); K.plat(48, 66, 28).plat(77, 81, 27).plat(92, 103, 25);
  },
  // The Garden That Hangs Down: palms root in the vault and grow toward the floor. The water goes up its fall.
  inverted_7(r, K) {
    stone(K, [1, 25, 14, 26], [71, 25, 78, 26]); K.plat(15, 22, 25).plat(27, 38, 26).plat(45, 57, 26).plat(70, 70, 25); flight(K, 47, 47, 23, 1);
    gold(r, K, 74, 25);
  },
  // The Sky Underfoot: the dome of the stars is a bowl here, and he walks round the lip of it.
  inverted_8(r, K) {
    stone(K); K.plat(32, 78, 26).plat(23, 30, 33).plat(66, 78, 14); flight(K, 8, 47, 15, 1); flight(K, 25, 32, 7, 1);
  },
  // The Armoury, Overhead: racks and mannequins for a ceiling. Nothing to climb: a floor to fight on, and four strongboxes on their chains over it, that stay where they are put.
  inverted_9(r, K) {
    stone(K, [36, 2, 41, 11], [1, 25, 24, 26]); K.plat(25, 34, 25); flight(K, 57, 47, 23, -1); arms(r, K, 72, 48);
  },
  // The Great Hall, Upturned: the set piece. The high table's feast floats the length of the hall, and the hall's own glass stands before the hearth.
  inverted_a(r, K) {
    stone(K, [88, 2, 108, 4]); K.plat(1, 27, 26).plat(94, 118, 25); flight(K, 49, 47, 22, -1); for (const x of [61, 75, 89, 104]) K.plat(x, x + 4, 18, 'own'); flight(K, 72, 47, 23, 1);
    gold(r, K, 6, 26); K.plat(40, 44, 19); arms(r, K, 42, 19, 'b');   // (from lamp to lamp to the table that floats, and over: or up on the table from below, when the glass lets it go)
  },
  // The Long Way Down: the keep's shaft. Its stair goes round and round it; the hoists, which are wardrobes, do not.
  inverted_b(r, K) {
    stone(K, [24, 12, 38, 13], [1, 25, 8, 26], [24, 37, 38, 38], [1, 50, 8, 51], [24, 62, 38, 63], [1, 75, 8, 76]);
    K.plat(21, 23, 12).plat(9, 10, 25).plat(21, 23, 37).plat(9, 10, 50).plat(21, 23, 62).plat(9, 12, 75);
    flight(K, 35, 97, 23, -1); flight(K, 8, 74, 13, 1); flight(K, 22, 61, 12, -1); flight(K, 8, 49, 13, 1); flight(K, 22, 36, 12, -1); flight(K, 8, 24, 13, 1); flight(K, 25, 11, 10, -1); lip(K, 13, 15);
    gold(r, K, 36, 62);
  },
  // The Grand Entrance, from over its own door: the stair he first came up hangs over his head. Nobody has ever come in this way. There is a prize for it.
  inverted_c(r, K) {
    stone(K, [59, 2, 72, 6], [73, 2, 118, 6], [112, 7, 118, 17]); K.plat(3, 7, 11, 'own'); arms(r, K, 5, 11);   // (the organ, which plays on its back)
  },
  // The Audience: the court waits on him, all of it, with its lamps standing.
  inverted_d(r, K) {
    stone(K, [1, 2, 20, 26], [98, 2, 118, 7], [98, 25, 118, 26]); K.plat(94, 97, 25); flight(K, 71, 47, 23, 1);
  },
  // The Throne Room: his.
  inverted_e(r, K) { stone(K); },
  // The Antechamber: the last lamp is a font. Behind the door somebody is practising a line.
  inverted_f(r, K) {
    stone(K, [1, 25, 24, 26]); well(K, 25, 13, 24); flight(K, 18, 47, 11, 1); K.plat(29, 33, 37); flight(K, 30, 36, 12, -1); flight(K, 4, 24, 23, 1); lip(K, 27, 29);
    K.ent('save', 34, 48);
  },
};
export function buildInverted(r, inside) {
  const f = ROOM[r.id], K = kit(r);
  if (f) return open(r, () => f(r, K));
  inside(r); dress(r);
}

// The Mages' Rise of Phobos, laid out whole by hand (its plan too: `layMagesrise`) and painted whole at the bake
// (tools/art/phobos/mages.mjs, tools/bake_rooms.mjs). The mages' hill of the city: striped stone, copper domes gone green,
// brass instruments, and the city's magic drawn up out of its wells as light. In from the Bone Yards' Charnel Gate under the
// college's undercroft to the Ward Court (the hub), where the ward-well stands open to the sky at the foot of the Ward
// Tower; up through the undercroft's hatch the loggia, where the college bell hangs chained, and the Hall of Glyphs over it
// with its great orrery still going round; under the court the Crag, the crystal cavern three storeys deep, down to the
// Under-Gate where the Rise Watch keeps the warded gate onto the Castle Approach; from there the Great Stair climbs the
// hill's flank (the quarry gallery cuts back from it into the Crag) to the Wardwrights' Yard, the Bell Tower over its open
// pit, and the High Bridge (blown in the ward-war: its middle is crossed on ward-stones the wards still hold in the air)
// back to the Ward Tower's head, the Avenue of Wards and the crown, where the Wardwright keeps his circle. His strongroom
// opens on the ringers' closet, a drop into the belfry; the far wayring is off the Bell Tower's first floor; his key lifts
// the ward-grille half way up the Ward Tower. Every hatch but the ringers' trap has a stair that runs through it.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { phobosSky } from '../nightsky.js';
import { accents } from '../accents.js';

const STONE = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#17152a'];   // the stairs' own stone (ENV.stone)
const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these three as in src/areas/tanners.js)
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const over = (r, moon, o) => { r.wsky = phobosSky({ moon, rise: true, ...o }); };   // the night through the openings of a room that has a roof
const night = (r, moon, o) => { r.outdoor = true; r.wsky = phobosSky({ moon, rise: true, ...o }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Charnel gatehouse off the
// Bone Yards (magesrise_1), the hub (magesrise_2) and the room over the warded gate down to the Castle Approach
// (magesrise_3). Map cells x -13..-3, y -14..-5. Rooms are made in this order, so their names do not move.
export function layMagesrise({ A, room, join }) {
  const tower = room(-8, -12, 1, 4), loggia = room(-11, -10, 2, 1), hall = room(-11, -12, 3, 2), crag = room(-11, -8, 3, 3), under = room(-8, -6, 2, 2);   // 4 5 6 7 8
  const stair = room(-5, -8, 1, 4), yard = room(-7, -9, 3, 1), bell = room(-4, -12, 1, 4), bridge = room(-7, -12, 3, 1), avenue = room(-8, -13, 1, 1);   // 9 a b c d
  const arena = room(-7, -14, 2, 2, 'boss'), relic = room(-5, -13, 1, 1, 'relic', { side: 'W', gives: A.gives });   // e f
  const warp1 = room(-12, -10, 1, 1, 'warp', { side: 'E' }), save1 = room(-12, -8, 1, 1, 'save', { side: 'E' }), warp2 = room(-3, -10, 1, 1, 'warp', { side: 'W' }), save2 = room(-3, -9, 1, 1, 'save', { side: 'W' }), save3 = room(-9, -13, 1, 1, 'save', { side: 'E' });   // g h i j k
  const s1 = room(-3, -12, 1, 1, 'secret', { side: 'W', gate: 'fake', prize: 'mana' }), s2 = room(-9, -5, 1, 1, 'secret', { side: 'E', gate: 'gaol', prize: 'arms' }), s3 = room(-12, -7, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'life' });   // l m n
  const quarry = room(-8, -7, 3, 1), closet = room(-4, -13, 1, 1);   // o p
  const vest = { id: 'magesrise_1' }, hub = { id: 'magesrise_2' }, gate = { id: 'magesrise_3' };
  Object.assign(A, { arena, relic, approach: avenue, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the way in: the Ward Court and its tower; up through the court's hatch the loggia, and the Hall of Glyphs over it
  J(hub, -9, -9, tower, -8, -9); J(hub, -10, -9, loggia, -10, -10, { hx: 16 }); J(warp1, -12, -10, vest, -12, -9, { hx: 24 }); J(warp1, -12, -10, loggia, -11, -10);
  J(hall, -10, -11, loggia, -10, -10, { hx: 2 }); J(hall, -9, -12, tower, -8, -12, { apartA: true });   // the hall's gallery is the tower head's: dropped from, never climbed to
  // down: the Crag under the court, the Under-Gate, the warded gate, and the Great Stair up the hill's flank to the yard;
  // the quarry gallery from the Crag's east wall to the Great Stair's corbel walk, the short way between them
  J(hub, -11, -9, crag, -11, -8, { hx: 10 }); J(save1, -12, -8, crag, -11, -8); J(s3, -12, -7, crag, -11, -7);
  J(crag, -9, -6, under, -8, -6); J(s2, -9, -5, under, -8, -5); J(under, -7, -5, gate, -6, -5); J(gate, -6, -5, stair, -5, -5);
  J(crag, -9, -7, quarry, -8, -7); J(quarry, -6, -7, stair, -5, -7, { fa: 19, fb: 19 });
  J(yard, -5, -9, stair, -5, -8, { hx: 13 }); J(yard, -5, -9, bell, -4, -9, { fb: 11 }); J(save2, -3, -9, bell, -4, -9, { fb: 11 }); J(warp2, -3, -10, bell, -4, -10);
  J(yard, -7, -9, tower, -8, -9, { fa: 17, fb: 17, apartB: true });   // the yard's terrace door opens on a corbel over the tower's foot: a drop, the short way back to the court
  // up: the Bell Tower, the High Bridge back to the Ward Tower's head, the Avenue of Wards, the crown
  J(bridge, -5, -12, bell, -4, -12, { fa: 15, fb: 15 }); J(bridge, -7, -12, tower, -8, -12, { fa: 15, fb: 15 }); J(s1, -3, -12, bell, -4, -12);
  J(avenue, -8, -13, tower, -8, -12, { hx: 6 }); J(save3, -9, -13, avenue, -8, -13); J(avenue, -8, -13, arena, -7, -13, { fa: 20 }); J(arena, -6, -13, relic, -5, -13);
  // the lord's strongroom opens on the ringers' closet, and the closet's trap drops into the belfry
  J(relic, -5, -13, closet, -4, -13); J(closet, -4, -13, bell, -4, -12, { hx: 26, drop: true });
}

const ROOM = {
  // The Charnel gatehouse: the college's own undercroft on its Bone Yards side. The gate west, the Ward Court east, and the
  // gatehouse stair up to the college's wayring.
  magesrise_1(r, K) { K.air(1, 2, 78, 22); flight(K, 47, 22, 21, 1); lip(K, 68, 69); },
  // The Ward Court: the hub, at the foot of the Ward Tower. In under the loggia, along its undercroft (the Crag's stair goes
  // down out of its floor, the loggia's climbs through its vault); then out under the night to the ward-well on its steps,
  // the light going up out of it, where the first of the Rise Watch stands alone; and the Ward Tower's door in its drum.
  magesrise_2(r, K) {
    night(r, { fx: 0.66, y: 54 }); K.air(1, 0, 118, 22).solid(1, 0, 55, 1).solid(62, 0, 79, 1); flight(K, 39, 22, 21, 1); lip(K, 60, 61);
    K.solid(86, 21, 100, 22).up(84, 22, 2, 22).down(101, 21, 2, 22);          // the well's steps
    K.ent('sign', 7, 23, { text: 'THE MAGES\' RISE. THE WARD COURT. THE WARDWRIGHT KEEPS ITS CROWN, AND THE RISE WATCH KEEPS HIS WARDS.' })
      .ent('sign', 18, 23, { text: 'THE CRAG IS DOWN THIS STAIR, AND THE WAY TO THE LOWER GATE.' }).ent('sign', 37, 23, { text: 'THE LOGGIA IS UP THE STAIR.' })
      .ent('sign', 115, 23, { text: 'THE WARD TOWER.' }).ent('chest', 68, 23, { item: 'gold', id: r.id });
    K.foe('risewarden', 93, 21);   // the first of the Rise Watch, alone before the well
    r.debut = 'risewarden';
  },
  // Over the warded gate: the Rise Watch's post at the foot of the hill. The gate's stair down to the Castle Approach (its
  // wards hold below, in the gatehouse, while their warden lives), three of the Watch on it; the Under-Gate west, the Great
  // Stair east.
  magesrise_3(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 38, 4);
    K.ent('sign', 24, 23, { text: 'THE WARDED GATE IS DOWN THIS STAIR. IT GOES TO THE CASTLE APPROACH. ITS WARDS HOLD WHILE THE WARDWRIGHT LIVES.' });
    K.foe('risewarden', 10.5, 23).foe('risewarden', 13.5, 23).foe('risewarden', 27, 23);
  },
  // The Ward Tower: four storeys, the local hub of the Rise. From the court's door a dog-leg up to the ward-grille,
  // which shuts the stair on up (it opens when the Wardwright falls); the arms the Watch keep are in the well past it.
  // Over the grille the tower's well climbs in four flights to its head: the Hall of Glyphs' gallery west, the High
  // Bridge east on its corbel gallery, and one flight more up to the Avenue of Wards. The yard's door opens on a corbel
  // high over the foot: only ever dropped from.
  magesrise_4(r, K) {
    K.air(1, 2, 38, 97);
    // the foot (98): a dog-leg up to the grille's landing (73), its deck one-way over the stairwell
    K.up(6, 97, 12).plat(18, 21, 86).down(8, 73, 13); K.solid(1, 73, 7, 74).plat(9, 17, 73);
    K.solid(32, 92, 38, 93);                                                  // the corbel under the yard's door
    // the vault over the grille's landing (the head's floor on it), and the tower's wall down to the ward-grille
    K.solid(1, 23, 20, 24).solid(1, 25, 17, 29).solid(18, 25, 18, 67).solid(18, 73, 38, 74);
    r.bars.push({ kind: 'phobos', look: 'gWard', needs: 'ph_wards', text: 'THE WARD-GRILLE. IT OPENS WHEN THE WARDWRIGHT FALLS.', x0: 18, y0: 68, x1: 18, y1: 72 }); for (let y = 68; y <= 72; y++) r.bm[y * r.w + 18] = 1;
    // the well over the grille: four flights to the head
    K.up(20, 72, 12).plat(32, 37, 61).down(23, 49, 12).plat(19, 22, 49).up(22, 48, 12).plat(34, 37, 37).down(21, 23, 14);
    // the head (23): a flight up to the bridge's gallery (15), and off its west end the last one up to the Avenue
    K.up(8, 22, 8).plat(16, 38, 15); flight(K, 20, 14, 13, -1); lip(K, 6, 7);
    K.ent('chest', 31, 73, { item: 'arms', id: r.id });   // the Watch's arms, by the grille on its far side: had on the way down from the head
    K.ent('chest', 10.5, 73, { item: 'gold', id: r.id + ':grille' });   // the wardens' purse on the near side: what the climb to the grille pays before the Wardwright falls
    K.foe('risewarden', 35, 37).foe('risewarden', 20, 86);   // guards on the landings, shooting down the flights
    r.calm = [[22, 86, 38, 98]];   // under the yard's corbel: where he is dropped
  },
  // The Loggia: the college's walk over the Ward Court, its arches open on the night. He comes up under the college bell,
  // chained in its bay at the east end; west, the college stair climbs the whole bay to the Hall of Glyphs, a reading balcony
  // off its upper flight; the college's wayring west.
  magesrise_5(r, K) {
    over(r, { fx: 0.66, y: 78 }, { up: 40 }); K.air(1, 2, 78, 22); flight(K, 25, 22, 21, 1); lip(K, 46, 47); K.plat(28, 33, 8);
    K.ent('sign', 20, 23, { text: 'THE HALL OF GLYPHS IS UP THE COLLEGE STAIR.' }).ent('sign', 74, 23, { text: 'THE COLLEGE BELL. THE CHAIN DUKE HAS PADLOCKED IT, AND IT DOES NOT RING.' })
      .ent('vessel', 29, 8, { what: 'life', id: r.id });
    K.foe('blinker', 14, 23).foe('emberadept', 70, 23);
  },
  // The Hall of Glyphs: the college's reading hall, two storeys, shelved to its vault. The stair up its west end to the
  // reading gallery, which stops short over the middle of the hall, where the great orrery still goes round over the
  // lectern; across it the gallery of the Ward Tower's head (dropped from: what lies on it is had from there). The college
  // wakes the first time.
  magesrise_6(r, K) {
    over(r, { fx: 0.5, y: 70 }, { up: 90 }); K.air(1, 2, 118, 47); K.plat(90, 118, 23); K.up(3, 47, 16).plat(19, 57, 32);
    K.solid(68, 46, 78, 47).up(66, 47, 2, 47).down(79, 46, 2, 47);                  // the lectern's steps
    K.ent('chest', 91.5, 23, { item: 'arms', id: r.id }).ent('vessel', 55, 32, { what: 'mana', id: r.id });   // at the gallery's end, where he looks across at the other's
    K.foe('emberadept', 30, 32).foe('rimemagus', 104, 48).foe('blinker', 90, 48);
    r.scen = { type: 'vigil', title: 'THE COLLEGE WAKES', text: 'THE COLLEGE HAS BARRED ITS HALL AND WOKEN ITS READERS. HOLD THE HALL UNTIL THE BELL.', time: 1500,
      pool: ['blinker', 'emberadept', 'rimemagus', 'risewarden'], points: [P(28, 48), P(62, 48), P(100, 48), P(36, 32), P(54, 32)], max: 3, every: 100, zone: [0, 24, 79, 49] };
  },
  // The Crag: the Rise's rock under the court, a crystal cavern three storeys deep, where the wardwrights cut their
  // stones. The court's stair and the font's door on the top shelf, down the rock onto the crystal bridge, east over
  // it (a jump where its span broke) on the spur that stands up off the shrine's mound; down to the east wall's shelf,
  // back west under the bridge on the cutters' walk (east, the quarry gallery), down off its end onto the mound, and east
  // past the shrine to the way on to the Under-Gate. Up the west wall from the floor, the crawl.
  magesrise_7(r, K) {
    K.air(1, 2, 118, 72);
    // the roof hanging low in stepped masses, the east wall bulging in over the shelf
    K.solid(36, 2, 50, 4).solid(47, 2, 60, 6).solid(50, 7, 56, 9).solid(61, 2, 84, 3).solid(85, 2, 118, 5).solid(90, 6, 118, 8).solid(98, 9, 118, 36);
    K.solid(1, 23, 36, 25).solid(1, 26, 28, 27).solid(1, 28, 4, 39); flight(K, 32, 22, 21, -1); lip(K, 10, 11);   // the top shelf, the court's stair down to it
    K.down(37, 23, 10, 34).solid(47, 33, 69, 34).solid(73, 33, 88, 34).solid(56, 35, 65, 36);                 // down the rock onto the bridge, its span broken, on its spur
    K.down(89, 33, 8).solid(93, 41, 118, 42).up(86, 47, 7);                                                   // to the east wall's shelf, and back west under the bridge
    K.solid(68, 48, 118, 49).solid(80, 50, 118, 51).solid(94, 52, 118, 55).solid(104, 56, 118, 61);           // the cutters' walk on its overhang
    K.up(49, 67, 20);                                                                                          // and down off its end to the shrine's mound
    K.solid(47, 68, 92, 72).up(42, 72, 5, 72).down(93, 68, 5, 72);                                            // the shrine's mound
    K.up(8, 72, 12).plat(20, 22, 61).down(7, 48, 13).solid(1, 48, 6, 50);                                     // up the west wall to the crawl
    K.ent('sign', 34, 23, { text: 'THE CRAG. THE WARDWRIGHTS CUT THEIR STONES OUT OF IT. THE LOWER GATE IS AT ITS FOOT.' }).ent('chest', 115, 41, { item: 'arms', id: r.id }).ent('vessel', 4, 48, { what: 'mana', id: r.id });
    K.foe('wardweaver', 58, 33).foe('emberadept', 76, 48).sentry('rimemagus', 98, 48);   // the first ward-weaver alone on the bridge's west span; a rime magus kept on the walk
    r.debut = 'wardweaver'; r.calm = [[1, 2, 36, 23], [37, 24, 86, 33]];   // the top shelf, where he comes down out of the court, and the bridge: hers alone
  },
  // The Under-Gate: where the Rise's crystal breaks into the Watch's guard hall under the lower gate. Up on the rock the
  // Watch's ward-pylon; down the dog-leg the guard hall, the Watch's cells west and the warded gate's passage east. The
  // first time through, the weaver at the pylon is warded by the Watch's menhirs down in the hall: he breaks them, the
  // Watch coming down on him, then climbs back to cut her down.
  magesrise_8(r, K) {
    K.air(1, 3, 78, 47).solid(1, 23, 44, 27); K.down(45, 23, 12).plat(57, 62, 35).up(44, 47, 13);
    K.ent('sign', 72, 48, { text: 'THE WARDED GATE. THE RISE WATCH KEEPS IT.' }).ent('sign', 12, 48, { text: 'THE CELLS OF THE RISE WATCH.' });
    K.foe('wardweaver', 32, 23).foe('risewarden', 46, 48).foe('risewarden', 24, 48);
    r.scen = { type: 'sigils', title: 'THE WARD OF THE WATCH', text: 'THE WATCH\'S MENHIRS WARD THE WEAVER AT THE PYLON. BREAK ALL THREE, ON THE ROCK AND IN THE HALL, THEN CUT HER DOWN.', note: 'BREAK THE MENHIRS', killNote: 'CUT DOWN THE WEAVER', won: 'THE PYLON IS UNWARDED',
      mark: { kind: 'wardweaver' }, spots: [P(26, 23)], stones: [P(10, 23), P(20, 48), P(66, 48)], ref: 'scenery/sf_ward_menhir', hp: 3, guard: [at('risewarden', 36, 23)],
      pool: ['risewarden', 'risewarden', 'emberadept'], points: [P(14, 48), P(40, 48), P(56, 48)], max: 2, every: 150 };
  },
  // The Great Stair of the Rise: from the lower gate up the hill's flank to the Wardwrights' Yard. Seven flights of
  // uneven length from terrace to terrace cut in the hill's rock and back along its corbel walks, the hill's face behind
  // and the night falling away east; the Watch's post at the foot, the first storm magus alone on the middle terrace,
  // the quarry gallery's door off the fourth walk, a cleft in the sixth, the yard's terrace wall over the head.
  magesrise_9(r, K) {
    night(r, { fx: 0.9, y: 66 }); K.air(1, 0, 38, 97);
    K.solid(1, 0, 12, 1).solid(19, 0, 38, 1);                                            // the yard's terrace over the head
    K.up(4, 97, 11).solid(15, 87, 38, 97);                                               // the foot, and the first terrace on the hill's rock
    K.down(18, 73, 14).solid(1, 73, 17, 74);                                             // back west to the corbel walk
    K.up(3, 72, 16).solid(19, 57, 38, 60).solid(26, 61, 38, 64).solid(32, 65, 38, 68);   // the long flight to the middle terrace
    K.down(22, 44, 13).solid(1, 44, 21, 45);                                             // the quarry's walk
    K.up(6, 43, 12).solid(18, 32, 28, 37).solid(32, 32, 38, 37);                         // the standard's terrace, cleft
    K.down(20, 18, 14).solid(1, 18, 19, 19);                                             // the last walk
    K.up(2, 17, 16).plat(18, 18, 2);                                                     // the flight to the yard
    K.ent('sign', 17, 87, { text: 'THE GREAT STAIR. THE WARDWRIGHTS\' YARD IS AT ITS HEAD.' }).ent('sign', 11, 44, { text: 'THE QUARRY GALLERY. IT CUTS BACK INTO THE CRAG.' });
    K.foe('risewarden', 30, 87).foe('stormmagus', 28, 57);   // the Watch's post at the foot; the first storm magus alone on the middle terrace
    r.debut = 'stormmagus';
  },
  // The Wardwrights' Yard: where the ward-stones are dressed. Stones on their skids, the bell frame set up for tuning, the
  // cutters' bench and bankers; across the middle of it the stack of ward-blanks waiting for the hoist, its faces cut in
  // steps and walked over, the cutters' tools left on its head. The Great Stair's head at its east foot, the Bell Tower's door
  // beyond; the terrace by the Ward Tower's door west (it opens over the tower's foot: the short way back to the court).
  magesrise_a(r, K) {
    night(r, { fx: 0.6, y: 52 }); K.air(1, 0, 118, 22);
    K.solid(1, 17, 14, 22).down(15, 17, 6, 22);                                        // the terrace by the tower door
    K.up(58, 22, 9, 22).solid(67, 14, 77, 22).down(78, 14, 9, 22);                     // the stack of ward-blanks, both its faces cut in steps
    K.ent('sign', 101, 23, { text: 'THE GREAT STAIR.' }).ent('sign', 12, 17, { text: 'THE WARD TOWER. ITS DOOR OPENS HIGH OVER ITS FOOT.' }).ent('sign', 88, 23, { text: 'THE BELL TOWER IS EAST. WEST OVER THE BLANKS, THE WARD TOWER\'S DOOR.' })
      .ent('vessel', 72, 14, { what: 'life', id: r.id });
    K.foe('risewarden', 24, 23).foe('stormmagus', 52, 23).foe('blinker', 40, 23).foe('emberadept', 74, 14);
    r.calm = [[86, 14, 104, 23], [108, 12, 119, 23]];   // where he comes up from the Great Stair; the floor under the Bell Tower's door
  },
  // The Bell Tower: the belfry of the Rise, its bells silenced under the Duke's padlocked chains, round the open pit of
  // its shaft. From the yard's door on the ringing floor up onto the head of the great bell frame (a ringers' cradle hung
  // inside it, under its head), and from wall to wall on the long flights across the pit: back west to the gallery
  // over it, east again to the belfry, and back west under the bells to the bridge's gallery. The wayring's door off the
  // frame's head, the font's off the ringing floor; the ringers' closet's trap drops into the belfry.
  magesrise_b(r, K) {
    over(r, { fx: 0.5, y: 80 }); K.air(1, 2, 38, 85);
    K.up(6, 85, 13).plat(19, 36, 73).solid(37, 73, 38, 74);   // the ringing floor (86) up onto the great frame's head (73)
    K.plat(26, 31, 79).plat(27, 30, 62);                      // the ringers' cradle under the frame's head; the tuners' cradle, slung under the upper flight
    K.down(13, 52, 21).solid(1, 52, 12, 53);                  // west across the pit to the gallery (52)
    K.up(3, 51, 29).solid(32, 23, 38, 24);                    // east across it to the belfry (23)
    K.down(27, 15, 8).solid(1, 15, 26, 16);                   // west under the bells to the bridge's gallery (15)
    K.ent('sign', 16, 86, { text: 'THE BELL TOWER. ITS BELLS ARE THE CHAIN DUKE\'S NOW, AND THEY DO NOT RING.' }).ent('chest', 30.5, 79, { item: 'gold', id: r.id }).ent('vessel', 29.5, 62, { what: 'mana', id: r.id });
    K.foe('blindaugur', 7, 52);   // alone on the west gallery, over the pit
    K.foe('emberadept', 26, 73).foe('risewarden', 17, 15);   // up the tower: on the frame's head, and under the bells
    r.debut = 'blindaugur'; r.calm = [[22, 2, 38, 23], [1, 74, 24, 86]];   // the belfry under the closet's trap; the ringing floor by the yard's door
  },
  // The High Bridge: between the Ward Tower and the Bell Tower under the crown of the Rise. A ward-strike blew out its middle
  // span; the wards still hold the fallen stones in the air, and he crosses on them over the drop. The first time over, the
  // keepers of the wards come for him until the bell.
  magesrise_c(r, K) {
    night(r, { fx: 0.5, y: 70 }, { up: 70 }); K.air(1, 0, 118, 24);
    K.solid(1, 15, 43, 16).solid(75, 15, 118, 16);                                         // the deck, either side of the breach
    for (const [a, b] of [[1, 4], [15, 18], [30, 33], [41, 43], [75, 77], [88, 91], [103, 106], [115, 118]]) K.solid(a, 17, b, 24);   // its piers
    K.plat(46, 50, 16).plat(54, 56, 13).plat(60, 64, 15).plat(69, 71, 14);   // the held stones, no two alike: a long step down, a high short one, a broad one to fight from, the last
    K.ent('sign', 36, 15, { text: 'THE HIGH BRIDGE. THE WARDS STILL HOLD WHAT THE WARD-STRIKE BROKE. STEP FROM STONE TO STONE.' });
    K.foe('stormmagus', 96, 15).foe('blinker', 24, 15).foe('blindaugur', 108, 15);
    r.scen = { type: 'vigil', title: 'THE WARDS BITE', text: 'THE KEEPERS OF THE WARDS COME FOR HIM ON THE BRIDGE. HOLD IT UNTIL THE BELL.', time: 1400, pool: ['blinker', 'stormmagus', 'risewarden'], points: [P(12, 15), P(28, 15), P(86, 15), P(100, 15)], max: 3, every: 95 };
  },
  // The Avenue of Wards: the crown's forecourt, quiet. Up out of the Ward Tower between the ward-pylons that line the walk,
  // up the crown's first terrace to the Wardwright's door; the font through the west door.
  magesrise_d(r, K) {
    night(r, { fx: 0.6, y: 56 }, { up: 90 }); K.air(1, 0, 38, 22).solid(34, 20, 38, 22).up(31, 22, 3, 22);
    K.ent('sign', 14, 23, { text: 'THE AVENUE OF WARDS. THE WARDWRIGHT\'S CIRCLE IS ON THE CROWN BEYOND. THE WEEPING SUN IS WEST.' });
  },
  magesrise_f(r, K) { K.air(1, 2, 38, 22); },
  // The quarry gallery: the cutters' gallery from the Crag's east wall to the Great Stair. Up its cut steps onto the
  // first bench, down into the cutting the middle of it was quarried out to (the hoist's cradle of blanks still hung over
  // its west stair, had off the bench's edge), up out of it onto the second bench and down onto the Great Stair's walk.
  magesrise_o(r, K) {
    K.air(1, 2, 118, 22);
    K.solid(1, 2, 26, 7).solid(27, 2, 48, 6).solid(49, 2, 70, 5).solid(71, 2, 96, 4).solid(97, 2, 118, 3);      // the roof, cut in steps
    K.up(21, 22, 6, 22).solid(27, 17, 42, 22);                                                                // up onto the first bench
    K.down(43, 17, 6, 22).up(63, 22, 6, 22);                                                                  // the cutting, six rows deep, its stairs cut in its faces
    K.solid(69, 17, 95, 22).down(96, 17, 2, 22).solid(98, 19, 118, 22);                                        // the second bench, down to the Great Stair's walk
    K.plat(44, 49, 13);                                                                                        // the hoist's cradle, off the first bench's edge
    K.ent('sign', 15, 23, { text: 'THE QUARRY GALLERY. THE GREAT STAIR IS AT ITS HEAD.' }).ent('chest', 46.5, 13, { item: 'gold', id: r.id });
    K.foe('risewarden', 34, 17).foe('wardweaver', 56, 23).foe('emberadept', 80, 17);
  },
  // The ringers' closet off the Wardwright's strongroom: their mantles on the pegs, the Duke's writ, and their trap
  // down into the belfry. Quiet.
  magesrise_p(r, K) {
    r.noGarrison = true; K.air(1, 2, 38, 22).solid(1, 2, 38, 6);
    K.ent('sign', 23, 23, { text: 'THE RINGERS\' TRAP. IT DROPS INTO THE BELFRY.' });
  },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };

export function buildMagesrise(r, inside) {
  accents.magesrise[1][r.id] = [];
  const f = ROOM[r.id];
  if (f && !['relic', 'vest', 'warp', 'save'].includes(r.kind)) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  r.ents = r.ents.filter((e) => e.type !== 'candle');   // no warm flame in the Rise: its lamps burn cold
  // the crown: the Wardwright's Drawing Floor (tools/art/phobos/wrightsfloor.mjs); the four stones his wards hold up are the lord's own (src/bosses/magesrise.js)
  if (r.kind === 'boss') { night(r, { fx: 0.7, y: 122 }, { up: 90 }); r.noPlate = true; r.panes = [[0, -60, K.W * 16, 680]]; K.air(1, 0, K.W - 2, 1); return; }
  r.noPlate = true;
  if (f) return f(r, K);
  if (r.gate === 'high') return;
  lowVault(r, K, r.kind === 'save' ? 4 : 6); steps(r, K);
}

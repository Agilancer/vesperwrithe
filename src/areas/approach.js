// The Castle Approach of Phobos, laid out whole by hand (its plan too: `layApproach`) and painted whole at the bake
// (tools/art/phobos/approach.mjs, tools/bake_rooms.mjs). The last district of the city: Velscour's road up the black
// basalt crag to the Castle Gate, and everything on it made for something bigger than a man. At its foot, by the
// Barracks' parade gate, the Road's Foot under its two seated kings (the hub); the road goes down by the masons' trap
// into the Old Quarry, past the third king, who was never finished, out by the cutting to the Toll Post, kept in the
// fallen head of a fourth; climbs the crag in the Great Switchbacks, along the viaduct and up into the barbican's gate
// passage, where the Captain of the Gate is waited for. From the passage a sally port drops back to the road's foot,
// and the barbican's tower climbs to the Crossbow Gallery over the gate yard and the Pinnacle Watch, whose beacon is
// seen from the whole of the road, up to the Mages' Rise gate; the postern tower and the covered way are the other way
// up to it. The gilded gate from Dukes' Row comes up under the switchbacks' foot. Every hatch has a stair that runs
// through it. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit, crossWall } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const STONE = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];   // (the arena's own old pieces)
const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); for (const l of r.links) if (l.bare) { const d = r.doors.find((q) => q.to === l.to); if (d) d.bare = true; } };   // (the way out to the causeway is open air: no leaf)
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these four as in src/areas/dukesrow.js)
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const over = (r, moon, o) => { r.wsky = phobosSky({ moon, crag: true, ...o }); };   // the night through the openings of a room that has a roof
const night = (r, moon, o) => { r.outdoor = true; over(r, moon, o); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Gate Captain's yard
// (approach_1), the Castle Gate (approach_2), the barbican's gate passage before the yard (approach_3), the Barracks'
// gatehouse (approach_4) and the Road's Foot behind it (approach_5), the warded gate from Mages' Rise (approach_6) and
// its lodge (approach_7), the gilded gate from Dukes' Row (approach_8) and its redoubt (approach_9). Map cells x -10..-2,
// y -4..4. Rooms are made in this order, so their names do not move. Two ways lead from the Road's Foot to the
// Captain: the castle road (down the quarry, out by the cutting to the toll, up the switchbacks into the gate passage)
// and the postern (up the barbican's stair tower, along the covered way to the Pinnacle Watch, down to the Crossbow
// Gallery and the barbican's tower into the passage): a ring, walked either way.
export function layApproach({ A, room, join }) {
  const quarry = room(-8, 2, 2, 2), toll = room(-6, 3, 1, 1), bends = room(-5, 2, 4, 2), tower = room(-5, -1, 1, 2), gallery = room(-4, -1, 3, 1), pinnacle = room(-3, -4, 2, 3);   // a b c d e f
  const warp1 = room(-9, 0, 1, 1, 'warp', { side: 'S' }), warp2 = room(-6, 2, 1, 1, 'warp', { side: 'E' });                                                                         // g h
  const s1 = room(-9, 3, 1, 1, 'secret', { side: 'E', gate: 'seal', prize: 'life' }), s2 = room(-2, 4, 1, 1, 'secret', { side: 'W', gate: 'spirit', prize: 'mana' }), s3 = room(-4, -3, 1, 1, 'secret', { side: 'E', gate: 'high', prize: 'arms' });   // i j k
  const postern = room(-6, -2, 1, 3), cway = room(-5, -2, 2, 1);                                                                                                                    // l m
  const passage = { id: 'approach_3' }, vest = { id: 'approach_4' }, foot = { id: 'approach_5' }, lodge = { id: 'approach_7' }, redoubt = { id: 'approach_9' };
  Object.assign(A, { warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the way in: the wayring over the Barracks' gatehouse; the castle road down into the quarry, out by the cutting to the toll and the switchbacks
  J(warp1, -9, 0, vest, -9, 1, { hx: 6 });
  J(foot, -7, 1, quarry, -7, 2, { hx: 12 }); J(s1, -9, 3, quarry, -8, 3); J(quarry, -7, 3, toll, -6, 3); J(toll, -6, 3, bends, -5, 3);
  // up the crag: the wayring at the far end of the viaduct, the last flight into the gate passage; the gilded gate's redoubt under the road
  J(warp2, -6, 2, bends, -5, 2); J(bends, -5, 2, passage, -5, 1, { hx: 26 }); J(bends, -3, 3, redoubt, -3, 4, { hx: 10 }); J(redoubt, -3, 4, s2, -2, 4);
  // the barbican's sally port, high in the Road's Foot's east wall: dropped from, never climbed to
  J(passage, -5, 1, foot, -6, 1, { fa: 16, fb: 16, apartB: true });
  // the upper road: the barbican's tower, the Crossbow Gallery over the gate yard, the Pinnacle Watch, the warded gate's lodge
  J(passage, -5, 1, tower, -5, 0, { hx: 29 }); J(tower, -5, -1, gallery, -4, -1); J(gallery, -2, -1, pinnacle, -2, -2, { hx: 10 });
  J(pinnacle, -3, -4, lodge, -4, -4); J(s3, -4, -3, pinnacle, -3, -3);
  // the postern: the stair up the barbican's face from the Road's Foot, its tower, the covered way to the Pinnacle Watch's foot
  J(foot, -6, 1, postern, -6, 0, { hx: 20 }); J(postern, -6, -2, cway, -5, -2); J(cway, -4, -2, pinnacle, -3, -2);
}

const ROOM = {
  // The Castle Gate: the last cell of the city. The gatehouse is cut through by its passage, the grid down in it until
  // seven lords of the city are dead; beyond it the causeway to Castle Velscour. One guard of the road.
  approach_2(r, K) {
    night(r, { fx: 0.3, y: 66 }, { up: 60 }); K.air(1, 0, 38, 22).air(39, 0, 39, 22);
    K.solid(15, 0, 25, 17); for (let y = 0; y <= 17; y++) for (let x = 15; x <= 25; x++) r.bm[y * r.w + x] = 1;   // the gatehouse block over the passage: shut (the painted gatehouse is its face)
    r.bars.push({ kind: 'phobos', look: 'gCastle', x0: 20, y0: 18, x1: 20, y1: 22, needs: r.lock.needs, text: r.lock.text, head: 1 }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 20] = 1;
    K.ent('sign', 10, 23, { text: 'THE CASTLE GATE' }); K.foe('vesperguard', 12, 23); r.noGarrison = true;
  },
  // The barbican's gate passage: the calm before the Captain. Up into it out of the road's last flight; a font; the
  // stair up to the barbican's tower; the sally port on its dais (a drop to the road's foot, the short way back). The
  // dread door east to the gate yard. Nobody waits here.
  approach_3(r, K) {
    K.air(1, 2, 38, 22).solid(1, 16, 3, 22).down(4, 16, 7); flight(K, 12, 22, 21, 1); lip(K, 33, 34);
    K.ent('save', 20, 23, { id: r.id })
      .ent('sign', 35, 23, { text: 'THE GATE YARD. THE CAPTAIN OF THE GATE HOLDS IT FOR VELSCOUR.' })
      .ent('sign', 9.5, 22, { text: 'THE SALLY PORT. IT DROPS TO THE ROAD\'S FOOT.' });
  },
  // The Barracks' gatehouse: the guardroom, the parade gate in its cross wall, the stair up to the wayring over it.
  approach_4(r, K) { K.air(1, 2, 78, 22).solid(1, 2, 34, 5); crossWall(r); flight(K, 68, 22, 21, -1); lip(K, 46, 47); },
  // The Road's Foot: the hub. The parade gate behind him, a font by it; then the two kings, cut sitting out of the crag
  // each side of the road, higher than a house; between them the masons' crane over the trap where the castle road goes
  // down into the Old Quarry. The east king has lost his head (it is down at the toll). Past them the barbican: its
  // postern stair up its face, and high in the wall its sally port, a door he sees long before he comes out of it.
  approach_5(r, K) {
    night(r, { fx: 0.66, y: 54 }); K.air(1, 0, 118, 22).solid(82, 0, 118, 1).solid(107, 2, 118, 5).solid(109, 16, 118, 22);
    K.plat(41, 47, 19);                                                          // the crane's stage
    flight(K, 83, 22, 21, 1); lip(K, 104, 105);
    K.ent('save', 8, 23, { id: r.id })
      .ent('sign', 13, 23, { text: 'THE CASTLE APPROACH. THE ROAD GOES DOWN THROUGH THE OLD QUARRY AND CLIMBS THE CRAG TO THE CASTLE GATE.' })
      .ent('sign', 61, 23, { text: 'THE CASTLE ROAD GOES DOWN THROUGH THIS TRAP, BY THE OLD QUARRY.' })
      .ent('sign', 80, 23, { text: 'THE BARBICAN. ITS POSTERN STAIR CLIMBS TO THE COVERED WAY. ITS SALLY PORT OPENS FROM WITHIN.' });
    K.foe('redbow', 44, 19).foe('redspear', 70, 23).foe('redshield', 77, 23);
    r.calm = [[1, 0, 24, 23], [92, 0, 112, 10]];
  },
  // The warded gate from the Mages' Rise: its stair down, its porch, the ward in the cross wall.
  approach_6(r, K) { K.air(1, 2, 78, 22).solid(48, 2, 78, 4); crossWall(r, 46); flight(K, 39, 22, 21, -1); lip(K, 17, 18); },
  // The warded gate's lodge. A font; the door on to the Pinnacle Watch.
  approach_7(r, K) {
    over(r, { fx: 0.4, y: 74 }, { up: 60 }); K.air(1, 2, 38, 22);
    K.ent('save', 18, 23, { id: r.id }).ent('sign', 33, 23, { text: 'THE PINNACLE WATCH. ITS STAIR GOES DOWN TO THE COVERED WAY, THE POSTERN AND THE CROSSBOW GALLERY.' });
  },
  // The gilded gate from Dukes' Row: up its stair into the casemate, the gate in its cross wall.
  approach_8(r, K) { K.air(1, 2, 78, 22).solid(44, 2, 78, 6); crossWall(r); },
  // The redoubt under the switchbacks: a casemate for guns nobody has had to fire. A font; the stair up onto the castle road.
  approach_9(r, K) {
    K.air(1, 2, 38, 22); flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    K.ent('save', 5, 23, { id: r.id }).ent('sign', 35, 23, { text: 'THE CASTLE ROAD IS UP THIS STAIR.' });
  },
  // The Old Quarry: where the crag was cut for the castle and for its kings. The third of them is still in the rock, his
  // head and shoulders finished and the rest of him blocks and scaffolding, as high as the pit is deep. From the
  // trap a stair down to the masons' bench; along it to the great scaffold stair, and down across the king to the pit;
  // out east by the cutting under the bench. The masons' adit is walled up behind him.
  approach_a(r, K) {
    K.air(1, 2, 78, 47).solid(40, 23, 78, 25).solid(66, 26, 78, 39);
    flight(K, 74, 22, 21, -1); lip(K, 52, 53); flight(K, 15, 47, 25, 1);
    K.up(45, 47, 3).solid(48, 45, 57, 47).down(58, 45, 3);                       // the spoil heap
    K.ent('sign', 70, 48, { text: 'THE CUTTING. THE TOLL POST IS AT ITS END.' }).ent('sign', 43, 23, { text: 'THE CASTLE ROAD. DOWN ACROSS THE KING TO THE PIT, AND OUT BY THE CUTTING TO THE TOLL POST.' })
      .ent('chest', 53, 45, { item: 'gold', id: r.id });
    K.foe('redbow', 50, 23).foe('redspear', 60, 23).foe('redhalberd', 38, 48).foe('redspear', 63, 48);
  },
  // The Toll Post: the road comes out of the cutting at the crag's foot under the open sky. The east king's head came down
  // here the winter he fell, and the toll is kept in it: a door in his cheek, a lamp in his eye, smoke out of his crown.
  approach_b(r, K) {
    night(r, { fx: 0.74, y: 50 }); K.air(1, 0, 38, 22);
    K.ent('sign', 24, 23, { text: 'THE TOLL POST. HERE BEGINS THE CASTLE ROAD. THE TOLL IS PAID TO THE GATE\'S OWN GUARD.' });
    K.foe('vesperguard', 22, 23);
  },
  // The Great Switchbacks: the crag, two storeys of it and four screens wide. Below, the old road goes in under the
  // viaduct, past the masons' gallery hung in its second arch, the fallen span's rubble and the redoubt's stair, to
  // the long flight at the crag's shoulder; above, the road comes back west along the viaduct's top with the burning
  // city under it, over the signal post, across the gap where a span has gone (down through it, the quick way back), to the
  // last flight up into the barbican's gate passage. The first time, the road is shut on him under the arches.
  approach_c(r, K) {
    night(r, { fx: 0.56, y: 52 }, { up: 60 }); K.air(1, 0, 158, 47).solid(1, 0, 38, 1);
    K.solid(1, 23, 71, 24).solid(76, 23, 131, 24);                                // the viaduct's top, a span of it gone
    flight(K, 156, 47, 25, -1); flight(K, 48, 22, 21, -1); lip(K, 26, 27);
    flight(K, 30, 47, 13, 1); K.plat(43, 63, 35);                                 // the masons' gallery
    K.up(66, 47, 2).solid(68, 46, 78, 47).down(79, 46, 2);                        // the fallen span
    K.up(97, 22, 3).solid(100, 20, 112, 22).down(113, 20, 3).plat(103, 109, 15).plat(110, 112, 18);  // the signal post
    K.ent('sign', 12, 48, { text: 'THE CASTLE ROAD. IN UNDER THE VIADUCT, UP THE CRAG\'S SHOULDER, AND BACK ALONG THE TOP TO THE BARBICAN.' }).ent('sign', 98, 48, { text: 'THE GILDED GATE\'S REDOUBT IS DOWN THIS STAIR.' })
      .ent('sign', 51, 23, { text: 'THE BARBICAN IS UP THIS STAIR. THE WAYRING IS WEST.' })
      .ent('chest', 60, 35, { item: 'gold', id: r.id }).ent('chest', 107, 15, { item: 'arms', id: r.id + ':tower' });
    K.foe('redspear', 48, 48).foe('redbow', 54, 35).foe('redhalberd', 112, 48).foe('redspear', 128, 48).foe('redbow', 140, 48)
      .foe('redhalberd', 122, 23).foe('redbow', 105, 20).foe('redspear', 88, 23).foe('redhalberd', 64, 23).foe('redspear', 24, 23);
    r.scen = { type: 'ambush', title: 'THE ROAD IS HELD', text: 'THE CAPTAIN\'S MEN HAVE SHUT THE ROAD BELOW AND ABOVE. CUT YOUR WAY THROUGH.', zone: [104, 41, 116, 48],
      waves: [[at('redspear', 92, 48), at('redspear', 122, 48)], [at('redhalberd', 94, 48), at('redbow', 126, 48), at('redspear', 128, 48)], [at('redhalberd', 92, 48), at('redbow', 126, 48), at('redspear', 120, 48)]] };
  },
  // The barbican's tower: up through the floor of the windlass chamber, whose great drum, chains and counterweights raise
  // the gate below, and one long flight up round it to the door of the Crossbow Gallery.
  approach_d(r, K) {
    K.air(1, 2, 38, 47).solid(34, 23, 38, 24); flight(K, 9, 47, 25, 1);
    K.ent('chest', 5, 48, { item: 'gold', id: r.id });
    K.foe('redshield', 16, 48).foe('redbow', 22, 34);
    r.calm = [[26, 38, 38, 48], [28, 15, 38, 34]];
  },
  // The Crossbow Gallery: the wall walk over the gate yard, whose bolts the Captain calls down. The great engines on their
  // beds along the parapet, each as long as a cart; the covered hoarding at the east end and the stair in it up
  // to the Pinnacle Watch. A storm magus walks the bare middle alone: the first he meets. The first time he comes
  // into the hoarding, the wall turns out against him.
  approach_e(r, K) {
    night(r, { fx: 0.44, y: 56 }, { up: 100 }); K.air(1, 0, 118, 22).solid(80, 0, 118, 1).solid(80, 2, 88, 5).solid(114, 2, 118, 5);
    K.up(14, 22, 2).solid(16, 21, 30, 22).down(31, 21, 2); K.up(60, 22, 2).solid(62, 21, 75, 22).down(76, 21, 2);   // the engines' beds
    flight(K, 112, 22, 21, -1); lip(K, 90, 91);
    K.ent('sign', 8, 23, { text: 'THE CROSSBOW GALLERY. THE CAPTAIN\'S BOLTS ARE LOOSED FROM HERE.' }).ent('chest', 116, 23, { item: 'gold', id: r.id });
    K.foe('redshield', 27, 21).foe('stormmagus', 48, 23).foe('redspear', 100, 23);
    r.calm = [[34, 0, 58, 23]];   // the bare middle is the magus's alone
    r.debut = 'stormmagus';   // shown alone, with the wall walk to learn him on
    r.scen = { type: 'vigil', title: 'THE WALL TURNS OUT', text: 'THE GALLERY IS SHUT AT BOTH ENDS. HOLD THE HOARDING UNTIL THE BELL.', time: 1500, zone: [90, 15, 106, 23], pool: ['redbow', 'redspear', 'redshield'], points: [P(82, 23), P(98, 23), P(115, 23)], max: 3, every: 90 };
  },
  // The Pinnacle Watch: the basalt pinnacle over the gate yard, the watch's beacon burning on its head. At its foot the
  // covered way comes in and the gallery's stair comes up; from there two long flights cut in the crag's west face: to the
  // bridge of rock across to the pinnacle's shoulder, and on up to the shelf before the warded gate's lodge. Off that
  // shelf a trap down to a shut ledge, and a cleft in the face. The watch's own chest is on the pinnacle, had from a wing.
  approach_f(r, K) {
    night(r, { fx: 0.53, y: 50 }, { up: 130, keep: 0.29, cdx: 70 }); K.air(1, 0, 78, 72);
    K.solid(62, 26, 78, 72).solid(39, 48, 61, 49).solid(1, 23, 5, 24).plat(6, 10, 23).solid(11, 23, 13, 24).solid(1, 48, 9, 49);
    flight(K, 14, 72, 25, 1); flight(K, 38, 47, 25, -1);
    K.ent('chest', 72, 26, { item: 'arms', id: r.id + ':watch', far: true }).ent('chest', 59, 48, { item: 'gold', id: r.id });
    K.foe('redspear', 28, 73).foe('redhalberd', 34, 73).foe('redspear', 40, 73).foe('redspear', 45, 48).foe('redhalberd', 51, 48).sentry('stormmagus', 56, 48)
      .foe('stormmagus', 66, 26).foe('redhalberd', 75, 26);   // the watch's own two, by its chest: met only with wings
    r.calm = [[1, 62, 12, 73], [1, 38, 13, 48], [1, 14, 13, 23], [44, 62, 61, 73]];
  },
  // The postern: the barbican's stair tower. The shields of the seven houses that held the castle before Velscour hang broken up
  // the well of it, one over another, and his own whole at the top. Two long flights and a landing; a niche by the landing the
  // garrison kept its draught in.
  approach_l(r, K) {
    K.air(1, 2, 38, 72).solid(1, 48, 11, 49).solid(29, 23, 38, 24); flight(K, 36, 72, 25, -1); flight(K, 4, 47, 25, 1); K.plat(1, 2, 40);
    K.ent('vessel', 1.5, 40, { what: 'life', id: r.id }).ent('sign', 33, 23, { text: 'THE COVERED WAY, TO THE PINNACLE WATCH.' });
    K.foe('redhalberd', 12, 73).foe('redspear', 8, 73).foe('redspear', 20, 56).foe('redbow', 18, 33);
    r.calm = [[14, 62, 38, 73], [20, 14, 38, 23]];
  },
  // The covered way: the wall walk under its timber hoarding, from the postern to the Pinnacle Watch's foot, up over the gate
  // yard's arch and down again. The loops in its boards look out on the whole of the burning city.
  approach_m(r, K) {
    over(r, { fx: 0.6, y: 70 }, { up: 90 }); K.air(1, 2, 78, 22).solid(1, 2, 78, 3); K.solid(32, 20, 50, 22).up(29, 22, 3, 22).down(51, 20, 3, 22);
    K.foe('redspear', 22, 23).foe('redhalberd', 60, 23);
  },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };

export function buildApproach(r, inside) {
  const f = ROOM[r.id];
  if (f && !['vest', 'warp'].includes(r.kind)) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  // the Captain's yard is his own (src/bosses/approach.js paints the wall, the gallery and the gatehouse): only its stone, and no castle columns standing in the night
  if (r.kind === 'boss') { r.feats = (r.feats || []).filter((q) => q.k !== 'col'); return K.skin('ap_cyclopean_polygons', 'ap_gateyard_flags', 'ap_ceil_overhang', 2, 0.26).tone(0.7, STONE, true).platKind('app_gallery_corbels'); }
  r.ents = r.ents.filter((e) => e.type !== 'candle');   // the road is lit by its torches and its watch fires, painted with it
  r.noPlate = true;
  if (f) return f(r, K);
  lowVault(r, K, r.kind === 'warp' ? 5 : 6); steps(r, K);
}

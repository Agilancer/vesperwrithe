// The Tanners' Steps of Phobos, laid out whole by hand (its plan too: `layTanners`) and painted whole at the bake
// (tools/art/phobos/tanners.mjs, tools/bake_rooms.mjs). The dyers' and tanners' hill under the lock, soaked in madder, woad
// and weld: Skein Lane at its head (the hub), the Great Steps zigzag down the hillside, the drying lofts beside them and the
// gate to Dukes' Row under those; at the hill's foot the Dye Culvert, where the three colours run out side by side, the bark
// mill and the lime yard over it, the Woad Pits and the dyers' cellar under it, and the Watch's guard room before the Dye
// Works yard where the Lantern Provost stands. His strongroom opens on the Watch's back stair, up behind its grille to the
// Dukes' gate. Every hatch has a stair that runs through it. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE, T } from '../rooms.js';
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
const over = (r, moon, o) => { r.wsky = phobosSky({ moon, hill: true, ...o }); };   // the night through the openings of a room that has a roof
const night = (r, moon, o) => { r.outdoor = true; r.wsky = phobosSky({ moon, hill: true, ...o }); };
// dye: a pit of it, dug between x0 and x1 from row y0 down to y1, the liquor in it from row top; or a channel of it, one row, waded. dye: 'madder' | 'woad' | 'weld' | 'lime'
const pit = (r, K, dye, x0, x1, y0, y1 = r.h - 3, top = y0 + 1) => { K.air(x0, y0, x1, y1); r.liquids.push({ kind: 'water', look: 'woods', dye, x0, y0: top, x1, y1 }); };
const channel = (r, K, dye, x0, x1, y = r.h - 2) => { K.air(x0, y, x1, y); r.liquids.push({ kind: 'water', look: 'woods', dye, wade: true, x0, y0: y, x1, y1: y }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the lock's gatehouse under the
// Wharf's Sluice Stair (tanners_1), the hub (tanners_2) and the room before the gate to Dukes' Row (tanners_3). Map
// cells x -23..-14, y 9..13. Rooms are made in this order, so their names do not move.
export function layTanners({ A, room, join }) {
  const steps = room(-17, 10, 2, 2), lofts = room(-15, 10, 2, 1), culv = room(-21, 11, 4, 1), mill = room(-20, 10, 2, 1), lime = room(-22, 10, 2, 1), pits = room(-22, 12, 3, 1), cellar = room(-19, 12, 2, 1), watch = room(-18, 13, 1, 1), stair = room(-14, 12, 1, 2);   // 4 5 6 7 8 9 a b c
  const arena = room(-17, 13, 2, 1, 'boss'), relic = room(-15, 13, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                                                                                                              // d e
  const warp1 = room(-19, 9, 1, 1, 'warp', { side: 'E' }), save1 = room(-22, 11, 1, 1, 'save', { side: 'E' }), warp2 = room(-15, 11, 1, 1, 'warp', { side: 'E' }), save2 = room(-19, 13, 1, 1, 'save', { side: 'E' });                                          // f g h i
  const s1 = room(-23, 12, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'life' }), s2 = room(-17, 12, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'arms' }), s3 = room(-18, 10, 1, 1, 'secret', { side: 'W', gate: 'fake', prize: 'mana' });      // j k l
  const vest = { id: 'tanners_1' }, hub = { id: 'tanners_2' }, gate = { id: 'tanners_3' };
  Object.assign(A, { arena, relic, approach: watch, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the head of the hill: the lock's wayring, Skein Lane, the Great Steps under it and the lofts beside them, the Dukes' gate under the lofts
  J(warp1, -19, 9, vest, -18, 9); J(hub, -16, 9, steps, -16, 10, { hx: 20 }); J(hub, -14, 9, lofts, -14, 10, { hx: 6 }); J(steps, -16, 10, lofts, -15, 10);
  J(lofts, -14, 10, gate, -14, 11, { hx: 6 }); J(warp2, -15, 11, gate, -14, 11);
  // the foot of the hill: the culvert west from the Steps' foot, the font at its end, the mill and the lime yard over it
  J(culv, -18, 11, steps, -17, 11); J(save1, -22, 11, culv, -21, 11); J(lime, -21, 10, culv, -21, 11, { hx: 20 }); J(mill, -19, 10, culv, -19, 11, { hx: 12 }); J(lime, -21, 10, mill, -20, 10); J(mill, -19, 10, s3, -18, 10);
  // under the culvert: the Woad Pits, the dyers' cellar, the Watch's guard room and the Provost's yard
  J(culv, -21, 11, pits, -21, 12, { hx: 30 }); J(s1, -23, 12, pits, -22, 12, { fa: 18, fb: 18 }); J(pits, -20, 12, cellar, -19, 12, { fa: 18, fb: 18 }); J(culv, -19, 11, cellar, -19, 12, { hx: 26 }); J(cellar, -18, 12, s2, -17, 12); J(cellar, -18, 12, watch, -18, 13, { hx: 28 });
  J(save2, -19, 13, watch, -18, 13); J(watch, -18, 13, arena, -17, 13); J(arena, -16, 13, relic, -15, 13);
  // the short way on: the strongroom opens on the Watch's back stair, up behind its grille to the Dukes' gate
  J(relic, -15, 13, stair, -14, 13); J(gate, -14, 11, stair, -14, 12, { hx: 12 });
}

const ROOM = {
  // The wash-house under the lock: what leaks out of the Wharf's lock is led down the wall into stone troughs, and the hides
  // are washed in it before anything else is done to them.
  tanners_1(r, K) { K.air(1, 2, 78, 22).solid(50, 2, 78, 5); crossWall(r, 49); flight(K, 44, 22, 21, -1); lip(K, 22, 23); K.candles(23, 6, 66); },
  // Skein Lane: the hub, the head of the hill. The lane climbs over a dye-house terrace under lengths of cloth hung to dry
  // from house to house, and falls again; the Great Steps' stair west, the lofts' stair east, a dyer's gallery past that with
  // what they left on it. The first of the Lantern Watch walks the terrace alone.
  tanners_2(r, K) {
    night(r, { fx: 0.3, y: 58 }); K.air(1, 0, 118, 22); K.solid(38, 20, 76, 22).up(35, 22, 3, 22).down(77, 20, 3, 22);
    flight(K, 96, 22, 6, 1); K.plat(102, 114, 17);
    K.ent('sign', 13, 23, { text: 'THE TANNERS\' STEPS. THE LANTERN WATCH KEEPS THEM. CURFEW AT THE DUSK BELL.' }).ent('sign', 28, 23, { text: 'THE GREAT STEPS.' }).ent('sign', 84, 23, { text: 'THE DRYING LOFTS.' }).ent('brazier', 32, 23)
      .ent('vessel', 112, 17, { what: 'mana', id: r.id });
    K.foe('watchman', 60, 20);
  },
  // Before the gate to Dukes' Row: a currier's shop the Watch has taken for its post. The lofts' stair, the gate east, the
  // wayring west, and under the stair the head of the Watch's back stair (its grille is seen from below). A garrotter
  // waits in the shop, alone.
  tanners_3(r, K) {
    K.air(1, 2, 38, 22); flight(K, 28, 22, 21, -1); lip(K, 6, 7); K.candles(23, 21, 33);
    K.ent('sign', 31, 23, { text: 'THE GATE TO DUKES\' ROW. THE WATCH\'S BACK STAIR IS UNDER THIS ONE.' });
    K.foe('garrotter', 23, 23);
  },
  // The Great Steps: the hillside, two storeys of it, and one stair that turns back on itself all the way down: Skein Lane's
  // foot on the top terrace (the lofts' door east), down west to the middle terrace, and back under it to the hill's foot and
  // the culvert's door. Under the top terrace the tanners' store, run back into the hill to what they left at its end. A
  // watchman and a rack-walker keep the top terrace, the first blood acolyte the middle one.
  tanners_4(r, K) {
    r.calm = [[1, 40, 30, 48]];         // nothing waits where the lower flight lands, nor inside the culvert's door: the store's fight is chosen
    night(r, { fx: 0.22, y: 62 }); K.air(1, 0, 78, 47).solid(38, 23, 78, 47).solid(52, 0, 59, 1).solid(66, 0, 78, 1); flight(K, 43, 22, 21, 1); lip(K, 64, 65);
    K.solid(1, 35, 27, 36); flight(K, 26, 34, 12, 1); well(K, 35, 15, 21); flight(K, 26, 47, 13, -1);
    K.air(28, 38, 70, 47).solid(60, 45, 70, 47).up(57, 47, 3, 47);
    K.ent('sign', 48, 23, { text: 'THE GREAT STEPS. THE DYE WORKS AND THE WATCH HOUSE ARE AT THE FOOT OF THE HILL.' }).ent('chest', 68, 45, { item: 'gold', id: r.id });   // on the dock at the store's far end, under the hill
    K.candles(48, 34, 50).candles(45, 65);
    K.foe('rackwalker', 67, 23).foe('watchman', 54, 23).foe('bloodacolyte', 8, 35);
  },
  // The drying lofts: beside the Steps' head, under Skein Lane. Hides over the poles; Skein Lane's stair down through the
  // racks, a second up to the drying gallery and what was hidden there; the stair on down to the Dukes' gate. A blood
  // acolyte reads by the drying lamps; put them out the first time through.
  tanners_5(r, K) {
    over(r, { fx: 0.6, y: 90 }, { up: 60 }); K.air(1, 2, 78, 22); flight(K, 68, 22, 21, -1); lip(K, 46, 47); flight(K, 38, 22, 10, -1); K.plat(6, 28, 13);
    K.candles(23, 12, 24, 54, 74); K.candles(13, 14, 18);
    K.ent('chest', 9, 13, { item: 'arms', id: r.id });
    K.foe('bloodacolyte', 20, 23);
    r.scen = { type: 'snuff', title: 'THE DRYING LAMPS', text: 'THE WATCH COUNTS THE HIDES BY THESE LAMPS. PUT OUT EVERY ONE.', pool: ['watchman'], points: [P(12, 23), P(30, 23), P(72, 23)], max: 3, every: 110 };
  },
  // The Dye Culvert: the foot of the hill, where the works let their waste go. Three channels cross the way side by side, weld,
  // madder and woad, each under the mouth it falls from. The lime yard's stair and the pits' at the west end by the font, the
  // bark mill's past the channels, the cellar's under that; the hide yard's dock east. A gut-spool by the font, the first bone
  // witch alone on the dock; the plague dead get up out of the madder and the spent bark.
  tanners_6(r, K) {
    night(r, { fx: 0.74, y: 66 }); K.air(1, 0, 158, 22); flight(K, 42, 22, 21, -1); lip(K, 20, 21); flight(K, 75, 22, 21, 1); lip(K, 96, 97);
    K.solid(8, 0, 19, 1).solid(26, 0, 36, 1).solid(80, 0, 91, 1).solid(98, 0, 110, 1);   // the yards over the stairs' heads: their decks
    channel(r, K, 'weld', 46, 52); channel(r, K, 'madder', 56, 62); channel(r, K, 'woad', 66, 72);
    K.solid(121, 20, 143, 22).up(118, 22, 3, 22).down(144, 20, 3, 22);   // the hide yard's dock: the bone witch's own ground
    K.ent('sign', 155, 23, { text: 'THE DYE CULVERT. THE WEEPING SUN IS AT ITS END.' }).ent('sign', 27, 23, { text: 'THE WOAD PITS ARE UNDER THIS STAIR. THE LIME YARD IS UP IT.' }).ent('sign', 79, 23, { text: 'THE BARK MILL.' }).ent('sign', 104, 23, { text: 'THE DYERS\' CELLAR.' });
    K.foe('gutspool', 13, 23).foe('bonewitch', 134, 20).foe('plaguedead', 99, 23).foe('plaguedead', 60, 24);
  },
  // The bark mill: over the culvert. The great edge-stone that rolls oak bark to dust; the bark loft over the west end, up its
  // own stair, and what the miller kept there; the lime yard west. A bone witch grinds here.
  tanners_7(r, K) { K.air(1, 2, 78, 22); flight(K, 34, 22, 9, -1); K.plat(8, 25, 14); K.candles(23, 6, 74); K.ent('vessel', 10, 14, { what: 'life', id: r.id }); K.foe('bonewitch', 46, 23); },
  // The lime yard: over the culvert's west end. The kiln burning behind, two pits of slaked lime in the yard's middle; the yard
  // wall's stair and the lime burners' box at its head; the bark mill east. The plague dead lie in the lime; an ironsting
  // keeps the kiln's warm side.
  tanners_8(r, K) {
    night(r, { fx: 0.68, y: 60 }); K.air(1, 0, 78, 22).solid(1, 14, 6, 22).down(7, 14, 9, 22); channel(r, K, 'lime', 38, 45); channel(r, K, 'lime', 49, 56);
    K.ent('chest', 3, 14, { item: 'gold', id: r.id }).ent('sign', 68, 23, { text: 'THE LIME YARD. THE BARK MILL IS EAST.' });
    K.foe('plaguedead', 47, 23).foe('ironsting', 26, 23);
  },
  // The Woad Pits: under the culvert. Round vats rank behind rank, and four deep ones across the way: madder and woad to the
  // west, to the old kerb and what the handlers left there and the Watch's man who keeps it; weld and woad east to the cellar.
  // A lid lies on a trestle in the middle of each. A blood acolyte holds the east kerb.
  tanners_9(r, K) {
    r.calm = [[16, 8, 45, 17], [78, 8, 107, 17]];   // nothing is stood on what stands in the liquor
    K.air(1, 2, 118, 17); flight(K, 58, 17, 16, 1); lip(K, 74, 75);
    pit(r, K, 'woad', 16, 28, 18); pit(r, K, 'madder', 33, 45, 18); pit(r, K, 'weld', 78, 90, 18); pit(r, K, 'woad', 95, 107, 18); K.plat(21, 23, 18).plat(38, 40, 18).plat(83, 85, 18).plat(100, 102, 18);
    K.candles(18, 4, 32, 54, 94, 115);
    K.ent('chest', 7, 18, { item: 'gold', id: r.id }).ent('sign', 76, 18, { text: 'THE WOAD PITS. THE LIQUOR IS DEEP. KEEP TO THE KERBS AND THE LIDS.' });
    K.foe('watchman', 12, 18).foe('bloodacolyte', 109, 18);
  },
  // The dyers' cellar: the great coppers under their vault, the pits' door up five steps; the guard room's stair at its east
  // end. The first time through, the Watch shuts it and comes down on him.
  tanners_a(r, K) {
    K.air(1, 2, 78, 22).solid(1, 2, 24, 5).solid(40, 2, 78, 5).solid(1, 18, 4, 22).down(5, 18, 5, 22); flight(K, 48, 22, 21, -1); lip(K, 26, 27);
    K.plat(56, 64, 19); K.candles(23, 15, 66); K.ent('vessel', 62, 19, { what: 'mana', id: r.id });
    K.foe('watchman', 52, 23).foe('bonewitch', 60, 23);
    r.scen = { type: 'ambush', title: 'THE CELLAR IS SHUT', text: 'THE WATCH HAS BARRED THE DYERS\' CELLAR. PUT DOWN ALL WHO COME.', waves: [[at('watchman', 14, 23), at('watchman', 52, 23)], [at('bloodacolyte', 54, 23), at('watchman', 14, 23)], [at('watchman', 16, 23, { elite: true }), at('bonewitch', 62, 23), at('watchman', 54, 23)]] };
  },
  // The Watch's guard room: quiet. The font west, the Dye Works yard east.
  tanners_b(r, K) { K.air(1, 2, 38, 22); flight(K, 11, 22, 21, 1); lip(K, 32, 33); K.candles(23, 7, 27); K.ent('sign', 31, 23, { text: 'THE DYE WORKS YARD. THE PROVOST OF THE LANTERN WATCH HOLDS IT, AND HIS MEN THE LOFT OVER IT.' }); },
  // The Watch's back stair: from the Provost's strongroom up two flights to the Dukes' gate. The Watch's grille shuts its foot
  // until the Provost's word is had.
  tanners_c(r, K) {
    K.air(1, 2, 38, 47); slab(K, 23); well(K, 23, 11, 17); flight(K, 34, 22, 21, -1); lip(K, 12, 13); flight(K, 34, 47, 25, -1); K.solid(6, 25, 6, 42);
    r.bars.push({ kind: 'phobos', look: 'gGarden', needs: 'ph_quiet', text: 'THE WATCH\'S GRILLE. IT OPENS AT THE PROVOST\'S WORD.', x0: 6, y0: 43, x1: 6, y1: 47 }); for (let y = 43; y <= 47; y++) r.bm[y * r.w + 6] = 1;
    K.candles(48, 13, 37); K.candles(23, 24); K.ent('vessel', 4, 23, { what: 'life', id: r.id }).ent('chest', 4, 48, { item: 'gold', id: r.id });   // the chest is seen through the grille from the stair, had from the strongroom's side
  },
  tanners_e(r, K) { K.air(1, 2, 38, 22); },
  // the font at the culvert's end: a barred window on the hill
  tanners_g(r, K) { over(r, { fx: 0.52, y: 74 }, { up: 50 }); lowVault(r, K, 4); },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };

// The Drying Yard: the court at the foot of the steps, the lofts of the Dye Works round three sides of it and the night over it
// (tools/art/phobos/provostyard.mjs). The ledges are the lord's own (src/bosses/tanners.js). As in the Warden's Yard the blue night is a
// layer stood on the foot of the view, so that its pale half is behind the lord however tall the screen is.
const YARD_SKY = () => { const S = phobosSky({ moon: { fx: 0.3, y: 46 }, up: 70 }); return { ...S, night: 'uc_dark', L: [{ s: 'woods_nightA', p: 0, y: 550, dx: 610, night: 1 }, { s: 'woods_nightA', p: 0, y: 490, dx: 330, night: 1 }, { s: 'woods_nightA', p: 0, y: 430, night: 1 }, ...S.L] }; };
function dryingYard(r, K) { r.outdoor = true; r.noPlate = true; r.wsky = YARD_SKY(); r.panes = [[0, -60, K.W * 16, 680]]; K.air(1, 0, K.W - 2, 1); }

export function buildTanners(r, inside) {
  const f = ROOM[r.id];
  if (f && !['relic', 'vest', 'warp', 'save'].includes(r.kind)) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  if (r.kind === 'boss') return dryingYard(r, K);
  r.noPlate = true;
  if (f) return f(r, K);
  if (r.gate === 'dark') { K.air(1, 7, 38, 17); crossWall(r, 24, 0); }
  lowVault(r, K, r.kind === 'save' ? 4 : 6); steps(r, K);
}

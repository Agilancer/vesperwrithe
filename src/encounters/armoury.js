// The Armoury: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its machines are what the garrison drilled against: blades on long chains (`bob`) and slits that loose at a tread or by the clock (`darts`). One blade hangs
// before the first chest with nobody near; three cross the drill hall's walk; the range shoots down its own gallery; two hang between the helms with a shield
// behind them. What is borrowed is the hoist (`lift`), and this is the wing it was made for: the charging skip in the forge, the target trolley, the great shaft, the stone hoist on the hoarding.
// Squires and pikes first; then each knight alone in the room that suits his arm, and after that by twos, a near one and a far one.
const put = (r, type, x, y) => { const e = r.ents.find((q) => q.type === type || q.kind === type); if (e) { e.x = x * 16 + 8; e.y = y * 16; } };   // a thing of the room's set in another place
export default {
  armoury_40: { why: 'hunt: down through the broken floor of the magazine; two squires at either end of the space under the stair, and a pike by the gun who has heard him; the iron golem that lifted the shot stands on the upper floor', foes: [['squire', 5, 48], ['squire', 13, 48], ['bonespear', 23, 48], ['irongolem', 18, 23]] },
  armoury_41: { why: 'rest: the guardroom, a font and the watch\'s empty bunks', calm: 1, foes: [] },
  armoury_4b: { why: 'dodge: the arms gallery: one blade swinging along the loft before the quartermaster\'s chest, a squire under it; further on, one of the racks is not a rack', foes: [['squire', 42, 23], ['weaponrack', 79, 23], ['bonespear', 83, 23]],
    grid: (r) => { put(r, 'chest', 49, 15); }, gins: [{ k: 'bob', stuff: 'blade', x: 44, y: 2, len: 11.2, arc: 20 }] },
  armoury_43: { why: 'cross: the proving range, by the gallery with the loophole shooting along it at head height and javelins at the end, or by the floor, over the three stone traverses that stop the bolts, from shield to shield under the arbalest on the butts; the target trolley goes over him; an anvilhead on the gallery behind the bolts',
    foes: [['squire', 45, 20], ['shieldknight', 97, 23], ['javelineer', 134, 13], ['shieldknight', 122, 23], ['javelineer', 144, 13], ['squire', 141, 23], ['squire', 149, 23], ['crossbowman', 163, 18], ['anvilhead', 78, 13]],
    grid: (r, K) => { K.solid(33, 10, 37, 11).solid(85, 21, 86, 22).solid(109, 21, 110, 22).solid(133, 21, 134, 22); }, gins: [{ k: 'darts', x: 37, y: 10, every: 200 }, { k: 'lift', x: 151, y: 12.7, w: 3, dx: 20, dy: 0, rail: 7, sp: 2, mid: 1 }] },
  armoury_42: { why: 'cross: the drill hall: three blades on long chains over the timber walk, turn about, and between them the walk itself is gone; the first axe knight at the end of it. On the sand below, squires at the quintain and a shield by the stair; a bombard is laid on the middle of the sand',
    foes: [['squire', 10, 23], ['bonespear', 34, 23], ['axeknight', 77, 23], ['bonespear', 27, 48], ['squire', 38, 48], ['squire', 52, 48], ['squire', 61, 48], ['shieldknight', 73, 48], ['bombard', 45, 48]],
    grid: (r, K) => { K.air(50, 23, 52, 23).plat(53, 63, 23, 'lancebridge').air(64, 23, 66, 23).plat(67, 80, 23, 'lancebridge'); }, gins: [{ k: 'bob', stuff: 'blade', x: 49, y: 2, len: 19.3, arc: 10 }, { k: 'bob', stuff: 'blade', x: 59.5, y: 2, len: 19.3, arc: 10, ph: 0.5 }, { k: 'bob', stuff: 'blade', x: 70, y: 2, len: 19.3, arc: 10 }] },
  armoury_4c: { why: 'hold: the cold forge, two storeys and four stairs\' worth of running from brazier to brazier; the gantry\'s plates are out in two places, with a pike on what is left between them, and the charging skip goes straight up to it from the hearth. The drop hammer has not stopped: under it, or not at all. The first furnace walker at the smithy\'s stove; the executioner keeps the forge\'s far end',
    foes: [['squire', 39, 23], ['squire', 50, 23], ['bonespear', 84, 23], ['squire', 28, 48], ['furnace', 44, 48], ['squire', 57, 48], ['bonespear', 84, 48], ['executioner', 104, 23]],
    grid: (r, K) => { K.air(78, 23, 80, 23).plat(81, 88, 23, 'ingots').air(89, 23, 91, 23).plat(92, 105, 23, 'ingots'); if (r.scen) r.scen.gins = 1; }, gins: [{ k: 'lift', x: 95, y: 42.7, w: 3, dx: 0, dy: -20, sp: 1.6, wait: 1 }, { k: 'press', x: 47, w: 4, y0: 42.5, y1: 48, look: 'hammer', rest: 80, tell: 26, hold: 14, up: 56 }] },
  armoury_bt: { why: 'rest: a font at the end of the gantry', calm: 1, foes: [] },
  armoury_bw: { why: 'rest: a vessel behind the hearth hall', calm: 1, foes: [] },
  armoury_44: { why: 'rest: the winding house, its drum and its counterweight', calm: 1, foes: [] },
  armoury_45: { why: 'hunt: the bowyer\'s store, a purse by the door, and among the racks one that breathes', foes: [['weaponrack', 26, 23]] },
  armoury_47: { why: 'dodge: the postern: burning skulls drifting before the moon in the gate, and under them the first of the duellists; the headsman of the works waits over the stair', foes: [['emberskull', 14, 30], ['emberskull', 22, 23], ['bonesabre', 17, 48], ['executioner', 14, 10]] },
  armoury_46: { why: 'ride: the hoist shaft: up by the stairs, or by the hoist, one skip to the siege tower\'s deck and another on from there to the hoarding, a halberd on either deck; the flag at the stair\'s foot looses a bolt', foes: [['squire', 13, 73], ['emberskull', 24, 60], ['halberdier', 22, 48], ['emberskull', 23, 33], ['halberdier', 19, 23]],
    grid: (r) => { if (r.scen) r.scen.gins = 1; }, gins: [{ k: 'darts', x: 9, y: 70, plate: [24, 73] }, { k: 'lift', x: 28, y: 72.7, w: 3, dx: 0, dy: -25, sp: 2, wait: 1 }, { k: 'lift', x: 11, y: 47.7, w: 3, dx: 0, dy: -25, sp: 2, wait: 1 }] },
  armoury_48: { why: 'hold: the armour hall: along the floor suits in their niches, and two that are not empty, before the great knight; or over them, across the break in the loft to a third, and past two blades between the helms, a shield standing where they end; a bombard is laid on the last niche', foes: [['hollowplate', 21, 23], ['hollowplate', 40, 23], ['hollowplate', 55, 13], ['shieldknight', 84, 13], ['greatknight', 100, 23], ['bombard', 80, 23]],
    grid: (r, K) => { K.air(48, 13, 51, 14).air(103, 23, 105, 24); }, gins: [{ k: 'bob', stuff: 'blade', x: 66, y: 2, len: 9.2, arc: 26 }, { k: 'bob', stuff: 'blade', x: 76, y: 2, len: 9.2, arc: 26, ph: 0.5 }] },
  armoury_49: { why: 'hold: the hoarding, shot through in three places: a banner over a pike to the west, an arbalest on the drum tower with the stair either side of him, another pike behind; the stone hoist runs from the tower\'s edge over his head to the archer\'s purse, and a heel off that head will do as well', foes: [['bonespear', 24, 23], ['bannerknight', 29, 23], ['crossbowman', 75, 19], ['bonespear', 94, 23]],
    grid: (r, K) => { K.air(37, 23, 39, 24).air(48, 23, 50, 24).air(99, 23, 101, 24); }, gins: [{ k: 'lift', x: 82, y: 16, w: 3, dx: 14, dy: 0, rail: 10, sp: 1.6 }] },
  armoury_4a: { why: 'hold: the harness room under fire from the loopholes, and in it the first of the flails, with a suit off its stand at his back', foes: [['hollowplate', 32, 23], ['flailknight', 46, 23]] },
  armoury_4d: { why: 'rest: the castellans\' passage', calm: 1, foes: [] },
  armoury_hoist: { why: 'rest: the powder hoist, smooth from top to bottom', calm: 1, foes: [] },
  armoury_4e: { why: 'rest: the muster hall, the last font before the lords', calm: 1, foes: [] },
  armoury_af: { why: 'rest: what was hidden behind the harness', calm: 1, foes: [] },
  armoury_bs: { why: 'rest: a wayring under the muster hall', calm: 1, foes: [] },
  armoury_bu: { why: 'rest: a vessel in the barred cell', calm: 1, foes: [] },
  armoury_bv: { why: 'rest: a vessel high in the east cell', calm: 1, foes: [] },
  armoury_4f: { why: 'the lords\' own ground', calm: 1, foes: [] },
  armoury_4g: { why: 'rest: what the lords of the arms kept', calm: 1, foes: [] },
};

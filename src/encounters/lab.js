// The Alchemist's Laboratory: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its machine is the pipe that blows (`jet`), one after another: steam over a gangway in the Still Hall, acid down on the heads of the vats, fire at the
// doors of the Great Work, frost at each turn of the Condenser's stair, and a whole row of burners in the Glassblowers' Shop. It borrows the chimney's hot
// breath (`draught`), once, to ride up the Flue. Small things that throw and run, first one at a time; then what the vats and the work bred.
const put = (r, type, x, y) => { const e = r.ents.find((q) => q.type === type || q.kind === type); if (e) { e.x = x * 16 + 8; e.y = y * 16; } };   // a thing of the room's set in another place
const turns = (stuff, dir, y, len, xs, o) => xs.map((x, i) => ({ k: 'jet', x, y, dir, len, stuff, ph: i / xs.length, ...o }));   // pipes that blow in turn, first to last
// what is left standing in a channel: its steps gone, stones [x0, x1] in it, and the water between them only
const stones = (r, K, ends, spans) => { const y = 23, S = [...ends.map((x) => [x, x]), ...spans]; for (const [a, b] of S) K.solid(a, y, b, y); r.liquids = r.liquids.flatMap((l) => { let L = [l]; for (const [a, b] of S) L = L.flatMap((q) => (b < q.x0 || a > q.x1 ? [q] : [{ ...q, x1: a - 1 }, { ...q, x0: b + 1 }].filter((p) => p.x1 >= p.x0))); return L; }); };
export default {
  lab_2b: { why: 'cross: a bare passage with a gate in it, and before the gate the youngest of the household, a prentice with one spell; he keeps the piece of floor between the first two holes the household has burnt in its own house', foes: [['apprentice', 32, 23]],
    grid: (r, K) => { K.air(21, 23, 23, 24).air(39, 23, 41, 24); } },
  lab_2c: { why: 'hunt: something small in the sink: the first gremlin, alone on the wash-house step', foes: [['gremlin', 21, 21]] },
  lab_2d: { why: 'dodge: a slime on the great still\'s dais; then up the Flue\'s stair and back along the gangway to the chest, between three pipes that vent across it in turn, with an ironsting asleep under them',
    foes: [['slime', 40, 20], ['acidjelly', 79, 17], ['ironsting', 86, 23], ['acidjelly', 111, 14]], gins: turns('steam', 'down', 2, 9, [77, 81, 85]) },
  lab_2e: { why: 'hold: an alchemist at his bench, alone, throwing what he mixes', foes: [['alchemist', 17, 23]] },
  lab_2o: { why: 'hold: one bubbling ooze among the coke, between the stair and the font', foes: [['bubbler', 24, 23]] },
  lab_2f: { why: 'ride: up the hub by the stair, floor by floor, over a break in the iron of two of them, an alchemist past the lower; or on the chimney\'s own breath through the gratings before it, with the imps that ride it too',
    foes: [['gremlin', 5, 73], ['imp', 24, 60], ['alchemist', 26, 48], ['imp', 25, 15]],
    grid: (r, K) => { K.air(20, 48, 22, 49).air(33, 23, 35, 24); K.air(28, 48, 30, 49).air(28, 23, 30, 24).plat(28, 30, 48, 'iron').plat(28, 30, 23, 'iron'); },
    gins: [{ k: 'draught', x: 28, w: 3, y0: 46, y1: 73, off: 100, on: 160 }, { k: 'draught', x: 28, w: 3, y0: 21, y1: 48, off: 100, on: 160, ph: 0.5 }] },
  lab_2j: { why: 'climb: up the hoist\'s stair, and from its head out onto the hanging load and on to the chest, while two imps work the shaft; a homunculus is loose at the turn', foes: [['imp', 29, 28], ['imp', 29, 11], ['homunculus', 34, 36]] },
  lab_2h: { why: 'choose: from the stair\'s half landing out along the heads of the vats to the chest, under valves that let go in turn; or the floor, slime by slime and over what the vats have eaten through, to the stage where a gremlin has the high ground and a coil the gangway over it',
    foes: [['imp', 31, 6], ['slime', 40, 23], ['slime', 80, 23], ['coil', 106, 12], ['gremlin', 131, 19], ['slime', 141, 23]],
    grid: (r, K) => { K.air(44, 23, 47, 24).air(149, 23, 152, 24); K.plat(16, 47, 12, 'iron'); put(r, 'chest', 18, 12); if (r.scen) r.scen.gins = 1; }, gins: turns('acid', 'down', 2, 9, [41, 34, 28, 21]) },
  lab_2g: { why: 'dodge: past the furnace doors as they breathe, one, two, three; or over by the stoker\'s walk, burnt through in three places, with an alchemist in the middle of it who throws across the breaks; a haemomancer keeps the low floor',
    foes: [['gremlin', 25, 48], ['slime', 39, 36], ['alchemist', 43, 23], ['acidjelly', 60, 12], ['acidjelly', 63, 31], ['haemomancer', 44, 48]],
    grid: (r, K) => { K.air(27, 23, 30, 23).air(36, 23, 38, 23).air(48, 23, 51, 23).plat(21, 26, 23, 'iron').plat(31, 35, 23, 'iron').plat(39, 47, 23, 'iron').plat(52, 59, 23, 'iron'); if (r.scen) r.scen.gins = 1; }, gins: turns('fire', 'up', 48, 4, [34, 40, 46]) },
  lab_2p: { why: 'hunt: homunculi got out of their jars, one by the chest under the racks and one on the drying floor over it, on the far side of a gap in its boards; a slime at the foot', foes: [['homunculus', 10, 36], ['homunculus', 12, 23], ['slime', 36, 48]],
    grid: (r, K) => { K.air(17, 23, 20, 23).plat(21, 26, 23, 'timber'); } },
  lab_2q: { why: 'climb: four flights round the great worm, and a breath of frost across the stair at every turn of it; a slime has the chest, an ooze the middle floor, jellies the air, and the way to the top door is broken',
    foes: [['bubbler', 6, 48], ['acidjelly', 9, 34], ['slime', 32, 36], ['acidjelly', 34, 54]], grid: (r, K) => { K.air(7, 23, 10, 24); },
    gins: [{ k: 'jet', stuff: 'frost', x: 26, y: 36, len: 4 }, { k: 'jet', stuff: 'frost', x: 14, y: 48, len: 4, ph: 0.4 }, { k: 'jet', stuff: 'frost', x: 27, y: 61, len: 4, ph: 0.8 }] },
  lab_2k: { why: 'hold: the geodes and the chest on their dais, an eye in the ooze at one end of it and at the other a cube with the last man still in it', foes: [['eyeooze', 29, 20], ['gelcube', 41, 20]] },
  lab_2i: { why: 'cross: under the low vault, over two gutters by the one stone in each, with an outfall on either hand of it that runs by turns, an ironmaw on the dry stone between them; quicksilver at one end by the chest, glass lungs at the other',
    foes: [['quicksilver', 11, 23], ['glasslung', 30, 23], ['ironmaw', 58, 23], ['quicksilver', 91, 23], ['glasslung', 113, 23]],
    gins: [{ k: 'jet', stuff: 'acid', dir: 'down', x: 38, y: 12, len: 11 }, { k: 'jet', stuff: 'acid', dir: 'down', x: 44, y: 12, len: 11, ph: 0.5 }, { k: 'jet', stuff: 'acid', dir: 'down', x: 73, y: 12, len: 11, ph: 0.5 }, { k: 'jet', stuff: 'acid', dir: 'down', x: 78, y: 12, len: 11 }], grid: (r, K) => stones(r, K, [35, 47, 69, 81], [[40, 42], [75, 76]]) },
  lab_2l: { why: 'hold: a coil of living wire, alone, past the foot of the stair', foes: [['coil', 28, 23]] },
  lab_2n: { why: 'dodge: a retort imp on the lens-grinder\'s step, lobbing flasks at whichever door opens', foes: [['retortimp', 20, 21]] },
  lab_2r: { why: 'climb: past the boilers, a coil on either hand at the foot and the clay golem at the head, the floor before it burst by the steam main, which still blows up through the far lip of the hole', foes: [['coil', 7, 48], ['coil', 34, 48], ['claygolem', 28, 23]],
    grid: (r, K) => { K.air(19, 23, 21, 24); }, gins: [{ k: 'jet', stuff: 'steam', dir: 'up', x: 23, y: 23, len: 5 }] },
  lab_2m: { why: 'dodge: to the chest at the far end and back: over the kiln\'s dais through a row of burners that light one after another, then the two of the small furnace, with a slag heap and a bile demon beyond them',
    foes: [['imp', 98, 10], ['retortimp', 79, 23], ['imp', 47, 9], ['slag', 31, 23], ['biledemon', 19, 23]],
    gins: [...turns('fire', 'up', 20, 4, [56, 60, 64, 68]), ...turns('fire', 'up', 23, 4, [40, 45])] },
  lab_2t: { why: 'hold: the gallery under the roof glass, living tar on its step and an imp in the light over it; a haemomancer has the far end of the gallery', foes: [['tar', 30, 20], ['imp', 36, 10], ['haemomancer', 54, 23]] },
  lab_2s: { why: 'rest: the specimen gallery, the last font, and the way down to the armoury', calm: 1, foes: [] },
  lab_b8: { why: 'rest: a wayring off the Flue', calm: 1, foes: [] },
  lab_b9: { why: 'rest: a wayring at the end of the roof gallery', calm: 1, foes: [] },
  lab_ba: { why: 'rest: a font behind the coal', calm: 1, foes: [] },
  lab_bb: { why: 'rest: a vessel behind the crystals', calm: 1, foes: [] },
  lab_bc: { why: 'rest: a vessel past the last vat', calm: 1, foes: [] },
  lab_bd: { why: 'rest: a vessel behind the dark room\'s veil', calm: 1, foes: [] },
  lab_2u: { why: 'the lord\'s own ground', calm: 1, foes: [] },
  lab_2v: { why: 'rest: what the Choir kept', calm: 1, foes: [] },
};

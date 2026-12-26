// The Rookeries: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its own machine is the awning: canvas that throws him. The court teaches it (the wash-house roof, the mast's stage, the bridge over all), the
// Rope Walks and Fever Row put it by the way, and the Roof Run is flown on it: off a roof's end, onto canvas, and up to the dovecote.
const chest = (r, n, x, y, far) => { const c = r.ents.filter((e) => e.type === 'chest')[n]; c.x = x * 16 + 8; c.y = y * 16; if (far) c.far = true; };
// an open drain, too deep to stand in: it sets him back on its edge
const tank = (r, K, x0, x1, y) => { K.air(x0, y, x1, y + 1); r.liquids.push({ kind: 'water', look: 'woods', x0, x1, y0: y, y1: y + 1 }); };
export default {
  rookeries_1: { why: 'cross: the postern stair: one spear left at the inner arch to see who comes down', foes: [['redspear', 32, 23]] },
  rookeries_2: { why: 'choose: straight over the court by what is left of the rope bridge, span to loose board to span, with a knife on the last of it and a thief at the doors past it; or down to the paving, over the laundresses\' two rinsing tanks, where a rend walks by the pump, a thief waits by the cart and another man under the stair; and from the wash-house roof the canvas throws him up the mast, stage by stage, to the bridge again, and from its nest up to the one in the elm, where a runner sleeps on what he has taken',
    foes: [['snatcher', 91, 23], ['knifeman', 61, 23], ['garrotter', 104, 48], ['duskrend', 65, 48], ['snatcher', 25, 36], ['bruiser', 29, 23], ['roofrunner', 65, 10, { sp: 'edge' }], ['snatcher', 72, 48]],
    grid: (r, K) => { K.air(41, 23, 48, 23).air(55, 23, 58, 23).air(63, 23, 66, 23).plat(47, 54, 31, 'timber').plat(61, 66, 10, 'own'); chest(r, 1, 62, 10, 1); for (const x of [44, 79]) tank(r, K, x, x + 3, 48); },
    gins: [{ k: 'bounce', x: 58, y: 38 }, { k: 'bounce', x: 49, y: 29, v: 8 }, { k: 'slab', x: 44, y: 23, w: 2, skin: 'oak' }, { k: 'bounce', x: 51, y: 18, v: 9.4 }] },
  rookeries_4: { why: 'hunt: the long ward: a man with a cord behind one of the curtains and a thief on the bed heads over him; under it the still-room, a great nurse at the sacks and a thief on the shelf over them, and the one who swings the censer between the stair and the way out',
    foes: [['garrotter', 45, 23], ['snatcher', 51, 19], ['censerknight', 63, 48], ['bruiser', 28, 48], ['snatcher', 24, 40]] },
  rookeries_d: { why: 'rest: the still-room\'s font', calm: 1, foes: [] },
  rookeries_b: { why: 'rest: a font in the crown of the elm', calm: 1, foes: [] },
  rookeries_5: { why: 'climb: the Rope Walks: up roof by roof with the one who holds the next always over him: a thief and a bravo at the chimney, a runner on the water butt, a knife at the head of the steps; canvas in both yards throws back up whoever falls or goes down for the chest',
    foes: [['bravo', 33, 17], ['roofrunner', 86, 13, { sp: 'edge' }], ['knifeman', 92, 13], ['bravo', 100, 13], ['snatcher', 99, 23], ['snatcher', 28, 17]],
    grid: (r) => { if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'bounce', x: 57, y: 21, v: 7.8 }, { k: 'bounce', x: 88, y: 21, v: 8.4 }, { k: 'flier', x: 36, y: 11, dx: 24, n: 6, from: [32, 13], to: [65, 12] }] },
  rookeries_6: { why: 'cross: Fever Row, door by marked door, and over what they shut it with: the watch on his stoop, two barricades across the lane with a cord in the dark between them and a great slow man behind the second, and the open kennel past him; or over the street, canvas to sill to canvas, for what somebody hid under the eaves',
    foes: [['watchman', 25, 21], ['snatcher', 36, 23], ['garrotter', 82, 23], ['bruiser', 101, 23], ['snatcher', 107, 19]],
    grid: (r, K) => { K.plat(49, 55, 14, 'timber').plat(63, 70, 11, 'timber').solid(61, 21, 63, 22).solid(87, 20, 89, 22); tank(r, K, 111, 114, 23); chest(r, 1, 67, 11, 1); },
    gins: [{ k: 'bounce', x: 46, y: 21 }, { k: 'bounce', x: 59, y: 18 }] },
  rookeries_c: { why: 'hold: a cellar under the row, and the man who sits on what is in it', foes: [['bruiser', 11, 23]] },
  rookeries_h: { why: 'rest: a dead man\'s cellar', calm: 1, foes: [] },
  rookeries_7: { why: 'climb: up inside the elm by its one stair: the rimeback at its roots, a bravo on the middle floor under a knife in the nest, and in the crown a great cap that throws him to the pigeons\' perch, past the runner who sleeps in theirs',
    foes: [['rimeback', 24, 73], ['bravo', 19, 48], ['knifeman', 29, 39], ['roofrunner', 16, 15, { sp: 'edge' }]],
    grid: (r, K) => { K.plat(21, 37, 13, 'bare'); chest(r, 0, 35, 13, 1); },
    gins: [{ k: 'bounce', x: 28, y: 22, v: 8.6, stuff: 'cap' }] },
  rookeries_e: { why: 'rest: the wayring at the roots', calm: 1, foes: [] },
  rookeries_9: { why: 'the Plague Rook', calm: 1, foes: [] },
  rookeries_a: { why: 'rest: what the Rook kept', calm: 1, foes: [] },
  rookeries_8: { why: 'ride: the roof run: loft to loft from the elm\'s bough, over the hole in the long roof with a bravo on the far side of it, off its end onto canvas and up to the dovecote\'s gallery, canvas again and away over the yard; or along the ground, over the drain, with a knife at the end of it',
    foes: [['roofrunner', 28, 11, { sp: 'edge' }], ['snatcher', 32, 23], ['bravo', 54, 17], ['snatcher', 27, 15], ['knifeman', 103, 23]],
    grid: (r, K) => { K.air(45, 17, 48, 22).plat(71, 81, 14, 'timber'); tank(r, K, 80, 83, 23); chest(r, 0, 76, 14, 1); if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'bounce', x: 65, y: 21, v: 8.2 }, { k: 'bounce', x: 87, y: 21, v: 8 }, { k: 'spikes', x0: 45, x1: 48, y: 23 }] },
  rookeries_f: { why: 'rest: the pigeon feed store', calm: 1, foes: [] },
  rookeries_3: { why: 'rest: the Low Road Gate: a chimney goes up out of sight over the floor, and nobody has stayed to watch it', calm: 1, foes: [] },
  rookeries_g: { why: 'rest: the top of the chimney', calm: 1, foes: [] },
};

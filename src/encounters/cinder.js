// The Cinder Quarter: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its own machine is what the fire left: boards and gratings burnt through that hold for a breath, and vents where it still breathes. The yard
// teaches the boards (what drops through them has the yard under it and only the climb to lose), the stove lane the vents; the great stack asks for longer runs, storey
// over storey, and both together at the top of it.
const chest = (r, n, x, y, far) => { const c = r.ents.filter((e) => e.type === 'chest')[n]; c.x = x * 16 + 8; c.y = y * 16; if (far) c.far = true; };
export default {
  cinder_1: { why: 'cross: the scorched porch: one of the burnt alone by the ash, and a thief behind the pier with the coals at his back', foes: [['burnt', 46, 23], ['snatcher', 25, 23]] },
  cinder_4: { why: 'hunt: nothing in the loft but three heaps of ash, and each of them gets up', foes: [['ashrisen', 36, 23], ['ashrisen', 21, 23], ['ashrisen', 28, 23]] },
  cinder_2: { why: 'climb: past the brand who owns the yard and what gets up out of its ash, up the burnt tenement under a pitch-man on its landing, and back over the chandlery on what is left of its upper floor: stubs, pier heads, a hearthstone, and at the end of each stub two burnt boards that hold a breath, with pitch coming from the coal line and a runner on the tub there',
    foes: [['pyrebrand', 72, 48], ['ashrisen', 49, 48], ['burnt', 22, 48], ['pitchlobber', 18, 36], ['roofrunner', 94, 19, { sp: 'edge' }], ['pitchlobber', 96, 23], ['ashrisen', 83, 48], ['crow', 19, 23]],
    gins: [{ k: 'slab', x: 52, y: 23, w: 2, skin: 'oak' }, { k: 'slab', x: 77, y: 23, w: 2, skin: 'oak' }] },
  cinder_j: { why: 'rest: the wayring in the garret', calm: 1, foes: [] },
  cinder_7: { why: 'dodge: the casting pit is full, and the only way over it is the slag pans: the tap opens between them and a vent before the far bank, each in its turn, and a man on that bank throws pitch at whoever waits. Past it the quench house, a knife by the trough and an adept on the pipe walk with what he keeps',
    foes: [['burnt', 32, 23], ['pitchlobber', 78, 20], ['knifeman', 93, 23], ['emberadept', 97, 17]],
    grid: (r) => { if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'jet', x: 64, y: 11, dir: 'down', len: 11, stuff: 'fire' }, { k: 'jet', x: 72, y: 22, dir: 'up', len: 6, stuff: 'fire', ph: 0.5 }] },
  cinder_5: { why: 'hold: the foot of the stack: the first garrotter, in the dark of the stokers\' stair between him and it', foes: [['garrotter', 17, 23]] },
  cinder_l: { why: 'rest: the stokers\' hearth', calm: 1, foes: [] },
  cinder_n: { why: 'rest: a hole in the lining', calm: 1, foes: [] },
  cinder_m: { why: 'rest: a hole in the lining', calm: 1, foes: [] },
  cinder_f: { why: 'climb: round the furnace that never went out, over what is left of its gratings: a strip at the first ring, two before its open face, and one at the charging floor, between two vents, with a chest past them. A garrotter waits at the bellows for those who go that way, and a slagmane keeps the tap below, over the run of it, for those who want his arms',
    foes: [['burnt', 42, 98], ['slagmane', 17, 98], ['knifeman', 58, 73], ['garrotter', 16, 73], ['burnt', 24, 48], ['emberadept', 51, 48], ['knifeman', 70, 36], ['burnt', 55, 23], ['emberadept', 21, 23]],
    grid: (r, K) => { K.air(28, 98, 30, 98).air(34, 98, 36, 98).air(38, 73, 42, 73).air(33, 48, 45, 48).plat(38, 40, 48, 'stone').air(35, 23, 45, 23); for (const x of [28, 34]) r.liquids.push({ kind: 'lava', look: 'melt', x0: x, x1: x + 2, y0: 98, y1: 98 }); chest(r, 1, 7, 23, 1); },
    gins: [{ k: 'slab', x: 41, y: 73, w: 2 }, { k: 'slab', x: 39, y: 23, w: 3 }, { k: 'jet', x: 49, y: 23, dir: 'up', len: 4, stuff: 'fire' }, { k: 'jet', x: 31, y: 23, dir: 'up', len: 4, stuff: 'fire', ph: 0.5 }] },
  cinder_c: { why: 'hold: the dipping house, last room before the Chandler: an adept on the high rack throwing fire over his own candles, and a burnt man at the vat to keep him from the climb', foes: [['burnt', 22, 23], ['emberadept', 20, 13]] },
  cinder_h: { why: 'the Burnt Chandler', calm: 1, foes: [] },
  cinder_i: { why: 'rest: what the Chandler kept', calm: 1, foes: [] },
  cinder_k: { why: 'rest: the wayring on the cap', calm: 1, foes: [] },
  cinder_6: { why: 'choose: under the tip rail, over the arch that has come down, where the ash gets up and a brand stands at the one shed still alight; or up the kiln and along what the fire has left of the rail, from wagon to wagon over the slag, a vent at the far lip of each break. The skip goes up through the second break to the sweeps\' galleries, where a runner lies between him and the takings',
    foes: [['pitchlobber', 48, 36], ['burnt', 57, 48], ['ashrisen', 80, 48], ['pyrebrand', 91, 48], ['ashrisen', 111, 48], ['roofrunner', 78, 17, { sp: 'edge' }], ['pitchlobber', 124, 23], ['burnt', 145, 23], ['ashrisen', 144, 48]],
    grid: (r) => { const c = r.ents.find((e) => e.type === 'chest' && e.id === r.id); if (c) { c.x = 70 * 16 + 8; c.y = 17 * 16; c.far = true; } if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'lift', x: 96, y: 47.7, w: 4, dx: 0, dy: -30.7, sp: 1.8, wait: 1, mast: [102, 28], top: 10 }, { k: 'jet', x: 75, y: 28, dir: 'up', len: 4, stuff: 'fire' }, { k: 'jet', x: 100, y: 28, dir: 'up', len: 4, stuff: 'fire', ph: 0.5 }] },
  cinder_o: { why: 'rest: a locked store', calm: 1, foes: [] },
  cinder_3: { why: 'rest: the cold lane, where the ash runs out', calm: 1, foes: [] },
};

// The Cinder Quarter: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its own machine is what the fire left: boards and gratings burnt through that hold for a breath, and vents where it still breathes. The yard
// teaches the boards (what drops through them has the yard under it and only the climb to lose), the stove lane the vents; the great stack asks for longer runs, storey
// over storey, and both together at the top of it.
const chest = (r, n, x, y, far) => { const c = r.ents.filter((e) => e.type === 'chest')[n]; c.x = x * 16 + 8; c.y = y * 16; if (far) c.far = true; };
export default {
  cinder_1: { why: 'cross: the scorched porch: one of the burnt alone by the ash, and two behind the pier, by the coals', foes: [['burnt', 46, 23], ['burnt', 24, 23], ['burnt', 29, 23]] },
  cinder_4: { why: 'hunt: nothing in the loft but three heaps of ash, and each of them gets up', foes: [['ashrisen', 36, 23], ['ashrisen', 21, 23], ['ashrisen', 28, 23]] },
  cinder_2: { why: 'climb: past the brand who owns the yard, up the burnt tenement under a pitch-man on its landing, and back over the chandlery on its tie-beams, and the burnt boards laid from each to the next that hold a breath, with pitch coming from the coal line and a runner on the last beam',
    foes: [['pyrebrand', 72, 48], ['burnt', 51, 48], ['burnt', 22, 48], ['pitchlobber', 18, 36], ['burnt', 42, 23], ['roofrunner', 80, 23, { sp: 'edge' }], ['pitchlobber', 96, 23], ['burnt', 56, 48], ['burnt', 82, 48], ['burnt', 91, 23]],
    gins: [{ k: 'slab', x: 56, y: 23, w: 4, skin: 'oak' }, { k: 'slab', x: 71, y: 23, w: 4, skin: 'oak' }] },
  cinder_j: { why: 'rest: the wayring in the garret', calm: 1, foes: [] },
  cinder_7: { why: 'dodge: the casting pit breathes by turns, two vents in its floor, and the man on the far bank throws pitch at whoever waits for them; or over it by the slag pans. Past it the quench house, an adept on the pipe walk with what he keeps',
    foes: [['burnt', 32, 23], ['pitchlobber', 77, 20], ['burnt', 91, 23], ['emberadept', 97, 17], ['burnt', 37, 23], ['burnt', 102, 23]],
    grid: (r) => { if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'jet', x: 59, y: 23, dir: 'up', len: 4, stuff: 'fire' }, { k: 'jet', x: 68, y: 23, dir: 'up', len: 4, stuff: 'fire', ph: 0.5 }] },
  cinder_5: { why: 'hold: the foot of the stack: the first garrotter, in the dark of the stokers\' stair between him and it', foes: [['garrotter', 17, 23]] },
  cinder_l: { why: 'rest: the stokers\' hearth', calm: 1, foes: [] },
  cinder_n: { why: 'rest: a hole in the lining', calm: 1, foes: [] },
  cinder_m: { why: 'rest: a hole in the lining', calm: 1, foes: [] },
  cinder_f: { why: 'climb: round the furnace that never went out, over its gratings: burnt through at the first ring, twice over before its open face, and all gone but the boards at the charging floor, between two vents, with a chest past them. A slagmane keeps the tap below for those who want his arms',
    foes: [['burnt', 41, 98], ['slagmane', 23, 98], ['knifeman', 58, 73], ['burnt', 32, 73], ['burnt', 27, 48], ['emberadept', 51, 48], ['knifeman', 70, 36], ['burnt', 56, 23], ['pitchlobber', 21, 23], ['burnt', 34, 98], ['burnt', 64, 73], ['burnt', 16, 73], ['burnt', 72, 48], ['burnt', 14, 23]],
    grid: (r, K) => { K.air(38, 73, 42, 73).air(33, 48, 37, 48).air(41, 48, 45, 48).air(38, 48, 40, 48).plat(38, 40, 48, 'stone').air(35, 23, 45, 23); chest(r, 1, 7, 23, 1); },
    gins: [{ k: 'slab', x: 38, y: 73, w: 5 }, { k: 'slab', x: 33, y: 48, w: 5 }, { k: 'slab', x: 41, y: 48, w: 5 }, { k: 'slab', x: 35, y: 23, w: 11 }, { k: 'jet', x: 49, y: 23, dir: 'up', len: 4, stuff: 'fire' }, { k: 'jet', x: 31, y: 23, dir: 'up', len: 4, stuff: 'fire', ph: 0.5 }] },
  cinder_c: { why: 'hold: the dipping house, last room before the Chandler: an adept on the high rack throwing fire over his own candles, and a burnt man at the vat to keep him from the climb', foes: [['burnt', 22, 23], ['emberadept', 20, 13]] },
  cinder_h: { why: 'the Burnt Chandler', calm: 1, foes: [] },
  cinder_i: { why: 'rest: what the Chandler kept', calm: 1, foes: [] },
  cinder_k: { why: 'rest: the wayring on the cap', calm: 1, foes: [] },
  cinder_6: { why: 'choose: under the tip rail, arch by arch, where the ash gets up and a brand stands at the one shed still alight; or up the kiln and along the rail, where the flues breathe between the wagons and a runner lies on the second of them',
    foes: [['pitchlobber', 48, 36], ['ashrisen', 71, 48], ['roofrunner', 94, 24, { sp: 'edge' }], ['pyrebrand', 91, 48], ['ashrisen', 110, 48], ['burnt', 122, 23], ['burnt', 142, 48], ['burnt', 145, 23], ['burnt', 54, 48], ['burnt', 86, 48], ['ashrisen', 76, 48], ['pitchlobber', 127, 23], ['burnt', 135, 48]],
    grid: (r) => { if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'jet', x: 70, y: 28, dir: 'up', len: 4, stuff: 'fire' }, { k: 'jet', x: 86, y: 28, dir: 'up', len: 4, stuff: 'fire', ph: 0.33 }, { k: 'jet', x: 101, y: 28, dir: 'up', len: 4, stuff: 'fire', ph: 0.66 }] },
  cinder_o: { why: 'rest: a locked store', calm: 1, foes: [] },
  cinder_3: { why: 'rest: the cold lane, where the ash runs out', calm: 1, foes: [] },
};

// The Tanners' Steps: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its own machines are the drains that spit what the vats let go (jets of acid) and the hoists the hides go up on. The hub's hoist is met with nobody at its
// foot; the drains stand between him and a chest in the store under the Great Steps, then between the three channels of the culvert; and in the Woad Pits
// the dipping frames are the road.
const thing = (r, type, x, y, far) => { const c = r.ents.find((e) => e.type === type); c.x = x * 16 + 8; c.y = y * 16; if (far) c.far = true; };
// a drain let into a terrace: three rows deep and a hand of dye in the foot of it
const drain = (r, K, x0, x1, y0, y1, dye) => { K.air(x0, y0, x1, y1); r.liquids.push({ kind: 'water', look: 'woods', dye, wade: true, x0, y0: y1, x1, y1 }); };
export default {
  tanners_1: { why: 'cross: the wash-house: down the lock\'s stair with the first of the plague-dead at the tubs under it, met from over his head; another past the bar, among the stretched hides', foes: [['plaguedead', 28, 23], ['plaguedead', 63, 23]] },
  tanners_2: { why: 'choose: Skein Lane: along the dye-house terrace past the watch; or up its hide hoist to the drying gallery over them, a lantern on it and the dyers\' box at its end. A dead man lies up under the far porch, and the watch is on the flags under what the lantern road comes to',
    foes: [['watchman', 66, 20], ['watchman', 50, 14], ['plaguedead', 107, 23], ['watchman', 117, 23], ['bloodacolyte', 46, 20]],
    grid: (r, K) => { K.plat(45, 57, 14, 'timber').plat(61, 67, 14, 'timber').ent('chest', 46, 14, { item: 'gold', id: r.id, far: true }); },
    gins: [{ k: 'lift', x: 58, y: 19.7, w: 3, dx: 0, dy: -5.7, wait: 1, top: 9.3 }, { k: 'flier', x: 69, y: 11.5, dx: 36, dy: 3, n: 6, from: [66, 14], to: [108, 17] }] },
  tanners_f: { why: 'rest: the wayring at the head of the hill', calm: 1, foes: [] },
  tanners_4: { why: 'climb: down the Great Steps: the first rackwalker on the top terrace between the two drains the vats are let off by, an acolyte at the far end of the middle one; and at the foot, for those who want the tanners\' box, the store, where two drains spit and another acolyte throws over them',
    foes: [['rackwalker', 54, 23], ['bloodacolyte', 4, 35], ['watchman', 47, 48], ['bloodacolyte', 65, 45], ['plaguedead', 33, 48]],
    grid: (r, K) => { drain(r, K, 47, 50, 23, 25, 'woad'); drain(r, K, 71, 74, 23, 25, 'weld'); K.air(17, 35, 20, 35); },
    gins: [{ k: 'jet', x: 41, y: 48, dir: 'up', len: 4, stuff: 'acid' }, { k: 'jet', x: 53, y: 48, dir: 'up', len: 4, stuff: 'acid', ph: 0.5 }] },
  tanners_5: { why: 'hold: the drying lofts: an acolyte reads on the gallery before his box and one of the dead is under him among the hides, with a lantern coming up behind', foes: [['bloodacolyte', 22, 13], ['plaguedead', 18, 23], ['watchman', 32, 23]] },
  tanners_6: { why: 'cross: the Dye Culvert: the bone witch on her dock with a lantern to see him by, the first gutspool past the cellar stair, then the three channels with a drain spitting on each bank between them; or over them by the dyers\' gantry from stair to stair, where the drains come up through the gaps, an acolyte holds the near end and a lantern the far one',
    foes: [['bonewitch', 138, 20], ['gutspool', 90, 23], ['plaguedead', 84, 23], ['bloodacolyte', 68, 18], ['watchman', 47, 18], ['watchman', 130, 20]],
    grid: (r, K) => { K.plat(44, 52, 18, 'timber').plat(56, 62, 18, 'timber').plat(66, 74, 18, 'timber').ent('chest', 59, 18, { item: 'gold', id: r.id }); },
    gins: [{ k: 'jet', x: 54, y: 23, dir: 'up', len: 7, stuff: 'acid' }, { k: 'jet', x: 64, y: 23, dir: 'up', len: 7, stuff: 'acid', ph: 0.45 }] },
  tanners_3: { why: 'rest: the currier\'s shop, between a hatch and a trap: nobody has had the time to lock it', calm: 1, foes: [] },
  tanners_g: { why: 'rest: the font at the culvert\'s end', calm: 1, foes: [] },
  tanners_8: { why: 'hold: the lime yard: a dead man on the one dry bank between two pits of lime, and on the kiln\'s warm side the ironsting, between him and the burners\' box, with an acolyte in the stair\'s shadow to throw over it', foes: [['ironsting', 24, 23], ['plaguedead', 47, 23], ['bloodacolyte', 33, 23]] },
  tanners_7: { why: 'climb: the bark mill: the bone witch up on the bark loft with what the miller kept, sending her skulls down the length of the floor; a lantern right under her; and a garrotter behind the stair that goes up to her', foes: [['bonewitch', 23, 14], ['garrotter', 38, 23], ['watchman', 21, 23]] },
  tanners_9: { why: 'ride: the Woad Pits: over the kerbs and lids where the heron fishes; or along the dyers\' racks, past the acolyte and over the lanterns, on two frames, the one dipping in the liquor and the other hauled up to drip, to the handlers\' box over the west kerb',
    foes: [['bloodacolyte', 48, 12], ['watchman', 48, 18], ['gutspool', 73, 18], ['watchman', 67, 18]],
    grid: (r, K) => { K.plat(46, 57, 12, 'chain').plat(29, 34, 12, 'chain').plat(7, 17, 12, 'chain'); thing(r, 'chest', 9, 12, 1); },
    gins: [{ k: 'lift', x: 39, y: 12, w: 3, dx: 0, dy: 5.5, hold: 44 }, { k: 'lift', x: 22, y: 12, w: 3, dx: 0, dy: -5, hold: 44, ph: 0.4 }, { k: 'jet', x: 93, y: 18, dir: 'up', len: 4, stuff: 'acid' }] },
  tanners_a: { why: 'hold: the dyers\' cellar: over the plinths of its piers, past two furnaces that spit when they are fed: a lantern between the coppers, the witch beyond them throwing past one who has not got up yet', foes: [['watchman', 22, 23], ['bonewitch', 38, 23], ['plaguedead', 33, 23]],
    grid: (r, K) => { K.solid(24, 21, 26, 22).solid(54, 21, 55, 22); if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'jet', x: 19, y: 23, dir: 'up', len: 4, stuff: 'fire' }, { k: 'jet', x: 29, y: 23, dir: 'up', len: 4, stuff: 'fire', ph: 0.5 }] },
  tanners_h: { why: 'rest: the wayring by the Dukes\' gate', calm: 1, foes: [] },
  tanners_c: { why: 'climb: the Watch\'s own back stair, when the Provost is dead: a garrotter under the lower flight, a lantern on the landing over it', foes: [['garrotter', 20, 48], ['watchman', 23, 23]] },
  tanners_l: { why: 'rest: the still nobody told the Watch of', calm: 1, foes: [] },
  tanners_j: { why: 'rest: the vats that were walled up', calm: 1, foes: [] },
  tanners_k: { why: 'rest: arms the Watch held back', calm: 1, foes: [] },
  tanners_b: { why: 'the calm before the lord', calm: 1, foes: [] },
  tanners_e: { why: 'rest: the Provost\'s strongroom', calm: 1, foes: [] },
  tanners_i: { why: 'rest: the font before the Provost', calm: 1, foes: [] },
  tanners_d: { why: 'the Lantern Provost', calm: 1, foes: [] },
};

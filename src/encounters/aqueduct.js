// The Drowned Aqueduct: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its machines are the waterwheel, whose buckets carry him (`wheel`), and the raft (`lift` with `raft`): one wheel over the settling sill in the hub, two
// between the arcade's tiers, one up the Overflow Shaft, the mill's own; and in the Great Cistern a raft to the wheel and the wheel to the pier's head.
// Nothing is borrowed. Crabs, toads and bats in the dry; then the drowned who hold the bridges, spear before and net behind; eels in the damp air of the shafts.
const put = (r, type, x, y, far) => { const e = r.ents.find((q) => q.type === type && !q.glint && !(q.o && q.o.glint)); if (e) { e.x = x * 16 + 8; e.y = y * 16; if (far) e.far = true; } };   // a dry chest set in another place (never the swimmers'); far: only a ride comes there
// what is left standing in a channel: its steps gone, stones [x0, x1] in it, and the water between them only
const stones = (r, K, ends, spans, y = 23) => { const S = [...ends.map((x) => [x, x]), ...spans]; for (const [a, b] of S) K.solid(a, y, b, y); r.liquids = r.liquids.flatMap((l) => { if (y < l.y0 || y > l.y1) return [l]; let L = [{ ...l, steps: 0 }]; for (const [a, b] of S) L = L.flatMap((q) => (b < q.x0 || a > q.x1 ? [q] : [{ ...q, x1: a - 1 }, { ...q, x0: b + 1 }].filter((p) => p.x1 >= p.x0))); return L; }); return K; };
export default {
  aqueduct_2w: { why: 'hunt: the inlet passage, its grate half up: a sluice crab, the first, sidling on the wet flags, and a bat over the grate', foes: [['sluicecrab', 27, 23, { after: 'procession_38' }], ['duskbat', 37, 2, { after: 'procession_38' }], ['sluicecrab', 54, 23, { after: 'procession_38' }]] },
  aqueduct_2x: { why: 'rest: the header tank, a font by the channel', calm: 1, foes: [] },
  aqueduct_2y: { why: 'ride: down round the great basin to the cellar, where a wheel turns over the settling sill and lifts him to the shelf under the basin\'s lip; a crab keeps the sill\'s edge, the drowned the east stair',
    foes: [['gillwretch', 57, 23], ['merrow', 60, 23], ['duskbat', 17, 31], ['sluicecrab', 24, 48], ['gillwretch', 73, 48]],
    grid: (r, K) => { K.plat(29, 32, 31, 'stone').ent('chest', 30, 31, { item: 'gold', id: r.id + ':wheel', far: true }); }, gins: [{ k: 'wheel', x: 37, y: 36.5, r: 6.3, n: 4, w: 3, T: 800 }] },
  aqueduct_32: { why: 'cross: from stone to stone before the fall and the lion\'s basin, a bat in the vault over the first, and between the two waters a lashtongue with the reach of either; a crab on the boards has the chest', foes: [['duskbat', 28, 2], ['lashtoad', 49, 23], ['sluicecrab', 50, 17]],
    grid: (r, K) => { stones(r, K, [19, 36], [[24, 25], [30, 31]]); stones(r, K, [56, 65], [[60, 61]]); } },
  aqueduct_2z: { why: 'cross: the arcade by its deck, two crowns of it fallen in over the channel, or by the walk on the upper arches; where the great arches stand two wheels turn between the one and the other, and a fall is only to the floor below. Spears hold either lip, a net the walk over them; the rat king is up on the arches',
    foes: [['merrow', 44, 15], ['gillwretch', 79, 7], ['merrow', 83, 15], ['duskbat', 90, 2], ['merrow', 103, 7], ['duskbat', 114, 2], ['ratking', 48, 7]],
    grid: (r, K) => { K.air(15, 15, 18, 16).air(146, 15, 149, 16); if (r.scen) r.scen.gins = 1; }, gins: [{ k: 'wheel', x: 55, y: 11, r: 4.5, n: 4, w: 3, T: 640 }, { k: 'wheel', x: 71, y: 11, r: 4.5, n: 4, w: 3, T: 640, dir: -1, ph: 0.12 }] },
  aqueduct_35: { why: 'rest: the west inlet, a painter come to draw the culvert\'s mouth', calm: 1, foes: [] },
  aqueduct_30: { why: 'dodge: a cistern octopus on the vault over the weir, arms down across the step, alone', foes: [['cistocto', 25, 2]] },
  aqueduct_31: { why: 'hold: under the shut sluice by the pit, a crab on the near walk; on the far one a merrow at the lion\'s channel, that is crossed by the one stone in it, under a bat', foes: [['sluicecrab', 26, 20], ['merrow', 61, 20], ['duskbat', 66, 2]],
    grid: (r, K) => { stones(r, K, [64, 73], [[68, 69]], 20); } },
  aqueduct_3a: { why: 'choose: the lock: over neither pound but under its wall, for one who can breathe there; an octopus hangs over the pound where he would go in, a bat over the one where he would come up', foes: [['cistocto', 29, 2], ['duskbat', 49, 2]] },
  aqueduct_37: { why: 'ride: the fallen span: stone, raft, stone, with the great wheel turning over the raft to lift him to the pier\'s head and its chest; two to break through on this side of the water, and on the other the bosun\'s watch, waiting for him to land; a screecher hangs under the arch',
    foes: [['merrow', 37, 23], ['duskbat', 43, 2], ['gillwretch', 46, 23], ['bosun', 83, 23], ['merrow', 88, 23], ['merrow', 101, 40], ['screecher', 18, 44]],
    grid: (r, K) => { K.air(63, 25, 65, 32).plat(45, 53, 13, 'stone'); put(r, 'chest', 47, 13, 1); if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'lift', raft: 1, x: 59, y: 25.8, w: 3, dx: 8, dy: 0, sp: 0.8 }, { k: 'wheel', x: 64, y: 17, r: 7, n: 4, w: 3, T: 860, dir: -1 }] },
  aqueduct_39: { why: 'choose: a well full to the crane\'s landing: down into it, or back; an octopus on the vault by the way in, and an eel swimming the air over the water: a stepping stone, for a heel, to the shelf on the far wall', foes: [['stormeel', 13, 19], ['cistocto', 25, 2]],
    grid: (r, K) => { K.plat(1, 5, 16, 'stone').ent('chest', 3, 16, { item: 'gold', id: r.id + ':shelf', far: true }); } },
  aqueduct_33: { why: 'dodge: a low room of pipes with an octopus on them, and a lamprey on the cracked slab over the chest', foes: [['cistocto', 16, 7], ['lamprey', 27, 19]] },
  aqueduct_34: { why: 'ride: up through the overflow: a net on the lowest landing, and from the middle floor the stair with a spear at its head, or the wheel in the west bay that sets him down behind him; eels cross the fall',
    foes: [['gillwretch', 5, 73], ['stormeel', 29, 55], ['gillwretch', 18, 40], ['stormeel', 29, 24], ['merrow', 14, 26]],
    gins: [{ k: 'wheel', x: 8, y: 32, r: 5.5, n: 4, w: 3, T: 760, dir: -1 }] },
  aqueduct_36: { why: 'hold: the eel weir: a bell hermit in the cut, shut up in its bell till he is past it', foes: [] },
  aqueduct_3b: { why: 'hold: the barnacle knight at his watch by the engine, with the foot of the stair behind him; a tide priest on the landing over his head', foes: [['tidepriest', 17, 36], ['barnacleknight', 22, 48]] },
  aqueduct_38: { why: 'ride: the mill still turns: over the break in the miller\'s floor under a thrown net, down round an angler\'s light at the turn of the stair to the race, and round on the buckets to the shelf in the haunch of the arch', foes: [['duskbat', 30, 2], ['gillwretch', 6, 23], ['angler', 38, 35]],
    grid: (r, K) => { K.air(18, 23, 20, 24).plat(20, 24, 31, 'timber').ent('chest', 22, 31, { item: 'gold', id: r.id + ':mill' }); }, gins: [{ k: 'wheel', skin: 'oak', x: 11.125, y: 38.25, r: 8, n: 4, w: 3, T: 864 }] },   // on the hub of the mill's own wheel and at its pace (18 pictures, six ticks each, an eighth of a turn)
  aqueduct_3e: { why: 'cross: the barrel of the culvert, under water from landing to landing, a bloated thing adrift over the place to dive and a lamprey on the shelf of the one air bell', foes: [['bloat', 28, 8], ['lamprey', 43, 11]] },
  aqueduct_3c: { why: 'climb: round the great sluice\'s chains: a net on the landing, eels in the air off either turn of the stair, and another net by the drum with the keeper\'s chest; and what lies at the foot of it all is not a puddle', foes: [['puddle', 11, 48], ['gillwretch', 12, 36], ['stormeel', 8, 25], ['stormeel', 29, 11], ['gillwretch', 10, 10]] },
  aqueduct_3d: { why: 'rest: the sluice-keeper\'s stair, the last font and the lord\'s door', calm: 1, foes: [] },
  aqueduct_be: { why: 'rest: a wayring by the lock', calm: 1, foes: [] },
  aqueduct_bf: { why: 'rest: a wayring at the culvert\'s end', calm: 1, foes: [] },
  aqueduct_bg: { why: 'rest: a font on the cistern\'s quay', calm: 1, foes: [] },
  aqueduct_bh: { why: 'rest: a font off the overflow shaft', calm: 1, foes: [] },
  aqueduct_bi: { why: 'rest: a vessel on the high ledge over the cistern', calm: 1, foes: [] },
  aqueduct_bj: { why: 'rest: a vessel behind the channel head', calm: 1, foes: [] },
  aqueduct_bk: { why: 'rest: a vessel behind the inlet\'s gate', calm: 1, foes: [] },
  aqueduct_dr: { why: 'rest: a wayring behind the settling tank', calm: 1, foes: [] },
  aqueduct_3f: { why: 'the lord\'s own ground', calm: 1, foes: [] },
  aqueduct_3g: { why: 'rest: what the lord of the water kept', calm: 1, foes: [] },
};

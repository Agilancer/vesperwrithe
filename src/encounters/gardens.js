// The Hanging Gardens: who stands in its rooms, and what moves in them (src/encounters/index.js). Their machine is the bed: a lawn on chains that goes
// toward the end he stands at. The loft teaches it over a sound floor; the Border strings two and three together; the Fountain hangs them round its
// basins; the Weeping Walk puts a wind between them, and the Clover Bed asks for one walked out, going and coming. Who is here: the garden's own (the yew that walks, the pitchers, the
// pruners with their shears), and what the open air brings (the lancers, the owls, the wind's own dead, the knights on their kites).
const top = 0;
export default {
  gardens_1: { why: 'rest: the potting loft: one bed over a sound floor, and a shelf only a man who has learned it can reach', calm: 1, foes: [], gins: [{ k: 'bed', x: 40, y: 20, w: 4, look: 'nursery' }] },
  gardens_2: { why: 'cross: the first of the beds: two of them to a lawn where a pruner works, then three more under a lancer who waits till he is out over nothing; and over the pergola, by a bed that must be walked out, to the arbour',
    foes: [['seamstress', 66, 23], ['skylancer', 84, 11], ['watchman', 104, 23]],
    gins: [{ k: 'bed', x: 24, y: 23, w: 5, look: 'lawn' }, { k: 'bed', x: 33, y: 22, w: 4, look: 'rose' }, { k: 'bed', x: 74, y: 22, w: 4, look: 'lavender' }, { k: 'bed', x: 83, y: 20, w: 4, look: 'rose', mid: 1 }, { k: 'bed', x: 92, y: 22, w: 4, look: 'lawn' }, { k: 'bed', x: 77, y: 16, w: 4, look: 'lavender' }] },
  gardens_3: { why: 'hunt: a lawn full of beasts cut in yew, and one of them is not cut: a pruner between the hedges, a pitcher sown on top of each, an owl over the break, and past them all the one that walks',
    foes: [['seamstress', 23, 23], ['pitcher', 28, 20], ['belfryowl', 42, 12], ['pitcher', 74, 20], ['treant', 86, 23]],
    gins: [{ k: 'bed', x: 38, y: 22, w: 5, look: 'lawn' }, { k: 'bed', x: 79, y: 16, w: 4, look: 'rose', mid: 1 }] },
  gardens_4: { why: 'climb: five basins on one chain: down by the gardener\'s stair past a pruner to the lawn, or basin to basin over the beds with a lancer and an owl in the air between, a pitcher drinking out of the middle basin and the herald of the storm standing in the great one',
    foes: [['pitcher', 7, 23], ['seamstress', 26, 48], ['skylancer', 92, 31], ['belfryowl', 48, 36], ['pitcher', 72, 35], ['stormherald', 76, 50], ['pitcher', 43, 73], ['watchman', 97, 73], ['windwraith', 96, 58]],
    gins: [{ k: 'bed', x: 41, y: 23, w: 5, top, look: 'lawn' }, { k: 'bed', x: 50, y: 21, w: 4, top, look: 'rose', mid: 1 }, { k: 'bed', x: 58, y: 22, w: 4, top, look: 'lavender' }, { k: 'bed', x: 82, y: 20, w: 4, top, look: 'rose' }, { k: 'bed', x: 91, y: 22, w: 4, top, look: 'lawn' },
      { k: 'bed', x: 42, y: 48, w: 4, top: 25, look: 'lavender' }, { k: 'bed', x: 50, y: 49, w: 4, top: 25, look: 'lawn' }, { k: 'bed', x: 91, y: 47, w: 4, top: 25, look: 'lawn' }, { k: 'bed', x: 98, y: 43, w: 3, top: 25, mid: 1, look: 'rose' }] },
  gardens_5: { why: 'clear: under glass, in the warm: a pitcher at the door and a pruner among the tubs; below them where the light is green, another in the staging and a thing on strings that was put here to frighten the birds; and one bed over the fallen bay to what was left on the far side of it',
    foes: [['pitcher', 16, 23], ['seamstress', 57, 23], ['pitcher', 60, 44], ['gallwing', 22, 33], ['marionette', 52, 48]],
    gins: [{ k: 'bed', x: 66, y: 22, w: 4, look: 'rose' }] },
  gardens_6: { why: 'climb: the water lift\'s shaft: ride up the side of it, or by the stair, a guard to a landing, an owl in the well, and a thing on strings where the lamp is out', foes: [['watchman', 25, 48], ['windwraith', 24, 33], ['belfryowl', 24, 82], ['marionette', 24, 73]],
    grid: (r, K) => { for (const y of [23, 48, 73]) K.plat(31, 34, y); }, gins: [{ k: 'lift', x: 31, w: 4, stops: [98, 73, 48, 23], call: 36, sp: 1.5 }] },   // (planks over the well at every landing: the lever that calls the car stands across it)
  gardens_7: { why: 'hold: pans of water slung end to end, and the hump bridge between them: the herald of the storm has the crown of it, and the wind is his',
    foes: [['stormherald', 40, 16], ['windwraith', 57, 10], ['pitcher', 43, 21]],
    gins: [{ k: 'bed', x: 15, y: 22, w: 5, top, look: 'pool' }, { k: 'bed', x: 23, y: 21, w: 4, top, look: 'pool' }, { k: 'bed', x: 55, y: 21, w: 4, top, look: 'pool' }, { k: 'bed', x: 61, y: 22, w: 4, top, look: 'pool' }] },
  gardens_8: { why: 'climb: the kite green: a knight on the high mast and a knight on the low, crossing over the gap; a pruner on the stair\'s own lawn, a lancer in the way of the beds that go up to the first winch',
    foes: [['pitcher', 33, 23], ['kiteknight', 71, 32], ['seamstress', 16, 48], ['skylancer', 50, 32], ['stormherald', 70, 58], ['kiteknight', 54, 71]],
    gins: [{ k: 'bed', x: 40, y: 22, w: 4, top, look: 'lawn' }, { k: 'bed', x: 42, y: 46, w: 4, top: 25, look: 'lavender' }, { k: 'bed', x: 51, y: 42, w: 4, top: 20, look: 'lawn', mid: 1 }, { k: 'bed', x: 59, y: 38, w: 3, top, look: 'rose' }] },
  gardens_9: { why: 'cross: willows and wind: the wind blows one way and he goes the other, a bed at a time; under the middle willow one of the yews has got up and followed him, and the wind has kept a dead man over the last gap',
    foes: [['treant', 40, 23], ['windwraith', 56, 11]],
    gins: [{ k: 'bed', x: 21, y: 23, w: 5, top, look: 'lawn' }, { k: 'bed', x: 50, y: 22, w: 4, top, look: 'lavender' }, { k: 'bed', x: 58, y: 23, w: 4, top, look: 'rose' }, { k: 'gust', x0: 13, y0: 3, x1: 66, y1: 24, v: 0.9 }] },
  gardens_a: { why: 'climb: the round house of nests: an owl who has had the best of the birds, and two of the Roof King\'s men after the eggs', foes: [['belfryowl', 60, 11], ['snatcher', 34, 23], ['snatcher', 15, 48], ['roofrunner', 62, 47, { sp: 'edge' }]] },
  gardens_b: { why: 'rest: the gardener\'s bothy', calm: 1, foes: [] },
  gardens_d: { why: 'cross: nobody to fight and nothing to stand on but beds: four of them, and the last leap goes up and is longer than a man', calm: 1, foes: [],
    gins: [{ k: 'bed', x: 20, y: 23, w: 5, top, look: 'clover' }, { k: 'bed', x: 30, y: 22, w: 4, top, look: 'clover', mid: 1 }, { k: 'bed', x: 39, y: 21, w: 4, top, look: 'clover', mid: 1 }, { k: 'bed', x: 51, y: 22, w: 5, top, look: 'clover', mid: 1 }] },
};

// The Gallowswood, west to east: the first hour of the game (src/encounters/index.js has the format). Six countries, and in each one new thing is met alone,
// then with ground, then with a partner: the dead (0, 1), thieves (2, 3), the river (4, 5), the pack (6), the barrow's dead (8), and all of it on the burnt road (9).
// Its own machine is the great cap that throws him (woods_1 teaches it, 4 and 8 use it), and the thieves' log on a rope (3, 9).
const RISE = { sp: 'earth' };   // up out of the ground as he comes
export default {
  woods_0: { why: 'cross: the first road. One crow off the stubble, one dead man, then two well apart, the second under the low bough (the Heel off his head goes up to it: the short way to the box), then the wolf under the oaks; a moth over the boughs for whoever climbs',
    foes: [['crow', 39, 18], ['walker', 57, 20, RISE], ['walker', 73, 20, RISE], ['walker', 89, 20, RISE], ['wolf', 100, 20], ['moth', 95, 7]] },
  woods_1: { why: 'climb: up the elder oaks by their limbs, or thrown up the east bole by a great cap; bats keep a beat across the breaks, a thief sits by his lamp at the top',
    foes: [['walker', 34, 45, RISE], ['mandrake', 59, 45, RISE], ['crow', 17, 30], ['vampbat', 32, 18], ['vampbat', 43, 14], ['hedgeknife', 55, 19]],
    gins: [{ k: 'bounce', x: 66.5, y: 44, w: 3, v: 7.8 }] },
  woods_2: { why: 'cross: over the Blackbrook by the broken giant, the river folk surfacing in its breaks and a light leading him wrong; a knife on the far bank',
    foes: [['bramble', 27, 17], ['grindylow', 48, 24], ['willowisp', 57, 12], ['nix', 65, 24], ['hedgeknife', 103, 20]] },
  woods_3: { why: 'dodge: the thieves\' camp: one at the fire, one on the woodpile over him, and their log on a rope swinging across the way out',
    foes: [['footpad', 31, 19], ['hedgeknife', 55, 16], ['waylayer', 47, 19]],
    gins: [{ k: 'bob', x: 61, y: 14, len: 4, arc: 31, r: 12, stuff: 'log' }] },
  woods_4: { why: 'hold: down Rootfall Hollow, and nothing stirs at the bottom but a long shell among the roots, to be walked over: the Rootmaw, asleep, and his alone. The cap at the end of his reach throws him over the lunge, or to the box in the willow; then out up the far bank under a poacher\'s bow',
    foes: [['shroom', 22, 32], ['mandrake', 29, 39], ['rootmaw', 36.5, 45], ['poacher', 66, 30]],   // the Rootmaw is the owner's favourite: he stays (tools/check_rootmaw.mjs)
    gins: [{ k: 'bounce', x: 49.5, y: 44, w: 3, v: 8.6 }] },
  woods_5: { why: 'cross: the stones of the fallen bridge, what lives under them, and one light over the long gap; the miller\'s bank is dry and has a reeve on it',
    foes: [['grindylow', 28, 24], ['nix', 40.5, 24], ['willowisp', 52, 12], ['weirwarden', 61, 24], ['grindylow', 86, 24], ['willowisp', 82, 11]] },
  woods_6: { why: 'hunt: the hanging tree. The pack\'s eldest lies along the limb till he is under it, her whelp on the hill cuts him off, and the howler stands on the brow',
    foes: [['lycan', 16, 13, { opt: { perch: { range: 56 } } }], ['lycanwhelp', 37, 14], ['moonhowler', 39, 19]] },
  woods_lookout: { why: 'climb: the hunter\'s platforms over the crowns, with the bats that roost there and a harpy at the far end; the Woodwraith hangs by the box, over the stand that leads to it',
    foes: [['vampbat', 40, 13], ['harpy', 39, 5], ['vampbat', 47, 8], ['woodwraith', 26, 8]] },
  woods_7: { why: 'rest: the crossroads, the gibbet and the bell that does not ring', calm: 1, foes: [] },
  woods_8: { why: 'choose: the high road through four crowns over the ford, with the bats, or down the yew to the barrow\'s dead and the howler who keeps the water',
    foes: [['vampbat', 47, 13], ['vampbat', 72, 13], ['harpy', 90, 17], ['mireghoul', 33, 45, RISE], ['lankghast', 46, 45, RISE], ['moonhowler', 66, 45, { lv: 2 }], ['lycan', 88, 43], ['rootgnawer', 81, 45, RISE]],
    gins: [{ k: 'bounce', x: 77.5, y: 44, w: 3, v: 10.6 }] },
  woods_9: { why: 'hold: the burnt road: over the channel on what the burners left, lights at the height of a jump, then a cutpurse on the bank with his back to the way out',
    foes: [['wolf', 18, 19], ['grindylow', 54, 24], ['willowisp', 45, 12], ['weirwarden', 62.5, 24], ['nix', 71.5, 24], ['footpad', 102, 19]] },
  woods_end: { why: 'hold: the toll bar. The thieves close the road before and behind; after them, only their lookout is left, and one that they hanged here, still walking the air by the road', foes: [['gallowshade', 28, 17], ['footpad', 40, 17], ['waylayer', 54, 20]] },
  woods_sett: { why: 'rest: a dry hole and what was hidden in it', calm: 1, foes: [] },
  woods_crypt: { why: 'rest: the barrow\'s chamber', calm: 1, foes: [] },
};

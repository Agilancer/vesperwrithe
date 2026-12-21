# The coats

What every piece of body armour looks like on Lord Straker (`src/coat.js`, `src/coatfx.js`), and how to add to them.
His own shape never changes: a coat only repaints the pixels of his coat's ramp, its gold and its lining, by where each
lies on the cloth (the cloth map baked beside the hero).

## How a coat is made

A look is built from the piece itself (`parts` in `src/kit.js`) in four layers, bottom to top:

1. **Shape**: the construction. Twenty of them: the first forging's ten (jack, mail, brig, cuirass, scale, lamellar, robe,
   coat of plates, harness, tabard), the two the road began with (the Ossuary Hauberk's ribs, the Moonsteel Harness) and
   the second forging's eight (greatcoat, duster, doublet, cassock, brocade, pelisse, splint, dalmatic). A shape is a
   few bold forms, each at least two pixels of the cloth, never a texture laid everywhere.
2. **Detail**: one more thing it carries. Fifteen: plain, belt, cross, studs, sash, pauldrons, fauld, and collar, cape,
   facing, frogging, slashes, fur, gorget, badge.
3. **Tier**: how much is made of it.

   | tier | what it gets |
   |---|---|
   | 0-2 | nothing gilt: the hem is the cloth turned up, dark with the road; horn buttons, iron fittings; a mend at 0-1 |
   | 3-4 | the painter's braid and buttons in the trim's metal |
   | 5-8 | a border in the trim's cloth, a lining that shows as the skirts fly, piped plate, cuffs from 7 |
   | 9-11 | a collar, figured cloth (sprigs), a dagged, scalloped or doubled hem from 10, a faced front from 11 |
   | 12-14 | a touch of its theme (the hem's edge takes its light, a mote now and then) |
   | 15-17 | the whole show: a living cloth, a glow on the ink beside what is alight, motes, a pool at his feet, a trail |

   A **relic** carries a stone at the throat and a second line of braid at any depth, and a touch of its theme.
4. **Light**: the painter's steps are kept. A pattern only moves a pixel a step up or down its ramp. `keyOf` wears each
   ramp at the exposure that reads on dark stone without outshining his face (a dark ramp a step up, bright steel as
   cloth a step down); where a dark ramp runs out under the painter's crest the moon finishes it (silver on the
   shoulder and lapel); a pale plate gets no ridge of light and never its last step.

## Sets

A coat with `set` wears its set's livery (`LIVERY` in `src/kit.js`): `cloth` as its own colour, `second` for border,
cuffs and lining, `metal` for braid and studs. From tier 6 a set's breastplate (cuirass, splint) is the set's metal over
skirts of its cloth. The set's `mark` is worked on the near skirt (`MARKS`), each set finishes its hem its own way
(`SET_HEM`), does one living thing at its best (`SET_THEME`, from tier 13) and sheds the livery's `air`.

## Living looks

`THEMES` in `src/coat.js` (the cloth) and `COAT_MOTES` in `src/coatfx.js` (the air): sun, stars, halo, ember, candle,
gravefire, forge, smoke, shroud, moon, tide, rose, storm, polish, flake, bell, and frost, blood, thorn, hex, aurora,
feather, eclipse, bone, dust. Sixteen phases at most; each reads in two or three flat tones. A coat's metal picks its
theme (`THEME_OF`), a set's its set's, and a piece may name its own (`sign` on the piece: the six signed coats of the
second forging, `SIGNED_COATS` in `src/kit.js`). To add one: a line in `THEMES`, its words in `THEME_WORDS`, its motes in
`COAT_MOTES`.

## Icons and sheets

A coat's icon is the coat itself in little (`COAT_CUT` in `tools/art/packs/kit.mjs`): a small coat cut with the same
cloth map and painted by the piece's own look, so an icon never drifts from the coat. Bake with
`node tools/bake_packs.mjs kit`.

`node tools/outfit_sheets.mjs <out dir> coats [<checkout of the old revision>]` writes, at 1x and 4x: old beside new over
the Grand Entrance and the Library, the second forging, a dozen coats through the movement set (both facings), every
living look through its phases, each set in tier order, and `coats_list.txt`. `node tools/check_kit.mjs` must report 0
faults.

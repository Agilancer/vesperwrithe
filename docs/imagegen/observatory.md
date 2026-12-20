# the Frozen Observatory: the wing to paint (paste after 00_style_and_rules.md)

Frozen Observatory (key `observatory`, castle area 16, sphere 5; Bat Wing) — Tier M, 170 pieces.

Paint the groups in this order: surfaces, ledges, parallax, large background objects (bgobj), large showpieces, scenery, extras. The counts are in each heading. Where a list gives fewer ideas than the count, invent more in the same spirit; where it says "(no: ...)", skip that idea. Ignore names in backticks that point at files: they are notes for the programmer.

## What it is
The castle's observatory at the top of a tower, reached by a high hatch from the Long Library and a false wall from the Clockwork
Tower. The astronomer looked for the dark between the stars until it looked back (the Starless Seer, its boss: a hooded nothing
with one star left in it, under a turning armillary; do not draw it) and the cold came in: ICE sheathes the stone, ICICLES fringe
every edge, HOAR FROST feathers the panelling, snow has drifted through the dome's shutter slot, brass instruments are locked in
ice. Star charts painted deep blue with gold stars flake off the walls; the meridian line, a brass strip, runs across the floor.
Light: the moon and stars through the slot, upper right, cold and blue; no warmth but a last brazier gone to ash. Not the Mages' Rise
(wards), not the Stacks (books), not the Clockwork Tower (gears): this is ICE, BRASS INSTRUMENTS and STAR CHARTS.

## Palette (ENV / ZOMBIE / HERO only) and outline
Ice `ENV.ice` (deep sea-blue cores, moon-teal faces); frost and snow `ENV.moon`, `ENV.ice` 5..6, `ENV.marble` 6..7 sparingly; night
sky `ENV.sky`; stone `ENV.stone`; brass dulled under frost `ENV.bronze` 2..5, `ENV.gold` 1..3 (small); oak `ENV.wood`; star-chart blue
`ENV.glass` 0..2 with `ENV.gold` 3 stars (in clusters of 1..2 px stars as a deliberate pattern, not noise); paper `ZOMBIE.bone`.
Outline ink `ENV.ice[0]`.

### The colour ramps, dark to light (use only these; a number after a ramp's name in the text means its step, counted from 0)
- **ENV.ice**: #0A1430 #122A52 #1C4874 #2E6C94 #5296B4 #8CC4D2 #CCEEEE
- **ENV.moon**: #8F93A8 #C9CBC4 #ECEBD2 #FFFBE6
- **ENV.marble**: #16152A #25253E #393A56 #525670 #6F758C #9198AA #B8BEC8 #DFE1DC
- **ENV.sky**: #04030C #080818 #0D0E28 #14173A #1C224E #283264 #38467C #4F6094
- **ENV.stone**: #0D0B18 #17152A #24223F #353558 #4C4F76 #6A7095 #8F98B5 #B9C4D6
- **ENV.bronze**: #150B12 #2B1919 #48291C #6B4421 #8F662A #B58D3E #DCBF6C
- **ENV.gold**: #3B2010 #6E4312 #A8721C #D9A633 #F7D868 #FFF6C4
- **ENV.wood**: #170D10 #2B1814 #45271A #653C22 #8A5A30 #B3824A
- **ENV.glass**: #0C1030 #16215A #24408C #3D6CC0 #74A8E8 #C2E2FF
- **ZOMBIE.bone**: #4A4258 #857C8C #C2BAB4 #EFE8D6
- **ENV.iron**: #090A14 #141828 #232A40 #3A4560 #5D6C88 #93A3B8

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **ice-sheathed ashlar**: stone in 8 px courses under a glassy ice skin with runs and an icicle fringe at a course;
(2) **star-chart plaster**: deep blue painted with constellation lines and gold stars, flaking (128); (3) **rime-feathered oak**:
panelling grown with hoar-frost feathers; (4) **frozen fall**: blue ice columns where water froze down a wall; (5) **meridian wall**:
a graduated brass arc set in stone with degree ticks; (6) **frost-fern plaster**: frost flowers spreading over plaster; (7)
**snow-packed rubble**: a broken wall packed with snow; (8) **instrument cabinet wall**: glazed brass-bound cabinets, frost on the
glass; (9) **shutter-slot wall**: the dome's iron shutter plates with ribs and the slot's edge; (10) **chart-paper wall**: pinned
charts and calculations, curling, frosted; (11) **ice-split stone**: masonry split by ice wedges. Floors (the ground in section):
(12) the meridian floor: a brass strip in stone; (13) a snow drift over flags; (14) clear ice with trapped bubbles over stone;
(15) frozen boards cracked; (16) hoar frost on slate; (17) the dome track's iron grating with snow; (18) a frost-cracked mosaic of
a zodiac ring (128); (19) packed snow and ice in a stairwell. Ceilings: (20) dome ribs with the shutter slot and stars; (21) a
painted vault of constellations, cracked and frosted; (22) icicle-hung timber; (23) a frosted glass oculus; (24) iron dome-track
rollers; (25) an ice-glazed stone vault.

## Ledges (paint each as described in the rules: a 96 px run and a 16 px piece) (18: about 13 held up, 5 on chains; chains `ENV.iron`)
An ice-glazed stone cornice with icicles that hang BELOW only as a short fringe set back from the edge (never like spikes under a
ledge: keep them blunt and few, or behind); a telescope pier top; a gallery round the dome on brackets; a book-less chart shelf;
an instrument cabinet top; a frozen balcony; a dome-track walkway; a stair landing; a frozen beam; a snow-capped wall top; a
meridian bench; a slab of ice frozen to a wall (flat-topped); a window seat. On chains: an observing chair's platform (a real
observing chair on chains); a hung star-globe ring; a chained catwalk to the eyepiece; a lens-lift platform; a lamp gantry.

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: the dome interior with its slot open; a gallery of instrument cabinets; the chart room; the transit room with its meridian
slit; a library of star atlases frozen (spines only as frosted bands, not the Stacks'); a frozen stair tower; the computing room
with desks; an ice cave where a room was; the armillary hall; the lens-grinding shop; the clock room (cold); a snow-filled corridor.
Silhouettes: the observatory dome and towers against a star field; the aurora-free winter sky with a huge moon; telescope tubes
against the stars; icicle-hung battlements; the castle's spire across a gulf; frozen weather vanes; a comet with a dithered tail;
snow clouds.

## Large background objects (13, monumental)
1 the great equatorial telescope on its pier with its counterweights (frozen); 2 a grand orrery with its arms locked in ice; 3 the
dome's open shutter slot with the moon; 4 a frozen waterfall where the cistern burst; 5 a giant armillary sphere (side-on rings as
bands, not top-down ellipses) on its stand; 6 the transit instrument in its slit; 7 a mural quadrant on the meridian wall; 8 a star
globe in its horizon ring; 9 an ice-encased TIME BELL in its frame (the bell device); 10 a snow-buried stair to the dome; 11 a
frozen astronomical clock face; 12 a collapsed section of the dome; 13 an ice pillar with an instrument frozen inside.

## Large showpieces (9)
1 a transit telescope on its piers; 2 the astronomer's frozen desk with charts, an ink pot and a lamp gone cold; 3 an observing
chair (a tall wheeled chair on a rack); 4 a clepsydra (water clock) burst by ice; 5 a sextant on a stand; 6 a cold brazier gone to ash
with a kettle frozen on it; 7 a star globe on a stand; 8 a lens-grinding lathe; 9 a frozen pendulum astronomical regulator in a tall
case.

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: frozen chart rolls in a basket; a frosted chair; a footstool; a small refractor on a tripod; a celestial globe on a low stand;
a frozen ink stand; a snow heap; ice blocks; a frozen water butt; a lens case; a brass dial on a pillar; a sundial frozen; a lantern
(cold); a bench with instruments; a book-less star atlas on a stand; a frozen kettle; a bucket of ice; a brazier of ash; a cracked
urn of frost (not the deco's frostUrn); a toppled stool; a frozen cat? (no animals); a coal-scuttle of ice; a crate of lenses; a
plumb-line stand; a wind gauge; a barometer stand; a snow-covered trunk; a frozen rope coil; a small ice pillar; an ice-split chest;
a tripod of a theodolite; a cold stove. Wall: a frozen star chart (not the deco's: a planisphere); a brass wall dial; an iron lamp
bracket (cold or with a weak flame, flames flagged); a thermometer frozen; a frosted mirror? (no: the Mirrors); a pinned calculation;
a wind dial; a hung quadrant; a shelf of frosted bottles? (no: the Lab: a shelf of lens boxes); a bell pull frozen; a window with
frost ferns; a hook with a frozen cloak. Ceil: icicle clusters on a beam (blunt, few); a hung lamp frozen; a hung planisphere ring; a
pulley with a frozen rope; a hung sphere (not the deco's). Front: snow drifts, ice shards (dull), a lens (dull), frozen papers,
a chunk of ice.

## Extras (23)
Decals (~10): frost ferns; ice runs; rime patches; snowfall drift; a crack with ice in it; condensation freeze; a wind-scoured
streak; a frozen spill; a star-chart flake; a meltwater stain. Trims (~6): an ice-glazed doorway frame round a 72 x 42 opening (frame
only); a graduated brass string course; an icicle fringe length (short, blunt, against a wall); a dome rib end; a frosted cornice; a
meridian floor strip end. Columns (~5): an ice-sheathed column; a telescope pier; a frozen iron column with a brass band; an ice
pillar; a stone column with a frozen bell capital up to 130. Lights (2..3): an astronomer's shaded lamp on a bracket (flames); a
cold brazier cradle with embers (flames, dim); a lantern frozen to a hook.

## Scale (px)
Telescope tubes 80..200 long (large/bgobj); observing chair 70..100; desk top 34..38; globe 20..30 on a stand to 40; sextant stand
40..50; icicles 6..20 (blunt); snow drifts 8..24; doorway 72 x 42; dome 300+ (bgobj).

## Do not repeat
The existing deco of `tools/art/deco/observatory.mjs` (rime, icicles, armillary, refractor, frostUrn, quadrant, chair, books, lectern,
brazier, lenses, butt, starChart, phases, zodiac, shelf, oculus, glassTube, icicleCluster, planets, starLantern, hangSphere, drift,
iceShards: new designs only); the Stacks' books and globes as shelving; the Mages' Rise's wards; the Clockwork Tower's gears; the
Chapel's painted ribbed vault; the generic `assets/collections/observatory*`.

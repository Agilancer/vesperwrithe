# Area brief: Gallery of Mirrors (key `mirrors`, castle area 13, sphere 4; Shade Step; boss the Reflection) — Tier M, 170 pieces
Library `tools/art/mirrors/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the CASTLE rules: 8 px courses where masonry, the bell device),
then this.

## What it is
A long state gallery of the castle walled in MIRRORS, reached over a crumbling bridge from the Menagerie (its floor falls away in
places) and by an iron seal from the Foundry. Silvered glass in bays between pilasters, foxed and clouded with age, cracked in stars;
a mirror maze of partitions; mirrors veiled in black crape for a death no one mourned; smoked-glass mosaics; black lacquer and SILVER
leaf (not gilt); etched Venetian borders; cold candle flames multiplied a hundred times. The Reflection is its boss (do not draw
it). The rule of this place: a mirror shows a DIM, INVERTED, COOLER ghost of the room (a darker band, the shapes flipped), never
the hero and never a bright copy. Moonlight upper right through tall windows; candle flames only where `flames` are flagged.
Not the Keep (gilt, oxblood, oak) and not Dukes' Row (gilt and plum): this wing is SILVER, BLACK and GLASS.

## Palette (ENV / ZOMBIE / HERO only) and outline
Mirror glass `ENV.glass` 0..3 with `ENV.mist`, its silvered sheen `ENV.moon` / `HERO.steel` 3..4 in thin diagonal glints, foxing
`ZOMBIE.helm` 1..2 spots in clusters; silver leaf `HERO.steel`; black lacquer `ENV.deep`, `HERO.iron`; velvet `ENV.glassV` 0..2
(violet-black); crape `ENV.deep`, `ZOMBIE.hair`; smoked glass `ENV.sky`; stone `ENV.stone`. Keep gold almost absent (a tarnished
`ENV.gold` 1 at most). Outline ink `ENV.deep[0]`.

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **silvered bay wall**: mirror panels between silver-leaf pilasters, each showing a dim inverted ghost band and foxing
(128); (2) **star-cracked mirrors**: radial cracks from impact points, shards offset by a pixel of dark; (3) **smoked-glass mosaic**:
small mirror tiles at slightly different values; (4) **black lacquer with silver mouldings**; (5) **mirror-maze partitions**: framed
glass panels in a row with joints and their reflections; (6) **etched Venetian borders**: clear glass with etched floral borders on
a dark mirror; (7) **veiled mirrors**: black crape hung over mirrors in folds; (8) **foxed antique glass**: heavy mercury foxing and
a lost-silver patch showing the backing boards; (9) **silver-studded black velvet**; (10) **tarnished silver-leaf boiserie** (silver
gone grey-black in the hollows); (11) **broken gallery wall**: mirror frames with the glass gone showing lath and stone. Floors
(the ground in section): (12) mirror-glass tiles reflecting a dim inverted band; (13) black stone with silver wire inlay lines; (14)
the crumbling bridge's exposed joists; (15) boards strewn with shattered glass (dull shards, clusters); (16) polished jet with moon
reflections; (17) a glass-block floor with light under it; (18) worn black-and-pewter strapwork; (19) crumbling masonry of the bridge.
Ceilings: (20) mirrored coffers; (21) crystal-drop festoons (drops in clusters, no single-pixel sparkles); (22) a smoked-glass lantern;
(23) a painted ceiling seen whole only in the mirrors (cracked); (24) black lacquer beams with silver bosses; (25) a collapsed
ceiling's laths.

## Ledges (18: about 13 held up, 5 on chains; chains `HERO.steel`)
A mirror cornice on silver consoles; a black lacquer shelf; the crumbling bridge's surviving deck on corbels; a balustrade top in
silvered stone; a frame top (a great mirror frame's top rail); a window seat; a pier-glass console table top; a glass-block balcony;
a maze partition's capping; a niche ledge; a fallen frame leaning as a ramp-top (flat); a bridge stub on a bracket; a cornice with
crape swags below the line. On chains: a chandelier ring platform; a hung mirror's frame (top); a chained glass shelf; a lantern
gallery; a bridge segment slung on chains.

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: the long gallery of mirror bays receding; the mirror maze; the veiled-mirror chamber; the crumbling bridge over a void; a
silvering workshop; the gallery of portraits turned to the wall (backs only: no faces); a crystal room; the smoked-glass corridor;
an antechamber of pier glasses; a black lacquer cabinet hall; a reflecting pool hall (water dark and level); the Reflection's empty
frame room. Silhouettes: tall windows with the moon and its many reflections; chandeliers in far vaults; the bridge's broken span
against a far window; frames hanging in the dark; a far dome of mirror glass; cracked glass shards in a high window; the castle seen
through a window; the gallery's colonnade.

## Large background objects (13, monumental)
1 the great mirror at the gallery's end in a silver frame, its glass star-cracked; 2 the crumbling bridge's broken arch; 3 a mirror
maze corner block; 4 a pair of pier glasses over console tables between tall windows; 5 the veiled great mirror under crape;
6 a crystal chandelier the size of a room, lowered; 7 a mirror-lined alcove with an infinity of arches; 8 the silvering workshop
front; 9 a black lacquer cabinet of curiosities; 10 a tall window with mirror shutters; 11 a mirror dome on columns; 12 a glass bell
in a silver frame (the bell device); 13 an empty frame with the Reflection's glass gone, its gilt-less silver edge cracked.

## Large showpieces (9)
1 a cheval glass on its pivoting stand; 2 the silvering table (tin foil, a mercury trough, a weighted glass on it, the tools);
3 a catoptric cabinet (a mirror box showing endless reflections); 4 a silver candle stand before a mirror (candles in cups, flames,
doubled in the glass); 5 a veiled mirror on an easel with crape; 6 a mirror on a restorer's easel with its backing boards off;
7 a section of the crumbling bridge's balustrade with a fallen baluster; 8 a crystal girandole on a console (not the deco's; flames
in cups); 9 a pier table with a cracked marble-free black top and a mirror over it.

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: hand mirrors on a table; a crate of mirror plates packed in straw; a glazier's bench; a stack of empty frames; a burnisher's
tools; a sheet of glass on a carrying frame; a crape-draped chair; a silver urn; a footstool; a music-free stand? (no); a glass
dome over silver flowers; a pedestal with a crystal ball (dull); a silver brazier (cold); a broken baluster; a fallen chandelier arm;
a rolled carpet; a screen of three mirror leaves; a black lacquer chest; a mirror on a floor stand facing the wall; a glass cutter's
board; a box of crystal drops; a silver bell on a stand (the device); a sconce fallen; a velvet bench; a candle-less silver stand;
a mirror shard pile (clusters); a cast-iron stove with a mirror tile; a stepladder; a dustsheet over a frame; a silver ewer;
a dark reflecting bowl on a stand. Wall: a convex mirror (a round, dark, banded witch-ball mirror on a wall plate); a silver
sconce with a candle in a cup (flames); a small cracked mirror; a crape bow; a lacquer plaque; a silver mask? (no: the deco's
masks); a mirror bracket shelf; a tarnished silver medallion; a picture-free silver frame; a bell pull; a glass shelf of phials?
(no: the Lab). Ceil: a crystal pendant lamp (flames); a hung mirror ball; drops on a chain; a crape festoon end; a lantern. Front:
shards (dull clusters), a fallen drop cluster, a crape fold, a baluster stump, a frame corner.

## Extras (23)
Decals (~10): crack stars (three); foxing blooms; silver loss patches; dust bloom on glass; a hand smear; crape dust; soot over a
sconce; a water stain. Trims (~6): a silver-leaf doorway frame with a mirror overdoor round a 72 x 42 opening (frame only); a mirror
cornice length; a silver bead moulding; a crape swag end; a bridge coping end; a lacquer skirting. Columns (~5): a mirror-clad
pilaster; a black lacquer column with silver rings; a twisted glass column on a stone base; a broken bridge pier; a mirror obelisk up
to 130. Lights (2..3): a silver sconce with a mirror back (flames); a hung crystal lantern (flames); a candelabrum with every candle
in a cup (flames).

## Scale (px)
Mirror bays 40..60 wide x 100..160 tall; cheval glass 64..74; console table top 30..34; candle stand 40..60; frames 20..120; glass
sheet on frame 50..70; doorway 72 x 42; gallery 288..336 tall; chandelier drop 4..6.

## Do not repeat
The existing deco of `tools/art/deco/mirrors.mjs` (frame, glass, cracks, triptych, pane, candelabra, stanchions, bust, veiled, chaise,
slashed, vase, fallen, vanity, sunburst, oval, girandole, portrait, masks, emptyFrame, swag, drops, hungMirror, chandelier, shards,
toppled); the Keep's gilt and oxblood; Dukes' Row's gilt and plum; the Chapel's stained glass; the generic `assets/collections/mirrors*`.

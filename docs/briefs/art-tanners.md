# Area brief: Tanners' Steps (key `tanners`, Phobos district, lv 4, 8 rooms; it GIVES `ph_quiet`) — Tier S, 140 pieces
Library `tools/art/tanners/` (skeleton laid: GROUPS parallax 18, surfaces 22, plats 14, bgobj 10, scenery 48, large 7, extras 21).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the PHOBOS city rules), then this.

## What it is
A steep quarter of the city where the hill climbs in terraces: lanes are flights of steps between retaining walls, and on every
terrace a tannery or a dye works. Hides soak in stone-lined pits of lime and bark liquor, are fleshed over beams, stretched on
frames and hung in louvred drying lofts; wool and cloth are boiled in copper dye boilers set in brick, and the skeins hang in
dull madder, woad, weld and undyed rows. Dye runs down every wall from the terrace above. Two Watches fight over the Steps: the
Lantern Watch (black and oxblood, broad hats, a great lantern on a crook; their Provost is the boss, in the Dye Works yard) and
the Quiet Watch (muffled, who keep to the dark; beating the Provost gives `ph_quiet`). The district's own guard wears FOREST
GREEN. Everything is SOAKED, SCRAPED, STRETCHED, DYED or STAINED. Moon upper right; warmth only in Watch lanterns and boiler fires.

## Palette (ENV / ZOMBIE / HERO only) and outline
Bark tan and wet oak `ENV.wood`, `ENV.earth`; hides and leather `ZOMBIE.fleshC`, `ZOMBIE.gambeson`, `HERO.leather`; lime and
alum crust `ZOMBIE.bone`, `ENV.limeH`; rubble `ENV.stone` / `ENV.lampstone`; dyes kept DULL and never on a walking row: madder
`ENV.carpet` 0..2 (and `ENV.carpetPool`), woad `ENV.glass` 0..2 / `ENV.pool`, weld `ZOMBIE.ragB` 2..3 / `ENV.gold` 0..1; copper
`HERO.rust` with `HERO.verdigris` only at a boiler's rim; the Lantern Watch black and oxblood `ENV.iron` darks with `ENV.carpet`
1..2; forest green `ENV.grass` 2..4 on cloth only. Outline ink `ENV.earth[0]`; selective outline on the lit side.

## Surface families it owns (22: walls 10, floors 7, ceilings 5, no stairs)
Walls: (1) **terrace retaining rubble** in rough courses with weep-holes, a dye run bleeding down from each hole; (2) **dye-splashed
lime render** with splash bands at vat height and drip curtains; (3) **drying-loft louvres**: angled open boards with dark gaps and
hides glimpsed behind; (4) **pegged hides**: stretched hides nailed flat in rows on boards, each a different shape; (5) **skein
racks**: dyed wool skeins in rows on poles (each skein a twisted hank, folds in three tones); (6) **stacked tanbark**: oak bark
slabs stacked in a wall to dry; (7) **liquor-pit wall**: a stone-lined pit side with level tide rings of tan liquor at several
heights; (8) **stepped buttress wall**: a retaining wall whose buttress tops step down with the stair (flat, side-on);
(9) **waste-pipe wall**: stoneware pipes and lead gutters threading a wall, stained where they leak; (10) **Watch-house planking**
tarred black with oxblood-painted frames and iron studs. Floors (the ground in section, top rows lit and walked): (11) stepped
flag treads in section (the masonry mass of the Steps: thick flags with worn nosings); (12) spent tanbark mulch; (13) lime-crusted
pit-side flags with a drain notch; (14) trodden clay with bark and hair; (15) duckboards over a mud gutter; (16) a dye-yard of setts
stained dull in their joints (never bright); (17) a hide-floor of flags under a skin of wet salt. Ceilings: (18) drying-loft rafters
with hides over poles; (19) skein poles under a roof; (20) the louvred roof from below; (21) a dye cellar's vault streaked by steam;
(22) Watch-house beams with lantern hooks.

## Ledges (14: about 10 held up, 4 on chains; chains `ENV.iron`)
Terrace coping with a dye-stained face; drying-loft gallery on joist ends; a pit's stone kerb on its wall; a stair landing on
stepped corbels; a louvred loft balcony on brackets; a skein-pole rack top; a fleshing-beam trestle top (the beam's upper face);
a boiler setting's brick top; a Watch-house porch roof on posts; a plank bridge over a dye culvert on stone knees. On chains: a hide
hoist cradle; a pit's lid of planks lifted on chains; a drying-pole rack; a Watch lantern gantry.

## Parallax (18: about 12 opaque, 6 silhouettes)
Opaque: terraces of tanneries stacked up the hill (flat facades, a stair between each); the Dye Works yard with boiler houses; a
row of louvred drying lofts; the Lantern Watch house; a bark-store and mill shed; skein lines across a lane; hide frames along a
terrace edge; a dye cellar interior; a lime-pit yard behind a wall; a tannery interior of pits and beams; a stepped lane of shop
fronts (curriers, cordwainers: frames, no leaves); the culvert where the dye waste runs out. Silhouettes: louvred lofts and
chimneys against the sky; terraces climbing to the castle on its crag; skeins on poles over rooftops; the Watch's lantern towers;
smoke and steam over boiler stacks; a far hillside of stairs.

## Large background objects (10, monumental)
1 the Dye Works boiler house: a row of copper boilers set in brick under a tall stack; 2 a tall louvred drying loft; 3 a horse
bark-mill (an edge-runner stone on an axle round a post, its sweep arm); 4 a terrace of three stepped houses with a flight between;
5 the Lantern Watch house with its great lantern over the door (frame only); 6 a small lime kiln; 7 a hide-stretching yard of tall
frames; 8 a cistern tower feeding the vats; 9 the Steps' gateway arch over a flight (he walks through, not past); 10 the dye-waste
culvert outfall with a stair beside it.

## Large showpieces (7)
1 a fleshing beam (a sloped log on legs) with a hide over it and the two-handled knife; 2 a row of three tanning pits in a stone
kerb with a pole-hook and a plank across; 3 a copper dye boiler in its brick setting with a firebox (flames) and a stirring paddle;
4 a tall hide-stretching frame with a hide laced into it; 5 a skein-dipping gantry with a winding reel; 6 the Lantern Watch post:
a sentry box with the great lantern on a crook and the Watch's alarm bell; 7 a currier's bench with a slicker, a stake and rolled
finished leather.

## Scenery motif pool (48: ~26 floor, ~11 wall, ~6 ceil, ~5 front)
Floor: mordant jars (alum); a pot of tan liquor with a ladle; dung and lime buckets; a lime barrow; hide bundles tied with cord;
rolls of finished leather; scraping knives in a rack; dye paddles in a tub; skein baskets; indigo cakes drying on a board; madder
roots on a rack; a stretcher-peg bin; a handcart of bark; a tan-liquor tub; a cobbler's last stand; a Watch lantern on a post;
a curfew board on a post; iron handrail posts of a flight; a hide horse (saddle-shaped stand); a quernstone for bark; a sack of
sumac leaves; a drying hurdle (slatted). Wall: hides on pegs; a dye-sample board of swatches; a Watch lantern bracket (flames);
skeins on a bracket pole; a knife-sharpening strop on a hook; a stained apron and gloves on pegs; a Watch rattle hung on a nail;
a tally slate; a forest-green pennant on a bracket; a pipe outlet spout. Ceil: hides over a hung pole; skeins on a hung pole; a
pulley hook; a hanging Watch lantern; bundled bark on a rope. Front: bark heap, lime lump, a dull dye puddle in a dish (never
bright), a cut hide offcut, a stair nosing kerb.

## Extras (21)
Decals (~10): dye runs from a weep-hole (madder; another woad); splash band; lime crust bloom; tan-liquor ring stain; scraping
marks on a flag; wet salt patch; hair clumps in a gutter (clustered, not noise); soot over a boiler door; a Watch chalk mark.
Trims (~5): a stair nosing course end; a doorway frame of oak posts with an oxblood-painted lintel (frame only, 72 x 42 opening);
a pit kerb end cap; a louvre-loft gable board; a lead gutter length with a hopper. Columns (~4): a terrace pier with weep-hole
stains; an oak post of a drying loft with peg holes; a stepped buttress column; a cast-iron handrail standard tall enough for a
lamp. Lights (2): the Lantern Watch's crook lantern on a wall bracket (flames); a boiler-house cresset (flames).

## Scale (px)
Flights: 16 px rise per tread (tile steps), handrail 34..38 over the nosing; tanning pit kerb 12..16 over the floor; fleshing beam
top 34..40; hide frame 90..110; dye boiler setting top 36..44, firebox mouth 16..20; skein dipping reel 50..70; lime barrow bed
22..26; buckets 14..18; alum jars 16..24; sentry box 90..100; ground storey 88..96, doorway 72 x 42; louvred loft 180..260.

## Do not repeat
The Undercroft's barrel staves and hoops (pits here are stone-lined; boilers are copper in brick); the Barracks' lime-wash; Bellmourn's
plastered timber-frame and rendered walls; the Rookeries' washing lines of flat sheets (skeins are twisted hanks on poles); the
Chainmarket's canvas awnings; the Woods' wattle; the Lab's glazed tile and copper plate; the generic `assets/collections/tanners*`.

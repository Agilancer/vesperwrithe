# Area brief: The Bone Yards (key `boneyards`, Phobos district, lv 3, 10 rooms; it GIVES `ph_charnel`) — Tier M, 170 pieces
Library `tools/art/boneyards/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the PHOBOS city rules), then this.

## What it is
The city's great burial ground: rows on rows of the dead under turf and clay, walled in KNAPPED FLINT, with flint mortuary chapels,
charnel houses, a columbarium of the ASHWARDENS' urns (they burn those the yards will not hold), pyre houses with tall chimneys,
lych-gates, grave-robbers' watch-houses, mausoleums of the rich whose roofs are ledges, and ancient yews propped on crutches. The
Lantern Watch keeps the rows: their Row Warden (oxblood coat and hood, a grave-digger's spade, the Watch's lantern on a crook whose
grave light calls the dead up) is the boss; do not draw him. The dead claw up out of the EARTH (never out of stone). Not the castle's
Ossuary (underground bone architecture): this is OPEN-AIR, EARTH, FLINT, YEW, ASH and LIME. Moonlight upper right; warmth only in
Watch lanterns and a pyre's embers.

## Palette (ENV / ZOMBIE / HERO only) and outline
Flint nodules `ENV.deep`, `ENV.stone` 0..3 with glassy grey-blue faces and a small `ENV.stone` 5..6 conchoidal gleam (clusters of 2..3
px, never single pixels); flint's white cortex rind `ZOMBIE.bone` 2..3; freestone dressings and lime mortar `ENV.limeH`,
`ZOMBIE.bone`; grave clay and earth `ENV.earth`, `ZOMBIE.dirt`; turf `ENV.grass` 1..3; yew needles `ENV.leaf`, `ENV.grass` 0..2, yew
bark `ZOMBIE.rust` / `ENV.wood`; pyre ash `ZOMBIE.fleshB` (ash with a violet cast; paler than the Cinder's coal dust); slate ledger
stones `ENV.stone` / `ENV.iron`; the Watch's oxblood `ENV.carpet` 0..2 on cloth only. Outline ink `ENV.earth[0]`.

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **coursed knapped flint**: split nodules showing dark glassy faces in rough courses; (2) **flushwork chequer**: squares
of knapped flint and pale freestone; (3) **galleted flint**: flint set in wide lime joints pressed full of small flint chips; (4)
**mural ledger tablets**: lettered slate and freestone tablets set in a wall in rows (letters illegible); (5) **columbarium**: rows
of square urn niches, each with an urn or a lettered plate; (6) **grave-earth cutaway**: strata of turf, clay, stones and the boards
of an old coffin, roots (the earth the dead claw through); (7) **old yew mass**: dense dark needle sprays with a red-brown trunk
showing; (8) **lych-gate framing**: oak posts and carved arch-braces with a shingled pent; (9) **memento mori frieze**: a carved band
of hourglass, spade, bell and bone motifs over a plain wall; (10) **pyre-house wall**: brick-dressed flint blackened by smoke, rake
marks of ash; (11) **kerbed terrace wall**: a stepped wall built of old grave kerbs and broken headstones. Floors (the ground in
section, top rows lit): (12) grave rows: a turf skin over raw clay with spade cuts; (13) fresh-dug clay with clods; (14) the pyre
bed: fired clay slabs under bone-pale ash with charcoal; (15) a gravel walk with a flint kerb; (16) slate ledger stones in the floor,
worn; (17) duckboards over grave mud; (18) yew-needle litter over roots; (19) sunken grave hollows in turf. Ceilings: (20) the
lych-gate roof from below (rafters and stone slates); (21) the charnel vault, smoke-stained; (22) the mortuary chapel's boarded
wagon roof; (23) the slab ceiling of a crypt mouth; (24) a yew canopy from below; (25) a pyre-house smoke hood.

## Ledges (18: about 13 held up, 5 on chains; chains `ENV.iron`)
A mausoleum's stone roof with an acroterion at the ends; a table tomb's top; the lych-gate tie-beam; flint wall coping; a columbarium
shelf; a grave-kerb terrace; a bier platform; a charnel-loft gallery on joists; a propped yew limb on its crutch post; an ash-pit
grate walk; a flint buttress offset; a watch-house porch; a ledger-slab step-out on corbels. On chains: a coffin-lowering cradle; a
Watch lantern gantry; a bell-frame platform; a hung bier; a pyre-house hoist board.

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: rows of graves receding in tiers (flat bands of headboards and mounds); the charnel houses' flint fronts; the ash yard with
pyre houses; the yew walk; the mausoleum terrace; the city wall beyond with its towers; the flint mortuary chapel; the columbarium
gallery; the grave-diggers' sheds and spoil; the watch-house row; the dead-house; a flushwork boundary wall with a lych-gate; a pyre
house interior; a charnel interior of shelves of coffins. Silhouettes: yews against the moon; smoke from the pyre stacks; crooked
headboards on a ridge; the Watch's lanterns along a far row; the castle on its crag over the yards; a ruined chapel's gable; bare
elms with rooks' nests; mausoleum roofs and obelisks.

## Large background objects (13, monumental)
1 a flint mortuary chapel with a bell-cote (bell device); 2 a mausoleum with columns and a bronze door FRAME; 3 the charnel house;
4 the Ashwardens' pyre house with its tall chimney; 5 an ancient hollow yew propped on crutches; 6 the lych-gate (a landmark; in a
room he walks through it); 7 a grave-robbers' watch-house (a small round flint tower with a window over the rows); 8 the columbarium
wall; 9 an obelisk memorial on a stepped base; 10 the dead-house; 11 the grave-diggers' shed and spoil tip; 12 a bier-house;
13 a sexton's bell tower.

## Large showpieces (9)
1 a mortsafe (an iron cage over a fresh grave with a lifting ring); 2 a table tomb with carved sides; 3 a grave-digger's spoil heap
with the spade, a sieve and a hand-bier; 4 a bier on its stand under a pall; 5 the Ashwardens' pyre stack (cold, logs and kindling)
with an urn cart; 6 the Watch's lantern post with its crook and hand-bell; 7 a coffin hoist: sheerlegs and a pulley over an open
grave; 8 a two-wheeled hearse cart; 9 a kirkyard watch-box (a sentry box for guarding new graves).

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: wooden grave boards (bed-head boards, several); leaning slate headstones (lettered, different shapes); cast-iron grave crosses;
grave lanterns; ash urns of several shapes; dried wreaths on stakes; spades and mattocks; a grave sieve; lime sacks; new coffins
stacked at the dead-house; a folded pall; kneeling stones; a flint cairn; a wheelbarrow of clay; a stone urn on a pedestal; a
broken angel's wing (stone, dull); a grave kerb set; a sexton's hand-bell on a post; a pyre log stack; a bone-pale ash heap; a
watering can; an iron grave-rail; a cracked ledger slab; a lantern on a stake; an offering bowl; a mourning bench; a bier trestle;
a gravedigger's ladder; a rope coil for lowering; candle-less lamp niches; a boundary stone. Wall: a lettered tablet; a memorial
wreath on a nail; a Watch lantern bracket (flames); a hatchment (a lozenge-shaped funeral board); a sexton's tool rack; a rule board
of burial fees; an iron ring for a bier; an urn niche; a shelf of urns; a hung hand-bell; ivy-free creeper (no ivy: the Cloister's);
a grave register lectern box. Ceil: a hung lantern; a bell on a beam; a coffin rope and hook; dried herbs (rue and rosemary) in
bunches; a pall on a hung pole. Front: a turf tuft with a toppled board; clods; a broken urn; a spade left in the earth; a skull
half-buried (one only, dull).

## Extras (23)
Decals (~10): lichen-free lime streaks down flint; a smoke lick over a pyre-house door; clay smears; soot ring; rust from a grave
rail; moss in flint joints (dull, tufty); a spade-cut scar; wax-less dark stains; worn lettering ghosts; frost in a hollow. Trims
(~6): a flint-and-freestone doorway frame with a four-centred arch round a 72 x 42 opening (frame only); a chapel string course;
a coping end with a ball finial; a lych-gate bargeboard; a grave-kerb corner; a lettered lintel. Columns (~5): a flint pier with
freestone quoins; a mausoleum column; an oak lych-gate post; a yew crutch post; an obelisk shaft up to 130. Lights (2..3): the
Watch's crook lantern on a bracket (flames); a pyre-house cresset (flames); a grave lantern on a pole.

## Scale (px)
Grave board 28..40; headstone 24..44; table tomb top 34..40; mortsafe 30..40 tall; bier top 30..34; hearse wheel 40..46; watch-box
80..90; coffin 22 x 70 (lying); spade 40..44; ash urn 10..20; grave lantern 14..20; chapel ground storey 96..120; doorway 72 x 42;
yew 150..300 (bgobj).

## Do not repeat
The Ossuary's (castle) bone walls, skull shelves, loculi and tufa; the Oubliette's bone mortar; the Cloister's ivy, marble and
statues; the Cinder's ash drifts and coke breeze (this ash is bone-pale on fired clay); the existing deco headstones/bier/epitaph of
`tools/art/deco/ossuary.mjs`; the generic `assets/collections/boneyards*`.

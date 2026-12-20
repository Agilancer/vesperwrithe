# the Clockwork Tower: the wing to paint (paste after 00_style_and_rules.md)

Clockwork Tower (key `clock`, castle area 15, sphere 5; Spire Leap) — Tier L, 190 pieces.

Paint the groups in this order: surfaces, ledges, parallax, large background objects (bgobj), large showpieces, scenery, extras. The counts are in each heading. Where a list gives fewer ideas than the count, invent more in the same spirit; where it says "(no: ...)", skip that idea. Ignore names in backticks that point at files: they are notes for the programmer.

## What it is
The castle's great clock tower, a climax wing: a stone shaft climbing through storeys of MECHANISM. At the bottom the weights fall
in their shafts; above, the going train and the striking train in iron birdcage frames; the ESCAPEMENT (anchor and escape wheel)
ticks under the pendulum; line shafting carries the motion up to the GREAT DIAL, seen from behind (its numerals reversed in
backlit glass); and at the top the HOUR BELLS hang in their oak frame, struck by JACQUEMARTS (painted wooden automata with hammers)
and a carillon played by a pinned drum. Walnut cases with brass escutcheons, blued steel engraved with guilloche, brass fretwork,
oil. Its boss, the Pendulum Knight, fights here (do not draw him). This is where the castle's BELLS are rung: the device is native.
Moonlight from the dial and the belfry louvres, upper right; warm lamplight in the clockmaker's corners. Not the Foundry (bells cast:
firebrick and sand) and not the Lab (copper vessels): BRASS, BLUED STEEL, WALNUT, OAK and STONE.

## Palette (ENV / ZOMBIE / HERO only) and outline
Brass `ENV.gold` 1..4 and `ENV.bronze` (wheels, frets, never as dots on a walking row); blued steel `ENV.glass` 0..2 with
`ENV.iron` (screws, hands, springs); iron frames `ENV.iron`; walnut `ENV.wood` 1..4; oak bell frames `ENV.wood`, `ENV.bark`; stone
`ENV.hall`, `ENV.stone`; the dial glass `ENV.moon`, `ENV.wax` (backlit, reversed numerals in `ENV.deep`); bells `ENV.bronze`; oil
`ENV.deep` sheen. Outline ink `ENV.iron[0]`.

### The colour ramps, dark to light (use only these; a number after a ramp's name in the text means its step, counted from 0)
- **ENV.gold**: #3B2010 #6E4312 #A8721C #D9A633 #F7D868 #FFF6C4
- **ENV.bronze**: #150B12 #2B1919 #48291C #6B4421 #8F662A #B58D3E #DCBF6C
- **ENV.glass**: #0C1030 #16215A #24408C #3D6CC0 #74A8E8 #C2E2FF
- **ENV.iron**: #090A14 #141828 #232A40 #3A4560 #5D6C88 #93A3B8
- **ENV.wood**: #170D10 #2B1814 #45271A #653C22 #8A5A30 #B3824A
- **ENV.bark**: #0A0810 #15101A #231A24 #362831 #4D3B40
- **ENV.hall**: #120A16 #201224 #321C30 #4A2A3C #683F48 #8A5A55 #B07E66 #D6AA80
- **ENV.stone**: #0D0B18 #17152A #24223F #353558 #4C4F76 #6A7095 #8F98B5 #B9C4D6
- **ENV.moon**: #8F93A8 #C9CBC4 #ECEBD2 #FFFBE6
- **ENV.wax**: #8A7C68 #C4B594 #EFE4C4
- **ENV.deep**: #0A0814 #110E20 #1A1730 #252342 #333358 #45486E

## Surface families it owns (26: walls 12, floors 8, ceilings 6, no stairs)
Walls: (1) **gear-train relief**: meshing wheels and pinions in a wall of mechanism (128, not a repeating single gear); (2) **walnut
case panels** with brass escutcheons and keyholes; (3) **the back of the great dial**: reversed numerals in backlit glass segments
with iron glazing bars (128 or 256); (4) **weight-shaft stone**: tower stone with grooves worn by weight chains and a guide rail;
(5) **guilloche steel**: blued plates engine-turned in wave patterns, screwed; (6) **brass fretwork**: pierced clock-case fret over
dark; (7) **chain wall**: hanging weight chains in rows with their sprockets (128); (8) **line-shafting wall**: shafts on hangers
with pulleys and belts; (9) **escapement casting**: cast-iron wall plates with anchor and escape-wheel motifs; (10) **numeral
frieze**: a stone band of carved hour numerals; (11) **belfry louvres**: angled oak louvre boards in stone openings; (12)
**tower stone with oil streaks** under the bearings. Floors (the ground in section): (13) perforated cast-iron tread plates;
(14) end-grain oak block floor; (15) oak boards with brass jacquemart rails; (16) a gear-pit grating with teeth below; (17) tower
flags worn by the weights' falls; (18) an oil-stained iron deck; (19) a belfry floor of thick planks with bell-rope holes; (20) a
stone stair mass. Ceilings: (21) the bell frame from below with ropes and bells; (22) line shafting overhead; (23) the dial room's
iron ribs; (24) a ceiling of hung gears and arbors; (25) weight pulleys on beams; (26) the belfry's louvred spire from inside.

## Ledges (paint each as described in the rules: a 96 px run and a 16 px piece) (20: about 14 held up, 6 on chains; chains `ENV.iron`)
A movement frame's top bar; a clock-room gallery on iron brackets; a bell-frame beam; a dial ledge (the dial's inner rim walk);
a walnut case top; a line-shaft hanger walk; a stone landing; a jacquemart rail track; a gear (a giant wheel's flat rim seen as a
ledge? only if its top is a flat walking plank laid across it); a weight-shaft coping; a belfry louvre sill; a winding platform; an
oiler's catwalk; a carillon loft floor. On chains: a clock weight's top (a stone weight on a chain, its flat top a ledge); a winding
cradle; a pendulum's bob (a flat-topped bob on its rod); a hoisted gear on chains; a chained catwalk; a counterweight box.

## Parallax (26: about 17 opaque, 9 silhouettes)
Opaque: the going train in its frame; the striking train; the escapement room; the weight shafts; the line-shafting gallery; the
back of the great dial; the belfry with the hour bells; the jacquemarts' gallery; the carillon room with its pinned drum; the
clockmaker's workshop; the winding room; the tower stair; the oil store; the pendulum pit; the drive-gear room; the governor room;
the dial-motion works. Silhouettes: the clock tower against the moon with the dial lit; gears in silhouette against the dial glass;
the bells in the louvred belfry; the castle's roofs below; the spire across; weathercocks; pendulums swinging in a far shaft (a
still frame); a moon behind the dial; the city far below.

## Large background objects (15, monumental)
1 the great dial from behind (256 to 300 across, reversed numerals, the hand arbor); 2 the hour bells in their oak frame; 3 the going
train in an iron birdcage frame; 4 the great escapement and pendulum; 5 the weight shafts with stone weights on chains; 6 a jacquemart
pair on their platform with hammers at a bell; 7 the carillon's pinned drum and its wires up to the bells; 8 the line-shafting
gallery; 9 the tower's belfry top with louvres; 10 the winding engine (capstan, ratchet, great wheel); 11 a governor; 12 the
dial-motion works (the gears behind the dial centre); 13 an astronomical dial on a pillar; 14 a broken gear fallen and wedged across
the shaft; 15 a clockmaker's bench wall.

## Large showpieces (12)
1 the escapement (escape wheel, anchor, crutch and the pendulum rod top); 2 a jacquemart (a painted wooden automaton, clearly carved,
jointed, with a hammer at a bell, dull: not a person); 3 an hour bell in its frame with the striking hammer and lifting lever;
4 a going-train frame with three wheels; 5 the winding capstan with a crank and ratchet; 6 the carillon's baton keyboard (a clavier)
with wires up; 7 a moon-phase dial on a pillar; 8 an oil cistern with drip feeders; 9 a clockmaker's bench with a wheel-cutting
engine; 10 a stone weight in its guide with the chain; 11 a flyball governor on its column; 12 the pinned barrel (a striking drum
with pins) on its frame.

## Scenery motif pool (65: ~36 floor, ~14 wall, ~8 ceil, ~7 front)
Floor: crates of wheels; a stack of brass blanks; an oil can of a different design than the deco's; spare chain coiled; a set of
weights (cast iron, stacked); a gear on a stand; a lathe; a wheel-cutting engine (small); a mainspring in a winder; a clock case
waiting for its movement; a longcase clock; a bracket clock on a table; a crate of bells (handbells); a set of chimes (tubes) on a
stand; a mallet rack; a ladder; a tool chest; a tallow pot; a winding crank leaned; a stool; a lamp stand; a pendulum bob on a
cradle; a striking hammer spare; a bell clapper; a gear-hob stand; a brass cylinder; a drawing board (not the deco's drawing); an
hourglass rack (not the deco's hourglass: a rack of six); a sand-glass for timing; a hand-cart of weights; a grease barrel; a broken
gear segment; a jacquemart's spare arm (wood, clearly a part); a pulley block; a chain hoist on a tripod. Wall: a regulator clock in
a case; a dial with no movement; a key board of winding keys; a lamp bracket (flames); a gear rack on a board; a pinion board; a
pendulum spare hung; a brass plate of the maker; a bell pull; a speaking tube; a lever; a ratchet panel; a wall-mounted sundial
board; a calendar of tick counts. Ceil: a hung pulley block; a weight on a chain; a hung gear; a hung lantern; a bell on a beam; a
belt and pulley; a pendulum hung short; a chain festoon. Front: spilled cogs (dull), screws, a dropped key, chain links, oil.

## Extras (26)
Decals (~12): oil streaks; grease handprints; brass dust; a worn chain groove; scratches round a keyhole; rust blooms; a cracked
dial glass; soot over a lamp; tally scratches of turns; a water stain from the louvres; dust drifts; a wear arc on a floor.
Trims (~6): a stone doorway frame with a dial in the tympanum round a 72 x 42 opening (frame only); a brass fret frieze; a walnut
skirting; a numeral string course; an iron bracket cornice; a bell-frame tenon end. Columns (~5): a cast-iron column with a gear
capital; a walnut pilaster with a brass capital; a stone pier with a weight groove; a line-shaft hanger column; a pendulum-guard
column up to 130. Lights (3): a clockmaker's lamp on a swing arm (flames); a belfry lantern (flames); a dial-room lamp in a cage
(flames).

## Scale (px)
Great dial 256..300; hour bells 40..100; jacquemart 60..80 (a figure of carved wood, smaller than or near him); escape wheel 40..80;
pendulum rod 150..300 (bgobj); weights 30..60; longcase clock 80..90; bracket clock 14..20; bench top 34..38; doorway 72 x 42; gear
pit openings 48..96.

## Do not repeat
The existing deco of `tools/art/deco/clock.mjs` (gear, bigGear, gearStack, weights, spring, oil, bench, hourglass, jack, cogCrate,
winder, dial, wallClock, toolBoard, levers, gearTrain, moonDial, drawing, pendulum, weightsHung, sprocket, chime, cogsFront,
wrenchFront: new designs only); the Lab's copper and verdigris plate; the Foundry's firebrick and sand; the Stacks' parquet; the
generic `assets/collections/clock*`.

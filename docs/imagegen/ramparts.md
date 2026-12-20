# the Outer Ramparts: the wing to paint (paste after 00_style_and_rules.md)

Outer Ramparts (key `ramparts`, castle area 17, sphere 5; the Gaoler's Key) — Tier M, 170 pieces.

Paint the groups in this order: surfaces, ledges, parallax, large background objects (bgobj), large showpieces, scenery, extras. The counts are in each heading. Where a list gives fewer ideas than the count, invent more in the same spirit; where it says "(no: ...)", skip that idea. Ignore names in backticks that point at files: they are notes for the programmer.

## What it is
The castle's outer curtain walls and towers in the open night, reached by a high hatch from the Menagerie and a spirit gate from the
Conservatory: wall-walks behind crenellations, timber HOARDING galleries (brattices) jutting from the wall tops with their shutters
and drop-hatches, round and square towers capped with LEAD roofs of rolled seams, stairs up the inner face, a bell tower whose alarm
bell calls the garrison. The walls are SQUARED RUBBLE pocked with rows of PUTLOG holes (where the builders' scaffold poles went);
where the facing has fallen the herringbone core shows. And the Rampart Wyvern hunts here (black-green, oxblood wings, fire behind
its chest plates; do not draw it): SCORCH glazes the stone, CLAW furrows plough the merlons, its NEST of sticks, bones and torn mail
crowns a broken tower. Wind, storm cloud, the moon upper right, the city of Phobos far below. Not the Barbican (the city's gate-works:
drafted ashlar, machicolation corbels, wall-walk flags with gutters, portcullis) and not the Castle Approach (basalt and cyclopean).

## Palette (ENV / ZOMBIE / HERO only) and outline
Night stone `ENV.stone` (rubble in mixed values); mortar `ENV.deep` 3..4; lead `ENV.iron` 2..4 and `HERO.steel` 1..2 (dull, with a
white oxide bloom `ZOMBIE.bone` 1..2 in patches); hoarding timber `ENV.wood` weathered to `ZOMBIE.ragB`; scorch `ENV.deep`,
`ENV.bark` with a glassy `ENV.cloud` sheen; nest sticks `ENV.bark`, `ENV.wood`; bones `ZOMBIE.bone`; turf `ENV.grass`; sky `ENV.sky`,
`ENV.cloud`; braziers `ENV.flame` only at the coals with `flames`. Outline ink `ENV.stone[0]`.

### The colour ramps, dark to light (use only these; a number after a ramp's name in the text means its step, counted from 0)
- **ENV.stone**: #0D0B18 #17152A #24223F #353558 #4C4F76 #6A7095 #8F98B5 #B9C4D6
- **ENV.deep**: #0A0814 #110E20 #1A1730 #252342 #333358 #45486E
- **ENV.iron**: #090A14 #141828 #232A40 #3A4560 #5D6C88 #93A3B8
- **HERO.steel**: #262C44 #4A587A #8394B4 #C3D1E4 #F4FBFF
- **ZOMBIE.bone**: #4A4258 #857C8C #C2BAB4 #EFE8D6
- **ENV.wood**: #170D10 #2B1814 #45271A #653C22 #8A5A30 #B3824A
- **ZOMBIE.ragB**: #1F1A12 #3A301F #5A4B30 #7D6C48
- **ENV.bark**: #0A0810 #15101A #231A24 #362831 #4D3B40
- **ENV.cloud**: #0D0E28 #171A3E #232A55 #36416F #56628C #8A93AE
- **ENV.grass**: #06121A #0B2224 #12372F #1F523A #37733F #62984A
- **ENV.sky**: #04030C #080818 #0D0E28 #14173A #1C224E #283264 #38467C #4F6094
- **ENV.flame**: #7A1608 #C83A0C #F47A18 #FFC23C #FFF3A8 #FFFFFF

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **putlog rubble**: squared rubble in rough courses with rows of square putlog holes; (2) **herringbone core**: the wall's
inner core of rubble laid in herringbone where the facing fell; (3) **hoarding boards**: the brattice's vertical boards with
shutters and iron hinges, propped on beams; (4) **wyvern scorch**: stone glazed and blackened in fans, with blistered spalls;
(5) **claw-furrowed stone**: deep parallel furrows across courses; (6) **battered plinth**: the sloping base courses with a roll
moulding; (7) **lead-sheathed turret**: lead sheets with standing rolls and a dripping lower edge; (8) **turf-capped wall**: rubble
with grass and wind-bent weeds rooted in the top; (9) **inner stair face**: the wall's inner face with the line of a stair's
landings? (flat; a texture of steps' marks and a handrail groove); (10) **storm-wet rubble**: rain-darkened stone with runs from
the coping; (11) **nest-matted wall**: sticks and bones jammed into a breach. Floors (the ground in section): (12) the lead roof
flat with rolls; (13) the wall-walk's worn rubble paving with frost heave; (14) turf over the wall top; (15) nest litter of sticks,
wool, bones and mail rings; (16) a gravel-and-tar walk; (17) broken hoarding boards over a drop (a floor of boards with gaps);
(18) a tower's stone stair mass; (19) scorched flags. Ceilings: (20) the hoarding roof from below (planks and rafters); (21) a tower's
lead roof rafters from inside; (22) the slab vault of a wall passage; (23) bell-loft beams with the bell rope; (24) a gate-passage
ceiling of timber joists; (25) storm-torn shingles? (no: the Rookeries') a torn canvas weather screen.

## Ledges (paint each as described in the rules: a 96 px run and a 16 px piece) (18: about 13 held up, 5 on chains; chains `ENV.iron`)
A merlon top (the crenel gaps BELOW the walking line are not allowed: the walking line is solid; draw a parapet coping); a hoarding
gallery floor on its putlog beams; a lead roof's gutter walk; a stair landing on the inner face; a corbelled bartizan floor; a
broken wall stub; a scaffold of poles in putlog holes (real, lashed); a turret's string course; a nest crown (sticks bound flat); a
tower's offset; a bell-loft floor edge; a parapet with a drain spout below; a wall-walk on arches. On chains: a hoist basket's floor;
a drawbridge-like hoarding shutter platform; a chained gallery segment; a hung stone-drop box; a bell-rope platform.

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: a curtain wall with its hoarding running along it; a round tower and its lead cap; the inner face of the wall with stairs; a
breach with herringbone core; a scorched wall with claw furrows; the bell tower's base; a gatehouse's rear; a tower interior with
floors; a hoarding interior; a wall-walk between towers; the wyvern's nest on a broken tower; a store under the wall. Silhouettes:
crenellations and towers against a storm sky; the city of Phobos far below (roofs and lit panes seen from above); the castle's keep
and spire behind; storm clouds with a moonlit rim; wheeling crows? (no: animals read as foes; draw a weather vane); banners torn on
poles; distant mountains; the moon behind thin cloud.

## Large background objects (13, monumental)
1 a round tower with a lead cone and a bartizan; 2 the bell tower with the alarm bell in its open loft (the bell device); 3 a
hoarding-crowned curtain wall; 4 the wyvern's nest on a broken tower; 5 a breach with its rubble slope; 6 a gatehouse rear with a
winch house; 7 a corner tower with a stair turret; 8 a springald platform (a torsion bolt-thrower on a tower top); 9 a postern stair;
10 a wall-walk bridge on an arch; 11 a signal-fire tower; 12 a scorched tower with a collapsed lead roof; 13 a garderobe turret on
corbels.

## Large showpieces (9)
1 the wyvern's nest (sticks, wool, bones, torn mail, a shield, no eggs); 2 the alarm bell in a frame on the wall-walk with its rope;
3 a hoarding section with its shutter open and a drop-hatch; 4 a springald (torsion engine: skeins, arms, a winch; working); 5 a
cresset tower stand (flames); 6 a stone-drop crate with a little crane; 7 a stair head with a trap door frame; 8 a broken springald,
burnt; 9 a weather station of the watch: a wind vane mast with a lantern and a horn.

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: a stack of dropping stones; a pitch pot (not the deco's); a sand bucket against fire; a fire-beater; a rack of bills; a
crossbow bolt box; a shield leaned on a merlon; a fallen merlon cap; scorched timbers; a broken spear; a wind-torn banner on a pole;
a watchman's stool and brazier; a pole ladder; scaffold poles bundled; a rope coil; a water cistern; a lead offcut roll; a scorched
helm; a nest stick heap; a bone heap (few, dull); a mail heap; a horn on a stand; a signal-fire basket; a cart of stones; a
grindstone? (no: Armoury); a sentry's lantern post; a barrel of oil; a lead rain-head; a mortar tub; a stone saw bench; a wall-walk
drain; a feather? (a huge wyvern scale, dull, on the ground). Wall: an iron arrow-loop shutter; a torn banner on a bracket; a sentry
lantern bracket (flames); a warning horn on a hook; a putlog with a lashing; a drain spout; a rope cleat; a carved bell device
plaque; a sentry roster board; a hung shield with claw slashes; a chain staple. Ceil: a hung lantern; a hoist block and hook; a
rope from a beam; a hung signal flag; a bell rope end. Front: grass tufts, rubble, a bolt, a stick, a scorched shard.

## Extras (23)
Decals (~10): scorch fans; claw furrows; lead oxide bloom; rain runs; frost heave cracks; bird lime; soot; lichen-free wind
streaks; a burnt patch on boards; rust from a staple. Trims (~6): a tower doorway frame with a pointed arch round a 72 x 42 opening
(frame only); a coping length with a drip; a lead flashing length; a hoarding beam end; a battered plinth corner; a parapet drain
spout length. Columns (~5): a hoarding post; a tower pier with putlog holes; a lead-capped buttress; a scaffold pole lashed up to 130;
a banner mast with iron bands. Lights (2..3): a sentry cresset on a wall bracket (flames); a storm lantern on a hook (flames).

## Scale (px)
Merlons 24..32 tall, crenels 16..24 wide; parapet 34..44; hoarding gallery floor at the wall top; springald 50..70; alarm bell 24..40
in a frame of 70..100; dropping stones 6..10; bills 76; doorway 72 x 42; towers 200..360 (bgobj).

## Do not repeat
The Barbican's drafted ashlar, machicolation corbel courses, arrow slits, wall-walk flagging with a gutter, portcullis and winch
drums; the Castle Approach's basalt and cyclopean blocks; the Rookeries' shingle; the existing deco of `tools/art/deco/ramparts.mjs`
(cresset, catapult, arrows, shot, pitch, spears, stakes, bolts, merlon, alarm, vane, rainButt, shields, pennon, arbalest, bannerHung,
hoist, lantern, crowCage, weeds, stones, spent: new designs only); the generic `assets/collections/ramparts*`.

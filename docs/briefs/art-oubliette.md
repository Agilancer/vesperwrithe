# Area brief: The Oubliette (id `oubliette`, castle area 18)

Library: `tools/art/oubliette/`. Read `docs/briefs/area-art-builders.md` first (contract, kits, scale table, makes-sense rules, work loop).

## What the Oubliette is
The pit where the castle put those it meant to forget, and the room where it asked them questions. Its way is opened by the
Gaoler's Key; the Gaoler's Lantern is found here. Boss: **the Gaoler**, a hunched giant in a leather hood with a furnace for a belly,
an iron lantern on a chain as a flail, a meat hook, gibbet cages that he drops on marked flags, burning oil. Foes: chained convicts,
the headsman, rats and a rat king, bats, ribcage curs, knitbones, skull pillars, vertebral wyrms, twin-headed dogs. It sits below
the Ossuary and beside the Undercroft's and Chapel's gaol passages.

## IT IS DARK (this changes how you paint)
`src/castle.js`: rooms of this area have `dark: true`. In play the room is black except for a pool of sight around Straker
(radius 46 px, 130 with the Lantern) and the lights things carry (the Gaoler's lantern, candles in cages, torches, braziers).
So:
* Every piece must be legible INSIDE a torch-sized circle: strong, clear form with a defined silhouette and a readable value
  ladder at the dim end of the ramp, not a mush of near-identical darks. Keep a few bright accents (a rim, a glint of iron, a
  pale bone, a wet highlight). Surfaces should read with a steady structure (courses, cracks, moss) at low contrast.
* The art itself is painted at its true values (the engine darkens the room); do NOT bake darkness into the sheets.
* Parallax strips are mostly seen at the edge of the light: give them cool, dim shapes (the pit's depth, hanging cages,
  chains into black, cell-door rows, cistern vaults, grate-light shafts) with only a few lit accents so that, when lit, they feel deep.
* Light sources you can paint (as flames/pools or hot colours): tallow candles, torches (wrapped pitch heads on iron
  brackets), oil lanterns, hot irons and a furnace, braziers, cold moon-blue light down a grate (E.mist/E.glass), phosphor-green
  fungus glints (E.grass lightest), embers. Nothing glows without a source.

## Look (palette and light)
From `tools/art/tiles.mjs` `TH.oubliette` and `tools/art/deco/oubliette.mjs`: **E.deep** (night stone, the walls: blue-black to
slate), **E.stone** (lit stone), **E.iron** (black iron, the area's signature: bars, chains, cages, locks), **E.grass** (moss, damp
growth), **Z.bone** (bone, skulls), **E.wood** (old oak: doors, beams, stocks), **E.mist** (cold mist down the grilles), Z.rag/rot/
gut for rags and gore (use sparingly), E.flame, HERO.leather (straps, hoods), HERO.rust (rusted irons), E.earth (dirt, straw
is Z.ragB/E.earth warm tans). Light from the upper right.

## Already in the game (do NOT duplicate; 24 props in `deco/oubliette.mjs`)
floorCage, buckets, ratNest, bonePile, rack (the torture rack), toolTable, brands, stocks, pallet, ironChair, brine, wheel (breaking
wheel), manacles, tally (scratched tally marks), wallTools, scourge, grille, torch, hookChains, strappado, lamp, roots, bonesFront,
ratFront. New pieces must be clearly different from these.

## Content plan (so the six groups do not collide; each builder picks within its groups)
* **Parallax (30)**: cell-door rows in dim depth (barred oak doors with grilles), a long vault of drains, cistern arcades with
  black water, the pit's shaft walls with ladders and hooks, descending chains and cage lifts, bone-lined walls (the Ossuary
  above), rough-hewn rock with seeping water, a hall of pillars with hanging lamps, stair flights down into black, a
  gibbet row, a forest of roots through the vault, a grate-light shaft series, a guardroom wall (key racks, spears), a wall of
  tally marks, a rubble breach, a curtain of chains, stalactite rows, iron-banded vault ribs, a drain culvert, a row of
  oubliette trapdoors from below (hatches in a ceiling), hooks and meat racks, a flooded sump, a catwalk and rail, etc. At least 8 are
  silhouettes (alpha above); the rest opaque back walls resting on the floor line. Heights 160..256.
* **Surfaces (30)**: 10 walls (wet dressed stone, rough-hewn rock, cell brick with graffiti scratches and tally marks, mossy
  rubble, iron-plate lined, bone-and-mortar, limestone with efflorescence, vault-stone with drips, damp plaster peeling, black
  slate), 8 floors (flagstones with a drain channel, packed earth and straw, sunken cobbles, iron grating over water, plank
  over a pit, slimed slabs, tiled guardroom floor, bone-dust), 5 ceilings (low barrel vault, groin vault in rough stone,
  rock with roots, beams and hurdles, iron-strapped), 7 stairs (worn stone treads, wet steps, spiral stair, iron-grated steps,
  plank, rope-and-beam, a bloodied tread, a chiselled rock stair).
* **Plats (30)** ledges: a rock shelf, a plank over a pit on chains, a gibbet-cage roof, a rack top, an iron grating hung on
  chains, an oubliette trapdoor leaf (lowered), a stone sill with a drain, a stack of barrels, a cart bed, a hanging platform of
  rope and boards, a mossy slab, a coffin lid? (tasteful), a chain-hung cage floor, a plank-and-bone ledge, a rusty girder, a
  stocks beam, a table of tools, a lifted portcullis gate? (name it for what it is), a rotted scaffold, a block-and-tackle
  platform, a drain-cover grate, a dripstone ledge, an iron stair landing, a hay-bale ledge, a cistern edge with a rail, etc. Keep
  walking lines readable in dim light (a pale lit top row); no spikes under or on them; no lava-bright cells.
* **bgobj (30)** monumental: the great gibbet with hanging cages, the pit shaft with its hatch and a winch above, a vast cistern
  vault with columns, a torture wheel hall's great wheel? (the breaking wheel prop is small: a monumental one is fine if
  distinct), a stair of descent to a door, a giant iron door with locks, a chain-lift cage elevator, a furnace/brand forge
  (the Gaoler's gut furnace as a wall forge), a rack of cells in section, a hanging-cage cluster, a huge portcullis, a well-pit with a
  windlass, a wall of manacles, a lantern-hung beam, a ladder shaft, a collapsed vault with roots, a great drain mouth, a bone
  wall, an iron maiden hall? (one is plenty), a keyroom wall, a guard tower stair, a cauldron of lime, a scaffold with a noose,
  etc.
* **Large (FIVE showpieces, not 50)**: choose the five best of these (or better ones of your own), each a centrepiece at 1.5 to 3.5 Strakers with the most detail in the library; suggested five: a barred cell front with its door and straw, the guard desk with the key-rack wall, the headsman's block with a scaffold and steps, an iron maiden standing open, and a pit-edge winch and hatch. Ideas for the field (only five are built): a barred cell front with door, a cell with straw and a pallet, an iron maiden (side-on, open), a pillory,
  a gibbet cage on its post, a headsman's block and axe stand, a scaffold with steps, a guard desk with keys, a key-rack wall,
  a hanging cage, a lime pit rail, a water trough, a well with bucket, a winch, a great cauldron over a fire, a chain pulley
  rig, a bunk of boards, a ladder up to a hatch, a pit-edge rail and hook, a torturer's bench with tools laid out, a set of
  iron stocks and a post, a coffin shelf, a cart of bones, a barrel stack, a brazier with irons, a furnace, etc.
* **Scenery (50)**: leg irons, a chamber pot, a bread-and-water tray, a skull on a shelf, a candle stub in a bottle (a real
  candle is a game object: make these obviously dripping stubs ON a thing), a ring of keys on a hook, a lantern on a peg, an oil
  can, a tin cup, a rope coil, a noose, a thumbscrew press, a pair of pincers, a hot-iron bucket, a mop and bucket, a bone
  broom, a straw heap, a rat on a shelf? (no: foes), a drain grate in a wall, a bat colony, spider web in a corner (hung), a
  moss clump, a mushroom cluster, a puddle, a hanging chain end, hooks, a scratch tally board, a guard's stool, a dice cup,
  a bone dice, a wall torch in a bracket (wrapped pitch head, NOT a candle), a barred slot, a food hatch, a broken
  shackle, a boot, a pile of rags, a ladle, a salt crock, a ledger stand, a stack of plates, a gibbet hook, etc. At least 8 wall
  pieces and 6 hung pieces; a few low `front` pieces (at most 40 px).

## The bell
The castle's device is a bell: perhaps a gaol bell (a hand bell on a hook, a cell-block alarm bell in a frame) or a bell stamped on
a lock plate; tastefully.

## Taste
Grim but not gratuitous: this is a metroidvania's dungeon (suggest, do not wallow; no explicit gore beyond old stains).

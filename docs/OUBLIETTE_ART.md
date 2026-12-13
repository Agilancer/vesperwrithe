# The Oubliette's art library: what exists and how to use it (13 December 2026)

Castle area 18 (`oubliette`, the pit-prison and torture rooms; boss: the Gaoler). **145 pieces**: 30 parallax strips, 30 surfaces, 30 ledges, 30 large background
objects, 50 scenery and **5 large showpieces**, painted in code (`tools/art/oubliette/`), baked to `assets/oubliette/<group>/<key>.png` with
`assets/oubliette/manifest.json`. **Not wired into the game yet.** Every key, size, anchor and use is in the generated **`docs/OUBLIETTE_CATALOG.md`**. Both critics APPROVED it
after three rounds plus a narrow fourth look, judging scale to Straker (64 px) and "makes sense and looks real", and judging every piece as seen in the dark pool of sight.
Usage of every group is exactly as in `docs/ARMOURY_ART.md` (read it first).

## It is a DARK area
`src/castle.js` marks every Oubliette room `dark: true`: in play the room is black but for a pool of sight round Straker (46 px, 130 with the Lantern) and the lights things carry
(the Gaoler's lantern, torches, braziers, the furnace). **The art is painted at its true values; the engine does the darkening.** The mock tool renders each scene as played:
`node tools/art/arealib/mock.mjs oubliette <outDir> scenes` writes `*_dark46.png` and `*_dark130.png` next to each room. Things painted to read in a torch circle: strong
silhouettes, a lit upper edge, pale accents (a rim of iron, bone, a wet glint). Nothing glows without a source; all lamp pools are orange and about 26 x 30 px.
Wall lights are wrapped pitch-head torches on iron brackets (never wax columns: candles are breakable game objects).

## The five large showpieces
`cell_front` (barred door 72 x 44 with straw), `guard_desk` (key-rack wall, desk at belt height, bell), `headsman_block` (block, axe about 40 px, scaffold with four 10 px steps), `iron_maiden`
(casing, lit hinge line, one leaf swung out, spikes), `pit_winch` (exposed drum, crank, ratchet and pawl, kerb and raised hatch leaf).

## Composed rooms (recipes)
`tools/art/oubliette/scenes.mjs`: cell_block, torture_chamber, guard_room, the_pit, cistern, gibbet_yard (each with the as-played dark versions).

## Notes for the builder of the area
* `chain_hoist`, `noose` and the other ceiling pieces must hang with the hook or loop at least 80 px over the floor.
* The ledge chains (`chainplank`, `ropedeck`, `hatchleaf`, `gratehung`, `cageroof`, `cagefloor`) use a dull iron-brown chain ramp (`export const chain` in `tools/art/oubliette/plats.mjs`); the sheet tool draws chains bronze, so judge them in the mocks.
* `iron_saltire` is an 8 px brick vault with iron tie bars (the key was kept from an earlier draft); `groin_rough` is a ribbed groin vault with deliberately quiet ribs.
* `skull_ledge`'s candle stub is unlit; `alarm_bell` is a brass bell on a bracket: mount it at least 96 px up the wall, off his path.
* The Armoury's 50 large pieces were a miscount; the Oubliette follows the owner's five.

## Leftover critic notes (none blocks)
`plaster_peel` holes sit on a loose grid at 4x4 tiling; `bone_arch`/`bone_niches` skull rows are still regular; `lantern_beams` and `tiered_galleries` sparse; `cell_block_section` plain;
`barrelstack` not re-inspected after its last tweak; `key_hook` partly reads as rings; the torture-chamber furnaces are large hot masses (keep their glow small in play so the pool of sight stays the main light);
haybale's straw is slightly olive; `gibbet_row` posts share one rhythm.

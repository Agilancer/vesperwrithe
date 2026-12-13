# The Undercroft's new art (14 December 2026): what exists and how to use it

Thirty pieces were added for **The Undercroft** (castle area 4, `src/castle.js` id `undercroft`, the vintner's cellars
and larders: earth, hall stone, oak, black iron, sacking, wine-dark red). Three passes by two critics (an environment
pixel-art veteran and a sprite/animation-minded one) ended in APPROVE from both. All of it is painted in code from the
master ramps (`docs/ART_BIBLE.md`), baked by `node tools/bake.mjs`, and committed under `assets/`.

**Read this before building the area's rooms.** Status of each part:

| Part | Where it lives | In the game now? |
|---|---|---|
| 10 platforms ("ledge kinds") | `tools/art/plats/undercroft.mjs` -> frames `q0..q9` in `assets/sprites/tiles_undercroft.png`, listed in `assets/art.json` `atlases.tiles_undercroft.plats` | **Yes, automatically.** `src/world.js` already picks a kind for any run of `T.PLAT` in a room whose theme has kinds. |
| 10 props | `tools/art/deco/_undercroft_more.mjs`, spliced into `tools/art/deco/undercroft.mjs` -> atlas `deco_undercroft` (`assets/packs/deco_undercroft.png`) | **Yes, automatically.** `placeDeco` scatters them in generated Undercroft rooms (density raised to floor 16, wall 7, ceil 4, front 4). |
| 10 backdrops, 640 x 360 | `tools/art/undercroft_bg.mjs` (+ `_bg_a`, `_bg_b`, `_kit`) -> `assets/backdrops/undercroft_<name>.png` | **No. Baked and available, deliberately not wired.** Nothing loads them yet. |

## The ten platforms (`PLATS.undercroft`; kind order = `q<i>` index)
Each is cut into 16 px frames `l m a c r s` (see `tools/art/plats.mjs`): the top row is the walking line; features sit in
the end frames or repeat every 16 px so any run length lays cleanly. `pallet` hangs on chains (`chain: true`, chain ramp
exported from the file). Preview: `node tools/art/plats.mjs undercroft out.png`, or all at 4x:
`node tools/art/undercroft_preview.mjs outDir`.

0 `gangway` dark weathered oak boards on trestles, braced (mid post on odd runs of 3+) | 1 `cooperage` plank on two
staved barrels | 2 `crates` red-lacquered crates, gold bell stencil on the middle one | 3 `rootslab` hall-stone flag with
roots wound under it | 4 `pallet` plank pallet on rope slings, **hangs on chains** | 5 `hogshead` a cask on its side on
chocks (the hogshead's crest is the walking line) | 6 `scaffold` pink-grey plank on squared putlogs | 7 `brickledge` brick
shelf stepped out on corbels with a bronze drain spout | 8 `winerack` plank over a lattice of bottle bases | 9 `sackbank`
plank over two courses of tied sacks.

## The ten props (`MORE` in `_undercroft_more.mjs`; atlas keys are the names)
Floor: `winePress` (78x76, the set piece), `coopersBench`, `amphoraRack`, `cellarDesk` (live candle flame), `steelyard`.
Wall: `spoutTrough` (mask spouting into a mossy trough), `barrelHead` (oak head with the house bell in gold), `cresset`
(iron basket of coals, live flame). Ceiling: `hoist` (beam, sheave, a cask in a rope sling), `cobweb` (front layer, anchored
at its left corner: `ox: 0`). Contact sheet: `node tools/prop_sheet.mjs undercroft back|front out.png`.
The existing 24 Undercroft props are unchanged (`caskTap`, `keg`, `kegStack`, `sackOpen`, ... `straw`, `shards`).

## The ten backdrops (`assets/backdrops/undercroft_<name>.png`, 640 x 360, one image each)
Full-screen painted scenes with no hero and no engine floor: the lowest 60 to 70 px is a dark flag floor the tile layer
will cover. Warm candle pools on cool blue-plum masonry; far = night-blue ramp, mid = dark earth, near = hall stone.
Suggested use (nothing here is wired, these are a designer's pitches for Fable 5.2):

| file | scene | good for |
|---|---|---|
| `arcade` | round-arched arcade, barrels in the bays, two cressets | the area's entrance / main hall |
| `cistern` | flooded crossing, tunnel + moon-blue grate, mirrored water, rail | a water room, the way to the Drowned Aqueduct |
| `larder` | timber beam, three shelved niches, hanging hams, lamps | the larder / butcher's wing, the Larder Butcher's approach |
| `loft` | three tiers of racked casks, ladder, hoops | cooperage rooms, vertical climbing rooms |
| `stair` | long diagonal stair down into a dark arch, torches, pier | a descent room (slide tunnel / the way down) |
| `grain` | groin vaults, moon through a grating, sacks, wheat drift | a store room; pairs with `sackbank`, `hoist` |
| `well` | round chamber, well with windlass, moon through the dome | a secret room / save room |
| `breach` | collapsed vault open to the night, moon, rubble heap | a boss approach or a way up to the surface |
| `arches` | tunnel of nested ribbed arches, cool-to-warm | long corridors, the boss run-up |
| `presshall` | trusses, the great press, vats, the bell banner | the boss arena (the Larder Butcher) or a set-piece hall |

To wire them: add `sky(...)` entries in `tools/bake.mjs` (as for `nave`) or load `backdrops/` in `src/assets.js`, and give
generated indoor rooms (`G.room.gen`, the fog-colour branch at the foot of `drawSky` in `src/world.js`) a backdrop picked
by the room's id hash, drawn *behind* the room's `back` layer where the grid is open (arches, windows). Today the `back`
layer is painted whole, so a backdrop will only show through openings: decide that first.

## Tools added
`tools/art/undercroft_kit.mjs` (scene kit: `bricks`, `ashlar`, banded `pool` of light, `shaft`, `archHole` / `archRing`,
`column`, `caskEnd`, `caskSide`, `cresset`, `water` with reflection, `moss`, `root`, `flags`, `vignette`; **reusable for
other areas' backdrops**), `undercroft_bg.mjs` (`BACKDROPS` list; `node tools/art/undercroft_bg.mjs outDir [name]`),
`undercroft_preview.mjs` (4x sheets). `tools/bake.mjs` now also writes the backdrops.

## Critics' leftover polish (not blockers)
Press hall barrels one step darker; a second pier under the stair; the arches' end glow is a flat fill; crate tops want a
lighter lip and the red may need a step less saturation next to the hero's coat; ceiling moss in arcade / grain is small;
pallet chains were dimmed twice, watch for shimmer in motion; loft barrel rows are evenly spaced; `coopersBench` staves
are busy. Not yet seen in the running game (a headless run loaded with no console errors, but no Undercroft room was
reached): walk a few Undercroft rooms and check the props and ledges in place.

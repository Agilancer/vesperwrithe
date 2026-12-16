# Builders' guide: an area's art library (tiered: 140 / 170 / 190 pieces)

You are one of several builders. Each builder owns some groups of one area's library and nothing else. You write painters in
code; the art is baked from code, never hand-edited (`CLAUDE.md`). Read first: `CLAUDE.md`, `docs/ART_BIBLE.md`,
`docs/briefs/area-art-critics.md` (the two critics who will judge your work, and their rubric: you are building to pass it),
your area's brief (`docs/briefs/art-<area>.md`), and look at the reference set that already passed one critic round, the Armoury
(`tools/art/armoury/`). Render its sheets to see the quality bar:
`node tools/art/arealib/sheet.mjs armoury scenery <your scratch dir>` (also `large`, `bgobj`, `plats`, `surfaces`, `parallax`).

## The deliverable per area (the owner's numbers)
| group | count | module | each item |
|---|---|---|---|
| parallax | 30 | `parallax.mjs` | `{ k, title, paint() -> Img 512 wide, 160..256 tall }` seamless left-right: far/mid scrolling bands (even indoors) |
| surfaces | 30 | `surfaces.mjs` | `{ k, title, kind: 'wall'\|'floor'\|'ceiling'\|'stair', paint() -> Img 64x64 }` seamless both ways |
| plats | 30 | `plats.mjs` | `{ k, title, h, chain?, run(n) -> Img(16n, h) }` ledges the hero walks and jumps on (format: `tools/art/plats.mjs` header) |
| bgobj | 30 | `bgobj.mjs` | `{ k, title, paint() -> Img }` alpha, 100..420 wide, up to 360 tall, foot at bottom centre: monumental background objects |
| scenery | 50 | `scenery.mjs` | `{ k, title, at: 'floor'\|'wall'\|'ceil', layer?, paint() -> Img \| { img, flames: [[x,y]] } }` 8..72 px: hand-scale props |
| large | **12** (new areas; older: 5) | `large.mjs` | `{ k, title, at, layer?, paint() }` 60..230 px: the area's FIVE showpiece set pieces (the owner asked for 5, not 50): each a centrepiece you would stop and look at, furniture-scale to small structure, the most detailed and best-built things in the library |

The contract header is in `tools/art/<area>/index.mjs`. A group module exports `ITEMS` (plats: `export default () => kinds` plus
`export const chain = <ramp>` for its chains). Every `k` is unique within the group and is the file name. A "texture" group
(parallax, surfaces) must wrap: paint on a torus, or build with helpers that wrap (`armoury/_parallax_kit.mjs` `Tx`,
`armoury/_surfaces_kit.mjs`); `check.mjs` measures the seam.

## TIERED COUNTS (the current rule for every library built from December 2026 on; it supersedes the 282-piece NEW COUNTS below)
An audit of the ten wired areas (`src/areas/*.js`, 16 rooms each on average) found that the 282-piece spec built about twice what the
rooms use: on average **143.7 of 282** pieces are placed (49.1% unused). Stair surfaces were 91.5% unused (0.5 of 5.9: `src/areakit.js`
draws open stairs itself with `ownTreads` / `stairTones`), ledges 70% unused (12.1 of 40), bgobj 71% (8.7 of 30) and extras 64% (17.1 of 48);
while floor scenery (80.3% used), ceilings (93.2%), floors (86.4%), large showpieces (57.5%, 11 of 12 in the Lab) and parallax (55.8%) carry
every room's identity. So a new library is sized by the area's tier, and the compute saved goes into craft:

| group | Tier S: small district (140) | Tier M: standard area (170) | Tier L: climax wing (190) | mix and notes |
|---|---:|---:|---:|---|
| `surfaces` | 22 | 25 | 26 | floors 7 to 8, ceilings 5 to 6, walls 10 to 12, stairs 0 to 1 (no stair sets: the engine draws treads). 128 x 128 torus only where an inlay, medallion or vein path needs it |
| `plats` | 14 | 18 | 20 | about 70% bracketed / corbelled / propped ledges and 30% chain-hung (`chain: true`); a crisp walking line, `h <= 48`, no alpha hole at y = 0 |
| `scenery` | 48 | 60 | 65 | about 55% `floor`, 22% `wall`, 12% `ceil` (hung), 11% `front` (at most 40 px tall). Dense with story |
| `bgobj` | 10 | 13 | 15 | monumental, 100 to 420 wide, up to 360 tall, foot at bottom centre: every one a showstopper |
| `large` | 7 | 9 | 12 | the set pieces players stop and screenshot, 64 to 224 px: spend the most craft here |
| `parallax` | 18 | 22 | 26 | about 65% opaque architectural / horizon strips (used as `r.par` and as `r.bands` back walls) and 35% alpha sky / depth silhouettes; all 512 wide, seamless left-right |
| `extras` | 21 | 23 | 26 | about 45% decals and weathering, 25% trims (frames, lintels, newels, skirting, end caps), 20% columns and piers (up to 130 px), 10% signature light fixtures (2 or 3: `K.candles()` handles the gameplay candles) |
| **total** | **140** | **170** | **190** | every piece usable, no filler |

Tier S: the small Phobos districts (`wharf`, `tanners`, `approach`). Tier M: the standard districts and castle wings (`boneyards`, `magesrise`,
`dukesrow`, `ossuary`, `conservatory`, `menagerie`, `mirrors`, `foundry`, `observatory`, `ramparts`). Tier L: the climax wings (`clock`, `spire`).
The earlier partial libraries (Armoury, Keep, Oubliette) keep what they have and are topped up with 22 extras each (the Keep to 10 large,
the Oubliette to 9). Set `GROUPS` in `tools/art/<area>/index.mjs` to the tier's numbers exactly; `check.mjs` reads them.

## What you own, what you must not touch
* You create and edit ONLY the files of your groups in `tools/art/<area>/` (`parallax.mjs`, `_parallax_a.mjs`, ..., your own kit
  modules `_<group>_kit.mjs`). Write in several part files of about 8 to 12 pieces so a failure loses little. Write each part to
  disk as soon as it works; do not hold everything to the end.
* NEVER edit anything else: not `tools/art/armoury/`, not `tools/art/arealib/`, not `palette.mjs`, `px.mjs`, `deco/*`, `src/`, `assets/`,
  docs. You MAY import from them. If you need a helper, write it in your own `_<group>_kit.mjs`.
* No `git` at all (the lead commits). Do NOT run `bake.mjs` (the lead bakes). Scratch pictures go under
  `/tmp/claude-0/s/649440637527/scratchpad/<area>-<your groups>/`.
* Other builders are writing other groups of the same area at the same time. Do not rely on their files.

## Kits you may import (read-only)
* `tools/art/px.mjs` (`Img`, `rng`, `hash`, `mix`...), `tools/art/palette.mjs` (`ENV`, `ZOMBIE`, `HERO` ramps: **master ramps only**;
  `check.mjs` fails a piece with more than 2% of pixels off them), `tools/art/env.mjs`, `tools/art/tiles.mjs` (`Tex`, `courses`,
  `bond`, `cells`, `weather`, `paint`, `vary3`, edge/ledge/stair helpers; see how `TH.<area>` in it paints the area's tileset),
  `tools/art/deco/_brush.mjs` and `_craft.mjs` (`Shape`, `render`, `box`, `cyl`, `ball`, `chainV`, `chainS`, `cord`, `planks`,
  `bellG`, `flame`...), `tools/art/plats/_kit.mjs`, `tools/art/undercroft_kit.mjs` (scene kit: `bricks`, `ashlar`, `pool`, `shaft`,
  `archHole`, `column`, `water`, `moss`, `flags`, `vignette`).
* The Armoury's kits are good worked examples and you may import them: `armoury/_parallax_kit.mjs` (`Tx`, `pool`, `shade`,
  `sink`, `bricks`, `planks`), `_surfaces_kit.mjs` (torus painting, `box`, `streaks`, `rv`, `blob`, `settle`), `_plats_kit.mjs`
  (`mk`, `topLine`, `fillR`), `_bgobj_kit.mjs` (`bar`, `ring`, `wheel`, `cloth`, `rivets`), `_large_kit.mjs` (`postV`, `beamH`, `oak`,
  `ashlar`, `strap`, `rod`, `swordV`), `_scenery_kit.mjs` (`mk` part-map props). Read `armoury/_scenery_a.mjs`, `_large_a.mjs`,
  `_bgobj_a.mjs`, `_plats_a.mjs`, `_surfaces_a.mjs`, `_parallax_a.mjs` before you write yours.
* Rasterise at the angle needed: nothing is rotated or scaled as a bitmap (ART_BIBLE rule 4). Selective tinted-dark outline, one
  light from the UPPER RIGHT, hard-edged bands, no single-pixel noise, dither only in glow and haze.

## SCALE TO STRAKER (the owner's standing rule) and the numbers to build to
Straker is **64 px tall** (head about 12 px wide, shoulder height about 50, eye line about 56, reach with a raised arm about 80),
about 26 px wide. A tile is 16 px. A doorway is 72 px high, about 44 wide. The castle's own back wall is drawn in **8 px
courses**. Build real objects at real size against him (a man is about 1.75 m: 1 m is about 37 px; 10 cm is about 4 px):
| thing | height in px (real size) |
|---|---|
| stool / low bench / chest top | 16 to 20 |
| chair seat / bench / barrel top / cask on its side | 22 to 28 |
| table or workbench top, anvil top, lectern slope | 34 to 40 (belt) |
| tall cabinet, sideboard, dresser, bookcase | 56 to 80 |
| a barrel standing | 32 to 38; a hogshead 40 |
| a man-sized dummy / armour stand / statue of a man | 60 to 70 (statue on a plinth, up to 100) |
| a lance 3.5 m, a pike 4 m, a halberd 2 m, a banner pole 3 m | 130, 150, 76, 110 |
| a sword 1 m, a spear 2 m, a bow 1.6 m | 37, 76, 60 |
| a shield (heater) 60 cm, a round shield 70 cm | 22 to 26 |
| a helm 30 cm, a head 25 cm | 11, 10 |
| a cannonball (12 cm) / a mace head | 4 to 5 / 6 |
| a horse at the withers / a mule | 60 / 50 (a war horse's head reaches 80) |
| a stair tread (rise 18 cm) | 7 (one 16 px tile is a 43 cm step: stairs in the game are tile steps) |
| a torch or candle bracket | mounted so the flame is 70 to 90 over the floor |
| a door 2 m, a gate 3 m, a portcullis arch 3.5 m | 72 (the game's standard), 100, 120 |
| a window (lancet) | 40 to 60 tall, 12 to 18 wide; a great window 120 to 200 |
| a fireplace opening | 36 to 48 tall; a forge hood about 80 |
Parallax may be a little smaller than life for depth (never so small that a doorway in it could not pass him; a far doorway 56+).
Wall pieces are mounted with their foot 32 to 96 px over the floor (default 48). Ceiling pieces hang from the vault and the engine
keeps 96 px clear under them. Front-layer pieces are drawn OVER Straker: at most 40 px tall. `check.mjs` flags (SCALE) the worst
offenders, but the eye is the judge: render your sheets, look at Straker beside each piece.

## MAKES SENSE and LOOKS REAL (the owner's second standing rule)
Every piece must be an object you could name from the picture alone, built the way the real thing is built, supported (nothing
floats; hung things hang from a chain, hook or bracket that reaches something solid that can bear them; ledges are held up or
chained to the vault), made of a believable material, placed where such a thing really is, drawn side-on like the hero.
Name must match the picture. Mechanical things must work: a wheel has hub, spokes, felloe and an axle; a winch has a drum, a crank
and a pawl; a press has a screw and a bed. Armour is armour (breastplate with a neck opening, armholes, a ridge; lames overlap
lower over upper). Study a real reference in your head before you draw: how it is built, then how it is lit.

### Mistakes the critics already caught on the Armoury (do not repeat them)
* Polearms and tools shorter than the man; work surfaces above his head; cannonballs the size of his head; posters bigger than
  his torso; a table at shin height; round things (rings, chandeliers) drawn as a top-down ellipse in a side-on world.
* Candle look-alikes: the game's candles are breakable furniture. A torch is a wrapped pitch head on an iron bracket with a
  flame; a pale cylinder with a flame IS a candle. A brazier holding glowing coals must light something (use a flame patch)
  or be cold ash.
* Pickup and hazard look-alikes: a gold relic on a plinth reads as a pickup; bright orange or red cells on a ledge read as
  lava; blades hung point-down under a ledge read as ceiling spikes (racks hold blades UP, or sheathed); saturated gold or red
  on the WALKING LINE of a ledge reads as a hazard or pickup. A skeleton or any bright humanoid reads as an enemy.
* "Dither tarps": cloth or mail drawn as single-pixel checker noise. Mail is ring clusters; cloth has folds in three tones.
* Unreadable construction: three red weights dangling under a rack, a pot with feet called a saddle, an anvil swung over the
  walking line like a trap, one chain that falls to nothing. If you cannot name each part, redraw.
* Ledges that float with braces reaching nothing, X trestles over air, an object named for something it does not show
  (a "ballista" ledge with no ballista), repeated stamps (+ marks) on the walking line.
* Fire without fuel, water not level, steam as blocky crystals, grain running across the plank.

## Variety
Thirty textures are thirty. No recolours of one drawing; no two silhouettes you could mistake. Within a group, vary size,
silhouette, material and purpose. Across the area, keep one voice (palette, light, motifs of the area brief). Do not duplicate
the area's existing props (the list is in your area brief). The castle's device is a BELL: carry it somewhere (a bell on a banner,
a clapper, a bell-shaped boss), tastefully, not on everything.

## Work loop (do this; the critics will repeat it)
1. Write the roster of your groups as a comment at the top of your first part file: key, title, size, one line of what and why.
2. Build part by part. After each part: `node tools/art/arealib/check.mjs <area> <group>` (must have 0 problems; heed SCALE flags),
   then render with Straker beside every piece:
   `node tools/art/arealib/sheet.mjs <area> <group> <scratch dir> [first [count]]` and LOOK at the PNGs (Read tool). `ZOOM=3` makes
   a sheet bigger; for bgobj use `ZOOM=2 TAG=_2x`. Fix what is wrong. Compare your sheet with the Armoury's: yours must not look
   lesser.
3. When a group is done, lay pieces together: `node tools/art/arealib/mock.mjs <area> <scratch dir> 1,2,3 2` renders seeded rooms
   from the whole library (an unfinished library: only what exists; fill `tools/art/<area>/scenes.mjs`? NO: the lead composes
   scenes). Look at how your pieces sit against Straker and against each other.
4. Second pass, a hard self-critique as the two critics: SCALE (every piece, with a number), SENSE (name it, is it built right,
   supported, in the right place?), seams, repetition, silhouette variety, light. Fix. Only then report.

## Final report (under 400 words)
Files you wrote; the key list per group; anything you could not finish (be honest: say which keys are weak); any scale
exceptions you chose on purpose and why; the commands you ran last and their result (`check.mjs` line per group).

## ORIGINALITY (the owner's third standing rule: every area looks original and unique)
Each area is its own place with its own visual signature: its own surface families, its own motifs, its own silhouettes. The ChatGPT collections in
`assets/collections/` share a few generator patterns across areas (the same ashlar grid, brick, cobble, fish-scale, plank and iron-grille textures
recoloured), which is exactly what must NOT happen. Rules: (1) design each surface from the area's own world (what is it made of, who built it, what
happened to it), never from a generic pattern with another palette; (2) no layout may appear in two areas: look at `docs/briefs/art-signatures.md` and at the
other areas' sheets (`node tools/art/arealib/sheet.mjs <other area> surfaces <dir>`) before you start and do not repeat what they have; (3) vary the
construction, not just the colour: a different course size, bond, joint, material, wear, motif and scale; (4) at least 70% of your area's pieces must
be things no other area has; shared archetypes (a barrel, a torch bracket) must at least differ in design and character; (5) do not copy or recolour the
ChatGPT pieces; the ChatGPT area set is only a reference for what NOT to repeat.

## OLD NEW COUNTS (the Cloister to the Woods; superseded by TIERED COUNTS above, kept for the record)
parallax **36** (24 opaque, 12 silhouettes) | surfaces **36** (16 walls, 8 floors, 6 ceilings, 6 stairs) | plats **40** (10 chain-hung) | bgobj **30** | scenery **80**
(40 floor, 20 wall, 10 hung from the vault, 10 low front-layer of at most 40 px) | large **12** showpieces | **extras 48** in `extras.mjs` (same item format as scenery):
24 decals (cracks, stains, moss, cobweb corners, leaks, scorch, drips; each its own picture, 8 to 48 px), 12 edge and trim pieces (ledge end caps, wall-to-floor corners,
door and arch frames, a doorway lintel, a skirting), 6 columns and pillars (floor to ceiling heights up to 130, `at: 'floor'`), 6 light fixtures (torch, brazier, lantern, sconce, candelabra holders; a
torch is a wrapped pitch head on an iron bracket, never a pale cylinder; a candle must stand in a holder). The earlier areas (Armoury, Keep, Oubliette) get these extras in a later pass.

## Surfaces may be 64, 128 or 256 square (a 256 only for a hero floor with one big medallion) (square, seamless both ways)
A design that needs more room than 64 px (one large inlay, slabs with individual vein paths, a dado with panels) is painted on a 128 x 128 torus. check.mjs allows 64 to 128 on a side; the sheet tool tiles whatever size it gets. Use 128 only where the design needs it; plain courses stay 64. The painter kit `_surfaces_kit.mjs` of the area may use a size constant (`S`) instead of the literal 64.

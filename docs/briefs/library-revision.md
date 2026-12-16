# Revising an area's art library to the environmental directive

The owner's order (16 December 2026): every area library not yet revised (all but Bellmourn and the Gallowswood) is
revised or remade to `docs/briefs/env-art-directive.md`, one area at a time in play order, each merged before the next;
then the missing libraries are built the same way. This is the ART only: rooms, layouts and builds stay as they are.
Read with `docs/ART_BIBLE.md` (the law), `docs/briefs/area-art-builders.md` (piece formats, scale table, pitfalls),
`docs/briefs/area-art-critics.md` (scale to Straker, makes sense, originality) and the area's own brief
`docs/briefs/art-<area>.md` and `docs/<AREA>_ART.md`.

**The bar.** The revised level art is the minimum: Bellmourn's town (`assets/rooms/bellmourn_*`, painted by
`tools/art/bellmourn.mjs` with the materials of `tools/art/bm_mat.mjs` and the light keys of `tools/art/bm_kit.mjs`) and
the Gallowswood's ground (`tools/art/woods_ground.mjs`). Stone is laid stone by stone, wood has grain and joints, iron has
plate, rivet and rust where weather reaches it, and every surface varies at macro, meso and micro scale.

## The contract: what a revision keeps
The rooms (`src/areas/<area>.js`) use pieces by key, size and anchor, so a revised piece is a drop-in:
* **Same key, group and use** (`at`, `layer`, `kind`, `chain`), and the same thing: a winch stays a winch. Its design,
  construction, material and detail may change completely.
* **parallax**: 512 wide, the same height as before (bands stand on their foot row and layers are placed by height).
* **surfaces**: the same `kind`; 64, 128 or 256 square (a pattern, so the size may change), seamless both ways.
* **plats**: the same `h`; the top row is the walking line (the collision plane) and stays solid end to end; nothing
  sticks up above it; chain-hung kinds keep their eye plates where the chains ran in.
* **bgobj, scenery, large, extras**: the trimmed picture within 6 px (or 10%) of its old width and height, the foot on
  the bottom row (anchor bottom centre unless the item set an `anchor`), a wall piece still fixed to a wall, `flames`
  points moved to wherever the flame now sits. A larger change only for a SCALE finding, and the lead then checks the
  rooms that use it.
* `node tools/art/arealib/review.mjs used <area>` lists the keys the rooms use: those are what the player sees, so they
  are remade first and judged hardest. The others are revised too.

## Who does what
* **The lead** (the session running the area) renders the before set, briefs and runs builders and critics, bakes, runs
  the checks, writes the short revision note in `docs/<AREA>_ART.md`, opens the PR and merges it.
* **Builders** own whole groups (or whole part files of a group) and nothing else; two builders never write one file. They
  paint in code in `tools/art/<area>/` (rewrite a piece's painter in place, or move it to a new part file and drop the
  dead one), render and LOOK at their own work as they go (sheet, compare, tile, mock), and never bake, never touch
  `assets/`, `src/` or another area's files. Shared material painters may be added under `tools/art/libmat/` only
  additively (a new function, or a new option whose default leaves every existing picture byte-identical).
* **Two critics**, concurrently, review only (they never edit): Critic 1, a senior pixel-art and environmental art
  director; Critic 2, a senior environmental technical artist (the directive lists what each judges). They also hold
  the standing rules of `area-art-critics.md`: SCALE TO STRAKER, MAKES SENSE AND LOOKS REAL, ORIGINAL TO ITS AREA.

## The process for one area
1. **Before set** (lead): `sheet.mjs` for every group, `review.mjs tile`, `mock.mjs <area> <dir> scenes`, and
   `node tools/overview.mjs <room> <png>` for the area's rooms (serve first: `python tools/serve.py 8410`).
2. **Vocabulary.** If the area brief has no short artistic vocabulary (style, purpose, materials, silhouettes, palette and
   light temperature, motifs, conditions, state of repair, atmosphere, neighbours), the lead adds one before building.
3. **Representative set first.** Each builder remakes three or four of its pieces (the room-used ones), shows them, and
   only then carries the method through the rest of its groups.
4. **Round 1.** The lead bakes to a scratch dir and renders the after set: `review.mjs compare <area> <group> <base rev>`
   (before | after, grays under, Straker beside), `review.mjs tile` (5 x 5 and gray), `mock.mjs scenes`, and the real
   rooms once baked to `assets/`. Both critics judge every remade piece; each answers in the format below.
5. **Fix and re-review** only what was flagged, with its combinations. At most three rounds, then the lead writes what is
   still open as leftovers.
6. **Ship** (lead): `node tools/art/arealib/check.mjs <area> all` (0 problems), `node tools/art/arealib/bake.mjs <area>`,
   `node tools/art/arealib/catalog.mjs <area>`, `node tools/check_phobos.mjs` or `node tools/check_castle.mjs` (0),
   `node tools/shot.mjs` on a room (no console errors; also `844 390` with `touch=1`), the revision note, PR, merge.

## The critics' answer (under 1200 words)
```
VERDICT: APPROVE | REVISE
FIX NOW: every blocking item: <group>/<key> - the visible problem - the concrete artistic correction
SCALE: <group>/<key> - what is wrong - target px (or "none")
SENSE: <group>/<key> - what does not make sense or look real - the fix (or "none")
REPETITION / SEAMS (technical artist): <group>/<key> - where it shows (sheet, tile grid, room) - the fix
NEXT ITERATION (not blockers): ...
APPROVED (no further review): <group>/<key>, ...
```
Builders report "fixed" too readily: a critic checks every earlier FIX NOW on the new picture before anything else.

## Lessons carried over
Three or four agents at once is about the limit before the usage window trips; write each part to disk as it works.
Batches of twenty to thirty pieces per builder run. The bake trims transparent rows, so a wall piece padded for height
needs an `anchor`. Mirroring, recolouring, rotating or scaling one drawing is not a variant.

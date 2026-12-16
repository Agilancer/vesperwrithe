# Where the area art run stands (16 December 2026)

This is the run described in `docs/briefs/area-art-run.md`. For each library:
1. Five builders build it.
2. Two critics review it, for at most two rounds.
3. It is baked, catalogued and documented.

## Finished (baked, catalogued, approved by both critics)
- **Phase 1 top-ups:** `armoury`, `keep`, `oubliette`.
- **Phase 2, the Phobos districts (all six):**
  - `wharf`, `tanners` and `approach` (Tier S, 140 pieces each).
  - `boneyards`, `magesrise` and `dukesrow` (Tier M, 170 pieces each).
- Each of them has `docs/<AREA>_ART.md`, `docs/<AREA>_CATALOG.md` and a row in `docs/briefs/art-signatures.md`.

## Baked before review was complete (wrapped up early at the owner's request)
- `ossuary` (Tier M, 170): round 1 of the critics ran and every FIX NOW item was made. Round 2 was stopped before it reported.
- `conservatory` (Tier M, 170): built and passing every check, but its critics' round 1 was stopped before it reported.
- Both have `docs/<AREA>_ART.md`, a catalog and a signatures row. Their review is the first thing to finish when the run resumes:
  render `review/<area>-r2` (or `-r1`) and run the critics as in `area-art-run.md`, then rebake.

## Phase 3, the castle wings
Briefs and skeletons are in place for every wing (`docs/briefs/art-<area>.md`, `tools/art/<area>/`).
- **Baked, review to finish:** `ossuary` (code `os`) and `conservatory` (code `cv`), as above.
- **Not started:**
  - Tier M: `menagerie`, `mirrors`, `foundry`, `observatory`, `ramparts`.
  - Tier L (190 pieces): `clock`, `spire`.

Unbaked part files in `tools/art/<area>/` are work in progress. An area is finished only once `assets/<area>/` exists.

## Checks every library passes before its bake
- `node tools/art/arealib/check.mjs <area> <group>` must report 0 problems for every group.
- `node tools/art/arealib/islands.mjs <area>` must report 0. It lays every ledge from its cut frames at runs of 1 to 7, as the game does, and reports art floating free of the ledge.

## Found and left alone
`cinder`'s `cip_wagon_bed` has a small piece of art that floats under its runs of 5 to 7. The Cinder Quarter is a finished area outside this run, so the ledge was not touched.

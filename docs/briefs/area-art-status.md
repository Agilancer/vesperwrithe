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

## Phase 3, the castle wings
Briefs and skeletons are in place for every wing (`docs/briefs/art-<area>.md`, `tools/art/<area>/`).
- **Done:** `conservatory` (code `cv`, 174 pieces): both critics approved in round 3 (18 December 2026); see `docs/CONSERVATORY_ART.md`.
- **Done:** `ossuary` (code `os`, 175 pieces): three critic rounds, the last round's five faults fixed after it; see `docs/OSSUARY_ART.md`.
- **Done:** `menagerie` (code `mn`, 170 pieces): both critics approved in round 3 (18 December 2026); see `docs/MENAGERIE_ART.md`.
- **Done:** `mirrors` (code `mi`, 170 pieces): three critic rounds, approved with one layout rule; see `docs/MIRRORS_ART.md`.
- **Done:** `foundry` (code `fo`, 172 pieces): three critic rounds, approved with one layout rule; see `docs/FOUNDRY_ART.md`.
- **Done:** `observatory` (code `ob`, 170 pieces), both critics approved. See `docs/OBSERVATORY_ART.md`.
- **Done:** `ramparts` (code `rp`, 170 pieces), both critics approved. See `docs/RAMPARTS_ART.md`.
- **Done:** `clock` (code `ck`, 190 pieces), both critics approved. See `docs/CLOCK_ART.md`.
- **Done:** `spire` (code `sp`, 190 pieces), both critics approved. See `docs/SPIRE_ART.md`.

Unbaked part files in `tools/art/<area>/` are work in progress. An area is finished only once `assets/<area>/` exists.

## Checks every library passes before its bake
- `node tools/art/arealib/check.mjs <area> <group>` must report 0 problems for every group.
- `node tools/art/arealib/islands.mjs <area>` must report 0. It lays every ledge from its cut frames at runs of 1 to 7, as the game does, and reports art floating free of the ledge.

## Found and left alone
`cinder`'s `cip_wagon_bed` has a small piece of art that floats under its runs of 5 to 7. The Cinder Quarter is a finished area outside this run, so the ledge was not touched.

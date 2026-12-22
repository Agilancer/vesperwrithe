# The final pass: one area, one session (21 December 2026)

The owner is having the whole game gone over one last time, every area at once, each by its own session. A lead session
merges the work in the order the player meets it. This file is every area session's brief; your prompt names your area.

## What he asked for
> "Start going through each part of the game ... doing a once over visual, design, and "platforming fun" with the attached
> directive and one critic pass. Make sure all the levels and areas make sense VISUALLY (USE YOUR GRAPHIC AND VISUAL DESIGN
> EYES, AND SPACIAL LAYOUTS, ETC.) and are as fun as possible. This is going to be one of the final passes on the game, so
> make it count!!! ... Go as fast as you can, don't waste compute, and make it look 10/10 AMAZING!"

"The attached directive" is `docs/ENVIRONMENT_ART_DIRECTIVE.md`. It is the standard you are held to.

## Read first, once
`CLAUDE.md` (law), `docs/ENVIRONMENT_ART_DIRECTIVE.md`, `docs/WORLD_DIRECTIVE.md` (the level brief and the measured movement
numbers), `docs/LEVEL_DESIGN.md`, `docs/ART_BIBLE.md`, your area's own notes (`docs/<AREA>_ART.md`, `docs/<AREA>_CATALOG.md`,
`docs/briefs/art-<area>.md`) and what `docs/HANDOFF.md` says of your area (`grep -n -i <area> docs/HANDOFF.md`).

## Look before you touch
Serve the game (`python tools/serve.py 8410 &`). Keep every picture in a scratch folder outside the repository.
- The area whole: `node tools/areamap.mjs <area> <dir>`. Each room with its debug marks: `node tools/overview.mjs <room id> <out.png>`.
- Stairs `node tools/stair_sheets.mjs <dir> <area>`, doors `node tools/door_sheets.mjs <dir> <room id> ...`, flags
  `node tools/flag_sheets.mjs <dir> <room ids>`.
- Play it: `node tools/shot.mjs "room=<id>&x=<tile>&y=<tile>" <out> "<script>"` (its header lists the script's verbs: he can
  walk, jump, strike and wait between shots). Walk the critical route from the area's way in to its lord and to each way
  out, then the side rooms. One phone-sized run of each room you change: `... 844 390` with `&touch=1`.

Thumbnails first; crop in only where something looks wrong. Judge from pictures, at native size and at about 4x, never from
source alone.

## The pass
1. **List what is wrong, worst first.**
   - *Visual:* a room that does not read as a real place, or has no identity of its own; pieces floating, clipped,
     overlapping, at head height, at the wrong scale to Straker, stamped in rows or mirrored; platforms that read as thin
     strips, lack a face, an underside or a support, or whose visible edge is not the collision edge; a back wall that fights
     the play layer; visible tiling, seams or banding; flat, noisy or ugly passages; light that contradicts the one light.
   - *Design:* a first view that does not say where to go; a dead end with no reward; dead space; neighbouring rooms built
     to the same arrangement; no landmark where the route needs one; a loop or a short way back that could exist and does not.
   - *Platforming:* a ladder of ledges (a way up is a stair); a blind jump; a jump at the 4-row limit on the main way (climbs
     step 3); the same hop pattern again and again; a climb with no rhythm; a fall that costs a long walk back; foes inside a
     door's safe pocket (150 px) or evenly spaced; an encounter with no shape to it.
2. **Fix them**, layout, composition and placement first, with the area's EXISTING library (look through its catalog before
   you place anything). Repaint a piece (its painter under `tools/art/`) only for a visible art defect, and only that piece.
   Make every room say what it is. Make the route a pleasure: rhythm, a view of where he is going, a reason for each height.
3. **One critic round.** Two review-only subagents at once, each given your folder of pictures, the area map, the movement
   numbers and the area's facts: (A) the art director of `docs/ENVIRONMENT_ART_DIRECTIVE.md` (is it a real, beautiful,
   coherent place at Straker's scale?) and (B) the level designer of `docs/WORLD_DIRECTIVE.md` (is it clear, fair and fun to
   move and fight through?). Each answers `VERDICT: APPROVE or REVISE` and at most 8 must-fix items, worst first, naming
   room and place. Apply the must-fix items. No second round.
4. Render what changed again and look at it yourself.

If a room is already good, leave it alone and say so. Do not invent work and do not rebuild what works.

## What is yours and what is not
- **Yours:** the area's rooms (`src/areas/<area>.js`, or the file your prompt names), its own entries in
  `src/areas/index.js`, its library's painters and their baked output.
- **Not yours:** `src/main.js`, the gate room in `src/phobos.js`, `src/gatescene.js`, `src/audio.js`, `src/roomedits.js`,
  `CLAUDE.md`, `docs/HANDOFF.md`, other areas' files, and every shared system or shared painter (`src/world.js`,
  `src/landmarks.js`, `src/stairs.js`, `tools/art/tiles.mjs`, `tools/art/env.mjs` and the like). If a shared system is at
  fault, do not patch it: say so in your report.
- **Statues, banners, shields, seals and the landmark plate** (`tools/art/panels/`, `tools/art/commissions.mjs`,
  `assets/landmarks/`): leave them alone in this phase. See phase 2 below.
- Never thin out foes or a garrison (`HARD`, `garrison()`): move them, never remove them. A lord's fight is not
  rebalanced. Keep the V and T rule.

## Baking and committing
Art is baked, never hand-edited. Bake with the narrowest tool that covers what you changed (your area's art notes name it;
`node tools/bake_packs.mjs <filter>` bakes one pack), not the whole `node tools/bake.mjs` unless nothing narrower exists. If
you changed a room's shape, run `node tools/bake_stairs.mjs --write`.

`assets/art.json` is one long line and `src/stairplans.js` is a baked table: both conflict on every merge. So commit in two
kinds, never mixed: **source** (rooms, painters) and **baked** (`assets/`, `src/stairplans.js`), and give in your report the
exact commands that make the baked commit again from the source one. The lead runs them again after merging.

Commit small and push to your session's branch early and often, so nothing is lost if a session stops. Do not open a pull
request and do not merge: the lead opens one for each area, in play order.

## Before you report
These must pass (give each one's last line): `node tools/check_rooms.mjs`, `node tools/check_doors.mjs` (0 faults),
`node tools/check_castle.mjs`, `node tools/check_phobos.mjs` (for a district of the city), `node tools/check_scen.mjs`,
`node tools/check_flags.mjs`, `node tools/test_lore.mjs`, `node tools/bake_stairs.mjs` (0 faults). A desktop and a phone shot
of every room you changed must print `no console errors`.

## Report
Call the `send_message` tool with the lead's session id (it is in your prompt) and, in under 300 words: your branch; your
commits (which are source, which are baked); the bake commands; room by room what changed and why; both critics' verdicts
and anything you declined, with the reason; each check's last line; what you leave for the handoff notes; and **the
heraldry inventory**: every statue, figure, banner, standard, hanging, tapestry, shield, seal or emblem in your area (piece
key, painter file and function, the rooms that show it), marking any that is drawn in flat fills. Then end your turn.

## Phase 2: Velscour's V and the statues (wait for the lead's message)
The owner, the same day, of a flat crowned sentry statue on a landmark plate: "Anything even remotely like this needs to be
completely overhauled and make it look like the knights in the game, but still facing like a giant statue. Make sure the
VELSCOUR "V" is on stuff throughout the game ... like banners, shields on guys like this, etc. cause this is VELSCOUR's
castle and all." One session is building the shared device and the statue knights (`tools/art/heraldry.mjs`,
`docs/HERALDRY.md`). When they are on main the lead will write to you: then merge main and carry them through your area's
plate and library. Not before: every area must wear the same V.

## Added 21 December, after the owner's first look

The owner opened the first merged area and at once found a clock weight hung on two rods that began in mid-air.
Before you report:

- `node tools/check_hung.mjs <your area's room-id prefix>` must print 0 (every `K.pole` rod or chain meets a floor, a
  ledge, the ceiling, another rod or the room's top at its head).
- Look at EVERY room of your area enlarged x3, not only the ones you changed, for anything that hangs from nothing or
  stands on nothing: rods, chains, lamps, banners, shelves, platforms with no hanger or post, stair ends, props in
  mid-air, things half inside a wall. Fix it; a critic's APPROVE does not excuse one.

## Phase 2 is go (22 December): Velscour's V and the statue knights

The owner's order: anything like the flat crowned sentry statue is overhauled to look like the game's knights (still facing out, as a giant statue), and Velscour's V goes on banners, shields and the like throughout, because it is his castle and his city. The foundation is on main (PR #599). Start once your phase 1 (check_hung and the floating-things audit included) is pushed and reported.

1. `git fetch origin main && git merge --no-edit origin/main` into your branch (I cherry-pick only your own commits). Read CLAUDE.md's heraldry bullet, docs/HERALDRY.md (the rules, then the rows for your area), tools/art/heraldry.mjs and tools/art/panels/_statue.mjs (sheets: `node tools/art/heraldry.mjs <dir>`, `node tools/art/panels/_statue.mjs <dir>`).
2. Your landmark plate (`tools/art/panels/<area>.mjs`): repaint it WHOLE with the atelier (`panel.atelier = true`; the Keep is the worked example). No flat circles, stars or polygons left; any figure is a statueKnight or modelled sculpture; hangings are V banners; the moon-and-star and sun devices go. Bake `node tools/art/commissions.mjs <area>`, compare with `node tools/art/panels/_sheet.mjs <area> <dir> old.png`, and look at it IN its rooms.
3. Your area library's pieces in the HERALDRY.md rows (banners, shields, hatchments, seals, statues, flat figures): repaint them with the kit, statues to the standard of the game's knights. Bake `node tools/art/arealib/bake.mjs <area>`.
4. Rules: liveries are gold on blood red, gold on black iron, blood on black; a pale steel V on blue, never gold on blue; nothing of Tessariel's (blue and gold, sun, flame) on Velscour's ground; the V sits where heraldry belongs (banner, shield, seal, keystone, plinth), a few a screen, not wallpapered; trade signs stay trade signs. ART_BIBLE ramps, one light from the upper right, nothing hung from nothing.
5. One critic round (art director + level designer), fix, then check_flags, check_rooms, desktop + phone shots, and report commit ids (source and baked apart) with the bake commands.

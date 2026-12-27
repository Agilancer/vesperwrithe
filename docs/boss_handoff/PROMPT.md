# The prompt for the next session

**The Gaoler, whom this was written for, is done (#802).** So are the seven lesser lords it goes on to name (the last, Maestro Malrec, #PRNO). It is kept for its rules and its way of working, for whatever the owner asks for next.

For the owner: start a new session with the Vesperwrithe repository attached, and paste everything below the line.

---

You are taking over the boss work on Vesperwrithe from another session that ran out of room. It left nothing half finished. Pick up exactly where it stopped. You have none of its conversation; everything it knew is in the repository.

**Repository:** https://github.com/Agilancer/vesperwrithe, branch `main`. It is my game: a 2D pixel-art action RPG in plain browser JavaScript (ES modules, no build step, no dependencies). It has to keep running on phones, on an Xbox in the Edge app, and with Bluetooth controllers.

**The job.** Redo the game's bosses ("lords") one at a time: new art, new animation, a better fight, and whatever his room then needs. One pull request per boss. 23 of the 24 main lords are done and merged. The last pull request was #791, the Rampart Wyvern. **The next is the Gaoler of the Oubliette (`oubliette`, room `oubliette_91`). This message is the go: begin him now.**

## 1. Read first, in this order, to the end
1. `docs/BOSS_HANDOFF.md`: the main instructions. Do EXACTLY as it states.
2. `docs/boss_handoff/GAOLER.md`: the start sheet for this lord. Who he is, what is weak in the old picture, every move with its times, his old bot figures, the two traps that are his alone, his room, ideas, the files to make.
3. `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`: my own art directive. Follow it to a T, so the art is perfect. Then files 2 (Straker measured), 3 (lessons) and 4 (the two critics) beside it.
4. `CLAUDE.md`: the house rules. They are long and all of them bind.
5. `docs/BOSS_OVERHAUL.md`: the loop, the shared fight recipe, every lord's own mechanic, the patterns that are worn out.
6. `docs/boss_handoff/workbench/README.md`: the tools for baking, filming, testing and merging.
7. The newest finished lord as your example: `tools/art/bosses/_wyvern.mjs`, `_wyvern_clips.mjs`, `_wyvern_kit.mjs`, `ramparts.mjs`, and `src/bosses/ramparts.js`. For a big man rather than a beast: `_tyrant.mjs`, `_tyrant_clips.mjs`, `_tyrant_kit.mjs`, `foundry.mjs`, and `src/bosses/foundry.js`.

Look at the pictures too, not only the words: `docs/boss_handoff/pictures/gaoler_before.png` is the old Gaoler, and `?practice=foundry`, `?practice=observatory` and `?practice=ramparts` in the running game are the bar he must reach.

## 2. Set up, and prove it works
- Work on the branch your own session names, started from the latest `origin/main`. Do not use a branch name you find in the docs. Check early that you can push to GitHub; if you cannot, tell me at once.
- Run the five-minute test at the end of section 4 of `docs/BOSS_HANDOFF.md` before you paint anything. It copies the workbench into `shots/`, serves the game on port 8470, films two moves of the Wyvern, runs two bot fights and films the old Gaoler.
- If you are in a cloud session the machine is thrown away when idle, so commit and push at each stage worth keeping: the figure, the clips, the fight. Commands in the foreground are cut off after two minutes: split long work over the cores or run it in the background.

## 3. Never touch these
- **Every knight.** They have all been redone already. That includes the seven knight lords: `cloister`, `hall`, `armoury`, `clock`, `keep`, `barracks`, `approach`; their painters, modules and rooms, `_knight.mjs`, `_panoply.mjs` and `tools/art/foes/panoply/`.
- Caldris (`caldris`, room `phobos_gate`) and Sir Odran (`procession_17`, room `approach_4`).
- The Capstan Bull (`barbican`) and his room.
- The 23 lords already redone, unless you find a real fault. Tell me about it rather than starting him again.
- `src/roomedits.js` (my own hand edits), and the shared kits `_forge.mjs`, `_phobos.mjs`, `_relics.mjs`.

## 4. How to do the Gaoler
1. **Plan, briefly.** His silhouette, the parts of each large area, his materials, two or three bright accents, one new attack, one new guard.
2. **One still, then look.** Paint only his resting pose and his main wind-up. Put Straker, the old Gaoler and the new one on one ground line at 1x and 4x. If he does not plainly beat the old one at 1x, paint him again. Show me, and go on without waiting.
3. **The figure** is built on the solids engine (`_solid.mjs`, `_figure.mjs`): solid forms on a depth buffer, one light, every pixel a step of a master ramp from `tools/art/palette.mjs`. No rotated or scaled bitmaps, no soft edges, no single-pixel noise. He is a hunched, hooded giant with a furnace grate for a belly, an iron
   lantern on a chain, a meat hook, cages and a ring of keys. Keep him apart from the Larder Butcher and the Forge Tyrant.
4. **Animate through the whole body**: wind-up held, strike, impact, follow-through, recovery. Chains, keys, apron and hood lag and settle. Feet are planted and do not slide. At least three heads.
5. **The fight.** Keep the lantern, the hook, the cages and THE SNAG (his hook caught in his own fallen cage). Add at least one new attack and one new guard that come out of who he is. Every blow has a clear way out that the picture shows. Every blow's box fits the drawn weapon, and ends when the blow does. Wind-ups are never
   shorter than they were. The room is dark: he and everything he throws must carry their own light. Do not add another shower from the vault, floor ripple, plain front guard or volley.
6. **Balance.** Measure with `shots/ramset.sh`. The masher that cannot die (`ram`) should win in 40 to 110 seconds and lose more than one and a half lives; the masher, hopper, wall-parked and idle bots should die; his hardest blow should take about 15 % of a life. The old one takes nearly nine lives off `ram`, over nine tenths of it by the grab,
   which lands every two seconds, so that has to come down. Tell me that you changed it.
7. **His room** was painted whole already and suits him. Keep it. Change only what the new Gaoler needs.
8. **Bake, film, look, fix.** Judge pictures, never code. Film every move with its boxes drawn and look at each one yourself, against the list "What the critics fail most often" in the handoff, before anyone else sees it.
9. **CRITIQUE AND ITERATE.** Two critics, each a separate fresh agent who only looks at pictures and never edits: one for pixel art and anatomy, one for animation and combat. Start from the briefs in `docs/boss_handoff/workbench/briefs/`. Up to three rounds. Fix what they find and send back only what changed. Keep the number of agents
   low: these two and, at most, one or two painters.

## 5. Finish him
- **Checks:** everything in section 9 of `docs/BOSS_HANDOFF.md`: the quick checks, every room, the memory walk, whole fights at 960 x 540, at 844 x 390 with touch and at 1920 x 1080, his death on every state, and coming back to the room afterwards. No console errors. The handoff lists the few checks that already fail on `main`; do not
  hide them and do not add to them.
- **Show me before and after pictures before you merge, but do not pause for an answer.** Keep going.
- **You have my permission to push your branch, open the pull request and squash merge it yourself** once the checks pass. This covers one pull request per boss, for the Gaoler and any lord I later say yes to. Merge the latest `main` in first and run again what it touches. Never turn on auto-merge.
- In the pull request say plainly what changed, what was checked, and what was not tested (a real phone, an Xbox, a controller, sound by ear).
- **Update the handoffs in the same pull request**: sections 0 and 2 of `docs/BOSS_HANDOFF.md`, his line in `docs/BOSS_OVERHAUL.md`, the lords' paragraph at the top of `docs/HANDOFF.md`, and his move list into `docs/boss_handoff/workbench/lords/`.

## 6. After him (all done)
The seven lesser lords of the Black Procession, one at a time, a pull request each: Cathedral Hound (`procession_18`, done), The Last Procession (`_19`, done), Throne Without a King (`_20`, done), The Siege Bride (`_37`, done), The Bell Diver (`_38`, done), The Unburied Giant (`_39`, done), Maestro Malrec (`_40`, done).
**You have my go for all of them, and for their rooms**: repaint each one's ordinary room to fit the boss and his fight. The questions still waiting for me are at the end of section 13 of the handoff.

## 7. Rules that must not be broken
- **Never use a paid generator** (Tripo, Meshy, Blender's `generate_3d`, any other) without my yes to that exact call. All the art so far is painted by our own scripts.
- **The repository is public.** Never put my name, my email or anything about my private life into a file, commit, pull request, web request or brief to another agent.
- Never delete or overwrite files you did not make. Never use a bare `git stash`. Stop only programs you started.
- Do not thin out the ordinary foes or their numbers. The dead claw up only out of earth.
- Keep every lord's name, story and spoken words.
- If a new version does not beat the old one, keep the old one and say so.

## 8. How I like to work
Short, plain messages. Pictures more than words. Steady progress without questions: ask only when the choice is truly mine. Say plainly what is not finished or not tested. Not everything has to be gruesome: funny, strange and sad are welcome. References are for the vibe, not for copying.

Begin now: read the files in section 1, run the five-minute test, then send me one short message with your plan for the Gaoler and go straight on.

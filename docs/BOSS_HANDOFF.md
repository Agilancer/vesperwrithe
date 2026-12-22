# Vesperwrithe: hand-off for redoing the bosses

Written 22 December 2026 by the Claude session that has been repainting the enemies, for a Claude on another account. You have none of our
conversation, so everything you need is here, in `docs/boss_handoff/` beside this file, or elsewhere in the repository.

**The job.** Redo the game's bosses ("lords") one at a time: new art, new animation, a better fight, and all the art of the room each one
stands in. Each finished boss is its own pull request. The Capstan Bull is finished and is the worked example.

**First steps**
1. Read this file to the end.
2. Read `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`. It is the owner's own brief. Follow it to the letter.
3. Look at both pictures in `docs/boss_handoff/pictures/`. They show the quality the owner approved.
4. Set up your own worktree (section 4). In it, read `CLAUDE.md` and `docs/BOSS_OVERHAUL.md`.
5. Start with the Chain Duke. Make one still picture of him beside the old one, show it to the owner, and only then animate.

---

## 1. The game and the owner

Vesperwrithe is a 2D pixel-art action RPG in plain browser JavaScript, with no build step. It must keep running on phones, with Bluetooth
controllers, and in the Edge app on an Xbox, where memory is short. The hero is Straker. All art is painted by Node scripts ("painters") under
`tools/art/` and baked into `assets/`. Nobody edits a picture by hand.

- Repository: https://github.com/Agilancer/vesperwrithe (public), main branch `main`
- On the owner's computer: `F:\!   VESPERWRITHE\VesperWrithe Claude Files Redo` (three spaces after the `!`: always quote the path)

### What the owner has said, in their own words
These outrank everything else, this file included. Newest first.

| Date | Words | What it means for you |
|---|---|---|
| 22 Dec | "You shouldn't touch ANY of the knights. They are already done." | No knight, lord or not, is yours. If a lord turns out to be a knight, leave him and say so. |
| 22 Dec | "They don't have to be exact replicas bro, just kinda similar vibe." | The same character at a glance; the details are yours. |
| 21 Dec | "OH THE BULL LOOK SIIIIIIIICK" | The Bull's new look is locked. It is also your bar. |
| 21 Dec | "I LIKED THE WAY THE OLD POACHER DUDES LOOKED. NOT EVERYTHING HAS TO BE GRUESOME." | No added gore, wounds or horror ideas the original did not have. |
| 21 Dec | "Remake all these. Make them more like the originals, but significantly updated with the 5.6 style and using the directive." | Said of four robbers, but it is the taste to work to. |
| 21 Dec | "Be sure to re-do all the art in the room with the bosses as well. Like all the texture assets and placement and what not, and add anything that might be needed asset wise." | Every boss is two jobs: the lord and his room. |
| 21 Dec | "Go through all of the old enemies now too. And re-do all the bosses with Opus 5.6 as well. Tone back on the number of agents." | Use Opus 5.6 and few helpers. |
| 21 Dec | "Don't forget to follow the DIrective to a T AND CRITIQUE AND ITERATE!!!" | The two critics are not optional. |
| earlier | "Be sure to show me before and after before you merge, but don't pause, keep going." | Send the picture, then carry on without waiting. |

The owner's first request also asked for unique attack and defence patterns, and for cloth that moves with physics.

---

## 2. Which bosses

### Already done: do not touch
- **The Capstan Bull** (`barbican`), with his room: [PR #629](https://github.com/Agilancer/vesperwrithe/pull/629).
- **The seven lords who are knights**: `cloister`, `hall`, `armoury`, `clock`, `keep`, `barracks`, `approach`. They belong to another session, which rebuilt them in
  [PR #628](https://github.com/Agilancer/vesperwrithe/pull/628). Leave alone their painters, modules and rooms, `tools/art/bosses/_knight.mjs`, `tools/art/bosses/_panoply.mjs` and `tools/art/foes/panoply/`.

- **Two more knights, by the owner's word above:** Caldris, the Red Vow (`caldris`, room `phobos_gate`) and Sir Odran, the Divided (`procession_17`, room `approach_4`). Leave both as they are in the game. The session that wrote this starts no boss at all.

### Yours: 24 lords, in this order
Files for each: painter `tools/art/bosses/<id>.mjs`, fight `src/bosses/<id>.js`, baked picture `assets/packs/boss_<id>.png`.
The first two come first because the owner asked for the first four areas of the game before the rest. The others follow the journey.

| # | id | Lord | Room |
|---|---|---|---|
| 1 | `chainmarket` | The Chain Duke | `chainmarket_e` |
| 2 | `cinder` | The Burnt Chandler | `cinder_h` |
| 3 | `rookeries` | The Plague Rook | `rookeries_9` |
| 4 | `boneyards` | The Row Warden | `boneyards_f` |
| 5 | `wharf` | The Slough Hermit | `wharf_d` |
| 6 | `tanners` | The Lantern Provost | `tanners_d` |
| 7 | `magesrise` | The Wardwright | `magesrise_e` |
| 8 | `dukesrow` | Duke Ormolu | `dukesrow_h` |
| 9 | `road` | The Sexton of the Vesper Road | `road` (between the city and the castle) |
| 10 | `undercroft` | The Larder Butcher | `undercroft_13` |
| 11 | `chapel` | The Hollow Abbess | `chapel_1p` |
| 12 | `stacks` | The Last Archivist | `stacks_28` |
| 13 | `lab` | The Homunculus Choir | `lab_2u` |
| 14 | `aqueduct` | The Sluice Leviathan | `aqueduct_3f` |
| 15 | `ossuary` | The Bone Colossus | `ossuary_3y` |
| 16 | `conservatory` | Mother Nettle | `conservatory_51` |
| 17 | `alpha` | Vargan the Crownless | `menagerie_5k` |
| 18 | `menagerie` | The Chimera | `menagerie_5m` |
| 19 | `mirrors` | The Reflection | `mirrors_66` |
| 20 | `foundry` | The Forge Tyrant | `foundry_6o` |
| 21 | `observatory` | The Starless Seer | `observatory_7t` |
| 22 | `ramparts` | The Rampart Wyvern | `ramparts_8h` |
| 23 | `oubliette` | The Gaoler | `oubliette_91` |
| 24 | `spire` | Velscour, the Dark Lord | `spire_a3` |

### After those: seven lesser lords of the Black Procession
They stand in ordinary rooms, are painted together in `tools/art/foes/procession/lords.mjs`, and have not been redone.

| id | Lord | Room |
|---|---|---|
| `procession_18` | Cathedral Hound | `chapel_15` |
| `procession_19` | The Last Procession | `ossuary_3v` |
| `procession_20` | Throne Without a King | `spire_9n` |
| `procession_37` | The Siege Bride | `ramparts_7v` |
| `procession_38` | The Bell Diver | `aqueduct_2w` |
| `procession_39` | The Unburied Giant | `approach_6` |
| `procession_40` | Maestro Malrec | `mirrors_5o` |

Ask the owner one thing before starting these: whether the ordinary rooms they stand in are to be repainted too.

**Beware of the word DONE.** The roster in `docs/BOSS_OVERHAUL.md` marks nearly every lord DONE. For your 24 that means the pass before Opus 5.6. They are all still to do.

---

## 3. What to read, and what wins when two rules disagree

1. The owner's own words (section 1), and whatever they tell you from now on
2. `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`
3. This file
4. `CLAUDE.md` in the repository (the house rules, long and binding)
5. `docs/BOSS_OVERHAUL.md` (the loop, the kit, the fight, and what each lord's own mechanic is)
6. For the room: `docs/ENVIRONMENT_ART_DIRECTIVE.md`, `docs/ART_BIBLE.md`, `docs/LEVEL_DESIGN.md`, `docs/HERALDRY.md`, `docs/MEMORY.md`

Three places where these disagree, already settled:
- **Light.** The directive says upper left. The engine's light (`LIGHT` in `tools/art/rig.mjs`) comes from the upper FRONT, the side the figure faces. Follow the engine.
- **Straker's size.** `docs/BOSS_OVERHAUL.md` gives the old Straker, 64 px. He was remade and stands 67 px. Use `docs/boss_handoff/reference/2_STRAKER_MEASURED.md`.
- **"Preserve existing gameplay."** The owner has asked for new attacks and defences, so adding moves is right. The old moves stay about as dangerous as they were.

Also in `docs/boss_handoff/reference/`: the lessons from 118 enemies (3), the critics' brief (4), and the Bull's two critiques and room plan as examples (5, 6, 7). Those were written for another workspace, so paths and
scripts in them that begin with `shots/` are not in the repository. On the owner's computer they can be read, never changed, under `F:\!   VESPERWRITHE\VesperWrithe Claude Files Redo\.claude\worktrees\foes-overhaul\shots\`.

---

## 4. Setting up

**Never work in the main folder.** Several Claude sessions share it. Make a worktree of your own (Git Bash):

```bash
cd "/f/!   VESPERWRITHE/VesperWrithe Claude Files Redo"
git fetch origin main
git worktree add ".claude/worktrees/bosses" -b boss-chainmarket origin/main
cd "/f/!   VESPERWRITHE/VesperWrithe Claude Files Redo/.claude/worktrees/bosses"
export NODE_PATH="$(npm root -g)" PORT=8470     # where Playwright is
python tools/serve.py 8470     # leave it running in the background
```

- For each later boss, make a new branch `boss-<id>` from a fresh `origin/main` in the same worktree, and push it at once so the other sessions can see he is taken. Never name a branch `<area>-remake`: that is how the room-art sessions claim an area.
- Ports 8431, 8447 and 8448 are in use by the enemy session, and several others between 8410 and 8497 by other sessions. Before you trust a port, check that it serves YOUR files.
- `cd` with the full quoted path in every command. The working folder tends to jump.
- On another computer: a full `git clone` (not a shallow one), Node, Python 3, the GitHub CLI signed in, and Playwright with Chromium. `NODE_PATH` must point at the folder Playwright is in.
- Put your own pictures and notes in `shots/` inside your worktree. Git ignores that folder.

---

## 5. How to do one boss

**Before you start.** Run `git log origin/main -- src/bosses/<id>.js tools/art/bosses/<id>.mjs src/areas/<id>.js`. If someone has changed them since this was written, read what they did first.

1. **Know the original.** Read his painter and module whole, his line in the roster, his words in `src/lore.js` and his page in `src/bosses/responses.js`. Film him as he is now:
   `node tools/boss_sheets.mjs shots/<id>_old <id>`.
2. **Write down the plan, briefly.** His silhouette, the parts of each large area, his materials, two or three bright accents, one new attack, one new guard, and the room's idea in two sentences.
3. **One still, then stop and look.** Paint only his resting pose and his main attack's held wind-up. Lay out Straker, the old lord and the new one on one ground line at 1x and 4x. It must plainly beat the old one at 1x. If not, paint it again.
   Do the same for the room: the view he has as he walks in, old beside new. Send both to the owner and go on unless they object.
4. **Animate.** Every clip through the whole body: wind-up held, strike, impact, follow-through, recovery. Chains, cloth, hair and straps lag and settle.
5. **The fight.** Keep his own mechanic. Add at least one new attack and one new guard that come out of who he is. See section 6.
6. **The room.** See section 7.
7. **Bake, film, look, fix.** Judge pictures, never code.
8. **The two critics**, each a separate fresh agent who sees rendered pictures and never edits: one for pixel art and anatomy, one for animation and combat. They judge the lord and the room together. Merge both lists into one, fix, and send back only what changed. Up to three
   rounds, until both approve. `docs/boss_handoff/reference/4_THE_TWO_CRITICS.md` is the brief we used; adapt its paths.
9. **Checks** (section 9), **before and after to the owner**, **pull request**, **merge** (section 10).

### What the critics fail most often
Check these yourself first. Every one has been sent back more than once.
- A blow's box reaches past the drawn weapon, or lasts after the blow is spent.
- Two wind-ups with the same silhouette. Hold each as a black shape beside the others.
- Only the legs move in the walk, or a planted foot slides.
- The last frame of a death is a different body from the one that fell.
- Smears drawn as fat wedges or a second blade. Keep them thin, hard-edged, tapering, and lying on the weapon's real path.
- Rigid things (iron, skulls, wood) change size between frames.
- One "sticker" head used in every pose. Draw at least three.
- Big areas of one flat tone. A 200 px figure needs more parts, not bigger pixels.
- Fists, arms or a weapon crossing the face.

---

## 6. The fight

- **About as hard as now.** Keep his life, damage, reach and speed unless you tell the owner. Measure old and new with `lord_bots.mjs`.
- **Every blow has a clear way out**: duck, slide, jump, step away or strike something. The picture must show which. Straker's body is 54 px high standing, 34 crouched and 22 sliding, and a jump lifts his feet about 70.
- **If the art grows, the boxes must not.** On the enemies, 41 of 129 old blows lost a dodge this way and had to be repaired.
- **Wind-ups are never shorter than they were.** The engine holds a marked blow 10 ticks (20 for a heavy one), so time it in play, not from the frame table.
- **A guard ends by its own clock**, whatever hits it. Heavy blows break it.
- Straker now hits from further off (his sword's blow reaches 70 px), so a guard that watches for his blow must work from there.
- Many lords share a recipe in `src/bosses/openings.js`: they are hurt in full only in a glinting window after their own attack. Keep it.
- A lord has `touch: 0` unless his design needs contact.
- `docs/BOSS_OVERHAUL.md` lists patterns that are worn out across the roster (ripples along the floor, things falling from the vault, front guards, volleys). Do not add another of those.
- If you add, drop or reorder frames, fix every frame number his module reads.

---

## 7. The room

Redo all of it: wall, floor and its edge, ceiling, pillars, door surrounds, ledges and what holds them up, the centrepiece, the light, the props. Then add whatever is missing.
- **Tell whose room it is.** The Bull's is the winch-house, with the capstan he was chained to. `docs/boss_handoff/reference/7_example_bull_room_plan.md` shows how it was planned.
- **The fight comes first.** Walls stay quieter than the lord and Straker. Nothing looks like a ledge, a hazard or a foe unless it is one, and nothing stands in front of a wind-up.
- **The floor, ledges, rings and doors the fight uses stay where they are.** Some lords lay their own ground when they wake: read the module.
- Frame it for the first view as he walks in, and check a phone's narrower view.
- Nothing hangs from nothing, no wind indoors, and no candle light baked into the wall.
- Velscour's V belongs in the city and the castle, painted from `tools/art/heraldry.mjs`, never in Bellmourn or the Gallowswood. Nothing of Tessariel's belongs on his ground.
- `src/roomedits.js` holds edits the owner made by hand. Never edit it, and never paint over their placement.

**How the Bull's was built, as a pattern to copy.** `tools/art/barbican/arena.mjs` and its `_arena_*.mjs` parts paint the pieces, and `winchHouse()` in `src/areas/barbican.js` lays them. The city's other districts were repainted on 22 December with their boss rooms left as they were for this work: in
`src/areas/chainmarket.js` look for `dukesHall` (done since: it is painted whole, `tools/art/phobos/dukeshall.mjs`), in `cinder.js` for `chandlersHall`, in `dukesrow.js` for `dukesGarden`.

---

## 8. Commands

Run from your worktree, with `NODE_PATH` and `PORT` set and your server running. Replace `<id>`.

| What | Command |
|---|---|
| Bake the lord (about a minute) | `node tools/bake_packs.mjs boss_<id>` |
| Bake only his room's own pieces | `node docs/boss_handoff/scripts/bake_arena.mjs <id>` |
| Film the fight and make the review sheets, new beside old | `node tools/boss_sheets.mjs shots/<id> <id> origin/main` |
| Balance: win rate, time, his biggest hit | `node tools/lord_bots.mjs <id>` |
| Do his feet slide | `node tools/foot_slip.mjs lords <id>` |
| Does he die cleanly | `node tools/roster.mjs shots/roster none <id>` |
| A still in the real fight (he must be walked toward the lord; try `down:right` if he starts at the left) | `node tools/shot.mjs "practice=<id>" shots/a "wait:30 down:left wait:100 up:left wait:40 shot"` |
| The same at phone size | `node tools/shot.mjs "practice=<id>&touch=1" shots/b "wait:30 down:left wait:100 up:left wait:40 shot" 844 390` |
| The whole room as one picture | `node tools/overview.mjs <room id> shots/room.png` |
| His death, tick by tick (no black flash) | make the folder `shots/r2`, then `node docs/boss_handoff/scripts/_lorddeath.mjs <id>` |

- **The film stops short on at least three city lords.** Tried on 22 December with the Chain Duke, the Burnt Chandler and the Plague Rook, `boss_sheets.mjs` ended with "NOT DEAD" and never showed their second half. The Larder Butcher filmed to his death. Part of the cause is that its scripted
  cuts land while the lord is shut (`src/bosses/openings.js`); setting `e.openT = 60` just before the tool's two `FO.hitFoe` calls gets the Chain Duke as far as his change of phase, but not to his death. I did not find the rest. Mend this first, because you need it for the first three lords. `_lorddeath.mjs` does bring the Chain Duke
  down, so start from how it plays. `roster.mjs` also reports `killed false` for him today, for the same kind of reason.
- `foot_slip.mjs` printed nothing for the Chain Duke and the Burnt Chandler. No line means nothing was measured, not that the feet are good. Judge the walk from the film.
- Practice mode refuses only the Bull. To see him: `?play=new&room=barbican_c`, then walk left.
- `tools/shot.mjs` must print `no console errors`.

### Traps
- **`node tools/art/arealib/bake.mjs <area>` empties `assets/<area>` first** and does not know about arena pieces, so it deletes them. It would wipe out the Bull's room. Use `docs/boss_handoff/scripts/bake_arena.mjs` for arena pieces. If you must run the other one, look at `git status` afterwards.
- Never run the whole `tools/bake.mjs` for one boss.
- `assets/art.json` is a single long line, so git cannot merge it. Get the three versions with `git show :1:assets/art.json`, `:2:` and `:3:` into files, then run
  `python docs/boss_handoff/scripts/_merge_art.py base.json yours.json main.json assets/art.json`. Where both changed one entry it takes main's and says so: bake your lord again afterwards.
- Do not edit shared kits: `_forge.mjs`, `_phobos.mjs`, `_relics.mjs`. Other lords are baked from them. Put what you need in your own painter.
- Rooms that are painted whole (`tools/art/rooms.mjs` lists them) must be baked again with `node tools/bake_rooms.mjs <room id>` if their layout changes.
- One picture may be at most 2048 px on a side.

---

## 9. Checks before every merge

Run these four at a time, not one after another. All of them passed on main on 22 December.

`check_castle` `check_phobos` `check_doors` `check_flags` `check_scen` `bake_stairs` `check_materials` `check_vigil` `check_kit` `test_lore` `test_original_lords` `test_attack_art` `test_encounter_art` `test_encounter_pixels` `test_encounter_rigs` `check_enemy_techniques`
(each is `node tools/<name>.mjs`; `bake_stairs` without `--write` only reports)

Then the slow ones, in the background: `node tools/check_rooms.mjs all` (every room clean) and `node tools/mem_walk.mjs all 2` (memory must level off; on 22 December it peaked at 386 MB).

Then play it: a whole fight to his death, both phases, leaving by both doors, at 960 x 540 and at 844 x 390 with `touch=1`, with no console errors.

**Already failing on main, not your doing:** `check_portents`, `check_carnage`, `check_wake`, `check_glutton`, and `check_hung` (13 rods in 7 rooms of the laboratory, aqueduct and others). Your own room must add none.

---

## 10. Pull request and merge

1. Send the owner a before-and-after of the lord and of the room, at exact pixels. Do not wait for an answer unless they object.
2. One pull request per boss. Say in plain words what changed in the lord, the fight and the room, what was checked, and **what was not tested** (a real phone, a controller, the Xbox, sound by ear).
3. Fetch main again just before merging. If it moved, merge it in, bake again and rerun the checks it touches.
4. Merge with `gh pr merge <number> --squash`. Do not turn on auto-merge.
5. Add his new moves to his line in the roster of `docs/BOSS_OVERHAUL.md`, in the same pull request.

Get the owner's go-ahead for pushing and merging in your own conversation. The opening message in section 13 gives it.

---

## 11. Rules that must not be broken

- **Never use a paid generator** (Tripo, Meshy, Blender's `generate_3d`, or any other) without the owner's yes to that exact call. Give the tool, its main options and the estimated credits first. All the art so far is painted by our own scripts.
- Never put the owner's name, email or other private details into anything sent outside.
- Never delete or overwrite files you did not make. Never use a bare `git stash`: all the worktrees share one stash.
- Stop only programs you started.
- Colours come only from the master ramps in `tools/art/palette.mjs`. No rotated or scaled bitmaps, no soft edges, no single-pixel noise.
- Do not thin out the ordinary foes or their numbers. Those are the owner's.
- The dead claw up only out of earth.
- Keep every lord's name, story and spoken words. The Bull never speaks.

## 12. Working with the owner, the other sessions and the allowance

- The owner likes short, plain messages, pictures more than words, and steady progress without questions. Ask only when a choice is truly theirs.
- Say plainly what is not finished or not tested. If a new version does not beat the old one, keep the old one and say so.
- **Other sessions were at work on 22 December:**
  - the enemy session: ordinary enemies;
  - the knight session: all the knights and the seven knight lords, finished;
  - two room-art sessions, repainting the areas themselves. One goes forward from the Vesper Road, the other backward from the Throne Spire. They have been told to leave the lords' arenas alone, so those are yours. A remote branch `<area>-remake` that is not yet merged means that area is being painted right now.
- Two of your rooms are not on their list of arenas: `road` (the Sexton's) and `menagerie_5k` (Vargan's). They may repaint those as ordinary rooms. Look at `git log` and the remote branches before you paint either.
- Match your room to its area as it looks on the day you start. If that area is being repainted at that moment, do another boss first.
- **Keep it lean.** One boss at a time. At most two painters at once (one for the lord, one for his room), then the two critics. Give each a short brief that names the files, so it need not search. Have them crop pictures before looking, and never read a file twice.
- I have no measured figure for what one boss costs. Note your usage before and after the Chain Duke and tell the owner, so they can plan the rest.

---

## 13. Opening message for the owner to paste

> In the Vesperwrithe repository (https://github.com/Agilancer/vesperwrithe, branch `main`), read `docs/BOSS_HANDOFF.md` to the end and follow it. Redo the bosses it lists as yours, one at a time and in its order, each with all the art of its room. Start with the Chain Duke. Follow my directive to a T, critique and iterate. Show me before
> and after pictures of each boss, and don't pause for an answer. You may push, open a pull request and merge each boss once its checks pass. Never use a paid generator without asking me first.

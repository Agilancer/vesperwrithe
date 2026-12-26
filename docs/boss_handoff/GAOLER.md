# The Gaoler of the Oubliette: how the old one was

**He is done (#802, 26 December 2026).** What he is now is his line in the roster of `docs/BOSS_OVERHAUL.md`; `pictures/gaoler_old_and_new.png` shows both. This sheet is kept because it shows what a start sheet for a lord should hold: the old fight measured, move by move, before anything is painted.

Written 26 December 2026. He has **not been begun**: everything below was read or measured on `main` at `18981810`, so you need not find it again. If `git log 18981810..origin/main -- src/bosses/oubliette.js tools/art/bosses/oubliette.mjs tools/art/castle/oubliette.mjs src/bosses/openings.js`
prints anything, read that first.

**The old one, filmed:** `docs/boss_handoff/pictures/gaoler_before.png` (a still at 3x, his room lit, two pictures of each move at 1x). It is your "before".

## Who he is
The keeper of the pit, grown huge and bent down there in the dark. A leather hood with two slits of fire, sallow arms as thick as a man, iron cuffs with broken chain on them, a ring of keys at his belt, a leather apron, an iron furnace grate where his belly was, a great iron lantern on a
chain that he swings as a flail, a meat hook on another. He is hunched: about 130 px tall as he stands, half as tall again if he ever straightened. His words, kept as they are: "EVERY CELL IS FULL. I WILL MAKE ROOM.", at half life "DOWN YOU GO. NOBODY COMES UP." (`src/lore.js`), and on the Second Night
"I SAID NOBODY COMES UP. YOU MADE A LIAR OF ME." (`src/night.js`).

**What is weak in the old picture** (look at it): the body is one brown from hood to shin and sinks into the wall behind him; the arms are plain tubes; the head is a lump with no reading as a hood; the grate is a small patch, not the thing you look at; the feet are two grey wedges; the whole of him has four or so
silhouettes, and `reach`, `yank`, `whirl` and the grab share nearly the same one.

## The fight as it is (`src/bosses/oubliette.js`, 287 lines)
`lean({...})` from `src/bosses/openings.js`: life 420, attack 9, defence 3, 440 experience, body 30 x 128 (its hurt box is worked by hand: 60 x 128, 110 tall when bent), `armour`, no hurt by touch, weak to holy and stab, resists fire. Half life changes him to the second phase; all his timings then run 1.3 times as fast.

| Move | What happens, in ticks (60 a second) | The way out |
|---|---|---|
| Flail | whirls the lantern over his head 44, brings it down 104 px before him in 12, lies there 18, hauls back 14 | out of its reach, or behind him |
| Hook | draws back 34, throws at 7.5 px a tick at his chest; if it bites it drags him in (30 ticks) and a quick flail follows | duck or jump; or stand behind a fallen cage |
| Cages | reaches 22, yanks: 3 marks (4 in the second phase) 78 px apart round Straker, down 56 ticks later; each stands 380 ticks | off the marks |
| Grab | two blows running in his face while he is shut: a crimson tell of 28 (22), snatches 92 px before him for 0.17 of a man's life | back off, or behind him |
| Smash | at half life: breaks the lantern on the flags; five patches of oil burn for about 13 seconds | off the oil |
| Furnace (second phase) | stokes 36, then fire rolls along the flags for 54 ticks, low | jump it, or be on a shelf |
| **The Snag** (his own undoing) | a Hook thrown past a fallen cage catches in it: he hauls 26, is pulled onto his face, lies there 130 | this is the reward. **Keep it** |

He picks by distance: under 190 px flail or cages, under 380 hook or cages, beyond that cages. `layout(W, F0)` lays his shelves (12 to 26 % of the room's width from each wall, 5 tiles up; the middle one 9 up; two at 13, one at 17). Keep them.

**Old numbers**, measured 26 December (`shots/ramset.sh`, sword44, one fight each):

| Bot | Result |
|---|---|
| masher | dies at 15 s, the lord at 86 % |
| hopper | dies at 16 s, the lord at 92 % |
| parked at the left wall / right wall | die at 33 s / 32 s, the lord untouched |
| idle | dies at 26 s |
| reader | dies at 37 s, the lord at 76 % |
| ram (the masher who cannot die), five fights | two wins, at 102 and 108 s, losing **8.2 and 8.9 lives**; three out of time at 110 s with the lord at 2, 2 and 8 %, about 9 lives |
| His hardest blow | 77 of 440 (17.5 % of a life): the grab |

So he is the **hardest on a plain masher of any lord measured** (the Wyvern takes 1.3 to 2.0 lives off the same bot), and it is all the grab: three logged fights gave 47, 54 and 54 grabs that landed, one every two seconds, 73 to 77 points each, 92 to 95 % of everything the bot lost. Two blows in his face bring it, and a masher never stops striking.
The mark for a remade lord is: ram wins in 40 to 110 s and loses more than one and a half lives; masher, hopper, parked and idle die; hardest blow about 15 %. Bring him toward that: a rest of several seconds before he can grab again, a grab that comes on a later blow, or a grab that throws a man out of reach. It makes him easier for the masher, so **say so to the owner** in the pull request.

(To count what hurts Straker, add up the `-<points> <his pose>/` lines in the bots' logs, `shots/<id>/bots/*.txt`. The `dmg {...}` line the script prints is the other way about: what the bot did to the LORD, by the state he was in.)

## Two traps that are his alone
1. **His room is dark, and he carries his own light.** `r.dark` is true for every room of the Oubliette. Before anything of his can be seen it needs a pool: `e.glows` (his array of 14 `[x, y, radius]`, rewritten in place each tick by `lights()`), and `glow: <radius>` on a shot. `gloom()` in `src/gloom.js` cuts the pools
   out of the dark (0.8 of it, 0.5 once the player has the Lantern relic), so judge him with the pools on, in the real room, and never only on a flat sheet. Every new piece (a cage, sparks, the fallen keys, fire) needs a pool or it is not there. `darkPools` in `src/main.js` holds 47 pools for the whole screen, the room's own flames after his, so his 14 are about his share.
2. **A fight against him is told in several files beside his module.** After changing his moves, look at each:
   - `src/bosses/responses.js`: his guard and two answers (`'Cage lock','Manacle','Prison bars'`, a front guard in fire, about line 115), its emblem (376) and what flies off it (461). Hold every cell of it to what the new picture shows; the Wyvern's lines there show how a lord limits his guard to the poses that have a picture for it.
   - `src/attack-art.js`, the table `original` (line 51): `'iron jade chain hook lock grate'` is his, the colours first. `jade` is a cold green that nothing of his has; a flame colour suits him better (the Wyvern's line was changed the same way). The other `oubliette` line, in `heraldry` just above it (`'jade pearl chain hook mist tide net
     lock salt'`), belongs to a different roster that only `?lords=vespers` shows, as do `covenant.js`, `duels.js`, `specials.js`, `sigils.js` and `rites.js` in `src/bosses/`. Leave all of those alone.
   - `tools/lord_bots.mjs` line 28: `READ = { oubliette: { behind: 56 } }` is where the reader stands. Change it if his reach changes.
   - `src/accents.js` (a drip and a glass light in the room), `src/races.js` and `src/encounters/oubliette.js` (his room is `calm` and empty). Leave these.
   - `src/lore.js`, `src/night.js`: his words. Leave these.

`tools/check_faces.mjs` reads ordinary foes only, no lords, so there is nothing to add there. His hood covers his face: draw the hood as a hood, with a brow, two eye slits and a jaw pushing the leather out, on a skull in the right place under it.

## His room (`oubliette_91`, `tools/art/castle/oubliette.mjs`, about line 74)
Painted whole in #720: 1280 x 400, floor at y 368, the walled furnace at x 640 ("the furnace his own belly was made after"), hanging cages at x 262, 484, 796, 1018 and two small ones at 120 and 1160, the beam they run on at y 50, key boards at 450 and 756, a block with an axe at 906, a table with a
giant's supper at 300 to 404, cells at 96 and 1184. It is good and it suits him. **Keep it.** The brown ochre pier and key board stand right behind him at the start: that is one reason he sinks into the wall, so make him separate by value (a dark hide with a cold lit edge, hot grate) before you touch the wall. If you do change it:
`node tools/bake_rooms.mjs oubliette_91`.

## Ideas, not orders
- **A new attack that comes out of who he is: he locks Straker up.** A gibbet cage let down over him on a slow, clear mark shuts on him; three blows from inside break it, or he is dragged. One cage, never a volley.
- **A new guard:** he pulls a cage down between them and stands behind it, one fist through the bars; a heavy blow knocks it back onto him, or its own clock ends it.
- **A second undoing beside the Snag:** the cages hang from a beam by chains he has to yank. Get him to stand under one of his own and strike the chain, or have him yank while he stands on the mark.
- **Second phase:** the lantern broken, the only light in the room is his belly and the oil. Let the grate be the thing you watch: it brightens before each blow, so the light itself is the tell.
- **Silhouettes to keep apart:** the whirl (one arm high, chain a ring over him), the hook (body twisted back, arm behind), the yank (both arms up on two chains), the grab (free hand low and open), the stoke (both hands on the grate's doors), the smash.
- Keep away from the two big men already done: the Larder Butcher (cap, apron, moustache, cleaver; `src/bosses/undercroft.js`) and the Forge Tyrant (bellows, sledge; `src/bosses/foundry.js`). He is the hunched one: his head is never his highest point.
- Not another shower from the vault, not a ripple along the floor from a slam, not a plain front guard, not a volley to be knocked out of the air. Those are worn out across the roster (`docs/BOSS_OVERHAUL.md`). The three falling cages are his already; keep them, and add no more.
- He need not be gory. The owner: "NOT EVERYTHING HAS TO BE GRUESOME". Heavy, sad, a little funny in his fussiness about his keys is as good.

## The files to make
`tools/art/bosses/_gaoler.mjs` (figure), `_gaoler_clips.mjs` (keys), `_gaoler_kit.mjs` (lantern, hook, chain, cage, fire, oil, keys), `oubliette.mjs` (the bake, replacing the old painter), `tools/art/packs/oubliette.mjs` for his other sheets (`boss_oubliette_hot`, `boss_oubliette_loose`), those names in the list of
`tools/bake_packs.mjs`, `src/bosses/oubliette.js` rewritten over the same `lean` recipe, and `shots/lords/oubliette.mjs` (his moves by name, for the films; copy the shape of `lords/ramparts.mjs`), which goes into `docs/boss_handoff/workbench/lords/` at the end. Copy the Wyvern's four painters for the shape of each file and the Forge Tyrant's
(`_tyrant.mjs`, `_tyrant_clips.mjs`, `_tyrant_kit.mjs`) for how a big man is built.

## To film the old one again
```bash
cp -r docs/boss_handoff/workbench/. shots/        # once
node shots/lordmoves_old.mjs oubliette_old shots/oubliette/old0 "flail,hook" 0     # 0: no boxes, 1: boxes. Also idle walk cages grab smash vent death
node tools/overview.mjs oubliette_91 shots/oubliette/room.png
python3 shots/oubliette/before.py                 # lays them out as shots/oubliette/before.png (needs Pillow)
```
Do this from a checkout that still has the OLD Gaoler (this commit): once his files are rewritten, serve an old checkout on a second port and set `PORT` to it.

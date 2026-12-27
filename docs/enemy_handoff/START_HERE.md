# Start here: carry on with the enemies

Written 26 December 2026 by the session that did the last 160 of them, for whoever takes over, with none of our conversation. `docs/ENEMY_HANDOFF.md` is the whole hand-off and stays the law; this page is the short road into it: where things stand, what to do first, how, and what is loose. Keep it true: change it in the pull request that changes the state.

## 1. Where things stand

- **Groups 1 to 15 are done and merged (27 December).** The owner has said yes to the twenty that were left to ask about ("Yes to all!"). They are groups 13 to 16, below; group 16, the last five, is free: nobody has begun it. The last group was group 15: five of the Vigil in full armour.
- **5 enemies** still have the original game's pictures: the last of the Vigil in full armour, group 16 below (`pictures/in_armour_ask_the_owner_first.png`; the other thirteen of that picture are done). All sixty there were before group 1, by name: `pictures/the_sixty_left_originals.png`.
- **18 more** stand in no room. Leave them unless one is given a post.
- **The "again" list** (36, section 2 of `ENEMY_LIST.md`): not ours, because of the owner's words "Make sure you don't update monsters/enemies that already have updates." Ask before touching one.
- Never: the 36 knights, any boss, the seven lords of the Procession, `rootmaw`, `bosun`, `tidepriest`, `frostarcher`, `lich`, `astronomer`, the Capstan Bull, any room art.

## 2. The order, a pull request to each group

By family, so that a group shares its old file, its flight or its gait. Only one standing key of each was looked at to make this list, so look at all their clips first, and move one to the end if it is already too good to beat.

| Group | Kinds | Old family file | Start from (already remade, look at how they were done) |
|---|---|---|---|
| 1, done | `emberkite` `inkray` `molarfly` `pinpriest` `rosaryfinch` | `portent1` (all fly) | `falcon`, `raven`, `belfryowl`, `carrioncrow`, `moth`, `blowfly` |
| 2, done | `choirdodo` `fleamheron` `gallowibis` `keystrider` `velvetfan` | `portent5` (birds on foot) | `cockatrice`, `plaguebeak`, `crow` |
| 3, done | `briarhart` `mirelynx` `pallsteed` `saltbison` `shiverbun` | `portent4`, `portent0` | `hornbrute`, `bear`, `quillhog`, `twinhound`; fur: `redo/wolves/` |
| 4, done | `gibbetmoon` `kelpieflame` `mourninglace` `pearlwidow` `squidcrown` | `portent3` (all hang in the air) | `stormspirit`, `angler`, `flitter` |
| 5, done | `adderquill` `clotrose` `kingbolete` `pailworm` `tripepipe` | `portent2` (all rooted) | `pitcher`, `frillspitter`, `centipede` |
| 6, done | `sawhelix` `scaldpot` `eelsurgeon` `mousquet` `gallwing` | `portent0`, `portent6`, `hellbrood` | `embertortoise`, `putto`, `locust` |
| 7, done | `bonevise` `clamprelic` `crookjaw` `ironrook` `organmite` | the Vigil: **read section 4 first** | `irongolem`, `basilisk`, `raven` |
| 8, done | `gravewheel` `lanternwyrm` `roselance` `starwarden` `hellcoil` | the Vigil, `hellbrood` | `clockowl`, `pendulum`, `twinhound` |
| 9, done | `glasslung` `gutspool` `hivesexton` `tollhusk` `brineclaw` | `wake0` to `wake3` (dead men with a thing) | `jawjack`, `plaguedead`, `drowned`, `fettered` |
| 10, done | `pallchoir` `rackwalker` `sumpglutton` `charnelape` `dirgeorgan` | `wake2`, `wake4`, `glutton`, `portent7` | `bonegiant`, `bloat`, `anvilhead` |
| 11, done (`oastfather` with group 14) | `ossuarch` `ironmaw` `rimeback` `treant` `oastfather` | `razorbacks`, `plants`, `portent7` | `redo/razorbacks/`, `snowgolem` |
| 12, done (`vesperwing` with group 14) | `duskrend` `rimehowl` `ironsting` `vaultweaver` `vesperwing` | `moonfang`, `carapace`, `silk`, the Vigil | `redo/wolves/`, `scorpion`, `redo/silk/` |
| 13, done | `boneguard` `risewarden` `sluiceguard` `ironsword` `ironhalberd` | `soldiery` (one table of clips and one fight between them) | the knights' rig, from a file of your own; `redo/soldiery/_guard.mjs` |
| 14, done | `oastfather` `vesperwing` `veilrazor` `standardbearer` `duellistduke` | `portent7`, the Vigil, `lords` | `redo/portent7/`, `redo/vigil/_base.mjs`; for a man in plate `redo/soldiery/_harness.mjs` |
| 15, done | `ashmantle` `candlemass` `chimesplitter` `frostprior` `gibbetkey` | the Vigil | group 14's: `redo/vigil/_men.mjs`, `src/foes/redo/_watch.js` |
| **16, next and last** | `gildedasp` `ironabbot` `ivoryhart` `oxbell` `tidehook` | the Vigil | group 15's: `redo/vigil/_drill.mjs` for the old blows, `src/foes/redo/_watch.js`. Thought of for them, nothing made yet: the Asp goes in low along the floor (jump), the Abbot whirls his crook at head height (crouch), the Hart leaps clean over him and comes down behind (walk back under), the Ox lowers his horns and charges, the Tidehook casts his anchor past him and hauls it home (step in, then jump) |

- The last three groups have rich pictures already. If a new one does not plainly beat the old after two tries at the gate, leave the old one in and say so. That is allowed, and expected of some.
- No added gore: the owner's words are "NOT EVERYTHING HAS TO BE GRUESOME". What is already gruesome in groups 9 and 10 is kept no worse.

## 3. The first hour

1. **Read**, in this order: this page; `docs/ENEMY_HANDOFF.md` to the end; `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md` (the owner's law on art, word for word) and `2_STRAKER_MEASURED.md`; `CLAUDE.md`; `docs/enemy_handoff/reference/1` to `4`; `docs/enemy_handoff/scripts/workshop/README.md`.
2. **Set up.** On the owner's computer: section 5 of the hand-off. In a cloud container:
   ```bash
   cd <the checkout>                    # and begin every command with this: the folder jumps
   git fetch origin main && git checkout -B <your branch> origin/main
   git fetch --depth 1 origin e9c27867c0e4b62d38c3e44d1e9183a3b0cb5997 2>/dev/null || git fetch --unshallow origin
   git worktree add ../foes-base e9c2786        # the original game: read only, never changed
   mkdir -p shots && cp docs/enemy_handoff/scripts/workshop/* shots/
   python3 -c "import PIL, numpy"               # both are needed; Playwright and Chromium too
   ```
   A cloud container is thrown away when idle: commit and push what matters.
3. **See that it works**: `bash shots/look_split.sh shots/a.png 3 frost/comet idle,guard lash`, then `bash shots/serve_for.sh node shots/film.mjs shots/b.png jawjack 40 0 6 6 barbican_1 spring force`. Look at both pictures.
4. **See whether anybody was quicker**: open pull requests; `git log --oneline -20 origin/main -- src/foes/redo/index.js`; notes `docs/enemy_handoff/reference/in_progress_task_*.md`. Then claim the five: write such a note and get it onto `main`.
5. **Look at the five originals whole**: `python3 shots/orig_page.py ../foes-base shots/orig.png 2 1800 gildedasp ironabbot ivoryhart oxbell tidehook`, and read their TODAY'S fight in `src/foes/` (the Portents are in `portents.js`, with their beats), never the fight in `foes-base`.

## 4. How one group is made

1. **Painter**: `tools/art/foes/redo/<old family file>/<kind>.mjs`, which exports `bakeKind(only) -> { clips, shots }`. The folder must bear the name of the old painter in `tools/art/foes/`, or the bake does not find it. Whole examples: `frost/comet.mjs` (small, flies), `procession/procession_34.mjs` (four legs), `procession/procession_29.mjs` (a man on legs), `wake0/jawjack.mjs` (crawls).
2. **How the clay works** (`redo/_clay.mjs`): a body is a solid form (`ball egg bar rope box ring slab lathe3 join cut pair`), lit by the game's one light, each pixel one colour of a master ramp. x ahead (it faces right), y DOWN, z toward the eye. In `c.body({...})`: `f` the form; `at`, `M` or `turn: [yaw, nod, lean]`; `mid` and `r` a ball that holds it all (too small and it is cut off); `R` the ramp, `d` tones up or down (whole numbers), `lo` and `cap` the lowest and highest step, `th` the stuff (`STUFF`), `id` (one id, no line between), `tone`, `k`, `gap`. Eyes, teeth and lips are single pixels put in with `c.dot`, and their colours must be in the `keep` that `paint` returns, or the bake wipes them.
   Smears, chains and rags: `redo/small/_dead.mjs` (`crescent` for a heavy swung thing, `whip` and `swoosh` for a thin one, `streaks`, `chain`, `rag`, `hand`, `claws`, `rake`); there "up" is a NEGATIVE y. Faces of people: `visage()` in `redo/_visage.mjs`, always, and the kind goes in a list of `tools/check_faces.mjs`.
3. **The table of clips**: `{ clip: { keys: [[ticks, pose], ...], loop, hit: { key: [x, y, w, h] }, tell: [key, 'glint' or 'heavy', ticks, tip], wind, ev, pt, sfx, go } }`. Every kind needs `idle walk hurt death guard jolt`, its old attacks (each a warning, a blow and a way back) and the new one; what walks also `jump` and `land`. What flies and may dive (`turns: { air: ['swoop'] }` in its stats) also `dive` and `alight`: row 52 of the table in `ENEMY_HANDOFF.md`; wings to start from: `portent1/_sails.mjs`.
4. **Fight**: `src/foes/redo/<kind>.js` on `own(...)` (`_own.js`, whose head lists what the table may hold). Keep the old moves' damage, reach and pace. Each new attack has a warning that can be read, one plain way out, and a tired moment after it. Then `python3 shots/register.py <kind> ...`.
5. **Bake**: `bash shots/bake_many.sh <kind> ...` (one to two minutes each, four at a time; run it in the background).
   **The ten of the Vigil** (`bonevise clamprelic crookjaw gravewheel ironrook lanternwyrm organmite roselance starwarden vesperwing`) have no painter in `tools/art/foes/`: `tools/art/packs/vigil.mjs` makes them. They have a little baker of their own, made with group 7: `tools/art/foes/redo/vigil/_bake.mjs` and `tools/art/packs/vigil_rd.mjs`. Put a kind in its `LINE` and in the `case` of `bake_many.sh`, draw it on `redo/vigil/_base.mjs`, and let it keep its post with `sentry` (`src/foes/redo/_sentry.js`). Leave their old sheets: `check_vigil.mjs` reads them, and so must it still pass.
6. **Look** (the workshop's README has every command): the figure in a real room beside Straker and the original, all keys with boxes, films of each move, both facings. Fix what you see before anybody else is asked.
7. **Prove it**: a cases file for `ways.sh` for every attack (stand still: struck; the way out: safe) and for the guard (a light blow turned, a heavy one not).
8. **The two critics**: two fresh agents that only look, briefed with `reference/3_THE_TWO_CRITICS.md` and a page like `workshop/critics_example_round_1.md`. Fix, then send the SAME two the next round. Up to three rounds. A critic's yes is not the owner's.
9. **Finish**, in this order: the last bake; `node tools/bake_hunt.mjs`; the census; the before-and-after picture (`ba.py`); this page, the table in `ENEMY_HANDOFF.md` and the list; commit; fetch main and merge it in (`merge_main.sh`); then on the MERGED code `gate_dry.sh`, `gate_game.sh`, `deaths_both.sh`, and `foe_duel --stagger --dry` for those with `armour: true` (all of group 5, the Vigil's ten, and `ossuarch` `ironmaw` `rimeback` `treant` `ironsting` `duskrend` `rimehowl` `hellcoil` `vaultweaver`); push; pull request; squash merge; send the owner the picture.

What it takes: one to two minutes of baking for each kind, about four minutes for `gate_game`, one and a half for `gate_dry`. Never bake or register while a gate is running, never run two things on the same port, never the whole `tools/bake.mjs`.

## 5. The owner, since the older hand-off was written

Newest first, in their own words. They outrank every page here.

- 26 December: "Write handoff instructions on the repo and give me an extremely detailed prompt to hand to another copy of opus 5.6 on another account so they can pick up exactly where you left off".
- 25 December: "Finish this set of enemies, push PR and merge. Be sure to update the handoff docs."
- 25 December: "Make sure to check all the faces on characters with normal faces and make sure they're built the same Way. Also, completely redo the knights at the beginning of the game [...] Be sure to use to use the directive to make them and reference Straker and his face!!!" (done, PR #765: the eight of the blood-red guard, and no other knight)
- "Make sure you're still following the directive!!!!" and "Be sure to follow the following directive to a T. Go back over the assets you've already created and make sure they follow the directive as well, and if not, fix them." (both sent with the whole directive)
- "Push PR and merge after every 5 enemies finished."
- "Yes, then continue working on all the other enemies that haven't been repainted yet. Go as fast as you can, keeping quality up, while using the least amount of compute possible. CONTINUE TO FOLLOW THE ENEMY_HANDOFF DIRECTIVES!!!"
- "Make sure you don't update monsters/enemies that already have updates."
- "Follow the directive at docs/ENEMY_HANDOFF.md and try not to redo anything the other Claude account is working on."

## 6. Loose ends, none of them urgent

**Not ours to change without asking** (found in files of other sessions): `src/foes/redo/_razorback.js` asks for a sound `growl`, `slagmane.js` for `fire` and `stagreeve.js` for `bell`, which the game does not have, so they are silent there; `src/foes/deep.js` keeps its bolt's aim in `e.lx`, which the core overwrites.

**Small things of ours the critics left open, or that were mended after their last look.** Worth a glance if you are in the file anyway:
- never looked at by a critic after their last repair: `redbow`; the hornbrute's lowered rush box; the snow golem's eyes and the bear's far paw; the comet's flight out of the room; Jawjack lying on his belly in `jam`, `guard` and `jolt`; the Keelborn's far arm in `hurl` and his bilge and splinters in `death`
- the chandelier's links are hardly seen while it falls; the bombardier's mandible tip blinks; the bombard's flame is still on its knee in `death` 0; the cube's shadow is faint in `guard`; the chest's keyhole is missing in `bite` 3 and `gather` 2; the ooze's eye loses its white in a half blink; the rug's two eyes run together in `idle` 1 to 3; the owl's bell mouth is a black lump in `jolt` 0; the hound's muzzle stands 16 px past its box in `guard`
- of the first five of the Vigil in armour: three rounds; both said from the first round on that all five beat their originals, and by the third both had signed four. On the Ash Mantle both asked for one last thing, his haft whole in front of his skirt; the first critic said to count that as his yes once it was done. It was done after their last look, with the knee in `walk` 5 and two keys of the Gibbet Key's `spent`, and they have not seen those.
- of the furnace, the duellists, the banner and the duke: three rounds; in the third both critics signed four and said that those four beat their originals (Father Oast already in the second). On the Duke both asked for one last thing, his shoulder let down below the ruff and a dark line under his jaw and under the crown; that was made after their last look and not seen by them, and neither were two touches on the Veil Razor (`wax` 3, `vault` 9).
- of the five soldiers in armour: three rounds; in the third both critics said that all five beat their originals; critic two signed all five, critic one four and asked for one last thing on the Halberdier, made after that look and not seen by them (his great shoulder let down in the warning of `impale`, and in the short keys beside it). Made after the last look as well: the Swordsman's shield hand is a fist, so that no fingers stand out past the rim; the star of the Sluice Guard's `vault` warning stands on the butt of the pole.
- of the two wolves, the scorpion and the spider: three rounds; in the third both critics signed all four and said that all four beat their originals (the Ironsting was only EQUAL to critic one in the second, and its head, its back plates and its near arm were made again for that). What the two of them still named was made after the last look and has not been seen by them: the Ironsting's lamps stand clear of its foreleg in dark rings, its near pincer lies below the mask in the wind-up, its jaw is behind the shut gate; the Duskrend's cape is torn in every pose on all fours, its head and eyes stand clear of the cape in `whirl`, both hands hang under it.
- of the three apes and the tree: three rounds; both critics said in the third that all four beat their originals. Critic two signed all four, critic one the Ossuarch and the Rimeback; the one fix critic one still asked for on each of the others was made after the last look and has not been seen by them (the Ironmaw pulls at its jaw from below with one hand, its eye and brow bare; the Yew's bare tips are crooked and twigged), and so were critic two's two remarks (more of the torn stone in sight, a longer cord for the bell).
- of the five big ones: three rounds; both critics said in the third that all five beat their originals and signed four each; the one fix each still asked for was made after their last look (the ape's crown is round again, with the tufts down his nape; the glutton is no longer put back from the man as it falls, so it lands on its mark to the pixel).
- of the five workmen of the Wake: three rounds; both critics signed all five in the third. Three small things they left were mended after their last look: the winch lay over the raised apron in `jolt` 0, and the skull sank into the floor as the ringer crouched and landed.
- of the four of the Vigil and the Hellcoil: three rounds; both critics signed all five in the third, with nothing left to do. In the first one of them called the Hellcoil's body no better than the old one, and was right: its bays were made again from nothing. Once they asked for opposite things of the Star Warden's warning (its worlds held out, its worlds drawn in); drawn in was right, for held out was the shape it has at rest
- of the five of the Vigil: three rounds; both critics signed all five in the third (each on condition of one last touch, with no further look: the light down the crab's raised arm, and the steam's lobes running outward and not home; done). They found what no script had: the Rook's quills flew to the hero and not to the bird, because the game's own missiles read `home` as homing. Once they asked for opposite things of the organ's steam, and the one mass was kept
- of the five of the parade: three rounds; both critics signed all five in the third (one of them on condition of one last key, the rat's cape in `jolt` 1, with no further look: done). They asked for different things twice, and one was followed each time: the rat's lunge is a coil with the blade level (not a blade laid back over the plume), and the surgeon's knife stands out in front of his snout by its grip (not a line across his cheek and shoulder). Their small wishes were done as well
- of the five that are rooted: both critics approved the five (one of them asked for two last keys of the pipe's steam to be painted again as soft wisps, and for no further look; that is done). Small things they left were mended after their last look: a green fleck at the rose's stem, teeth in the king's upper jaw at rest. The king's sweep in `slam` 0 looks a little like a horn in a still picture; it lasts three ticks and was kept
- of the five that hang in the air: both critics approved all five; two small things they left were mended after their last look (the mourner's lace is dustier and blunt at its end; the moon's lock is off its nose as it rights itself). One of them would drop the checker in the lantern's beam once it lies lower than about 30 degrees, the other asked for it at every length: it was kept
- of the five beasts on four feet: both critics' last notes were mended after their last look (the tuft of the lynx's tail now ends the tail when it is turned round, and its `lash` arc and box go out to it, 4 px; one shard of salt in the bison's beard, always the same one; the hare's fists up in `box`)
- of the five birds on foot: the heron's near hock comes down to the floor line itself in `lance` 5 to 7; the ibis's eye is open on `guard` 2 (a peep between two blinks)
- of the five fliers: their landings (`dive` 4, `alight`) and the finch's beads were mended after the critics' last look; the finch on its back is still a low mint dome with its feet on top; the ray's far wing shows beside its nose as it falls
- `tar`, `slag` and `drip` do not pay for being struck while they are spent (`pays`, `src/foes/_beats.js`), as the others do
- run `foe_duel` with other dice too (`--dry --salt a`, `b`, ... `h`): one lucky run hid that the Rime Prior's borrowed `leap` (the core's `turns`) and the Gibbet Key's long reach had no fair answer. Left as it is: on some dice (the plain run among them) it still says UNFAIR of the Rime Prior's `hail`, which wants two answers, down for the first shard and up over the other two; by script that is safe from 78, 130 and 200 px. The Gibbet Key is the hardest of the five for its reader bot (it won one fight in four)
- leaping the hornbrute's rush needs a jump timed to about four ticks (a double leap has twelve, a dash any)

**Never tested by us**: a real phone, a controller, the Xbox, sound by ear, a person playing. Say so in every pull request.

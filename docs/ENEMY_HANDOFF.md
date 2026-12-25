# Vesperwrithe: hand-off for repainting the ordinary enemies

Written 22 December 2026 by the Claude session that has been doing this work, for a Claude (Opus 5.6) on any account that takes it over. You have none of our conversation. Everything you need is here, in
`docs/enemy_handoff/` beside this file, or elsewhere in the repository.

**The job.** Give every ordinary enemy new art and animation that clearly beats what is there, plus one new attack and one new guard where it has not had them. Work in small groups, each group its own pull request.

**First steps**
1. Read this file to the end.
2. Read the owner's directive, `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`. Follow it to the letter.
3. Look at the pictures in `docs/enemy_handoff/pictures/`. They are the bar and the taste.
4. Set up your own worktree (section 5). In it, read `CLAUDE.md`.
5. Check section 3 against the open branches, then start on the first thing there that is not finished.

---

## 1. The game and the owner

Vesperwrithe is a 2D pixel-art action RPG in plain browser JavaScript, with no build step. It must keep running on phones, with Bluetooth controllers, and in the Edge app on an Xbox, where memory is short. The hero is Straker. All art is painted by Node scripts
("painters") under `tools/art/` and baked into `assets/`. Nobody edits a picture by hand.

- Repository: https://github.com/Agilancer/vesperwrithe (public), main branch `main`
- On the owner's computer: `F:\!   VESPERWRITHE\VesperWrithe Claude Files Redo` (three spaces after the `!`: always quote the path)

### What the owner has said, in their own words
These outrank everything else, this file included. Newest first.

| Date | Words | What it means for you |
|---|---|---|
| 22 Dec | "No, redo him." | Asked whether the Hanging Legionnaire counts as a knight. He alone among men in armour is ours. |
| 22 Dec | "You shouldn't touch ANY of the knights. They are already done." | No knight at all. When in doubt whether something is a knight, ask first. |
| 22 Dec | "They don't have to be exact replicas bro, just kinda similar vibe." | The same creature at a glance; the details are yours. |
| 21 Dec | "I LIKED THE WAY THE OLD POACHER DUDES LOOKED. NOT EVERYTHING HAS TO BE GRUESOME." | No added gore, wounds or horror. The first remake of those robbers was thrown away for this. |
| 21 Dec | "Remake all these. Make them more like the originals, but significantly updated with the 5.6 style and using the directive." | The taste to work to. `pictures/robbers_old_above_new_below.png` is what it led to. |
| 21 Dec | "When you have a chance, please go over all the enemies in the first 4 areas of the game, and make sure they are re-done using opus 5.6 and following all directives." | The first four areas come first. Nearly done: section 3. |
| 21 Dec | "Go through all of the old enemies now too. [...] Tone back on the number of agents." | The old families count too. Few helpers. |
| 21 Dec | "I want you to go over everything again with opus 5.6, lol" | What was remade before Opus 5.6 is done again. |
| 21 Dec | "Don't forget to follow the DIrective to a T AND CRITIQUE AND ITERATE!!!" | The two critics are not optional. |
| earlier | "Be sure to show me before and after before you merge, but don't pause, keep going." | Send the picture, then carry on without waiting. |
| earlier | "Push PR and merge every 5 enemies." | Small pull requests, often. |

The first request also asked for unique attack and defence patterns, and for cloth that moves with physics.

---

## 2. Who does what

| Work | Whose |
|---|---|
| Ordinary enemies | **Yours** |
| All 36 knights, lords or not (listed at the foot of `ENEMY_LIST.md`), `tools/art/foes/panoply/` | Finished, by the knight session. Off limits |
| Every boss, their rooms, and the seven lords of the Black Procession | Another account, from `docs/BOSS_HANDOFF.md`. Off limits |
| The Capstan Bull | Finished, and locked by the owner |
| Rooms and scenery | Room-art sessions. A remote branch `<area>-remake` that is not merged means that area is being painted now |

---

## 3. Where it stands

**The full list is [`docs/enemy_handoff/ENEMY_LIST.md`](enemy_handoff/ENEMY_LIST.md)**: every enemy, its state, how many of it stand in the game, and where. A script writes it from the game itself (section 7), so it can be brought up to date after each merge.

### Do this first
<!-- STATE: keep this table true after every merge -->
| # | What | State on 23 December |
|---|---|---|
| 1 | **Nothing is half finished.** Take the next of the "again" list below: `hangman` | **Every enemy of the first four areas who is not a knight or a boss has been done with Opus 5.6.** If a branch whose name begins with `foes-` is newer than this page, look at it first: it is a painter's unfinished work. |
| 2 | **All 92 finished enemies (Walker and Mourner among them) were measured against the directive on 22 December** | Soft pixels, palette, size, hurt boxes, warnings, soles: all hold. A fresh critic then looked at the three whose last corrections nobody had judged: Procession 35 passes, Procession 15 was corrected. The Valet had three faults and was corrected. |
| 3 | **Settled: nine jailers and servants who had drifted from their originals.** The owner left it to us ("Do what you think should be done") | **Kept**, because they still read as the same person with the same trade: Butler, Chambermaid, Seamstress, Turnkey, Valet. **To be repainted toward the originals**, because they became somebody else and three of them grim: Hangman (the original is a stout man in a purple hood and cape, a coil of rope at his chest: no skull, no gallows on his back), Flagellant (a deep red hood, a pale apron, a ball in his fist: no bare whipped body), Pilloried Wretch (a black-masked brawler, an iron shoulder, the board carried on his back: not a naked prisoner locked in it), Marionette (ice blue and white, a pointed crown, on its strings: not a red Punch). Similar in feeling, not copies; better drawn; no gore. |
| 4 | **The owner, 23 December: "Make sure you don't update monsters/enemies that already have updates."** | Said to the session that did the three skeletons. That session took it to rule out the whole "again" list as well, and works only on enemies whose pictures are still the original game's. If you are about to start on the "again" list, ask the owner first whether they still want it. Six the list calls never remade already have other pictures than the original's: `rootmaw` `bosun` `tidepriest` `frostarcher` `astronomer` `lich`. |
| 5 | **Done, 23 December: the three commonest skeletons**, `knitbones` `bonearcher` `bonespear` | Never touched before. Repainted on bones of their own (`tools/art/foes/redo/bones/`), one new attack and one new guard each. Both critics approved all three in the third round: `pictures/three_skeletons_old_and_new.png`. The nine other `bones` kinds are untouched. |
| 6 | **Done, 23 December: five of the floating heads**, `chatterskull` `bellhead` `gazehead` `rollingbust` `emberskull` | Never touched before. Modelled in clay (`tools/art/foes/redo/_clay.mjs`: solid forms lit by the one light, every pixel one ramp colour) and fought by a shared small engine (`src/foes/redo/_own.js`), one new attack and one new guard each. After two rounds both critics said all five beat the originals; the last small corrections (the glare's rays, the skull within its fire, the bust's beard and laurel, the spinning skull) were made after that and have not been judged again: `pictures/five_heads_old_and_new.png`. |
| 7 | **Done, 23 December: five small foes**, `gremlin` `rat` `duskbat` `imp` `inkblot` | Never touched before. Clay again, on small shared joints (`tools/art/foes/redo/small/_small.mjs`), one new attack and one new guard each (a cog bowled along the floor, a tail swept round, a drill of folded wings, a breath of fire, a spout of ink from under his feet). Two rounds with both critics, a third for the bat; all five beat the originals but for the bat's dive, which had no clear head. It was given a neck, a skull, a jaw and an ear after that round and has not been judged again: `pictures/five_small_foes_old_and_new.png`. |
| 8 | **The owner, 23 December: "Push PR and merge after every 5 enemies finished."** | The same session goes on down section 3 of the list, five at a time, the most met first. What it is on now is in `reference/in_progress_task_*.md`. |
| 9 | **Done, 23 December: five from the cellars and the stacks**, `slime` `grub` `crow` `folio` `chair` | Never touched before. Clay, one new attack and one new guard each (a slime that rears up and falls its own length, a grub that rolls in a hoop, a fan of three quills, a book that spreads itself overhead and drops flat, a chair that puts its crest down and gallops). Three rounds with the art critic, two with the other; both said all five beat the originals, the book narrowly. A charge that is meant to run straight sets `e.straight`: it is then never turned into a hop, never pushed aside by its own side, and never waits for it (`src/foes.js`). `pictures/cellar_five_old_and_new.png` |
| 10 | **Done, 23 December: five from the clock, the water and the chapel**, `clocksoldier` `gearspider` `clockowl` `gillwretch` `chorister` | Never touched before. Clay, one new attack and one new guard each (a soldier that levels its bayonet and runs, a gear spider that rears and brings both picks down, an owl that winds its head up and sweeps at head height, a wretch that flops on its belly and slides, a chorister that raises its book and claps it shut). Two rounds with both critics: all five beat the originals; the soldier's art and the owl's and wretch's movement were approved outright, and the small repairs asked for in the second round were made and looked at but not shown to the critics again: `pictures/clockwork_five_old_and_new.png`. The lesson: the soldier's first draft was judged WORSE than the original because it had left its one saturated gold. Keep the original's main colours and its light and dark layout. |
| 11 | **Done, 23 December: five from the chapel, the library and the laboratory**, `cherub` `quicksilver` `spider` `acidjelly` `firenewt` | Never touched before. Clay, one new attack and one new guard each (a cherub that turns to stone over his head and drops, a quicksilver that spreads into a pool and stands up in needles, a spider that swings through on its thread, a jelly that spins its stinging threads like a wheel, a newt that throws its frill open and breathes fire along the floor). Three rounds; both critics approved all five in the last and said each beats its original: `pictures/chapel_and_lab_five_old_and_new.png`. The lesson: the newt, lifted off the floor and lit up in the first round because a critic asked for it, was a dog in the second. Check every repair against the original's silhouette too, not only against the complaint. |
| 12 | **Done, 23 December: five from the laboratory, the chapel and the barrows**, `coil` `retortimp` `flitter` `bonecrawler` `centipede` | Never touched before. Clay, one new attack and one new guard each (a coil that sits down and lets its charge out in two arcs to the floor, an imp that goes on all fours and blows its flask out along the ground, a bat that stops and screams through its wings, a crawler that brings its backbone over its head like a flail, a centipede that winds itself up and runs like a wheel). Three rounds; both critics say all five beat the originals and approved four outright; the fifth, the bat, on condition that a pink blur at its mouth went, which it has: `pictures/coil_and_four_more_old_and_new.png`. Two lessons: white arms before a white skull never read, so the crawler guards with its brown backbone; and the game draws a coloured trail behind every missile and a flash where it leaves: a shot marked `token: true` has no trail, and `e.liveCycle = true` while it is let go stops the flash. |
| 13 | **Done, 23 December: five of the dead**, `plaguedead` `drowned` `risen` `shade` `fettered` | Never touched before. Clay, on one body the five share the joints of and nothing else (`tools/art/foes/redo/small/_dead.mjs`), one new attack and one new guard each (a plague-dead that throws up its arms and falls on him with its whole length, a drowned man that heaves a wave along the floor, a risen that reels back and comes at a run till it falls on its face, a shade that lets go its own hand and calls it home, a fettered soul that hauls its ball along the floor). Two rounds; both critics say all five beat the originals and approved them all, the Fettered Soul on condition that its ball reached the end of its blow, which it now does: `pictures/five_dead_old_and_new.png`. The lessons: eyes stamped on a face must be told which bodies they may lie on, or they show through a raised arm (`c.dot`'s last argument); and a foe that lies on its face needs its own hurt box along its length, must touch nobody, and must not be stood up by a blow. |
| 14 | **Done, 23 December: five from the wharves, the water, the library, the chapel and the glasshouse**, `dockhook` `merrow` `lanternghost` `candelabrum` `mantis` | Never touched before. Clay, one new attack and one new guard each (a dockhook that drops on one knee and drags the gaff round at his ankles, a merrow that leaps and comes down trident first, a lamplighter that hugs its lamp dark and lets one long shaft of light go, a candelabrum that lowers its candles and charges, a mantis that throws its wings open and springs). Two rounds; both critics approved all five in the second and said each beats its original; the small polish they named was done afterwards and looked at, not shown to them again: `pictures/dockhook_and_four_more_old_and_new.png`. The lessons: a blow's box must lie on the weapon as it is DRAWN, key by key (both critics measure it); a weapon stuck in the floor must be pinned to one point of it while the body rocks; and a face that comes and goes between keys is cured by stamping the whole slit, skin and all, as one fixed pattern. |
| 15 | **Done, 23 December: five from the towers, the library, the mirrors, the glasshouse and the water**, `stormharpy` `caseclock` `bonesabre` `shroom` `lashtoad` | Never touched before. Clay, one new attack and one new guard each (a harpy that screams the warning and skims the floor claws first, a longcase clock that rocks and falls on him full length, a duellist that salutes and runs it through whatever stands breast high, a mushroom that digs its arms in and sends caps up along the floor, a toad that swells and lets one ring of a croak go). Three rounds; the motion critic approved all five in the second, the art critic four in the third and asked for one last thing on the Cap (its far hand still showing as a log in five keys), which was done afterwards and looked at, not shown again; both say all five beat their originals: `pictures/stormharpy_and_four_more_old_and_new.png`. The lessons: a swing's arc is thin, has no ink round it and keeps to the point's own radius (`whip` in `small/_dead.mjs`); a dive takes its height from the floor under the man, never from the man, who may be in the air; and a far arm that shows only as a stump reads as a thing stuck in the body, so show the whole of it or none. |
| 16 | **Done, 23 December: five from the ramparts, the ossuary, the armoury, the cellars and the galleries**, `kiterider` `boneshield` `weaponrack` `bubbler` `gorgon` | Never touched before. Clay, one new attack and one new guard each (a kite rider that hauls his kite on end and swoops down across the floor, a skeleton that lifts its great shield in both hands and brings it down, a weapon rack that tips on its face and comes grinding along with every point out, an ooze that stands up in a wave and breaks, a gorgon whose snakes are swept back in one hank and strike together). Three rounds, the last of one crop and one line of code; both critics approved all five and said each beats its original: `pictures/kiterider_and_four_more_old_and_new.png`. The lessons: a test of a flying kind must leave its own speed on, or it hides a drift through the whole warning (`e.vx *= 0.8` stops her); a pale ring with a glint in it is an eye, wherever it is put; when a thing falls over, step its middle forward as the next clip begins, so its foot stays where it stood, and begin that move from further off by as much; a long dive wants a pose for down, bottom and up, picked by where it is on the arc. |
| 17 | **Done, 23 December: five from the ossuary, the wharf, the chapel and the foundry**, `crownhead` `bonelobber` `bruiser` `lectern` `salamander` | Never touched before. Clay, one new attack and one new guard each (a dead king's head that leans back and comes along the floor with its crown before it like a harrow, a pitcher that throws a skull flat at head height, a bruiser that swings his club right round at the height of a throat, a brass eagle that beats its wings, hangs over you and drops, a salamander that throws three cinders up out of its back). Three rounds; both critics approved all five and said each beats its original: `pictures/crownhead_and_four_more_old_and_new.png`. The lessons: a beard wider than the jaw makes an owl of a man; ribs are stamped as three whole dark lines (`c.dot`), never left to a tone, which breaks them into scratches; the hand must be drawn where the thing leaves it; a guard and a spent pose must not share an outline, for one says wait and the other says strike; fire is painted over the finished picture with no ink round it (`after`), white only at the lips and torn at the end; a dead head is turned back on its neck to lie in profile (`hr`) |
| 18 | **Done, 23 December: five from the galleries, the clock, the foundry, the ossuary and the stacks**, `armoire` `mirror` `furnace` `bonecantor` `inkshade` | Never touched before. Clay, one new attack and one new guard each (a wardrobe that leans back on its heels and falls flat on its face, a lady who puts both hands on the rim of her glass and comes out of it at the length of her arms, a furnace that throws its door wide and breathes, a cantor who sings high, low and high, a scribe who writes his line on the air and strikes it out). Three rounds; both critics approved all five and said each beats its original: `pictures/armoire_and_four_more_old_and_new.png`. The lessons: a guard is never in the red of the heavy warning, or "blocked" says "run"; a blow of several beats moves the weapon to the next height a dozen ticks before each beat leaves; an open mouth wants a jaw drawn under the dark of it and the skull lifted clear of the chest, or it is a snout; a short leg folded over itself hides its own boot (shorten the shin as the body sinks); hands meant to be seen on a rim are five px wide each with a gap between; what falls off a dead man is laid where it can be told from what he held; a kind has no pace of its own to read (`F.st(e).spd` is undefined for most, and a step of nothing plays the walk on the spot), so give its walk a number and let `check_foe_nav` prove it goes anywhere. |
| 19 | **Done, 23 December: five from the menagerie, the bone yards, the undercroft, the observatory and the conservatory**, `hound` `gravehound` `thornling` `icewraith` `creeper` | Never touched before. Clay, one new attack and one new guard each (a hound that drops its chest to the floor and comes at the ankles, a dead dog that digs and throws three clods back over itself, a thorn spider that spits along the floor, a wraith that calls an icicle off the vault, a creeper that knots its runners into one fist and swings it at head height). Three rounds; both critics approved all five and said each beats its original: `pictures/hound_and_four_more_old_and_new.png`. The two dogs share `small/_dog.mjs`; things cut out of ice share `small/_ice.mjs`. The lessons: a dog wants its far ear ahead of the near one, its paws clear of its teeth, and its rump down and one hind leg folded when it lies dead; the game lays a painted slash over every blow it is not told to leave alone, right on an open mouth (`e.liveCycle = true` in `each` turns it off); a body known by one spot of colour must keep that spot whole, so no thigh goes across it; a pane of ice is straight slanting faces with a hard-cut foot, for upright folds are cloth; a claw with one finger up is a rude sign |
| 20 | **Done, 23 December: five from the menagerie, the ramparts and the observatory**, `boar` `harpy` `rimewolf` `sleetsprite` `shardling` | Never touched before. Clay, one new attack and one new guard each (a boar that gets its snout under a flag and comes up behind its tusks, a harpy that hangs over his head with her wings held out and drops, a wolf that rears and stamps a line of ice out of the floor, a sprite that skates along the flags at the height of a knee, an ice hedgehog that squashes itself flat and bounces on him). Two rounds; Critic B approved all five, Critic A approved three and asked for small touches on the wolf's tail and dead head and the shardling's ball and dead face, which were made after; both said each beats its original: `pictures/boar_and_four_more_old_and_new.png`. The harpy's feathers come from `sky/stormharpy.mjs`. The lessons: a boar is its forward hump, its long straight snout and its ears laid back, or it is a farm pig; a pale ruff under a chin over a red breast is a Christmas beard; a clod at the end of a snout is a tongue; legs that hang must be five px apart or it has one; three pale points at the end of a tail are a hand; a spot in the middle of a ball is an eye |
| 21 | **Done, 24 December: five from the ramparts, the deep, the observatory, the bone yards and the chapel**, `wyvernling` `stormeel` `starwisp` `lamprey` `shroud` | Never touched before. Clay, one new attack and one new guard each (a young wyvern that turns its back and whips its tail over, an eel that bites its own tail and lets go a ball of lightning, a star that calls two sparks out and strings all three together, a lamprey that stands on its mouth and falls its own length, a sheet that sinks into the floor and comes up round him as a sack). Their fights are the gameplay overhaul's own (`_beats.js`), move for move. Three rounds; every one beats its original, the star wisp standing still only equals it: `pictures/wyvernling_and_four_more_old_and_new.png`. The Shroud hung in chapels whose vaults are higher than the view, so the core never woke it: it does drop now, as the encounter book means it to |
| 22 | **Done, 24 December: the owner's whole directive held against the 73 that session had already repainted** ("Go back over the assets you've already created and make sure they follow the directive as well, and if not, fix them") | Every clip measured (soft pixels, palette, outline, lone pixels, feet, boxes against the drawn weapon, warnings, hold times), then two fresh critics over three rounds. **43 were changed**: walks whose planted foot slid (`bonecantor` `bonesabre` `caseclock` `chair` `hound` `grub` `lectern` `mirror` `rat` `salamander` `plaguedead` `gearspider` `knitbones`), blows that struck where nothing was drawn, guards that looked like another move (`bonespear` `chorister` `quicksilver` `salamander` `shroom` `crownhead`), deaths that read as something else (`armoire` `rollingbust` `centipede` `clocksoldier` `weaponrack`), the wardrobe in walnut and not plum, the clockwork soldier's coat apart from his brass. Warnings the overhaul had silenced without meaning to are shown again |
| 23 | **Done, 24 December: the last old wolf of the Gallowswood**, `moonhowler` | The owner asked for the woods' old monsters to be made again with the present werewolves as the reference and the whole monster directive over them. On the pack's own rig (`tools/art/foes/redo/lycans/`), the biggest and oldest of them: one new attack (he swings the broken chain on his wrist low along the ground: jump it) and one new guard (his forearm and its iron up before his face: light blades ring off it, heavy ones, fire and holy go through). Two critics, two rounds. `pictures/moonhowler_old_and_new.png`. |
| 24 | **Done, 24 December: the grave-eaters of Rag Hollow and the first of the river folk**, `mireghoul` `lankghast` `rootgnawer` `grindylow` | One shared rig (`ghouls/_ghoul.mjs`: hips, chest, a neck that hangs forward, long arms with real hands, planted palms) and four bodies that share nothing else: a toad-bellied thing with a bog growing on its back, a tall grey one all arm, a digger with a tree's stump for a crown and bark for a hide, a fish with a coral sail. One new attack and one new guard each: a **clod of bog** heaved in an arc and a **wallow** (down in the mud with only its reeds out: light blows go over it, low ones, heels, heavy ones and fire do not); a **reach** the length of a room's bay and a **bend** backwards out of a blow's way (strike the legs); a row of **roots** called up in a line and a **husk** (rolled up in its bark: it unrolls into a spade of the claws, or goes under and comes up at him as a moving mound); a **belly slide** along the bank (jump it) and a **bristle** of spines (go in low, heavy, or behind). Two critics, two rounds for the three ghouls. `pictures/ghouls_and_grindylow_old_and_new.png`. The lessons: a hand that is under the ground must not be laid along it (loose claws ran ahead of every mound); a hidden foe's box goes straight down (`e.y + 9999`), never off to the side, or a helper that reads it walks away; a foe that waits under water must come nearer when he waits too, or nobody ever moves. **Next, by the same session:** `nix`, `weirwarden` (on the same rig, with `merfolk/_river.mjs` and `src/foes/redo/_river.js`). |
| 25 | **Done, 24 December: five from the menagerie, the ossuary, the conservatory, the observatory and the ramparts**, `scorpion` `roller` `crystalspider` `frostmoth` `falcon` | Never touched before. Clay, one new attack and one new guard each (a scorpion that lies down flat and sweeps its tail along the flags, a beetle that turns its back and kicks three stones at marked places, a spider that holds its crystal up and lets a ray through it, a moth that turns the two eyes of its wings on him, a falcon that fetches a stone and lets it go over his head). Their fights are the gameplay overhaul's own, move for move. Three rounds; both critics said each beats its original and approved the roller, the moth and the falcon; the scorpion's far claw in its guard and the crystal spider's stone and its rest were put right after the last round, unseen by them: `pictures/scorpion_and_four_more_old_and_new.png`. The lessons: a spider is a spider in black only when its knees stand over a low, laid-back belly; what is lit from below looks dull, whatever its colours; a spent pose must be flatter than a standing one, feet wide, or nobody sees the opening; a flier that dives folds its wings INTO the body, not up over it; a warning on a bird is one shape held (a shut knife), not a flap |
| 26 | **Done, 24 December: five from the ramparts, the wharf, the aqueduct, the clock and the ossuary**, `dustdevil` `claygolem` `cistocto` `brassgolem` `boneserpent` | Never touched before. Clay, one new attack and one new guard each (a wind that lifts three slates over its head and sends one low and one high, a golem that sinks its arm in the floor so that its hand comes up where he stood, an octopus that stands up behind its own spread skirt and is then over him, a boiler that holds both arms out and goes round, a serpent that rears on its tail like a cobra and goes once along the floor). Their fights are the gameplay overhaul's own, move for move. Three rounds; both critics said each beats its original and approved all but two points (the brass golem's crest standing up like a hare's ears when its head is bowed, and the serpent's bones at rest reading as small dogs), which were put right by their own figures after the last round: `pictures/dustdevil_and_four_more_old_and_new.png`. The lessons: `stride()` gives its lift as a NEGATIVE number and `figure()` reads it as up, so turn it, or the passing foot is pushed into the floor; a smear with an ink outline reads as a horn or a sickle, so draw it after the ink (`whip` in `small/_dead.mjs`); steam is one mass with one light, bitten only at its edge; what stands on a head must lie back as the head bows; bones at rest: never two with their ribs down side by side |
| 27 | **Done, 24 December: the last two of the river folk**, `nix` `weirwarden` (and the Grindylow's second look) | On the grave-eaters' rig, from the waist up: they never leave the water. The Nix is a drowned girl to the ribs and an eel below, with an angler's underjaw and a lamp on a stalk; the Weir Warden a pike as big as a door with an eel-spear (`leister` and `rod` in `merfolk/_river.mjs` lay any straight held thing; `hold` in `_ghoul.mjs` brings the far hand to it). New: she lets two slow **lights** off her lamp that drift after him (strike them, or outwalk them for two seconds) and **ducks** with only the lamp showing (a low blow, a heel or a heavy one puts it out, and she comes up dazed); he sends a **comber** along the river (jump it), **thrusts** at anyone close and **bars** the shaft across him (light blows ring off, the second gets the points). The river folk hear a blade with `harks` in `_river.js`, from the bank or from a stone over it. The Grindylow has a fish's fluke in place of a red hand: `pictures/nix_and_weirwarden_old_and_new.png`. Lesson: a `//` note set in the middle of a painter's line took the rest of it along, and an old picture stood in for the new one until the atlas was looked at: delete a look's old pictures before you make it again |
| 28 | **Done, 24 December: five from the clock, the spire, the aqueduct, the laboratory and the ossuary**, `bellauto` `banshee` `sluicecrab` `homunculus` `corpsecandle` | Never touched before. Clay, one new attack and one new guard each (a bell that rears with its mouth to him and puts its clapper out like a tongue, a widow who bends back like a bow and goes through where his face was, a crab that lies down behind its great claw and goes in with it, a big-headed little man who throws himself at him behind a shard of glass held over his nape, a candle that sinks to the flags and runs along them at his ankles). Their fights are the gameplay overhaul's own, move for move. Three rounds; both critics said each beats its original, and approved all five but for one pose of the widow's, put right after the last round by the critic's own words: `pictures/bellauto_and_four_more_old_and_new.png`. The lessons: a weapon cannot be held "over the head" by a body that is mostly head, unless it bows and the hands go over the nape; what is held flat on the head reads as a cap, and what is held against the face puts it in shadow (three pixels off is enough); hands that hide a face cover the eye, for below it they read as a jaw; a blow box ends where the drawn thing ends; fallen cloth is one long falling curve, never a box |
| 29 | **Done, 24 December: five from the menagerie, the rookeries, the ramparts, the foundry and the undercroft**, `cat` `garrotter` `lizardman` `sawcart` `lanternbat` | Never touched before. Clay, one new attack and one new guard each (a snow leopard that stands up on its hind legs with both paws over him and comes down with all its weight, a strangler who lays the slack of his wire along the floor and pulls it tight, a lizard that beats twice on its shield and comes the length of the floor behind it, a cart that throws its own saw and is bare till it rolls home, a bat that takes its coal up into its mouth and breathes the lot out). Their fights are the gameplay overhaul's own, move for move. Three rounds; both critics approved all five and said each beats its original: `pictures/cat_and_four_more_old_and_new.png`. `drakes/lizardman.mjs` is a factory (`lizard({ ... })`) for the scaled men who come after. The lessons: a claw leaves three thin bone-pale tracks, never a sword's crescent; a beast that rears keeps its hind feet on the same pixels; a sword held back is seen only if the fist and guard stand clear behind the head; a dead thing whose head or ears stand up looks asleep; a wheel is round at every tilt only if it is set on the pixel grid; never use `sc` as a pose key on `figure()` (it is the chest's roll) |
| 30 | **Done, 24 December: five from the ramparts, the hall of mirrors, the chapel, the rookeries and the menagerie**, `lizjavelin` `waltzer` `wailmask` `raven` `monitor` | Never touched before. Clay, one new attack and one new guard each (a lizard that leans back on its tail and kicks with both feet, a dancer whose fan comes along the floor with a leaf of cold air before it, a mask that turns its weeping face to a laughing one and lashes with its ribbons, a raven that lands before him and hacks three times, a monitor whose throat swells till it coughs up what burns on the floor). Their fights are the gameplay overhaul's own, move for move, but the mask's wail is now at head height (go down under it), the shade has a warning of its own for her high spin (`lift`), and she no longer waltzes out through the end wall of a room (the original did). Three rounds; both critics say each beats its original, and approve all but the dead raven's raised leg, which was painted again after: `pictures/lizjavelin_and_four_more_old_and_new.png`. The lessons: a ribbon is snaking silk, lit and dark by turns, that runs out to a point (pinched it is an arm, forked it is a hand); two blows with opposite answers need two warnings; arms held up must leave the face bare; a dead bird's raised leg with gold at the end is a swan's head; a tail that swings toward us gets short, so show the swing by its height; a flyer needs the room's end walls minded for it |
| 31 | **Done, 24 December: two of the eleven who stood in no room**, `gorehide` `woodwraith` | On the solids engine (`lycans/_beast.mjs`), one new attack and one new guard each. Gorehide: the frenzy is three told blows, he hauls himself after a man by his own broken chain, and he goads (breast bare; a blow on him then is paid back). The Woodwraith: leaves let down from the bough over a man, a wail in rings, and it stands up as a bark post when struck. The slow part of a clip carries the tell, so a second cut that turns after a man gets its own glint; a run ends in a skid, never in idle. Three rounds for Gorehide, two for the Woodwraith: `pictures/gorehide_and_woodwraith_old_and_new.png`. They stand in `undercroft_t`, `woods_lookout` and `conservatory_a9` |
| 32 | **Done, 25 December: five from the glasshouse, the ossuary and the menagerie**, `mole` `chameleon` `bonehound` `ape` `stag` | Never touched before. Clay, one new attack and one new guard each (a mole that rears up and claps its two spades together, a chameleon that swells up in all its colours and brings its tail round along the floor, a bone cur that digs up an old bone and flings it, an ape that whirls the chain on its wrist and lets it out at head height, a stag beetle that opens its back, flies up and drops where he stood). Their fights are the gameplay overhaul's own; the stag's drop goes down through one-way floors to the mark it made. Three rounds; both critics approve the pictures of all five and say each beats its original: `pictures/mole_and_four_more_old_and_new.png`. The lessons: a stag's antlers are thin and stand open in the plane of the picture, or they are a fox's face; a skeleton's ribs must be open and its waist empty, or it is a white dog; a head turned right round on a short neck is a white cone, so find another thing for it to do (it digs); a big beast must not come out smaller than its original; a turret eye is set pixel by pixel; `e.dropT` is asked for one tick at a time (`F.G.tick + 1`), for two it goes on through the floor it lands on, and for good it never lands after a blow in the air |
| 33 | **Done, 25 December: three more of the eleven who stood in no room**, `puddle` `rednotary` `waxvicar` | Clay and the wake's own rig (`wake/_man.mjs`), one new attack and one new guard each. The Sump Puddle: all there is of it is a hand; it rises on an arm of water and slaps, reaches right over a man and rakes him home, or rears as a wave. The Red Notary: his spine is an arch with his head hung from it like a lamp; the thrown head may turn about and come home at a man's back (duck), he whirls it round over him and brings it down, and holds his ledger up. The Wax Vicar: his marks light one after another in the order they will burn, forty pixels apart (stand between two), sometimes from the far end home; he bows and his candles are blown out at breast height (duck); the wax sets on him. The Notary and the Vicar have `turns: false`: the core's borrowed blows had no way home for their pictures. Placed: aqueduct_3c, undercroft_o; cloister_1, stacks_1u; chapel_15, chapel_18. Two rounds of critics. Picture: `docs/enemy_handoff/pictures/puddle_notary_vicar_old_and_new.png` |
| 34 | **Done, 25 December: the last six of the eleven who stood in no room**, `broodmother` `gallowshade` `batswarm` `creeper` `sporepod` `twinregent` | Their art was already up to the directive (looked at frame by frame, and by both critics) and is unchanged; they were given places. The Strangler Creeper hardly ever reached him: it now goes along the vault after him whether resting or not and as it comes down, comes to where its arms are at his height, hangs low 34 ticks after each blow, sagging into the reach of a short sword, and its sweep's boxes cover what is painted. The Hanged Shade's body boxes follow it when it stoops and heaves (`cinch`). Placed: ossuary_a5, menagerie_5a; oubliette_8z, oubliette_90, woods_end; ossuary_3r, clock_74; undercroft_x, undercroft_z; conservatory_4h, conservatory_4m; barracks_2, barracks_9 (in oubliette_8z and woods_end the shade is there once the ambush is over). A creeper wants a vault 10 to 14 tiles over the floor, or it is never on the screen; the same goes for what hovers. The Puffball stays a plant that mostly sits: a faster cough hit a careful player in most runs. Picture: `docs/enemy_handoff/pictures/last_six_in_their_rooms.png` |
| 35 | **Done, 25 December: five from the undercroft, the laboratory, the foundry, the clock and the spire**, `tar` `drip` `slag` `cloudjelly` `pitgargoyle` | Never touched before. Clay, one new attack and one new guard each (a drowned man of pitch who brings one long arm round at head height, a drop on the vault that lets three beads go together, a heap of clinker that runs melt along the floor, a thundercloud that ties its threads round a ball of lightning, a stone gargoyle that spouts lead as it did on its gutter). Their fights are the gameplay overhaul's own. Three rounds; both critics approve all five and say each beats its original: `pictures/tar_and_four_more_old_and_new.png`. The lessons: three warnings of one foe must be three shapes (chin up, cheek full, crater open), never three brightnesses; an open mouth is a dark rim with a small hot core, or it is a white beard; moss and pits on a moving body are fixed patches on its trunk, never a pattern read off the normal; a thing that hangs lets go from where it is drawn; and a two-key clip of flight must not change what does not move |
| 36 | **Done, 25 December: the Kite-knight, the first wholly new kind**, `kiteknight` | Number 7 of the owner's wish list. A light knight on the knights' own rig, hung under a war-kite with the V on it and moored by a long line to a winch. In the air a blade only swings him out on his line; the Heel on his sail (or fire) breaks the cross-spar, and he comes down in the cloth and kneels in it till he has it up again. Two attacks: the stoop across him at the height of his shins (go over it, and the sail is under your boots; a blade that meets him as he goes by bites too), and the gale, which hurts nobody and moves you (crouch). Clips `idle turn aim dive flare skim pull rise over gale clang snap drop crash down reel gather death`, shots `winch loose`. A new kind brings its own numbers in `fresh` in its module (`src/foes/index.js` reads it). First post: ramparts_88, the terrace. Bake him alone with `node tools/art/foes/redo/kiteknight/_bake.mjs`, look with `_sheet.mjs` beside it. |

**See what the first remake did to the characters** in `pictures/next_eight_originals_above_today_below.png`: a red-hooded acolyte became a bald butcher, a horned witch with a great bone became a beggar with a sack, a necromancer in green became a grave digger. `pictures/blinker_and_fire_adept_old_and_new.png` and `pictures/necromancer_and_cultist_old_and_new.png` show how it is put right: the original's character at a glance, better drawn.
The four robed magi are a good start for other robed ones: `_firepriest.mjs` (hood, cape, robe, stole), `_dandy.mjs`, `_acolyte.mjs` (hood, coif, cape, robe, boots) `_bonewitch.mjs` (old woman, long gown) and `_necromancer.mjs` (bone cap, long beard, staff) in `tools/art/foes/redo/magi/`, `_cultist.mjs` beside them in `casters/`, all on the robbers' body `redo/rogues/_men.mjs`.

### Then, in this order
1. **The 36 of the "again" list** (section 2 of `ENEMY_LIST.md`): mages, gaol folk, dolls, five of the Black Procession. Remade before Opus 5.6, and drifted from the originals. **Repaint only**: same clips, keys, times, events, boxes and anchor names. This is the cheap way. Sensible groups:
   - first `hangman` `flagellant`; `pillory` `marionette` (row 3 above says what each should be)
   - `rimemagus` `stormmagus` `wardweaver` `blindaugur`
   - `scribe` `rimescholar`; `witch` `astrologer` `illusionist` `alchemist`; `augur` `stormcaller` `thurifer`
   - `inquisitor` `boltwarden` `headsman` `brander`; `brute` `convict` `starveling`; `doll` `ballerina`
   - Black Procession 4, 7, 8, 9, 10
   - last, because nobody meets them in any room today: `apprentice` `dressform` `haemomancer` `hexer` `lichpriest`
2. **Black Procession 26, 29, 34** (Keelborn, Moth Confessor, Thornback Basilisk). Never remade. An early try at the Keelborn turned a crowned sea-king into a boat with severed arms on it: do not look for it, start from the original.
3. **The 252 others never remade**, family by family. My advice is to take the most met first, which is how the list is ordered: bones, heads, slimes, bats, constructs, demons, mimics, beasts, spectres, soldiery, insects, and so on. Inside a family take two to four kinds of the same build at a time, the most met first.
   Tell the owner that this is the order, in case they would rather follow the journey.
4. **Kinds that stand in no room today** (marked in the list) come last of all. They may be called up by others or be out of use: look before you spend anything on one.

### Ask the owner first
**Eighteen enemies in full armour** (section 4 of the list, `pictures/in_armour_ask_the_owner_first.png`): the owner has forbidden all work on knights, and these look like knights. Show the picture and ask which, if any, are yours.

### Things learned about the old families
- **Start a new kind's controller from main's CURRENT fight in the old family module, never from `e9c2786`.** The gameplay overhaul gave nearly every kind a longer score in `src/foes/_beats.js` (`begin, runs, open, pays, firm, lane`); a controller written from the original game throws that away. Give it `hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; }` and put `spent`, `stuck` and `dazed` in `e.harmless`.
- **A clip with a `tell` of 0 ticks shows no warning at all**: it cancels the hold the game would have given. Write `wind: [key, ticks]` instead (`bakeTable` in `heads/_heads.mjs`) and the mark stays until the blow.
- **`e.lx` is the core's**, written every time a foe is drawn. A controller that aims with it flies off across the room. (`deep.js`'s bolt and `frost.js`'s comet still do.) Use a name of your own.
- **A foe in a fixed place sleeps until it has been near the view.** One that hangs higher than the view is tall is never woken: keep `e.awake` true (see `src/foes/redo/shroud.js`).
- **`_clay.mjs` reads `lo` and `cap`, not `hi`**: the lowest and highest step of its ramp a form may take. `hi:` is silently ignored.
- **A hand's trail in a throw reads as a sickle, whatever its colour**: the arm and the thing leaving it carry a throw. A sheet that falls has its hem blown up; hanging plumb it is standing. What aims must point the way its line runs.
- **Names the engine already uses on a foe**: `lx` `fy` `down` `bump` `hd` `box` `tbox`. A controller that keeps its own number under one of these is overwritten each tick and fails quietly. Look in `src/foes.js` and `src/enemies.js` before naming a field.
- **A painter must sit in the folder of its own family** (`redo/<family>/<kind>.mjs`, the family being the name of its old painter in `tools/art/foes/`), or `bake_packs.mjs foe_rd_<kind>` does not find it, says nothing, and bakes everything else for minutes.
- **What flies may hang below its feet**: `K.low` rows (15 at most) are kept under the floor line, for wing tips; a key with `lies: 1` is cut at the floor as before. Without it a wing's downbeat is sliced off flat.
- **Eyes and fangs vanish unless they are kept**: a lone pixel is cleaned away. Give their colours to `keep` in what `paint` returns.
- **Dust, loot and gibs are drawn over a corpse.** A wide one says how wide it is (`wide` in its controller) and its dust falls to either side.
- **A name that is no room drops you in the lodge at Bellmourn without a word.** A test that asks for a room must check `G.room.id`. Some rooms are entered through a hatch and start black when asked for by name (`foundry_6a`): take another.
- **A spinning thing with n-fold marks seems to stand still** when it turns by a whole part of its repeat a key: keep the step under a third of the repeat, and speed it up by shorter keys, not by bigger steps.
- **A new move's rest is set when the move begins, not when it ends**, or a man who breaks it off is met by the same move at once.
- **A light that follows a foe is one light, moved** (`glow` in `src/foes/redo/_dead.js`): one laid anew each tick piles up.
- **A walk is driven by the ground it covers** (`byWay` in `src/foes.js`), not by the clock. A `walk` clip's `speed` must be the planted foot's true way in one cycle divided by the clip's length in ticks, or the feet skate. `node tools/foot_slip.mjs foes <kind>` measures it: under half a pixel is planted. A `back` clip still runs on the clock.
- **The box he can strike goes where the body goes.** `redo/_trunk.mjs` (used by both `bakeTable`s) slides the standing box after a lunge, a crouch or a rear, so nobody swings at a body that is drawn there and misses. A long-headed kind says how far ahead its brow stands (`K.fore`) and a tall one how high (`K.top`, under 0); the box then reaches the head in every key and never past the drawing.
- **The struck pose is not the first pose drawn.** A clip with a `hit` and no `tell` is held still by the game on the key before the first blow (`autoTell`). If that key already has the arm on its way or a smear in it, the warning is a blur. Give the clip `tell: [1, 'glint' or 'heavy', ticks]` over the wound-up key, and lengthen that key by the hold it replaces (10 ticks, 20 for a heavy one).
- **A smear ends at what made it.** Three tones at most, broad and pale at the edge, thin and dim behind it, never ahead of the point, never across the face: `swoosh` and `rake` in `redo/small/_dead.mjs`.
- **Their art is better than it looks in a list.** Do not assume a repaint wins. A first try at eight beasts (rat, hound, boar, bear, cat, mastiff, quillhog and a wolf) lost to the old ones and was thrown away, because the old ones have rich fur and the new had flat bodies. The wolf that did win is `tools/art/foes/redo/wolves/`: start from how it does fur.
- **No shared skeleton for a whole family.** Every kind that won was drawn for itself, on bones shared by at most two or three of the same build.
- If it does not plainly beat the old one after two tries at the gate, leave the old one in and say so.

---

## 4. What to read, and what wins when two rules disagree

1. The owner's own words (section 1), and whatever they tell you from now on
2. `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`
3. This file, and `docs/enemy_handoff/reference/`: the painter's brief (1), an example task (2), the critics' brief (3), an example critique (4)
4. `docs/boss_handoff/reference/2_STRAKER_MEASURED.md` and `3_LESSONS_FROM_THE_ENEMIES.md`
5. `CLAUDE.md` in the repository (the house rules, long and binding)
6. `tools/art/foes/redo/REMAKE.md` and `tools/art/foes/procession/redo/HANDBOOK.md` (how the painting kit works)
7. `docs/ENEMY_ART_HANDOFF.md`, only before touching a painter that several kinds share

Three disagreements, already settled:
- **Light.** The directive and the handbook say upper left. The engine's light comes from above on the side the figure FACES (`LIGHT` in `tools/art/rig.mjs`). Follow the engine.
- **"Preserve existing gameplay."** The owner asked for new attacks and guards, so adding them is right. The old moves stay about as dangerous as they were.
- **"Exact" anything** in the lessons was loosened by the owner on 22 December: similar in feeling, not a replica.

---

## 5. Setting up

**Never work in the main folder.** Several Claude sessions share it. Make a worktree of your own (Git Bash):

```bash
cd "/f/!   VESPERWRITHE/VesperWrithe Claude Files Redo"
git fetch origin main
git worktree add ".claude/worktrees/enemies" -b foes-casters-1 origin/main
cd "/f/!   VESPERWRITHE/VesperWrithe Claude Files Redo/.claude/worktrees/enemies"
export NODE_PATH="$(npm root -g)" PORT=8475     # where Playwright is
python tools/serve.py 8475     # leave it running in the background
```

- **The original game** is revision `e9c2786`. On the owner's computer it is already checked out at `.claude/worktrees/foes-base`: read it, never change it. Elsewhere: `git worktree add ../foes-base e9c2786`.
- To take over a half-finished branch: `git checkout -b <branch> origin/<branch>`, merge `origin/main` into it, then bake.
- For each group make a new branch `foes-<group>-<n>` from a fresh `origin/main` and push it at once, so other sessions see it is taken. Never name a branch `<area>-remake`: the room-art sessions claim areas that way.
- Ports 8431, 8447 and 8448 belong to the session that wrote this, and other sessions hold more between 8410 and 8497. Before you trust a port, check that it serves YOUR files.
- `cd` with the full quoted path in every command. The working folder tends to jump.
- On another computer: a full `git clone` (not a shallow one), Node, Python 3 with Pillow, the GitHub CLI signed in, and Playwright with Chromium.
- Put your own pictures and notes in `shots/` inside your worktree. Git ignores that folder.
- `.claude/worktrees/foes-overhaul` is the old workshop of the session that wrote this. It holds shelved art that must never be merged. Do not copy anything from it.

---

## 6. How to do one group

1. **Know the originals.** Read their part of `src/foes/<family>.js` and their painter. Make a picture: `python docs/enemy_handoff/scripts/kinds_row.py ../foes-base shots/<group>_orig.png <kind> <kind>`. For a kind of the "again" list make today's as well (`.` in place of `../foes-base`).
2. **Measure them**: `fight.mjs cost`, `idle`, `bite` (section 7). For a kind not yet remade, write the numbers down now.
3. **Write the task** as in `reference/2_EXAMPLE_TASK.md`: what is good and stays, what exactly is weak, two or three ideas for the new attack and guard, the files.
4. **The gate.** Two painted keys each: standing, and the main attack's held warning. Original, new and Straker on one line at 4x and 1x, in the room, and in black. It must plainly beat the original at 1x. If not, paint it again. Send the picture to the owner and go on.
5. **Everything else**: all clips, the fight, live cloth. Bake, film, look, fix. Judge pictures, never code.
6. **The two critics**, each a separate fresh agent (`reference/3_THE_TWO_CRITICS.md`). Merge both lists into one, fix, and send back only what changed. Up to three rounds.
7. **Checks** (section 8), **before and after to the owner**, **pull request**, **merge** (section 9).
8. **Bring this hand-off up to date** in the same pull request: the table in section 3, `status.json`, and the list.

### Where the files of a remade enemy live
| | An ordinary kind `KK` of family `FF` | Number `NN` of the Black Procession |
|---|---|---|
| Painter | `tools/art/foes/redo/<group>/KK.mjs` | `tools/art/foes/procession/redo/pNN.mjs` |
| Fight | `src/foes/redo/KK.js` | `src/foes/procession_arts/pNN.js` |
| Listed in | `src/foes/redo/index.js` (`index_add.py KK`) | already listed |
| Baked by | a new group: `tools/art/packs/<group>.mjs` (copy `smallbeasts.mjs`). `magi`, `casters`, `gaol`, `servants` (every "again" kind but the Procession's): already set up | already set up |
| Bake it | `node tools/bake_packs.mjs foe_rd_KK` | `node tools/bake_packs.mjs foe_procession_NN` |
| Where it stands | the area files, unchanged | `src/foes/procession_cast.js` |

- A remade kind becomes a family of its own; `KINDS[KK].was` is its old one. The old family's file and art stay, because its other kinds and the measuring tools use them.
- A bake that names nothing now stops with an error. Look for the line `foe_rd_KK ... frames`: without it nothing was baked.
- The bake turns any color that is not in `palette.mjs` into plain ink, so soft inner lines come out harsher than in a preview. Judge the baked sheet. `tools/art/foes/redo/magi/_ramps.mjs` shows how two kinds keep their inner lines.
- A kind whose fight leans on the engine's own `idle` or `wait` clips needs `drill: 1` in its stats.
- The Walker and the Mourner share the sheet `zombie`. If one ever needs a repair, bake it only with `bake_dead.mjs`.

---

## 7. Commands

Run from your worktree, with `NODE_PATH` and `PORT` set and your server running. `S` stands for `docs/enemy_handoff/scripts`.

| What | Command |
|---|---|
| The list of all enemies, brought up to date (about 10 seconds) | `node S/census.mjs` |
| A row of keys of any kinds, original or today's | `python S/kinds_row.py <checkout> <out.png> <kind> ...` |
| A quick look while painting, nothing baked | `node tools/art/foes/redo/_look.mjs <group> <kind> shots/a.png idle,walk 4` |
| The review sheets, new beside original | `node tools/foe_sheets.mjs shots/sheets/<kind> e9c2786 <kind>` |
| Does a foot slide under its own walk | `node tools/foot_slip.mjs foes <kind>,<kind>` |
| How much it hurts, original and now | `node S/fight.mjs cost <kind>,<kind>` |
| Does it ever stop fighting | `node S/fight.mjs idle <kind>` |
| Does any blow bite sooner than the original's | `node S/fight.mjs bite <kind>` |
| Can a clumsy man still beat it with his back to a wall | `node S/fight.mjs wall <kind>` |
| Procession only: is every way out of a blow still there | `node S/answers.mjs . NN` |
| Procession only: reach, height and time of each blow | `node S/reach.mjs NN` |
| Can it get about: kerb, step, drop, gap | `node tools/check_foe_nav.mjs <kind>` |
| A fight on film (no spaces inside a step) | `node tools/shot.mjs "room=library&x=20&y=20" shots/f "wait:20 spawn:<kind>@110 wait:60 shot wait:80 shot"` |
| The same at phone size | the same with `&touch=1` in the query and ` 844 390` at the end |

- `tools/shot.mjs` must print `no console errors`. `x` and `y` in its query count tiles, not pixels.
- `fight.mjs` prints the original and the remade one side by side. It takes the original's pictures from `../foes-base` (section 5). For a kind not yet remade, or one of the Procession, put `NEW=1` before it.

### Traps
- **Never run the whole `tools/bake.mjs`** for one group.
- `foe_sheets.mjs` stops half way, with an error about a size, for some one-of-a-kind foes (the Kiln Badger is one). For those, judge the clips from `_look.mjs` and from film.
- Judge whether a foe stands out from the wall in the rooms where it lives (`ENEMY_LIST.md` says which), not over the Library alone. The Library's brown is the hardest ground in the game and many never stand there.
- A clip the controller LOOPS while a guard or a wind-up is held must close on itself: whatever travels down the figure in its last key must already be starting again at the top.
- **A smear must never look like a second blade.** No ink round it, 2 px falling to 1, palest tone, and a 2 px gap between it and the weapon's point. An inked crescent joined to the tip reads as a scythe. `streak` in `tools/art/foes/procession/redo/p15.mjs` draws one after the outline is laid.
- At the held key of a warning, look for the hand: a fist lifted straight up vanishes behind a hood.
- `OLD=1` in `_look.mjs` shows nothing for a kind that was already remade: its old picture is only in the original checkout. Use `kinds_row.py ../foes-base`.
- `assets/art.json` is a single long line, so git cannot merge it. Get the three versions with `git show :1:assets/art.json`, `:2:` and `:3:` into files, then run
  `python docs/boss_handoff/scripts/_merge_art.py base.json yours.json main.json assets/art.json`. Where both changed one entry it takes main's and says so: bake yours again afterwards.
- Line endings differ between worktrees. Compare with `diff --strip-trailing-cr`.
- Do not edit a painter or kit that other kinds are baked from.
- An enemy of the Procession hangs or stands at one set point. When an area is repainted a stair may end up on it: `check_procession.mjs` tells you.

---

## 8. Checks before every merge

Run these four at a time, not one after another.

`check_woods` `check_sallowrun` `check_castle` `check_phobos` `check_scen` `bake_stairs` `check_doors` `check_kit` `test_lore` `check_materials` `check_vigil` `check_enemy_techniques` `test_attack_art` `test_encounter_art` `test_encounter_pixels` `test_encounter_rigs` `check_comments`
(each is `node tools/<name>.mjs`; `bake_stairs` without `--write` only reports). For the Procession also `check_procession`.

Then `node tools/check_foe_nav.mjs <kinds>`, and the slow ones in the background: `node tools/check_rooms.mjs all` (every room clean) and `node tools/mem_walk.mjs all 2` (memory must level off).

Then play each kind once in a room where it stands, to its death, at 960 x 540 and at 844 x 390 with `touch=1`, with no console errors.

**Already failing on main on 22 December, not your doing:** `check_portents`, `check_carnage`, `check_wake`, `check_glutton`, and `check_hung` (13 rods in 7 rooms). 

---

## 9. Pull request and merge

1. Send the owner one before-and-after picture of the group, at exact pixels, never shrunk. Do not wait unless they object.
2. Say in plain words what changed, what was checked, and **what was not tested** (a real phone, a controller, the Xbox, sound by ear).
3. Fetch main again just before merging. If it moved, merge it in, bake again and rerun the checks it touches.
4. Merge with `gh pr merge <number> --squash`. Do not turn on auto-merge.

Get the owner's go-ahead for pushing and merging in your own conversation. The opening message in section 12 gives it.

---

## 10. Rules that must not be broken

- **Never use a paid generator** (Tripo, Meshy, Blender's `generate_3d`, or any other) without the owner's yes to that exact call. Give the tool, its main options and the estimated credits first. All the art so far is painted by our own scripts.
- **No knight, no boss, no room art.**
- Never put the owner's name, email or other private details into anything sent outside. The repository is public.
- Never delete or overwrite files you did not make. Never use a bare `git stash`: all the worktrees share one stash.
- Stop only programs you started.
- Never edit `src/roomedits.js`: it holds the owner's own edits.
- Colours come only from the master ramps in `tools/art/palette.mjs`. No rotated or scaled bitmaps, no soft edges, no single-pixel noise.
- Do not thin out foes or their numbers. Life, damage and pace stay about as they are.
- The dead claw up only out of earth. No wind indoors. Whatever hangs, hangs from something.
- Velscour's V belongs in the city and the castle, never in Bellmourn or the Gallowswood. Nothing of Tessariel's belongs on his ground.

## 11. Working with the owner, and the allowance

- The owner likes short, plain messages, pictures more than words, and steady progress without questions. Ask only when a choice is truly theirs.
- Say plainly what is not finished or not tested.
- **Keep it lean.** One group at a time, or two at most. One painter for a group, then the two critics. Give each a brief that names the files, so it need not search. Send the same painter its fix list rather than starting a new one: it already knows the figures.
- A repaint of the "again" kind costs far less than a remake with new moves.
- Push the branch whenever a stage is finished, even if it is not ready. If your allowance runs out, whoever comes next can only see what was pushed.

---

## 12. Opening message for the owner to paste

> In the Vesperwrithe repository (https://github.com/Agilancer/vesperwrithe, branch `main`), read `docs/ENEMY_HANDOFF.md` to the end and follow it. Carry on repainting the ordinary enemies from where it says things stand, in its order. Never touch a knight or a boss. Follow my directive to a T, critique and iterate. Show me before and after
> pictures of everything you finish, and don't pause for an answer. You may push, open a pull request and merge each group once its checks pass. Never use a paid generator without asking me first.

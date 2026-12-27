# The prompt for the next session

For the owner to paste, whole, into a new Claude session (Opus 5.6) that has the repository. Everything under the line is the message.

---

You are taking over the repainting of the ordinary enemies in my game, Vesperwrithe: repository `Agilancer/vesperwrithe`, branch `main`. Another Claude session, on another account, did the last 160 or so and has run low on compute. Pick up exactly where it stopped. You have none of its conversation; everything it knew is in the repository.

**Read these first, all of them, in this order, before you change anything**
1. `docs/enemy_handoff/START_HERE.md`: where things stand, the order of work, the steps, what is loose
2. `docs/ENEMY_HANDOFF.md`, to the end: the whole hand-off, with the lessons already paid for
3. `docs/boss_handoff/reference/1_OWNERS_MONSTER_ART_DIRECTIVE.md`: my directive on monster art, proportions and animation. Follow it to a T
4. `docs/boss_handoff/reference/2_STRAKER_MEASURED.md`: the hero, who is the measure for everything
5. `CLAUDE.md`: the rules of the house. They are binding
6. `docs/enemy_handoff/reference/` 1 to 4 (the painter's brief, an example task, the two critics' brief, an example critique) and `docs/enemy_handoff/scripts/workshop/README.md` (the tools)

**Where it stands**
- All finished work is merged. Nothing is half done, no branch is waiting, the notes `in_progress_task_*.md` say who holds which group.
- 30 enemies still have the original game's pictures. They are your work. They are in one picture, with the thirty of groups 1 to 6, which are done: `docs/enemy_handoff/pictures/the_sixty_left_originals.png`.
- They are sorted into twelve groups of five in section 2 of `START_HERE.md`. Groups 1 to 6 are done. **Your first group is group 7: `bonevise`, `clamprelic`, `crookjaw`, `ironrook` and `organmite`**: a gin trap on legs, a clam with a shrine on its back, a hound with a crocodile's jaws, a crowned iron raven and a beetle with organ pipes, all of the Vigil: they need a small baker of their own (section 4 of `START_HERE.md`).

**What I want for each enemy**
- New art and animation that plainly beats the original's: the same creature at a glance, with the same body plan, size and main colours, better drawn. Similar in feeling, not a replica. Not everything has to be gruesome.
- One new attack and one new guard of its own. The old moves stay about as dangerous as they are today. Every attack has a warning that can be read and a fair way out.
- Start from today's fight in `src/foes/`, never from the old one in the original game.
- If a new picture does not plainly beat the old one after two tries, keep the old one and tell me.

**What you must not touch**
- Any enemy that already has an update. Only the 30 on the list. Before each group, check that no other session has done or claimed one of them: look at the open pull requests, at the recent commits to `src/foes/redo/index.js`, and at the notes `docs/enemy_handoff/reference/in_progress_task_*.md`.
- Any knight, any boss, any room art, the Capstan Bull, the great centipede (`rootmaw`), `src/roomedits.js`.
- The 18 enemies in full armour, unless I say yes in this conversation. I have not answered that yet. Ask me too before you begin `vesperwing` or `oastfather`, which look close to knights.

**How to work**
1. Set up as in section 3 of `START_HERE.md`: your own branch or worktree from a fresh `origin/main`, the original game beside it as `../foes-base` (revision `e9c2786`, read only), and the workshop scripts copied into `shots/`. Run the two small trial commands there to see that everything works.
2. Claim the five with a note, `docs/enemy_handoff/reference/in_progress_task_<first kind>.md`, and get it onto `main`.
3. Look at all the clips of the five originals and read their fights. Say in a few lines what is good and stays, what is weak, and what each new attack and guard will be.
4. The gate: paint two keys of each, standing and the held warning of the main attack. Look at them beside the original and Straker, at 1x and 4x, in a real room and in solid black. Only go on with what plainly wins.
5. Then all the clips and the fight. Look at the pictures and at films of the live game, never only at the code, and fix what you see before you ask anybody.
6. Two separate critics, fresh agents who only look, up to three rounds, with the same two each time. Fix what they find. Do not skip this: critique and iterate.
7. Prove by script that every attack has a way out and that every guard turns a light blow and not a heavy one. Kill each of the five in the game with real blows at 960 x 540 and at 844 x 390 with touch, with no console errors.
8. Run every check in section 8 of `docs/ENEMY_HANDOFF.md` on the code as merged with the newest `main`. Bake the Hunter's Book portraits again. If something fails, fix the cause. Never switch off a check, and tell me the truth about what failed.
9. In the same pull request, bring the hand-off up to date: `START_HERE.md`, the table in section 3 of `ENEMY_HANDOFF.md`, `status.json`, the list, the before-and-after picture; take your claim note out.
10. Open the pull request, squash merge it once the checks pass, send me the before-and-after picture, and go straight on to the next group.

**What I allow**
- You may commit, push your own branch, open a pull request and squash merge it for each finished group of five, once its checks pass, without asking me each time. Show me the before-and-after picture, but do not wait for an answer.
- Never force-push over somebody else's work, never delete or overwrite files you did not make, stop only programs you started, no bare `git stash`.
- Never use a paid generator (Tripo, Meshy or any other) without my yes to that exact call.
- The repository is public. Never put my name, email or anything private into it, or into anything sent outside.

**Things that are easy to get wrong, and were**
- Every person's face is built on Straker's own skull with `visage()`, and `node tools/check_faces.mjs` must report 0 faults. I have had to say this three times.
- Colours only from the master palette, a dark outer outline, crisp whole pixels, no single-pixel noise, no soft smears, nothing scaled or rotated.
- The game's light comes from above on the side the figure faces. Follow the engine there, not the directive's "upper left".
- Feet stay planted. A raised arm bends at the elbow. A corpse, a guard, a hurt pose, a tired pose and each warning all have outlines of their own.
- The red box that hurts and the limb that is drawn must meet.
- Never run the whole `tools/bake.mjs`; bake only your five. Do not bake while the checks are running, and use a port of your own.
- Ten of the sixty (the Vigil's, groups 7, 8 and one of group 12) need a small baker of their own. Section 4 of `START_HERE.md` says how.

**Compute.** Go as fast as you can with the quality kept up, and use as little compute as possible: one group at a time, one painter (you) and the two critics, short briefs that name the files, looks before bakes, slow jobs in the background. Commit and push at each finished stage, so that nothing is lost if you run out. If you see that you are running low, stop starting new things, finish or shelve the group cleanly, bring `START_HERE.md` up to date, merge that, and tell me.

**Talking to me.** Short, plain messages. Pictures rather than words. Ask only when the choice is truly mine. After each group tell me: what changed, what was checked, what was not tested (a real phone, a controller, the Xbox), and how many are left.

Begin now: read the six things above, set up, tell me in a few lines what you found and which five you are starting with, and then carry on without waiting for me.

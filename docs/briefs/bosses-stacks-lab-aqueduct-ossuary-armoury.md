# Brief: Bosses: stacks, lab, aqueduct, ossuary, armoury

Agent id afe2ee25655cc00e3, worktree branch `worktree-agent-afe2ee25655cc00e3`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially src/bosses/index.js (the BOSS MODULE and ARENA contract), src/foes.js (the core and F), and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8416 with `python3 tools/serve.py 8416 &`, and run every shot as `PORT=8416 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/bosses_2/.

YOUR PART: five bosses. You own src/bosses/{stacks,lab,aqueduct,ossuary,armoury}.js, tools/art/bosses/{stacks,lab,aqueduct,ossuary,armoury}.mjs (each bakes atlas boss_<area>), and one palette block `export const BOSSES_2` appended to tools/art/palette.mjs.

* stacks: The Last Archivist. Arena 2x2, among towering shelves.
* lab: The Homunculus Choir. Arena 2x1.
* aqueduct: The Sluice Leviathan. Arena 3x1, water: the hero swims with Tidebreath, which he has by now.
* ossuary: The Bone Colossus. Arena 2x2, a pit.
* armoury: The Twin Castellans, two knights who fight as a pair. Arena 2x1.

Every boss is a huge, unique fight:
* Big, many-part and fully animated. Most stand at least twice Jamie's 54 px; some fill much of the arena.
* Three or more distinct attacks, each with a clear tell (a wind-up you learn to read).
* At least two phases: at half life it changes (a new attack, more speed, the arena itself changing).
* An arena made for it, through `arena(r, A)`: platforms, pillars, hazards that fit the area, rings, liquids. The doors must stay clear, and tools/check_castle.mjs must pass.
* A dramatic death: return true from die() and play it out. Shake, collapse, bursts, then F.gone(e).
* Adds only if they serve the fight (F.spawn).
* Fair: every hit avoidable once learned, beatable at that depth.
* Its own name banner and life bar come from the core.
* Missiles are drawn at every angle they fly in (no rotated or scaled bitmaps).
* Places must make sense: nothing hangs at head height, weapons are swung the way their kind is swung, and the dead only claw up out of earth.
* Original designs only.

Test each fight in the game: start in the arena with `&room=<arena id>&abil=all`, walk in so the portcullis falls, and fight it with scripted inputs. Screenshot every attack and both phases, on desktop and on a phone.

When you are done, write the contact sheet and the in-game shots. Commit your source with the attribution lines from the brief; do not commit assets/. Then report: each boss (name, size, attacks, phases, arena), the files, any `// core:` changes, and anything unfinished. After that, three critics will review your work and you will be asked to fix what they find.

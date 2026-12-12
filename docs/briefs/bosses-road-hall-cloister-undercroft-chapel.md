# Brief: Bosses: road, hall, cloister, undercroft, chapel

Agent id ab996d72faa779e7c, worktree branch `worktree-agent-ab996d72faa779e7c`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially src/bosses/index.js (the BOSS MODULE and ARENA contract), src/foes.js (the core and F), and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8415 with `python3 tools/serve.py 8415 &`, and run every shot as `PORT=8415 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/bosses_1/.

YOUR PART: five bosses. You own src/bosses/{road,hall,cloister,undercroft,chapel}.js, tools/art/bosses/{road,hall,cloister,undercroft,chapel}.mjs (each bakes atlas boss_<area>), and one palette block `export const BOSSES_1` appended to tools/art/palette.mjs.

* road: an intro boss in the open, on the road's graveyard stretch. It uses `field`. Read src/rooms.js and tools/art/road.mjs to find the stretch. It is the first fight of the game: a new hero with 60 life and a shortsword must win it, so keep it gentle but dramatic. Something of the graveyard that comes up out of the earth.
* hall: The Gatewarden, in the open, on the Grand Entrance's ground floor (`field`).
* cloister: The Marble Warden. A living statue? Your design. Arena 2x1.
* undercroft: The Larder Butcher. Arena 2x1.
* chapel: The Hollow Abbess. Arena 2x2, the tall nave.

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

# Brief: Bosses: conservatory, menagerie, mirrors, foundry, clock

Agent id ac673728442c4ca32, worktree branch `worktree-agent-ac673728442c4ca32`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially src/bosses/index.js (the BOSS MODULE and ARENA contract), src/foes.js (the core and F), and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8417 with `python3 tools/serve.py 8417 &`, and run every shot as `PORT=8417 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/bosses_3/.

YOUR PART: five bosses. You own src/bosses/{conservatory,menagerie,mirrors,foundry,clock}.js, tools/art/bosses/{conservatory,menagerie,mirrors,foundry,clock}.mjs (each bakes atlas boss_<area>), and one palette block `export const BOSSES_3` appended to tools/art/palette.mjs.

* conservatory: Mother Nettle. Arena 2x2, the glasshouse, with grapple rings: he has the Briar Grapple by then, and A.ring() places rings.
* menagerie: The Chimera. Arena 3x1.
* mirrors: The Reflection, a dark double of Jamie who copies his moves. Bake a shadow recolour of the hero's own baked frames in your painter: keep him recognisably Jamie (man bun, undercut, scarf), but cast in shadow. Arena 2x1, mirrors.
* foundry: The Forge Tyrant. Arena 3x1, molten floors: he has the Ember Ward only after this fight, so lava still hurts.
* clock: The Pendulum Knight. Arena 2x2, swinging pendulums and gears.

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

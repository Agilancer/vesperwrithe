# Brief: Spells: 30 spells with spectacular effects

Agent id aedf53abf022e2dc4, worktree branch `worktree-agent-aedf53abf022e2dc4`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, how to test and how to deliver. Then study how spells work now: src/gear.js (SPELLS: 30 spells in 8 elements), src/magic.js (cast, shots, mfx, updateMagic, drawMagic, smite on foes), tools/art/gear.mjs (the spell effect frames it bakes), src/fx.js (fx, lights, particles), src/assets.js (veil: dithering is the only transparency), src/foes.js (smite reaches the new foes; pass `el` in the options to meet their weak/resist), and src/main.js (where magic is drawn). Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8420 with `python3 tools/serve.py 8420 &`, and run every shot as `PORT=8420 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/spells/.

YOUR PART: 30 spells, each with spectacular effects. The genre's best spell screens are the bar: a cast that makes you stop and look.

* Every spell gets its own effect, never a recolour of another. Build it in stages: the charge or gather at his hands, the release, the travel or the field, the impact, the lingering afterglow.
* Use big baked multi-frame sprites where they help: pillars of fire, ice lances growing in segments, chained lightning drawn bolt by bolt, holy beams, rains of blood needles, tornado columns, earth spikes erupting along the floor, a dark orb that drinks the light.
* Add screen-wide moments the rules allow: dithered flashes and veils over the screen (no alpha blending), shake, hit-stop, real light sources in G.lights, particle bursts, ground decals.
* Everything stays inside the master palette. Effects are drawn on the grid at every angle or size they need: no rotated or scaled bitmaps.
* Balance the mana cost, damage and elements (fire, ice, storm, holy, dark, blood, wind, earth) across the 30.
* Keep the ids that saves may hold (they are in G.save.spells and eq.spell), or migrate them in loadSave.
* Each spell needs a spell-book icon for the equipment page and the shop.
* Phones must stay smooth with the biggest spell on screen and six foes in the room: no per-frame canvas creation, and caps on particles.
* Effects atlases are lazy packs: put the painter at tools/art/packs/spells.mjs (read tools/bake_packs.mjs), under 2048 px per image, and load the readied spell's atlas when it is equipped (src/assets.js need()).

You own SPELLS (move them to src/spells.js and re-export from gear.js if you like), cast() and the spell effects in src/magic.js (or a new src/spellfx.js), and the spell painter. Another engineer owns the weapons, equipment, loot, shop and the equipment page: leave those alone, apart from the smallest hook you need.

When you are done, write a contact sheet (every effect's frames) and, for every spell, an in-game screenshot at its most spectacular moment, cast in a room with foes (stage them with F.spawn from src/foes.js, or with the risen dead if no new kinds exist in your worktree yet). Check a phone run. Commit your source with the attribution lines from the brief; do not commit assets/. Then report: each spell (name, element, cost, what it does), the files, any `// core:` changes, and anything unfinished. After that, three critics will review your work and you will be asked to fix what they find.

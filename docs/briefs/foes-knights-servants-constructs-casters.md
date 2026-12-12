# Brief: Foes: knights, servants, constructs, casters

Agent id a8aaff47cadada20a, worktree branch `worktree-agent-a8aaff47cadada20a`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially the contract at the top of src/foes.js and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8412 with `python3 tools/serve.py 8412 &`, and run every shot as `PORT=8412 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/foes_garrison/.

YOUR PART: four foe families, the garrison and the household. You own src/foes/{knights,servants,constructs,casters}.js, tools/art/foes/{knights,servants,constructs,casters}.mjs (each bakes atlas foe_<family>), and one palette block `export const FOES_GARRISON` appended to tools/art/palette.mjs.

* At least 14 distinct kinds per family, 56 or more in all. Each must be unique in silhouette, kit and behaviour. Palette swaps don't count toward the 14, though you may add recoloured deeper-area variants on top.
* Every kind is fully animated: idle, move, an attack with a readable wind-up, hurt and death, plus anything else its behaviour needs.
* Missiles are drawn at every angle they fly in (no rotated bitmaps), or spun through baked frames.
* Give each kind a name, depth-0 stats tuned to its role, and weak/resist where it makes sense.
* knights (the owner asked for these by name): axe knights that throw spinning axes in arcs, high and low, which come back or stick; halberdiers; sword-and-shield knights that block blows from the front (use the family's hit() hook to refuse frontal blows); great knights; lancers that charge; flail knights; armoured crossbowmen; a mounted-less "Hollow Champion"; others of your own. Weapons are swung the way their kind is swung: an axe chops, a halberd sweeps or thrusts, a flail whirls.
* servants: marionettes, porcelain dolls, butlers who throw plates, maids, jesters juggling knives, clockwork footmen, a puppeteer's hand, and so on.
* constructs: clay, brass and iron golems; clockwork soldiers; gear-spiders; furnace engines; sentry turrets (spawn 'place'); a bell automaton; and so on.
* casters: witches, cultists casting fire, hexers, alchemists throwing flasks that burst, astrologers with star bolts, a lich-priest, and so on. Never raise the dead from stone floors: the dead only claw up out of earth. Summon other things, or only where the ground is earth.
* Spread the kinds over the areas that fit, so each of these areas has several of yours: armoury, keep, ramparts, spire, foundry (constructs, knights), clock (constructs, servants), mirrors (servants), lab (casters, constructs), chapel and observatory (casters), stacks (casters, servants), cloister (a few knights).

Make them look and move like the best of the genre's late-90s enemies: weight, anticipation, follow-through, readable at 1x on a phone.

When you are done, write the contact sheet and the in-game shots. Commit your source with the attribution lines from the brief; do not commit assets/. Then report: the kinds (id, name, family, areas, one line each), the counts, the files, any `// core:` changes, and anything unfinished. After that, three critics will review your work and you will be asked to fix what they find.

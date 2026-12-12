# Brief: Foes: bones, spectres, heads, gaol, mimics

Agent id a19b39555353faa2c, worktree branch `worktree-agent-a19b39555353faa2c`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially the contract at the top of src/foes.js and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8411 with `python3 tools/serve.py 8411 &`, and run every shot as `PORT=8411 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/foes_dead/.

YOUR PART: five foe families, the dead and the haunted. You own src/foes/{bones,spectres,heads,gaol,mimics}.js, tools/art/foes/{bones,spectres,heads,gaol,mimics}.mjs (each bakes atlas foe_<family>), and one palette block `export const FOES_DEAD` appended to tools/art/palette.mjs.

* At least 12 distinct kinds per family, 60 or more in all. Each must be unique in silhouette, kit and behaviour. Palette swaps don't count toward the 12, though you may add recoloured deeper-area variants on top.
* Every kind is fully animated: idle, move, an attack with a readable wind-up, hurt and death, plus anything else its behaviour needs.
* Missiles are drawn at every angle they fly in (no rotated bitmaps), or spun through baked frames.
* Give each kind a name, depth-0 stats tuned to its role, and weak/resist where it makes sense (bones are weak to crush and holy, spectres resist slash but are weak to holy, and so on).
* bones: a skeleton that throws bones in arcs; one that falls into a pile and stands again unless the pile is struck; spearmen; archers whose arrows are drawn in flight; a shield-bearer; a great skeleton; a bone-serpent; others of your own. The dead only claw up out of earth: use spawn 'earth' only on earth floors, and otherwise 'edge' or 'place'.
* heads: snake-haired gorgon heads that cross the screen in a sine wave and keep coming in streams (spawn 'wave'), burning skulls, wailing masks, bell-heads, ones that stop and spit, and so on.
* spectres: ghosts that pass through walls, banshees, wraiths, possessed armour that throws its sword, a lantern ghost, and so on.
* gaol: prisoners swinging chain-and-ball, an executioner with an overhead axe chop, torturers, hooded gaolers, an iron-maiden thing, and so on.
* mimics: a chest mimic (spawn 'place', waking when he comes near), flocks of flying books, haunted chairs and armoires, a portrait that spits, a candelabrum that walks, and so on.
* Spread the kinds over the areas that fit, so each of these areas has several of yours: cloister, chapel, stacks, ossuary, mirrors, oubliette, armoury, keep, spire (heads also in clock and observatory; gaol mainly oubliette and undercroft; mimics mainly stacks, mirrors, keep).

Make them look and move like the best of the genre's late-90s enemies: weight, anticipation, follow-through, readable at 1x on a phone.

When you are done, write the contact sheet and the in-game shots. Commit your source with the attribution lines from the brief; do not commit assets/. Then report: the kinds (id, name, family, areas, one line each), the counts, the files, any `// core:` changes, and anything unfinished. After that, three critics will review your work and you will be asked to fix what they find.

# Brief: Foes: bats, beasts, insects, plants, slimes

Agent id a9972219771abca75, worktree branch `worktree-agent-a9972219771abca75`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially the contract at the top of src/foes.js and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8413 with `python3 tools/serve.py 8413 &`, and run every shot as `PORT=8413 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/foes_beasts/.

YOUR PART: five foe families, the beasts and the growing things. You own src/foes/{bats,beasts,insects,plants,slimes}.js, tools/art/foes/{bats,beasts,insects,plants,slimes}.mjs (each bakes atlas foe_<family>), and one palette block `export const FOES_BEASTS` appended to tools/art/palette.mjs. You may also add a kind or two of yours (bats, rats) to the `kinds` arrays of the road's and the hall's zones in src/rooms.js, and change nothing else there.

* At least 12 distinct kinds per family, 60 or more in all. Each must be unique in silhouette, kit and behaviour. Palette swaps don't count toward the 12, though you may add recoloured deeper-area variants on top.
* Every kind is fully animated: idle, move, an attack with a readable wind-up, hurt and death, plus anything else its behaviour needs.
* Missiles are drawn at every angle they fly in (no rotated bitmaps), or spun through baked frames.
* Give each kind a name, depth-0 stats tuned to its role, and weak/resist where it makes sense.
* bats: bats that hang from the vault and swoop when he passes (spawn 'ceiling'); giant bats that shed small ones; gargoyles that perch, then dive (stone: they resist slash and are weak to crush); harpies dropping feathers; vampire bats; and so on.
* beasts: hounds that pounce, wolves that run in packs, rats in swarms, boars that charge, bears, the menagerie's leaping cats, a two-headed dog, and so on.
* insects: spiders that drop on threads from the ceiling and climb back; rolling beetles; moths shedding dust; wasps; mantises; scorpions with a tail strike; centipedes; and so on.
* plants: screaming mandrakes, snapping flowers and lashing thorn vines (spawn 'place'), walking trees, spore pods that burst, and so on.
* slimes: slimes that hop and split when struck, molds set on the floor (spawn 'place'), acid jellies, tar blobs, and so on.
* Spread the kinds over the areas that fit, so each of these areas has several of yours: undercroft (rats, slimes, spiders), conservatory (plants, insects), menagerie (beasts, insects, bats), aqueduct (slimes, bats), ossuary and oubliette (insects, slimes, bats), cloister and chapel (bats), clock and ramparts (bats, gargoyles), lab (slimes).

Make them look and move like the best of the genre's late-90s enemies: weight, anticipation, follow-through, readable at 1x on a phone.

When you are done, write the contact sheet and the in-game shots. Commit your source with the attribution lines from the brief; do not commit assets/. Then report: the kinds (id, name, family, areas, one line each), the counts, the files, any `// core:` changes, and anything unfinished. After that, three critics will review your work and you will be asked to fix what they find.

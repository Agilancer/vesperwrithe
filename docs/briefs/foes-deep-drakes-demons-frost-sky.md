# Brief: Foes: deep, drakes, demons, frost, sky

Agent id a2059fb743b8361ec, worktree branch `worktree-agent-a2059fb743b8361ec`.

You are one of ten engineers building Vesperwrithe's castle in parallel. Each of you works in your own git worktree, and yours is your current directory. Vesperwrithe is a 2D pixel-art action RPG in plain browser JS.

First read CLAUDE.md, docs/ART_BIBLE.md and docs/BUILD_BRIEF.md. They hold the rules, the contracts, how to test and how to deliver. Then read the files the brief points to, especially the contract at the top of src/foes.js and the whole of tools/art/zombie.mjs and tools/art/rig.mjs. Run `node tools/bake.mjs` once before testing. Serve YOUR worktree on port 8414 with `python3 tools/serve.py 8414 &`, and run every shot as `PORT=8414 node tools/shot.mjs ...`. Put sheets and screenshots in /tmp/claude-0/s/590596291414/scratchpad/foes_elements/.

YOUR PART: five foe families, the elements and the deep. You own src/foes/{deep,drakes,demons,frost,sky}.js, tools/art/foes/{deep,drakes,demons,frost,sky}.mjs (each bakes atlas foe_<family>), and one palette block `export const FOES_ELEMENTS` appended to tools/art/palette.mjs.

* At least 12 distinct kinds per family, 60 or more in all. Each must be unique in silhouette, kit and behaviour. Palette swaps don't count toward the 12, though you may add recoloured deeper-area variants on top.
* Every kind is fully animated: idle, move, an attack with a readable wind-up, hurt and death, plus anything else its behaviour needs.
* Missiles (fireballs, ice shards, lightning, harpoons, spit) are drawn at every angle they fly in (no rotated bitmaps), or animated through baked frames.
* Give each kind a name, depth-0 stats tuned to its role, and weak/resist by element (fire things resist fire and are weak to ice, and so on).
* deep: fish-men that spit and leap, merrows with tridents (a thrust), crabs, frogs that tongue-lash, drowned sailors throwing harpoons, lamprey things, and so on. Most aqueduct rooms are dry stone, so they must work on dry floors.
* drakes: lizardmen with scimitar and shield, salamanders breathing fire, wyvern hatchlings that fly, basilisks, fire newts, and so on.
* demons: imps that fly and throw fireballs, hell knights, horned brutes, a clothed temptress who charms with projectiles, fire demons, gremlins, and so on.
* frost: ice wraiths, star wisps, comet heads that cross in waves, snow golems, frost archers, a crystal spider, and so on.
* sky: ravens and crows that dive, storm spirits throwing lightning, wind wraiths that push him back (do it with knock-back via F.hurt and a missile; do not edit player.js), kite-riders, falcons, and so on.
* Spread the kinds over the areas that fit, so each of these areas has several of yours: aqueduct (deep), foundry (drakes, demons), menagerie (drakes), observatory (frost, sky), ramparts (sky, drakes), keep and spire (demons), clock (sky), conservatory (a few drakes or frogs), lab (demons: homunculi, imps).

Make them look and move like the best of the genre's late-90s enemies: weight, anticipation, follow-through, readable at 1x on a phone.

When you are done, write the contact sheet and the in-game shots. Commit your source with the attribution lines from the brief; do not commit assets/. Then report: the kinds (id, name, family, areas, one line each), the counts, the files, any `// core:` changes, and anything unfinished. After that, three critics will review your work and you will be asked to fix what they find.

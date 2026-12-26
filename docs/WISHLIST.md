# What the game does not have yet, and could

Ideas from the gameplay overhaul (December 2026), for the owner to choose from. **25 December 2026: the owner chose all of it ("Do it all!")**; what is built says so at its line. Each has its reason: what it would give the play.

## What the rooms themselves asked for (small to middling; mostly new painting for places that exist)
1. **City fliers to kick across** (DONE: rooks, gulls and sky lanterns in six rooms of the city): a slow lantern-kite or a fat carrion bird that crosses a gap on a fixed line, so that the Heel is a way over as well as a blow.
2. **Barges that move** (DONE, the Barge Basin) on the wharf: the painted ones, live, to ride from quay to quay as they load and settle.
3. **A bell he can strike** (DONE, the Foundry, the Clock): its note stuns what stands under it and shakes loose what hangs.
4. **A ballista he can loose** (DONE, the Ramparts and the Barbican): turn it, let it go, and it opens a wall or nails a flier.
5. **A mirror that shows a foe before he is there** (DONE, three rooms of the Mirrors): the room is read in the glass.
6. **Lifts that stop at stages** (DONE: the Barbican's gate tower, the water-gate tower, the Gardens' shaft, the tun shaft), with a lever he pulls: a shaft becomes a choice of floors.
7. **Climbable goods**: trunks, coaches, tombs and casks painted to be stood on. (DONE: `src/encounters/goods.js`, `tools/art/goods.mjs`)
8. **Big machines alive**: the cellar's beam press, the armoury's drop hammer, the stacks' orrery. (DONE: `src/machines.js`)

## New foes, each for a question nothing asks now
1. **The Bell-ringer** (DONE, Barracks Ward, Foundry, Clock Tower): harmless alone; every toll hastens the others. Whom do you go for first?
2. **The Tether pair** (DONE, the coupled gaolers, Cell Block): two gaolers with a chain between them. Jump it, duck it, or make them wind it round a pillar.
3. **The Ferryman** (DONE, the Wharf): poles a raft and fights from it, and his raft is the only way over.
4. **The Glazier** (DONE, Mirror Gallery, Conservatory): sets panes of glass in the air that stop your blows and carry your weight.
5. **The Copyist** (DONE, Long Library, Royal Chapel): does what you did two seconds ago. Trick him into his own trap.
6. **The Mimic stair** (DONE, the Living Stair: Dukes' Row, the Keep): a flight that was not there the last time.
7. **The Kite-knight** (DONE, Outer Ramparts): a knight on a tether of wind out on the walls, brought down only by the Heel.

## New areas
1. **The Drowned Quarter** (DONE: seventeen rooms under the Tanners' Steps; four ways up into the city; no lord lives there): a street with its lamps still lit, flooded. Bells of air, currents, and one tide for the whole of it, that he turns at a wheel. Its prize is the Skimming Irons: the Heel springs off water.
2. **The Hanging Gardens** (DONE: fifteen rooms, down through the floors of the Rookeries and Dukes' Row; no lord lives there), on chains under the Rookeries: every floor sways with his weight. The platforming area.
3. **The Whispering Mines** (DONE: seventeen rooms under the Gallowswood's last toll and the city's wall; no lord lives there): tubs on rails, roofs that whisper before they come down, a light he carries that both shows and draws. Its prize is the Breaker Irons: the Heel goes through rotten floors.
4. **The Carnival of Ash** (DONE: eighteen rooms outside the Cinder Quarter's west wall, and a way over the wood to the hunter's lookout; no lord lives there): a burnt fair that is open yet, because nobody has rung closing time. A great wheel and a roundabout to ride, slack ropes, a cannon, a ghost train, a strongman's machine rung with the Heel, a ball where a mask makes him a guest, and three small games to play again for a stake. Its prize is the Tumbler's Sash: a somersault in the air, once a leap, that nothing can hit.
5. **The Inverted Keep** (DONE: twenty-two rooms under the black water of the Drowned Aqueduct, by a grate that opens when the journey has been to its end): the castle's own great rooms as they lie in the water, painted by the castle's own painters and stood on their heads, with floors, stairs and foes laid anew the right way up. Lamps stand on their chains and lean the way he does; furniture floats, and an hourglass makes it all fall. On the throne sits the other Straker, who beat Velscour too, and sat down for a minute. Its prize is His Own Reflection: whatever he strikes, it strikes a moment after.

## Places for the foes who had none
DONE for twenty-five kinds, 47 posts (the Executioner, the Anvilhead, the Iron Golem, the Snow Golem, the Basilisk, the Twin Hound, the Rat King, the Champion of the Chain and others: `git log -- src/encounters`).
Still in no room, because their pictures are older than the game's now and want remaking first: `hanged` `firefiend` `auroraserpent`, and `greyfang` `nightmane` `ashback` `ashlycan`, the old wolves.

## Ways to play
1. **A boss rush** and **a time trial** for each area's main way, with his own ghost to race. (DONE: the Trials, on a journey's page on the title, `src/trials.js`.)
2. **A hunter's book** (DONE: the Hunt page of the book, `src/hunt.js`): a bounty for each kind of foe (fell it unhurt, with its own weapon, by the Heel), a small gift for each page filled.
3. **Heel upgrades** (DONE: the Breaker Irons in the Whispering Mines, the Skimming Irons in the Drowned Quarter) found late: a kick that breaks cracked floors, one that skips along water.
4. **A harder journey** after the first: other casts in the same rooms, from a second line in the encounter book (DONE: the Second Night, `src/night.js`).
5. **Room challenges marked on the map** (DONE: `src/feats.js`): a gold corner on a room crossed without touching the floor or taking a blow.

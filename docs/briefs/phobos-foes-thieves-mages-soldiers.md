# Brief: Phobos foes: thieves, mages, soldiers

Agent id ac0070dc0e2c787c6, worktree branch `worktree-agent-ac0070dc0e2c787c6`.

You are the PHOBOS FOES agent for Vesperwrithe. First read docs/briefs/common.md in full and follow it. Your port: 8435. Your scratch folder: /tmp/claude-0/s/590596291414/scratchpad/phobosfoes/.

The owner wants the City State of Phobos (the last great land before the castle; another agent builds its districts) filled with the foes his own game's docs describe: "Check the bm repo for all the information on it, and use that to build out the different parts of the city and what kind of enemies ... you should use". Read /home/user/agilancer/bm/docs/PHOBOS*.md (PHOBOS.md, PHOBOS-LAYOUT.md, PHOBOS-TOWN.md, PHOBOS-GRAND.md, PHOBOS-CASTLE.md...) and any bm source that lists Phobos's enemies and factions. The city's foes: thieves and cutpurses, evil mages and necromancers, the undead, and Velscour's knights, generals, dukes and liches, in the city's liveries (blood red, royal blue, white with skulls, forest green, grey with gold) and factions (the Pennyless, the Chain Duke's men, the Quiet Watch, the Ashwardens, General Varkoth's soldiers...).

Make about 40-50 kinds across the five stubbed families (src/foes/cutpurses.js, magi.js, citydead.js, soldiery.js, lords.js; art in tools/art/foes/<family>.mjs; read the contract at the top of src/foes.js and study an existing family and its art):
- cutpurses: pickpockets who snatch gold and bolt, knife throwers, roof-runners who leap between rooftops and drop on him, garrotters who wait in doorways, bravos with rapier and dagger, a fence's bruiser with a cudgel swung overhead.
- magi: fire, frost and storm casters with honest telegraphs, a blinker who teleports, ward-weavers (Mages' Rise), necromancers who raise the dead from EARTH only (the Bone Yards), a bone-witch, an augur.
- citydead: the risen of the Bone Yards and the Cinder Quarter (they claw up out of earth only), plague-dead, hanged men, burnt walkers, grave-hounds.
- soldiery: Velscour's soldiers by livery and arm: spearmen (thrust), halberdiers (chop overhead), crossbowmen (kneel, aim, loose), shield-bearers (block, bash), swordsmen (from over the shoulder, the way a sword is swung), sergeants who whistle up more, watchmen with lanterns (the Quiet Watch), archers on walls.
- lords: elites: knight-captains in plate, a duellist duke, a general's standard-bearer, a lich in robes and rot, a black knight.
Give every kind `areas` naming the districts it lives in (ids: barbican, cinder, rookeries, chainmarket, wharf, tanners, boneyards, barracks, magesrise, dukesrow, approach, sewers) so each district has its own mix fitting the owner's docs, and a spawn type (edge, earth (earth only), air, place, wave) that makes sense; levels fit districts of lv 1-5 (the castle that follows starts at lv 6).
Every kind needs real animation (idle, walk, attack with anticipation, the strike and follow-through, hurt, death), weapons swung the way their kind is swung (the owner has rejected wrong swings before: maces and swords come from over the shoulder, spears thrust, halberds and axes chop overhead), a silhouette that reads at game scale, colours from the master ramps, and readable telegraphs. Look at the existing castle families for quality and match or beat them.
Test with `PORT=8435 node tools/roster.mjs <out> cutpurses,magi,citydead,soldiery,lords none` (contact sheets + a behaviour pass: each kind placed, stepped, killed, no errors) and in play (room=<any castle room>&... and spawn kinds with eval, see tools/shot.mjs), desktop and phone. Judge every sheet as a harsh critic against the genre's best and iterate.

Report as the common brief says, including each district's roster.

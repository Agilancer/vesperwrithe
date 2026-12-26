# The gameplay overhaul: what was changed (December 2026)

The owner's order: far more fun, truly challenging, every foe placed anew, platforming a bigger part of the game and always the building's own logic,
no cluster at a way in, no big room empty, every fight fun, better and more scenarios. The rules it was built to are `docs/GAMEPLAY_BIBLE.md`; the study
behind them is `docs/research/`; what is still owed is in `docs/HANDOFF.md`.

## In his hands
- **The Heel**: down + jump in the air. A diving kick that throws him back up off what it strikes, higher with jump held, and gives him his second jump
  back. His from the start. A shield takes no harm from it and still throws him up. A sign in the Gallowswood hints at it.
- A jump asked for in the stagger after a fall waits until he can steer (it used to go straight up and drop him in again).

## How hard it is
- Armour softens a blow and never cancels it; one blow takes at most three tenths of his life; more than one foe may strike at once only later on.
- Foes keep up with him; experience, prices, draughts, the lords' life and blows were set again along the whole journey (`node tools/balance.mjs`).

## Where they stand
- Every room has a line in the encounter book (`src/encounters/`): the one thing to do there, its foes tile by tile, its machines. The old random fill
  is used only where a room has no line, and none is without.
- Laws the checker holds every room to: nobody in his face at any way in or at the foot of the stair he comes down by; no big room empty or with one
  foe; two to four kinds; no two of one soldier side by side; everyone where his kind can stand; the dead only out of earth.

- **The Rootmaw is back** (24 December, the owner's order). The overhaul had written him out of Rootfall Hollow by mistake. He sleeps there again, alone, with the great cap at the
  end of his reach, and stands up to today's hero: life 330 where he had 106 (he fell to a plain masher in under four seconds), a fifth of his life a bite, venom for the man no lunge can
  reach, and hurt, sometimes a second lunge. A masher now loses nearly a whole life to him in twelve seconds; a man who reads him needs about fifty and can come away unhurt.
- The same mistake had put soldiers on the ground of five lords who wait in the open, and holes in the floor of two (Caldris, the Last Procession). Their floors are whole and theirs again.

## Platforming
- The main way jumps: at least a third of every area's fighting rooms have a leap on the road he would take. Floors have fallen in, bridges are broken,
  streets are flooded, each with a painted cause.
- The gins (`src/gins.js`): hoists, swings, wheels, scales, flags that give way, panes of light, things that throw him up, to ride; bobs, jets, spikes,
  stakes, presses, darts, rolling casks to mind; belts, draughts and gusts to be moved by; lamps to cut down on them. Each area owns one.

## Fights
- No blow without fair warning. Foes answer a rush, vary their timing, turn to something new when pressed, and owe him an opening after the big one.
- Every kind was fought by three bots (`tools/foe_duel.mjs`: one who stands, one who mashes, one who reads) and the dull or unfair ones were given new
  attacks and movement. Kind by kind: `docs/research/foe_worklist.md`.

- A critic of fights went over the first hour and the harshest: the Barbican's soldiers stand up to more than two blows and hit like soldiers, a shield stays
  up through its own wind-up, three blows that were meant to be ducked or jumped and could not be now can, a heavy's quick second blow costs less than
  its big one, the crossbowman never shoots from where he cannot be seen and shoots high, then low, and the waltzer spins at two heights.

## Scenarios
- The old ten kinds told better, new kinds added (their list is the header of `src/scenario.js` and section 7 of the bible).

## The six after it (24 December, from the owner's list)
- **His other hand and his first spell are found at once.** A throwing knife past the log on the first road (`woods_0`), the Spark on the bank of the Elder Oaks (`woods_1`): in plain
  sight, each just before something to try it on. The first weapon he finds goes into the empty hand by itself, and a slip says once a journey which button uses it (`teach` in
  `src/magic.js`). A chest that holds a thing he already owns gives another of its depth.
- **The book's pages turn on two keys** from anywhere in it: Q and E, or the two bumpers (`pageL`, `pageR` in `src/input.js`; they drink, look up and cast only while no book or desk
  is open: `book.on`). At a trader's desk they go between BUY and SELL. The order of a list is on the second weapon's button (keyboard I still does it).
- **Every piece says what it would change** against what he wears there, a set's bonus counted (`change` in `src/magic.js`): a green ▲ or a red ▼ beside each gift, in the book, at a
  trader's desk (where it also names what it would stand in place of) and on the tab of a thing just found.
- **The ways he could not pass are kept on his map** (`src/barred.js`): a lock is set on the corner map and the book's Map when he comes within sight of a barrier he has nothing
  for (a relic's gate, a gatehouse of Phobos, a cracked floor, a prize too high to reach). It springs open, in gold, the moment he has what it wants, and a slip tells him how many
  marked ways will open to him now; the Wayrings' map shows the gold ones. It is gone once he has been through, or has taken what lay behind. Everything is read from the rooms, nothing
  is placed by hand. A false wall is left unsaid until he has the Reading Glass. An older journey has its locks filled in from what he has walked.
- **A well-timed step back pays** (`BRINK`, `slip`, `slipped`, `sureBlow` in `src/player.js`): a blow or a missile that falls within a fifth of a second of his starting back, on him or on the
  place he has just left, misses whole. The foes go at half their pace for a little over half a second, an eighth of his mana comes back, and his next blow within two seconds is a critical one. Being
  touched, a fall or a gin pays nothing. No parry (the owner's word). With Shade Step the whole step is safe, and still only the well-timed part of it pays. A slip tells him of it the
  second time he is struck. A foe's own reach asks `slipped(box)`: `F.strike` and the missiles do it by themselves.
- **The first swing comes sooner.** Outside Bellmourn's gate (`src/encounters/town.js`) a dead man claws up by the old headstone as he steps off the bridge, alone, and another under the
  old tree once he is past the shrine (`near` in a book's line: how close he comes before one under the earth wakes). A slip names the two buttons as the first one rises. No sprint and no
  signpost (the owner's word), and nothing hostile inside the walls.
- **What does not flinch can be broken** (`src/stagger.js`). A foe in armour (123 kinds) or a lord (24 of them) has a small gold bar: over a foe's head once it has begun to fill, under a lord's life at the
  head of the screen. His own blows fill it by the share of its life they take (a heavy blow or a hammer more, a missile less, a blow turned on its guard a little), and a blow he slips at the last moment fills a
  third of it at a stroke. Full, it staggers: a foe drops what it was at and reels for a second with its armour good for nothing. Each time the bar is longer. Plain mashing seldom breaks a foe before it falls
  anyway: the bar pays for dodging and for heavy blows, and a foe that has not struck yet is not broken by light blows alone. A lord is never cut off in a blow: his full bar flashes till he is back at rest, he
  then stands open for a little over a second or till that has cost him 8% of his life, and it happens twice a fight at most. The lords whose own fight already breaks them have no bar (`OWN`).
  Measured with the bot that mashes and cannot die: the Barracks' lord 62 to 65 seconds before, 50 to 56 now; most others within a tenth of what they were.
- **Louder warnings.** The heavy tell's low note could not be heard on a phone's speaker: it has a horn over it now; its crimson rim stands for its first seven ticks before it pulses, four sparks draw in to the
  steel, and the light glint is brighter and twice as loud. A heavy blow held back for fairness's sake gets the crimson tell too (the Great Knight's cleave had only the glint).

- **What flies over the city bears a kick** (`flier` in `src/gins.js`; pictures `tools/art/gins/fliers.mjs`, baked by `tools/art/packs/fliers.mjs`). Fat rooks over the Rookeries and the Bone Yards, gulls over the
  fish quay, paper sky lanterns over the Tanners' Steps, Mages' Rise and Dukes' Row: the Heel springs him off one and on to the next, and it sinks and comes back up. Each road is a second way (over the foes, or to a
  prize), never the only one; a fall sets him down in the room as it was. `node tools/check_fliers.mjs [-v]` crosses every one with his own body.
- **Barges that move** (`lift` with `raft` and `hull`; `tools/art/packs/barges.mjs`): two of the three in the Barge Basin have slipped their lines and go to and fro between quay, dolphin and pier; the hook-man's own is
  still made fast.
- **A ballista he can loose** (`engine` in `src/gins.js`, `src/engines.js`; pictures `node tools/art/packs/engines.mjs`): UP takes the crank, UP and DOWN lay it, a strike looses it, and it is wound again as long as
  he stays at it. The bolt goes through everyone on its line and sticks in the stone. On the Outer Ramparts (`ramparts_7z`) it brings kite-riders down and opens a bad wall, chalked for the gun (`breach`: once a journey),
  with the surveyor's map behind it; another looks down the Barbican's stair (`barbican_1`).
- **The glass shows who is not in the room yet** (`src/veil.js`, a place in the encounter book with `opt: { veil: 1 }`; drawn by `folk` in `src/glassair.js`): everyone in the Gallery of Mirrors is in its glasses now, and
  in three rooms there is one who is only there. He draws nearer while the Lord's back is turned, and steps out beside him; struck first, where he must be standing, he takes a critical blow and is held. In the
  ballroom, where nobody dances, the glass is full of dancers (`r.figures`).
- **Lifts with a lever** (`stops` on a `lift`, `src/lever.js`; pictures `node tools/art/packs/cars.mjs`): four towers have a car that goes floor by floor, up or down, stays where he leaves it, and comes when it is called.
- **The great machines run** (`src/machines.js`; pictures `node tools/art/packs/machines.mjs`): the library's orrery is climbed from world to world to a hole in the walk over it (`orrery`, stacks_23); the cellar's wine press, a whole oak on a pin, is
  crossed while it is hauled up (`press` with `look: 'beam'`, undercroft_o); the armoury's drop hammer falls between him and the hearth (`look: 'hammer'`, armoury_4c).
- **Painted goods he can get up on** (`src/encounters/goods.js`): coaches, a beast wagon, bales, tombs, long tables, plan chests and crates in some twenty rooms, their lids painted to whole tiles. And six rooms that were corridors have
  something in the way: the great households' trunks (dukesrow_1), a coach drawn across the parade's back gate (dukesrow_4), tombs with stakes between them (ossuary_a5), a broken landing (aqueduct_3c), stone stacked in the wind (ramparts_82),
  and the watch's pay on a shelf over their supper (ramparts_8g).
- **The Hunter's Book** (the Hunt page; `src/hunt.js`, `src/huntbook.js`): a page for every kind of foe, 436 of them in 32 places, with its picture, what it cannot bear and three bounties: so many felled, one felled unhurt, and one its own way
  (broken, by the Heel, with what it cannot bear, or right after a blow slipped at the last moment). A page filled pays; every tenth is a rank and two of his figures go up by one.
- **Gold corners** (`src/feats.js`): a room's square on the map gets its left corner gold when every foe there goes down and he has not been touched, its right when he goes from one winged post to the other with no foot on the floor
  between (21 rooms, each gone over by the tool with his own body). The corner map's own frame shows what the room he is in can still win him. Every tenth corner adds a little life and mana.
- **The Trials** (`src/trials.js`): from a journey's page on the title, the lords he has felled again (the city's, the castle's, or all thirty-three), one after another on one life, each as strong against him as it was when he first came; and thirty
  races, one a place, from its first door to its lord's, against a gold ghost of his own best run. The journey itself is not touched.
- **The Second Night** (`src/night.js`): on the page of a journey that has been brought to its end. The bell strikes midnight again and none of it has happened: he wakes at the Tolling Bell with all he carried and all he had learned, but not one relic, and every
  lord is back. Other foes stand in 421 rooms, everyone is a little stronger against him than the first time, about a hundred of them are sworn (gold flames: quick; blue: only a heavy blow stops it; red: it bursts where it falls), chests hold the
  best things, and all but two of the lords have something new to say. After it comes a third, and so on. The finished journey stays where it was.

## New tools
`check_muster` (who stands where), `check_gins`, `check_rides` (every ride leapt at with his own body), `room_flow` (where the way jumps), `room_map` (a room
as letters), `foe_duel`, `foe_pressure`, `balance`, `gin_room`, `scen_play`, `check_fliers` (what he kicks across on), `bake_hunt` (the Hunter's Book), `check_feats` (the winged posts), `bake_races` (the races' roads), `bake_night` (who stands where on a second night).

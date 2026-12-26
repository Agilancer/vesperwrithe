# Level design rules (14 December 2026)

What the area rework builds to. Distilled from a study of the Igavania castles (Symphony of the Night, the three GBA
and three DS games) and of the platformer-design literature (sources at the foot). The Marble Cloister
(`src/areas/cloister.js`) is the worked example; the look to match is the Grand Entrance and the Library.

What happens in a room (who stands where, what moves, how its way jumps, what a good fight is) follows `docs/GAMEPLAY_BIBLE.md`, which came after
this and wins where the two differ.

## Rooms
* **One purpose a room**, written in its comment before it is drawn: arrive, teach, develop, twist, test, rest, hub,
  reward, set piece. One set piece a room gives it its identity (a fountain, a yew, a tomb, a bell frame).
* **An area has an axis and archetypes.** Corridors 2 to 5 screens long; shafts 2 to 3 high that act as local hubs with
  doors at several heights; a big hall of two tiers; closets of one screen (font, wayring, relic, secret); a calm
  approach before the boss. Rooms keep their cells on the map but not their shape: vaults drop, floors rise in terraces
  and mounds, roofs fall in, a walk opens to the sky.
* **Ways up are architecture, never a ladder of staggered ledges.** Open switchback stairs (slope tiles with nothing
  under them: walked under, jumped through), galleries, terraces, a mason's scaffold, bell frames, and under every vault
  hatch a *vice* (the spiral stair of a turret in section: `vice()` in the cloister file). Since 19 December 2026 a
  vice's winders and a district's plank ladder are built as real flights (`unladder()` in `src/stairs.js` turns any
  chain of three or more short ledges into a newel stair). Gallowswood is an exception. Its rooms
  set `keepLadders` so the player jumps between branches and the platforms stay attached to their trunks.
  Leave the wooded banks and root passages as natural slopes without handrails or stair supports.
* **An open flight needs no button; the room says how it is walked** (`flightAt` in `src/rooms.js`). A flight that is
  the only way between two places (its floor ends at a wall or a drop a few tiles past its foot) is a *bridge*: he
  walks onto it by himself. A flight with a way running on under it (five tiles or more past the reach of its body), or
  whose foot stands by a door, a chest or a font, is a *ledge*: he walks under it and jumps onto it like a one-way
  platform (but DOWN + jump never drops him through a stair of any kind). Switchback flights are *landings*: walked up from the foot, and the one he has
  just come down is walked under to the next flight down. Stepping off a landing onto the head of a flight takes it
  down by itself. A stair built solid underneath (a ramp, a mound) is simply walked. Flights always run all the way to
  the floor they stand on.
* **Safe pocket at every door**: nothing stands within 150 px of a doorway, and the first thing in a room can be read
  before it can hurt. Jumps are 3 to 4 tiles up, 6 across at most (the checker walks every room with a 4-tile jump);
  what is hard is what overlaps the jump, never the distance.
* **Wrong turns pay.** A high ledge, an alcove, the far end of a balcony holds a chest. Secrets speak one language.
* **Readability.** The back wall is held two or three steps darker than anything he can touch (`dim` 0.6 on walls, 0.4
  on the strips of architecture standing on them). Nothing hangs within 96 px of a floor. Front-layer pieces are low.

## Foes
* Each stands in **a place chosen for the ground it holds**: a walker in the lane, a bowman at the far end of a corridor
  or on a balcony, a guard on the landing of a stair, bats across the flights of a shaft, a sentry on a ridge.
* **Introduce alone, then layer.** The Cloister: squire (the Walk), cherub (the Fountain House), bramble (the Gardener's
  Store), then pairs. Two or three kinds a room, two to four foes a screen.
* **They do not stream.** A foe killed stays dead until the room is entered again, or its place has been off screen for
  thirty seconds; off screen it is held still, and wakes when it is seen (`makeSlots` in `src/enemies.js`,
  `sleeping` in `src/world.js`). Only a boss calls the dead up without end. The dead still claw up only out of earth:
  they lie under their place until he walks near.

## Scenarios (`src/scenario.js`)
A room may carry one (`r.scen`). It fires the first time he comes in and one visit in fifteen after; the doors and
hatches lock and glow red, a notice says what is happening and what to do, and they open when it is done.
(The twenty-two kinds as they are now, the twelve small games among them: section 7 of `docs/GAMEPLAY_BIBLE.md` and the header of `src/scenario.js`.)
`ambush` (waves from the room's own places), `vigil` (stay alive until the bell), `snuff` (put out every candle while
its keepers come), and each a different thing to do: `hunt` (cut down the marked man of a crowd), `kindle` (light the
cold braziers with UP while the dark comes out beside them), `toll` (ring every bell up the room before the hour),
`ward` (keep a thing whole: raiders make for it, and only meeting them or striking them turns them), `nests` (break what
the foes keep coming out of, then what comes last), `sigils` (break the stones that ward a foe, then him), `flight`
(reach the far door before the bell, harried). Choose the kind the room's purpose and shape ask for. While one runs,
everything left to deal with is marked (`src/marks.js`: a chevron over it on screen, an arrow at the edge of the view
when it is not; red barbs for foes, gold points for things to do) and the notice counts it. Use only foes
already met, an easier last part, a reward at the end, nothing let out by the door he came in, never two sealed rooms
side by side, and no more than three or four an area (`node tools/check_scen.mjs` checks both). Generated rooms with none get a seeded ambush about one room in seven.

## Saves, warps, bosses
* A font within three rooms of the way in, one midway, one off the boss's approach; a wayring by the way in and one
  deep. The plan (`src/castle.js`) places them; the design makes the rooms around them the hubs.
* The room before a boss is calm: no foes, statues, the font beside it. A boss tests what the area taught; each attack
  has a tell and one clean answer; the relic or a shortcut lies just past him.

## Parallax (`src/areakit.js`)
Far to near: the moon and cloud (p 0.02), a far skyline (0.06), a tree line (0.16), a strip of architecture across the
court (0.45 to 0.55), then the room itself. Indoors the same strips stand on the back wall at 1:1 as arcades, niches and
windows. One idea a room; the far layers carry on from room to room (they slide by the map's x).

## Sources
Smith, Cha, Whitehead, *A Framework for Analysis of 2D Platformer Levels* (2008); Smith et al., *Rhythm-Based Level
Generation for 2D Platformers* (2009); Khalifa, de Mesentier Silva, Togelius, *Level Design Patterns in 2D Games*
(2019); Khalifa et al., *Intentional Computational Level Design* (2019); Furia and Mocci, *What Makes a Level Hard in
Super Mario Maker 2?* (2025); Aramini, Lanzi, Loiacono, *An Integrated Framework for AI Assisted Level Design in 2D
Platformers* (2018); abstracts of Dormans (2010), Compton and Mateas (2006), Sorenson and Pasquier (2010), Pedersen et
al. (2009), Juul (2009). Practitioner: Hayashida on four-step level design, Yacht Club's level-design deep dives, Stout
on boss structure, the Blasphemous and Super Metroid analyses on gamedeveloper.com, Critpoints, the Castlevania wiki's
area, enemy and boss pages. (The video sources asked for could not be reached from the build machine.)

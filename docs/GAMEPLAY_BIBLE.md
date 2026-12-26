# The gameplay bible

How a room, a fight and a jump are made in Vesperwrithe. It comes from a study of Symphony of the Night, the three GBA and three DS
Castlevanias and of what papers and designers say (`docs/research/`: seven papers read, some sixty more known only from their abstracts; each
file says at its head how far to trust it), set against this game's own numbers. The owner's order (December 2026): *far more fun, truly challenging, platforming a bigger part of it, everything
where it makes sense; never a cluster of foes in his face as he walks in; no big room empty or with one foe; every fight fun.*

Read with it: `docs/LEVEL_DESIGN.md`, `docs/WORLD_DIRECTIVE.md` (what a level is), `CLAUDE.md` (what may never be broken).

## 1. The ten laws

1. **Name the building or the machine first, then ask how a man crosses it.** No platform floats; nothing hangs from nothing.
2. **One room, one verb.** Cross, climb, hold, hunt, dodge, ride, choose, rest. A room with none is given one. Two neighbours never share one.
3. **Every foe holds something**: a lane, a lip, a stair, a door, a prize, a line of sight. If moving him five tiles changes nothing, he goes.
4. **A foe is harder to pass than to kill, and there is always a clean way past.**
5. **He walks in to a held breath.** From any way in, the first half screen (20 tiles) is quiet, no more than two foes are in the first view,
   and none has a shot at the doorway. He sees the problem before it sees him. A flight counts to its foot: nobody stands within
   nine tiles of where it lets him off (twelve, if quick or flying), nor at the head of a hoist.
6. **Teach, cross, combine, retire.** A new foe or machine is met alone and safe; then with ground; then with a partner; then in an exam.
7. **Pair opposites**: slow with quick, low with high, near with far, sure with erratic. Two kinds in a room, sometimes three.
8. **The count breathes.** Empty, two, five, one. An even spread is noise. A wave ends on its easiest foe.
9. **Danger is raised by place, then by partner, then by a new move, then by damage, and last by life.**
10. **What can crush him can crush them**, and every wrong turn pays.

## 2. The numbers

| What | Number | Where it is set |
|---|---|---|
| His growth | life 60 at the start, about 470 before the spire; levels 1 to 96, small steps | `src/state.js` `raise`, `ROAD`, `lesson` |
| A foe's blow | `wound(atk, def) = atk² / (atk + 3 def)`, so armour helps and never zeroes | `src/state.js` |
| Share of his life | fodder 6 to 12%, soldier 12 to 18%, a heavy TOLD blow 22 to 28%, a touch half a soldier's; never over 30% (`HARD.cap`) | `HARD`, `depthOf` |
| Blows to kill | fodder 1 to 2, soldier 3 to 4, wall or elite 5 to 7, never over 8 outside a named foe | a kind's `hp`, `atk` in `src/foes/` |
| A machine | jet .10, dart .08, spikes, stakes, rollers, bobs .12, press .18, a lamp .20 of his whole life, whatever he wears | `HURT` in `src/gins.js` |
| A fall | .10 of his life and back to the last sound footing | `setBack` in `src/player.js` |
| A draught | 35% of his life; six at most; a font fills him up to two | `DRAUGHT` |
| Wind-up | light 22 to 28 ticks, heavy 36 to 48, screen-wide 50 to 60; **never under 18** | the kind's clip |
| Live part, rest after | 3 to 6 ticks; then 30 to 50 in which he may strike back | the kind's clip |
| At once | two melee and two ranged may attack; a third in an ambush or a crowd of five | tokens in `src/foes.js` |
| What a room costs | filler 3 to 8% of his life, standard 10 to 18%, a test 25 to 35%, an ambush 35 to 50% | `tools/balance.mjs` |

`node tools/balance.mjs` walks the journey and prints blows to kill, share of life and each lord's length, area by area.

**His jump** (16 px tiles; 12 wide, 54 tall): 4 up, 6 across at most, 51 ticks in the air. Ask for 3 to 5 across; 6 is only for treasure and only on the
flat; what is not a jump is 9 or more, so the eye is never in doubt. With the Raven Step (`raven`) add 4 up and 5 across; the main way of an area
never asks for a relic the area does not own. Every landing has two free tiles. A blow that throws him throws him 4 tiles: heavy hitters stand 5 or more
from a drop. Solid masonry (where he is set back to) every 6 to 10 seconds of climbing. A gap in the main way leads to a lower floor or a pit he is
set back from, never to a death.

**The main way jumps.** A room he can walk through is a corridor however many machines hang over it. In every area at least a third of the fighting rooms ask for two to five jumps on the road he
would take anyway (`node tools/room_flow.mjs <area>`: `flow`), and two of the big ones cannot be walked through at all: the floor is broken over a lower way, and what is left to stand on is what was there (piers, vat
rims, tomb lids, wagon tops, sills). A foe or a machine overlaps at least one of those jumps. Boards that give way only bite with real gaps between them. A ride asks something of him on the way: duck, jump, fight, step off.
A hole a hoist goes through has a one-way ledge over it. Nothing painted hot or sharp is harmless. The last three fighting rooms before a lord are the area's exam.

**The Heel** (his from the start): down and jump in the air is a diving kick, three tiles on for every four down; what it strikes throws him back up his full jump
(4.4 tiles) and gives back his second one. So a flier that keeps a beat over a pit is a **stepping stone**, a shield is a springboard, and a prize too high for a jump may be had off a head. The bold road
only: the checkers do not know it, and nothing on the main way may ask for it.

## 3. A room, step by step

1. **Its verb, its machine or its foe.** Write it in one line (`why`).
2. **Ways in.** From each one, look at the first view (40 x 22 tiles). Law 5.
3. **Two roads** in any room of two screens or more: a sure one and a bold one, the bold one shorter, or paid.
4. **Stations.** Where does the architecture make a fight? A stair's landing, a bridge, a gallery over a lane, a dais, the lip of a gap, a door
   with a prize behind. Foes go there and nowhere else, in twos and threes, with 12 to 20 quiet tiles between stations, never at even gaps.
5. **The hinge.** Something changes once in the room: the floor, the ceiling, the light, the height, a foe who comes from behind him.
6. **The way out**: his easiest foe or a view.

How many (a screen is 40 x 22 tiles of room that can be walked): rest 0 to 0.5, ordinary 1 to 2, a test 2.5 to 3, a named set piece up to 4. **No room of two
screens or more stands empty or with one foe**, unless it holds a font, a wayring or the calm before a lord, and says so (`calm`).
Every room of three screens or more has something to climb, ride or cross besides its floor.

Over an area: .2 .35 .5 rest .45 .65 .3 .55 .75 .35 rest LORD. The hardest fight and the cruellest jumps are off the main way and pay best.

### Encounters that work (use them by name; never the same one in two rooms running)

- **Lone introduction**: one new foe, 12 flat tiles, nothing else on the screen.
- **Stair guards**: a foe on each landing, the side changing each storey; or a lobber at the foot who throws up it.
- **Archer's gallery**: a bowman 5 tiles up and 14 off, cover every 5 tiles, a stair behind that leads to him.
- **Swords under the bow**: two on the floor, one thrower above and between them.
- **The low and the high**: a lancer in the lane, one flier at the height of a jump.
- **Weavers over the gap**: two or three fliers on a fixed beat over gaps of three, islands of four.
- **Wall and hopper**: a slow shield with one erratic thing about his feet.
- **The caller behind the wall**: a summoner on a tribune, a wall in the lane, a second road that reaches the summoner.
- **Looming**: a great foe six tiles back from the lip, who cannot reach the landing.
- **The turn**: two quiet screens, then one hard foe with room to fight.
- **The moving front**: the second pair comes from above or behind when the first is half down (never within six tiles of his back).
- **Guarded prize**: an elite alone, his chest in sight behind him.
- **Beside the machine**: one foe on the far side of a press, a jet or a bob, who has to be led under it.
- **What hangs**: something over the walk that drops when he is under it, seen from the last room.
- **Breather**: one old friend and candles, straight after the hard room.
- **Exam**: the area's own pair at full strength with its machine.

### Never

Foes evenly spaced. A formation copied from the room before. A foe on the tile he lands on. A shooter with a line to a door or a hatch. A fast one
(hound, bat, charger) within 16 tiles of a way in. A foe behind a wayring, on a font, in a doorway. A stair with a foe on its steps. The dead out of flagstones, decks or paving.
Two of one soldier side by side (give the second a height, another kind, or his absence). A prize on the floor beside the machine that was built to reach it.

## 4. The encounter book (`src/encounters/`)

Every room has its line in `src/encounters/<area>.js`, and what stands there is what the game stands: the book is laid over the room once its own code has
built it (`src/encounters/index.js`). A first draft of every line was made by `node tools/muster.mjs` from the room's floors, perches, stairs and ways in; a line whose
`why` still reads like a list ("a lone watch, a bow over the lane") is that draft and is to be **written again by hand**. The old `garrison()` fills only a room with no line.

```js
export default {
  stacks_4b: { why: 'the ladder run: ride the rolling ladder over the pit of shelves while the folios dive', foes: [['scribe', 12, 23], ['folio', 40, 9], ['armour', 66, 23, { face: -1 }]],
    gins: [{ k: 'lift', x: 20, y: 14, w: 3, dx: 24, dy: 0, rail: 5 }], grid: (r, K) => { K.air(30, 23, 34, 24); } },
  stacks_4c: { why: 'a quiet reading room after the ladder run', calm: 1, foes: [] },
};
```

- `why` one line: the verb and why these foes stand there. `foes` replaces every foe of the room (`[kind, column, row he stands on, { opt }]`; a flier's row is
  where he flies, a hanging one's the soffit). Leave `foes` out and the room keeps its own code's. `gins`: section 5. `calm: 1` a rest.
- `grid(r, K)` changes the room's tiles (`K` is the kit of `src/areakit.js`: `air solid plat up down`); it runs before the stairs are planned. Whatever
  it does must be drawn as the room's own masonry, so keep it simple: cut a gap, add a sill, a pier, a gallery. A room **painted whole** must be baked again
  (`node tools/bake_rooms.mjs <room>`); then `node tools/bake_stairs.mjs --write`.
- See a room as letters with `node tools/room_map.mjs <room> ...` (every tile, foe, thing and gin), whole as a picture with `node tools/overview.mjs <room> <out.png>`.
- `node tools/check_muster.mjs [area]` must report 0 faults: law 5 from every way in, no big room empty or with one, two to four kinds, no copied neighbours,
  everyone standing, flying or hanging where his kind can.

## 5. The gins (`src/gins.js`)

What moves by itself. Its header lists every kind and its numbers. Rules:

- **An area owns one machine** (the table) and may borrow one other. Taught safe in its first third, crossed with the area's foe in the second, combined at the end.
- A gin is **open to a man who arrives at a run**, or there is a second road. No round is longer than 180 ticks where he has to wait for it.
- **It hangs from something**: a vault, a beam, a rail. What swings goes over a gap, a shaft or under a high vault with its lowest point over 6 tiles from a walk, unless
  it is the hazard of that walk and can be seen from the last safe tile. Out of doors it hangs from a gallows, a crane, a bough.
- **The main way never depends on a gin alone** unless the checkers know the way round. A gin may guard the main way; a ride is the bold road, the way to a prize, or a short way back.
- Decks end level with real floor (a lift's foot flush with the floor it leaves, its head with the gallery it serves), with two free tiles to step off.
- Never within ten tiles of a way in, never by a font, a wayring, a person or a sealed fight, never in a lord's room.
- `gust` is out of doors only (there is no wind in the castle).
- A **bed** (the Hanging Gardens) goes toward the end he stands at, a tile and a half at most when he only stands, twice that walked out. A leap that needs it walked out says so in the room's `why`, and is never on the road out of a fight.
- **The tide** (the Drowned Quarter) is one height for every room of it: a wheel turns it everywhere at once. It must be needed (`check_tide` fails if he can have the prize without turning it), a room must be a different room by it, and
  a bell of air is given only where a breath would not do: he should come to the next with a third of it left, not nine tenths. A race he cannot walk against (`vx` of 2 and over) is a gate he can see. A bell that is the only way waits for him (`waits`).
- **The mine's machines** (the Whispering Mines): a tub is let off by UP and then runs by itself, so every danger on its line is seen a second ahead, and a missed leap drops him on the low road, never out of the room. A roof tells first (a whisper, grit, a chalk cross), and is as good to him as it is bad: a prop knocked out brings it down on whoever stands there. In a dark level the foes go by light: his own lamp, or a brighter one he strikes alight on the wall and walks away from.
- **The reflection's machines** (the Inverted Keep): things fall up. A lamp stands on its chain and leans the way he stands on it; furniture floats on its chain; an hourglass, struck, makes all of it fall the way he does till its sand has run. So the same table is a way up (stand on it when the sand runs out) and a blow (have them under it when it starts).
- **The fair's machines** (the Carnival of Ash): each is one plain verb. A rope gives under him and throws him if he leaps as it rises; a horse or a wheel's car is stood on; the cannon and the ghost train are got into with UP and then go by themselves; the striker's pad is kicked with the Heel, and the higher he falls from, the higher the weight goes. A missed leap drops him to the ground of the same room, never out of it.
- `node tools/check_gins.mjs` must report 0 faults; `node tools/check_fair.mjs` for the fair; `node tools/check_beds.mjs` for the beds; `node tools/check_tide.mjs` for the tide; `node tools/check_mines.mjs` for the mine.

| Area | Its own machine | Area | Its own machine |
|---|---|---|---|
| woods | great caps that throw him (`bounce`), rotten boards | chapel | swinging censers, to ride (`swing`) and to dodge (`bob`) |
| barbican | arrow slits and the flags that loose them (`darts`), a gun he can man (`engine`) | stacks | rolling ladders on their rails (`lift` with `rail`); the great orrery, climbed from world to world (`orrery`) |
| chainmarket | hoists and counterweights (`lift`, `scale`) | lab | pipes that blow, in turn (`jet`: acid, frost) |
| cinder | burnt boards over the fire (`slab`, `jet` of fire) | aqueduct | the waterwheels and rafts (`wheel`, `lift` with `raft`) |
| rookeries | awnings to bounce off (`bounce`), rooks that bear a kick (`flier`) | ossuary | stakes in the floor (`stakes`) |
| barracks | the drill yard's swinging weights (`bob`) | armoury | pendulum blades and dart traps (`bob`, `darts`) |
| boneyards | tomb slabs that give way (`slab`), rooks (`flier`) | conservatory | hot air and great leaves (`draught`, `bounce`) |
| wharf | barges, rafts and crane hooks (`lift`), loose casks (`roll`), gulls (`flier`) | menagerie | cages on chains (`swing`, `lift` with `rail`) |
| tanners | vats that spit (`jet` of acid), hide hoists, sky lanterns (`flier`) | mirrors | floors of light, by turns (`pane`); foes seen in the glass before they are in the room (`opt: { veil: 1 }`) |
| magesrise | floors of light (`pane`), brass lifts, sky lanterns (`flier`) | foundry | belts and presses (`belt`, `press`), and bells to strike (`bell`, the Clock's too) |
| dukesrow | lamps to cut down (`drop`), sky lanterns over the terraces (`flier`) | clock | wheels and pendulums to ride (`wheel`, `swing`) |
| approach | the wind on the causeway (`gust`), loose cornices | observatory | the orrery's arms (`wheel`) |
| road | the broken bridge's boards (`slab`) | ramparts | wind and falling masonry (`gust`, `slab`), a gun he can man and the bad wall it brings down (`engine`, `breach`) |
| hall | the great lamp (`drop`) | oubliette | ceilings that come down (`press`, `spikes`) |
| cloister | the ringers' and masons' hoists (`lift`), slipped flags (`slab`), one `swing` | keep | lamps, hoists and slits together (`drop`, `lift`, `darts`) |
| undercroft | casks down the ramps (`roll`) | spire | all of it: the exam |

## 6. A fight that is fun

A foe is a question with more than one answer. For every kind, know: **what he asks** (jump this, duck this, get close, get round, hurry, wait), **his tell** (a pose held long enough to
read, in the figure and not only in light), **his opening** (where he can be hit for it, 30 to 50 ticks), **what he does when you stand far, near, over and behind** him, and **what changes when he is hurt or
has a partner**. Then:

- Two attacks at the least for a soldier (one close, one that answers distance or a jump), three for an elite, one for fodder. No attack twice running more than twice.
- He **moves with purpose** between blows: spaces, circles, backs off to bait, closes when the hero turns his back, takes a ledge. Never a walk back and forth, never a statue
  in front of a man who is hitting him.
- **He may be read, never foreknown**: the time between his blows varies by a third.
- A blow can be **punished, dodged and interrupted** (light foes flinch; an armoured one does not, and shows it).
- No touch damage from a foe who is reeling, turning, dying or landing from a hop. No shot from off the screen. No blow without a tell. No stunlock: he is untouchable 55 ticks after a stagger.
- He does not die before he has acted: a soldier gets one attack out against a man who runs straight at him.
- `node tools/foe_duel.mjs <kind,...|area|all>` puts each kind before an idler, a masher and a reader and measures all of this.

## 7. Scenarios

`src/scenario.js` runs them (its header and `src/scengames.js`'s say how each kind goes), `src/scenbook.js` says which room has which. A scenario is an event: once on the first
visit, now and then after, and again on his next three visits if he lost it. The laws:

1. **One line says what to do**, and one rule is its own: take that rule away and only a fight is left, so it is not a scenario.
2. **His feet as much as his sword.** Of the twenty-two kinds more than half can be won without a kill.
3. **It ends on its height, inside 75 seconds.** The last part is the hardest or the strangest, never a wait.
4. **Everything is told.** What comes out shows where first, never within 150 px of him or of the way he came in by; the first second is quiet.
5. **Losing is fair and cheap.** It costs the prize and the doors open. What the castle itself does to him (a falling stone, a bolt, his own shadow) leaves him the last of his life.
6. **Skill pays.** Not once touched, the purse is doubled; the better way (sparing the champion, playing the wager on, a third glass of sand) pays better than the safe one.
7. Two to four an area, never two sealed rooms side by side, a kind never twice running, a new kind first in a roomy place.

| What it asks | Kinds |
|---|---|
| kill well | ambush (the captain), hunt (run him down), duel (four touches), dance (they move when he moves), procession (stop the bier) |
| hold a place | vigil (the ring of light), ward (the thing kept), nests (before they ripen) |
| go somewhere | flight (sand glasses), keystone (run from the fall), tide (up from the water), lost (lead the soul), souls (carry the lights) |
| read it | sigils (the stone that burns), snuff (cut the spark), toll (strike while it sounds), breath (which one is alive), wager (follow the purse), volley (leap or duck), shadow (his own path) |
| catch it | thief (cut it off), kindle (the brand before it dies) |

`node tools/check_scen.mjs` and `node tools/scen_play.mjs all` hold them to it.

## 8. Before it is done

`check_muster check_gins check_castle check_phobos check_woods check_rooms check_scen check_doors check_hung check_stairs(bake_stairs) check_comments check_scenes` all 0; the room seen whole, walked by `tools/shot.mjs` on a desk
and on a phone (`844 390`, `touch=1`) with no console errors; the critics (`docs/CRITICS.md`) heard.

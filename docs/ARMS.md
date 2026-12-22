# Arms, afflictions, arts and familiars

How the weapons and the familiars are made, and how to look at them. The arms took the weapons of the classic gothic
metroidvanias as a concept reference only (a greatsword taller than he is, a sword that flies out and comes back, a
thrown glaive, a flask that bursts); every name, shape and line of text is the game's own.

## The weapons (`src/arms.js`)

Built by a grammar, never listed by hand, in four passes over one seeded random stream per kind (the same in every
browser: a bag is shaken by `shake()`, Chrome's own sort written out, never by `.sort()` with a random comparator, which
every engine calls otherwise and which stopped the game and the editor in Firefox):

1. **The first forging** (`build()`): the 800 weapons of the 22 older kinds, plus the 13 legacy ones. Byte-identical
   to before: an old save keeps its arms.
2. **The second forging** (`build2()`, seeds `arms2:<kind>`): 300 more, spread over every kind (`n2` in `TYPES`),
   including four new kinds: **colossal** swords (taller than he is: on the floor he swings through a hit taken before
   the blow, and the blow sends a shock on along the stone), **gyre blades** (`glaive`: two hooked blades round a hoop,
   thrown, they wheel and come back), **javelins** (thrown, straight and hard), **flasks** (thrown, they burst into a
   puddle). Every one is given its
   swing set (`tsetOf`), so it hits.
3. **The upgrade** (`upgrade()`): an arm with an element takes that element's **affliction** (`aff`); one without, from the
   third depth down, takes the affliction its NAME speaks of or else the one its METAL is known for (`METAL_AFF`: crimson
   bleeds, verdigris corrodes, jade poisons, frost, ember, blued shocks, gold and ivory, obsidian, bronze quakes, silver
   gusts; plain steel, iron, copper and rust stay plain). 814 of the 1135 carry one. A second-forging name that spoke of
   another affliction is given a word of its own (the first forging's names stand). Most arms get an **art** (`tech`).
   An afflicted blade is painted with its edges and its last third in the affliction's ramp, whatever its metal. `NAMED` holds the 57 signature arms: each has its own
   parts, line, affliction, art and a gift: `echo` (a second swing), `thirst` (grows with kills), `souls`, and from `GIFT`
   (given after the forging, so no weapon's make moves) `brink` (nothing at half his life, two fifths fiercer at three tenths and under),
   `vigil` (a fifth keener while he has nine tenths of his life), both weighed on his whole blow; `age` (+2 for every lord slain, 20 at most), `kindle` (what it
   slays bursts and passes its affliction to those beside it), or a gift of the hand (crit, leech, mana, gold). `edgeOf()`
   in `src/techs.js` is what the weapon in hand adds to his attack. Every
   signature blade has its own `mark` (`MARK`: a twin blade, a crest, thorns, a forked point, a crown guard, a barb, a
   hanging chain, an eye, a halo, wings), drawn by `mark()` in `tools/art/arms_parts.mjs`.

   Every weapon is built as solid lit forms on the arms forge (`tools/art/arms_forge.mjs`: rods, balls, gems, ground plates and blades with
   their own bevel, fuller, ridge or hamon, each sampled 4 x 4 to a pixel and settled by majority on ONE step of ONE master ramp, so nothing
   is ever blended), then inked. `tools/art/arms_parts.mjs` says what each kind is made of, the road's thirteen included (`drawRoad`). It is
   rasterised fresh at every angle; the light stays put while the arm turns. A blade under 4.6 px wide is kept to two halves, or it breaks
   into a checkerboard on the diagonal.

4. **The sworn blades in hand** (`unbind()`, `OATH_ARMS`): each of the 22 weapons that fight on their own as familiars is
   also forged as a weapon, `oath_<id>` ("Cenotaph Unbound"): its familiar's affliction, an art, and every blow
   struck again by the oath (`echo`, a third of the blow). Forged at depth 17, it is as keen as the depths he has reached,
   two depths on (`oathEdge` in `src/techs.js`), so a blade grown early never outruns what he finds. It is never found, bought or dropped: its familiar gives it to him when it has
   grown to level 50 (`keepOath()` in `src/familiars.js`), and flies on beside him.

`node tools/check_arms.mjs` must pass: 1122 new weapons with 1122 names, part lists and icon pictures, and every thing
in the game its own name.

## Afflictions (`src/afflict.js`, ramps `src/afframps.js`)

Twelve, each with its own ramp, glow, mote shape and effect: `burn` (flames lick up the foe, damage over time),
`frost` (slows, builds to a freeze; a blow on a frozen foe shatters it for half again), `shock` (a short stun, arcs to
two foes near), `radiance` (a delayed smite, twice as hard on the dead), `curse` (takes a quarter more), `bleed` (builds,
then bursts for a share of its life), `gust` (blows it back), `quake` (may stun, shakes the ground), `poison` (stacks up
to five), `acid` (eats its armour and ticks), `stone` (builds to petrify: grey, held, takes a quarter more), `void`
(his own blows, and his weapon itself thrown or shot, siphon 1 to 3 mana, once a second a foe). A burn, venom or acid keeps
the strongest bite laid on it while it is fed. Motes are shapes of 3 to 6 pixels, never one. A blow carries its weapon's affliction
by itself (`smite(..., { aff })` in `src/enemies.js`). A gauge (chill, blood, grey) fills by the blow's weight against his
attack, not by the count of blows; a tick, an echo or a pool keeps an affliction alive but builds no gauge, leaps no arc and
siphons nothing. A lord is never frozen, petrified, stunned or pushed by them; a
slow costs him a fifth of his speed for a moment, his bleed bursts for the blow alone, and he shows no gauge.

**Afflictions meet** (`react()` in `src/afflict.js`): a blow of one on a foe that holds another sets it off, once a foe every
second and a half and one a blow, its name thrown up over the foe and its own short picture (steam, a ring of fire, a flash
on each frozen foe, the stone in three slabs, a streamer of flame, a rimmed cloud). Only his own blows and arts set one off:
a familiar, a kindled kill, an arc and a pool only LAY an affliction. It is sized by the larger of his blow and the blow the OTHER affliction was laid with.
Fire and lightning do not shatter the frozen, they meet them; an echo never breaks its own freeze. A foe just thawed or
just cracked free takes that gauge half as fast for four seconds. The gauge under a foe is rimmed in light when it is far
enough along to be met. On a lord, who shrugs off the stun, the push and the arc, every fourth blow of shock, gust or
quake lands half as hard again. With two weapons in his hands, a familiar and a
pool on the floor, he can lay the first and strike with the second. The damage is by the blow, never a share of the foe's
life. The book says what each affliction meets (`MEETS`), and under a weapon or a familiar what it makes with the rest of what
he bears ("WITH RIME OATH: SCALD", `meetOf`).

Pools never pile: a new one on an old one of its kind makes the old one fresh, and a foe takes one bite of a kind in
twenty ticks however many lie under it. One flask of a kind is in the air at a time.

| it is | the blow | on a foe that is | what happens |
|---|---|---|---|
| SCALD | burn / frost | chilled or frozen / burning | both end in steam; 0.9 of the blow (1.3 if it was frozen) |
| IGNITE | burn / poison | poisoned / burning | the venom goes up (all its ticks still to come, at once), those within 60 px are caught and set alight |
| CONDUCT | shock | chilled or frozen | arcs to four within 160 px at 0.6, in place of two at 0.45 |
| SUNDER | quake | turning to stone, or stone | the stone cracks: 0.9 of the blow, 1.6 if it was stone through |
| PURGE | radiance | cursed | half the curse's time is burnt away in a tall light: 0.8, 1.4 on the dead |
| WILDFIRE | gust | burning | the fire is blown on to those within 90 px |
| MIASMA | gust | poisoned | its venom is blown off into a cloud that hangs there |

## Arts (`src/techs.js`)

An echo is a set number (no second crit, weakness or curse), never counts toward a foe's hit-streak escape (nor does any
soft hit or any cut of an art: `combo`), and follows his weapon thrown or shot as it does in his hand.

UP + STRIKE spends mana on the weapon's art (19: wave, hurl, flurry, blink, pillar, quake, shards, chain, nova, rain,
drill, vortex, bloom, souls, muster, volley, split, iai, whirl). The kind decides the pool (`TECH_POOL`), the affliction
can steer it (`AFF_TECH`). The book says which art a weapon has and its cost. The art is asked for on the press (on
touch the stick must be pushed near straight up), kept with a buffered swing, and paid for on the blow's frame: a swing a
hit breaks costs nothing. The arts that run on the floor are not asked for in the air, and one he leaves the floor during does not go out
(nor cost anything). One Mourning Choir at a time. SKYFALL's blades fall on the six nearest
foes ahead (two on any one foe at the most, the second filling no gauge; the rest fall on in a row beyond), ERUPTION starts under the foe in front, CHAIN LIGHTNING comes back once on its
first target when there is no other. With two weapons (`equip`, `equip2`) UP with either strike asks for
the art of the weapon pressed.

## Familiars (`src/famkin.js` data, `src/familiars.js` runtime, `FAMILIARS` in `src/gear.js`)

45 in all. Each grows from level 1 to 50 on its own hits and kills (`save.famXp`; a blow teaches by its weight, its rest over 45, so a
slow heavy blade grows as fast as a quick one; an aid's cast is worth 4, a cry 1 for each foe it stuns; `famLevel`,
`famPow` +3.5% a level, `famRest` a shorter rest) and learns its moves at levels 1, 1, 6, 14 and 24 (`UNLOCK`). The book shows its level, power,
the moves it knows and the next one. It chooses a move by the moment (`want()` in `src/familiars.js`): the guard ring
when they crowd him, the rend down a line of them, falls only on foes standing on the floor, mending only when he is hurt, never a foe
on a ledge far over or under him.
A cry stuns briefly within 120 px, and a foe it stunned is deaf to it for four seconds. When nothing but the move it just
made is of use it makes that one again (it never stands idle). A WARD turns the next ordinary blow whole and breaks. A
familiar's blow fills a gauge by its own weight (three fifths, a heavy move whole), never by his attack; a void familiar
sips one mana and stills what it strikes a moment; a gust familiar draws the foe in to him. The moon's rim is drawn over
every familiar (`rimOf`), so a dark blade or a small beast is cut out of the wall behind it.

- **The creatures** (the 23 old familiars, `KITS`): each has 3 to 5 moves of its own: dive, swoop, peck, cry (stuns, a
  bell's hurts), host (ghosts of its kind), bolt, spread, beam, pool, bite, pounce, spit, web, grasp, hammerfall, mend,
  bless (mana), ward (while it lasts it stands as a ring turning at his feet, never a dithered light).
- **The sworn blades** (`SWORN`, 22 weapons that fight on their own: the Oathblade, Ember Oath, Rime Oath, Thunder Oath,
  Cenotaph, Choir Maul, Hollow Gyre, the Penitent (a flail), the Mute Clapper (a mace), Skyward Cast (a javelin), Coffin
  Nail (a knife) ...): the parts of its weapon `oath_<id>` (`OATH_ARMS` in `src/arms.js`: a donor weapon's with
  overrides; `armOf`), drawn at the hero's forty
  rasterised angles in the lazy `famarms` pack (`tools/art/packs/famarms.mjs`; preview with
  `node tools/art/packs/famarms.mjs <out.png> [scale]`). Moves: lunge, crescent cut, wheel, skyfall, hammerfall, ghost
  fan, rend, flurry, wheeling throw, guard ring. Each carries its affliction.

A new familiar is a line in `OLD_FAMILIARS` (a creature, with its frames in the `fam` atlas) plus a kit in `KITS`, or a
line in `SWORN` and one in `OATH_ARMS` (a blade: name its donor weapon and parts, then bake the `arms` packs, which bake
`famarms` too, and raise `N` in `tools/check_arms.mjs`).

## Looking at them

- `node tools/arms_sheets.mjs <out dir> [kind|id|named|new|aff:<aff>|all]`: every weapon at two angles with its icon.
- `node tools/arts_sheets.mjs <out dir> [afflictions|arts|meets|all]`: each affliction landing on foes, each art, and each
  meeting of two afflictions (set off by a real swing), filmed in the game.
- `node tools/fam_sheets.mjs <out dir> [ids|blades|beasts|all] [level]`: every familiar's every move, filmed in the game.
- Try a familiar with `?fam=<id>`, a weapon with `?weapon=<id>`.

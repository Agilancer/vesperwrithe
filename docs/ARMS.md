# Arms, afflictions, arts and familiars

How the weapons and the familiars are made, and how to look at them. The arms took the weapons of the classic gothic
metroidvanias as a concept reference only (a greatsword taller than he is, a sword that flies out and comes back, a
thrown glaive, a flask that bursts); every name, shape and line of text is the game's own.

## The weapons (`src/arms.js`)

Built by a grammar, never listed by hand, in three passes over one seeded random stream per kind:

1. **The first forging** (`build()`): the 800 weapons of the 22 older kinds, plus the 13 legacy ones. Byte-identical
   to before: an old save keeps its arms.
2. **The second forging** (`build2()`, seeds `arms2:<kind>`): 300 more, spread over every kind (`n2` in `TYPES`),
   including four new kinds: **colossal** swords (taller than he is: on the floor he swings through a hit taken before
   the blow, and the blow sends a shock on along the stone), **gyre blades** (`glaive`: two hooked blades round a hoop,
   thrown, they wheel and come back), **javelins** (thrown, straight and hard), **flasks** (thrown, they burst into a
   puddle). Every one is given its
   swing set (`tsetOf`), so it hits.
3. **The upgrade** (`upgrade()`): every weapon of either forging is given an **affliction** (`aff`) and most an **art**
   (`tech`). `NAMED` holds the 57 signature arms: each has its own
   parts, line, affliction, art and often a gift (`echo` a second swing, `thirst` grows with kills, `souls`); every
   signature blade has its own `mark` (`MARK`: a twin blade, a crest, thorns, a forked point, a crown guard, a barb, a
   hanging chain, an eye, a halo, wings), drawn by `mark()` in `tools/art/arms_parts.mjs`.

`node tools/check_arms.mjs` must pass: 1100 new weapons with 1100 names, part lists and icon pictures, and every thing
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

## Arts (`src/techs.js`)

UP + STRIKE spends mana on the weapon's art (19: wave, hurl, flurry, blink, pillar, quake, shards, chain, nova, rain,
drill, vortex, bloom, souls, muster, volley, split, iai, whirl). The kind decides the pool (`TECH_POOL`), the affliction
can steer it (`AFF_TECH`). The book says which art a weapon has and its cost. The art is asked for on the press (on
touch the stick must be pushed near straight up), kept with a buffered swing, and paid for on the blow's frame: a swing a
hit breaks costs nothing. The arts that run on the floor are not asked for in the air, and one he leaves the floor during does not go out
(nor cost anything). One Mourning Choir at a time. With two weapons (`equip`, `equip2`) UP with either strike asks for
the art of the weapon pressed.

## Familiars (`src/famkin.js` data, `src/familiars.js` runtime, `FAMILIARS` in `src/gear.js`)

41 in all. Each grows from level 1 to 50 on its own hits and kills (`save.famXp`; `famLevel`, `famPow` +3.5% a level,
`famRest` a shorter rest) and learns its moves at levels 1, 1, 6, 14 and 24 (`UNLOCK`). The book shows its level, power,
the moves it knows and the next one. It chooses a move by the moment (`want()` in `src/familiars.js`): the guard ring
when they crowd him, the rend down a line of them, falls only on foes standing on the floor, mending only when he is hurt, never a foe
on a ledge far over or under him.
A cry stuns briefly within 120 px, and a foe it stunned is deaf to it for four seconds.

- **The creatures** (the 23 old familiars, `KITS`): each has 3 to 5 moves of its own: dive, swoop, peck, cry (stuns, a
  bell's hurts), host (ghosts of its kind), bolt, spread, beam, pool, bite, pounce, spit, web, grasp, hammerfall, mend,
  bless (mana), ward (while it lasts it stands as a ring turning at his feet, never a dithered light).
- **The sworn blades** (`SWORN`, 18 weapons that fight on their own: the Oathblade, Ember Oath, Rime Oath, Thunder Oath,
  Cenotaph, Choir Maul, Hollow Gyre ...): a donor weapon's parts with overrides (`armOf`), drawn at the hero's forty
  rasterised angles in the lazy `famarms` pack (`tools/art/packs/famarms.mjs`; preview with
  `node tools/art/packs/famarms.mjs <out.png> [scale]`). Moves: lunge, crescent cut, wheel, skyfall, hammerfall, ghost
  fan, rend, flurry, wheeling throw, guard ring. Each carries its affliction.

A new familiar is a line in `OLD_FAMILIARS` (a creature, with its frames in the `fam` atlas) plus a kit in `KITS`, or a
line in `SWORN` (a blade: name its donor weapon and parts, then bake the `famarms` pack).

## Looking at them

- `node tools/arms_sheets.mjs <out dir> [kind|id|named|new|aff:<aff>|all]`: every weapon at two angles with its icon.
- `node tools/arts_sheets.mjs <out dir> [afflictions|arts|all]`: each affliction landing on foes and each art, filmed in
  the game.
- `node tools/fam_sheets.mjs <out dir> [ids|blades|beasts|all] [level]`: every familiar's every move, filmed in the game.
- Try a familiar with `?fam=<id>`, a weapon with `?weapon=<id>`.

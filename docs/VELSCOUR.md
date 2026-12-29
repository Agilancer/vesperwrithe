# Velscour, and how the journey ends

The owner's order (22 December 2026): the last fight made again from nothing, with the scenes round it. This file is the
design; the code's own headers say how each part works. Owner's wishes that are not finished stand at the foot.

## The joke that holds it together
At the drawbridge (`src/gatescene.js`) Straker tells a projection three men high: *I thought you'd be taller.* He was
right. Velscour in the flesh is no bigger than Straker: his feet do not reach the floor from his own throne. Every form he
takes is bigger than the last because somebody has just called him small, and in the last and biggest of them the little
man can still be seen, at the very top, conducting. The humour is dry and quick, two proud men who will not let the other
have the last word: Straker deadpan, Velscour grand and easily hurt. Every line is our own; nothing is quoted from a film.
Under it he is what the tale has always said he was: a healer who lost somebody and would not let anyone die again. That is
never the butt of a joke.

## The scenes
(The rest of the cutscenes, from the prologue on, are in `docs/CUTSCENES.md`.)
0. **The prologue** (a new journey): his sending tells who Straker is, shows by mistake the night that made him what he is, and is
   put out with a boot. (`src/prologue.js`)
1. **The castle gate** (the Vesper Road's gatehouse, the first time he comes to it): the projection again. The portcullis
   answers to one word, and to one voice: Velscour's. He knows better than to say the word. (`src/keepgate.js`)
2. **The throne room**: the talk before the fight, once whole, short after that. (`src/throne.js`)
3. **The changes**: between two forms, a few seconds and a line each. A hero who has seen one is shown it in half the time.
4. **Time stops** (the last blow): the hall hangs in the air, and he talks. What he says of physics is true (see below).
5. **Bellmourn at dawn**: Straker walks through the market, everyone has something to say, and Stevie the Stronger has
   something he has been too slow to hear. (`src/dawn.js`) Then the ledger and the credits (`src/ending.js`).

## The fight: five forms, one life bar each
| | his name on the bar | what he is | what he does | when he can be got at |
|---|---|---|---|---|
| I | Velscour, the Dark Lord | himself as he would like to be: twice a man's height, winged with his own cloak | he is gone, and he is there (a seam of light, a column of night, then him). The Flames: three, let go one after another from his open palm, in lanes. The Suns: one low, one at a man's head, a hand each. The Reap: at your back, the cloak along the floor. The Dive | open, the cloak does not turn a blade; and the Dive sticks his claws in the floor |
| II | Velscour, the Larger | a beast on four limbs, wings, ram's horns, his own face too small for it | the Rake (high: duck; it lifts with a man on the dais), the Sweep (low: jump), the Breath, the Bound, the Charge. He never leaves the floor of the hall but by the Bound | the Charge, if a stand of his own glass is in the way: he hangs on it |
| III | Velscour, the Larger Still | a mountain of him, sat on what was his throne: six arms, one with his cup in it, a second mouth in the belly | the Hammer (the fist lies there: strike it), the Slap (high), the Sweep (low, along the floor from the wall inward), the Cup (stand too far off for any of those and he drains his wine and throws the cup at you: be out of its mark), and the Gulp: the belly breathes in, and the streaks in the air show how hard | the Gulp takes his own glass with everything else, and he chokes on it |
| IV | Velscour, All Four of Him | four heads on four necks, one temper each, a quarter of the life each | the Calm one's look crosses the floor, burning (his face goes along with it); the Cross one bites; the Raging one breathes; the Weeping one weeps glass | each is spent when it has had its turn, and hangs in reach. A head that bites on standing glass has the worse of it. Two left, and they stop waiting for each other |
| V | Velscour, Entirely | all of it at once and the castle with it, floor to vault, faces all over him, the little man on top of the crown, conducting | the Slam, the Rake, the Furnace (the eyes go to the side he means), the Chorus (ME, MINE, MORE and BOW, on fire: cut them down) and the Breath | the hands, while they lie there; the throat, while it is open. Be out before the teeth shut |

**The black glass stands** in all of them: what he makes of it stays in the hall and is turned on him.
Boxes are never larger than what is drawn; every blow has a way out on foot, by a jump, a crouch or a slide; nothing falls
from the vault and no ripple runs along the floor.

A man who dies and comes back finds the bodies he has already beaten with half their life, and is shown their coming in half
the time (kept with the journey, `save.velseen`; in practice for one sitting).

## Working on him
* The shell is `src/bosses/spire.js`; a body is a module in `src/bosses/velscour/` (`think`, `draw`, `scene`, `swell`, `felled`,
  `open`: where he can be got at just now, `rate`: how much of a blow he feels) and shares `kit.js`. What is said is in
  `src/throne.js`. How hard his blows are is `HEFT` in `kit.js`.
* The figures are solids drawn by `tools/art/bosses/_velscour.mjs` (the face, the hands and the stuffs all five share) and
  `_vel_lord`, `_vel_beast`, `_vel_mount`, `_vel_four`, `_vel_all`, each with its `_clips`; `spire.mjs` packs an atlas a body
  (`boss_spire`, `_larger`, `_still`, `_four`, `_all`), asked for while the body before it still stands. The man himself and his
  sending are the pack `velscour_man`; the cat is in `dawnvista`.
* `?practice=spire` is the fight; `?film=0` leaves every scene of his out; `node tools/lord_bots.mjs spire` measures it.
* The throne room is painted whole (`spire_a3` in `tools/art/castle/`, `node tools/bake_rooms.mjs spire_a3`), the castle gate's
  grate is the pack `keepgate`, and `?ending=dawn`, `?ending=sting`, `?ending=credits` and `?ending=family` (the last two cards) start the ending where they say.
  Bellmourn by day is `node tools/bake_dawn.mjs [rooms] [skies] [pack]`; keep a view of the wall walk at 960 x 540 or under.

## What has been set up, and may be used again
* **Gribb**, who works the lens. Never seen, always heard, and always gives the wrong lens first. He is still up there.
* **The lens.** At the bridge Velscour was three men high; at the gate, by the wrong lens, he was life-size, and denied it.
* **Stairs**, the cat. There really was a cat. He lives on the barrel by Mother Wren's stall now.
* **The coat.** Stevie the Stronger mended eleven holes in it and left one, so that he would have to come back.
* **Breakfast on the wall**, at six. She brings the big loaf. He still has no answer for her.

## The physics he talks, and why it is right
* *Nothing that was ever written can be wholly unwritten.* Quantum evolution is unitary: a closed system's information is
  moved, never destroyed (and the no-hiding theorem, Braunstein and Pati 2007, says that what leaves a thing is in the world
  round it, not lost between). He is burnt; he is still in the smoke, very badly filed.
* *There can never be two of me.* The no-cloning theorem (1982): an unknown quantum state cannot be copied.
* *It can be moved, if the first is destroyed.* Quantum teleportation (1993; done with photons in 1997): the original does
  not survive it, and it needs an ordinary message, no faster than light.
* *Until you look I am both.* Superposition and measurement. (Straker is looking.)
* *A thing may be found on the far side of a wall it could never climb.* Tunnelling.
* *The small laws hardly know which way time runs.* The laws of motion read almost the same backwards (a few particles,
  kaons and B mesons, do know the difference). The arrow is in the crowd: entropy.
* *Go back, and you can only do what was already done.* Consistent histories on a closed timelike curve (Novikov; the
  photon experiment of Lloyd and others, 2011, was a simulation of one, not one).
* *Wait long enough and it all comes round.* Poincare recurrence: a closed, bounded system comes back as near as you like
  to where it began, after a time that makes the age of the stars look like a sneeze.
His own theory is made of those: to be born again is to travel in time the slow way, without luggage. He will be back.

## Still to come (for the sessions after this one)
* **Straker and Stevie the Stronger.** The owner wants them to fall in love over the whole journey, not only at its end, and
  it matters to him: write it warm and funny, two people good at what they do who are shy about one thing. Stevie is a
  woman, the best armourer on the coast and stronger than he is, and never a prize, a victim or the butt of the joke. She has
  brown curls and hazel-green eyes (the owner's: keep them). What is
  in: the dawn after Velscour falls (the market, then the wall walk at sunrise), and what she says at her stall after it. What is wanted: lines at her stall that
  change as the story stage goes up (`src/lore.js storyStage`, `STAGE_LINES.stevie`); a few small events in Bellmourn (she
  mends his coat unasked; she walks him to the East Gate; a dance in the market; the night she shuts the stall early); a
  thing of hers he carries into the castle; what the rest of the town says about the two of them; and Straker, who has an
  answer for the Dark Lord, never once having one for her. Keep the V and T rule: nothing of it on Velscour's ground but
  what he carries.
* **He will be back.** Velscour says so as he goes. "The final destruction, for now" is the owner's phrase: leave the way open.

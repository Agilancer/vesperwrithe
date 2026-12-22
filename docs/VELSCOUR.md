# Velscour, and how the journey ends

The owner's order (22 December 2026): the last fight made again from nothing, with the scenes round it. This file is the
design; the code's own headers say how each part works. Owner's wishes that are not finished stand at the foot.

## The joke that holds it together
At the drawbridge (`src/gatescene.js`) Straker tells a projection three men high: *I thought you would be taller.* He was
right. Velscour in the flesh is no bigger than Straker: his feet do not reach the floor from his own throne. Every form he
takes is bigger than the last because somebody has just called him small, and in the last and biggest of them the little
man can still be seen, at the very top, conducting. The humour is dry and quick, two proud men who will not let the other
have the last word: Straker deadpan, Velscour grand and easily hurt. Every line is our own; nothing is quoted from a film.
Under it he is what the tale has always said he was: a healer who lost somebody and would not let anyone die again. That is
never the butt of a joke.

## The scenes
1. **The castle gate** (the Vesper Road's gatehouse, the first time he comes to it): the projection again. The portcullis
   answers to one word, and to one voice: Velscour's. He knows better than to say the word. (`src/keepgate.js`)
2. **The throne room**: the talk before the fight, once whole, short after that. (`src/throne.js`)
3. **The changes**: between two forms, a few seconds and a line each. A hero who has seen one is shown it in half the time.
4. **Time stops** (the last blow): the hall hangs in the air, and he talks. What he says of physics is true (see below).
5. **Bellmourn at dawn**: Straker walks through the market, everyone has something to say, and Stevie the Stronger has
   something he has been too slow to hear. (`src/dawn.js`) Then the ledger and the credits (`src/ending.js`).

## The fight: five forms, one life bar each
| | his name on the bar | what he is | how he fights | what undoes him |
|---|---|---|---|---|
| I | Velscour, the Dark Lord | himself as he would like to be: twice a man's height, winged with his own cloak | he is gone and he is there (a column of night, then him); three flames from the open cloak; two great orbs, one high, one low; the talon dive | the cloak turns a blade; open, it does not. His own black glass, where an orb broke |
| II | Velscour, the Larger | a beast on four limbs, wings, ram's horns, his own face too small for it | the bound; the rake, low or high; the furnace in its chest; the charge | glass in the way of the charge: it runs itself through |
| III | Velscour, the Larger Still | a mountain of him, sat on what was his throne: a second mouth in the belly, six arms | fists; the clap; the belly breathes in | it swallows a piece of its own glass |
| IV | Velscour, All Four of Him | four heads on four necks, each one temper of his: calm, cross, raging, hurt. They do not agree | each has one attack; each has its own life | one head's blow landing on another |
| V | Velscour, Entirely | all of it at once and the castle with it, floor to vault, the little man on top | everything the rest had, two hands wide | the ribs open; then the last blow |

**The black glass stands** in all of them: what he makes of it stays in the hall and is turned on him.
Boxes are never larger than what is drawn; every blow has a way out on foot, by a jump, a crouch or a slide; nothing falls
from the vault and no ripple runs along the floor.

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
  woman, the best armourer on the coast and stronger than he is, and never a prize, a victim or the butt of the joke. What is
  in: the dawn after Velscour falls, and what she says at her stall after it. What is wanted: lines at her stall that
  change as the story stage goes up (`src/lore.js storyStage`, `STAGE_LINES.stevie`); a few small events in Bellmourn (she
  mends his coat unasked; she walks him to the East Gate; a dance in the market; the night she shuts the stall early); a
  thing of hers he carries into the castle; what the rest of the town says about the two of them; and Straker, who has an
  answer for the Dark Lord, never once having one for her. Keep the V and T rule: nothing of it on Velscour's ground but
  what he carries.
* **He will be back.** Velscour says so as he goes. "The final destruction, for now" is the owner's phrase: leave the way open.

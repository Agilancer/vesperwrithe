# Vesperwrithe art bible

What the research said, and the rules every sprite and room in this game follows.

## What was studied

Symphony of the Night (1997) and the three Game Boy Advance games that followed it (Circle of the Moon 2001,
Harmony of Dissonance 2002, Aria of Sorrow 2003), through written analyses, developer interviews, sprite
histories and technical wikis, plus pixel-art craft writing on palettes, clusters and attack animation.
Videos could not be watched from this environment; the notes below come from text sources and from the
games' well-documented conventions. Nothing was traced or copied: the hero, the dead and the castle here
are original designs.

* **Scale and screen.** The PlayStation game runs at roughly 256 x 224 with a hero close to 48 px tall. The
  GBA games run at 240 x 160 with heroes around 40 px. Vesperwrithe draws its world on a 640 x 360 logical screen (whole
  multiples of it fill 1080p and 4K; the HUD sits over it at 480 x 270) and a hero about 64 px tall, by the
  owner's choice, for more room for faces, trim and folds, with room around him to see what is coming.
* **Why the PlayStation hero feels alive.** Many frames (the run cycle is sixteen), secondary motion that
  never stops (hair, cape), a turn and a brake, and the blue afterimages that trail fast moves. The game
  draws six duplicates of the current frame behind the player, alternating three at a time and fading
  through blue. Here: a 16-frame run, coat tails with their own lag and ripple, a simulated scarf, and
  tinted afterimages on the backdash, falls and air attacks.
* **Attack stance.** From this game on the series shows the hero's chest: a back-hand cut across the front
  of the body. Weapons belong to classes that share an animation: one-handed swords and maces swing in a
  flat arc, great swords take two hands and are slower, short blades and rapiers thrust. Here: slash,
  thrust, heavy and stab, each laid over standing, crouching and airborne legs, as in the original where a
  planted swing stops the feet and an air swing keeps the jump.
* **Melee animation craft.** Anticipation, a smear, a follow-through held a touch longer, recovery with a
  little overshoot. One smear frame is usually enough; grade its colour; keep anticipation short or the
  button feels late. A cut that sweeps from overhead to straight ahead also covers enemies above.
* **How a blade sits in the fist.** A swung weapon is held the way a person holds a sword or a hammer: the
  grip runs through the fist and the blade comes out of the thumb side, so in every frame the blade is the
  forearm carried on, give or take what a wrist bends. Never a blade hanging straight down out of the bottom of
  the fist or jabbed downward: that reads as an ice-pick stab, not a cut.
* **The one-handed swing** (swords and maces, standing, crouching and in the air) is the series' classic: a
  short wind-up with the weapon raised over the shoulder behind the head, one smear as it whips over the top,
  and the extreme HELD with the arm at full stretch and the weapon straight out level at chest height in
  front of him (a mace head a touch under level, where its weight pulls), then drawn back to guard. The
  held, level extreme is what gives it its reach and its look.
* **The three GBA palettes are a lesson.** The first was too dark for its screen, the second answered
  with garish brightness and a heavy blue outline that flattened the hero, the third found the middle.
  Rule taken: backgrounds sit in the dark-to-mid values and lean cool; characters carry the brightest and
  warmest pixels on screen; outlines are tinted darks, never a flat coloured halo.
* **Backgrounds.** The castle reads as architecture, not tiles: arcades, glass, columns and stairs with a
  second, deeper space behind them, and outdoor layers that slide at different speeds (firs, then sky and
  cloud). Rooms have breathing room. Here every room is painted whole from its collision grid, with a far
  parallax layer seen through openings in the near wall.
* **The entrance.** The classic opening is a run across a drawbridge into a hall where the lights come up
  and the dead rise out of the floor. Zombies that keep rising in the first corridor are a series
  tradition; this slice keeps it.

## Rules

1. **Master ramps only** (`tools/art/palette.mjs`). Every ramp shifts hue as it climbs: shadows towards plum
   and night blue, lights towards warm (skin, torch) or moon teal. No colour outside the ramps.
2. **One light**, upper front. Bands, not gradients: shading steps are hard-edged clusters.
3. **No single-pixel noise.** Texture is made of clusters (weathering patches, chips, courses), and dither
   is reserved for sky, glow and smears.
4. **Nothing is rotated or scaled as a bitmap.** Limbs, blades and gibs are rasterised at the angle needed;
   heads and small parts are pixelled by hand as character grids.
   The one exception is the doors (`src/doors.js`): like the polygon doors among the sprites of the PlayStation
   benchmark, each leaf is a solid turned in 3D on its hinge (built from the relief its skin was painted from), and only while it turns. Shut, a door is a flat 2D
   side view (its edge); open, a flat 2D face. Its pictures are still painted from the master ramps
   (`tools/art/doors/`), sampled nearest at one texel to a world pixel, and lit by picking one of three baked
   bands by how far it has turned, so the door never leaves the palette.
10. **Light goes out with its flame.** A candle can be broken, so its pool of light on the masonry is not baked into
   the room: each candle's pool is a patch (`pools` atlas) laid over the room while it stands. Every pool and
   every glow is centred on the middle of its flame's hot core (column x, row y - 33 of a standing candle).
5. **Selective outline.** A deep plum line outside; where the light falls the line takes a tinted dark of
   the surface it borders. Overlapping parts get a separation line in their own darkest tone, on the
   shadow side only.
6. **Readability first.** Hero brightest; enemies next; walkable surfaces carry a lit top edge; the back
   wall stays two or three steps darker than anything you can touch.
7. **Animation.** Feet that are planted track the ground exactly (no skating). Cloth lags the body and
   settles after it. Attacks: 2 to 5 ticks of wind-up, the cut inside 4 to 6, a settle you can cancel.
   Every swing is driven from the feet: a step, the hips, the trunk, then the arm, with the free hand and the coat
   answering it. A smear is four hard tones (a white rim where the point went, a pale band, the blue body, a dithered
   inside edge) and its first third is only a broken tail. **A blow lands only where its smear is whole**: the hit box
   on a smear frame is the bounds of that part and the blade, never the tail or the empty air behind him. A weapon with
   a head (mace, hammer, axe, great axe) is held 6 px clear of the floor; a shot leaves at the height of the hand.
8. **Straker** (`tools/art/straker/`: `figure.mjs` his body, `cloth.mjs` his coat, `heads.mjs` his head and hands, `moves.mjs`
   and `blows.mjs` his keys) is a figure turned in the round and resolved to whole pixels, one master-ramp colour each. **His head
   is the owner's, pixel for pixel: never redraw it** (nothing of the coat covers it, and `headUp` keeps his arm off it). He has a small man bun riding at the back of the crown over a buzzed undercut, dark-brown hair scraped
   back, a heavy brow, a square stubbled jaw and a thick neck; a man's build (square shoulders, a flat chest, a coat
   buttoned to the breastbone that falls straight, no pinched waist); a long dark coat
   (deep petrol, teal only on lit crests) with a gold hem, oxblood boots and a long purple scarf.
   He is 64 px tall (a doorway is cut four tiles high for him, and its door stands a head over him: 72 px under the lintel), with the hip at 34: long legs under a short square trunk. The coat
   is closed to the belt and open below it, so the lead boot is seen to the knee, and its skirts widen all the way to a
   hem at the top of the boot. The moon is a hard rim along the top of the near shoulder, the edge of the lapel and the
   front of the near shin: clusters of the ramp's two lightest steps, never single pixels.
   **The coat is never still and never a bell.** It breathes at idle, streams behind the run, opens wide under him as he
   leaves the ground, billows up over the top of a jump, stands up behind his shoulders on the fall and straight over
   his head in the plunge, and is left in front of him on the backdash.
9. **The castle's device is a bell.** It is on the banners, in the glass, on the far tower and hangs cracked in
   the Grand Entrance. New areas should carry it somewhere.

## Faces: every person's is built the way Straker's is

The owner's order, given three times (23 December 2026, and twice on the 25th): *"Make sure everyone's faces are built the same way Straker's is!!!"* It holds for everybody
who has a person's face: townsfolk, castle folk, soldiers, thieves, servants, mages, witches, prisoners, lords without a helm, whoever is new. It is the
first thing to do when a person is painted and the first thing to look at before one is baked.

- **Never draw a face from nothing.** Lay it out with `visage()` in `tools/art/foes/redo/_visage.mjs` (foes) or as an entry of `HEADS` in `tools/art/folk/heads.mjs`
  (townsfolk, castle folk). Both hold the grid to his skull; the letters are at the head of `heads.mjs`.
- **His skull, column for column** (his own is `level` in `tools/art/straker/heads.mjs`): ten to twelve columns of head, facing right; the ear at 8 and 9; a solid
  dark brow over the eye (columns 12 to 14, row 4); under it the eye (white at 12, pupil at 13, a lit pixel of skin at 14, row 5); the tip of the nose one pixel proud
  at 15 on row 6; the mouth at 12 and 13 on row 8 with skin before it; a jaw with a corner to it; a neck as thick as his, its middle under column 10.
- **What makes somebody himself is what is ON the skull**: hat, hood, hair, beard, spectacles, wool in his ears, a warm or a longer nose, the length of the jaw, the tone
  of the skin. The features never leave their places. A beard or a moustache starts under the nose and leaves the cheek and some of the jaw to be seen.
- An old brow is grey, never white: a white brow over a white eye is no eye at all. A mask or a scarf over the mouth leaves the brow, the eye and the bridge of the nose where they are.
- `keep` in a painter's `finish` has to spare the eye's two pixels: `keep: (c) => eyes(c) || ...` (`eyes` from `_visage.mjs`).
- **Put the head beside his at 6x before it is baked**, level, nodding, thrown back and struck. If it would not pass for his cousin, it is not done.
- A giant has the same face at his own size (`court.mjs` in `tools/art/foes/portents/`): in profile, a brow over an eye two pixels wide, the nose proud, never a round face looking out of the picture.
- Left out of it: beasts, bones, the rotten dead, machines, helms and masks, and faces lost in a hood.
- `node tools/check_faces.mjs` looks for the face in the baked pictures and must report 0 faults. A new kind of foe goes in one of its three lists: a face, a covered face, or none to build.

## Sources

* Sprite history of the series (attack stance, GBA outline and palette notes): https://nfgworld.com/castlevania-a-sprite-history/
* Afterimage effect internals: https://www.sotn.fun/wiki/Alucard
* Entrance sequence and art direction, developer interview: https://www.pushsquare.com/news/2012/09/feature_the_making_of_castlevania_symphony_of_the_night
* Level structure and background layering: https://www.gamedeveloper.com/design/economy-and-thematic-structure-symphony-of-the-night-s-level-design
* GBA trilogy retrospectives: https://www.denofgeek.com/games/castlevania-game-boy-advance , https://www.nintendojo.com/?p=27803
* Weapon classes and shared attack motions: https://www.siliconera.com/?p=581356 , https://castlevania.fandom.com/wiki/Swords
* Melee attack animation: https://slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks , https://www.slynyrd.com/blog/2025/5/23/pixelblog-56-top-down-character-attack-animation
* Palettes and ramps: https://slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes , https://gamedev.net/tutorials/visual-arts/color-palettes-r4964
* Castle entrances in the series: https://castlevania.fandom.com/wiki/File:Castlevania_-_NES_-_Stage_1.png

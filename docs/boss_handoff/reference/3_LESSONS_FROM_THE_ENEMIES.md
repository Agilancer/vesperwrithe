**Your scratch files: a folder of your OWN (`scratchpad/pNN/` or `scratchpad/<kind>/`), never loose names like `join.py` or `a.png` in the shared scratchpad: one painter has already run another's script and rolled back their work.**

# What the animation critic fails enemies for (measured on ten finished ones: ALL TEN were sent back). Check yourself first.
- CORPSE SWAP: the last falling key replaced by a separately drawn lying body, in another place, pose, palette or size. The fall
  ends where it was heading, with the SAME body, costume and weapon; one true in-between, then a 1 to 2 px settle.
- PHANTOM REACH: the blow box runs 5 to 14 px past the drawn weapon, or lives on after the blow is spent. The box ends where the drawing ends.
- FROZEN TORSO: only the legs move in the walk. Hips drop, shoulders counter-turn 2 px, head and hung things lag a key.
- TWO TELLS THE SAME: hold every tell as a black shape beside idle and beside every other tell: under 60% shared. Danger must never look like the opening.
- THE WEAPON VANISHES in the held tell (behind the head, white on white): it stands clear of the body, in the air.
- SMEARS off the weapon: they start at its tip, lie on its path, and are on the key where the blow is, not the key before.
- NOTHING KICKS: every shot, blast and slam moves the one who made it; no held key repeated pixel for pixel through a signature move.
- RUBBER: rigid things (iron, wood, glass, skulls) keep their size in every key. Bones keep their length.
- SKATING: a planted foot goes back exactly as far as the root goes on; whoever retreats has a clip of their own for it.
- ONE STICKER HEAD in every clip: at least three (level, thrown back, pitched forward), and the jaw moves.
- HUNG THINGS ARE STAMPS: keys, lanterns, banners, flasks lag, turn with what holds them, and settle after.

Run `node shots/_audit.mjs pNN` before handing over: it measures several of these.
- A SMEAR IS A BLOW, and so is a thrust weapon: wherever one is drawn on a live key, `st.hit` lies along it. The old drills had a blow box on EVERY
  attack, the ones that also throw a missile too (the pen, the lance, the telescope hurt a man they pass through): keep it. Only a pure cast with
  nothing swung (a birth, a summons, a breath) may go without, and then nothing that looks like a blade may be drawn.
- THE BALANCE STAYS CLOSE (since 22 December a guide, not a match to the tick: about as dangerous, about the same reach and rhythm): `node shots/_reach.mjs NN` prints each kept drill's step, reach, live ticks and wind-up, old against new. Step + reach stay within
  about 10 px of the old, live ticks within 1, the wind-up never shorter. A bigger body is no reason to hit further: shorten the smear, the flash or the step.
  New moves of your own are free within reason (a held tell of 25 ticks or more, a clear way out).
- SMEARS ARE NOT PINK TUSKS: a slim crescent (4 to 7 px at its widest), hard-edged, NO checkered back edge, in the colours of the thing that moves (steel for
  steel, fur for fur, earth for a stamp), starting at the weapon's tip and lying on its path. The forge's default dither has been failed twice: pass `{ hard: true }` to `smear` (new: solid, no checker) and your own four tones.
- A HEAD THROWN BACK is not the level head turned: draw it: jaw dropped, brow lying on the skull, the near socket in from the edge, nose or beak still in profile.

## Numbers are measured against the ORIGINAL (`../foes-base`), never against the version in the game now
My first remakes had already drifted (maid's swat 71 px against 42, candle page's swing 60 against 26, walks nearly twice as fast), and "unchanged" was said of the drifted ones. An old blow reaches at most 10 px further than the original's; the walk goes at the original's speed (slow the keys so the feet still plant); damage, hp and cooldowns are the original's. A NEW move may have its own numbers, if it is fair.

## Deaths end on the whole body lying there
The core breaks it up over 15 ticks (src/foes.js, `e.melt`), its cloth too. Do not paint a dissolve into the last keys.

## The original's wind-up was HELD: count it in play (21 Dec)
The engine holds a marked blow's coil 10 ticks (20 for a heavy one) unless the controller telegraphs with `hold: false`, as ours do. So a kept
blow whose durations merely copy the original's table bites 9 to 19 ticks too soon (the Valet's slash bit on 15, the original's on 33).
Check: `bash shots/_bite.sh "<kind> <kind>" 3` plays both games (servers 8431 and 8448) and must report 0 blows that bite over 2 ticks sooner.
Put the missing ticks in the coil key before the strike. Neither `_reach.mjs` nor the frame table shows this.

## A blow keeps its height as well as its reach (21 December, the False Door's tongue)
Straker stands 54 px, crouches 34, slides 22, and his jump lifts his feet about 70. A strike's box decides which of those beats it.
The original's boxes ran at a certain height: keep them there, so that what beat the old blow beats the new one (a tongue moved
from y -47..-24 down to the floor could no longer be slid under). Compare with `node shots/_reach.mjs NN`, then paint the blow
where the box is. A new move of your own may choose its height; a kept one may not.
A SECOND FORM has boxes of its own in the original (the False Door on foot struck 9 px higher than rooted): compare each form with its own.
The thing that bites must be where the box is: a bird whose circle sat under its tail was failed, and so was a mark on the floor narrower than the blow.

## THE ORIGINAL IS THE DESIGN (the owner, 21 December, late; this REPLACES the "menace" entry that stood here)
"I liked the way the old poacher dudes looked. Not everything has to be gruesome." And: "Remake all these. Make them more like the originals, but
significantly updated with the 5.6 style and using the directive."
0. THE LATEST WORD (the owner, 22 December): "They don't have to be exact replicas bro, just kinda similar vibe." It outranks 1 and every "exact" below.
1. Put the original (../foes-base, `foes-base/assets`) beside yours from the first sketch. The same character at a glance: who he is, his colours, his
   kind of outfit and weapon, about his size. The details are yours: no ticking off of buckles and straps. "I know him, and he looks far better."
2. "Much better" means the directive: Straker's proportions (no big heads, no short legs), hands and feet, materials that differ, clear light, planes and
   folds instead of flat fill, a stronger outline, weight, cloth and straps on springs, held tells, honest boxes. The step up must be plain at 1x.
3. No gore, wounds, deformity, hanging victims or horror ideas that the original did not have. An enemy whose original is eerie stays eerie, no more so.
4. A new attack or guard fits who he already is.
5. SCOPE (the owner, minutes later): shown the other changed enemies, "Everyone else is fine"; of the new Capstan Bull, far from the old one, "OH THE
   BULL LOOK SIIIIIIIICK". So these are APPROVED as they are and are not to be judged against 1: the Bull, the Falconer, the Walker, the Mourner, the
   Vampire Bat, the Screech Bat, the False Door and every kind already in the game. 1 to 4 bind the four robbers and are the starting point for new work.

## Every blow has a fair way out (21 December; loosened on the 22nd: the answer need not be the original's own, but there must be a clear one besides
## stepping away, and the picture must show which)
Measured on the merged Procession: 41 of 129 kept blows had lost a dodge the original allowed (ducking, sliding under, jumping), 21 of them every one
but stepping away. The boxes had grown with the art. Before any critic sees a kind: `node shots/_answers.mjs . NN` must report 0 answers LOST, in both
forms. A smear may be painted higher than its box is; a box may never be taller than the original's answers allow. (Kinds of the old families keep
their boxes in code: compare those by hand. Crouch 34 px, slide 22, standing 54, a jump rises 70.)
# foe_pressure zeroes his inv each tick: a lasting blow counts every tick. Use shots/_cost.mjs (wounds in 15 s, game rules).

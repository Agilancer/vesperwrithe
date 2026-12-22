
## Art (pixel art, anatomy and readability critic, round 2)

**LORD: APPROVE. BEATS the old.** One small thing to fix before the merge (A); it needs no new round.
**ROOM: APPROVE. BEATS the old.**

Does he read in front of the capstan? **Yes, at once, in every move I filmed** (16 at 1280 x 720, 12 at 844 x 390, all set
at x 870, dead in front of it). The capstan's stump went from luma 28 to 23 and its hue from red to grey-violet
(#1a131e), against his hide at 37 (#3d1921). Its bright iron is the drum's chain and rim, which sit above the gallery: only
the horn tips reach it, in `rear` and the roar, and the horns are far lighter than it. The stump, bar and stubs now stay behind him.

Round 1, the lord:

1. Body in death: **right.** He lies whole, chin on the floor, eye out, horns whole; the wheel and the yoke's two halves
   lie beside him. The best frame he has. Filmed in play too.
2. Head in the floor, folded forelegs: **right** (`kneel`, `daze`, `crash`, `toss`, `death` 2-6).
3. Nose link through the floor: **right**, it lies flat.
4. Long chain: **right.** It hangs behind him, a step darker, clear of the eye. The Pawl with the bar swung down is a pose
   of its own now.
5. Mane: **better.** The loose dashes are gone in the moves. The standing figure keeps its own, which is locked.
6. Hind leg and tail: **right.** Cannon and tail taper, the brush has strands.

A. **`turn` tick 23 and `round` tick 48, the tick on which he changes face:** for that one tick the short chain, the rag
   and the shackle's links are drawn 96 px behind him, loose in the air over the capstan. Next tick they are home. The carry
   runs at the start of the tick and he turns after it. Carry them again right after the turn, before the draw.

Optional: the rag lies 3-4 px into the floor when it is down (`death`, `kneel`). Lift it 3 px.

Round 1, the room: halos **right** (stones lit, joints dark, no patch on the floor); capstan foot and bar **right**; door
ends **right**, this wall's granite; brackets **right**, one system, and they were in the game I filmed; beam **right**, seated on both sides;
bar stubs **right**, dark and tilted. The haul chain lines up at the pier. No red tatters at the phone's edge any more.

Optional: the city over the gate is still flat rectangles, the one crude thing left. Two pitched roofs and a tower would do.

Not his art, for whoever owns the screen: on the phone the boss's name bar covers his eye and horns in `rear`, `lashhi` and
`fire`. The old Bull's `rear` was covered too; his `fire` was not. The body, hooves and glow still tell each move apart.

How it was looked at: your shots, both owner sheets, my own zooms from the baked atlas, and stills from 8431 with each move
set by hand in the page (the original on 8448 for `rear` and `fire` on a phone). His death was played from a real blow.
Not looked at: the mask-break and stones in play, coming back to the room after he is dead, a real device. Stills only, not watched at speed.

## Animation (movement, rig and combat feel critic, round 2)

**APPROVE, with two small fixes before the merge. Both were tried in the page and work; no third round is needed.**
Build looked at: `barbican.js` bb7ba549. BEATS the old.

Fix before the merge:

1. **A man at his flank is never got in front of him again, and the Round now puts him there.** A turn carries the Bull 96 px
   over his own hocks, so a man 60 px behind is still behind when he lands: 173 turns of 173 (the old Bull too, 90 of 90). But
   the old one only got there off a charge, 4 times in 24 fights; ours 12 times, 11 of them off a Round. Then it is
   turn, kick, turn, and now rear or walk, for up to 65 s (old 35 s). A striker at 60 px needs 32 s where the old Bull took 19 s. The rear and
   the walk-off were done as asked, but he is still behind after them. In the shoulder line, once he has turned, push the man out
   in FRONT: `const s = e.st === 'turn' && e.turned ? e.face : d >= 0 ? 1 : -1;`. Tried: 0 of 23 turns leave him behind, the longest
   stretch is 4 s, the fight is 19 s again, and a man who answers the tells loses 43 life there, not 112. It looks like being
   driven along by the chest.
2. **The tick he changes face (`turn` 23, `round` 48)**, same as Art A: the roots of the short chains stand 70-105 px behind him for one
   picture. Call `chains(e, F)` again right after `e.face` changes, in both. Tried: every root is home on that tick. The red rag
   still lags one tick, because it is worn before he thinks: move `e.cloth[0].n` (x and px) by the same leap.

Round 1, item by item:

1. Walk: **right.** Stride 40; body and plate apart on 0 of 112 ticks in both halves; every planted hoof holds its pixel. (`_walkslip`'s 0.15
   comes from two hooves standing side by side and read as one.)
2. Death: **right.** He lies whole, brands cold, wheel and yoke beside him, both facings. (Optional: the harness comes down in three
   held pictures of 8 ticks; one more would roll it.)
3. Round: **right.** The chain is off the floor by tick 30 and at chest height by 32; it still bites on 43. Duck, low beam, gallery, and a backdash
   at 30-36 from in front all beat it. Both facings and halves the same.
4. Pawl: **right.** Its own pose now: 63% against toss, 60% round, 59% daze (they were 80, 77, 78). Rules unchanged.
5. Chains: **right.** Longest link 13.2 px (`lashhi`), 10-12 elsewhere; none below the floor.
6. No Round without room: **right.** 21 Rounds, each carried him the full 96 px. The lantern no longer lies on the floor like fire.

**The fire: what was lost, and is there a way out?**

- What was lost: getting IN under him late. Stepping in and sliding in must begin 2 ticks sooner than against the original. At 100 px
  the last safe start was tick 26 for a step and 32 for a slide; now 24 and 30. Those are the two answers.
- It is the Bull, not the new Straker: the old Bull gives the same answers with either Straker. Likely cause: his gout starts 3 px nearer.
- **He never breathes fire at 100 px.** He chooses it only with a man 126 to 214 px off. There (last safe start, was > now):
  at 126 px step 12 > 10, slide 24 > 22; at 135 px 8 > 6 and 20 > 18; at 145 px step 4 > 2, and the slide in, once safe from 2 to 16, is gone.
  Further off neither ever worked.
- A clear way out at every distance: **yes.** The fire bites on tick 40. A jump away works if begun by tick 38; a jump in over the
  gout by 36 (to 145 px); walking off by 16 at 126 px, 22 at 135, 26 at 145, 32 at 155; one backdash by 44 from 145 px out, two from nearer
  if begun by 22. The patches left burning caught nobody who had got clear. Nothing to change.

**The masher: is about 16 s the original's?** Yes, but for fix 1. Same bot, starting sword, level 1, new Straker on both, 40 fights
each (24 with fix 1), stopped with 24 of his 448 life left. Seconds / life the man loses:

| | old Bull | ours | ours with fix 1 |
|---|---|---|---|
| striker at 60 px | 19.2 / 52 | **31.6** / 60 | 18.6 / 66 |
| striker at 78 px | 15.2 / 51 | 17.2 / 55 | 16.2 / 57 |
| striker at 96 px | 15.5 / 55 | 16.5 / 55 | 16.2 / 59 |
| answers the tells, 60 px | 43.1 / 109 | 54.3 / 112 | 33.4 / 43 |
| answers the tells, 78 px | 22.4 / 55 | 22.1 / 41 | 26.9 / 33 |
| answers the tells, 96 px | 27.0 / 55 | 23.0 / 36 | 25.6 / 35 |

8448 has the old Straker, whose sword is shorter: 22.3, 15.7 and 24.4 s there. Do not set ours against those.

Also: charge slip 0.37 (old 0.68). Phone (844 x 390): the Pawl and the fire's glow along the floor both read. The header says of the Round "duck
under it, or be up on a gallery"; a low beam is safe too. Not looked at: the intro, the mask-break and stones in play, other weapons,
sound, a real device. Stepped tick by tick, not watched at speed.

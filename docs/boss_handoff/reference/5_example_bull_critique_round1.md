
## Art (pixel art, anatomy and readability critic, round 1)

**LORD: REVISE. BEATS the old, by a wide margin.** Mass, hump, horns, face plate, bare face, hooves, wheel, timber and
moon rim are right. He reads at 1x in nearly every pose and every tell has its own shape. No half-clear pixels.

Must fix, worst first:

1. **Body in death (`death` 9-11, and what stays after).** `death` 8 is a dead bull. Then he breaks like pottery: hide cut
   into tiles with gaps between, the horn in four or five floating blocks, the snout in three, and the last frame is a
   heap with no bull in it. The old one stayed whole. Keep `death` 8 as the body: jaw flat on the floor, eye out, both
   horns whole. Break only the harness: yoke splits, wheel and beam roll off and lie beside him (that part is good).
2. **Head sunk in the floor.** `kneel` 2 loses the nostril, `daze` 0 and `crash` 2 lose the chin and ring; `toss` 2 too.
   Lift the head 5-6 px, or turn the muzzle to rest on its chin. In `kneel` and `death` 2-6 the forelegs vanish into the
   floor line: draw the near knee bent, forearm and shin lying on the floor, hoof behind.
3. **Nose ring's link goes 8-10 px through the floor** whenever the head is low (paw, charge, crash, daze,
   kick, round, kneel, lash, fire). Clear in the desk and phone stills. Lay it on the floor, as the long chain is laid.
4. **The long chain does confuse him.** It is as light as the face plate, drops straight down his chest over the foreleg,
   and doubles the short chain baked from the same hub. In `pawl` it crosses the eye, in `round` the horn's base. One step
   darker where it hangs over him; behind the near foreleg; clear of the eye; and keep one hub chain, not two. The lash
   and the length on the floor may stay bright: that is the danger.
5. **Mane.** Flat leaf shapes and broken black dashes on the neck read as feathers or bark (`fire` 0, `crash` 0,
   `death` 8). Six to eight big locks, each with a lit top edge, a dark under edge and a forked end; no loose dashes. The
   tuft alone behind the wheel looks like a third horn: join it to the mane.
6. **Hind leg and tail (idle, walk, rear).** The near shank is 13-14 px wide all the way from hock to fetlock, with no
   hock. Push the point of the hock back 3 px, cannon about 9, fetlock swelling again. The tail is a pipe 7-9 px thick
   with a flat grey spade: taper it to 3-4, then a teardrop brush in three or four strands.

Optional:

- `toss` 1-2: ears are plain red cones standing alone. Leaf shape, pinned back, and let the eye show.
- The red rag is a flat bright slab beside the eye. One step darker, two folds.
- Horn trails touch the tips (`toss` 4, `rear` 5) and look like a scythe. Start them 3 px off.

**ROOM: REVISE. BEATS the old, by a wide margin.** It reads as one machine: gate, sheaves, haul chain, counterweights,
capstan, tally, trough, worn ring. Floor and planks stand out from the painted wall; nothing painted looks like a danger.
The capstan's DRUM does not steal the eye from him. Its foot does (2).

Must fix, worst first:

1. **Halos: your doubt is right.** Each candle has two flat hard-edged discs (orange about 54 px, blue-grey about 82) laid
   over the joints. The lantern has a brown dome about 75 px wide and an amber patch on the floor with straight ends.
   Light the stones instead: faces near the flame up a step or two, warm near edges, joints left dark, the edge of the
   light breaking along the joints. On the floor, a broken lit top row only.
2. **Capstan foot and leaning bar (x 795-940, y 250-366) are his own red-brown** (bar mean #432621, hide #3d1921). His
   rump, hind legs and tail sink into them, on the desk and on the phone. One step darker and greyer; the lit edge only
   on the lantern's side.
3. **Door surrounds, both ends.** Pale blue columns with a round arch standing on a lintel: the lightest still thing here,
   cruder than the rest, from another building. Paint them in this wall's granite. (Shared `doorSet`: give this room its own.)
4. **Gallery brackets doubled in the game.** New dark iron brackets drawn over the old thin lilac struts and joist ends.
   Keep the new ones, drop the old.
5. **Beam over the capstan (x 778-966, y 86-108)** stops about 12 px short of the arch each side: nothing carries it.
   Seat both ends on corbels or into the piers.
6. **Broken bar stubs on the capstan (y 264-284)** have the height, colour and thickness of the ledges beside them, so
   they look like a perch. Darken them and tilt them.

Optional:

- The haul chain enters the gate-side pier at y about 107 and leaves it at about 127. Line them up.
- The city over the gate is flat rectangles. Roofs, a battlement, one tower.
- Phone: the top of the view cuts the war banner, so red tatters hang from the edge at the top right. Hang it 30 px lower.

Looked at: owner/bull.png, beside 1x and 4x, both fight sheets and their stills, room before and after, rag_look, contact
sheets for idle, walk, death, round, turn, kick and charge, the death playback, and my own zooms from the baked atlas.
Not opened: the arena, strip and lineup sheets in sheets_final, contact_1x.png, room_final.png, room_final_phone.png (phone
judged from the fight stills). The main clips were zoomed, not every frame of every clip. Motion was judged from stills only.

## Animation (movement, rig and combat feel critic, round 1)

**REVISE. BEATS the old.** Weight, charge, skid, crash and kick are far better; the kept blows are the original's.

Must fix, worst first:

1. **`walk`: the body and the mask are on different keys, and his hooves slide.** The game reads his stride off his soles
   (`strideOf`) as 77 px; it is 40 (8 keys x 5 px). So the body goes round at half speed while `mask_walk` / `fury_walk`
   and the chains' anchors go by the clock: 98 of 112 ticks apart. The plate rides up off the muzzle, the eye goes out,
   black nicks show in the horn; planted hooves slide 3.8 px a key. Give the clip `stride: 40`. Tried in the page: 0 of 112
   apart, and a planted hoof stays on its pixel. The old one read 40. (`foot_slip` never sees him walk: it lists only charge
   and skid.)
2. **`death` 9-11 (tick 190 on): he crumbles to a heap**, and the heap is what stays in the room. The old one lay there
   whole with his brands gone cold. End on key 8. (Same as Art 1.)
3. **`round`, ticks 28-40: the tell gives the wrong answer.** The chain lies red along the floor to his feet, as for a blow
   to jump; the blow comes at 40-57 px. In front of him every jump begun on ticks 32-44 is hit. Lift the chain's end from
   `fl - 5` to `fl - 44` over ticks 28-32 and hold it there. Tried in the page: it reads as chest height at once.
4. **`pawl` 1-5 looks like `toss` 1-2 and like `daze`.** Shared as black shapes: toss 80%, daze 78%, round 77% (the old
   one's worst pair was 77%). A guard, a blow and an opening are one pose, and a man who strikes crouched at a toss is hit.
   The bar the guard is named for never moves. Forelegs straight and braced, the bar swung down across his front, the head
   behind it. Under 65% against toss and daze.
5. **The chains stretch when he changes face** (`turn` key 3, `round` key 8): the anchor leaps 112 px, links stand 25-28 px
   apart (8 at rest), and loose bits hang in the air behind him. On that tick carry every link along by the anchor's leap.
   Tried in the page: 13-15 px, and stretched ticks in `turn` fell from 14% to 3%.

Optional:

- A man who stays within 60 px of his flank sees only `turn` and `kick` for 38-52% of the fight (old Bull 18-23%): the Round
  hands him the flank. After two turns running, let him walk off or rear.
- No Round with under 96 px behind him: his x is stopped at the wall and his hind hooves must jump.
- The lantern's orange pool on the floor is the colour of his burning patches. Cooler, or off the floor.

What was measured (ours 8431, original 8448):

- **Kept blows.** First bite, last live tick, length and box match on toss, rear, kick, charge, lash; the fire's gout starts
  3 px nearer. 31 set-ups, 1642 answers (stand, duck, jump, backdash, slide, walk off, step in; floor, low beam, gallery): 12
  now succeed that did not (11 of them on the lash), 2 now fail (fire at 100 px). Nothing is without an answer.
- **Round.** Tell 40 ticks, bites on 43, both facings and both halves the same. Duck (begun anywhere from 10 to 38), low beam, gallery
  and, in front of him, a backdash at 30-36 all beat it. Next move about 60 ticks after the chain is down, and no kick before the turn.
- **Pawl.** Low or from behind: down for 99 ticks. Three high blows: the shove, 29 ticks' warning, beaten by a backdash, not
  by a duck or a jump. Left alone it ends in a shove or in nothing.
- **How hard.** 8448 has the OLD Straker, whose sword is 14 px shorter, so fights there do not compare. Old Bull against the
  new Straker (the foes-pr checkout, 40 fights each) and ours (24 each), life lost with the man at 60 / 78 / 96 px: striker 50 /
  54 / 54, now 38 / 49 / 54; one who answers the tells 99 / 52 / 57, now 118 / 46 / 40. Much the same.
- **Feet.** Charge slip 0.68, now 0.31; skid 0.90, now 0. Hind hooves hold through the turn and the Round.
- **Stuck.** Nobody, in 112,000 ticks. Of the chains only the two on the hub were measured: no link of theirs is below the floor.
- **Phone (844 x 390).** Every tell tried is seen past the buttons; nothing in front hides one.

Not looked at: the intro and the mask-break in play (the break from its sheet only), stones landing on him, two charges
running, weapons other than the starting sword, sound, a real device. Everything was stepped, not watched at speed.

# Brief: humanoid foes, rebuilt on the hero's body and his swings

The owner's words: "start working on re-working all the humanoid enemies in the game. Use the main character's 1 handed
sword and 1 handed mace swing animations as references for swinging weapons. Make sure they look amazing as well." And:
"rework them so they look more like the character model (and now the villagers) too."

## What was wrong
Every humanoid foe family was drawn on its own rig (tools/art/foes/_phobos.mjs, _folk.mjs, _garrison.mjs, _dead.mjs,
_elements.mjs, tools/art/zombie.mjs), each with its own proportions: pure-profile trunks, helmet-sized heads with no
face, short or stick legs, stiff swings. Beside Lord Straker (62 px, three-quarter view, a hand-pixelled 10 x 11 head)
they looked like another game. The villagers had the same fault and were rebuilt first; they are the worked example.

## The standard (binding)
* **One skeleton: the hero's.** `tools/art/folkrig.mjs` is his body as a kit: `B0` (torso 17, upper arm 8.5, forearm
  7.5, thigh 15, shin 14.5, shoulders at -4.6 / +5.2 of the spine, hip 31.5 px up when standing), `solve(pose, B)`,
  `drawLeg`, `drawArm`, `drawTorso` + `planes` (his coat planes on any ramp), `belt`, `drawWrap`, `drawNeck`, `panel`
  (skirts, tabards, robes), `headSet` / `headFor` (three head angles cut by sliding rows). A build may be heavier or
  slighter (`B.wd`, `B.k`, `B.belly`), stooped, taller by a hat or a crest, never a different make of man.
  `tools/art/folk_people.mjs` shows a dozen costumes on it; `tools/art/folk_smith.mjs` a heavy man with tools.
* **Heads are hand-pixelled on his skull** (`tools/art/folk_heads.mjs`: ten columns by eleven rows, brow on row 4, eye
  on row 5, nose a pixel proud on row 6, mouth on row 8, neck under column 10). A helm, hood, mask or skull is drawn on
  that same grid at that same size, a row or two taller for a crest or a brim. A helmet has an eye slit or a face
  under it; a skeleton's skull has his head's size and sockets where his eyes are.
* **Weapons are swung his way.** `tools/art/humanoid.mjs` `heroAnim('slash_stand' | 'crush_stand' | 'heavy_stand' |
  'thrust_stand' | 'stab_stand' | 'throw_stand' | 'shoot_stand' | 'bow_stand' | 'cast' | 'run' | 'idle' | 'hurt' |
  'deathLand' | ...)` gives his keyed frames as poses the folk rig takes directly (`heroIK: true`), with ticks, hit
  frames and the weapon's angle. One-handed swords, axes, cleavers and clubs use `slash_stand`; maces, hammers and
  flails `crush_stand` (more heave, the head a touch under level at the extreme); two-handed arms `heavy_stand`;
  spears and rapiers `thrust_stand`; knives `stab_stand`. A foe is slower than the hero and must be readable: hold the
  wind-up (the raised weapon behind the head) 10 to 24 ticks longer (`tell`), keep the smear to one frame, HOLD the
  extreme, recover. The blade always leaves the thumb side of the fist (ART_BIBLE, "How a blade sits in the fist").
  Draw each weapon at the angle the frame needs (never a rotated bitmap), scaled to the hero's own arms: a one-handed
  sword 30 to 39 px from the grip, a mace 34, a dagger 21, a great sword 56, a spear 70 to 80.
* **Walks**: a foe's walk is its own (the hero only runs). Build it on the same skeleton: feet that are planted track
  the ground exactly at the kind's speed (no skating), the hip dips as the weight lands, arms counter-swing.
* Everything else in docs/ART_BIBLE.md and CLAUDE.md stands: master ramps only, one light (upper front), hard bands,
  no single-pixel noise, selective outline, nothing rotated or scaled, the dead only claw up out of earth.

## What must NOT change
* Behaviour and balance: `src/foes/<family>.js` and `src/foes.js` read the atlas meta. Keep every kind id, every
  animation name, the `hit` frame's place in an attack's rhythm, shot names, anchors and any per-frame boxes the family
  module reads. If an attack gets more frames, move `hit` with it and keep the total wind-up-to-hit time within about
  20% unless the old one was unreadably fast; if a hit box in `src/foes/<family>.js` assumed the old reach, retune it
  to the new weapon (and say so in your report).
* Atlas limits: no image over 2048 px a side, prefer 1024; frames are trimmed and identical frames shared.
* The kind's identity: what it is, its colours and livery, its signature gear and silhouette cues. This is a re-drawing
  on a better body, not a redesign of the roster.

## How to work
* Serve your worktree on your own port, bake your packs with `node tools/bake_packs.mjs <filter>`, check with
  `PORT=<port> node tools/roster.mjs <outdir> <family,family> none` (contact sheets and a fight report: every kind must
  still move, attack and die cleanly, `no console errors`), and in play with tools/shot.mjs (desktop and
  `DPR=3 ... 844 390` with `touch=1`). `node tools/check_castle.mjs`, `check_woods.mjs`, `check_phobos.mjs` must pass.
* Put a Straker cell beside your foes in your own sheets (`tools/art/folk_preview.mjs` shows how) and judge as a harsh
  veteran would: same make of man? face readable at 1x? the swing his swing? weight, anticipation, follow-through?
* Commit painters and src to your worktree branch (not assets/: the lead re-bakes). Do not push.

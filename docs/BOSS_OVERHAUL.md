# The boss overhaul: how a lord is repainted, re-rigged and re-fought

The owner's brief (19 December 2026): go over every boss fight except the bull (the Capstan Bull, `barbican`: do not
touch it or anything it bakes from) and improve it SIGNIFICANTLY: art, model, rig, animation and the fight itself.
Each lord must have attacks and mechanics no other lord has, and be cool, fun and hard. One pull request per boss,
merged when the boss is finished. The Marble Warden (`tools/art/bosses/cloister.mjs`, `src/bosses/cloister.js`) is
the worked example: read both before starting another.

## What "finished" means (the owner's directive, kept short)

Straker is the benchmark for pixel density, scale, palette discipline and style. Next to him every boss must look like
a hand-pixelled centrepiece of a late-90s gothic action game, even at 150 to 400 px tall.

* **1:1 density, earned.** Never upscaled art, flat slabs, tube limbs or pillow-shaded blobs. A big area is broken into
  overlapping anatomical or armour sub-forms (pauldron lames, musculature, ribs and sinew, layered feathers or
  membranes, plate over mail over cloth), each modelled, with trim, rivets, cracks, engraving, weathering. Weapons are
  built piece by piece (pommel, wrapped grip, guard, bevelled blade with ridge or fuller, notches, a specular edge),
  never a block on a stick. Hands grip: fingers over the haft, a thumb.
* **Pixel purity.** Opaque, integer-aligned pixels only. No canvas anti-aliasing, rotated or scaled bitmaps, soft
  gradients, alpha washes, single orphan pixels, banding or jaggies. Master ramps only (`tools/art/palette.mjs`), the
  `#140d1f` ink outline with the lit side taking a tinted dark (`Frame.finish`), hue-shifted shadows.
* **One light.** The house light is `LIGHT` in `tools/art/rig.mjs`: upper FRONT (the sprite faces +X and is mirrored
  when it turns, as Straker is). Keep it. Add a cool moon rim along the top of the silhouette (`rim()`), crisp
  speculars on metal, and make metal, leather, flesh, bone, stone, fur and cloth read differently. Keep clear dark /
  mid / light steps so the two hit flashes punch.
* **Figure-ground.** Even a black-armoured lord must read at once over dark masonry: the ink silhouette, a brighter
  rim on head, shoulders and weapon, and focal accents (eyes, blade, bone, tarnished gold, embers, spectral glow).
* **The whole body swings.** No attack is an arm turning on a still trunk. Anticipation (hips and trunk coil, the
  weapon cocked, a silhouette readable at 640 x 360), the strike (weight goes forward, the weapon's head lags and
  whips, a hard-edged palette-locked smear on the one or two frames it moves too fast to draw), then impact, a held
  follow-through, secondary motion catching up (cloak, chains, plume, wings), recovery to stance.
* **Weight.** Idle breathing goes through hips, spine, chest, shoulders, neck and head, cloth a beat behind. A planted
  foot goes back exactly as far as the root goes forward (`adv`, or the walk speed in the module): no skating. No
  drift in limb length, head size or weapon scale between frames.
* **Boxes agree with pixels.** The body box (`w`, `h`, or `e.box`) sits on the solid mass; every `F.strike` box sits
  on the weapon or the smear on the frames it is live, and nowhere else. `oy` at the feet; mirrored, nothing jumps.
* **Hurt, phases and death are authored.** A recoil when it is staggered, a real phase change, and a death that is its
  own (collapse, shatter, crumble, burn, dissolve), with debris in the boss's own colours.
* **Runtime stays cheap.** All the craft is offline in the painter. Frames are trimmed by the atlas; one atlas is at
  most 2048 px on a side (`new Atlas(2048)`): split, or lay a changed layer over a shared base (the Warden's cracks are
  `<frame>k` overlays, not a second set of frames), rather than grow past it.

## The tools

* `tools/art/bosses/_forge.mjs`: the kit. `joint()` (a part's own frame, origin and angle snapped so rigid parts never
  swim), `sculpt()` (a form modelled from its silhouette: lit bevel, shadow bevel, crown, optional dome / specular /
  per-pixel hook; returns the mask), `trim`, `rivets`, `along`, `engrave`, `crack` (dark, or glowing), `inlay`,
  `drape()` (cloth in S folds from a top line to pose-driven hem points), `chain`, `blade`, `guard`, `grip`, `pommel`,
  `haft`, `smear()` (Straker's crescent in a foe's ramp) and `arc`, `rim()`, `despeckle()`, `audit()`, `flattest()`,
  `crumble()` (a figure breaking into a heap). **A mask is drawn with `ON`; cut holes with `hole()`** (`Img.ellipse`
  cannot draw nothing). Do NOT edit `_forge.mjs` or any other shared `_*.mjs` kit while several bosses are in work:
  the bull bakes from `_phobos.mjs`, and other painters from the rest. Put what you need in your own painter.
* `node tools/bake_packs.mjs boss_<area>` bakes one boss into `assets/` (seconds). Never run the whole `tools/bake.mjs`
  for this, and never hand-edit `assets/`.
* `node tools/boss_sheets.mjs <out dir> <area> [<base revision>]` films the real fight (its own free port; nothing to
  serve) and writes the review sheets: `_lineup` (Straker, original, revised, mirrored, both hit flashes; 1x and 4x),
  `_arena_<n>` (the real room, every clip's first frame and first striking tick), `_strip_<n>` (every frame with
  origin, body box and strike boxes), `_play_<move>` (each move every third tick: the playback), `_report.txt`
  (console errors, clips never played, strike boxes clear of the frame's pixels, soft pixels, slide, the flip check).
  `ONLY='^(cleave|death)$'` keeps the strip to some clips; `SEED=<n>` plays another fight; `TICKS=<n>` its length.
  Look at the PNGs: never judge from the code.

* **Straker, measured** (the hero's baked `idle_0`): 64 px tall, a head of 11 (5.8 heads), shoulders 17-18 across,
  the hip at 32.5 (half his height), shoulder to wrist 16, a hand 3-4 across, a boot 10-11 long. A heroic giant keeps
  his construction scaled up with a smaller head (6 to 7 heads), a brute 4.5 to 5.5 heads with heavy shoulders and
  forearms; hands about a third of a head and they grip; the weapon scaled to the hand. Measure without weapons, wings,
  tails or cloth. The finished lords for scale: the Warden 146 px, the Butcher 144, the Gatewarden 160.
* **The owner's house layer on every lord but the Bull** (PR #503): `src/bosses/responses.js` (at rest the lord takes
  a prepared guard pose, one of its own clips, that absorbs one blow of a class, then fires one of two named specials,
  tokens the blade can knock away; each lord's entry, icon and trail are its own to tune, and an optional ninth value
  weighs the answer: the share of the lord's attack it strikes for, default .52), `vest()` in
  `tools/art/bosses/_relics.mjs` (costume pieces painted onto the frames at bake time at an anchor of the lord's clips;
  a lord's `wardrobe` entry is its own: keep it sitting right on the figure, or paint the piece into the figure with
  the forge and drop the entry), the relief pass (`finishSheet`, `tools/art/foes/_relief.mjs`, by area id), a one-tick
  flash, and the practice fight: `?practice=<area>&weapon=<id>&spell=ember` builds the lord's room with the hero of its
  depth, where balance is measured. `node tools/test_original_lords.mjs` and the other `tools/test_*.mjs` must pass.
* **Balance at depth, measured with three players** in `?practice=<area>`: one who has learned the fight wins in about
  1.5 to 4 minutes, one who misreads a third of the tells is in real danger, a careless masher dies (before the
  overhaul a masher killed most lords in 10 to 20 seconds). A lord has `touch: 0` unless its design needs contact:
  contact makes the hero flinch, and a flinch gives him 55 ticks no blow can touch, so a lord that hurts by touch is
  safest to stand inside; its own blows must punish a hero standing in or under it instead.

## The loop, per boss

1. Read the module and the painter whole. Film the baseline (`boss_sheets ... HEAD`) and list its defects under two
   lenses: (A) model detail, anatomy, weapon craft, pixel purity, contrast; (B) rig, full-body swing mechanics, weight,
   tells, smears, flip stability, box alignment.
2. Redesign the figure on paper first: silhouette, the sub-forms of every big area, materials and their ramps, the
   weapon piece by piece, two or three focal accents. Keep who the lord IS (its name, its place, its story).
3. Repaint it with the forge, the figure at rest first: render that one frame at 4x and look at it until it is right
   (light values sit HIGH on the ramp for a pale material; a head needs a readable profile; a pale beard or plume must
   clear the chest). Then the poses.
4. Re-key every clip through the whole body. You may add frames and clips; then fix every frame index the module
   reads (`fr === n`, `first && fr === n`, `active`, anchors in `pt`). Keep the fight's rhythm unless you are
   deliberately improving it: tells stay readable, punish windows stay.
5. Improve the fight (below). Bake, film, look, fix. Up to three rounds of the two-lens critique.
6. Before you report: `boss_sheets` says `no console errors` and the boss dies; `PORT=<p> node tools/roster.mjs <out>
   none <area>` (serve first on your own port: `python3 tools/serve.py <p>`) says killed true; a phone-sized run
   (`node tools/shot.mjs "room=<its room>&abil=all&touch=1" <out> "wait:300 shot" 844 390`, `PORT=<p>`) has no console
   errors; `node tools/check_castle.mjs` (and `node tools/check_phobos.mjs` for a district) still pass if the arena
   changed. Update the module's header comment so it describes the fight as it now is.

## The fight: unique, cool, hard

Keep what is good and already the lord's own. Then make sure it has at least one mechanic that is found nowhere else in
the game and that comes out of what the lord IS, and that the hero has something to DO about it beyond dodging (a
thing to strike, to bait, to stand on, to turn back on it). Sharpen the challenge: fewer dead seconds, real mix-ups,
phase two that changes how the fight is played, not just its speed. Every blow still shows itself before it lands, and
every pattern has an answer a player can learn. Rules of the house that bind here (see `CLAUDE.md`): a lord's numbers
are his module's own; a boss may call the dead up but nothing streams in on its own; things found go through
`found()`; a warning is a slip in the world, never a box across the foot of the screen; nothing from the old 3D game.
A boss module imports nothing but sibling boss helpers and takes every game helper through `F` (`src/foes.js`):
`F.atkBox()` is his blade this tick (for things he can strike), `F.shoot`, `F.strike`, `F.rune`, `F.telegraph`,
`F.spawn`, `F.shake`, `F.freeze`, `F.debris`, `F.spawnFx`.

Patterns that are already worn thin across the roster: do not ADD another one of these, and where a lord's phase two
is only one of them, give it something of its own as well:

* a shock or ripple that runs along the floor both ways from a slam (hall, foundry, keep, wharf, chainmarket,
  ramparts, approach, cinder, lab, boneyards, tanners, mirrors, spire)
* stones, glass, hams or books that fall from the vault on their shadows (hall, cloister, undercroft, chapel, stacks,
  menagerie, observatory, chainmarket, approach)
* a guard that turns blows from the front (hall, armoury, approach)
* a volley of missiles a blade knocks out of the air (stacks, keep, spire, conservatory, menagerie, mirrors)

## The roster (what each fight is, and its own new mechanic once overhauled)

| Boss | Lord | The fight as it stood | Its own mechanic (added in the overhaul) |
|---|---|---|---|
| cloister | The Marble Warden | cleave with floor splinters, chest-high sweep, leap on a shadow; cracked: nimbus thrown and returned, voussoirs | DONE. The vow from behind. He kneels behind his planted sword and is the statue again. A blow from in front rings off and is answered with a long thrust at the chest. A man on his feet cannot walk or dash through him; only a slide passes under him, and a blow from behind breaks the vow and throws him open. Left alone, the vow is spent as a volley, and once he is cracked it also mends him. Outside his openings every blow glances off the marble. Cracked, he throws his nimbus; struck down, it leaves him bare-headed and open while he fights his way back to it. |
| road | The Sexton | spade chop that sticks, ground sweep, flung clods; rings the grave-bell, the dead rise, dives under the earth | DONE. (second pass) His graves. He digs them all fight. When Straker stands across one, he walks up to its lip to chop at him, the lip gives way and he falls in. A blow on the spoil heap at the grave's far end buries him to the chest, where every blow bites half as deep again until he claws out. In phase two he dives under the road as a hump. The earth turns blows until a spurt of clay shows the blade's point; strike it then and he is buried the same way; stand there and he bursts up spade first. |
| hall | The Gatewarden | front shield, bell-flail slam and low sweep, shield charge; tears the shield off, toll | DONE. (second pass) The knell: the empty plate only dents (a third, a grey figure, a clank, no flash); its bell lying on the carpet (after the slam, the toll, or the bash it overran) is the way to the fire: rung, the suit kneels dark and the bare fire hangs to be cut for double, four cuts; then it is wary of its bell for three blows, and a blow on its back takes one off. Phase two: the fire runs down the chain into the tolled bell; rung then, it is caught dazed and the suit rises unwary; rung any other time the fire hunts, high or low at random, breaking away after each cut. Its guard, the Barred gate, sends a volley (the clapper, the second toll) that his blade can strike down. Its bell slammed on its own fallen shield rings by itself. |
| alpha | Vargan the Crownless | werewolf lord: rend, crush, maul, uppercut, rush, climbs and leaps from the walls, howls up his pack | DONE. The Pack's Judgement: three times he howls his pack up, and a lunar seal rises over the rune where the wolf will come. Let it ring and a wolf of the Moonfang fights at his side. Strike him while he howls and the note breaks into a yelp: the wolf goes for him instead, springs onto his back and bites his neck while he wrestles it. Every blow of Straker's bites double then, but twice in each turn he lashes his free claw out before him. A wolf that sees him torn off the wall and lying on his face goes for him too. Outside his openings the pelt turns a blade (a third). At half his life he tears off the Menagerie's mock diadem and becomes the Crownless: a four-claw frenzy (two high, then two low, always in that order) and a ricochet from wall to wall at the height he clings at. |
| undercroft | The Larder Butcher | cleaver chop that sticks, hook on a chain, bowled casks; second cleaver, thrown cleaver, hams fall | DONE. (fight pass) The rail is the way to kill him. Six hams hang on chains over the floor, behind him; a blade that meets one cuts it down, and one that lands on him drives him to a knee, takes a sixteenth of his life and makes every blow bite double. There are four ways to put him there: cut the one over him; stand in so that he gaffs the one over his own head; rob the gaff (cut the hooked ham while the chain stands taut); and, berserk, lead his jointing under one, so that both cleavers shear it. The rail is wound down fresh when he goes berserk and eight seconds after the last ham falls. A man cannot walk through him and he does not hurt by touch. A blow out of turn only opens his hide (a third, no flash), and three of them bring the barge: a crouch under a crimson rim, then two strides, berserk a charge the length of the larder; a slide goes under it. The hook is lobbed over and raked back along the floor; berserk the chop is the jointing, three striding chops, the last turning on him. He stands behind the house's guard until its special is down. hone2 to paint (berserk his guard has no pose). Bots at depth 7 (base hp 800, atk 14): the masher dies in 14 to 15 s with him at 64 to 69%; the one-in-three misreader dies twice (him at 31% and 17%) and wins once with 26 of 109 left; the skilled bot wins in 53 to 85 s, never under 53 of 109, with 33 to 53% of its damage on the knee. |
| chapel | The Hollow Abbess | crozier sweep, fan of votive flames, plunge from the vault; mask falls, bell toll rings with gaps, glass falls | DONE. (fight pass) Kindling is the way to kill her. A votive flame from her fan that meets his blade rides it, burning in front of him, for five and a half seconds. The next blow he lands with it sets the empty habit alight: she sinks and thrashes wide open until she wrings it out, then her hem smokes for five seconds (no catch, no fan). Only her own flame kindles her; a blade of fire only holds a caught flame longer. Hollow, she bows for the toll until the bell hangs at his head: strike it then and the note is spoiled and she hangs helpless (a flame on the blade dies on the bronze). She does not hurt by touch, and a man cannot walk through her. A blow on the empty cloth bites a third (no flash), the mask or bell half as much again, and alight or reeling the cloth bites in full. Sweep and wring share a held wind-up and the crimson rim, but each has its own sign at his height: dust and bright chips along the floor for the sweep (jump), a draught round her at his chest for the wring (crouch). She fans only from inside 180 px, and her plunge shadow is as wide as the blow. The toll's rings are a fixed stand-then-jump: the first opens round him, the second sends a mote at his knees and opens over it. The motes are still the old 9 px art, streaked and slowed. She waits behind the house's guard (pose pray) until its special is down. Bots at depth 8 (base hp 480, atk 14): the masher dies in 12.5 to 13.6 s with her at 84 to 88%; the one-in-three misreader dies twice (her at 33% and 19%) and wins once with 26 of 116 left; the skilled bot wins in 53 to 89 s, never under 57 of 116, with 51 to 60% of its damage laid on the burn. With a weaker sword of fire it wins in 63 to 95 s, its lowest 35 of 116, kindling her only with her own flames. |
| stacks | The Last Archivist | fan of razor leaves, quill dive or charge, shelf-fall; ring of leaves round him, runes written on the air | DONE. (fight pass) The hush is the way to kill him, and a leap is what breaks it. He lays the quill in the shut Ledger, raises a finger to his lips, turns his lamp down and hangs a leap over the boards, listening (the dust under him stirs). Every noise (a swing that misses him, a landing, a dash or a slide) sends a ring out from it, and a ledger flies off his back and drops on the spot; a walking step is silent. Before the Ledger is torn, three noises bring the shelves down at once. Walk in under him and strike him from a leap and he starts out of the air into a heap on the boards, groping for his spectacles, open a long while. Only Straker's own blade swung off the boards does it: a spell, a thrown thing, a familiar, an art or a blow from the boards only turns his leaves. Once startled he hears a jump leave the boards too. Aloft a blow bites a third (no flash), and he does not hurt by touch. Under him is not safe: the full stop stops over a man who stays there, glints and inks all the boards it will cover, then drives the nib straight down; if it misses it rests a move, and it drifts a stride off a shelf wall before it comes. The dive inks its fixed line before he goes. Torn, his ring of leaves is cut by a blade and grows back; in the hush the whole ring answers a noise. The erasure is five runes. He waits behind the house's guard (pose lanceEnd) until its special is down. Bots at depth 9 (base hp 720, atk 12): the masher dies in 13 to 15 s with him at 80 to 83% (11 s pinned at either wall); the one-in-three misreader dies once (him at 1%) and wins twice with 21 and 8 of 123 left; the skilled bot wins in 66 to 75 s, never under 67 of 123, with four startles a fight, all from leaps, and 39 to 41% of its damage on the heap. |
| lab | The Homunculus Choir | walking cucurbit: ring of sound, burning spit and puddles, stamp; cracks, leaks, pillars of sound | DONE. (fight pass) The discord is the way to kill it. A blow on a brass leg does no harm but rings it for a few seconds; set all three ringing at once (the third reached under the belly, past the coals) and the song is drowned: it slumps low with the three senseless and the glass in a standing man's reach, and only then does a blade bite in full. Cracked, a pillar of its own chorus baited up under its belly does the same, and after a rouse the brass is sung still for five seconds (a dull clank, a grey NO). It does not hurt by touch. While the three sing, a blade only skates (a fifth, a grey number, no flash, never the last of its life), and braced on the foot it has just set it is struck square (half). The stamp follows him, stops on the crimson rim, hangs and falls where it stopped; each blow of his own blade skating on the glass brings the next one sooner, so a man who stands and hacks is stamped. A song's notes arrive a beat apart, a note that lands carries the rest of its song past him, and it sings at nobody nearer than 140 px (it backs off first and spits if he follows). It waits behind the house's guard (pose recover) until its special is down. Bots at depth 10 (base hp 440, atk 12): the masher dies in 18.7 s with it at 76% (17.9 to 19.1 s and 70 to 76% over six seeds of the version before the last two fixes); the one-in-three misreader dies once with it at its last hit point and wins twice with 71 and 28 of 130 left; the skilled bot wins in 55 to 105 s, never under 35 of 130, with five discords a fight carrying 65 to 72% of its damage. Songs stay few against a man working the legs. |
| aqueduct | The Sluice Leviathan | breach over the piers, spit and bite, tail slap; the water rises, a sweeping jet | DONE. (fight pass) Beach it. The Leviathan lives in the channel under the piers, and its hide turns a blade everywhere (a third, a grey figure, no flash) except where it lies beached on stone (half again) or its iron jaw is shut fast in a pier's edge. The breach is the spine: the water boils, and a ring as wide as its head lies where it will come down, the boil mirrored over where he stands, so each step he takes moves it two. He steers it onto stone (a pier, or only the quays once the sluices burst at half its life and the piers go under), and the head arcs over him and comes down on it, beached, until the tail rises over that stone and slaps it. Around that come gouts a blade knocks down, a bite that sticks only on stone, the tail slap (which reaches over a quay to the door steps and the doorway floor, and comes in place of the breach for a man standing past the quays), the snap for a man who stays in its water, and in the flood a low jet to jump. A man knocked into the side of a pier or quay is put back into the open water, and on its open windows a hammer is not turned. At 844 x 390 the careless masher drowns to the snap in 16.5 to 19.5 s; a masher parked on a door step dies in 15 to 16 s, and one on the doorway floor in 20 to 22 s. The misreader dies in two fights of six and wins four with 19 to 43 of 137 life at its lowest. The skilled bot wins all six in 49 to 87 s, never under 53 of 137, with 85 to 98% of its damage on the beached head and 22 of 27 beaches steered. With a familiar it wins in 53 to 77 s; with a spear it wins two of three in 70 to 82 s, and with a hammer two of three in 85 to 112 s (each falls once, to 8 to 20 of 137 at its lowest: the hammer mostly to gouts its slow swing cannot cut, the spear to bites and the guard's volley). Known limit: those losses are the bot's sword-timed handling, not the numbers, since per beach the spear deals 722, the hammer 581, a familiar 832 and the sword about 708. No run leaves him wedged; the knock-back that can push him into a wall is a shared fault in src/player.js, answered here only inside this fight. |
| ossuary | The Bone Colossus | fists slam the galleries, a raking hand, bone-splinter breath; calls the pit's dead | DONE. (fight pass) The break. Bone is hard: the skull aloft and a fist take a third of a blow (a grey number, no flash), a slash or thrust is halved, crush and heavy are not raised, and it is immune to dark (a dark blow does nothing and breaks nothing). A fist that missed him and lies where it fell breaks under three blows of his own swung blade before it lifts (two heavy ones; a spell, a thrown blade or a familiar only chips it). The arm comes apart, the Colossus falls forward into its heap, and its skull lies in a standing man's reach, where his own blows bite in full, until the other hand plants and heaves it up. Risen at half its life, it leans on the other arm when one breaks and falls only when both are broken together (the second fist is the chance); out past its arms' reach, the slam and the rake become the dead under him. At 844 x 390 the careless masher dies in about 19 s, and in 25 to 26 s when pinned at a wall. The misreader dies in two fights of six and wins four with 10 to 31 of 144 life left at its lowest. The skilled bot wins in 51 to 62 s, never under 101 of 144, with every break made on purpose and 89 to 90% of its damage on the fallen skull; with a great hammer it wins in 46 to 49 s, and with a familiar in 49 s. |
| armoury | The Twin Castellans | elder: greatsword cleave and reap; younger: shield, long lunge; javelins, the wheel | DONE. (fight pass) The crossing is the way to kill them. Two knights share one life and take him between them, the farther one walking round past him so that a blade comes from each side, one at a time. A blade that begins with Straker between them and does not meet him runs on into the other brother. It takes 3% of their one life, and the one struck kneels for near two seconds with the ash running out of the wound. On his knee, Straker's own swung blade, his familiar's blow and his spell bite in full. Standing plate takes a third of his blade (a grey figure, a clank, no flash) and a sixth of a familiar's blow or a spell; a burn always takes a sixth, and a thrown or shot weapon a third even on the knee. Before the kneeler rises, his plate grinds, dust lifts off his knee and the embers rekindle in his visor. The ways to a crossing are these. In the pincer, embers run along the floor from both and meet at his feet before both blades come; he jumps, and both brothers kneel. The Younger's lunge can be jumped into the Elder. At half their life come the Elder's wheel (back turned, blade at head height, dust turning at his feet; stoop under it) and the Younger's javelin, which comes down in the Elder on a man who stood at his side and stepped away late. The crossing that would leave them at their last ember brings both down, and only his own swung blade takes that last point. A man up on a gallery gets the Elder's cleave, and the Younger walks within 300 px of him, heaves a javelin off the rack and lobs it high to come down on him from above, then a second while he stays up there. In the second half the Younger stands off and throws every other turn, while the Elder waits on the throw. Neither hurts by touch. The house's guard locks their shields only while both stand at rest, never while a javelin flies or the embers run, nor soon after a kneel or a spent blade. Bots at depth 13 (base hp 540, atk 14; their life 4752 at the armoury), at 844 x 390: the careless masher dies in 22 to 26 s with them at 84 to 86%; mashers parked on the lowest gallery die in 21.7 to 29.3 s with them at 83 to 96% (they bat down a third of the javelins); a hopper that jumps nonstop between them and reads nothing dies in 23 to 25 s, with two chance crossings in three fights; the one-in-three misreader dies in five fights of six with them at 13 to 34% and wins once with 2 of 151 left; the skilled bot wins all six in 59 to 75 s, never under 75 of 151, with 12 to 14 crossings a fight, every one meant, and 74 to 89% of its damage on a kneeler; with a great hammer it wins in 45 and 52 s and dies once at 65 s with them at their last point, with no lapses, caught by four lunges while answering (a heavy swing's timing is the bot's limit there); with a familiar it wins in 53.9 and 54.7 s, and in 51.5 s on the third seed only with a rule to come down off a gallery (the plain bot took 84.9 s there, 17.6 s of it stranded up high). |
| conservatory | Mother Nettle | rooted: low and high vine lash, root spikes, seed volley that walks; the bramble overgrows the floor | |
| menagerie | The Chimera | pounce, fan of fire, viper strike behind; charge into the wall, fire sweep | |
| mirrors | The Reflection | mirrors his moves; lunge, shards, bursts out of a lit mirror; two glasses, plunge | |
| foundry | The Forge Tyrant | hammer slam with fire ripple, knee sweep, ember belch, molten pits; floor vents wake | |
| clock | The Pendulum Knight | low arc, the drop, escapement steps, rolling gears; the great pendulums swing through the hall | |
| observatory | The Starless Seer | comets on marks, a sighted beam, ice moons flung; eclipse that draws him in | |
| ramparts | The Rampart Wyvern | stoop on a mark, breath on the stones, stamp and tail; hoardings burn, rain of fire | |
| oubliette | The Gaoler | lantern flail in the dark, a hook that drags him in, falling cages; smashed lantern, furnace belch | |
| keep | The Three Heralds | clarion rings, banner charge, halberd sweep; then the Seneschal: rod, shade step, edict glyphs, toll | |
| spire | Velscour | rift thrust, pillars, black glass, the cut; the Unbound: fists, sweeping hand, walking gaze, burning hall | DONE. The black glass stands. What he makes of black glass stays in the hall and is turned on him. A lance that misses stands as a spike, and the giant's fist tears up a crown. The hero cannot break it; Velscour's own blows do, and pay. The Lord's thrust lodges in it, and his own pillar under it staggers him. The giant's fist is pinned beside it, his raking hand splits on it, and his gaze is thrown back into his own eyes. Caught so, every blow on him counts double. The Lord's hanging cloak turns the blade; he is open only when he is spent, lodged or staggered. With a quarter of his life gone he unbinds into a giant of black glass, and with a quarter left the hall burns. At the end he falls out of the giant, plants his sword in the dais and goes to ash round it. He measures himself by the hero's level (to the level a hero arrives with) and stands back a breath after every blow that lands. |
| cinder | The Burnt Chandler | flung tallow, ladle smash, flaring candles; the tallow slides off, drips, fire along the floor | |
| rookeries | The Plague Rook | crook sweep, flock of diving rooks, stilt stride; coat torn off, the rooks hunt on their own | |
| chainmarket | The Chain Duke | chain lash with a sweet spot, hurled hook, fists drop the gibbet cages; a cage on his chain | |
| wharf | The Slough Hermit | claw thrust, slam, grab onto the planking; the hull splits off, thrown planks | |
| tanners | The Lantern Provost | bill chop, reap, hook off the landing, lime tipped from the loft; drenched in woad, the rush | |
| boneyards | The Row Warden | spade chop that breaks headstones, flung clods, lantern calls hands and the dead; leaping chop | |
| barracks | General Varkoth | curfew lanterns that mark him for the watch, halberd chop and thrust; plants the standard, rallied | |
| magesrise | The Wardwright | seals, a volley of ward-stones, the lattice of beams, repulse; unmasked: the Eye | |
| dukesrow | Duke Ormolu | topiary shears snip, whistled topiary hounds, flung ducats; the shears wrenched apart, double cut, lunge | |
| approach | The Gate Captain | tower shield, cleave, bash, charge through pavises, bolt volleys; shield breaks, leaping cleave, the gate's teeth | |

When a boss is merged, fill in its last column.

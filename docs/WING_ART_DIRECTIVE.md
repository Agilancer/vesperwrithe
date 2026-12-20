# Directive: paint the art libraries of the last four castle wings of Vesperwrithe

This one file is everything you need: the directive (Part 1, which overrides anything older below it), then every standing
brief, copied whole (Part 2), then the four wings' own briefs (Part 3). Read all of it before you write a line.

---------------------------------------------------------------------------------------------------------------------------
## PART 1 — THE DIRECTIVE

### 1.1 The job
Vesperwrithe is a 2D pixel-art action RPG in plain browser JavaScript: ES modules, no build step, no dependencies. Its art is
not drawn in an editor. It is PAINTED IN CODE: each piece is a JavaScript function that sets pixels with maths (shapes,
ramps, light, texture), and a bake writes the PNGs. You work directly in the repository, the same way the earlier builders
did.

Four castle wings still have no art library. Build all four, in this order:

| order | wing (key) | name | tier | pieces | code: surfaces / ledges / bgobj | brief |
|---|---|---|---|---|---|---|
| 1 | `observatory` | the Frozen Observatory | M | 170 | `ob_` / `obp_` / `obb_` | Part 3.1 |
| 2 | `ramparts` | the Outer Ramparts | M | 170 | `rp_` / `rpp_` / `rpb_` | Part 3.2 |
| 3 | `clock` | the Clockwork Tower | L | 190 | `ck_` / `ckp_` / `ckb_` | Part 3.3 |
| 4 | `spire` | the Throne Spire | L | 190 | `sp_` / `spp_` / `spb_` | Part 3.4 |

The other prefixes are the same in every wing: `par_` (parallax), `sf_` (floor scenery), `sw_` / `sc_` / `sx_` (wall /
ceiling / front scenery), `lg_` (large), `ex_` (extras).

Each wing's skeleton is already in the repo at `tools/art/<wing>/`:
- `index.mjs` sets `GROUPS`, the counts;
- one module per group collects your part files automatically.

The folders hold no pieces yet. Earlier notes call the Observatory part-built: ignore that, it starts empty.

### 1.2 The quality bar
The finished castle-wing libraries are the minimum. Your pieces must not look lesser beside them.
- **The newest:** `tools/art/foundry/` and `tools/art/mirrors/`.
- **The benchmarks:** `tools/art/cloister/` and `tools/art/cinder/`.

Before your first piece of each group:
- render the benchmark sheet: `node tools/art/arealib/sheet.mjs foundry <group> <scratch dir>`;
- look at the PNG;
- read one benchmark kit file and one part file of that group for technique.

Follow `docs/briefs/env-art-directive.md` (Part 2.6) as you paint: the eight passes, three scales in every fill, and the
rest. Primitive geometry only blocks a piece in; then redraw it until it looks illustrated.

### 1.3 How to work: one wing at a time, five roles in turn
The earlier run split each wing among five builders: SURF, PAR, FLOOR, WALL and LARGE (see the table at the end of Part 2.3).
You play all five, one after another, in the order SURF → PAR → FLOOR → WALL → LARGE.
- **Keep each role's file ownership and key prefixes**, so the group modules find your files.
- **One part file holds 8 to 12 pieces.**
  - Name it `_<group>_<letter>.mjs`: `_surfaces_a.mjs`, `_plats_a.mjs`, and so on.
  - The FLOOR role writes `_scenery_a..d.mjs`; the WALL role writes `_scenery_w..z.mjs`.
  - Each file is `export const ITEMS = [ ... ]`.
- **Helpers go in kit files** named `_<group>_kit.mjs` (the WALL role uses `_scenery_kit2.mjs`). Any file name containing `kit` is skipped by the collector.
- **Never edit** `index.mjs` or the group modules.
- **Write each part file to disk as soon as it passes**, so a crash loses little.
- **Before each part file, put its ROSTER in a comment at its top:** one line per piece giving key, title, size and what it is and why.
- **Keep scratch pictures outside the repo**, e.g. `/tmp/wing-art/<wing>/`.

### 1.4 The checks, per part file and per group
- `node tools/art/arealib/check.mjs <wing> <group>`: **0 problems and 0 scale flags** for your items. The "want N" count is met only when the group is complete.
- `node tools/art/arealib/islands.mjs <wing>`: **0**. It lays every ledge from its cut frames at runs of 1 to 7, as the game does, and finds art floating free.
- `node tools/art/arealib/sheet.mjs <wing> <group> <scratch> [first [count]]`: draws Straker at true size beside every piece, with a ruler. Use `ZOOM=2` (with `TAG=_2x`) for bgobj and `ZOOM=3` for scenery and extras.
- `node tools/art/arealib/mock.mjs <wing> <scratch> 1,2,3,4 2`: the pieces composed into rooms.
- `node tools/art/arealib/cross.mjs <wing> surfaces <scratch>` (and `parallax`): your pieces beside every other area's. A near-copy of another area's look fails.
- `node tools/art/arealib/review.mjs pack <wing> <dir>`: a whole review round in one folder (5 x 5 tiling at 1x with greyscale, parallax pans, value checks against the yardsticks, mocks).
- **Look at every PNG you render.** Judging by numbers alone is how the earlier libraries failed. If your environment cannot show you images, say so in your report. Do not claim a look you did not take.

### 1.5 The review: two critics, at most three rounds
When a wing's 170 or 190 pieces are complete, review them as the two critics of `docs/briefs/area-art-critics.md` (Part 2.5):
- **Critic A:** environments and depth;
- **Critic B:** props, platforms and readability.

How to run the rounds:
- **Who reviews:** if you can run separate review-only agents, use one per critic. Otherwise do each critic as its own pass, from the review pack, judging piece by piece against the rubric with numbers.
- **Format:** write each critic's answer in the format that file gives (VERDICT, SCALE, SENSE, FIX NOW, NEXT ITERATION, PRAISE).
- **Rounds:** fix everything under FIX NOW, then re-review only what changed. Three rounds at most.
- **After round three:** whatever is left goes, honestly, into the wing's `docs/<WING>_ART.md`.

### 1.6 Finishing a wing
1. Run `node tools/art/arealib/bake.mjs <wing>`. It writes `assets/<wing>/<group>/<key>.png` and `assets/<wing>/manifest.json`, and adds the wing to `assets/libraries.json`.
2. Run `node tools/art/arealib/catalog.mjs <wing>`. It writes `docs/<WING>_CATALOG.md`.
3. Write `docs/<WING>_ART.md` the way `docs/FOUNDRY_ART.md` is written:
   - what the wing is and what it is built of, with the counts;
   - the rules the library keeps;
   - how to use its pieces;
   - what the critics left, honestly.
4. Add the wing's row to `docs/briefs/art-signatures.md`: what it is made of, the surface families it owns, its motif.
5. Mark the wing done in `docs/briefs/area-art-status.md`.
6. Keep every image under 2048 px on a side.
7. Check that `git status` shows nothing outside these paths:
   - `tools/art/<wing>/`
   - `assets/<wing>/`
   - `assets/libraries.json`
   - the docs named above
8. Commit, then go on to the next wing.

### 1.7 Git
- **Branch:** start a branch off the latest `main`: `codex/wing-art-libraries`.
- **Commits:** commit each wing when it is finished. Smaller commits inside a wing are fine.
  - Write messages in plain words: what was painted and what was left.
  - Never commit scratch pictures.
- **Push and pull request:** push the branch and open ONE pull request to `main` when all four wings are done. If you stop early, open it with the wings you finished, and say which.
  - **Do not merge it.** The owner hands it to another reviewer for a last look before it merges.
- Never force-push and never rewrite history.

### 1.8 Never touch
Change nothing outside your wing's folder and the files of 1.6. In particular, never touch:
- `src/`, which includes `src/roomedits.js`;
- other areas' folders, in `tools/art/` or `assets/`;
- these shared painter and tool files:
  - `tools/art/arealib/`
  - `tools/art/palette.mjs`
  - `tools/art/px.mjs`
  - `tools/art/env.mjs`
  - `tools/art/tiles.mjs`
  - `tools/art/plats.mjs`
  - `tools/art/door.mjs`
  - `tools/art/deco/*`
- `tools/bake.mjs`, and do not run it: it re-bakes the whole game;
- `CLAUDE.md`, `docs/HANDOFF.md`, `docs/ART_BIBLE.md` and the briefs.

The two exceptions to the last point are the signatures row and the status line of 1.6.

If a shared tool seems wrong, do not fix it. Write it down in your report.

### 1.9 Not your job
The libraries are NOT wired into the game. Laying the wings' rooms out with them comes after, by hand, in a separate task. So:
- touch no rooms and no area files under `src/areas/`;
- touch no foes and no bosses.

Do not draw the bosses named in the briefs.

### 1.10 Where Part 2 is out of date (this part wins)
Part 2.3 (the run's brief) was written for builders working under a lead. Read it with these changes:
- Its scratch path (`/tmp/claude-0/s/403359671781/...`) is gone. Use your own scratch dir outside the repo.
- "No `git`" and "Do not run `bake.mjs`" applied to the builders. You are builder and lead at once: follow 1.6 and 1.7.
- "The lead has written the skeleton" is still true. The skeleton is there.
- The Phobos district rules near its end are for the city. Your four wings follow its **Castle Velscour wings** rules:
  - 8 px courses wherever the wall is masonry;
  - halls 288 to 336 px high;
  - light from the upper right;
  - the bell device, carried tastefully.

### 1.11 Your final report (under 600 words)
- **Per wing:** the files you wrote; the keys per group; the last `check.mjs` line of each group; the `islands.mjs` result.
- **Review:** each critic's verdict per round, and what is left.
- **Honest weak spots:** your weakest keys and your deliberate scale exceptions.
- **Paths:** the path of each wing's review pack, so the reviewer after you can look.
- **Shared tools:** anything that seemed wrong in one, untouched.

---------------------------------------------------------------------------------------------------------------------------
## PART 2 — THE STANDING BRIEFS (copied whole from the repo; Part 1 wins where they disagree)


### 2.1 — The project's art rules, from CLAUDE.md (the parts that bear on art)

Vesperwrithe is a 2D pixel-art action RPG in plain browser JavaScript (ES modules, no build step, no dependencies); it must keep running on phones.

- **Art is baked, never hand-edited.** Change the painters in `tools/art/` and run `node tools/bake.mjs`;
  commit the regenerated `assets/`. Follow `docs/ART_BIBLE.md` (master ramps only, one light, no rotated or
  scaled bitmaps, no single-pixel noise).
- Room layers are cut into strips at most 1024 px wide. Keep any single image under 2048 px on a side.
- Every built doorway holds a door (`src/doorkinds.js` says which kind; `src/doors.js` swings it; pictures painted by
  `tools/art/door.mjs`). SHUT, a door is only ever its edge: a flat 2D side view. It becomes a 3D slab (three.js)
  only while it swings, and it swings only when he WALKS INTO it (never when he just faces it); it then stands open while he stays by it, and shuts when he walks back away from it or once he is through.
  It hangs on the room-side face of its post, hinged on the wall at the BACK of the doorway, and opens into the room
  toward him (its free edge swings out at him), never covering its own jamb; no door swings away into its passage. Generated rooms
  get their doors by themselves (kind by theme, the dread door before a boss); give a hand-made doorway a
  `leaf: { hinge, top, kind?, D?, frame? }` in its `r.door(...)` and leave its leaf off the room painter. Only open
  air (`bare`, `leaf: false`, the woods) has none. A new kind is a painter in `tools/art/door.mjs` plus a line in
  `KINDS`. A door stands a head over him (a generated one is 30 x 72, `GEN`; its arch, jamb, lintel and the dark way
  through are `doorSet` in `tools/art/tiles.mjs`), and the floor it opens onto is its own: no stair foot, ledge,
  candle, chest or furniture where the leaf comes to rest. `node tools/check_doors.mjs` must report 0 faults; see
  any room's doors with `node tools/door_sheets.mjs <out dir> <room id> ...`. Candle light is a per-candle patch,
  never baked into the room: use `candlePools` in `tools/art/env.mjs` for a new room's candles.
- Places must make sense: he walks THROUGH doors and gates (side-on, never past a gate painted on a wall), nothing
  hangs at head height, weapons are swung the way their kind is swung, the dead only claw up out of earth.
- The hero is Straker ("Lord Straker" where it reads naturally; Jamie is a townsman of Bellmourn): a small man bun
  at the back of the crown, buzzed undercut, dark-brown hair, stubble, a man's build (square shoulders, a flat chest,
  a coat that falls straight), a slim purple scarf at the neck. Keep him that way.
- **Flags out of doors wave** (`src/flags.js`; indoors they hang still): a flag piece of an area library needs a line in
  its `SPECS` (which pixels are cloth: fly, hang or string); a painter that bakes a flag or banner out of doors into a room
  or a tileset picture leaves its cloth out while `CLOTH.bare` is set (`tools/art/cloth.mjs`), and the bake cuts it out
  (`checkCloth` stops the bake if anything else in the picture moved). How a cloth swings is `src/wave.js`: a banner about
  a lean downwind, its hem never plumb for long (a px every frame, crossing zero), its top fifth still; rows painted with a
  device shift as one; an edge that meets a staff stays put. A banner's fold is its broad colour's next step DOWN its
  master ramp (`GROUP.name` in `assets/art.json`; a cloth off the ramps uses its own family), two rows where the shift
  steps, never below its outline ink, with a lit row a step up only where the painting has that tone. A cloth of ONE broad
  tone (and a room baked whole) folds once a frame at most: the lowest step clear of the tails and of a device's rows, a
  crease 2 px in from each edge, thinned to one row over its last 3 px to leeward, no lit row, under 8% of the cloth (a
  bevel on every step reads as a stack of boxes). Pleated cloth gets no fold, its steps break on the pleats' shadow
  instead; never shade devices, rims or outlines. No frame may equal the one before it or hang as painted twice running:
  `node tools/check_flags.mjs` (and the bake) must pass, and the game warns in the console for a strip that breaks it. Film them with `node tools/flag_sheets.mjs <out dir> all` (or room ids;
  `pieces` for every library piece): each flag's frames at x3 and x1, its play, and its shifts frame by frame.


### 2.2 — The art bible: the law (docs/ART_BIBLE.md)

#### Vesperwrithe art bible

What the research said, and the rules every sprite and room in this game follows.

##### What was studied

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

##### Rules

1. **Master ramps only** (`tools/art/palette.mjs`). Every ramp shifts hue as it climbs: shadows towards plum
   and night blue, lights towards warm (skin, torch) or moon teal. No colour outside the ramps.
2. **One light**, upper front. Bands, not gradients: shading steps are hard-edged clusters.
3. **No single-pixel noise.** Texture is made of clusters (weathering patches, chips, courses), and dither
   is reserved for sky, glow and smears.
4. **Nothing is rotated or scaled as a bitmap.** Limbs, blades and gibs are rasterised at the angle needed;
   heads and small parts are pixelled by hand as character grids.
   The one exception is the doors (`src/doors.js`): like the polygon doors among the sprites of the PlayStation
   benchmark, each leaf is a slab turned in 3D on its hinge, and only while it turns. Shut, a door is a flat 2D
   side view (its edge); open, a flat 2D face. Its pictures are still painted from the master ramps
   (`tools/art/door.mjs`), sampled nearest at one texel to a world pixel, and lit by picking one of three baked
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
8. **Straker** has a small man bun riding at the back of the crown over a buzzed undercut, dark-brown hair scraped
   back, a heavy brow, a square stubbled jaw and a thick neck; a man's build (square shoulders, a flat chest, a coat
   buttoned to the breastbone that falls straight, no pinched waist); a long dark coat
   (deep petrol, teal only on lit crests) with a gold hem, oxblood boots and a long purple scarf.
   He is 64 px tall (a doorway is cut four tiles high for him, and its door stands a head over him: 72 px under the lintel), with the hip at 32.5: long legs under a short square trunk. The coat
   is closed to the belt and open below it, so the lead boot is seen to the knee, and its skirts widen all the way to a
   hem at the top of the boot. The moon is a hard rim along the top of the near shoulder, the edge of the lapel and the
   front of the near shin: clusters of the ramp's two lightest steps, never single pixels.
   **The coat is never still and never a bell.** It breathes at idle, streams behind the run, opens wide under him as he
   leaves the ground, billows up over the top of a jump, stands up behind his shoulders on the fall and straight over
   his head in the plunge, and is left in front of him on the backdash.
9. **The castle's device is a bell.** It is on the banners, in the glass, on the far tower and hangs cracked in
   the Grand Entrance. New areas should carry it somewhere.

##### Sources

* Sprite history of the series (attack stance, GBA outline and palette notes): https://nfgworld.com/castlevania-a-sprite-history/
* Afterimage effect internals: https://www.sotn.fun/wiki/Alucard
* Entrance sequence and art direction, developer interview: https://www.pushsquare.com/news/2012/09/feature_the_making_of_castlevania_symphony_of_the_night
* Level structure and background layering: https://www.gamedeveloper.com/design/economy-and-thematic-structure-symphony-of-the-night-s-level-design
* GBA trilogy retrospectives: https://www.denofgeek.com/games/castlevania-game-boy-advance , https://www.nintendojo.com/?p=27803
* Weapon classes and shared attack motions: https://www.siliconera.com/?p=581356 , https://castlevania.fandom.com/wiki/Swords
* Melee attack animation: https://slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks , https://www.slynyrd.com/blog/2025/5/23/pixelblog-56-top-down-character-attack-animation
* Palettes and ramps: https://slynyrd.com/blog/2018/1/10/pixelblog-1-color-palettes , https://gamedev.net/tutorials/visual-arts/color-palettes-r4964
* Castle entrances in the series: https://castlevania.fandom.com/wiki/File:Castlevania_-_NES_-_Stage_1.png


### 2.3 — The run's common brief (docs/briefs/area-art-run.md)

#### The December 2026 production run: what every builder of an area library needs

This run builds the last fifteen area libraries (six Phobos districts, nine castle wings) and tops up three early ones (Armoury,
Keep, Oubliette). One lead writes each area's identity brief (`docs/briefs/art-<area>.md`), lays the skeleton, bakes, commits and
updates the signatures; builders paint the pieces, each owning disjoint groups of one area. This file is the builders' common
brief; the area brief says what the place IS. Read, in this order:

1. `CLAUDE.md`, `docs/ART_BIBLE.md` (law), `docs/briefs/area-art-builders.md` (the contract, the Straker scale table, MAKES SENSE,
   ORIGINALITY and the **TIERED COUNTS** section), `docs/briefs/area-art-critics.md` (the rubric you are building to pass).
2. `docs/briefs/art-signatures.md`: every other area's surface families and motifs. Do not repeat any of them.
3. Your area's brief `docs/briefs/art-<area>.md`.
4. The benchmark libraries, in code and in pictures: `tools/art/cinder/` (district), `tools/art/cloister/` and `tools/art/armoury/`
   (castle), `tools/art/lab/`. Render their sheets before you start and keep them open as the bar:
   `node tools/art/arealib/sheet.mjs cinder large <scratch>` (also `scenery`, `extras`, `bgobj`, `parallax`, `surfaces`, `plats`).

##### Hard rules the checker enforces
* **Palette: only `ENV`, `ZOMBIE` and `HERO` from `tools/art/palette.mjs`.** `check.mjs` reads only those three tables; the other
  tables in that file (`PHOBOS`, `FOES_*`, `BOSSES_*`, `ARMS`, `FOLK`, ...) count as OFF-RAMP and more than 2% of them fails a piece.
  `ENV` has many ramps worth knowing: stone, hall, deep, earth, grass, leaf, bark, wood, iron, carpet, gold, sky, cloud, moon, glass,
  glassR, glassG, flame, mist, water, blood, bronze, verdigris, pool, carpetPool, wax, marble, ice, glassV, lampstone, firestone,
  fireplaster, limeH, creamH. `ZOMBIE`: flesh, rag, fleshB, shroud, hair, fleshC, gambeson, rust, helm, tabard, hose, boot, ragB,
  rot, gut, bone, dirt. `HERO`: skin, hair, buzz, stubble, coat, lining, scarf, shirt, trouser, leather, glove, steel, gold, iron,
  rust, verdigris, smear (keep the hero's own scarf violet and coat petrol OFF the scenery).
* Sizes (`check.mjs` RANGE): parallax 512 wide x 160..256; surfaces 64..256 square, seamless both ways; bgobj 100..420 x 100..360;
  scenery 8..72 wide x 8..110; extras 8..96 x 8..130; large 60..230 square-ish bounds; plats `h <= 48`, `run(3)` exactly 48 x h, no
  transparent pixel anywhere on row 0.
* Keys unique within a group; a key is the file name (lowercase, digits, underscore).

##### How the files fit (do not edit the group modules or `index.mjs`)
The lead has written `tools/art/<area>/index.mjs` (GROUPS = the tier's counts) and one module per group that **collects every part
file `_<group>_<name>.mjs` in the folder automatically** (sorted by file name; any name containing `kit` is skipped). So:
* write your pieces in part files of about 8 to 12, e.g. `_scenery_a.mjs`, `_scenery_b.mjs` (the letter ranges you own are in your
  task), each `export const ITEMS = [ ... ]` (plats too: an array of ledge kinds `{ k, title, h, chain?, run(n) }`);
* write helpers in your own kit, `_<group>_kit.mjs` (or `_<group>_kit2.mjs`); you may import other kits of THIS area read-only once
  they exist, but never rely on another builder's file being finished;
* write each part to disk as soon as it passes; a crash then loses little.
* Never touch: other areas' folders, `tools/art/arealib/`, `palette.mjs`, `px.mjs`, `deco/*`, `env.mjs`, `tiles.mjs`, `src/`, `assets/`,
  docs. No `git`. Do not run `bake.mjs`. Scratch pictures go under `/tmp/claude-0/s/403359671781/scratchpad/<area>-<your role>/`.

##### The piece contracts in one place
* parallax `{ k, title, paint() -> Img(512, 160..256) }`: seamless left-right (paint on a torus: x wraps modulo 512). About 65%
  OPAQUE architectural strips (bottom row and the top-left corner opaque: the engine uses them as back-wall bands as well as far
  layers) and 35% SILHOUETTES (alpha sky above an opaque foot, for open air). Depth by value: far things darker and cooler; a far
  doorway is never under 56 px.
* surfaces `{ k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img }` 64 (or 128 where the design needs it) square,
  seamless both ways. Walls are the back wall behind him (darker than what he touches); floors are the walked masonry seen side-on
  (a ground band: its top rows are the lit walking surface); ceilings are soffits.
* plats `{ k, title, h, chain?, run(n) -> Img(16 n, h) }`: format in the header of `tools/art/plats.mjs` (cut into l/m/a/c/r/s frames:
  the ends at x < 16 and x >= W - 16 may differ; everything between must repeat on a 16 px period with the seam on the tile line).
  Row 0 is the walking line: fully opaque, quiet, lit, readable against any wall. Something real holds every ledge up (corbels,
  brackets, posts, a beam into the wall) or it hangs on chains (`chain: true`; the engine draws the chains to the vault from x+2 and
  x+W-6). Nothing points down under a ledge (reads as spikes).
* bgobj `{ k, title, paint() -> Img }` alpha, foot at the bottom centre, 100..420 wide, up to 360 tall: monumental back-layer
  landmarks (a hall front, a tower, a great machine) drawn a step darker than touchable things.
* scenery / extras / large `{ k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img | { img, flames: [[x, y]] } }`.
  The baker crops empty rows and columns, so **never pad** a piece to set its height: a floor piece's foot is its lowest opaque row,
  a wall piece is mounted by the engine (48 px up by default), a ceil piece hangs from its top row. `flames` marks a flame's hot core
  for the engine's light patch (fire is never baked in as a glow on the surroundings). Front-layer pieces (drawn over him) at most
  40 px tall.

##### Scale, sense and the traps (the critics flag these first)
Straker: 64 px tall, ~26 wide, eye 56, shoulder 50, belt 34 to 40, raised hand 80. Tile 16. Doorway 72 x 42 inside the jambs. 1 m is
about 37 px. Use the table in `area-art-builders.md`. Wall-mounted lights put the flame 70 to 90 px over the floor. Hung things over
his path have their lowest edge at 88 or more. Every hung thing hangs from something real; every ledge is held up.
Never: a candle look-alike (a pale cylinder with a flame is a candle: the game's candles are breakable pickups); a gold or bright
red/blue dot on a walking line (pickup/hazard); blades or stakes pointing down under a ledge (spikes); a bright humanoid or skeleton
(enemy); a door leaf painted on a wall (doors come from `tools/art/door.mjs`: give FRAMES, jambs, lintels, arch heads, never a
leaf); a top-down ellipse for something round in this side-on world; a rotated or scaled bitmap; single-pixel noise; dither as
cloth or mail ("dither tarps"); fire with no fuel; water not level; grain across the plank; mirrored-twin stamping.

##### Craft (what separates the benchmark from filler)
Each piece is a real object built the way the real one is built, at its real size, lit from the UPPER RIGHT (tops +2, right faces
+1, left faces and feet -1), shaded in hard bands, with a selective tinted-dark outline (`outline()` in `tools/art/deco/_brush.mjs`;
the area brief names its outline ink). Texture is clusters: chips, stains and wear in 2 to 4 px groups placed with intent (where water
runs, where hands touch, where feet scuff). Vary silhouette, size and material inside every group. A sheet of yours set beside the
Cinder Quarter's or the Cloister's must not look lesser: if it does, redo it before you move on.

##### Work loop
1. Put your ROSTER (key, title, size, one line of what and why) in a comment at the top of your first part file.
2. Part by part: `node tools/art/arealib/check.mjs <area> <group>` must report 0 problems for your items (the "want N" count is met
   only when every builder is done: ignore that line until then); heed every SCALE flag. Then render with Straker beside each piece,
   `node tools/art/arealib/sheet.mjs <area> <group> <scratch> [first [count]]` (`ZOOM=2`, `ZOOM=3` for small things), and LOOK at the
   PNGs with the Read tool. Fix what is wrong.
3. When your groups are done: `node tools/art/arealib/mock.mjs <area> <scratch> 1,2,3,4 2` and look at your pieces in rooms.
4. Self-critique as both critics (scale with numbers, sense, seams, repetition, silhouette variety, light, originality), fix, then report.

##### What the critics flagged on the first area (the Wharf, round 1): check your own pieces for these before you report
* **A small lone flame 20 to 40 px over the floor is a candle** (the game's breakable candle burns at 33). Lanterns on props sit
  70+ over the floor, or are unlit (dark glass, no `flames`).
* **A box with a lid band and a centre lock on the floor is the game's openable chest** (`chest_0`, 28 x 20). Draw chests open,
  canted, strapped, or not at all.
* **Net, mesh, lattice and cloth are never checker dither or single-pixel speckle.** Net is an open diamond lattice: 1 px twine,
  2 px knots, 4 to 8 px pitch, front twine lit, back twine dark, sagging in swags to a foot-rope.
* **Anything pointing down under a ledge or a lit rail reads as teeth or spikes**: bolt heads flush, lower edges straight.
* **Hanging bunches with a knot "head" and two weights read as hanged figures.** Taper hung things to one tail.
* **A ledge's row 0 must contrast with a wall of the same material**: a cool sheen or a lit bevel on row 0, a dark lip under it.
* **The brightest thing in a room is never a prop**: near-white boards, cream crates and pale soffits outshine Straker. Keep
  pale materials at most one step under the top of their ramp; the top value only on edges.
* **Life-size texture**: shells, pebbles and nails at real size (a mussel 4 to 6 px), not three times life; clusters of 2 to 4 px,
  never rows of dashes (they read as text) nor isolated 1 px dots.
* **Every other area's look is taken.** Before reporting, run `node tools/art/arealib/cross.mjs <area> surfaces <scratch>` (and
  `parallax`) and compare honestly: level tarred boards (Cinder, Rookeries), ringed log ends (Woods), braced timber framing
  (Barracks), waterwheels, lock gates and sluice walls (Aqueduct), plain ashlar grids. A near-copy is the critics' first fix.
* **One landmark, one design**: when a strip and a bgobj show the same thing (a great wheel, a tower), they share its construction.
* **Shared stamps**: a base block reused under many pieces reads as one stamp; vary it per piece.
* **No platformer clichés**: grass-topped dirt with hanging roots, a round end-grain disc on every beam, a pale light column from nothing.

##### And on the second (Tanners' Steps, round 1)
* **`ENV.carpet` 0..2 is almost the blood ramp.** Dyes, stains, cloth and runs in it read as blood or raw meat, above all a crimson
  streak out of a dark hole (a wound) or red drops near the floor. Use `ENV.carpetPool` 1..3 for madder and wine; nothing red within
  12 px of the walking line.
* **Liquid lies level**: a surface 1..2 px under the rim with one cool sheen row; never lobes hanging over a lip, never a peaked line.
* **Shapes that read as something else**: a round-headed slab with writing is a headstone; a hide over a beam with a hump and an
  overhang is a standing animal; a pale pelt hung by a point with splayed limbs is a hanged figure; a cog with teeth is a saw blade.
* **A piece never carries its own patch of wall** behind it: it is pasted onto whatever wall the room has.
* **A ledge is held at the wall or on chains**: posts that stop in the air, louvres with no brackets and joist ends drawn as legs fail.

##### And on the third (Tanners' and the Approach, round 1, the environment critic)
* **One moon, one castle.** A 512 px strip repeats, and layers stack: a moon in every strip shows two moons on screen. Paint the moon
  in the farthest sky strip only (two strips at most) and Velscour's silhouette in far layers only, one design; near strips have neither.
* **Taken stonework**: slate-blue coursed or drafted ashlar is the Barbican's; red stretcher-bond brick vaults the Undercroft's; pale
  lime-wash chipped at the plinth with peeling holes the Barracks' and Bellmourn's. Build each district's own masonry.
* **One drawing, one surface.** One fill (a Voronoi at another cell size, the same course over the same rubble, a recolour) under
  three keys fails all three; give each its own construction (what it is made of, how it is laid).
* **Read what the game shows**: a floor shows its top 32 px, a ceiling its bottom 32 rows; design that band first. A back wall's mean
  stays under the floors' lit tops. One motif per 256 px of wall height (no ladder of copings, no grid of banners or shields).
* **No 3/4 views in the city**: roofs are a flat gable end in one value with a verge, or an eave band; never a pyramid split light
  and dark. A drum tower bands its value across the width and narrows its blocks toward both edges.
* **Arches**: opaque voussoirs with radial joints, an impost at the springing, cells cut at the extrados (never a ring painted over
  the walling, never a 1 px line).
* **Stains have causes**: rust under iron, streaks under copings, damp at the foot; never an even speckle on every block, never a
  uniform 1 px hatch (it reads as a filter, wicker or rain).
* **Stairs and doors make sense**: a flight never runs into a pier or ends at an unbroken rail; a hut sits on its plinth, not 2 px
  over it. A bgobj's brightest tenth stays under Straker's lit parts (about 90).

##### And on the fourth (the Bone Yards, round 1, both critics)
* **The brightness yardstick**: Straker's mean is 57, his p90 97. A prop or ledge body keeps its mean at 80 or under and its p90
  at 130 or under, the top value only on lit top edges. Pale freestone, chalk, marble, lime and bone are the usual offenders.
* **No skulls as ornament in the city**: skull and crossbones reads as a poison sign and is the Ossuary's; shelves of skulls are the
  Ossuary's too. No legible lettering anywhere (it reads as text): inscriptions are worn strokes.
* **Ledges**: a single-tile frame is flat-bottomed (no point or stem); over a dark wall, row 0 needs a 2 px lit bevel and a 1 px dark
  lip under it; brace and arch feet land on a corbel or post, never in the air.
* **Things fit him**: a door frame clears 42 wide and springs at 72 or more; a bench seat is 17..18 and a stool at the knee 18..20;
  a sentry box is 74 clear inside; a coffin is about 70 x 22.
* **One wind per district**: smoke, banners and branches lean the same way in every strip and bgobj. Smoke widens and breaks into
  puffs; dither only in its thin tail.
* **Wrapping strips**: every repeat pitch (merlons, arcade bays) divides 512; far strips are darker and finer than near ones.
* **More taken looks**: chequer flint (Bellmourn), herringbone (Armoury, Bellmourn nogging, Cloister), red-brick ovens (Cinder,
  Undercroft), voussoir rings with black voids (Aqueduct).

##### And on the fifth (Mages' Rise and Dukes' Row)
* **Ledges are laid from their frames, not from `run(n)`**: the game cuts `run(5)` into l, m, c, a, r (16 px each) and lays runs
  from them, so anything of a leg, knee, arch tail, glow or outline that reaches into m (x 16..31) or a (x 48..63) floats under
  the ledge in some run. Keep everything special in x < 16, 32..47 and ≥ 64 (outlines too). Run `node tools/art/arealib/islands.mjs
  <area>` (it must report 0) and look at `layPlat(cutPlat(kd), n)` for n = 1..7: nothing may float or stop half-drawn.
* **A hanging ledge says so**: pass `{ chain: true }`, or it is laid as a held ledge and floats.
* **Back walls stay under the floors**: every wall's mean at 65 or under and its p90 at 110 or under; a painted sky or trompe view
  is dimmed like a wall (and never puts a moon on it).
* **Nothing coin-like under his feet**: gilt dots, discs or masks in a floor's top rows or a ledge's top rows read as pickups.

##### Final report (under 350 words)
Files you wrote; key list per group; weakest keys, honestly; deliberate scale exceptions; the last `check.mjs` line per group.

##### Phobos districts (wharf, tanners, approach, boneyards, magesrise, dukesrow): the city rules
Learned on the Barbican, Chainmarket, Cinder Quarter, Rookeries and Barracks (their briefs hold the long form: `docs/briefs/art-cinder.md`, RULES):
* Everything is a FLAT SIDE-ON FACADE seen square, like a stage flat: no 3/4 views, no visible side walls, no roof planes (a roof is
  an eave band, a flat gable end or a sawtooth of flat triangles), no top-down yards, no sloped lanes drawn in perspective.
* A doorway is a frame round a dark (or dimly lit) opening 72 tall x 42 wide inside the jambs, head at 80 to 84; never a painted leaf.
  Stoop steps stand OUTSIDE the jambs; nothing (sill, trough, plinth, barrel) across an opening. Windows 22..28 wide x 30..38 tall,
  sill 38..46 over the storey floor; a ground storey 88 to 96, an upper storey 80 to 88.
* Nothing at head height over his path: clear air 0..80 over the walking line; every sign, lamp, hoist, awning has its lowest edge
  at 88 or more and hangs from something real.
* Light: the MOON, upper right, cold; warmth only in small lit panes, lanterns and fires (kept dim, flagged with `flames` where a flame
  burns). Livery colours appear on cloth (banners, awnings, sashes), never as bright dots on a walking line.
* Ordinary things (houses, doors, carts, stalls) are scaled to Straker; only landmarks (a sluice wheel, a tower, a cliff) may be huge.
* The city's people are foes: draw no people. The dead only claw up out of earth.

##### Castle Velscour wings (ossuary, conservatory, menagerie, mirrors, foundry, observatory, ramparts, clock, spire)
* Interiors of one castle: the back wall reads in **8 px courses** wherever it is masonry (he is eight courses tall); halls are 288
  to 336 px high, so the tall pieces (bgobj, columns, parallax) have room. Light from the UPPER RIGHT (a window, the moon, a lamp).
* **The castle's device is a bell** (ART_BIBLE rule 9): carry it tastefully somewhere in every wing (a bell boss, a clapper, a
  bell-shaped finial, a bell in a frame, a bell on a banner), never on everything.
* Each wing already has a few generated props in `tools/art/deco/<area>.mjs` (listed in the area brief): do not redraw them; build
  the library's own, better and different.

##### The five builder roles of a new area (each owns disjoint files in `tools/art/<area>/`)
Counts by tier S / M / L. Every role first renders and studies the benchmark sheets of its groups (`cinder`, `cloister`, plus the
library named in the area brief as the one NOT to look like) and reads the matching benchmark kits and parts for technique.
| role | delivers | owns | key prefixes |
|---|---|---|---|
| SURF | surfaces 22 / 25 / 26 (walls, floors, ceilings as the area brief splits them; at most 1 stair) and plats 14 / 18 / 20 (~70% held up, ~30% `chain: true`) | `_surfaces_kit.mjs`, `_surfaces_a..e.mjs`, `_plats_kit.mjs`, `_plats_a..c.mjs` | `<area code>_`, `<area code>p_` |
| PAR | parallax 18 / 22 / 26 (~65% opaque, ~35% silhouettes) and bgobj 10 / 13 / 15 | `_parallax_kit.mjs`, `_parallax_a..e.mjs`, `_bgobj_kit.mjs`, `_bgobj_a..c.mjs` | `par_`, `<area code>b_` |
| FLOOR | floor scenery 26 / 33 / 36 (`at: 'floor'`, back layer) | `_scenery_kit.mjs`, `_scenery_a..d.mjs` | `sf_` |
| WALL | wall, ceiling and front scenery 22 / 27 / 29 (about half wall, a quarter ceil, a quarter front at most 40 tall) | `_scenery_kit2.mjs`, `_scenery_w..z.mjs` | `sw_`, `sc_`, `sx_` |
| LARGE | large 7 / 9 / 12 and extras 21 / 23 / 26 (~45% decals, ~25% trims, ~20% columns, 2..3 lights) | `_large_kit.mjs`, `_large_a..c.mjs`, `_extras_kit.mjs`, `_extras_a..d.mjs` | `lg_`, `ex_` |
Scratch: `/tmp/claude-0/s/403359671781/scratchpad/<area>-<role>/`. Sheets: surfaces/plats/parallax at the default zoom; bgobj with
`ZOOM=2 TAG=_2x`; scenery and extras with `ZOOM=3`; large at the default (2). Finish with `mock.mjs <area> <scratch> 1,2,3,4 2`.


### 2.4 — The builders' contract: scale table, MAKES SENSE, ORIGINALITY, TIERED COUNTS (docs/briefs/area-art-builders.md)

#### Builders' guide: an area's art library (tiered: 140 / 170 / 190 pieces)

You are one of several builders. Each builder owns some groups of one area's library and nothing else. You write painters in
code; the art is baked from code, never hand-edited (`CLAUDE.md`). Read first: `CLAUDE.md`, `docs/ART_BIBLE.md`,
`docs/briefs/area-art-critics.md` (the two critics who will judge your work, and their rubric: you are building to pass it),
your area's brief (`docs/briefs/art-<area>.md`), and look at the reference set that already passed one critic round, the Armoury
(`tools/art/armoury/`). Render its sheets to see the quality bar:
`node tools/art/arealib/sheet.mjs armoury scenery <your scratch dir>` (also `large`, `bgobj`, `plats`, `surfaces`, `parallax`).

##### The deliverable per area (the owner's numbers)
| group | count | module | each item |
|---|---|---|---|
| parallax | 30 | `parallax.mjs` | `{ k, title, paint() -> Img 512 wide, 160..256 tall }` seamless left-right: far/mid scrolling bands (even indoors) |
| surfaces | 30 | `surfaces.mjs` | `{ k, title, kind: 'wall'\|'floor'\|'ceiling'\|'stair', paint() -> Img 64x64 }` seamless both ways |
| plats | 30 | `plats.mjs` | `{ k, title, h, chain?, run(n) -> Img(16n, h) }` ledges the hero walks and jumps on (format: `tools/art/plats.mjs` header) |
| bgobj | 30 | `bgobj.mjs` | `{ k, title, paint() -> Img }` alpha, 100..420 wide, up to 360 tall, foot at bottom centre: monumental background objects |
| scenery | 50 | `scenery.mjs` | `{ k, title, at: 'floor'\|'wall'\|'ceil', layer?, paint() -> Img \| { img, flames: [[x,y]] } }` 8..72 px: hand-scale props |
| large | **12** (new areas; older: 5) | `large.mjs` | `{ k, title, at, layer?, paint() }` 60..230 px: the area's FIVE showpiece set pieces (the owner asked for 5, not 50): each a centrepiece you would stop and look at, furniture-scale to small structure, the most detailed and best-built things in the library |

The contract header is in `tools/art/<area>/index.mjs`. A group module exports `ITEMS` (plats: `export default () => kinds` plus
`export const chain = <ramp>` for its chains). Every `k` is unique within the group and is the file name. A "texture" group
(parallax, surfaces) must wrap: paint on a torus, or build with helpers that wrap (`armoury/_parallax_kit.mjs` `Tx`,
`armoury/_surfaces_kit.mjs`); `check.mjs` measures the seam.

##### TIERED COUNTS (the current rule for every library built from December 2026 on; it supersedes the 282-piece NEW COUNTS below)
An audit of the ten wired areas (`src/areas/*.js`, 16 rooms each on average) found that the 282-piece spec built about twice what the
rooms use: on average **143.7 of 282** pieces are placed (49.1% unused). Stair surfaces were 91.5% unused (0.5 of 5.9: `src/areakit.js`
draws open stairs itself with `ownTreads` / `stairTones`), ledges 70% unused (12.1 of 40), bgobj 71% (8.7 of 30) and extras 64% (17.1 of 48);
while floor scenery (80.3% used), ceilings (93.2%), floors (86.4%), large showpieces (57.5%, 11 of 12 in the Lab) and parallax (55.8%) carry
every room's identity. So a new library is sized by the area's tier, and the compute saved goes into craft:

| group | Tier S: small district (140) | Tier M: standard area (170) | Tier L: climax wing (190) | mix and notes |
|---|---:|---:|---:|---|
| `surfaces` | 22 | 25 | 26 | floors 7 to 8, ceilings 5 to 6, walls 10 to 12, stairs 0 to 1 (no stair sets: the engine draws treads). 128 x 128 torus only where an inlay, medallion or vein path needs it |
| `plats` | 14 | 18 | 20 | about 70% bracketed / corbelled / propped ledges and 30% chain-hung (`chain: true`); a crisp walking line, `h <= 48`, no alpha hole at y = 0 |
| `scenery` | 48 | 60 | 65 | about 55% `floor`, 22% `wall`, 12% `ceil` (hung), 11% `front` (at most 40 px tall). Dense with story |
| `bgobj` | 10 | 13 | 15 | monumental, 100 to 420 wide, up to 360 tall, foot at bottom centre: every one a showstopper |
| `large` | 7 | 9 | 12 | the set pieces players stop and screenshot, 64 to 224 px: spend the most craft here |
| `parallax` | 18 | 22 | 26 | about 65% opaque architectural / horizon strips (used as `r.par` and as `r.bands` back walls) and 35% alpha sky / depth silhouettes; all 512 wide, seamless left-right |
| `extras` | 21 | 23 | 26 | about 45% decals and weathering, 25% trims (frames, lintels, newels, skirting, end caps), 20% columns and piers (up to 130 px), 10% signature light fixtures (2 or 3: `K.candles()` handles the gameplay candles) |
| **total** | **140** | **170** | **190** | every piece usable, no filler |

Tier S: the small Phobos districts (`wharf`, `tanners`, `approach`). Tier M: the standard districts and castle wings (`boneyards`, `magesrise`,
`dukesrow`, `ossuary`, `conservatory`, `menagerie`, `mirrors`, `foundry`, `observatory`, `ramparts`). Tier L: the climax wings (`clock`, `spire`).
The earlier partial libraries (Armoury, Keep, Oubliette) keep what they have and are topped up with 22 extras each (the Keep to 10 large,
the Oubliette to 9). Set `GROUPS` in `tools/art/<area>/index.mjs` to the tier's numbers exactly; `check.mjs` reads them.

##### What you own, what you must not touch
* You create and edit ONLY the files of your groups in `tools/art/<area>/` (`parallax.mjs`, `_parallax_a.mjs`, ..., your own kit
  modules `_<group>_kit.mjs`). Write in several part files of about 8 to 12 pieces so a failure loses little. Write each part to
  disk as soon as it works; do not hold everything to the end.
* NEVER edit anything else: not `tools/art/armoury/`, not `tools/art/arealib/`, not `palette.mjs`, `px.mjs`, `deco/*`, `src/`, `assets/`,
  docs. You MAY import from them. If you need a helper, write it in your own `_<group>_kit.mjs`.
* No `git` at all (the lead commits). Do NOT run `bake.mjs` (the lead bakes). Scratch pictures go under
  `/tmp/claude-0/s/649440637527/scratchpad/<area>-<your groups>/`.
* Other builders are writing other groups of the same area at the same time. Do not rely on their files.

##### Kits you may import (read-only)
* `tools/art/px.mjs` (`Img`, `rng`, `hash`, `mix`...), `tools/art/palette.mjs` (`ENV`, `ZOMBIE`, `HERO` ramps: **master ramps only**;
  `check.mjs` fails a piece with more than 2% of pixels off them), `tools/art/env.mjs`, `tools/art/tiles.mjs` (`Tex`, `courses`,
  `bond`, `cells`, `weather`, `paint`, `vary3`, edge/ledge/stair helpers; see how `TH.<area>` in it paints the area's tileset),
  `tools/art/deco/_brush.mjs` and `_craft.mjs` (`Shape`, `render`, `box`, `cyl`, `ball`, `chainV`, `chainS`, `cord`, `planks`,
  `bellG`, `flame`...), `tools/art/plats/_kit.mjs`, `tools/art/undercroft_kit.mjs` (scene kit: `bricks`, `ashlar`, `pool`, `shaft`,
  `archHole`, `column`, `water`, `moss`, `flags`, `vignette`).
* The Armoury's kits are good worked examples and you may import them: `armoury/_parallax_kit.mjs` (`Tx`, `pool`, `shade`,
  `sink`, `bricks`, `planks`), `_surfaces_kit.mjs` (torus painting, `box`, `streaks`, `rv`, `blob`, `settle`), `_plats_kit.mjs`
  (`mk`, `topLine`, `fillR`), `_bgobj_kit.mjs` (`bar`, `ring`, `wheel`, `cloth`, `rivets`), `_large_kit.mjs` (`postV`, `beamH`, `oak`,
  `ashlar`, `strap`, `rod`, `swordV`), `_scenery_kit.mjs` (`mk` part-map props). Read `armoury/_scenery_a.mjs`, `_large_a.mjs`,
  `_bgobj_a.mjs`, `_plats_a.mjs`, `_surfaces_a.mjs`, `_parallax_a.mjs` before you write yours.
* Rasterise at the angle needed: nothing is rotated or scaled as a bitmap (ART_BIBLE rule 4). Selective tinted-dark outline, one
  light from the UPPER RIGHT, hard-edged bands, no single-pixel noise, dither only in glow and haze.

##### SCALE TO STRAKER (the owner's standing rule) and the numbers to build to
Straker is **64 px tall** (head about 12 px wide, shoulder height about 50, eye line about 56, reach with a raised arm about 80),
about 26 px wide. A tile is 16 px. A doorway is 72 px high, about 44 wide. The castle's own back wall is drawn in **8 px
courses**. Build real objects at real size against him (a man is about 1.75 m: 1 m is about 37 px; 10 cm is about 4 px):
| thing | height in px (real size) |
|---|---|
| stool / low bench / chest top | 16 to 20 |
| chair seat / bench / barrel top / cask on its side | 22 to 28 |
| table or workbench top, anvil top, lectern slope | 34 to 40 (belt) |
| tall cabinet, sideboard, dresser, bookcase | 56 to 80 |
| a barrel standing | 32 to 38; a hogshead 40 |
| a man-sized dummy / armour stand / statue of a man | 60 to 70 (statue on a plinth, up to 100) |
| a lance 3.5 m, a pike 4 m, a halberd 2 m, a banner pole 3 m | 130, 150, 76, 110 |
| a sword 1 m, a spear 2 m, a bow 1.6 m | 37, 76, 60 |
| a shield (heater) 60 cm, a round shield 70 cm | 22 to 26 |
| a helm 30 cm, a head 25 cm | 11, 10 |
| a cannonball (12 cm) / a mace head | 4 to 5 / 6 |
| a horse at the withers / a mule | 60 / 50 (a war horse's head reaches 80) |
| a stair tread (rise 18 cm) | 7 (one 16 px tile is a 43 cm step: stairs in the game are tile steps) |
| a torch or candle bracket | mounted so the flame is 70 to 90 over the floor |
| a door 2 m, a gate 3 m, a portcullis arch 3.5 m | 72 (the game's standard), 100, 120 |
| a window (lancet) | 40 to 60 tall, 12 to 18 wide; a great window 120 to 200 |
| a fireplace opening | 36 to 48 tall; a forge hood about 80 |
Parallax may be a little smaller than life for depth (never so small that a doorway in it could not pass him; a far doorway 56+).
Wall pieces are mounted with their foot 32 to 96 px over the floor (default 48). Ceiling pieces hang from the vault and the engine
keeps 96 px clear under them. Front-layer pieces are drawn OVER Straker: at most 40 px tall. `check.mjs` flags (SCALE) the worst
offenders, but the eye is the judge: render your sheets, look at Straker beside each piece.

##### MAKES SENSE and LOOKS REAL (the owner's second standing rule)
Every piece must be an object you could name from the picture alone, built the way the real thing is built, supported (nothing
floats; hung things hang from a chain, hook or bracket that reaches something solid that can bear them; ledges are held up or
chained to the vault), made of a believable material, placed where such a thing really is, drawn side-on like the hero.
Name must match the picture. Mechanical things must work: a wheel has hub, spokes, felloe and an axle; a winch has a drum, a crank
and a pawl; a press has a screw and a bed. Armour is armour (breastplate with a neck opening, armholes, a ridge; lames overlap
lower over upper). Study a real reference in your head before you draw: how it is built, then how it is lit.

###### Mistakes the critics already caught on the Armoury (do not repeat them)
* Polearms and tools shorter than the man; work surfaces above his head; cannonballs the size of his head; posters bigger than
  his torso; a table at shin height; round things (rings, chandeliers) drawn as a top-down ellipse in a side-on world.
* Candle look-alikes: the game's candles are breakable furniture. A torch is a wrapped pitch head on an iron bracket with a
  flame; a pale cylinder with a flame IS a candle. A brazier holding glowing coals must light something (use a flame patch)
  or be cold ash.
* Pickup and hazard look-alikes: a gold relic on a plinth reads as a pickup; bright orange or red cells on a ledge read as
  lava; blades hung point-down under a ledge read as ceiling spikes (racks hold blades UP, or sheathed); saturated gold or red
  on the WALKING LINE of a ledge reads as a hazard or pickup. A skeleton or any bright humanoid reads as an enemy.
* "Dither tarps": cloth or mail drawn as single-pixel checker noise. Mail is ring clusters; cloth has folds in three tones.
* Unreadable construction: three red weights dangling under a rack, a pot with feet called a saddle, an anvil swung over the
  walking line like a trap, one chain that falls to nothing. If you cannot name each part, redraw.
* Ledges that float with braces reaching nothing, X trestles over air, an object named for something it does not show
  (a "ballista" ledge with no ballista), repeated stamps (+ marks) on the walking line.
* Fire without fuel, water not level, steam as blocky crystals, grain running across the plank.

##### Variety
Thirty textures are thirty. No recolours of one drawing; no two silhouettes you could mistake. Within a group, vary size,
silhouette, material and purpose. Across the area, keep one voice (palette, light, motifs of the area brief). Do not duplicate
the area's existing props (the list is in your area brief). The castle's device is a BELL: carry it somewhere (a bell on a banner,
a clapper, a bell-shaped boss), tastefully, not on everything.

##### Work loop (do this; the critics will repeat it)
1. Write the roster of your groups as a comment at the top of your first part file: key, title, size, one line of what and why.
2. Build part by part. After each part: `node tools/art/arealib/check.mjs <area> <group>` (must have 0 problems; heed SCALE flags),
   then render with Straker beside every piece:
   `node tools/art/arealib/sheet.mjs <area> <group> <scratch dir> [first [count]]` and LOOK at the PNGs (Read tool). `ZOOM=3` makes
   a sheet bigger; for bgobj use `ZOOM=2 TAG=_2x`. Fix what is wrong. Compare your sheet with the Armoury's: yours must not look
   lesser.
3. When a group is done, lay pieces together: `node tools/art/arealib/mock.mjs <area> <scratch dir> 1,2,3 2` renders seeded rooms
   from the whole library (an unfinished library: only what exists; fill `tools/art/<area>/scenes.mjs`? NO: the lead composes
   scenes). Look at how your pieces sit against Straker and against each other.
4. Second pass, a hard self-critique as the two critics: SCALE (every piece, with a number), SENSE (name it, is it built right,
   supported, in the right place?), seams, repetition, silhouette variety, light. Fix. Only then report.

##### Final report (under 400 words)
Files you wrote; the key list per group; anything you could not finish (be honest: say which keys are weak); any scale
exceptions you chose on purpose and why; the commands you ran last and their result (`check.mjs` line per group).

##### ORIGINALITY (the owner's third standing rule: every area looks original and unique)
Each area is its own place with its own visual signature: its own surface families, its own motifs, its own silhouettes. The ChatGPT collections in
`assets/collections/` share a few generator patterns across areas (the same ashlar grid, brick, cobble, fish-scale, plank and iron-grille textures
recoloured), which is exactly what must NOT happen. Rules: (1) design each surface from the area's own world (what is it made of, who built it, what
happened to it), never from a generic pattern with another palette; (2) no layout may appear in two areas: look at `docs/briefs/art-signatures.md` and at the
other areas' sheets (`node tools/art/arealib/sheet.mjs <other area> surfaces <dir>`) before you start and do not repeat what they have; (3) vary the
construction, not just the colour: a different course size, bond, joint, material, wear, motif and scale; (4) at least 70% of your area's pieces must
be things no other area has; shared archetypes (a barrel, a torch bracket) must at least differ in design and character; (5) do not copy or recolour the
ChatGPT pieces; the ChatGPT area set is only a reference for what NOT to repeat.

##### OLD NEW COUNTS (the Cloister to the Woods; superseded by TIERED COUNTS above, kept for the record)
parallax **36** (24 opaque, 12 silhouettes) | surfaces **36** (16 walls, 8 floors, 6 ceilings, 6 stairs) | plats **40** (10 chain-hung) | bgobj **30** | scenery **80**
(40 floor, 20 wall, 10 hung from the vault, 10 low front-layer of at most 40 px) | large **12** showpieces | **extras 48** in `extras.mjs` (same item format as scenery):
24 decals (cracks, stains, moss, cobweb corners, leaks, scorch, drips; each its own picture, 8 to 48 px), 12 edge and trim pieces (ledge end caps, wall-to-floor corners,
door and arch frames, a doorway lintel, a skirting), 6 columns and pillars (floor to ceiling heights up to 130, `at: 'floor'`), 6 light fixtures (torch, brazier, lantern, sconce, candelabra holders; a
torch is a wrapped pitch head on an iron bracket, never a pale cylinder; a candle must stand in a holder). The earlier areas (Armoury, Keep, Oubliette) get these extras in a later pass.

##### Surfaces may be 64, 128 or 256 square (a 256 only for a hero floor with one big medallion) (square, seamless both ways)
A design that needs more room than 64 px (one large inlay, slabs with individual vein paths, a dado with panels) is painted on a 128 x 128 torus. check.mjs allows 64 to 128 on a side; the sheet tool tiles whatever size it gets. Use 128 only where the design needs it; plain courses stay 64. The painter kit `_surfaces_kit.mjs` of the area may use a size constant (`S`) instead of the literal 64.


### 2.5 — The two critics and their rubric (docs/briefs/area-art-critics.md)

#### The two critics for an area's art library (brief, used for every area set)

Both critics have thirty years in the games industry, all of it 2D pixel art and animating it: environment and tile work, props,
sprites, parallax, lighting in a limited palette. They have shipped 2D action-adventures and metroidvanias for decades and are
hard to please. They are review-only: they never edit files. Each round they get contact sheets and composed rooms (PNG) and a
list of keys. They answer with the format at the end. A set ships only when BOTH say APPROVE.

* **Critic A, environments and depth.** Tile and surface texture (seams, repetition, course size, value structure), parallax
  bands (layering, depth cues, wrap, silhouette against the sky), large background objects, and how the room reads as a place.
* **Critic B, props, platforms and readability.** Scenery and set pieces (silhouette, material, light, character), ledges the hero
  walks on (a clear walking line, a clear underside, contrast against any backdrop), nothing confusable with a candle, pickup or
  hazard, front-layer pieces low enough not to hide him, and the feel of the whole room with Straker standing in it.

##### What they judge (the rubric)
1. **Style.** Symphony-of-the-Night-class: dark to mid values leaning cool in the back, the brightest and warmest pixels on what
   you can touch or on a flame, tinted dark outlines (never a flat coloured halo), hard-edged clusters not gradients, dither only
   in glow and haze, no single-pixel noise, one light from the upper right. `docs/ART_BIBLE.md` is the law.
2. **SCALE TO STRAKER.** The owner's standing rule: everything is sized to the hero. Straker is **64 px tall**, about 26 wide;
   a tile is 16 px (he is four tiles tall); a doorway is 72 px; a storey of a town house 80 to 96 px, a castle hall 288 to 336;
   the castle's own back wall is drawn in **8 px courses** (he is eight courses tall). Every sheet draws him at true size beside
   the piece, at the same zoom, with a ruler (a tick per tile, a long tick per 64 px = one Straker). Judge each piece as a real
   object: is a barrel the height of his hip, a table at his belt, a door taller than his head, a chair a seat he could sit on, a
   sword rack as high as a man can reach, a banner long enough to hang, a stair tread a step he could climb? Wrong-sized
   pieces are the first thing to flag, with the key, what is wrong ("too small: reads as a toy"), and the pixel height it should be.
   Parallax is allowed to be a little smaller than life for depth, never so small a doorway in it could not pass him.
3. **Seams and repetition.** Strips wrap left-right, surfaces tile both ways; flag a visible seam, a motif that repeats so
   evenly it reads as a stamp, or a tile whose period is so short it shimmers in motion.
4. **Variety.** Thirty textures are thirty: no recolours of one drawing, no two silhouettes you could mistake. Names must match.
5. **Gameplay readability.** A ledge's top row is the walking line and must read; a ledge must not vanish into the wall behind;
   scenery must not look like a pickup, a candle or a hazard; foreground must not clutter his silhouette.
6. **Craft.** Clean curves (no jaggies, no doubled pixels), one pixel density, no rotated or scaled bitmaps, correct perspective
   (side-on; nothing drawn in a three-quarter view the hero is not in), material read at a glance.
7. **Place.** Does it make sense? Things hang where they can hang, doors are doors, nothing is at head height in his path.
8. **MAKES SENSE and LOOKS REAL (the owner's second standing rule, judged piece by piece).** A piece passes only if a person who
   knows the real thing would nod. Ask of every piece:
   * *What is it, and would anyone mistake it?* Name it from the picture alone, without the key. If you cannot, or you name
     something else, it fails.
   * *Is it built right?* Real structure: a timber frame has posts, braces and joints that carry the load; a wheel has hub, spokes,
     felloe and an axle it turns on; a trebuchet, ballista, windlass, hoist, press, bellows, grindstone, anvil, forge hood,
     portcullis, drawbridge winch must be the right shape and *work* (arm, counterweight, sling, cord, pawl, flue); a rack holds
     what is on it in a way that could stay put; armour is armour (plates overlap the right way, a helm has a visor and a gorget).
   * *Is it supported?* Nothing floats. Everything standing has a base that could stand; everything hung has a chain, rope, hook or
     bracket that reaches something solid, and the thing hung from can bear it; a ledge has what holds it up (or chains to the
     vault). A wall piece is fixed to a wall.
   * *Is the material right?* Oak grain runs the way the plank runs; stone courses break joint; iron has rivets where plates
     meet; cloth hangs from a rod and falls with gravity; flame sits on fuel; water lies level.
   * *Is it at home?* It belongs in this area (a garrison hall and forge), is somewhere such a thing would really be (a quintain
     in a yard, a grindstone by the forge, not a grindstone on the ceiling), and the room it makes is believable architecture
     (arches spring from piers, beams bear on walls, windows are cut through a wall thick enough to hold them).
   * *Is it drawn properly?* Side-on and consistent: no piece in a different projection from the hero; lit from the upper right;
     the same pixel density; scale and perspective that agree with the pieces beside it; no mirrored-twin giveaways, no smear
     that looks like a filter; no object that looks like a "pixel-art sticker" pasted over a scene.
   * *Would it embarrass us beside a shipped game?* If it looks like filler, procedural noise, an AI-made guess at a thing, or
     decoration with no function, say so plainly.
   Anything failing this goes in the SENSE list with the key, what is wrong in plain words ("the trebuchet's counterweight
   hangs from the middle of the beam instead of the short arm"), and exactly how to fix it.

9. **ORIGINAL and UNIQUE to its area (the owner's third rule).** Each area has its own signature. Flag any surface, strip or prop that is a recolour or a
   near-copy of another area's piece or of a generic pattern (a plain ashlar grid, brick, cobbles, fish scales, planks, iron grille with a different
   palette). You will be given a cross-area sheet of the other areas' textures to compare with: any texture you could mistake for one there is a SENSE/FIX NOW
   item named <group>/<key> with what would make it its own (a different construction, scale, bond, motif, wear or material).

##### Format of the answer (keep it under 900 words)
```
VERDICT: APPROVE | REVISE
SCALE: every piece whose size to Straker is wrong: <group>/<key> - what is wrong - target height or width in px (or "none")
SENSE: every piece that does not make sense or does not look real/proper (rubric 8): <group>/<key> - what is wrong - how to fix it (or "none")
FIX NOW (at most 15, most serious first): <group>/<key> - the problem - the concrete fix
NEXT ITERATION (not blockers): ...
PRAISE (what must not be touched): ...
```
APPROVE means: "I would ship this in a game I put my name on." REVISE means at least one FIX NOW, SCALE or SENSE item stands. A list of fix-now
items must be real, specific and checkable on the next sheet, not taste. In a later round, check that the previous FIX NOW and SCALE
items were done before anything else.


### 2.6 — The environmental art directive (docs/briefs/env-art-directive.md)

#### The 2D environmental art directive (the owner's, 17 December 2026): what it asks of an area library

The owner's standing brief for every environment asset from now on: premium, hand-illustrated gothic metroidvania art, true to
Velscour, the strongest existing library the minimum bar. It sits on top of `docs/ART_BIBLE.md` (law), `docs/briefs/area-art-run.md`
(the run's rules and every lesson the critics taught) and `docs/briefs/area-art-builders.md` (the contract). Where they agree it
adds nothing; where it asks for more, this file says how the library format answers it.

##### Paint every piece in passes
1. **Silhouette**: a distinct outer shape you could name in black. 2. **Primary structure**: the real construction, proportions,
supports and the main material divisions. 3. **Secondary forms**: recesses, projections, overlaps, framing, transitions.
4. **Light and volume**: one light, upper right; hard bands; turning planes; contact shadows under every overhang, in every recess
and where one material meets another; a little reflected light on the shadow side. 5. **Material**: the surface that says what it is.
6. **Age and environment**: wear, damage, stains and growth where their causes are. 7. **Selective detail**: focal highlights and
the one story detail. 8. **Cleanup**: no stray pixels, clean contours, no banding, no awkward tangents. Primitive geometry only
blocks a piece in; it is redrawn until it looks illustrated. More maths is not more art.

##### Seamless textures (`surfaces`, and `parallax` left-right)
* Built on a torus (wrapped coordinates): shapes, cracks, grain and shading cross the edges; no frame, no dark border, no patch.
* **Three scales in every fill.** MACRO: zones of value, condition and make across the tile (a rebuilt patch, a damp foot, a
  band of larger stones), so a wall is not one even texture. MESO: the individual stones, boards, plates, panels, seams. MICRO:
  2 to 4 px clusters of chips, pores, grain, scratches. A fill of micro noise alone looks flat however busy it is.
* **No visible period**: no evenly spaced features, no repeated identical cracks, no diagonal march, no feature that lands at the
  same place every 64 px. Use 128 square where a 64 period would show. Never mirror to hide an edge.
* **Distinct features stay out of the base fill**: a big crack, a carved face, a missing block, a root, a stain with a cause, an
  emblem: these are `extras` decals laid at irregular intervals by the room, not stamped into every tile.
* **Families, not one tile**: an area's main wall or floor may have a compatible second key built on the SAME course grid and edge
  rows (so the two butt together and can alternate) that differs in its macro state (spalled, rebuilt, stained, broken open):
  never a recolour or a mirror. Corners, transitions and interruptions are `extras` trims and decals.
* **Weathering follows causes**: damp and moss at foundations and under leaks, streaks under copings and iron, cracks running from
  openings and loads, wear where feet and hands go, soot over fire. Never an even sprinkle on every block.

##### Material by material
Stone: blocks of intentional irregularity in size, depth, damage and set; recessed joints; chipped arrises; mineral stains; mass.
Distinguish fieldstone, polished marble, carved ashlar, old brick and living rock. Wood: grain along each member; knots, checks,
splits, worn fibres, joinery, varied board widths, hardware only where it does work. Metal: plate thickness, laps, rivets where
plates meet, sharp small highlights, dark recesses; iron, steel, bronze, brass and gold each their own; rust and verdigris where
water stands or runs. Rock and earth: angular planes and strata first, then detail; never a pile of identical stones. Growth:
branch hierarchy, taper, designed leaf clusters, no stamped leaves. Cloth: hung from real points, weight and folds in three tones,
torn edges, its own heraldry. Glass: frames, recesses, mullions, tracery, separate panes, restrained transmitted colour. The
supernatural: a growth logic and anatomy of its own, controlled asymmetry, restrained glow (never only glow).

##### Parallax (`parallax` and `bgobj`)
Plan the area's back as one world, far to near: sky and weather; the far range or the castle's mass; distant architecture; the
middle distance with material and light; the near back wall behind play (`r.bands`). Each strip has its own silhouette, density,
value and contrast: far is darker, cooler, flatter and finer; near carries material and light. Use atmospheric compression for
distance. No recoloured copies, no row of identical towers or arches: vary skyline height, negative space and density inside the
512 period, set landmarks at irregular places, and let every repeat pitch divide 512. Imply streets, courts, entrances and links.
One moon, one castle (far strips only). `bgobj` are the independently placed landmarks that break a strip's repeat.

##### Scenery, large pieces, ledges
* Complete objects with real thickness, supports, foundations, joints and fixings; side-on; clean alpha; never cropped; the foot is
  the lowest opaque row (floor), a wall piece shows how it is fixed, a hung piece what it hangs from. Variants differ in structure,
  not colour.
* Major pieces are small illustrations: rooflines, recessed openings, projecting ledges, framing, overlapping masonry.
* Ledges are whole structures: a walking surface (row 0, the collision line, quiet and lit), a front face, a body, an underside,
  ends, and what holds it (corbel, bracket, beam into the wall, post, or chains). Distinct left and right ends and the `l2`/`r2`
  alternates; a middle that repeats cleanly on 16 px; short, medium and long runs that all look built
  (`node tools/art/arealib/islands.mjs <area>` must report 0). Nothing decorative may look like a walkable edge.

##### Light and atmosphere
Dark-to-mid, cool backs; the brightest pixels on what he can touch or on a flame. Contact shadows and reflected colour; hue shifts
from lit (warm or moon-teal) to shadow (plum, night blue). No large local light pool baked into a repeating texture: a flame is
flagged with `flames` and the engine lays and flickers its light. Brightness yardsticks (`review.mjs value`): Straker mean 57 /
p90 97; a prop or ledge body 80 / 130 at most; a back wall 65 / 110 at most.

##### Animation
The library format bakes still pieces. Fire is animated by the engine from each piece's `flames`; nothing else in a library
animates, so do not draw frame sets. A hung or windblown piece is drawn at rest, and every hung or windblown piece in one area
leans the same way.

##### Look at it, every time (the sheets are the judge, never the code)
* Each piece at 1x and magnified: `node tools/art/arealib/sheet.mjs <area> <group> <dir>` (`ZOOM=3` for scenery and extras; `ZOOM=2
  TAG=_2x` for bgobj), Straker at true size beside it.
* Every surface 5 x 5 at 1x beside its greyscale: `node tools/art/arealib/review.mjs tile5 <area> <dir>`.
* Parallax in motion: `review.mjs pan <area> <dir>` (each strip at three camera positions, silhouettes over a farther one).
* Values: `review.mjs value <area> [group]`; any picture greyscale: `review.mjs gray <png>`.
* Pieces together: `node tools/art/arealib/mock.mjs <area> <dir> 1,2,3,4 2` and the composed rooms (`... scenes 2`).
* Originality: `node tools/art/arealib/cross.mjs <area> surfaces|parallax <dir>`.
* A whole critic round in one folder: `review.mjs pack <area> <dir>`.

##### The two critics (concurrent, review-only, up to three rounds; re-review only what changed)
1. **Senior pixel art and environmental art director**: craftsmanship, cluster quality, architectural belief, silhouette, material,
   shading and volume, scale to Straker, originality and storytelling, palette discipline, consistency with the shipped art. Flags
   anything cheaply generated, over-geometric, generic, unfinished, noisy, flat or under-detailed.
2. **Senior environmental technical artist**: seamlessness, repetition over large surfaces, transitions, each asset's usability
   (origins, attachment, ground line), parallax depth and scrolling continuity, layer separation, perspective, ledge readability,
   scale relations, runtime cost (sizes, memory). Flags anything that exposes the generator or breaks the illusion.
They answer in the format of `docs/briefs/area-art-critics.md` (VERDICT, SCALE, SENSE, FIX NOW, NEXT ITERATION, PRAISE). What is
left after round three is written down honestly in the area's `docs/<AREA>_ART.md`.


### 2.7 — Every other area's signature: these looks are taken (docs/briefs/art-signatures.md)

#### Each area's visual signature (keep them distinct; update when an area is built)

| area | made of / feel | surface families it owns | motif |
|---|---|---|---|
| armoury | riveted steel, oak, banner red and gold, forge fire | iron plate, oak straps, mail curtain, forge floor, shield frieze, drill-yard cobbles | shields, weapons racks, siege engines |
| keep | candle-warm hall stone, oxblood cloth, gilt, oak panelling | linenfold, red lacquer, heraldic frieze, tapestry-hung stone, marble checker, runner boards | heraldry, hounds, antlers, banners |
| oubliette | wet night stone, black iron, bone, moss; DARK | cell brick with tally marks, rock-hewn, bone mortar, iron clinker, drain flags, pit planks | chains, cages, keys, tally marks |
| cloister | white and grey veined MARBLE, bronze, ivy, roses, sunlight and moonlight in a garden | marble slabs of different stones (veined, inlaid, cracked), ivy-eaten stone, trefoil tracery, gravel and moss, herringbone paving | trefoil, lilies, ivy, bells, statues |
| undercroft | wine cellars and larders: brick vaults, oak, sacking, wine-dark red, black iron | barrel staves and hoops, brick arches and vaults, sacking and straw, wine-stained flags, hanging hams and cheeses, cooper's oak | casks, hoops, bells on barrel heads, hams |
(The ChatGPT collections' generic textures, with ashlar grids, brick, cobbles, fish scales, planks and grilles recoloured per area, are not signatures: do not reuse them.)
| chapel | royal chapel: blue and gold stained glass, white and blue marble, black iron, lilies, oxblood altar cloth, candle and glass light | stained-glass window panes, nave flags with brass inlay, choir stalls oak, cold limestone with lily carving, altar steps, ribbed vault with painted ribs | lily, glass, brass, raven, choir |
| stacks | the Long Library: dark oak shelving of books, leather, brass, parchment, lamplight green and amber, ladders, globes, star charts | book-spine walls (many different spines), shelving ends, ladder rails, parchment and map walls, leather panels, reading-room parquet, scroll racks | books, ladders, globes, lamps, quills |
| lab | alchemist's laboratory: bronze, verdigris and soot-black brick, furnace glow and cold reagent glass (green, amber, rare violet) in small vessels | sooted brick with chalk circles, riveted copper and lead plate with verdigris seams, obsidian with green fissures, splash-stained glazed tile, acid-etched slate, copper grating | retort, alembic, flask, crystal, chalk sigil |
| aqueduct | drowned waterworks: wet grey-blue stone, moss, lime crust, rust, black oak; water as banded surface and falling threads | tide-marked ashlar, voussoir arch rings, lime-crust travertine, weed-slick stone, sluice timber, channel flags with a worn trough, rusted plate | arch, falling thread, sluice, reed, eel, waterline |
| bellmourn | a small walled market town at dusk: timber-and-plaster and stone houses, slate and clay-tile roofs, lit shop windows, painted shop signs, lanterns, carts and wells, smithy yard, cathedral front, gatehouse; lamplight and moon | plastered timber-frame panels with infill, rendered wall with peeling lime, ashlar town-wall and gatehouse stone, slate and clay roof tiles, kerb-and-cart-rut cobbles, packed-earth market floor with straw, shop-front shutters and plank dado, sooted smithy flags | lantern, shop sign, bracket, awning, bell, cart wheel, jettied storey |
| woods (The Gallowswood) | a dusk forest on the Long Road: living bark, roots, moss and leaf-mould, withy and rough-sawn plank, river silt, mist and moon; greens, blacks and bark browns, warm light only from small fires and lanterns | layered bark-plate trunks, leaf-litter floor, black peat mud, root mat, moss cushion, notched log-course cabin walls, split-log palisade, wattle and daub, river-silt bank with reeds, lichen boulder, plank bridge deck, mill timber, canvas poachers' tents | root, antler ward, withy, fungus shelf, lantern in a trunk, noose and crow, mill wheel, reed, mist band |
| barbican (Phobos, district 1) | the city's outer gate-works at dusk: soot-dark dressed granite and slate-blue ashlar, black iron portcullis grids, winch drums and chain, pale-oak guard-post timber, tollbooths and pennant poles; torch-and-brazier light only, a few lit slit and guardroom panes | soot-streaked dressed ashlar in long courses with drafted margins, murder-hole machicolation corbel courses, rusting iron grid and plate, pale-oak guard-post planking, kerb-and-wheel-groove gate flags, trodden toll-yard cinders, wall-walk flagging with a drain gutter | portcullis grid, winch drum, chain, murder-hole, arrow slit, pennant pole, toll bar, brazier, tally-stick |
| chainmarket (Phobos, district 2) | the city's covered market quarter at dusk, under the curfew bell: warm-grey dressed limestone arcades and crow-stepped gables, iron-barred shutters, brass scales and weights, chain festoons strung between posts, guild shop-signs painted on boards, dull dyed canvas awnings; lamplight from hooded lanterns and a few lit money-changer and shop panes, moon upper right | warm-grey limestone arcade ashlar with brass-pinned plaques, iron-barred shutter walls, counting-house panelled oak, crow-step gable stone, worn market flags with brass nail-studs and chain-drag scars, vendor-board plank, canvas awning cloth in dull dyes, brass-and-iron strongroom plate | chain festoon, padlock, scale and weights, curfew bell, hanging cage, brass guild sign, barred shutter, tally board |
| cinder (Phobos, district 3) | the city's furnace and ash district, moon through smoke: soot-black CLINKER brick (fused, blistered, even courses, ash-grey mortar), cast slag blocks, charred beams, ribbed cast iron and rusted wrought iron, sheet-iron and tarred roofs, ash drifts and coke-breeze paths; heat only in furnace mouths and a few dim ember panes | clinker brick with vitrified blisters, slag-block courses, charcoal-black burnt timber with split checks, ribbed cast-iron plate, sheet-iron cladding, ash-drift and coke-breeze floors, clinker beds, trodden coal-dust flags, slag setts, sawtooth workshop roofs, tapered banded chimney brick | chimney stack, furnace mouth, tuyere, bellows, crucible, slag heap, coal wagon, cooling trough, ash drift, ribbed fire basket, Pennyless sally-hole |
| rookeries (Phobos, district 4) | the city's crowded slum at dusk, moon over roofs: weathered silver-grey board-and-batten over lath (rain-bleached driftwood boards, a few fresh patches), lime-wash flaking to bare lath, tarpaper and moss-mottled shingle roofs, tin patches, rope, withy and lashed poles; warmth only in a few small lit rushlight panes and cook fires | silvered board-and-batten, lapped weatherboard, lime-wash-and-lath, patched tarpaper roofing, old mossed shingle, plank-deck rooftop walkways and rope-bridge decks, lashed-pole scaffold, gutter-mud lane floor, plank-and-joist balcony runs, tin-patched lean-to cladding | rooftop walkway, rope bridge, washing line (flat sheets only), pigeon loft, chimney-pot crowd, rain barrel and drainpipe, roof cistern, outside stair, half-open shutter, lodger's roof shack |
| barracks (Phobos, district 5) | the city's soldiers' ward at dusk under the curfew bell: cool slate-grey SCRUBBED stone (no soot) in a stretcher-and-header bond, lime-washed officers' houses chipped to stone at the plinth, scrubbed pale-deal stable and shed boarding, brick cookhouse stacks, iron-studded doors, beaten gravel yards ruled with chalk lines; dull red and slate regimental colours on poles; light only from a few hooded lanterns on posts, a lit guardroom or mess pane and a cookhouse fire; NO people (soldiers are foes) | stretcher-and-header barrack stone, scrubbed lime-wash, deal stable boarding, beaten-gravel drill-yard floor with chalk lines and boot arcs, stable straw-and-brick floor, mess-hall plank floor, bunk-room board and peg wall, parade-gate flags, drill-shed trusses, wall-walk coping and drain, stair stringers | flagstaff, regimental colours on a pole, sentry box, target butt, drill post, boot scraper, water trough, notice board, mess long table, stable half-door, parade gate, curfew bell frame, chalk line |
| wharf (Phobos, the Drowned Wharf) | the city's river quarter half drowned behind the shut sluice, moon on wet tar: WATER-WORKED TIMBER (tarred, caulked, clenched, lashed, salted, barnacled, weeded, silted), black silt to the first-floor sills, still water with level broken reflections, iron cramps and chain; warmth only in ship's lanterns and a tar-kettle fire | clinker strakes in a sheer with roves and oakum, hull ribs with scarfed futtocks, piles below the tide, square-hewn log crib, iron-strapped sluice frame, fendered quay with dog-bone cramps, knotted net lattice, tabby, wrack curtain, mussel bed; deck, black silt with eel burrows, oyster midden, slipway, shingle, drowned boards under water, eelgrass; underdeck, hull, net-loft, truss and sailcloth soffits | the great sluice LIFTING wheel (grooved tyre, hauling chain, ratchet and pawl, gate-chain drum), capstan, bitts, derrick crane, net lofts, sunk barge, tide post, crab pots and eel traps, tar kettle, oars and harpoons, ship's knees |
| tanners (Phobos, Tanners' Steps) | the city's steep quarter of terraces and flights of steps, every terrace a tannery or dye works under the moon: SOAKED, SCRAPED, STRETCHED, DYED, STAINED; rubble retaining walls weeping dull madder (carpetPool, never blood), woad and weld from their weep-holes, lime crust, wet oak and tanbark, hides with shanks and necks; warmth only in the Lantern Watch's lanterns and boiler fires | weeping terrace rubble, dye-splashed dark render, slab-lined liquor pit, rubble buttress piers with set-offs, stoneware waste pipes, full-bay drying-loft louvres, pegged hides on boards, skein racks of twisted hanks, curled tanbark stacks, tarred diagonal Watch planking in oxblood frames; step flags with worn nosings, tanbark mulch, pit kerb flags with drain notches, trodden clay, duckboards over a channel, stained dye-yard setts, salt flags; ceilings of loft hides, skein poles, louvre roof, rubble steam vault, Watch beams | weep-holes bleeding dye, louvred drying lofts, skeins in dull madder/woad/weld/undyed, hides stretched/pegged/fleshed, tan pits, copper dye boilers in Flemish brick, the bark mill's runner stone, the Lantern Watch's great lantern on a crook |
| approach (Phobos, the Castle Approach) | the switchback road up the castle's crag under a storm sky, Phobos's lights below: HEWN, PILED, BANNERED, GUARDED; black COLUMNAR BASALT in six-sided prisms and warmer-grey CYCLOPEAN polygonal blocks fitted dry, the gate's black ROCK-FACED bosses in 12/20 px courses (never the Barbican's slate drafted ashlar), wind-bent black thorn, frost rime; Velscour's blood red with the black FLAME HORNS on banners and pavises; one moon, one castle silhouette in the far layers; warmth only in braziers and guard lanterns | columnar basalt, cyclopean polygons, herringbone basalt revetment with relieving arches, stepped quarry face with drill grooves, spiked parapet on pillowed basalt, banner and pavise walls staggered one row per 256, rock-faced gate-stone, thornbrake; frost talus, bedrock ruts, ribbed setts, basalt column heads, scree, burnt turf over rock, gateyard flags on rubble, X-braced trestle deck; ceilings of cut tunnel, rock overhang lip, gallery planks, thorn roots, rock-faced lintel slabs | flame horns, red gonfalons and pavises, the Lion-Gate relieving triangle, crossbow galleries and hoardings, the raised tarred toll bar, gabled milestones counting to the gate, empty gibbets, wayside bell-shrines, the crane's swape and man-cage, a colossal fallen head |
| boneyards (Phobos, the Bone Yards) | the city's open-air burial ground under the moon: EARTH, FLINT, YEW, ASH and LIME; KNAPPED FLINT coursed and galleted, laced with tile in the pyre walls, FLUSHWORK lancet and hourglass-roundel panels in freestone strip (never a chequer), turf and clay over the dead (they show only as bones in the clay; never skulls as ornament), ancient yews on crutches, one wind from the right (every plume drifts left); warmth only in the Lantern Watch's one lantern design and a pyre's embers | coursed and galleted flint, flushwork panels, ledger tablets, columbarium niches, grave earth with a fallen-in coffin, yew mass, lych-gate frame, memento frieze in relief, flint-and-tile pyre wall, kerbed terrace; turf rows, fresh clay, pyre bed of ash over fired-clay slabs, gravel walk, slate ledger floor, duckboards, yew litter, sunken graves; ceilings of lych slates, charnel vault, wagon roof, crypt slabs, yew canopy, smoke hood | bedhead boards, roofed and iron crosses, grave rails, mortsafes, table tombs, the bier and herse, the Watch's lantern on a crook, watch-boxes, coffin hoist sheerlegs, louvred pyre stacks, coffins under palls on oak racks |
| magesrise (Phobos, Mages' Rise) | the mages' district on a crystal rise under the moon: WARDS, never a lab, library or observatory; ABLAQ banded ward-stone (pale courses 13..15 px, dark 7..8, blocks 32..64), slender warded towers with lozenge-slate cones and notched ward-ring crowns, ward-glyphs cut and lit a faint cold violet (never letters, never a halo), fractured crystal crag with radiating prisms breaking from the joints (no strata, no geodes), royal-blue cloth, the Chain Duke's ochre padlocked chains across gates, bells and grimoires; every light cold (no warm flames) | ablaq, nailward ashlar, interlace screen, one runic drum per 256, scorched glassy scar, fractured crystal outcrop, stencilled ward plaster (dado in extras), chain-sealed half bond, bell niches in dull bronze, blind voussoir arcade, lozenge slate skin; tumbling blocks lit right, flush ward-circle strip, glyph threshold, plinth flags, crystal bedrock with dull veins, loggia paving, flush ward channel, crystal gravel; ceilings of ward coffers, recessed rib cells, cone ring-beam, orb vault, star vault, beam ends | ward-stones and stone rings, ward-bells silenced with a padlocked chain, the open chained grimoire, staves and robes on racks, scrying basins, ward pylons and crystal pillars, almond ward-eyes on blue banners, the ablaq horseshoe gate, hover stones held by the ward |
| dukesrow (Phobos, Dukes' Row) | the rich quarter of mansions and walled gardens kept for Velscour while the city starves, a little neglected under the moon: GILDED, CLIPPED, PAINTED, POLISHED; honey-ochre STUCCO with painted quoins and gilt fillets, VERMICULATED rustication (a dense maze of channels round lit ribs), banded bossage, gilt kept dull (gold 1..3, one glint, never on a walking row), clipped yew in tight clusters with one lit crest per tier, pleached limes in leaf clusters on trained branches, pear espaliers (never ivy), the Duke's topiary hounds on plinths, grey-with-gold livery, plum velvet, one wind from the right; warmth only in lit mansion windows and coach lamps | vermiculated rustication, stucco with painted quoins, pear espalier wall, clipped yew niche, boiserie, plum damask with a gilt fillet, treillage of lit laths with star jasmine, iron railing screen before yew, banded bossage, honey trompe arcade night-dimmed, tufa grotto with scallop borders; raked gravel with box edging, pebble mosaic in scrolls, lampstone carriage kerb, terrace flags with a flush gilt grate, marquetry strapwork, mown turf in blade clusters, orangery quarry tiles, crushed brick; ceilings of gilt coffers, pleached limes, a dimmed painted day sky, trellis, porch, canopy | topiary hounds and spirals on plinths, stone pineapples, sedan chairs and poles, coach lamps one lit one cold, sundials with hour lines and no numerals, Versailles caisses, gilt cartel clocks without numerals, the Duke's key under a coronet on hatchments, the dovecote with limed nest holes, the canted bay, the horseshoe stair |
| ossuary (Castle Velscour, the Ossuary Catacombs) | the castle's catacombs, pick-cut into warm golden-brown TUFA and rebuilt by its monks into architecture of BONE: tiers of LOCULI (40–60 px, sealed with tiles or broken open), ARCOSOLIA at the turnings, soot-black lamp niches; bone walls laid in 8 px courses alternating long-bone SHAFTS with paired-condyle ENDS (ivory crowns, plum hollows), at most one skull band per piece; pilgrims' scratched marks (strokes, crosses, palms; never letters); faded vine-and-dove frescoes; underground (no sky, no moon, no Colossus); oil lamps in a few niches (most cold and sooted) and cold dithered moonlight down the lucernaria only | pick-gouged tufa, loculi tiers, lamp niches, bone ends, skull band, vertebra garlands, pilgrim plaster, faded fresco, stone ossuaries, spoil fall; signinum with rust chips, knuckle-cap kerb, worn channel, cut lifts, bonemeal, formae; ceilings of pick-cut barrel, ribbed tufa web with peperino arches, bone coffers with skull bosses, smoke-licked graffiti, faded star plaster | bone portals with skull keystones, skull pyramids, bone chandeliers and coronas, arms laid in bone round a waisted bell, the bell-cote of raking long-bone rafters, lucernarium shafts, the bone well's windlass, shoring and lagging in collapsed galleries, lion-footed sarcophagi, the lashed-bone basket |
| conservatory (Castle Velscour, the Thorn Conservatory) | the castle's great glasshouses gone to THORN: white-painted cast iron flaking to rust, plain horticultural glass in several greens (never stained glass), fogged and algae-furred, smashed where black-red BRIAR bursts through; terracotta everywhere, brick flues and iron hot-water pipes, slatted staging, Pulhamite fernery rock, Wardian cases; cold green light through the glass from the upper right, warmth only in the stove's fire door and a few lamps; no moon drawn, one Velscour (par_sil_castle) | glazing-bar wall, briar-burst glazing, algae glass with a wiped arc, torn trellis, pot-bank, flue wall with pipes, Pulhamite, cast-iron fret spandrels, staging wall, nettle-and-bramble mass, Wardian shelving; basketweave quarry tiles, hot-pipe trench grate, gravel and moss, compost and shards, duckboards, cracked glass on tiles, root heave, brick edging; ceilings of glass roof, briar rafters, purlins, broken sky, shade blinds, lantern ridge | the palm-house dome, the campanile stove chimney, the water tower, the bell-house, hot-water boilers, Wardian and propagation cases, the briar arch gate (bell device), lg_thorn_mother (a briar mass round a fallen roof light, never the boss), tree ferns and palms, long toms and forcers |
| menagerie (Castle Velscour, the Menagerie) | the Dark Lord's beast-house, once a show: a ring with a striped kerb and benches under a dull red and ochre big-top, beast wagons with painted panels; behind it the working house of cages with heavy round bars in stone, bear pits in boulders, an aviary under knotted net, kennel runs, tack walls, feeding cranes; a faded fresco of exotic beasts; everything clawed, gnawed, chained and strawed; lamplight and a high window's moonlight from the upper right; ONE chimera design (lion, goat's head on its back, serpent tail), always dull, never the boss; no moon drawn, one Velscour (par_sil_castle) | claw-scratched pecked gritstone, banded walls that stack under it (beast fresco, cage row of round bars between ashlar piers, limewashed kennel bays, tack wall, trophy boards), bear-pit boulders, knotted aviary net, big-top canvas, squared stockade, ring tiers; floors of ring sand, straw over flags, midden, sawdust, pit gravel, slurry gutter, ring kerb, pit grate; ceilings of aviary dome, big-top, hoist beams, kennel vault, trapeze rigging, hayloft | the big top, the cage block, the bear pit, the aviary dome, the elephant arch, the wagon shed, the feeding crane, the fresco front, the serpent house, the kennel range, the bird-cage tower, the chimera gate, the bell tower (bell device), lg_beast_wagon, lg_feeding_crane, lg_weighing_frame, lg_bell_post |
| mirrors (Castle Velscour, the Gallery of Mirrors) | a long state gallery walled in silvered glass between pilasters, foxed, clouded and star-cracked; a mirror maze; mirrors veiled in black crape; smoked-glass mosaics; black lacquer and SILVER leaf (never gilt); etched Venetian borders; every mirror shows a DIM, INVERTED, COOLER ghost band of the room, never the hero; silver, black and glass only (brown only on raw timber); moonlight from the upper right; no moon drawn, one Velscour (par_sil_castle, the Approach's design) | bay walls of bevelled plates with ghost bands (and a broken-bay variant laid singly), star-cracked glass, foxed antique glass, maze partitions, etched Venetian glass, lacquer panels, black boiserie with silver mouldings, smoked mosaic, crape folds, violet-black capitonne; floors of mirror tiles, wire inlay, bridge joists, strapwork, bridge masonry, glass boards, polished jet, glass block; ceilings of mirror coffers, crystal festoons, painted cracked sky, lacquer beams, smoked lantern, collapsed laths | the great mirror, the bridge arch, the maze corner, the pier glasses pair, the veiled mirror, the lowered chandelier, the infinity alcove, the silvering front, the curio cabinet, the mirror shutters, the mirror dome, the glass bell (bell device), the empty frame; lg_cheval_glass, lg_catoptric_cabinet, lg_girandole_console |
| foundry (Castle Velscour, the Bell Foundry) | the castle's bell foundry, where its bell device is born: reverberatory furnaces of pale buff FIREBRICK glazed by heat, casting pits lined with LOAM, moulds swept with strickle boards on spindles, travelling cranes of oak and iron, crucible ladles, a pattern shop, a tuning lathe, moulding sand, BRONZE in pigs and scrap with verdigris in streaks; heat only in a mouth, a ladle or a grate, never baked round it; torn smoke columns (one `plume()` painter); moonlight from high vents upper right; not the Cinder Quarter's black clinker nor the Armoury's iron; no moon drawn, one Velscour (par_sil_castle, the Approach's design) | English-bond vault with soot-glazed rowlock rings, doorless Flemish furnace bank with buckstays (doors laid once as ex_fire_doors), buff glazed firebrick with glass runs, loam render with one fall (more as ex_render_fall), rammed sand in lifts, cast bronze panels, pattern racks of strickles and patterns, crane timber bents on weatherboarding, bell-frame oak, scrap-bronze heap (laid at most 256 x 128), limewashed vent louvres; floors of pit sand with runners, glazed brick, crane rail, ingot bed, bronze spatter, pit cover, charcoal; ceilings of crane beams, trusses, smoke hood, bell frame, pattern loft | the casting pit, the reverberatory furnace, the great round stack, the travelling crane, the test frame (gallows), the lathe house (hand wheel, mouth-up bell), the core oven, the tower frame, the scrap heap of bell pieces, the loam mill, the pattern shop, the cooling pit, the founder's arch; lg_crucible_furnace, lg_crucible_ladle, lg_pouring_basin, lg_tuning_lathe (treadle), lg_test_bell_frame (A-trestle), lg_cracked_bell |


### 2.8 — A finished wing's doc, the example for docs/<WING>_ART.md (docs/FOUNDRY_ART.md)

#### The Bell Foundry's art library (18 December 2026)

Castle Velscour wing `foundry` (castle area 14, sphere 4; Ember Ward; its boss the Forge Tyrant is not drawn here).

The castle's BELL FOUNDRY is reached by a flooded trough from the Aqueduct, with an iron seal to the Mirrors and a spirit gate to the Armoury.
The castle's bells were cast here, so its bell device is born here, and BELLS are the wing's motif by right: in the pit, on the tuning lathe, cracked and scrapped, as patterns and hung in frames. It is built of:
- reverberatory furnaces of pale buff FIREBRICK, glazed by heat;
- casting pits lined with LOAM, and moulds swept with strickle boards turning on spindles;
- travelling cranes of oak and iron, and crucible ladles;
- a pattern shop and a tuning lathe;
- heaps of moulding sand, and bronze in pigs and in scrap.

Heat is LOCAL: molten bronze appears only in a ladle, a runner or a furnace mouth. Otherwise the room is dim, lit by moonlight from high vents to the upper right.
It is neither the Cinder Quarter (black clinker, slag, ribbed cast iron) nor the Armoury (a weapons forge, iron plate).

**172 pieces (Tier M, plus two extras the critics asked for):**
- 22 parallax strips;
- 25 surfaces: 11 walls, 8 floors and 6 ceilings;
- 18 ledges, 5 of them chain-hung;
- 13 large background objects;
- 60 scenery pieces;
- 9 large showpieces;
- 25 extras.

The pieces are painted in code in `tools/art/foundry/` and baked to `assets/foundry/<group>/<key>.png`, with `assets/foundry/manifest.json`. **They are not wired into the game yet.** Every key, size and use is in the generated **`docs/FOUNDRY_CATALOG.md`**. The brief is `docs/briefs/art-foundry.md`.

##### Review status: three critic rounds, approved with one layout rule
The library passes every automated check:
- `check.mjs` reports 0 problems and 0 scale flags in every group;
- `islands.mjs foundry` reports 0;
- `review.mjs value foundry all` reports 0 over the yardstick.

Both critics (`docs/briefs/area-art-critics.md`) said REVISE in rounds 1 and 2. In round 3 (18 December 2026) every earlier item had landed and both named the same last fault: a repeat in `fo_scrap_bronze`. It is contained by the layout rule below, the fix both critics offered; with that rule, both say the library ships.

The rounds fixed these:
- **Round 1:**
  - one generic running-bond brick under nine pieces. Each now has its own bond: an English-bond vault with soot-glazed rowlock rings, a doorless Flemish-bond furnace bank with buckstays, limewashed louvres, rubble behind the crane beams, a corbelled smoke hood, and weatherboarding behind the crane timber;
  - the glaze drawn as brown bars on olive brick, and fire doors stacked every 128 px up the furnace wall. The doors moved to `ex_fire_doors`, laid once;
  - the crane timber and bell-frame oak forming a grid at 128 px;
  - identical labelled bronze panels;
  - pattern racks that read as spikes and bottles;
  - plain strata in the sand and loam walls;
  - one ledge support layout recoloured seven times, plus fangs pointing down on two ledges (the gantry read as a crusher);
  - silhouette strips of one flat value with no lit rim;
  - smoke drawn as rows of puffs or tubes;
  - a great stack that twinned the furnace's stack;
  - three large pieces that twinned background objects (the lathe, the test frame, the strickle);
  - a lone 20 px flame that read as a candle;
  - props and decals that read as other things: a spade, a kettle, pots, a log, a lump, dynamite, a chalice, icicles on a shelf, bats, gold bars, a ziggurat and a pyramid;
  - three iron props sharing up to 28% of their pixels.
- **Round 2:**
  - the rammed sand still banding every 128 px;
  - `fo_scrap_bronze` reading as coursed brick;
  - the loam's fallen patches forming a lattice. One is kept, and the rest moved to the new `ex_render_fall`;
  - a cooling bench left with no support;
  - the new plume painter drawing a dotted, marquee-like ring round every plume;
  - the tuning lathe's bell turned mouth-down, against the brief.

##### Layout rules
- **`fo_scrap_bronze`:** its bell crown and two lip sherds sit at one place in each 256 x 128 tile, so a wide run grids them.
  - Lay it only in stretches at most 256 px wide and 128 px tall, so that one crown is on screen.
  - A larger run alternates with `fo_bronze_panels` or `fo_firebrick_glaze`, or a large piece or bgobj covers every second copy.
  - It is never a full-room fill. The rule is also in its title in the manifest.
- **`fo_furnace_bank` is doorless.** Its fire doors are `ex_fire_doors`: lay it once at the foot of a bank run, on a course boundary of the bank.
- **`fo_loam_pit` keeps one small fall.** Place more with `ex_render_fall` at irregular x.

##### Left for the next iteration (the critics' own list)
- **Surfaces:**
  - `fo_scrap_bronze`: move the crown and sherds into extras decals placed at irregular x, so the fill is pigs only.
  - `fo_loam_pit`: two crazing zones read faintly as dark stars at 5 x 5.
  - `fo_firebrick_glaze`: the runs still lean red, like rust; give them a cooler core.
  - `fo_vent_louvres`: the limewash patches are cloud-shaped; give them brush-straight edges.
  - `fo_floor_pit_cover`: very dark (17/17), the pit void under the planks.
  - `fo_floor_ingot_bed`: the moulds sit at a near-even pitch and read as a frieze in a mock.
- **Large and scenery:** `lg_strickle_core` shares 11.3% of its pixels with `sw_strickle` and 10.3% with `lg_moulding_bench` (outline and one wood tone); bring both under 10%.
- **Extras:**
  - `ex_verdigris_bolt` still reads slightly as a drip curtain.
  - `ex_soot_fan`'s dark core reads as a small opening.
  - `ex_chalk_drawing` reads tan-cream at the value limit.
- **Parallax:**
  - The plain wall of `par_sand_store` has one window and could take more.
  - `par_sil_castle` sits at 16, one over the far step.

##### What makes it the Bell Foundry
* **Pale firebrick, loam, sand and BRONZE.** Firebrick is buff (`ENV.lampstone`, `ENV.creamH` lit faces), glazed by heat; loam and sand are `ZOMBIE.dirt` / `ENV.earth`; bronze is `ENV.bronze`, with verdigris in streaks from the shoulder, never patches. Iron appears only in ties, doors and cranes.
* **Bells everywhere, each its own.** The casting pit (`fob_casting_pit`, the wing's best story), the tuning lathes (`fob_lathe_house`: a hand wheel and bevel gears; `lg_tuning_lathe`: a treadle and flywheel; both mouth-up), the test frames (`fob_test_frame`: a gallows; `lg_test_bell_frame`: a low A-trestle with a rope wheel), the cracked and scrapped bells, and the strickles cut to a bell's half-profile.
* **Torn smoke.** One `plume()` painter: a column that rises, bends, widens and tears, with a solid tinted edge, its lit rim on top and dither only in the thinning tail.
* **One Velscour, no moon.** `par_sil_castle` is the Approach's single design, imported read-only. The silhouette strips step far, middle and near (16, 20–25, 29–35), each with a continuous lit rim on the upper right.

##### Scale and light
- **Doors:** `ex_furnace_doorway` (70 x 104) frames an opening he walks through, with its arch springing at 72. The fire doors in `ex_fire_doors` are furnace-sized, at waist height.
- **Tall pieces, on purpose:** the bgobj landmarks run up to about 5.4 Strakers (`fob_reverb_furnace` 354 x 344, `fob_great_stack` 209 x 340, `fob_founders_arch` 194 x 337, `fob_casting_pit` 390 x 335).
- **Lit pieces** (`flames`). Heat sits only in a mouth, a ladle or a grate, and no glow is baked into any piece:
  - `fob_reverb_furnace`: a door lifted on the bath;
  - `lg_crucible_furnace`, `lg_crucible_ladle` and `lg_pouring_basin`: molten bronze;
  - `lg_strickle_core`: a 14 px ember grate in a low arch, flames about 8 px over the floor;
  - `sf_lantern_post`, `sf_drying_devil`, `sw_crusie`, `ex_pitch_torch` and `ex_drying_brazier`: coals in a half-basket on wall straps.
- **Chain-hung ledges** (`chain: true`, `ENV.iron`): `fop_ladle_bail`, `fop_pattern_board`, `fop_charging_bucket`, `fop_bell_yoke` and `fop_slung_plank`. Every wall ledge stands on its own support: brackets, corbels, piers, wall plates or a boarded front.


---------------------------------------------------------------------------------------------------------------------------
## PART 3 — THE FOUR WINGS' OWN BRIEFS (each says what the place IS; paint to it)


### 3.1 — the Frozen Observatory (docs/briefs/art-observatory.md)

#### Area brief: Frozen Observatory (key `observatory`, castle area 16, sphere 5; Bat Wing; boss the Starless Seer) — Tier M, 170 pieces
Library `tools/art/observatory/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the CASTLE rules: 8 px courses where masonry, the bell device),
then this.

##### What it is
The castle's observatory at the top of a tower, reached by a high hatch from the Long Library and a false wall from the Clockwork
Tower. The astronomer looked for the dark between the stars until it looked back (the Starless Seer, its boss: a hooded nothing
with one star left in it, under a turning armillary; do not draw it) and the cold came in: ICE sheathes the stone, ICICLES fringe
every edge, HOAR FROST feathers the panelling, snow has drifted through the dome's shutter slot, brass instruments are locked in
ice. Star charts painted deep blue with gold stars flake off the walls; the meridian line, a brass strip, runs across the floor.
Light: the moon and stars through the slot, upper right, cold and blue; no warmth but a last brazier gone to ash. Not the Mages' Rise
(wards), not the Stacks (books), not the Clockwork Tower (gears): this is ICE, BRASS INSTRUMENTS and STAR CHARTS.

##### Palette (ENV / ZOMBIE / HERO only) and outline
Ice `ENV.ice` (deep sea-blue cores, moon-teal faces); frost and snow `ENV.moon`, `ENV.ice` 5..6, `ENV.marble` 6..7 sparingly; night
sky `ENV.sky`; stone `ENV.stone`; brass dulled under frost `ENV.bronze` 2..5, `ENV.gold` 1..3 (small); oak `ENV.wood`; star-chart blue
`ENV.glass` 0..2 with `ENV.gold` 3 stars (in clusters of 1..2 px stars as a deliberate pattern, not noise); paper `ZOMBIE.bone`.
Outline ink `ENV.ice[0]`.

##### Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **ice-sheathed ashlar**: stone in 8 px courses under a glassy ice skin with runs and an icicle fringe at a course;
(2) **star-chart plaster**: deep blue painted with constellation lines and gold stars, flaking (128); (3) **rime-feathered oak**:
panelling grown with hoar-frost feathers; (4) **frozen fall**: blue ice columns where water froze down a wall; (5) **meridian wall**:
a graduated brass arc set in stone with degree ticks; (6) **frost-fern plaster**: frost flowers spreading over plaster; (7)
**snow-packed rubble**: a broken wall packed with snow; (8) **instrument cabinet wall**: glazed brass-bound cabinets, frost on the
glass; (9) **shutter-slot wall**: the dome's iron shutter plates with ribs and the slot's edge; (10) **chart-paper wall**: pinned
charts and calculations, curling, frosted; (11) **ice-split stone**: masonry split by ice wedges. Floors (the ground in section):
(12) the meridian floor: a brass strip in stone; (13) a snow drift over flags; (14) clear ice with trapped bubbles over stone;
(15) frozen boards cracked; (16) hoar frost on slate; (17) the dome track's iron grating with snow; (18) a frost-cracked mosaic of
a zodiac ring (128); (19) packed snow and ice in a stairwell. Ceilings: (20) dome ribs with the shutter slot and stars; (21) a
painted vault of constellations, cracked and frosted; (22) icicle-hung timber; (23) a frosted glass oculus; (24) iron dome-track
rollers; (25) an ice-glazed stone vault.

##### Ledges (18: about 13 held up, 5 on chains; chains `ENV.iron`)
An ice-glazed stone cornice with icicles that hang BELOW only as a short fringe set back from the edge (never like spikes under a
ledge: keep them blunt and few, or behind); a telescope pier top; a gallery round the dome on brackets; a book-less chart shelf;
an instrument cabinet top; a frozen balcony; a dome-track walkway; a stair landing; a frozen beam; a snow-capped wall top; a
meridian bench; a slab of ice frozen to a wall (flat-topped); a window seat. On chains: an observing chair's platform (a real
observing chair on chains); a hung star-globe ring; a chained catwalk to the eyepiece; a lens-lift platform; a lamp gantry.

##### Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: the dome interior with its slot open; a gallery of instrument cabinets; the chart room; the transit room with its meridian
slit; a library of star atlases frozen (spines only as frosted bands, not the Stacks'); a frozen stair tower; the computing room
with desks; an ice cave where a room was; the armillary hall; the lens-grinding shop; the clock room (cold); a snow-filled corridor.
Silhouettes: the observatory dome and towers against a star field; the aurora-free winter sky with a huge moon; telescope tubes
against the stars; icicle-hung battlements; the castle's spire across a gulf; frozen weather vanes; a comet with a dithered tail;
snow clouds.

##### Large background objects (13, monumental)
1 the great equatorial telescope on its pier with its counterweights (frozen); 2 a grand orrery with its arms locked in ice; 3 the
dome's open shutter slot with the moon; 4 a frozen waterfall where the cistern burst; 5 a giant armillary sphere (side-on rings as
bands, not top-down ellipses) on its stand; 6 the transit instrument in its slit; 7 a mural quadrant on the meridian wall; 8 a star
globe in its horizon ring; 9 an ice-encased TIME BELL in its frame (the bell device); 10 a snow-buried stair to the dome; 11 a
frozen astronomical clock face; 12 a collapsed section of the dome; 13 an ice pillar with an instrument frozen inside.

##### Large showpieces (9)
1 a transit telescope on its piers; 2 the astronomer's frozen desk with charts, an ink pot and a lamp gone cold; 3 an observing
chair (a tall wheeled chair on a rack); 4 a clepsydra (water clock) burst by ice; 5 a sextant on a stand; 6 a cold brazier gone to ash
with a kettle frozen on it; 7 a star globe on a stand; 8 a lens-grinding lathe; 9 a frozen pendulum astronomical regulator in a tall
case.

##### Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: frozen chart rolls in a basket; a frosted chair; a footstool; a small refractor on a tripod; a celestial globe on a low stand;
a frozen ink stand; a snow heap; ice blocks; a frozen water butt; a lens case; a brass dial on a pillar; a sundial frozen; a lantern
(cold); a bench with instruments; a book-less star atlas on a stand; a frozen kettle; a bucket of ice; a brazier of ash; a cracked
urn of frost (not the deco's frostUrn); a toppled stool; a frozen cat? (no animals); a coal-scuttle of ice; a crate of lenses; a
plumb-line stand; a wind gauge; a barometer stand; a snow-covered trunk; a frozen rope coil; a small ice pillar; an ice-split chest;
a tripod of a theodolite; a cold stove. Wall: a frozen star chart (not the deco's: a planisphere); a brass wall dial; an iron lamp
bracket (cold or with a weak flame, flames flagged); a thermometer frozen; a frosted mirror? (no: the Mirrors); a pinned calculation;
a wind dial; a hung quadrant; a shelf of frosted bottles? (no: the Lab: a shelf of lens boxes); a bell pull frozen; a window with
frost ferns; a hook with a frozen cloak. Ceil: icicle clusters on a beam (blunt, few); a hung lamp frozen; a hung planisphere ring; a
pulley with a frozen rope; a hung sphere (not the deco's). Front: snow drifts, ice shards (dull), a lens (dull), frozen papers,
a chunk of ice.

##### Extras (23)
Decals (~10): frost ferns; ice runs; rime patches; snowfall drift; a crack with ice in it; condensation freeze; a wind-scoured
streak; a frozen spill; a star-chart flake; a meltwater stain. Trims (~6): an ice-glazed doorway frame round a 72 x 42 opening (frame
only); a graduated brass string course; an icicle fringe length (short, blunt, against a wall); a dome rib end; a frosted cornice; a
meridian floor strip end. Columns (~5): an ice-sheathed column; a telescope pier; a frozen iron column with a brass band; an ice
pillar; a stone column with a frozen bell capital up to 130. Lights (2..3): an astronomer's shaded lamp on a bracket (flames); a
cold brazier cradle with embers (flames, dim); a lantern frozen to a hook.

##### Scale (px)
Telescope tubes 80..200 long (large/bgobj); observing chair 70..100; desk top 34..38; globe 20..30 on a stand to 40; sextant stand
40..50; icicles 6..20 (blunt); snow drifts 8..24; doorway 72 x 42; dome 300+ (bgobj).

##### Do not repeat
The existing deco of `tools/art/deco/observatory.mjs` (rime, icicles, armillary, refractor, frostUrn, quadrant, chair, books, lectern,
brazier, lenses, butt, starChart, phases, zodiac, shelf, oculus, glassTube, icicleCluster, planets, starLantern, hangSphere, drift,
iceShards: new designs only); the Stacks' books and globes as shelving; the Mages' Rise's wards; the Clockwork Tower's gears; the
Chapel's painted ribbed vault; the generic `assets/collections/observatory*`.


### 3.2 — the Outer Ramparts (docs/briefs/art-ramparts.md)

#### Area brief: Outer Ramparts (key `ramparts`, castle area 17, sphere 5; the Gaoler's Key; boss the Rampart Wyvern) — Tier M, 170 pieces
Library `tools/art/ramparts/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the CASTLE rules: 8 px courses where masonry, the bell device),
then this.

##### What it is
The castle's outer curtain walls and towers in the open night, reached by a high hatch from the Menagerie and a spirit gate from the
Conservatory: wall-walks behind crenellations, timber HOARDING galleries (brattices) jutting from the wall tops with their shutters
and drop-hatches, round and square towers capped with LEAD roofs of rolled seams, stairs up the inner face, a bell tower whose alarm
bell calls the garrison. The walls are SQUARED RUBBLE pocked with rows of PUTLOG holes (where the builders' scaffold poles went);
where the facing has fallen the herringbone core shows. And the Rampart Wyvern hunts here (black-green, oxblood wings, fire behind
its chest plates; do not draw it): SCORCH glazes the stone, CLAW furrows plough the merlons, its NEST of sticks, bones and torn mail
crowns a broken tower. Wind, storm cloud, the moon upper right, the city of Phobos far below. Not the Barbican (the city's gate-works:
drafted ashlar, machicolation corbels, wall-walk flags with gutters, portcullis) and not the Castle Approach (basalt and cyclopean).

##### Palette (ENV / ZOMBIE / HERO only) and outline
Night stone `ENV.stone` (rubble in mixed values); mortar `ENV.deep` 3..4; lead `ENV.iron` 2..4 and `HERO.steel` 1..2 (dull, with a
white oxide bloom `ZOMBIE.bone` 1..2 in patches); hoarding timber `ENV.wood` weathered to `ZOMBIE.ragB`; scorch `ENV.deep`,
`ENV.bark` with a glassy `ENV.cloud` sheen; nest sticks `ENV.bark`, `ENV.wood`; bones `ZOMBIE.bone`; turf `ENV.grass`; sky `ENV.sky`,
`ENV.cloud`; braziers `ENV.flame` only at the coals with `flames`. Outline ink `ENV.stone[0]`.

##### Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **putlog rubble**: squared rubble in rough courses with rows of square putlog holes; (2) **herringbone core**: the wall's
inner core of rubble laid in herringbone where the facing fell; (3) **hoarding boards**: the brattice's vertical boards with
shutters and iron hinges, propped on beams; (4) **wyvern scorch**: stone glazed and blackened in fans, with blistered spalls;
(5) **claw-furrowed stone**: deep parallel furrows across courses; (6) **battered plinth**: the sloping base courses with a roll
moulding; (7) **lead-sheathed turret**: lead sheets with standing rolls and a dripping lower edge; (8) **turf-capped wall**: rubble
with grass and wind-bent weeds rooted in the top; (9) **inner stair face**: the wall's inner face with the line of a stair's
landings? (flat; a texture of steps' marks and a handrail groove); (10) **storm-wet rubble**: rain-darkened stone with runs from
the coping; (11) **nest-matted wall**: sticks and bones jammed into a breach. Floors (the ground in section): (12) the lead roof
flat with rolls; (13) the wall-walk's worn rubble paving with frost heave; (14) turf over the wall top; (15) nest litter of sticks,
wool, bones and mail rings; (16) a gravel-and-tar walk; (17) broken hoarding boards over a drop (a floor of boards with gaps);
(18) a tower's stone stair mass; (19) scorched flags. Ceilings: (20) the hoarding roof from below (planks and rafters); (21) a tower's
lead roof rafters from inside; (22) the slab vault of a wall passage; (23) bell-loft beams with the bell rope; (24) a gate-passage
ceiling of timber joists; (25) storm-torn shingles? (no: the Rookeries') a torn canvas weather screen.

##### Ledges (18: about 13 held up, 5 on chains; chains `ENV.iron`)
A merlon top (the crenel gaps BELOW the walking line are not allowed: the walking line is solid; draw a parapet coping); a hoarding
gallery floor on its putlog beams; a lead roof's gutter walk; a stair landing on the inner face; a corbelled bartizan floor; a
broken wall stub; a scaffold of poles in putlog holes (real, lashed); a turret's string course; a nest crown (sticks bound flat); a
tower's offset; a bell-loft floor edge; a parapet with a drain spout below; a wall-walk on arches. On chains: a hoist basket's floor;
a drawbridge-like hoarding shutter platform; a chained gallery segment; a hung stone-drop box; a bell-rope platform.

##### Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: a curtain wall with its hoarding running along it; a round tower and its lead cap; the inner face of the wall with stairs; a
breach with herringbone core; a scorched wall with claw furrows; the bell tower's base; a gatehouse's rear; a tower interior with
floors; a hoarding interior; a wall-walk between towers; the wyvern's nest on a broken tower; a store under the wall. Silhouettes:
crenellations and towers against a storm sky; the city of Phobos far below (roofs and lit panes seen from above); the castle's keep
and spire behind; storm clouds with a moonlit rim; wheeling crows? (no: animals read as foes; draw a weather vane); banners torn on
poles; distant mountains; the moon behind thin cloud.

##### Large background objects (13, monumental)
1 a round tower with a lead cone and a bartizan; 2 the bell tower with the alarm bell in its open loft (the bell device); 3 a
hoarding-crowned curtain wall; 4 the wyvern's nest on a broken tower; 5 a breach with its rubble slope; 6 a gatehouse rear with a
winch house; 7 a corner tower with a stair turret; 8 a springald platform (a torsion bolt-thrower on a tower top); 9 a postern stair;
10 a wall-walk bridge on an arch; 11 a signal-fire tower; 12 a scorched tower with a collapsed lead roof; 13 a garderobe turret on
corbels.

##### Large showpieces (9)
1 the wyvern's nest (sticks, wool, bones, torn mail, a shield, no eggs); 2 the alarm bell in a frame on the wall-walk with its rope;
3 a hoarding section with its shutter open and a drop-hatch; 4 a springald (torsion engine: skeins, arms, a winch; working); 5 a
cresset tower stand (flames); 6 a stone-drop crate with a little crane; 7 a stair head with a trap door frame; 8 a broken springald,
burnt; 9 a weather station of the watch: a wind vane mast with a lantern and a horn.

##### Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: a stack of dropping stones; a pitch pot (not the deco's); a sand bucket against fire; a fire-beater; a rack of bills; a
crossbow bolt box; a shield leaned on a merlon; a fallen merlon cap; scorched timbers; a broken spear; a wind-torn banner on a pole;
a watchman's stool and brazier; a pole ladder; scaffold poles bundled; a rope coil; a water cistern; a lead offcut roll; a scorched
helm; a nest stick heap; a bone heap (few, dull); a mail heap; a horn on a stand; a signal-fire basket; a cart of stones; a
grindstone? (no: Armoury); a sentry's lantern post; a barrel of oil; a lead rain-head; a mortar tub; a stone saw bench; a wall-walk
drain; a feather? (a huge wyvern scale, dull, on the ground). Wall: an iron arrow-loop shutter; a torn banner on a bracket; a sentry
lantern bracket (flames); a warning horn on a hook; a putlog with a lashing; a drain spout; a rope cleat; a carved bell device
plaque; a sentry roster board; a hung shield with claw slashes; a chain staple. Ceil: a hung lantern; a hoist block and hook; a
rope from a beam; a hung signal flag; a bell rope end. Front: grass tufts, rubble, a bolt, a stick, a scorched shard.

##### Extras (23)
Decals (~10): scorch fans; claw furrows; lead oxide bloom; rain runs; frost heave cracks; bird lime; soot; lichen-free wind
streaks; a burnt patch on boards; rust from a staple. Trims (~6): a tower doorway frame with a pointed arch round a 72 x 42 opening
(frame only); a coping length with a drip; a lead flashing length; a hoarding beam end; a battered plinth corner; a parapet drain
spout length. Columns (~5): a hoarding post; a tower pier with putlog holes; a lead-capped buttress; a scaffold pole lashed up to 130;
a banner mast with iron bands. Lights (2..3): a sentry cresset on a wall bracket (flames); a storm lantern on a hook (flames).

##### Scale (px)
Merlons 24..32 tall, crenels 16..24 wide; parapet 34..44; hoarding gallery floor at the wall top; springald 50..70; alarm bell 24..40
in a frame of 70..100; dropping stones 6..10; bills 76; doorway 72 x 42; towers 200..360 (bgobj).

##### Do not repeat
The Barbican's drafted ashlar, machicolation corbel courses, arrow slits, wall-walk flagging with a gutter, portcullis and winch
drums; the Castle Approach's basalt and cyclopean blocks; the Rookeries' shingle; the existing deco of `tools/art/deco/ramparts.mjs`
(cresset, catapult, arrows, shot, pitch, spears, stakes, bolts, merlon, alarm, vane, rainButt, shields, pennon, arbalest, bannerHung,
hoist, lantern, crowCage, weeds, stones, spent: new designs only); the generic `assets/collections/ramparts*`.


### 3.3 — the Clockwork Tower (docs/briefs/art-clock.md)

#### Area brief: Clockwork Tower (key `clock`, castle area 15, sphere 5; Spire Leap; boss the Pendulum Knight) — Tier L, 190 pieces
Library `tools/art/clock/` (skeleton laid: GROUPS parallax 26, surfaces 26, plats 20, bgobj 15, scenery 65, large 12, extras 26).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the CASTLE rules: 8 px courses where masonry, the bell device),
then this.

##### What it is
The castle's great clock tower, a climax wing: a stone shaft climbing through storeys of MECHANISM. At the bottom the weights fall
in their shafts; above, the going train and the striking train in iron birdcage frames; the ESCAPEMENT (anchor and escape wheel)
ticks under the pendulum; line shafting carries the motion up to the GREAT DIAL, seen from behind (its numerals reversed in
backlit glass); and at the top the HOUR BELLS hang in their oak frame, struck by JACQUEMARTS (painted wooden automata with hammers)
and a carillon played by a pinned drum. Walnut cases with brass escutcheons, blued steel engraved with guilloche, brass fretwork,
oil. Its boss, the Pendulum Knight, fights here (do not draw him). This is where the castle's BELLS are rung: the device is native.
Moonlight from the dial and the belfry louvres, upper right; warm lamplight in the clockmaker's corners. Not the Foundry (bells cast:
firebrick and sand) and not the Lab (copper vessels): BRASS, BLUED STEEL, WALNUT, OAK and STONE.

##### Palette (ENV / ZOMBIE / HERO only) and outline
Brass `ENV.gold` 1..4 and `ENV.bronze` (wheels, frets, never as dots on a walking row); blued steel `ENV.glass` 0..2 with
`ENV.iron` (screws, hands, springs); iron frames `ENV.iron`; walnut `ENV.wood` 1..4; oak bell frames `ENV.wood`, `ENV.bark`; stone
`ENV.hall`, `ENV.stone`; the dial glass `ENV.moon`, `ENV.wax` (backlit, reversed numerals in `ENV.deep`); bells `ENV.bronze`; oil
`ENV.deep` sheen. Outline ink `ENV.iron[0]`.

##### Surface families it owns (26: walls 12, floors 8, ceilings 6, no stairs)
Walls: (1) **gear-train relief**: meshing wheels and pinions in a wall of mechanism (128, not a repeating single gear); (2) **walnut
case panels** with brass escutcheons and keyholes; (3) **the back of the great dial**: reversed numerals in backlit glass segments
with iron glazing bars (128 or 256); (4) **weight-shaft stone**: tower stone with grooves worn by weight chains and a guide rail;
(5) **guilloche steel**: blued plates engine-turned in wave patterns, screwed; (6) **brass fretwork**: pierced clock-case fret over
dark; (7) **chain wall**: hanging weight chains in rows with their sprockets (128); (8) **line-shafting wall**: shafts on hangers
with pulleys and belts; (9) **escapement casting**: cast-iron wall plates with anchor and escape-wheel motifs; (10) **numeral
frieze**: a stone band of carved hour numerals; (11) **belfry louvres**: angled oak louvre boards in stone openings; (12)
**tower stone with oil streaks** under the bearings. Floors (the ground in section): (13) perforated cast-iron tread plates;
(14) end-grain oak block floor; (15) oak boards with brass jacquemart rails; (16) a gear-pit grating with teeth below; (17) tower
flags worn by the weights' falls; (18) an oil-stained iron deck; (19) a belfry floor of thick planks with bell-rope holes; (20) a
stone stair mass. Ceilings: (21) the bell frame from below with ropes and bells; (22) line shafting overhead; (23) the dial room's
iron ribs; (24) a ceiling of hung gears and arbors; (25) weight pulleys on beams; (26) the belfry's louvred spire from inside.

##### Ledges (20: about 14 held up, 6 on chains; chains `ENV.iron`)
A movement frame's top bar; a clock-room gallery on iron brackets; a bell-frame beam; a dial ledge (the dial's inner rim walk);
a walnut case top; a line-shaft hanger walk; a stone landing; a jacquemart rail track; a gear (a giant wheel's flat rim seen as a
ledge? only if its top is a flat walking plank laid across it); a weight-shaft coping; a belfry louvre sill; a winding platform; an
oiler's catwalk; a carillon loft floor. On chains: a clock weight's top (a stone weight on a chain, its flat top a ledge); a winding
cradle; a pendulum's bob (a flat-topped bob on its rod); a hoisted gear on chains; a chained catwalk; a counterweight box.

##### Parallax (26: about 17 opaque, 9 silhouettes)
Opaque: the going train in its frame; the striking train; the escapement room; the weight shafts; the line-shafting gallery; the
back of the great dial; the belfry with the hour bells; the jacquemarts' gallery; the carillon room with its pinned drum; the
clockmaker's workshop; the winding room; the tower stair; the oil store; the pendulum pit; the drive-gear room; the governor room;
the dial-motion works. Silhouettes: the clock tower against the moon with the dial lit; gears in silhouette against the dial glass;
the bells in the louvred belfry; the castle's roofs below; the spire across; weathercocks; pendulums swinging in a far shaft (a
still frame); a moon behind the dial; the city far below.

##### Large background objects (15, monumental)
1 the great dial from behind (256 to 300 across, reversed numerals, the hand arbor); 2 the hour bells in their oak frame; 3 the going
train in an iron birdcage frame; 4 the great escapement and pendulum; 5 the weight shafts with stone weights on chains; 6 a jacquemart
pair on their platform with hammers at a bell; 7 the carillon's pinned drum and its wires up to the bells; 8 the line-shafting
gallery; 9 the tower's belfry top with louvres; 10 the winding engine (capstan, ratchet, great wheel); 11 a governor; 12 the
dial-motion works (the gears behind the dial centre); 13 an astronomical dial on a pillar; 14 a broken gear fallen and wedged across
the shaft; 15 a clockmaker's bench wall.

##### Large showpieces (12)
1 the escapement (escape wheel, anchor, crutch and the pendulum rod top); 2 a jacquemart (a painted wooden automaton, clearly carved,
jointed, with a hammer at a bell, dull: not a person); 3 an hour bell in its frame with the striking hammer and lifting lever;
4 a going-train frame with three wheels; 5 the winding capstan with a crank and ratchet; 6 the carillon's baton keyboard (a clavier)
with wires up; 7 a moon-phase dial on a pillar; 8 an oil cistern with drip feeders; 9 a clockmaker's bench with a wheel-cutting
engine; 10 a stone weight in its guide with the chain; 11 a flyball governor on its column; 12 the pinned barrel (a striking drum
with pins) on its frame.

##### Scenery motif pool (65: ~36 floor, ~14 wall, ~8 ceil, ~7 front)
Floor: crates of wheels; a stack of brass blanks; an oil can of a different design than the deco's; spare chain coiled; a set of
weights (cast iron, stacked); a gear on a stand; a lathe; a wheel-cutting engine (small); a mainspring in a winder; a clock case
waiting for its movement; a longcase clock; a bracket clock on a table; a crate of bells (handbells); a set of chimes (tubes) on a
stand; a mallet rack; a ladder; a tool chest; a tallow pot; a winding crank leaned; a stool; a lamp stand; a pendulum bob on a
cradle; a striking hammer spare; a bell clapper; a gear-hob stand; a brass cylinder; a drawing board (not the deco's drawing); an
hourglass rack (not the deco's hourglass: a rack of six); a sand-glass for timing; a hand-cart of weights; a grease barrel; a broken
gear segment; a jacquemart's spare arm (wood, clearly a part); a pulley block; a chain hoist on a tripod. Wall: a regulator clock in
a case; a dial with no movement; a key board of winding keys; a lamp bracket (flames); a gear rack on a board; a pinion board; a
pendulum spare hung; a brass plate of the maker; a bell pull; a speaking tube; a lever; a ratchet panel; a wall-mounted sundial
board; a calendar of tick counts. Ceil: a hung pulley block; a weight on a chain; a hung gear; a hung lantern; a bell on a beam; a
belt and pulley; a pendulum hung short; a chain festoon. Front: spilled cogs (dull), screws, a dropped key, chain links, oil.

##### Extras (26)
Decals (~12): oil streaks; grease handprints; brass dust; a worn chain groove; scratches round a keyhole; rust blooms; a cracked
dial glass; soot over a lamp; tally scratches of turns; a water stain from the louvres; dust drifts; a wear arc on a floor.
Trims (~6): a stone doorway frame with a dial in the tympanum round a 72 x 42 opening (frame only); a brass fret frieze; a walnut
skirting; a numeral string course; an iron bracket cornice; a bell-frame tenon end. Columns (~5): a cast-iron column with a gear
capital; a walnut pilaster with a brass capital; a stone pier with a weight groove; a line-shaft hanger column; a pendulum-guard
column up to 130. Lights (3): a clockmaker's lamp on a swing arm (flames); a belfry lantern (flames); a dial-room lamp in a cage
(flames).

##### Scale (px)
Great dial 256..300; hour bells 40..100; jacquemart 60..80 (a figure of carved wood, smaller than or near him); escape wheel 40..80;
pendulum rod 150..300 (bgobj); weights 30..60; longcase clock 80..90; bracket clock 14..20; bench top 34..38; doorway 72 x 42; gear
pit openings 48..96.

##### Do not repeat
The existing deco of `tools/art/deco/clock.mjs` (gear, bigGear, gearStack, weights, spring, oil, bench, hourglass, jack, cogCrate,
winder, dial, wallClock, toolBoard, levers, gearTrain, moonDial, drawing, pendulum, weightsHung, sprocket, chime, cogsFront,
wrenchFront: new designs only); the Lab's copper and verdigris plate; the Foundry's firebrick and sand; the Stacks' parquet; the
generic `assets/collections/clock*`.


### 3.4 — the Throne Spire (docs/briefs/art-spire.md)

#### Area brief: The Throne Spire (key `spire`, castle area 20, sphere 8; boss the Dark Lord Velscour) — Tier L, 190 pieces
Library `tools/art/spire/` (skeleton laid: GROUPS parallax 26, surfaces 26, plats 20, bgobj 15, scenery 65, large 12, extras 26).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the CASTLE rules: 8 px courses where masonry, the bell device),
then this.

##### What it is
The last wing: the Dark Lord's own spire above the Keep, climbing through state rooms to the throne hall at the top, open to a storm
sky. Velscour waits on his throne on a dais, his sword between his knees (do not draw him). It is built of the costliest and darkest
things: polished PORPHYRY (a deep purple-red stone flecked pale), the Dark Lord's BLACK-VIOLET GLASS set in black iron, black stone
with blood-red veins, black-iron FILIGREE grown with thorns, bat-wing ribbed vaults with dripping pendants, his mark of two FLAME
HORNS on bosses, standards and the throne. Tall tracery windows stand open to the storm and lightning. At the very top hangs the
BLACK BELL, cracked (the castle's device at its darkest). The finale: the most magnificent, ominous, crafted wing in the game. Light:
storm and moon from the upper right through the tracery, crimson glass glow kept dim, candle flames only where flagged. Not the Keep
(oxblood cloth, linenfold, gilt), not the Chapel (blue and gold glass), not the Lab (obsidian with green fissures).

##### Palette (ENV / ZOMBIE / HERO only) and outline
Porphyry `ENV.carpetPool`, `ZOMBIE.rot`, `ENV.blood` darks with pale `ZOMBIE.bone` 1..2 flecks in clusters; the Dark Lord's glass
`ENV.glassV`; crimson glass `ENV.glassR` (dim); black stone `ENV.deep`, `HERO.iron` with `ENV.blood` 1..2 veins; black iron `ENV.iron`;
silver `HERO.steel` (small); storm `ENV.cloud`, `ENV.sky`, lightning-lit edges `ENV.moon`; velvet `ENV.carpet` 0..2 / `ENV.glassV` 0..1.
Outline ink `ENV.deep[0]`. Keep the hero's scarf violet off the scenery (`ENV.glassV` is a magenta violet: use it).

##### Surface families it owns (26: walls 12, floors 8, ceilings 6, no stairs)
Walls: (1) **polished porphyry ashlar** in 8 px courses with pale flecks in clusters and a polished sheen band; (2) **black blind
arcading** with crimson-glass lancets (128); (3) **thorned iron filigree** over black glass; (4) **the Dark Lord's glass panels** in
black iron cames, violet-black with a cold sheen; (5) **bat-wing frieze**: a carved relief band of bat wings between flame-horn
bosses (128); (6) **rosso nero**: black stone with branching blood-red veins (128); (7) **storm tracery**: an open tracery window
wall with the storm sky behind (128, alpha-free: the sky painted in); (8) **velvet pleats** in violet-black with jet beads at the
heads; (9) **gargoyle corbel table**: a band of grotesque corbels under a cornice; (10) **thorn-carved dado**; (11) **cracked
porphyry**: the stone split by the castle's death throes, with black glass in the cracks; (12) **flame-horn rustication**: black
blocks with the flame horns cut in a few. Floors (the ground in section): (13) porphyry and black-glass opus sectile (geometric
inlay); (14) the Dark Lord's sigil medallion (a 256 hero floor: the flame horns in a ring of thorns, to lay beside plain floors);
(15) porphyry dais steps in section; (16) black flags with a blood runnel; (17) cracked glass over a void; (18) an iron grating at the
spire's top with wind; (19) thorned-iron inlay in black stone; (20) a worn throne-hall pavement of black and porphyry bands.
Ceilings: (21) the bat-wing rib vault; (22) a black fan vault with dripping pendants; (23) storm-open roof ribs; (24) a baldachin of
velvet; (25) chain-hung cage lanterns among beams; (26) a flame-horn boss vault.

##### Ledges (20: about 14 held up, 6 on chains; chains `ENV.iron`)
A porphyry cornice on gargoyle corbels; a black-iron balcony on thorned brackets; a dais step; a tracery window's sill; a bat-wing
frieze shelf; a glass-floored gallery (dark glass, firm walking line); a pier capital; a thorned-iron bridge; a throne-hall gallery;
a buttress offset with a pinnacle (the pinnacle above the line is OK only if it does not crowd the walking line: put it at the ends);
a velvet-draped balustrade; a broken vault rib stub; a stair landing of porphyry; a spire's string course. On chains: a black
chandelier's ring; a cage lantern platform; a chained bridge segment; the black bell's headstock (the beam it hangs from); a chained
standard's crossbar; a hanging iron gallery.

##### Parallax (26: about 17 opaque, 9 silhouettes)
Opaque: the throne hall with its dais (empty throne far off, small); a gallery of black arcading and crimson lancets; a porphyry
stair hall; the bat-wing vaulted nave; the black glass corridor; the thorned-iron cloister of the spire; the bell chamber with the
black bell; a state bedchamber? (no: keep it to halls); the gargoyle gallery; the trophy hall of Velscour's standards; the blood font
chamber; the library of the Dark Lord (spines as black bands, few); the storm terrace; the crypt of the spire; the armoury of the
lord; the sigil hall; the dark organ loft. Silhouettes: the spire's pinnacles and flying buttresses against the storm and the moon;
lightning forks (built as stepped pixel runs, no rotated sprites); the whole castle below in silhouette; Phobos's lights far below;
storm clouds rolling with lit edges; the black bell's belfry against the sky; gargoyles on a parapet; banners of the flame horns in
the gale; rain sheets (thin dithered diagonal bands only).

##### Large background objects (15, monumental)
1 the throne on its porphyry dais under a canopy of thorned iron (empty); 2 the black bell in its open belfry, cracked; 3 a great
tracery window open to the storm; 4 the dark organ with black pipes; 5 a flying buttress with a gargoyle; 6 the flame-horn standard
pylon; 7 a porphyry stair of state; 8 the blood font under a black baldachin; 9 a bat-wing vaulted bay with a pendant; 10 a black
iron gate of thorns (frame and a raised grille, never a leaf he walks past); 11 a pinnacle cluster; 12 a statue of a winged nightmare
on a plinth (black stone, dull); 13 the spire's crown with the storm; 14 a black-glass reliquary wall; 15 a collapsed bay with the
storm behind.

##### Large showpieces (12)
1 a black candle-tree of iron with every candle in a cup (flames); 2 a gargoyle on a pedestal; 3 the Dark Lord's armour on a stand
(empty, black and crimson: not a figure, clearly an empty stand); 4 a reliquary cabinet of black glass; 5 an altar of thorns with a
black chalice; 6 a black chandelier lowered on its chain (flames); 7 a lectern of black iron with a bat-wing book rest; 8 a brazier
of crimson fire on a tripod of thorns (flames); 9 a porphyry sarcophagus; 10 a standard of the flame horns on a weighted base; 11 the
cracked black bell lowered on a sling, its clapper beside it; 12 a throne-side table with a decanter and a goblet (dull, no gold
dots).

##### Scenery motif pool (65: ~36 floor, ~14 wall, ~8 ceil, ~7 front)
Floor: black iron candlesticks (candles in cups, flames); porphyry urns; a thorned-iron chair; a velvet footstool; a black-glass
vase; a gargoyle fragment; a small porphyry column on a base; a black lacquer chest; a weapon stand of the lord (blades UP); a pair
of black boots? (no: no clothes on the floor); a carpet roll; a shattered stained pane? (no: the Chapel's; a shattered black-glass
pane); a fallen vault boss; a storm puddle under a window; a candelabrum fallen; a crimson-glass lamp on a stand (flames); a bat-wing
screen; a reliquary box; a skull in a black cup? (no: the deco's skullCandles; a thorned crown on a cushion instead); a goblet
stand; a tall black vase with dried thorn; an hourglass of black glass (not the deco's hourglass); a throne footstool; a writing
desk of black wood; a globe of the dark realm? (no: the Observatory); a censer stand; a font? (no: the deco's font); a black bell
small on a stand; a standard base; a fallen flame-horn boss; a velvet bench; a broken pinnacle; a guardian statue's foot; a stone
coffer. Wall: a flame-horn shield; a black sconce with a candle in a cup (flames); a crimson-glass lamp bracket (flames); a bat-wing
plaque; a black iron mask? (no masks); a torn velvet hanging; a portrait frame with the canvas slashed? (no: the deco's portrait);
a thorned iron grille; a gargoyle head spout; a reliquary niche; a lightning-cracked mirror? (no: the Mirrors); a chain staple with
a lock; a carved sigil roundel. Ceil: a black chandelier small; a cage lantern; a velvet swag; a pendant boss; a chain with a hook; a
censer on a chain; a hung standard; a bat-wing lamp. Front: glass shards (dull), thorn sprigs, a fallen candle in a cup, rubble,
a velvet fold.

##### Extras (26)
Decals (~12): lightning scorch; rain runs from tracery; cracks with black glass; blood-dark veining stains; wax drips; soot; a
crimson glow? (no glow decals: light is the engine's); thorn shadows? (no); frost from the high air; a claw-scratch; a sigil burn;
a dust drift. Trims (~6): a porphyry doorway frame with a flame-horn ogee head round a 72 x 42 opening (frame only); a bat-wing
cornice; a thorned-iron cresting; a dais step end; a pinnacle finial; a gargoyle corbel. Columns (~5): a porphyry column with a
black capital; a clustered black pier; a thorn-twisted iron column; a column of black glass in iron bands; a broken column up to 130.
Lights (3): a black-iron torch bracket (wrapped pitch head, flames); a crimson-glass lantern (flames); a candle bracket with cups
(flames).

##### Scale (px)
Throne seat 22..28 on a dais of two or three 16 px steps, back 120..160 (bgobj); candle-tree 70..100; gargoyle on pedestal 60..90;
armour stand 64..70; organ 200..320 (bgobj); black bell 60..120 (large), 160+ in the belfry (bgobj); tracery windows 120..200;
doorway 72 x 42; halls 288..336.

##### Do not repeat
The existing deco of `tools/art/deco/spire.mjs` (wing, candelabra, font, seated, gargoyle, kneeler, boneThrone, urn, skullCandles,
coffin, hourglass, roses, batBanner, portrait, batSconce, demonSkull, sigilShield, swag, batChandelier, censer, longBanner,
skullLantern, stubs, petals: new designs only); the Keep's oxblood, linenfold, gilt and tapestry; the Chapel's blue and gold glass and
painted ribs; the Lab's obsidian; the Castle Approach's basalt; the generic `assets/collections/spire*`.

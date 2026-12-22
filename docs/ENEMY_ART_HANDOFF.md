# Enemy art handoff for Claude Fable and Opus

14 December 2026 · Gallowswood opening route

> **The knights have moved** (22 December 2026). The thirty-five knights that are not lords were begun again on
> `tools/art/foes/panoply/`; the plate-rig sets described below are history for them, and the `_axeknight.mjs` kind of
> painter is no longer baked. See "The panoply" at the end of this file.

## Which enemies changed

Use the first possible encounter with each distinct kind. Combine authored foe entities with the seeded results of `makeSlots` in `src/enemies.js`. Follow woods_0 through woods_4, sorting west to east by spawn x within each room. Check scenario overrides and skip bosses, repeats and the eight earlier studies. This is a reproducible route convention. Platform choices, vertical detours and aggro can change the order a player actually sees.

| # | Room / x | Enemy | Kind | Family | Design and pose cue |
|---|---|---|---|---|---|
| 1 | woods_0 / 786 | Thistledown | `thistle` | plants | Forked tufts define the direction of drift. |
| 2 | woods_0 / 882 | Carrion Crow | `crow` | bats | Pitch the beak down and curl the claws under the body. |
| 3 | woods_0 / 945 | Tumble Bramble | `bramble` | plants | Interlace the spinning briars around berry clusters. |
| 4 | woods_0 / 1512 | Screech Bat | `screecher` | bats | Separate long ears from violet wing membranes and expand the throat on the cry. |
| 5 | woods_0 / 1749 | Gallowswood Lycan | `lycan` | lycans | Layer a slate mane behind the articulated muzzle. Check the jaw on the howl. |
| 6 | woods_1 / 189 | Blood Tick | `tick` | insects | Spread jaws across two distinct five-tick crouch drawings. |
| 7 | woods_1 / 265 | Pall Moth | `moth` | insects | Draw both hind wings first so the paired eyespots read on the forward wings. |
| 8 | woods_1 / 281 | Mourner | `mourner` | zombie | Frame the face with a violet veil and a broken brass edge. |
| 9 | woods_1 / 557 | Puffball | `sporepod` | plants | Open the pore above a leafy cup. Keep the cup grounded. |
| 10 | woods_1 / 896 | Bat Cloud | `batswarm` | bats | Four hand-keyed wing grids per small bat keep the cluster legible. |
| 11 | woods_2 / 267 | Gallows Footpad | `footpad` | rogues | Separate the hood and mask from the moss sleeves and leather chest. |
| 12 | woods_2 / 442 | Gravewalker | `walker` | zombie | Expose ribs and bony fingers between two hanging cloth strips. |
| 13 | woods_2 / 680 | Grindylow | `grindylow` | merfolk | Widen the fin collar around a compact face. |
| 14 | woods_2 / 936 | River Nix | `nix` | merfolk | Sweep the eel crest away from the circlet. |
| 15 | woods_2 / 1624 | Hedge-Knife | `hedgeknife` | rogues | Break up the dark hood and arm with contrasting wraps. |
| 16 | woods_2 / 1691 | Tusk Boar | `boar` | beasts | Split the raised tusks against a heavy coat and shoulder mantle. |
| 17 | woods_3 / 172 | Waylayer | `waylayer` | rogues | Use the low cap and scarf to give the smaller figure its own profile. |
| 18 | woods_3 / 347 | Poacher | `poacher` | rogues | Separate the feather, fur mantle and bracer from the bow arm. |
| 19 | woods_4 / 533 | Harpy | `harpy` | bats | Push the head forward of the crest, add a gold collar and split the tail. |
| 20 | woods_4 / 706 | Root-Gnawer | `rootgnawer` | ghouls | Frame the teeth with the root mantle. |

## Carry the earlier studies forward

The Grey Wolf and seven follow-ups were separate previews excluded from the opening twenty. All eight are now integrated as described below. The seven were Walking Yew, Vampire Bat, Lycan Whelp, Blood-red Shield-bearer, Knife-thrower, Burnt Walker and Fire Adept. Do not count an adult Lycan as the Whelp or substitute a Screech Bat for the Vampire Bat.

Start a new design with the character brief, the hero at gameplay size, the biome references and `docs/ART_BIBLE.md`. Reserve the old rendering for comparison. Recover the skeleton, anchors, pose names and event timings from code. The wolf study used hand-drawn pixel clusters for folded ears and throat, then moved the paws farther apart in the stride. Keep the stock pose solver and check the bite against hit index 2 across the seven clips and 45 timeline entries. Apply that thinking to a Yew's planted roots during a slam, a Whelp's muzzle during a swipe or a bat's wing tip at the clip boundary. On humanoids, check the bracer against the torso at release. A good idle can hide a missing hand during the attack.

## Paint an enemy on the existing rig

1. Find the kind in `tools/art/foes/<family>.mjs` and follow its imports. For this batch the plant and insect drawings live in `_seedpods.mjs`, flying creatures in `_nightwings.mjs`, aquatic and ghoul heads in `_wildfaces.mjs`, and the boar in `_beast_big.mjs`. Lycan work is in `lycans.mjs`. The two undead use `tools/art/zombie.mjs`. Preserve the shared solver, clip order, anchors and gameplay events. Gate each override by kind, especially when a boss uses the same painter.
2. Block the silhouette on the integer grid. Choose a single identifying shape visible against dark stone and bright sky. Work from the foot or flight origin out to the spine, skull and extremities. Draw far limbs in shadow, then the trunk, near limbs and face. Overlap joints by enough pixels to survive the longest reach. Keep negative space between legs and around the jaw.
3. Use the master ramps and a consistent light. Group shadow, local colour and light into connected shapes. Reserve the brightest pixels for the focal plane. Give metal short hard breaks, cloth broader folds, fur tapered clumps. Match the hero's value separation at 1× before adding stitching or jewellery. Check both facings.
4. Bind details to the solved part. In `rogues.mjs` inspect `headOf` and `dressRoad` for head and costume work. Keep a cuff on the forearm and a collar on the chest. Redraw the contour for foreshortening. Avoid rotating a finished bitmap. Keep cloth or ear follow-through small enough to expose the attack contact point.
5. Read anticipation, contact and recovery consecutively. The Tick's two wind-up slots used to read alike. Giving each its own drawing keeps the original 5 + 5 ticks while making the jaws spread before the lunge. This can change packed frame names and locations. Never infer a timing change from atlas coordinates.

## Bake and verify

Start on a clean branch and record the baseline commit. For one family run e.g. `node tools/bake_packs.mjs foe_bats` from the repository root with the existing manifest present. Repeat for each affected pack. For the standalone zombies use `node tools/bake.mjs` in a clean checkout and inspect the wider diff. This batch used scoped calls to the family bakers with pack polish before atlas build, and the standalone zombie baker with its own build. Keep the emitted PNGs and corresponding `assets/art.json` entries together. Preserve zombie gib references, shot data and unrelated atlas fields. Never edit packed pixels manually.

Run this against the pre-change commit with the revised assets in the working tree. Substitute the baseline and exact kind list on future passes.

```sh
node tools/check_enemy_art.mjs e579149b1ead7e153862721fbeb64c0256770eb5 thistle crow bramble screecher lycan tick moth mourner sporepod batswarm footpad walker grindylow nix hedgeknife boar waylayer poacher harpy rootgnawer
```

The checker reads the project's baked PNG format, validates clip metadata and frame counts, resolves new frame references and compares unaffected cropped pixels and origins in touched atlases. It permits repacking. It cannot judge drawing quality. A separate visual comparison should align the two origins on a common ground line and use the same tick modulo the sum of clip durations. Keep a fixed camera and nearest-neighbour enlargement. Show the polished output at 1× and 3×, with original left and revised right. Avoid recentering each frame, which conceals foot slide.

## Review record and next pass

Two independent reviewers checked shape and motion. The first review flagged the crow, tick, moth, Mourner, Footpad, Gravewalker, boar, Poacher and Harpy. The second left the Gravewalker unresolved. The third accepted the revised anatomy and cloth separation. Both reviewers approved the full set. A separate scope check caught a shared change to Brood Mother. Its original rendering was restored and verified.

Across nine atlases, 148 clips retained their timing and combat metadata. Of 782 timeline entries, 754 differed in pixels or origin. Repeated drawings and effects can remain identical. The regression command checked 1,736 unaffected frame keys. These are atlas checks and staged animation reviews. A live gameplay pass remains useful.

For future work, capture a real encounter on both light and dark backgrounds and test crowded spawns on a phone. Watch wing clearance under low ceilings, planted feet on slopes and hand position at projectile release. Ask one reviewer to identify each enemy from its silhouette and a second to identify the contact frame without labels. Record failures by kind, clip and tick. Fix the largest silhouette or timing-read issue first, rebake, then rerun both reviews. Stop after three passes and hold any unapproved work for review.

## Road to Phobos · encounters 21–30 · 14 December 2026

Continue the west-to-east route after Root-Gnawer. Exclude relic-gated side trips and already counted kinds. Brood Mother was outside the first batch. She is an ordinary rare air spawn in `src/foes/bats.js` and appears in the seeded woods_7 slots, so she belongs here.

| # | Room / x | Name | Kind | Painter and design |
|---|---|---|---|---|
| 21 | woods_5 / 984 | Weir Warden | `weirwarden` | merfolk.mjs · reed crown, brass brow and layered fin collar |
| 22 | woods_6 / 1032 | Moonhowler | `moonhowler` | lycans.mjs · scarred long muzzle, independently keyed jaw and silver hackles |
| 23 | woods_7 / 481 | Brood Mother | `broodmother` | bats.mjs · folding ears, crimson membranes and distinct clinging pups |
| 24 | woods_8 / 666 | Lank Ghast | `lankghast` | ghouls.mjs · hollow skull, exposed ribs and bony shoulder spurs |
| 25 | woods_8 / 1511 | Will-o'-Wisp | `willowisp` | wisps.mjs · asymmetric flame with a trailing tip driven by lean |
| 26 | woods_9 / 1306 | Spire Wasp | `wasp` | insects.mjs · paired glass wings, banded abdomen and faceted eye |
| 27 | phobos_gate / 1629 | Lantern Watchman | `watchman` | soldiery.mjs · lit chamber under the fist and a masked face |
| 28 | barbican_1 / 265 | Blood-red Halberdier | `redhalberd` | soldiery.mjs · sallet, swept plume and split red mantle |
| 29 | barbican_1 / 2328 | Wall Archer | `wallarcher` | soldiery.mjs · hood and fletching behind the shoulder |
| 30 | barbican_7 / 166 | Blood-red Swordsman | `redsword` | soldiery.mjs · ridged steel helm and trailing cloth |

The Warden and Ghast also share `_wildfaces.mjs`. The Phobos changes are restricted to four looks in `dressGate`. Keep the far accessories behind the torso, the collar and head under the near arm and the lantern light tied to the solved far fist. Give the pitched and prone death keys their own horizontal drawings when the gear drops. Check the last solid frame before dissolve. A vertical plume on a fallen body escaped the idle and attack preview.

Round one flagged the guards' death poses, the Watchman's occluded lamp, the short feline muzzle and the Wisp's symmetrical flames. Round two passed both art and motion review after those changes. All seven baseline PNGs matched main byte for byte. The following check covered 69 clips, 338 timeline entries and 1,363 unchanged frame keys. Review was performed on staged atlas playback. Live encounters remain untested.

```sh
node tools/check_enemy_art.mjs cfe0632dfa8056c91c07f2a375f6d450b827a29e weirwarden moonhowler broodmother lankghast willowisp wasp watchman redhalberd wallarcher redsword
```

For the next batch continue after the Swordsman in barbican_7. Recheck the room links and any encounter overrides against the current revision before choosing the next kinds.

## Streets of Phobos · encounters 31–40 · 14 December 2026

Continue after barbican_7. The city branches, so use DISTRICTS order in src/phobos.js to break ties between the Barbican, Chainmarket, Cinder Quarter and Rookeries. Within each district retain room registration order and sort by spawn x. The Champion appears in repeated normal slots despite the family name lords. The Chain Duke himself is excluded.

| # | Room / x | Enemy | Kind | Painter family and visual cue |
|---|---|---|---|---|
| 31 | barbican_8 / 182 | Cutpurse | `snatcher` | cutpurses · ochre face wrap and coin pouch |
| 32 | barbican_9 / 117 | Blood-red Crossbowman | `redbow` | soldiery · closed steel visor and red fletching |
| 33 | chainmarket_5 / 258 | Blinker | `blinker` | magi · violet rune hood, orbiting lights and robe stitching |
| 34 | chainmarket_7 / 169 | Chain Duke's Champion | `chainchampion` | lords · broad dark shoulder guard with gold links |
| 35 | chainmarket_8 / 190 | Bravo | `bravo` | cutpurses · feathered cap, moustache and white ruff |
| 36 | chainmarket_a / 405 | Chain Duke's Slaver | `chainman` | cutpurses · high hood, brass grille and sash clasp |
| 37 | chainmarket_d / 197 | Roof-runner | `roofrunner` | cutpurses · lit goggles and green scarf |
| 38 | cinder_2 / 201 | Pitch-thrower | `pitchlobber` | cutpurses · bronze lenses, breathing mask and back canister |
| 39 | cinder_2 / 354 | Ash-risen | `ashrisen` | citydead · fractured skull, exposed embers and charred ribs |
| 40 | rookeries_7 / 270 | Fence's Bruiser | `bruiser` | cutpurses · scarred scalp, stubble and studded leather |

### Extending the street rigs

In `tools/art/foes/_market.mjs` each profile is an integer grid anchored to the solved neck. Use a primary ramp for volume and a contrasting material for the silhouette cue. Register only the intended kind in the family's definitions before returning D. Retain the previous callbacks. Place distant cloth and equipment in under, the head and chest in mid, and arm trim in over. Interpolate from the near elbow to wrist for cuffs. Keep the fingers and release point clear. Compare the brightest shoulder against the face at gameplay size before adding trim.

The first review caught the Champion's stacked silver shapes, an unreadable Roof-runner face, a missing Bravo cap in death, and the Pitch-thrower switching to a fallen head during release. The second round approved the revisions. Use `fallenPose` as the reference for these tracks. The gone flag also appears when throwing a pot or emerging from ash. Inspect the flat head and forward pitch before drawing the horizontal profile. Review release, recovery and the last opaque death frame separately. Check the Blinker during dissolve and the Roof-runner at leap apex. The motion reviewer also verified Ash-risen's rise after the complete rebake.

All five original PNGs and their frame tables matched the baseline. The staged render check covered 59 clips, 336 entries and 1,210 unchanged frame keys. Live gameplay remains untested. From the repository root, rebake foe_cutpurses, foe_soldiery, foe_magi, foe_lords and foe_citydead with the filtered pack command above, then run

```sh
node tools/check_enemy_art.mjs 267effbaa269d8b05daf0919ac8d9416caf0501f snatcher redbow blinker chainchampion bravo chainman roofrunner pitchlobber ashrisen bruiser
```

Resume after the Bruiser in rookeries_7 and check the remaining Rookeries rooms before Barracks Ward.

## Barracks Ward and Bone Yards · encounters 41–50 · 14 December 2026

No new eligible kind appeared after the Bruiser in the remaining Rookeries slots. Continue through Barracks Ward and the Bone Yards using district order, room registration order and spawn x. The captain, standard-bearer and lich are regular spawned enemies in the lords family. Keep the district bosses out of this list.

| # | Room / x | Name | Kind | Painter family and identifying shape |
|---|---|---|---|---|
| 41 | barracks_2 / 428 | Knight-Captain | `knightcaptain` | lords · crowned greathelm and arched scarlet plume |
| 42 | barracks_2 / 727 | Iron Ward Swordsman | `ironsword` | soldiery · swept gilt crest with a steel socket |
| 43 | barracks_2 / 1008 | Blood-red Spearman | `redspear` | soldiery · mail hood, visor and scarf ends |
| 44 | barracks_4 / 176 | Iron Ward Halberdier | `ironhalberd` | soldiery · forward peak and swept rear fin |
| 45 | barracks_6 / 238 | Hanged Man | `hanged` | citydead · hollow eye, knotted rope and torn shirt |
| 46 | barracks_9 / 456 | Iron Ward Standard-bearer | `standardbearer` | lords · finial helm and stitched banner |
| 47 | barracks_a / 174 | Blood-red Sergeant | `sergeant` | soldiery · short red brush and barred visor |
| 48 | boneyards_2 / 249 | Grave-hound | `gravehound` | citydead · exposed skull, spinal ridges and separate jaws |
| 49 | boneyards_2 / 469 | Lich | `lich` | lords · three-point crown and luminous ribbed robes |
| 50 | boneyards_3 / 260 | Ossuary Guard | `boneguard` | soldiery · bone mask and skull pauldron |

### Lessons for the next rig

Use `tools/art/foes/_ward.mjs` for the neck socket, prone profile, shoulder and knee layers. Keep the callbacks on the selected looks. The Ward wears grey and gold, while the city soldiers wear blood red. Give each helmet its own outline even when the metal ramps match. Check the join between any swept plume and the rear rim at 1× in idle, block and attack. A single transparent column made the Swordsman's crest appear detached. The revision extends a socket from the crest into the helmet.

For a cloth emblem follow `lords.mjs`. Shade the symbol inside the banner polygon using the projected cross-bar width and flap offset. Suppress embroidery on edge-on cloth. A fixed screen-space emblem floated over the spearhead during thrust. Inspect the full rally and thrust, including their narrowest frames.

The Grave-hound uses its own body axis and four IK legs in `citydead.mjs`. Attach the dorsal spines to the shoulder along the local back axis. Keep the skull on the neck endpoint, key the jaw separately for open bite and recovery, and check the flat and buried poses. Preserve the bite event and foot targets.

Both reviewers approved round two. The three original atlases matched main by PNG hash and metadata. The check below covered 61 clips, 322 timeline entries and 597 unaffected frame keys. Reviews used staged baked frames. Live gameplay remains untested.

```sh
node tools/check_enemy_art.mjs 34eadb49b406ee134d0fd96d53a21d33d60aaf32 knightcaptain ironsword redspear ironhalberd hanged standardbearer sergeant gravehound lich boneguard
```

Resume after the Ossuary Guard in boneyards_3. Recheck the remaining Bone Yards and the Drowned Wharf against the current room data.

## Bone Yards to Mages’ Rise · encounters 51–60 · 14 December 2026

Follow the remaining Bone Yards slots after boneyards_3, then the Drowned Wharf, Tanners’ Steps and Mages’ Rise. Keep district order as a tie-breaker for branches. The Skull Knight is a regular spawn in the lords family.

| # | Room / x | Name | Kind | Family and design cue |
|---|---|---|---|---|
| 51 | boneyards_5 / 214 | Skull Knight | `skullknight` | lords · horned bone helm and skull pauldron |
| 52 | wharf_2 / 271 | Drowned | `drowned` | citydead · trailing weed, waterlogged face and exposed ribs |
| 53 | wharf_3 / 453 | Sluice Guard | `sluiceguard` | soldiery · green scarf and steel brim |
| 54 | wharf_5 / 185 | Rime Magus | `rimemagus` | magi · ice crown and frost embroidery |
| 55 | tanners_2 / 195 | Blood Acolyte | `bloodacolyte` | magi · pointed crimson hood and lit casting sleeve |
| 56 | tanners_2 / 1402 | Plague-dead | `plaguedead` | citydead · asymmetric swellings and ragged jaw |
| 57 | tanners_4 / 824 | Garrotter | `garrotter` | cutpurses · crooked hood and crossed leather straps |
| 58 | magesrise_2 / 480 | Blind Augur | `blindaugur` | magi · knotted blindfold and ochre robes |
| 59 | magesrise_3 / 461 | Ward-weaver | `wardweaver` | magi · curved mantle and hand-centred sparks |
| 60 | magesrise_4 / 271 | Rise Warden | `risewarden` | soldiery · royal blue visor crest and fletching |

### Painting related enemies without losing their identities

See `tools/art/foes/_wharf.mjs`. Each entry combines two master ramps with a grid anchored to the solved neck. Add only selected looks in each family. Keep the old under, mid and over callbacks. Attach hanging layers to the far shoulder and hip, align the face after applying nod offsets, and attach the sleeve and magical details to the solved near arm. Leave the original gameplay markers and timing intact. Check the five families together after rebaking, especially effects layered over the hand.

Review one found the Acolyte's collar and casting arm merging. A darker far shoulder and a narrow highlight from elbow to wrist separate them. The shared prone shape also lost the red hood, so the fallen pose now has its own horizontal hood and face opening. Check the last opaque pose before dissolve. The Augur's blindfold needed a dark band and visible knot. The Ward-weaver initially resembled the earlier Blinker. Swap tall points for a curved mantle and move the sparks from the head to the casting fist. Compare the ward and attack frames to confirm that the existing ring and spell remain legible.

Both critics approved round two. Baseline PNGs and atlas metadata matched main. The regression check covered 52 clips, 298 entries and 1,245 unaffected frame keys. The reviews used staged baked playback. Live gameplay remains untested.

```sh
node tools/check_enemy_art.mjs c0ccf60a5f9458ad1c42d9c660c78ffc90d36f86 skullknight drowned sluiceguard rimemagus bloodacolyte plaguedead garrotter blindaugur wardweaver risewarden
```

Resume after the Rise Warden in magesrise_4. Check remaining Mages’ Rise rooms before moving on to Dukes’ Row.

## Phobos to the Marble Cloister · encounters 61–70

Follow the last three new Phobos spawns, the Vesper Road and the Grand Entrance. Take the gallery to the Cloister Walk and Fountain House. Drop south into the Stair Foot, head west into the Tomb Walk, then return to the Stair Foot and drop to the Well Shaft. This puts the eastern Bone Bowman before the first Knitbones. The direct lower door from the hall is sealed. The upper branch from the fountain gives another possible order.

| # | Room / x | Enemy | Kind | Family and identifying feature |
|---|---|---|---|---|
| 61 | magesrise_6 / 419 | Storm Magus | `stormmagus` | magi · forked cowl and lightning embroidery |
| 62 | dukesrow_7 / 270 | The Black Knight | `blackknight` | lords · deep plate and lit visor |
| 63 | dukesrow_7 / 459 | Duellist Duke | `duellistduke` | lords · coronet, feather and gold slashed sleeves |
| 64 | road / 1854 | Larder Rat | `rat` | beasts · pink ear rim, lifted muzzle and coiled tail |
| 65 | hall / 170 | Gate Corpse | `guard` | zombie · broken brim, torn mantle and visible ribs |
| 66 | cloister_0 / 856 | Squire | `squire` | knights · moss plume, nasal bar and mail skirt |
| 67 | cloister_1 / 488 | Stone Cherub | `cherub` | bats · fragmented gilt halo and carved curls |
| 68 | cloister_2 / 984 | Bone Bowman | `bonearcher` | bones · folded hood and curved band |
| 69 | cloister_2 / 456 | Knitbones | `knitbones` | bones · cracked crown and shoulder spines |
| 70 | cloister_4 / 88 | Rainspout Grotesque | `grotesque` | bats · fluted cheeks, hooked stone scrolls and a deep brow |

### Lessons for mixed rigs

In `_court.mjs` bind the Phobos portraits to the neck and trim to the forearm. Match brightness against the whole silhouette. The first Black Knight pass drew attention to the wrist. Darkening the cuff and leaving one steel edge directs the eye to the slit.

Keep the Larder Rat overrides in `_beast_small.mjs` separate from the shared rat definition used by the Rat King. In the raised windup the rump tangent turned the tail under the floor. Anchor a short curl at the rump for those extreme poses and return to the chain solver during the lunge. Compare all five attack keys on one ground line. Leave enough grid rows above the skull to draw the pink ear inside a dark rim. Check the snout against the near paw on contact.

The standalone Gate Corpse in `tools/art/zombie.mjs` has separate head, torso, arm and detached-part tracks. Keep the torn mantle on the shoulder and the exposed ribs on the torso. Check the missing-arm and headless clips as well as the normal walk. For the Squire in `knights.mjs` draw the plume in helmet coordinates. In `bones.mjs` retain the independent jaw and eye anchors, shade the Bowman's hood in separate folds and follow the brow with the gold band. Check Knitbones through collapse, heap and reconstruction. In `bats.mjs` keep the Cherub's halo relative to its head and the Grotesque's cheek scrolls on its pitched face. Leave room for the expanding cheek and the water spout.

Both critics approved round two. The Gate Corpse remains the subtlest redesign. All seven baseline PNGs and metadata matched main. The check covered 65 clips, 386 timeline entries and 2,527 unchanged frame keys. Review used staged playback of baked frames. Live gameplay remains untested.

```sh
node tools/check_enemy_art.mjs d6b7f8fd5fb3d43f91a6e3adf3420880236f01da stormmagus blackknight duellistduke rat guard squire cherub bonearcher knitbones grotesque
```

Resume in cloister_4 after the Rainspout Grotesque at x=88. Check the Belfry Flitter before leaving the room.

## Shipping the original eight studies

The Grey Wolf, Walking Yew, Vampire Bat, Lycan Whelp, Blood-red Shield-bearer, Knife-thrower, Burnt Walker and Fire Adept now use their reviewed painters in the game. These are the eight exclusions in the numbered route. They apply to existing spawns everywhere. No encounter placement was added or removed.

Use `_grey_wolf.mjs` through the beasts registry, `_woodland.mjs` for the two forest painters that remain there (the Whelp moved back on to the lycan rig, see the last section), and `_gateward.mjs` for the four Phobos costumes. Keep these assignments after kind construction and before baking. Do not copy the original preview family files wholesale. They predate the numbered batches. Preserve the Vampire Bat's unclipped downstroke and the Whelp's smear. On the Knife-thrower, keep the current long knife and grip from the live kit when applying the new look.

Seven kinds matched the archived previews by cropped pixels and origins on every timeline entry. The Knife-thrower retains the newer equipment drawing, so 28 entries differ from that preview. The fresh bake preserved timing and events across 51 clips and 267 timeline entries, with 2,349 unaffected frame keys verified. Run from the root against the baseline below.

```sh
node tools/check_enemy_art.mjs 29fa5b4028e446182d21e6ef773b142d83c59b47 wolf treant vampbat lycanwhelp redshield knifeman burnt emberadept
```

## Marble Cloister 71–75 | Claude Fable / Opus handoff

Continue after Bell-Head in cloister_e. These are first appearances by room order, excluding bosses and previously rebuilt kinds. Edit the painters under tools/art/foes, then regenerate the family atlas and its assets/art.json entry together. Preserve the existing pose keys, origins, durations, hit events and spawn logic.

- cloister_4 / flitter / Belfry Flitter (bats). Use a compact face grid with pitched ears, ember eyes and blue-black crow membrane. Leave room for the ear tips on the upstroke. Check both wing extremes and keep the eye shut in the hurt pose.
- cloister_6 / gargoyle / Gargoyle (bats). Build swept horns, fins and fangs in the nodding head frame and carve overlapping chest plates along the spine. Round one lost the eye against the wing and foreclaw. In round two draw the head last, separate with a dark contour and advance it progressively with wing extension. Check the attack hit frame against both dive frames at native size before adding finer chips.
- cloister_9 / thornvine / Thorn Lash (plants). Sample the moving stem and use its local perpendicular for the winding strand, alternating ivory barbs and berry clusters. Check the split tip against the background at full reach. Adjust spacing along the curve if the barbs merge on recoil.
- cloister_a / rollingbust / Marble Bust (heads). Map curls, gilded laurel, folds and brooch through the sculpture pivot P. Compare upright and quarter turns for slipping jewelry. Simplify the smallest folds first if the marble planes blur.
- cloister_e / bellhead / Bell-Head (heads). Project crown handles, gilded flutes and a verdigris rim through at(t,s) so accents follow the bell swing. Preserve the dark opening around the clapper. Check both toll extremes before increasing patina.

For future enemies compare the baked idle, anticipation, contact, recovery and death at equal scale. Ask separate art and motion reviewers about silhouette separation and attachment drift. Both approved this batch after the Gargoyle revision. Verify all clips and compare unrelated atlas pixels against the base with a fetched parent commit available.

`node tools/check_enemy_art.mjs 207e85ecfec4f09291c2f478835e8f58d8445d7a flitter gargoyle thornvine rollingbust bellhead`

The isolated three-family check covered 34 clips, 136 timeline entries and 890 unchanged entries.

## Bulwark Knight repaint · 15 December 2026

`shieldknight` now has its own painter, `tools/art/foes/_bulwark.mjs`, registered as `KINDS.shieldknight` in `knights.mjs`. The other thirteen knights are untouched.

Its skeleton copies the hero's torso, thigh and shin from `tools/art/hero.mjs`, so the belt, hip and knee fall on the hero's lines. The great helm, shield, gauntlets and sabatons are hand-pixelled grids. The plates are drawn as contours in the space of the bone they ride on. The mantling and scabbard hang on springs driven by the clip's real head and hip motion.

Lessons for the next rig:

- Root motion is taken as a frame is left. A foot planted through an advance must be drawn `adv` pixels further back in every later frame.
- Put the hip and the shield on whole pixels, and hold angles constant in idle and walk. Otherwise parts that only ride along re-rasterise and boil.
- A raised heel pivots on the ball of the foot: lift the ankle 2 px and keep the toe row on the floor.
- Draw separation lines on the shadow side only. All-round rings made a dark hole in the chest.

Reviews:

- Round 1: both critics asked for revisions.
- Round 2, animation: everything was approved except the heel pivot, the bash recovery's sword, the cut's step-out and some foot polish. Those are fixed in `81fe8e7` but have not been re-reviewed.
- Round 2, pixel art: the review was not completed.

Known open item: the shield is drawn face-on, a three-quarter cheat kept from the old knight. Foreshortening it to 40–50% of its width, as far as the breastplate is turned, would match the body.

Timing, root motion, hit boxes and death events are unchanged:

```sh
node tools/check_enemy_art.mjs e002542 shieldknight
```

The check covers 7 clips, 41 timeline entries and 577 unchanged frame keys.

## Lycans repaint · 15 December 2026

`lycan`, `moonhowler` and `lycanwhelp` are all drawn by `tools/art/foes/_lycan_rig.mjs` again (the Whelp's separate painter in `_woodland.mjs` is gone). The skeleton, pose words, clip order, durations, hit frames and boxes are unchanged; the body painter, the coats, several poses and the heads are new.

- **Three coats per kind**, set in `lycans.mjs`: `R`/`si` the flank, `SD`/`sdi` the saddle and mane, `BL`/`bi` the breast. The Lycan is wolf-grey under a slate saddle; the Moonhowler near-black plum (`NIGHT`) with a `SILVER` mane; the Whelp the Lycan's colours on a lean build with its own small paws (`PUPHANDS`, `PUPFEET`).
- **The coats' values are set by hand.** `bake()` passes `_polish = { lift: 0, spread: false }`, so the finishing pass only cleans and glints. Without it the pass lifts every tone a step and the shadows go.
- **Fur is locks, not triangles**: `lock()` is a tapered tongue with a lit and a dark edge; each mane lock is its own part so it gets a separation line. Band edges are cut on the slant in the bone's own space, so they ride with the limb.
- **The root sits on whole pixels** (`solve`), and `py` lifts the body by whole pixels. The idle holds its trunk angle so nothing boils; only the chest, arms, claws, ears and tail change.
- **Tells**: `gl: 'n' | 'f' | 'b' | 'e'` puts a hard spark on the claws or in the eye on the last held frame of a tell. `dust: 1` throws the burst at the Moonhowler's fists. Smears are solid three-tone tapers (`smear()` here, not the kit's dithered one) and must end on the blow: the bites' at the jaws.
- A round chest shows as a plate when the arms are thrown back. In the howl the chest is drawn narrower, unlit, and broken by the three ruff locks.
- Deaths break up in 3 px chunks (`melt`), not the kit's checker.

Reviews: two critics, two rounds. Round 1 both asked for revisions (mane, coat value, howl plate, manacle, whelp forelegs; smear placement, bite and hurt silhouettes, walk bob, chain). Round 2 both approved all three kinds. Their last notes (the Moonhowler's tail curve and broken rim, mane spines, shorter bite smears, the scar across the blind eye, the howl chest) are applied unreviewed.

Open, knowingly: the body leaves its collision box during the bite, the smash and the Whelp's snap (the entity does not move in a blow); the Moonhowler's smash box is taller than his collapsed body on its second active frame (the burst marks the impact; the box is unchanged); the up and down heads are still sheared from the level head rather than drawn.

Planted pads drift at most 0.83 px against the clips' ground speed (rounding). The check covers 31 clips and 156 timeline entries:

```sh
node tools/check_enemy_art.mjs 407411d lycan moonhowler lycanwhelp
```

## The garrison on the plate rig · set 1 · Axe Knight, Halberdier, Great Knight · 15 December 2026

The order of the whole repaint, as the owner set it: every knight and humanoid first, three at a time, each set
reviewed by the two critics (`docs/CRITICS.md`, at most three rounds), then a PR and a merge before the next set
(the garrison, then the lords, the knights of other families, then the humanoid families: soldiery, gaol, rogues,
cutpurses, magi, casters, the servants who are people, the city dead). After that, every other enemy, area by area in
the order he meets them, still three at a time.


Every knight and humanoid is being repainted in sets of three, each set reviewed, merged and followed by the next.
The old models of a set are deleted from `knights.mjs` as it lands (helm and weapon painters included).

`tools/art/foes/_plate.mjs` is the Bulwark Knight's rig opened up: `plateRig(cfg)` takes a metal ramp, a build
(`k` grows the bones, `wide` / `chest` / `armW` the plates, never the pixels), a hand-pixelled helm grid, hooks for
cloth (`back`, `skirt`, `over`, `crest`, `front`), a weapon painter and springs, and returns `solve`, `figure`, `P`,
`stepFoot` and `kindOf`. `collapse()` is the garrison's 14-frame death on its fixed clock. Each kind is one file:
`_axeknight.mjs`, `_halberdier.mjs`, `_greatknight.mjs`, registered in `knights.mjs` as `KINDS.<id> = kind()`.

What the reviews taught:

- The oath-light is three pixels (cyan, white core, cyan) with a dimmer one under it, and it needs dark steel all
  round it. Next to a specular it reads as part of the highlight.
- One helm profile per knight. A strong shear between the level and nodding grids reads as two different helms.
- A sword's smear is the sector its edge swept about the fists (`fanOf` / `drawFan`), not a crescent hung off the
  point. Keep it mostly dither; a solid sector reads as an axe head.
- A carried weapon must be continuous from idle to walk to wind-up. The Great Knight rests his point on the floor,
  walks with it a hand off the floor, and heaves it up from there.
- Hit boxes are a contract (the checker compares them), so the pose is fitted to the box: put the point where the
  box ends on the frames that hurt, and keep the pelvis over the body box in a lunge.
- A thrown axe is spawned by the runtime at y -22 for the low skim whatever `pt` says, so the hand opens there.
- Give each kind its own death: the Axe Knight goes over backwards, the Halberdier folds forward over his pole, the
  Great Knight falls full length. The loose helm stays in profile (`nod`, `air`, `rest` grids).

Reviews: three rounds. The animation critic approved all three in round 2, the art critic approved all three in
round 3. Changed after the last review and not re-reviewed: the fan smear thinned to mostly dither, the same fan
given to the halberd's sweep, the low throw's streak removed.

Known open items: the Great Knight's shins are slim under his torso and his walk's upper body moves little; the
Halberdier's rivets drift off their grid when the torso turns; a one-pixel heel tick on the trailing sabaton in a
few frames. Live review was by frozen frames in real rooms (armoury, keep, cloister), not by play.

```sh
node tools/check_enemy_art.mjs 16c29b6 axeknight halberdier greatknight
```

The check covers 19 clips, 131 timeline entries and 494 unchanged frame keys.

## The garrison on the plate rig · set 2 · Lancer, Flail Knight, Arbalest Knight · 15 December 2026

`_lancer.mjs`, `_flailknight.mjs`, `_arbalest.mjs` (the `crossbowman` kind). Their old helms (frog, barbute, morion)
and weapons (lance, flail, crossbow) are gone from `knights.mjs`. Review sheets for any foe kinds beside Straker come
from `node tools/foe_sheets.mjs <out dir> <base revision> <kind> ...` (lineup old against new in both facings, two
rooms, boxes and anchors, clips with root motion carried, and a group lineup), baked live from the painters.

- Lancer: a tilting helm, a wine jupon, a lance with a vamplate lit on top and dark under. He couches it level to
  run, skids, and dies prone along it with the butt jammed in the floor. The vamplate is its own layer with a dark
  ring, cut about the shaft at each snapped angle, so it is the same cone on every frame.
- Flail Knight: a T-visored helm, a spiked pauldron, a ball on a chain of constant length. The pauldron follows the
  arm only while it hangs; raised, it stays upright on the shoulder (turned with the arm it laid its spikes across
  the chest as noise). In death he is dragged down by the ball and folds over his knees; the ball lands last.
- Arbalest Knight: a combed morion, a padded jack, a goat's-foot lever drawn in dark steel at an angle to the tiller
  (parallel to it, the two read as one doubled stick). He kneels to aim level, low-high or high, and sits and slumps
  in death, the morion tipping off his brow before it rings on the floor.

What the reviews taught, beyond set 1:

- A walk's planted foot swims when the ankle sits at fractional x: the foot is floored while the sheet (and the game)
  carries the root rounded. Put planted ankles at `x0 - round(adv * i)` and lift the heel about the toe on heel-off
  (`plant()` in `_arbalest.mjs`). `stepFoot` in `_plate.mjs` is left alone so other kinds keep their pixels.
- Anything fixed to a weapon (a vamplate, a lever) has to be drawn at every angle the weapon takes, not only the
  level and upright ones.
- Loose things keep falling: a ball on a chain cannot rise again while the body collapses.
- The flail's `slam` event point is up at the chain, outside `slam()`'s floor search; the runtime now raises the dust
  at the far end of the lash's last blow box (`B.flailknight.ev`).

Reviews: three rounds. Round 1 both critics asked for revisions on all three; round 2 the art critic approved the
Lancer and the Arbalest Knight, the animation critic the Flail Knight and the Arbalest Knight; in round 3 both
approved all three.

Known open items: the Flail Knight's windup f0 keeps two or three short light ticks on the chest; on diagonal frames
the Lancer's vamplate is told from his thigh plate only by its dark ring; the Lancer's helm is large for his frame; aim1 snaps its bolt to 18.4°, not the runtime's 22°; the
span lever is faint at 1x; the Arbalest Knight's kneeling body box (runtime, 54 px) stands above his kneeling head.
Live review was by frozen frames in real rooms and a short fight in the cloister, desktop and phone size.

```sh
node tools/check_enemy_art.mjs 7b68fef lancer flailknight crossbowman
```

The check covers 22 clips, 148 timeline entries and 485 unchanged frame keys. Next set: Hollow Champion, Executioner
Knight, Banner Knight.

## The garrison on the plate rig · set 3 · Hollow Champion, Executioner Knight, Banner Knight · 15 December 2026

`_hollowchamp.mjs`, `_executioner.mjs`, `_bannerknight.mjs`. The old winged helm, hood, coronet, estoc, heading axe
and banner painters are gone from `knights.mjs`. The knights' atlas grew toward 2048 px tall, so it packs 2048 wide
(`new Atlas(2048)` in `knights.mjs`, about 2048 x 1020).

- Hollow Champion: a duellist in black steel, a low helm with one swept fin, a torn wine cloak, an estoc; the
  oath-light at the joints. The lunge is a flèche (push off, air, land, the rear foot stepping up). Cut down the
  first time he comes apart into a heap of plate; the light in the fallen helm's slit pulses while the heap can be
  struck (death f6-f9, the runtime's box `[x-20, y-26, 40, 26]`), goes out on f10 (where `die()` jumps when it is
  struck) and lights again as reform draws the pieces back up on threads of light.
- Executioner Knight: the broadest of the line, a hood of oxblood-black wool with the light in its eye holes, a hide
  jerkin over black mail, near-black breeches, a bearded heading axe as long as he is. The axe head stays on the same
  pixels in the floor from the bite (chop f3) to the end of the wrench; only the haft and the body move. He kneels
  to die and the hood caves in on nothing. He opts out of the polish pass's lift (it climbed the hood to raspberry)
  from his own `extra` hook.
- Banner Knight: a herald's tabard with sleeve flaps and the bell on the chest, a taller helm with a crown band, a
  plume spray, a 22 x 26 banner on a crossbar. In death the pole comes down forward over him with the banner still
  on it, a shroud over his back.

What the reviews taught, beyond sets 1 and 2:

- Two thin strokes off a helm read as ears or antennae at 1x; a crest or wing is one shape, low, lit on its edge.
- A light next to the helm on a hunched pauldron reads as a second face.
- A lunge that travels must leave the floor or step: a planted foot carried 26 px by root motion skates.
- A long telegraph frame must be a different pose from idle (chamber the weapon), or the warning cannot be seen.
- A weapon stuck in the floor keeps its pixels while the body hauls on it.
- A strikeable heap needs a visible signal (the light) and must lie inside its box.
- Livery and stance make a knight distinct as much as the helm: the first Banner Knight read as the Axe Knight's coat
  in the Lancer's stance.
- The polish pass lifts the top tone of every ramp; a kind with a deliberately dark material opts out.

Reviews: three rounds. Round 1 both critics asked for revisions on all three. Round 2 the animation critic approved
all three and the art critic the Hollow Champion and the Banner Knight; the Executioner's hood was darker than the night
sky behind it and his breeches vanished into the wainscot. Round 3 the art critic approved him with a lit hood crown,
a mantle edge and a leather front to the near leg. Changed after the last review and checked by eye only: the Banner
Knight's bell hangs upright in the cloth under the level pole.

Known open items: the Hollow Champion's cape snaps from lunge f6 to idle, reform f7 to f8 moves a sabaton 1 px, and
his folded cloak and fallen estoc reach a few px past the heap's strike box. The Executioner is dark at 1x by design:
the back of the hood has the night sky's value and reads by its lit crown, and his legs rest on the near leg's 2 px
front plane (widen it to 3 if a room's base is darker); the raised sleeve crosses the hood in chop f2. The Banner
Knight's jab stamps its front foot 7 px from f1 to f2 and drags the rear toe 4 px on the recovery; the rally's spark
(a contract point) lands on the helm, not the finial. Live review was by frozen frames in real rooms and a short fight
in the cloister, desktop and phone size.

```sh
node tools/check_enemy_art.mjs efb4a68 hollowchamp executioner bannerknight
```

The check covers 20 clips, 141 timeline entries and 507 unchanged frame keys.

## The garrison on the plate rig · set 4 · Bell Warden, Squire, Hammer Knight · 16 December 2026

`_bellwarden.mjs`, `_squire.mjs`, `_hammerknight.mjs`. The old bell helm, nasal helm, horned helm, bell-maul, short
sword, buckler and war hammer are gone from `knights.mjs`.

- Bell Warden: armour cast in the castle's bronze, a helm that is a bell (the lip flared front and back, a loop on
  the crown, the oath-light in a cut cross), a bell on a long haft. The toll puts the bell's lip on the floor on the
  frame the ring goes out. To die he rocks like a struck bell and kneels in vigil over the maul; the helm rings down
  on its lip.
- Squire: a boy in harness, a nasal helm over a mail coif, a moss tabard, a short sword and a buckler (a rim, a dark
  face, a boss). Quick: a trot, a stab, a hop back that leaves the floor. Knocked flat on his back to die, the
  buckler rolling away on its rim.
- Hammer Knight: the siege-breaker in black steel, a barrel helm with a bull horn rooted at its side and curled up
  over the crown, a square-headed war hammer. He leans on the hammer to die; it slips and he falls across it.

What the reviews taught, beyond sets 1 to 3:

- The rig's pauldron lames and dome, turned with a raised or crossing arm, make the tick noise on a chest. A kind
  that needs a plain chest turns them off (`pauldron: 0`) and paints its own pauldron in two planes.
- A horn or a fin grows from the side of the helm and stays low; anything rising straight off the crown reads as
  ears or a spike.
- A floor impact's frame is the one the event fires on: the weapon meets the floor there, not a frame later.
- A buckler is a rim, a face and a boss; a plain ellipse reads as bread.

Reviews: two rounds. Round 1 both critics asked for revisions on all three; round 2 both approved all three. Changed
after the last review and not re-reviewed: the Hammer Knight's pound f6 sets the hammer down where idle has it (it
popped 3 px), his horn tapers to a 1 px tip, and the first half of the pound f2 band breaks into
dither.

Known open items: the Bell Warden's toll f3 fan reaches 8 px past the box (the ring covers that floor); the Squire's
nasal reads more as the helm's edge than as a bar at 1x, and his head and torso lead the 8 px body box on the stab
(the pelvis stays inside); the Hammer Knight's pound f2 band still hints at a scythe across the haft at 1x, its
trailing dither reaches 10 px behind the box, and his rear sabaton slides 2 px from f1 to f2. Live review was by
frozen frames in real rooms and a short fight in the cloister, desktop and phone size.

```sh
node tools/check_enemy_art.mjs 0a109acf bellwarden squire hammerknight
```

The check covers 16 clips, 106 timeline entries and 549 unchanged frame keys. Next set: the Javelineer (the last of
the garrison), the Knight-Captain and the Black Knight (the first lords on the plate rig, through `PLATE` in
`lords.mjs`).

## The garrison and the first lords on the plate rig · set 5 · Javelineer, Knight-Captain, Black Knight · 16 December 2026

`_javelineer.mjs` closes the garrison. `_knightcaptain.mjs` and `_blackknight.mjs` are the first lords on the plate rig:
`PLATE.<id> = kind()` in `lords.mjs` bakes them into the lords' sheet through the garrison's `bakeFamily` and puts
their clips in the Phobos form (object events, `rel` for a missile's point, `speed` for the walk; `adv` only plants the
feet and is not kept). The old knight harness is gone from `knights.mjs` (only the missiles are painted there now), and
the lords' old Phobos defs for these two are gone. Both sheets are packed 1536 wide so they stay under 2048 on a side.

- Javelineer: a kettle hat over a face void with the oath-light's one cyan glint, a moss tabard, a quiver of javelins.
  He holds the javelin low and angled up so it reads as a short spear; the javelin is 23 px because the thrown `jav`
  frames must stay pixel-identical. The throw releases from the fist on the event, and he draws the next from the
  quiver. To die his hat flies off a hollow gorget and the javelins spill from the quiver.
- Knight-Captain: a living officer in plate, a great helm crested red with a gilt cross, a red tabard with his host's
  chevron, a two-handed sword. He drives the sword into the floor and kneels, topples back, and the sword is left
  standing.
- Black Knight: black plate edged in gilt, a horned helm (the horns rooted at the temples in horn, not plate), an
  ember for an eye, a broad bearded axe brought over the top. To die he collapses forward over the axe, smoke rising
  from the sight.

What the reviews taught:

- A smear reads as motion when it is a dither sector with its apex at the hands, broken over the first third. A solid
  shape hung off the point reads as part of the weapon (a pennant, a sail, a scythe); a cloth-coloured smear reads as
  a flag. Paint it in the blade's own steel ramp.
- A streak behind a thrust is one tapered 1 px line on the shaft's axis; lines above and below it make a trident.
- A raised arm on a tell must not cover the helm's sight: the sight is what the player watches on that frame.
- Lords die in different ways. Four now kneel and fall; the next should crumple, topple stiff or be blown back.
- A recovery steps the front foot back with a lifted frame; a flat foot moved between frames skates.

Reviews: two rounds. Round 1 both critics asked for revisions on all three; round 2 both approved all three.

Known open items: the Javelineer's three spilled javelins on death f3 fly parallel (they could tumble), and his poke
and throw settle 2 px back to idle; the Knight-Captain's f2 dither has a flat top edge, and his gilt pommel touches the
chevron in idle; the Black Knight's far horn tip is a 2 px nub on the dome, his fallen axe head reads a little like a
second helm, his gauntlets merge into the crown on the attack tell, and his death smoke is faint over bookshelves.
Live review was by frozen frames in real rooms and a short fight, desktop and phone size; the roster reports knights
14 moved and lords 7 moved, 0 bad.

```sh
node tools/check_enemy_art.mjs a4b183d9 javelineer knightcaptain blackknight
```

The check covers 20 clips, 120 timeline entries and 774 unchanged frame keys. Next set: the Skull Knight, the Chain
Duke's Champion and the Iron Ward Standard-bearer, the rest of the plate lords.

## The plate lords · set 6 · Skull Knight, Chain Duke's Champion, Iron Ward Standard-bearer · 16 December 2026

`_skullknight.mjs`, `_chainchampion.mjs`, `_standardbearer.mjs`, through `PLATE` in `lords.mjs`. The adapter that bakes
plate-rig kinds into a Phobos family is shared (`_plated.mjs`: `unplated(DEFS, PLATE)` and `bakePlated(prefix, PLATE,
atlas, meta)`); the city's dead use it too. The plate rig takes a kind's own limbs and torso outline (`cfg.arm`, `leg`,
`hand`, `prof`) for a fighter who is not in plate.

- Skull Knight: the Ossuary Guard, a living death-cult knight in bone-white plate warmed to ivory, a great helm with
  one slit broken by a nasal bar, a black kite shield with the Guard's skull, an arming sword held on the shoulder by
  its hilt. He falls back like a felled tree, the shield stuck point-down like a headstone, and lies as a tomb effigy.
- Chain Duke's Champion: the pit fighter, bare-armed in a sleeveless mail shirt over a gut, the ochre sash, a kettle
  helm over a beard, an iron ball on a chain of rings and bars that keeps its length (the painter clamps it). He
  whirls it overhead (four frames of tell) and slams it into the floor on the held frame. He falls on his face with
  his head on his outstretched arm, the ball past his hand.
- Standard-bearer: grey plate edged in gilt, a sallet with a bevor, a spear-standard with a gold flag laced along the
  pole. He thrusts it couched, and rallies by driving the butt into the floor. To die he stays on his feet clinging to
  the pole as it tips, and goes over backward with the colours.

What the reviews taught, beyond set 5:

- A white pointed helm with two eye holes reads as a hood with a real-world meaning. Give it one horizontal sight with
  a nasal bar, a band at sight level and a blunted point, and warm the white.
- The impact frame holds the weapon on the floor; a ball that lands a frame late never lands.
- Measure a chain from the fist the arm actually reaches, not from the target it was asked for.
- A prone figure needs a side-on head, an arm with planes and a hand, and its weapon clear of the head.
- Bright plate is darker in its body than at its edges; keep the hero the brightest thing on screen.

Reviews: two rounds. Round 1 the art critic asked for revisions on all three and the animation critic approved the
Skull Knight and asked for revisions on the other two; round 2 both approved all three. Changed after the last review
and not re-reviewed: the Champion's recovery frame lifts its feet (front 3 px, rear 2 px) so it steps, and the
Standard-bearer's rally tell puts his toes on the floor.

Known open items: the Skull Knight is brighter than the hero (mean about 103 against 62), his hilt is small at 1x, and
his raised arm crosses the face on the 2-tick attack f2; the Champion's hanging ball sits over his near shin in idle
and walk, and his gut is only just visible; the Standard-bearer's fallen flag lies flat as a gold strip rather than
draping, his upturned helm reads round, and his rally fist only reaches the crown (the rig's limit). Live review was a
short fight with the three, desktop and phone size; the roster reports lords 7 moved, 0 bad.

```sh
node tools/check_enemy_art.mjs 465335c5 skullknight chainchampion standardbearer
```

The check covers 17 clips, 100 timeline entries and 142 unchanged frame keys. Next set: the Duellist Duke and the Lich
(the last lords) and the Charnel Knight (the first of the city's dead on the plate rig).

## The last lords and the first of the city's dead · set 7 · Duellist Duke, Lich, Charnel Knight · 16 December 2026

`_duellistduke.mjs` and `_lich.mjs` finish the lords: every lord is now on the plate rig and `lords.mjs` holds only the
`PLATE` list and the lich's skull bolt. `_charnelknight.mjs` is the first of the city's dead on the rig (`PLATE` in
`citydead.mjs`, through `_plated.mjs`); the city's dead pack 1536 wide like the lords and the knights. The elements'
families (frost, deep, demons) take plate-rig kinds too: `bakePlatedAs` copies a clip's own `meta: { ... }` (their
`hit` list, single `box`, `at` points) as it stands.

- Duellist Duke: a lean, vain nobleman in a slashed violet-and-gold doublet, a coronet, a ruff, a short black cloak
  lined violet, rapier and main-gauche. He keeps an en garde guard, lunges with the off arm flung back, catches a
  blade on the main-gauche with a spark and ripostes three ticks later. To die he puts a hand to his breast, lets the
  blades fall, sits and lies back; the coronet rolls off.
- Lich: a crowned skull over a black fan of collar edged in gilt, a rotted green robe with a gold stole and a ragged
  red hem, a bone staff with a talon-held orb, floating over a dithered pool of grave-light, the hem riding the bob a
  beat late. He kindles a skull of light at his hip and throws it from his fingers; to summon he drives the staff into
  the floor. To die the light fails, he drops out of the air, the robe empties and sinks, the skull falls out of the
  collar and the crown flies.
- Charnel Knight: a dead knight in rusted, earth-caked plate, a barbute whose T shows the skull's teeth and one green
  light, ribs bare through a tear at the chest, grave-green rags, a notched sword carried low. He claws up out of the
  earth (a gauntlet, a bone hand, the helm, the shoulders, levering up on the sword) and shambles with a dragged foot.
  To die the harness drops, the helm falls off with the skull inside and the light goes out, and he sits in a heap.

What the reviews taught, beyond set 6:

- A walk whose swinging foot never leaves the floor row skates, however its planted foot holds. Lift the swing foot
  clear (4–5 px) and land the heel only where that foot plants.
- A float reads when the hem rides the bob; a pinned hem under a bobbing body is a cut-out sliding along.
- A dome under a helm in the helm's own ramp reads as a second head; flatten shoulders into lames and open a gorget gap.
- A dark figure's legs need a lit plane down the near leg and a lit lining edge on the cloak, or they sink into the
  wainscot.
- A point rising behind the skull (a collar, a fin) reads as an ear; keep it rounded and below the crown band.
- Rust stays off the openings of a helm.
- Give the blade its length rather than stretching the lunge past the body box.

Reviews: two rounds. Round 1 the art critic asked for revisions on all three and the animation critic approved the
Charnel Knight and asked for revisions on the Duke and the Lich; round 2 both approved all three. Changed after the
last review and not re-reviewed: the rust patch under the Charnel Knight's eye slot is bare iron.

Known open items: the Duke's knees-up legs make a tall dark tent on death f4–f5, and his dying rapier's tip hangs
6–7 px off the floor on death f1 (the rig's angle steps); the Charnel Knight's f3 smear is a little boxy at the tip,
two lone rust pixels and one lone earth pixel remain, and the polish pass warms his lightest rust; the Lich's collar
reads partly as a cowl, and a lone green pixel sits on it on death f2. Live review was a short fight with the three
(the Charnel Knight spawned out of the earth), desktop and phone size; the roster reports lords 7 and city's dead 8
moved, 0 bad.

```sh
node tools/check_enemy_art.mjs d9a9f130 duellistduke charnelknight lich
```

The check covers 19 clips, 102 timeline entries and 398 unchanged frame keys. Next set: the Glacier Knight, the
Barnacle Knight and the Hell Knight, through `bakePlatedAs` in their own families.

## The elements' knights · set 8 · Glacier Knight, Barnacle Knight, Hell Knight · 16 December 2026

`_glacialknight.mjs`, `_barnacleknight.mjs` and `_hellknight.mjs` are the first plate-rig kinds in the elements'
families (frost, deep, demons), through `bakePlatedAs`: each clip gives that family's own form (`hit` as a list of
frames, one `box`, `at` points) in its `meta`. A plated kind that still throws the family's own missile keeps a
shots-only stub in its place (`unplated`), so the Hell Knight's wave of fire bakes pixel for pixel as it did. A kind's
finishing-pass setting rides on its own `extra` (`meta.kinds[id]._polish`), which `bakePlatedAs` now keeps. The review
sheets (`tools/foe_sheets.mjs`) read the elements' clip form and a `move` clip for the walk, and name the Phobos form's
events.

- Glacier Knight: plate glazed in pale ice a step short of white, a frozen surcoat hung with icicles, a square great
  helm with rime on the crown, a breath ridge and one sight, a violet crystal boss inside the cheek; a kite shield of
  dark clear ice and a rimed lance with a crystal head. He gathers behind the shield to brace, thrusts with one streak
  laid off the shaft, and charges in a skater's lunge kicking up snow. To die he freezes white, the ice bursts off,
  the shield breaks in three and the bare plate topples like a statue, the helm flying ahead to lie on its side.
- Barnacle Knight: a drowned knight in blue-grey iron, verdigris and slime only in the hollows and the lower legs,
  barnacle cones with dark mouths clustered toward the back, weed at the nape, belt and skirt, one yellow-green
  fish-eye in a bucket helm's slit. He hauls his anchor across, heaves it overhead and brings it down crown first, a
  smear swept round his shoulder. To die the water pours straight down out of the visor, the gorget and the elbows
  and he sinks into his pool, the helm last.
- Hell Knight: black plate read by its cool lit edges and ink seams, coals glowing in the gorget, elbows, waist and
  knees, a furnace helm with three slits and a ribbed ram's horn curling low, a greatsword with a red-hot edge. The
  sword goes up behind the helm and comes over in one ember smear to bite the floor where his wave of fire runs on.
  He does not give ground when hurt. To die the coals gutter, the plate sinks into a heap of cooling ash under a
  wavering wisp of smoke and the helm tumbles off in front.

What the reviews taught, beyond set 7:

- Black plate reads by its edges, not by its glow: a 1–2 px cool lit edge on every upper-front plane, an ink gorget
  gap and an ink seam round the arm. Put the heat in the joints so it parts the pieces too.
- Paint a fouled knight's metal first; the sea, the slime and the weed go in the hollows. A figure that is all green
  on its lit planes is a fish-man.
- A crystal or a fin standing off the back of a helm at sight height is an ear. Keep it inside the outline.
- A heavy weapon that falls 70 px between two frames needs a smear swept about the shoulder through both positions;
  a fan about the fists shades only the corner ahead of them.
- The finishing pass lifts a kind's lightest tone a step. A kind painted short of white, or meant dark, opts out.
- Water out of a visor falls; an arc reads as vomiting.

Reviews: two rounds. Round 1 the art critic asked for revisions on all three (the Glacier's fin read as an ear, the
Barnacle as a fish-man, the Hell Knight's plate as one dark mass) and the animation critic approved the Glacier and
the Hell Knight and asked for a revision on the Barnacle (a hit-frame smear that did not read, a 180° flip into the
tell); round 2 both approved all three.

Known open items, the critics' optional polish: the Glacier Knight is still a little brighter than the hero (ice; the
greaves and shield face could go a step down) and pops from charge to idle (no frame for it in the contract); the
Barnacle Knight's anchor ring and stock sit at chin and chest height in the plate's own grey, a tangle at 1x (lower
it 3–4 px, a step darker), and the cones at the front of his crown can read as two spikes; the Hell Knight's horn is
a closed round coil that can read as an earmuff at 1x (open the tip forward and down, notch the ridge), his upper body
is busy with stacked plate lines, and the near arm hides the waist coal at idle. Live review was each spawned next to
the hero on desktop and phone size; the roster reports frost 11, deep 12 and demons 10 moved, 0 bad.

```sh
node tools/check_enemy_art.mjs 632ef966 glacialknight barnacleknight hellknight
```

The check covers 17 clips, 92 timeline entries and 1131 unchanged frame keys. Next set: the Hollow Harness (the
spectres' Pack takes plate-rig kinds through `bakePlatedAs` too), the Iron Ward Halberdier and the Iron Ward Swordsman.

## The empty harness and the Iron Ward · set 9 · Hollow Harness, Iron Ward Halberdier, Iron Ward Swordsman · 16 December 2026

`_hollowplate.mjs` is the first plate-rig kind in the spectres' Pack (`_dead.mjs`): `spectres.mjs` has `PLATE` and bakes
it in its place in the kind order through `bakePlatedAs`, its clips in the Pack's own form (`fire`, `at`, `blink`,
`adv`). A stub keeps the count of frame names the old painter took (`plated: 28`), so every later spectre keeps its
frame names; drop it when the rest of the family moves to the rig. His thrown sword (`_fx.sword`) is repainted as his
own blade at eight headings. `_ironhalberd.mjs` and `_ironsword.mjs` are the first soldiers on the rig (`PLATE` in
`soldiery.mjs`, through `bakePlated`); the soldiery now packs 1536 wide. `tools/check_enemy_art.mjs` takes
`<kind>.<clip>` for one clip whose pictures change while its timing and meta may not (`_fx.sword`).

- Hollow Harness: an empty suit of dark marble-grey steel, a step down its ramp. An egg-shaped armet with a lit ridge
  and a beaked visor floats two rows over an open gorget, broad pauldrons over a short cuirass, three rows of nothing
  at the waist, faint teal light only in the slit. The pieces hang apart and settle a step behind each foot. He draws
  the blade behind the armet, hurls it end over end, waits empty-handed and catches it point up before his face. To
  die the harness bursts and falls as separate pieces, the armet coming to rest on its back.
- Iron Ward Halberdier: a drilled foot soldier of General Varkoth's Ward in grey plate with gilt, a sallet with a
  swept tail, bevor and gilt comb, the Ward's chevron, tassets over hose and a lit knee, tall brown boots, a Swiss
  halberd carried slanted across. Cocked over the shoulder, over the top, level through the chest and down to the
  knee. To die he reels, the halberd slips and topples across his shins, he sits hard and lies back.
- Iron Ward Swordsman: the same company and ramp, a comb morion over a face with a chin strap, a kite shield with the
  gilt V, an arming sword. The tell lays the sword behind his head with the shield thrust out; the cut goes over the
  rim and down. He blocks with the shield to the brim. To die he flings the arm up, drops the sword, kneels on the
  shield's point and pitches face-down onto it as the morion rolls ahead.

What the reviews taught, beyond set 8:

- A round helm as wide as the cuirass is a bobble-head; an empty harness needs its helm smaller than the shoulders,
  taller than wide, with a ridge and a visor that projects. On the floor it must read as a shell, not a head.
- Two men of one company share one ramp and one set of body lines: hip, shoulder and knee at the same rows. A 16-row
  helm over a 4-row stretch of hose reads as a dwarf.
- A projectile the hero must dodge needs a near-white edge at every heading.
- Two men of one company dying side by side must not die alike: vary the beat, not only the props.
- A death's first frame must not repeat the tell's silhouette.

Reviews: two rounds. Round 1 the art critic asked for revisions on the Harness (the round head) and the Halberdier
(the dwarf proportions) and approved the Swordsman with should-fixes (too bright, the Halberdier's death); the
animation critic approved all three with should-fixes (a sliding throw, a death that copied the tell). Round 2 both
approved all three.

Known open items: a 1 px seam between the Harness's pauldron and cuirass would part the top into two plates; the
Swordsman's dropped sword lands about 18 px behind his hand in six ticks, as if flung; the Halberdier's last blow
stops at the knee because his box allows no lower. Live review was each spawned next to the hero in the Barracks on
desktop and phone size; the roster reports spectres 11 and soldiery 13 moved, 0 bad.

```sh
node tools/check_enemy_art.mjs 62a51d55 hollowplate _fx.sword ironhalberd ironsword
```

The check covers 19 clips, 101 timeline entries and 642 unchanged frame keys. Next set: the Blood-red Spearman, the
Wall Archer and the Blood-red Shield-bearer, the first soldiers he meets in the Barbican.

## The Barbican's blood-red line · set 10 · Blood-red Spearman, Wall Archer, Blood-red Shield-bearer · 16 December 2026

`_redspear.mjs`, `_wallarcher.mjs` and `_redshield.mjs` are the first of Velscour's blood-red city line on the plate
rig, the soldiers Straker meets first in the Barbican. The owner's way is one soldier in liveries, so they share one
blood-red tabard with the gilt V, mail and brown boots, and are told apart by their heads and their arms. The arrow
and the bolt are untouched.

- Blood-red Spearman: a mail hauberk under the tabard, a mail coif in offset links round a stubbled face under a plain
  iron cap, a long ash spear with a leaf head held at the hip. He draws the spear back along his hip, steps deep and
  jabs level with one streak off the shaft. To die he is blown off his feet and thrown back, the spear spinning up and
  landing along him.
- Wall Archer: a steel kettle hat over a red hood, grey gambeson sleeves, a short tabard, a quiver of red-fletched
  arrows, a yew longbow whose limbs flex and keep their length. A half draw, a long hold at the jaw, the loose with the
  string hand flying back past the ear, the next arrow drawn from the quiver. To die he puts a hand to his chest, the
  bow topples away, he sags to his knees and slumps onto his side, the quiver spilling.
- Blood-red Shield-bearer: the line's big man in a visored sallet and greaves behind a blood-red tower shield with the
  gilt V and brass studs, a short bright sword over the rim. He hunches behind the shield, steps and shoves with his
  whole body behind it; he blocks with the shield grounded before him. To die the shield slams flat and he falls
  face-down across it.

What the reviews taught, beyond set 9:

- One company reads by its livery and is told apart by its heads and its arms; keep each man's device clear of his
  own arm at rest.
- Mail at this size reads only as a regular rhythm of 2 px links offset by row, lit on the upper front; a flat grey
  is a cloth hood.
- A shove's blow box is the shield: put the rim on the box front for the whole window, or the hero is shoved by air.
- A dropped weapon falls the way it will lie, and never through the floor.
- Two men who stand together must not die alike: the Spearman's fall on his back left the Wall Archer a crumple.
- A bow draw has a half draw before the hold, or the tell has nothing to build from; the next arrow comes from the
  quiver, not out of the air.

Reviews: two rounds and a third set of fixes. Round 1 the art critic approved all three with should-fixes (the V
under the Spearman's arm, a flat grey coif, the Archer's draw with no half draw); the animation critic asked for a
revision of the Shield-bearer (his shove box was 4 px of air, his dropped sword sank into the floor). Round 2 the art
critic approved all three with one must-fix on the Archer (the hood's opening read as an empty face) that was fixed
without a third look; the animation critic approved the Archer and the Shield-bearer with should-fixes (the kneeling
toes, the hip at 35) and asked once more for the Spearman's pelvis to stay over the body box on the lunge. Those three
fixes were made and checked by measurement, not by a third review.

Known open items: on the Spearman's lunge the pelvis is inside the body box, but his chest still leans past it; the
Archer's dead head reads as a hooded head only by its seam and one jaw pixel, and his death spreads from about x -45
to x 84; the Shield-bearer's shield is drawn in front of his legs when he lies dead, and the gentler walk bob that
came with his hip fix was not reviewed. Live review was each spawned next to the hero in the Barbican on desktop and
phone size; the roster reports soldiery 13 moved, 3 shoot, 0 bad.

```sh
node tools/check_enemy_art.mjs de2d9f7b redspear wallarcher redshield
```

The check covers 16 clips, 89 timeline entries and 332 unchanged frame keys. Next set: the Blood-red Halberdier, the
Blood-red Swordsman and the Blood-red Crossbowman, the rest of the Barbican's line.

## The Barbican's blood-red line, the rest · set 11 · Blood-red Halberdier, Blood-red Swordsman, Blood-red Crossbowman · 16 December 2026

`_redhalberd.mjs`, `_redsword.mjs` and `_redbow.mjs` finish the Barbican's blood-red line on the plate rig. They wear
the company's tabard with the gilt V, mail and brown boots, and like the first three are told apart by their heads and
their arms. The bolt is untouched.

- Blood-red Halberdier: a comb morion over a dark mail coif, a young face with a dark moustache, a glaive with a back
  hook on a haft taller than he is, its butt grounded at rest. A tail-guard tell with the blade low behind him, the
  wheel over the top, and a chop from level through the chest to the knee; the haft slides through his fists for the
  reach (`p.slide`). To die he clings to the grounded pole and slides down it, it tips away, and he folds face-down
  over his knees.
- Blood-red Swordsman: a broad-brimmed kettle hat over a mail aventail, a brown beard, a broad clipped falchion. He
  rests the blade on his shoulder, lays it back at arm's length with the free hand thrust out, wheels it over the top
  and cuts down across the chest; a band swept by the whole blade (`drawSweep`) carries the back half of the cut. To
  die he loses the sword, dives after it, falls a hand short, and the hat rolls on ahead.
- Blood-red Crossbowman: a tall cabasset over an old grey-bearded face. He kneels to aim with the stock at his cheek,
  the loose turns the spanned prod to a straight bar, and he spans again on his knee, the bow nose-down with his toe in
  the stirrup and the claw on the string. To die he looses at the sky, drops to his knees and falls back over his
  heels; the bow lies on its butt and a prod tip, the cabasset upturned behind him.

What the reviews taught, beyond set 10:

- Six men of one company need six heads: two grey beards under two tall pointed hats read as one man twice.
- Reach comes from the grip, not the pelvis: slide the haft through the fists and keep its length.
- A grounded pole stays put while the hands slide down it.
- A face-down heap reads as a man by its boots, a knee, the brim on the floor; a hump with a crest and a snout of
  gloves is an animal.
- A dropped crossbow needs its prod and string to read as a cross; a fallen hat needs its own height above the floor.
- A cut carried straight down needs a band swept by the whole blade; a fan from the point alone barely shows.

Reviews: two rounds. Round 1 the art critic asked for a revision of the Halberdier (his head matched the
Crossbowman's, his heap read as an animal) and approved the Swordsman and the Crossbowman with should-fixes (the gilt V
hidden at rest on all three, a peaked-cap hat, the reload and the fallen bow); the animation critic asked for
revisions of all three (the glaive and the falchion short of their boxes, the pole sinking, the falchion buried, the
cabasset clipped under the floor). Round 2 both approved all three.

Known open items: the morion's comb rises about 1 px off the crown, so at 1x it reads partly as a kettle hat; the
Halberdier's face-down cheek is a dull oval and his soles read as wedges at 1x, and his haft dips 1.5 px into the
floor on hurt f1; the Swordsman's push-off foot jumps 21 px back from the dive to the lie; the Crossbowman's upturned
cabasset reads as a funnel, his dead head is lost under his arms, and his front foot slides 2 px into the stirrup.
Live review was each spawned next to the hero in the Barbican on desktop and phone size, and all six of the line
together; the roster reports soldiery 13 moved, 3 shoot, 0 bad.

```sh
node tools/check_enemy_art.mjs 9d0a7386 redhalberd redsword redbow
```

The check covers 15 clips, 93 timeline entries and 335 unchanged frame keys. Next set: the Drowned Bosun, the Tide
Priest and the Mad Astronomer.

## The scattered people, the deep and the cold · set 12 · Drowned Bosun, Tide Priest, Mad Astronomer · 16 December 2026

`_bosun.mjs` and `_tidepriest.mjs` (deep) and `_astronomer.mjs` (frost) repaint three of the people scattered through
the elements' areas, on the plate rig in cloth (`cfg.arm`, `cfg.leg`, `cfg.hand`, `cfg.prof`). The harpoon, the
geyser, the meteor and the sigil still bake from the old defs through shots-only stubs and are untouched.

- Drowned Bosun: a dead sailor, waterlogged, in a navy reefer open on a striped jersey, a red watch cap, a bosun's call
  on its lanyard, grey-blue skin and a milky eye. He cocks the harpoon over his shoulder with the free hand aimed,
  throws, and draws the next from the sling at his far shoulder. To die the sea runs out of him in thin threads from
  his cuffs, hem and cap, he sits down hard in the wet and goes over on his back.
- Tide Priest: a living priest of the drowned in sodden kelp-green vestments, a hemp-net stole with a pearl shell, an
  old bearded face in a plain hood, a staff crowned with a bone-pale conch. He raises it with a bent knee, drives it
  down, and the water runs along the floor at the hero. To die the sea takes him: he melts into a spill, and his empty
  robe lies in it, hood down, with the stole and the staff.
- Mad Astronomer: a stooped bald scholar with a ragged white fringe, a brass loupe band and a frost-tipped beard, in a
  deep-blue robe with clustered four-point stars, a staff crowned with a glass globe in an armillary ring. He heaves
  the globe overhead (the sleeve fallen to the elbow, the fist above his crown) and the meteor answers. To die he
  staggers back onto his back as the globe shatters past his feet and a thread of starlight rises.

What the reviews taught, beyond set 11:

- Water out of a mouth is vomit; let the sea drain from the whole man in thin straight threads.
- Stripes on a dead chest are ribs unless they run edge to edge under cloth and stay below the loudest mark.
- A smooth oval behind the ear is an earmuff; hair is a ragged fringe in the hair's own whites with wisps.
- A raised arm needs its elbow and a forearm; one sleeve straight up the back of the head is a hood or a pillar.
- A hood's dark opening on a heap is an eye, and a ringed pearl beside it is the second; turn the hood over.
- A carried staff lifts off the floor between plants, and what falls stays where it lands.

Reviews: two rounds. Round 1 the art critic asked for revisions of the Bosun (the water from his mouth read as
vomiting, the jersey as ribs) and the Astronomer (his hair read as an earmuff) and approved the Tide Priest with
should-fixes; the animation critic approved all three with should-fixes (a harpoon flipping into the recovery, a
floating toe, a skating front foot, a carried staff on the floor, props sliding after the fall). Round 2 both
approved all three; the art critic's one must-fix on the Astronomer's raised arm was made without a third look, as
it allowed, and two small should-fixes followed (the Bosun's stripes dimmed under the lapels, the Priest's hood
turned over and the pearl moved off it).

Known open items: the Bosun's jersey shows only 2–3 px between the lapels; the Priest's hood leans about 3 px past
his body box in the stroke; the Astronomer's staff jumps about 10 px from before his face to behind his head between
the tell and the hit, his head juts forward under the raised arm, and the loose staff's foot jumps from x 12 to x −12
as it falls flat. The roster's Bell Hermit (not repainted) is sometimes left alive by the roster's kill loop, because it
guards while idle or hiding; tested alone it does the same on main. Live review was each spawned next to the hero in
the Barbican (and the Bosun in the aqueduct) on desktop and phone size; the roster reports deep and frost 0 bad.

```sh
node tools/check_enemy_art.mjs 2300ac23 bosun tidepriest astronomer
```

The check covers 15 clips, 91 timeline entries and 742 unchanged frame keys. Next set: the Rime Archer, the Kite
Rider and the Sky Lancer.

## The scattered people, the ramparts · set 13 · Rime Archer, Kite Rider, Sky Lancer · 16 December 2026

`_frostarcher.mjs` (frost) and `_kiterider.mjs` and `_skylancer.mjs` (sky) repaint three more of the scattered people:
an archer of the observatory and two fliers of the ramparts, the sky family's first plate-rig kinds (`PLATE` through
`bakePlatedAs('sk', ...)`). The arrow, the firepot and the blaze still bake from the old defs and are untouched.

- Rime Archer: a ranger in warm grey wool, an 11 px hood with a short liripipe over a white fur ruff, a teal scarf over
  the lower face, a quilted blue-grey jerkin, fur-wrapped shins, a short horn recurve with hoar. A half draw, an
  18-tick hold at the jaw from a braced bent-knee stance, the loose with the string hand thrown back, the next arrow
  pulled up out of the quiver and laid on the string. To die he is jolted, bows over and pitches face-down over his
  feet; the cloak lies over him and the bow rests tipped on his glove.
- Kite Rider: the owner's goblin under a blood-red war-kite with a painted roundel and a tail of bows, a leather cap
  with goggles pushed up, a mustard scarf streaming, a strap harness, a bag of firepots. He hangs from a bridle toggle,
  the body a quarter beat behind the kite and the legs a quarter behind the body. He lights a pot at his shoulder and
  lets it drop from his open hand at the release point. To die the spar snaps and the kite tears, he tumbles under the
  rag and lands on his back in the wreck just as the runtime brings him to the floor.
- Sky Lancer: a soldier of the sky-guard in a sallet, a breastplate and mail on strapped brown-and-cream hawk wings,
  with a pennoned lance. He rears back with the wings thrown up and the lance coming level, folds them and jousts past
  at his own height with one streak off the shaft. To die he falls face-down with one wing draped over him and his
  hand on the lance.

What the reviews taught, beyond set 12:

- A hood as wide as the shoulders is a bobble-head: keep it to 11 px with a neck of fur under it.
- A missile leaves where the hand opens: if `at` is fixed, the art goes to it, or the pot hops back at the release.
- A dead flier falls under the runtime's gravity: time the last tumble frame and the heap to the landing.
- A dead wing needs uneven, tapering bands; a checker or even stripes read as noise or a log.
- A hand at the front of a face-down helm with wings beside it is a dead bird's beak.
- A limb standing straight up out of a heap is a cartoon death.
- A bow lying dead level with both tips up is a sled; tip it onto something.

Reviews: two rounds. Round 1 the art critic asked for a revision of the Rime Archer (his hood made him a hooded
child) and approved the Kite Rider and the Sky Lancer with should-fixes (a weak tell, cords like antennae, a dead
hawk's beak, a checkered wing); the animation critic asked for a revision of the Kite Rider (his pot jumped back on
release) and approved the other two with should-fixes (a fall that pivoted about the head, a heap that fell through
the air). Round 2 both approved all three, and a few last cheap should-fixes followed (the bow tipped onto his glove,
a lit edge on the cloak, the boots standing whole, the dead goblin's arm laid down, the kite's eye shrunk to a
roundel, the dead wing's bands staggered).

Known open items: the arrow laid on the string at the end of the Archer's attack is gone in the idle that follows;
the Archer stands 53 px against the Wall Archer's 66; the goblin's open hand on the release is green on green; the
Kite Rider is 56–58 px tall with the kite against a 52 px body; a little fine texture is left where the Lancer's far
wing shows under the dead one. Live review was each spawned next to the hero in the Barbican (the fliers above him)
on desktop and phone size; the roster reports frost and sky 0 bad.

```sh
node tools/check_enemy_art.mjs dd72e5a7 frostarcher kiterider skylancer
```

The check covers 16 clips, 68 timeline entries and 586 unchanged frame keys. Next set: the Storm Herald, the last of
the seven scattered people.

## The scattered people, the last · set 14 · Storm Herald · 16 December 2026

`_stormherald.mjs` (sky) repaints the last of the seven scattered people, on the plate rig through
`bakePlatedAs('sk', ...)` like the Kite Rider and the Sky Lancer. His strike (the bolts along the floor) still bakes
from the old def, which is cut to a shots-only stub, and is untouched.

- Storm Herald: the storm's crier, a lean, hard-faced man in a slate-grey cowl and cloak. The mantle lies over his
  shoulders with the pale bolt for a clasp, over an indigo tabard, a black belt and soft boots. He carries a tall iron rod,
  taller than he is, with a tuning fork's two tines at its head, and plants its foot as he walks. To call the storm he swings
  it up over his head (the arm goes up behind the cowl, so his face stays clear) and throws his free hand out at the
  place he means. The fork crackles at each bolt, and the charged air lifts his hem, his cloak and the hair at the
  cowl's edge. He dies by his own rod: the last bolt comes down into the fork, he goes rigid and smoking, the rod gets away from
  him, and he topples forward like a felled post, face down with his hand out ahead of him and smoke going up off his
  back.

The runtime fix (`src/foes/_elements.js`): `away()`, the elements families' backing-off, now paces the walk clip to
the ground the foe really covers, and plays it backward when the foe keeps facing him as it backs off. Before this,
every foe of deep, demons, drakes, frost and sky that kept his eyes on Straker while retreating moonwalked: it slid
back under a walk played forward at another speed. The Storm Herald, who keeps his distance behind his rod, showed it
worst. Checked tick by tick: the Herald backs off at 0.7 px a tick with his clip running backward at the same pace,
and the Rime Archer at 1.1. A foe that turns its back to retreat walks forward as before.

What the reviews taught, beyond set 13:

- A foe that keeps its distance will be seen walking backward more than forward: pace the clip to the ground and run
  it in reverse, or the feet skate.
- A crackle at 1x is a few pixels: draw it as zig-zags joined end to end, never as loose dots, or it reads as noise.
- A pole taller than the figure needs its foot planted on every walk contact, or the whole figure seems to float.

Reviews: two rounds. In round 1 the art critic approved, with should-fixes (loose crackle pixels, a square hem in the
second death frame). The animation critic asked for a revision: the Herald moonwalked while backing away, which was
fixed in the runtime as above, not in his art. In round 2 both approved. The polish that followed joined the crackle
into zig-zags with no loose pixels and tapered the hem in the second death frame.

Known open items: the crackle is small at 1x; only about 8 px of the rod shows past his body where it lies after his
death; the rod leans out to 160 px wide in the swing. Live review spawned him next to the hero in the Barbican on
desktop and phone size. The roster reports sky, frost, drakes and demons 0 bad, and deep 1 (`bellhermit:alive`, the
Bell Hermit flake noted in set 12, which also happens on main).

```sh
node tools/check_enemy_art.mjs 124edccb stormherald
```

The check covers 5 clips, 31 timeline entries and 260 unchanged frame keys. That finishes the seven scattered people
(sets 12–14). Next: the remaining core humans of the city's families (cutpurses, magi, the rest of the soldiery and
lords, and the like), still three at a time.

## Phobos guard redraw • 18 December

The eleven melee kinds use tools/art/foes/_gatehouse.mjs for the skeleton,
poses, grip and contact positions. _harness.mjs holds the native indexed
drawings. They bake through soldiery and lords. Keep the original drawings
for the other enemies. The Black Knight still carries a great axe.

The reference from hero idle_0 has an opaque 24 × 64 footprint including
the bun and outline. The standing hip is at 32.19 px, neck 48.18, shoulders
9.79 apart, torso 16, arms 8.5 + 7.5, legs 15.5 + 15, ankles 3 above ground.
Hand and foot scale come from the hero grids and boot profile. The heavier
silhouettes use a broader plate seam, overlapping tassets and a lower guard.
The hand target is limited by two-link IK. Hit bounds are forward and relative
to the feet. They cover the edge or haft and exclude the decorative trail.

The timing reference is the first local combat pass (81582b9). Main has
fewer attacks. Keep all 131 clips, 762 timeline entries, frame holds, speed,
event indices and live frames. Preserve the family-specific alarm, call,
spear follow-up, anti-air, guard-break and brace logic. Do not give a free
follow-up attack to the AI on a denied engagement. Test pressing at 19 px
and withdrawing on the glint from 47 px (38 px for the tower guard).

Validation used Node simulation and the two individual pack bakers with the
normal polish pass. Check the two family packs and assets/art.json together.
The navigation courses used the game update functions with a Node canvas.
No browser performance profile or complete playthrough was run.

## Phobos guard rig pass • 19 December

The eleven guards were stood up on the same contract. In _gatehouse.mjs `solve(p)` is the 18 December rig kept
whole: the weapon hand, the blade's angle, the off hand and every hit box come from it, so the boxes in art.json did
not move. `draw(p)` builds the body round those hands from `BUILD[id]` (lift over the old hip, torso, thigh, shin and
arm lengths, mail or plate sleeves, which breast) and the new `plate` drawings in _harness.mjs (`suit` is untouched:
_orders.mjs still dresses the 158 rosters with it). The light men stand at Straker's hip (32) and neck (48); the heavy
men carry a longer back; the three lords are bigger men. A wide stance sinks the hips so a planted foot never floats.

Poses kept every clip, frame count, hold and event. Extra pose fields only move the body: `tw` shoulders against
hips, `sw` / `sy` the free arm, `hd` and `tilt` the head, `kick` the skirt, `glint` the held tell, `jab` a thrust's
speed lines, `trail` the cut's three-tone crescent; `press` and `bash` put their ticks ahead of the fist or the
shield. Hurt and death were re-keyed (no hit frames in either). Per-kind art sits in the blocks tagged `// KIND:`.

Checked with check_enemy_art (131 clips, 762 entries, every other frame of both packs identical), check_foe_nav
(0 failures before and after) and check_enemy_techniques.

## Humanoid equipment and close-range attacks

The 11 Phobos guards above keep their dedicated harness. The other 158
fighters use the rosters at the bottom of tools/art/foes/_orders.mjs.
Each entry selects a material, motif, hem length, source action and three
attack variants. They share move families and use the existing pose solver
and a new timing curve. Source recoil, locomotion and death clips keep
their durations. The costume pass uses their joint data when present.

Run the normal pack baker for the relevant family to update both the base
and arts_foe_ images. The walker, mourner and guard instead use the main
bake via tools/art/zombie.mjs so the room tint covers the new poses too.
The other packs load on demand. Damage is a single F.strike per sequence,
including the short-range missile effects. Preserve the long-range attacks
and projectiles in the family AI. Frames 0 through 3 are the tell, 4 through
6 are active, 7 and 8 recover. Run node tools/check_enemy_techniques.mjs
after baking for atlas membership, durations and strike rectangle bounds.

The combat checks used staged contact, withdrawal and facing tests with
the game update code. They do not measure difficulty across a playthrough.
Keep the attack studies separate from gameplay recordings.

## Phobos guard identity pass • 19 December

Per-kind art for the eleven lives in three files called from hooks in `_gatehouse.mjs`: `_gatehouse_red.mjs` (`RED`:
redsword, redspear, redhalberd, redshield), `_gatehouse_ward.mjs` (`wardKit` / `W`: watchman, sergeant, ironsword,
ironhalberd) and `_gatehouse_lords.mjs` (`LORDS` / `K`: knightcaptain, blackknight, skullknight). Each file's header
lists its hooks. The red and lords files set their own weapon heads on the shared `heads` / `arms` / `plate` tables at
import; the ward file's are in `_harness.mjs`. Where two hooks meet (crest, weapon head) the ward hook is asked first.
Clips, timings and hit boxes are those of 18 December. `foe_lords` is 2047 px wide: split it before adding frames.
Left over: fallen bodies are the shared low shape, the weapon arm still crosses the chest, and weapon heads and the
tilted helm go through the rig's nearest-neighbour `fit`.

## 18 December 2026 — Body redesigns following the Phobos eleven

The ten sets beginning with PR #326 cover the 158 fighters in the technique
rosters. Keep the first eleven Phobos guards as the visual reference.
Start with tools/art/foes/_recast.mjs for body and costume design, then
follow the family rig and _orders.mjs for the source poses and attack
clips. The final three undead use tools/art/zombie.mjs and the tinted
atlas. Preserve their detached-limb and collapse states when rebaking.

Straker's reference body occupies 24 × 64 pixels. Relative to the floor,
pelvis and neck are about 32 and 48 pixels up. Shoulder span is 9.79,
arm segments 8.5 and 7.5, leg segments 15.5 and 15 with a 3 pixel heel.
Measure anatomy independently of equipment and atlas padding.

The redesign kept existing clip lengths, AI and damage timing. Comparing
the base timelines before and after shows 6,016 changed entries out of
6,113. The 474 technique clips also passed the staged facing, contact and
withdrawal tests (1,896 cases). Check room-specific clearance and sliding
during playtesting as well, especially on stairs.

## The beasts, oozes and haunted things, set 1 · Cellar Slime, Carrion Grub, Shambling Cap, Walking Candelabrum, Chattering Skull, Ink Blot, Quicksilver, Acid Jelly, Bubbling Ooze · 20 December 2026

With every knight and humanoid redone, the foes left on the first pass's primitives are the beasts, oozes and animated
things (`ball()` ellipses, `tube()` thick lines, `plate()` rectangles in `_wild.mjs` and `_dead.mjs`). A triage of all
331 kinds beside Straker at 1x and 2x, ranked by need and by how early and how often he meets them on the castle route
after the Cloister, put these nine first: the Undercroft's two staples (`slime` from undercroft_k, `grub` from
undercroft_k) and `shroom` (undercroft_s), the Royal Chapel's `candelabrum` (chapel_16) and `chatterskull` (chapel_18,
in twelve of its rooms), the Long Library's `inkblot` (stacks_1s, ten rooms) and the Laboratory's `quicksilver`
(lab_2c, eleven rooms), `acidjelly` (lab_2d) and `bubbler` (lab_2o). The next on the list: the Skull Pillar, the Vault
Spider, the Rot Carpet, the Flying Folio, the Eagle Lectern, the Longcase Clock and the Armoire, the Spark Coil, then
the Ossuary's Barrow Centipede (game-composed from link shots: its links are the art), Ribcage Cur, Gazing Ooze,
Bloated Head and Vertebral Wyrm, the Aqueduct's Lamprey Thing and Storm Eel, the Armoury's Furnace Walker, Bombard and
Bolt Turret, and the Foundry's Ember Bat.

`tools/art/foes/_craft.mjs` is the kit: `spline()` (Catmull-Rom through control points), `shape()` (an outline into a
mask), `taper()` (a limb or stalk round an open spine with its half-widths), `inflate()` (the outline blown up like a
skin: a membrane solution of the mask, so any outline gets a dome with no ridge or facets; a form standing on the floor
is cut by it, not rounded under), `model()` (that form lit by the one light in hard bands of one ramp, with a lit rim,
floor occlusion, a `tone` hook for gel glow and the like, and `fn` per pixel), `stamp()` (hand-pixelled grids set on
points of the body), `trace()`, `turn()`, and the forge's `despeckle`, `rim`, `sculpt`. The oozes live in
`tools/art/foes/_ooze.mjs`; the others replace their old painters in place (`insects.mjs`, `plants.mjs`, `mimics.mjs`,
`heads.mjs`). Clips, frame counts, durations, hit frames, boxes, events and release points are unchanged.

- Cellar Slime: a drop of green gel slumped toward what it means to eat, the crown ahead of its middle and lagging the
  squash, a dense dark heart low at the back, a band of light let through along its foot, bubbles, beady eyes high on
  the front that narrow on the tell, a mouth only when it opens; the three split sizes keep the face and lose detail.
- Carrion Grub: a blowfly's maggot on a spine of eleven nodes: pale and a little translucent with the gut dark along
  its back, ringed segments that bunch as the crawl's wave runs tail to head, a blunt rear with two spiracles, black
  mouth-hooks; it rears to spit, curls into a C to die, spins an upright egg of silk and the blowfly's head (a red
  eye) comes up through the torn seam.
- Shambling Cap: a fly agaric as tall as his chest: a blood-red cap with raised pale warts and gills under the brim,
  a fibrous stalk with a torn ring, the face in the stalk, root-arms, two bulbous legs with rootlets; the cap rides a
  beat behind the stalk.
- Walking Candelabrum: black wrought iron on three cast claws under a bell foot, a turned stem with a brass knop cast
  as a grotesque whose eyes take the light, S-scrolled arms to drip pans. It stalks one claw at a time: each planted
  claw is drawn 3 px further back every frame (the clip's `adv`), so nothing slides; the flames trail the lean.
- Chattering Skull: a man's skull at his size, turned three-quarters: the vault and a separate lower jaw (hinged under
  the cheekbone, with its own teeth) are outlines turned by the tilt; the sockets with their grave light, the nasal hole
  and the upper teeth are stamps set on points of the skull.
- Ink Blot: a glossy black pool rearing into a hooded drop whose tip sweeps back like a pen's flick; three pale slits;
  it reads by a moon rim down the lit side and a hard window on the hood.
- Quicksilver: a heavy bead of mercury that does not wet the flags (its foot pulled in under its girth), shaded as a
  mirror: the vault dark over its crown, a bright line of the far wall across it, the floor under it, a white window;
  beads shed in the rush.
- Acid Jelly: a bell with lappets brightening toward the rim, three acid gonads seen through the crown, two frilled
  oral arms that bead acid on the tell, five lit tendrils that trail the pulse a beat behind.
- Bubbling Ooze: a squat heap of suds, kept darker than the hero, its skin crowded with ring bubbles that ride up it,
  a crater raised on its crown that swells the bubble.

What this pass learned:

- Shading a custom outline from its chamfer distance gives octagonal facets and a ridge down the middle; a membrane
  height field (the mask solved as a skin under steady push, then its square root) gives a clean dome for any outline.
  Soften the tone field before cutting it into bands, or the band edges break into specks.
- The finishing passes are made for the first pass's primitives. `_polish.mjs` spreads a hand-set top tone into a
  glare, and the relief engrave (`_relief.mjs`) stripes every flat run; a crafted kind keeps the speck clean-up only
  (`_polish = { lift: 0, glint: false, spread: false }`) and opts out of the engrave with `_relief = false` (the flag is
  read and taken off the meta by `finishSheet`).
- In the `_dead.mjs` packs (heads, mimics, bones) frame names come from one counter for the whole pack: a repainted
  kind must take exactly as many names as its old painter did or every later kind's names shift. `NAMES` in
  `heads.mjs` and `mimics.mjs` pins the count (24 and 19) and throws if the new painter needs more. In `bones.mjs`
  every kind's tag is `bon`, so there the count may not grow at all.
- A skull at his true size is a dozen pixels: drawn in profile it is a lump; turned three-quarters with two sockets,
  the nasal hole and a row of teeth it reads at 1x.
- An object that walks (the candelabrum) needs a gait planned against its root motion, foot by foot, before any metal
  is drawn.

```sh
node tools/check_enemy_art.mjs 7d35ba3 slime grub chatterskull candelabrum inkblot quicksilver bubbler acidjelly shroom shot:bubble
```

The check covers 80 clips, 274 timeline entries (the four frames of the Bubbling Ooze's shot among them) and 1421
unchanged frame keys. `check_enemy_techniques` reports 158
fighters and 474 sequences; `check_foe_nav` on the walking kinds reports the same three failures as the base
(chatterskull gap and plat, slime plat, quicksilver drop and plat: behaviour, not art); the roster of the five families
reports 0 bad and no console errors; live shots in undercroft_k, chapel_16, stacks_1s and lab_2c (desktop and phone)
report no console errors.

Reviews: round 1 (both critics REVISE, ten must-fixes) was answered in round 2:

- Candelabrum: a canvas 92 px wide behind the origin; the fall pivots on the rear claw as one rigid thing (claws turn
  with their legs) and is set down so nothing passes under the floor; the candles roll out over the flags. The legs
  are two bones of fixed length (`ikp`, 7.4 + 7.6 px), the walk's rock is keyed [-2, 0, 3, 0], and the fling, hurt and
  death keep the planted claws where the idle has them. A lathe-turned stem (collars, a vase, a bead round the bell
  foot), a cast brass mask on the knop with a hard glint, volutes in the scrolls, five-pixel claws, wax runs. All
  three flames fly on the throw and catch again small.
- Bubbling Ooze: each bubble a dome lit on its upper front with its middle a step over the skin, two standing proud of
  the crown; the blown bubble is clear inside (no dither), lit on its upper front, on a wide neck.
- Shambling Cap: pale fungal flesh (`gill`); the face centred in the stalk (2 x 2 hollows, a 4 px mouth) under the
  gills; dark, even gills with one lit lip; warts dimmer on the shaded side and narrow at the rim. The walk is contact,
  pass, contact, pass with each planted foot 2.7 px further back a frame, the stalk a pixel lower at contact, the arms
  against the legs, the cap swinging 2 px and 6 degrees. The ring turns with the buckling stalk; the cap trails the snap.
- Chattering Skull: the mouth is an ink wedge laid from the hinge first, the jaw and its teeth over it; on the floor a
  gaping jaw tips the skull up about its chin; the shards of its death rest on the floor; the round socket is the near
  one (back from the face's edge), the narrowed one by the edge.
- Quicksilver: a forward-leaning drop with a domed crown, the far wall's line bowing down round its sides; the wind-up
  gathers the mass back (`shear`), the skid piles it forward and it rebounds; no beads ride along in the rush; round
  underneath in the air.
- The eye catchlights survive: crafted kinds skip the polish pass's speck clean-up (`_polish.clean = false`, new) and
  clean their own.
- Acid Jelly: dark where the bell is thick, brightening toward the edge; 3 px lappets; the arms' roots and three
  gonads (two pixels thick) seen through it; the arms in the acid's top steps. The tendrils follow the previous frame's
  pulse (`prev`), their wave runs down them, the idle's sway closes its loop (a quarter turn a frame), and they
  stream above the bell as it falls.
- Carrion Grub: ivory over the whole body; rings curved round it; two small spiracles; a darker head capsule whose
  hooks open on the tell. The crawl's hump stands 2-3 px and the body's ends breathe (the tail pulls up, then the head
  reaches out); the rear bends by a curvature that grows smoothly toward the head; dead, it lies on its back in a C, 9
  px tall; no loose threads over the cocoon.
- Ink Blot: the pool gives its ink to the column as it rears; it creeps (back edge held, front flowing); the ink's
  fan is drawn on the throw's frame only; the hood's tip trails the whip and overshoots; its window is cold blue, so
  the three slits are the only pale marks.
- Slime: the heart steps its bands; in flight the stretched drop tips along its arc.

Round 2 (both critics, six must-fixes) was answered in round 3; boxes, events and timing stay as they were (the
check passes against 7d35ba3 and against c005438, where round 1 was merged):

- Chattering Skull: the leap's box stays [0, -22, 14, 18] and the art fills it: on the two biting frames (3 and 4)
  the skull is flung 5 px ahead of its own spot (`fwd`), 2 px on the landing frame, back home after; frame 4 sweeps the
  teeth's arc ahead of the face (`snap`, light, no ink line).
- Ink Blot: in the air (the hop, the jump's rise and fall) its underside rounds into a drop, 10 px narrowing through 8
  and 6 to a 3-row tail, and the column's floor gloss is left off.
- Bubbling Ooze: liquid under foam, no longer snow: the skin a step darker (mid blue under the foam, lighter only
  toward the light, a glow along the foot), a skirt slumped on the flags like the slime's, round cells for the crown's
  bumps, white only on the two largest suds and one wet window, the rest of the glints pale.
- Walking Candelabrum: the knop is a lit egg (its front turned to the light, its back in the brass's shade) and its
  mask looks forward into the light: brow ridge, nose and near cheek lit, sockets and snarl in the shade tone, every
  dark feature at least two pixels so the speck pass keeps it. The mask turns with the knop a quarter at a time; fallen,
  it looks up and only its hollows show. The rolled candles lie apart on the flags.
- Carrion Grub: dead, it lies on its back curled hard (the middle on the floor, the tail and the head both up and in
  over it, the head as high as the tail), the belly pale and turned up, the gut on the floor side, the mouth-hooks up
  and back. The cocoon's windings are strands wound round it, each lit along its upper edge.
- Shambling Cap: the walk's two contacts are mirrored, 5.4 px apart each (the feet keep their idle offset only when
  standing), so the gait no longer hitches on frame 2.
- Quicksilver: one bowed line of the floor's lit edge in its lower half. Acid Jelly: the gonads are simple acid
  kidneys (no stems), and the oral arms stream up with the tendrils as it falls.

Final round: the animation critic approves; the pixel-art critic approves all but the bubble the ooze swells, answered
here. That bubble (attack 0-3) is a bubble of film, `filmBubble` in `_ooze.mjs`: a flat film of `bubble[1]` inside a
pale skin, so only its outer edge takes the ink (it was a ring whose hole the outline pass inked on both sides, a hoop
on a stick); a 2x2 glint inside the skin at the upper right and a `bubble[3]` crescent inside the lower left, each a
pixel of film in from the skin; its neck a trumpet of film that widens from the vent and runs on into the bubble, the
skin open over it. Full grown (attack 3) it is the shot's orb, radius 6, centred where the shot is let go (8 px ahead
of the feet, 26 up: `BUB_AT`), so at attack 4 the shot takes its place.

The shot it lets go (`bubble_0..3`, four wobbles) is painted by the same `filmBubble`: its old see-through fill came
out of the outline pass as stripes of ink and film, a dither. Its frames keep their sizes and origins and the shots
table is as it was; its timing, radius and release are the runtime's (`src/foes/slimes.js`) and unchanged.
A shot of the `_wild.mjs` packs lives in the atlas's `shots` table, not in a kind's clips, so
`check_enemy_art.mjs` stops at `foe_slimes/bubble_0` unless it is named: give it `shot:<name>` (here `shot:bubble`)
and those frames may change, keeping the table, their count, sizes and origins; every other frame stays
pixel-identical.

Left over from the final round, for the next pass:

- Bubbling Ooze: the foot's glow runs unbroken across the whole skirt, like the lip of a dish. Break it under the suds
  and fade it at the ends.
- Chattering Skull, leap 3-4: the skull is drawn up to 6 px ahead of and above its hurt box for 8 ticks. The box lines
  up with `NIP` (`src/foes/heads.js`), so a short blade at the drawn front can pass through it. A note; no change was
  asked.
- Carrion Grub, cocoon: the strands still stack as level dashes. Let them follow the cocoon's curve.
- Walking Candelabrum, fling 3-4: turned away, the face loses its glints and reads as brows alone.
- Shambling Cap, walk 2: the crossed legs are drawn off a mirror of frame 0 (the far sole 2 px up, the near sole
  tapering to a point). The keys are right; the drawing is not.
- Carrion Grub, death 0: 14 px tall against the live grub's 13. A flatter curl would sit better.

Known open items: the engine's backstep moonwalk (the candelabrum keeping its distance) is runtime, not art. The Skull
Pillar was triaged in but left for the next set (its pack's shared `bon` tag).

## The beasts, oozes and haunted things, set 2 · Vault Spider, Rot Carpet, Flying Folio, Eagle Lectern, Longcase Clock, Armoire, Spark Coil, Ribcage Cur, Gazing Ooze, Bloated Head · 20 December 2026

The next ten of the triage in route order (Undercroft, Royal Chapel, Long Library, Laboratory, Ossuary), redrawn on their
rigs with the same kit (`_craft.mjs`): clips, frame counts, durations, hit frames, boxes, events, missile release points
and root motion are unchanged. None of the ten turned out already good, so the reserve list (`boneserpent`, `lamprey`,
`stormeel`, `furnace`, `bombard`, `turret`, `lanternbat`) is untouched and is the next set.

- Vault Spider (`insects.mjs`): two views. On its thread it hangs head down seen from behind, as one sees a spider let
  down from a vault: a bone-white death's head on the round abdomen faces him, the carapace under it is waisted off
  with a separation line, its eight ember eyes (a big pair, a dim row) at the bottom edge, two chelicerae with a fang
  each that spread to bite, the palps, and eight legs in a star, each a femur out to a lit knee and the rest bent on
  toward its end. The whole body is raised so the fangs stay above the clip row at the lowest drop (the thread still ends
  inside the abdomen at every height). On the floor it is side on: the abdomen raised behind the waist with the skull on
  its flank, the knees standing high (femur a third of the leg), the near hind legs passing under the swell of the
  abdomen, the far legs a step darker. The walk is the alternating tetrapod: each foot planted for two frames and drawn
  4.4 px further back on the second (the clip's speed 1.1 x 4 ticks), swung in the air on the other two. The ground bite
  rears and lifts the first two pairs over its head with the fangs bared (the tell); it dies rolled on its back with its
  legs folded over it like a shut hand.
- Rot Carpet (`_ooze.mjs`): a lumpy mat of rot with a velvet nap along its back, dark wet rot patches, clumps of pin
  mould (pale spore heads on hair stalks) standing out along the outside of its curve; it creeps by a ripple run from
  its tail. The attack is a curling wave: the centre line is a spline through control points blended from lying flat,
  to risen (the back slope, the crest, the lip pitched forward and hooked back under), to thrown down forward over him;
  hyphae hang from under the lip, spores burst as it breaks. Dead, it shrivels flat and its spore heads go dark.
- Gazing Ooze (`_ooze.mjs`): a slumped heap of murky bile (lobed, a sag, a skirt on the flags, kept a step darker than
  the hero) with the eyes of the dead hanging in it, dimmed by the gel; the great eye has come up through the top of its
  front lobe (where the game lets the bolt go, 12 px ahead and 16 up), a wet ball in a lid of gel, veined, its iris pushed toward where it aims (the three attack clips aim level, up a little,
  up steeply), kindling with the gel round it and narrowing its pupil to a slit; the heap kicks back on the release.
- Flying Folio, Eagle Lectern, Longcase Clock, Armoire (`_furniture.mjs`, imported by `mimics.mjs`): flat work is laid in
  hard faces (`face()`: one tone per face by which way it looks, raised fields lit on their upper and right edges,
  sunk mouldings the other way, grain in streaks of three pixels or more); turned and cast work (knops, finials, the
  orb, the eagle, the bob) is modelled. The folio is blue morocco on boards with a gilt fillet, a lozenge and brass
  corners, its far board showing a marbled endpaper, the leaves cream with gilt edges, a red marker; spread flat open
  (the snap's tell) its facing pages show script and an inked eye. The lectern is a cast brass eagle on an orb over a
  turned column (knop, shaft, collar, urn) and a stepped base on lion's paws, the open book across its wings (set over
  the point the game lets the pages fly from, -2, -52), a gold hooked beak under a heavy brow. The clock is figured mahogany turned a little toward him (its shadowed side to the
  left): plinth on bracket feet with a fielded panel, the trunk door glazed over the bob, a hood with brass-capped
  columns, a swan-neck pediment and finial, the dial in a brass bezel with a moon in the arch and the hands set at ten
  to two as brows over two red eyes; open, the pendulum comes out as a crescent blade. The armoire has a moulded
  cornice and a carved cresting, two doors of two fielded panels each, brass escutcheons, a drawer in the plinth, bun
  feet and its lit side running back; its leaves turn on their hinges (foreshortened over the opening, then past square
  standing out beyond the carcase with their insides toward him, the free edge a little taller) on a dark of hangers
  and eyes. The eagle's wings are fingered: four primaries at the tip that fan as they spread, coverts and secondaries.
- Spark Coil (`constructs.mjs`): a Tesla coil that walks: three jointed iron legs with brass knee pins under a riveted
  drum (a port shows the spark gap's blue), porcelain insulators, copper wound close on its former between brass
  flanges (a turn of wire a row), and a polished brass toroid with its hole on top. The charge crawls down the coil in
  arcs (white core, blue glow) and goes to the floor ahead in one bolt; idle, sparks play on the toroid's rim. It walks
  one leg a frame (back, far, front, then all stand), the planted feet drawn 2.5 px further back each frame (the adv).
- Ribcage Cur (`bones.mjs`): a hound's skeleton wired as an anatomist would: a canine skull (crest, a deep orbit with
  the ember in it, the zygomatic arch, the muzzle with its fangs) over a mandible hinged on its own, four cervicals, a
  spine whose processes stand tall at the withers and lean forward over the loins, five near ribs arched back to the
  breastbone with the dark between them and four far ribs a step darker, the pelvis's blade, a whip of caudals; forelegs
  of scapula, humerus, radius, pastern and toes, hind legs of femur, tibia, the hock with its point, metatarsus and toes.
  It now dies into a heap of its own bones (its ribs, the spine in a row, the long bones, the skull on its side with
  the ember going out) instead of the shared human heap.
- Bloated Head (`heads.mjs`): a drowned man's head turned three-quarters to him: grey-green and blotched, the eyes buried
  in puffed lids under a lit brow, a bulbous nose standing out of the profile, swollen blue lips, a puffed ear, wet
  strands plastered over the crown and hanging behind, a torn stump with a vertebra, a hanging vein and a drip. The
  cheeks fill past the jaw (the tell) and burst open on the bile; dying, it swells and bursts.

What this pass learned:

- Frame names. The heads, mimics and bones packs name frames from one counter for the whole pack (`Pack.put`, content
  de-duplicated), so a repainted kind takes exactly as many names as its old painter did: `NAMES` pins it (mimics:
  folio 14, armoire 15, caseclock 18, lectern 21; heads: spithead 14; bones: bonehound 23, a new pin with the same
  guard). The cur's old death reused two frames of the shared bone heap; its own heap needs two names, so its leap and
  land now settle on its idle drawing (the same pose, so the same frame), which keeps it at 23.
- A view per job. A spider on its thread reads from behind (the mark, the star of legs) and on the floor side on; the
  two views never share a frame, so nothing pops within a clip. Keep the hanging body above the clip row at the lowest
  `cy` its clips use, and the abdomen over the point where the game's thread ends.
- In side view a big abdomen hides the near hind femurs: draw those legs under it, not over, or they cut across the
  mark on its flank.
- Flat furniture wants faces, not domes: `model()` on a door gives a pillow. `face()` in `_furniture.mjs` lays a face in
  one tone with lit and shadowed edges by neighbour test, which survives the tilt of a hop.
- Check every missile's release point (`fire` and `at`, an event's `pt`, or the shot's spawn in `src/foes/<family>.js`)
  against the new drawing: the gazing ooze's eye and the lectern's book had to move to where the game lets the bolt and
  the pages go.
- `foe_sheets.mjs` reads every kind's `idle` clip; the spider has none (`hang`, `idleG`), so its sheets were made with a
  copy that falls back to the first clip.

```sh
node tools/check_enemy_art.mjs c005438 spider mold folio lectern caseclock armoire coil bonehound eyeooze spithead
```

The check covers 10 kinds, 69 clips, 263 timeline entries and 2082 unchanged frame keys; the six atlases stay under
2048 px (insects 1023 x 357, slimes 1024 x 297, mimics 1022 x 436, constructs 2046 x 463, bones 2044 x 570, heads 1018 x
248). `check_enemy_techniques` reports 158 fighters and 474 sequences; `check_foe_nav` on the walking kinds of the set
(mold, coil, bonehound, eyeooze: the spider hangs from the ceiling and the furniture is skipped as mimics) reports the
same single failure as the base (mold plat). Live shots in undercroft_q, undercroft_r, stacks_1t, chapel_1b, stacks_24,
stacks_1z, lab_2l, ossuary_3n and ossuary_3o, and phone-sized ones in undercroft_q and stacks_1t, report no console
errors.

Reviews: the critics' rounds for this set are run by the lead after this commit. Known open items: the cur's ribcage
is busy at 1x; the spider's side walk bunches its front legs into a comb; the rot carpet's raised wave is a step darker
than its mat (its wet underside), which can read as a separate thing.

Round 1 (both critics, eleven must-fixes) was answered in round 2. No clip changed its frame count, durations, boxes,
events or release points; where a note asked for an in-between, an existing frame was re-posed:

- Vault Spider: each near leg is its own layer, separated from the body, with a lit top edge, so the legs no longer
  comb together on the walk. The bite's tell raises the front legs in a V; on the bite the legs sweep back and the fangs
  lead. Dead, it half-rolls to show its belly, its legs curled thin. The hanging body is shorter, and the hanging frames
  are not clipped at the origin (`clip: false`), so the thread meets the abdomen.
- Eagle Lectern: a raised wing is drawn feather by feather (coverts, five primaries, three secondaries); the far wing is
  behind the book, the near wing over it, and the book shows below both. The brass is a step lighter, and the peck
  tilts the stand on its foot (+4, -8, -10).
- Ribcage Cur: a skull that tapers into a muzzle, its eye set back in the orbit, the jaw under it; near ribs only (four,
  narrowing toward the tail), which quietens the cage at 1x; the tail droops and curls. Walk frames 1 and 3 are re-posed
  so the feet stay planted.
- Bloated Head: a face. A brow ridge, two eyes with lids, a nose bridge and a nose about 2 px proud, and blue lips with
  a dark seam. The head tips into the spit (back, then forward on the release) and its hair, veins and drip trail the
  motion (`lag`); the cheek and jowl are flat tones, not noise. Death frame 0 is the hurt frame's pose, which keeps
  the pack's 14 names.
- Rot Carpet: death spreads the mat flat and wide; the threads stand at every third node and none near the edge; the
  raised wave is lifted a tone so it reads as the mat itself; no spores are drawn in the air (jump frames), and the
  slam's recovery settles over two frames.
- Longcase Clock: small tilts shear the case in bands (no rotated bitmap); the swing rocks it on its foot. The
  pendulum is kept behind the glass and the door leaf, the dial has hour ticks, the moon is a small pale crescent, and
  the swing's two striking frames carry a warm smear along the pendulum's arc.
- Gazing Ooze: in the air its underside rounds into a drop instead of being cut flat (jump frames set `clip: false`);
  a wet streak runs on its lit shoulder; the charged eye gets a glow ring. The lean before the bolt grows over the wind-up.
- Armoire: sheared for small tilts, rocked on its foot for the throw; the idle has a peek (one eye pair in the
  crack); after the throw the hangers are spent (`bare`).
- Flying Folio: the leaves fan with the beat and the ribbon waves along its length; the gilt edges are each traced in a
  single tone, so the page block no longer shimmers.
- Spark Coil: death frame 1 is the in-between (it starts to go over); falling, its legs splay out from under it and the
  insulators stay three bands along the stack's axis.
- Shared: `shatter` (tools/art/foes/heads.mjs) takes an optional floor and lifts each wedge so no piece falls through
  it; the lectern, the clock and the armoire use it. Without a floor its output is unchanged (set 1 is pixel-identical).

The check passes against c005438 (naming set 1's kinds too), against the work branch tip after its merge (set 2's
kinds alone: every set-1 frame identical) and against 7d35ba3 (both sets and `shot:bubble`). `check_enemy_techniques`
reports 158 fighters, 474 sequences; `check_foe_nav` the same single failure as the base (mold plat). Live shots in the
nine rooms above, desktop and phone-sized, report no console errors. Open: the spider's hanging frames still sit about
44% inside its 18 x 22 body box (the legs spread wider than the box).

Round 2: the animation critic approved the set; the art critic approved nine kinds and sent the spider's floor clips
back. Answered in round 3, with no count, duration, box, event or release point changed:

- Vault Spider, on the floor (walk, idleG, bite, hurtG, jump, land and the death's first reel): the carapace is a
  dome 7 px tall before the abdomen, lit along its top, with two orange eyes of 2 px each on its front. The dome is drawn
  over every leg's root, so the legs come out from under its lower edge; the front pairs rise up and out from its front
  to knees above the line of the body; the near hind pairs go under the abdomen's flank, which hangs out over their
  femurs. Nothing crosses the face. Raised in the bite, the first pair's femur leaves the dome under the eyes and the
  second's its crown behind them, so the head shows in the V. Bite frame 2 lunges further (`cx` 9.4, the fangs 2.4 longer
  through `reach`): the fang reaches x 19 against the wind-up's raised legs at 19, the palp 21, inside the box. The far
  legs are 2 px thick where they leave the body. The spider's lone pixels (no same-colour neighbour across an edge) fall
  from 25.9% to 23.2%; what is left is mostly the outline and shading of the one-pixel shins on the diagonal. The
  hanging clips and the death roll (frames 1 to 5) are pixel-identical to round 2: on its back it keeps the approved
  body (`spiderSupine`).
- Gazing Ooze: a band a step lighter along its lit shoulder and a tone darker into the slumped skirt (idle 0: 136 px of
  the mustard tone where there were 187); the lean grows about 2.7 px over the wind-up (0.55, 1, 1.45); in the air the
  drip ends on the feet's line.
- Bloated Head: a step of shade under each eye's bag; the jowl rounds where it meets the cheek.
- Longcase Clock: the hands go out from the boss to ten and two over the eyes, the minute hand broad at its root.
- Eagle Lectern, death: frame 0 rears with the wings half up (full on frame 1); the split's pieces fall on (`settle`)
  until the floor stops each, so the upper pieces lie low through the hold.

Commands that pass from this branch:

    node tools/check_enemy_art.mjs claude/tender-wozniak-ihg1oh spider mold folio lectern caseclock armoire coil bonehound eyeooze spithead
    node tools/check_enemy_art.mjs 7d35ba3 slime grub chatterskull candelabrum inkblot quicksilver bubbler acidjelly shroom shot:bubble spider mold folio lectern caseclock armoire coil bonehound eyeooze spithead

## The beasts, oozes and haunted things, set 3 · Skull Pillar, Barrow Centipede, Vertebral Wyrm, Vault Drip, Lamprey Thing, Storm Eel, Furnace Walker, Bombard, Bolt Turret, Ember Bat · 20 December 2026

The next ten of the triage in route order (Royal Chapel, Ossuary, Aqueduct, Armoury, Foundry), redrawn on their rigs
with the same kit (`_craft.mjs`): clip names, frame counts, durations, hit frames, boxes, events, release points and
root motion are unchanged. None turned out already good; the reserve (`bellauto`, `pendulum`, `clockowl`, `mandrake`,
`pitcher`, `seedspitter`) is the next set.

- Skull Pillar (`_ossuary.mjs`, for `bones.mjs`): three men's skulls at his head's size (the Chattering Skull's
  anatomy: a vault and a hinged jaw turned by each skull's own tilt, sockets, nose and teeth as grids set on its points,
  turned by quarter turns only) threaded on an iron stake with two neck bones between each, its point out of the top
  crown, in a cairn of crossed thigh bones with an older broken crown lying in it. The top one looks up, the lowest
  glowers. To spit, every socket kindles, the spitting skull tips back with its jaw creaking wide and the fire swelling
  in its mouth, snaps forward on the release (a gout ahead of the teeth, at the point the game lets the fire go: 9, -45
  or -30) and shuts over two frames. The turn leads from the top (front view grids). It dies as itself: rocked, the
  stake snaps, the skulls come apart, fall, strike the flags and lie with their lights out.
- Barrow Centipede (`_centipede.mjs`, for `insects.mjs`): the game strings it from links (`cseg0/1`, `chead0/1`,
  `ctail`, sixteen headings each). A body link is one arched tergite of dark red chitin over the soft body with a pair
  of long amber legs (the near one forward or back by its phase, the far one on the other beat); the head has a redder
  shield, an eye, two feelers, a collar and the poison claws folded or thrown forward; the tail trails two anal legs.
  Its belly is the side toward the floor; at the two upright headings its back is to the right, as its old drawing had
  it. The kind's own frames, never drawn in play, now show the whole animal strung as `body()` strings it (crawl,
  reared and striking, flinching, dead on its back), so sheets and rosters show a centipede.
- Vertebral Wyrm (`_ossuary.mjs`): strung by the game from four pieces at sixteen headings. The skull is a serpent's
  (a long snout, recurved fangs, an orbit with the red gaze, two horns swept back, a mandible hinged on its own); a
  length of spine is two vertebrae with their neural spines raked back and one long rib each (near ribs only, which
  keeps it quiet at 1x), the tail four shrinking vertebrae. At the two upright headings a length of spine is seen from
  above. Its death is its own: the skull strikes the flags with its jaw knocked wide, then lies with the mandible
  fallen in front of it.
- Vault Drip (`_ooze.mjs`): a gob of the cellar's gel on the vault: a foot spread on the stone, a neck, a bead with two
  eyes turned down. It draws itself out (the neck to a thread, the bead swelling and swinging), falls as a teardrop,
  bursts flat, springs back too tall and settles into a small leaning drop that keeps a curl where it parted from its
  thread. It creeps as a drop runs: the front pours on and stops, the back draws in (`fx`, `rx`).
- Lamprey Thing and Storm Eel (`_deepworms.mjs`, for `deep.mjs`): one body along a spine measured from the head back
  for the animal's own length (it never stretches), the belly pale, fins standing off the back of the curve. The
  lamprey has an oral disc (a thick lip shut, a ring of flesh round the dark with horn teeth open), an eye, gill slits
  and low back fins; it loops like a leech (the sucker holds while the tail is drawn up into an arch, the tail holds
  while the head reaches on: each planted end 4.5 px further back a frame, the clip's 0.9 px a tick), rears into an S
  with the disc flaring and throws its whole length out. The eel has a blunt head with an underslung jaw, a fin down its
  back and belly that ripples behind the body's wave (which now runs tailward), and seven organ lights down its flank
  that kindle from the head through the charge; it discharges in forked arcs and dies belly up on the flags.
- Furnace Walker, Bombard, Bolt Turret (`_works.mjs`, for `constructs.mjs`): the stove is a pot belly of cast iron
  (hoops, rivets, a domed lid, a stovepipe with a rain cap, an ash drawer) with a fire door of bars like teeth under two
  ember vents like eyes, on two bowed legs with clawed feet and one jointed arm with tongs; it walks contact, pass,
  contact, pass (planted feet 3 px back a frame), and to throw it opens the door, lifts a white coal high behind its
  head and pitches it (the coal leaves at 16, -40 as before; the game's flames stay on the grate and the cap). The
  bombard is a bronze mortar (cascabel, rings, a swelling muzzle, a match at the touch-hole) on trunnions in an iron
  carriage on four crab legs; it walks one leg a frame (planted feet 2.5 px back a frame), squats and lays the barrel
  as the match flares, and the shot (flash at the muzzle, 8, -26) kicks the barrel back and the carriage down. The
  turret is a hatch whose two leaves fold out flat, a post telescoping out of a sleeve, and an arbalest on a boss: a
  steel bow across a wooden tiller, bent with the string at the nut when cocked and sprung straight when loosed, the
  bolt's point at the place the game looses it from (12 px along each of the five elevations).
- Ember Bat (`_gallowsbats.mjs`, with the rebuilt bats): the same wing (an arm, a free thumb, three fingers), soot fur
  and soot webs with a maroon heat in their lit folds, the arm and finger bones running with fire, its own snub face,
  and the gland slung under it as a lantern in a cage of dark skin: it swings a beat behind the body, swells white-hot
  as the bat hauls its wings into a V (the tell) and is small and dull once its drop has gone.

What this pass learned:

- The bones pack's shared tag. `NAMES` now pins the pillar (19) and the wyrm (66). The pillar's death moved into its
  `anims()` so its names stay one block; it spends them as: the rest and two chattering jaws (3), the turn (2), the
  kindling (1, shared by both spits and by the hurt's second frame), four to each spit (8), the blow (1, also the
  death's first frame) and four of the fall. The wyrm's rest uses the gaping skull as its second frame, which leaves two
  names for its own fall.
- A missile in the `shots` table is held by `check_enemy_art.mjs shot:<name>` to its old frame: the same trimmed size
  about the same origin. The atlas trims every frame, so a repainted link must fill exactly the box its old drawing
  filled. `LINKBOX` in `_centipede.mjs` keeps those 80 boxes and `fitBox` holds each link to its own: what falls outside
  is cut, and a leg or feeler that stops short of a side is carried on to it (none by more than three pixels).
- A limbless animal needs a gait too. The lamprey's old hump ran along a body that slid at the clip's speed; as a
  leech's loop its two ends take turns to hold, and the arch between them is solved for the body's length.
- A piece drawn at sixteen headings has no back at the two upright ones (the game does not say which way it faces).
  The wyrm's lengths of spine are drawn from above there. The centipede's links cannot be: their old boxes at those
  headings are lopsided (a leg to one side), so a link seen from its back loses one side to the box; they stay in
  profile with the back to the right.
- `foe_sheets.mjs` shows a kind's own clips, so the two game-strung kinds need their own sheet: a script that strings
  them as `src/foes/bones.js` and `src/foes/insects.js` do (the lead has `compose.mjs` in the scratchpad).

```sh
node tools/check_enemy_art.mjs b6cea65f bonepillar centipede boneserpent drip lamprey stormeel furnace bombard turret lanternbat shot:cseg0 shot:cseg1 shot:chead0 shot:chead1 shot:ctail
```

The check covers 15 names, 73 clips, 406 timeline entries and 2305 unchanged frame keys; the six atlases stay under
2048 px (after round 2: bones 2046 x 590, insects 1017 x 374, slimes 1020 x 301, deep 2043 x 554, constructs 2044 x 485,
bats 2045 x 440). `check_enemy_techniques` reports 158 fighters and 474 sequences; `check_foe_nav` on the walking kinds of the set
reports the same single failure as the base (centipede plat). Live shots in chapel_19, ossuary_3l, ossuary_3i,
aqueduct_2x, aqueduct_34, aqueduct_30, armoury_48, armoury_41 and foundry_6b, desktop and phone-sized, report no
console errors.

Round 1 (both critics REVISE; the animation critic confirmed every clip's timing identical to b6cea65f) was answered
in round 2, with no count, duration, box, event or release point changed:

- The machines' dark: `_works.mjs` had typed its own black (#100814, on no ramp); it now takes the palette's `VOID`.
- Vertebral Wyrm: the skull is eight pixels deep at the orbit and narrows over its front half to a snout three deep at
  the tip, the mandible narrowing under it a step darker, the orbit in the back third, the fangs short enough to lie
  on the jaw; so the head tapers at every heading (2, 6, 10, 14 and the upright ones were slabs).
- Barrow Centipede: the head is in profile at every heading (it turned to us as a face at the upright ones); the
  tergites run 0.6 px further back over the link behind; at the steep headings (within 22.5 degrees of upright) every
  leg stands out from the belly and trails down the same way, the phase only drawing one of each pair in.
- Bombard: its leg bones are 2 px longer, so at rest and on the walk the knees stand out past the deck and above it
  (see round 3 for the stance).
- Vault Drip: in the air (fall, jump 1 and 2) it is a whole drop, round underneath, clear of the floor's line (its
  outline had only been run round the top half).
- Storm Eel, charge: its lights are dark at rest; through the charge they are dark, three lit from the head, all lit,
  all white; then arcs stand off its head, tail and belly at 5, 8.5 and 12 px (and two more on its back).
- Furnace Walker, walk 3: the far claw's planted place was keyed 3 px back (`FGAIT`); it now goes back 3 px a frame.
  The lob leans back through the lift and the swing and forward on the release.
- Skull Pillar, spit 5 and 6: after the gout the skull is kicked back with its jaw still wide and fire in its mouth,
  then the jaw half shuts, then the clip ends on the idle. The pack has no name to spare (19, see above), so frame 5 is
  the swell's second drawing again and frame 6 the idle's chattering jaw. The fire lights the spitting skull's teeth
  and cheek on the swell's last frame and the gout.
- Smaller: the lamprey has one low fin down its back to the tail (a step darker than the back), its strike's smear
  lies along the body, and its tail holds where the strike left it for the first frame of the recovery; the turret's
  leaves are flat plates (standing half open, lying out flat on the flags when open) and its last aim frame is half
  cranked back; the ember bat's attack glows in its open mouth, not in a cross on its brow; the wyrm's ribs are two
  pixels thick where they leave the vertebra.

Round 2: the animation critic approved the set (and asked that the pillar's reused recovery frames stay: the idle's
chatter is worth more than a smoke frame); the art critic approved all but the bombard at rest. Answered in round 3,
again with no count, duration, box, event or release point changed:

- Bombard: its feet stand 1.6 px (near) and 2.8 px (far) further out, and at rest and on the walk the carriage sits low
  between its knees (clearance 7.6 where it was 10: the fire's squat at about half its depth), so each shin rakes out
  to a foot about 6 px outside its knee (near) and 4 px (far) instead of dropping straight under it. The fire, the
  hurt and the jump are keyed down by the same so nothing pops; the shot still leaves at 8, -26.
- Skull Pillar, spit: the spitting skull's sockets stay kindled, not filled white (that was the pale patch over the
  eye); the fire sits in the gape between the two rows of teeth and its tongue leaves from there; its light is on the
  teeth and one line under them.

Known open items: the centipede's bend is the game's (the links are where `body()` puts them); the pillar's cairn is a
slight thing under three skulls; the pillar's spit recovery reuses a wind-up drawing for want of a frame name.

## The plants, the weather and the clock tower, set 4 · Mandrake, Pitcher Plant, Seed Gourd, Cloud Jelly, Dust Devil, Bell Automaton, Pendulum Walker, Clockwork Owl · 20 December 2026

Eight kinds redrawn on their own parts with the craft (`_craft.mjs`), every clip name, frame count, duration, hit
frame, box, event, release point and root motion kept (`node tools/check_enemy_art.mjs 242f8c55 <the eight>`: 8 enemies,
54 clips, 828 entries unchanged; against `a52ad2b4` the check stops on set 3's furnace, which landed after it). All
eight are in their packs' `CRAFTED` lists (no polish lift, no relief engrave).

- **Plants** (`tools/art/foes/_garden.mjs`, called from `plants.mjs`). The mandrake is a pale forked root with a face
  (brow, eye hollows, a mouth that opens round to scream at the game's ring point), root arms that brace, hang and fling
  up, its legs still in the earth, a rosette of separate crinkled leaves and three bell flowers; it dies over backwards on
  the flags. The pitcher stands on its foot: a waisted violet pitcher with red veins, a ridged wing, a ribbed oblique
  peristome round an ink throat and a hood lid hinged at the back; it rears back swelling and spits from the rim (the gob
  leaves 1.7 px over the rim's centre), and falls over spilling. Its cell grew to 120 x 90 for the fall. The seed gourd
  is a ribbed squat gourd rocking back to aim, a crooked neck with a puckered lip (the mouth at the game's 11 px), green
  at its blossom end; it cracks and bursts into a cup, a rolled half and seeds on the floor.
- **Weather** (`tools/art/foes/_weather.mjs`, called from `sky.mjs`). The cloud jelly is a domed bell of three billows
  over slim oral arms and six filaments that trail the pulse before it; its charge kindles at the tips, straightens the
  threads, then forks; the fire mark is where it was. It cannot end on a floor (it dies at any height): it tears and rains
  itself out. The dust devil is a funnel on a sinuous axis, banded in a spiral (warm dust low, grey wind high, the back
  surface seen through the gaps), with straw, leaves and pebbles orbiting in front and behind, a dust skirt at its foot;
  it sucks in (the tell), bursts, and dies down to a drift with its straw dropped.
- **Clock tower** (`tools/art/foes/_clockwork.mjs`, called from `constructs.mjs`; its frame names are counted per kind,
  so the other kinds' names do not move). The bell is a turned form (its normal taken from the profile: lip, sound bow,
  waist, shoulder beads, crown loop) on three jointed legs from its mouth, an ember slit for an eye with verdigris weeping
  from it; its legs hang in the air at the top of a hop and are set down where they stood; it rears back with its eye
  kindling, strikes the clapper on the forward lip, settles in two beats; it dies over on its shoulder with the clapper
  rolled out. The pendulum walker is a longcase clock turned three-quarters (cheek in shade, hood with a dial, trunk with a
  door and lenticle, swan-neck pediment and finial) on two reverse-kneed stilts with ball-and-claw feet; its walk keeps
  each foot planted four frames going back 2 px a frame (adv 2); the blade is a blued steel crescent on a brass rod, with
  a sweep smear on its three hit frames; it leans back and sinks for the wind-up; it dies with the dial cracked and the
  spring out, goes over on its back, the rod snapped and the blade on the floor ahead. The owl has a scaled egg body with
  plate seams, a round head with horn tufts, a facial disc and two lamp eyes (the tell flares them), wings of separate
  plates fanned from the wrist and flexing against the stroke (`wv`), a tail and iron talons thrown forward for the stoop.

Round 1 (the critics' list): the owl's head is a facial disc a step lighter, ringed dark, with two round lamps (dark
pupils) and the beak between them; its belly is a step lighter with rows of dark chevrons; raised, its wings are a step
darker than the body; it has a brass winding key; and it dies by falling: `owlFall` in `src/foes/constructs.js` holds
the tumble (frame 1) while it drops under gravity and lands it into frame 2, where it lies on its back on the floor (the
clip's durations unchanged; a dying owl is harmless). The bell has two raised bands (lip and waist, lit top, dark lower
edge) and its eye is an 8 px slit cut in the waist band, one row of fire showing; the green is gone; its legs fold up
under the lip at the top of a hop. The pendulum walker's feet plant at the same place in its stride (every step 8 px), the
swinging foot passes 3 px up with its knee bent on frames 2 and 6, and the case dips a pixel on each plant. The
mandrake's canvas is 120 wide so its fallen crown lies whole. The cloud jelly beats: frame 1 clenched narrow and tall
with its threads bunched at the root, the tips a frame behind; frame 3 relaxed wide and flat.

Known open items: the cloud jelly dies in the air; the dust devil's attack frames are the old count; foe_constructs is
2047 px wide (one more column of frames and it must be re-packed).

## The Gallery of Mirrors and the Observatory, set 5 (`_gallery.mjs`, `_stars.mjs`)

The last of the triage's flat furniture and glyph sprites, redrawn on their old rigs with every clip, duration, hit
frame, box, event and release point as it was.

- **Cheval Glass** (`mirrorFrame`): turned walnut posts on arched feet, a stretcher, urn finials; an oval glass in a
  gilt bead moulding on pivots, a shell cresting, a woman in the glass (hair down, a dark gown, ember eyes with pupils).
  The cracks start from a blow over her brow and kindle at `cr: 2` (the tell); the burst leaves the backing and teeth of
  glass. It walks by rocking foot to foot (`rock`). Dying, the glass flies, the frame falls out flat and the posts go
  over on their feet (`split` 1..3); nothing leaves the 160 px cell. Its eleven frame names are pinned (`NAMES`).
- **Chandelier** (`chandelierFrame`): a gilt hub with a face, a baluster stem, a chain into the vault, wrought S-arms
  with drip pans, crystal drops and candles; it sways on its chain (the flicker phase `k` is quantised to four, so the
  drop's first frame is a hanging one). Down, the arms are legs with gilt knee collars and scroll toes, stepping in
  diagonal pairs. Death: rears, legs drawn in with the candles smoking (`fold`), crashed on its back (`split`). Killed
  hanging or dropping, `AI.chandelier.dieThink` (`src/foes/mimics.js`) holds that second frame while it falls and lands
  it on the floor. Twenty-three names, pinned.
- **Dress Form** (`dressFormFrame`): cream muslin modelled over a padded torso (side and princess seams, a waist tape),
  a tape measure round the neck, a pincushion and pins, a turned neck cap, a walnut pole with a wing screw, three iron
  cabriole feet. Lying, it rests on whatever of it touches the floor (the cell is 150 px wide so the fall is whole).
- **Jack-in-the-Box** (`jackBoxFrame`): a box with a harlequin panel, gilt corners, the side in shade and a plinth; the
  lid hinged at the left, his eyes in the crack while it rattles (the tell); the jack a porcelain clown head (eyes with
  pupils, a red nose, a toothed grin, a two-horned cap with bells, a pleated ruff) on a coil spring drawn as a helix.
  Dying (`slump`), the spring bends over the front and the head lies on the floor, eyes crossed out.
- **Star Wisp** (`wispDraw`): a modelled five-pointed star with a small face and four glint spikes; it shuts its eyes as
  it draws in (the tell), flashes in a broken ring, darts with a tail of light; it dies breaking into its points.
- **Comet Head** (`cometDraw`): an ice skull in profile (socket with a lamp eye and pupil, teeth in both jaws, the jaw
  chattering, three icicles) before a mane of cold fire, a root mass and six tongues lit along their tops; dying, it
  breaks in four and the pieces fall (both kinds now `finish: { clip: false }` on 56 px tall cells).

`rod()` in `_gallery.mjs` shades any turned or wrought part along a spine as a cylinder at whatever angle it lies.

## The panoply · thirty-five knights · 22 December 2026

**Where things are** (`tools/art/foes/panoply/`): `vol.mjs` the depth-buffered forge (tubes, balls, meshes, panels, one master
colour a pixel); `body.mjs` the bones, the arms, the cuirass, helm, pauldron and shield, and the last pass (rim, outline, eye);
`cloth.mjs` the verlet; `plume.mjs` plumes, horns and things on chains; `arms.mjs` blades, axes, hafts; `drill.mjs` breath,
recoil, falls and sprints; `rig.mjs` the growth, the guards, the smears and the boxes; `techs.mjs` the marked techniques; then
the men by house (`axeknight`, `garrison`, `ironguard`, `sworn`, `oathbound`, `dead`, `great`). The family files
(`knights.mjs`, `lords.mjs`...) only call them.

**A pose** is in a man's pixels, the floor at 0 and up positive: `hip`, `lean`, `curl`, `yaw`, `hn`/`hf` hands `[ahead, up, toward
us]`, `w` the weapon's angle (0 down, 90 ahead, 180 up), `both` where the far hand sits along the weapon, `fn`/`ff` feet
`[ahead, up, pitch]`, `sh` the shield. **A frame** is `f(ticks, pose, { adv, ev, pt, hit, sw })`: `hit: true` or `{ s0, from, pad }`
takes the box from the sweep, `sw` draws the smear along the same path, so the two cannot disagree.

**What the rig does by itself**: turns up a weapon that would sink in the floor (`embed` allows a bite), slides the off hand
along the haft until it reaches, lifts a foot that would glide, lays a dropped weapon down on its lowest edges, and runs every
cloth and plume through the clip with the root's own motion.

**Lessons.** Menace is in the pose and the dark, not in spikes: head sunk under the shoulders, a black sight with one hard
glint, hands low and forward, bulk above and a narrow waist. One focal colour. Hanging skulls on five of thirty-five; on more they
stopped meaning anything. Seeded wear (never on the lit crown) reads as history, evenly spread wear as noise. Rim light above
the hip only and broken; all the way round it makes a sticker. A two-handed swing goes round the trunk: the hips lead, the head
stays behind the arms. Shields are held 3 to 5 px off the fist and turned three-quarters. A strike's box must come under 54 px.

**Left as it is.** The old painters stand on disk unbaked. The lords (`tools/art/bosses/`) are not on these bones.

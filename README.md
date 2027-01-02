# VESPERWRITHE

A 2D gothic action RPG in hand-placed pixels: run, jump, dodge and cut your way up the Vesper Road and
into **Castle Velscour**. Explore, find weapons, level up, and leave a great deal of the dead on the floor.

This is the 2D rebirth of the project. Nothing of the 3D game remains.

**Play online:** https://agilancer.github.io/vesperwrithe/ (every push to `main` republishes it).
**Room editor:** https://agilancer.github.io/vesperwrithe/edit/ (see `docs/ROOM_EDITOR.md`).

```
python tools/serve.py 8410        # then open http://localhost:8410
python tools/serve.py 8410 --lan  # prints an address to open on your phone
```

## The drowned chapel

The Weeping Sun sheds gold into the basin. Press a button or tap to reverse the
flow of gold and open the iron ribs. The coloured panes follow the selected journey. Shift or the controller’s
backstep button returns from the journey list to the opening screen. On a touch screen,
tap the logo above the list to return. The title honours
the system’s reduced motion preference.

Rebuild the title with `node tools/art/title.mjs assets/title`. With the game running
on port 8410, `node tools/test_title.mjs` checks the keyboard and touch paths in
fresh Playwright browser contexts. Set `CHROME` to a local Chromium executable if needed.

## Controls

| | Keyboard | Controller | Phone |
|---|---|---|---|
| Move, crouch | Arrows / WASD | D-pad or left stick | D-pad |
| Jump (hold for height; down + jump drops through ledges; again in the air with the Raven Step) | Space / K / Z | A / Cross | J |
| Weapon 1 | J / X | X / Square / Switch Y | A1 |
| Weapon 2 | U | Y / Triangle / Switch X | A2 |
| Dodge (a long hop back) | Shift / L / C | B / Circle, or the left trigger | D |
| Cast the readied spell | I / V / F | right bumper or trigger | S |
| Drink a Vesper Draught (as you fight: never from the book) | Q / R / H | left bumper (L1 / LB / L) | the flask key (it shows how many are left) |
| Rest and save at a Weeping Sun, open a chest, trade with the librarian, use a warp stone | Up / E | D-pad or stick up | D-pad up |
| Slide (Slide relic) | Down + dodge | Down + B / Circle | D-pad down + D |
| Grave Dive (in the air: plunge, breaks cracked floors) | Down + Weapon 1 | Down + X / Square | D-pad down + A1 |
| Wall Kick (in the air, against a wall) | Jump | A / Cross | J |
| Briar Grapple (in the air, near an iron ring) | Up | D-pad up | D-pad up |
| Spire Leap (standing on solid ground) | Down, then Up + jump | Down, then Up + A / Cross | D-pad down, then up + J |
| Bat Wing (after the Raven Step: flap; hold to glide) | Jump again | A / Cross | J |
| Status, arms, castle map | Enter / Tab | Start / Select | M |

On a phone or tablet the controls are see-through and can be laid out as you like: the book's **Controls** page sets
how see-through they are and how big, and **Move the controls** lets you drag the D-pad and each key where your
thumbs want them. The layout is kept on that device.

Choose two different weapons in the first two slots on the **Equipment** page. The second slot starts
empty. Once both slots are filled, choosing the other equipped weapon swaps the two.
Ground attacks stop you in place until the swing ends. You can still crouch to strike low and steer in the air. Switching weapons takes
the full attack animation, even if you dodge or land early. Repeating the same weapon keeps its usual
combo timing. Weapon bonuses come from the attacking weapon, or Weapon 1 between attacks.

**Controllers** work in desktop and phone browsers over Bluetooth or USB: Xbox, PlayStation (DualShock 4,
DualSense), Switch Pro, 8BitDo (including the **Micro**; use its Switch `S` or D-input `D` mode, not keyboard
mode) and MFi pads. Press any button and the on-screen touch controls step aside. Pads that do not report
the standard layout are handled too (hat-switch and axis d-pads). `?paddebug` shows the raw readout.

## What is in this first stretch

* **Castle Velscour, all twenty areas**: the hand-made Vesper Road, Grand Entrance and Library, then eighteen
  more grown from `src/castle.js`: the Marble Cloister, Undercroft, Royal Chapel, Long Library stacks, Alchemist's
  Laboratory, Drowned Aqueduct, Ossuary, Armoury, Thorn Conservatory, Menagerie, Gallery of Mirrors, Foundry,
  Clockwork Tower, Frozen Observatory, Outer Ramparts, Oubliette, Castle Keep and the Throne Spire. About 500
  rooms over some 1,000 map screens (each area cut to a quarter of its first size: bigger than the genre's
  benchmark castle, not three times it), laid out from a fixed
  seed so every journey walks the same castle. Each area is shut behind a gate (slide tunnel, iron seal, false
  wall, grate, flooded hall, cracked floor, smooth shaft, ring chasm, crumbling bridge, spirit gate, molten floor,
  high hatch, gaol door, dark ward, the keep door) and ends with a boss behind a portcullis. The castle opens out
  rather than in a line: each relic opens two or three ways at once, most of them back in areas already walked,
  eight gated passages join neighbouring areas a second way, some relics lie partway into an area, and every area
  hides secrets that only a later relic opens. The order of play is in `docs/CASTLE_PLAN.md`. Warp stones, life and mana vessels hidden behind later gates, chests,
  candles and depth-scaled dead fill the rest. `node tools/check_castle.mjs` walks every room and fails if any
  doorway cannot be reached.
* **Thirteen relics** past the Raven Step: Slide, Black Iron Sigil, Reading Glass, Mist Form, Tidebreath,
  Grave Dive, Wall Kick, Briar Grapple, Wolf Stride, Shade Step, Ember Ward, Spire Leap, Bat Wing, plus the
  gaol key and the Soul Lantern.
* **The librarian** keeps the desk in the library, deep in the Long Library stacks (the hand-made reading
  room is reached from the stacks' deepest quarter, with a rest altar just past its far door). He sells draughts, books of spells, a few rings and quiet
  things, and buys anything Straker carries except the two equipped weapons. What he buys stays on his shelf and can
  be bought back.
* **The hero**, Straker ("Lord Straker"): about 64 px tall, a man's build with a small bun, stubble and a slim purple scarf;, some thirty-four animations. Idle, a 16-frame run with a start, turns
  and a skid, jump / apex / fall / pre-land and three landings, crouch, a backdash hop, hurt, flinch, death, and
  four attack classes (slash, thrust, two-handed heavy, stab), each standing, crouching and airborne. His
  hands are empty until he strikes, and the weapon is seen only in the swing; the long purple scarf is simulated.
* **1,135 weapons** of 28 kinds, swung seven ways (slash, thrust, heavy, stab, whip, throw, shoot), each drawn at the
  angle every frame needs, with its own smear (`docs/ARMS.md`).
* **The dead**: Gravewalkers, Mourners and Gate Corpses claw up through the floor, shamble, lunge, and come
  apart: heads, arms, legs and torsos fly, the legs stand pumping for a heartbeat, blood stays where it lands.
* **RPG**: life, mana, experience and levels, strength / constitution / luck, crits, gold, Vesper Draughts, chests,
  a three-page pause book (status, arms, castle map).
* **Relics**: the first, the Raven Step, gives a second jump in the air and opens the ringer's perch.
* **Saving**: three journeys, kept in the browser. The title shows each one (name, level, room and time
  played); an empty page starts a *New Journey* and asks for a name on a pixel keyboard (type it, pick letters
  with the pad, or tap them). A journey can be erased from its own menu.
* **Weeping Suns**: press Up beside the black sun to rest and save. The first is beside the Wayring in
  Bellmourn Market. When the sun flares, it restores life and mana, tops you up to at least two draughts
  and remembers your whole journey. Die and you return to that save. Loot, purchases, levels, boss fights
  and exploration all roll back. Time played and deaths still count. Before your first rest, death returns you to your starting point.
  Older journeys keep their existing progress as the first checkpoint at their last known font, or the lodge
  if they have none.
  A journey that has been damaged shows on the title as *A Torn Page*. Nothing is written over it unless you choose to erase it.
* **Settings**: the book's *Settings* page, which the title opens too, sets the music, the effects and how hard the screen shakes, for this device.
* **Resuming**: close the game while alive and the automatic save lets you pick up where you left off.
  Doors, pickups, menu changes and time on safe ground keep that save current without moving your checkpoint.
  Wayrings let you travel between rings you have awakened.
* **The castle map** marks rest altars (blue), warp stones (violet), the librarian (green) and bosses (red),
  with a legend under the map.
* **Sound** uses the recorded score in `assets/music/` and sampled effects in `assets/sfx/`.
  Creature profiles share recordings, with per-kind pitch and a separate sound for each boss entrance.
  The original speech bubbles, character sounds and score retain their existing synthesis and playback paths.
  Straker's footsteps, jumps, landings, swings and shots use the original Web Audio synthesizers.
  They follow the effects volume. Other actors still use samples for the same actions.
  The original event synthesizers also cover missed downloads when a matching sound exists.

### Sound effects

`src/gameSounds.js` associates actions with animation events, enemies, rooms and equipment.
`src/sampler.js` decodes individual MP3 streams from content-addressed packs. The touch and
low-memory configuration budgets 12 MiB for decoded samples and 12 concurrent one-shots.
Room ambience crossfades separately. The score and speech bubbles bypass this effects bus.

Run `node tools/test_sfx.mjs` to check the packed files and gameplay registries.
Run `node tools/test_weapon_slots.mjs` to check Straker's action sounds and weapon timing.
To rebuild, extract the approved Vesperwrithe_SFX masters, then run
`python tools/build_sfx.py /path/to/Vesperwrithe_SFX` with NumPy, SciPy and FFmpeg with libmp3lame.
The script renders the weapon takes and writes the packs and `src/sfxData.js` together.

## How the art is made

Nothing here is drawn by an image model and nothing is a rotated or scaled bitmap. `tools/art/` is a small
pixel studio in code:

* `palette.mjs` holds the master ramps (hue-shifted: plum and night-blue shadows, warm or moon-teal lights).
* `rig.mjs` poses characters as skeletons and rasterises each body part straight onto the pixel grid with
  banded ramp shading from one fixed light, separation lines between overlapping parts and a selective
  outline. Heads and small details are pixelled by hand as character grids.
* `hero.mjs`, `zombie.mjs` hold the designs, key poses and animation timing; `props.mjs` the flames,
  pickups, blood and light pools; `env.mjs`, `road.mjs`, `hall.mjs` paint masonry, trees, glass and whole
  rooms from each room's collision grid, so the art and the footing always agree.
* `node tools/bake.mjs` writes everything to `assets/` (`node tools/bake_packs.mjs <pack>` re-bakes one lazy pack).

See `docs/HANDOFF.md` for the state of the project and how to continue it, `docs/ART_BIBLE.md` for the research
behind the style and the rules every new sprite follows, and `docs/CASTLE_PLAN.md` for the full castle this
slice is the first step of.

## Layout

```
index.html, src/title.js   the page and the title screen (drawn on the game canvas)
src/titlescene.js         the flooded chapel, Weeping Sun, stained glass, moths and reflections
tools/art/title/drowned.mjs   the chapel and its animation sheets
src/main.js               boot, fixed 60 Hz loop, frame
src/rooms.js              room collision grids, doors, spawn zones (shared with the art bake)
src/castle.js             the generated castle: areas, gates, relics, room layout and contents
src/world.js              collision queries, camera, parallax and room layers
src/player.js             movement, attacks, scarf, afterimages, levels
src/enemies.js            zombies, candles, chests, drops
src/fx.js                 blood, gibs, stains, sparks, numbers, light pools
src/ui.js, src/font.js    HUD, pause book, castle map, the game's own pixel type
src/audio.js              the score, speech bubbles and fallback sounds
src/sampler.js            sampled effects, scheduling and memory limits
src/gameSounds.js         creature, room and action sound selection
src/input.js              keyboard, gamepads, touch
tools/bake.mjs, tools/art the art pipeline        tools/shot.mjs  headless playtests and screenshots
tools/check_castle.mjs    walks every generated room and reports any way in or out that cannot be reached
```

Debug: `?play=new` skips the title, `&room=hall`, `&x=<tile>&y=<tile>`, `&weapon=claymore&weapon2=dagger` (equips both), `&all` (gives every item). `&abil=slide,raven` grants those relics (`&abil=all` every one); with a generated room id, `&room=chapel_42`.

# The hero animator

A browser tool for re-keying Straker's animations by hand: every animation (movement, jumping, crouching, hurt, death,
casting, and every attack in its standing, crouching and jumping versions) with its skeleton drawn over the sprite.
Drag the joints, scrub frame by frame, play on repeat, copy and paste poses, and save the result as one `.json`
that a Claude session with this repo applies with one command.

The sprite on the stage is drawn by the bake's own painter (`tools/art/straker/figure.mjs` `drawHero`) from the same pose
fields, so what you see is what the bake will produce. Weapons are drawn by the arms pack painter
(`tools/art/packs/arms.mjs`), snapped to the angles the game can draw, exactly as the game places them.

## Running it

```bash
python tools/serve.py 8410
```

Then open <http://localhost:8410/tools/animator/>. Chrome, Edge, Firefox or Safari on a desktop.

## Using it

- **Left**: the animations. Attacks are grouped by how a weapon is swung (`slash`, `crush`, `heavy`, `thrust`,
  `stab`, `whip`, `throw`, `shoot`, `bow`), each with *stand*, *crouch* and *jump* (`_air`) versions.
  A dot marks an animation you have changed.
- **Weapon** (attacks only): pick any weapon in the game that uses this swing, grouped by kind. The weapon's own
  speed is used for playback when *weapon speed* is ticked.
- **Stage**: drag the joints. Orange is the near side (the sword arm), blue the far side, white the spine.
  - hip: moves the pelvis (Shift-drag moves the feet with it)
  - neck: the lean of the spine
  - hand: places the hand (IK, stored as `hn` / `hf`); elbow: turns the upper arm (FK, stored as `an` / `af`)
  - ankle: places the foot; the small dot ahead of it is the toe (foot pitch); knee: which way the knee bends
  - weapon grip (gold, at the fist): nudges the weapon off the fist (`wo`); weapon tip: the weapon angle (`w`).
    The solid gold line is the angle the game will draw (the nearest drawable angle, kept off the floor);
    the faint dashed line is the angle as keyed.
  - whip lash points (pink): the shape of the lash on that frame.
  - On a smear frame the weapon is shown faint (the game hides it behind the smear) and the smear's sweep is dotted.
  - Mouse wheel zooms.
- **Timeline** (bottom): click a frame. *Copy* / *Paste here* / *Paste → next* (pastes into the next frame and moves
  to it, adding a frame at the end) / *Insert after* / *Duplicate* / *Delete* / *Move*. The *paste* menu pastes the whole
  pose, only the upper body and weapon, only hips and legs, or only the weapon, which is handy for carrying a
  standing swing's arms over to the crouching or jumping version. *Copy anim* / *Paste anim* do the same for all the
  frames at once. *Revert anim* throws your edits away (press it again to go back to the frames keyed in code).
- **Inspector** (right): every field of the frame. Blank means the default, shown faintly. The raw JSON of the frame
  is at the bottom.
- **Keys**: ← → frames, Space play/pause, Ctrl+C copy, Ctrl+V paste here, Ctrl+Shift+V paste into next,
  Ctrl+Z / Ctrl+Shift+Z undo / redo, Ctrl+S save.
- Work in progress is kept in the browser (localStorage) and offered back the next time the page opens.
  **Save .json** downloads every changed animation. **Open…** loads a saved file to carry on with it.

## The saved file

```json
{
  "format": "vesperwrithe-hero-anim",
  "version": 1,
  "about": "...",
  "savedAt": "2026-12-12T10:00:00.000Z",
  "anims": {
    "slash_crouch": { "loop": false, "frames": [ { "d": 3, "hip": [-1, 17.6], "lean": 2, "hn": [-3, -9], "w": 135 } ] },
    "run": { "reset": true }
  }
}
```

Only the animations that were changed are in it. Each entry is the complete list of frames for that animation, so
frames can be added, removed or reordered. `{ "reset": true }` means "drop the saved frames and go back to the code".

## Applying a saved file (for Claude)

A `.json` with `"format": "vesperwrithe-hero-anim"` is an export from this tool. To apply it:

```bash
node tools/anim_import.mjs path/to/export.json      # add --dry to only check it
node tools/bake.mjs
```

`anim_import.mjs` checks every frame and merges the file into `tools/art/hero_poses.mjs` (one entry per animation,
replacing that animation's saved frames; animations the file does not name are left alone). `tools/art/hero.mjs`
lays those frames over the ones it keys in code (`def()`), and the bake turns them into the hero atlas, the trail sets
and hit boxes, and the arms packs (each weapon at every angle the new frames hold it). Then test as usual
(`node tools/shot.mjs ...`, including a phone-sized run) and commit the changed `tools/art/hero_poses.mjs` with the
regenerated `assets/`. Do not hand-edit `hero_poses.mjs`; re-export from the animator instead.

## Pose fields

Units are pixels, feet on y = 0, facing right; angles in degrees. Fields left out take the defaults in `tools/art/straker/moves.mjs` (`base`).

| field | meaning |
|---|---|
| `d` | ticks the frame shows for (60 a second); 99 holds it until the game moves on |
| `hip` | `[x, height]` of the pelvis, in the figure's keying numbers: a standing hip is 31.5, and the painter lifts every height by `HIP_K` (his legs are a pixel longer than these numbers say). The animator does this for you when you drag |
| `lean` | spine tilt, + forward |
| `yaw`, `yawP` | the turn of the chest about his spine, in degrees (0 = side-on, + = chest to the camera, - = his back to it); the hips' own turn (blank: they follow the chest part of the way) |
| `sy`, `br` | shoulder lift; breath (0..1) |
| `hd`, `ha`, `headK`, `hy` | head angle added to the lean-follow; head angle outright; one of the five drawn heads (`back level nod tuck lie`); head drop |
| `face`, `bun` | expression (`n atk hurt dead blink`); the bun's bounce |
| `an` / `af` | near / far arm by angles `[upper, bend]` (0 = straight down, + = ahead) |
| `hn` / `hf` | near / far hand position from its shoulder (wins over `an` / `af`) |
| `elN`, `elF`, `afFront`, `afBack` | flip the elbow's bend; draw the far arm in front of the body, or keep it behind |
| `headUp` | his own arm may not cross his face on this frame |
| `handN`, `handF` | hand shape: `grip fist open splay` |
| `fn` / `ff` | near / far foot `[x, ankle height, pitch]` (+ pitch = toes down) |
| `kn`, `kf` | knee bend side (1 or -1, default -1) |
| `air` | feet and hands may leave the floor |
| `w` | weapon angle (0 = level ahead, 90 = up); the game snaps it to the nearest drawable angle |
| `wo` | `[x, y]` the weapon's grip is moved off the fist |
| `grip2` | both hands on the grip (the far hand is placed for you) |
| `hit` | the weapon deals damage on this frame |
| `smear` | the frame the blade moves too fast to draw: `[from°, to°]` for a swing, `1` for a thrust or stab |
| `rem` | the fading remnant of the smear (on the frame after a smear) |
| `gone`, `crack`, `bow`, `lash` | a thrown weapon has left the hand; the whip cracks; the bow's state (`nock draw rest`); the whip lash `[[x, y], ...]` in lash lengths from the hand |
| `bowFar` | the bow is held in the far (lead) hand and the near hand is on the string: the bow is then drawn at the far hand |
| `hfOut` | also write the far hand's place to the atlas (`hf`): the hand that holds the briar in `grapple` |

`castRun` is not keyed: it is the run cycle frame for frame with the casting arms laid over it, so re-keying `run`
re-keys it too. `slide`, `dive`, `grapple`, `cast`, `castCrouch` and `castAir` are keyed like any other animation.
| `cw`, `fl`, `kick` | the way the coat is blown (+ streams behind, - before him; 180 = straight up); how far its skirts spread, in px; a shove `[x, y]` given to it on this frame. The cloth itself is hung and swung by the painter (`tools/art/straker/cloth.mjs`) |

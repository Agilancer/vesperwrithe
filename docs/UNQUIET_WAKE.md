# The Unquiet Wake

These eleven enemies live at authored locations. Each one appears once. The area roster excludes placed enemies from random selection.

| Enemy | Room | Tile | Attack and counterplay |
| --- | --- | --- | --- |
| Jawjack | `undercroft_q` | 49, 23 | Jump the snapping trap as the hinge flashes. |
| Gutspool | `tanners_6` | 13, 23 | The gut hook hits on the way out or back. Dodge past it before it retracts. |
| The Wax Vicar | `chapel_16` | 10, 23 | Ground marks light in order. Jump toward the Vicar over the leading flame. |
| Toll Husk | `chapel_15` | 50, 23 | Jump over the low wave when the clapper drops. |
| Hive Sexton | `boneyards_7` | 46, 23 | The swarm dives out of the hive. Cross behind the Sexton during the windup. |
| The Pall Choir | `boneyards_2` | 29, 23 | Three coffin hands reach farther in turn. Back out of all three or interrupt the bearer. |
| Brineclaw | `wharf_b` | 58, 23 | Step out of the claw’s arc when it opens. The shoulder also hits during the lunge. |
| Glass Lung | `lab_2i` | 30, 23 | Acid bubbles arc down in sequence. Move behind the doctor before the last one bursts. |
| The Red Notary | `cloister_c` | 21, 23 | The hanging head swings on its vertebrae. Dodge through to the far side during the tell. |
| Rackwalker | `tanners_4` | 69, 23 | The second hook crosses after the first. Wait for both before closing in. |
| Sump Glutton | `undercroft_r` | 39, 23 | Bile covers the ground at range. Watch for the short claw swipe when close. |

## Art and combat

Straker's idle body measures 24 × 64 logical pixels with a 10 × 12 head. The Wake ranges from a 34 px hand crawler to a 138 px coffin bearer in idle. The torso takes damage. The coffin, flames, chains and extended attack pieces are outside that core. The renderer mirrors about the sole anchor.

Five lazy atlases each serve two kinds. The Sump Glutton has a separate pack. Edit the rig, pose solver and masks in `tools/art/foes/_wake.mjs`. The numbered entry points only select pairs. Animation frame indices determine the body shift, strike rectangles and advance in pixels. The hold extends the glint drawing at runtime. Each attack can hit once, including on a return path. The cast locks facing, consumes an attack token, suppresses touch damage and can be interrupted. Jump and landing poses follow the shared navigation system.

## Rebuild and verify

Run from the repository root with the same Node and PNG encoder as the bake.

```sh
node tools/bake_packs.mjs foe_wake
node tools/bake_packs.mjs foe_glutton
node tools/check_wake.mjs
node tools/check_glutton.mjs
```

The checks compare the pack pixels and metadata, test palette membership and binary alpha, and verify foot plants and contact frames. Try standing, dodging across the windup, interrupting the tell and finishing the enemy from either direction. The corpse should stop dealing damage immediately and award a single kill.

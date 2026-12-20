# Wing art handoff for Claude Opus 5.5 on Extra

All four libraries from the [art directive](WING_ART_DIRECTIVE.md) are painted, baked and indexed. [PR #535](https://github.com/Agilancer/vesperwrithe/pull/535) also restores outdoor flags at the owner's request. Start in `ramparts_7v` to see a torn war flag and a velvet Spire standard move in the same wind.

**Next task for room design** — use the libraries to dress the wings room by room. The flag placements below are live. The other pieces and two moving skylines are available to place. Existing room geometry, combat, bosses and sky compositions were left in place.

## Find the art

The 720 pieces are grouped by how the renderer consumes them. Follow a wing name for composition rules and the catalog for keys. The seven counts in each row match the manifest groups.

| Wing | Catalog | parallax | surfaces | plats | bgobj | scenery | large | extras | Total |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Frozen Observatory](OBSERVATORY_ART.md) | [observatory](OBSERVATORY_CATALOG.md) | 22 | 25 | 18 | 13 | 60 | 9 | 23 | 170 |
| [Outer Ramparts](RAMPARTS_ART.md) | [ramparts](RAMPARTS_CATALOG.md) | 22 | 25 | 18 | 13 | 60 | 9 | 23 | 170 |
| [Clockwork Tower](CLOCK_ART.md) | [clock](CLOCK_CATALOG.md) | 26 | 26 | 20 | 15 | 65 | 12 | 26 | 190 |
| [Throne Spire](SPIRE_ART.md) | [spire](SPIRE_CATALOG.md) | 26 | 26 | 20 | 15 | 65 | 12 | 26 | 190 |

- Edit the pixel painters in `tools/art/<wing>/_<group>_<letter>.mjs`. Each exports `ITEMS`. The kit files supply brushes. Several wings share [the Observatory's studio](../tools/art/observatory/_surfaces_kit.mjs), so check imports before changing a brush.
- [libraries.json](../assets/libraries.json) lists the wings. Look up `groups[group][key]` in `assets/<wing>/manifest.json` for dimensions, anchors, layers, flame coordinates and ledge frames. The matching PNG is `assets/<wing>/<group>/<key>.png`. A bake regenerates the whole wing.
- The generated manifest introduction describes an unplaced library even when rooms use individual props. Check [galleries.js](../src/areas/galleries.js) for the actual placements. Catalog headings assume 64 px surfaces and may call a transparent skyline opaque because its foot is solid. Use manifest sizes and look for `par_sil_` for sky silhouettes.

## What moves in the game

[watchColours in galleries.js](../src/areas/galleries.js) adds ten background props in all five rooms classified as open air across the four wings. Seven existing flag placements remain. The current Spire rooms are indoors, so the Spire standard flies at the Ramparts gate. Keep this table separate from `galleries` so decoration alone cannot change `hasGallery` and the generated ledges. When replacing a room with a hand-built design, carry its flags over once.

| Room | First prop at tile (x, y) | Second prop at tile (x, y) |
| --- | --- | --- |
| `ramparts_7v` | `extras/ex_mast` (12, 15) | `spire:large/lg_banner` (48, 15) |
| `ramparts_7y` | `scenery/sf_lanyard` (44, 23) | `scenery/sc_halyard` (50, 2) top |
| `ramparts_7z` | `scenery/sw_stump` (5.25, 9) top | `scenery/sf_lanyard` (13, 23) |
| `ramparts_88` | `extras/ex_mast` (41, 23) | `scenery/sc_halyard` (63, 2) top |
| `ramparts_8h` | `scenery/sf_lanyard` (28, 20) | `extras/ex_mast` (92, 20) |

[flags.js](../src/flags.js) registers nine library keys with 14 pieces of moving cloth. The two Ramparts pole flags use `fly` with a fixed hoist. The bracket and halyard use `hang` with upright pleats. The Spire's `scenery/sc_arms`, `large/lg_banner` and `bgobj/spb_pylon` use pleats too. The last two restore the staff behind a moving split hem.

The other seven cloths are on `ramparts:parallax/par_sil_poles` and `spire:parallax/par_sil_vanes` (four and three respectively). [drawKitSky](../src/areakit.js) calls `drawWindStrip` on non-fog sky layers. It advances each flag once per tick across all repeats of a 512 px strip. Use `K.par` for motion. A strip used as wall architecture with `K.band` stays still.

If you repaint or crop a flag, update its `SPECS` entry against the final PNG. The rectangle is inclusive, measured from the top left. Keep the ironwork fixed. Check the `post` rectangles where the staff passes behind the hem. [wave.js](../src/wave.js) provides the motion. Frames build lazily and the painted image covers loading. Inspect in the running game with `openAir(r)` true. Indoor rooms, the static editor and reduced motion show the still painting.

## Place a piece

In a designed Ramparts room, use the builder already returned by [kit(r)](../src/areakit.js). This example assumes an open view, a floor at row 15 and a support at row 2. Adapt the coordinates to the room.

```js
K.par('par_sil_poles', 0.18, 0)
  .prop('extras/ex_mast', 12, 15)
  .prop('spire:large/lg_banner', 48, 15)
  .hang('sc_halyard', 50, 2);
```

- `K.prop` and `K.hang` accept tile coordinates (16 px per tile). Bare prop keys default to scenery. The manifest anchor usually sits at the foot. Hanging from the top uses the image's top edge. For a generated room, append to `r.props` in **pixels** with a full group/key and optional `at: 'top'`. Calling `kit(r)` again clears props, surfaces and spawns.
- `K.par` takes a strip key, scroll factor and vertical offset in pixels. Add far layers first. For a different wing use `K.par('spire:par_sil_vanes', 0.2, 0)`. Props from another wing include their group as shown above.
- Use `K.skin` for solid masonry, `K.wall` for background regions and `K.plat` only where a walkable platform belongs. For example, `K.plat(8, 12, 9, 'spp_stock')` creates a five-tile Spire run. Choose an odd length for the central suspension eye. The runtime's `ledgeFrame` uses the regular ends for a two-tile run even though the sheet also contains `l2` and `r2`.

## Keep each room readable

Use the repository palette, light from above right, 8 px courses and 288–336 px halls. Check every composition against Straker at 64 px. Keep foreground clutter low, leave 96 px beneath hanging pieces and reserve the bright walking bevel for playable edges.

- **Observatory** — follow the brass meridian to one large instrument per bay. Choose one moon per view. The frost clusters, mill trough, belt contacts and barrel wear were revised. The tabletop globe is intentionally smaller than the atlas.
- **Ramparts** — break up the long wall with isolated repairs and scorches. The distant lights, undercroft arches, winch and cart stone were varied. Keep the 111–113 px signal fire clear of shutters. Check the pennants against lanterns in both wind states.
- **Clock** — set the 286 px dial in its own bay. Separate the drive strip, gear wall and train landmark. The hour panel fits a single 128 px inset. The pinion card is larger and the machinery feet show wear.
- **Spire** — choose one Black Bell per room. Separate the seal floor, seal strip and keystone panel. The latter has one horned boss per 256 px. The paired vault bays and strapped bell stock distinguish them from adjacent designs. Use the full 44 × 72 px portal for passage. The smaller stair arch is distant scenery.

## Rebuild and verify

From the repository root, substitute the wing key as needed. Keep review pictures outside the checkout. Use a POSIX environment for the review pack if native Windows paths produce a leading slash before the drive letter.

```sh
node tools/art/arealib/check.mjs ramparts all
node tools/art/arealib/islands.mjs ramparts
node tools/art/arealib/review.mjs pack ramparts ../wing-review/ramparts
node tools/art/arealib/bake.mjs ramparts
node tools/art/arealib/catalog.mjs ramparts
node tools/check_flags.mjs
```

For in-game sheets start `python tools/serve.py 8410`. In another terminal with Playwright and Chromium available, run

```sh
node tools/flag_sheets.mjs ../wing-review/flags pieces ramparts_7v ramparts_7y ramparts_7z ramparts_88 ramparts_8h
```

Review the native-size frames, gusts, play captures and shift reports. For skylines, pan across a repeat with the camera moving and check that both copies agree. Test a flipped prop, an interior and reduced motion.

At handoff all 28 groups met their counts and value limits with zero problems or scale flags. Ledge runs of one through seven passed the island check. The bake audit matched 720 images and 608 ledge frames. Browser checks covered the five rooms, both wind states, flipped art, stillness and 85 ticks across each skyline seam. The wing guides record the original critic rounds and subsequent refinements.

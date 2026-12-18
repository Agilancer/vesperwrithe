# The 2D environmental art directive (the owner's, 17 December 2026): what it asks of an area library

The owner's standing brief for every environment asset from now on: premium, hand-illustrated gothic metroidvania art, true to
Velscour, the strongest existing library the minimum bar. It sits on top of `docs/ART_BIBLE.md` (law), `docs/briefs/area-art-run.md`
(the run's rules and every lesson the critics taught) and `docs/briefs/area-art-builders.md` (the contract). Where they agree it
adds nothing; where it asks for more, this file says how the library format answers it.

## Paint every piece in passes
1. **Silhouette**: a distinct outer shape you could name in black. 2. **Primary structure**: the real construction, proportions,
supports and the main material divisions. 3. **Secondary forms**: recesses, projections, overlaps, framing, transitions.
4. **Light and volume**: one light, upper right; hard bands; turning planes; contact shadows under every overhang, in every recess
and where one material meets another; a little reflected light on the shadow side. 5. **Material**: the surface that says what it is.
6. **Age and environment**: wear, damage, stains and growth where their causes are. 7. **Selective detail**: focal highlights and
the one story detail. 8. **Cleanup**: no stray pixels, clean contours, no banding, no awkward tangents. Primitive geometry only
blocks a piece in; it is redrawn until it looks illustrated. More maths is not more art.

## Seamless textures (`surfaces`, and `parallax` left-right)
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

## Material by material
Stone: blocks of intentional irregularity in size, depth, damage and set; recessed joints; chipped arrises; mineral stains; mass.
Distinguish fieldstone, polished marble, carved ashlar, old brick and living rock. Wood: grain along each member; knots, checks,
splits, worn fibres, joinery, varied board widths, hardware only where it does work. Metal: plate thickness, laps, rivets where
plates meet, sharp small highlights, dark recesses; iron, steel, bronze, brass and gold each their own; rust and verdigris where
water stands or runs. Rock and earth: angular planes and strata first, then detail; never a pile of identical stones. Growth:
branch hierarchy, taper, designed leaf clusters, no stamped leaves. Cloth: hung from real points, weight and folds in three tones,
torn edges, its own heraldry. Glass: frames, recesses, mullions, tracery, separate panes, restrained transmitted colour. The
supernatural: a growth logic and anatomy of its own, controlled asymmetry, restrained glow (never only glow).

## Parallax (`parallax` and `bgobj`)
Plan the area's back as one world, far to near: sky and weather; the far range or the castle's mass; distant architecture; the
middle distance with material and light; the near back wall behind play (`r.bands`). Each strip has its own silhouette, density,
value and contrast: far is darker, cooler, flatter and finer; near carries material and light. Use atmospheric compression for
distance. No recoloured copies, no row of identical towers or arches: vary skyline height, negative space and density inside the
512 period, set landmarks at irregular places, and let every repeat pitch divide 512. Imply streets, courts, entrances and links.
One moon, one castle (far strips only). `bgobj` are the independently placed landmarks that break a strip's repeat.

## Scenery, large pieces, ledges
* Complete objects with real thickness, supports, foundations, joints and fixings; side-on; clean alpha; never cropped; the foot is
  the lowest opaque row (floor), a wall piece shows how it is fixed, a hung piece what it hangs from. Variants differ in structure,
  not colour.
* Major pieces are small illustrations: rooflines, recessed openings, projecting ledges, framing, overlapping masonry.
* Ledges are whole structures: a walking surface (row 0, the collision line, quiet and lit), a front face, a body, an underside,
  ends, and what holds it (corbel, bracket, beam into the wall, post, or chains). Distinct left and right ends and the `l2`/`r2`
  alternates; a middle that repeats cleanly on 16 px; short, medium and long runs that all look built
  (`node tools/art/arealib/islands.mjs <area>` must report 0). Nothing decorative may look like a walkable edge.

## Light and atmosphere
Dark-to-mid, cool backs; the brightest pixels on what he can touch or on a flame. Contact shadows and reflected colour; hue shifts
from lit (warm or moon-teal) to shadow (plum, night blue). No large local light pool baked into a repeating texture: a flame is
flagged with `flames` and the engine lays and flickers its light. Brightness yardsticks (`review.mjs value`): Straker mean 57 /
p90 97; a prop or ledge body 80 / 130 at most; a back wall 65 / 110 at most.

## Animation
The library format bakes still pieces. Fire is animated by the engine from each piece's `flames`; nothing else in a library
animates, so do not draw frame sets. A hung or windblown piece is drawn at rest, and every hung or windblown piece in one area
leans the same way.

## Look at it, every time (the sheets are the judge, never the code)
* Each piece at 1x and magnified: `node tools/art/arealib/sheet.mjs <area> <group> <dir>` (`ZOOM=3` for scenery and extras; `ZOOM=2
  TAG=_2x` for bgobj), Straker at true size beside it.
* Every surface 5 x 5 at 1x beside its greyscale: `node tools/art/arealib/review.mjs tile5 <area> <dir>`.
* Parallax in motion: `review.mjs pan <area> <dir>` (each strip at three camera positions, silhouettes over a farther one).
* Values: `review.mjs value <area> [group]`; any picture greyscale: `review.mjs gray <png>`.
* Pieces together: `node tools/art/arealib/mock.mjs <area> <dir> 1,2,3,4 2` and the composed rooms (`... scenes 2`).
* Originality: `node tools/art/arealib/cross.mjs <area> surfaces|parallax <dir>`.
* A whole critic round in one folder: `review.mjs pack <area> <dir>`.

## The two critics (concurrent, review-only, up to three rounds; re-review only what changed)
1. **Senior pixel art and environmental art director**: craftsmanship, cluster quality, architectural belief, silhouette, material,
   shading and volume, scale to Straker, originality and storytelling, palette discipline, consistency with the shipped art. Flags
   anything cheaply generated, over-geometric, generic, unfinished, noisy, flat or under-detailed.
2. **Senior environmental technical artist**: seamlessness, repetition over large surfaces, transitions, each asset's usability
   (origins, attachment, ground line), parallax depth and scrolling continuity, layer separation, perspective, ledge readability,
   scale relations, runtime cost (sizes, memory). Flags anything that exposes the generator or breaks the illusion.
They answer in the format of `docs/briefs/area-art-critics.md` (VERDICT, SCALE, SENSE, FIX NOW, NEXT ITERATION, PRAISE). What is
left after round three is written down honestly in the area's `docs/<AREA>_ART.md`.

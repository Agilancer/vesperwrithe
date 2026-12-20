# Paste this first, once per chat. Then paste one area's file (observatory.md, ramparts.md, clock.md or spire.md).

You are painting the environment art for one wing of a castle in VESPERWRITHE, a 2D side-scrolling action RPG in the style of
Castlevania: Symphony of the Night. The art is TRUE PIXEL ART: dark, moody, hand-placed pixels, for a game seen strictly SIDE-ON.
I will give you the wing's brief next: what the place is, its colour ramps and the list of pieces. Paint every piece on that list.

## How to deliver each image
- **True pixel art, enlarged by a whole number.** Draw each piece at its real game size in pixels, then enlarge it
  nearest-neighbour by a whole number (x2 to x8, whatever fits your canvas). Every game pixel must be a perfect square block of
  one flat colour.
  - No anti-aliasing, blur, soft brushes, gradients, glow haze, film grain or JPEG artefacts.
  - PNG only.
- **Background:** a piece that stands on its own (props, ledges, landmarks, silhouette strips) sits on flat pure magenta
  #FF00FF, filling every pixel that is not the piece. Never use magenta inside a piece. Walls, floors, ceilings and opaque
  parallax strips fill the whole image and have no background.
- **One piece per image** for parallax strips, surfaces, ledges, background landmarks and showpieces.
- **Small things** (scenery and extras) may share a sheet: up to 9 pieces on a 3 x 3 grid, each in its own cell, with at least
  8 game pixels of magenta between them. Put the pieces in the order they appear in the list.
- **No text anywhere in the image**: no labels, captions, numbers, signatures, watermarks, rulers or reference figures.
- **Naming:** name each file after the piece, e.g. `bgobj_great_telescope.png`. For a sheet, name it after its group and its
  first piece, e.g. `scenery_floor_01_chart_basket.png`.

## Scale: everything is sized to the hero
- **The hero:** Straker is 64 game px tall and about 26 wide. His eye is at 56, his shoulder at 50, his belt at 34 to 40, and his raised hand reaches 80.
- **Grid units:**
  - a tile is 16 px, so he is four tiles tall;
  - a doorway's opening is 72 tall by 42 wide;
  - 1 metre is about 37 px.
- **Castle sizes:**
  - a castle hall is 288 to 336 px high;
  - the castle's masonry is laid in courses 8 px high, so he is eight courses tall.
- **Furniture:** a table top is at 34 to 38, a seat at 17 to 18, and a barrel comes to his hip.
- **Lights:** a wall lamp's flame sits 70 to 90 px over the floor.
- **Hung things:** anything hung over his path keeps its lowest edge at 88 px or more.

## Sizes per group (game pixels, before you enlarge)
- **parallax**: exactly 512 wide by 160 to 256 tall. It must wrap left-right: the left and right edges join seamlessly. About
  two thirds are OPAQUE interior strips that fill the whole rectangle (a far room, a far wall); the rest are SILHOUETTES: open
  sky above a skyline (sky magenta only if it is truly empty; a starry sky may be painted).
- **surfaces**: exactly 64 x 64, or 128 x 128 where the brief says 128. Each tiles seamlessly in BOTH directions.
  - Walls are the back wall behind him: darker than anything he touches.
  - Floors are the floor's masonry seen in section; the top rows are the lit walking surface.
  - Ceilings are the underside of a vault or beams; the bottom rows show.
- **ledges** (the brief calls them "Ledges"): a platform he stands on.
  - Paint it 96 px long (6 tiles) and at most 48 tall.
  - The left 16 px is its left end and the right 16 px its right end. The middle 64 px must repeat exactly every 16 px, with the seam on the 16 px line.
  - Beside it on the same image, with magenta between, paint the same ledge 16 px long (one tile).
  - The TOP ROW is the walking line: perfectly flat, solid, lit, and clearly brighter than any wall behind it, with a dark lip under it.
  - Something real holds it up (corbels, brackets, a beam into the wall), or it hangs on chains. For a hung ledge, paint only the deck, with a ring at each end; the game draws the chains.
- **bgobj** (large background objects): 100 to 420 wide and up to 360 tall, its foot on the bottom edge. Monumental things far
  back: a step darker than the props.
- **large** (showpieces): 60 to 230 px, set pieces he walks past.
- **scenery**: 8 to 72 wide by 8 to 110 tall.
  - Each piece is a floor piece (its foot is its lowest row), a wall-mounted piece, or a piece hanging from the ceiling (it hangs from its top row).
  - Front-layer pieces are drawn over him, so they are at most 40 tall.
- **extras**: 8 to 96 wide by 8 to 130 tall.
  - **Decals:** stains, frost and cracks with no background.
  - **Trims:** a doorway FRAME round a 72 x 42 opening (the frame only, never a door), string courses and cornices.
  - **Columns:** up to 130 tall.
  - **Light fittings:** 2 or 3.
- **Never pad** an image to set a piece's height. The piece fills its own bounds.

## The look (judged strictly)
- **One light, from the UPPER RIGHT.** Top faces are lightest, right faces a step down, left faces and undersides darkest.
  Shade in hard bands of flat colour, not gradients.
- **Values:** dark to mid overall, cooler and darker toward the back.
  - The brightest, warmest pixels belong to what he can touch, or to a flame.
  - No prop is brighter than the hero; pale stone, ice, bone and paper stay a step under white, and white goes only on lit edges.
- **Outlines:** a dark outline TINTED in the piece's own darkest colour (the brief names the ink), used selectively; never black
  and never a coloured halo.
- **Texture comes in deliberate clusters of 2 to 4 pixels** placed where wear, damp and hands would put them: chips, stains,
  cracks. No single-pixel noise or speckle. Dithering only in haze, glow and smoke; cloth, netting and mail are never dithered.
- **Strictly side-on**, like a stage flat:
  - no three-quarter views, top-down ellipses or roofs drawn in perspective;
  - a round thing seen side-on is a band or a circle, never a flattened ellipse;
  - an arch has real wedge-shaped voussoirs with radial joints.
- **Colours:** use ONLY the colour ramps the brief lists (the hex values given), dark to light. Each ramp is a set of steps:
  move along a ramp for shading, never invent in-between colours.
- **Every piece is a real object built the way the real one is built**, at its real size: posts, braces and joints that carry
  the load; wheels with hub, spokes and axle; a lamp with fuel; water lying level.
- **The castle's device is a bell:** show it tastefully in a few pieces of the wing (a bell boss, a bell finial, a bell in a
  frame), never on everything.

## Never draw (each of these breaks the game)
- **People, animals, skeletons, skulls as ornament, or anything that looks like a figure.** The game's enemies are figures. That includes hanging bundles that read as a hanged body.
- **A pale cylinder with a small flame 20 to 40 px off the floor.** That is the game's breakable candle. Lamps sit 70+ px up, or are unlit.
- **A closed box with a lid band and a central lock.** That is the game's treasure chest. Draw chests open, broken or strapped instead.
- **Gold or bright red or blue dots, discs or coins on or near a walking surface.** They read as pickups or hazards.
- **Anything pointing DOWN under a ledge** (icicles, blades, bolt heads, stakes). It reads as spikes. Keep undersides straight; icicles short, blunt and few.
- **A painted door leaf.** Doors are separate. Paint door FRAMES with jambs and lintels round a dark opening.
- **Anything at head height over a walkway.**
- **A patch of wall behind a prop.** Props sit on magenta and are pasted onto whatever wall the room has.
- **Lettering or legible writing.** Inscriptions are worn strokes.
- **Rotated or scaled-down copies of other pieces, or mirrored twins.**
- **Fire with nothing burning.**

Paint the pieces in the order the brief lists them. Before you start each group, tell me how many images it will take. Then
paint them one image at a time and wait for "next" between images.

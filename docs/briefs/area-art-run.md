# The December 2026 production run: what every builder of an area library needs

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

## Hard rules the checker enforces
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

## How the files fit (do not edit the group modules or `index.mjs`)
The lead has written `tools/art/<area>/index.mjs` (GROUPS = the tier's counts) and one module per group that **collects every part
file `_<group>_<name>.mjs` in the folder automatically** (sorted by file name; any name containing `kit` is skipped). So:
* write your pieces in part files of about 8 to 12, e.g. `_scenery_a.mjs`, `_scenery_b.mjs` (the letter ranges you own are in your
  task), each `export const ITEMS = [ ... ]` (plats too: an array of ledge kinds `{ k, title, h, chain?, run(n) }`);
* write helpers in your own kit, `_<group>_kit.mjs` (or `_<group>_kit2.mjs`); you may import other kits of THIS area read-only once
  they exist, but never rely on another builder's file being finished;
* write each part to disk as soon as it passes; a crash then loses little.
* Never touch: other areas' folders, `tools/art/arealib/`, `palette.mjs`, `px.mjs`, `deco/*`, `env.mjs`, `tiles.mjs`, `src/`, `assets/`,
  docs. No `git`. Do not run `bake.mjs`. Scratch pictures go under `/tmp/claude-0/s/403359671781/scratchpad/<area>-<your role>/`.

## The piece contracts in one place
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

## Scale, sense and the traps (the critics flag these first)
Straker: 64 px tall, ~26 wide, eye 56, shoulder 50, belt 34 to 40, raised hand 80. Tile 16. Doorway 72 x 42 inside the jambs. 1 m is
about 37 px. Use the table in `area-art-builders.md`. Wall-mounted lights put the flame 70 to 90 px over the floor. Hung things over
his path have their lowest edge at 88 or more. Every hung thing hangs from something real; every ledge is held up.
Never: a candle look-alike (a pale cylinder with a flame is a candle: the game's candles are breakable pickups); a gold or bright
red/blue dot on a walking line (pickup/hazard); blades or stakes pointing down under a ledge (spikes); a bright humanoid or skeleton
(enemy); a door leaf painted on a wall (doors come from `tools/art/door.mjs`: give FRAMES, jambs, lintels, arch heads, never a
leaf); a top-down ellipse for something round in this side-on world; a rotated or scaled bitmap; single-pixel noise; dither as
cloth or mail ("dither tarps"); fire with no fuel; water not level; grain across the plank; mirrored-twin stamping.

## Craft (what separates the benchmark from filler)
Each piece is a real object built the way the real one is built, at its real size, lit from the UPPER RIGHT (tops +2, right faces
+1, left faces and feet -1), shaded in hard bands, with a selective tinted-dark outline (`outline()` in `tools/art/deco/_brush.mjs`;
the area brief names its outline ink). Texture is clusters: chips, stains and wear in 2 to 4 px groups placed with intent (where water
runs, where hands touch, where feet scuff). Vary silhouette, size and material inside every group. A sheet of yours set beside the
Cinder Quarter's or the Cloister's must not look lesser: if it does, redo it before you move on.

## Work loop
1. Put your ROSTER (key, title, size, one line of what and why) in a comment at the top of your first part file.
2. Part by part: `node tools/art/arealib/check.mjs <area> <group>` must report 0 problems for your items (the "want N" count is met
   only when every builder is done: ignore that line until then); heed every SCALE flag. Then render with Straker beside each piece,
   `node tools/art/arealib/sheet.mjs <area> <group> <scratch> [first [count]]` (`ZOOM=2`, `ZOOM=3` for small things), and LOOK at the
   PNGs with the Read tool. Fix what is wrong.
3. When your groups are done: `node tools/art/arealib/mock.mjs <area> <scratch> 1,2,3,4 2` and look at your pieces in rooms.
4. Self-critique as both critics (scale with numbers, sense, seams, repetition, silhouette variety, light, originality), fix, then report.

## What the critics flagged on the first area (the Wharf, round 1): check your own pieces for these before you report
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

## And on the second (Tanners' Steps, round 1)
* **`ENV.carpet` 0..2 is almost the blood ramp.** Dyes, stains, cloth and runs in it read as blood or raw meat, above all a crimson
  streak out of a dark hole (a wound) or red drops near the floor. Use `ENV.carpetPool` 1..3 for madder and wine; nothing red within
  12 px of the walking line.
* **Liquid lies level**: a surface 1..2 px under the rim with one cool sheen row; never lobes hanging over a lip, never a peaked line.
* **Shapes that read as something else**: a round-headed slab with writing is a headstone; a hide over a beam with a hump and an
  overhang is a standing animal; a pale pelt hung by a point with splayed limbs is a hanged figure; a cog with teeth is a saw blade.
* **A piece never carries its own patch of wall** behind it: it is pasted onto whatever wall the room has.
* **A ledge is held at the wall or on chains**: posts that stop in the air, louvres with no brackets and joist ends drawn as legs fail.

## And on the third (Tanners' and the Approach, round 1, the environment critic)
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

## And on the fourth (the Bone Yards, round 1, both critics)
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

## And on the fifth (Mages' Rise and Dukes' Row)
* **Ledges are laid from their frames, not from `run(n)`**: the game cuts `run(5)` into l, m, c, a, r (16 px each) and lays runs
  from them, so anything of a leg, knee, arch tail, glow or outline that reaches into m (x 16..31) or a (x 48..63) floats under
  the ledge in some run. Keep everything special in x < 16, 32..47 and ≥ 64 (outlines too). Run `node tools/art/arealib/islands.mjs
  <area>` (it must report 0) and look at `layPlat(cutPlat(kd), n)` for n = 1..7: nothing may float or stop half-drawn.
* **A hanging ledge says so**: pass `{ chain: true }`, or it is laid as a held ledge and floats.
* **Back walls stay under the floors**: every wall's mean at 65 or under and its p90 at 110 or under; a painted sky or trompe view
  is dimmed like a wall (and never puts a moon on it).
* **Nothing coin-like under his feet**: gilt dots, discs or masks in a floor's top rows or a ledge's top rows read as pickups.

## Final report (under 350 words)
Files you wrote; key list per group; weakest keys, honestly; deliberate scale exceptions; the last `check.mjs` line per group.

## Phobos districts (wharf, tanners, approach, boneyards, magesrise, dukesrow): the city rules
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

## Castle Velscour wings (ossuary, conservatory, menagerie, mirrors, foundry, observatory, ramparts, clock, spire)
* Interiors of one castle: the back wall reads in **8 px courses** wherever it is masonry (he is eight courses tall); halls are 288
  to 336 px high, so the tall pieces (bgobj, columns, parallax) have room. Light from the UPPER RIGHT (a window, the moon, a lamp).
* **The castle's device is a bell** (ART_BIBLE rule 9): carry it tastefully somewhere in every wing (a bell boss, a clapper, a
  bell-shaped finial, a bell in a frame, a bell on a banner), never on everything.
* Each wing already has a few generated props in `tools/art/deco/<area>.mjs` (listed in the area brief): do not redraw them; build
  the library's own, better and different.

## The five builder roles of a new area (each owns disjoint files in `tools/art/<area>/`)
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

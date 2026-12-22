## MONSTER ART, PROPORTIONS & ANIMATION DIRECTIVE

Approach this task as a professional pixel artist, creature designer,
anatomical illustrator, and 2D skeletal animator working in JavaScript.

Study the existing art references, art handoffs, master palette
(`tools/art/palette.mjs`), bake scripts (`tools/art/foes/`,
`tools/art/bosses/`), and the main playable character's rendering and
rigging techniques before beginning. Use the playable character
(Straker) as the minimum artistic quality benchmark, as well as the
primary reference for scale, anatomical proportions, pixel density,
palette discipline, and artistic consistency.

---

### CHARACTER SCALE & RELATIVE DIMENSIONS

- Use the main playable character as the absolute size reference
  when designing every monster, enemy, creature, and boss.
- Inspect the playable character's actual rendered dimensions,
  standing height, body proportions, head size, limb thickness,
  equipment dimensions, and pixel density.
- Render the playable character alongside each enemy at identical
  in-game scale throughout the design and review process.
- Establish believable relative sizes based on each creature's
  species, anatomy, role, intended threat level, and established lore.
- Human-sized enemies should have proportions and dimensions
  consistent with the playable character, accounting for natural
  differences in stature, build, posture, and equipment.
- Quadrupeds, flying creatures, supernatural beings, and monstrous
  enemies should have deliberately considered dimensions relative
  to the player.
- Large enemies should communicate imposing physical presence.
  Smaller enemies should retain sufficient detail and readability
  without being artificially enlarged.
- Bosses and exceptionally powerful creatures should have an
  appropriately commanding presence where their design warrants it
  (matching the grand, gothic scale of *Castlevania: Symphony of the
  Night* bosses).
- Maintain consistent 1:1 pixel density across all characters.
  Construct larger creatures with additional authored anatomical
  detail rather than scaling up lower-resolution artwork.
- Measure visual body dimensions independently of transparent canvas
  padding, extended wings, weapons, tails, and animation extremes.
- Verify scale during idle, movement, combat, and extreme poses within
  the actual gameplay environment.
- Ensure feet, ground contact (`oy` anchor), attack reach, collision
  boundaries (`w`/`h`), and environmental clearance (doorways,
  ceilings, stairs, platforms) remain believable and consistent.
- Never judge character scale from an independently cropped or
  automatically resized preview.

---

### ANATOMICAL PROPORTIONS

- Use the main playable character as the anatomical proportion
  reference as well as the overall size reference.
- Measure the playable character's actual head-to-body ratio,
  shoulder width, torso length, pelvis width, arm length, leg
  length, hand size, foot size, and joint positions.
- Establish these measurements as a consistent proportional
  reference system for humanoid characters.
- Preserve believable relationships between individual body parts,
  including the thickness and taper of limbs, neck length, shoulder
  placement, facial features, and extremities.
- Avoid disproportionately large heads, oversized hands, tiny feet,
  excessively short limbs, narrow shoulders, elongated torsos, and
  other unintended cartoon-like or chibi proportions.
- Humanoid enemies should appear to inhabit the same physical world
  as the playable character, with consistent anatomical stylization,
  facial feature scale, equipment scale, and detail density.
- Differentiate muscular, slender, towering, hunched, emaciated,
  armored, and heavily built characters through intentional changes
  to their underlying anatomical construction.
- Account for the thickness of armor, clothing, helmets, boots,
  and accessories around the underlying anatomy.
- Ensure weapons, shields, equipment, and accessories are appropriately
  proportioned to their wielder's hands, body, strength, and stature.
- For nonhuman creatures, establish species-appropriate anatomical
  proportions using believable skeletal and muscular relationships.
- Study the relative dimensions of skulls, jaws, rib cages, spines,
  pelvises, limbs, paws, wings, and tails before constructing the rig.
- Maintain the game's established artistic stylization across all
  species while preserving their distinct anatomical identities.
- Intentional monstrous exaggeration is encouraged when it strengthens
  character identity, menace, silhouette, or supernatural qualities.
  Exaggeration must appear deliberate and anatomically coherent.
- Maintain consistent anatomical proportions throughout every
  animation. Prevent unintended changes in bone length, body volume,
  head size, limb thickness, and joint relationships.
- Compare characters in neutral poses beside the playable character
  using a shared ground line and identical pixel scale. Evaluate
  both their overall dimensions and the relative proportions of
  individual anatomical components.

---

### PIXEL ART CRAFT, PALETTE & FIGURE-GROUND READABILITY

- Design each character's silhouette, anatomy, proportions, and
  personality before adding surface details.
- Use JavaScript as a precision pixel-drawing instrument. Combine
  hand-authored pixel clusters, custom contours, indexed pixel masks,
  tapered anatomical forms, and disciplined procedural shading.
- **Strict pixel purity (zero vector/canvas artifacts):**
  - Write crisp, opaque, integer-aligned pixels only. Never rely on
    Canvas anti-aliasing, blurred `ctx.rotate()`/`ctx.scale()`
    transforms, soft radial gradients, or `globalAlpha` transparency
    washes.
  - Eliminate mixels (never mix 1×1 pixels with scaled 2×2 blocks).
  - Avoid jaggies, pillow shading (uniformly darkening inward from
    every edge), banded outlines, and random 1-pixel orphan noise.
  - Favor deliberately designed shapes and readable pixel clusters
    over mathematical primitives (avoid circles, rectangles, and
    uniform thick lines assembled into a character).
- **Lighting, palette & material separation:**
  - Strictly use the game's master palette ramps (`tools/art/palette.mjs`)
    and dark ink outline (`#140d1f`) with hue-shifted shadows and
    selective internal outlines (sel-out).
  - Light 3D forms consistently from the upper-left key light with
    subtle cool/moonlit ambient bounce and crisp specular/rim
    highlights.
  - Give each material distinct visual properties: specular metal,
    matte leather, bruised/pale flesh, clumped fur, dry bone,
    cracked stone, and draped cloth must all read differently.
  - Maintain clear dark/mid/light internal value steps so runtime
    two-tone hit flashes (`hit1`/`hit2`) read crisply instead of
    washing out into flat silhouettes.
- **Figure-ground contrast (critical for dark gothic rooms):**
  - Never let an enemy's value range disappear into dark castle
    masonry, wood, or foliage. Even dark-armored or shadow creatures
    must maintain a clean dark outer silhouette (`#140d1f`), higher-value
    rim highlights along the head/shoulders/weapon, and recognizable
    focal accents (eyes, blades, pale bone, tarnished gold, embers,
    or spectral glow).
  - Preserve the game's grimdark *Symphony of the Night* identity
    without muddying readability at native gameplay resolution.
  - Every detail must contribute to form, material, personality,
    readability, or visual storytelling.

---

### RIGGING, ANIMATION & COMBAT READABILITY

- Improve the underlying skeletal rig wherever it benefits the art.
- Draw intricate details in bone-local coordinates so they remain
  physically attached throughout animation, snapping final rasters
  cleanly to the pixel grid without swimming or shimmering pixels.
- Use anatomically appropriate pivots, articulated joints, tapered
  limbs, dynamic depth ordering (front/back limbs, torso, head,
  weapon), and believable weight distribution.
- Use pose-dependent corrective artwork to prevent collapsing joints,
  unnatural stretching, and rigid cardboard-cutout movement.
- Incorporate anticipation, weight transfer, movement arcs, overlapping
  action, follow-through, secondary motion, and intentional timing.
- Give each creature its own movement personality based on its anatomy,
  proportions, mass, materials, and behavior (e.g., shambling drag,
  armored march, coiled predatory prowl, heavy wingbeat upstroke vs.
  power downstroke).
- Ensure shoulders, hips, spines, necks, and heads participate
  appropriately in movement instead of relying entirely on rotating
  limbs around a stationary torso.
- Articulate tails, wings, jaws, ears, clothing, armor plates,
  cloaks, and hanging accessories independently where appropriate.
- Preserve anatomical volume and believable joint relationships
  throughout movement.
- **Combat readability & game-feel alignment:**
  - **Telegraphs:** Every attack must feature an unmistakable wind-up
    silhouette (raised/drawn weapon, coiled posture, jaw opening,
    or bright eye/weapon glint) held long enough for the player to
    read and react before active damage frames begin.
  - **Active strikes & smears:** Fast swings, lunges, and slashes
    should use hard-edged, palette-locked pixel motion smears
    consistent with the hero's weapon trails—never soft blurs.
  - **Hitbox honesty:** The creature's visual torso/limb mass must
    align closely with its collision/hurtbox (`w`, `h`), and active
    attack visuals must match the actual `F.strike` damage box and
    frame timings.
  - **Hit, recoil & death states:** Author distinct `hurt`/`reel`
    recoil frames and satisfying, species-appropriate `death`
    sequences (collapse, crumble, cleave, or dissolve) that feel
    weighty and match the creature's debris palette (`bits`).
- **Engine & atlas integration:**
  - Maintain stable ground contact (`oy` at the feet), planted feet
    matching any root-motion `adv` or walk speed (zero ice-skating),
    and clean attachment of weapons/projectiles.
  - Author sprites facing right (`+X`) and verify that runtime
    horizontal mirroring (`mirrored`) preserves balance, anchor
    alignment (`ox`), and silhouette clarity with no horizontal jump.
  - Preserve existing gameplay mechanics, frame-count contracts, and
    combat timing unless explicitly instructed otherwise.

---

### VISUAL VALIDATION

ALWAYS render and visually inspect the actual artwork. Never judge
artistic quality exclusively from source code.

Compare original and revised artwork side by side at **1x native
resolution** and **4x nearest-neighbor magnification**. Inspect
animated playback (full cycles) and representative extreme poses
(idle, walk contact/passing, attack telegraph, attack active/smear,
hurt, death).

Render comparison sheets under **three views** using identical pixel
density, camera zoom, and shared ground alignment:
1. **Scale & Proportion Lineup:** Main playable character standing
   directly beside the original and revised enemy on a shared ground
   line, tested in both left and right facings.
2. **In-Environment Readability Pass:** Main playable character and
   revised enemy composited over actual dark and mid-tone in-game
   room tiles/backgrounds to verify figure-ground contrast.
3. **Hitbox & Anchor Verification Strip:** Key combat/movement poses
   with ground anchor (`ox`/`oy`), body box (`w`/`h`), and active
   attack box overlaid to confirm visual-to-gameplay honesty.

Explicitly verify the following:

- Overall size relative to the player.
- Head-to-body ratio and individual anatomical proportions.
- Shoulder, torso, pelvis, and limb relationships.
- Equipment and accessory scale.
- Consistent 1:1 pixel density, pixel purity (no AA/mixels/pillow
  shading), and master palette adherence.
- Figure-ground contrast and silhouette readability over actual room
  backgrounds.
- Attack telegraph clarity, motion smears, and hitbox alignment.
- Anatomical consistency, planted feet, and flip stability throughout
  movement.
- Artistic quality relative to the main character.

Use TWO independent specialist critics working concurrently:

1. **PIXEL ART, ANATOMY & READABILITY CRITIC**

   Evaluate silhouette, anatomy, anatomical proportions, relative
   physical scale, pixel precision, lighting/shading, material
   readability, figure-ground contrast against actual room
   backgrounds, personality, visual hierarchy, style consistency, and
   side-by-side comparison with the playable character.

   Identify anything that appears disproportionate, cheaply
   procedural, anatomically incorrect, muddy against dark tiles,
   anti-aliased/mixelated, pillow-shaded, visually generic,
   excessively geometric, or inferior to the established artistic
   benchmark.

2. **ANIMATION, SKELETAL RIGGING & COMBAT-FEEL CRITIC**

   Evaluate articulation, weight, movement personality, timing,
   attack telegraph clarity, motion smears, anatomical integrity,
   bone proportions, attachment stability, relative movement scale,
   ground contact, hitbox/visual alignment, horizontal flip
   consistency, and frame-to-frame pixel stability.

   Identify unnatural movement, disconnected anatomy, sliding feet,
   collapsing joints, changing body proportions, swimming pixels,
   unclear wind-ups, rigid appendages, and insufficient secondary
   motion.

Both critics must inspect actual rendered results alongside the main
playable character (including over-background and extreme-pose
views) and provide specific, actionable feedback.

Implement their recommendations and repeat until both approve or
three review rounds have been completed. Report any remaining
deficiencies honestly.

---

### EFFICIENCY

Cache character measurements, palette lookups, references, and
baseline renders. Establish the playable character's anatomical
reference measurements once and reuse them throughout the assignment.

Use compact comparison sheets. Rebuild only affected assets/atlases
during iteration. Re-review only changed or previously rejected work.
Reuse proven rendering and rigging helpers without sacrificing
individual creature identity.

Keep all creative complexity in offline bake-time artwork generation
(`tools/art/`) to preserve 60 Hz runtime performance.

Spend compute on visible artistic improvements. Avoid unnecessary
infrastructure, redundant analysis, excessive documentation, and
unrelated changes.

---

### FINAL QUALITY STANDARD

Every creature should look as though it was designed by the same
professional *Symphony of the Night*-caliber pixel artist using the
same anatomical reference guide, master palette, lighting direction,
physical scale, and production standards.

The main playable character and surrounding enemies should appear
completely natural standing beside one another in the same scene,
with unmistakable silhouettes and crisp readability in live combat.

The finished artwork should look meticulously hand-pixelled and
professionally animated despite being generated entirely through
JavaScript.

Make it exceptional. Do not settle for merely functional.
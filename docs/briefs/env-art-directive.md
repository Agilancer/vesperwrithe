# The owner's 2D environmental asset directive (16 December 2026)

The owner's standing brief for every area art library: revising the libraries already made (all but Bellmourn and the
Gallowswood, which had their pass) and building the missing ones, in play order. Verbatim below. How it is applied to a
library (what a revision may change, the critics, the checks) is in `docs/briefs/library-revision.md`.

## 2D ENVIRONMENTAL ASSET CREATION & ART QUALITY DIRECTIVE

Approach this assignment as a veteran pixel artist, environmental
concept artist, architectural illustrator, and JavaScript technical
artist specializing in exceptionally detailed, atmospheric, premium
2D Metroidvania games.

Your objective is to create stunning, individually recognizable,
professionally illustrated environmental assets that faithfully
maintain the established artistic identity of Vesperwrithe and the
Velscour universe.

Study the existing art reference library, approved artwork, style
guides, environmental art handoffs, rendering techniques, and the
highest-quality assets currently in the repository before beginning.

Use the strongest existing artwork as your minimum quality benchmark.

ARTISTIC DIRECTION

- Preserve the established grimdark, gothic, hand-pixelled aesthetic.
- Maintain consistent pixel density, perspective, proportions,
  outlines, lighting direction, contrast, and palette conventions.
- Favor richly illustrated, atmospheric, structurally believable
  artwork with strong artistic character.
- Combine dramatic silhouettes, intricate craftsmanship, architectural
  depth, weathered materials, and environmental storytelling.
- Create deliberate visual hierarchy using large primary shapes,
  medium structural details, and carefully controlled fine details.
- Give every asset a recognizable identity and artistic purpose.
- Preserve areas of visual rest so intricate details remain readable.
- Avoid generic procedural geometry, simplistic shapes, excessive
  symmetry, flat surfaces, random pixel noise, and repetitive patterns.
- Avoid smooth vector graphics, excessive gradients, artificial blur,
  and rendering techniques that conflict with the game's pixel art.
- Never sacrifice the established art style for increased detail.

SCALE & PROPORTIONS

- Use the main playable character as the definitive physical scale
  and proportion reference for environmental artwork.
- Render representative assets alongside the player at actual gameplay
  resolution during development.
- Ensure doors, windows, staircases, railings, furniture, architectural
  features, and decorative objects have believable relative dimensions.
- Consider how inhabitants would physically interact with structures
  and objects.
- Monumental architecture should feel intentionally enormous while
  retaining appropriately scaled individual construction details.
- Maintain consistent material scale between neighboring assets.
  Bricks, wooden boards, chains, masonry blocks, and decorative elements
  should belong to the same physical world.
- Account for atmospheric perspective and distance when establishing
  the apparent scale of background scenery.
- Preserve consistent pixel density across large and small assets.

JAVASCRIPT PIXEL ART CONSTRUCTION

Treat JavaScript as a precision illustration instrument.

Use the existing artwork generation pipeline to construct deliberately
designed pixel art through combinations of:

- Hand-authored pixel clusters.
- Indexed pixel masks.
- Custom polygon contours.
- Irregular architectural profiles.
- Curved and tapered structural elements.
- Material-specific drawing functions.
- Layered surface treatments.
- Selective directional highlights.
- Contact shadows and ambient occlusion.
- Controlled dithering.
- Deterministic procedural variation.
- Individually authored decorative motifs.
- Carefully placed damage and weathering.

Construct complex assets in deliberate artistic passes.

1. SILHOUETTE
   Establish a distinctive and immediately recognizable outer shape.

2. PRIMARY STRUCTURE
   Construct the underlying physical form, architecture, proportions,
   supporting elements, and major material divisions.

3. SECONDARY FORMS
   Introduce depth through recesses, projections, overlapping surfaces,
   framing, structural transitions, and smaller architectural features.

4. LIGHTING & VOLUME
   Establish directional lighting, shadow masses, turning planes,
   reflected light, and contact shadows.

5. MATERIAL DEFINITION
   Introduce carefully authored surface characteristics that communicate
   the actual material.

6. AGE & ENVIRONMENT
   Add believable wear, damage, staining, vegetation, deterioration,
   and evidence of the surrounding environment.

7. SELECTIVE DETAIL
   Add focal highlights, intricate ornamentation, small imperfections,
   and distinctive storytelling elements.

8. PIXEL CLEANUP
   Eliminate accidental noise, poor contours, awkward intersections,
   excessive banding, and unnecessary isolated pixels.

Primitive geometry may establish the underlying structure. Refine it
until the finished artwork appears individually illustrated.

Never assume that additional mathematical complexity automatically
produces better artwork.

SEAMLESS & REPEATING TEXTURE CREATION

Create genuinely seamless, richly detailed material textures that
remain visually convincing across extensive surfaces.

Every repeating texture must be specifically designed for its intended
tiling directions.

- Ensure mathematically compatible opposite boundaries.
- Continue material shapes, outlines, cracks, grain, shading, and
  structural features naturally across tile boundaries.
- Generate boundary-crossing features using wrapped coordinates or
  equivalent periodic construction techniques.
- Avoid visible edges, artificial dark borders, frames, and isolated
  rectangular patches.
- Maintain consistent lighting and material scale across tile seams.
- Avoid relying on mirroring to disguise poorly constructed edges.
- Avoid recognizable repeating diagonal patterns, evenly spaced
  features, identical cracks, and regularly distributed damage.
- Do not place distinctive focal objects directly into frequently
  repeating base textures.
- Keep repeating materials visually interesting without allowing
  individual motifs to reveal the repetition immediately.

Construct texture variation at THREE distinct scales:

MACRO SCALE
Large differences in structural composition, material condition,
value distribution, geological formation, masonry arrangement, and
environmental exposure.

MESO SCALE
Individual stones, boards, bricks, panels, fractures, seams, grain
formations, and overlapping material structures.

MICRO SCALE
Small chips, highlights, pores, scratches, fine grain, and carefully
authored pixel clusters.

All three scales should work together.

A texture composed entirely of microscopic surface noise will appear
flat and artificial regardless of its complexity.

ANTI-REPETITION TECHNIQUES

Where supported by the existing rendering system, create families
of compatible assets instead of depending on a single repeating tile.

Consider creating:

- Multiple genuinely distinct base texture variants.
- Edge-compatible randomized tiles.
- Wang tiles or equivalent compatible tile systems.
- Larger multi-tile material compositions.
- Horizontal and vertical transition pieces.
- Interior and exterior corner variants.
- Damaged and undamaged sections.
- Recessed and protruding sections.
- Alternate masonry arrangements.
- Partial transparent overlays.
- Material interruption pieces.
- Larger decorative surface features.
- Region-specific weathering overlays.
- Material-to-material transition textures.

Separate frequently repeated foundational material from distinctive
features such as large cracks, carved faces, symbols, missing bricks,
roots, structural damage, and elaborate ornamentation.

Allow these features to appear independently and at irregular
intervals.

Use stable seeded variation and spatially coherent distribution.

Weathering should follow believable environmental conditions.
Moisture collects near foundations, cracks spread from structural
weaknesses, exposed edges erode, and vegetation grows where conditions
support it.

Avoid distributing every type of detail uniformly across a surface.

Simply changing colors, mirroring, rotating, or resizing the same
underlying artwork does not qualify as meaningful variation.

MATERIAL-SPECIFIC ART DIRECTION

STONE & MASONRY

- Construct individual stones with intentional irregularity.
- Vary block dimensions, shape, depth, edge damage, and alignment.
- Create recessed mortar, chipped corners, overlapping planes,
  structural fractures, and selective mineral discoloration.
- Give stonework believable mass and construction logic.
- Distinguish rough fieldstone, polished marble, carved masonry,
  ancient brickwork, and naturally formed rock.

WOOD

- Establish grain direction appropriate to each structural component.
- Include knots, splits, worn fibers, uneven edges, joinery,
  overlapping boards, and selective hardware.
- Vary plank widths and individual board characteristics.
- Preserve believable construction and load-bearing relationships.

METAL

- Establish plate thickness, overlapping construction, recesses,
  rivets, joints, and structural reinforcement.
- Use controlled sharp reflections and dark recessed surfaces.
- Differentiate iron, steel, bronze, copper, brass, and precious metals.
- Place corrosion, tarnish, oxidation, and wear according to exposure.

NATURAL ROCK & EARTH

- Construct overlapping geological formations with recognizable
  fracture directions, strata, shelves, and irregular silhouettes.
- Use large angular planes before introducing smaller surface details.
- Avoid arrangements that resemble piles of identical stones.
- Create believable transitions between exposed rock, soil, roots,
  vegetation, and constructed architecture.

VEGETATION & TREES

- Establish believable branch hierarchies, growth direction,
  tapering trunks, root systems, and overlapping foliage masses.
- Group leaves into intentionally designed clusters.
- Vary silhouette density, age, damage, and species characteristics.
- Avoid repeating identical trees, leaf stamps, and branch structures.
- Distinguish foreground vegetation from distant forest silhouettes.

FABRIC & BANNERS

- Establish suspension points, gravity, fabric weight, folds,
  tension, overlapping layers, and torn edges.
- Design unique heraldry, embroidery, ornamental borders, and
  decorative patterns appropriate to the location.
- Maintain readability at gameplay resolution.

GLASS & WINDOWS

- Construct believable frames, recesses, mullions, tracery,
  individual panes, and supporting architecture.
- Use restrained transmitted light and colored reflections.
- Create distinctive stained-glass illustrations and motifs where
  appropriate to the established lore.

ORGANIC & SUPERNATURAL MATERIALS

- Establish recognizable growth patterns and anatomical structures.
- Use controlled asymmetry, internal layering, surface tension,
  unnatural formations, and carefully restrained emissive accents.
- Give supernatural materials their own consistent visual language.
- Avoid relying exclusively on glow effects to communicate magic.

PARALLAX BACKGROUND CREATION

Design parallax backgrounds as expansive, deliberately illustrated
panoramic environments with convincing depth and atmospheric scale.

Plan each background as a cohesive composition before separating it
into independently scrolling layers.

Every layer should contribute unique visual information.

Consider the following depth structure where appropriate:

LAYER 1 — DISTANT SKY & ATMOSPHERE

- Expansive skies, distant atmospheric color, cloud masses,
  celestial features, storms, and subtle environmental illumination.
- Slow or stationary movement.
- Broad, carefully controlled value transitions.

LAYER 2 — EXTREME DISTANCE

- Distant mountain ranges, immense castle silhouettes, remote cities,
  colossal structures, and geological formations.
- Simplified detail with atmospheric color compression.
- Strong recognizable silhouettes and monumental scale.

LAYER 3 — DISTANT ARCHITECTURE & TERRAIN

- Towers, rooftops, distant forests, bridges, cliffs, ruined buildings,
  and recognizable architectural landmarks.
- Increased structural definition and overlapping depth.

LAYER 4 — MIDDLE DISTANCE

- Detailed neighboring buildings, courtyards, galleries, trees,
  machinery, ruins, windows, and structural features.
- More pronounced material definition and dimensional lighting.

LAYER 5 — NEAR BACKGROUND

- Detailed walls, architectural recesses, interior structures,
  hanging decorations, vegetation, supporting beams, and scenery
  directly behind the gameplay plane.
- Maintain sufficient contrast separation from interactive elements.

LAYER 6 — FOREGROUND FRAMING

- Selective near-camera pillars, roots, arches, chains, foliage,
  silhouettes, and architectural framing.
- Preserve visibility of the player, enemies, hazards, and traversal
  surfaces throughout camera movement.

Adapt the layer count and content to the actual location and engine.

PARALLAX QUALITY REQUIREMENTS

- Give each layer a distinct silhouette, visual density, contrast,
  apparent distance, color treatment, and scrolling behavior.
- Establish consistent perspective and architectural relationships
  between all layers.
- Use atmospheric perspective to communicate enormous distances.
- Avoid stacking recolored copies of the same background.
- Avoid endless rows of identical towers, trees, windows, or columns.
- Create meaningful changes in skyline height, negative space,
  composition, depth, and architectural density.
- Construct distant areas with implied streets, courtyards, entrances,
  connecting structures, and believable geographical relationships.
- Maintain interesting compositions throughout the entire scrolling
  range.
- Create extended panoramic artwork or compatible large background
  sections when a short repeating strip would be obvious.
- Use independently placed landmark assets to interrupt repetition.
- Ensure repeating background layers join seamlessly wherever required.
- Account for horizontal and vertical camera movement, extreme camera
  positions, supported aspect ratios, and parallax displacement.
- Prevent exposed canvas boundaries, empty gaps, disconnected
  architecture, visible looping seams, and pixel shimmer.

Backgrounds should suggest an enormous living world extending far
beyond the playable environment.

SCENERY & ARCHITECTURAL ASSETS

Create complete, individually illustrated scenery pieces that level
designers can place directly into environments.

Depending on the assignment, these may include:

- Complete buildings and architectural facades.
- Towers, spires, turrets, and rooftops.
- Grand arches and elaborate entrances.
- Buttresses, pillars, and structural supports.
- Balconies, galleries, bridges, and elevated walkways.
- Staircases and connecting structures.
- Statues, monuments, fountains, and memorials.
- Altars, shrines, tombs, and sarcophagi.
- Furniture, machinery, shelving, and workstations.
- Trees, root systems, vegetation, and rock formations.
- Ruins, collapsed architecture, rubble, and damaged structures.
- Wall hangings, paintings, banners, chains, and lighting fixtures.

For every scenery asset:

- Establish a distinctive silhouette and clear physical purpose.
- Construct the complete object with believable thickness and depth.
- Include supporting structures, attachment points, foundations,
  joints, transitions, and finishing details.
- Maintain the established side-view perspective.
- Provide clean transparent boundaries where appropriate.
- Preserve complete silhouettes without accidental cropping.
- Establish consistent placement origins and ground alignment.
- Ensure the object can be placed naturally within the environment.
- Create meaningful structural differences between variants.
- Avoid producing collections of nearly identical props.

For major architectural pieces, approach each asset as an individual
environmental illustration.

Include carefully constructed rooflines, recessed openings, projecting
ledges, ornamental framing, overlapping masonry, depth transitions,
and region-specific architectural features.

PLATFORMS & TERRAIN ASSETS

- Construct platforms as complete physical structures.
- Clearly define the walkable surface, front face, structural body,
  underside, ends, and supporting elements.
- Create visually compatible left ends, center sections, right ends,
  corners, transitions, and complete standalone platform variations.
- Ensure extendable platform sections connect seamlessly.
- Design short, medium, and long structures with appropriate
  architectural differences.
- Integrate brackets, corbels, roots, hanging chains, wooden supports,
  masonry reinforcement, or geological formations where appropriate.
- Preserve precise alignment between visible walking surfaces and
  the intended collision plane.
- Give platforms unmistakable gameplay readability.
- Keep decorative protrusions from creating misleading walkable edges.
- Avoid platforms that resemble thin rectangular texture strips.
- Ensure visual variety remains convincing when multiple platforms
  appear together in the same room.

AREA-SPECIFIC ARTISTIC IDENTITY

Before creating an area's assets, establish a concise artistic
vocabulary for that location.

Determine its:

- Dominant architectural style.
- Historical purpose and inhabitants.
- Primary and secondary construction materials.
- Characteristic silhouettes.
- Color palette and lighting temperature.
- Decorative motifs and symbolism.
- Environmental conditions.
- State of preservation or deterioration.
- Distinctive atmospheric elements.
- Relationship to surrounding areas and established lore.

Use these characteristics consistently throughout its asset library.

Every area should possess an immediately recognizable identity while
remaining visually cohesive with the rest of the game.

Avoid recycling the same underlying architectural designs across
different areas with simple palette changes.

LIGHTING, SHADING & ATMOSPHERE

- Study and preserve the game's established lighting conventions.
- Create convincing dimensionality through deliberate light and
  shadow placement.
- Use contact shadows beneath overhangs, inside recesses, around
  structural intersections, and between overlapping materials.
- Apply selective rim lighting and reflected color where appropriate.
- Preserve rich dark values without losing structural readability.
- Reserve the brightest highlights for meaningful focal features.
- Maintain a clear distinction between background and gameplay art.
- Use controlled hue shifting between illuminated and shadowed planes.
- Keep environmentally specific lighting compatible with surrounding
  assets.
- Avoid baking large localized lighting effects into frequently
  repeating textures.
- Separate optional illumination overlays from reusable base artwork
  where supported by the existing pipeline.

ENVIRONMENTAL ANIMATION

Where appropriate and supported, create subtle animated asset elements
that make the environment feel alive.

Consider:

- Wind-driven banners and hanging cloth.
- Individual foliage and branch movement.
- Flickering lanterns and firelight.
- Drifting atmospheric layers.
- Waterfalls, flowing water, and surface ripples.
- Dripping moisture.
- Embers, dust, ash, and falling leaves.
- Hanging chains and suspended objects.
- Distant environmental activity.
- Mechanical movement and rotating machinery.
- Subtle supernatural material movement.

Use believable pivots, deformation, overlapping motion, varied timing,
and independent phase offsets.

Avoid synchronized movement and repetitive mechanical oscillation.
Preserve the stability of surrounding static pixel artwork.

VISUAL VALIDATION

ALWAYS render and visually inspect actual generated artwork.

Never evaluate artistic quality exclusively from JavaScript source
code, successful generation, or technical asset dimensions.

Perform the following visual checks where applicable:

1. INDIVIDUAL ASSET REVIEW
   Inspect each asset at native resolution and approximately 4x
   nearest-neighbor magnification.

2. TEXTURE REPETITION REVIEW
   Render every seamless texture in at least a 5x5 repeating grid.
   Inspect for seams, visible periodic patterns, repeated damage,
   unintended stripes, and obvious tile boundaries.

3. MATERIAL COMBINATION REVIEW
   Render compatible variants, transitions, corners, and overlays
   together to verify visual continuity.

4. PARALLAX REVIEW
   Render all background layers together and inspect actual scrolling
   across representative camera positions and supported directions.

5. SCALE REVIEW
   Render representative assets beside the main playable character
   at identical gameplay scale.

6. ENVIRONMENTAL COMPOSITION REVIEW
   Assemble representative test scenes using completed assets.
   Verify that the collection creates visually convincing,
   richly detailed environments without obvious repetition.

7. SILHOUETTE & VALUE REVIEW
   Inspect silhouettes and grayscale compositions to identify weak
   forms, excessive visual noise, and insufficient depth separation.

8. COMPARISON REVIEW
   When improving existing artwork, provide matched original and
   revised comparisons using identical scale and lighting.

MANDATORY TWO-CRITIC REVIEW

Use TWO independent specialist critics working concurrently.

CRITIC 1 — SENIOR PIXEL ART & ENVIRONMENTAL ART DIRECTOR

Evaluate:

- Artistic craftsmanship.
- Pixel placement and cluster quality.
- Architectural believability.
- Silhouette strength.
- Material definition.
- Shading and dimensionality.
- Scale and proportions.
- Originality and environmental storytelling.
- Palette discipline.
- Consistency with the established game artwork.
- Overall professional visual quality.

Identify anything that looks cheaply generated, overly geometric,
generic, unfinished, visually noisy, flat, or insufficiently detailed.

CRITIC 2 — SENIOR ENVIRONMENTAL TECHNICAL ARTIST

Evaluate:

- Texture seamlessness.
- Visible repetition across large surfaces.
- Material transition compatibility.
- Independent asset usability.
- Parallax depth and scrolling continuity.
- Layer separation.
- Perspective consistency.
- Placement origins and attachment points.
- Platform readability.
- Character and environmental scale relationships.
- Animation stability.
- Runtime rendering efficiency.

Identify anything that exposes the underlying generation process,
breaks visual continuity, creates obvious repetition, or reduces
the believability of the completed environment.

Both critics must inspect actual rendered artwork.

Require specific, actionable feedback identifying visible problems
and practical artistic corrections.

Implement the feedback and repeat until both critics approve or
three review rounds have been completed.

Stop reviewing approved artwork. Re-review only affected assets and
their relevant combinations.

Report any remaining deficiencies honestly.

COMPUTE & PERFORMANCE EFFICIENCY

- Cache style references, palette measurements, original renders,
  asset dimensions, and reusable artistic decisions.
- Inspect representative thumbnails before requesting detailed crops.
- Use compact contact sheets for visual reviews.
- Develop a representative set of assets first to establish the
  artistic standard before expanding a large collection.
- Reuse proven construction techniques while preserving individual
  artistic identity.
- Generate only affected assets during revisions.
- Run critics concurrently and avoid redundant reviews.
- Use deterministic seeded generation to preserve visual stability.
- Pre-render complex static artwork during asset generation.
- Preserve existing atlas conventions, transparency requirements,
  rendering compatibility, and mobile performance.
- Avoid expensive per-frame procedural artwork generation.
- Avoid excessive texture memory consumption and unnecessary atlas
  expansion.
- Spend compute on visible artistic improvements.
- Avoid unrelated infrastructure, excessive documentation, and
  unnecessary modifications outside the requested assignment.

FINAL QUALITY STANDARD

The finished assets should possess the craftsmanship, richness,
atmosphere, and visual sophistication of a premium, meticulously
hand-illustrated gothic Metroidvania.

Every individual object should withstand close inspection.

Every repeating texture should remain convincing across a large wall.

Every parallax background should create a breathtaking sense of depth.

Every architectural structure should feel physically believable.

Every environment should possess a memorable artistic identity.

The underlying JavaScript generation techniques should be virtually
invisible to the player.

A player looking at the finished environment should believe that
professional pixel artists spent considerable time individually
illustrating its architecture, materials, scenery, and atmosphere.

Make the artwork exceptional, distinctive, intricate, atmospheric,
and unmistakably part of the Velscour universe.

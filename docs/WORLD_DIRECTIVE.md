# World building and level design directive (the owner's, 15 December 2026)

The standing brief for every area pass from now on. It sits over `docs/LEVEL_DESIGN.md` (the house rules it grew from)
and replaces the two critics of `docs/CRITICS.md` for level work with the two below. Three rounds at most.

Approach the work as a professional Metroidvania level designer, world architect and environmental storyteller.
Symphony of the Night is the reference for exploration, interconnection, architectural grandeur, discovery, progression
and atmosphere; layouts and encounters are original and grounded in Velscour. Use the EXISTING art (the area libraries
under `assets/<area>/`, the tilesets, the collections); creative effort goes into layout, composition and placement.
No replacement artwork unless asked.

## World structure
- One enormous, interconnected, geographically coherent place: believable physical relations between neighbouring
  areas, buildings, underground passages, towers and districts.
- Branching routes, loops, hidden connections, vertical passages, shortcuts, alternate entrances. No long linear
  chains, repetitive corridors, isolated areas or rooms with one meaningful exit after another.
- Familiar places found again from other directions and heights. Landmarks to navigate by. Mystery about the true size.
- Authored, never assembled from interchangeable templates.

## Architecture
- Each place built to its purpose: how people entered it, lived in it, kept it and moved through it.
- Entrance halls, galleries, courtyards, staircases, balconies, service passages, walkways, hidden chambers,
  foundations, adjoining structures. Architecture itself is the traversal.
- Distinct silhouettes and internal geometry: varied ceilings, floors, room sizes, shafts, open and narrow, multi-storey.
  Large features may span screens. Never a box with scattered platforms. Every substantial room has an identity and a
  reason to exist.

## Rooms and composition
- A gameplay purpose per room; the movement route designed before the dressing; a centrepiece in important rooms.
- Upper and lower routes that relate; destinations seen before they are reached; sightlines that explain the space.
- The first view on entering sets the room's character and suggests directions; rooms work from either side.
- No repeated platform arrangements, stair patterns, formations or challenges in neighbouring rooms.
- Now and then a spectacular, oversized space.

## Asset placement
- Look through the whole relevant library first; know each piece's function, size, orientation and attachment.
- Combine pieces into larger compositions; foundations, columns, arches, supports, windows, doors, roofs, ledges and
  rails in believable relation, aligned precisely.
- No floating scenery, disconnected supports, overlaps, repeated stamps, wrong scale or arbitrary decoration.
- Dressing tells the place's history and purpose. Recurring motifs, varied. Contrast of density: leave air round what
  matters; do not fill every surface.

## Exploration and progression
- Ability gates that use his real abilities; the unreachable shown before the means to reach it; barriers that read.
- New abilities change how old places are crossed. Shortcuts that reconnect hard routes to known ground.
- Hidden rooms, breakable passages, concealed shafts, optional chambers, secret connections (with the mechanics that
  exist); rewards in proportion; optional areas big enough to be discoveries.
- No dull backtracking; never a required item behind its own requirement.

## Platforming and movement
- Spacing from measured movement (below). Ordinary traversal satisfying; precision only for optional rewards.
- Rhythm: varied rises, short and long jumps, drops, stairs, runs. Few tiny platforms, no arbitrary floating ledges.
- Readable landings, head room, no blind mandatory jumps, no unavoidable damage, both directions considered.
- What looks like a platform edge is the collision edge.

## Foes and encounters
- Encounters built on the room's geometry and the foe's behaviour; believable territory; elevation and alternate routes.
- No even spacing, no repeated combinations, nothing unavoidable at a doorway; room to react, retreat and recover.
- Alternate fights with exploration, atmosphere, traversal and quiet. Boss approaches build anticipation.
- Saves, shortcuts and checkpoints by real difficulty and retry time.

## Pacing
Confinement then openness; a hard fight then peace; a climb then a view; oppressive underground then grandeur; the
familiar from a new angle; dead ends that reward a second look; discoveries that recast what came before. Not every
room equally busy, hard, large or elaborate.

## Velscour coherence
Respect the established geography, factions, lore and architecture (City State Phobos, Castle Velscour, its districts,
wings and under-works: `docs/briefs/phobos-city-districts-and-layout.md`, `docs/CASTLE_PLAN.md`). Transitions between
areas believable; each district its own spatial identity and way of being crossed; the castle's weight felt everywhere.

## Validation before an area is approved
1. A stitched overview of the whole layout (`node tools/areamap.mjs <area> <dir>`).
2. Representative rooms at the play camera (`node tools/shot.mjs ...`, 640 x 360 view).
3. Entrances and exits aligned. 4. Platforms reachable by real physics (`tools/check_castle.mjs`, `check_phobos.mjs`,
`check_woods.mjs`). 5. Critical routes and ability needs. 6. No softlock, unreachable item, sequence break, collision
error or impossible way back. 7. Camera across and up. 8. Play representative traversal and fights. 9. Compare with
what was there before.

## The two critics (concurrent, review-only, each its own subagent)
1. **Metroidvania world and level designer**: connectivity, architectural logic, exploration, nonlinearity, variety,
   progression, secrets, shortcuts, backtracking, pacing, memorable discoveries; boring rooms, wasted space, repeats,
   missed connections.
2. **Gameplay and environmental composition specialist**: platform placement, flow, encounters, asset placement,
   readability, architectural construction, composition, camera, real playability; anything awkward, confusing,
   artificial, unfair, incoherent or frustrating.

Both look at the stitched map, the room overviews and play shots, and are given the movement numbers and the area's
progression. Specific, actionable items only. Fix and repeat until both approve or three rounds are done; what is left
is written honestly into `docs/HANDOFF.md`.

## Movement, measured (`src/player.js`)
16 px tiles, a 640 x 360 view (40 x 22.5 tiles). He is 12 px wide and 54 tall (34 crouched, 22 sliding); doorways are cut 4
tiles. Run 2 px a tick. Jump: 5.5 px a tick against 0.215 gravity = 70 px, so **4 tiles up** (build climbs in 3s),
about **6 tiles across** on the level, more when dropping. One-way ledges are jumped up through and dropped through
(DOWN + jump; a stair never drops him). Open stairs: walked onto by themselves where they are the way, jumped onto where a way runs under. In Phobos he has nothing more (no Raven Step). From the castle hall on:
Raven Step (a second jump, 8 tiles up), then by area Slide (2-row gaps), Black Iron Sigil, Grave Dive (cracked floors),
Reading Glass (false walls), Mist Form (grates), Wall Kick (smooth shafts), Tidebreath (deep water), Briar Grapple
(ring chasms), Ember Ward, Shade Step, Wolf's Stride, Spire Leap (high hatches), Bat Wing, the Gaoler's Key, Soul
Lantern (the dark). `GATES` and `NEEDS` in `src/castle.js` say which barrier answers to which.

## Efficiency
The world graph, the movement numbers and the libraries are read once. Structure is iterated on the cheap previews
(the map and the marked overviews); detailed dressing follows once the layout plays. Only the rooms that changed, and
their neighbours, are rebuilt and re-reviewed. Working systems are left alone.

## The standard
Every room should feel designed by an experienced human. Players should think: "How do I get up there?" "I remember
seeing that place." "I didn't realise these connected!" "What's behind that wall?" "How enormous is this place?"

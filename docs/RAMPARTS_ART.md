# The Outer Ramparts art library

From the Menagerie hatch the curtain runs above Phobos. Putlog holes mark the old scaffolds. The upper walk runs through oak hoardings to a bell loft above the gate. A collapsed lead roof and a nest of mail and splintered wood show where the watch lost its post.

- Use `rp_putlogs` and `rp_rain` for long stretches. Reserve `rp_glaze`, `rp_rake`, `rp_stair` and `rp_lair` for individual 128 px insets. Lay only one short section of `rp_litter` under a nest. Break up damage with `ex_burn` and `ex_rake` at irregular intervals.
- Keep the alarm pull reachable by the right jamb. The cord ends 74 px up. Allow 43 × 72 px inside the empty postern frame. Merlons stand 26 px with 18 px gaps. The springald stands 65 px.
- Use `par_sil_moon` in the farthest sky only. Use `par_sil_poles` for a nearer row of four torn flags. Place it with `K.par` to catch the wind. The watch flies a bell pennant and war flag and hangs two signals from ironwork.
- The sentry post and signal mast place their flames at 76 px. The wall lamp reaches 78 px. The tall signal fire deliberately burns above reach at 111–113 px. Leave clear wall behind the flame and avoid placing the shutter across it.

## Inventory and placement

The 170 pieces are painted in `tools/art/ramparts/`. The [catalog](RAMPARTS_CATALOG.md) lists every key. The [manifest](../assets/ramparts/manifest.json) gives the actual dimensions, mounts and anchors. The [handoff](WING_ART_HANDOFF.md) lists the ten flag placements in the five open-air rooms. The rest of the library is available for room design.

- 22 strips (14 opaque and 8 silhouettes), 25 surfaces (11 walls, 8 floors, 6 soffits).
- 18 ledges including 5 on chains, 13 landmarks, 60 pieces of scenery, 9 showpieces and 23 extras.
- Set masonry on 8 px courses in 288–336 px halls. Light comes from the upper right. Keep Straker’s 64 px silhouette clear. Give hanging pieces 96 px underneath and reserve the walking bevel for traversable edges.
- Strips with `par_sil_` have transparent skies and a solid foot. Place the most distant first. The catalog generator tests the foot alone and labels these opaque. Its surface heading also assumes 64 px tiles. Use the manifest for sizes.
- All seven group checks report zero problems and scale flags. No detached ledge islands in runs 1–7. All values fall within the review limits. Rebuild with `node tools/art/arealib/bake.mjs ramparts`, then `node tools/art/arealib/catalog.mjs ramparts`.

## Critic rounds and remaining work

Both critics requested revisions in round one. A return flight now links the stages. The nest sits on the crown, charcoal follows the collapsed roof and tufts interrupt the nest rim. We raised the lamps, recessed the dentils, centred the short offset, sharpened the bill hooks and cut a kerf under the saw.

The environment critic approved round two with the inset rules above. The readability critic requested brighter stone in the portal and a final lift for the mast lamp, then approved round three. The follow-up varied the roofs and lights of `par_sil_phobos`, set doors between unequal arches in `par_under`, enlarged the axle and added guides and a crank to `rpb_winch`. The cart now holds angular stone.

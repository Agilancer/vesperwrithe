# The Frozen Observatory art library

Above the Long Library, water has burst from the cistern and frozen down the stone. Blue chart plaster shows through the rime. The time bell is silent, with ice just reaching its clapper. Use a run of the brass meridian floor to lead the eye from the workroom to the transit piers.

- Choose either `par_sil_moon` or `obb_opening` per view. Both show the moon. Reserve `par_sil_castle` for a distant gulf.
- Use `ob_arc` once per bay as a 128 × 128 inset between stretches of `ob_glaze`. Set `ob_zodiac` once in `ob_meridian`. Separate cabinet and paper panels with oak stiles. Place frost decals at the leaking joints.
- Give `obb_equator` or `obb_sphere` its own bay. Avoid a second large instrument in front. The tabletop globe is intentionally smaller than the monumental atlas. The frozen jambs clear at least 45 × 72 px.
- Only `ex_shade` and `ex_embers` supply hot cores. At the default wall mount the cores are 76 and 84 px above the floor. The kettle brazier has gone cold.

## Inventory and placement

The 170 pieces are painted in `tools/art/observatory/`. The [catalog](OBSERVATORY_CATALOG.md) lists every key. The [manifest](../assets/observatory/manifest.json) gives the actual dimensions, mounts and anchors. Room placement is a separate task.

- 22 strips (14 opaque and 8 silhouettes), 25 surfaces (11 walls, 8 floors, 6 soffits).
- 18 ledges including 5 on chains, 13 landmarks, 60 pieces of scenery, 9 showpieces and 23 extras.
- Set masonry on 8 px courses in 288–336 px halls. Light comes from the upper right. Keep Straker’s 64 px silhouette clear. Give hanging pieces 96 px underneath and reserve the walking bevel for traversable edges.
- Strips with `par_sil_` have transparent skies and a solid foot. Place the most distant first. The catalog generator tests the foot alone and labels these opaque. Its surface heading also assumes 64 px tiles. Use the manifest for sizes.
- All seven group checks report zero problems and scale flags. No detached ledge islands in runs 1–7. All values fall within the review limits. Rebuild with `node tools/art/arealib/bake.mjs observatory`, then `node tools/art/arealib/catalog.mjs observatory`.

## Critic rounds and remaining work

Both critics requested revisions in round one. New bearings carry the transit arc, the stair reaches a 74 px arch, and frozen falls now pour down from lips. The charts have bounded tracings and varied fields. The prop pass widened the door, rebuilt the treadle, buried a loose lens and seated short ledges in sockets.

The readability critic approved round two. The environment critic requested a dimmer globe in round two and approved round three at 56 mean and 88 p90. The follow-up replaced the middle grinder in `par_polish` with an ice trough and brass tap, varied the frost in `ob_bloom`, aligned the belt with both rims in `lg_lathe` and added individual wear to the telescope barrels.

# The Clockwork Tower art library

Follow the falling stone weights up through the going train, the escapement and the striking floor. From the inner catwalk the chapter reads backwards. The oak bell frames above it carry the castle bells and the two jointed strikers.

Give the 286 px dial in `ckb_face` a clear bay. Use `ck_reverse` and `ck_anchor` as single castings in plainer surrounds. Leave space behind the brass. In particular, avoid the combination of `par_drive`, `ck_train` and `ckb_train` seen in the second mock. Use walnut or a weight guide instead. Place the 76 px escape wheels above clear shaft space, and keep the 69 px jacks in the bell gallery. Frame `ck_hours` as a single chapter.

## Inventory and placement

The 190 pieces are painted in `tools/art/clock/`. The [catalog](CLOCK_CATALOG.md) lists every key. The [manifest](../assets/clock/manifest.json) gives the actual dimensions, mounts and anchors. Room placement is a separate task.

- 26 strips (17 opaque and 9 silhouettes), 26 surfaces (12 walls, 8 floors, 6 soffits).
- 20 ledges including 6 on chains, 15 landmarks, 65 pieces of scenery, 12 showpieces and 26 extras.
- Set masonry on 8 px courses in 288–336 px halls. Light comes from the upper right. Keep Straker’s 64 px silhouette clear. Give hanging pieces 96 px underneath and reserve the walking bevel for traversable edges.
- Strips with `par_sil_` have transparent skies and a solid foot. Place the most distant first. The catalog generator tests the foot alone and labels these opaque. Its surface heading also assumes 64 px tiles. Use the manifest for sizes.
- All seven group checks report zero problems and scale flags. No detached ledge islands in runs 1–7. All values fall within the review limits. Rebuild with `node tools/art/arealib/bake.mjs clock`, then `node tools/art/arealib/catalog.mjs clock`.

## Critic rounds and remaining work

- A (depth) revised twice and approved in round three. Rebuilt the drives and bearings, moved the hammers, reduced dial values and escape wheels, cut new weathercocks and grounded the city. The follow-up spaced `ck_hours` by stroke width, kept XII inside the panel and added wear at the governor and bell feet.
- B (readability) revised twice and approved in round three. The three gears on `lg_train` have two contacts and supported arbors. Reworked the governor, ratchet, handles, lathe and small tools. Enlarged the pinion card in `sw_pinions` after review.
- The post-bake opacity audit found six unpainted dial pixels in `ck_reverse`. Clamped the shade index and verified a fresh bake.

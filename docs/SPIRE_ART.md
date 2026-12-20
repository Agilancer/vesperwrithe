# The Throne Spire art library

The last stair rises through the galleries and the organ loft to a throne exposed to the storm. The Black Bell has split from the lip. Iron thorns enclose the empty seat and its stone steps. A colder line catches on glass and polished stone.

- Put `spb_throne` on a clear stretch under a high roof. The seat stands 26 px above three 16 px risers. The 145 px back has room under the canopy. Use `par_audience` for a distant view in another room. Choose one view of the Black Bell per room.
- Use `sp_seal` once as a 256 px floor insert. Frame `sp_rent` and `sp_storm` as individual 128 px panels. Use `sp_keystone` once, clear of `par_seal`. The second random mock demonstrates how quickly the crests crowd the room. Use the plainer masonry or jet beside a large carving.
- Leave at least 44 × 72 px clear inside `ex_portal`. The smaller arch at the head of `par_stair` is a distant opening. Keep `spb_gate` raised. Leave the storm openings over sky at the summit. Use `par_sil_castle` once, far below.
- The standards hang still indoors. Outdoors, `sc_arms`, `lg_banner`, `spb_pylon` and the flags on `par_sil_vanes` catch the wind. The scenery flames sit in cups or enclosed lights. Give the lowered chandelier room to hang.

## Inventory and placement

The 190 pieces are painted in `tools/art/spire/`. The [catalog](SPIRE_CATALOG.md) lists every key. The [manifest](../assets/spire/manifest.json) gives the actual dimensions, mounts and anchors. A weighted `lg_banner` now stands in `ramparts_7v`. The [handoff](WING_ART_HANDOFF.md) covers its use. The Spire rooms themselves still need dressing.

- 26 strips (17 opaque and 9 silhouettes), 26 surfaces (12 walls, 8 floors, 6 soffits).
- 20 ledges including 6 on chains, 15 landmarks, 65 pieces of scenery, 12 showpieces and 26 extras.
- Set masonry on 8 px courses in 288–336 px halls. Light comes from the upper right. Keep Straker’s 64 px silhouette clear. Give hanging pieces 96 px underneath and reserve the walking bevel for traversable edges.
- Strips with `par_sil_` have transparent skies and a solid foot. Place the most distant first. The catalog generator tests the foot alone and labels these opaque. Its surface heading also assumes 64 px tiles. Use the manifest for sizes.
- All seven group checks report zero problems and scale flags. No detached ledge islands in runs 1–7. All values fall within the review limits. Rebuild with `node tools/art/arealib/bake.mjs spire`, then `node tools/art/arealib/catalog.mjs spire`.

## Critic rounds and remaining work

- A (environments) requested revisions and approved round two. Lowered the seat, opened the stairs, rebuilt the flying arch, grounded the reliquaries and masked storm sky inside the frames. The new needles measure 38 mean and 88 p90. Respect the single-accent placement above. The follow-up gave `sp_web` paired bays to distinguish it from `sp_flight` and reduced `sp_keystone` to one horned boss per 256 px panel.
- B (readability) requested revisions and approved round two. Widened the portal, fitted the armour to a narrower rack and lowered the writing slope. Reworked ambiguous spikes, repeated badges, drinking vessels, wax and fire. The revised `spp_stock` has a strapped 32 px beam assembly. Choose an odd run for its central suspension eye.

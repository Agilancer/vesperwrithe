# ChatGPT supplemental collection handoff

These additions belong exclusively to `assets/collections/<area>/extension/`. Claude’s area libraries have separate catalogs and counts. No room placement, collisions or loader defaults change here.

## Loading the art

Read the parent collection JSON and area index alongside the extension’s `catalog.json`. The catalog lists the new items and combined counts. Each map in `frames` corresponds to the same zero-based PNG number. Use the frame’s x, y, w, h and subtract ox, oy from the placement point. Draw at native resolution with nearest-neighbor sampling. Straker stands 64 pixels tall.

- Repeat the 512-pixel strips horizontally at their indicated depth, aligned to their floor or ceiling edge. Tile 128-pixel surfaces on both axes. The older far variants and duplicate base wall slots do not contribute to the 36-surface count.
- For platforms use the named 16-pixel frames. Use s alone, l2/r2 for pairs, then l/r caps with alternating m/a interiors and c at odd centers. Repeat the link frame upward on chain ledges at x=2 and width−6. Collision follows the unbroken top row. Ledge item width and height describe the sample run with its chains. Use height for the deck.
- Place background landmarks at their foot. Existing LargeScenery supplies the showpieces. Scenery counts include base props, Scenery and Hangings. Front pieces draw over the scene and should stay clear of the player. Extra fixtures include painted fire. Add light effects separately if desired.
- Rebuild a set from the repository root with `node tools/art/collections/extension.mjs <area>`. The PNGs and catalog go into that area’s extension folder. Contact sheets and comparison hashes go in work. The production build does not require the draft sheets.

## Delivery ledger

Each row covers one critic pass and one revision of all new pieces in that area. The figures count the combined optional collection. Extras are 24 decals, 12 trims, 6 columns and 6 fixtures per area.

| Area and catalog | Added | Strips | Surfaces | Ledges (hung) | Large BG | Floor / wall / ceiling / front | Showpieces | Extras | Revision |
|---|---:|---:|---:|---:|---:|---|---:|---:|---|
| [oubliette](../assets/collections/oubliette/extension/catalog.json) | 137 | 36 | 36 | 40 (10) | 30 | 40 / 29 / 23 / 10 | 25 | 48 | Paired shackles now hang from crossheads. The restraint rack and confiscated cargo supply the two missing floor props. |
| [cloister](../assets/collections/cloister/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Trefoils sit on recessed panels with a sill beneath the stem. |
| [undercroft](../assets/collections/undercroft/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Braced timber shelves support the upper casks. |
| [chapel](../assets/collections/chapel/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Bell yokes and clappers hang within narrow belfries. |
| [stacks](../assets/collections/stacks/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Books vary in height behind diagonal ladder rails. |
| [lab](../assets/collections/lab/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Clamps connect the retorts to their stands and bent tubes. |
| [aqueduct](../assets/collections/aqueduct/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | A continuous trough catches the falls under the sluices. |
| [ossuary](../assets/collections/ossuary/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Pale shelf edges separate the skull rows from their niches. |
| [armoury](../assets/collections/armoury/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Shield rims, squared tops and central bosses clarify the silhouette. |
| [conservatory](../assets/collections/conservatory/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Ribbed glass domes and diagonal braces frame the leaf clusters. |
| [menagerie](../assets/collections/menagerie/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Curved cage crowns and heavy feet anchor the bars. |
| [mirrors](../assets/collections/mirrors/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Brackets support the mirrors and interrupted glints break up reflections. |
| [foundry](../assets/collections/foundry/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Uneven flues rise above recessed furnace doors and grates. |
| [clock](../assets/collections/clock/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Offset brass gears have an iron axle. |
| [observatory](../assets/collections/observatory/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Split domes rise above the cradled brass instruments. |
| [ramparts](../assets/collections/ramparts/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Stepped corbels carry the parapets beneath irregular crenels. |
| [keep](../assets/collections/keep/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Distant masonry recedes behind the richer flags and caps. |
| [spire](../assets/collections/spire/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | A needle finial cuts across the eclipse halo. |
| [barbican](../assets/collections/barbican/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Heavy gate towers flank a raised crossbarred grille. |
| [chainmarket](../assets/collections/chainmarket/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Low awnings cover the balance arms and pans. |
| [cinder](../assets/collections/cinder/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Streaked flues stand over irregular banks of coals. |
| [rookeries](../assets/collections/rookeries/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Rooks perch on narrow raised dormers. |
| [barracks](../assets/collections/barracks/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Twin chevron standards hang below long low roofs. |
| [boneyards](../assets/collections/boneyards/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Staggered grave markers break up the darker stone. |
| [wharf](../assets/collections/wharf/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Rigging connects the mast and boom over suspended anchors. |
| [tanners](../assets/collections/tanners/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Corner ties spread the hides against side frames. |
| [magesrise](../assets/collections/magesrise/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 45 / 25 / 20 / 10 | 25 | 48 | Faceted violet crystals stand under steep pinnacles. |
| [dukesrow](../assets/collections/dukesrow/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 45 / 25 / 20 / 10 | 25 | 48 | Corbels and rails give the heraldic bays projecting balconies. |
| [approach](../assets/collections/approach/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | Pairs of stepped pylons mark the distant entrance. |
| [phobos_gate](../assets/collections/phobos_gate/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 46 / 24 / 20 / 10 | 25 | 48 | An eye keystone marks the recessed iron grille. |
| [bellmourn](../assets/collections/bellmourn/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 47 / 23 / 20 / 10 | 25 | 48 | A common yoke carries uneven bells beneath a crown. |
| [road](../assets/collections/road/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 47 / 23 / 20 / 10 | 25 | 48 | Fence gaps open under crow perches and road signs. |
| [hall](../assets/collections/hall/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | The shared pediment spans the standard brackets. |
| [library](../assets/collections/library/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 40 / 26 / 24 / 10 | 25 | 48 | Open folios distinguish the reading bays from closed stacks. |
| [woods1](../assets/collections/woods1/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Wheat breaks through gaps in the hedge. |
| [woods2](../assets/collections/woods2/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Forked trunks spread over broad buttress roots. |
| [woods3](../assets/collections/woods3/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Uneven willow switches trail toward the broken waterline. |
| [woods4](../assets/collections/woods4/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Bare oak limbs frame a loop under the braced crossbar. |
| [woods5](../assets/collections/woods5/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Stepped yew fans flank the pale trunks. |
| [woods6](../assets/collections/woods6/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Charred forks replace the hanging greenery. |
| [woods_sett](../assets/collections/woods_sett/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | Roots curl around the dark mouth of the bank. |
| [woods_crypt](../assets/collections/woods_crypt/extension/catalog.json) | 135 | 36 | 36 | 40 (10) | 30 | 50 / 20 / 20 / 10 | 25 | 48 | A pale lintel and iron slit sit beneath a low mound. |

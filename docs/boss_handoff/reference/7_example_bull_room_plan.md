# The Capstan Bull's room: the winch-house of the city gate

Room `barbican_c` in the world; `arena_barbican` (`?arena=barbican`) is its off-map copy. Both are dressed by `DRESS.boss`.
80 x 25 tiles, 1280 x 400 px. Floor line y 368, vault y 32. Desktop sees y 40 to 400, a phone y 110 to 400.
**In the world he comes in by the EAST door** (from the font, `barbican_3`), so the first view is x 640 to 1280. The test arena starts him at the west.

## What is wrong now
- One brick, 20 x 10 px, on a grid from wall to wall, under a repeated arcade strip. No light, no weight, no age.
- Nothing belongs to a machine: the wheel, the hanging weights and the seal are flat pieces of the shared landmark plate, cut across by the galleries.
- The brightest thing is a red window with a flat star, right behind the fight. The banner's rod sits at the head of the view, and a phone cuts it off.
- The same winch post and the same chain spill stand mirrored at both ends, candles in front of the posts.
- Nothing says a beast worked here.

## The idea
The whole wall is one machine. The great capstan stands in the gap between the middle and east galleries; its chain runs west along the wall over two sheaves to the gate, whose own back fills the gap between the west and middle galleries. The Bull has torn himself off it.
Those two gaps (tiles 22-28 and 51-57) are the only places the wall is clear from floor to vault, so the two big things go there and nowhere else. The storey behind the fight (y 248 to 368) stays quiet.

## Left to right, as built (px)
| x | What stands there |
|---|---|
| 0-16, 1264-1280 | End walls in the wall's own granite (`end_w`, `end_e`; the `_foot` pieces only where there is no door) |
| 28-96 | Broken yoke and its trace on two pegs, y 182 to 232 |
| 64-96, 1184-1216 | Iron floor prickets under the four candles, with their own light patches |
| 144-224 | Stone trough in its niche, tether ring beside it, under the west gallery |
| 164-243 | Household banner: dull gold on black iron, the darker and further of the two |
| 283-301, 568-586 | Counterweights at two heights in their shafts, each on its chain |
| 360-464 | The gate's back: leaf, straps, cross braces, two sheaves at its head |
| 485-874 | Haul chain, drum to gate, over two sheaves |
| 544-605 | Rack of three spare capstan bars |
| 663-722 | His tally, twelve bundles, the last unfinished |
| 770-974 | The great capstan, stump and hanging bar in the same oak and iron as the Bull's yoke |
| 690-1052 | The ring he has worn: paler, dished flags and three hoof cups; no outline |
| 948-962 | Low working lantern at the capstan's foot |
| 1014-1109 | War banner: gold on blood red, torn; its rod is below the lord's life bar |
| 960-1140 | Blocked-up door under the east gallery |

## Pieces (group `arena`, 22, `tools/art/barbican/arena.mjs`), sizes as baked
| Name | Size | Layer |
|---|---|---|
| `wall` (with tally, trough, ring, shafts, loop) | 1248 x 336 | back |
| `floor` | 1280 x 32 | mid |
| `capstan` | 204 x 283 | back |
| `haul_chain` | 389 x 62 | back |
| `gate` | 104 x 268 | back |
| `weight_w`, `weight_e` | 18 x 104, 18 x 140 | back |
| `war_banner` | 95 x 105 | back |
| `house_banner` | 79 x 97 | back |
| `yoke` | 68 x 50 | back |
| `bar_rack` | 61 x 89 | back |
| `lantern` | 14 x 27 | back |
| `pricket` | 32 x 42 | back |
| `soffit` | 1280 x 32 | mid |
| `end_w`, `end_e` | 16 x 272 | mid |
| `end_w_foot`, `end_e_foot` | 16 x 64 | mid |
| `pool_w_back`, `pool_e_back` | 88 x 92 | candle patch |
| `pool_w_tiles`, `pool_e_tiles` | 64 x 8 | candle patch |

**Dropped:** `chain_heap` (the Bull raises chains from the floor as a blow, so a heap would read as one) and `straw` (busier, told nothing).

Candles still break and drop as before. The iron stays, and its light goes when the second candle on it is struck. This needed a small opt-in in `src/enemies.js` (`e.fy`, `e.pool`); a candle without them is drawn as before.

## What was there
- **Go, from this room only:** the landmark plate (`noPlate`), both winch posts, both chain spills, the slot-grid band, the ashlar rack wall, the old wheel's three glints in `src/accents.js`.
- **Stay:** the ground (the grid, ledges, doors, rings), the candles' places and the galleries he lays (planks and brackets), all where they are.
- **Repainted:** nothing shared. The rest of the Barbican library is unchanged.

## Values, measured at stage 1 on the gate picture (luma, 0 to 255: mean / spread)
| | Old | New |
|---|---|---|
| Wall, upper storey | 35 / 17 | 36 / 9 |
| Wall under the galleries | 38 / 20 | 33 / 12 |
| Wall at his feet | 27 / 20 | 28 / 10 |
| The Bull | 40 / 33 | 41 / 33 |
| Straker | 48 / 40 | 52 / 37 |

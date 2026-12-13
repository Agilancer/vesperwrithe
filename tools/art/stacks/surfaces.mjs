// stacks: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster in the part files:
// A walls, book spines (128): spines_folios | spines_octavos | spines_ledger_stacks | spines_ladder_rail | spines_half_empty | glass_cases | dado_and_books | chained_reference
// B walls, other (128): scroll_pigeonholes | card_drawers | parchment_notices | map_sheets | leather_buttoned | silk_bays_pilasters | brick_alcoves | tapestry_learning
// C floors (128): parquet_reading | runner_worn | flags_ink | gallery_slot_plate | boards_pages | endgrain_blocks | glyph_tiles | tooled_leather_floor
// D ceilings: coffered_bosses | celestial_vault | skylight_iron_glass | gallery_soffit | plaster_strapwork | sooted_beam_grid; stairs: stair_spiral_iron | stair_ladder_open | stair_gallery_oak | stair_carpet_rods | stair_book_risers | stair_inked_stone
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
import { PART_C } from './_surfaces_c.mjs';
import { CEIL, STAIRS } from './_surfaces_d.mjs';
const roll = (i) => ({ ...i, paint() { return settle(i.paint()); } });
export const ITEMS = [...PART_A, ...PART_B, ...PART_C, ...CEIL, ...STAIRS].map(roll);

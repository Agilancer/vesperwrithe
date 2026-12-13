// stacks: ledge kinds (see index.mjs, tools/art/plats.mjs). ROSTER, 40 (h = rows from the walking line down; walking row is always quiet oak, stone, iron or brass):
//  A oak, books and brass, standing: shelf_books 22 | lying_folios 20 | reading_desk 28 | card_cabinet 34 | gallery_arcade 22 | numbered_cornice 24 | book_cart_deck 28 | plan_chest 34 | scroll_cubbies 28 | type_case 24
//  B iron, stone and timber, standing: iron_spandrels | iron_truss_walk | spiral_landing | stone_corbel_course | brick_arch_shelf | plinth_open_book | collapsed_shelf | reading_bench | pigeonhole_sorter | paper_reams
//  C workshop and cabinet, standing: book_press | carved_corbels | archive_boxes | specimen_cabinet | globe_rack | lead_light_sill | bindery_bench | periodical_rods | leather_top_table | measure_slab
//  D hung on brass chains from the vault: hung_shelf | scroll_hanger | map_rollers | orrery_beam | lamp_beam | hung_drawers | iron_lift_floor | brass_grating_deck | ink_tray | quill_rack
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { partD } from './_plats_d.mjs';
import { E } from './_plats_kit.mjs';
export const chain = E.bronze;
export default () => [...partA(), ...partB(), ...partC(), ...partD()];

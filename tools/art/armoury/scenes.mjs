// Six hand-composed Armoury rooms: how the library is meant to be laid together (render: node tools/art/arealib/mock.mjs armoury out scenes).
// View 640 x 360, floor line y = 296, Straker 64 px. Layers back to front: wall surface (held down in the mock), parallax bands (opaque
// ones lowest, silhouettes behind), ceiling surface, background objects, floor surface, ledges, props, the hero. Ledges: y is the walking
// line; a jump reaches about 90 px, so ledges sit 56 to 88 px over the floor or over another ledge.
export const SCENES = [
  { name: 'forge_hall', wall: 'forge_banded', floor: 'forge_floor', ceil: 'sooty_rafters', par: [{ k: 'forge_row', dx: 40 }],
    bg: [{ k: 'forgehood', x: 470 }], plats: [{ k: 'forgegrate', run: 4, x: 40, y: 224 }, { k: 'anvilplank', run: 3, x: 190, y: 168 }, { k: 'kegrow', run: 3, x: 330, y: 224 }],
    props: [{ k: 'forge_hearth', x: 150, group: 'large' }, { k: 'slack_tub', x: 290 }, { k: 'ingot_stack', x: 590 }, { k: 'charcoal_heap', x: 70 }, { k: 'forge_bellows', x: 400 }], hero: { x: 250 } },
  { name: 'drill_yard', wall: 'ashlar_blue', floor: 'drill_yard', par: [{ k: 'tower_skyline', y: 214, dim: 0.35 }, { k: 'parade_wall', dx: 120 }],
    bg: [{ k: 'trebuchet', x: 170 }, { k: 'knightstatue', x: 540 }], plats: [{ k: 'dais', run: 4, x: 300, y: 232 }, { k: 'quintain', run: 3, x: 400, y: 168 }, { k: 'trough', run: 3, x: 40, y: 224 }],
    props: [{ k: 'pell_post', x: 260 }, { k: 'spar_dummy', x: 330 }, { k: 'halberd_stand', x: 600 }, { k: 'lance_stand', x: 60 }, { k: 'hay_bale', x: 230 }], hero: { x: 370 } },
  { name: 'arms_gallery', wall: 'rack_panel', floor: 'slate_checker', ceil: 'coffered_timber', par: [{ k: 'arms_bays' }],
    bg: [{ k: 'swordchandelier', x: 320, y: 150 }], plats: [{ k: 'armshelf', run: 5, x: 40, y: 224 }, { k: 'shieldrow', run: 4, x: 500, y: 216 }, { k: 'trellis', run: 3, x: 280, y: 168 }],
    props: [{ k: 'rack_two_storey', x: 150, group: 'large' }, { k: 'plate_niche', x: 540, group: 'large' }, { k: 'map_table', x: 360 }, { k: 'armour_pegs', x: 440 }], hero: { x: 250, flip: true } },
  { name: 'siege_store', wall: 'sooty_brick', floor: 'plank_floor', ceil: 'joists_boards', par: [{ k: 'cask_vault' }],
    bg: [{ k: 'bombard', x: 500 }, { k: 'shotpyramids', x: 360 }], plats: [{ k: 'shotpile', run: 4, x: 40, y: 224 }, { k: 'windlass', run: 3, x: 240, y: 200 }, { k: 'strapdeck', run: 3, x: 480, y: 160 }],
    props: [{ k: 'great_ballista', x: 150, group: 'large' }, { k: 'arrow_cart', x: 440, group: 'large' }, { k: 'sandbags', x: 330 }, { k: 'oil_jars', x: 590 }], hero: { x: 270 } },
  { name: 'barracks', wall: 'oak_strap', floor: 'plank_floor', ceil: 'sooty_rafters', par: [{ k: 'barrack_rafters' }],
    bg: [{ k: 'bunkwall', x: 150 }, { k: 'battletapestry', x: 520 }], plats: [{ k: 'strapdeck', run: 4, x: 260, y: 216 }, { k: 'bannerpole', run: 3, x: 420, y: 160 }],
    props: [{ k: 'stove_cauldron', x: 380, group: 'large' }, { k: 'gambeson_hook', x: 480 }, { k: 'war_drum', x: 290 }], hero: { x: 330, flip: true } },
  { name: 'battlement', wall: 'rough_rubble', floor: 'flagstones', par: [{ k: 'siege_skyline', y: 230, dim: 0.5 }, { k: 'hoarding_gallery' }],
    bg: [{ k: 'slittower', x: 520 }, { k: 'warbell', x: 150 }], plats: [{ k: 'merlon', run: 5, x: 300, y: 232 }, { k: 'pauldron', run: 3, x: 60, y: 208 }, { k: 'bannerpole', run: 4, x: 400, y: 160 }],
    props: [{ k: 'signal_horn', x: 460 }, { k: 'sandbags', x: 380 }, { k: 'brazier_tripod', x: 250 }], hero: { x: 330 } },
];

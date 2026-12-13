// Six hand-composed Armoury rooms: how the library is meant to be laid together (render: node tools/art/arealib/mock.mjs armoury out scenes).
// View 640 x 360, the floor line at y = 296, Straker 64 px tall. Layers, back to front: a wall surface held down a step or two, parallax
// bands (opaque ones lowest, silhouettes behind them), the ceiling surface, background objects, the floor surface, ledges, props, the hero.
export const SCENES = [
  { name: 'forge_hall', wall: 'forge_banded', floor: 'forge_floor', ceil: 'sooty_rafters', par: [{ k: 'forge_row', dx: 40 }, { k: 'smithy_pegboard', y: 296, dim: 0.5 }],
    bg: [{ k: 'forgehood', x: 470 }], plats: [{ k: 'forgegrate', run: 4, x: 48, y: 232 }, { k: 'anvilplank', run: 3, x: 176, y: 184 }],
    props: [{ k: 'forge_hearth', x: 140, group: 'large' }, { k: 'anvil_pair', x: 330, group: 'large' }, { k: 'slack_tub', x: 250 }, { k: 'ingot_stack', x: 590 }, { k: 'charcoal_heap', x: 80 }], hero: { x: 262, flip: false } },
  { name: 'drill_yard', wall: 'ashlar_blue', floor: 'drill_yard', par: [{ k: 'tower_skyline', y: 214, dim: 0.35 }, { k: 'parade_wall', dx: 120 }],
    bg: [{ k: 'trebuchet', x: 150 }, { k: 'knightstatue', x: 540 }], plats: [{ k: 'merlon', run: 3, x: 280, y: 232 }, { k: 'quintain', run: 4, x: 400, y: 168 }],
    props: [{ k: 'pell_post', x: 230 }, { k: 'spar_dummy', x: 300 }, { k: 'quintain_yard', x: 440, group: 'large' }, { k: 'halberd_stand', x: 590 }, { k: 'lance_stand', x: 60 }], hero: { x: 355 } },
  { name: 'arms_gallery', wall: 'rack_panel', floor: 'slate_checker', ceil: 'coffered_timber', par: [{ k: 'arms_bays' }, { k: 'banner_gallery', y: 150, dim: 0.4 }],
    bg: [{ k: 'swordchandelier', x: 320, y: 190 }], plats: [{ k: 'armshelf', run: 5, x: 40, y: 224 }, { k: 'shieldrow', run: 4, x: 500, y: 208 }],
    props: [{ k: 'rack_two_storey', x: 130, group: 'large' }, { k: 'plate_niche', x: 520, group: 'large' }, { k: 'map_table', x: 330 }, { k: 'armour_pegs', x: 420 }], hero: { x: 250, flip: true } },
  { name: 'siege_store', wall: 'sooty_brick', floor: 'plank_floor', ceil: 'joists_boards', par: [{ k: 'cask_vault' }, { k: 'chain_pulleys', y: 150, dim: 0.45 }],
    bg: [{ k: 'ballista', x: 190 }, { k: 'shotpyramids', x: 500 }], plats: [{ k: 'shotpile', run: 4, x: 300, y: 224 }, { k: 'windlass', run: 3, x: 40, y: 200 }],
    props: [{ k: 'great_ballista', x: 410, group: 'large' }, { k: 'arrow_cart', x: 90, group: 'large' }, { k: 'sandbags', x: 330 }, { k: 'oil_jars', x: 580 }], hero: { x: 260 } },
  { name: 'barracks', wall: 'oak_strap', floor: 'plank_floor', ceil: 'sooty_rafters', par: [{ k: 'barrack_rafters' }, { k: 'tapestries', y: 296, dim: 0.5 }],
    bg: [{ k: 'bunkwall', x: 150 }, { k: 'battletapestry', x: 520 }], plats: [{ k: 'strapdeck', run: 4, x: 220, y: 216 }],
    props: [{ k: 'bunks_stacked', x: 90, group: 'large' }, { k: 'stove_cauldron', x: 380, group: 'large' }, { k: 'gambeson_hook', x: 480 }, { k: 'war_drum', x: 280 }], hero: { x: 330, flip: true } },
  { name: 'battlement', wall: 'rough_rubble', floor: 'flagstones', par: [{ k: 'siege_skyline', y: 230, dim: 0.5 }, { k: 'hoarding_gallery' }],
    bg: [{ k: 'slittower', x: 520 }, { k: 'warbell', x: 150, y: 250 }], plats: [{ k: 'bannerpole', run: 5, x: 300, y: 224 }, { k: 'pauldron', run: 3, x: 60, y: 192 }],
    props: [{ k: 'hung_war_bell', x: 120, group: 'large' }, { k: 'signal_horn', x: 460 }, { k: 'sandbags', x: 380 }, { k: 'brazier_tripod', x: 250 }], hero: { x: 330 } },
];

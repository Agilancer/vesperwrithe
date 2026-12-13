// Six hand-composed Keep rooms (render: node tools/art/arealib/mock.mjs keep out scenes). 640 x 360, floor line y = 296, Straker 64 px.
// Ledges: y is the walking line; a jump reaches about 90 px. Back layers are dimmed in the mock only.
export const SCENES = [
  { name: 'great_hall', wall: 'hall_ashlar', floor: 'marble_checker', ceil: 'coffered_bosses', par: [{ k: 'hall_arcade' }],
    bg: [{ k: 'hooded_hearth', x: 500 }, { k: 'ring_chandelier', x: 250, y: 160 }], plats: [{ k: 'minstrel_front', run: 5, x: 40, y: 216 }, { k: 'dais_edge', run: 4, x: 336, y: 280 }],
    props: [{ k: 'refectory_table', x: 190, group: 'large' }, { k: 'wall_torch', x: 140 }, { k: 'falcon_perch', x: 590 }, { k: 'rod_stand', x: 420 }], hero: { x: 300 } },
  { name: 'solar', wall: 'linenfold', floor: 'runner_boards', ceil: 'painted_beams', par: [{ k: 'damask_hangings' }],
    bg: [{ k: 'oriel_bay', x: 480 }], plats: [{ k: 'bed_side', run: 4, x: 340, y: 224 }, { k: 'sideboard_top', run: 3, x: 60, y: 200 }],
    props: [{ k: 'state_bed', x: 170, group: 'large' }, { k: 'fire_screen', x: 300 }, { k: 'writing_stand', x: 420 }, { k: 'footstool', x: 90 }, { k: 'bell_lamp', x: 320 }, { k: 'cloak_stand', x: 560 }], hero: { x: 250, flip: true } },
  { name: 'war_room', wall: 'heraldic_frieze', floor: 'lozenge_parquet', ceil: 'black_timber', par: [{ k: 'oak_portraits' }],
    bg: [{ k: 'war_map', x: 160 }], plats: [{ k: 'pigeonhole_desk', run: 4, x: 400, y: 216 }, { k: 'ledger_chests', run: 3, x: 560, y: 160 }],
    props: [{ k: 'war_table', x: 330, group: 'large' }, { k: 'arms_plaque', x: 90 }, { k: 'rod_stand', x: 480 }, { k: 'charter_rack', x: 240 }], hero: { x: 440 } },
  { name: 'kitchen', wall: 'limewash_damp', floor: 'flags_straw', par: [{ k: 'oven_arches' }],
    bg: [{ k: 'bell_board', x: 520 }], plats: [{ k: 'kettle_beam', run: 4, x: 260, y: 200 }, { k: 'tun_cradle', run: 3, x: 60, y: 224 }],
    props: [{ k: 'great_hearth', x: 150, group: 'large' }, { k: 'yoke_pails', x: 380 }, { k: 'dog_wheel', x: 40, lift: 0 }, { k: 'herb_rack', x: 290 }, { k: 'smoked_meats', x: 480 }, { k: 'roast_table', x: 580 }], hero: { x: 320 } },
  { name: 'trophy_hall', wall: 'tapestry_stone', floor: 'worn_slabs', ceil: 'star_vault', par: [{ k: 'tapestry_hunt' }],
    bg: [{ k: 'trophy_wall', x: 460 }], plats: [{ k: 'antler_rack', run: 4, x: 60, y: 216 }, { k: 'shield_course', run: 5, x: 220, y: 160 }],
    props: [{ k: 'boar_plaque', x: 150 }, { k: 'hound_post', x: 330 }, { k: 'horned_helm_peg', x: 560 }, { k: 'hawk_glove', x: 250 }, { k: 'dog_bowl', x: 400 }], hero: { x: 350 } },
  { name: 'gallery', wall: 'iron_cage', floor: 'gold_inlay', ceil: 'star_plaster', par: [{ k: 'clerestory_night', y: 260, dim: 0.35 }],
    bg: [{ k: 'state_stair', x: 460 }], plats: [{ k: 'corona_deck', run: 4, x: 100, y: 224 }, { k: 'turret_landing', run: 3, x: 270, y: 168 }],
    props: [{ k: 'gallery_screen', x: 180, group: 'large' }, { k: 'kettle_drums', x: 330 }, { k: 'viol_stand', x: 570 }, { k: 'oil_lamp', x: 400 }], hero: { x: 270 } },
];

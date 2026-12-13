// Six hand-composed Oubliette rooms (render: node tools/art/arealib/mock.mjs oubliette out scenes). 640 x 360, floor line y = 296, Straker 64 px.
// `dark: true` also renders the room as played: black but for the pool of sight round him (46 px, 130 px with the Lantern): *_dark46.png, *_dark130.png.
export const SCENES = [
  { name: 'cell_block', dark: true, wall: 'cell_brick', floor: 'flag_drain', ceil: 'barrel_vault', par: [{ k: 'cell_doors' }],
    bg: [{ k: 'cell_block_section', x: 480 }], plats: [{ k: 'chainplank', run: 4, x: 60, y: 224 }, { k: 'drainsill', run: 3, x: 250, y: 168 }],
    props: [{ k: 'cell_front', x: 190, group: 'large' }, { k: 'torch_bracket', x: 340 }, { k: 'key_hook', x: 110 }, { k: 'bread_tray', x: 300 }, { k: 'straw_heap', x: 560 }], hero: { x: 270 } },
  { name: 'torture_chamber', dark: true, wall: 'iron_clinker', floor: 'slimed_slabs', ceil: 'barrel_vault', par: [{ k: 'brand_hearths' }],
    bg: [{ k: 'gut_furnace', x: 500 }], plats: [{ k: 'stocksbeam', run: 4, x: 60, y: 216 }, { k: 'toolbench', run: 3, x: 300, y: 160 }],
    props: [{ k: 'iron_maiden', x: 170, group: 'large' }, { k: 'thumbscrew_press', x: 330 }, { k: 'iron_bucket', x: 420 }, { k: 'cresset_bracket', x: 260 }, { k: 'pincers_block', x: 590 }], hero: { x: 380 } },
  { name: 'guard_room', dark: true, wall: 'wet_ashlar', floor: 'guard_tiles', ceil: 'beams_hurdles', par: [{ k: 'guard_racks' }],
    bg: [{ k: 'key_wall', x: 150 }], plats: [{ k: 'bracketshelf', run: 4, x: 330, y: 224 }, { k: 'rackbed', run: 3, x: 480, y: 168 }],
    props: [{ k: 'guard_desk', x: 330, group: 'large' }, { k: 'hung_lantern', x: 330 }, { k: 'stool_dice', x: 480 }, { k: 'tag_board', x: 120 }, { k: 'ledger_stand', x: 560 }], hero: { x: 240 } },
  { name: 'the_pit', dark: true, wall: 'rock_hewn', floor: 'plank_pit', ceil: 'rock_roots', par: [{ k: 'shaft_ladders' }, { k: 'gibbet_row', y: 230, dim: 0.4 }],
    bg: [{ k: 'pit_shaft_winch', x: 470 }], plats: [{ k: 'hatchleaf', run: 4, x: 60, y: 216 }, { k: 'ropedeck', run: 3, x: 250, y: 160 }],
    props: [{ k: 'pit_winch', x: 200, group: 'large' }, { k: 'rope_coil', x: 330 }, { k: 'lantern_peg', x: 560 }, { k: 'chain_heap', x: 400 }], hero: { x: 300 } },
  { name: 'cistern', dark: true, wall: 'mossy_rubble', floor: 'grate_water', ceil: 'iron_saltire', par: [{ k: 'cistern_arcade' }],
    bg: [{ k: 'cistern_vault', x: 360 }], plats: [{ k: 'cistern', run: 5, x: 40, y: 224 }, { k: 'gratehung', run: 3, x: 400, y: 200 }],
    props: [{ k: 'torch_bracket', x: 130 }, { k: 'moss_clump', x: 200 }, { k: 'mushrooms', x: 300 }, { k: 'puddle', x: 450 }], hero: { x: 340 } },
  { name: 'gibbet_yard', dark: true, wall: 'slate_orthostat', floor: 'sunk_cobbles', ceil: 'rock_roots', par: [{ k: 'tally_wall' }, { k: 'gibbet_row', y: 236, dim: 0.35 }],
    bg: [{ k: 'great_gibbet', x: 180 }, { k: 'gallows_scaffold', x: 500 }], plats: [{ k: 'scaffold', run: 4, x: 300, y: 216 }, { k: 'cageroof', run: 3, x: 60, y: 160 }],
    props: [{ k: 'headsman_block', x: 420, group: 'large' }, { k: 'alarm_bell', x: 340, lift: 150 }, { k: 'skull_ledge', x: 590 }, { k: 'noose', x: 250 }], hero: { x: 340 } },
];

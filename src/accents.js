// Per-area light colour and local anchors in world pixels. Each entry is
// an effect, x, y, then its dimensions and optional colour override.
export const accents = {
  lab: ['#97ed89', {
    lab_2u: [['retort', 960, 251], ['rim', 866, 168, 18], ['rim', 1054, 168, 18], ['steam', 755, 284, 39], ['steam', 1149, 285, 37]],
    lab_2h: [['steam', 2316, 246, 96, 0, '#c6dfe6'], ['steam', 2239, 133, 65, 0, '#c9dce5'], ['glass', 2277, 313, 62, 27, '#ffe9a6'], ['steam', 720, 282, 49], ['steam', 1477, 277, 62, 0, '#cfd4ef'], ['glass', 1464, 301, 31, 17, '#dce6ff'], ['flare', 1463, 339, 34, 0, '#ff8f29']],
    lab_2d: [['coals', 1167, 310, 31], ['steam', 1209, 154, 44, 0, '#d8e4f1'], ['glass', 1174, 219, 36, 28, '#ffe19c'], ['flare', 960, 122, 23], ['flare', 960, 304, 23], ['receiver', 320, 307], ['receiver', 1443, 307], ['glass', 386, 303, 18, 17, '#96e2fd'], ['glass', 440, 303, 18, 17, '#ffeb97'], ['glass', 494, 303, 18, 17, '#96b9ff']],
    lab_2c: [['drip', 480, 62, 71], ['receiver', 163, 307], ['receiver', 477, 307]],
    lab_2b: [['receiver', 960, 307]],
    lab_2f: [['receiver', 477, 1107]],
    lab_2r: [['receiver', 477, 707]],
    lab_2m: [['receiver', 803, 307], ['receiver', 1117, 307], ['coals', 931, 319, 19]],
    lab_b8: [['receiver', 163, 307], ['receiver', 477, 307]],
    lab_bb: [['receiver', 320, 307]],
    lab_bc: [['receiver', 320, 307]],
    lab_bd: [['receiver', 320, 307]],
    lab_2k: [['flare', 755, 284, 46, 0, '#ae42c4'], ['glass', 697, 177, 5, 59, '#7dcfff'], ['glass', 741, 173, 3, 34, '#d2b6f7'], ['flare', 161, 286, 29, 0, '#56a6ff']]
  }],
  woods: ['#9cc8ff', {
    woods_7: [['rim', 320, 195, 24], ['dust', 243, 195, 171, 115]],
    woods_1: [['dust', 120, 528, 221, 138]],
    woods_5: [['dust', 1403, 183, 218, 121]]
  }],
  aqueduct: ['#8cdafa', {
    aqueduct_3f: [['pour', 928, 180, 92, 5], ['pour', 998, 184, 88, 4], ['foam', 931, 272, 24], ['foam', 998, 272, 19], ['rim', 961, 243, 50], ['eddy', 922, 275, 54], ['eddy', 1003, 276, 55]],
    aqueduct_37: [['drip', 462, 590, 174]]
  }],
  foundry: ['#f59a42', {
    foundry_6o: [['pour', 877, 194, 128, 6], ['coals', 878, 322, 42], ['foam', 875, 322, 26], ['flare', 957, 325, 86], ['rim', 964, 214, 22], ['glass', 971, 199, 36, 26]],
    foundry_6k: [['coals', 368, 764, 22]]
  }],
  mirrors: ['#b6eaff', {
    mirrors_66: [['mirror', 960, 226], ['rim', 960, 226, 80]],
    mirrors_5w: [['glass', 65, 966, 22, 51], ['glass', 575, 990, 21, 36]]
  }],
  clock: ['#ffcd63', {
    clock_78: [['pointer', 960, 611, 78], ['rim', 960, 611, 102], ['pinion', 1033, 706, 48], ['pinion', 878, 701, 44]],
    clock_6t: [['rim', 320, 217, 21]]
  }],
  cloister: ['#c3eaff', {
    cloister_h: [['pour', 929, 205, 44, 4], ['pour', 990, 204, 45, 4], ['pour', 902, 261, 52, 5], ['pour', 1018, 261, 52, 5], ['eddy', 960, 315, 70], ['glass', 960, 164, 18, 18]],
    cloister_1: [['pour', 485, 289, 44, 3], ['pour', 507, 289, 44, 3], ['eddy', 496, 332, 52]],
    cloister_7: [['pour', 981, 241, 44, 3], ['pour', 1003, 241, 44, 3], ['eddy', 992, 284, 52]]
  }],
  chainmarket: ['#ffd478', {
    chainmarket_2: [['pour', 1619, 273, 25, 2, '#b2dffb'], ['pour', 1631, 273, 25, 2, '#b2dffb'], ['pour', 1602, 303, 22, 2, '#b2dffb'], ['pour', 1645, 303, 22, 2, '#b2dffb']],
    chainmarket_e: [['rim', 960, 186, 32], ['glass', 1041, 285, 19, 8]]
  }],
  cinder: ['#f98842', {
    cinder_h: [['coals', 961, 338, 79], ['rim', 960, 194, 41], ['rim', 871, 273, 13], ['rim', 1050, 273, 13]],
    cinder_g: [['smoke', 200, 220, 106, 0, '#9e899b'], ['coals', 200, 351, 44]]
  }],
  tanners: ['#df9566', {
    tanners_a: [['steam', 823, 314, 58, 0, '#edcda6'], ['smoke', 854, 208, 83, 0, '#a09199'], ['flare', 829, 345, 39]],
    tanners_5: [['rim', 959, 160, 22]]
  }],
  wharf: ['#89c7e8', {
    wharf_d: [['rim', 960, 232, 88], ['glass', 900, 260, 9, 14]],
    wharf_6: [['drip', 976, 238, 82]]
  }],
  barbican: ['#eac58c', {
    barbican_c: [['rim', 316, 222, 75], ['rim', 279, 310, 25], ['rim', 379, 302, 26]]
  }],
  rookeries: ['#f4c985', {
    rookeries_9: [['dust', 858, 229, 196, 88], ['rim', 968, 201, 5]]
  }],
  barracks: ['#ffc16b', {
    barracks_6: [['rim', 960, 245, 55], ['glass', 961, 245, 18, 18]]
  }],
  boneyards: ['#96d6bd', {
    boneyards_f: [['dust', 861, 629, 218, 129], ['flare', 959, 700, 34], ['glass', 1053, 716, 5, 5]]
  }],
  magesrise: ['#c986fc', {
    magesrise_7: [['flare', 320, 220, 66], ['rim', 320, 220, 81], ['dust', 232, 146, 180, 134]],
    magesrise_5: [['glass', 320, 1016, 20, 19]]
  }],
  dukesrow: ['#ffa654', {
    dukesrow_4: [['rim', 960, 201, 56], ['glass', 960, 297, 11, 11], ['flare', 960, 297, 21]]
  }],
  approach: ['#f9c77b', {
    approach_8: [['rim', 960, 256, 39], ['glass', 960, 260, 31, 31, '#ce80e5'], ['rim', 872, 307, 18], ['rim', 1048, 307, 18]]
  }],
  chapel: ['#ffce81', {
    chapel_1p: [['glass', 959, 646, 42, 44], ['rim', 960, 583, 24], ['ray', 1121, 542, 207, 21, '#7eabff'], ['ray', 770, 542, 188, 16, '#87aaff']]
  }],
  stacks: ['#ffe2a3', {
    stacks_28: [['dust', 865, 558, 204, 161], ['rim', 865, 578, 7], ['flare', 1151, 698, 38, 0, '#6ce2a5']]
  }],
  undercroft: ['#d89655', {
    undercroft_13: [['rim', 957, 231, 93], ['drip', 960, 307, 29, 0, '#af4251']]
  }],
  ossuary: ['#f6ddb1', {
    ossuary_3y: [['dust', 828, 575, 253, 193], ['rim', 959, 618, 12]]
  }],
  armoury: ['#ffd388', {
    armoury_4f: [['glass', 870, 202, 13, 12], ['rim', 1054, 201, 13], ['glass', 1002, 201, 10, 10], ['rim', 925, 201, 11]]
  }],
  oubliette: ['#98bed6', {
    oubliette_91: [['drip', 849, 195, 173], ['glass', 960, 270, 16, 15, '#ebc478']],
    oubliette_8o: [['drip', 996, 666, 102]]
  }],
  conservatory: ['#f85261', {
    conservatory_51: [['petals', 839, 557, 242, 201], ['dust', 886, 568, 153, 159, '#9cd461']]
  }],
  menagerie: ['#ffc184', {
    menagerie_5m: [['dust', 837, 155, 225, 187], ['glass', 961, 237, 36, 22]]
  }],
  observatory: ['#ade5ff', {
    observatory_7t: [['snow', 692, 452, 498, 290], ['rim', 961, 638, 29]],
    observatory_7a: [['rim', 1136, 144, 14], ['glass', 1154, 110, 14, 14]]
  }],
  ramparts: ['#bbccea', {
    ramparts_8h: [['dust', 769, 168, 339, 155], ['rim', 960, 225, 21]],
    ramparts_7v: [['dust', 708, 64, 478, 133]]
  }],
  keep: ['#ff9f62', {
    keep_94: [['rim', 320, 172, 44], ['dust', 242, 181, 155, 145]]
  }],
  spire: ['#eeaf62', {
    spire_a3: [['rim', 960, 602, 59], ['flare', 997, 613, 53, 0, '#9c49b5'], ['dust', 901, 520, 130, 118]]
  }],
  phobos_gate: ['#9ed1ff', {
    phobos_gate: [['pool', 865, 353, 382, 47], ['rim', 891, 178, 38]]
  }],
  road: ['#afcdea', {
    road: [['pool', 2080, 241, 160, 58], ['glass', 1005, 166, 9, 9, '#ffe1ac'], ['glass', 1075, 166, 9, 9, '#ffe1ac']]
  }],
  hall: ['#89bfff', {
    hall: [['ray', 1125, 158, 132, 19], ['ray', 1161, 158, 132, 15], ['glass', 888, 224, 49, 26, '#ffbd5c']]
  }],
  library: ['#f9d983', {
    library: [['ray', 579, 67, 187, 21, '#8dbdff'], ['rim', 147, 146, 72], ['dust', 78, 79, 142, 146]]
  }]
};

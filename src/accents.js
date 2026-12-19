// Per-area light colour and local anchors in world pixels. Each entry is
// an effect, x, y, then its dimensions and optional colour override.
export const accents = {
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
  }]
};

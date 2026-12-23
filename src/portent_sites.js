// Pixel coordinates, like r.spawns. Add each encounter after the seeded
// garrison and before the editor snapshot. Leave the other residents intact.
export const sites = {
  approach_5: ['briarhart', 552, 368],
  aqueduct_37: ['saltbison', 1496, 368],
  aqueduct_3a: ['kelpieflame', 712, 314],
  armoury_49: ['keystrider', 568, 368],
  barbican_5: ['stagreeve', 392, 368],
  barracks_6: ['mousquet', 760, 368],
  boneyards_7: ['gallowibis', 1112, 368],
  chainmarket_9: ['tithepurse', 584, 768],
  chapel_1c: ['choirdodo', 216, 1168],
  chapel_1o: ['pinpriest', 280, 314],
  cinder_2: ['wickeft', 1560, 768],
  cinder_5: ['kilnbadger', 424, 368],
  clock_70: ['sawhelix', 824, 368],
  cloister_3: ['rosaryfinch', 568, 314],
  cloister_a: ['mothnun', 2808, 368],
  conservatory_4s: ['kingbolete', 504, 368],
  conservatory_4o: ['clotrose', 920, 368],
  dukesrow_b: ['scaldpot', 232, 368],
  dukesrow_c: ['velvetfan', 216, 368],
  dukesrow_e: ['yokewife', 216, 368],
  foundry_6f: ['emberkite', 320, 72],
  foundry_6g: ['oastfather', 792, 368],
  keep_9d: ['pallsteed', 744, 368],
  lab_2d: ['molarfly', 488, 314],
  lab_2q: ['eelsurgeon', 264, 1168],
  magesrise_4: ['jackofclubs', 232, 368],
  menagerie_55: ['charnelape', 1544, 768],
  mirrors_5z: ['mourninglace', 2664, 314],
  observatory_7g: ['gibbetmoon', 696, 314],
  oubliette_8x: ['squidcrown', 488, 314],
  ramparts_7y: ['glacierabbot', 760, 768],
  rookeries_2: ['shiverbun', 1208, 768],
  spire_9u: ['dirgeorgan', 584, 368],
  stacks_1t: ['inkray', 424, 714],
  stacks_20: ['adderquill', 936, 368],
  tanners_2: ['tripepipe', 872, 320],
  tanners_9: ['fleamheron', 392, 288],
  undercroft_y: ['pailworm', 248, 1168],
  wharf_2: ['mirelynx', 600, 368],
  wharf_a: ['pearlwidow', 1480, 314],
};
export function placePortent(room) {
  const site=sites[room.id];
  if(!site)return;
  const [kind,x,y]=site;
  (room.spawns??=[]).push({kind,x,y});
}

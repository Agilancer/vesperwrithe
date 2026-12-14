// The Drowned Aqueduct parallax strips (see index.mjs): 24 opaque back-walls and 12 silhouettes, 512 px, wrapping left-right.
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
import * as D from './_parallax_d.mjs';
import * as E from './_parallax_e.mjs';
export const ITEMS = [
  { k: 'arcade_channel', title: 'Round arcade over the channel', paint: A.arcadeChannel },
  { k: 'double_arcade', title: 'Two storeys of arches with a tide line', paint: A.doubleArcade },
  { k: 'sluice_wall', title: 'Sluice wall of gates and racks', paint: A.sluiceWall },
  { k: 'weir_falls', title: 'Weir with falling threads', paint: A.weirFalls },
  { k: 'cistern_hall', title: 'Cistern hall of columns in water', paint: A.cisternHall },
  { k: 'pump_room', title: 'Pump room with rocking beams', paint: A.pumpRoom },
  { k: 'tunnel_mouth', title: 'Tunnel mouths with a far light', paint: B.tunnelMouth },
  { k: 'skylight_shafts', title: 'Grated skylights and moon shafts', paint: B.skylightShafts },
  { k: 'bridge_piers', title: 'Bridge piers over the night', paint: B.bridgePiers },
  { k: 'drowned_gallery', title: 'Drowned gallery of half-sunk arches', paint: B.drownedGallery },
  { k: 'lime_vault', title: 'Lime-crusted vault with stalactites', paint: B.limeVault },
  { k: 'mossy_ashlar', title: 'Mossy ashlar with weep lines and spouts', paint: B.mossyAshlar },
  { k: 'tide_brick', title: 'Tide-marked brick wall with gauge posts', paint: C.tideBrick },
  { k: 'lock_chamber', title: 'Lock chamber with plank gates and beams', paint: C.lockChamber },
  { k: 'reed_cut', title: 'Reed-lined cut with a punt', paint: C.reedCut },
  { k: 'wheel_house', title: 'Waterwheel house wall', paint: C.wheelHouse },
  { k: 'three_threads', title: 'Arch with three falling threads', paint: C.threeThreads },
  { k: 'inlet_grille', title: 'Inlet grille wall with flood wrack', paint: C.inletGrille },
  { k: 'voussoir_frieze', title: 'Keystone and voussoir frieze', paint: D.voussoirFrieze },
  { k: 'mill_race', title: 'Mill-race launder on oak trestles', paint: D.millRace },
  { k: 'settling_tanks', title: 'Settling tanks spilling down in steps', paint: D.settlingTanks },
  { k: 'culvert_pipes', title: 'Rows of culvert outlets over a trough', paint: D.culvertPipes },
  { k: 'fountain_spouts', title: 'Fountain-head wall with water-god spouts', paint: D.fountainSpouts },
  { k: 'iron_trusses', title: 'Rusted iron trusses over the channel', paint: D.ironTrusses },
  { k: 'sil_arch_row', title: 'Silhouette: bare arcade of round arches', paint: E.silArchRow },
  { k: 'sil_pier_stumps', title: 'Silhouette: broken pier stumps', paint: E.silPierStumps },
  { k: 'sil_reed_beds', title: 'Silhouette: reed beds with cattails', paint: E.silReedBeds },
  { k: 'sil_hang_roots', title: 'Silhouette: hanging roots', paint: E.silHangRoots },
  { k: 'sil_gate_windlass', title: 'Silhouette: gate beams and windlass', paint: E.silGateWindlass },
  { k: 'sil_bridge_span', title: 'Silhouette: aqueduct bridge span', paint: E.silBridgeSpan },
  { k: 'sil_standpipes', title: 'Silhouette: row of standpipes', paint: E.silStandpipes },
  { k: 'sil_heron_post', title: 'Silhouette: heron on a mooring pile', paint: E.silHeronPost },
  { k: 'sil_bats_arch', title: 'Silhouette: bats under an arch', paint: E.silBatsArch },
  { k: 'sil_vault_roots', title: 'Silhouette: roots through the vault', paint: E.silVaultRoots },
  { k: 'sil_lamp_posts', title: 'Silhouette: lamp posts along a path', paint: E.silLampPosts },
  { k: 'sil_broken_arch', title: 'Silhouette: broken arch with sky', paint: E.silBrokenArch },
];

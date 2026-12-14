// The Drowned Aqueduct parallax strips (see index.mjs): 24 opaque back-walls and 12 silhouettes, 512 px, wrapping left-right.
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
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
];

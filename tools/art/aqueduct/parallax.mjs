// The Drowned Aqueduct parallax strips (see index.mjs): 24 opaque back-walls and 12 silhouettes, 512 px, wrapping left-right.
import * as A from './_parallax_a.mjs';
export const ITEMS = [
  { k: 'arcade_channel', title: 'Round arcade over the channel', paint: A.arcadeChannel },
  { k: 'double_arcade', title: 'Two storeys of arches with a tide line', paint: A.doubleArcade },
  { k: 'sluice_wall', title: 'Sluice wall of gates and racks', paint: A.sluiceWall },
  { k: 'weir_falls', title: 'Weir with falling threads', paint: A.weirFalls },
  { k: 'cistern_hall', title: 'Cistern hall of columns in water', paint: A.cisternHall },
  { k: 'pump_room', title: 'Pump room with rocking beams', paint: A.pumpRoom },
];

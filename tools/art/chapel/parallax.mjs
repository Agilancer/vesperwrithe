// The Royal Chapel: the parallax group (see index.mjs for the contract): 36 seamless 512 px strips (24 opaque back walls, 12 silhouettes).
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
import * as D from './_parallax_d.mjs';
import * as F from './_parallax_e.mjs';
export const ITEMS = [
  { k: 'nave_elevation', title: 'Nave of pier arcade, triforium and clerestory saints', paint: A.naveElevation },
  { k: 'saints_clerestory', title: 'Four great lights of saint, bishop, king and angel in a white wall', paint: A.saintsClerestory },
  { k: 'choir_stalls', title: 'Oak choir stalls with ogee canopies and a bishop\'s seat', paint: A.choirStalls },
  { k: 'rood_screen', title: 'Painted rood screen with open tracery and a cresting loft', paint: A.roodScreen },
  { k: 'chantry_bays', title: 'Four chantry bays, each with its own altar', paint: A.chantryBays },
  { k: 'lily_diaper', title: 'Flaked painted plaster of gold lilies on azure', paint: A.lilyDiaper },
  { k: 'reredos_tiers', title: 'Gilded reredos of niched saints over a predella of emblems', paint: B.reredosTiers },
  { k: 'vault_springing', title: 'Blue starry rib vault bays over consecration crosses', paint: B.vaultSpringing },
  { k: 'tomb_recesses', title: 'Canopied tomb recesses with effigies and brasses', paint: B.tombRecesses },
  { k: 'hatchment_wall', title: 'Lozenge hatchments, helms, colours and ledger tablets', paint: B.hatchmentWall },
  { k: 'doom_wall', title: 'Faded Last Judgement painted over a chancel arch', paint: C.doomWall },
  { k: 'bell_loft', title: 'Oak bell frames with wheels, ropes and louvred lancets', paint: C.bellLoft },
  { k: 'crypt_arches', title: 'Squat round arches on cushion capitals over loculi and a gate', paint: C.cryptArches },
  { k: 'organ_loft', title: 'Organ case of gilt pipes on a carved gallery over an arcade', paint: C.organLoft },
  { k: 'sacristy_presses', title: 'Sacristy presses, lavabo, chest and a hung chasuble', paint: C.sacristyPresses },
  { k: 'raven_clerestory', title: 'Clerestory lights knocked out, ravens roosting', paint: C.ravenClerestory },
  { k: 'oculi_wall', title: 'A wall of round lights of unlike sizes and foils over a stone bench', paint: D.oculiWall },
  { k: 'candle_stands', title: 'Iron herse stands of votive candles before dark pointed recesses', paint: D.candleStands },
  { k: 'hammerbeam_bay', title: 'Hammerbeam trusses with carved angels under a starry boarded roof', paint: D.hammerbeamBay },
  { k: 'royal_pew', title: 'The royal gallery pew with glazed lattice front and canopy of state', paint: D.royalPew },
  { k: 'stair_turret', title: 'Two round stair turrets with spiral arrow loops and lead caps', paint: D.stairTurret },
  { k: 'apse_glass', title: 'Five lights of an apse over a blind arcade and the high altar', paint: D.apseGlass },
  { k: 'mosaic_apse', title: 'Gold-ground mosaic of four angels with lily, bell, scroll and lamp', paint: D.mosaicApse },
  { k: 'pew_ends', title: 'Box pews under whitewash and gilt boards of the Commandments', paint: D.pewEnds },
  { k: 'roof_crests', title: 'Chapel roofline of crested slate, gablets, a bellcote and a fleche', paint: F.roofCrests },
  { k: 'buttress_gallery', title: 'Pinnacled buttresses joined by a flying arcade, gargoyles, a far lit wall', paint: F.buttressGallery },
  { k: 'yew_graves', title: 'Old yews over headstones, a table tomb and a calvary', paint: F.yewGraves },
  { k: 'crossing_spire', title: 'Crossing tower, open lantern and a crocketed spire between turrets', paint: F.crossingSpire },
  { k: 'tracery_ravens', title: 'Ruined traceried window heads with ravens perched', paint: F.traceryRavens },
  { k: 'twin_belfries', title: 'A square belfry tower and an octagonal one with an ogee cap', paint: F.twinBelfries },
  { k: 'pinnacle_forest', title: 'Pinnacles of unlike heights over a quatrefoil parapet', paint: F.pinnacleForest },
  { k: 'calvary_crosses', title: 'High cross with ring, lantern cross, grave crosses and a lych gate', paint: F.calvaryCrosses },
  { k: 'ruined_clerestory', title: 'Torn clerestory wall with empty lancets and a self-sown tree', paint: F.ruinedClerestory },
  { k: 'bell_gallows_tombs', title: 'A bell gallows, table tombs, a mourning angel and an obelisk', paint: F.tombsAngels },
  { k: 'apse_chevet', title: 'East end: a faceted apse roof and radiating chapels under cones', paint: F.apseChevet },
  { k: 'gargoyle_parapet', title: 'Quatrefoil parapet with gargoyles of lion, beast and bird', paint: F.gargoyleParapet },
];

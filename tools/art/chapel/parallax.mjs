// The Royal Chapel: the parallax group (see index.mjs for the contract): 36 seamless 512 px strips (24 opaque back walls, 12 silhouettes).
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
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
];

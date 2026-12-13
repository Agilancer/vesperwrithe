// The Royal Chapel: the bgobj group (see index.mjs for the contract): 30 monumental background objects (roster at the top of _bgobj_a.mjs).
import * as A from './_bgobj_a.mjs';
import * as B from './_bgobj_b.mjs';
export const ITEMS = [
  { k: 'west_rose', title: 'West front: a twelve-lobed rose over two lancets in a pointed arch', paint: A.westRose },
  { k: 'jesse_window', title: 'Three lights: a Jesse vine of kings between a saint and a banded light', paint: A.jesseWindow },
  { k: 'high_altar', title: 'High altar on its steps under a three-part gilt reredos with a sunburst', paint: A.highAltar },
  { k: 'organ_case', title: 'Organ case of gilt pipe towers and flats over a three-arch stone loft', paint: A.organCase },
  { k: 'pulpit', title: 'Octagonal pulpit on a stem with a stair, backboard and sounding board', paint: A.pulpit },
  { k: 'great_bell', title: 'Great bell hung in an oak frame with wheel and rope', paint: B.greatBell },
  { k: 'font_cover', title: 'Octagonal font on steps under a tall crocketed oak cover', paint: B.fontCover },
  { k: 'canopied_tomb', title: 'Knight and lady on a weeper tomb under an ogee canopy', paint: B.canopiedTomb },
  { k: 'rood_beam', title: 'Rood on a painted screen and loft: Christ, Mary and John', paint: B.roodBeam },
  { k: 'parclose_screen', title: 'Oak chantry screen with painted dado, cusped lights and gate', paint: B.parcloseScreen },
  { k: 'crypt_gate', title: 'Three-order crypt door with iron grille and lamp', paint: B.cryptGate },
  { k: 'nave_bay', title: 'One nave bay: piers, arcade, triforium, clerestory glass', paint: B.naveBay },
];

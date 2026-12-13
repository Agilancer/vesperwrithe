// The Alchemist's Laboratory: the parallax group (see index.mjs): 36 seamless 512 px strips (24 opaque back walls, 12 silhouettes with alpha above).
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
export const ITEMS = [
  { k: 'still_hall', title: 'Four copper stills on brick seats with swan-neck lyne arms into cooling tubs and receivers', paint: A.stillHall },
  { k: 'alembic_wall', title: 'Sooted brick with slate shelves on iron corbels: matrasses, alembic heads with spouts, cones', paint: A.alembicWall },
  { k: 'bottle_bays', title: 'Arched stone bays of slate shelves with green, amber and blue bottles and glyph plates on the piers', paint: A.bottleBays },
  { k: 'furnace_row', title: 'Four brick furnaces with banked fires, ash grilles, hoods narrowing into flues', paint: A.furnaceRow },
  { k: 'flue_stacks', title: 'Great brick flues with iron tie bands, soot doors, a bridging flue and a damper lever', paint: A.flueStacks },
  { k: 'crystal_vault', title: 'Basalt columns with green fissure glints, split geodes and hanging crystal clusters', paint: A.crystalVault },
  { k: 'specimen_cellar', title: 'Brick niches each holding a sealed jar with a pale specimen in the liquor and a brass tag', paint: B.specimenCellar },
  { k: 'pipe_forest', title: 'A soot wall of copper pipes with collars, headers, valves, gauges and a manifold', paint: B.pipeForest },
  { k: 'bellows_gallery', title: 'Four great bellows on timber stands working into brick tuyeres, chains over pulleys to stone weights', paint: B.bellowsGallery },
  { k: 'diagram_wall', title: 'Slate-dark plaster wall chalked with circles, hexagrams and sigil rings, a framed slate board', paint: B.diagramWall },
  { k: 'herb_loft', title: 'Timber beams hung with drying herb bunches over a long bench of mortars, baskets and jars', paint: B.herbLoft },
  { k: 'glassblower_arcade', title: 'Round brick arches each with a glory-hole furnace, marver, annealing oven or pot furnace', paint: B.glassblowerArcade },
];

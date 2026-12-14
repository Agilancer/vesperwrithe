// The Alchemist's Laboratory: the parallax group (see index.mjs): 36 seamless 512 px strips (24 opaque back walls, 12 silhouettes with alpha above).
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
import * as D from './_parallax_d.mjs';
import * as E from './_parallax_e.mjs';
import * as F from './_parallax_f.mjs';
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
  { k: 'retort_racks', title: 'Iron racks of three tiers: retorts in ring stands over spirit lamps, necks running into receiving flasks', paint: C.retortRacks },
  { k: 'vault_ribs', title: 'Sooted brick vault with pointed stone ribs, iron tie-rods with turnbuckles and hung lamps', paint: C.vaultRibs },
  { k: 'copper_wall', title: 'Copper-sheathed wall of riveted plates with verdigris drips, iron bands, hatches and embossed bells', paint: C.copperWall },
  { k: 'drawer_wall', title: 'Slate-dark cabinets of reagent drawers with bronze pulls, verdigris glyph plates and a few drawn out', paint: C.drawerWall },
  { k: 'obsidian_cavern', title: 'Faceted obsidian with long green fissures, stalactites, a rock shelf of teal crystal', paint: C.obsidianCavern },
  { k: 'conservatory', title: 'An iron-and-glass wall over the night, slate benches of ferns and plants, a copper cistern and sprinkler pipe', paint: C.conservatory },
  { k: 'study_wall', title: 'The alchemist study: a cold fireplace with skull and hourglass, a slope desk, astrolabe, curio case', paint: D.studyWall },
  { k: 'croc_vault', title: 'Brick vault with a stuffed crocodile on chains, a hung ray and globe-fish, rib arch and a shelf of skulls', paint: D.crocVault },
  { k: 'vat_hall', title: 'Brass-ringed oak vats on stone plinths with sight glasses and taps, a catwalk and a copper manifold', paint: D.vatHall },
  { k: 'bench_row', title: 'Slate benches on trestles with burners, retorts on stands, a microscope, tube racks, lamps and stools', paint: D.benchRow },
  { k: 'observation_windows', title: 'Iron-framed windows of thick green glass looking on a green-lit vat room', paint: D.observationWindows },
  { k: 'gauge_wall', title: 'Riveted iron panels of dials, handwheels, levers and lamps over a manifold and a gutter', paint: D.gaugeWall },
  { k: 'sil_stills', title: 'Far copper stills in two ranks: seats, pots, domed heads, swan necks into tubs', paint: E.silStills },
  { k: 'sil_flasks', title: 'A forest of flasks, matrasses, retorts, cones and cylinders on iron stands', paint: E.silFlasks },
  { k: 'sil_chimneys', title: 'A roofline of chimney stacks with pots, cowls and a crown, a flask weathervane', paint: E.silChimneys },
  { k: 'sil_scales', title: 'Beam balances hung from a rail by chains with pans and weights, a steelyard', paint: E.silScales },
  { k: 'sil_gantry', title: 'Overhead rails on posts with trolleys, chain hoists, hooks, a bucket and a barrel', paint: E.silGantry },
  { k: 'sil_spouts', title: 'A corbelled gutter course with gargoyle pipe spouts and down-pipes over a wall', paint: E.silSpouts },
  { k: 'sil_athanors', title: 'Beehive athanor domes with mouths, flues and vents before two stepped towers', paint: F.silAthanors },
  { k: 'sil_retort_rack', title: 'Iron A-frames hung with retorts by their necks, a peg board of draining flasks', paint: F.silRetortRack },
  { k: 'sil_cranes', title: 'Jib cranes with chains, hooks and hung cauldrons', paint: F.silCranes },
  { k: 'sil_worm_coils', title: 'Helical worm-tube condensers on stands and hooped tubs with feed pipes', paint: F.silWormCoils },
  { k: 'sil_walkways', title: 'Two towers joined by a pipe bridge on trestles, a catwalk with rails and a ladder', paint: F.silWalkways },
  { k: 'sil_bat_rafters', title: 'Roof rafters with collar beams, hanging bats, chains and strings of bones', paint: F.silBatRafters },
];

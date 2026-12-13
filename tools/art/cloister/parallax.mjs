// The Marble Cloister: the parallax group (see index.mjs for the contract): 30 seamless 512 px strips.
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
import * as D from './_parallax_d.mjs';
import * as E2 from './_parallax_e.mjs';
export const ITEMS = [
  { k: 'twin_bays', title: 'Pointed cloister bays of twin lights under a relieving arch', paint: A.twinBays },
  { k: 'romanesque_walk', title: 'Round arches on stout columns with a lozenge frieze', paint: A.romanesqueWalk },
  { k: 'traceried_lights', title: 'Chapter-house windows of geometric tracery', paint: A.tracerLights },
  { k: 'blind_trefoil', title: 'Blind trefoil arcade on black marble, lily frieze', paint: A.blindTrefoil },
  { k: 'niche_statues', title: 'Gallery wall of shell niches with statues', paint: A.nicheStatues },
  { k: 'wisteria_trellis', title: 'Wisteria on an oak lattice between marble piers', paint: A.wisteriaTrellis },
  { k: 'pergola_lawn', title: 'Marble-columned pergola in wisteria over the lawn', paint: A.pergolaLawn },
  { k: 'ruined_range', title: 'Roofless range with hearth and joist sockets', paint: A.ruinedRange },
  { k: 'rose_briar_wall', title: 'Garden wall under a briar of roses, urns and an iron gate', paint: A.roseBriarWall },
  { k: 'lily_frieze', title: 'Pilastered wall, lily-and-bell frieze, tablets, sconces', paint: A.lilyFrieze },
  { k: 'mausoleum_row', title: 'A street of four family tombs between cypress', paint: B.mausoleumRow },
  { k: 'reflecting_rill', title: 'Round arcade along a still rill, reflected', paint: B.reflectingRill },
  { k: 'terrace_balusters', title: 'Rusticated terrace wall, urned balustrade and steps', paint: B.terraceBalusters },
  { k: 'lunette_frescoes', title: 'Vaulted walk with faded frescoed lunettes', paint: B.lunetteFrescoes },
  { k: 'bell_gable', title: 'Belfry gables with hung bells and a stair turret', paint: B.bellGable },
  { k: 'chapter_front', title: 'Chapter-house portal of four orders between paired lights', paint: B.chapterFront },
  { k: 'cypress_yews', title: 'Far cypress and yew rows with a pinnacle or two', paint: C.cypressYews },
  { k: 'campanile_sky', title: 'Campanile, lesser dome tower and lead roofs', paint: C.campanileSky },
  { k: 'broken_arches', title: 'Moon-lit ruined arcade, lone column, gable and fallen ring', paint: C.brokenArches },
  { k: 'cupola_domes', title: 'Far cupolas, onion dome, lantern turret and a bell spire', paint: C.cupolaDomes },
  { k: 'parapet_statues', title: 'Statues, urns and obelisks on a balustraded parapet', paint: C.parapetStatues },
  { k: 'obelisk_topiary', title: 'Lawn terrace of obelisks, spirals, cones and a peacock', paint: C.obeliskTopiary },
  { k: 'far_colonnade', title: 'Broken colonnade of unlike heights with a fallen beam', paint: C.farColonnade },
  { k: 'willow_row', title: 'Weeping willows and a hump-backed marble footbridge', paint: C.willowRow },
  { k: 'terrace_steps', title: 'Three tiers of garden terrace with flights of steps', paint: C.terraceSteps },
  { k: 'clipped_hedges', title: 'Tall clipped hedges with arched gaps and topiary', paint: C.clippedHedges },
  { k: 'moon_clouds', title: 'Moon, thin cloud and high stars', paint: E2.moonClouds },
  { k: 'iron_railings', title: 'Lily-finialled railings, a bell-overthrow gate, marble piers', paint: C.ironRailings },
  { k: 'chapel_buttress', title: 'Chapel flank: buttresses, pinnacles, flying arches, lit lights', paint: C.chapelButtress },
  { k: 'lantern_walk', title: 'A low wall and lantern posts of three makes under cypress', paint: E2.lanternWalk },
  { k: 'quatrefoil_screen', title: 'Pierced marble screen of quatrefoils over the garden', paint: D.quatrefoilScreen },
  { k: 'columbarium', title: 'Columbarium wall of bronze-doored niches and candles', paint: E2.columbarium },
  { k: 'sundial_wall', title: 'Three great wall sundials between pilasters', paint: E2.sundialWall },
  { k: 'ivy_arcade', title: 'Round arcade drowned in ivy', paint: D.ivyArcade },
  { k: 'wall_fountains', title: 'Lion-mask wall fountains over a long trough', paint: D.wallFountains },
  { k: 'apse_arcade', title: 'Lancet arcade of an apse with a candle at the foot', paint: D.apseArcade },
];

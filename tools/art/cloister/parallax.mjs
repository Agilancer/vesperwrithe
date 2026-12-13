// The Marble Cloister: the parallax group (see index.mjs for the contract): 30 seamless 512 px strips.
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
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
];

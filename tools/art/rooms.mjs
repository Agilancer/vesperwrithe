// Who paints which area's rooms whole (tools/bake_rooms.mjs). A painter module has `has(room)`, whether it paints that
// room, and `paint(room)`, which hands back { back, tiles, front, lights, air?, smoke?, hearths?, cloth? }.
export const PAINTERS = {
  barbican: () => import('./phobos/barbican.mjs'),
  chainmarket: () => import('./phobos/chainmarket.mjs'),
  cinder: () => import('./phobos/cinder.mjs'),
  rookeries: () => import('./phobos/rookeries.mjs'),
  barracks: () => import('./phobos/barracks.mjs'),
  boneyards: () => import('./phobos/boneyards.mjs'),
  wharf: () => import('./phobos/wharf.mjs'),
  tanners: () => import('./phobos/tanners.mjs'),
  magesrise: () => import('./phobos/mages.mjs'),
  dukesrow: () => import('./phobos/dukes.mjs'),
  approach: () => import('./phobos/approach.mjs'),
  hall: () => import('./castle/hall.mjs'),
  oubliette: () => import('./castle/oubliette.mjs'),
  ramparts: () => import('./castle/ramparts.mjs'),
  observatory: () => import('./castle/observatory.mjs'),
  library: () => import('./castle/library.mjs'),
  cloister: () => import('./castle/cloister.mjs'),
  undercroft: () => import('./castle/undercroft.mjs'),
  chapel: () => import('./castle/chapel.mjs'),
  stacks: () => import('./castle/stacks.mjs'),
  lab: () => import('./castle/lab.mjs'),
  aqueduct: () => import('./castle/aqueduct.mjs'), ossuary: () => import('./castle/ossuary.mjs'),
  spire: () => import('./castle/spire.mjs'),
  keep: () => import('./castle/keep.mjs'),
  road: () => import('./castle/road.mjs'),   // (a room that is an area of its own: src/rooms.js)
};

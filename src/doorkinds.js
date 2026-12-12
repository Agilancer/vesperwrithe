// What door hangs in which doorway. Pure data, shared by the game (src/doors.js turns the leaves) and the bake
// (tools/art/door.mjs paints them), so a doorway never asks for a leaf that was not painted.
//
// The rule, here and going forward: EVERY built doorway holds a leaf. Shut, a leaf is seen edge-on, a flat 2D
// side view T px thick standing in its doorway; it only becomes a 3D slab while it swings.
//   * a generated room (the castle, the houses and streets of Phobos) gets one in every doorway with no work at
//     all: its kind comes from the room's theme (THEME below); the way into a boss's arena is the dread door (inside
//     the arena the same doorway is shut by the portcullis that drops when the fight starts);
//   * a hand-made room names its own: r.door(..., { leaf: { hinge, top, kind?, D?, dir? } }) in src/rooms.js;
//   * only the open air has none: a way marked `bare`, a land in NO_DOORS, or `leaf: false`.
import { ROOMS, TILE } from './rooms.js';

// T: the slab's thickness (what is seen of a shut door); acc: how fast it gathers way (a stone slab is slow);
// open / stop / shut: its sounds (src/audio.js); slam: how hard the room shakes when it comes home.
const wood = { mat: 'wood', T: 6, acc: 0.62, open: 'creak', stop: 'knock', shut: 'slam', slam: 3 };
const metal = { mat: 'metal', T: 5, acc: 0.55, open: 'squeal', stop: 'clank', shut: 'clang', slam: 3 };
const stone = { mat: 'stone', T: 8, acc: 0.36, open: 'grind', stop: 'knock', shut: 'slam', slam: 4 };
export const KINDS = {
  oak: { ...wood, name: 'framed oak, strap hinges, a barred grille' },
  batten: { ...wood, name: 'rough planks, ledged and braced' },
  panel: { ...wood, name: 'black panelled wood, bronze furniture' },
  studded: { ...wood, T: 7, acc: 0.5, name: 'iron-bound oak, studded' },
  iron: { ...metal, T: 6, acc: 0.42, name: 'riveted iron plate' },
  grille: { ...metal, T: 4, acc: 0.7, slam: 2, name: 'a barred iron gate' },
  bronze: { ...metal, T: 6, acc: 0.45, shut: 'slam', name: 'cast bronze, gone green' },
  glazed: { ...metal, acc: 0.66, slam: 2, name: 'an iron frame of leaded glass' },
  slab: { ...stone, name: 'a cut stone slab' },
  marble: { ...stone, T: 7, acc: 0.4, name: 'pale marble, bronze ring' },
  crypt: { ...stone, name: 'warm tomb stone, a cross cut in it' },
  dread: { ...metal, T: 8, acc: 0.34, shut: 'slam', slam: 5, name: 'black iron and blood-red, the bell in gold: a lord waits behind it' },
};

// the door of each land's tileset; a theme not named here hangs plain oak
export const THEME = {
  road: 'studded', hall: 'oak', library: 'panel', bellmourn: 'batten',
  cloister: 'marble', undercroft: 'batten', chapel: 'oak', stacks: 'panel', lab: 'bronze', aqueduct: 'slab', ossuary: 'crypt', armoury: 'studded',
  conservatory: 'glazed', menagerie: 'grille', mirrors: 'glazed', foundry: 'iron', clock: 'bronze', observatory: 'bronze', ramparts: 'studded',
  oubliette: 'grille', keep: 'slab', spire: 'marble',
  barbican: 'studded', approach: 'slab', chainmarket: 'batten', cinder: 'iron', rookeries: 'batten', barracks: 'studded', boneyards: 'crypt',
  wharf: 'batten', tanners: 'batten', magesrise: 'panel', dukesrow: 'panel',
};
export const NO_DOORS = new Set(['woods', 'woodsc']);   // a forest path and a cave mouth are open
export const GEN = { D: 28, H: 64 };                    // a generated doorway: four tiles clear under its lintel

// The leaf of doorway d of room r, or null: { kind, hinge, top, H, D, T, side, dir }.
//   side: which end of the room the doorway is in (-1 west, 1 east); dir: which way the free edge swings (the
//   leaf comes to rest flat from hinge to hinge + dir * D). A generated door opens into the room, on his side of
//   the wall, where there is wall to lie against; a hand-made one opens out into the deep passage painted for it.
export function leafOf(r, d) {
  if (!d || d.bare || d.leaf === false) return null;
  const side = d.x + d.w / 2 > (r.w * TILE) / 2 ? 1 : -1, bot = d.y + d.h, kind = kindOf(r, d);
  if (d.leaf) return { kind, hinge: d.leaf.hinge, top: d.leaf.top, H: bot - d.leaf.top, D: d.leaf.D || 30, T: KINDS[kind].T, side, dir: d.leaf.dir || side };
  if (!r.gen || NO_DOORS.has(r.theme) || r.kind === 'boss') return null;   // inside an arena the doorway's door is its portcullis (src/castle.js)
  // the arch stands at the inner face of the end wall (src/world.js): the leaf hangs in the opening, against the jamb
  const hinge = side < 0 ? (r.inner ? r.inner[0] * TILE : TILE) : (r.inner ? r.inner[1] * TILE : (r.w - 1) * TILE);
  return { kind, hinge, top: bot - GEN.H, H: GEN.H, D: GEN.D, T: KINDS[kind].T, side, dir: -side };
}
// One door is one thing, whichever room it is seen from. A kind named on either side's leaf wins; then a boss's
// arena; then, between two lands, the door is the hand-made room's, or else that of the theme first in the alphabet.
function kindOf(r, d) {
  const to = ROOMS[d.to], back = to && (to.doors || []).find((b) => b.to === r.id && b.leaf && KINDS[b.leaf.kind]);
  if (d.leaf && KINDS[d.leaf.kind]) return d.leaf.kind;
  if (back) return back.leaf.kind;
  if (r.kind === 'boss' || (to && to.kind === 'boss')) return 'dread';
  let th = r.theme;
  if (to && to.theme && to.theme !== th && !NO_DOORS.has(to.theme) && (THEME[to.theme] || !to.gen)) { if (!!to.gen === !!r.gen ? to.theme < th : !to.gen) th = to.theme; }
  return THEME[th] || 'oak';
}
export const leafKey = (l) => `${l.kind}_${l.D}x${l.H}`;   // its frames in the `door` atlas: <key>_face_<band>, <key>_edge_<band>

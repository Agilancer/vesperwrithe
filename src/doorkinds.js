// What door hangs in which doorway. Pure data, shared by the game (src/doors.js turns the leaves) and the bake
// (tools/art/door.mjs paints them), so a doorway never asks for a leaf that was not painted.
//
// The rule, here and going forward: EVERY built doorway holds a leaf. Shut, a leaf is seen edge-on, a flat 2D
// side view T px thick standing in its doorway; it only becomes a 3D slab while it swings.
//   * a generated room (the castle, the houses and streets of Phobos) gets one in every doorway with no work at
//     all: its kind comes from the room's theme (THEME below); the way into a boss's arena is the dread door, on
//     both sides (inside, the portcullis drops in the doorway behind it when the fight starts and it stays shut till the end);
//   * a hand-made room names its own: r.door(..., { leaf: { hinge, top, kind?, D?, frame? } }) in src/rooms.js;
//   * only the open air has none: a way marked `bare`, a land in NO_DOORS, or `leaf: false`.
import { ROOMS, TILE, T } from './rooms.js';

// T: the slab's thickness (what is seen of a shut door); acc: how fast it gathers way (a stone slab is slow);
// open / stop / shut: its sounds (src/audio.js); slam: how hard the room shakes when it comes home.
const wood = { mat: 'wood', T: 6, acc: 0.7, open: 'creak', stop: 'knock', shut: 'slam', slam: 2 };
const metal = { mat: 'metal', T: 5, acc: 0.6, open: 'squeal', stop: 'clank', shut: 'clang', slam: 2 };
const stone = { mat: 'stone', T: 8, acc: 0.44, open: 'grind', stop: 'knock', shut: 'slam', slam: 3 };
export const KINDS = {
  oak: { ...wood, name: 'framed oak, strap hinges, a barred grille' },
  batten: { ...wood, name: 'rough planks, ledged and braced' },
  panel: { ...wood, name: 'black panelled wood, bronze furniture' },
  studded: { ...wood, T: 7, acc: 0.58, name: 'iron-bound oak, studded' },
  iron: { ...metal, T: 6, acc: 0.5, name: 'riveted iron plate' },
  grille: { ...metal, T: 5, acc: 0.7, slam: 2, name: 'a barred iron gate' },
  bronze: { ...metal, T: 6, acc: 0.52, shut: 'slam', name: 'cast bronze, gone green' },
  glazed: { ...metal, acc: 0.66, slam: 2, name: 'an iron frame of leaded glass' },
  slab: { ...stone, name: 'a cut stone slab' },
  marble: { ...stone, T: 7, acc: 0.48, name: 'pale marble, bronze ring' },
  crypt: { ...stone, name: 'warm tomb stone, a cross cut in it' },
  gate: { ...wood, T: 8, acc: 0.44, slam: 3, name: 'one leaf of a town gate: iron-bound oak under a pointed head' },
  dread: { ...metal, T: 8, acc: 0.42, shut: 'slam', slam: 4, name: 'black iron and blood-red, the bell in gold: a lord waits behind it' },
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
// A generated doorway: the opening is 72 px high under its lintel (a man is 64: a door stands a head over him) and the
// leaf fills it; the arch's jamb stands 9 px into the room (tools/art/tiles.mjs doorSet, DOOR).
export const GEN = { D: 30, H: 72 }, JAMB = 9;

// The leaf of doorway d of room r, or null: { kind, hinge, top, H, D, T, side, dir }.
//   side: which end of the room the doorway is in (-1 west, 1 east); dir: which way the free edge swings (the
//   leaf comes to rest flat from hinge to hinge + dir * D). `hinge` is the face of the post the leaf hangs on, and
//   the leaf stays on the swing side of it shut, swinging and open, so the post and the lintel over it are never
//   covered. Every door is hinged on the wall at the back of its doorway and opens INTO the room, TOWARD the man
//   coming at it from inside: its free edge swings out at him and round, and it lies against the room's back wall.
//   There are no exceptions (a door never swings away from him into its passage). `frame` ('timber', 'hall', 'stone') has the game stand a post
//   and a head for the leaf to hang on where the room's own art has none.
export function leafOf(r, d) {
  if (!d || d.bare || d.leaf === false) return null;
  const side = d.x + d.w / 2 > (r.w * TILE) / 2 ? 1 : -1, bot = d.y + d.h, kind = kindOf(r, d), L = d.leaf;
  if (L) return { kind, hinge: L.hinge, top: L.top, H: bot - L.top, D: L.D || 30, T: KINDS[kind].T, side, dir: -side, frame: L.frame || null };
  if (!r.gen || NO_DOORS.has(r.theme)) return null;
  // the arch stands at the inner face of the end wall (src/areakit.js doorArch); the leaf hangs on the room-side face of its
  // jamb. A boss's arena is no exception: its portcullis drops in the doorway itself, behind the leaf (src/castle.js).
  const wall = side < 0 ? (r.inner ? r.inner[0] * TILE : TILE) : (r.inner ? r.inner[1] * TILE : (r.w - 1) * TILE);
  return { kind, hinge: wall - side * JAMB, top: bot - GEN.H, H: GEN.H, D: GEN.D, T: KINDS[kind].T, side, dir: -side, frame: null, arena: r.kind === 'boss' };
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
// A door opens onto the floor in front of it. A candle set where the leaf comes to rest is stood just clear of it, on
// the same floor, and a generated room's set piece there is left out (src/castle.js calls this for every room it builds, generated or laid out by hand; tools/check_doors.mjs
// reports whatever else stands in a door's way).
export function clearSwings(r) {
  for (const d of r.doors) { const l = leafOf(r, d); if (!l) continue;
    const bot = l.top + l.H, a = Math.min(l.hinge, l.hinge + l.dir * l.D), b = Math.max(l.hinge, l.hinge + l.dir * l.D), fy = Math.floor(bot / TILE);
    for (const e of r.ents) { if (e.type !== 'candle' || e.x <= a - 8 || e.x >= b + 8 || e.y <= l.top || e.y > bot + 4) continue;
      for (let k = 0; k < 4; k++) { const tx = Math.floor((l.hinge + l.dir * (l.D + 17 + k * TILE)) / TILE), x = tx * TILE + 8;
        if (r.at(tx, fy) === T.AIR || r.at(tx, fy - 1) !== T.AIR || r.ents.some((o) => o !== e && Math.abs(o.x - x) < 14 && Math.abs(o.y - e.y) < 40)) continue;
        e.x = x; break; } }
    // a set piece of a generated room (src/castle.js: an anvil, a briar, a clock's face) is not stood in a door's way either
    if (r.feats) r.feats = r.feats.filter((f) => !(/^feat/.test(f.k) && f.y === bot && f.x > a - 44 && f.x < b + 44)); }
}
export const leafKey = (l) => `${l.kind}_${l.D}x${l.H}`;   // its frames in the `door` atlas: <key>_face_<band>, <key>_edge_<band>

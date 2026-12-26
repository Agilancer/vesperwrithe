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
  road: { ...wood, T: 8, acc: 0.44, slam: 3, name: 'the castle door: black oak under iron, his seal on it' },
  hall: { ...wood, name: 'oak carved in linenfold, his seal in bronze' },
  library: { ...wood, name: 'walnut tracery over books, brass furniture' },
  lodge: { ...wood, name: 'a town door: warm boards, a leaded pane, a bell' },
  gate: { ...wood, T: 8, acc: 0.44, slam: 3, name: 'one leaf of a town gate: iron-bound oak under a pointed head' },
  cloister: { ...stone, T: 7, acc: 0.48, name: 'veined marble, a quatrefoil cut through it' },
  undercroft: { ...wood, T: 7, name: 'a cellar door of cask staves and hoops' },
  chapel: { ...wood, name: 'oak with two lancets of stained glass' },
  stacks: { ...wood, name: 'oxblood leather, nailed and buttoned, chained like the books' },
  lab: { ...metal, T: 6, acc: 0.52, name: 'sheet copper gone green, a porthole of bright liquor' },
  aqueduct: { ...metal, T: 7, acc: 0.46, slam: 3, name: 'a sluice door: riveted plate and a handwheel' },
  ossuary: { ...stone, name: 'a slab set with bones' },
  armoury: { ...metal, T: 7, acc: 0.5, name: 'steel plate, a shield on crossed halberds' },
  conservatory: { ...metal, acc: 0.66, name: 'green iron and garden glass, the ivy through it' },
  menagerie: { ...metal, T: 6, acc: 0.6, name: 'a cage door, one bar bent from inside' },
  mirrors: { ...metal, acc: 0.6, name: 'a cracked looking-glass in gilt' },
  foundry: { ...metal, T: 7, acc: 0.46, slam: 3, name: 'a furnace door, the fire behind its slits' },
  clock: { ...metal, T: 6, acc: 0.52, name: 'brass, its works showing' },
  observatory: { ...metal, T: 6, acc: 0.52, name: 'dark enamel set with silver stars' },
  ramparts: { ...wood, T: 7, acc: 0.58, name: 'weathered oak with an arrow slit' },
  oubliette: { ...metal, T: 6, acc: 0.46, name: 'a cell door: rust, a food hatch, a count of days' },
  keep: { ...wood, T: 7, acc: 0.5, slam: 3, name: 'black lacquer and gilding, his seal on it' },
  spire: { ...stone, T: 7, acc: 0.48, name: 'black glass, a seam of violet, his V in gold' },
  barbican: { ...wood, T: 8, acc: 0.52, slam: 3, name: 'a sally port: crossed oak under studs' },
  approach: { ...stone, name: 'night stone, his V cut in it' },
  chainmarket: { ...wood, name: 'shop boards, flaking paint, a chain and a lock' },
  cinder: { ...metal, T: 6, acc: 0.5, name: 'scorched plates patched over each other' },
  rookeries: { ...wood, name: 'whatever boards were found, a rope to pull' },
  barracks: { ...wood, T: 7, acc: 0.56, name: 'regimental paint in an iron frame' },
  boneyards: { ...stone, name: 'a mossy tomb slab, a sleeper cut in it' },
  wharf: { ...wood, T: 7, name: 'tarred strakes, a bullseye, barnacles' },
  tanners: { ...wood, name: 'a hide laced on poles' },
  magesrise: { ...wood, name: 'violet wood inlaid with a working circle' },
  dukesrow: { ...wood, name: 'a town house: glossy panels, a fanlight, a knocker' },
  gardens: { ...wood, name: 'garden green, a lattice over boards, a rose grown through it' },
  sunken: { ...metal, T: 7, acc: 0.46, name: 'a flood door: riveted copper gone green, a brass port, a wheel to turn' },
  mines: { ...wood, T: 7, name: 'an air door: pit boards, sacking nailed over the cracks, a weight on a cord to shut it' },
  carnival: { ...wood, T: 6, name: 'striped boards off a booth, a paybox window, a bell on a spring that says somebody has come' },
  inverted: { ...wood, T: 7, acc: 0.5, name: 'a hall door as the water shows it: its fanlight at its foot, its ring standing up' },
  dread: { ...metal, T: 8, acc: 0.42, shut: 'slam', slam: 4, name: 'black iron and blood red, his V in gold: a lord waits behind it' },
};

// Every land hangs its own door, by its own name; only the town's is called after the lodge it hangs in. A theme not named
// here hangs the hall's.
export const THEME = Object.fromEntries(Object.keys(KINDS).filter((k) => k !== 'gate' && k !== 'dread').map((k) => [k === 'lodge' ? 'bellmourn' : k, k]));
// The doorway a leaf stands in is the ROOM's (tools/art/doors/frames*.mjs), so a door between two lands stands in a different
// one on either side; only a lord's door brings its own.
export const FRAMES = { ...THEME, gate: 'gate', dread: 'dread' };
// How far in from the end wall a leaf hangs: past the jamb (the arch's own plan, tools/art/mason.mjs doorway); in the town, a bigger one.
export const STAND = { lodge: 30, gate: 30 };
const frameOf = (r, kind) => (kind === 'dread' || kind === 'gate' ? kind : FRAMES[r.theme] || THEME[r.theme] || 'hall');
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
//   There are no exceptions (a door never swings away from him into its passage). `frame`: the doorway it stands
//   in, laid by the game over the plain arch the room was baked with (null: the room lays its own stone, `r.ownArch`).
export function leafOf(r, d) {
  if (!d || d.bare || d.leaf === false) return null;
  const side = d.x + d.w / 2 > (r.w * TILE) / 2 ? 1 : -1, bot = d.y + d.h, kind = kindOf(r, d), L = d.leaf;
  if (L) return { kind, hinge: L.hinge, top: L.top, H: bot - L.top, D: L.D || 30, T: KINDS[kind].T, side, dir: -side, frame: frameOf(r, kind) };
  if (!r.gen || NO_DOORS.has(r.theme)) return null;
  // the arch stands at the inner face of the end wall (src/areakit.js doorArch); the leaf hangs on the room-side face of its
  // jamb. A boss's arena is no exception: its portcullis drops in the doorway itself, behind the leaf (src/castle.js).
  const wall = side < 0 ? (r.inner ? r.inner[0] * TILE : TILE) : (r.inner ? r.inner[1] * TILE : (r.w - 1) * TILE);
  return { kind, hinge: wall - side * JAMB, top: bot - GEN.H, H: GEN.H, D: GEN.D, T: KINDS[kind].T, side, dir: -side, frame: r.ownArch ? null : frameOf(r, kind), arena: r.kind === 'boss' };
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
  return THEME[th] || 'hall';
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
// How far up the crown of a doorway may be drawn: to the first ceiling over it, or the floor of a doorway standing over it (a
// thin ledge is no ceiling: the crown stands before it, as the arch the room was baked with does). Where that would leave
// a stub of a crown, its lintel stands alone.
const LINTEL = 9, STUB = 14;
export function headroom(r, l) {
  const tx = Math.floor((l.hinge - l.dir * 7) / TILE); let y = -1e6;
  for (let ty = Math.floor((l.top - 12) / TILE); ty >= Math.floor((l.top - 60) / TILE); ty--) if (r.at(tx, ty) === T.SOLID) { y = ty * TILE + TILE; break; }
  for (const d of r.doors) { const foot = d.y + d.h; if (Math.abs(d.x + d.w / 2 - l.hinge) < 60 && foot < l.top && foot > l.top - 60) y = Math.max(y, foot + 10); }
  return y > l.top - LINTEL - STUB ? Math.max(y, l.top - LINTEL) : y;
}
// The picture of the doorway a leaf hangs in (l.head: its headroom), out of the frames baked: the one with the low crown
// where the tall one would not go under the ceiling.
export function crownOf(l, frames) { const k = `frame_${l.frame}_${l.H}`, f = frames[k]; return f && l.head > l.top + l.H - f.oy && frames[k + '_low'] ? k + '_low' : k; }
// The px of a leaf (D x H, none(i): nothing there) that are the bars of a cage or a grille: daylight within 4 px on both sides of
// them. The game models them as rods (src/doors.js) and the bake paints the shut leaf to match (tools/art/door.mjs).
export function barsOf(D, H, none) {
  const open = (u, r) => u >= 0 && u < D && r >= 0 && r < H && none(r * D + u), near = (u, r, du, dr) => { for (let k = 1; k < 5; k++) if (open(u + du * k, r + dr * k)) return true; return false; }, out = [];
  for (let r = 0; r < H; r++) for (let u = 0; u < D; u++) if (!open(u, r) && ((near(u, r, 1, 0) && near(u, r, -1, 0)) || (near(u, r, 0, 1) && near(u, r, 0, -1)))) out.push(r * D + u);
  return out;
}
export const standOf = (frame) => STAND[frame] || TILE + JAMB;
export const leafKey = (l) => `${l.kind}_${l.D}x${l.H}`;   // its pictures in the `door` atlas (tools/art/door.mjs lists them)

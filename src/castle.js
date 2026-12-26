import { finishes } from './finishes.js';
// Castle Velscour beyond the library: eighteen areas laid out room by room on the map grid, from fixed seeds, so the
// same castle comes out on every machine and a save can name any room in it. One map cell is one screen: 40 x 25
// tiles (640 x 400 px, the world view's size), its floor on row 23. The layout (which rooms, where, joined to what) is made at load; a room's tiles are only laid out the first
// time something asks for them.
//
// Rooms join two ways. Side by side, through a doorway at the foot of the wall that he walks through (the door cut in
// main.js). One above the other, through a hatch: a gap in the ceiling of the lower room with a ladder of ledges under
// it, and a one-way trap in the floor of the upper room, crossed without a cut (main.js carries him over).
//
// Each area is entered through a vestibule that holds its gate: the thing that cannot be passed without the ability
// found in an earlier area (a low tunnel, a seal, a flooded trough, a chasm...). Everything else in the area hangs
// off the far side of the vestibule, so the gate truly bars the whole area.
import { Room, ROOMS, TILE, T, flightAt } from './rooms.js';
import { RELICS } from './state.js';
import { KINDS, kindsFor } from './foes/index.js';
import { BOSSES, SHAPES as ARENAS } from './bosses/index.js';
import { stairKit, unladder, throughHatches } from './stairs.js';   // stairs for the ways up, and a hand-built room's ladders rebuilt as stairs
import { placePortent } from './portent_sites.js';
import { placeProcession } from './foes/procession_roster.js';
import { placeVigil } from './foes/vigil_roster.js';
import { layGrid, encounter, bookRoom } from './encounters/index.js';   // who stands in each room, and what moves in it, written by hand
import { garrison } from './garrison.js';   // the standing garrison of a hand-built room, behind the foes its design names
import { applyScen } from './scenbook.js';   // which rooms spring what on him, laid over their areas' own
import { applyEdits } from './roomedits.js';   // the room editor's changes, laid over a room once it is built
import { fitGallery, hasGallery, plateHands } from './areas/galleries.js';
import { DESIGNED, PLANS } from './areas/index.js';   // areas whose rooms are laid out by hand (src/areas/<area>.js)
import { clearSwings } from './doorkinds.js';
import { plateKeeps } from './plates.js';   // the windows, roses and niches of a bay, which a stair keeps off

export const CW = 40, CH = 25, FL = CH - 2;   // tiles in one map cell; the row a storey's floor is on
const MID = CW / 2, HX = MID - 3;           // the middle column of a cell; where a hatch is cut by default (six wide)
export const rng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// a shuffle that comes out the same on every engine (a sort with a random comparator does not: the browsers and node each
// laid the font, wayring and secret rooms out differently, so the checker walked a castle nobody played)
export const shuffled = (list, R) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
export const DX = { E: 1, W: -1, N: 0, S: 0 }, DY = { E: 0, W: 0, N: -1, S: 1 }, OPP = { E: 'W', W: 'E', N: 'S', S: 'N' };

// What each relic does, and what its gate looks like (the vestibule of the area it opens).
export const ABILITIES = {
  slide: { name: 'The Low Road', text: 'DOWN AND DODGE: SLIDE UNDER LOW WAYS.' },
  raven: { name: 'The Raven Step', text: 'JUMP AGAIN IN THE AIR.' },
  sigil: { name: 'Black Iron Sigil', text: 'THE BLACK IRON SEALS OPEN TO YOU.' },
  glass: { name: 'Reading Glass', text: 'FALSE WALLS SHOW FOR WHAT THEY ARE.' },
  mist: { name: 'Mist Form', text: 'YOU PASS THROUGH GRATES AS MIST.' },
  tide: { name: 'Tidebreath', text: 'WALK AND BREATHE UNDER WATER. JUMP TO SWIM.' },
  dive: { name: 'Grave Dive', text: 'DOWN AND STRIKE IN THE AIR: PLUNGE. CRACKED FLOORS BREAK.' },
  kick: { name: 'Wall Kick', text: 'JUMP OFF A WALL YOU ARE PRESSED TO.' },
  grapple: { name: 'Briar Grapple', text: 'UP IN THE AIR UNDER A RING: HAUL AND FLING.' },
  wolf: { name: "Wolf's Stride", text: 'RUN ON AND YOU RUN LIKE THE WOLF.' },
  shade: { name: 'Shade Step', text: 'DODGE THROUGH SPIRIT GATES.' },
  ward: { name: 'Ember Ward', text: 'WADE THROUGH MOLTEN METAL UNHARMED.' },
  leap: { name: 'Spire Leap', text: 'DOWN, THEN UP AND JUMP: A GREAT LEAP.' },
  wing: { name: 'Bat Wing', text: 'JUMP AGAIN AND AGAIN IN THE AIR: FLY.' },
  gaolkey: { name: "The Gaoler's Key", text: 'IT OPENS THE GATE OF THE OUBLIETTE.' },
  lantern: { name: 'Soul Lantern', text: 'IT LIGHTS THE DARK AND PARTS THE BLACK VEIL.' },
  life: { name: 'Life Vessel', text: 'YOUR LIFE GROWS.' },
  mana: { name: 'Mana Vessel', text: 'YOUR MANA GROWS.' },
};
// What each locked thing says, and which flag opens it.
export const GATES = {
  seal: { needs: 'sigil', text: 'A SEAL OF BLACK IRON BARS THE WAY.' },
  grate: { needs: 'mist', text: 'IRON BARS. NOTHING SOLID PASSES.' },
  fake: { needs: 'glass', text: '' },
  spirit: { needs: 'shade', text: 'A WALL OF COLD LIGHT. IT GIVES ONLY TO A DODGE... IF YOU WERE A SHADE.' },
  dark: { needs: 'lantern', text: 'A VEIL OF BLACK. YOU DARE NOT GO ON WITHOUT A LIGHT.' },
  gaol: { needs: 'gaolkey', text: 'THE OUBLIETTE GATE. IT WANTS ITS KEY.' },
  keep: { needs: 'keepboss', text: 'THE THRONE DOOR WILL NOT OPEN WHILE THE SENESCHAL STANDS.' },
  portc: { needs: null, text: '' },
};

// The areas. box = where on the map grid the area grows; from = the area whose rooms hold its vestibule; gate = what
// the vestibule holds; gives = the relic found in it; spot = where that relic lies: past the boss (the default), or
// 'mid', off a room partway in (the boss then guards a vessel). The castle is not a corridor: each relic opens two or
// three ways at once, most of them back in areas already walked (the Grave Dive breaks floors in the Long Library and
// the Laboratory, the Spire Leap clears the vault of the Long Library and the Menagerie, the Gaoler's Key opens the
// Oubliette from the Ossuary, the Undercroft and the Chapel), and the passages below join neighbours a second way.
// The order he can find them in is worked out below (SPHERES) and checked room by room by tools/check_castle.mjs.
export const AREAS = [
  { k: 3, id: 'cloister', name: 'Marble Cloister', box: [13, -3, 10, 7], gate: 'none', gives: 'slide', spot: 'mid', boss: 'The Marble Warden' },
  { k: 4, id: 'undercroft', name: 'The Undercroft', box: [13, 4, 10, 7], from: ['cloister'], gate: 'slide', gives: 'dive', boss: 'The Larder Butcher' },
  { k: 5, id: 'chapel', name: 'Royal Chapel', box: [23, -3, 10, 7], from: ['cloister'], gate: 'raven', gives: 'sigil', boss: 'The Hollow Abbess' },
  { k: 6, id: 'stacks', name: 'The Long Library', box: [33, -3, 10, 7], from: ['chapel'], gate: 'seal', gives: 'glass', spot: 'mid', boss: 'The Last Archivist' },
  { k: 7, id: 'lab', name: "Alchemist's Laboratory", box: [43, -3, 10, 7], from: ['stacks'], gate: 'fake', gives: 'mist', boss: 'The Homunculus Choir' },
  { k: 8, id: 'aqueduct', name: 'Drowned Aqueduct', box: [43, 4, 10, 7], from: ['lab'], gate: 'grate', gives: 'tide', boss: 'The Sluice Leviathan' },
  { k: 9, id: 'ossuary', name: 'Ossuary Catacombs', box: [33, 4, 10, 7], from: ['stacks'], gate: 'dive', gives: 'life', boss: 'The Bone Colossus' },
  { k: 10, id: 'armoury', name: 'The Armoury', box: [53, -3, 10, 7], from: ['lab'], gate: 'dive', gives: 'kick', spot: 'mid', boss: 'The Twin Castellans' },
  { k: 11, id: 'conservatory', name: 'Thorn Conservatory', box: [53, -10, 10, 7], from: ['armoury'], gate: 'kick', gives: 'grapple', spot: 'mid', boss: 'Mother Nettle' },
  { k: 12, id: 'menagerie', name: 'The Menagerie', box: [63, -3, 10, 7], from: ['armoury'], gate: 'grapple', gives: 'wolf', boss: 'The Chimera' },
  { k: 13, id: 'mirrors', name: 'Gallery of Mirrors', box: [63, 4, 10, 7], from: ['menagerie'], gate: 'wolf', gives: 'shade', boss: 'The Reflection' },
  { k: 14, id: 'foundry', name: 'The Foundry', box: [53, 4, 10, 7], from: ['aqueduct'], gate: 'tide', gives: 'ward', boss: 'The Forge Tyrant' },
  { k: 15, id: 'clock', name: 'Clockwork Tower', box: [43, -10, 10, 7], from: ['conservatory'], gate: 'ward', gives: 'leap', spot: 'mid', boss: 'The Pendulum Knight' },
  { k: 16, id: 'observatory', name: 'Frozen Observatory', box: [33, -10, 10, 7], from: ['stacks'], gate: 'leap', gives: 'wing', boss: 'The Starless Seer' },
  { k: 17, id: 'ramparts', name: 'Outer Ramparts', box: [63, -10, 10, 7], from: ['menagerie'], gate: 'leap', gives: 'gaolkey', boss: 'The Rampart Wyvern' },
  { k: 18, id: 'oubliette', name: 'The Oubliette', box: [23, 4, 10, 7], from: ['ossuary'], gate: 'gaol', gives: 'lantern', boss: 'The Gaoler' },
  { k: 19, id: 'keep', name: 'The Castle Keep', box: [13, -10, 10, 7], from: ['cloister'], gate: 'dark', gives: 'keepboss', boss: 'The Black Seneschal' },
  { k: 20, id: 'spire', name: 'The Throne Spire', box: [23, -10, 10, 7], from: ['keep'], gate: 'keep', gives: null, boss: 'Velscour, the Dark Lord' },
];
// Second ways between neighbouring areas: a short passage with a gate in it, walked from either side. Some are another
// road into an area (the Gallery of Mirrors from the Foundry, the Outer Ramparts from the Conservatory); the rest are
// ways home that a later relic opens.
export const PASSAGES = [
  ['ossuary', 'aqueduct', 'grate'], ['foundry', 'mirrors', 'seal'], ['armoury', 'foundry', 'spirit'], ['lab', 'clock', 'spirit'],
  ['conservatory', 'ramparts', 'spirit'], ['clock', 'observatory', 'fake'], ['undercroft', 'oubliette', 'gaol'], ['chapel', 'oubliette', 'gaol'],
];
// what opens each kind of gate (a list: any one of them)
export const NEEDS = { none: [], slide: ['slide'], raven: ['raven'], seal: ['sigil'], fake: ['glass'], grate: ['mist'], tide: ['tide'], dive: ['dive', 'ph_break'], kick: ['kick'], grapple: ['grapple'], wolf: ['wolf'], spirit: ['shade'], ward: ['ward'], leap: ['leap'], wing: ['wing'], gaol: ['gaolkey'], dark: ['lantern'], keep: ['keepboss'], high: ['leap', 'wing'] };
export const AREA = Object.fromEntries(AREAS.map((a) => [a.id, a]));
// Every place a room can belong to: the castle's areas, and the lands on the way to it (Bellmourn, the woods, the City
// State of Phobos), which add theirs with addPlace(). order: where it comes on the journey (the warp list goes by it);
// lv: the level of what lives there. The castle comes after Phobos, so its first area is level CASTLE_LV.
export const CASTLE_LV = 6;
for (const A of AREAS) Object.assign(A, { order: 100 + A.k, lv: A.k - 3 + CASTLE_LV });
export function addPlace(o) { AREA[o.id] = { k: 0, lv: 0, order: 0, ...o }; return AREA[o.id]; }
// the level of what lives in a room: its own (the road's, the hall's), else its place's
export const roomLv = (r) => r.lv ?? (r.area && AREA[r.area] ? AREA[r.area].lv : 0);
Object.assign(RELICS, ABILITIES);
// barrier gates fit in a doorway; the rest are built into the vestibule
const DOORWAY = { seal: 1, grate: 1, fake: 1, spirit: 1, dark: 1, gaol: 1, keep: 1 };
// the vestibule's shape for each gate: H = a hall 2 or 3 cells long with the gate across its middle;
// V2 = two cells high, cracked floor between; V3 = a smooth shaft three cells high
const VEST = { kick: [1, 3], dive: [1, 2], wolf: [3, 1], wing: [3, 1] };
// secret rooms off an area: a door with a barrier that a relic from further on opens (or a ledge too high for
// anything but the Spire Leap or the Bat Wing), and something worth having behind it
const SECRET_GATES = ['slide', 'seal', 'fake', 'grate', 'spirit', 'dark', 'gaol', 'high', 'high'];

// ---------------------------------------------------------------- rooms made from the plan
export class CastleRoom extends Room {
  constructor(id, area, x, y, cw, ch, kind) {
    super(id, area.name, cw * CW, ch * CH, { lazy: true, theme: area.id, music: 'hall', area: area.id, mapX: x, mapY: y, mapW: cw, mapH: ch, dark: area.id === 'oubliette' });
    Object.assign(this, { cw, ch, kind, links: [], built: false, gen: true });
  }
  at(x, y) { if (!this.built) this.build(); return x < 0 || x >= this.w ? T.SOLID : y < 0 || y >= this.h ? this.past ? this.past.get(y * 4096 + x) || T.AIR : T.AIR : this.g[y * this.w + x]; }
  get start() { const d = this.links.find((l) => l.dir === 'E' || l.dir === 'W'); const j = d ? d.j : this.ch - 1; return [(d && d.dir === 'E' ? this.w - 3 : 3) * TILE, (j * CH + (d ? d.f : FL)) * TILE]; }
  build() { this.built = true; this.g = new Uint8Array(this.w * this.h).fill(T.SOLID); this.bm = new Uint8Array(this.w * this.h); ((AREA[this.area] && AREA[this.area].build) || DESIGNED[this.area] || buildRoom)(this); applyScen(this); layGrid(this); fitGallery(this); unladder(this); throughHatches(this); clearSwings(this); if (!encounter(this)) garrison(this); placePortent(this); placeVigil(this); placeProcession(this); applyEdits(this); }   // a land of its own (src/phobos.js...) may lay out its rooms its own way; candles are stood clear of the doors (src/doorkinds.js); then what the room editor changed (src/roomedits.js)
}

// the map grid: which room holds each cell (shared by every land, so none overlaps another)
export const occ = new Map(), K = (x, y) => x + ',' + y;
for (const [id, x, y, w, h] of [['road', 0, 1, 6, 1], ['hall', 6, 0, 4, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) occ.set(K(x + i, y + j), id);
for (const id of ['road', 'hall', 'library']) bookRoom(ROOMS[id]);
export const cellsOf = (r) => { const c = []; for (let j = 0; j < r.ch; j++) for (let i = 0; i < r.cw; i++) c.push([r.mapX + i, r.mapY + j]); return c; };
export const fits = (x, y, w, h, ok) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (occ.has(K(x + i, y + j)) || !ok(x + i, y + j)) return false; return true; };
let serial = 0;
export function place(A, x, y, cw, ch, kind) {
  const r = new CastleRoom(A.id + '_' + (serial++).toString(36), A, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(K(cx, cy), r.id);
  ROOMS[r.id] = r; A.rooms.push(r); return r;
}
const hasLink = (r, i, j, dir) => r.links.some((l) => l.i === i && l.j === j && l.dir === dir);
// join cell (ax, ay) of a to the neighbouring cell of b. o: fa / fb = floor rows of the doorway on each side, hx = hatch column, gate
export function link(a, ax, ay, b, bx, by, o = {}) {
  const dir = bx > ax ? 'E' : bx < ax ? 'W' : by > ay ? 'S' : 'N';
  a.links.push({ dir, i: ax - a.mapX, j: ay - a.mapY, to: b.id, ti: bx - b.mapX, tj: by - b.mapY, f: o.fa ?? FL, tf: o.fb ?? FL, hx: o.hx ?? HX, gate: o.gateA });
  b.links.push({ dir: OPP[dir], i: bx - b.mapX, j: by - b.mapY, to: a.id, ti: ax - a.mapX, tj: ay - a.mapY, f: o.fb ?? FL, tf: o.fa ?? FL, hx: o.hx ?? HX, gate: o.gateB });
}
// A hand's change to the plan, made by a designed area once the plan has grown (its `plan` in src/areas/): the way
// between rooms a and b gets its own floor row on each side (fa in a, fb in b: a door may stand at any height) or its
// hatch its own column (hx); `n` picks one of several ways between the same two rooms.
export function relink(a, b, o = {}) {
  const A = ROOMS[a], B = ROOMS[b], la = A.links.filter((l) => l.to === b)[o.n || 0], lb = la && B.links.find((l) => l.to === a && l.i === la.ti && l.j === la.tj && l.dir === OPP[la.dir]);
  if (!la || !lb) throw new Error(`no way between ${a} and ${b}`);
  if (o.fa != null) { la.f = o.fa; lb.tf = o.fa; } if (o.fb != null) { lb.f = o.fb; la.tf = o.fb; } if (o.hx != null) { la.hx = o.hx; lb.hx = o.hx; }
}
// a new way between two rooms that touch on the map (a loop, a short cut): cells are map cells, as for link()
// o.drop: a way only ever fallen through (no way up is built under it); o.more: a second way between the same two cells
export function join(a, ax, ay, b, bx, by, o = {}) {
  const A = ROOMS[a], B = ROOMS[b]; if (!o.more && A.links.some((l) => l.to === b && l.i === ax - A.mapX && l.j === ay - A.mapY)) return;
  link(A, ax, ay, B, bx, by, o); if (o.drop) { A.links[A.links.length - 1].drop = true; B.links[B.links.length - 1].drop = true; }
  if (o.bare) A.links[A.links.length - 1].bare = B.links[B.links.length - 1].bare = true;   // open air: no leaf on either side
  if (o.apartA) A.links[A.links.length - 1].apart = true; if (o.apartB) B.links[B.links.length - 1].apart = true;   // a way into a part of the room that is not joined to the rest of it (a battlement seen from the yard)
}
// a cell of room r that may take a new link in direction dir
export function canLink(r, i, j, dir) {
  if (r.fixed || hasLink(r, i, j, dir)) return false;
  if (r.kind !== 'room') return r.exits ? r.exits.some((e) => e.i === i && e.j === j && e.dir === dir) : false;
  if ((dir === 'N' || dir === 'S') && r.links.some((l) => l.i === i && l.j === j && (l.dir === 'N' || l.dir === 'S'))) return false;   // one hatch to a cell
  return true;
}

const SHAPES = [[2, 1, 3], [3, 1, 3], [4, 1, 2], [5, 1, 1], [1, 1, 2], [1, 2, 2], [1, 3, 2], [1, 4, 1], [2, 2, 2], [3, 2, 1]];
const SW = SHAPES.reduce((s, x) => s + x[2], 0);
const pickShape = (R) => { let v = R() * SW; for (const s of SHAPES) if ((v -= s[2]) < 0) return s; return SHAPES[0]; };

export function grow(A, R) {
  const [bx, by, bw, bh] = A.box, inBox = (x, y) => x >= bx && y >= by && x < bx + bw && y < by + bh;
  let cells = A.rooms.reduce((s, r) => s + r.cw * r.ch, 0);
  for (let tries = 0; tries < 9000 && cells < A.target; tries++) {
    const src = A.rooms[Math.floor(R() * A.rooms.length)]; if (src.kind !== 'room' && !src.exits) continue;
    const i = Math.floor(R() * src.cw), j = Math.floor(R() * src.ch), dir = 'EWNS'[Math.floor(R() * 4)];
    if (!canLink(src, i, j, dir)) continue;
    const nx = src.mapX + i + DX[dir], ny = src.mapY + j + DY[dir]; if (!inBox(nx, ny) || occ.has(K(nx, ny))) continue;
    let [w, h] = pickShape(R); if ((dir === 'N' || dir === 'S') && h === 1 && w > 2 && R() < 0.5) [w, h] = [1, 2];
    const opts = []; for (let oy = 0; oy < h; oy++) for (let ox = 0; ox < w; ox++) if (fits(nx - ox, ny - oy, w, h, inBox)) opts.push([nx - ox, ny - oy]);
    if (!opts.length) continue;
    const [x, y] = opts[Math.floor(R() * opts.length)], r = place(A, x, y, w, h, 'room');
    link(src, src.mapX + i, src.mapY + j, r, nx, ny); cells += w * h;
  }
  A.cells = cells;
}

// breadth-first distance (in rooms) from the vestibule, inside one area
export function depths(A) { const d = new Map([[A.vest.id, 0]]), q = [A.vest]; while (q.length) { const r = q.shift(); for (const l of r.links) { const t = ROOMS[l.to]; if (t.area === A.id && !d.has(t.id)) { d.set(t.id, d.get(r.id) + 1); q.push(t); } } } return d; }

// the vestibule: find a room of an earlier area with a free cell beside it from which the gate's shape fits into the new area
function attachVestibule(A, R) {
  const [bx, by, bw, bh] = A.box, inBox = (x, y) => x >= bx && y >= by && x < bx + bw && y < by + bh, near = (x, y) => x >= bx - 2 && y >= by - 2 && x < bx + bw + 2 && y < by + bh + 2;
  const [vw, vh] = VEST[A.gate] || [2, 1], cands = [];
  const parents = AREAS.filter((P) => (A.from || []).includes(P.id)).flatMap((P) => P.rooms.filter((r) => r.kind === 'room'));
  for (const P of parents) for (const [cx, cy] of cellsOf(P)) for (const dir of 'EWNS') {
    const i = cx - P.mapX, j = cy - P.mapY; if (!canLink(P, i, j, dir)) continue;
    const ex = cx + DX[dir], ey = cy + DY[dir]; if (occ.has(K(ex, ey))) continue;
    const vertical = dir === 'N' || dir === 'S';
    if (vh > 1 && vertical) continue;                           // the tall vestibules are entered through a side door
    if (dir === 'N' && (A.gate === 'tide' || A.gate === 'ward')) continue;   // nor is a flooded trough entered from under it
    for (const ext of vertical ? [1, -1] : [DX[dir]]) {         // which way the hall runs from its entry cell
      let x0, y0, entryI, entryJ, farI, farJ;
      if (vh > 1) { x0 = ex; y0 = A.gate === 'kick' ? ey - 2 : ey; entryI = 0; entryJ = A.gate === 'kick' ? 2 : 0; farI = 0; farJ = A.gate === 'kick' ? 0 : 1; }
      else { x0 = ext > 0 ? ex : ex - vw + 1; y0 = ey; entryI = ext > 0 ? 0 : vw - 1; entryJ = 0; farI = ext > 0 ? vw - 1 : 0; farJ = 0; }
      if (!fits(x0, y0, vw, vh, near)) continue;
      // where the area goes on from: through the far wall (or, for the leap, up through the vault)
      const outs = vh > 1 ? ['E', 'W'] : A.gate === 'leap' ? ['N'] : [ext > 0 ? 'E' : 'W'];
      for (const od of outs) {
        const ox = x0 + farI + DX[od], oy = y0 + farJ + DY[od];
        if (occ.has(K(ox, oy)) || !inBox(ox, oy)) continue;
        let score = 0; for (let jj = 0; jj < vh; jj++) for (let ii = 0; ii < vw; ii++) if (inBox(x0 + ii, y0 + jj)) score += 4;
        score -= Math.hypot(ox - (bx + bw / 2), oy - (by + bh / 2)) * 0.6; score += R() * 2;
        cands.push({ score, P, cx, cy, dir, x0, y0, entryI, entryJ, farI, farJ, od, ext });
      }
    }
  }
  if (!cands.length) throw new Error('no room for the vestibule of ' + A.id);
  cands.sort((a, b) => b.score - a.score); const c = cands[0];
  const v = place(A, c.x0, c.y0, vw, vh, 'vest'); v.gate = A.gate; A.vestFrom = c.P.area;
  v.flip = vh === 1 ? (c.dir === 'W' || ((c.dir === 'N' || c.dir === 'S') && c.ext < 0)) : c.dir === 'W';   // mirrored: entered from the east
  // a trough's ends, and the Spire Leap's floor, stand raised: the leap's hatch is fifteen rows over it (the leap clears
  // seventeen, the Raven Step eight)
  const lowF = A.gate === 'tide' ? FL - 6 : A.gate === 'ward' ? FL - 3 : A.gate === 'leap' ? FL - 8 : FL, hx = A.gate === 'tide' || A.gate === 'ward' ? (v.flip ? CW - 10 : 4) : HX;
  link(c.P, c.cx, c.cy, v, c.x0 + c.entryI, c.y0 + c.entryJ, { fb: lowF, hx });
  v.exits = [{ i: c.farI, j: c.farJ, dir: c.od }];
  if (A.gate === 'leap') v.exits[0].hx = v.flip ? CW - 9 : 3;
  v.exitF = lowF; A.vest = v;
  // the first room past the gate, so the area always opens out from the far side
  const ox = c.x0 + c.farI + DX[c.od], oy = c.y0 + c.farJ + DY[c.od];
  const first = place(A, ox, oy, 1, 1, 'room');
  link(v, c.x0 + c.farI, c.y0 + c.farJ, first, ox, oy, { fa: lowF, hx: v.exits[0].hx });
  return v;
}

// a small room off cell (cx, cy) of r, joined by a side door; returns it, or null when there is no space
export function annex(A, r, kind, ok, R) {
  const opts = [];
  for (const [cx, cy] of cellsOf(r)) for (const dir of 'EW') { const i = cx - r.mapX, j = cy - r.mapY, nx = cx + DX[dir]; if (!canLink(r, i, j, dir) || occ.has(K(nx, cy)) || !ok(nx, cy)) continue; opts.push([cx, cy, nx, dir]); }
  if (!opts.length) return null;
  const [cx, cy, nx, dir] = opts[Math.floor(R() * opts.length)], s = place(A, nx, cy, 1, 1, kind);
  link(r, cx, cy, s, nx, cy); s.side = OPP[dir]; return s;
}
export function bossRooms(A, R) {
  const D = depths(A), [bx, by, bw, bh] = A.box, ok = (x, y) => x >= bx - 3 && y >= by - 3 && x < bx + bw + 3 && y < by + bh + 3;
  const rooms = A.rooms.filter((r) => r.kind === 'room').sort((a, b) => (D.get(b.id) || 0) - (D.get(a.id) || 0));
  for (const r of rooms) for (const [cx, cy] of cellsOf(r)) for (const dir of 'EW') {
    const i = cx - r.mapX, j = cy - r.mapY, d = DX[dir]; if (!canLink(r, i, j, dir)) continue;
    const [aw, ah] = ARENAS[A.id] || [2, 1], ax = d > 0 ? cx + 1 : cx - aw, ay = cy - ah + 1, relX = d > 0 ? cx + aw + 1 : cx - aw - 1;
    if (!A.boss) { if (occ.has(K(cx + d, cy)) || !ok(cx + d, cy)) continue; const rel = place(A, cx + d, cy, 1, 1, 'relic'); link(r, cx, cy, rel, cx + d, cy); rel.side = OPP[dir]; rel.gives = A.gives; A.relic = rel; return; }
    if (!fits(ax, ay, aw, ah, ok) || occ.has(K(relX, cy)) || !ok(relX, cy)) continue;
    const arena = place(A, ax, ay, aw, ah, 'boss'); link(r, cx, cy, arena, cx + d, cy);   // both doors in the arena's bottom storey
    const rel = place(A, relX, cy, 1, 1, 'relic'); link(arena, relX - d, cy, rel, relX, cy); rel.side = OPP[dir]; rel.gives = A.gives;
    A.arena = arena; A.relic = rel; A.approach = r; return;
  }
  throw new Error('no room for the boss of ' + A.id);
}

// A passage between two neighbouring areas: a short hall (two cells; three for a pit) with the gate across it, one end
// joined to a room of each. Its ends take side doors where they can, else a hatch above or below.
function passageBetween(A, B, g, R) {
  const pit = g === 'wolf' || g === 'wing', cands = [];
  for (const wide of pit ? [3] : [2, 3, 4, 5]) {
  const room = (x, y, P) => { const t = ROOMS[occ.get(K(x, y))]; return t && t.gen && t.area === P.id && t.kind === 'room' && !t.fixed ? t : null; };
  const x0 = Math.min(A.box[0], B.box[0]) - 2, y0 = Math.min(A.box[1], B.box[1]) - 2, x1 = Math.max(A.box[0] + A.box[2], B.box[0] + B.box[2]) + 2, y1 = Math.max(A.box[1] + A.box[3], B.box[1] + B.box[3]) + 2;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    let free = true; for (let i = 0; i < wide; i++) if (occ.has(K(x + i, y))) free = false; if (!free) continue;
    const ends = [[[x - 1, y, 'W'], [x, y - 1, 'N'], [x, y + 1, 'S']], [[x + wide, y, 'E'], [x + wide - 1, y - 1, 'N'], [x + wide - 1, y + 1, 'S']]];
    for (const [P, Q] of [[A, B], [B, A]]) for (const [ax, ay, ad] of ends[0]) for (const [bx, by, bd] of ends[1]) {
      if ((wide > 2 || g === 'tide' || g === 'ward' || g === 'grapple') && (ad !== 'W' || bd !== 'E')) continue;   // a pit or a trough runs the whole floor: side doors only
      const ra = room(ax, ay, P), rb = room(bx, by, Q); if (!ra || !rb) continue;
      if (!canLink(ra, ax - ra.mapX, ay - ra.mapY, OPP[ad]) || !canLink(rb, bx - rb.mapX, by - rb.mapY, OPP[bd])) continue;
      cands.push({ score: (ad === 'W' ? 2 : 0) + (bd === 'E' ? 2 : 0) - wide + R(), x, y, wide, P, ra, ax, ay, rb, bx, by });
    }
  }
  }
  if (!cands.length) return null;
  cands.sort((a, b) => b.score - a.score); const c = cands[0];
  const v = place(c.P, c.x, c.y, c.wide, 1, 'vest'); v.gate = g; v.pass = [A.id, B.id];
  link(v, c.x, c.y, c.ra, c.ax, c.ay); link(v, c.x + c.wide - 1, c.y, c.rb, c.bx, c.by);
  return v;
}

// The order the castle can be won in: in sphere 0 he holds the Raven Step (the hall's) and walks into every area he can
// reach; whatever relics those areas hold are his in sphere 1, and so on. SPHERES.area[id] / SPHERES.abil[id].
export const SPHERES = { area: {}, abil: {} };
function solve(passes) {
  const way = Object.fromEntries(AREAS.map((A) => [A.id, [[A.vestFrom || 'hall', A.gate]]]));
  for (const v of passes) { way[v.pass[0]].push([v.pass[1], v.gate]); way[v.pass[1]].push([v.pass[0], v.gate]); }
  const area = { hall: 0 }, abil = { raven: 0 }, ok = (g) => !NEEDS[g].length || NEEDS[g].some((n) => n in abil);
  for (let s = 0; s < 40; s++) {
    for (let grew = true; grew;) { grew = false; for (const A of AREAS) if (!(A.id in area) && way[A.id].some(([f, g]) => f in area && ok(g))) { area[A.id] = s; grew = true; } }
    const got = AREAS.filter((A) => A.id in area && A.gives && !(A.gives in abil)); if (!got.length) break;
    for (const A of got) abil[A.gives] = s + 1;
  }
  delete area.hall; Object.assign(SPHERES, { area, abil });
}
const sphereOf = (g) => Math.min(...NEEDS[g].map((n) => SPHERES.abil[n] ?? 99));

// ---------------------------------------------------------------- the whole castle
const ITEMS = ['life', 'life', 'mana'];
function layout() {
  for (const A of AREAS) { A.rooms = []; A.target = 43; }
  const lib = ROOMS.library, hall = ROOMS.hall;
  // The hall's gallery opens east onto the cloister walk, and that onto the Marble Cloister; a passage below joins the
  // cloister to the sealed door at the east end of the hall's ground floor (the Black Iron Sigil opens it, from the
  // hall side). The Library is far from here, deep in the Long Library (placed last, below).
  const C3 = AREA.cloister, R3 = rng(1003);
  const walk = place(C3, 10, 0, 3, 1, 'room');
  walk.links.push({ dir: 'W', i: 0, j: 0, to: 'hall', ti: 3, tj: 0, f: FL, tf: 18, hx: HX });
  Object.assign(hall.doors.find((d) => d.to === 'library'), { to: walk.id, tx: 24, ty: FL * TILE });
  const v = place(C3, 13, 0, 2, 1, 'vest'); v.gate = 'none'; C3.vest = v;
  v.exits = [{ i: 1, j: 0, dir: 'E' }, { i: 1, j: 0, dir: 'N' }];
  link(walk, 12, 0, v, 13, 0); walk.fixed = true;
  const passage = place(C3, 10, 1, 3, 1, 'room'); passage.fixed = true;
  passage.links.push({ dir: 'W', i: 0, j: 0, to: 'hall', ti: 3, tj: 1, f: FL, tf: 27, hx: HX });
  Object.assign(hall.doors.find((d) => d.x === 111 * TILE && d.y === 22 * TILE), { to: passage.id, tx: TILE + 8, ty: FL * TILE });
  passage.fixed = false; const under = place(C3, 13, 1, 2, 1, 'room'); link(passage, 12, 1, under, 13, 1); passage.fixed = true;
  link(v, 13, 0, under, 13, 1);
  C3.rooms.splice(C3.rooms.indexOf(walk), 1); grow(C3, R3); bossRooms(C3, R3); C3.rooms.unshift(walk);   // the walk takes no part in the growing
  for (const A of AREAS.slice(1)) { const R = rng(1000 + A.k); attachVestibule(A, R); grow(A, R); bossRooms(A, R); if (A.id === 'stacks') placeLibrary(); }
  const RP = rng(4004), passes = [];
  for (const [a, b, g] of PASSAGES) { const v = passageBetween(AREA[a], AREA[b], g, RP); if (v) passes.push(v); else console.warn('no passage between ' + a + ' and ' + b); }
  solve(passes);
  // a relic found partway in, off a room about halfway to the boss; the boss then keeps a vessel
  let vessel = 0;
  for (const A of AREAS) if (A.spot === 'mid' && A.relic) {
    const R = rng(5000 + A.k), D = depths(A), deep = Math.max(...A.rooms.map((r) => D.get(r.id) || 0)), [bx, by, bw, bh] = A.box, inBox = (x, y) => x >= bx && y >= by && x < bx + bw && y < by + bh;
    const mids = shuffled(A.rooms.filter((r) => r.kind === 'room' && !r.fixed && (D.get(r.id) ?? 0) >= Math.floor(deep * 0.35) && (D.get(r.id) ?? 0) <= Math.ceil(deep * 0.65)), R);
    for (const r of mids) { const m = annex(A, r, 'relic', inBox, R); if (m) { m.gives = A.gives; A.relic.gives = vessel++ % 2 ? 'mana' : 'life'; A.midRelic = m; break; } }
  }
  // loops inside each area, a warp room near each vestibule, and secrets behind later gates
  for (const A of AREAS) {
    const R = rng(2000 + A.k), [bx, by, bw, bh] = A.box, inBox = (x, y) => x >= bx && y >= by && x < bx + bw && y < by + bh;
    for (const r of A.rooms) if (r.kind === 'room' && !r.fixed) for (const [cx, cy] of cellsOf(r)) for (const dir of 'EWNS') {
      const t = ROOMS[occ.get(K(cx + DX[dir], cy + DY[dir]))]; if (!t || t === r || t.area !== A.id || t.kind !== 'room' || t.fixed) continue;
      if (r.links.some((l) => l.to === t.id) || R() > 0.16) continue;
      const i = cx - r.mapX, j = cy - r.mapY, ti = cx + DX[dir] - t.mapX, tj = cy + DY[dir] - t.mapY;
      if (!canLink(r, i, j, dir) || !canLink(t, ti, tj, OPP[dir])) continue;
      link(r, cx, cy, t, cx + DX[dir], cy + DY[dir]);
    }
    // single-screen rooms off the way: a warp stone near the way in and another deep in; a place to rest near the way
    // in, one midway, and one on the way to the boss
    const D = depths(A), deep = Math.max(...A.rooms.map((r) => D.get(r.id) || 0)), at = (lo, hi) => shuffled(A.rooms.filter((r) => r.kind === 'room' && (D.get(r.id) ?? 99) >= lo && (D.get(r.id) ?? 99) <= hi), R);
    const one = (kind, list) => { for (const r of list) { const w = annex(A, r, kind, inBox, R); if (w) return w; } return null; };
    A.warp = one('warp', at(0, 3)); one('warp', at(Math.ceil(deep * 0.55), deep));
    one('save', at(0, 2)); one('save', at(Math.floor(deep * 0.35), Math.ceil(deep * 0.6)));
    if (A.approach) { const n = A.approach, w = annex(A, n, 'save', (x, y) => inBox(x, y) || (x >= bx - 3 && y >= by - 3 && x < bx + bw + 3 && y < by + bh + 3), R); if (!w) one('save', at(Math.ceil(deep * 0.7), deep)); }
    // secrets: each behind a gate that a relic from a later sphere opens, so they are found on the way back
    const here = SPHERES.area[A.id] ?? 0, later0 = SECRET_GATES.filter((g) => sphereOf(g) > here), later = later0.length ? later0 : SECRET_GATES.filter((g) => sphereOf(g) >= here);
    for (let s = 0, n = 0; s < 40 && n < 3; s++) {
      const r = A.rooms[Math.floor(R() * A.rooms.length)]; if (r.kind !== 'room' || !later.length) continue;
      const sec = annex(A, r, 'secret', inBox, R); if (!sec) continue;
      sec.gate = later[Math.floor(R() * later.length)]; sec.prize = ITEMS[n % ITEMS.length]; n++;
    }
    // chests: one in about every fifth room, some with arms, most with gold
    for (const r of A.rooms) if (r.kind === 'room' && R() < 0.2) r.chest = R() < 0.3 ? 'arms' : 'gold';
  }
  for (const A of AREAS) if (PLANS[A.id]) PLANS[A.id]({ relink, join });   // a designed wing's own changes to the plan: doors at height, loops, ways only fallen through
}
// The Library, placed as soon as the stacks have grown (before their neighbours crowd round them)
function placeLibrary() {
  const lib = ROOMS.library;
  // The Library, where the librarian keeps his desk, stands deep in the Long Library: off one of the deeper rooms of
  // the stacks, with a place to rest beyond its far door.
  {
    const S = AREA.stacks, R = rng(3006), [bx, by, bw, bh] = S.box, ok = (x, y) => x >= bx - 2 && y >= by - 2 && x < bx + bw + 2 && y < by + bh + 2, D = depths(S), cand = [];
    for (const r of S.rooms) if (r.kind === 'room') for (const [cx, cy] of cellsOf(r)) for (const d of [1, -1]) {
      const i = cx - r.mapX, j = cy - r.mapY; if (j !== r.ch - 1 || !canLink(r, i, j, d > 0 ? 'E' : 'W')) continue;
      if (fits(d > 0 ? cx + 1 : cx - 4, cy, 4, 1, ok)) cand.push([D.get(r.id) || 0, r, cx, cy, d]);
    }
    if (!cand.length) throw new Error('no room for the library in the stacks');
    cand.sort((a, b) => b[0] - a[0]); const [, r, cx, cy, d] = cand[Math.floor(R() * Math.min(cand.length, Math.max(1, cand.length >> 2)))];
    lib.lv = S.lv; lib.mapX = d > 0 ? cx + 1 : cx - 3; lib.mapY = cy;   // the library is as deep as the stacks around it
    for (let i = 0; i < 3; i++) occ.set(K(lib.mapX + i, cy), 'library');
    const j = cy - r.mapY, near = { dir: d > 0 ? 'E' : 'W', i: cx - r.mapX, j, to: 'library', ti: d > 0 ? 0 : 2, tj: 0, f: FL, tf: 20, hx: HX }; r.links.push(near);
    const sv = place(S, d > 0 ? cx + 4 : cx - 4, cy, 1, 1, 'save'); sv.links.push({ dir: d > 0 ? 'W' : 'E', i: 0, j: 0, to: 'library', ti: d > 0 ? 2 : 0, tj: 0, f: FL, tf: 20, hx: HX }); sv.side = d > 0 ? 'W' : 'E';
    const west = d > 0 ? r : sv, east = d > 0 ? sv : r, wy = west === r ? j * CH + FL : FL, ey = east === r ? j * CH + FL : FL;
    Object.assign(lib.doors.find((dd) => dd.x === 0), { to: west.id, tx: west.w * TILE - 24, ty: wy * TILE });
    Object.assign(lib.doors.find((dd) => dd.x === 63 * TILE), { to: east.id, tx: TILE + 8, ty: ey * TILE });
  }
}

layout();
// Set the crown above its gate after the seeded plan has assigned room IDs.
// The vestibule stays on the cloister roof. Only the hall behind it grows
// taller. Its reciprocal link must still deliver a returning player to the
// same floor, and the occupied map cells are also used by the city builder.
function raiseCrown(area, gate, hall, rise) {
  const tower = ROOMS[hall], rooms = AREAS.filter(a => area.includes(a.id)).flatMap(a=>a.rooms).filter(r=>r.id!==gate);
  for (const r of rooms) for (const [x,y] of cellsOf(r)) occ.delete(K(x,y));
  for (const r of rooms) {
    r.mapY -= rise;
    if (r===tower) {
      r.ch += rise; r.mapH = r.ch; r.h = CH * r.ch;
      const l = r.links.find(l=>l.to===gate);
      l.j += rise; ROOMS[gate].links.find(q=>q.to===hall).tj = l.j;
      r.grandStair = l.dir;
    }
    for (const [x,y] of cellsOf(r)) {
      if (occ.has(K(x,y))) throw new Error('Occupied tower cell '+x+','+y);
      occ.set(K(x,y),r.id);
    }
  }
}
raiseCrown(['keep','spire'],'keep_93','keep_94',3);
raiseCrown(['spire'],'spire_9n','spire_9o',4);
// Two open flights per storey, with a gallery between. The first flight
// crosses over a sheltered recess. Leaping or flying can skip the turns.
function grandStair(r) {
  shellOf(r);
  const mirror = r.grandStair==='W', X=x=>mirror?39-x:x;
  const shelf=(x0,x1,y)=>r.solid(X(mirror?x1:x0),y,X(mirror?x0:x1),y+1);
  r.air(1,2,38,r.h-3);
  const F=r.h-2;
  for(let j=0;j<r.ch-1;j++){
    const foot=F-j*CH, mid=foot-12, top=foot-25;
    for(let i=0;i<12;i++)r.set(X(9+i),foot-i-1,mirror?T.DOWN:T.UP);
    shelf(24,38,mid);
    for(let i=21;i<=23;i++) r.plat(X(i),X(i),mid);
    for(let i=0;i<13;i++)r.set(X(23-i),mid-i-1,mirror?T.UP:T.DOWN);
    shelf(1,8,top);
    for(let i=9;i<=10;i++) r.plat(X(i),X(i),top);

    r.ent('candle',X(33),mid); r.ent('candle',X(6),top);
    if(j===1)r.ent('chest',X(30),mid,{item:mirror?'gold':'arms',id:r.id+':gallery'});
  }
  r.ent('foe',X(29),F,{kind:mirror?'bonepillar':'chestmimic'});
  r.ent('candle',X(5),F);
  cutLinks(r);
}
// A boss's arena on its own, far off the map, for trying a boss before its land is built (?arena=<id>, tools/roster.mjs)
export function testArena(id) {
  const B = BOSSES[id], rid = 'arena_' + id; if (!B) return null; if (ROOMS[rid]) return ROOMS[rid];
  const A = AREA[id] || addPlace({ id, name: B.name, lv: 3, k: 3, boss: B.name }); A.rooms = A.rooms || []; A.boss = A.boss || B.name;
  const [cw, ch] = ARENAS[id] || [2, 1], r = new CastleRoom(rid, A, 900, 900, cw, ch, 'boss'); ROOMS[rid] = r; return r;
}
export const CASTLE_CELLS = AREAS.reduce((s, A) => s + A.rooms.reduce((n, r) => n + r.cw * r.ch, 0), 0);

// ---------------------------------------------------------------- laying out a room's tiles
// Tiles are set relative to cell (i, j): X(i, x) is the room column of column x of cell i.
export function buildRoom(r) {
  if (r.grandStair) return grandStair(r);
  const R = rng(hashStr(r.id)), W = r.w, H = r.h, X = (i, x) => i * CW + x, Y = (j, y) => j * CH + y;
  const set = (x, y, t) => r.set(x, y, t), solid = (x0, y0, x1, y1) => r.solid(x0, y0, x1, y1), air = (x0, y0, x1, y1) => r.air(x0, y0, x1, y1);
  const plat = (x0, x1, y) => { for (let x = x0; x <= x1; x++) if (r.at(x, y) === T.AIR) set(x, y, T.PLAT); };
  const mark = (x0, y0, x1, y1, v) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x >= 0 && y >= 0 && x < W && y < H) r.bm[y * W + x] = v; };
  const A = AREA[r.area], lv = A.lv, t = A.k - 3;   // lv: how strong its foes are; t: how deep in the castle
  r.bars = []; r.liquids = []; r.rings = []; r.feats = []; if (plateHands[r.id]) r.plateHand = plateHands[r.id];   // (a grown room whose bays are set by hand: its stair plans round them)
  const flip = !!r.flip, fx = (x) => (flip ? W - 1 - x : x), fr = (x0, x1) => (flip ? [W - 1 - x1, W - 1 - x0] : [x0, x1]);
  const sol = (x0, y0, x1, y1) => { const [a, b] = fr(x0, x1); solid(a, y0, b, y1); }, ar = (x0, y0, x1, y1) => { const [a, b] = fr(x0, x1); air(a, y0, b, y1); };
  const bar = (kind, x0, y0, x1, y1, o = {}) => { const [a, b] = fr(x0, x1); r.bars.push({ kind, x0: a, y0, x1: b, y1, ...GATES[kind], ...o }); mark(a, y0, b, y1, kind === 'fake' ? 2 : 1); };
  const shaft = r.kind === 'room' && r.cw === 1 && r.ch >= 2, kick = r.kind === 'vest' && r.gate === 'kick';
  const dressed = !!finishes[r.area], rhythm = hashStr(r.id) % 6;
  const ladder = (hx, top, floor) => {   // ledges under a hatch: the top one right under it, then down to the floor swapping sides
    for (let y = top, s = 0; y <= floor - 2; y += 3, s ^= 1) { if (y === top) plat(hx + 3, hx + 7, y); else if (s) plat(hx - 2, hx + 2, y); else plat(hx + 3, hx + 7, y); }
  };
  // ---- Stairs. A way up is architecture, never a ladder of staggered ledges (the owner's, 19 December 2026): open
  // flights of slope tiles that turn back on themselves at landings (src/rooms.js flightAt says how each is walked),
  // a post under every landing that stands free. stairPlan finds one that fits: from the floor of row f up `rise` rows
  // inside columns lo..hi, the last flight landing where ok(column, direction) says; keep: [x0, y0, x1, y1] boxes no
  // step may stand in (where a door swings). It is seeded, so no two stairs of a wing are cut alike. stairs() builds it.
  // the doorways of the end walls as they will be cut (the links loop below cuts them for good): a stair laid on trial
  // reads its flights (flightAt) with them in place, so a floor that runs to a doorway is seen to (stairs.js walks)
  r.trialDoors = () => { const out = [];
    for (const l of r.links) { if (l.dir !== 'W' && l.dir !== 'E') continue; const f = Y(l.j, l.f), e = l.dir === 'W', x = e ? 0 : W - 1;
      if (shaft) { if (e) air(0, f - 4, MID - 7, f - 1); else air(MID + 6, f - 4, W - 1, f - 1); } else if (kick) air(e ? 0 : MID + 5, f - 4, e ? MID - 6 : W - 1, f - 1); else air(x, f - 4, x, f - 1);
      out.push({ x: x * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }); }
    return out; };
  const SK = stairKit(r), passes = SK.passes, stairPlan = SK.plan;
  const stairs = (plan, o = {}) => SK.build(plan, o.posts === false ? {} : { post: (px, top, fy) => r.feats.push({ k: 'col', x: px * TILE + 8, y0: (top + 1) * TILE, y1: fy * TILE, post: true }) });
  // the showpieces of the bays a stair from row f up `rise` rows in map column i passes, as boxes it would rather keep off
  const shows = (i, f, rise) => { const o = []; for (let j = Math.floor((f - rise) / CH); j <= Math.min(r.ch - 1, Math.floor(f / CH)); j++) o.push(...plateKeeps(r, i, j)); return o; };
  // under a vault hatch six wide from x0: a stair (a dog-leg, a straight run over a landing, one flight) from the floor of
  // row fl to a lip in the hatch at row 2
  const hatchStair = (x0, fl) => {
    const i = Math.floor(x0 / CW), plan = stairPlan(fl, fl - 2, Math.max(4, X(i, 2)), Math.min(W - 5, X(i, CW - 3)), (c, d) => (d > 0 ? c >= x0 + 1 && c <= x0 + 4 : c >= x0 + 1 && c <= x0 + 4), { soft: shows(i, fl, fl - 2), flights: [2, 3] });
    if (!plan) { ladder(x0, 2, fl); r.laddered = (r.laddered || 0) + 1; return; }
    const e = stairs(plan); plat(Math.max(x0, Math.min(e.c, e.c + e.d)), Math.min(x0 + 5, Math.max(e.c, e.c + e.d)), 2);
  };

  // ---- the shell
  if (shaft) {
    air(MID - 7, 2, MID + 6, H - 3); r.inner = [MID - 7, MID + 7];
    // A stair tower (the owner's, 19 December 2026: no ladder of ledges): every storey has a deck at the height of its
    // doorways, all of it one-way, and between one deck and the next the stair turns back on itself two or three times
    // at landings bracketed to the wall (and run into the service recess where there is one). A hatch in the vault is
    // reached by the last flight; a blind top has a loft with a light, and a chest where no door opens on that storey.
    r.ledges = []; r.bays = [];
    const bays = r.bays, a = MID - 7, b = MID + 6, doorAt = (j, side) => r.links.some((l) => l.j === j && l.dir === side);
    for (let j = 0; j < r.ch; j++) {
      const top = j === 0, hatch = top && r.links.some((l) => l.dir === 'N');
      if (dressed) {
        if (hatch) air(15, 1, 24, 1);
        // Cut a wider service recess where a gallery meets the well.
        const side = (rhythm + j) % 2 ? 'R' : 'L', apron = 2 + (rhythm + j) % 4, lo = Y(j, 7), hi = Y(j, FL - 1);
        if (side === 'L') air(13 - apron, lo, 12, hi); else air(27, lo, 26 + apron, hi);
      }
      if (j < r.ch - 1) { plat(a, b, Y(j, FL)); for (const s of ['L', 'R']) r.ledges.push([Y(j, FL), s + "'", doorAt(j, s === 'L' ? 'W' : 'E')]); }
    }
    // A side chamber opens off the deck of every other storey, on a side with no doorway: nine tiles of built floor
    // level with the deck, a light, sometimes a chest; the tower's own keep their watch there. It breaks the well's
    // outline, so no two towers stand alike.
    for (let j = 0; j < r.ch; j++) { if ((rhythm + j) % 2) continue; const side = !doorAt(j, 'W') && ((rhythm >> 1) % 2 || doorAt(j, 'E')) ? 'W' : !doorAt(j, 'E') ? 'E' : null; if (!side) continue;
      const f = Y(j, FL), x0 = side === 'W' ? a - 9 : b + 1, x1 = side === 'W' ? a - 1 : b + 9; air(x0, f - 7, x1, f - 1); bays[j] = [x0, x1];
      r.ent('candle', side === 'W' ? x0 + 1 : x1 - 1, f); if ((hashStr(r.id) + j) % 3 === 0) r.ent('chest', side === 'W' ? x0 + 3 : x1 - 3, f, { item: 'gold', id: r.id + ':bay' + j }); }
    const swing = (j) => [...(doorAt(j, 'W') ? [[a, Y(j, FL) - 6, a + 3, Y(j, FL) - 1]] : []), ...(doorAt(j, 'E') ? [[b - 3, Y(j, FL) - 6, b, Y(j, FL) - 1]] : [])];
    // Laid from the top down: the stair to the hatch first, then each storey's, which comes up facing the foot of the one
    // over it (that foot on the floor its head opens onto, never behind it across the well), so the way up the tower is a
    // walk; where it cannot, anywhere.
    let above = null;
    // (best of all: the one over it turns back over the well, its foot a few tiles from the head, so its first flight is
    // walked onto from the floor it stands on, the floor under it ending at the well, never one he must jump onto)
    const facing = (ok, near) => (c, d, y) => { if (!ok(c, d, y) || !above) return !above && ok(c, d, y); const k = (above.x - (c - d)) * d; return k >= 2 && (!near || (k <= 6 && above.d === -d)); };
    // every plan is tried on trial for a walk first (the one over it still walked onto from its foot: flightAt reads no
    // 'ledge' there once this storey's well is cut); only when none walks is the best taken all the same (r.unlog)
    const upOk = () => !above || flightAt(r, above.x, above.f - 1) !== 'ledge';
    const SPs = (f, rise, lo, hi, ok, o) => { const w = { ...o, strictWalk: true, test: upOk };
      return (above && (stairPlan(f, rise, lo, hi, facing(ok, true), w) || stairPlan(f, rise, lo, hi, facing(ok, false), w))) || stairPlan(f, rise, lo, hi, ok, w); };
    const SP = (f, rise, lo, hi, ok, o) => SPs(f, rise, lo, hi, ok, o) || (above && stairPlan(f, rise, lo, hi, facing(ok, false), o)) || stairPlan(f, rise, lo, hi, ok, o);
    const f0 = r.ch > 1 ? Y(0, FL) : H - 2, N = r.links.find((l) => l.dir === 'N');
    if (N) { const x0 = X(N.i, N.hx); air(x0, 0, x0 + 5, 1); const plan = SP(f0, f0 - 2, a, b, (c, d) => c >= x0 + 1 && c <= x0 + 4, { keep: swing(0), soft: shows(0, f0, f0 - 2), reach: 5, flights: [3, 2, 4], nmin: 4, nmax: 11, forms: ['back'] });
      if (plan) { const e = stairs(plan); above = { x: plan[0].x, d: plan[0].d, f: plan[0].f }; plat(Math.max(x0, Math.min(e.c, e.c + e.d)), Math.min(x0 + 5, Math.max(e.c, e.c + e.d)), 2); } else { for (const [y, sd] of [[2, 'C'], [5, 'L'], [8, 'C'], [11, 'R'], [14, 'C'], [17, 'L'], [20, 'C']]) r.ledges.push([y, sd]); r.laddered = (r.laddered || 0) + 1; } }
    for (let j = 1; j < r.ch; j++) {   // from each floor up to the deck over it
      // three towers, by the room and the storey: a stair of three or four flights, each turning on a landing two or three
      // tiles out from the head of the one under it (never through it); a broad one of half-landings six wide, where a
      // fight can be had; one with two steps of a flight fallen away, to be leapt. Each comes up through the deck over it.
      const form = (rhythm + j + (hashStr(r.id) >> 3)) % 3, lands = (c, d) => (d > 0 ? c <= b - 1 : c >= a + 1);
      const T0 = { keep: [...swing(j), ...swing(j - 1)], soft: shows(0, Y(j, FL), CH), reach: 5, forms: ['back'], well: true, deck: doorAt(j - 1, 'W') && doorAt(j - 1, 'E') };   // (the doors of the deck it comes up into too: its well keeps out of their swing; a deck with a doorway at each end is kept whole, its head a deck head)
      const broad = { ...T0, flights: [3, 4], nmin: 5, nmax: 10, wide: 8, wmin: 6, gaps: [4, 3, 2] }, close = { ...T0, flights: [3, 4, 2], nmin: 5, nmax: 11, gaps: form ? [3, 2, 4] : [2, 3] };
      const wider = { ...close, gaps: [2, 3, 4], flights: [2, 3, 4] }, shorter = { ...wider, nmin: 4 };   // (a storey whose doorways leave little room: a short last flight)
      const plan = (form === 1 && SPs(Y(j, FL), CH, a, b, lands, broad)) || SPs(Y(j, FL), CH, a, b, lands, close) || SPs(Y(j, FL), CH, a, b, lands, wider) || SPs(Y(j, FL), CH, a, b, lands, shorter) || SP(Y(j, FL), CH, a, b, lands, close) || SP(Y(j, FL), CH, a, b, lands, shorter);
      if (plan && form === 2) { const q = plan.reduce((m, s) => (s.n > m.n ? s : m), plan[0]); if (q.n >= 8) { q.gap = Math.floor(q.n / 2) - 1; } }
      if (plan) { stairs(plan); above = { x: plan[0].x, d: plan[0].d, f: plan[0].f }; for (const q of plan) if (q.gap != null) for (const k of [q.gap, q.gap + 1]) set(q.x + q.d * k, q.f - 1 - k, T.AIR); } else { above = null; for (const [y, sd] of [[2, 'C'], [5, 'L'], [8, 'C'], [11, 'R'], [14, 'C'], [17, 'L'], [20, 'C']]) r.ledges.push([Y(j, y), sd]); r.laddered = (r.laddered || 0) + 1; }
    }
    if (!N) {   // a blind top: a loft over the last flight
      const plan = stairPlan(f0, 9 + (rhythm % 3), a, b, (c, d, y) => { let n = 0; for (let x = c; passes(x, y) && n < 9; x += d) n++; return n >= 3; }, { keep: swing(0), soft: shows(0, f0, 12), flights: [1], nmin: 8, nmax: 12 });
        if (plan) { const e = stairs(plan), blind = !r.links.some((l) => l.j === 0); let n = 0; for (let x = e.c; passes(x, e.y) && n < 9; x += e.d) { plat(x, x, e.y); n++; }
          r.ent('candle', e.c + e.d * (n - 1), e.y); if (blind && n >= 4) r.ent('chest', e.c + e.d * (n - 3), e.y, { item: 'gold', id: r.id + ':loft' }); } }
  } else if (kick) {
    air(MID - 5, 2, MID + 4, H - 3); r.inner = [MID - 5, MID + 5];   // a smooth shaft, three screens high, with not a ledge in it
  } else {
    air(1, 2, W - 2, H - 3);
    const wells = [];
    if (r.kind !== 'boss') for (let j = 0; j < r.ch - 1; j++) for (let i = 0; i < r.cw; i++) {     // a mezzanine over the lower storey, open in the middle
      // In a double-height hall reserve one bay for an open service
      // stair (two flights over a landing on a post). Leave the other route for a quick descent or ascent.
      if (dressed && r.kind==='room' && i===rhythm%r.cw && (hashStr(r.id + ':long') % 2 === 0 || r.id === 'foundry_6k' || r.id === 'spire_9t') &&   // the long stair in half the double halls; the rest climb by dog-legs
          !r.links.some(l=>l.i===i && l.dir==='S')) {
        const east = rhythm%2===0, u = x=>X(i,east?x:39-x);
        const pier=(a,b)=>solid(Math.min(u(a),u(b)),Y(j,FL),Math.max(u(a),u(b)),Y(j,FL+1));
        r.longStair={x:u(4),y:Y(j+1,FL-1),d:east?1:-1};
        // the long stair: twelve steps, a landing of three on a post, thirteen more to the gallery (never twenty-five
        // steps with nowhere to stand)
        pier(0,12);pier(31,39);
        for(let z=13;z<26;z++)plat(u(z),u(z),Y(j,FL));   // (the gallery stops short of the second flight's well: its head ends the floor at the pier)
        for(let z=0;z<12;z++)set(u(4+z),Y(j+1,FL-1-z),east?T.UP:T.DOWN);
        for(let z=16;z<=18;z++)plat(u(z),u(z),Y(j+1,FL-12));
        for(let z=0;z<13;z++)set(u(18+z),Y(j+1,FL-13-z),east?T.UP:T.DOWN);
        { const a0=Math.min(u(16),u(18)), a1=Math.max(u(16),u(18)); (r.stairLands=r.stairLands||[]).push([a0,a1,Y(j+1,FL-12)]); r.feats.push({ k: 'col', x: u(17) * TILE + 8, y0: Y(j+1,FL-11) * TILE, y1: Y(j+1,FL) * TILE, post: true }); }
        continue;
      }
      solid(X(i, 0), Y(j, FL), X(i, MID - 7), Y(j, FL + 1)); solid(X(i, MID + 6), Y(j, FL), X(i, CW - 1), Y(j, FL + 1));
      if (r.kind === 'vest') continue;
      wells.push([i, j]);
    }
    // The opening in each bay of a mezzanine is decked flush with a one-way floor (walked over, dropped through). Up
    // through it, in every other bay and wherever a storey has no other way up, comes a dog-leg stair: a flight to a
    // landing on a post, and a flight back through the opening onto the floor above. No ladder of ledges.
    for (const [i, j] of wells) plat(X(i, MID - 6), X(i, MID + 5), Y(j, FL));
    const way = []; if (r.longStair) for (let j = 0; j < r.ch - 1; j++) way[j] = wells.filter(([, q]) => q === j).length < r.cw;
    const traps = r.links.filter((l) => l.dir === 'S').map((l) => [X(l.i, l.hx) - 1, H - 8, X(l.i, l.hx) + 6, H - 2]);
    const jambs = (f) => r.links.filter((l) => (l.dir === 'W' || l.dir === 'E') && Y(l.j, l.f) === f).map((l) => (l.dir === 'W' ? [1, f - 6, 5, f - 1] : [W - 6, f - 6, W - 2, f - 1]));
    for (const [i, j] of wells) {
      const last = !way[j] && !wells.some(([i2, j2]) => j2 === j && i2 > i); if (!last && (i + j + rhythm) % 2) continue;
      const f = Y(j + 1, FL), plan = stairPlan(f, CH, X(i, 3), X(i, CW - 4), (c, d) => c === (d > 0 ? X(i, MID + 6) : X(i, MID - 7)), { keep: [...traps, ...jambs(f)], soft: shows(i, f, CH), flights: [2, 3], nmax: 13, well: true });
      if (plan) { stairs(plan); way[j] = true; }
      else if (last) { const L = [X(i, MID - 6), X(i, MID - 3)], Rr = [X(i, MID + 2), X(i, MID + 5)]; for (let y = FL - 3, q = 0; y > 0; y -= 4, q ^= 1) plat(...(q ? Rr : L), Y(j + 1, y)); r.laddered = (r.laddered || 0) + 1; }
    }
  }

  // ---- what each kind of room holds
  if (r.kind === 'vest') {
    // the gate stands across the middle of the hall (columns CW-2 to CW+1, either side of the join of its two cells)
    const g = r.gate, G0 = CW - 2, G1 = CW + 1;
    if (g === 'slide') sol(G0, 2, G1, FL - 3);
    else if (g === 'raven') sol(G0, FL - 6, G1, FL - 1);
    else if (DOORWAY[g]) { sol(G0, 2, G1, FL - 6); if (g === 'fake') bar('fake', G0, FL - 5, G1, FL - 1); else if (g === 'dark') bar('dark', G0, FL - 5, G1, FL - 1); else bar(g, CW, FL - 5, CW, FL - 1); }
    else if (g === 'tide' || g === 'ward') {
      const top = r.exitF ?? (g === 'tide' ? FL - 6 : FL - 3); sol(1, top, 9, FL - 1); sol(W - 10, top, W - 2, FL - 1);
      r.liquids.push({ kind: g === 'tide' ? 'water' : 'lava', x0: 10, y0: top, x1: W - 11, y1: FL - 1 });
    } else if (g === 'grapple') { ar(CW - 9, FL, CW + 8, FL + 1); for (const x of [CW - 5, CW, CW + 5]) r.rings.push({ x: fx(x) * TILE + 8, y: (FL - 10) * TILE }); }
    else if (g === 'wolf') { const m = W >> 1; ar(m - 20, FL, m + 19, FL + 1); const [a, b] = fr(m - 20, m + 19); for (let x = a; x <= b; x++) set(x, FL, T.SOLID); mark(a, FL, b, FL, 3); r.bridge = { x0: a * TILE, x1: (b + 1) * TILE, y: FL * TILE }; }
    else if (g === 'wing') { const m = W >> 1; ar(m - 28, FL, m + 27, FL + 1); }
    else if (g === 'leap') solid(1, r.exitF ?? FL - 8, W - 2, FL - 1);   // the floor stands raised: see attachVestibule
    else if (g === 'dive') { solid(1, FL, CW - 2, FL + 1); for (let x = MID - 3; x <= MID + 2; x++) { set(x, FL, T.SOLID); set(x, FL + 1, T.SOLID); } air(MID - 3, FL, MID + 2, FL + 1);
      { const plan = stairPlan(H - 2, H - 5 - FL, 4, CW - 5, (c, d) => (d > 0 ? c >= MID - 3 && c <= MID : c >= MID - 1 && c <= MID + 2), { flights: [2, 3], nmax: 14 });   // the way back up: a stair to a landing right under the broken floor
        if (plan) { const e = stairs(plan); plat(Math.min(e.c, e.c + 2 * e.d), Math.max(e.c, e.c + 2 * e.d), e.y); } else ladder(MID - 3, FL + 3, H - 2); }
      for (let x = MID - 3; x <= MID + 2; x++) { set(x, FL, T.SOLID); set(x, FL + 1, T.SOLID); }
      mark(MID - 3, FL, MID + 2, FL + 1, 4); r.crack = { x0: MID - 3, y0: FL, x1: MID + 2, y1: FL + 1 }; }
  } else if (r.kind === 'boss') {
    // the arena: the boss's own (src/bosses/<area>.js), or two ledges
    const B = BOSSES[A.id], F0 = H - 2;
    if (B && B.arena) B.arena(r, { W, H, floor: F0, T, set, solid, air, plat, rng: R,
      liquid: (kind, x0, y0, x1, y1) => r.liquids.push({ kind, x0, y0, x1, y1 }), ring: (x, y) => r.rings.push({ x: x * TILE + 8, y: y * TILE }),
      ent: (type, x, y, o) => r.ent(type, x, y, o), feat: (k, x, y) => r.feats.push({ k, x: x * TILE, y: y * TILE }) });
    else { plat(12, 17, F0 - 4); plat(W - 18, W - 13, F0 - 4); }
    r.ents.push({ type: 'boss', x: (W * TILE) / 2, y: F0 * TILE, area: r.area, name: A.boss });
    for (const l of r.links) { const x = l.dir === 'W' ? 0 : W - 1; bar('portc', x, Y(l.j, l.f) - 4, x, Y(l.j, l.f) - 1); }   // the portcullis drops in the doorway itself, behind the dread door, which hangs on its jamb like any other
  } else if (r.kind === 'relic') {
    const gv = r.gives;
    if (gv === 'life' || gv === 'mana') r.ent('vessel', MID - 0.5, FL, { what: gv, id: r.id });
    else if (gv && gv !== 'keepboss') r.ent('relic', MID - 0.5, FL, { abil: gv });
    r.ent('candle', MID - 6, FL); r.ent('candle', MID + 5, FL);
  } else if (r.kind === 'warp') {
    r.ent('warp', MID - 0.5, FL, { id: r.id });
  } else if (r.kind === 'save') {
    r.ent('save', MID - 0.5, FL, { id: r.id }); r.ent('candle', MID - 5, FL); r.ent('candle', MID + 4, FL);
  } else if (r.kind === 'secret') {
    const from = r.side === 'W', bx = from ? 8 : CW - 12, g = r.gate;           // the barrier stands a few steps in from the door
    if (g === 'high') { plat(MID - 4, MID + 3, FL - 9); r.ent('vessel', MID - 0.5, FL - 9, { what: r.prize, id: r.id }); r.ent('candle', MID - 3, FL - 9); r.ent('candle', MID + 2, FL - 9); }   // a ledge nine rows up, clear of both walls: over the Raven Step's reach
    else if (g === 'slide') solid(bx, 2, bx + 3, FL - 3); else if (g === 'raven') solid(bx, FL - 6, bx + 3, FL - 1);
    else { solid(bx, 2, bx + 3, FL - 6); if (g === 'fake') bar('fake', bx, FL - 5, bx + 3, FL - 1); else if (g === 'dark') bar('dark', bx, FL - 5, bx + 3, FL - 1); else bar(g, bx + 1, FL - 5, bx + 1, FL - 1); }
    if (g !== 'high') r.ent('vessel', from ? CW - 7.5 : 5.5, FL, { what: r.prize, id: r.id });
  }

  // ---- links: doorways at the foot of the end walls, hatches in vault and floor
  delete r.trialDoors;
  for (const l of r.links) {
    const f = Y(l.j, l.f);
    if (l.dir === 'W' || l.dir === 'E') {
      const e = l.dir === 'W', x = e ? 0 : W - 1;
      if (shaft) { if (e) air(0, f - 4, MID - 7, f - 1); else air(MID + 6, f - 4, W - 1, f - 1); }
      else if (kick) air(e ? 0 : MID + 5, f - 4, e ? MID - 6 : W - 1, f - 1);
      else air(x, f - 4, x, f - 1);
      const tr = ROOMS[l.to], ty = tr.gen ? l.tj * CH + l.tf : l.tf;
      r.doors.push({ x: e ? 0 : (W - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to: l.to, tx: e ? tr.w * TILE - 24 : 24, ty: ty * TILE, ...(l.bare ? { bare: true } : {}) });
      if (kick) for (let k = 0; k < 3; k++) { const sx = e ? MID - 5 + k : MID + 4 - k; if (r.at(sx, f) === T.AIR) set(sx, f, T.PLAT); }   // no door hangs out over the drop: a sill for it to open onto
    } else if (l.dir === 'N') {
      const x0 = X(l.i, l.hx); air(x0, 0, x0 + 5, 1);
      if (shaft || l.drop) { /* the centre ledges stand under it; a way only fallen through has nothing under it */ } else if (!(r.kind === 'vest' && r.gate === 'leap' && r.exits && r.exits[0].i === l.i)) (DESIGNED[r.area] ? ladder(x0, 2, Y(l.j, FL)) : hatchStair(x0, Y(l.j, FL)));   // a hand-built area's design shapes its room about the old ledges first; unladder() makes the stair of them afterwards
    } else {
      const x0 = X(l.i, l.hx), y = H - 2;
      // The Leap vestibules sit eight tiles above their south traps.
      // A solid plug here used to seal both the entry and the return.
      if(dressed && r.kind==='vest' && r.gate==='leap' && l.f<y){
        air(x0,l.f,x0+5,y-1);
        for(let row=l.f;row<y;row+=4)plat(x0,x0+5,row);
      }
      for (let x = x0; x <= x0 + 5; x++) { set(x, y, T.PLAT); set(x, y + 1, T.AIR); }   // a trap flush with the floor: walked over, dropped through
    }
  }
  if (shaft) for (const [y, s] of r.ledges) { const [a, b] = { L: [MID - 6, MID - 3], C: [MID - 2, MID + 1], R: [MID + 2, MID + 5], "L'": [MID - 7, MID - 3], "R'": [MID + 2, MID + 6] }[s]; if(!dressed||s==='C'||s.endsWith("'")) { for (let x = a; x <= b; x++) if (![1, 2, 3, 4].some((h) => r.at(x, y + h) === T.UP || r.at(x, y + h) === T.DOWN)) plat(x, x, y); }   // (never back over a stair's well)
    else {
      const left=s==='L', end=left ? a-1 : b+1;
      let tip=end;
      while(tip>7&&tip<32&&r.at(tip+(left?-1:1),y)===T.AIR)tip+=left?-1:1;
      plat(left?tip:a,left?b:tip,y);
    }
  }   // all one-way, so no ledge is a lid

  const lofts = [];   // the loft or footbridge of each bay, should a showpiece need its wall
  // ---- the floor of each lower cell: a shape of its own, kept clear of the doorways and of any hatch
  if (r.kind === 'room' && !shaft) for (let i = 0; i < r.cw; i++) {
    const j = r.ch - 1, busy = r.ch > 1 || r.links.some((l) => l.i === i && (l.dir === 'N' || l.dir === 'S'));
    const kind = busy ? 'plain' : ['plain', 'shelves', 'dais', 'step', 'gallery', 'ledges', 'pier', 'dais'][Math.floor(R() * 8)];
    const x = (v) => X(i, v + (CW - 30) / 2), y = (v) => Y(j, v + FL - 15);   // laid out on a 30-column floor fifteen rows deep, set in the middle of the cell
    if (kind === 'shelves' && hasGallery(r.id)) { for (const a of [5, 12, 20]) if (R() < 0.6) plat(x(a), x(a + 4), y(11)); for (const a of [1, 16]) if (R() < 0.5) plat(x(a), x(a + 4), y(7)); }
    else if (kind === 'shelves') {   // a loft: a deck five or six rows up, a flight to it from one end, a light on it (it was loose shelves at two heights)
      const v = [R(), R(), R(), R(), R()], mir = v[0] < 0.5, c = (q) => x(mir ? 29 - q : q), h = v[2] < 0.5 ? 5 : 6, q0 = 4 + Math.floor(v[4] * 4), q1 = q0 + 8 + Math.floor(v[1] * 5);
      const tiles = []; for (let xx = Math.min(c(q0), c(q1)); xx <= Math.max(c(q0), c(q1)); xx++) if (r.at(xx, y(15 - h)) === T.AIR) { set(xx, y(15 - h), T.PLAT); tiles.push([xx, y(15 - h)]); }
      for (let k = 0; k < h; k++) { set(c(q1 + h - k), y(14 - k), mir ? T.UP : T.DOWN); tiles.push([c(q1 + h - k), y(14 - k)]); }
      lofts[i] = { tiles, ent: null }; if (v[3] < 0.5) { r.ent('candle', c(q0 + 1), y(15 - h)); lofts[i].ent = r.ents[r.ents.length - 1]; }
    }
    else if (kind === 'dais') { solid(x(9), y(13), x(20), y(14)); set(x(7), y(14), T.UP); set(x(8), y(13), T.UP); solid(x(8), y(14), x(8), y(14)); set(x(21), y(13), T.DOWN); set(x(22), y(14), T.DOWN); solid(x(21), y(14), x(21), y(14)); }
    else if (kind === 'step') { solid(x(12), y(12), x(17), y(14)); plat(x(13), x(16), y(8)); }
    else if (kind === 'gallery') {
      const m = R() < 0.5, c = (v) => x(m ? 29 - v : v);   // stairs up to a gallery
      for (let k = 0; k < 7; k++) { set(c(5 + k), y(14 - k), m ? T.DOWN : T.UP); for (let yy = 15 - k; yy <= 14; yy++) set(c(5 + k), y(yy), T.SOLID); }
      const [a, b] = m ? [c(24), c(12)] : [c(12), c(24)]; solid(a, y(8), b, y(8));
      const [p0, p1] = m ? [c(28), c(25)] : [c(25), c(28)]; plat(p0, p1, y(11));
    }
    else if (kind === 'ledges') { const n = 5 + Math.floor(SK.dice() * 3), w0 = x(15 - n - 3), w1 = x(15 + 2);   // a footbridge over the floor: a flight up either end of a deck (it was five loose ledges)
      const tiles = []; for (let k = 0; k < n; k++) { set(w0 + k, y(14 - k), T.UP); set(w1 + n + 5 - k, y(14 - k), T.DOWN); tiles.push([w0 + k, y(14 - k)], [w1 + n + 5 - k, y(14 - k)]); } for (let xx = w0 + n; xx <= w1 + 5; xx++) if (r.at(xx, y(15 - n)) === T.AIR) { set(xx, y(15 - n), T.PLAT); tiles.push([xx, y(15 - n)]); } lofts[i] = { tiles, ent: null }; }
    else if (kind === 'pier') { solid(x(13), Y(j, 2), x(16), y(6)); }   // a pier down from the vault, its foot well over his head
    r.cellKind = r.cellKind || []; r.cellKind[i] = kind;
  }

  // ---- candles, chests, and the dead
  const F = H - 2;
  const free = (x) => r.at(x, F) === T.SOLID && r.at(x, F - 1) === T.AIR && r.at(x, F - 2) === T.AIR && r.at(x, F - 3) === T.AIR && !r.bm[F * W + x];
  if (r.kind === 'room' && !shaft) {
    for (let x = 5; x < W - 5; x += 7 + Math.floor(R() * 7)) if (free(x)) r.ent('candle', x, F);
    if (r.chest) { for (let t = 0; t < 12; t++) { const x = 4 + Math.floor(R() * (W - 8)); if (free(x)) { r.ent('chest', x, F, { item: r.chest === 'gold' ? 'gold' : 'arms', id: r.id }); break; } } }
    const earth = A.id === 'conservatory' || A.id === 'menagerie' || A.id === 'ossuary';
    const dead = t < 2 ? ['walker', 'walker', 'mourner'] : t < 6 ? ['walker', 'mourner', 'guard'] : ['mourner', 'guard', 'guard', 'walker'];
    // the area's own foes: a few kinds to a room (the risen dead too, in the first areas or where nothing else lives yet)
    const pool = kindsFor(A.id).filter((k) => earth || KINDS[k].spawn !== 'earth'), pick = (list, n) => { const o = []; for (let t = 0; t < 30 && o.length < n && list.length; t++) { const k = list[Math.floor(R() * list.length)]; if (!o.includes(k) && R() >= (KINDS[k].rare || 0)) o.push(k); } return o; };
    const kinds = pool.length ? [...pick(pool, 2 + Math.floor(R() * 3)), ...(t < 3 && R() < 0.5 ? ['walker'] : [])] : dead;
    for (let j = 0; j < r.ch; j++) { const ks = j === r.ch - 1 ? kinds : kinds.filter((k) => KINDS[k] && KINDS[k].spawn !== 'earth'); if (ks.length) r.zone(2, W - 3, Y(j, FL), { kinds: ks, max: Math.min(3, 1 + r.cw), every: Math.max(150, 260 - t * 8), from: earth ? undefined : 'edge', lv }); }
    const sentries = Object.keys(KINDS).filter((k) => KINDS[k].spawn === 'place' && (KINDS[k].areas || []).includes(A.id));
    if (sentries.length && R() < 0.35) for (let t = 0; t < 12; t++) { const x = 4 + Math.floor(R() * (W - 8)); if (free(x)) { r.ents.push({ type: 'foe', kind: sentries[Math.floor(R() * sentries.length)], x: x * TILE + 8, y: F * TILE }); break; } }
  } else if (shaft) {
    for (const [y, s, door] of r.ledges) if (door && R() < 0.5) r.ent('candle', s === "L'" ? MID - 3 : MID + 2, y);   // clear of the door, which opens onto the landing
    const fliers = kindsFor(A.id).filter((k) => KINDS[k].spawn === 'air' || KINDS[k].spawn === 'wave');   // only what flies, up a shaft
    if (fliers.length) for (let j = 0; j < r.ch; j++) r.zone(MID - 7, MID + 6, Y(j, FL), { kinds: [fliers[Math.floor(R() * fliers.length)]], max: 2, every: 300, from: 'edge', lv });
    // and a knot of the area's own on every deck of the stair tower (there was nothing to stand on when it was ledges)
    const walkers = kindsFor(A.id).filter((k) => (KINDS[k].spawn || 'edge') === 'edge' && !KINDS[k].fly && !(KINDS[k].rare > 0.3) && KINDS[k].hp < 40);
    if (walkers.length) for (let j = 0; j < r.ch; j++) { const k0 = walkers[(hashStr(r.id) + j * 7) % walkers.length], k1 = walkers[(hashStr(r.id) + j * 7 + 3) % walkers.length]; r.zone(r.bays[j] ? Math.min(r.bays[j][0], MID - 6) : MID - 6, r.bays[j] ? Math.max(r.bays[j][1], MID + 5) : MID + 5, Y(j, FL), { kinds: [k0, k1], max: r.bays[j] ? 2 : 1, every: 300, from: 'edge', lv, deck: true }); }
  }
  else if (r.kind === 'vest' || r.kind === 'boss') { for (const x of [4, W - 5]) if (free(x)) r.ent('candle', x, F); }

  // The Moonfang den. Leave the chest, but clear the hanging partition
  // and reserve the side walls and floor for the alpha and his pack.
  if (r.id === BOSSES.alpha.field.room) {
    air(1, 2, W - 2, F - 1);
    r.zones.length = 0;
    r.ents = r.ents.filter(o => o.type !== "foe");
  }

  // ---- what stands against the back wall: columns floor to vault, and the area's furnishings
  if (!shaft) for (let i = 0; i < r.cw; i++) {
    const j = r.ch - 1, ck = (r.cellKind || [])[i] || 'plain';
    // (a column stands floor to vault only where no flight runs across it)
    const colClear = (cx) => { for (let y = Y(0, 2); y < Y(j, FL); y++) for (const x of [cx - 1, cx]) { const q = r.at(x, y); if (q === T.UP || q === T.DOWN) return false; } return true; };
    if (ck === 'plain' || ck === 'shelves') for (const cx of [X(i, 4), X(i, CW - 4)]) if (colClear(cx)) r.feats.push({ k: 'col', x: cx * TILE, y0: Y(0, 2) * TILE, y1: Y(j, FL) * TILE });
    const n = r.kind === 'boss' && BOSSES[A.id] && (BOSSES[A.id].outdoor || BOSSES[A.id].bare) ? 0 :   // core: `bare` on a boss module, an indoor arena with no furniture where he fights
      1 + Math.floor(R() * 2);   // no hearths or furniture in an arena under the sky
    for (let t = 0; t < n; t++) { let fxx = X(i, 9 + Math.floor(R() * (CW - 18))); const k = 'feat' + Math.floor(R() * 6);
      // nothing stood in a trough, nor behind a stair or under a loft: it is moved along its bay to clear wall, or left out
      const busyAt = (c) => { for (let yy = Y(j, FL) - 10; yy < Y(j, FL); yy++) for (let xx = c - 4; xx <= c + 4; xx++) { const q = r.at(xx, yy); if (q === T.UP || q === T.DOWN || q === T.PLAT) return true; } return false; };
      if (busyAt(fxx)) { let to = -1; for (const dx of [-5, 5, -8, 8, -11, 11, -14, 14, -17, 17]) { const c = fxx + dx; if (c >= X(i, 7) && c <= X(i, CW - 8) && !busyAt(c)) { to = c; break; } }
        if (to >= 0) fxx = to; else if (lofts[i]) { for (const [lx, ly] of lofts[i].tiles) set(lx, ly, T.AIR); r.ents = r.ents.filter((e) => e !== lofts[i].ent); lofts[i] = null; } }   // no clear wall in the bay: the showpiece stays and the loft goes
      if (!r.liquids.some((q) => fxx >= q.x0 - 2 && fxx <= q.x1 + 2)) r.feats.push({ k, x: fxx * TILE + 8, y: Y(j, FL) * TILE }); }
  }
  if(r.longStair&&r.id==='spire_9t'){
    const lancet=r.feats.find(f=>f.k==='feat0'&&f.x===1768);
    if(lancet)lancet.x=1632;
  }
}

// For a room laid out by hand (src/areas/): its doorways and hatches, cut where the castle's plan put them. A doorway
// is four rows of the end wall over the floor row its link names; a hatch is a gap six wide in the vault (the design
// brings a way up to it) or a trap flush with the floor.
export function shellOf(r) { r.bars = []; r.liquids = []; r.rings = []; r.feats = []; }
export function cutLinks(r) {
  const W = r.w, H = r.h;
  for (const l of r.links) {
    const f = l.j * CH + l.f;
    if (l.dir === 'W' || l.dir === 'E') {
      const e = l.dir === 'W', x = e ? 0 : W - 1; r.air(x, f - 4, x, f - 1);
      const tr = ROOMS[l.to], ty = tr.gen ? l.tj * CH + l.tf : l.tf;
      r.doors.push({ x: e ? 0 : (W - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to: l.to, tx: e ? tr.w * TILE - 24 : 24, ty: ty * TILE, ...(l.bare ? { bare: true } : {}) });
    } else if (l.dir === 'N') { const x0 = l.i * CW + l.hx; r.air(x0, 0, x0 + 5, 1); }
    else { const x0 = l.i * CW + l.hx, y = H - 2; for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.PLAT); r.set(x, y + 1, T.AIR); } }
  }
}

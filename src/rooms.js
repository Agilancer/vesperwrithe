// Room layouts: collision grids, doors, spawns. Pure data, shared by the game and by the art bake
// (tools/art/env.mjs paints each room from the same grid, so what you see is what you stand on).
export const TILE = 16;
export const T = { AIR: 0, SOLID: 1, PLAT: 2, UP: 3, DOWN: 4 }; // UP rises to the right, DOWN falls to the right

export class Room {
  constructor(id, name, w, h, o = {}) { Object.assign(this, { id, name, w, h, ...o }); this.g = o.lazy ? null : new Uint8Array(w * h); this.ents = []; this.doors = []; this.zones = []; }
  at(x, y) { return x < 0 || x >= this.w ? T.SOLID : y < 0 || y >= this.h ? this.past ? this.past.get(y * 4096 + x) || T.AIR : T.AIR : this.g[y * this.w + x]; }   // past: the few tiles beyond its vault or its floor where a stair runs on into the next room (src/stairs.js throughHatches)
  set(x, y, t) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) { this.g[y * this.w + x] = t; this.fl = null; } return this; }
  solid(x0, y0, x1, y1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) this.set(x, y, T.SOLID); return this; }
  air(x0, y0, x1, y1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) this.set(x, y, T.AIR); return this; }
  plat(x0, x1, y) { for (let x = x0; x <= x1; x++) this.set(x, y, T.PLAT); return this; }
  // stairs climbing to the right from (x, y): n steps, filled underneath down to `floor`
  up(x, y, n, floor) { for (let i = 0; i < n; i++) { this.set(x + i, y - i, T.UP); if (floor !== undefined) this.solid(x + i, y - i + 1, x + i, floor); } return this; }
  down(x, y, n, floor) { for (let i = 0; i < n; i++) { this.set(x + i, y + i, T.DOWN); if (floor !== undefined) this.solid(x + i, y + i + 1, x + i, floor); } return this; }
  ent(type, x, y, o = {}) { this.ents.push({ type, x: x * TILE + 8, y: y * TILE, ...o }); return this; }
  // o.leaf = { hinge, top, kind?, D?, frame? } (px): the door hung in this doorway, hinged at x = hinge, its head at y = top (src/doorkinds.js
  // names the kinds and gives every generated doorway its leaf; src/doors.js swings them; tools/art/door.mjs paints them). `bare` or
  // `leaf: false` marks a way through the open air, the only kind with no door in it.
  door(x, y, w, h, to, tx, ty, o = {}) { this.doors.push({ x: x * TILE, y: y * TILE, w: w * TILE, h: h * TILE, to, tx: tx * TILE + 8, ty: ty * TILE, ...o }); return this; }
  // zombies keep clawing up inside a zone while the player is in it
  zone(x0, x1, y, o = {}) { this.zones.push({ x0: x0 * TILE, x1: x1 * TILE, y: y * TILE, max: 3, every: 150, kinds: ['walker'], ...o }); return this; }
}

// ------------------------------------------------------------------ The Vesper Road
// The last of the way up: out of the Castle Gate between the crag's last columns, through the churchyard where the Sexton
// keeps his graves, over the ravine by a bridge with a span fallen out of it, up past the chapel nobody has roofed again,
// across the drawbridge and under the gatehouse to the hall's own door. Painted whole (tools/art/castle/road.mjs); its sky is in src/phobos.js.
function road() {
  const r = new Room('road', 'The Vesper Road', 168, 26, { lv: 5, theme: 'road', music: 'road', start: [5 * TILE, 23 * TILE], mapX: 0, mapY: 1, mapW: 6, mapH: 1 });
  r.noPlate = true;
  r.solid(0, 23, 43, 25);                       // the crag's shoulder, and the churchyard
  r.plat(36, 39, 17);                           // the lych-gate's loft
  r.plat(25, 31, 19);                           // the mausoleum's roof
  r.plat(20, 23, 21); r.plat(33, 35, 21);       // tomb lids, steps up to it
  r.up(44, 22, 2, 25); r.solid(46, 21, 61, 25); // the rise to the bridgehead
  r.solid(62, 21, 71, 21); r.solid(75, 21, 86, 21); // the bridge's deck with the span fallen in
  r.solid(62, 22, 63, 25); r.solid(85, 22, 86, 25); // its abutments
  r.solid(87, 21, 99, 25);
  r.up(100, 20, 3, 25); r.solid(103, 18, 125, 25); // the chapel's terrace
  r.plat(108, 110, 15); r.plat(113, 116, 13); r.plat(122, 124, 15); // what is left of the chapel's gallery
  r.solid(126, 18, 129, 25);                    // the drawbridge's bank
  r.solid(130, 18, 141, 18);                    // the drawbridge
  r.solid(142, 18, 167, 25);                    // the gatehouse floor
  r.solid(144, 0, 167, 11);                     // the gatehouse over the gate passage
  r.solid(144, 12, 146, 12);                    // the head of the gateway: the raised portcullis hangs here
  r.solid(145, 13, 145, 13);                    // the points of the grate hang below the head: solid iron
  r.pits = [[72 * TILE, 75 * TILE]];
  r.zone(14, 40, 23, { kinds: ['walker', 'walker', 'mourner'], max: 2, every: 210 });
  r.zone(88, 99, 21, { kinds: ['walker'], max: 1, every: 260 });   // bare earth beyond the bridge
  r.zone(104, 124, 18, { kinds: ['mourner', 'walker', 'rat'], max: 2, every: 230, from: 'edge' });   // the terrace is paved
  for (const [x, y] of [[9, 23], [17, 23], [41, 23], [52, 21], [66, 21], [80, 21], [94, 21], [107, 18], [126, 18], [149, 18], [158, 18]]) r.ent('candle', x, y);
  r.ent('chest', 28, 19, { item: 'dagger' });
  r.ent('chest', 114.5, 13, { item: 'mace' });
  r.ent('sign', 3, 23, { text: 'CASTLE VELSCOUR' });
  r.door(167, 13, 1, 5, 'hall', 2, 27, { leaf: { hinge: 168 * TILE - 25, top: 216, kind: 'studded', D: 30 } });   // the hall's great door, at the end of the gate passage
  return r;
}

// ------------------------------------------------------------------ The Grand Entrance
// Two storeys. The great stair climbs to a gallery; the far end of the ground floor can only be
// reached by dropping through the gallery, and the high balcony by the chandelier ledges.
function hall() {
  const r = new Room('hall', 'The Grand Entrance', 112, 30, { lv: 5, theme: 'hall', music: 'hall', start: [2 * TILE + 8, 27 * TILE], mapX: 6, mapY: 0, mapW: 4, mapH: 2 });
  r.noPlate = true;                             // painted whole (tools/art/castle/hall.mjs)
  r.far = [{ s: 'cs_aisle', p: 0.6, q: 0.8, y: -30 }];   // the aisle beyond the arches (tools/art/castle/far.mjs)
  r.solid(0, 27, 111, 29);                      // floor
  r.solid(0, 0, 111, 1);                        // vault
  r.solid(0, 2, 0, 21); r.solid(111, 2, 111, 11); r.solid(111, 18, 111, 21); // end walls, doors left open
  r.up(58, 26, 9, 26);                          // the great stair
  r.treads = 0;                                 // painted as 8 px treads (tools/art/hall.mjs)
  r.solid(67, 18, 111, 18); r.solid(67, 19, 72, 26); // gallery slab and the stair's mass
  r.air(91, 18, 95, 18); r.plat(91, 95, 18); r.up(88, 26, 9);   // the grating over the cloakroom stair: he drops through it, or takes the stair; it comes up flush in the gallery's floor
  r.plat(9, 13, 23); r.plat(43, 47, 23);       // stone brackets on the wall: the first step up from either end
  r.plat(17, 21, 19); r.plat(26, 30, 16); r.plat(35, 39, 19); // the chandeliers, hung well clear of anyone's head
  r.solid(1, 14, 12, 14);                       // high balcony
  r.plat(15, 18, 14); r.plat(21, 23, 14);
  r.plat(3, 7, 9);                              // the ringer's perch: too high for one jump from the balcony
  r.zone(6, 54, 27, { kinds: ['walker', 'mourner', 'walker', 'guard', 'rat'], max: 2, every: 240, from: 'edge' });
  r.zone(76, 108, 27, { kinds: ['guard', 'guard', 'mourner'], max: 2, every: 300, from: 'edge' });
  r.zone(70, 108, 18, { kinds: ['guard'], max: 1, every: 320, from: 'edge' });
  for (const x of [7, 19, 34, 41, 54]) r.ent('candle', x, 27);
  for (const x of [72, 82, 100, 106]) r.ent('candle', x, 18);   // the last stands clear of the gallery door, which opens onto this floor
  for (const x of [82, 99, 105]) r.ent('candle', x, 27);
  r.ent('candle', 4, 14);
  r.ent('chest', 5, 9, { item: 'claymore' });    // the best blade here is the one the Raven Step is needed for
  r.ent('relic', 107, 27, { abil: 'raven' });   // on the far side of the ground floor, among the gate corpses
  r.plat(76, 80, 24);                          // the porter's counter, in the cloakroom under the gallery
  r.ent('chest', 78, 24, { item: 'rapier' });
  r.ent('chest', 106, 18, { item: 'saber' });
  r.ent('seal', 110, 27, { text: 'A SEAL OF BLACK IRON BARS THE WAY.', needs: 'sigil' });
  r.door(0, 22, 1, 5, 'road', 164, 18, { leaf: { hinge: 38, top: 22 * TILE + 2, D: 36 } });   // the great door again, from inside (its kind is named on the road's side)
  r.door(111, 12, 1, 6, 'library', 1, 16, { leaf: { hinge: 112 * TILE - 38, top: 12 * TILE + 2 } });       // the gallery's east door
  r.door(111, 22, 1, 5, 'hall', 1, 27, { leaf: { hinge: 112 * TILE - 30, top: 22 * TILE + 2, frame: 'hall' } });         // the ground floor's east door, behind the seal (src/castle.js leads it on)
  return r;
}

// ------------------------------------------------------------------ Pell's Reading Room (the Library)
// One tall room of shelves off the gallery. Nothing is buried here, so nothing rises: the librarian, Master Aldric
// Pell, keeps the desk, buys what is brought to him and sells a few books, and his household hides in the stacks round
// it (src/lore.js: their things lie about the room to be read). A low case is the step up to the reading gallery.
function library() {
  const r = new Room('library', "Pell's Reading Room", 64, 19, { theme: 'library', music: 'hall', start: [2 * TILE + 8, 16 * TILE], mapX: 10, mapY: 0, mapW: 3, mapH: 1 });
  r.solid(0, 16, 63, 18);                       // floor
  r.solid(0, 0, 63, 1);                         // vault
  r.solid(0, 2, 0, 10); r.solid(63, 2, 63, 10); // end walls: the door from the hall gallery is in the west one, the way on to the cloister in the east
  r.plat(27, 31, 10);                          // the librarian's work gallery
  r.plat(35, 37, 13);                           // the top of a low bookcase
  r.plat(40, 60, 10);                           // the reading gallery
  for (const x of [8, 28, 46, 58]) r.ent('candle', x, 16);
  r.ent('candle', 44, 10); r.ent('candle', 56, 10);
  r.ent('npc', 18, 16, { who: 'librarian' });   // behind his desk
  r.ent('chest', 52, 10, { item: 'rimelance' });
  r.door(0, 11, 1, 5, 'hall', 110, 18, { leaf: { hinge: 30, top: 11 * TILE + 2 } });
  r.door(63, 11, 1, 5, 'hall', 110, 18, { leaf: { hinge: 64 * TILE - 30, top: 11 * TILE + 2 } });   // on into the stacks (src/castle.js leads it on)
  return r;
}

// ---- Stairs. A flight is an unbroken diagonal run of slope tiles of one kind; its foot is its lowest step. What it is
// depends on the floor its foot stands on, followed in the way the flight climbs, under it:
//  - a LEDGE when that floor is a way of its own: it reaches a doorway or a chest (or a relic, vessel, font or wayring),
//    runs on for STAND_UNDER tiles past the flight's head, or drops away once it is a stand's width under the steps
//    (STAND_UNDER tiles in, where they are four rows over it). He walks on past its foot and under it; he gets onto it
//    only by jumping onto it (or stepping off the landing at its head onto it), and drops through it with down and jump.
//  - a LANDING when that floor only runs on, under the flight, to the head of the next flight down (a switchback), and
//    no doorway or other flight opens onto the floor on the near side of its foot (nobody comes in there wanting the
//    way down). The flight is the way up and he walks onto it by himself; but when he has just come down it, he walks
//    back under it. With a way onto the near side instead, it is a ledge.
//  - otherwise a BRIDGE: built solid under its steps (a ramp), or that floor ends in a drop at its foot or in a bare nook
//    under it. It is the way between two floors and he simply walks it.
// flightAt(r, x, y): 'ledge', 'landing', 'bridge', or null when (x, y) is no slope; cached on the room until its grid changes.
export const STAND_UNDER = 5;
const KINDS = [null, 'bridge', 'landing', 'ledge'], THINGS = ['chest', 'relic', 'vessel', 'save', 'warp'];
export function flightAt(r, x, y) {
  const t = r.at(x, y); if (t !== T.UP && t !== T.DOWN) return null;
  if (y < 0 || y >= r.h) { const d = t === T.UP ? 1 : -1, k = y < 0 ? y : y - r.h + 1; x += d * k; y -= k; if (r.at(x, y) !== t) return 'bridge'; }   // a step of it past the room's edge: the kind it has inside
  if (!r.fl || r.flG !== r.g) { r.fl = new Uint8Array(r.w * r.h); r.flG = r.g; }   // 0 not yet known, else an index into KINDS
  const i = y * r.w + x; if (!r.fl[i]) {
    const d = t === T.UP ? 1 : -1; let fx = x, fy = y, n = 0; while (r.at(fx - d, fy + 1) === t) { fx -= d; fy++; }   // down to its foot
    for (let cx = fx, cy = fy; r.at(cx, cy) === t; cx += d, cy--) n++;
    const v = flightKind(r, fx, fy, d, n); for (let k = 0; k < n; k++) r.fl[(fy - k) * r.w + fx + d * k] = v;
  }
  return KINDS[r.fl[i]];
}
// A DECK head (deckHead(r, x, y)): the head of a flight (of any kind) that comes up into a floor running on both ways,
// past its head and back over its second step (a stair tower's deck, a gangway from door to door): the one place a
// flight's head is flush in a floor that goes on behind it. Walked along, that floor goes straight across the head; he
// goes down the flight from it only by DOWN and jump (as from a ledge), and walks up it from its foot and off its head
// as ever (src/world.js floorAt, src/player.js). tools/check_stairs.mjs lists every one.
export function deckHead(r, x, y) {
  const t = r.at(x, y); if (t !== T.UP && t !== T.DOWN) return false;
  const d = t === T.UP ? 1 : -1; if (r.at(x + d, y - 1) === t || r.at(x - d, y + 1) !== t || y < 0 || y >= r.h) return false;   // the head, with a second step under it
  flightAt(r, x, y); if (!r.dk || r.dkFl !== r.fl) { r.dk = new Map(); r.dkFl = r.fl; }
  const i = y * r.w + x; if (r.dk.has(i)) return r.dk.get(i);
  const floor = (cx) => { const u = r.at(cx, y); return (u === T.PLAT || u === T.SOLID) && [1, 2, 3].every((h) => r.at(cx, y - h) !== T.SOLID); };
  const v = floor(x + d) && floor(x - d);
  r.dk.set(i, v); return v;
}
function flightKind(r, fx, fy, d, n) {
  const u = alongFloor(r, fx, fy, d, n, d);
  if (u.end === 'door' || u.end === 'thing') return 3;
  if (u.end === 'wall') return u.k >= n + STAND_UNDER ? 3 : 1;    // a floor of its own past the head, or a bare nook (or a ramp, built solid)
  if (u.end === 'drop') return u.k >= STAND_UNDER ? 3 : 1;        // a way down from under the flight, or its foot at a landing's end
  if (u.k >= n + STAND_UNDER) return 3;                           // on to another flight, past a floor of its own
  const near = alongFloor(r, fx, fy, d, n, -d, 1).end;            // across a landing to the next flight down: can he come onto it from the near side?
  return near === 'door' || near === 'slope' ? 3 : 2;
}
// the floor under the foot of a flight (foot fx, fy; it climbs toward d; n steps), followed toward dir from k0 tiles
// out: what ends it ('wall', 'drop', 'slope': another flight, 'door', 'thing') and how many tiles on. It steps up or down a row or three
// (a block he hops), stays under the flight's head, and what is built right under a step above the foot is the
// flight's own body, not a floor.
function alongFloor(r, fx, fy, d, n, dir, k0 = 0) {
  const own = (cx, y) => (cx - fx) * d === fy - y && fy - y >= 0 && fy - y < n;
  const stand = (cx, y) => !own(cx, y) && !(cx !== fx && own(cx, y - 1)) && r.at(cx, y) !== T.AIR && [1, 2, 3, 4].every((h) => r.at(cx, y - h) !== T.SOLID);
  const door = (cx, Y) => r.doors.some((o) => o.y + o.h === Y && cx * TILE >= o.x - TILE && cx * TILE < o.x + o.w + TILE);
  const thing = (cx, y) => r.ents.some((e) => THINGS.includes(e.type) && Math.floor(e.x / TILE) === cx && Math.round(e.y / TILE) === y);
  for (let k = k0, f = fy + 1; ; k++) {
    const cx = fx + dir * k; let nf = null;
    for (const h of [0, -1, 1, -2, 2, -3, 3]) if (f + h > fy - n + 1 && stand(cx, f + h)) { nf = f + h; break; }
    if (nf === null) return { end: [1, 2, 3, 4].some((h) => r.at(cx, f - h) === T.SOLID) ? 'wall' : 'drop', k };
    f = nf; const g = r.at(cx, f);
    if (door(cx, f * TILE)) return { end: 'door', k }; if (thing(cx, f)) return { end: 'thing', k };
    if (g === T.UP || g === T.DOWN) return { end: 'slope', k };
  }
}

export const ROOMS = { road: road(), hall: hall(), library: library() };

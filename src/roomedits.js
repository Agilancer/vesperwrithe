// Changes made to rooms in the room editor (edit/, docs/ROOM_EDITOR.md), laid over what each room's own code builds.
// The castle's plan (which rooms, where, and the doorways between them) stays as the code makes it. An edit replaces whole
// lists of what stands in a room, and may redraw its collision and change its look:
//   props  [{ ref, x, y, layer, flip, dim, at }]        pieces of an area library (src/areakit.js r.props)
//   feats  [{ k, x, y, atlas, layer, flip, flame }]     set pieces and the tileset's furnishings; { k: 'col', x, y0, y1 } a column
//   deco   [{ k, x, y, layer, flip }]                   the area's own props (atlas deco_<area>) set by hand instead of by the seed
//   over   [{ k, x, y, flip }]                          what is laid over the ground in the Gallowswood (tufts, roots: tileset frames)
//   poles  [{ x, y0, y1, c }]                           scaffold standards (a designed room)
//   spawns [{ kind, x, y, opt, sp, x0, x1, lv }]        the foes' places (src/enemies.js makeSlots)
//   zones  [{ x0, x1, y, kinds, max, from, deck, lv }]  stretches along which the seed stands foes (an empty list: none)
//   ents   [{ type, x, y, ... }]                        chests, candles, signs, shrines, vessels, sentries (src/rooms.js r.ent)
//   walls  [{ k, x0, y0, x1, y1, dim, z }]              the back wall by region, in tiles (k: a surface, 'key' or 'area:key')
//   bands  [{ k, x0, x1, y, dim, dx }]                  strips of architecture on the back wall (k: a parallax picture)
//   par    [{ k, p, y, dim, drift, ground, dx }]        the layers behind the room, far to near
//   bars   [{ kind, x0, y0, x1, y1, needs, text, look }] barriers in tiles (src/castle.js GATES: a grate, a portcullis, a seal,
//                                                       a false wall, a spirit wall, a veil of dark, a gaol or throne seal; 'phobos'
//                                                       a city's grille, drawn as its look): shut till he has what it needs
//   rings  [{ x, y }]                                   grapple rings (px)
//   bridges [{ x0, x1, y }]                             a floor that gives way under him (px; one a room: src/enemies.js r.bridge)
//   cracks [{ x0, y0, x1, y1 }]                         a cracked floor the dive breaks (tiles; one a room: r.crack)
//   liquids [{ kind, x0, y0, x1, y1 }]                  water or lava, in tiles
//   plats  [{ x, y, k }]                                what the ledge whose run holds tile (x, y) is painted as: a library's
//                                                       plats picture ('key' or 'area:key'), or in a grown room '#plain' (the
//                                                       tileset's own ledge) or '#q<i>' (the area's kind i, tools/art/plats.mjs)
//   plate  [{ k, x, y, a, sill, lancet, inner, corbel }]       the district's landmark plate's pieces set by hand instead of by its bays
//                                                       (src/plates.js PIECES: a standard, a window, a rose, the crown niche, a
//                                                       pillar; x, y their top left in px; a: a standard's hanging, 736 or 832)
//   tiles  [[x, y, n, t]]                               collision: n cells along row y from column x made t (src/rooms.js T;
//                                                       5, BARRIER: a barrier, solid as masonry but never painted: an unseen wall)
//   look   { fog, wallDim, skin, backF, fillF, moon, plate, stairMat }   the room's air and dress (null: none; plate false: no
//                                                       landmark plate; backF 'none': no back wall, so the layers behind show
//                                                       through; stairMat 'stone', 'timber' or 'iron': what a designed room's
//                                                       flights are built of, src/stairart.js)
// A key the edit does not name is left as the code built it. `base` is a fingerprint of what the code built when the edit
// was made: if the room's code has changed since, the edit still applies, and the editor and the console say so.
// This file is written by `node tools/room_import.mjs <save.json>` or by the editor's Publish button (edit/io.js keeps the
// EDITS block plain JSON between its two marks); do not edit it by hand.
export const EDITS = {};   // end of EDITS

export const EDIT_KEYS = ['props', 'par', 'bands', 'spawns', 'ents', 'walls', 'feats', 'deco', 'over', 'zones', 'poles', 'bars', 'rings', 'bridges', 'cracks', 'liquids', 'plats', 'plate', 'tiles', 'look'];
export const LOOK_KEYS = ['fog', 'wallDim', 'skin', 'backF', 'fillF', 'moon', 'plate', 'stairMat'];
const TILE = 16, PLAT = 2;
// a barrier the room editor paints as a kind of collision: the cell is solid (r.g), marked a barrier (r.bm 1, so the painter
// leaves it open and nothing is drawn there) and kept in r.barrier, the cells painted so
export const BARRIER = 5;
// the keys a room keeps otherwise than as a list of its own (a single bridge, a single crack, its ledges' kinds by run): what
// the editor and an edit see of them. sync(r) puts them back where the game reads them.
const VIEW = {
  bridges: (r) => (r.bridge ? [r.bridge] : []),
  cracks: (r) => (r.crack ? [r.crack] : []),
  plats: (r) => Object.entries(r.pl || {}).map(([key, k]) => { const [x, y] = key.split(',').map(Number); return { x, y, k }; }),
};
export const LIVE_KEY = 'vesperwrithe-roomedit-live';
// the lists the first editor wrote: an edit naming only these has the same base as it had then
const FIRST = ['props', 'par', 'bands', 'spawns', 'ents'];
const clone = (o) => JSON.parse(JSON.stringify(o));
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
const hashBytes = (a) => { let h = 2166136261; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return (h >>> 0).toString(36); };
// does an edit name key k (a list, or the look's object)?
export const names = (E, k) => !!E && E[k] != null && (k === 'look' ? typeof E[k] === 'object' && !Array.isArray(E[k]) : Array.isArray(E[k]));
// what the room's own code built, for the keys an edit can replace (the seed's props are worked out where they are painted,
// src/world.js decoList; the collision is the grid itself, r.codeGrid; the look is r.codeLook)
export const baseOf = (r) => { const o = {}; for (const k of EDIT_KEYS) { const v = VIEW[k] ? VIEW[k](r) : r[k]; if (k === 'tiles') o.tiles = []; else if (k !== 'look' && k !== 'deco' && k !== 'plate' && v) o[k] = clone(v); } return o; };
export const lookOf = (r) => ({ fog: r.fog ?? null, wallDim: r.wallDim ?? null, skin: r.skin ? clone(r.skin) : null, backF: r.backF ?? null, fillF: r.fillF ?? null, moon: r.moon ? clone(r.moon) : null, plate: !r.noPlate, stairMat: r.stairMat ?? null });
// The fingerprint an edit's base is checked against: what the code built of the first editor's five lists, and of each
// other key the edit names (the grid, for its collision).
export function printOf(r, E) {
  const o = {}, B = r.codeBase || {}; for (const k of FIRST) if (B[k] !== undefined) o[k] = B[k];
  for (const k of EDIT_KEYS) { if (FIRST.includes(k) || k === 'deco' || k === 'plate' || !names(E, k)) continue;
    o[k] = k === 'tiles' ? (r.codeGrid ? hashBytes(r.codeGrid) : '') : k === 'look' ? r.codeLook || null : B[k] ?? null; }
  return hash(JSON.stringify(o));
}
export const fingerprint = (r) => printOf(r, null);

// the editor's unsaved work, tried in the game with ?edits (the editor's Play button): read once, at boot
let live = null;
try { if (typeof location !== 'undefined' && new URLSearchParams(location.search).has('edits')) live = JSON.parse(localStorage.getItem(LIVE_KEY) || 'null'); } catch (e) { live = null; }
export const editOf = (id) => (live && live[id]) || EDITS[id] || null;

// Called by a room once its own code has built it (src/castle.js CastleRoom.build; a room painted whole the first time it is
// entered, src/world.js enterRoom): what the code built is kept beside the room (codeBase, codeGrid, codeLook), then the
// edit is laid over it.
export function applyEdits(r) {
  keepCode(r);
  const E = editOf(r.id); if (!E) return;
  if (E.base && E.base !== printOf(r, E) && typeof console !== 'undefined') console.warn(`room ${r.id}: its code has changed since it was edited in the room editor (the edit is laid over it all the same)`);
  for (const k of EDIT_KEYS) if (k !== 'deco' && k !== 'plate' && k !== 'tiles' && k !== 'look' && names(E, k)) r[k] = clone(E[k]);
  if (names(E, 'deco')) { r.deco = clone(E.deco); r.decoSet = true; }
  if (names(E, 'plate')) { r.plate = clone(E.plate); r.plateSet = true; }
  if (names(E, 'tiles')) setTiles(r, E.tiles);
  if (names(E, 'look')) setLook(r, E.look);
  sync(r);
}
export function keepCode(r) {
  r.codeBase = baseOf(r); r.codeFp = fingerprint(r); r.codeLook = lookOf(r);
  if (r.g) r.codeGrid = r.g.slice(); if (r.bm) r.codeBm = r.bm.slice();
  if (r.stairLands) r.codeLands = r.stairLands.slice(); if (r.newFlights) r.codeFlights = r.newFlights.slice();
  for (const k of Object.keys(VIEW)) r[k] = clone(r.codeBase[k] || []);
  r.codeBars = (r.bars || []).slice();   // (a barrier's needs may be worked out by its code: a function, which no edit can hold)
}
// the run of ledge (T.PLAT) that holds tile (x, y), by its first tile ('x0,y', as src/areakit.js r.pl keys it), or null
export function runKey(r, x, y) {
  const W = r.w, g = r.g; if (!g || !(x >= 0 && x < W && y >= 0 && y < r.h) || g[y * W + x] !== PLAT) return null;
  while (x > 0 && g[y * W + x - 1] === PLAT) x--; return x + ',' + y;
}
// The editor's lists put back where the game reads them (the bridge, the crack, the ledges' kinds by run), and the cells the
// painter and the stair planner keep clear of marked again (r.bm: 1 a barrier, 2 a false wall, 3 a bridge, 4 a crack): from
// the code's marks less the cells the collision changed, then, once the barriers, the crack or the bridge differ from the
// code's, the code's own marks of them taken off and theirs put on.
export function sync(r) {
  marks(r);
  if (r.barrier && r.bm) for (let i = 0; i < r.barrier.length; i++) if (r.barrier[i]) r.bm[i] = 1;   // the barriers painted as collision, whatever else moved
}
function marks(r) {
  r._placed = null;   // (where the plate's pieces stand, src/plates.js placed: worked out again from the grid and r.plate)
  for (const b of r.bars || []) if (b && b.needs == null) { const c = (r.codeBars || []).find((q) => typeof q.needs === 'function' && q.kind === b.kind && (q.look || '') === (b.look || '')); if (c) b.needs = c.needs; }
  if (r.bridges) r.bridge = r.bridges[0] || null;
  if (r.cracks) r.crack = r.cracks[0] || null;
  if (r.plats && (r.pl || r.plats.length)) { const m = {}; for (const q of r.plats) { const key = q && runKey(r, q.x, q.y); if (key && !(key in m)) m[key] = q.k; } r.pl = m; r.platK = null; r.platN = 0; }
  if (!r.bm || !r.codeBm || !r.codeGrid || r.codeGrid.length !== r.g.length) return;
  const W = r.w, H = r.h, B = r.codeBase || {}, bm = r.bm;
  bm.set(r.codeBm); for (let i = 0; i < bm.length; i++) if (r.g[i] !== r.codeGrid[i]) bm[i] = 0;
  const same = (k) => JSON.stringify(r[k] || []) === JSON.stringify(B[k] || []);
  if (same('bars') && same('cracks') && same('bridges')) return;
  const box = (x0, y0, x1, y1, f) => { for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) f(y * W + x); };
  const off = (...v) => (i) => { if (v.includes(bm[i])) bm[i] = 0; }, on = (v) => (i) => { bm[i] = v; };
  const span = (q, f) => box(Math.floor(q.x0 / TILE), Math.floor(q.y / TILE), Math.ceil(q.x1 / TILE) - 1, Math.floor(q.y / TILE), f);
  for (const b of B.bars || []) box(b.x0, b.y0, b.x1, b.y1, off(1, 2));
  for (const c of B.cracks || []) box(c.x0, c.y0, c.x1, c.y1, off(4));
  for (const q of B.bridges || []) span(q, off(3));
  for (const b of r.bars || []) box(b.x0, b.y0, b.x1, b.y1, on(b.kind === 'fake' ? 2 : 1));
  for (const c of r.cracks || []) box(c.x0, c.y0, c.x1, c.y1, on(4));
  for (const q of r.bridges || []) span(q, on(3));
}
// The collision as the code built it with runs laid over it (a cell an edit sets is a plain cell: no barrier, no crack),
// and what is worked out from the grid kept up with it: the stairs' landings and flights, the ledges' kinds, the seed's props.
export function setTiles(r, runs) {
  if (!r.codeGrid) return;
  const W = r.w, H = r.h; r.g.set(r.codeGrid); if (r.bm && r.codeBm) r.bm.set(r.codeBm);
  if (!r.barrier || r.barrier.length !== r.g.length) r.barrier = new Uint8Array(r.g.length); else r.barrier.fill(0);
  for (const q of runs || []) { const [x, y, n, t] = q; if (!(t >= 0 && t <= BARRIER) || !(y >= 0 && y < H)) continue;
    for (let i = 0; i < n; i++) { const X = x + i, j = y * W + X; if (X < 0 || X >= W) continue; const b = t === BARRIER; r.g[j] = b ? 1 : t; r.barrier[j] = b ? 1 : 0; if (r.bm) r.bm[j] = b ? 1 : 0; } }
  r.tiles = clone(runs || []); r.fl = null; r.platK = null; r.platN = 0;
  if (!r.decoSet) r.deco = null;
  if (r.codeLands) r.stairLands = r.codeLands.filter(([a, b, y]) => { for (let x = a; x <= b; x++) if (r.g[y * W + x] !== 2) return false; return true; });
  if (r.codeFlights) r.newFlights = r.codeFlights.filter((f) => { const t = r.g[f.y * W + f.x]; return t === 3 || t === 4; });
}
// The look as the code made it with the edit's own values over it: null takes a thing away (fog: none, so the night shows),
// a skin's fields are laid over the code's skin one by one, plate false leaves the landmark plate off.
export function setLook(r, L) {
  const C = r.codeLook || lookOf(r); r.look = L ? clone(L) : undefined; delete r._stairLook;   // (src/stairart.js keeps a room's stair look once worked out)
  for (const k of LOOK_KEYS) {
    const v = L && k in L ? L[k] : C[k];
    if (k === 'plate') { if (v === false) r.noPlate = true; else delete r.noPlate; continue; }
    if (k === 'skin') { const s = L && L.skin && typeof L.skin === 'object' ? { ...(C.skin || {}), ...L.skin } : C.skin; if (s) { r.skin = { ...s }; for (const q of Object.keys(r.skin)) if (r.skin[q] === null) delete r.skin[q]; } else delete r.skin; continue; }
    if (v === null || v === undefined) delete r[k]; else r[k] = clone(v);
  }
}
// collision runs: where the grid g differs from the code's, row by row, each run of one kind of cell
export function runsOf(r) {
  const out = [], W = r.w, H = r.h, c = r.codeGrid; if (!c) return out;
  const k = (i) => kindAt(r, i);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (k(i) === c[i]) continue;
    const t = k(i); let n = 1; while (x + n < W && k(i + n) === t && k(i + n) !== c[i + n]) n++; out.push([x, y, n, t]); x += n - 1; }
  return out;
}
// the kind of collision cell i is, as the editor paints it: the grid's, or BARRIER for a barrier painted so
export const kindAt = (r, i) => (r.barrier && r.barrier[i] ? BARRIER : r.g[i]);

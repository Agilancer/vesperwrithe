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
//   tiles  [[x, y, n, t]]                               collision: n cells along row y from column x made t (src/rooms.js T)
//   look   { fog, wallDim, skin, backF, fillF, moon, plate }   the room's air and dress (null: none; plate false: no landmark plate;
//                                                       backF 'none': no back wall, so the layers behind show through)
// A key the edit does not name is left as the code built it. `base` is a fingerprint of what the code built when the edit
// was made: if the room's code has changed since, the edit still applies, and the editor and the console say so.
// This file is written by `node tools/room_import.mjs <save.json>` or by the editor's Publish button (edit/io.js keeps the
// EDITS block plain JSON between its two marks); do not edit it by hand.
export const EDITS = {};   // end of EDITS

export const EDIT_KEYS = ['props', 'par', 'bands', 'spawns', 'ents', 'walls', 'feats', 'deco', 'over', 'zones', 'poles', 'tiles', 'look'];
export const LOOK_KEYS = ['fog', 'wallDim', 'skin', 'backF', 'fillF', 'moon', 'plate'];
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
export const baseOf = (r) => { const o = {}; for (const k of EDIT_KEYS) { if (k === 'tiles') o.tiles = []; else if (k !== 'look' && k !== 'deco' && r[k]) o[k] = clone(r[k]); } return o; };
export const lookOf = (r) => ({ fog: r.fog ?? null, wallDim: r.wallDim ?? null, skin: r.skin ? clone(r.skin) : null, backF: r.backF ?? null, fillF: r.fillF ?? null, moon: r.moon ? clone(r.moon) : null, plate: !r.noPlate });
// The fingerprint an edit's base is checked against: what the code built of the first editor's five lists, and of each
// other key the edit names (the grid, for its collision).
export function printOf(r, E) {
  const o = {}, B = r.codeBase || {}; for (const k of FIRST) if (B[k] !== undefined) o[k] = B[k];
  for (const k of EDIT_KEYS) { if (FIRST.includes(k) || k === 'deco' || !names(E, k)) continue;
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
  for (const k of EDIT_KEYS) if (k !== 'deco' && k !== 'tiles' && k !== 'look' && names(E, k)) r[k] = clone(E[k]);
  if (names(E, 'deco')) { r.deco = clone(E.deco); r.decoSet = true; }
  if (names(E, 'tiles')) setTiles(r, E.tiles);
  if (names(E, 'look')) setLook(r, E.look);
}
export function keepCode(r) {
  r.codeBase = baseOf(r); r.codeFp = fingerprint(r); r.codeLook = lookOf(r);
  if (r.g) r.codeGrid = r.g.slice(); if (r.bm) r.codeBm = r.bm.slice();
  if (r.stairLands) r.codeLands = r.stairLands.slice(); if (r.newFlights) r.codeFlights = r.newFlights.slice();
}
// The collision as the code built it with runs laid over it (a cell an edit sets is a plain cell: no barrier, no crack),
// and what is worked out from the grid kept up with it: the stairs' landings and flights, the ledges' kinds, the seed's props.
export function setTiles(r, runs) {
  if (!r.codeGrid) return;
  const W = r.w, H = r.h; r.g.set(r.codeGrid); if (r.bm && r.codeBm) r.bm.set(r.codeBm);
  for (const q of runs || []) { const [x, y, n, t] = q; if (!(t >= 0 && t <= 4) || !(y >= 0 && y < H)) continue;
    for (let i = 0; i < n; i++) { const X = x + i; if (X < 0 || X >= W) continue; r.g[y * W + X] = t; if (r.bm) r.bm[y * W + X] = 0; } }
  r.tiles = clone(runs || []); r.fl = null; r.platK = null; r.platN = 0;
  if (!r.decoSet) r.deco = null;
  if (r.codeLands) r.stairLands = r.codeLands.filter(([a, b, y]) => { for (let x = a; x <= b; x++) if (r.g[y * W + x] !== 2) return false; return true; });
  if (r.codeFlights) r.newFlights = r.codeFlights.filter((f) => { const t = r.g[f.y * W + f.x]; return t === 3 || t === 4; });
}
// The look as the code made it with the edit's own values over it: null takes a thing away (fog: none, so the night shows),
// a skin's fields are laid over the code's skin one by one, plate false leaves the landmark plate off.
export function setLook(r, L) {
  const C = r.codeLook || lookOf(r); r.look = L ? clone(L) : undefined;
  for (const k of LOOK_KEYS) {
    const v = L && k in L ? L[k] : C[k];
    if (k === 'plate') { if (v === false) r.noPlate = true; else delete r.noPlate; continue; }
    if (k === 'skin') { const s = L && L.skin && typeof L.skin === 'object' ? { ...(C.skin || {}), ...L.skin } : C.skin; if (s) { r.skin = { ...s }; for (const q of Object.keys(r.skin)) if (r.skin[q] === null) delete r.skin[q]; } else delete r.skin; continue; }
    if (v === null || v === undefined) delete r[k]; else r[k] = clone(v);
  }
}
// collision runs: where the grid g differs from the code's, row by row, each run of one kind of cell
export function runsOf(r) {
  const out = [], W = r.w, H = r.h, g = r.g, c = r.codeGrid; if (!c) return out;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (g[i] === c[i]) continue;
    const t = g[i]; let n = 1; while (x + n < W && g[i + n] === t && g[i + n] !== c[i + n]) n++; out.push([x, y, n, t]); x += n - 1; }
  return out;
}

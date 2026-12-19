// Changes made to rooms in the room editor (edit/, docs/ROOM_EDITOR.md), laid over what each room's own code
// builds. The castle's plan and every room's collision grid stay as the code makes them; an edit only replaces the lists
// of what stands in a room:
//   props  [{ ref, x, y, layer, flip, dim, at }]   pieces of an area library (src/areakit.js r.props; a designed room only)
//   par    [{ k, p, y, dim, drift, ground, dx }]  the layers behind the room          (src/areakit.js r.par)
//   bands  [{ k, x0, x1, y, dim, dx }]            strips of architecture on the back wall (src/areakit.js r.bands)
//   spawns [{ kind, x, y, opt }]                   the foes' places                         (src/enemies.js makeSlots)
//   ents   [{ type, x, y, ... }]                   chests, candles, signs, shrines, vessels, sentries (src/rooms.js r.ent)
// A list the edit does not name is left as the code built it. `base` is a fingerprint of what the code built when the edit
// was made: if the room's code has changed since, the edit still applies, and the editor says so.
// This file is written by `node tools/room_import.mjs <save.json>` or by the editor's Publish button (edit/io.js keeps the
// EDITS block plain JSON between its two marks); do not edit it by hand.
export const EDITS = {};   // end of EDITS

export const EDIT_KEYS = ['props', 'par', 'bands', 'spawns', 'ents'];
export const LIVE_KEY = 'vesperwrithe-roomedit-live';
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
// what the room's own code built, for the lists an edit can replace
export const baseOf = (r) => { const o = {}; for (const k of EDIT_KEYS) if (r[k]) o[k] = JSON.parse(JSON.stringify(r[k])); return o; };
export const fingerprint = (r) => hash(JSON.stringify(baseOf(r)));

// the editor's unsaved work, tried in the game with ?edits (the editor's Play button): read once, at boot
let live = null;
try { if (typeof location !== 'undefined' && new URLSearchParams(location.search).has('edits')) live = JSON.parse(localStorage.getItem(LIVE_KEY) || 'null'); } catch (e) { live = null; }

// called by a room once its own code has built it (src/castle.js CastleRoom.build)
export function applyEdits(r) {
  r.codeBase = baseOf(r); r.codeFp = fingerprint(r);
  const E = (live && live[r.id]) || EDITS[r.id]; if (!E) return;
  if (E.base && E.base !== r.codeFp && typeof console !== 'undefined') console.warn(`room ${r.id}: its code has changed since it was edited in the room editor (the edit is laid over it all the same)`);
  for (const k of EDIT_KEYS) if (Array.isArray(E[k])) r[k] = JSON.parse(JSON.stringify(E[k]));
}

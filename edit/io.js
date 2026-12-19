// The room editor's file work, shared by the page (edit/roomedit.js, its Publish button) and the command line
// (tools/room_import.mjs): checking a save, merging it into src/roomedits.js, and writing that file back. No DOM, no fs.
export const FORMAT = 'vesperwrithe-room-edits', VERSION = 1, EDITS_PATH = 'src/roomedits.js';
const ZOMBIES = ['walker', 'mourner', 'guard'];
const THINGS = ['chest', 'candle', 'brazier', 'sign', 'vessel', 'save', 'warp', 'relic', 'seal', 'foe', 'boss', 'folk', 'npc', 'canvas', 'div', 'audio'];
const isN = (v) => typeof v === 'number' && Number.isFinite(v);
const RE = /export const EDITS = (\{[\s\S]*?\});   \/\/ end of EDITS/;

// the areas whose libraries a save names (to load their manifests before checking it)
export function areasOf(rooms, ROOMS) {
  const s = new Set();
  for (const [id, E] of Object.entries(rooms || {})) { const r = ROOMS[id]; if (!r) continue; if (r.theme) s.add(r.theme);
    for (const p of (E && E.props) || []) if (p && typeof p.ref === 'string' && p.ref.includes(':')) s.add(p.ref.split(':')[0]); }
  return [...s];
}
// Is every room, piece, foe and thing in a save one the game knows? ctx: { ROOMS, KINDS, manifest(area) -> groups | null }
// (the manifests already loaded). Returns { errs, notes }: errors stop a save going in, notes are for a look.
export function checkRooms(rooms, ctx, EDIT_KEYS) {
  const { ROOMS, KINDS, manifest } = ctx, errs = [], notes = [];
  for (const [id, E] of Object.entries(rooms || {})) {
    const r = ROOMS[id], bad = (m) => errs.push(`${id}: ${m}`);
    if (!r || !r.gen) { bad('no such room (the editor edits the castle\'s and the city\'s rooms)'); continue; }
    if (!E || typeof E !== 'object' || Array.isArray(E)) { bad('not an object'); continue; }
    r.at(0, 0);
    for (const k of Object.keys(E)) if (k !== 'base' && !EDIT_KEYS.includes(k)) bad(`"${k}" is not a list the editor writes`);
    for (const k of EDIT_KEYS) if (k in E && !Array.isArray(E[k])) bad(`${k} must be a list`);
    if (E.base && E.base !== r.codeFp) notes.push(`${id}: its code has changed since this edit was made; check it in the editor`);
    const W = r.w * 16, H = r.h * 16, inRoom = (o, what) => { if (!isN(o.x) || !isN(o.y)) bad(`${what}: x and y must be numbers`); else if (o.x < -64 || o.x > W + 64 || o.y < -64 || o.y > H + 64) bad(`${what} at ${o.x},${o.y} is outside the room (${W} × ${H} px)`); };
    (E.props || []).forEach((p, i) => {
      const what = `piece ${i + 1} (${p && p.ref})`; if (!p || typeof p.ref !== 'string') return bad(`piece ${i + 1}: no ref`);
      inRoom(p, what);
      const c = p.ref.indexOf(':'), a = c < 0 ? r.theme : p.ref.slice(0, c), [g, k] = (c < 0 ? p.ref : p.ref.slice(c + 1)).split('/'), M = manifest(a);
      if (!M) bad(`${what}: no library for area "${a}"`); else if (!M[g] || !M[g][k]) bad(`${what}: not in ${a}'s library`);
      if (p.layer !== undefined && !['back', 'mid', 'front'].includes(p.layer)) bad(`${what}: layer must be back, mid or front`);
      if (p.dim !== undefined && (!isN(p.dim) || p.dim < 0 || p.dim > 1)) bad(`${what}: dim must be 0..1`);
    });
    for (const L of ['par', 'bands']) (E[L] || []).forEach((q, i) => { const M = manifest(r.theme); if (!q || !M || !M.parallax || !M.parallax[q.k]) bad(`${L} ${i + 1}: "${q && q.k}" is not one of ${r.theme}'s parallax layers`); });
    (E.spawns || []).forEach((s, i) => { const what = `foe ${i + 1} (${s && s.kind})`; if (!s || !(KINDS[s.kind] || ZOMBIES.includes(s.kind))) return bad(`${what}: no such kind`); inRoom(s, what); });
    (E.ents || []).forEach((e, i) => {
      const what = `thing ${i + 1} (${e && e.type})`; if (!e || !THINGS.includes(e.type)) return bad(`${what}: no such type`); inRoom(e, what);
      if (e.type === 'foe' && !(KINDS[e.kind] || ZOMBIES.includes(e.kind))) bad(`${what}: no such foe kind "${e.kind}"`);
      if (e.type === 'chest' && typeof e.item !== 'string') bad(`${what}: a chest needs an item`);
      if (e.type === 'sign' && typeof e.text !== 'string') bad(`${what}: a sign needs text`);
    });
    const chests = (E.ents || []).filter((e) => e && e.type === 'chest').map((e) => e.item), dupe = chests.find((c, i) => chests.indexOf(c) !== i);
    if (dupe) notes.push(`${id}: two chests of "${dupe}": they are one chest to the save (opening one opens both)`);
  }
  return { errs, notes };
}
// the edits a src/roomedits.js holds
export function readEdits(text) { const m = text.match(RE); if (!m) throw new Error(EDITS_PATH + ': could not find the EDITS block'); return JSON.parse(m[1]); }
// a save laid over what is there: a room in the save replaces its entry; one with no lists ({}) is taken out
export function mergeEdits(cur, rooms, EDIT_KEYS) {
  const next = { ...cur };
  for (const [id, E] of Object.entries(rooms)) { const keep = EDIT_KEYS.filter((k) => Array.isArray(E[k])); if (!keep.length) delete next[id]; else { next[id] = { base: E.base || '' }; for (const k of keep) next[id][k] = E[k]; } }
  return next;
}
// src/roomedits.js with its EDITS block written anew: plain JSON, one room to a block and one item to a line
export function writeEdits(text, next, EDIT_KEYS) {
  if (!RE.test(text)) throw new Error(EDITS_PATH + ': could not find the EDITS block');
  const ids = Object.keys(next).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const body = ids.map((id) => {
    const E = next[id], parts = [`    "base": ${JSON.stringify(E.base || '')}`];
    for (const k of EDIT_KEYS) if (E[k]) parts.push(`    ${JSON.stringify(k)}: [${E[k].length ? '\n' + E[k].map((o) => '      ' + JSON.stringify(o)).join(',\n') + '\n    ' : ''}]`);
    return `  ${JSON.stringify(id)}: {\n${parts.join(',\n')}\n  }`;
  }).join(',\n');
  return text.replace(RE, () => `export const EDITS = {${body ? '\n' + body + '\n' : ''}};   // end of EDITS`);
}

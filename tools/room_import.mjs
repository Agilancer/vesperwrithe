// Apply a save from the room editor (tools/roomedit/index.html) to the repo:
//   node tools/room_import.mjs <room-edits.json> [--dry]
// Each room in the file replaces that room's entry in src/roomedits.js (an entry {} takes the room back to its code);
// rooms the file does not name are left as they are. Every piece, foe and thing is checked first: a piece must be in its
// area's library, a foe a kind the game knows, a thing a type the game draws. See docs/ROOM_EDITOR.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOMS } from '../src/rooms.js';
import '../src/castle.js';
import '../src/town.js';
import '../src/phobos.js';
import '../src/woods.js';
import { KINDS } from '../src/foes/index.js';
import { EDITS, EDIT_KEYS } from '../src/roomedits.js';

const FORMAT = 'vesperwrithe-room-edits', ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(ROOT, 'src', 'roomedits.js');
const [file, ...flags] = process.argv.slice(2), dry = flags.includes('--dry');
if (!file) { console.error('usage: node tools/room_import.mjs <room-edits.json> [--dry]'); process.exit(1); }
const src = JSON.parse(fs.readFileSync(file, 'utf8'));
if (src.format !== FORMAT || typeof src.rooms !== 'object') { console.error(`${file} is not a room editor save (format "${FORMAT}")`); process.exit(1); }
if ((src.version || 1) > 1) { console.error(`${file} is format version ${src.version}; this importer reads version 1`); process.exit(1); }

const ZOMBIES = ['walker', 'mourner', 'guard'], THINGS = ['chest', 'candle', 'brazier', 'sign', 'vessel', 'save', 'warp', 'relic', 'seal', 'foe', 'boss', 'folk', 'npc', 'canvas', 'div', 'audio'];
const mans = {};
const manifest = (a) => { if (!(a in mans)) { try { mans[a] = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', a, 'manifest.json'), 'utf8')).groups; } catch (e) { mans[a] = null; } } return mans[a]; };
const isN = (v) => typeof v === 'number' && Number.isFinite(v);
const errs = [], notes = [];
for (const [id, E] of Object.entries(src.rooms)) {
  const r = ROOMS[id], bad = (m) => errs.push(`${id}: ${m}`);
  if (!r || !r.gen) { bad('no such room (the editor edits the castle\'s and the city\'s rooms)'); continue; }
  if (!E || typeof E !== 'object' || Array.isArray(E)) { bad('not an object'); continue; }
  r.at(0, 0);
  for (const k of Object.keys(E)) if (k !== 'base' && !EDIT_KEYS.includes(k)) bad(`"${k}" is not a list the editor writes`);
  for (const k of EDIT_KEYS) if (k in E && !Array.isArray(E[k])) bad(`${k} must be a list`);
  if (E.base && E.base !== r.codeFp) notes.push(`${id}: its code has changed since this edit was made; check it in the editor`);
  const W = r.w * 16, H = r.h * 16, inRoom = (o, what) => { if (!isN(o.x) || !isN(o.y)) bad(`${what}: x and y must be numbers`); else if (o.x < 0 || o.x > W || o.y < 0 || o.y > H) bad(`${what} at ${o.x},${o.y} is outside the room (${W} × ${H} px)`); };
  (E.props || []).forEach((p, i) => {
    const what = `piece ${i + 1} (${p && p.ref})`; if (!p || typeof p.ref !== 'string') return bad(`piece ${i + 1}: no ref`);
    if (!r.kit) return bad(`${what}: library pieces go only in a designed room`);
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
for (const n of notes) console.warn('  note: ' + n);
if (errs.length) { console.error(errs.map((e) => '  ' + e).join('\n') + `\n${errs.length} problem(s): nothing written`); process.exit(1); }

const next = { ...EDITS };
for (const [id, E] of Object.entries(src.rooms)) { const keep = EDIT_KEYS.filter((k) => Array.isArray(E[k])); if (!keep.length) delete next[id]; else { next[id] = { base: E.base }; for (const k of keep) next[id][k] = E[k]; } }
// one room to a block and one item to a line, so a change reads well in a diff
const body = Object.keys(next).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((id) => {
  const E = next[id], parts = [`    base: ${JSON.stringify(E.base || '')},`];
  for (const k of EDIT_KEYS) if (E[k]) parts.push(`    ${k}: [\n${E[k].map((o) => '      ' + JSON.stringify(o) + ',').join('\n')}\n    ],`);
  return `  ${JSON.stringify(id)}: {\n${parts.join('\n')}\n  },`;
}).join('\n');
const text = fs.readFileSync(OUT, 'utf8'), re = /export const EDITS = \{[\s\S]*?\n\};   \/\/ end of EDITS/;
if (!re.test(text)) { console.error('src/roomedits.js: could not find the EDITS block'); process.exit(1); }
const out = text.replace(re, `export const EDITS = {\n${body}${body ? '\n' : ''}};   // end of EDITS`);
const changed = Object.keys(src.rooms);
if (dry) { console.log(`would write ${changed.length} room(s): ${changed.join(', ')}`); process.exit(0); }
fs.writeFileSync(OUT, out);
console.log(`src/roomedits.js: ${changed.length} room(s) written (${changed.join(', ')}); ${Object.keys(next).length} room(s) edited in all`);
console.log('next: node tools/check_castle.mjs, and look at each room with node tools/overview.mjs <room> <out.png>');

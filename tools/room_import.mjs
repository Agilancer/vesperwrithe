// Apply a save from the room editor (edit/index.html) to the repo:
//   node tools/room_import.mjs <room-edits.json> [--dry]
// Each room in the file replaces that room's entry in src/roomedits.js (an entry {} takes the room back to its code);
// rooms the file does not name are left as they are. Everything is checked first (edit/io.js): a piece, a wall or a band
// must be in its area's library, a set piece or a prop a picture of its atlas (assets/art.json), a foe a kind the game
// knows, a thing a type the game draws, a collision run inside its room. The editor's Publish button does the same through
// GitHub. See docs/ROOM_EDITOR.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOMS } from '../src/rooms.js';
import { GATES } from '../src/castle.js';
import '../src/town.js';
import '../src/phobos.js';
import '../src/woods.js';
import { KINDS } from '../src/foes/index.js';
import { EDIT_KEYS } from '../src/roomedits.js';
import { FORMAT, VERSION, EDITS_PATH, checkRooms, readEdits, mergeEdits, writeEdits } from '../edit/io.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(ROOT, EDITS_PATH);
const [file, ...flags] = process.argv.slice(2), dry = flags.includes('--dry');
if (!file) { console.error('usage: node tools/room_import.mjs <room-edits.json> [--dry]'); process.exit(1); }
const src = JSON.parse(fs.readFileSync(file, 'utf8'));
if (src.format !== FORMAT || typeof src.rooms !== 'object') { console.error(`${file} is not a room editor save (format "${FORMAT}")`); process.exit(1); }
if ((src.version || 1) > VERSION) { console.error(`${file} is format version ${src.version}; this importer reads up to version ${VERSION}`); process.exit(1); }

const mans = {};
const manifest = (a) => { if (!(a in mans)) { try { mans[a] = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', a, 'manifest.json'), 'utf8')).groups; } catch (e) { mans[a] = null; } } return mans[a]; };
const ART = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'art.json'), 'utf8')), frames = (a) => (ART.atlases[a] && ART.atlases[a].frames) || null;
const { errs, notes } = checkRooms(src.rooms, { ROOMS, KINDS, manifest, frames, GATES }, EDIT_KEYS);
for (const n of notes) console.warn('  note: ' + n);
if (errs.length) { console.error(errs.map((e) => '  ' + e).join('\n') + `\n${errs.length} problem(s): nothing written`); process.exit(1); }

const text = fs.readFileSync(OUT, 'utf8'), next = mergeEdits(readEdits(text), src.rooms, EDIT_KEYS), out = writeEdits(text, next, EDIT_KEYS);
const changed = Object.keys(src.rooms);
if (dry) { console.log(`would write ${changed.length} room(s): ${changed.join(', ')}`); process.exit(0); }
fs.writeFileSync(OUT, out);
console.log(`${EDITS_PATH}: ${changed.length} room(s) written (${changed.join(', ')}); ${Object.keys(next).length} room(s) edited in all`);
console.log('next: node tools/check_castle.mjs, and look at each room with node tools/overview.mjs <room> <out.png>');

// The Hunter's Book (src/hunt.js): a page for every kind of foe that stands anywhere, under the place it is met most, with the picture on it cut from its own atlas.
//   node tools/bake_hunt.mjs            writes src/huntbook.js and assets/hunt/<place>.png (no browser; seconds). Run it again when a kind is added, moved to another place or painted again.
//   node tools/bake_hunt.mjs --check    writes nothing: is every kind that stands in a room in the book, and is its picture still its own? (0 faults)
import fs from 'node:fs'; import { allRooms, foesOf, areaOf, KINDS, ZOMBIES } from './_rooms.mjs'; import { FAMILIES } from '../src/foes/index.js'; import { readPng } from './art/arealib/png.mjs'; import { Img } from './art/px.mjs';
const CHECK = process.argv.includes('--check'), ORDER = ['woods', 'bellmourn', 'road', 'phobos_gate', 'barbican', 'mines', 'chainmarket', 'cinder', 'carnival', 'rookeries', 'barracks', 'boneyards', 'wharf', 'tanners', 'magesrise', 'dukesrow', 'gardens', 'sunken', 'approach', 'hall', 'library', 'cloister', 'undercroft', 'chapel', 'stacks', 'lab', 'aqueduct', 'ossuary', 'armoury', 'conservatory', 'menagerie', 'mirrors', 'foundry', 'clock', 'observatory', 'ramparts', 'oubliette', 'keep', 'spire', 'inverted'];
const W = 92, H = 86, A = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases, st = (k) => KINDS[k] || ZOMBIES[k], h32 = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const at = {}; for (const r of allRooms()) for (const f of foesOf(r)) { const a = areaOf(r); (at[f.kind] ||= {})[a] = (at[f.kind][a] || 0) + 1; }
const home = (k) => Object.entries(at[k]).sort((a, b) => b[1] - a[1] || ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]))[0][0], count = (k) => Object.values(at[k]).reduce((a, b) => a + b, 0);
// the third bounty, by what the kind is: a man in plate is broken first (src/stagger.js), a flier is kicked out of the air, the rest are felled by what they cannot bear, by the Heel, or by the blow after one slipped
function third(k) {
  const s = st(k); if (s.armour && !s.named && !s.rooted && KINDS[k]) return 'break'; if (s.fly) return 'heel';
  const n = h32(k) % 5; return n === 0 ? 'heel' : n === 1 && !s.rooted ? 'slip' : s.weak && s.weak.length ? 'sore' : 'heel';
}
const need = (k) => { const s = st(k), hard = s.elite || s.hp >= 40, n = hard ? 2 : s.hp >= 22 ? 4 : 6; return Math.min(n, count(k) === 1 ? 2 : n); };
const sheets = {}, faults = [];
// the Rootmaw is drawn joint by joint (src/foes/rootmaw.js): here he is reared up out of the leaves, five joints of him and the head
function rootmaw() {
  const a = A.foe_insects, I = (sheets[a.src] ||= readPng('assets/' + a.src)), o = new Img(W, 80), lay = (n, x, y) => { const f = a.frames[n]; for (let j = 0; j < f.h; j++) for (let i = 0; i < f.w; i++) { const c = I.d[(f.y + j) * I.w + f.x + i]; if (c >>> 24 && x + i >= 0 && x + i < o.w && y + j >= 0 && y + j < o.h) o.d[(y + j) * o.w + x + i] = c; } };
  [['rm_plate_live2', 34, 55], ['rm_plate_live1', 20, 52], ['rm_plate_live0', 7, 44], ['rm_plate_live1', 0, 31], ['rm_plate_live2', 5, 18], ['rm_plate_live0', 16, 11], ['rm_head_live1', 27, 2]].forEach((q) => lay(...q)); return o;
}
function picture(k) {
  if (k === 'rootmaw') return trim(rootmaw(), k);
  const fam = KINDS[k] && FAMILIES[KINDS[k].family], name = fam ? fam.atlas || 'foe_' + fam.id : 'zombie', a = A[name], q = a && a.kinds && a.kinds[k]; if (!q) { faults.push(`${k}: no atlas ${name}`); return null; }
  const clip = ['idle', 'walk', 'move', 'fly', 'hang'].find((c) => q[c] && q[c].frames && q[c].frames.length) || Object.keys(q).find((c) => q[c] && q[c].frames && q[c].frames.length), f = a.frames[q[clip].frames[0]]; if (!f) { faults.push(`${k}: no picture`); return null; }
  const I = (sheets[a.src] ||= readPng('assets/' + a.src)), ox = f.ox ?? f.w >> 1, oy = f.oy ?? f.h, w = Math.min(W, f.w), h = Math.min(H, f.h), x0 = f.w <= W ? 0 : Math.max(0, Math.min(f.w - W, ox - (W >> 1))), y0 = f.h <= H ? 0 : Math.round(Math.max(0, f.h - H - 30) * 0.5), o = new Img(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = I.d[(f.y + y0 + y) * I.w + f.x + x0 + x]; if (c >>> 24) o.d[y * w + x] = c; }   // (a great one is cut to the plate it is painted on: its head and shoulders, or as much as there is room for)
  return trim(o, k);
}
function trim(o, k) {
  const { w, h } = o; let a0 = w, a1 = 0, b0 = h, b1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (o.d[y * w + x] >>> 24) { a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, y); b1 = Math.max(b1, y); } if (a1 < a0) { faults.push(`${k}: an empty picture`); return null; }
  const p = new Img(a1 - a0 + 1, b1 - b0 + 1); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.d[y * p.w + x] = o.d[(y + b0) * w + x + a0]; return p;
}
const by = {}; for (const k of Object.keys(at)) (by[home(k)] ||= []).push(k); for (const a of Object.keys(by)) if (!ORDER.includes(a)) faults.push('no place in the order for ' + a);
const book = {}, pics = {}; for (const a of ORDER) { if (!by[a]) continue; const L = by[a].sort((p, q) => st(p).hp - st(q).hp || (p < q ? -1 : 1)), P = L.map((k) => [k, picture(k)]).filter((q) => q[1]); const Q = P.slice().sort((p, q) => q[1].h - p[1].h), where = {}; let x = 0, y = 0, row = 0, w = 0; for (const [k, p] of Q) { if (x + p.w > 720) { x = 0; y += row + 1; row = 0; } where[k] = [x, y, p]; x += p.w + 1; row = Math.max(row, p.h); w = Math.max(w, x); }
  const S = new Img(w, y + row); for (const [bx, b, p] of Object.values(where)) for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) S.d[(b + j) * w + bx + i] = p.d[j * p.w + i]; pics[a] = S; book[a] = {}; for (const k of L) if (where[k]) { const [bx, b, p] = where[k]; book[a][k] = [third(k), need(k), bx, b, p.w, p.h]; } }
const src = '// Made by tools/bake_hunt.mjs: the Hunter\'s Book (src/hunt.js). Place by place, each kind: [the third bounty, how many to fell, its picture in assets/hunt/<place>.png: x, y, w, h]. Never edited by hand.\nexport const HUNTBOOK = {\n' + Object.entries(book).map(([a, L]) => `  ${a}: {\n${Object.entries(L).map(([k, v]) => `    ${k}: ${JSON.stringify(v)},`).join('\n')}\n  },`).join('\n') + '\n};\n';
const n = Object.values(book).reduce((s, l) => s + Object.keys(l).length, 0), tally = {}; for (const L of Object.values(book)) for (const v of Object.values(L)) tally[v[0]] = (tally[v[0]] || 0) + 1;
if (CHECK) { if (!fs.existsSync('src/huntbook.js') || fs.readFileSync('src/huntbook.js', 'utf8') !== src) faults.push('src/huntbook.js is not what the rooms say: run node tools/bake_hunt.mjs'); for (const [a, S] of Object.entries(pics)) { const f = `assets/hunt/${a}.png`; if (!fs.existsSync(f)) { faults.push('no ' + f); continue; } const I = readPng(f); if (I.w !== S.w || I.h !== S.h || S.d.some((c, i) => (c >>> 24 ? c : 0) !== (I.d[i] >>> 24 ? I.d[i] : 0))) faults.push(`${f} is not the foes as they are painted now`); } }
else { fs.mkdirSync('assets/hunt', { recursive: true }); for (const f of fs.readdirSync('assets/hunt')) if (!pics[f.replace('.png', '')]) fs.rmSync('assets/hunt/' + f); for (const [a, S] of Object.entries(pics)) { const f = `assets/hunt/${a}.png`; try { S.saveIndexed(f); } catch (e) { S.save(f); } } fs.writeFileSync('src/huntbook.js', src); }
for (const f of faults) console.log('  ' + f); console.log(`${n} kinds in ${Object.keys(book).length} places (${Object.entries(tally).map((q) => q.join(' ')).join(', ')}); the largest sheet ${Math.max(...Object.values(pics).map((p) => p.w))} x ${Math.max(...Object.values(pics).map((p) => p.h))}; ${faults.length} fault(s)`); process.exitCode = faults.length ? 1 : 0;

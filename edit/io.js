// The room editor's file work, shared by the page (edit/roomedit.js, its Publish button) and the command line
// (tools/room_import.mjs): checking a save, merging it into src/roomedits.js, and writing that file back. No DOM, no fs.
import { names, LOOK_KEYS, printOf, keepCode } from '../src/roomedits.js';
import { PIECES } from '../src/plates.js';
export const FORMAT = 'vesperwrithe-room-edits', VERSION = 2, EDITS_PATH = 'src/roomedits.js';
const ZOMBIES = ['walker', 'mourner', 'guard'];
import { LOOKS } from '../src/chests.js';
const THINGS = ['chest', 'candle', 'brazier', 'sign', 'vessel', 'save', 'warp', 'relic', 'seal', 'foe', 'boss', 'folk', 'npc', 'canvas', 'div', 'audio'];
// what may be edited in a room painted whole (the road, the hall, the library, Bellmourn, the city gate): its picture is baked
export const BAKED_KEYS = ['spawns', 'ents', 'zones', 'tiles'];
const isN = (v) => typeof v === 'number' && Number.isFinite(v);
const isI = (v) => Number.isInteger(v);
const RE = /export const EDITS = (\{[\s\S]*?\});   \/\/ end of EDITS/;
// 'key' in the room's own library or 'area:key' in another's: [area, key]
const owner = (k, theme) => { const i = String(k).indexOf(':'); return i < 0 ? [theme, String(k)] : [k.slice(0, i), k.slice(i + 1)]; };

// the areas whose libraries a save names (to load their manifests before checking it)
export function areasOf(rooms, ROOMS) {
  const s = new Set();
  for (const [id, E] of Object.entries(rooms || {})) { const r = ROOMS[id]; if (!r || !E) continue; if (r.theme) s.add(r.theme);
    for (const p of E.props || []) if (p && typeof p.ref === 'string' && p.ref.includes(':')) s.add(p.ref.split(':')[0]);
    for (const L of ['walls', 'bands', 'par', 'plats']) for (const q of E[L] || []) if (q && typeof q.k === 'string' && q.k[0] !== '#' && q.k.includes(':')) s.add(q.k.split(':')[0]);
    const sk = E.look && E.look.skin; if (sk && typeof sk === 'object') for (const v of Object.values(sk)) if (typeof v === 'string' && v.includes(':')) s.add(v.split(':')[0]); }
  return [...s];
}
// Is every room, piece, foe and thing in a save one the game knows? ctx: { ROOMS, KINDS, manifest(area) -> groups | null
// (the manifests already loaded), frames(atlas) -> its frames | null (optional: without it set pieces are not looked up),
// GATES (src/castle.js, optional: without it a barrier's kind is not looked up) }.
// Returns { errs, notes }: errors stop a save going in, notes are for a look.
export function checkRooms(rooms, ctx, EDIT_KEYS) {
  const { ROOMS, KINDS, manifest, frames, GATES } = ctx, errs = [], notes = [];
  const kindOK = (k) => !!(KINDS[k] || ZOMBIES.includes(k));
  for (const [id, E] of Object.entries(rooms || {})) {
    const r = ROOMS[id], bad = (m) => errs.push(`${id}: ${m}`);
    if (!r) { bad('no such room'); continue; }
    if (!E || typeof E !== 'object' || Array.isArray(E)) { bad('not an object'); continue; }
    r.at(0, 0); if (!r.codeBase) keepCode(r);   // a room painted whole is not built: what its code made is noted here
    const may = r.gen ? EDIT_KEYS : BAKED_KEYS;
    for (const k of Object.keys(E)) if (k !== 'base' && !EDIT_KEYS.includes(k)) bad(`"${k}" is not something the editor writes`);
      else if (k !== 'base' && E[k] != null && !may.includes(k)) bad(`${k}: this room's picture is baked; only its ${BAKED_KEYS.join(', ')} can be edited`);
    for (const k of EDIT_KEYS) if (k in E && E[k] != null && !names(E, k)) bad(k === 'look' ? 'look must be an object' : `${k} must be a list`);
    if (E.base && E.base !== printOf(r, E)) notes.push(`${id}: its code has changed since this edit was made; check it in the editor`);
    const W = r.w * 16, H = r.h * 16, inRoom = (o, what) => { if (!isN(o.x) || !isN(o.y)) bad(`${what}: x and y must be numbers`); else if (o.x < -64 || o.x > W + 64 || o.y < -64 || o.y > H + 64) bad(`${what} at ${o.x},${o.y} is outside the room (${W} × ${H} px)`); };
    const lib = (group, k, what) => { if (typeof k !== 'string' || !k) return bad(`${what}: no picture named`); const [a, key] = owner(k, r.theme), M = manifest(a);
      if (!M) bad(`${what}: no library for area "${a}"`); else if (!M[group] || !M[group][key]) bad(`${what}: "${key}" is not one of ${a}'s ${group}`); };
    (E.props || []).forEach((p, i) => {
      const what = `piece ${i + 1} (${p && p.ref})`; if (!p || typeof p.ref !== 'string') return bad(`piece ${i + 1}: no ref`);
      inRoom(p, what);
      const c = p.ref.indexOf(':'), a = c < 0 ? r.theme : p.ref.slice(0, c), [g, k] = (c < 0 ? p.ref : p.ref.slice(c + 1)).split('/'), M = manifest(a);
      if (!M) bad(`${what}: no library for area "${a}"`); else if (!M[g] || !M[g][k]) bad(`${what}: not in ${a}'s library`);
      if (p.layer !== undefined && !['back', 'mid', 'front'].includes(p.layer)) bad(`${what}: layer must be back, mid or front`);
      if (p.dim !== undefined && (!isN(p.dim) || p.dim < 0 || p.dim > 1)) bad(`${what}: dim must be 0..1`);
    });
    for (const L of ['par', 'bands']) (E[L] || []).forEach((q, i) => { if (!q) return bad(`${L} ${i + 1}: empty`); lib('parallax', q.k, `${L} ${i + 1}`); });
    (E.bands || []).forEach((q, i) => { if (q && !(isI(q.x0) && isI(q.x1) && isI(q.y) && q.x0 <= q.x1)) bad(`band ${i + 1}: x0, x1 and y must be whole tiles, x0 ≤ x1`); });
    (E.par || []).forEach((q, i) => { if (q && !(isN(q.p) && isN(q.y))) bad(`layer ${i + 1}: p (its speed) and y must be numbers`); });
    (E.walls || []).forEach((q, i) => { const what = `wall ${i + 1}`; if (!q) return bad(`${what}: empty`); lib('surfaces', q.k, what);
      if (!(isI(q.x0) && isI(q.y0) && isI(q.x1) && isI(q.y1)) || q.x0 > q.x1 || q.y0 > q.y1) bad(`${what}: x0, y0, x1, y1 must be whole tiles, x0 ≤ x1 and y0 ≤ y1`);
      else if (q.x1 < 0 || q.y1 < 0 || q.x0 >= r.w || q.y0 >= r.h) bad(`${what} is outside the room`);
      if (q.dim !== undefined && q.dim !== null && (!isN(q.dim) || q.dim < 0 || q.dim > 1)) bad(`${what}: dim must be 0..1`); });
    (E.spawns || []).forEach((s, i) => { const what = `foe ${i + 1} (${s && s.kind})`; if (!s || !kindOK(s.kind)) return bad(`${what}: no such kind`); inRoom(s, what); });
    (E.zones || []).forEach((z, i) => { const what = `zone ${i + 1}`; if (!z || !isN(z.x0) || !isN(z.x1) || !isN(z.y)) return bad(`${what}: x0, x1 and y must be numbers`);
      if (!Array.isArray(z.kinds) || !z.kinds.length) bad(`${what}: kinds must be a list of foes`); else for (const k of z.kinds) if (!kindOK(k)) bad(`${what}: no such kind "${k}"`); });
    (E.ents || []).forEach((e, i) => {
      const what = `thing ${i + 1} (${e && e.type})`; if (!e || !THINGS.includes(e.type)) return bad(`${what}: no such type`); inRoom(e, what);
      if (e.type === 'foe' && !kindOK(e.kind)) bad(`${what}: no such foe kind "${e.kind}"`);
      if (e.type === 'chest' && typeof e.item !== 'string') bad(`${what}: a chest needs an item`);
      if (e.type === 'chest' && e.look && !LOOKS.includes(e.look)) bad(`${what}: no such chest "${e.look}"`);
      if (e.type === 'sign' && typeof e.text !== 'string') bad(`${what}: a sign needs text`);
    });
    const tf = frames && frames('tiles_' + r.theme);
    (E.feats || []).forEach((f, i) => {
      const what = `set piece ${i + 1} (${f && f.k})`; if (!f || typeof f.k !== 'string') return bad(`set piece ${i + 1}: no k`);
      if (f.k === 'col' && !f.atlas) { if (!isN(f.x) || !isN(f.y0) || !isN(f.y1) || f.y0 >= f.y1) bad(`${what}: a column needs x, y0 and y1 (y0 above y1)`); return; }
      inRoom(f, what);
      if (f.layer !== undefined && !['back', 'front', 'over'].includes(f.layer)) bad(`${what}: layer must be back, front or over`);
      if (!frames) return; const F = f.atlas ? frames(f.atlas) : tf;
      if (!F) bad(`${what}: no atlas "${f.atlas || 'tiles_' + r.theme}"`); else if (!F[f.k]) bad(`${what}: not a picture of ${f.atlas || 'tiles_' + r.theme}`);
    });
    (E.over || []).forEach((o, i) => { const what = `ground piece ${i + 1} (${o && o.k})`; if (!o || typeof o.k !== 'string') return bad(`ground piece ${i + 1}: no k`); inRoom(o, what);
      if (tf && !tf[o.k]) bad(`${what}: not a picture of tiles_${r.theme}`); });
    const df = frames && frames('deco_' + r.theme);
    (E.deco || []).forEach((d, i) => { const what = `prop ${i + 1} (${d && d.k})`; if (!d || typeof d.k !== 'string') return bad(`prop ${i + 1}: no k`); inRoom(d, what);
      if (d.layer !== undefined && !['back', 'front'].includes(d.layer)) bad(`${what}: layer must be back or front`);
      if (frames && (!df || !df[d.k])) bad(`${what}: not one of ${r.theme}'s props (deco_${r.theme})`); });
    const tileBox = (q, what) => { if (!q) return bad(`${what}: empty`) || false; if (!(isI(q.x0) && isI(q.y0) && isI(q.x1) && isI(q.y1)) || q.x0 > q.x1 || q.y0 > q.y1) return bad(`${what}: x0, y0, x1, y1 must be whole tiles, x0 ≤ x1 and y0 ≤ y1`) || false;
      if (q.x0 < 0 || q.y0 < 0 || q.x1 >= r.w || q.y1 >= r.h) return bad(`${what} is outside the room (${r.w} × ${r.h} tiles)`) || false; return true; };
    (E.bars || []).forEach((b, i) => { const what = `barrier ${i + 1} (${b && b.kind})`; if (!tileBox(b, what)) return;
      if (typeof b.kind !== 'string' || (GATES && b.kind !== 'phobos' && !GATES[b.kind])) bad(`${what}: no such kind (${GATES ? Object.keys(GATES).filter((k) => !k.startsWith('ph_')).join(', ') + ', phobos' : 'a kind of src/castle.js GATES'})`);
      if (b.kind === 'phobos' && (typeof b.look !== 'string' || (frames && frames(b.atlas || 'phobos') && !frames(b.atlas || 'phobos')[b.look]))) bad(`${what}: a city's grille needs its look, a picture of ${b.atlas || 'phobos'}`);
      if (b.needs != null && typeof b.needs !== 'string') bad(`${what}: needs must be the name of what opens it`);
      if (b.text != null && typeof b.text !== 'string') bad(`${what}: text must be words`); });
    (E.rings || []).forEach((q, i) => { if (!q) return bad(`ring ${i + 1}: empty`); inRoom(q, `ring ${i + 1}`); });
    if ((E.bridges || []).length > 1) bad('bridges: a room has one floor that gives way at most');
    (E.bridges || []).forEach((q, i) => { if (!q || !isN(q.x0) || !isN(q.x1) || !isN(q.y) || q.x0 >= q.x1 || q.x0 % 16 || q.x1 % 16 || q.y % 16) bad(`bridge ${i + 1}: x0, x1 and y must be whole tiles in px (16 a tile), x0 < x1`); });
    if ((E.cracks || []).length > 1) bad('cracks: a room has one cracked floor at most');
    (E.cracks || []).forEach((q, i) => tileBox(q, `cracked floor ${i + 1}`));
    (E.liquids || []).forEach((q, i) => { const what = `liquid ${i + 1}`; if (!tileBox(q, what)) return; if (!['water', 'lava'].includes(q.kind)) bad(`${what}: kind must be water or lava`); });
    (E.plats || []).forEach((q, i) => { const what = `ledge kind ${i + 1}`; if (!q || !isI(q.x) || !isI(q.y) || typeof q.k !== 'string' || !q.k) return bad(`${what}: x and y must be whole tiles and k a ledge`);
      if (q.k[0] === '#') { if (!/^#(plain|q\d+)$/.test(q.k)) bad(`${what}: "${q.k}" is not the tileset's plain ledge (#plain) nor one of its kinds (#q0, #q1…)`); } else lib('plats', q.k, what); });
    (E.plate || []).forEach((q, i) => { const what = `plate piece ${i + 1} (${q && q.k})`; if (!q || !PIECES[q.k]) return bad(`plate piece ${i + 1}: k must be one of ${Object.keys(PIECES).join(', ')}`);
      if (!isN(q.x) || !isN(q.y)) return bad(`${what}: x and y must be numbers (its top left, px)`);
      const [w, h] = PIECES[q.k]; if (q.x + w <= 0 || q.y + h <= 0 || q.x >= r.w * 16 || q.y >= r.h * 16) bad(`${what} is outside the room (${r.w * 16} × ${r.h * 16} px)`);
      if (q.a != null && !(q.k === 'standard' ? [736, 832].includes(q.a) : q.a === PIECES[q.k][2] || (['window', 'rose'].includes(q.k) && [320, 480].includes(q.a)))) bad(`${what}: a must be ${q.k === 'standard' ? '736 or 832 (its two hangings)' : 'its own picture'}`); });
    (E.poles || []).forEach((q, i) => { if (!q || !isN(q.x) || !isN(q.y0) || !isN(q.y1) || q.y0 >= q.y1) bad(`pole ${i + 1}: x, y0 and y1 must be numbers, y0 above y1`); });
    (E.tiles || []).forEach((q, i) => { if (!Array.isArray(q) || q.length !== 4 || !q.every(isI)) return bad(`collision run ${i + 1}: must be [x, y, n, kind], whole numbers`);
      const [x, y, n, t] = q; if (t < 0 || t > 5) bad(`collision run ${i + 1}: kind must be 0 (air) to 4 (stair falling), or 5 (a barrier)`); if (n < 1 || x < 0 || x + n > r.w || y < 0 || y >= r.h) bad(`collision run ${i + 1}: outside the room (${r.w} × ${r.h} tiles)`); });
    if (names(E, 'look')) { const L = E.look;
      for (const k of Object.keys(L)) if (!LOOK_KEYS.includes(k)) bad(`look: "${k}" is not part of a room's look (${LOOK_KEYS.join(', ')})`);
      if (L.fog != null && !/^#[0-9a-f]{6}$/i.test(L.fog)) bad('look: fog must be a colour like #0d0a14, or null');
      if (L.wallDim != null && (!isN(L.wallDim) || L.wallDim < 0 || L.wallDim > 1)) bad('look: wallDim must be 0..1');
      if (L.plate !== undefined && typeof L.plate !== 'boolean') bad('look: plate must be true or false');
      if (L.stairMat != null && !['stone', 'timber', 'iron'].includes(L.stairMat)) bad('look: stairMat must be stone, timber or iron, or null');
      if (L.moon != null && !(Array.isArray(L.moon) && L.moon.length === 2 && L.moon.every(isN))) bad('look: moon must be [across (0..1), down (px)]');
      if (L.skin != null) { if (typeof L.skin !== 'object' || Array.isArray(L.skin)) bad('look: skin must be an object'); else for (const [k, v] of Object.entries(L.skin)) {
        if (['fill', 'floor', 'ceil'].includes(k) && v != null) lib('surfaces', v, `look: skin ${k}`); else if (k === 'plat' && v != null) lib('plats', v, 'look: skin plat'); } }
      for (const k of ['backF', 'fillF']) if (L[k] != null && !(k === 'backF' && L[k] === 'none') && (typeof L[k] !== 'string' || (tf && !tf[L[k]]))) bad(`look: ${k} must be a picture of tiles_${r.theme}${k === 'backF' ? " or 'none'" : ''}`); }
    const chests = (E.ents || []).filter((e) => e && e.type === 'chest').map((e) => e.item), dupe = chests.find((c, i) => chests.indexOf(c) !== i);
    if (dupe) notes.push(`${id}: two chests of "${dupe}": they are one chest to the save (opening one opens both)`);
    for (const d of r.doors || []) { if (!names(E, 'tiles')) break; let shut = 0; for (const [x, y, n, t] of E.tiles) if ((t === 1 || t === 5) && y >= d.y / 16 && y < (d.y + d.h) / 16 && x < (d.x + d.w) / 16 && x + n > d.x / 16) shut++;
      if (shut) notes.push(`${id}: the doorway to ${d.to} has masonry in it now: check he can still walk through it (node tools/check_castle.mjs)`); }
  }
  return { errs, notes };
}
// the edits a src/roomedits.js holds
export function readEdits(text) { const m = text.match(RE); if (!m) throw new Error(EDITS_PATH + ': could not find the EDITS block'); return JSON.parse(m[1]); }
// a save laid over what is there: a room in the save replaces its entry; one that names nothing ({}) is taken out
export function mergeEdits(cur, rooms, EDIT_KEYS) {
  const next = { ...cur };
  for (const [id, E] of Object.entries(rooms)) { const keep = EDIT_KEYS.filter((k) => names(E, k)); if (!keep.length) delete next[id]; else { next[id] = { base: E.base || '' }; for (const k of keep) next[id][k] = E[k]; } }
  return next;
}
// src/roomedits.js with its EDITS block written anew: plain JSON, one room to a block, one item of a list to a line
export function writeEdits(text, next, EDIT_KEYS) {
  if (!RE.test(text)) throw new Error(EDITS_PATH + ': could not find the EDITS block');
  const ids = Object.keys(next).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const body = ids.map((id) => {
    const E = next[id], parts = [`    "base": ${JSON.stringify(E.base || '')}`];
    for (const k of EDIT_KEYS) { if (!names(E, k)) continue;
      if (k === 'look') parts.push(`    "look": ${JSON.stringify(E.look)}`);
      else parts.push(`    ${JSON.stringify(k)}: [${E[k].length ? '\n' + E[k].map((o) => '      ' + JSON.stringify(o)).join(',\n') + '\n    ' : ''}]`); }
    return `  ${JSON.stringify(id)}: {\n${parts.join(',\n')}\n  }`;
  }).join(',\n');
  return text.replace(RE, () => `export const EDITS = {${body ? '\n' + body + '\n' : ''}};   // end of EDITS`);
}

// The room editor (docs/ROOM_EDITOR.md): any room of the game, drawn by the game's own painter (src/world.js composeRoom,
// src/areakit.js), worked on in three ways, on the keys 1, 2 and 3 (never "/" or "'", which browsers keep for find):
//   1 · what stands in it: pieces of any area's library; the scenery the room was built or grown with (set pieces,
//       furnishings, columns, the area's own props, the Gallowswood's ground, scaffold poles); the foes (their fixed places,
//       and those the seed stands along the room's zones); the things (chests, candles, signs, shrines, vessels, sentries).
//       Each can be picked, moved, flipped, layered, copied and deleted, and new ones set down.
//   2 · its collision: air, masonry, ledges and stairs, painted cell by cell, in boxes or by flood.
//   3 · its background: the back wall (the tileset's, none, or a library's region by region), the bands of architecture on
//       it, the layers behind the room, its air, the landmark plate, its earth and its moon.
// Work stays in the page (and localStorage) until Save (a .json for `node tools/room_import.mjs`) or Publish (GitHub): both
// write into src/roomedits.js, which the game lays over each room once its code has built it. A room painted whole (the
// road, the hall, the library, Bellmourn, the city's gate) keeps its baked picture: its foes, things and collision can be
// edited. The doorways and the plan are never touched.
import { loadArt, ART, draw, need, needRoom, canvasOf, atlasMeta } from '../src/assets.js';
import { G, clamp } from '../src/state.js';
import { ROOMS, TILE, T } from '../src/rooms.js';
import { AREA, GATES, roomLv } from '../src/castle.js';
import '../src/town.js';
import '../src/phobos.js';
import '../src/woods.js';
import { composeRoom, drawSky, decoList, themeMeta } from '../src/world.js';
import { kitReady, kitPic, sref } from '../src/areakit.js';
import { prepared } from '../src/landmarks.js';
import { placed, crossed, grandPieces, open as plateOpen, PIECES } from '../src/plates.js';
import { commissions } from '../src/districts.js';
import { KINDS, FAMILIES } from '../src/foes/index.js';
import { zoneSlots } from '../src/enemies.js';   // before foes.js, as the game loads them (they import each other)
import { atlasOf } from '../src/foes.js';
import { WEAPONS } from '../src/arms.js';
import { chestLook, LOOKS } from '../src/chests.js';
import { tierAt } from '../src/magic.js';
import { fontPack } from '../src/heartfont.js';
import { EDITS, EDIT_KEYS, LIVE_KEY, LOOK_KEYS, applyEdits, printOf, setTiles, setLook, runsOf, sync, runKey, BARRIER, kindAt } from '../src/roomedits.js';
import { FORMAT, VERSION, EDITS_PATH, BAKED_KEYS, areasOf, checkRooms, readEdits, mergeEdits, writeEdits } from './io.js';

const STORE = 'vesperwrithe-roomedit-v1', GH_STORE = 'vesperwrithe-roomedit-gh', CLIP = 'vesperwrithe-roomedit-clip';
const $ = (id) => document.getElementById(id);
const clone = (o) => (o === undefined ? undefined : JSON.parse(JSON.stringify(o)));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const cv = $('cv'), ctx = cv.getContext('2d');
const PROP_GROUPS = (g) => !['surfaces', 'parallax', 'plats'].includes(g);
const ZOMBIES = ['walker', 'mourner', 'guard'];
const POLE = ['#30222a', '#8a6a4a', '#5c423e', '#30222a'];   // a scaffold standard's colours (src/areakit.js)
const SCENERY = ['feats', 'deco', 'over', 'poles', 'plate'];
// the ways through a room and what stands in them (src/enemies.js spawnRoom): barriers, grapple rings, a floor that gives way,
// a cracked floor the dive breaks, water and lava. Barriers, cracks and liquids are boxes of whole tiles (x0, y0, x1, y1).
const GATE_LISTS = ['bars', 'rings', 'bridges', 'cracks', 'liquids'], BOXED = ['bars', 'cracks', 'liquids'], ONE = ['bridges', 'cracks'];
const MOVABLE = ['props', 'spawns', 'ghosts', 'ents', ...SCENERY, ...GATE_LISTS];
const LAYERS = { props: ['back', 'mid', 'front'], feats: ['back', 'over', 'front'], deco: ['back', 'front'] };

// ---------------------------------------------------------------- the work: edited rooms, by id
// WORK[id] = { base, ...keys }: a room the editor has touched, each key (src/roomedits.js EDIT_KEYS) that differs from its code
let WORK = {};
try { WORK = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { WORK = {}; }
{ const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null); let drop = false;
  for (const id of Object.keys(WORK)) { const w = WORK[id] || {}, E = EDITS[id]; if (E ? EDIT_KEYS.every((k) => same(w[k], E[k])) : !EDIT_KEYS.some((k) => w[k] != null)) { delete WORK[id]; drop = true; } }
  if (drop) try { localStorage.setItem(STORE, JSON.stringify(WORK)); } catch (e) { /* */ } }
const S = { mode: 'obj', room: null, sel: [], place: null, zoom: 2, cx: 0, cy: 0, drag: null, ldrag: null, pan: null, hover: null, undo: [], redo: [], space: false, mouse: [0, 0], dirty: true,
  take: { pieces: true, scenery: true, foes: true, things: true }, tile: { t: T.SOLID, tool: 'brush', size: 1 }, stroke: null, ghosts: null, decoV: null, bgPic: null, bgNew: null };

// ---------------------------------------------------------------- the areas' libraries (assets/<area>/manifest.json)
let LIBS = [];   // the areas that have one (assets/libraries.json, written by tools/art/arealib/bake.mjs)
const libs = {};
function lib(area) {
  if (libs[area]) return libs[area];
  if (!LIBS.includes(area)) return (libs[area] = { groups: {}, none: true, wait: Promise.resolve() });   // no library: nothing asked for (it would only be a 404)
  const L = (libs[area] = { groups: null, wait: fetch(`assets/${area}/manifest.json`).then((r) => (r.ok ? r.json() : { groups: {} })).then((m) => { L.groups = m.groups || {}; }).catch(() => { L.groups = {}; }) });
  return L;
}
let allWait = null;
const allLibs = () => (allWait ||= Promise.all(LIBS.map((a) => lib(a).wait)));
const split = (ref, area) => { const i = ref.indexOf(':'), a = i < 0 ? area : ref.slice(0, i), [g, k] = (i < 0 ? ref : ref.slice(i + 1)).split('/'); return [a, g, k]; };
const metaOf = (ref) => { const [a, g, k] = split(ref, S.room.theme), L = lib(a); return L.groups && L.groups[g] ? L.groups[g][k] || null : null; };
// the areas a room's back wall, bands, layers and skin are taken from ('area:key')
const refAreas = (r) => [...(r.walls || []), ...(r.bands || []), ...(r.par || [])].map((q) => q.k).concat(Object.values(r.skin || {})).filter((k) => typeof k === 'string' && k.includes(':')).map((k) => k.split(':')[0]);

// ---------------------------------------------------------------- a room's edit: what differs from what its code built
const keysOf = (r) => (r.gen ? EDIT_KEYS : BAKED_KEYS);   // a room painted whole: only its foes, things and collision
const sameL = (a, b) => JSON.stringify(a && a.length ? a : []) === JSON.stringify(b && b.length ? b : []);
const sameV = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
// the look as edited, less what is as the code made it
function lookEdit(r) {
  const L = r.look, C = r.codeLook || {}, o = {}; if (!L) return null;
  for (const k of LOOK_KEYS) { if (!(k in L)) continue;
    if (k === 'skin') { const s = {}; for (const [q, v] of Object.entries(L.skin || {})) if (!sameV(v, (C.skin || {})[q])) s[q] = v; if (Object.keys(s).length) o.skin = s; }
    else if (!sameV(L[k], C[k])) o[k] = L[k]; }
  return Object.keys(o).length ? o : null;
}
function stateOf(r) {
  const w = {};
  for (const k of keysOf(r)) {
    if (k === 'deco') { if (r.decoSet) w.deco = clone(r.deco || []); }
    else if (k === 'plate') { if (r.plateSet) w.plate = clone(r.plate || []); }
    else if (k === 'tiles') { const t = runsOf(r); if (t.length) w.tiles = t; }
    else if (k === 'look') { const L = lookEdit(r); if (L) w.look = clone(L); }
    else if (!sameL(r[k], r.codeBase[k])) w[k] = clone(r[k] || []);
  }
  return w;
}
// the room as its code built it with an edit laid over it (what the edit does not name goes back to the code)
function applyState(r, w) {
  for (const k of keysOf(r)) {
    if (k === 'deco') { r.decoSet = !!w.deco; r.deco = w.deco ? clone(w.deco) : null; }
    else if (k === 'plate') { r.plateSet = !!w.plate; r.plate = w.plate ? clone(w.plate) : null; }
    else if (k === 'tiles') setTiles(r, w.tiles || []);
    else if (k === 'look') setLook(r, w.look || null);
    else if (w[k]) r[k] = clone(w[k]); else if (r.codeBase[k]) r[k] = clone(r.codeBase[k]); else delete r[k];
  }
  if (r.gen) r.props ||= [];
  r.spawns ||= []; r.ents ||= []; r.zones ||= [];
}
// touch: the current room has just been changed (otherwise only rooms already in WORK are kept up)
function persist(touch = false) {
  const r = S.room; if (r && (touch || r.id in WORK)) {
    const w = stateOf(r);
    if (Object.keys(w).length) WORK[r.id] = { base: printOf(r, w), ...w };
    else if (EDITS[r.id]) WORK[r.id] = {};   // its committed edit (src/roomedits.js) taken back to its code: the import drops it
    else delete WORK[r.id];
  }
  try { localStorage.setItem(STORE, JSON.stringify(WORK)); localStorage.setItem(LIVE_KEY, JSON.stringify(WORK)); } catch (e) { status('could not keep the work in this browser (storage full?): save a .json'); }
  roomInfo();
}

// ---------------------------------------------------------------- rooms
let ROOM_IDS = [];
const editable = (id) => !!ROOMS[id] && (!!ROOMS[id].gen || !!ART.rooms[id]);
function listRooms() {
  const ord = (id) => { const A = AREA[ROOMS[id].area]; return A ? A.order : ROOMS[id].gen ? 999 : -1; };
  ROOM_IDS = Object.keys(ROOMS).filter(editable).sort((a, b) => ord(a) - ord(b) || a.localeCompare(b, undefined, { numeric: true }));
}
const roomLabel = (id) => { const r = ROOMS[id]; return id + (r.kind && r.kind !== 'room' ? ' (' + r.kind + ')' : '') + (r.gen ? '' : ' (painted whole)') + (WORK[id] ? ' •' : ''); };
function fillRooms() {
  const s = $('sRoom'); s.innerHTML = ''; let og = null, last = null;
  for (const id of ROOM_IDS) {
    const r = ROOMS[id], A = AREA[r.area], name = (A && A.name) || (r.gen ? r.area : 'Painted whole') || '—';
    if (name !== last) { og = document.createElement('optgroup'); og.label = name; s.appendChild(og); last = name; }
    const o = document.createElement('option'); o.value = id; o.textContent = roomLabel(id); og.appendChild(o);
  }
}
function openRoom(id) {
  if (!editable(id)) id = ROOM_IDS.includes('cloister_0') ? 'cloister_0' : ROOM_IDS[0];
  const r = ROOMS[id]; r.at(0, 0); if (!r.codeBase) applyEdits(r);   // a room painted whole is built with the game: what its code made is kept now, then its saved edit laid on
  if (WORK[id]) applyState(r, WORK[id]); else { if (r.gen) r.props ||= []; r.spawns ||= []; r.ents ||= []; }
  stopPlace(); S.hover = null; S.stroke = null; S.drag = null; S.ldrag = null; S.bgNew = null; S.band = null;
  S.room = r; S.sel = []; S.undo = []; S.redo = []; S.ghosts = null; S.decoV = null; S.plateV = null; S.cx = 0; S.cy = Math.max(0, r.h * TILE - viewH());
  G.room = r; G.roomId = id; G.rw = r.w * TILE; G.rh = r.h * TILE; G.save = G.save || { abil: {}, opened: [], broken: {} };
  if (r.gen) { need('deco_' + r.theme); need('tiles_' + r.theme); for (const a of r.atl || []) need(a); }
  for (const a of new Set([r.theme, ...(r.props || []).map((p) => split(p.ref, r.theme)[0]), ...refAreas(r)])) lib(a).wait.then(() => { if (S.room === r) { recompose(); checkRoom(); lists(); } });
  $('sRoom').value = id; history.replaceState(null, '', location.pathname + location.search + '#room=' + id);   // (the whole path: a bare '#…' would resolve against <base>, the game's root)
  fillAreas(true); fillScenery(); fillFoes(); fillThings(); fillGates($('ways')); setMode(S.mode, true); recompose(); checkRoom(); lists(); roomInfo();
  status(`${id}: ${r.w} × ${r.h} tiles, ${!r.gen ? 'painted whole (its foes, things and collision can be edited)' : r.kit ? 'designed by hand' : 'grown from the plan'}`);
}
// the room's pictures, painted again from its lists (leaving out what is being dragged, which is drawn on its own)
let art = null, artWait = false;
function recompose() {
  const r = S.room; if (!r) return;
  if (!r.gen) { const B = ART.rooms[r.id]; art = { img: B ? B.img : {}, baked: true }; artWait = false; S.dirty = true; return; }
  const hide = S.drag && S.drag.moved ? new Set(S.sel.map((s) => s.o)) : null, kept = {};
  if (hide) for (const k of ['props', ...SCENERY]) if (r[k] && r[k].some((o) => hide.has(o))) { kept[k] = r[k]; r[k] = r[k].filter((o) => !hide.has(o)); }
  try { sync(r); art = composeRoom(r); } catch (e) { console.error(e); status('the room could not be painted: ' + e.message); art = art || { img: {} }; }
  finally { Object.assign(r, kept); }
  artWait = !!(art.kitWait || art.decoWait || art.plateWait || art.roomWait); G.art = art; S.dirty = true;
}

// ---------------------------------------------------------------- the seed's foes and props, as the game stands them
// the foes the seed stands along the room's zones (src/enemies.js zoneSlots), as fixed places would name them
function ghosts() {
  const r = S.room; if (S.ghosts) return S.ghosts;
  let out = []; if (r.zones && r.zones.length) { try { out = zoneSlots(r).map(slotPlace); } catch (e) { console.warn('the seed\'s foes could not be stood', e); } }
  return (S.ghosts = out);
}
function slotPlace(s) {
  const K = KINDS[s.kind], def = K ? (K.spawn === 'place' ? 'edge' : K.spawn || 'edge') : 'edge', o = { kind: s.kind, x: s.x, y: s.y - (K && K.spawn === 'ceiling' ? K.h || 0 : 0) };
  if (s.sp !== def) o.sp = s.sp;   // the risen dead of a zone claw up out of the earth
  o.x0 = s.zone.x0; o.x1 = s.zone.x1; o.lv = s.lv; return o;
}
// the area's props as the room shows them: its own list once set by hand (r.decoSet), else as the seed stands them (src/world.js decoList)
// (a designed room paints only its library's pieces, src/areakit.js composeKit: it has none of these)
function decoView() { const r = S.room; if (!r.gen || r.kit) return []; if (r.decoSet) return r.deco || (r.deco = []); if (!S.decoV) { try { S.decoV = decoList(r); } catch (e) { S.decoV = []; } } return S.decoV; }
const decoPlain = (d) => { const o = { k: d.k, x: d.x, y: d.y }, mine = (decoProp(d.k) || {}).layer || 'back'; if (d.layer && d.layer !== mine) o.layer = d.layer; if (d.flip) o.flip = true; return o; };
// Before the first change to one of them, every foe of the zones becomes a fixed place of the room's own (r.spawns; the
// zones are emptied), and every prop the seed stood one of the room's own list (r.deco): the rest stay as they stood.
function ownGhosts() {
  const r = S.room, m = new Map(), gs = ghosts(); for (const g of gs) { const o = clone(g); (r.spawns ||= []).push(o); m.set(g, o); } r.zones = []; S.ghosts = [];
  if (gs.length) status(`the ${gs.length} foe${gs.length === 1 ? '' : 's'} the seed stood along this room's zones ${gs.length === 1 ? 'is a fixed place' : 'are fixed places'} now`);
  return m;
}
// The district's landmark plate's pieces as the room shows them (src/plates.js placed: its standards, windows, roses, crown
// niche and pillars, each where its bay puts it clear of the stairs), or the room's own list once set by hand (r.plateSet)
const hasPlate = (r) => !!r.gen && !!commissions[r.theme] && !plateOpen(r);
const platePlain = (q) => { const o = { k: q.k, x: q.x, y: q.y }; if (q.a != null && q.a !== PIECES[q.k][2]) o.a = q.a; for (const f of ['sill', 'lancet', 'inner', 'corbel']) if (q[f]) o[f] = true; return o; };
function plateView() {
  const r = S.room; if (!hasPlate(r) || r.noPlate) return []; if (r.plateSet) return r.plate || (r.plate = []);
  if (!S.plateV) { const out = []; try { r._placed = null; if (r.grandStair) out.push(...grandPieces(r).map(platePlain)); else for (let j = 0; j < r.ch; j++) for (let i = 0; i < r.cw; i++) for (const q of placed(r, i, j)) if (!q.gone && PIECES[q.k]) out.push(platePlain(q)); } catch (e) { console.error(e); } S.plateV = out; }
  return S.plateV;
}
function ownPlate() { const r = S.room, m = new Map(); if (r.plateSet) return m; const v = plateView(); r.plate = v.map((q) => { const o = clone(q); m.set(q, o); return o; }); r.plateSet = true; S.plateV = null; return m; }
function ownDeco() { const r = S.room, m = new Map(); if (r.decoSet) return m; const v = decoView(); r.deco = v.map((d) => { const o = decoPlain(d); m.set(d, o); return o; }); r.decoSet = true; S.decoV = null; return m; }
function own(sel) {
  const g = sel.some((s) => s.list === 'ghosts') ? ownGhosts() : null, d = sel.some((s) => s.list === 'deco') && !S.room.decoSet ? ownDeco() : null, pm = sel.some((s) => s.list === 'plate') && !S.room.plateSet ? ownPlate() : null;
  const find = (m, o, ks) => m.get(o) || [...m.values()].find((q) => ks.every((k) => q[k] === o[k])) || null;
  return sel.map((s) => (s.list === 'ghosts' && g ? { list: 'spawns', o: find(g, s.o, ['kind', 'x', 'y']) } : s.list === 'deco' && d ? { list: 'deco', o: find(d, s.o, ['k', 'x', 'y']) } : s.list === 'plate' && pm ? { list: 'plate', o: find(pm, s.o, ['k', 'x', 'y']) } : s)).filter((s) => s.o);
}
function fixZones() { const r = S.room; if (!ghosts().length && !(r.zones || []).length) return; pushUndo(); const m = ownGhosts(); S.sel = S.sel.map((s) => (s.list === 'ghosts' ? { list: 'spawns', o: m.get(s.o) } : s.list === 'zones' ? null : s)).filter((s) => s && s.o); changed(); }

// ---------------------------------------------------------------- what stands in the room: boxes, pictures
const tilesOf = () => 'tiles_' + S.room.theme, decoOf = () => 'deco_' + S.room.theme;
const frameOf = (atlas, k) => { const M = atlasMeta(atlas); return (M && M.frames && M.frames[k]) || null; };
const isCol = (f) => f.k === 'col' && !f.atlas;
const featAtlas = (f) => f.atlas || tilesOf();
const decoProp = (k) => ((atlasMeta(decoOf()) || {}).props || []).find((p) => p.k === k) || null;
function propBox(p) {
  const m = metaOf(p.ref); if (!m) return [p.x - 8, p.y - 16, 16, 16];
  const a = m.anchor || [m.w >> 1, m.h], x0 = Math.round(p.x - (p.flip ? m.w - a[0] : a[0])), y0 = Math.round(p.at === 'top' ? p.y : p.y - a[1]);
  return [x0, y0, m.w, m.h];
}
function frameBox(atlas, o) { const fr = frameOf(atlas, o.k); if (!fr) return [Math.round(o.x) - 8, Math.round(o.y) - 16, 16, 16]; return [Math.round(o.x) - (o.flip ? fr.w - fr.ox : fr.ox), Math.round(o.y) - fr.oy, fr.w, fr.h]; }
const featBox = (f) => (isCol(f) ? [f.x - 16, f.y0, 32, f.y1 - f.y0] : frameBox(featAtlas(f), f));
const poleBox = (q) => [q.x - 1, q.y0, (q.c || POLE).length + 2, q.y1 - q.y0];
function foeLook(kind) {
  if (KINDS[kind]) { const at = atlasOf(FAMILIES[KINDS[kind].family]); need(at); const A = ART.atlases[at], K = A && A.kinds && A.kinds[kind]; if (!K) return { at, fr: null }; const an = K.idle || K[Object.keys(K)[0]]; return { at, fr: an && an.frames[0] }; }
  if (ZOMBIES.includes(kind)) { const K = ART.atlases.zombie && ART.atlases.zombie.kinds[kind]; const an = K && (K.idle || K.walk || K[Object.keys(K)[0]]); return { at: 'zombie', fr: an && an.frames[0] }; }
  return { at: null, fr: null };
}
const foeY = (s) => s.y + (KINDS[s.kind] && KINDS[s.kind].spawn === 'ceiling' ? KINDS[s.kind].h || 0 : 0);
function foeBox(s) {
  const { at, fr } = foeLook(s.kind), A = at && ART.atlases[at], f = A && fr && A.frames[fr], y = foeY(s);
  if (!f) return [s.x - 8, y - 40, 16, 40];
  const flip = !!s.flip; return [Math.round(s.x) - (flip ? f.w - f.ox : f.ox), Math.round(y) - f.oy, f.w, f.h];
}
const THING_LOOK = { candle: ['props', 'candlestand'], brazier: ['props', 'brazier'], relic: ['props', 'plinth'], seal: ['props', 'seal'], warp: ['wayring', 'seat_0'] };
function thingLook(e) { if (e.type === 'chest') return ['props', `chest_${chestLook(e, S.room ? S.room.id : '', S.room ? tierAt(roomLv(S.room)) / 17 : 0)}_0`]; if (e.type === 'save') return [fontPack(S.room), 'whole']; if (e.type === 'vessel') return ['gates', e.what === 'mana' ? 'vesselM' : 'vesselL']; return THING_LOOK[e.type] || null; }
function entBox(e) {
  if (e.type === 'foe') return foeBox(e);
  const l = thingLook(e), A = l && ART.atlases[l[0]], f = A && A.frames[l[1]];
  if (!f) return [e.x - 8, e.y - 20, 16, 20];
  return [Math.round(e.x) - f.ox, Math.round(e.y) - f.oy - (e.type === 'vessel' ? 4 : 0), f.w, f.h];
}
function bandBox(b) { const im = kitPic(sref('parallax', b.k), S.room.theme, 0), h = im ? im.height : 64; return [b.x0 * TILE, b.y * TILE - h, (b.x1 - b.x0 + 1) * TILE, h]; }
const wallBox = (w) => [w.x0 * TILE, w.y0 * TILE, (w.x1 - w.x0 + 1) * TILE, (w.y1 - w.y0 + 1) * TILE];
const ringBox = (q) => frameBox('gates', { k: 'ring', x: q.x, y: q.y });
function boxOf(s) {
  const o = s.o; switch (s.list) {
    case 'props': return propBox(o); case 'spawns': case 'ghosts': return foeBox(o); case 'ents': return entBox(o);
    case 'feats': return featBox(o); case 'deco': return frameBox(decoOf(), o); case 'over': return frameBox(tilesOf(), o); case 'poles': return poleBox(o);
    case 'bands': return bandBox(o); case 'walls': return wallBox(o); case 'zones': return [o.x0, o.y - 24, Math.max(16, o.x1 - o.x0), 24];
    case 'plate': { const P = PIECES[o.k] || [16, 16]; return [o.x, o.y, P[0], P[1]]; }
    case 'bars': case 'cracks': case 'liquids': return wallBox(o); case 'bridges': return [o.x0, o.y, o.x1 - o.x0, TILE]; case 'rings': return ringBox(o);
    default: return null;
  }
}
const movable = (s) => MOVABLE.includes(s.list);
const flippable = (s) => ['props', 'spawns', 'ghosts', 'ents', 'deco', 'over'].includes(s.list) || (s.list === 'feats' && !isCol(s.o));
const layered = (s) => s.list === 'props' || s.list === 'deco' || (s.list === 'feats' && !!s.o.atlas);
const layerOf = (p) => p.layer || (metaOf(p.ref) || {}).layer || 'back';
const decoLayer = (d) => d.layer || (decoProp(d.k) || {}).layer || 'back';
const layerOfS = (s) => (s.list === 'props' ? layerOf(s.o) : s.list === 'deco' ? decoLayer(s.o) : s.list === 'feats' ? s.o.layer || 'back' : null);
// is a set piece or furnishing painted? (a designed room paints only those of an atlas of their own; a grown room only those
// clear of the masonry and off the landmark plate's murals: src/world.js composeRoom tells which, out.shown)
function featShown(f) { const r = S.room; if (f.atlas) return !!frameOf(f.atlas, f.k); if (r.kit) return false; return !!(art && art.shown && art.shown.has(f)) || S.sel.some((s) => s.o === f); }
// every selectable thing in the first way of working, front first
function items() {
  const r = S.room, out = [], tk = S.take, gen = !!r.gen;
  const P = gen ? (r.props || []).map((o) => ({ list: 'props', o })) : [], pl = (n) => P.filter((s) => layerOf(s.o) === n).reverse();
  const F = gen ? (r.feats || []).filter(featShown).map((o) => ({ list: 'feats', o })) : [], fl = (n) => F.filter((s) => (s.o.layer || 'back') === n).reverse();
  const D = decoView().map((o) => ({ list: 'deco', o })), dl = (n) => D.filter((s) => decoLayer(s.o) === n).reverse();
  if (tk.pieces) out.push(...pl('front'));
  if (tk.scenery) out.push(...dl('front'), ...fl('front'));
  const G_ = (l) => (gen ? (r[l] || []).map((o) => ({ list: l, o })).reverse() : []);
  if (tk.things) out.push(...G_('rings'), ...G_('bars'), ...G_('bridges'), ...(r.ents || []).map((o) => ({ list: 'ents', o })).reverse());
  if (tk.foes) out.push(...(r.spawns || []).map((o) => ({ list: 'spawns', o })).reverse(), ...ghosts().map((o) => ({ list: 'ghosts', o })).reverse());
  if (tk.pieces) out.push(...pl('mid'));
  if (tk.scenery && gen) out.push(...fl('over'), ...(r.over || []).map((o) => ({ list: 'over', o })).reverse());
  if (tk.pieces) out.push(...pl('back'));
  if (tk.scenery && gen) out.push(...dl('back'), ...(r.poles || []).map((o) => ({ list: 'poles', o })).reverse(), ...fl('back'), ...plateView().map((o) => ({ list: 'plate', o })).reverse());
  if (tk.things) out.push(...G_('cracks'), ...G_('liquids'));   // (last: a pool or a crack is large, and what stands in it comes first)
  return out;
}
const inBox = (b, x, y) => !!b && x >= b[0] && x < b[0] + b[2] && y >= b[1] && y < b[1] + b[3];
// a click lands on a picture only where it is drawn (not on its clear pixels), so a small thing before a large one is easy to take
const alphaC = new WeakMap();
function alphaAt(im, x, y) {
  let d = alphaC.get(im); if (d === undefined) { const c = canvasOf(im.width, im.height), x2 = c.getContext('2d', { willReadFrequently: true }); x2.drawImage(im, 0, 0); try { d = x2.getImageData(0, 0, im.width, im.height).data; } catch (e) { d = null; } alphaC.set(im, d); }
  return d ? d[(y * im.width + x) * 4 + 3] : 255;
}
function frameAlpha(atlas, k, px, py, flip) {
  const A = ART.atlases[atlas], f = A && A.frames[k]; if (!f || !A.img) return true;
  px = Math.floor(px); py = Math.floor(py); if (flip) px = f.w - 1 - px;
  return px < 0 || py < 0 || px >= f.w || py >= f.h ? false : alphaAt(A.img, f.x + px, f.y + py) > 0;
}
// (a pixel's width either way counts: a thin chain or a sconce is easy to miss by one)
const near = (fn, x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (fn(x + dx, y + dy)) return true; return false; };
// the district's landmark plate (assets/landmarks/<district>.png): each piece is cut from its row 256 at column a
const plateIms = {};
function plateIm(theme) { let im = plateIms[theme]; if (!im) { im = plateIms[theme] = new Image(); im.onload = () => { S.dirty = true; if (S.room && S.room.theme === theme && hasPlate(S.room)) fillScenery(); }; im.src = 'assets/landmarks/' + theme + '.png'; } return im.complete && im.naturalWidth ? im : null; }
const plateA = (o) => o.a ?? (PIECES[o.k] || [])[2] ?? 0;
function hitItem(s, x, y) {
  const b = boxOf(s), o = s.o; if (!b || !inBox([b[0] - 1, b[1] - 1, b[2] + 2, b[3] + 2], x, y)) return false;
  if (s.list === 'props') { const im = kitPic(o.ref, S.room.theme, 0); if (!im) return inBox(b, x, y);
    return near((X, Y) => { let px = Math.floor(X - b[0]); const py = Math.floor(Y - b[1]); if (px < 0 || py < 0 || px >= b[2] || py >= b[3]) return false; if (o.flip) px = b[2] - 1 - px; return alphaAt(im, px, py) > 0; }, x, y); }
  if (s.list === 'plate') { const im = plateIm(S.room.theme); if (!im) return inBox(b, x, y); return near((X, Y) => { const px = Math.floor(X - b[0]), py = Math.floor(Y - b[1]); return px >= 0 && py >= 0 && px < b[2] && py < b[3] && alphaAt(im, plateA(o) + px, 256 + py) > 0; }, x, y); }
  const fa = s.list === 'feats' && !isCol(o) ? featAtlas(o) : s.list === 'deco' ? decoOf() : s.list === 'over' ? tilesOf() : null;
  if (fa) return near((X, Y) => frameAlpha(fa, o.k, X - b[0], Y - b[1], o.flip), x, y);
  return inBox(b, x, y);
}
// first what is drawn under the pointer, front first; failing that, the smallest box of a piece, foe or thing it is in (a gap
// between a bench's legs), or of a small prop (never a set piece's, which would take every click on the wall behind it)
function pick(x, y) {
  const all = items();
  for (const s of all) if (hitItem(s, x, y)) return s;
  let best = null, area = Infinity; for (const s of all) { const b = boxOf(s); if (SCENERY.includes(s.list) && b[2] * b[3] > 1600) continue; if (inBox(b, x, y) && b[2] * b[3] < area) { best = s; area = b[2] * b[3]; } }
  return best;
}
// the third way: the back wall's regions and its bands, front first (the regions marked z are painted over the bands)
function bgItems() { const r = S.room, W = (r.walls || []).map((o) => ({ list: 'walls', o })); return [...W.filter((s) => s.o.z).reverse(), ...(r.bands || []).map((o) => ({ list: 'bands', o })).reverse(), ...W.filter((s) => !s.o.z).reverse()]; }
const bgPick = (x, y) => (S.room.gen ? bgItems().find((s) => inBox(boxOf(s), x, y)) || null : null);

// ---------------------------------------------------------------- drawing
const viewW = () => cv.width / S.zoom, viewH = () => cv.height / S.zoom;
function resize() { const r = cv.getBoundingClientRect(); cv.width = Math.max(1, Math.floor(r.width)); cv.height = Math.max(1, Math.floor(r.height)); ctx.imageSmoothingEnabled = false; S.dirty = true; }
function clampCam() { const r = S.room; if (!r) return; const W = r.w * TILE, H = r.h * TILE; S.cx = Math.max(-200, Math.min(W - viewW() + 200, S.cx)); S.cy = Math.max(-200, Math.min(H - viewH() + 200, S.cy)); }
function drawFlipped(im, x, y, flip) { if (!flip) { ctx.drawImage(im, x, y); return; } ctx.save(); ctx.translate(x + im.width, y); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0); ctx.restore(); }
const dashed = (on) => ctx.setLineDash(on ? [4 / S.zoom, 3 / S.zoom] : []);
function frame() {
  requestAnimationFrame(frame); G.tick++;
  const r = S.room;
  if (artWait && r && art) { if (art.roomWait ? needRoom(r.id) : art.plateWait ? prepared(r) : art.kitWait ? kitReady(r) : art.decoWait ? need(art.decoWait) : true) recompose(); }
  if ((G.tick & 15) === 0) thumbsLater();
  if (!S.dirty && !S.anim) return; S.dirty = false; S.anim = false;   // S.anim: a picture is still loading, so look again next frame
  if (!r || !art) return;
  const z = S.zoom, cx = Math.round(S.cx), cy = Math.round(S.cy), W = r.w * TILE, H = r.h * TILE;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.setLineDash([]); ctx.fillStyle = '#05040a'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(z, 0, 0, z, 0, 0);
  // the sky and the layers behind, as the game draws them with the camera here
  ctx.save(); ctx.beginPath(); ctx.rect(-cx, -cy, W, H); ctx.clip();
  ctx.fillStyle = r.fog || '#0a0814'; ctx.fillRect(0, 0, viewW(), viewH());
  if ($('cSky').checked) { G.ww = viewW(); G.wh = viewH(); G.cam.x = cx; G.cam.y = cy; ctx.save(); try { drawSky(ctx, Math.max(0, Math.min(cx, W - G.ww)), Math.max(0, Math.min(cy, H - G.wh))); } catch (e) { /* a land's sky that wants the game running */ } ctx.restore(); }
  ctx.restore();
  ctx.translate(-cx, -cy);
  const lay = (k) => ((art.img && art.img[k]) || []).forEach((im, i) => { if (!im) return; const R = art.layers?.[k]?.[i]?.runs; if (R) for (const [x, y, w, h, u, v] of R) ctx.drawImage(im, u, v, w, h, x, y, w, h); else ctx.drawImage(im, i * 1024, 0); });
  lay('back'); lay('tiles');
  const dragged = S.drag && S.drag.moved ? S.sel.filter((s) => s.list === 'props' || SCENERY.includes(s.list)) : [], front = (s) => layerOfS(s) === 'front';
  for (const s of dragged) if (!front(s)) drawItem(s);
  if (r.gen) { for (const q of r.liquids || []) drawLiquid(q); for (const q of r.cracks || []) drawCrack(q); }
  for (const e of r.ents || []) drawEnt(e);
  if (r.gen) { for (const q of r.bridges || []) drawBridge(q); for (const b of r.bars || []) drawBar(b); for (const q of r.rings || []) drawRing(q); }
  for (const s of r.spawns || []) drawFoe(s);
  for (const s of ghosts()) drawFoe(s, true);
  if ($('cFront').checked) lay('front');
  for (const s of dragged) if (front(s)) drawItem(s);
  // what the editor lays over it
  ctx.lineWidth = 1 / z;
  if ($('cColl').checked || S.mode === 'coll') drawColl();
  if ($('cGrid').checked || (S.mode === 'coll' && z >= 3)) { ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0; x <= W; x += TILE) ctx.fillRect(x, 0, 1 / z, H); for (let y = 0; y <= H; y += TILE) ctx.fillRect(0, y, W, 1 / z); ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let x = 0; x <= W; x += 640) ctx.fillRect(x, 0, 1 / z, H); for (let y = 0; y <= H; y += 400) ctx.fillRect(0, y, W, 1 / z); }
  for (const d of r.doors) { ctx.strokeStyle = '#4f8'; ctx.strokeRect(d.x, d.y, d.w, d.h); }
  if (S.mode === 'obj') drawObjOver(r, z); else if (S.mode === 'bg') drawBgOver(r, z); else drawCollOver(r, z);
  for (const w of S.warn || []) { if (w.x === undefined) continue; ctx.fillStyle = '#ff9a3a'; ctx.fillRect(w.x - 3, w.y - 12, 6, 8); ctx.fillRect(w.x - 3, w.y - 3, 6, 2); }
}
function drawObjOver(r, z) {
  if (S.take.foes) for (const q of r.zones || []) { const on = S.sel.some((s) => s.o === q); ctx.strokeStyle = on ? '#ff9090' : 'rgba(255,120,120,.55)'; ctx.lineWidth = (on ? 2 : 1) / z; dashed(!on); ctx.beginPath(); ctx.moveTo(q.x0, q.y - 1); ctx.lineTo(q.x1, q.y - 1); ctx.stroke(); dashed(false); ctx.lineWidth = 1 / z; if (on) label('zone: ' + q.kinds.join(', '), (q.x0 + q.x1) / 2, q.y - 4, '#ff9090'); }
  if ($('cOutline').checked) for (const s of items()) { const b = boxOf(s); ctx.strokeStyle = s.list === 'props' ? { back: 'rgba(120,160,255,.5)', mid: 'rgba(120,255,200,.5)', front: 'rgba(255,200,120,.6)' }[layerOf(s.o)] : SCENERY.includes(s.list) ? 'rgba(160,220,255,.45)' : s.list === 'spawns' || s.list === 'ghosts' || s.o.type === 'foe' ? 'rgba(255,90,90,.7)' : 'rgba(255,230,120,.7)'; dashed(s.list === 'ghosts' || SCENERY.includes(s.list)); ctx.strokeRect(b[0], b[1], b[2], b[3]); }
  dashed(false);
  if (S.hover && !S.sel.some((s) => s.o === S.hover.o)) { const b = boxOf(S.hover); if (b) { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.strokeRect(b[0], b[1], b[2], b[3]); } }
  for (const s of S.sel) { if (s.list === 'zones') continue; const b = boxOf(s); if (!b) continue; ctx.strokeStyle = '#e0a0ff'; ctx.lineWidth = 2 / z; ctx.strokeRect(b[0] - 1, b[1] - 1, b[2] + 2, b[3] + 2); ctx.lineWidth = 1 / z; if (!movable(s) || s.o.x === undefined) continue; const ay = s.o.y ?? s.o.y1; ctx.fillStyle = '#e0a0ff'; ctx.fillRect(s.o.x - 2, ay - 0.5, 4, 1); ctx.fillRect(s.o.x - 0.5, ay - 2, 1, 4); }
  if (S.band) { const [x0, y0, x1, y1] = S.band; ctx.strokeStyle = '#e0a0ff'; ctx.strokeRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0)); }
  if (S.place && (S.placeAt || S.gNew)) { ctx.globalAlpha = 0.75; drawItem(ghost()); ctx.globalAlpha = 1; }
}
function drawBgOver(r, z) {
  if (!r.gen) return;
  for (const s of bgItems()) { const b = boxOf(s), on = S.sel.some((q) => q.o === s.o); ctx.strokeStyle = on ? '#e0a0ff' : s.list === 'bands' ? 'rgba(120,255,170,.6)' : s.o.z ? 'rgba(255,190,110,.6)' : 'rgba(120,200,255,.6)'; ctx.lineWidth = (on ? 2 : 1) / z; dashed(!on); ctx.strokeRect(b[0], b[1], b[2], b[3]); }
  dashed(false); ctx.lineWidth = 1 / z;
  if (S.hover && !S.sel.some((s) => s.o === S.hover.o)) { const b = boxOf(S.hover); if (b) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.strokeRect(b[0], b[1], b[2], b[3]); } }
  for (const s of S.sel) { const b = boxOf(s); if (!b) continue; ctx.fillStyle = '#e0a0ff'; const hs = 4 / z, hd = (x, y) => ctx.fillRect(x - hs / 2, y - hs / 2, hs, hs);
    hd(b[0], b[1] + b[3] / 2); hd(b[0] + b[2], b[1] + b[3] / 2); if (s.list === 'walls') { hd(b[0] + b[2] / 2, b[1]); hd(b[0] + b[2] / 2, b[1] + b[3]); hd(b[0], b[1]); hd(b[0] + b[2], b[1]); hd(b[0], b[1] + b[3]); hd(b[0] + b[2], b[1] + b[3]); }
    label((s.list === 'walls' ? 'wall: ' : 'band: ') + s.o.k, b[0] + b[2] / 2, b[1] - 2, '#e0a0ff'); }
  if (S.bgNew) { const a = S.bgNew, tx0 = Math.floor(Math.min(a.x, a.x2) / TILE), tx1 = Math.floor(Math.max(a.x, a.x2) / TILE), ty0 = Math.floor(Math.min(a.y, a.y2) / TILE), ty1 = Math.floor(Math.max(a.y, a.y2) / TILE);
    ctx.strokeStyle = '#e0a0ff'; ctx.lineWidth = 2 / z; ctx.strokeRect(tx0 * TILE, ty0 * TILE, (tx1 - tx0 + 1) * TILE, (S.place.list === 'bands' ? 1 : ty1 - ty0 + 1) * TILE); ctx.lineWidth = 1 / z; }
}
function drawCollOver(r, z) {
  if (S.place) { if (S.placeAt || S.gNew) { ctx.globalAlpha = 0.75; drawItem(ghost()); ctx.globalAlpha = 1; } return; }
  const [mx, my] = S.mouse, tx = Math.floor(mx / TILE), ty = Math.floor(my / TILE), st = S.stroke;
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 1 / z;
  if (st && st.tool === 'rect') { const [x0, y0] = st.a, [x1, y1] = st.b; ctx.fillStyle = 'rgba(224,160,255,.25)'; ctx.fillRect(Math.min(x0, x1) * TILE, Math.min(y0, y1) * TILE, (Math.abs(x1 - x0) + 1) * TILE, (Math.abs(y1 - y0) + 1) * TILE); ctx.strokeRect(Math.min(x0, x1) * TILE, Math.min(y0, y1) * TILE, (Math.abs(x1 - x0) + 1) * TILE, (Math.abs(y1 - y0) + 1) * TILE); return; }
  if (st && st.tool === 'flight') { ctx.fillStyle = 'rgba(255,220,60,.6)'; for (const [x, y, t] of flightCells(st.a, st.b)) { const X = x * TILE, Y = y * TILE; ctx.beginPath(); if (t === T.UP) { ctx.moveTo(X, Y + TILE); ctx.lineTo(X + TILE, Y); ctx.lineTo(X + TILE, Y + TILE); } else { ctx.moveTo(X, Y); ctx.lineTo(X + TILE, Y + TILE); ctx.lineTo(X, Y + TILE); } ctx.fill(); ctx.strokeRect(X, Y, TILE, TILE); } return; }
  const n = S.tile.tool === 'brush' ? S.tile.size : 1, h = Math.floor((n - 1) / 2);
  ctx.strokeRect((tx - h) * TILE, (ty - h) * TILE, n * TILE, n * TILE);
}
function drawItem(s) {
  const o = s.o; switch (s.list) {
    case 'props': drawProp(o); break;
    case 'feats': if (isCol(o)) drawCol(o); else drawFrame(featAtlas(o), o); break;
    case 'deco': drawFrame(decoOf(), o); break;
    case 'over': drawFrame(tilesOf(), o); break;
    case 'poles': drawPole(o); break;
    case 'spawns': case 'ghosts': drawFoe(o, s.list === 'ghosts'); break;
    case 'ents': drawEnt(o); break;
    case 'bars': drawBar(o); break; case 'rings': drawRing(o); break; case 'bridges': drawBridge(o); break;
    case 'cracks': drawCrack(o); break; case 'liquids': drawLiquid(o); break;
    case 'plate': drawPlate(o); break;
  }
}
function drawPlate(o) { const im = plateIm(S.room.theme), [w, h] = PIECES[o.k] || [16, 16]; if (im) ctx.drawImage(im, plateA(o), 256, w, h, o.x, o.y, w, h); else { ctx.strokeStyle = VIOLET; ctx.strokeRect(o.x, o.y, w, h); } }
// the ways through, as src/enemies.js drawBar, the rings and the bridge draw them while shut (a false wall and a crack are
// painted with the room: only their outline here)
const VIOLET = 'rgba(200,120,255,.9)', AMBER = 'rgba(255,170,60,.9)';
function pic(at, k, x, y) { if (need(at) && frameOf(at, k)) { draw(ctx, at, k, x, y); return true; } S.anim = true; return false; }
function outlined(b, c, t) { ctx.strokeStyle = c; ctx.lineWidth = 1 / S.zoom; dashed(true); ctx.strokeRect(b[0] + 0.5 / S.zoom, b[1] + 0.5 / S.zoom, b[2] - 1 / S.zoom, b[3] - 1 / S.zoom); dashed(false); if (t) label(t, b[0] + b[2] / 2, b[1] - 2, c); }
const gateName = (b) => (b.kind === 'phobos' ? 'grille' : b.kind) + (typeof b.needs === 'string' ? ' · ' + b.needs : typeof b.needs === 'function' ? ' · its code' : '');
function drawBar(b) {
  const B = wallBox(b), [x0, y0, w, h] = B, x = x0 + w / 2, y = y0 + h, k = b.kind;
  if (b.look) pic(b.atlas || 'phobos', b.look, x, y);
  else if (k === 'grate' || k === 'portc') pic('gates', k, x, y);
  else if (k === 'seal') pic('props', 'seal', x, y);
  else if (k === 'gaol' || k === 'keep') pic('gates', k === 'gaol' ? 'sealGaol' : 'sealKeep', x, y);
  else if (k === 'dark') { ctx.fillStyle = 'rgba(4,3,12,.88)'; ctx.fillRect(x0, y0, w, h); }
  else if (k === 'spirit') { ctx.fillStyle = 'rgba(201,149,255,.35)'; ctx.fillRect(x0 - 2, y0, w + 4, h); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x - 2, y0, 4, h); }
  outlined(B, VIOLET, gateName(b));
}
function drawRing(q) { if (need('gates')) { for (let yy = 2 * TILE; yy < q.y; yy += 16) draw(ctx, 'gates', 'chain', q.x - 2, yy); draw(ctx, 'gates', 'ring', q.x, q.y); } else S.anim = true; outlined(ringBox(q), VIOLET, 'ring'); }
function drawBridge(q) { const at = tilesOf(), ok = need(at) && frameOf(at, 'crumble'); for (let xx = q.x0; xx < q.x1; xx += TILE) { if (ok) draw(ctx, at, 'crumble', xx, q.y); else { ctx.fillStyle = '#653c22'; ctx.fillRect(xx, q.y, 15, 5); } } outlined(boxOf({ list: 'bridges', o: q }), VIOLET, 'gives way'); }
function drawCrack(q) { outlined(wallBox(q), AMBER, 'cracked floor (the dive breaks it)'); }
function drawLiquid(q) { const [x0, y0, w, h] = wallBox(q), lava = q.kind === 'lava'; ctx.fillStyle = lava ? 'rgba(255,96,32,.5)' : 'rgba(60,130,230,.42)'; ctx.fillRect(x0, y0 + 4, w, h - 4); ctx.fillStyle = lava ? 'rgba(255,200,90,.85)' : 'rgba(170,220,255,.8)'; ctx.fillRect(x0, y0 + 4, w, 1); outlined([x0, y0, w, h], lava ? AMBER : 'rgba(120,190,255,.9)', q.kind); }
function drawFrame(atlas, o) { if (need(atlas) && frameOf(atlas, o.k)) draw(ctx, atlas, o.k, o.x, o.y, !!o.flip); else { S.anim = true; const b = frameBox(atlas, o); ctx.fillStyle = 'rgba(160,200,255,.35)'; ctx.fillRect(b[0], b[1], b[2], b[3]); } }
function drawCol(f) { const at = tilesOf(); if (!need(at)) { S.anim = true; return; } const x = f.x - 16; for (let y = f.y0 + 16; y < f.y1 - 16; y += 16) draw(ctx, at, 'col', x, y); draw(ctx, at, 'colTop', x, f.y0); draw(ctx, at, 'colBase', x, f.y1 - 16); }
function drawPole(q) { const pc = q.c || POLE; pc.forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(q.x + k, q.y0, 1, q.y1 - q.y0); }); for (let y = q.y0 + 20; y < q.y1; y += 48) { ctx.fillStyle = pc[3]; ctx.fillRect(q.x - 1, y, pc.length + 1, 2); } }
function drawProp(p) { const im = kitPic(p.ref, S.room.theme, p.dim || 0); const b = propBox(p); if (im) drawFlipped(im, b[0], b[1], p.flip); else { S.anim = true; ctx.fillStyle = 'rgba(160,120,255,.4)'; ctx.fillRect(b[0], b[1], b[2], b[3]); } }
function drawFoe(s, seed = false) {
  const { at, fr } = foeLook(s.kind), y = foeY(s);
  if (at && fr && ART.atlases[at]) draw(ctx, at, fr, s.x, y, !!s.flip);
  else { S.anim = true; ctx.fillStyle = 'rgba(255,60,60,.5)'; ctx.fillRect(s.x - 8, y - 40, 16, 40); }
  label(s.kind, s.x, foeBox(s)[1] - 2, seed ? '#d8a0a0' : '#ff8080');
}
function drawEnt(e) {
  if (e.type === 'foe') { drawFoe(e); label('sentry', e.x, e.y + 8, '#ff8080'); return; }
  const l = thingLook(e);
  if (l && ART.atlases[l[0]] && ART.atlases[l[0]].frames[l[1]]) { draw(ctx, l[0], l[1], e.x, e.y - (e.type === 'vessel' ? 4 : 0)); if (e.type === 'candle' || e.type === 'brazier') { const P = ART.atlases.props.anims, an = e.type === 'candle' ? P.flame : P.fire; if (an) draw(ctx, 'props', an.frames[0], e.x, e.y - (e.type === 'candle' ? 29 : 27)); } }
  else { ctx.fillStyle = 'rgba(255,220,100,.45)'; ctx.fillRect(e.x - 8, e.y - 20, 16, 20); }
  if (e.type !== 'candle') label(e.type + (e.item ? ':' + e.item : e.what ? ':' + e.what : ''), e.x, entBox(e)[1] - 2, '#ffe07a');
}
function label(t, x, y, c) { if (S.zoom < 2 && !$('cOutline').checked) return; ctx.font = '8px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(0,0,0,.6)'; const w = ctx.measureText(t).width; ctx.fillRect(x - w / 2 - 1, y - 8, w + 2, 9); ctx.fillStyle = c; ctx.fillText(t, x, y); ctx.textAlign = 'left'; }
function drawColl() {
  const r = S.room, z = S.zoom, strong = S.mode === 'coll', x0 = Math.max(0, Math.floor(S.cx / TILE)), x1 = Math.min(r.w - 1, Math.ceil((S.cx + viewW()) / TILE)), y0 = Math.max(0, Math.floor(S.cy / TILE)), y1 = Math.min(r.h - 1, Math.ceil((S.cy + viewH()) / TILE));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * r.w + x, t = r.g[i], X = x * TILE, Y = y * TILE, k = kindAt(r, i);
    if (k === BARRIER) { ctx.fillStyle = strong ? 'rgba(200,120,255,.42)' : 'rgba(200,120,255,.26)'; ctx.fillRect(X, Y, TILE, TILE); ctx.strokeStyle = 'rgba(200,120,255,.7)'; ctx.lineWidth = 1 / z; ctx.beginPath(); ctx.moveTo(X, Y + TILE); ctx.lineTo(X + TILE, Y); ctx.stroke(); }   // a barrier painted as collision: solid, unseen
    else if (t === T.SOLID) { ctx.fillStyle = strong ? 'rgba(255,60,60,.34)' : 'rgba(255,60,60,.22)'; ctx.fillRect(X, Y, TILE, TILE); }
    else if (t === T.PLAT) { ctx.fillStyle = 'rgba(80,200,255,.6)'; ctx.fillRect(X, Y, TILE, 3); }
    else if (t === T.UP || t === T.DOWN) { ctx.fillStyle = 'rgba(255,220,60,.45)'; ctx.beginPath(); if (t === T.UP) { ctx.moveTo(X, Y + TILE); ctx.lineTo(X + TILE, Y); ctx.lineTo(X + TILE, Y + TILE); } else { ctx.moveTo(X, Y); ctx.lineTo(X + TILE, Y + TILE); ctx.lineTo(X, Y + TILE); } ctx.fill(); }
    if (!strong) continue;
    const m = r.bm && r.bm[i]; if (m) { ctx.fillStyle = m === 4 ? 'rgba(255,170,60,.8)' : 'rgba(200,120,255,.8)'; ctx.fillRect(X + 6, Y + 6, 4, 4); }   // a barrier, a false wall, a bridge (violet) or a crack (amber)
    if (r.codeGrid && r.codeGrid[i] !== k) { ctx.strokeStyle = '#e0a0ff'; ctx.lineWidth = 1 / z; ctx.strokeRect(X + 0.5 / z, Y + 0.5 / z, TILE - 1 / z, TILE - 1 / z); } }
}

// ---------------------------------------------------------------- editing: every change is one undo step
const snap = () => stateOf(S.room);
function pushUndo() { S.undo.push(snap()); if (S.undo.length > 100) S.undo.shift(); S.redo.length = 0; }
function restore(st) { applyState(S.room, st); S.sel = []; changed(); }
function undo() { const st = S.undo.pop(); if (!st) return; S.redo.push(snap()); restore(st); }
function redo() { const st = S.redo.pop(); if (!st) return; S.undo.push(snap()); restore(st); }
function begin() { pushUndo(); S.sel = own(S.sel); }
function changed(full = true) {
  S.hover = null; S.ghosts = null; S.decoV = null; S.plateV = null; recompose(); persist(true); checkRoom();
  if (full) { inspector(); lists(); } else inspectorValues();
  if (S.mode === 'coll') collInfo(); else if (S.mode === 'bg' && full) lookPane();
  fillRoomMark();
}
function fillRoomMark() { const o = [...$('sRoom').options].find((q) => q.value === S.room.id); if (o) o.textContent = roomLabel(S.room.id); }
const snapV = (v, alt) => { const n = alt ? 1 : +$('sSnap').value; return Math.round(v / n) * n; };
// a foe's or a thing's x is the middle of a tile (8 px in) when snapped to tiles
const snapX = (s, v, alt) => (!alt && ['spawns', 'ghosts', 'ents', 'rings'].includes(s.list) && +$('sSnap').value === 16 ? Math.floor(v / 16) * 16 + 8 : snapV(v, alt));
// where a thing stands: its x and its foot (a column's and a pole's, the foot of the shaft; a box's, its tiles)
const startOf = (o) => ({ x: o.x, y: o.y, y0: o.y0, y1: o.y1, x0: o.x0, x1: o.x1 });
// moved by dx, dy px: a box of tiles (a barrier, a crack, a pool) and a bridge by whole tiles
function putAt(o, st, dx, dy, list) {
  if (BOXED.includes(list)) { const tx = Math.round(dx / TILE), ty = Math.round(dy / TILE); o.x0 = st.x0 + tx; o.x1 = st.x1 + tx; o.y0 = st.y0 + ty; o.y1 = st.y1 + ty; return; }
  if (list === 'bridges') { const tx = Math.round(dx / TILE) * TILE; o.x0 = st.x0 + tx; o.x1 = st.x1 + tx; o.y = st.y + Math.round(dy / TILE) * TILE; return; }
  o.x = st.x + dx; if (st.y !== undefined) o.y = st.y + dy; if (st.y0 !== undefined) { o.y0 = st.y0 + dy; o.y1 = st.y1 + dy; }
}
// where a thing is held when it is moved or pasted: its x and its foot, in px
const anchor = (list, o) => (BOXED.includes(list) ? [o.x0 * TILE, (o.y1 + 1) * TILE] : list === 'bridges' ? [o.x0, o.y] : [o.x, o.y ?? o.y1]);
const newVessel = () => { const ids = new Set((S.room.ents || []).map((e) => e.id)); let n = 2, id = S.room.id; while (ids.has(id)) id = S.room.id + ':v' + n++; return id; };
function del() { if (!S.sel.length) return; begin(); const r = S.room; for (const s of S.sel) { const L = r[s.list], i = L ? L.indexOf(s.o) : -1; if (i >= 0) L.splice(i, 1); } S.sel = []; changed(); }
function dup() {
  if (!S.sel.length) return; begin(); const r = S.room, n = [];
  for (const s of S.sel) { const o = clone(s.o);
    if (ONE.includes(s.list)) { status(`a room has one ${s.list === 'cracks' ? 'cracked floor' : 'floor that gives way'}`); continue; }
    if (BOXED.includes(s.list)) { const w = o.x1 - o.x0 + 1; o.x0 += w; o.x1 += w; } else if (movable(s)) o.x += 16; else if (s.list === 'walls') { const w = o.x1 - o.x0 + 1; o.x0 += w; o.x1 += w; } else if (s.list === 'bands') { const w = o.x1 - o.x0 + 1; o.x0 = Math.max(0, Math.min(r.w - w, o.x0 + w)); o.x1 = o.x0 + w - 1; } else if (s.list === 'zones') { o.y -= 64; }
    if (o.type === 'vessel') o.id = newVessel(); (r[s.list] ||= []).push(o); n.push({ list: s.list, o }); }
  if (!n.length) { S.undo.pop(); return; } S.sel = n; changed();
}
function flip() { if (!S.sel.some(flippable)) return; begin(); for (const s of S.sel.filter(flippable)) { if (s.o.flip) delete s.o.flip; else s.o.flip = true; } changed(); }
function setLayer(s, v) { if (s.list === 'props') { s.o.layer = v; return; } const mine = s.list === 'deco' ? (decoProp(s.o.k) || {}).layer || 'back' : 'back'; if (v === mine) delete s.o.layer; else s.o.layer = v; }
function layer(d) {
  if (S.mode !== 'obj' || !S.sel.some(layered)) return; begin();
  const ls = S.sel.filter(layered); for (const s of ls) { const L = LAYERS[s.list], i = Math.max(0, Math.min(L.length - 1, L.indexOf(layerOfS(s)) + d)); setLayer(s, L[i]); }
  changed(); status('layer: ' + ls.map(layerOfS).join(', '));
}
function nudge(dx, dy, big) {
  if (S.mode === 'bg') { const ws = S.sel.filter((s) => s.list === 'walls' || s.list === 'bands'); if (!ws.length) return; pushUndo(); for (const s of ws) { const o = s.o; o.x0 += dx; o.x1 += dx; if (s.list === 'walls') { o.y0 += dy; o.y1 += dy; } else o.y += dy; } changed(false); return; }
  if (S.mode !== 'obj' || !S.sel.some(movable)) return; begin(); const n = big ? 16 : +$('sSnap').value || 1;
  for (const s of S.sel.filter(movable)) { const m = BOXED.includes(s.list) || s.list === 'bridges' ? 16 : n; putAt(s.o, startOf(s.o), dx * m, dy * m, s.list); }
  changed(false);
}
function selectAll() { S.sel = S.mode === 'obj' ? items().filter(movable) : S.mode === 'bg' ? bgItems() : []; inspector(); S.dirty = true; status(`${S.sel.length} selected`); }

// ---------------------------------------------------------------- copy and paste (kept in localStorage, so it crosses rooms and tabs)
function copySel() { const sel = S.sel.filter(movable); if (!sel.length) return; localStorage.setItem(CLIP, JSON.stringify({ theme: S.room.theme, items: sel.map((s) => ({ list: s.list === 'ghosts' ? 'spawns' : s.list, o: s.o })) })); status(`copied ${sel.length}`); }
function paste() {
  let c; try { c = JSON.parse(localStorage.getItem(CLIP) || 'null'); } catch (e) { c = null; } if (!c || !c.items || !c.items.length) return;
  const r = S.room, same = c.theme === r.theme;
  // a room painted whole takes foes and things only; an area's own props, furnishings and ground stay in rooms of that area
  const its = c.items.filter((it) => (r.gen || ['spawns', 'ents'].includes(it.list)) && (same || !(it.list === 'deco' || it.list === 'over' || (it.list === 'feats' && !it.o.atlas))) && (it.list !== 'plate' || hasPlate(r)));
  if (!its.length) { status('nothing copied can stand in this room (an area\'s own props, furnishings and ground stay in that area)'); return; }
  const at = (it) => anchor(it.list, it.o), x0 = Math.min(...its.map((i) => at(i)[0])), y0 = Math.max(...its.map((i) => at(i)[1])), n = [];
  let [mx, my] = S.mouse; if (mx < S.cx || mx > S.cx + viewW() || my < S.cy || my > S.cy + viewH()) { mx = S.cx + viewW() / 2; my = S.cy + viewH() / 2; }
  pushUndo(); if (its.some((i) => i.list === 'deco')) ownDeco(); if (its.some((i) => i.list === 'plate')) ownPlate();
  for (const it of its) { const o = clone(it.o);
    if (it.list === 'props') { const [a, g, k] = split(o.ref, c.theme); o.ref = (a === r.theme ? '' : a + ':') + g + '/' + k; }   // a piece keeps its own library wherever it goes
    if (o.type === 'vessel') o.id = newVessel();
    if (ONE.includes(it.list)) r[it.list] = [];   // a room has one bridge and one crack: the one pasted takes its place
    const [ax, ay] = at(it); putAt(o, startOf(o), snapV(mx + (ax - x0), false) - ax, snapV(my + (ay - y0), false) - ay, it.list); (r[it.list] ||= []).push(o); n.push({ list: it.list, o }); }
  S.sel = n; changed(); status(`pasted ${n.length}${n.length < c.items.length ? ` (${c.items.length - n.length} left out: they belong to another area)` : ''}`);
}

// ---------------------------------------------------------------- placing new things
// a column or a pole stands from the floor under the pointer to the vault over it
function colSpan(x, y) {
  const r = S.room, tx = Math.floor(x / TILE), ty = clamp(Math.floor(y / TILE), 0, r.h - 1); let y0 = null, y1 = null;
  for (let t = ty; t < r.h; t++) if (r.at(tx, t) === T.SOLID) { y1 = t * TILE; break; }
  if (y1 === null) y1 = r.h * TILE;
  for (let t = Math.min(ty, y1 / TILE - 1); t >= 0; t--) if (r.at(tx, t) === T.SOLID) { y0 = (t + 1) * TILE; break; }
  if (y0 === null || y1 - y0 < 48) y0 = Math.max(0, y1 - 96);
  return [y0, y1];
}
// the ways through: where one set down at (x, y) stands. A barrier fills the passage over the floor under the pointer (up
// to five rows, to the vault); a pool lies on that floor; a crack is that floor; a bridge's deck is the row clicked.
function floorRow(tx, ty) { const r = S.room; ty = clamp(ty, 0, r.h - 1); while (ty < r.h - 1 && r.at(tx, ty) === T.AIR) ty++; return ty; }
function gateGhost(p, x, y) {
  const r = S.room, tx = clamp(Math.floor(x / TILE), 0, r.w - 1), ty = clamp(Math.floor(y / TILE), 0, r.h - 1), o = clone(p.o) || {}, f = floorRow(tx, ty), a = clamp(tx - 3, 0, Math.max(0, r.w - 6));
  if (p.list === 'rings') return { x: tx * TILE + 8, y: ty * TILE };
  if (p.list === 'bars') { let y0 = Math.max(0, f - 1); while (y0 > Math.max(0, f - 5) && r.at(tx, y0 - 1) === T.AIR) y0--; return { ...o, x0: tx, y0, x1: tx, y1: Math.max(y0, f - 1) }; }
  if (p.list === 'cracks') { const y0 = Math.min(f, r.h - 2); return { x0: a, y0, x1: a + 5, y1: y0 + 1 }; }
  if (p.list === 'bridges') return { x0: a * TILE, x1: (a + 6) * TILE, y: ty * TILE };
  return { ...o, x0: a, y0: Math.max(0, f - 3), x1: a + 5, y1: Math.max(0, f - 1) };   // a pool
}
// one dragged out (S.gNew): the box of tiles dragged, a bridge along the row it was started on
function gateBox(p, d) {
  const r = S.room, tx0 = clamp(Math.floor(Math.min(d.x, d.x2) / TILE), 0, r.w - 1), tx1 = clamp(Math.floor(Math.max(d.x, d.x2) / TILE), 0, r.w - 1), ty0 = clamp(Math.floor(Math.min(d.y, d.y2) / TILE), 0, r.h - 1), ty1 = clamp(Math.floor(Math.max(d.y, d.y2) / TILE), 0, r.h - 1);
  if (tx1 === tx0 && ty1 === ty0) return gateGhost(p, d.x, d.y);
  if (p.list === 'bridges') return { x0: tx0 * TILE, x1: (tx1 + 1) * TILE, y: clamp(Math.floor(d.y / TILE), 0, r.h - 1) * TILE };
  return { ...(clone(p.o) || {}), x0: tx0, y0: ty0, x1: tx1, y1: ty1 };
}
const dragPlaced = (p) => !!p && (BOXED.includes(p.list) || p.list === 'bridges');
function ghost() {
  const p = S.place, [x, y] = S.placeAt || S.mouse, alt = S.alt;
  if (GATE_LISTS.includes(p.list)) return { list: p.list, o: S.gNew ? gateBox(p, S.gNew) : gateGhost(p, x, y) };
  if (p.list === 'plate') { const [w, h] = PIECES[p.o.k] || [16, 16]; return { list: 'plate', o: { ...clone(p.o), x: snapV(x - w / 2, alt), y: snapV(y - h / 2, alt) } }; }
  if (p.list === 'props') { const m = p.meta || {}, o = { ref: p.ref, x: snapV(x, alt), y: snapV(y, alt) }; if (m.at === 'ceil') o.at = 'top'; return { list: 'props', o }; }
  if (p.list === 'poles' || (p.list === 'feats' && p.o.k === 'col')) { const X = snapV(x, alt), [y0, y1] = colSpan(X, y); return { list: p.list, o: p.list === 'poles' ? { x: X, y0, y1 } : { k: 'col', x: X, y0, y1 } }; }
  return { list: p.list, o: { ...clone(p.o), x: snapX({ list: p.list }, x, alt), y: snapV(y, alt) } };
}
function startPlace(p) { S.place = p; S.sel = []; inspector(); status(S.mode === 'bg' ? (p.list === 'walls' ? 'drag out the region of wall in the room (Shift: keep placing, Esc: stop)' : 'click where the band\'s foot stands, or drag along it (Shift: keep placing, Esc: stop)') : dragPlaced(p) ? (p.list === 'bridges' ? 'click the row its deck lies on, or drag along it (Shift: keep placing, Esc: stop)' : 'click over the floor it stands on, or drag out its box (Shift: keep placing, Esc: stop)') : 'click in the room to place it (Shift: keep placing, Esc: stop)'); $('hint').textContent = 'placing ' + (p.name || p.ref || (p.o && (p.o.kind || p.o.type || p.o.k)) || ''); S.dirty = true; }
function stopPlace() { S.place = null; S.placeAt = null; S.bgNew = null; S.gNew = null; document.querySelectorAll('.it.on').forEach((e) => e.classList.remove('on')); $('hint').textContent = ''; S.dirty = true; }
function placeAt(shift) {
  const g = ghost(), r = S.room; pushUndo(); if (g.list === 'deco') ownDeco(); if (g.list === 'plate') ownPlate();
  if (g.o.type === 'vessel') g.o.id = newVessel();
  const was = ONE.includes(g.list) && (r[g.list] || []).length; if (was) r[g.list] = [];   // a room has one bridge and one crack
  if (g.list === 'cracks') { const o = g.o; for (let y = o.y0; y <= o.y1; y++) for (let x = o.x0; x <= o.x1; x++) paintCell(x, y, T.SOLID); setTiles(r, runsOf(r)); }   // a crack is a floor of masonry
  (r[g.list] ||= []).push(g.o); S.sel = [g]; S.gNew = null; changed();
  if (was) status(`it takes the place of the room's other ${g.list === 'cracks' ? 'cracked floor' : 'floor that gives way'} (a room has one)`);
  if (!shift) stopPlace();
}
// a click (or a drag, for what is a box) with something to set down, in the first or the second way of working
function placeDown(ev, x, y) {
  if (ev.button !== 0) return; S.placeAt = [x, y];
  if (dragPlaced(S.place)) { S.gNew = { x, y, x2: x, y2: y }; S.dirty = true; return; }
  placeAt(ev.shiftKey);
}

// ---------------------------------------------------------------- the second way: collision
const TK = [[T.AIR, 'Air', 'A', 'an open cell'], [T.SOLID, 'Masonry', 'S', 'solid: stood on, walled by'], [T.PLAT, 'Ledge', 'L', 'one-way: stood on from above, jumped up through, dropped through with down + jump'], [T.UP, 'Stair ↗', 'U', 'a step of a flight rising to the right'], [T.DOWN, 'Stair ↘', 'D', 'a step of a flight falling to the right'], [BARRIER, 'Barrier', 'W', 'an unseen wall: solid as masonry, but nothing is painted there (a violet dot here); for nothing, opened by nothing']];
const TOOLS = [['brush', 'Brush', 'B', 'paint cell by cell (Shift+drag: a box)'], ['rect', 'Box', 'R', 'drag out a box of cells'], ['fill', 'Fill', 'G', 'fill the cells of one kind joined to the one clicked'], ['flight', 'Flight', 'T', 'drag from a stair\'s foot to its head: a whole flight, a step to a tile, rising or falling the way you drag'], ['pick', 'Pick', 'I', 'take the kind of the cell clicked, and a ledge\'s kind (or Alt+click with any tool)']];
function setKind(t) { S.tile.t = t; collPane(); hintLine(); }
function setTool(t) { S.tile.tool = t; collPane(); hintLine(); }
function brushSize(d) { const s = $('sBrush'), o = [...s.options].map((q) => +q.value), i = clamp(o.indexOf(S.tile.size) + d, 0, o.length - 1); S.tile.size = o[i]; s.value = String(o[i]); hintLine(); S.dirty = true; }
function paintCell(x, y, t) { const r = S.room; if (x < 0 || y < 0 || x >= r.w || y >= r.h) return 0; const i = y * r.w + x; if (S.touched && t === T.PLAT) S.touched.add(i); if (kindAt(r, i) === t) return 0;
  const b = t === BARRIER; if (!r.barrier || r.barrier.length !== r.g.length) r.barrier = new Uint8Array(r.g.length); r.g[i] = b ? T.SOLID : t; r.barrier[i] = b ? 1 : 0; if (r.bm) r.bm[i] = b ? 1 : 0; return 1; }   // (a barrier: solid, marked, kept in r.barrier: src/roomedits.js)
function brushAt(tx, ty, t) { const n = S.tile.size, h = Math.floor((n - 1) / 2); let c = 0; for (let y = ty - h; y < ty - h + n; y++) for (let x = tx - h; x < tx - h + n; x++) c += paintCell(x, y, t); return c; }
function lineCells(a, b, fn) { let [x0, y0] = a; const [x1, y1] = b, dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { fn(x0, y0); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
function fillFrom(tx, ty, t) {
  const r = S.room; if (tx < 0 || ty < 0 || tx >= r.w || ty >= r.h) return 0; const from = kindAt(r, ty * r.w + tx); if (from === t) return 0;
  const st = [[tx, ty]]; let c = 0; while (st.length) { const [x, y] = st.pop(); if (x < 0 || y < 0 || x >= r.w || y >= r.h || kindAt(r, y * r.w + x) !== from) continue; c += paintCell(x, y, t); st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  return c;
}
// the cells of a flight dragged from its foot (a) to its head (b): one a column, a row up (or down) each, the way dragged
function flightCells(a, b) {
  const dx = b[0] - a[0]; if (!dx) return []; const dir = Math.sign(dx), up = b[1] <= a[1], t = (dir > 0) === up ? T.UP : T.DOWN, out = [];
  for (let i = 0; i <= Math.abs(dx); i++) out.push([a[0] + i * dir, a[1] + (up ? -i : i), t]);
  return out;
}
function collDown(ev, x, y) {
  const r = S.room, tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  if (ev.altKey || S.tile.tool === 'pick') { if (tx >= 0 && ty >= 0 && tx < r.w && ty < r.h) { const t = kindAt(r, ty * r.w + tx); if (t === T.PLAT) { const k = r.pl && r.pl[runKey(r, tx, ty)]; S.tile.plk = k || undefined; } setKind(t); } return; }
  const t = ev.button === 2 ? T.AIR : S.tile.t, tool = ev.shiftKey && S.tile.tool === 'brush' ? 'rect' : S.tile.tool;
  pushUndo(); S.touched = t === T.PLAT ? new Set() : null; S.stroke = { tool, t, last: [tx, ty], a: [tx, ty], b: [tx, ty], n: 0, at: performance.now() };
  if (tool === 'brush') S.stroke.n += brushAt(tx, ty, t);
  else if (tool === 'fill') { S.stroke.n += fillFrom(tx, ty, t); endStroke(); return; }
  S.dirty = true;
}
function collMove(x, y) {
  const st = S.stroke, tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  if (st.tool === 'brush') { if (tx !== st.last[0] || ty !== st.last[1]) { lineCells(st.last, [tx, ty], (cx, cy) => { st.n += brushAt(cx, cy, st.t); }); st.last = [tx, ty]; }
    const now = performance.now(); if (st.n && now - st.at > 160) { st.at = now; recompose(); } }
  else st.b = [tx, ty];
  S.dirty = true;
}
function endStroke() {
  const st = S.stroke; S.stroke = null; if (!st) return;
  if (st.tool === 'rect') { const [x0, y0] = st.a, [x1, y1] = st.b; for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) st.n += paintCell(x, y, st.t); }
  if (st.tool === 'flight') for (const [x, y, t] of flightCells(st.a, st.b)) st.n += paintCell(x, y, st.t === T.AIR ? T.AIR : t);
  const touched = S.touched; S.touched = null; const r = S.room, before = JSON.stringify(r.plats || []);
  if (touched && touched.size && S.tile.plk !== undefined) restyle(touched, S.tile.plk);
  const styled = JSON.stringify(r.plats || []) !== before;
  if (!st.n && !styled) { S.undo.pop(); S.dirty = true; return; }
  setTiles(r, runsOf(r)); sync(r);   // the grid as runs over its code's: the stairs' landings and flights, the ledges' kinds, the seed's props follow it (and the marks)
  changed();
}
// the runs of ledge that hold these cells given kind k (null: the room's own again), r.plats keyed by each run's first tile
function restyle(cells, k) {
  const r = S.room, keys = new Set(); for (const i of cells) { const key = runKey(r, i % r.w, Math.floor(i / r.w)); if (key) keys.add(key); }
  if (!keys.size) return; r.plats = (r.plats || []).filter((q) => !keys.has(runKey(r, q.x, q.y)));
  if (k) for (const key of keys) { const [x, y] = key.split(',').map(Number); r.plats.push({ x, y, k }); }
}
function collPane() {
  $('tKinds').innerHTML = TK.map(([t, n, k, d]) => `<button data-t="${t}" class="${S.tile.t === t ? 'on' : ''}" title="${esc(d)} (${k})"><i class="sw t${t}"></i>${n}<small>${k}</small></button>`).join('');
  $('tTools').innerHTML = TOOLS.map(([t, n, k, d]) => `<button data-tool="${t}" class="${S.tile.tool === t ? 'on' : ''}" title="${esc(d)} (${k})">${n}<small>${k}</small></button>`).join('');
  $('tKinds').querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => setKind(+b.dataset.t)));
  $('tTools').querySelectorAll('[data-tool]').forEach((b) => (b.onclick = () => setTool(b.dataset.tool)));
  $('sBrush').value = String(S.tile.size); collStyle(); fillGates($('cWays')); collInfo();
}
// what the ledges and stairs painted are built as: a ledge's kind (the area's own, the tileset's plain one, or any library's),
// the stuff of a designed room's flights
function plKinds() {
  const r = S.room, out = [{ v: undefined, name: 'Keep each ledge\'s kind', note: 'painting does not change what a ledge is built as' }, { v: null, name: 'The room\'s own', note: r.kit ? 'the room\'s ledges (its dress: ' + ((r.skin || {}).plat || 'the tileset\'s') + ')' : 'as the room grows them' }];
  if (frameOf(tilesOf(), 'pm') || r.kit) out.push({ v: '#plain', name: 'Plain ledge', note: 'the tileset\'s own', tiles: ['pl', 'pm', 'pr'] });
  if (!r.kit) { const ks = themeMeta(r.theme).plats || []; ks.forEach((q, i) => { if (frameOf(tilesOf(), 'q' + i + 'm')) out.push({ v: '#q' + i, name: `${r.theme}'s kind ${i + 1}`, note: `${q.deep ? 'needs ' + q.deep + ' row' + (q.deep === 1 ? '' : 's') + ' clear under it' : ''}${q.chain ? (q.deep ? ', ' : '') + 'hangs on chains' : ''}`, tiles: ['q' + i + 'l', 'q' + i + 'm', 'q' + i + 'r'] }); }); }
  const A = LIBS.includes(S.plArea) ? S.plArea : LIBS.includes(r.theme) ? r.theme : LIBS[0];
  for (const a of A ? [A] : []) { const L = lib(a); for (const k of Object.keys((L.groups && L.groups.plats) || {})) out.push({ v: a === r.theme ? k : a + ':' + k, name: k, note: a + '\'s library', img: `assets/${a}/plats/${k}.png` }); }
  return out;
}
function ledgeIcon(fr) { const at = tilesOf(), [W, H] = thumbSize(), c = canvasOf(W, H), x = c.getContext('2d'); x.imageSmoothingEnabled = false; if (!need(at)) { S.anim = true; return c; }
  const fs = fr.map((k) => frameOf(at, k)).filter(Boolean); if (!fs.length) return c; const w = fs.length * TILE, h = Math.max(...fs.map((f) => f.h)), s = fitScale(W, H, w, h);
  x.save(); x.scale(s, s); fr.forEach((k, i) => { const f = frameOf(at, k); if (f) draw(x, at, k, (W / s - w) / 2 + i * TILE + f.ox, (H / s - h) / 2 + f.oy); }); x.restore(); return c; }
function collStyle() {
  const r = S.room, el = $('collStyle'); if (!el || !r) return; let h = '';
  const flights = S.tile.t === T.UP || S.tile.t === T.DOWN || S.tile.tool === 'flight';
  if (S.tile.t === T.PLAT && r.gen) h += '<h3>Ledge kind</h3><p class="muted small">What the ledges you paint are built as: painting over a ledge with the ledge brush gives the whole ledge this kind. Pick (or Alt+click) a ledge to take its kind.</p><div class="row">' + stepper(`<select id="plArea" title="Whose library of ledges">${LIBS.map((a) => `<option value="${a}">${esc(a)}${a === r.theme ? ' (this room)' : ''}</option>`).join('')}</select>`) + '</div><div id="plKinds" class="grid styles"></div>';
  if (flights) h += '<h3>Stairs</h3>' + (r.kit ? `<div class="mats">${[['', 'as its dress makes them'], ['stone', 'stone'], ['timber', 'timber'], ['iron', 'iron']].map(([v, n]) => `<button data-mat="${v}" class="${(r.stairMat || '') === v ? 'on' : ''}">${n}</button>`).join('')}</div><p class="muted small">What this room's flights are built of (all of them: src/stairart.js).</p>` : '<p class="muted small">A grown room\'s flights are its tileset\'s treads.</p>') + '<p class="muted small">Flight (T): drag from the foot of a stair to its head. A flight must reach its floor at both ends.</p>';
  el.innerHTML = h;
  el.querySelectorAll('[data-mat]').forEach((b) => (b.onclick = () => setLookKey('stairMat', b.dataset.mat || null)));
  const g = $('plKinds'); if (!g) return;
  const pa = $('plArea'); pa.value = LIBS.includes(S.plArea) ? S.plArea : LIBS.includes(r.theme) ? r.theme : LIBS[0] || ''; pa.onchange = () => { S.plArea = pa.value; collStyle(); };
  for (const q of plKinds()) { const d = document.createElement('div'); d.className = 'it' + (S.tile.plk === q.v ? ' on' : ''); d.title = `${q.name}\n${q.note || ''}`;
    if (q.img) d.insertAdjacentHTML('beforeend', `<img loading="lazy" src="${q.img}">`); else if (q.tiles) d.appendChild(ledgeIcon(q.tiles)); else { const [W, H] = thumbSize(); d.appendChild(canvasOf(W, Math.round(H * 0.5))); }
    d.insertAdjacentHTML('beforeend', `<span>${esc(q.name)}</span><small>${esc(q.note || '')}</small>`);
    d.addEventListener('click', () => { S.tile.plk = q.v; g.querySelectorAll('.it.on').forEach((e) => e.classList.remove('on')); d.classList.add('on'); hintLine(); });
    g.appendChild(d); }
  if (!LIBS.every((a) => lib(a).groups)) allLibs().then(() => { if (S.room === r && S.mode === 'coll' && S.tile.t === T.PLAT) collStyle(); });
}
function collInfo() {
  const r = S.room, el = $('collInfo'); if (!el || !r) return; const n = runsOf(r).reduce((a, q) => a + q[2], 0);
  el.innerHTML = (r.gen ? '' : '<p class="warn">This room\'s picture is baked whole: collision painted here is not drawn (he stands on, or falls through, what is not shown).</p>')
    + (n ? `<p>${n} cell${n === 1 ? '' : 's'} differ from its code (outlined).</p><div class="btns"><button id="bCollReset">Collision as its code built it</button></div>` : '<p class="muted">As its code built it.</p>')
    + '<p class="muted">Left: paint · right: air · the doorways and the plan stay as they are. A Barrier (W) is a cell he cannot pass and does not see: paint it anywhere (violet, striped). A violet dot alone is a gate\'s barrier, a false wall or a floor that gives way, an amber one a cracked floor: set those down, move them and delete them as ways through (above, and in 1 · Things in it). Run <code>node tools/check_castle.mjs</code> after a change to see every way is still walked.</p>';
  const b = $('bCollReset'); if (b) b.onclick = () => { pushUndo(); setTiles(r, []); sync(r); changed(); };
}

// ---------------------------------------------------------------- the third way: background
function bgDown(ev, x, y) {
  const r = S.room; if (ev.button !== 0 || !r.gen) return;
  if (S.place) { S.bgNew = { x, y, x2: x, y2: y }; S.dirty = true; return; }
  const s0 = S.sel.length === 1 ? S.sel[0] : null, grip = s0 && s0.list !== 'par' ? grab(s0, x, y) : null;
  const hit = grip ? s0 : bgPick(x, y);
  if (!hit) { if (s0 && s0.list === 'par') { S.ldrag = { x, y, mode: 'move', s: s0, start: clone(s0.o), moved: false }; return; } S.sel = []; inspector(); bgLists(); S.dirty = true; return; }
  if (hit !== s0) { S.sel = [hit]; inspector(); bgLists(); }
  S.ldrag = { x, y, mode: grab(hit, x, y) || 'move', s: hit, start: clone(hit.o), moved: false }; S.dirty = true;
}
// which edge of a region (or end of a band) the pointer is on ('l', 'r', 't', 'b' and the corners), 'move' inside it, null outside
function grab(s, x, y) {
  const b = boxOf(s), e = 5 / S.zoom; if (!b || !inBox([b[0] - e, b[1] - e, b[2] + 2 * e, b[3] + 2 * e], x, y)) return null;
  let m = ''; if (Math.abs(x - b[0]) < e) m += 'l'; else if (Math.abs(x - b[0] - b[2]) < e) m += 'r';
  if (s.list === 'walls') { if (Math.abs(y - b[1]) < e) m += 't'; else if (Math.abs(y - b[1] - b[3]) < e) m += 'b'; }
  return m || (inBox(b, x, y) ? 'move' : null);
}
function bgDrag(ev, x, y) {
  const d = S.ldrag, o = d.s.o, st = d.start, dx = x - d.x, dy = y - d.y, r = S.room;
  if (!d.moved && Math.abs(dx) + Math.abs(dy) < 4 / S.zoom) return;
  if (!d.moved) { d.moved = true; pushUndo(); }
  const tx = Math.round(dx / TILE), ty = Math.round(dy / TILE);
  if (d.s.list === 'par') { o.y = Math.round(st.y - dy); const n = Math.round((st.dx || 0) + dx); if (n) o.dx = n; else delete o.dx; }
  else if (d.s.list === 'bands') { const w = st.x1 - st.x0;
    if (d.mode === 'move') { if (ev.altKey) { const n = Math.round((st.dx || 0) - dx); if (n) o.dx = n; else delete o.dx; } else { o.x0 = clamp(st.x0 + tx, 0, Math.max(0, r.w - 1 - w)); o.x1 = o.x0 + w; o.y = clamp(st.y + ty, 1, r.h); } }
    else if (d.mode.includes('l')) o.x0 = clamp(st.x0 + tx, 0, st.x1); else if (d.mode.includes('r')) o.x1 = clamp(st.x1 + tx, st.x0, r.w - 1); }
  else { const w = st.x1 - st.x0, h = st.y1 - st.y0;
    if (d.mode === 'move') { o.x0 = clamp(st.x0 + tx, 0, Math.max(0, r.w - 1 - w)); o.x1 = o.x0 + w; o.y0 = clamp(st.y0 + ty, 0, Math.max(0, r.h - 1 - h)); o.y1 = o.y0 + h; }
    else { if (d.mode.includes('l')) o.x0 = clamp(st.x0 + tx, 0, st.x1); if (d.mode.includes('r')) o.x1 = clamp(st.x1 + tx, st.x0, r.w - 1); if (d.mode.includes('t')) o.y0 = clamp(st.y0 + ty, 0, st.y1); if (d.mode.includes('b')) o.y1 = clamp(st.y1 + ty, st.y0, r.h - 1); } }
  const now = performance.now(); if (!d.t || now - d.t > 60) { d.t = now; recompose(); }
  inspectorValues(); S.dirty = true;
}
// a new region of wall dragged out, or a band's foot clicked (or dragged along)
function finishNew(ev) {
  const a = S.bgNew, p = S.place, r = S.room; S.bgNew = null; if (!a || !p) return;
  const tx0 = clamp(Math.floor(Math.min(a.x, a.x2) / TILE), 0, r.w - 1), tx1 = clamp(Math.floor(Math.max(a.x, a.x2) / TILE), 0, r.w - 1), ty0 = clamp(Math.floor(Math.min(a.y, a.y2) / TILE), 0, r.h - 1), ty1 = clamp(Math.floor(Math.max(a.y, a.y2) / TILE), 0, r.h - 1);
  const small = tx1 - tx0 < 1 && ty1 - ty0 < 1; let o;
  pushUndo();
  if (p.list === 'walls') { o = small ? { k: p.k, x0: clamp(tx0 - 4, 0, r.w - 1), y0: clamp(ty0 - 3, 0, r.h - 1), x1: clamp(tx0 + 4, 0, r.w - 1), y1: clamp(ty0 + 3, 0, r.h - 1) } : { k: p.k, x0: tx0, y0: ty0, x1: tx1, y1: ty1 }; (r.walls ||= []).push(o); }
  else { const vx0 = clamp(Math.floor(S.cx / TILE), 0, r.w - 1), vx1 = clamp(Math.floor((S.cx + viewW()) / TILE), 0, r.w - 1);
    o = { k: p.k, x0: tx1 - tx0 < 1 ? vx0 : tx0, x1: tx1 - tx0 < 1 ? vx1 : tx1, y: clamp(Math.floor(Math.max(a.y, a.y2) / TILE) + 1, 1, r.h) }; (r.bands ||= []).push(o); }
  S.sel = [{ list: p.list, o }]; changed();
  if (!ev.shiftKey) stopPlace();
}
function bgPicked(a, g, k) {
  const r = S.room, ref = a === r.theme ? k : a + ':' + k, s = S.sel.length === 1 ? S.sel[0] : null;
  S.bgPic = { a, g, k, ref };
  if (s && ((g === 'surfaces' && s.list === 'walls') || (g === 'parallax' && (s.list === 'bands' || s.list === 'par')))) { pushUndo(); s.o.k = ref; changed(); status(`${s.list === 'walls' ? 'the region' : s.list === 'bands' ? 'the band' : 'the layer'} is ${k} now`); return; }
  stopPlace(); if (g === 'surfaces') startPlace({ list: 'walls', k: ref, name: k }); else if (g === 'parallax') startPlace({ list: 'bands', k: ref, name: k });
  bgLists();
}
const fld = (label, html, title = '') => `<div class="field"><label title="${esc(title || label)}">${label}</label><div>${html}</div></div>`;
// a select with ◀ ▶ beside it, to click through its choices without opening it (a click on one is a change of the select)
const stepper = (selHtml) => `<span class="stepper"><button class="stp" data-d="-1" title="The one before">◀</button>${selHtml}<button class="stp" data-d="1" title="The one after">▶</button></span>`;
function stepSelect(b) {
  const sel = b.parentElement && b.parentElement.querySelector('select'); if (!sel || sel.disabled) return;
  const opts = [...sel.options], n = opts.length; if (!n) return; let i = sel.selectedIndex;
  for (let k = 0; k < n; k++) { i = (i + +b.dataset.d + n) % n; if (!opts[i].disabled) break; }
  if (i === sel.selectedIndex) return; sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true }));
}
document.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('.stp'); if (b) { ev.preventDefault(); stepSelect(b); } });
// a picture of every library for a select: the room's own first ('key'), then the others' ('area:key')
function picOptions(group, cur) {
  const th = S.room.theme, out = []; let found = !cur;
  for (const a of [th, ...LIBS.filter((x) => x !== th)]) { const L = lib(a); if (!L.groups || !L.groups[group]) continue; const ks = Object.keys(L.groups[group]); if (!ks.length) continue;
    out.push(`<optgroup label="${esc(a)}${a === th ? ' (this room\'s)' : ''}">${ks.map((k) => { const v = a === th ? k : a + ':' + k; if (v === cur) found = true; return `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(k)}</option>`; }).join('')}</optgroup>`); }
  if (!found) out.unshift(`<option value="${esc(cur)}" selected>${esc(cur)}</option>`);
  return out.join('');
}
function lookPane() {
  const r = S.room, el = $('bgLook'); if (!el || !r) return;
  if (!r.gen) { el.innerHTML = '<p class="muted">This room\'s picture is baked whole: its background is painted by its own painter (tools/art), not here.</p>'; return; }
  const fr = (atlasMeta(tilesOf()) || {}).frames || {}, opt = (v, cur, l = v) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`;
  let h = '<h3>Look</h3>';
  if (!r.kit) {
    const backs = Object.keys(fr).filter((k) => /^back/.test(k)), fills = Object.keys(fr).filter((k) => /^fill/.test(k)), b = r.backF || 'back';
    h += fld('back wall', stepper(`<select data-look="backF">${backs.map((k) => opt(k, b)).join('')}${opt('none', b, 'none (open: the layers behind show)')}</select>`), 'the tileset\'s pattern behind the room');
    if (fills.length > 1) h += fld('earth', stepper(`<select data-look="fillF">${fills.map((k) => opt(k, r.fillF || 'fill')).join('')}</select>`), 'the tileset\'s fill of the masonry');
  }
  h += fld('plate', `<label class="small"><input type="checkbox" data-look="plate"${r.noPlate ? '' : ' checked'}> the district's landmark plate</label>`, 'the murals, bays and hangings src/landmarks.js sets on the back wall');
  const sky = r.kit || r.backF === 'none' || (r.par || []).length > 0;
  if (sky) h += fld('air', `<input type="color" data-look="fog" value="${/^#[0-9a-f]{6}$/i.test(r.fog || '') ? r.fog : '#0d0a14'}"><label class="small"><input type="checkbox" data-look="fogOn"${r.fog ? ' checked' : ''}> under ground (no night sky)</label>`);
  if (r.kit || (r.walls || []).length) h += fld('wall dim', `<input type="number" data-look="wallDim" min="0" max="1" step="0.05" value="${r.wallDim ?? ''}" placeholder="0.6">`, 'how far the back wall\'s regions are darkened (0 lit, 1 black)');
  if (r.kit) { const sk = r.skin || {};
    for (const [q, n] of [['fill', 'masonry'], ['floor', 'floors'], ['ceil', 'soffits']]) h += fld(n, stepper(`<select data-skin="${q}"><option value="">(none)</option>${picOptions('surfaces', sk[q] || '')}</select>`));
    h += fld('ledges', stepper(`<select data-skin="plat"><option value="">(the tileset's)</option>${picOptions('plats', sk.plat || '')}</select>`));
    h += fld('stairs', stepper(`<select data-look="stairMat">${[['', '(as the room\'s dress makes them)'], ['stone', 'stone'], ['timber', 'timber'], ['iron', 'iron']].map(([v, l]) => opt(v, r.stairMat || '', l)).join('')}</select>`), 'what the room\'s flights are built of (src/stairart.js)');
    h += fld('floor depth', `<input type="number" data-skin="depth" min="0" max="8" step="1" value="${sk.depth ?? ''}" placeholder="2">`, 'how many rows of floor surface over the masonry');
    h += fld('fill dim', `<input type="number" data-skin="fillDim" min="0" max="0.95" step="0.05" value="${sk.fillDim ?? ''}" placeholder="0">`);
  }
  if (sky && !r.fog) { const m = r.moon || [0.72, 58]; h += fld('moon', `<input type="number" data-look="moon0" min="0" max="1" step="0.01" value="${m[0]}" title="across the view (0 to 1)" style="width:5.5em"><input type="number" data-look="moon1" step="1" value="${m[1]}" title="down from the top of the view (px)" style="width:5.5em">`); }
  h += `<div class="btns"><button id="bLookReset"${lookEdit(r) ? '' : ' disabled'}>Look as its code made it</button></div>`;
  el.innerHTML = h;
  el.querySelectorAll('[data-look]').forEach((inp) => inp.addEventListener('change', () => lookInput(inp)));
  el.querySelectorAll('[data-skin]').forEach((inp) => inp.addEventListener('change', () => { let v = inp.value; v = inp.type === 'number' ? (v === '' ? null : +v) : v || null; setSkin(inp.dataset.skin, v); }));
  $('bLookReset').onclick = () => { pushUndo(); r.look = null; setLook(r, null); changed(); };
}
function lookInput(inp) {
  const r = S.room, k = inp.dataset.look, q = (n) => $('bgLook').querySelector(`[data-look="${n}"]`);
  if (k === 'backF') return setLookKey('backF', inp.value === 'back' ? null : inp.value);
  if (k === 'fillF') return setLookKey('fillF', inp.value === 'fill' ? null : inp.value);
  if (k === 'stairMat') return setLookKey('stairMat', inp.value || null);
  if (k === 'plate') return setLookKey('plate', inp.checked);
  if (k === 'fogOn') return setLookKey('fog', inp.checked ? q('fog').value : null);
  if (k === 'fog') { if (r.fog) setLookKey('fog', inp.value); return; }
  if (k === 'wallDim') return setLookKey('wallDim', inp.value === '' ? null : clamp(+inp.value, 0, 1));
  if (k === 'moon0' || k === 'moon1') return setLookKey('moon', [clamp(+q('moon0').value || 0, 0, 1), Math.round(+q('moon1').value || 0)]);
}
function setLookKey(k, v) { pushUndo(); const r = S.room; r.look = { ...(r.look || {}), [k]: v }; setLook(r, r.look); changed(); }
function setSkin(q, v) { pushUndo(); const r = S.room, L = r.look || {}; r.look = { ...L, skin: { ...(L.skin || {}), [q]: v } }; setLook(r, r.look); changed(); }
let bgRoom = null;
function fillBgAreas() {
  const s = $('sBgArea'), fresh = bgRoom !== S.room, cur = fresh && LIBS.includes(S.room.theme) ? S.room.theme : s.value || (LIBS.includes(S.room.theme) ? S.room.theme : LIBS[0] || ''); bgRoom = S.room;
  s.innerHTML = LIBS.map((a) => `<option value="${a}"${a === cur ? ' selected' : ''}>${a}${a === S.room.theme ? ' (this room)' : ''}</option>`).join('');
  fillBgPics();
}
function fillBgPics() {
  const a = $('sBgArea').value, g = $('sBgGroup').value, el = $('bgPics'), L = lib(a); el.innerHTML = '';
  $('bgPicHint').textContent = g === 'surfaces' ? 'A wall: it replaces the selected region\'s picture, or with none selected, drag out a new region in the room.' : 'A band or layer: it replaces the selected one\'s picture, or with none selected, click where a new band\'s foot stands (drag along it to size it). "+ layer behind" above takes the one chosen here.';
  if (!a) return; if (!L.groups) { L.wait.then(() => { if ($('sBgArea').value === a) fillBgPics(); }); return; }
  const ks = Object.keys(L.groups[g] || {}); if (!ks.length) { el.innerHTML = '<p class="muted">None in this library.</p>'; return; }
  for (const k of ks) { const m = L.groups[g][k], d = document.createElement('div'); d.className = 'it' + (S.bgPic && S.bgPic.a === a && S.bgPic.g === g && S.bgPic.k === k ? ' on' : ''); d.title = `${m.title || k}\n${a}:${k}\n${m.w}×${m.h}`;
    d.innerHTML = `<img loading="lazy" src="assets/${a}/${g}/${k}.png"><span>${esc(k)}</span>`;
    d.addEventListener('click', () => { bgPicked(a, g, k); el.querySelectorAll('.it.on').forEach((e) => e.classList.remove('on')); d.classList.add('on'); });
    el.appendChild(d); }
}
function bgPane() { const r = S.room; lookPane(); bgLists(); fillBgAreas(); allLibs().then(() => { if (S.room === r && S.mode === 'bg') { lookPane(); fillBgAreas(); } }); }

// ---------------------------------------------------------------- the three ways of working (keys 1, 2, 3)
const MODES = { obj: 'things in it', coll: 'collision', bg: 'background' };
function setMode(m, quiet = false) {
  if (m !== S.mode) { stopPlace(); S.sel = []; S.stroke = null; S.drag = null; S.ldrag = null; S.bgNew = null; S.band = null; S.hover = null; }
  S.mode = m;
  document.querySelectorAll('#modes button').forEach((b) => b.classList.toggle('on', b.dataset.mode === m));
  document.querySelectorAll('.pane').forEach((p) => p.classList.toggle('on', p.id === 'pane-' + m));
  if (m === 'coll') collPane(); else if (m === 'bg') bgPane(); else roomLists();
  cv.style.cursor = m === 'coll' ? 'crosshair' : '';
  keysHelp(); inspector(); hintLine(); S.dirty = true;
  if (!quiet) status(`${Object.keys(MODES).indexOf(m) + 1} · ${MODES[m]}`);
}
function hintLine() {
  if (S.place) return; const h = $('hint');
  h.textContent = S.mode === 'coll' ? `collision: ${TOOLS.find((t) => t[0] === S.tile.tool)[1].toLowerCase()} · ${S.tile.tool === 'flight' ? 'a stair' : TK.find((t) => t[0] === S.tile.t)[1].toLowerCase()}${S.tile.t === T.PLAT && S.tile.plk !== undefined ? ' (' + (S.tile.plk === null ? 'the room\'s own kind' : S.tile.plk) + ')' : ''}${S.tile.tool === 'brush' && S.tile.size > 1 ? ' · ' + S.tile.size + ' × ' + S.tile.size : ''} (right: air)` : S.mode === 'bg' ? 'background' : '';
}
function keysHelp() {
  $('keys').innerHTML = {
    obj: '1 · 2 · 3: things in it, collision, background<br>Click: select · Shift+click: add to it · drag a box round several · Ctrl+A: all<br>Drag: move (Alt: no snap) · arrows: nudge (Shift: a tile)<br>Del: delete · Ctrl+D: duplicate · F: flip · Ctrl+C / Ctrl+V: copy, paste (any room)<br>[ / ] or PageDown / PageUp: layer back / front<br>Right-drag, middle-drag or Space+drag: pan · wheel: scroll (Ctrl: zoom)<br>Esc: stop placing · Ctrl+Z / Ctrl+Shift+Z',
    coll: '1 · 2 · 3: things in it, collision, background<br>Left: paint · right: air · Shift+drag: a box · Alt+click: take the kind under the pointer (and a ledge\'s kind)<br>A air · S masonry · L ledge · U stair ↗ · D stair ↘ · W barrier<br>B brush · R box · G fill · T flight (drag foot to head) · I pick · + / −: brush size<br>A way through on the left: click or drag it out · Esc: back to painting<br>Middle-drag or Space+drag: pan · wheel: scroll (Ctrl: zoom)<br>Ctrl+Z / Ctrl+Shift+Z',
    bg: '1 · 2 · 3: things in it, collision, background<br>Click a region of wall or a band: select · drag it: move · drag its edge: stretch (a band by its ends; Alt slides its picture)<br>A picture on the left: replaces the selected one\'s, or starts a new region (drag it out) or band (click its foot)<br>A layer behind: pick it in the list, then drag (up and down: its foot; across: its offset)<br>Del: delete · Ctrl+D: duplicate · arrows: nudge a tile<br>Right-drag, middle-drag or Space+drag: pan · Ctrl+Z / Ctrl+Shift+Z',
  }[S.mode];
}

// ---------------------------------------------------------------- the mouse and the keys
const world = (ev) => { const b = cv.getBoundingClientRect(); return [S.cx + (ev.clientX - b.left) / S.zoom, S.cy + (ev.clientY - b.top) / S.zoom]; };
cv.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('button'); if (b) b.blur(); });   // Space pans, it must not press the last button again
document.addEventListener('change', (ev) => { if (ev.target.tagName === 'SELECT') ev.target.blur(); });
cv.addEventListener('mousedown', (ev) => {
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();   // a field or a list left behind would swallow Del and the arrows
  if (!S.room) return; const [x, y] = world(ev); S.alt = ev.altKey; S.mouse = [x, y];
  if (ev.button === 1 || S.space || (ev.button === 2 && S.mode !== 'coll')) { S.pan = [ev.clientX, ev.clientY, S.cx, S.cy]; ev.preventDefault(); return; }
  if (S.mode === 'coll') return S.place ? placeDown(ev, x, y) : collDown(ev, x, y);
  if (S.mode === 'bg') return bgDown(ev, x, y);
  if (ev.button !== 0) return;
  if (S.place) return placeDown(ev, x, y);
  const hit = pick(x, y);
  if (!hit) { if (!ev.shiftKey) S.sel = []; S.band = [x, y, x, y]; inspector(); S.dirty = true; return; }
  S.sel = S.sel.filter(movable);
  const already = S.sel.find((s) => s.o === hit.o);
  if (ev.shiftKey) { if (already) S.sel = S.sel.filter((s) => s !== already); else S.sel.push(hit); }
  else if (!already) S.sel = [hit];
  inspector();
  S.drag = { x, y, moved: false, one: already && !ev.shiftKey && S.sel.length > 1 ? hit : null }; S.dirty = true;
});
window.addEventListener('mousemove', (ev) => {
  if (!S.room) return; const [x, y] = world(ev); S.mouse = [x, y]; S.alt = ev.altKey;
  if (S.pan) { S.cx = S.pan[2] - (ev.clientX - S.pan[0]) / S.zoom; S.cy = S.pan[3] - (ev.clientY - S.pan[1]) / S.zoom; clampCam(); S.dirty = true; return; }
  if (S.stroke) { collMove(x, y); return; }
  if (S.bgNew) { S.bgNew.x2 = x; S.bgNew.y2 = y; S.dirty = true; return; }
  if (S.gNew) { S.gNew.x2 = x; S.gNew.y2 = y; S.dirty = true; return; }
  if (S.ldrag) { bgDrag(ev, x, y); return; }
  if (S.band) { S.band[2] = x; S.band[3] = y; S.dirty = true; return; }
  if (S.drag) {
    const d = S.drag, dx = x - d.x, dy = y - d.y;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) < 6 / S.zoom) return;
    if (!d.moved) { d.moved = true; begin(); d.start = S.sel.map((s) => startOf(s.o)); recompose(); }
    S.sel.forEach((s, i) => { const st = d.start[i]; if (!st || !movable(s)) return; if (BOXED.includes(s.list) || s.list === 'bridges') { putAt(s.o, st, dx, dy, s.list); return; } const ay = st.y ?? st.y1; putAt(s.o, st, snapX(s, st.x + dx, ev.altKey) - st.x, snapV(ay + dy, ev.altKey) - ay); });
    inspectorValues(); S.dirty = true; return;
  }
  if (S.place && S.mode !== 'bg') { S.placeAt = [x, y]; S.dirty = true; }
  else if (ev.target === cv && S.mode !== 'coll') { const h = S.mode === 'bg' ? bgPick(x, y) : pick(x, y); if ((h && h.o) !== (S.hover && S.hover.o)) { S.hover = h; S.dirty = true; } }
  if (S.mode === 'coll' && ev.target === cv) S.dirty = true;
  const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE); $('status').dataset.pos = `x ${Math.round(x)} (tile ${tx})  y ${Math.round(y)} (row ${ty})`; posLine();
});
window.addEventListener('mouseup', (ev) => {
  if (S.pan) { S.pan = null; return; }
  if (S.stroke) { endStroke(); return; }
  if (S.bgNew) { finishNew(ev); return; }
  if (S.gNew) { placeAt(ev.shiftKey); return; }
  if (S.ldrag) { const d = S.ldrag; S.ldrag = null; if (d.moved) changed(); return; }
  if (S.band) { const [x0, y0, x1, y1] = S.band; S.band = null; if (Math.abs(x1 - x0) > 2 || Math.abs(y1 - y0) > 2) { const bx = [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)];
    for (const s of items()) { const b = boxOf(s); if (b && b[0] >= bx[0] && b[1] >= bx[1] && b[0] + b[2] <= bx[2] && b[1] + b[3] <= bx[3] && !S.sel.some((q) => q.o === s.o)) S.sel.push(s); } inspector(); } S.dirty = true; return; }
  if (S.drag) { const d = S.drag; S.drag = null; if (d.moved) changed(); else { if (d.one) { S.sel = [d.one]; inspector(); } S.dirty = true; } }
});
cv.addEventListener('wheel', (ev) => {
  ev.preventDefault();
  if (ev.ctrlKey || ev.metaKey) { const [x, y] = world(ev), z = Math.max(1, Math.min(6, S.zoom + (ev.deltaY < 0 ? 1 : -1))); if (z === S.zoom) return; const b = cv.getBoundingClientRect(); S.zoom = z; $('sZoom').value = z; S.cx = x - (ev.clientX - b.left) / z; S.cy = y - (ev.clientY - b.top) / z; clampCam(); S.dirty = true; return; }
  S.cx += (ev.shiftKey ? ev.deltaY : ev.deltaX) / S.zoom; S.cy += (ev.shiftKey ? 0 : ev.deltaY) / S.zoom; clampCam(); S.dirty = true;
}, { passive: false });
window.addEventListener('keydown', (ev) => {
  const ae = document.activeElement, typing = ae && /INPUT|SELECT|TEXTAREA/.test(ae.tagName) && ae.type !== 'checkbox';
  const ctl = ev.ctrlKey || ev.metaKey, key = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
  if (ctl && key === 's') { ev.preventDefault(); save(); return; }
  if (typing || !S.room) return;
  // the layer keys come first: on many keyboards [ and ] are typed with AltGr, which the browser reports as Ctrl+Alt
  if (key === '[' || key === ']') { ev.preventDefault(); layer(key === ']' ? 1 : -1); return; }
  if (key === 'PageUp' || key === 'PageDown') { ev.preventDefault(); layer(key === 'PageUp' ? 1 : -1); return; }
  if (key === ' ') { S.space = true; ev.preventDefault(); return; }
  if (ctl) {
    if (key === 'z') { ev.preventDefault(); if (ev.shiftKey) redo(); else undo(); }
    else if (key === 'y') { ev.preventDefault(); redo(); }
    else if (key === 'd') { ev.preventDefault(); dup(); }
    else if (key === 'c') copySel();
    else if (key === 'v') { ev.preventDefault(); paste(); }
    else if (key === 'a') { ev.preventDefault(); selectAll(); }
    return;
  }
  if (ev.altKey) return;
  const mode = { Digit1: 'obj', Numpad1: 'obj', Digit2: 'coll', Numpad2: 'coll', Digit3: 'bg', Numpad3: 'bg' }[ev.code] || { 1: 'obj', 2: 'coll', 3: 'bg' }[ev.key];
  if (mode) { ev.preventDefault(); if (!S.drag && !S.stroke && !S.ldrag) setMode(mode); return; }
  if (key === 'Escape') { if (S.place) stopPlace(); else { S.sel = []; inspector(); if (S.mode === 'bg') bgLists(); } S.dirty = true; return; }
  if (key === 'Delete' || key === 'Backspace') { ev.preventDefault(); del(); return; }
  if (key.startsWith('Arrow')) { ev.preventDefault(); const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key]; nudge(d[0], d[1], ev.shiftKey); return; }
  if (S.mode === 'coll') {
    const t = { a: T.AIR, s: T.SOLID, l: T.PLAT, u: T.UP, d: T.DOWN, w: BARRIER }[key], tool = { b: 'brush', r: 'rect', g: 'fill', t: 'flight', i: 'pick' }[key];
    if (t !== undefined) { ev.preventDefault(); setKind(t); } else if (tool) { ev.preventDefault(); setTool(tool); }
    else if (key === '+' || key === '=' || key === '-' || key === '_') { ev.preventDefault(); brushSize(key === '-' || key === '_' ? -1 : 1); }
    return;
  }
  if (key === 'f') { ev.preventDefault(); flip(); }
});
window.addEventListener('keyup', (ev) => { if (ev.key === ' ') S.space = false; });
window.addEventListener('blur', () => { S.space = false; });

// ---------------------------------------------------------------- the inspector
const FIELD_ORDER = ['ref', 'k', 'atlas', 'kind', 'look', 'needs', 'type', 'item', 'what', 'text', 'x', 'y', 'x0', 'x1', 'y0', 'y1', 'layer', 'flip', 'dim', 'z', 'at', 'dy', 'p', 'drift', 'ground', 'ridge', 'dx', 'id', 'opt', 'sp', 'lv', 'kinds', 'max', 'every', 'from', 'deck'];
const PLATE_NAMES = { standard: 'Standard (a hanging banner)', window: 'Window', rose: 'Rose window', 'crown niche': 'Crown niche', pillar: 'Pillar' };
const WHAT = { plate: 'Landmark plate', bars: 'Barrier', rings: 'Grapple ring', bridges: 'Floor that gives way', cracks: 'Cracked floor', props: 'Piece', deco: 'The area\'s prop', over: 'Ground dressing', poles: 'Scaffold pole', spawns: 'Foe (its place)', ghosts: 'Foe the seed stands', walls: 'Region of the back wall', bands: 'Band on the back wall', par: 'Layer behind the room', zones: 'Foe zone' };
function whatOf(s) { if (s.list === 'plate') return (PLATE_NAMES[s.o.k] || s.o.k) + ' (the landmark plate)'; if (s.list === 'liquids') return s.o.kind === 'lava' ? 'Lava' : 'Water'; if (s.list === 'bars') { const n = BAR_NAMES[s.o.kind]; return n ? n[0] : s.o.kind === 'phobos' ? 'City grille' : 'Barrier'; } if (s.list === 'feats') return isCol(s.o) ? 'Column' : s.o.atlas ? 'Set piece' : 'Furnishing'; if (s.list === 'ents') return s.o.type === 'foe' ? 'Sentry foe' : 'Thing'; return WHAT[s.list] || s.list; }
const idleHint = () => ({ obj: 'Click a piece, set piece, prop, foe or thing in the room, or drag a box round several.', coll: 'Paint the room\'s collision: choose a kind and a tool on the left.', bg: 'Click a region of the back wall or a band, or pick a layer behind the room in the list on the left.' })[S.mode];
function inspector() {
  const el = $('insp'); S.dirty = true; if (!S.room) return;
  if (!S.sel.length) { el.innerHTML = `<p class="muted">${S.place ? 'Placing: ' + (S.mode === 'bg' ? 'drag it out in the room.' : 'click in the room.') : idleHint()}</p>`; return; }
  if (S.sel.length > 1) { el.innerHTML = `<p>${S.sel.length} selected</p><div class="btns">${S.sel.some(flippable) ? '<button data-a="flip">Flip</button>' : ''}<button data-a="dup">Duplicate</button>${S.sel.some(layered) ? '<button data-a="back">Layer back</button><button data-a="front">Layer front</button>' : ''}<button data-a="del">Delete</button></div>`; wireBtns(el); return; }
  const s = S.sel[0], o = s.o, r = S.room, keys = [...new Set([...FIELD_ORDER.filter((k) => k in o), ...Object.keys(o)])];
  if (s.list === 'props') for (const k of ['layer', 'flip', 'dim']) if (!keys.includes(k)) keys.push(k);
  if (layered(s) && !keys.includes('layer')) keys.push('layer');
  if (flippable(s) && !keys.includes('flip')) keys.push('flip');
  if (s.list === 'ents' && o.type === 'chest' && !keys.includes('look')) keys.push('look');
  if (s.list === 'walls') for (const k of ['dim', 'z']) if (!keys.includes(k)) keys.push(k);
  if (s.list === 'plate' && o.k === 'standard' && !keys.includes('a')) keys.splice(1, 0, 'a');
  let h = `<p><b>${whatOf(s)}</b>${s.list === 'props' ? ' <span class="muted small">' + esc((metaOf(o.ref) || {}).title || '') + '</span>' : ''}</p>`;
  if (s.list === 'ghosts') h += '<p class="muted small">Stood here by the seed along one of the room\'s zones, the same every visit. Moving it, flipping it, deleting it or changing it below makes every foe of the zones a fixed place of this room\'s own.</p>';
  if (s.list === 'deco' && !r.decoSet) h += '<p class="muted small">Stood here by the seed. Changing it makes every prop the seed stood this room\'s own list.</p>';
  if (s.list === 'plate') h += `<p class="muted small">A piece of ${esc(r.theme)}'s landmark plate (assets/landmarks/${esc(r.theme)}.png), hung on the back wall.${r.plateSet ? '' : ' Placed by its bays: changing one makes every piece of the plate this room\'s own list, as they hang now.'} x, y are its top left in px.${(o.k === 'window' || o.k === 'rose') && !r.grandStair ? ' A room shows each of the plate\'s two wall bays once: a third window or rose shows as a pier.' : ''}</p>`;
  if (s.list === 'feats' && !featShown(o)) h += `<p class="warn small">Not painted: ${r.kit ? 'a designed room paints only set pieces of an atlas of their own' : 'it does not stand clear of the masonry, or it would sit on the landmark plate\'s murals'}.</p>`;
  if (s.list === 'par' && !r.kit && r.backF !== 'none') h += '<p class="warn small">The tileset\'s back wall hides the layers behind: set the back wall to none (Look) to see them.</p>';
  for (const k of keys) h += `<div class="field"><label title="${k}">${k}</label>${fieldInput(s, k, o[k])}</div>`;
  h += '<div class="field"><label>+ field</label><input id="newField" placeholder="name=value"></div>';
  const b = (a, t) => `<button data-a="${a}">${t}</button>`;
  h += `<div class="btns">${flippable(s) ? b('flip', 'Flip (F)') : ''}${b('dup', 'Duplicate')}${layered(s) ? b('back', 'Back ([)') + b('front', 'Front (])') : ''}${s.list === 'zones' || s.list === 'ghosts' ? b('fixz', 'Make the zones\' foes fixed places') : ''}${b('del', 'Delete')}</div>`;
  if (s.list === 'props') { const m = metaOf(o.ref); if (m) h += `<p class="muted small">${m.w} × ${m.h} px${m.at ? ', meant for the ' + m.at : ''}${m.strakers ? ', ' + m.strakers + ' × his height' : ''}</p>`; }
  if (s.list === 'walls' || s.list === 'bands' || s.list === 'par') h += '<p class="muted small">A picture chosen on the left replaces this one\'s.</p>';
  if (s.list === 'bars') h += `<p class="muted small">Shut till he has what it <i>needs</i>${o.kind === 'portc' ? ' (a portcullis: shut while the room\'s lord fights)' : ''}; its <i>text</i> is the notice he reads at it. x0, y0, x1, y1 are tiles.${o.kind === 'fake' ? ' A false wall is painted as the room\'s masonry.' : ''}</p>`;
  if (BOXED.includes(s.list)) h += '<p class="muted small">Drag it to move it; its box (x0, y0 to x1, y1) is in tiles.</p>';
  if (s.list === 'bridges') h += '<p class="muted small">x0 and x1 are px (16 a tile); y is the row its deck lies on, in px.</p>';
  el.innerHTML = h; wireBtns(el);
  el.querySelectorAll('[data-k]').forEach((inp) => inp.addEventListener('change', () => setField(inp.dataset.k, inp)));
  $('newField').addEventListener('change', (e) => { const [k, ...v] = e.target.value.split('='); if (!k.trim()) return; begin(); const q = S.sel[0]; if (!q) return; const val = parseVal(v.join('=')); if (val === undefined) delete q.o[k.trim()]; else q.o[k.trim()] = val; changed(); });
  if (['walls', 'bands', 'par'].includes(s.list) && !LIBS.every((a) => lib(a).groups)) allLibs().then(() => { if (S.sel[0] === s) inspector(); });
}
function fieldInput(s, k, v) {
  const val = v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v), o = s.o;
  const sel = (opts, cur) => stepper(`<select data-k="${k}">${opts.map((t) => (Array.isArray(t) ? t : [t, t])).map(([a, b]) => `<option value="${esc(a)}"${a === cur ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select>`);
  if (k === 'layer' && LAYERS[s.list]) { const mine = s.list === 'props' ? (metaOf(o.ref) || {}).layer || 'back' : s.list === 'deco' ? (decoProp(o.k) || {}).layer || 'back' : 'back'; return sel([['', `(its own: ${mine})`], ...LAYERS[s.list]], v || ''); }
  if (k === 'k' && (s.list === 'par' || s.list === 'bands')) return stepper(`<select data-k="k">${picOptions('parallax', v)}</select>`);
  if (k === 'k' && s.list === 'walls') return stepper(`<select data-k="k">${picOptions('surfaces', v)}</select>`);
  if (k === 'k' && s.list === 'deco') { const ks = (((atlasMeta(decoOf()) || {}).props) || []).map((p) => p.k); return sel(ks.includes(v) ? ks : [v, ...ks], v); }
  if (k === 'k' && s.list === 'feats' && !isCol(o)) { const M = atlasMeta(featAtlas(o)), ks = Object.keys((M && M.frames) || {}).filter((q) => o.atlas || /^(feat|hang)\d+$/.test(q)); return sel(ks.includes(v) ? ks : [v, ...ks], v); }
  if (k === 'k' && s.list === 'over') { const ks = [...new Set([...(S.room.over || []), ...(S.room.codeBase.over || [])].map((q) => q.k))]; return sel(ks.includes(v) ? ks : [v, ...ks], v); }
  if (k === 'k' && s.list === 'plate') return sel(Object.keys(PIECES).map((q) => [q, PLATE_NAMES[q] || q]), v);
  if (k === 'a' && s.list === 'plate') return o.k === 'standard' ? sel([['736', 'the first hanging'], ['832', 'the second hanging']], String(v ?? 736)) : `<span class="small muted">${esc(val)}</span>`;
  if (['sill', 'lancet', 'inner', 'corbel'].includes(k) && s.list === 'plate') return `<input type="checkbox" data-k="${k}"${v ? ' checked' : ''}>`;
  if (k === 'atlas') return `<span class="small muted">${esc(val)}</span>`;
  if (typeof v === 'function') return '<span class="small muted">(worked out by its code)</span>';
  if (k === 'kind' && s.list === 'bars') { const ks = gateKinds().filter((g) => g.list === 'bars'), cur = o.kind === 'phobos' ? o.needs : v; return sel(ks.map((g) => [g.o.kind === 'phobos' ? g.o.needs : g.o.kind, g.name]).concat(ks.some((g) => (g.o.kind === 'phobos' ? g.o.needs : g.o.kind) === cur) ? [] : [[cur, cur]]), cur); }
  if (k === 'kind' && s.list === 'liquids') return sel(['water', 'lava'], v);
  if (k === 'look' && s.list === 'bars') { const ks = Object.keys(((atlasMeta(o.atlas || 'phobos') || {}).frames) || {}).filter((q) => /^g[A-Z]/.test(q)); return sel(ks.includes(v) ? ks : [v, ...ks], v); }
  if (k === 'needs' && s.list === 'bars') return `<input data-k="needs" list="needList" value="${esc(val)}" title="what opens it: a relic he has found, a lord beaten (empty: a portcullis)">`;
  if (k === 'flip' || k === 'z' || k === 'deck') return `<input type="checkbox" data-k="${k}"${v ? ' checked' : ''}>`;
  if (k === 'kind' && (s.list === 'spawns' || s.list === 'ghosts' || o.type === 'foe')) return sel(allFoes().includes(v) ? allFoes() : [v, ...allFoes()], v);
  if (k === 'kinds' && s.list === 'zones') return `<input data-k="kinds" value="${esc((v || []).join(', '))}" title="the kinds of foe, a comma between">`;
  if (k === 'type' && s.list === 'ents') return sel([...new Set([...THINGS.map((t) => t.o.type), 'foe', v])], v);
  if (k === 'look' && o.type === 'chest') return sel([['', '(by what is in it, and how deep)'], ...LOOKS], v || '');
  if (k === 'item' && o.type === 'chest') return `<input data-k="item" list="itemList" value="${esc(val)}">`;
  if (k === 'what') return sel(['life', 'mana'], v);
  if (k === 'from' && s.list === 'zones') return sel([['', '(the dead claw up out of earth)'], ['edge', 'edge (they walk in)']], v || '');
  if (k === 'dim') return `<input data-k="dim" type="number" min="0" max="0.95" step="0.05" value="${esc(val)}" placeholder="${s.list === 'props' ? '0 (lit)' : ''}">`;
  if (typeof v === 'number' || ['x', 'y', 'x0', 'x1', 'y0', 'y1', 'p', 'dx', 'lv', 'max', 'every', 'drift'].includes(k)) return `<input data-k="${k}" type="number" step="any" value="${esc(val)}"${k === 'x' || k === 'y' ? ` title="px; ${k === 'x' ? 'tile ' + Math.floor(v / 16) : 'row ' + Math.floor(v / 16)}"` : ''}>`;
  return `<input data-k="${k}" value="${esc(val)}">`;
}
function inspectorValues() { if (S.sel.length !== 1) return; const o = S.sel[0].o; for (const k of ['x', 'y', 'x0', 'x1', 'y0', 'y1', 'dx']) { const i = document.querySelector(`#insp [data-k="${k}"]`); if (i && document.activeElement !== i) i.value = o[k] ?? ''; } }
const parseVal = (t) => { t = t.trim(); if (t === '') return undefined; try { return JSON.parse(t); } catch (e) { return t; } };
const TEXTK = ['text', 'ref', 'k', 'kind', 'type', 'item', 'layer', 'what', 'from', 'sp', 'id', 'ground', 'at', 'needs', 'look'];
function setField(k, inp) {
  begin(); const s = S.sel[0]; if (!s) return; const o = s.o;
  let v = inp.type === 'checkbox' ? inp.checked : inp.type === 'number' ? (inp.value === '' ? undefined : +inp.value) : k === 'kinds' ? inp.value.split(/[\s,]+/).filter(Boolean) : TEXTK.includes(k) ? inp.value : parseVal(inp.value);
  if (['dim', 'flip', 'layer', 'z', 'deck', 'from'].includes(k) && !v) v = undefined;
  if (k === 'layer' && v) { setLayer(s, v); changed(); return; }
  if (s.list === 'plate' && ['sill', 'lancet', 'inner', 'corbel'].includes(k) && !v) v = undefined;
  if (s.list === 'plate' && k === 'k') { o.k = v; delete o.a; if (v !== 'window' && v !== 'rose') { delete o.sill; delete o.lancet; } if (v !== 'crown niche') delete o.corbel; changed(); return; }
  if (s.list === 'plate' && k === 'a') { if (o.k === 'standard' && +v === 832) o.a = 832; else delete o.a; changed(); return; }
  if (k === 'kind' && s.list === 'bars') { const g = gateKinds().find((q) => q.list === 'bars' && (q.o.kind === 'phobos' ? q.o.needs : q.o.kind) === v); if (g) { for (const q of ['kind', 'look', 'needs', 'text', 'atlas']) delete o[q]; Object.assign(o, clone(g.o)); } changed(); return; }
  if (v === undefined) delete o[k]; else o[k] = v;
  if (k === 'text' && typeof v === 'string') o.text = v.toUpperCase();   // game strings stay in capitals (sentence() sets them as prose)
  changed();
}
function wireBtns(el) { el.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => ({ flip, dup, del, back: () => layer(-1), front: () => layer(1), fixz: fixZones })[b.dataset.a]())); }

// ---------------------------------------------------------------- the palettes
function fillAreas(fresh) {
  const s = $('sArea'), cur = fresh && LIBS.includes(S.room.theme) ? S.room.theme : s.value || S.room.theme;   // a room opened shows its own area's library first
  s.innerHTML = `<option value="*"${cur === '*' ? ' selected' : ''}>every area (search)</option>` + LIBS.map((a) => `<option value="${a}"${a === cur ? ' selected' : ''}>${a}${a === S.room.theme ? ' (this room)' : ''}</option>`).join('');
  if (cur !== '*' && !LIBS.includes(cur)) s.value = LIBS.includes(S.room.theme) ? S.room.theme : LIBS[0] || '*';   // a room whose area has no library of its own starts on the first that has
  fillGroups();
}
function fillGroups() {
  const a = $('sArea').value, as = a === '*' ? LIBS : [a], Ls = as.map(lib); if (Ls.some((L) => !L.groups)) { Promise.all(Ls.map((L) => L.wait)).then(fillGroups); return; }
  const gs = [...new Set(Ls.flatMap((L) => Object.keys(L.groups)))].filter(PROP_GROUPS), s = $('sGroup'), cur = s.value;
  s.innerHTML = '<option value="">all kinds</option>' + gs.map((g) => `<option${g === cur ? ' selected' : ''}>${g}</option>`).join('');
  fillLib();
}
function fillLib() {
  const sa = $('sArea').value, g0 = $('sGroup').value, q = $('qLib').value.trim().toLowerCase(), el = $('lib'); el.innerHTML = '';
  if (!S.room.gen) { el.innerHTML = '<p class="muted">This room\'s picture is baked whole: library pieces cannot be set in it.</p>'; return; }
  if (sa === '*' && q.length < 2) { el.innerHTML = '<p class="muted">Type at least two letters to search every area\'s library.</p>'; return; }
  let n = 0;
  for (const a of sa === '*' ? LIBS : [sa]) { const L = lib(a); if (!L.groups) continue;
  for (const [g, ks] of Object.entries(L.groups)) { if (!PROP_GROUPS(g) || (g0 && g !== g0)) continue;
    for (const [k, m] of Object.entries(ks)) { if (q && !(k.toLowerCase().includes(q) || (m.title || '').toLowerCase().includes(q))) continue;
      const ref = (a === S.room.theme ? '' : a + ':') + g + '/' + k, d = document.createElement('div'); d.className = 'it'; d.title = `${m.title || k}\n${ref}\n${m.w}×${m.h}${m.at ? ' · ' + m.at : ''}`;
      d.innerHTML = `<img loading="lazy" src="assets/${a}/${g}/${k}.png"><span>${esc(sa === '*' ? a + ' · ' + k : k)}</span>`;
      d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); lib(a).wait.then(() => startPlace({ list: 'props', ref, meta: m, name: k })); });
      el.appendChild(d); if (++n > 600) return; } } }
  if (!n) el.innerHTML = '<p class="muted">Nothing here.</p>';
}
// how big the pictures of the palettes are (the previews control in the header): the box each is drawn into, in px
const THUMB = { s: [84, 64], m: [116, 92], l: [150, 120], xl: [210, 168] }, THUMB_STORE = 'vesperwrithe-roomedit-thumb';
S.thumb = THUMB[localStorage.getItem(THUMB_STORE)] ? localStorage.getItem(THUMB_STORE) : 'l';
const thumbSize = () => { const [w, h] = THUMB[S.thumb] || THUMB.l; return [w - 8, h]; };
function setThumb(v, quiet) {
  if (!THUMB[v]) v = 'l'; S.thumb = v; try { localStorage.setItem(THUMB_STORE, v); } catch (e) { /* */ }
  const [w, h] = THUMB[v], st = document.documentElement.style; st.setProperty('--th', w + 'px'); st.setProperty('--thh', h + 'px'); $('sThumb').value = v;
  for (const k of Object.keys(icons)) delete icons[k];
  if (quiet || !S.room) return; fillLib(); fillScenery(); fillFoes(); fillThings(); fillGates($('ways')); if (S.mode === 'coll') collPane(); if (S.mode === 'bg') fillBgPics();
}
// a frame of an atlas drawn for a palette, as large as fits in whole steps of its pixels (painted once its atlas is in)
const pending = new Set();
function thumb(atlas, k, W, H) { if (!W) [W, H] = thumbSize(); const c = canvasOf(W, H); c.dataset.atlas = atlas; c.dataset.k = k; if (!paintThumb(c)) pending.add(c); return c; }
const fitScale = (W, H, w, h) => { const f = Math.min(W / w, H / h); return f >= 1 ? Math.min(6, Math.floor(f)) : f; };
function paintThumb(c) {
  const a = c.dataset.atlas, k = c.dataset.k; if (!need(a)) return false; const f = ART.atlases[a].frames[k]; if (!f) return true;
  const x = c.getContext('2d'), s = fitScale(c.width, c.height, f.w, f.h); x.imageSmoothingEnabled = false; x.clearRect(0, 0, c.width, c.height);
  x.save(); x.scale(s, s); draw(x, a, k, (c.width / s - f.w) / 2 + f.ox, (c.height / s - f.h) / 2 + f.oy); x.restore(); return true;
}
function thumbsLater() { for (const c of pending) if (!c.isConnected || paintThumb(c)) pending.delete(c); }
function fillScenery() {
  const r = S.room, el = $('scen'); el.innerHTML = ''; pending.clear();
  if (!r.gen) { el.innerHTML = '<p class="muted">This room\'s picture is baked whole: it has no scenery to set here.</p>'; return; }
  const sec = (title, note) => { el.insertAdjacentHTML('beforeend', `<div class="sub">${esc(title)}</div>${note ? `<p class="muted small">${note}</p>` : ''}`); const g = document.createElement('div'); g.className = 'grid'; el.appendChild(g); return g; };
  const item = (g, atlas, k, name, place, pic = k) => { const d = document.createElement('div'); d.className = 'it'; d.title = `${name}\n${atlas} · ${k}`; d.appendChild(thumb(atlas, pic)); d.insertAdjacentHTML('beforeend', `<span>${esc(name)}</span>`);
    d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); startPlace(place); }); g.appendChild(d); };
  const dm = atlasMeta(decoOf()), tm = atlasMeta(tilesOf());
  if (!r.kit && dm && dm.props && dm.props.length) { const g = sec(`${r.theme}'s props`, r.decoSet ? '' : 'Those in the room were stood by the seed: changing one makes them all this room\'s own.');
    for (const p of dm.props) if (dm.frames[p.k]) item(g, decoOf(), p.k, p.k + (p.at && p.at !== 'floor' ? ' (' + p.at + ')' : ''), { list: 'deco', o: { k: p.k }, name: p.k }); }
  if (!r.kit && tm) { const ks = Object.keys(tm.frames).filter((k) => /^(feat|hang)\d+$/.test(k)); if (ks.length || tm.frames.col) { const g = sec('Furnishings', 'Painted only where they stand clear of the masonry.');
    if (tm.frames.colTop) item(g, tilesOf(), 'col', 'column', { list: 'feats', o: { k: 'col' }, name: 'column' }, 'colTop');
    for (const k of ks) item(g, tilesOf(), k, k, { list: 'feats', o: { k }, name: k }); } }
  if (r.kit) { const g = sec('Scaffold', 'A standard from the floor under the pointer to the vault over it.'); const d = document.createElement('div'); d.className = 'it'; const [TW, TH] = thumbSize(), c = canvasOf(TW, TH), x = c.getContext('2d'), m = TW >> 1; POLE.forEach((q, i) => { x.fillStyle = q; x.fillRect(m - 2 + i, 2, 1, TH - 4); }); x.fillStyle = POLE[3]; x.fillRect(m - 3, TH / 3, 6, 2); d.appendChild(c); d.insertAdjacentHTML('beforeend', '<span>pole</span>'); d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); startPlace({ list: 'poles', o: {}, name: 'pole' }); }); g.appendChild(d); }
  for (const a of new Set([...(r.feats || []), ...(r.codeBase.feats || [])].filter((f) => f.atlas).map((f) => f.atlas))) { const M = atlasMeta(a); if (!M) continue; const g = sec(`Set pieces: ${a}`); let n = 0;
    for (const k of Object.keys(M.frames)) { item(g, a, k, k, { list: 'feats', o: { k, atlas: a }, name: k }); if (++n >= 400) break; } }
  if (hasPlate(r)) { const g = sec('Landmark plate', `${r.theme}'s plate: its standards, windows, crown niche and pillars on the back wall.${r.plateSet ? '' : ' Those in the room hang where its bays put them: changing one makes them all this room\'s own.'}${r.noPlate ? ' The plate is off in this room (Background · Look).' : ''}`);
    for (const [k, a, name] of [['standard', 736, 'standard'], ['standard', 832, 'standard (the other)'], ['window', 320, 'window'], ['rose', 480, 'rose window'], ['crown niche', 0, 'crown niche'], ['pillar', 640, 'pillar']]) {
      const d = document.createElement('div'); d.className = 'it'; d.title = `${name}\nassets/landmarks/${r.theme}.png`; d.appendChild(plateThumb(k, a)); d.insertAdjacentHTML('beforeend', `<span>${esc(name)}</span>`);
      d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); startPlace({ list: 'plate', o: a !== PIECES[k][2] ? { k, a } : { k }, name }); }); g.appendChild(d); } }
  const ov = [...new Set([...(r.over || []), ...(r.codeBase.over || [])].map((o) => o.k))];
  if (ov.length && tm) { const g = sec('Ground dressing'); for (const k of ov) if (tm.frames[k]) item(g, tilesOf(), k, k, { list: 'over', o: { k }, name: k }); }
  if (!el.children.length) el.innerHTML = '<p class="muted">This area has no scenery of its own to set.</p>';
}
function plateThumb(k, a) {
  const [W, H] = thumbSize(), c = canvasOf(W, H), x = c.getContext('2d'), [w, h] = PIECES[k], im = plateIm(S.room.theme); x.imageSmoothingEnabled = false;
  if (!im) return c;   // (the palette is filled again once the plate is in: plateIm)
  const sc = Math.min(W / w, H / h); x.drawImage(im, a, 256, w, h, (W - w * sc) / 2, (H - h * sc) / 2, w * sc, h * sc); return c;
}
const allFoes = () => [...ZOMBIES, ...Object.keys(KINDS).sort()];
const icons = {}; let iconT = 0, iconTries = 0;
function foeIcon(kind) {
  const [W, H] = thumbSize(), c = canvasOf(W, H), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  if (icons[kind]) { x.drawImage(icons[kind], 0, 0); return c; }
  const { at, fr } = foeLook(kind), A = at && ART.atlases[at], f = A && fr && A.frames[fr];
  if (f) { const s = fitScale(W, H, f.w, f.h); x.scale(s, s); draw(x, at, fr, (W / s) / 2 - f.w / 2 + f.ox, H / s - (f.h - f.oy)); const k = canvasOf(W, H); k.getContext('2d').drawImage(c, 0, 0); icons[kind] = k; }
  else { x.fillStyle = '#633'; x.fillRect(W / 2 - 6, H * 0.2, 12, H * 0.75); if (!iconT && iconTries < 80) iconT = setTimeout(() => { iconT = 0; iconTries++; if ($('tab-foes').classList.contains('on')) fillFoes(true); }, 500); }
  return c;
}
function fillFoes(again) {
  if (again !== true) iconTries = 0;
  const el = $('foes'), top = again === true ? $('foes').scrollTop : 0, q = $('qFoe').value.trim().toLowerCase(), mine = $('cFoeArea').checked, area = S.room.area; el.innerHTML = '';
  const list = allFoes().filter((k) => (!q || k.includes(q) || ((KINDS[k] && KINDS[k].name) || '').toLowerCase().includes(q)) && (!mine || ZOMBIES.includes(k) || (KINDS[k].areas || []).includes(area) || q));
  if (!$('tab-foes').classList.contains('on')) return;
  for (const k of list) {
    const K = KINDS[k], d = document.createElement('div'); d.className = 'it';
    d.appendChild(foeIcon(k)); d.insertAdjacentHTML('beforeend', `<span>${esc((K && K.name) || k)}</span><small>${k}${K && K.spawn && K.spawn !== 'edge' ? ' · ' + K.spawn : ''}</small>`);
    d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); startPlace({ list: 'spawns', o: { kind: k }, name: k }); });
    el.appendChild(d);
  }
  el.scrollTop = top;
  if (mine && !q) el.insertAdjacentHTML('beforeend', '<p class="muted small">Untick "only this area\'s" (or search) for every foe in the game.</p>');
}
const THINGS = [
  { name: 'Chest (gold)', o: { type: 'chest', item: 'gold' } }, { name: 'Chest (arms)', o: { type: 'chest', item: 'arms' } },
  { name: 'Candle', o: { type: 'candle' } }, { name: 'Brazier', o: { type: 'brazier' } },
  { name: 'Sign', o: { type: 'sign', text: 'A NOTICE.' } },
  { name: 'Life vessel', o: { type: 'vessel', what: 'life' } }, { name: 'Mana vessel', o: { type: 'vessel', what: 'mana' } },
  { name: 'Save shrine', o: { type: 'save' } }, { name: 'Warp stone', o: { type: 'warp' } },
  { name: 'Sentry foe (stands, never streams)', o: { type: 'foe', kind: 'walker' } },
];
// a notice board, for the palette (a sign is drawn by the game as words, src/ui.js)
function signIcon() { const [W, H] = thumbSize(), c = canvasOf(W, H), x = c.getContext('2d'); x.fillStyle = '#653c22'; x.fillRect(W / 2 - 2, H * 0.45, 4, H * 0.5); x.fillStyle = '#8a5a30'; x.fillRect(W * 0.28, H * 0.18, W * 0.44, H * 0.32); x.fillStyle = '#d8c8a0'; for (let i = 0; i < 3; i++) x.fillRect(W * 0.33, H * 0.24 + i * H * 0.08, W * 0.34, 2); return c; }
function fillThings() {
  const el = $('things'); el.innerHTML = '';
  for (const t of THINGS) { const d = document.createElement('div'); d.className = 'it'; const l = thingLook(t.o); d.title = t.name;
    d.appendChild(l ? thumb(l[0], l[1]) : t.o.type === 'foe' ? foeIcon(t.o.kind) : signIcon()); d.insertAdjacentHTML('beforeend', `<span>${esc(t.name)}</span><small>${t.o.type}</small>`);
    d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); const o = clone(t.o); if (['save', 'warp'].includes(o.type)) o.id = S.room.id; startPlace({ list: 'ents', o, name: t.name }); }); el.appendChild(d); }
  el.insertAdjacentHTML('beforeend', '<p class="muted small">A chest is known by its room and what is in it: two chests of the same thing in one room open together. Give the second another item (a weapon id, "gold" or "arms").</p>');
  if (!$('needList')) { const dl = document.createElement('datalist'); dl.id = 'needList'; dl.innerHTML = abilities().map((w) => `<option value="${w}">`).join(''); document.body.appendChild(dl); }
  if (!$('itemList')) { const dl = document.createElement('datalist'); dl.id = 'itemList'; dl.innerHTML = ['gold', 'arms', ...Object.keys(WEAPONS)].map((w) => `<option value="${w}">`).join(''); document.body.appendChild(dl); }
}
// the ways through (barriers, rings, a floor that gives way, a cracked floor, water and lava): offered in the first way of
// working (the Ways tab) and in the second (under the collision's kinds). Every barrier is shut till he has what it needs.
const BAR_NAMES = { grate: ['Iron grate', 'mist passes through it'], portc: ['Portcullis', 'drops behind him for a lord\'s fight, rises when he takes the soul'], seal: ['Black iron seal', 'the sigil breaks it'],
  fake: ['False wall', 'masonry till the glass shows it false'], spirit: ['Spirit wall', 'a shade\'s dash passes it'], dark: ['Veil of dark', 'the lantern lights the way through'],
  gaol: ['Oubliette gate', 'the gaoler\'s key'], keep: ['Throne door', 'opens when the seneschal falls'] };
function gateKinds() {
  const out = Object.keys(BAR_NAMES).filter((k) => GATES[k]).map((k) => ({ list: 'bars', name: BAR_NAMES[k][0], note: BAR_NAMES[k][1], o: { kind: k, needs: GATES[k].needs, text: GATES[k].text }, pic: k }));
  for (const k of Object.keys(GATES).filter((q) => q.startsWith('ph_'))) out.push({ list: 'bars', name: 'City grille: ' + k.slice(3), note: 'opens with ' + k, o: { kind: 'phobos', look: GATES[k].look, needs: k, text: GATES[k].text }, pic: 'ph' });
  out.push({ list: 'rings', name: 'Grapple ring', note: 'he swings from it (UP in the air)', o: {}, pic: 'ring' }, { list: 'bridges', name: 'Floor that gives way', note: 'one a room: it falls in under him and comes back', o: {}, pic: 'bridge' },
    { list: 'cracks', name: 'Cracked floor', note: 'one a room: the dive breaks it for good', o: {}, pic: 'crack' }, { list: 'liquids', name: 'Water', note: 'he wades it; the tide lets him swim', o: { kind: 'water' }, pic: 'water' }, { list: 'liquids', name: 'Lava', note: 'it burns', o: { kind: 'lava' }, pic: 'lava' });
  return out;
}
function gateIcon(g) {
  const [W, H] = thumbSize(), c = canvasOf(W, H), x = c.getContext('2d'), sw = (fill, top) => { x.fillStyle = fill; x.fillRect(W * 0.2, H * 0.3, W * 0.6, H * 0.6); if (top) { x.fillStyle = top; x.fillRect(W * 0.2, H * 0.3, W * 0.6, 2); } };
  const fr = { grate: ['gates', 'grate'], portc: ['gates', 'portc'], seal: ['props', 'seal'], gaol: ['gates', 'sealGaol'], keep: ['gates', 'sealKeep'], ring: ['gates', 'ring'], ph: ['phobos', g.o.look] }[g.pic];
  if (fr) return thumb(fr[0], fr[1]);
  if (g.pic === 'dark') sw('#04030c'); else if (g.pic === 'spirit') { sw('rgba(201,149,255,.45)'); x.fillStyle = '#fff'; x.fillRect(W / 2 - 2, H * 0.3, 4, H * 0.6); }
  else if (g.pic === 'fake') { sw('#6a7095'); x.fillStyle = '#353558'; for (let i = 0; i < 4; i++) x.fillRect(W * 0.2, H * 0.3 + i * H * 0.15, W * 0.6, 1); }
  else if (g.pic === 'bridge') { x.fillStyle = '#653c22'; for (let i = 0; i < 5; i++) x.fillRect(W * 0.1 + i * W * 0.16, H * 0.5, W * 0.14, 6); }
  else if (g.pic === 'crack') { sw('#6a7095'); x.strokeStyle = '#ffaa3c'; x.beginPath(); x.moveTo(W * 0.3, H * 0.3); x.lineTo(W * 0.45, H * 0.6); x.lineTo(W * 0.6, H * 0.45); x.lineTo(W * 0.7, H * 0.9); x.stroke(); }
  else if (g.pic === 'water') sw('rgba(60,130,230,.7)', '#aadcff'); else if (g.pic === 'lava') sw('rgba(255,96,32,.8)', '#ffc85a');
  return c;
}
function fillGates(el) {
  if (!el) return; el.innerHTML = '';
  if (!S.room.gen) { el.innerHTML = '<p class="muted">This room\'s picture is baked whole: its ways through stay as its code made them.</p>'; return; }
  for (const g of gateKinds()) { const d = document.createElement('div'); d.className = 'it'; d.title = `${g.name}: ${g.note}`; d.appendChild(gateIcon(g)); d.insertAdjacentHTML('beforeend', `<span>${esc(g.name)}</span>`);
    d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); startPlace({ list: g.list, o: clone(g.o), name: g.name }); }); el.appendChild(d); }
}
// what opens a barrier: everything a barrier or a relic of the game is known by
const abilities = () => [...new Set([...Object.values(GATES).map((g) => g.needs), ...Object.values(AREA).map((A) => A.gives)].filter((k) => typeof k === 'string' && k))].sort();
// the room's own lists, every one by name
const rowOf = (list, i, a, b, dim) => `<div class="it list-row${dim ? ' dim' : ''}" data-list="${list}" data-i="${i}"><span>${esc(a)}</span><small>${esc(b)}</small></div>`;
const where = (x, y) => `tile ${Math.floor(x / 16)}, row ${Math.floor(y / 16)}`;
const featName = (f) => (isCol(f) ? 'column' : f.atlas ? f.atlas + ' · ' + f.k : f.k);
const arrOf = (list) => (list === 'deco' ? decoView() : list === 'plate' ? plateView() : list === 'ghosts' ? ghosts() : S.room[list] || []);
const sec = (title, list, arr, fn, extra = '') => `<div class="rl"><h3>${title} (${arr.length})</h3>${arr.map((o, i) => { const [a, b, dim] = fn(o); return rowOf(list, i, a, b, dim); }).join('')}${extra}</div>`;
function wireRows(el) { el.querySelectorAll('[data-list]').forEach((d) => d.addEventListener('click', () => { const list = d.dataset.list, o = arrOf(list)[+d.dataset.i]; if (!o) return; S.sel = [{ list, o }]; if (list !== 'par') focusOn(S.sel[0]); inspector(); if (S.mode === 'bg') bgLists(); S.dirty = true; })); }
function focusOn(s) { const b = boxOf(s); if (!b) return; S.cx = b[0] + b[2] / 2 - viewW() / 2; S.cy = b[1] + b[3] / 2 - viewH() / 2; clampCam(); }
function lists() { if (S.mode === 'bg') bgLists(); else if (S.mode === 'obj') roomLists(); }
function roomLists() {
  const r = S.room, el = $('roomLists'); if (!el || !r) return; let h = '';
  if (r.gen) {
    h += sec('Pieces', 'props', r.props || [], (p) => [p.ref, layerOf(p)]);
    const F = r.feats || []; if (F.length) h += sec('Set pieces and furnishings', 'feats', F, (f) => [featName(f), featShown(f) ? where(f.x, f.y ?? f.y1) + (f.layer && f.layer !== 'back' ? ', ' + f.layer : '') : 'not painted', !featShown(f)]);
    const D = decoView(); if (D.length || r.decoSet) h += sec(`${r.theme}'s props${r.decoSet ? '' : ' (stood by the seed)'}`, 'deco', D, (d) => [d.k, where(d.x, d.y) + (decoLayer(d) === 'front' ? ', in front' : '')]);
    if ((r.over || []).length) h += sec('Ground dressing', 'over', r.over, (o) => [o.k, where(o.x, o.y)]);
    if ((r.poles || []).length) h += sec('Scaffold poles', 'poles', r.poles, (q) => ['pole', where(q.x, q.y1)]);
    const PV = plateView(); if (PV.length || r.plateSet) h += sec(`Landmark plate${r.plateSet ? '' : ' (hung by its bays)'}`, 'plate', PV, (q) => [PLATE_NAMES[q.k] || q.k, where(q.x + (PIECES[q.k] || [0])[0] / 2, q.y)]);
  }
  h += sec('Foes in their places', 'spawns', r.spawns || [], (s) => [s.kind, where(s.x, s.y)]);
  const Z = r.zones || [], gs = ghosts();
  if (Z.length) h += sec('Foe zones', 'zones', Z, (z) => [(z.kinds || []).join(', '), `tiles ${Math.floor(z.x0 / 16)}–${Math.floor(z.x1 / 16)}, row ${Math.floor(z.y / 16)}`], `<p class="muted small">The seed stands ${gs.length} foe${gs.length === 1 ? '' : 's'} along ${Z.length === 1 ? 'it' : 'them'}, the same every visit (garrison and difficulty included). <button data-a="fixz">Make them fixed places</button></p>`);
  if (gs.length) h += sec('Foes the seed stands', 'ghosts', gs, (s) => [s.kind, where(s.x, s.y)]);
  h += sec('Things', 'ents', r.ents || [], (e) => [e.type + (e.kind ? ':' + e.kind : e.item ? ':' + e.item : ''), where(e.x, e.y)]);
  if (r.gen) { const tb = (q) => `tiles ${q.x0},${q.y0} to ${q.x1},${q.y1}`;
    h += sec('Barriers', 'bars', r.bars || [], (b) => [gateName(b), tb(b)]);
    for (const [l, n, f] of [['rings', 'Grapple rings', (q) => ['ring', where(q.x, q.y)]], ['bridges', 'Floor that gives way', (q) => ['gives way', `tiles ${q.x0 / 16}–${q.x1 / 16 - 1}, row ${q.y / 16}`]], ['cracks', 'Cracked floor', (q) => ['crack', tb(q)]], ['liquids', 'Water and lava', (q) => [q.kind, tb(q)]]])
      if ((r[l] || []).length) h += sec(n, l, r[l], f); }
  el.innerHTML = h; wireBtns(el); wireRows(el);
}
function bgLists() {
  const r = S.room, el = $('bgLists'); if (!el || !r) return; if (!r.gen) { el.innerHTML = ''; return; }
  const on = (list, i) => S.sel.some((s) => s.list === list && s.o === (r[list] || [])[i]);
  let h = sec('Regions of the back wall', 'walls', r.walls || [], (w) => [w.k, `tiles ${w.x0},${w.y0} to ${w.x1},${w.y1}${w.z ? ', over the bands' : ''}`], `<p class="muted small">${(r.walls || []).length ? '' : r.kit ? 'None: the layers behind show through. ' : 'None: the tileset\'s back wall. '}Choose a wall below, then drag out its region in the room.</p>`);
  h += sec('Bands on the back wall', 'bands', r.bands || [], (b) => [b.k, `tiles ${b.x0}–${b.x1}, foot on row ${b.y}`]);
  h += sec('Layers behind the room (far to near)', 'par', r.par || [], (p) => [p.k, `speed ${p.p}, foot ${p.y}`], `<div class="btns"><button id="bAddPar">+ layer behind${S.bgPic && S.bgPic.g === 'parallax' ? ': ' + esc(S.bgPic.k) : ''}</button></div>`);
  el.innerHTML = h; wireRows(el);
  el.querySelectorAll('[data-list]').forEach((d) => { if (on(d.dataset.list, +d.dataset.i)) d.classList.add('on'); });
  $('bAddPar').onclick = () => {
    let k = S.bgPic && S.bgPic.g === 'parallax' ? S.bgPic.ref : null; if (!k) { const L = lib(r.theme), ks = Object.keys((L.groups && L.groups.parallax) || {}); k = ks[0] || null; }
    if (!k) { status('choose a picture of the bands and layers below first'); return; }
    pushUndo(); (r.par ||= []).push({ k, p: 0.1, y: 60 }); S.sel = [{ list: 'par', o: r.par[r.par.length - 1] }]; changed();
  };
}
function roomInfo() {
  const r = S.room; if (!r) return; const w = WORK[r.id], E = EDITS[r.id];
  let h = `<p>${esc(r.name || '')} <span class="muted">${r.id}</span></p>`;
  h += w ? `<p>Edited here: ${Object.keys(w).filter((k) => k !== 'base').join(', ') || 'taken back to its code'}</p>` : '<p class="muted">Not edited here.</p>';
  if (E) h += `<p class="muted small">Has saved edits in src/roomedits.js${E.base && E.base !== printOf(r, E) ? ' — <span class="warn">its code has changed since they were made</span>' : ''}.</p>`;
  const n = Object.keys(WORK).length; h += `<p class="muted small">${n} room${n === 1 ? '' : 's'} edited in this browser, not yet saved to a .json.</p>`;
  $('roomInfo').innerHTML = h;
}
// ---------------------------------------------------------------- the rules a placement can break (CLAUDE.md, docs/LEVEL_DESIGN.md)
const HEAD = 58;   // he is 54 px tall: anything hanging lower than this over floor he walks hangs at his head
const ground = (t) => t !== T.AIR;
function standsOn(x, y) { const r = S.room, tx = Math.floor(x / TILE); return ground(r.at(tx, Math.floor((y + 2) / TILE))) || [T.UP, T.DOWN].includes(r.at(tx, Math.floor((y - 2) / TILE))); }
const inWall = (x, y) => S.room.at(Math.floor(x / TILE), Math.floor((y - 6) / TILE)) === T.SOLID;
function checkRoom() {
  const r = S.room, W = [], add = (msg, s, x, y) => W.push({ msg, s, x, y });
  if (!r) return;
  if (r.plateSet && !r.noPlate) { const P = plateView(), bays = P.filter((q) => q.k === 'window' || q.k === 'rose');
    for (const o of P) { const [w, h] = PIECES[o.k] || [0, 0]; if (crossed(r, { ...o, w, h })) add(`a stair crosses the plate's ${PLATE_NAMES[o.k] || o.k}`, { list: 'plate', o }, o.x + w / 2, o.y + h); }
    if (bays.length > 2 && !r.grandStair) add(`${bays.length} windows and roses: a room shows the plate's two wall bays once each, the rest as piers`, { list: 'plate', o: bays[2] }, bays[2].x + 80, bays[2].y + 256); }
  const near = (o) => r.doors.find((d) => o.x > d.x - 24 && o.x < d.x + d.w + 24 && o.y > d.y && o.y <= d.y + d.h + 2);
  for (const o of r.spawns || []) { const K = KINDS[o.kind], sp = (K && K.spawn) || 'edge', s = { list: 'spawns', o };
    const free = ['air', 'wave', 'ceiling', 'place'].includes(sp) || (K && (K.fly || K.air));   // fliers, things that hang, and kinds set in place by their family (a weaver on its web)
    if (!free && inWall(o.x, o.y)) add(`${o.kind} is inside the masonry`, s, o.x, o.y);
    else if (!free && !standsOn(o.x, o.y)) add(`${o.kind} stands on nothing`, s, o.x, o.y);
    if (near(o)) add(`${o.kind} stands in a doorway`, s, o.x, o.y); }
  for (const o of r.ents || []) { if (['boss', 'audio', 'div', 'canvas'].includes(o.type)) continue; const s = { list: 'ents', o }, n = o.type === 'foe' ? o.kind : o.type;
    if (inWall(o.x, o.y)) add(`${n} is inside the masonry`, s, o.x, o.y);
    else if (!standsOn(o.x, o.y)) add(`${n} stands on nothing`, s, o.x, o.y);
    if (o.type !== 'candle' && near(o)) add(`${n} stands in a doorway`, s, o.x, o.y); }
  const vs = (r.ents || []).filter((e) => e.type === 'vessel'); for (const v of vs) if (vs.findIndex((d) => d.id === v.id) < vs.indexOf(v)) add(`a second vessel with the id "${v.id}": taking one takes both (give it another id)`, { list: 'ents', o: v }, v.x, v.y);
  const ch = (r.ents || []).filter((e) => e.type === 'chest'); for (const c of ch) if (ch.find((d) => d !== c && d.item === c.item) && ch.indexOf(c) > ch.findIndex((d) => d.item === c.item)) add(`a second chest of "${c.item}": it opens with the first (give it another item)`, { list: 'ents', o: c }, c.x, c.y);
  for (const p of r.gen ? r.props || [] : []) { const m = metaOf(p.ref), s = { list: 'props', o: p }; if (!m) { if (lib(split(p.ref, r.theme)[0]).groups) add(`${p.ref} is not in its library`, s); continue; }
    const b = propBox(p), hang = p.at === 'top' || m.at === 'ceil';
    if (!hang && m.at === 'floor' && !standsOn(p.x, p.y) && !inWall(p.x, p.y + 8)) add(`${p.ref.split('/').pop()} stands on nothing`, s, p.x, p.y);
    if (hang) { const yb = b[1] + b[3]; for (let x = b[0] + 2; x < b[0] + b[2] - 2; x += 8) { const tx = Math.floor(x / TILE); let ty = Math.floor(yb / TILE); while (ty < r.h && r.at(tx, ty) === T.AIR) ty++;
      if (ty < r.h && ty * TILE - yb < HEAD && ty * TILE - yb >= 0 && r.at(tx, ty - 1) === T.AIR) { add(`${p.ref.split('/').pop()} hangs at his head height (${ty * TILE - yb} px over the floor)`, s, x, yb); break; } } }
    if (layerOf(p) === 'front') for (const d of r.doors) if (b[0] < d.x + d.w && b[0] + b[2] > d.x && b[1] < d.y + d.h && b[1] + b[3] > d.y) { add(`${p.ref.split('/').pop()} (front) covers a doorway`, s, d.x + d.w / 2, d.y + d.h); break; } }
  for (const f of r.gen ? r.feats || [] : []) if (!isCol(f) && !frameOf(featAtlas(f), f.k)) add(`${f.k} is not a picture of ${featAtlas(f)}`, { list: 'feats', o: f }, f.x, f.y);
  // the ways through: a barrier stands on a floor, in a passage (open, it leaves its cells as air); a crack is masonry
  const cellsOf = (q, fn) => { for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) if (fn(r.at(x, y), x, y)) return true; return false; };
  for (const b of r.gen ? r.bars || [] : []) { const s = { list: 'bars', o: b }, n = whatOf(s), cx = (b.x0 + b.x1 + 1) * 8, fy = (b.y1 + 1) * TILE;
    if (b.kind !== 'fake' && cellsOf(b, (t) => t === T.SOLID)) add(`${n} stands in masonry: opened, it cuts a hole through it`, s, cx, fy);
    let foot = false; for (let x = b.x0; x <= b.x1; x++) if (ground(r.at(x, b.y1 + 1))) foot = true; if (!foot) add(`${n} has no floor under it`, s, cx, fy);
    if (b.kind !== 'portc' && b.needs == null) add(`${n} needs nothing to open it: it stays shut`, s, cx, fy); }
  for (const c of r.gen ? r.cracks || [] : []) if (cellsOf(c, (t) => t !== T.SOLID)) add('the cracked floor is not all masonry (paint it solid in 2 · collision)', { list: 'cracks', o: c }, (c.x0 + c.x1 + 1) * 8, c.y0 * TILE);
  for (const q of r.gen ? r.rings || [] : []) { let free = true; for (let y = Math.floor(q.y / TILE); y < Math.floor(q.y / TILE) + 3; y++) if (r.at(Math.floor(q.x / TILE), y) === T.SOLID) free = false; if (!free) add('a grapple ring hangs in the masonry', { list: 'rings', o: q }, q.x, q.y); }
  // the collision: a doorway walled up, a flight of stairs that would stop in the air
  if (r.codeGrid) for (const d of r.doors) { let n = 0; for (let y = Math.floor(d.y / TILE); y < Math.ceil((d.y + d.h) / TILE); y++) for (let x = Math.floor(d.x / TILE); x < Math.ceil((d.x + d.w) / TILE); x++) { const i = y * r.w + x; if (x >= 0 && y >= 0 && x < r.w && y < r.h && r.g[i] === T.SOLID && r.codeGrid[i] !== T.SOLID) n++; }
    if (n) add(`the doorway to ${d.to} has masonry painted into it: he cannot walk through`, null, d.x + d.w / 2, d.y + d.h / 2); }
  if (['road', 'hall'].includes(r.id) && (r.codeBase.zones || []).length && !(r.zones || []).length) add('this room\'s lord calls on the foes of its zone (src/bosses): with the zone gone he fights alone');
  const E = EDITS[r.id]; if (E && E.base && E.base !== printOf(r, E)) add('the room\'s code has changed since its saved edit was made: check it');
  S.warn = W; S.dirty = true;
  const el = $('warns'); if (!el) return;
  el.innerHTML = W.length ? W.map((w, i) => `<div class="it warn-row" data-w="${i}">⚠ ${esc(w.msg)}</div>`).join('') : '<p class="muted small">None.</p>';
  $('warnCount').textContent = W.length ? `(${W.length})` : '';
  el.querySelectorAll('[data-w]').forEach((d) => d.addEventListener('click', () => { const w = W[+d.dataset.w]; if (w.s) { if (S.mode !== 'obj') setMode('obj'); S.sel = [w.s]; inspector(); } if (w.x !== undefined) { S.cx = w.x - viewW() / 2; S.cy = w.y - viewH() / 2; clampCam(); } S.dirty = true; }));
}
let lastStatus = '';
function status(t) { lastStatus = t; posLine(); }
function posLine() { $('status').textContent = ($('status').dataset.pos ? $('status').dataset.pos + '   ·   ' : '') + lastStatus; }

// ---------------------------------------------------------------- saving, opening, playing
function save() {
  persist(); const rooms = clone(WORK);
  if (!Object.keys(rooms).length) { status('nothing edited yet'); return; }
  const blob = new Blob([JSON.stringify({ format: FORMAT, version: VERSION, rooms }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'room-edits.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  status(`saved ${Object.keys(rooms).length} room(s): apply with  node tools/room_import.mjs room-edits.json`);
}
$('bSave').onclick = save;
// ---------------------------------------------------------------- publishing: straight into the game, through GitHub
// With a GitHub token that may write to the repository, the edited rooms are checked (edit/io.js, as the importer does),
// merged into src/roomedits.js on a new branch, and offered as a pull request; "merge it at once" merges that too, and
// the site (GitHub Pages) republishes itself from main a minute or two later. The token stays in this browser.
const b64e = (s) => { const u = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(t); };
const b64d = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), (c) => c.charCodeAt(0)));
function ghOpts() { try { return JSON.parse(localStorage.getItem(GH_STORE) || '{}') || {}; } catch (e) { return {}; } }
function openPublish() {
  persist(); const o = ghOpts(), n = Object.keys(WORK).length;
  const d = document.createElement('div'); d.id = 'dlg'; d.innerHTML = `<div class="box">
    <h3>Publish to the game</h3>
    <p class="small">${n ? `${n} edited room${n === 1 ? '' : 's'}: ${Object.keys(WORK).map(esc).join(', ')}` : '<span class="warn">Nothing edited yet.</span>'}</p>
    <div class="field"><label>GitHub token</label><input id="ghTok" type="password" value="${esc(o.token || '')}" placeholder="github_pat_…"></div>
    <p class="muted small">A fine-grained token for the repository with Contents and Pull requests set to Read and write (github.com → Settings → Developer settings → Personal access tokens). Each person uses their own.</p>
    <div class="field"><label>repository</label><input id="ghRepo" value="${esc(o.repo || 'Agilancer/vesperwrithe')}"></div>
    <div class="field"><label>into branch</label><input id="ghBase" value="${esc(o.base || 'main')}"></div>
    <div class="field"><label>message</label><input id="ghMsg" value="Room edits: ${esc(Object.keys(WORK).join(', ').slice(0, 120))}"></div>
    <label class="small"><input type="checkbox" id="ghRemember" ${o.token ? 'checked' : ''}> remember the token in this browser</label><br>
    <label class="small"><input type="checkbox" id="ghMerge" ${o.merge ? 'checked' : ''}> merge it at once (the game online updates a minute or two later)</label>
    <pre id="ghLog"></pre>
    <div class="btns"><button id="ghGo" class="hot"${n ? '' : ' disabled'}>Publish</button><button id="ghClose">Close</button></div></div>`;
  document.body.appendChild(d);
  $('ghClose').onclick = () => d.remove();
  $('ghGo').onclick = async () => {
    const tok = $('ghTok').value.trim(), repo = $('ghRepo').value.trim(), base = $('ghBase').value.trim() || 'main', merge = $('ghMerge').checked;
    localStorage.setItem(GH_STORE, JSON.stringify({ token: $('ghRemember').checked ? tok : '', repo, base, merge }));
    const log = (t) => { $('ghLog').textContent += t + '\n'; };
    $('ghGo').disabled = true; $('ghLog').textContent = '';
    try { const r = await publish({ tok, repo, base, merge, msg: $('ghMsg').value.trim() || 'Room edits', log }); log(r); status(r.split('\n')[0]); }
    catch (e) { log('stopped: ' + e.message); } finally { $('ghGo').disabled = false; }
  };
}
// a save checked as the importer checks it: every library piece in its library, every picture in its atlas
function checkWork(rooms) {
  const frames = (a) => { const M = atlasMeta(a); return (M && M.frames) || null; };
  return checkRooms(rooms, { ROOMS, KINDS, manifest: (a) => (lib(a).groups && Object.keys(lib(a).groups).length ? lib(a).groups : null), frames }, EDIT_KEYS);
}
async function publish({ tok, repo, base, merge, msg, log }) {
  if (!tok) throw new Error('no token');
  const api = async (method, url, body) => {
    const r = await fetch('https://api.github.com/repos/' + repo + url, { method, headers: { Authorization: 'Bearer ' + tok, Accept: 'application/vnd.github+json', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = r.status === 204 ? {} : await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`GitHub said ${r.status} to ${method} ${url}: ${j.message || r.statusText}`);
    return j;
  };
  const rooms = clone(WORK); if (!Object.keys(rooms).length) throw new Error('nothing edited');
  log('checking the edits…');
  await Promise.all(areasOf(rooms, ROOMS).map((a) => lib(a).wait));
  const { errs, notes } = checkWork(rooms);
  for (const n of notes) log('note: ' + n);
  if (errs.length) throw new Error(errs.length + ' problem(s):\n  ' + errs.join('\n  '));
  log(`reading ${EDITS_PATH} on ${base}…`);
  const head = await api('GET', '/git/ref/heads/' + encodeURIComponent(base)), file = await api('GET', '/contents/' + EDITS_PATH + '?ref=' + encodeURIComponent(base));
  if (!file.content) file.content = (await api('GET', '/git/blobs/' + file.sha)).content;
  const text = b64d(file.content), out = writeEdits(text, mergeEdits(readEdits(text), rooms, EDIT_KEYS), EDIT_KEYS);
  if (out === text) return `nothing to publish: ${base} already has these rooms as they are here`;
  let who = 'editor'; try { const u = await fetch('https://api.github.com/user', { headers: { Authorization: 'Bearer ' + tok } }); if (u.ok) who = (await u.json()).login || who; } catch (e) { /* the name is only for the branch */ }
  const branch = `roomedit/${who}-${new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)}`.toLowerCase().replace(/[^a-z0-9/._-]/g, '-');
  log('making branch ' + branch + '…'); await api('POST', '/git/refs', { ref: 'refs/heads/' + branch, sha: head.object.sha });
  log('writing the rooms…'); await api('PUT', '/contents/' + EDITS_PATH, { message: msg, content: b64e(out), sha: file.sha, branch });
  const body = `Rooms edited in the room editor (edit/, docs/ROOM_EDITOR.md) by @${who}:\n\n${Object.keys(rooms).map((id) => `- \`${id}\`: ${Object.keys(rooms[id]).filter((k) => k !== 'base').join(', ') || 'taken back to its code'}`).join('\n')}\n${notes.length ? '\nNotes:\n' + notes.map((n) => '- ' + n).join('\n') + '\n' : ''}\nTry it: https://agilancer.github.io/vesperwrithe/edit/ (after merging).`;
  const pr = await api('POST', '/pulls', { title: msg, head: branch, base, body }); log('pull request: ' + pr.html_url);
  if (!merge) return `published as a pull request: ${pr.html_url}\nMerge it on GitHub and the game online updates a minute or two later.`;
  log('merging…'); try { await api('PUT', `/pulls/${pr.number}/merge`, { merge_method: 'merge' }); } catch (e) { await api('PUT', `/pulls/${pr.number}/merge`, { merge_method: 'squash' }); }   // whichever way the repository allows
  try { await api('DELETE', '/git/refs/heads/' + branch); } catch (e) { /* a branch left behind is harmless */ }
  return `merged: ${pr.html_url}\nThe game online (https://agilancer.github.io/vesperwrithe/) updates a minute or two from now.`;
}
$('bPublish').onclick = openPublish;
$('bForget').onclick = () => { if (!confirm('Forget every change kept in this browser (rooms already published or imported stay in the game)?')) return; localStorage.removeItem(STORE); localStorage.removeItem(LIVE_KEY); location.reload(); };

$('bLoad').onclick = () => $('fileIn').click();
$('fileIn').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return; e.target.value = '';
  try { const d = JSON.parse(await f.text()); if (d.format !== FORMAT || typeof d.rooms !== 'object') throw new Error('not a room editor save'); if ((d.version || 1) > VERSION) throw new Error(`it was made by a newer editor (format ${d.version})`);
    Object.assign(WORK, d.rooms); for (const id of Object.keys(d.rooms)) { const r = ROOMS[id]; if (r && r.codeBase) applyState(r, WORK[id] || {}); }
    localStorage.setItem(STORE, JSON.stringify(WORK)); fillRooms(); openRoom(S.room.id); status(`opened ${Object.keys(d.rooms).length} room(s) from ${f.name}`);
  } catch (err) { status('could not open it: ' + err.message); }
};
$('bReset').onclick = () => { const r = S.room; if (!confirm(`Put ${r.id} back as its code builds it?${EDITS[r.id] ? ' (This also takes back the edits saved in src/roomedits.js when you next import.)' : ''}`)) return; pushUndo(); applyState(r, {}); S.sel = []; changed(); if (S.mode !== 'obj') setMode(S.mode, true); };
$('bPlay').onclick = () => {
  persist(); const r = S.room, tx = Math.max(2, Math.min(r.w - 3, Math.floor((S.cx + viewW() / 2) / TILE)));
  let ty = Math.max(1, Math.floor((S.cy + viewH() / 2) / TILE)); while (ty < r.h - 1 && !(r.at(tx, ty) === T.AIR && r.at(tx, ty + 1) !== T.AIR)) ty++;
  if (ty >= r.h - 1) { ty = 0; while (ty < r.h - 1 && !(r.at(tx, ty) === T.AIR && r.at(tx, ty + 1) !== T.AIR)) ty++; }
  window.open(`index.html?play=new&slot=3&abil=all&edits=1&room=${r.id}&x=${tx}&y=${ty + 1}`, 'vesperwrithe-play');
};
$('bUndo').onclick = undo; $('bRedo').onclick = redo;

// ---------------------------------------------------------------- the rest of the wiring
$('sRoom').onchange = (e) => openRoom(e.target.value);
$('bPrevRoom').onclick = () => openRoom(ROOM_IDS[(ROOM_IDS.indexOf(S.room.id) - 1 + ROOM_IDS.length) % ROOM_IDS.length]);
$('bNextRoom').onclick = () => openRoom(ROOM_IDS[(ROOM_IDS.indexOf(S.room.id) + 1) % ROOM_IDS.length]);
$('sZoom').onchange = (e) => { const mx = S.cx + viewW() / 2, my = S.cy + viewH() / 2; S.zoom = +e.target.value; S.cx = mx - viewW() / 2; S.cy = my - viewH() / 2; clampCam(); S.dirty = true; };
for (const id of ['cGrid', 'cOutline', 'cColl', 'cSky', 'cFront']) $(id).onchange = () => { S.dirty = true; };
for (const [id, k] of [['tPieces', 'pieces'], ['tScenery', 'scenery'], ['tFoes', 'foes'], ['tThings', 'things']]) $(id).onchange = (e) => { S.take[k] = e.target.checked; S.sel = S.sel.filter((s) => items().some((q) => q.o === s.o)); S.hover = null; inspector(); S.dirty = true; };
$('sArea').onchange = fillGroups; $('sGroup').onchange = fillLib; $('qLib').oninput = fillLib; $('qFoe').oninput = fillFoes; $('cFoeArea').onchange = fillFoes;
$('sBrush').onchange = (e) => { S.tile.size = +e.target.value; hintLine(); S.dirty = true; };
$('sBgArea').onchange = fillBgPics; $('sBgGroup').onchange = fillBgPics;
$('sThumb').onchange = (e) => setThumb(e.target.value);
document.querySelectorAll('#modes button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.tabs button').forEach((q) => q.classList.toggle('on', q === b));
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t.id === 'tab-' + b.dataset.tab));
  if (b.dataset.tab === 'foes') fillFoes(); if (b.dataset.tab === 'room') roomLists(); if (b.dataset.tab === 'ways') fillGates($('ways'));
}));
window.addEventListener('resize', () => { resize(); clampCam(); });

status('loading the art…');
const loading = window.__loading || { step() {}, art() {}, done() {}, fail() {} };   // (the loading bar: edit/index.html)
loading.step(0.3, 'Loading the art…');
LIBS = await fetch('assets/libraries.json').then((r) => (r.ok ? r.json() : [])).catch(() => []);
try { await loadArt((f) => loading.art(f)); } catch (e) { loading.fail(e && e.message); throw e; }
loading.step(0.92, 'Opening the room…');
need('gates'); need('zombie'); need('wayring');
setThumb(S.thumb, true); listRooms(); fillRooms(); resize();
const want = (location.hash.match(/room=([\w-]+)/) || [])[1] || new URLSearchParams(location.search).get('room') || 'cloister_0';
const wantMode = new URLSearchParams(location.search).get('mode'); if (MODES[wantMode]) S.mode = wantMode;
openRoom(want);
requestAnimationFrame(frame);
requestAnimationFrame(() => loading.done());
window.__roomedit = { S, ROOMS, WORK, EDITS, art: () => art, plateView, ownPlate, openRoom, recompose, items, bgItems, boxOf, pick, setMode, ghosts, decoView, stateOf, applyState, checkWork, changed, own, pushUndo, save: () => clone(WORK) };   // for tests and the console

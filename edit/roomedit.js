// The room editor: any room of the castle and the city, drawn by the game's own painter (src/world.js composeRoom,
// src/areakit.js), with what stands in it laid over it to be picked up and moved: the pieces of an area's library (from
// any area), the foes' places, and the things (chests, candles, signs, shrines, vessels). The collision grid, the doors
// and the plan are never touched. Work stays in the page (and localStorage) until Save, which downloads every edited
// room as one .json; `node tools/room_import.mjs <file>` writes it into src/roomedits.js (docs/ROOM_EDITOR.md).
import { loadArt, ART, draw, need, canvasOf } from '../src/assets.js';
import { G } from '../src/state.js';
import { ROOMS, TILE, T } from '../src/rooms.js';
import { AREA } from '../src/castle.js';
import '../src/town.js';
import '../src/phobos.js';
import '../src/woods.js';
import { composeRoom, drawSky } from '../src/world.js';
import { kitReady, kitPic, drawKitSky } from '../src/areakit.js';
import { KINDS, FAMILIES } from '../src/foes/index.js';
import '../src/enemies.js';   // before foes.js, as the game loads them (they import each other)
import { atlasOf } from '../src/foes.js';
import { WEAPONS } from '../src/arms.js';
import { EDITS, EDIT_KEYS, LIVE_KEY } from '../src/roomedits.js';

import { FORMAT, VERSION, EDITS_PATH, areasOf, checkRooms, readEdits, mergeEdits, writeEdits } from './io.js';
const STORE = 'vesperwrithe-roomedit-v1', GH_STORE = 'vesperwrithe-roomedit-gh';
const $ = (id) => document.getElementById(id);
const clone = (o) => JSON.parse(JSON.stringify(o));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const cv = $('cv'), ctx = cv.getContext('2d');
const PROP_GROUPS = (g) => !['surfaces', 'parallax', 'plats'].includes(g);
const ZOMBIES = ['walker', 'mourner', 'guard'];

// ---------------------------------------------------------------- the work: edited rooms, by id
// WORK[id] = { base, props?, par?, bands?, spawns?, ents? }: a room the editor has touched, the lists that differ from its code
let WORK = {};
try { WORK = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { WORK = {}; }
{ const same = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null); let drop = false;
  for (const id of Object.keys(WORK)) { const w = WORK[id] || {}, E = EDITS[id]; if (E ? EDIT_KEYS.every((k) => same(w[k], E[k])) : !EDIT_KEYS.some((k) => w[k])) { delete WORK[id]; drop = true; } }
  if (drop) try { localStorage.setItem(STORE, JSON.stringify(WORK)); } catch (e) { /* */ } }
const S = { room: null, sel: [], place: null, zoom: 2, cx: 0, cy: 0, drag: null, pan: null, hover: null, undo: [], redo: [], space: false, mouse: [0, 0], dirty: true };
const libs = {};   // area -> { groups } (manifest), loaded on demand
function lib(area) {
  if (libs[area]) return libs[area];
  const L = (libs[area] = { groups: null, wait: fetch(`assets/${area}/manifest.json`).then((r) => (r.ok ? r.json() : { groups: {} })).then((m) => { L.groups = m.groups || {}; }).catch(() => { L.groups = {}; }) });
  return L;
}
const split = (ref, area) => { const i = ref.indexOf(':'), a = i < 0 ? area : ref.slice(0, i), [g, k] = (i < 0 ? ref : ref.slice(i + 1)).split('/'); return [a, g, k]; };
const metaOf = (ref) => { const [a, g, k] = split(ref, S.room.theme), L = lib(a); return L.groups && L.groups[g] ? L.groups[g][k] || null : null; };
const sameL = (a, b) => JSON.stringify(a && a.length ? a : []) === JSON.stringify(b && b.length ? b : []);

// touch: the current room has just been changed (otherwise only rooms already in WORK are kept up)
function persist(touch = false) {
  const r = S.room; if (r && (touch || r.id in WORK)) {
    const w = { base: r.codeFp }; let any = false;
    for (const k of EDIT_KEYS) if (!sameL(r[k], r.codeBase[k])) { w[k] = clone(r[k] || []); any = true; }
    // a room whose committed edit (src/roomedits.js) has been taken back to its code is kept as {}: the import drops it
    if (any || EDITS[r.id] || WORK[r.id]) WORK[r.id] = any ? w : {};
    if (!any && !EDITS[r.id]) delete WORK[r.id];
  }
  try { localStorage.setItem(STORE, JSON.stringify(WORK)); localStorage.setItem(LIVE_KEY, JSON.stringify(WORK)); } catch (e) { status('could not keep the work in this browser (storage full?): save a .json'); }
  roomInfo();
}

// ---------------------------------------------------------------- rooms
const ROOM_IDS = Object.keys(ROOMS).filter((id) => ROOMS[id].gen).sort((a, b) => {
  const A = AREA[ROOMS[a].area], B = AREA[ROOMS[b].area];
  return (A ? A.order : 999) - (B ? B.order : 999) || a.localeCompare(b, undefined, { numeric: true });
});
function fillRooms() {
  const s = $('sRoom'); s.innerHTML = ''; let og = null, last = null;
  for (const id of ROOM_IDS) {
    const r = ROOMS[id], A = AREA[r.area], name = (A && A.name) || r.area || '—';
    if (name !== last) { og = document.createElement('optgroup'); og.label = name; s.appendChild(og); last = name; }
    const o = document.createElement('option'); o.value = id; o.textContent = id + (r.kind && r.kind !== 'room' ? ' (' + r.kind + ')' : '') + (WORK[id] ? ' •' : ''); og.appendChild(o);
  }
}
function openRoom(id) {
  if (!ROOMS[id]) id = ROOM_IDS[0];
  const r = ROOMS[id]; r.at(0, 0);
  const w = WORK[id]; if (w) for (const k of EDIT_KEYS) r[k] = w[k] ? clone(w[k]) : r.codeBase[k] ? clone(r.codeBase[k]) : r[k];
  r.props ||= []; if (r.kit) { r.par ||= []; r.bands ||= []; }
  r.spawns ||= [];
  stopPlace(); S.hover = null;
  S.room = r; S.sel = []; S.undo = []; S.redo = []; S.cx = 0; S.cy = Math.max(0, r.h * TILE - viewH());
  G.room = r; G.roomId = id; G.rw = r.w * TILE; G.rh = r.h * TILE; G.save = G.save || { abil: {}, opened: [], broken: {} };
  lib(r.theme).wait.then(() => { if (S.room !== r) return; fillAreas(); recompose(); checkRoom(); });
  for (const a of new Set((r.props || []).map((p) => split(p.ref, r.theme)[0]))) lib(a).wait.then(() => { if (S.room === r) { checkRoom(); roomLists(); S.dirty = true; } });
  $('sRoom').value = id; history.replaceState(null, '', location.pathname + location.search + '#room=' + id);   // (the whole path: a bare '#…' would resolve against <base>, the game's root)
  fillAreas(); fillFoes(); fillThings(); roomLists(); inspector(); roomInfo(); recompose(); checkRoom();
  status(`${id}: ${r.w} × ${r.h} tiles, ${r.kit ? 'designed by hand' : 'grown from the plan'}`);
}
// the room's pictures, painted again from its lists (leaving out what is being dragged, which is drawn on its own)
let art = null, artWait = false;
function recompose() {
  const r = S.room; if (!r) return;
  const hide = S.drag && S.drag.moved ? new Set(S.sel.filter((s) => s.list === 'props').map((s) => s.o)) : null;
  const keep = r.props; if (hide && keep) r.props = keep.filter((p) => !hide.has(p));
  try { art = composeRoom(r); } finally { if (hide && keep) r.props = keep; }
  artWait = !!(art.kitWait || art.decoWait); G.art = art; S.dirty = true;
}

// ---------------------------------------------------------------- what stands in the room: boxes, pictures
function propBox(p) {
  const m = metaOf(p.ref); if (!m) return [p.x - 8, p.y - 16, 16, 16];
  const a = m.anchor || [m.w >> 1, m.h], x0 = Math.round(p.x - (p.flip ? m.w - a[0] : a[0])), y0 = Math.round(p.at === 'top' ? p.y : p.y - a[1]);
  return [x0, y0, m.w, m.h];
}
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
const THING_LOOK = { candle: ['props', 'candlestand'], brazier: ['props', 'brazier'], chest: ['props', 'chest_0'], relic: ['props', 'plinth'], seal: ['props', 'seal'], save: ['gates', 'save'], warp: ['gates', 'warp_0'] };
function thingLook(e) { if (e.type === 'vessel') return ['gates', e.what === 'mana' ? 'vesselM' : 'vesselL']; return THING_LOOK[e.type] || null; }
function entBox(e) {
  if (e.type === 'foe') return foeBox(e);
  const l = thingLook(e), A = l && ART.atlases[l[0]], f = A && A.frames[l[1]];
  if (!f) return [e.x - 8, e.y - 20, 16, 20];
  return [Math.round(e.x) - f.ox, Math.round(e.y) - f.oy - (e.type === 'vessel' ? 4 : 0), f.w, f.h];
}
function bandBox(b) { const im = kitPic('parallax/' + b.k, S.room.theme, 0), h = im ? im.height : 64; return [b.x0 * TILE, b.y * TILE - h, (b.x1 - b.x0 + 1) * TILE, h]; }
const boxOf = (s) => (s.list === 'props' ? propBox(s.o) : s.list === 'spawns' ? foeBox(s.o) : s.list === 'ents' ? entBox(s.o) : s.list === 'bands' ? bandBox(s.o) : null);
const movable = (s) => s.list === 'props' || s.list === 'spawns' || s.list === 'ents';
const layerOf = (p) => p.layer || (metaOf(p.ref) || {}).layer || 'back';
// every selectable thing, front first
function items() {
  const r = S.room, out = [];
  const pr = (r.props || []).map((o) => ({ list: 'props', o }));
  const L = (n) => pr.filter((s) => layerOf(s.o) === n).reverse();
  out.push(...L('front'), ...(r.ents || []).map((o) => ({ list: 'ents', o })).reverse(), ...(r.spawns || []).map((o) => ({ list: 'spawns', o })).reverse(), ...L('mid'), ...L('back'));
  return out;
}
const inBox = (b, x, y) => x >= b[0] && x < b[0] + b[2] && y >= b[1] && y < b[1] + b[3];
// a click lands on a piece only where it is drawn (not on its clear pixels), so a small thing in front of a large one is easy to take
function hitProp(p, x, y) {
  const b = propBox(p); if (!inBox(b, x, y)) return false;
  const im = kitPic(p.ref, S.room.theme, 0); if (!im || !im.getContext && !(im instanceof HTMLImageElement)) return true;
  let px = Math.floor(x - b[0]), py = Math.floor(y - b[1]); if (p.flip) px = b[2] - 1 - px;
  return alphaAt(im, px, py) > 0;
}
const alphaC = new WeakMap();
function alphaAt(im, x, y) {
  let d = alphaC.get(im); if (!d) { const c = canvasOf(im.width, im.height), x2 = c.getContext('2d', { willReadFrequently: true }); x2.drawImage(im, 0, 0); try { d = x2.getImageData(0, 0, im.width, im.height).data; } catch (e) { d = null; } alphaC.set(im, d || false); }
  return d ? d[(y * im.width + x) * 4 + 3] : 255;
}
// first what is drawn under the pointer, front first; failing that, the smallest box it is in (a gap between a bench's legs)
function pick(x, y) {
  const all = items();
  for (const s of all) { if (s.list === 'props' ? hitProp(s.o, x, y) : inBox(boxOf(s), x, y)) return s; }
  let best = null, area = Infinity; for (const s of all) { const b = boxOf(s); if (inBox(b, x, y) && b[2] * b[3] < area) { best = s; area = b[2] * b[3]; } }
  return best;
}

// ---------------------------------------------------------------- drawing
const viewW = () => cv.width / S.zoom, viewH = () => cv.height / S.zoom;
function resize() { const r = cv.getBoundingClientRect(); cv.width = Math.max(1, Math.floor(r.width)); cv.height = Math.max(1, Math.floor(r.height)); ctx.imageSmoothingEnabled = false; S.dirty = true; }
function clampCam() { const r = S.room; if (!r) return; const W = r.w * TILE, H = r.h * TILE; S.cx = Math.max(-200, Math.min(W - viewW() + 200, S.cx)); S.cy = Math.max(-200, Math.min(H - viewH() + 200, S.cy)); }
function drawFlipped(im, x, y, flip) { if (!flip) { ctx.drawImage(im, x, y); return; } ctx.save(); ctx.translate(x + im.width, y); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0); ctx.restore(); }
function frame() {
  requestAnimationFrame(frame); G.tick++;
  if (artWait && S.room) { if (art.kitWait ? kitReady(S.room) : need(art.decoWait)) recompose(); }
  if (!S.dirty && !S.anim) return; S.dirty = false; S.anim = false;   // S.anim: a foe's picture is still loading, so look again next frame
  const r = S.room; if (!r || !art) return;
  const z = S.zoom, cx = Math.round(S.cx), cy = Math.round(S.cy), W = r.w * TILE, H = r.h * TILE;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.fillStyle = '#05040a'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(z, 0, 0, z, 0, 0);
  // the sky and the layers behind, as the game draws them with the camera here
  ctx.save(); ctx.beginPath(); ctx.rect(-cx, -cy, W, H); ctx.clip();
  ctx.fillStyle = r.fog || '#0a0814'; ctx.fillRect(0, 0, viewW(), viewH());
  if ($('cSky').checked) { G.ww = viewW(); G.wh = viewH(); G.cam.x = cx; G.cam.y = cy; ctx.save(); try { (r.kit ? drawKitSky : drawSky)(ctx, Math.max(0, Math.min(cx, W - G.ww)), Math.max(0, Math.min(cy, H - G.wh))); } catch (e) { /* a land's sky that wants the game running */ } ctx.restore(); }
  ctx.restore();
  ctx.translate(-cx, -cy);
  const lay = (k) => (art.img[k] || []).forEach((im, i) => im && ctx.drawImage(im, i * 1024, 0));
  lay('back'); lay('tiles');
  const dragged = S.drag && S.drag.moved ? S.sel.filter((s) => s.list === 'props') : [];
  for (const s of dragged) if (layerOf(s.o) !== 'front') drawProp(s.o);
  for (const e of r.ents || []) drawEnt(e);
  for (const s of r.spawns || []) drawFoe(s, true);
  if ($('cFront').checked) lay('front');
  for (const s of dragged) if (layerOf(s.o) === 'front') drawProp(s.o);
  // what the editor lays over it
  if ($('cColl').checked) drawColl();
  if ($('cGrid').checked) { ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0; x <= W; x += TILE) ctx.fillRect(x, 0, 1 / z, H); for (let y = 0; y <= H; y += TILE) ctx.fillRect(0, y, W, 1 / z); ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let x = 0; x <= W; x += 640) ctx.fillRect(x, 0, 1 / z, H); for (let y = 0; y <= H; y += 400) ctx.fillRect(0, y, W, 1 / z); }
  ctx.lineWidth = 1 / z;
  for (const d of r.doors) { ctx.strokeStyle = '#4f8'; ctx.strokeRect(d.x, d.y, d.w, d.h); }
  if ($('cOutline').checked) for (const s of items()) { const b = boxOf(s); ctx.strokeStyle = s.list === 'props' ? { back: 'rgba(120,160,255,.5)', mid: 'rgba(120,255,200,.5)', front: 'rgba(255,200,120,.6)' }[layerOf(s.o)] : s.list === 'spawns' || s.o.type === 'foe' ? 'rgba(255,90,90,.7)' : 'rgba(255,230,120,.7)'; ctx.strokeRect(b[0], b[1], b[2], b[3]); }
  if (S.hover && !S.sel.some((s) => s.o === S.hover.o)) { const b = boxOf(S.hover); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.strokeRect(b[0], b[1], b[2], b[3]); }
  for (const s of S.sel) { const b = boxOf(s); if (!b) continue; ctx.strokeStyle = '#e0a0ff'; ctx.lineWidth = 2 / z; ctx.strokeRect(b[0] - 1, b[1] - 1, b[2] + 2, b[3] + 2); ctx.lineWidth = 1 / z; if (!movable(s)) continue; ctx.fillStyle = '#e0a0ff'; ctx.fillRect(s.o.x - 2, s.o.y - 0.5, 4, 1); ctx.fillRect(s.o.x - 0.5, s.o.y - 2, 1, 4); }
  for (const w of S.warn || []) { if (w.x === undefined) continue; ctx.fillStyle = '#ff9a3a'; ctx.fillRect(w.x - 3, w.y - 12, 6, 8); ctx.fillRect(w.x - 3, w.y - 3, 6, 2); }
  if (S.band) { const [x0, y0, x1, y1] = S.band; ctx.strokeStyle = '#e0a0ff'; ctx.strokeRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0)); }
  if (S.place && S.placeAt) { ctx.globalAlpha = 0.75; const o = ghost(); if (o.list === 'props') drawProp(o.o); else if (o.list === 'spawns') drawFoe(o.o); else drawEnt(o.o); ctx.globalAlpha = 1; }
}
function drawProp(p) { const im = kitPic(p.ref, S.room.theme, p.dim || 0); const b = propBox(p); if (im) drawFlipped(im, b[0], b[1], p.flip); else { ctx.fillStyle = 'rgba(160,120,255,.4)'; ctx.fillRect(b[0], b[1], b[2], b[3]); } }
function drawFoe(s) {
  const { at, fr } = foeLook(s.kind), y = foeY(s);
  if (at && fr && ART.atlases[at]) draw(ctx, at, fr, s.x, y, !!s.flip);
  else { S.anim = true; ctx.fillStyle = 'rgba(255,60,60,.5)'; ctx.fillRect(s.x - 8, y - 40, 16, 40); }
  label(s.kind, s.x, foeBox(s)[1] - 2, '#ff8080');
}
function drawEnt(e) {
  if (e.type === 'foe') { drawFoe(e); label('sentry', e.x, e.y + 8, '#ff8080'); return; }
  const l = thingLook(e);
  if (l && ART.atlases[l[0]] && ART.atlases[l[0]].frames[l[1]]) { draw(ctx, l[0], l[1], e.x, e.y - (e.type === 'vessel' ? 4 : 0)); if (e.type === 'candle' || e.type === 'brazier') { const P = ART.atlases.props.anims, an = e.type === 'candle' ? P.flame : P.fire; if (an) draw(ctx, 'props', an.frames[0], e.x, e.y - (e.type === 'candle' ? 29 : 27)); } }
  else { ctx.fillStyle = 'rgba(255,220,100,.45)'; ctx.fillRect(e.x - 8, e.y - 20, 16, 20); }
  if (e.type !== 'candle') label(e.type + (e.item ? ':' + e.item : e.what ? ':' + e.what : ''), e.x, entBox(e)[1] - 2, '#ffe07a');
}
function label(t, x, y, c) { if (S.zoom < 2 && !$('cOutline').checked) return; ctx.font = `${8}px monospace`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(0,0,0,.6)'; const w = ctx.measureText(t).width; ctx.fillRect(x - w / 2 - 1, y - 8, w + 2, 9); ctx.fillStyle = c; ctx.fillText(t, x, y); ctx.textAlign = 'left'; }
function drawColl() {
  const r = S.room; const x0 = Math.max(0, Math.floor(S.cx / TILE)), x1 = Math.min(r.w - 1, Math.ceil((S.cx + viewW()) / TILE)), y0 = Math.max(0, Math.floor(S.cy / TILE)), y1 = Math.min(r.h - 1, Math.ceil((S.cy + viewH()) / TILE));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const t = r.g[y * r.w + x]; if (t === T.AIR) continue;
    ctx.fillStyle = t === T.SOLID ? 'rgba(255,60,60,.22)' : t === T.PLAT ? 'rgba(80,200,255,.45)' : 'rgba(255,220,60,.4)';
    if (t === T.PLAT) ctx.fillRect(x * TILE, y * TILE, TILE, 3); else if (t === T.SOLID) ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
    else { ctx.beginPath(); if (t === T.UP) { ctx.moveTo(x * TILE, y * TILE + TILE); ctx.lineTo(x * TILE + TILE, y * TILE); ctx.lineTo(x * TILE + TILE, y * TILE + TILE); } else { ctx.moveTo(x * TILE, y * TILE); ctx.lineTo(x * TILE + TILE, y * TILE + TILE); ctx.lineTo(x * TILE, y * TILE + TILE); } ctx.fill(); } }
}

// ---------------------------------------------------------------- editing
const lists = () => { const r = S.room, o = {}; for (const k of EDIT_KEYS) o[k] = r[k] ? clone(r[k]) : undefined; return o; };
function pushUndo() { S.undo.push(lists()); if (S.undo.length > 200) S.undo.shift(); S.redo.length = 0; }
function restore(st) { const r = S.room; for (const k of EDIT_KEYS) if (st[k] !== undefined) r[k] = st[k]; S.sel = []; changed(); }
function undo() { const st = S.undo.pop(); if (!st) return; S.redo.push(lists()); restore(st); }
function redo() { const st = S.redo.pop(); if (!st) return; S.undo.push(lists()); restore(st); }
function changed(full = true) { S.hover = null; recompose(); persist(true); checkRoom(); if (full) { inspector(); roomLists(); } else inspectorValues(); fillRoomMark(); }
function fillRoomMark() { const o = [...$('sRoom').options].find((q) => q.value === S.room.id); if (o) o.textContent = S.room.id + (S.room.kind && S.room.kind !== 'room' ? ' (' + S.room.kind + ')' : '') + (WORK[S.room.id] ? ' •' : ''); }
const snapV = (v, alt) => { const n = alt ? 1 : +$('sSnap').value; return Math.round(v / n) * n; };
// a foe's or a thing's x is the middle of a tile (8 px in) when snapped to tiles
const snapX = (s, v, alt) => (!alt && s.list !== 'props' && +$('sSnap').value === 16 ? Math.floor(v / 16) * 16 + 8 : snapV(v, alt));
function del() { if (!S.sel.length) return; pushUndo(); const r = S.room; for (const s of S.sel) { const i = r[s.list].indexOf(s.o); if (i >= 0) r[s.list].splice(i, 1); } S.sel = []; changed(); }
function dup() { if (!S.sel.length) return; pushUndo(); const r = S.room, n = []; for (const s of S.sel) { const o = clone(s.o); if (movable(s)) o.x += 16; if (o.type === 'vessel') o.id = S.room.id + ':v' + Date.now().toString(36).slice(-5); r[s.list].push(o); n.push({ list: s.list, o }); } S.sel = n; changed(); }
function flip() { if (!S.sel.some(movable)) return; pushUndo(); for (const s of S.sel.filter(movable)) { if (s.o.flip) delete s.o.flip; else s.o.flip = true; } changed(); }
const LAYERS = ['back', 'mid', 'front'];
function layer(d) {
  const ps = S.sel.filter((s) => s.list === 'props'); if (!ps.length) return; pushUndo();
  for (const s of ps) { const i = Math.max(0, Math.min(2, LAYERS.indexOf(layerOf(s.o)) + d)); s.o.layer = LAYERS[i]; }
  changed(); status('layer: ' + ps.map((s) => layerOf(s.o)).join(', '));
}
function nudge(dx, dy, big) { if (!S.sel.some(movable)) return; pushUndo(); const n = big ? 16 : +$('sSnap').value || 1; for (const s of S.sel.filter(movable)) { s.o.x += dx * n; s.o.y += dy * n; } changed(false); }

// ---------------------------------------------------------------- copy and paste (kept in localStorage, so it crosses rooms and tabs)
const CLIP = 'vesperwrithe-roomedit-clip';
function copySel() { const sel = S.sel.filter(movable); if (!sel.length) return; localStorage.setItem(CLIP, JSON.stringify({ theme: S.room.theme, items: sel.map((s) => ({ list: s.list, o: s.o })) })); status(`copied ${sel.length}`); }
function paste() {
  let c; try { c = JSON.parse(localStorage.getItem(CLIP) || 'null'); } catch (e) { c = null; } if (!c || !c.items.length) return;
  const r = S.room, x0 = Math.min(...c.items.map((i) => i.o.x)), y0 = Math.max(...c.items.map((i) => i.o.y)), n = [];
  let [mx, my] = S.mouse; if (mx < S.cx || mx > S.cx + viewW() || my < S.cy || my > S.cy + viewH()) { mx = S.cx + viewW() / 2; my = S.cy + viewH() / 2; }
  pushUndo();
  for (const it of c.items) { const o = clone(it.o);
    if (it.list === 'props') { const [a, g, k] = split(o.ref, c.theme); o.ref = (a === r.theme ? '' : a + ':') + g + '/' + k; }   // a piece keeps its own library wherever it goes
    o.x = snapV(mx + (o.x - x0), false); o.y = snapV(my + (o.y - y0), false); (r[it.list] ||= []).push(o); n.push({ list: it.list, o }); }
  S.sel = n; changed(); status(`pasted ${n.length}`);
}

// ---------------------------------------------------------------- placing new things
function ghost() {
  const p = S.place, [x, y] = S.placeAt;
  if (p.list === 'props') { const m = p.meta || {}; const o = { ref: p.ref, x: snapV(x, S.alt), y: m.at === 'ceil' ? snapV(y - 0, S.alt) : snapV(y, S.alt) }; if (m.at === 'ceil') o.at = 'top'; return { list: 'props', o }; }
  const s = { list: p.list, o: { ...clone(p.o), x: snapX({ list: p.list }, x, S.alt), y: snapV(y, S.alt) } };
  return s;
}
function startPlace(p) { S.place = p; S.sel = []; inspector(); status('click in the room to place it (Shift: keep placing, Esc: stop)'); $('hint').textContent = 'placing ' + (p.name || p.ref || p.o.kind || p.o.type); S.dirty = true; }
function stopPlace() { S.place = null; S.placeAt = null; document.querySelectorAll('.it.on').forEach((e) => e.classList.remove('on')); $('hint').textContent = ''; S.dirty = true; }
function placeAt(shift) {
  const g = ghost(), r = S.room; pushUndo();
  r[g.list] ||= []; r[g.list].push(g.o); S.sel = [g]; changed();
  if (!shift) stopPlace();
}

// ---------------------------------------------------------------- the mouse and the keys
const world = (ev) => { const b = cv.getBoundingClientRect(); return [S.cx + (ev.clientX - b.left) / S.zoom, S.cy + (ev.clientY - b.top) / S.zoom]; };
cv.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('button'); if (b) b.blur(); });   // Space pans, it must not press the last button again
document.addEventListener('change', (ev) => { if (ev.target.tagName === 'SELECT') ev.target.blur(); });
cv.addEventListener('mousedown', (ev) => {
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();   // a field or a list left behind would swallow Del and the arrows
  const [x, y] = world(ev); S.alt = ev.altKey;
  if (ev.button === 2 || ev.button === 1 || S.space) { S.pan = [ev.clientX, ev.clientY, S.cx, S.cy]; return; }
  if (S.place) { S.placeAt = [x, y]; placeAt(ev.shiftKey); return; }
  // a layer behind the room or a band on its wall, chosen in the Room tab: dragged where the pointer goes down
  // (a band: inside it, or by its ends to stretch it); a click that does not move picks as usual
  if (S.sel.length === 1 && (S.sel[0].list === 'par' || S.sel[0].list === 'bands')) {
    const s0 = S.sel[0], o = s0.o; let mode = 'move';
    if (s0.list === 'bands') { const b = bandBox(o), e = 6 / S.zoom; if (!inBox([b[0] - e, b[1], b[2] + 2 * e, b[3]], x, y)) mode = null; else if (Math.abs(x - b[0]) < e) mode = 'x0'; else if (Math.abs(x - b[0] - b[2]) < e) mode = 'x1'; }
    if (mode) { S.ldrag = { x, y, mode, s: s0, start: clone(o), moved: false, ev: { shift: ev.shiftKey } }; return; }
  }
  const hit = pick(x, y);
  if (!hit) { if (!ev.shiftKey) S.sel = []; S.band = [x, y, x, y]; inspector(); S.dirty = true; return; }
  S.sel = S.sel.filter(movable);
  const already = S.sel.find((s) => s.o === hit.o);
  if (ev.shiftKey) { if (already) S.sel = S.sel.filter((s) => s !== already); else S.sel.push(hit); }
  else if (!already) S.sel = [hit];
  inspector();
  S.drag = { x, y, start: S.sel.map((s) => [s.o.x, s.o.y]), moved: false, one: already && !ev.shiftKey && S.sel.length > 1 ? hit : null }; S.dirty = true;
});
window.addEventListener('mousemove', (ev) => {
  if (!S.room) return; const [x, y] = world(ev); S.mouse = [x, y]; S.alt = ev.altKey;
  if (S.pan) { S.cx = S.pan[2] - (ev.clientX - S.pan[0]) / S.zoom; S.cy = S.pan[3] - (ev.clientY - S.pan[1]) / S.zoom; clampCam(); S.dirty = true; return; }
  if (S.band) { S.band[2] = x; S.band[3] = y; S.dirty = true; return; }
  if (S.ldrag) {
    const d = S.ldrag, o = d.s.o, st = d.start, dx = x - d.x, dy = y - d.y;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) < 4 / S.zoom) return;
    if (!d.moved) { d.moved = true; pushUndo(); }
    if (d.s.list === 'par') { o.y = Math.round(st.y - dy); const ndx = Math.round((st.dx || 0) + dx); if (ndx) o.dx = ndx; else delete o.dx; }
    else { const t = Math.round(dx / TILE), w = st.x1 - st.x0, r = S.room;
      if (d.mode === 'move') { if (ev.altKey) { const n = Math.round((st.dx || 0) - dx); if (n) o.dx = n; else delete o.dx; } else { o.x0 = Math.max(0, Math.min(r.w - 1 - w, st.x0 + t)); o.x1 = o.x0 + w; o.y = Math.max(1, Math.min(r.h, st.y + Math.round(dy / TILE))); } }
      else if (d.mode === 'x0') o.x0 = Math.max(0, Math.min(st.x1, st.x0 + t)); else o.x1 = Math.min(r.w - 1, Math.max(st.x0, st.x1 + t));
      const now = performance.now(); if (!d.t || now - d.t > 60) { d.t = now; recompose(); } }
    inspectorValues(); S.dirty = true; return;
  }
  if (S.drag) {
    const d = S.drag, dx = x - d.x, dy = y - d.y;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) < 3 / S.zoom * 2) return;
    if (!d.moved) { d.moved = true; pushUndo(); recompose(); }
    S.sel.forEach((s, i) => { s.o.x = snapX(s, d.start[i][0] + dx, ev.altKey); s.o.y = snapV(d.start[i][1] + dy, ev.altKey); });
    inspectorValues(); S.dirty = true; return;
  }
  if (S.place) { S.placeAt = [x, y]; S.dirty = true; }
  else if (ev.target === cv) { const h = pick(x, y); if ((h && h.o) !== (S.hover && S.hover.o)) { S.hover = h; S.dirty = true; } }
  const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE); $('status').dataset.pos = `x ${Math.round(x)} (tile ${tx})  y ${Math.round(y)} (row ${ty})`; posLine();
});
window.addEventListener('mouseup', () => {
  if (S.pan) { S.pan = null; return; }
  if (S.ldrag) { const d = S.ldrag; S.ldrag = null; if (d.moved) { changed(); return; }
    const hit = pick(d.x, d.y); S.sel = hit ? [hit] : []; inspector(); return; }
  if (S.band) { const [x0, y0, x1, y1] = S.band; S.band = null; if (Math.abs(x1 - x0) > 2 || Math.abs(y1 - y0) > 2) { const bx = [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)];
    for (const s of items()) { const b = boxOf(s); if (b[0] >= bx[0] && b[1] >= bx[1] && b[0] + b[2] <= bx[2] && b[1] + b[3] <= bx[3] && !S.sel.some((q) => q.o === s.o)) S.sel.push(s); } inspector(); } S.dirty = true; return; }
  if (S.drag) { const d = S.drag; S.drag = null; if (d.moved) changed(); else { if (d.one) { S.sel = [d.one]; inspector(); } S.dirty = true; } }
});
cv.addEventListener('wheel', (ev) => {
  ev.preventDefault();
  if (ev.ctrlKey || ev.metaKey) { const [x, y] = world(ev), z = Math.max(1, Math.min(6, S.zoom + (ev.deltaY < 0 ? 1 : -1))); if (z === S.zoom) return; const b = cv.getBoundingClientRect(); S.zoom = z; $('sZoom').value = z; S.cx = x - (ev.clientX - b.left) / z; S.cy = y - (ev.clientY - b.top) / z; clampCam(); S.dirty = true; return; }
  S.cx += (ev.shiftKey ? ev.deltaY : ev.deltaX) / S.zoom; S.cy += (ev.shiftKey ? 0 : ev.deltaY) / S.zoom; clampCam(); S.dirty = true;
}, { passive: false });
window.addEventListener('keydown', (ev) => {
  const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== 'checkbox';
  if (ev.key === ' ' && !typing) { S.space = true; ev.preventDefault(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z' && !typing) { ev.preventDefault(); if (ev.shiftKey) redo(); else undo(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'y' && !typing) { ev.preventDefault(); redo(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'd' && !typing) { ev.preventDefault(); dup(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'c' && !typing) { copySel(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'v' && !typing) { ev.preventDefault(); paste(); return; }
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') { ev.preventDefault(); save(); return; }
  if (typing || ev.ctrlKey || ev.metaKey) return;
  if (ev.key === 'Escape') { if (S.place) stopPlace(); else { S.sel = []; inspector(); S.dirty = true; } }
  else if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); del(); }
  else if (ev.key === 'f' || ev.key === 'F') flip();
  else if (ev.key === '[') layer(-1); else if (ev.key === ']') layer(1);
  else if (ev.key.startsWith('Arrow')) { ev.preventDefault(); const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; nudge(d[0], d[1], ev.shiftKey); }
});
window.addEventListener('keyup', (ev) => { if (ev.key === ' ') S.space = false; });

// ---------------------------------------------------------------- the inspector
const FIELD_ORDER = ['ref', 'kind', 'type', 'item', 'what', 'text', 'x', 'y', 'layer', 'flip', 'dim', 'at', 'dy', 'id', 'opt'];
function inspector() {
  const el = $('insp'); S.dirty = true;
  if (!S.sel.length) { el.innerHTML = `<p class="muted">${S.place ? 'Placing: click in the room.' : 'Click a piece, a foe or a thing in the room, or drag a box round several.'}</p>`; return; }
  if (S.sel.length > 1) { el.innerHTML = `<p>${S.sel.length} selected</p><div class="btns"><button data-a="flip">Flip</button><button data-a="dup">Duplicate</button><button data-a="back">Layer back</button><button data-a="front">Layer front</button><button data-a="del">Delete</button></div>`; wireBtns(el); return; }
  const s = S.sel[0], o = s.o, keys = [...new Set([...FIELD_ORDER.filter((k) => k in o), ...Object.keys(o)])];
  if (s.list === 'props') for (const k of ['layer', 'flip', 'dim']) if (!keys.includes(k)) keys.push(k);
  const what = s.list === 'par' ? 'Layer behind the room' : s.list === 'bands' ? 'Band on the back wall' : s.list === 'props' ? 'Piece' : s.list === 'spawns' ? 'Foe (its place)' : o.type === 'foe' ? 'Sentry foe' : 'Thing';
  let h = `<p><b>${what}</b>${s.list === 'props' ? ' <span class="muted small">' + esc((metaOf(o.ref) || {}).title || '') + '</span>' : ''}</p>`;
  for (const k of keys) h += `<div class="field"><label title="${k}">${k}</label>${fieldInput(s, k, o[k])}</div>`;
  h += `<div class="field"><label>+ field</label><input id="newField" placeholder="name=value"></div>`;
  h += `<div class="btns"><button data-a="flip">Flip (F)</button><button data-a="dup">Duplicate</button>${s.list === 'props' ? '<button data-a="back">Back ([)</button><button data-a="front">Front (])</button>' : ''}<button data-a="del">Delete</button></div>`;
  if (s.list === 'props') { const m = metaOf(o.ref); if (m) h += `<p class="muted small">${m.w} × ${m.h} px${m.at ? ', meant for the ' + m.at : ''}${m.strakers ? ', ' + m.strakers + ' × his height' : ''}</p>`; }
  el.innerHTML = h; wireBtns(el);
  el.querySelectorAll('[data-k]').forEach((inp) => inp.addEventListener('change', () => setField(s, inp.dataset.k, inp)));
  $('newField').addEventListener('change', (e) => { const [k, ...v] = e.target.value.split('='); if (!k.trim()) return; pushUndo(); o[k.trim()] = parseVal(v.join('=')); changed(); });
}
function fieldInput(s, k, v) {
  const val = v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
  if (k === 'layer' && s.list === 'props') return `<select data-k="layer">${['', ...LAYERS].map((l) => `<option value="${l}"${(v || '') === l ? ' selected' : ''}>${l || '(its own: ' + ((metaOf(s.o.ref) || {}).layer || 'back') + ')'}</option>`).join('')}</select>`;
  if (k === 'k' && (s.list === 'par' || s.list === 'bands')) return `<select data-k="k">${Object.keys((lib(S.room.theme).groups || {}).parallax || {}).map((t) => `<option${t === v ? ' selected' : ''}>${t}</option>`).join('')}</select>`;
  if (k === 'flip') return `<input type="checkbox" data-k="flip"${v ? ' checked' : ''}>`;
  if (k === 'kind' && (s.list === 'spawns' || s.o.type === 'foe')) return `<select data-k="kind">${allFoes().map((f) => `<option${f === v ? ' selected' : ''}>${f}</option>`).join('')}</select>`;
  if (k === 'type' && s.list === 'ents') return `<select data-k="type">${[...new Set([...THINGS.map((t) => t.o.type), 'foe', v])].map((t) => `<option${t === v ? ' selected' : ''}>${t}</option>`).join('')}</select>`;
  if (k === 'item' && s.o.type === 'chest') return `<input data-k="item" list="itemList" value="${esc(val)}">`;
  if (k === 'what') return `<select data-k="what">${['life', 'mana'].map((t) => `<option${t === v ? ' selected' : ''}>${t}</option>`).join('')}</select>`;
  if (k === 'dim') return `<input data-k="dim" type="number" min="0" max="0.9" step="0.05" value="${esc(val)}" placeholder="0 (lit)">`;
  if (k === 'x' || k === 'y') return `<input data-k="${k}" type="number" step="1" value="${esc(val)}" title="px; ${k === 'x' ? 'tile ' + Math.floor(v / 16) : 'row ' + Math.floor(v / 16)}">`;
  return `<input data-k="${k}" value="${esc(val)}">`;
}
function inspectorValues() { if (S.sel.length !== 1) return; const o = S.sel[0].o; for (const k of ['x', 'y', 'x0', 'x1', 'dx']) { const i = document.querySelector(`#insp [data-k="${k}"]`); if (i && document.activeElement !== i) i.value = o[k]; } }
const parseVal = (t) => { t = t.trim(); if (t === '') return undefined; try { return JSON.parse(t); } catch (e) { return t; } };
function setField(s, k, inp) {
  pushUndo(); const o = s.o; let v = inp.type === 'checkbox' ? inp.checked : inp.type === 'number' ? (inp.value === '' ? undefined : +inp.value) : k === 'text' || k === 'ref' || k === 'k' || k === 'kind' || k === 'type' || k === 'item' || k === 'layer' ? inp.value : parseVal(inp.value);
  if (k === 'dim' && !v) v = undefined; if (k === 'flip' && !v) v = undefined; if (k === 'layer' && !v) v = undefined;
  if (v === undefined) delete o[k]; else o[k] = v;
  if (k === 'text' && typeof v === 'string') o.text = v.toUpperCase();   // game strings stay in capitals (sentence() sets them as prose)
  changed();
}
function wireBtns(el) { el.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => ({ flip, dup, del, back: () => layer(-1), front: () => layer(1) })[b.dataset.a]())); }

// ---------------------------------------------------------------- the palettes
let areaList = [];
function fillAreas() {
  if (!areaList.length) { const th = new Set(); for (const id of ROOM_IDS) if (ROOMS[id].theme) th.add(ROOMS[id].theme); areaList = [...th].sort(); }
  const s = $('sArea'), cur = s.value || S.room.theme;
  const withLib = areaList.filter((a) => !libs[a] || !libs[a].groups || Object.keys(libs[a].groups).length);   // an area with no library of its own (yet) is left out
  s.innerHTML = `<option value="*"${cur === '*' ? ' selected' : ''}>every area (search)</option>` + withLib.map((a) => `<option value="${a}"${a === cur ? ' selected' : ''}>${a}${a === S.room.theme ? ' (this room)' : ''}</option>`).join('');
  if (cur !== '*' && !withLib.includes(cur)) s.value = withLib.includes(S.room.theme) ? S.room.theme : withLib[0] || '*';   // a room whose area has no library of its own starts on the first that has
  fillGroups();
}
function fillGroups() {
  const a = $('sArea').value, as = a === '*' ? areaList : [a], Ls = as.map(lib); if (Ls.some((L) => !L.groups)) { Promise.all(Ls.map((L) => L.wait)).then(fillGroups); return; }
  const gs = [...new Set(Ls.flatMap((L) => Object.keys(L.groups)))].filter(PROP_GROUPS), s = $('sGroup'), cur = s.value;
  s.innerHTML = '<option value="">all kinds</option>' + gs.map((g) => `<option${g === cur ? ' selected' : ''}>${g}</option>`).join('');
  fillLib();
}
function fillLib() {
  const sa = $('sArea').value, g0 = $('sGroup').value, q = $('qLib').value.trim().toLowerCase(), el = $('lib'); el.innerHTML = '';
  if (sa === '*' && q.length < 2) { el.innerHTML = '<p class="muted">Type at least two letters to search every area\'s library.</p>'; return; }
  let n = 0;
  for (const a of sa === '*' ? areaList : [sa]) { const L = lib(a); if (!L.groups) continue; if (!Object.keys(L.groups).length && sa === '*') continue;
  for (const [g, ks] of Object.entries(L.groups)) { if (!PROP_GROUPS(g) || (g0 && g !== g0)) continue;
    for (const [k, m] of Object.entries(ks)) { if (q && !(k.toLowerCase().includes(q) || (m.title || '').toLowerCase().includes(q))) continue;
      const ref = (a === S.room.theme ? '' : a + ':') + g + '/' + k, d = document.createElement('div'); d.className = 'it'; d.title = `${m.title || k}\n${ref}\n${m.w}×${m.h}${m.at ? ' · ' + m.at : ''}`;
      d.innerHTML = `<img loading="lazy" src="assets/${a}/${g}/${k}.png"><span>${esc(k)}</span>`;
      d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); lib(a).wait.then(() => startPlace({ list: 'props', ref, meta: m, name: k })); });
      if (sa === '*') d.querySelector('span').textContent = a + ' · ' + k;
      el.appendChild(d); if (++n > 600) return; } } }
  if (!n) el.innerHTML = '<p class="muted">Nothing here.</p>';
}
const allFoes = () => [...ZOMBIES, ...Object.keys(KINDS).sort()];
const icons = {}; let iconT = 0, iconTries = 0;
function foeIcon(kind) {
  const c = canvasOf(32, 32), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  if (icons[kind]) { x.drawImage(icons[kind], 0, 0); return c; }
  const { at, fr } = foeLook(kind), A = at && ART.atlases[at], f = A && fr && A.frames[fr];
  if (f) { const s = Math.min(1, 32 / f.w, 32 / f.h); x.scale(s, s); draw(x, at, fr, (32 / s) / 2 - f.w / 2 + f.ox, 32 / s - (f.h - f.oy)); const k = canvasOf(32, 32); k.getContext('2d').drawImage(c, 0, 0); icons[kind] = k; }
  else { x.fillStyle = '#633'; x.fillRect(10, 4, 12, 28); if (!iconT && iconTries < 80) iconT = setTimeout(() => { iconT = 0; iconTries++; if ($('tab-foes').classList.contains('on')) fillFoes(true); }, 500); }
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
function fillThings() {
  const el = $('things'); el.innerHTML = '';
  for (const t of THINGS) { const d = document.createElement('div'); d.className = 'it'; d.innerHTML = `<span>${esc(t.name)}</span><small>${t.o.type}</small>`;
    d.addEventListener('click', () => { stopPlace(); d.classList.add('on'); const o = clone(t.o); if (['save', 'warp'].includes(o.type)) o.id = S.room.id;
      if (o.type === 'vessel') { const ids = new Set((S.room.ents || []).map((e) => e.id)); let n = 2; o.id = S.room.id; while (ids.has(o.id)) o.id = S.room.id + ':v' + n++; } startPlace({ list: 'ents', o, name: t.name }); }); el.appendChild(d); }
  el.insertAdjacentHTML('beforeend', '<p class="muted small">A chest is known by its room and what is in it: two chests of the same thing in one room open together. Give the second another item (a weapon id, "gold" or "arms").</p>');
  if (!$('itemList')) { const dl = document.createElement('datalist'); dl.id = 'itemList'; dl.innerHTML = ['gold', 'arms', ...Object.keys(WEAPONS)].map((w) => `<option value="${w}">`).join(''); document.body.appendChild(dl); }
}
// the room's own lists: what stands behind it, and every piece by name
function roomLists() {
  const r = S.room, el = $('roomLists'); let h = '';
  if (r.kit) {
    h += `<div class="rl"><h3>Behind the room (parallax)</h3>${(r.par || []).map((p, i) => rowOf('par', i, p.k, `speed ${p.p}, foot ${p.y}`)).join('') || '<p class="muted small">none</p>'}<div class="btns"><button data-add="par">+ layer</button></div></div>`;
    h += `<div class="rl"><h3>Bands on the back wall</h3>${(r.bands || []).map((b, i) => rowOf('bands', i, b.k, `tiles ${b.x0}–${b.x1}, foot row ${b.y}`)).join('') || '<p class="muted small">none</p>'}<div class="btns"><button data-add="bands">+ band</button></div></div>`;
  }
  h += `<div class="rl"><h3>Pieces (${(r.props || []).length})</h3>${(r.props || []).map((p, i) => rowOf('props', i, p.ref, layerOf(p))).join('')}</div>`;
  h += `<div class="rl"><h3>Foes (${(r.spawns || []).length})</h3>${(r.spawns || []).map((s, i) => rowOf('spawns', i, s.kind, `tile ${Math.floor(s.x / 16)}, row ${Math.floor(s.y / 16)}`)).join('')}</div>`;
  h += `<div class="rl"><h3>Things (${(r.ents || []).length})</h3>${(r.ents || []).map((e, i) => rowOf('ents', i, e.type + (e.kind ? ':' + e.kind : e.item ? ':' + e.item : ''), `tile ${Math.floor(e.x / 16)}, row ${Math.floor(e.y / 16)}`)).join('')}</div>`;
  el.innerHTML = h;
  el.querySelectorAll('[data-list]').forEach((d) => d.addEventListener('click', () => { const o = r[d.dataset.list][+d.dataset.i]; S.sel = [{ list: d.dataset.list, o }]; if (d.dataset.list !== 'par' && d.dataset.list !== 'bands') { const b = boxOf(S.sel[0]); S.cx = b[0] + b[2] / 2 - viewW() / 2; S.cy = b[1] + b[3] / 2 - viewH() / 2; clampCam(); } inspector(); S.dirty = true; }));
  el.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => { const L = lib(r.theme), ks = Object.keys((L.groups || {}).parallax || {}); if (!ks.length) return; pushUndo();
    if (b.dataset.add === 'par') r.par.push({ k: ks[0], p: 0.1, y: 60 }); else r.bands.push({ k: ks[0], x0: Math.max(0, Math.floor(S.cx / 16)), x1: Math.min(r.w - 1, Math.floor((S.cx + viewW()) / 16)), y: r.h - 2 });
    S.sel = [{ list: b.dataset.add, o: r[b.dataset.add][r[b.dataset.add].length - 1] }]; changed(); }));
}
const rowOf = (list, i, a, b) => `<div class="it list-row" data-list="${list}" data-i="${i}"><span>${esc(a)}</span><small>${esc(b)}</small></div>`;
function roomInfo() {
  const r = S.room; if (!r) return; const w = WORK[r.id], E = EDITS[r.id];
  let h = `<p>${esc(r.name || '')} <span class="muted">${r.id}</span></p>`;
  h += w ? `<p>Edited here: ${Object.keys(w).filter((k) => k !== 'base').join(', ') || 'taken back to its code'}</p>` : '<p class="muted">Not edited here.</p>';
  if (E) h += `<p class="muted small">Has saved edits in src/roomedits.js${E.base && E.base !== r.codeFp ? ' — <span class="warn">its code has changed since they were made</span>' : ''}.</p>`;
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
  for (const p of r.props || []) { const m = metaOf(p.ref), s = { list: 'props', o: p }; if (!m) { if (lib(split(p.ref, r.theme)[0]).groups) add(`${p.ref} is not in its library`, s); continue; }
    const b = propBox(p), hang = p.at === 'top' || m.at === 'ceil';
    if (!hang && m.at === 'floor' && !standsOn(p.x, p.y) && !inWall(p.x, p.y + 8)) add(`${p.ref.split('/').pop()} stands on nothing`, s, p.x, p.y);
    if (hang) { const yb = b[1] + b[3]; for (let x = b[0] + 2; x < b[0] + b[2] - 2; x += 8) { const tx = Math.floor(x / TILE); let ty = Math.floor(yb / TILE); while (ty < r.h && r.at(tx, ty) === T.AIR) ty++;
      if (ty < r.h && ty * TILE - yb < HEAD && ty * TILE - yb >= 0 && r.at(tx, ty - 1) === T.AIR && ty * TILE - yb < HEAD) { add(`${p.ref.split('/').pop()} hangs at his head height (${ty * TILE - yb} px over the floor)`, s, x, yb); break; } } }
    if (layerOf(p) === 'front') for (const d of r.doors) if (b[0] < d.x + d.w && b[0] + b[2] > d.x && b[1] < d.y + d.h && b[1] + b[3] > d.y) { add(`${p.ref.split('/').pop()} (front) covers a doorway`, s, d.x + d.w / 2, d.y + d.h); break; } }
  const E = EDITS[r.id]; if (E && E.base && E.base !== r.codeFp) add('the room\'s code has changed since its saved edit was made: check it');
  S.warn = W; S.dirty = true;
  const el = $('warns'); if (!el) return;
  el.innerHTML = W.length ? W.map((w, i) => `<div class="it warn-row" data-w="${i}">⚠ ${esc(w.msg)}</div>`).join('') : '<p class="muted small">None.</p>';
  $('warnCount').textContent = W.length ? `(${W.length})` : '';
  el.querySelectorAll('[data-w]').forEach((d) => d.addEventListener('click', () => { const w = W[+d.dataset.w]; if (w.s) { S.sel = [w.s]; inspector(); } if (w.x !== undefined) { S.cx = w.x - viewW() / 2; S.cy = w.y - viewH() / 2; clampCam(); } S.dirty = true; }));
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
  const areas = areasOf(rooms, ROOMS); await Promise.all(areas.map((a) => lib(a).wait));
  const { errs, notes } = checkRooms(rooms, { ROOMS, KINDS, manifest: (a) => lib(a).groups && Object.keys(lib(a).groups).length ? lib(a).groups : null }, EDIT_KEYS);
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
  try { const d = JSON.parse(await f.text()); if (d.format !== FORMAT || typeof d.rooms !== 'object') throw new Error('not a room editor save');
    Object.assign(WORK, d.rooms); for (const id of Object.keys(d.rooms)) if (ROOMS[id] && ROOMS[id].built) { const r = ROOMS[id]; for (const k of EDIT_KEYS) if (r.codeBase[k] || d.rooms[id][k]) r[k] = clone(d.rooms[id][k] || r.codeBase[k] || []); }
    localStorage.setItem(STORE, JSON.stringify(WORK)); fillRooms(); openRoom(S.room.id); status(`opened ${Object.keys(d.rooms).length} room(s) from ${f.name}`);
  } catch (err) { status('could not open it: ' + err.message); }
};
$('bReset').onclick = () => { const r = S.room; if (!confirm(`Put ${r.id} back as its code builds it?${EDITS[r.id] ? ' (This also takes back the edits saved in src/roomedits.js when you next import.)' : ''}`)) return; pushUndo(); for (const k of EDIT_KEYS) if (r.codeBase[k] || r[k]) r[k] = clone(r.codeBase[k] || []); S.sel = []; changed(); };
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
$('sArea').onchange = fillGroups; $('sGroup').onchange = fillLib; $('qLib').oninput = fillLib; $('qFoe').oninput = fillFoes; $('cFoeArea').onchange = fillFoes;
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.tabs button').forEach((q) => q.classList.toggle('on', q === b));
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t.id === 'tab-' + b.dataset.tab));
  if (b.dataset.tab === 'foes') fillFoes(); if (b.dataset.tab === 'room') roomLists();
}));
window.addEventListener('resize', () => { resize(); clampCam(); });

status('loading the art…');
await loadArt();
need('gates'); need('zombie');
fillRooms(); resize();
const want = (location.hash.match(/room=([\w-]+)/) || [])[1] || new URLSearchParams(location.search).get('room') || 'cloister_0';
openRoom(want);
requestAnimationFrame(frame);
window.__roomedit = { S, ROOMS, WORK, openRoom, recompose, items, boxOf, pick, save: () => clone(WORK) };

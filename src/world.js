import { dropGloom } from './gloom.js';
import {alternate} from './bosses/selection.js';
import {fields as battlefields} from './bosses/battlefields.js';
import {scores as fieldSites} from './bosses/rites.js';
import { masonry, supports } from './craft.js';
import { prepared, skyline, furnish, overlaps, thresholds } from './landmarks.js';
// Rooms: collision queries, the camera, and the layered draw (sky and parallax, back wall, tiles, front).
import { furnitureFire } from './hearths.js';
import { ROOMS, TILE, T, flightAt, deckHead } from './rooms.js';
import { rng, hashStr } from './castle.js';
import { needFonts } from './heartfont.js';
import { ART, draw, need, needSky, keepSkies, wholeOf, needRoom, keepRooms, atlasMeta, isLazy, trimArt, askPic } from './assets.js';
import { G, clamp } from './state.js';
import { dropGlass } from './glassair.js';
import { sweepKit, composeKit, kitReady, kitPic, ledgeFrame, drawKitSky, doorArch, kitProps, propLights, propLayer, putProp, backdrop, handDressed, sref } from './areakit.js';
import { applyEdits } from './roomedits.js';
import { leafOf } from './doorkinds.js';
import { dropFlags, waveProps, waveDeco, putFeat, drawFlags, settle } from './flags.js';
import { drawMoon, roofline, moonShows } from './moon.js';
import { drawPlumes } from './plumes.js';
import { dropSheets } from './cityair.js';
import { dropNet } from './deepwater.js';
import { drawStarAir } from './starair.js';
import { drawBolt } from './storm.js';

export const tile = (px, py) => G.room.at(Math.floor(px / TILE), Math.floor(py / TILE));
export const solid = (px, py) => tile(px, py) === T.SOLID;
// the walking surface under x, searching from y0 down to y1. Platforms count only when asked for.
// Is a point in (or within m px of) the view; and whether a foe that lives in the room is held still because it is out of it:
// it wakes the moment it comes on screen and is held again once it is well off it (foes a fight brings in are never held).
export const onScreen = (x, y, m = 0) => x > G.cam.x - m && x < G.cam.x + G.ww + m && y > G.cam.y - m && y < G.cam.y + G.wh + m;
export function sleeping(e, hh) {
  if (e.boss || e.scen || (!e.slot && !e.placed)) return false;
  if (onScreen(e.x, e.y - hh, e.awake ? 220 : 6)) { e.awake = true; return false; }
  e.awake = false; return true;
}
// Stairs (flightAt in src/rooms.js): a bridge is simply walked; a ledge (a flight a way runs on under) is a platform he
// walks past and under, lands on from a jump and drops through (plats false leaves ledges out, as it does ledges of
// plank); a landing flight is walked onto from its foot (src/player.js). noOver leaves ledges and landings both out,
// and skip the one flight whose foot (flightFoot) it names. Under a ledge or a landing flight nothing is 'already inside'
// it, unless land asks for it (a jump coming down onto it): then within LAND_CATCH px of its tread. floorHit says what
// the last floorAt stood on: the tile, its kind, and the flight's kind ('bridge', 'ledge', 'landing').
export const floorHit = { tx: 0, ty: 0, t: T.AIR, k: null };
// A deck head (deckHead in src/rooms.js) is the floor it is flush in, walked straight across, for everyone but the one
// who is on that flight: riding is that walker's flight (flightFoot), set by the player before he asks (ride()); a foe
// asks with none. Dropping through (plats false) he falls past it onto the flight under the deck. floorHit.k is 'deck'.
let riding = null;
export const ride = (key) => { riding = key; };
const SLOPE = (t) => t === T.UP || t === T.DOWN;
const LAND_CATCH = 8;   // px: a jump onto a flight going uphill has the steps rise past his feet faster than he falls; they still catch him
export function floorAt(x, y0, y1, plats = true, noOver = false, skip = null, land = false) {
  const tx = Math.floor(x / TILE), lx = x - tx * TILE, r = G.room;
  for (let ty = Math.floor(y0 / TILE); ty <= Math.floor(y1 / TILE); ty++) {
    const t = r.at(tx, ty); let s = null, k = null;
    if (SLOPE(t) && deckHead(r, tx, ty) && flightFoot(tx, ty, t) !== riding) {   // the deck it is flush in, walked across
      if (!plats) continue; const s0 = ty * TILE;
      if (s0 >= y0 - 0.01 && s0 <= y1 + 0.01) { floorHit.tx = tx; floorHit.ty = ty; floorHit.t = t; floorHit.k = 'deck'; return s0; }
      continue;
    }
    if (SLOPE(t)) { k = flightAt(r, tx, ty); if (k === 'ledge' ? noOver || !plats : noOver && k === 'landing') continue; if (skip && flightFoot(tx, ty, t) === skip) continue; }
    if (t === T.SOLID) s = ty * TILE; else if (t === T.UP) s = ty * TILE + TILE - lx; else if (t === T.DOWN) s = ty * TILE + lx; else if (t === T.PLAT && plats) s = ty * TILE;
    const open = k === 'ledge' || k === 'landing', hit = s !== null && (s >= y0 - 0.01 && s <= y1 + 0.01 || t !== T.PLAT && s < y0 && ty * TILE + TILE > y0 && (!open || land && s >= y0 - LAND_CATCH));   // in the span, or already inside a block: its top
    if (hit) { floorHit.tx = tx; floorHit.ty = ty; floorHit.t = t; floorHit.k = k; return s; }
  }
  return null;
}
// a flight's foot, as a key for the room: walked down from one of its steps
export function flightFoot(tx, ty, t) { const d = t === T.UP ? 1 : -1; while (G.room.at(tx - d, ty + 1) === t) { tx -= d; ty++; } return G.roomId + ':' + tx + ',' + ty; }
// Stairs are walked as a smooth 45-degree ramp, but painted as two 8 px treads a tile (tools/art/tiles.mjs stairSet):
// how far to drop or lift a body drawn with its feet at (x, y) so they stand on the painted tread, -4..+4 px
// r.treads is where the treads are centred, mod 8: 4 for a room composed from a tileset, 0 for the baked hall and road
// (tools/art/env.mjs steps)
export function treadDy(x, y) {
  const r = G.room; if (!r || r.treads === undefined) return 0;
  const t = r.at(Math.floor(x / TILE), Math.floor((y - 0.5) / TILE)); if (t !== T.UP && t !== T.DOWN) return 0;
  const d = x - (r.treads + 8 * Math.round((x - r.treads) / 8));
  return t === T.UP ? d : -d;
}
// is a body (feet at x,y; half-width hw; height h) pressed into a wall? the lowest `step` px are left out so ramps work
export function wallAt(x, y, hw, h, step = 14) {
  for (let yy = y - h + 1; yy <= y - step; yy += 8) if (solid(x - hw, yy) || solid(x + hw, yy)) return true;
  return solid(x - hw, y - step) || solid(x + hw, y - step);
}

// a room he is about to be carried to (a warp, which takes its time): its tileset and props start loading now, so the
// ground isn't bare for a frame when he arrives
const needFoundry = (a) => { need('foundryair'); if (a.foundry.some(([k]) => k === 'whl')) need('foundrywheel'); };
export function prefetchRoom(id) { const t = ROOMS[id]; if (!t) return; if (t.gen) t.at(0, 0); needFonts([t]); if (wholeOf(id)) { needRoom(id); need('townair'); if (wholeOf(id).air?.works) { need('clockair'); if (wholeOf(id).air.great) need('clockgreat'); } if (wholeOf(id).air?.foundry) needFoundry(wholeOf(id).air); if (wholeOf(id).air?.flats) need('glassair'); if (wholeOf(id).air?.beasts) need('beastair'); if (wholeOf(id).air?.flora) need('leafair'); skiesOf(t).forEach(needSky); return; } if (!t.gen) return; if (t.kit) kitReady(t); need('deco_' + t.theme); if (isLazy('tiles_' + t.theme)) need('tiles_' + t.theme); for (const a of t.atl || []) need(a); skiesOf(t).forEach(needSky); }
// the far country's pictures a room of the Gallowswood is seen against (src/woods.js wsky, wfore)
const skiesOf = (r) => (r && r.wsky ? [r.wsky.night, ...r.wsky.L.map((l) => l.s), r.wfore && r.wfore.s, ...(r.wsky.also || [])].filter(Boolean) : ((r && r.far) || []).map((l) => l.s));

export function enterRoom(id) {
  sweepKit(); trimArt(); dropSheets(); if (ROOMS[id]?.area !== G.room?.area) dropNet(); if (!ROOMS[id]?.dark) dropGloom(); if (!wholeOf(id)?.air?.glass) dropGlass();   // what the rooms behind him were painted from is let go before this one's is asked for (docs/MEMORY.md)
  G.roomId = id; G.room = ROOMS[id]; if (G.room.gen) G.room.at(0, 0); else if (!G.room.codeBase) applyEdits(G.room);   // a room painted whole takes the room editor's changes (its things, foes, collision) the first time it is wanted
  G.rw = G.room.w * TILE; G.rh = G.room.h * TILE;
  G.graceT = G.tick + 18;   // a moment as he comes in before its foes move or touch him (src/foes.js updateFoes): nothing strikes him on the frame he arrives
  // the props of this room's area and of every area a door here leads to start loading now, so they are in when he walks in
  const by = new Set([id, ...G.room.doors.map((d) => d.to), ...(G.room.links || []).map((l) => l.to)]); keepRooms(by);   // the rooms painted whole: this one's pictures and its neighbours'
  for (const t of [G.room, ...G.room.doors.map((d) => ROOMS[d.to])]) if (t?.town || (t && (ART.rooms[t.id]?.air || wholeOf(t.id)))) { need('townair'); const a = ART.rooms[t.id]?.air; if (a?.works) { need('clockair'); if (a.great) need('clockgreat'); } if (a?.foundry) needFoundry(a); if (a?.flats) need('glassair'); if (a?.beasts) need('beastair'); if (a?.flora) need('leafair'); } else if (t && t.gen) { need('deco_' + t.theme); if (isLazy('tiles_' + t.theme)) need('tiles_' + t.theme); for (const a of t.atl || []) need(a); }   // woods: t.atl, the lazy atlases a stretch of the Gallowswood paints from   // a land's tileset may be lazy too (src/phobos.js)
  for (const d of G.room.doors) { const t = ROOMS[d.to]; if (t && t.gen) { t.at(0, 0); if (t.kit && !wholeOf(t.id)) kitReady(t); } }   // the pieces of the designed rooms next door start loading too
  needFonts([G.room, ...by].map((t) => (typeof t === 'string' ? ROOMS[t] : t)));
  keepSkies(new Set([G.room, ...G.room.doors.map((d) => ROOMS[d.to])].flatMap(skiesOf)));
  G.art = G.room.gen || wholeOf(id) ? paintRoom(G.room) : ART.rooms[id];
  if (!alternate) return;
  G.backcloth=null;
  const field=Object.keys(battlefields).find(k=>fieldSites[k][2]?.room===id);
  const key=G.room.noPlate?null:field||(G.room.kind==='boss'&&G.room.area);
  if(battlefields[key]){
    const site=fieldSites[key][2],cloth=G.backcloth={image:null,x:site?site.x0*TILE:0,y:site?site.y*TILE:G.rh-2*TILE};
    askPic('assets/battlefields/'+key+'.png',(im)=>{cloth.image=im},()=>{});
  }
}
// A room painted before its area's props had loaded is painted again once they have (main.js calls this every tick);
// it hands back the new flames to light.
// One still waiting is painted every second and a half with what has come, so one slow picture never keeps the rest dark.
const LATE = 90;
export function decoReady() {
  const a = G.art; if (!a || !(a.plateWait || a.kitWait || a.decoWait || a.roomWait || a.failed)) return null;
  const ready = a.failed ? false : a.roomWait ? needRoom(G.roomId) : a.plateWait ? prepared(G.room) : a.kitWait ? kitReady(G.room) : need(a.decoWait);
  if (!ready) { if (a.paintT === undefined) a.paintT = G.tick; if (G.tick - a.paintT < LATE) return null; }
  G.art = paintRoom(G.room); return G.art.lights.filter((l) => !a.lights.some((o) => o.x === l.x && o.y === l.y));   // core: only the flames that are new
}

// ---- rooms of the castle, painted when he walks in from the area's baked tileset (tools/art/tiles.mjs): the back wall
// and its furnishings on one layer, the masonry he stands on with its lit edges on the next, in strips no wider than
// 1024 px, on canvases that are handed back and used again so a phone never piles them up.
const pool = [], used = [], pats = {};
// A room painted, whatever happens: a canvas the browser has no memory for throws, and thrown out of a doorway it left him
// in the dark for good. Everything that can be let go is, it is painted again, and failing that the room is empty for a
// second and a half and tried once more (decoReady). The canvases the new room did not take are given back.
function paintRoom(r) {
  let art = null;
  for (let k = 0; k < 2 && !art; k++) try { art = composeRoom(r); } catch (e) { console.warn('room not painted: ' + r.id, e); while (used.length) pool.push(used.pop()); drain(); sweepKit(true); trimArt(); }
  drain(); return art || { w: r.w * TILE, h: r.h * TILE, layers: { back: [], tiles: [], front: [] }, img: { back: [], tiles: [], front: [] }, lights: [], gen: true, failed: true };
}
const drain = () => { while (pool.length) { const c = pool.pop(); c.width = c.height = 0; } };
// The browser dropped its canvases (short of graphics memory, or its graphics process fell over) and has given them back
// blank: what was painted once is painted again (src/main.js hears of it from the world's own canvas).
export function repaintAll() {
  for (const k of Object.keys(pats)) delete pats[k]; sweepKit(true); trimArt(true); dropFlags(); dropSheets(); dropNet(); dropGloom();
  if (G.room && (G.room.gen || wholeOf(G.room.id))) G.art = paintRoom(G.room);
}
const canvasFor = (w, h) => { const c = pool.pop() || document.createElement('canvas'); c.width = w; c.height = h; used.push(c); return c; };
function patternOf(atlas, name) {
  const key = atlas + ':' + name; if (pats[key]) return pats[key]; const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f) return null;
  const c = document.createElement('canvas'); c.width = f.w; c.height = f.h; c.getContext('2d').drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  return (pats[key] = c.getContext('2d').createPattern(c, 'repeat'));
}
// a room painted whole whose pictures are still on their way: its shape alone, its walks edged, so nobody stands on nothing
function silhouette(r, whole) {
  const out = { w: whole.w, h: whole.h, layers: { back: [], tiles: [], front: [] }, img: { back: [], tiles: [], front: [] }, lights: whole.lights, pools: whole.pools, roomWait: true };   // (pools: spawnRoom gives each candle its patch of light now, for when the pictures come)
  for (let sx = 0; sx < whole.w; sx += 1024) { const sw = Math.min(1024, whole.w - sx), c = canvasFor(sw, whole.h), t = c.getContext('2d'); t.clearRect(0, 0, sw, whole.h);
    for (let y = 0; y < r.h; y++) for (let x = sx / TILE; x < (sx + sw) / TILE; x++) { const g = r.g[y * r.w + x], X = x * TILE - sx, Y = y * TILE; if (g === T.AIR) continue;
      if (g === T.SOLID) { t.fillStyle = '#1a1730'; t.fillRect(X, Y, TILE, TILE); if (y && r.g[(y - 1) * r.w + x] !== T.SOLID) { t.fillStyle = '#6a7095'; t.fillRect(X, Y, TILE, 1); } }
      else if (g === T.PLAT) { t.fillStyle = '#6a7095'; t.fillRect(X, Y, TILE, 2); } else for (const k of [0, 8]) { t.fillStyle = '#6a7095'; t.fillRect(X + k, Y + ((g === T.UP) === !k ? 12 : 4), 8, 4); } }
    out.layers.back.push(null); out.layers.tiles.push('c'); out.img.tiles.push(c); }
  return out;
}
export const themeMeta = (th) => { const a = atlasMeta('tiles_' + th); return (a && a.meta) || a || {}; };
export function composeRoom(r) {
  while (used.length) pool.push(used.pop());
  const whole = wholeOf(r.id); if (whole) { r.treads = 4; return needRoom(r.id) ? whole : silhouette(r, whole); }   // painted whole at the bake
  if (r.kit) return settle(composeKit(r, canvasFor));   // a room laid out by hand from its area's library (src/areakit.js; settle: its flags' covers, src/flags.js)
  const W = r.w, H = r.h, pw = W * TILE, ph = H * TILE, at = 'tiles_' + r.theme, A = ART.atlases[at], save = G.save;
  const has = (n) => A && A.frames[n];
  const gate = (b) => b && save && save.abil[b];
  const locked = new Set(); for (const b of r.bars || []) if (b.kind === 'fake' && !gate(b.needs)) for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) locked.add(y * W + x);
  const broken = r.crack && save && save.broken && save.broken[r.id];
  const S = (x, y) => { if (x < 0 || x >= W || y < 0 || y >= H) return true; const i = y * W + x, m = r.bm[i]; if (m === 2) return locked.has(i); if (m === 1 || m === 3) return false; if (m === 4 && broken) return false; return r.g[i] === T.SOLID; };
  const Sx = (x, y) => S(x, y) || (x >= 0 && x < W && y >= 0 && y < H && (r.g[y * W + x] === T.UP || r.g[y * W + x] === T.DOWN));
  const out = { w: pw, h: ph, layers: { back: [], tiles: [], front: [] }, img: { back: [], tiles: [], front: [] }, lights: [], gen: true };
  if (!prepared(r)) out.plateWait = true;
  const kinds = (A && has('q0l') && themeMeta(r.theme).plats) || null;   // the area's other kinds of ledge (tools/art/plats.mjs)
  if (!A && isLazy(at) && !need(at)) { out.decoWait = at; return out; }   // a lazy tileset not in yet: painted again when it is
  // the area's own props (tools/art/deco/<theme>.mjs, a lazy atlas): placed once per room, painted when they are in
  const dk = 'deco_' + r.theme; let deco = decoList(r, S);
  if (deco.length && !need(dk)) { out.decoWait = dk; deco = []; }
  waveDeco(r, deco, dk, out);   // out of doors a flag among them waves (src/flags.js): d.bare, its picture without the cloth
  for (const d of deco) for (const [fx, fy] of d.flame || []) out.lights.push({ x: d.x + fx, y: d.y + fy - 8 });
  // core: set pieces from an atlas of their own (a boss's arena: { k, x, y, atlas, layer: back|front, flip, flame, tw, th }),
  // painted furthest back (or on the front layer) once that atlas is in; until then the room waits for it as for its props
  let own = (r.feats || []).filter((f) => f.atlas && atlasMeta(f.atlas));
  for (const f of own) if (!need(f.atlas)) out.decoWait = out.decoWait || f.atlas;
  own = own.filter((f) => ART.atlases[f.atlas] && ART.atlases[f.atlas].frames[f.k]);
  for (const f of own) for (const [fx, fy] of f.flame || []) out.lights.push({ x: f.x + (f.flip ? -fx : fx), y: f.y + fy - 8 });
  // pieces of an area library the room editor has set in this room (src/roomedits.js, src/areakit.js): painted once they are in
  let kp = []; if (r.props?.length || r.gallery || (r.pl && Object.values(r.pl).some((k) => k[0] !== '#')) || handDressed(r)) { if (!kitReady(r)) out.kitWait = true; kp = kitProps(r); propLights(kp, out); waveProps(r, kp, out); }
  const ownIn = (f, sx, sw) => { const fr = ART.atlases[f.atlas].frames[f.k], x0 = f.flip ? f.x - (fr.w - fr.ox) : f.x - fr.ox; return x0 + fr.w >= sx && x0 <= sx + sw; };
  // woods: which variant of a lip or a bough's middle each column takes, row by row: hashed (no order the eye can
  // follow, and a ledge over another not its copy), and never the same as the column before it
  const seqs = {}, vAt = (x, y, salt, N) => { const key = y * 8 + salt; let q = seqs[key];
    if (!q) { q = seqs[key] = new Int8Array(W); for (let i = 0; i < W; i++) { let v = mixX(i + y * 4099, salt) % N; if (i && N > 1 && v === q[i - 1]) v = (v + 1 + (mixX(i + y * 4099, salt + 5) % (N - 1))) % N; q[i] = v; } }
    return q[x]; };
  // woods: the bodies of earth, numbered by their first cell (see offAt below)
  let bodies = null; if (r.lipN) { bodies = new Int32Array(W * H).fill(-1); for (let i = 0; i < W * H; i++) { if (bodies[i] >= 0 || !Sx(i % W, (i / W) | 0)) continue; const st = [i]; bodies[i] = i;
    while (st.length) { const j = st.pop(), x = j % W, y = (j / W) | 0; for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) { if (a < 0 || a >= W || b < 0 || b >= H) continue; const n = b * W + a; if (bodies[n] < 0 && Sx(a, b)) { bodies[n] = i; st.push(n); } } } } }
  for (let sx = 0; sx < pw; sx += 1024) {
    const sw = Math.min(1024, pw - sx), bc = canvasFor(sw, ph), tc = canvasFor(sw, ph), b = bc.getContext('2d'), t = tc.getContext('2d');
    b.imageSmoothingEnabled = t.imageSmoothingEnabled = false;
    // the back wall
    if (r.backF !== 'none') { const bp = patternOf(at, r.backF || 'back'); b.fillStyle = bp || '#1a1730'; b.fillRect(0, 0, sw, ph); }   // a room may take another back wall of its tileset (indoors in a land of streets), or none (the room editor's: the layers behind show)
    furnish(b, r, sx);
    if (handDressed(r)) backdrop(b, r, sx, sw, out);   // the back wall's regions and bands the room editor has set in it (src/areakit.js)
    for (const f of own) if (f.layer !== 'front' && f.layer !== 'over' && f.layer !== 'near' && ownIn(f, sx, sw)) putFeat(b, r, out, f.atlas, f.k, f.x, f.y, !!f.flip, sx);   // core: an arena's set pieces (a pennant in the wood waves: src/flags.js)
    // columns and furnishings, only where they stand clear of the masonry
    const clear = (x0, y0, x1, y1) => { for (let y = Math.floor(y0 / TILE); y <= Math.floor((y1 - 1) / TILE); y++) for (let x = Math.floor(x0 / TILE); x <= Math.floor((x1 - 1) / TILE); x++) if (S(x, y)) return false; return true; };
    const taken = [];
    for (const f of r.feats || []) {
      if (f.k === 'col') { if (!has('col') || !clear(f.x - 16, f.y0, f.x + 16, f.y1)) continue; if (f.x + 16 < sx || f.x - 16 > sx + sw) continue;
        const x = f.x - 16 - sx; for (let y = f.y0 + 16; y < f.y1 - 16; y += 16) draw(b, at, 'col', x, y); draw(b, at, 'colTop', x, f.y0); draw(b, at, 'colBase', x, f.y1 - 16); taken.push([f.x - 18, f.x + 18, f.y1]); (out.shown ||= new Set()).add(f); continue; }
      if (/^(feat|hang)/.test(f.k) && overlaps(r,f.x,f.y)) continue;
      if (f.atlas) continue;   // woods: a set piece from an atlas of its own is painted with `own`, above
      const fr = has(f.k); if (!fr) continue;
      const x0 = f.flip ? f.x - (fr.w - fr.ox) : f.x - fr.ox, x1 = x0 + fr.w; if (!clear(x0, f.y - fr.oy, x1, f.y) || taken.some(([a, c, y]) => y === f.y && a < x1 && c > x0)) continue;
      // Register only accepted furnishings, once even across a strip boundary.
      if (f.x >= sx && f.x < sx + sw) {
        const fire = furnitureFire(r.theme, f, fr);
        if (fire) (out.hearths ||= []).push(fire);
      }
      taken.push([x0, x1, f.y]); (out.shown ||= new Set()).add(f); if (x1 >= sx && x0 <= sx + sw) putFeat(b, r, out, at, f.k, f.x, f.y, !!f.flip, sx);   // (out.shown: the furnishings painted, for the room editor; its banners out of doors wave: src/flags.js)
    }
    // the area's props on the back wall and the floor (src/world.js placeDeco), over the furnishings and under the masonry
    for (const d of deco) if (d.layer !== 'front' && d.x + d.w >= sx && d.x - d.w <= sx + sw) { if (d.put) d.put(out.hearths ? t : b, sx); else draw(out.hearths ? t : b, dk, d.k, d.x - sx, d.y, !!d.flip); }
    for (const p of kp) if (propLayer(p) === 'back') putProp(out.hearths ? t : b, p, sx);
    if (deco.some((d) => d.layer === 'front' && d.x + d.w >= sx && d.x - d.w <= sx + sw) || own.some((o) => o.layer === 'front' && ownIn(o, sx, sw)) || kp.some((p) => propLayer(p) === 'front')) {
      const fc = canvasFor(sw, ph), f = fc.getContext('2d'); f.imageSmoothingEnabled = false; f.clearRect(0, 0, sw, ph);
      for (const d of deco) if (d.layer === 'front' && d.x + d.w >= sx && d.x - d.w <= sx + sw) { if (d.put) d.put(f, sx); else draw(f, dk, d.k, d.x - sx, d.y, !!d.flip); }
      for (const o of own) if (o.layer === 'front' && ownIn(o, sx, sw)) draw(f, o.atlas, o.k, o.x - sx, o.y, !!o.flip);   // core
      for (const p of kp) if (propLayer(p) === 'front') putProp(f, p, sx);
      out.img.front[out.layers.back.length] = fc; out.layers.front[out.layers.back.length] = 'c';
    }
    // the masonry: the fill texture over every solid cell, then its exposed edges and corners
    // woods: a stretch of the wood has its own lip, slopes and boughs (frames named with the room's suffix r.edgeF, the lip in r.lipN variants)
    const V = (n) => (r.edgeF && has(n + r.edgeF) ? n + r.edgeF : n), lipK = (x, y) => { const k = V('eN'), v = r.lipN ? k + vAt(x, y, 1, r.lipN) : k; return has(v) ? v : k; };
    const tp = patternOf(at, r.fillF || 'fill'); t.fillStyle = tp || '#45486e';   // a room may take another earth of its tileset (src/woods.js)
    // woods: each body of earth (cells joined edge to edge, slopes with them) takes the fill at its own offset, so a
    // burrow's floor is not its roof again and a block of earth not the ground under it; within a body it is whole
    const sod = r.lipN && has('turf_' + (r.edgeF || 'h'));
    let curOff = -1; const offAt = (x, y) => { if (!bodies || !tp || !tp.setTransform) return; const b = bodies[y * W + x]; if (b === curOff || b < 0) return; curOff = b; tp.setTransform(new DOMMatrix([1, 0, 0, 1, mixX(b, 3) % 512, mixX(b, 4) % 128])); t.fillStyle = tp; };
    const cx0 = Math.floor(sx / TILE), cx1 = Math.min(W - 1, Math.floor((sx + sw - 1) / TILE)), late = [];   // late: woods slopes, laid once every cell's earth is down (their band runs on into the cell under the foot)
    for (let y = 0; y < H; y++) for (let x = cx0; x <= cx1; x++) {
      const g = r.g[y * W + x], X = x * TILE - sx, Y = y * TILE;
      offAt(x, y);
      if (r.bm[y * W + x] === 4 && !broken) { if (has('crack')) draw(t, at, 'crack', X, Y); else t.fillRect(X, Y, TILE, TILE); continue; }
      if (S(x, y)) {
        t.fillRect(X, Y, TILE, TILE); if (sod) continue;   // (the wood: its edges are laid over the whole of its earth, below)
        const n = !Sx(x, y - 1), s = !Sx(x, y + 1), w = !Sx(x - 1, y), e = !Sx(x + 1, y);
        if (n) draw(t, at, lipK(x, y), X, Y); if (s) draw(t, at, 'eS', X, Y); if (w) draw(t, at, 'eW', X, Y); if (e) draw(t, at, 'eE', X, Y);
        if (n && w) draw(t, at, V('cNW'), X, Y); if (n && e) draw(t, at, V('cNE'), X, Y); if (s && w) draw(t, at, 'cSW', X, Y); if (s && e) draw(t, at, 'cSE', X, Y);
        if (r.earth && (n || !Sx(x, y - 2)) && r.earth.some(([a0, a1]) => x >= a0 && x <= a1) && has('ea0')) draw(t, at, (n ? 'eaN' : 'ea') + (x & 3), X, Y);   // bare earth, where the dead come up (src/phobos.js)
      } else if (g === T.PLAT && !r.bm[y * W + x]) {
        if (r.limbs && r.limbs.has(y * W + x) && !r.pl?.[x + ',' + y]) continue;   // woods: a limb painted whole stands here (src/woods.js)
        // A hand-set gallery in a grown room uses the same six frames as
        // a kit room. Draw one tile at a time across the strip boundary.
        const ledge = r.gallery?.[y * W + x] || ownLedge(r, x, y);   // (or a ledge given a library's kind in the room editor: r.pl)
        if (ledge) {
          const sheet = kitPic(sref('plats', ledge.kind), r.theme);   // ('area:key': another area's)
          if (sheet) {
            const i = x - ledge.left, n = ledge.right - ledge.left + 1;
            const frame = ledgeFrame(i, n);
            t.drawImage(sheet, frame * TILE, 0, TILE, sheet.height, X, Y, TILE, sheet.height);
            continue;
          }
        }
        const l = r.at(x - 1, y) === T.PLAT, rr = r.at(x + 1, y) === T.PLAT, q = platKind(r, x, y, kinds);
        if (q) { const n = q.x1 - q.x0 + 1, i = x - q.x0, k = 'q' + q.k;
          draw(t, at, k + (n === 1 ? 's' : i === 0 ? 'l' : i === n - 1 ? 'r' : n % 2 && i === (n - 1) / 2 ? 'c' : i % 2 ? 'm' : 'a'), X, Y);
          if (q.chain && (i === 0 || i === n - 1)) for (const cx of n === 1 ? [2, 10] : [i ? 10 : 2]) for (let yy = y - 1; yy >= q.chain; yy--) draw(t, at, 'qchain', X + cx, yy * TILE); }
        else if (has('pm')) { let pk = V(l && rr ? 'pm' : l ? 'pr' : rr ? 'pl' : 'p1'); if (l && rr) { const v = vAt(x, y, 2, 3); if (v && has(pk + v)) pk += v; } draw(t, at, pk, X, Y); } else { t.fillStyle = '#8f98b5'; t.fillRect(X, Y, TILE, 3); t.fillStyle = tp || '#45486e'; }   // a bough's middle in up to three variants (pm, pm1, pm2: the woods)
      } else if (g === T.UP || g === T.DOWN) {
        if (r.lipN) for (let i = 0; i < TILE; i++) { const h = g === T.UP ? i + 1 : TILE - i; t.fillRect(X + i, Y + TILE - h, 1, h); } if (sod) continue;   // woods: the room's own earth under a slope, in steps, so it runs on into the ground beside it; the slope is only its lip
        if (has('up')) { if (!r.lipN) r.treads = 4; if (r.lipN) late.push([V(g === T.UP ? 'up' : 'dn'), X, Y, !S(x, y + 1)]); else draw(t, at, V(g === T.UP ? 'up' : 'dn'), X, Y); } else if (!r.lipN) for (let i = 0; i < TILE; i++) { const h = g === T.UP ? i + 1 : TILE - i; t.fillRect(X + i, Y + TILE - h, 1, h); }
      }
    }
    if (sod) verge(t, r, sx, cx0, cx1, at, has, sod, bodies, S, Sx);
    if (tp && tp.setTransform && bodies) tp.setTransform(new DOMMatrix());   // (the pattern is shared: leave it as found)
    for (const [k, X, Y, open] of late) { if (open) { t.save(); t.beginPath(); t.rect(X, Y - 8, TILE, TILE + 8); t.clip(); } draw(t, at, k, X, Y); if (open) t.restore(); }   // (nothing under it: kept to its own cell)
    supports(b,r,sx);
    masonry(t,r,sx);
    // what a room lays over its ground once the tiles are down (src/woods.js: tufts, roots, stones, leaves along the boughs)
    for (const o of r.over || []) { const f = has(o.k); if (f && o.x + f.w >= sx && o.x - f.w <= sx + sw) draw(t, at, o.k, o.x - sx, o.y, !!o.flip); }   // woods: a piece may be mirrored (a bank's roots face the way the bank does)
    for (const f of own) if (f.layer === 'over' && ownIn(f, sx, sw)) draw(t, f.atlas, f.k, f.x - sx, f.y, !!f.flip);   // woods: set pieces that stand in front of the ground's lip
    for (const p of kp) if (propLayer(p) === 'mid') putProp(t, p, sx);   // a piece on the masonry, in front of it
    // doorways: an arch over each, at the inner face of its wall
    for (const d of r.doors) doorArch(t, at, r, d, sx);
    out.layers.back.push('c'); out.layers.tiles.push('c'); out.img.back.push(bc); out.img.tiles.push(tc);
  }
  return settle(out);   // (what was painted over its waving flags: src/flags.js)
}
// The edges of the wood's earth (tools/art/woods_soil.mjs): long strips that join their own ends, laid by the column from the
// room's own origin, so no tile shows. First the roofs of its hollows, then what grows along its top (sheared down its
// slopes a column at a time), its cut sides, and the sod rolled over each corner.
function verge(t, r, sx, cx0, cx1, at, has, sod, bodies, S, Sx) {
  const W = r.w, H = r.h, img = ART.atlases[at].img, s = r.edgeF || 'h', k = '_' + ({ fill1: 1, fill2: 2, fillrock: 'rock', fillchar: 'char' }[r.fillF] ?? (r.edgeF ? 0 : 1)), G = sod.oy, LW = sod.w, deep = sod.h - G;
  const roof = has('roof' + k), E = has('cutE' + k), Wf = has('cutW' + k), bE = has('browE_' + s), bW = has('browW_' + s), nE = has('nookE_' + s), nW = has('nookW_' + s), off = (x, y) => (bodies ? (mixX(bodies[y * W + x], 5) % (LW / TILE)) * TILE : 0), g = (x, y) => (r.bm[y * W + x] ? -1 : r.g[y * W + x]);
  const solid = (x, y) => S(x, y) && r.bm[y * W + x] !== 4, under = (x, y) => { let n = 0; while (n < 4 && y + n < H && Sx(x, y + n)) n++; return n * TILE; }, a = Math.max(0, cx0 - 1), b = Math.min(W - 1, cx1 + 1);
  if (roof) for (let y = 0; y < H - 1; y++) for (let x = a; x <= b; x++) if (solid(x, y) && !Sx(x, y + 1)) t.drawImage(img, roof.x + (x * TILE + off(x, y)) % LW, roof.y, TILE, roof.h, x * TILE - sx, (y + 1) * TILE - roof.oy, TILE, roof.h);
  for (let y = 0; y < H; y++) for (let x = a; x <= b; x++) { const X = x * TILE - sx, Y = y * TILE, c = g(x, y);
    if (solid(x, y) && y > 0 && !Sx(x, y - 1)) t.drawImage(img, sod.x + (x * TILE + off(x, y)) % LW, sod.y, TILE, G + Math.min(deep, under(x, y)), X, Y - G, TILE, G + Math.min(deep, under(x, y)));
    else if (c === T.UP || c === T.DOWN) { const m = under(x, y + 1); for (let i = 0; i < TILE; i++) { const d = c === T.UP ? TILE - 1 - i : i, h = G + Math.min(deep, m + TILE - d); t.drawImage(img, sod.x + (x * TILE + off(x, y) + i) % LW, sod.y, 1, h, X + i, Y + d - G, 1, h); } } }
  for (let y = 0; y < H; y++) for (let x = a; x <= b; x++) { if (!solid(x, y)) continue; const X = x * TILE - sx, Y = y * TILE, e = x < W - 1 && !Sx(x + 1, y), w = x > 0 && !Sx(x - 1, y); if (!e && !w) continue;
    if (e && E) t.drawImage(img, E.x, E.y + (Y + (mixX(x, 9) & 15) * TILE) % E.h, E.w, TILE, X + TILE - E.ox, Y, E.w, TILE);
    if (w && Wf) t.drawImage(img, Wf.x, Wf.y + (Y + (mixX(x, 11) & 15) * TILE) % Wf.h, Wf.w, TILE, X - Wf.ox, Y, Wf.w, TILE); }
  for (let y = 1; y < H; y++) for (let x = a; x <= b; x++) { if (!solid(x, y) || Sx(x, y - 1)) continue; if (x < W - 1 && !Sx(x + 1, y) && bE) draw(t, at, 'browE_' + s, (x + 1) * TILE - sx, y * TILE); if (x > 0 && !Sx(x - 1, y) && bW) draw(t, at, 'browW_' + s, x * TILE - sx, y * TILE);
    if (nE && x < W - 1 && solid(x + 1, y - 1)) draw(t, at, 'nookE_' + s, (x + 1) * TILE - sx, y * TILE); if (nW && x > 0 && solid(x - 1, y - 1)) draw(t, at, 'nookW_' + s, x * TILE - sx, y * TILE); }   // (the turf climbs the foot of a bank)
}
// a column's own number for picking among a tile's variants (a lip, a bough's middle): an integer hash, so the variants
// fall in no order the eye can follow; salt keeps two choices at one column apart
function mixX(x, salt) { let h = Math.imul(x + salt * 7919, 374761393); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; }
// Which kind of ledge a run of T.PLAT is painted as (tools/art/plats.mjs; the same every visit): one of the area's kinds
// that has the air it needs under it, or none (the tileset's plain ledge) for a run built into the masonry at an end,
// a trapdoor, a ledge someone may break, or one in five of the rest (the kinds are taken in turn down a room, so a shaft shows them all). A kind on chains needs a vault straight over both
// its ends, no more than twelve rows up. Hands back { k, x0, x1, chain: the row its chains run up to }.
function platKind(r, x, y, kinds) {
  if (!kinds) return null; const W = r.w, H = r.h, g = (a, b) => (a < 0 || a >= W || b < 0 || b >= H ? T.SOLID : r.g[b * W + a]);
  let x0 = x, x1 = x; while (g(x0 - 1, y) === T.PLAT) x0--; while (g(x1 + 1, y) === T.PLAT) x1++;
  const memo = r.platK || (r.platK = {}), key = x0 + ',' + y; if (key in memo) return memo[key];
  let pick = null; const own = r.pl && r.pl[key];   // a kind chosen in the room editor: '#plain', or '#q<i>' (the area's kind i)
  if (own === '#plain') return (memo[key] = null);
  if (own && /^#q\d+$/.test(own) && kinds[+own.slice(2)]) { const i = +own.slice(2), k = kinds[i];
    const up = (c) => { for (let yy = y - 1; yy >= Math.max(0, y - 12); yy--) { const t = g(c, yy); if (t === T.SOLID) return yy + 1; if (t !== T.AIR) return -1; } return -1; };
    const top = up(x0) >= 0 && up(x0) === up(x1) ? up(x0) : -1;
    return (memo[key] = { k: i, x0, x1, chain: k.chain && top >= 0 && top < y ? top : 0 }); }
  if (g(x0 - 1, y) === T.AIR && g(x1 + 1, y) === T.AIR) {
    let free = 0; for (let d = 1; d <= 2; d++) { let ok = true; for (let i = x0; i <= x1; i++) if (g(i, y + d) !== T.AIR || r.bm[y * W + i]) ok = false; if (!ok) break; free = d; }
    const up = (i) => { for (let yy = y - 1; yy >= Math.max(0, y - 12); yy--) { const c = g(i, yy); if (c === T.SOLID) return yy + 1; if (c !== T.AIR) return -1; } return -1; };
    const top = up(x0) >= 0 && up(x0) === up(x1) ? up(x0) : -1, R = rng(hashStr(r.id + ':plat:' + key));
    const fit = kinds.map((k, i) => ({ ...k, k: i })).filter((k) => k.deep <= free && (!k.chain || (top >= 0 && top < y)));
    if (fit.length && R() > 0.2) { const k = fit[(hashStr(r.id + ':plats') + (r.platN = (r.platN || 0) + 1)) % fit.length]; pick = { k: k.k, x0, x1, chain: k.chain ? top : 0 }; }
  }
  return (memo[key] = pick);
}
// a run of ledge in a grown room given one of the libraries' ledges in the room editor (r.pl, keyed by the run's first tile):
// painted as a hand-set gallery is ({ kind, left, right }), or null
function ownLedge(r, x, y) {
  if (!r.pl) return null; const W = r.w; let x0 = x, x1 = x; while (x0 > 0 && r.g[y * W + x0 - 1] === T.PLAT) x0--;
  const k = r.pl[x0 + ',' + y]; if (!k || k[0] === '#') return null;
  while (x1 < W - 1 && r.g[y * W + x1 + 1] === T.PLAT) x1++;
  return { kind: k, left: x0, right: x1 };
}
// The cells a grown room's painter takes as masonry: a false wall stands till he can see through it, a barrier's other cells
// and a broken crack are open (composeRoom's own S; the room editor asks for it to place the seed's props as the game does)
export function solidOf(r) {
  const W = r.w, H = r.h, save = G.save, gate = (b) => b && save && save.abil && save.abil[b];
  const locked = new Set(); for (const b of r.bars || []) if (b.kind === 'fake' && !gate(b.needs)) for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) locked.add(y * W + x);
  const broken = r.crack && save && save.broken && save.broken[r.id];
  return (x, y) => { if (x < 0 || x >= W || y < 0 || y >= H) return true; const i = y * W + x, m = r.bm && r.bm[i]; if (m === 2) return locked.has(i); if (m === 1 || m === 3) return false; if (m === 4 && broken) return false; return r.g[i] === T.SOLID; };
}
// The area's own props as a grown room shows them: set by hand in the room editor (r.decoSet: src/roomedits.js), or stood
// by the seed (placeDeco below) less those that would sit on the landmark plate's murals or that the room clears for a set
// piece of its own. Each with its layer, its width and its flames.
export function decoList(r, S = solidOf(r)) {
  const dm = atlasMeta('deco_' + r.theme);
  if (r.decoSet) return dm && dm.frames ? (r.deco || []).filter((d) => dm.frames[d.k]).map((d) => decoItem(d, dm)) : [];
  if (r.grandStair || !dm || !dm.props) return [];
  let deco = placeDeco(r, dm, S).filter(d=>d.flame?.length || !overlaps(r,d.x,d.y));
  // Clear the fixtures hidden behind hand-set scenery before registering their lights.
  if (r.decoClear) deco = deco.filter(d => !r.decoClear(d.x / TILE, d.y / TILE, d.k));
  // Group the furnace lamps over solid masonry, away from the gear window.
  if(r.longStair&&r.id==='foundry_6k')deco=deco.map(d=>
    d.k==='wallLamp'&&d.y>640&&d.x===296 ? {...d,x:456}:d);
  return deco;
}
const decoItem = (d, dm) => { const P = (dm.props || []).find((p) => p.k === d.k) || {}, fl = d.flame || P.flame; return { ...d, layer: d.layer || P.layer || 'back', w: dm.frames[d.k].w, flame: fl && d.flip ? fl.map(([x, y]) => [-x, y]) : fl }; };
// Where an area's props stand in a room: the same places every visit (seeded by the room's id). Each prop says where it
// goes (at): 'floor' stands on solid ground; 'wall' hangs on the back wall, its foot two to six rows over a floor;
// 'ceil' hangs from a vault or a ledge's underside, and only where its foot stays six rows (96 px) over the floor
// below it, so nothing hangs at head height; layer 'front' is drawn over everyone (keep those low, or at the ends).
// None stands in a doorway, a liquid, a gate, on a ledge, over a candle, chest or stone, or over another prop.
// meta.density = { floor, wall, ceil, front }: tries per map cell (defaults 4, 3, 2, 1). A prop's `where` ('in', 'out',
// 'any') keeps it indoors or in the open air of a room marked `outdoor` (a street of Phobos).
function placeDeco(r, dm, S) {
  if (r.deco) return r.deco;
  const W = r.w, H = r.h, R = rng(hashStr(r.id + ':deco')), out = [], busy = new Uint8Array(W * H);
  const where = r.outdoor ? 'out' : 'in', fr = dm.frames, props = dm.props.filter((p) => fr[p.k] && (!p.where || p.where === 'any' || p.where === where)), den = { floor: 4, wall: 3, ceil: 2, front: 1, ...(dm.density || {}) };
  const take = (x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y <= Math.min(H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) busy[y * W + x] = 1; };
  const open = (x, y) => x >= 0 && x < W && y >= 0 && y < H && r.g[y * W + x] === T.AIR && !r.bm[y * W + x] && !busy[y * W + x];
  const ground = (x, y) => x >= 0 && x < W && y >= 0 && y < H && r.g[y * W + x] === T.SOLID && S(x, y);
  for (const d of r.doors) { take(Math.floor(d.x / TILE) - 3, Math.floor(d.y / TILE) - 2, Math.floor((d.x + d.w) / TILE) + 3, Math.floor((d.y + d.h) / TILE));
    const l = leafOf(r, d); if (l) take(Math.floor((l.hinge + (l.dir > 0 ? -4 : -l.D - 20)) / TILE), Math.floor(d.y / TILE) - 2, Math.floor((l.hinge + (l.dir > 0 ? l.D + 20 : 4)) / TILE), Math.floor((d.y + d.h) / TILE)); }   // and where its door stands and swings (a shaft's doors hang at its inner walls)
  for (const q of r.liquids || []) take(q.x0 - 1, q.y0 - 6, q.x1 + 1, q.y1);
  for (const g of r.rings || []) take(Math.floor(g.x / TILE) - 2, Math.floor(g.y / TILE) - 2, Math.floor(g.x / TILE) + 2, Math.floor(g.y / TILE) + 2);
  for (const e of r.ents) { const x = Math.floor(e.x / TILE), y = Math.floor(e.y / TILE), c = e.type === 'candle' ? 1 : 2; take(x - c, y - 4, x + c, y); }   // a candle stand is narrow
  const tf = (ART.atlases['tiles_' + r.theme] || {}).frames || {};   // a furnishing keeps the room its own frame needs, and a tile round it
  for (const f of r.feats || []) { const x = Math.floor(f.x / TILE), y = Math.floor(f.y / TILE), q = tf[f.k];
    if (f.k === 'col') take(x - 2, Math.floor(f.y0 / TILE), x + 1, Math.floor(f.y1 / TILE));
    else if (f.tw) take(x - (f.tw >> 1), y - f.th, x + (f.tw >> 1), y);   // core: tw / th, an arena set piece's size in tiles
    else if (q) take(Math.floor((f.x - q.ox) / TILE) - 1, y - Math.ceil(q.oy / TILE), Math.floor((f.x - q.ox + q.w - 1) / TILE) + 1, y);
    else take(x - 3, y - 5, x + 3, y); }
  const pick = (at) => { const l = props.filter((p) => (at === 'front' ? p.layer === 'front' : p.layer !== 'front' && (p.at || 'floor') === at)); let v = R() * l.reduce((s, p) => s + (p.weight ?? 1), 0); for (const p of l) if ((v -= p.weight ?? 1) < 0) return p; return l[0]; };
  // the floors in a column; a wall prop may hang over a floor prop or a candle (its own box is still kept clear)
  const floorsIn = (x, y0, y1, wall) => { const o = []; for (let y = Math.max(1, y0); y <= Math.min(H - 1, y1); y++) if (ground(x, y) && (wall ? r.g[(y - 1) * W + x] === T.AIR && !r.bm[(y - 1) * W + x] : open(x, y - 1))) o.push(y); return o; };
  const cellsX = Math.max(1, Math.round(W / 40)), cellsY = Math.max(1, Math.round(H / 25)), cw = W / cellsX, ch = H / cellsY;
  for (let j = 0; j < cellsY; j++) for (let i = 0; i < cellsX; i++) for (const at of ['floor', 'wall', 'ceil', 'front']) for (let t = 0; t < den[at]; t++) {
    const p = pick(at); if (!p) continue;
    const f = fr[p.k], tw = Math.ceil(f.w / TILE), th = Math.ceil(f.h / TILE), x0 = Math.floor(i * cw + 1 + R() * (cw - tw - 2)), x1 = x0 + tw - 1;
    if (x0 < 1 || x1 > W - 2) continue;
    const ys = floorsIn(x0, Math.floor(j * ch), Math.floor((j + 1) * ch), p.at === 'wall').filter((y) => { for (let x = x0; x <= x1; x++) if (!ground(x, y)) return false; return true; });
    let top = -1, foot = -1;   // the prop's box in rows, and the row its anchor sits on
    if (p.at === 'ceil') {
      for (let y = Math.floor(j * ch) + 1; y < (j + 1) * ch; y++) { let ok = true; for (let x = x0; x <= x1; x++) if (!(S(x, y - 1) && r.g[(y - 1) * W + x] === T.SOLID) || !open(x, y)) ok = false; if (ok) { top = y; break; } }
      if (top < 0) continue; foot = top;
      let ok = true; for (let x = x0; x <= x1; x++) { for (let y = top; y < top + th; y++) if (!open(x, y)) ok = false; for (let y = top + th; y < top + th + 6; y++) if (y >= H || r.g[y * W + x] !== T.AIR) ok = false; }
      if (!ok) continue; take(x0 - 1, top, x1 + 1, top + th);
    } else {
      if (!ys.length) continue; const fy = ys[Math.floor(R() * ys.length)], lift = p.at === 'wall' ? (p.lift ? p.lift[0] + Math.floor(R() * (p.lift[1] - p.lift[0] + 1)) : 2 + Math.floor(R() * 5)) : 0; foot = fy - lift; top = foot - th;
      let ok = top >= 1; for (let x = x0; x <= x1 && ok; x++) for (let y = top; y < foot; y++) if (!open(x, y)) { ok = false; break; }
      if (!ok) continue; take(x0 - 1, top, x1 + 1, foot - 1);
    }
    out.push({ k: p.k, layer: p.layer || 'back', x: Math.round((x0 + tw / 2) * TILE), y: foot * TILE, w: f.w, flame: p.flame });
  }
  return (r.deco = out);
}
// clear part of a room's painted masonry (a cracked floor broken by a plunge)
export function eraseTiles(x0, y0, x1, y1) { const a = G.art; if (!a || !a.gen) return; for (let i = 0; i < a.img.tiles.length; i++) { const c = a.img.tiles[i].getContext('2d'); c.clearRect(x0 * TILE - i * 1024, y0 * TILE, (x1 - x0 + 1) * TILE, (y1 - y0 + 1) * TILE); } }
const LOOK_DEAD = 20, PEEK = 56, PEEK_AFTER = 24;
export function camera(snap = false) {
  // The view leads him by 26 px the way he faces, but a turn does not swing it at once: it stays looking the old way
  // until he has gone 20 px the new one (so trading places with a foe, or a backdash and a cut, never whips the screen).
  const p = G.player, b = G.boss, c = G.cam;
  if (snap || c.dir === undefined) { c.dir = p.face; c.turnX = null; c.peek = 0; }
  if (p.face === c.dir) c.turnX = null; else { if (c.turnX === null) c.turnX = p.x; if ((p.x - c.turnX) * p.face >= LOOK_DEAD) { c.dir = p.face; c.turnX = null; } }
  const at = p.sight;   // (at an engine's crank the view looks where he lays it, and goes after the bolt: src/engines.js)
  const tx = clamp(p.x + (at ? at[0] : c.dir * 26) - G.ww / 2, 0, Math.max(0, G.rw - G.ww));
  // held on one knee for a moment, the view eases down to show what is under him (p.peekT, src/player.js), and back when he rises
  c.peek += ((p.peekT > PEEK_AFTER ? PEEK : 0) - c.peek) * 0.09; if (Math.abs(c.peek) < 0.3 && p.peekT <= PEEK_AFTER) c.peek = 0;
  let ty = p.y - G.wh * (!p.onGround && G.tick - (p.springT || -999) < 90 ? 0.45 : 0.66) + (snap ? 0 : Math.round(c.peek)) + (at ? at[1] : 0);
  // core: a boss may ask the view to hold a point of his with the hero (b.camX, world px: the Capstan Bull while he paws), as far as the hero stays 70 px inside it
  let bx = tx; if (b && b.camX != null && !b.asleep && !b.dead) bx = clamp(clamp((p.x + b.camX) / 2 - G.ww / 2, p.x + 70 - G.ww, p.x - 70), 0, Math.max(0, G.rw - G.ww));
  // a boss awake: lift the view to take in its crown, as far as he stays in it (a short phone view is the one that needs it)
  if (b && b.tall && !b.asleep && !b.dead && b.state !== 'death' && b.state !== 'remains') ty = Math.max(Math.min(ty, b.y - b.tall - 16), p.y + 28 - G.wh);
  if (G.tide && G.tide.u !== G.tide.to && G.sea.y0 * 16 > p.y + 80) ty = Math.max(ty, p.y - 88);   // (he has turned the tide from over it: the view goes down with him in it, to see it go)
  if (G.gaze != null) ty = Math.min(ty, G.gaze);   // (something over him to be seen, for a moment, even if his own feet go out of the picture: src/gatestones.js)
  ty = clamp(ty, 0, Math.max(0, G.rh - G.wh));
  if (snap) { G.cam.x = bx; G.cam.y = ty; } else { if (!G.slide) G.cam.x += (bx - G.cam.x) * 0.12;   // (going up or down from room to room the view keeps its line: src/main.js drawSlide)
    if (Math.abs(bx - G.cam.x) < 0.5) G.cam.x = bx; G.cam.y += (ty - G.cam.y) * (p.onGround ? 0.1 : 0.16); }
}

const tileX = (ctx, s, x, y) => { const w = s.w; let sx = ((Math.round(x) % w) + w) % w - w; for (; sx < G.ww; sx += w) ctx.drawImage(s.img, sx, Math.round(y)); };
export function drawSky(ctx, cx, cy) {
  const S = ART.sky, th = G.room.theme, t = G.tick;
  // a lazy tileset is kept while its room is up (asked for every frame, so the least-used one let go is never the
  // ground he stands on: src/assets.js MAXLAZY)
  if ((t & 31) === 0 && isLazy('tiles_' + th)) { need('tiles_' + th); for (const a of G.room.atl || []) need(a); }
  if (wholeOf(G.room.id) && !G.room.wsky) { ctx.fillStyle = '#04030c'; ctx.fillRect(0, 0, G.ww, G.wh); for (const L of G.room.far || []) { const s = S[L.s]; if (s) tileX(ctx, s, -cx * L.p + (L.dx || 0), Math.round(L.y - cy * L.q)); else needSky(L.s); } return; }   // painted whole, and no sky over it: nothing behind its walls but what its arches open on (r.far: a strip that runs on, slid p across and q down)
  if (!G.room.wsky && (G.room.kit || (G.room.gen && G.room.par && G.room.par.length))) return drawKitSky(ctx, cx, cy);   // (a grown room the room editor has given layers behind it: they are its sky)
  if (G.room.wsky && S.woods_night) {
    // woods: the night over each stretch of the Gallowswood (src/woods.js SKY; painted by tools/art/woods_sky.mjs), and over
    // Bellmourn (src/town.js; tools/art/town_sky.mjs), whose last room runs on into it. `at` stands a picture in one place. A room
    // lists its layers far to near: { s, p, y } tiles across, slid by how far east he is in the whole wood (so the far
    // country runs on from room to room) and riding on the ground he walks (y up from the foot of the view; a room two
    // screens high climbs past them); `moon` stands the moon where this room has it (fx across the view, y down it), so
    // it is never in the same place twice; `right` pins a picture to the east of the view (the glow of Phobos); `slide`
    // brings one in from the east as he nears the room's end (the city itself). G.moonSX: where the moon is, for the rivers.
    const lift = G.rh - G.wh - cy + (G.room.wsky.up || 0), gx = cx + ((G.room.mapX || 0) + 66) * 640, N = S[G.room.wsky.night] || S.woods_night;   // up: a room high over the ground (the lookout); night: the stretch's own
    for (let x = 0; x < G.ww; x += N.w) ctx.drawImage(N.img, x, 0);
    if (G.wh > N.h) { ctx.fillStyle = '#283264'; ctx.fillRect(0, N.h, G.ww, G.wh - N.h); }
    G.moonSX = null; let nt = null;   // (nt: where a tall sky lays its night again over the first, `night` on the layer: the halo is lifted out of that)
    // the roofs the moon stands behind: the far country's (the wood's own trees nearer in are seen through, the mists,
    // clouds and smoke cross it)
    let roof = Infinity; for (const L of G.room.wsky.L) { const s = S[L.s]; if (s && !L.moon && !L.right && !L.slide && /far$/.test(L.s)) roof = Math.min(roof, Math.round(G.wh - (L.y ?? s.h) + lift * (L.p || 0)) + roofline(s.img)); }
    for (const L of G.room.wsky.L) {
      if (L.plumes) { const y = Math.round(G.wh - L.y + lift * L.p), x = Math.round(-gx * L.p); for (let sx = ((x % L.w) + L.w) % L.w - L.w * 2; sx < G.ww + 80; sx += L.w) drawPlumes(ctx, 'tiles_woods6', L.plumes, sx, y); continue; }   // the city's smoke, going up behind its roofs (src/plumes.js)
      if (L.bolt) { drawBolt(ctx, Math.round(L.stand * G.ww)); continue; }   // the storm over the castle
      if (L.air) { const s = L.s && S[L.s]; if (L.s && !s) { needSky(L.s); continue; } drawStarAir(ctx, L, s, -gx * L.p - t * (L.drift || 0), Math.round(L.y + lift * L.p), t); continue; }   // the northern lights, the stars that catch (src/starair.js)
      const s = S[L.s]; if (!s) { needSky(L.s); continue; } const y = Math.round(L.moon ? L.y + lift * 0.06 : G.wh - (L.y ?? s.h) + lift * (L.p || 0));
      if (L.moon) { const x = Math.round(L.fx * G.ww - cx * 0.02); if (moonShows(s, y, roof)) { drawMoon(ctx, nt ? S[nt[0]] : N, s, x, y, nt ? nt[1] : undefined); G.moonSX = x; G.moonSY = y; } }
      else if (L.at !== undefined) { const x = Math.round(L.at + Math.round(G.ww / 2) - 320 - (gx + 2560) * L.p); if (x < G.ww && x + s.w > 0) ctx.drawImage(s.img, x, y); }   // one picture, in one place
      else if (L.stand !== undefined) ctx.drawImage(s.img, Math.round(L.stand * G.ww - s.w / 2 - (cx - (G.rw - G.ww) / 2) * L.p), y);   // the castle, standing where the room has it
      else if (L.right) ctx.drawImage(s.img, G.ww - s.w, y);
      else if (L.slide) ctx.drawImage(s.img, Math.round(G.ww - s.w + Math.max(0, G.rw - G.ww - cx) * L.slide), y);
      else { tileX(ctx, s, -gx * L.p - t * (L.drift || 0) + (L.dx || 0), y); if (L.night) { nt = nt || [L.s, []]; nt[1].push([L.dx || 0, y]); } } }
  } else if (G.room.sky || (G.room.gen && (G.room.outdoor ?? themeMeta(th).outdoor) && themeMeta(th).sky)) {
    // a land's own sky: the night, then its layers far to near (ART.sky), each tiled and slid by how far east he is in
    // the whole land (map x), so the skyline runs on unbroken from room to room; `at` pins one picture (the castle)
    const m = themeMeta(G.room.sky || th), lift = G.rh - G.wh - cy, gx = cx + (G.room.mapX || 0) * 640;
    for (let x = 0; x < G.ww; x += S.night.w) ctx.drawImage(S.night.img, x, 0);
    // a view deeper than the night picture (a boss's garden in the wide view): its horizon band (palette sky[5]) carries on down
    if (G.wh > S.night.h) { ctx.fillStyle = '#283264'; ctx.fillRect(0, S.night.h, G.ww, G.wh - S.night.h); }
    for (const L of G.room.skyl || m.sky || []) { const s = S[L.s]; if (!s) continue; const y = L.top !== undefined ? L.top : G.wh - L.y + lift * L.p;
      if (L.at !== undefined) ctx.drawImage(s.img, Math.round(G.ww / 2 + L.at - gx * L.p), Math.round(y)); else tileX(ctx, s, -gx * L.p - t * (L.drift || 0), y); }
  } else if (G.room.gen) {
    const m = themeMeta(th);
    if (m.outdoor) { ctx.drawImage(S.night.img, 0, 0); for (let x = S.night.w; x < G.ww; x += S.night.w) ctx.drawImage(S.night.img, x, 0); tileX(ctx, S.clouds2, -cx * 0.03 - t * 0.02, 4); tileX(ctx, S.mountains, -cx * 0.05, G.wh - 120); }
    else { ctx.fillStyle = m.fog || '#04030c'; ctx.fillRect(0, 0, G.ww, G.wh); }
  } else { ctx.fillStyle = '#04030c'; ctx.fillRect(0, 0, G.ww, G.wh); }   // (a room painted whole with no sky of its own: its picture covers this)
}
// down on a river's bed what grows on the bank goes down out of his way: slowly, and by the floor he last stood on, so a hop
// does not send it up and down
const sunk = { room: null, y: 0, to: 0 };
function foreSunk() { const r = G.room, p = G.player; if (!r.wsunk) return 0; const to = Math.round(Math.min(52, Math.max(0, p.y - r.wsunk))); if (sunk.room !== r) { sunk.room = r; sunk.y = sunk.to = to; } if (p.onGround) sunk.to = to; sunk.y += Math.max(-1.6, Math.min(1.6, sunk.to - sunk.y)); return Math.round(sunk.y); }
// What stands close to the eye in the room itself (a feat of layer 'near'): solid while there is nobody behind it, and
// thinned to a shade while he or a foe is, so it never hides either
const near = { room: null, L: [] };
function drawNear(ctx, cx, cy) {
  const r = G.room, first = near.room !== r; if (first) { near.room = r; near.L = (r.feats || []).filter((f) => f.layer === 'near').map((f) => ({ f, a: 1 })); }
  for (const n of near.L) { const { f } = n, q = ART.atlases[f.atlas]?.frames[f.k]; if (!q || f.x - q.w > cx + G.ww || f.x + q.w < cx) continue;
    const hid = (o) => o && !o.dead && Math.abs(o.x - f.x) < q.w * 0.3 + 16 && o.y > f.y - q.h && o.y < f.y + 60, to = hid(G.player) || G.enemies.some(hid) ? 0.3 : 1;
    n.a = first ? to : n.a + Math.max(-0.07, Math.min(0.05, to - n.a)); ctx.globalAlpha = n.a; draw(ctx, f.atlas, f.k, f.x - cx, f.y - cy, !!f.flip); ctx.globalAlpha = 1; }
}
// Over everything, in the wood: dark trunks and leaves close to the eye, passing faster than the room (src/main.js)
export function drawFore(ctx, cx, cy) {
  drawNear(ctx, cx, cy);
  // woods: each stretch has its own (r.wfore: { s, p, gap }), or none where the country is open
  const o = G.room.theme === 'woods' && G.room.wfore, f = o && ART.sky[o.s]; if (!f) return;
  const span = f.w + (o.gap || 0), x = -(((Math.round((cx + ((G.room.mapX || 0) + 66) * 640) * (o.p || 1.35)) % span) + span) % span), y = G.wh - f.h + Math.round(Math.max(0, G.rh - G.wh - cy) * 0.25) + foreSunk();
  for (let k = x; k < G.ww; k += span) ctx.drawImage(f.img, k, y);
}
// A cracked floor that has given way in a room painted whole: its picture is one with the floor's and is not cut (eraseTiles
// is for the rooms painted here), so the floor is drawn round it, over the wall behind gone dark
function openFloor(ctx, cx, cy) {
  const r = G.room, c = r.crack; if (!c || !G.save?.broken?.[r.id] || !wholeOf(r.id)) return false;
  const x = c.x0 * TILE - Math.round(cx), y = c.y0 * TILE - Math.round(cy), w = (c.x1 - c.x0 + 1) * TILE, h = (c.y1 - c.y0 + 1) * TILE;
  if (!c.lit) { ctx.fillStyle = 'rgba(8,5,14,0.5)'; ctx.fillRect(x, y, w, h); ctx.fillRect(x, y + (h >> 1), w, h - (h >> 1)); }   // (lit: what is under it is painted there, an old stair)
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, G.ww, G.wh); ctx.rect(x, y, w, h); ctx.clip('evenodd'); return true;
}
export function drawLayer(ctx, k, cx, cy) {
  // Candle pools restore small circles of the baked background between layers.
  if (k === 'tiles') thresholds(ctx,G.room,cx,cy);
  if (k === 'back') skyline(ctx,G.room,G.ww,G.wh,cx,cy);
  const gave = k === 'tiles' && openFloor(ctx, cx, cy);
  const im = G.art.img[k]; for (let i = 0; i < G.art.layers[k].length; i++) { if (!im[i]) continue; const R = G.art.layers[k][i].runs;
    if (R) { for (const [X, Y, w, h, u, v] of R) { const x = Math.round(X - cx), y = Y + Math.round(-cy); if (x < G.ww && x + w > 0 && y < G.wh && y + h > 0) ctx.drawImage(im[i], u, v, w, h, x, y, w, h); } continue; }   // a layer kept in cells (tools/bake_rooms.mjs)
    const x = i * 1024 - cx; if (x > G.ww || x + im[i].width < 0) continue; ctx.drawImage(im[i], Math.round(x), Math.round(-cy)); }
  const wet = G.art.img.wet && G.art.img.wet[k], sea = G.sea;   // a room that is painted twice, dry and drowned: drowned from the water's face down (src/tide.js)
  if (wet && sea && sea.y0 < G.room.h) { const top = Math.max(0, Math.round(sea.y0 * TILE) - Math.round(cy)); if (top < G.wh) { ctx.save(); ctx.beginPath(); ctx.rect(0, top, G.ww, G.wh - top); ctx.clip();
    G.art.wet[k].forEach((q, i) => { if (!wet[i]) return; if (q.runs) { for (const [X, Y, w, h, u, v] of q.runs) { const x = Math.round(X - cx), y = Y + Math.round(-cy); if (x < G.ww && x + w > 0 && y < G.wh && y + h > top) ctx.drawImage(wet[i], u, v, w, h, x, y, w, h); } } else { const x = Math.round(i * 1024 - cx); if (x < G.ww && x + wet[i].width > 0) ctx.drawImage(wet[i], x, Math.round(-cy)); } }); ctx.restore(); } }
  if (gave) ctx.restore();
  drawFlags(ctx, k, cx, cy);   // the flags of this layer, in the wind (src/flags.js)
  if (!alternate) return;
  const scene=G.backcloth;
  if(k==='back'&&scene?.image){
    ctx.drawImage(scene.image,Math.round(scene.x-cx),Math.round(scene.y-scene.image.height-cy))
  }
}

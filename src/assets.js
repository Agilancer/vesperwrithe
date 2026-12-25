import {alternate} from './bosses/selection.js';
// Loads the baked art (assets/art.json + PNG atlases and room strips) and draws frames from it.
// The files are small, but unpacked they are not: what is held is bounded (docs/MEMORY.md).
export const ART = { atlases: {}, rooms: {}, sky: {} };
const BASE = 'assets/';

// A page short of memory (a console gives an app 1 GB, the browser and all: docs/MEMORY.md) or a dropped connection refuses
// a picture that is there: every picture is asked for again, three times over about four seconds, before it is given up.
const AGAIN = [250, 900, 2800];
// Chromium unpacks an <img> into a store of its own the first time it is drawn, keeps that copy after the <img> is let go, and gives none
// back before it holds 512 MB: a desktop's measure, on a console that gives the whole app 1 GB (docs/MEMORY.md). There a picture is taken as
// a bitmap: unpacked once, held by whoever asked for it, and gone when they let it go. Never hand the game an <img> that comes and goes.
const CHROMIUM = typeof navigator !== 'undefined' && /Chrom(e|ium)\//.test(navigator.userAgent), BITMAPS = CHROMIUM && typeof createImageBitmap === 'function';
export function askPic(url, ok, no, k = 0) {
  const again = () => { if (k < AGAIN.length) setTimeout(() => askPic(url, ok, no, k + 1), AGAIN[k]); else no(); };
  askImg(url, BITMAPS ? (im) => { createImageBitmap(im).then(ok, again); } : ok, again);
}
// the plain <img>, for the few pictures kept from the start and seldom drawn (the rooms made by hand, the skies): each is unpacked only
// when it is seen, and as none of them is ever let go they cannot pile up
function askImg(url, ok, no) { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = url; }
function askKept(url, ok, no, k = 0) { askImg(url, ok, () => { if (k < AGAIN.length) setTimeout(() => askKept(url, ok, no, k + 1), AGAIN[k]); else no(); }); }
// a picture let go for good, its memory given back now and not when the browser next tidies up. Only for one whose every user asks its owner for it
// afresh each frame (a room's layers, a lazy atlas, a sky): a bitmap that has been closed throws if it is drawn.
const free = (im) => { if (im && im.close) im.close(); };
export async function askJson(url, k = 0) {
  try { const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url); return await r.json(); }
  catch (e) { if (k >= AGAIN.length) throw e; await new Promise((r) => setTimeout(r, AGAIN[k])); return askJson(url, k + 1); }
}
// the short measures: less held, and music streamed (src/audio.js). A console cannot be counted on to call itself one
// (it seems the owner's did not: the page ran out as he came into Phobos, where a song unpacked whole falls due), so every Chromium keeps them. ?lean=1 tries them in any browser, ?lean=0 goes without.
export const LEAN = typeof location !== 'undefined' && !/[?&]lean=0/.test(location.search) && (CHROMIUM || /[?&]lean=1/.test(location.search));
const loadBy = (ask) => (src) => new Promise((res, rej) => ask(BASE + src, res, () => rej(new Error('missing ' + src))));
const loadImg = loadBy(askPic), loadKept = loadBy(askKept);
export const canvasOf = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// ---- ordered dither, the only kind of transparency the game uses: every pixel is a palette colour or it is not drawn
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const screens = new Map(); let scratch = null;
// a repeating 4 x 4 screen that paints `level` of every 16 pixels in one colour (invert: paints the other 16 - level)
export function screen(color, level, invert = false) {
  level = Math.max(0, Math.min(16, Math.round(level))); const key = color + '|' + level + '|' + invert; let p = screens.get(key); if (p) return p;
  const c = canvasOf(4, 4), x = c.getContext('2d'); x.fillStyle = color; for (let i = 0; i < 16; i++) if ((BAYER[i] < level) !== invert) x.fillRect(i & 3, i >> 2, 1, 1);
  scratch = scratch || canvasOf(1, 1).getContext('2d'); p = scratch.createPattern(c, 'repeat'); screens.set(key, p); return p;
}
// cover a rectangle with a dither screen (level 16 = solid)
export function veil(ctx, x, y, w, h, color, level) { if (level <= 0) return; ctx.fillStyle = level >= 16 ? color : screen(color, level); ctx.fillRect(x, y, w, h); }
// a copy of an image filled with one colour (hit flashes, afterimages)
export function tinted(img, color) { const c = canvasOf(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return c; }
export const mirrored = (img) => { const c = canvasOf(img.width, img.height), x = c.getContext('2d'); x.translate(img.width, 0); x.scale(-1, 1); x.drawImage(img, 0, 0); return c; };

export async function loadArt(onProgress = () => {}) {
  const [data, whole] = await Promise.all([askJson(BASE + 'art.json'), askJson(BASE + 'whole.json')]);
  for (const [id, r] of Object.entries(whole)) ART.rooms[id] = Object.assign(r, { whole: true, img: blank() });
  if (alternate) Object.assign(data.atlases, await (await fetch(BASE + 'encounters.json')).json());
  ART.palette = data.palette || null;
  const jobs = []; let done = 0; const tick = () => onProgress(++done / jobs.length);
  for (const [name, a] of Object.entries(data.atlases)) { if (a.lazy) { LAZY[name] = a; continue; } jobs.push(loadImg(a.src).then((im) => { a.img = im; a.flip = null; a.tints = {}; if (name === 'zombie') a.fc = {}; ART.atlases[name] = a; tick(); })); }
  for (const [id, r] of Object.entries(data.rooms)) { ART.rooms[id] = r; r.img = { back: [], tiles: [], front: [] }; for (const k of ['back', 'tiles', 'front']) r.layers[k].forEach((src, i) => { if (src) jobs.push(loadKept(src).then((im) => { r.img[k][i] = im; tick(); })); });
    if (r.cloth) jobs.push(loadKept(r.cloth.src).then((im) => { r.cloth.img = im; tick(); }, () => tick())); }   // the cloth of its flags out of doors, to wave (src/flags.js; without it they hang as painted)
  for (const [name, s] of Object.entries(data.sky)) if (s.lazy) SKIES[name] = s; else jobs.push(loadKept(s.src).then((im) => { s.img = im; ART.sky[name] = s; tick(); }));
  await Promise.all(jobs);
  return ART;
}

// ---- atlases loaded only when wanted (foes, bosses, arms, spell effects): `need(name)` is true once it is ready and
// starts the load if it is not. Lazy atlases are flipped and tinted a frame at a time, and the least lately drawn are
// let go past a dozen, or past ROOM bytes of them (one lord's sheet is 16 MB), so a phone or a console never holds every
// foe in the castle at once. One drawn or asked for in the last KEEP ms stays whatever it weighs.
// (The risen dead's sheet is held from the start but cut by the frame like these: its mirrored copy and four flashes were 27 MB, and again for each area.)
const LAZY = {}, MAXLAZY = 12, ROOM = (LEAN ? 64 : 128) << 20, KEEP = 4000;
// the frames cut from a sheet, given back at once (nobody but draw() ever has one in hand)
const uncut = (a) => { for (const c of Object.values(a.fc || {})) c.width = c.height = 0; a.fc = {}; };
function trimLazy() {
  const now = performance.now(), live = Object.keys(ART.atlases).filter((k) => LAZY[k]).sort((x, y) => ART.atlases[x].used - ART.atlases[y].used);
  const size = (k) => { const im = ART.atlases[k].img; return im.width * im.height * 4; };
  let n = live.length, held = live.reduce((s, k) => s + size(k), 0);
  for (const k of live) {
    if (n <= MAXLAZY && held <= ROOM) break; const o = ART.atlases[k]; if (n <= MAXLAZY && now - o.used < KEEP) break;
    held -= size(k); n--; free(o.img); uncut(o); o.img = o.fc = o.tints = null; delete ART.atlases[k];
  }
}
// a store of small painted canvases (tints, glows, the pictures an art or a familiar is drawn with) gives its emptier here:
// it is emptied at every room's door with the rest, and fills again as things are drawn
const SWEPT = []; export const swept = (f) => { SWEPT.push(f); };
// at every room's door (src/world.js enterRoom): the frames cut and tinted in the last room go (they are cut again as they
// are drawn), and the sheets over the measure. `lost`: a browser that dropped its canvases has blanked the mirrored sheets too.
export function trimArt(lost = false) {
  for (const f of SWEPT) f();
  for (const [k, a] of Object.entries(ART.atlases)) { if (lost && k.includes('@')) delete ART.atlases[k]; else if (a.fc) { uncut(a); a.warm = false; } else if (lost) { a.flip = null; a.tints = {}; } }
  trimLazy();
}
export function need(name) {
  if (ART.atlases[name]) { ART.atlases[name].used = performance.now(); return true; }
  const a = LAZY[name]; if (!a || a.loading || a.again > performance.now()) return false;
  a.loading = true;
  loadImg(a.src).then((im) => {
    a.loading = false; a.img = im; a.flip = null; a.tints = {}; a.fc = {}; a.used = performance.now(); ART.atlases[name] = a;
    trimLazy();
  }, () => { a.loading = false; a.again = performance.now() + 3000; });   // (it is wanted every tick: not asked for sixty times a second)
  return false;
}
// ---- rooms of the city and the castle painted whole at the bake (tools/bake_rooms.mjs; assets/whole.json says what each is
// made of): far too many to hold, so a room's pictures are asked for when he is in it or a door or a stair away, and let go
// when he is further off (src/world.js enterRoom). Fetched is not unpacked: a browser unpacks a picture when it is first drawn.
const blank = () => ({ back: [], tiles: [], front: [] });
export const wholeOf = (id) => { const r = ART.rooms[id]; return r && r.whole ? r : null; };
export function needRoom(id) {
  const r = wholeOf(id); if (!r || r.ready) return true; if (r.loading || r.again > performance.now()) return false;
  r.loading = true; const got = blank(), jobs = []; let cloth = null;
  for (const k of ['back', 'tiles', 'front']) r.layers[k].forEach((s, i) => { if (s) jobs.push(loadImg(s.src || s).then((im) => { got[k][i] = im; })); });
  if (r.wet) { got.wet = blank(); for (const k of ['back', 'tiles', 'front']) r.wet[k].forEach((s, i) => { if (s) jobs.push(loadImg(s.src || s).then((im) => { got.wet[k][i] = im; })); }); }   // (the Drowned Quarter's: what stands under its tide, painted drowned)
  if (r.poolSrc) jobs.push(loadImg(r.poolSrc).then((im) => { got.pools = im; }, () => {}));   // (without it its candles only light themselves)
  if (r.cloth) jobs.push(loadImg(r.cloth.src).then((im) => { cloth = im; }, () => {}));   // (without it its flags hang as painted)
  Promise.all(jobs).then(() => { r.loading = false; r.img = got; if (r.cloth) r.cloth.img = cloth; r.ready = true; }, () => { r.loading = false; r.again = performance.now() + 3000; }); return false;
}
export function keepRooms(ids) { for (const [id, r] of Object.entries(ART.rooms)) if (r.whole && r.ready && !ids.has(id)) { r.ready = false; for (const im of [...r.img.back, ...r.img.tiles, ...r.img.front, ...(r.img.wet ? [...r.img.wet.back, ...r.img.wet.tiles, ...r.img.wet.front] : []), r.img.pools, r.cloth && r.cloth.img]) free(im); r.img = blank(); r.flags = null; if (r.cloth) r.cloth.img = null; } for (const id of ids) needRoom(id); }
// a far country's pictures (art.json `lazy: true`), fetched as they are wanted: the room he is in asks for its own and for
// those of the rooms its doors lead to, and what neither names is let go (src/world.js enterRoom)
const SKIES = {};
export function needSky(name) {
  const s = SKIES[name]; if (!s || ART.sky[name] || s.loading || s.again > performance.now()) return !!ART.sky[name];
  s.loading = true; loadImg(s.src).then((im) => { s.loading = false; s.img = im; ART.sky[name] = s; }, () => { s.loading = false; s.again = performance.now() + 3000; }); return false;
}
export function keepSkies(names) { for (const n of Object.keys(SKIES)) if (!names.has(n) && ART.sky[n]) { free(ART.sky[n].img); ART.sky[n].img = null; delete ART.sky[n]; } for (const n of names) needSky(n); }
export const isLazy = (name) => !!LAZY[name];
// an atlas's frames and meta, loaded or not (a lazy atlas is described in art.json before its picture is fetched)
export const atlasMeta = (name) => ART.atlases[name] || LAZY[name] || null;
export const lazyNames = () => Object.keys(LAZY);   // core: the arms packs are found by the weapons their metas list
// one frame of a lazy atlas on its own small canvas, mirrored and/or tinted (cached per frame)
function lazyFrame(a, name, f, flip, tint) {
  const key = name + (flip ? '|f' : '|') + (tint || ''); let c = a.fc[key]; if (c) return c;
  c = canvasOf(f.w, f.h); const x = c.getContext('2d'); if (flip) { x.translate(f.w, 0); x.scale(-1, 1); } x.drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  if (tint) { const td = a.tdefs && a.tdefs[tint]; x.setTransform(1, 0, 0, 1, 0, 0);
    if (td) { const d = x.getImageData(0, 0, f.w, f.h), q = d.data; for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const t = q[i] * 0.3 + q[i + 1] * 0.59 + q[i + 2] * 0.11 > td[2] ? td[0] : td[1]; q[i] = t[0]; q[i + 1] = t[1]; q[i + 2] = t[2]; } x.putImageData(d, 0, 0); }
    else { x.globalCompositeOperation = 'source-in'; x.fillStyle = tint; x.fillRect(0, 0, f.w, f.h); } }
  return (a.fc[key] = c);
}

// draw a named frame with its origin at (x, y); flip mirrors it about the origin
export function draw(ctx, atlas, name, x, y, flip = false, tint = null) {
  const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f) return;
  if (a.fc) { a.used = performance.now(); const c = lazyFrame(a, name, f, flip, tint); ctx.drawImage(c, Math.round(x) - (flip ? f.w - f.ox : f.ox), Math.round(y) - f.oy); return; }
  if (flip && !a.flip) a.flip = mirrored(a.img);
  let src = flip ? a.flip : a.img;
  if (tint) { const key = tint + (flip ? 'f' : ''); src = a.tints[key] || (a.tints[key] = tinted(flip ? a.flip : a.img, tint)); }
  if (flip) ctx.drawImage(src, a.img.width - f.x - f.w, f.y, f.w, f.h, Math.round(x) - (f.w - f.ox), Math.round(y) - f.oy, f.w, f.h);
  else ctx.drawImage(src, f.x, f.y, f.w, f.h, Math.round(x) - f.ox, Math.round(y) - f.oy, f.w, f.h);
}
export const frame = (atlas, name) => ART.atlases[atlas].frames[name];

// frame index and "finished" flag for an animation played from tick 0 (dur may be a number or one per frame)
export function animAt(an, t) {
  const n = an.frames.length, d = an.dur;
  if (typeof d === 'number') { const i = Math.floor(t / d); return an.loop ? [i % n, false] : [Math.min(n - 1, i), i >= n]; }
  let acc = 0; for (let i = 0; i < n; i++) { acc += d[i]; if (t < acc) return [i, false]; }
  if (an.loop) return animAt(an, t % acc); return [n - 1, true];
}
// A walk cycle's stride: how far a planted sole is carried back over one loop of the clip, read once off the soles of
// its frames (the opaque columns of its three lowest painted rows, drawn facing right): between each frame and
// the next, the sole that goes back the most is the one planted. 0 when the clip is no loop, or has no soles to read
// (a flier, a roller, a coil), or its pictures are still on their way.
const SOLE = {};
function solesOf(atlas, name) {
  const A = ART.atlases[atlas], f = A && A.frames[name]; if (!f) return null;
  const c = SOLE.c || (SOLE.c = canvasOf(256, 256)), x = SOLE.x || (SOLE.x = c.getContext('2d', { willReadFrequently: true }));
  if (c.width < f.w || c.height < f.h) { c.width = Math.max(c.width, f.w); c.height = Math.max(c.height, f.h); }
  x.clearRect(0, 0, c.width, c.height); draw(x, atlas, name, f.ox, f.oy);
  const top = Math.max(0, f.oy - 8), all = x.getImageData(0, top, f.w, f.h - top).data;   // its lowest painted row near the feet line
  let low = -1; for (let r = f.h - top - 1; r >= 0 && low < 0; r--) for (let i = 0; i < f.w; i++) if (all[(r * f.w + i) * 4 + 3]) { low = r; break; }
  if (low < 0) return [];
  const y0 = top + Math.max(0, low - 2), y1 = top + low + 1, d = x.getImageData(0, y0, f.w, y1 - y0).data, out = []; let st = -1;
  for (let i = 0; i <= f.w; i++) { let on = false; if (i < f.w) for (let r = 0; r < y1 - y0; r++) if (d[(r * f.w + i) * 4 + 3]) { on = true; break; }
    if (on && st < 0) st = i; if (!on && st >= 0) { out.push((st + i - 1) / 2 - f.ox); st = -1; } }
  return out;
}
export function strideOf(atlas, an) {
  if (an.stride !== undefined) return an.stride;
  const A = ART.atlases[atlas], n = an.frames.length; if (!A || (A.fc && !A.img)) return 0;
  if (!an.loop || n < 2 || an.adv) return (an.stride = 0);   // a clip that carries its own way (adv) is planted already
  const soles = an.frames.map((k) => solesOf(atlas, k)); if (soles.some((s) => !s)) return (an.stride = 0);
  let S = 0;
  for (let i = 0; i < n; i++) { const a = soles[i], b = soles[(i + 1) % n]; let back = 0;
    for (const u of a) { let best = null; for (const v of b) if (best === null || Math.abs(v - u) < Math.abs(best - u)) best = v; if (best !== null && Math.abs(best - u) <= 40) back = Math.max(back, u - best); }
    S += back; }
  return (an.stride = S >= 8 ? S : 0);
}
export const animLen = (an) => (typeof an.dur === 'number' ? an.dur * an.frames.length : an.dur.reduce((s, v) => s + v, 0));
// Two-tone hit flash for a whole atlas, stored as a named tint that draw() can be asked for: lit pixels go to
// `light`, dark pixels and outlines to `dark`, so the drawing inside the silhouette survives the flash.
export function twoTone(atlas, key, light, dark, cut = 92) {
  const a = ART.atlases[atlas]; if (!a || a.tints[key]) return;
  if (a.fc) { const h = (v) => [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)]; (a.tdefs || (a.tdefs = {}))[key] = [h(light), h(dark), cut]; a.tints[key] = true; return; }
  const rgbOf = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)], L = rgbOf(light), D = rgbOf(dark);
  for (const [src, k] of [[a.img, key], [a.flip || (a.flip = mirrored(a.img)), key + 'f']]) {
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d'); x.drawImage(src, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), q = d.data;
    for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const t = q[i] * 0.3 + q[i + 1] * 0.59 + q[i + 2] * 0.11 > cut ? L : D; q[i] = t[0]; q[i + 1] = t[1]; q[i + 2] = t[2]; }
    x.putImageData(d, 0, 0); a.tints[k] = c;
  }
}

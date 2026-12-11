// Loads the baked art (assets/art.json + PNG atlases and room strips) and draws frames from it.
// Everything is small pixel art: the whole game is well under a megabyte, so phones have nothing to fear.
export const ART = { atlases: {}, rooms: {}, sky: {} };
const BASE = 'assets/';

const loadImg = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('missing ' + src)); im.src = BASE + src; });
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
  const data = await (await fetch(BASE + 'art.json')).json(); ART.palette = data.palette || null;
  const jobs = []; let done = 0; const tick = () => onProgress(++done / jobs.length);
  for (const [name, a] of Object.entries(data.atlases)) jobs.push(loadImg(a.src).then((im) => { a.img = im; a.flip = mirrored(im); a.tints = {}; ART.atlases[name] = a; tick(); }));
  for (const [id, r] of Object.entries(data.rooms)) { ART.rooms[id] = r; r.img = { back: [], tiles: [], front: [] }; for (const k of ['back', 'tiles', 'front']) r.layers[k].forEach((src, i) => { if (src) jobs.push(loadImg(src).then((im) => { r.img[k][i] = im; tick(); })); }); }
  for (const [name, s] of Object.entries(data.sky)) jobs.push(loadImg(s.src).then((im) => { s.img = im; ART.sky[name] = s; tick(); }));
  await Promise.all(jobs);
  return ART;
}

// draw a named frame with its origin at (x, y); flip mirrors it about the origin
export function draw(ctx, atlas, name, x, y, flip = false, tint = null) {
  const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f) return;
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
export const animLen = (an) => (typeof an.dur === 'number' ? an.dur * an.frames.length : an.dur.reduce((s, v) => s + v, 0));
// Two-tone hit flash for a whole atlas, stored as a named tint that draw() can be asked for: lit pixels go to
// `light`, dark pixels and outlines to `dark`, so the drawing inside the silhouette survives the flash.
export function twoTone(atlas, key, light, dark, cut = 92) {
  const a = ART.atlases[atlas]; if (!a || a.tints[key]) return;
  const rgbOf = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)], L = rgbOf(light), D = rgbOf(dark);
  for (const [src, k] of [[a.img, key], [a.flip, key + 'f']]) {
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d'); x.drawImage(src, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), q = d.data;
    for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const t = q[i] * 0.3 + q[i + 1] * 0.59 + q[i + 2] * 0.11 > cut ? L : D; q[i] = t[0]; q[i + 1] = t[1]; q[i + 2] = t[2]; }
    x.putImageData(d, 0, 0); a.tints[k] = c;
  }
}

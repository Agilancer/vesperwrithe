// Loads the baked art (assets/art.json + PNG atlases and room strips) and draws frames from it.
// Everything is small pixel art: the whole game is well under a megabyte, so phones have nothing to fear.
export const ART = { atlases: {}, rooms: {}, sky: {} };
const BASE = 'assets/';

const loadImg = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('missing ' + src)); im.src = BASE + src; });
const canvasOf = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// a copy of an image filled with one colour (hit flashes, afterimages)
export function tinted(img, color) { const c = canvasOf(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return c; }
const mirrored = (img) => { const c = canvasOf(img.width, img.height), x = c.getContext('2d'); x.translate(img.width, 0); x.scale(-1, 1); x.drawImage(img, 0, 0); return c; };

export async function loadArt(onProgress = () => {}) {
  const data = await (await fetch(BASE + 'art.json')).json();
  const jobs = []; let done = 0; const tick = () => onProgress(++done / jobs.length);
  for (const [name, a] of Object.entries(data.atlases)) jobs.push(loadImg(a.src).then((im) => { a.img = im; a.flip = mirrored(im); a.tints = {}; ART.atlases[name] = a; tick(); }));
  for (const [id, r] of Object.entries(data.rooms)) { ART.rooms[id] = r; r.img = { back: [], tiles: [], front: [] }; for (const k of ['back', 'tiles', 'front']) r.layers[k].forEach((src, i) => { if (src) jobs.push(loadImg(src).then((im) => { r.img[k][i] = im; tick(); })); }); }
  for (const [name, s] of Object.entries(data.sky)) jobs.push(loadImg(s.src).then((im) => { s.img = im; ART.sky[name] = s; tick(); }));
  await Promise.all(jobs);
  return ART;
}

// draw a named frame with its origin at (x, y); flip mirrors it about the origin
export function draw(ctx, atlas, name, x, y, flip = false, tint = null) {
  const a = ART.atlases[atlas], f = a.frames[name]; if (!f) return;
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

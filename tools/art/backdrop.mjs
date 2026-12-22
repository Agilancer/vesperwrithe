// The Grand Entrance and the Library as the sheets' backdrop (tools/hero_sheets.mjs, tools/foe_sheets.mjs): a w x h piece of a
// room as the game shows it, its aisle behind it, with the floor of the room at floorY.
import fs from 'node:fs';
import { Img } from './px.mjs';
import { readPng } from './arealib/png.mjs';
export function layerOf(A, id, k) {   // one layer of a room put back together, whichever way it is kept: strips, or cells of strips
  const whole = JSON.parse(fs.readFileSync(A('whole.json'), 'utf8'))[id], r = whole || JSON.parse(fs.readFileSync(A('art.json'), 'utf8')).rooms[id], o = new Img(r.w, r.h);
  r.layers[k].forEach((s, i) => { if (!s) return; if (s.runs) { const im = readPng(A(s.src)); for (const [x, y, w, h, u, v] of s.runs) o.blit(im.crop(u, v, w, h), x, y); } else o.blit(readPng(A(s)), i * 1024, 0); }); return o;
}
const kept = new Map(), once = (k, f) => { if (!kept.has(k)) kept.set(k, f()); return kept.get(k); };
export function backdropOf(A, kind, w, h, floorY, ink) {
  const [id, foot, x0] = kind === 'hall' ? ['hall', 432, 30] : ['library', 320, 420], y0 = foot - floorY, img = new Img(w, h); img.rect(0, 0, w, h, ink);
  if (kind === 'hall') { const far = once('far', () => readPng(A('sky/cs_aisle.png'))); for (let x = -x0; x < w; x += far.w) img.blit(far, x, floorY - 388); }
  for (const k of ['back', 'tiles']) img.blit(once(id + k, () => layerOf(A, id, k)).crop(x0, y0, w, h), 0, 0);
  return img;
}

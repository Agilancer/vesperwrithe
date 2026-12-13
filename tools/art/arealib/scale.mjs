// The yardstick: Straker at true size. Everything an area library draws is judged against him.
//   hero(frame = 'idle_0') -> { img, ox, oy }   his frame cut from assets/sprites/hero.png; (ox, oy) is the middle of his feet
//   stand(sheet, x, y, o)     draws him with his feet at (x, y); o.alpha < 1 draws him as a ghost; o.dark tints him for a silhouette
//   ruler(sheet, x, y, h)     tick marks up from y: a short tick every 16 px (a tile), a long one every 64 px (a Straker)
// Numbers worth knowing (src/castle.js, src/rooms.js, tools/art/door.mjs): Straker is 64 px tall and about 26 wide; a tile is
// 16 px; a doorway is 72 px; a cell is 40 x 25 tiles (640 x 400 px) with the floor on row 23; a storey is 80 to 96 px between
// courses of a town house, a castle hall 288 to 336 px.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Img, C, mix } from '../px.mjs';
import { readPng } from './png.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const HERO_H = 64, HERO_W = 26, TILE = 16, DOOR_H = 72;
let atlas = null, art = null;
export async function hero(frame = 'idle_0') {
  if (!atlas) { atlas = readPng(path.join(ROOT, 'assets/sprites/hero.png')); art = (await import('node:fs')).default.readFileSync(path.join(ROOT, 'assets/art.json'), 'utf8'); art = JSON.parse(art).atlases.hero.frames; }
  const f = art[frame]; return { img: atlas.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy };
}
export function stand(sheet, h, x, y, o = {}) {
  const im = o.flip ? h.img.flipX() : h.img, ox = o.flip ? h.img.w - 1 - h.ox : h.ox;
  const g = o.ghost ? Img.from(im) : im;
  if (o.ghost) g.recolor((c) => mix(c, 0xffffffff, 0.25));
  sheet.blit(g, Math.round(x - ox), Math.round(y - h.oy - 1));
}
export function ruler(sheet, x, y, h, c = 0xff8a7a9a) {
  for (let d = 0; d <= h; d += 16) { const long = d % 64 === 0; sheet.hline(x, x + (long ? 6 : 3), y - d, c); }
  sheet.vline(x, y - h, y, mix(c, 0xff000000, 0.4));
}
export { Img, C };

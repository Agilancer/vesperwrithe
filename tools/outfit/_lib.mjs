// What the outfit sheets share (tools/outfit_sheets.mjs and tools/outfit/<slot>.mjs): one revision's hero, cloth map and
// looks, a frame of him dressed by the game's own repainter (src/coat.js dress), the rooms he is seen against, and
// numbered contact sheets written at 1x and at 4x (nearest neighbour). Nothing here is a screenshot.
// A sheet that compares two revisions loads each with load(root): `git worktree add <dir> <revision>` gives the old one.
// This file is shared by the three slots' sheets: add what a slot needs to that slot's own file, not here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Img, C } from '../art/px.mjs';
import { readPng } from '../art/arealib/png.mjs';
import { backdropOf } from '../art/backdrop.mjs';

export const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const hex3 = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

// one revision: { root, art, FR (the hero's frames), coat (src/coat.js), gear (src/gear.js), kit (src/kit.js),
//   frame(name, { CL, BL, wrap, tick, flip }) -> { img, ox, oy } }
//   CL / BL  a coat / boot look of THIS revision (coat.coatLookOf(id), coat.bootLookOf(id)), or null for his own
//   wrap     five hex colours for the scarf wound at his neck (dark to light), or null for his own purple
//   flip     him facing left (the frame mirrored about his feet, the cloth map read as the game reads it)
export async function load(root = HERE) {
  const m = (f) => import(pathToFileURL(path.join(root, f)).href);
  const art = JSON.parse(fs.readFileSync(path.join(root, 'assets/art.json'), 'utf8')), coat = await m('src/coat.js'), gear = await m('src/gear.js'), kit = await m('src/kit.js');
  coat.setPalette(art.palette);
  const H = art.atlases.hero, hero = readPng(path.join(root, 'assets', H.src || 'sprites/hero.png')), cloth = readPng(path.join(root, 'assets', H.cloth)), FR = H.frames, purple = art.palette.HERO.scarf.map(hex3);
  const frame = (name, { CL = null, BL = null, wrap = null, tick = 40, flip = false } = {}) => {
    const f = FR[name]; if (!f) throw new Error('no hero frame ' + name);
    const im = flip ? hero.crop(f.x, f.y, f.w, f.h).flipX() : hero.crop(f.x, f.y, f.w, f.h), mp = cloth.crop(f.x, f.y, f.w, f.h), q = new Uint8Array(im.d.buffer);
    if (wrap) { const to = wrap.map(hex3); for (let k = 0; k < q.length; k += 4) { if (!q[k + 3]) continue; for (let n = 0; n < purple.length; n++) if (q[k] === purple[n][0] && q[k + 1] === purple[n][1] && q[k + 2] === purple[n][2]) { const t = to[Math.min(n, to.length - 1)]; q[k] = t[0]; q[k + 1] = t[1]; q[k + 2] = t[2]; break; } } }
    if (CL || BL) coat.dress(q, new Uint8Array(mp.d.buffer), f.w, f.h, flip, CL, BL, CL && CL.phase ? CL.phase(tick) : -1, BL && BL.phase ? BL.phase(tick) : -1);
    return { img: im, ox: flip ? f.w - f.ox : f.ox, oy: f.oy };
  };
  return { root, art, FR, anims: H.anims, coat, gear, kit, frame };
}
export const put = (img, s, x, y) => img.blit(s.img, x - s.ox, y - s.oy);   // his feet at (x, y)

// the rooms he is seen against, w x h with the floor's top at floorY: 'hall' the Grand Entrance (dark stone, the night
// sky in its arches), 'library' the Library (mid-tone wood and shelves), 'flat' two plain dark tones
export function backdrop(kind, w, h, floorY, root = HERE) {
  const img = new Img(w, h), A = (f) => path.join(root, 'assets', f);
  if (kind !== 'flat' && fs.existsSync(A('whole.json')) && JSON.parse(fs.readFileSync(A('whole.json'), 'utf8'))[kind]) return backdropOf(A, kind, w, h, floorY, C('#140d1f'));   // painted whole; an old checkout still has the strips below
  if (kind === 'hall') { const sky = readPng(A('sky/night.png')), back = readPng(A('rooms/hall_back_0.png')), tiles = readPng(A('rooms/hall_tiles_0.png')); for (let x = 0; x < w; x += sky.w) img.blit(sky, x, -40); const y0 = 432 - floorY; img.blit(back.crop(30, y0, w, h), 0, 0); img.blit(tiles.crop(30, y0, w, h), 0, 0); }
  else if (kind === 'library') { const back = readPng(A('rooms/library_back_0.png')), tiles = readPng(A('rooms/library_tiles_0.png')), y0 = 257 - floorY; img.rect(0, 0, w, h, C('#140d1f')); img.blit(back.crop(60, y0, w, h), 0, 0); img.blit(tiles.crop(60, y0, w, h), 0, 0); }
  else { img.rect(0, 0, w, h, C('#2b2840')); img.rect(0, floorY, w, h - floorY, C('#4a4666')); }
  return img;
}
// a cell-sized piece of a backdrop, repeated across a sheet (the room's wall is read once and tiled by the cell)
export function tiled(kind, cellW, cellH, cols, rows, floorY, root = HERE) {
  const one = backdrop(kind, cellW * cols, cellH, floorY, root), img = new Img(cellW * cols, cellH * rows);
  for (let r = 0; r < rows; r++) img.blit(one, 0, r * cellH); return img;
}

const DIG = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'] };
// a number in a sheet's corner (3 x 5 digits on a dark plate, so it reads over any room)
export const num = (img, n, x, y, col = C('#e8e0f0')) => { const s = String(n); img.rect(x - 1, y - 1, s.length * 4 + 1, 7, C('#140d1f')); [...s].forEach((ch, k) => DIG[ch].forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') img.px(x + k * 4 + i, y + j, col); }))); };
// write a sheet at 1x and at 4x: <dir>/<name>.png and <dir>/<name>_4x.png (a sheet wider than `max` px at 4x is the caller's to split)
export function save(img, dir, name) { fs.mkdirSync(dir, { recursive: true }); img.save(path.join(dir, name + '.png')); img.save(path.join(dir, name + '_4x.png'), 4); console.log('wrote', name + '.png', img.w, 'x', img.h, 'and', name + '_4x.png'); }
export { Img, C, readPng };

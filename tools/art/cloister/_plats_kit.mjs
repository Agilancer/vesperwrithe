// The Cloister's ledge kit: the Keep's plats kit (mk, slab, fillR, gl, rc, jt ...) and a few marble helpers.
export * from '../keep/_plats_kit.mjs';
import { idx, hash, E, rc } from '../keep/_plats_kit.mjs';
export const MB = E.marble, BZ = E.bronze, VG = E.verdigris, GR = E.grass, LF = E.leaf, WD = E.wood, BK = E.bark, ST = E.stone, HL = E.hall, SK = E.sky, CPT = E.carpet, GLD = E.gold, EA = E.earth;
// the marble walking slab: the top row the lightest, a lit arris, then a shaded foot
export const TOPM = [7, 6, 5, 5, 4, 3];
// vertical shading of a round (turned) thing across its width: lit at the right
export const rnd = (u) => (u < 0.15 ? 2 : u < 0.35 ? 4 : u < 0.6 ? 6 : u < 0.8 ? 5 : 3);
// a block of marble face with courses: w x h from (x, y); joints every `cw` px (offset by row)
export function ashlar(img, x0, y0, x1, y1, R = MB, b = 4, o = {}) {
  const ch = o.ch ?? 8, cw = o.cw ?? 16;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const r = Math.floor((y - y0) / ch), ly = (y - y0) % ch, lx = (x + (r % 2 ? cw / 2 : 0)) % cw; let t = b + (hash(r, Math.floor((x + (r % 2 ? cw / 2 : 0)) / cw), 7) < 0.2 ? -1 : 0); if (ly === ch - 1) t = b - 2; else if (lx === cw - 1) t = b - 2; else if (ly === 0) t += 1; else if (lx === cw - 2) t += 1; img.px(x, y, idx(R, t)); }
}

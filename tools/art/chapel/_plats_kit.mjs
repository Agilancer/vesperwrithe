// The Chapel's ledge kit: the Keep's plats kit (mk, slab, fillR, gl, rc, jt ...) plus chapel ramps and a few painters.
export * from '../keep/_plats_kit.mjs';
import { idx, hash, E, rc, Img, Z } from '../keep/_plats_kit.mjs';
export const MB = E.marble, ST = E.stone, WD = E.wood, IR = E.iron, BZ = E.bronze, GD = E.gold, CP = E.carpet, GL = E.glass, GRd = E.glassR, GG = E.glassG, HL = E.hall, DP = E.deep, EA = E.earth, GR = E.grass, LF = E.leaf, WX = E.wax, SKY = E.sky, VG = E.verdigris, BK = E.bark;
// the walking slab rows, brightest first
export const TOPM = [7, 6, 5, 5, 4, 3], TOPW = [5, 4, 4, 3, 3, 2], TOPI = [5, 4, 3, 3, 2, 1], TOPS = [6, 5, 4, 4, 3, 2];
// paint every pixel of a rectangle with fn(x, y, i, j) -> colour or null
export const fn = (img, x0, y0, x1, y1, f) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = f(x, y, x - x0, y - y0); if (c !== null && c !== undefined) img.px(x, y, c); } };
// chain eyes where the chains are made fast (iron rings, 4 x 3), at both ends
export const eyes = (img, W, y = 1, R = IR) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, R[3]); img.px(x + 1, y, R[5]); img.px(x + 2, y, R[5]); img.px(x + 1, y + 1, R[0]); img.px(x + 2, y + 1, R[0]); img.px(x, y + 2, R[1]); img.px(x + 3, y + 2, R[2]); } };
// bevelled box: lit top and east, dark foot and west
export const bx = (img, x, y, w, h, R, b, hi = 1, lo = 1) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? hi : j === h - 1 ? -lo : 0) + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); };
export const rnd = (u) => (u < 0.15 ? 2 : u < 0.35 ? 4 : u < 0.6 ? 6 : u < 0.8 ? 5 : 3);
export const bellS = (img, cx, y, R, b) => { const g = ['...xx...', '..xxxx..', '..xxxx..', '.xxxxxx.', '.xxxxxx.', 'xxxxxxxx', 'xxxxxxxx', 'dddddddd', '...dd...']; g.forEach((r, j) => { for (let i = 0; i < 8; i++) { const c = r[i]; if (c === '.') continue; img.px(cx - 4 + i, y + j, c === 'd' ? idx(R, b - 2) : idx(R, b + (i > 4 ? 1 : i < 2 ? -1 : 0))); } }); };
export { Img, hash, idx, E, Z, rc };

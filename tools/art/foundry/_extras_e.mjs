// The Foundry's extras, part E (the SURF builder's): the render fallen from the casting pit's loam wall, a decal the room lays at its
// own places over fo_loam_pit (the wall fill keeps only one small fall of its own, so the falls never repeat as a lattice).
//   ex_render_fall  wall  56x36  loam render fallen away to the brick under it: a ragged hole, the common brick in it in 6 px courses,
//                                the render's broken edge standing proud round it (a shadow under its top and right, its foot and left
//                                lips lit), straw ends in the break; transparent round its ragged rim, no backing
import { ex } from './_extras_kit.mjs';
import { Cv, STR, E, Z, H, hash } from './_surfaces_kit.mjs';

const LR = [E.bronze[0], Z.dirt[1], Z.rag[1], Z.dirt[2], Z.rag[2], Z.dirt[3], Z.dirt[4]];   // the loam render (as fo_loam_pit)
const RB = [E.bronze[0], H.glove[0], Z.boot[1], H.glove[1], H.glove[2]];                     // the common brick under it

function renderFall(img) {
  const W = img.w, Hh = img.h, cv = new Cv(W, Hh, { wrap: false }), cx = 28, cy = 17, rx = 22, ry = 11, sd = 7;
  const ins = (x, y) => { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, a = Math.atan2(dy, dx);
    return Math.hypot(dx, dy) * (1 + 0.2 * Math.sin(a * 3 + sd) + 0.12 * Math.sin(a * 7 + sd * 2) + 0.1 * (hash(Math.round(a * 9), 1, sd) - 0.5)) < 1; };
  // the brick, its courses 6 px, stretchers 14 long half-bonded; the render's edge shades the brick under its top and right
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!ins(x, y)) continue; const row = Math.floor(y / 6), jx = (x + (row % 2) * 7) % 14 === 0, jy = y % 6 === 5, ry6 = y % 6;
    let t = jx || jy ? 1 : 3 - (ry6 === 4 ? 0.7 : 0) + (ry6 === 0 ? 0.6 : 0) + (hash(Math.floor((x + (row % 2) * 7) / 14), row, 9) < 0.25 ? -0.6 : 0);
    if (!ins(x, y - 1) || !ins(x, y - 2)) t -= 1.4; else if (!ins(x + 1, y) || !ins(x + 2, y)) t -= 0.8;
    cv.set(x, y, RB, t); }
  // the render round the hole: a ragged band 1..3 px wide, its broken edge lit where it faces up or toward the light
  const near = (x, y, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1 && ins(x + i, y + j)) return true; return false; };
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (ins(x, y)) continue; const w = 1 + Math.floor(hash(x >> 1, y >> 1, sd) * 3); if (!near(x, y, w)) continue;
    let t = 3 + (hash(x >> 2, y >> 1, 11) < 0.3 ? 0.5 : 0);
    if (ins(x, y - 1)) t = 4.6; else if (ins(x + 1, y)) t = 4; else if (ins(x, y + 1)) t = 1.6; else if (ins(x - 1, y)) t = 2.2;
    cv.set(x, y, LR, t); }
  // straw ends sticking out of the break
  for (const [a, L] of [[0.4, 3], [2.3, 2], [4.1, 3], [5.3, 2]]) { const x0 = Math.round(cx + Math.cos(a) * rx * 0.97), y0 = Math.round(cy + Math.sin(a) * ry * 0.97);
    for (let i = 0; i < L; i++) { const x = x0 - Math.round(Math.cos(a) * i), y = y0 - Math.round(Math.sin(a) * i * 0.5); if (cv.ramp(x, y)) cv.set(x, y, STR, i === 0 ? 1 : 2.4); } }
  img.blit(cv.img(), 0, 0);
}

export const ITEMS = [
  ex('ex_render_fall', 'Loam render fallen from the pit wall: a ragged hole to the common brick under it, the render\'s broken edge proud round it (shadow under its top and right, its foot lit), straw ends in the break; transparent round its ragged rim', 'wall', 56, 36, renderFall, { decal: true }),
];

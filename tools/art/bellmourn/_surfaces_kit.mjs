// Bellmourn's surface kit: painting on a square torus (64..256), the Laboratory's torus helpers plus the town's own:
// oak beams with grain along the length, lime plaster with breaks, bevelled stones, courses of uneven height, fish-tail slates.
// Master ramps only. Light from the upper right: the top row and the east edge of a raised thing are lit.
export * from '../lab/_surfaces_kit.mjs';
import { P, rect, idx, hash, E } from '../lab/_surfaces_kit.mjs';
export const WO = E.wood, BK = E.bark, HA = E.hall, DE = E.deep, ST2 = E.stone, EAR = E.earth, GRS = E.grass, LEF = E.leaf, IRN = E.iron, MO = E.moon, CL = E.cloud, FLM = E.flame, AMB = E.glassG, BLU = E.glass;
// n boundaries that split S into n runs as even as whole pixels allow (course heights 10,11,10,12 ... that add up to S)
export const split = (S, n) => Array.from({ length: n + 1 }, (_, k) => Math.round((k * S) / n));
// a run of lengths that add exactly to S, drawn from `choices` by hash, the last one trimmed (or folded into its neighbour when it would be tiny)
export function runs(S, choices, seed, min = 6) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = choices[Math.floor(hash(k++, 7, seed) * choices.length)]; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < min) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// an oak beam lying along x (horizontal) or y (vertical): top (or east) row lit, foot (or west) dark, grain bands run the length in whole runs
export function beam(im, x, y, w, h, o = {}) {
  const R = o.R || WO, b = o.b ?? 2.6, seed = o.seed ?? 1, vert = !!o.vert, L = vert ? h : w, T = vert ? w : h;
  for (let j = 0; j < T; j++) for (let i = 0; i < L; i++) {
    let t = b + (vert ? (j === T - 1 ? 0.9 : j === 0 ? -0.9 : 0) : (j === 0 ? 1.1 : j === T - 1 ? -1.1 : 0));
    const g = hash((i / (6 + (j % 3) * 3)) | 0, j + (o.gs || 0), seed); if (g < 0.2 && j > 0 && j < T - 1) t -= 0.7; else if (g > 0.88 && j > 0 && j < T - 1) t += 0.5;
    if (o.tone) t += o.tone;
    P(im, vert ? x + j : x + i, vert ? y + i : y + j, idx(R, t));
  }
}
// lime plaster in a panel: the frame casts a shadow on the panel's top rows and west column; F (a field) breaks the wash into whole tones
export function plaster(im, x, y, w, h, o = {}) {
  const R = o.R || HA, b = o.b ?? 4.6, F = o.F;
  rect(im, x, y, w, h, (i, j) => {
    let t = b; if (F) { const f = F(x + i, y + j); t += f > 0.35 ? 1 : f < -0.38 ? -1 : 0; }
    if (j < 2) t -= 1.6 - j * 0.8; if (i < 1) t -= 0.8; if (i === w - 1) t += 0.5; return idx(R, t);
  });
}
// a bevelled block with its corners cut one pixel (stones, cobbles, bricks): lit top row and east edge
export function stone(im, x, y, w, h, R, b, o = {}) {
  const cut = o.cut ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const cx = (i < cut && j < cut) || (i >= w - cut && j < cut) || (i < cut && j >= h - cut) || (i >= w - cut && j >= h - cut); if (cx && w > 4 && h > 4) continue;
    let t = b + (o.f ? o.f(i, j) : 0); if (j === 0) t += 1.1; else if (j === 1 && h > 7) t += 0.4; else if (j >= h - 2) t -= j === h - 1 ? 1.3 : 0.5; if (i === w - 1) t += 0.8; else if (i === 0) t -= 0.7; else if (i === w - 2 && w > 8) t += 0.3;
    P(im, x + i, y + j, idx(R, t));
  }
}
// a fish-tail slate of width w, height h at x,y: the foot is scalloped (the corners reach lower than the middle is wrong: a fish-tail is round, so the middle hangs lowest)
export function fishslate(im, x, y, w, h, R, b) {
  const mid = (w - 1) / 2;
  for (let i = 0; i < w; i++) {
    const u = (i - mid) / (mid + 0.6), drop = Math.round((1 - Math.sqrt(Math.max(0, 1 - u * u))) * 2.6), hh = h - drop;
    for (let j = 0; j < hh; j++) { let t = b + (j < 2 ? 0.5 : 0) - (j >= hh - 2 ? 0.9 : 0); if (i === w - 1) t += 0.8; else if (i === 0) t -= 0.7; P(im, x + i, y + j, idx(R, t)); }
  }
}

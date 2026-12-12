// Set pieces for the arenas of the second Phobos batch (the yards and gardens the five bosses fight in): the night
// over the city, the Keep standing over every district, cut stone, battlements, timber. Painted in the room's own
// light (from the top left, as the tiles are), each piece a still in an atlas arena_<id> that src/world.js paints on
// the room's back layer (feats with an atlas). tools/art/packs/phobos_arenas.mjs bakes them.
import { Img, C, clamp, lerp, hash, bayer, Atlas, ENV, P2 } from './_pk.mjs';
import { fbm } from '../px.mjs';

export const R = { sky: ENV.sky, stone: ENV.stone, deep: ENV.deep, wood: ENV.wood, iron: ENV.iron, flame: ENV.flame, red: P2.red, earth: ENV.earth, grass: ENV.grass, hedge: P2.hedge };
export const tone = (Rr, v, d = 0) => Rr[clamp(Math.floor(clamp(v) * (Rr.length - 0.001)) + d, 0, Rr.length - 1)];
// a value dithered between two ramp steps (bands, never noise)
export const dith = (Rr, v, x, y) => Rr[clamp(Math.floor(clamp(v) * (Rr.length - 0.001) + bayer(x, y) - 0.5), 0, Rr.length - 1)];

// the night: deep at the top, a little lighter down at the roofs, a few stars as 2 x 2 glints, a band of cloud
export function sky(w, h, seed = 1) {
  const I = new Img(w, h), S = R.sky;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const t = y / h, cl = fbm(x / 90, y / 26, seed) - 0.5, band = Math.max(0, 1 - Math.abs(t - 0.62) * 5);
    I.px(x, y, dith(S, 0.08 + t * 0.42 + cl * band * 0.5, x, y));
  }
  for (let i = 0; i < Math.round((w * h) / 2600); i++) { const x = Math.floor(hash(i, 3, seed) * (w - 2)), y = Math.floor(hash(i, 7, seed) * h * 0.55); I.rect(x, y, 2, 2, hash(i, 9, seed) > 0.7 ? C('#8f98b5') : S[5]); }
  return I;
}
// the Keep on its crag over the city: a mass of towers in the sky's own dark, a few windows lit
export function keep(w, h, seed = 3) {
  const I = new Img(w, h), D = [C('#06050e'), C('#0b0a18'), C('#121126')], cx = w / 2;
  const towers = [[-0.36, 0.55, 0.1], [-0.2, 0.72, 0.12], [0, 0.98, 0.13], [0.17, 0.8, 0.11], [0.33, 0.6, 0.1], [0.08, 0.66, 0.2], [-0.1, 0.5, 0.3]];
  // the crag
  for (let y = Math.floor(h * 0.62); y < h; y++) { const k = (y - h * 0.62) / (h * 0.38), half = w * (0.18 + k * 0.32) + (fbm(y / 14, 1, seed) - 0.5) * 26; for (let x = Math.max(0, Math.floor(cx - half)); x < Math.min(w, cx + half); x++) I.px(x, y, (x - cx) / half < -0.5 && fbm(x / 10, y / 10, seed) > 0.5 ? D[2] : D[0]); }
  for (const [ox, th, tw] of towers) {
    const x0 = Math.round(cx + ox * w - (tw * w) / 2), x1 = Math.round(cx + ox * w + (tw * w) / 2), top = Math.round(h * (1 - th));
    I.rect(x0, top, x1 - x0, h - top, D[1]); I.rect(x0, top, 2, h - top, D[2]);
    // battlements, or a spire roof on the tall ones
    if (th > 0.7) I.poly([[x0 - 3, top], [x1 + 3, top], [(x0 + x1) / 2, top - (x1 - x0) * 1.6]], D[1]);
    else for (let x = x0; x < x1; x += 6) I.rect(x, top - 4, 3, 4, D[1]);
    for (let j = 0; j < 5; j++) { const wy = top + 14 + j * 26, wx = Math.round(lerp(x0 + 3, x1 - 6, hash(j, x0, seed))); if (wy < h * 0.8 && hash(j, x1, seed) > 0.45) { I.rect(wx, wy, 2, 4, C('#e2684e')); I.rect(wx, wy, 2, 2, C('#ffc23c')); } }
  }
  return I;
}
// cut stone: courses of ashlar, each block with a lit top edge and a dark joint under and right
export function ashlar(I, x0, y0, x1, y1, Rr = R.stone, o = {}) {
  const ch = o.course || 16, v0 = o.v ?? 0.4;
  for (let y = y0; y < y1; y++) {
    const row = Math.floor((y - y0) / ch), yy = (y - y0) % ch, off = row & 1 ? (o.bw || 32) / 2 : 0;
    for (let x = x0; x < x1; x++) {
      const bx = Math.floor((x - x0 + off) / (o.bw || 32)), xx = (x - x0 + off) % (o.bw || 32), f = hash(bx, row, o.seed || 5);
      let v = v0 + (f - 0.5) * 0.08 + (o.shade ? o.shade(x, y) : 0);
      if (yy === ch - 1 || xx === (o.bw || 32) - 1) v -= 0.14; else if (yy === 0) v += 0.06;
      I.px(x, y, tone(Rr, v));
    }
  }
}
// the gallery the teeth hang in, a run of timber over the yard: posts, a beam, the slot and the chains
export function gallery(w, h) {
  const I = new Img(w, h), Wd = R.wood, Ir = R.iron;
  I.rect(0, 0, w, h - 10, Wd[1]);
  for (let x = 0; x < w; x += 20) { I.rect(x, 0, 4, h - 10, Wd[2]); I.rect(x, 0, 1, h - 10, Wd[3]); }
  I.rect(0, h - 14, w, 6, Wd[3]); I.rect(0, h - 14, w, 1, Wd[4]); I.rect(0, h - 9, w, 2, Wd[0]);
  // the slot: a dark mouth in the floor of the gallery with iron cheeks
  const sx = w / 2 - 28; I.rect(sx, h - 16, 56, 16, C('#04030c')); I.rect(sx - 3, h - 16, 3, 16, Ir[3]); I.rect(sx + 56, h - 16, 3, 16, Ir[3]); I.rect(sx - 3, h - 16, 62, 2, Ir[4]);
  for (const cx of [sx + 10, sx + 46]) for (let y = 0; y < h - 16; y += 4) I.rect(cx, y, 2, 3, Ir[(y >> 2) & 1 ? 2 : 3]);
  return I;
}
// a brazier's glow is the game's; this is the wall's crenellated top: merlons on a parapet, with arrow loops
export function battlement(I, x0, x1, y, Rr = R.stone) {
  ashlar(I, x0, y, x1, y + 22, Rr, { v: 0.36, bw: 24, course: 11 });
  for (let x = x0; x < x1; x += 28) { ashlar(I, x, y - 20, Math.min(x1, x + 16), y, Rr, { v: 0.4, bw: 16, course: 10 }); I.rect(x + 7, y - 15, 2, 9, R.deep[0]); }
  I.rect(x0, y + 22, x1 - x0, 3, Rr[1]);
}
export function bake(list) { const A = new Atlas(2048); for (const [k, img, ox, oy] of list) A.add(k, img, { ox, oy }); return A; }

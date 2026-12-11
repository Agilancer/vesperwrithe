// Props, pickups and effects: everything small that moves, burns, drops or splatters.
import { Img, C, grid, clamp, lerp, hash, vnoise, bayer, rng, Atlas } from './px.mjs';
import { Frame, ribbon, cyl } from './rig.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, INK } from './palette.mjs';
import { WEAPONS } from './hero.mjs';

const idx = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
const I = E.iron, G = E.gold, FL = E.flame, B = E.blood;

// a flame: teardrop that leans and licks; n frames
function flame(w, h, frames, seed) {
  return Array.from({ length: frames }, (_, f) => { const img = new Img(w + 4, h + 2), t = f / frames;
    for (let y = 0; y < h; y++) { const v = 1 - y / h, lean = Math.sin(t * Math.PI * 2 + v * 3) * v * 1.6, half = (w / 2) * Math.pow(Math.sin(Math.min(1, (1 - v) * 1.25) * Math.PI * 0.86), 0.8) * (0.86 + 0.14 * Math.sin(t * Math.PI * 4 + y));
      for (let x = 0; x < w + 4; x++) { const d = Math.abs(x + 0.5 - (w / 2 + 2 + lean)); if (d > half) continue; const k = d / Math.max(0.5, half), core = (1 - k) * (0.5 + (1 - v) * 0.6) + (hash(x, y + f * 3, seed) - 0.5) * 0.12; img.px(x, y, idx(FL, core > 0.82 ? 5 : core > 0.62 ? 4 : core > 0.42 ? 3 : core > 0.24 ? 2 : v > 0.7 ? 0 : 1)); } }
    return img; });
}
// dithered light pool, drawn additively by the game
function glow(r, col) { const img = new Img(r * 2, r * 2); img.fill(0, 0, r * 2 - 1, r * 2 - 1, (x, y) => { const d = Math.hypot(x + 0.5 - r, y + 0.5 - r) / r; if (d >= 1) return 0; const v = (1 - d) * (1 - d); return bayer(x, y) < v * 1.25 ? col[v > 0.5 ? 2 : v > 0.2 ? 1 : 0] : 0; }); return img; }

export function bakeProps(atlas = new Atlas(1024)) {
  const meta = { anims: {}, icons: {} }, A = (name, imgs, ox, oy, dur = 5) => { meta.anims[name] = { frames: imgs.map((im, i) => { const k = `${name}_${i}`; atlas.add(k, im, { ox: typeof ox === 'function' ? ox(im) : ox, oy: typeof oy === 'function' ? oy(im) : oy }); return k; }), dur }; };
  const one = (name, img, ox, oy) => atlas.add(name, img, { ox, oy });
  A('flame', flame(5, 9, 6, 1), (im) => im.w >> 1, (im) => im.h, 5);
  A('fire', flame(13, 19, 8, 2), (im) => im.w >> 1, (im) => im.h, 4);
  // candle stand: wrought iron, three feet, a drip tray
  { const img = new Img(15, 30); for (let y = 6; y < 28; y++) { img.px(7, y, I[y % 7 === 0 ? 5 : 3]); img.px(8, y, I[1]); } for (let i = 0; i < 5; i++) { img.px(7 - i, 25 + Math.min(4, i), I[3]); img.px(8 + i, 25 + Math.min(4, i), I[2]); } for (let i = 3; i < 12; i++) { img.px(i, 6, I[5]); img.px(i, 7, I[2]); } for (const y of [12, 18]) { img.px(6, y, I[4]); img.px(9, y, I[3]); img.px(6, y + 1, I[2]); img.px(9, y + 1, I[1]); }
    for (let y = 1; y < 6; y++) { img.px(6, y, C('#f2e6c8')); img.px(7, y, C('#f2e6c8')); img.px(8, y, C('#b9aa86')); } img.px(6, 5, C('#f2e6c8')); img.px(5, 5, C('#d8caa4')); one('candlestand', img, 7, 30); }
  // brazier: iron basket on a tripod
  { const img = new Img(22, 30); for (let y = 0; y < 9; y++) { const hw = 10 - Math.floor(y * 0.6); for (let x = 11 - hw; x < 11 + hw; x++) img.px(x, y, y === 0 ? I[5] : (x + y) % 3 === 0 ? I[1] : idx(I, 3 + (x > 12 ? 1 : x < 6 ? -1 : 0))); } for (let y = 9; y < 30; y++) { const s = (y - 9) * 0.34; img.px(11 - 3 - s, y, I[3]); img.px(11 + 2 + s, y, I[2]); img.px(11, y, y < 22 ? I[4] : 0 || I[2]); } for (let x = 6; x < 16; x++) img.px(x, 19, I[x % 3 ? 3 : 4]); one('brazier', img, 11, 30); }
  // chest: closed and thrown open
  for (const open of [0, 1]) { const img = new Img(24, 22), W = E.wood; const body = (y0, h) => { for (let y = 0; y < h; y++) for (let x = 1; x < 23; x++) img.px(x, y0 + y, idx(W, (x % 7 === 0 ? 1 : 3 + (x > 14 ? 1 : 0)) - (y > h - 3 ? 1 : 0) + (y === 0 ? 1 : 0))); for (const x of [1, 2, 11, 12, 21, 22]) for (let y = 0; y < h; y++) img.px(x, y0 + y, idx(G, 2 + (x % 2) + (y === 0 ? 1 : 0))); };
    body(12, 10); if (!open) { for (let y = 0; y < 7; y++) { const inset = y < 2 ? 2 - y : 0; for (let x = 1 + inset; x < 23 - inset; x++) img.px(x, 5 + y, idx(W, (x % 7 === 0 ? 1 : 4 + (x > 14 ? 1 : 0)) - (y > 4 ? 1 : 0) + (y === 0 ? 1 : 0))); for (const x of [1, 2, 11, 12, 21, 22]) if (x >= 1 + inset && x < 23 - inset) img.px(x, 5 + y, idx(G, 3 + (y === 0 ? 1 : 0))); } img.px(11, 12, G[5]); img.px(12, 12, G[4]); img.px(11, 13, G[2]); img.px(12, 13, G[2]); }
    else { for (let y = 0; y < 9; y++) for (let x = 3; x < 23; x++) img.px(x, 2 + y, idx(W, y < 2 ? 4 : (x % 7 === 0 ? 0 : 1 + (y > 6 ? 1 : 0)))); for (const x of [3, 4, 12, 13, 21, 22]) for (let y = 0; y < 9; y++) img.px(x, 2 + y, idx(G, 1 + (y < 2 ? 2 : 0))); for (let x = 3; x < 21; x++) { img.px(x, 11, G[4 + (x % 5 === 0 ? 1 : 0)]); img.px(x, 12, G[x % 4 === 0 ? 5 : 3]); } }
    img.outline(INK); one(`chest_${open}`, img, 12, 22); }
  // coin (spins), blood vial, the purple-ribboned relic that marks a weapon pickup
  A('coin', [5, 4, 2, 4].map((w, f) => { const img = new Img(7, 7); for (let y = 0; y < 5; y++) for (let x = 0; x < w; x++) { const hw = w / 2, dx = x + 0.5 - hw, dy = y - 2, r = Math.abs(dx) / hw + Math.abs(dy) / 2.6; if (r > 1.25) continue; img.px(3 - Math.floor(hw) + x + (w === 4 ? 0 : 0), 1 + y, idx(G, f === 2 ? 4 : 3 + (dy < 0 ? 1 : -1) + (dx < 0 ? 1 : 0))); } img.outline(INK); return img; }), 3, 7, 5);
  { const img = grid(`
      ..ww..
      ..gg..
      .kwwk.
      krRrrk
      kRrrrk
      kRrrdk
      krrddk
      .kddk.`, { w: C('#cfe0ee'), g: G[3], k: INK, r: B[3], R: C('#ff7a6a'), d: B[2] }); one('vial', img, 3, 8); }
  // weapon icons: the real sprites, laid at a slant
  for (const [id, wp] of Object.entries(WEAPONS)) { const F = new Frame(64, 64, 16, 48), a = wp.len > 22 ? 52 : 45, r = (a * Math.PI) / 180, u = [Math.cos(r), -Math.sin(r)], n = [u[1], -u[0]]; F.part((L) => wp.draw(L, F.P([4, -4]), u, n)); F.finish({ selout: false }); one(`icon_${id}`, F.img, F.ox, F.oy); meta.icons[id] = `icon_${id}`; }
  // the earth breaking where one claws up: clods thrown, a mound left
  A('mound', Array.from({ length: 6 }, (_, f) => { const img = new Img(36, 22), r = rng(40 + f), t = f / 5, R = E.earth; const hgt = f < 4 ? 2 + f * 1.6 : 7 - (f - 3) * 1.2; for (let x = 0; x < 36; x++) { const d = Math.abs(x - 18) / (10 + f * 1.4), h = Math.round(hgt * Math.max(0, 1 - d * d) + (hash(x, f, 3) > 0.7 ? 1 : 0)); for (let j = 0; j < h; j++) img.px(x, 21 - j, idx(R, 2 + (j === h - 1 ? 2 : j > h - 3 ? 1 : 0) + (x > 20 ? 1 : 0) - (hash(x >> 1, j, 5) > 0.7 ? 1 : 0))); }
    if (f > 0 && f < 5) for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.2 + r() * 0.6), d = t * (10 + r() * 14), x = 18 + Math.cos(a) * d, y = 20 + Math.sin(a) * d + t * t * 14; img.rect(x, y, 2, 2, idx(R, 3 + (r() > 0.5 ? 1 : 0))); img.px(x, y + 1, R[1]); } return img; }), 18, 22, 5);
  A('dust', Array.from({ length: 5 }, (_, f) => { const img = new Img(20, 12), c = [C('#8a90ac'), C('#5d6485'), C('#3d4266')]; for (const [dx, k] of [[-4 - f, 0], [4 + f, 1], [0, 2]]) img.ellipse(10 + dx, 9 - f * 0.9 - k, 3.4 - f * 0.5 + k * 0.4, 2.8 - f * 0.45, (x, y, u, v) => (hash(x, y, f) < f * 0.16 ? 0 : c[v < -0.2 ? 0 : v < 0.5 ? 1 : 2])); return img; }), 10, 12, 4);
  // hit spark: a four-point star that opens and thins
  A('spark', Array.from({ length: 4 }, (_, f) => { const s = 21, img = new Img(s, s), c = 10, L = [3, 7, 9, 6][f], col = [C('#ffffff'), C('#cfeeff'), C('#8fb4ee'), C('#5b63c8')]; for (let i = -L; i <= L; i++) { const k = Math.abs(i) / L, t = k > 0.7 ? 2 : k > 0.35 ? 1 : 0; img.px(c + i, c, col[Math.min(3, t + (f > 2 ? 1 : 0))]); img.px(c, c + i, col[Math.min(3, t + (f > 2 ? 1 : 0))]); if (Math.abs(i) < L * 0.6) { img.px(c + Math.round(i * 0.7), c + Math.round(i * 0.7), col[Math.min(3, t + 1)]); img.px(c + Math.round(i * 0.7), c - Math.round(i * 0.7), col[Math.min(3, t + 1)]); } } if (f < 2) img.rect(c - 1, c - 1, 3, 3, col[0]); return img; }), 10, 10, 3);
  // blood: a burst for every hit, and splats that stay on the ground and walls
  A('burst', Array.from({ length: 5 }, (_, f) => { const s = 34, img = new Img(s, s), r = rng(7), c = 17; for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, sp = 4 + r() * 12, d = sp * Math.pow((f + 1) / 5, 0.7), x = c + Math.cos(a) * d, y = c + Math.sin(a) * d + f * f * 0.3, sz = r() > 0.7 ? 2 : 1; if (f === 4 && r() > 0.5) continue; img.rect(x, y, sz, sz, idx(B, 3 - (f > 2 ? 1 : 0) - (r() > 0.6 ? 1 : 0))); if (f < 2) img.px(x - Math.cos(a), y - Math.sin(a), B[2]); } if (f < 2) img.ellipse(c, c, 4 - f, 3 - f, (x, y, u, v) => B[v < -0.2 ? 3 : 2]); return img; }), 17, 17, 3);
  for (let v = 0; v < 6; v++) { const w = 22 + v * 3, img = new Img(w, 9); for (let x = 0; x < w; x++) { const d = Math.abs(x - w / 2) / (w / 2), h = (1 - d * d) * (2.5 + (v % 3)) * (0.6 + vnoise(x * 0.5, v, 3) * 0.9); for (let j = 0; j < h; j++) img.px(x, 8 - j, idx(B, j === Math.floor(h) ? 2 : 1 - (hash(x >> 1, j, v) > 0.7 ? 1 : 0))); if (hash(x, v, 9) > 0.86) img.px(x + (x < w / 2 ? -2 : 2), 8, B[2]); } one(`splat_${v}`, img, w >> 1, 9); }
  for (let v = 0; v < 3; v++) { const img = new Img(14, 22), r = rng(v + 3); img.ellipse(7, 5, 4 + v, 3.2, (x, y, a, b) => B[b < -0.3 ? 2 : 1]); for (let i = 0; i < 3 + v; i++) { const x = 3 + Math.floor(r() * 9), l = 4 + Math.floor(r() * 12); for (let j = 0; j < l; j++) img.px(x, 6 + j, B[j === l - 1 ? 3 : j > l - 3 ? 2 : 1]); } one(`wallsplat_${v}`, img, 7, 4); }
  // light pools
  one('glow_warm', glow(40, [C('#3a1408'), C('#7a3010'), C('#c86a1c')]), 40, 40);
  one('glow_small', glow(22, [C('#3a1408'), C('#7a3010'), C('#c86a1c')]), 22, 22);
  one('glow_cold', glow(30, [C('#0c1438'), C('#1c2c6a'), C('#3858a8')]), 30, 30);
  // the black iron seal over a barred way
  { const img = new Img(18, 80); for (let y = 0; y < 80; y++) for (let x = 0; x < 18; x++) { const bar = x % 6 < 2, band = y % 20 < 3; img.px(x, y, bar ? idx(I, 3 + (x % 6 === 0 ? 1 : -1)) : band ? idx(I, y % 20 === 0 ? 4 : 2) : (bayer(x, y) < 0.5 ? C('#0a0612') : 0)); } for (const y of [28, 48]) img.ellipse(9, y, 5, 5, (x, yy, u, v) => idx(E.glassR, u * 0.5 - v * 0.5 > 0.2 ? 3 : u * u + v * v > 0.6 ? 0 : 2)); one('seal', img, 9, 80); }
  // bat: a ragged flutter for the eaves
  A('bat', [0, 1, 2, 1].map((f) => { const img = new Img(21, 13), c = [C('#1a1430'), C('#2e2650'), C('#4a4274')]; const wy = [-4, 0, 4][f]; for (const s of [-1, 1]) for (let i = 1; i < 10; i++) { const y = 6 + Math.round((wy * i) / 9) - (i > 5 ? Math.round((i - 5) * Math.sign(wy) * 0.3) : 0), h = Math.max(1, 4 - Math.abs(i - 4) * 0.6); for (let j = 0; j < h; j++) img.px(10 + s * i, y + j, c[j === 0 ? 2 : 1]); if (i % 3 === 0) img.px(10 + s * i, y + Math.ceil(h), c[1]); } img.rect(9, 4, 3, 5, c[1]); img.px(9, 3, c[1]); img.px(11, 3, c[1]); img.px(9, 5, C('#ff5a3a')); img.px(11, 5, C('#ff5a3a')); img.outline(INK); return img; }), 10, 6, 5);
  return { atlas, meta };
}

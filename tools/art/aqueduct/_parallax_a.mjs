// Aqueduct parallax, part A: arcades, sluice wall, weir, cistern, pump room.
import { Tx, at, lit, pool, shade, hash, W, bricks, bayer, E, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, vn, ashlar, tide, moss, lime, weep, archHole, water, reflect, thread, shaft, reed, reedClump, band, timber, bolt, rust, walk, fillAll, gradient, cresset } from './_parallax_kit.mjs';

const clone = (T) => { const c = new Tx(T.h); c.d.set(T.d); return c; };
// the wet stone quay a strip stands on: flags with a worn lit lip and a dark seam; h rows from y0
function quay(T, y0, h = 12) { for (let y = y0; y < y0 + h; y++) for (let x = 0; x < W; x++) { const r = y - y0; let t = r === 0 ? 5 : r === 1 ? 4 : 3.2 - r * 0.12; const k = Math.floor((x + (r < 6 ? 0 : 20)) / 40), seam = (x + (r < 6 ? 0 : 20)) % 40;
  if (r === 6) t = 2; else if (seam === 0 && r !== 0) t = 1.6; else if (hash(k, r < 6 ? 0 : 1, 3) < 0.2) t -= 0.7; T.px(x, y, at(St, t)); } }
// a cornice/coping: a lit top course, a shadowed band under it
function coping(T, y, h = 8) { for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) { const t = j === 0 ? 5.4 : j < h - 3 ? 4 : j === h - 3 ? 2.6 : 1.4; T.px(x, y + j, at(St, t - (x % 64 === 0 ? 1 : 0))); } }

// 1: a round-arched arcade over the channel
export function arcadeChannel() {
  const H = 208, T = new Tx(H), wl = 168;
  // far void: a lighter far arcade glimpsed through the main arches
  gradient(T, 0, wl, St, 0.6, 2.2, 7);
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; archHole(T, cx, 104, 18, 168, (x, y) => at(St, 0.8 + (y > 130 ? 0.6 : 0)), { t: 5, b: 2.2, n: 7 }); }
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; for (let y = 104; y < 168; y++) for (let x = cx - 18; x < cx + 18; x++) if (hash(x >> 2, y >> 2, 1) < 0.0) T.px(x, y, 0); }
  water(T, wl - 36, wl, { seed: 3 }); reflect(T, wl - 36, wl);
  const bg = clone(T);
  ashlar(T, 0, 0, W, wl, 3.1, { bw: 32, bh: 12, seed: 6 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, 92, 46, wl, (x, y) => bg.get(x, y), { t: 10, b: 3.6, n: 11, key: true }); }
  coping(T, 0, 10); shade(T, 0, 10, W, 14, 1);
  moss(T, 0, 8, W, wl, { th: 0.72, seed: 4 }); lime(T, 0, 40, W, wl, { th: 0.82 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; weep(T, cx - 70 + 4, 30, 90); weep(T, cx - 59, 60, 120); }
  tide(T, 0, W, wl - 14, wl, { weed: true });
  quay(T, wl, H - wl); pool(T, 400, 70, 60, 60, 2);
  return T; }

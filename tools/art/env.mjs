// Environment painters: masonry, earth, foliage, architecture and props, all drawn on the pixel grid from the
// master ramps. Rooms are painted from their collision grids so the art and the footing always agree.
import { Img, C, clamp, lerp, pick, hash, vnoise, fbm, bayer, rng, mix } from './px.mjs';
import { ENV as E, INK } from './palette.mjs';

const idx = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];

// ---------------------------------------------------------------- masonry
// coursed blocks. o: base (ramp index), bh, bw, seed, shade(x,y) -> index offset, mask(x,y), rough (0..1)
export function blocks(img, x0, y0, w, h, R, o = {}) {
  const bh = o.bh || 8, bw = o.bw || 16, base = o.base ?? 3, seed = o.seed || 1, sh = o.shade || (() => 0), mask = o.mask, rough = o.rough ?? 0.5;
  const gy0 = o.gy ?? y0; // courses align to a global origin so neighbouring calls line up
  for (let y = y0; y < y0 + h; y++) {
    const j = Math.floor((y - gy0) / bh), ly = (((y - gy0) % bh) + bh) % bh, off = Math.floor(hash(j, seed) * bw);
    for (let x = x0; x < x0 + w; x++) {
      if (mask && !mask(x, y)) continue;
      // irregular widths: each course is cut by its own jittered joints
      let gx = x + off, cell = Math.floor(gx / bw), lx = gx - cell * bw; const jit = Math.floor((hash(cell, j, seed) - 0.5) * bw * 0.5), jitP = Math.floor((hash(cell - 1, j, seed) - 0.5) * bw * 0.5);
      if (lx < jitP + 0) { cell -= 1; lx += bw; } // falls into the previous stone's overhang
      const left = lx - (hash(cell - 1, j, seed) - 0.5 > 0 ? jitP : jitP), bwc = bw + jit - jitP; let u = lx - jitP; if (u < 0) u = 0;
      const tone = base + (hash(cell, j, seed + 5) < 0.22 ? -1 : hash(cell, j, seed + 5) > 0.86 ? 1 : 0) + sh(x, y);
      let t = tone;
      if (ly === bh - 1 || u >= bwc - 1) t = tone - 2;                    // joint
      else if (ly === 0 || u === 0) t = tone + 1;                          // lit arris
      else if (ly === bh - 2 || u >= bwc - 2) t = tone - 1;                // shaded arris
      else {
        // weathering: soft clusters, never single-pixel noise
        const n = vnoise(x * (bh > 10 ? 0.13 : 0.2), y * (bh > 10 ? 0.2 : 0.34), seed + cell * 7 + j * 13);
        if (n > 0.82 - rough * 0.08) t = tone + 1; else if (n < 0.2 + rough * 0.06) t = tone - 1;
        if (hash(cell, j, seed + 9) > 0.93) { const cx = Math.floor(hash(cell, j, seed + 11) * (bwc - 6)) + 3, cyy = 2 + Math.floor(hash(cell, j, seed + 12) * Math.max(1, bh - 5)); const dx = u - cx, dy = ly - cyy; if (Math.abs(dx + dy) <= 0 && Math.abs(dx) < 3) t = tone - 2; else if (Math.abs(dx + dy - 1) <= 0 && Math.abs(dx) < 3) t = tone + 1; } // a chip or hairline
      }
      img.px(x, y, idx(R, t));
    }
  }
}
// big dressed ashlar with a drafted margin: gatehouse, plinths
export const ashlar = (img, x, y, w, h, R, o = {}) => blocks(img, x, y, w, h, R, { bh: 16, bw: 28, rough: 0.7, ...o });

// vertical cylinder shading for shafts: returns ramp offset for u in [0,1] across the width (lit from the right-front)
const cylTone = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 0);

export function column(img, cx, yTop, yBot, w, R, o = {}) {
  const base = o.base ?? 4, x0 = Math.round(cx - w / 2), fl = o.flutes ?? Math.max(3, Math.round(w / 4));
  for (let y = yTop; y < yBot; y++) for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w; let t = base + cylTone(u);
    const f = (i * fl / w) % 1; if (w >= 10 && f < 1 / (w / fl) && i > 1 && i < w - 2) t -= 1; // flute shadow
    if (o.shade) t += o.shade(x0 + i, y);
    img.px(x0 + i, y, idx(R, t));
  }
  // drum joints
  for (let y = yTop + (o.drum || 40); y < yBot - 8; y += o.drum || 40) for (let i = 0; i < w; i++) { img.px(x0 + i, y, idx(R, base - 2 + (o.shade ? o.shade(x0 + i, y) : 0))); img.px(x0 + i, y + 1, idx(R, base + cylTone((i + 0.5) / w) + 1 + (o.shade ? o.shade(x0 + i, y) : 0))); }
  const mould = (y, ww, hh, lift) => { const xx = Math.round(cx - ww / 2); for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww; img.px(xx + i, y + j, idx(R, base + lift + cylTone(u) + (j === 0 ? 1 : j === hh - 1 ? -2 : 0) + (o.shade ? o.shade(xx + i, y + j) : 0))); } };
  // capital: abacus, echinus, necking; base: torus, plinth
  mould(yTop, w + 8, 3, 1); mould(yTop + 3, w + 5, 3, 0); mould(yTop + 6, w + 2, 2, -1); mould(yTop + 9, w + 2, 1, 1);
  mould(yBot - 9, w + 2, 2, 0); mould(yBot - 7, w + 5, 3, 0); mould(yBot - 4, w + 8, 4, 1);
}

// pointed (gothic) arch test: inside the opening of width w and total height h whose base is at (cx, yb)
export const inArch = (x, y, cx, yb, w, h, k = 0.95) => {
  const hw = w / 2, dx = Math.abs(x + 0.5 - cx), dy = yb - (y + 0.5); if (dy < 0 || dx > hw) return false;
  // two arcs struck from beyond the opposite springing points: the further out, the sharper the point
  const r = w * k, ox = hw - r, spring = h - Math.sqrt(r * r - ox * ox); if (dy <= spring) return true;
  const ex = dx - ox, ey = dy - spring; return ex * ex + ey * ey <= r * r && dy <= h;
};

// ---------------------------------------------------------------- ground
export function earth(img, x0, y0, w, h, o = {}) {
  const R = E.earth, seed = o.seed || 3;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    if (o.mask && !o.mask(x, y)) continue;
    const d = (y - (o.topAt ? o.topAt(x) : o.top ?? y0)) / 40, n = fbm(x * 0.09, y * 0.16, seed, 3);
    let t = 3.4 - d * 2.2 + (n - 0.5) * 2.6;
    // strata: darker seams that wander
    if (Math.abs(((y + Math.round(vnoise(x * 0.05, 0, seed) * 9)) % 13) - 6) < 1 && n > 0.4) t -= 1;
    img.px(x, y, idx(R, t));
  }
  // buried stones
  const r = rng(seed * 77 + x0);
  for (let i = 0; i < (w * h) / 900; i++) { const cx = x0 + r() * w, cy = y0 + 6 + r() * (h - 8), rx = 2 + r() * 3.5, ry = 1.5 + r() * 2; if (o.mask && !o.mask(cx | 0, cy | 0)) continue; img.ellipse(cx, cy, rx, ry, (x, y, u, v) => (o.mask && !o.mask(x, y) ? 0 : idx(E.stone, 2 + (v < -0.3 ? 2 : v < 0.3 ? 1 : 0) + (u > 0.2 ? 0 : -1)))); }
}
// a grass lip along y (the walking line): mat, blades, and roots dripping into the soil
export function grassTop(img, x0, x1, y, o = {}) {
  const R = E.grass, seed = o.seed || 5;
  for (let x = x0; x < x1; x++) {
    const n = vnoise(x * 0.3, 0, seed), drip = 2 + Math.floor(n * 3) + (hash(x, seed) > 0.8 ? 2 : 0);
    for (let j = 0; j < drip; j++) img.px(x, y + j, idx(R, j === 0 ? 4 : j === 1 ? 3 : j < drip - 1 ? 2 : 1));
    if (hash(x, seed + 2) > 0.45) { const hgt = 1 + Math.floor(hash(x, seed + 3) * (o.tall || 3)); for (let j = 1; j <= hgt; j++) img.px(x + (j > 2 && hash(x, seed + 4) > 0.5 ? 1 : 0), y - j, idx(R, j === hgt ? 5 : 4 - (hash(x, j, seed) > 0.6 ? 1 : 0))); }
  }
}
export function cobbles(img, x0, x1, y, hgt = 5, o = {}) {
  const R = E.stone, r = rng((o.seed || 9) + x0); let x = x0;
  while (x < x1) { const w = 5 + Math.floor(r() * 5), t = 3 + Math.floor(r() * 3); for (let i = 0; i < w && x + i < x1; i++) for (let j = 0; j < hgt; j++) { const edge = i === w - 1 || j === hgt - 1; img.px(x + i, y + j, idx(R, edge ? t - 2 : j === 0 ? t + 1 : (i === 0 ? t : t - (j > 2 ? 1 : 0)))); } x += w; }
}
// stone steps climbing right (dir = 1) or left (-1) inside one 16 px tile: four 4 px risers
export function stairTile(img, x, y, dirn, R, base = 4) {
  for (let s = 0; s < 4; s++) { const sx = dirn > 0 ? x + s * 4 : x + 12 - s * 4, sy = y + 12 - s * 4; for (let j = 0; j < 16 - (12 - s * 4) + 0; j++) for (let i = 0; i < 4; i++) { const yy = sy + j; if (yy >= y + 16) break; const lit = dirn > 0 ? i === 0 : i === 3; img.px(sx + i, yy, idx(R, j === 0 ? base + 2 : j === 1 ? base + 1 : lit ? base - 2 : base - 1 - (j > 6 ? 1 : 0))); } }
}

// ---------------------------------------------------------------- foliage
// a bare tree: recursive limbs tapering to twigs. col(depth, side) picks the tone
export function deadTree(img, x, y, o = {}) {
  const r = rng(o.seed || 1), R = o.ramp || E.bark, lit = o.lit ?? 1;
  const branch = (bx, by, a, l, w, d) => {
    const steps = Math.ceil(l); let px = bx, py = by, an = a;
    for (let i = 0; i < steps; i++) { an += (r() - 0.5) * 0.22 + (d > 0 ? Math.sin(i * 0.3) * 0.03 : 0); px += Math.cos(an); py += Math.sin(an); const ww = Math.max(1, w * (1 - (i / steps) * 0.45)); for (let k = -ww / 2; k < ww / 2; k++) { const u = (k + ww / 2) / ww; img.px(px + k, py, idx(R, lit ? (u > 0.72 ? 3 + (o.rim || 0) : u > 0.4 ? 2 : 1) : (o.flat ?? 1))); } }
    if (d < (o.depth || 5) && w > 0.8) { const n = d === 0 ? 3 : 2; for (let i = 0; i < n; i++) branch(px, py, an + (i - (n - 1) / 2) * (0.7 + r() * 0.4) + (r() - 0.5) * 0.3, l * (0.62 + r() * 0.16), w * 0.62, d + 1); if (d > 0 && r() > 0.5) branch(lerp(bx, px, 0.5), lerp(by, py, 0.5), an + (r() > 0.5 ? 1 : -1) * 0.9, l * 0.5, w * 0.4, d + 2); }
  };
  branch(x, y, -Math.PI / 2 + (o.lean || 0), o.h || 44, o.w || 6, 0);
}
// a fir as stacked ragged tiers; used for silhouettes with a moon rim
export function fir(img, x, yb, h, R, o = {}) {
  const r = rng(o.seed || 1), tiers = Math.max(4, Math.round(h / 9)), w0 = h * (o.fat || 0.34);
  for (let t = 0; t < tiers; t++) { const ty = yb - h + (t / tiers) * h * 0.92, th = h / tiers * 1.7, tw = w0 * ((t + 1.2) / tiers); for (let j = 0; j < th; j++) { const ww = tw * (j / th) + 1, jag = Math.floor(r() * 3); for (let i = -ww - jag; i <= ww + jag; i++) { const edge = i > ww * 0.45, top = j < 2; img.px(x + i, ty + j, idx(R, (o.base ?? 1) + (edge && top ? 2 : edge || (top && i > -ww * 0.2) ? 1 : 0) - (i < -ww * 0.5 ? 1 : 0))); } } }
  img.rect(x - 1, yb - h * 0.12, 2, h * 0.12 + 1, idx(R, 0));
}

// ---------------------------------------------------------------- sky
export function sky(w, h) {
  const img = new Img(w, h), R = E.sky;
  img.fill(0, 0, w - 1, h - 1, (x, y) => pick(R, Math.pow(y / h, 1.5) * 0.86 + 0.02, x, y, 1.1));
  const r = rng(42); for (let i = 0; i < 90; i++) { const x = (r() * w) | 0, y = (r() * r() * h * 0.8) | 0, b = r(); img.px(x, y, b > 0.86 ? C('#f4f6ff') : b > 0.5 ? C('#aab4e0') : C('#6470a8')); if (b > 0.95) { img.px(x - 1, y, C('#6470a8')); img.px(x + 1, y, C('#6470a8')); img.px(x, y - 1, C('#6470a8')); img.px(x, y + 1, C('#6470a8')); } }
  return img;
}
export function moon(r = 27) {
  const s = r * 2 + 44, img = new Img(s, s), c = s / 2, M = E.moon;
  // halo: rings that break up with distance
  img.fill(0, 0, s - 1, s - 1, (x, y) => { const d = Math.hypot(x + 0.5 - c, y + 0.5 - c) - r; if (d < 0 || d > 21) return 0; const v = 1 - d / 21; return bayer(x, y) < v * v * 0.9 ? (v > 0.72 ? C('#5a6aa8') : v > 0.4 ? C('#3a4a84') : C('#2a3468')) : 0; });
  img.ellipse(c, c, r, r, (x, y, u, v) => { const lim = u * 0.5 - v * 0.62, n = fbm(x * 0.13, y * 0.13, 7, 3); let t = lim > -0.25 ? 3 : lim > -0.62 ? 2 : 1; if (n > 0.6) t -= 1; if (n > 0.72) t -= 1; return idx(M, t); });
  return img;
}
export function clouds(w, h, seed, o = {}) {
  const img = new Img(w, h), R = E.cloud, per = (x) => ((x % w) + w) % w;
  const dens = (x, y) => { const a = fbm(per(x) * 0.012, y * 0.045, seed, 4), b = fbm((per(x) - w) * 0.012, y * 0.045, seed, 4), k = per(x) / w; const n = lerp(a, b, k * k * (3 - 2 * k)); const band = Math.exp(-Math.pow((y - h * (o.at ?? 0.5)) / (h * (o.spread ?? 0.3)), 2)); return n * 0.75 + band * 0.42; };
  img.fill(0, 0, w - 1, h - 1, (x, y) => { const d = dens(x, y), th = o.th ?? 0.72; if (d < th) return 0; const up = dens(x + 2, y - 3); const t = up < th ? 4 + (dens(x + 4, y - 5) < th - 0.02 ? 1 : 0) : d > th + 0.14 ? 1 : d > th + 0.07 ? 2 : 3; return idx(R, t + (o.lift || 0)); });
  return img;
}
// a ridge of firs for the parallax bands
export function treeline(w, h, seed, o = {}) {
  const img = new Img(w, h), r = rng(seed), R = o.ramp, hill = (x) => h - (o.ground ?? 30) - Math.sin((x / w) * Math.PI * 2 + seed) * (o.roll ?? 8) - Math.sin((x / w) * Math.PI * 6 + seed * 2) * (o.roll ?? 8) * 0.35;
  for (let x = 0; x < w; x++) for (let y = Math.round(hill(x)); y < h; y++) img.px(x, y, idx(R, (o.base ?? 1) - (y - hill(x) > 10 ? 1 : 0)));
  const n = Math.round(w / (o.gap || 14)); const list = [];
  for (let i = 0; i < n; i++) list.push([(i + r() * 0.8) * (w / n), (o.hMin ?? 26) + r() * (o.hVar ?? 26), r()]);
  list.sort((a, b) => a[1] - b[1]);
  for (const [x, th, k] of list) for (const dx of [-w, 0, w]) fir(img, Math.round(x + dx), Math.round(hill(((x % w) + w) % w)) + 3, th, R, { seed: seed + (x | 0), base: o.base ?? 1, fat: 0.26 + k * 0.1 });
  if (o.mist) img.fill(0, h - o.mist, w - 1, h - 1, (x, y) => { const v = (y - (h - o.mist)) / o.mist + (vnoise(x * 0.03, y * 0.08, seed) - 0.5) * 0.5; return bayer(x, y) < v * 1.1 ? idx(E.mist, v > 0.75 ? 1 : 0) : 0; });
  return img;
}
// the castle far off on its crag
export function farCastle(w = 260, h = 190) {
  const img = new Img(w, h), R = E.sky, body = R[3], lit = R[5], dark = R[2], win = C('#f7c860'), by = h - 46;
  const crag = (x) => by + 6 - Math.max(0, 46 - Math.abs(x - w * 0.5) * 0.42) * 0 + Math.abs(x - w * 0.52) * 0.32 + vnoise(x * 0.09, 0, 3) * 10;
  for (let x = 0; x < w; x++) for (let y = Math.round(crag(x)); y < h; y++) img.px(x, y, y - crag(x) < 2 ? R[4] : (x + y * 2) % 9 < 1 && y - crag(x) < 20 ? R[2] : body);
  const tower = (x, tw, th, roof, o = {}) => { const y0 = by - th; img.rect(x, y0, tw, th + 14, body); img.rect(x + tw - Math.max(1, tw >> 2), y0, Math.max(1, tw >> 2), th + 14, lit); img.rect(x, y0, 1, th + 14, dark);
    for (let j = 0; j < roof; j++) { const ww = Math.round((tw / 2 + 1) * (1 - j / roof)); img.hline(x + tw / 2 - ww, x + tw / 2 + ww - 1, y0 - 1 - j, body); img.px(x + tw / 2 + ww - 1, y0 - 1 - j, lit); }
    if (o.crenel) for (let i = 0; i < tw; i += 4) img.rect(x + i, y0 - 2, 2, 2, body);
    const r = rng(x * 7 + th); for (let i = 0; i < (o.win ?? 2); i++) { const wx = x + 2 + Math.floor(r() * Math.max(1, tw - 4)), wy = y0 + 6 + Math.floor(r() * Math.max(1, th - 12)); img.px(wx, wy, win); img.px(wx, wy + 1, win); } };
  img.rect(40, by - 30, 180, 46, body); for (let i = 40; i < 220; i += 5) img.rect(i, by - 32, 3, 2, body);
  tower(54, 12, 58, 16); tower(76, 9, 40, 10, { win: 1 }); tower(96, 18, 92, 26, { win: 3 }); tower(122, 26, 66, 0, { crenel: 1, win: 3 }); tower(128, 12, 112, 30, { win: 2 });
  tower(156, 14, 76, 18); tower(178, 10, 50, 12, { win: 1 }); tower(196, 16, 64, 20); tower(30, 12, 24, 10, { win: 1 }); tower(216, 10, 30, 9, { win: 1 });
  // flying bridge between the keep and the east tower
  for (let x = 142; x < 156; x++) { img.px(x, by - 70 + Math.round(Math.sin(((x - 142) / 14) * Math.PI) * -2), body); img.px(x, by - 69 + Math.round(Math.sin(((x - 142) / 14) * Math.PI) * -2), dark); }
  return img;
}
export function mountains(w, h, seed) {
  const img = new Img(w, h), R = E.sky;
  const ridge = (x) => { const k = ((x % w) + w) % w / w; const a = fbm(k * 6, 1, seed, 4), b = fbm((k - 1) * 6, 1, seed, 4); return h * 0.2 + lerp(a, b, k * k * (3 - 2 * k)) * h * 0.75; };
  for (let x = 0; x < w; x++) { const top = Math.round(ridge(x)), slope = ridge(x + 1) - ridge(x - 1); for (let y = top; y < h; y++) { const d = y - top; img.px(x, y, d < 1 ? R[5] : slope > 0.2 && d < 14 + vnoise(x * 0.2, y * 0.2, seed) * 14 ? (bayer(x, y) < 0.6 ? R[4] : R[3]) : d < 30 && bayer(x, y) < 0.22 ? R[4] : R[3]); } }
  return img;
}

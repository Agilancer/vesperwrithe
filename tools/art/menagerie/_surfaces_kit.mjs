// The Menagerie's surface kit (SURF builder). Every surface is painted on a TONE CANVAS: each pixel holds a master ramp and a tone
// along it, so light, shadow, stains and wear are added as steps along the pixel's own ramp and the picture never leaves the
// palette; `img()` resolves it at the end. The canvas wraps (a torus) for surfaces; ledges use it unwrapped with alpha.
// One light from the UPPER RIGHT: tops and east faces up a step, feet and west faces down. Hard bands, clusters of 2..4 px.
// The Menagerie's materials (docs/briefs/art-menagerie.md): GRITSTONE (ENV.hall, a second bed and rebuilt work in ENV.lampstone),
// claw furrows cut cold and dark (ENV.deep), bars and chains in ENV.iron with ZOMBIE.rust, timber ENV.wood, straw ZOMBIE.ragB and
// gambeson, ring sand gambeson and fleshC, big-top red ENV.carpet 1..3 and ochre ragB 2..3 / ENV.gold 1..2 (dull), leather
// HERO.leather, dung ZOMBIE.dirt. Outline ink ENV.hall[0].
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
export { Img, hash, rng, E, Z, HP };

export const GR = E.hall, LS = E.lampstone, DP = E.deep, IR = E.iron, RU = Z.rust, WD = E.wood, OC = Z.ragB, GB = Z.gambeson, FC = Z.fleshC,
  CP = E.carpet, CPP = E.carpetPool, GD = E.gold, GL = E.glass, LT = HP.leather, DT = Z.dirt, BK = E.bark, ST = E.stone, EA = E.earth, BN = Z.bone,
  BZ = E.bronze, WA = E.water, MI = E.mist, PO = E.pool, LM = E.limeH, CR = E.creamH, SK = E.sky, HI = HP.iron, MB = E.marble, VG = E.verdigris, RG = Z.rag, BU = HP.buzz, ZH = Z.hair;
export const OL = E.hall[0];
export const idx = (R, i) => R[Math.max(0, Math.min(R.length - 1, Math.round(i)))];
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// ---- the tone canvas
export class Tx {
  constructor(w, h = w, wrapped = true) { this.w = w; this.h = h; this.wr = wrapped; this.R = new Array(w * h).fill(null); this.t = new Float32Array(w * h); this.k = new Int32Array(w * h); }
  ix(x, y) { x = Math.round(x); y = Math.round(y); if (this.wr) { x = ((x % this.w) + this.w) % this.w; y = ((y % this.h) + this.h) % this.h; return y * this.w + x; } return x >= 0 && y >= 0 && x < this.w && y < this.h ? y * this.w + x : -1; }
  set(x, y, R, t, k) { const i = this.ix(x, y); if (i < 0) return; this.R[i] = R; this.t[i] = t; if (k !== undefined) this.k[i] = k; }
  add(x, y, d) { const i = this.ix(x, y); if (i < 0 || !this.R[i]) return; this.t[i] += d; }
  re(x, y, R, d = 0) { const i = this.ix(x, y); if (i < 0 || !this.R[i]) return; this.R[i] = R; this.t[i] += d; }   // another ramp at the same step
  to(x, y, t) { const i = this.ix(x, y); if (i < 0 || !this.R[i]) return; this.t[i] = t; }
  has(x, y) { const i = this.ix(x, y); return i >= 0 && !!this.R[i]; }
  ramp(x, y) { const i = this.ix(x, y); return i < 0 ? null : this.R[i]; }
  tone(x, y) { const i = this.ix(x, y); return i < 0 ? 0 : this.t[i]; }
  tag(x, y) { const i = this.ix(x, y); return i < 0 ? -1 : this.k[i]; }
  setTag(x, y, k) { const i = this.ix(x, y); if (i >= 0) this.k[i] = k; }
  clear(x, y) { const i = this.ix(x, y); if (i >= 0) { this.R[i] = null; this.t[i] = 0; this.k[i] = 0; } }
  fill(R, t, k = 0) { for (let i = 0; i < this.R.length; i++) { this.R[i] = R; this.t[i] = t; this.k[i] = k; } return this; }
  rect(x, y, w, h, R, t, k) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, typeof R === 'function' ? R(i, j) : R, typeof t === 'function' ? t(i, j) : t, k); }
  addRect(x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.add(x + i, y + j, typeof d === 'function' ? d(i, j) : d); }
  each(f) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) f(x, y); }
  img() { const im = new Img(this.w, this.h); for (let i = 0; i < this.R.length; i++) if (this.R[i]) im.d[i] = idx(this.R[i], this.t[i]); return im; }
  copy() { const o = new Tx(this.w, this.h, this.wr); o.R = this.R.slice(); o.t.set(this.t); o.k.set(this.k); return o; }
}

// ---- periodic noise on the torus (W x H): value noise on a lattice of fx x fy cells that wraps
export function pnoise(x, y, fx, fy, seed, W, H = W) {
  const u = (x / W) * fx, v = (y / H) * fy, xi = Math.floor(u), yi = Math.floor(v), ax = u - xi, ay = v - yi;
  const h = (i, j) => hash(((i % fx) + fx) % fx, ((j % fy) + fy) % fy, seed), sx = ax * ax * (3 - 2 * ax), sy = ay * ay * (3 - 2 * ay);
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), sx), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), sx), sy);
}
// fractal: octaves double the lattice; result about 0..1
export function pfbm(x, y, fx, fy, seed, W, H = W, oct = 3) { let a = 0.5, v = 0, n = 0; for (let o = 0; o < oct; o++) { v += a * pnoise(x, y, fx << o, fy << o, seed + o * 31, W, H); n += a; a *= 0.5; } return v / n; }
// a macro tone field: broad zones of a wall a step up or down (its own seed, so no two walls fall into the same zones); hard steps
export const mottle = (seed, amp = 0.7, f = 3, S = 128) => (x, y) => { const v = pfbm(x, y, f, f, seed, S, S, 2); return v > 0.57 ? amp : v < 0.43 ? -amp : 0; };
// a smooth periodic wave field in about -1..1 (whole frequencies only, so it wraps)
export function field(seed, W, H = W, n = 4, mx = 3, my = mx) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mx), fy = Math.round((hash(k, 2, seed) * 2 - 1) * my); if (!fx && !fy) fy = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos(6.2832 * (fx * x / W + fy * y / H) + ph); return s / norm; };
}
// wrapped difference (the shortest way round the torus)
export const wd = (a, b, n) => { let d = a - b; d -= Math.round(d / n) * n; return d; };

// an irregular blot: f(x, y, e) for every pixel inside a wobbling ellipse (e 0 at the centre, 1 at the rim)
export function blot(cx, cy, rx, ry, seed, f, wob = 0.2) {
  for (let y = -ry - 3; y <= ry + 3; y++) for (let x = -rx - 3; x <= rx + 3; x++) { const dx = x / rx, dy = y / ry, a = Math.atan2(dy, dx), e = Math.hypot(dx, dy) * (1 + wob * Math.sin(a * 3 + seed) + wob * 0.6 * Math.sin(a * 5 + seed * 2.3)); if (e < 1) f(cx + x, cy + y, e, x, y); }
}
// Bresenham with a callback
export function walk(x0, y0, x1, y1, f) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy, k = 0;
  for (;;) { f(x0, y0, k++); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// the side of a stroke that faces away from the upper-right light (lit inner wall of a groove) and the side toward it, as unit steps
export function sides(dx, dy) { const n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n, toward = nx * 1 - ny * 1 > 0 ? 1 : -1, sx = nx * toward, sy = ny * toward;
  const st = Math.abs(sx) > Math.abs(sy) ? [Math.sign(sx), 0] : [0, Math.sign(sy)]; return { toward: st, away: [-st[0], -st[1]] }; }

// ---- MASONRY in courses on the torus. Course c is rows c*ch .. c*ch+ch-1, its bed joint the last row; each block's head joint
// is the column at its x. o.len [min, max] block lengths; o.dbl(c, x0, x1) true lets a block span two courses (the band of larger
// stones); o.gap min distance between joints of neighbouring courses (breaking joint). Returns { id (block per pixel, -1 joint),
// blocks [{ id, x, y, w, h }] } with x the head-joint column, the face x+1..x+w-1, rows y..y+h-2 (h = ch or 2 ch).
export function masonry(S, seed, o = {}) {
  const ch = o.ch ?? 8, H = o.H ?? S, nC = Math.round(H / ch), r = rng(seed * 7919 + 17), [lmin, lmax] = o.len ?? [12, 30], gap = o.gap ?? 3;
  const id = new Int32Array(S * H).fill(-1), blocks = [], held = Array.from({ length: nC }, () => []);   // held: spans of course c already taken by a block from c-1
  const joints = [];
  const far = (js, prev) => { if (!prev) return true; for (const a of js) for (const b of prev) if (Math.abs(wd(a, b, S)) < gap) return false; return true; };
  for (let c = 0; c < nC; c++) {
    const prev = joints[c - 1] || null, next0 = c === nC - 1 ? joints[0] : null, H = held[c];
    let lay = null;
    for (let tries = 0; tries < 80 && !lay; tries++) {
      const spans = []; // free spans [a, b) round the torus between held spans
      if (!H.length) { const x0 = Math.floor(r() * S); spans.push([x0, x0 + S]); }
      else { const hs = [...H].sort((p, q) => p[0] - q[0]); for (let k = 0; k < hs.length; k++) { const a = hs[k][1], b = k + 1 < hs.length ? hs[k + 1][0] : hs[0][0] + S; if (b - a > 0) spans.push([a, b]); } }
      const out = [], js = []; let ok = true;
      for (const [a, b] of spans) { let x = a; const len = b - a;
        if (len < lmin && H.length) { ok = false; break; }
        while (b - x > lmax) { let L = lmin + Math.floor(r() * (lmax - lmin + 1)); if (b - x - L < lmin) L = Math.floor((b - x) / 2); out.push([x, L]); js.push(((x % S) + S) % S); x += L; }
        out.push([x, b - x]); js.push(((x % S) + S) % S); }
      if (!ok) continue;
      const inner = js.filter((j) => !H.some((h) => ((j - h[1]) % S + S) % S === 0));   // joints that are not the edge of a held block
      if (tries < 60 && (!far(inner, prev) || (next0 && !far(inner, next0)))) continue;
      lay = { out, js };
    }
    if (!lay) lay = { out: [[0, S]], js: [0] };
    joints[c] = lay.js.concat(H.map((h) => ((h[0] % S) + S) % S));
    for (const [x, L] of lay.out) { const bid = blocks.length + 1, y = c * ch, x1 = x + L;
      const dbl = c + 1 < nC && o.dbl && L >= lmin && o.dbl(c, ((x % S) + S) % S, x1) && !held[c + 1].some((h) => !(x1 <= h[0] || x >= h[1]));
      const h = dbl ? ch * 2 : ch; blocks.push({ id: bid, x: ((x % S) + S) % S, y, w: L, h, c });
      if (dbl) held[c + 1].push([x, x1]); }
  }
  // the pixels: rough work leans its head joints (a block's west end cut a little out of square), lets a bed sag a pixel under part
  // of a stone and knocks the arrises round at the corners; o.rough 0 keeps it sawn-square
  const y0 = o.y0 ?? 3; for (const b of blocks) b.y += y0;   // the grid starts a few rows down, so no bed joint lies on the wrap
  const rough = o.rough ?? 0, lean = (bx, c) => { if (!rough) return 0; const q = hash(bx, c, seed + 11); return q < 0.3 ? 0 : (q - 0.65) * 1.3 * rough; };
  for (const b of blocks) { const ln0 = lean(b.x, b.c), nb = blocks.find((q) => q.c === b.c && ((q.x - b.x - b.w) % S + S) % S === 0) || b, ln1 = nb === b ? ln0 : lean(nb.x, nb.c);
    const sagA = rough && hash(b.id, 1, seed + 12) < 0.35 * rough ? Math.floor(hash(b.id, 2, seed + 12) * b.w) : -1, sagW = 3 + Math.floor(hash(b.id, 3, seed + 12) * 8);
    for (let j = 0; j < b.h; j++) { const off0 = Math.round(ln0 * (j - (b.h - 1) / 2)), off1 = Math.round(ln1 * (j - (b.h - 1) / 2));
      for (let i = off0; i < b.w + off1; i++) { const xx = ((b.x + i) % S + S) % S, yy = (b.y + j) % H; let jn = i === off0 || j === b.h - 1;
        if (sagA >= 0 && j === b.h - 2 && i >= sagA && i < sagA + sagW) jn = true;
        if (rough && (j === 0 || j === b.h - 2) && (i === off0 + 1 || i === b.w + off1 - 1) && hash(b.id, j * 7 + (i === off0 + 1 ? 1 : 2), seed + 13) < 0.55 * rough) jn = true;
        id[yy * S + xx] = jn ? -1 : b.id; } } }
  return { id, blocks, S, H, ch, seed };
}

// ---- GRITSTONE faces: each block a rough-pitched PILLOW: an irregular crown toward the upper right a step up (its rim broken by
// facets, so the edge is crisp but never a smooth curve), pitched margins down the west side and along the foot a step down, the top
// arris lit on its east two thirds, the east edge lit in broken lengths, chipped corners, quartz grains in 2 px clusters, and in
// some blocks cross-bedding laminae at the block's own slope. opt.base(b) -> [ramp, tone]; opt.mortar(x, y) -> [ramp, tone] or null
export function gritFaces(T, M, seed, opt = {}) {
  const S = M.S, H = M.H ?? M.S, info = new Map(), I = (x, y) => (((y % H) + H) % H) * S + (((x % S) + S) % S);
  for (const b of M.blocks) {
    const [R, t0] = opt.base ? opt.base(b) : [GR, 3], fw = b.w - 1, fh = b.h - 1, nf = Math.max(4, Math.min(10, Math.round((fw * fh) / 22)));
    const cu = 0.5 + hash(b.id, 81, seed) * 0.25, cv = 0.3 + hash(b.id, 82, seed) * 0.25, crw = 0.34 + hash(b.id, 83, seed) * 0.16, flat = hash(b.id, 84, seed) < (opt.flat ?? 0.18);
    const seeds = []; for (let k = 0; k < nf; k++) { const u = hash(b.id, k * 3 + 1, seed), v = hash(b.id, k * 3 + 2, seed), q = hash(b.id, k * 3 + 3, seed);
      const inC = ((u - cu) / crw) ** 2 + ((v - cv) / 0.55) ** 2 < 1; seeds.push([u * fw, v * fh, flat ? (q < 0.3 ? 1 : 0) : inC ? (q < 0.85 ? 1 : 0) : q < 0.25 ? -1 : 0]); }
    const bed = hash(b.id, 91, seed) < (opt.bedding ?? 0.4) ? (hash(b.id, 92, seed) - 0.5) * 0.8 : null, bph = hash(b.id, 93, seed) * 3;
    info.set(b.id, { R, t0, bed });
    for (let j = 0; j < fh; j++) for (let i = -5; i < fw + 5; i++) { const x = b.x + 1 + i, y = b.y + j; if (M.id[I(x, y)] !== b.id) continue;
      const W0 = M.id[I(x - 1, y)] !== b.id, E0 = M.id[I(x + 1, y)] !== b.id, N0 = M.id[I(x, y - 1)] !== b.id, S0 = M.id[I(x, y + 1)] !== b.id;
      let best = 1e9, ft = 0; for (const [sx, sy, st] of seeds) { const d = (sx - i) ** 2 + ((sy - j) * 2.2) ** 2; if (d < best) { best = d; ft = st; } }
      let t = t0 + ft + (opt.mac ? opt.mac(((x % S) + S) % S, ((y % H) + H) % H) : 0);
      const marg = W0 || (i <= 1 && hash(b.id, j, seed + 9) < 0.5);
      if (N0) t = i > fw / 3 ? t0 + 1 + (ft > 0 && i > fw * 0.6 ? 0.6 : 0) : t0;
      else if (S0) t = t0 - 1;
      else if (E0 && hash(b.id, j >> 1, seed + 5) < 0.75) t = Math.max(t, t0) + 1;
      else if (marg) t = Math.min(t, t0) - 1;
      if (bed !== null && j > 0 && j < fh - 1 && i > 1 && i < fw - 1 && ft <= 0) { const l = (j + i * bed + bph) % 3.4; if (l < 0.9 && hash((b.id * 13 + i) >> 2, j, seed + 7) < 0.6) t -= 1; }
      T.set(x, y, R, t, b.id); }
    // chipped arrises: a 2..4 px bite off the top-right or the foot's west corner, sunk dark, its lower lip lit
    if (hash(b.id, 71, seed) < (opt.chip ?? 0.35)) { const tr = hash(b.id, 72, seed) < 0.6, n = 2 + Math.floor(hash(b.id, 73, seed) * 3);
      for (let k = 0; k < n; k++) { const x = tr ? b.x + fw - k : b.x + 1 + k, y = tr ? b.y + (k >> 1) : b.y + fh - 1 - (k >> 1); T.set(x, y, R, t0 - 2, b.id); }
      if (tr) { T.set(b.x + fw - n + 1, b.y + 1, R, t0 + 1, b.id); T.set(b.x + fw, b.y + 2, R, t0 + 1, b.id); } }
    // pecked work: the point's dents in 2 px pairs, set along the block's own tooling diagonal, a few rows apart
    if (opt.peck) { const ph = Math.floor(hash(b.id, 61, seed) * 9), sl = hash(b.id, 62, seed) < 0.5 ? 2 : 3;
      for (let j = 1; j < fh - 1; j++) for (let i = 1; i < fw - 2; i++) if ((i + j * sl + ph) % 9 === 0 && hash(b.id * 31 + i, j, seed + 63) < 0.55) { const x = b.x + 1 + i, y = b.y + j;
        if (M.id[I(x, y)] === b.id && M.id[I(x + 1, y)] === b.id) { T.add(x, y, -1); T.add(x + 1, y, -1); } } }
    // quartz grains: 2 px lit clusters with a dark seat, or small dark pits
    const ng = Math.round((fw * fh) / (opt.grain ?? 60));
    for (let k = 0; k < ng; k++) { const i = 1 + Math.floor(hash(b.id, 200 + k, seed) * (fw - 3)), j = 1 + Math.floor(hash(b.id, 300 + k, seed) * (fh - 3)), x = b.x + 1 + i, y = b.y + j;
      if (hash(b.id, 400 + k, seed) < 0.55) { T.add(x, y, 1); T.add(x + 1, y, 1); T.add(x, y + 1, -1); } else { T.add(x, y, -1); T.add(x + 1, y, -1); } }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) if (M.id[y * S + x] < 0) { const m = opt.mortar ? opt.mortar(x, y) : null; if (m) T.set(x, y, m[0], m[1], 0); else T.set(x, y, GR, 1, 0); }
  return info;
}

// ---- THE MENAGERIE'S COURSE GRID: claw_grit's 256 x 256 gritstone in 8 px courses (blocks 12..40 long, bed joints on rows 7, 15,
// .. 255). Every banded wall lays its plain top field on this grid with the same faces in its own make (`map`), so a claw_grit tile
// stacks over any of them; its top two courses take claw_grit's own make now and then, so the join is a change of stone, not a line.
let CG = null;
export const clawGrid = () => CG || (CG = masonry(256, 4101, { H: 256, len: [12, 40], rough: 1, y0: 0, dbl: (c, x0) => hash(c * 131 + x0, 3, 4101) < 0.04 }));
// the make of a block: 0 the hall's grit, 1 a browner bed (in drifts), 2 a darker grit
export const makeOf = (b) => { const m = pnoise(b.x + b.w / 2, b.y + b.h / 2, 4, 4, 4107, 256), g = hash(b.id, 5, 4108); return g < 0.1 + (m > 0.6 ? 0.12 : 0) ? 1 : g > 0.88 ? 2 : 0; };
export const CLAW_MAKE = [[GR, 3], [LS, 2], [GR, 2]];
export function gridField(T, map, mortar, o = {}) {
  const M = clawGrid(), blend = o.blend ?? true;
  // a banded wall: its top four courses are claw_grit's own (clawTop() lays them), the next two fade from its make into the wall's
  const fade = (c) => (c < 4 ? 1 : c < 6 ? 1 - (c - 3) / 3 : 0);
  // the joints raked out deeper in short runs (a step darker), so no two walls' joints run pixel for pixel alike
  const mo = (x, y) => { const [R, t] = blend && hash(x >> 3, (y >> 3) + 1, 4112) < fade(y >> 3) ? [GR, 1] : mortar; return [R, t - (hash(x >> 1, y, 4113) < 0.35 ? 0.6 : 0)]; };
  const out = gritFaces(T, M, 4110, { base: (b) => (blend && hash(b.id, 77, 4111) < fade(b.c) ? CLAW_MAKE : map)[makeOf(b)], chip: 0.35, grain: 48, peck: true, flat: 0.45, mortar: mo });
  // the bed under the first course is laid two rows deep (rows 255 and 0), so the wrap falls inside a joint: sealWrap() after the band
  for (let x = 0; x < T.w; x++) { const [R, t] = mo(x, 0); T.set(x, 0, R, t); }
  return out;
}
// the wall's foot (its last row) laid as the bed of its first course, so the tile wraps on itself and a banded wall meets the floor on a joint
export function sealWrap(T) { for (let x = 0; x < T.w; x++) T.set(x, T.h - 1, T.ramp(x, 0), T.tone(x, 0)); }

// ---- KNOTTED NET: cord diamonds of their own sizes (cords 5..8 px knot to knot) tied in 2 px knots, sagging between the irons that
// hold it (o.sag(x, y) -> px it hangs below its tied line there), torn where o.hole(x, y): the cords there gone, their broken ends
// hanging from the knots at the hole's rim. Rows o.y0 .. o.y0 + o.h of T (o.h even rows of knots wrap the torus when it is T.h).
const spread = (n, sum, lo, hi, r) => { const s = Array(n).fill(Math.floor(sum / n)); let d = sum - s.reduce((a, b) => a + b, 0); for (let i = 0; d > 0; i = (i + 1) % n) { s[i]++; d--; }
  for (let k = 0; k < n * 3; k++) { const i = Math.floor(r() * n), j = Math.floor(r() * n); if (i !== j && s[i] < hi && s[j] > lo) { s[i]++; s[j]--; } } return s; };
export function knotNet(T, o) {
  const r = rng(o.seed), Wd = T.w, H = o.h ?? T.h, y0 = o.y0 ?? 0, R = o.R ?? OC, b = o.b ?? 2;
  const nx = Math.round(Wd / 8.5), gx = spread(nx, Wd, 7, 10, r), xs = []; gx.reduce((a, g) => (xs.push(a), a + g), Math.floor(r() * 4));
  let ny = Math.round(H / 4.6); if (ny % 2) ny++; const gy = spread(ny, H, 4, 6, r), ys = []; gy.reduce((a, g) => (ys.push(a), a + g), y0);
  const K = ys.map((y, j) => xs.map((x, i) => { const X = x + (j % 2 ? gx[i] / 2 : 0) + Math.round((r() - 0.5) * 1.6); return [Math.round(X), Math.round(y + (o.sag ? o.sag(X, y) : 0) + (r() < 0.25 ? 1 : 0))]; }));
  const near = (a, ref, n) => a + Math.round((ref - a) / n) * n, cut = new Set(), drawn = [];
  for (let j = 0; j < ny; j++) { if (!o.wrapY && j === ny - 1) break; const jn = (j + 1) % ny;
    for (let i = 0; i < nx; i++) { const [ax, ay] = K[j][i]; for (const ii of j % 2 ? [i, i + 1] : [i - 1, i]) { const [bx0, by0] = K[jn][md(ii, nx)], bx = near(bx0, ax, Wd), by = j + 1 === ny ? by0 + H : by0;
        const mx = (ax + bx) / 2, my = (ay + by) / 2; if (o.hole && o.hole(mx, my)) { cut.add(j + ',' + i); continue; }
        drawn.push([ax, ay, bx, by]); } } }
  for (const [ax, ay, bx, by] of drawn) walk(ax, ay, bx, by, (x, y, k) => { if (k < 1 || (x === bx && y === by)) return; T.set(x, y, R, b + (bx < ax ? 0.6 : 0) - (o.dim ? o.dim(x, y) : 0)); });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [x, y] = K[j][i]; if (o.hole && o.hole(x, y)) continue; const d = o.dim ? o.dim(x, y) : 0;
    T.set(x, y, R, b + 1 - d); T.set(x + 1, y, R, b + 1.8 - d); T.set(x, y + 1, R, b - d); T.set(x + 1, y + 1, R, b + 0.6 - d); T.add(x, y + 2, -1); T.add(x + 1, y + 2, -1);
    if (cut.has(j + ',' + i)) { const n = 2 + Math.floor(hash(i, j, o.seed) * 3); for (let k = 0; k < n; k++) T.set(x + (k > 1 ? 1 : 0), y + 2 + k, R, b - 0.4 - d); } }
}
const md = (a, n) => ((a % n) + n) % n;

// ---- CLAW FURROWS: a set of n parallel strokes raked down a face. (x, y) the first claw's bite, len its length, ang its angle from
// straight down (+ toward the east), gap between claws, depth 1 (old, worn shallow) .. 3 (fresh: a cold dark core, the inner wall
// turned to the light pale where the stone broke fresh). The middle claws run longest; each starts a little staggered.
export function claws(T, x, y, o = {}) {
  const n = o.n ?? 4, len = o.len ?? 20, ang = o.ang ?? 0.3, gap = o.gap ?? 4, depth = o.depth ?? 2, curve = o.curve ?? 0.15, seed = o.seed ?? 1;
  const dx = Math.sin(ang), dy = Math.cos(ang), px = dy, py = -dx;   // along, and across (to the east of the stroke)
  for (let k = 0; k < n; k++) {
    const mid = 1 - Math.abs((k - (n - 1) / 2) / ((n - 1) / 2 || 1)), L = Math.round(len * (0.72 + 0.28 * mid) + (hash(k, 1, seed) - 0.5) * 4), st = (hash(k, 2, seed) - 0.3) * 4;
    const x0 = x + px * gap * k + dx * st, y0 = y + py * gap * k + dy * st;
    stroke(T, x0, y0, L, dx, dy, depth, curve * (k % 2 ? 1 : 0.8), o);
    if (depth >= 2) { T.add(x0 - 1, y0 - 1, -1); T.add(x0, y0 - 1, -1); T.add(x0 + 1, y0, 1); }   // the stone chipped away where the claw bit in
  }
}
// one furrow: a bite 2 px wide where the claw went in, tapering to a scratch. depth 3: a cold dark core two pixels wide for half its
// length, the far wall turned to the light pale where the grit broke fresh, the near lip in shadow; 2: sunk two steps; 1: worn
export function stroke(T, x0, y0, L, dx, dy, depth, curve = 0, o = {}) {
  const { toward, away } = sides(dx, dy), seen = new Set();
  for (let s = 0; s <= L; s++) { const t = s / L, bend = curve * Math.sin(t * Math.PI) * L * 0.25, x = Math.round(x0 + dx * s - dy * bend), y = Math.round(y0 + dy * s + dx * bend), key = wrap(x, T.w) + ',' + wrap(y, T.h);
    if (seen.has(key)) continue; seen.add(key);
    const tx = x + toward[0], ty = y + toward[1], ax = x + away[0], ay = y + away[1];
    if (depth >= 3) {
      if (t < 0.8) T.set(x, y, DP, t < 0.35 ? 0 : 1); else T.add(x, y, -2);
      if (t < (o.wide ?? 0.55)) { T.set(tx, ty, DP, t < 0.3 ? 1 : 2); T.add(tx + toward[0], ty + toward[1], -1); } else if (t < 0.9) T.add(tx, ty, -1);
      if (t < 0.88) { if (o.fresh === false) T.add(ax, ay, 1); else { T.re(ax, ay, o.freshR ?? LS); T.to(ax, ay, (o.freshT ?? 4) - (t > 0.6 ? 1 : 0)); } }
    } else if (depth >= 2) {
      T.add(x, y, t < 0.75 ? -2 : -1); if (t < 0.45) T.add(tx, ty, -1); if (t < 0.8) T.add(ax, ay, 1);
    } else { if (t < 0.85) { T.add(x, y, -1); if (t < 0.5) T.add(ax, ay, 1); } }
  }
}

// ---- WOOD: grain along a member. A board or baulk from (x, y), w x h, running vertically (vert) or along: tone b, its long edges
// lit east (or top) and dark west (or foot), grain lines as broken dashes a step down, a knot or two, a check
export function timber(T, x, y, w, h, R, b, seed, o = {}) {
  const vert = !!o.vert, L = vert ? h : w, D = vert ? w : h, at = (a, c) => (vert ? [x + c, y + a] : [x + a, y + c]);
  const lines = []; for (let c = 1; c < D - 1; c++) if (hash(c, 1, seed) < 0.5) lines.push(c);
  for (let a = 0; a < L; a++) for (let c = 0; c < D; c++) { const [px, py] = at(a, c);
    let t = b + (c === 0 ? (vert ? -1 : 1) : c === D - 1 ? (vert ? 1 : -1) : 0);
    if (o.band) t += o.band(a, c) || 0;
    T.set(px, py, R, t, o.tag ?? 0); }
  for (const c of lines) { let a = Math.floor(hash(c, 2, seed) * 6); while (a < L) { const run = 3 + Math.floor(hash(c, a, seed + 3) * 9); for (let k = 0; k < run && a + k < L; k++) { const [px, py] = at(a + k, c); T.add(px, py, -1); } a += run + 2 + Math.floor(hash(a, c, seed + 4) * 8); } }
  const nk = o.knots ?? (L > 40 ? 1 : 0);
  for (let k = 0; k < nk; k++) { const a = 4 + Math.floor(hash(k, 5, seed) * (L - 8)), c = 1 + Math.floor(hash(k, 6, seed) * Math.max(1, D - 3)); knot(T, ...at(a, c), vert); }
  if (o.check && L > 16) { const c = 1 + Math.floor(hash(7, 7, seed) * Math.max(1, D - 2)), a0 = Math.floor(hash(8, 8, seed) * L * 0.6), n = 6 + Math.floor(hash(9, 9, seed) * L * 0.3);
    for (let k = 0; k < n; k++) { const [px, py] = at(a0 + k, c); T.add(px, py, -2); if (k < n - 2) { const [qx, qy] = at(a0 + k, c + 1); T.add(qx, qy, 1); } } }
}
// a knot: a dark eye with the grain swept round it
export function knot(T, x, y, vert) { T.add(x, y, -2); T.add(x + (vert ? 0 : 1), y + (vert ? 1 : 0), -2); T.add(x + (vert ? 1 : 0), y + (vert ? 0 : 1), 1); T.add(x - (vert ? 1 : 0), y - (vert ? 0 : 1), -1); }

// ---- STRAW: stalks as short strokes (3..8 px), each a lit upper edge over its body; lying near level (spread small) in clusters
export function stalk(T, x, y, len, ang, R, b, o = {}) {
  const dx = Math.cos(ang), dy = Math.sin(ang);
  for (let s = 0; s < len; s++) { const px = Math.round(x + dx * s), py = Math.round(y + dy * s); if (o.mask && !o.mask(px, py)) continue;
    T.set(px, py, R, b + (s === 0 || s === len - 1 ? -0.6 : s % 5 === 2 && o.node !== false ? -1 : 0)); }
}
export function strawMat(T, x0, y0, w, h, seed, o = {}) {
  const r = rng(seed * 131 + 3), n = Math.round((w * h) / (o.per ?? 7)), R = o.R ?? OC, R2 = o.R2 ?? GB;
  for (let k = 0; k < n; k++) { const x = x0 + r() * w, y = y0 + r() * h, len = 3 + Math.floor(r() * (o.maxLen ?? 6)), ang = (r() - 0.5) * (o.spread ?? 0.9) + (r() < 0.5 ? 0 : Math.PI);
    const light = r(), pale = light < (o.pale ?? 0.25);
    stalk(T, x, y, len, ang, pale ? R2 : R, pale ? (o.paleT ?? 1.6) : (o.bT ?? 2) + (light > 0.8 ? 1 : 0), o); }
}

// ---- ROPE: laid hemp, a twist every 2 px (lit and shade alternating along it), lit on its upper side
export function rope(T, x0, y0, x1, y1, R = OC, b = 2, o = {}) {
  const sag = o.sag ?? 0, n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.3)), seen = new Set(), th = o.th ?? 2;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + sag * 4 * t * (1 - t)), key = x + ',' + y; if (seen.has(key)) continue; seen.add(key);
    const tw = (Math.floor(i / (n / Math.max(1, Math.hypot(x1 - x0, y1 - y0)))) + (x + y)) % 3;
    T.set(x, y, R, b + (tw === 0 ? 1 : tw === 1 ? 0 : -0.6)); if (th > 1) T.set(x, y + 1, R, b - 1 + (tw === 2 ? 0.6 : 0)); }
}

// ---- IRON: a round bar (3 or 4 px) running down from y0 to y1 at x: banded across its width, lit east, the west edge in shadow
export function barV(T, x, y0, y1, w = 3, b = 2, R = IR) { const tones = w === 4 ? [-1, 0, 1, 2] : w === 2 ? [0, 1.4] : [-1, 0.6, 1.8]; for (let y = y0; y <= y1; y++) tones.forEach((d, i) => T.set(x + i, y, R, b + d)); }
export function barH(T, x0, x1, y, h = 3, b = 2, R = IR) { const tones = h === 4 ? [2, 1, 0, -1] : h === 2 ? [1.4, 0] : [1.8, 0.6, -1]; for (let x = x0; x <= x1; x++) tones.forEach((d, j) => T.set(x, y + j, R, b + d)); }
// a rivet / bolt head: 2 x 2, lit upper right, its seat dark
export function rivet(T, x, y, R = IR, b = 3) { T.set(x, y, R, b); T.set(x + 1, y, R, b + 1.4); T.set(x, y + 1, R, b - 1); T.set(x + 1, y + 1, R, b); }
// rust run off iron: a streak 1..2 wide falling from (x, y), fading out
export function rustRun(T, x, y, len, seed, R = RU) { const w2 = hash(x, y, seed) < 0.5; for (let j = 0; j < len; j++) { const t = j / len; if (t > 0.6 && hash(j, x, seed) < t - 0.4) continue; T.re(x, y + j, R, 0); T.to(x, y + j, t < 0.4 ? 1.6 : 1); if (w2 && t < 0.5) { T.re(x + 1, y + j, R, 0); T.to(x + 1, y + j, 1); } } }

// ---- a flat painted FIGURE (fresco beasts, painted panels): parts drawn into a sparse map of [ramp, tone], then laid on the canvas
// with a contour where a figure pixel meets the ground (the top edge lit a step instead: the painter's modelling, the light upper right)
export class Fig {
  constructor() { this.m = new Map(); }
  put(x, y, R, t) { this.m.set(Math.round(x) + ',' + Math.round(y), [R, t]); return this; }
  ell(cx, cy, rx, ry, R, t) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.put(x, y, R, t); } return this; }
  poly(pts, R, t) { let y0 = Infinity, y1 = -Infinity; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.put(x, y, R, t); }
    return this; }
  // a stroke along points (a curve), w px wide tapering to w1
  path(pts, w, R, t, w1 = w) { const L = []; for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2)); for (let k = 0; k <= n; k++) L.push([lerp(ax, bx, k / n), lerp(ay, by, k / n)]); }
    L.forEach(([x, y], i) => { const ww = lerp(w, w1, i / Math.max(1, L.length - 1)), r = (ww - 1) / 2; for (let dy = -Math.ceil(r); dy <= Math.ceil(r); dy++) for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) if (dx * dx + dy * dy <= r * r + 0.3) this.put(x + dx, y + dy, R, t); }); return this; }
  has(x, y) { return this.m.has(Math.round(x) + ',' + Math.round(y)); }
  // lay it: contour [R, t] on the outside rim (west, foot), the top rim lit a step; o.keep(x, y) false skips a pixel (a loss)
  lay(T, o = {}) { const [cR, ct] = o.contour ?? [DT, 0];
    for (const [key, [R, t]] of this.m) { const [x, y] = key.split(',').map(Number); if (o.keep && !o.keep(x, y)) continue;
      const n = !this.has(x, y - 1), w = !this.has(x - 1, y), s = !this.has(x, y + 1), e = !this.has(x + 1, y);
      if ((w || s) && o.contour !== null) T.set(x, y, cR, ct); else T.set(x, y, R, t + (n ? 1 : e ? 0.5 : 0)); } }
}

// the hidden rows of a floor or a soffit made to meet the shown ones across the wrap: a floor shows its top 32 rows (row 0 the
// walking line), so its last row repeats row 0; a ceiling shows its bottom 32 rows, so its hidden row 0 repeats its last row
export function sealFloor(T) { for (let x = 0; x < T.w; x++) { const i = x, j = (T.h - 1) * T.w + x; T.R[j] = T.R[i]; T.t[j] = T.t[i]; } return T; }
export function sealCeil(T) { for (let x = 0; x < T.w; x++) { const i = x, j = (T.h - 1) * T.w + x; T.R[i] = T.R[j]; T.t[i] = T.t[j]; } return T; }

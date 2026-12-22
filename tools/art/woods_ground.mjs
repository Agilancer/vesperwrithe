// The Gallowswood's ground (src/woods.js, painted by tools/art/woods.mjs): the earth under every stretch, the lip each
// stretch walks on and its slopes, and the boughs he stands on in its trees.
//
// Every earth is a seamless 512 x 128 block (the room lays it as a pattern from its own origin, in strips 1024 wide,
// so both sides divide 1024). It is built on a torus, in three scales that work together:
//   macro  beds and lenses of the ground: drier and damper earth, a clay lens, a bed of gravel (periodic noise);
//   meso   the clods the earth breaks into, each lit on its upper right and shadowed under (a wrapped Voronoi), stones
//          bedded in it with their facets and the shadow they cast in the soil, roots running through;
//   micro  grit and pores in clusters of two, never a single pixel.
// Nothing is laid on a grid that shows: the sites are jittered, every feature wraps the edges by construction, and a
// last pass takes out any pixel left alone in its colour.
import { Img, hash, rng, clamp, lerp } from './px.mjs';
import { mod, idx, EA, GR, ST, BK, RT, MO, OLV, CHAR, ASH, GRAVE, GROT, BONE, DIRT, HEATH, AUT, FOL, EMB, leaves, knot } from './woods_kit.mjs';

// the moon, upper right (screen y down)
const LX = 0.62, LY = -0.78;

// ---------------------------------------------------------------- wrapped tools
// value noise on a lattice that wraps: nx by ny cells of cw by ch px over the whole block
export const pn = (x, y, cw, ch, nx, ny, sd) => { const fx = x / cw, fy = y / ch, i = Math.floor(fx), j = Math.floor(fy), s = (t) => t * t * (3 - 2 * t), u = s(fx - i), v = s(fy - j), h = (a, b) => hash(mod(a, nx), mod(b, ny), sd);
  return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); };
// a jittered grid of sites on the W x H torus; near(x, y) -> the nearest site's id, its offset to the pixel, and the
// distances to the nearest and the next (ky stretches y: clods wider than they are tall)
function sites(W, H, nx, ny, seed, o = {}) {
  const cw = W / nx, ch = H / ny, jit = o.jit ?? 0.86, ky = o.ky ?? 1, P = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const sx = (j & 1) && o.stagger ? 0.5 : 0; P.push([(i + 0.5 + sx + (hash(i, j, seed) - 0.5) * jit) * cw, (j + 0.5 + (hash(i, j, seed + 1) - 0.5) * jit) * ch]); }
  const near = (x, y) => { const ci = Math.floor(x / cw), cj = Math.floor(y / ch); let d1 = 1e9, d2 = 1e9, id = 0, id2 = 0, ox = 0, oy = 0;
    for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const ii = mod(ci + a, nx), jj = mod(cj + b, ny), p = P[jj * nx + ii], sx = p[0] + (ci + a - ii) * cw, sy = p[1] + (cj + b - jj) * ch, dx = x + 0.5 - sx, dy = (y + 0.5 - sy) * ky, d = Math.hypot(dx, dy);
      if (d < d1) { d2 = d1; id2 = id; d1 = d; id = jj * nx + ii; ox = dx; oy = dy / ky; } else if (d < d2) { d2 = d; id2 = jj * nx + ii; } }
    return { id, id2, d1, d2, ox, oy }; };
  return { near, P, cw, ch };
}
// a canvas of ramp indices on the torus, painted in passes and turned into colours at the end
export class Field {
  constructor(W, H) { this.W = W; this.H = H; this.t = new Float32Array(W * H); this.c = new Uint32Array(W * H); this.k = new Uint8Array(W * H); }
  i(x, y) { return mod(Math.round(y), this.H) * this.W + mod(Math.round(x), this.W); }
  set(x, y, c, k = 1) { const i = this.i(x, y); this.c[i] = c; this.k[i] = k; }
  get(x, y) { return this.c[this.i(x, y)]; }
  kind(x, y) { return this.k[this.i(x, y)]; }
  // take out every pixel alone in its colour (all four neighbours agree on another): no single-pixel noise
  clean(n = 2) { const { W, H } = this; for (let p = 0; p < n; p++) { const src = Uint32Array.from(this.c);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x], a = src[y * W + mod(x - 1, W)], b = src[y * W + mod(x + 1, W)], u = src[mod(y - 1, H) * W + x], d = src[mod(y + 1, H) * W + x];
      if (c !== a && c !== b && c !== u && c !== d) { const m = a === b || a === u || a === d ? a : b === u || b === d ? b : u === d ? u : 0; if (m) this.c[y * W + x] = m; } } } }
  img() { const o = new Img(this.W, this.H); o.d.set(this.c); return o; }
}
// a stone bedded in the earth: an irregular hull of n facets round (cx, cy), each facet toned by how it faces the moon,
// a bright edge where a facet meets the light, and its shadow cast down and to the left into the soil.
// o.R its ramp, o.b its middle step, o.round: a water-worn pebble (a smooth dome, no facets)
export function stone(F, cx, cy, rx, ry, seed, o = {}) {
  const r = rng(seed), n = o.n ?? 5 + Math.floor(r() * 3), rot = r() * 6.283, R = o.R || ST, b = o.b ?? 2, V = [];
  for (let k = 0; k < n; k++) { const a = rot + (k / n) * 6.283 + (r() - 0.5) * (2.6 / n), q = 0.74 + r() * 0.26; V.push([Math.cos(a) * rx * q, Math.sin(a) * ry * q]); }
  const inside = (x, y) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const [xi, yi] = V[i], [xj, yj] = V[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  const facet = (x, y) => { let a = Math.atan2(y, x) - rot; a = mod(a, 6.283); return Math.floor((a / 6.283) * n) % n; };
  const fT = V.map((v, k) => { const w = V[(k + 1) % n], mx = (v[0] + w[0]) / 2, my = (v[1] + w[1]) / 2, l = Math.hypot(mx, my) || 1, d = (mx / l) * LX + (my / l) * LY; return d > 0.45 ? 1 : d < -0.35 ? -1 : 0; });
  const X0 = Math.floor(-rx - 2), X1 = Math.ceil(rx + 2), Y0 = Math.floor(-ry - 2), Y1 = Math.ceil(ry + 3);
  // the shadow it throws into the soil first (outside its hull, below and left of it)
  if (o.shadow !== false) for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { if (inside(x + 0.5, y + 0.5)) continue; if (inside(x + 1.5, y - 0.5) || (inside(x + 0.5, y - 0.5) && y > 0) || (inside(x + 1.5, y + 0.5) && y > ry * 0.2)) F.set(cx + x, cy + y, o.sh ?? EA[0], 3); }
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.5, py = y + 0.5; if (!inside(px, py)) continue;
    const top = !inside(px, py - 1), rt = !inside(px + 1, py), lf = !inside(px - 1, py), bt = !inside(px, py + 1), u = px / rx, v = py / ry;
    let t; if (o.round) { const l = u * LX + v * LY; t = b + (l > 0.42 ? 1 : l < -0.38 ? -1 : 0) - (v > 0.62 ? 1 : 0); } else t = b + fT[facet(px, py)];
    if ((top && u > -0.5) || (rt && v < 0.3)) t += 1; if ((bt || lf) && !(top || rt)) t -= 1;
    if (!o.round && (top && rt)) t += 1;
    F.set(cx + x, cy + y, idx(R, Math.min(t, o.max ?? 99)), 2); }
}
// a root running through the earth from (x, y): a wandering line, two pixels where it is thick (lit along its top),
// one where it thins; it wraps the block; never straight down (a thin root on the plumb reads as a scratch)
function rootLine(F, x, y, len, seed, o = {}) { const r = rng(seed), R = o.R || RT, b = o.b ?? 1; let a = o.a ?? 1.2 + (r() - 0.5) * 1.6, px = x, py = y;
  for (let i = 0; i < len; i++) { a += (r() - 0.5) * 0.45; a = clamp(a, 0.3, 2.85); if (a > 1.15 && a < 1.99) a = a < 1.57 ? 1.15 : 1.99; px += Math.cos(a) * 0.9; py += Math.sin(a) * 0.7; const q = i / len, th = q < (o.thick ?? 0.4) ? 3 : q < 0.75 ? 2 : 1;
    for (let j = 0; j < th; j++) { if (F.kind(px, py + j) === 2) continue; F.set(px, py + j, idx(R, b + (th > 1 && j === 0 ? (o.lit ?? 1) : 0) - (j === th - 1 && th > 1 ? 1 : 0)), 4); }
    if (th > 1 && F.kind(px, py + th) !== 2) F.set(px, py + th, EA[0], 4);   // its shadow in the soil
    if (th === 3 && i % 9 === 4 && r() < 0.7) { const s = r() < 0.5 ? -1 : 1; for (let k = 1; k < 5 + r() * 5; k++) F.set(px + s * k * 0.7, py + 2 + k * 0.6, idx(R, b), 4); }   // a rootlet off it
  }
}

// ---------------------------------------------------------------- the earths
// kind 0 the wood's edge (field loam, flints); 1 the oakwood (dark humus, leaf-mould, roots); 2 the river (silt in
// laminae, water-worn gravel); 'rock' Gallows Hill (bedded grey stone, soil in its joints); 'char' the blight (charred
// earth, lenses of ash, charcoal)
export function earth(kind = 0) {
  if (kind === 'rock') return rockEarth();
  const W = 512, H = 128, F = new Field(W, H), sd = 100 + (typeof kind === 'number' ? kind : 9) * 37, ch = kind === 'char';
  // the blight's ground is burnt through: a near-black that leans cool, the char's warm browns kept out of it (they
  // read as loam); its lumps take the moon in the ash's greys
  const CR = [CHAR[0], CHAR[1], ASH[0], ASH[1], ASH[2], ASH[3]], R = ch ? CR : EA, B = [1, 2];
  // the clods: two sizes of site, the small ones where the macro says the soil crumbles, the large where it is compact
  // (per earth: how fine the crumbs, how flat the lumps (the river's silt lies in lenses), where it turns compact)
  const Q = { 0: { sn: [40, 14], bn: [16, 5], ky: 1.25, th: 0.56 }, 1: { sn: [30, 11], bn: [14, 5], ky: 1.2, th: 0.44 }, 2: { sn: [26, 16], bn: [10, 8], ky: 2.4, th: 0.5 } }[kind] || { sn: [40, 14], bn: [16, 5], ky: 1.25, th: 0.56 };
  const small = sites(W, H, Q.sn[0], Q.sn[1], sd, { ky: Q.ky }), big = sites(W, H, Q.bn[0], Q.bn[1], sd + 3, { ky: Q.ky * 1.08 });
  const macro = (x, y) => pn(x, y, 128, 32, 4, 4, sd + 5) * 0.62 + pn(x, y, 64, 16, 8, 8, sd + 6) * 0.38;
  const crumb = (x, y) => pn(x, y, 256, 64, 2, 2, sd + 7) * 0.55 + pn(x, y, 64, 32, 8, 4, sd + 8) * 0.45;
  const damp = kind === 1 ? 0.12 : kind === 2 ? 0.08 : 0;
  // Lumps in a matrix (no lump outlined all round: that is paving, not earth): each site is a rounded lump of its own size (its rim pushed in and out by its own wobble), the
  // finer earth between them a step darker; each lump's upper right takes the moon in a shoulder, its lower left a
  // line of shadow. Where the ground is compact the lumps swell until they meet and it rests in broad tones, where it
  // crumbles they stand apart.
  const lumpAt = (S, x, y, grow) => { const s = S.near(x, y), h = hash(s.id, 1, sd), a = Math.atan2(s.oy, s.ox), rc = Math.min(S.cw, S.ch) * 0.5 * (0.62 + h * 0.4) * grow * (1 + 0.14 * Math.sin(a * 3 + h * 9) + 0.08 * Math.sin(a * 5 + h * 4)); return { s, h, q: s.d1 / rc }; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const C = crumb(x, y), S = C > Q.th ? big : small, grow = lerp(0.95, 1.5, clamp((C - 0.25) / 0.5, 0, 1)), { s, h, q } = lumpAt(S, x, y, grow), [sx, sy] = S.P[s.id];
    const Ms = macro(sx, sy) - damp, l = s.d1 > 0.5 ? (s.ox * LX + s.oy * LY) / s.d1 : 0;
    let t;
    if (q < 1) { t = Ms > 0.56 ? (h < 0.7 ? B[1] : B[0]) : Ms > 0.36 ? (h < 0.55 ? B[1] : B[0]) : (h < 0.25 ? B[1] : B[0]);
      if (q > 0.5 && l > 0.45) t += 1;                                                                         // the lit shoulder
      if (q > 0.72 && l < -0.55) t -= 1; }                                                                     // its shadowed foot
    else { t = B[0] - (kind !== 2 && !ch && macro(x, y) < 0.27 ? 1 : 0); if (q < 1.3 && s.oy > 0 && Math.abs(s.ox) < s.d1 * 0.8) t = B[0] - 1; }   // the matrix, and the shadow under a lump
    F.set(x, y, idx(R, t), 1);
  }
  const r = rng(sd + 11), used = [], far = (x, y, d) => used.every(([a, b, rr]) => { const dx = Math.abs(mod(x - a + W / 2, W) - W / 2), dy = Math.abs(mod(y - b + H / 2, H) - H / 2); return Math.hypot(dx, dy * 1.3) > d + rr; });
  // kind 2: the river laid its silt in thin beds; lighter laminae run across in broken, wavering lengths
  if (kind === 2) for (let k = 0; k < 34; k++) { const y0 = Math.floor(r() * H), x0 = Math.floor(r() * W), L = 10 + Math.floor(r() * 46), ph = r() * 6;
    for (let i = 0; i < L; i++) { const x = x0 + i, y = y0 + Math.round(Math.sin(x / 31 + ph) * 1.4); if (F.kind(x, y) !== 1 || hash(x >> 2, y, 9) > 0.86) continue; F.set(x, y, i < 3 || i > L - 4 ? EA[2] : EA[3], 1); } }
  // roots: the oakwood's earth is full of them, the field's has a few, the blight's are burnt channels
  const nr = kind === 1 ? 9 : kind === 0 ? 4 : kind === 2 ? 3 : 5;
  for (let k = 0; k < nr; k++) rootLine(F, r() * W, r() * H, 22 + r() * 44, sd * 7 + k, ch ? { R: CR, b: 0, thick: 0.25, lit: 2 } : { b: 0 });
  // leaf-mould: the oakwood's dark pockets with the ghosts of leaves pressed flat in them
  // (a pocket is the matrix's darkest step with no rim; a leaf in it is a flat lens three to five pixels long, a step
  // above the pocket, its midrib a pixel lighter where the lens is longest)
  if (kind === 1) for (let k = 0; k < 9; k++) { const cx = r() * W, cy = r() * H, rx = 9 + r() * 14, ry = 3 + r() * 2.5;
    for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) { const u = x / rx, v = y / ry; if (u * u + v * v > 1 - hash(Math.round(cx + x) >> 2, Math.round(cy + y), 5) * 0.3) continue; if (F.kind(cx + x, cy + y) !== 1) continue; F.set(cx + x, cy + y, EA[0], 1); }
    for (let n = 0; n < 2 + rx / 6; n++) { const lx = cx + (r() - 0.5) * rx * 1.3, ly = cy + (r() - 0.5) * ry, L = 3 + Math.floor(r() * 3), dy = r() < 0.5 ? 0 : (r() < 0.5 ? -1 : 1);
      for (let i = 0; i < L; i++) { const yy = ly + (i >= L / 2 ? dy : 0); if (F.get(lx + i, yy) !== EA[0]) continue; F.set(lx + i, yy, i === 0 || i === L - 1 ? RT[0] : EA[2], 1); } } }
  // ash: the blight's grey lenses, bedded flat, a lit top where each lies on the char
  // (a lens is a streak one or two pixels thick that wavers and breaks, lighter along its top, never a solid shape)
  if (ch) for (let k = 0; k < 16; k++) { const x0 = r() * W, y0 = r() * H, L = 12 + r() * 30, ph = r() * 6;
    for (let i = 0; i < L; i++) { const x = x0 + i, y = y0 + Math.round(Math.sin(i / 9 + ph) * 1.2), th = i > 2 && i < L - 3 && Math.sin(i / 5 + ph * 2) > -0.2 ? 2 : 1; if (hash(Math.round(x) >> 1, k, 3) > 0.84) continue;
      for (let j = 0; j < th; j++) if (F.kind(x, y + j) === 1) F.set(x, y + j, th === 2 && j === 0 ? ASH[3] : ASH[2], 1); } }
  // the stones: a few large, more of middling size, many small; flints and sandstone in the field, cobbles by the
  // river, charcoal in the blight. None closer to another than they would lie.
  const list = kind === 2 ? [[3, 10, 6.5], [9, 5.5, 3.8], [22, 3.2, 2.4]] : kind === 1 ? [[2, 11, 6.5], [6, 5.5, 3.6], [14, 3.2, 2.2]] : ch ? [[3, 7, 4], [10, 4, 2.6], [22, 2.6, 1.8]] : [[3, 12, 7], [9, 6, 4], [24, 3.4, 2.4]];
  for (const [n, rx0, ry0] of list) for (let k = 0, tries = 0; k < n && tries < 600; tries++) { const x = r() * W, y = r() * H, rx = rx0 * (0.75 + r() * 0.5), ry = ry0 * (0.75 + r() * 0.5); if (!far(x, y, rx + 3)) continue; used.push([x, y, rx]); k++;
    const q = r(), sdS = sd * 13 + used.length;
    if (ch) stone(F, x, y, rx * 1.2, ry * 0.8, sdS, { R: CR, b: 1, sh: CHAR[0], n: 4, max: 4 });   // charcoal: a burnt block, four facets, its upper right in ash-grey
    else if (kind === 2) stone(F, x, y, rx, ry, sdS, { R: q < 0.2 ? ST : GROT, b: q < 0.2 ? 1 : 2, round: true });
    else stone(F, x, y, rx, ry, sdS, q < 0.12 ? { R: ST, b: 1, n: 4 + Math.floor(r() * 2), max: 3 } : q < 0.45 ? { R: EA, b: 3, max: 4 } : { R: GROT, b: rx > 5 ? 2 : 1, max: rx > 5 ? 3 : 2 }); }   // flint, sandstone, the grey country stone (none lit past the soil's own lumps: a bright one is seen every block)
  // charcoal glints: a burnt stick's end, two pixels of ash-white on black
  if (ch) for (let k = 0; k < 14; k++) { const x = Math.floor(r() * W), y = Math.floor(r() * H); if (F.kind(x, y) !== 1) continue; const L = 3 + Math.floor(r() * 5); for (let i = 0; i < L; i++) F.set(x + i, y + (i > L / 2 ? 1 : 0), CHAR[0], 2); F.set(x + L - 1, y + 1, ASH[4], 2); F.set(x + L - 2, y + 1, ASH[3], 2); }
  // grit and pores, in pairs, thrown at random (no lattice: a lattice shows as columns), thicker where the earth crumbles,
  // only on the open earth
  const gr = rng(sd + 21), GN = Math.round(W * H / 230);
  for (let k = 0; k < GN; k++) { const x = Math.floor(gr() * W), y = Math.floor(gr() * H), vert = gr() > 0.6; if (gr() > 0.35 + crumb(x, y) * 0.6) continue;
    if (F.kind(x, y) !== 1 || F.kind(x + 1, y) !== 1 || F.kind(x, y + 1) !== 1 || F.get(x, y) === R[0]) continue; const c = idx(R, 3); F.set(x, y, c, 1); F.set(vert ? x : x + 1, vert ? y + 1 : y, c, 1);
    F.set(vert ? x - 1 : x, vert ? y + 1 : y + 1, R[0], 1); }   // a grain of grit, its own shadow under it
  F.clean(2); return F.img();
}
// Gallows Hill: the hill's grey stone broken up in its own dark soil, kept low (it is the inside of the hill, under
// the turf he walks on, and must never outshine it): a few long slabs lying in the old bedding, blocks among them, and
// gravel, sizes three to one and more, with soil showing between every stone. Each stone a hull of facets toned by
// how it faces the moon, three steps of the grey at most.
function rockEarth() {
  const W = 512, H = 128, F = new Field(W, H), r = rng(4242), used = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) F.set(x, y, idx(EA, pn(x, y, 32, 8, 16, 16, 7) > 0.6 ? 1 : 0), 1);
  const clear = (x, y, rx, ry) => used.every(([a, b, ra, rb]) => { const dx = Math.abs(mod(x - a + W / 2, W) - W / 2), dy = Math.abs(mod(y - b + H / 2, H) - H / 2); return dx > rx + ra + 2 || dy > ry + rb + 2; });
  const bed = (x, j) => (j + 0.5) * (H / 6) + Math.sin((x / W) * 6.283 * 2 + j * 1.7) * 3;   // the old bedding the slabs still lie in
  for (const [n, rx0, rx1, ry0, ry1, b, slab] of [[9, 16, 30, 4.5, 6.5, 1, true], [26, 7, 13, 3.5, 6, 1, false], [70, 2.5, 5, 2, 3.4, 0, false]])
    for (let k = 0, tries = 0; k < n && tries < 4000; tries++) { const rx = rx0 + r() * (rx1 - rx0), ry = ry0 + r() * (ry1 - ry0), x = r() * W, j = Math.floor(r() * 6), y = slab ? bed(x, j) : r() * H;
      if (!clear(x, y, rx, ry)) continue; used.push([x, y, rx, ry]); k++;
      stone(F, x, y, rx, ry, 777 + used.length * 13, { R: GROT, b: b + (r() < 0.25 ? 1 : 0), max: 2, n: slab ? 7 + Math.floor(r() * 3) : 5 + Math.floor(r() * 3) }); }
  F.clean(2); return F.img();
}

// an earth taken down n steps of its own ramps (the back of a burrow: the same ground, in the dark behind him)
export function dimmed(img, n = 2) { const R = [EA, RT, GROT, ST, DIRT, CHAR, ASH, MO, BK], map = new Map();
  for (const ramp of R) ramp.forEach((c, i) => { if (!map.has(c)) map.set(c, ramp[Math.max(0, i - n)]); });
  const o = new Img(img.w, img.h); for (let i = 0; i < img.d.length; i++) o.d[i] = map.get(img.d[i]) ?? img.d[i]; return o; }
// the floor of a burrow, trodden: packed earth with a hard lit edge two pixels deep along its top, in the cool grey
// of trodden stone-dust (where he walks, row 0: it must read against the dark of the burrow), a step down under it,
// then broken into the earth below; grit trodden in under the lit edge, at no fixed place (k: one of LIPN variants,
// laid in no order)
export function burrowFloor(k = 0) { const img = new Img(16, 16), hh = (a, b) => hash(a, b, 41 + k * 17);
  for (let x = 0; x < 16; x++) { const e = x === 0 || x === 15;
    img.px(x, 0, e || hh(x >> 1, 0) > 0.35 ? GROT[5] : GROT[4]); img.px(x, 1, GROT[e || hh(x >> 2, 1) > 0.5 ? 4 : 3]); img.px(x, 2, EA[3]); img.px(x, 3, EA[3]);
    img.px(x, 4, EA[e || hh(x >> 1, 3) > 0.45 ? 2 : 3]); img.px(x, 5, EA[e || hh(x >> 1, 4) > 0.6 ? 1 : 2]); if (!e && hh(x >> 1, 5) > 0.55) img.px(x, 6, EA[1]); }
  const r = rng(4100 + k * 29), n = k % 3 === 2 ? 0 : 1 + (k & 1);
  for (let i = 0; i < n; i++) { const x = 2 + Math.floor(r() * 11), y = 3 + Math.floor(r() * 2); img.px(x, y, GROT[4]); img.px(x + 1, y, GROT[3]); img.px(x, y + 1, EA[1]); img.px(x + 1, y + 1, EA[1]); }   // grit trodden in, its shadow under it
  if (k === 4) { for (const [x, c] of [[6, RT[2]], [7, RT[3]], [8, RT[3]], [9, RT[2]], [10, RT[1]]]) img.px(x, 4, c); img.px(5, 5, RT[1]); img.px(11, 5, RT[1]); }   // a root's back come up through the floor
  return img; }

// ---------------------------------------------------------------- the lips
// A lip tile is 16 x 24: the walking line on row 8 (d = 0, where he stands: collision and paint agree), what grows on
// it above, the sod under it and the line of shadow its edge throws on the earth below. The earth itself is the room's
// own fill, laid first, and shows under the sod. Six variants a stretch, and the room lays them in an order of its own
// (src/world.js), so every variant shares its two edge columns: the grass there, the depth of the sod, the colour of
// the walking line. All that makes a tile itself (a tuft, a stone, a rut, litter, a joint with grass in it) stays
// two pixels inside it. The slopes are the same lip run down the diagonal, the earth under them the room's fill too.
export const LIPN = 6;
const LS = {   // per stretch: G what grows, sb the sod's depth, hm the tallest blade, tufts per tile, stub how thick the short grass
  a: { G: GR, sb: 4, hm: 5, tufts: [1, 2], stub: 0.45 },
  b: { G: MO, sb: 4, hm: 2, tufts: [0, 0], stub: 0 },
  c: { G: GR, sb: 5, hm: 8, tufts: [2, 3], stub: 0.8, lean: 1 },
  d: { G: OLV, sb: 3, hm: 4, tufts: [0, 2], stub: 0.3 },
  e: { G: GRAVE, sb: 4, hm: 4, tufts: [1, 2], stub: 0.5 },
  f: { G: CHAR, sb: 3, hm: 5, tufts: [0, 0], stub: 0 },
  g: { G: GR, sb: 11, hm: 3, tufts: [0, 0], stub: 0 },
};
// paint one column of a lip at x: d0 its walking line's row in the image, k its variant, s the stretch; h the grass on it
// the oakwood's litter: drifts of their own widths and places in each variant (none in one), moss between and over
// every join; lipCol and lipTile both ask it
const LITTER = [[[3, 6]], [[2, 3], [9, 5]], [], [[6, 7]], [[4, 4], [11, 2]], [[8, 3]]];
const litterAt = (x, k) => LITTER[k % LITTER.length].some(([a, w]) => x >= a && x < a + w), litterEnd = (x, k) => LITTER[k % LITTER.length].some(([a, w]) => x === a || x === a + w - 1);
function lipCol(img, s, x, y0, k, edge, h, lean) {
  const L = LS[s], G = L.G, P = (d, c) => { if (y0 + d >= 0 && y0 + d < img.h) img.px(x, y0 + d, c); }, hh = (a, b) => hash(a, b, 900 + k * 7 + s.charCodeAt(0));
  const sod = L.sb + (edge ? 0 : (hh(x >> 2, 1) > 0.7 ? 1 : 0));
  if (s === 'b') {   // the oakwood: a mat of moss cushions and leaf litter over humus
    const moss = edge || !litterAt(x, k);   // (moss over every join, so no tile's litter ends against the next one's moss in a cut)
    P(0, moss ? MO[edge || hh(x >> 1, 0) > 0.4 ? 6 : 5] : RT[edge || hh(x >> 1, 0) > 0.45 ? 5 : 4]); P(1, moss ? MO[5] : RT[4]); P(2, moss ? MO[4] : RT[hh(x >> 1, 2) > 0.5 ? 3 : 4]); P(3, moss || litterEnd(x, k) ? MO[3] : RT[2]);   // (its top lit: he must read where he stands; a drift's ends rounded off)
    for (let d = 4; d < sod; d++) P(d, EA[1]); P(sod, EA[0]); if (!edge && hh(x, 5) > 0.5) P(sod + 1, EA[0]);
  } else if (s === 'f') {   // the blight: a crust of ash on charred soil
    P(0, ASH[hh(x >> 1, 0) > 0.55 ? 5 : 4]); P(1, ASH[hh(x >> 2, 1) > 0.4 ? 3 : 4]); P(2, hh(x >> 1, 2) > 0.5 ? ASH[2] : CHAR[3]);
    for (let d = 3; d < sod + 2; d++) P(d, CHAR[hh(x >> 1, d) > 0.55 ? 2 : 1]); P(sod + 2, CHAR[0]); if (!edge && hh(x, 6) > 0.5) P(sod + 3, CHAR[0]);
  } else if (s === 'g') {   // the setts, in two courses, each variant its own joints (the top course always jointed where tiles meet, the lower
    // course bridging that joint), so no two kerbs in a row are the same; each sett lit along its top and its east end.
    // The sett that bridges a join is half in one tile, half in the next: one tone in every variant.
    const JT = [[8], [6, 11], [9], [5], [7, 12], [10]][k % 6], JL = [[4, 12], [3, 9], [4, 13], [2, 10], [3, 10], [5, 13]][k % 6];
    for (let d = 0; d <= 12; d++) { const top = d < 5, J = top ? [0, ...JT, 16] : JL, dd = top ? d : d - 6, jd = d === 5 || d === 11;
      const prv = J.filter((j) => j <= x).pop(), nxt = J.find((j) => j > x), joint = J.includes(x), dl = prv === undefined ? 9 : x - prv, dr = nxt === undefined ? 9 : nxt - x, sett = (top ? 0 : 10) + J.indexOf(prv ?? -1) + 1;
      let c; if (d === 12) c = EA[0]; else if (jd) c = ST[1]; else if (joint) c = ST[dd === 0 ? 3 : 1];
      else { const bridge = !top && (prv === undefined || nxt === undefined), b = bridge ? 4 : 4 + (hh(sett, 7) > 0.55 ? 1 : 0) - (hh(sett, 8) > 0.8 ? 1 : 0); let t = b + (dd === 0 ? 2 : dd === 1 ? 1 : 0) + (dr === 1 ? 1 : dl === 1 ? -1 : 0) - (dd === 4 ? 2 : dd === 3 ? 1 : 0);
        if ((dl === 1 || dr === 1) && dd === 0) t -= 1; if (hh((x >> 1) + sett * 5, d >> 1) > 0.9 && dd > 1 && dd < 4) t -= 1; c = idx(ST, t); }
      P(d, c); }
  } else {   // turf: a lit walking line, the sod in its steps, its ragged foot in the earth
    const R = G; P(0, edge ? R[x === 0 ? 4 : 5] : R[hh(x >> 1, 0) > 0.35 ? 5 : 4]); P(1, R[hh(x >> 1, 1) > 0.5 ? 4 : 3]);
    if (s === 'e') { P(0, edge || hh(x >> 1, 0) > 0.4 ? BONE[1] : R[5]); P(1, R[5]); }   // the barrows' turf: frost along its top catches the moon
    for (let d = 2; d < sod - 1; d++) P(d, R[hh(x >> 1, d) > 0.55 ? 3 : 2]);
    P(sod - 1, !edge && hh(x, 4) > 0.6 ? (s === 'c' ? DIRT[2] : EA[3]) : R[2]);
    let d = sod; if (s === 'c') { P(d, DIRT[2]); P(d + 1, DIRT[hh(x >> 1, 9) > 0.8 ? 3 : 1]); P(d + 2, DIRT[1]); d += 3; }   // the river's mud, a wet glint in it
    P(d, EA[0]); if (s === 'd') { P(d + 1, EA[0]); P(d + 2, EA[edge || hh(x, 6) > 0.5 ? 0 : 1]); } else if (!edge && hh(x, 5) > 0.45) P(d + 1, EA[0]);   // (the hill's turf lies on its stone in a band of dark soil)
  }
  // the grass on it
  for (let j = 1; j <= h; j++) { const tip = j === h, lx = lean && j > h * 0.6 ? lean : 0; const c = tip ? G[h > 2 || lean > 0 ? 5 : 4] : j === 1 ? G[3] : G[4];
    if (x + lx >= 0 && x + lx < img.w && y0 - j >= 0) img.px(x + lx, y0 - j, c); }
}
// one tile of a stretch's lip: k its variant (0..LIPN-1)
export function lipTile(s, k) {
  const img = new Img(16, 24), r = rng(5150 + k * 97 + s.charCodeAt(0) * 13), L = LS[s], H = new Array(16).fill(0), LN = new Array(16).fill(0);
  H[0] = s === 'b' || s === 'f' || s === 'g' ? 0 : 1; H[15] = s === 'b' || s === 'f' || s === 'g' ? 0 : 2;   // the shared edges
  for (let x = 2; x < 14; x++) if (r() < L.stub) H[x] = 1 + (r() < 0.4 ? 1 : 0);
  const nt = L.tufts[0] + Math.floor(r() * (L.tufts[1] - L.tufts[0] + 1));
  for (let t = 0; t < nt; t++) { const cx = 3 + Math.floor(r() * 10), nb = 3 + Math.floor(r() * 3), lean = L.lean ? (r() < 0.7 ? 1 : -1) : 0;
    for (let b = 0; b < nb; b++) { const off = Math.round((b - (nb - 1) / 2) * 1.2), x = cx + off; if (x < 2 || x > 13) continue; const hgt = Math.max(1, Math.round(L.hm * (1 - Math.abs(off) / 4.5) * (0.65 + r() * 0.35)));
      if (hgt > H[x]) { H[x] = hgt; LN[x] = lean && Math.abs(off) <= 1 ? lean : off > 0 ? 1 : off < 0 && hgt > 3 ? -1 : 0; } } }
  // a bare rut on the road (the wood's edge): no grass, trodden earth, a pebble
  let bare = null; if (s === 'a' && (k === 1 || k === 4)) { const x0 = 3 + Math.floor(r() * 3), w = 5 + Math.floor(r() * 4); bare = [x0, Math.min(13, x0 + w)]; for (let x = bare[0]; x <= bare[1]; x++) H[x] = 0; }
  for (let x = 0; x < 16; x++) lipCol(img, s, x, 8, k, x === 0 || x === 15, H[x], Math.abs(LN[x]) && H[x] > 2 ? LN[x] : 0);
  const P = (x, d, c) => img.px(x, 8 + d, c);
  if (bare) { for (let x = bare[0]; x <= bare[1]; x++) { const e = x === bare[0] || x === bare[1]; P(x, 0, e ? GR[4] : EA[hash(x >> 1, k, 3) > 0.45 ? 5 : 4]); P(x, 1, e ? GR[3] : EA[4]); P(x, 2, EA[3]); P(x, 3, EA[2]); }
    const px = bare[0] + 2 + Math.floor(r() * Math.max(1, bare[1] - bare[0] - 4)); P(px, 0, GROT[3]); P(px + 1, 0, GROT[5]); P(px, -1, GROT[4]); P(px + 1, -1, GROT[6]); P(px - 1, 0, EA[2]); }
  // the hill's own stone, bedded in the turf and a pixel proud of it
  // (a low slab, its top flush with the walking line but for a shoulder a pixel proud, its foot ragged in the sod)
  if (s === 'd' && k === 0) { const w = 7 + Math.floor(r() * 4), x0 = 2 + Math.floor(r() * (12 - w)), pr = [Math.floor(w * 0.35), Math.floor(w * 0.7)];
    for (let i = 0; i < w; i++) { const tp = i > pr[0] && i < pr[1] ? -1 : 0, bt = 3 + (hash(i >> 1, k, 51) > 0.5 ? 1 : 0) - (i === 0 || i === w - 1 ? 2 : 0);
      for (let d = tp; d <= bt; d++) { let t = 2 + (d === tp ? 2 : d === tp + 1 ? 1 : 0) + (i >= w - 2 && d < bt ? 1 : 0) - (i === 0 ? 1 : 0) - (d === bt ? 1 : 0); P(x0 + i, d, idx(GROT, Math.min(t, 5))); }
      P(x0 + i, bt + 1, EA[0]); if (tp < 0) for (let d = -8; d < -1; d++) img.px(x0 + i, 8 + d, 0); } }
  // heather on the hill: a low tuft with its flowers
  if (s === 'd' && k === 3) { const cx = 4 + Math.floor(r() * 7); for (const [i, h] of [[-2, 1], [-1, 2], [0, 3], [1, 2], [2, 2], [3, 1]]) { for (let j = 1; j <= h; j++) P(cx + i, -j, j === h ? HEATH[i > 0 ? 5 : 4] : OLV[3]); } }
  // the oakwood: moss cushions, curled leaves on the litter, an acorn, a fern's crozier
  if (s === 'b') { for (let x = 2; x < 14; x++) { const moss = !litterAt(x, k); if (moss && hash(x >> 1, 4, k) > 0.35) { P(x, -1, MO[hash(x, 5, k) > 0.5 ? 5 : 4]); if (hash(x >> 1, 6, k) > 0.7) P(x, -2, MO[5]); } }
    for (let n = 0; n < (k === 0 ? 2 : k === 4 ? 1 : 0); n++) { const x = 2 + Math.floor(r() * 11), up = r() < 0.5; P(x, -1, RT[3]); P(x + 1, -1, RT[2]); if (up) P(x + 1, -2, RT[4]); else P(x - 1, -1, RT[1]); }   // (curled leaves in two variants of six: litter lies in drifts, not one to a stride)
    if (k === 3) { const x = 6 + Math.floor(r() * 4); P(x, -1, RT[2]); P(x + 1, -1, RT[1]); P(x, -2, AUT[4]); P(x + 1, -2, AUT[3]); P(x, -3, AUT[5]); }
    if (k === 5) { const x = 3 + Math.floor(r() * 3); for (let i = 0; i < 8; i++) { P(x + i, -1 - (i > 2 && i < 6 ? 1 : 0), BK[i > 5 ? 3 : 4]); P(x + i, -(i > 2 && i < 6 ? 1 : 0), BK[2]); } P(x + 8, -1, BK[2]); } }   // a fallen twig over the litter
  // the blight: burnt stubble, snapped; a cinder in the crust
  if (s === 'f') { for (let n = 0; n < 1 + Math.floor(r() * 3); n++) { const x = 2 + Math.floor(r() * 11), h = 1 + Math.floor(r() * 3); for (let j = 1; j <= h; j++) P(x, -j, j === h ? CHAR[4] : CHAR[2]); if (r() < 0.6) { P(x + 1, -1, CHAR[3]); if (h > 1) P(x + 1, -2, CHAR[4]); } }
    for (let x = 2; x < 14; x++) if (hash(x >> 1, 7, k) > 0.72) P(x, -1, ASH[4]);
    if (k === 2) { const x = 5 + Math.floor(r() * 6); P(x, 1, EMB[1]); P(x + 1, 1, EMB[2]); P(x + 1, 0, EMB[1]); } }
  // the setts: grass in a joint of the top course, a cracked sett
  if (s === 'g') { if (k === 1) for (const [i, h] of [[-1, 1], [0, 2], [1, 1]]) for (let j = 1; j <= h; j++) P(6 + i, -j, GR[j === h ? 5 : 4]);
    if (k === 3) for (let d = 1; d < 4; d++) P(3 + (d >> 1), d, ST[2]); }
  return img;
}
// a slope of the stretch: the lip run down the diagonal (rise: up to the east). 16 x 24, the walking line at the top of
// column x on row 8 + (rise ? 15 - x : x); the earth under it is the room's fill (src/world.js lays it in steps).
// (16 x 40, drawn after every cell's earth: its band runs on below its own cell into the one under its foot, as deep
// as the flat lip's, so the sod and its shadow never end in a vertical cut where the slope meets the flat)
export function slopeTile(s, rise) {
  const img = new Img(16, 40), r = rng(6150 + (rise ? 1 : 0) + s.charCodeAt(0) * 13), L = LS[s];
  for (let x = 0; x < 16; x++) { const top = 8 + (rise ? 15 - x : x), h = s === 'g' || s === 'b' || s === 'f' ? 0 : (x === 0 || x === 15 ? 1 : r() < L.stub + 0.2 ? 1 + Math.floor(r() * Math.min(3, L.hm)) : 0);
    if (s === 'g') { for (let d = 0; d < 6 && top + d < 40; d++) img.px(x, top + d, d === 0 ? ST[6] : d === 1 ? ST[5] : d === 5 ? ST[1] : ST[(x + (rise ? 0 : 3)) % 6 === 0 ? 2 : 4]); continue; }
    lipCol(img, s, x, top, 7, s === 'b', h, 0); }   // (the oakwood's bank all moss, as its flat is where tiles meet: the litter would leave the slope a bare tan line)
  for (let y = 0; y < 40; y++) for (let x = 0; x < 16; x++) { const top = 8 + (rise ? 15 - x : x); if (y > top + 12) img.px(x, y, 0); }
  return img;
}

// ---------------------------------------------------------------- the boughs
// A bough he stands on (16 x 24, the walk on row 0): a round limb seven pixels deep, not a plank. Its top takes the
// moon (moss on it in the leafy stretches, the bark's own lit step on the hill, ash on the blight's), its flank steps
// down into the core shadow under it, furrows run along it a pixel deep with their upper lips lit, and a knot or a
// healed stub breaks one of them. A free end narrows over six pixels to a sawn or snapped end with its grain showing.
// Leaves hang under the leafy ones in clumps lit on their upper right; nothing grows above the walk. The middle piece
// comes in three variants (pm, pm1, pm2: src/world.js) and every piece shares its edge columns, so they join in any
// order. kind: pl (its west end free), pr (east end free), pm (both joined), p1 (both free).
// A limb grown out of its bole (src/woods.js r.bk) is deep at its root and thins toward its tip: o.d0 and o.d1 its depth
// at this piece's west and east edges (pm, a pixel a piece), o.th the depth a free end (pl, pr) tapers from; the free
// end then splits, a twig hanging off it.
export function boughTile(kind, v, o = {}) {
  const img = new Img(16, 24), R = o.R || BK, burnt = R === CHAR, leafy = !!o.leafy, LR = o.LR || FOL, sd = 7300 + v * 31 + kind.charCodeAt(1) * 7 + (o.d0 ?? o.th ?? 0) * 101, r = rng(sd);
  const fl = kind === 'pl' || kind === 'p1', fr = kind === 'pr' || kind === 'p1', TH = o.th ?? 7, P = (x, y, c) => img.px(x, y, c), tap = o.d0 !== undefined, TB = tap ? (o.d0 + o.d1) / 2 : TH;
  // The underside's line. Two middles meet at TH, so a run joins; inside, each variant has its own shape (v0 sags a
  // little and then more, v1 swells round a knot, v2 pinches to a waist where a dead twig leaves it), and they fall in
  // no order (world.js), so the limb is never a plank. A free end tapers to a point, the last third of it thinning fast.
  const mid = (x) => v === 0 ? TH + (x >= 4 && x <= 11 ? 1 : 0) : v === 1 ? TH + (x >= 8 && x <= 13 ? 1 : 0) : TH - (x >= 5 && x <= 10 ? 1 : 0);
  const th = (x) => { if (tap) return Math.round(o.d0 + (o.d1 - o.d0) * (x + 0.5) / 16); const dl = fl ? x : 99, dr = fr ? 15 - x : 99, d = Math.min(dl, dr); return d < 9 ? Math.max(2, Math.round(2 + d * (TH - 2) / 8)) : fl || fr ? TH : mid(x); };
  // the leaves first, under the limb (it is painted over them, so its top is never hidden): sprays of unequal size,
  // none at all under some lengths
  // (each spray is a few small clumps lit from the moon's side, every one kept inside x0..x1, so no clump is cut where a
  // tile meets the next)
  const spray = (cx, cy, rx, seed, x0 = 1, x1 = 14, y0 = 3) => { const q = rng(seed), n = 2 + Math.round(rx * 0.7);
    for (let i = 0; i < n; i++) { const ax = 1.9 + q() * 1.4, ay = 1.5 + q() * 0.9, x = clamp(cx + (q() - 0.5) * 2 * rx, x0 + ax, x1 + 1 - ax), y = cy + (q() - 0.35) * 1.4 - Math.abs(x - cx) * 0.12;
      img.ellipse(x, y, ax, ay, (px, py, u, v) => { if (px < x0 || px > x1 || py < y0) return 0; const l = u * LX + v * LY; return idx(LR, 1 + (l > 0.4 ? 2 : l > 0 ? 1 : 0) - (v > 0.5 ? 1 : 0)); }); } };
  // (v0 one great spray the width of the tile, v1 a lesser one where it falls, v2 none but a sprig: laid in no order and
  // never twice running, a run of bough reads as sprays of their own sizes with gaps between)
  if (leafy) { const sprays = fl || fr ? [] : v === 0 ? [[7.5, 5]] : v === 1 ? [[4 + r() * 7, 2.6 + r()]] : [];
    for (const [cx, rx] of sprays) spray(cx, TB + 1.6 + r() * 0.8, rx, sd + Math.round(cx * 7), 2, 13);
    if (v === 2 && !fl && !fr) { const x = 9 + Math.floor(r() * 3); for (let j = 0; j < 3; j++) P(x + (j > 1 ? 1 : 0), Math.round(TB) + j, idx(LR, 0)); spray(x + 1, TB + 4, 1.2, sd + 9, x - 2, x + 4); }   // a sprig hung on a thread of stalk
    if (fl) spray(4, TH - 0.5, 3, sd + 21, 0, 8); if (fr) spray(11, TH - 0.5, 3, sd + 23, 7, 15);   // (TH: a free end's own depth)
    for (let x = 0; x < 16; x++) for (let y = 0; y < 3; y++) img.px(x, y, 0); }
  // a dead twig off the waist of v2 (bare and burnt limbs too): two pixels thick where it leaves, one at its end
  if (v === 2 && !fl && !fr) { const x0 = 6 + Math.floor(r() * 3); for (let k = 0; k < 6; k++) { const x = x0 - Math.floor(k * 0.9), y = th(x0) - 1 + Math.ceil(k * 0.6); P(x, y, idx(R, k < 3 ? 2 : 1)); if (k < 3) P(x, y + 1, idx(R, 0)); } }
  // the limb, column by column: a lit top, the round of it a step at a time, the dark belly
  for (let x = 0; x < 16; x++) { const t = th(x), b = 3;
    for (let j = 0; j < t; j++) { const q = j / Math.max(1, t - 1); let c = idx(R, b + (q < 0.18 ? 1 : q < 0.5 ? 0 : q < 0.8 ? -1 : -2));
      if (j === 0) c = leafy ? MO[(x === 0 || x === 15) ? 4 : hash(x >> 1, 0, sd) > 0.4 ? 5 : 4] : burnt ? ASH[(x === 0 || x === 15) ? 3 : hash(x >> 1, 0, sd) > 0.6 ? 4 : 3] : idx(R, b + (hash(x >> 1, 0, sd) > 0.5 || x === 15 ? 3 : 2));
      if (j === 1 && leafy && x > 0 && x < 15 && hash(x >> 1, 1, sd) > 0.62) c = MO[3];
      P(x, j, c); }
    P(x, t, idx(R, 0)); if (x > 0 && th(x - 1) !== t) P(x, Math.max(t, th(x - 1)) - 1, idx(R, 1)); if (x < 15 && th(x + 1) !== t) P(x, Math.max(t, th(x + 1)) - 1, idx(R, 1)); }   // (where the underside steps, its corner eased)
  // the bark: two furrows the length of the limb, on rows 2 and 4 where a tile meets the next (so they run on from
  // tile to tile), each wandering a row up or down inside it and broken where a plate of bark bridges it; the lip
  // over a furrow lit where it faces the moon; here and there a crack across a plate
  const gaps = (f) => { const g = new Set(); for (let n = 0; n < 1 + (r() < 0.5 ? 1 : 0); n++) { const x = 2 + Math.floor(r() * 11), L = 2 + Math.floor(r() * 2); for (let i = 0; i < L; i++) g.add(x + i); } return g; };
  for (const [f, base] of [[0, 2], [1, 4], ...(Math.min(th(0), th(15)) >= 10 ? [[2, 7]] : [])]) { const G = gaps(f), a = 3 + Math.floor(r() * 4), b = a + 3 + Math.floor(r() * 5), dy = (v + f) % 3 === 1 ? -1 : 1;
    for (let x = 0; x < 16; x++) { const row = base + (x >= a && x <= b ? dy : 0); if (G.has(x) || row < 2 || row >= th(x) - 1) continue; P(x, row, idx(R, burnt ? 0 : 1)); if (row > 1 && hash(x >> 1, f + 3, sd) > 0.45 && !G.has(x - 1)) P(x, row - 1, idx(R, burnt ? 2 : 4)); } }
  for (let n = 0; n < 2; n++) { const x = 2 + Math.floor(r() * 12); if (th(x) < 6) continue; P(x, 3, idx(R, 1)); }   // a crack across a plate
  if (v === 1 && !fl && !fr) knot(img, 10, 3, R, 3);   // the knot the limb swells round
  if (leafy && v === 0 && !fl && !fr) spray(5 + r() * 5, TB - 0.5, 2, sd + 77, 3, 12, 5);   // a clump in front of the belly (off the walking line: rows 5 and down)
  if (burnt) for (let x = 2; x < 14; x++) if (hash(x >> 2, 9, sd) > 0.55 && hash(x, 10, sd) > 0.3) P(x, 1, CHAR[5]);   // the char's glassy sheen along its upper flank
  // a free end: the point it tapers to, sawn (its rings in the end grain) where a woodman took it, snapped where it broke
  const end = (x, dir) => { const t = th(x); if (!burnt && hash(v, x, sd) < 0.4) { for (let j = 0; j < t; j++) P(x, j, j === 0 ? idx(R, 4) : RT[j === t - 1 ? 2 : 3]); }
    else { if (t > 2) P(x, t - 1, 0); P(x - dir, 1, idx(R, 4)); } };
  if (fl) end(0, -1); if (fr) end(15, 1);
  // a grown limb's free end splits: a twig leaves its underside a little short of the end and hangs off past it
  if (o.th !== undefined) for (const [on, x0, dir] of [[fr, 10, 1], [fl, 5, -1]]) { if (!on) continue; const y0 = th(x0) - 1;
    for (let k = 0; k < 6; k++) { const x = x0 + dir * Math.round(k * 0.8), y = y0 + 1 + Math.round(k * 0.7); if (x < 0 || x > 15) break; P(x, y, idx(R, k < 2 ? 2 : 1)); if (k < 3) P(x, y + 1, idx(R, 0)); } }
  return img;
}
// every bough frame of a stretch: { pl, pm, pm1, pm2, pr, p1 }
export function boughSet(o = {}) { const B = {}; for (const k of ['pl', 'pr', 'p1']) B[k] = boughTile(k, 0, o); for (let v = 0; v < 3; v++) B['pm' + (v || '')] = boughTile('pm', v, o); return B; }
// the pieces of a limb grown out of its bole (src/woods.js r.bk): ptE<d> thins from d+1 at its west edge to d at its
// east (the bole to the west), ptW<d> the other way; peE<d> a free end to the east from depth d, peW<d> to the west
export function grownSet(o = {}) { const B = {};
  for (let d = 7; d <= 11; d++) { B['ptE' + d] = boughTile('pm', d % 3, { ...o, d0: d + 1, d1: d }); B['ptW' + d] = boughTile('pm', (d + 1) % 3, { ...o, d0: d, d1: d + 1 }); }
  for (let d = 7; d <= 12; d++) { B['peE' + d] = boughTile('pr', 0, { ...o, th: d }); B['peW' + d] = boughTile('pl', 0, { ...o, th: d }); }
  return B; }

// ---------------------------------------------------------------- previews: node tools/art/woods_ground.mjs <dir>
if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] || '/tmp/ground';
  const mixX = (x, salt) => { let h = Math.imul(x + salt * 7919, 374761393); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };   // as src/world.js lays the variants
  const only = process.argv[3];
  if (only !== 'lips') for (const k of [0, 1, 2, 'rock', 'char']) { const f = earth(k), g = new Img(f.w * 5, f.h * 5); g.tile(f, 0, 0, g.w, g.h); g.save(`${out}/fill_${k}_5x5.png`); f.save(`${out}/fill_${k}_x4.png`, 4); console.log(k); }
  // the lips on their earth: each stretch's six variants in a run that shuffles them as the room does, and its slopes
  const FOF = { a: 0, b: 1, c: 2, d: 'rock', e: 0, f: 'char', g: 2 }, E = {}; const S = Object.keys(LS), RW = 40, sheet = new Img(16 * 30, RW * S.length);
  S.forEach((s, i) => { const f = E[FOF[s]] || (E[FOF[s]] = earth(FOF[s])), y = i * RW; sheet.tile(f, 0, y + 14, 16 * 30, RW - 14);
    for (let c = 0; c < 22; c++) sheet.blit(lipTile(s, mixX(c + 40, 1) % LIPN), c * 16, y + 6);
    const up = slopeTile(s, true), dn = slopeTile(s, false); for (let c = 22; c < 30; c++) for (let yy = y; yy < y + RW; yy++) for (let x = 0; x < 16; x++) sheet.px(c * 16 + x, yy, 0);
    for (let x = 0; x < 16; x++) for (let yy = y + 6 + 8 + (15 - x); yy < y + RW; yy++) sheet.px(22 * 16 + x, yy, f.get(22 * 16 + x, yy - y - 14 + 64));
    sheet.blit(up, 22 * 16, y + 6); for (let yy = y + 6 + 8; yy < y + RW; yy++) for (let x = 0; x < 16; x++) sheet.px(23 * 16 + x, yy, f.get(23 * 16 + x, yy - y - 14 + 64)); sheet.blit(lipTile(s, 0), 23 * 16, y + 6);
    for (let x = 0; x < 16; x++) for (let yy = y + 6 + 8 + x; yy < y + RW; yy++) sheet.px(24 * 16 + x, yy, f.get(24 * 16 + x, yy - y - 14 + 64)); sheet.blit(dn, 24 * 16, y + 6); });
  sheet.save(`${out}/lips_x4.png`, 4); console.log('lips');
  // the boughs: a run of each stretch's (p1; pl pm pm1 pm2 pm pm2 pm1 pr) against the night
  const BS = [['', { leafy: true }], ['d', { R: BK }], ['e', { leafy: true, LR: [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]] }], ['f', { R: CHAR }]], bsh = new Img(16 * 12, 30 * BS.length); bsh.rect(0, 0, bsh.w, bsh.h, 0xff40201c);
  BS.forEach(([n, o], i) => { const B = boughSet(o); bsh.blit(B.p1, 0, i * 30 + 4); for (let j = 0, pv = -1; j < 9; j++) { let v = mixX(j + 41, 2) % 3; if (v === pv) v = (v + 1 + mixX(j + 41, 7) % 2) % 3; pv = v; bsh.blit(B[j === 0 ? 'pl' : j === 8 ? 'pr' : 'pm' + (v || '')], 32 + j * 16, i * 30 + 4); } });
  bsh.save(`${out}/boughs_x4.png`, 4); console.log('boughs');
}

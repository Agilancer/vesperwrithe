// Tilesets for the generated castle. Every area gets one atlas: the face of its solid mass (fill), its far wall
// (back), the exposed edges of a solid cell, one-way ledges, stairs, door frames, columns, floor dressing and things
// hung from the ceiling. The runtime composer builds a room from the collision grid with these, so every frame
// here is drawn to join its neighbours: fill and back are periodic, edge strips tile along their run.
// Rules as for the hand-painted rooms (docs/ART_BIBLE.md): master ramps only, one light from the upper right,
// texture in clusters, back wall two or three steps under anything you can stand on.
import { shrineFrames } from './shrines.mjs';
import { Img, Atlas, hash, rng, grid, clamp, lerp } from './px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP, INK } from './palette.mjs';
import { idx, bellDevice, cylTone, archD, shifter } from './env.mjs';
import { PLATS, CHAIN, cutPlat, chainTile } from './plats.mjs';
import { LIGHT } from './rig.mjs';

const mod = (a, n) => ((a % n) + n) % n;
const ALL = [...Object.values(E), ...Object.values(Z).filter(Array.isArray), ...Object.values(HP)];
const SH = shifter(ALL);                         // move a colour along its own ramp: SH(c, +1) one step lighter
const up = (c, d = 1) => SH(c, d), dn = (c, d = 1) => SH(c, -d);

// ================================================================ periodic textures
// A Tex is an id map on a torus: each pixel belongs to a piece (stone, plank, plate, brick) or to a joint (-1).
// Pieces are shaded as blocks under the one light: a lit top arris, optionally a lit east edge, a shaded foot.
class Tex {
  constructor(w, h) { this.w = w; this.h = h; this.id = new Int32Array(w * h).fill(-1); this.dt = new Int8Array(w * h); this.n = 0; }
  i(x, y) { return mod(y, this.h) * this.w + mod(x, this.w); }
  get(x, y) { return this.id[this.i(x, y)]; }
  set(x, y, v) { this.id[this.i(x, y)] = v; }
  add(x, y, d) { this.dt[this.i(x, y)] += d; }
}
// widths between min and max that sum to total
function split(total, min, max, rnd) {
  for (let n = 0; n < 400; n++) { const out = []; let s = 0; while (total - s > max) { const w = min + Math.floor(rnd() * (max - min + 1)); out.push(w); s += w; } const last = total - s; if (last >= min && last <= max) { out.push(last); return out; } }
  const k = Math.max(1, Math.round(total / ((min + max) / 2))); return Array.from({ length: k }, (_, i) => Math.round((total * (i + 1)) / k) - Math.round((total * i) / k));
}
// courses: rows of [height, [widths], offset]. The last row and column of every piece is its joint.
function courses(tex, rows, o = {}) {
  let y0 = 0;
  for (const [h, ws, off] of rows) { let x0 = off || 0;
    for (const w of ws) { const id = tex.n++; for (let j = 0; j < h - (o.jy ?? 1); j++) for (let i = 0; i < w - (o.jx ?? 1); i++) tex.set(x0 + i, y0 + j, id); x0 += w; }
    y0 += h; }
  return tex;
}
// regular bond: n courses of height bh, stones of width bw, each course shifted by `shift`
const bond = (tex, bh, bw, shift = bw >> 1, o = {}) => courses(tex, Array.from({ length: Math.round(tex.h / bh) }, (_, r) => [bh, Array(Math.round(tex.w / bw)).fill(bw), (r * shift) % bw]), o);
// coursed: every course its own run of widths
const coursedP = (tex, bh, min, max, seed) => { const r = rng(seed); return courses(tex, Array.from({ length: Math.round(tex.h / bh) }, () => [bh, split(tex.w, min, max, r), Math.floor(r() * tex.w)])); };
// rubble: a jittered lattice of stones on the torus, rounded-square distance so stones read as blocks
function cells(tex, nx, ny, o = {}) {
  const W = tex.w, H = tex.h, cw = W / nx, ch = H / ny, jit = o.jit ?? 0.55, seed = o.seed || 1, gap = o.gap ?? 1.05, k = o.k ?? ch / cw, S = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) S.push([(i + 0.5 + (hash(i, j, seed) - 0.5) * jit + (j & 1 ? 0.5 : 0)) * cw, (j + 0.5 + (hash(i, j, seed + 1) - 0.5) * jit) * ch]);
  const base = tex.n; tex.n += S.length;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let d1 = 1e9, d2 = 1e9, id = -1;
    for (let s = 0; s < S.length; s++) { let dx = x + 0.5 - S[s][0], dy = y + 0.5 - S[s][1]; dx -= Math.round(dx / W) * W; dy -= Math.round(dy / H) * H;
      const ax = Math.abs(dx) * k, ay = Math.abs(dy), d = Math.max(ax, ay) * 0.75 + (ax + ay) * 0.25; if (d < d1) { d2 = d1; d1 = d; id = s; } else if (d < d2) d2 = d; }
    tex.set(x, y, d2 - d1 < gap ? -1 : base + id); }
  return tex;
}
// weathering clusters: a piece that weathers gets one, inside its own face
const CL = ['.xx.|xxxx|.xxx', 'xx|xx', '..xxx...|.xxxxxx.|xxxxxxxx|.xxxx...', 'xxx.....|xxxxx...|.xxxxxxx|...xxxx.', 'x.|xx|xx|.x', '.xxxx.|xxxxxx', 'xx....|xxxx..|xxxxxx|.xxxxx|..xxx.', 'xxx|.xx'].map((s) => s.split('|'));
function weather(tex, seed, share = 0.25, dark = 0.62) {
  const lists = new Map(); for (let i = 0; i < tex.id.length; i++) { const id = tex.id[i]; if (id < 0) continue; if (!lists.has(id)) lists.set(id, []); lists.get(id).push(i); }
  for (const [id, list] of lists) { if (hash(id, 7, seed) >= share) continue;
    const cl = CL[Math.floor(hash(id, 8, seed) * CL.length)], p = list[Math.floor(hash(id, 9, seed) * list.length)], px = p % tex.w, py = (p / tex.w) | 0, s = hash(id, 10, seed) < dark ? -1 : 1;
    cl.forEach((row, j) => { for (let i = 0; i < row.length; i++) { if (row[i] !== 'x') continue; const X = px + i - (row.length >> 1), Y = py + j - (cl.length >> 1);
      if (tex.get(X, Y) === id && tex.get(X + 1, Y) === id && tex.get(X - 1, Y) === id && tex.get(X, Y + 1) === id && tex.get(X, Y - 1) === id) tex.add(X, Y, s); } }); }
  return tex;
}
// render: o.base face tone, o.joint, o.top (+ top arris), o.east, o.foot, o.west, o.vary(id) tone per piece, o.ramp(id) ramp per piece
function paint(tex, R, o = {}) {
  const img = new Img(tex.w, tex.h), b = o.base ?? 3, jt = o.joint ?? b - 1, top = o.top ?? 1, east = o.east ?? 0, foot = o.foot ?? 0, west = o.west ?? 0;
  for (let y = 0; y < tex.h; y++) for (let x = 0; x < tex.w; x++) {
    const id = tex.get(x, y), d = tex.dt[tex.i(x, y)]; let t;
    if (id < 0) t = jt + d;
    else { t = b + (o.vary ? o.vary(id) : 0) + d; const u = tex.get(x, y - 1) !== id, r = tex.get(x + 1, y) !== id, f = tex.get(x, y + 1) !== id, l = tex.get(x - 1, y) !== id;
      if (u) t += top; else if (r) t += east; if (f) t -= foot; else if (l) t -= west; }
    img.px(x, y, idx((o.ramp && o.ramp(id, x, y)) || R, t));
  }
  return img;
}
const vary3 = (seed, lo = 0.14, hi = 0.88) => (id) => { const h = hash(id, 3, seed); return h < lo ? -1 : h > hi ? 1 : 0; };
// wrap-aware pixel ops on a periodic image
const wpx = (img, x, y, c) => img.px(mod(x, img.w), mod(y, img.h), c);
const wget = (img, x, y) => img.get(mod(x, img.w), mod(y, img.h));

// ================================================================ shapes for dressing and frames
// A part map: draw silhouettes with part numbers, then render each part with its own ramp and shading mode.
// Modes: box (bevel lit from the upper right), cyl (rounded across its width), cylH (rounded top to bottom),
// ball (a sphere under LIGHT), flat.
class Shape {
  constructor(w, h) { this.w = w; this.h = h; this.m = new Uint8Array(w * h); }
  set(x, y, p) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.m[y * this.w + x] = p; return this; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.m[y * this.w + x] : 0; }
  rect(x, y, w, h, p) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, p); return this; }
  poly(pts, p) { let y0 = Infinity, y1 = -Infinity; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) { const yc = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, p); }
    return this; }
  ell(cx, cy, rx, ry, p) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.set(x, y, p); } return this; }
  line(x0, y0, x1, y1, p, w = 1) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2)); for (let s = 0; s <= n; s++) { const x = lerp(x0, x1, s / n), y = lerp(y0, y1, s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) this.set(Math.floor(x - (w - 1) / 2 + i), Math.floor(y - (w - 1) / 2 + j), p); } return this; }
  ring(cx, cy, r0, r1, p, a0 = -Math.PI, a1 = Math.PI) { for (let y = Math.floor(cy - r1); y <= cy + r1; y++) for (let x = Math.floor(cx - r1); x <= cx + r1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx); if (d >= r0 && d < r1 && a >= a0 && a <= a1) this.set(x, y, p); } return this; }
}
function render(img, sh, parts, dx = 0, dy = 0) {
  const W = sh.w, H = sh.h, bb = {};
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = sh.m[y * W + x]; if (!p) continue; const b = bb[p] || (bb[p] = [x, y, x, y]); if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
  for (let y = 0; y < H; y++) { let x = 0;
    while (x < W) { const p = sh.m[y * W + x]; if (!p) { x++; continue; } let e = x; while (e < W && sh.m[y * W + e] === p) e++;
      const P = parts[p]; if (P) for (let i = x; i < e; i++) {
        const same = (a, b) => sh.get(a, b) === p, top = !same(i, y - 1), bot = !same(i, y + 1), rt = !same(i + 1, y), lf = !same(i - 1, y); let t = P.b;
        if (P.mode === 'cyl') { t += cylTone((i - x + 0.5) / (e - x)); if (top) t += P.hi ?? 1; else if (bot) t -= P.lo ?? 1; }
        else if (P.mode === 'cylH') { let a = y, z = y; while (same(i, a - 1)) a--; while (same(i, z + 1)) z++; const v = (y - a + 0.5) / (z - a + 1); t += v < 0.12 ? 1 : v < 0.4 ? 2 : v < 0.62 ? 1 : v < 0.86 ? 0 : -1; if (rt) t += 1; else if (lf) t -= 1; }
        else if (P.mode === 'ball') { const b = bb[p], rx = (b[2] - b[0] + 1) / 2, ry = (b[3] - b[1] + 1) / 2, u = (i + 0.5 - b[0] - rx) / rx, v = (y + 0.5 - b[1] - ry) / ry, nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2]; t += l > 0.86 ? 2 : l > 0.6 ? 1 : l > 0.25 ? 0 : -1; }
        else if (P.mode === 'box') { if (top) t += P.hi ?? 2; else if (rt) t += 1; if (bot) t -= P.lo ?? 1; else if (lf) t -= 1; }
        if (P.tone) t += P.tone(i, y, i - x, e - x);
        img.px(i + dx, y + dy, P.R ? idx(P.R, t) : P.c);
      }
      x = e; } }
  return img;
}
// one stamp of a character grid, colours by map
const stamp = (img, rows, pal, x, y) => { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.' && ch !== ' ' && pal[ch] !== undefined) img.px(x + i, y + j, pal[ch]); } }); return img; };
const flipRows = (rows) => rows.map((r) => [...r].reverse().join(''));
// selective outline: the line takes the tone `c` (a dark of the wall it stands against)
const ol = (img, c) => img.outline(c);
// a straight run of chain: alternating links, lit on the right
function chainV(img, x, y0, y1, R = E.iron) { for (let y = y0, k = 0; y < y1; y += 3, k++) { if (k % 2) { img.px(x, y, R[3]); img.px(x, y + 1, R[2]); img.px(x, y + 2, R[1]); } else { img.px(x - 1, y, R[2]); img.px(x, y, R[4]); img.px(x + 1, y, R[3]); img.px(x - 1, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); img.px(x - 1, y + 2, R[1]); img.px(x, y + 2, R[1]); img.px(x + 1, y + 2, R[2]); } } }
function chainS(img, x0, y0, x1, y1, R = E.iron, sag = 0) { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.6)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); if (i % 2) { img.px(x, y, R[4]); img.px(x + 1, y, R[2]); } else { img.px(x, y, R[3]); img.px(x, y + 1, R[1]); } } }
// a flame: three nested tongues, hard bands
function flame(img, cx, yb, h = 8, R = E.flame) { const w = Math.max(2, Math.round(h * 0.45));
  for (let j = 0; j < h; j++) { const v = j / h, hw = w * Math.sin(Math.min(1, (1 - v) * 1.25) * Math.PI * 0.62) * (v > 0.75 ? 0.6 : 1); for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { if (Math.abs(i + 0.5 - 0.5) > hw + 0.2) continue; const r = Math.abs(i) / Math.max(1, hw); img.px(cx + i, yb - 1 - j, R[r < 0.35 && v < 0.55 ? 4 : r < 0.7 && v < 0.8 ? 3 : v > 0.85 ? 1 : 2]); } } }
const candle = (img, x, yb, h = 6, R = E.wax) => { for (let j = 0; j < h; j++) { img.px(x, yb - 1 - j, R[1]); img.px(x + 1, yb - 1 - j, R[j === h - 1 ? 2 : 2]); } img.px(x, yb - h - 1, R[0]); flame(img, x + 1, yb - h - 1, 4); };

// ================================================================ the edge set
// s.lip: colours of the walking-surface lip from the top row down. s.S / s.W / s.E: underside rows from the bottom,
// west and east face columns from the outside in. decoN/decoS/decoW/decoE add moss, snow, rivets...
function edgeSet(s) {
  const o = {}, L = s.lip.length;
  const eN = new Img(16, 16); s.lip.forEach((c, y) => { if (c) eN.hline(0, 15, y, c); }); if (s.decoN) s.decoN(eN);
  const eS = new Img(16, 16); s.S.forEach((c, k) => { if (c) eS.hline(0, 15, 15 - k, c); }); if (s.decoS) s.decoS(eS);
  const eW = new Img(16, 16); s.W.forEach((c, k) => { if (c) eW.vline(k, 0, 15, c); }); if (s.decoW) s.decoW(eW);
  const eE = new Img(16, 16); s.E.forEach((c, k) => { if (c) eE.vline(15 - k, 0, 15, c); }); if (s.decoE) s.decoE(eE);
  Object.assign(o, { eN, eS, eW, eE });
  // corners: restore the lip over the face strip, turn its end (shade on the west, light on the east), round the foot
  const ld = s.lipDepth ?? L, cNW = new Img(16, 16), cNE = new Img(16, 16), cSW = new Img(16, 16), cSE = new Img(16, 16);
  for (let y = 0; y < ld; y++) for (let x = 0; x < 4; x++) { const c = eN.get(x, y); if (c >>> 24) cNW.px(x, y, x === 0 ? dn(c, y === 0 ? 2 : 1) : c); const c2 = eN.get(15 - x, y); if (c2 >>> 24) cNE.px(15 - x, y, x === 0 ? (y === 0 ? c2 : up(c2)) : c2); }
  for (let k = 0; k < s.S.length; k++) for (let x = 0; x < s.W.length + 1; x++) { const c = eS.get(x, 15 - k); if (c >>> 24) cSW.px(x, 15 - k, dn(c, x === 0 ? 1 : 0)); }
  for (let k = 0; k < s.S.length; k++) for (let x = 0; x < s.E.length + 1; x++) { const c = eS.get(15 - x, 15 - k); if (c >>> 24) cSE.px(15 - x, 15 - k, x === 0 && k === s.S.length - 1 ? s.E[0] : c); }
  if (s.decoC) s.decoC({ cNW, cNE, cSW, cSE });
  return { ...o, cNW, cNE, cSW, cSE };
}

// ================================================================ one-way ledges
// s.rows: colours of the board from the top (y = 0 walks); s.mark(x, y, c, pos) restyles a pixel (joints, nails);
// s.bracket(img, x, dir) draws a bracket under an end (dir -1 west end, +1 east end).
function ledgeSet(s) {
  const mk = (l, r) => { const img = new Img(16, 16); s.rows.forEach((c, y) => { for (let x = 0; x < 16; x++) { let cc = c; if (s.mark) cc = s.mark(x, y, c, { l, r }) ?? c; if ((l && x === 0) || (r && x === 15)) cc = y === 0 ? c : l && x === 0 ? dn(cc) : up(cc); img.px(x, y, cc); } });
    if (l) s.bracket(img, 3, -1); if (r) s.bracket(img, 12, 1); if (s.mid && !l && !r) s.mid(img); return img; };
  return { pl: mk(true, false), pm: mk(false, false), pr: mk(false, true), p1: mk(true, true) };
}
// brackets: a timber knee strut, a stepped stone corbel, an iron L
const strut = (R, b) => (img, x, d) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { const xx = x + (d < 0 ? i - 1 + Math.floor(j * 0.35) : -i + 1 - Math.floor(j * 0.35)); if (j > 0 || i < 2) img.px(xx, 5 + j, idx(R, b + (i === (d < 0 ? 2 : 0) ? 1 : i === 1 ? 0 : -1))); } };
const corbel = (R, b) => (img, x, d) => { for (let s = 0; s < 3; s++) { const hw = 3 - s; for (let j = 0; j < 2; j++) for (let i = -hw; i <= hw; i++) img.px(x + i, 6 + s * 2 + j, idx(R, b + (j === 0 && s === 0 ? 1 : 0) + (i === hw ? 1 : i === -hw ? -1 : 0) - (j === 1 ? 1 : 0))); } };
const ironL = (R) => (img, x, d) => { for (let j = 4; j < 11; j++) { img.px(x, j, R[3]); img.px(x + 1, j, R[1]); } for (let k = 0; k < 6; k++) { const xx = x - d * k; img.px(xx, 4 + (5 - k), R[k ? 2 : 3]); } img.px(x, 11, R[1]); };

// ================================================================ stairs
// Two 8 x 8 steps a tile, centred on the 45-degree collision line so the feet sit on the middle of every tread:
// `up` treads at y 12 (x 0..7) and y 4 (x 8..15). s.tread: nosing colours from the top; s.body(x, y, k, lx, ly):
// the step's face (k = step 0/1, lx/ly inside the step); risers that face west are in shade, east in light.
function stairSet(s) {
  const mk = (rise) => { const img = new Img(16, 16);
    for (let k = 0; k < 2; k++) { const x0 = k * 8, top = rise ? (k ? 4 : 12) : (k ? 12 : 4);
      for (let y = top; y < 16; y++) for (let i = 0; i < 8; i++) { const ly = y - top, x = x0 + i;
        // the riser edge: the face of the step that is exposed (west face going up, east face going down)
        const exposed = rise ? i === 0 && !(k === 1 && y >= 12) : i === 7 && !(k === 0 && y >= 12);
        let c = ly < s.tread.length ? s.tread[ly] : s.body(x, y, k, i, ly);
        if (exposed && ly >= Math.min(1, s.tread.length)) c = rise ? dn(c, 1) : up(c, 1);
        if (ly >= s.tread.length && s.joint && (i === (rise ? 7 : 0)) && y >= (rise ? (k ? 12 : 16) : (k ? 16 : 12))) c = s.joint;
        img.px(x, y, c); } }
    if (s.deco) s.deco(img, rise);
    return img; };
  return { up: mk(true), dn: mk(false) };
}

// ================================================================ door frames
// doorW is DOOR.W x DOOR.H, origin (0, DOOR.H): x 0..15 is the end wall the doorway runs through, x 16.. stands in the
// room. The opening is DOOR.OPEN high under the lintel: a man is 64, and a door stands a head over him. Through it, the
// way on is dark (the ink of the back layers: the far of the passage darkest, its floor catching the room's light).
// A jamb on the room side with an impost and a stepped plinth; a lintel that reaches out over the shut leaf, which
// hangs on the jamb's room-side face (src/doorkinds.js JAMB); a quadrant arch over that (the other half of the arch
// is in the next room). doorE is built from the same plan mirrored.
export const DOOR = { W: 36, H: 104, OPEN: 72 };
function doorSet(s) {
  const { W, H, OPEN } = DOOR, top = H - OPEN, D = E.deep;
  const mk = (east) => { const img = new Img(W, H), sh = new Shape(W, H), X = (x) => (east ? W - 1 - x : x), jw = s.jw ?? 7, lh = s.lh ?? 8, ly = top - lh;
    // arch ring (quadrant) and its tympanum, the lintel, the jamb with impost, necking and plinth
    const r0 = s.r0 ?? 15, r1 = r0 + (s.ring ?? 7);
    for (let y = 0; y < ly; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r1) sh.set(X(x), y, d < r0 ? 4 : 1); }
    for (let y = ly; y < top; y++) for (let x = 0; x < W; x++) sh.set(X(x), y, 2);
    for (let y = top; y < H; y++) for (let x = 16; x < 16 + jw; x++) sh.set(X(x), y, 3);
    for (let y = top; y < top + 4; y++) for (let x = 16; x < 16 + jw + 2; x++) sh.set(X(x), y, 5);
    for (let y = top + 4; y < top + 6; y++) for (let x = 16; x < 16 + jw + 1; x++) sh.set(X(x), y, 6);
    for (let y = H - 10; y < H - 6; y++) for (let x = 16; x < 16 + jw + 1; x++) sh.set(X(x), y, 6);
    for (let y = H - 6; y < H; y++) for (let x = 16; x < 16 + jw + 2; x++) sh.set(X(x), y, 5);
    const R = s.R, b = s.b, RR = s.ringR || R, LR = s.lintelR || R, lb = s.lb ?? b;
    render(img, sh, { 1: { R: RR, b: s.rb ?? b, mode: 'flat' }, 2: { R: LR, b: lb, mode: 'box' }, 3: { R, b, mode: 'box', hi: 1 }, 4: { R: s.tympR || R, b: s.tb ?? b - 2, mode: 'flat' }, 5: { R, b: b + 1, mode: 'box' }, 6: { R, b, mode: 'box', hi: 1 } });
    // voussoir joints and lit extrados on the ring, keystone
    const n = s.vous ?? 4;
    for (let y = 0; y < ly; y++) for (let x = 0; x < 32; x++) { const xx = X(x); if (sh.get(xx, y) !== 1) continue; const d = Math.hypot(x + 0.5, y + 0.5 - ly), a = Math.atan2(ly - (y + 0.5), x + 0.5) / (Math.PI / 2), f = a * n, fi = Math.floor(f);
      let t = (s.rb ?? b) + (fi % 2 ? 0 : 1); if ((f - fi) * (Math.PI / 2 / n) * d < 1) t = (s.rb ?? b) - 1; else if (d >= r1 - 1) t += 1; else if (d < r0 + 1) t -= 1;
      if (fi >= n - 1) t = (s.rb ?? b) + 2 - (d < r0 + 1 ? 2 : 0);
      img.px(xx, y, idx(RR, t)); }
    // the jamb's arris, and its drums
    for (let y = top + 7; y < H - 11; y++) { img.px(X(16 + (jw >> 1)), y, idx(R, b - 1)); if ((y - top - 7) % 18 === 17) for (let x = 17; x < 16 + jw - 1; x++) img.px(X(x), y, idx(R, b - 1)); }
    // the lintel: its joints over the opening and at the wall's face, a drip cut under its room end, the shade it
    // throws down the head of the jamb
    for (const jx of [15, 26]) for (let y = ly + 1; y < top - 1; y++) img.px(X(jx), y, idx(LR, lb - 1));
    for (let x = W - 3; x < W - 1; x++) img.px(X(x), top - 1, idx(LR, lb - 2));
    // the way through: dark, darkest at the far end; the head of it in the lintel's shade, the floor lit from the room
    for (let y = top; y < H; y++) for (let x = 0; x < 16; x++) img.px(X(x), y, D[y >= H - 4 ? 2 : y < top + 3 || x < 9 ? 0 : 1]);
    for (let y = top; y < H - 4; y++) img.px(X(15), y, D[0]);   // the jamb's own shade on the reveal
    if (s.deco) s.deco(img, east, X, ly, r0);
    return img; };
  return { doorW: mk(false), doorE: mk(true) };
}

// ================================================================ columns for the back layer
// 32 x 16 frames: col tiles in y, colTop sits under a ceiling, colBase stands on a floor. kinds: round, square, post,
// girder, cluster. Columns sit a step or two under the walkables.
function colSet(s) {
  const R = s.R, b = s.b, w = s.w ?? 14, x0 = 16 - (w >> 1), kind = s.kind || 'round';
  const shaft = (img, y0, y1) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = b;
    if (kind === 'round' || kind === 'cluster') { t += cylTone(u); if (s.flutes && i > 1 && i < w - 2 && i % 3 === 0) t -= 1; if (kind === 'cluster' && (i === Math.round(w / 3) || i === Math.round((2 * w) / 3))) t -= 2; }
    else if (kind === 'square') t += i === 0 ? -2 : i === 1 ? -1 : i === w - 1 ? 2 : i === w - 2 ? 1 : i === 3 || i === w - 4 ? -1 : 0;
    else if (kind === 'post') t += i === 0 ? -2 : i === w - 1 ? 1 : i === w - 2 ? 1 : (i * 7 + ((y * 3) >> 4)) % 5 === 0 ? -1 : 0;
    else if (kind === 'girder') t += i < 2 ? (i ? 0 : -1) : i >= w - 2 ? (i === w - 1 ? 1 : 2) : i === 2 || i === w - 3 ? -2 : -1;
    img.px(x0 + i, y, idx(R, t)); } if (s.shaftDeco) s.shaftDeco(img, y0, y1, x0, w); };
  const mould = (img, y, ww, hh, lift) => { const xx = 16 - (ww >> 1); for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww; img.px(xx + i, y + j, idx(R, b + lift + (kind === 'round' || kind === 'cluster' ? cylTone(u) : i === 0 ? -1 : i === ww - 1 ? 1 : 0) + (j === 0 ? 1 : j === hh - 1 ? -2 : 0))); } };
  const col = new Img(32, 16), colTop = new Img(32, 16), colBase = new Img(32, 16);
  shaft(col, 0, 16);
  if (s.top) s.top(colTop, shaft, mould); else { shaft(colTop, 8, 16); mould(colTop, 0, w + 10, 3, 1); mould(colTop, 3, w + 6, 3, 0); mould(colTop, 6, w + 2, 2, -1); }
  if (s.base) s.base(colBase, shaft, mould); else { shaft(colBase, 0, 8); mould(colBase, 7, w + 4, 2, 0); mould(colBase, 9, w + 8, 3, 0); mould(colBase, 12, w + 10, 4, 1); }
  return { col, colTop, colBase };
}

// ================================================================ crack and crumble
// crack: a whole floor block (lip on top, the theme's face below) split by a crack that branches; it carries its own
// joints so it reads as one stone among the fill. crumble: a rotten deck segment, ragged below, holes in it.
function crackTile(s, eN) {
  const img = new Img(16, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) img.px(x, y, s.face(x, y));
  img.blit(eN, 0, 0);
  for (let x = 0; x < 16; x++) img.px(x, 15, s.joint); for (let y = 0; y < 15; y++) if (!(eN.get(15, y) >>> 24)) img.px(15, y, s.joint);
  // the fracture: the block has split along a line from a chip in the lip to its foot; the piece west of the split has
  // dropped a hair and turned from the light, the far lip of the split catches it
  const split = [8, 8, 7, 7, 8, 8, 7, 6, 6, 5, 5, 5, 4, 4, 4];
  for (let y = 0; y < 15; y++) { const sx = split[y]; for (let x = 0; x < sx; x++) img.px(x, y, dn(img.get(x, y))); img.px(sx, y, s.crack); if (y > 0 && y < 9) img.px(sx + 1, y, up(img.get(sx + 1, y))); }
  for (const [x, y] of [[11, 6], [12, 7], [12, 8], [13, 9]]) img.px(x, y, dn(img.get(x, y), 2));
  for (const [x, y] of [[9, 0], [10, 0], [9, 1]]) img.px(x, y, dn(img.get(x, y), 2));
  return img;
}
// crumble: a deck that is going. kind 'slab': three sagging chunks with open cracks between them and a crumb falling;
// kind 'plank': two rotten boards, a split, splinters under. c = [lit top, under-top, body, foot] colours.
function crumbleTile(s) {
  const img = new Img(16, 16), c = s.c;
  if (s.kind === 'plank') {
    for (let x = 0; x < 16; x++) { const d = [6, 6, 5, 6, 7, 6, 6, 5, 5, 6, 6, 7, 6, 6, 5, 6][x]; for (let y = 0; y < d; y++) { let k = y === 0 ? c[0] : y === d - 1 ? c[3] : y === 1 ? c[1] : c[2]; if (y === 3 && (x % 5 === 1 || x % 7 === 4)) k = c[3]; img.px(x, y, k); } }
    for (let y = 1; y < 7; y++) img.px(9, y, y < 6 ? c[3] : 0); img.px(9, 0, c[1]); img.px(10, 1, c[0]); img.px(8, 0, c[0]);
    for (const [x, y] of [[3, 6], [3, 7], [4, 7], [12, 7], [12, 8], [13, 7]]) img.px(x, y, c[3]);
    img.px(5, 2, s.nail ?? c[3]); img.px(13, 2, s.nail ?? c[3]);
    if (s.mark) for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const k = img.get(x, y); if (k >>> 24) { const m = s.mark(x, y, k); if (m) img.px(x, y, m); } }
    return img;
  }
  const D = [5, 5, 6, 6, 7, 6, 5, 5, 5, 5, 6, 7, 7, 6, 5, 5];
  for (let x = 0; x < 16; x++) for (let y = 0; y < D[x]; y++) img.px(x, y, y === 0 ? c[0] : y === D[x] - 1 ? c[3] : y === 1 ? c[1] : c[2]);
  for (let y = 1; y < 5; y++) { img.px(6, y, c[3]); img.px(7, y, y < 3 ? up(c[2]) : c[2]); } for (let y = 0; y < 4; y++) img.px(12, y, c[3]); img.px(13, 1, c[1]);
  for (const [x, y, k] of [[8, 8, 2], [9, 8, 2], [8, 9, 3], [9, 9, 3], [3, 9, 2], [4, 9, 3]]) img.px(x, y, c[k]);
  if (s.mark) for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const k = img.get(x, y); if (k >>> 24) { const m = s.mark(x, y, k); if (m) img.px(x, y, m); } }
  return img;
}

// ================================================================ windows and openings (dressing)
// An arched opening with a sill, the view through it painted by view(img, x, y, inside) -> colour.
function archWindow(img, cx, yb, w, h, k, frameR, fb, view, o = {}) {
  const t = o.t ?? 4, C0 = cx;
  for (let y = yb - h - t - 1; y < yb + 5; y++) for (let x = Math.floor(cx - w / 2 - t - 3); x <= cx + w / 2 + t + 3; x++) {
    if (y >= yb) { const hw = w / 2 + t + 2 - (y >= yb + 3 ? 1 : 0); if (Math.abs(x + 0.5 - C0) < hw) img.px(x, y, idx(frameR, fb + (y === yb ? 3 : y === yb + 1 ? 1 : y === yb + 4 ? -2 : 0) + (x + 0.5 > C0 + hw - 2 ? 1 : 0))); continue; }
    const d = archD(x, y, C0, yb, w, h, k);
    if (d <= 0) { const c = view(x, y, -d); if (c) img.px(x, y, c); continue; }
    if (d > t) continue; const left = x + 0.5 < C0;
    img.px(x, y, idx(frameR, fb + (d <= 1 ? (left ? 1 : -2) : d >= t - 1 ? (left ? -1 : 1) : 0) + (o.vous && Math.floor(Math.atan2(yb - h * 0.6 - y, x + 0.5 - C0) * 5) % 2 ? -1 : 0)));
  }
}
// night seen through glass or an opening: sky bands, a few stars
const STARF = [[3, 5], [11, 2], [17, 9], [24, 4], [7, 15], [21, 17], [14, 24], [2, 28], [26, 27], [9, 35], [19, 40], [4, 46], [27, 50]];
const nightView = (x0, y0, o = {}) => (x, y, d) => { const S = E.sky, lx = mod(x - x0, 30), ly = mod(y - y0, 56);
  if (STARF.some(([a, b]) => a === lx && b === ly)) return (lx + ly) % 3 ? S[6] : E.moon[1];
  const v = (y - y0) / (o.h || 100); return S[d < 1 ? 1 : v < 0.3 ? 2 : v < 0.65 ? 3 : 4]; };

// ================================================================ the themes
// Each theme returns its frames. fill and back are drawn first (they set the theme's ramps and value plan).
const TH = {};
const coursedV = (tex, hs, min, max, seed) => { const r = rng(seed); return courses(tex, hs.map((h) => [h, split(tex.w, min, max, r), Math.floor(r() * tex.w)])); };
const H128 = [12, 10, 12, 10, 12, 10, 12, 10, 12, 10, 8, 10];
// stone face for steps, cracks and crumbles: one block tone with a joint at the foot
const blockFace = (R, b) => (x, y, k, i, ly) => idx(R, b + (ly === undefined ? 0 : 0));

// ---------------------------------------------------------------- shared dressing painters
// a brazier on a tripod: iron bowl, a gilt rim, coals and a flame
function brazier(o = {}) {
  const img = new Img(28, 46), sh = new Shape(28, 46), I = o.R || E.iron, G = o.rim || E.gold;
  sh.line(7, 45, 11, 26, 1, 2); sh.line(20, 45, 16, 26, 1, 2); sh.line(13.5, 45, 13.5, 27, 1, 1);
  sh.poly([[5, 19], [23, 19], [20, 27], [8, 27]], 2); sh.rect(3, 17, 22, 3, 3); sh.rect(10, 27, 8, 2, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 2, mode: 'cyl' }, 3: { R: G, b: 2, mode: 'box' } });
  for (const fx of [5, 20]) for (let i = 0; i < 4; i++) img.px(fx + i - 1, 45, I[i === 3 ? 3 : 1]);
  ol(img, o.ol); for (let x = 5; x < 23; x++) img.px(x, 16, E.flame[(x * 5) % 7 < 3 ? 1 : 0]); for (let x = 7; x < 21; x += 3) img.px(x, 15, E.flame[1]);
  flame(img, 14, 16, 16, o.fl); flame(img, 9, 16, 9, o.fl); flame(img, 19, 16, 11, o.fl);
  return { img, light: [0, -32] };
}
// a candle chandelier: chain, an iron ring seen from the side, cups and candles
function chandelier(o = {}) {
  const w = o.w || 40, img = new Img(w + 4, 48), I = o.R || E.iron, G = o.cup || E.gold, cx = (w + 4) >> 1, ry = 30;
  chainV(img, cx, 0, ry - 8, I); for (const s of [-1, 1]) chainS(img, cx, ry - 9, cx + s * (w / 2 - 2), ry, I);
  for (let x = 2; x < w + 2; x++) { img.px(x, ry, I[x > cx ? 4 : 3]); img.px(x, ry + 1, I[1]); }
  for (let j = 0; j < 6; j++) for (let i = -3 + (j >> 1); i <= 3 - (j >> 1); i++) img.px(cx + i, ry + 2 + j, idx(I, 2 + (i > 0 ? 1 : 0) - (j > 3 ? 1 : 0)));
  const n = o.n || 5; for (let k = 0; k < n; k++) { const x = Math.round(3 + ((w - 4) * k) / (n - 1)); img.px(x - 1, ry - 1, G[2]); img.px(x, ry - 1, G[3]); img.px(x + 1, ry - 1, G[3]); img.px(x + 2, ry - 1, G[2]); candle(img, x, ry - 1, 5, o.wax || E.wax); if (o.violet) for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) if (img.get(x + i - 1, ry - 7 - j) >>> 24 && img.get(x + i - 1, ry - 7 - j) !== (o.wax || E.wax)[1]) img.px(x + i - 1, ry - 7 - j, o.violet[Math.max(2, 5 - j)]); }
  return img;
}
// a hanging banner on a rod and two cords
function hangBanner(o = {}) { const w = o.w || 16, h = o.h || 46, img = new Img(w + 8, h + 8), R = o.ramp || E.carpet, G = o.trim || E.gold;
  for (let j = 0; j < 4; j++) { img.px(3 + j, j, G[2]); img.px(w + 4 - j, j, G[2]); }
  const FOLD = [-1, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0, 1, 1, 0, -1, 0, 1, 1, 0, 0];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const notch = j > h - 9 ? (j - (h - 9)) * 1.05 : 0; if (notch && Math.abs(i - w / 2 + 0.5) < notch) continue; const border = i === 1 || i === w - 2; img.px(4 + i, 6 + j, border ? idx(G, 2 + (i > w / 2 ? 1 : 0)) : idx(R, 2 + FOLD[Math.floor((i * FOLD.length) / w)] - (i === 0 ? 1 : 0) - (j < 3 ? 1 : 0))); }
  for (let i = -2; i < w + 2; i++) { img.px(4 + i, 4, G[4]); img.px(4 + i, 5, G[2]); }
  if (o.device) o.device(img, 4 + (w >> 1), 6 + Math.round(h * 0.28)); else bellDevice(img, 4 + (w >> 1), 6 + Math.round(h * 0.28), G, 3);
  return img; }

// ================================================================ The Castle Keep
TH.keep = () => {
  const Hh = E.hall, CP = E.carpet, G = E.gold, I = E.iron, Wd = E.wood, OL = Hh[0];
  const fill = paint(weather(bond(new Tex(64, 64), 16, 32), 4, 0.3), Hh, { base: 3, top: 1 });
  const bt = weather(coursedV(new Tex(128, 128), H128, 16, 30, 7), 8, 0.22); const back = paint(bt, Hh, { base: 1, joint: 0, top: 0, vary: vary3(8, 0.1, 0.86) });
  const lip = [CP[4], CP[3], CP[3], G[3], CP[1], Hh[6], Hh[4], Hh[2]];
  const edges = edgeSet({ lip, S: [Hh[0], Hh[2]], W: [Hh[0], Hh[2]], E: [Hh[6], Hh[5]],
    decoN: (im) => { for (let x = 0; x < 16; x++) { if (x % 8 === 3) im.px(x, 0, CP[5]); if (x % 16 === 5) im.px(x, 2, CP[2]); im.px(x, 3, G[x % 4 === 3 ? 2 : x % 4 === 1 ? 4 : 3]); if (x % 16 === 15) { im.px(x, 6, Hh[3]); im.px(x, 7, Hh[1]); } } } });
  const ledges = ledgeSet({ rows: [Hh[7], Hh[5], Hh[4], Hh[4], Hh[3], Hh[1]], mark: (x, y, c) => (x % 16 === 15 && y > 0 && y < 5 ? Hh[2] : (x === 4 || x === 5) && y === 2 ? Hh[3] : null), bracket: corbel(Hh, 3) });
  const stairs = stairSet({ tread: [CP[5], CP[3], CP[1], G[3]], body: (x, y, k, i, ly) => idx(Hh, ly === 4 ? 5 : y === 15 ? 2 : 4 - (i === 0 ? 0 : 0)), joint: Hh[2] });
  const doors = doorSet({ R: Hh, b: 4, rb: 4, tb: 2, deco: (im, east, X, ly) => bellDevice(im, X(5) + (east ? -1 : 0), ly - 13, G, 2) });
  const cols = colSet({ R: Hh, b: 4, w: 14, flutes: true });
  const crack = crackTile({ face: (x, y) => idx(Hh, y > 9 ? 3 : 4), joint: Hh[2], crack: Hh[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [Hh[6], Hh[5], Hh[4], Hh[2]] });
  const feats = [
    () => brazier({ ol: OL }),
    () => { const img = new Img(26, 126), sh = new Shape(26, 126);   // a heraldic banner on its standard
      sh.rect(12, 8, 2, 112, 1); sh.rect(2, 13, 22, 2, 2); sh.line(12.5, 112, 5, 125, 1, 2); sh.line(13.5, 112, 21, 125, 1, 2); sh.rect(12, 112, 2, 14, 1);
      sh.poly([[13, 0], [16, 5], [13, 9], [10, 5]], 3);
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' }, 3: { R: G, b: 3, mode: 'ball' } });
      const FOLD = [-1, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0, 1, 1, 0, -1, 0, 1, 1];
      for (let j = 0; j < 72; j++) for (let i = 0; i < 18; i++) { const notch = j > 63 ? (j - 63) * 1.05 : 0; if (notch && Math.abs(i - 8.5) < notch) continue; img.px(4 + i, 16 + j, i === 1 || i === 16 ? G[i > 8 ? 3 : 2] : idx(CP, 2 + FOLD[i] - (i === 0 ? 1 : 0) - (j < 3 ? 1 : 0))); }
      for (let j = 10; j < 34; j++) for (let i = 3; i < 15; i++) { const ch = (j - 10) % 12 < 6 ? (i < 9 ? 1 : 0) : (i < 9 ? 0 : 1); if (ch) img.px(4 + i, 16 + j, idx(G, 2 + (i === 14 ? 1 : 0))); }
      bellDevice(img, 13, 60, G, 3); ol(img, OL); return img; },
    () => { const img = new Img(46, 128); archWindow(img, 23, 86, 30, 66, 0.95, Hh, 4, (x, y, d) => { if (x === 23 || x === 22 || (y - 30) % 13 === 0) return d < 1 ? null : x === 23 ? I[3] : I[2]; return nightView(8, 20, { h: 66 })(x, y, d); }, { t: 5 });
      for (let y = 20; y < 86; y++) { if (img.get(22, y) >>> 24) img.px(22, y, I[1]); if (img.get(23, y) >>> 24) img.px(23, y, I[3]); } return img; },
    () => { const img = new Img(48, 112), FD = [0, 1, 1, 0, -1, 0, 1, 0, 0, -1];  // a tapestry: millefleur field, the bell in a roundel
      for (let x = 0; x < 48; x++) { img.px(x, 6, I[x > 40 ? 4 : 3]); img.px(x, 7, I[1]); } for (const x of [0, 46]) { img.px(x, 5, I[4]); img.px(x + 1, 5, I[3]); img.px(x, 8, I[2]); }
      for (let j = 0; j < 70; j++) for (let i = 0; i < 42; i++) { const x = 3 + i, y = 8 + j, f = FD[Math.floor(i / 4.2) % FD.length], bd = i < 3 || i > 38 || j > 64;
        let c = bd ? idx(CP, 2 + (i === 1 || i === 40 || j === 67 ? 1 : 0) + f) : idx(E.grass, 1 + (f > 0 ? 1 : 0));
        if (!bd && ((i * 7 + j * 3) % 29 === 0 || (i * 7 + j * 3) % 29 === 1) && (j * 5 + i) % 4 < 2) c = (i + j) % 3 ? CP[4] : G[4];
        if ((i === 3 || i === 38) && !(j > 64)) c = G[2]; img.px(x, y, c); }
      const sh = new Shape(48, 112); sh.ell(24, 40, 13, 13, 1); render(img, sh, { 1: { R: E.sky, b: 3, mode: 'flat' } });
      for (let a = 0; a < 80; a++) { const t = (a / 80) * Math.PI * 2; img.px(Math.round(24 + Math.cos(t) * 13 - 0.5), Math.round(40 + Math.sin(t) * 13 - 0.5), G[Math.cos(t) > 0.3 ? 4 : 2]); }
      const bs = new Shape(48, 112); bs.poly([[24, 31], [28, 34], [29, 43], [32, 47], [16, 47], [19, 43], [20, 34]], 1); bs.rect(23, 48, 3, 2, 1); render(img, bs, { 1: { R: G, b: 2, mode: 'cyl' } });
      for (let i = 4; i < 44; i += 2) { img.px(i, 78, G[2]); img.px(i, 79, G[1]); } ol(img, OL); return img; },
    () => { const img = new Img(34, 24), sh = new Shape(34, 24);   // an iron-bound chest
      sh.rect(2, 10, 30, 13, 1); sh.poly([[2, 10], [4, 4], [8, 2], [26, 2], [30, 4], [32, 10]], 2);
      render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'cylH' } });
      for (const x of [6, 26]) for (let y = 2; y < 23; y++) { img.px(x, y, I[y < 10 ? 4 : 3]); img.px(x + 1, y, I[2]); }
      for (let x = 2; x < 32; x++) { img.px(x, 10, I[x > 20 ? 4 : 3]); img.px(x, 11, Wd[1]); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(15 + i, 11 + j, idx(G, (i === 3 ? 4 : 3) - (j === 3 ? 2 : 0))); img.px(16, 13, G[0]); ol(img, OL); return img; },
    () => { const img = new Img(62, 66), sh = new Shape(62, 66);   // the hearth: jambs, mantel, hood, a fire on its dogs
      sh.poly([[8, 22], [14, 0], [48, 0], [54, 22]], 1); sh.rect(1, 20, 60, 5, 2); sh.rect(3, 25, 9, 41, 3); sh.rect(50, 25, 9, 41, 3); sh.rect(12, 25, 38, 41, 4);
      render(img, sh, { 1: { R: Hh, b: 3, mode: 'box' }, 2: { R: Hh, b: 5, mode: 'box' }, 3: { R: Hh, b: 4, mode: 'box' }, 4: { R: Hh, b: 0, mode: 'flat' } });
      for (let y = 4; y < 20; y += 5) for (let x = 10; x < 52; x++) if (img.get(x, y) >>> 24) img.px(x, y, Hh[2]);
      for (let y = 26; y < 64; y++) for (let x = 12; x < 50; x++) if ((y % 6 === 0) || ((x + (Math.floor(y / 6) % 2) * 6) % 12 === 0)) img.px(x, y, Hh[1]);
      for (let y = 30; y < 64; y += 9) for (const x of [3, 50]) for (let i = 0; i < 9; i++) img.px(x + i, y, Hh[3]);
      for (const x of [16, 42]) { for (let y = 52; y < 66; y++) img.px(x, y, I[2]); img.px(x + 1, 52, I[4]); img.px(x - 1, 65, I[1]); img.px(x + 1, 65, I[3]); }
      const lg = new Shape(62, 66); lg.rect(15, 56, 32, 4, 1); lg.rect(19, 53, 24, 3, 2); render(img, lg, { 1: { R: Wd, b: 2, mode: 'cylH' }, 2: { R: Wd, b: 3, mode: 'cylH' } });
      ol(img, OL); for (let x = 16; x < 46; x++) img.px(x, 60, E.flame[x % 5 < 2 ? 1 : 0]);
      return { img, light: [0, -18] }; },
  ];
  const hangs = [() => chandelier({ w: 44, n: 5 }), () => hangBanner({ w: 16, h: 46 })];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: Hh[0], lit: CP[4] };
};

// ================================================================ The Foundry
TH.foundry = () => {
  const I = E.iron, F = E.flame, S = E.stone, Bz = E.bronze, OL = I[0];
  const rivet = (img, x, y) => { wpx(img, x, y, I[4]); wpx(img, x + 1, y, I[3]); wpx(img, x, y + 1, I[3]); wpx(img, x + 1, y + 1, I[1]); };
  const ft = weather(bond(new Tex(64, 64), 16, 32, 16), 21, 0.6, 0.95);
  const fill = paint(ft, I, { base: 3, joint: 1, top: 1, foot: 1 });
  for (let y = 0; y < 64; y += 16) for (let x = 0; x < 64; x += 32) { const o = (y / 16) % 2 ? 16 : 0; for (const [a, b] of [[3, 3], [26, 3], [3, 10], [26, 10]]) rivet(fill, x + o + a, y + b); }
  const bk = weather(bond(new Tex(128, 128), 32, 64, 32), 22, 0.45, 0.95); const back = paint(bk, I, { base: 1, joint: 0, top: 1, foot: 0 });
  for (let y = 0; y < 128; y += 32) for (let x = 0; x < 128; x += 64) { const o = (y / 32) % 2 ? 32 : 0; for (let k = 4; k < 60; k += 8) { wpx(back, x + o + k, y + 3, I[2]); wpx(back, x + o + k, y + 27, I[2]); } }
  // one furnace vent to the tile: a slit of hot iron with a lit sill, its glow laid on the plates in two hard bands
  { const sx = 50, sy = 78, w = 26;
    for (let y = sy - 22; y < sy + 8; y++) for (let x = sx - 16; x < sx + w + 16; x++) { const d = Math.hypot((x + 0.5 - sx - w / 2) / (w / 2 + 10), (y + 0.5 - sy) / 16); if (d < 1 && y < sy + 4) { const c0 = wget(back, x, y), k = I.indexOf(c0); if (k >= 0) wpx(back, x, y, d < 0.55 ? Bz[Math.min(4, k + 1)] : E.hall[Math.min(3, k)]); } }
    for (let i = 0; i < w; i++) { for (let j = -4; j < 0; j++) wpx(back, sx + i, sy + j, I[j === -4 ? 4 : 3]); wpx(back, sx + i, sy, F[i % 7 === 3 ? 2 : 1]); wpx(back, sx + i, sy + 1, F[i % 9 === 4 ? 3 : 2]); wpx(back, sx + i, sy + 2, F[0]); wpx(back, sx + i, sy + 3, I[4]); wpx(back, sx + i, sy + 4, I[1]); }
    for (let j = -4; j < 5; j++) { wpx(back, sx - 1, sy + j, I[1]); wpx(back, sx + w, sy + j, I[3]); } }
  const lip = [I[5], I[4], I[3], I[3], I[1]];
  const edges = edgeSet({ lip, S: [I[0], I[1]], W: [I[1], I[2]], E: [I[5], I[4]],
    decoN: (im) => { for (let x = 0; x < 16; x++) { if (x % 4 === 1) { im.px(x, 1, I[5]); im.px(x + 1, 2, I[4]); } } },
    decoE: (im) => { for (let y = 4; y < 16; y += 8) { im.px(12, y, I[4]); im.px(13, y, I[3]); im.px(12, y + 1, I[2]); im.px(13, y + 1, I[1]); } } });
  const ledges = ledgeSet({ rows: [I[5], I[3], I[2], I[3], I[1]], mark: (x, y, c) => (y >= 1 && y <= 3 && x % 3 === 2 ? 0 : null), bracket: ironL(I) });
  for (const k of ['pl', 'pm', 'pr', 'p1']) { const im = ledges[k]; for (let y = 1; y < 4; y++) for (let x = 0; x < 16; x++) if (x % 3 === 2 && !(k !== 'pm' && (x < 1 || x > 14))) im.d[y * 16 + x] = 0; }
  const stairs = stairSet({ tread: [I[5], I[4], I[2]], body: (x, y, k, i, ly) => (i === 2 && ly === 5 ? I[4] : idx(I, 2)), joint: I[1] });
  const doors = doorSet({ R: I, b: 3, rb: 2, tb: 0, lb: 3, deco: (im, east, X, ly, r0) => { for (let y = 2; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0 - 2 && (y % 4 === 1)) im.px(X(x), y, F[d < 8 ? 2 : 1]); }
    for (let k = 0; k < 4; k++) { const a = (k + 0.5) / 4 * Math.PI / 2, x = Math.round(Math.cos(a) * 18), y = Math.round(ly - Math.sin(a) * 18); im.px(X(x), y, I[5]); im.px(X(x) + (east ? -1 : 1), y, I[3]); } } });
  const cols = colSet({ R: I, b: 2, w: 12, kind: 'girder', shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if ((y & 7) === 3) { im.px(x0 + 4, y, I[4]); im.px(x0 + w - 5, y, I[4]); } },
    top: (im, shaft) => { shaft(im, 0, 16); for (let j = 0; j < 4; j++) for (let x = 6 - j * 2 + 2; x < 26 + j * 2 - 2; x++) im.px(x, j, idx(I, j === 0 ? 4 : j === 3 ? 1 : 2)); for (const s of [-1, 1]) for (let j = 0; j < 8; j++) for (let i = 0; i < 8 - j; i++) im.px(16 + s * (6 + i) - (s < 0 ? 1 : 0), 4 + j, idx(I, i === 7 - j ? (s > 0 ? 4 : 1) : 2)); },
    base: (im, shaft) => { shaft(im, 0, 12); for (let j = 0; j < 4; j++) for (let x = 4; x < 28; x++) im.px(x, 12 + j, idx(I, j === 0 ? 4 : j === 3 ? 1 : 2)); for (const x of [6, 24]) { im.px(x, 11, I[3]); im.px(x + 1, 11, I[4]); } } });
  const crack = crackTile({ face: (x, y) => idx(I, 3), joint: I[1], crack: I[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [I[5], I[3], I[2], HP.rust[0]], mark: (x, y, c) => ((x >= 7 && x <= 9 && y >= 3 && y <= 5) || (x >= 13 && y >= 2 && y <= 3) ? HP.rust[1] : null) });
  const feats = [
    () => { const img = new Img(30, 34), sh = new Shape(30, 34);   // crucible of molten metal on its stand
      sh.line(6, 33, 9, 20, 1, 2); sh.line(23, 33, 20, 20, 1, 2); sh.rect(5, 20, 20, 2, 1);
      sh.poly([[7, 5], [23, 5], [21, 19], [9, 19]], 2); sh.rect(6, 4, 18, 2, 3);
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: S, b: 3, mode: 'cyl' }, 3: { R: S, b: 4, mode: 'box' } }); ol(img, OL);
      for (let x = 8; x < 22; x++) { img.px(x, 3, F[x % 5 === 2 ? 4 : 3]); img.px(x, 4, F[2]); } for (const [x, y] of [[11, 1], [12, 1], [18, 0], [19, 0], [15, 2]]) img.px(x, y, F[3]);
      return { img, light: [0, -30] }; },
    () => { const img = new Img(34, 26), sh = new Shape(34, 26);  // anvil on a block
      sh.poly([[1, 3], [6, 2], [30, 2], [30, 7], [24, 9], [22, 12], [12, 12], [10, 9], [5, 7]], 1); sh.rect(10, 12, 13, 3, 1); sh.poly([[8, 15], [25, 15], [27, 17], [6, 17]], 1);
      sh.rect(9, 17, 16, 9, 2);
      render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: E.wood, b: 2, mode: 'box' } }); for (let x = 7; x < 30; x++) img.px(x, 2, I[5]); for (let y = 18; y < 26; y += 3) for (let x = 10; x < 24; x++) if ((x + y) % 5 === 0) img.px(x, y, E.wood[1]);
      ol(img, OL); return img; },
    () => { const img = new Img(56, 90), sh = new Shape(56, 90);   // the forge: hood, flue, a hearth that glows
      sh.rect(22, 0, 12, 30, 1); sh.poly([[4, 46], [14, 28], [42, 28], [52, 46]], 1);
      sh.rect(3, 46, 50, 44, 2); sh.rect(1, 58, 54, 4, 3);
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: E.hall, b: 2, mode: 'box' }, 3: { R: S, b: 4, mode: 'box' } });
      for (let y = 47; y < 90; y++) for (let x = 3; x < 53; x++) if (y > 62 && ((y - 63) % 6 === 5 || (x + (Math.floor((y - 63) / 6) % 2) * 5) % 10 === 0)) img.px(x, y, E.hall[1]);
      for (let y = 6; y < 28; y += 7) for (let x = 22; x < 34; x++) img.px(x, y, I[1]); for (let y = 34; y < 46; y += 6) for (let x = 6; x < 50; x++) if (img.get(x, y) >>> 24) img.px(x, y, I[3]);
      ol(img, OL);
      for (let y = 66; y < 84; y++) for (let x = 14; x < 42; x++) { const d = archD(x, y, 28, 84, 28, 18, 0.6); if (d > 0) continue; img.px(x, y, d > -1.5 ? F[0] : y > 79 ? F[3] : d > -4 ? F[1] : F[2]); }
      for (let x = 15; x < 41; x++) { img.px(x, 84, I[4]); img.px(x, 85, I[2]); }
      for (const [x, y] of [[20, 80], [26, 79], [33, 80], [24, 82], [30, 82]]) { img.px(x, y, F[4]); img.px(x + 1, y, F[4]); }
      return { img, light: [0, -18] }; },
    () => { const img = new Img(38, 22), sh = new Shape(38, 22);  // quench trough
      sh.rect(1, 6, 36, 12, 1); sh.rect(3, 18, 4, 4, 2); sh.rect(31, 18, 4, 4, 2);
      render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' }, 2: { R: E.wood, b: 1, mode: 'box' } });
      for (let x = 2; x < 36; x++) { img.px(x, 7, E.water[3]); img.px(x, 8, E.water[2]); } for (const x of [8, 29]) for (let y = 6; y < 18; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[1]); }
      ol(img, OL); for (const [x, y, w] of [[9, 3, 4], [11, 1, 3], [24, 2, 5], [26, 0, 2]]) for (let i = 0; i < w; i++) img.px(x + i, y, E.mist[1]);
      return img; },
    () => { const img = new Img(32, 16), sh = new Shape(32, 16);   // a stack of bronze ingots
      const ing = (x, y, p) => sh.poly([[x + 1, y], [x + 10, y], [x + 11, y + 4], [x, y + 4]], p);
      ing(1, 11, 1); ing(11, 11, 2); ing(21, 11, 1); ing(6, 6, 2); ing(16, 6, 1); ing(11, 1, 2);
      render(img, sh, { 1: { R: Bz, b: 4, mode: 'box' }, 2: { R: Bz, b: 3, mode: 'box' } }); ol(img, OL); return img; },
    () => { const img = new Img(40, 26), sh = new Shape(40, 26);   // bellows on a trestle
      sh.poly([[4, 6], [26, 9], [26, 12], [4, 14]], 2); sh.poly([[4, 15], [26, 13], [26, 15], [4, 19]], 2);
      sh.poly([[5, 8], [24, 10], [24, 14], [5, 17]], 3); sh.poly([[26, 10], [36, 12], [36, 13], [26, 14]], 1);
      sh.rect(6, 19, 2, 7, 4); sh.rect(22, 16, 2, 10, 4); sh.rect(3, 4, 3, 16, 2);
      render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: E.wood, b: 3, mode: 'box' }, 3: { R: HP.leather, b: 2, mode: 'cylH' }, 4: { R: E.wood, b: 1, mode: 'box' } });
      for (let x = 7; x < 24; x += 4) for (let y = 9; y < 16; y++) if (img.get(x, y) === HP.leather[3] || img.get(x, y) === HP.leather[2]) img.px(x, y, HP.leather[1]);
      ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(14, 56); chainV(img, 7, 0, 40); const sh = new Shape(14, 56); sh.ring(7, 46, 3, 6, 1, -Math.PI * 0.1, Math.PI * 1.1); sh.rect(6, 38, 3, 4, 1); sh.line(1.5, 46, 2.5, 41, 1, 2); render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); return img; },
    () => { const img = new Img(26, 60); chainV(img, 13, 0, 30); for (const s of [-1, 1]) chainS(img, 13, 30, 13 + s * 10, 42); const sh = new Shape(26, 60); sh.poly([[3, 42], [23, 42], [20, 55], [6, 55]], 1); sh.rect(2, 41, 22, 2, 2);
      render(img, sh, { 1: { R: S, b: 3, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' } }); for (let x = 4; x < 22; x++) img.px(x, 40, F[x % 4 === 1 ? 4 : 3]); return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: I[0], lit: I[5] };
};

// ================================================================ The Marble Cloister
TH.cloister = () => {
  const M = E.marble, Gr = E.grass, Lf = E.leaf, Bz = E.bronze, OL = M[0];
  const ft = bond(new Tex(64, 64), 16, 32); weather(ft, 31, 0.2, 0.7);
  const fill = paint(ft, M, { base: 4, top: 1 });
  // veins: thin wandering lines in clusters of two, one tone under, never single pixels
  for (const [x0, y0, len, dir] of [[4, 3, 22, 1], [40, 20, 18, -1], [12, 37, 26, 1], [50, 52, 14, 1]]) { let x = x0, y = y0; for (let s = 0; s < len; s++) { if (ft.get(x, y) >= 0 && ft.get(x + 1, y) >= 0) { wpx(fill, x, y, M[3]); wpx(fill, x + 1, y, M[3]); } x += 1; if (s % 3 === 2) y += dir; } }
  // back: a blind arcade, two bays to the tile, over coursed marble
  const bt = weather(coursedV(new Tex(128, 128), [16, 16, 16, 16, 16, 16, 16, 16], 22, 40, 33), 34, 0.18); const back = paint(bt, M, { base: 2, joint: 1, top: 0, vary: vary3(35, 0.12, 0.9) });
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const lx = mod(x, 64), cx = 32, dx = Math.abs(lx + 0.5 - cx), ay = y - 12;
    const d = ay > 20 ? dx - 21 : ay >= -6 ? Math.hypot(dx, ay - 20) - 21 : 99, left = lx + 0.5 < cx;
    if (d < 0) back.px(x, y, idx(M, d > -2 ? (left ? 2 : 1) : 1));
    else if (d < 4) back.px(x, y, idx(M, d < 1 ? (left ? 1 : 3) : d >= 3 ? 1 : 2));
    if (lx >= 59 || lx < 5) { const i = lx >= 59 ? lx - 59 : lx + 5; back.px(x, y, idx(M, i === 0 ? 1 : i === 9 ? 3 : 2)); } }
  for (let x = 0; x < 128; x++) { back.px(x, 0, M[3]); back.px(x, 1, M[2]); back.px(x, 2, M[2]); back.px(x, 3, M[1]); }
  const lip = [M[7], M[6], M[6], M[5], M[3], M[2]];
  const edges = edgeSet({ lip, S: [M[2], M[3]], W: [M[2], M[3]], E: [M[6], M[5]],
    decoN: (im) => { for (let y = 1; y < 4; y++) im.px(15, y, M[4]); } });
  const ledges = ledgeSet({ rows: [M[7], M[6], M[5], M[4], M[2]], mark: (x, y, c) => (x === 15 && y > 0 && y < 4 ? M[3] : null), bracket: corbel(M, 4) });
  const stairs = stairSet({ tread: [M[7], M[6], M[4]], body: (x, y, k, i, ly) => idx(M, ly === 3 ? 5 : 4), joint: M[3] });
  const doors = doorSet({ R: M, b: 4, rb: 5, tb: 2, deco: (im, east, X, ly) => { for (const [dx, dy] of [[4, -11], [7, -7], [10, -12]]) { im.px(X(dx), ly + dy, Gr[3]); im.px(X(dx + 1), ly + dy, Gr[4]); im.px(X(dx), ly + dy + 1, Gr[2]); } } });
  const cols = colSet({ R: M, b: 3, w: 12, flutes: true });
  const crack = crackTile({ face: (x, y) => idx(M, y > 9 ? 4 : 5), joint: M[3], crack: M[1] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [M[7], M[6], M[5], M[3]] });
  const feats = [
    () => { const img = new Img(50, 140), cx = 25, yb = 100;  // an arch of the arcade, the garth beyond
      const view = (x, y, d) => { const S = E.sky, cyp = [[12, 52, 5], [36, 44, 6], [27, 66, 4]];
        for (const [px, top, hw] of cyp) { const k = (y - top) / (yb - top); if (k >= 0 && Math.abs(x + 0.5 - px) < hw * Math.min(1, k * 2.2 + 0.15)) return Lf[x + 0.5 > px ? 3 : 2]; }
        if (y > yb - 8) return Gr[(x + (y >> 1)) % 5 === 0 ? 2 : 1]; return nightView(4, 30, { h: 70 })(x, y, d); };
      archWindow(img, cx, yb, 32, 72, 0.5, M, 4, view, { t: 5 });
      for (let x = 9; x < 42; x++) { img.px(x, yb - 9, M[5]); img.px(x, yb - 8, M[3]); } for (let x = 11; x < 40; x += 4) for (let y = yb - 7; y < yb; y++) { img.px(x, y, M[y === yb - 4 ? 5 : 4]); img.px(x + 1, y, M[y === yb - 4 ? 4 : 2]); }
      return img; },
    () => { const img = new Img(30, 86), sh = new Shape(30, 86);  // a veiled saint at prayer on a plinth
      sh.rect(4, 66, 22, 18, 1); sh.rect(2, 63, 26, 3, 2); sh.rect(3, 84, 24, 2, 2);
      sh.poly([[11, 20], [19, 20], [21, 34], [22, 48], [25, 63], [5, 63], [8, 48], [9, 34]], 3);       // robe to the hem
      sh.poly([[15, 4], [19, 6], [21, 12], [22, 22], [24, 30], [6, 30], [8, 22], [9, 12], [11, 6]], 4);  // the veil over the shoulders
      sh.ell(15.5, 11, 3.5, 4.5, 5);                                                                      // the face in the veil
      sh.poly([[8, 26], [13, 23], [15, 30], [12, 40], [7, 38]], 6); sh.poly([[22, 26], [17, 23], [16, 30], [19, 40], [23, 38]], 6); // the sleeves
      sh.poly([[14, 22], [17, 22], [16.5, 29], [14.5, 29]], 7);                                            // the hands, joined
      render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 4, mode: 'cyl' }, 4: { R: M, b: 4, mode: 'cyl' }, 5: { R: M, b: 4, mode: 'ball' }, 6: { R: M, b: 4, mode: 'cyl' }, 7: { R: M, b: 6, mode: 'box', hi: 0 } });
      for (const [x0, y0, n] of [[12, 42, 20], [15, 44, 18], [18, 42, 20]]) for (let k = 0; k < n; k++) img.px(x0 + Math.round(Math.sin(k / 6) * 0.8), y0 + k, M[k > n - 4 ? 3 : 2]);
      for (let k = 0; k < 3; k++) { img.px(14 + k, 10, M[2]); } img.px(17, 13, M[3]);
      for (let x = 7; x < 24; x += 8) for (let y = 69; y < 81; y++) img.px(x, y, M[2]); ol(img, OL); return img; },
    () => { const img = new Img(30, 44), sh = new Shape(30, 44);   // an urn with a fern
      sh.poly([[9, 22], [21, 22], [24, 28], [21, 36], [18, 38], [12, 38], [9, 36], [6, 28]], 1); sh.rect(7, 20, 16, 3, 2); sh.rect(11, 38, 8, 3, 1); sh.rect(9, 41, 12, 3, 2);
      render(img, sh, { 1: { R: M, b: 4, mode: 'cyl' }, 2: { R: M, b: 5, mode: 'box' } });
      const fr = new Shape(30, 44); for (const [ex, ey] of [[2, 10], [7, 3], [15, 0], [23, 4], [28, 11], [4, 17], [26, 17]]) { fr.line(15, 20, (15 + ex) / 2, (20 + ey) / 2 - 3, 1, 1); fr.line((15 + ex) / 2, (20 + ey) / 2 - 3, ex, ey, 1, 1); fr.line((15 + ex) / 2 + 1, (20 + ey) / 2 - 2, ex + (ex > 15 ? -1 : 1), ey + 2, 2, 1); }
      render(img, fr, { 1: { R: Gr, b: 3, mode: 'box', hi: 1 }, 2: { R: Gr, b: 2, mode: 'flat' } }); ol(img, OL); return img; },
    () => { const img = new Img(52, 48), sh = new Shape(52, 48);   // a fountain: basin, shaft, a dish and its jet
      sh.poly([[1, 30], [51, 30], [46, 40], [6, 40]], 1); sh.rect(0, 28, 52, 3, 2); sh.rect(20, 40, 12, 5, 1); sh.rect(16, 45, 20, 3, 2);
      sh.rect(23, 14, 6, 14, 3); sh.poly([[14, 12], [38, 12], [33, 17], [19, 17]], 1); sh.rect(13, 11, 26, 2, 2);
      render(img, sh, { 1: { R: M, b: 4, mode: 'cyl' }, 2: { R: M, b: 5, mode: 'box' }, 3: { R: M, b: 4, mode: 'cyl' } });
      const GL = E.glass; for (let x = 2; x < 50; x++) img.px(x, 28, GL[x % 6 < 3 ? 3 : 2]); for (let x = 14; x < 38; x++) img.px(x, 11, GL[3]);
      for (const s of [-1, 1]) for (let k = 0; k < 18; k++) { const x = 26 + s * (k * 0.9 + 2), y = 3 + k * k * 0.09 - 1; if (y < 11) { img.px(Math.round(x), Math.round(y), GL[4]); } }
      for (let k = 0; k < 4; k++) { img.px(25, 3 + k - 2, GL[5]); img.px(26, 3 + k - 2, GL[4]); }
      for (const s of [-1, 1]) for (let k = 0; k < 16; k++) { const x = 26 + s * (12 + k * 0.6), y = 12 + k; if (y < 28) img.px(Math.round(x), y, GL[k % 4 < 2 ? 4 : 3]); }
      ol(img, OL); return img; },
    () => { const img = new Img(44, 18), sh = new Shape(44, 18);   // a marble bench
      sh.rect(0, 4, 44, 4, 1); sh.poly([[4, 8], [12, 8], [11, 18], [5, 18]], 2); sh.poly([[32, 8], [40, 8], [39, 18], [33, 18]], 2);
      render(img, sh, { 1: { R: M, b: 5, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' } }); for (const x of [7, 35]) for (let y = 10; y < 16; y++) img.px(x, y, M[3]); ol(img, OL); return img; },
    () => { const img = new Img(24, 84), sh = new Shape(24, 84);   // a cypress in a marble planter
      sh.rect(3, 68, 18, 14, 1); sh.rect(2, 66, 20, 3, 2); sh.rect(3, 82, 18, 2, 2);
      render(img, sh, { 1: { R: M, b: 4, mode: 'box' }, 2: { R: M, b: 5, mode: 'box' } });
      for (let y = 0; y < 66; y++) { const k = y / 66, hw = 1 + Math.sin(Math.min(1, k * 1.35) * Math.PI * 0.55) * 7.5 * (k > 0.88 ? 0.85 : 1);
        for (let x = Math.round(12 - hw); x < Math.round(12 + hw); x++) { const u = (x + 0.5 - (12 - hw)) / (2 * hw), row = Math.floor(y / 5), lx = mod(x + (row % 2) * 2, 4), ly = y % 5;
          let t = u > 0.74 ? 3 : u > 0.45 ? 2 : u > 0.2 ? 1 : 0; if (ly === 0 && lx > 0) t += 1; else if (ly === 4 || lx === 0) t -= 1;
          img.px(x, y, t >= 3 ? Gr[Math.min(5, t + 1)] : Lf[Math.max(0, t + 1)]); } }
      ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(20, 44); for (const s of [-1, 1]) chainS(img, 10, 0, 10 + s * 6, 26, Bz); const sh = new Shape(20, 44); sh.poly([[3, 26], [17, 26], [14, 34], [6, 34]], 1); sh.rect(9, 34, 2, 4, 1);
      render(img, sh, { 1: { R: Bz, b: 4, mode: 'cyl' } }); flame(img, 10, 26, 5); for (let x = 6; x < 15; x++) img.px(x, 31, Bz[x % 3 ? 5 : 3]); return img; },
    () => { const img = new Img(26, 60), V = [[4, 40, 0], [10, 56, 1], [17, 34, 0], [22, 48, 1]];  // ivy trailing from the vault
      for (const [x, len, s] of V) for (let y = 0; y < len; y++) { const xx = x + Math.round(Math.sin(y / 6 + s * 2) * 1.5); img.px(xx, y, E.bark[2]); if (y % 5 === (s ? 2 : 4)) { img.px(xx + 1, y, Gr[4]); img.px(xx + 2, y, Gr[3]); img.px(xx + 1, y + 1, Gr[3]); img.px(xx + 2, y + 1, Lf[3]); img.px(xx - 1, y - 2, Gr[3]); img.px(xx - 2, y - 2, Lf[3]); img.px(xx - 1, y - 1, Lf[2]); } }
      return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: M[0], lit: M[7] };
};

// ---------------------------------------------------------------- more shared dressing
// a barrel standing: staves rounded across, iron hoops, a lit lip
function barrelUp(sh, x, y, w, h, p, hoop) { for (let j = 0; j < h; j++) { const v = j / (h - 1), bulge = Math.round(Math.sin(v * Math.PI) * 1.5); sh.rect(x - bulge, y + j, w + bulge * 2, 1, (j === 2 || j === h - 3 || j === Math.round(h * 0.38) || j === Math.round(h * 0.62)) ? hoop : p); } }
// a cask lying with its end to us: a disc of staves inside an iron hoop
function caskEnd(img, cx, cy, r, Wd, I) { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
  const rim = d > r - 1.6, ang = Math.atan2(-dy, dx); let c; if (rim) c = I[ang > -0.6 && ang < 2.2 ? 4 : 1]; else if (d > r - 3) c = Wd[ang > -0.4 && ang < 2.4 ? 4 : 2]; else c = Wd[(Math.floor(x - cx + r) % 4 === 0) ? 1 : dx > r * 0.3 ? 4 : 3]; img.px(x, y, c); }
  img.px(Math.round(cx), Math.round(cy + r * 0.45), I[1]); img.px(Math.round(cx) + 1, Math.round(cy + r * 0.45), I[1]); }
// a crate: boards, a frame, a diagonal brace
function crate(img, x, y, w, h, Wd, b = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const fr = i < 2 || i >= w - 2 || j < 2 || j >= h - 2; let t = b + (fr ? 1 : 0); if (!fr && j % 5 === 4) t = b - 1; const dd = Math.abs((i - 2) - ((j - 2) * (w - 4)) / (h - 4)); if (!fr && dd < 1.5) t = b + 1;
  if (i === w - 1 || (j === 0)) t += 1; if (i === 0 || j === h - 1) t -= 1; img.px(x + i, y + j, idx(Wd, t)); } }
// books, in sets: runs of like volumes, gaps, a leaner (after tools/art/library.mjs)
const BOOKS = [[E.carpet, 2, 5], [E.sky, 5, 4], [E.grass, 3, 3], [E.earth, 4, 4], [E.hall, 4, 3], [Z.shroud, 1, 2], [E.bronze, 4, 2], [E.wax, 0, 1]];
const BOOKW = BOOKS.reduce((a, b) => a + b[2], 0);
const pickBook = (rnd, not) => { for (let n = 0; n < 6; n++) { let r = rnd() * BOOKW; for (const b of BOOKS) { r -= b[2]; if (r < 0) { if (b !== not) return b; break; } } } return BOOKS[0]; };
function bookRow(img, x0, x1, yb, hmax, rnd, dim = 0, put = (x, y, c) => img.px(x, y, c)) {
  let x = x0, last = null;
  while (x < x1 - 1) { const r = rnd();
    if (r < 0.07 && x1 - x > 6) { x += 2 + ((rnd() * 3) | 0); continue; }
    const set = pickBook(rnd, last); let [R, b0] = set; if (dim > 2 && R === E.wax) { R = E.earth; b0 = 4; } const w = [2, 3, 3, 3, 4][(rnd() * 5) | 0], n = 2 + ((rnd() * 4) | 0), h = Math.max(6, hmax - ((rnd() * 5) | 0)), band = rnd() < 0.5;
    let k = 0; for (; k < n && x + w <= x1; k++) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = idx(R, b0 - dim + (i === 0 ? -1 : w >= 3 && i === w - 1 ? 1 : 0)); if (band && w >= 3 && i > 0 && (j === 2 || j === h - 3)) c = idx(E.gold, 2 - dim); put(x + i, yb - h + j, c); } x += w; }
    if (!k) break; last = set; }
}
// a stained-glass lancet: quarries in three blues, a ruby roundel with the amber bell, a border of pearls
const BELLG = ['....x....', '...xXx...', '..xxxXx..', '..xxxXx..', '..xxxXx..', '.xxxxXXx.', '.xxxxXXx.', 'xxxxxxxXx', '.........', '...xX....'];
function glassLancet(img, cx, yb, w, h, frame, fb, o = {}) {
  const GL = o.glass || E.glass, GR = o.ruby || E.glassR, GA = o.amber || E.glassG, ry = yb - Math.round(h * 0.55);
  archWindow(img, cx, yb, w, h, 0.95, frame, fb, (x, y, d) => {
    if (d < 1) return GL[0]; if (d < 2.5) return (yb - y) % 6 === 3 ? GA[2] : GL[1];
    const dr = Math.hypot(x + 0.5 - cx, y + 0.5 - ry), rr = o.r || 7;
    if (dr < rr + 1.2) { if (dr > rr) return GL[0]; if (o.sigil) { const gx = Math.round(x - cx) + 4, gy = Math.round(y - ry) + 4, ch = gx >= 0 && gy >= 0 && gy < o.sigil.length && gx < o.sigil[gy].length ? o.sigil[gy][gx] : '.'; if (ch !== '.') return GA[3]; return GR[dr > rr - 1.5 ? 1 : 2]; }
      const gx = Math.round(x - cx) + 4, gy = Math.round(y - ry) + 5, ch = gx >= 0 && gx < 9 && gy >= 0 && gy < 10 ? BELLG[gy][gx] : '.'; if (ch !== '.') return GA[ch === 'X' ? 3 : 2]; return GR[x > cx && y > ry ? 2 : 1]; }
    if ((yb - y) < 5) return (yb - y) === 4 ? GL[0] : Math.floor(x / 2) % 3 === 0 ? GA[1] : GR[1];
    const a = x + y, b = x - y + 1024; if (a % 6 === 0 || b % 6 === 0) return GL[0];
    const row = Math.floor(a / 6) - Math.floor(b / 6); return GL[mod(row, 4) === 0 ? 3 : mod(row, 2) === 0 ? 2 : 1]; }, { t: o.t ?? 4 });
}
// a sigil for the Dark Lord: a horned ring with an eye and a spine
const SIGIL = ['x.......x', '.x.....x.', '..xxxxx..', '.x..x..x.', '.x.xxx.x.', '.x..x..x.', '..xxxxx..', '....x....', '...xxx...'];

// ================================================================ The Undercroft
TH.undercroft = () => {
  const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, OL = Ea[0];
  const fill = paint(weather(cells(new Tex(64, 64), 5, 8, { seed: 41, k: 0.8 }), 42, 0.3), Ea, { base: 3, joint: 1, top: 1, east: 1, vary: vary3(43, 0.2, 0.85) });
  const bt = weather(cells(new Tex(128, 128), 9, 14, { seed: 44, k: 0.85 }), 45, 0.2); const back = paint(bt, Ea, { base: 1, joint: 0, top: 0, vary: vary3(46, 0.25, 0.9) });
  // a bin of the wine store in the wall: a brick arch, black inside, the necks of bottles
  { const cx = 44, yb = 104, w = 22, h = 26; for (let y = yb - h - 6; y < yb + 3; y++) for (let x = cx - 16; x < cx + 16; x++) { const d = archD(x, y, cx, yb, w, h, 0.5); if (y >= yb) { if (Math.abs(x + 0.5 - cx) < 15) back.px(x, y, Hh[y === yb ? 4 : 2]); continue; } if (d <= 0) back.px(x, y, Ea[0]); else if (d < 4) back.px(x, y, idx(Hh, (Math.floor(Math.atan2(yb - h / 2 - y, x - cx) * 4) % 2 ? 2 : 3) - (d < 1 ? 1 : 0))); }
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - (r ? 1 : 0); k++) { const bx = cx - 7 + k * 5 + (r % 2) * 2, by = yb - 4 - r * 5; back.px(bx, by, E.leaf[2]); back.px(bx + 1, by, E.grass[2]); back.px(bx, by + 1, E.leaf[1]); back.px(bx + 1, by + 1, E.leaf[2]); } }
  const lip = [Hh[6], Hh[5], Hh[4], Ea[4], Ea[2]];
  const edges = edgeSet({ lip, S: [Ea[0], Ea[2]], W: [Ea[0], Ea[2]], E: [Ea[5], Ea[4]], decoN: (im) => { for (let y = 1; y < 4; y++) im.px(10, y, Hh[3]); im.px(4, 1, Hh[4]); im.px(5, 1, Hh[4]); } });
  const ledges = ledgeSet({ rows: [Wd[5], Wd[4], Wd[3], Wd[3], Wd[1]], mark: (x, y, c) => (y === 2 && (x % 7 === 2 || x % 7 === 3) ? Wd[2] : x === 8 && y === 1 ? I[3] : null), bracket: strut(Wd, 3) });
  const stairs = stairSet({ tread: [Hh[6], Hh[5], Ea[2]], body: (x, y, k, i, ly) => idx(Ea, ly === 3 ? 4 : 3), joint: Ea[1] });
  const doors = doorSet({ R: Hh, b: 3, rb: 3, tb: 0, lintelR: Wd, lb: 3, ring: 6, vous: 5, deco: (im, east, X, ly) => { for (let x = 0; x < 26; x++) if (x % 6 === 3) { im.px(X(x), ly + 2, I[4]); im.px(X(x), ly + 3, I[2]); } } });
  const cols = colSet({ R: Hh, b: 3, w: 16, kind: 'square', top: (im, shaft, mould) => { shaft(im, 6, 16); mould(im, 0, 26, 3, 1); mould(im, 3, 20, 3, 0); }, base: (im, shaft, mould) => { shaft(im, 0, 10); mould(im, 10, 22, 6, 0); } });
  const crack = crackTile({ face: (x, y) => idx(Ea, y > 9 ? 3 : 4), joint: Ea[1], crack: Ea[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'plank', c: [Wd[4], Wd[3], Wd[2], Wd[0]], nail: I[3] });
  const feats = [
    () => { const img = new Img(58, 46); const sh = new Shape(58, 46); sh.rect(2, 40, 54, 6, 1); sh.rect(4, 34, 4, 6, 1); sh.rect(50, 34, 4, 6, 1); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' } });   // casks racked in a cradle
      for (const [x, y, r] of [[15, 27, 12], [43, 27, 12], [29, 10, 10]]) caskEnd(img, x, y, r, Wd, I); ol(img, OL); return img; },
    () => { const img = new Img(38, 30), sh = new Shape(38, 30); barrelUp(sh, 3, 4, 14, 26, 1, 2); barrelUp(sh, 21, 2, 14, 28, 1, 2);
      render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' } }); for (const [x, y, w] of [[3, 4, 14], [21, 2, 14]]) for (let i = 0; i < w; i++) { img.px(x + i, y, Wd[i > w * 0.6 ? 5 : 4]); img.px(x + i, y + 1, Wd[1]); } ol(img, OL); return img; },
    () => { const img = new Img(34, 40); crate(img, 1, 18, 22, 22, Wd, 3); crate(img, 14, 0, 18, 18, Wd, 2); crate(img, 23, 22, 10, 18, Wd, 2); ol(img, OL); return img; },
    () => { const img = new Img(42, 52), sh = new Shape(42, 52); sh.rect(0, 0, 3, 52, 1); sh.rect(39, 0, 3, 52, 1); for (let y = 0; y < 52; y += 10) sh.rect(0, y, 42, 2, 2);   // a rack of bottles
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });
      for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const x = 4 + k * 4, y = 3 + r * 10; if ((r * 9 + k) % 11 === 7) continue; stamp(img, ['.ab.', 'abbc', 'abbc', '.bb.'], { a: E.leaf[0], b: E.leaf[1], c: E.grass[3] }, x - 1, y + 2); }
      ol(img, OL); return img; },
    () => { const img = new Img(34, 22), sh = new Shape(34, 22), Rg = Z.ragB; sh.ell(9, 14, 8, 8, 1); sh.ell(23, 15, 9, 7, 2); sh.ell(16, 9, 7, 7, 3); sh.rect(14, 1, 4, 3, 4);   // grain sacks
      render(img, sh, { 1: { R: Rg, b: 2, mode: 'ball' }, 2: { R: Rg, b: 1, mode: 'ball' }, 3: { R: Rg, b: 2, mode: 'ball' }, 4: { R: Rg, b: 1, mode: 'box' } }); for (const [x, y] of [[8, 13], [9, 14], [22, 16], [23, 17], [16, 8]]) img.px(x, y, Rg[0]);
      for (let i = 0; i < 6; i++) img.px(13 + i, 4, Z.bone[1]); ol(img, OL); return img; },
    () => { const img = new Img(48, 64), sh = new Shape(48, 64); barrelUp(sh, 6, 6, 36, 56, 1, 2); sh.rect(12, 60, 4, 4, 3); sh.rect(32, 60, 4, 4, 3);   // the great tun on its chocks
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' }, 3: { R: Wd, b: 1, mode: 'box' } });
      for (let i = 0; i < 36; i++) { img.px(6 + i, 6, Wd[i > 22 ? 4 : 3]); img.px(6 + i, 7, Wd[0]); } for (let y = 9; y < 60; y++) for (const x of [12, 19, 27, 34]) if (img.get(x, y) === Wd[2] || img.get(x, y) === Wd[3]) img.px(x, y, Wd[1]);
      const tap = new Shape(48, 64); tap.rect(21, 44, 6, 3, 1); tap.rect(22, 47, 2, 4, 1); render(img, tap, { 1: { R: E.bronze, b: 4, mode: 'box' } }); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(22, 50), sh = new Shape(22, 50); chainV(img, 11, 0, 14); sh.ring(11, 19, 2, 4, 1, -Math.PI, 0.4); sh.line(14.5, 19, 14.5, 23, 1, 1);   // a larder hook and a ham
      sh.poly([[11, 22], [16, 24], [18, 34], [16, 44], [11, 48], [6, 44], [4, 34], [6, 25]], 2); sh.rect(10, 20, 3, 4, 3);
      render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: E.carpet, b: 1, mode: 'ball' }, 3: { R: Z.bone, b: 2, mode: 'box' } });
      for (let y = 28; y < 44; y += 4) for (let x = 6; x < 17; x++) if (img.get(x, y) >>> 24) img.px(x, y, Ea[3]); ol(img, OL); return img; },
    () => { const img = new Img(30, 46); for (const [x, n, k] of [[6, 7, 0], [15, 9, 1], [24, 6, 0]]) { for (let y = 0; y < 5; y++) img.px(x, y, Z.ragB[2]);   // garlic and sausages on strings
      for (let i = 0; i < n; i++) { const y = 5 + i * 4, s = k ? stamp(img, ['.ab.', 'abbc', 'abbc', '.bb.'], { a: E.carpet[0], b: E.carpet[1], c: E.carpet[2] }, x - 1, y) : stamp(img, ['.c.', 'abc', 'abc', '.a.'], { a: E.wax[0], b: E.wax[1], c: E.wax[2] }, x - 1 + (i % 2), y); } }
      return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: Ea[0], lit: Hh[6] };
};

// ================================================================ The Royal Chapel
TH.chapel = () => {
  const Hh = E.hall, G = E.gold, WX = E.wax, Wd = E.wood, I = E.iron, OL = Hh[0];
  const fill = paint(weather(coursedP(new Tex(64, 64), 8, 12, 24, 51), 52, 0.22), Hh, { base: 3, joint: 2, top: 1, vary: vary3(53, 0.15, 0.85) });
  const bt = coursedP(new Tex(128, 128), 8, 14, 28, 54); const back = paint(bt, Hh, { base: 1, joint: 0, top: 0, vary: vary3(55, 0.1, 0.9) });
  // blind tracery: two tall lancet panels to the tile, sunk a step, the lit reveal on the west side of each
  for (const cx of [32, 96]) for (let y = 0; y < 128; y++) for (let x = cx - 14; x < cx + 14; x++) { const d = archD(x, y, cx, 120, 20, 96, 0.95); if (d <= 0) back.px(x, y, idx(Hh, d > -1.5 ? (x < cx ? 2 : 0) : 0 + (y > 116 ? 1 : 0))); else if (d < 2.5 && y < 120) back.px(x, y, idx(Hh, x < cx ? 1 : 2)); }
  for (let x = 0; x < 128; x++) for (const [y, t] of [[120, 3], [121, 2], [122, 1]]) back.px(x, y, Hh[t]);
  const lip = [WX[2], WX[1], WX[1], G[3], Hh[4], Hh[2]];
  const edges = edgeSet({ lip, S: [Hh[0], Hh[2]], W: [Hh[0], Hh[2]], E: [Hh[6], Hh[5]], decoN: (im) => { for (let x = 0; x < 16; x++) if (x % 4 === 1) im.px(x, 3, G[4]); for (let y = 1; y < 3; y++) im.px(15, y, WX[0]); } });
  const ledges = ledgeSet({ rows: [WX[2], WX[1], WX[0], G[2], Hh[2]], mark: (x, y, c) => (x === 15 && y === 1 ? WX[0] : null), bracket: corbel(Hh, 4) });
  const stairs = stairSet({ tread: [WX[2], WX[1], G[3]], body: (x, y, k, i, ly) => idx(Hh, ly === 3 ? 5 : 4), joint: Hh[2] });
  const doors = doorSet({ R: Hh, b: 4, rb: 4, tb: 1, tympR: E.glass, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0) { const a = x + y; im.px(X(x), y, d > r0 - 1.2 ? E.glass[0] : a % 5 === 0 ? E.glass[0] : E.glass[(Math.floor(a / 5) % 3) + 1]); } } bellDevice(im, X(5), ly - 11, E.glassG, 2); } });
  const cols = colSet({ R: Hh, b: 4, w: 16, kind: 'cluster' });
  const crack = crackTile({ face: (x, y) => idx(Hh, y % 8 === 7 ? 2 : 3), joint: Hh[2], crack: Hh[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [WX[1], WX[0], Hh[4], Hh[2]] });
  const feats = [
    () => { const img = new Img(44, 150); glassLancet(img, 22, 110, 30, 96, Hh, 4); return img; },
    () => { const img = new Img(52, 32), sh = new Shape(52, 32); sh.rect(2, 0, 4, 32, 1); sh.rect(46, 0, 4, 32, 1); sh.rect(4, 2, 44, 12, 2); sh.rect(4, 17, 44, 3, 3); sh.rect(8, 20, 3, 12, 1); sh.rect(41, 20, 3, 12, 1);   // a pew
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'box' } });
      for (let x = 8; x < 46; x += 10) for (let y = 4; y < 12; y++) img.px(x, y, Wd[1]); for (const x of [3, 47]) { img.px(x, 0, Wd[4]); img.px(x + 1, 0, Wd[4]); img.px(x + 1, 1, Wd[3]); } ol(img, OL); return img; },
    () => { const img = new Img(26, 62), sh = new Shape(26, 62);   // a candelabrum
      sh.rect(12, 14, 2, 44, 1); sh.ell(13, 30, 2.5, 2, 2); sh.ell(13, 44, 2.5, 2, 2); sh.poly([[7, 61], [19, 61], [16, 57], [10, 57]], 2);
      for (const s of [-1, 1]) sh.line(13, 20, 13 + s * 9, 13, 1, 1); for (const x of [4, 13, 22]) sh.rect(x - 2, 11, 5, 2, 2);
      render(img, sh, { 1: { R: G, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'cyl' } }); ol(img, OL); for (const x of [3, 12, 21]) candle(img, x, 11, 7); return { img, light: [0, -50] }; },
    () => { const img = new Img(54, 44), sh = new Shape(54, 44);   // the altar: a stone table, the frontal, the bell
      sh.rect(1, 22, 52, 4, 1); sh.rect(3, 26, 48, 18, 2); render(img, sh, { 1: { R: Hh, b: 5, mode: 'box' }, 2: { R: Hh, b: 4, mode: 'box' } });
      for (let y = 26; y < 40; y++) for (let x = 9; x < 45; x++) img.px(x, y, x === 9 || x === 44 ? G[3] : y === 39 ? G[2] : idx(E.carpet, 2 + ([0, 1, 1, 0, -1, 0][Math.floor((x - 9) / 6) % 6])));
      for (let x = 10; x < 44; x += 2) img.px(x, 40, G[2]); bellDevice(img, 27, 29, G, 3);
      const sb = new Shape(54, 44); sb.poly([[27, 4], [30, 7], [30, 14], [33, 19], [21, 19], [24, 14], [24, 7]], 1); sb.rect(26, 2, 3, 2, 1); sb.rect(20, 19, 14, 3, 2);
      render(img, sb, { 1: { R: G, b: 2, mode: 'cyl' }, 2: { R: G, b: 2, mode: 'box' } }); ol(img, OL); candle(img, 8, 22, 8); candle(img, 44, 22, 8); return { img, light: [0, -30] }; },
    () => { const img = new Img(34, 96);  // a saint in a niche
      archWindow(img, 17, 80, 22, 60, 0.95, Hh, 4, (x, y, d) => idx(Hh, d < 2 ? (x < 17 ? 0 : 1) : 0), { t: 4 });
      const sh = new Shape(34, 96); sh.poly([[17, 34], [21, 37], [22, 50], [24, 79], [10, 79], [12, 50], [13, 37]], 1); sh.ell(17, 30, 3.5, 4, 2); sh.poly([[13, 27], [17, 24], [21, 27], [22, 36], [12, 36]], 3); sh.poly([[15, 44], [20, 42], [19, 49], [15, 49]], 4);
      render(img, sh, { 1: { R: Hh, b: 4, mode: 'cyl' }, 2: { R: WX, b: 1, mode: 'ball' }, 3: { R: E.sky, b: 4, mode: 'cyl' }, 4: { R: G, b: 3, mode: 'box' } });
      for (let a = 0; a < 40; a++) { const t = Math.PI * (1 + a / 40); img.px(Math.round(17 + Math.cos(t) * 6), Math.round(29 + Math.sin(t) * 6), G[a > 20 ? 4 : 3]); }
      for (let x = 0; x < 34; x++) for (let y = 81; y < 96; y++) img.px(x, y, idx(Hh, y === 81 ? 5 : y === 95 ? 2 : x > 29 ? 4 : 3)); ol(img, OL); return img; },
    () => { const img = new Img(32, 48), sh = new Shape(32, 48);   // the chapel bell in its frame (the house device)
      sh.rect(2, 4, 3, 44, 1); sh.rect(27, 4, 3, 44, 1); sh.rect(0, 2, 32, 3, 2); sh.line(5, 12, 9, 5, 1, 2); sh.line(26, 12, 22, 5, 1, 2);
      sh.poly([[16, 6], [20, 9], [21, 20], [24, 27], [8, 27], [11, 20], [12, 9]], 3); sh.rect(15, 27, 2, 3, 4); sh.rect(0, 44, 32, 4, 2);
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: E.bronze, b: 4, mode: 'cyl' }, 4: { R: I, b: 2, mode: 'box' } });
      for (let x = 9; x < 24; x++) img.px(x, 23, E.bronze[3]); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(16, 54); for (const s of [-1, 1]) chainS(img, 8, 0, 8 + s * 4, 38, G); const sh = new Shape(16, 54); sh.poly([[3, 38], [13, 38], [11, 46], [5, 46]], 1); sh.rect(2, 37, 12, 2, 2); sh.rect(7, 46, 2, 4, 2);   // the sanctuary lamp
      render(img, sh, { 1: { R: E.glassR, b: 2, mode: 'cyl' }, 2: { R: G, b: 3, mode: 'box' } }); flame(img, 8, 38, 5); return { img, light: [0, 40] }; },
    () => hangBanner({ w: 14, h: 40, ramp: E.glass, trim: G }),
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: Hh[0], lit: WX[2] };
};

// ================================================================ The Long Library
TH.stacks = () => {
  const Wd = E.wood, G = E.gold, Hh = E.hall, I = E.iron, OL = Wd[0];
  // fill: oak panelling, stiles and rails round sunk fielded panels
  const fill = new Img(64, 64);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const lx = x % 32, ly = y % 32, rail = ly < 4 || lx < 4; let t = 2;
    if (rail) t = ly === 0 || (lx === 0 && ly >= 4) ? 3 : ly === 3 && lx >= 3 ? 1 : 2 + ((x * 3 + (y >> 3)) % 13 === 0 ? -1 : 0);
    else { const px = lx - 4, py = ly - 4; t = px === 0 || py === 0 ? 0 : px === 27 || py === 27 ? 3 : px < 3 || py < 3 ? 1 : px > 24 || py > 24 ? 3 : 2; if (t === 2 && (px * 5 + py * 3) % 29 < 2 && py % 4 === 1) t = 1; }
    fill.px(x, y, Wd[t]); }
  // back: the stacks themselves, dark: uprights, shelves on a 32 px pitch, books in sets
  const back = new Img(128, 128).clear(Wd[0]), r = rng(61);
  for (let y = 0; y < 128; y += 32) { for (let bay = 0; bay < 2; bay++) { const x0 = bay * 64 + 5, x1 = bay * 64 + 62; bookRow(back, x0, x1, y + 30, 23, r, 4, (x, yy, c) => wpx(back, x, yy, c)); }
    for (let x = 0; x < 128; x++) { wpx(back, x, y + 30, Wd[2]); wpx(back, x, y + 31, Wd[0]); wpx(back, x, y, Wd[1]); } }
  for (const ux of [0, 64]) for (let y = 0; y < 128; y++) for (let i = 0; i < 5; i++) back.px(ux + i, y, Wd[i === 0 ? 0 : i === 3 ? 2 : i === 4 ? 0 : 1]);
  const lip = [Wd[5], Wd[4], Wd[4], Wd[3], Wd[1], Wd[0]];
  const edges = edgeSet({ lip, S: [Wd[0], Wd[1]], W: [Wd[0], Wd[1]], E: [Wd[4], Wd[3]], decoN: (im) => { for (let y = 1; y < 4; y++) im.px(15, y, Wd[2]); im.px(3, 2, Wd[3]); im.px(4, 2, Wd[3]); im.px(10, 1, Wd[5]); } });
  const ledges = ledgeSet({ rows: [Wd[5], Wd[4], Wd[3], Wd[2], Wd[0]], mark: (x, y, c) => (y === 2 && x % 9 === 4 ? Wd[2] : null), bracket: (img, x, d) => { for (let j = 0; j < 6; j++) { img.px(x, 5 + j, G[2]); img.px(x - d * Math.max(0, 5 - j), 5 + j, G[j === 0 ? 3 : 2]); } for (let k = 0; k < 6; k++) img.px(x - d * k, 5 + (5 - k), G[3]); } });
  const stairs = stairSet({ tread: [Wd[5], Wd[4], Wd[2]], body: (x, y, k, i, ly) => idx(Wd, (i === 3 || i === 4) && ly > 3 ? 1 : 2), joint: Wd[0] });
  const doors = doorSet({ R: Wd, b: 3, rb: 3, tb: 1, vous: 5, deco: (im, east, X, ly) => bellDevice(im, X(5), ly - 12, G, 2) });
  const cols = colSet({ R: Wd, b: 2, w: 12, kind: 'square', shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) { im.px(x0 + 5, y, Wd[1]); im.px(x0 + 6, y, Wd[3]); } } });
  const crack = crackTile({ face: (x, y) => idx(Wd, y > 9 ? 2 : 3), joint: Wd[0], crack: Wd[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'plank', c: [Wd[4], Wd[3], Wd[2], Wd[0]], nail: G[2] });
  const caseImg = (w, h, seed, o = {}) => { const img = new Img(w, h), r2 = rng(seed), nb = Math.max(1, Math.round((w - 6) / 22));   // a tall oak case
    img.rect(0, 0, w, h, Wd[1]); const ux = []; for (let k = 0; k <= nb; k++) ux.push(Math.round(2 + ((w - 7) * k) / nb));
    for (let k = 0; k < nb; k++) { const a = ux[k] + 3, b = ux[k + 1]; img.rect(a, 7, b - a, h - 17, Wd[0]); for (let y = 7 + 18; y < h - 10; y += 18) { for (let x = a; x < b; x++) { img.px(x, y, Wd[3]); img.px(x, y + 1, Wd[1]); } bookRow(img, a + 1, b - 1, y, 15, r2, 1); } }
    for (let k = 0; k <= nb; k++) for (let y = 4; y < h - 8; y++) for (let i = 0; i < 3; i++) img.px(ux[k] + i, y, Wd[i === 2 ? 3 : i === 1 ? 2 : 1]);
    for (let x = 0; x < w; x++) { for (const [j, t] of [[0, 4], [1, 3], [2, 2], [3, 1], [4, 3], [5, 2], [6, 0]]) img.px(x, j, Wd[t]); for (const [j, t] of [[h - 9, 4], [h - 8, 3], [h - 3, 2], [h - 1, 1]]) img.px(x, j, Wd[t]); for (let j = h - 7; j < h - 3; j++) img.px(x, j, Wd[x % 16 === 0 ? 1 : 2]); }
    if (o.ladder) { const L = o.ladder; for (let y = 2; y < h - 2; y++) { const x = Math.round(L + (y / h) * 8); if (y % 8 === 5) for (let i = 1; i < 10; i++) img.px(x + i, y, Wd[4]); img.px(x, y, Wd[4]); img.px(x + 1, y, Wd[2]); img.px(x + 10, y, Wd[4]); img.px(x + 11, y, Wd[2]); } for (let x = 0; x < w; x++) { img.px(x, 9, G[3]); img.px(x, 10, G[1]); } }
    ol(img, OL); return img; };
  const feats = [
    () => caseImg(50, 140, 62),
    () => caseImg(48, 124, 63, { ladder: 24 }),
    () => { const img = new Img(18, 42), LP = { W: E.wax[1], x: E.wax[0], C: Wd[4], c: Wd[3], k: Wd[2] };   // a lectern with its book open
      stamp(img, ['.xWWWxWWWx.', '.xWxWxWxWx.', 'cCCCCCCCCCk', '.kkkkkkkkk.'], LP, 3, 0);
      for (let y = 4; y < 38; y++) { img.px(8, y, Wd[3]); img.px(9, y, Wd[4]); img.px(10, y, Wd[2]); } stamp(img, ['..cCCk..', '.cCCCkk.', 'kkkkkkkk'], LP, 5, 38); for (const y of [16, 30]) for (let i = 7; i < 12; i++) img.px(i, y, Wd[i > 9 ? 4 : 2]); ol(img, OL); return img; },
    () => { const img = new Img(26, 40), sh = new Shape(26, 40);   // a globe on its stand
      sh.ell(13, 13, 10, 10, 1); sh.rect(12, 24, 3, 10, 2); sh.poly([[6, 40], [20, 40], [16, 34], [10, 34]], 2); render(img, sh, { 1: { R: E.sky, b: 4, mode: 'ball' }, 2: { R: Wd, b: 3, mode: 'box' } });
      for (const [x, y, w] of [[7, 8, 5], [6, 9, 6], [8, 10, 3], [14, 12, 5], [15, 13, 6], [16, 14, 4], [10, 17, 3], [11, 18, 2]]) for (let i = 0; i < w; i++) img.px(x + i, y, idx(E.grass, x > 12 ? 4 : 3));
      for (let a = 0; a < 60; a++) { const t = -Math.PI * 0.9 + (a / 60) * Math.PI * 1.1; img.px(Math.round(13 + Math.cos(t) * 12), Math.round(13 + Math.sin(t) * 12), G[a > 30 ? 4 : 3]); } ol(img, OL); return img; },
    () => { const img = new Img(30, 22), r2 = rng(64);   // books piled on the floor
      const pile = (x, n, w0) => { let y = 22; for (let k = 0; k < n; k++) { const [R, b] = pickBook(r2), w = w0 - ((r2() * 4) | 0), ox = (r2() * 3) | 0; for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) img.px(x + ox + i, y - 4 + j, j === 3 ? idx(R, b - 1) : (i === 2 || i === w - 3) && j === 1 ? G[2] : j === 0 ? idx(R, b + 1) : idx(R, b)); y -= 4; } };
      pile(0, 4, 14); pile(15, 3, 13); ol(img, OL); return img; },
    () => { const img = new Img(44, 30), sh = new Shape(44, 30); sh.rect(0, 10, 44, 3, 1); sh.rect(3, 13, 3, 17, 2); sh.rect(38, 13, 3, 17, 2); sh.rect(6, 22, 32, 2, 2);   // a reading table, a candle, open books
      render(img, sh, { 1: { R: Wd, b: 4, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } }); stamp(img, ['xWWWWxWWWWx', 'xWxxWxWxxWx', 'ttttttttttt'], { W: E.wax[2], x: E.wax[1], t: E.earth[4] }, 4, 7);
      ol(img, OL); candle(img, 33, 10, 6); return { img, light: [11, -22] }; },
  ];
  const hangs = [() => chandelier({ w: 30, n: 4, R: Wd, cup: G }), () => { const img = new Img(16, 40); for (const s of [-1, 1]) chainS(img, 8, 0, 8 + s * 5, 26, G); const sh = new Shape(16, 40); sh.poly([[3, 26], [13, 26], [12, 33], [4, 33]], 1); sh.rect(6, 33, 4, 3, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'cyl' } }); for (let y = 27; y < 32; y++) for (let x = 5; x < 11; x++) img.px(x, y, E.flame[y < 29 ? 3 : 2]); return { img, light: [0, 30] }; }];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: Wd[0], lit: Wd[5] };
};

// ================================================================ The Alchemist's Laboratory
TH.lab = () => {
  const Bz = E.bronze, VG = [E.verdigris[0], HP.verdigris[0], E.verdigris[2], HP.verdigris[1], HP.verdigris[2]], GL = E.glass, I = E.iron, OL = Bz[0];
  // fill: green-glazed tiles on a bronze-dark bed, crazed in places
  const ft = weather(bond(new Tex(64, 64), 16, 16, 8), 71, 0.3, 0.7);
  const fill = paint(ft, VG, { base: 2, joint: 0, top: 1, foot: 1, ramp: (id) => (id < 0 ? Bz : null), vary: vary3(72, 0.2, 0.92) });
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (ft.get(x, y) < 0) fill.px(x, y, Bz[1]);
  // back: soot-dark brick, verdigris run down from a copper pipe that crosses the tile
  const bt = weather(bond(new Tex(128, 128), 8, 16, 8), 73, 0.25, 0.85); const back = paint(bt, Bz, { base: 1, joint: 0, top: 0 });
  for (let x = 0; x < 128; x++) { for (const [j, c] of [[0, Bz[3]], [1, Bz[5]], [2, Bz[4]], [3, Bz[3]], [4, Bz[2]], [5, Bz[1]]]) back.px(x, 40 + j, c); if (x % 32 === 6) for (let j = -1; j < 7; j++) { back.px(x, 40 + j, Bz[j < 1 ? 4 : 2]); back.px(x + 1, 40 + j, Bz[j < 1 ? 5 : 3]); } }
  for (const [x, len] of [[13, 22], [14, 30], [58, 16], [92, 26], [93, 12], [121, 20]]) for (let j = 0; j < len; j++) back.px(x, 46 + j, j < len * 0.6 ? VG[1] : E.verdigris[0]);
  const lip = [Bz[6], Bz[5], Bz[4], Bz[3], VG[1], Bz[1]];
  const edges = edgeSet({ lip, S: [Bz[0], Bz[1]], W: [Bz[0], Bz[1]], E: [VG[3], VG[2]], decoN: (im) => { for (const [x, y] of [[4, 4], [4, 5], [5, 4], [11, 4], [11, 5], [11, 6]]) im.px(x, y, VG[2]); im.px(8, 1, Bz[6]); } });
  const ledges = ledgeSet({ rows: [Bz[6], Bz[5], Bz[4], Bz[3], Bz[1]], mark: (x, y, c) => (y === 3 && (x === 6 || x === 7) ? VG[2] : null), bracket: ironL(I) });
  const stairs = stairSet({ tread: [Bz[6], Bz[5], Bz[3]], body: (x, y, k, i, ly) => (ly === 3 ? VG[3] : ly % 8 === 7 ? Bz[1] : VG[2]), joint: Bz[1] });
  const doors = doorSet({ R: Bz, b: 3, rb: 4, tb: 0, deco: (im, east, X, ly) => { const cx = X(5), cy = ly - 11; for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2; im.px(Math.round(cx + Math.cos(t) * 5), Math.round(cy + Math.sin(t) * 5), E.gold[3]); } for (let k = -4; k <= 4; k++) { im.px(cx + k, cy + 3, E.gold[3]); im.px(cx + Math.round(k / 2), cy - 4 + Math.abs(k) * 2 - 1, E.gold[4]); } } });
  const cols = colSet({ R: VG, b: 2, w: 12, kind: 'round', shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if (y % 16 === 6 || y % 16 === 7) for (let i = -1; i <= w; i++) im.px(x0 + i, y, idx(Bz, 4 + (y % 16 === 6 ? 1 : -1) + (i > w * 0.6 ? 1 : i < 2 ? -1 : 0))); } });
  const crack = crackTile({ face: (x, y) => (x % 16 === 15 || y === 7 ? Bz[1] : VG[y > 9 ? 2 : 3]), joint: Bz[1], crack: Bz[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [Bz[5], Bz[4], VG[2], Bz[1]] });
  const flask = (img, x, yb, R, s = 1) => { const sh = new Shape(img.w, img.h), w = 5 + s * 2; sh.ell(x, yb - w / 2 - 1, w / 2, w / 2, 1); sh.rect(x - 1, yb - w - 4, 2, 4, 2); render(img, sh, { 1: { R, b: 2, mode: 'ball' }, 2: { R: GL, b: 3, mode: 'box' } }); img.px(x, yb - w - 5, E.wood[3]); };
  const feats = [
    () => { const img = new Img(34, 50), sh = new Shape(34, 50);   // an alembic over a burner: the cucurbit, the head and its spout to a receiver
      sh.line(7, 49, 10, 36, 1, 2); sh.line(20, 49, 17, 36, 1, 2); sh.rect(6, 35, 16, 2, 1); sh.ell(14, 26, 8, 8, 2); sh.rect(12, 14, 4, 5, 3); sh.poly([[9, 14], [19, 14], [17, 8], [11, 8]], 4);
      sh.line(18, 10, 29, 22, 3, 2); sh.ell(29, 30, 4, 5, 2); sh.rect(26, 35, 7, 2, 1); sh.rect(28, 37, 2, 12, 1);
      render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: GL, b: 2, mode: 'ball' }, 3: { R: GL, b: 3, mode: 'box' }, 4: { R: Bz, b: 4, mode: 'cyl' } });
      for (let y = 25; y < 34; y++) for (let x = 7; x < 22; x++) if (img.get(x, y) >>> 24 && Math.hypot(x + 0.5 - 14, y + 0.5 - 26) < 7) img.px(x, y, E.glassR[y < 27 ? 3 : 2]);
      for (let y = 30; y < 35; y++) for (let x = 26; x < 32; x++) if (img.get(x, y) >>> 24) img.px(x, y, E.glassG[2]); ol(img, OL); flame(img, 14, 41, 5); flame(img, 12, 41, 3); return { img, light: [-3, -12] }; },
    () => { const img = new Img(38, 70), sh = new Shape(38, 70);   // the athanor: a brick tower furnace, the egg on top, a glowing door
      sh.rect(4, 22, 30, 48, 1); sh.poly([[4, 22], [9, 10], [29, 10], [34, 22]], 1); sh.rect(15, 2, 8, 9, 2); sh.ell(19, 4, 5, 4, 3); sh.rect(2, 64, 34, 6, 4);
      render(img, sh, { 1: { R: E.hall, b: 3, mode: 'box' }, 2: { R: Bz, b: 4, mode: 'cyl' }, 3: { R: GL, b: 3, mode: 'ball' }, 4: { R: E.hall, b: 4, mode: 'box' } });
      for (let y = 24; y < 64; y++) for (let x = 4; x < 34; x++) if ((y - 24) % 5 === 4 || (x + (Math.floor((y - 24) / 5) % 2) * 4) % 8 === 0) img.px(x, y, E.hall[2]);
      ol(img, OL); for (let y = 44; y < 58; y++) for (let x = 12; x < 26; x++) { const d = archD(x, y, 19, 58, 12, 12, 0.5); if (d <= 0) img.px(x, y, d > -1.3 ? E.flame[0] : y > 54 ? E.flame[3] : E.flame[1]); } for (let x = 11; x < 27; x++) img.px(x, 58, I[3]);
      for (const [x, y] of [[9, 30], [27, 30], [9, 36], [27, 36]]) { img.px(x, y, E.flame[1]); img.px(x + 1, y, E.flame[0]); } return { img, light: [0, -16] }; },
    () => { const img = new Img(46, 62), sh = new Shape(46, 62); sh.rect(0, 0, 3, 62, 1); sh.rect(43, 0, 3, 62, 1); for (const y of [0, 19, 38, 57]) sh.rect(0, y, 46, 3, 2);   // shelves of glassware
      render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' }, 2: { R: E.wood, b: 3, mode: 'box' } });
      [[GL, 0], [E.glassR, 1], [E.glassG, 0], [VG, 1], [GL, 1], [E.glassR, 0], [E.glassG, 1], [GL, 0], [VG, 0]].forEach(([R, s2], k) => { const row = Math.floor(k / 3), col = k % 3; flask(img, 8 + col * 14 + (row % 2) * 3, 19 * (row + 1), R, s2); });
      ol(img, OL); return img; },
    () => { const img = new Img(48, 32), sh = new Shape(48, 32); sh.rect(0, 14, 48, 3, 1); sh.rect(2, 17, 3, 15, 2); sh.rect(43, 17, 3, 15, 2); sh.rect(5, 26, 38, 2, 2);   // the bench: a retort, a mortar, a skull
      sh.ell(30, 8, 5, 5, 3); sh.line(26, 6, 17, 10, 3, 2); sh.poly([[38, 9], [46, 9], [45, 14], [39, 14]], 4);
      render(img, sh, { 1: { R: E.wood, b: 4, mode: 'box' }, 2: { R: E.wood, b: 2, mode: 'box' }, 3: { R: E.glassG, b: 1, mode: 'ball' }, 4: { R: E.stone, b: 4, mode: 'cyl' } });
      stamp(img, ['.www.', 'wwwwg', 'wkwkg', '.wwg.', '.g.g.'], { w: Z.bone[2], g: Z.bone[1], k: E.earth[0] }, 4, 9); ol(img, OL); return img; },
    () => { const img = new Img(48, 56), sh = new Shape(48, 56);   // a still: the copper pot, the swan neck, the worm in its tub
      sh.ell(15, 36, 12, 13, 1); sh.rect(5, 48, 20, 8, 2); sh.rect(12, 14, 6, 10, 1); sh.ell(15, 13, 5, 4, 1); sh.line(18, 11, 36, 20, 1, 2);
      sh.rect(30, 26, 16, 26, 3); sh.rect(29, 24, 18, 3, 4);
      render(img, sh, { 1: { R: Bz, b: 4, mode: 'ball' }, 2: { R: E.hall, b: 3, mode: 'box' }, 3: { R: E.wood, b: 3, mode: 'cyl' }, 4: { R: I, b: 3, mode: 'box' } });
      for (const y of [32, 42]) for (let x = 30; x < 46; x++) img.px(x, y, I[x > 40 ? 4 : 2]); for (const [x, y] of [[9, 30], [10, 31], [20, 40], [21, 41], [12, 42]]) img.px(x, y, VG[2]); ol(img, OL); return img; },
    () => { const img = new Img(34, 32), sh = new Shape(34, 32); sh.line(5, 31, 11, 14, 1, 2); sh.line(28, 31, 22, 14, 1, 2); sh.ell(17, 17, 12, 9, 2); sh.rect(4, 9, 26, 3, 3);   // a cauldron bubbling green
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 2, mode: 'ball' }, 3: { R: I, b: 3, mode: 'box' } }); ol(img, OL);
      for (let x = 6; x < 28; x++) img.px(x, 8, VG[x % 5 === 1 ? 4 : 3]); for (const [x, y] of [[10, 6], [11, 6], [10, 5], [20, 4], [21, 4], [20, 3], [21, 3], [15, 6]]) img.px(x, y, VG[y < 5 ? 4 : 3]); return { img, light: [0, -24] }; },
  ];
  const hangs = [
    () => { const img = new Img(30, 34); for (const [x, len] of [[5, 22], [14, 30], [23, 24]]) { for (let y = 0; y < 5; y++) img.px(x, y, Z.ragB[2]); for (let y = 5; y < len; y++) for (let i = -2; i <= 2; i++) if (Math.abs(i) <= 1 + ((y - 5) >> 3)) img.px(x + i, y, idx(E.grass, 2 + (i > 0 ? 1 : 0) - (y > len - 4 ? 1 : 0) + (((y >> 1) + i) % 3 === 0 ? -1 : 0))); } return img; },
    () => { const img = new Img(18, 44); chainV(img, 9, 0, 22); const sh = new Shape(18, 44); sh.rect(4, 22, 10, 2, 1); sh.rect(5, 24, 8, 12, 2); sh.rect(4, 36, 10, 2, 1); sh.rect(8, 38, 2, 3, 1);
      render(img, sh, { 1: { R: Bz, b: 4, mode: 'box' }, 2: { R: VG, b: 2, mode: 'flat' } }); for (let y = 24; y < 36; y++) for (let x = 5; x < 13; x++) if (x === 5 || x === 12 || y % 4 === 0) img.px(x, y, Bz[3]); flame(img, 9, 34, 7, VG); return { img, light: [0, 30] }; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: Bz[0], lit: Bz[6] };
};

// ================================================================ The Drowned Aqueduct
TH.aqueduct = () => {
  const St = E.stone, Gr = E.grass, W = E.water, GL = E.glass, I = E.iron, OL = St[0];
  const ft = weather(coursedP(new Tex(64, 64), 16, 20, 40, 81), 82, 0.3, 0.8);
  const fill = paint(ft, St, { base: 3, joint: 1, top: 1, vary: vary3(83, 0.2, 0.9) });
  // damp: runs of darker stone under some joints, moss in a few bed joints
  for (const [x, y, len] of [[7, 16, 9], [8, 16, 6], [30, 32, 11], [31, 32, 7], [50, 0, 8], [51, 0, 12], [21, 48, 7]]) for (let j = 1; j < len; j++) if (ft.get(x, y + j) >= 0) wpx(fill, x, y + j, dn(wget(fill, x, y + j)));
  for (const [x, y, w] of [[2, 15, 6], [40, 31, 5], [18, 63, 7], [56, 47, 4]]) for (let i = 0; i < w; i++) { wpx(fill, x + i, y, Gr[i % 3 ? 2 : 3]); if (i > 0 && i < w - 1) wpx(fill, x + i, y - 1, Gr[2]); }
  const bt = weather(coursedP(new Tex(128, 128), 32, 36, 64, 84), 85, 0.3, 0.85); const back = paint(bt, St, { base: 1, joint: 0, top: 1, vary: vary3(86, 0.2, 0.9) });
  for (const [x, len] of [[22, 60], [23, 40], [70, 90], [71, 70], [72, 30], [110, 50]]) for (let j = 0; j < len; j++) back.px(x, (32 + j) % 128, j < 6 ? Gr[1] : dn(back.get(x, (32 + j) % 128)));
  for (let x = 0; x < 128; x++) { const t = 88 + (mod(x * 5, 13) < 4 ? 1 : 0) + (mod(x, 32) < 8 ? 1 : 0); for (let y = t; y < 108; y++) back.px(x, y, dn(back.get(x, y))); if (mod(x, 9) < 5) { back.px(x, t, Gr[1]); back.px(x, t + 1, Gr[0]); } }
  const lip = [Gr[5], Gr[4], Gr[3], St[4], St[3], St[1]];
  const edges = edgeSet({ lip, S: [St[0], St[1]], W: [St[0], St[2]], E: [St[5], St[4]],
    decoN: (im) => { for (const [x, len] of [[3, 3], [4, 5], [5, 2], [11, 4], [12, 2]]) for (let j = 0; j < len; j++) im.px(x, 3 + j, Gr[j === len - 1 ? 2 : 3]); im.px(8, 0, Gr[4]); im.px(9, 0, Gr[4]); },
    decoS: (im) => { im.px(9, 15, GL[3]); im.px(9, 14, St[1]); } });
  const ledges = ledgeSet({ rows: [Gr[4], St[5], St[4], St[3], St[1]], mark: (x, y, c) => (y === 1 && x % 6 === 1 ? Gr[3] : null), bracket: corbel(St, 3) });
  const stairs = stairSet({ tread: [Gr[4], St[5], St[3]], body: (x, y, k, i, ly) => idx(St, ly === 3 ? 4 : 3), joint: St[1] });
  const doors = doorSet({ R: St, b: 4, rb: 4, tb: 0, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0 - 1 && x % 4 === 2) im.px(X(x), y, I[3]); } for (let x = 0; x < 6; x++) im.px(X(x), ly - 1, Gr[3]); } });
  const cols = colSet({ R: St, b: 3, w: 14, base: (im, shaft, mould) => { shaft(im, 0, 8); mould(im, 7, 18, 2, 0); mould(im, 9, 22, 3, 0); mould(im, 12, 24, 4, 1); for (let x = 5; x < 27; x++) if (x % 5 !== 0) im.px(x, 12, Gr[x > 18 ? 4 : 3]); } });
  const crack = crackTile({ face: (x, y) => idx(St, y > 9 ? 3 : 4), joint: St[1], crack: St[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [Gr[4], St[4], St[3], St[1]] });
  const stream = (img, x, y0, y1, w = 3) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) img.px(x + i, y, i === w - 1 ? GL[4] : (y + i * 2) % 6 < 2 ? GL[3] : GL[2]); };
  const feats = [
    () => { const img = new Img(30, 50), sh = new Shape(30, 50); sh.rect(13, 14, 4, 36, 1); sh.rect(9, 44, 12, 6, 2); sh.ring(15, 14, 9, 12, 3); sh.rect(14, 3, 2, 22, 3); sh.rect(4, 13, 22, 2, 3); sh.ell(15, 14, 2.5, 2.5, 4);   // a sluice wheel on its standard
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: St, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'box' }, 4: { R: E.bronze, b: 4, mode: 'ball' } }); for (let y = 30; y < 44; y += 3) img.px(13, y, HP.rust[1]); ol(img, OL); return img; },
    () => { const img = new Img(34, 96), sh = new Shape(34, 96); sh.rect(10, 18, 14, 10, 1); sh.poly([[12, 28], [22, 28], [20, 33], [14, 33]], 1); sh.rect(1, 84, 32, 12, 2); sh.rect(0, 82, 34, 3, 3);   // a spout over a basin
      render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: St, b: 3, mode: 'box' }, 3: { R: St, b: 5, mode: 'box' } });
      stamp(img, ['.mm..mm.', 'mMMmmMMm', 'mkMmmMkm', '.mMMMMm.', '..mkkm..'], { m: St[3], M: St[5], k: St[0] }, 13, 19); ol(img, OL);
      stream(img, 16, 33, 82); for (let x = 2; x < 32; x++) img.px(x, 82, GL[x % 5 === 2 ? 4 : 3]); for (const [x, y] of [[13, 79], [14, 78], [21, 78], [22, 79]]) img.px(x, y, GL[4]); return img; },
    () => { const img = new Img(40, 40);   // a culvert: a round-headed drain with a grate, black water within
      archWindow(img, 20, 34, 26, 26, 0.5, St, 3, (x, y, d) => ((x - 7) % 4 === 0 && d > 0.5 ? I[x % 8 === 3 ? 3 : 2] : y > 28 ? W[2] : W[0]), { t: 5, vous: true });
      for (let x = 7; x < 33; x++) img.px(x, 28, I[3]); for (let x = 8; x < 32; x++) for (let y = 35; y < 40; y++) img.px(x, y, y === 35 ? GL[3] : W[1]); return img; },
    () => { const img = new Img(36, 60), sh = new Shape(36, 60); sh.rect(2, 0, 10, 40, 1); sh.rect(2, 34, 30, 10, 1); sh.rect(0, 2, 14, 3, 2); sh.rect(0, 30, 14, 3, 2); sh.rect(26, 32, 3, 14, 2);   // a great pipe out of the wall
      render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' } }); for (let y = 36; y < 43; y++) img.px(31, y, W[0]); ol(img, OL); stream(img, 30, 44, 60, 2); return img; },
    () => { const img = new Img(26, 32), sh = new Shape(26, 32); sh.rect(5, 6, 16, 22, 1); sh.rect(3, 26, 20, 6, 2); sh.poly([[5, 6], [9, 2], [14, 5], [18, 1], [21, 6]], 1);   // a broken column, gone to moss
      render(img, sh, { 1: { R: St, b: 3, mode: 'cyl' }, 2: { R: St, b: 3, mode: 'box' } }); for (const [x, y, w] of [[4, 25, 8], [6, 5, 5], [15, 4, 6], [14, 14, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, y, Gr[4]); img.px(x + i + (i % 2), y + 1, Gr[2]); } ol(img, OL); return img; },
    () => { const img = new Img(52, 22), sh = new Shape(52, 22); sh.rect(0, 2, 52, 10, 1); sh.rect(4, 12, 5, 10, 2); sh.rect(43, 12, 5, 10, 2);   // a channel trough on piers, running
      render(img, sh, { 1: { R: St, b: 4, mode: 'box' }, 2: { R: St, b: 3, mode: 'box' } }); for (let x = 2; x < 50; x++) { img.px(x, 3, GL[(x >> 2) % 3 === 0 ? 4 : 3]); img.px(x, 4, W[3]); } for (let x = 0; x < 52; x += 9) img.px(x + 3, 6, Gr[3]); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(24, 46); for (const [x, len, s] of [[3, 30, 0], [8, 44, 1], [13, 24, 0], [19, 38, 1]]) for (let y = 0; y < len; y++) { const xx = x + Math.round(Math.sin(y / 7 + s) * 1.2); img.px(xx, y, Gr[y % 6 < 3 ? 3 : 2]); img.px(xx + 1, y, Gr[1]); if (y === len - 1) { img.px(xx, y + 2, GL[4]); } } return img; },
    () => { const img = new Img(12, 50); chainV(img, 6, 0, 40); const sh = new Shape(12, 50); sh.ring(6, 44, 2, 4.5, 1, -Math.PI * 0.2, Math.PI * 1.2); render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); for (let y = 6; y < 40; y += 7) img.px(5, y, HP.rust[1]); return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: St[0], lit: Gr[5] };
};

// a skull seen from the front, lit from the upper right; s = 0 small (7 x 7), 1 large (9 x 9)
const SKULL = [['.xxxxx.', 'xxxxxXX', 'xkkxkkX', 'xkkxkkX', '.xxkxX.', '.xxxxx.', '..x.x..'], ['..xxxxx..', '.xxxxxxX.', 'xxxxxxxXX', 'xkkkxkkkX', 'xkkkxkkkX', '.xxxkxxX.', '..xxxxX..', '..xxxxx..', '..x.x.x..']];
function skull(img, x, y, R, b, s = 0, eye = null) { const g = SKULL[s]; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const c = ch === 'k' ? (eye || E.deep[0]) : idx(R, b + (ch === 'X' ? 1 : i === 0 || j === g.length - 1 ? -1 : 0)); img.px(x + i, y + j, c); } }); }
// a long bone lying along x
function boneH(img, x, y, len, R, b) { for (let i = 0; i < len; i++) { img.px(x + i, y, idx(R, b + 1)); img.px(x + i, y + 1, idx(R, b)); } for (const ex of [x - 1, x + len]) { img.px(ex, y - 1, idx(R, b + 1)); img.px(ex, y, idx(R, b + 1)); img.px(ex, y + 1, idx(R, b)); img.px(ex, y + 2, idx(R, b - 1)); } }
// a heater shield: field, a charge, a lit rim
function shield(img, x, y, w, h, field, charge, rim) { for (let j = 0; j < h; j++) { const k = j / h, hw = k < 0.55 ? w / 2 : (w / 2) * Math.sqrt(Math.max(0, 1 - ((k - 0.55) / 0.45) ** 2)); for (let i = Math.round(-hw); i < Math.round(hw); i++) { const edge = i === Math.round(-hw) || i === Math.round(hw) - 1 || j === 0; img.px(x + w / 2 + i, y + j, edge ? idx(rim, i > 0 || j === 0 ? 4 : 2) : charge && charge(i, j) ? charge(i, j) : idx(field, 2 + (i > hw * 0.3 ? 1 : i < -hw * 0.5 ? -1 : 0))); } } }

// ================================================================ The Ossuary Catacombs
TH.ossuary = () => {
  const B = Z.bone, Dt = Z.dirt, D = E.deep, OL = D[0];
  const fill = paint(weather(coursedP(new Tex(64, 64), 16, 18, 34, 91), 92, 0.3), Dt, { base: 2, joint: 1, top: 1, vary: vary3(93, 0.15, 0.8) });
  // back: the charnel wall: a course of skulls, two courses of femur heads, in the dark of the vault
  const back = new Img(128, 128).clear(D[0]);
  for (let y0 = 0; y0 < 128; y0 += 32) { for (let k = 0; k < 13; k++) skull(back, k * 10 + (y0 % 64 ? 5 : 0) - 1, y0 + 2, D, 2, 0, D[0]);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 21; k++) { const cx = k * 6 + (r ? 3 : 0) + 2, cy = y0 + 13 + r * 6; for (const [i, j, t] of [[0, 0, 3], [1, 0, 4], [2, 0, 3], [-1, 1, 2], [0, 1, 3], [1, 1, 3], [2, 1, 4], [3, 1, 3], [-1, 2, 2], [0, 2, 2], [1, 2, 3], [2, 2, 3], [3, 2, 2], [0, 3, 1], [1, 3, 2], [2, 3, 2]]) wpx(back, cx + i, cy + j, D[Math.max(1, t - 1)]); }
    for (let x = 0; x < 128; x++) { back.px(x, y0 + 26, D[1]); back.px(x, y0 + 27, D[2]); back.px(x, y0 + 28, D[2]); back.px(x, y0 + 29, D[1]); } }
  for (let x = 0; x < 128; x += 2) for (const y of [27, 91]) back.px(x, y, B[0]);
  const lip = [B[3], B[2], B[2], B[1], Dt[3], Dt[1]];
  const edges = edgeSet({ lip, S: [Dt[0], Dt[1]], W: [Dt[0], Dt[1]], E: [Dt[4], Dt[3]],
    decoN: (im) => { for (const x of [0, 15]) { im.px(x, 1, B[1]); im.px(x, 2, B[1]); } im.px(15, 0, B[2]); im.px(0, 0, B[2]); for (const x of [7, 8]) { im.px(x, 3, B[0]); im.px(x, 4, B[0]); } } });
  const ledges = ledgeSet({ rows: [B[3], B[2], B[1], B[1], B[0]], mark: (x, y, c) => (y === 2 && (x === 7 || x === 8) ? B[0] : null), bracket: (img, x, d) => { skull(img, x - 3, 5, B, 1, 0); } });
  const stairs = stairSet({ tread: [B[2], B[1], Dt[2]], body: (x, y, k, i, ly) => idx(Dt, ly === 3 ? 3 : 2), joint: Dt[1] });
  const doors = doorSet({ R: Dt, b: 3, rb: 3, tb: 0, deco: (im, east, X, ly) => { skull(im, X(east ? 10 : 2), ly - 14, B, 1, 1); for (let k = 0; k < 4; k++) { const a = (k + 0.5) / 4 * Math.PI / 2, x = Math.round(Math.cos(a) * 18) - 1, y = Math.round(ly - Math.sin(a) * 18) - 1; skull(im, X(x) - (east ? 6 : 0), y - 2, B, 1, 0); } } });
  const cols = colSet({ R: Dt, b: 2, w: 14, kind: 'square', shaftDeco: (im, y0, y1, x0, w) => { skull(im, x0 + 3, y0 + 4, B, 1, 0); for (let i = 0; i < w; i++) { im.px(x0 + i, y0, B[0]); } } });
  const crack = crackTile({ face: (x, y) => idx(Dt, y > 9 ? 2 : 3), joint: Dt[1], crack: Dt[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [B[2], B[1], Dt[2], Dt[0]] });
  const feats = [
    () => { const img = new Img(44, 64);  // a niche stacked with skulls
      archWindow(img, 22, 54, 30, 42, 0.5, Dt, 3, (x, y, d) => D[0], { t: 5, vous: true });
      for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - (r === 3 ? 1 : 0); k++) skull(img, 9 + k * 7 + (r % 2) * 3, 46 - r * 8, B, r === 0 ? 1 : 2, 0); for (let x = 0; x < 44; x++) for (let y = 55; y < 64; y++) img.px(x, y, idx(Dt, y === 55 ? 4 : y === 63 ? 1 : x > 38 ? 3 : 2)); return img; },
    () => { const img = new Img(36, 30); for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) skull(img, 2 + k * 8 + r * 4, 23 - r * 7, B, 1 + (r > 1 ? 1 : 0), 0); ol(img, OL); return img; },
    () => { const img = new Img(52, 28), sh = new Shape(52, 28); sh.rect(2, 8, 48, 20, 1); sh.poly([[0, 8], [3, 3], [49, 3], [52, 8]], 2);   // a sarcophagus
      render(img, sh, { 1: { R: E.stone, b: 3, mode: 'box' }, 2: { R: E.stone, b: 4, mode: 'box' } }); for (let x = 6; x < 46; x += 10) for (let y = 12; y < 25; y++) img.px(x, y, E.stone[2]); skull(img, 22, 13, B, 1, 1); ol(img, OL); return img; },
    () => { const img = new Img(20, 56); for (let k = 0; k < 6; k++) boneH(img, 4 + (k % 2), 52 - k * 7, 11, B, 1);   // a candlestand of bones and a skull
      for (let y = 10; y < 52; y++) { img.px(9, y, B[1]); img.px(10, y, B[2]); } skull(img, 6, 8, B, 2, 1); ol(img, OL); candle(img, 9, 8, 5); return { img, light: [0, -50] }; },
    () => { const img = new Img(22, 52), sh = new Shape(22, 52); sh.poly([[6, 0], [16, 0], [21, 12], [17, 52], [5, 52], [1, 12]], 1);   // a coffin set on end
      render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' } }); for (let y = 4; y < 50; y++) { img.px(10, y, E.wood[1]); img.px(11, y, E.wood[3]); } for (let x = 6; x < 16; x++) img.px(x, 16, E.wood[1]); ol(img, OL); return img; },
    () => { const img = new Img(46, 18); for (const [x, y, l] of [[3, 15, 16], [22, 14, 18], [10, 11, 14], [28, 10, 12], [16, 7, 13]]) boneH(img, x, y, l, B, 1); skull(img, 4, 7, B, 2, 0); skull(img, 34, 9, B, 1, 0); skull(img, 19, 1, B, 2, 0); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(44, 40); for (const s of [-1, 1]) chainS(img, 22, 0, 22 + s * 16, 22, E.iron); chainV(img, 22, 0, 12); for (let k = 0; k < 5; k++) skull(img, 2 + k * 8, 22, B, 1 + (k % 2), 0); boneH(img, 3, 30, 38, B, 1);   // the bone corona
      for (const x of [7, 22, 37]) candle(img, x, 22, 4); return { img, light: [0, 20] }; },
    () => { const img = new Img(14, 44); chainV(img, 7, 0, 28); skull(img, 2, 30, B, 2, 1, E.flame[2]); return { img, light: [0, 34] }; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: D[0], lit: B[3] };
};

// ================================================================ The Armoury
TH.armoury = () => {
  const Wd = E.wood, I = E.iron, St = E.stone, S = HP.steel, CP = E.carpet, G = E.gold, OL = St[0];
  // fill: oak boards bound with black iron straps and rivets
  const ft = courses(new Tex(64, 64), Array.from({ length: 8 }, (_, r) => [8, r % 2 ? [24, 40] : [40, 24], r * 13]));
  const fill = paint(ft, Wd, { base: 3, joint: 1, top: 1, vary: vary3(101, 0.25, 0.8) });
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const lx = x % 32; if (lx >= 12 && lx < 17) fill.px(x, y, I[lx === 12 ? 1 : lx === 16 ? 4 : lx === 15 ? 3 : 2]); if (lx >= 13 && lx < 16 && y % 16 === 5) { fill.px(x, y, I[lx === 15 ? 5 : 4]); } }
  const bt = weather(coursedV(new Tex(128, 128), H128, 18, 34, 102), 103, 0.2); const back = paint(bt, St, { base: 1, joint: 0, top: 0, vary: vary3(104, 0.1, 0.88) });
  // racks of pegs along the wall where weapons hang between bouts
  for (let x = 0; x < 128; x++) for (const [j, t] of [[0, 3], [1, 2], [2, 1]]) back.px(x, 70 + j, Wd[t]); for (let x = 6; x < 128; x += 16) { back.px(x, 68, Wd[3]); back.px(x, 69, Wd[2]); back.px(x + 1, 68, Wd[2]); }
  const lip = [I[5], I[4], I[3], I[1], Wd[4], Wd[2]];
  const edges = edgeSet({ lip, S: [I[0], I[1]], W: [I[0], Wd[1]], E: [I[4], I[3]], decoN: (im) => { for (const x of [3, 11]) { im.px(x, 1, I[5]); im.px(x + 1, 1, I[4]); im.px(x, 2, I[2]); im.px(x + 1, 2, I[1]); } }, decoE: (im) => { for (let y = 4; y < 16; y += 6) { im.px(13, y, I[5]); im.px(13, y + 1, I[2]); } } });
  const ledges = ledgeSet({ rows: [Wd[5], Wd[4], Wd[3], I[3], I[1]], mark: (x, y, c) => (y >= 3 && x % 8 === 4 ? I[4] : null), bracket: ironL(I) });
  const stairs = stairSet({ tread: [I[5], I[3], Wd[3]], body: (x, y, k, i, ly) => (ly % 8 === 7 ? Wd[1] : idx(Wd, 3)), joint: I[1] });
  const doors = doorSet({ R: St, b: 4, rb: 4, tb: 1, lintelR: Wd, lb: 3, deco: (im, east, X, ly) => { shield(im, X(east ? 9 : 1), ly - 17, 8, 10, CP, (i, j) => (Math.abs(i) < 1 && j > 1 ? G[3] : j === 4 && Math.abs(i) < 3 ? G[3] : 0), G); } });
  const cols = colSet({ R: Wd, b: 2, w: 12, kind: 'post', top: (im, shaft) => { shaft(im, 4, 16); for (let x = 4; x < 28; x++) for (let j = 0; j < 4; j++) im.px(x, j, idx(Wd, j === 0 ? 4 : j === 3 ? 1 : 3)); for (const s of [-1, 1]) for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) im.px(16 + s * (6 + 8 - j) + i - 1, 4 + j, idx(Wd, i === 1 ? 3 : 1)); }, shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if (y % 16 === 10 || y % 16 === 11) for (let i = -1; i <= w; i++) im.px(x0 + i, y, I[y % 16 === 10 ? 4 : 1]); } });
  const crack = crackTile({ face: (x, y) => (y % 8 === 7 ? Wd[1] : idx(Wd, 3)), joint: Wd[1], crack: Wd[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'plank', c: [Wd[4], Wd[3], Wd[2], Wd[0]], nail: I[4] });
  const sword = (img, x, y, len) => { for (let j = 0; j < len; j++) { img.px(x, y + j, S[2]); img.px(x + 1, y + j, S[j < len - 1 ? 3 : 2]); } for (let i = -3; i <= 4; i++) img.px(x + i, y + len, I[i > 1 ? 4 : 3]); for (let j = 1; j < 6; j++) { img.px(x, y + len + j, HP.leather[2]); img.px(x + 1, y + len + j, HP.leather[3]); } img.px(x, y + len + 6, G[3]); img.px(x + 1, y + len + 6, G[4]); };
  const spear = (img, x, y, len, axe) => { for (let j = 8; j < len; j++) { img.px(x, y + j, Wd[3]); img.px(x + 1, y + j, Wd[4]); } stamp(img, ['.x.', '.xX', 'xxX', 'xxX', 'xXX', '.x.', '.k.', '.k.'], { x: S[2], X: S[3], k: I[2] }, x - 1, y); if (axe) stamp(img, ['xx...', 'xXXk.', 'xXXXk', 'xXXk.', 'xx...'], { x: S[2], X: S[3], k: I[2] }, x + 2, y + 10); };
  const feats = [
    () => { const img = new Img(50, 70), sh = new Shape(50, 70); sh.rect(1, 6, 4, 64, 1); sh.rect(45, 6, 4, 64, 1); sh.rect(0, 10, 50, 3, 2); sh.rect(0, 60, 50, 4, 2);   // a rack of swords and spears
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } }); for (const x of [9, 17, 31, 39]) sword(img, x, 14 + (x % 3), 38); spear(img, 24, 0, 60, false); spear(img, 12, 2, 58, true); ol(img, OL); return img; },
    () => { const img = new Img(28, 62), sh = new Shape(28, 62);   // a suit of plate on its stand
      sh.rect(13, 50, 2, 10, 1); sh.rect(7, 59, 14, 3, 1);
      sh.ell(14, 7, 5, 6, 2); sh.poly([[8, 15], [20, 15], [22, 30], [19, 34], [9, 34], [6, 30]], 3); sh.ell(6, 17, 5, 4, 4); sh.ell(22, 17, 5, 4, 4); sh.rect(3, 19, 4, 16, 5); sh.rect(21, 19, 4, 16, 5);
      sh.poly([[9, 34], [19, 34], [20, 40], [8, 40]], 6); sh.rect(9, 40, 4, 12, 5); sh.rect(15, 40, 4, 12, 5);
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: S, b: 1, mode: 'ball' }, 3: { R: S, b: 1, mode: 'cyl' }, 4: { R: S, b: 2, mode: 'ball' }, 5: { R: S, b: 1, mode: 'cyl' }, 6: { R: S, b: 1, mode: 'cylH' } });
      for (let x = 10; x < 18; x++) img.px(x, 7, I[0]); img.px(14, 9, I[0]); for (let y = 16; y < 33; y++) img.px(14, y, S[3]); for (const y of [35, 37]) for (let x = 9; x < 20; x++) img.px(x, y, S[0]);
      for (let j = 0; j < 4; j++) { img.px(14, j - 1 + 1, CP[3]); } ol(img, OL); return img; },
    () => { const img = new Img(48, 52), sh = new Shape(48, 52); sh.rect(0, 0, 48, 40, 1); sh.rect(4, 40, 4, 12, 2); sh.rect(40, 40, 4, 12, 2);   // a board of the company's shields
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } }); for (let y = 6; y < 40; y += 8) for (let x = 1; x < 47; x++) img.px(x, y, Wd[1]);
      shield(img, 2, 4, 14, 18, CP, (i, j) => (Math.abs(i) < 2 || (j > 5 && j < 9) ? G[3] : 0), G); shield(img, 17, 8, 14, 18, E.sky, (i, j) => ((i + j) % 6 < 3 && j > 2 ? E.sky[5] : 0), I); shield(img, 32, 4, 14, 18, E.grass, (i, j) => { const gx = i + 4, gy = j - 4; return gx >= 0 && gx < 9 && gy >= 0 && gy < 10 && BELLG[gy][gx] !== '.' ? G[3] : 0; }, G);
      ol(img, OL); return img; },
    () => { const img = new Img(24, 60), sh = new Shape(24, 60); barrelUp(sh, 4, 36, 16, 24, 1, 2); render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' } });   // spears in a barrel
      for (const [x, y] of [[6, 2], [11, 0], [16, 4]]) spear(img, x, y, 38); for (let x = 4; x < 20; x++) img.px(x, 36, Wd[1]); ol(img, OL); return img; },
    () => { const img = new Img(34, 34), sh = new Shape(34, 34); sh.rect(4, 22, 26, 3, 1); sh.rect(5, 25, 3, 9, 1); sh.rect(26, 25, 3, 9, 1); sh.ell(17, 13, 11, 11, 2); sh.rect(28, 12, 5, 2, 3); sh.rect(31, 7, 2, 7, 3);   // a grindstone
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: St, b: 4, mode: 'ball' }, 3: { R: I, b: 3, mode: 'box' } }); for (let y = 2; y < 24; y++) for (let x = 6; x < 28; x++) if (img.get(x, y) >>> 24 && (Math.hypot(x + 0.5 - 17, y + 0.5 - 13) | 0) % 4 === 0) img.px(x, y, dn(img.get(x, y))); ol(img, OL); return img; },
    () => { const img = new Img(22, 54), sh = new Shape(22, 54), Rg = Z.ragB; sh.rect(9, 4, 5, 46, 1); sh.rect(3, 48, 16, 6, 2); sh.poly([[5, 10], [17, 10], [18, 32], [4, 32]], 3); sh.rect(2, 14, 18, 3, 1);   // a pell, the straw man men cut at
      render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Rg, b: 2, mode: 'cyl' } }); for (const y of [19, 25, 30]) for (let x = 5; x < 18; x++) img.px(x, y, Rg[1]); for (const [x, y] of [[8, 22], [9, 23], [13, 27], [14, 26]]) img.px(x, y, Rg[0]); ol(img, OL); return img; },
  ];
  const hangs = [() => chandelier({ w: 36, n: 4 }), () => { const img = new Img(26, 52); chainV(img, 6, 0, 20); chainV(img, 19, 0, 26); const sh = new Shape(26, 52); sh.rect(5, 20, 2, 20, 1); sh.ell(6, 42, 4, 4, 2); sh.ell(19, 32, 3.5, 3.5, 2); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'ball' } }); for (const [x, y] of [[1, 42], [10, 42], [6, 37], [6, 47], [15, 32], [23, 32], [19, 28], [19, 36]]) img.px(x, y, I[4]); return img; }];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: St[0], lit: I[5] };
};

// ================================================================ The Thorn Conservatory
TH.conservatory = () => {
  const Ea = E.earth, Gr = E.grass, Lf = E.leaf, Bk = E.bark, I = E.iron, GL = E.glass, S = E.sky, OL = Lf[0];
  // fill: dark loam in clods, roots and a few stones in it
  const ft = cells(new Tex(64, 64), 8, 10, { seed: 111, gap: 0.7, k: 0.9 }); const fill = paint(ft, Ea, { base: 3, joint: 2, top: 1, vary: vary3(112, 0.3, 0.8) });
  for (const [x0, y0, pts] of [[4, 10, [[0, 0], [4, 2], [7, 2], [11, 5], [13, 9]]], [30, 40, [[0, 0], [3, 3], [3, 6], [6, 9], [10, 10], [14, 14]]], [46, 4, [[0, 0], [-3, 4], [-4, 8]]]]) for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ax + ((bx - ax) * s) / n), y = Math.round(y0 + ay + ((by - ay) * s) / n); wpx(fill, x, y, Bk[3]); wpx(fill, x + 1, y, Bk[2]); } }
  for (const [x, y, k] of [[20, 22, 1], [52, 50, 3], [12, 52, 3]]) { stamp(fill, k === 1 ? ['.ll.', 'lmmd', 'mmdd', '.dd.'] : ['.ll', 'lmd', 'mdd'], { l: E.stone[4], m: E.stone[3], d: E.stone[2] }, x, y); }
  // back: the glasshouse wall: an iron frame, panes of night beyond, the moon caught in the glass
  const back = new Img(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const lx = x % 32, ly = y % 42.666 | 0; const yy = y % 64;
    let c = S[1 + (y > 64 ? 1 : 0) + (y > 110 ? 0 : 0)]; if ((x + 128 - y) % 64 < 3 && lx > 3 && yy > 3) c = S[3]; else if ((x + 128 - y) % 64 < 6 && (x + 128 - y) % 64 >= 3 && lx > 3 && yy > 3) c = S[2];
    if (lx < 3) c = I[lx === 2 ? 3 : lx === 1 ? 2 : 1]; if (yy < 2) c = I[yy === 0 ? 3 : 1]; if (lx === 16 && yy > 1) c = I[2];
    back.px(x, y, c); }
  for (const [x, y] of [[8, 9], [40, 22], [77, 14], [102, 41], [20, 80], [55, 99], [90, 70], [118, 108]]) { back.px(x, y, S[5]); back.px(x + 1, y, S[4]); }
  // leaves pressed against the glass at the foot of the tile
  for (let x = 0; x < 128; x++) { const h = 10 + Math.round(6 * Math.sin(x / 7) + 4 * Math.sin(x / 3.1)); for (let j = 0; j < h; j++) { const y = 127 - j; if ((x + j) % 9 < 2 && j > h - 3) continue; back.px(x, y, Lf[j > h - 3 ? 2 : (x + (j >> 2)) % 5 === 0 ? 0 : 1]); } }
  const lip = [Gr[5], Gr[4], Gr[4], Gr[3], Ea[4], Ea[2]];
  const edges = edgeSet({ lip, S: [Ea[0], Ea[1]], W: [Ea[0], Ea[2]], E: [Ea[5], Ea[4]], decoN: (im) => { for (const [x, len] of [[2, 4], [3, 6], [9, 3], [13, 5], [14, 3]]) for (let j = 0; j < len; j++) im.px(x + (j > 2 ? 1 : 0), 4 + j, j === len - 1 ? Lf[2] : Gr[3]); im.px(6, 0, Gr[4]); im.px(7, 0, Gr[4]); im.px(11, 1, Gr[5]); },
    decoS: (im) => { for (const [x, len] of [[4, 3], [11, 5]]) for (let j = 0; j < len; j++) im.px(x, 15 - len + j + 1 > 15 ? 15 : 15 - j, Bk[2]); } });
  const ledges = ledgeSet({ rows: [I[4], I[3], I[2], I[1]], mark: (x, y, c) => (y === 2 && x % 4 === 1 ? 0 : null), bracket: ironL(I), mid: (img) => { for (const x of [3, 11]) { img.px(x, 4, Gr[3]); img.px(x + 1, 4, Gr[4]); img.px(x, 5, Lf[2]); img.px(x + 1, 6, Gr[3]); } } });
  const stairs = stairSet({ tread: [Gr[5], Gr[3], Ea[3]], body: (x, y, k, i, ly) => idx(Ea, (x * 3 + y * 5) % 17 < 3 ? 2 : 3), joint: Ea[1] });
  const doors = doorSet({ R: I, b: 3, rb: 3, tb: 1, tympR: S, ring: 4, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly), a = Math.atan2(ly - y, x + 0.5); if (d < r0 && (Math.floor(a * 6) !== Math.floor(Math.atan2(ly - y, x + 1.5) * 6))) im.px(X(x), y, I[2]); } for (const [x, y] of [[2, ly - 2], [3, ly - 3], [5, ly - 2]]) im.px(X(x), y, Gr[3]); } });
  const cols = colSet({ R: I, b: 2, w: 8, top: (im, shaft) => { shaft(im, 6, 16); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { im.px(16 + s * (3 + k), 6 - Math.round(k * 0.8), I[3]); im.px(16 + s * (3 + k), 7 - Math.round(k * 0.8), I[1]); } for (const [x, y] of [[9, 2], [10, 1], [22, 1], [23, 2], [15, 3], [16, 2]]) im.px(x, y, Gr[3]); }, base: (im, shaft, mould) => { shaft(im, 0, 10); mould(im, 10, 14, 3, 0); mould(im, 13, 18, 3, 1); } });
  const crack = crackTile({ face: (x, y) => idx(Ea, y > 9 ? 3 : 4), joint: Ea[1], crack: Ea[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [Gr[4], Gr[3], Ea[3], Ea[1]] });
  const leafy = (img, pts, R0 = Gr, R1 = Lf) => { for (const [x, y, s] of pts) stamp(img, s ? ['.GG', 'gGg', 'kg.'] : ['GG.', 'gGg', '.gk'], { G: R0[4], g: R0[3], k: R1[2] }, x - 1, y - 1); };
  const feats = [
    () => { const img = new Img(48, 42), sh = new Shape(48, 42);   // a briar: thorned canes arched over, three roses
      for (const [x0, x1, top] of [[6, 30, 4], [14, 44, 9], [2, 22, 16], [24, 46, 18], [10, 38, 0]]) { const n = 30; for (let k = 0; k <= n; k++) { const t = k / n, x = lerp(x0, x1, t), y = 42 - Math.sin(t * Math.PI) * (42 - top) - (1 - t) * 2; sh.set(x, y, 1); sh.set(x, y + 1, 1); if (k % 5 === 2) sh.set(x + 1, y - 1, 2); } }
      render(img, sh, { 1: { R: Bk, b: 3, mode: 'box', hi: 1 }, 2: { R: Bk, b: 4, mode: 'flat' } }); leafy(img, [[8, 14, 0], [18, 8, 1], [30, 12, 0], [38, 20, 1], [12, 24, 1], [27, 26, 0], [42, 30, 0], [5, 32, 1], [20, 3, 0]]);
      for (const [x, y] of [[16, 6], [33, 16], [9, 27]]) stamp(img, ['.rR.', 'rRRr', 'drRd', '.dd.'], { r: E.blood[2], R: E.blood[3], d: E.blood[1] }, x - 2, y - 2); ol(img, OL); return img; },
    () => { const img = new Img(40, 62), sh = new Shape(40, 62); sh.poly([[12, 44], [28, 44], [26, 62], [14, 62]], 1); sh.rect(11, 42, 18, 3, 2);   // a palm in an urn
      render(img, sh, { 1: { R: E.hall, b: 4, mode: 'cyl' }, 2: { R: E.hall, b: 5, mode: 'box' } });
      for (let y = 18; y < 42; y++) { img.px(19, y, Bk[3]); img.px(20, y, Bk[4]); if (y % 4 === 0) img.px(19, y, Bk[1]); }
      for (const [ex, ey] of [[0, 30], [3, 14], [12, 4], [26, 3], [36, 12], [39, 28], [8, 22], [32, 21]]) { const n = 22; for (let k = 0; k <= n; k++) { const t = k / n, x = lerp(20, ex, t), y = lerp(18, ey, t) - Math.sin(t * Math.PI) * 5 + t * t * 6; img.px(Math.round(x), Math.round(y), Gr[ex > 20 ? 4 : 3]); if (k > 3 && k % 2 === 0) { img.px(Math.round(x), Math.round(y) + 1, Gr[2]); img.px(Math.round(x) + (ex > 20 ? 1 : -1), Math.round(y) + 2, Lf[3]); } } }
      ol(img, OL); return img; },
    () => { const img = new Img(60, 110), sh = new Shape(60, 110);   // a thorn tree, its crown pushed against the glass
      const limbs = [[5, 3, [30, 110], [31, 90], [28, 70], [30, 50]], [3, 1.4, [30, 55], [18, 40], [8, 32], [4, 20]], [3, 1.4, [29, 60], [42, 46], [52, 38], [56, 24]], [2.4, 1, [30, 50], [32, 34], [28, 20], [31, 8]], [1.6, 1, [18, 40], [14, 26]], [1.6, 1, [42, 46], [46, 34]]];
      for (const [w0, w1, ...pts] of limbs) for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], n = Math.ceil(Math.hypot(bx - ax, by - ay)) * 2; for (let s = 0; s <= n; s++) { const t = s / n, w = lerp(w0, w1, (i - 1 + t) / (pts.length - 1)); sh.line(lerp(ax, bx, t), lerp(ay, by, t), lerp(ax, bx, t), lerp(ay, by, t), 1, Math.max(1, Math.round(w))); } }
      render(img, sh, { 1: { R: Bk, b: 2, mode: 'cyl' } });
      for (let k = 0; k < 26; k++) { const x = 6 + ((k * 37) % 50), y = 6 + ((k * 23) % 50); if (sh.get(x, y + 3) || sh.get(x + 2, y + 4) || k % 3 === 0) leafy(img, [[x, y, k % 2]]); }
      for (const [x, y] of [[20, 44], [40, 50], [31, 30], [14, 30], [48, 33], [33, 80], [27, 92]]) { img.px(x, y, Bk[4]); img.px(x + 1, y - 1, Bk[3]); } ol(img, OL); return img; },
    () => { const img = new Img(44, 26), sh = new Shape(44, 26); sh.rect(0, 12, 44, 14, 1); sh.rect(0, 10, 44, 3, 2);   // a bed of seedlings
      render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' }, 2: { R: E.wood, b: 3, mode: 'box' } }); for (let x = 1; x < 43; x++) img.px(x, 10, Ea[3]);
      for (let x = 4; x < 42; x += 6) stamp(img, ['g.G', 'gGG', '.k.', '.k.'], { g: Gr[3], G: Gr[4], k: Gr[2] }, x - 1, 6 - (x % 4)); for (let y = 14; y < 25; y += 5) for (let x = 1; x < 43; x++) img.px(x, y, E.wood[1]); ol(img, OL); return img; },
    () => { const img = new Img(40, 90), sh = new Shape(40, 90);   // a trellis arch, a vine up it
      for (let y = 0; y < 90; y++) for (let x = 0; x < 40; x++) { const d = archD(x, y, 20, 90, 34, 80, 0.5); if (d > 0 && d < 3) sh.set(x, y, 1); else if (d <= 0 && d > -1 && false) sh.set(x, y, 1); }
      render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 1 } }); for (let k = 0; k < 80; k++) { const t = k / 80, a = Math.PI * (1 - t), x = 20 + Math.cos(a) * 17, y = 90 - 63 - Math.sin(a) * 17 + (t < 0.2 ? (0.2 - t) * 300 : 0); if (k % 4 === 0) leafy(img, [[Math.round(x) + (k % 8 ? 1 : -1), Math.round(Math.min(88, y + (k % 3)))  , k % 2]]); }
      for (let y = 30; y < 90; y += 7) { leafy(img, [[3 + (y % 3), y, 0], [36 - (y % 2), y + 3, 1]]); } ol(img, OL); return img; },
    () => { const img = new Img(34, 48), sh = new Shape(34, 48);   // a snapper: a pitcher of a plant on its stalk, teeth along the lip
      sh.rect(15, 26, 3, 22, 1); sh.ell(17, 17, 11, 11, 2); sh.poly([[6, 14], [28, 14], [24, 22], [10, 22]], 3); sh.ell(8, 40, 7, 3, 4); sh.ell(26, 38, 7, 3, 4);
      render(img, sh, { 1: { R: Gr, b: 2, mode: 'cyl' }, 2: { R: E.glassR, b: 1, mode: 'ball' }, 3: { R: E.blood, b: 0, mode: 'flat' }, 4: { R: Gr, b: 3, mode: 'ball' } });
      for (let x = 7; x < 28; x += 3) { img.px(x, 14, Z.bone[3]); img.px(x + 1, 15, Z.bone[2]); img.px(x + 1, 21, Z.bone[2]); } for (const [x, y] of [[12, 9], [21, 8], [25, 12]]) { img.px(x, y, E.glassG[3]); img.px(x + 1, y, E.glassG[2]); } ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(28, 50); for (const s of [-1, 1]) chainS(img, 14, 0, 14 + s * 9, 22, I); const sh = new Shape(28, 50); sh.ell(14, 26, 10, 6, 1); render(img, sh, { 1: { R: E.wood, b: 2, mode: 'cylH' } });
      for (const [x, len] of [[6, 18], [11, 24], [18, 14], [22, 20]]) for (let y = 26; y < 26 + len; y++) { img.px(x + ((y >> 2) % 2), y, Gr[3]); if (y % 4 === 1) { img.px(x + 1 + ((y >> 2) % 2), y, Gr[4]); img.px(x - 1 + ((y >> 2) % 2), y + 1, Lf[3]); } } leafy(img, [[6, 20, 0], [13, 18, 1], [21, 20, 0]]); return img; },
    () => { const img = new Img(22, 60); for (const [x, len, s] of [[4, 44, 0], [11, 58, 1], [17, 34, 0]]) for (let y = 0; y < len; y++) { const xx = x + Math.round(Math.sin(y / 8 + s * 2) * 1.5); img.px(xx, y, Bk[2]); if (y % 7 === 3) leafy(img, [[xx + (s ? 1 : -1), y, s]]); } return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: S[1], lit: Gr[5] };
};

// ================================================================ The Menagerie
TH.menagerie = () => {
  const St = E.stone, Ea = E.earth, G = E.gold, I = E.iron, Wd = E.wood, OL = St[0];
  const fill = paint(weather(cells(new Tex(64, 64), 4, 6, { seed: 121, k: 0.75 }), 122, 0.35), St, { base: 3, joint: 1, top: 1, east: 1, vary: vary3(123, 0.2, 0.82) });
  const bt = weather(cells(new Tex(128, 128), 7, 10, { seed: 124, k: 0.75 }), 125, 0.25); const back = paint(bt, St, { base: 1, joint: 0, top: 0, vary: vary3(126, 0.2, 0.85) });
  // a tether ring leaded into the wall, and the earth heaped against its foot
  { const sh = new Shape(128, 128); sh.ring(40, 60, 3, 5.5, 1); sh.rect(38, 52, 5, 3, 2); render(back, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 1, mode: 'box' } }); }
  const lip = [Ea[5], Ea[4], Ea[4], Ea[3], St[2], St[1]];
  const straw = ['..ab.', 'ab...', '...ab'];
  const edges = edgeSet({ lip, S: [St[0], St[1]], W: [St[0], St[2]], E: [St[5], St[4]], decoN: (im) => { stamp(im, ['.ab...', 'a..ba.', '...cb'], { a: G[2], b: G[3], c: G[1] }, 1, 0); stamp(im, ['ba..', '..ab'], { a: G[2], b: G[3] }, 10, 1); } });
  const ledges = ledgeSet({ rows: [Wd[4], Wd[3], Wd[3], Wd[2], Wd[0]], mark: (x, y, c) => ((x + y * 3) % 11 === 0 && y > 0 ? Wd[1] : y === 0 && (x === 6 || x === 7) ? G[3] : null), bracket: strut(Wd, 2) });
  const stairs = stairSet({ tread: [Ea[5], Ea[4], St[2]], body: (x, y, k, i, ly) => idx(St, ly === 3 ? 4 : 3), joint: St[1] });
  const doors = doorSet({ R: St, b: 4, rb: 3, tb: 0, lintelR: Wd, lb: 3, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0 - 1 && x % 3 === 1) im.px(X(x), y, I[3]); } } });
  const cols = colSet({ R: Wd, b: 2, w: 10, kind: 'post', shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if (y % 16 === 4) { im.px(x0 + w, y, I[3]); im.px(x0 + w + 1, y, I[4]); im.px(x0 + w, y + 1, I[1]); } } });
  const crack = crackTile({ face: (x, y) => idx(St, y > 9 ? 3 : 4), joint: St[1], crack: St[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'plank', c: [Wd[4], Wd[3], Wd[2], Wd[0]], nail: I[3] });
  const strawPile = (img, x0, x1, yb, h) => { for (let x = x0; x < x1; x++) { const k = (x - x0) / (x1 - x0), hh = Math.round(h * Math.sin(k * Math.PI)); for (let j = 0; j < hh; j++) img.px(x, yb - j, G[j === hh - 1 ? 3 : (x * 2 + j) % 5 === 0 ? 1 : 2]); } for (let k = 0; k < (x1 - x0) / 3; k++) { const x = x0 + 2 + k * 3, y = yb - Math.round(h * Math.sin(((x - x0) / (x1 - x0)) * Math.PI)); img.px(x, y, G[3]); img.px(x + 1, y - 1, G[2]); } };
  const feats = [
    () => { const img = new Img(54, 66), sh = new Shape(54, 66);   // a great cage: bars, a domed top, something in it
      for (let x = 3; x < 52; x += 6) sh.rect(x, 10, 2, 52, 1); sh.rect(1, 60, 52, 6, 2); sh.rect(1, 8, 52, 4, 2); sh.poly([[1, 8], [10, 2], [44, 2], [53, 8]], 2); sh.rect(1, 34, 52, 2, 2); sh.rect(25, 0, 4, 3, 2);
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box' } });
      for (let y = 12; y < 60; y++) for (let x = 3; x < 51; x++) if (!(img.get(x, y) >>> 24)) img.px(x, y, St[0]); strawPile(img, 3, 51, 59, 5);
      for (const [x, y] of [[20, 40], [27, 40]]) { img.px(x, y, E.glassG[3]); img.px(x + 1, y, E.glassG[4]); img.px(x, y + 1, E.glassG[2]); img.px(x + 1, y + 1, E.glassG[3]); } ol(img, OL); return { img }; },
    () => { const img = new Img(24, 52), sh = new Shape(24, 52); sh.rect(11, 22, 3, 26, 1); sh.rect(6, 48, 13, 4, 1);   // a birdcage on its stand
      for (let y = 4; y < 22; y++) for (let x = 2; x < 22; x++) { const u = (x + 0.5 - 12) / 10, v = (y + 0.5 - 13) / 9; if (y > 10 || u * u + ((y - 11) / 8) ** 2 < 1) if (x % 4 === 1 || y === 21 || y === 11) sh.set(x, y, 2); }
      sh.rect(11, 2, 3, 3, 2); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' } }); stamp(img, ['.bb.', 'bbBc', '.bb.', '..d.'], { b: E.sky[4], B: E.sky[6], c: G[4], d: G[2] }, 10, 15); ol(img, OL); return img; },
    () => { const img = new Img(40, 14); strawPile(img, 0, 40, 13, 12); ol(img, OL); return img; },
    () => { const img = new Img(40, 18), sh = new Shape(40, 18); sh.poly([[0, 4], [40, 4], [36, 14], [4, 14]], 1); sh.rect(5, 14, 3, 4, 2); sh.rect(32, 14, 3, 4, 2);   // a feeding trough
      render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } }); for (let x = 2; x < 38; x++) img.px(x, 4, x % 4 ? G[2] : G[3]); for (let x = 4; x < 36; x += 9) for (let y = 6; y < 13; y++) img.px(x, y, Wd[1]); ol(img, OL); return img; },
    () => { const img = new Img(34, 50), sh = new Shape(34, 50); sh.rect(6, 2, 6, 48, 1); sh.rect(5, 0, 8, 3, 1);   // a stake and its chain, a collar open on the ground
      render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' } }); const r2 = new Shape(34, 50); r2.ring(13, 14, 1.5, 3.5, 1); r2.ring(28, 45, 3, 5, 1, -Math.PI, 0.3); render(img, r2, { 1: { R: I, b: 3, mode: 'box' } });
      chainS(img, 15, 15, 24, 44, I, 6); for (const [x, y] of [[8, 40], [9, 39], [7, 30]]) img.px(x, y, Wd[0]); ol(img, OL); return img; },
    () => { const img = new Img(32, 30); crate(img, 1, 2, 30, 28, Wd, 2); for (let y = 4; y < 28; y++) for (let x = 3; x < 29; x++) if (x % 6 === 3 && y > 6) img.px(x, y, St[0]); for (const [x, y] of [[12, 16], [17, 16]]) { img.px(x, y, E.flame[3]); img.px(x + 1, y, E.flame[2]); } ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(12, 56); chainV(img, 6, 0, 44); const sh = new Shape(12, 56); sh.ring(6, 49, 2, 5, 1, -Math.PI * 0.1, Math.PI * 1.1); sh.rect(1, 48, 10, 2, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); return img; },
    () => { const img = new Img(20, 52); chainV(img, 10, 0, 26); const sh = new Shape(20, 52); for (let y = 28; y < 50; y++) for (let x = 1; x < 19; x++) { if (y < 33 ? Math.hypot((x + 0.5 - 10) / 9, (y - 33) / 5) < 1 && (x % 4 === 1 || y === 28) : x % 4 === 1 || y === 49 || y === 39) sh.set(x, y, 1); }
      render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); stamp(img, ['.bb', 'bbB', 'bb.'], { b: Z.bone[1], B: Z.bone[2] }, 8, 45); return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: St[0], lit: Ea[5] };
};

// ================================================================ The Gallery of Mirrors
TH.mirrors = () => {
  const M = E.marble, P = E.pool, G = E.gold, CP = E.carpet, GL = E.glass, Wd = E.wood, OL = CP[0];
  // fill: a marble floor laid in a check of pale and violet-dark squares, each with its arris lit
  const fill = new Img(64, 64);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const lx = x % 16, ly = y % 16, dark = ((x >> 4) + (y >> 4)) % 2, R = dark ? P : M, b = 3;
    let t = b + (ly === 0 ? 1 : ly === 15 ? -1 : lx === 15 ? 1 : lx === 0 ? -1 : 0); if (!dark && (lx * 3 + ly * 5) % 23 === 0 && lx > 2 && lx < 13 && ly > 2 && ly < 13) t -= 1; fill.px(x, y, idx(R, t)); }
  // back: crimson damask between gilt-edged pilasters, a gilt dado rail
  const back = new Img(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const lx = x % 16, ly = y % 16, dm = Math.abs(lx - 7.5) + Math.abs(ly - 7.5);
    let c = CP[0]; if ((dm > 5 && dm < 7) || (dm < 2)) c = CP[1];
    const px = x % 64; if (px < 8) c = px === 0 ? Wd[0] : px === 1 || px === 6 ? G[1] : px === 7 ? G[2] : Wd[1];
    if (y >= 96) c = y === 96 ? G[2] : y === 97 ? G[1] : y === 98 ? Wd[0] : (x % 32 === 0 || y === 127) ? Wd[0] : (x % 32 === 31 ? Wd[2] : Wd[1]);
    back.px(x, y, c); }
  const lip = [M[7], M[6], G[3], CP[3], CP[2], CP[1], P[1]];
  const edges = edgeSet({ lip, S: [P[0], P[2]], W: [P[0], P[2]], E: [M[6], M[5]], decoN: (im) => { for (let x = 0; x < 16; x++) if (x % 4 === 2) im.px(x, 2, G[4]); im.px(15, 1, M[5]); } });
  const ledges = ledgeSet({ rows: [G[4], G[3], G[2], CP[2], G[1]], mark: (x, y, c) => (y === 3 && x % 4 === 1 ? G[3] : null), bracket: (img, x, d) => { const sh = new Shape(16, 16); sh.poly([[x - 3, 5], [x + 3, 5], [x + 1, 10], [x, 12], [x - 1, 10]], 1); render(img, sh, { 1: { R: G, b: 2, mode: 'cyl' } }); } });
  const stairs = stairSet({ tread: [M[7], G[3], CP[3]], body: (x, y, k, i, ly) => (ly >= 3 && ly < 6 ? CP[ly === 3 ? 2 : 1] : idx(P, 3)), joint: P[1] });
  const doors = doorSet({ R: G, b: 2, rb: 2, tb: 1, tympR: GL, lintelR: M, lb: 4, ring: 5, vous: 6, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0 - 0.5) im.px(X(x), y, (x - y + 40) % 9 < 2 ? GL[4] : GL[d < 8 ? 2 : 1]); } } });
  const cols = colSet({ R: M, b: 3, w: 12, kind: 'square', shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) { im.px(x0 + 3, y, G[1]); im.px(x0 + w - 4, y, G[2]); } }, top: (im, shaft) => { shaft(im, 6, 16); for (let j = 0; j < 6; j++) for (let x = 8 - (j < 3 ? 2 : 0); x < 24 + (j < 3 ? 2 : 0); x++) im.px(x, j, idx(G, j === 0 ? 4 : j === 5 ? 1 : x > 18 ? 3 : 2)); } });
  const crack = crackTile({ face: (x, y) => idx(((x >> 4) + (y >> 4)) % 2 ? P : M, 4), joint: P[1], crack: P[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [M[7], M[5], P[3], P[1]] });
  const frame = (img, x, y, w, h, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e > 3) continue; img.px(x + i, y + j, idx(G, e === 0 ? (i === w - 1 || j === 0 ? 3 : 1) : e === 1 ? (i > w / 2 ? 4 : 3) : e === 2 ? 2 : 0)); } };
  const glassIn = (img, x, y, w, h, broken) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const s = (i - j * 0.5 + 100) % 22; let c = GL[s < 3 ? 3 : s < 5 ? 2 : j > h * 0.7 ? 0 : 1]; if (i === 0 || j === 0) c = GL[0]; img.px(x + i, y + j, c); }
    if (broken) for (const [ax, ay, bx, by] of [[0.5, 0.35, 0.1, 0.05], [0.5, 0.35, 0.95, 0.2], [0.5, 0.35, 0.3, 0.95], [0.5, 0.35, 0.85, 0.75], [0.5, 0.35, 0.02, 0.55]]) { const n = 40; for (let k = 0; k <= n; k++) { const xx = Math.round(x + lerp(ax, bx, k / n) * (w - 1)), yy = Math.round(y + lerp(ay, by, k / n) * (h - 1)); img.px(xx, yy, GL[5]); img.px(xx + 1, yy, GL[0]); } } };
  const feats = [
    () => { const img = new Img(36, 100); frame(img, 0, 6, 36, 92); glassIn(img, 4, 10, 28, 84); stamp(img, ['..xx..', '.xXXx.', 'xXxxXx', '......'], { x: G[2], X: G[4] }, 15, 1); for (let i = 0; i < 36; i++) { img.px(i, 98, G[1]); img.px(i, 99, CP[1]); } ol(img, OL); return img; },
    () => { const img = new Img(32, 70), sh = new Shape(32, 70); sh.rect(2, 8, 3, 62, 1); sh.rect(27, 8, 3, 62, 1); sh.rect(0, 66, 10, 3, 1); sh.rect(22, 66, 10, 3, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });   // a cheval glass
      for (let y = 4; y < 56; y++) for (let x = 5; x < 27; x++) { const u = (x + 0.5 - 16) / 11, v = (y + 0.5 - 30) / 26, d = u * u + v * v; if (d < 1) img.px(x, y, d > 0.8 ? G[d > 0.9 ? 1 : 3] : ((x - y * 0.5 + 100) % 18 < 3 ? GL[3] : GL[1])); } ol(img, OL); return img; },
    () => { const img = new Img(26, 60), sh = new Shape(26, 60); sh.rect(12, 12, 2, 44, 1); sh.poly([[6, 59], [20, 59], [16, 54], [10, 54]], 1); for (const s of [-1, 1]) { sh.line(13, 26, 13 + s * 9, 18, 1, 1); sh.line(13 + s * 9, 18, 13 + s * 9, 12, 1, 1); } for (const x of [4, 13, 22]) sh.rect(x - 2, 10, 5, 2, 1);
      render(img, sh, { 1: { R: G, b: 2, mode: 'box' } }); for (const [x, y] of [[8, 30], [18, 30], [13, 40]]) stamp(img, ['.c.', 'cCc', '.c.', '.c.'], { c: GL[3], C: GL[5] }, x - 1, y); ol(img, OL); for (const x of [3, 12, 21]) candle(img, x, 10, 7); return { img, light: [0, -50] }; },
    () => { const img = new Img(22, 52), sh = new Shape(22, 52); sh.rect(5, 22, 12, 30, 1); sh.rect(3, 20, 16, 3, 2); sh.rect(3, 49, 16, 3, 2); sh.ell(11, 8, 5, 6, 3); sh.poly([[4, 20], [7, 13], [15, 13], [18, 20]], 3);   // a bust on a pedestal
      render(img, sh, { 1: { R: M, b: 3, mode: 'box' }, 2: { R: M, b: 4, mode: 'box' }, 3: { R: M, b: 4, mode: 'ball' } }); for (let x = 8; x < 14; x++) img.px(x, 5, M[3]); img.px(12, 9, M[3]); ol(img, OL); return img; },
    () => { const img = new Img(40, 40), sh = new Shape(40, 40); sh.rect(0, 20, 40, 3, 1); sh.poly([[2, 23], [38, 23], [34, 28], [6, 28]], 2); sh.line(5, 28, 8, 39, 1, 2); sh.line(35, 28, 32, 39, 1, 2);   // a console table and its vase
      sh.ell(20, 12, 6, 7, 3); sh.rect(17, 2, 6, 4, 3); render(img, sh, { 1: { R: M, b: 5, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' }, 3: { R: GL, b: 2, mode: 'ball' } });
      for (const [x, y] of [[15, 0], [20, -1], [24, 1]]) stamp(img, ['.r.', 'rRr', '.k.'], { r: CP[3], R: CP[5], k: E.grass[3] }, x - 1, y + 1); ol(img, OL); return img; },
    () => { const img = new Img(34, 92); frame(img, 0, 0, 34, 86); glassIn(img, 4, 4, 26, 78, true); for (const [x, y] of [[6, 88], [9, 89], [20, 90], [24, 88]]) { img.px(x, y, GL[4]); img.px(x + 1, y, GL[2]); img.px(x, y + 1, GL[1]); } ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = chandelier({ w: 40, n: 5, cup: G, R: G }); for (const x of [6, 14, 22, 30, 38]) stamp(img, ['c', 'C', 'c'], { c: GL[3], C: GL[5] }, x, 34); return img; },
    () => { const img = new Img(60, 30); for (let x = 0; x < 60; x++) { const sag = Math.round(Math.sin((x / 60) * Math.PI) * 12); for (let j = 0; j < 6 + sag; j++) img.px(x, j, idx(CP, 2 + (j === 5 + sag ? -1 : j < 2 ? 1 : 0) + ([0, 1, 1, 0, -1, 0][Math.floor(x / 5) % 6]))); img.px(x, 0, G[3]); }
      for (const x of [2, 57]) for (let j = 0; j < 22; j++) { img.px(x, j, G[j % 4 === 0 ? 4 : 2]); img.px(x + 1, j, G[1]); } for (let x = 0; x < 60; x += 2) img.px(x, 6 + Math.round(Math.sin((x / 60) * Math.PI) * 12), G[3]); return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: CP[0], lit: M[7] };
};

// a toothed wheel into a part map: rim, spokes, hub (parts p, p + 1 for the hub)
function gear(sh, cx, cy, r, teeth, p, o = {}) { const tw = o.tw ?? 3, th = o.th ?? 3, rr = r - th;
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), f = ((a / (Math.PI * 2)) * teeth + 100) % 1;
    const tooth = d <= r && d > rr - 0.5 && f < 0.5, rim = d <= rr && d > rr - (o.rim ?? 3), hub = d < (o.hub ?? Math.max(2, r * 0.22)), spoke = d <= rr && [0, 1, 2, 3, 4, 5].slice(0, o.spokes ?? 4).some((k) => { const sa = (k / (o.spokes ?? 4)) * Math.PI * 2 + (o.rot || 0); return Math.abs(dx * Math.sin(sa) - dy * Math.cos(sa)) < (o.sw ?? 1.6) && dx * Math.cos(sa) + dy * Math.sin(sa) > 0; });
    if (hub) sh.set(x, y, p + 1); else if (tooth || rim || spoke || (o.solid && d <= rr)) sh.set(x, y, p); } }

// ================================================================ The Clockwork Tower
TH.clock = () => {
  const Bz = E.bronze, I = E.iron, G = E.gold, WX = E.wax, OL = Bz[0];
  const ft = weather(bond(new Tex(64, 64), 16, 32, 16), 131, 0.25, 0.7); const fill = paint(ft, Bz, { base: 3, joint: 1, top: 1, foot: 1 });
  for (let y = 0; y < 64; y += 16) for (let x = 0; x < 64; x += 32) { const o = (y / 16) % 2 ? 16 : 0; for (const [a, b] of [[2, 2], [28, 2], [2, 12], [28, 12]]) { wpx(fill, x + o + a, y + b, Bz[5]); wpx(fill, x + o + a + 1, y + b, Bz[4]); wpx(fill, x + o + a, y + b + 1, Bz[2]); } for (let i = 5; i < 27; i++) { wpx(fill, x + o + i, y + 4, Bz[2]); wpx(fill, x + o + i, y + 11, Bz[4]); } }
  // back: the works behind the face, wheels meshing in the dark
  const back = new Img(128, 128).clear(Bz[0]); { const sh = new Shape(128, 128);
    for (const [cx, cy, r, n, sp, rot] of [[38, 42, 34, 24, 6, 0.2], [96, 98, 26, 18, 4, 0.5], [104, 26, 14, 10, 3, 0], [20, 106, 16, 12, 4, 0.3]]) for (const ox of [-128, 0, 128]) for (const oy of [-128, 0, 128]) gear(sh, cx + ox, cy + oy, r, n, 1, { spokes: sp, rot, th: 4, rim: 3, sw: 2 });
    render(back, sh, { 1: { R: I, b: 1, mode: 'flat' }, 2: { R: Bz, b: 2, mode: 'ball' } });
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) if (sh.get(x, y) === 1 && !sh.get(x - 1, y - 1)) back.px(x, y, I[2]); }
  const lip = [Bz[6], Bz[5], Bz[4], Bz[4], Bz[2], Bz[1]];
  const edges = edgeSet({ lip, S: [Bz[0], Bz[1]], W: [Bz[0], Bz[2]], E: [Bz[5], Bz[4]], decoN: (im) => { for (let x = 0; x < 16; x++) if (x % 4 < 2) { im.px(x, 4, Bz[3]); im.px(x, 5, Bz[1]); } else { im.px(x, 4, Bz[5]); im.px(x, 5, Bz[4]); } } });
  const ledges = ledgeSet({ rows: [Bz[5], Bz[4], I[3], I[2], I[1]], mark: (x, y, c) => (y === 2 && x % 5 === 2 ? I[4] : null), bracket: ironL(I) });
  const stairs = stairSet({ tread: [Bz[6], Bz[5], Bz[3]], body: (x, y, k, i, ly) => (ly === 4 && i % 4 === 1 ? Bz[4] : idx(I, 2)), joint: I[1] });
  const doors = doorSet({ R: Bz, b: 3, rb: 4, tb: 0, deco: (im, east, X, ly) => { const cx = X(6) + (east ? 0 : 0), cy = ly - 10; for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x, y); if (d < 6.5) im.px(cx + x, cy + y, d > 5.5 ? Bz[5] : WX[d < 2 ? 2 : 1]); } for (let k = 0; k < 4; k++) { im.px(cx, cy - k, I[1]); im.px(cx + k, cy, I[1]); } } });
  const cols = colSet({ R: Bz, b: 3, w: 12, shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if (y % 16 === 8 || y % 16 === 9) for (let i = -1; i <= w; i++) im.px(x0 + i, y, I[y % 16 === 8 ? (i > w / 2 ? 4 : 3) : 1]); } });
  const crack = crackTile({ face: (x, y) => idx(Bz, y > 9 ? 3 : 4), joint: Bz[1], crack: Bz[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [Bz[5], Bz[4], I[2], I[1]] });
  const feats = [
    () => { const img = new Img(64, 70), sh = new Shape(64, 70); gear(sh, 32, 30, 28, 20, 1, { spokes: 5, th: 4, rim: 4, sw: 2, rot: 0.3 }); sh.rect(28, 30, 8, 36, 3); sh.rect(18, 64, 28, 6, 4);   // a great wheel on its trestle
      render(img, sh, { 1: { R: Bz, b: 3, mode: 'box', hi: 1 }, 2: { R: I, b: 3, mode: 'ball' }, 3: { R: I, b: 2, mode: 'box' }, 4: { R: I, b: 2, mode: 'box' } }); ol(img, OL); return img; },
    () => { const img = new Img(30, 112), sh = new Shape(30, 112); sh.rect(2, 10, 26, 96, 1); sh.poly([[0, 10], [15, 0], [30, 10]], 2); sh.rect(0, 104, 30, 8, 2); sh.rect(6, 40, 18, 58, 3);   // a pendulum case
      render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' }, 2: { R: E.wood, b: 3, mode: 'box' }, 3: { R: E.glass, b: 0, mode: 'flat' } });
      for (let y = 14; y < 34; y++) for (let x = 6; x < 24; x++) { const d = Math.hypot(x + 0.5 - 15, y + 0.5 - 24); if (d < 9) img.px(x, y, d > 8 ? Bz[5] : WX[d < 2 ? 2 : 1]); } for (let k = 0; k < 6; k++) { img.px(15, 24 - k, I[1]); img.px(15 + Math.round(k * 0.6), 24 + Math.round(k * 0.3), I[1]); }
      for (let y = 40; y < 88; y++) { img.px(17, y, G[2]); } const bb = new Shape(30, 112); bb.ell(17, 90, 5, 5, 1); render(img, bb, { 1: { R: G, b: 2, mode: 'ball' } }); ol(img, OL); return img; },
    () => { const img = new Img(40, 44), sh = new Shape(40, 44); sh.rect(2, 0, 3, 44, 3); sh.rect(35, 0, 3, 44, 3); sh.rect(0, 40, 40, 4, 3); gear(sh, 20, 26, 12, 15, 1, { spokes: 4, th: 3, sw: 1.3 });   // an escapement: the wheel and its anchor
      for (let k = 0; k < 14; k++) { const t = k / 13, x = lerp(9, 31, t), y = 8 - Math.sin(t * Math.PI) * 4; sh.set(x, y, 4); sh.set(x, y + 1, 4); } sh.line(9, 9, 11, 15, 4, 2); sh.line(31, 9, 29, 15, 4, 2); sh.rect(19, 2, 3, 8, 4);
      render(img, sh, { 1: { R: Bz, b: 4, mode: 'box', hi: 1 }, 2: { R: I, b: 3, mode: 'ball' }, 3: { R: I, b: 2, mode: 'box' }, 4: { R: I, b: 3, mode: 'box' } }); ol(img, OL); return img; },
    () => { const img = new Img(40, 66), sh = new Shape(40, 66); sh.rect(14, 34, 12, 28, 1); sh.rect(10, 60, 20, 6, 2); sh.ell(20, 18, 18, 18, 3);   // a dial on a pedestal
      render(img, sh, { 1: { R: Bz, b: 3, mode: 'cyl' }, 2: { R: Bz, b: 3, mode: 'box' }, 3: { R: Bz, b: 4, mode: 'ball' } });
      for (let y = 2; y < 34; y++) for (let x = 4; x < 36; x++) { const d = Math.hypot(x + 0.5 - 20, y + 0.5 - 18); if (d < 14) { const a = Math.atan2(y + 0.5 - 18, x + 0.5 - 20), tick = d > 11 && ((a / (Math.PI * 2)) * 12 + 120) % 1 < 0.18; img.px(x, y, tick ? I[1] : d > 13 ? Bz[2] : WX[x > 22 && y < 16 ? 2 : 1]); } }
      for (let k = 0; k < 9; k++) img.px(20, 18 - k, I[0]); for (let k = 0; k < 6; k++) img.px(20 + k, 18 + Math.round(k * 0.4), I[0]); img.px(20, 18, G[3]); ol(img, OL); return img; },
    () => { const img = new Img(34, 16), sh = new Shape(34, 16); gear(sh, 8, 9, 7, 9, 1, { solid: true, hub: 2 }); gear(sh, 22, 11, 5, 7, 1, { solid: true, hub: 1.5 }); gear(sh, 29, 6, 4, 6, 3, { solid: true, hub: 1.2 });   // spare wheels
      render(img, sh, { 1: { R: Bz, b: 3, mode: 'box' }, 2: { R: I, b: 2, mode: 'flat' }, 3: { R: I, b: 3, mode: 'box' }, 4: { R: Bz, b: 2, mode: 'flat' } }); ol(img, OL); return img; },
    () => { const img = new Img(36, 50), sh = new Shape(36, 50); sh.rect(2, 2, 3, 48, 1); sh.rect(31, 2, 3, 48, 1); sh.rect(0, 0, 36, 4, 1); sh.rect(0, 46, 36, 4, 1);   // the hour bell and its hammer
      sh.poly([[18, 5], [22, 8], [23, 22], [27, 30], [9, 30], [13, 22], [14, 8]], 2); sh.rect(17, 30, 2, 3, 3); sh.line(30, 14, 26, 26, 3, 2); sh.ell(25, 28, 2.5, 2.5, 3);
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Bz, b: 4, mode: 'cyl' }, 3: { R: I, b: 3, mode: 'box' } }); for (let x = 10; x < 27; x++) img.px(x, 25, Bz[3]); bellDevice(img, 18, 12, G, 3); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(12, 60); chainV(img, 6, 0, 40); const sh = new Shape(12, 60); sh.rect(2, 40, 8, 18, 1); sh.rect(4, 38, 4, 2, 1); render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' } }); for (const y of [44, 52]) for (let x = 2; x < 10; x++) img.px(x, y, Bz[4]); return img; },
    () => { const img = new Img(16, 64); for (let y = 0; y < 52; y++) { img.px(7, y, Bz[3]); img.px(8, y, Bz[5]); } const sh = new Shape(16, 64); sh.ell(8, 56, 7, 7, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'ball' } }); return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: Bz[0], lit: Bz[6] };
};

// ================================================================ The Frozen Observatory
TH.observatory = () => {
  const St = E.stone, D = E.deep, IC = E.ice, MN = E.moon, G = E.gold, S = E.sky, OL = D[0];
  const ft = weather(bond(new Tex(64, 64), 16, 32), 141, 0.25, 0.6); const fill = paint(ft, St, { base: 4, joint: 2, top: 1 });
  // rime: frost feathered along the top of each course
  for (let y = 0; y < 64; y += 16) for (let x = 0; x < 64; x++) { const h = [2, 1, 3, 1, 0, 2, 1, 1, 3, 2, 0, 1, 2, 0, 1, 2][x % 16]; for (let j = 0; j < h; j++) if (ft.get(x, y + j) >= 0) wpx(fill, x, y + j, IC[j === 0 ? 6 : 5]); }
  const bt = weather(coursedV(new Tex(128, 128), H128, 18, 36, 142), 143, 0.2); const back = paint(bt, D, { base: 2, joint: 1, top: 0, vary: vary3(144, 0.15, 0.85) });
  // a star map painted on the wall, gone pale under the frost: stars in their figures, the lines between
  for (const fig of [[[14, 20], [24, 14], [36, 18], [44, 30], [38, 40]], [[78, 60], [88, 52], [100, 56], [96, 70], [84, 74]], [[20, 90], [30, 98], [26, 110]], [[106, 100], [116, 92], [120, 108]]]) { for (let i = 1; i < fig.length; i++) { const [ax, ay] = fig[i - 1], [bx, by] = fig[i], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let s = 2; s < n - 1; s++) if (s % 2 === 0) back.px(Math.round(ax + ((bx - ax) * s) / n), Math.round(ay + ((by - ay) * s) / n), D[4]); } for (const [x, y] of fig) { back.px(x, y, MN[1]); back.px(x + 1, y, IC[4]); back.px(x, y + 1, IC[3]); back.px(x - 1, y, IC[3]); back.px(x, y - 1, IC[3]); } }
  for (let x = 0; x < 128; x++) { const h = [0, 1, 2, 1, 0, 0, 3, 1, 0, 2, 1, 0][x % 12]; for (const y0 of [0, 22, 44, 66, 88, 110]) for (let j = 0; j < h; j++) if (bt.get(x, y0 + j) >= 0) back.px(x, y0 + j, IC[1]); }
  const lip = [MN[3], MN[2], MN[2], IC[5], IC[4], St[3]];
  const edges = edgeSet({ lip, S: [D[0], St[2]], W: [D[0], St[3]], E: [IC[5], IC[4]], decoN: (im) => { for (const [x, len] of [[3, 4], [4, 2], [10, 6], [11, 3]]) for (let j = 0; j < len; j++) im.px(x, 6 + j, IC[j === len - 1 ? 3 : j === 0 ? 6 : 5]); },
    decoS: (im) => { for (const [x, len] of [[5, 3], [12, 2]]) for (let j = 0; j < len; j++) im.px(x, 15 - j, IC[4]); } });
  const ledges = ledgeSet({ rows: [MN[3], IC[6], IC[5], IC[4], IC[2]], mark: (x, y, c) => (y === 2 && (x === 5 || x === 11) ? IC[6] : null), bracket: (img, x, d) => { for (let j = 0; j < 6; j++) for (let i = -2 + (j >> 1); i <= 2 - (j >> 1); i++) img.px(x + i, 5 + j, IC[i > 0 ? 5 : 3]); } });
  const stairs = stairSet({ tread: [MN[3], MN[2], IC[4]], body: (x, y, k, i, ly) => idx(St, ly === 3 ? 5 : 4), joint: St[2] });
  const doors = doorSet({ R: St, b: 4, rb: 5, tb: 1, tympR: S, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0) im.px(X(x), y, (x * 7 + y * 3) % 23 === 0 ? MN[2] : S[d > r0 - 1.5 ? 1 : 2]); } const cx = X(5), cy = ly - 9; for (let k = -3; k <= 3; k++) { im.px(cx + k, cy, G[3]); im.px(cx, cy + k, G[3]); } im.px(cx, cy, G[4]); } });
  const cols = colSet({ R: St, b: 4, w: 14, top: (im, shaft, mould) => { shaft(im, 8, 16); mould(im, 0, 24, 3, 1); mould(im, 3, 20, 3, 0); mould(im, 6, 16, 2, -1); for (const [x, len] of [[7, 5], [10, 3], [21, 6], [24, 2], [15, 4]]) for (let j = 0; j < len; j++) im.px(x, 3 + j, IC[j === len - 1 ? 3 : 5]); for (let x = 4; x < 28; x++) im.px(x, 0, MN[2]); } });
  const crack = crackTile({ face: (x, y) => idx(St, y > 9 ? 4 : 5), joint: St[2], crack: D[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [MN[3], IC[5], IC[4], IC[2]] });
  const feats = [
    () => { const img = new Img(60, 66), sh = new Shape(60, 66);   // a telescope on its tripod, pointed up at the east
      sh.line(28, 40, 18, 65, 1, 2); sh.line(30, 40, 42, 65, 1, 2); sh.line(29, 40, 29, 65, 1, 1); sh.rect(26, 36, 7, 5, 2);
      sh.poly([[8, 50], [12, 54], [52, 14], [47, 9]], 3); sh.poly([[44, 6], [50, 0], [57, 8], [52, 13]], 4); sh.poly([[6, 48], [11, 53], [9, 56], [3, 51]], 4);
      render(img, sh, { 1: { R: E.wood, b: 3, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' }, 3: { R: G, b: 2, mode: 'box' }, 4: { R: G, b: 3, mode: 'box' } }); for (const t of [0.35, 0.65]) { const x = Math.round(lerp(10, 50, t)), y = Math.round(lerp(52, 11, t)); for (let k = -3; k <= 3; k++) img.px(x + k, y + k, G[1]); } ol(img, OL); return img; },
    () => { const img = new Img(46, 52), sh = new Shape(46, 52); sh.rect(21, 30, 4, 18, 1); sh.poly([[13, 52], [33, 52], [28, 46], [18, 46]], 1);   // an orrery
      sh.ring(23, 20, 17, 18.5, 2); sh.ring(23, 20, 10, 11.2, 2); sh.ell(23, 20, 4, 4, 3); render(img, sh, { 1: { R: G, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'flat' }, 3: { R: E.flame, b: 3, mode: 'ball' } });
      for (const [a, r, R, s] of [[0.6, 11, E.sky, 2], [2.7, 11, E.glassR, 1.6], [4.2, 18, E.grass, 2.4], [1.4, 18, Z.shroud, 2]]) { const x = 23 + Math.cos(a) * r, y = 20 + Math.sin(a) * r, b = new Shape(46, 52); b.ell(x, y, s, s, 1); render(img, b, { 1: { R, b: 3, mode: 'ball' } }); }
      for (let x = 6; x < 41; x++) if (img.get(x, 20) === G[2]) img.px(x, 20, G[3]); ol(img, OL); return img; },
    () => { const img = new Img(38, 52), sh = new Shape(38, 52); sh.line(8, 52, 14, 2, 1, 2); sh.line(30, 52, 24, 2, 1, 2); sh.line(19, 4, 19, 52, 1, 1); sh.rect(3, 36, 32, 3, 2); sh.rect(4, 6, 30, 30, 3);   // a star chart on its easel
      render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' }, 2: { R: E.wood, b: 3, mode: 'box' }, 3: { R: S, b: 2, mode: 'flat' } });
      for (let x = 4; x < 34; x++) { img.px(x, 6, E.wax[1]); img.px(x, 35, E.wax[0]); } for (let y = 6; y < 36; y++) { img.px(4, y, E.wax[0]); img.px(33, y, E.wax[1]); }
      const fig = [[8, 12], [13, 9], [19, 10], [23, 16], [20, 22], [14, 30], [28, 28]]; for (let i = 1; i < 5; i++) { const [ax, ay] = fig[i - 1], [bx, by] = fig[i]; for (let s = 1; s < 8; s++) img.px(Math.round(lerp(ax, bx, s / 8)), Math.round(lerp(ay, by, s / 8)), S[4]); } for (const [x, y] of fig) { img.px(x, y, MN[2]); img.px(x + 1, y, MN[1]); }
      ol(img, OL); return img; },
    () => { const img = new Img(34, 40), sh = new Shape(34, 40);   // ice grown up out of the floor in blades
      for (const [x, w, h, lean] of [[5, 6, 22, 1], [11, 8, 38, 0], [19, 7, 30, -1], [25, 6, 18, -2], [2, 4, 12, 2]]) sh.poly([[x, 40], [x + w, 40], [x + w / 2 + lean * 3 + 1, 40 - h], [x + w / 2 + lean * 3, 40 - h]], 1);
      render(img, sh, { 1: { R: IC, b: 3, mode: 'cyl' } }); for (let y = 0; y < 40; y++) for (let x = 0; x < 34; x++) if (img.get(x, y) >>> 24 && !(img.get(x, y - 1) >>> 24)) img.px(x, y, IC[6]); ol(img, D[1]); return img; },
    () => { const img = new Img(28, 40), sh = new Shape(28, 40); sh.ell(14, 14, 11, 11, 1); sh.rect(13, 25, 3, 9, 2); sh.poly([[7, 40], [21, 40], [17, 34], [11, 34]], 2);   // a celestial globe
      render(img, sh, { 1: { R: S, b: 3, mode: 'ball' }, 2: { R: G, b: 2, mode: 'box' } }); for (const [x, y] of [[8, 9], [12, 6], [17, 10], [19, 16], [10, 17], [15, 20]]) { img.px(x, y, G[4]); } for (let a = 0; a < 60; a++) { const t = (a / 60) * Math.PI * 2; img.px(Math.round(14 + Math.cos(t) * 12.5), Math.round(14 + Math.sin(t) * 4), G[Math.sin(t) > 0 ? 3 : 1]); } ol(img, OL); return img; },
    () => { const img = new Img(48, 150); archWindow(img, 24, 112, 32, 92, 0.95, St, 4, (x, y, d) => (x === 24 || x === 23 ? (d < 1 ? null : St[x === 24 ? 4 : 2]) : (y - 24) % 16 === 0 && d > 1 ? St[3] : nightView(9, 20, { h: 92 })(x, y, d)), { t: 5 });
      for (let x = 6; x < 42; x++) { img.px(x, 112, MN[3]); img.px(x, 113, MN[2]); } for (const [x, len] of [[9, 4], [13, 2], [30, 5], [36, 3]]) for (let j = 0; j < len; j++) img.px(x, 116 + j, IC[j === len - 1 ? 3 : 5]); return img; },
  ];
  const hangs = [
    () => { const img = new Img(30, 34); for (const [x, len, w] of [[3, 14, 2], [7, 26, 3], [12, 18, 2], [17, 32, 3], [22, 12, 2], [26, 20, 2]]) for (let y = 0; y < len; y++) { const ww = Math.max(1, Math.round(w * (1 - y / len))); for (let i = 0; i < ww; i++) img.px(x + i, y, IC[i === ww - 1 && ww > 1 ? 6 : y < 3 ? 5 : 4]); } for (let x = 0; x < 30; x++) img.px(x, 0, MN[2]); return img; },
    () => { const img = new Img(30, 52); chainV(img, 15, 0, 18, G); const sh = new Shape(30, 52); sh.ring(15, 34, 11, 12.5, 1); sh.ell(15, 34, 3, 3, 2); sh.rect(14, 21, 2, 26, 1); render(img, sh, { 1: { R: G, b: 2, mode: 'flat' }, 2: { R: S, b: 4, mode: 'ball' } }); for (let a = 0; a < 50; a++) { const t = (a / 50) * Math.PI * 2; img.px(Math.round(15 + Math.cos(t) * 12), Math.round(34 + Math.sin(t) * 4), G[Math.sin(t) > 0 ? 4 : 2]); } return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: D[0], lit: MN[3] };
};

// ================================================================ The Outer Ramparts (out of doors)
TH.ramparts = () => {
  const St = E.stone, Gr = E.grass, Wd = E.wood, I = E.iron, CP = E.carpet, OL = St[0];
  const ft = weather(coursedP(new Tex(64, 64), 16, 18, 36, 151), 152, 0.3, 0.6); const fill = paint(ft, St, { base: 3, joint: 1, top: 1, vary: vary3(153, 0.2, 0.86) });
  for (const [x, y, w] of [[6, 15, 5], [36, 47, 6], [50, 31, 3]]) for (let i = 0; i < w; i++) wpx(fill, x + i, y, Gr[i % 2 ? 3 : 2]);
  // back: the far curtain wall across the bailey, crenellated, arrow slits in the merlons, the top two thirds open sky
  const back = new Img(128, 128);
  for (let y = 76; y < 128; y++) for (let x = 0; x < 128; x++) { const lx = x % 32, merlon = lx < 20;
    if (y < 88 && !merlon) continue; const top = y === 76 || (y === 88 && !merlon), cap = y < 80 && merlon;
    let t = 2; if (top) t = lx === 19 || !merlon ? 4 : 4; else if (cap) t = 3; else if (merlon && lx === 0 && y < 88) t = 1; else if (merlon && lx === 19 && y < 88) t = 3;
    if (y >= 88 && ((y - 88) % 10 === 9 || (x + ((y - 88) / 10 | 0) * 9) % 18 === 0)) t = 1;
    if (merlon && lx >= 9 && lx < 11 && y > 79 && y < 87) t = 0; back.px(x, y, idx(St, t)); }
  for (let x = 0; x < 128; x++) { back.px(x, 127, St[1]); }
  const lip = [St[7], St[6], St[5], St[4], St[2]];
  const edges = edgeSet({ lip, S: [St[0], St[1]], W: [St[0], St[2]], E: [St[5], St[4]], decoN: (im) => { for (let y = 1; y < 4; y++) im.px(15, y, St[4]); im.px(4, 4, Gr[3]); im.px(5, 4, Gr[2]); im.px(5, 5, Gr[2]); } });
  const ledges = ledgeSet({ rows: [Wd[5], Wd[4], Wd[3], Wd[2], Wd[0]], mark: (x, y, c) => (x % 8 === 7 && y > 0 && y < 4 ? Wd[1] : null), bracket: strut(Wd, 3) });
  const stairs = stairSet({ tread: [St[7], St[6], St[3]], body: (x, y, k, i, ly) => idx(St, ly === 3 ? 4 : 3), joint: St[1] });
  const doors = doorSet({ R: St, b: 4, rb: 4, tb: 0, lb: 4, ring: 8, vous: 5 });
  const cols = colSet({ R: St, b: 3, w: 18, kind: 'square', top: (im, shaft) => { shaft(im, 0, 16); for (let x = 6; x < 26; x++) for (let j = 0; j < 3; j++) im.px(x, j, idx(St, j === 0 ? 5 : j === 2 ? 1 : 3)); }, base: (im, shaft) => { shaft(im, 0, 10); for (let j = 0; j < 6; j++) for (let x = 6 - j; x < 26 + j; x++) im.px(x, 10 + j, idx(St, j === 0 ? 5 : x > 20 + j ? 4 : 3)); } });
  const crack = crackTile({ face: (x, y) => idx(St, y > 9 ? 3 : 4), joint: St[1], crack: St[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [St[6], St[5], St[3], St[1]] });
  const feats = [
    () => { const r = brazier({ ol: OL }); return r; },
    () => { const img = new Img(54, 34), sh = new Shape(54, 34);   // a ballista on its trestle, bolt laid
      sh.rect(14, 20, 4, 14, 1); sh.rect(34, 20, 4, 14, 1); sh.rect(8, 30, 38, 3, 1); sh.rect(4, 16, 44, 4, 2); sh.poly([[20, 6], [26, 6], [26, 16], [20, 16]], 2);
      for (let k = 0; k < 20; k++) { const t = k / 19; sh.set(23 + lerp(-20, 20, t), 9 - Math.sin(t * Math.PI) * 6, 3); sh.set(23 + lerp(-20, 20, t), 10 - Math.sin(t * Math.PI) * 6, 3); }
      sh.rect(2, 13, 50, 2, 4); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'flat' }, 4: { R: Wd, b: 4, mode: 'box' } });
      for (let x = 2; x < 6; x++) { img.px(x + 46, 13, I[4]); img.px(x + 46, 14, I[2]); } for (const x of [3, 43]) img.px(x, 9 - 0, Z.ragB[3]); ol(img, OL); return img; },
    () => { const img = new Img(30, 24); crate(img, 0, 8, 22, 16, Wd, 3); for (let k = 0; k < 6; k++) { const x = 3 + k * 3; for (let y = 0; y < 9; y++) img.px(x, y, Wd[4]); img.px(x - 1, 0, E.wax[2]); img.px(x + 1, 0, E.wax[1]); img.px(x, 1, E.wax[2]); } const sh = new Shape(30, 24); barrelUp(sh, 22, 10, 8, 14, 1, 2); render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' } }); ol(img, OL); return img; },
    () => { const img = new Img(30, 126); for (let y = 6; y < 126; y++) { img.px(14, y, Wd[3]); img.px(15, y, Wd[4]); } stamp(img, ['..x..', '.xXx.', 'xxXXx', '.xXx.', '..x..', '..k..'], { x: I[3], X: I[5], k: I[2] }, 12, 0);   // a war banner, torn by the wind
      const FOLD = [0, 1, 1, 0, -1, 0, 1, 0, 0, -1, 0, 1, 1, 0, -1, 0, 1, 1, 0, 0, 1, 0];
      for (let j = 0; j < 46; j++) { const len = 22 - (j > 30 ? (j - 30) : 0) - ((j * 7) % 11 < 2 ? 3 : 0); for (let i = 0; i < len; i++) { const x = 16 + i, y = 8 + j + Math.round(Math.sin(i / 4) * 1.5); if ((i > 14 && (j % 9 === 4)) || (i > 17 && j % 5 === 1)) continue; img.px(x, y, j < 2 ? E.gold[3] : idx(CP, 2 + FOLD[i % FOLD.length])); } }
      bellDevice(img, 25, 22, E.gold, 3); ol(img, OL); return img; },
    () => { const img = new Img(34, 16), sh = new Shape(34, 16); for (const [x, y, r] of [[6, 11, 5], [16, 11, 5], [26, 11, 5], [11, 5, 5], [21, 5, 5]]) sh.ell(x, y, r, r, 1); render(img, sh, { 1: { R: St, b: 4, mode: 'ball' } }); ol(img, OL); return img; },
    () => { const img = new Img(28, 46), sh = new Shape(28, 46);   // a gargoyle crouched on a pier
      sh.rect(4, 26, 20, 20, 1); sh.rect(2, 24, 24, 3, 2); sh.poly([[6, 24], [8, 12], [14, 8], [22, 10], [25, 6], [27, 10], [24, 16], [22, 24]], 3); sh.poly([[8, 14], [2, 4], [4, 14]], 3); sh.poly([[18, 10], [24, 2], [26, 4], [23, 12]], 3);
      render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: St, b: 4, mode: 'box' }, 3: { R: St, b: 3, mode: 'cyl' } }); img.px(23, 9, E.flame[2]); for (let x = 7; x < 21; x += 6) for (let y = 29; y < 43; y++) img.px(x, y, St[2]); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(16, 40); chainV(img, 8, 0, 14); const sh = new Shape(16, 40); sh.poly([[4, 16], [12, 16], [13, 30], [3, 30]], 1); sh.rect(2, 14, 12, 2, 2); sh.rect(2, 30, 12, 2, 2); sh.poly([[5, 14], [8, 10], [11, 14]], 2);
      render(img, sh, { 1: { R: E.flame, b: 2, mode: 'flat' }, 2: { R: I, b: 3, mode: 'box' } }); for (let y = 16; y < 30; y++) { img.px(3, y, I[2]); img.px(8, y, I[2]); img.px(12, y, I[3]); } for (let y = 18; y < 28; y++) { img.px(5, y, E.flame[3]); img.px(10, y, E.flame[3]); } return { img, light: [0, 22] }; },
    () => hangBanner({ w: 14, h: 40 }),
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: E.sky[1], lit: St[7] };
};

// ================================================================ The Oubliette
TH.oubliette = () => {
  const D = E.deep, St = E.stone, I = E.iron, Gr = E.grass, B = Z.bone, Wd = E.wood, MS = E.mist, OL = D[0];
  const ft = weather(cells(new Tex(64, 64), 5, 8, { seed: 161, k: 0.8 }), 162, 0.3, 0.8); const fill = paint(ft, D, { base: 3, joint: 1, top: 1, east: 1, vary: vary3(163, 0.25, 0.85) });
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const id = ft.get(x, y); if (id >= 0 && ft.get(x, y - 1) !== id && ft.get(x + 1, y) === id && hash(id, 5, 164) < 0.35) { fill.px(x, y, MS[2]); fill.px(mod(x + 1, 64), y, MS[1]); } }
  const bt = cells(new Tex(128, 128), 9, 14, { seed: 165, k: 0.8 }); const back = paint(bt, D, { base: 1, joint: 0, top: 0, vary: vary3(166, 0.3, 0.92) });
  for (const [x, y0, len] of [[18, 30, 50], [19, 34, 30], [66, 0, 40], [67, 2, 64], [104, 70, 46], [105, 80, 20]]) for (let j = 0; j < len; j++) back.px(x, (y0 + j) % 128, j < 3 ? Gr[1] : Gr[0]);
  { const sh = new Shape(128, 128); sh.ring(88, 40, 2.5, 4.5, 1); sh.rect(86, 33, 5, 3, 1); render(back, sh, { 1: { R: I, b: 1, mode: 'box' } }); }
  const lip = [MS[2], St[4], St[3], D[3], D[1]];
  const edges = edgeSet({ lip, S: [D[0], D[1]], W: [D[0], D[2]], E: [D[5], D[4]], decoN: (im) => { for (const [x, len] of [[6, 4], [7, 2], [13, 3]]) for (let j = 0; j < len; j++) im.px(x, 4 + j, Gr[j === len - 1 ? 0 : 1]); im.px(2, 0, MS[1]); },
    decoS: (im) => { im.px(10, 15, MS[2]); im.px(10, 14, D[0]); } });
  const ledges = ledgeSet({ rows: [Wd[3], Wd[2], Wd[2], Wd[1], Wd[0]], mark: (x, y, c) => (y === 2 && (x === 4 || x === 11) ? Wd[0] : null), bracket: (img, x, d) => { chainS(img, x, 4, x - d * 3, 12, I); } });
  const stairs = stairSet({ tread: [MS[2], St[3], D[2]], body: (x, y, k, i, ly) => idx(D, ly === 3 ? 4 : 3), joint: D[1] });
  const doors = doorSet({ R: St, b: 2, rb: 2, tb: 0, lb: 2, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0 - 1 && (x % 4 === 1 || y % 5 === 2)) im.px(X(x), y, I[2]); } } });
  const cols = colSet({ R: D, b: 3, w: 14, kind: 'square', shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if ((y + 3) % 8 < 1) for (let i = 0; i < w; i++) im.px(x0 + i, y, D[1]); } });
  const crack = crackTile({ face: (x, y) => idx(D, y > 9 ? 3 : 4), joint: D[1], crack: D[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'plank', c: [Wd[3], Wd[2], Wd[1], Wd[0]], nail: I[2] });
  const manacle = (img, x, y) => { const sh = new Shape(img.w, img.h); sh.ring(x, y, 1.5, 3.2, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box' } }); };
  const feats = [
    () => { const img = new Img(34, 76); for (const x of [6, 27]) { const sh = new Shape(34, 76); sh.ring(x, 6, 2, 4, 1); sh.rect(x - 2, 0, 5, 2, 1); render(img, sh, { 1: { R: I, b: 2, mode: 'box' } }); }   // shackles hung from rings, down to the floor
      chainS(img, 6, 10, 9, 44, I, 2); chainS(img, 27, 10, 25, 36, I, 3); manacle(img, 9, 48); manacle(img, 25, 40); chainS(img, 9, 51, 14, 74, I, 2); for (let x = 10; x < 20; x++) img.px(x, 75, I[1]); ol(img, OL); return img; },
    () => { const img = new Img(34, 40);   // what is left of a prisoner, sat against the wall in his chain
      for (let k = 0; k < 4; k++) boneH(img, 8 + k, 24 + k * 2, 10, B, 1); skull(img, 9, 6, B, 1, 1); for (let y = 15; y < 24; y++) { img.px(13, y, B[1]); img.px(14, y, B[2]); }
      boneH(img, 4, 36, 12, B, 1); boneH(img, 18, 37, 12, B, 1); for (let y = 16; y < 30; y++) { img.px(7 - ((y - 16) >> 3), y, B[1]); img.px(21 + ((y - 16) >> 3), y, B[2]); }
      chainS(img, 22, 30, 32, 2, I, -3); manacle(img, 22, 31); ol(img, OL); return img; },
    () => { const img = new Img(26, 80), sh = new Shape(26, 80); sh.rect(4, 0, 18, 16, 1); render(img, sh, { 1: { R: St, b: 2, mode: 'box' } });   // a drain mouth high in the wall, its ooze down to the floor
      for (let y = 3; y < 13; y++) for (let x = 7; x < 19; x++) img.px(x, y, x % 3 === 1 ? I[2] : D[0]); for (let y = 13; y < 78; y++) { const w = 2 + (y > 60 ? 1 : 0); for (let i = 0; i < w; i++) img.px(12 + i + (y > 40 ? 1 : 0), y, Gr[i === w - 1 ? 2 : 1]); } for (let x = 6; x < 22; x++) { img.px(x, 78, Gr[1]); img.px(x, 79, Gr[0]); } ol(img, OL); return img; },
    () => { const img = new Img(28, 62), sh = new Shape(28, 62);   // the iron maiden, shut
      sh.poly([[14, 0], [22, 5], [24, 16], [22, 30], [24, 50], [22, 62], [6, 62], [4, 50], [6, 30], [4, 16], [6, 5]], 1); sh.ell(14, 11, 5, 6, 2);
      render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'ball' } }); for (let y = 18; y < 60; y++) img.px(14, y, I[0]); for (const y of [24, 40, 54]) for (let x = 5; x < 24; x++) if (img.get(x, y) >>> 24) img.px(x, y, I[3]); for (const [x, y] of [[12, 11], [16, 11]]) img.px(x, y, I[0]); img.px(14, 14, I[1]); ol(img, OL); return img; },
    () => { const img = new Img(26, 16), sh = new Shape(26, 16); sh.poly([[1, 4], [13, 4], [12, 16], [2, 16]], 1); sh.ell(20, 13, 5, 3, 2); render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'ball' } }); for (const y of [7, 13]) for (let x = 1; x < 14; x++) if (img.get(x, y) >>> 24) img.px(x, y, I[2]); for (let x = 2; x < 12; x++) img.px(x, 4, E.water[2]); ol(img, OL); return img; },
    () => { const img = new Img(30, 12); boneH(img, 2, 9, 12, B, 1); boneH(img, 14, 8, 10, B, 0); skull(img, 6, 2, B, 1, 0); stamp(img, ['.dd...', 'dddddd', '.d..d.'], { d: E.deep[4] }, 20, 4); img.px(21, 4, E.flame[3]); ol(img, OL); return img; },
  ];
  const hangs = [
    () => { const img = new Img(20, 56); chainS(img, 6, 0, 8, 44, I, 1); chainS(img, 14, 0, 12, 30, I, 1); manacle(img, 8, 47); manacle(img, 12, 33); return img; },
    () => { const img = new Img(28, 64); chainV(img, 14, 0, 12); const sh = new Shape(28, 64);   // a gibbet cage
      for (let y = 14; y < 62; y++) for (let x = 2; x < 26; x++) { const k = (y - 14) / 48, hw = 11 * Math.sin(Math.min(1, k * 2.2 + 0.25) * Math.PI * 0.5) * (k > 0.8 ? 1 - (k - 0.8) * 2 : 1); if (Math.abs(x + 0.5 - 14) < hw && (x % 4 === 1 || y === 14 || y === 38 || y === 61)) sh.set(x, y, 1); }
      render(img, sh, { 1: { R: I, b: 2, mode: 'box' } }); skull(img, 11, 40, B, 1, 0); boneH(img, 8, 52, 10, B, 0); return img; },
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: D[0], lit: MS[2] };
};

// ================================================================ The Throne Spire
TH.spire = () => {
  const SV = Z.shroud, HR = Z.hair, G = E.gold, V = E.glassV, OL = HR[0];
  // fill: black-violet ashlar, dark gold inlaid along the bed joints
  const ft = weather(bond(new Tex(64, 64), 16, 32), 171, 0.2, 0.7); const fill = paint(ft, SV, { base: 1, joint: 0, top: 1 });
  for (let y = 0; y < 64; y += 16) for (let x = 0; x < 64; x++) if (x % 32 !== ((y / 16) % 2 ? 15 : 31)) wpx(fill, x, y + 15, G[1]);
  // back: black stone, a slit of violet glass and the sigil in dark gold in every bay
  const bt = bond(new Tex(128, 128), 16, 32); const back = paint(bt, HR, { base: 1, joint: 0, top: 0 });
  for (const [cx, cy] of [[32, 44], [96, 108]]) { for (let y = cy - 30; y < cy + 20; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = archD(x, y, cx, cy + 20, 8, 50, 0.95); if (d <= 0) back.px(x, mod(y, 128), d > -1 ? V[0] : V[(y - cy + 30) % 12 < 2 ? 1 : (y < cy - 10 ? 3 : 2)]); else if (d < 2) back.px(x, mod(y, 128), x < cx ? HR[2] : G[1]); } }
  for (const [cx, cy] of [[96, 36], [32, 100]]) SIGIL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') back.px(cx - 4 + i, cy + j, G[i > 4 ? 2 : 1]); });
  const lip = [G[4], G[3], G[2], SV[2], SV[1], HR[0]];
  const edges = edgeSet({ lip, S: [HR[0], HR[1]], W: [HR[0], HR[1]], E: [SV[3], SV[2]], decoN: (im) => { for (let x = 0; x < 16; x++) if (x % 8 === 3) { im.px(x, 3, V[3]); im.px(x + 1, 3, V[4]); } } });
  const ledges = ledgeSet({ rows: [G[4], G[2], SV[2], SV[1], HR[0]], mark: (x, y, c) => (y === 3 && x % 8 === 3 ? V[3] : null), bracket: (img, x, d) => { for (let j = 0; j < 7; j++) for (let i = -2 + Math.floor(j / 3); i <= 2 - Math.floor(j / 3); i++) img.px(x + i, 5 + j, j === 6 ? G[2] : idx(SV, 1 + (i > 0 ? 1 : 0))); } });
  const stairs = stairSet({ tread: [G[4], G[2], SV[1]], body: (x, y, k, i, ly) => idx(SV, ly === 3 ? 2 : 1), joint: HR[0] });
  const doors = doorSet({ R: SV, b: 2, rb: 1, tb: 0, tympR: V, deco: (im, east, X, ly, r0) => { for (let y = 0; y < ly; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x + 0.5, y + 0.5 - ly); if (d < r0) im.px(X(x), y, V[d > r0 - 1.2 ? 0 : (x + y) % 5 === 0 ? 1 : 2]); } SIGIL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') im.px(X(1 + i) + (east ? 0 : 0), ly - 13 + j, G[3]); }); } });
  const cols = colSet({ R: SV, b: 1, w: 14, shaftDeco: (im, y0, y1, x0, w) => { for (let y = y0; y < y1; y++) if (y % 16 === 0) for (let i = -1; i <= w; i++) { im.px(x0 + i, y, G[i > w / 2 ? 3 : 2]); im.px(x0 + i, y + 1, G[1]); } } });
  const crack = crackTile({ face: (x, y) => idx(SV, y > 9 ? 1 : 2), joint: HR[0], crack: HR[0] }, edges.eN);
  const crumble = crumbleTile({ kind: 'slab', c: [G[3], SV[2], SV[1], HR[0]] });
  const feats = [
    () => { const img = new Img(44, 150); glassLancet(img, 22, 110, 30, 96, SV, 2, { glass: V, ruby: E.glassR, amber: G, sigil: SIGIL, r: 7 }); return img; },
    () => { const img = new Img(22, 74), sh = new Shape(22, 74); sh.poly([[5, 70], [17, 70], [15, 8], [11, 0], [7, 8]], 1); sh.rect(2, 68, 18, 6, 2);   // an obelisk carved with the sigil, the sigil lit violet
      render(img, sh, { 1: { R: SV, b: 1, mode: 'cyl' }, 2: { R: SV, b: 2, mode: 'box' } }); SIGIL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') img.px(7 + i, 26 + j, V[i > 4 ? 5 : 4]); }); for (let x = 6; x < 16; x++) img.px(x, 60, G[2]); ol(img, OL); return { img, light: [0, -44] }; },
    () => { const img = new Img(36, 100), sh = new Shape(36, 100);   // the Dark Lord in black stone: horned, cloaked, a hand on a sword
      sh.rect(5, 82, 26, 18, 1); sh.rect(3, 80, 30, 3, 2); sh.poly([[18, 14], [26, 20], [30, 40], [31, 79], [5, 79], [6, 40], [10, 20]], 3); sh.ell(18, 10, 5, 6, 4);
      sh.poly([[13, 6], [8, 0], [10, 7]], 4); sh.poly([[23, 6], [28, 0], [26, 7]], 4); sh.rect(17, 30, 3, 46, 5); sh.rect(12, 30, 13, 2, 5);
      render(img, sh, { 1: { R: SV, b: 1, mode: 'box' }, 2: { R: SV, b: 2, mode: 'box' }, 3: { R: HR, b: 1, mode: 'cyl' }, 4: { R: SV, b: 1, mode: 'ball' }, 5: { R: G, b: 1, mode: 'box' } });
      img.px(16, 10, V[5]); img.px(20, 10, V[5]); SIGIL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') img.px(14 + i, 86 + j, G[2]); }); ol(img, OL); return img; },
    () => { const img = new Img(26, 62), sh = new Shape(26, 62); sh.rect(12, 12, 2, 44, 1); sh.poly([[6, 61], [20, 61], [16, 55], [10, 55]], 1); for (const s of [-1, 1]) { sh.line(13, 26, 13 + s * 9, 19, 1, 1); sh.line(13 + s * 9, 19, 13 + s * 9, 12, 1, 1); } for (const x of [4, 13, 22]) sh.rect(x - 2, 10, 5, 2, 2);
      render(img, sh, { 1: { R: HR, b: 2, mode: 'box' }, 2: { R: G, b: 2, mode: 'box' } }); ol(img, OL); for (const x of [3, 12, 21]) { for (let j = 0; j < 6; j++) { img.px(x, 9 - j, HR[1]); img.px(x + 1, 9 - j, HR[2]); } flame(img, x + 1, 3, 6, V); } return { img, light: [0, -54] }; },
    () => { const img = new Img(22, 34), sh = new Shape(22, 34); sh.poly([[7, 2], [15, 2], [14, 6], [20, 14], [19, 24], [14, 30], [8, 30], [3, 24], [2, 14], [8, 6]], 1); sh.rect(6, 30, 10, 4, 2); sh.rect(5, 0, 12, 3, 2);   // a black urn, gold bands
      render(img, sh, { 1: { R: HR, b: 1, mode: 'cyl' }, 2: { R: G, b: 2, mode: 'box' } }); for (const y of [12, 22]) for (let x = 2; x < 21; x++) if (img.get(x, y) >>> 24) img.px(x, y, G[x > 12 ? 3 : 2]); ol(img, OL); return img; },
    () => { const img = new Img(24, 64), sh = new Shape(24, 64); sh.rect(7, 26, 10, 34, 1); sh.rect(4, 58, 16, 6, 2); sh.rect(4, 24, 16, 3, 2); sh.poly([[6, 24], [18, 24], [15, 20], [9, 20]], 2);   // a pillar and the orb that hangs over it
      render(img, sh, { 1: { R: SV, b: 1, mode: 'cyl' }, 2: { R: G, b: 1, mode: 'box' } }); const o = new Shape(24, 64); o.ell(12, 10, 7, 7, 1); render(img, o, { 1: { R: V, b: 3, mode: 'ball' } }); ol(img, OL); return { img, light: [0, -54] }; },
  ];
  const hangs = [
    () => chandelier({ w: 40, n: 5, R: HR, cup: G, wax: HR, violet: V }),
    () => hangBanner({ w: 16, h: 48, ramp: V, trim: G, device: (img, cx, y) => SIGIL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') img.px(cx - 4 + i, y + j, G[i > 4 ? 4 : 3]); }) }),
  ];
  return { fill, back, edges, ledges, stairs, doors, cols, crack, crumble, feats, hangs, fog: HR[0], lit: G[4] };
};

// ================================================================ assembly
export const THEMES = ['cloister', 'undercroft', 'chapel', 'stacks', 'lab', 'aqueduct', 'ossuary', 'armoury', 'conservatory', 'menagerie', 'mirrors', 'foundry', 'clock', 'observatory', 'ramparts', 'oubliette', 'keep', 'spire'];
const OUTDOOR = new Set(['ramparts']);
const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
// grid frames keep their full size (fill and back tile by it, edge strips sit on the cell): no trim
const put = (a, name, img, ox = 0, oy = 0) => { a.items.push({ name, img, ox, oy, meta: {} }); };
export function bakeTheme(id) {
  const t = TH[id](), a = new Atlas(256);
  put(a, 'fill', t.fill); put(a, 'back', t.back);
  for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(a, k, t.edges[k]);
  for (const k of ['pl', 'pm', 'pr', 'p1']) put(a, k, t.ledges[k]);
  put(a, 'up', t.stairs.up); put(a, 'dn', t.stairs.dn);
  put(a, 'doorW', t.doors.doorW, 0, DOOR.H); put(a, 'doorE', t.doors.doorE, DOOR.W, DOOR.H);
  put(a, 'col', t.cols.col); put(a, 'colTop', t.cols.colTop); put(a, 'colBase', t.cols.colBase);
  put(a, 'crack', t.crack); put(a, 'crumble', t.crumble);
  t.feats.forEach((f, i) => { const r = f(), img = r.img || r; a.add('feat' + i, img, { ox: img.w >> 1, oy: img.h, ...(r.light ? { light: r.light } : {}) }); });
  (t.hangs || []).forEach((f, i) => { const r = f(), img = r.img || r; a.add('hang' + i, img, { ox: img.w >> 1, oy: 0, ...(r.light ? { light: r.light } : {}) }); });
  // more kinds of ledge (tools/art/plats.mjs): frames q<i>l, m, a, c, r, s, their top row the walking line, and the chain some hang by
  const kinds = PLATS[id] ? PLATS[id]() : [];
  kinds.forEach((kd, i) => { const fr = cutPlat(kd); for (const k of ['l', 'm', 'a', 'c', 'r', 's']) put(a, 'q' + i + k, fr[k]); });
  if (kinds.some((kd) => kd.chain)) put(a, 'qchain', chainTile(CHAIN[id]));
  return { atlas: a, meta: { outdoor: OUTDOOR.has(id), fog: hex(t.fog), lit: hex(t.lit), feats: t.feats.length, hangs: (t.hangs || []).length, ...(kinds.length ? { plats: kinds.map((kd) => ({ deep: Math.ceil(kd.h / 16), ...(kd.chain ? { chain: 1 } : {}) })) } : {}) } };
}
export function bakeTiles(only) { const out = {}; for (const id of only || THEMES) if (TH[id]) out[id] = bakeTheme(id); return out; }
// ================================================================ gates and fittings (one atlas shared by every area)
// Sizes are exact (the runtime sizes the barrier by them): every frame is stored untrimmed with its origin.
// Fittings carry their own dark rims instead of an outline, so nothing spills past the cell.
const box2 = (img, x, y, w, h, R, b) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? 2 : i === w - 1 ? 1 : j === h - 1 ? -1 : i === 0 ? -1 : 0))); };
const barV = (img, x, y0, y1, R, b) => { for (let y = y0; y < y1; y++) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 1)); } };
const bolt = (img, x, y, R, b) => { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); };
// an iron grille that shuts a passage: frame, four bars, two flat straps riveted at the crossings
function gGrate() { const img = new Img(16, 64), R = E.iron, RU = HP.rust;
  for (const x of [3, 7, 11]) barV(img, x, 3, 60, R, 3);
  for (const y of [20, 40]) for (let x = 2; x < 14; x++) { img.px(x, y, R[x > 8 ? 4 : 3]); img.px(x, y + 1, R[1]); }
  for (const y of [20, 40]) for (const x of [3, 7, 11]) { img.px(x + 1, y, R[5]); }
  for (let y = 0; y < 64; y++) { img.px(0, y, R[1]); img.px(1, y, R[2]); img.px(14, y, R[3]); img.px(15, y, R[2]); }
  box2(img, 0, 0, 16, 4, R, 2); box2(img, 0, 60, 16, 4, R, 1);
  for (const [x, y] of [[2, 61], [9, 62], [12, 57], [4, 44]]) { img.px(x, y, RU[1]); img.px(x + 1, y, RU[1]); img.px(x, y + 1, RU[0]); }
  return img; }
// a portcullis: oak lattice bolted with iron, iron-shod points at the foot. It fills a doorway to its lintel (DOOR.OPEN)
function gPortc() { const H = DOOR.OPEN, img = new Img(16, H), W = E.wood, R = E.iron;
  for (const [x0, w] of [[0, 3], [6, 4], [13, 3]]) for (let y = 0; y < H - 8; y++) for (let i = 0; i < w; i++) img.px(x0 + i, y, W[i === 0 ? 1 : i === w - 1 ? 3 : 2]);
  for (const y0 of [0, 20, 40]) for (let x = 0; x < 16; x++) { img.px(x, y0, W[x > 9 ? 4 : 3]); img.px(x, y0 + 1, W[2]); img.px(x, y0 + 2, W[1]); img.px(x, y0 + 3, W[0]); }
  for (const y0 of [0, 20, 40]) for (const x of [1, 7, 14]) bolt(img, x - (x === 14 ? 1 : 0), y0 + 1, R, 3);
  for (const [x0, w] of [[0, 3], [6, 4], [13, 3]]) { const cx = x0 + w / 2;
    for (let y = H - 12; y < H; y++) { const hw = y < H - 8 ? w / 2 + 0.01 : (w / 2) * (1 - (y - (H - 8)) / 8.5); for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) img.px(x, y, R[y < H - 10 ? (y === H - 12 ? 4 : 1) : x + 0.5 > cx ? 3 : 2]); } }
  return img; }
// the gaol's seal: a black iron double gate under a round head, the leaves locked together by a great box lock
function gSealGaol() { const img = new Img(32, 80), R = E.iron, B = E.bronze;
  const inArch = (x, y, r) => y >= 16 || Math.hypot(x + 0.5 - 16, y + 0.5 - 16) < r;
  for (const x of [5, 10, 20, 25]) for (let y = 0; y < 76; y++) if (inArch(x, y, 15) && inArch(x + 1, y, 15)) { img.px(x, y, R[2]); img.px(x + 1, y, R[3]); }
  for (let y = 0; y < 80; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 16), arch = y < 16 && d < 16 && d >= 13.6, side = y >= 16 && (x < 2 || x > 29), mid = y >= 4 && (x === 15 || x === 16);
    if (arch) img.px(x, y, R[d > 15 ? (x > 16 ? 3 : 1) : (x > 16 ? 2 : 1)]); else if (side) img.px(x, y, R[x === 0 ? 1 : x === 1 ? 2 : x === 30 ? 2 : 3]); else if (mid) img.px(x, y, R[x === 15 ? 1 : 2]); }
  for (const y of [24, 58]) for (let x = 2; x < 30; x++) { img.px(x, y, R[x > 16 ? 3 : 2]); img.px(x, y + 1, R[1]); img.px(x, y + 2, R[0]); }
  box2(img, 0, 76, 32, 4, R, 1);
    // the great lock across the meeting stiles, its keyhole in a bronze escutcheon, a heavy hasp
  box2(img, 9, 36, 14, 16, R, 2); for (const [x, y] of [[10, 37], [20, 37], [10, 49], [20, 49]]) bolt(img, x, y, R, 3);
  for (let y = 40; y < 48; y++) for (let x = 13; x < 19; x++) img.px(x, y, B[y === 40 ? 5 : x === 18 ? 4 : y === 47 || x === 13 ? 2 : 3]);
  for (const [x, y] of [[15, 42], [16, 42], [15, 43], [16, 43], [15, 44], [16, 44], [15, 45], [16, 45]]) img.px(x, y, y < 44 ? R[0] : (x === 15 ? R[0] : R[0]));
  img.px(14, 43, R[0]); img.px(17, 43, B[1]);
  for (let x = 5; x < 9; x++) { img.px(x, 42, R[3]); img.px(x, 43, R[2]); img.px(x, 44, R[0]); }
  return img; }
// the keep's seal: a black bronze double door under a round head, studded, the bell cast in a roundel across the meeting
function gSealKeep() { const img = new Img(32, 80), B = E.bronze, G = E.gold;
  for (let y = 0; y < 80; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 16); if (y < 16 && d >= 16) continue;
    const rim = y < 16 ? d >= 14 : x < 2 || x > 29, meet = x === 15 || x === 16, panel = (y >= 22 && y < 46 || y >= 52 && y < 72) && ((x >= 4 && x < 13) || (x >= 19 && x < 28));
    let t = 1;
    if (rim) t = y < 16 ? (x > 16 && y < 12 ? 3 : x > 16 ? 2 : 1) : x === 0 ? 0 : x === 1 ? 1 : x === 30 ? 2 : 3;
    else if (meet) t = x === 15 ? 0 : 2;
    else if (panel) { const px0 = x < 16 ? 4 : 19, py0 = y < 48 ? 22 : 52, ph = y < 48 ? 24 : 20; t = y === py0 || x === px0 + 8 ? 0 : y === py0 + ph - 1 || x === px0 ? 3 : 1; }
    else if (x === 12 || x === 13 || x === 27 || x === 28) t = 2;
    if (y >= 76) t = y === 76 ? 3 : y === 79 ? 0 : 1;
    img.px(x, y, B[t]); }
  for (const y of [19, 48, 74]) for (const x of [4, 9, 20, 25]) bolt(img, x, y - 1, B, 3);
  // the roundel and the bell
  for (let y = 21; y < 41; y++) for (let x = 6; x < 26; x++) { const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 31); if (d >= 10) continue; img.px(x, y, d >= 8.7 ? G[(x - 16) - (y - 31) > 2 ? 3 : (x - 16) - (y - 31) > -4 ? 2 : 1] : B[d >= 7.6 ? 0 : 1]); }
  bellDevice(img, 16, 26, G, 2);
  // two drop rings
  for (const cx of [12, 19]) { stamp(img, ['.ab.', 'a..c', 'a..c', '.bc.'], { a: G[1], b: G[2], c: G[3] }, cx - 1, 55); img.px(cx, 53, B[4]); img.px(cx + 1, 53, B[5]); img.px(cx, 54, B[3]); img.px(cx + 1, 54, B[4]); }
  return img; }
// a grapple ring under a ceiling plate (origin top centre)
function gRing() { const img = new Img(16, 16), R = E.iron, B = E.bronze;
  for (let x = 3; x < 13; x++) { img.px(x, 0, R[2]); img.px(x, 1, R[x > 8 ? 3 : 2]); img.px(x, 2, R[1]); }
  for (let y = 2; y < 5; y++) { img.px(7, y, R[2]); img.px(8, y, R[3]); }
  for (let y = 4; y < 16; y++) for (let x = 2; x < 14; x++) { const dx = x + 0.5 - 8, dy = y + 0.5 - 10, d = Math.hypot(dx, dy); if (d >= 5.9 || d < 3.4) continue;
    const l = (dx * 0.62 - dy * 0.78) / d, inner = d < 4.5; let t = 3 + (l > 0.55 ? 2 : l > 0.05 ? 1 : l > -0.5 ? 0 : -1); if (inner) t = 3 + (l > 0.3 ? -1 : l < -0.3 ? 1 : 0); img.px(x, y, B[clamp(t, 1, 6)]); }
  return img; }
// a hanging chain, period 8 (tiles in y)
function gChain() { const img = new Img(4, 16), R = E.iron, rows = ['.bc.', 'abcd', 'a..d', 'abcd', '.bc.', '.ac.', '.ac.', '.bc.'], c = { a: R[1], b: R[2], c: R[3], d: R[4] };
  for (let y = 0; y < 16; y++) stamp(img, [rows[y % 8]], c, 0, y); return img; }
// a reliquary of glass on a gold foot, lit from within: life (red, a heart) and mana (blue, a star)
const HEART = ['.x.x.', 'xxxxx', 'xxxxx', '.xxx.', '..x..'], STAR = ['..x..', '.xxx.', 'xxxxx', '.xxx.', '..x..'];
function gVessel(R, glyph) { const img = new Img(14, 18), G = E.gold, n = R.length - 1;
  for (let y = 4; y < 16; y++) for (let x = 1; x < 13; x++) { const u = (x + 0.5 - 7) / 6, v = (y + 0.5 - 10) / 6, d = u * u + v * v; if (d > 1) continue; img.px(x, y, R[d > 0.8 ? 0 : d > 0.45 ? 1 : 2]); }
  glyph.forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] === 'x') img.px(5 + i, 8 + j, R[i > 2 || j < 1 ? n : n - 1]); });
  for (const [x, y] of [[9, 6], [10, 6], [10, 7]]) img.px(x, y, R[n]);
  for (let x = 3; x < 11; x++) { img.px(x, 3, G[x > 7 ? 4 : 3]); img.px(x, 4, G[1]); }
  for (let x = 5; x < 9; x++) img.px(x, 2, G[x > 6 ? 3 : 2]); img.px(6, 0, G[3]); img.px(7, 0, G[4]); img.px(6, 1, G[2]); img.px(7, 1, G[3]);
  for (let x = 4; x < 10; x++) { img.px(x, 15, G[x > 7 ? 4 : 3]); img.px(x, 16, G[x > 7 ? 2 : 1]); } for (let x = 3; x < 11; x++) img.px(x, 17, G[x > 8 ? 2 : 0]);
  return img; }
// a warp stone: a round arch of pale stone on two steps, runes cut in it glowing, the arch's mouth a slow whirl
const RUNE = ['.xxxx.', 'xx..xx', '..xx..', '..xx..', '.xxxx.', '..xx..', '.x..x.', 'xx..xx'], RUNE2 = ['xx.', '.xx', 'xx.', '.xx', 'xx.'];
function gWarp() { const img = new Img(48, 64), S = E.marble, I = E.ice;
  // the whirl inside the mouth
  for (let y = 16; y < 58; y++) for (let x = 14; x < 34; x++) { if (y < 26 && Math.hypot(x + 0.5 - 24, y + 0.5 - 26) >= 10) continue;
    const dx = (x + 0.5 - 24) / 10, dy = (y + 0.5 - 38) / 19, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx), band = mod(Math.floor(r * 7 - a * 1.1), 3);
    img.px(x, y, I[r < 0.3 ? 3 : band === 0 ? 2 : band === 1 ? 1 : 0]); }
  // posts: blocks 8 tall, lit on their east faces
  for (const x0 of [6, 34]) for (let y = 26; y < 58; y++) for (let i = 0; i < 8; i++) { const ly = mod(y - 26, 8); img.px(x0 + i, y, S[ly === 7 ? 1 : ly === 0 ? 5 : i === 7 ? 4 : i === 0 ? 2 : 3]); }
  // the arch ring in seven voussoirs
  for (let y = 4; y < 26; y++) for (let x = 6; x < 42; x++) { const dx = x + 0.5 - 24, dy = y + 0.5 - 26, d = Math.hypot(dx, dy); if (d >= 18 || d < 10) continue;
    const a = Math.atan2(-dy, dx), k = (a / Math.PI) * 7, joint = Math.abs(k - Math.round(k)) * (d * Math.PI / 7) < 0.6 && Math.round(k) > 0 && Math.round(k) < 7;
    const l = (dx * 0.62 - dy * 0.78) / d; img.px(x, y, joint ? S[1] : S[d >= 17 ? (l > 0.3 ? 5 : 3) : d < 11 ? 2 : (l > 0.4 ? 4 : 3)]); }
  // keystone
  for (let y = 4; y < 18; y++) for (let x = 20; x < 28; x++) img.px(x, y, S[y === 4 ? 6 : x === 27 ? 5 : x === 20 ? 2 : y === 17 ? 2 : 4]);
  RUNE.forEach((row, j) => { for (let i = 0; i < 6; i++) if (row[i] === 'x') img.px(21 + i, 7 + j, I[i > 2 ? 6 : 5]); });
  for (const x0 of [8, 37]) RUNE2.forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] === 'x') img.px(x0 + i, 38 + j, I[i > 1 ? 5 : 4]); });
  // impost blocks and the two steps
  for (const x0 of [5, 33]) box2(img, x0, 24, 10, 3, S, 3);
  box2(img, 3, 57, 42, 3, S, 3); box2(img, 0, 60, 48, 4, S, 2);
  return img; }
// the save altar: a votive plinth of the Vesper bell. An iron yoke stands on the plinth and the bronze bell hangs in it,
// its rim 40 px off the floor; a red altar cloth with the bell in gold, two votive candles on the step, a kneeling-step
// worn hollow in the middle. Warm where the warp stone is cold.
function gSave() { const img = new Img(48, 64), S = E.stone, I = E.iron, B = E.bronze, G = E.gold, C = E.carpet, sh = new Shape(48, 64);
  sh.rect(3, 59, 42, 5, 1);                          // kneeling-step
  sh.rect(7, 53, 34, 6, 2);                          // the plinth's step
  sh.rect(12, 40, 24, 13, 3); sh.rect(10, 37, 28, 3, 4);   // the plinth and its cap
  render(img, sh, { 1: { R: S, b: 3, mode: 'box' }, 2: { R: S, b: 3, mode: 'box' }, 3: { R: S, b: 2, mode: 'box' }, 4: { R: S, b: 3, mode: 'box' } });
  for (let x = 18; x < 30; x++) { img.px(x, 59, S[x > 19 && x < 28 ? 4 : 5]); img.px(x, 60, S[x > 19 && x < 28 ? (x > 24 ? 5 : 4) : 3]); }   // worn smooth by knees: the lit top runs two rows deep
  // the altar cloth over the cap, hanging down the face: folds, gold selvedge, a fringe; the bell on it in gold
  const FD = [0, 1, 1, 0, -1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 1];
  for (let y = 37; y < 51; y++) for (let x = 16; x < 32; x++) { const i = x - 16; let c = idx(C, 2 + FD[i] - (y === 37 ? 0 : 0) + (y === 37 ? 1 : 0)); if (i === 0 || i === 15) c = G[i ? 3 : 2]; if (y === 50) c = (x % 2) ? G[2] : G[1]; img.px(x, y, c); }
  bellDevice(img, 24, 40, G, 3);
  // iron yoke: two posts on the cap, a beam with a crest, a cap on each post end
  for (let y = 5; y < 37; y++) for (const x0 of [11, 35]) { img.px(x0, y, I[2]); img.px(x0 + 1, y, I[4]); }
  for (let x = 9; x < 39; x++) { img.px(x, 4, I[x > 24 ? 5 : 4]); img.px(x, 5, I[3]); img.px(x, 6, I[2]); img.px(x, 7, I[1]); }
  for (let x = 21; x < 27; x++) { img.px(x, 3, I[x > 23 ? 4 : 3]); } for (let x = 22; x < 26; x++) img.px(x, 2, I[x > 23 ? 5 : 4]);
  for (const x0 of [10, 34]) { for (let x = x0; x < x0 + 4; x++) { img.px(x, 35, I[x > x0 + 1 ? 4 : 3]); img.px(x, 36, I[1]); } }
  // the bell: crown loop on the beam, waist, a lit sound-bow, the rim at y 24, the clapper under it
  stamp(img, ['.ab.', 'a..c', '.bc.'], { a: B[2], b: B[3], c: B[5] }, 22, 8);
  const hw = [3, 4, 4, 4, 4, 4, 4, 4.5, 5, 5, 5.5, 6.5, 7.5, 8];   // rows 11..24
  const bs = new Shape(48, 64); hw.forEach((w, j) => bs.rect(Math.round(24 - w), 11 + j, Math.round(2 * w), 1, 1));
  render(img, bs, { 1: { R: B, b: 3, mode: 'cyl', hi: 1, lo: 0, tone: (x, y) => (y === 13 || y === 21 ? 1 : y === 24 ? -1 : 0) } });
  for (let y = 11; y < 25; y++) for (let x = 16; x < 32; x++) { const c = img.get(x, y); if (c >>> 24 && (y === 13 || y === 21) && x > 24) img.px(x, y, G[y === 21 ? 4 : 3]); }
  for (const [x, y, c] of [[23, 25, B[1]], [24, 25, B[3]], [23, 26, B[2]], [24, 26, B[4]]]) img.px(x, y, c);
  // two votive candles in bronze dishes on the step
  for (const x of [8, 38]) { for (let i = -1; i < 3; i++) img.px(x + i, 52, B[i > 0 ? 4 : 3]); candle(img, x, 52, 5); }
  ol(img, I[0]);
  return img; }
export function bakeGates() { const a = new Atlas(512);
  put(a, 'grate', gGrate(), 8, 64); put(a, 'portc', gPortc(), 8, DOOR.OPEN);
  put(a, 'sealGaol', gSealGaol(), 16, 80); put(a, 'sealKeep', gSealKeep(), 16, 80);
  put(a, 'ring', gRing(), 8, 0); put(a, 'chain', gChain(), 0, 0);
  put(a, 'vesselL', gVessel(E.glassR, HEART), 7, 18); put(a, 'vesselM', gVessel(E.glass, STAR), 7, 18);
  for (const f of shrineFrames()) put(a, f.name, f.img, f.ox, f.oy);   // the Heartfont and the Wayring (tools/art/shrines.mjs)
  return { atlas: a, meta: {} }; }
// the pieces, for the tilesets of the lands on the way to the castle (tools/art/phobos/)
export { Tex, courses, bond, coursedP, cells, weather, paint, vary3, wpx, Shape, render, stamp, ol, edgeSet, ledgeSet, stairSet, doorSet, colSet, crackTile, crumbleTile, strut, corbel, ironL, chainV, chainS, flame, candle, brazier, chandelier, hangBanner, archWindow, nightView, barrelUp, caskEnd, crate, skull, boneH, shield, up, dn, put, H128 };

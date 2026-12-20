// The Gallowswood's painting kit: ramps, bark, limbs, leaf masses, stones, timber and warm light, shared by its
// tileset (woods.mjs), its trees (woods_trees.mjs), its set pieces (woods_props.mjs) and its skies (woods_sky.mjs).
// Rules (docs/ART_BIBLE.md): master ramps only, one light (the moon, upper right), hard bands, texture in clusters,
// nothing rotated or scaled, no blending (dither only). Fire and lantern light is warm, close to its flame and clipped
// to the thing it falls on (`warm`).
import { Img, hash, rng, clamp, lerp, bayer } from './px.mjs';
import { ENV as E, FOES_BEASTS_RAW as FB, ZOMBIE as Z, PHOBOS as PH, PHOBOS_B2 as P2, FOES_DEAD_RAW as FD } from './palette.mjs';
import { idx, cylTone, shifter } from './env.mjs';
import { LIGHT } from './rig.mjs';

export { idx, cylTone, LIGHT };
export const mod = (a, n) => ((a % n) + n) % n;
export const EA = E.earth, GR = E.grass, ST = E.stone, WD = E.wood, IR = E.iron, BK = FB.bark, LF = FB.leaf, RT = FB.root, MO = FB.mold, CL = E.cloud, MN = E.moon, SKY = E.sky;
export const OLV = FB.stem, BIR = FD.boneAsh, YEW = P2.hedge, CHAR = PH.char, ASH = PH.ash, GRAVE = PH.grave, AUT = PH.plague, ROPE = PH.rope, GROT = FB.grot, BONE = Z.bone, RAG = Z.ragB, DIRT = Z.dirt, FLAME = E.flame, EMB = FB.ember, HEATH = FB.violet, THATCH = FD.hemp, LICH = FB.lichen, WAT = E.water, CROW = FB.crow, HIDE = FB.boar, WOLF = FB.wolf, FUNG = FB.gill, CAP = FB.cap, SACK = FD.sack;
// the night's foliage: the deep leaf ramp, the moonlit grass green on the lit side
export const FOL = [LF[0], LF[1], LF[2], LF[3], LF[4], GR[4]];
export const OL = BK[0];
// timber by night: the bark ramp (cool); firelight turns it to the warm wood ramp (`warm`)
export const NW = [BK[0], BK[1], BK[2], BK[3], BK[4], BK[5]];
export const outline = (img, c = OL) => img.outline(c);

// ---------------------------------------------------------------- warm light
// Fire and lantern light on a picture: every pixel within reach of the flame moves up its own ramp (two hard bands,
// their edges stepped in 4 px blocks, never a compass line) and takes its warm cousin's colour. Only the picture's own
// pixels change, so the light ends where the thing ends.
const LAMPSTONE = [EA[0], EA[1], EA[2], EA[3], EA[4], EA[5], WD[4], WD[5]];
const SH = shifter([ST, GR, BK, MO, EA, WD, RT, LF, OLV, IR, THATCH, RAG, BONE, GROT, ROPE, HIDE, WOLF, SACK, CHAR, ASH, GRAVE, BIR, AUT, YEW, DIRT, LAMPSTONE]);
const WARMS = [{ from: ST, to: LAMPSTONE }, { from: GR, to: OLV }, { from: BK, to: WD }, { from: MO, to: OLV }, { from: GROT, to: [EA[1], EA[2], EA[3], EA[4], EA[5], WD[4], WD[5], THATCH[5]] }, { from: LF, to: [OLV[0], OLV[1], OLV[2], OLV[3], OLV[4], OLV[5], OLV[5], OLV[5]] }, { from: GRAVE, to: OLV }, { from: ASH, to: [EA[1], EA[2], EA[3], EA[4], EA[5], WD[5]] }];
export function warm(img, cx, cy, r, o = {}) {
  const sy = o.sy ?? 1, core = r * (o.core ?? 0.5);
  for (let y = Math.max(0, Math.floor(cy - r * sy)); y < Math.min(img.h, cy + r * sy); y++) for (let x = Math.max(0, Math.floor(cx - r)); x < Math.min(img.w, cx + r); x++) {
    const c = img.d[y * img.w + x]; if (!(c >>> 24)) continue; if (o.only && !o.only(x, y)) continue;
    const d = Math.hypot((x >> 2) * 4 + 2 - cx, ((y >> 2) * 4 + 2 - cy) / sy); if (d > r) continue;
    img.d[y * img.w + x] = SH(c, d <= core ? 2 : 1, WARMS);
  }
  return img;
}
// a dithered veil (transparency only): fn(x, y) -> 0..1 how dense, c the one colour
export function veilImg(img, c, fn) { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const d = fn(x, y); if (d > 0 && bayer(x, y) < d) img.px(x, y, c); } return img; }

// ---------------------------------------------------------------- bark
// A trunk from y0 down to y1 centred on cx: w wide at the top, wb at the foot (o.wf(v) may shape it instead), o.lean(v)
// bends it. o.style: 'oak' deep furrows in long runs; 'pine' plates; 'birch' white with black lenticels and a dark
// foot; 'yew' fluted (its flutes one skeleton in every piece, as bark()'s fissures); 'alder' dark with moss on the moon
// side; 'char' burnt black, cracked. The moon rims the east edge. o.phase: where in the bark's 32-row skeleton y0 falls.
export function trunk(img, cx, y0, y1, w, o = {}) {
  const st = o.style || 'oak', seed = o.seed || 1, wb = o.wb ?? w;
  const R = o.R || { oak: BK, pine: WD, birch: BIR, yew: RT, alder: BK, char: CHAR }[st], b = o.b ?? { oak: 2, pine: 2, birch: 3, yew: 2, alder: 1, char: 1 }[st];
  for (let y = y0; y < y1; y++) {
    const v = (y - y0) / Math.max(1, y1 - y0 - 1), ww = o.wf ? o.wf(v) : lerp(w, wb, Math.pow(v, 3)), lean = o.lean ? o.lean(v) : 0, x0 = Math.round(cx - ww / 2 + lean), x1 = Math.round(cx + ww / 2 + lean);
    for (let x = x0; x < x1; x++) {
      const u = (x - x0 + 0.5) / (x1 - x0), k = x - x0; let t = b + cylTone(u), c = 0;
      if (st === 'oak' || st === 'alder' || st === 'pine' || st === 'char') { const q = bark(st, k, y + (o.phase ?? 0), x1 - x0, seed); t += q.t; if (q.c === 'moss' && u > 0.45) c = idx(MO, 2 + (u > 0.7 ? 1 : 0)); }
      else if (st === 'birch') { if (v > 0.86) { t = 1 + (u > 0.6 ? 1 : 0) - (hash(k >> 1, y >> 2, seed) < 0.35 ? 1 : 0); } else { const m = birchMark(y, seed);
          if (m && k >= Math.floor(m[0] * (x1 - x0 - 3)) && k < Math.floor(m[0] * (x1 - x0 - 3)) + Math.max(2, Math.round(m[1] * (x1 - x0)))) t = 0; else if (hash(y, 11, seed) > 0.93 && u > 0.2 && u < 0.7) t -= 1; } }
      else if (st === 'yew') { const ph = (((y + (o.phase ?? 0)) % 32) + 32) % 32, fl = (((u * 2.8 + Math.sin((ph / 32) * 6.283) * 0.025 + Math.sin((Math.PI * ph) / 32) * (hash(seed, 1, 5) - 0.5) * 0.4 + Math.sin((Math.PI * ph) / 16) * (hash(seed, 2, 5) - 0.5) * 0.12) % 1) + 1) % 1; t = b + (fl < 0.14 ? -2 : fl < 0.34 ? -1 : fl < 0.7 ? 0 : fl < 0.9 ? 1 : -1) + (u > 0.7 ? 1 : u < 0.15 ? -1 : 0); if (hash(k >> 1, y >> 3, seed) > 0.9) t -= 1; }
      c = c || idx(R, t);
      if (x === x1 - 1 && o.rim !== false) c = st === 'birch' ? BIR[5] : (y + seed) % 7 < 5 ? CL[3] : CL[2];
      if (x === x0) c = idx(R, st === 'birch' && v <= 0.86 ? 1 : b - 2);
      img.px(x, y, c);
    }
  }
}
// Bark as it grows: ridges split by fissures that run up the bole, wander and now and then meet. The fissures are a
// skeleton shared by every piece of one kind of trunk (the room stacks tkM pieces in any order, tkB under them, tkT
// over): each fissure keeps to the same place every 32 rows, and a piece's own wander (sin of pi y / 32) is nothing at
// the rows where pieces meet. A fissure is the darkest; the ridge's west flank beside it sits in shadow, its east flank
// takes the moon; a ridge is broken across into plates (a dark crack, the top of the plate under it lit), the pine's
// into many, the oak's into long ones, the alder's hardly at all. Returns the step to add, and 'moss' where it grows.
const BARK = { oak: { n: 5.5, wob: 0.5, env: 6, core: 1.1, br: 0.5, brk: 14 }, alder: { n: 8, wob: 0.4, env: 4, core: 0.6, br: 0.18, brk: 20, moss: true }, pine: { n: 7, wob: 0.4, env: 3, core: 0.6, br: 0.9, brk: 9 }, char: { n: 4.5, wob: 0.5, env: 5, core: 0.8, br: 0.85, brk: 8 } };
export function bark(st, k, y, W, seed) {
  const B = BARK[st], n = Math.max(2, Math.round(W / B.n)), ph = ((y % 32) + 32) % 32, sk = st.length * 17 + 3, env = Math.sin((Math.PI * ph) / 32);
  let best = 1e9, bi = 0, side = 0;
  for (let i = -1; i <= n; i++) { const fx = ((i + 0.5 + (hash(i, 1, sk) - 0.5) * 0.5) / n) * W + Math.sin((ph / 32) * 6.283 + hash(i, 2, sk) * 6.283) * B.wob + env * (hash(i, 3, seed) - 0.5) * B.env + Math.sin((Math.PI * ph) / 16) * env * (hash(i, 7, seed) - 0.5) * 2, d = k - fx;
    if (Math.abs(d) < Math.abs(best)) { best = d; bi = i; } }
  const ad = Math.abs(best); let t = 0;
  const core = B.core * (k > W * 0.2 && k < W * 0.85 ? 1 : 0.6); if (ad < core) t = -2; else if (ad < core + 1) t = best > 0 ? -1 : 1;   // the fissure; the shadowed west flank of the ridge east of it, the lit east flank of the ridge west of it
  // the ridge this pixel is on: between fissure bi and the next one on its side
  const ridge = best > 0 ? bi : bi - 1;
  if (ad >= core) { const cyc = B.brk + Math.floor(hash(ridge, 4, seed) * B.brk), off = Math.floor(hash(ridge, 5, seed) * cyc), yy = ph + off, ry = ((yy % cyc) + cyc) % cyc;
    const breaks = hash(ridge, Math.floor(yy / cyc), seed + 9) < B.br && ph > 1 && ph < 30;
    if (breaks && ry === 0) t = -1; else if (breaks && ry === 1 && t < 1) t += 1;
    if (st === 'pine' && hash(ridge, Math.floor(yy / cyc), seed + 4) > 0.75 && t === 0) t = -1; }
  // moss in patches of no shape (a value noise on cells three pixels by four, wrapping every 32 rows), heavier on the
  // west side away from the moon; where pieces meet every piece has the same patches (sk), between them its own (seed)
  if (!B.moss || ad <= core + 0.6) return { t, c: 0 };
  const mn = (sd) => { const fx = k / 4, fy = ph / 5.333, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, s = (q) => q * q * (3 - 2 * q), h = (a, b) => hash(a, ((b % 6) + 6) % 6, sd);
    return (h(i, j) * (1 - s(u)) + h(i + 1, j) * s(u)) * (1 - s(v)) + (h(i, j + 1) * (1 - s(u)) + h(i + 1, j + 1) * s(u)) * s(v); };
  const m = mn(sk + 6) * (1 - env) + mn(seed + 6) * env + (0.5 - k / W) * 0.35;
  return { t, c: m > 0.6 ? "moss" : 0 };
}
// a knot: a dark eye, its lower lip lit
export function knot(img, x, y, R = BK, b = 2) { for (const [i, j, t] of [[0, 0, -2], [1, 0, -2], [0, 1, -1], [1, 1, -2], [-1, 0, 0], [2, 0, 1], [0, 2, 1], [1, 2, 1], [0, -1, 0], [1, -1, 0]]) img.px(x + i, y + j, idx(R, b + t)); }
// a limb along a polyline, w0 wide at its root and w1 at its tip: lit along its top, dark under (rasterised where it
// lies, never a turned bitmap). o.rim: a moon rim along the top of the thick part.
// a birch's black marks: at rows of no rhythm (none closer than four rows to the last, the most of them five to
// twelve apart), one row or two, each its own start across the stem and its own length. [start, length] as parts of
// the stem's width, or null
export function birchMark(y, seed) { const on = (q) => hash(q, 7, seed) > 0.84 && !(hash(q - 1, 7, seed) > 0.84) && !(hash(q - 2, 7, seed) > 0.84) && !(hash(q - 3, 7, seed) > 0.84);
  for (let d = 0; d < 2; d++) { const q = y - d; if (on(q)) return d === 1 && hash(q, 8, seed) < 0.5 ? null : [hash(q, 9, seed), 0.25 + hash(q, 10, seed) * 0.6]; }
  return null; }
export function branch(img, pts, w0, w1, o = {}) {
  const R = o.R || BK, b = o.b ?? 2; let total = 0; const L = []; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); total += l; }
  let acc = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(1, Math.ceil(L[i] * 2));
    for (let s = 0; s <= n; s++) { const t = s / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, r = lerp(w0, w1, (acc + L[i] * t) / total) / 2;
      if (r < 0.8) { img.px(Math.round(x), Math.round(y), idx(R, b)); if (r > 0.55) img.px(Math.round(x), Math.round(y) + 1, idx(R, b - 1)); continue; }
      for (let dy = -Math.ceil(r); dy <= Math.ceil(r); dy++) for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) { if (dx * dx + dy * dy > r * r + 0.3) continue; const q = dy / r;
        img.px(Math.round(x) + dx, Math.round(y) + dy, idx(R, b + (q < -0.72 ? (o.rim ? 2 : 1) : q < -0.3 ? 1 : q > 0.72 ? -2 : q > 0.3 ? -1 : 0))); } }
    acc += L[i]; }
}
// root toes spreading from the foot of a bole of width w standing at (cx, yb). o.ext [west, east]: how far from cx a toe
// may reach on each side (a tree at the brow of a bank keeps its toes on its own ground). o.fall [{ s, at, run }]: on
// side s (-1 west, 1 east) the ground falls away at 45 degrees from `at` px out, and a root goes down it for `run` px,
// lying on the slope (the picture must be `run` rows deeper than its foot; the slope's own turf closes over its belly).
export function roots(img, cx, yb, w, o = {}) {
  const R = o.R || BK, b = o.b ?? 2, r = rng((o.seed || 1) * 7 + 3), n = o.n ?? 2, ext = o.ext || [1e9, 1e9];
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) { let len = (o.len ?? 22) * (0.7 + r() * 0.7) + k * 9; const x0 = cx + s * w * (0.2 + k * 0.12), y0 = yb - (o.rise ?? 22) + k * 7, lim = ext[s < 0 ? 0 : 1] - Math.abs(x0 - cx);
    if (lim < 4) continue; len = Math.min(len, lim);
    branch(img, [[x0, y0], [x0 + s * len * 0.45, yb - 8 + k * 2], [x0 + s * len, yb + 1]], 10 - k * 2, 3, { R, b: b + (s > 0 ? 0 : -1) }); }
  for (const { s, at, run } of o.fall || []) { const gl = yb - 2, x = cx + s * at;
    branch(img, [[x - s * Math.min(14, at * 0.6), gl - 9], [x - s * 2, gl - 3], [x + s * 6, gl + 3], [x + s * run, gl + run - 2]], 8, 2.4, { R, b: b + (s > 0 ? 0 : -1) });
    if (run > 20) branch(img, [[x + s * run * 0.45, gl + run * 0.45 - 3], [x + s * run * 0.7, gl + run * 0.45 + 3], [x + s * (run * 0.7 + 4), gl + run * 0.7 + 4]], 3.4, 1.4, { R, b: b - 1 }); }
}

// ---------------------------------------------------------------- leaves
// A mass of leaves: clumps round a centre. The mass as a whole takes the moon on its upper right and goes dark at its
// lower left and belly; each clump adds its own lit crest and shadowed foot, so the form reads before the texture.
export function mass(img, cx, cy, rx, ry, seed, o = {}) {
  const r = rng(seed), size = o.size ?? 5, n = o.n ?? Math.round((rx * ry) / (size * 7)), R = o.R || FOL, b = o.b ?? 2, clumps = [];
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()); clumps.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d * (o.flat && Math.sin(a) > 0 ? 0.55 : 1), size * (0.8 + r() * 0.9), size * (0.6 + r() * 0.6)]); }
  clumps.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  for (const [x, y, ax, ay] of clumps) img.ellipse(x, y, ax, ay, (px, py, u, v) => {
    const U = (px - cx) / rx, V = (py - cy) / ry, Lm = U * LIGHT[0] + V * LIGHT[1], l = u * LIGHT[0] + v * LIGHT[1];
    let t = b + (Lm > 0.42 ? 1 : Lm < -0.3 ? -1 : 0) + (l > 0.5 ? 1 : l < -0.45 ? -1 : 0) - (V > 0.6 ? 1 : 0);
    if (o.lift) t += o.lift(U, V);
    return idx(R, t);
  });
}
// the older clump mass (every clump lit alike): used for small sprays
export function leaves(img, cx, cy, rx, ry, seed, o = {}) {
  const r = rng(seed), n = o.n ?? Math.round((rx * ry) / 40), R = o.R || FOL, b = o.b ?? 2, clumps = [];
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()); clumps.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, 4 + r() * (o.size ?? 5), 3 + r() * (o.size ?? 5) * 0.7]); }
  clumps.sort((p, q) => p[1] - q[1] || p[0] - q[0]);
  for (const [x, y, ax, ay] of clumps) img.ellipse(x, y, ax, ay, (px, py, u, v) => {
    const l = u * LIGHT[0] + v * LIGHT[1], edge = u * u + v * v > 0.62;
    let t = b + (l > 0.45 ? 2 : l > 0.05 ? 1 : l < -0.5 ? -1 : 0) - (v > 0.55 ? 1 : 0);
    if (edge && l < 0) t -= 1; if (o.lift) t += o.lift((px - cx) / rx, (py - cy) / ry);
    return idx(R, t);
  });
}
// leaf clusters breaking the rim of a mass: small clumps (never single pixels) set round its edge
export function fringe(img, cx, cy, rx, ry, seed, o = {}) {
  const r = rng(seed), n = o.n ?? Math.round((rx + ry) / 2.5), R = o.R || FOL, b = o.b ?? 2;
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = 0.9 + r() * 0.24, x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, s = (o.s ?? 2.4) + r() * 1.8, ca = Math.cos(a), sa = Math.sin(a);
    if (o.top === false && sa < -0.3) continue;
    img.ellipse(x, y, s, s * 0.72, (px, py, u, v) => { const l = (u + ca * 0.6) * LIGHT[0] + (v + sa * 0.6) * LIGHT[1]; return idx(R, b + (l > 0.55 ? 2 : l > 0.05 ? 1 : l < -0.6 ? -1 : 0) - (sa > 0.6 ? 1 : 0)); }); }
}
// ragged tips hung under whatever is painted: in clumps three wide, the column's lowest leaf carried down
export function hang(img, seed, R = FOL, b = 0, len = 6, ymax = 1e9) {   // ymax: nothing hangs under what ends below it (a bole's foot, its roots)
  for (let x = 0; x < img.w; x++) { let yb = -1; for (let y = img.h - 1; y >= 0; y--) if (img.a(x, y)) { yb = y; break; } if (yb < 0 || yb > ymax) continue;
    const h = Math.floor(hash(Math.floor(x / 3), 3, seed) * len); for (let j = 1; j <= h; j++) img.px(x, yb + j, idx(R, b - (j > h - 2 ? 1 : 0))); }
}
// a lobe of crown with its rim broken
export function lobe(img, x, y, rx, ry, seed, o = {}) { mass(img, x, y, rx, ry, seed, o); fringe(img, x, y, rx, ry, seed + 31, { R: o.R, b: o.b, n: o.fr, top: o.top }); }
// a curtain of hanging withies (a willow): strands two pixels wide from y0(x) down, their tips lit
export function withies(img, x0, x1, top, len, seed, o = {}) {
  const R = o.R || MO, b = o.b ?? 3;
  for (let x = x0; x < x1; x += 3) { const k = Math.floor(x / 3), h = hash(k, 0, seed); if (h < (o.gap ?? 0.18)) continue; const y0 = top(x), L = Math.round(len(x) * (0.55 + hash(k, 1, seed) * 0.45)), sway = (hash(k, 2, seed) - 0.5) * 5;
    for (let j = 0; j < L; j++) { const xx = Math.round(x + Math.sin(j / 17 + k) * 1.2 + sway * (j / L)), v = j / L, t = b + (v < 0.12 ? 1 : 0) - (v > 0.82 ? 1 : 0) - (k % 3 === 0 ? 1 : 0);
      img.px(xx, y0 + j, idx(R, t)); if (j % 5 < 3 && j < L - 3) img.px(xx + 1, y0 + j, idx(R, t + (k % 2 ? 1 : -1))); }
    if (h > 0.5) { const xx = Math.round(x + sway); img.px(xx, y0 + L, idx(R, b + 1)); img.px(xx + 1, y0 + L - 1, idx(R, b + 2)); } }
}

// ---------------------------------------------------------------- stone
// a stone with a flat-faced, chipped silhouette (a hull), lit from the upper right; moss over its top
export function boulder(img, x0, y0, w, h, seed, o = {}) {
  const r = rng(seed), pts = [], n = o.n ?? 9, R = o.R || ST, b = o.b ?? 3, MR = o.MR || MO;
  for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI, k = (o.k ?? 0.82) + r() * (1 - (o.k ?? 0.82)); pts.push([x0 + w / 2 + Math.cos(a) * (w / 2) * k, y0 + h * 0.55 + Math.sin(a) * h * 0.55 * k]); }
  // The Sallowrun stones have a flat tread across the entire solid tile span.
  // Keep the weathered facets below the lip and a pixel for the outline above it.
  if (o.tread) {
    const d = Math.min(10,h/3);
    pts.splice(2,n-4,[x0+2,y0+d],[x0,y0+4],[x0+1,y0+1],
      [x0+w-1,y0+1],[x0+w,y0+5],[x0+w-2,y0+d+2]);
  }
  pts.push([x0 + w, y0 + h], [x0, y0 + h]);
  const m = new Img(img.w, img.h); m.poly(pts, 1);
  const A = (x, y) => m.get(x, y);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!A(x, y)) continue;
    const u = (x - x0) / w, v = (y - y0) / h, face = Math.floor((u * 3 + hash(Math.floor(u * 3), 1, seed) * 0.6)); let t = b + (face >= 2 ? 1 : face === 0 ? -1 : 0) - (v > 0.7 ? 1 : 0);
    if (!A(x, y - 1)) t += 2; else if (!A(x + 1, y)) t += 1; else if (!A(x - 1, y)) t -= 1;
    const stn = fbm(x, y, 7, seed + 5); if (stn < 0.3 && v > 0.15) t -= 1; else if (stn > 0.72 && u > 0.4) t += 1;   // stains and paler beds in the stone
    if (hash(x, y, seed + 6) > 0.95) t -= 1; else if (hash(x, y - 1, seed + 6) > 0.95 && v > 0.1) t += 1;   // pits, the lower lip of each lit
    let c = idx(R, t);
    if (o.moss !== false && (!A(x, y - 1) || !A(x, y - 2) || (!A(x, y - 3) && hash(x >> 1, 0, seed) > 0.4)) && u > 0.12) c = idx(MR, !A(x, y - 1) ? 5 : 3);
    img.px(x, y, c); }
}
// ---------------------------------------------------------------- surfaces (the set pieces' materials)
// smooth value noise, 0..1, on cells of c px (patches with no grid in them), and three octaves of it
export function vnoise(x, y, c, seed) { const fx = x / c, fy = y / c, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, s = (q) => q * q * (3 - 2 * q), h = (a, b) => hash(a, b, seed);
  return (h(i, j) * (1 - s(u)) + h(i + 1, j) * s(u)) * (1 - s(v)) + (h(i, j + 1) * (1 - s(u)) + h(i + 1, j + 1) * s(u)) * s(v); }
export const fbm = (x, y, c, seed) => vnoise(x, y, c, seed) * 0.55 + vnoise(x, y, c / 2, seed + 7) * 0.3 + vnoise(x, y, c / 4, seed + 13) * 0.15;
// the moon on a rounded surface whose normal is (nx, ny, nz) (ny down): -1..1, lit from the upper right and toward the eye
const LMx = 0.5, LMy = -0.62, LMz = 0.6, LMn = Math.hypot(LMx, LMy, LMz);
export const moonOn = (nx, ny, nz) => (nx * LMx + ny * LMy + nz * LMz) / LMn;
// the normal of a dome (an ellipse's upper half seen side on) at its normalised (u, v)
export const domeN = (u, v) => { const z = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return [u, v, z]; };
// Weathered stone, a pixel of a slab whose face runs u 0..1 west to east (the moon on its east planes): planes that
// meet at edges that wander, broad stains in the stone (no grid), pitting with the lip under each pit lit, and lichen
// in rosettes, their rims paler. Returns a colour, or the step to add with o.step.
export function stoneAt(x, y, u, seed, o = {}) {
  const R = o.R || ST, b = o.b ?? 3, w = (fbm(0, y, 18, seed + 3) - 0.5) * 0.22, uu = u + w;
  let t = b + (uu > 0.66 ? 1 : uu < 0.18 ? -1 : 0) + (uu > 0.9 ? 1 : 0);
  const st = fbm(x, y, 11, seed); if (st < 0.32) t -= 1; else if (st > 0.7 && uu > 0.4) t += 1;   // stains, and the stone's paler beds
  const pit = hash(x, y, seed + 17); if (pit > 0.955) t -= 2; else if (hash(x, y - 1, seed + 17) > 0.955) t += 1;   // a pit, its lower lip lit
  if (o.lichen !== false) { const l = fbm(x, y, 6, seed + 29); if (l > 0.66 && uu > 0.22) return idx(o.LR || LICH, l > 0.71 ? 1 + (uu > 0.6 ? 1 : 0) : 2 + (uu > 0.6 ? 1 : 0)); }
  return idx(R, t); }
// a standing stone: a tall slab with a slant top and a leaning line, faces in planes, cracks down it, lichen, the
// grass and earth darkening its foot, its top and its east edge taking the moon
export function menhir(img, cx, yb, w, h, seed, o = {}) {
  const R = o.R || ST, b = o.b ?? 3, r = rng(seed), lean = o.lean ?? (r() - 0.5) * 0.16, slant = (r() - 0.5) * 0.5, sh = 4 + r() * 6;
  const m = new Img(img.w, img.h), U = new Float32Array(img.w * img.h);
  for (let j = 0; j < h; j++) { const y = yb - 1 - j, v = j / h, ww = w * (0.78 + 0.22 * (1 - v) - (v > 0.9 ? (v - 0.9) * 2.4 : 0)) + (fbm(0, j, 9, seed) - 0.5) * 3, c0 = cx + lean * j;
    for (let k = Math.round(c0 - ww / 2); k < Math.round(c0 + ww / 2); k++) { const u = (k - (c0 - ww / 2)) / ww; if (j > h - sh - slant * (u - 0.5) * w) continue; m.px(k, y, 0xff000000); if (m.in(k, y)) U[y * img.w + k] = u; } }
  // two or three cracks, wandering down from the top or in from an edge
  const crack = new Set(); for (let n = 0; n < 2 + (seed % 2); n++) { let x = cx + (r() - 0.5) * w * 0.6, y = yb - h + sh + r() * h * 0.3; const L = h * (0.25 + r() * 0.35);
    for (let i = 0; i < L; i++) { crack.add(Math.round(x) + ',' + Math.round(y)); y += 1; x += (vnoise(i, n, 5, seed + 40) - 0.5) * 1.4; } }
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue; const u = U[y * img.w + x], j = yb - 1 - y;
    let c = stoneAt(x, y, u, seed, { R, b, LR: o.LR, lichen: o.lichen });
    if (crack.has(x + ',' + y)) c = idx(R, b - 2); else if (crack.has(x - 1 + ',' + y) && u > 0.3) c = idx(R, b + 1);   // a crack, its east lip lit
    if (j < 6 && hash(x, j, seed + 50) < 0.5 + (6 - j) * 0.08) c = j < 2 ? idx(EA, 1) : idx(R, b - 2);   // the foot, earth-stained
    if (!m.a(x + 1, y) && u > 0.5) c = idx(R, b + 2);   // the east edge in the moon
    img.px(x, y, c); }
  // the top edge takes the moon
  for (let k = Math.round(cx - w); k < cx + w; k++) for (let y = yb - h - 4; y < yb; y++) if (m.a(k, y)) { img.px(k, y, idx(R, b + 2 + (U[y * img.w + k] > 0.5 ? 1 : 0))); if (m.a(k, y + 1)) img.px(k, y + 1, idx(R, b + 1)); break; }
}
// a slab laid flat (a lintel, a capstone, a kerb): from (x0, top) w wide and h deep, its top edge wandering by `wob`;
// its upper face takes the moon, its front face in the stone's planes, its underside dark, its broken ends rough
export function slab(img, x0, top, w, h, seed, o = {}) { const R = o.R || ST, b = o.b ?? 3, wob = o.wob ?? 2;
  for (let x = x0; x < x0 + w; x++) { const t0 = top + Math.round((fbm(x, 0, 24, seed) - 0.5) * 2 * wob), bot = top + h - Math.round(fbm(x, 9, 12, seed + 1) * (o.rag ?? 3)), u = (x - x0) / w;
    for (let y = t0; y < bot; y++) { const j = y - t0; let c = j === 0 ? idx(R, b + 3) : j < (o.face ?? 3) ? idx(R, b + 2) : stoneAt(x, y, 0.45 + (u - 0.5) * 0.3, seed, { R, b, LR: o.LR, lichen: o.lichen });
      if (y >= bot - 2) c = idx(R, b - 2 + (y === bot - 2 ? 1 : 0)); img.px(x, y, c); } } }

// Dry-stone walling: courses of their own heights, stones of their own lengths, no two joints over each other. Each stone
// is lit along its top and down its east end (the moon), sits a step down along its foot, has its corners worn off into
// the joints, and its own tone a step either way; pitting in pairs, and lichen on a few. o.foot: the last rows go a
// step darker (damp, and the shadow of what grows at a wall's foot). o.mask(x, y): only where it says.
export function drystone(img, x0, y0, w, h, seed, o = {}) {
  const R = o.R || ST, b = o.b ?? 3, mask = o.mask, foot = o.foot ?? 0;
  for (let y = y0, row = 0; y < y0 + h; row++) { const ch = 5 + Math.floor(hash(row, 0, seed) * 4); let x = x0 - Math.floor(hash(row, 1, seed) * 10);
    while (x < x0 + w) { const sw = 6 + Math.floor(hash(x, row, seed) * hash(x, row, seed + 3) * 16) + 2, hv = hash(x, row, seed + 1), t = b + (hv < 0.3 ? -1 : hv > 0.88 ? 1 : 0), lich = hash(x, row, seed + 2) > 0.86;
      for (let j = 0; j < ch && y + j < y0 + h; j++) for (let i = 0; i < sw; i++) { const X = x + i, Y = y + j; if (X < x0 || X >= x0 + w || (mask && !mask(X, Y))) continue;
        const jt = i === sw - 1 || j === ch - 1, corner = (i === 0 || i === sw - 2) && (j === 0 || j === ch - 2);
        let c; if (jt || corner) c = idx(R, b - 2);
        else { let tt = t + (j === 0 ? 1 : 0) + (i === sw - 2 && j < ch - 2 ? 1 : 0) - (j === ch - 2 ? 1 : 0) - (i === 0 && j > 0 ? 1 : 0) - (Y >= y0 + h - foot ? 1 : 0);
          if (j > 0 && j < ch - 2 && i > 0 && i < sw - 2 && hash(X >> 1, Y, seed + 5) > 0.93) tt -= 1;
          c = idx(R, tt); if (lich && j > 0 && j < ch - 2 && i > 1 && i < sw - 3 && hash(X >> 1, Y >> 1, seed + 6) > 0.55) c = (j === 1 ? LICH[3] : LICH[2]); }
        img.px(X, Y, c); }
      x += sw; }
    y += ch; }
}

// ---------------------------------------------------------------- timber
// a log seen side-on, lying along x: bark top lit, a dark underside
export function logSide(img, x0, x1, yt, d, o = {}) {
  const R = o.R || BK, b = o.b ?? 3;
  for (let x = x0; x < x1; x++) for (let j = 0; j < d; j++) { const v = (j + 0.5) / d; let t = b + (v < 0.18 ? 1 : v < 0.45 ? 0 : v < 0.8 ? -1 : -2);
    if (hash(Math.floor(x / 5), j >> 1, 31 + (o.seed || 0)) < 0.18 && v > 0.15 && v < 0.85) t -= 1;   // bark plates
    let c = idx(R, t); if (j === 0 && o.moss && hash(x >> 2, 1, 8) > 0.35) c = idx(MO, 4); img.px(x, yt + j, c); }
}
export function logEnd(img, cx, cy, r, o = {}) { img.ellipse(cx, cy, r * (o.k ?? 0.7), r, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.82 ? idx(BK, 1 + (u > 0 ? 1 : 0)) : idx(RT, (Math.floor(d * 4) % 2 ? 2 : 3) + (u > 0.3 ? 1 : 0)); }); }
// a squared post or beam: lit on its east and top faces
export function post(img, x, y, w, h, o = {}) { const R = o.R || NW, b = o.b ?? 2; for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { let t = b + (k >= w - 2 ? 1 : k === 0 ? -1 : 0); if (j === 0) t = b + 2; if (hash(k >> 1, (j + k * 3) >> 4, x + y) > 0.82 && k > 0 && k < w - 2) t -= 1; img.px(x + k, y + j, idx(R, t)); } }
export function beam(img, x, y, w, h, o = {}) { const R = o.R || NW, b = o.b ?? 2; for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { let t = b + (j === 0 ? 2 : j === 1 ? 1 : j >= h - 2 ? -1 : 0); if (hash((k + j * 5) >> 4, j >> 1, x + y) > 0.84 && j > 1 && j < h - 2) t -= 1; img.px(x + k, y + j, idx(R, t)); } }
// a wall of boards (vertical or laid along), each board its own tone, seams dark, nail heads none (no single pixels)
export function boards(img, x, y, w, h, o = {}) { const R = o.R || NW, b = o.b ?? 2, pw = o.pw ?? 7, vert = o.vert !== false;
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = vert ? k : j, c = vert ? j : k, n = Math.floor(a / pw), e = a % pw === pw - 1; let t = b + (hash(n, 0, x + y + (o.seed || 0)) > 0.6 ? 1 : 0) - (hash(n, 1, x) > 0.8 ? 1 : 0);
    if (e) t = b - 2; else if (hash(n, (c + n * 7) >> 4, x + 5) > 0.86) t -= 1; if (!vert && a % pw === 0) t += 1; if (o.mask && !o.mask(x + k, y + j)) continue; img.px(x + k, y + j, idx(R, t)); } }
// log walling (a cabin): round logs laid along, their ends crossing at the corners
export function logWall(img, x, y, w, h, o = {}) { const d = o.d ?? 12; for (let j = 0; j * d < h; j++) logSide(img, x, x + w, y + j * d, Math.min(d, h - j * d), { R: o.R || BK, b: o.b ?? 3, seed: j * 3 + (o.seed || 0) }); }
// thatch or turf roofing between two eave lines: bundles in courses, ragged at the eave. poly: [[x,y]...]
export function thatch(img, pts, o = {}) { const R = o.R || THATCH, b = o.b ?? 2; let y0 = 1e9; for (const p of pts) y0 = Math.min(y0, p[1]);
  img.poly(pts, (x, y) => { const row = Math.floor((y - y0) / 6), k = (y - y0) % 6, col = Math.floor((x + row * 3) / 4); let t = b + (k === 0 ? 1 : k === 5 ? -1 : 0) + (hash(col, row, o.seed || 3) > 0.7 ? 1 : hash(col, row, o.seed || 3) < 0.2 ? -1 : 0); if (o.moss && hash(x >> 3, y >> 2, 77) > 0.8) return idx(MO, 2 + (k === 0 ? 1 : 0)); return idx(R, t); }); }
// a rope or chain hanging straight down from (x, y0) to y1
export function rope(img, x, y0, y1, R = ROPE, b = 2) { for (let y = y0; y < y1; y++) { img.px(x, y, idx(R, b + ((y >> 1) & 1))); img.px(x + 1, y, idx(R, b - 1)); } }
export function chain(img, x, y0, y1, R = IR) { for (let y = y0; y < y1; y++) { const k = (y - y0) % 6; if (k < 4) { img.px(x, y, R[k === 0 ? 4 : 3]); img.px(x + 1, y, R[2]); } else { img.px(x, y, R[2]); } } }
// a noose at the end of a rope
export function noose(img, x, y0, y1) { rope(img, x, y0, y1); for (const [i, j, t] of [[-1, 0, 3], [2, 0, 2], [-2, 1, 3], [3, 1, 2], [-2, 2, 2], [3, 2, 1], [-2, 3, 2], [3, 3, 1], [-2, 4, 2], [3, 4, 1], [-1, 5, 2], [2, 5, 1], [0, 6, 2], [1, 6, 1], [0, -1, 3], [1, -1, 2], [0, -2, 3], [1, -2, 2]]) img.px(x + i, y1 + j, idx(ROPE, t)); }
// a crow, perched: hand-pixelled, facing east (flip for west)
const CROWG = ['...kk...', '..kKKy..', '..kkk...', '.kkKk...', 'kkkKKk..', '.kkkKKk.', '..kkkkkk', '...kkk.k', '...l.l..'];
export function crow(img, x, y, flip = false) { CROWG.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[flip ? row.length - 1 - i : i]; if (ch === '.') continue; img.px(x - 4 + i, y - CROWG.length + 1 + j, ch === 'k' ? CROW[1] : ch === 'K' ? CROW[3] : ch === 'y' ? FB.beak[3] : CROW[0]); } }); }
export { Img, hash, rng, clamp, lerp, bayer, E, FB, Z, PH };

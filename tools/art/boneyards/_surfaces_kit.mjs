// The Bone Yards' surface kit: painting on a square torus S (64 or 128), master ramps only (ENV / ZOMBIE), one light from the
// upper right (tops +1, east faces +1, feet and west faces -1), hard bands, clusters never single pixels.
// The yards are KNAPPED FLINT (split nodules: dark glassy blue-black faces with conchoidal ripples, a small cold gleam, a white
// cortex rind on part of the rim), pale lime mortar, warm freestone dressings, grave clay and earth, turf, yew, bone-pale pyre ash.
// Every painter wraps (P and G take coordinates modulo S), so any layout tiles both ways.
export * from '../lab/_surfaces_kit.mjs';
import { P, G, rect, idx, hash, lift, field, E, Z, wrap, mkI, settle, line, blot } from '../lab/_surfaces_kit.mjs';
export { P, G, rect, idx, hash, lift, field, E, Z, wrap, mkI, settle, line, blot };
export const ST = E.stone, DP = E.deep, LM = E.limeH, BN = Z.bone, EA = E.earth, DT = Z.dirt, GR = E.grass, LF = E.leaf, RU = Z.rust,
  WD = E.wood, AS = Z.fleshB, IR = E.iron, BK = E.bark, HL = E.hall, CR = E.creamH, SK = E.sky, MI = E.mist;

// a list of lengths whose sum is exactly S: `pat` (array or fn(k, q)) repeated, the last trimmed or folded into its neighbour
export function fit(S, pat, seed = 1, min = 5) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < min) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// a tag map riding on the image (what each torus pixel is: 0 ground / mortar, 1 flint, 2 stone, ...), for joint shadows
export const tags = (im) => im.T || (im.T = new Uint8Array(im.w * im.h));
export const tagAt = (im, x, y) => tags(im)[wrap(y, im.h) * im.w + wrap(x, im.w)];
export const tagSet = (im, x, y, v) => { tags(im)[wrap(y, im.h) * im.w + wrap(x, im.w)] = v; };

// ---- FLINT. One split nodule in the box (x0, y0, w, h): an irregular knapped outline (6..9 facets), a flat glassy face that
// takes a broad cold sheen toward the upper right and sinks to black at the lower left, one conchoidal ripple round the bulb,
// a 3 px glint, and the grey-white cortex rind on part of the rim. o: R face ramp, b face tone, seed, cortex 0..1, whole (an
// unknapped cobble: rind all over, a dark knapped scar), gleam, tag
// o.sq: a squarer outline (superellipse exponent, 3..5) for flints knapped square; left out, the old rounded split nodule
export function nodule(im, x0, y0, w, h, o = {}) {
  const sd = o.seed ?? 1, R = o.R || ST, b = o.b ?? 2, n = (o.sq ? 12 : 6) + Math.floor(hash(sd, 11, 7) * 4), a0 = hash(sd, 12, 7) * 6.28, pts = [];
  for (let k = 0; k < n; k++) { const a = a0 + (k / n) * 6.2832 + (hash(sd, k, 13) - 0.5) * 0.5, rr = (0.86 + hash(sd, k, 14) * 0.2) * (o.sq ? Math.pow(Math.abs(Math.cos(a)) ** o.sq + Math.abs(Math.sin(a)) ** o.sq, -1 / o.sq) : 1); pts.push([w / 2 + Math.cos(a) * (w / 2) * rr * 1.04, h / 2 + Math.sin(a) * (h / 2) * rr * 1.06]); }
  const M = new Uint8Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const px = i + 0.5, py = j + 0.5; let c = false;
    for (let k = 0, l = n - 1; k < n; l = k++) { const [xa, ya] = pts[k], [xb, yb] = pts[l]; if ((ya > py) !== (yb > py) && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) c = !c; }
    M[j * w + i] = c ? 1 : 0; }
  const inn = (i, j) => i >= 0 && j >= 0 && i < w && j < h && M[j * w + i] === 1;
  const ca = -0.9 + (hash(sd, 5, 7) - 0.5) * 3.2, cw = (o.cortex ?? 0.35) * Math.PI, whole = !!o.whole;
  const ix = w * (0.2 + hash(sd, 6, 7) * 0.15), iy = h * (0.72 + hash(sd, 8, 7) * 0.15), D = Math.max(w, h);
  const sx = w * (0.15 + hash(sd, 15, 7) * 0.3), sy = h * (0.35 + hash(sd, 16, 7) * 0.3), sr = Math.min(w, h) * 0.3;   // a whole cobble's knapped scar
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    if (!inn(i, j)) continue;
    const up = !inn(i, j - 1), dn = !inn(i, j + 1), lf = !inn(i - 1, j), rt = !inn(i + 1, j), rim = up || dn || lf || rt;
    const dx = (i + 0.5 - w / 2) / (w / 2), dy = (j + 0.5 - h / 2) / (h / 2), a = Math.atan2(dy, dx); let da = Math.abs(a - ca); if (da > Math.PI) da = 2 * Math.PI - da;
    const s = dx * 0.7 - dy * 0.75;
    let c;
    if (whole && Math.hypot(i + 0.5 - sx, (j + 0.5 - sy) * 1.2) > sr) c = idx(BN, 1.3 + (s > 0.3 ? 0.8 : s < -0.4 ? -0.7 : 0) + (up || rt ? 0.5 : 0) - (dn || lf ? 0.6 : 0));
    else if (!whole && rim && cw > 0 && da < cw) c = idx(BN, (up || rt ? 2 : 1.4) - (dn || lf ? 0.7 : 0));
    else {
      let t = b + (s > 0.62 ? 2 : s > 0.3 ? 1 : s < -0.45 ? -1 : 0);
      const d = Math.hypot(i + 0.5 - ix, (j + 0.5 - iy) * 1.15) / D; if (s <= 0.3 && d > 0.42 && d < 0.5) t += 1;
      if (up || rt) t += 1; else if (dn || lf) t -= 1;
      c = idx(R, t);
    }
    P(im, x0 + i, y0 + j, c); if (o.tag !== false) tagSet(im, x0 + i, y0 + j, o.tag ?? 1);
  }
  if (!whole && o.gleam !== false && w >= 6 && h >= 5) {
    const gx = Math.round(w * 0.52 + hash(sd, 9, 7) * w * 0.12), gy = Math.round(h * 0.22 + hash(sd, 10, 7) * h * 0.12), gt = o.gt ?? 5;
    if (inn(gx, gy) && inn(gx + 1, gy) && inn(gx, gy + 1) && inn(gx + 2, gy)) { P(im, x0 + gx, y0 + gy, idx(ST, gt)); P(im, x0 + gx + 1, y0 + gy, idx(ST, gt + 1)); P(im, x0 + gx, y0 + gy + 1, idx(ST, gt - 1)); }
  }
}
// the flint colours seen in a wall: mostly blue-black, some smoke-grey, a few honey-brown
export function flintTone(q) { return q < 0.58 ? { R: ST, b: 2 } : q < 0.82 ? { R: DP, b: 3 } : q < 0.93 ? { R: EA, b: 3 } : { R: ST, b: 3 }; }
// mortar shadow: a mortar pixel just under or west of a stone (tag != 0) sinks one step (the stones stand proud, light upper right)
export function jointShade(im, d = -1, o = {}) {
  const S = im.w, sh = [];
  for (let y = 0; y < im.h; y++) for (let x = 0; x < S; x++) if (!tagAt(im, x, y) && (tagAt(im, x, y - 1) || tagAt(im, x + 1, y) || (o.diag && tagAt(im, x + 1, y - 1)))) sh.push([x, y]);
  for (const [x, y] of sh) lift(im, x, y, d);
}
// courses of knapped flint over a mortar ground. o: rows (heights), w(k, q, r) nodule widths, gap (mortar px), seed, inset(r) rows
// trimmed from a nodule's height, cortex, p (squareness), off(r)
export function flintCourses(im, o) {
  const S = im.w, sd = o.seed ?? 1; let y = o.y0 ?? 0;
  o.rows.forEach((h, r) => {
    let x = o.off ? o.off(r) : Math.floor(hash(r, 1, sd) * 12), k = 0; const xe = x + S;
    while (x < xe - 3) {
      const q = hash(k, r, sd), w0 = typeof o.w === 'function' ? o.w(k, q, r) : o.w ?? 9, w = Math.min(w0, xe - x - (o.gap ?? 1)), g = o.gap ?? 1;
      const ins = (o.inset ? o.inset(r, k) : 1) + (hash(k, r, sd + 2) < 0.4 ? 1 : 0), hh = h - ins - (o.vgap ?? 1), dy = Math.floor(hash(k, r, sd + 3) * (ins + 1));
      if (w >= 3 && hh >= 3) { const ft = o.tone ? o.tone(k, q, r) : flintTone(hash(k, r, sd + 4)); nodule(im, x, y + dy, w, hh, { ...ft, seed: sd * 131 + r * 17 + k, cortex: o.cortex ?? (hash(k, r, sd + 6) < 0.5 ? 0.3 : 0.12), whole: hash(k, r, sd + 8) < (o.whole ?? 0.08), gleam: hash(k, r, sd + 7) < (o.gl ?? 0.65), sq: o.sq, gt: o.gt }); }
      x += w + g; k++;
    }
    y += h;
  });
}
// lime mortar ground: two close values in soft 6..10 px patches (never speckle), a few darker pits
export function limeGround(im, b = 1.3, seed = 3, R = LM) {
  const S = im.w, F = field(seed, S, 5, 4);
  for (let y = 0; y < im.h; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(R, b + (f > 0.32 ? 0.6 : f < -0.38 ? -0.6 : 0))); }
}

// ---- FREESTONE. A dressed block (x, y, w, h) on the torus, lit top and east; o.f(i, j) extra tone; o.chip a weathered corner
export function ashlarBlock(im, x, y, w, h, R, b, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t = b; if (j === 0) t += o.hi ?? 1; else if (j === h - 1) t -= o.lo ?? 1; if (i === w - 1 && j > 0) t += o.e ?? 0.6; else if (i === 0 && j > 0) t -= o.wt ?? 0.6;
    if (o.f) t += o.f(i, j) || 0;
    if (o.chip && ((o.chip === 'ne' && i >= w - 3 && j < 2 && i - (w - 3) >= j) || (o.chip === 'sw' && i < 3 && j >= h - 2 && (h - 1 - j) <= 2 - i))) { P(im, x + i, y + j, o.chipC ?? idx(R, b - 2)); continue; }
    P(im, x + i, y + j, idx(R, t)); if (o.tag !== false) tagSet(im, x + i, y + j, o.tag ?? 2);
  }
}
// illegible incised lettering: `n` lines across w px from (x, y), glyphs 2..3 px wide and 3 tall, a 1 px word space now and then.
// The cut is dark (c) with its sunlit lower lip (l) under a few strokes, so it reads as cut stone, never as text you can read.
const GLY = ['x.x|x.x|xxx', 'xx|x.|xx', 'x|x|x', 'xxx|.x.|.x.', 'x.x|xxx|x.x', 'xx|xx|x.', '.x|xx|xx', 'xxx|x..|xxx', 'x..|x..|xxx', 'xx.|x.x|xx.'];
export function letters(im, x, y, w, n, c, l, seed = 1, o = {}) {
  const lh = o.lh ?? 5;
  for (let r = 0; r < n; r++) { let cx = x + (r && o.centre ? Math.floor(hash(r, 2, seed) * 3) : 0); const ex = x + w - (o.centre ? Math.floor(hash(r, 5, seed) * 4) * (r === n - 1 ? 2 : 1) : 0), yy = y + r * lh;
    for (let k = 0; cx < ex - 1; k++) { const g = GLY[Math.floor(hash(k, r, seed) * GLY.length)].split('|'), gw = g[0].length; if (cx + gw > ex) break;
      g.forEach((row, j) => { for (let i = 0; i < gw; i++) if (row[i] === 'x') P(im, cx + i, yy + j, c); });
      if (l !== undefined && hash(k, r, seed + 1) < 0.5) P(im, cx + gw - 1, yy + 3, l);
      cx += gw + 1 + (hash(k, r, seed + 2) < 0.22 ? 2 : 0); } }
}

// ---- EARTH. A mottled clay field: three values of R in 6..14 px lenses (thresholded smooth field), lit specks never single
export function clay(im, x0, y0, w, h, R, b, seed = 5, o = {}) {
  const F = field(seed, im.w, 6, o.mf ?? 5), H = field(seed + 9, im.w, 3, 2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j, f = F(x, y * (o.squash ?? 1.6)) + H(x, y) * 0.3;
    P(im, x, y, idx(R, b + (f > 0.3 ? 1 : f < -0.32 ? -1 : 0) + (o.f ? o.f(i, j, x, y) : 0))); }
}
// a stone in the earth: a small flint or chalk lump w x h, lit upper right, with a dark seat under it
export function pebble(im, x, y, w, h, R, b, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1, e = u * u + v * v; if (e > 1.08) continue;
    const l = u * 0.6 - v * 0.8; P(im, x + i, y + j, idx(R, b + (l > 0.45 ? 1 : l < -0.5 ? -1 : 0)));
  }
  if (o.seat !== false) for (let i = 1; i < w - 1; i++) lift(im, x + i - 1, y + h, -1);
}
// a root threading through earth: a wandering line through pts (Catmull-Rom), wd px thick (number or fn(t)), tones [top, body, foot]
// of R: lit along its upper edge, its own shade underneath
export function root(im, pts, wd, R = RU, tn = [1.6, 0.8, 0]) {
  const done = new Set();
  for (let s = 0; s + 1 < pts.length; s++) { const p0 = pts[Math.max(0, s - 1)], p1 = pts[s], p2 = pts[s + 1], p3 = pts[Math.min(pts.length - 1, s + 2)], n = Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 2);
    for (let k = 0; k <= n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b2, c, d) => 0.5 * (2 * b2 + (-a + c) * t + (2 * a - 5 * b2 + 4 * c - d) * t2 + (-a + 3 * b2 - 3 * c + d) * t3);
      const x = Math.round(f(p0[0], p1[0], p2[0], p3[0])), y = Math.round(f(p0[1], p1[1], p2[1], p3[1])), ww = typeof wd === 'function' ? wd((s + t) / (pts.length - 1)) : wd;
      for (let i = 0; i < ww; i++) for (let j = 0; j < ww; j++) { const key = (x + i) + ',' + (y + j); if (done.has(key)) continue; done.add(key); P(im, x + i, y + j, idx(R, j === 0 && ww > 1 ? tn[0] : j === ww - 1 && ww > 1 ? tn[2] : tn[1])); } } }
  // a second pass relights the top pixel of every column the root covers, so steep runs keep their lit edge
  const cols = new Map(); for (const key of done) { const [x, y] = key.split(',').map(Number); if (!cols.has(x) || cols.get(x) > y) cols.set(x, y); }
  for (const [x, y] of cols) if (!done.has(x + ',' + (y - 1))) P(im, x, y, idx(R, tn[0]));
}
// a turf skin along the top: blades in 2..3 px tufts, three greens lit upper right, a root mat under it
export function turf(im, y0, depth, seed = 1, o = {}) {
  const S = im.w;
  for (let x = 0; x < S; x++) {
    const tuft = hash(x >> 1, 1, seed), d = depth + (tuft > 0.7 ? 1 : 0) - (tuft < 0.15 ? 1 : 0);
    for (let j = 0; j < d; j++) { const y = y0 + j; let t = j === 0 ? 3 : j === 1 ? 2.4 : j < d - 1 ? 1.6 : 1;
      if (j < 2 && hash(x >> 1, (y >> 1) + 5, seed) > 0.62) t += 1;                // a lit blade cluster
      if (o.lit && j === 0 && x % 7 < 3 && hash(x >> 2, 3, seed) > 0.5) t = 4;
      P(im, x, y, idx(GR, t)); }
    for (let j = d; j < d + (o.mat ?? 2); j++) P(im, x, y0 + j, idx(DT, 1 + (hash(x >> 1, j, seed + 3) > 0.6 ? 1 : 0)));    // the root mat
  }
}

// ---- YEW. A flat spray of needles from (x, y), `len` px to the east (dir 1) or west (-1): a red-brown twig with short needles
// paired either side in two ranks; `b` the green tone (0..3 on GR, the underside paler), lit tips at the upper right
export function spray(im, x, y, len, dir, b, seed = 1, o = {}) {
  const R = o.R || GR, tw = o.tw ?? RU;
  for (let k = 0; k < len; k++) {
    const sx = x + k * dir, sy = y + Math.round(Math.sin((k / len) * 1.4 + seed) * (o.arch ?? 1.2)), f = 1 - k / len, nl = Math.max(1, Math.round((o.nl ?? 2.4) * (f < 0.25 ? 0.5 : 1)));
    if (k < len - 1) P(im, sx, sy, idx(tw, k < len * 0.5 ? 1.4 : 1));
    for (let n = 1; n <= nl; n++) {
      const lit = k > len * 0.55 && n === 1 ? 1 : 0;
      P(im, sx + (n === nl ? dir : 0), sy - n, idx(R, b + 1 + lit));             // upper rank, in the light
      P(im, sx + (n === nl ? dir : 0), sy + n, idx(R, b - (n === nl ? 1 : 0)));  // lower rank, in its own shade
    }
  }
}
// a soft-edged dark mass (the shade inside foliage): fills a wobbling blob with c
export const mass = (im, cx, cy, rx, ry, seed, c) => blot(im, cx, cy, rx, ry, seed, (x, y) => P(im, x, y, c), 0.22);

// a plank seen face-on running across (horizontal), w x h, grain in long 4..9 px runs along it, lit top, dark lower lap
export function board(im, x, y, w, h, R, b, seed = 1, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t = b; if (j === 0) t += 1; else if (j === h - 1) t -= 1.2;
    const g = hash(Math.floor((i + j * 3 + seed * 5) / (5 + (j % 3) * 2)), j, seed); if (j > 0 && j < h - 1 && g < 0.18) t -= 0.9; else if (j > 0 && j < h - 1 && g > 0.9) t += 0.6;
    if (o.f) t += o.f(i, j) || 0;
    P(im, x + i, y + j, idx(R, t));
  }
}
// a timber seen face-on running up (vertical post), w wide: west face dark, east lit, grain along it
export function post(im, x, y, w, h, R, b, seed = 1) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t = b + (i === 0 ? -1 : i === w - 1 ? 1 : i === w - 2 && w > 4 ? 0.4 : 0);
    const g = hash(i, Math.floor((j + i * 5 + seed * 3) / 7), seed); if (i > 0 && i < w - 1 && g < 0.16) t -= 0.9;
    P(im, x + i, y + j, idx(R, t));
  }
}
// soot rising: darken a band upward from y over h rows by whole steps in three bands (dense low, thin high), x-wobble by field
export function sootUp(im, y, h, d = -2, seed = 4) {
  const S = im.w, F = field(seed, S, 4, 3);
  for (let x = 0; x < S; x++) { const e = Math.round(F(x, 0) * 4); for (let j = 0; j < h + e; j++) { const f = j / (h + e); lift(im, x, y - j, f < 0.4 ? d : f < 0.75 ? Math.round(d / 2) : 0); } }
}

// every pixel moved d steps along its own master ramp (d a number or fn(x, y) -> steps), rows y0..y1: a whole wall set back in value
// without leaving the ramps (a back wall's mean stays under the floors' lit tops)
const RMAP = new Map(); for (const T of [E, Z]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!RMAP.has(c)) RMAP.set(c, [R, i]); });
export function shade(im, d, y0 = 0, y1 = im.h) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < im.w; x++) { const k = y * im.w + x, e = RMAP.get(im.d[k]); if (!e) continue; const dd = typeof d === 'function' ? d(x, y) : d; if (!dd) continue;
    im.d[k] = e[0][Math.max(0, Math.min(e[0].length - 1, e[1] + dd))]; }
  return im;
}
// uncoursed rubble: stones tried at random places on the torus, biggest first, each laid only where it clears the stones already laid by
// a joint; draw(x, y, w, h, k) paints one. Not courses: no two keys share this with flintCourses.
export function rubble(im, o) {
  const S = im.w, H = im.h, sd = o.seed ?? 1, occ = new Uint8Array(S * H), J = o.joint ?? 1, fits = (x, y, w, h) => { for (let j = -J; j < h + J; j++) for (let i = -J; i < w + J; i++) if (occ[wrap(y + j, H) * S + wrap(x + i, S)]) return false; return true; };
  const lay = (x, y, w, h, k) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) occ[wrap(y + j, H) * S + wrap(x + i, S)] = 1; o.draw(x, y, w, h, k); };
  let k = 0;
  // first the big stones at random, then every gap left is filled in a raster sweep, the stone shrunk until it fits
  for (let t = 0; t < (o.tries ?? 300); t++) { const w = o.w(0, hash(t, 1, sd)), h = o.h(0, hash(t, 2, sd)), x = Math.floor(hash(t, 3, sd) * S), y = Math.floor(hash(t, 4, sd) * H); if (fits(x, y, w, h)) lay(x, y, w, h, k++); }
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { if (occ[y * S + x]) continue; let w = o.w(0.7, hash(x, y, sd + 7)), h = o.h(0.7, hash(x, y, sd + 8));
    while ((w >= 3 || h >= 3) && !fits(x, y, w, h)) { if (w >= h && w > 3) w--; else if (h > 3) h--; else break; }
    if (w >= 3 && h >= 3 && fits(x, y, w, h)) lay(x, y, w, h, k++); }
}
// herringbone: long flints split and set aslant, a course leaning one way, the next the other; stones 2..4 px thick with lime between,
// lit along the upper edge that faces the light, the odd one short or broken. A course from y0, h tall, lean +1 ( / ) or -1 ( \ ).
export function herring(im, y0, h, lean, seed) {
  const S = im.w; let x = Math.floor(hash(y0, 1, seed) * 5), k = 0;
  while (x < S) { const th = 4 + Math.floor(hash(k, y0, seed) * 2.6), q = hash(k, y0, seed + 1), ft = flintTone(q), cut = hash(k, y0, seed + 2) < 0.18 ? 2 + Math.floor(hash(k, y0, seed + 3) * 3) : 0;
    for (let j = 1; j < h - 1 - cut; j++) { const sx = x + (lean > 0 ? h - 2 - j : j - 1);
      for (let t = 0; t < th; t++) { const edgeLit = lean > 0 ? t === th - 1 : t === 0, edgeDk = lean > 0 ? t === 0 : t === th - 1;
        let v = ft.b + (edgeLit ? 1 : edgeDk ? -1 : 0) + (j === 1 ? 0.5 : 0) + (j > h * 0.6 ? -0.4 : 0);
        const R = t === th - 1 && j < 4 && hash(k, 0, seed + 4) < 0.3 ? BN : ft.R; P(im, sx + t, y0 + j, idx(R, R === BN ? 1.6 : v)); tagSet(im, sx + t, y0 + j, 1); } }
    x += th + 2 + (hash(k, y0, seed + 5) < 0.3 ? 1 : 0); k++; }
}
// pinning chips: where a pocket of bare lime opens in a joint (5 x 4 clear of any stone), a chip of flint is pressed into it, 2..3
// wide and 2 tall, dark, its upper-right corner catching the light; tagged 3
export function pinChips(im, seed = 1, o = {}) {
  const S = im.w, H = im.h, R = o.R || ST, b = o.b ?? 1.4;
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) {
    if (hash(x, y, seed) > (o.p ?? 0.5)) continue;
    let ok = true; for (let j = -1; j < 3 && ok; j++) for (let i = -1; i < 4; i++) if (tagAt(im, x + i, y + j)) { ok = false; break; }
    if (!ok) continue;
    const w = hash(x, y, seed + 1) < 0.5 ? 2 : 3;
    for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) { P(im, x + i, y + j, idx(R, b + (j === 0 && i === w - 1 ? 1.6 : j === 0 ? 0.6 : 0))); tagSet(im, x + i, y + j, 3); }
  }
}
// a yew spray as a flat tier, w x h around (cx, cy): seen side-on its top edge is broken into 2 px tufts and lit (east end most), the
// body a step down, the underside in its own shade with the tips hanging in 2 px clusters. o.under: the spray seen from BELOW, its paler
// underside, a darker midrib along its length and its rim a step down. No twig is drawn (no orange rim on every spray).
export function yewTier(im, cx, cy, w, h, R, b, seed, o = {}) {
  const hw = w / 2, mid = Math.round(cy);
  for (let i = -Math.floor(hw); i < Math.ceil(hw); i++) { const u = (i + 0.5) / hw, e = Math.sqrt(Math.max(0, 1 - u * u)); if (e < 0.2) continue;
    const g = (i + 256) >> 1, tj = hash(g, 1, seed) < 0.35 ? 1 : 0, bj = hash(g, 2, seed) < 0.4 ? 1 : 0;
    const top = Math.round(cy - h * 0.45 * e) + tj, bot = Math.max(top + 1, Math.round(cy + h * 0.55 * e) + bj);
    for (let y = top; y <= bot; y++) { const d = y - top; let t;
      if (o.under) t = y === mid && Math.abs(u) < 0.8 ? b - 1.2 : d === 0 || y === bot ? b - 0.6 : b + (u > 0.25 ? 0.5 : 0);
      else t = d === 0 ? b + 1 + (u > 0.3 ? 0.6 : 0) : d === 1 ? b + 0.4 : y >= bot - 1 ? b - 1 : b;
      P(im, cx + i, y, idx(R, t)); } }
}

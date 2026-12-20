// Flags in the wind. Out of doors (under open sky: a yard, a street, a wall-walk, the wood) every flag, standard,
// pennant and banner waves; indoors they hang still. When such a room is painted (src/areakit.js composeKit,
// src/world.js composeRoom) a flag's cloth is left out of the static layer it would be baked into, and its waving is
// built once from its own pixels into a strip of frames (cached); then one frame is drawn each tick in the same place in
// the draw order (src/world.js drawLayer: back-layer flags behind him, front-layer ones in front), with whatever the
// room painted over the piece after it laid back over the cloth (its cover). Nothing is scaled, rotated or blended:
// whole pixels move, and the folds are shaded a step up or down within the cloth's own colours.
//   fly    a flag on a staff: its columns rise and fall in a wave that runs from the hoist to the fly, from nothing at
//          the hoist to two or three px at the fly
//   hang   a banner from a bar: its rows swing downwind, growing downward, slower and smaller, in slant creases
//   string pennants on a line: the line ripples along its length, still at both ends
// One wind a room (the way its flags fly), each flag its own phase and pace, and gusts that cross the room from windward.
// Where the cloth comes from:
//   a piece of an area library (r.props): SPECS below says which of its pixels are cloth (a new flag piece wants a line)
//   an area's props in a grown room (deco_<theme>): SPECS too ('deco_<theme>:<frame>')
//   a picture of a tileset or atlas a painter bakes a flag into (a house front, a landmark, a camp in the wood) and a
//     room baked whole (Bellmourn, the Gate of Phobos): the painter leaves its cloth out while CLOTH.bare is set and the
//     bake cuts out what differs (tools/art/cloth.mjs): frames[k].cloth / rooms[id].cloth
//   the pennants on the far towers of a district's skyline (src/landmarks.js): found in the plate as it is
import { G } from './state.js';
import { ART, canvasOf, draw, atlasMeta } from './assets.js';
import { propAt, propLayer } from './areakit.js';
import { exposed } from './landmarks.js';

// The game turns it on (src/main.js); a page that paints rooms only to look at them (the room editor) keeps them baked.
export const WAVE = { on: false };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');

// ---- what is cloth: per piece, its cloth's box in the piece's own pixels (inclusive) and how it moves.
//   k: kind (fly | hang | string), r: [x0, y0, x1, y1], h: hoist side of a fly ('L' staff to the west of the cloth, 'R'),
//   a: the most the free end moves (px), l: the wave's length (px), over: boxes of the piece that stay in front of the
//   cloth (a cord down it, a staff before it), keep: boxes inside r that are not cloth and stay behind it (a staff)
// Keys: 'area:group/key' for a piece of an area's library (assets/<area>/), 'deco_<theme>:<frame>' for an area's props.
const LG_STAFF = [[25, 64, 31, 80]];
const SPECS = {
  // the Barbican: the muster yard's pole, the red and the slate banners hung from a rod on chains
  'barbican:bgobj/muster_flagpole': [{ k: 'fly', h: 'L', r: [45, 10, 110, 37], a: 3 }],
  'barbican:scenery/banner_red': [{ k: 'hang', r: [4, 12, 27, 83] }],
  'barbican:scenery/banner_slate': [{ k: 'hang', r: [4, 12, 27, 83] }],
  // the Barracks: the drill yard's staff (two banners from its yard, the staff between them in front), the curtain
  // walk's (two narrow ones before the staff, the halyard down the first)
  'barracks:bgobj/bk_flagstaff': [{ k: 'hang', r: [3, 47, 21, 100], over: [[22, 47, 26, 112]] }, { k: 'hang', r: [27, 47, 47, 108], over: [[22, 47, 26, 112]] }],
  'barracks:large/lg_flagstaff': [{ k: 'hang', r: [16, 25, 28, 73], keep: LG_STAFF, over: [[24, 25, 24, 73]] }, { k: 'hang', r: [29, 25, 41, 73], keep: LG_STAFF }],
  // the Chainmarket: a guild's standard, a chequered pennon on a staff
  'chainmarket:scenery/sc_guild_standard': [{ k: 'fly', h: 'L', r: [11, 8, 36, 20] }],
  // the Castle Approach: the banner on its pole and crossbar
  'approach:scenery/sf_banner_pole': [{ k: 'hang', r: [1, 14, 23, 71], keep: [[10, 69, 14, 79]] }],
  // the Outer Ramparts (grown): a war banner hung from a beam, a pennon on a lance
  'deco_ramparts:bannerHung': [{ k: 'hang', r: [2, 2, 23, 72] }],
  'deco_ramparts:pennon': [{ k: 'fly', h: 'L', r: [7, 7, 21, 22], a: 2 }],
  // pieces no room out of doors holds yet, ready for one the room editor sets there
  'barbican:scenery/pennant_pole': [{ k: 'fly', h: 'L', r: [10, 8, 43, 19] }],
  'barbican:extras/pennant_pole': [{ k: 'fly', h: 'L', r: [14, 6, 58, 26] }],
  'barbican:large/pennant_yard': [{ k: 'fly', h: 'L', r: [34, 12, 79, 28] }, { k: 'fly', h: 'L', r: [68, 56, 107, 72] }, { k: 'fly', h: 'L', r: [105, 100, 126, 116] }],
  'barbican:scenery/banner_hung': [{ k: 'hang', r: [2, 4, 29, 63] }],
  'barbican:scenery/pennant_string': [{ k: 'string', r: [5, 3, 64, 26] }],
  'barracks:scenery/sc_w_banner_bracket': [{ k: 'hang', r: [8, 6, 21, 57] }, { k: 'hang', r: [22, 6, 34, 57] }],
  'approach:scenery/sw_banner_rod': [{ k: 'hang', r: [6, 8, 35, 68] }],
  'approach:scenery/sc_gate_standard': [{ k: 'hang', r: [8, 26, 50, 81] }],
  'approach:extras/ex_banner_pole': [{ k: 'hang', r: [5, 16, 30, 22] }],
  'magesrise:scenery/sf_blue_standard': [{ k: 'hang', r: [1, 14, 27, 61], keep: [[12, 52, 15, 70]] }],
  'magesrise:scenery/sw_blue_gonfalon': [{ k: 'hang', r: [4, 12, 31, 69] }],
  'magesrise:scenery/sc_banner_pole': [{ k: 'hang', r: [10, 22, 49, 83] }],
  'dukesrow:scenery/sw_livery_banner': [{ k: 'hang', r: [1, 10, 30, 69] }],
  'tanners:scenery/sw_green_banner': [{ k: 'hang', r: [11, 12, 40, 55] }],
  'bellmourn:scenery/bunting': [{ k: 'string', r: [0, 0, 65, 20] }],
  'bellmourn:extras/torn_pennant': [{ k: 'string', r: [0, 0, 27, 14] }],
};

// ---- where the sky is open over a room
export const openAir = (r) => !!(r && (r.outdoor || (r.theme === 'woods' && !r.fog) || exposed(r) || (r.kit && r.par?.length && !r.fog && !r.walls?.length)));

// ---- the cloth's own tones: for each colour the cloth is broadly painted in (its field, never a thin line of trim, a
// device or a hem, which keep their colour so they never break), the next lighter and the next darker of the same hue in
// the same cloth. A crest is lit only into a tone the cloth is broadly painted in (never into a highlight a few pixels wide).
const lab = (c) => {   // c: 0xAABBGGRR
  const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const R = f(c & 255), Gg = f((c >>> 8) & 255), B = f((c >>> 16) & 255);
  const X = (0.4124 * R + 0.3576 * Gg + 0.1805 * B) / 0.9505, Y = 0.2126 * R + 0.7152 * Gg + 0.0722 * B, Z = (0.0193 * R + 0.1192 * Gg + 0.9505 * B) / 1.089;
  const q = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116), fx = q(X), fy = q(Y), fz = q(Z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
};
function tones(counts) {
  const L = [...counts.keys()].map((c) => [c, lab(c)]), up = new Map(), dn = new Map(); let all = 0; for (const v of counts.values()) all += v;
  for (const [c, [l, a, b]] of L) {
    if (counts.get(c) < all * 0.12) continue;
    let bu = null, su = 1e9, bd = null, sd = 1e9;
    for (const [d, [l2, a2, b2]] of L) {
      if (d === c) continue; const hue = Math.hypot(a2 - a, b2 - b), dl = l2 - l, n = counts.get(d); if (hue > 16 + Math.abs(dl) * 0.35) continue;
      const s = Math.abs(dl) + hue * 0.6;
      if (dl > 2.5 && dl < 26 && s < su && n >= Math.max(3, all * 0.03)) { su = s; bu = d; }
      if (dl < -2.5 && dl > -26 && s < sd && n >= Math.max(2, all * 0.015)) { sd = s; bd = d; }
    }
    if (bu !== null) up.set(c, bu); if (bd !== null) dn.set(c, bd);
  }
  return { up, dn };
}

// ---- a piece's pixels (Uint32 RGBA), on a canvas of their own
function pixels(im, sx, sy, w, h) {
  const c = canvasOf(w, h), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, sx, sy, w, h, 0, 0, w, h);
  return { c, x, d: x.getImageData(0, 0, w, h) };
}
const TAU = Math.PI * 2, inBox = (q, x, y) => x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3];
// which pixels of a piece (w x h, pixels P) are the cloth of spec s: 1 cloth, 2 a part that stays in front of it
function maskOf(P, w, h, s) {
  const M = new Uint8Array(w * h), [x0, y0, x1, y1] = s.r;
  for (let y = Math.max(0, y0); y <= Math.min(h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) if (P[y * w + x] >>> 24) M[y * w + x] = 1;
  for (const q of s.keep || []) for (let y = Math.max(0, q[1]); y <= Math.min(h - 1, q[3]); y++) for (let x = Math.max(0, q[0]); x <= Math.min(w - 1, q[2]); x++) M[y * w + x] = 0;
  for (const q of s.over || []) for (let y = Math.max(0, q[1]); y <= Math.min(h - 1, q[3]); y++) for (let x = Math.max(0, q[0]); x <= Math.min(w - 1, q[2]); x++) M[y * w + x] = P[y * w + x] >>> 24 ? 2 : 0;
  return M;
}

// One cloth's frames, from the piece's pixels P (w x h, as drawn) and the cloth's mask M. s: its spec, as drawn.
function cloth(P, M, w, h, s, n, seed) {
  const [x0, y0, x1, y1] = s.r, over = s.over || [], kind = s.k, isCloth = (x, y) => x >= 0 && y >= 0 && x < w && y < h && M[y * w + x] === 1;
  const span = kind === 'hang' ? y1 - y0 : x1 - x0;
  const A = s.a ?? (kind === 'hang' ? (span >= 40 ? 2 : 1) : kind === 'string' ? 1 : span >= 48 ? 3 : span >= 22 ? 2 : 1);
  const lam = s.l ?? Math.max(18, Math.round(span * (kind === 'hang' ? 0.95 : 0.8)));
  const dir = s.h === 'R' ? -1 : 1;   // fly: the way the cloth runs from its hoist
  // the frame's box: the cloth's, widened by how far it moves, and over every part that stays in front of it
  let bx0 = x0, by0 = y0, bx1 = x1, by1 = y1;
  if (kind === 'hang') { bx0 -= A + 1; bx1 += A + 1; } else { by0 -= A + 1; by1 += A + 1; }
  for (const q of over) { bx0 = Math.min(bx0, q[0]); by0 = Math.min(by0, q[1]); bx1 = Math.max(bx1, q[2]); by1 = Math.max(by1, q[3]); }
  const fw = bx1 - bx0 + 1, fh = by1 - by0 + 1;
  // the cloth's tones, and which of its pixels are inside it (its outline keeps its own colour)
  const inner = (x, y) => isCloth(x - 1, y) && isCloth(x + 1, y) && isCloth(x, y - 1) && isCloth(x, y + 1), cols = new Map();
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (isCloth(x, y)) { const c = P[y * w + x]; cols.set(c, (cols.get(c) || 0) + 1); }
  const T = tones(cols);
  const out = new ImageData(fw * n, fh), O = new Uint32Array(out.data.buffer), ph0 = seed * 2.399;
  const put = (f, x, y, c) => { const X = x - bx0, Y = y - by0; if (X >= 0 && Y >= 0 && X < fw && Y < fh) O[Y * fw * n + f * fw + X] = c; };
  const tone = (c, sh) => (sh > 0.62 ? T.up.get(c) ?? c : sh < -0.62 ? T.dn.get(c) ?? c : c);
  for (let f = 0; f < n; f++) {
    const th = (TAU * f) / n;
    if (kind === 'hang') {
      // its rows ripple sideways, downwind more than back, the more the lower they hang; the folds run slant from the
      // windward edge, so a step in a row is a crease across the cloth and never a tear (each pixel takes the cloth
      // that the wave has carried to it: nothing is left open)
      const xc = (x0 + x1) / 2;
      for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
        const v = y - y0 + 0.55 * (x - xc) * s.lean, u = Math.min(1, Math.max(0, v / Math.max(1, span))), e = u ** 1.7;
        const a = (TAU * v) / lam - th + ph0, dx = Math.round(e * A * (0.4 * s.lean + 0.6 * Math.sin(a))), sx = x - dx;
        if (!isCloth(sx, y)) continue; const c = Math.cos(a), k = 1 - 0.28 * e;
        put(f, x, y, inner(sx, y) && e > 0.1 ? tone(P[y * w + sx], c > k ? 1 : c < -k ? -1 : 0) : P[y * w + sx]);
      }
    } else {
      for (let x = x0; x <= x1; x++) {
        const d = dir > 0 ? x - x0 : x1 - x, u = d / Math.max(1, span), e = kind === 'string' ? Math.sin(Math.PI * u) : u ** 1.25;
        const a = (TAU * d) / lam - th + ph0, dy = Math.round(e * A * Math.sin(a)), c = Math.cos(a), k = 1 - 0.4 * e, sh = e * A < 0.6 ? 0 : c > k ? 1 : c < -k ? -1 : 0;
        for (let y = y0; y <= y1; y++) if (isCloth(x, y)) put(f, x, y + dy, inner(x, y) ? tone(P[y * w + x], sh) : P[y * w + x]);
      }
    }
    for (let y = Math.max(0, by0); y <= Math.min(h - 1, by1); y++) for (let x = Math.max(0, bx0); x <= Math.min(w - 1, bx1); x++) if (M[y * w + x] === 2) put(f, x, y, P[y * w + x]);
  }
  const c = canvasOf(fw * n, fh); c.getContext('2d').putImageData(out, 0, 0);
  return { c, fw, fh, ox: bx0, oy: by0, n, kind };
}

// A piece that waves: its picture without its cloth (drawn into the room as before, mirrored there if it is mirrored)
// and each cloth's frames as drawn. Cached by piece, variant (a dimmed picture), mirroring and the room's wind.
const CACHE = new Map(), KEEP = 40;
function flagOf(key, variant, specs, im, sx, sy, w, h, flip, lean) {
  const ck = key + '|' + variant + '|' + flip + '|' + lean; let F = CACHE.get(ck);
  if (F) { CACHE.delete(ck); CACHE.set(ck, F); return F; }
  const { c, x, d } = pixels(im, sx, sy, w, h), P = new Uint32Array(d.data.buffer), seed = [...key].reduce((v, ch) => (v * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const mir = (q) => [w - 1 - q[2], q[1], w - 1 - q[0], q[3]];
  let Pd = P; if (flip) { Pd = new Uint32Array(w * h); for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) Pd[y * w + xx] = P[y * w + w - 1 - xx]; }
  const masks = [], cloths = specs.map((s0, i) => {
    masks.push(maskOf(P, w, h, s0));
    const s = flip ? { ...s0, lean, r: mir(s0.r), over: (s0.over || []).map(mir), keep: (s0.keep || []).map(mir), h: s0.h && (s0.h === 'L' ? 'R' : 'L') } : { ...s0, lean };
    return cloth(Pd, maskOf(Pd, w, h, s), w, h, s, s.k === 'fly' ? 12 : 10, (seed + i * 5) % 97);
  });
  // the picture with its cloth taken out
  for (const M of masks) for (let i = 0; i < M.length; i++) if (M[i] === 1) P[i] = 0;
  x.putImageData(d, 0, 0);
  F = { bare: c, cloths, w, h };
  CACHE.set(ck, F); if (CACHE.size > KEEP) CACHE.delete(CACHE.keys().next().value);
  return F;
}

// A picture of a grown room's tileset or of an atlas of its own (src/world.js composeRoom: a house front, a landmark, a
// tower, a camp in the wood), drawn into the strip ctx (from sx) with its anchor at (x, y), as draw() would. One that
// carries its cloth apart (tools/art/cloth.mjs: frames[k].cloth, k~c<i> the cloth, k~u<i> what lies under it or k~b
// the picture without it) is drawn without its cloth out of doors, and the cloth is set waving: once for the picture,
// however many strips it crosses (snap: false where it is only drawn again over a bough's root, src/world.js reback).
export function putFeat(ctx, r, out, at, k, x, y, flip, sx, snap = true) {
  const A = ART.atlases[at], fr = A && A.frames[k], on = !!(fr && fr.cloth && A.img && WAVE.on && !(motion && motion.matches) && openAir(r));
  draw(ctx, at, on && fr.bare ? k + '~b' : k, x - sx, y, flip);
  if (!on) return;
  const wind = out.wind || (out.wind = 1), key = at + '|' + k + '|' + x + '|' + y + '|' + flip, made = (out.waveFeats ||= new Map()), mine = made.get(key) || [];
  fr.cloth.forEach(([rx, ry], i) => {
    const c = A.frames[k + '~c' + i]; if (!c) return;
    if (!fr.bare) draw(ctx, at, k + '~u' + i, (flip ? x - rx : x + rx) - sx, y + ry, flip);
    if (made.has(key)) return;
    const q = flagOf(at + ':' + k + '~c' + i, 0, [{ k: 'hang', r: [0, 0, c.w - 1, c.h - 1] }], A.img, c.x, c.y, c.w, c.h, flip, wind).cloths[0];
    mine.push(instance(out, q, flip ? x - rx + c.ox - c.w : x + rx - c.ox, y + ry - c.oy, 'back', i, wind));
  });
  made.set(key, mine);
  if (snap) shot(out, mine, ctx, sx);
}

// ---- what is painted over a waving piece after it, in the same layer (a stone before the scarecrow, a later prop, the
// stair before a banner): the piece's place is read just after it is drawn, and once the room is painted whatever has
// changed there since is the flag's cover, drawn over its cloth each tick, so the cloth stays behind what stood before it
function shot(out, list, ctx, sx) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  for (const f of list) {
    const x0 = Math.max(0, Math.round(f.x) - sx), y0 = Math.max(0, Math.round(f.y)), x1 = Math.min(W, Math.round(f.x) - sx + f.fw), y1 = Math.min(H, Math.round(f.y) + f.fh);
    if (x1 > x0 && y1 > y0) (out.shots ||= []).push({ f, ctx, sx, x0, y0, w: x1 - x0, h: y1 - y0, d: ctx.getImageData(x0, y0, x1 - x0, y1 - y0) });
  }
}
function covers(a) {
  const L = a.img || {};
  for (const s of a.shots) {
    const now = s.ctx.getImageData(s.x0, s.y0, s.w, s.h), A = new Uint32Array(s.d.data.buffer), B = new Uint32Array(now.data.buffer); let any = false;
    for (let i = 0; i < A.length; i++) if (A[i] !== B[i]) any = true; else B[i] = 0;
    // its layer is the one it was painted into (a piece set on the masonry's layer waves after it)
    const cv = s.ctx.canvas; s.f.layer = (L.tiles || []).includes(cv) ? 'mid' : (L.front || []).includes(cv) ? 'front' : 'back';
    if (!any) continue;
    const c = s.f.cover || (s.f.cover = canvasOf(s.f.fw, s.f.fh)), tmp = canvasOf(s.w, s.h); tmp.getContext('2d').putImageData(now, 0, 0);
    c.getContext('2d').drawImage(tmp, s.x0 + s.sx - Math.round(s.f.x), s.y0 - Math.round(s.f.y));
  }
  a.shots = null;
}

// ---- the room's wind: blowing toward +1 (east) or -1, as its flags fly (from the west where none says otherwise)
function windOf(r, list) { let s = 0; for (const [specs, flip] of list) for (const q of specs) if (q.k === 'fly') s += (q.h === 'R') !== flip ? -1 : 1; return s < 0 ? -1 : 1; }
const hashN = (n) => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function instance(out, q, x, y, layer, i, wind) {
  const s = hashN(Math.round(x) * 7 + Math.round(y) * 13 + i * 101);
  const tpf = q.kind === 'fly' ? 4.4 + s * 1.8 : q.kind === 'string' ? 7 + s * 2 : 8 + s * 3;   // ticks a frame: a flag flaps, a banner swings
  const f = { c: q.c, fw: q.fw, fh: q.fh, n: q.n, k: q.kind, x: x + q.ox, y: y + q.oy, layer, tpf, ph: s * q.n, t: -1, w: 0.003 + s * 0.004, wp: s * 9, wind, cover: null };
  (out.flags ||= []).push(f); return f;
}

// Pieces of an area library in a room (src/areakit.js kitProps): a flag's picture is swapped for its bare one and its
// cloth set to wave. out: the composed room (G.art).
export function waveProps(r, props, out) {
  if (!WAVE.on || (motion && motion.matches) || !openAir(r)) return;
  const area = r.theme, mine = [];
  for (const p of props) { const key = p.ref.includes(':') ? p.ref : area + ':' + p.ref, specs = SPECS[key]; if (specs && p.im) mine.push([p, key, specs]); }
  if (!mine.length) return;
  const wind = out.wind || (out.wind = windOf(r, mine.map(([p, , s]) => [s, !!p.flip])));
  for (const [p, key, specs] of mine) {
    const im = p.im, F = flagOf(key, p.dim || 0, specs, im, 0, 0, im.width, im.height, !!p.flip, wind); if (!F) continue;
    p.im = F.bare; const [x0, y0] = propAt(p), L = propLayer(p), layer = L === 'front' || L === 'mid' ? L : 'back';
    const mine = F.cloths.map((q, i) => instance(out, q, x0, y0, layer, i, wind));
    p.wave = (c, sx) => shot(out, mine, c, sx);   // (src/areakit.js putProp, once it is drawn)
  }
}
// An area's own props in a grown room (src/world.js placeDeco): a flag gets d.bare, its picture without the cloth
export function waveDeco(r, deco, dk, out) {
  for (const d of deco) d.bare = d.put = null;   // (the room's props are placed once and kept: what an earlier painting set is let go)
  if (!WAVE.on || (motion && motion.matches) || !openAir(r) || !deco.length) return;
  const A = ART.atlases[dk]; if (!A || !A.img) return;
  const mine = deco.filter((d) => SPECS[dk + ':' + d.k] && A.frames[d.k]); if (!mine.length) return;
  const wind = out.wind || (out.wind = windOf(r, mine.map((d) => [SPECS[dk + ':' + d.k], false])));
  for (const d of mine) {
    const f = A.frames[d.k], F = flagOf(dk + ':' + d.k, 0, SPECS[dk + ':' + d.k], A.img, f.x, f.y, f.w, f.h, false, wind); if (!F) continue;
    d.bare = F.bare; d.bx = Math.round(d.x) - f.ox; d.by = Math.round(d.y) - f.oy;
    const mine = F.cloths.map((q, i) => instance(out, q, d.bx, d.by, d.layer === 'front' ? 'front' : 'back', i, wind));
    d.put = (c, sx) => { c.drawImage(d.bare, d.bx - sx, d.by); shot(out, mine, c, sx); };   // (src/world.js composeRoom)
  }
}

// ---- the gusts: now and then the wind rises, crossing the room from windward at about four screens a second, and
// falls again; each flag feels it as it passes
function gust(t, x, wind) {
  const tt = t - (wind > 0 ? x : 4000 - x) / 4, P = 330, k = Math.floor(tt / P); let g = 0;
  for (let j = k - 1; j <= k; j++) { const at = j * P + hashN(j) * 160, len = 90 + hashN(j + 77) * 90, u = (tt - at) / len; if (u > 0 && u < 1) g = Math.max(g, Math.sin(Math.PI * u) ** 2 * (0.5 + hashN(j + 31) * 0.7)); }
  return g;
}
// Each tick, after the layer they belong to (src/world.js drawLayer): k is 'back', 'tiles' (the flags of the mid layer)
// or 'front'
export function drawFlags(ctx, k, cx, cy) {
  const a = G.art; if (!a) return; if (!a.flags && a.cloth) bakedCloth(a);
  if (a.shots) covers(a);
  const L = a.flags; if (!L) return;
  const layer = k === 'tiles' ? 'mid' : k, t = G.tick, W = G.ww, H = G.wh, still = !WAVE.on || (motion && motion.matches);
  for (let i = 0; i < L.length; i++) {
    const f = L[i]; if (f.layer !== layer) continue;
    if (f.rest && still) { const q = f.rest; ctx.drawImage(q.c, q.sx, 0, q.w, q.h, Math.round(q.x - cx), Math.round(q.y - cy), q.w, q.h); continue; }   // baked cloth, hung still
    if (f.t < 0) f.t = t; let dt = t - f.t; f.t = t; if (dt < 0 || dt > 20) dt = 1;
    f.ph += (dt / f.tpf) * (1 + 1.3 * gust(t, f.x, f.wind)) * (1 + 0.18 * Math.sin(t * f.w + f.wp));
    if (f.ph > 1e6) f.ph -= Math.floor(f.ph / f.n) * f.n;
    const X = Math.round(f.x - cx), Y = Math.round(f.y - cy); if (X > W || Y > H || X + f.fw < 0 || Y + f.fh < 0) continue;
    ctx.drawImage(f.c, (Math.floor(f.ph) % f.n) * f.fw, 0, f.fw, f.fh, X, Y, f.fw, f.fh);
    if (f.cover) ctx.drawImage(f.cover, X, Y);
  }
}

// ---- art baked whole (Bellmourn, the Gate of Phobos): its layers were baked without the cloth of its flags out of doors,
// and rooms[id].cloth = { src, list: [[layer, x, y, w, h, u]] } is that cloth, side by side in one picture (tools/bake.mjs,
// tools/art/cloth.mjs). All of them are fetched the first time any is wanted (they are small), so it is in when he comes.
const BAKED = new Map();
function bakedCloth(art) {
  if (!BAKED.size) for (const r of Object.values(ART.rooms)) if (r.cloth) { const q = { im: null }, im = new Image(); BAKED.set(r.cloth.src, q); im.onload = () => { q.im = im; }; im.src = 'assets/' + r.cloth.src; }
  const e = BAKED.get(art.cloth.src); if (!e || !e.im) return;
  const out = {};
  art.cloth.list.forEach(([layer, x, y, w, h, u], i) => {
    const F = flagOf(art.cloth.src + ':' + u, 0, [{ k: 'hang', r: [u, 0, u + w - 1, h - 1] }], e.im, 0, 0, e.im.width, e.im.height, false, 1), q = F.cloths[0];
    instance(out, q, x - u, y, layer === 'tiles' ? 'mid' : layer === 'front' ? 'front' : 'back', i, 1);
    out.flags[out.flags.length - 1].rest = { c: e.im, sx: u, w, h, x, y };
  });
  art.flags = out.flags;
}
// every flag of a layer at one frame, at room pixels (for the tools that lay a whole room out: tools/overview.mjs)
export function paintFlags(ctx, k, frame = 0) {
  const a = G.art; if (!a) return; if (a.shots) covers(a);
  const L = a.flags; if (!L) return; const layer = k === 'tiles' ? 'mid' : k;
  for (const f of L) if (f.layer === layer) { const X = Math.round(f.x), Y = Math.round(f.y); ctx.drawImage(f.c, ((frame % f.n) + f.n) % f.n * f.fw, 0, f.fw, f.fh, X, Y, f.fw, f.fh); if (f.cover) ctx.drawImage(f.cover, X, Y); }
}
// the rooms where a flag waves (for tools/flag_sheets.mjs): out of doors, with a piece or a prop that is one
export function rooms(ROOMS) {
  const decoK = new Set(Object.keys(SPECS).filter((k) => k.startsWith('deco_')).map((k) => k.split(':')[0].slice(5)));
  return Object.keys(ROOMS).filter((id) => { if (ART.rooms[id]?.cloth) return true; const r = ROOMS[id]; if (r.gen) r.at(0, 0); if (!openAir(r)) return false;
    const cl = (f) => (((atlasMeta(f.atlas || 'tiles_' + r.theme) || {}).frames || {})[f.k] || {}).cloth;
    return (r.props || []).some((p) => SPECS[p.ref.includes(':') ? p.ref : r.theme + ':' + p.ref]) || (r.gen && !r.kit && (decoK.has(r.theme) || (r.feats || []).some(cl))); });
}
// ---- the pennants on the far towers of a district's skyline (the top of its landmark plate, src/landmarks.js skyline):
// little flat pennants on pole tips against the open sky. They are found in the plate itself (a patch of one colour,
// 8 to 40 px long, with the sky nearly all round it), taken out of a copy of the skyline and waved over it, so the plate
// is never touched and a repainted one is read again as it is.
const SKY = new WeakMap(); let skyShown = null;
function skyOf(im) {
  let S = SKY.get(im); if (S !== undefined) return S;
  S = null; SKY.set(im, S);
  if (!im.complete || !im.naturalWidth) { SKY.delete(im); return null; }
  const W = 1024, H = Math.min(256, im.height), { c, x, d } = pixels(im, 0, 0, W, H), P = new Uint32Array(d.data.buffer), seen = new Uint8Array(W * H), found = [];
  for (let i0 = 0; i0 < W * H; i0++) {
    if (seen[i0] || !(P[i0] >>> 24)) continue;
    const col = P[i0], st = [i0], comp = []; seen[i0] = 1; let x0 = W, y0 = H, x1 = -1, y1 = -1;
    while (st.length) { const i = st.pop(), X = i % W, Y = (i / W) | 0; comp.push(i); if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
      for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < W * H && Math.abs((j % W) - X) <= 1 && !seen[j] && P[j] === col) { seen[j] = 1; st.push(j); } }
    const w = x1 - x0 + 1, h = y1 - y0 + 1; if (w < 8 || w > 40 || h < 3 || h > 14 || comp.length < 20) continue;
    let edge = 0, clear = 0; const own = new Set(comp);
    for (const i of comp) { const X = i % W; for (const j of [X > 0 ? i - 1 : -1, X < W - 1 ? i + 1 : -1, i - W, i + W]) { if (own.has(j)) continue; edge++; if (j < 0 || j >= W * H || !(P[j] >>> 24)) clear++; } }
    if (clear < edge * 0.9) continue;
    // a fleck of the same cloth torn off its tail is the pennant's too
    for (let Y = Math.max(0, y0 - 3); Y <= Math.min(H - 1, y1 + 3); Y++) for (let X = Math.max(0, x0 - 3); X <= Math.min(W - 1, x1 + 3); X++) { const i = Y * W + X; if (!own.has(i) && P[i] === col) { own.add(i); comp.push(i); seen[i] = 1; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } }
    // its hoist is its deeper end (a pennant tapers to the fly)
    const depth = (X) => comp.filter((i) => i % W === X).length;
    found.push({ comp, r: [x0, y0, x1, y1], h: depth(x0) >= depth(x1) ? 'L' : 'R' });
  }
  if (found.length) {
    const M = new Uint8Array(W * H);
    const cloths = found.map((q, i) => { const Mi = new Uint8Array(W * H); for (const j of q.comp) Mi[j] = M[j] = 1; return cloth(P, Mi, W, H, { k: 'fly', h: q.h, r: q.r, a: 1, lean: 1 }, 12, (i * 7 + 3) % 97); });
    for (let i = 0; i < M.length; i++) if (M[i]) P[i] = 0;
    x.putImageData(d, 0, 0);
    S = { bare: c, flags: cloths.map((q, i) => { const s = hashN(i * 31 + q.ox); return { c: q.c, fw: q.fw, fh: q.fh, n: q.n, x: q.ox, y: q.oy, tpf: 4.6 + s * 1.8, ph: s * q.n, t: -1, w: 0.003 + s * 0.004, wp: s * 9, wind: 1 }; }) };
  }
  SKY.set(im, S); return S;
}
// one tile of a skyline at (X, Y) on the view: the plate's top as it is, or without its pennants and with them waving
export function skyTile(g, im, X, Y) {
  const S = WAVE.on && !(motion && motion.matches) ? skyOf(im) : null;
  if (!S) { g.drawImage(im, 0, 0, 1024, 256, X, Y, 1024, 256); return; }
  g.drawImage(S.bare, 0, 0, 1024, S.bare.height, X, Y, 1024, S.bare.height);
  const t = G.tick, L = S.flags; skyShown = S;
  for (let i = 0; i < L.length; i++) { const f = L[i];
    if (f.t !== t) { let dt = f.t < 0 ? 1 : t - f.t; if (dt < 0 || dt > 20) dt = 1; f.t = t; f.ph += (dt / f.tpf) * (1 + 1.3 * gust(t, X + f.x, 1)) * (1 + 0.18 * Math.sin(t * f.w + f.wp)); if (f.ph > 1e6) f.ph -= Math.floor(f.ph / f.n) * f.n; }
    const x = X + f.x, y = Y + f.y; if (x > G.ww || x + f.fw < 0 || y > G.wh || y + f.fh < 0) continue;
    f.sx = x; f.sy = y;   // (where it was last shown, for the tools)
    g.drawImage(f.c, (Math.floor(f.ph) % f.n) * f.fw, 0, f.fw, f.fh, x, y, f.fw, f.fh);
  }
}

// for the tools: every piece that can wave, and its frames built from a picture of it (tools/flag_sheets.mjs pieces)
export const flagKeys = () => Object.keys(SPECS);
export const skyPennants = () => skyShown;
export const framesOf = (key, im, sx = 0, sy = 0, w = im.width, h = im.height, flip = false, lean = 1) => flagOf(key, 'tool', SPECS[key], im, sx, sy, w, h, flip, lean);

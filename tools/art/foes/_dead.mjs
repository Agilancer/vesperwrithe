import {register} from './_orders.mjs';
// Shared painting kit for the dead and the haunted: the five families tools/art/foes/{bones,spectres,heads,gaol,
// mimics}.mjs. The leading underscore keeps tools/bake_packs.mjs from baking this file as a family of its own.
//
//   Pack       one family's atlas and meta: frames are de-duplicated by content, animations carry their own timing,
//              root motion (adv), blow windows (hit, box), missile release (fire, at); fx are missiles and puffs.
//              pack.sheets(dir) writes the labelled contact sheets (every frame of every animation, scaled up).
//   body()     a two-legged rig (hip, lean, curl, arms by angle or target, legs by IK to planted feet)
//   gait()     a walk cycle whose planted feet track the ground exactly for the root motion it reports
//   shading    tone, lit, seg, ball, slab: banded ramps from the one light (upper front), selective outline in Frame
// Nothing here rotates or scales a bitmap: every part is rasterised at the angle and size each frame needs.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, band, dir, add, sub, ikp, blend, len, LIGHT } from '../rig.mjs';
import { INK, GORE, ENV, ZOMBIE, HERO, FOES_DEAD as FD } from '../palette.mjs';

export { Img, C, grid, clamp, lerp, Atlas, hash, bayer, Frame, ribbon, cyl, band, dir, add, sub, ikp, blend, len, LIGHT, INK, GORE, ENV, ZOMBIE, HERO, FD };
export const VOID = C('#0e0814'), WHITE = C('#ffffff');
export const rad = (d) => (d * Math.PI) / 180;
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const perp = (u) => [-u[1], u[0]];
export const mul = (a, k) => [a[0] * k, a[1] * k];
export const rot = (v, deg) => { const a = rad(deg), c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
// a ramp entry for a value in 0..1 (d shifts it by whole steps)
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
export const at = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
// how much light falls across a ribbon at s (-1..1) whose normal is (nx, ny)
export const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
// a limb or rod: cylinder light in hard bands
export const seg = (L, a, b, w0, w1, R, bias = 0, o = {}) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }), o);
// a strip in flat tone with one lit and one shadow edge (crisp: rods, hafts, straps)
export const bar = (L, a, b, w, R, i = 2, o = {}) => ribbon(L, [a, b], [w, w], band(R, i, { hi: 0.2, lo: 0.2 }), { flat: true, ...o });
export const rib = (L, pts, ws, R, bias = 0, o = {}) => ribbon(L, pts, ws, cyl(R, { bias }), o);
// a lit ellipsoid (rx, ry), banded; o.bias, o.lo / o.hi clamp the ramp indices used
export function ball(L, cx, cy, rx, ry, R, o = {}) {
  const lo = o.lo ?? 0, hi = o.hi ?? R.length - 1;
  L.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const w = Math.sqrt(Math.max(0, 1 - u * u - v * v)), d = u * LIGHT[0] + v * LIGHT[1] + w * LIGHT[2]; const t = clamp((d + 0.25) / 1.15 + (o.bias || 0)); return R[clamp(Math.floor(lo + t * (hi - lo + 0.999)), lo, hi)]; });
}
// a flat plate: a polygon in one tone with a lit top / front edge and a dark lower / back edge
export function slab(L, pts, R, i = 2, o = {}) {
  L.poly(pts, (x, y) => R[i]);
  const has = (x, y) => L.a(x, y), W = L.w, H = L.h; let x0 = W, y0 = H, x1 = 0, y1 = 0; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  if (o.edge === false) return;
  for (let y = Math.max(0, Math.floor(y0) - 1); y <= Math.min(H - 1, Math.ceil(y1) + 1); y++) for (let x = Math.max(0, Math.floor(x0) - 1); x <= Math.min(W - 1, Math.ceil(x1) + 1); x++) {
    if (!has(x, y) || L.get(x, y) !== R[i]) continue;
    if (!has(x, y - 1) || (o.front && !has(x + 1, y))) L.px(x, y, R[clamp(i + 1, 0, R.length - 1)]);
    else if (!has(x, y + 1) || (o.back !== false && !has(x - 1, y))) L.px(x, y, R[clamp(i - 1, 0, R.length - 1)]);
  }
}
// hand-pixelled grids, cached; stamp one with its anchor on a point (flip mirrors it about the anchor)
const GRIDS = new Map();
export const spr = (src, pal, key = '') => { const k = src + '|' + key; let g = GRIDS.get(k); if (!g) { g = grid(src, pal); GRIDS.set(k, g); } return g; };
export const stamp = (L, im, at, q, flip = false) => L.blit(im, Math.round(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), Math.round(q[1]) - at[1], { flip });
// dot: a cluster of 1 or 2 px
export const dot = (L, q, c, w = 1, h = w) => L.rect(Math.round(q[0]), Math.round(q[1]), w, h, c);

// ------------------------------------------------------------------------------------------------ motion marks
// a blade's light left behind it: the leading end solid white, breaking up in ordered dither towards the tail
export function smear(L, pts, ws, R = HERO.smear) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / (tot || 1); if (t > 0.72) return Math.abs(s) < 0.55 ? R[R.length - 1] : R[R.length - 2]; return bayer(x, y) < t * 1.5 - 0.1 ? R[t > 0.4 ? R.length - 2 : R.length - 3] : 0; }, { flat: true });
}
// the arc a tip swept around a moving pivot, from (h0, a0) to (h1, a1), reach r (pixel space; angles in dir() degrees)
export function sweep(L, h0, a0, h1, a1, r, w = 4, R = HERO.smear, inner = 0) {
  const pts = [], ws = [], N = 7; for (let i = 0; i <= N; i++) { const t = i / N, h = [lerp(h0[0], h1[0], t), lerp(h0[1], h1[1], t)], u = dir(lerp(a0, a1, t)); pts.push(add(h, u, r - inner * 0.5)); ws.push(lerp(1, w + inner, t * t)); }
  smear(L, pts, ws, R);
}
// erase in an ordered pattern: t = 0 keeps all, 1 removes all (deaths that thin to nothing)
export function dissolve(img, t, cell = 2, seed = 3) { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (bayer(x >> (cell >> 1), y >> (cell >> 1)) * 0.65 + hash(x >> 2, y >> 2, seed) * 0.35 < t) img.px(x, y, 0); return img; }
export function clipFloor(F, row = F.oy) { for (let y = row; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0); }

// ------------------------------------------------------------------------------------------------ the two-legged rig
// d: T torso (hip to neck), UA FA (upper and fore arm), TH SH (thigh, shin), ANK (ankle height), shD (shoulders below
//    the neck), shN shF (near / far shoulder forward of the spine), hipN hipF (hip joints forward of the spine)
// p: hip [x, height], lean (deg, + forward), curl (upper spine, more), an / af [shoulder deg, elbow deg] (0 down,
//    90 forward, 180 up; elbow relative) or anT / afT [x, height] reach targets; fn / ff [x, height, pitch] feet
// World space: x forward, y DOWN, feet on y = 0 (heights in poses are given up, and turned here).
export function body(d, p) {
  const hip = [p.hip[0], -p.hip[1]], u1 = dir(180 - (p.lean || 0)), u2 = dir(180 - (p.lean || 0) - (p.curl || 0));
  const mid = add(hip, u1, d.T * 0.5), neck = add(mid, u2, d.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const sh = (o) => add(add(neck, u2, -(d.shD ?? 2)), f2, o);
  const arm = (s, a, tgt) => {
    if (tgt) { const r = ikp(s, [tgt[0], -tgt[1]], d.UA, d.FA, tgt[2] ?? 1); return { sh: s, el: r.mid, hand: r.end }; }
    const el = add(s, dir(a[0]), d.UA); return { sh: s, el, hand: add(el, dir(a[0] + a[1]), d.FA) };
  };
  const leg = (root, f) => { const r = ikp(root, [f[0], -f[1] - (d.ANK ?? 2)], d.TH, d.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0, foot: [f[0], -f[1]] }; };
  const at = (u, v = 0) => (u < d.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - d.T / 2), f2, v));
  const head = add(add(neck, u2, d.neck ?? 2), [p.hx || 0, -(p.hy || 0)]);
  return { hip, mid, neck, head, u1, u2, f1, f2, at,
    armN: arm(sh(d.shN ?? 1), p.an || [0, 0], p.anT), armF: arm(sh(d.shF ?? -1), p.af || [0, 0], p.afT),
    legN: leg(add(hip, f1, d.hipN ?? 0.6), p.fn || [3, 0, 0]), legF: leg(add(hip, f1, d.hipF ?? -0.8), p.ff || [-3, 0, 0]) };
}
// the angle (dir() degrees) from a to b
export const angOf = (a, b) => (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI;

// A walk: n frames, hip travel D px per cycle (rounded to a multiple of n so every frame moves whole pixels), feet
// planted for `duty` of the cycle and carried back under the hip at exactly the speed the body goes forward.
// o: n, dur (number or (i) => ticks), D, duty, lift, sx (stance centre), H (hip height), bob, phase (the near foot's
// start), pose(ph, i, feet) -> extra pose fields (arms, lean, head), base (fields every frame shares)
export function gait(o) {
  const n = o.n || 8, D = Math.max(n, Math.round((o.D || 16) / n) * n), duty = o.duty ?? 0.6, lift = o.lift ?? 3, sx = o.sx ?? 0, span = D * duty, out = [];
  const foot = (q) => {
    q = ((q % 1) + 1) % 1;
    if (q < duty) { const t = q / duty; return [sx + span / 2 - t * span, 0, t > 0.75 ? (t - 0.75) * 80 : 0]; }                 // planted, the heel peels at the end
    const t = (q - duty) / (1 - duty), e = t * t * (3 - 2 * t); return [sx - span / 2 + e * span, Math.sin(t * Math.PI) * lift + (o.toe ?? 0) * Math.sin(t * Math.PI), t < 0.4 ? 26 - t * 40 : -14 * Math.sin((t - 0.4) / 0.6 * Math.PI)];
  };
  for (let i = 0; i < n; i++) {
    const ph = i / n + (o.phase || 0), fn = foot(ph), ff = foot(ph + 0.5), b = Math.cos((ph * 2 + (o.bobPh ?? 0.08)) * Math.PI * 2);
    const p = { ...(o.base || {}), hip: [(o.base && o.base.hip ? o.base.hip[0] : 0), (o.H || 24) - (o.bob ?? 1) * (0.5 + 0.5 * b)], fn, ff, ...(o.pose ? o.pose(ph, i, { fn, ff }) : {}) };
    out.push({ dur: typeof o.dur === 'function' ? o.dur(i) : o.dur || 6, p, adv: D / n });
  }
  return out;
}
// a key frame
export const kf = (dur, p, x = {}) => ({ dur, p, ...x });

// ------------------------------------------------------------------------------------------------ a family's pack
const FONT = {
  A: '.#.|#.#|###|#.#|#.#', B: '##.|#.#|##.|#.#|##.', C: '.##|#..|#..|#..|.##', D: '##.|#.#|#.#|#.#|##.', E: '###|#..|##.|#..|###', F: '###|#..|##.|#..|#..',
  G: '.##|#..|#.#|#.#|.##', H: '#.#|#.#|###|#.#|#.#', I: '###|.#.|.#.|.#.|###', J: '..#|..#|..#|#.#|.#.', K: '#.#|#.#|##.|#.#|#.#', L: '#..|#..|#..|#..|###',
  M: '#.#|###|###|#.#|#.#', N: '##.|#.#|#.#|#.#|#.#', O: '.#.|#.#|#.#|#.#|.#.', P: '##.|#.#|##.|#..|#..', Q: '.#.|#.#|#.#|##.|.##', R: '##.|#.#|##.|#.#|#.#',
  S: '.##|#..|.#.|..#|##.', T: '###|.#.|.#.|.#.|.#.', U: '#.#|#.#|#.#|#.#|###', V: '#.#|#.#|#.#|#.#|.#.', W: '#.#|#.#|###|###|#.#', X: '#.#|#.#|.#.|#.#|#.#',
  Y: '#.#|#.#|.#.|.#.|.#.', Z: '###|..#|.#.|#..|###', 0: '###|#.#|#.#|#.#|###', 1: '.#.|##.|.#.|.#.|###', 2: '##.|..#|.#.|#..|###', 3: '##.|..#|.#.|..#|##.',
  4: '#.#|#.#|###|..#|..#', 5: '###|#..|##.|..#|##.', 6: '.##|#..|###|#.#|###', 7: '###|..#|.#.|.#.|.#.', 8: '###|#.#|###|#.#|###', 9: '###|#.#|###|..#|##.',
  '-': '...|...|###|...|...', _: '...|...|...|...|###', '.': '...|...|...|...|.#.', ':': '...|.#.|...|.#.|...', '/': '..#|..#|.#.|#..|#..', '(': '.#.|#..|#..|#..|.#.',
  ')': '.#.|..#|..#|..#|.#.', "'": '.#.|.#.|...|...|...', ',': '...|...|...|.#.|#..', '+': '...|.#.|###|.#.|...', '=': '...|###|...|###|...', '#': '#.#|###|#.#|###|#.#', ' ': '...|...|...|...|...',
};
export function text(img, s, x, y, c) { for (const ch of String(s).toUpperCase()) { const g = FONT[ch] || FONT[' ']; g.split('|').forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] === '#') img.px(x + i, y + j, c); }); x += 4; } return x; }
const fnv = (img, ox, oy) => { let h = 2166136261 ^ img.w ^ (img.h << 12) ^ (ox << 4) ^ (oy << 20); const d = img.d; for (let i = 0; i < d.length; i++) { h = Math.imul(h ^ d[i], 16777619); } return h >>> 0; };

export class Pack {
  constructor(id, o = {}) { this.id = id; this.atlas = new Atlas(o.w || 1024); this.meta = { kinds: { _fx: {} } }; this.seen = new Map(); this.n = 0; this.log = []; this.names = {}; }
  put(F, tag = 'f') {
    const img = F.img, h = fnv(img, F.ox, F.oy) + ':' + img.w + 'x' + img.h; let k = this.seen.get(h); if (k) return k;
    k = `${tag}${(this.n++).toString(36)}`; this.atlas.add(k, img, { ox: F.ox, oy: F.oy }); if(F.repose) register(this.atlas,F,F.pose,F.repose);
    this.seen.set(h, k); return k;
  }
  // frames: [{ dur, F }]; extra: anything the game reads (hit, box, fire, at, adv...)
  anim(kind, name, frames, extra = {}) {
    const m = { frames: [], dur: [], loop: !!extra.loop, ...extra }; delete m.sheet;
    for (const fr of frames) { m.frames.push(this.put(fr.F, kind.slice(0, 3))); m.dur.push(Math.max(1, Math.round(fr.dur))); }
    if (frames.some((fr) => fr.adv)) { m.adv = frames.map((fr) => fr.adv || 0); m.speed = +(m.adv.reduce((s, v) => s + v, 0) / m.dur.reduce((s, v) => s + v, 0)).toFixed(4); }
    (this.meta.kinds[kind] || (this.meta.kinds[kind] = {}))[name] = m;
    this.log.push({ kind, anim: name, frames: frames.map((fr, i) => ({ img: fr.F.img, ox: fr.F.ox, oy: fr.F.oy, dur: m.dur[i], hit: extra.hit && i >= extra.hit[0] && i <= extra.hit[1], fire: extra.fire === i })) });
    return m;
  }
  // missiles and puffs: frames played in order (o.dur ticks each), or one per heading (o.angles: frame i points i/n of a
  // turn round from +x). Kept under the pseudo-kind _fx, so the game reaches them with F.an({ atlas, kind: '_fx', anim })
  fx(name, Fs, o = {}) {
    const keys = Fs.map((F) => this.put(F, 'x_'));
    this.meta.kinds._fx[name] = { frames: keys, dur: o.dur || 4, loop: true, ...o };
    this.log.push({ kind: '_fx', anim: name, frames: Fs.map((F) => ({ img: F.img, ox: F.ox, oy: F.oy, dur: o.dur || 4 })) });
  }
  name(kind, s) { this.names[kind] = s; }
  // clips added to kinds that were already painted (jump and land everywhere, plus `more`: { kind: [clip names] }) are
  // polished with their kind but do not weigh in on its tones, so its old frames bake exactly as they were
  keepTones(more = {}) {
    for (const [id, k] of Object.entries(this.meta.kinds)) { if (id.startsWith('_') || k._polish === false) continue; const skip = ['jump', 'land', ...(more[id] || [])].filter((n) => k[n]); if (skip.length) k._polish = { ...(k._polish || {}), skip }; }
  }
  bake() { return { atlas: this.atlas, meta: this.meta }; }

  // contact sheets: one per kind (every frame of every animation, its ticks under it, blow frames marked red, the
  // missile's release marked gold), one of the fx, and one of every kind at rest beside the hero for scale
  sheets(dir, scale = 3) {
    fs.mkdirSync(dir, { recursive: true }); const kinds = [...new Set(this.log.map((l) => l.kind))], files = [];
    const bg = [C('#24223f'), C('#2c2848')], lab = C('#d8d0c0'), dim = C('#8a84a0'), red = C('#e0503a'), gold = C('#f0c040'), floor = C('#4a4466');
    for (const kind of kinds) {
      const rows = this.log.filter((l) => l.kind === kind); let L = 0, R = 0, T = 0, B = 0;
      for (const r of rows) for (const f of r.frames) { const b = f.img.bounds(); if (!b) continue; L = Math.min(L, b.x - f.ox); R = Math.max(R, b.x + b.w - f.ox); T = Math.min(T, b.y - f.oy); B = Math.max(B, b.y + b.h - f.oy); }
      const cw = R - L + 6, ch = B - T + 12, labW = 52, cols = Math.max(4, Math.min(12, Math.floor(1300 / scale / cw))), lines = rows.reduce((s, r) => s + Math.ceil(r.frames.length / cols), 0);
      const img = new Img(labW + cols * cw, 12 + lines * ch); img.rect(0, 0, img.w, img.h, C('#16142a'));
      text(img, (kind === '_fx' ? this.id + ' fx' : kind) + (this.names[kind] ? '  ' + this.names[kind] : ''), 2, 3, gold);
      let y = 12;
      for (const r of rows) {
        text(img, r.anim, 2, y + 3, lab); text(img, r.frames.length + 'F ' + r.frames.reduce((s, f) => s + f.dur, 0) + 'T', 2, y + 10, dim);
        r.frames.forEach((f, i) => {
          const cx = labW + (i % cols) * cw, cy = y + Math.floor(i / cols) * ch; img.rect(cx, cy, cw - 1, ch - 1, bg[(i + (cy / ch | 0)) & 1]);
          const ox = cx + 3 - L, oy = cy + 2 - T; img.hline(cx, cx + cw - 2, oy, floor); img.blit(f.img, ox - f.ox, oy - f.oy);
          text(img, f.dur, cx + 2, cy + ch - 7, f.hit ? red : f.fire ? gold : dim); if (f.hit) img.rect(cx + cw - 5, cy + ch - 6, 3, 3, red); if (f.fire) img.rect(cx + cw - 5, cy + ch - 6, 3, 3, gold);
        });
        y += Math.ceil(r.frames.length / cols) * ch;
      }
      const sc = Math.max(2, Math.min(scale, Math.floor(4000 / img.w))), file = `${dir}/${this.id}_${kind.replace(/^_/, '')}.png`; img.save(file, sc); files.push(file);
    }
    // the line-up: every kind's first idle frame, with the hero for scale
    const kindsOnly = kinds.filter((k) => k !== '_fx'), hero = heroIdle(), first = kindsOnly.map((k) => { const r = this.log.find((l) => l.kind === k && /^idle|^hang|^sleep|^wall/.test(l.anim)) || this.log.find((l) => l.kind === k); return { k, f: r.frames[0] }; });
    let W = 6, H = 0; const cells = []; if (hero) { cells.push({ k: 'STRAKER', f: hero }); }
    for (const c of [...cells, ...first]) { const b = c.f.img.bounds(); c.L = b.x - c.f.ox; c.R = b.x + b.w - c.f.ox; c.T = b.y - c.f.oy; c.w = Math.max(c.R - c.L, c.k.length * 4) + 8; W += c.w; H = Math.max(H, -c.T); }
    const line = new Img(W, H + 26); line.rect(0, 0, line.w, line.h, C('#16142a')); let x = 6; const base = H + 6;
    line.hline(0, W - 1, base, floor);
    for (const c of [...cells, ...first]) { line.blit(c.f.img, x - c.L - c.f.ox, base - c.f.oy); text(line, c.k, x, base + 4, lab); text(line, (this.names[c.k] || '').slice(0, Math.floor(c.w / 4) - 1), x, base + 11, dim); x += c.w; }
    const file = `${dir}/${this.id}__lineup.png`; line.save(file, Math.max(2, Math.min(3, Math.floor(4000 / line.w)))); files.push(file);
    return files;
  }
}
// the hero's first idle frame, read back from the baked atlas (for scale on the line-up sheet); null if not baked yet
function heroIdle() {
  try {
    const j = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases.hero, f = j.frames[j.anims.idle.frames[0]], png = readPng('assets/' + j.src);
    const img = new Img(f.w, f.h); for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) img.d[y * f.w + x] = png.get(f.x + x, f.y + y); return { img, ox: f.ox, oy: f.oy };
  } catch { return null; }
}
export function readPng(file) {
  const buf = fs.readFileSync(file); let p = 8, W = 0, H = 0; const idat = [];
  while (p < buf.length) { const n = buf.readUInt32BE(p), type = buf.toString('ascii', p + 4, p + 8), data = buf.subarray(p + 8, p + 8 + n); if (type === 'IHDR') { W = data.readUInt32BE(0); H = data.readUInt32BE(4); } if (type === 'IDAT') idat.push(data); p += 12 + n; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), img = new Img(W, H), st = W * 4, prev = Buffer.alloc(st), cur = Buffer.alloc(st);
  for (let r = 0; r < H; r++) { const f = raw[r * (st + 1)]; raw.copy(cur, 0, r * (st + 1) + 1, (r + 1) * (st + 1));
    for (let i = 0; i < st; i++) { const a = i >= 4 ? cur[i - 4] : 0, b = prev[i], c = i >= 4 ? prev[i - 4] : 0; let v = cur[i];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1; else if (f === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; } cur[i] = v & 255; }
    for (let x = 0; x < W; x++) img.d[r * W + x] = ((cur[x * 4 + 3] << 24) | (cur[x * 4 + 2] << 16) | (cur[x * 4 + 1] << 8) | cur[x * 4]) >>> 0; cur.copy(prev); }
  return img;
}

// ------------------------------------------------------------------------------------------------ small things in flight
// n views of a thing at n headings: painter(L, u, nrm, c) draws it pointing along u about the pixel centre c
export function headings(n, size, painter, o = {}) {
  const out = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], F = new Frame(size, size, size >> 1, size >> 1); F.part((L) => painter(L, u, perp(u), [size >> 1, size >> 1], i)); if (o.outline !== false) F.finish({ selout: o.selout ?? false }); out.push(F); }
  return out;
}
// a little frame for a puff or a spark, drawn about its centre
export function puff(size, painter, o = {}) { const F = new Frame(size, size, size >> 1, o.oy ?? size >> 1); F.part((L) => painter(L, [size >> 1, o.oy ?? size >> 1])); if (o.outline) F.finish({ selout: false }); return F; }
// a flame tongue (ENV.flame by default) rising from c: k 0..1 the flicker phase, h its height, w its width
export function flame(L, c, h, w, k = 0, R = ENV.flame, lean = 0) {
  const pts = [], ws = [], N = 6; for (let i = 0; i <= N; i++) { const t = i / N; pts.push([c[0] + Math.sin(t * 3.1 + k * 6.28) * w * 0.25 * t + lean * t * h * 0.4, c[1] - t * h]); ws.push(w * (1 - t * 0.85) * (0.9 + 0.1 * Math.sin(k * 6.28 + t * 4))); }
  ribbon(L, pts, ws, (s, u) => { const t = u / h, cs = Math.abs(s); return t > 0.82 && cs > 0.4 ? 0 : R[clamp(Math.round((R.length - 1) * (1 - t * 0.7 - cs * 0.45)), 0, R.length - 1)]; });
}

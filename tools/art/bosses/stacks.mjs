// The boss of the Long Library: THE LAST ARCHIVIST. He is painted in _stacks_archivist.mjs (see the foot of this file),
// which this painter bakes as atlas boss_stacks.
//
// The top of this file is the KIT shared by the painters of the second set of bosses (lab, aqueduct, ossuary, armoury
// import it from here): shading, a pack that dedupes keyed poses into an atlas, angle sets, and a labelled contact sheet.
import { Img, C, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, cloth, dir, add, sub, len, LIGHT, ikp } from '../rig.mjs';
import { BOSSES_2 as B2, ENV, ZOMBIE as Z, HERO, GORE, INK } from '../palette.mjs';

// ================================================================================================ KIT
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
// light on a surface whose normal is (nx, ny, nz) (y down, z toward the viewer), mapped to 0..1
export const lit3 = (nx, ny, nz) => (nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] + 0.34) / 1.3;
// shade for Img.ellipse: a ball lit from the upper front, in hard bands
export const ballShade = (R, o = {}) => (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return tone(R, lit3(u, v, nz) * (o.k ?? 1) + (o.bias || 0), o.d || 0); };
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const rot = (p, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
export const capsuleD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t); };
export const tube = (L, a, b, w0, w1, R, bias = 0) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }));
// paint a constructed shape: fn(x, y) in shape space -> colour or 0; the shape is turned by `deg` about its origin and
// set down at pixel q (the geometry turns, never a bitmap). r = half the box searched, in pixels
export function construct(L, q, r, deg, fn, flipX = false) {
  const a = (-deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  for (let py = -r; py < r; py++) for (let px = -r; px < r; px++) {
    const wx = (px + 0.5) * (flipX ? -1 : 1), wy = py + 0.5, c = fn(wx * ca - wy * sa, wx * sa + wy * ca);
    if (c) L.px(Math.round(q[0]) + px, Math.round(q[1]) + py, c);
  }
}
// a flat polygon in one tone with its lit top edge a step up and its foot a step down
export function slab(L, pts, R, i, o = {}) {
  L.poly(pts, (x, y) => tone(R, 0, i));
  if (o.edge !== false) { const w = L.w, h = L.h, tmp = Img.from(L); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = tmp.d[y * w + x]; if (c !== R[i]) continue; if (!tmp.a(x, y - 1)) L.px(x, y, R[Math.min(R.length - 1, i + 1)]); else if (!tmp.a(x, y + 1)) L.px(x, y, R[Math.max(0, i - 1)]); } }
}
// motion smear behind a swing: bright at the leading end, breaking into dither toward the tail (dither is allowed for smears)
export function smear(L, pts, ws, R = GORE.flash) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / (tot || 1); if (t > 0.72) return Math.abs(s) < 0.55 ? R[3] : R[2]; return bayer(x, y) < t * 1.5 - 0.1 ? R[t > 0.4 ? 2 : 1] : 0; }, { flat: true });
}

// ---- a 3 x 5 pixel font for the contact sheets
const GLYPH = {
  A: '.#.#.#####.##.#',
  B: '##.#.###.#.###.',
  C: '.###..#..#...##',
  D: '##.#.##.##.###.',
  E: '####..##.#..###',
  F: '####..##.#..#..',
  G: '.###..#.##.#.##',
  H: '#.##.#####.##.#',
  I: '###.#..#..#.###',
  J: '..#..#..##.#.#.',
  K: '#.##.###.#.##.#',
  L: '#..#..#..#..###',
  M: '#.########.##.#',
  N: '##.#.##.##.##.#',
  O: '.#.#.##.##.#.#.',
  P: '##.#.###.#..#..',
  Q: '.#.#.##.##.#.##',
  R: '##.#.###.#.##.#',
  S: '.###...#...###.',
  T: '###.#..#..#..#.',
  U: '#.##.##.##.####',
  V: '#.##.##.##.#.#.',
  W: '#.##.########.#',
  X: '#.##.#.#.#.##.#',
  Y: '#.##.#.#..#..#.',
  Z: '###..#.#.#..###',
  '0': '.#.#.##.##.#.#.',
  '1': '.#.##..#..#.###',
  '2': '##...#.#.#..###',
  '3': '##...#.#...###.',
  '4': '#.##.####..#..#',
  '5': '####..##...###.',
  '6': '.###..##.#.#.#.',
  '7': '###..#.#..#..#.',
  '8': '.#.#.#.#.#.#.#.',
  '9': '.#.#.#.##..###.',
  '_': '............###',
  '-': '......###......',
  '.': '.............#.',
  ':': '....#.....#....',
  '/': '..#..#.#.#..#..',
  '(': '.#.#..#..#...#.',
  ')': '.#...#..#..#.#.',
  ' ': '...............',
  '>': '#...#...#.#.#..',
  '+': '....#.###.#....',
};
export function label(img, x, y, s, c = C('#f2e6c8'), sh = C('#04030c')) {
  for (const [dx, dy, col] of [[1, 1, sh], [0, 0, c]]) { let cx = x + dx; for (const ch of String(s).toUpperCase()) { const g = GLYPH[ch] || GLYPH[' ']; for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '#') img.px(cx + i, y + dy + j, col); cx += 4; } }
}
// A labelled contact sheet: items { img, ox, oy, label, group }. Each group gets a heading and its frames side by side,
// lined up on their origins (a small cross marks it), at `scale`.
export function contactSheet(items, { scale = 2, maxW = 1400, title = '' } = {}) {
  const groups = []; for (const it of items) { let g = groups.find((q) => q.name === it.group); if (!g) groups.push((g = { name: it.group, list: [] })); g.list.push(it); }
  const BG = [C('#1f1c33'), C('#26233e')], HEAD = C('#c995ff'), LAB = C('#b9c4d6'), ORG = C('#5e4c56');
  let y = title ? 12 : 2; const place = [];
  for (const g of groups) {
    let l = 0, r = 0, u = 0, d = 0; for (const it of g.list) { l = Math.max(l, it.ox); r = Math.max(r, it.img.w - it.ox); u = Math.max(u, it.oy); d = Math.max(d, it.img.h - it.oy); }
    const cw = Math.max(l + r + 6, 4 * Math.max(...g.list.map((it) => it.label.length)) + 4), ch = u + d + 14, cols = Math.max(1, Math.floor(maxW / cw));
    place.push({ g, y, l, u, cw, ch, cols }); y += 9 + Math.ceil(g.list.length / cols) * ch;
  }
  const W = Math.min(maxW, Math.max(...place.map((p) => Math.min(p.g.list.length, p.cols) * p.cw))) + 4, img = new Img(W, y + 2);
  img.rect(0, 0, W, y + 2, C('#14111f')); if (title) label(img, 3, 3, title, HEAD);
  for (const p of place) {
    label(img, 3, p.y + 1, p.g.name || '', HEAD);
    p.g.list.forEach((it, i) => { const cx = 2 + (i % p.cols) * p.cw, cy = p.y + 9 + Math.floor(i / p.cols) * p.ch; img.rect(cx, cy, p.cw - 1, p.ch - 1, BG[(i + Math.floor(i / p.cols)) & 1]);
      const ox = cx + 3 + p.l, oy = cy + 2 + p.u; img.blit(it.img, ox - it.ox, oy - it.oy); for (let k = -2; k <= 2; k++) { if (!img.a(ox + k, oy) || k === 0) img.px(ox + k, oy, ORG); if (!img.a(ox, oy + k)) img.px(ox, oy + k, ORG); }
      label(img, cx + 2, cy + p.ch - 8, it.label, LAB); });
  }
  return scale > 1 ? img.scale(scale) : img;
}
// A pack: one boss's atlas, its meta (kinds[id][anim] = { frames, dur, loop }) and a preview list for the sheet.
export class Pack {
  constructor(id) { this.id = id; this.atlas = new Atlas(1024); this.meta = { kinds: { [id]: {} } }; this.preview = []; this.seen = new Map(); this.n = 0; }
  // one named frame. src: an Img (give ox, oy) or a Frame (its own origin)
  put(name, src, group = '', ox, oy) { const img = src.img || src, X = src.img ? src.ox : ox, Y = src.img ? src.oy : oy; this.atlas.add(name, img, { ox: X, oy: Y }); this.preview.push({ img, ox: X, oy: Y, label: name, group }); return name; }
  // a keyed animation: list of { dur, key, make } (make() returns a Frame); a pose drawn once is reused by its key
  anim(name, list, loop = false, extra = {}) {
    const m = (this.meta.kinds[this.id][name] = { frames: [], dur: list.map((f) => f.dur), loop, ...extra });
    for (const f of list) { let k = this.seen.get(f.key); if (!k) { k = this.put(`${this.id}_${this.n++}`, f.make(), name); this.seen.set(f.key, k); } else this.preview.push({ ...this.preview.find((p) => p.label === k), group: name }); m.frames.push(k); }
    return m;
  }
  // a part drawn at n angles: names `${name}_${i}`, i = 0 .. n-1 for angle 360 i / n in dir() terms (0 down, 90 forward)
  angles(name, n, make, group = name) { for (let i = 0; i < n; i++) this.put(`${name}_${i}`, make((360 * i) / n, i), group); }
  info(name, data) { this.meta.kinds[this.id][name] = data; }
  done() { return { atlas: this.atlas, meta: this.meta, preview: this.preview }; }
}
// save a contact sheet of a pack when a painter is run on its own:  node tools/art/bosses/<area>.mjs [outDir]
export function sheetMain(url, bake, title) {
  if (!process.argv[1] || !url.endsWith(process.argv[1].split('/').pop())) return;
  const out = (process.argv[2] || '.').replace(/\/$/, '');
  Promise.resolve(bake()).then((r) => { const b = r.atlas.build(); console.log(title, 'atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
    contactSheet(r.preview, { scale: 2, title }).save(`${out}/sheet_${title.toLowerCase().replace(/[^a-z]+/g, '_')}.png`); b.img.save(`${out}/atlas_${title.toLowerCase().replace(/[^a-z]+/g, '_')}.png`); });
}

// ================================================================================================ THE LAST ARCHIVIST
// his painters are files of their own (_archivist.mjs the figure, _cloth, _clips and _kit); this one only bakes them. w: 0 with the Ledger whole, 1 with it
// torn, 2 the loose pieces of the fight. (_stacks_archivist.mjs is the painter he had before: history.)
const KEYS = ['lamp', 'pack', 'head', 'eye', 'face', 'crown', 'beard', 'book', 'nib', 'plume', 'waist', 'chest', 'hand', 'handF', 'hem'];
export async function form(w) {
  const [{ OX, OY }, { CLIPS, CLIPS2 }, { kit }, { Tight, figurePack }, { Pack: Sheets }] = await Promise.all(['./_archivist.mjs', './_archivist_clips.mjs', './_archivist_kit.mjs', './_figure.mjs', './_phobos.mjs'].map((f) => import(new URL(f, import.meta.url))));
  const pk = new Sheets('stacks'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'stacks', new URL('./_archivist.mjs', import.meta.url).href, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.stacks; for (const n of Object.keys(L)) K[n].key = L[n].key;
  return pk;
}
export const bake = async () => (await form(0)).bake();

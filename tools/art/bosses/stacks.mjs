// The boss of the Long Library: THE LAST ARCHIVIST. The castle's last keeper of records, grown gaunt and tall among the
// stacks: a hunched scholar half again the height of a door, hooded in ink-black, robed in vellum gone grey, the hem a
// fringe of loose pages, a hump of ledgers strapped to his back, round brass spectacles that burn like lamps. He floats
// a little off the floor. In the near hand a quill as long as a man (he thrusts it like the lance it has become), in
// the far hand the Ledger, which he riffles to loose its pages and slams shut to bring the shelves down.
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
const VL = B2.vellum, IK = B2.ink, AS = B2.ashen, LN = B2.lens, WD = ENV.wood, GD = ENV.gold, LE = HERO.leather, VOID = C('#0e0814');
const UA = 25, FA = 23, QUILL = 78, COWL = [IK[0], IK[1], IK[1], IK[2], IK[3]], ROBE = VL.slice(0, 6);
// the base pose: he hangs a little forward, the Ledger open at his far shoulder, the quill upright in the near hand
const BASE = { lean: 16, ph: 0, sw: 0, head: 0, hx: 0, hy: 0, mouth: 0, glow: 0, na: [24, 76], qa: 96, la: [-22, -8], book: 'open', front: false, ink: 0, torn: 0, sm: null, curl: 24, drop: 0, kneel: 0 };

// the head, constructed in head space (x forward, y down, origin where the neck meets the skull): the cowl with its
// peak thrown back, the long gaunt face sunk in its opening, a nose like a beak, the spectacles, the paper beard
function headFn(p) {
  const g = p.glow, open = p.mouth;
  return (x, y) => {
    // spectacles: the near lens a ring of brass round a lamp, a bridge, the far lens past the nose
    const ld = Math.hypot(x - 6.6, y + 10.6);
    if (ld < 3.4) return ld > 2.4 ? (y < -11.5 ? GD[4] : GD[2]) : g >= 2 ? (ld < 1.4 ? LN[4] : LN[3]) : g ? (ld < 1 ? LN[4] : LN[2]) : ld < 1 ? LN[3] : LN[1];
    if (Math.abs(y + 11.4) < 0.6 && x > 9.6 && x < 11.6) return GD[3];
    const fd = Math.hypot(x - 12.4, y + 11.2); if (fd < 1.6) return g ? LN[2] : LN[1];
    // the face: brow, long nose, hollow cheek, a thin mouth (or a black gape), the chin
    if (capsuleD(x, y, [10.6, -9.6], [15.2, -5.2]) < 1.5) return y < -7.4 ? AS[4] : AS[2];          // the nose
    if (open && x > 6.2 && x < 11.2 && y > -3.8 && y < -3.8 + open * 2.4) return y < -3 ? AS[1] : VOID;
    if (!open && x > 7 && x < 11.4 && Math.abs(y + 3.4) < 0.5) return AS[0];
    const face = ((x - 7) / 5.6) ** 2 + ((y + 6.5) / 9.2) ** 2;
    if (face < 1) { if (x < 3.2) return IK[0]; const nx = (x - 7) / 5.6, ny = (y + 6.5) / 9.2; if (x > 4 && x < 7.8 && y > -8.4 && y < -4.4) return AS[1]; return tone(AS, lit3(nx, ny, Math.sqrt(Math.max(0, 1 - face))) + 0.05); }
    // the cowl: a round crown, the peak flung back, the deep opening, the drape onto the shoulders
    const crown = ((x + 1) / 10.5) ** 2 + ((y + 10) / 11) ** 2, peak = capsuleD(x, y, [-4, -14], [-15, -21]) < 3.2 - Math.max(0, -x - 4) * 0.12, drape = x < 6 && x > -12 && y > -6 && y < 5 && x - y * 0.4 < 5;
    if (crown < 1 || peak || drape) {
      if (crown < 1 && x > 1 && y > -16 && y < 4) return x > 4.6 ? IK[1] : IK[0];   // the dark inside the opening
      const nx = clamp((x + 1) / 10.5, -1, 1), ny = clamp((y + 10) / 11, -1, 1), v = lit3(nx, ny, Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny))) + Math.sin((x - y) * 0.7) * 0.06;
      return tone(COWL, v * 0.95 + 0.04, 0);
    }
    // the beard: three strips of paper hanging from the chin
    return 0;
  };
}
function beard(L, q, p) {
  const sw = p.sw * 0.5 + (p.lean - 16) * 0.12;
  for (const [ox, n, w, s] of [[6.5, 18, 2.6, 0], [9, 22, 2.4, 1], [11, 14, 2, 2]]) {
    const a = add(q, [ox, -2]), pts = [a, [a[0] - sw * 0.3 - 1, a[1] + n * 0.5], [a[0] - sw - 2 + s * 0.5, a[1] + n]];
    ribbon(L, pts, [w, w, w - 0.6], (ss, u, x, y) => (u > n - 1 && hash(x, s) > 0.5 ? 0 : (u % 5) < 0.9 ? VL[3] : ss > 0.2 ? VL[6] : VL[5]), { flat: true });
  }
}
// the Ledger, open toward the viewer: board covers in oxblood leather with brass corners, ruled pages with lines of ink;
// 'r0'..'r2' leaves lifting as it is riffled; 'shut' its front board with the bell of the castle tooled in gold
function ledger(L, c, kind) {
  const x0 = Math.round(c[0]), y0 = Math.round(c[1]), CB = ENV.carpet;
  if (kind === 'shut') {
    L.rect(x0 - 12, y0 - 16, 24, 32, CB[1]); L.rect(x0 - 11, y0 - 15, 22, 30, CB[2]); L.rect(x0 - 11, y0 - 15, 22, 2, CB[3]); L.rect(x0 + 10, y0 - 15, 1, 30, CB[1]);
    for (const [dx, dy] of [[-12, -16], [9, -16], [-12, 13], [9, 13]]) { L.rect(x0 + dx, y0 + dy, 3, 3, GD[3]); L.px(x0 + dx + 1, y0 + dy, GD[4]); }
    for (let j = -14; j <= 14; j++) L.px(x0 + 12, y0 + j, j % 3 ? VL[5] : VL[3]);   // the page block at the fore-edge
    const bell = ['..XX..', '.XXXX.', '.XXXX.', 'XXXXXX', '..X...']; bell.forEach((r, j) => { for (let i = 0; i < 6; i++) if (r[i] === 'X') L.px(x0 - 3 + i, y0 - 4 + j, j === 0 ? GD[4] : GD[3]); });
    return;
  }
  // boards behind the leaves, the leaves, the gutter, lines of ink
  L.rect(x0 - 24, y0 - 15, 48, 30, CB[1]); L.rect(x0 - 23, y0 - 14, 46, 28, CB[2]);
  for (const s of [-1, 1]) {
    const xa = s < 0 ? x0 - 22 : x0 + 1, xb = s < 0 ? x0 - 1 : x0 + 22;
    for (let x = xa; x <= xb; x++) { const t = s < 0 ? (xb - x) / 21 : (x - xa) / 21, sag = Math.round(Math.sin(t * Math.PI) * 1.5 + (1 - t) * 1.2); for (let y = y0 - 13 + sag; y <= y0 + 12 - sag * 0.4; y++) L.px(x, y, t < 0.12 ? VL[3] : s > 0 ? VL[5] : VL[4]); }
    for (let r = 0; r < 7; r++) { const y = y0 - 9 + r * 3; for (let x = xa + 3; x <= xb - 3; x++) if (hash(x >> 1, r * 7 + s) > 0.32) L.px(x, y, r === 0 ? ENV.carpet[2] : IK[2]); }
  }
  for (let y = y0 - 13; y <= y0 + 12; y++) L.px(x0, y, VL[2]);
  L.vline(x0 + 3, y0 + 12, y0 + 19, ENV.carpet[3]); L.px(x0 + 3, y0 + 19, ENV.carpet[2]);   // the ribbon marker
  for (const [dx, dy] of [[-24, -15], [21, -15], [-24, 12], [21, 12]]) { L.rect(x0 + dx, y0 + dy, 3, 3, GD[2]); L.px(x0 + dx + 1, y0 + dy, GD[4]); }
  if (kind[0] === 'r') { // leaves lifting off the right hand page and turning over
    const k = +kind[1];
    for (let n = 0; n < 3; n++) { const t = ((k + n) % 3) / 3, w = Math.round(20 * Math.cos(t * Math.PI)), h = Math.round(Math.sin(t * Math.PI) * 7);
      const xa = Math.min(x0, x0 + w), xb = Math.max(x0, x0 + w); for (let x = xa; x <= xb; x++) { const f = w ? Math.abs((x - x0) / w) : 0, lift = Math.round(Math.sin(f * Math.PI) * h); for (let y = y0 - 13 - lift; y <= y0 + 11 - lift; y++) L.px(x, y, n === 1 ? VL[6] : VL[5]); L.px(x, y0 - 13 - lift, VL[6]); L.px(x, y0 + 11 - lift, VL[3]); } }
  }
}
function quill(L, hnd, a, p) {
  // nib forward of the fist, the bare shaft through it, the vane trailing back past the wrist and the elbow
  const u = dir(a), n = [-u[1], u[0]], nib = add(hnd, u, 26), at = (s, t) => add(add(hnd, u, s), n, t), V = QUILL - 26;
  const vane = (side, w0) => { const pts = [], ws = []; for (let s = -4; s >= -V; s -= 5) { const t = (-4 - s) / (V - 4), w = w0 * Math.sin(Math.min(1, t * 1.15 + 0.08) * Math.PI * 0.92); pts.push(at(s, side * (w * 0.5 + 0.6))); ws.push(Math.max(1.2, w)); }
    ribbon(L, pts, ws, (ss, uu, x, y) => { const k = Math.floor(uu / 3.4) % 6; return k === 4 && Math.abs(ss) > 0.25 ? 0 : ss * side > 0.45 ? VL[5] : ss * side < -0.35 ? VL[3] : VL[4]; }); };
  vane(-1, 12); vane(1, 6);
  ribbon(L, [at(-V - 2, 0), add(nib, u, -8)], [1.6, 2.2], (s) => (s > 0 ? VL[5] : VL[3]), { flat: true });
  ribbon(L, [add(nib, u, -9), nib], [3, 1], (s, uu) => (uu > 6 ? IK[1] : s > 0 ? GD[4] : GD[2]), { flat: true });   // the brass-shod nib
  if (p.ink) { const q = [Math.round(nib[0]), Math.round(nib[1])]; L.rect(q[0] - 1, q[1], 2, 2, IK[2]); for (let k = 1; k <= p.ink; k++) L.rect(q[0] - (k & 1), q[1] + 1 + k * 3, 1, 2, k === p.ink ? IK[3] : IK[2]); }
}
// the pack of ledgers on his back: five books of different sizes and leathers, two straps round them
function hump(L, at) {
  // u along the spine from the waist, v forward of it: the pile rides high between the shoulder blades, over the cowl
  const books = [[-13, 18, 28, 10, ENV.carpet, 2], [-12, 28, 24, 9, LE, 3], [-14, 37, 27, 8, ENV.glass, 2], [-11, 45, 21, 8, ENV.carpet, 3], [-13, 53, 25, 7, ENV.wood, 3], [-10, 60, 16, 6, LE, 3]];
  for (const [v, u, w, h, R, b] of books) { const c = at(u, v); const x0 = Math.round(c[0] - w / 2), y0 = Math.round(c[1] - h / 2);
    L.rect(x0, y0, w, h, R[b]); L.rect(x0, y0, w, 1, R[b + 1] ?? R[b]); L.rect(x0, y0 + h - 1, w, 1, R[b - 1]); L.rect(x0 + w - 3, y0 + 1, 3, h - 2, VL[3]); for (let y = y0 + 2; y < y0 + h - 1; y += 2) L.px(x0 + w - 2, y, VL[4]);
    L.rect(x0 + 4, y0, 2, h, GD[2]); L.px(x0 + 4, y0, GD[4]); L.rect(x0 + w - 9, y0, 1, h, GD[1]); }
  for (const [u0, u1] of [[14, 40], [34, 62]]) { const a = at(u0, -22), b = at(u1, -4); L.line(a[0], a[1], b[0], b[1], LE[3]); L.line(a[0] + 1, a[1], b[0] + 1, b[1], LE[1]); const q = at((u0 + u1) / 2, -13); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, GD[2]); L.px(Math.round(q[0]), Math.round(q[1]) - 1, GD[4]); }
}
// where everything is for a pose (also used to lay the smear along the path the nib really took)
function geoA(pose) {
  const p = { ...BASE, ...pose }, waist = [0 - p.drop * 0.3 - p.kneel * 0.1, -70 + p.drop + p.kneel], u = dir(180 - p.lean), f = [-u[1], u[0]];
  const at = (s, t) => add(add(waist, u, s), f, t), sh = at(34, 0), neck0 = add(sh, f, 3), hq = add(add(neck0, dir(180 - p.lean - p.curl), 11), [p.hx, p.hy]);
  const shN = add(sh, f, 2), shF = add(add(sh, f, -9), u, -1);
  const armOf = (s, a) => { const el = add(s, dir(a[0]), UA); return { el, hd: add(el, dir(a[1]), FA) }; };
  const aN = armOf(shN, p.na), aF = armOf(shF, p.la);
  return { p, waist, u, f, at, sh, neck0, hq, shN, shF, aN, aF, nib: add(aN.hd, dir(p.qa), 26) };
}
export function drawArchivist(pose, o = {}) {
  const { p, waist, u, f, at, neck0, hq, shN, shF, aN, aF } = geoA(pose), F = new Frame(260, 250, 120, 214), T = (q) => F.P(q);
  // a wide bell sleeve on a long thin arm, the hand pixelled out of a few clusters
  const arm = (L, s, a, far) => { const R = far ? [VL[0], ...VL.slice(0, 4)] : ROBE;
    tube(L, T(s), T(a.el), 9, 8, R, far ? -0.2 : 0);
    const w = unit(a.el, a.hd); ribbon(L, [T(a.el), T(add(a.hd, w, -2))], [8, 15], (ss, uu, x, y, nx, ny) => { const v = lit3(nx * ss, ny * ss, Math.sqrt(1 - Math.min(1, ss * ss) * 0.9)); return uu > 15 && ss < -0.3 ? IK[1] : tone(R, v + Math.sin(ss * 5 + uu * 0.3) * 0.08 - (far ? 0.12 : 0)); }, { flat: true });
    const h = T(a.hd); L.ellipse(h[0], h[1], 3.4, 3.2, ballShade(AS, { bias: far ? -0.15 : 0 })); const k = T(add(a.hd, w, 3.5)); L.rect(Math.round(k[0]) - 1, Math.round(k[1]) - 1, 3, 2, AS[far ? 2 : 3]); };
  // far arm and (unless he holds it before him) the Ledger behind the body
  F.part((L) => arm(L, shF, aF, true), { sep: INK });
  if (!p.front && p.book !== 'none') F.part((L) => ledger(L, T(add(aF.hd, [2, -6])), p.book), { sep: INK, sepAll: true });
  F.part((L) => hump(L, (s, t) => T(at(s, t))), { sep: INK });
  // the robe: skirt from the waist, the page fringe at its hem
  F.part((L) => {
    const hem = [-p.sw - 3 - p.drop * 0.4 - p.kneel * 0.2, -16 + p.drop * 0.55], mid = [-p.sw * 0.45 - 1, -44 + p.drop * 0.7 + p.kneel * 0.55];
    ribbon(L, [T(waist), T(mid), T(hem)], [30, 42 + p.kneel * 0.3, 54 + p.drop * 0.3 + p.kneel * 0.4], cloth(ROBE, { folds: 3.2, depth: 0.16, phase: p.ph * 0.6, bias: -0.1 }), { flat: true });
    for (const [sx, sy, w, h] of [[-12, -40, 5, 3], [8, -30, 4, 6], [-4, -24, 3, 3], [14, -50, 3, 4]]) { const q = T([sx - p.sw * 0.3, sy + p.drop * 0.6 + p.kneel * 0.5]); L.rect(Math.round(q[0]), Math.round(q[1]), w, h, IK[1]); L.rect(Math.round(q[0]) + 1, Math.round(q[1]) + h, Math.max(1, w - 3), 2, IK[1]); }
    // the fringe: leaves of vellum hanging from the hem, some inked, lifting in turn
    for (let i = 0; i < 14; i++) { const t = i / 13, x = hem[0] - 26 + t * 52 + Math.sin(p.ph + i * 1.7) * 0.8, n = 6 + Math.floor(hash(i, 3) * 12) - (p.torn && i % 3 === 1 ? 6 : 0), lift = Math.sin(p.ph * 1.3 + i * 0.9) * 2.2;
      if (n < 3) continue; const a = T([x, hem[1] - 2]), b = T([x - p.sw * 0.3 + lift, hem[1] + n]);
      ribbon(L, [a, b], [3.4, 2.6], (s, uu, xx, yy) => ((uu % 4.2) < 0.9 && s < 0.4 ? IK[2] : s > 0.3 ? VL[5] : uu > n - 2 ? VL[3] : VL[4]), { flat: true }); }
  }, { sep: VL[0] });
  F.part((L) => {
    ribbon(L, [T(waist), T(at(17, 1)), T(at(33, 0))], [30, 30, 30], cloth(ROBE, { folds: 2.4, depth: 0.12, bias: -0.06 }));
    for (const [s2, t2] of [[24, -6], [10, -10]]) { const q = T(at(s2, t2)); L.rect(Math.round(q[0]) - 3, Math.round(q[1]) - 4, 7, 8, VL[4]); L.rect(Math.round(q[0]) - 3, Math.round(q[1]) - 4, 7, 1, VL[5]); for (let r = 0; r < 3; r++) L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 2 + r * 2, 5, 1, IK[2]); L.px(Math.round(q[0]), Math.round(q[1]) - 4, GD[3]); }
    // a scapular of ink-black down the front, a cord belt, the archive keys on their ring
    ribbon(L, [T(at(34, 7)), T(at(2, 9))], [11, 12], (s, uu, x, y, nx, ny) => (s > 0.55 ? IK[2] : (uu % 7) < 1 ? IK[0] : IK[1]), { flat: true });
    const b0 = T(at(3, -15)), b1 = T(at(3, 15)); L.line(b0[0], b0[1], b1[0], b1[1], LE[3]); L.line(b0[0], b0[1] + 1, b1[0], b1[1] + 1, LE[1]);
    const kr = T(at(1, 12)); for (let a = 0; a < 16; a++) L.px(Math.round(kr[0] + Math.cos(a / 2.55) * 2.5), Math.round(kr[1] + 3 + Math.sin(a / 2.55) * 2.5), GD[3]);
    for (const [dx, n] of [[-1, 7], [1, 9], [3, 6]]) { L.vline(Math.round(kr[0]) + dx, Math.round(kr[1]) + 5, Math.round(kr[1]) + 5 + n, GD[dx > 0 ? 3 : 2]); L.px(Math.round(kr[0]) + dx + 1, Math.round(kr[1]) + 4 + n, GD[2]); }
    if (p.torn) for (const [s2, t2] of [[22, 4], [12, -7], [26, -10]]) { const q = T(at(s2, t2)); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 1, 4, 3, IK[0]); L.px(Math.round(q[0]) - 1, Math.round(q[1]), VOID); }
  }, { sep: VL[0], sepAll: true });
  // neck, head and the paper beard
  F.part((L) => { tube(L, T(add(neck0, u, -3)), T(hq), 7, 6, IK, -0.1); construct(L, T(hq), 24, p.head, headFn(p)); beard(L, T(add(hq, rot([0, 0], 0))), p); }, { sep: INK, sepAll: true });
  if (p.front && p.book !== 'none') F.part((L) => { arm(L, shF, aF, true); ledger(L, T(add(aF.hd, [4, -4])), p.book); }, { sep: INK, sepAll: true });
  // the near arm and the quill
  F.part((L) => { quill(L, T(aN.hd), p.qa, p); arm(L, shN, aN, false); }, { sep: VL[0], sepAll: true });
  if (o.sm) F.part((L) => smear(L, o.sm.map(T), [1, 4, 6]));
  if (o.dissolve) { const dd = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 5) * 0.4 < dd) F.img.px(x, y, 0); }
  F.finish();
  F.anchors = { nib: add(aN.hd, dir(p.qa), 26), hand: aN.hd, book: aF.hd, head: hq };
  return F;
}

// ------------------------------------------------------------------------------------------------ the animations
// times in ticks at 60 a second; the game moves him through the air and reads the tells from these timings
export const ARCH = {
  // he hangs in the air breathing; the leaves at his hem lift in turn
  idle: [[12, { ph: 0 }], [12, { ph: 1.6, lean: 17, hy: 0.5, sw: 1 }], [12, { ph: 3.1, lean: 16.5, la: [-28, 162] }], [12, { ph: 4.7, lean: 15.5, hy: -0.5, sw: -1 }]],
  // TELL for the folio flurry: the Ledger swung round before him, riffled three times, the lenses kindling
  riffle: [[6, { front: true, la: [40, 120], book: 'open', lean: 12, glow: 1 }], [5, { front: true, la: [44, 118], book: 'r0', glow: 1, head: -6 }], [5, { front: true, la: [44, 118], book: 'r1', glow: 1, head: -6 }], [5, { front: true, la: [44, 118], book: 'r2', glow: 2, head: -6 }],
    [5, { front: true, la: [44, 118], book: 'r0', glow: 2, head: -6 }], [5, { front: true, la: [44, 118], book: 'r1', glow: 2, head: -6 }], [8, { front: true, la: [36, 126], book: 'r2', glow: 2, head: -8, lean: 8 }]],
  // the flurry: the book flung open toward him, the arm at full stretch, held, then back to the shoulder
  fling: [[3, { front: true, la: [70, 96], book: 'open', lean: 24, glow: 2, mouth: 1, head: 4 }], [16, { front: true, la: [82, 90], book: 'open', lean: 26, glow: 1, mouth: 1, head: 6, ph: 2 }], [8, { front: true, la: [50, 120], lean: 20 }], [6, { la: [-20, 162] }]],
  // TELL for the lance: the quill drawn back level past his ear, the nib dripping, the near lens flaring
  draw: [[6, { na: [-30, 70], qa: 96, lean: 10, glow: 1, ink: 1 }], [10, { na: [-48, 64], qa: 92, lean: 4, glow: 2, ink: 2, head: -4, sw: -2 }], [10, { na: [-52, 62], qa: 92, lean: 2, glow: 2, ink: 3, head: -5, hx: -1, sw: -3 }]],
  // the lance: driven straight out level at the height of a man, held at full stretch, drawn back
  lance: [[2, { na: [40, 88], qa: 90, lean: 30, glow: 2, mouth: 1, sm: 1 }], [16, { na: [82, 90], qa: 90, lean: 34, glow: 1, mouth: 1, head: 6, sw: 4, ph: 3 }], [8, { na: [50, 96], qa: 100, lean: 26 }], [8, { na: [20, 120], qa: 160 }]],
  // the dive: the same thrust driven down and forward at the boards, nib first; the last keys pull it out again
  dive: [[2, { na: [30, 60], qa: 60, lean: 34, glow: 2, mouth: 1, sm: 1 }], [16, { na: [56, 48], qa: 45, lean: 42, glow: 1, mouth: 1, head: 10, sw: 4, ph: 3 }], [8, { na: [40, 80], qa: 80, lean: 28 }], [8, { na: [20, 120], qa: 160 }]],
  // the nib driven into the boards: he comes down onto his hem over it, low and open, and works it loose
  stuck: [[3, { na: [38, 26], qa: 26, lean: 52, kneel: 30, curl: 32, head: 12, glow: 2, mouth: 1 }], [14, { na: [38, 26], qa: 26, lean: 51, kneel: 30, curl: 30, head: 8, glow: 1, ph: 2 }], [14, { na: [38, 27], qa: 27, lean: 50, kneel: 29, curl: 30, head: 6, sw: -2, ph: 3 }]],
  pull: [[6, { na: [30, 50], qa: 60, lean: 40, kneel: 18, head: -4, glow: 1, sw: -3 }], [8, { na: [20, 110], qa: 140, lean: 24, kneel: 6 }], [8, { na: [20, 120], qa: 160 }]],
  // TELL for the shelf-fall: the Ledger shut and lifted high, the quill raised, the head thrown back crying out
  summon: [[6, { la: [150, 170], book: 'shut', na: [120, 160], qa: 176, lean: 4, head: -14, glow: 1 }], [24, { la: [162, 176], book: 'shut', na: [140, 170], qa: 180, lean: -2, head: -20, mouth: 2, glow: 2, sw: -2 }]],
  // the slam: the Ledger brought down shut like a gavel; the shelves shudder
  slam: [[3, { la: [60, 20], book: 'shut', front: true, na: [60, 40], qa: 30, lean: 30, head: 8, mouth: 1, glow: 2 }], [14, { la: [30, 10], book: 'shut', front: true, na: [40, 30], qa: 20, lean: 34, head: 10, glow: 1, ph: 2 }], [10, {}]],
  // phase two: he tears the Ledger open, its leaves burst out of it and go round him
  tear: [[8, { front: true, la: [40, 120], book: 'shut', na: [40, 100], qa: 120, lean: 8, glow: 1 }], [6, { front: true, la: [80, 140], book: 'open', na: [100, 140], qa: 150, lean: -4, head: -16, mouth: 2, glow: 2 }], [30, { la: [120, 170], book: 'r1', na: [130, 170], qa: 176, lean: -6, head: -18, mouth: 2, glow: 2, torn: 1 }]],
  // phase two, the erasure: the quill drawn through the air, writing a line of burning script
  write: [[8, { na: [10, 150], qa: 170, lean: 10, glow: 1, torn: 1 }], [6, { na: [60, 120], qa: 130, lean: 18, glow: 2, torn: 1 }], [6, { na: [90, 96], qa: 100, lean: 22, glow: 2, torn: 1, sm: 1 }], [6, { na: [110, 70], qa: 70, lean: 24, glow: 2, torn: 1, sm: 1 }], [12, { na: [80, 60], qa: 60, lean: 20, glow: 1, torn: 1 }], [8, { torn: 1 }]],
  hurt: [[4, { lean: 4, head: -10, hx: -1, sw: -4, glow: 2, la: [-40, 150], na: [10, 130], qa: 150 }], [8, { lean: 10, head: -4, sw: -2 }]],
  // the death: struck through, he arches back with his arms flung wide, then the robe empties and comes down in leaves
  death: [[6, { lean: -10, head: -22, mouth: 2, glow: 2, la: [130, 160], na: [150, 120], qa: 140, sw: -5, book: 'open' }], [10, { lean: -14, head: -26, mouth: 2, glow: 2, la: [140, 170], na: [160, 110], qa: 130, sw: -6, book: 'r1', ph: 2 }],
    [8, { lean: 10, curl: 40, head: 16, mouth: 1, glow: 1, la: [40, 20], na: [30, 10], qa: 10, book: 'none', drop: 14, torn: 1 }], [8, { lean: 30, curl: 50, head: 24, glow: 0, la: [20, 10], na: [20, 4], qa: 4, book: 'none', drop: 28, torn: 1 }],
    [10, { lean: 46, curl: 60, head: 30, la: [10, 0], na: [10, 0], qa: 0, book: 'none', drop: 40, torn: 1, ph: 4 }]],
};
const DISSOLVE = [0.25, 0.5, 0.75];

// ------------------------------------------------------------------------------------------------ missiles and script
// a loose page in flight, drawn at each of 16 headings: a leaf of vellum with lines of ink, its trailing edge curled
function page(deg) {
  const F = new Frame(28, 28, 14, 14), u = dir(deg), n = [-u[1], u[0]];
  F.part((L) => construct(L, [14, 14], 12, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * n[0] + y * n[1]; if (Math.abs(s) > 6.2 || Math.abs(t) > 4.4) return 0; if (s < -4.4 && Math.abs(t) > 2.6) return 0;
    if (s > 5.2) return VL[6]; if (Math.abs(t - 2) < 0.5 || Math.abs(t + 0.5) < 0.5 || Math.abs(t + 3) < 0.4) return s > -3 && s < 4 ? IK[2] : VL[4]; return t < -3.6 ? VL[3] : VL[5]; }));
  F.finish({ selout: false }); return F;
}
// a heavy folio tumbling end over end: eight turns, each rasterised afresh
function book(deg, R) {
  const F = new Frame(34, 34, 17, 17), a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  F.part((L) => construct(L, [17, 17], 16, 0, (x, y) => { const s = x * ca + y * sa, t = -x * sa + y * ca; if (Math.abs(s) > 9 || Math.abs(t) > 6.5) return 0;
    if (s > 7.4) return t < 5.4 && t > -5.4 ? (Math.floor(t + 9) % 2 ? VL[5] : VL[4]) : R[1]; if (Math.abs(s + 5) < 0.8 || Math.abs(s - 4) < 0.8) return GD[2]; const v = lit3(-sa * (t > 0 ? 1 : -1) * 0.2, (t > 0 ? 0.6 : -0.6) * ca, 0.8);
    return tone(R, v + (t < -5.4 ? 0.2 : t > 5.4 ? -0.25 : 0)); }));
  F.finish({ selout: false }); return F;
}
// the burning script of the erasure: four runes of the castle's old hand, each in three states (written, kindling, white)
const RUNES = [['.X..X.', 'XXXXXX', '.X..X.', '.X..X.', 'XX..XX'], ['XXXX..', 'X..X..', 'XXXXXX', '...X.X', '..XXX.'], ['X....X', '.X..X.', '..XX..', '.X..X.', 'XXXXXX'], ['.XXX..', 'X...X.', 'X.X.XX', 'X...X.', '.XXX..']];
function rune(i, k) { const img = new Img(22, 20), R = k === 0 ? [IK[3], IK[4]] : k === 1 ? [LN[2], LN[3]] : [LN[4], LN[4]];
  RUNES[i].forEach((r, j) => { for (let x = 0; x < 6; x++) if (r[x] === 'X') img.rect(5 + x * 2, 5 + j * 2, 2, 2, j === 0 ? R[1] : R[0]); });
  if (k === 0) img.outline(IK[0]); else if (k === 1) { img.outline(LN[1]); img.outline(LN[0]); } else { img.outline(LN[3]); img.outline(LN[2]); img.outline(LN[0]); } return img; }
// an ink blot left on the floor by the lance, and a mote of dust that falls before the shelves come down
function blot(k) { const img = new Img(40, 6), w = [14, 18, 12][k]; for (let x = -w; x <= w; x++) { const h = Math.max(1, Math.round(2.4 * Math.sqrt(1 - (x / (w + 1)) ** 2))); for (let y = 0; y < h; y++) img.px(20 + x, 5 - y, y === h - 1 ? IK[2] : IK[1]); } img.px(20 - w + 3, 3, IK[3]); return img; }

export function bake() {
  const P = new Pack('stacks');
  for (const [name, keys] of Object.entries(ARCH)) {
    const list = keys.map(([dur, pose], i) => { let sm = null; if (pose.sm && i > 0) { const a = geoA(keys[i - 1][1]).nib, b = geoA(pose).nib, m = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.25, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.25]; sm = [a, m, add(b, unit(m, b), 2)]; }
      return { dur, key: JSON.stringify(pose), make: () => drawArchivist(pose, { sm }) }; });
    if (name === 'death') { const last = keys[keys.length - 1][1]; for (const d of DISSOLVE) list.push({ dur: 8, key: JSON.stringify(last) + d, make: () => drawArchivist(last, { dissolve: d }) }); }
    P.anim(name, list, name === 'idle');
  }
  // where the nib and the near hand are at the lance's full stretch, for the game's reach
  const ext = drawArchivist(ARCH.lance[1][1]).anchors; const dv = drawArchivist(ARCH.dive[1][1]).anchors; P.info('reach', { nib: ext.nib.map(Math.round), hand: ext.hand.map(Math.round), dive: dv.nib.map(Math.round), stuck: drawArchivist(ARCH.stuck[0][1]).anchors.nib.map(Math.round) });
  P.angles('page', 16, (deg) => page(deg), 'page');
  P.angles('book', 8, (deg) => book(deg, ENV.carpet), 'book a');
  P.angles('bookb', 8, (deg) => book(deg, ENV.glass), 'book b');
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) P.put(`rune_${i}_${k}`, rune(i, k), 'runes', 11, 10);
  for (let k = 0; k < 3; k++) P.put(`blot_${k}`, blot(k), 'ink', 20, 5);
  return P.done();
}
sheetMain(import.meta.url, bake, 'The Last Archivist');

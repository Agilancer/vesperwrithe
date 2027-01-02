// Velscour's title mark. The blade and horns are cut by hand at six sizes in heraldry_horned.
// Metal and stone carry the silhouette. Broad cloth adds the dagger and its ring.
// THE V AND T RULE: this module is for Velscour's ground only (the Gate of Phobos, the city, the Vesper Road, the
// castle). Never in Bellmourn or the Gallowswood, and never gold on blue (that is Tessariel's blue and gold).
//
//   node tools/art/heraldry.mjs <out dir>     a sheet of every size and every carrier, at 1x and 4x
import { Img, clamp, lerp, hash } from './px.mjs';
import { ENV, INK } from './palette.mjs';
import { cloth, sculpt, trim, rivets, inlay, tone, ix, ON, bar } from './panels/_atelier.mjs';
import { CLOTH } from './cloth.mjs';
import { hornedGrid, hornedBanner, HORNED_SIZES, HORNED_LIVERY } from './heraldry_horned.mjs';

export const VEE_SIZES = HORNED_SIZES;
export const veeGrid = (size, o = {}) => hornedGrid(size, { plain: o.plain ?? true });
// The Capstan Bull's painter reads rows directly.
export const VEE = Object.fromEntries(VEE_SIZES.map(n => [n, veeGrid(n).rows]));
// which stroke a pixel of a V placed with its middle on cx and its head (crown and all) on row `top` belongs to:
// '#', '+', '-' or undefined. For a dye function (cloth) or any painter that wants to weave it in.
export function veeAt(size, cx, top, o = {}) { const g = veeGrid(size, o), x0 = Math.round(cx - g.w / 2); return Object.assign((x, y) => { const ch = g.rows[y - top]?.[x - x0]; return ch && ch !== '.' ? ch : undefined; }, { x0, y0: top, w: g.w, h: g.h, size: g.size }); }

// vee(img, cx, top, size, R, o): the V in the metal R, its middle on cx, its head on row `top`.
// o: b (the body's step on R; default two under its top), crown, flat (one tone: for 7 px and for far things),
//    shadow (a colour: its shadow thrown one px down and left on what it lies on), ink (a colour: a keyline round it),
//    only(x, y) -> false to leave a pixel alone. Returns { x, y, w, h }.
export function vee(img, cx, top, size, R, o = {}) {
  const at = veeAt(size, cx, top, o), b = o.b ?? R.length - 3, ok = o.only || (() => true);
  const each = (fn) => { for (let j = 0; j < at.h; j++) for (let i = 0; i < at.w; i++) { const ch = at(at.x0 + i, top + j); if (ch) fn(at.x0 + i, top + j, ch); } };
  if (o.ink != null) each((x, y) => { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!at(x + dx, y + dy) && ok(x + dx, y + dy)) img.px(x + dx, y + dy, o.ink); });
  if (o.shadow != null) each((x, y) => { if (!at(x - 1, y + 1) && ok(x - 1, y + 1)) img.px(x - 1, y + 1, o.shadow); });
  each((x, y, ch) => { if (ok(x, y)) img.px(x, y, ix(R, ch === 'd' || ch === 'D' || ch === 'o' ? 0 : o.flat ? b : ch === '+' ? b + 1 : ch === '-' ? b - 1 : b)); });
  return { x: at.x0, y: top, w: at.w, h: at.h };
}
// the V cut INTO stone or metal (o.raised: standing out of it), on what is already painted there: the cut two steps
// down the surface's own ramp R from its face b, its upper and east walls in the dark, a lit lip along its foot and
// west side where the far wall of the cut looks up at the light. Never a lone pixel: the lips are the V's own edges.
export function relief(img, cx, top, size, R, b, o = {}) {
  const at = veeAt(size, cx, top, o);
  for (let j = -1; j <= at.h; j++) for (let i = -1; i <= at.w; i++) { const x = at.x0 + i, y = top + j, me = at(x, y);
    if (o.only && !o.only(x, y)) continue;
    if (o.raised) { if (me) img.px(x, y, ix(R, !at(x + 1, y) || !at(x, y - 1) ? b + 2 : b + 1)); else if (at(x + 1, y) || at(x, y - 1)) img.px(x, y, ix(R, b - 1)); }
    else if (me) img.px(x, y, ix(R, !at(x + 1, y) || !at(x, y - 1) ? b - 3 : b - 2)); else if (at(x + 1, y) || at(x, y - 1)) img.px(x, y, ix(R, b + 1)); }
  return { x: at.x0, y: top, w: at.w, h: at.h };
}

// ---------------------------------------------------------------- his colours
// field: the cloth or the paint; metal: the V and the borders; ink: the keyline. Blood red and gold is his own (the
// foes' shields already wear it: tools/art/foes/_redshield.mjs); black and gold his household's; blood on black the
// war banner. A district may hang him on its own colour (livery(field, metal)): any but gold on blue.
const sub = (R, a, n) => R.slice(a, a + n);
export const LIVERY = {
  red: { field: sub(ENV.carpet, 0, 5), metal: sub(ENV.gold, 1, 5), ink: ENV.carpet[0] },
  gold: { field: sub(ENV.iron, 0, 5), metal: sub(ENV.gold, 1, 5), ink: ENV.iron[0] },
  war: { field: sub(ENV.iron, 0, 4), metal: sub(ENV.carpet, 1, 5), ink: ENV.iron[0] },
};
export const livery = (field, metal = sub(ENV.gold, 1, 5), ink = field[0]) => ({ field, metal, ink });
const liv = (l) => (typeof l === 'string' ? LIVERY[l] : l) || LIVERY.red;
// the largest V that stands in a space w wide and h tall
export const veeFit = (w, h, o = {}) => VEE_SIZES.filter((s) => { const g = veeGrid(s, o); return g.w <= w && g.h <= h; }).pop() || 7;

// ---------------------------------------------------------------- the shield
// shield(img, cx, top, o): a shield with the V raised on it. o: w (33), h (about 1.25 w), kind 'heater' | 'kite',
// livery (LIVERY.red) or mono (a ramp: the whole shield of one stuff, a statue's), rim (a ramp for the iron rim:
// ENV.iron), size (the V's; fitted if left out), crown, studs (rivets at the corners). Returns its mask.
export function shieldShape(cx, top, w, h, kind = 'heater') {
  const hw = w / 2, pts = [];
  const prof = kind === 'kite' ? (t) => (t < 0.16 ? 0.72 + 0.28 * Math.sin((t / 0.16) * Math.PI / 2) : Math.pow(1 - (t - 0.16) / 0.84, 0.62)) : (t) => (t < 0.42 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.42) / 0.58) ** 2.1)));
  for (let k = 0; k <= 20; k++) { const t = k / 20; pts.push([cx - hw * prof(t), top + t * h]); }
  for (let k = 20; k >= 0; k--) { const t = k / 20; pts.push([cx + hw * prof(t), top + t * h]); }
  return pts;
}
export function shield(img, cx, top, o = {}) {
  const w = o.w ?? 33, h = o.h ?? Math.round(w * (o.kind === 'kite' ? 1.6 : 1.25)), L = liv(o.livery), mono = o.mono, F = mono || L.field, M = mono || L.metal, RIM = o.rim || mono || ENV.iron;
  const m = sculpt(img, shieldShape(cx, top, w, h, o.kind), F, { bevel: Math.max(2, Math.round(w / 8)), base: mono ? (o.base ?? 0.4) : 0.46, contrast: mono ? 0.42 : 0.34, dome: 0.28, spec: !!mono });
  const rimW = w >= 24 ? 4 : 2;
  // a painted shield wears an iron rim; one of a single stuff (a statue's) a raised border round a field sunk a step
  if (!mono) trim(img, m, RIM, { w: w >= 24 ? 2 : 1, inset: w >= 24 ? 1 : 0, base: 0.6 });
  else if (w >= 16) sculpt(img, shieldShape(cx, top + rimW - 1, w - rimW * 2 + 2, h - Math.round(rimW * 2.4), o.kind), F, { bevel: 2, base: (o.base ?? 0.4) - 0.08, contrast: -0.3, dome: 0.3 });
  const size = o.size ?? veeFit(w - rimW * 2 - 2, h * (o.kind === 'kite' ? 0.5 : 0.62) + h * 0.16, o), g = veeGrid(size, o);
  const vy = top + rimW + 1 + Math.max(0, Math.round((h * (o.kind === 'kite' ? 0.62 : 0.8) - rimW * 2 - g.h) / 2));   // (the horned one is drawn down to a point, as the shield is: it stands in its middle, not up under its rim)
  inlay(img, m, (t) => { if (mono) relief(t, cx, vy, size, M, Math.round((o.base ?? 0.4) * (M.length - 1)) + 1, { raised: true, crown: o.crown, plain: o.plain }); else vee(t, cx, vy, size, M, { crown: o.crown, plain: o.plain, shadow: size >= 11 ? F[0] : undefined }); });
  if (o.studs !== false && w >= 20) rivets(img, [[cx - w / 2 + 3, top + 3], [cx + w / 2 - 5, top + 3], [cx - 1, top + h - 7]], RIM, m);
  return Object.assign(m, { vee: { size, y: vy, h: g.h } });
}

// ---------------------------------------------------------------- cloth: the hanging banner and the long standard
// Preserve district dyes and anchor points. The rod and rings stay put on waving cloth.
export function banner(img, o = {}) {
  const w = o.w ?? 62, len = o.len ?? Math.round(w * 2.7), L = liv(o.livery);
  const livery = L === LIVERY.war ? 'war' : L === LIVERY.gold ? 'black' :
    L === LIVERY.red ? 'blood' : { ...HORNED_LIVERY.blood, field: L.field };
  return hornedBanner(img, { ...o, w, len, livery, rod: o.rod === null ? false : o.rod,
    plain: o.plain ?? w < 40, size: undefined, rag: o.rag ?? 0 });
}
// the long standard: a third as wide as it is long, swallow-tailed, the V at its head and bars under it
export const standard = (img, o = {}) => banner(img, { w: 44, len: 170, tail: 'swallow', chevrons: 3, ...o });

// ---------------------------------------------------------------- the round seal or boss
// seal(img, cx, cy, r, o): a disc with a moulded rim, a sunk field and the V raised on it. o: R (the metal of the rim
// and the V: ENV.bronze), field (a ramp for the sunk field: R itself, lower), size, studs (how many on the rim; 0),
// base (the rim's tone, 0.5). r from 6 (a door boss with the 7 px V) to 40. Returns the rim's mask.
export function seal(img, cx, cy, r, o = {}) {
  const R = o.R || ENV.bronze, Fd = o.field || R, base = o.base ?? 0.5, rw = Math.max(2, Math.round(r * 0.22));
  const disc = (rr) => (M) => M.ellipse(cx + 0.5, cy + 0.5, rr, rr, ON);
  const m = sculpt(img, disc(r), R, { bevel: Math.max(2, rw - 1), base, contrast: 0.5, dome: 0.2, spec: r >= 10 });
  const inner = sculpt(img, disc(r - rw), Fd, { bevel: Math.max(1, Math.round(r / 8)), base: o.field ? 0.34 : base - 0.24, contrast: -0.3, dome: -0.1 });   // sunk: its upper lip in shade
  const fit = (r - rw) * 1.5, mark = { plain: true }, size = o.size ?? veeFit(fit, fit, mark);
  const VMt = o.metal || (o.field ? ENV.gold.slice(1, 6) : R);   // on a coloured field the V is gilt (or o.metal); of one stuff, its two brightest steps
  inlay(img, inner, (t) => vee(t, cx + 0.5, Math.round(cy + 0.5 - veeGrid(size, mark).h / 2 + (size >= 15 ? 1 : 0)), size, VMt, { ...mark, b: VMt.length - 2, shadow: size >= 11 ? ix(Fd, 0) : undefined }));
  if (o.studs) { const pts = []; for (let k = 0; k < o.studs; k++) { const a = (k / o.studs) * Math.PI * 2 + Math.PI / o.studs; pts.push([cx + Math.sin(a) * (r - rw / 2) - 0.5, cy - Math.cos(a) * (r - rw / 2) - 0.5]); } rivets(img, pts, R, m); }
  return m;
}

// ---------------------------------------------------------------- the tabard's front
// tabard(img, cx, top, o): the front of a tabard from the collar to its split hem, the V on the breast. o: w (the
// shoulders' width, 26), h (its fall, about 1.7 w), livery or mono (a statue's), size, belt (a row from the top: the
// cloth is drawn in there under a belt of the metal), seed. A foe's own tabard is his painter's work (docs/
// ENEMY_ART_HANDOFF.md): this one is for statues, effigies, signs and painted panels. Returns its mask.
export function tabard(img, cx, top, o = {}) {
  const w = o.w ?? 26, h = o.h ?? Math.round(w * 1.7), hw = w / 2, L = liv(o.livery), mono = o.mono, F = mono || L.field, M = mono || L.metal, belt = o.belt ?? Math.round(h * 0.5), n = 6;
  const tp = [], hm = [];
  for (let k = 0; k <= n; k++) { const u = k / n, e = Math.abs(u - 0.5) * 2; tp.push([cx - hw + u * w, top + (e < 0.34 ? 3 : 0)]); hm.push([cx - hw * 1.12 + u * w * 1.12, top + h - (e < 0.2 ? 5 : 0) - (k % 2 ? 0 : 2)]); }
  const mark = { plain: true }, size = o.size ?? veeFit(w * 0.9, belt - 5, mark), at = veeAt(size, cx, top + 5, mark), bw = Math.max(1, Math.round(w / 13)) / w;
  const lo = mono ? sub(M, Math.max(0, Math.round((o.base ?? 0.4) * M.length) - 2), 4) : F, hi = mono ? sub(M, Math.min(M.length - 3, Math.round((o.base ?? 0.4) * M.length) + 1), 3) : sub(M, 1, 4), md = mono ? hi : sub(M, 0, 4);
  const m = cloth(img, tp, hm, (u, v, x, y) => {
    if (y - top >= belt && y - top < belt + Math.max(2, Math.round(w / 9))) return md;
    if (u < bw || u > 1 - bw || v > 1 - 3 / h) return md;
    const c = at(Math.floor(x), Math.floor(y)); if (c) return c === '-' ? md : hi;
    return lo;
  }, { folds: o.folds ?? 3, depth: 0.3, base: 0.48, lean: 0.06, seed: o.seed ?? 5, sway: 0.1, turn: 0.2, fall: 0.06 });
  return m;
}

// ---------------------------------------------------------------- the sheet
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()) && process.argv[1].endsWith('heraldry.mjs')) {
  const out = process.argv[2] || '.', fs = await import('node:fs'); fs.mkdirSync(out, { recursive: true });
  const S = new Img(560, 300), wall = ENV.stone; S.rect(0, 0, 560, 300, wall[2]);
  let x = 10; for (const s of VEE_SIZES) { const g = veeGrid(s, { crown: true }); vee(S, x + g.w / 2, 8 + (g.top ? 0 : 0), s, LIVERY.red.metal, { crown: true, shadow: wall[1] }); x += g.w + 8; }
  x = 10; for (const s of VEE_SIZES) { const g = veeGrid(s); S.rect(x - 2, 70, g.w + 4, g.h + 4, wall[4]); relief(S, x + g.w / 2, 72, s, wall, 4); x += g.w + 10; }
  x = 190; for (const s of VEE_SIZES) { const g = veeGrid(s); S.rect(x - 2, 70, g.w + 4, g.h + 4, wall[3]); relief(S, x + g.w / 2, 72, s, wall, 3, { raised: true }); x += g.w + 10; }
  shield(S, 30, 136, { w: 33 }); shield(S, 76, 136, { w: 33, livery: 'gold' }); shield(S, 122, 136, { w: 33, livery: 'war', kind: 'kite' }); shield(S, 164, 136, { w: 25, mono: ENV.bronze }); shield(S, 196, 136, { w: 17 }); shield(S, 240, 136, { w: 47, crown: true });
  seal(S, 290, 150, 8); seal(S, 318, 150, 12, { studs: 6 }); seal(S, 356, 152, 18, { field: LIVERY.red.field, R: ENV.gold }); seal(S, 420, 160, 30, { R: ENV.iron, studs: 10 });
  tabard(S, 300, 200, { w: 26 }); tabard(S, 340, 200, { w: 26, livery: 'gold' }); tabard(S, 376, 200, { w: 20, mono: ENV.stone }); tabard(S, 404, 214, { w: 12, h: 20 });
  const B = new Img(560, 230); B.rect(0, 0, 560, 230, wall[2]);
  banner(B, { cx: 50, top: 10 }); banner(B, { cx: 150, top: 10, livery: 'gold', tail: 'swallow', crown: true }); banner(B, { cx: 250, top: 10, livery: 'war', rag: 12, seed: 8 }); banner(B, { cx: 336, top: 10, w: 40, len: 100, tail: 'square' });
  standard(B, { cx: 410, top: 10 }); standard(B, { cx: 480, top: 10, livery: 'war', rag: 10 }); banner(B, { cx: 536, top: 10, w: 22, len: 60 });
  const all = new Img(560, 530); all.blit(S, 0, 0); all.blit(B, 0, 300); all.save(`${out}/heraldry.png`); all.save(`${out}/heraldry_x4.png`, 4);
  console.log(`heraldry: ${out}/heraldry.png ${out}/heraldry_x4.png`);
}

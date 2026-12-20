// The haunted furniture's second pass (20 December 2026): the Flying Folio, the Eagle Lectern, the Longcase Clock and
// the Armoire, drawn as a cabinetmaker and a brass-founder would make them, on the rigs and clips mimics.mjs already
// had (its pose words, its frames; clips, timing, blows, missiles and release points unchanged). Flat work (boards,
// doors, panels, the case) is laid in hard-edged faces: each face one tone by which way it looks (the one light is
// up, to the front and to the right), raised fields lit on their upper and right bevels and shadowed on the others,
// mouldings as runs of light over dark, the grain in streaks of three pixels and more. Turned and cast work (knops,
// finials, the orb, the eagle) is modelled with the craft (_craft.mjs): outlines raised into lit forms. Everything
// that tilts is drawn at its angle from its points; no bitmap is turned or scaled. Skipped by tools/bake_packs.mjs.
import { Frame, add, clamp, lerp, hash, INK, ENV, ZOMBIE, HERO, FD, rot, perp, unit, dissolve } from './_dead.mjs';
import { model, shape, taper, stamp, trace, despeckle, union, minus, meet, spline } from './_craft.mjs';
import { shatter } from './heads.mjs';
import { Img } from '../px.mjs';
import { smear as smear2, arc } from '../bosses/_forge.mjs';
import { PHOBOS } from '../palette.mjs';

const WD = ENV.wood, IR = ENV.iron, GO = ENV.gold, BZ = ENV.bronze, EB = FD.ebony, PA = FD.parch, PO = FD.porcelain, GZ = FD.gaze, GL = ENV.glass, ST = HERO.steel;
const R2 = (q, c, deg) => add(c, rot([q[0] - c[0], q[1] - c[1]], deg));
const rnd = Math.round, R0 = (q) => [rnd(q[0]), rnd(q[1])];
const done = (F, o = {}) => { F.finish(o); return F; };

// ------------------------------------------------------------------------------------------------ flat work
// a face: a closed outline (frame pixels) in one tone of R; o.hi / o.lo the tones of its lit (top, right) and shadowed
// (bottom, left) edges (raised: lit up and right; sunken: o.sunk swaps them); o.only keeps it inside another mask
function face(L, pts, R, i, o = {}) {
  const m = shape(L, pts, false), hi = o.hi ?? Math.min(R.length - 1, i + 1), lo = o.lo ?? Math.max(0, i - 1);
  const top = o.sunk ? lo : hi, bot = o.sunk ? hi : lo;
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    if (!m.a(x, y) || (o.only && !o.only(x, y))) continue;
    let c = R[i];
    if (o.edge !== false) {
      if (!m.a(x, y - 1) || (o.right !== false && !m.a(x + 1, y))) c = R[top];
      else if (!m.a(x, y + 1) || (o.left !== false && !m.a(x - 1, y))) c = R[bot];
    }
    if (o.fn) { const q = o.fn(x, y, c); if (q !== undefined && q !== null) c = q; }
    L.px(x, y, c);
  }
  return m;
}
// a rectangle in the object's own space (x0, y0)-(x1, y1), put into the frame by X
const box = (X, x0, y0, x1, y1) => [X([x0, y0]), X([x1, y0]), X([x1, y1]), X([x0, y1])];
// grain: streaks along a direction, three pixels or more, in a darker tone, inside a mask
function grain(L, m, c, o = {}) {
  const b = m.bounds(); if (!b) return; const vert = o.vert ?? true, gap = o.gap ?? 3, seed = o.seed ?? 1;
  for (let k = 0; k < (vert ? b.w : b.h); k += gap) {
    const run = 3 + Math.floor(hash(k, seed, 3) * 5), at = Math.floor(hash(k, seed, 7) * ((vert ? b.h : b.w) - run));
    for (let j = 0; j < run; j++) { const x = vert ? b.x + k + (hash(k, seed) > 0.5 ? 1 : 0) : b.x + at + j, y = vert ? b.y + at + j : b.y + k; if (m.a(x, y) && (!o.only || o.only(x, y))) L.px(x, y, c); }
  }
}
// a turned piece (a knop, a baluster, a finial): a profile of [y, half-width] about the axis x = 0, put into the frame by
// X, modelled in R
function turned(L, X, prof, R, o = {}) {
  const pts = [...prof.map(([y, w]) => X([o.x ?? 0 + w, y])), ...prof.slice().reverse().map(([y, w]) => X([(o.x ?? 0) - w, y]))];
  const m = shape(L, pts, o.smooth ?? false);
  return { m, res: model(L, m, R, { depth: o.depth ?? 0.9, lo: o.lo ?? 1, hi: o.hi ?? R.length - 2, gamma: o.gamma ?? 1, rim: o.rim ?? 1, rimW: 1.1, blur: o.blur ?? 0, amb: o.amb ?? 0.3 }) };
}
const pin = (L, q, c, w = 2, h = 1) => { const a = R0(q); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) L.px(a[0] + i, a[1] + j, c); };
// a small sway drawn as a shear: the rows of each band (cut at the object's heights in cuts, from the floor up) moved
// over by whole pixels, a step more each band up, the way it leans (tl > 0 leans back, to the left); nothing is redrawn,
// so its panels and grain hold still while it sways
function shearBands(F, tl, lift, cuts) {
  const s = Math.min(3, Math.round(Math.abs(tl))), sg = tl > 0 ? -1 : 1, src = F.img, out = new Img(src.w, src.h);
  for (let r = 0; r < src.h; r++) {
    const y = r - F.oy + lift; let i = 0; while (i < cuts.length && y <= cuts[i]) i++;
    const dx = sg * Math.round((i * s) / 3);
    for (let x = 0; x < src.w; x++) { const c = src.d[r * src.w + x]; if (c >>> 24) out.px(x + dx, r, c); }
  }
  F.img = out;
}

// ------------------------------------------------------------------------------------------------ the Flying Folio
// A great book bound in blue morocco over boards, flying on its covers: the spine below, the boards spread in a V as
// wings and beating, the text block fanned between them, a red silk marker trailing from the tail. The near board shows
// its face (a gilt fillet round it, a gilt lozenge in the middle, brass corners), the far board its marbled endpaper;
// the leaves are cream with a gilt fore-edge, and when it spreads flat open (the tell) its two facing pages show the
// script on them and an inked eye on each. p.wa (degrees each board stands off the upright), p.wv (the marker's wave),
// p.loose (death: the leaves scattering)
export function folio(p) {
  // p.lift: the whole book rises on the downstroke; p.pg: how far the leaves stand open (they lag the boards by a frame,
  // and never stand wider than the boards that hold them); p.wv: the marker's wave, a quarter of a cycle a frame
  const F = new Frame(52, 50, 26, 42), T = (q) => F.P(q), lf = p.lift || 0, sp = [0, -9 - lf], wa = p.wa ?? 50, R = FD.bookB, D = [-4.6, -7], L0 = 16;
  const at = (deg, l, d = 0) => add(add(sp, rot([0, -1], deg), l), D, d);
  // the silk marker from the tail of the spine, trailing back and down, a wave running along it to its free end
  F.part((L) => {
    const a = add(sp, [0.6, 1]), dv0 = [-6, 7.4], n = [0.78, 0.63], ph = (p.wv || 0) / 4, sp2 = [];
    for (let i = 0; i <= 4; i++) { const t = i / 4, w = 1.5 * t * Math.sin(2 * Math.PI * (t * 0.8 - ph)); sp2.push([...T(add(add(a, dv0, t), n, w)), [0.8, 0.8, 0.75, 0.65, 0.55][i]]); }
    const m = shape(L, taper(sp2, 3), false); model(L, m, GZ, { depth: 0.4, lo: 1, hi: 3, blur: 0, amb: 0.4 }); despeckle(L);
  });
  // the far board: its endpaper when it stands open, its leather when it is all but shut
  F.part((L) => {
    const q = [at(-wa, 0), at(-wa, L0), at(-wa, L0, 1), at(-wa, 0, 1)].map(T), inner = wa > 34;
    face(L, q, R, 1, { hi: 2, lo: 0 });
    if (inner) {   // the turn-in of the leather round the endpaper, the paper marbled in bands
      const e = [at(-wa, 1.4, 0.16), at(-wa, L0 - 1.2, 0.16), at(-wa, L0 - 1.2, 0.84), at(-wa, 1.4, 0.84)].map(T);
      face(L, e, PA, 2, { hi: 3, lo: 1, fn: (x, y) => (((x * 2 + y * 3) >> 2) % 3 === 0 ? PA[1] : null) });
    }
    despeckle(L);
  }, { sep: INK });
  // the leaves between the boards: a fan of them from the spine, cream, a shadow line between each, the fore-edges
  // gilt in one tone; the two halves of the text block stand nearest each board
  F.part((L) => {
    const n = 5, spread = Math.max(0, Math.min(p.pg ?? wa, wa) - 6), ends = [];
    for (let i = 0; i < n; i++) {
      const a = -spread + ((i + 0.5) / n) * spread * 2, l = L0 - 1.6 - Math.abs(i - 2) * 0.3, s0 = add(sp, [0.8, 0]);
      const q = [add(s0, rot([0, -1], a), 0.5), add(s0, rot([0, -1], a), l), add(add(s0, rot([0, -1], a), l), D, 0.9), add(add(s0, rot([0, -1], a), 0.5), D, 0.9)].map(T);
      face(L, q, PA, i & 1 ? 4 : 3, { hi: 5, lo: 2 });
      ends.push([q[1], q[2]]);
    }
    for (const e of ends) trace(L, e, GO[4]);   // each leaf's gilt end, one tone, so the ends that touch run together
    // spread flat open: the two facing pages show their script and an inked eye each
    if (wa > 84) for (const sg of [-1, 1]) {
      const a = sg * spread * 0.8, u = rot([0, -1], a), base = add(sp, [0.8, 0]);
      for (let r = 0; r < 3; r++) { const y0 = add(add(base, u, 4 + r * 3.4), D, 0.2), y1 = add(y0, D, 0.5); trace(L, [T(y0), T(y1)], PA[1]); }
      stamp(L, ['.kk.', 'kgGk', '.kk.'], { k: INK, g: GZ[2], G: GZ[4] }, T(add(add(base, u, 9.5), D, 0.6)), [2, 1]);
    }
    despeckle(L, { keep: (c) => c === GO[4] || c === PA[1] || c === INK || c === GZ[2] || c === GZ[4] });
  }, { sep: PA[1] });
  // the near board: blue morocco, a gilt fillet round its face in one tone, a lozenge in the middle, brass corners,
  // the board's edge
  F.part((L) => {
    const q = [at(wa, 0), at(wa, L0), at(wa, L0, 1), at(wa, 0, 1)].map(T);
    const m = face(L, q, R, 2, { hi: 3, lo: 1 });
    const f = [at(wa, 1.6, 0.18), at(wa, L0 - 1.4, 0.18), at(wa, L0 - 1.4, 0.82), at(wa, 1.6, 0.82)].map(T);
    trace(L, [...f, f[0]], GO[3], { only: (x, y) => m.a(x, y) });
    stamp(L, ['.g.', 'gGg', '.g.'], { g: GO[3], G: GO[5] }, T(at(wa, L0 * 0.55, 0.5)), [1, 1], { only: (x, y) => m.a(x, y) });
    for (const d of [0, 1]) pin(L, T(at(wa, L0 - 0.6, d ? 0.94 : 0.04)), GO[4], 2, 2);
    // the board's thickness along its fore-edge, catching the light
    trace(L, [T(at(wa, L0)), T(at(wa, L0, 1))], R[4]);
    despeckle(L, { keep: (c) => c === GO[3] || c === GO[4] || c === GO[5] || c === R[4] });
  }, { sep: INK });
  // the spine: rounded, two raised bands gilt across it
  F.part((L) => { const a = T(sp), b = T(add(sp, D)); const m = shape(L, taper([[a[0], a[1], 1.6], [b[0], b[1], 1.5]], 2), false); model(L, m, R, { depth: 0.7, lo: 1, hi: 3, blur: 0, rim: 1 }); for (const t of [0.3, 0.7]) pin(L, T(add(sp, D, t)), GO[4], 2, 1); });
  done(F); if (p.loose) { shatter(F, ...T([2, -16]), 6, p.loose, p.loose * 1.6, 23); dissolve(F.img, Math.min(0.8, p.loose / 14), 2, 5); }
  return F;
}

// ------------------------------------------------------------------------------------------------ the Eagle Lectern
// A church lectern cast in brass: three lion's paws under a stepped base, a turned column (a knop, a shaft, a collar,
// an urn), an orb, and on the orb the eagle with its wings spread back, the great book open across them. It hops on its
// paws; to preach it throws back its head and spreads its wings and the pages fly; close, it cocks its head and stabs
// with the beak. p.wing (spread), p.head (deg, + back), p.peck, p.tilt, p.lift, p.split
export function lectern(p) {
  const F = new Frame(100, 92, 54, 84), T = (q) => F.P(q), tl = p.tilt || 0, lf = p.lift || 0, B = BZ, wg = p.wing || 0, pk = p.peck || 0;
  // it rocks onto the paw it leans over: the turn is about that paw's toes, so the other paw lifts and none sinks
  const piv = [tl > 0 ? -9.6 : 9.6, 0], X = (q) => T(R2([q[0], q[1] - lf], piv, -tl));
  const body = [1, -45], hd = (p.head || 0) - pk * 34, nk = add(body, [5, -5.5]), H = (q) => X(add(nk, rot(q, -hd)));   // the head's frame: turned about the neck
  // a wing from the shoulder: the leading edge swept back and up, four primaries fingered at the tip (fanned wider as
  // it spreads), the secondaries scalloped along the trailing edge; spread raises it high over the book and opens it
  // out (the far wing rises steeper, so the two read apart)
  const wingGeo = (far) => {
    const sh = add(body, far ? [-1, -4.4] : [0, -3]), sc = (far ? 0.86 : 1) * (1 + wg * 0.65), el = (8 + wg * (far ? 50 : 38)) * Math.PI / 180;
    const d = [-Math.cos(el), -Math.sin(el)], n = [-Math.sin(el), Math.cos(el)];
    return { sh, sc, W: (u, v) => add(add(sh, d, u * sc), n, v * sc) };
  };
  const wingPts = (far) => {
    const { W } = wingGeo(far), pts = [W(0, -0.4), W(5.6, -1.6), W(11, -1.8)];
    for (let k = 0; k < 4; k++) {   // the primaries: each a long feather from the hand to its own tip, fanned by the spread
      const fa = (k * (7 + wg * 9)) * Math.PI / 180, base = [11.4 - k * 0.6, 0.4 + k * 1.3], len = 6.4 - k * 0.9;
      const tip = [base[0] + Math.cos(fa) * len, base[1] + Math.sin(fa) * len];
      pts.push(W(tip[0], tip[1] - 0.5), W(tip[0] - 1.2, tip[1] + 0.6), W(base[0] + 0.6, base[1] + 1.2));
    }
    pts.push(W(8.6, 5.2), W(7.4, 4.6), W(6, 5.6), W(4.4, 4.8), W(3, 5.6), W(1, 4.2));
    return pts;
  };
  // spread (wing > 0.5) the wing is raised high over the book, the way a lectern's eagle holds them: the arm rises from
  // the shoulder to the wrist, five primaries fan back from it, each its own feather with a dark edge under it, a row
  // of secondaries under them, the coverts over their roots; the lowest feathers stand clear of the book's leaves.
  // Keyed at wing 1 (up); at 0.6 pulled in toward the shoulder and down, past 1 carried on out
  const S0 = [1, -50];
  const COVERTS = [[1, -50], [2.6, -56], [2, -62], [0, -65.4], [-4, -66.6], [-9, -66], [-13.6, -65.2], [-16.4, -64], [-13.4, -62.8], [-9.4, -62.6], [-5.6, -61.4], [-2.8, -57.6], [-1.4, -52.6]];
  const PRIM = [[[-9.6, -64.2], [-17.4, -66.2], [-24.2, -65.8]], [[-7.2, -64.6], [-14.6, -68.6], [-21.8, -69.8]], [[-4.8, -65], [-11.4, -70.4], [-17.8, -73]], [[-2.6, -65.2], [-7.6, -71], [-12.4, -75]], [[-0.8, -65.2], [-3.4, -70.6], [-6.4, -75.6]]];
  const SEC = [[[-13, -63.4], [-18.6, -63.4]], [[-9.6, -63], [-14.8, -62.8]], [[-6.4, -62.4], [-10.6, -62]]];
  const rise = (q, far) => { const t = (wg - 0.6) / 0.4, A = add(add(S0, [q[0] - S0[0], q[1] - S0[1]], 0.74), [0, 1.2]), P = [A[0] + (q[0] - A[0]) * t, A[1] + (q[1] - A[1]) * t]; return far ? add(add(S0, [P[0] - S0[0], P[1] - S0[1]], 0.9), [3.4, -3.4]) : P; };
  const feather = (L, sp, w, far, R0 = B) => { const m = shape(L, taper(sp.map((q, i) => [...X(rise(q, far)), [w, w * 0.8, 0.45][i]]), 3), false); model(L, m, R0, { depth: 0.5, lo: far ? 1 : 2, hi: far ? 4 : 6, blur: 0, rim: far ? 0 : 1, amb: 0.3 }); return m; };
  const raisedWing = (far) => {
    if (far) { F.part((L) => { for (const sp of PRIM) feather(L, sp, 1.5, true); for (const [r0, t0] of SEC) feather(L, [r0, [(r0[0] + t0[0]) / 2, (r0[1] + t0[1]) / 2 + 0.3], t0], 1.6, true); const m = shape(L, COVERTS.map((q) => X(rise(q, true)))); model(L, m, B, { depth: 0.6, lo: 1, hi: 4, blur: 0, amb: 0.3 }); }, { sep: INK }); return; }
    for (const sp of PRIM) F.part((L) => feather(L, sp, 1.5, false), { sep: INK });
    for (const [r0, t0] of SEC) F.part((L) => feather(L, [r0, [(r0[0] + t0[0]) / 2, (r0[1] + t0[1]) / 2 + 0.3], t0], 1.6, false), { sep: INK });
    F.part((L) => {
      const m = shape(L, COVERTS.map((q) => X(rise(q, false)))), rw = model(L, m, B, { depth: 0.7, lo: 2, hi: 6, blur: 0, rim: 1, amb: 0.3 });
      for (let k = 0; k < 3; k++) stamp(L, ['c.', '.c'], { c: B[3] }, X(rise([-3.6 - k * 3.8, -64.4], false)), [0, 0], { only: (x, y) => m.a(x, y) && rw.f.d(x, y) > 0.8 });   // the coverts' scallops
      despeckle(L);
    }, { sep: INK });
  };
  // the near wing with its coverts in two scalloped rows and the secondaries' shafts
  const nearWing = (L) => {
    const wm = shape(L, wingPts(false).map(X)); const rw = model(L, wm, B, { depth: 0.55, lo: 2, hi: 6, blur: 0, rim: 1, amb: 0.3 });
    const { W } = wingGeo(false), Wn = (u, v) => X(W(u, v));
    for (let k = 0; k < 3; k++) stamp(L, ['c.', '.c'], { c: B[3] }, Wn(2.4 + k * 2.6, 1.8), [0, 0], { only: (x, y) => wm.a(x, y) && rw.f.d(x, y) > 0.8 });   // the coverts
    for (let k = 0; k < 3; k++) trace(L, [Wn(5 + k * 1.6, 3.4), Wn(8.6 + k * 0.4, 3.8 + k * 0.4)], B[3], { only: (x, y) => wm.a(x, y) && rw.f.d(x, y) > 0.6 });   // the secondaries' shafts
    despeckle(L);
  };
  // the far wing and the far paw, behind everything
  if (wg > 0.5) raisedWing(true);
  F.part((L) => {
    if (wg <= 0.5) { const m = shape(L, wingPts(true).map(X)); model(L, m, B, { depth: 0.5, lo: 1, hi: 4, blur: 0, amb: 0.3 }); }
    const paw = shape(L, [[-1, -3], [2, -3.4], [3.6, -1.4], [3.4, 0], [-1.4, 0], [-2, -1.4]].map(X)); model(L, paw, B, { depth: 0.6, lo: 1, hi: 3, blur: 0 });
  }, { sep: INK });
  // the base, the column and the orb
  F.part((L) => {
    for (const sx of [-1, 1]) {   // the near paws: a lion's foot, toes on the flags, the leg curling up into the base
      const paw = shape(L, [[sx * 3, -6], [sx * 6.4, -5], [sx * 9, -2.4], [sx * 9.6, 0], [sx * 4.4, 0], [sx * 3.4, -2.4]].map(X));
      model(L, paw, B, { depth: 0.7, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.3 });
      for (let t = 0; t < 3; t++) pin(L, X([sx * (5.2 + t * 1.5), -0.8]), B[2], 1, 1);
    }
    // the stepped base, the column turned in a knop, a long shaft, a collar and an urn
    turned(L, X, [[-4, 5.8], [-6.4, 5.4], [-7, 4], [-8.4, 3.6], [-9, 2.4]], B, { lo: 2, hi: 6, depth: 0.7 });
    turned(L, X, [[-9, 1.6], [-11, 1.6], [-12, 3], [-14, 3.4], [-16, 3], [-17, 1.6], [-30, 1.4], [-31, 2.6], [-32.4, 2.6], [-33, 1.6], [-34.2, 2.8], [-36.6, 3.4], [-38, 2.4]], B, { lo: 2, hi: 6, depth: 0.9 });
    const orb = shape(L, Array.from({ length: 12 }, (_, i) => X([Math.cos(i * Math.PI / 6) * 3.4, -41 + Math.sin(i * Math.PI / 6) * 3.2])), true);
    model(L, orb, B, { depth: 1, lo: 2, hi: 6, blur: 0, rim: 1, amb: 0.3 });
    despeckle(L);
  }, { sep: INK });
  // the eagle: the body, its breast feathered in scales; folded, the near wing lies along it in front of the book
  F.part((L) => {
    const bd = shape(L, [[7, -46], [6.4, -42.4], [3.4, -39.6], [-1.6, -39.4], [-5, -41.4], [-5.4, -44.6], [-2, -47.6], [3.4, -49]].map(X));
    model(L, bd, B, { depth: 0.9, lo: 2, hi: 5, blur: 1, rim: 1, amb: 0.28 });
    for (let i = 0; i < 3; i++) stamp(L, ['c.c', '.c.'], { c: B[3] }, X([2.6 - i * 0.8, -45.6 + i * 2]), [1, 0], { only: (x, y) => bd.a(x, y) });   // the breast's scale feathers
    for (const sx of [-1.6, 2]) stamp(L, ['gg', '.g'], { g: GO[3] }, X([sx, -40.2]), [0, 0]);   // the talons hooked over the orb
    if (wg <= 0.5) nearWing(L); else despeckle(L);
  }, { sep: INK });
  // the book: open across the wings behind the head, its two leaves bowed up off the boards, the script on them, its
  // marker hanging; spread wings tilt it and the leaves lift
  F.part((L) => {
    const c = add(body, [-6.4, -7.6 - wg * 3]), lean = -wg * 0.12;   // over the release point of the pages (-2, -52)
    const P2 = (q) => X(add(c, [q[0], q[1] + q[0] * lean]));
    face(L, [[-9.4, 0.4], [9.4, 0.4], [9.4, 2], [-9.4, 2]].map(P2), FD.hood, 2, { hi: 3, lo: 1 });
    for (const sg of [-1, 1]) {
      const lift = sg > 0 ? wg * 1.6 : wg * 0.6, q = [[sg * 0.4, 0.6], [sg * 2.4, -1.6 - lift * 0.5], [sg * 6.4, -2.2 - lift], [sg * 8.8, -1 - lift], [sg * 8.8, 0.8], [sg * 0.4, 1.4]].map(P2);
      face(L, q, PA, sg > 0 ? 5 : 4, { hi: 5, lo: 2 });
      for (let r = 0; r < 2; r++) trace(L, [P2([sg * 2.4, -0.4 + r * 1.2 - lift * 0.4]), P2([sg * 7.2, -1 + r * 1.2 - lift * 0.8])], PA[2]);
    }
    trace(L, [P2([0, 1.8]), P2([0.6, 5]), P2([-0.2, 7.4])], GZ[2]);
  }, { sep: INK });
  // spread, the near wing rises in front of the book (it is nearer than the book that lies between the two)
  if (wg > 0.5) raisedWing(false);
  // the neck and the head in front of the book: a crest of feathers at the nape, the brow over a fierce eye, the hooked
  // gold beak
  F.part((L) => {
    const neck = shape(L, taper([[...add(body, [3, -2.4]), 2.6], [...add(nk, [0, 1]), 2.1], [...add(nk, rot([1.2, -1.4], -hd)), 2]], 3).map(X), false);
    model(L, neck, B, { depth: 0.7, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.3 });
    const head = shape(L, [[-2.8, -0.6], [-2, -4], [1.2, -5], [3.8, -4], [4.6, -1.6], [3, 1], [-0.6, 1.6]].map(H));
    model(L, head, B, { depth: 0.9, lo: 2, hi: 6, blur: 0, rim: 1, amb: 0.3 });
    stamp(L, ['cc.', '.cc', 'cc.'], { c: B[3] }, H([-4, -3]), [0, 0]);   // the nape's crest
    const beak = shape(L, [[3.2, -3.4], [6.4, -3.2], [8.6, -1.8], [8.6, 0.8], [7.2, -0.2], [3.8, 0.6]].map(H));
    model(L, beak, GO, { depth: 0.6, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.35 });
    stamp(L, ['bbb', 'kkE'], { b: B[2], k: INK, E: GZ[4] }, H([1, -3.6]), [0, 0]);   // the brow over the eye
    despeckle(L, { keep: (c) => c === GZ[4] || c === INK });
  }, { sep: INK });
  // broken, its pieces come to rest on the flags (none sinks through the floor)
  done(F); if (p.split) shatter(F, ...X([0, -30]), 5, p.split, p.split * 1.3 + (p.settle || 0), 39, F.oy - 1); return F;   // settle: the pieces fall on, the floor stopping each
}

// ------------------------------------------------------------------------------------------------ the Longcase Clock
// A longcase in figured mahogany, turned a little toward him: a plinth on bracket feet with a fielded panel, the trunk
// and its long door (glazed over the bob), the hood with brass-capped columns either side of the dial, a broken-arch
// pediment with a brass finial; its shadowed side runs back to the left. The dial is the face: a silvered chapter ring
// in a brass bezel, a painted moon in the arch over it, and the hands set at ten to two over the two eyes, in a scowl.
// It hops on its feet; its door swings open and the pendulum comes out of it as a blade. p.door (0..1 open), p.pa (the
// pendulum's swing, deg forward of hanging), p.tilt (the hop), p.lift, p.glow (the eyes; 0 shut), p.split
export function clock(p) {
  const F = new Frame(112, 96, 54, 88), T = (q) => F.P(q), tl0 = p.tilt || 0, R = WD, dr = p.door || 0;
  // a small sway (the walk, a flinch) is a shear: the trunk a pixel over the plinth, the hood two, every panel kept as it
  // is; a rock (p.rock) or a fall turns it on the foot it leans onto, so the other foot lifts and none sinks
  const shear = Math.abs(tl0) <= 3.01 && !p.rock, tl = shear ? 0 : tl0, piv = [tl > 0 ? -8 : 8, 0];
  const X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, -tl)), pv = [0, -45];
  const SD = 3;   // the depth of the side seen to the left
  let win = null;   // where the pendulum shows when it is inside: the glass of the shut door, the open part of a half-shut one
  // the shadowed side of the case, running back to the left
  F.part((L) => {
    face(L, [X([-9.5, -12]), X([-9.5 - SD, -13.6]), X([-9.5 - SD, -1.6]), X([-9.5, 0])], R, 1, { hi: 1, lo: 0 });
    face(L, [X([-6.5, -46]), X([-6.5 - SD, -47.6]), X([-6.5 - SD, -13.6]), X([-6.5, -12])], R, 1, { hi: 1, lo: 0 });
    face(L, [X([-9.5, -64]), X([-9.5 - SD, -65.6]), X([-9.5 - SD, -47.6]), X([-9.5, -46])], R, 1, { hi: 1, lo: 0 });
  });
  // the pendulum: inside the trunk a rod and a brass bob, seen only through the glass; out through the open door it is
  // a blade
  const out = dr > 0.75;
  const pend = (L) => {
    const u = rot([0, 1], -(p.pa || 0) - tl), a = X(pv), long = out ? 33 : 22, b = add(a, u, long), n = perp(u);
    const rod = shape(L, taper([[a[0], a[1], 0.7], [b[0], b[1], 0.7]], 2), false); model(L, rod, BZ, { depth: 0.4, lo: 2, hi: 5, blur: 0 });
    if (out) {   // the blade: a crescent of steel on the bob, its edge leading the swing
      const bl = shape(L, [add(add(b, n, -8), u, -1), add(add(b, n, -6), u, 3.6), add(add(b, n, -2.6), u, 5.8), add(b, u, 6.4), add(add(b, n, 2.6), u, 5.8), add(add(b, n, 6), u, 3.6), add(add(b, n, 8), u, -1), add(add(b, n, 4), u, 1.8), add(add(b, n, -4), u, 1.8)]);
      model(L, bl, ST, { depth: 0.35, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.35 });
      trace(L, [add(add(b, n, -7.6), u, -0.6), add(add(b, n, -5.8), u, 3.6), add(add(b, n, -2.6), u, 5.6), add(b, u, 6.2), add(add(b, n, 2.6), u, 5.6), add(add(b, n, 5.8), u, 3.6), add(add(b, n, 7.6), u, -0.6)], ST[6]);
    }
    const br = out ? 3 : 2.4, bob = shape(L, Array.from({ length: 10 }, (_, i) => add(b, [Math.cos(i * 0.628) * br, Math.sin(i * 0.628) * br])), true);
    model(L, bob, BZ, { depth: 1, lo: 2, hi: 6, blur: 0, rim: 1, amb: 0.3 });
    if (win) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (!win.a(x, y)) L.px(x, y, 0);
  };
  // the case: plinth, trunk, hood; the door and its glass; the mouldings between
  F.part((L) => {
    // the plinth on its bracket feet, a fielded panel in it
    const pl = face(L, box(X, -9.5, -12, 9.5, -1.4), R, 3, { hi: 4, lo: 2 });
    grain(L, pl, R[2], { vert: false, gap: 3, seed: 3 });
    face(L, box(X, -6.5, -10, 6.5, -4), R, 3, { hi: 2, lo: 4, sunk: false, edge: true, fn: (x, y, c) => c });
    face(L, box(X, -5.4, -9, 5.4, -5), R, 4, { hi: 5, lo: 3 });
    for (const sx of [-1, 1]) face(L, [X([sx * 9.5, -1.4]), X([sx * 6, -1.4]), X([sx * 7, 0]), X([sx * 9.5, 0])], R, 2, { hi: 3, lo: 1 });
    face(L, box(X, -10.4, -13.4, 10.4, -12), R, 4, { hi: 5, lo: 2 });   // the moulding over the plinth
    // the trunk, and its door: a long panel with a round-headed window over the pendulum
    const tr = face(L, box(X, -6.5, -45, 6.5, -13.4), R, 3, { hi: 4, lo: 2 });
    grain(L, tr, R[2], { vert: true, gap: 3, seed: 5 });
    face(L, box(X, -7.4, -46.6, 7.4, -45), R, 4, { hi: 5, lo: 2 });   // the moulding under the hood
    if (dr < 0.25) {
      face(L, [X([-4.6, -17]), X([4.6, -17]), X([4.6, -38]), X([3.4, -40.6]), X([0, -41.6]), X([-3.4, -40.6]), X([-4.6, -38])], R, 4, { hi: 5, lo: 2 });
      win = face(L, [X([-3, -20]), X([3, -20]), X([3, -37]), X([2, -38.8]), X([0, -39.4]), X([-2, -38.8]), X([-3, -37])], GL, 1, { hi: 2, lo: 0, fn: (x, y) => ((x * 2 + y) % 9 === 0 ? GL[3] : null) });
      pin(L, X([3.4, -28]), GO[4], 1, 2);   // the keyhole's brass
    } else if (!out) {   // half-shut: the leaf turned forty-five degrees on its hinge, foreshortened over the opening
      const dark = face(L, box(X, -4.6, -41, 4.6, -17), EB, 0, { hi: 1, lo: 0 }), x1 = 4.6 - 9.2 * Math.cos(dr * 1.7), nr = Math.sin(dr * 1.7) * 0.8;
      const leaf = face(L, [X([4.6, -41.6]), X([x1, -41.6 - nr]), X([x1, -17 + nr]), X([4.6, -17])], R, 4, { hi: 5, lo: 2 });
      face(L, [X([3.6, -37.4]), X([x1 + 1, -37.4 - nr]), X([x1 + 1, -20 + nr]), X([3.6, -20])], GL, 1, { hi: 2, lo: 0, only: (x, y) => leaf.a(x, y) });
      win = minus(dark, leaf);
    } else {   // the door open: the dark of the trunk, the door standing out on its hinge toward him, its inside showing
      face(L, box(X, -4.6, -41, 4.6, -17), EB, 0, { hi: 1, lo: 0 });
      face(L, [X([4.6, -41.6]), X([9.6, -39.8]), X([9.6, -18.6]), X([4.6, -17])], R, 2, { hi: 3, lo: 1 });
      face(L, [X([5.8, -38.8]), X([8.6, -37.8]), X([8.6, -20.4]), X([5.8, -19.6])], R, 1, { hi: 2, lo: 0 });
    }
    // the hood: its front, the columns either side of the dial with brass caps and bases, the dial's square
    face(L, box(X, -9.5, -64, 9.5, -46.6), R, 3, { hi: 4, lo: 2 });
    for (const sx of [-1, 1]) {
      turned(L, X, [[-47, 1], [-48, 1.4], [-49, 1], [-60, 1], [-61, 1.4], [-62, 1]], R, { x: sx * 8, lo: 2, hi: 5, depth: 0.8 });
      for (const y of [-48.4, -61]) pin(L, X([sx * 8 - 1, y]), BZ[5], 2, 1);
    }
    // the broken-arch pediment: two swan-neck scrolls rising either side to a gap, a brass finial in it
    for (const sx of [-1, 1]) {
      const m = shape(L, taper([[sx * 10.4, -64.4, 1.2], [sx * 9, -66.4, 1.3], [sx * 5.6, -68.6, 1.3], [sx * 3.2, -70, 1.1], [sx * 2.2, -68.8, 1]], 3).map(X), false);
      model(L, m, R, { depth: 0.6, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.3 });
      stamp(L, ['gg', 'g.'], { g: BZ[5] }, X([sx * 2.6, -69.6]), [0, 0]);
    }
    face(L, box(X, -10.4, -65.2, 10.4, -64), R, 4, { hi: 5, lo: 2 });
    turned(L, X, [[-65, 0.8], [-66, 1.6], [-67.4, 1.4], [-68.6, 0.6], [-69.6, 1], [-70.8, 0.6]], BZ, { lo: 2, hi: 6, depth: 0.9 });
    despeckle(L, { keep: (c) => c === GO[4] || c === BZ[5] || c === GL[3] });
  }, { sep: INK, sepAll: true });
  // the dial: a brass bezel, the silvered ring with its hour ticks, the hands in a scowl, the eyes; over it, in the arch
  // of the hood, a pale crescent moon, the brass between the two
  F.part((L) => {
    const c = X([0, -54.6]), r = 6;
    const bz = shape(L, Array.from({ length: 16 }, (_, i) => [c[0] + Math.cos(i * Math.PI / 8) * r, c[1] + Math.sin(i * Math.PI / 8) * r]), true);
    model(L, bz, BZ, { depth: 0.8, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.3 });
    const dl = shape(L, Array.from({ length: 16 }, (_, i) => [c[0] + Math.cos(i * Math.PI / 8) * (r - 1.3), c[1] + Math.sin(i * Math.PI / 8) * (r - 1.3)]), true);
    model(L, dl, PO, { depth: 0.5, lo: 3, hi: 5, blur: 0, amb: 0.5 });
    // the hour ticks: a short dark stroke at twelve, three, six and nine, in from the ring
    for (const [a, b] of [[[0, -59.2], [0, -58.2]], [[0, -51], [0, -50.2]], [[-4.2, -54.6], [-3.4, -54.6]], [[3.4, -54.6], [4.2, -54.6]]]) trace(L, [X(a), X(b)], PO[1], { only: (x, y) => dl.a(x, y) });
    // the hands at ten to two, out from the boss over the eyes: the long minute hand to ten, the short hour hand to two,
    // so it is a clock before it is a face (and they scowl)
    const hc = [0, -55.6];
    trace(L, [X(hc), X([hc[0] - 3.9, hc[1] - 2.3])], INK); trace(L, [X(hc), X([hc[0] + 2.9, hc[1] - 1.7])], INK);
    trace(L, [X([hc[0] - 0.6, hc[1] - 0.4]), X([hc[0] - 2.2, hc[1] - 1.3])], INK, { only: (x, y) => dl.a(x, y) });   // the minute hand's broad root
    pin(L, X([-0.5, hc[1] + 0.2]), BZ[5], 1, 1);   // the hands' boss
    if (p.glow ?? 1) { for (const sx of [-1, 1]) stamp(L, sx > 0 ? ['gE', 'gg'] : ['Eg', 'gg'], { g: GZ[2], E: GZ[4] }, X([sx * 2 - (sx > 0 ? 0 : 1), -54.2]), [0, 0]); }
    else for (const sx of [-1, 1]) trace(L, [X([sx * 3, -53.6]), X([sx * 1.4, -53.6])], PO[1]);
    // the moon in the arch over the dial: a pale crescent, lit on its outer curve, on the hood's wood; the dial's brass
    // bezel runs between the two
    stamp(L, ['pP.', '.pP', '.pP', 'pP.'], { p: PO[3], P: PO[5] }, X([-0.6, -64]), [0, 0], { only: (x, y) => !bz.a(x, y) });
    despeckle(L, { keep: (c2) => c2 === GZ[5] || c2 === GZ[3] || c2 === INK || c2 === PO[1] || c2 === PO[3] || c2 === PO[5] });
  }, { sep: INK });
  // swung hard, the blade leaves its crescent of light behind it, from where it was to where it is (p.smear: [from, to],
  // the pendulum's own degrees)
  if (p.smear && out) F.part((L) => { const a = X(pv); smear2(L, arc(a, 39, p.smear[0] + tl, p.smear[1] + tl, 14), 5, PHOBOS.smear, { side: p.smear[1] > p.smear[0] ? -1 : 1 }); });
  F.part(pend);
  if (shear && tl0) shearBands(F, tl0, p.lift || 0, [-13.4, -46.6]);
  // broken, its pieces come to rest on the flags (none sinks through the floor)
  done(F); if (p.split) shatter(F, ...X([0, -36]), 6, p.split, p.split * 1.3, 31, F.oy - 1); return F;
}

// ------------------------------------------------------------------------------------------------ the Armoire
// A wardrobe of black-stained oak, its right side running back in the light: a moulded cornice with a carved cresting,
// two doors each of two fielded panels framed in mouldings, brass escutcheons, a drawer in the plinth, bun feet. It
// waddles from foot to foot. Its doors fly open toward him on their hinges (each leaf narrowing as it swings, its inside
// showing) on a dark full of eyes, a rail of iron hangers hung in it. p.open (0..1), p.tilt (about one foot), p.lift,
// p.split
export function armoire(p) {
  const F = new Frame(100, 84, 50, 78), T = (q) => F.P(q), tl0 = p.tilt || 0, W = EB, o = p.open || 0;
  // a waddle or a flinch is a shear (the doors a pixel over the plinth, the cornice two; no panel redrawn); a rock
  // (p.rock) or a fall turns it on the foot it leans onto, so the other foot lifts and none sinks
  const shear = Math.abs(tl0) <= 3.01 && !p.rock, tl = shear ? 0 : tl0, piv = [tl > 0 ? -12 : 12, 0];
  const X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, -tl)), SD = 4;
  F.part((L) => {
    // the lit side running back to the right, and its cornice
    face(L, [X([12, -54]), X([12 + SD, -56]), X([12 + SD, -5]), X([12, -3])], W, 4, { hi: 5, lo: 3 });
    for (const sx of [-10.4, 10.4]) { const f = X([sx, -1.6]); face(L, [[f[0] - 2.4, f[1] - 1.4], [f[0] + 2.4, f[1] - 1.4], [f[0] + 2, f[1] + 1.6], [f[0] - 2, f[1] + 1.6]], W, 3, { hi: 4, lo: 1 }); }
    // the carcase's front: plinth with a drawer, the doors' frame
    face(L, box(X, -12, -54, 12, -3), W, 2, { hi: 3, lo: 1 });
    face(L, box(X, -11, -8.6, 11, -3.6), W, 3, { hi: 4, lo: 1 });
    for (const sx of [-5.5, 5.5]) pin(L, X([sx - 1, -6.4]), GO[3], 2, 1);
    face(L, box(X, -12.8, -10.4, 12.8, -8.6), W, 4, { hi: 5, lo: 2 });   // the moulding over the plinth
    // the cornice: a cove over a fillet, overhanging; the cresting carved in a scrolled shell
    face(L, box(X, -13.6, -56.4, 13.6, -54), W, 3, { hi: 4, lo: 1 });
    face(L, [X([-15.2, -56.4]), X([15.2 + SD * 0.5, -56.4]), X([16.4 + SD * 0.5, -59]), X([-16.4, -59])], W, 4, { hi: 5, lo: 2 });
    face(L, box(X, -16.4, -60.4, 16.4 + SD * 0.6, -59), W, 5, { hi: 5, lo: 3 });
    const cr = shape(L, taper([[-9, -60.4, 1.1], [-6, -62.6, 1.2], [-2.4, -63.4, 1.2], [0, -65.4, 1.4], [2.4, -63.4, 1.2], [6, -62.6, 1.2], [9, -60.4, 1.1]], 3).map(X), false);
    model(L, cr, W, { depth: 0.7, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.3 });
    stamp(L, ['.g.', 'ggg'], { g: GO[3] }, X([0, -64.4]), [1, 0]);
    if (o > 0) {   // the dark inside: a rail of iron, hangers on it (none once flung: p.bare), eyes at different depths
      face(L, box(X, -10.6, -52.4, 10.6, -10.6), FD.hood, 0, { hi: 0, lo: 0 });
      trace(L, [X([-10, -48]), X([10, -48])], IR[3]);
      if (!p.bare) for (const x of [-6, -1, 4.5]) { const h = X([x, -47.6]); trace(L, [h, X([x - 3, -44.4]), X([x + 3, -44.4]), h], IR[x > 0 ? 4 : 3]); }
      const pair = (x, y, c) => { for (const sx of [0, 3.2]) stamp(L, ['gE'], { g: c[0], E: c[1] }, X([x + sx, y]), [0, 0]); };
      if (o < 0.36) pair(-1.6, -33, [GZ[3], GZ[5]]);   // a crack: one pair looks out of it
      else { pair(-4.4, -32, [GZ[3], GZ[5]]); if (o > 0.6) pair(-1, -20, [GZ[2], GZ[4]]); pair(3, -38, [GZ[2], GZ[3]]); }
    }
    // the doors: shut, two leaves meeting on an astragal, each of two fielded panels; open, each leaf swung out toward
    // him on its hinge, narrowing, its inside face (a plain panel, lighter) toward the middle; flung wide (150 degrees)
    // they stand out either side of the carcase, their insides to him
    for (const sd of [-1, 1]) {
      // each leaf turns on its hinge at the carcase's edge: shut it covers its half of the opening, a third of the way
      // round it is foreshortened over it, past square it stands out beyond the edge with its inside toward him; its
      // free edge, nearer him, stands a little taller
      const hx = sd * 11, th = o * 150 * Math.PI / 180, wd = 10.6 * Math.cos(th), near = Math.sin(th) * 1.4, x1 = hx - sd * wd;
      const top = -52.6, bot = -10.6, pts = [X([hx, top]), X([x1, top - near]), X([x1, bot + near]), X([hx, bot])];
      if (Math.abs(wd) < 0.8) { face(L, [X([hx - 0.6, top - near]), X([hx + 0.6, top - near]), X([hx + 0.6, bot + near]), X([hx - 0.6, bot + near])], W, 4, { hi: 5, lo: 3 }); continue; }
      if (wd > 0) {   // its outer face: two fielded panels in their mouldings, foreshortened as it turns
        const leaf = face(L, pts, W, o > 0.2 ? 3 : 2, { hi: o > 0.2 ? 4 : 3, lo: 1 }), k = wd / 10.6, a = Math.min(hx, x1), b = Math.max(hx, x1);
        for (const [y0, y1] of [[-50.4, -33], [-29.4, -13]]) {
          if (k < 0.45) { face(L, box(X, a + 1, y0, b - 1, y1), W, 2, { hi: 1, lo: 3, sunk: true, only: (x, y) => leaf.a(x, y) }); continue; }
          face(L, box(X, a + 1.4 * k, y0, b - 1.4 * k, y1), W, 2, { hi: 1, lo: 4, sunk: true, only: (x, y) => leaf.a(x, y) });   // the moulding round the field, sunk
          const fl = face(L, box(X, a + 2.6 * k, y0 + 1.2, b - 2.6 * k, y1 - 1.2), W, 3, { hi: 4, lo: 2, only: (x, y) => leaf.a(x, y) });   // the raised field
          if (o < 0.1) grain(L, fl, W[2], { vert: true, gap: 2, seed: y0 + sd * 7 });
        }
        if (o < 0.25) { if (sd > 0) pin(L, X([hx - sd * (wd - 1.6) - 1, -31]), GO[4], 2, 2); else pin(L, X([hx - sd * (wd - 1.6) - 1, -30]), GO[3], 2, 1); }
      } else {   // swung past square: its inside, a plain board lighter than the front, standing out beyond the carcase
        const leaf = face(L, pts, W, 4, { hi: 5, lo: 2 });
        if (Math.abs(wd) > 2.4) face(L, [X([hx + sd * 0.8, top + 2]), X([x1 - sd * 0.8, top + 2 - near]), X([x1 - sd * 0.8, bot - 2 + near]), X([hx + sd * 0.8, bot - 2])], W, 3, { hi: 4, lo: 2, sunk: true, only: (x, y) => leaf.a(x, y) });
      }
    }
    if (o < 0.25) face(L, box(X, -0.6, -52.6, 0.6, -10.6), W, 3, { hi: 4, lo: 1 });   // the astragal where they meet
    despeckle(L, { keep: (c) => c === GO[4] || c === GO[3] || c === GZ[5] || c === GZ[3] || c === GZ[4] || c === GZ[2] });
  }, { sep: INK, sepAll: true });
  if (shear && tl0) shearBands(F, tl0, p.lift || 0, [-10.6, -31]);
  // broken, its pieces come to rest on the flags (none sinks through the floor)
  done(F); if (p.split) shatter(F, ...X([0, -28]), 6, p.split, p.split * 1.3, 27, F.oy - 1); return F;
}

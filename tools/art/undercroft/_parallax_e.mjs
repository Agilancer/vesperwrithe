// The Undercroft's parallax strips, part E: carts, racks, growths and presses. ROSTER
//   dray_row         176 alpha  a loaded dray (casks roped on, shafts propped), a two-wheel handcart with kegs, a sledge carrying a tun
//   demijohn_row     160 alpha  a three-tier slatted rack of wicker-cased demijohns, corked, with carrying handles, straw underfoot
//   lime_stalactites 224 alpha  a brick vault soffit with lime straws and curtains hanging, rust streaks, drip beads, two grown columns
//   vat_row          240 opaque three open oak fermenting vats under a foaming cap of must, ladders, a plank bridge between rims, a punching pole
//   press_row        240 alpha  a screw press with its capstan bar and slatted cage, and a beam press with a stone weight on a rope
//   spice_drawers    192 opaque four oak drawer-cabinets (small drawers with brass pulls and labels, cupboards below) between pilasters, sugar loaves on top
//   ice_store        224 opaque the ice store: blocks of river ice stacked in sawdust behind plank walls, hooks and tongs, drip trays, cold breath
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Lt, Mi, bayer, pool, beam, post, brace, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, sack, crock, candle, lantern, chalk, Gn, ladder, hoopFace, rim, mod, bellBig, grapes, Bk, darkFloor, floorLine, stain, plaster, winePour, planksH, boards } from './_parallax_kit.mjs';

// a spoked wheel: oak felloe, iron tyre, ten spokes, a hub with an iron band
function wheel(T, cx, cy, r, b = 2.6) { T.ellipse(cx, cy, r, r, (x, y, u, v) => { const d = Math.hypot(u, v), li = u * 0.5 - v * 0.7; if (d > 1 - 1.3 / r) return at(Ir, 2.4 + (li > 0.3 ? 1 : -0.6)); if (d > 1 - 5 / r) return at(Wd, b + (li > 0.3 ? 0.8 : li < -0.3 ? -0.6 : 0)); return 0; });
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + 0.3; for (let s = 0; s < 2; s++) T.line(cx + Math.cos(a) * 4 + s, cy + Math.sin(a) * 4, cx + Math.cos(a) * (r - 4) + s, cy + Math.sin(a) * (r - 4), at(Wd, b + (s ? 0.6 : -0.6))); }
  T.ellipse(cx, cy, 5, 5, (x, y, u, v) => at(Wd, b + 0.4 + (u * 0.5 - v * 0.7 > 0.2 ? 0.8 : -0.4))); T.rect(cx - 5, cy - 1, 11, 2, at(Ir, 2.8)); T.px(cx, cy, at(Ir, 4)); }

// 24. carts in the dark
export function drayRow() { const H = 176, T = new Tx(H), FL = 172;
  // the dray: a flat bed on a stout axle, raves, two wheels, shafts forward resting on a prop, three casks roped on under a rope net
  const d0 = 26, bed = FL - 50; wheel(T, d0 + 112, FL - 24, 24); T.rect(d0 + 36, FL - 26, 100, 5, at(Ir, 2.4)); T.rect(d0 + 38, bed, 124, 8, at(Wd, 3)); T.rect(d0 + 38, bed, 124, 1, at(Wd, 4)); T.rect(d0 + 38, bed + 7, 124, 1, at(Wd, 1)); for (const x of [d0 + 44, d0 + 154]) T.rect(x, bed - 8, 3, 8, at(Wd, 3));
  T.poly([[d0 + 38, bed + 2], [d0 - 22, FL - 6], [d0 - 22, FL - 2], [d0 + 38, bed + 8]], at(Wd, 3.2)); T.rect(d0 - 24, FL - 22, 3, 22, at(Wd, 3)); T.rect(d0 - 28, FL - 22, 12, 3, at(Wd, 3.8)); wheel(T, d0 + 56, FL - 24, 24, 2.4);
  [[0, 0], [1, 0], [0.5, 1]].forEach(([cx, ry], i) => barrel(T, d0 + 50 + cx * 48 + ry * 0, bed - 36 - ry * 32, 46, 36, { axis: 'h', R: Wd, b: 2.2 + i * 0.3, seed: i + 2, hoops: [0.1, 0.26, 0.74, 0.9], bulge: 0.12, sw: 4 }));
  for (let i = 0; i < 4; i++) { T.line(d0 + 46 + i * 36, bed, d0 + 70 + i * 36, bed - 54, at(Rg, 2.2)); T.line(d0 + 47 + i * 36, bed, d0 + 71 + i * 36, bed - 54, at(Rg, 1.4)); }
  // the handcart: a tray, two small wheels, two handles, a pair of kegs standing
  const h0 = 232, hb = FL - 28; wheel(T, h0 + 40, FL - 16, 16, 2.6); T.rect(h0, hb, 84, 6, at(Wd, 3)); T.rect(h0, hb, 84, 1, at(Wd, 4)); T.line(h0 + 84, hb + 2, h0 + 120, hb - 30, at(Wd, 3.2)); T.line(h0 + 84, hb + 3, h0 + 120, hb - 29, at(Wd, 2.4)); T.line(h0, hb + 2, h0 - 28, FL - 4, at(Wd, 3)); T.rect(h0 - 32, FL - 6, 8, 3, at(Wd, 3.6)); for (let i = 0; i < 2; i++) barrel(T, h0 + 8 + i * 34, hb - 36, 30, 36, { R: Wd, b: 2.4 + i * 0.4, seed: 5 + i });
  // the sledge: two curved runners, cross-bearers, a lying tun with chocks and a rope
  const s0 = 380; for (const dy of [0, 8]) { for (let x = 0; x < 120; x++) { const up = x < 14 ? Math.round((14 - x) * 0.5) : 0; T.px(s0 + x, FL - 6 - up + dy * 0, at(Wd, 2 + (x % 8 === 0 ? -0.6 : 0))); T.px(s0 + x, FL - 5 - up, at(Wd, 3)); T.px(s0 + x, FL - 4 - up, at(Wd, 3.8)); T.px(s0 + x, FL - 3 - up, at(Ir, 2.4)); } break; }
  for (const x of [8, 96]) T.rect(s0 + x, FL - 18, 8, 12, at(Wd, 2.6)); T.rect(s0 + 2, FL - 22, 112, 5, at(Wd, 3.2)); barrel(T, s0 + 6, FL - 78, 104, 58, { axis: 'h', R: Wd, b: 2.2, seed: 12, hoops: [0.08, 0.22, 0.78, 0.92], bulge: 0.1, sw: 5 }); T.line(s0 - 2, FL - 8, s0 - 18, FL - 24, at(Rg, 2.4)); T.line(s0 - 18, FL - 24, s0 + 6, FL - 70, at(Rg, 2));
  rim(T, 1); return T; }

// 25. wicker-cased demijohns
export function demijohnRow() { const H = 160, T = new Tx(H), tiers = [52, 104, 156];
  const dj = (cx, yb, o = {}) => { const r = o.r || 12, h = o.h || 30, wb = Math.round(h * 0.6);
    // wicker case: a woven sphere (diagonal weave in two tones), the glass shoulder and neck above it, a cork, two arched handles
    const top = yb - wb; for (let j = 0; j < wb; j++) { const t = (j + 0.5) / wb, hw = Math.round(r * Math.sqrt(1 - Math.pow(1 - t * 1.0, 2) * (1 - 0.0)) * (t > 0.92 ? 0.85 : 1)); for (let i = -hw; i <= hw; i++) { const wv = ((i + j) >> 1) % 2 === 0 ? 0.5 : -0.4; T.px(cx + i, top + j, at(Wd, 2.6 + wv + (i > hw * 0.35 ? 0.8 : i < -hw * 0.5 ? -0.8 : 0) - (j > wb - 3 ? 0.8 : 0))); } }
    const gh = h - wb; for (let j = 0; j < gh; j++) { const t = j / gh, hw = t < 0.55 ? Math.max(3, Math.round(r * 0.78 * Math.sqrt(1 - Math.pow(1 - t / 0.55, 2) * 0.9))) : 3; for (let i = -hw; i <= hw; i++) T.px(cx + i, top - 1 - j, at(o.glass || Gn, 0.8 + (i > hw * 0.3 ? 1.2 : -0.2) - (t > 0.55 ? 0 : 0) - (j < 2 ? 0.4 : 0))); }
    T.rect(cx - 1, top - (h - wb) - 3, 4, 3, at(Wd, 4)); T.rect(cx - 3, top - (h - wb) + 2, 7, 1, at(Wd, 1.6)); for (const sx of [-1, 1]) { for (let j = 0; j < 10; j++) T.px(cx + sx * (r - 1 + Math.round(Math.sin(j / 9 * Math.PI) * 3)), top + 2 + j, at(Wd, 3.4)); } };
  tiers.forEach((ty, ti) => { T.rect(0, ty, W, 4, at(Wd, 3)); T.rect(0, ty, W, 1, at(Wd, 4)); for (let x = 0; x < W; x += 16) T.rect(x, ty + 1, 1, 3, at(Wd, 1.4)); T.rect(0, ty + 4, W, 2, at(Wd, 1.4)); let x = 10 + (ti * 9) % 14; while (x < W - 30) { const hv = hash(x, ti, 5); if (hv < 0.12) { x += 18; continue; } const big = hv > 0.6; dj(x + 14, ty, { r: big ? 14 : 11, h: big ? 36 : 28, glass: hv > 0.9 ? E.leaf : Gn }); x += big ? 34 : 28; } });
  for (let k = 0; k < 4; k++) { const px = 128 * k + 2; post(T, px - 4, 0, 160, 8, Wd, 2.6); }
  // straw spilling from the lowest shelf
  for (let i = 0; i < 60; i++) { const sx = Math.floor(hash(i, 2, 8) * W), sl = 3 + Math.floor(hash(i, 3, 8) * 5); T.line(sx, 158, sx + (i % 2 ? sl : -sl), 158 - (i % 3 === 0 ? 3 : 1), at(Gd, 1.2 + (i % 3) * 0.4)); }
  rim(T, 1); return T; }

// 26. lime straws under the vault
export function limeStalactites() { const H = 224, T = new Tx(H);
  for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) { const r = y >> 2, off = (r & 1) ? 8 : 0, q = (x + off) % 16, hd = q >= 10, lx = hd ? q - 10 : q, hv = hash((x + off >> 4) * 2 + (hd ? 1 : 0), r, 8); let t = 1.8 + (hv < 0.2 ? -0.8 : hv > 0.85 ? 0.8 : 0) - (y < 8 ? 0.4 : 0); if (y % 4 === 3 || lx === 0) t = 0.6; T.px(x, y, at(Hl, t)); }
  for (let x = 0; x < W; x++) { T.px(x, 22, at(Hl, 0.6)); T.px(x, 23, at(Dp, 1)); }
  // lime bloom along the joints, then straws: thin cones, banded (lit right), each ends in a bead
  const straw = (x, len, w0) => { for (let j = 0; j < len; j++) { const w = Math.max(1, Math.round(w0 * (1 - j / len))); for (let i = 0; i < w; i++) T.px(x + i, 24 + j, at(Mb, 3 + (i === w - 1 ? 1.4 : i === 0 ? -0.8 : 0.4) - (j > len - 4 ? 0.6 : 0) + ((j % 9 === 8) ? -0.8 : 0))); } T.px(x, 24 + len, at(Mi, 2)); T.px(x, 25 + len, at(Mi, 1)); };
  for (let g = 0; g < 18; g++) { const gx = Math.floor(hash(g, 1, 3) * W), n = 2 + Math.floor(hash(g, 2, 3) * 4); for (let i = 0; i < n; i++) { const L = 6 + Math.floor(Math.pow(hash(g * 9 + i, 4, 3), 1.4) * 36); straw(gx + i * 5 + Math.floor(hash(i, g, 7) * 3), L, 3); } }
  // curtains: broad ribbed sheets with a scalloped lower edge, faint rust bands running down them
  for (const [cx, w, len] of [[110, 26, 40], [300, 34, 52], [452, 22, 34]]) for (let i = 0; i < w; i++) { const L = Math.round(len * (0.45 + 0.55 * Math.sin((i + 0.5) / w * Math.PI)) - (i % 4 === 0 ? 4 : 0)); for (let j = 0; j < L; j++) { const rib = i % 4; T.px(cx + i, 24 + j, at(Mb, 3 + (rib === 3 ? 1.2 : rib === 0 ? -0.8 : 0.2) - (j > L - 5 ? 0.8 : 0)) ); } if (i % 7 === 3) for (let j = 4; j < L - 3; j++) T.px(cx + i, 24 + j, at(Bz, 1.6)); }
  // two grown columns: a stalactite met by its stalagmite, fat in the middle, fluted by drips, flowstone ridges and scalloped rims, lit on the right
  for (const [cx, w] of [[210, 24], [394, 20]]) { for (let y = 24; y < 224; y++) { const t = (y - 24) / 200, fat = Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.35 + 0.65, wv = Math.round(Math.sin(y / 19 + cx) * 1.5), neck = y > 104 && y < 128 ? Math.round(6 * Math.sin((y - 104) / 24 * Math.PI)) : 0, fl = Math.round(Math.pow(Math.max(0, 1 - (y - 24) / 30), 2) * 12 + Math.pow(Math.max(0, (y - 176) / 48), 2) * 20), ww = Math.round(w * fat) - neck + fl;
    for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww, fl2 = (i + Math.floor(y / 40) * 3) % 6; let tn = 2.6 + (u < 0.16 ? -1.2 : u > 0.8 ? 1.6 : u > 0.5 ? 0.7 : 0) + (fl2 === 0 ? -0.9 : fl2 === 3 ? 0.5 : 0) + (y % 23 > 20 ? 0.9 : 0) + (y % 23 === 20 ? -0.8 : 0) + ((i === 0 || i === ww - 1) ? -0.6 : 0); T.px(cx - (ww >> 1) + i + wv, y, at(Mb, tn)); } }
    for (let r = 0; r < 5; r++) { const y = 50 + r * 30; T.rect(cx - w / 2 - 1, y, w + 3, 1, at(Mb, 1.6)); } T.rect(cx - w - 6, 214, 2 * w + 12, 10, at(Mb, 2)); T.rect(cx - w - 6, 214, 2 * w + 12, 1, at(Mb, 4)); }
  rim(T, 1); return T; }

// 27. the fermenting vats
export function vatRow() { const H = 240, T = new Tx(H), FL = 228;
  flemish(T, 0, 0, W, H, Ea, 1.4, { seed: 91 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 90 ? -1 : 0)); winePour(T, 0, 40, W, 200, 1, { seed: 3, dens: 0.2 });
  const vats = [{ c: 80, w: 112, h: 84, rimW: 6 }, { c: 252, w: 92, h: 74, rimW: 6 }, { c: 420, w: 120, h: 92, rimW: 6 }];
  for (const [k, v] of vats.entries()) { const x0 = v.c - v.w / 2, y0 = FL - 8 - v.h, dev = 6; // a stone plinth, tapered staves in two tones, four iron hoops, a stout rim
    T.rect(x0 - 8, FL - 8, v.w + 16, 8, at(St, 2.8)); T.rect(x0 - 8, FL - 8, v.w + 16, 1, at(St, 4.4));
    for (let j = 0; j < v.h; j++) { const t = j / v.h, off = Math.round(dev * t); for (let i = 0; i < v.w - dev * 2 + off * 2 - 0; i++) { const xx = x0 + dev - off + i, sv = Math.floor(i / 6), u = (xx - x0) / v.w; let tn = 2.6 + (hash(sv, k, 3) < 0.35 ? -0.5 : 0.2) + (u > 0.78 ? 0.9 : u < 0.12 ? -0.9 : 0.2); if (i % 6 === 0) tn -= 1.2; T.px(xx, y0 + j, at(Wd, tn)); } }
    for (const f of [0.08, 0.34, 0.62, 0.9]) { const j = Math.round(v.h * f), off = Math.round(dev * f); for (let i = -2; i < v.w - dev * 2 + off * 2 + 2; i++) { T.px(x0 + dev - off + i, y0 + j, at(Ir, 3.4)); T.px(x0 + dev - off + i, y0 + j + 1, at(Ir, 2.4)); T.px(x0 + dev - off + i, y0 + j + 2, at(Ir, 1.4)); } }
    for (let i = -3; i < v.w - dev * 2 + 6; i++) { T.px(x0 + dev - 0 + i, y0 - 3, at(Wd, 4.2)); T.px(x0 + dev + i, y0 - 2, at(Wd, 3.4)); T.px(x0 + dev + i, y0 - 1, at(Wd, 2.4)); }
    // the must: a dome of dark foam standing over the rim, bubbles ringed in lighter wine, a few pierced by a lit crown
    const fw = v.w - dev * 2 + 4, fh = 14 + (k % 2) * 6; for (let j = 0; j < fh; j++) { const t = j / fh, hw = Math.round(fw / 2 * Math.sqrt(1 - Math.pow(1 - t * 1.0, 2) * 1.0 + 0.0)); for (let i = -hw; i <= hw; i++) T.px(x0 + dev - 2 + fw / 2 + i, y0 - 4 - fh + j + 1, at(CP, 1.1 + (i > hw * 0.3 ? 0.8 : i < -hw * 0.5 ? -0.5 : 0) + (j < 2 ? 0.8 : 0))); }
    for (let b = 0; b < 7; b++) { const bx = Math.round(x0 + dev + 8 + hash(b, k, 3) * (fw - 16)), by = Math.round(y0 - 6 - hash(b, k, 4) * (fh - 3)), br = 2 + Math.floor(hash(b, k, 5) * 3); T.ellipse(bx, by, br, br, (x, y, u, vv) => (Math.hypot(u, vv) > 0.68 ? at(CP, 2.4 + (u * 0.5 - vv * 0.7 > 0.1 ? 0.6 : -0.5)) : at(CP, 0.8))); }
    // overflow runs down the staves and stains the stone
    for (let q = 0; q < 3; q++) { const sx = Math.round(x0 + dev + 8 + hash(q, k, 8) * (v.w - 30)), L = 10 + Math.floor(hash(q, k, 9) * 40); for (let j = 0; j < L; j++) for (let i = 0; i < 2; i++) { const c = T.get(sx + i, y0 + j); if (c >>> 24) T.px(sx + i, y0 + j, at(CP, 0.8 + i * 0.5)); } }
    ladder(T, v.c + v.w / 2 - 22, y0 - 6, FL - 8, 12); }
  // plank bridge between the first two rims on short trestles, a punching pole across it
  T.rect(122, FL - 8 - 84 - 4, 118, 5, at(Wd, 3.4)); T.rect(122, FL - 8 - 84 - 4, 118, 1, at(Wd, 4.4)); T.line(40, FL - 8 - 84 - 30, 170, FL - 8 - 84 - 8, at(Wd, 3.6)); T.ellipse(40, FL - 8 - 84 - 30, 4, 2, (x, y) => at(Wd, 3));
  lantern(T, 168, 46, { len: 30, h: 10, w: 7 }); T.rect(165, 14, 7, 4, at(Ir, 2.6)); pool(T, 168, 64, 40, 50, 2, { up: 1 }); lantern(T, 340, 40, { len: 24, h: 10, w: 7 }); pool(T, 340, 58, 40, 50, 2, { up: 1 });
  beam(T, 0, 0, W, 12, Wd, 2.8); floorLine(T, FL, St, 2.4); darkFloor(T, FL, H); return T; }

// 28. two presses
export function pressRow() { const H = 240, T = new Tx(H), FL = 236;
  // A: the screw press. a stone sill, a slatted cage of staves bound with hoops, two uprights joined by a head-beam, the screw, its capstan bar
  const a = 120; T.rect(a - 70, FL - 12, 140, 12, at(St, 2.4)); T.rect(a - 70, FL - 12, 140, 1, at(St, 3.8)); T.rect(a - 56, FL - 26, 112, 14, at(Wd, 2.6)); T.rect(a - 56, FL - 26, 112, 1, at(Wd, 3.8));
  for (let i = 0; i < 28; i++) { const x = a - 36 + i * 2.6; T.rect(Math.round(x), FL - 84, 2, 58, at(Wd, 2.2 + (i % 3) * 0.4 + (i > 20 ? 0.4 : 0))); } for (const y of [FL - 82, FL - 56, FL - 30]) { T.rect(a - 38, y, 76, 3, at(Ir, 2.8)); T.rect(a - 38, y, 76, 1, at(Ir, 4)); }
  for (const x of [a - 56, a + 44]) post(T, x, 40, FL - 12, 14, Wd, 2.6); beam(T, a - 66, 26, 140, 16, Wd, 3.2); T.rect(a - 12, 42, 24, 6, at(Ir, 2.8));
  for (let j = 0; j < 130; j++) { const y = 48 + j; for (let i = 0; i < 14; i++) { const th = ((j + (i >> 1) * 2) % 8) < 4; T.px(a - 7 + i, y, at(Wd, 3.2 + (i > 9 ? 1 : i < 3 ? -1 : 0) + (th ? 0.6 : -0.6))); } } T.rect(a - 14, FL - 84 - 8, 28, 8, at(Wd, 3)); T.rect(a - 20, 100, 40, 4, at(Wd, 2));
  T.rect(a - 140, 78, 280, 5, at(Wd, 3.4)); T.rect(a - 140, 78, 280, 1, at(Wd, 4.4)); T.rect(a - 140, 82, 280, 1, at(Wd, 1)); for (const x of [a - 140, a + 136]) { T.rect(x, 74, 4, 13, at(Wd, 4)); } T.rect(a - 5, 74, 10, 13, at(Ir, 2.6));
  // B: the beam press. a tall notched upright holds the pivot end of a huge beam, a bed and cage under the middle, a stone on a rope at the free end, a windlass to raise it
  const b = 360; post(T, b - 120, 70, FL, 18, Wd, 2.6); T.rect(b - 126, FL - 8, 30, 8, at(St, 2.6)); T.rect(b - 126, 112, 8, 12, at(Ir, 2.8)); T.rect(b - 122, 70, 10, 50, at(Wd, 3.8));
  T.poly([[b - 110, 98], [b + 100, 108], [b + 100, 124], [b - 110, 114]], (x, y) => at(Wd, 3 + (y < 102 + (x - (b - 110)) * 0.04 ? 0.8 : 0) - (y > 118 + (x - (b - 110)) * 0.04 ? 0.8 : 0))); T.rect(b + 100, 106, 6, 22, at(Ir, 2.8));
  T.rect(b - 60, FL - 12, 90, 12, at(St, 2.4)); for (let i = 0; i < 22; i++) T.rect(b - 46 + i * 3, FL - 64, 2, 52, at(Wd, 2.2 + (i % 3) * 0.4)); for (const y of [FL - 60, FL - 34]) T.rect(b - 48, y, 68, 3, at(Ir, 2.8)); T.rect(b - 52, FL - 70, 76, 8, at(Wd, 3)); T.rect(b - 34, 116, 18, FL - 70 - 116, at(Wd, 2.8)); T.rect(b - 40, 114, 30, 6, at(Ir, 2.6));
  T.rect(b + 100, 124, 2, 10, at(Ir, 3)); for (let j = 0; j < 52; j++) { T.px(b + 101, 134 + j, at(Rg, 2.6)); T.px(b + 102, 134 + j, at(Rg, 1.8)); } for (let j = 0; j < 44; j++) for (let i = 0; i < 40; i++) { const e = i === 0 || i === 39 || j === 43 || j === 0; T.px(b + 82 + i, 186 + j - 0, at(St, e ? (i === 39 || j === 0 ? 4 : 1.6) : 2.8 + ((i + j) % 11 === 0 ? -0.5 : 0))); } T.rect(b + 96, 182, 12, 6, at(Ir, 3));
  rim(T, 1); return T; }

// 29. the drawer wall
export function spiceDrawers() { const H = 192, T = new Tx(H), FL = 186;
  plaster(T, 0, 0, W, H, Ea, 2.6, { seed: 3 }); T.map(0, 0, W, 60, (c) => lit(c, -1));
  for (let k = 0; k < 4; k++) { const x0 = 128 * k + 6, w = 116, top = 22, bot = FL - 38;
    // the cabinet: a carcase with a cornice and a bell finial, six rows of drawers, a plinth, cupboard doors at the foot
    T.rect(x0, top, w, bot - top, at(Wd, 2)); for (let y = top; y < bot; y++) { T.px(x0, y, at(Wd, 1)); T.px(x0 + w - 1, y, at(Wd, 3.8)); } for (let x = x0 - 3; x < x0 + w + 3; x++) { T.px(x, top - 4, at(Wd, 4.6)); T.px(x, top - 3, at(Wd, 3.8)); T.px(x, top - 2, at(Wd, 3)); T.px(x, top - 1, at(Wd, 1.6)); } bellBig(T, x0 + w / 2, top - 15, 11, Bz, 3.2);
    const cols = k % 2 ? 3 : 4, rows = 6, dw = Math.floor((w - 8) / cols), dh = Math.floor((bot - top - 8) / rows);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const dx = x0 + 4 + c * dw, dy = top + 4 + r * dh, hv = hash(c + k * 4, r, 3);
      T.rect(dx, dy, dw - 1, dh - 1, at(Wd, 2.6 + (hv < 0.3 ? -0.5 : hv > 0.8 ? 0.5 : 0))); T.rect(dx, dy, dw - 1, 1, at(Wd, 4)); T.rect(dx, dy + dh - 2, dw - 1, 1, at(Wd, 1.2)); T.rect(dx + dw - 2, dy + 1, 1, dh - 3, at(Wd, 3.4));
      // label frame (brass) with a card, and a ring pull
      T.rect(dx + 3, dy + 3, 9, 5, at(Bz, 3)); T.rect(dx + 4, dy + 4, 7, 3, at(Bn, 1.8)); T.px(dx + 5, dy + 5, at(Dp, 1)); T.px(dx + 7, dy + 5, at(Dp, 1)); T.px(dx + 9, dy + 5, at(Dp, 1)); hoopFace(T, dx + (dw >> 1) + 3, dy + (dh >> 1) + 1, 2, 1, Bz, 3.6); }
    for (let c = 0; c < 2; c++) { const cx = x0 + 4 + c * ((w - 8) >> 1), cw = ((w - 8) >> 1) - 1; T.rect(cx, bot + 2, cw, 30, at(Wd, 2.4 + c * 0.2)); T.rect(cx + 3, bot + 6, cw - 6, 22, at(Wd, 2.9)); T.rect(cx + 3, bot + 6, cw - 6, 1, at(Wd, 4)); T.rect(cx + 3, bot + 27, cw - 6, 1, at(Wd, 1.2)); T.rect(cx + (c ? 2 : cw - 6), bot + 14, 3, 8, at(Bz, 3.4)); }
    T.rect(x0 - 2, FL - 6, w + 4, 6, at(Wd, 3.2)); T.rect(x0 - 2, FL - 6, w + 4, 1, at(Wd, 4.4)); }
  // sugar loaves in blue paper on the cornice of two cabinets, a rolling ladder on a rail
  for (const x of [140, 270, 398]) { for (let j = 0; j < 22; j++) { const hw = Math.round(2 + j * 0.28); for (let i = -hw; i <= hw; i++) T.px(x + i, 4 + j, at(E.glass, 1.2 + (i > hw * 0.3 ? 0.8 : i < -hw * 0.5 ? -0.6 : 0) - (j > 19 ? 0.4 : 0))); } T.rect(x - 3, 8, 7, 1, at(Bn, 1.2)); }
  T.rect(0, 0, W, 4, at(Ir, 2.6)); T.rect(0, 0, W, 1, at(Ir, 3.8)); ladder(T, 120, 8, FL, 12); for (const x of [118, 130]) T.rect(x, 4, 4, 6, at(Ir, 3));
  lantern(T, 66, 12, { len: 8, h: 8, w: 6 }); pool(T, 66, 28, 30, 32, 2, { up: 1 }); floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 30. the ice store
export function iceStore() { const H = 224, T = new Tx(H), FL = 214, I = E.ice;
  // thick plank walls packed with sawdust, a lower row of iron-banded stanchions
  boards(T, 0, 0, W, H, Wd, 1.6, { pw: 12, seed: 7 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 70 ? -1 : 0)); for (const y of [40, 110]) { T.rect(0, y, W, 5, at(Wd, 2.6)); T.rect(0, y, W, 1, at(Wd, 3.8)); T.rect(0, y + 4, W, 1, at(Wd, 1)); }
  // stacks of ice: cut blocks (deep-sea blue, a pale top face and right edge, a milky seam through each) laid in sawdust, stepped like a stair
  const blocks = [[8, 7, 5], [190, 4, 4], [330, 8, 6], [470, 3, 2]]; blocks.forEach(([sx, cols, rows], si) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols - (si === 1 || si === 3 ? 0 : (r >> 1)) ; c++) { const bw = 30, bh = 20, x = sx + c * (bw + 1) + (r & 1 ? 8 : 0) + (si === 2 ? r * 0 : 0), y = FL - (r + 1) * (bh + 1); if (x + bw > W + 40) continue; const hv = hash(c, r, si + 5);
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { let t = 0.9 + (j < 3 ? 1.6 - j * 0.4 : 0) + (i > bw - 4 ? 1 : i < 2 ? -0.8 : 0) + (j > bh - 3 ? -0.8 : 0) + (hv < 0.3 && Math.abs(i - j * 1.2 - 10) < 2 ? 0.9 : 0) + (hv > 0.7 && Math.abs(i + j * 0.9 - 28) < 1.5 ? 0.9 : 0); if ((i === 0 || i === bw - 1) && (j === 0 || j === bh - 1)) continue; T.px(x + i, y + j, at(I, t)); }
      for (let i = 0; i < bw; i++) { if (hash(i, r + c, 4) < 0.55) T.px(x + i, y + bh, at(Gd, 1)); if (hash(i, r + c, 6) < 0.4) T.px(x + i, y + bh + 1, at(Rg, 2)); } } });
  // tools: ice tongs hung on a peg (two curved arms and a pivot), a long hooked pole, an ice saw
  const tg = 150; T.rect(tg - 1, 84, 3, 5, at(Ir, 3)); T.line(tg, 88, tg - 10, 120, at(Ir, 3)); T.line(tg, 88, tg + 10, 120, at(Ir, 3)); T.line(tg - 10, 120, tg - 3, 132, at(Ir, 3)); T.line(tg + 10, 120, tg + 3, 132, at(Ir, 3)); T.rect(tg - 2, 90, 5, 3, at(Ir, 2));
  T.line(300, FL - 4, 312, 60, at(Wd, 3.2)); T.line(301, FL - 4, 313, 60, at(Wd, 4)); T.rect(308, 56, 10, 3, at(Ir, 3.4)); T.rect(316, 56, 3, 8, at(Ir, 3.4));
  T.rect(176, 70, 100, 3, at(Ir, 3)); for (let x = 177; x < 275; x += 4) T.poly([[x, 73], [x + 2, 73], [x + 1, 77]], at(Ir, 2.6));
  // drip trays and the breath of the cold: dither only in the haze
  for (const x of [130, 440]) { T.rect(x, FL - 5, 36, 5, at(Ir, 2.4)); T.rect(x, FL - 5, 36, 1, at(Ir, 3.6)); T.rect(x + 2, FL - 4, 32, 1, at(I, 3)); for (let j = 0; j < 20; j++) T.px(x + 8 + (j % 3), FL - 24 + j, at(I, 3)); T.px(x + 9, FL - 6, at(I, 4)); }
  T.map(0, FL - 70, W, FL - 16, (c, x, y) => { const f = (y - (FL - 70)) / 54; return bayer(x, y) < f * 0.45 + (hash(x >> 3, y >> 2, 3) < 0.2 ? 0.1 : 0) ? lit(c, 1) : c; });
  lantern(T, 96, 50, { len: 30, h: 9, w: 7 }); pool(T, 96, 68, 36, 40, 2, { up: 1 }); floorLine(T, FL, Wd, 1.6); T.rect(0, FL + 4, W, H - FL - 4, at(Rg, 0.6)); return T; }

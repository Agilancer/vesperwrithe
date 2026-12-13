// The Undercroft's large background objects, part B. ROSTER
//   grape_mill      230x190  a crusher: a hopper over two fluted rollers geared to a crank and flywheel, on a trestle frame over a catching tub of must
//   bricked_arch    240x210  a round brick arch half walled up with rougher bricks, a dark gap at the head, rubble and fallen bricks, wine-stained
//   wellhead        190x170  a stone curb, two posts and a crossbeam, a windlass drum and crank, a rope to a bucket, an iron-banded lid
//   salting_trough  280x130  a long stone trough with a weighted press board over salted joints, hooks, a salt barrel, a scoop, hams on pegs above
//   smoke_oven      190x300  a tapering brick smoke stack with a fire door, an iron-banded flue, a slatted smoke hatch with sausages inside
//   cask_scaffold   340x210  a two-level oak rack with casks lying on rails, chocks, a ladder and a plank walk
//   lead_cistern    180x190  a lead-lined cistern box on stone corbels from a brick pier, inlet and overflow pipes, a tap, a trough, drips
//   carcass_beam    280x210  a heavy beam on two posts with three split carcasses on gambrels, a drip pan, a scalding tub and a bench
//   grain_scales    200x230  a gallows frame with a beam balance: two chained pans, a sack in one, iron weights in the other, a weight rack
//   cask_ramp       320x150  a loading dock with two skids, a barrel snubbed by a rope round a post, chocks, a second barrel at the foot
import { Lt, mk, Tx, W, E, hash, at, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Mi, pool, beam, post, brace, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, ham, sack, crock, candle, lantern, chalk, Gn, ladder, hoopFace, bellBig, jug, rope, band, wheelFace, slab, plank, bottle, Vg, Wt } from './_bgobj_kit.mjs';

export const grapeMill = () => mk(200, (T, cx) => { const FL = 194, x0 = cx - 115;
  for (const dx of [10, 190]) { post(T, x0 + dx, 90, FL, 14, Wd, 2.6); } for (const dx of [10, 190]) T.line(x0 + dx + 6, FL - 20, x0 + dx + (dx < 100 ? 30 : -30), 110, at(Wd, 3)); for (const [ax, bx2] of [[x0 + 24, x0 + 62], [x0 + 190, x0 + 152]]) { brace(T, ax, 84, bx2, 64, 5, Wd, 2.8); T.rect(bx2 - 2, 60, 5, 8, at(Ir, 3)); } plank(T, x0 + 4, 88, 210, 8, 3.4); plank(T, x0 + 4, FL - 30, 210, 6, 3);
  T.poly([[x0 + 54, 28], [x0 + 164, 28], [x0 + 130, 86], [x0 + 88, 86]], (x, y) => at(Wd, 2.6 + (x > x0 + 120 ? 0.8 : 0) + (y < 31 ? 1.2 : 0))); band(T, x0 + 70, 56, 78, 3); T.rect(x0 + 48, 24, 122, 5, at(Wd, 4));
  for (const dx of [-12, 12]) { T.ellipse(x0 + 109 + dx, 96, 12, 12, (x, y, u, v) => { const an = Math.atan2(v, u); return at(Ir, 2.6 + (u * 0.5 - v * 0.7 > 0.2 ? 1 : -0.4) + (((an * 5) % 1) > 0.5 ? 0.5 : 0)); }); } wheelFace(T, x0 + 109 + 40, 96, 22, { n: 6, fw: 5, hub: 5, b: 2.4 }); T.rect(x0 + 177, 40, 4, 56, at(Wd, 3)); T.rect(x0 + 168, 38, 18, 4, at(Wd, 3.8));
  T.rect(x0 + 109 - 60, 94, 50, 4, at(Ir, 3)); wheelFace(T, x0 + 50, 96, 9, { n: 6, fw: 3, hub: 3 }); for (let j = 0; j < 18; j++) T.rect(x0 + 108, 104 + j, 3, 1, at(CP, 1.4 + (j & 1))); T.rect(x0 + 72, FL - 30, 74, 3, at(CP, 1.4)); barrel(T, x0 + 80, FL - 28, 60, 28, { R: Wd, b: 2.6, seed: 5, hoops: [0.2, 0.8] }); });

export const brickedArch = () => mk(216, (T, cx) => { const FL = 210, hw = 64, ys = 110, x0 = cx - 120;
  flemish(T, x0, 20, x0 + 240, FL, Hl, 2.6, { seed: 12 }); T.map(x0, 20, x0 + 240, FL, (c, x, y) => (x < x0 + 6 ? lit(c, -1) : c));
  inside(T, segPred(cx, ys, hw, hw), cx - hw, ys - hw, cx + hw, FL, (x, y) => at(Dp, 0.4));
  inside(T, (x, y) => segPred(cx, ys, hw, hw)(x, y) && y > ys - 30, cx - hw, ys - 30, cx + hw, FL, (x, y) => { const hv = hash(x >> 3, y >> 2, 6); const r = (y >> 2) & 1; const q = (x + r * 4) % 8; let t = 3.4 + (hv < 0.25 ? -1 : hv > 0.75 ? 1 : 0) - (q === 0 || y % 4 === 3 ? 2 : 0) + (x > cx + 20 ? 0.6 : 0); return at(hv > 0.9 ? Ea : Hl, t); });
  brickArch(T, cx, ys, hw, hw, 14, Hl, 4, { seed: 9, layers: 3 }); for (let y = ys; y < FL; y++) { for (let k = 0; k < 14; k++) { T.px(cx - hw - 1 - k, y, at(Hl, 3.6 + (((y >> 2) + (k >> 3)) & 1 ? 0.5 : -0.5) - (k === 13 ? 1.5 : 0))); T.px(cx + hw + k, y, at(Hl, 4 + (((y >> 2) + (k >> 3)) & 1 ? -0.4 : 0.6) - (k === 13 ? 1.3 : 0))); } }
  T.rect(cx + 14, ys - 36, 3, 16, at(Ir, 3)); chainV(T, cx + 15, ys - 56, ys - 36, Ir, 3);
  for (let i = 0; i < 40; i++) { const sx = Math.floor(cx - hw - 20 + hash(i, 1, 2) * (2 * hw + 40)), sy = FL - 2 - Math.floor(hash(i, 2, 2) * Math.max(2, 22 - Math.abs(sx - cx) * 0.16)); T.rect(sx, sy - 4, 7 + (i % 3), 4, at(Hl, 2.6 + (i % 4) * 0.4)); T.rect(sx, sy - 4, 7, 1, at(Hl, 4)); }
  for (let q = 0; q < 6; q++) { const sx = cx - 50 + q * 18; for (let j = 0; j < 30 + (q % 3) * 14; j++) { const c = T.get(sx, ys + 10 + j); if (c >>> 24) T.px(sx, ys + 10 + j, at(CP, 0.6)); } } });

export const wellhead = () => mk(176, (T, cx) => { const FL = 170, x0 = cx - 95;
  slab(T, x0 + 20, FL - 42, 150, 42, St, 3, { course: 7, len: 26 }); T.rect(x0 + 14, FL - 48, 162, 8, at(St, 3.8)); T.rect(x0 + 14, FL - 48, 162, 1, at(St, 5)); for (let x = 0; x < 160; x += 27) T.rect(x0 + 14 + x, FL - 47, 1, 7, at(St, 1.8));
  for (const dx of [28, 150]) { post(T, x0 + dx, 24, FL - 48, 12, Wd, 2.8); brace(T, x0 + dx + 6, 70, x0 + dx + (dx < 90 ? 24 : -24), 36, 6, Wd, 2.8); } plank(T, x0 + 22, 22, 142, 10, 3.4);
  T.rect(x0 + 40, 52, 110, 18, at(Wd, 2.6)); for (let i = 0; i < 110; i += 6) T.rect(x0 + 40 + i, 52, 1, 18, at(Wd, 1.4)); T.rect(x0 + 40, 52, 110, 2, at(Wd, 3.8)); band(T, x0 + 40, 54, 4, 14); band(T, x0 + 146, 54, 4, 14);
  T.rect(x0 + 150, 58, 26, 4, at(Ir, 3)); T.rect(x0 + 172, 58, 4, 24, at(Ir, 3)); T.rect(x0 + 168, 80, 12, 5, at(Wd, 3.8));
  rope(T, x0 + 90, 70, x0 + 90, FL - 76, 2); T.poly([[x0 + 80, FL - 76], [x0 + 102, FL - 76], [x0 + 99, FL - 54], [x0 + 83, FL - 54]], (x, y) => at(Wd, 2.6 + (x > x0 + 95 ? 0.8 : 0) - (y > FL - 58 ? 0.6 : 0))); band(T, x0 + 80, FL - 72, 22, 3); band(T, x0 + 83, FL - 60, 16, 3); T.line(x0 + 80, FL - 76, x0 + 90, FL - 84, at(Ir, 3));
  T.poly([[x0 - 6, FL - 4], [x0 + 22, FL - 4], [x0 + 22, FL - 60], [x0 - 2, FL - 60]], (x, y) => at(Wd, 2.8 + ((x - x0) % 6 === 0 ? -1 : 0))); band(T, x0 - 4, FL - 48, 26, 4); band(T, x0 - 4, FL - 18, 26, 4); });

export const saltingTrough = () => mk(140, (T, cx) => { const FL = 134, x0 = cx - 140, ty = FL - 46;
  for (const dx of [14, 220]) slab(T, x0 + dx, ty + 14, 36, 32, St, 2.8, { course: 8, len: 18 }); slab(T, x0 + 4, ty, 272, 18, St, 3.2, { course: 9, len: 34 }); T.rect(x0 + 10, ty - 1, 260, 2, at(Mb, 3));
  plank(T, x0 + 20, ty - 12, 240, 6, 3.2); for (let i = 0; i < 10; i++) { T.ellipse(x0 + 34 + i * 24, ty - 5, 12, 6, (x, y, u, v) => (v > 0.1 ? 0 : at(Ea, 4 + (u > 0.2 ? 0.7 : -0.2)))); } for (const sx of [50, 140, 210]) slab(T, x0 + sx, ty - 30, 22, 18, St, 2.8, { course: 9, len: 11 });
  T.rect(x0 + 24, ty - 18, 4, 8, at(Mb, 4)); T.rect(x0 + 232, ty - 16, 3, 5, at(Mb, 4)); barrel(T, x0 + 284, FL - 36, 30, 36, { R: Wd, b: 2.4, seed: 4 }); T.rect(x0 + 286, FL - 38, 26, 3, at(Mb, 3.6));
  T.line(x0 + 266, FL - 6, x0 + 258, FL - 56, at(Wd, 3.2)); T.rect(x0 + 252, FL - 62, 14, 8, at(Wd, 3.8)); T.rect(x0 + 8, 0, 0, 0, 0);
  for (let i = 0; i < 4; i++) { T.rect(x0 + 30 + i * 60, 6, 2, 8, at(Ir, 3)); ham(T, x0 + 31 + i * 60, 12, 1, E.bark, 3.2); } T.rect(x0 + 20, 4, 250, 3, at(Wd, 3.2)); for (const dx of [14, 262]) { post(T, x0 + dx, 2, FL, 8, Wd, 2.6); } });

export const smokeOven = () => mk(306, (T, cx) => { const FL = 300;
  for (let y = 0; y < FL - 20; y++) { const t = y / (FL - 20), hw = Math.round(34 + 52 * Math.pow(t, 1.3)); for (let x = -hw; x < hw; x++) { const hv = hash(x >> 2, y >> 2, 6); T.px(cx + x, 6 + y, at(Hl, 2.6 + (hv < 0.2 ? -0.7 : hv > 0.85 ? 0.7 : 0) + (x > hw * 0.5 ? 0.9 : x < -hw * 0.6 ? -0.9 : 0) + ((y >> 2) % 2 && x % 8 === 0 ? -0.8 : 0) - (y % 4 === 3 ? 0.8 : 0))); } }
  for (const y of [40, 110, 180]) { const hw = Math.round(34 + 52 * Math.pow(y / (FL - 20), 1.3)); band(T, cx - hw - 2, 6 + y, hw * 2 + 4, 4, 3); }
  slab(T, cx - 100, FL - 20, 200, 20, St, 3, { course: 10, len: 30 }); T.rect(cx - 60, 6, 120, 0, 0); T.rect(cx - 12, 0, 24, 10, at(Hl, 3)); T.rect(cx - 16, 0, 32, 3, at(St, 4));
  const hx = cx - 28, hy = 120; T.rect(hx - 4, hy - 4, 64, 78, at(Wd, 3)); T.rect(hx, hy, 56, 70, at(Dp, 0.6)); for (let i = 0; i < 56; i += 6) T.rect(hx + i, hy, 3, 70, at(Wd, 2.4)); for (let i = 0; i < 4; i++) for (let j = 0; j < 12; j++) T.rect(hx + 8 + i * 12, hy + 10 + j, 4, 1, at(E.bark, 3 + (j % 3) * 0.3));
  const dx = cx - 28; T.rect(dx - 2, FL - 76, 60, 58, at(Ir, 2.6)); T.rect(dx, FL - 74, 56, 54, at(Dp, 0.4)); for (let j = 0; j < 22; j++) T.rect(dx + 6, FL - 44 + j, 44, 1, at(E.flame, 0.4 + (j > 12 ? 0.8 : 0) + (hash(j, 2, 3) < 0.3 ? 0.6 : 0))); flame(T, dx + 22, FL - 24, 9, 3); band(T, dx - 2, FL - 76, 60, 4); T.rect(dx + 46, FL - 50, 5, 10, at(Ir, 4)); pool(T, dx + 28, FL - 30, 56, 40, 3, { up: 1 }); });

export const caskScaffold = () => mk(216, (T, cx) => { const FL = 210, x0 = cx - 170;
  for (const dx of [0, 112, 224, 326]) post(T, x0 + dx, 40, FL, 14, Wd, 2.8); for (const y of [128, 52]) { plank(T, x0 - 6, y, 352, 10, 3.4); } for (const y of [138, 62]) for (let x = 0; x < 340; x += 40) T.rect(x0 + x, y, 6, 8, at(Wd, 2));
  const row = (y, sizes) => { let x = x0 + 14; sizes.forEach(([w, h], i) => { T.poly([[x + 4, y], [x + 18, y], [x + 14, y - 8], [x + 8, y - 8]], at(Wd, 2.4)); barrel(T, x, y - h, w, h, { axis: 'h', R: Wd, b: 2.2 + (i % 3) * 0.4, seed: x, hoops: [0.12, 0.3, 0.7, 0.88], bulge: 0.14 }); x += w + 6; }); };
  row(128, [[92, 54], [86, 50], [92, 54]]); row(52, [[70, 38], [76, 40], [68, 36], [70, 38]]); ladder(T, x0 + 330, 54, FL, 16); plank(T, x0 + 14, FL - 6, 300, 6, 3); for (const x of [0, 100, 200, 290]) T.rect(x0 + x + 14, FL - 18, 8, 12, at(Wd, 2.4)); });

export const leadCistern = () => mk(196, (T, cx) => { const FL = 190, x0 = cx - 90;
  slab(T, x0, 10, 70, FL - 10, Hl, 3, { course: 5, len: 14 }); T.map(x0, 10, x0 + 70, FL, (c, x) => (x > x0 + 62 ? lit(c, 1) : c));
  for (const dy of [58, 100]) { for (let j = 0; j < 14; j++) T.rect(x0 + 70, 10 + dy + j, 20 - j, 1, at(St, 3.6 - j * 0.1)); } T.rect(x0 + 70, 66, 22, 2, at(St, 5));
  for (let j = 0; j < 40; j++) for (let i = 0; i < 112; i++) T.px(x0 + 76 + i, 34 + j, at(Mi, 1.6 + (j < 2 ? 1.2 : 0) + (i > 100 ? 0.8 : i < 3 ? -0.6 : 0) + ((i + j) % 17 === 0 ? 0.4 : 0))); T.rect(x0 + 76, 34, 112, 40 - 40 + 2, at(Mi, 3)); for (let y = 36; y < 72; y += 12) { for (let i = 0; i < 112; i += 28) T.rect(x0 + 76 + i, y, 1, 12, at(Mi, 0.8)); }
  T.rect(x0 + 76, 72, 112, 2, at(Mi, 0.6)); T.rect(x0 + 76, 30, 100, 4, at(Mi, 2.6));
  for (let j = 0; j < 22; j++) T.rect(x0 + 100, 12 + j, 6, 1, at(Mi, 1.8 + (j & 1) * 0.4)); T.rect(x0 + 96, 12, 14, 4, at(Mi, 2.8));
  T.rect(x0 + 180, 52, 18, 5, at(Mi, 2.2)); T.rect(x0 + 194, 52, 5, 40, at(Mi, 2)); T.rect(x0 + 80, 74, 16, 20, at(Bz, 3)); T.rect(x0 + 82, 92, 12, 4, at(Bz, 4)); T.rect(x0 + 94, 82, 12, 4, at(Bz, 3.6)); for (let j = 0; j < 6; j++) T.px(x0 + 100, 90 + j * 3, at(E.mist, 1.6 + (j & 1)));
  for (const lx of [x0 + 150, x0 + 178]) slab(T, lx, 74, 14, FL - 74, St, 2.8, { course: 8, len: 14 });
  slab(T, x0 + 70, FL - 44, 100, 44, St, 3, { course: 7, len: 26 }); T.rect(x0 + 80, FL - 40, 80, 8, at(Wt, 2)); T.rect(x0 + 80, FL - 40, 80, 1, at(Wt, 3.4)); for (let j = 0; j < 6; j++) T.px(x0 + 98, 100 + j * 12 - 6 + 0, at(E.mist, 2)); });

export const carcassBeam = () => mk(216, (T, cx) => { const FL = 210, x0 = cx - 140;
  for (const dx of [0, 262]) post(T, x0 + dx, 20, FL, 16, Wd, 2.8); plank(T, x0 - 6, 14, 296, 18, 3.2); band(T, x0 - 2, 14, 4, 18); band(T, x0 + 282, 14, 4, 18); brace(T, x0 + 14, 70, x0 + 50, 32, 6, Wd, 2.8); brace(T, x0 + 262, 70, x0 + 232, 32, 6, Wd, 2.8);
  for (const [k, hx] of [[0, x0 + 70], [1, x0 + 140], [2, x0 + 210]]) { const L = 84 + k * 6; T.rect(hx - 1, 32, 3, 10, at(Ir, 3)); chainV(T, hx, 32, 46, Ir, 3); T.rect(hx - 15, 46, 31, 3, at(Ir, 3.4)); T.rect(hx - 15, 46, 31, 1, at(Ir, 4.6));
    for (const sd of [-1, 1]) { const ax = hx + sd * 10; T.rect(ax - 1, 49, 2, 6, at(Ir, 3)); for (let j = 0; j < L; j++) { const hw = Math.max(2, Math.round(7 - Math.abs(j - L * 0.35) * 0.05 * 7 / 3 - (j > L - 12 ? (j - (L - 12)) * 0.5 : 0))); for (let i = -hw; i <= hw; i++) { const spine = (sd < 0 ? i > hw - 3 : i < -hw + 2); let t = 1.2 + (sd > 0 ? 0 : 0) + (i > hw * 0.4 ? 0.7 : 0) - (j % 7 === 6 ? 0.9 : 0) + ((i + j) % 9 === 0 ? -0.4 : 0); T.px(ax + i, 55 + j, spine ? at(Bn, 1.2) : at(Lt, t + 1.2)); } } } }
  T.poly([[x0 + 50, FL - 8], [x0 + 230, FL - 8], [x0 + 222, FL], [x0 + 58, FL]], at(Ir, 2.4)); T.rect(x0 + 50, FL - 8, 180, 1, at(Ir, 3.8)); T.rect(x0 + 120, FL - 5, 40, 3, at(CP, 0.8));
  T.rect(x0 + 260, FL - 30, 24, 4, at(Wd, 3.6)); T.rect(x0 + 262, FL - 26, 4, 26, at(Wd, 2.4)); T.rect(x0 + 278, FL - 26, 4, 26, at(Wd, 2.8)); });

export const grainScales = () => mk(236, (T, cx) => { const FL = 230, px = cx - 10;
  slab(T, px - 60, FL - 14, 120, 14, St, 3, { course: 7, len: 24 }); for (const dx of [-44, 36]) post(T, px + dx, 22, FL - 14, 12, Wd, 2.8); plank(T, px - 54, 16, 116, 10, 3.4); T.rect(px - 4, 26, 8, 8, at(Ir, 3)); T.poly([[px - 4, 34], [px + 4, 34], [px, 42], [px - 0, 42]], at(Ir, 3.4));
  T.poly([[px - 78, 40], [px + 76, 40], [px + 74, 45], [px - 76, 45]], at(Ir, 3.2)); T.rect(px - 78, 40, 154, 1, at(Ir, 4.6)); T.rect(px - 3, 38, 6, 10, at(Ir, 2.8)); T.rect(px + 74, 44, 3, 6, at(Ir, 3.4)); T.rect(px - 78, 44, 3, 6, at(Ir, 3.4));
  for (const [ex, load] of [[-76, 'sack'], [75, 'wts']]) { const hx = px + ex; chainV(T, hx, 48, 112, Ir, 3); T.line(hx - 22, 148, hx, 112, at(Ir, 3)); T.line(hx + 22, 148, hx, 112, at(Ir, 3)); for (let x = -26; x <= 26; x++) { const dy = Math.round(Math.pow(x / 26, 2) * 8); T.px(hx + x, 144 - 0 + 8 - dy, at(Bz, 3.2 + (x > 8 ? 0.8 : -0.4))); T.px(hx + x, 145 + 8 - dy, at(Bz, 2.4)); T.px(hx + x, 146 + 8 - dy, at(Bz, 1.6)); } T.line(hx - 22, 148, hx - 26, 152, at(Ir, 3)); T.line(hx + 22, 148, hx + 26, 152, at(Ir, 3));
    if (load === 'sack') sack(T, hx, 152, 34, 44, { R: Rg, b: 1.8, seed: 3 }); else for (let i = 0; i < 3; i++) { const w = 14 - i * 2; T.rect(hx - w / 2, 152 - (i + 1) * 8, w, 8, at(Ir, 3 - (i % 2) * 0.4)); T.rect(hx - w / 2, 152 - (i + 1) * 8, w, 1, at(Ir, 4.4)); } }
  plank(T, px + 52, FL - 34, 40, 5, 3.4); for (let i = 0; i < 4; i++) { const w = 12 - i * 2; T.rect(px + 56 + i * 8, FL - 34 - 8 - (i % 2) * 2, w - 2, 8, at(Ir, 3 - (i % 2) * 0.5)); } T.rect(px + 54, FL - 29, 4, 15, at(Wd, 2.4)); T.rect(px + 88, FL - 29, 4, 15, at(Wd, 2.4)); });

export const caskRamp = () => mk(160, (T, cx) => { const FL = 154, x0 = cx - 160;
  slab(T, x0 + 200, FL - 84, 120, 84, Hl, 2.8, { course: 6, len: 20 }); plank(T, x0 + 196, FL - 90, 128, 8, 3.8); for (const dx of [208, 300]) T.rect(x0 + dx, FL - 62, 4, 0, 0);
  for (const off of [0, 14]) { T.poly([[x0 + 40, FL - 4 + off * 0], [x0 + 200, FL - 86], [x0 + 200, FL - 80], [x0 + 40, FL + 2]], (x, y) => at(Wd, 3.2 + (y < FL - 4 - (x - x0 - 40) * 0.52 ? 0.6 : -0.4))); break; }
  T.line(x0 + 40, FL + 2, x0 + 200, FL - 80, at(Wd, 1.6)); 
  const bx = x0 + 128, by = FL - 4 - Math.round((bx - x0 - 40) * 0.52); barrel(T, bx - 26, by - 40, 52, 40, { axis: 'h', R: Wd, b: 2.6, seed: 7, hoops: [0.1, 0.28, 0.72, 0.9] }); T.poly([[bx - 32, by + 2], [bx - 22, by + 2], [bx - 22, by - 8]], at(Wd, 4));
  T.rect(x0 + 204, FL - 100, 6, 10, at(Wd, 3.4)); T.rect(x0 + 203, FL - 102, 8, 3, at(Ir, 3)); for (let i = 0; i < 3; i++) { T.line(bx + 24, by - 24 + i, x0 + 204, FL - 98 + i, at(Rg, 2.4 + i * 0.4)); }
  T.poly([[x0 + 56, FL - 10], [x0 + 70, FL - 14], [x0 + 70, FL], [x0 + 56, FL]], at(Wd, 3.4)); barrel(T, x0 + 4, FL - 32, 38, 32, { R: Wd, b: 2.2, seed: 9 }); for (const dx of [212, 252, 292]) { T.rect(x0 + dx, FL - 80, 3, 18, at(Wd, 3)); } T.rect(x0 + 212, FL - 82, 83, 3, at(Wd, 3.6)); });

export const B = [
  { k: 'grape_mill', title: 'The grape crusher with its flywheel', paint: grapeMill },
  { k: 'bricked_arch', title: 'A round arch half walled up', paint: brickedArch },
  { k: 'wellhead', title: 'A cellar well with its windlass', paint: wellhead },
  { k: 'salting_trough', title: 'The salting trough and hung hams', paint: saltingTrough },
  { k: 'smoke_oven', title: 'The tapering smoke stack and its hatch', paint: smokeOven },
  { k: 'cask_scaffold', title: 'Two-level oak cask scaffold', paint: caskScaffold },
  { k: 'lead_cistern', title: 'A lead cistern on corbels with its trough', paint: leadCistern },
  { k: 'carcass_beam', title: 'Split carcasses on a butchering beam', paint: carcassBeam },
  { k: 'grain_scales', title: 'A gallows beam balance with sack and weights', paint: grainScales },
  { k: 'cask_ramp', title: 'A loading dock with skids and a snubbed barrel', paint: caskRamp },
];

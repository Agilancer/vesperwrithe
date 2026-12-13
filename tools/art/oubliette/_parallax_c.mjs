// Oubliette parallax, part C: more walls (culverts, grate shafts, brand hearths, shackles, treadwheels) and the first silhouettes (alpha above).
import { Tx, W, hash, at, cl, lit, Dp, St, Wd, Ir, Gr, Mi, Ea, Hl, Fl, Wt, Gl, Bn, Rs, Lt, Rg, Pl, Mo, glow, shaftOn, shade, sink, rim, edge, masonry, strata, moss, streak, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, lantern, torch, flameT, cage, ladder, water, skull, bone, archRing, pier, pn, damp } from './_parallax_kit.mjs';

export function culvertMouths() { const T = new Tx(216), FL = 192;
  masonry(T, 0, 0, W, FL, St, 1.4, { bh: 8, seed: 151, wmin: 14, wmax: 26 });
  for (const [cx, hw] of [[110, 50], [370, 44]]) { archRing(T, cx, 100, hw, 44, 9, { R: St, base: 2.3, n: 11, legs: 60, fill: (x, y) => at(Dp, 0.1) });
    for (let x = cx - hw; x < cx + hw; x += 6) for (let y = 56; y < FL - 32; y++) if (T.get(x, y) === at(Dp, 0.1)) { T.px(x, y, at(Ir, 2.2)); T.px(x + 1, y, at(Ir, 3)); }
    for (const yy of [90, 124]) for (let x = cx - hw; x < cx + hw; x++) if (T.get(x, yy) >>> 24 && T.get(x, yy) !== at(St, 2.3)) T.px(x, yy, at(Ir, 2.8));
    for (let i = 0; i < 9; i++) { const x = cx - hw + 4 + i * ((hw * 2 - 8) / 8); for (let y = 100; y < FL; y++) { const c = T.get(x, y); if (c >>> 24 && hash(i, y >> 3, 3) < 0.5) T.px(x + 2, y, at(Rs, 0.2)); } }
    for (let x = cx - hw - 6; x < cx + hw + 6; x++) for (let y = 150; y < FL; y++) { if (T.get(x, y) >>> 24 && hash(x >> 2, y >> 3, 7) < 0.15 + (y - 150) / 150) T.px(x, y, lit(T.get(x, y), -1)); } }
  for (let x = 0; x < W; x++) { for (let y = FL - 16; y < FL; y++) T.px(x, y, at(Dp, 0.2)); } water(T, FL - 12, 216, { seed: 3 });
  for (let k = 0; k < 6; k++) { const x = 20 + k * 90 + (k % 2) * 10; if (Math.abs(x - 110) < 70 || Math.abs(x - 370) < 64) continue; moss(T, x, 20 + (k * 13) % 30, 14, 10, 150 + k); streak(T, x + 4, 24, 70 + k * 6, k, {}); }
  const f = torch(T, 236, 60, { h: 12 }); glow(T, f[0], f[1], 40, 60, 3, { under: true }); sink(T, 0, 50, 2); return T; }

export function grateShafts() { const T = new Tx(240);
  masonry(T, 0, 0, W, 240, Dp, 2, { bh: 8, seed: 161, wmin: 14, wmax: 28 });
  for (let k = 0; k < 4; k++) { const x0 = 40 + k * 128 + (k % 2) * 10, top = 24 + (k * 9) % 20;
    T.rect(x0 - 3, top - 3, 30, 20, at(St, 2.8)); T.rect(x0, top, 24, 14, at(Mo, 0.2 + (k % 2) * 0.5)); T.rect(x0, top, 24, 14, at(Gl, 3.2)); for (let i = 0; i < 24; i += 4) T.rect(x0 + i, top, 2, 14, at(Ir, 1.4)); T.rect(x0, top + 6, 24, 2, at(Ir, 1.6));
    const dxs = 40 + (k % 2) * 20; shaftOn(T, [[x0 + 2, top + 14], [x0 + 22, top + 14], [x0 + 22 + dxs, 206], [x0 + 2 + dxs, 206]], 3, { fall: (x, y) => 1.25 - (y - top) / 190 });
    shaftOn(T, [[x0 + 6, top + 14], [x0 + 12, top + 14], [x0 + 12 + dxs, 206], [x0 + 6 + dxs, 206]], 2, { fall: (x, y) => 1.3 - (y - top) / 190 });
    glow(T, x0 + 12 + dxs, 206, 34, 10, 2, { cool: true }); moss(T, x0 + dxs, 206, 16, 6, k, { up: true }); }
  for (let x = 0; x < W; x++) { for (let y = 206; y < 240; y++) T.px(x, y, y === 206 ? at(St, 3.2) : at(St, 1.2 + (y % 8 === 7 ? -0.8 : 0))); }
  sink(T, 0, 50, 2); sink(T, 170, 240, 2, false); return T; }

export function brandHearths() { const T = new Tx(216), FL = 192;
  masonry(T, 0, 0, W, FL, Dp, 2, { bh: 8, seed: 171, wmin: 14, wmax: 26 });
  for (let k = 0; k < 3; k++) { const cx = 64 + k * 170, hw = 34 + (k % 2) * 6;
    T.poly([[cx - 12, 0], [cx + 12, 0], [cx + 12, 36], [cx + hw + 16, 82], [cx - hw - 16, 82], [cx - 12, 36]], (x, y) => at(St, 2.4 + (x > cx + 4 ? 0.8 : -0.2) - ((y % 8) === 7 ? 1.2 : 0)));
    T.rect(cx - hw - 18, 82, hw * 2 + 36, 6, at(St, 3.2)); T.rect(cx - hw - 18, 82, hw * 2 + 36, 1, at(St, 4.4)); T.rect(cx - hw, 88, hw * 2, 62, at(Dp, 0));
    for (let y = 90; y < 150; y++) for (let x = cx - hw + 2; x < cx + hw - 2; x++) { const d = Math.hypot((x - cx) / (hw * 0.9), (y - 150) / 40); if (d < 1) T.px(x, y, at(Fl, 2.3 - d * 2.6 + (hash(x >> 2, y >> 2, k) - 0.5) * 0.5)); }
    T.rect(cx - hw - 6, 150, hw * 2 + 12, 10, at(St, 2.8)); T.rect(cx - hw - 6, 150, hw * 2 + 12, 1, at(St, 4)); post(T, cx - hw - 8, 88, 150, 8, St, 2.4); post(T, cx + hw, 88, 150, 8, St, 2.4);
    for (let i = 0; i < 3; i++) { bar(T, cx - 20 + i * 18, 156, cx - 12 + i * 18, 116 - i * 4, 2, Ir, 2.6); T.rect(cx - 16 + i * 18, 112 - i * 4, 6, 4, at(Rs, 2)); }
    glow(T, cx, 130, hw + 40, 70, 3, { under: true }); }
  for (const x of [168, 340]) { T.rect(x - 22, 100, 44, 4, at(Wd, 2.4)); post(T, x - 20, 104, FL, 5, Wd, 1.8); post(T, x + 15, 104, FL, 5, Wd, 1.8); for (let i = 0; i < 6; i++) bar(T, x - 16 + i * 6, 100, x - 16 + i * 6, 130 + (i % 3) * 6, 2, Ir, 2 + (i % 2) * 0.6); }
  T.rect(0, FL, W, 24, at(St, 1)); for (let x = 0; x < W; x++) T.px(x, FL, at(St, 3)); sink(T, 0, 30, 2); sink(T, 170, 216, 2, false); return T; }

export function shackleWall() { const T = new Tx(208), FL = 192;
  masonry(T, 0, 0, W, FL, Dp, 2.4, { bh: 8, seed: 181, wmin: 16, wmax: 30 });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 16; k++) { const x = 8 + k * 32 + ((k * 5) % 7), y = 56 + r * 56 + ((k * 3) % 4); hoop(T, x, y, 4, 2, Ir, 2.6); T.rect(x - 2, y - 9, 4, 5, at(Ir, 2.4)); T.rect(x - 1, y - 5, 2, 2, at(Ir, 3)); if (k % 3 === 0) swag(T, x + 4, y + 4, x + 28, y + 6, 8 + (k % 2) * 4, { b: 2.2 }); else if (k % 3 === 1) { chain(T, x, y + 4, y + 24 + (k % 4) * 6, { b: 2.2 }); T.rect(x - 4, y + 24 + (k % 4) * 6, 9, 3, at(Ir, 2.6)); hoop(T, x, y + 33 + (k % 4) * 6, 4, 2, Ir, 2.6); } }
  for (const x of [120, 400]) { const f = torch(T, x, 40, { h: 12 }); glow(T, f[0], f[1], 54, 70, 3, { under: true }); }
  for (let x = 0; x < W; x++) { for (let y = FL; y < 208; y++) T.px(x, y, y === FL ? at(St, 3) : at(St, 1.2)); }
  for (let k = 0; k < 5; k++) streak(T, 30 + k * 100, 14, 90, k, {}); sink(T, 0, 40, 2); sink(T, 160, 208, 2, false); return T; }

export function treadwheels() { const T = new Tx(240), FL = 224;
  masonry(T, 0, 0, W, FL, Dp, 1.8, { bh: 8, seed: 191, wmin: 14, wmax: 26 });
  for (const [cx, r] of [[110, 78], [366, 72]]) { const cy = 134;
    pier(T, cx - r - 24, 40, FL, 20, St, 2.2); pier(T, cx + r + 4, 40, FL, 20, St, 2.2); T.rect(cx - r - 24, 36, r * 2 + 48, 8, at(St, 3)); T.rect(cx - r - 24, 36, r * 2 + 48, 1, at(St, 4.2));
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = ((x - cx) * 0.6 - (y - cy) * 0.75) / (d || 1); T.px(x, y, d > r - 6 ? at(Wd, 2 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0)) : at(Dp, 0.3)); }
    for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + 0.2; bar(T, cx, cy, cx + Math.cos(an) * (r - 5), cy + Math.sin(an) * (r - 5), 4, Wd, 2, { grain: 1 }); }
    for (let a = 0; a < 20; a++) { const an = a * Math.PI * 2 / 20, x = cx + Math.cos(an) * (r - 1), y = cy + Math.sin(an) * (r - 1), nx = Math.cos(an), ny = Math.sin(an); bar(T, x, y, x + nx * 5 - ny * 8, y + ny * 5 + nx * 8, 3, Wd, 2.6); }
    for (let y = cy - 5; y < cy + 5; y++) for (let x = cx - 5; x < cx + 5; x++) if (Math.hypot(x - cx + 0.5, y - cy + 0.5) < 5.2) T.px(x, y, at(Ir, 3 + (x > cx ? 1 : 0))); T.rect(cx - 2, 20, 4, 18, at(Ir, 2)); }
  const f = lantern(T, 238, 90, { len: 40 }); glow(T, f[0], f[1], 50, 70, 3, { under: true }); sink(T, 0, 40, 2); for (let x = 0; x < W; x++) { T.px(x, FL, at(St, 3)); for (let y = FL + 1; y < 240; y++) T.px(x, y, at(St, 1)); } return T; }

// ---- silhouettes (alpha above): they stand on the floor line
const ground = (T, y0, R, b, seed, amp = 4) => { for (let x = 0; x < W; x++) { const y = y0 + Math.round(pn(x, 14, seed) * amp); for (let j = y; j < T.h; j++) T.px(x, j, at(R, j === y ? b + 1.2 : b - (j - y > 8 ? 0.6 : 0))); } };
export function gibbetRow() { const T = new Tx(232);
  ground(T, 206, St, 1.2, 3, 5);
  for (let k = 0; k < 4; k++) { const px_ = 40 + k * 128 + (k % 2) * 14, ph = 150 + (k % 3) * 20, top = 210 - ph, dir = k % 2 ? -1 : 1;
    post(T, px_, top, 212, 9, Wd, 1.6); beam(T, px_ - (dir < 0 ? 52 : 0), top - 4, px_ + 9 + (dir > 0 ? 52 : 0), 7, Wd, 1.8); bar(T, px_ + 4, top + 34, px_ + 4 + dir * 30, top + 6, 3, Wd, 1.6); T.rect(px_ - 4, 206, 17, 8, at(St, 1.6));
    const cx = px_ + 4 + dir * 46, cy = top + 14 + (k % 2) * 8; chain(T, cx, top + 3, cy, { b: 1.8 }); cage(T, cx, cy, 24 + (k % 2) * 6, 50 + (k % 3) * 4, { skull: k !== 1 }); if (k === 2) { chainF(T, px_ + 3, top + 30, top + 56, Ir, 1.6); } }
  edge(T); rim(T, 1); return T; }

export function wheelPoles() { const T = new Tx(232);
  ground(T, 204, Ea, 1.2, 5, 6);
  for (let k = 0; k < 5; k++) { const cx = 40 + k * 102 + (k % 3) * 7, ph = 132 + (k * 17) % 36, top = 206 - ph; post(T, cx - 2, top + 10, 210, 5, Wd, 1.5); T.rect(cx - 5, 206, 11, 6, at(St, 1.4));
    const r = 28 + (k % 2) * 5; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r || d < r - 3) continue; T.px(cx + x, top + y, at(Wd, 1.6 + (((x * 0.6 - y * 0.75) / d) > 0.35 ? 1.2 : 0))); } if (k % 2 === 0) hoop(T, cx, top + 0, r, 3, Wd, 1.7);
    for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + k; bar(T, cx, top, cx + Math.cos(an) * (r - 2), top + Math.sin(an) * (r - 2), 2, Wd, 1.7); } T.rect(cx - 2, top - 2, 5, 5, at(Ir, 2.6));
    if (k % 3 === 1) { chainF(T, cx + r - 2, top + 2, top + 22, Rg, 1.4); } }
  for (const [x, y] of [[84, 34], [250, 58], [420, 20]]) { T.rect(x, y, 6, 2, at(Dp, 0)); T.rect(x + 2, y - 2, 3, 2, at(Dp, 0)); T.rect(x - 2, y + 1, 3, 1, at(Dp, 0)); T.rect(x + 6, y, 3, 1, at(Dp, 0.4)); }
  edge(T); rim(T, 1); return T; }

export function rubbleRidge() { const T = new Tx(200);
  for (let x = 0; x < W; x++) { const y = 120 + Math.round(pn(x, 9, 7) * 40 + pn(x, 21, 3) * 12); for (let j = y; j < 200; j++) T.px(x, j, at(St, 0.8 + (j === y ? 1.8 : j < y + 4 ? 0.6 : 0) + (hash(x >> 3, j >> 3, 2) < 0.25 ? 0.7 : 0) - (j > 170 ? 0.6 : 0))); }
  for (let k = 0; k < 5; k++) { const x = 30 + k * 100 + (k % 2) * 20, h = 50 + (k * 23) % 50; masonry(T, x, 190 - h, x + 22 + (k % 3) * 6, 200, St, 1.4, { bh: 8, seed: k + 2, wmin: 8, wmax: 12 }); T.poly([[x - 2, 190 - h + 2], [x + 28, 190 - h - 8], [x + 28, 190 - h + 2]], at(Dp, 0)); }
  for (let k = 0; k < 5; k++) { const x = 70 + k * 96, y = 110 + (k * 13) % 30; bar(T, x, y, x + 50, y - 22 - k * 2, 5, Wd, 1.5, { grain: 1 }); bar(T, x + 14, y - 6, x + 40, y + 20, 4, Wd, 1.4); }
  for (let x = 0; x < W; x++) for (let y = 200; y < 200; y++) {}
  edge(T); rim(T, 1); T.rect(0, 199, W, 1, at(St, 1)); return T; }

export function catwalkTrestles() { const T = new Tx(232);
  for (let x = 0; x < W; x++) for (let y = 222; y < 232; y++) T.px(x, y, at(St, y === 222 ? 2.4 : 1));
  for (const [y, ps] of [[104, 56], [160, 64]]) { T.rect(0, y, W, 4, at(Ir, 2.4)); T.rect(0, y, W, 1, at(Ir, 3.8)); for (let x = 0; x < W; x += 4) T.rect(x, y + 4, 2, 2, at(Ir, 1.6)); for (let x = 0; x < W; x += ps) { post(T, x + 4, y - 40, y, 3, Ir, 2.4); } T.rect(0, y - 40, W, 2, at(Ir, 3)); T.rect(0, y - 20, W, 1, at(Ir, 2)); for (let x = 0; x < W; x += ps) for (let i = 1; i < 6; i++) T.rect(x + i * (ps / 6), y - 38, 1, 38, at(Ir, 1.8)); }
  for (let k = 0; k < 4; k++) { const x = 40 + k * 128; post(T, x, 108, 224, 7, Wd, 1.6); post(T, x + 40, 108, 224, 7, Wd, 1.6); bar(T, x + 3, 214, x + 43, 150, 3, Wd, 1.6); bar(T, x + 43, 214, x + 3, 150, 3, Wd, 1.5); T.rect(x - 2, 164, 52, 5, at(Wd, 2)); }
  for (const x of [128, 384]) ladder(T, x, 106, 224, 12, Ir, 1.8);
  const f = lantern(T, 300, 92, { len: 0 }); T.rect(299, 62, 2, 30, at(Ir, 2)); edge(T); rim(T, 1); return T; }

export function wellWindlass() { const T = new Tx(232);
  for (let x = 0; x < W; x++) for (let y = 214; y < 232; y++) T.px(x, y, at(St, y === 214 ? 2.4 : 1));
  for (let k = 0; k < 4; k++) { const cx = 60 + k * 128, w = 40 + (k % 2) * 8;
    for (let y = 190; y < 214; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) { const u = (x - cx + w / 2) / w; T.px(x, y, at(St, 2 + (u < 0.2 ? -1 : u > 0.8 ? 1 : 0) + ((y - 190) % 8 === 7 ? -1.2 : 0) + (y === 190 ? 1.5 : 0))); }
    post(T, cx - w / 2 + 2, 120, 190, 5, Wd, 1.7); post(T, cx + w / 2 - 7, 120, 190, 5, Wd, 1.7); bar(T, cx - w / 2 + 3, 160, cx - 2, 122, 3, Wd, 1.5); bar(T, cx + w / 2 - 4, 160, cx + 2, 122, 3, Wd, 1.5);
    beam(T, cx - w / 2 - 4, 118, cx + w / 2 + 4, 5, Wd, 1.9); if (k !== 2) { T.rect(cx - w / 2, 140, w, 12, at(Wd, 2)); T.rect(cx - w / 2, 140, w, 1, at(Wd, 3)); bar(T, cx + w / 2, 146, cx + w / 2 + 14, 158, 2, Wd, 2); T.rect(cx + w / 2 + 12, 158, 6, 3, at(Ir, 2.6)); chainF(T, cx, 152, 188, Rg, 1.4); T.rect(cx - 5, 184, 10, 9, at(Wd, 1.8)); T.rect(cx - 5, 184, 10, 1, at(Ir, 2.8)); } else { chain(T, cx, 120, 150, { b: 2 }); for (let i = 0; i < 4; i++) T.rect(cx - 12 + i * 7, 150, 2, 36, at(Ir, 1.8)); T.rect(cx - 14, 148, 28, 3, at(Ir, 2.6)); } }
  edge(T); rim(T, 1); return T; }

export const C = [
  { k: 'culvert_mouths', title: 'Great culvert mouths with gratings', paint: culvertMouths },
  { k: 'grate_shafts', title: 'Grate-light shafts down a dark wall', paint: grateShafts },
  { k: 'brand_hearths', title: 'Questioners hearths with irons heating', paint: brandHearths },
  { k: 'shackle_wall', title: 'Ring bolts, swagged chains and wrist irons', paint: shackleWall },
  { k: 'treadwheels', title: 'Prison treadwheels in their bays', paint: treadwheels },
  { k: 'gibbet_row', title: 'Row of gibbets with cages', paint: gibbetRow },
  { k: 'wheel_poles', title: 'Execution wheels on poles', paint: wheelPoles },
  { k: 'rubble_ridge', title: 'Ruined walls and rubble ridge', paint: rubbleRidge },
  { k: 'catwalk_trestles', title: 'Iron catwalks on timber trestles', paint: catwalkTrestles },
  { k: 'well_windlass', title: 'Row of wellheads and windlass frames', paint: wellWindlass },
];

// The Undercroft's large background objects, part C. ROSTER
//   sluice_gate     200x220  a stone culvert arch with an iron sluice plate half raised on a rack, a handwheel and pinion on a stone head, water below
//   candle_beam     240x130  a straight oak bar hung on two chains from a ceiling timber, six iron candle spikes with tallow, a drip plate
//   lamp_niche      130x190  a brick niche arch with a shelf: oil lamp, painted bell on the plaster, dried grapes on a nail, candle stubs
//   tasting_board   320x120  a trestle table with a runner, tankards, a cut cheese, a decanter, bread and a candle; two benches
//   treadwheel      230x230  a great wooden treadwheel on an axle in two A-frame posts, the rim of treads, spokes, a rope drum and rope
//   cellar_gate     170x150  an iron-bar gate in a round stone arch: spear heads, cross rails, a lock box, pintle hinges on one pier
//   hatch_stair     170x200  a steep plank stair up to a trapdoor in a plank ceiling, flap propped on a stay, a hand rope
//   ice_door        160x170  a thick insulated door: planks in two leaves, iron strap hinges, a lever latch, icicles on the lintel, frosted sill
//   steam_box       280x180  a cooper's steaming chest on a brick firebox: a hinged lid, staves inside, a chimney pipe, a windlass and a half-bent cask
//   platform_scale  240x150  a weighing platform for casks, linkage to a tall beam with a sliding poise and a hung weight tray, a cask on the platform
import { mk, Tx, W, E, hash, at, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Mi, pool, beam, post, brace, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, sack, crock, candle, lantern, chalk, Gn, ladder, hoopFace, bellBig, jug, grapes, rope, band, wheelFace, slab, plank, bottle, Vg, Wt, mirrorWater } from './_bgobj_kit.mjs';

export const sluiceGate = () => mk(226, (T, cx) => { const FL = 220, x0 = cx - 100;
  slab(T, x0, 30, 200, FL - 30 - 36, St, 3, { course: 8, len: 26 }); const hw = 50, ys = 130; inside(T, segPred(cx, ys, hw, hw), cx - hw, ys - hw, cx + hw, FL - 36, () => at(Dp, 0.3)); brickArch(T, cx, ys, hw, hw, 10, St, 4, { seed: 4, layers: 2 });
  for (const sx of [-1, 1]) for (let y = ys; y < FL - 36; y++) for (let k = 0; k < 10; k++) T.px(cx + sx * (hw + k) - (sx < 0 ? 1 : 0), y, at(St, 3.4 + (((y >> 3) + (k >> 3)) & 1 ? 0.6 : -0.4) + (sx > 0 ? 0.4 : -0.4)));
  const gy = 112; T.rect(cx - hw + 2, gy, 2 * hw - 4, ys + 30 - gy + 30, at(Ir, 2.4)); for (let i = 0; i < 2 * hw - 4; i += 10) T.rect(cx - hw + 2 + i, gy, 1, 60, at(Ir, 3.2)); for (let y = gy + 8; y < gy + 58; y += 16) T.rect(cx - hw + 2, y, 2 * hw - 4, 2, at(Ir, 3.8));
  T.rect(cx - 5, 40, 10, gy - 40, at(Ir, 3)); for (let y = 44; y < gy; y += 4) T.rect(cx + 5, y, 3, 2, at(Ir, 4)); slab(T, cx - 24, 18, 48, 22, St, 3.4, { course: 8, len: 24 }); wheelFace(T, cx - 40, 30, 14, { n: 6, fw: 4, hub: 4, b: 2.6 }); T.rect(cx - 30, 28, 8, 4, at(Ir, 3.2));
  for (let y = FL - 36; y < FL; y++) for (let x = x0; x < x0 + 200; x++) { const w = y - (FL - 36); T.px(x, y, at(Wt, 1.2 + (w % 6 === 2 && hash(x >> 2, y, 3) < 0.3 ? 1.2 : 0) + (w < 2 ? 1.4 : 0))); } for (let j = 0; j < 30; j++) T.px(cx - 20 + (j % 3), gy + 62 + j, at(E.mist, 1.4 + (j & 1))); });

export const candleBeam = () => mk(140, (T, cx) => { const x0 = cx - 120;
  plank(T, x0 - 6, 0, 252, 14, 3.2); for (const dx of [30, 210]) { T.rect(x0 + dx - 2, 14, 5, 6, at(Ir, 3.4)); chainV(T, x0 + dx, 20, 110, Ir, 3); } T.line(x0 + 30, 20, cx, 14, at(Ir, 2)); 
  plank(T, x0 + 10, 110, 220, 9, 3.4); T.rect(x0 + 6, 108, 6, 13, at(Ir, 3.2)); T.rect(x0 + 228, 108, 6, 13, at(Ir, 3.2));
  for (let i = 0; i < 6; i++) { const x = x0 + 26 + i * 38; T.rect(x - 4, 106, 9, 4, at(Ir, 3.2)); T.rect(x, 100, 1, 6, at(Ir, 3)); T.rect(x - 2, 86, 5, 14, at(Wxx2, 1.6 + (i % 3) * 0.2)); T.rect(x + 1, 86, 2, 14, at(Wxx2, 2.4)); for (let j = 0; j < 8; j += 2) T.px(x - 2, 100 + j % 3, at(Wxx2, 1)); T.px(x, 84, at(Ir, 1)); if (i !== 3) { flame(T, x, 84, 7, 1); pool(T, x, 78, 22, 26, 2, { up: 1 }); } }
  T.rect(x0 + 16, 120, 208, 3, at(Ir, 2.4)); for (const x of [x0 + 60, x0 + 140]) { for (let j = 0; j < 6; j++) T.px(x, 78 + j * 3, at(Bn, 1.6)); T.px(x, 96, at(Bn, 2.4)); } });
const Wxx2 = E.wax;

export const lampNiche = () => mk(196, (T, cx) => { const FL = 190, hw = 46, ys = 80, x0 = cx - 64;
  slab(T, x0, 20, 128, FL - 20, Hl, 3, { course: 5, len: 14 }); inside(T, segPred(cx, ys, hw, hw), cx - hw, ys - hw, cx + hw, FL - 20, (x, y) => at(Ea, 2.6 + (x > cx + 24 ? 0.5 : x < cx - 24 ? -0.5 : 0) - (y > FL - 40 ? 0.4 : 0))); brickArch(T, cx, ys, hw, hw, 10, Hl, 4.2, { seed: 2, layers: 2 });
  for (const sx of [-1, 1]) for (let y = ys; y < FL - 20; y++) for (let k = 0; k < 10; k++) T.px(cx + sx * (hw + k) - (sx < 0 ? 1 : 0), y, at(Hl, 3.6 + (((y >> 2) + (k >> 3)) & 1 ? 0.5 : -0.5) + (sx > 0 ? 0.4 : 0)));
  plank(T, cx - hw, ys + 28, 2 * hw, 6, 3.6); plank(T, cx - hw - 4, FL - 22, 2 * hw + 8, 8, 3.4); bellBig(T, cx + 4, ys - 30, 22, Bz, 2.4);
  T.rect(cx - 26, ys + 14, 14, 14, at(Ea, 4)); T.rect(cx - 24, ys + 10, 10, 4, at(Ea, 4.8)); T.rect(cx - 20, ys + 6, 3, 4, at(Ir, 3)); flame(T, cx - 18, ys + 6, 6, 1); pool(T, cx - 18, ys + 16, 40, 40, 3, { up: 1 });
  for (let i = 0; i < 3; i++) candle(T, cx + 8 + i * 9, ys + 28, 5 - i, 3); T.rect(cx + 28, ys - 8, 2, 6, at(Ir, 3)); grapes(T, cx + 29, ys - 4, 4, 2, E.glassV, 1.2); jug(T, cx - 26, FL - 22, 16, 22, Ea, 2.6); crock(T, cx + 20, FL - 22, 18, 16, Ea, 2.4); });

export const tastingBoard = () => mk(150, (T, cx) => { const FL = 124, x0 = cx - 160, ty = FL - 40;
  plank(T, x0 + 10, ty - 76, 300, 5, 3.4); for (const dx of [14, 296]) T.rect(x0 + dx, ty - 84, 4, 84 + 40, at(Wd, 2.6)); for (let i = 0; i < 6; i++) { T.rect(x0 + 40 + i * 44, ty - 71, 2, 6, at(Ir, 3)); for (let j = 0; j < 9; j++) for (let q = -3; q <= 3; q++) T.px(x0 + 41 + i * 44 + q, ty - 66 + j, at(Mi, 1.6 + (q > 1 ? 1 : q < -2 ? -0.8 : 0))); } for (const sx of [100, 200]) { T.rect(x0 + sx - 1, ty - 52, 34, 18, at(Wd, 2)); T.rect(x0 + sx, ty - 51, 32, 16, at(Dp, 1)); chalk(T, x0 + sx + 4, ty - 46, 5, at(Bn, 1.6)); }
  plank(T, x0, ty, 320, 7, 3.6); for (const x of [14, 140, 280]) { T.poly([[x0 + x, ty + 7], [x0 + x + 8, ty + 7], [x0 + x + 20, FL], [x0 + x + 12, FL]], at(Wd, 2.6)); T.poly([[x0 + x + 40, ty + 7], [x0 + x + 32, ty + 7], [x0 + x + 20, FL], [x0 + x + 28, FL]], at(Wd, 3)); } 
  T.rect(x0 + 6, ty - 2, 308, 2, at(CP, 1.6)); T.rect(x0 + 6, ty - 2, 308, 1, at(CP, 2.4));
  for (let i = 0; i < 4; i++) { const x = x0 + 24 + i * 22; for (let j = 0; j < 10; j++) for (let q = -4; q <= 4; q++) T.px(x + q, ty - 12 + j, at(Mi, 1.8 + (q > 1 ? 1 : q < -2 ? -0.8 : 0))); T.rect(x - 7, ty - 10, 2, 6, at(Mi, 1.4)); }
  jug(T, x0 + 130, ty - 2, 14, 24, E.glass, 1.4); T.ellipse(x0 + 168, ty - 8, 16, 7, (x, y, u, v) => (v > 0.2 ? 0 : at(Gd, 1.2 + (u > 0.2 ? 0.7 : 0)))); T.rect(x0 + 184, ty - 8, 8, 6, at(Gd, 2));
  for (let i = 0; i < 3; i++) T.ellipse(x0 + 214 + i * 12, ty - 5, 6, 4, (x, y, u, v) => (v > 0.3 ? 0 : at(Gd, 2.2 + (u > 0.2 ? 0.8 : 0)))); candle(T, x0 + 270, ty - 2, 8, 4); pool(T, x0 + 270, ty - 14, 30, 30, 2, { up: 1 }); T.rect(x0 + 288, ty - 10, 14, 8, at(Bn, 1.8));
  for (const bx of [22, 214]) { plank(T, x0 + bx, FL - 20, 84, 5, 3.2); for (const d of [6, 70]) T.rect(x0 + bx + d, FL - 15, 5, 15, at(Wd, 2.4)); } });

export const treadwheel = () => mk(240, (T, cx) => { const r = 100, cy = 118, FL = 232;
  for (const sx of [-1, 1]) { T.poly([[cx + sx * 4 - 6, cy], [cx + sx * 4 + 6, cy], [cx + sx * 90 + 6, FL], [cx + sx * 90 - 6, FL]], at(Wd, 2.8 + (sx > 0 ? 0.6 : -0.2))); }
  slab(T, cx - 110, FL - 6, 220, 6, St, 2.8);
  wheelFace(T, cx, cy, r, { n: 12, fw: 14, hub: 12, b: 2.6, sw: 4, tyre: 2 });
  for (let a = 0; a < 40; a++) { const an = a * Math.PI * 2 / 40; const rr = r - 8; T.rect(Math.round(cx + Math.cos(an) * rr), Math.round(cy + Math.sin(an) * rr), 4, 2, at(Wd, 4 + (Math.sin(an) < 0 ? 0.6 : -0.6))); }
  T.rect(cx - 26, cy - 6, 52, 12, at(Ir, 2.8)); T.rect(cx - 26, cy - 6, 52, 1, at(Ir, 4)); T.ellipse(cx, cy, 8, 8, (x, y, u, v) => at(Ir, 3.2 + (u * 0.5 - v * 0.7 > 0.1 ? 1 : -0.6)));
  rope(T, cx + 8, cy + 10, cx + 8, 224, 2, Rg, 2.6); T.rect(cx + 2, 214, 14, 10, at(Wd, 3)); band(T, cx + 2, 218, 14, 2); for (const sx of [-1, 1]) T.rect(cx + sx * 42 - 4, cy - 8, 8, 16, at(Wd, 3.4)); });

export const cellarGate = () => mk(158, (T, cx) => { const FL = 152, hw = 66, ys = 78;
  for (const sx of [-1, 1]) slab(T, cx + sx * (hw + 14) - 14 + (sx < 0 ? 0 : 14), ys - 10, 28, FL - ys + 10, St, 3.2, { course: 8, len: 28 }); 
  inside(T, segPred(cx, ys, hw, hw), cx - hw, ys - hw, cx + hw, FL, () => at(Dp, 0.4)); brickArch(T, cx, ys, hw, hw, 12, St, 4, { seed: 5, layers: 2 });
  for (let x = -hw + 6; x < hw; x += 9) { const top = x * x < hw * hw ? ys - Math.round(Math.sqrt(hw * hw - x * x)) + 4 : ys; T.rect(cx + x, top, 3, FL - top, at(Ir, 2.8)); T.rect(cx + x + 2, top, 1, FL - top, at(Ir, 4)); T.poly([[cx + x - 2, top + 2], [cx + x + 5, top + 2], [cx + x + 1, top - 8]], at(Ir, 3.4)); }
  for (const y of [ys - 14, ys + 22, FL - 24]) { T.rect(cx - hw, y, 2 * hw, 4, at(Ir, 3)); T.rect(cx - hw, y, 2 * hw, 1, at(Ir, 4.4)); }
  T.rect(cx + 8, ys + 4, 26, 18, at(Ir, 2.4)); T.rect(cx + 8, ys + 4, 26, 2, at(Ir, 4)); T.rect(cx + 18, ys + 12, 4, 6, at(Dp, 0.6)); for (const y of [ys - 12, FL - 28]) { T.rect(cx - hw - 8, y, 14, 6, at(Ir, 3.2)); T.rect(cx - hw - 12, y + 1, 5, 4, at(Ir, 3.8)); } });

export const hatchStair = () => mk(206, (T, cx) => { const FL = 200, x0 = cx - 85, top = 40;
  for (let x = 0; x < 170; x++) { for (let y = 0; y < 14; y++) T.px(x0 + x, top - 14 + y, at(Wd, 2.4 + (y < 2 ? 1.2 : y > 10 ? -1 : 0) + ((x + 7) % 30 === 0 ? -1 : 0))); }
  for (let x = 118; x < 150; x++) for (let y = 0; y < 14; y++) T.px(x0 + x, top - 14 + y, 0); T.rect(x0 + 118, top - 18, 4, 18, at(Wd, 2)); T.rect(x0 + 150, top - 18, 4, 18, at(Wd, 3));
  T.poly([[x0 + 118, top - 14], [x0 + 122, top - 14], [x0 + 112, top - 50], [x0 + 108, top - 50]], at(Wd, 3.4)); plank(T, x0 + 100, top - 56, 14, 8, 3.6); T.line(x0 + 150, top - 10, x0 + 126, top - 40, at(Ir, 3));
  const n = 12, sx = x0 + 6, run = 9, rise = (FL - top - 14) / n; for (const ox of [0, 50]) T.line(sx + ox, FL, sx + ox + n * run * 0.55, top, at(Wd, 3)); for (let i = 0; i < n; i++) { const y = Math.round(FL - (i + 1) * rise), x = sx + Math.round(i * run * 0.5); plank(T, x - 4, y, 56, 4, 3.4 + (i % 2) * 0.2); T.rect(x, y + 4, 2, Math.round(rise) - 4, at(Wd, 1.6)); }
  const px = sx + n * run * 0.5 + 56; T.line(sx + 50, FL - 20, px, top + 2, at(Wd, 3.8)); rope(T, sx + 60, FL - 44, px - 6, top + 20, 2); for (let q = 0; q < 3; q++) T.rect(sx + 52 + q * 22, FL - 40 - q * 24, 3, 4, at(Ir, 3)); });

export const iceDoor = () => mk(176, (T, cx) => { const FL = 170, x0 = cx - 80;
  slab(T, x0, 14, 160, FL - 14, Hl, 2.8, { course: 5, len: 14 }); inside(T, (x, y) => x > x0 + 20 && x < x0 + 140 && y > 40, x0 + 20, 40, x0 + 140, FL, (x, y) => { const lx = x - (x0 + 20), half = lx < 60, pl = Math.floor((lx % 60) / 10), e = (lx % 60) % 10; return at(Wd, 2.4 + (hash(pl, half ? 1 : 2, 4) < 0.4 ? -0.6 : 0.3) + (e === 0 ? -1.4 : 0) + (lx === 59 || lx === 60 ? -1.8 : 0)); });
  for (const y of [56, 100, 140]) { T.rect(x0 + 20, y, 120, 6, at(Ir, 2.8)); T.rect(x0 + 20, y, 120, 1, at(Ir, 4.4)); T.rect(x0 + 14, y - 1, 8, 8, at(Ir, 3.4)); } T.rect(x0 + 100, 94, 28, 5, at(Ir, 3.2)); T.rect(x0 + 124, 90, 5, 14, at(Ir, 4)); T.rect(x0 + 16, 36, 128, 6, at(St, 4)); slab(T, x0 + 12, 30, 136, 10, St, 3.6);
  for (let i = 0; i < 9; i++) { const ix = x0 + 20 + i * 14 + (i % 2) * 3, L = 8 + ((i * 7) % 16); for (let j = 0; j < L; j++) { const w = Math.max(1, 3 - (j >> 2)); for (let q = 0; q < w; q++) T.px(ix + q, 42 + j, at(E.ice, 3 + (q === w - 1 ? 1.4 : 0) - (j > L - 3 ? 0.6 : 0))); } }
  for (let x = x0 - 4; x < x0 + 164; x++) { T.px(x, FL - 3, at(Mb, 2.6)); T.px(x, FL - 2, at(Mb, 1.8)); T.px(x, FL - 1, at(E.ice, 2)); } for (let i = 0; i < 16; i++) T.rect(x0 + 24 + i * 7, FL - 6 - (i % 3), 5, 3, at(Rg, 2 + (i % 2) * 0.5)); });

export const steamBox = () => mk(190, (T, cx) => { const FL = 184, x0 = cx - 140;
  slab(T, x0, FL - 66, 150, 66, Hl, 2.8, { course: 5, len: 16 }); T.rect(x0 + 18, FL - 46, 40, 40, at(Ir, 2)); T.rect(x0 + 22, FL - 42, 32, 32, at(Dp, 0.4)); for (let j = 0; j < 14; j++) T.rect(x0 + 24, FL - 20 + j, 28, 1, at(E.flame, 0.4 + (j > 6 ? 0.8 : 0))); flame(T, x0 + 36, FL - 10, 7, 2); band(T, x0 + 18, FL - 46, 40, 3); pool(T, x0 + 36, FL - 24, 40, 30, 3, { up: 1 });
  T.rect(x0 + 6, FL - 100, 138, 36, at(Wd, 2.6)); for (let i = 0; i < 138; i += 7) T.rect(x0 + 6 + i, FL - 100, 1, 36, at(Wd, 1.6)); T.rect(x0 + 6, FL - 100, 138, 2, at(Wd, 4)); for (const dx of [10, 66, 124]) band(T, x0 + dx, FL - 100, 5, 36);
  T.poly([[x0 + 6, FL - 100], [x0 + 144, FL - 100], [x0 + 138, FL - 112], [x0 + 12, FL - 112]], at(Wd, 3.2)); T.rect(x0 + 136, FL - 112, 6, 14, at(Ir, 3)); for (let k = 0; k < 4; k++) { for (let j = 0; j < 10; j++) { const hw = 4 - (j >> 2); T.px(x0 + 130 + k * 4, FL - 120 - j * 2, at(E.mist, 2)); } }
  T.rect(x0 + 126, FL - 160, 10, 48, at(Ir, 2.8)); T.rect(x0 + 126, FL - 160, 2, 48, at(Ir, 3.6)); T.rect(x0 + 124, FL - 164, 14, 6, at(Ir, 3.4));
  for (let k = 0; k < 8; k++) { const sy = FL - 160 - k * 3; for (let j = 0; j < 3; j++) T.px(x0 + 133 + Math.round(Math.sin(k + j) * 2) + k, sy, at(E.mist, 2.4)); }
  const wx = x0 + 190; barrel(T, wx, FL - 50, 64, 50, { R: Wd, b: 2.6, seed: 3, hoops: [0.1, 0.6] }); for (let i = 0; i < 12; i++) { const a = -0.6 + i * 0.11; T.line(wx + 4 + i * 5, FL - 50, wx + 2 + i * 5 - Math.round(Math.abs(i - 6) * -1) , FL - 58, at(Wd, 2.6 + (i % 2))); } T.line(wx - 4, FL - 36, wx + 68, FL - 36, at(Rg, 2.6)); T.line(wx - 4, FL - 35, wx + 68, FL - 35, at(Rg, 1.8)); T.rect(wx + 66, FL - 42, 8, 12, at(Wd, 3)); T.rect(wx + 70, FL - 60, 4, 60, at(Wd, 2.6)); for (let k = 0; k < 4; k++) T.rect(wx + 66, FL - 58 + k * 6, 12, 2, at(Ir, 3)); });

export const platformScale = () => mk(160, (T, cx) => { const FL = 154, x0 = cx - 120;
  slab(T, x0, FL - 14, 150, 14, St, 3, { course: 7, len: 24 }); plank(T, x0 + 8, FL - 24, 134, 10, 3.6); band(T, x0 + 8, FL - 24, 134, 2, 3.2); for (const dx of [14, 124]) T.rect(x0 + dx, FL - 26, 12, 4, at(Ir, 3));
  barrel(T, x0 + 36, FL - 24 - 58, 80, 58, { axis: 'h', R: Wd, b: 2.4, seed: 6, hoops: [0.1, 0.26, 0.74, 0.9] }); T.rect(x0 + 30, FL - 30, 8, 6, at(Wd, 2)); T.rect(x0 + 114, FL - 30, 8, 6, at(Wd, 2));
  post(T, x0 + 190, 16, FL, 12, Wd, 2.8); slab(T, x0 + 178, FL - 12, 36, 12, St, 3); T.rect(x0 + 150, FL - 20, 40, 4, at(Ir, 3.2)); T.rect(x0 + 186, 60, 4, FL - 20 - 60, at(Ir, 3.4));
  T.poly([[x0 + 130, 30], [x0 + 232, 30], [x0 + 232, 36], [x0 + 130, 36]], at(Ir, 3.2)); T.rect(x0 + 130, 30, 102, 1, at(Ir, 4.6)); for (let i = 0; i < 10; i++) T.rect(x0 + 140 + i * 9, 36, 1, 3, at(Ir, 2)); T.rect(x0 + 168, 34, 14, 12, at(Ir, 2.6)); chainV(T, x0 + 226, 36, 70, Ir, 3); T.rect(x0 + 212, 70, 28, 3, at(Bz, 3.4)); for (let i = 0; i < 3; i++) { T.rect(x0 + 216 + i * 8, 62 - (i % 2) * 2, 7, 8 + (i % 2) * 2, at(Ir, 3 - (i % 2) * 0.4)); } T.rect(x0 + 134, 26, 4, 10, at(Ir, 3.6)); T.line(x0 + 138, FL - 22, x0 + 190, 40, at(Ir, 3.2)); });

export const C = [
  { k: 'sluice_gate', title: 'A culvert with its iron sluice gate', paint: sluiceGate },
  { k: 'candle_beam', title: 'A hung bar of tallow candles', paint: candleBeam },
  { k: 'lamp_niche', title: 'A brick niche with lamp, bell and grapes', paint: lampNiche },
  { k: 'tasting_board', title: 'The vintner tasting table', paint: tastingBoard },
  { k: 'treadwheel', title: 'The great treadwheel', paint: treadwheel },
  { k: 'cellar_gate', title: 'An iron gate in a stone arch', paint: cellarGate },
  { k: 'hatch_stair', title: 'A steep stair up to a trapdoor', paint: hatchStair },
  { k: 'ice_door', title: 'The insulated ice-store door', paint: iceDoor },
  { k: 'steam_box', title: "The cooper's steaming chest", paint: steamBox },
  { k: 'platform_scale', title: 'A weighing platform for casks', paint: platformScale },
];

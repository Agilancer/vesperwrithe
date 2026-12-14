// Barracks bgobj, part B: the sentry post, parade gate, flagstaff, water tower, well house, drill shed, target butts, bell frame, quartermaster's store, bakehouse.
import * as K from './_bgobj_kit.mjs';
const { item, ashlar, lime, deal, brickw, rubble, gateblocks, planks, coping, eave, course, tband, stack, door, door2, win, hatch, post, beam, bench, barrel, sack, crate, lampPost, lantern, banner, gable, blocksTop, cap, footing,
  at, hash, St, Dp, Dl, Ir, Lm, Ea, Wd, Rg, Tb, Hs, Bn, Br, Dt, Fl, Gc, Mi, Ru, OPEN, PANE, ember } = K;

// 11: a sentry post: a stone box 46 wide and 88 high, its front open (empty, he can stand before it), a plank back, a lantern post at its side
export const sentryPost = item('bk_sentry_post', 'stone sentry post with lantern post', 124, 148, (T, W, H) => { const yb = H, cx = 48, x0 = cx - 23, yt = yb - 88;
  ashlar(T, x0, yt, x0 + 46, yb, { seed: 31, ref: yb, base: 3.8 }); coping(T, x0 - 3, x0 + 49, yt - 6, 6); T.rect(x0 + 8, yt + 10, 30, 78, PANE); planks(T, x0 + 8, yt + 10, x0 + 38, yb, { seed: 5, ref: yb }); shade(T, x0 + 8, yt + 10, x0 + 38, yb, 2);
  T.rect(x0 + 8, yt + 10, 30, 3, Dp[0]); T.rect(x0 + 8, yt + 10, 2, 78, Dp[0]); T.rect(x0 + 10, yb - 30, 28, 6, (x, y) => y === yb - 30 ? St[4] : St[2]); T.rect(x0 + 10, yb - 24, 28, 24, (x, y) => (y - (yb - 24)) % 8 === 7 ? St[1] : St[2]); T.rect(x0 + 21, yt + 24, 6, 3, Ir[3]); T.rect(x0 - 4, yb - 4, 54, 4, (x, y) => y === yb - 4 ? St[5] : St[3]); K.footing(T, x0 - 4, x0 + 50, yb); lampPost(T, 100, yb, 116, true); });
function shade(T, x0, y0, x1, y1, d) { K.shade(T, x0, y0, x1, y1, d); }

// 12: the parade gate: a wall of big rusticated blocks, a segmental passage 108 wide and 79 high (no portcullis), a guard-room window above, a lantern bracket on a pilaster
export const paradeGate = item('bk_parade_gate', 'parade gate with guard-room window', 404, 176, (T, W, H) => { const yb = H, yt = yb - 150;
  gateblocks(T, 10, yt, 394, yb, { seed: 41, ref: yb }); coping(T, 6, 398, yt - 6, 6);
  for (const [a, b] of [[10, 44], [360, 394]]) { gateblocks(T, a, yt - 14, b, yt, { seed: 43, ref: yt }); coping(T, a - 3, b + 3, yt - 20, 6); }
  door(T, 202, yb, { kind: 'arch', w: 108, h: 79, jw: 14, rise: 12, ringT: 12 }); K.win(T, 202, yb - 140, { kind: 'pane', w: 30, h: 34, lit: true }); K.win(T, 90, yb - 132, { kind: 'slit', h: 30 }); K.win(T, 314, yb - 132, { kind: 'slit', h: 30 });
  K.footing(T, 10, 394, yb); T.rect(48, yb - 108, 9, 3, Ir[3]); T.vline(56, yb - 106, yb - 110, Ir[3]); lantern(T, 52, yb - 92, true); });

// 13: the flagstaff: a stone socket, a mast tapering from 8 to 5, a cross-tree, dull red and slate colours hung from it (lowest edge over 150), a halyard to a cleat at 40
export const flagstaff = item('bk_flagstaff', 'flagstaff with colours on a stone socket', 120, 330, (T, W, H) => { const yb = H, cx = 54, top = yb - 296;
  T.rect(cx - 17, yb - 20, 34, 20, (x, y) => y === yb - 20 ? St[5] : x === cx + 16 ? St[4] : (y - (yb - 20)) === 10 ? St[2] : x === cx - 17 ? St[2] : St[3]); T.rect(cx - 12, yb - 25, 24, 5, (x, y) => y === yb - 25 ? St[5] : St[4]);
  for (let y = top; y < yb - 25; y++) { const w = 5 + Math.round(3 * (y - top) / (yb - 25 - top)), x0 = cx - (w >> 1); for (let i = 0; i < w; i++) T.px(x0 + i, y, i === 0 ? Dl[0] : i >= w - 2 ? Dl[3] : i === 2 && hash(y >> 3, 2, 4) > 0.7 ? Dl[1] : Dl[2]); }
  T.vline(cx + 5, top + 8, yb - 40, Rg[2]); T.vline(cx + 6, top + 8, yb - 40, Rg[1]); T.rect(cx - 23, top + 34, 48, 4, (x, y) => y === top + 34 ? Dl[3] : y === top + 37 ? Dl[0] : Dl[2]); T.rect(cx - 25, top + 33, 3, 6, Ir[3]); T.rect(cx + 24, top + 33, 3, 6, Ir[3]);
  banner(T, cx + 2, top + 40, 21, 62, [Tb, Hs], { i: 0 }); banner(T, cx - 22, top + 40, 19, 54, [Hs, Tb], { i: 0 });
  T.rect(cx - 3, top - 7, 7, 7, (x, y) => (x - cx + 3) < 2 && (y - top + 7) < 3 ? Br[5] : Br[3]); T.rect(cx - 1, top - 1, 3, 2, Br[2]);
  T.rect(cx + 4, yb - 42, 8, 3, Ir[3]); T.rect(cx + 10, yb - 45, 2, 5, Ir[3]); T.line(cx + 5, top + 34, cx - 12, top + 38, Rg[1]); });

// 14: the water tower: a plumb stone shaft with a door at its foot, slit windows, an iron ladder, a banded timber tank on a stone ring with a plain rim
export const waterTower = item('bk_water_tower', 'water tower with ladder and door at the foot', 176, 318, (T, W, H) => { const yb = H, cx = 78, x0 = cx - 34, x1 = cx + 34, ys = yb - 230;
  ashlar(T, x0, ys, x1, yb, { seed: 51, ref: yb, base: 3.8 }); coping(T, x0 - 4, x1 + 4, ys - 6, 6); course(T, x0 - 2, x1 + 2, yb - 112, 3); door(T, cx, yb, { kind: 'lintel', stoop: { h: 6, d: 10 } }); K.win(T, cx, yb - 170, { kind: 'slit', h: 30 }); K.win(T, cx, yb - 134, { kind: 'slit', h: 24 }); K.win(T, cx, yb - 204, { kind: 'slit', h: 24 });
  const tx0 = cx - 54, tx1 = cx + 54, ty = ys - 66; T.rect(tx0 + 4, ty + 60, tx1 - tx0 - 8, 4, (x, y) => y === ty + 60 ? St[5] : St[3]);
  for (let y = ty; y < ty + 60; y++) for (let x = tx0; x < tx1; x++) { const s = x - tx0, lx = s % 9, hv = hash(Math.floor(s / 9), 0, 5); T.px(x, y, lx === 0 ? Dl[0] : lx === 8 ? Dl[3] : y === ty ? Dl[3] : at(Dl, 2 + (hv < 0.25 ? -0.8 : hv > 0.8 ? 0.6 : 0))); }
  for (const by of [ty + 8, ty + 30, ty + 52]) T.rect(tx0 - 1, by, tx1 - tx0 + 2, 4, (x, y) => y === by ? Ir[4] : y === by + 3 ? Ir[1] : Ir[2]); T.rect(tx0 - 3, ty - 5, tx1 - tx0 + 6, 5, (x, y) => y === ty - 5 ? Dl[3] : Dl[1]);
  const lx0 = x1 + 4; for (let y = yb - 8; y > ty + 40; y -= 10) T.rect(lx0, y, 14, 2, Ir[3]); T.rect(lx0, ty + 40, 2, yb - ty - 40, Ir[2]); T.rect(lx0 + 12, ty + 40, 2, yb - ty - 40, Ir[3]); for (let y = ty + 70; y < yb; y += 44) T.rect(x1, y, 5, 3, Ir[3]); });

// 15: a well house: a rubble kerb 32 high, two posts, a windlass with a crank and rope, a bucket hung over the well, a plank gable over it (windlass post 68 over the kerb)
export const wellHouse = item('bk_well_house', 'well house with windlass', 150, 160, (T, W, H) => { const yb = H, cx = 70;
  rubble(T, cx - 36, yb - 32, cx + 36, yb, { seed: 61, ref: yb }); coping(T, cx - 39, cx + 39, yb - 36, 4); T.rect(cx - 30, yb - 36, 60, 4, PANE); T.rect(cx - 30, yb - 36, 60, 1, St[2]);
  post(T, cx - 30, yb - 102, yb - 36, 7); post(T, cx + 23, yb - 102, yb - 36, 7); beam(T, cx - 30, cx + 30, yb - 70, 6);
  T.rect(cx - 21, yb - 72, 42, 10, (x, y) => y === yb - 72 ? Dl[3] : y === yb - 63 ? Dl[0] : (x - cx + 21) % 7 === 3 ? Dl[1] : Dl[2]); T.rect(cx + 22, yb - 70, 3, 22, Ir[3]); T.rect(cx + 22, yb - 49, 9, 3, Ir[3]); T.rect(cx + 28, yb - 52, 4, 6, Dl[3]);
  T.vline(cx - 2, yb - 62, yb - 52, Rg[2]); T.vline(cx - 1, yb - 62, yb - 52, Rg[1]); T.rect(cx - 6, yb - 52, 10, 11, (x, y) => y === yb - 52 || (y - (yb - 52)) === 5 ? Ir[3] : x === cx - 6 ? Dl[0] : Dl[2]);
  gable(T, cx - 40, cx + 40, yb - 102, 26, (T2, a, b, c, d) => planks(T2, a, b, c, d, { seed: 8, ref: d }), { tim: true }); T.rect(cx - 40, yb - 104, 80, 5, (x, y) => y === yb - 104 ? Dl[3] : y === yb - 100 ? Dl[0] : Dl[2]); });

// 16: a drill shed: an open timber front on five posts over stone staddles, a tie-beam with its underside at 96, a king-post truss with struts, a plank-dark back
export const drillShed = item('bk_drill_shed', 'open drill shed with tie-beam truss', 316, 176, (T, W, H) => { const yb = H, x0 = 14, x1 = 302, ty = yb - 108;
  T.rect(x0, ty + 10, x1 - x0, 98, PANE); planks(T, x0, ty + 10, x1, yb - 6, { seed: 9, ref: yb - 6 }); K.shade(T, x0, ty + 10, x1, yb - 6, 2); T.rect(x0, yb - 6, x1 - x0, 6, Dp[1]);
  beam(T, x0 - 6, x1 + 6, ty, 12); for (const px of [x0 - 6, 70, 144, 216, x1 - 2]) { T.rect(px - 2, yb - 8, 14, 8, (x, y) => y === yb - 8 ? St[5] : St[3]); post(T, px, ty + 12, yb - 8, 8); }
  const cx = (x0 + x1) / 2; post(T, cx - 3, ty - 40, ty, 7); for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) T.line(cx + s * 7, ty - 1 - k, cx + s * 62, ty - 24 - k, k === 0 ? Dl[3] : k === 3 ? Dl[0] : Dl[2]); for (let k = 0; k < 5; k++) T.line(cx + s * 3, ty - 40 + k, cx + s * 138, ty - 2 + k, k === 0 ? Dl[3] : k === 4 ? Dl[0] : Dl[2]); }
  T.rect(cx - 6, ty - 44, 13, 5, Dl[3]); });

// 17: the target butts: three turf-and-timber banks of different width and height on a stepped timber frame, muted bone and slate rings (no red), a plank walkway step
export const butts = item('bk_target_butts', 'target butt bank', 308, 118, (T, W, H) => { const yb = H;
  for (const [x0, w, h, sd] of [[16, 62, 62, 1], [112, 72, 70, 2], [226, 56, 54, 3]]) {
    for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, ins = Math.round((1 - q) * 5); for (let x = x0 + ins; x < x0 + w - ins; x++) { const n = hash(x >> 2, y >> 2, sd), lx = x - x0; T.px(x, y, y < yb - h + 4 ? Gc[3 + (n > 0.6 ? 0 : 0)] : q > 0.82 ? Dt[2] : lx < 4 ? Gc[1] : lx > w - 7 ? Gc[3] : Gc[2 + (n > 0.78 ? 1 : 0)]); } }
    const fx = x0 + (w >> 1) - 20, fy = yb - h + 10; T.rect(fx, fy, 40, h - 14, (x, y) => (x === fx || y === fy) ? Dl[3] : (x === fx + 39 || y === yb - 5) ? Dl[0] : (x - fx) % 8 === 4 ? Dl[1] : Dl[2]); for (const [r, c] of [[16, Bn[1]], [11, St[4]], [6, Bn[2]], [2, St[2]]]) T.ellipse(fx + 20, fy + 20, r, r, c);
    post(T, x0 - 4, yb - h - 8, yb, 6); post(T, x0 + w - 2, yb - h - 8, yb, 6); T.rect(x0 - 4, yb - h - 10, w + 8, 4, (x, y) => y === yb - h - 10 ? Dl[3] : Dl[1]); T.rect(x0 + 6, yb - 7, w - 12, 3, Dl[3]); } });

// 18: the curfew bell frame: a stone base 96 high carrying an open belfry with a bell on its oak beam, the bell rope ending in a woollen sally at 96, a cap of coping
export const bellFrame = item('bk_bell_frame', 'curfew bell frame (stone belfry)', 156, 220, (T, W, H) => { const yb = H, cx = 74, x0 = cx - 40, x1 = cx + 40, bt = yb - 96, top = yb - 186;
  ashlar(T, x0, bt, x1, yb, { seed: 71, ref: yb, base: 3.8 }); ashlar(T, x0 + 6, top, x1 - 6, bt, { seed: 72, ref: bt }); course(T, x0 - 3, x1 + 3, bt - 1, 4); coping(T, x0 + 2, x1 - 2, top - 6, 6);
  const ox0 = cx - 27, ox1 = cx + 27, oy = top + 8; for (let y = oy + 20; y < bt - 8; y++) for (let x = ox0; x < ox1; x++) T.px(x, y, PANE); for (let y = oy; y < oy + 20; y++) { const half = Math.round(Math.sqrt(Math.max(0, 27 * 27 - (y - oy - 20) * (y - oy - 20)))); for (let x = cx - half; x < cx + half; x++) T.px(x, y, PANE); }
  for (let y = oy - 1; y < oy + 20; y++) { const half = Math.round(Math.sqrt(Math.max(0, 29 * 29 - (y - oy - 20) * (y - oy - 20)))); T.px(cx - half, y, St[5]); T.px(cx + half - 1, y, St[2]); } T.rect(ox0 - 1, oy + 20, 1, bt - 8 - oy - 20, St[2]); T.rect(ox1, oy + 20, 1, bt - 8 - oy - 20, St[5]); T.rect(ox0 - 2, bt - 8, ox1 - ox0 + 4, 4, (x, y) => y === bt - 8 ? St[5] : St[2]);
  beam(T, ox0, ox1, oy + 14, 7); K.post(T, cx - 2, oy + 21, oy + 30, 5); for (let y = 0; y < 34; y++) { const hw = Math.round(7 + Math.pow(y / 34, 2.2) * 11), yy = oy + 29 + y; for (let x = cx - hw; x < cx + hw; x++) T.px(x, yy, x < cx - hw + 3 ? Br[2] : x >= cx + hw - 4 ? Br[5] : Br[4] - 0 + 0); } T.rect(cx - 19, oy + 61, 38, 3, Br[3]); T.rect(cx - 2, oy + 64, 4, 3, Ir[3]);
  T.vline(cx + 26, oy + 36, bt - 14, Rg[2]); T.vline(cx + 27, oy + 36, bt - 14, Rg[1]); T.rect(cx + 24, bt - 12 - 0, 6, 10, (x, y) => (y - (bt - 12)) % 3 === 0 ? Lm[1] : Lm[3]); });

// 19: the quartermaster's store: a plain two-storey stone wall, one doorway, a loading hatch above (a plank flap, not a doorway), a hoist beam over it with a rope and hook, sacks at the door
export const quartermaster = item('bk_quartermaster', "quartermaster's store with hoist and sacks", 316, 240, (T, W, H) => { const yb = H, yg = yb - 92, yu = yg - 3 - 84;
  ashlar(T, 10, yu, 280, yb, { seed: 81, ref: yb, base: 3.7 }); course(T, 8, 282, yg - 3, 3); coping(T, 6, 284, yu - 5, 5);
  door(T, 78, yb, { kind: 'lintel', stoop: { h: 6, d: 12 } }); K.win(T, 150, yb - 80, { kind: 'bars' }); hatch(T, 78, yg - 3 - 62, { w: 30, h: 34, shut: true, open: false }); K.win(T, 150, yg - 3 - 80, { kind: 'shut' }); K.win(T, 214, yg - 3 - 80, { kind: 'pane' }); K.win(T, 232, yb - 80, { kind: 'slit', h: 30 });
  post(T, 96, yu - 38, yu - 5, 6); beam(T, 40, 106, yu - 40, 7); for (let i = 0; i < 12; i++) { T.px(96 - i, yu - 33 + i - 4 > yu - 6 ? yu - 7 : yu - 33 + i - 4, Dl[2]); } T.vline(52, yu - 33, yg - 3 - 56, Rg[2]); T.vline(53, yu - 33, yg - 3 - 56, Rg[1]); T.rect(50, yg - 3 - 56, 6, 6, Ir[3]); T.rect(52, yg - 3 - 50, 2, 3, Ir[3]);
  sack(T, 120, yb, 24, 24); sack(T, 138, yb, 22, 22); sack(T, 130, yb - 22, 22, 20); sack(T, 256, yb, 24, 24); footing(T, 10, 280, yb); });

// 20: the bakehouse: a stone front with an arched door and a barred pane, a tall brick stack, and the oven's rubble dome against its end wall with an iron damper plate and a flue
export const bakehouse = item('bk_bakehouse', 'bakehouse with oven dome and stack', 280, 228, (T, W, H) => { const yb = H, yt = yb - 92;
  ashlar(T, 10, yt, 190, yb, { seed: 91, ref: yb, base: 3.8 }); coping(T, 6, 194, yt - 5, 5); stack(T, 66, yt - 5, 30, 70, { seed: 19 });
  door(T, 62, yb, { kind: 'arch', stoop: { h: 6, d: 12 } }); K.win(T, 128, yb - 80, { kind: 'bars', lit: true }); K.win(T, 164, yb - 80, { kind: 'slit', h: 30 });
  const dx = 190, dw = 78, dh = 66; for (let y = yb - dh - 28; y < yb; y++) for (let x = dx; x < dx + dw; x++) { const cxx = dx + dw / 2, r = dw / 2, up = yb - dh; let inside = y >= up || Math.hypot(x + 0.5 - cxx, y + 0.5 - up) <= r * 1.0 ? (y >= up || Math.abs(x + 0.5 - cxx) < Math.sqrt(Math.max(0, r * r - (up - y) * (up - y)))) : false; if (inside) T.px(x, y, 1); }
  const mask = []; for (let y = 0; y < H; y++) for (let x = dx; x < dx + dw; x++) if (T.get(x, y) === 1) mask.push([x, y]);
  const R = new K.Cv(W, H); rubble(R, dx, yb - dh - 28, dx + dw, yb, { seed: 93, ref: yb }); for (const [x, y] of mask) T.px(x, y, R.get(x, y) || St[3]);
  T.rect(dx + 28, yb - 54, 22, 18, (x, y) => (x === dx + 28 || y === yb - 54) ? Ir[4] : (x === dx + 49 || y === yb - 37) ? Ir[1] : Ir[2]); T.rect(dx + 34, yb - 49, 10, 8, Ir[3]); T.rect(dx + 35, yb - 100, 8, 40, (x, y) => x === dx + 35 ? Ir[1] : x === dx + 42 ? Ir[4] : Ir[2]); T.rect(dx + 33, yb - 104, 12, 4, Ir[3]); sack(T, 226, yb, 22, 20); footing(T, 10, 190, yb); });

export const ITEMS = [sentryPost, paradeGate, flagstaff, waterTower, wellHouse, drillShed, butts, bellFrame, quartermaster, bakehouse];

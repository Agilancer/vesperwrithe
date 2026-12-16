// The Drowned Wharf, floor scenery part C (roster in _scenery_a.mjs): the wharf's trades.
//  sf_tar_kettle  sf_caulk_bench  sf_rope_jack  sf_gut_table  sf_salt_sacks  sf_sunk_cart  sf_oar_rack
import { mk, item, Shape, render, box, cyl, cylH, flat, beam, post, sheen, rope, stroke, whip, limb, arcBar, strap, bolt, rustRun, rustBloom, barnacle, barnacles, tide,
  weed, salt, tarDrip, silt, siltBed, mesh, cask, shifted, ROPE, TARL, BLE, lay, up, dn, idx, cylTone, H, cl, lerp, tp, BK, WD, IR, EA, LF, GR, WT, MS, MN, CD, ST, DP, HL, CP, FL, RU, RG, RB, BN, FS, DT, GB, E } from './_scenery_kit.mjs';
import { herring, stone } from './_scenery_b.mjs';

// ---------------------------------------------------------------- 14 tar kettle on a trivet over a driftwood fire
const tarKettle = () => mk(44, 41, (img) => {
  // the hearth: a ring of flat stones, a bed of ash, broken plank ends and sticks crossed, their ends glowing dull
  for (const [x, w] of [[5, 7], [12, 5], [28, 6], [34, 6]]) for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) img.px(x + i, 38 + j, idx(ST, 2 + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (j === 2 ? 1 : 0) - (i === 0 ? 1 : 0)));
  for (let i = 0; i < 16; i++) { img.px(14 + i, 39, BK[3]); img.px(14 + i, 40, BK[2]); if (H(i >> 1, 2, 3) > 0.5) img.px(14 + i, 38, ST[1]); }
  limb(img, 11, 38, 28, 33, 3, 2.6, BLE, 2); limb(img, 33, 38, 16, 33.5, 3, 2.6, WD, 2); limb(img, 19, 38.5, 25, 33, 2.4, 2, BK, 3);
  for (const [x, y] of [[27, 33], [28, 33], [16, 33], [17, 34], [24, 33], [21, 36], [22, 36]]) img.px(x, y, CP[1]);
  for (const [x, y] of [[26, 34], [18, 34], [23, 34], [22, 35]]) img.px(x, y, CP[2]);
  for (const [x, y] of [[20, 35], [21, 35]]) img.px(x, y, FL[1]);
  // the trivet: an iron ring under the belly on three splayed legs, the near one in front of the fire
  limb(img, 12, 24, 6, 40, 2, 2, IR, 2); limb(img, 32, 24, 38, 40, 2, 2, IR, 3);
  // the tar pot: round-bellied cast iron, a lipped rim with a pouring spout, ears and a bail, tar boiled over and run down it
  const sh = new Shape(44, 41); sh.turn(22, [[12, 10], [13, 11.5], [15, 12], [20, 12.5], [24, 11.5], [27, 9], [29, 6]], 1); render(img, sh, { 1: cyl(IR, 1) });
  for (let x = 11; x < 34; x++) { img.px(x, 11, IR[x > 24 ? 4 : 3]); img.px(x, 12, IR[x > 26 ? 3 : 2]); } for (let x = 12; x < 33; x++) img.px(x, 10, BK[0]);
  for (let x = 13; x < 32; x++) if (H(x >> 1, 1, 7) > 0.35) img.px(x, 9, BK[x > 24 ? 1 : 0]);                     // tar heaped over the rim
  img.px(33, 10, IR[3]); img.px(34, 10, IR[4]); img.px(35, 9, IR[4]); img.px(34, 11, IR[2]);                       // the spout
  for (const [x, l] of [[14, 5], [21, 8], [29, 4]]) tarDrip(img, x, 12, l);
  for (const x of [10, 33]) { img.px(x, 13, IR[3]); img.px(x, 14, IR[2]); }
  arcBar(img, 22, 16, 12.5, -Math.PI * 0.97, -Math.PI * 0.03, 1.4, 1.4, IR, 3);                                   // the bail
  limb(img, 14, 24, 30, 24, 2, 2, IR, 2); limb(img, 22, 25, 23, 40, 2, 2, IR, 3);                                  // the ring and the near leg
  // a tar mop stood in it: a stick with a rag head, tar-black
  limb(img, 27, 10, 38, 1, 2, 2, WD, 3); for (const [x, y] of [[26, 9], [27, 8], [25, 9]]) img.px(x, y, BK[1]);
  sheen(img, 13, 10, 18, 4); rustBloom(img, 10, 16, 24, 12, 0.07, 3);
  return [[22, 33]];
});

// ---------------------------------------------------------------- 15 caulker's bench
const caulkBench = () => mk(60, 30, (img) => {
  // a picked oakum heap under it on the floor
  for (let i = 0; i < 16; i++) { const ht = Math.round(1 + Math.sin(((i + 0.5) / 16) * Math.PI) * 4); for (let j = 0; j < ht; j++) img.px(30 + i, 29 - j, idx(ROPE, 1 + (j === ht - 1 ? 1 : 0) + ((i + j * 2) % 5 === 0 ? 1 : 0) - (j === 0 ? 1 : 0))); }
  // splayed staked legs, a stretcher between
  for (const [x0, x1] of [[10, 6], [15, 18], [46, 43], [51, 55]]) limb(img, x0, 10, x1, 29, 3, 3, WD, 2);
  limb(img, 9, 21, 52, 21, 2, 2, WD, 2, { flatEnds: true });
  // the top: a thick oak plank, scored and tarred where the pitch-pot stood
  beam(img, 4, 6, 53, 5, WD, 3, { seed: 6 }); for (let i = 8; i < 15; i++) img.px(i, 6, BK[2]); for (const x of [9, 13]) tarDrip(img, x, 11, 2);
  // a rack block of irons along the back: a slotted block with caulking irons standing in it, broad and narrow blades
  beam(img, 35, 2, 16, 4, WD, 2, { seed: 3 });
  for (const [x, w, h] of [[37, 2, 6], [40, 3, 8], [44, 2, 7], [47, 3, 5]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, 2 - j, IR[i === w - 1 ? 4 : 2]); for (let i = -1; i <= w; i++) img.px(x + i, 2 - h, IR[i >= w - 1 ? 4 : 3]); }
  // the long-headed caulking mallet: banded head across the bench, its handle hanging over the front edge
  { const sh = new Shape(60, 30); sh.rect(9, 1, 16, 5, 1); render(img, sh, { 1: cylH(WD, 3) }); for (const x of [9, 10, 23, 24]) for (let j = 1; j < 6; j++) img.px(x, j, IR[j === 1 ? 4 : x === 24 ? 3 : 2]); for (let j = 2; j < 5; j++) img.px(16, j, DP[0]); }
  limb(img, 17, 5, 20, 15, 2.2, 2, WD, 4);
  // a hank of tarred oakum hung over the left end
  for (let i = 0; i < 5; i++) { const L = 5 + Math.round(H(i, 3, 5) * 5); for (let j = 0; j < L; j++) img.px(2 + i, 6 + j, idx(TARL, 2 + (i === 3 ? 1 : 0) - (j === L - 1 ? 1 : 0) + ((i + j) % 4 === 0 ? -1 : 0))); }
});

// ---------------------------------------------------------------- 16 rope-maker's hook wheel (a ropewalk's jack)
const ropeJack = () => mk(66, 56, (img) => {
  const cx = 22, cy = 24, r = 20;
  // the whirl head: an oak post with a head board carrying three whirls, each turning a hook out toward the walk
  beam(img, 53, 8, 4, 48, WD, 2, { vert: true, seed: 5 }); beam(img, 46, 7, 10, 24, WD, 2, { seed: 8 }); beam(img, 49, 50, 12, 6, WD, 2, { seed: 9 });
  const wh = [11, 18, 25]; for (const y of wh) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(49 + i, y + j, idx(WD, 3 + (i - j > 1 ? 1 : i - j < -1 ? -1 : 0))); img.px(49, y, IR[3]);
    limb(img, 56, y, 60, y, 1.6, 1.6, IR, 3); arcBar(img, 60, y + 2, 2, -Math.PI / 2, Math.PI * 0.75, 1.4, 1.2, IR, 3); }
  // the wheel: felloe, eight spokes, hub; the band runs off its rim round the whirls
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; limb(img, cx, cy, cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2), 2.4, 1.8, WD, 2); }
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - 3.2) continue; const l = (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8; img.px(x, y, idx(WD, (d > r - 1 ? 2 : 3) + (l > 8 ? 1 : l < -8 ? -1 : 0) + (d < r - 2.2 ? -1 : 0))); }
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r - 0.6 && d <= r + 0.4) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx); img.px(x, y, ROPE[(Math.round(a * 12) % 2 ? 2 : 3)]); } }   // the band seated in the rim's groove
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) img.px(cx + i, cy + j, idx(WD, 3 + (i - j > 2 ? 1 : i - j < -2 ? -1 : 0)));
  img.px(cx, cy, IR[4]); img.px(cx - 1, cy, IR[2]); img.px(cx, cy + 1, IR[1]);
  rope(img, [[cx + 2, cy - r], [47, wh[0] - 2]], ROPE, 2, 1); rope(img, [[47, wh[0] + 2], [47, wh[1] - 2]], ROPE, 2, 1); rope(img, [[47, wh[2] + 2], [cx + 4, cy + r - 0.5]], ROPE, 2, 1);
  // the crank: an iron arm off the hub and a wooden handle on it
  limb(img, cx, cy, cx - 9, cy - 9, 2.4, 2, IR, 2); limb(img, cx - 9, cy - 9, cx - 11, cy - 11, 3, 3, WD, 4);
  // the frame: a splayed A-leg in front of the wheel to the axle, a sole on the floor
  limb(img, cx + 1, cy + 2, cx - 11, 54, 3, 3.4, WD, 2); limb(img, cx + 1, cy + 2, cx + 13, 54, 3, 3.4, WD, 2); limb(img, cx - 6, 41, cx + 8, 41, 2.4, 2.4, WD, 2, { flatEnds: true });
  beam(img, 6, 53, 32, 3, WD, 2, { seed: 4 });
  // three yarns off the hooks, laid up together into a strand that sags and lies coiled on the floor
  for (const [k, y] of wh.entries()) rope(img, [[62, y + 4], [63, 30 + k], [62.5, 40]], GB, 2, 1, { curve: true });
  for (let L = 0; L < 3; L++) for (let x = 56; x < 65; x++) for (let c = 0; c < 2; c++) if (!(c === 0 && (x === 56 || x === 64))) img.px(x, 54 - L * 2 + c, idx(GB, 2 + lay(x + L * 2, c, 2) - (x < 58 ? 1 : 0)));
  rope(img, [[62.5, 40], [61, 48]], GB, 2, 2);
});

// ---------------------------------------------------------------- 17 gutting table at belt height
const gutTable = () => mk(68, 44, (img0) => {
  const img = shifted(img0, 4);
  // the gut tub under it: a sawn half-cask, offal heaped dark in it
  cask(img, 34, 30, 18, 10, WD, 2, { hoops: [1, 6], hoopR: IR, hoopB: 2, seed: 4 });
  for (let i = 0; i < 14; i++) { const ht = 1 + Math.round(Math.sin(((i + 0.5) / 14) * Math.PI) * 2); for (let j = 0; j < ht; j++) img.px(27 + i, 29 - j, j === ht - 1 ? (i % 4 === 1 ? E.blood[2] : FS[2]) : E.blood[1]); }
  // A-trestles splayed along the table, a cross bar on each
  for (const cx of [11, 56]) { limb(img, cx, 8, cx - 7, 39, 3, 3, WD, 2); limb(img, cx, 8, cx + 7, 39, 3, 3, WD, 2); limb(img, cx - 5, 27, cx + 5, 27, 2.2, 2.2, WD, 2, { flatEnds: true }); }
  // the top: a thick scrubbed deal slab, grey with salt, stained at the front edge where the knives went
  beam(img, 2, 4, 64, 4, BLE, 2, { seed: 7 }); for (let i = 3; i < 65; i++) img.px(i, 4, BLE[i > 40 ? 4 : 3]);
  for (const [x, l] of [[20, 3], [24, 5], [27, 2], [38, 4]]) for (let j = 0; j < l; j++) img.px(x, 5 + j, j < 2 ? E.blood[1] : BK[2]);
  for (let i = 18; i < 42; i++) if (H(i >> 1, 5, 4) > 0.55) img.px(i, 5, E.blood[1]);
  // a split cod: the near half lying skin-down, its white flesh up; and two whole herring
  // a cod on the slab, side-on: a mottled olive back, the pale lateral line, a white belly, its fins and a broad tail; a trug of herring at the far end
  const COD = ['....bbbbbbb.........', '..bbmbbmbbbbbbb...tt', '.kbbbbmbbbbbmbbbb.tT', 'bbollllllllllllllttT', 'BBwwwwwwwwwwwwwww.tt', '.BBwwwwwwwwwwww.....', '....f...f...........'];
  COD.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; img.px(14 + i, -3 + j, { b: RB[2], m: RB[1], k: DP[0], o: BN[1], l: BN[1], B: RB[1], w: FB[5], t: RB[2], T: RB[3], f: RB[1] }[ch]); } });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) img.px(48 + i, 0 + j, idx(WD, 2 + (j === 0 ? 2 : j === 3 ? -1 : 0) + (i === 11 ? 1 : i === 0 ? -1 : 0) + (i % 4 === 3 && j > 0 ? -1 : 0)));
  for (const [x, d] of [[50, 1], [53, -1], [56, 1], [58, -1]]) for (let j = 0; j < 3; j++) { img.px(x, -2 + j, j === 0 ? ST[3] : ST[5 + (j === 1 ? 1 : 0)]); img.px(x + d, -3 + j + (j === 0 ? 1 : 0), j === 0 ? ST[4] : ST[6]); }
  // the gutting knife on the slab
  for (let i = 0; i < 6; i++) img.px(6 + i, 3, IR[i < 2 ? 3 : 5]); for (let i = 0; i < 6; i++) img.px(6 + i, 2, i > 0 && i < 4 ? IR[3] : 0); for (let i = 0; i < 4; i++) { img.px(12 + i, 3, WD[2]); img.px(12 + i, 2, WD[3]); }
  // scales stuck in the grain on the front of the slab
  for (const [x, y] of [[30, 6], [31, 6], [44, 5], [45, 6], [14, 6]]) img.px(x, y, ST[5]);
});
const FB = E.marble;

// ---------------------------------------------------------------- 18 salt sacks
// hessian (rag: a warm jute brown), filled with salt and slumped under its weight: soft tops, folds pulled toward the tie
const SKW = [RG[0], RG[1], RG[2], RG[3], RB[3], GB[2]];                                                 // jute, salt-dusted where it is lit
const segD = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = cl(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(px - ax - dx * t, py - ay - dy * t); };
function sackUp(img, cx, yb, w, h) {
  // stood open: the mouth rolled down into a thick cuff, salt heaped in it; pinched under the cuff, full and slumped at the foot, sagging to the right
  const cuff = 4, y0 = yb - h + 1;
  for (let j = 0; j < h; j++) { const g = j < cuff ? 0 : (j - cuff) / (h - 1 - cuff);
    const hw = j < cuff ? (w / 2) * 0.9 + (j === 1 || j === 2 ? 0.6 : 0) : (w / 2) * (0.76 + 0.32 * Math.sin(Math.min(1, g / 0.8) * Math.PI / 2)) + (j >= h - 2 ? 0.7 : 0);
    const xL = cx - hw, xR = cx + hw + (j < cuff ? 0 : 1.2 * Math.sin(g * Math.PI * 0.9));
    for (let x = Math.round(xL); x < Math.round(xR); x++) { const u = (x + 0.5 - xL) / (xR - xL); let t = 2 + cylTone(u) * 0.9;
      if (j < cuff) { t += [1, 0.6, 0, -1][j]; if (j > 0 && j < 3 && ((x - Math.round(cx) + 40) % 4 === 1)) t -= 1; }
      else { if (j === cuff) t -= 1; const X = x + 0.5, Y = j + 0.5;
        if (segD(X, Y, cx - 1, cuff + 1, cx - 4.5, cuff + 9) < 0.6 || segD(X, Y, cx + 3, cuff + 2, cx + 5.5, cuff + 10) < 0.6 || segD(X, Y, cx - 3, h - 4, cx + 2, h - 4.5) < 0.6) t -= 1;
        else if (segD(X, Y + 1, cx - 1, cuff + 1, cx - 4.5, cuff + 9) < 0.6 || segD(X, Y + 1, cx - 3, h - 4, cx + 2, h - 4.5) < 0.6) t += 0.6; }
      if (j === h - 1) t -= 1; img.px(x, y0 + j, idx(SKW, Math.round(t))); } }
  // the salt heaped in the mouth, a scoop's handle standing out of it
  limb(img, cx + 1, y0, cx + 8, y0 - 8, 1.8, 1.6, WD, 3); img.px(Math.round(cx + 8), Math.round(y0 - 9), WD[2]);
  const hw0 = Math.round(w / 2 * 0.9) - 1; for (let i = -hw0; i < hw0; i++) { const ht = Math.round(1 + Math.sin(((i + hw0 + 0.5) / (2 * hw0)) * Math.PI) * 2.4); for (let j = 1; j <= ht; j++) img.px(Math.round(cx) + i, y0 - j + 1, j === ht ? (i > 0 ? BN[3] : BN[2]) : BN[(i + j) % 3 === 0 ? 1 : 2]); }
  // the salt-house's mark stencilled on it, faded: a lozenge over two bars
  const mx = Math.round(cx), my = y0 + cuff + 5; for (let k = 0; k < 3; k++) for (const [x, y] of [[k, k], [-k, k], [k, 4 - k], [-k, 4 - k]]) img.px(mx + x, my + y, SKW[1]);
  for (let i = -2; i <= 2; i++) { img.px(mx + i, my + 7, SKW[1]); img.px(mx + i, my + 9, SKW[1]); } }
function sackLie(img, x0, yb, w, h, o = {}) {
  // on its side: a long pillow, a corner ear standing up at the sewn end, a saddle where the salt has shifted, the mouth gathered to a cord with a tuft past it
  const sag = o.sag ?? 0, tieU = 0.86;
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let top, bot = 0;
    if (u < tieU) { top = h * (0.8 + 0.2 * Math.sin(Math.min(1, u / 0.2) * Math.PI / 2)) - 1.1 * Math.exp(-(((u - 0.52) / 0.13) ** 2)) + (i === 1 ? 1 : 0);
      if (u > 0.68) { const e = (tieU - u) / (tieU - 0.68), c = h * 0.45, half = h * 0.5 * (0.3 + 0.7 * Math.pow(e, 0.7)); top = Math.min(top, c + half); bot = Math.max(0, c - half); } }
    else { const e = (u - tieU) / (1 - tieU), c = h * 0.45, half = h * 0.5 * (0.22 + 0.35 * e); top = c + half; bot = c - half; }
    const yo = Math.round(sag * Math.sin(u * Math.PI)), T = Math.round(top), B = Math.round(bot);
    for (let j = B; j < T; j++) { const v = (j - B + 0.5) / Math.max(1, T - B), X = i + 0.5, Y = j + 0.5; let t = 2 + (v > 0.8 ? 2 : v > 0.58 ? 1 : v < 0.2 ? -1 : 0) - (i < 2 ? 1 : 0);
      if (u < tieU) { const nx = tieU * w - 1, ny = h * 0.45; if (segD(X, Y, nx, ny, w * 0.6, h * 0.82) < 0.6 || segD(X, Y, nx, ny, w * 0.62, h * 0.2) < 0.6) t -= 1; else if (segD(X, Y - 1, nx, ny, w * 0.62, h * 0.2) < 0.6) t += 0.6; }
      else t = 2 + (v > 0.6 ? 1 : 0) - (v < 0.3 ? 1 : 0);
      img.px(x0 + i, yb + yo - j, idx(SKW, Math.round(t))); } }
  // the cord round the gathered mouth
  const tx = x0 + Math.round(tieU * w) - 1, c = h * 0.45; for (let j = Math.round(c - h * 0.17); j <= Math.round(c + h * 0.17); j++) { img.px(tx, yb - j, ROPE[2]); img.px(tx + 1, yb - j, ROPE[3]); } }
const saltSacks = () => mk(46, 30, (img0) => {
  const img = shifted(img0, 4);
  sackLie(img, 16, 25, 29, 10);
  // the split: a tear in its belly, salt running out into a cone on the floor
  for (const [x, y] of [[25, 21], [26, 20], [27, 20], [28, 20], [29, 21]]) img.px(x, y, DP[0]); for (const x of [26, 27, 28]) img.px(x, 21, BN[1]);
  for (let i = 0; i < 14; i++) { const ht = Math.round(Math.max(0, 4.2 - Math.abs(i - 7) * 0.7)); for (let j = 0; j < ht; j++) img.px(20 + i, 25 - j, j === ht - 1 ? (i > 7 ? BN[3] : BN[2]) : BN[j % 2 ? 1 : 2]); }
  for (let j = 0; j < 3; j++) img.px(27, 22 + j, BN[2]);
  sackLie(img, 19, 15, 25, 8, { sag: 1 });
  sackUp(img, 8.5, 25, 15, 22);
  salt(img, 1, 20, 44, 6, 0.3, 5, { down: true });
});

// ---------------------------------------------------------------- 19 a hand cart sunk to its hubs in the silt
const sunkCart = () => mk(72, 45, (img) => {
  // the bed, tipped back: two deal side boards and the end, its tail in the silt; the near shaft up in the air
  const th = -0.32, c = Math.cos(th), s = Math.sin(th), O = [10, 33], T = (u, v) => [O[0] + u * c - v * s, O[1] + u * s + v * c];
  const sh = new Shape(72, 45); sh.poly([T(0, -12), T(44, -12), T(44, 0), T(0, 0)], 1); render(img, sh, { 1: flat(WD, 2, { tone: (x, y) => { const v = (x - O[0]) * -s + (y - O[1]) * c; return v > -12.5 && v < -11 ? 2 : (Math.round(v + 30) % 6 === 0 ? -1 : 0) + (v > -2 ? -1 : 0) + (H(Math.round((x - O[0]) * c + (y - O[1]) * s) >> 2, Math.round(v + 30) / 6 | 0, 3) > 0.88 ? -1 : 0); } }) });
  for (const u of [1, 21, 42]) { const [x0, y0] = T(u, -12), [x1, y1] = T(u, 0); limb(img, x0 + 0.5, y0, x1 + 0.5, y1, 2.2, 2.2, WD, 3, { flatEnds: true }); }
  for (const u of [3, 19, 23, 40]) for (const v of [-9, -3]) { const [x, y] = T(u, v); bolt(img, Math.round(x), Math.round(y)); }
  { const [x0, y0] = T(40, -6), [x1, y1] = [69, 2]; limb(img, x0, y0, x1, y1, 3, 2.4, WD, 3); }
  // the wheel, sunk to the hub: felloe, spokes, an iron tyre rusted through
  const wx = 30, wy = 33, r = 13; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + 0.3; limb(img, wx, wy, wx + Math.cos(a) * (r - 2.5), wy + Math.sin(a) * (r - 2.5), 2.2, 1.6, WD, 3); }
  for (let y = wy - r; y <= wy + r; y++) for (let x = wx - r; x <= wx + r; x++) { const d = Math.hypot(x + 0.5 - wx, y + 0.5 - wy); if (d > r || d < r - 3.4) continue; const l = (x + 0.5 - wx) * 0.6 - (y + 0.5 - wy) * 0.8;
    img.px(x, y, d > r - 1.3 ? (H(Math.round(Math.atan2(y - wy, x - wx) * 6), 1, 4) > 0.6 ? RU[l > 3 ? 2 : 1] : IR[l > 4 ? 4 : l < -4 ? 1 : 2]) : idx(WD, 3 + (l > 6 ? 1 : l < -6 ? -1 : 0) - (d < r - 2.5 ? 1 : 0))); }
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) img.px(wx + i, wy + j, idx(WD, 3 + (i - j > 2 ? 1 : i - j < -2 ? -1 : 0))); img.px(wx, wy, IR[3]); img.px(wx, wy + 1, IR[0]);
  // the river left its line on it, then the silt took it to the hubs
  tide(img, 0, 71, 24, 34, 6, 0.5); barnacles(img, 18, 25, 26, 8, 5, 3);
  for (let i = 0; i < 72; i++) { const u = (i + 0.5) / 72, t = Math.max(1, Math.round(11 * Math.pow(Math.sin(u * Math.PI), 0.35) + (H(i >> 2, 2, 9) - 0.5) * 1.4) - (i < 6 || i > 66 ? 2 : 0));
    for (let j = 0; j < t; j++) img.px(i, 44 - j, idx(EA, j === t - 1 ? (u > 0.5 ? 5 : 4) : j === t - 2 ? 3 : (H(i >> 1, (44 - j) >> 1, 5) > 0.8 ? 1 : 2))); }
  for (const [x, y] of [[22, 34], [47, 35], [58, 37]]) { img.px(x, y, BN[2]); img.px(x + 1, y, BN[1]); }        // shells in the silt
  for (let i = 0; i < 24; i++) img.px(10 + i, 34 + (i % 9 === 4 ? 1 : 0), WT[1]); for (let i = 12; i < 22; i++) img.px(i, 34, MS[1]);   // a skin of standing water in the rut
  weed(img, 52, 60, 11, 4, 3, false);
});

// ---------------------------------------------------------------- 20 oars and sculls in a rack, blades up
function oar(img, x, yb, len, blade, bw, lean) {
  // grip, loom, leather, shaft into a flat spoonless blade with a ridge; lean = px the top stands right of the foot
  const at = (y) => x + lean * (yb - y) / len;
  for (let y = yb; y > yb - len; y--) { const d = yb - y, X = Math.round(at(y)); let w, R = BLE, b = 2;
    if (d < 9) { w = 2; b = 3; } else if (d < len - blade) { w = 3; } else { const t = (d - (len - blade)) / blade; w = Math.round(3 + (bw - 3) * Math.min(1, t * 3)) - (d >= len - 2 ? 2 : 0); }
    for (let i = 0; i < w; i++) { const xx = X - Math.floor(w / 2) + i; let t = b + (i === w - 1 ? 1 : i === 0 ? -1 : 0); if (w > 4 && i === Math.floor(w / 2)) t += 1; if (d >= len - blade && d >= len - 4 && i === w - 1) t += 0; img.px(xx, y, idx(R, t)); } }
  for (let j = 0; j < 4; j++) { const y = yb - Math.round(len * 0.38) - j, X = Math.round(at(y)); for (let i = -2; i <= 1; i++) img.px(X + i, y, RG[2 + (i === 1 ? 1 : 0) - (j === 3 ? 1 : 0)]); }   // the leather
  for (let j = 0; j < 4; j++) { const y = yb - j, X = Math.round(at(y)); img.px(X, y, WD[5]); }                                                   // the grip, polished by hands
  for (let j = 0; j < 2; j++) { const y = yb - len + 1 + j, X = Math.round(at(y)); for (let i = -Math.floor(bw / 2); i < Math.ceil(bw / 2); i++) if (img.a(X + i, y)) img.px(X + i, y, BLE[j === 0 && i > 0 ? 2 : 1]); }   // the tip, split and worn dark
}
const oarRack = () => mk(40, 110, (img) => {
  // the rack: a tarred foot trough the grips stand in, two uprights, a notched head rail the looms rest in
  for (const x of [2, 35]) post(img, x, 40, 3, 70, BK, 2, { seed: x });
  oar(img, 9, 104, 103, 26, 8, 1); oar(img, 17, 104, 82, 20, 7, 2); oar(img, 24, 104, 103, 26, 8, -1); oar(img, 31, 104, 86, 22, 7, 0);
  beam(img, 1, 40, 38, 4, BK, 2, { wet: true, seed: 2 }); for (const x of [8, 17, 24, 30]) { img.px(x, 40, DP[0]); img.px(x + 1, 40, DP[0]); img.px(x + 2, 40, DP[0]); }
  beam(img, 1, 101, 38, 9, BK, 2, { wet: true, seed: 5 }); for (const x of [4, 18, 33]) bolt(img, x, 104, IR, 3);
  tide(img, 1, 38, 104, 109, 4, 0.4);
});

export const ITEMS = [
  item('sf_tar_kettle', 'tar kettle over a fire', tarKettle),
  item('sf_caulk_bench', "caulker's bench", caulkBench),
  item('sf_rope_jack', "rope-maker's hook wheel", ropeJack),
  item('sf_gut_table', 'gutting table', gutTable),
  item('sf_salt_sacks', 'salt sacks', saltSacks),
  item('sf_sunk_cart', 'mud-sunk hand cart', sunkCart),
  item('sf_oar_rack', 'oars and sculls in a rack', oarRack),
];

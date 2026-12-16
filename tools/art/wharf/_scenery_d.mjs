// The Drowned Wharf, floor scenery part D (roster in _scenery_a.mjs): salvage, floats, nets and the guard's light.
//  sf_rudder  sf_cork_floats  sf_guard_lantern  sf_cask_buoy  sf_net_horse  sf_knee_stack
import { mk, item, Shape, render, box, cyl, cylH, flat, beam, post, sheen, rope, stroke, whip, limb, arcBar, strap, bolt, rustRun, rustBloom, barnacle, barnacles, tide,
  weed, salt, tarDrip, silt, siltBed, mesh, cask, ROPE, TARL, BLE, lay, up, dn, idx, cylTone, H, cl, lerp, tp, BK, WD, IR, EA, LF, GR, WT, MS, MN, CD, ST, DP, HL, CP, FL, RU, RG, RB, BN, FS, DT, GB, VG, E } from './_scenery_kit.mjs';
const GG = E.glassG;

// ---------------------------------------------------------------- 21 a barge's rudder leant up against the wall
const rudder = () => mk(64, 75, (img) => {
  const sk = (y) => (74 - y) * 0.07;                                                                  // the lean: the head stands right of the heel
  // the blade: four oak planks edge-joined behind the stock, widening to a raked heel; tarred, the heel sheathed in copper
  for (let y = 18; y <= 73; y++) { const w = Math.round(lerp(7, 23, (y - 18) / 55)), heel = y > 70 ? (y - 70) * 2 : 0, x0 = Math.round(10 + sk(y));
    for (let i = 0; i < w - heel; i++) { const pl = Math.floor(i / 6), p = i % 6; let t = 2 + (p === 5 ? -1 : p === 0 ? 1 : 0) + (i === w - heel - 1 ? 1 : 0) + (y === 18 ? 2 : 0); if (H(pl, (y + pl * 7) >> 2, 3) > 0.88) t -= 1; img.px(x0 + i, y, idx(y < 46 ? WD : BK, t - (y < 46 ? 0 : 0))); } }
  for (let y = 17; y < 74; y++) { const x0 = Math.round(10 + sk(y)), w = Math.round(lerp(7, 23, (y - 18) / 55)); if (y >= 18 && y === Math.round(lerp(18, 73, 0))) continue; img.px(x0 + w - 1 - (y > 70 ? (y - 70) * 2 : 0), y, y < 46 ? WD[4] : BK[4]); }   // the lit trailing edge
  for (let y = 67; y <= 73; y++) { const x0 = Math.round(10 + sk(y)), w = Math.round(lerp(7, 23, (y - 18) / 55)) - (y > 70 ? (y - 70) * 2 : 0); for (let i = 0; i < w; i++) img.px(x0 + i, y, y === 67 ? VG[1] : (i % 8 === 4 && y % 4 === 2) ? VG[1] : i % 8 === 7 || y === 69 ? FS[0] : VG[0]); }
  // the stock: a squared oak post down its fore edge, the head with the tiller's mortise and an iron band
  for (let y = 2; y <= 73; y++) { const x0 = Math.round(5 + sk(y)), w = y < 12 ? 6 : 5; for (let i = 0; i < w; i++) img.px(x0 + i, y, idx(WD, 2 + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (y === 2 ? 2 : 0) + (H(i, y >> 2, 5) > 0.9 ? -1 : 0))); }
  for (let j = 4; j < 8; j++) for (let i = 1; i < 4; i++) img.px(Math.round(5 + sk(j)) + i, j, DP[0]);
  for (let i = 0; i < 6; i++) { img.px(Math.round(5 + sk(10)) + i, 10, IR[i > 3 ? 4 : 3]); img.px(Math.round(5 + sk(11)) + i, 11, IR[1]); }
  // the iron straps across the blade, each with its pintle turned down off the fore edge of the stock
  for (const y of [26, 42, 56]) { const x0 = Math.round(4 + sk(y)), w = Math.round(lerp(7, 23, (y - 18) / 55)) + 6; strap(img, x0, y, w - 2, 2, 2); for (let k = 3; k < w - 3; k += 5) img.px(x0 + k, y, IR[4]); for (let j = 0; j < 4; j++) { img.px(x0 - 1, y + 1 + j, IR[2]); img.px(x0, y + 1 + j, IR[3]); } rustRun(img, x0 + 4, y + 2, 4, 1, y); rustRun(img, x0 + 12, y + 2, 3, 1, y + 1); }
  // the river: weed on the blade above the copper, salt on the lit edge
  for (let y = 44; y < 46; y++) for (let x = 0; x < 36; x++) if (img.get(x, y) && WD.includes(img.get(x, y)) && H(x >> 1, y, 3) > 0.4) img.px(x, y, BK[2]);   // the tar's ragged top
  tide(img, 0, 35, 54, 66, 5, 0.45);
  // the tiller shipped through the head's mortise, run out to the right with its end turned up to the hand
  limb(img, Math.round(5 + sk(5)) + 2, 5.5, 52, 6.5, 3, 2.4, WD, 3, { flatEnds: true }); limb(img, 52, 6.5, 59, 3, 2.4, 2, WD, 3); for (let i = 50; i < 58; i++) if (img.a(i, 5)) img.px(i, 5, WD[5]);
  for (let j = 4; j < 8; j++) img.px(Math.round(5 + sk(j)) + 4, j, IR[2]);
  sheen(img, Math.round(5 + sk(2)), 2, 6, 3);
});

// ---------------------------------------------------------------- 22 heaped net floats
// a cork float threaded on its rope: a fat barrel of dull cork round the line, lit to the upper right, a darker pore band
function cork(img, cx, cy, w = 5, h = 4) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; const v = j / (h - 1), u = i / (w - 1);
  let t = 3 + (v < 0.3 ? 1 : v > 0.75 ? -1 : 0) + (u > 0.7 && v < 0.5 ? 1 : 0) + (u < 0.15 ? -1 : 0); if ((i + j * 2) % 5 === 2 && j > 0 && j < h - 1) t -= 1; img.px(Math.round(cx - w / 2) + i, Math.round(cy - h / 2) + j, idx(DT, t)); } }
const corkFloats = () => mk(46, 16, (img) => {
  // the head-rope flaked down in three long bights, a cork threaded on it every hand-span; the end runs out along the floor
  const flakes = [[[2, 13.5], [12, 14], [24, 13.5], [33, 14], [44, 14]], [[4, 10], [12, 9.5], [20, 10.5], [28, 10]], [[7, 6], [14, 5], [22, 6]]];
  const beads = [[6, 13.5], [15, 14], [24, 13.6], [33, 14], [41, 14], [8, 9.8], [17, 9.8], [26, 10.2], [11, 5.6], [20, 5.6]];
  for (const f of flakes) rope(img, f, ROPE, 3, 2, { curve: true });
  for (const [x, y] of [[29, 10], [31, 12], [32, 13.5]]) img.px(Math.round(x), Math.round(y), ROPE[2]);
  for (const [x, y] of [[23, 6.5], [26, 8], [28, 9.5]]) { img.px(Math.round(x), Math.round(y), ROPE[3]); img.px(Math.round(x) + 1, Math.round(y), ROPE[2]); }
  for (const [x, y] of beads) cork(img, x, y - 0.5);
  // a tarred keg float lying on the heap, its rope eye
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { if ((i === 0 || i === 7) && (j === 0 || j === 5)) continue; img.px(26 + i, 1 + j, idx(BK, 2 + (j === 0 ? 2 : j === 1 ? 1 : j === 5 ? -1 : 0) + (i === 7 ? 1 : i === 0 ? -1 : 0) + (i === 2 || i === 5 ? -1 : 0))); }
  img.px(27, 1, CD[3]); img.px(28, 1, CD[4]); img.px(29, 1, CD[3]); rope(img, [[34, 4], [36, 3], [36, 6], [34.5, 6]], ROPE, 2, 1, { curve: true });
  whip(img, 44, 13, 2, false, 1);
});

// ---------------------------------------------------------------- 23 the Wharf guard's lantern post
const guardLantern = () => mk(28, 99, (img) => {
  // a reused spar: tarred and banded, set in a squared oak foot block; bleached at the top where the tar has gone
  post(img, 5, 6, 6, 88, BK, 2, { seed: 3 }); for (let y = 6; y < 20; y++) for (let i = 0; i < 6; i++) if (H(i, y >> 2, 4) > 0.35 || y < 12) img.px(5 + i, y, idx(BLE, 1 + cylTone((i + 0.5) / 6)));
  for (const y of [22, 50, 80]) for (let i = 0; i < 6; i++) { img.px(5 + i, y, idx(IR, 3 + cylTone((i + 0.5) / 6) * 0.6)); img.px(5 + i, y + 1, IR[1]); }
  for (const [y, l] of [[30, 5], [60, 4]]) for (let j = 0; j < l; j++) img.px(9, y + j, CD[j === 0 || j === l - 1 ? 3 : 4]);
  beam(img, 1, 92, 14, 7, WD, 2, { seed: 6 }); for (const x of [3, 12]) bolt(img, x, 94, IR, 3);
  // the bracket: an iron arm out to the right with a diagonal stay, a hook at its end
  strap(img, 10, 7, 14, 2, 3); limb(img, 11, 20, 20, 9, 1.6, 1.6, IR, 2); for (let j = 0; j < 3; j++) img.px(22, 9 + j, IR[3]);
  // the ship's lantern: a ring, a vented cone cap, horned glass in an iron cage with guard wires, a drip pan
  const cx = 22, y0 = 12; arcBar(img, cx, y0 - 1, 1.4, -Math.PI, Math.PI, 1, 1, IR, 3);
  for (let j = 0; j < 4; j++) for (let i = -1 - j; i <= 1 + j; i++) img.px(cx + i, y0 + 1 + j, IR[j === 0 ? 4 : i > 0 ? 4 : i < -j ? 1 : 3]);
  for (let i = -5; i <= 5; i++) img.px(cx + i, y0 + 5, IR[i > 1 ? 4 : 2]);
  for (let j = 0; j < 9; j++) for (let i = -4; i <= 4; i++) { const X = cx + i, Y = y0 + 6 + j, wire = i === -4 || i === 4 || i === 0 || (j === 4); img.px(X, Y, wire ? IR[i > 0 || j === 4 ? 3 : 2] : (Math.abs(i) < 3 && j > 1 && j < 7 ? GG[1] : GG[0])); }
  for (let i = -5; i <= 5; i++) { img.px(cx + i, y0 + 15, IR[i > 1 ? 4 : 2]); img.px(cx + i, y0 + 16, IR[1]); }
  for (let i = -2; i <= 2; i++) img.px(cx + i, y0 + 17, IR[2]);
  img.px(cx, y0 + 10, FL[2]); img.px(cx, y0 + 11, FL[1]);
  // the Wharf guard's mark: a forest-green rag knotted round the post, its tails hanging in three-tone folds
  for (let i = -1; i < 8; i++) { img.px(4 + i, 28, GR[i > 4 ? 4 : 3]); img.px(4 + i, 29, GR[i > 4 ? 3 : 2]); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(11 + i, 27 + j, GR[i === 2 || j === 0 ? 4 : 3]);
  for (const [x0, L, d] of [[12, 14, 1], [10, 11, 0]]) for (let j = 0; j < L; j++) { const X = x0 + (d && j > 6 ? 1 : 0) + (d && j > 11 ? 1 : 0); img.px(X, 30 + j, GR[j === L - 1 ? 1 : 3]); img.px(X + 1, 30 + j, GR[j === L - 1 ? 2 : j % 5 === 2 ? 2 : 4]); }
  tide(img, 1, 14, 84, 98, 7, 0.35);
  return [[cx, y0 + 10]];
});

// ---------------------------------------------------------------- 24 a cask buoy hauled out on chocks
const caskBuoy = () => mk(40, 27, (img) => {
  // the cask on its side: staves run along it, bulged; painted half tar-black, half lime-white, hooped in iron
  const x0 = 4, L = 32, cy = 12, R = 10, hAt = (x) => R * (0.82 + 0.18 * Math.sin(((x - x0 + 0.5) / L) * Math.PI));
  for (let x = x0; x < x0 + L; x++) { const hh = hAt(x), white = x >= x0 + L / 2;
    for (let y = Math.round(cy - hh); y < Math.round(cy + hh); y++) { const v = (y + 0.5 - (cy - hh)) / (2 * hh); let t = (v < 0.12 ? 2 : v < 0.4 ? 1 : v < 0.75 ? 0 : -1) + (x === x0 + L - 1 ? 1 : x === x0 ? -1 : 0); const st = Math.floor(v * 7), sp = v * 7 - st; if (sp < 0.16 && v > 0.08) t -= 1;
      img.px(x, y, white ? idx(BN, t > 0 ? 2 : t < 0 ? 0 : 1) : idx(BK, 2 + t)); } }
  for (const hx of [x0 + 2, x0 + 9, x0 + L / 2 - 1, x0 + L - 11, x0 + L - 4]) { const hh = hAt(hx) + 0.6; for (let y = Math.round(cy - hh); y < Math.round(cy + hh); y++) { const v = (y + 0.5 - (cy - hh)) / (2 * hh); for (let i = 0; i < 2; i++) img.px(hx + i, y, idx(IR, 2 + (v < 0.15 ? 2 : v < 0.45 ? 1 : v > 0.8 ? -1 : 0) + (i ? 1 : 0))); } }
  // the mooring eye: an iron strap round the head, a ring and a few links of chain to the floor
  for (let y = cy - 3; y <= cy + 3; y++) { img.px(x0 - 1, y, IR[2]); img.px(x0 - 2, y, IR[1]); } arcBar(img, x0 - 4, cy + 1, 2.2, -Math.PI, Math.PI, 1.3, 1.3, IR, 3);
  for (const [x, y, f] of [[x0 - 4, cy + 5, 1], [x0 - 4, cy + 9, 0], [x0 - 3, cy + 12, 1]]) { if (f) { for (let j = 0; j < 4; j++) { img.px(x - 1, y + j, IR[j === 0 ? 3 : 2]); img.px(x + 1, y + j, IR[3]); } img.px(x, y, IR[4]); img.px(x, y + 3, IR[1]); } else for (let j = 0; j < 3; j++) { img.px(x, y + j, IR[3]); img.px(x - 1, y + j, IR[1]); } }
  // it floated on its side: below the line along its middle it is fouled with weed and barnacles
  tide(img, x0, x0 + L, cy + 1, cy + 10, 4, 0.6); barnacles(img, x0 + 2, cy + 3, L - 4, 6, 9, 6);
  for (const wx of [x0 + 5, x0 + 13, x0 + 22, x0 + 27]) for (let j = 0; j < 3 + (wx % 3); j++) { img.px(wx, cy + 9 + j, j > 1 ? LF[3] : GR[2]); img.px(wx + 1, cy + 9 + j, LF[2]); }
  // two oak chocks it lies in
  for (const x of [x0 + 4, x0 + L - 10]) { const sh = new Shape(40, 27); sh.poly([[x, 22], [x + 7, 22], [x + 8, 26], [x - 1, 26]], 1); render(img, sh, { 1: box(WD, 2) }); }
});

// ---------------------------------------------------------------- 25 net-mending horse
const netHorse = () => mk(56, 42, (img) => {
  // the horse: an A-trestle at each end, a round bar along the top
  for (const cx of [7, 48]) { limb(img, cx, 8, cx - 5, 41, 2.6, 2.6, WD, 2); limb(img, cx, 8, cx + 5, 41, 2.6, 2.6, WD, 2); limb(img, cx - 3, 30, cx + 3, 30, 2, 2, WD, 2, { flatEnds: true }); }
  limb(img, 2, 8, 53, 8, 3.2, 3.2, WD, 3, { flatEnds: true });
  // the net hung over it in front: tanned meshes sagging between the hands' gathers, a scalloped hem, a hole being mended
  const hem = (x) => 31 + Math.round(Math.sin(((x - 6) / 38) * Math.PI * 2.5) * 2.6 + Math.sin(x * 0.7) * 0.6);
  const ok = (x, y) => x >= 6 && x <= 43 && y >= 12 && y <= hem(x) && !(Math.hypot(x - 30, (y - 22) * 1.3) < 4.2);
  mesh(img, ok, 6, 10, 50, 38, RG, 2, { p: 4, sag: 2 });
  for (let x = 6; x <= 43; x++) { const y = hem(x); img.px(x, y, RG[3]); img.px(x, y + 1, RG[1]); }                // the foot-rope
  // the head-rope over the bar with cork floats threaded on it
  rope(img, [[3, 11], [52, 11]], ROPE, 2, 2); for (const x of [9, 18, 27, 36, 45]) for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) if (!((i === 0 || i === 5) && (j === 0 || j === 3))) img.px(x + i, 9 + j, idx(DT, 3 + (j === 0 ? 1 : j === 3 ? -1 : 0) + (i > 3 && j < 2 ? 1 : 0) - (i === 0 ? 1 : 0)));
  // the slack of the net gathered at the end and hanging to the floor in folds, a little heap where it lies
  for (let i = 0; i < 7; i++) { const top = 12, len = 25 + Math.round(H(i, 2, 6) * 4); for (let j = 0; j < len; j++) { const X = 44 + i + (j > 18 && i < 3 ? -1 : 0); img.px(X, top + j, idx(RG, 2 + ((i + (j > 8 ? 1 : 0)) % 3 === 0 ? -1 : (i % 3 === 1 ? 1 : 0)) - (j > len - 3 ? 1 : 0))); } }
  for (let i = 0; i < 12; i++) { const ht = Math.round(1 + Math.sin(((i + 0.5) / 12) * Math.PI) * 3); for (let j = 0; j < ht; j++) img.px(41 + i, 41 - j, idx(RG, 2 + (j === ht - 1 ? 1 : 0) + ((i + j) % 3 === 0 ? -1 : 0))); }
  // the netting needle stuck in the edge of the hole, its twine led back to it
  for (let j = 0; j < 8; j++) { img.px(35 + (j >> 2), 15 + j, BLE[j < 2 ? 3 : 2]); img.px(36 + (j >> 2), 15 + j, BLE[4]); } img.px(36, 14, BLE[3]);
  rope(img, [[37, 22], [35, 24], [33, 25]], GB, 2, 1, { curve: true });
});

// ---------------------------------------------------------------- 26 salvaged ship's knees and a strake
// a grown-oak knee standing as an L: its arm along the ground to the right, its leg up at the left, the throat rounded; the grain runs with the bend
function knee(img, x, yb, a, b2, t, r, seed) {
  // the arm tapers toward its toe, the leg toward its head; the throat is a big grown curve; the grain runs along the arm, round the bend, up the leg
  const armT = (X) => Math.round(lerp(t, t - 2, cl((X - x) / a, 0, 1))), legT = (Y) => Math.round(lerp(t, t - 2, cl((yb - Y) / b2, 0, 1)));
  for (let Y = yb - b2 + 1; Y <= yb; Y++) for (let X = x; X < x + a; X++) { const lt = legT(Y), at = armT(X), inLeg = X < x + lt, inArm = Y > yb - at; let inside = inLeg || inArm, gr = 0;
    const cx = x + t + r, cy = yb - t - r, d = Math.hypot(X + 0.5 - cx, Y + 0.5 - cy);
    if (!inside && X < cx && Y > cy && d > r) inside = true;
    if (!inside) continue;
    if (X < cx && Y > cy) gr = d - r; else if (inLeg) gr = x + lt - X; else gr = Y - (yb - at);
    let tn = 2 + (Math.floor(gr + seed * 0.5) % 3 === 2 ? -1 : 0);
    const top = !(Y - 1 >= yb - b2 + 1) || (() => { const lt2 = legT(Y - 1), at2 = armT(X); const in2 = X < x + lt2 || Y - 1 > yb - at2 || (X < cx && Y - 1 > cy && Math.hypot(X + 0.5 - cx, Y - 0.5 - cy) > r); return !in2; })();
    if (top) tn += 2; else if (X === x + a - 1 || (inLeg && X === x + lt - 1 && Y < cy)) tn += 1; if (X === x) tn -= 1; if (Y === yb) tn -= 1; img.px(X, Y, idx(WD, tn)); }
  for (const [X, Y] of [[x + 2, yb - b2 + 5], [x + 2, yb - b2 + 11], [x + t + r + 6, yb - 3], [x + t + r + 14, yb - 3]]) { img.px(X, Y, DP[0]); img.px(X + 1, Y, WD[1]); } }
const kneeStack = () => mk(60, 30, (img) => {
  // the strake: a long hull plank on two blocks, tarred, its lower edge fouled from below the water
  for (const x of [8, 44]) beam(img, x, 25, 7, 5, WD, 2, { seed: x });
  const sy = (i) => 19 + Math.round(Math.pow((i - 28) / 28, 2) * -2 + 2);
  for (let i = 0; i < 56; i++) for (let j = 0; j < 6; j++) img.px(2 + i, sy(i) + j, idx(BK, 2 + (j === 0 ? 2 : j === 5 ? -1 : 0) + (i === 55 ? 1 : i === 0 ? -1 : 0) + (H(i >> 2, j, 5) > 0.9 ? -1 : 0)));
  for (let i = 4; i < 56; i += 8) { img.px(2 + i, sy(i) + 2, RU[2]); img.px(2 + i, sy(i) + 3, RU[1]); }
  for (let i = 0; i < 56; i++) if (H(i >> 1, 3, 4) > 0.45) img.px(2 + i, sy(i) + 5, FS[1]);
  barnacle(img, 12, sy(10) + 4, 1); barnacle(img, 33, sy(31) + 4); barnacle(img, 47, sy(45) + 4, 1);
  // the big knee stood on the strake, and a curved futtock leant on its leg
  knee(img, 6, sy(8) - 1, 32, 20, 6, 9, 1);
  for (let k = 0; k < 14; k++) { const t0 = k / 14, t1 = (k + 1) / 14, P = (t) => [50 + Math.sin(t * 1.1) * 7 - t * 2, sy(50) - 1 - t * 15]; const [x0, y0] = P(t0), [x1, y1] = P(t1); limb(img, x0, y0, x1, y1, 4.2, 4.2, WD, 2); }
  knee(img, 40, sy(44) - 1, 14, 10, 4, 4, 2);
  sheen(img, 4, sy(4), 52, 9); salt(img, 8, sy(10) - 18, 32, 6, 0.1, 7);
});

export const ITEMS = [
  item('sf_rudder', "a barge's rudder", rudder),
  item('sf_cork_floats', 'heaped net floats', corkFloats),
  item('sf_guard_lantern', "the guard's lantern post", guardLantern),
  item('sf_cask_buoy', 'cask buoy on chocks', caskBuoy),
  item('sf_net_horse', 'net-mending horse', netHorse),
  item('sf_knee_stack', "salvaged ship's knees", kneeStack),
];

// Thorn Conservatory, FLOOR scenery part c: the potting shed's soft goods and tools (seed trays, a sack of loam, a riddle, a besom and
// trug, rolls of shading hessian) and the heating's iron (spare hot-water pipes, the stove's coke heap, a standpipe). Roster in _scenery_a.mjs.
import { E as EE, Z as ZZ } from '../deco/_brush.mjs';
import { mk, item, Shape, render, idx, H, lerp, on, spline, stroke, ribbon, blade, pot, beam, post, rod, strap, rivet, flake, loam, bricks, cane, briarLeaf,
  GN, DK, TC, TO, RU, RB, RG, FB, DT, EA, BK, WD, I, SO, DL, ZN, WP, BZ, ST, GR, CRM, FS, DP, MS } from './_scenery_kit.mjs';

// ---------------------------------------------------------------- stacked seed trays
const seedTrays = () => mk(44, 24, (img) => {
  const yb = 23;
  // two bricks under the stack
  for (const x of [5, 30]) for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) img.px(x + i, yb - 2 + j, idx(ST, 2 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i === 8 ? 1 : i === 0 ? -1 : 0)));
  // the trays: shallow deal flats stacked a little askew, each a side board with its end cleats standing proud, a dark seam between
  const T = [[3, 16, 36], [5, 12, 35], [2, 8, 36], [4, 4, 36]];
  T.forEach(([x, y, w], k) => { beam(img, x, y, w, 4, DL, 2 + (k === 3 ? 1 : 0), { seed: k + 3, hi: 1 }); for (const ex of [x, x + w - 3]) for (let j = -1; j < 4; j++) for (let i = 0; i < 3; i++) img.px(ex + i, y + j, idx(DL, 2 + (j === -1 ? 2 : i === 2 ? 1 : i === 0 ? -1 : 0) + (k === 3 ? 1 : 0)));
    for (let i = 3; i < w - 3; i++) img.px(x + i, y + 4, DL[0]); });
  // seedlings up out of the top tray: a stalk and a pair of seed leaves each, of uneven heights and spacing
  for (let i = 0, x = 9; x < 36; i++, x += 2 + Math.floor(H(i, 1, 7) * 3)) { const h = 1 + Math.floor(H(i, 2, 7) * 3); for (let j = 1; j <= h; j++) img.px(x, 3 - j + 1, GN[3]); img.px(x - 1, 3 - h, GN[4]); img.px(x + 1, 3 - h, GN[5 - (i % 2)]); }
  // a blank zinc label stuck in at one end, a dibber laid across the tray
  for (let j = 0; j < 5; j++) { img.px(36, j, ZN[j === 0 ? 5 : 4]); img.px(37, j, ZN[3]); }
  for (let i = 0; i < 9; i++) { const x = 6 + i, y = 3 - (i > 5 ? 1 : 0); img.px(x, y, WD[i < 2 ? 3 : 4]); } img.px(5, 3, WD[2]); img.px(15, 2, WD[3]);
});

// ---------------------------------------------------------------- a sack of loam
const loamSack = () => mk(32, 30, (img) => {
  const cx = 14, yb = 29;
  // the trowel stuck in the loam, its handle up at a slant (drawn first: the loam closes round its blade)
  ribbon(img, [[20, 2], [17, 9]], 2.2, (t, u, lit) => idx(WD, 3 + (lit > 0.2 ? 1 : -1))); img.px(17, 10, I[3]); img.px(16, 10, I[2]); img.px(16, 11, I[3]);
  // the loam heaped over the rolled-down collar
  loam(img, cx - 9, 12, 19, 5, { seed: 4, b: 2 });
  // the sack: hessian, slumped wide and lopsided at the foot (more to the left, where it leans), two soft creases curving down from the
  // collar; the collar rolled down in a thick band
  for (let y = 16; y <= yb; y++) { const v = (y - 16) / (yb - 16), sw = Math.sin(Math.min(1, v * 1.25) * Math.PI * 0.5), xl = cx - 8 - sw * 4.2 + (y === yb ? 1 : 0), xr = cx + 8 + sw * 2.4 - (y === yb ? 1 : 0);
    for (let x = Math.round(xl); x < Math.round(xr); x++) { const u = (x + 0.5 - xl) / (xr - xl); let t = 2 + (u < 0.1 ? -2 : u < 0.28 ? -1 : u < 0.66 ? 0 : 1); if (y === yb || (y === yb - 1 && u < 0.5)) t -= 1; img.px(x, y, idx(RB, t)); } }
  for (const [x0, bend, v1] of [[cx - 4, -3.5, 0.75], [cx + 4, 1.5, 0.55]]) for (let y = 17; y < 17 + (yb - 17) * v1; y++) { const v = (y - 17) / (yb - 17), x = Math.round(x0 + bend * v * v * 1.6); on(img, x, y, RB[0]); on(img, x + 1, y, RB[3]); }
  for (let y = 12; y < 17; y++) { const r = y - 12; for (let x = cx - 10; x < cx + 10; x++) { if (r === 0 && (x === cx - 10 || H(x >> 1, 1, 5) > 0.75)) continue; const u = (x + 0.5 - (cx - 10)) / 20; img.px(x, y, idx(RB, (r === 0 ? 3 : r === 4 ? 0 : r === 3 ? 1 : 2) + (u > 0.7 && r < 3 && r > 0 ? 1 : u < 0.12 && r > 0 ? -1 : 0))); } }
  for (const x of [cx - 5, cx + 1, cx + 6]) { img.px(x, 13, RB[1]); img.px(x, 14, RB[1]); }
  // a spill of loam at its foot on the lit side, and a crumb or two
  loam(img, cx + 9, yb + 1, 9, 3, { seed: 6 }); img.px(cx + 20, yb, SO[2]); img.px(cx + 21, yb, SO[3]);
});

// ---------------------------------------------------------------- a riddle against a heap of sifted loam
// the riddle stands on its edge leant back onto the heap, turned away from us: a tilted ellipse of mesh in a bent beech rim, the rim's depth showing
// as a band of wood down its lit side and round its foot (grain along it, the lapped joint with two copper tacks), sifted loam heaped under it
const RC = [12.5, 11.5], RU_ = [0.34, -0.94], RV = [0.94, 0.34], RA = 10.4, RB_ = 4.2, RDEP = 3;
const inEll = (x, y, ox = 0, oy = 0, sh = 0) => { const px = x + 0.5 - RC[0] - ox, py = y + 0.5 - RC[1] - oy, u = px * RU_[0] + py * RU_[1], v = px * RV[0] + py * RV[1]; return (u / (RA - sh)) ** 2 + (v / (RB_ - sh)) ** 2 <= 1; };
const inRiddle = (x, y) => inEll(x, y, 0, 0, 1.6);
const riddleHeap = () => mk(40, 24, (img) => {
  const yb = 23;
  loam(img, 10, yb + 1, 24, 9, { seed: 8, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.1) * Math.PI), 0.6) });
  for (let y = 0; y < 24; y++) for (let x = 0; x < 30; x++) {
    const front = inEll(x, y), band = !front && [1, 2, 3].some((d) => inEll(x, y, RV[0] * d * 0.9, RV[1] * d * 0.9 + d * 0.35));
    if (band) { const g = (x + y * 2) % 7 === 0; img.px(x, y, idx(WD, 3 + (x > RC[0] + 2 ? 1 : 0) - (g ? 1 : 0))); continue; }
    if (!front) continue;
    if (!inEll(x, y, 0, 0, 1.6)) { const px = x + 0.5 - RC[0], py = y + 0.5 - RC[1], l = (px * 0.6 - py * 0.8) / RA; img.px(x, y, idx(WD, 4 + (l > 0.25 ? 1 : l < -0.3 ? -1 : 0))); continue; }
    // the mesh across the hoop (3 px squares along its own axes), the loam behind it
    const px = x + 0.5 - RC[0], py = y + 0.5 - RC[1], u = px * RU_[0] + py * RU_[1], v = (px * RV[0] + py * RV[1]) * (RA / RB_), gu = Math.abs(((u % 3) + 3) % 3 - 1.5) > 1.05, gv = Math.abs(((v % 3) + 3) % 3 - 1.5) > 1.05;
    img.px(x, y, gu && gv ? I[4] : gu || gv ? I[3] : SO[0]); }
  // the lapped joint in the band and its two copper tacks
  for (const [x, y] of [[18, 14], [18, 15]]) img.px(x, y, WD[2]); img.px(19, 13, BZ[4]); img.px(19, 16, BZ[4]);
  // sifted loam heaped against the riddle's foot, fine and lighter
  for (const [x, w, h] of [[3, 12, 2], [5, 7, 3]]) for (let i = 0; i < w; i++) for (let j = 0; j < h - (i === 0 || i === w - 1 ? 1 : 0); j++) img.px(x + i, yb - j, SO[j === h - 1 ? 3 : 2]);
  // stones riddled out, in a little pile on the right
  for (const [x, y, w, h, b] of [[31, 20, 3, 3, 3], [34, 21, 3, 2, 2], [33, 18, 2, 2, 4], [36, 21, 2, 2, 3], [29, 22, 2, 1, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(ST, b + (j === 0 ? 1 : 0) - (i === 0 ? 1 : 0)));
}, { only: (x, y) => !inRiddle(x, y) });

// ---------------------------------------------------------------- a besom and a trug
const besomTrug = () => mk(44, 56, (img) => {
  const yb = 55;
  // the besom: a hazel handle leant to the wall, a head of birch twigs bound with three withy bands, flaring to the floor
  ribbon(img, [[19, 1], [15, 31]], 2.2, (t, u, lit) => idx(BK, 3 + (lit > 0.2 ? 1 : -1)));
  for (let k = 0; k < 15; k++) { const f = k / 14, x0 = 14 + f * 4, x1 = 6 + f * 18 + (H(k, 3, 2) - 0.5) * 2, y1 = yb - (H(k, 4, 2) > 0.7 ? 1 : 0);
    stroke(img, [[x0, 30], [lerp(x0, x1, 0.4), 40], [x1, y1]], (t) => idx([BK[1], BK[2], RT0, BK[3], BK[4]], 1 + (k % 3 === 0 ? 1 : 0) + (f > 0.6 ? 1 : 0) + (t > 0.85 ? 1 : 0))); }
  for (const y of [30, 34, 38]) { const hw = y === 30 ? 2.5 : y === 34 ? 3.2 : 4; for (let x = Math.round(16 - hw + (y - 30) * 0.1); x <= Math.round(16 + hw + (y - 30) * 0.25); x++) { img.px(x, y, RB[x > 17 ? 3 : 2]); img.px(x, y + 1, RB[1]); } }
  // the trug: willow boards bent into a shallow boat, a cleft chestnut rim and a hoop handle, two little feet; prunings in it
  for (let x = 23; x <= 42; x++) { const u = (x - 23) / 19, top = yb - 7, bot = yb - 2 + Math.round(-1.6 * Math.sin(u * Math.PI)) + 1; for (let y = top; y <= bot; y++) { const v = (y - top) / Math.max(1, bot - top), board = Math.floor(v * 3); img.px(x, y, idx(CRMW, 2 + (board === 0 ? 1 : 0) - (v > 0.85 ? 1 : 0) + (x > 38 ? 1 : 0) - (x < 25 ? 1 : 0) - ((y - top) % 3 === 2 ? 1 : 0))); } }
  // briar prunings in it, thorns and all, and the pruning knife's handle
  cane(img, [[26, yb - 7], [30, yb - 12], [36, yb - 13]], 1.4, 1, { gap: 4, seed: 61, side: -1 }); cane(img, [[33, yb - 7], [37, yb - 11], [42, yb - 10]], 1.2, 1, { gap: 4, seed: 62 });
  briarLeaf(img, 31, yb - 12, -2.1, 0.8, { n: 3, R: DK, b: 2 });
  for (const [x, y, c] of [[38, yb - 8, WD[3]], [39, yb - 8, WD[4]], [40, yb - 9, I[4]], [41, yb - 10, I[5]]]) img.px(x, y, c);
  for (let x = 23; x <= 42; x++) { img.px(x, yb - 7, idx(WD, x > 36 ? 4 : 3)); img.px(x, yb - 8, idx(WD, x > 36 ? 3 : 2)); }
  stroke(img, [[24, yb - 8], [26, yb - 15], [33, yb - 18], [40, yb - 15], [42, yb - 8]], (t) => WD[t > 0.5 ? 4 : 3]); stroke(img, [[25, yb - 8], [27, yb - 14], [33, yb - 17], [39, yb - 14], [41, yb - 8]], WD[2]);
  for (const x of [27, 37]) { img.px(x, yb, WD[2]); img.px(x + 1, yb, WD[3]); }
});
const RT0 = ZZ.rot[0], CRMW = [RB[1], RB[2], CRM[0], RB[3], CRM[1]];

// ---------------------------------------------------------------- rolls of shading hessian
// the hessian's coarse weave: 2 px bands, every other 4 px column a band out of step (a tone down where the threads dip)
const weave = (x, y) => (((y >> 1) + ((x >> 2) & 1)) & 1 ? -1 : 0);
const hessianRolls = () => mk(48, 40, (img) => {
  const yb = 39;
  // two rolls stood on end: round (dark west, lit east), the weave on them in 2 px bands, tied with tarred twine; the dark core at the top
  const roll = (x, w, top) => { for (let y = top; y <= yb; y++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = 2 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u < 0.65 ? 0 : 1); if (y === top) t += 1; else t += weave(x + i, y); if (y === yb) t -= 1; img.px(x + i, y, idx(RB, t)); }
    for (let i = 2; i < w - 2; i++) img.px(x + i, top, i === Math.floor(w / 2) || i === Math.floor(w / 2) - 1 ? DT[0] : RB[3]);
    for (const ty of [top + 6, yb - 7]) for (let i = 0; i < w; i++) img.px(x + i, ty, DT[i > w * 0.6 ? 2 : 1]); };
  roll(3, 10, 3); roll(13, 9, 9);
  // the loose outer end of the short roll lifting off its lit side: a flap of cloth curling out, its cut edge frayed into hanging threads
  for (let j = 0; j < 13; j++) { const x0 = 22 + Math.round(Math.sin(j / 12 * 1.6) * 3), w = j < 2 ? 1 : 2; for (let i = 0; i < w; i++) img.px(x0 + i, 11 + j, idx(RB, (i === w - 1 ? 3 : 2) + weave(x0 + i, 11 + j))); }
  for (const [x, y, l] of [[25, 24, 3], [24, 24, 2], [26, 23, 2]]) for (let j = 0; j < l; j++) img.px(x, y + j, j === l - 1 ? RB[1] : RB[2]);
  // one lying, its end to us: the spiral of the rolled cloth, the weave along it, a loose length slumped off it to a frayed end on the floor
  for (let x = 22; x <= 46; x++) { for (let y = yb - 10; y <= yb; y++) { const v = (y - (yb - 10)) / 10; let t = 2 + (v < 0.18 ? 1 : v < 0.45 ? 0 : v < 0.8 ? -1 : -2); t += weave(y, x); img.px(x, y, idx(RB, t)); } }
  for (let y = yb - 10; y <= yb; y++) for (let x = 40; x <= 47; x++) { const dx = x + 0.5 - 43.2, dy = y + 0.5 - (yb - 4.6), d = Math.hypot(dx, dy * 1.05); if (d > 5.6) continue; const a = Math.atan2(dy, dx), ring = Math.floor((d + (a + Math.PI) / (2 * Math.PI) * 1.6) / 1.6);
    img.px(x, y, d < 1.2 ? DT[0] : idx(RB, (ring % 2 ? 1 : 3) + (dx > 1 && dy < 0 ? 1 : 0) - (dx < -2 ? 1 : 0))); }
  for (const x of [27, 35]) for (let y = yb - 10; y <= yb; y++) img.px(x, y, DT[y < yb - 7 ? 2 : 1]);
  // the slumped loose length: over the lying roll's top and down its front to the floor, its cut end fringed with loose threads
  for (let x = 28; x <= 37; x++) { const sag = x > 34 ? 0 : Math.round(Math.sin(((x - 28) / 7) * Math.PI) * 0.8); img.px(x, yb - 11 + sag, RB[3]); img.px(x, yb - 10 + sag, idx(RB, 2 + weave(x, yb - 10))); }
  for (let y = yb - 10; y <= yb - 2; y++) for (let i = 0; i < 3; i++) img.px(35 + i, y, idx(RB, (i === 2 ? 3 : i === 0 ? 1 : 2) + weave(35 + i, y)));
  for (const [x, l] of [[35, 2], [36, 1], [37, 2], [38, 1]]) for (let j = 0; j < l; j++) img.px(x + (j && x > 36 ? 1 : 0), yb - 1 + j, j ? RB[1] : RB[2]);
  // a hank of tarred twine at the foot of the standing rolls
  for (let x = 1; x < 9; x++) { const h = x < 2 || x > 7 ? 1 : 2; for (let j = 0; j < h; j++) img.px(x, yb - j, DT[j === h - 1 ? 2 : 1]); } for (const x of [3, 6]) img.px(x, yb - 2, DT[3]);
});

// ---------------------------------------------------------------- spare hot-water pipes
function pipeEnd(img, cx, cy, r, o = {}) { // a cast-iron pipe seen end-on: the bore dark, the wall lit on its upper right, rust on it
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = ((x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8) / r;
    if (d < r - 1.6) img.px(x, y, d < r - 2.6 ? DP[0] : DP[1]); else img.px(x, y, H(x >> 1, y >> 1, o.seed ?? 1) > 0.78 ? RU[1 + (l > 0 ? 1 : 0)] : idx(I, 1 + (l > 0.4 ? 2 : l > 0 ? 1 : 0))); } }
const pipeStack = () => mk(68, 24, (img) => {
  const yb = 23;
  // bearers and a pyramid of pipe ends (the sockets toward us), black paint gone to rust
  for (const x of [2, 22]) beam(img, x, yb - 2, 8, 3, DL, 2, { seed: x });
  for (const [x, y, r] of [[6, 16.5, 4.5], [15, 16.5, 4.5], [24, 16.5, 4.5], [10.5, 8.8, 4.5], [19.5, 8.8, 4.5], [15, 1.5 + 3.6, 3.6]]) pipeEnd(img, x, y, r, { seed: x * 7 + y });
  // a long pipe lying along the floor, its socket to the left, banded top to bottom; a bend and a tee lying on it
  for (let x = 30; x <= 66; x++) { const sock = x < 36, h = sock ? 7 : 5, top = yb - h + 1; for (let y = top; y <= yb; y++) { const v = (y - top) / (h - 1); let t = 2 + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.8 ? 0 : -1); if (x === 35 || x === 66) t -= 1; if (H(x >> 1, y >> 1, 3) > 0.84) { img.px(x, y, RU[1 + (v < 0.4 ? 1 : 0)]); continue; } img.px(x, y, idx(I, t - 1)); } }
  // the bend: a quarter turn, socket up
  ribbon(img, [[44, yb - 6], [44, yb - 10], [47, yb - 13], [52, yb - 13]], 5, (t, u, lit) => idx(I, 1 + (lit > 0.2 ? 2 : lit < -0.3 ? 0 : 1)));
  for (let j = 0; j < 7; j++) for (let i = 0; i < 2; i++) img.px(52 + i, yb - 16 + j, idx(I, 1 + (j === 0 ? 2 : i === 1 ? 1 : 0)));
  // the tee: a short run with its branch up
  for (let x = 56; x <= 64; x++) for (let y = yb - 9; y <= yb - 5; y++) img.px(x, y, idx(I, 1 + (y === yb - 9 ? 2 : y === yb - 5 ? -1 : 0) + (x === 64 ? 1 : 0)));
  for (let y = yb - 13; y < yb - 9; y++) for (let x = 58; x <= 62; x++) img.px(x, y, idx(I, 1 + (y === yb - 13 ? 2 : x === 62 ? 1 : x === 58 ? -1 : 0)));
  for (const [x, y] of [[47, yb - 12], [48, yb - 12], [59, yb - 8], [41, yb - 3], [42, yb - 3]]) img.px(x, y, RU[2]);
});

// ---------------------------------------------------------------- the stove's coke heap
// coke in lumps: small rounded clusters laid from the back of the heap to the front, each lit on its upper right and dark at its foot, a
// pit or two in the bigger ones (coke is porous), on the stone ramp (it is grey, matte)
function lumps(img, x0, x1, top, yb, seed, b = 2) { const R = ST;
  for (let y = 0, k = 0; y <= yb + 2; y += 1.6) for (let x = x0 + (k % 2) * 1.3; x < x1; x += 2.6 + H(k, seed, 1) * 1.2, k++) { const jx = x + (H(k, seed, 2) - 0.5) * 1.2, jy = y + (H(k, seed, 3) - 0.5); if (jy < top(jx) || jy > yb) continue;
    const rx = 1.3 + H(k, seed, 4) * 0.9, ry = 1.1 + H(k, seed, 5) * 0.5, bb = b + (H(k, seed, 6) > 0.8 ? 1 : H(k, seed, 6) < 0.15 ? -1 : 0);
    for (let py = Math.floor(jy - ry); py <= Math.ceil(jy + ry); py++) for (let px = Math.floor(jx - rx); px <= Math.ceil(jx + rx); px++) { const dx = (px + 0.5 - jx) / rx, dy = (py + 0.5 - jy) / ry; if (dx * dx + dy * dy > 1 || py > yb) continue;
      const l = dx * 0.6 - dy * 0.8; img.px(px, py, idx(R, bb + (l > 0.45 ? 1 : l < -0.45 ? -1 : 0))); }
    if (rx > 1.8) img.px(Math.floor(jx), Math.floor(jy), R[Math.max(0, bb - 2)]); } }
const cokeHeap = () => mk(46, 34, (img) => {
  const yb = 33;
  // the stoker's shovel stuck in the heap: a D-handled ash shaft, the iron blade half buried (drawn first: the coke closes round it)
  ribbon(img, [[33, 4], [27, 19]], 2, (t, u, lit) => idx(WD, 3 + (lit > 0.2 ? 1 : -1)));
  stroke(img, [[31, 4], [32, 1], [35, 1], [36, 4], [34, 5]], WD[4]); stroke(img, [[32, 3], [34, 3]], WD[2]);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) img.px(23 + i + Math.floor(j * 0.4), 19 + j, idx(I, 2 + (j === 0 ? 1 : 0) + (i === 5 ? 1 : i === 0 ? -1 : 0)));
  // the bunker's front: two old boards across between short posts, the coke heaped up behind and over it
  const top = (x) => 13 + Math.pow(Math.abs(x - 20) / 20, 1.6) * 14;
  lumps(img, 2, 42, top, yb - 6, 5, 2);
  for (const [y, h, sd] of [[yb - 7, 4, 3], [yb - 3, 4, 4]]) beam(img, 3, y, 32, h, DL, 2, { seed: sd, hi: 1 });
  for (const x of [2, 34]) post(img, x, yb - 9, 3, 10, DL, 2, { grain: false });
  // coke spilt over the low end onto the floor, a few lumps rolled clear, a pinch of grey ash under the front board
  lumps(img, 36, 45, (x) => yb - 7 + (x - 36) * 0.9, yb, 9, 2);
  for (let x = 6; x < 30; x++) if (H(x >> 1, 2, 7) > 0.55) img.px(x, yb, ST[3]);
});

// ---------------------------------------------------------------- a standpipe and pail
const standpipe = () => mk(30, 42, (img) => {
  const yb = 41, px0 = 7;
  // the drain grating it stands on: cast bars, slots between
  for (let x = 2; x < 28; x++) { img.px(x, yb - 1, x % 3 === 1 ? DP[0] : I[3]); img.px(x, yb, x % 3 === 1 ? DP[0] : I[1]); }
  // the standpipe: an iron pipe on a cast foot flange, a hook for the can, a brass bib tap at the top, crutch handle up and spout down
  rod(img, px0 + 1, yb - 2, px0 + 1, 6, I, 2, 3); for (let i = -2; i < 5; i++) { img.px(px0 + i, yb - 2, I[i > 2 ? 4 : 3]); img.px(px0 + i, yb - 3, I[2]); }
  for (const [x, y] of [[px0 + 3, 16], [px0 + 4, 16], [px0 + 5, 17], [px0 + 5, 18], [px0 + 4, 19]]) img.px(x, y, I[3]);
  for (let x = px0; x < px0 + 9; x++) { img.px(x, 6, BZ[x > px0 + 5 ? 5 : 4]); img.px(x, 7, BZ[3]); }
  for (let y = 8; y < 11; y++) { img.px(px0 + 7, y, BZ[3]); img.px(px0 + 8, y, BZ[4]); }
  for (let x = px0 + 1; x < px0 + 6; x++) img.px(x, 3, BZ[x > px0 + 3 ? 5 : 4]); for (let y = 4; y < 6; y++) img.px(px0 + 3, y, BZ[3]);
  img.px(px0 + 8, 13, EE.water[3]);                                              // a drip falling from the spout
  // the pail under the tap: galvanised, tapered, a rolled rim and two pressed ribs, a wire bail raised
  const cx = 18, top = yb - 13;
  for (let y = top; y < yb - 1; y++) { const v = (y - top) / (yb - 2 - top), hw = lerp(7, 5.5, v); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = 4 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u < 0.62 ? 0 : 1); if (y === top + 4 || y === top + 9) t += 1; if (y === top + 5 || y === top + 10) t -= 1; img.px(x, y, idx(ZN, t)); } }
  for (let x = cx - 8; x < cx + 8; x++) { img.px(x, top, ZN[x > cx + 2 ? 6 : 5]); img.px(x, top + 1, ZN[3]); }
  stroke(img, [[cx - 7, top + 1], [cx - 6, top - 4], [cx, top - 6], [cx + 6, top - 4], [cx + 7, top + 1]], (t) => I[t > 0.5 ? 4 : 3]);
  for (const x of [cx - 8, cx + 7]) { img.px(x, top + 1, ZN[2]); img.px(x, top + 2, ZN[3]); }
});

export const ITEMS = [
  item('sf_seed_trays', 'Seed trays: shallow deal flats stacked a little askew on two bricks, their end cleats standing proud, seedlings of uneven heights up in the top one, a dibber laid across it and a blank zinc label stuck in', seedTrays),
  item('sf_loam_sack', 'A sack of loam: hessian slumped wide at its foot, the collar rolled down in a thick band, loam heaped over it with a trowel stuck in, a spill of loam at its foot (70 cm)', loamSack),
  item('sf_riddle_heap', 'A riddle stood on its edge and leant back on a heap of sifted loam, turned away so its bent beech rim shows as a band (a lapped joint, copper tacks), wire mesh across the hoop with the loam seen through it, stones riddled out in a little pile', riddleHeap),
  item('sf_besom_trug', 'A birch besom leant to the wall (1.4 m), its head bound with three withy bands, and a Sussex trug of willow boards in a cleft-chestnut rim with a hoop handle, holding briar prunings and a pruning knife', besomTrug),
  item('sf_hessian_rolls', 'Rolls of coarse shading hessian (the weave in 2 px bands): two stood on end tied with tarred twine, the loose outer end lifting off one and fraying, one lying with the spiral of its rolled cloth to us and a loose length slumped over it to a fringed end; a hank of twine', hessianRolls),
  item('sf_pipe_stack', 'Spare hot-water pipes: a pyramid of cast-iron pipes on bearers with their sockets to us, a long one lying along the floor, a bend and a tee lying on it; black paint gone to rust', pipeStack),
  item('sf_coke_heap', 'The stove\'s coke heap: grey porous coke in lumps heaped in a bunker behind two old boards between short posts, spilling over its low end onto the floor, a D-handled stoker\'s shovel stuck in it with its blade half buried', cokeHeap),
  item('sf_standpipe', 'A standpipe and pail: a slim iron pipe on a cast foot over a drain grating, a can hook, a brass bib tap at 37 with its crutch handle up and spout down, a drip falling; a galvanised pail with ribs and its bail raised under it', standpipe),
];

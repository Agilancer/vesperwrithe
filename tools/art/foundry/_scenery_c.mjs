// The Foundry scenery, FLOOR builder, part c: stores and the moulding of a bell's skin (firebrick, sand, the crown pattern, the mortars
// cast between bells, broken cope, the wax letters, tin, the straw-and-dung bin). Roster and conventions at the top of _scenery_a.mjs.
import { Img, E, mk, item, beam, post, member, rod, ringFace, ball, rivet, nail, strap, bell, bellHW, brick, heap, stain, step, over, on, run, grid,
  H, idx, clamp, OL, BZ, VG, I, WD, DP, FL, BK, LS, CR, FS, EA, DT, RG, RB, GB, BT, FB, LM, SD, BS, TN, CU, GR, SW, LE, VB } from './_scenery_kit.mjs';
import * as K from './_large_kit.mjs';

// ---------------------------------------------------------------- sf_firebrick_crib
// firebricks hacked to dry: courses of stretchers (long faces) and of headers (ends toward us) in turn, open joints that show the
// dark bricks behind (a crib breathes), every brick its own width and mottle; the top course half taken; two old furnace bricks laid on
// it, their faces run with dark glaze; a broken half at the foot
function firebrickCrib() { return mk(48, 31, (img) => {
  const yb = 30;
  for (const x of [5, 33]) for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) img.px(x + i, yb - 2 + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === 6 ? 1 : 0) - (i === 0 || j === 2 ? 1 : 0)));
  beam(img, 2, yb - 4, 41, 2, { seed: 3, b: 3 });
  const C = [
    ['s', yb - 7, 3, 42, [[3, 9], [13, 10], [24, 8], [33, 9]]],
    ['h', yb - 10, 3, 42, [[3, 4], [9, 4], [15, 4], [22, 4], [28, 4], [35, 4], [40, 2]]],
    ['s', yb - 13, 3, 42, [[3, 5], [9, 9], [19, 10], [30, 8], [39, 3]]],
    ['h', yb - 16, 4, 41, [[4, 4], [11, 4], [17, 4], [23, 4], [30, 4], [36, 4]]],
    ['s', yb - 19, 3, 23, [[3, 9], [13, 10]]],
  ];
  C.forEach(([kind, y, x0, x1, bs], k) => {
    for (let j = 0; j < 3; j++) for (let x = x0; x < x1; x++) img.px(x, y + j, kind === 'h' ? (j === 0 ? FB[1] : FB[0]) : FB[0]);   // the dark behind
    bs.forEach(([x, w], n) => brick(img, x, y, w, 3, { seed: k * 11 + n * 3 + 1, b: kind === 'h' ? 2 + ((n + k) % 3 === 0 ? 1 : 0) : 3 - ((n * 5 + k) % 4 === 0 ? 1 : 0), hi: kind === 'h' ? 1 : 1,
      chip: H(k, n, 3) > 0.72 ? [[Math.max(0, w - 3), 0]] : [] }));
  });
  // two old furnace bricks: sooted, their faces run with dark glaze, a sheen on the glass
  const old = (x, y, w, s) => { brick(img, x, y, w, 3, { seed: s, b: 2 }); for (let i = 0; i < w; i++) { if (H(i >> 1, 1, s) < 0.6) img.px(x + i, y, BT[2 + (i > w * 0.6 ? 1 : 0)]); if (H(i, 2, s) < 0.3) img.px(x + i, y + 1, BT[1]); }
    img.px(x + w - 3, y, LS[4]); img.px(x, y + 1, DP[1]); img.px(x, y + 2, DP[1]); };
  old(24, yb - 19, 9, 41); old(30, yb - 22, 10, 43);
  // a broken half brick on the floor, its fracture rough
  brick(img, 43, yb - 2, 4, 3, { seed: 51, b: 2 }); img.px(43, yb - 2, FB[1]); img.px(43, yb - 1, FB[2]);
}); }

// ---------------------------------------------------------------- sf_sand_heap
function sandHeap() { return mk(56, 32, (img) => {
  const yb = 31;
  // the heap of fresh moulding sand, steep where it was thrown against, a long slope where it ran; damp and darker at its foot
  heap(img, 2, yb, 40, 17, { R: SD, b: 2, seed: 5, prof: (u) => u < 0.42 ? Math.pow(u / 0.42, 0.7) : Math.pow(1 - (u - 0.42) / 0.58, 1.3) });
  for (let x = 2; x < 42; x++) for (let j = 0; j < 2; j++) on(img, x, yb - j, step(img.get(x, yb - j), -1));
  // the riddled-out stones and clay lumps in a little pile apart
  for (const [x, y, w, h, R, b] of [[45, yb - 2, 4, 3, GR, 2], [49, yb - 2, 3, 3, LM, 3], [47, yb - 4, 3, 2, GR, 3], [51, yb - 1, 3, 2, BT, 2], [44, yb - 1, 2, 2, LM, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 ? 1 : 0)));
  // the shovel stuck in near the crest, its D grip up
  rod(img, 21, yb - 12, 27, 3, 0.9, { R: WD, b: 3 });
  for (let j = 0; j < 4; j++) { img.px(26 + Math.round(j * 0.5), j, WD[j === 0 ? 4 : 3]); } for (let i = 0; i < 5; i++) img.px(25 + i, 0, WD[4]); img.px(29, 1, WD[3]); img.px(29, 2, WD[3]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) img.px(18 + i, yb - 13 + j, idx(I, 2 + (j === 0 ? 2 : 0) + (i === 4 ? 1 : 0) - (i === 0 ? 1 : 0)));
  heap(img, 16, yb - 12, 9, 2, { R: SD, b: 2, seed: 8 });
  // sand thrown off the heap's foot, a few lumps on it
  heap(img, 40, yb, 8, 2, { R: SD, b: 1, seed: 11 });
}); }

// ---------------------------------------------------------------- sf_rope_reel
// the hemp for the cope lifts on its reel: a drum between two flanges (seen edge-on), its iron axle in the V notches of two footed
// posts, a crank at the left; the rope wound full at one end, run down toward the other where the drum's oak shows, its end paid out
// to a loose coil on the floor
function ropeReel() { return mk(48, 36, (img) => {
  const yb = 35, ay = yb - 21;
  for (const [x, s] of [[5, 0], [35, 1]]) { beam(img, x - 3, yb - 2, 10, 3, { seed: x, b: 2 + s }); post(img, x, ay - 1, 4, yb - ay - 1, { seed: x + 1 });
    img.px(x + 1, ay - 1, WD[1]); img.px(x + 2, ay - 1, WD[1]); member(img, x - 2, yb - 3, x, yb - 9, 2, { b: 2, grain: false }); member(img, x + 6, yb - 3, x + 4, yb - 9, 2, { b: 3, grain: false }); }
  rod(img, 1, ay, 42, ay, 1.1, { R: I, b: 2 });
  for (let j = 0; j < 7; j++) { img.px(1, ay + j, I[2]); img.px(2, ay + j, I[2 + (j === 0 ? 1 : 0)]); } rod(img, 0, ay + 7, 3, ay + 7, 1, { R: WD, b: 3 });
  // the drum's oak barrel, then the rope over it
  for (let x = 12; x < 32; x++) for (let y = ay - 4; y <= ay + 4; y++) { const v = (y + 0.5 - ay) / 4.5; img.px(x, y, idx(WD, 2 + (v < -0.5 ? 2 : v < 0 ? 1 : v > 0.6 ? -1 : 0))); }
  const full = (x) => x < 23 ? 8 : x < 26 ? 7 : x < 28 ? 6 : 0;
  for (let x = 12; x < 30; x++) { const r = full(x); if (!r) continue; const ph = (x + (H(x >> 2, 1, 3) < 0.3 ? 1 : 0)) & 1;
    for (let y = ay - r; y <= ay + r; y++) { const v = (y + 0.5 - ay) / (r + 0.5), lt = -v * 0.8 + Math.sqrt(Math.max(0, 1 - v * v)) * 0.45, w = (x - 12) >> 1, i = (x - 12) & 1;
      let t = 2 + (lt > 0.7 ? 2 : lt > 0.3 ? 1 : lt < -0.35 ? -1 : 0) - (i === 1 ? 1 : 0) - (((y + w * 2 + ph) & 3) === 0 ? 1 : 0); img.px(x, y, idx(RG, t)); } }
  // the flanges edge-on
  for (const [x, s] of [[9, 0], [32, 1]]) for (let y = ay - 10; y <= ay + 10; y++) { const e = Math.abs(y - ay); for (let i = 0; i < 3; i++) { if (e === 10 && i !== 1) continue; img.px(x + i, y, idx(WD, 3 + (y < ay - 6 ? 1 : 0) + (i === 2 ? 1 : i === 0 ? -1 : 0) - (y > ay + 7 ? 1 : 0))); } }
  // the paid-out end: off the drum's foot, down, and coiled on the floor
  for (let k = 0; k < 9; k++) { const x = 28 + Math.round(k * 0.4), y = ay + 6 + k; img.px(x, y, RG[2 + ((k & 1) ? 0 : 1)]); img.px(x + 1, y, RG[1]); }
  for (const [cx, cy, rx] of [[37, yb - 1, 8], [36, yb - 2, 7], [38, yb - 3, 6]]) for (let x = cx - rx; x <= cx + rx; x++) { img.px(x, cy, idx(RG, 2 + (x > cx + 2 ? 1 : 0) + (((x - cx) & 1) ? 0 : -1))); }
  for (let x = 31; x < 33; x++) img.px(x, yb - 3, RG[2]);
}); }

// ---------------------------------------------------------------- sf_mortars
// bell founders cast mortars between bells: SQUAT bronze mortars, wider than they are tall, on a short foot ring, the body flaring out to a
// thick everted lip, girdled by three cast bands (fillets) and with two square lugs; the big one stands on an oak block (end grain on top),
// its iron pestle leant in it; a small one on the floor at the block's foot. Dull from the sand: the bright step only on the lip's crest
function mortar(img, cx, yb, h, rFoot, rLip, bands, o = {}) { const b = o.b ?? 2;
  for (let j = 0; j < h; j++) { const y = yb - j, v = j / (h - 1); let hw = j < 2 ? rFoot : rFoot + (rLip - 1.5 - rFoot) * Math.pow((j - 2) / (h - 4), 1.6); if (j >= h - 2) hw = rLip;
    const x0 = Math.round(cx - hw), x1 = Math.round(cx + hw), band = bands.includes(j), lip = j >= h - 2;
    for (let X = x0; X < x1; X++) { const u = (X + 0.5 - x0) / (x1 - x0); let t = b + K.metalTone(u); if (band) t = b + (u > 0.55 && u < 0.9 ? 2 : u < 0.15 ? -1 : 1); else if (bands.includes(j + 1)) t -= 1; if (lip) t = j === h - 1 ? b + (u > 0.5 ? 2 : 1) : b + (u > 0.6 ? 1 : 0) - 1; if (j === 0) t -= 1;
      img.px(X, y, idx(BZ, clamp(t, 0, 4))); } }
  // the mouth: the inside's far wall seen over the lip, dark, its rim lit
  const ty = yb - h + 1; for (let X = Math.round(cx - rLip) + 2; X < Math.round(cx + rLip) - 2; X++) { img.px(X, ty, BZ[1]); }
  // the lugs: square blocks cast on at the lip's foot, lit on top
  for (const s2 of [-1, 1]) { const lx = Math.round(cx + s2 * (rLip - 1)) - (s2 < 0 ? 2 : 0); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(lx + i, ty + 3 + j, BZ[j === 0 ? 3 : s2 > 0 && i === 2 ? 3 : 1]); }
  return ty; }
function mortars() { return mk(50, 30, (img) => {
  const yb = 29;
  // the oak block: a short length of trunk, end grain on top, the bark ragged down its sides
  K.oak(img, 4, yb - 9, 26, 10, { b: 2, seed: 7, vert: false, knots: 1, check: false }); for (let x = 5; x < 29; x++) img.px(x, yb - 9, WD[x > 22 ? 4 : 3]); K.contact(img, 4, 29, yb + 1, { run: 3 });
  const top = mortar(img, 17, yb - 10, 13, 6.5, 13, [4, 7, 10]);
  // the pestle: an iron bar leant from the mouth's west side out over the east lip, its knob lit
  K.bar(img, 12, top + 3, 30, top - 9, 2, I, 3); K.rc(img, 29, top - 11, 3, 3, I[3]); img.px(31, top - 11, I[5]);
  // the small one on the floor at the block's east end, squatter still, one band
  mortar(img, 40, yb, 8, 3.5, 7, [3, 5], { b: 2 }); K.contact(img, 33, 47, yb + 1, { run: 2 });
}); }

// ---------------------------------------------------------------- sf_cope_sherds
// broken pieces of a fired loam cope (the outer mould, knocked off a bell after the pour): curved shells two fingers thick, each showing
// its burnt brown outer face, its broken edges (the section's two tones) and, where it lies on its back, the BUFF inner face that took the
// bell's skin, smooth and fired pale, a cast wire's groove across it. One big shell stands on edge like a dish, two lie, crumbs between
function copeSherds() { return mk(48, 26, (img) => {
  const yb = 25, BUFF = [E.lampstone[2], E.lampstone[3], E.lampstone[4], E.lampstone[5]];
  // a shell (a part of a dome): seen in section, an arc of thickness th from angle a0 to a1 about (cx, cy) radius r; inner (concave) face
  // shows when `open`
  const shell = (cx, cy, r, th, a0, a1, open, seed) => {
    for (let y = Math.floor(cy - r - th); y <= yb; y++) for (let x = Math.floor(cx - r - th); x <= cx + r + th; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (a < a0 || a > a1) continue;
      if (d > r + th || d < (open ? 0 : r)) continue; const edge = a < a0 + 0.12 || a > a1 - 0.12;
      if (d >= r) { const l = (dx * 0.62 - dy * 0.78) / (d || 1); img.px(x, y, edge ? LM[1] : idx(LM, 2 + (l > 0.4 ? 1 : l < -0.5 ? -1 : 0) + (K.vn(x * 0.4, y * 0.4, seed) > 0.68 ? -1 : 0))); }
      else if (open) { const v = (r - d) / r; if (v > 0.5 || dy < r * 0.25) continue; img.px(x, y, BUFF[clamp(3 - Math.floor(v * 6) + (dx > 0 ? 0 : -1), 0, 3)]); } } };
  // the big shell on edge: a deep arc, its inner face toward us and up, a wire's groove across it
  shell(17, yb - 15, 14, 4, Math.PI * 0.12, Math.PI * 0.8, true, 3);
  for (let a = Math.PI * 0.2; a < Math.PI * 0.74; a += 0.03) { const X = Math.round(17 + Math.cos(a) * 10), Y = Math.round(yb - 15 + Math.sin(a) * 10); if (img.a(X, Y)) img.px(X, Y, E.lampstone[2]); }
  for (let x = 2; x < 33; x++) if (!img.a(x, yb)) img.px(x, yb, LM[1]);
  // a shell lying on its back, shallow, its buff inside catching the light
  shell(39, yb - 8, 9, 3, Math.PI * 0.2, Math.PI * 0.78, true, 5);
  // a small piece upside down (only its burnt outer face), and crumbs of loam
  shell(31, yb + 3, 6, 2, -Math.PI * 0.95, -Math.PI * 0.4, false, 7);
  for (const [x, y, c] of [[26, yb, 2], [27, yb, 3], [44, yb, 2], [46, yb, 1], [34, yb, 2]]) img.px(x, y, LM[c]);
  K.contact(img, 2, 46, yb + 1, { run: 2 });
}); }

// ---------------------------------------------------------------- sf_wax_bench
// the inscription bench: an oak trestle table (top 34) with a cake of wax, strips cut off it, the letter stamps (pear-wood blocks
// with a knob, one on its back showing a sunk cell, never a legible letter), the knife, an earthen pot of wax gone cold with a spatula in it;
// a crock under the table with a cloth tied over
function waxBench() { return mk(58, 46, (img) => {
  const yb = 45, top = yb - 33;
  for (const [x, s] of [[6, 0], [43, 1]]) { member(img, x + 3, top + 3, x, yb + 1, 3, { b: 2 + s, seed: x }); member(img, x + 6, top + 3, x + 9, yb + 1, 3, { b: 2 + s, seed: x + 1 }); }
  beam(img, 9, yb - 12, 40, 2, { b: 2, seed: 7 });
  beam(img, 1, top, 56, 4, { seed: 3, checks: [[34, 2, 6]] });
  // the cake of wax, strips sliced off its right end in steps
  for (let j = 0; j < 5; j++) for (let i = 0; i < 14; i++) { if (i > 9 && j < (i - 9)) continue; let t = 3 + (j === 0 || (i > 9 && j === i - 9) ? 1 : 0) + (i === 13 ? 1 : 0) - (i === 0 ? 1 : 0) - (j === 4 ? 1 : 0); img.px(3 + i, top - 5 + j, idx(LS, t)); }
  // strips laid loose, each its own length
  for (const [x, y, w] of [[19, 1, 9], [21, 2, 7], [18, 3, 12]]) for (let i = 0; i < w; i++) { img.px(x + i, top - y, LS[i === w - 1 ? 5 : 4]); }
  for (let i = 0; i < 11; i++) img.px(18 + i, top - 4 + 4, LS[2]);
  // the stamps: a block with a knob, and one laid on its back
  grid(img, 32, top - 6, ['.kk.', '.Kd.', 'llll', 'bccl', 'bccl', 'dddd'], { k: WD[4], K: WD[3], d: WD[2], l: WD[5], c: WD[4], b: WD[3] });
  grid(img, 37, top - 3, ['lllll', 'bdDcl', 'bbccc'], { l: WD[5], c: WD[4], b: WD[3], d: WD[1], D: WD[2] });
  // the knife
  for (let i = 0; i < 4; i++) img.px(43 + i, top - 1, WD[3 - (i === 0 ? 1 : 0)]); for (let i = 0; i < 5; i++) img.px(47 + i, top - 1, I[i > 3 ? 4 : 3]); img.px(47, top - 2, I[2]);
  // the pot: an earthen belly, a rolled rim, cold wax in its mouth and the spatula
  rod(img, 52, top - 9, 55, top - 15, 0.7, { R: WD, b: 3 });
  for (const [j, hw] of [[0, 3.5], [1, 3], [2, 3.5], [3, 4.5], [4, 4.5], [5, 4.5], [6, 4], [7, 3]]) { for (let x = Math.round(52 - hw); x < Math.round(52 + hw); x++) { const u = (x + 0.5 - 52) / hw; img.px(x, top - 8 + j, idx(BT, 3 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 7 ? 1 : 0) - (j === 1 ? 1 : 0))); } }
  for (let x = 50; x < 54; x++) img.px(x, top - 8, LS[x > 51 ? 4 : 3]);
  // the crock under the table, a cloth over it
  for (let j = 0; j < 9; j++) { const hw = 5 - (j < 2 ? 1 : 0) - (j > 7 ? 1 : 0); for (let x = Math.round(27 - hw); x < Math.round(27 + hw); x++) { const u = (x + 0.5 - 27) / hw; img.px(x, yb - 8 + j, idx(BT, 2 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) - (j === 8 ? 1 : 0))); } }
  for (let x = 21; x < 33; x++) { img.px(x, yb - 9, idx(GB, x > 29 ? 2 : 1)); if (x === 21 || x === 32 || x === 25) img.px(x, yb - 8, GB[0]); }
  for (let x = 22; x < 32; x++) img.px(x, yb - 7, RB[1]);
}); }

// ---------------------------------------------------------------- sf_tin_barrow
// a two-man hand-barrow (no wheel): two poles, worn thin and round at the four handles, a slatted deck, stub feet; tin bars on it,
// dull pale grey, laid along and staggered, a smelter's dent in each end; a rope sling round the load
function tinBarrow() { return mk(62, 20, (img) => {
  const yb = 19, py = yb - 6;
  for (let x = 1; x < 61; x++) { const handle = x < 10 || x > 51; for (let j = 0; j < 3; j++) { if (handle && j === 2) continue; img.px(x, py + j, idx(WD, 3 + (j === 0 ? (handle ? 1 : 2) : j === (handle ? 1 : 2) ? -1 : 0) + (x === 60 ? 1 : 0) - (x === 1 ? 1 : 0))); } }
  for (const x of [14, 44]) for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) img.px(x + i, py + 3 + j, idx(WD, 3 + (i === 2 ? 1 : i === 0 ? -1 : 0) - (j === 3 ? 1 : 0)));
  for (let x = 11; x < 51; x++) img.px(x, py - 1, (x - 11) % 6 === 5 || x === 24 ? WD[1] : WD[x > 40 ? 4 : 3]);
  const bar = (x, y, w, s) => { for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { let t = 1 + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 ? 1 : 0); if (j === 0 && i > w * 0.55 && i < w - 1) t = 3; if (H((x + i) >> 2, y + j, s) < 0.15 && j === 1) t -= 1; img.px(x + i, y + j, idx(TN, t)); } img.px(x + w - 3, y + 1, TN[0]); };
  bar(12, py - 4, 18, 1); bar(31, py - 4, 18, 2); bar(16, py - 7, 17, 3); bar(34, py - 7, 13, 4); bar(22, py - 10, 16, 5);
  for (let j = 0; j < 9; j++) img.px(28, py - 10 + j, idx(RB, 2 + (j & 1)));
}); }

// ---------------------------------------------------------------- sf_dung_bin
// an open bin of rough boards for the straw and dung that go into the loam: corner posts standing proud, a board broken out of the
// front so the straw bulges through, the heap over the rim, a fork stuck in it
function dungBin() { return mk(40, 36, (img) => {
  const yb = 35, top = yb - 19;
  // the fork: ash shaft, three iron tines down in the heap
  rod(img, 26, top - 2, 31, 1, 0.9, { R: WD, b: 3 });
  // the heap over the rim: straw tufts (strokes along the fall, lit tips) with dark clumps of dung through it
  heap(img, 4, top + 1, 30, 8, { R: SW, b: 2, seed: 6, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.6) });
  for (let k = 0; k < 9; k++) { const x = 6 + Math.floor(H(k, 1, 4) * 26), y = top - Math.floor(H(k, 2, 4) * 5); if (img.a(x, y) && img.a(x + 1, y + 1)) { img.px(x, y, BT[1]); img.px(x + 1, y, BT[2]); img.px(x, y + 1, BT[0]); img.px(x + 1, y + 1, BT[1]); } }
  for (let k = 0; k < 10; k++) { const x = 5 + Math.floor(H(k, 5, 4) * 28), y = top - 1 - Math.floor(H(k, 6, 4) * 4); if (img.a(x, y)) { img.px(x, y - 1, SW[4]); img.px(x + 1, y - 2, SW[3]); } }
  for (let j = 0; j < 4; j++) { img.px(27 + (j > 1 ? 1 : 0), top - 2 + j, I[3]); img.px(25, top - 1 + j, I[2]); img.px(30, top - 1 + j, I[2]); }
  // the bin: four boards laid on edge between corner posts, the third broken out, the straw through it
  for (let k = 0; k < 4; k++) { const y = top + 1 + k * 5; for (let j = 0; j < 4; j++) for (let x = 4; x < 35; x++) { if (k === 2 && x > 13 && x < 27) continue; let t = 3 + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0) + (x === 34 ? 1 : 0); if (j > 0 && j < 3 && H((x + k * 13) >> 2, j, k) < 0.2) t -= 1; img.px(x, y + j, idx(WD, t)); } for (let x = 4; x < 35; x++) img.px(x, y + 4, k === 2 && x > 13 && x < 27 ? SW[1] : WD[1]); }
  for (let y = top + 11; y < top + 15; y++) for (let x = 14; x < 27; x++) img.px(x, y, idx(SW, 2 + (((x >> 1) + y) % 3 === 0 ? 1 : 0) - (y === top + 14 ? 1 : 0) - ((x + y) % 5 === 0 ? 1 : 0)));
  grid(img, 26, top + 11, ['lb', '.s'], { l: WD[4], b: WD[3], s: WD[2] });                                    // the broken board's stub
  post(img, 2, top - 2, 3, yb - top + 3, { seed: 2 }); post(img, 34, top - 1, 3, yb - top + 2, { seed: 3 });
  for (const [x, y] of [[3, top + 2], [35, top + 2], [3, top + 17], [35, top + 17]]) nail(img, x, y);
  // straw dropped at the foot
  for (let i = 0; i < 6; i++) img.px(14 + i * 2, yb, SW[2 + (i & 1)]);
}); }

export const ITEMS = [
  item('sf_firebrick_crib', 'new firebricks stacked in a crib', firebrickCrib),
  item('sf_sand_heap', 'a heap of riddled moulding sand, a shovel in it', sandHeap),
  item('sf_rope_reel', 'hemp for the cope lifts on its reel', ropeReel),
  item('sf_mortars', 'bronze mortars cast between bells', mortars),
  item('sf_cope_sherds', 'broken pieces of a loam cope', copeSherds),
  item('sf_wax_bench', 'the inscription bench: wax letters', waxBench),
  item('sf_tin_barrow', 'tin bars on a hand-barrow', tinBarrow),
  item('sf_dung_bin', 'the straw-and-dung bin for the loam', dungBin),
];

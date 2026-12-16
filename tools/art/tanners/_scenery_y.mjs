// Tanners' Steps scenery: CEILING pieces (sc_, hung from the top row; roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, over, redye, blob, Shape, board, pole, bar, block, bolt, ring, link, chain, ceilEye, hook, nail, path, rope, twine, drip, crust, hide, hank, skein, shade, step,
  H, idx, cl, OL, WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, FL, GR, LF, HL, DP, FC, GB, RB, RG, BN, DT, ZR, LE, CU, MO, CL } from './_scenery_kit2.mjs';

// a forged ceiling hook: a bolted strap on the top row, the hook's shank and its curl opening east; returns the y of the crook's bottom
function ceilHook(img, x, R = I) { block(img, x - 3, 0, 7, 3, R, 2, { hi: 1 }); bolt(img, x - 2, 0, R, 3); bolt(img, x + 2, 0, R, 3); hook(img, x, 3, 3, { R }); return 9; }

// ------------------------------------------------------------ sc_hide_pole
// a heavy oak pole slung level on two ropes from ceiling hooks, lashed at each end; three hides folded over it to dry, each showing its front
// half and the longer back half hanging behind it: a bark-tanned hide, a brown hide with the hair on, a limed pelt still dripping
// the hanging half of a hide folded over a pole: sides narrowing a little under the fold, the cut edge ragged, a shank at each lower corner
// (o.legs), the tail or the neck as a tab in the middle (o.tab)
function halfHide(sh, x0, x1, top, len, seed, o = {}) { const pts = [], n = 10, foot = (u) => top + len + Math.round((H(Math.round(u * n), 7, seed) - 0.5) * 3) - Math.round(Math.sin(u * Math.PI) * 2);
  pts.push([x0 + 0.5, top]); pts.push([x0 - 0.5, top + len * 0.45]); pts.push([x0 + 0.5, top + len * 0.7]);
  if (o.legs) { pts.push([x0 - 2.5, top + len + 3]); pts.push([x0 - 0.5, top + len + 5]); pts.push([x0 + 2.5, top + len - 1]); }
  for (let k = 1; k < n; k++) { const u = k / n, x = x0 + (x1 - x0) * u; if (o.tab && Math.abs(u - 0.5) < 0.08) { pts.push([x - 1, foot(u)]); pts.push([x - 1, foot(u) + o.tab]); pts.push([x + 1, foot(u) + o.tab]); pts.push([x + 1, foot(u)]); } else pts.push([x, foot(u)]); }
  if (o.legs) { pts.push([x1 - 2.5, top + len - 1]); pts.push([x1 + 0.5, top + len + 5]); pts.push([x1 + 2.5, top + len + 2]); }
  pts.push([x1 - 0.5, top + len * 0.7]); pts.push([x1 + 0.5, top + len * 0.45]); pts.push([x1 - 0.5, top]); sh.poly(pts, 1); }
const hidePole = () => { const W = 72, Hh = 68, py = 24;
  return mk(W, Hh, (img) => {
    for (const hx of [8, 63]) { ceilHook(img, hx); rope(img, [[hx + 3, 8], [hx + 2, 14], [hx + 1, py - 2]], { w: 2, R: RG, b: 2 }); }
    // three hides, gaps between: a bark-tanned hide, a brown hide with the hair on (white-patched), a limed pelt; the back halves (longer, a
    // step darker, shifted west) first, then the pole, then the front halves over it
    const hides = [{ x0: 13, x1: 29, len: 25, back: 31, R: LS, b: 4, seed: 2, legs: true, tab: 0 }, { x0: 34, x1: 51, len: 29, back: 33, R: WD, b: 3, seed: 5, hair: true, legs: true, tab: 6 }, { x0: 54, x1: 63, len: 21, back: 26, R: BN, b: 1, seed: 8, tab: 0 }];
    for (const h of hides) hide(img, W, Hh, (sh) => halfHide(sh, h.x0 - 2, h.x1 - 1, py, h.back, h.seed + 1, { legs: h.legs }), h.R, h.b - 1, { P: 6, ph: h.seed, seed: h.seed });
    pole(img, 2, py + 1, 69, py + 1, 4, WD, 2, { grain: true, seed: 6 }); for (let j = 0; j < 4; j++) img.px(2, py - 1 + j, WD[j === 0 ? 3 : 1]);
    for (const h of hides) { hide(img, W, Hh, (sh) => { halfHide(sh, h.x0, h.x1, py - 1, h.len, h.seed, { legs: h.legs, tab: h.tab }); for (let x = h.x0 + 1; x < h.x1; x++) sh.set(x, py - 2, 1); }, h.R, h.b, { from: [(h.x0 + h.x1) / 2, py - 8], K: 7, ph: h.seed * 1.3, seed: h.seed, hair: h.hair });
      for (let x = h.x0 + 1; x < h.x1; x++) over(img, x, py - 2, idx(h.R, h.b + 2)); }
    redye(img, 33, py, 20, 40, (x, y) => blob(39, py + 12, 3.5, 5, 4)(x, y) || blob(47, py + 22, 3, 3, 9)(x, y), GB, 0);
    // the lashings round the pole's ends
    for (const lx of [7, 62]) for (let k = 0; k < 3; k++) { const X = lx + k * 2; for (let j = -1; j < 5; j++) img.px(X, py - 1 + j, RG[j === -1 ? 3 : j > 3 ? 1 : 2]); img.px(X + 1, py + 1, RG[3]); }
    // the limed pelt still dripping
    drip(img, 57, py + 23, 2, BN, 0); drip(img, 52, py + 28, 3, BN, 0);
    return [];
  }); };

// ------------------------------------------------------------ sc_skein_pole
// a dyer's stick slung on two chains from ceiling eyes; twisted hanks of madder wool just lifted from the bath hang over it, each tied with
// undyed thread right under the stick, twisted in two tones of a dull plum madder (never the red of blood), a hank of weld among them; each
// folded end a blunt loop, a bead of liquor swelling under two of them
const skeinPoleC = () => mk(66, 54, (img) => {
  for (const x of [7, 58]) { ceilEye(img, x); chain(img, x, 9, 19, { s: 5, sp: 3 }); }
  pole(img, 2, 20, 63, 20, 3, EA, 3, { grain: true, seed: 3 }); img.px(2, 19, EA[3]); img.px(2, 20, EA[2]); img.px(2, 21, EA[1]);
  for (const x of [7, 58]) { for (let j = 18; j < 23; j++) { img.px(x - 1, j, I[2]); img.px(x + 1, j, I[3]); } img.px(x, 18, I[4]); img.px(x, 22, I[1]); }
  const lots = [[14, CPP, 1, 26, 0.5, 3, 1], [23, CPP, 1, 29, -0.5, 3, 0], [32, RB, 2, 24, 0.7, 4, 0], [41, CPP, 1, 28, 0.2, 3, 1], [50, CPP, 1, 25, -0.6, 3, 0]];
  lots.forEach(([x, R, b, len, sw, mx, bead], k) => { hank(img, x, 22, len, 6, R, b, { per: 6, seed: k + 5, sway: sw, max: mx });
    // madder keeps to carpetPool 1..3: the twist in two tones (1 and 2), its lit edge 3, nothing in the near-black of the ramp's foot
    if (R === CPP) for (let y = 18; y < 24 + len; y++) for (let i = -5; i <= 5; i++) if (img.get(x + i, y) === CPP[0]) img.px(x + i, y, CPP[1]);
    // the tie at the stick: undyed thread wound twice round both legs, just under the pole
    for (let i = -3; i < 3; i++) { img.px(x + i, 23, idx(GB, i > 0 ? 2 : 1)); img.px(x + i, 24, idx(R, Math.max(1, b - 1))); }
    // the blunt folded end: the hank's foot squared off and turned back on itself as a loop, a dark eye in it, lit on its right shoulder
    const X = x + Math.round(sw), Y = 22 + len, lo = Math.max(1, b - 1); for (let j = -4; j <= 0; j++) { const hw = j === 0 ? 1 : 2;
      for (let i = -hw - 1; i <= hw; i++) img.px(X + i, Y + j, idx(R, cl(b + (i >= hw - 1 && j < -1 ? 1 : 0) + (i <= -hw ? -1 : 0) + (j === 0 ? -1 : 0), lo, mx))); }
    img.px(X - 1, Y - 2, R === CPP ? EA[1] : idx(R, b - 2)); img.px(X, Y - 2, R === CPP ? EA[1] : idx(R, b - 2)); img.px(X - 1, Y - 3, idx(R, lo));
    if (bead) { img.px(X, Y + 1, idx(R, Math.max(1, b - 1))); img.px(X + 1, Y + 1, idx(R, b + 1)); } });
  return []; });

// ------------------------------------------------------------ sc_gin_wheel
// the hide hoist over a pit: a ceiling plate with a swivel eye, a spoked iron gin wheel turning in its fork, the fall over it; on one part a
// three-pronged hide hook on a ring for lifting hides out of the liquor, the other part's tail hitched up in a coil out of the way
const ginWheel = () => mk(34, 90, (img) => {
  const cx = 16, wy = 22, R = 7;
  ceilEye(img, cx, 11); for (let j = 10; j < 13; j++) { img.px(cx, j, I[4]); img.px(cx - 1, j, I[2]); }
  // the fork: two straps from the swivel down either side of the wheel to the axle
  for (let j = 12; j < wy + 2; j++) { const s = Math.min(R + 1, Math.round((j - 12) * 1.2)); img.px(cx - s, j, I[2]); img.px(cx + s, j, I[4]); if (j < 15) img.px(cx, j, I[3]); }
  // the wheel: rim with its groove, six spokes, the hub on its axle pin
  ring(img, cx + 0.5, wy + 0.5, R - 2, R, I, 2); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; for (let r = 1.5; r < R - 1.5; r += 0.5) img.px(Math.round(cx + 0.5 + Math.cos(a) * r - 0.5), Math.round(wy + 0.5 + Math.sin(a) * r - 0.5), I[Math.cos(a) > 0.2 ? 4 : 3]); }
  ring(img, cx + 0.5, wy + 0.5, 0.2, 1.8, I, 3); img.px(cx, wy, I[5]);
  // the rope in the groove over the top, then its two falls
  for (let a = Math.PI; a <= 2 * Math.PI + 0.01; a += 0.08) img.px(Math.round(cx + 0.5 + Math.cos(a) * (R - 1) - 0.5), Math.round(wy + 0.5 + Math.sin(a) * (R - 1) - 0.5), RG[a > 1.5 * Math.PI ? 3 : 2]);
  rope(img, [[cx - R + 1, wy], [cx - R + 1, wy + 20], [cx - R + 2, wy + 42], [cx - R + 2, 70]], { w: 2, R: RG, b: 2 });
  rope(img, [[cx + R - 1, wy], [cx + R - 1, wy + 14], [cx + R - 1.5, 44]], { w: 2, R: RG, b: 2 });
  // the tail hitched up: a coil of hanging loops seized at the neck
  for (const [dx, len, b] of [[-2, 14, 1], [1, 17, 2], [3, 12, 2]]) rope(img, [[cx + R - 1, 45], [cx + R - 1 + dx, 45 + len * 0.6], [cx + R - 1 + dx * 0.5, 45 + len], [cx + R - 1, 45 + len * 0.4]], { w: 2, R: RG, b });
  for (let i = -1; i < 3; i++) { img.px(cx + R - 2 + i, 44, RB[3]); img.px(cx + R - 2 + i, 45, RB[2]); }
  // the hide hook: an eye spliced into the fall, a ring, and three forged hooks curling up and out
  const hx = cx - R + 1.5, hy = 72; whipEye(img, hx, 70); ring(img, hx, hy + 3, 1.2, 2.8, I, 3);
  for (const [dx, f] of [[-3, -1], [0, 0], [3, 1]]) { const pts = f === 0 ? [[hx, hy + 6], [hx, hy + 12], [hx + 1.5, hy + 14], [hx + 3, hy + 12]] : [[hx, hy + 5], [hx + dx, hy + 8], [hx + dx * 1.6, hy + 12], [hx + dx * 1.3, hy + 14], [hx + dx * 0.8, hy + 12.5]];
    rope(img, pts, { w: 2, R: I, b: 3, lay: 99 }); }
  return []; });
function whipEye(img, x, y) { for (let i = -1; i < 2; i++) { img.px(Math.round(x) + i, y, RB[3]); img.px(Math.round(x) + i, y + 1, RB[2]); } }

// ------------------------------------------------------------ sc_watch_lantern
// the Lantern Watch's hanging lantern: a ceiling eye, a chain, an S-hook through the ring of a hexagonal lantern; an oxblood dome under a
// pierced crown, three faces of horn seen (the east face lit by the moon, the west in shadow), black posts, the font burning inside, an
// oxblood band and a turned finial under the pan
const watchLanternC = () => mk(24, 76, (img) => {
  const cx = 11;
  ceilEye(img, cx); const cy = chain(img, cx, 9, 40, { s: 5, sp: 3 });
  // the S-hook and the ring
  for (const [x, y, c] of [[cx, cy, 3], [cx + 1, cy + 1, 4], [cx + 1, cy + 2, 3], [cx, cy + 3, 2], [cx - 1, cy + 4, 3], [cx - 1, cy + 5, 3], [cx, cy + 6, 4]]) img.px(x, y, I[c]);
  ring(img, cx + 0.5, cy + 8, 1, 2.4, I, 3);
  const y0 = cy + 11;
  // the crown: a pierced cap; the dome in oxblood, lit on its east shoulder
  block(img, cx - 2, y0, 6, 3, I, 2, { hi: 1 }); img.px(cx - 1, y0 + 1, I[0]); img.px(cx + 1, y0 + 1, I[0]); img.px(cx + 3, y0 + 1, I[0]);
  for (let j = 0; j < 5; j++) { const hw = 3 + j * 1.2; for (let x = Math.round(cx + 0.5 - hw); x < Math.round(cx + 0.5 + hw); x++) { const u = (x + 0.5 - (cx + 0.5 - hw)) / (2 * hw); img.px(x, y0 + 3 + j, CP[u > 0.68 && j < 3 ? 3 : u > 0.5 ? 2 : u > 0.22 ? 1 : 0]); } }
  for (let x = cx - 8; x <= cx + 9; x++) { img.px(x, y0 + 8, I[x > cx + 4 ? 4 : 3]); img.px(x, y0 + 9, I[1]); }
  // the body: west face (narrow, dim horn), front face (warm round the flame), east face (narrow, a cold sheen); black posts between
  const by = y0 + 10, bh = 13;
  for (let j = 0; j < bh; j++) for (let x = cx - 7; x <= cx + 8; x++) { const dy = j - 7; let c;
    if (x === cx - 7 || x === cx - 4 || x === cx + 5 || x === cx + 8) c = I[x === cx + 8 ? 3 : x === cx + 5 ? 2 : 1];
    else if (x < cx - 4) c = LS[j < 2 ? 2 : 3];
    else if (x > cx + 5) c = j < 3 ? CL[3] : LS[3];
    else { const r = Math.hypot((x - cx - 0.5) * 0.9, dy * 0.8); c = r < 2 ? LS[7] : r < 3.3 ? LS[6] : r < 4.8 ? LS[5] : LS[4]; if (j === 0) c = LS[3]; }
    img.px(x, by + j, c); }
  for (let x = cx - 3; x <= cx + 4; x++) img.px(x, by + 4, I[2]);
  block(img, cx - 1, by + 10, 4, 3, I, 1, { hi: 1 }); img.px(cx, by + 9, FL[1]); img.px(cx + 1, by + 9, FL[2]); img.px(cx, by + 8, FL[3]); img.px(cx + 1, by + 8, FL[4]); img.px(cx, by + 7, FL[3]); img.px(cx + 1, by + 6, FL[2]);
  // the pan: an oxblood band, the iron pan, a turned finial
  for (let x = cx - 8; x <= cx + 9; x++) { img.px(x, by + bh, I[x > cx + 4 ? 4 : 3]); img.px(x, by + bh + 1, x > cx + 3 ? CP[2] : CP[1]); img.px(x, by + bh + 2, I[1]); }
  for (let j = 0; j < 3; j++) { const hw = 4 - j; for (let x = cx - hw + 1; x <= cx + hw; x++) img.px(x, by + bh + 3 + j, I[x > cx + 1 ? 4 : x < cx - 1 ? 1 : 2]); }
  img.px(cx, by + bh + 6, I[2]); img.px(cx + 1, by + bh + 6, I[3]); img.px(cx, by + bh + 7, I[1]); img.px(cx + 1, by + bh + 7, I[2]);
  return [[cx + 1, by + 7]]; });

// ------------------------------------------------------------ sc_bark_bundle
// oak bark stripped in spring and hung up out of the wet to dry: broad curved plates of bark as they came off the trunk, nested one in
// another like roof tiles, cradled in a rope sling from a ceiling hook; grey furrowed rind outside, the cinnamon inner bark showing on the
// concave face of the top plate and at every plate's cut end; lichen on the rind
const barkBundle = () => mk(36, 34, (img) => {
  const cx = 17; ceilHook(img, cx);
  // the sling: one fall from the hook to a knot, two legs out to the stack's ends
  rope(img, [[cx, 9], [cx, 14]], { w: 2, R: RG, b: 2 }); rope(img, [[cx, 14], [cx - 6, 18], [cx - 11, 22]], { w: 2, R: RG, b: 2 }); rope(img, [[cx + 1, 14], [cx + 7, 18], [cx + 11, 22]], { w: 2, R: RG, b: 2 });
  // the plates, bottom first: each a bowl-curved band (ends up), its rind three rows of furrowed grey, its inner face a row of cinnamon; inner
  // plates a little narrower, so each one's ends step out from under the next; the top plate's concave face lit
  const P = [[31, 15], [28.5, 13.5], [26, 12], [23.5, 10.5]];
  P.forEach(([ym, hw], i) => { for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const v = (x + 0.5 - cx) / hw, y0 = Math.round(ym - 5 * v * v), u = (v + 1) / 2;
      const end = Math.abs(v) > 0.9, fur = H(x >> 1, i, 6) > 0.66;
      img.px(x, y0, end ? LS[5] : i === P.length - 1 ? LS[u > 0.6 ? 5 : 4] : LS[3]);                                        // the inner face / cut end
      for (let j = 1; j < 4; j++) { let t = 3 + (u > 0.72 ? 1 : u < 0.25 ? -1 : 0) - (j === 3 ? 1 : 0) - (fur && j > 1 ? 1 : 0); if (end) t = j === 3 ? 2 : 3; img.px(x, y0 + j, BK[cl(t, 1, 4)]); } } });
  // the cut ends of the plates, curling: a tan lip turned up at each end
  P.forEach(([ym, hw], i) => { for (const sd of [-1, 1]) { const x = Math.round(cx + sd * hw) + (sd > 0 ? 0 : 0), y = Math.round(ym - 5) - 1; img.px(x, y, LS[sd > 0 ? 5 : 4]); } });
  // the sling's legs pass down the front of the stack and under it, a turn at each end
  for (const lx of [cx - 10, cx + 10]) { for (let y = 22; y < 33; y++) if (img.a(lx, y) || y < 26) { img.px(lx, y, RG[lx > cx ? 3 : 2]); img.px(lx + 1, y, RG[lx > cx ? 4 : 3]); } }
  for (let x = cx - 9; x <= cx + 10; x++) { const v = (x + 0.5 - cx) / 15; img.px(x, Math.round(31 - 5 * v * v) + 4, RG[x > cx + 3 ? 3 : 2]); }
  // lichen on the rind, in grey-green clusters
  for (const [x, y] of [[cx - 4, 33], [cx + 5, 31], [cx - 9, 28]]) { over(img, x, y, GR[2]); over(img, x + 1, y, GR[3]); over(img, x + 1, y - 1, LF[3]); }
  return []; });

// ------------------------------------------------------------ sc_ladle_rack
// a dyer's rack over the boilers: an iron bar slung on two chains from ceiling eyes, S-hooks along it holding a copper dipper (its bowl face-on,
// the liquor stain inside), a pierced copper skimmer, a wooden paddle stained madder at the blade, and a dye stick hooked over the bar by its crook
const sHook = (img, x, y) => { for (const [dx, dy, c] of [[0, 0, 3], [1, 1, 4], [1, 2, 3], [0, 3, 2], [-1, 4, 3], [-1, 5, 3], [0, 6, 4]]) img.px(x + dx, y + dy, I[c]); return y + 6; };
const ladleRack = () => mk(62, 66, (img) => {
  for (const x of [6, 55]) { ceilEye(img, x); chain(img, x, 9, 17, { s: 5, sp: 3 }); }
  for (let x = 2; x < 60; x++) { img.px(x, 17, I[x > 55 ? 5 : 4]); img.px(x, 18, I[2]); } for (const x of [6, 55]) { img.px(x, 16, I[3]); }
  // the dye stick, hooked over the bar by its crook, hanging behind the others; stained dark where it goes into the vat
  rope(img, [[17, 22], [17.5, 17], [20, 14.5], [22.5, 16], [23, 19]], { w: 2, R: WD, b: 3, lay: 99 });
  for (let y = 22; y < 62; y++) { img.px(16, y, WD[y > 46 ? 1 : 2]); img.px(17, y, WD[y > 46 ? 2 : 3]); } redye(img, 15, 47, 4, 16, () => true, GL, -1, 1);
  // the copper dipper: handle down from an S-hook, the bowl face-on, its rim lit, the inside dark with the liquor's stain
  const lx = 28, ly = sHook(img, lx, 19); for (let y = ly; y < ly + 18; y++) { img.px(lx - 1, y, ZR[2]); img.px(lx, y, ZR[3]); } img.px(lx - 1, ly, ZR[1]); img.px(lx, ly, ZR[4]);
  for (let y = ly + 17; y < ly + 30; y++) for (let x = lx - 7; x <= lx + 6; x++) { const dx = x + 0.5 - lx, dy = y + 0.5 - (ly + 23.5), d = Math.hypot(dx / 6.5, dy / 6); if (d > 1) continue;
    let c; if (d > 0.72) c = ZR[(dx > 0 && dy < 1) ? 4 : dx > -2 && dy < -2 ? 3 : 1]; else c = d < 0.5 && dy > 0 ? CP[0] : ZR[0]; img.px(x, y, c); }
  // the skimmer: a flat copper disc face-on, pierced in a ring of holes about a centre hole
  const kx = 41, ky = sHook(img, kx, 19); for (let y = ky; y < ky + 13; y++) { img.px(kx - 1, y, ZR[2]); img.px(kx, y, ZR[3]); }
  for (let y = ky + 12; y < ky + 24; y++) for (let x = kx - 6; x <= kx + 6; x++) { const dx = x + 0.5 - kx, dy = y + 0.5 - (ky + 18), d = Math.hypot(dx, dy); if (d > 5.6) continue; let t = 2 + (dx + -dy > 3 ? 1 : dx + -dy < -4 ? -1 : 0); if (d > 4.8) t = dx > 0 && dy < 2 ? 4 : 1; img.px(x, y, ZR[t]); }
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, X = Math.round(kx - 0.5 + Math.cos(a) * 3), Y = Math.round(ky + 17.5 + Math.sin(a) * 3); img.px(X, Y, EA[0]); } img.px(kx, ky + 18, EA[0]);
  // the paddle: a hole in its handle over the hook, a broad blade stained madder
  const px = 51, py = sHook(img, px, 19); for (let y = py; y < py + 16; y++) { img.px(px - 1, y, WD[3]); img.px(px, y, WD[4]); } ring(img, px - 0.5, py + 1, 0.2, 1.5, WD, 3);
  for (let y = py + 16; y < py + 36; y++) { const hw = y < py + 19 ? 1 + (y - py - 16) : 3; for (let x = px - hw - 1; x <= px + hw - 1; x++) img.px(x, y, WD[x === px + hw - 1 ? 4 : x === px - hw - 1 ? 2 : 3]); }
  redye(img, px - 5, py + 25, 9, 11, (x, y) => y > py + 25 + ((x * 3) % 3), CP, -1, 1); for (let x = px - 4; x <= px + 2; x++) img.px(x, py + 36, x === px + 2 ? CP[1] : CP[0]);
  return []; });

export const ITEMS = [
  item('sc_hide_pole', 'Hides drying over a heavy oak pole slung level on two ropes from ceiling hooks, lashed at the ends: a bark-tanned hide, a brown hide with the hair on and a limed pelt still dripping, each folded over with its back half hanging longer', 'ceil', hidePole),
  item('sc_skein_pole', 'Twisted hanks of madder wool just lifted from the bath, a dull plum in two tones, with one of weld yellow, hung over a dyer\'s stick slung on two chains from ceiling eyes; each tied with undyed thread under the stick, its folded end a blunt loop with a bead of liquor', 'ceil', skeinPoleC),
  item('sc_gin_wheel', 'The hide hoist: a spoked iron gin wheel turning in its fork under a ceiling plate and swivel, the fall over it to a three-pronged hide hook on a ring, the other part\'s tail hitched up in a coil', 'ceil', ginWheel),
  item('sc_watch_lantern', 'The Lantern Watch\'s hanging lantern on a chain and S-hook from a ceiling eye: a hexagonal lantern with an oxblood dome under a pierced crown, three horn faces, black posts, a burning font, a turned finial (flames)', 'ceil', watchLanternC),
  item('sc_bark_bundle', 'Oak bark hung up out of the wet to dry: broad curved plates of bark as they came off the trunk, nested one in another, cradled in a rope sling from a ceiling hook; grey furrowed rind, cinnamon inner bark on the top plate\'s concave face and at the cut ends, lichen on the rind', 'ceil', barkBundle),
  item('sc_ladle_rack', 'A dyer\'s rack slung on two chains from ceiling eyes: a copper dipper face-on, a pierced copper skimmer and a paddle stained madder on S-hooks, a dye stick hooked over the bar by its crook, its foot stained woad', 'ceil', ladleRack),
];

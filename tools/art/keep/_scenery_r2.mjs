// Keep scenery, round-2 repaints (critic B): torch, cresset, the two corbels, pennon staff, falcon perch, smoked meats, dog wheel.
// scenery.mjs swaps these painters in by key.
import { Img, Shape, render, flame, cord, chainV, idx, E, Z, Wd, I, St, S, CP, G, Lt, Ea, W, FL, DP, BR, HL, GB, BN, done, bx, cy, cH, ba, fl, rod, ringF, cloth, bellMark, nail, hoop, block, rivets, tassel, ashlar, ln, stamp } from './_scenery_kit.mjs';

const px = (img, pts, c) => { for (const [x, y] of pts) img.px(x, y, c); };

// a pitch torch: a head of tow wound with cord and soaked black, a lit flame on it, held in an iron cup on a bracket bolted to the wall
export function wallTorch() {
  const img = new Img(28, 34), sh = new Shape(28, 34);
  sh.rect(1, 16, 4, 18, 1);                                         // the wall plate
  sh.rect(4, 27, 11, 3, 1); sh.line(3, 33, 12, 29, 1, 2);           // the arm and its brace
  sh.poly([[8, 22], [20, 22], [18, 30], [10, 30]], 2);              // the cup
  sh.turn(14, [[10, 2.5], [11, 4.5], [14, 5.8], [20, 5.4], [23, 4.2]], 3);   // the head
  render(img, sh, { 1: bx(I, 3, { hi: 1 }), 2: cy(I, 3), 3: cy(Ea, 2) });
  for (let y = 12; y < 22; y++) for (let x = 7; x < 21; x++) if (sh.get(x, y) === 3) { const band = (y + ((x - 14) >> 1)) % 4 === 0; if (band) img.px(x, y, Z.rust[x > 15 ? 3 : 2]); else if (x === 17 && y % 3 !== 0) img.px(x, y, Ea[4]); }
  img.hline(9, 19, 21, I[5]); img.hline(9, 19, 22, I[4]);           // the cup's rim
  px(img, [[11, 24], [16, 25]], I[1]);
  rivets(img, [[2, 19], [2, 30]]);
  img.px(12, 23, DP[0]); img.px(13, 23, DP[0]);
  flame(img, 14, 12, 12, FL);
  return { img: done(img), flames: [[14, 5]] };
}
// a cresset: an iron basket of ribs and hoops, the pitch and split pine burning in it, on an arm tied into the wall
export function cresset() {
  const img = new Img(30, 32), sh = new Shape(30, 32);
  sh.rect(1, 14, 4, 18, 1);                                         // the wall plate
  sh.rect(4, 25, 15, 3, 1); sh.line(3, 31, 15, 27, 1, 2);           // the arm and its brace
  sh.rect(17, 22, 3, 4, 2);                                         // the post under the basket
  render(img, sh, { 1: bx(I, 3, { hi: 1 }), 2: cy(I, 4) });
  const cx = 18.5;
  for (let y = 11; y < 23; y++) { const hw = 9 - Math.pow((y - 11) / 11, 2) * 5; for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { const rib = (x - Math.ceil(cx - hw) + 0) % 3 === 0 || x >= cx + hw - 1; let c;
      if (rib) c = idx(I, 3 + (x > cx + 2 ? 1 : x < cx - 3 ? -1 : 0)); else c = y > 15 ? FL[(x + y) % 3 === 0 ? 1 : 0] : DP[0];
      img.px(x, y, c); } }
  for (let x = 9; x < 28; x++) { img.px(x, 11, I[5]); img.px(x, 12, I[4]); } for (let x = 11; x < 26; x++) { img.px(x, 17, I[3]); img.px(x, 18, I[2]); }
  px(img, [[18, 22], [19, 22], [17, 22]], I[2]);
  rivets(img, [[2, 17], [2, 28]]);
  flame(img, 18, 12, 11, FL); coalsRow(img);
  return { img: done(img), flames: [[18, 4]] };
}
function coalsRow(img) { for (let x = 12; x < 26; x += 2) img.px(x, 12, FL[x % 4 ? 1 : 2]); }

// a crouched stone gargoyle, wings folded on its back, hunched under the shelf-stone, its haunch set into the wall
export function gargoyleCorbel() {
  const img = new Img(38, 40), sh = new Shape(38, 40);
  sh.rect(2, 0, 36, 5, 1);                                                         // the shelf-stone
  sh.rect(31, 5, 7, 35, 2);                                                         // the wall it grows from
  sh.poly([[31, 7], [24, 6], [19, 10], [17, 18], [19, 26], [26, 31], [31, 32]], 3);                      // the body
  sh.ell(25, 25, 6, 6.5, 3);                                                         // the haunch
  sh.poly([[30, 6], [36, 8], [34, 20], [29, 30], [23, 17], [26, 9]], 4);            // the folded wing
  sh.ell(12, 14, 5.6, 5, 3); sh.poly([[8, 13], [1, 16], [2, 20], [9, 19]], 3);      // the head and the beaked snout
  sh.poly([[9, 10], [6, 3], [13, 9]], 5);                                           // a horn
  sh.poly([[17, 19], [14, 29], [10, 33], [16, 33], [19, 27]], 3);                   // the forearm, bracing
  sh.poly([[28, 33], [20, 36], [17, 38], [27, 38]], 3);                             // the hind foot gripping the lower ledge
  render(img, sh, { 1: bx(St, 5, { hi: 1 }), 2: bx(St, 4), 3: ba(St, 4), 4: cH(St, 3), 5: cy(St, 3) });
  // wall courses at the right, the wing's feather rows, the eye, the fangs, the toes
  for (let y = 8; y < 40; y += 8) img.hline(31, 37, y, St[1]);
  for (let k = 0; k < 4; k++) { const y0 = 9 + k * 5; ln(img, 29 - k * 0, y0 + 8, 34 - k, y0 + 2, St[2]); }
  img.hline(9, 12, 12, DP[0]); img.px(11, 13, E.glassG[2]); img.px(12, 13, E.glassG[3]);
  px(img, [[3, 19], [6, 19]], BN[3]); img.hline(3, 8, 18, DP[0]);
  for (const x of [10, 12, 14]) img.px(x, 33, St[1]); img.px(8, 33, St[6]); img.px(11, 34, St[1]);
  img.px(7, 15, DP[0]); img.px(15, 19, St[1]);
  ashlar(img, 2, 0, 36, 5, { ch: 5, bw: 17, seed: 7, b: 4 });
  return done(img);
}
// a lion-head boss with a full mane carrying the shelf, face to us
export function beastCorbel() {
  const img = new Img(38, 40), sh = new Shape(38, 40);
  sh.rect(0, 0, 38, 5, 1);
  const cx = 19, cyy = 21;
  const spikes = []; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; spikes.push([cx + Math.cos(a) * (k % 2 ? 14 : 18), cyy + Math.sin(a) * (k % 2 ? 13 : 16)]); }
  sh.poly(spikes, 2);                                                               // the mane, a jagged star
  sh.ell(cx, cyy + 1, 10.5, 12, 3);                                                 // the face
  sh.ell(cx, cyy + 8, 5.5, 4.5, 4);                                                 // the muzzle
  sh.ell(cx - 9, cyy - 8, 2.8, 3, 3); sh.ell(cx + 9, cyy - 8, 2.8, 3, 3);           // ears
  render(img, sh, { 1: bx(St, 5, { hi: 1 }), 2: ba(St, 3), 3: ba(St, 4), 4: ba(St, 5) });
  // mane locks as radial strokes
  for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2 + 0.1, r0 = 11.5, r1 = 17; if (Math.sin(a) < -0.9) continue; ln(img, Math.round(cx + Math.cos(a) * r0), Math.round(cyy + Math.sin(a) * r0 * 1.05), Math.round(cx + Math.cos(a) * r1), Math.round(cyy + Math.sin(a) * r1 * 0.95), St[1]); }
  // brow, eyes, nose, mouth, fangs
  img.hline(cx - 8, cx - 3, cyy - 3, St[1]); img.hline(cx + 3, cx + 8, cyy - 3, St[1]);
  img.hline(cx - 7, cx - 4, cyy - 1, DP[0]); img.hline(cx + 4, cx + 7, cyy - 1, DP[0]); img.px(cx - 5, cyy, E.glassG[2]); img.px(cx + 5, cyy, E.glassG[2]);
  img.vline(cx, cyy - 5, cyy + 3, St[2]);
  px(img, [[cx - 2, cyy + 4], [cx - 1, cyy + 4], [cx, cyy + 4], [cx + 1, cyy + 4], [cx + 2, cyy + 4]], DP[0]); px(img, [[cx - 1, cyy + 5], [cx, cyy + 5], [cx + 1, cyy + 5]], St[7]);
  img.vline(cx, cyy + 6, cyy + 8, DP[0]); img.hline(cx - 4, cx + 4, cyy + 9, DP[0]);
  px(img, [[cx - 3, cyy + 10], [cx + 3, cyy + 10], [cx - 3, cyy + 11], [cx + 3, cyy + 11]], BN[3]);
  ashlar(img, 0, 0, 38, 5, { ch: 5, bw: 17, seed: 9, b: 4 });
  return done(img);
}

// one tall wall staff, a lance head on its top, the swallow-tailed pennon pinned to it
export function pennonStaff() {
  const img = new Img(40, 64), sh = new Shape(40, 64);
  sh.rect(3, 9, 4, 55, 1);                                           // the staff
  sh.poly([[5, 0], [8, 5], [8, 10], [2, 10], [2, 5]], 2);            // the lance head
  render(img, sh, { 1: cy(Wd, 4), 2: bx(I, 4, { hi: 1 }) });
  img.vline(5, 1, 9, I[6]); img.hline(2, 7, 10, I[2]);
  for (const y of [22, 50]) { block(img, 0, y, 10, 3, I, 3); img.hline(0, 9, y, I[5]); rivets(img, [[1, y + 1], [7, y + 1]]); block(img, 8, y - 1, 2, 5, I, 4); } // the wall straps
  // the pennon: pinned along the staff, streaming east, tapering to a swallow tail
  const x0 = 7, w = 31, y0 = 12;
  for (let i = 0; i < w; i++) { const t = i / w, hh = Math.round(17 - t * 7), top = y0 + Math.round(Math.sin(t * 5) * 1.2), notch = t > 0.78 ? Math.round((t - 0.78) / 0.22 * 5) : 0;
    for (let j = 0; j < hh; j++) { if (notch && Math.abs(j - hh / 2 + 0.5) < notch * 0.9 && j > 1 && j < hh - 1) continue; const f = Math.sin((i + 2) / 5 * Math.PI * 2); let c = idx(CP, 3 + (f > 0.45 ? 1 : f < -0.45 ? -1 : 0)); if (j === 0) c = G[4]; else if (j === hh - 1) c = G[2]; img.px(x0 + i, top + j, c); } }
  bellMark(img, 14, y0 + 4, G, 3);
  for (let j = 0; j < 17; j += 4) img.px(7, y0 + 1 + j, I[5]);       // the pins
  return done(img);
}

// the falconer's block: a cloth-wrapped ring on a post 40 px high, the bird on it
export function falconPerch() {
  const img = new Img(36, 64), sh = new Shape(36, 64);
  sh.rect(15, 26, 5, 34, 1); sh.rect(8, 60, 19, 2, 2); sh.line(9, 63, 15, 60, 1, 2); sh.line(26, 63, 20, 60, 1, 2); sh.rect(7, 62, 21, 2, 2);   // post and foot
  sh.ell(17.5, 24, 10, 2.8, 3);                                       // the ring, edge-on
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 3, { hi: 1 }), 3: cH(CP, 3, { tone: (x) => (x % 5 === 1 ? -1 : x % 5 === 3 ? 1 : 0) }) });
  for (let x = 9; x < 27; x += 3) { img.px(x, 23, G[2]); } img.hline(11, 25, 26, CP[1]);        // the wrap, a gilt thread
  block(img, 14, 36, 7, 2, I, 3); img.hline(14, 20, 36, I[5]);                                   // an iron collar on the post
  // the bird (as before) sitting on the ring
  const b = new Shape(36, 64); b.ell(16, 12, 4.8, 8, 1); b.poly([[17, 6], [22, 9], [23, 18], [21, 28], [18, 28], [17, 18]], 2); b.ell(14.5, 3.6, 3.2, 3.6, 3); b.poly([[15, 18], [19, 18], [20, 27], [17, 28]], 4);
  render(img, b, { 1: ba(W, 2), 2: cH(Ea, 3), 3: ba(CP, 3), 4: cH(Ea, 2) });
  for (let y = 8; y < 19; y += 3) { img.hline(13, 15, y, Ea[3]); img.px(12, y + 1, W[0]); }
  for (let y = 20; y < 27; y += 2) img.hline(16, 19, y, Ea[1]);
  img.px(14, 0, G[3]); img.px(15, 0, G[2]); img.px(15, 1, G[3]); img.hline(11, 14, 4, CP[1]); img.px(12, 5, Ea[0]);
  img.px(14, 20, Ea[3]); img.px(17, 20, Ea[3]); img.px(14, 21, Lt[3]); img.px(18, 20, BR[5]); img.px(18, 21, BR[3]); cord(img, 19, 21, 25, 27, Lt, 2);
  return done(img);
}

// a ham as a brown-pink oval, tied at the shank, a bone knuckle at the foot, hung by a twine loop on an S-hook
function ham(img, cx, y0) {
  const sh = new Shape(img.w, img.h); sh.ell(cx, y0 + 12, 7.2, 11, 1); sh.rect(cx - 2, y0 + 21, 4, 6, 2);
  render(img, sh, { 1: ba(Lt, 4), 2: cH(Lt, 3) });
  for (let y = y0 + 4; y < y0 + 20; y++) for (let x = cx - 6; x < cx + 7; x++) if (sh.get(x, y) === 1 && (x * 2 + y) % 11 === 0) img.px(x, y, CP[4]);   // pink where the fat shows
  for (let x = cx - 5; x < cx + 5; x++) if (sh.get(x, y0 + 4) === 1) img.px(x, y0 + 4, Lt[5]);
  px(img, [[cx + 3, y0 + 8], [cx + 4, y0 + 9], [cx + 3, y0 + 14]], Lt[5]);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(cx - 2 + i, y0 + 27 + j, idx(BN, 2 + (i > 1 ? 1 : 0) - (j > 1 ? 1 : 0)));   // the knuckle bone
  img.hline(cx - 3, cx + 2, y0 + 20, W[2]); img.hline(cx - 3, cx + 2, y0 + 21, W[0]);         // the tie
  img.vline(cx - 1, y0 - 4, y0 + 1, W[1]); img.px(cx, y0 - 4, W[2]);
}
// a rope of sausages: links tied between, sagging between two hooks
function sausages(img, x0, x1, ytop) {
  const n = 6, sh = new Shape(img.w, img.h);
  const pt = (t) => [x0 + (x1 - x0) * t, ytop + 3 + Math.sin(t * Math.PI) * 16];
  for (let k = 0; k < n; k++) { const [x, y] = pt((k + 0.5) / n); sh.ell(Math.round(x), Math.round(y), 3.4, 3.4, 1 + (k % 2)); }
  render(img, sh, { 1: ba(CP, 2), 2: ba(Lt, 2) });
  for (let k = 0; k <= n; k++) { const [x, y] = pt(k / n); img.px(Math.round(x), Math.round(y), W[1]); }
  for (const x of [x0, x1]) { img.vline(x, ytop, ytop + 3, I[3]); img.px(x - 1, ytop + 3, I[3]); }
}
export function smokedMeats() {
  const img = new Img(60, 50), sh = new Shape(60, 50);
  sh.rect(0, 0, 60, 3, 1); render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  for (const x of [8, 51]) { img.vline(x, 3, 8, I[3]); img.px(x + 1, 7, I[3]); img.px(x - 1, 8, I[3]); }
  ham(img, 9, 7); ham(img, 51, 7);
  sausages(img, 20, 40, 3);
  return done(img);
}

// a turnspit drum: a hollow wooden drum, treads round its inner face, a rope wound on the axle and let down to the spit
export function dogWheel() {
  const img = new Img(52, 56), sh = new Shape(52, 56);
  sh.ring(24, 26, 20, 24, 1); sh.ring(24, 26, 15, 20, 2); sh.ell(24, 26, 15, 15, 3); sh.ell(24, 26, 3, 3, 4);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2), 3: fl(DP, 1), 4: ba(I, 3) });
  // the treads: slats across the drum's floor, seen as short radial boards in the inner ring
  for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; for (let r = 15; r < 20; r++) img.px(Math.round(24 + Math.cos(a) * r), Math.round(26 + Math.sin(a) * r), idx(Wd, 2 + (k % 2 ? 1 : 0) + (Math.cos(a) - Math.sin(a) > 0.4 ? 1 : 0))); }
  for (let k = 0; k < 20; k += 2) { const a = k / 20 * Math.PI * 2; img.px(Math.round(24 + Math.cos(a) * 15), Math.round(26 + Math.sin(a) * 15), Wd[1]); }
  // the dark hollow with its far wall a little lighter at the lit rim
  for (let y = 12; y < 40; y++) for (let x = 10; x < 38; x++) if (sh.get(x, y) === 3) { const d = Math.hypot(x - 24, y - 26); if (d > 11 && d < 14 && (x - y) > 0) img.px(x, y, DP[1]); }
  for (let y = 27; y < 39; y++) for (let x = 11; x < 38; x++) if (sh.get(x, y) === 3) { const d = Math.hypot(x - 24, y - 26); if (d < 14.5 && (y - 27) % 4 < 2) img.px(x, y, idx(Wd, 1 + ((x + y) % 7 === 0 ? 1 : 0))); }   // the tread boards on the drum floor
  // bright treads: short thick slats ringed inside the rim
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.26; if (k % 3 === 0) continue; for (let r = 9; r < 16; r++) for (let w = -1; w <= 1; w++) img.px(Math.round(24 + Math.cos(a) * r - Math.sin(a) * w), Math.round(26 + Math.sin(a) * r + Math.cos(a) * w), idx(Wd, w === 1 ? 5 : w === 0 ? 4 : 3)); }
  // iron rim bands and nails on the outer ring
  for (const a0 of [0.3, 1.9, 3.5, 5.1]) { const a1 = a0 + 0.5; for (let a = a0; a < a1; a += 0.03) for (let r = 21; r < 23; r++) img.px(Math.round(24 + Math.cos(a) * r), Math.round(26 + Math.sin(a) * r), I[r === 21 ? 4 : 3]); }
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + 0.2; nail(img, Math.round(24 + Math.cos(a) * 22.4), Math.round(26 + Math.sin(a) * 22.4)); }
  img.px(23, 25, I[6]); img.px(24, 25, I[5]);
  // two uprights it turns between and the drive rope: wound round the axle, coiling down to a hook for the spit
  block(img, 21, 27, 6, 29, Wd, 3); img.hline(19, 29, 55, Wd[1]); block(img, 17, 22, 14, 5, Wd, 4); img.hline(17, 30, 22, Wd[5]); rivets(img, [[19, 24], [28, 24]]); block(img, 19, 54, 10, 2, Wd, 2);   // post and bearing plank at the hub
  img.px(23, 25, I[6]); img.px(24, 25, I[5]); img.px(23, 26, I[3]); img.px(24, 26, I[3]);
  cord(img, 27, 26, 47, 32, Lt, 3, 0); chainV(img, 47, 32, 44, I);
  for (let y = 44; y < 52; y++) img.px(47, y, I[y % 2 ? 3 : 4]); px(img, [[46, 52], [48, 52], [46, 53], [48, 53]], I[3]); img.px(47, 54, I[2]);
  return done(img);
}

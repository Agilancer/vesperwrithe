// The Ossuary Catacombs scenery: CEILING pieces, hung from the top row (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Everything hangs from an eye, a hook, a pulley or a strapped bearer at the top row; the lamps carry flames; the bone corona is seen side-on (a band,
// never an ellipse); the roots end in curled, forked tips (never spikes).
import { mk, item, over, block, bar, bolt, nail, ring, link, chain, ceilEye, hook, rope, twine, pole, board, solid, segD, circD, ellD, longBone, knob,
  vertebra, lucerna, flameStub, shade, step, H, idx, cl, OL, TF, BO, CY, TC, BZ, VG, I, WD, BK, DP, FL, HL, DT, RG, RB, EA, CR } from './_scenery_kit2.mjs';

// a turned (round) body about x = cx: prof [[y, half-width], ...] interpolated row by row, lit on the east third, dark on the west fifth
const turned = (img, cx, prof, R, b, o = {}) => { for (let i = 0; i + 1 < prof.length; i++) { const [ya, wa] = prof[i], [yb, wb] = prof[i + 1];
  for (let y = ya; y < yb || (i + 2 === prof.length && y === yb); y++) { const hw = wa + (wb - wa) * (y - ya) / Math.max(1, yb - ya);
    for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + (u > 0.86 ? 0 : u > 0.6 ? 1 : u < 0.2 ? -1 : 0); if (u > 0.68 && u < 0.8 && (o.hi ?? true)) t += 1; if (o.tone) t = o.tone(x, y, t, u) ?? t; img.px(x, y, idx(R, t)); } } } };
// a small ceiling plate with a forged hook under it (opening right); returns the y of the hook's bowl
const ceilHook = (img, x) => { block(img, x - 3, 0, 7, 2, I, 2, { hi: 1 }); bolt(img, x - 2, 0, I, 3); hook(img, x, 2, 2); return 7; };
// a fine chain drawn as a line of alternating links (for the lamp's three short chains)
const fine = (img, x0, y0, x1, y1) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const t = i / n; img.px(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), I[(i >> 1) % 2 ? 2 : 4]); } };

// ------------------------------------------------------------ sc_smoke_bell
// a bronze hanging lamp under its smoke bell: a ceiling eye and a chain to the bell (a little bronze bell-shape that catches the soot, black inside
// and below), a ring under it, three fine chains down to the lamp: a boat-shaped bronze lamp with two nozzles, a filling hole, a foot ring
const smokeBell = () => mk(30, 58, (img) => { const cx = 15;
  ceilEye(img, cx); chain(img, cx, 10, 25, { s: 5 });
  turned(img, cx, [[25, 1.2], [26, 2.2], [27, 3.2], [29, 4], [31, 4.6], [33, 5.6], [35, 7.2], [36, 8]], BZ, 3, { tone: (x, y, t) => y >= 34 ? t - 1 : y === 25 ? t + 1 : t });
  for (let x = cx - 8; x < cx + 8; x++) img.px(x, 37, Math.abs(x + 0.5 - cx) < 6 ? DP[0] : BZ[1]);
  for (let y = 31; y <= 36; y++) for (let x = cx - 6; x < cx + 6; x++) if (img.a(x, y) && H(x >> 1, y >> 1, 41) > 0.72) over(img, x, y, step(img.get(x, y), -1));
  ring(img, cx, 39.5, 0.6, 1.8, I, 3);
  for (const ex of [-8, 0, 8]) fine(img, cx + (ex < 0 ? -1 : ex > 0 ? 1 : 0), 41, cx + ex, ex ? 47 : 46);
  // the lamp: a low boat-shaped body, two nozzles, a filling hole on the discus, a ring foot under it
  solid(img, (X, Y) => Math.min(ellD(X, Y, cx, 49.5, 6.4, 2.8), segD(X, Y, cx - 6, 49, cx - 10, 48) - 1.1, segD(X, Y, cx + 6, 49, cx + 10, 48) - 1.1), BZ, 3, { box: [cx - 12, 45, cx + 12, 53], hw: 1.5, crown: 0.75 });
  img.px(cx, 47, DP[0]); img.px(cx + 1, 47, BZ[2]); for (let x = cx - 2; x <= cx + 1; x++) img.px(x, 53, BZ[1]);
  for (const [x, y] of [[cx - 4, 51], [cx - 3, 51], [cx + 2, 52]]) over(img, x, y, VG[0]);
  flameStub(img, cx - 10, 46); flameStub(img, cx + 10, 46);
  return [[cx - 10, 46], [cx + 10, 46]]; });

// ------------------------------------------------------------ sc_bone_corona
// a small corona of bones, seen side-on as the band it is: a chain to a kneecap boss, four fine chains out to the band; the band built in three courses
// (knuckle ends, thighbones laid end to end, vertebrae), four clay lamp cups set on it, a short drop of a vertebra and a kneecap under the middle
const boneCorona = () => mk(52, 56, (img) => { const cx = 26, by = 36;
  ceilEye(img, cx); chain(img, cx, 10, 20, { s: 5 });
  solid(img, (X, Y) => ellD(X, Y, cx + 0.5, 22.5, 2.8, 2.2), BO, 2, { box: [cx - 4, 19, cx + 5, 26], hw: 1.6, crown: 0.8 });
  for (const ex of [5, 17, 34, 46]) fine(img, cx + (ex < cx ? -1 : 1), 24, ex, by - 2);
  // the band: knuckle ends on top, two thighbones end to end, a row of vertebrae
  for (let k = 0; k < 12; k++) knob(img, 4.5 + k * 3.85, by, 1.55, { b: 2 + (k > 7 ? 1 : 0) });
  longBone(img, 4, by + 3.5, 25, by + 3.5, { w: 2.2, b: 2, side: -1 }); longBone(img, 47, by + 3.5, 27, by + 3.5, { w: 2.2, b: 3, side: 1 });
  for (let k = 0; k < 8; k++) vertebra(img, 3 + k * 6, by + 6, 0, { b: 2 + (k > 4 ? 1 : 0) });
  // the drop: a vertebra and a kneecap under the middle
  vertebra(img, cx - 3, by + 10, 1, { b: 2 }); solid(img, (X, Y) => ellD(X, Y, cx + 0.5, by + 18.5, 2.4, 2), BO, 2, { box: [cx - 3, by + 15, cx + 4, by + 22], hw: 1.4, crown: 0.8 });
  // the cups: four small clay lamp cups set in the band, each with its wick
  const fl = []; for (const x of [9, 20, 31, 42]) { for (let j = 0; j < 3; j++) for (let i = -2 + (j === 2 ? 1 : 0); i <= 2 - (j === 2 ? 1 : 0); i++) img.px(x + i, by - 4 + j, idx(CY, 2 + (j === 0 ? 1 : 0) + (i === 2 - (j === 2 ? 1 : 0) ? 1 : i <= -1 ? -1 : 0)));
    img.px(x, by - 4, DP[0]); flameStub(img, x, by - 5); fl.push([x, by - 5]); }
  return fl; });

// ------------------------------------------------------------ sc_dove_lamp
// a bronze lamp cast as a dove, hung level from a ring by two short chains to its shoulder and its back (a bird hung, not a lamp with a handle):
// a raised head on its neck with a beak and a dark eye, a round breast, the folded wing laid along its side with its feathers cut in and its
// primaries crossing the tail, the tail spread in a fan, and the wick burning in a small spout at the fan's root; tucked feet; verdigris in
// the hollows
const doveLamp = () => mk(32, 52, (img) => { const cx = 16;
  ceilEye(img, cx); chain(img, cx, 10, 31, { s: 5 }); ring(img, cx, 33, 0.8, 2.2, BZ, 3);
  for (let k = 0; k <= 5; k++) { img.px(Math.round(cx - 1 - k * 0.8), 35 + k, k % 2 ? BZ[2] : BZ[4]); img.px(Math.round(cx + 1 + k * 0.6), 35 + k, k % 2 ? BZ[2] : BZ[4]); }
  const fan = (X, Y) => { const t = Math.max(0, Math.min(1, (cx - 6 - X) / 8)); return segD(X, Y, cx - 6, 44, cx - 14, 41) - (1.3 + t * 1.6); };
  const body = (X, Y) => Math.min(ellD(X, Y, cx - 1, 44, 6.2, 3.8), circD(X, Y, cx + 3.6, 43.2, 3.6), segD(X, Y, cx + 4.6, 41.5, cx + 6.6, 38.4) - 1.7, circD(X, Y, cx + 7.2, 36.9, 2.6), fan(X, Y));
  solid(img, body, BZ, 3, { box: [cx - 17, 32, cx + 11, 49], hw: 1.8, crown: 0.75 });
  // the head: the beak, the eye; the tail's fan split into three feather tips at its end
  img.px(cx + 10, 37, BZ[5]); img.px(cx + 11, 37, BZ[4]); img.px(cx + 10, 38, BZ[2]); img.px(cx + 7, 36, DP[0]); img.px(cx + 8, 36, BZ[5]);
  for (const [x, y] of [[cx - 15, 40], [cx - 16, 41], [cx - 15, 42], [cx - 16, 43]]) img.px(x, y, 0);
  for (const [x, y] of [[cx - 13, 40], [cx - 12, 41], [cx - 13, 42], [cx - 12, 43]]) over(img, x, y, BZ[2]);
  // the folded wing: a lit shield along the side from the shoulder back over the tail, its covert feathers cut as scallops, three primaries
  for (let x = cx - 9; x <= cx + 3; x++) { const t = (x - cx + 9) / 12, y0 = Math.round(42 - t * 1.5), y1 = Math.round(45 - Math.abs(t - 0.55) * 2); for (let y = y0; y <= y1; y++) over(img, x, y, y === y0 ? BZ[5] : x > cx - 1 ? BZ[4] : BZ[3]); }
  for (const x of [cx - 1, cx - 4, cx - 7]) { over(img, x, 44, BZ[1]); over(img, x + 1, 45, BZ[1]); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) over(img, cx - 8 - i, 43 + k - (i > 1 ? 1 : 0), BZ[k === 0 ? 4 : 2]);
  for (const [x, y] of [[cx - 3, 47], [cx + 1, 47], [cx + 4, 46], [cx - 6, 46]]) over(img, x, y, VG[0]);
  // the tucked feet under the breast
  img.px(cx + 2, 48, BZ[2]); img.px(cx + 3, 48, BZ[3]); img.px(cx + 4, 48, BZ[2]);
  // the spout at the fan's root, under the tail, its wick burning
  img.px(cx - 8, 47, BZ[2]); img.px(cx - 9, 47, BZ[3]); img.px(cx - 10, 47, BZ[3]); img.px(cx - 10, 46, DP[0]); flameStub(img, cx - 10, 45);
  return [[cx - 10, 45]]; });

// ------------------------------------------------------------ sc_root_crack
// roots let down through a crack in the vault from the graves over it: a jagged break in the soffit with its broken lip lit and crumbs off it; three
// roots of unequal girth leaving from three points along it, each tapering in a slow bend to a curled, forked tip; lit on their east sides
const rootCrack = () => mk(46, 58, (img) => {
  // the break in the soffit: a jagged dark crack (a little earth showing in it), the broken tufa lip round it lit where it faces the light, its
  // underside dark; crumbs hanging off the lip
  const g = (x) => { const v = (x - 6) / 34; return v < 0 || v > 1 ? -1 : Math.round(Math.pow(Math.sin(Math.PI * v), 0.6) * 4.2 + (H(x >> 1, 0, 63) > 0.5 ? 1 : 0) - (H(x >> 2, 1, 65) > 0.6 ? 2 : 0)); };
  for (let x = 4; x <= 42; x++) { const d = g(x); for (let y = 0; y <= d; y++) img.px(x, y, y < d - 1 && H(x >> 2, y, 64) > 0.55 ? EA[1] : DP[0]);
    const l0 = Math.max(0, d + 1), lip = x > 8 && x < 38 ? 2 : 1; for (let k = 0; k < lip; k++) img.px(x, l0 + k, k === 0 ? (x > 22 ? TF[5] : TF[4]) : TF[2]); }
  // a root: a tapering line from w0 to 1 px along pts, the east side lit; tip pixels after
  const root = (pts, w0, b, tip) => { const P = []; for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < 8; k++) { const t = k / 8; P.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t, (i + t) / (pts.length - 1)]); }
    for (const [x, y, v] of P) { const w = Math.max(1, Math.round(w0 * (1 - v * 0.85))); for (let k = 0; k < w; k++) img.px(Math.round(x) + k - (w >> 1), Math.round(y), idx(WD, b + (k === w - 1 && w > 1 ? 1 : k === 0 && w > 2 ? -1 : 0))); }
    if (tip) for (const [x, y] of tip) img.px(x, y, WD[b]); };
  // three roots of unequal girth from three points along the crack: a thick one far down, a middling one, a thin one curling
  root([[13, 4], [12, 12], [14, 20], [13, 28], [11, 34], [9, 39]], 4.5, 2, [[8, 39], [7, 38], [7, 37], [10, 40], [11, 41], [11, 42]]);
  root([[12, 9], [9, 12], [6, 13]], 1.5, 2, [[5, 12], [5, 11]]);
  root([[27, 5], [28, 12], [26, 19], [27, 24], [30, 28]], 3, 3, [[31, 28], [32, 27], [29, 29], [29, 30]]);
  root([[28, 11], [31, 13], [33, 13]], 1.2, 3, [[34, 12]]);
  root([[37, 4], [38, 9], [37, 13], [39, 16]], 2, 3, [[40, 16], [40, 15]]);
  // crumbs of tufa off the lip and caught in the roots
  for (const [x, y] of [[19, 6], [22, 9], [33, 7]]) { img.px(x, y, TF[3]); img.px(x + 1, y, TF[4]); img.px(x, y + 1, TF[2]); img.px(x + 1, y + 1, TF[3]); }
  return []; });

// ------------------------------------------------------------ sc_incense_burner
// a terracotta incense burner on three cords from a ring and a ceiling hook: a domed lid pierced with triangles and a knob, a round bowl with two
// lugs where the cords tie, a foot ring; a thread of smoke curling up from the piercings
const incenseBurner = () => mk(30, 56, (img) => { const cx = 15;
  const hy = ceilHook(img, cx); ring(img, cx + 3, hy + 2, 1, 2.6, I, 3);
  for (const [ex, ey] of [[cx - 8, 35], [cx + 1, 31], [cx + 10, 35]]) twine(img, [[cx + 3, hy + 4], [ex, ey]], RG, 2);
  // the lid and the bowl
  turned(img, cx + 1, [[29, 1.2], [30, 2], [31, 4], [32, 6], [34, 8], [36, 9]], CY, 2);
  for (let x = cx - 9; x < cx + 11; x++) img.px(x, 36, x > cx + 4 ? CY[4] : CY[3]);
  turned(img, cx + 1, [[37, 9.6], [39, 10], [41, 9.4], [43, 8], [44, 6.4], [45, 4]], CY, 2);
  for (let x = cx - 2; x <= cx + 3; x++) img.px(x, 46, TC[1]);
  for (const x of [cx - 10, cx + 11]) { img.px(x, 37, CY[2]); img.px(x, 38, CY[1]); }
  // the piercings: small dark triangles in a ring round the lid
  for (const [x, y] of [[cx - 5, 34], [cx - 1, 33], [cx + 3, 33], [cx + 7, 34], [cx + 1, 31]]) { img.px(x, y, DP[0]); img.px(x + 1, y, DP[0]); img.px(x, y - 1, DP[0]); }
  // a band of stamped rings round the bowl
  for (let x = cx - 6; x <= cx + 6; x += 4) { img.px(x, 40, CY[1]); img.px(x + 1, 40, CY[3]); }
  // the smoke: a thin thread rising from the lid, curling west of the cords and thinning
  const P = []; for (let j = 0; j < 20; j++) P.push([cx - 3 + Math.sin(j * 0.55) * 2.2 - j * 0.15, 31 - j]); P.forEach(([x, y], j) => { if (j > 14 && j % 3 === 0) return; img.px(Math.round(x), y, j < 8 ? DT[4] : DT[3]); if (j < 6) img.px(Math.round(x) + 1, y, DT[3]); });
  return []; });

// ------------------------------------------------------------ sc_spoil_bucket
// the diggers' spoil bucket at the foot of a shaft: a pulley block slung from an iron strap at the top, its sheave, two falls of rope; on one the
// stave bucket by its iron bail (two iron hoops, oak staves), heaped over the rim with tufa spoil; the other fall hanging free to a whipped end
const spoilBucket = () => mk(30, 66, (img) => { const cx = 13;
  block(img, cx - 3, 0, 8, 2, I, 2, { hi: 1 }); for (let y = 2; y <= 5; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[4]); }
  block(img, cx - 4, 5, 10, 10, WD, 2, { hi: 1 }); ring(img, cx + 1, 10, 1.4, 3.4, WD, 3); img.px(cx, 9, I[3]); img.px(cx + 1, 9, I[4]); img.px(cx, 10, I[2]); img.px(cx + 1, 10, I[3]);
  // the falls: the bucket's down the west, the free one down the east to a whipped end
  rope(img, [[cx - 3, 14], [cx - 3, 24], [cx - 2, 30]], { w: 2, R: RG, b: 2 }); rope(img, [[cx + 5, 14], [cx + 6, 30], [cx + 5, 46], [cx + 7, 58]], { w: 2, R: RG, b: 2 });
  for (const [x, y] of [[cx + 6, 58], [cx + 7, 58], [cx + 6, 59], [cx + 7, 59]]) img.px(x, y, RB[2]); img.px(cx + 7, 60, RG[1]); img.px(cx + 6, 61, RG[1]);
  // the knot on the bail and the bail
  block(img, cx - 4, 30, 4, 3, RG, 2, { hi: 1 }); const bail = []; for (let k = 0; k <= 14; k++) { const a = Math.PI + k / 14 * Math.PI; bail.push([cx - 2 + Math.cos(a) * 9, 42 + Math.sin(a) * 9.5]); } rope(img, bail, { w: 2, R: I, b: 2, lay: 99 });
  // the spoil heaped over the rim
  for (let y = 34; y <= 41; y++) for (let x = cx - 11; x <= cx + 7; x++) { const top = 41 - Math.round(6 * Math.sqrt(Math.max(0, 1 - Math.pow((x + 0.5 - (cx - 2)) / 9.5, 2)))) + (H(x >> 1, 3, 77) > 0.6 ? 1 : 0); if (y < top) continue; let t = 3; if (y === top) t = x > cx - 2 ? 5 : 4; else if (H(x >> 1, y >> 1, 78) > 0.7) t = 2; img.px(x, y, TF[t]); }
  for (const [x, y] of [[cx - 5, 37], [cx + 1, 38]]) { img.px(x, y, TF[5]); img.px(x + 1, y, TF[6]); img.px(x, y + 1, TF[3]); img.px(x + 1, y + 1, TF[4]); }
  // the bucket: staves tapering to the foot, two hoops, the ears of the bail
  for (let y = 42; y <= 56; y++) { const hw = 9.5 - (y - 42) * 0.18; for (let x = Math.floor(cx - 2 - hw); x < Math.ceil(cx - 2 + hw); x++) { const u = (x + 0.5 - (cx - 2 - hw)) / (2 * hw), seam = Math.floor(u * 7 + 0.0001) !== Math.floor((u + 1 / (2 * hw)) * 7 + 0.0001); let c = idx(WD, 2 + (u > 0.62 && u < 0.86 ? 1 : u < 0.16 ? -1 : 0)); if (seam) c = WD[1]; if (y === 42) c = WD[4]; img.px(x, y, c); } }
  for (const y of [44, 53]) for (let x = cx - 12; x <= cx + 8; x++) if (img.a(x, y) && img.get(x, y) !== OL) { img.px(x, y, x > cx + 1 ? I[4] : I[2]); }
  for (const x of [cx - 11, cx + 6]) { img.px(x, 42, I[3]); img.px(x, 43, I[2]); }
  return []; });

// ------------------------------------------------------------ sc_fossor_beam
// the fossors' bearer: an oak beam slung under the vault on two iron stirrups, three forged hooks under it; on them a coil of rope, a cold clay lamp
// hung by its ring handle, and a withy basket by its handle
const fossorBeam = () => mk(60, 46, (img) => { const y0 = 7, y1 = 13;
  board(img, 2, y0, 56, y1 - y0 + 1, WD, 2, { seed: 41 }); for (let y = y0; y <= y1; y++) { img.px(2, y, WD[1]); img.px(57, y, WD[3]); } for (let x = 2; x <= 57; x++) img.px(x, y1, WD[0]);
  for (const sx of [7, 50]) { block(img, sx - 2, 0, 7, 2, I, 2, { hi: 1 }); for (let y = 2; y <= y1 + 1; y++) { img.px(sx, y, I[2]); img.px(sx + 1, y, I[3]); img.px(sx + 2, y, I[2]); } for (let x = sx; x <= sx + 2; x++) img.px(x, y1 + 1, I[1]); bolt(img, sx, 9, I, 3); }
  for (const hx of [14, 28, 46]) hook(img, hx, y1 + 1, 2);
  // the rope coil on the first hook
  for (let k = 0; k < 3; k++) { const r = 4.2 + k * 0.9, cy = y1 + 8 + r + k * 0.3, pts = []; for (let j = 0; j <= 24; j++) { const a = -Math.PI / 2 + j / 24 * Math.PI * 2; pts.push([15 + Math.cos(a) * r * 0.92, cy - r + 1 + r + Math.sin(a) * r * (Math.sin(a) > 0 ? 1.12 : 1)]); } rope(img, pts, { w: 2, R: RG, b: 2 + (k === 2 ? 1 : 0) }); }
  rope(img, [[18, y1 + 18], [19.5, y1 + 23], [19, y1 + 28]], { w: 2, R: RG, b: 2 }); img.px(19, y1 + 29, RB[2]); img.px(20, y1 + 29, RB[2]);
  // the cold lamp: a wire from the hook to its ring handle
  for (let y = y1 + 7; y <= y1 + 11; y++) img.px(30, y, I[3]); lucerna(img, 29, y1 + 12, { cold: true, b: 3 });
  // the withy basket: a handle arch on the hook, a woven body (two-by-two weave, lit on its east), a rim of twisted rods
  const bx = 48.5, by0 = y1 + 15; const arch = []; for (let k = 0; k <= 12; k++) { const a = Math.PI + k / 12 * Math.PI; arch.push([bx + Math.cos(a) * 6, by0 + Math.sin(a) * 7.5]); } rope(img, arch, { w: 2, R: WD, b: 3, lay: 2 });
  for (let y = by0; y <= by0 + 10; y++) { const hw = 7.5 - Math.max(0, (y - by0 - 6)) * 0.7; for (let x = Math.floor(bx - hw); x < Math.ceil(bx + hw); x++) { const u = (x + 0.5 - (bx - hw)) / (2 * hw); let t = 2 + (((x >> 1) + (y >> 1)) % 2 ? 1 : 0); if (u > 0.7) t += 1; if (u < 0.15) t -= 1; if (y === by0) t = 4; if (y === by0 + 1) t = 2; img.px(x, y, idx(WD, cl(t, 0, 5))); } }
  return []; });

export const ITEMS = [
  item('sc_smoke_bell', 'A bronze hanging lamp under its smoke bell: a chain from a ceiling eye to a little bronze bell that catches the soot, three fine chains under it to a boat-shaped lamp with two nozzles (flames)', 'ceil', smokeBell),
  item('sc_bone_corona', 'A small corona of bones seen side-on: a chain to a kneecap boss, four fine chains to the band (knuckle ends, thighbones laid end to end, vertebrae), four clay lamp cups set on it (flames), a short drop under it', 'ceil', boneCorona),
  item('sc_dove_lamp', 'A bronze lamp cast as a dove, hung level from a ring by two short chains to its shoulder and back: a raised head with beak and eye, a round breast, the folded wing with its feathers cut in and its primaries over the tail, the tail spread in a fan, the wick burning in a small spout at the fan\'s root (flames), tucked feet, verdigris in the hollows', 'ceil', doveLamp),
  item('sc_root_crack', 'Roots let down through a crack in the vault from the graves above: a jagged break in the soffit with its lit broken lip and crumbs, three roots of unequal girth from three points along it, tapering in slow bends to curled, forked tips', 'ceil', rootCrack),
  item('sc_incense_burner', 'A terracotta incense burner on three cords from a ring and a ceiling hook: a domed lid pierced with triangles, a round bowl with stamped rings and lugs, a thread of smoke curling up from it', 'ceil', incenseBurner),
  item('sc_spoil_bucket', 'The diggers\' spoil bucket at the foot of a shaft: a pulley block on an iron strap, two falls of rope, an oak stave bucket with two iron hoops on its bail heaped with tufa spoil, the free fall hanging to a whipped end', 'ceil', spoilBucket),
  item('sc_fossor_beam', 'The fossors\' bearer: an oak beam slung under the vault on two iron stirrups, three forged hooks under it holding a coil of rope, a cold clay lamp by its ring handle and a withy basket', 'ceil', fossorBeam),
];

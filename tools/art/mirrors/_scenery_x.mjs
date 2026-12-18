// The Gallery of Mirrors scenery: WALL pieces 8..13 (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
//  sw_bell_pull      Velvet bell pull            17x72 [40] a silver rosette and rod on the wall, a broad band of violet-black velvet hung over it
//                                                        between silver galloons, embroidered in silver, rubbed low down, cut to a point, a tassel
//  sw_snuffer_pole   Lamplighter's pole          72x15  an ebonised pole on two wall hooks: a silver ferrule, the snuffer's cone on its arm and the
//                                                        taper holder with a cold wax taper at the business end (the gallery's thousand candles)
//  sw_turned_portrait Portrait turned to the wall 44x56 a framed portrait hung face to the wall: raw timber back rails with a silver lip, the
//                                                        raised stretcher with its corner keys, the dark linen reverse, a cord up to an iron hook
//  sw_medallion      Mourning medallion          28x44  an oval of repoussé silver hung by a shell and ring from a nail: a ribbon-bound border, an urn
//                                                        under a weeping willow in relief, tarnish black in the hollows
//  sw_bracket_shelf  Mirror-backed wall shelf    37x48  a flat-topped bevelled mirror in a silver bead, a lacquer shelf across its foot on a
//                                                        silver console: a black vase with its dim ghost, a folded mourning veil
//  sw_crape_rosette  Crape rosette               20x52  a pleated mourning cockade of black crape pinned to the wall with a silver-headed pin, one streamer
//                                                        falling from behind it, turning once, cut on the slant
import * as LK from './_large_kit.mjs';
import { Img, mk, item, lift, over, block, screw, ring, link, chain, chainS, hook, cord, path, flameStub, solid, ball, lathe, moulding, mouldingRing, profile, mirror, starCrack,
  foldTone, crimp, segD, circD, ellD, boxD, smin, vn, keepClusters, step, stepAt, shade, H, idx, cl, frac, lerp, clamp, LX, LY,
  OL, SV, LQ, MG, CY, CR, FX, VL, SK, ST, MB, I, WD, BK, DP, FL, MO, MS, GL, PO, HL, LM, CRM, RB, RG, DT, HR, SH, HM, WX } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_bell_pull
// (round 1: redrawn by the LARGE builder; the narrow strap with its grip read as a syringe) the bell pull that rang below stairs: a silver
// rosette screwed to the wall with a short rod out from it; over the rod hangs a broad band of violet-black velvet between two silver
// galloons, a trailing stem embroidered down it in silver thread with its flowers and leaves set where the needle put them, the pile
// rubbed low down where hands took it; the band's end cut to a point and a tassel hung from it
const bellPull = () => LK.mk(17, 72, (img) => { const { SV, E, stamp, vl, H } = LK, VV = E.glassV, cx = 8;
  for (let X = 1; X <= 15; X++) { img.px(X, 6, SV[X > 11 ? 6 : X < 4 ? 4 : 5]); img.px(X, 7, SV[2]); }                         // the rod, knobbed ends
  img.px(1, 5, SV[4]); img.px(15, 5, SV[6]); img.px(1, 8, SV[2]); img.px(15, 8, SV[3]);
  stamp(img, ['.abba.', 'acddeb', 'adffeb', '.beeb.'], { a: SV[2], b: SV[4], c: SV[3], d: SV[5], e: SV[6], f: SV[7] }, cx - 2, 0);   // the rosette
  // the band: over the rod (its fold rounded on top), seven wide, down to its point
  const y0 = 4, y1 = 58, xl = cx - 3, xr = cx + 3;
  for (let Y = y0; Y <= y1 + 3; Y++) { const cut = Y > y1 ? Y - y1 : 0; for (let X = xl + cut; X <= xr - cut; X++) { if (Y === y0 && (X === xl || X === xr)) continue;
    let c = X === xl ? SV[2] : X === xr ? SV[4] : X === xr - 1 ? VV[1] : LK.E.deep[1]; if (Y === y0) c = VV[1];
    if (Y > 46 && Y < 57 && X > xl + 1 && X < xr - 1 && LK.vnoise(X / 2, Y / 3, 5) > 0.58) c = VV[1];                            // rubbed where hands took it
    if (cut) c = X === xl + cut ? SV[2] : X === xr - cut ? SV[4] : VV[0]; img.px(X, Y, c); } }
  // the embroidery: a stem wandering down the middle, its flowers, buds and leaves each its own and set at the needle's own spacing
  for (let Y = 10; Y < 55; Y++) { const X = cx + Math.round(Math.sin(Y / 4.3 + 1) * 0.9); img.px(X, Y, Y % 7 === 3 ? SV[2] : SV[3]); }
  const flower = ['.a.', 'aba', '.a.'], bud = ['a', 'b'], leafL = ['ab.', '.a.'], leafR = ['.ba', '.a.'];
  for (const [y, m, dx] of [[11, flower, -1], [17, leafR, 0], [22, bud, 1], [26, flower, 0], [31, leafL, -2], [35, bud, 0], [40, flower, -1], [45, leafR, 0], [50, bud, -1], [53, leafL, -1]])
    stamp(img, m, { a: m === flower ? VV[1] : SV[3], b: m === flower ? SV[5] : SV[4] }, cx + dx - (m[0].length >> 1), y);
  // the tassel: a silver cap, a ball head, the skirt in hanks of their own widths, the lit side right
  const ty = y1 + 4; stamp(img, ['.ab.', 'acdb', '.cc.'], { a: SV[3], b: SV[6], c: SV[2], d: SV[5] }, cx - 2, ty - 1);
  for (let Y = ty + 2; Y < 72; Y++) { const v = (Y - ty - 2) / (69 - ty), hw = 1.6 + v * 2.4; for (let X = Math.round(cx - hw); X <= Math.round(cx + hw); X++) {
    const hank = [cx - 3, cx - 1, cx + 2].includes(X); img.px(X, Y, hank ? LK.E.deep[0] : X > cx + 1 ? VV[1] : VV[0]); } }
  vl(img, cx + 1, ty + 3, 8, SV[3]); img.px(cx - 2, 71, 0); img.px(cx + 3, 71, 0);
  return []; });

// ------------------------------------------------------------ sw_snuffer_pole
// the lamplighter's pole for the gallery's candles, laid up on two iron hooks screwed to the wall: a long ebonised shaft with a silver ferrule
// at its butt; at its head a silver collar, the snuffing cone on its little arm (mouth down) and the taper holder, a cold wax taper in it
const snufferPole = () => mk(72, 20, (img) => { const py = 10;
  // the hooks: a round plate screwed to the wall, the iron arm down behind the pole and curled up under it into a cradle
  for (const hx of [13, 46]) { solid(img, (X, Y) => circD(X, Y, hx + 0.5, py - 5, 2.4), I, 2, { box: [hx - 3, py - 9, hx + 4, py - 2], hw: 1.4, crown: 0.7 }); img.px(hx, py - 5, I[1]);
    for (let y = py - 3; y <= py + 1; y++) { img.px(hx, y, I[2]); img.px(hx + 1, y, I[3]); }
    for (const [x, y, t] of [[hx - 2, py, 3], [hx - 2, py + 1, 2], [hx - 1, py + 2, 2], [hx, py + 3, 2], [hx + 1, py + 3, 3], [hx + 2, py + 2, 3], [hx + 3, py + 1, 4], [hx + 3, py, 4]]) img.px(x, y, I[t]); }
  // the shaft: ebonised, a lit top line broken where the finish is worn, the grain showing in short dark dashes
  for (let x = 4; x <= 58; x++) { img.px(x, py - 1, LQ[H(x >> 2, 1, 3) > 0.2 ? 4 : 3]); img.px(x, py, LQ[H(x >> 3, 2, 3) > 0.75 ? 1 : 2]); img.px(x, py + 1, LQ[1]); }
  // the silver ferrule at the butt
  for (let x = 2; x <= 5; x++) { img.px(x, py - 1, SV[x > 3 ? 6 : 5]); img.px(x, py, SV[4]); img.px(x, py + 1, SV[2]); } img.px(1, py, SV[3]);
  // the head: a silver collar; the taper tube straight on along the shaft with the cold taper's end in it; above it a short arm up and out,
  // and from the arm's end the snuffing cone, mouth down, on a little pin
  for (let x = 58; x <= 62; x++) { img.px(x, py - 2, SV[5]); img.px(x, py - 1, SV[x > 60 ? 6 : 5]); img.px(x, py, SV[4]); img.px(x, py + 1, SV[3]); img.px(x, py + 2, SV[2]); }
  for (let x = 63; x <= 67; x++) { img.px(x, py - 1, SV[5]); img.px(x, py, SV[3]); } for (let x = 68; x <= 70; x++) { img.px(x, py - 1, WX[0]); img.px(x, py, DT[4]); }
  cord(img, [[61, py - 3], [62, py - 6], [64.5, py - 8]], { w: 1, R: SV, b: 5 });
  lathe(img, 66, py - 9, [[0, 0.8], [1, 1.3], [2, 1.8], [3, 2.3], [4, 2.8], [5, 3.0]], SV, 4); for (let x = 63; x <= 68; x++) over(img, x, py - 4, SV[1]);
  return []; });

// ------------------------------------------------------------ sw_turned_portrait
// (round 1: redrawn by the LARGE builder; the pale canvas and its cross-bar read as a lit window or cupboard doors) a portrait hung face to the
// wall: the frame's back rails of raw timber mitred at the corners, a lip of its silver front just showing outside them; in the rebate the
// stretcher, raised a step off the linen, its corner keys driven in; the reverse of the canvas dark and dull, taut along the bars, the bars'
// shadow on it; two screw eyes and a cord up to an iron hook in the wall
const turnedPortrait = () => LK.mk(44, 56, (img) => { const { SV, BK, E, Z, I, H, vnoise } = LK, fx = 1, fy = 11, fw = 42, fh = 44, R = 4, S = 3;
  const LN = [E.deep[1], Z.hair[0], Z.hair[1], Z.hair[2]];
  for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) { const X = fx + i, Y = fy + j, d = Math.min(i, j, fw - 1 - i, fh - 1 - j);
    const side = d === j ? 'T' : d === fh - 1 - j ? 'B' : d === fw - 1 - i ? 'R' : 'L', along = side === 'T' || side === 'B' ? i : j;
    if (d === 0) { img.px(X, Y, SV[side === 'T' ? 5 : side === 'R' ? 4 : 1]); continue; }                                        // the silver lip
    if (d < R) { let t = (H(d, Math.floor((along + d * 5) / 9), 6) > 0.7 ? 1 : 0); if (d === 1 && side === 'T') t = 2; if (d === R - 1) t = 0;
      const mitre = (i === j || fw - 1 - i === j || i === fh - 1 - j || fw - 1 - i === fh - 1 - j); img.px(X, Y, mitre ? BK[0] : BK[t + 1]); continue; }
    const e = d - R;                                                                                                               // the stretcher
    if (e < S) { const ss = Math.min(i - R, j - R, fw - 1 - R - i, fh - 1 - R - j), s2 = ss === j - R ? 'T' : ss === fh - 1 - R - j ? 'B' : ss === fw - 1 - R - i ? 'R' : 'L';
      let t = 3; if (e === 0) t = s2 === 'T' || s2 === 'R' ? 4 : 1; if (e === S - 1) t = s2 === 'B' || s2 === 'L' ? 4 : 1; img.px(X, Y, BK[t]); continue; }
    // the linen: taut and a step lighter along the bars, the bars' shadow on it below and left, slack and darker in the middle
    const k = e - S, sl = Math.min(i - R - S, fw - 1 - R - S - i), st = j - R - S, sb = fh - 1 - R - S - j;
    let c = LN[2]; if (k === 0 && (st === 0 || i - R - S === 0)) c = LN[0]; else if (k === 0) c = LN[3]; else if (k === 1 && (st === 1 || i - R - S === 1)) c = LN[1];
    img.px(X, Y, c); }
  // the corner keys: a pair of wedges in each inside corner of the stretcher
  for (const [x, y, sx, sy] of [[fx + R + S, fy + R + S, 1, 1], [fx + fw - 1 - R - S, fy + R + S, -1, 1], [fx + R + S, fy + fh - 1 - R - S, 1, -1], [fx + fw - 1 - R - S, fy + fh - 1 - R - S, -1, -1]]) {
    img.px(x, y, BK[4]); img.px(x + sx, y, BK[3]); img.px(x, y + sy, BK[3]); img.px(x + sx, y + sy, BK[1]); }
  // a gallery label pasted on the linen, its corner torn away, its writing long faded to a smudge
  const lx = fx + 12, ly = fy + 15; for (let j = 0; j < 5; j++) for (let i = 0; i < 10; i++) { if (i + (4 - j) > 11 || (i === 9 && j === 0)) continue; img.px(lx + i, ly + j, j === 0 ? Z.fleshB[2] : i === 0 ? Z.fleshB[0] : Z.fleshB[1]); }
  for (const [i, j] of [[2, 2], [3, 2], [5, 2], [6, 2], [2, 3]]) img.px(lx + i, ly + j, Z.fleshB[0]);
  // the screw eyes, the cord up to the hook
  const ea = [fx + 7, fy + 2], eb = [fx + fw - 8, fy + 2], hk = [22, 2];
  for (const [ex, ey] of [ea, eb]) { img.px(ex, ey - 1, SV[4]); img.px(ex - 1, ey, SV[3]); img.px(ex + 1, ey, SV[5]); img.px(ex, ey, 0); }
  for (const [a, b, c] of [[ea, hk, Z.hair[2]], [eb, hk, Z.fleshB[1]]]) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.5); for (let s = 0; s <= n; s++) img.px(Math.round(LK.lerp(a[0], b[0], s / n)), Math.round(LK.lerp(a[1] - 1, b[1] + 1, s / n)), c); }
  img.px(hk[0], 0, I[3]); img.px(hk[0], 1, I[3]); img.px(hk[0] - 1, 2, I[2]); img.px(hk[0] + 1, 2, I[4]); img.px(hk[0] + 1, 1, I[3]);
  return []; });

// ------------------------------------------------------------ sw_medallion
// a mourning medallion of repoussé silver: an oval with a border of laurel (leaves in pairs, lit on their upper faces), a bead inside it, and on
// the sunk field an urn on a plinth under a weeping willow that grows from the west edge, its strands drooping; the field black with tarnish
// round the raised work; it hangs from a ribbon bow of the same silver on a nail
const medallion = () => mk(32, 46, (img) => { const cx = 16, cy = 27, rx = 13, ry = 16;
  const ov = (X, Y) => ellD(X, Y, cx, cy, rx, ry);
  // the rim: an arris, a torus bound with a ribbon in a spiral (its bands slant one way all round), a bead, then the sunk field
  profile(img, ov, [0, 9, 31, 44], [[4, 1], [4, 1], [4, 0], [3, -1], [4, 1], [1, -1], ...Array(14).fill([1, 0])], SV, {
    orn: (x, y, nx, ny, d, t) => { if (d < 1 || d > 3) return t; const a = Math.atan2(ny, nx), k = frac(a * 18 / (2 * Math.PI) + d * 0.22); return k < 0.3 ? t - 2 : t; } });
  // the field: black tarnish, a step brighter high on the east where the light rubs it
  for (let y = 0; y < 46; y++) for (let x = 0; x < 32; x++) { const s = ov(x + 0.5, y + 0.5); if (s > -6) continue; img.px(x, y, SV[x > cx + 2 && y < cy - 4 ? 2 : 1]); }
  // the urn in relief: a covered urn on a square plinth, lit east, its handles, a cloth swag over its shoulder
  lathe(img, cx + 2, cy - 4, [[0, 0.8], [1, 1.6], [2, 1.0], [3, 2.6], [4, 1.8], [5, 3.6], [8, 4.8], [10, 4.4], [12, 2.6], [13, 1.4], [14, 1.6], [15, 3.0], [16, 3.0]], SV, 4);
  for (const f of [-1, 1]) { const hx = cx + 2 + f * 5.6; for (const [dx, dy] of [[0, 0], [0, 1], [0, 2], [-f, 3]]) img.px(Math.round(hx + dx * 1), cy + 1 + dy, SV[f > 0 ? 5 : 3]); }
  block(img, cx - 3, cy + 13, 10, 3, SV, 3, { hi: 2 });
  for (const [x, y] of [[cx - 2, cy + 3], [cx - 1, cy + 4], [cx, cy + 4], [cx + 1, cy + 5], [cx + 2, cy + 5], [cx + 3, cy + 5], [cx + 4, cy + 4], [cx + 5, cy + 4], [cx + 6, cy + 3]]) img.px(x, y, SV[x > cx + 2 ? 6 : 5]);
  // the willow: a trunk out of the field's west edge, a bough arching over the urn, three strands hanging from it, tapering, leaves in ticks
  cord(img, [[cx - 8.5, cy + 14], [cx - 8.2, cy + 7], [cx - 7, cy - 2], [cx - 4.5, cy - 8], [cx - 0.5, cy - 10.5], [cx + 3, cy - 10]], { w: 2, R: SV, b: 3 });
  for (const [sx, sy, L] of [[cx - 6.5, cy - 4, 11], [cx - 4, cy - 8, 10], [cx - 1, cy - 10, 6], [cx + 2, cy - 10, 4]]) for (let k = 1; k < L; k++) { const x = Math.round(sx - 0.6 * Math.sin(k / 4)), y = Math.round(sy + k); img.px(x, y, SV[k % 3 === 0 ? 4 : 3]); if (k % 3 === 0 && k > 2) img.px(x - 1, y - 1, SV[3]); }
  // it hangs from a ring through a little shell on its head, on a nail
  for (let y = 9; y <= 12; y++) for (let x = cx - 3; x <= cx + 3; x++) { const r = Math.hypot(x + 0.5 - cx, (y + 0.5 - 12.5) * 1.3); if (r > 3.4) continue; img.px(x, y, SV[(x + 40) % 2 ? 3 : x > cx ? 5 : 4]); }
  ring(img, cx, 6.2, 1.0, 2.6, SV, 4); screw(img, cx - 1, 1, SV, 5);
  return []; });

// ------------------------------------------------------------ sw_bracket_shelf
// (round 1: redrawn by the LARGE builder; the arched plate read as a dome) a little wall shelf: a flat-topped plate of bevelled mirror in a
// silver bead, the bevel lit along its top and right edges; across the plate's foot a black lacquer shelf with a silver nosing, held on a carved
// silver console that narrows to an acorn; on the shelf a black lacquer vase with a silver lip and a square of crape folded in three, the
// vase's dim ghost in the glass behind it
const bracketShelf = () => LK.mk(37, 48, (img) => { const { SV, LQ, GL, CR, mould, archMask, inset, glass, PROF, tarnish, turned, stamp } = LK;
  const fb = [3, 0, 31, 30]; mould(img, archMask(...fb, 0), fb, PROF.bead, SV, 3, { wear: tarnish(91, { lim: 0.62 }) });
  const gb = [7, 4, 23, 22]; glass(img, inset(...gb, 0, 2), gb, { win: [0.58, 0.1, 0.3, 0.44], floor: 0.74, cornice: false, glints: [[0.25, 0.6, 3]], fox: 0.5, seed: 92 });
  for (let j = 0; j < gb[3]; j++) for (let i = 0; i < gb[2]; i++) { const d = Math.min(i, j, gb[2] - 1 - i, gb[3] - 1 - j); if (d > 1) continue;      // the bevel
    const side = d === j ? 'T' : d === gb[3] - 1 - j ? 'B' : d === gb[2] - 1 - i ? 'R' : 'L';
    img.px(gb[0] + i, gb[1] + j, { T: [GL[6], GL[5]], R: [GL[5], GL[4]], L: [GL[2], GL[3]], B: [GL[1], GL[2]] }[side][d]); }
  const vase = [[13, 2.2], [14, 2.2], [15, 1.4], [17, 1.6], [19, 3], [22, 3.6], [24, 3.2], [26, 2]];
  turned(img, 13, vase.map(([y, w]) => [y - 1, w]), GL, 2, { hi: 0, lo: 0 });                                                     // its ghost, a step up and over
  for (let y = 12; y < 26; y++) for (let x = 9; x < 18; x++) if (img.get(x, y) === LK.idx(GL, 3)) img.px(x, y, GL[2]);
  turned(img, 11, vase, LQ, 3); for (let x = 8; x < 15; x++) { if (img.a(x, 13)) img.px(x, 13, x > 11 ? SV[6] : SV[4]); if (img.a(x, 14)) img.px(x, 14, SV[2]); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) img.px(20 + i, 23 + j, CR[j === 0 ? (i > 5 ? 5 : 4) : i === 8 ? 4 : j === 2 ? 1 : 3]);   // the crape
  for (let i = 1; i < 8; i++) img.px(20 + i, 22, CR[i > 4 ? 4 : 3]);
  for (let x = 1; x <= 35; x++) { img.px(x, 27, LQ[x > 30 ? 7 : 6]); img.px(x, 28, LQ[4]); img.px(x, 29, SV[x > 28 ? 6 : x > 5 ? 5 : 3]); img.px(x, 30, SV[2]); img.px(x, 31, LQ[1]); }
  turned(img, 18, [[32, 6], [34, 5], [36, 3.6], [39, 2.6], [41, 2], [42, 2.8], [43, 3], [44, 2.6], [45, 1.8], [46, 1], [47, 0.6]], SV, 4);
  for (const x of [12, 22]) stamp(img, ['abc', 'b.d', 'cdd'], { a: SV[3], b: SV[5], c: SV[4], d: SV[2] }, x, 32);
  return []; });

// ------------------------------------------------------------ sw_crape_rosette
// a mourning cockade of black crape: a round of pleats set radially (each pleat's east face lit, its fold dark) round a silver-headed pin
// that holds it to the wall; one streamer falls from behind it, turns once to show its narrow edge, and is cut on the slant to a single point
const crapeRosette = () => mk(22, 56, (img) => { const cx = 11, cy = 10;
  // the streamer first (it comes from behind the rosette)
  for (let y = cy + 4; y <= 52; y++) { const sway = Math.sin((y - cy) / 13) * 1.6, tw = Math.abs(y - 37), hw = tw < 3 ? 1 + tw * 0.7 : 3.2 - (y - cy) * 0.012, x0 = cx + sway - hw, cut = y > 46 ? (y - 46) * 1.1 : 0;
    for (let x = Math.round(x0 + cut); x < Math.round(cx + sway + hw); x++) { const u = (x + 0.5 - x0) / (2 * hw); let t = 2 + foldTone(u * 1.6 + 0.2, 1); if (tw < 3) t = u > 0.5 ? 3 : 1; img.px(x, y, idx(CR, t)); } }
  crimp(img, () => true, cx - 5, cy + 5, cx + 6, 52, CR, 3);
  // the pleats: radial folds round the centre, the outer edge scalloped a little where each pleat turns
  for (let y = 0; y < 24; y++) for (let x = 0; x < 22; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx), k = frac(a * 14 / (2 * Math.PI) + 0.1);
    if (r > 8.6 + (k < 0.5 ? 0.5 : -0.2)) continue; let t = 2 + (k < 0.18 ? -1 : k < 0.5 ? 0 : k < 0.75 ? 1 : 0); const lit = (dx * LX + dy * LY) / (r || 1); if (r > 6 && lit > 0.4 && k >= 0.5 && k < 0.75) t += 1; if (r > 7.6 && lit < -0.3) t -= 1;
    if (r < 3.6) t = r < 2.8 ? 1 : 2; img.px(x, y, idx(CR, t)); }
  ball(img, cx, cy, 2.1, SV, 4); img.px(cx - 1, cy, SV[2]);
  return []; });

export const ITEMS = [
  lift(item('sw_bell_pull', 'Velvet bell pull', 'wall', bellPull), 40),
  item('sw_snuffer_pole', "Lamplighter's pole", 'wall', snufferPole),
  item('sw_turned_portrait', 'Portrait turned to the wall', 'wall', turnedPortrait),
  item('sw_medallion', 'Mourning medallion', 'wall', medallion),
  item('sw_bracket_shelf', 'Mirror-backed wall shelf', 'wall', bracketShelf),
  item('sw_crape_rosette', 'Crape rosette', 'wall', crapeRosette),
];

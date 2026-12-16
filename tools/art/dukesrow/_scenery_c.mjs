// Dukes' Row, floor scenery part C (roster in _scenery_a.mjs): the gardeners', the coach house's and a cabinet piece.
//  sf_garden_engine  sf_tripod_ladder  sf_coach_wheel  sf_sedan_poles  sf_cut_frame  sf_ormolu_jar
import { mk, item, lathe, solid, block, moulding, moss, streak, crack, bed, giltLine, bead, giltV, giltBall,
  limb, arcBar, spline, stroke, scrollPts, wire, bar, lit, band, up, dn, idx, cylTone, H, cl, lerp, tp,
  LS, CR, LM, GD, BZ, IR, CP, GV, ST, LF, GR, BK, WD, FS, DT, FC, BN, DP, VG, RU, RB, HL, EA, MS, CD, SK, GILT, BOLE } from './_scenery_kit.mjs';

const volute = (img, cx, cy, r, a0, turns, dir, R, b, w = 1) => wire(img, scrollPts(cx, cy, r, r * 0.28, a0, turns, dir, 40), R, b, w);
// a spoked wheel seen square: iron tyre, felloes (ramp FR), spokes, a hub with a cap; o.lining a gilt line round the felloe
function wheel(img, cx, cy, R, o = {}) { const n = o.n ?? 12, FR = o.FR || ST, fb = o.fb ?? 3, hub = o.hub ?? 5, tw = o.tyre ?? 2, fw = o.felloe ?? 4;
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.13); limb(img, cx + Math.cos(a) * (hub - 1), cy + Math.sin(a) * (hub - 1), cx + Math.cos(a) * (R - tw - fw + 1), cy + Math.sin(a) * (R - tw - fw + 1), o.sw0 ?? 3, o.sw1 ?? 2, FR, fb); }
  for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > R) continue; const s = (dx * 0.6 - dy * 0.8) / d, a = Math.atan2(dy, dx);
    if (d > R - tw) img.px(x, y, IR[cl(2 + (s > 0.5 ? 2 : s > 0 ? 1 : s < -0.6 ? -1 : 0) + (d > R - 0.8 && s > 0.3 ? 0 : 0), 0, 5)]);
    else if (d > R - tw - fw) { const joint = Math.abs(((a + Math.PI) / (Math.PI / 3)) % 1 - 0.5) > 0.47; let t = fb + (s > 0.45 ? 1 : s < -0.45 ? -1 : 0) + (d > R - tw - 1 ? 1 : 0); if (joint) t -= 1;
      img.px(x, y, o.lining && Math.abs(d - (R - tw - fw / 2 - 0.2)) < 0.5 && !joint ? GILT[s > 0 ? 3 : 2] : idx(FR, t)); } }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > hub) continue; const s = (dx * 0.6 - dy * 0.8) / Math.max(0.5, d);
    img.px(x, y, d > hub - 1.2 ? IR[s > 0.3 ? 4 : s < -0.3 ? 2 : 3] : o.cap && d < hub - 1.6 ? GILT[cl(2 + (s > 0.4 ? 1 : s < -0.4 ? -1 : 0), 0, 3)] : idx(FR, fb + (s > 0 ? 1 : 0))); }
  if (o.cap) { img.px(Math.round(cx), Math.round(cy), GILT[0]); } }

// ---------------------------------------------------------------- 18 a garden engine (a watering engine on wheels)
const gardenEngine = () => mk(54, 46, (img) => {
  const yb = 45, cx = 29;
  // the handles: two ash shafts out of the tub's west side to the grips, a rest leg under them
  limb(img, 18, 27, 3, 21, 2.4, 2.2, WD, 3); limb(img, 18, 29.5, 4, 24, 2, 2, WD, 2); limb(img, 10, 25, 9, yb, 2.2, 2.4, WD, 2); for (let i = 0; i < 4; i++) img.px(7 + i, yb, WD[2]);
  // the tub: oak staves, tapering a little to its foot, three copper hoops going green
  for (let y = 10; y <= 34; y++) { const r = lerp(13, 11.5, (y - 10) / 24); for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) { const u = (x + 0.5 - (cx - r)) / (2 * r); let t = 3 + cylTone(u); if ((x - cx + 40) % 4 === 0 && u > 0.08 && u < 0.92) t -= 1; if (y === 10) t += 1; if (y > 31) t -= 1; if (H((x - cx + 40) >> 2, y >> 2, 6) > 0.86) t -= 1; img.px(x, y, idx(WD, t)); } }
  for (const hy of [11, 20, 31]) for (let j = 0; j < 2; j++) { const r = lerp(13, 11.5, (hy + j - 10) / 24) + 0.4; for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) { const u = (x + 0.5 - (cx - r)) / (2 * r); const v = H(x >> 1, hy, 3) < 0.22; img.px(x, hy + j, v ? VG[1 + (j === 0 ? 1 : 0)] : idx(BZ, 4 + Math.round(cylTone(u) * 0.8) + (j === 0 ? 1 : -1))); } }
  for (let x = cx - 12; x < cx + 12; x++) img.px(x, 9, DP[1]);
  // the iron straps down to the axle and the near wheel
  limb(img, 32, 30, 36, 37, 2, 2, IR, 3);
  wheel(img, 36, 36.5, 8.5, { n: 8, FR: WD, fb: 2, hub: 2.6, tyre: 1.6, felloe: 2.2, sw0: 2, sw1: 1.6, rot: 0.3 });
  // the brass pump on the lid: its barrel, a fork and the lever, the rod into the barrel
  for (let y = 3; y < 10; y++) for (let i = 0; i < 5; i++) img.px(cx - 2 + i, y, idx(BZ, 4 + [-1, 0, 1, 2, 0][i] - (y === 9 ? 1 : 0)));
  for (let i = -1; i < 6; i++) { img.px(cx - 2 + i, 3, BZ[i > 2 ? 6 : 5]); img.px(cx - 2 + i, 9, BZ[3]); }
  img.px(cx, 1, BZ[4]); img.px(cx + 1, 1, BZ[5]); img.px(cx, 2, BZ[3]); img.px(cx + 1, 2, BZ[4]);
  limb(img, cx + 1, 2, 12, 7, 2, 1.8, IR, 3); limb(img, 12, 7, 9, 8, 2.6, 2.6, WD, 3); limb(img, cx - 3, 4, cx - 3, 8, 1.2, 1.2, IR, 4);
  // the branch pipe: copper out of the barrel's east side, a gooseneck up to a brass nozzle; verdigris at its joints
  wire(img, [[cx + 3, 7], [36, 7], [41, 6.5], [44, 4], [46, 2.5]], BZ, 4, 2); for (const [x, y] of [[36, 7], [37, 8]]) img.px(x, y, VG[2]);
  for (let i = 0; i < 3; i++) { img.px(46 + i, 2 - (i > 1 ? 1 : 0), BZ[5 + (i === 1 ? 1 : 0)]); img.px(46 + i, 3 - (i > 1 ? 1 : 0), BZ[3]); }
  // wet at the tub's foot, green slime in the stave joints there
  moss(img, cx - 12, 30, 24, 5, 0.3, 4, { foot: true });
});

// ---------------------------------------------------------------- 19 a gardener's tripod ladder
const tripodLadder = () => mk(36, 100, (img) => {
  const yb = 99, L = (y) => lerp(13, 4, (y - 6) / (yb - 6)), Rr = (y) => lerp(20, 26, (y - 6) / (yb - 6));
  // the third leg, a pole splayed out behind
  limb(img, 18, 7, 32, yb, 2.6, 3, WD, 2); for (let i = 0; i < 3; i++) img.px(31 + i, yb, WD[1]);
  // the rungs, then the rails over them (ash, lit east and on their tops), a capping block with the pole's bolt
  for (let y = 15; y < yb - 4; y += 9) { const x0 = Math.round(L(y)) + 1, x1 = Math.round(Rr(y)); for (let x = x0; x < x1; x++) { img.px(x, y, WD[4]); img.px(x, y + 1, WD[2]); } }
  limb(img, 13, 6, 4, yb, 2.6, 3.2, WD, 3); limb(img, 20, 6, 26, yb, 2.6, 3.2, WD, 3);
  block(img, 11, 3, 12, 4, WD, 3, { chips: false }); img.px(17, 4, IR[4]); img.px(17, 5, IR[1]);
  // a pair of topiary shears hung by one bow over a rung, blades closed and down; a hedge line reel spiked at the foot
  const ry = 42; limb(img, 10, ry - 1, 11, ry + 9, 2, 2, WD, 3); limb(img, 13, ry + 1.5, 12, ry + 9, 2, 2, WD, 4); for (let i = 0; i < 4; i++) img.px(9 + i, ry - 2 + (i > 1 ? 1 : 0), WD[3]);
  img.px(11, ry + 9, IR[4]); img.px(12, ry + 9, IR[3]); limb(img, 11, ry + 10, 9, ry + 23, 2, 1, IR, 4); limb(img, 12.5, ry + 10, 10.5, ry + 22, 1.4, 1, IR, 3);
  for (let y = yb - 12; y <= yb; y++) img.px(30, y, IR[y > yb - 3 ? 2 : 3]); img.px(29, yb - 13, IR[4]); img.px(30, yb - 13, IR[4]); img.px(31, yb - 13, IR[3]);
  for (let y = yb - 10; y < yb - 4; y++) for (let x = 27; x < 34; x++) img.px(x, y, y === yb - 10 || y === yb - 5 ? WD[x > 30 ? 4 : 3] : idx(RB, 2 + ((x + y) % 3 === 0 ? 1 : 0) + (x === 27 ? -1 : x === 33 ? 1 : 0)));
  bed(img, 25, yb, 10, 2, 3);
});

// ---------------------------------------------------------------- 20 a coach wheel hung on a wheelwright's stand
// the wheel off the coach for its tyre, hung by its hub on the iron arm of an oak A-frame stand, its tyre a hand off the ground;
// the stand's splayed legs and sill show below it and between its spokes
const coachWheel = () => mk(52, 56, (img) => {
  const yb = 55, cx = 26, cy = 26, R = 23;
  // the stand, behind the wheel: two splayed oak legs from the hub down to a sill, a cross-rail, the iron arm the hub rides on
  for (const d of [-1, 1]) limb(img, cx + d * 1.5, cy - 2, cx + d * 19, yb - 3, 4, 4.5, WD, d > 0 ? 3 : 2, { flatEnds: true });
  for (let x = cx - 14; x <= cx + 14; x++) for (let j = 0; j < 3; j++) img.px(x, 40 + j, idx(WD, 2 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (x > cx + 10 ? 1 : 0)));
  for (let x = cx - 24; x <= cx + 24; x++) for (let j = 0; j < 4; j++) img.px(x, yb - 3 + j, idx(WD, 2 + (j === 0 ? 2 : j === 3 ? -1 : 0) + (x > cx + 20 ? 1 : x < cx - 21 ? -1 : 0)));
  for (const x of [cx - 24, cx + 21]) for (let j = 0; j < 4; j++) img.px(x + 1, yb - 3 + j, WD[1]);
  wheel(img, cx, cy, R, { n: 12, FR: ST, fb: 3, hub: 6, tyre: 2, felloe: 4, lining: true, cap: true, sw0: 3.2, sw1: 2.2 });
  // the arm's square end through the hub cap and the linchpin across it
  for (const [i, j, t] of [[-1, -1, 4], [0, -1, 4], [-1, 0, 3], [0, 0, 3]]) img.px(cx + i, cy + j, IR[t]); img.px(cx + 1, cy - 2, IR[2]); img.px(cx + 1, cy + 1, IR[2]);
  // the road's mud dried on the lower felloes and the tyre, thicker toward the foot
  for (let k = 0; k < 18; k++) { const a = Math.PI * (0.18 + 0.64 * H(k, 2, 3)), d = R - 1 - H(k, 3, 3) * 5, x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d); if (img.a(x, y) && img.a(x + 1, y)) { img.px(x, y, DT[3]); img.px(x + 1, y, DT[2]); if (H(k, 4, 3) > 0.5) img.px(x, y + 1, DT[2]); } }
  moss(img, cx - 24, yb - 1, 49, 2, 0.25, 6, { foot: true });
});

// ---------------------------------------------------------------- 21 sedan chair poles stood in their rack
const sedanPoles = () => mk(24, 108, (img) => {
  const yb = 107;
  // the rack: two oak posts on a socketed sill, a notched rail across at 52, ball caps
  for (const x of [2, 19]) { limb(img, x + 1.5, 50, x + 1.5, yb, 3, 3, WD, 2); giltBall(img, x + 2, 48, 1.8, { max: 2 }); }
  block(img, 1, yb - 6, 22, 7, WD, 2, { chips: false }); for (const x of [7, 13]) for (let i = 0; i < 4; i++) img.px(x + i, yb - 6, WD[0]);
  // the poles: plain ash, lit along their east side, a blunt brass ferrule capping each head (flat-topped, dull), a brass band where the strap rides
  for (const [x, top] of [[8, 3], [14, 7]]) { for (let y = top + 3; y <= yb - 6; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, WD[[2, 3, 4][i] + (y > yb - 10 ? -1 : 0)]);
    for (let y = top; y < top + 4; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, BZ[cl([3, 4, 5][i] + (y === top ? 0 : 0) - (y === top + 2 ? 2 : 0), 0, 6)]); for (let i = 0; i < 3; i++) img.px(x + i, top - 1, BZ[[3, 4, 4][i]]);
    for (let i = 0; i < 3; i++) { img.px(x + i, top + 26, BZ[[3, 4, 5][i]]); img.px(x + i, top + 27, BZ[[2, 3, 3][i]]); }
    // the leather loop on its iron staple
    img.px(x + 3, top + 31, IR[3]); for (const [dx, dy] of [[3, 32], [4, 33], [4, 34], [4, 35], [3, 36], [2, 36], [4, 36]]) img.px(x + dx, top + dy, dx >= 4 ? WD[2] : WD[1]); }
  // the rail over the poles with its notches
  for (let x = 2; x < 22; x++) for (let j = 0; j < 3; j++) { const notch = (x >= 8 && x <= 10) || (x >= 14 && x <= 16); if (notch && j < 2) continue; img.px(x, 52 + j, idx(WD, 3 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (x === 21 ? 1 : 0))); }
  moss(img, 1, yb - 2, 22, 3, 0.2, 5, { foot: true });
});

// ---------------------------------------------------------------- 22 an empty gilt frame, its canvas cut out
const cutFrame = () => mk(38, 54, (img) => {
  const yb = 53, x0 = 3, y0 = 6, x1 = 34, y1 = 48, mw = 5;
  // the moulding: outer bead, cove, flat, ogee and sight edge, the top and east members in the light
  const prof = [2, 0, 1, 2, 0];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dl = x - x0, dr = x1 - x, dt = y - y0, db = y1 - y, d = Math.min(dl, dr, dt, db); if (d >= mw) continue;
    const side = d === dt ? 1 : d === dr ? 0.5 : d === db ? -1 : -0.6; img.px(x, y, idx(GILT, prof[d] + (side > 0.8 ? (d === 0 ? 0 : 1) : side > 0 ? 0 : -1) + (d === 2 && (x + y) % 3 === 0 ? -1 : 0))); }
  // the canvas left in the frame where the knife ran round: a ragged strip of dark varnished paint along the sight edge
  for (let y = y0 + mw; y <= y1 - mw; y++) for (let x = x0 + mw; x <= x1 - mw; x++) { const d = Math.min(x - x0 - mw, x1 - mw - x, y - y0 - mw, y1 - mw - y), rag = 1 + Math.floor(H((x + y) >> 1, 3, 5) * 2.6); if (d < rag) img.px(x, y, d === rag - 1 ? HL[3] : (y < 20 ? HL[2] : EA[3])); }
  // a flap of the canvas the knife did not finish, hanging from the top rail and curling forward, its back the raw linen
  for (let j = 0; j < 13; j++) { const w = Math.max(1, 6 - Math.floor(j / 2.6)), x = 22 + Math.round(j * 0.25); for (let i = 0; i < w; i++) img.px(x + i, y0 + mw + 1 + j, i === w - 1 ? FC[3] : j < 9 ? (i < 2 ? HL[2] : HL[3]) : FC[2]); }
  // rocaille: shells and C-scrolls breaking out at the corners and over the top
  const shell = (cx, cy, r, up) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.3 || (up ? j > 1 : j < -1)) continue; const a = Math.atan2(j, i), rib = Math.floor((a + 4) / 0.55) & 1; img.px(cx + i, cy + j, GILT[cl(2 + (i - j > 1 ? 1 : 0) - rib + (d > r - 0.8 ? 0 : 0), 0, 3)]); } };
  shell(18, y0 - 1, 4, true); img.px(18, y0 - 5, GILT[3]);
  for (const [cx, cy, a0, dir] of [[x0 + 1, y0 + 1, 0, -1], [x1 - 1, y0 + 1, Math.PI, 1], [x0 + 1, y1 - 1, 0, 1], [x1 - 1, y1 - 1, Math.PI, -1]]) { volute(img, cx, cy, 3, a0, 0.9, dir, GILT, 2, 2); }
  // wear: the gilt rubbed through to the red bole on the lower corners and a knock on the east member
  for (const [x, y] of [[x0 + 1, y1 - 3], [x0 + 2, y1 - 2], [x1 - 2, y1 - 1], [x1 - 1, 30], [x1, 31]]) img.px(x, y, BOLE[(x + y) & 1]);
  // the blocks it is stood on, off the damp floor
  for (const x of [7, 26]) block(img, x, yb - 3, 6, 4, WD, 2, { chips: false });
});

// ---------------------------------------------------------------- 23 a lidded jar with ormolu mounts on a carved stand
const ormoluJar = () => mk(26, 50, (img) => {
  const cx = 13, yb = 49;
  // the stand: ebonised, on four scroll feet (two seen), a carved gilt apron, its top
  for (const [x, d] of [[5, -1], [20, 1]]) wire(img, [[x + 0.5, 43], [x + 0.5 + d * 0.6, 46], [x + 0.5 + d * 1.6, 48.5]], BK, 3, 2);
  bar(img, 4, 42, 18, 2, BK, 3); for (let x = 6; x < 20; x++) { const k = (x - 6) % 4; img.px(x, 44, GILT[k === 1 ? 3 : k === 3 ? 1 : 2]); if (k === 1 || k === 2) img.px(x, 45, GILT[k === 1 ? 2 : 1]); }
  // the gilt foot mount, the jar of plum-black glaze with a cold gloss on its shoulder, the gilt collar, the lid and its knob
  lathe(img, cx, 38, 41, (y) => lerp(5, 6.6, (y - 38) / 3), (x, y, l) => idx(GILT, 2 + band(l)));
  const rOf = (y) => { const t = (y - 13) / 24; return t < 0.25 ? lerp(5.2, 9.3, Math.sin((t / 0.25) * Math.PI / 2)) : t < 0.55 ? 9.5 : lerp(9.5, 5.6, Math.pow((t - 0.55) / 0.45, 1.3)); };
  lathe(img, cx, 13, 37, rOf, (x, y, l, u) => { let t = 1 + band(l); if (u > 0.38 && u < 0.58 && y > 16 && y < 30) t = (y < 22 ? 4 : 3); else if (u > 0.3 && u < 0.66 && y > 17 && y < 27) t = Math.max(t, 2); return idx(CP, t); });
  for (let x = cx - 9; x <= cx + 9; x++) if (img.a(x, 19) && (x & 1)) { img.px(x, 19, GILT[x > cx ? 2 : 1]); if (img.a(x, 20)) img.px(x, 20, GILT[1]); }
  lathe(img, cx, 11, 13, () => 6.2, (x, y, l) => idx(GILT, 2 + band(l) + (y === 11 ? 1 : 0)));
  lathe(img, cx, 6, 10, (y) => Math.sqrt(Math.max(0, 42 - (y - 11) * (y - 11) * 1.4)), (x, y, l) => idx(CP, 1 + band(l)));
  for (let x = cx - 7; x <= cx + 6; x++) { img.px(x, 10, GILT[x > cx ? 2 : 1]); }
  giltBall(img, cx + 0.5, 3.4, 2.2); img.px(cx, 5, GILT[1]); img.px(cx + 1, 5, GILT[2]);
  // the ormolu handles: a gilt C-scroll on each shoulder
  for (const [x, d] of [[cx - 9, -1], [cx + 9, 1]]) { wire(img, [[x, 15], [x + d * 2.4, 17], [x + d * 2.2, 21], [x, 22.5]], GILT, d > 0 ? 3 : 2, 1); img.px(x + d * 2, 16, GILT[d > 0 ? 3 : 2]); }
});

export const ITEMS = [
  item('sf_garden_engine', 'Garden engine', gardenEngine),
  item('sf_tripod_ladder', "Gardener's tripod ladder", tripodLadder),
  item('sf_coach_wheel', 'Spare coach wheel', coachWheel),
  item('sf_sedan_poles', 'Sedan chair poles in a rack', sedanPoles),
  item('sf_cut_frame', 'Empty gilt frame', cutFrame),
  item('sf_ormolu_jar', 'Lidded jar with ormolu mounts', ormoluJar),
];

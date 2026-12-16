// The Bone Yards large B (roster in _large_a.mjs): the bier under its pall, the Ashwardens' pyre, the Watch's lantern post.
import { lerp } from './_large_kit.mjs';
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, ba, shade, post, beam, pole, cord, rope, bar, rivet, ring, padlock, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, slate,
  earthHeap, sod, turf, watchLantern, handBell, wheel, drape, H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, BN, DT, RU, GB, RB, AS, HL, FS, LS, CRM, BZ, CP, FL } from './_large_kit.mjs';

// ---------------------------------------------------------------- the bier under its pall
// a bier of oak (bed top 32 over the floor, its side rails run out past both ends as the carrying grips) with a coffin on it, and over the
// coffin a herse: four iron uprights and a ridge rail (two seen) that hold the black pall off the lid; the pall falls in folds nearly to the
// ground, a pale border and fringe at its hem and a long cross on its side; a wreath of yew laid on top
const bierHerse = () => mk(132, 76, (img) => {
  const yb = 75, top = 25;
  // the bier: legs and stretcher, side rails with grips
  for (const x of [24, 102]) { post(img, x, 46, 5, 29, WD, 2, { seed: x }); rc(img, x - 1, 73, 7, 2, WD[1]); }
  beam(img, 24, 64, 83, 3, WD, 2, { seed: 4 });
  for (const [x0, x1, flip] of [[2, 24, 0], [107, 130, 1]]) for (let x = x0; x < x1; x++) { const fromEnd = flip ? x1 - 1 - x : x - x0, th = fromEnd < 6 ? 2 : 3, y0 = 43 + (th === 2 ? 1 : 0); for (let j = 0; j < th; j++) img.px(x, y0 + j, WD[j === 0 ? 4 : j === th - 1 ? 2 : 3]); if (fromEnd === 0) for (let j = 0; j < th; j++) img.px(x, y0 + j, WD[flip ? 4 : 2]); }
  // the pall: hung from the ridge between two finialled uprights, sagging between them; it falls in folds that fan out as they drop, so its
  // sides flare, and its hem hangs lowest at the four corners, a bone-pale border and a fringe along it
  const cxp = 66, hwT = 45, hwB = 50, yT = 30, yH = 58, hwAt = (y) => lerp(hwT, hwB, cl((y - yT) / (yH - yT), 0, 1)), hem = (x) => yH + Math.round(4 * Math.pow(cl(Math.abs(x + 0.5 - cxp) / hwB, 0, 1), 3));
  const sag = (x) => top + Math.round(3 * Math.sin(Math.max(0, Math.min(1, (x - 28) / 76)) * Math.PI)), ridge = (x) => x < 28 ? top + Math.round((28 - x) * 0.5) : x > 104 ? top + Math.round((x - 104) * 0.5) : sag(x);
  const folds = []; for (let p = 0, k = 0; p < 2 * hwT; k++) { const w = 6 + Math.floor(H(k, 2, 7) * 5); folds.push([p, Math.min(w, 2 * hwT - p)]); p += w; }
  for (let y = yT; y < yH + 6; y++) for (let x = 14; x < 118; x++) { const hw = hwAt(y), u = (x + 0.5 - cxp) / hw; if (Math.abs(u) > 1 || y >= hem(x)) continue;
    const v = (y - yT) / (yH - yT), pp = (u + 1) * hwT, f = folds.find(([f0, fw]) => pp >= f0 && pp < f0 + fw) || folds[folds.length - 1], ph = (pp - f[0]) / f[1], crest = 0.35 + 0.2 * v;
    let t = 2; if (ph < 0.12) t = 1; else if (Math.abs(ph - crest) < 0.13) t = 3; else if (ph > 0.86 && v > 0.3) t = 1; if (u > 0.86) t += 1; img.px(x, y, BK[cl(t, 0, 4)]); }
  for (let x = 20; x < 112; x++) { const y0 = ridge(x); for (let y = y0; y < yT; y++) img.px(x, y, BK[y === y0 ? 4 : y === y0 + 1 ? 3 : 2]); img.px(x, yT, BK[3]); }
  // the border band along the hem (bone-pale, a running stitch of madder), then the fringe
  for (let x = 14; x < 118; x++) { const hw = hwAt(yH), u = (x + 0.5 - cxp) / hw; if (Math.abs(u) > 1) continue; const y0 = hem(x);
    for (let j = 0; j < 5; j++) img.px(x, y0 + j, LM[j === 0 ? 2 : j === 4 ? 0 : u > 0.8 ? 2 : 1]); if (x % 4 < 2) img.px(x, y0 + 2, CP[1]);
    const fl = 3 + ((x >> 1) % 3 === 1 ? 1 : 0); for (let j = 0; j < fl; j++) img.px(x, y0 + 5 + j, (x % 2 === 0) ? LM[j < 2 ? 1 : 0] : (j < 2 ? BK[1] : 0)); }
  // the long cross worked on its side
  for (let y = 33; y < 53; y++) { img.px(65, y, LM[1]); img.px(66, y, LM[2]); img.px(67, y, LM[1]); } for (let x = 58; x < 75; x++) { img.px(x, 38, LM[2]); img.px(x, 39, LM[1]); img.px(x, 40, BK[1]); }
  // the herse uprights pierce the pall at its corners: dark iron finials, and the tented cloth falling off them
  for (const x of [27, 104]) { rc(img, x, top - 6, 2, 8, I[2]); img.px(x + 1, top - 6, I[3]); shape(img, (s) => s.ell(x + 1, top - 8, 2, 2.5, 1), { 1: { R: I, b: 1, mode: 'ball' } }); img.px(x, top - 11, I[2]); img.px(x + 1, top - 11, I[2]); img.px(x + 1, top - 12, I[2]); img.px(x + 1, top - 13, I[1]); for (let j = 0; j < 8; j++) { img.px(x - 1, top + 2 + j, BK[1]); img.px(x + 2, top + 2 + j, BK[3]); } }
  // a wreath of yew sprigs laid on the pall's ridge
  for (let i = 0; i < 18; i++) { const hgt = Math.round(3.5 * Math.sin((i + 0.5) / 18 * Math.PI)); for (let j = 0; j < hgt; j++) img.px(54 + i, top + 2 - j + (i > 4 && i < 13 ? 0 : 0), j === hgt - 1 ? (i > 9 ? E_GR(4) : E_GR(3)) : (i + j) % 3 === 0 ? LF[2] : E_GR(2)); }
  for (const [x, y, t] of [[60, top - 1, 1], [61, top - 1, 0], [62, top - 1, 1], [61, top, 0], [60, top, 0], [63, top + 1, 0]]) img.px(x, y, CP[t]);
  return []; });
const E_GR = (t) => GR[t];

// ---------------------------------------------------------------- the Ashwardens' pyre stack
// a split billet seen end-on: a half, a quarter or a slab of a log, each its own outline with the bark on its rounded side, a radial check; no rings
function billet(img, x, y, w, h, kind, seed) { const cxp = x + w / 2;
  const pts = kind === 0 ? [[0, h], [w, h], [w * 0.62, 0], [w * 0.25, 1]] : kind === 1 ? [[0, 1], [w * 0.4, 0], [w, 2], [w * 0.7, h], [w * 0.15, h - 1]] : kind === 2 ? [[0, h], [w * 0.2, 1], [w * 0.8, 0], [w, h - 1]] : [[1, h], [0, 2], [w * 0.5, 0], [w, 3], [w - 1, h]];
  const sh = shape(img, (s) => s.poly(pts.map(([a, b]) => [x + a, y + b]), 1), { 1: bx(WD, 3, { hi: 1, tone: (px, py) => (H(px + seed, py >> 1, 5) > 0.86 ? -1 : 0) }) });
  // the bark side (the curved face toward the outside of the log) and a check from the heart
  if (kind === 0 || kind === 3) for (let i = 0; i < w; i++) { for (let yy = y; yy < y + h; yy++) if (sh.get(x + i, yy)) { img.px(x + i, yy, i > w * 0.5 ? BK[4] : BK[3]); break; } }
  if (kind === 1) for (let yy = y; yy < y + h; yy++) { for (let i = w; i >= 0; i--) if (sh.get(x + i, yy)) { img.px(x + i, yy, BK[3]); break; } }
  if (kind === 2) for (let i = 0; i < w; i++) if (sh.get(x + i, y + h - 1)) img.px(x + i, y + h - 1, BK[2]);
  const hx = Math.round(cxp + (kind === 1 ? -1 : 0)), hy = y + (kind === 2 ? h - 2 : Math.round(h / 2)); for (let k = 0; k < 3; k++) on(img, hx + (kind === 0 ? k - 1 : 1 - k), hy + (kind === 2 ? -k : k - 1), WD[1]); }
// a long log side-on: bark (wood / bark) in plates, a cut end showing sapwood at the right
function longLog(img, x, y, w, h, seed) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (j + 0.5) / h; let t = 2 + (v < 0.3 ? 1 : v > 0.75 ? -1 : 0); if (H((x + i) >> 2, j, seed) > 0.8) t -= 1; if (((i + (j * 3)) % 11) === 0 && j > 0 && j < h - 1) t -= 1; img.px(x + i, y + j, idx(BK, t + 1)); } for (let j = 0; j < h; j++) { img.px(x + w - 1, y + j, WD[j === 0 ? 4 : 3]); img.px(x + w - 2, y + j, WD[2]); img.px(x, y + j, BK[1]); } }
// a faggot of brushwood bound with two withies, lying: w x h
function faggot(img, x, y, w, h, seed) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i < 2 || i > w - 3) && (j === 0 || j === h - 1)) continue; const tw = H(Math.floor((i + j * 7) / 5), j, seed); let c = j % 2 === 0 ? GB[tw > 0.5 ? 1 : 0] : BK[tw > 0.6 ? 3 : 2]; if (j === 0) c = GB[tw > 0.4 ? 2 : 1]; if (i < 2 || i > w - 3) c = tw > 0.5 ? WD[3] : BK[2]; img.px(x + i, y + j, c); }
  for (const bx0 of [Math.round(w * 0.28), Math.round(w * 0.7)]) for (let j = -1; j <= h; j++) { img.px(x + bx0, y + j, j === -1 ? CRM[1] : CRM[0]); img.px(x + bx0 + 1, y + j, j === -1 ? CRM[2] : CRM[1]); } }
// an urn of ashes: a turned profile (pts as [y, halfWidth]) on the foot line yb, R/b its ramp, a lid knob
function urn(img, cx, yb, pts, R, b) { const hgt = pts[pts.length - 1][0]; shape(img, (s) => s.turn(cx, pts.map(([y, w]) => [yb - hgt + y, w]), 1), { 1: cy(R, b, { hi: 1 }) }); }
const pyre = () => mk(212, 94, (img) => {
  const yb = 93;
  // the hearth: fired-clay slabs on the ground, cracked by the heat, bone-pale ash drifted on and off it
  for (let k = 0, x = 8; x < 132; k++) { const w = 18 + Math.floor(H(k, 3, 2) * 10), ww = Math.min(w, 132 - x); box(img, x, 84, ww, 9, HL, 3, { hi: 1 }); for (let j = 1; j < 8; j++) if (H(k, j, 4) > 0.75) img.px(x + 3 + Math.floor(H(k, j, 5) * (ww - 6)), 84 + j, HL[1]); img.px(x, 85, HL[1]); x += w; }
  // the crib: five courses, long logs and courses of split sticks laid across in turn
  for (let c = 0; c < 5; c++) { const y = 77 - c * 7;
    if (c % 2 === 0) { longLog(img, 18, y, 106, 7, c); for (let x = 18; x < 124; x++) img.px(x, y + 6, BK[1]); if (c === 2) { longLog(img, 14, y, 30, 7, 9); } }
    else { for (let x = 16; x < 125; x++) for (let j = 0; j < 7; j++) img.px(x, y + j, j < 2 ? BK[0] : DP[1]);
      // a course of split sticks laid across, side-on: two layers of grey-brown seasoned wood, their ends staggered, cold
      for (const [ly, lh] of [[y + 1, 3], [y + 4, 3]]) { let x = 16 + Math.floor(H(c, ly, 3) * 6); for (let k = 0; x < 123; k++) { const len = 12 + Math.floor(H(k, ly, c) * 16), e = Math.min(x + len, 124);
        for (let i = x; i < e; i++) for (let j = 0; j < lh; j++) { let t = j === 0 ? 2 : j === lh - 1 ? 0 : 1; if (i === e - 1) t += 1; if (H(i >> 2, j + ly, 7) > 0.88 && j === 1) t -= 1; img.px(i, ly + j, t < 0 ? BK[2] : GB[t]); }
        x = e + 1 + (H(k, ly, 9) > 0.6 ? 1 : 0); } } } }
  // the body board on top
  beam(img, 22, 37, 98, 5, WD, 2, { seed: 6 }); for (let x = 24; x < 118; x += 30) rc(img, x, 38, 2, 2, I[3]);
  // a winding sheet folded ready on the board (bone-pale linen, three folds)
  for (let j = 0; j < 4; j++) for (let i = 0; i < 22; i++) { if ((i === 0 || i === 21) && j === 0) continue; img.px(84 + i, 33 + j, BN[j === 0 ? 2 : j === 3 ? 0 : (i % 7 === 0 ? 0 : 1)]); } hl(img, 85, 35, 20, BN[0]);
  // faggots of brushwood: two lying at the foot, one leant against the left end
  faggot(img, 2, 78, 26, 6, 3); faggot(img, 6, 72, 22, 6, 7);
  for (let k = 0; k < 24; k++) { const X = 125 + Math.round(k * 0.25), Y = 82 - k; for (let i = 0; i < 6; i++) img.px(X + i, Y, i === 5 ? GB[2] : (i + k) % 3 === 0 ? BK[2] : GB[1]); } for (const k of [6, 17]) hl(img, 125 + Math.round(k * 0.25), 82 - k, 6, CRM[1]);
  // pale ash: on the hearth's foot and banked at its ends
  for (let x = 0; x < 140; x++) { const hgt = Math.round(3 + 2 * Math.sin(x * 0.17 + 1) + (x < 14 ? (14 - x) * 0.25 : 0)); if (x > 8 && x < 132) { if (H(x >> 2, 1, 7) > 0.55) img.px(x, 84, AS[3]); continue; } for (let j = 0; j < hgt; j++) img.px(x, yb - j, AS[j === hgt - 1 ? 3 : 2 - (j === 0 ? 1 : 0)]); }
  for (let x = 8; x < 132; x++) if (H(x >> 3, 2, 3) > 0.5) { img.px(x, 92, AS[2]); img.px(x, 91, AS[3]); }
  // the ash rake leant on the crib: an iron head with its teeth on the hearth, a long ash-wood haft
  pole(img, 140, 90, 132, 20, WD, 3, 2); rc(img, 126, 17, 13, 2, I[3]); hl(img, 126, 17, 13, I[4]); for (let x = 127; x < 139; x += 3) { img.px(x, 15, I[3]); img.px(x, 16, I[3]); } rc(img, 131, 19, 2, 2, I[2]);
  for (const [x, w] of [[3, 3], [11, 2], [133, 3], [137, 2], [60, 2], [99, 3]]) { const y = x < 20 || x > 130 ? 90 : 83; hl(img, x, y, w, BK[1]); hl(img, x, y + 1, w, BK[0]); img.px(x + w - 1, y, BK[3]); }
  // the urn cart: a slatted two-wheeled barrow of oak with handles out to a prop, three urns of ashes in it
  rc(img, 144, 62, 50, 3, WD[3]); hl(img, 144, 62, 50, WD[4]); rc(img, 144, 74, 50, 3, WD[2]); hl(img, 144, 74, 50, WD[3]);
  for (const x of [144, 160, 176, 191]) post(img, x, 62, 3, 15, WD, 2, { seed: x }); for (let x = 147; x < 191; x++) img.px(x, 68, WD[2]);
  rc(img, 144, 77, 52, 3, WD[2]); hl(img, 144, 77, 52, WD[3]);
  for (let x = 194; x < 210; x++) { img.px(x, 76 - Math.round((x - 194) * 0.2), WD[4]); img.px(x, 77 - Math.round((x - 194) * 0.2), WD[2]); } rc(img, 208, 72, 2, 3, WD[2]);
  post(img, 196, 79, 3, 14, WD, 2, { seed: 3 });
  urn(img, 154, 62, [[0, 1], [1, 2], [2, 3], [3, 4.5], [4, 3.5], [5, 5], [8, 6.5], [11, 6], [13, 4], [14, 4.5], [15, 4.5]], HL, 4);
  urn(img, 169, 62, [[0, 1.5], [1, 2.5], [2, 4], [4, 4], [4, 3.5], [16, 3.5], [16, 4.5], [18, 4.5]], I, 3);
  urn(img, 183, 62, [[0, 1], [1, 2.5], [2, 3.5], [3, 2.5], [5, 4.5], [8, 5], [10, 3.5], [11, 4], [12, 4]], DT, 3);
  for (const [x, y] of [[153, 51], [168, 50]]) { hl(img, x - 1, y, 3, BN[1]); } letters(img, 166, 52, 6, [5, 4, 5], I, 3, { seed: 2, lh: 2 });
  wheel(img, 168, 81, 12, { n: 10, R: WD, b: 3, nave: 3, fel: 3 });
  return []; });

// ---------------------------------------------------------------- the Watch's lantern post
const watchPost = () => mk(84, 152, (img) => {
  const yb = 151;
  // the plinth: knapped flint with freestone quoins and a chamfered cap
  flintWall(img, 16, 134, 26, 17, { ch: 6, seed: 4, nw: 5, nwr: 3 }); quoins(img, 16, 134, 17, { ch: 6, lw: 7, sw: 4, side: 'l', seed: 2 }); quoins(img, 42, 134, 17, { ch: 6, lw: 7, sw: 4, side: 'r', seed: 5 });
  ashlar(img, 14, 130, 30, 4, { b: 2, hi: 2, tool: false }); hl(img, 15, 133, 28, LM[0]);
  // the oak post with a lead cap, the Watch's row board nailed on, a hook on its left for the hand-bell
  post(img, 25, 22, 8, 108, WD, 2, { seed: 7 }); for (let j = 22; j < 130; j += 1) if (H(25, j >> 3, 3) > 0.7) img.px(26, j, WD[1]);
  for (let j = 0; j < 4; j++) hl(img, 29 - 1 - j, 18 + j, 2 + j * 2, j === 0 ? I[4] : I[j === 3 ? 2 : 3]); hl(img, 24, 22, 10, I[1]);
  box(img, 21, 92, 16, 14, GB, 1, { hi: 2 }); rivet(img, 22, 93, I, 3); rivet(img, 34, 93, I, 3); letters(img, 23, 97, 12, [7, 10, 5], GB, 1, { seed: 6 });
  rc(img, 19, 70, 6, 2, I[3]); hl(img, 19, 70, 6, I[4]); rc(img, 18, 70, 2, 5, I[3]); img.px(19, 75, I[2]);
  handBell(img, 15, 75);
  // the crook: an iron bar out of the post's head, curled over, a scrolled strut under it, two links and the lantern (lowest edge 92)
  const C = [[32, 34], [38, 27], [45, 22], [53, 19], [60, 19], [66, 22], [68, 27], [66, 31]];
  for (let k = 0; k + 1 < C.length; k++) { const [a, b] = C[k], [c, d] = C[k + 1]; for (let s = 0; s <= 12; s++) { const x = Math.round(a + (c - a) * s / 12), y = Math.round(b + (d - b) * s / 12); img.px(x, y, I[3]); img.px(x, y + 1, I[1]); img.px(x, y - 1, I[4]); } }
  for (let s = 0; s <= 30; s++) { const t = s / 30, x = Math.round(33 + 17 * t), y = Math.round(58 - 36 * t + 6 * Math.sin(t * Math.PI)); img.px(x, y, I[3]); img.px(x + 1, y, I[2]); }
  for (let a = 0; a < 20; a++) { const t = a / 20 * Math.PI * 1.6, x = Math.round(38 + Math.cos(t) * 3), y = Math.round(48 + Math.sin(t) * 3); img.px(x, y, I[3]); }
  rc(img, 31, 32, 3, 5, I[3]); rc(img, 31, 56, 3, 4, I[3]); rivet(img, 31, 33); rivet(img, 31, 57);
  for (const y of [31, 35]) { img.px(66, y, I[4]); img.px(66, y + 1, I[3]); img.px(65, y + 2, I[2]); img.px(67, y + 2, I[3]); }
  const fl = watchLantern(img, 66, 36);
  // the lantern pole with its hook, its foot on the turf and its head leant against the post, to lift the lantern down
  pole(img, 52, 150, 34, 68, WD, 3, 2); for (const [x, y] of [[34, 66], [35, 64], [36, 63], [37, 63], [38, 64]]) img.px(x, y, I[3]); img.px(38, 65, I[2]); rc(img, 33, 68, 3, 2, I[2]); img.px(33, 70, WD[1]);
  turf(img, 0, yb, 84, { seed: 21 });
  return [fl]; });

export const ITEMS = [
  lg('lg_bier_herse', 'A bier of oak (bed 32, its side rails run out past both ends as carrying grips) with a coffin under a black pall (its ridge 50 over the floor) laid over a herse of iron uprights and a ridge rail: the pall sags between the dark iron finials, falls in folds to a bone-pale border with a madder running stitch and a fringe, a long pale cross on its side; a wreath of yew on the ridge', 'floor', bierHerse),
  lg('lg_pyre_stack', 'The Ashwardens\' pyre, cold: a crib of five courses (long logs, and grey-brown split sticks laid across) on a hearth of heat-cracked fired-clay slabs, a body board on top; grey faggots of brushwood bound with withies, bone-pale ash banked at its ends, an ash rake leant on it; an urn cart with three urns of ashes (earthenware, lead, unglazed clay)', 'floor', pyre),
  lg('lg_watch_post', 'The Watch\'s lantern post: an oak post with a lead cap on a knapped-flint plinth, an iron crook with a scrolled strut from which the Watch lantern hangs on two links (lowest edge 92, flame 100), the row board nailed on, the hand-bell on a hook, a hook pole leant against the post to lift the lantern down (flames)', 'floor', watchPost),
];

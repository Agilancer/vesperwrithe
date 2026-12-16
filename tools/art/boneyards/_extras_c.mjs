// The Bone Yards extras C: columns (roster in _extras_a.mjs), all at the floor, 100..130 tall, five builds in five materials: a knapped-flint
// gate pier with freestone quoins, an Egyptian-revival mausoleum column in freestone, a silvered-oak lych-gate post on its padstone, a forked oak
// crutch under a yew limb, a polished granite obelisk on its steps. Each stands on its own kind of foot (never one base stamp).
import { ex, hl, vl, rc, on, shape, bx, cy, post, beam, rivet, ring, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, shade, step,
  H, cl, lerp, DP, ST, GR, LF, BK, WD, I, LM, LD, GB, RB , AS, FS } from './_extras_kit.mjs';

// a tuft of turf at a foot: 2..4 blades in a cluster, lit on the right
const tuft = (img, x, yb, n = 3, seed = 1) => { for (let k = 0; k < n; k++) { const X = x + k, h = 2 + Math.floor(H(X, yb, seed) * 3); for (let j = 0; j < h; j++) img.px(X, yb - j, GR[cl(1 + (j > 0 ? 1 : 0) + (k === n - 1 ? 1 : 0), 1, 4)]); } };

// ---- a gate pier of knapped flint, 24 wide, freestone quoins long-and-short up both corners, a freestone band at mid height, a moulded cornice
// block and a weathered pyramid cap; a chamfered plinth on two footing blocks; the gate's two iron pintles leaded into its side, rust under them
const flintPier = (img) => {
  const x0 = 4, w = 24, top = 23, foot = 104;
  flintWall(img, x0, top, w, foot - top, { ch: 7, seed: 21, nw: 4, nwr: 4 });
  quoins(img, x0, top, foot - top, { R: LD, side: 'l', lw: 7, sw: 4, ch: 9, seed: 3 });
  quoins(img, x0 + w, top, foot - top, { R: LD, side: 'r', lw: 4, sw: 7, ch: 9, seed: 11 });
  ashlar(img, x0 - 1, 60, w + 2, 4, { R: LD, b: 2, hi: 2, seed: 5, tool: false }); hl(img, x0 - 1, 64, w + 2, LD[0]);
  // the cornice block (top, face, hollow, face, drip) and the shadow it throws on the flint
  ashlar(img, 1, 17, 30, 6, { R: LD, b: 2, hi: 2, seed: 9 }); hl(img, 2, 20, 28, LD[1]); hl(img, 1, 22, 30, LD[0]); shade(img, x0, 23, w, 2, -1);
  // the weathered cap: a pyramid seen square-on, its right arris catching the moon; rain-worn runs down its face
  for (let y = 4; y < 17; y++) { const hw = lerp(1.5, 14, (y - 4) / 12), xa = Math.round(16 - hw), xb = Math.round(16 + hw);
    for (let x = xa; x < xb; x++) { let t = 2; if (x === xa) t = 1; else if (x === xb - 1) t = 4; else if (x >= xb - 3) t = 3; if (y === 16) t = Math.min(t, 2); img.px(x, y, LD[t]); } }
  for (const [x, y, l] of [[10, 12, 3], [19, 10, 4], [14, 13, 3]]) for (let j = 0; j < l; j++) on(img, x, y + j, LD[1]);
  rc(img, 15, 2, 2, 2, LD[3]); img.px(15, 2, LD[2]);
  // the plinth: a chamfered offset (the weathering) over two big footing blocks, rain splash darkening their feet
  for (let j = 0; j < 3; j++) { const xa = x0 - 1 - j, wa = w + 2 + 2 * j; hl(img, xa, foot + j, wa, LD[j === 0 ? 3 : 2]); img.px(xa, foot + j, LD[1]); img.px(xa + wa - 1, foot + j, LD[3]); }
  ashlar(img, 1, foot + 3, 15, 13, { R: LD, b: 1, seed: 12 }); ashlar(img, 16, foot + 3, 15, 13, { R: LD, b: 1, seed: 13 }); vl(img, 16, foot + 4, 12, LD[0]);
  for (let x = 1; x < 31; x++) { const hh = 2 + Math.floor(H(x >> 1, 1, 7) * 4); shade(img, x, 120 - hh, 1, hh, -1); }
  tuft(img, 1, 119, 3, 2); tuft(img, 27, 119, 3, 5); tuft(img, 13, 119, 2, 8);
  // the gate's pintles: an iron arm leaded into the quoin, an upright pin on its end
  for (const y of [36, 88]) { hl(img, 28, y, 3, I[3]); hl(img, 28, y + 1, 3, I[1]); vl(img, 30, y - 3, 3, I[4]); img.px(27, y, I[2]); rust(img, 26, y + 2, 5, { drift: 0 }); }
  for (const [x, y, l] of [[8, 65, 7], [22, 65, 10], [7, 24, 5], [19, 24, 4]]) limeRun(img, x, y, l, LD[2]); };

// ---- a mausoleum column, Egyptian revival in freestone: a square plinth, a round disc base, a shaft bound of papyrus stems (sheath leaves
// carved round its foot), five bindings under an open papyrus bell capital (fanned stems, lotus petals at its root) and a square abacus
const mausoleumColumn = (img) => {
  const cx = 14;
  shape(img, (s) => { s.rect(2, 110, 24, 10, 1); s.turn(cx, [[104, 9.5], [105, 10.5], [109, 10.5]], 2); s.turn(cx, [[44, 7.5], [103, 8.5]], 3);
    s.turn(cx, [[36, 8], [43, 8]], 4); s.turn(cx, [[14, 12.5], [17, 12], [22, 10.5], [28, 9], [35, 7.5]], 5); s.rect(6, 7, 16, 7, 6); },
  { 1: bx(LM, 1), 2: cy(LM, 1), 3: cy(LM, 1), 4: cy(LM, 1, { hi: 0 }), 5: cy(LM, 1), 6: bx(LM, 1) });
  const cut = (x, y) => { if (img.a(x, y)) img.px(x, y, step(img.get(x, y), -1)); };
  // the stems of the bundle: three grooves down the shaft
  for (let y = 44; y < 104; y++) { const hw = lerp(7.5, 8.5, (y - 44) / 59); for (const u of [-0.5, 0, 0.5]) cut(Math.round(cx + u * hw), y); }
  // sheath leaves round the foot: a pointed leaf over each stem
  for (const u of [-0.75, -0.25, 0.25, 0.75]) { const sx = cx + u * 8.4; for (let t = 0; t <= 8; t++) { const y = 103 - t, d = 2.2 * (1 - t / 8); cut(Math.round(sx - d), y); cut(Math.round(sx + d), y); } }
  // the five bindings
  for (const y of [37, 39, 41]) for (let x = 6; x < 22; x++) cut(x, y);
  // the bell: fanned stems up from the bindings, lotus petals at its root, the shadow of the rim under the abacus
  for (let k = -2; k <= 2; k++) { const x0 = cx + k * 2.6, x1 = cx + k * 4.6; for (let y = 29; y >= 17; y--) cut(Math.round(lerp(x1, x0, (y - 17) / 12)), y); }
  for (const k of [-1.5, -0.5, 0.5, 1.5]) { const px = Math.round(cx + k * 4); for (const [i, j] of [[-2, 34], [-2, 33], [-1, 32], [0, 31], [1, 32], [2, 33], [2, 34]]) cut(px + i, j); }
  hl(img, 6, 14, 16, LM[0]);
  // a sunk fillet round the plinth; rain streaks down from the abacus and a damp shadow at the foot of the shaft
  hl(img, 3, 113, 22, LM[0]); hl(img, 3, 114, 22, LM[2]);
  for (const [x, y, l] of [[8, 15, 7], [19, 15, 9], [17, 44, 6]]) limeRun(img, x, y, l, LM[0]);
  for (let x = 6; x < 22; x++) { const hh = 2 + Math.floor(H(x >> 1, 4, 3) * 3); for (let j = 0; j < hh; j++) cut(x, 103 - j); } };

// ---- an oak lych-gate post: jowled at its head under the tie-beam (incised along its face), chamfered with stops, set on a freestone
// padstone; the two curved arch braces spring from it into the beam, tenoned and pegged, the spandrels behind them open
const lychPost = (img) => {
  const pad = 98, bY = 6, bH = 8, pL = 17, pR = 27;
  // the braces: a curved oak timber 5 thick each side, its soffit a curve from low on the post up into the beam's end; the spandrel behind open
  for (const side of [-1, 1]) { const P = [[16.5, 46], [12, 31], [7, 18], [2.5, 14.5]].map(([x, y]) => [side < 0 ? x : 44 - x, y]), arc = [];
    for (let k = 0; k <= 120; k++) { const t = k / 120, u = 1 - t, f = (i) => u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i]; arc.push([f(0), f(1)]); }
    const cxr = side < 0 ? pL : pR, crn = [cxr, bY + bH];
    for (let y = bY; y < 50; y++) for (let x = 1; x < 43; x++) { if (side < 0 ? x >= pL : x < pR) continue; let d = 99, kk = 0; for (let k = 0; k < arc.length; k++) { const dd = Math.hypot(x + 0.5 - arc[k][0], y + 0.5 - arc[k][1]); if (dd < d) { d = dd; kk = k; } }
      const k0 = Math.max(0, kk - 1), k1 = Math.min(arc.length - 1, kk + 1), tx = arc[k1][0] - arc[k0][0], ty = arc[k1][1] - arc[k0][1], nx = -ty, ny = tx, sgn = Math.sign(nx * (crn[0] - arc[kk][0]) + ny * (crn[1] - arc[kk][1]));
      if (Math.sign(nx * (x + 0.5 - arc[kk][0]) + ny * (y + 0.5 - arc[kk][1])) !== sgn || d > 4.6) continue;
      const grain = Math.abs(d - 2.4) < 0.5 && H(kk >> 3, side + 2, 5) > 0.45;
      img.px(x, y, WD[d < 1.3 ? 2 : d > 3.6 ? (side < 0 ? 4 : 3) : grain ? 2 : 3]); } }
  // the post, jowled under the beam, its arrises chamfered between stops
  post(img, pL, bY + bH, 10, pad - bY - bH, WD, 3, { seed: 7 });
  for (let j = 0; j < 6; j++) { const g = j < 4 ? 1 : 6 - j - 1; hl(img, pL - g, bY + bH + j, 10 + 2 * g, WD[3]); img.px(pL - g, bY + bH + j, WD[2]); img.px(pR - 1 + g, bY + bH + j, WD[4]); }
  for (let y = 26; y < 90; y++) { img.px(pL + 1, y, WD[2]); img.px(pR - 2, y, WD[4]); }
  for (const y of [25, 90]) { img.px(pL + 1, y, WD[1]); img.px(pR - 2, y, WD[5]); }
  // the shoulders where the braces are tenoned into the post
  for (let y = 22; y < 50; y++) { if (img.a(pL - 1, y)) img.px(pL - 1, y, WD[1]); if (img.a(pR, y)) img.px(pR, y, WD[1]); }
  // the tie-beam: top lit, an incised line of lettering along its face, pegged at the post
  beam(img, 1, bY, 42, bH, WD, 3, { seed: 3, hi: 1 }); letters(img, 3, bY + 3, 38, [36], WD, 3, { lh: 3 });
  for (const [x, y] of [[20, 16], [23, 16], [19, 46], [24, 46], [4, 11], [39, 11]]) rivet(img, x, y, WD, 2);
  // the padstone: a squared freestone block with a weathered top sloping off the post's foot; turf at its feet
  ashlar(img, 11, pad, 22, 12, { b: 1, seed: 4 }); hl(img, 12, pad, 4, LM[2]); hl(img, 28, pad, 4, LM[2]);
  for (let x = 11; x < 33; x++) { const hh = 1 + Math.floor(H(x >> 1, 2, 4) * 3); shade(img, x, 110 - hh, 1, hh, -1); }
  tuft(img, 9, 109, 3, 3); tuft(img, 32, 109, 3, 6);
  // weather: a shake down the post and a few checks along the beam, each with the grain
  for (let j = 0; j < 9; j++) img.px(21 + (j > 5 ? 1 : 0), 60 + j, WD[1]);
  for (const [x, l] of [[8, 4], [31, 5]]) hl(img, x, bY + 6, l, WD[1]); };

// ---- a yew crutch: an old oak prop (a bough with its natural crotch) driven into the turf and packed with flints, an iron band below its fork, a padded saddle of folded
// sacking lashed into the crotch; the yew limb comes down out of its dark foliage and lies in the saddle, drooping on into flat needle fronds.
// Yew bark: fluted along the limb, purple-grey plates flaking off the red-brown under-bark
const yewCrutch = (img) => {
  const cx = 26;
  const yc = (x) => x < 26 ? lerp(12, 19, x / 26) : lerp(19, 27, (x - 26) / 22), hw = (x) => x < 26 ? lerp(5.5, 4.2, x / 26) : lerp(4.2, 1.6, (x - 26) / 22);
  // the prop: a seasoned oak bough with a natural crotch (the stem runs on up, a side limb leaves it at an angle), grain along each member
  shape(img, (s) => { s.turn(cx, [[42, 2.6], [99, 3.2]], 1); s.curve([[25, 46], [23.5, 37], [21, 26]], 2, 4); s.curve([[27.5, 46], [31, 39], [35, 30]], 3, 3); },
    { 1: cy(WD, 3), 2: cy(WD, 3), 3: cy(WD, 3) });
  for (const [x, y0, l] of [[cx - 1, 52, 7], [cx - 1, 68, 5], [cx + 1, 60, 6], [cx - 1, 82, 6], [cx + 1, 88, 5]]) for (let j = 0; j < l; j++) img.px(x, y0 + j, WD[2]);
  for (let k = 0; k < 7; k++) { img.px(Math.round(24 - k * 0.45), 42 - k * 2, WD[2]); if (k > 1) img.px(Math.round(29.5 + k * 0.8), 43 - k * 1.8 | 0, WD[2]); }
  rc(img, cx + 3, 66, 2, 2, WD[3]); img.px(cx + 4, 66, WD[4]); img.px(cx + 3, 68, WD[1]);
  hl(img, cx - 3, 47, 7, I[3]); hl(img, cx - 3, 48, 7, I[1]); img.px(cx + 2, 47, I[4]); rust(img, cx - 1, 49, 4, { drift: 0 });
  // the saddle: folded sacking in the crotch, a fold line, lashed with cord round both arms
  shape(img, (s) => s.poly([[17, 23], [36, 24], [33, 31], [27, 33], [21, 31]], 1), { 1: { R: RB, b: 2, mode: 'box', hi: 1 } });
  for (let x = 21; x < 33; x++) on(img, x, 27 + (x > 27 ? 1 : 0), RB[1]);
  for (const [x0, y0, x1, y1] of [[19, 29, 27, 33], [33, 29, 26, 33], [20, 26, 20, 31], [32, 26, 32, 31]]) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) img.px(Math.round(lerp(x0, x1, k / n)), Math.round(lerp(y0, y1, k / n)), RB[(k >> 1) % 2 ? 3 : 2]); }
  // the limb
  shape(img, (s) => { const top = [], bot = []; for (let x = 3; x <= 48; x++) { top.push([x, yc(x) - hw(x)]); bot.unshift([x, yc(x) + hw(x)]); } s.poly([...top, ...bot], 1); },
    { 1: { R: WD, b: 1, mode: 'cylH' } });
  for (let x = 4; x < 46; x++) { const h = hw(x), y = yc(x);
    for (const [k, off] of [[0, -0.15], [1, 0.45]]) if (H(x >> 2, k, 3) > 0.35) on(img, x, Math.round(y + off * h), WD[1]);
    if (x % 4 === 1 && H(x, 4, 7) > 0.2) { const py = Math.round(y - h * (H(x, 5, 7) > 0.5 ? 0.55 : 0.1)); on(img, x, py, AS[2]); on(img, x + 1, py, AS[1]); on(img, x, py + 1, AS[1]); on(img, x + 1, py + 1, AS[1]); if (H(x, 6, 7) > 0.5) { on(img, x + 2, py + 1, FS[3]); on(img, x + 2, py, FS[3]); } } }
  // yew fronds: flat, two-ranked (serrated both edges), dark, the moon on their upper needles
  const frond = (x0, y0, len, dir, droop) => { for (let k = 0; k < len; k++) { const x = x0 + dir * k, y = Math.round(y0 + droop * (k / len) ** 2), tip = k >= len - 2;
    const nu = tip ? 1 : k % 2 ? 1 : 2, nd = tip ? 0 : k % 2 ? 2 : 1;
    for (let j = -nu; j <= nd; j++) img.px(x, y + j, j === -nu ? (j < -1 ? GR[3] : LF[3]) : j === 0 ? LF[1] : j === nd ? LF[1] : LF[2]); } };
  shape(img, (s) => s.ell(8, 11, 7, 6, 1), { 1: { R: LF, b: 1, mode: 'box', hi: 1, rt: 1, lo: 1, lf: 0 } });
  for (const [x, y, l, d, dr] of [[8, 4, 8, -1, 2], [11, 7, 11, -1, 5], [8, 15, 8, -1, 4], [5, 9, 5, -1, 1], [7, 3, 9, 1, 2], [12, 9, 8, 1, 4], [10, 16, 6, 1, 3]]) frond(x, y, l, d, dr);
  for (const [x, y, l, dr] of [[30, 24, 8, 6], [37, 26, 8, 7], [43, 27, 8, 6], [46, 25, 7, 2], [22, 22, 6, 5]]) frond(x, y, l, 1, dr);
  // the foot: flints packed round it, a tuft each side
  for (const [x, y, rx, ry, s] of [[20.5, 97, 3, 2.4, 3], [32, 97.5, 3.2, 2, 5], [27, 98, 2.4, 1.6, 8]]) nodule(img, x, y, rx, ry, { seed: s });
  tuft(img, 16, 99, 3, 3); tuft(img, 35, 99, 4, 7); };

// ---- an obelisk of polished granite: two freestone steps and a plinth, a granite die with an incised panel under a freestone cavetto cornice,
// a tapering shaft whose right arris takes a hard gleam and a pyramidion; a laurel wreath cut frosted into the polish high on the shaft
const obelisk = (img) => {
  const cx = 15;
  ashlar(img, 1, 122, 28, 8, { b: 1, seed: 2 }); ashlar(img, 4, 116, 22, 6, { b: 1, seed: 3 }); ashlar(img, 6, 110, 18, 6, { b: 2, seed: 4 });
  for (let x = 1; x < 29; x++) { const hh = 1 + Math.floor(H(x >> 1, 3, 9) * 3); shade(img, x, 130 - hh, 1, hh, -1); }
  // the die: polished granite, banded hard across its width, an incised panel of lettering
  for (let y = 88; y < 110; y++) for (let x = 7; x < 23; x++) { let t = x === 7 ? 2 : x === 22 ? 5 : x >= 18 ? 4 : 3; if (y === 109) t -= 1; img.px(x, y, ST[t]); }
  for (let x = 9; x < 21; x++) { img.px(x, 91, ST[2]); img.px(x, 106, ST[4]); } for (let y = 91; y < 107; y++) { img.px(9, y, ST[2]); img.px(20, y, ST[4]); }
  letters(img, 10, 94, 10, [8, 10, 6, 9, 5], ST, 4, { lh: 2, lip: false });
  // the cornice: a cavetto flaring out under a lit fillet
  for (const [y, xa, xb, t] of [[82, 5, 25, 3], [83, 5, 25, 2], [84, 6, 24, 1], [85, 7, 23, 2], [86, 7, 23, 2], [87, 7, 23, 0]]) for (let x = xa; x < xb; x++) img.px(x, y, LM[cl(t + (x === xb - 1 && t > 0 ? 1 : 0), 0, 4)]);
  // the shaft: tapering, banded, the polish shown by one hard gleam on the right arris; a few dark crystals in pairs
  for (let y = 12; y < 82; y++) { const hw = lerp(4.5, 6.5, (y - 12) / 69), xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { const u = (x - xa) / (xb - xa); img.px(x, y, ST[x === xa ? 2 : x === xb - 1 ? 6 : x === xb - 2 ? 5 : u > 0.55 ? 4 : 3]); } }
  for (let k = 0; k < 9; k++) { const y = 16 + Math.floor(H(k, 1, 4) * 62), x = cx - 3 + Math.floor(H(k, 2, 4) * 5); img.px(x, y, ST[2]); img.px(x + 1, y, ST[2]); }
  // the pyramidion: a shadowed left facet and a lit right one
  for (let y = 3; y < 12; y++) { const hw = (y - 2.5) / 9 * 4.6; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y, ST[x < cx ? 2 : x === Math.round(cx + hw) - 1 ? 6 : 5]); }
  // a laurel wreath cut into the polish: frosted leaves in pairs round a ring, tied below with one ribbon tail
  for (let a = 0; a < 18; a++) { const t = a / 18 * Math.PI * 2, x = Math.round(cx - 0.5 + Math.cos(t) * 3.2), y = Math.round(30 + Math.sin(t) * 3.4); img.px(x, y, ST[2]); }
  for (let a = 0; a < 7; a++) { const t = -Math.PI / 2 + (a - 3) * 0.62, r0 = 4.4; for (const sd of [-1, 1]) { const tt = Math.PI / 2 + sd * (Math.PI / 2 + t + Math.PI / 2), x = Math.round(cx - 0.5 + Math.cos(tt) * r0), y = Math.round(30 + Math.sin(tt) * r0);
    img.px(x, y, ST[sd > 0 ? 5 : 4]); } }
  for (let j = 0; j < 4; j++) img.px(cx + (j > 1 ? 1 : 0), 34 + j, ST[4]);
  tuft(img, 1, 129, 3, 4); tuft(img, 26, 129, 3, 9); };

export const ITEMS = [
  ex('ex_flint_pier', 'A gate pier of knapped flint (120): freestone quoins long-and-short up both corners, a mid band, a moulded cornice block and a weathered pyramid cap, a chamfered plinth on footing blocks, the gate\'s two iron pintles leaded into its side', 'floor', 32, 120, flintPier),
  ex('ex_mausoleum_column', 'A mausoleum column, Egyptian revival in freestone (120): square plinth, disc base, a shaft of bound papyrus stems with sheath leaves at its foot, five bindings, an open papyrus bell capital with lotus petals, a square abacus', 'floor', 28, 120, mausoleumColumn),
  ex('ex_lych_post', 'An oak lych-gate post (110), its grain running along each timber: jowled under an incised tie-beam, chamfered between stops, two curved arch braces tenoned and pegged into it, on a freestone padstone', 'floor', 44, 110, lychPost),
  ex('ex_yew_crutch', 'A yew crutch (100): an oak prop cut with its natural crotch, packed with flints, an iron band under the crotch, a sacking saddle lashed in the crotch holding up a drooping red-brown yew limb that ends in flat needle sprays', 'floor', 56, 100, yewCrutch),
  ex('ex_obelisk_shaft', 'An obelisk of polished granite (130): two freestone steps and a plinth, a granite die with an incised panel under a cavetto cornice, a tapering shaft with a hard gleam on its right arris, a pyramidion, a laurel wreath cut frosted into the polish', 'floor', 30, 130, obelisk),
];

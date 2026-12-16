// Drowned Wharf extras, part c: columns (at 'floor', up to 130 tall) and the two light fixtures (roster in _extras_a.mjs). Every column carries
// its load the way it would: a salvaged mast stepped in stone under a bolster, a worm-eaten pile under a sole plate, a cast-iron quay column on
// a bollard foot, a stone pier with a timber fender pile strapped to its face. Fire is never baked in: lights carry `flames`.
import { D, H, cl, idx, cylTone, BN, LF, GR, FS, WT, TAR, BLE, CL, IR, RU, RB, RG, ST, BZ, FL, BK, DT, EA, hl, vl, rc, over, line, timber, pole, spar,
  strap, bolt, weep, quay, cramp, crampJoints, fender, weed, barnacles, tideGreen, silt, shipLantern, chain, rope, lash } from './_extras_kit.mjs';

// a round upright of ramp R, w wide, from height h0 to h1 (Y maps heights), shaded across its width; o.sheen puts the wet-tar moon line on it
function round(img, Y, x, w, h0, h1, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let h = h0; h <= h1; h++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = b + cylTone(u); if (H(i, Math.floor((h + H(i, 3, seed) * 11) / 7), seed) < 0.14 && u > 0.2 && u < 0.7) t -= 1;
    let c = idx(R, t); if (o.sheen && i === Math.round(w * 0.72) && H(Math.floor(h / 5), seed, 4) > 0.35) c = H(Math.floor(h / 5), seed, 6) > 0.7 ? TAR[6] : TAR[5]; img.px(x + i, Y(h), c); } }
// a band round a round upright, 1 px proud each side, lit east and on its top row
function band(img, Y, x, w, h, hh, R, b) { for (let j = 0; j < hh; j++) for (let i = -1; i <= w; i++) { const u = (i + 1.5) / (w + 2); img.px(x + i, Y(h + j), idx(R, b + cylTone(u) + (j === hh - 1 ? 1 : j === 0 ? -1 : 0))); } }

// ---- a ship's lower mast stepped as a column: an iron-strapped oak step (the keelson block it came out of) with oak wedges driven round the heel, three wooden sail hoops slid down to rest
// on them, iron mast bands, the hounds' cheeks and a crosstree near the head, and a bolster across the masthead carrying the floor above.
const mastColumn = (img) => { const W = 22, HH = 128, Y = (h) => HH - 1 - h, mx = 4, mw = 14;
  timber(img, 0, Y(7), W, 8, TAR, 2, { seed: 6, checks: 2 });
  for (const sx of [1, W - 4]) { strap(img, sx, Y(7), 3, 8, { b: 2 }); img.px(sx + 1, Y(5), IR[5]); img.px(sx + 1, Y(4), IR[1]); img.px(sx + 1, Y(2), IR[5]); img.px(sx + 1, Y(1), IR[1]); }
  round(img, Y, mx, mw, 8, 117, TAR, 2, { seed: 3, sheen: true });
  // the wedges round the heel
  for (let i = -2; i < mw + 2; i++) { const k = (i + 2) % 4; img.px(mx + i, Y(10), k === 3 ? TAR[0] : idx(BLE, 1 + (i > mw / 2 ? 1 : 0))); img.px(mx + i, Y(9), k === 3 ? TAR[0] : BLE[0]); img.px(mx + i, Y(8), TAR[0]); }
  // sail hoops resting on the wedges, one more caught higher
  for (const [h, dx] of [[11, 0], [13, 0], [15, 1], [19, 0]]) band(img, Y, mx + dx, mw, h, 2, BLE, 2);
  // iron mast bands, one with a rust run
  for (const h of [44, 78]) band(img, Y, mx, mw, h, 3, IR, 2); weep(img, mx + 9, Y(43), 6);
  // the hounds: cheeks either side, a crosstree on them, the masthead above, the bolster on top
  for (const [x0, w] of [[mx - 3, 3], [mx + mw, 3]]) timber(img, x0, Y(108), w, 14, TAR, 3, { seed: x0, checks: 0, top: false });
  for (let h = 95; h <= 97; h++) { img.px(mx - 3, Y(h), TAR[1]); img.px(mx + mw + 2, Y(h), TAR[4]); }
  timber(img, 0, Y(112), W, 4, TAR, 3, { seed: 7, checks: 1 }); bolt(img, 2, Y(110)); bolt(img, W - 4, Y(110));
  timber(img, 0, Y(127), W, 10, TAR, 3, { seed: 9, checks: 2 }); hl(img, mx, Y(117), mw, TAR[0]);
  for (const x of [0, W - 1]) { img.px(x, Y(118), TAR[0]); } strap(img, 3, Y(124), 16, 3, { b: 2, bp: 6 });
};

// ---- a timber pile as a column: tarred, the worm has eaten its waist thin at the old water line, barnacles below, weed at the line, iron dogs
// driven in where a brace once was, the head bleached and split under a sole plate bolted down with a strap; silt heaped at its foot.
const pileColumn = (img) => { const W = 20, HH = 122, Y = (h) => HH - 1 - h, px = 3, pw = 14;
  timber(img, px, Y(113), pw, 114, TAR, 3, { seed: 5, checks: 6, foot: false, top: false });
  // the worm's waist: eaten back 2 px a side between 20 and 34, ragged, bored with holes
  for (let h = 20; h <= 34; h++) { const v = Math.sin((h - 20) / 14 * Math.PI), e = Math.round(v * 2.4 + (H(h >> 1, 2, 3) > 0.6 ? 1 : 0) * v); for (let i = 0; i < e; i++) { img.a(px + i, Y(h)) && img.px(px + i, Y(h), 0); img.px(px + pw - 1 - i, Y(h), 0); } img.a; }
  for (let h = 20; h <= 34; h++) for (let i = 0; i < pw; i++) { const x = px + i; if (!img.a(x, Y(h))) continue; if (!img.a(x - 1, Y(h))) img.px(x, Y(h), TAR[1]); else if (!img.a(x + 1, Y(h))) img.px(x, Y(h), TAR[4]); }
  for (const [x, h] of [[7, 24], [11, 28], [9, 31], [6, 21], [13, 22]]) { if (img.a(x, Y(h)) && img.a(x + 1, Y(h))) { img.px(x, Y(h), TAR[0]); img.px(x + 1, Y(h), TAR[0]); img.px(x, Y(h - 1), TAR[3]); } }
  tideGreen(img, 0, Y(19), W, 20); barnacles(img, px, Y(18), pw, 14, { seed: 4, n: 4, dim: true }); weed(img, px, px + pw, Y(36) + 1, 7, { seed: 6, gap: 0.2 });
  for (let i = 0; i < pw; i++) img.px(px + i, Y(37), BN[1]);
  // iron dogs (staples) where a brace was bolted; a rust run under each
  for (const [h, x] of [[62, 5], [70, 8]]) { hl(img, x, Y(h), 5, IR[3]); img.px(x, Y(h) + 1, IR[1]); img.px(x + 4, Y(h) + 1, IR[2]); weep(img, x + 2, Y(h) + 2, 5); }
  // the head: bleached and split, a sole plate across it with a strap down each side
  for (let h = 100; h <= 113; h++) for (let i = 0; i < pw; i++) { const x = px + i; const c = img.get(x, Y(h)); void c; let t = 2 + (i === pw - 1 ? 2 : i === 0 ? -1 : 0) + (H(i >> 1, h >> 2, 8) < 0.2 ? -1 : 0); img.px(x, Y(h), idx(BLE, t)); }
  for (const [x, h0, l] of [[7, 101, 9], [11, 104, 7]]) for (let s = 0; s < l; s++) { img.px(x, Y(h0 + s), BLE[0]); img.px(x + 1, Y(h0 + s), BLE[3]); }
  timber(img, 0, Y(121), W, 8, TAR, 3, { seed: 2, checks: 1 }); hl(img, px, Y(113), pw, TAR[0]);
  for (const x of [px, px + pw - 3]) strap(img, x, Y(119), 3, 16, { b: 2, bp: 5 });
  silt(img, 0, Y(0), W, 5, { seed: 7 }); };

// ---- a cast-iron quay column: a bollard foot (a squat drum with a cap ring), a shaft girt with three cable mouldings cast like laid rope, a
// mooring ring on a lug, a bell capital under a square abacus. The moon picks the cable's strands out on its east side; rust weeps under lugs.
function cable(img, Y, x, w, h, hh) { for (let j = 0; j < hh; j++) for (let i = -2; i < w + 2; i++) { const u = (i + 2.5) / (w + 4), s = ((i + (h + j) * 1) % 4 + 4) % 4, e = j === 0 || j === hh - 1;
  let t = 2 + cylTone(u) + (s === 0 ? -1 : s === 2 ? 1 : 0) - (e && (i < -1 || i > w) ? 1 : 0); img.px(x + i, Y(h + j), idx(IR, t)); } }
const ironColumn = (img) => { const W = 26, HH = 126, Y = (h) => HH - 1 - h, cx = 13;
  // bollard foot
  for (let h = 0; h <= 18; h++) { const hw = h < 2 ? 12 : h < 14 ? 10 + (h < 4 ? 1 : 0) : h < 16 ? 11 : 12 - (h - 16); for (let x = cx - hw; x < cx + hw; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = 2 + cylTone(u); if (h === 15 || h === 16) t += 1; if (h === 14 || h === 1) t -= 1; if (h === 18) t += 1; img.px(x, Y(h), idx(IR, t)); } }
  // shaft
  const sw = 10, sx = cx - sw / 2; for (let h = 19; h <= 108; h++) for (let i = 0; i < sw; i++) { const u = (i + 0.5) / sw; let t = 2 + cylTone(u); if (h > 30 && h < 100 && (i === 3 || i === 6)) t -= 1; img.px(sx + i, Y(h), idx(IR, t)); }
  for (const h of [19, 58, 102]) cable(img, Y, sx, sw, h, 4);
  // capital: a bell flaring to the abacus
  for (let h = 106; h <= 118; h++) { const hw = 5 + Math.round(((h - 106) / 12) ** 1.8 * 6); for (let x = cx - hw; x < cx + hw; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = 2 + cylTone(u) + (h > 116 ? 1 : 0); img.px(x, Y(h), idx(IR, t)); } }
  rc(img, 0, Y(125), W, 7, IR[2]); hl(img, 0, Y(125), W, IR[4]); hl(img, 0, Y(124), W, IR[3]); vl(img, W - 1, Y(125), 7, IR[3]); vl(img, 0, Y(125), 7, IR[1]); hl(img, 0, Y(119), W, IR[1]);
  // the ring on its lug, a rust run under the lug and a dark weep down the foot
  rc(img, cx - 1, Y(84), 3, 3, IR[2]); img.px(cx + 1, Y(84), IR[4]);
  for (let y = Y(82); y < Y(70); y++) for (let x = cx - 6; x <= cx + 6; x++) { const dx = x + 0.5 - (cx + 0.5), dy = y + 0.5 - (Y(76) + 0.5), r = Math.hypot(dx, dy); if (r >= 3.4 && r < 5.5) { const lit = dx - dy; img.px(x, y, r < 4.4 ? (lit > 2 ? IR[3] : lit > -2 ? IR[2] : IR[1]) : (lit > 3 ? IR[4] : lit > -1 ? IR[3] : WT[0])); } }
  weep(img, cx + 2, Y(81), 9); weep(img, cx - 4, Y(57), 7); weep(img, cx + 5, Y(13), 8);
  for (const bx of [3, 20]) { rc(img, bx, Y(1), 3, 2, IR[3]); hl(img, bx, Y(1), 3, IR[4]); } };

// ---- a fendered stone pier: ashlar on a plinth under an impost stone; a heavy timber fender pile strapped to its face with three iron bands,
// chafed bright where hulls bear on it, a rope fender on it; iron dog-bone cramps tie the ashlar across its joints.
const fenderedPier = (img) => { const W = 38, HH = 126, Y = (h) => HH - 1 - h;
  const pj0 = quay(img, 0, Y(9), W, 10, { ch: 10, bw: 19, seed: 2 });
  const pj = quay(img, 4, Y(117), 30, 108, { ch: 12, bw: 16, seed: 6 });
  for (let h = 10; h <= 117; h++) img.px(4, Y(h), ST[1]);
  rc(img, 0, Y(125), W, 8, ST[3]); hl(img, 0, Y(125), W, ST[5]); hl(img, 0, Y(124), W, ST[4]); hl(img, 0, Y(118), W, ST[1]); vl(img, W - 1, Y(124), 6, ST[4]); vl(img, 0, Y(124), 6, ST[2]);
  for (const x of [13, 29]) vl(img, x, Y(124), 6, ST[1]); hl(img, 4, Y(117), 30, ST[0]);
  // the fender pile on the face
  const fx = 20, fw = 9; timber(img, fx, Y(112), fw, 103, TAR, 3, { seed: 4, checks: 5, top: true });
  for (let h = 40; h <= 74; h++) { img.px(fx + fw - 2, Y(h), h % 9 < 6 ? RB[2] : TAR[4]); img.px(fx + fw - 3, Y(h), h % 9 < 6 ? RB[1] : TAR[3]); }
  for (const h of [20, 60, 100]) { strap(img, fx - 3, Y(h + 2), fw + 6, 3, { b: 2 }); bolt(img, fx - 3, Y(h + 1)); bolt(img, fx + fw + 1, Y(h + 1)); weep(img, fx - 2, Y(h - 1), 5); }
  // a woven rope fender hung on the face beside the pile, on a lanyard from a ring bolt
  rc(img, 9, Y(86), 3, 2, IR[2]); img.px(11, Y(86), IR[4]);
  for (let j = 0; j < 6; j++) { img.px(10, Y(84 - j), RG[2]); img.px(11, Y(84 - j), RG[3]); }
  for (let h = 64; h <= 78; h++) { const v = (h - 64) / 14, hw = 4 - (v < 0.12 || v > 0.88 ? 1 : 0); for (let x = 11 - hw; x < 11 + hw; x++) { const u = (x + 0.5 - (11 - hw)) / (2 * hw), wv = ((x + h) >> 1) % 2 ? -1 : 0; img.px(x, Y(h), idx(RG, 2 + cylTone(u) + wv)); } }
  for (let x = 8; x < 14; x++) img.px(x, Y(71), RG[1]);
  crampJoints(img, pj.filter((j) => j[0] < 18 || j[0] > 30), (j, k) => j[3] % 3 === 1); crampJoints(img, pj0, () => true); };

// ---- a ship's lantern on a davit: a swan-necked iron davit post held off the wall by two clamp brackets, a sheave in its head; the lantern hangs
// on its halyard, which runs back over the sheave and down the post to a cleat (the way it is lowered to trim the wick). Flame 75 over the floor.
const davitLantern = (img) => { const Hh = 48, px = 4;
  // wall plates and clamps
  for (const y of [40, 23]) { rc(img, 0, y, 3, 6, IR[1]); vl(img, 2, y, 6, IR[2]); img.px(1, y + 1, IR[4]); img.px(1, y + 4, IR[3]); rc(img, 3, y + 2, 1, 2, IR[1]); rc(img, px - 1, y + 1, 6, 4, IR[2]); hl(img, px - 1, y + 1, 6, IR[4]); vl(img, px + 4, y + 1, 4, IR[3]); }
  // the post: round bar 4 wide, swan neck to the east, head over the lantern
  for (let y = 12; y < Hh; y++) for (let i = 0; i < 4; i++) img.px(px + i, y, IR[[1, 2, 3, 2][i]]);
  for (let a = 0; a <= 90; a += 2) { const t = a * Math.PI / 180, r0 = 8; for (let k = 0; k < 4; k++) { const r = r0 + k - 0.5, x = Math.round(px + 4 + r0 + 0.5 - Math.cos(t) * (r + 0.5)), y = Math.round(12 - Math.sin(t) * (r + 0.5));
    img.px(x, y, IR[[3, 2, 2, 1][k] + (a > 50 && k === 3 ? 2 : 0)]); } }
  for (let x = px + 12; x < 27; x++) { img.px(x, 1, IR[3]); img.px(x, 2, IR[4]); img.px(x, 3, IR[2]); img.px(x, 4, IR[1]); }
  // the sheave cheek at the head, the halyard down to the lantern and back to the cleat
  rc(img, 24, 1, 4, 6, IR[2]); hl(img, 24, 1, 4, IR[4]); vl(img, 27, 1, 6, IR[3]); img.px(25, 3, BZ[3]); img.px(26, 3, BZ[4]); img.px(25, 4, BZ[1]);
  for (let y = 7; y < 9; y++) { img.px(25, y, RG[2]); img.px(26, y, RG[3]); }
  for (let x = 12; x < 24; x++) { img.px(x, 6, RG[x % 3 ? 2 : 1]); } for (let y = 6; y < 33; y++) { img.px(px + 4, y + 0, RG[y % 3 ? 3 : 2]); } img.px(px + 5, 6, RG[2]);
  for (let j = 0; j < 4; j++) { img.px(px + 5, 32 + j, RG[2]); }
  rc(img, px + 4, 33, 3, 2, TAR[3]); hl(img, px + 4, 32, 4, TAR[4]); img.px(px + 7, 33, TAR[5]);
  const f = shipLantern(img, 25, 9, { w: 9, gh: 7 });
  return [f]; };

// ---- a tar-barrel beacon on a pole: a tarred pole stepped between the oak cheeks of a tabernacle on a sole timber, bolted through, two iron
// stays from ring bolts in the sole; an iron cresset at the head (bars and hoops) holding a tar barrel burnt open at the top, a tongue of
// flame on the tar in it; tar has run down the pole and the smoke has blackened its head. The game's flame sits on the barrel.
const tarBeacon = (img) => { const W = 26, HH = 126, Y = (h) => HH - 1 - h, cx = 13, pw = 6, px = cx - pw / 2, T = 95;   // T: the pole's head
  // the tabernacle: a sole timber, two cheeks clasping the pole's heel, two bolts through, a band round the cheeks' heads
  timber(img, 1, Y(4), 24, 5, TAR, 2, { seed: 3, checks: 1 });
  round(img, Y, px, pw, 5, T, TAR, 2, { seed: 2, sheen: true });
  for (const [x0, sd] of [[px - 5, 4], [px + pw, 7]]) { timber(img, x0, Y(26), 5, 22, TAR, 3, { seed: sd, checks: 1, top: false }); for (let i = 0; i < 5; i++) img.px(x0 + i, Y(26), TAR[i > 2 ? 5 : 4]); }
  for (const h of [10, 19]) { bolt(img, px - 4, Y(h)); bolt(img, px + pw + 1, Y(h) - 1, { nut: true }); }
  strap(img, px - 6, Y(24), pw + 12, 3, { b: 2 });
  // soot on the pole's head, tar runs down it
  for (let h = T - 15; h <= T; h++) for (let i = 0; i < pw; i++) if (H(i, h >> 2, 5) < (h - T + 17) / 18) img.px(px + i, Y(h), i === pw - 2 ? BK[1] : BK[0]);
  for (const [x, l] of [[px + 1, 22], [px + 4, 14]]) for (let j = 0; j < l; j++) { img.px(x, Y(T - 1 - j), j % 6 < 4 ? TAR[0] : TAR[1]); if (j === l - 1) img.px(x, Y(T - 2 - j), TAR[0]); }
  // the stays: ring bolts in the sole's ends, a turnbuckle on each, a collar on the pole
  for (const [x0, x1] of [[2, px], [W - 3, px + pw - 1]]) { line(img, x0, Y(5), x1, Y(46), IR[2]); rc(img, x0 - 1, Y(6), 3, 2, IR[3]); img.px(x0 + 1, Y(6), IR[4]);
    const tx = Math.round(x0 + (x1 - x0) * 0.45), ty = Math.round(Y(5) + (Y(46) - Y(5)) * 0.45); rc(img, tx - 1, ty - 2, 2, 4, IR[3]); img.px(tx, ty - 2, IR[4]); }
  rc(img, px - 1, Y(47), pw + 2, 2, IR[2]); hl(img, px - 1, Y(47), pw + 2, IR[4]);
  // the cresset: a collar on the pole, arms out, the barrel inside its bars and hoops
  rc(img, px - 1, Y(T + 2), pw + 2, 3, IR[2]); hl(img, px - 1, Y(T + 2), pw + 2, IR[4]);
  for (const [x0, x1] of [[px, 2], [px + pw - 1, W - 3]]) line(img, x0, Y(T), x1, Y(T + 5), IR[2]);
  const by0 = T + 4, by1 = T + 18, bx = 4, bw = 18;
  for (let h = by0; h <= by1; h++) { const v = (h - by0) / (by1 - by0), bulge = Math.round(Math.sin(v * Math.PI) * 1.2); for (let x = bx - bulge; x < bx + bw + bulge; x++) { const u = (x + 0.5 - (bx - bulge)) / (bw + 2 * bulge), st = (x - bx + 40) % 4 === 0;
    let t = 2 + cylTone(u) + (st ? -1 : 0) + (h > by1 - 3 ? -1 : 0); img.px(x, Y(h), h > by1 - 2 ? (H(x, h, 3) > 0.5 ? BK[0] : BK[1]) : idx(TAR, t)); } }
  for (const h of [by0 + 2, by0 + 11]) for (let x = bx - 1; x < bx + bw + 1; x++) { const u = (x + 0.5 - (bx - 1)) / (bw + 2); img.px(x, Y(h), idx(IR, 2 + cylTone(u))); }
  // the burnt-open top: charred stave ends, the tar alight in it
  const tp = by1 + 1; for (let x = bx; x < bx + bw; x++) { const e = H(x >> 1, 4, 2); img.px(x, Y(tp), x % 4 === 0 ? BK[0] : e > 0.6 ? FL[1] : FL[0]); }
  for (const x of [bx + 1, bx + 5, bx + 12, bx + 16]) { img.px(x, Y(tp + 1), BK[0]); img.px(x, Y(tp + 2), BK[1]); }
  // the flame: one tongue off the tar, leaning a little with the draught, hot at its root
  const fw = [6, 6, 5, 5, 4, 3, 2, 1], fx = 12; for (let j = 0; j < fw.length; j++) { const w = fw[j], x0 = fx - (w >> 1) + (j > 4 ? 1 : 0); for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1;
    img.px(x0 + i, Y(tp + 1 + j), e ? FL[j < 3 ? 2 : 1] : j < 2 ? FL[4] : j < 5 ? FL[3] : FL[2]); } }
  // the cresset bars over the barrel
  for (const x of [2, 7, 18, 23]) for (let h = by0; h <= tp + 3; h++) { img.px(x, Y(h), x > 15 ? IR[3] : IR[2]); if (h === tp + 3) img.px(x, Y(h), IR[4]); }
  return [[fx, Y(tp + 1)]]; };

export const ITEMS = [
  D('ex_mast_column', 'A ship\'s lower mast stepped as a column in an iron-strapped oak block: oak wedges round the heel, sail hoops slid down to rest on them, iron bands, the hounds and crosstree, a bolster across the head', 'floor', 22, 128, mastColumn),
  D('ex_pile_column', 'A tarred timber pile as a column, its waist eaten thin by the worm at the old water line, barnacled and weeded below, iron dogs, its head bleached and split under a strapped sole plate', 'floor', 20, 122, pileColumn),
  D('ex_iron_quay_column', 'A cast-iron quay column on a bollard foot, its shaft girt with three mouldings cast like laid rope, a mooring ring on a lug, a bell capital under a square abacus', 'floor', 26, 126, ironColumn),
  D('ex_fendered_pier', 'A stone pier on a plinth under an impost, a timber fender pile strapped to its face and chafed bright by hulls, a woven rope fender on a lanyard, iron cramps across the ashlar\'s joints', 'floor', 38, 126, fenderedPier),
  D('ex_davit_lantern', 'A ship\'s lantern on a swan-necked iron davit clamped to the wall, hung on its halyard over a sheave in the head and made fast to a cleat on the post', 'wall', 30, 48, davitLantern),
  D('ex_tar_barrel_beacon', 'A tar-barrel beacon: a tarred pole in an oak tabernacle with iron stays, an iron cresset at its head holding a tar barrel burnt open and alight, tar runs and soot down the pole', 'floor', 26, 126, tarBeacon),
];

// Rookeries scenery D: wall pieces 1 to 20 (windows, hatches, coops, pipes, lamps and signs hung from brackets). Pieces that must hang high carry an
// `anchor` (lifted): lamp, sign, kettle, herbs, basket 90, washing hook 94, vane 96; window 42 (sill); pipe 4; pump 0; rungs 16.
//  sc_w_shutter_open | sc_w_shutter_lit_slit (flames) | sc_w_window_rag | sc_w_window_rush (flames) | sc_w_garret_hatch | sc_w_rung_row
//  sc_w_pigeon_coop | sc_w_downpipe | sc_w_lamp_bracket (flames) | sc_w_sign_key | sc_w_kettle_bracket | sc_w_herb_bundle
//  sc_w_notice_board | sc_w_tin_bath | sc_w_pump_post | sc_w_rope_loop | sc_w_hanging_basket | sc_w_shutter_latch | sc_w_washing_hook | sc_w_vane
import { mk, item, lifted, box, boards, rimOn, post, beam, bar, rod, rope, basket, pot, cloth, moss, litPane, windowFrame, pigeon,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, LIME } from './_scenery_kit.mjs';
import { arc } from './_scenery_a.mjs';

// a plank shutter leaf w x h: vertical boards with a Z brace of two cross battens and a diagonal
function leaf(img, x, y, w, h, seed = 1) { boards(img, x, y, w, h, { bw: 5, seed, nonail: true }); box(img, x, y + 4, w, 3, SV, 4, { hi: 1 }); box(img, x, y + h - 7, w, 3, SV, 4, { hi: 1 }); rod(img, x + 1, y + h - 5, x + w - 2, y + 5, SV, 3, 2); rimOn(img, x, y, w, h, SV, true, true); }
const strap = (img, x, y, w) => { bar(img, x, y, w, 2, 3); img.px(x + w, y, I[3]); img.px(x + w, y + 1, I[2]); };

const shutterOpen = () => mk(48, 42, (img) => {
  windowFrame(img, 18, 5, 26, 34 - 4 + 4 - 4, {});       // window 26 x 30 inside, 34 over everything with sill
  for (let j = 0; j < 30; j++) for (let i = 0; i < 26; i++) img.px(18 + i, 5 + j, DP[1 + (j > 20 ? 0 : 0)]);
  // an open leaf folded flat against the wall to the left, a closed leaf covering the right half of the opening
  leaf(img, 3, 5, 12, 30, 3); strap(img, 3, 9, 12); strap(img, 3, 28, 12);
  leaf(img, 32, 5, 12, 30, 5); strap(img, 32, 9, 12); strap(img, 32, 28, 12);
  for (let j = 0; j < 4; j++) img.px(24, 22 + j, WD[2]);
});

const shutterLit = () => { const fl = []; const im = mk(36, 42, (img) => {
  windowFrame(img, 5, 4, 26, 34, { dark: true });
  leaf(img, 5, 4, 12, 34, 4); leaf(img, 19, 4, 12, 34, 7); box(img, 17, 4, 2, 34, DP, 1);
  // a lit slit between the leaves: a dim rushlight showing through
  for (let j = 12; j < 28; j++) { img.px(17, j, FL[j > 16 && j < 24 ? 1 : 0]); img.px(18, j, FL[0]); }
  bar(img, 14, 22, 8, 2, 3); img.px(21, 21, I[4]);
  return [[18, 20]]; }); return im; };

const windowRag = () => mk(38, 42, (img) => {
  windowFrame(img, 6, 5, 26, 30, { dark: true });
  // a rag curtain on a string, gathered to the right: three tones of folded cloth
  rod(img, 6, 8, 31, 8, RG, 3, 1);
  for (let i = 0; i < 26; i++) { const edge = 17 + Math.round(Math.sin(i / 3) * 0); if (i < 16) for (let j = 0; j < 18 + (i % 5 === 2 ? 2 : 0); j++) { const f = Math.floor((i + 1) / 4) % 3; img.px(6 + i, 9 + j, idx(FB, 1 + f + (i % 4 === 3 ? 1 : 0) - (j > 14 ? 1 : 0))); } }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) img.px(26 + i, 9 + j, idx(FB, 1 + (i % 3 === 2 ? 1 : 0) - (j > 11 ? 1 : 0)));
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) img.px(22 + i, 12 + j, RG[2]);
});

const windowRush = () => mk(38, 42, (img) => {
  windowFrame(img, 6, 5, 26, 30, {});
  const f = litPane(img, 8, 7, 22, 26);
  for (let j = 0; j < 26; j++) img.px(19, 7 + j, SV[1]); for (let i = 0; i < 22; i++) img.px(8 + i, 20, SV[1]);   // a wooden cross of glazing bars
  for (let j = 0; j < 26; j++) img.px(8 + 22 - 1, 7 + j, FL[0]);
  return [[16, 16]];
});

const garretHatch = () => mk(34, 38, (img) => {
  // a 22 x 24 hatch: a plank leaf with two strap hinges and a wooden turn-latch, an iron ring pull, a sill board under
  box(img, 3, 2, 28, 28, SV, 3, { hi: 1 }); leaf(img, 6, 5, 22, 24, 2); strap(img, 6, 9, 22); strap(img, 6, 22, 22);
  box(img, 4, 31, 26, 3, SV, 4, { hi: 2 }); arc(img, 22, 17, 3, 3, 0, Math.PI * 2, I[3], null); box(img, 15, 15, 5, 3, WD, 3, { hi: 1 });
  rimOn(img, 3, 2, 28, 1, SV, true, false);
});

const rungRow = () => mk(22, 66, (img) => {
  // a wall ladder of iron staples driven into a plank strip: seven rungs 10 apart
  boards(img, 3, 2, 16, 62, { bw: 8, seed: 9 }); rimOn(img, 3, 2, 16, 62, SV, true, true);
  for (let k = 0; k < 6; k++) { const y = 8 + k * 10; bar(img, 1, y, 20, 2, 3); bar(img, 1, y + 2, 2, 3, 3); bar(img, 19, y + 2, 2, 3, 3); }
});

const pigeonCoop = () => mk(46, 46, (img) => {
  // a wall coop: a board box 40 x 34 with six holes (7 wide) in two rows, a landing ledge under each row, a hood board over it
  box(img, 3, 8, 40, 36, SV, 3, { hi: 1 }); boards(img, 4, 9, 38, 34, { bw: 8, seed: 11, nonail: true }); rimOn(img, 3, 8, 40, 36, SV, true, true);
  box(img, 1, 3, 44, 5, SV, 4, { hi: 2 }); rimOn(img, 1, 3, 44, 5, SV, true, true);
  for (const ry of [14, 29]) { for (let c = 0; c < 3; c++) { const x = 8 + c * 12; for (let j = 0; j < 8; j++) for (let i = 0; i < 7; i++) { if (j < 2 && (i < 1 || i > 5)) continue; img.px(x + i, ry + j, DP[0 + (j > 4 ? 1 : 0)]); } } box(img, 5, ry + 9, 36, 3, SV, 4, { hi: 2 }); rimOn(img, 5, ry + 9, 36, 1, SV, true, false); }
  pigeon(img, 9, 23, false); pigeon(img, 31, 23, true); pigeon(img, 20, 38, false);
});

const downpipe = () => mk(32, 66, (img) => {
  // the end of an eave gutter (a lead-lined board trough), a funnel hopper, a pipe on three straps, an elbow spout at the foot
  box(img, 0, 2, 22, 5, SV, 3, { hi: 2 }); for (let i = 1; i < 21; i++) img.px(i, 3, I[2]); rimOn(img, 0, 2, 22, 1, SV, true, false);
  bar(img, 14, 7, 12, 3, 3); post(img, 16, 10, 8, 4, I, 3, { grain: false });
  post(img, 17, 14, 6, 46, I, 3, { grain: false });
  for (const y of [18, 34, 50]) { bar(img, 15, y, 10, 2, 3); img.px(15, y + 2, I[2]); img.px(24, y + 2, I[2]); }
  rod(img, 20, 60, 13, 64, I, 3, 4); bar(img, 9, 63, 5, 3, 3);
  moss(img, 8, 64, 8, 1, 2);
});

const lampBracket = () => mk(36, 44, (img) => {
  // an iron wall plate and a swan-neck arm; a hooded lantern hangs from the arm's end on a ring: body 9 x 16, flame at the middle
  bar(img, 2, 4, 4, 30, 3); box(img, 1, 3, 6, 3, I, 3, { hi: 1 }); box(img, 1, 32, 6, 3, I, 3, { hi: 1 });
  bar(img, 5, 5, 22, 3, 3); rod(img, 5, 24, 18, 8, I, 3, 2); arc(img, 24, 8, 3, 3, Math.PI * 1.5, Math.PI * 2.5, I[4], null);
  const lx = 24; bar(img, lx - 1, 10, 3, 3, 3); box(img, lx - 5, 13, 11, 3, I, 3, { hi: 2 });
  for (let j = 0; j < 14; j++) for (let i = 0; i < 9; i++) img.px(lx - 4 + i, 16 + j, i === 0 || i === 8 ? I[2] : j < 2 || j > 11 ? I[1] : (i < 3 || i > 5) ? HL[1 + (i > 5 ? 1 : 0)] : ((j > 6 && j < 9 && i > 3 && i < 5) ? FL[1] : (j > 3 && j < 11 && i > 2 && i < 6) ? FL[0] : HL[3]));
  box(img, lx - 5, 30, 11, 2, I, 3, { hi: 1 }); img.px(lx, 32, I[3]);
  return [[lx, 22]];
});

const signKey = () => mk(44, 46, (img) => {
  // a hanging board sign 28 x 20 from a bracket arm: two short chains of iron eyes, a plain iron key on a grey-washed board
  bar(img, 2, 3, 4, 30, 3); box(img, 1, 2, 6, 3, I, 3, { hi: 1 }); bar(img, 5, 4, 32, 3, 3); rod(img, 5, 20, 22, 6, I, 3, 2);
  for (const x of [10, 33]) { rod(img, x, 7, x, 14, I, 3, 1); img.px(x - 1, 9, I[2]); img.px(x + 1, 11, I[4]); }
  box(img, 6, 14, 32, 22, SV, 3, { hi: 1 }); boards(img, 7, 15, 30, 20, { bw: 6, seed: 13, nonail: true }); for (let j = 0; j < 22; j++) img.px(6, 14 + j, SV[2]); rimOn(img, 6, 14, 32, 22, SV, true, true);
  for (let j = 0; j < 22; j++) { img.px(6, 14 + j, WD[3]); img.px(37, 14 + j, WD[4]); } for (let i = 0; i < 32; i++) { img.px(6 + i, 14, WD[4]); img.px(6 + i, 35, WD[2]); }
  // the key: a ring bow, a long shaft, two teeth
  arc(img, 13, 25, 4, 4, 0, Math.PI * 2, GM[2], null); arc(img, 13, 25, 3, 3, 0, Math.PI * 2, GM[1], null); rod(img, 17, 25, 33, 25, GM, 2, 2); box(img, 28, 27, 3, 4, GM, 2, { hi: 1 }); box(img, 32, 27, 3, 3, GM, 2, { hi: 1 });
});

const kettleBracket = () => mk(40, 40, (img) => {
  bar(img, 2, 2, 4, 28, 3); box(img, 1, 1, 6, 3, I, 3, { hi: 1 }); bar(img, 5, 3, 24, 3, 3); rod(img, 5, 18, 20, 5, I, 3, 2);
  rod(img, 25, 6, 25, 11, I, 3, 1); arc(img, 25, 12, 3, 2, 0, Math.PI * 2, I[4], null);
  // a kettle: a fat belly, a spout out to the left, a lid knob, a bail handle from the hook
  for (let j = 0; j < 14; j++) { const v = j / 14, hw = 7 * Math.sqrt(Math.max(0.2, 1 - Math.pow((v - 0.55) / 0.6, 2))); for (let X = Math.round(25 - hw); X < Math.round(25 + hw); X++) { const u = (X - (25 - hw)) / (2 * hw); img.px(X, 16 + j, idx(I, 2 + cylTone(u) + (j === 0 ? 1 : 0))); } }
  rod(img, 18, 24, 11, 19, I, 3, 3); rod(img, 11, 19, 10, 18, I, 4, 2);
  box(img, 23, 14, 4, 3, I, 3, { hi: 1 }); arc(img, 25, 16, 7, 6, Math.PI * 1.05, Math.PI * 1.95, I[3], null);
  for (let i = 0; i < 5; i++) img.px(23 + i, 29, TAR[2]);
});

const herbBundle = () => mk(30, 38, (img) => {
  // a bundle of dried herbs hung head-down from an iron hook: a rope tie, stems fanning out, ragged leafy heads
  box(img, 13, 0, 4, 3, SV, 3, { hi: 1 }); rod(img, 15, 3, 15, 8, I, 3, 1); arc(img, 15, 10, 3, 3, Math.PI * 1.1, Math.PI * 2.9, I[4], I[2]);
  for (let k = 0; k < 6; k++) { const xe = 15 + Math.round((k - 2.5) * 2.6); rod(img, 15, 14, xe, 27, WD, 3, 1); }
  rope(img, 12, 15, 18, 15, 0, { th: 2 });
  for (const [cx, cy, rx, ry] of [[6, 31, 3, 5], [11, 32, 3, 6], [16, 33, 3, 5], [21, 32, 3, 6], [25, 30, 3, 4], [13, 29, 3, 3], [19, 29, 3, 3]]) for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { if ((i / rx) ** 2 + (j / ry) ** 2 > 1.05) continue; img.px(cx + i, cy + j, LF[1 + (i > 0 ? 1 : 0) + (j < -1 ? 1 : 0) - (j > ry - 2 ? 1 : 0) + (Math.abs(i + j) % 3 === 0 ? 0 : 0)]); }
});

const noticeBoard = () => mk(32, 40, (img) => {
  box(img, 2, 1, 28, 38, SV, 3, { hi: 1 }); for (let j = 3; j < 37; j++) for (let i = 4; i < 28; i++) img.px(i, j, SV[2 + (j % 6 === 5 ? -1 : 0) + (i > 24 ? 1 : 0)]); rimOn(img, 2, 1, 28, 38, SV, true, true);
  // scraps of paper tacked on, each with short lines of writing
  for (const [x, y, w, h, c] of [[6, 5, 11, 14, 2], [18, 8, 9, 10, 1], [8, 22, 12, 12, 2], [22, 22, 6, 11, 1]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, LIME[c + (i === w - 1 ? 1 : 0)]); for (let k = 3; k < h - 2; k += 3) for (let i = 2; i < w - 2 - (k % 2) * 2; i++) img.px(x + i, y + k, LIME[0]); img.px(x + (w >> 1), y, I[4]); img.px(x + (w >> 1) + 1, y, I[3]); }
});

const tinBath = () => mk(42, 44, (img) => {
  // a round tin bath hung on a nail, seen from the front: a rolled rim, a dark hollow, a handle ear each side; the nail and a short loop
  const cx = 21, cy = 25, r = 17;
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const lit = (x - cx) * 0.6 - (y - cy) * 0.8; img.px(x, y, d > r - 2.2 ? idx(I, 3 + (lit > 4 ? 2 : lit > -6 ? 1 : -1)) : d > r - 3.4 ? I[1] : idx(I, 2 - (d > 10 ? 1 : 0) + (lit > 4 && d > 8 ? 1 : 0))); }
  for (const s of [-1, 1]) { box(img, cx + s * (r + 1) - (s < 0 ? 3 : 0), cy - 2, 3, 5, I, 3, { hi: 1 }); }
  arc(img, cx, 4, 2, 2, 0, Math.PI * 2, I[4], null); box(img, cx - 1, 1, 3, 2, I, 4, { hi: 1 });
  for (let i = 0; i < 3; i++) { img.px(14 + i, 28, RU[1]); img.px(24 + i, 33, RU[1]); img.px(25 + i, 34, RU[2]); }
});

const pumpPost = () => mk(40, 68, (img) => {
  // a wall pump: a timber post, an iron body with a spout to the left, a long lever handle to the right, a stone sill; no bucket
  box(img, 6, 60, 22, 7, ST, 3, { hi: 2 }); rimOn(img, 6, 60, 22, 7, ST, true, true);
  post(img, 14, 14, 10, 46, SV, 3); post(img, 15, 18, 8, 26, I, 3, { grain: false });
  box(img, 11, 10, 16, 8, I, 3, { hi: 2 }); rod(img, 15, 40, 4, 44, I, 3, 3); rod(img, 4, 44, 3, 50, I, 3, 3);
  rod(img, 22, 14, 36, 6, I, 3, 2); box(img, 35, 6, 3, 8, WD, 3, { hi: 1 }); bar(img, 13, 30, 12, 2, 3); bar(img, 13, 50, 12, 2, 3);
});

const ropeLoop = () => mk(28, 44, (img) => {
  // an iron ring let into a board plate, a rope tied through it with a knot and a loose end coiled in two turns, the end whipped
  boards(img, 8, 2, 12, 14, { bw: 6, seed: 4 }); rimOn(img, 8, 2, 12, 14, SV, true, true);
  arc(img, 14, 9, 4, 4, 0, Math.PI * 2, I[4], I[2]);
  rope(img, 14, 12, 14, 22, 0, { th: 3 }); box(img, 12, 19, 5, 4, RG, 3, { hi: 1 });
  for (let k = 0; k < 2; k++) arc(img, 14, 31, 7 - k * 2, 8 - k * 2, 0, Math.PI * 2, RG[2 + k], RG[1]);
  rope(img, 14, 22, 8, 30, 0, { th: 2 }); box(img, 7, 37, 3, 4, RG, 4, { hi: 1 });
});

const hangingBasket = () => mk(38, 40, (img) => {
  bar(img, 2, 2, 4, 34, 3); box(img, 1, 1, 6, 3, I, 3, { hi: 1 }); bar(img, 5, 3, 24, 3, 3); rod(img, 5, 20, 20, 5, I, 3, 2);
  arc(img, 26, 8, 2, 3, 0, Math.PI * 2, I[4], null);
  for (const [x2, y2] of [[17, 18], [35, 18], [26, 20]]) rod(img, 26, 10, x2, y2, RG, 3, 1);
  basket(img, 14, 36, 24, 16, { taper: 1.4, flare: true });
  for (const [x, h, w] of [[16, 6, 5], [23, 8, 6], [31, 5, 4]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const hw = (w / 2) * (1 - 0.5 * j / h); if (Math.abs(i + 0.5 - w / 2) <= hw + 0.5) img.px(x + i, 20 - j, GR[2 + (i > w / 2 ? 1 : 0)]); }
  for (let j = 0; j < 6; j++) img.px(15, 20 + j, GR[2]);
});

const shutterLatch = () => mk(22, 44, (img) => {
  // a shutter leaf edge: boards, two long strap hinges from a pintle in the post, a wooden turn-button and an iron hook-and-eye
  post(img, 1, 2, 4, 40, SV, 3, { grain: false }); leaf(img, 5, 2, 15, 40, 8);
  for (const y of [8, 32]) { bar(img, 4, y, 14, 3, 3); box(img, 3, y - 1, 3, 5, I, 4, { hi: 1 }); img.px(17, y + 1, I[4]); }
  box(img, 15, 20, 3, 8, WD, 3, { hi: 1 }); box(img, 14, 22, 5, 2, WD, 4, { hi: 1 }); arc(img, 11, 16, 2, 2, 0, Math.PI * 2, I[4], null);
});

const washingHook = () => mk(62, 36, (img) => {
  // two iron hooks screwed into short board plates and a taut rope between them; a flat cloth pegged on it
  for (const x of [1, 51]) { boards(img, x, 4, 10, 12, { bw: 5, seed: x, nonail: true }); rimOn(img, x, 4, 10, 12, SV, true, true); bar(img, x + 3, 8, 4, 2, 4); }
  rope(img, 10, 9, 52, 9, 1, { th: 2 });
  cloth(img, 24, 11, 14, 17, GM, 1, { ph: 2 });
});

const vane = () => mk(42, 54, (img) => {
  // an iron bracket from a wall plate, a spindle with a flat arrow vane (head right, tail cut) and a ball finial
  bar(img, 2, 22, 4, 28, 3); box(img, 1, 21, 6, 3, I, 3, { hi: 1 }); box(img, 1, 48, 6, 3, I, 3, { hi: 1 });
  bar(img, 5, 23, 18, 3, 3); rod(img, 5, 36, 14, 25, I, 3, 2);
  post(img, 21, 6, 3, 18, I, 3, { grain: false }); box(img, 19, 5, 7, 3, I, 3, { hi: 2 });
  for (let j = 0; j < 9; j++) for (let i = 0; i < 28; i++) { const head = i > 20 ? 9 - (i - 20) * 1.1 : 4.5, tail = i < 8 ? (i / 8) * 4.5 : 4.5, hh = Math.min(head, tail); if (Math.abs(j - 4) <= hh) img.px(10 + i, 10 + j - 4 + 4, idx(I, 3 + (j < 3 ? 1 : j > 6 ? -1 : 0))); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (Math.hypot(i - 1.5, j - 1.5) < 2.2) img.px(20 + i, 1 + j, I[3 + (i > 1 ? 1 : 0)]);
});

export const ITEMS = [
  lifted(item('sc_w_shutter_open', 'A window, one plank shutter folded back and one still shut', 'wall', shutterOpen), 40),
  lifted(item('sc_w_shutter_lit_slit', 'A shuttered window with a rushlight showing in the slit', 'wall', shutterLit), 40),
  lifted(item('sc_w_window_rag', 'A window hung with a gathered rag curtain', 'wall', windowRag), 40),
  lifted(item('sc_w_window_rush', 'A window with a dim rushlit pane and glazing bars', 'wall', windowRush), 40),
  lifted(item('sc_w_garret_hatch', 'A 22 x 24 garret hatch with strap hinges and a latch', 'wall', garretHatch), 56),
  lifted(item('sc_w_rung_row', 'A wall ladder of six iron staples in a plank strip', 'wall', rungRow), 14),
  lifted(item('sc_w_pigeon_coop', 'A wall coop of six holes with landing ledges and small grey pigeons', 'wall', pigeonCoop), 52),
  lifted(item('sc_w_downpipe', 'An eave gutter end with a hopper and a strapped drainpipe', 'wall', downpipe), 4),
  lifted(item('sc_w_lamp_bracket', 'A hooded lantern hung from an iron bracket by a ring', 'wall', lampBracket), 90),
  lifted(item('sc_w_sign_key', 'A plain board sign with an iron key on a bracket', 'wall', signKey), 90),
  lifted(item('sc_w_kettle_bracket', 'A kettle hung from a wall bracket by its bail', 'wall', kettleBracket), 90),
  lifted(item('sc_w_herb_bundle', 'A bundle of dried herbs hung head-down from a hook', 'wall', herbBundle), 90),
  item('sc_w_notice_board', 'A nailed board with tacked paper scraps', 'wall', noticeBoard),
  lifted(item('sc_w_tin_bath', 'A tin bath hung on a nail', 'wall', tinBath), 36),
  lifted(item('sc_w_pump_post', 'A wall pump on a stone sill with a long lever', 'wall', pumpPost), 0),
  lifted(item('sc_w_rope_loop', 'An iron ring in a plate with a rope end tied and coiled', 'wall', ropeLoop), 40),
  lifted(item('sc_w_hanging_basket', 'A basket of trailing greens hung from a bracket', 'wall', hangingBasket), 90),
  lifted(item('sc_w_shutter_latch', 'A shutter leaf edge with strap hinges and a turn-button', 'wall', shutterLatch), 36),
  lifted(item('sc_w_washing_hook', 'Two board plates with hooks and a taut washing line with a cloth', 'wall', washingHook), 94),
  lifted(item('sc_w_vane', 'A flat iron weather vane on a wall bracket', 'wall', vane), 96),
];

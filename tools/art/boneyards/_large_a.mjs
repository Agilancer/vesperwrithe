// The Bone Yards, LARGE builder. ROSTER (large 9, extras 23). Floor line = the last row; heights in px over it (Straker 64).
// LARGE (the showpieces; each a working thing at real size):
//  lg_mortsafe_lair   160x100 a burial lair: a freestanding freestone monument at its head (pilasters, pediment with a winged hourglass, a lettered
//                             slate tablet; no wall of its own); in front an iron mortsafe cage (38 tall) over a fresh clay mound: corner posts, bars,
//                             rails, braces, two lifting rings, a hasp and padlock; cut turves stacked to relay, a pinch bar against the cage
//  lg_table_tomb      120x80  a chest tomb (ledger top 38) with flushwork sides: knapped flint panels with freestone hourglass, bell and spade-and-
//                             mattock set flush; slate ledger lid slipped where the left end settled (a crack runs down); a draped urn on a dado (72)
//  lg_spoil_heap      188x84  a grave-digger's spoil heap (topsoil at the foot, yellow clay on top, flints in it, spade-shaved flank), the spade
//                             driven in its crest (D-grip at 74), a riddle (round sieve) leaning on it, stacked turves, a hand-bier with a lowering rope
//  lg_bier_herse      (b)     a bier (top 32, carrying poles out at both ends) with a coffin under a black pall laid over a herse frame (finials 68)
//  lg_pyre_stack      (b)     the Ashwardens' cold pyre: a crib of logs and grey split sticks laid across on a fired-clay hearth, faggots, a body board; an urn cart; a rake
//  lg_watch_post      (b)     the Watch's lantern post: an oak post on a flint plinth, an iron crook (lantern's lowest edge 92), a hand-bell on a hook
//  lg_coffin_hoist    (c)     sheerlegs over an open grave: two spars lashed at the head, a block and fall, a coffin in slings over the grave boards,
//                             a windlass (drum, crank, pawl) on a leg, a guy to a stake
//  lg_hearse_cart     (c)     a two-wheeled hand hearse: wheel 44 on leaf springs, a panelled bed, a canopy on turned posts with tied-back curtains
//  lg_watch_box       (c)     a kirkyard watch-box: a panelled oak sentry box with a round-arched mouth and a leaded hood (88), a bench inside
// EXTRAS (_extras_a..d): decals (9), trims (6), columns (5), lights (3); roster in _extras_a.mjs.
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, shade, post, beam, pole, cord, rope, bar, rivet, ring, padlock, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, slate,
  heap, earthHeap, sod, turf, H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, LD, BN, DT, RU, GB, RB, AS } from './_large_kit.mjs';

// a ball finial on a necked stem standing on (cx, yb)
function ballFinial(img, cx, yb) { shape(img, (s) => { s.rect(cx - 5, yb - 3, 10, 3, 1); s.turn(cx, [[yb - 6, 2], [yb - 3, 3]], 2); s.ell(cx, yb - 10, 4.5, 4.5, 3); }, { 1: bx(LM, 2, { hi: 1 }), 2: cy(LM, 1), 3: { R: LM, b: 1, mode: 'ball' } }); }
// a freestone pilaster x..x+w, from y0 to its base top yb: a moulded cap, coursed shaft, a wider base block
function pilaster(img, x, y0, yb, w, seed) { ashlar(img, x - 2, y0, w + 4, 6, { b: 2, hi: 2, seed }); hl(img, x - 1, y0 + 5, w + 2, LM[0]); hl(img, x, y0 + 6, w, LM[1]);
  for (let k = 0, y = y0 + 7; y < yb - 8; k++, y += 8) { ashlar(img, x, y, w, Math.min(8, yb - 8 - y), { seed: seed + k, b: 2 }); hl(img, x, Math.min(y + 7, yb - 9), w, LM[0]); }
  ashlar(img, x - 2, yb - 8, w + 4, 8, { b: 1, seed: seed + 9 }); hl(img, x - 2, yb - 8, w + 4, LM[2]); }

// ---------------------------------------------------------------- the mortsafe lair
const mortsafe = () => mk(160, 100, (img) => {
  const yb = 99;
  // the monument at the lair's head, standing free (the room's own wall shows round it): a freestone aedicule on its plinth, two pilasters,
  // a moulded cornice, a segmental pediment with a winged hourglass carved in its tympanum, ball finials over the pilasters; between the
  // pilasters a lettered slate tablet in a moulded frame on big smooth courses
  const mx = 44, mw = 72, mc = mx + mw / 2;
  ashlar(img, mx, 80, mw, 14, { b: 1, seed: 21 }); hl(img, mx, 80, mw, LM[3]); hl(img, mx, 81, mw, LM[0]); for (const x of [mx + 24, mx + 48]) vl(img, x, 82, 12, LM[0]);
  for (let k = 0, y = 28; y < 80; k++, y += 13) { ashlar(img, mx + 12, y, mw - 24, Math.min(13, 80 - y), { b: 1, seed: 40 + k, tool: false }); hl(img, mx + 12, Math.min(y + 12, 79), mw - 24, LM[0]); }
  pilaster(img, mx + 2, 28, 80, 10, 3); pilaster(img, mx + mw - 12, 28, 80, 10, 7);
  ashlar(img, mx - 1, 22, mw + 2, 6, { b: 2, seed: 5, tool: false }); hl(img, mx - 1, 27, mw + 2, LM[0]); hl(img, mx + 2, 24, mw - 4, LM[1]);
  ashlar(img, mx - 3, 18, mw + 6, 4, { b: 2, hi: 2, tool: false }); hl(img, mx - 3, 21, mw + 6, LM[0]);
  // the segmental pediment over the middle, its raking cornice lit on the right, the tympanum a step down
  for (let i = 0; i < 56; i++) { const u = (i - 27.5) / 28, top = Math.round(18 - 11 * Math.sqrt(Math.max(0, 1 - u * u))), X = mc - 28 + i;
    for (let y = top; y < 18; y++) img.px(X, y, LM[y === top ? (i > 30 ? 4 : 3) : y === top + 1 ? (i > 30 ? 3 : 2) : y === top + 2 ? 0 : 1]); }
  // the winged hourglass in the tympanum
  for (let j = -3; j <= 3; j++) { const hw = Math.abs(j) < 1 ? 0 : Math.abs(j) - 1; for (let i = -hw; i <= hw; i++) img.px(mc + i, 13 + j, LM[i === hw ? 3 : 2]); } hl(img, mc - 3, 9, 7, LM[3]); hl(img, mc - 3, 17, 7, LM[2]);
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) for (let i = 0; i < 6 - k; i++) img.px(mc + sd * (4 + i), 11 + k * 2 - Math.round(i * 0.5), LM[sd > 0 ? 3 : 2]);
  ballFinial(img, mx + 7, 18); ballFinial(img, mx + mw - 7, 18);
  // the tablet: a moulded frame round lettered slate
  rc(img, mx + 14, 31, mw - 28, 26, LM[2]); hl(img, mx + 14, 31, mw - 28, LM[3]); vl(img, mx + 14, 31, 26, LM[1]); vl(img, mx + mw - 15, 31, 26, LM[3]); hl(img, mx + 14, 56, mw - 28, LM[0]);
  slate(img, mx + 17, 34, mw - 34, 20, { b: 2 }); letters(img, mx + 19, 37, mw - 38, [18, 28, 24, 30, 16], I, 3, { seed: 7 });
  // weather: lime washed down from the cornice, damp rising at the plinth, dull moss in the plinth's joints
  for (const [x, l] of [[mx + 16, 9], [mx + 31, 6], [mx + 52, 10]]) limeRun(img, x, 28, l, LM[2]);
  for (let i = mx; i < mx + mw; i++) for (let j = 84; j < 94; j++) if (H(i >> 1, j >> 1, 5) > 0.75 - (j - 84) * 0.04) img.px(i, j, LM[0]);
  for (const [x, y] of [[mx + 3, 92], [mx + 60, 91]]) { rc(img, x, y, 3, 1, GR[2]); hl(img, x + 1, y - 1, 2, GR[3]); img.px(x, y + 1, GR[1]); }
  // the fresh grave inside the cage: raw clay thrown back, clods
  earthHeap(img, 38, 95, 84, 13, (u) => Math.pow(Math.sin(u * Math.PI), 0.5), { seed: 4, layers: [[99, DT, 3]], clods: 18 });
  // the stone kerb the cage is leaded into
  ashlar(img, 30, 95, 100, 4, { b: 1, seed: 9, tool: false }); for (let x = 30; x < 130; x += 25) vl(img, x, 96, 3, LM[0]);
  // the mortsafe, a locked iron cage (38 tall): corner posts, a heavy top frame with the lid bars' ends, a mid rail and a foot rail,
  // close bars, a crossed brace in each half, two lifting rings on lugs, a hasp with its staple and padlock
  for (let x = 39; x < 122; x += 4) { if (x > 77 && x < 83) continue; for (let y = 64; y < 91; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } }
  for (const [x0, x1] of [[38, 78], [82, 122]]) for (const dir of [0, 1]) for (let k = 0; k <= 40; k++) { const t = k / 40, X = Math.round(x0 + (x1 - x0) * t), Y = Math.round(dir ? 64 + 11 * t : 75 - 11 * t); img.px(X, Y, I[3]); img.px(X, Y + 1, I[1]); }
  for (const [y, h] of [[60, 4], [76, 3], [91, 4]]) { bar(img, 34, y, 92, h, 3); for (let x = 40; x < 122; x += 16) rivet(img, x, y + (h > 3 ? 1 : 0)); }
  for (let x = 42; x < 120; x += 8) { rc(img, x, 58, 2, 2, I[3]); img.px(x + 1, 58, I[4]); }
  for (const x of [33, 123]) { box(img, x, 57, 4, 38, I, 2, { hi: 1 }); rc(img, x - 1, 55, 6, 2, I[3]); hl(img, x - 1, 55, 6, I[4]); rc(img, x, 53, 4, 2, I[3]); img.px(x + 2, 53, I[5]); img.px(x + 1, 53, I[4]); }
  for (const x of [48, 112]) { rc(img, x - 1, 56, 3, 2, I[3]); ring(img, x, 51, 4, I, 3); }
  bar(img, 78, 62, 4, 15, 3); rivet(img, 79, 64); rc(img, 77, 76, 6, 3, I[3]); hl(img, 77, 76, 6, I[4]); padlock(img, 80, 79);
  for (const x of [41, 61, 89, 105, 121]) rust(img, x, 95, 3, { drift: 0 }); rust(img, 79, 90, 4); rust(img, 35, 78, 6); rust(img, 124, 70, 5);
  // cut turves stacked to relay over the grave; a pinch bar leant on the cage's corner post
  for (let k = 0; k < 4; k++) sod(img, 1 + (k % 2) * 2, yb - 5 * (k + 1), 26 - (k === 3 ? 4 : 0), 5, { seed: k + 3 });
  pole(img, 139, 98, 128, 60, I, 3, 2); rc(img, 127, 58, 3, 2, I[4]); rc(img, 138, 97, 4, 2, I[2]);
  turf(img, 0, yb, 160, { seed: 13 });
  return []; });

// ---------------------------------------------------------------- the table tomb
// a flushwork panel: a freestone frame round black knapped flint, and an emblem cut in freestone set flush in the flint
function fwPanel(img, x, y, w, h, emblem, seed) { flintWall(img, x + 2, y + 2, w - 4, h - 4, { ch: 5, seed, mortar: 0, tone: -1, rind: 0.25, nw: 3, nwr: 3 });
  rc(img, x, y, w, 2, LD[2]); hl(img, x, y, w, LD[3]); rc(img, x, y + h - 2, w, 2, LD[1]); rc(img, x, y, 2, h, LD[1]); rc(img, x + w - 2, y, 2, h, LD[2]); vl(img, x + w - 1, y + 1, h - 2, LD[3]);
  const cx = x + Math.floor(w / 2), cY = y + Math.floor(h / 2), F = (px, py, t) => img.px(px, py, LD[t]);
  if (emblem === 'glass') { for (let j = -5; j <= 5; j++) { const hw = Math.abs(j) < 1 ? 0 : Math.round((Math.abs(j) - 0.5) * 0.75); for (let i = -hw; i <= hw; i++) F(cx + i, cY + j, i === hw ? 3 : i === -hw ? 1 : 2); }
    for (let j = 2; j < 5; j++) { const hw = Math.round((j - 2) * 0.75); for (let i = -hw; i <= hw; i++) img.px(cx + i, cY + j, DT[4]); } img.px(cx, cY - 1, DT[4]);
    for (const yy of [cY - 6, cY + 6]) { hl(img, cx - 4, yy, 9, LD[yy < cY ? 3 : 2]); } vl(img, cx - 4, cY - 5, 11, LD[1]); vl(img, cx + 4, cY - 5, 11, LD[3]); }
  if (emblem === 'bell') { F(cx, cY - 6, 2); F(cx + 1, cY - 6, 3); for (let j = 0; j < 11; j++) { const hw = j < 2 ? 2 : j < 7 ? 2 + Math.floor((j - 1) * 0.5) : 4 + (j - 7); for (let i = -hw; i <= hw; i++) F(cx + i, cY - 5 + j, j === 10 ? 1 : i >= hw - 1 ? 3 : i <= -hw + 1 ? 1 : 2); } rc(img, cx, cY + 6, 2, 1, LD[2]); }
  if (emblem === 'tools') { for (let k = -5; k <= 5; k++) { F(cx + k, cY + k, 2); F(cx - k, cY + k, 1); } F(cx + 1, cY - 1, 3);
    rc(img, cx + 4, cY + 4, 4, 4, LD[2]); hl(img, cx + 4, cY + 4, 4, LD[3]); vl(img, cx + 7, cY + 5, 3, LD[3]);                         // the spade's blade
    rc(img, cx - 9, cY + 4, 6, 2, LD[1]); hl(img, cx - 9, cY + 4, 6, LD[2]); F(cx - 9, cY + 6, 1);                                       // the mattock's head
    rc(img, cx - 7, cY - 7, 3, 2, LD[2]); rc(img, cx + 5, cY - 7, 3, 2, LD[3]); } }
const tableTomb = () => mk(124, 82, (img) => {
  const yb = 81;
  // the stepped plinth, settled at the left end
  ashlar(img, 10, 74, 104, 7, { R: LD, b: 1, seed: 2 }); for (const x of [38, 76]) vl(img, x, 75, 5, LD[0]);
  ashlar(img, 15, 69, 94, 5, { R: LD, b: 2, seed: 3 }); for (const x of [46, 84]) vl(img, x, 70, 3, LD[0]);
  // the chest: corner pilasters, two mullions and three flushwork panels
  for (const x of [20, 98]) { ashlar(img, x, 50, 6, 19, { R: LD, b: 2, seed: x, hi: 1 }); ashlar(img, x - 1, 65, 8, 4, { R: LD, b: 2, seed: x + 1 }); }
  ashlar(img, 48, 50, 3, 19, { R: LD, b: 2, tool: false }); ashlar(img, 72, 50, 3, 19, { R: LD, b: 2, tool: false });
  fwPanel(img, 26, 50, 22, 19, 'glass', 4); fwPanel(img, 51, 50, 21, 19, 'bell', 9); fwPanel(img, 75, 50, 23, 19, 'tools', 14);
  // a moulded cornice and the slate ledger (its top 40 over the floor), slipped left where the end sank
  ashlar(img, 17, 46, 90, 4, { R: LD, b: 2, hi: 2, tool: false }); hl(img, 18, 49, 88, LD[0]);
  slate(img, 13, 41, 96, 5, { b: 2 }); for (let i = 15; i < 107; i++) if (H(i >> 2, 3, 5) > 0.72) img.px(i, 43, I[1]); hl(img, 13, 45, 96, I[1]);
  for (let i = 18; i < 31; i++) img.px(i, 46, DP[0]);
  // the settlement crack: through the cornice, the left panel and out at the plinth
  for (const [x, y, n] of [[27, 46, 3], [28, 49, 4], [30, 53, 4], [29, 57, 4], [32, 61, 5], [31, 66, 3], [34, 69, 6]]) for (let j = 0; j < n; j++) { img.px(x + (j > n / 2 ? 1 : 0), y + j, DP[0]); on(img, x + 1 + (j > n / 2 ? 1 : 0), y + j, LD[0]); }
  // the dado on the ledger and a draped urn on it
  ashlar(img, 52, 38, 20, 3, { R: LD, b: 2, tool: false }); ashlar(img, 54, 28, 16, 10, { R: LD, b: 2, seed: 7 }); rc(img, 57, 31, 10, 4, LD[1]); hl(img, 57, 31, 10, LD[0]); vl(img, 66, 31, 4, LD[2]);
  ashlar(img, 52, 25, 20, 3, { R: LD, b: 2, hi: 2, tool: false }); hl(img, 53, 27, 18, LD[0]);
  const cx = 62;
  shape(img, (s) => { s.turn(cx, [[6, 1], [8, 1], [8, 2], [9, 3], [10, 4], [11, 5], [11, 3.5], [12, 3.5], [12, 5.5], [13, 6.5], [15, 7.5], [18, 7], [19, 5.5], [20, 3.5], [21, 2], [22, 2], [22, 4], [24, 5]], 1); }, { 1: cy(LD, 1, { hi: 1 }) });
  hl(img, cx - 5, 10, 10, LD[3]); hl(img, cx - 5, 11, 10, LD[1]);
  // the pall carved over it: from the knob over the left shoulder, a swag across the front, folds and a pointed hem at the left
  const drapeEdge = (y) => y < 12 ? cx - 1 + (y - 7) * 0.4 : y < 16 ? cx + 4 - (y - 12) * 0.2 : cx - 3 - (y - 16) * 1.3;
  for (let y = 7; y < 21; y++) for (let x = cx - 9; x < cx + 8; x++) { if (x >= drapeEdge(y)) continue; const inUrn = img.a(x, y) && x >= cx - 8, over = x === cx - 9 + Math.max(0, 15 - y) && y > 12; if (!inUrn && !(x >= cx - 9 && y > 12 && y < 20 && x < cx - 6)) continue;
    const f = (x - cx + 20) % 3; img.px(x, y, LD[f === 0 ? 0 : f === 1 ? 1 : 2]); void over; }
  for (let x = cx - 8; x < cx + 5; x++) { const yy = 13 + Math.round(1.8 * Math.cos((x - cx + 2) / 7 * Math.PI / 2)); img.px(x, yy, LD[0]); img.px(x, yy - 1, x > cx - 2 ? LD[3] : LD[2]); }
  rc(img, cx - 9, 20, 2, 1, LD[1]); img.px(cx - 9, 21, LD[0]);
  // weathering: rain off the ledger down the pilasters, green damp at the settled end, long grass grown against the plinth's ends
  for (const [x, l] of [[24, 10], [103, 14], [62, 4]]) limeRun(img, x, 50, l, LD[1]);
  for (let i = 10; i < 40; i++) for (let j = 72; j < 81; j++) if (img.a(i, j) && H(i >> 1, j >> 1, 9) > 0.6 + (i - 10) * 0.012) img.px(i, j, GR[1 + (H(i, j, 3) > 0.6 ? 1 : 0)]);
  for (const [x, hgt, s] of [[6, 8, 1], [9, 6, 2], [12, 9, 3], [111, 7, 4], [114, 10, 5], [117, 6, 6], [119, 8, 7]]) for (let j = 0; j < hgt; j++) { const lean = Math.round((j / hgt) ** 2 * (s % 2 ? 2 : -2)); img.px(x + lean, yb - 1 - j, GR[j > hgt - 3 ? 4 : j > hgt / 2 ? 3 : 2]); }
  turf(img, 0, yb, 124, { seed: 4 });
  return []; });

// ---------------------------------------------------------------- the grave-digger's spoil heap
const spoilHeap = () => mk(196, 84, (img) => {
  const yb = 83, x0 = 42, w = 108;
  // the heap is thrown out of the grave in reverse: dark topsoil at its foot, the yellow clay of the grave's bottom on its crest
  const prof = (u) => u < 0.14 ? 0.15 + 0.6 * (u / 0.14) : u < 0.42 ? 0.75 + 0.25 * Math.sin((u - 0.14) / 0.28 * Math.PI / 2) : Math.pow(Math.cos((u - 0.42) / 0.58 * Math.PI / 2), 0.8) * 0.98 + 0.02;
  const tops = earthHeap(img, x0, yb, w, 40, prof, { seed: 31, layers: [[99, DT, 3]], foot: [11, EA, 3], clods: 22 });
  // the left flank shaved flat by the spade: a smooth cut plane, a lit arris, blade strokes
  for (let i = 0; i < 16; i++) { const t = tops[i]; for (let j = 0; j < t - 11; j++) img.px(x0 + i, yb - t + j, j === 0 ? DT[4] : (i + j) % 9 === 0 ? DT[3] : DT[2]); }
  for (const [i, j0] of [[4, 6], [9, 4], [13, 8]]) for (let j = 0; j < 4; j++) on(img, x0 + i, yb - tops[i] + j0 + j, DT[3]);
  // flints turned up with the clay: whole nodules, white cortex, a glassy bite; one split
  for (const [x, y, rx, ry, s] of [[72, 58, 3, 2.5, 3], [96, 66, 4, 3, 5], [121, 60, 3, 2, 8], [86, 49, 2.5, 2, 9], [134, 74, 3.5, 2.5, 4], [62, 75, 3, 2, 6]]) nodule(img, x, y, rx, ry, { seed: s, knap: s === 5 });
  // the spade driven into the crest: its blade's shoulders and tread out of the clay, an ash shaft, a D-grip at 74
  const sx = 98, top = yb - tops[sx - x0];
  rc(img, sx - 4, top - 4, 9, 4, I[3]); hl(img, sx - 4, top - 4, 9, I[4]); vl(img, sx + 4, top - 3, 3, I[4]); hl(img, sx - 5, top - 5, 11, I[2]); hl(img, sx + 2, top - 5, 4, I[3]); for (let i = -4; i < 5; i++) img.px(sx + i, top, DT[2]);
  rc(img, sx - 1, top - 10, 3, 5, I[2]); vl(img, sx + 1, top - 9, 4, I[4]);
  pole(img, sx, top - 10, sx - 4, 16, WD, 3, 3);
  hl(img, sx - 9, 9, 10, WD[4]); vl(img, sx - 9, 10, 6, WD[2]); vl(img, sx, 10, 6, WD[4]); hl(img, sx - 8, 10, 8, WD[2]); hl(img, sx - 7, 15, 6, WD[3]); vl(img, sx - 8, 10, 5, WD[3]); vl(img, sx - 1, 11, 4, WD[3]);
  // the turves cut from the grave, stacked grass to grass and earth to earth
  for (let k = 0; k < 5; k++) { const sy = yb - 6 * (k + 1) + 1, sx0 = 158 + (k % 2 ? 2 : 0) - (k === 4 ? 1 : 0), sw = 30 - (k === 4 ? 4 : 0) - (k === 2 ? 1 : 0);
    if (k % 2 === 0) sod(img, sx0, sy, sw, 6, { seed: k * 3 + 1 }); else { for (let j = 0; j < 6; j++) for (let i = 0; i < sw; i++) img.px(sx0 + i, sy + j, j > 3 ? GR[j === 5 ? 1 : 2] : j === 3 ? DT[1] : DT[cl(2 + (i === sw - 1 ? 1 : 0) - (i === 0 ? 1 : 0) + (j === 0 ? 1 : 0), 0, 4)]); } }
  // a riddle (the round sieve) leant on the heap's foot: a bentwood rim, square wire mesh you see through, a cake of clay caught in its bottom
  const rx0 = 147, ry0 = 72, rr = 10;
  for (let y = ry0 - rr; y <= ry0 + rr; y++) for (let x = rx0 - rr; x <= rx0 + rr; x++) { const d = Math.hypot(x + 0.5 - rx0, y + 0.5 - ry0); if (d > rr) continue; const l = (x - rx0) * 0.6 - (y - ry0) * 0.8;
    if (d > rr - 1.6) img.px(x, y, WD[l > 3 ? 4 : l > -3 ? 3 : 2]); else if (d > rr - 2.4) img.px(x, y, WD[1]);
    else if (y > ry0 + 4 + Math.round(Math.sin((x - rx0) * 0.5) * 0.8)) img.px(x, y, DT[y === ry0 + 5 ? 4 : 3]);
    else if ((x - rx0 + 32) % 4 === 0 || (y - ry0 + 32) % 4 === 0) img.px(x, y, ((x - rx0 + 32) % 4 === 0 && (y - ry0 + 32) % 4 === 0) ? I[4] : (x > rx0 ? I[3] : I[2])); }
  // the hand-bier: two long poles with shaped grips well out past the bed, short legs, slats seen end-on, a coil of lowering rope on it
  for (const x of [14, 32]) post(img, x, 74, 3, 9, WD, 2, { seed: x });
  rc(img, 6, 71, 36, 3, WD[3]); hl(img, 6, 71, 36, WD[4]); hl(img, 6, 73, 36, WD[2]);
  for (const [gx, d] of [[0, -1], [42, 1]]) for (let i = 0; i < 6; i++) { const X = d < 0 ? gx + i : gx + i; img.px(X, 72, WD[3]); img.px(X, 71, i % 5 === 0 ? WD[2] : WD[4]); }
  for (let x = 11; x < 38; x += 4) { rc(img, x, 69, 3, 2, WD[3]); img.px(x + 2, 69, WD[4]); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 18; i++) { if ((i < 2 || i > 15) && (j === 0 || j === 5)) continue; if ((i === 0 || i === 17) && (j === 1 || j === 4)) continue; const lay = (i + j * 2) % 4; img.px(16 + i, 63 + j, RB[cl((lay < 2 ? 3 : 2) + (j === 0 ? 1 : 0) - (j === 5 ? 1 : 0) - (i === 0 ? 1 : 0), 0, 3)]); }
  for (let i = 0; i < 18; i += 6) hl(img, 17 + i, 65 + (i % 12 ? 1 : 0), 3, RB[1]);
  for (let j = 0; j < 7; j++) img.px(34 + (j > 3 ? 1 : 0), 66 + j, RB[j % 2 ? 2 : 3]);
  turf(img, 0, yb, 42, { seed: 2 }); turf(img, 150, yb, 46, { seed: 6 });
  return []; });

export const ITEMS = [
  lg('lg_mortsafe_lair', 'A burial lair: a freestanding freestone monument at its head (pilasters, cornice, ball finials, a segmental pediment with a winged hourglass, a lettered slate tablet); in front a locked iron mortsafe (38 tall) over a fresh grave: corner posts, a heavy top frame with the lid bars\' ends, close bars, a crossed brace each half, two lifting rings, a hasp and padlock, leaded into a stone kerb; cut turves stacked to relay, a pinch bar', 'floor', mortsafe),
  lg('lg_table_tomb', 'A chest tomb on a stepped plinth (ledger top 40): flushwork sides of black knapped flint with a freestone hourglass, bell and crossed spade-and-mattock set flush; the slate ledger slipped where the left end settled and cracked; a draped urn on a dado (76); long grass against its ends', 'floor', tableTomb),
  lg('lg_spoil_heap', 'A grave-digger\'s spoil heap (dark topsoil at its foot, yellow grave clay on its crest, flints turned up, the flank shaved by the spade) with the spade driven in (D-grip at 74), a riddle leant on the turves stacked grass to grass, and a hand-bier carrying a coil of lowering rope', 'floor', spoilHeap),
];

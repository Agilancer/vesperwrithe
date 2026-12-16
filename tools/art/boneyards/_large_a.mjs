// The Bone Yards, LARGE builder. ROSTER (large 9, extras 23). Floor line = the last row; heights in px over it (Straker 64).
// LARGE (the showpieces; each a working thing at real size):
//  lg_mortsafe_lair   156x96  a lair at the kirkyard wall: a flint mural panel between freestone pilasters with ball finials and a lettered slate
//                             tablet; in front an iron mortsafe cage (35 tall) over a fresh clay mound: corner posts, lance-headed bars, rails, two
//                             lifting rings, a hasp and padlock; cut turves stacked to relay, a pinch bar against the pilaster
//  lg_table_tomb      120x80  a chest tomb (ledger top 38) with flushwork sides: knapped flint panels with freestone hourglass, bell and spade-and-
//                             mattock set flush; slate ledger lid slipped where the left end settled (a crack runs down); a draped urn on a dado (72)
//  lg_spoil_heap      188x84  a grave-digger's spoil heap (topsoil at the foot, yellow clay on top, flints in it, spade-shaved flank), the spade
//                             driven in its crest (D-grip at 74), a riddle (round sieve) leaning on it, stacked turves, a hand-bier with a lowering rope
//  lg_bier_herse      (b)     a bier (top 32, carrying poles out at both ends) with a coffin under a black pall laid over a herse frame (finials 68)
//  lg_pyre_stack      (b)     the Ashwardens' cold pyre: a crib of split billets on a fired-clay hearth, faggots, a body board; an urn cart; a rake
//  lg_watch_post      (b)     the Watch's lantern post: an oak post on a flint plinth, an iron crook (lantern's lowest edge 92), a hand-bell on a hook
//  lg_coffin_hoist    (c)     sheerlegs over an open grave: two spars lashed at the head, a block and fall, a coffin in slings over the grave boards,
//                             a windlass (drum, crank, pawl) on a leg, a guy to a stake
//  lg_hearse_cart     (c)     a two-wheeled hand hearse: wheel 44 on leaf springs, a panelled bed, a canopy on turned posts with tied-back curtains
//  lg_watch_box       (c)     a kirkyard watch-box: a panelled oak sentry box with a round-arched mouth and a leaded hood (88), a bench inside
// EXTRAS (_extras_a..d): decals (9), trims (6), columns (5), lights (3); roster in _extras_a.mjs.
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, shade, post, beam, pole, cord, rope, bar, rivet, ring, padlock, rust, nodule, flintWall, ashlar, quoins, limeRun, letters, slate,
  heap, sod, turf, H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, BN, DT, RU, GB, RB, AS } from './_large_kit.mjs';

// ---------------------------------------------------------------- the mortsafe lair
// a ball finial on a necked stem standing on (cx, yb)
function ballFinial(img, cx, yb) { shape(img, (s) => { s.rect(cx - 5, yb - 3, 10, 3, 1); s.turn(cx, [[yb - 6, 2], [yb - 3, 3]], 2); s.ell(cx, yb - 10, 4.5, 4.5, 3); }, { 1: bx(LM, 2, { hi: 1 }), 2: cy(LM, 2), 3: { R: LM, b: 2, mode: 'ball' } }); }
const mortsafe = () => mk(156, 96, (img) => {
  const yb = 95;
  // the mural panel: knapped flint between two freestone pilasters, a coping, a plinth course
  flintWall(img, 22, 18, 112, 70, { ch: 7, seed: 11 });
  for (const x of [10, 134]) { for (let k = 0, y = 18; y < 88; k++, y += 8) ashlar(img, x, y, 12, Math.min(8, 88 - y), { seed: k + x, b: 2 }); for (let y = 25; y < 88; y += 8) hl(img, x, y, 12, LM[0]); }
  ashlar(img, 8, 12, 16, 6, { b: 2, hi: 2 }); ashlar(img, 132, 12, 16, 6, { b: 2, hi: 2 }); hl(img, 9, 17, 14, LM[0]); hl(img, 133, 17, 14, LM[0]);
  ashlar(img, 22, 14, 112, 4, { b: 1, hi: 2, tool: false }); hl(img, 22, 18, 112, LM[0]);                       // coping with its drip
  ballFinial(img, 16, 12); ballFinial(img, 140, 12);
  ashlar(img, 8, 86, 140, 6, { b: 1, seed: 21 }); for (let x = 8; x < 148; x += 23) vl(img, x, 87, 4, LM[0]);
  // the tablet: a freestone frame with a segmental pediment round a lettered slate, an hourglass apron under it
  ashlar(img, 54, 26, 48, 34, { b: 2, seed: 3 });
  for (let i = 0; i < 52; i++) { const u = (i - 25.5) / 26, top = Math.round(26 - 7 * Math.sqrt(Math.max(0, 1 - u * u))); for (let y = top; y < 26; y++) img.px(52 + i, y, LM[y === top ? (i > 24 ? 4 : 3) : y === top + 1 ? 2 : 1]); }
  hl(img, 52, 26, 52, LM[3]); hl(img, 52, 27, 52, LM[0]);
  slate(img, 59, 31, 38, 24, { b: 2 }); letters(img, 61, 34, 34, [20, 30, 26, 32, 18, 24], I, 3, { seed: 7 });
  for (let j = 0; j < 7; j++) { const hw = 10 - Math.round(j * 1.2); hl(img, 78 - hw, 60 + j, hw * 2, LM[cl(j === 0 ? 1 : 2 - (j > 4 ? 1 : 0), 0, 4)]); }
  rc(img, 75, 61, 6, 1, LM[0]); img.px(77, 62, LM[0]); img.px(78, 62, LM[0]); rc(img, 76, 63, 4, 1, LM[0]); rc(img, 75, 64, 6, 1, LM[0]);   // hourglass cut in the apron
  // weather: lime washed down from the coping, damp at the foot, dull moss tufts in the lower joints
  for (const [x, l] of [[30, 14], [47, 9], [104, 12], [121, 16]]) limeRun(img, x, 19, l, LM[2]);
  for (let i = 22; i < 134; i++) for (let j = 76; j < 86; j++) if (img.get(i, j) === LM[1] && H(i >> 1, j >> 1, 5) > 0.5 - (j - 76) * 0.05) img.px(i, j, LM[0]);
  for (const [x, y] of [[26, 80], [39, 73], [125, 79], [129, 66]]) { rc(img, x, y, 3, 1, GR[2]); hl(img, x + 1, y - 1, 2, GR[3]); img.px(x, y + 1, GR[1]); }
  // the fresh grave mound inside the cage: dark topsoil skin over raw yellow clay, clods
  heap(img, 38, 91, 80, 16, DT, 3, { cs: 4, seed: 4, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.45) });
  for (const [x, y] of [[48, 79], [71, 76], [96, 77], [108, 81]]) { rc(img, x, y, 4, 2, DT[4]); hl(img, x, y + 2, 4, DT[2]); }
  // the stone kerb the cage is leaded into
  ashlar(img, 30, 91, 96, 4, { b: 1, seed: 9, tool: false }); for (let x = 30; x < 126; x += 32) vl(img, x, 92, 3, LM[0]);
  // the mortsafe: corner posts, three rails, round bars with lance heads, lifting rings, a hasp and padlock
  for (let x = 40; x < 118; x += 5) { for (let y = 53; y < 91; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } img.px(x, 52, I[3]); img.px(x + 1, 52, I[4]); img.px(x, 51, I[4]); img.px(x + 1, 51, I[5]); rc(img, x - 1, 53, 4, 1, I[2]); img.px(x + 2, 53, I[3]); }
  for (const x of [34, 119]) { box(img, x, 50, 4, 41, I, 2, { hi: 1 }); rc(img, x, 48, 4, 2, I[4]); img.px(x + 1, 47, I[5]); img.px(x + 2, 47, I[4]); }
  for (const [y, h] of [[55, 3], [72, 2], [87, 3]]) { bar(img, 34, y, 89, h, 3); for (let x = 38; x < 120; x += 15) rivet(img, x, y); }
  for (const x of [50, 106]) { rc(img, x - 1, 53, 3, 2, I[3]); ring(img, x, 49, 3, I, 3); }
  bar(img, 76, 58, 4, 13, 3); rivet(img, 77, 60); rc(img, 76, 71, 4, 3, I[3]); padlock(img, 78, 74);
  for (const x of [41, 61, 86, 101, 116]) rust(img, x, 91, 3, { drift: 0 }); rust(img, 77, 84, 3); rust(img, 36, 74, 6);
  // cut turves stacked grass-up to relay over the grave; a pinch bar leant on the right pilaster
  for (let k = 0; k < 4; k++) sod(img, 2 + (k % 2) * 2, yb - 5 * (k + 1), 26 - (k === 3 ? 4 : 0), 5, { seed: k + 3 });
  pole(img, 128, 94, 140, 58, I, 3, 2); rc(img, 139, 56, 3, 2, I[4]); rc(img, 127, 93, 4, 2, I[2]);
  turf(img, 0, yb, 156, { seed: 13 });
  for (let i = 2; i < 154; i++) if (img.a(i, yb) && !img.a(i, yb - 1)) img.px(i, yb - 1, GR[2]);
  return []; });

// ---------------------------------------------------------------- the table tomb
// a flushwork panel: a freestone frame round knapped flint, and an emblem cut in freestone set flush in the flint
function fwPanel(img, x, y, w, h, emblem, seed) { flintWall(img, x + 2, y + 2, w - 4, h - 4, { ch: 5, seed, mortar: 1 });
  rc(img, x, y, w, 2, LM[2]); hl(img, x, y, w, LM[3]); rc(img, x, y + h - 2, w, 2, LM[1]); rc(img, x, y, 2, h, LM[1]); rc(img, x + w - 2, y, 2, h, LM[2]); vl(img, x + w - 1, y + 1, h - 2, LM[3]);
  const cx = x + Math.floor(w / 2), cY = y + Math.floor(h / 2), F = (px, py, t) => img.px(px, py, LM[t]);
  if (emblem === 'glass') { for (let j = -7; j <= 7; j++) { const hw = Math.abs(j) < 1 ? 1 : Math.round(1 + (Math.abs(j) - 1) * 0.62); for (let i = -hw; i <= hw; i++) F(cx + i, cY + j, Math.abs(j) === 7 ? 3 : i === hw ? 3 : i === -hw ? 1 : 2); }
    for (let j = 1; j < 6; j++) { const hw = Math.round((j - 1) * 0.5); for (let i = -hw; i <= hw; i++) img.px(cx + i, cY + j, DT[3]); } rc(img, cx - 5, cY - 8, 11, 1, LM[3]); rc(img, cx - 5, cY + 8, 11, 1, LM[2]); }
  if (emblem === 'bell') { for (let j = 0; j < 13; j++) { const hw = j < 2 ? 1 : j < 9 ? 2 + Math.floor((j - 2) * 0.45) : 5 + (j - 9); for (let i = -hw; i <= hw; i++) F(cx + i, cY - 7 + j, j === 12 ? 1 : i >= hw - 1 ? 3 : i <= -hw + 1 ? 1 : 2); } rc(img, cx - 1, cY + 6, 2, 2, LM[1]); F(cx, cY - 8, 2); }
  if (emblem === 'tools') { for (let k = -7; k <= 7; k++) { F(cx + k, cY + k, 2); F(cx + k + 1, cY + k, 3); F(cx - k, cY + k, 2); F(cx - k + 1, cY + k, 1); }
    rc(img, cx + 6, cY + 6, 4, 4, LM[2]); hl(img, cx + 6, cY + 6, 4, LM[3]); rc(img, cx - 9, cY + 6, 4, 4, LM[1]); hl(img, cx - 9, cY + 6, 3, LM[2]);   // the spade's blade and the mattock's pan
    rc(img, cx - 9, cY - 9, 4, 2, LM[2]); rc(img, cx + 7, cY - 9, 3, 2, LM[3]); } }
const tableTomb = () => mk(120, 80, (img) => {
  const yb = 79;
  // the stepped plinth, settled at the left end
  ashlar(img, 10, 72, 100, 7, { b: 1, seed: 2 }); for (const x of [36, 72]) vl(img, x, 73, 5, LM[0]);
  ashlar(img, 15, 67, 90, 5, { b: 2, seed: 3 }); for (const x of [44, 80]) vl(img, x, 68, 3, LM[0]);
  // the chest: corner pilasters, two mullions and three flushwork panels
  for (const x of [20, 94]) { ashlar(img, x, 44, 6, 23, { b: 2, seed: x, hi: 1 }); ashlar(img, x - 1, 62, 8, 5, { b: 2, seed: x + 1 }); ashlar(img, x - 1, 42, 8, 4, { b: 2, seed: x + 2 }); }
  ashlar(img, 47, 44, 3, 23, { b: 2, tool: false }); ashlar(img, 70, 44, 3, 23, { b: 2, tool: false });
  fwPanel(img, 26, 44, 21, 23, 'glass', 4); fwPanel(img, 50, 44, 20, 23, 'bell', 9); fwPanel(img, 73, 44, 21, 23, 'tools', 14);
  // a moulded cornice and the slate ledger lid (top at 38 over the floor), slipped to the left where the end sank
  ashlar(img, 17, 39, 86, 4, { b: 2, hi: 2, tool: false }); hl(img, 18, 42, 84, LM[0]); hl(img, 18, 43, 84, LM[1]);
  slate(img, 13, 34, 92, 5, { b: 2 }); for (let i = 14; i < 104; i += 1) if (H(i >> 2, 3, 5) > 0.7) img.px(i, 36, I[1]); hl(img, 13, 38, 92, I[1]);
  for (let i = 18; i < 30; i++) img.px(i, 39, DP[0]);                                      // the gap where the lid lifted off its bed
  // the settlement crack: down the left pilaster's top, through the panel, out at the plinth
  for (const [x, y, n] of [[25, 43, 3], [27, 46, 4], [29, 50, 5], [28, 55, 4], [31, 59, 5], [30, 64, 3], [33, 67, 6]]) for (let j = 0; j < n; j++) { img.px(x + (j > n / 2 ? 1 : 0), y + j, DP[0]); on(img, x + 1 + (j > n / 2 ? 1 : 0), y + j, LM[0]); }
  // the dado and a draped urn on the lid
  ashlar(img, 51, 30, 18, 4, { b: 2, tool: false }); ashlar(img, 53, 18, 14, 12, { b: 2, seed: 7 }); ashlar(img, 51, 15, 18, 3, { b: 2, hi: 2, tool: false }); hl(img, 52, 17, 16, LM[0]);
  shape(img, (s) => { s.turn(60, [[0, 1], [2, 1.5], [2, 2.5], [4, 3], [4, 2], [5, 2], [6, 4.5], [8, 6.5], [10, 7.5], [11, 7], [12, 5], [13, 2.5], [14, 4.5]], 1); }, { 1: cy(LM, 2, { hi: 1 }) });
  hl(img, 56, 14, 9, LM[2]); hl(img, 56, 14, 4, LM[1]);
  // the pall carved over the urn's shoulder: a swag across, folds falling on both sides
  for (let i = -8; i <= 8; i++) { const sag = Math.round(2.6 * Math.cos(i / 8 * Math.PI / 2)); img.px(60 + i, 6 + sag, LM[1]); img.px(60 + i, 7 + sag, i > 2 ? LM[3] : LM[2]); }
  for (const [x, len, s] of [[52, 8, 1], [53, 10, 2], [67, 9, 3], [66, 7, 1]]) for (let j = 0; j < len; j++) img.px(x + (j > len / 2 && s > 1 ? (x < 60 ? -1 : 1) : 0), 7 + j, LM[s === 3 ? 3 : s === 1 ? 1 : 2]);
  // weathering: rain off the lid down the pilasters, green damp at the settled end, a dried wreath leant at the right step
  for (const [x, l] of [[24, 10], [99, 14], [61, 6]]) limeRun(img, x, 44, l, LM[1]);
  for (let i = 10; i < 40; i++) for (let j = 70; j < 79; j++) if (img.a(i, j) && H(i >> 1, j >> 1, 9) > 0.62 + (i - 10) * 0.012) img.px(i, j, GR[1 + (H(i, j, 3) > 0.6 ? 1 : 0)]);
  for (let a = 0; a < 48; a++) { const t = a / 48 * Math.PI * 2, x = Math.round(110 + Math.cos(t) * 6), y = Math.round(70 + Math.sin(t) * 6), l = Math.cos(t) * 0.6 - Math.sin(t) * 0.8; img.px(x, y, l > 0.3 ? RU[2] : l > -0.3 ? WD[2] : BK[2]); img.px(x - Math.sign(Math.cos(t)), y - Math.sign(Math.sin(t)), (a >> 2) % 2 ? WD[1] : RU[1]); }
  for (const [x, y] of [[104, 66], [115, 68], [109, 75], [112, 63]]) { img.px(x, y, RU[2]); img.px(x + 1, y, WD[3]); }
  turf(img, 0, yb, 120, { seed: 4 });
  return []; });

// ---------------------------------------------------------------- the grave-digger's spoil heap
const spoilHeap = () => mk(188, 84, (img) => {
  const yb = 83;
  // the heap: thrown out of the grave in reverse, so the dark topsoil lies at its foot and the yellow clay of the bottom on its crest
  const prof = (u) => u < 0.18 ? Math.pow(u / 0.18, 0.7) * 0.72 : Math.pow(Math.sin(((u - 0.18) / 0.82 * 0.85 + 0.15) * Math.PI), 0.55) * (0.72 + 0.28 * Math.sin(Math.min(1, (u - 0.18) / 0.5) * Math.PI / 2));
  const tops = heap(img, 38, yb, 108, 42, DT, 3, { cs: 5, seed: 31, prof });
  for (let i = 0; i < 108; i++) { const t = tops[i]; for (let j = 0; j < t; j++) { const y = yb - t + j, depth = t - j, X = 38 + i; if (depth < 12 + Math.round(H(i >> 2, 1, 4) * 4)) { const c = img.get(X, y); img.px(X, y, c === DT[4] ? EA[5] : c === DT[3] ? EA[4] : c === DT[2] ? EA[3] : EA[2]); } } }
  // the left flank shaved flat by the spade: smooth planes, a lit cut edge, strokes of the blade
  for (let i = 0; i < 20; i++) { const t = tops[i]; for (let j = 2; j < t - 1; j++) { const X = 38 + i, y = yb - t + j; if (j < t - 12) img.px(X, y, (i + (j >> 3)) % 7 === 0 ? DT[2] : DT[3]); } img.px(38 + i, yb - t, DT[4]); }
  for (const [x, y] of [[42, 62], [46, 56], [49, 66], [53, 52]]) for (let j = 0; j < 5; j++) img.px(x, y + j, DT[4]);
  // flints turned up with the clay: whole nodules, white cortex, a glassy bite
  for (const [x, y, rx, ry, s] of [[70, 58, 3, 2.5, 3], [92, 66, 4, 3, 5], [118, 54, 3, 2, 8], [83, 47, 2.5, 2, 9], [131, 72, 3.5, 2.5, 4], [61, 74, 3, 2, 6]]) nodule(img, x, y, rx, ry, { seed: s, knap: s === 5 });
  // the spade driven into the crest: an iron blade with its tread, an ash shaft, a D-grip at 74 over the floor
  const sx = 104, top = yb - tops[sx - 38];
  rc(img, sx - 4, top - 3, 9, 3, I[3]); hl(img, sx - 4, top - 3, 9, I[4]); img.px(sx + 4, top - 2, I[4]); hl(img, sx - 5, top - 4, 11, I[2]); hl(img, sx - 4, top - 5, 3, I[3]);   // the blade's shoulder and tread above the clay
  rc(img, sx - 1, top - 9, 3, 5, I[2]); img.px(sx + 1, top - 8, I[4]);                           // the socket
  pole(img, sx, top - 9, sx - 3, 15, WD, 3, 3);
  for (let j = 0; j < 7; j++) { const hw = j < 1 ? 4 : j === 6 ? 2 : 4; img.px(sx - 3 - hw, 9 + j, WD[2]); img.px(sx - 3 + hw, 9 + j, WD[4]); } hl(img, sx - 7, 8, 9, WD[4]); hl(img, sx - 6, 9, 7, WD[2]); hl(img, sx - 6, 15, 7, WD[3]);
  // a riddle (the round sieve) leant against the heap's right flank: a bentwood rim, square wire mesh you can see the clay through
  const rx0 = 142, ry0 = 70, rr = 12;
  for (let y = ry0 - rr; y <= ry0 + rr; y++) for (let x = rx0 - rr; x <= rx0 + rr; x++) { const d = Math.hypot(x + 0.5 - rx0, y + 0.5 - ry0); if (d > rr) continue; const l = (x - rx0) * 0.6 - (y - ry0) * 0.8;
    if (d > rr - 2.2) img.px(x, y, WD[l > 4 ? 4 : l > -4 ? 3 : 2]); else if (d > rr - 3) img.px(x, y, WD[1]); else if ((x - rx0 + 30) % 3 === 0 || (y - ry0 + 30) % 3 === 0) img.px(x, y, ((x - rx0 + 30) % 3 === 0 && (y - ry0 + 30) % 3 === 0) ? I[3] : (x > rx0 ? I[4] : I[2])); }
  // cut turves stacked to go back over the grave
  for (let k = 0; k < 5; k++) sod(img, 156 + (k % 2 ? 2 : 0) - (k === 4 ? 1 : 0), yb - 5 * (k + 1) + 1, 28 - (k === 4 ? 3 : 0), 5, { seed: k * 3 + 1 });
  // the hand-bier: two poles with shaped grips, two legs a side, slats seen end-on, a coil of lowering rope on its bed
  for (const [x, w] of [[12, 3], [30, 3]]) { post(img, x, 68, w, 15, WD, 2, { seed: x }); }
  hl(img, 4, 65, 36, WD[4]); rc(img, 4, 66, 36, 2, WD[3]); hl(img, 4, 67, 36, WD[2]); rc(img, 1, 66, 4, 1, WD[3]); rc(img, 38, 66, 5, 1, WD[3]); img.px(0, 66, WD[2]); img.px(43, 66, WD[4]);
  for (let x = 9; x < 36; x += 5) { rc(img, x, 63, 3, 2, WD[3]); img.px(x + 2, 63, WD[4]); }
  for (let k = 0; k < 4; k++) { for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2, x = Math.round(22 + k * 1.3 + Math.cos(t) * 8), y = Math.round(59 + Math.sin(t) * 3.2); if (y > 62) continue; img.px(x, y, RB[Math.cos(t) * 0.6 - Math.sin(t) * 0.8 > 0.3 ? 3 : (a >> 1) % 2 ? 2 : 1]); } }
  for (let x = 13; x < 33; x++) img.px(x, 62, RB[1]);
  turf(img, 0, yb, 38, { seed: 2 }); turf(img, 146, yb, 42, { seed: 6 });
  return []; });

export const ITEMS = [
  lg('lg_mortsafe_lair', 'A lair at the kirkyard wall: a knapped-flint mural panel between freestone pilasters with ball finials, a lettered slate tablet under a segmental pediment; in front an iron mortsafe cage (35 tall) over a fresh grave: corner posts, lance-headed bars, three rails, two lifting rings, a hasp and padlock, leaded into a stone kerb; cut turves stacked to relay, a pinch bar', 'floor', mortsafe),
  lg('lg_table_tomb', 'A chest tomb on a stepped plinth (ledger top 38): flushwork sides of knapped flint with a freestone hourglass, bell and crossed spade-and-mattock set flush; the slate ledger slipped where the left end settled and cracked; a draped urn on a dado (72); a dried wreath leant at its foot', 'floor', tableTomb),
  lg('lg_spoil_heap', 'A grave-digger\'s spoil heap (dark topsoil at its foot, yellow grave clay on its crest, flints turned up, the flank shaved by the spade) with the spade driven in (D-grip at 74), a riddle leant against it, stacked turves and a hand-bier carrying a coil of lowering rope', 'floor', spoilHeap),
];

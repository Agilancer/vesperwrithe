// Armoury extras, columns and piers (floor to vault, at 'floor') and the two signature light fixtures (roster in _extras_a.mjs).
// The castle's device, the bell, is carried once here: cast as the boss of the forge column. Flames are the game's own: each light gives
// the point where its flame stands (`flames`), 70 to 90 px over the floor when the piece is mounted at the default 48.
import { D, Img, Shape, render, ST, IR, WD, SL, RU, DP, BK, BR, CP, GD, HM, LT, RG, E, idx, hash, hl, vl, rc, lineC, grid, rivet, stud, plate, oakH, oakV, courses, twistH, scroll, pitchHead, bellG, chainV, done, bx, cy, cH, ba } from './_extras_kit.mjs';

// a shaft of oak or iron between two points, w wide, banded across (dark west, lit east)
const shaft = (img, x0, y0, x1, y1, R, b, w = 2) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2; for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + (i === w - 1 ? 1 : i === 0 && w > 1 ? -1 : 0))); } };

// ---------------------------------------------------------------- spear-collar post: a squared oak post, iron-banded, from a stone pad to an oak
// head-tree on two knee braces that carries the vault beam; at shoulder height a slotted iron collar, at the floor a foot ring: four
// polearms stand in them, heads up (a halberd, a spear, a glaive, a partisan, pixelled by hand); the company's red and gold round the post
const HEADS = {   // column 0 of each grid sits `dx` left of the shaft's west column; L lit steel, M steel, D shaded steel, K S H the iron socket
  spear: [-2, ['..ML..', '..ML..', '.DMLL.', '.DMLL.', 'DDMLLL', 'DDMLLL', '.DMLL.', '..ML..', '..KH..', '..SH..', '..KH..']],
  halberd: [-6, ['......ML..', '......ML..', '......ML..', '......ML..', '..DDMMML..', '.DMMMMMLL.', 'LMMMMMMLLL', 'LMMMMMML..', 'LMMMMMML..', '.DMMMMML..', '..DDMMML..', '......KH..', '......SH..', '......KH..']],
  glaive: [-1, ['...L.', '..ML.', '.MML.', '.MMLL', '.MMLL', 'DMMLL', 'D.MLL', '.MMLL', '.MML.', '.MML.', '.KH..', '.SH..', '.KH..']],
  partisan: [-3, ['...ML...', '...ML...', '..DMLL..', '..DMLL..', '.DDMLLL.', '.DDMLLL.', '.DDMLLL.', 'D..ML..L', 'DDDKHLLL', '...SH...', '...KH...']],
};
const spearPost = () => {
  const W = 46, H = 130, img = new Img(W, H), F = H - 1, px0 = 17, pw = 12, pal = { L: SL[3], M: SL[2], D: SL[1], K: IR[2], S: IR[3], H: IR[4] };
  // the head-tree and its knee braces
  oakH(img, 6, 1, 34, 7, { b: 3, seed: 3 }); for (let j = 4; j < 7; j++) for (let k = 0; k <= j - 4; k++) { img.px(6 + k, 1 + j, 0); img.px(39 - k, 1 + j, 0); }   // the ends cut on the splay
  shaft(img, 17, 22, 10, 8, WD, 3, 3); shaft(img, 26, 22, 33, 8, WD, 3, 3);
  // the post: grain up its length, banded, a lit east arris; the company's red with gold lines
  oakV(img, px0, 8, pw, F - 13 - 8, { b: 3, seed: 9, cham: 1, checks: 2 });
  for (const y of [10, 48, 96]) { plate(img, px0 - 1, y, pw + 2, 3, IR, 2, { hi: 2, lo: 1 }); stud(img, px0 + 2, y + 1); stud(img, px0 + pw - 2, y + 1); }
  for (let y = 32; y < 38; y++) for (let i = 0; i < pw; i++) img.px(px0 + i, y, y === 32 || y === 37 ? GD[i > 7 ? 3 : 2] : idx(CP, 2 + (i < 1 ? -1 : i > 8 ? 1 : 0)));
  // the iron shoe and the stone pad
  for (let y = F - 13; y < F - 7; y++) for (let i = -1; i <= pw; i++) img.px(px0 + i, y, IR[y === F - 13 ? 4 : y === F - 8 ? 1 : i === pw ? 3 : i === -1 ? 1 : 2]); stud(img, px0 + 1, F - 11); stud(img, px0 + pw - 2, F - 11);
  courses(img, 12, F - 7, 22, 8, { b: 4, seed: 5, joints: () => [9] });
  // the polearms, tips 76 to 80 over the floor; their butts stand in the foot ring
  const arms = [[5, 50, 'halberd'], [11, 53, 'spear'], [34, 51, 'glaive'], [40, 54, 'partisan']];
  for (const [x, tip, k] of arms) { const [dx, rows] = HEADS[k]; shaft(img, x, tip + rows.length, x, F - 4, WD, 3, 2); grid(img, rows, pal, x + dx, tip); }
  // the collar at shoulder height (50 over the floor): a slotted iron band, its lower lip crossing in front of every shaft; the foot ring
  const cyy = F - 52; plate(img, 3, cyy, 40, 4, IR, 2, { hi: 2, lo: 1 }); for (const [x] of arms) { img.px(x - 1, cyy + 1, DP[0]); img.px(x + 2, cyy + 1, DP[0]); } hl(img, 3, cyy + 3, 40, IR[3]); hl(img, 3, cyy + 4, 40, IR[1]);
  stud(img, 5, cyy + 1); stud(img, 42, cyy + 1);
  plate(img, 3, F - 4, 40, 3, IR, 2, { hi: 2, lo: 1 }); for (const [x] of arms) { img.px(x, F - 4, IR[1]); img.px(x + 1, F - 4, IR[2]); }
  return done(img); };

// ---------------------------------------------------------------- bell column: a built-up column of riveted iron plates (angle irons at the
// arrises, a cover strap over the middle seam, rivets on the course pitch), two bolted flange joints, a cast boss bearing the castle's bell in
// bronze at eye height, a cushion capital with an astragal under an abacus and a bearing plate, a flared foot bolted to a stone plinth
const bellColumn = () => {
  const W = 32, H = 128, img = new Img(W, H), F = H - 1, cx = 16, s0 = 8, sw = 16;
  courses(img, 2, F - 15, 28, 16, { b: 4, seed: 7, joints: (c) => (c ? [12] : [18]) }); hl(img, 2, F - 15, 28, ST[6]);
  const sh = new Shape(W, H);
  sh.rect(4, F - 21, 24, 6, 1); sh.turn(cx, [[F - 26, 8], [F - 24, 9], [F - 22, 11]], 2);
  sh.turn(cx, [[8, 13], [11, 12], [14, 10], [17, 8.5], [19, 8]], 3); sh.rect(1, 4, 30, 4, 1); sh.rect(1, 0, 30, 4, 1); sh.rect(7, 19, 18, 2, 2);
  sh.ell(cx, 63, 7.5, 7.5, 4);
  for (let y = 21; y < F - 26; y++) for (let x = s0; x < s0 + sw; x++) if (!sh.get(x, y)) sh.set(x, y, 5);
  render(img, sh, { 1: bx(IR, 2, { hi: 2 }), 2: cy(IR, 3), 3: cy(IR, 3, { hi: 2 }), 4: ba(IR, 3), 5: { R: IR, b: 2, mode: 'flat' } });
  // the shaft's plates: angle irons at the arrises, the face, the cover strap, rivets every 8
  for (let y = 21; y < F - 26; y++) { if (sh.get(cx, y) === 4) continue; for (let x = s0; x < s0 + sw; x++) { if (sh.get(x, y) !== 5) continue; const i = x - s0; let t = 2;
    if (i < 2) t = i === 0 ? 1 : 2; else if (i >= sw - 2) t = i === sw - 1 ? 4 : 3; else if (i === 2) t = 1; else if (i === sw - 3) t = 1; else if (i >= 7 && i <= 9) t = i === 9 ? 4 : i === 7 ? 2 : 3; img.px(x, y, IR[t]); } }
  for (let y = 25; y < F - 28; y += 8) { if (Math.abs(y - 63) < 10) continue; stud(img, s0 + 4, y); stud(img, s0 + 9, y + 4); stud(img, s0 + 13, y); }
  for (const fy of [44, 84]) { plate(img, 5, fy, 22, 4, IR, 2, { hi: 2, lo: 1 }); for (const x of [7, 15, 23]) { rc(img, x, fy + 1, 2, 2, IR[4]); img.px(x + 1, fy + 1, IR[5]); } }
  // the boss: a raised disc with a lit rim on its upper right, the bell cast on it in bronze
  for (let a = 0; a < 64; a++) { const t = a / 64 * Math.PI * 2, x = Math.round(cx - 0.5 + Math.cos(t) * 7), y = Math.round(62.5 + Math.sin(t) * 7); img.px(x, y, Math.cos(t) - Math.sin(t) > 0.6 ? IR[5] : Math.cos(t) - Math.sin(t) < -0.6 ? IR[1] : IR[3]); }
  bellG(img, cx, 57, BR, 3); for (let j = 1; j < 8; j++) img.px(cx + (j < 5 ? 1 : 2), 57 + j, BR[5]); hl(img, cx - 4, 64, 9, BR[2]);
  // the foot: bolts through the base plate, the flare lit on the right
  for (const x of [5, 25]) { rc(img, x, F - 20, 2, 2, IR[4]); img.px(x + 1, F - 20, IR[5]); }
  for (const x of [3, 27]) { rc(img, x, 1, 2, 2, IR[4]); img.px(x + 1, 1, IR[5]); }
  hl(img, 8, 21, 16, IR[1]); hl(img, 8, F - 27, 16, IR[1]);
  return done(img); };

// ---------------------------------------------------------------- shield pier: an ashlar pier in the castle's 8 px courses (joints broken course
// by course), a chamfered plinth, and under the impost a carved frieze band of three heater shields in relief with traces of the old paint
// (red fields, gold charges: a chevron, a pale, a saltire), a roll moulding under the band
const ARMS = {   // R the old red, G gold, g gold in the light; worn chips of bare stone are laid over after
  chevron: ['RRRRRRRRR', 'RRRRRRRRR', 'RRRRgRRRR', 'RRRGgGRRR', 'RRGgRGgRR', 'RGgRRRGgR', 'GgRRRRRGg', 'RRRRRRR', 'RRRRRRR', 'RRRRR', 'RRR'],
  pale: ['RRRGggRRR', 'RRRGggRRR', 'RRRGggRRR', 'RRRGggRRR', 'RRRGggRRR', 'RRRGggRRR', 'RRRGggRRR', 'RRGggRR', 'RRGggRR', 'RGggR', 'Ggg'],
  saltire: ['GgRRRRRGg', 'RGgRRRGgR', 'RRGgRGgRR', 'RRRGggRRR', 'RRGgRGgRR', 'RGgRRRGgR', 'GgRRRRRGg', 'gRRRRRG', 'RRRRRRR', 'RRRRR', 'RRR'],
};
const heater = (img, cx, y, arms, seed) => { const rows = ARMS[arms];
  rows.forEach((r, j) => { const w = r.length, x0 = cx - (w >> 1); for (let i = 0; i < w; i++) { const x = x0 + i; let c = r[i] === 'R' ? CP[1] : r[i] === 'G' ? GD[2] : GD[3];
    if (hash((i + 1) >> 1, (j + seed) >> 1, seed) > 0.9 && r[i] === 'R') c = ST[4];                        // the paint worn back to the stone in chips
    if (j === 0 || i === w - 1) c = ST[6]; else if (i === 0 || j === rows.length - 1) c = ST[2]; img.px(x, y + j, c); } });
  };
const shieldPier = () => {
  const W = 36, H = 128, img = new Img(W, H), F = H - 1;
  courses(img, 1, F - 7, 34, 8, { b: 4, seed: 2, joints: () => [15] });
  for (let y = F - 11; y < F - 7; y++) { const k = y - (F - 11), x0 = 3 - Math.min(2, k >> 1); for (let x = x0; x < W - x0; x++) img.px(x, y, ST[k === 0 ? 6 : k === 1 ? 5 : x === W - x0 - 1 ? 5 : 4]); }
  courses(img, 3, 26, 30, F - 11 - 26, { b: 4, seed: 4, joints: (c) => (c % 2 ? [12] : [19]) });
  vl(img, 32, 26, F - 11 - 26, ST[5]); vl(img, 3, 26, F - 11 - 26, ST[2]);
  // the frieze band: one long stone, two pixels proud of the shaft, carved with three shields
  for (let y = 10; y < 24; y++) for (let x = 1; x < 35; x++) img.px(x, y, ST[y === 10 ? 6 : x === 34 ? 5 : x === 1 ? 3 : 4]);
  for (let x = 1; x < 35; x++) { img.px(x, 24, ST[x > 26 ? 5 : 4]); img.px(x, 25, ST[2]); }
  heater(img, 7, 12, 'chevron', 1); heater(img, 18, 12, 'pale', 4); heater(img, 29, 12, 'saltire', 7);
  // the impost: a cap stone wider than the band, its lower arris chamfered
  for (let y = 2; y < 10; y++) for (let x = 0; x < W; x++) { const k = y - 2; if (k >= 6 && (x < k - 5 || x >= W - (k - 5))) continue; img.px(x, y, ST[k === 0 ? 6 : k >= 6 ? 3 : x === W - 1 ? 5 : x === 0 ? 3 : 4]); }
  hl(img, 0, 2, W, ST[7]); for (const x of [10, 24]) vl(img, x, 3, 5, ST[2]);
  return done(img); };

// ---------------------------------------------------------------- armour peg post: an adzed oak post in an iron shoe on a stone pad, rising to
// the vault; near its head a squared peg block, iron-banded, with pegs driven out at an upward slant: a sallet hangs by its strap, mail coif
// and a pair of gauntlets on the others, one peg bare. The lowest hung edge is 90 over the floor.
const pegPost = () => {
  const W = 46, H = 124, img = new Img(W, H), F = H - 1, px0 = 17, pw = 12;
  oakV(img, px0, 0, pw, F - 13, { b: 2, seed: 13, cham: 1, checks: 3 });
  for (let k = 0; k < 14; k++) { const y = 30 + k * 6 + Math.floor(hash(k, 3, 3) * 3), x = px0 + 1 + Math.floor(hash(k, 5, 3) * (pw - 6)); hl(img, x, y, 4, WD[1]); hl(img, x + 1, y + 1, 3, WD[3]); }   // adze scoops
  for (let y = F - 13; y < F - 7; y++) for (let i = -1; i <= pw; i++) img.px(px0 + i, y, IR[y === F - 13 ? 4 : y === F - 8 ? 1 : i === pw ? 3 : i === -1 ? 1 : 2]); stud(img, px0 + 1, F - 11); stud(img, px0 + pw - 2, F - 11);
  courses(img, 13, F - 7, 20, 8, { b: 4, seed: 9, joints: () => [12] });
  // the peg block and its bands
  oakH(img, 14, 14, 18, 12, { b: 3, seed: 2 }); plate(img, 13, 13, 20, 2, IR, 3, { hi: 1, lo: 0 }); plate(img, 13, 25, 20, 2, IR, 2, { hi: 1, lo: 0 }); stud(img, 15, 13); stud(img, 31, 13);
  // pegs: two each side slanting up, and one driven straight out at us (its end seen)
  shaft(img, 6, 15, 13, 17, WD, 4, 2); shaft(img, 7, 22, 13, 23, WD, 4, 2); shaft(img, 32, 17, 39, 15, WD, 4, 2); shaft(img, 32, 23, 38, 22, WD, 4, 2);
  for (const [x, y] of [[5, 15], [6, 22], [40, 15], [39, 22]]) { img.px(x, y, WD[2]); img.px(x, y + 1, WD[1]); }
  rc(img, 22, 18, 3, 3, WD[4]); img.px(24, 18, WD[5]); img.px(23, 19, WD[2]); img.px(22, 20, WD[1]);
  // the sallet on the upper left peg, hung by its strap: a domed skull, the sight slit across the front, the tail swept down behind
  vl(img, 6, 17, 2, LT[2]); grid(img, ['....DMML....', '..DMMMMMLL..', '.DMMMMMMMLL.', 'DMMMMMMMMMLL', 'DMMMMMKKKKKL', 'DDMMMMMMMMML', 'DDD.DMMMMMM.', 'DD......DD..'], { D: SL[1], M: SL[2], L: SL[3], K: DP[0] }, 1, 19);
  // a pair of gauntlets on the upper right peg, hung by a thong: flared cuffs, the back-of-hand plate, the finger lames lapping down
  vl(img, 40, 17, 2, LT[2]); hl(img, 37, 19, 8, LT[2]);
  for (const gx of [36, 41]) grid(img, ['DMML', 'DMML', '.DL.', 'DMML', 'DMML', 'DKKL', '.ML.', '.DM.', '.DM.'], { D: SL[1], M: SL[2], L: SL[3], K: SL[0] }, gx, 20);
  // the mail coif on the lower left peg: a hood of rings, the face opening dark, the skirt falling to a ragged hem
  const coif = new Shape(W, H); coif.ell(9, 31, 5, 4.5, 1); coif.poly([[4, 31], [14, 31], [15.5, 36], [14, 38], [4, 38], [2.5, 36]], 1); render(img, coif, { 1: { R: HM, b: 2, mode: 'flat' } });
  for (let y = 26; y < 39; y++) for (let x = 2; x < 17; x++) { if (coif.get(x, y) !== 1) continue; const r = Math.floor(y / 2), lx = (x + (r % 2) * 2) % 4; img.px(x, y, idx(HM, (y % 2 === 0 ? (lx === 1 || lx === 2 ? 3 : 2) : lx === 0 ? 1 : 2) + (x > 11 ? 1 : x < 5 ? -1 : 0))); }
  rc(img, 7, 30, 4, 4, DP[0]); hl(img, 7, 30, 4, DP[1]); vl(img, 7, 24, 2, LT[2]);
  return done(img); };

// ---------------------------------------------------------------- forge torch: a back strap scrolled at both ends and nailed to the wall, a twisted
// arm with a brace, a ring at its tip and a stirrup below holding a wrapped pitch torch leant a little out from the wall
const forgeTorch = () => {
  const W = 24, H = 36, img = new Img(W, H);
  plate(img, 1, 12, 4, 20, IR, 2, { hi: 1, lo: 1 }); stud(img, 3, 15); stud(img, 3, 28);
  grid(img, ['.dm.', 'd..L', 'm.dL', '.mL.'], { d: IR[1], m: IR[3], L: IR[4] }, 1, 8);
  grid(img, ['.mL.', 'm..L', 'd.dm', '.dd.'], { d: IR[1], m: IR[2], L: IR[4] }, 1, 32);
  twistH(img, 5, 19, 10); lineC(img, 5, 29, 12, 21, IR[2]); lineC(img, 6, 29, 13, 21, IR[4]);
  shaft(img, 15, 32, 17, 13, WD, 3, 3);
  rc(img, 13, 18, 7, 3, IR[3]); hl(img, 13, 18, 7, IR[5]); hl(img, 13, 20, 7, IR[1]); img.px(19, 19, IR[4]);
  vl(img, 19, 21, 10, IR[3]); vl(img, 20, 21, 10, IR[1]); rc(img, 13, 31, 7, 2, IR[3]); hl(img, 13, 31, 7, IR[4]); hl(img, 14, 33, 5, IR[1]);
  pitchHead(img, 17, 2, 11);
  return { img: done(img), flames: [[17, 2]] }; };

// ---------------------------------------------------------------- crane cresset: a wall crane (a pintle strap with two eyes nailed to the wall, the
// crane post turning in them, a twisted jib, a brace, a forged scroll in the angle) with a cresset on a short chain from the hook: an iron
// basket of bent straps on a ring, heaped with coils of pitch-soaked rope, a knob finial under it
const craneCresset = () => {
  const W = 46, H = 42, img = new Img(W, H), cx = 38;
  plate(img, 1, 2, 3, 39, IR, 2, { hi: 1, lo: 1 });
  for (const y of [4, 34]) { plate(img, 0, y, 8, 4, IR, 2, { hi: 2, lo: 1 }); stud(img, 2, y + 1); }
  vl(img, 5, 3, 36, IR[2]); vl(img, 6, 3, 36, IR[4]);
  twistH(img, 5, 4, 32); hl(img, 36, 4, 2, IR[3]); hl(img, 36, 5, 2, IR[2]);
  lineC(img, 6, 31, 28, 6, IR[2]); lineC(img, 7, 31, 29, 6, IR[4]);
  scroll(img, 13, 13, 4.2, IR, 1.15, -0.4, 1);
  vl(img, cx, 6, 2, IR[3]); grid(img, ['.L.', 'm.L', '.m.'], { m: IR[2], L: IR[4] }, cx - 1, 8);
  chainV(img, cx, 11, 17, IR);
  // the basket: straps bowing out from a bottom ring to the rim hoop, the fuel heaped in it and seen between the straps
  const hw = (y) => Math.round(2 + 4.2 * Math.sin(Math.min(1, (30 - y) / 11) * Math.PI / 2));
  for (let y = 19; y <= 29; y++) { const w = hw(y); for (let x = cx - w; x <= cx + w; x++) { const u = (x - cx + w) / (2 * w + 0.01), bar = Math.abs(u * 4 - Math.round(u * 4)) < 0.17;
      img.px(x, y, bar ? IR[u > 0.55 ? 4 : u > 0.3 ? 3 : 2] : (y < 25 ? ((x + y) % 4 < 2 ? RG[1] : BK[1]) : DP[0])); } }
  hl(img, cx - 6, 18, 13, IR[4]); hl(img, cx - 6, 19, 13, IR[1]); img.px(cx + 6, 18, IR[5]);
  for (const y of [24, 28]) { const w = hw(y); hl(img, cx - w, y, 2 * w + 1, IR[2]); img.px(cx + w, y, IR[4]); }
  rc(img, cx - 1, 30, 3, 2, IR[3]); img.px(cx + 1, 30, IR[4]); img.px(cx, 32, IR[2]);
  // the fuel over the rim: coils of tarred rope, lit on their upper right, two dull embers under where the flame stands
  for (const [x, y, w] of [[cx - 5, 16, 5], [cx, 15, 5], [cx - 2, 14, 4]]) { hl(img, x, y, w, BK[3]); hl(img, x, y + 1, w, RG[1]); img.px(x + w - 1, y, BK[4]); }
  hl(img, cx - 4, 17, 9, BK[1]); img.px(cx - 1, 16, CP[1]); img.px(cx + 2, 17, CP[1]);
  return { img: done(img), flames: [[cx, 14]] }; };

export const ITEMS = [
  D('ex_spear_collar_post', 'Iron-banded oak post from a stone pad to an oak head-tree: a slotted iron collar and foot ring hold a halberd, a spear, a glaive and a partisan upright', 'floor', 46, 130, spearPost),
  D('ex_bell_column', 'Built-up column of riveted iron plates with bolted flanges, a cast boss bearing the castle\'s bell in bronze, a cushion capital, on a stone plinth', 'floor', 32, 128, bellColumn),
  D('ex_shield_pier', 'Ashlar pier in 8 px courses with a chamfered plinth and a carved frieze of three heater shields keeping traces of red and gold', 'floor', 36, 128, shieldPier),
  D('ex_armour_peg_post', 'Adzed oak post in an iron shoe, crowned with an iron-banded peg block hung with a sallet, a pair of gauntlets and a mail coif', 'floor', 46, 124, pegPost),
  D('ex_forge_torch', 'Forged torch bracket: a scrolled back strap, a twisted arm and brace, a ring and stirrup holding a wrapped pitch torch (flame 82 over the floor)', 'wall', 24, 36, forgeTorch),
  D('ex_crane_cresset', 'Wall crane of pintle, jib, brace and scroll with an iron cresset of pitch-rope fuel on a chain from its hook (flame 75 over the floor)', 'wall', 46, 42, craneCresset),
];

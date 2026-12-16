// Mages' Rise extras B: trims (6: a door frame, a string course, a frieze, a finial, a corbel, a dado rail with skirting), roster in _extras_a.mjs. Every doorway frame leaves an opening 42 wide x 72 tall INSIDE the jambs after the
// outline (the outline eats a pixel at each reveal and at the head, so the cut is 44 x 73 before it); the cut runs to the foot of the picture.
import { D, H, cl, idx, lerp, cylTone, PL, ST, DP, IR, GD, BZ, GV, GL, IC, SR, RB, OC, CV, CB, hl, vl, rc, over, line, along, nail, cutGlyph, glyphRow, GLYPHS, RUNES, crystal, courses, PALE, DARK, block, drum, lathe, up1 } from './_extras_kit.mjs';

// ---- an ablaq doorway frame: long-and-short jambs (alternate pale long and violet-black short stones, so the outer edge is toothed), a
// joggled flat lintel of alternating voussoirs, a pale keystone standing proud with a glyph and two nails. Head at 82.
const ablaqDoor = (img) => { const W = 66, Hh = 84, cut = [11, 55], top = Hh - 73;
  // jambs: courses alternate a long pale stone (11 wide, 9 tall) and a short dark one (8 wide, 7 tall), set flush to the reveal
  for (const side of [-1, 1]) { let y = Hh; for (let k = 0; y > top; k++) { const pale = k % 2 === 0, h = pale ? 9 : 7, w = pale ? 11 : 8, y0 = Math.max(top, y - h), x0 = side < 0 ? cut[0] - w : cut[1];
    for (let j = y0; j < y; j++) for (let i = 0; i < w; i++) { const X = x0 + i, top1 = j === y0, east = side < 0 ? i === w - 1 : i === w - 1, west = i === 0; let t = pale ? 4 : 3; if (top1) t += pale ? 2 : 2; else if (east) t += 1; else if (west) t -= 1; if (j === y - 1) t -= 1; img.px(X, j, idx(pale ? PL : DP, t)); }
    if (pale && H(k, side, 3) > 0.5) { const cx = side < 0 ? x0 + 2 : x0 + w - 4; img.px(cx, y0 + 3, PL[2]); img.px(cx + 1, y0 + 3, PL[2]); img.px(cx, y0 + 4, PL[5]); }
    y = y0; } }
  // the lintel: a flat arch of seven voussoirs, alternate pale and dark, the joints radiating and joggled (each steps 2 px east halfway down)
  const L0 = 1, L1 = W - 1, ly = 1, n = 7, vw = (L1 - L0) / n, mid = ly + Math.floor((top - ly) / 2);
  for (let j = ly; j < top; j++) for (let x = L0; x < L1; x++) { const lean = (x - W / 2) / (W / 2) * (top - j) * 0.16, xv = x - L0 - lean - (j >= mid ? 2 : 0), v = cl(Math.floor(xv / vw), 0, n - 1), fr = xv - v * vw, pale = v % 2 === 0, R = pale ? PL : DP;
    let t = pale ? 4 : 3; if (j === ly) t += 2; else if (j === top - 1) t -= 1; else if (fr > vw - 1.2) t += 1;
    const jointV = fr < 1 && v > 0, xu = x - L0 - lean, ku = Math.floor(xu / vw), jointH = j === mid && ku >= 1 && xu - ku * vw < 2 && ku * vw + 2 > xu - 0;
    img.px(x, j, jointV || jointH ? (pale ? PL[2] : DP[1]) : idx(R, t)); }
  block(img, W / 2 - 5, 0, 10, top + 2, PL, 4); cutGlyph(img, W / 2 - 2, 2, GLYPHS[3], { glow: 2, R: PL, seed: 6 }); nail(img, W / 2 - 4, top - 2); nail(img, W / 2 + 2, top - 2);
  hl(img, cut[0], top, cut[1] - cut[0], 0); };

// ---- a runic string course: a lit fillet, a band of runes cut in the stone with a faint violet in them, a cavetto under in shadow
const stringCourse = (img) => { const W = 96;
  for (let x = 0; x < W; x++) { const j0 = x % 24 === 0; img.px(x, 0, PL[6]); img.px(x, 1, PL[5]); for (let j = 2; j < 7; j++) img.px(x, j, j0 ? PL[2] : x % 24 === 23 ? PL[5] : PL[4]); img.px(x, 7, PL[3]); img.px(x, 8, PL[2]); img.px(x, 9, DP[2]); }
  for (let k = 0; k < 19; k++) { const x = 2 + k * 5; if (x % 24 < 2 || x % 24 > 21) continue; cutGlyph(img, x, 2, RUNES[(k * 3 + 1) % RUNES.length], { glow: 2, R: PL, seed: k, hotP: 0.1 }); } };

// ---- an interlace frieze: two round carved strands weaving over and under on a sunk violet-black ground between fillets; each strand has a dark
// edge, its upper side lit; the crossings alternate which strand passes over; a ward-nail in every other loop. Period 16, so lengths abut.
const interlace = (img) => { const W = 96, c = 7, A = 3, P = 16;
  for (let x = 0; x < W; x++) { img.px(x, 0, PL[6]); img.px(x, 1, PL[4]); for (let j = 2; j < 12; j++) img.px(x, j, j === 2 ? DP[1] : DP[2]); img.px(x, 12, PL[3]); img.px(x, 13, PL[2]); }
  const fA = (x) => c + A * Math.sin(x / P * Math.PI * 2), fB = (x) => c - A * Math.sin(x / P * Math.PI * 2);
  const paint = (f, x0, x1, cap) => { for (let x = Math.max(0, Math.floor(x0) - 3); x <= Math.min(W - 1, Math.ceil(x1) + 3); x++) for (let y = 2; y < 12; y++) { let best = 9, sg = 0, at = 0;
    for (let s2 = x - 3; s2 <= x + 3; s2 += 0.2) { if (s2 < x0 || s2 > x1) continue; const dy = y + 0.5 - f(s2), d = Math.hypot(x + 0.5 - s2, dy); if (d < best) { best = d; sg = dy; at = s2; } }
    if (best < 1.75) img.px(x, y, sg < -0.75 ? PL[6] : sg < 0.25 ? PL[5] : sg < 0.95 ? PL[4] : PL[3]); else if (best < 2.6 && (!cap || (at > x0 + 0.4 && at < x1 - 0.4))) img.px(x, y, DP[0]); } };
  paint(fB, -8, W + 8, false); paint(fA, -8, W + 8, false); for (let k = 1; k * P / 2 <= W + 8; k += 2) { const xc = k * P / 2; paint(fB, xc - 4.5, xc + 4.5, true); }
  for (let k = 0; k * P < W; k++) { const x = Math.round(P / 4 + k * P) - 1; img.px(x, c - 1, GD[2]); img.px(x + 1, c - 1, GD[3]); img.px(x, c, GD[1]); img.px(x + 1, c, GD[2]); } };

// ---- a tower cap finial: the last course of the tower's drum (ablaq), a brass ward-ring, a cone of lozenge slates, a brass ball, a spike with two
// crossbars, a small crystal held at its tip
const towerFinial = (img) => { const cx = 11, F = 66;
  for (let j = 0; j < 8; j++) for (let x = cx - 10; x < cx + 10; x++) { const u = (x - cx + 10 + 0.5) / 20, pale = j < 5; img.px(x, F - 8 + j, idx(pale ? PL : DP, (pale ? 4 : 2) + cylTone(u) + (j === 0 ? 1 : 0))); }
  for (let x = cx - 11; x < cx + 11; x++) { const u = (x - cx + 11 + 0.5) / 22; img.px(x, F - 10, GD[u > 0.62 ? 3 : u < 0.2 ? 1 : 2]); img.px(x, F - 9, GD[u > 0.62 ? 2 : 1]); }
  for (let j = 0; j < 30; j++) { const hw = 11 - j * 0.34, y = F - 11 - j; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw), row = Math.floor(j / 3), lz = ((x + (row % 2) * 2) % 4 + 4) % 4; img.px(x, y, IR[cl((u > 0.62 ? 3 : u < 0.22 ? 1 : 2) + (j % 3 === 0 ? -1 : 0) + (lz === 0 && j % 3 !== 0 ? -1 : 0), 0, 5)]); } }
  for (let j = 0; j < 5; j++) for (let x = cx - 2; x <= cx + 2; x++) { const d = Math.hypot(x - cx, j - 2); if (d > 2.5) continue; img.px(x, F - 46 + j, GD[x > cx || j < 1 ? 3 : d > 1.8 ? 1 : 2]); }
  for (let y = F - 60; y < F - 46; y++) { img.px(cx, y, GD[2]); }
  for (let a = 0; a < 32; a++) { const t = a / 32 * Math.PI * 2, x = Math.round(cx + Math.cos(t) * 4.2), y = Math.round(F - 54 + Math.sin(t) * 4.2); img.px(x, y, Math.cos(t) * 0.6 - Math.sin(t) * 0.8 > 0.2 ? GD[3] : GD[1]); }
  crystal(img, cx, F - 60, 0, 6, 3, { tl: 3, phantom: false }); };

// ---- a glyph corbel: three courses stepping in under a lit top block, a glyph cut in the middle course, nails at its shoulders
const glyphCorbel = (img) => { const cx = 11; block(img, cx - 10, 0, 21, 6, PL, 4); block(img, cx - 8, 6, 17, 7, PL, 4); block(img, cx - 6, 13, 13, 6, DP, 2, { hi: 1 }); block(img, cx - 3, 19, 7, 4, PL, 4);
  for (const [x, y, w] of [[cx - 8, 6, 17], [cx - 6, 13, 13], [cx - 3, 19, 7]]) hl(img, x, y, w, DP[1]);
  cutGlyph(img, cx - 3, 7, ['...#...', '..#.#..', '.#...#.', '..#.#..', '...#...'], { glow: 2, R: PL, seed: 2, hotP: 0 });   // a ward-lozenge cut in it, no letter
  nail(img, cx - 9, 2); nail(img, cx + 8, 2); };

// ---- a dado rail with its skirting, for the ward-plaster walls (the plaster's own dado lands mid-wall where its tile repeats): a plain moulded
// rail 5 px tall at 36..40 (a lit fillet, a roll, a shadowed cavetto, a dark under-fillet) and a ward-stone plinth 8 px tall on the floor (a
// chamfered lit top, a sunk line, a dark foot), jointed every 48; nothing between them (the wall shows). 96 wide, so lengths abut.
const dado = (img) => { const W = 96, F = 41;
  for (let x = 0; x < W; x++) { const jt = x % 48 === 47;
    // the rail (rows F-40..F-36)
    img.px(x, F - 40, PL[5]); img.px(x, F - 39, PL[4]); img.px(x, F - 38, x % 48 === 0 ? PL[2] : PL[3]); img.px(x, F - 37, PL[2]); img.px(x, F - 36, PL[1]);
    // the plinth (rows F-8..F-1)
    for (let j = 1; j <= 8; j++) { const y = F - j; let c = j === 8 ? PL[5] : j === 7 ? PL[4] : j === 5 ? PL[1] : j === 1 ? PL[2] : PL[3]; if (jt && j < 7) c = PL[1]; else if (x % 48 === 0 && j < 7 && j !== 5) c = PL[4]; img.px(x, y, c); } } };

export const ITEMS = [
  D('ex_ablaq_door_frame', 'An ablaq doorway frame round a 42 x 72 opening (frame only): long-and-short jambs of pale and violet-black stones, a joggled flat lintel of alternating voussoirs, a proud keystone with a faint glyph and two ward-nails; head at 82', 'floor', 66, 84, ablaqDoor),
  D('ex_runic_string_course', 'A runic string course: a lit fillet, a band of runes cut in the stone with a faint violet in them, a cavetto under in shadow; block joints every 24', 'wall', 96, 10, stringCourse, { dim: [PL] }),
  D('ex_interlace_frieze', 'An interlace frieze: two carved strands weaving over and under on a sunk violet-black ground between fillets (period 16, lengths abut)', 'wall', 96, 14, interlace, { dim: [PL] }),
  D('ex_tower_finial', 'A tower cap finial: the last ablaq course of a tower drum, a brass ward-ring, a cone of lozenge slates, a brass ball and a spike threaded through an upright brass ward-ring, a small crystal held at its tip', 'floor', 24, 68, towerFinial),
  D('ex_glyph_corbel', 'A glyph corbel: three courses stepping in under a lit top block (the middle one violet-black), a ward-lozenge cut faint in the upper course (no letter), nails at its shoulders', 'wall', 23, 24, glyphCorbel),
  D('ex_dado_skirting', 'A dado rail with its skirting for the ward-plaster walls: a plain moulded rail 5 px tall at 36..40 (lit fillet, roll, shadowed cavetto) and a jointed ward-stone plinth 8 px tall on the floor, nothing between them (the wall shows); 96 wide, lengths abut', 'floor', 96, 41, dado, { olo: {} }),
];

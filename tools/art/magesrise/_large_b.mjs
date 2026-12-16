// Mages' Rise large B: the sealed ward-gate, the ward-cutter's bench, the summoning brazier, the staff rack and robe stand (roster in _large_a.mjs).
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, PL, ST, DP, IR, GD, BZ, GV, GL, IC, WD, BK, MS, MO, WT, RB, RG, BN, SR, OC, OK, OL,
  hl, vl, rc, over, line, lineO, along, sag, courses, PALE, DARK, ABLAQ, up1, dn1, drum, block, lathe, GLYPHS, RUNES, cutGlyph, glyphColumn, glyphRow,
  nail, constellation, crystal, CV, CB, cluster, rock, bell, chain, dukeChain, padlock, blueFire, embers, oak, beam, rod, strap, cloth, wardLamp, steps } from './_large_kit.mjs';

// ================================================================ 6 the sealed ward-gate
// Ablaq piers to an impost at 72, a round arch of alternating pale and violet-black voussoirs (a ring 11 deep) with a glyph keystone, a hood
// mould over it, spandrels coursed to a cornice, slate-capped pinnacles on the piers; guard-stones at the feet. The opening (56 x 100) is dark;
// the Duke's ochre chains cross it from staples in the jambs to one great padlock. Frame and chain: no leaf.
const wardGate = () => mk(132, 150, (img) => { const F = 148, cx = 66, ow = 56, oh = 100, sp = F - 72, r = ow / 2, ring = 11, pw = 18;
  const xL = cx - r - pw, xR = cx + r;                                   // the piers' west edges
  // piers
  for (const [x, seed] of [[xL, 3], [xR, 5]]) courses(img, x, sp, pw, 72, ABLAQ(7, 5), { seed, joints: true });
  // spandrels: coursed ablaq from the impost up to the cornice, outside the arch ring
  const top = sp - r - ring - 8; courses(img, xL, top, 2 * pw + ow, sp - top, ABLAQ(7, 5), { seed: 9, joints: true });
  // the opening: dark, the arch head round
  for (let y = sp - r - 1; y < F; y++) for (let x = cx - r; x < cx + r; x++) { const inArch = y >= sp || Math.hypot(x + 0.5 - cx, y + 0.5 - sp) <= r; if (!inArch) continue; const d = y < sp ? r - Math.hypot(x + 0.5 - cx, y + 0.5 - sp) : 99; img.px(x, y, d < 3 || x < cx - r + 2 ? DP[0] : y > F - 3 ? DP[1] : DP[1]); }
  for (let y = sp; y < F; y++) { img.px(cx + r - 1, y, DP[2]); }                                           // the east reveal catches a little
  // the arch ring: 13 voussoirs alternating pale and dark, radiating joints, the keystone bigger and pale
  const N = 13; for (let y = sp - r - ring - 1; y <= sp; y++) for (let x = cx - r - ring - 1; x <= cx + r + ring; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sp); if (d <= r || d > r + ring) continue; const a = Math.atan2(-(y + 0.5 - sp), x + 0.5 - cx); if (a < -0.02) continue;
    const f = (Math.PI - a) / Math.PI * N, k = Math.min(N - 1, Math.floor(f)), fr = f - k, key = k === (N >> 1), pale = key || k % 2 === 0, R = pale ? PL : DP, b = pale ? 4 : 2, rr = (d - r) / ring;
    let t = b + (rr > 0.82 ? (a < Math.PI / 2 ? 2 : 1) : rr < 0.18 ? -1 : 0) + (a < Math.PI * 0.35 ? 1 : 0); if (fr < 0.09 && !key) { img.px(x, y, pale ? PL[2] : DP[0]); continue; } if (key && (fr < 0.06 || fr > 0.94)) { img.px(x, y, PL[2]); continue; } img.px(x, y, idx(R, t)); }
  // the keystone stands proud of the ring: a block over the crown with a glyph glowing and two nails
  block(img, cx - 6, sp - r - ring - 4, 12, 16, PL, 4); cutGlyph(img, cx - 2, sp - r - ring - 1, GLYPHS[8], { glow: 3, R: PL, seed: 4, hotP: 0.25 }); nail(img, cx - 5, sp - r - ring - 2); nail(img, cx + 3, sp - r - ring - 2);
  // the hood mould round the arch, stopped on two small corbels
  for (let y = sp - r - ring - 4; y <= sp + 2; y++) for (let x = cx - r - ring - 4; x <= cx + r + ring + 3; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sp); if (d < r + ring + 1 || d > r + ring + 3 || y > sp) continue; if (Math.abs(x + 0.5 - cx) < 7 && y < sp - r - ring - 0) continue; const a = Math.atan2(-(y + 0.5 - sp), x + 0.5 - cx); img.px(x, y, d > r + ring + 2 ? PL[a < Math.PI / 2 ? 6 : 5] : PL[2]); }
  for (const x of [cx - r - ring - 5, cx + r + ring + 1]) block(img, x, sp + 1, 5, 4, PL, 4);
  // imposts: a moulded block at the springing projecting 2 px each side of the piers
  for (const x of [xL, xR]) { block(img, x - 2, sp - 5, pw + 4, 3, PL, 5); block(img, x - 1, sp - 2, pw + 2, 2, PL, 3); }
  // the cornice, glyph frieze under it, and slate-capped pinnacles over the piers
  block(img, xL - 3, top - 5, 2 * pw + ow + 6, 5, PL, 4); hl(img, xL - 2, top, 2 * pw + ow + 4, PL[1]);
  for (let k = 0; k < 9; k++) cutGlyph(img, xL + 6 + k * 11, top + 2, RUNES[(k * 5 + 2) % RUNES.length], { glow: 2, R: PL, seed: 30 + k });
  for (const px of [xL + pw / 2, xR + pw / 2]) { const pcx = Math.round(px); block(img, pcx - 6, top - 14, 12, 9, PL, 4); cutGlyph(img, pcx - 1, top - 12, RUNES[3], { glow: 2, R: PL, seed: pcx });
    for (let j = 0; j < 16; j++) { const hw = 7 - j * 0.42; for (let x = Math.round(pcx - hw); x < Math.round(pcx + hw); x++) { const u = (x - Math.round(pcx - hw) + 0.5) / (2 * hw), ry = j, lz = (x + (Math.floor(ry / 3) % 2) * 2) % 4; img.px(x, top - 15 - j, IR[cl((u > 0.6 ? 3 : u < 0.25 ? 1 : 2) + (ry % 3 === 2 ? -1 : 0) + (lz === 0 ? -1 : 0), 0, 5)]); } }
    for (let j = 0; j < 4; j++) img.px(pcx, top - 31 - j, GD[j === 3 ? 4 : 2]); img.px(pcx - 1, top - 32, GD[1]); img.px(pcx + 1, top - 32, GD[3]); }
  // guard-stones at the feet of the piers (outside the opening), pyramid-capped
  for (const gx of [xL - 9, xR + pw + 1]) { block(img, gx, F - 13, 8, 14, PL, 3); for (let j = 0; j < 4; j++) for (let i = j; i < 8 - j; i++) img.px(gx + i, F - 14 - j, PL[i >= 4 ? 5 : 3]); }
  // the Duke's chains: staples in both jambs at the impost and near the foot, crossed in an X to a great padlock
  const cy = F - 46, st = [[cx - r + 1, sp + 4], [cx + r - 2, sp + 4], [cx - r + 1, F - 12], [cx + r - 2, F - 12]];
  for (const [x, y] of st) { rc(img, x, y - 1, 2, 3, IR[3]); img.px(x + 1, y - 1, IR[5]); }
  for (const [x, y] of st) dukeChain(img, sag(x, y, cx + (x < cx ? -3 : 3), cy + 2, y < cy ? 3 : -2, 14), { p: 3.5 });
  dukeChain(img, sag(cx - r + 1, sp + 14, cx + r - 2, sp + 14, 8, 20), { p: 3.5 });
  padlock(img, cx - 5, cy - 3, 2);
  return []; });

// ================================================================ 7 the ward-cutter's bench
// An oak bench seen from the front (top at 36): a leg vice at the west end (the chop, its screw and tommy bar, the parallel guide and pin)
// gripping a raw crystal; a tray of glyph stamps standing face down, a mallet, wands in a holed block, dividers on a peg, a brass ward-rule; under it,
// a shelf with an uncut ward-stone blank and an open crate of crystal offcuts.
const mageBench = () => mk(160, 96, (img) => { const F = 94, T = F - 36, x0 = 18, x1 = 146;
  // legs, the low shelf and its stretcher
  for (const x of [x0 + 4, x1 - 10]) oak(img, x, T + 5, 6, F - T - 5, 2, { vert: true, seed: x, checks: 2 });
  oak(img, x0 + 4, F - 14, x1 - x0 - 8, 4, 3, { seed: 4, checks: 4 });
  // the back board standing up behind the top: a stamp rack, a peg with dividers, a brass rule hung on two pins
  oak(img, x0 + 2, T - 14, x1 - x0 - 4, 14, 2, { seed: 6, checks: 5, top: true });
  hl(img, x0 + 2, T - 14, x1 - x0 - 4, OK[4]);
  // dividers on a peg and a ward-rule on two pins
  rc(img, x0 + 104, T - 12, 2, 2, OK[4]); line(img, x0 + 105, T - 11, x0 + 101, T - 2, IR[4]); line(img, x0 + 105, T - 11, x0 + 109, T - 2, IR[3]); img.px(x0 + 105, T - 12, IR[5]);
  for (let i = 0; i < 22; i++) { img.px(x0 + 114 + i, T - 10, GD[i % 6 === 0 ? 1 : 3]); img.px(x0 + 114 + i, T - 9, GD[i % 3 === 0 ? 1 : 2]); } img.px(x0 + 116, T - 11, IR[4]); img.px(x0 + 132, T - 11, IR[4]);
  // the top: a thick oak slab, its front edge lit
  oak(img, x0, T, x1 - x0, 5, 3, { seed: 2, checks: 6 });
  // a shallow tray of glyph stamps on the top: seven turned oak stamps standing in it glyph-face DOWN (only their knobbed handles show over its
  // rim, no two neighbours alike in height), and one laid on its side in front of the tray showing its brass face
  { const tx = x0 + 53, tw = 33; for (let k = 0; k < 7; k++) { const sx = tx + 3 + k * 4, h = 3 + ((k * 5 + 2) % 3);
      for (let j = 0; j < h; j++) { img.px(sx, T - 4 - j, OK[2]); img.px(sx + 1, T - 4 - j, OK[3]); }
      const ky = T - 4 - h; hl(img, sx - 1, ky, 4, OK[3]); img.px(sx + 2, ky, OK[4]); hl(img, sx, ky - 1, 2, OK[4]); img.px(sx + 1, ky - 1, OK[5]); }
    oak(img, tx, T - 5, tw, 5, 3, { seed: 13 }); hl(img, tx, T - 5, tw, OK[4]); vl(img, tx, T - 5, 5, OK[2]); vl(img, tx + tw - 1, T - 5, 5, OK[4]);
    const lx = x0 + 88; hl(img, lx, T - 2, 6, OK[3]); hl(img, lx, T - 1, 6, OK[1]); rc(img, lx + 6, T - 3, 2, 3, GD[1]); img.px(lx + 7, T - 3, GD[2]); img.px(lx + 6, T - 1, GD[0]); rc(img, lx - 2, T - 3, 2, 3, OK[3]); img.px(lx - 2, T - 3, OK[4]); }
  // the leg vice at the west end: chop, screw, tommy bar, parallel guide with its pin; the crystal gripped between chop and bench
  oak(img, x0 - 6, T - 6, 7, F - T + 2, 3, { vert: true, seed: 11, checks: 3 }); hl(img, x0 - 6, T - 6, 7, OK[5]);
    // the screw's round hub on the chop face (a dark ring round it), and the tommy bar dropped through it, hanging straight at rest
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = i * i + j * j, lit = i - j; if (d <= 18) img.px(x0 - 3 + i, T + 11 + j, d > 11 ? (lit > 1 ? OK[3] : OK[1]) : d > 5 ? OK[lit > 2 ? 5 : lit < -2 ? 2 : 4] : OK[lit > 0 ? 3 : 2]); }
    for (let y = T + 4; y <= T + 21; y++) { img.px(x0 - 3, y, OK[y < T + 8 ? 4 : 3]); img.px(x0 - 2, y, OK[5]); img.px(x0 - 4, y, img.get(x0 - 4, y) ? OK[1] : 0); }
    rc(img, x0 - 4, T + 2, 3, 2, OK[4]); img.px(x0 - 2, T + 2, OK[5]); rc(img, x0 - 4, T + 22, 3, 2, OK[3]); img.px(x0 - 4, T + 23, OK[2]);
  oak(img, x0 - 4, F - 9, 12, 3, 3, { seed: 12 }); for (let i = 0; i < 4; i++) img.px(x0 + 1 + i * 2, F - 8, OK[0]); vl(img, x0 + 3, F - 11, 2, IR[4]);
  crystal(img, x0 - 2, T - 6, 0.12, 15, 6, { b: 2, tl: 6, seed: 5 }); crystal(img, x0 + 1, T - 6, 0.45, 8, 4, { b: 2, tl: 4, seed: 6, phantom: false });
  // on the top: a mallet lying, wands standing in a holed block, a ward-stone half-cut on a leather pad, offcuts
  rc(img, x0 + 14, T - 3, 14, 2, OK[3]); hl(img, x0 + 14, T - 3, 14, OK[4]); block(img, x0 + 27, T - 6, 8, 6, OK, 3);
  block(img, x0 + 38, T - 5, 12, 5, OK, 3); for (const [dx, h, R] of [[1, 20, CV], [4, 24, CB], [7, 18, BZ], [10, 22, CV]]) { const wx = x0 + 38 + dx; vl(img, wx, T - 5 - h, h, OK[2]); vl(img, wx + 1, T - 5 - h, h, OK[4]); if (R === BZ) { img.px(wx, T - 6 - h, BZ[3]); img.px(wx + 1, T - 6 - h, BZ[5]); img.px(wx, T - 7 - h, BZ[4]); } else crystal(img, wx + 1, T - 5 - h, 0, 5, 3, { R, b: 2, tl: 2, phantom: false, foot: false }); hl(img, wx, T - 5 - h + 3, 2, GD[2]); }
  rc(img, x0 + 96, T - 2, 22, 2, RG[2]); hl(img, x0 + 96, T - 2, 22, RG[3]);
  { const sx = x0 + 100; block(img, sx, T - 13, 14, 11, PL, 4); for (let j = 0; j < 4; j++) img.px(sx + 13, T - 13 + j, 0); cutGlyph(img, sx + 3, T - 11, GLYPHS[1], { glow: 2, R: PL, seed: 3 }); for (let j = 0; j < 6; j++) img.px(sx + 10, T - 10 + j, PL[2]); }
  for (const [ox, w] of [[x0 + 120, 3], [x0 + 124, 2]]) { rc(img, ox, T - 2, w, 2, PL[3]); img.px(ox + w - 1, T - 2, PL[5]); }
  // under the top: the blank (a rough ward-stone block) on the shelf, and an open crate of crystal offcuts
  { const bx = x0 + 14; for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) { const e = (i === 0 || i === 25) && H(j >> 1, i, 3) > 0.5; if (e) continue; let t = 3; if (j === 0) t = 5; else if (i > 21) t = 4; else if (i < 3) t = 2; if (j === 13) t = 2; if (H(i >> 1, j >> 1, 9) > 0.88) t -= 1; img.px(bx + i, F - 28 + j, idx(PL, t)); } for (const [i, j] of [[6, 4], [16, 8]]) { img.px(bx + i, F - 28 + j, PL[1]); img.px(bx + i + 1, F - 28 + j, PL[1]); img.px(bx + i, F - 27 + j, PL[5]); } }
  { const bx = x0 + 74; cluster(img, bx + 13, F - 24, [[-6, 8, 4, -0.4], [-1, 12, 5, 0.05, CB], [5, 9, 4, 0.4]], { seed: 3 }); oak(img, bx, F - 26, 28, 12, 2, { seed: 15, checks: 2 }); for (const x of [bx, bx + 26]) { vl(img, x, F - 26, 12, OK[1]); vl(img, x + 1, F - 26, 12, OK[4]); } hl(img, bx, F - 21, 28, OK[1]); hl(img, bx, F - 26, 28, OK[4]); }
  // the front apron: nails in a short constellation
  constellation(img, [[x0 + 60, T + 2], [x0 + 66, T + 1], [x0 + 72, T + 2]], { etch: OK[1] });
  return []; });

// ================================================================ 8 the summoning brazier
// A broad bronze fire-bowl (rim at 52) with ring handles on lugs and four horns, on a ward-stone pedestal with a brass glyph band, a
// turned bronze foot on three claws, a round step. In the bowl: coal and spent crystal under dim cold-blue tongues (the flames over 60).
const summoningBrazier = () => mk(76, 106, (img) => { const F = 104, cx = 37;
  steps(img, cx, F, [[46, 5]], { R: PL, b: 3 });
  // the foot: a turned bronze ring on three claws (two in sight at the limbs, one in front)
  lathe(img, cx, F - 13, F - 5, (y) => { const v = (y - (F - 13)) / 8; return 7 + v * 8; }, BZ, 3);
  for (const fx of [cx - 15, cx - 2, cx + 11]) { rc(img, fx, F - 7, 5, 2, BZ[3]); img.px(fx + 4, F - 7, BZ[5]); for (const i of [0, 2, 4]) img.px(fx + i, F - 5, BZ[2]); }
  // the pedestal: a ward-stone shaft, banded round, a brass glyph band at its waist
  drum(img, cx - 7, F - 44, 14, 31, PL, 4); for (let y = F - 40; y < F - 14; y += 6) hl(img, cx - 6, y, 12, PL[2]);
  for (let j = 0; j < 6; j++) for (let x = cx - 8; x < cx + 8; x++) { const u = (x - cx + 8 + 0.5) / 16; img.px(x, F - 32 + j, GD[cl((j === 0 ? 3 : j === 5 ? 1 : 2) + cylTone(u) * 0.5 | 0, 0, 4)]); }
  for (let k = 0; k < 3; k++) cutGlyph(img, cx - 6 + k * 4, F - 31, RUNES[k * 2 + 1].slice(0, 4), { c: GD[0], lip: false });
  drum(img, cx - 9, F - 47, 18, 3, PL, 4, { hi: 2 });
  // the bowl: broad, flaring, a cast rim; four horns rising from the rim; ring handles hanging from lugs at the limbs
  const yR = F - 52; for (let y = yR; y < yR + 10; y++) { const v = (y - yR) / 9, hw = 24 - Math.pow(v, 1.6) * 14; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); let t = 3 + cylTone(u); if (y === yR + 9) t -= 1; if (y === yR + 4) t -= 1; img.px(x, y, idx(BZ, t)); } }
  for (let x = cx - 25; x < cx + 25; x++) { const u = (x - cx + 25 + 0.5) / 50; img.px(x, yR - 1, BZ[u > 0.62 ? 6 : u < 0.15 ? 3 : 5]); img.px(x, yR, BZ[u > 0.62 ? 4 : 2]); }
  for (let k = 0; k < 8; k++) { const x = cx - 18 + k * 5; img.px(x, yR + 2, BZ[5]); img.px(x + 1, yR + 2, BZ[4]); img.px(x, yR + 3, BZ[2]); }
  for (const [hx, d] of [[cx - 22, -1], [cx - 8, 0], [cx + 7, 0], [cx + 21, 1]]) { for (let j = 0; j < 7; j++) { const X = hx + (j > 3 ? d : 0); img.px(X, yR - 2 - j, BZ[d > 0 || hx > cx ? 5 : 3]); img.px(X + 1, yR - 2 - j, BZ[d > 0 ? 3 : 2]); } img.px(hx + d, yR - 9, BZ[6]); }
  for (const [lx, s] of [[cx - 27, -1], [cx + 25, 1]]) { rc(img, lx, yR + 1, 3, 3, BZ[3]); img.px(lx + 2, yR + 1, BZ[5]); for (let a = 0; a < 16; a++) { const t = a / 16 * Math.PI * 2, x = Math.round(lx + 1 + Math.cos(t) * 3), y = Math.round(yR + 8 + Math.sin(t) * 3.5); img.px(x, y, Math.sin(t) < -0.3 || Math.cos(t) * s > 0.5 ? BZ[4] : BZ[2]); } }
  // the fuel in the bowl, heaped over the rim, and the cold fire on it
  embers(img, cx - 20, yR - 1, 40, 5, { seed: 4 });
  blueFire(img, cx, yR - 4, 17, 30, { seed: 2, tongues: 6 });                   // cold fire: no flame point (the engine's points are warm)
  });

// ================================================================ 9 the staff rack and robe stand
// An oak rack low at the hip: a holed foot trough and a top rail (at 40) on two posts, the staves standing in it and leaning a little in
// their notches, heads well over the rail, each different. Beside it a turned stand on a cross-foot with a shoulder yoke: a royal-blue
// robe hung with its back to us (a hood lying down the back, bell sleeves, a plain hem; no clasps and no gold, so it is no coat of his).
const staffRack = () => mk(132, 98, (img) => { const F = 96, RL = F - 40;
  // the staves first (the rail and trough are in front of them): foot in the trough, leaning to the notch
  const staves = [[14, 16, 70], [25, 24, 64], [36, 33, 74], [47, 45, 67], [57, 55, 62]];
  staves.forEach(([xb, xt, h], k) => { const top = F - 4 - h; const sx = (y) => xb + (xt - xb) * (F - 4 - y) / h;
    for (let y = top; y < F - 4; y++) { const x = Math.round(sx(y)); img.px(x, y, k === 4 ? BK[3] : OK[3]); img.px(x + 1, y, k === 4 ? BK[4] : OK[4]); if (k !== 4 && (y - top) % 11 === 5) img.px(x, y, OK[2]); }
    const x = Math.round(sx(top)); for (const y of [top + 9, F - 52]) { const X = Math.round(sx(y)); img.px(X, y, GD[2]); img.px(X + 1, y, GD[3]); img.px(X, y + 1, GD[1]); img.px(X + 1, y + 1, GD[2]); }
    if (k === 0) { crystal(img, x + 1, top, 0, 10, 5, { b: 2, tl: 4, seed: 7, phantom: false }); for (const dx of [-1, 3]) { img.px(x + dx, top - 3, GD[3]); img.px(x + dx, top - 2, GD[2]); img.px(x + dx, top - 1, GD[2]); } hl(img, x - 1, top, 4, GD[2]); }
    if (k === 1) { for (const [ry, rr] of [[top + 1, 3.6], [top + 6, 3.2]]) for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2, X = Math.round(x + 0.5 + Math.cos(t) * rr), Y = Math.round(ry + Math.sin(t) * rr); img.px(X, Y, Math.sin(t) < -0.2 || Math.cos(t) > 0.6 ? GD[3] : GD[1]); } img.px(x, top - 3, GD[3]); img.px(x + 1, top - 3, GD[4]); }
    if (k === 2) { line(img, x, top + 4, x - 4, top - 3, OK[3]); line(img, x + 1, top + 4, x + 5, top - 4, OK[4]); img.px(x - 4, top - 4, GD[3]); img.px(x + 5, top - 5, GD[3]); nail(img, x, top + 3); }
    if (k === 3) { line(img, x + 1, top, x + 5, top - 4, OK[4]); line(img, x + 5, top - 4, x + 8, top - 2, OK[4]); vl(img, x + 8, top - 1, 2, IR[3]); bell(img, x + 8, top + 3, 7, { band: false, b: 3 }); }
    if (k === 4) { for (const [dx, dy, c] of [[-1, 0, BK[2]], [0, -1, BK[3]], [1, -1, BK[4]], [2, 0, BK[4]], [-1, 1, BK[2]], [2, 1, BK[3]], [0, -2, BK[3]], [1, -2, BK[4]], [-2, 2, BK[2]], [3, 2, BK[3]], [-2, 3, BK[1]], [3, 3, BK[2]]]) img.px(x + dx, top + dy, c); } });
  // the rack: two posts, the top rail with its notches (the staves pass behind it), the foot trough
  for (const x of [6, 64]) oak(img, x, RL - 2, 5, F - RL + 2, 2, { vert: true, seed: x, checks: 2 });
  oak(img, 4, RL, 66, 4, 3, { seed: 5, checks: 3 }); for (const [, xt, h] of staves) { const X = Math.round(xt - (xt - xt) * 0); img.px(X - 1, RL, OK[1]); img.px(X + 2, RL, OK[1]); }
  oak(img, 3, F - 8, 68, 8, 2, { seed: 7, checks: 3 }); hl(img, 3, F - 8, 68, OK[5]); for (const [xb] of staves) { hl(img, xb - 1, F - 8, 4, OK[0]); }
  for (const x of [5, 65]) { img.px(x, RL + 1, IR[4]); img.px(x + 1, RL + 1, IR[2]); }
  // the robe stand: a cross-foot, a turned post, a shoulder yoke with knobbed ends, a brass ball over the neck
  const sx = 103; oak(img, sx - 14, F - 3, 30, 3, 3, { seed: 3 }); for (let y = F - 74; y < F - 3; y++) { img.px(sx, y, OK[3]); img.px(sx + 1, y, OK[4]); }
  oak(img, sx - 12, F - 72, 26, 3, 3, { seed: 9 }); rc(img, sx - 14, F - 73, 3, 4, OK[3]); img.px(sx - 12, F - 73, OK[5]); rc(img, sx + 14, F - 73, 3, 4, OK[4]); img.px(sx + 16, F - 73, OK[5]);
  for (let j = 0; j < 3; j++) for (let i = -1; i < 3; i++) img.px(sx + i, F - 77 + j, OK[i > 0 ? 4 : i < 0 ? 2 : 3]); img.px(sx + 1, F - 78, OK[5]);   // an oak knob
  // the robe, hung with its BACK to us: shoulders off the yoke, an A-line body falling in folds to a plain hem (above the foot); the hood
  // lies down the back from the neck to a point between the shoulder blades, its mouth a dark crescent at the neck
  const cxr = sx + 1, yT = (x) => F - 70 + Math.abs(x + 0.5 - cxr) * 0.22, hwAt = (y) => 12 + (y - (F - 70)) * 0.1;
  for (let y = F - 70; y <= F - 16; y++) { const hw = hwAt(y); for (let x = Math.round(cxr - hw); x < Math.round(cxr + hw); x++) { if (y < yT(x)) continue; const k = ((x - Math.round(cxr - hw)) % 6 + 6) % 6; let t = k === 4 ? 3 : k === 0 ? 1 : 2; if (x === Math.round(cxr + hw) - 1) t = 3; if (y > F - 18) t -= 1; img.px(x, y + (y > F - 18 && x % 5 === 2 ? 1 : 0), GL[cl(t, 0, 3)]); } }
  { const hy0 = F - 70, hl0 = 24, hwH = (j) => { const v = j / hl0; return 7.5 * (v < 0.2 ? 0.85 + v * 0.75 : Math.pow(Math.max(0, (1 - v) / 0.8), 0.8)); };
    // its shadow on the robe first (a dark rim round its west side and under its point), then the hood itself, lighter than the robe
    for (let j = 2; j <= hl0; j++) { const hw = hwH(j); const xl = Math.round(cxr - hw) - 1, xr = Math.round(cxr + hw); img.px(xl, hy0 + j, GL[0]); if (j > hl0 * 0.5) img.px(xr, hy0 + j, GL[1]); } img.px(cxr, hy0 + hl0, GL[0]); img.px(cxr - 1, hy0 + hl0, GL[0]);
    for (let j = 0; j < hl0; j++) { const hw = hwH(j); for (let x = Math.round(cxr - hw); x < Math.round(cxr + hw); x++) { const u = (x + 0.5 - (cxr - hw)) / (2 * hw);
      img.px(x, hy0 + j, u > 0.78 ? GL[3] : u < 0.2 ? GL[1] : (x - j) % 4 === 0 ? GL[3] : GL[2]); } }
    for (let x = cxr - 5; x <= cxr + 5; x++) { img.px(x, hy0, GL[0]); if (Math.abs(x - cxr) < 4) img.px(x, hy0 + 1, GL[0]); } hl(img, cxr - 6, hy0 - 1, 13, GL[2]); img.px(cxr + 6, hy0 - 1, GL[3]); }
  for (let j = 0; j < 3; j++) { img.px(cxr - 1, F - 72 + j, OK[3]); img.px(cxr, F - 72 + j, OK[4]); }
  // bell sleeves: narrow at the shoulder, flaring wide to the mouth, the mouth's inside dark
  for (const s of [-1, 1]) { const xs = s < 0 ? cxr - 13 : cxr + 12; for (let y = F - 68; y < F - 34; y++) { const g = (y - (F - 68)) / 34, w = Math.round(4 + Math.pow(g, 1.6) * 8); const xa = s < 0 ? xs - w + 2 : xs - 1;
      for (let x = xa; x < xa + w; x++) { const k = (x - xa) % 3; let t = k === 1 ? (s > 0 ? 3 : 2) : k === 0 ? 1 : 2; if (y >= F - 36) t = (s > 0 ? x > xa + 1 : x < xa + w - 2) ? 1 : 0; if (y === F - 37 && (s > 0 ? x === xa + w - 1 : x === xa)) t = 3; img.px(x, y, GL[t]); } } }
  return []; });

export const ITEMS = [
  lg('lg_ward_gate', 'The sealed ward-gate: ablaq piers to imposts at 72, a round arch of alternating pale and violet-black voussoirs with a proud glyph keystone and nails, a hood mould, coursed spandrels to a glyph-cut cornice, slate-capped pinnacles; guard-stones at its feet; the dark 56 x 100 opening crossed by the Duke\'s ochre chains from staples in the jambs to one great padlock (frame and chain, no leaf)', 'floor', wardGate),
  lg('lg_mage_bench', 'A ward-cutter\'s bench (top 36): a leg vice (chop, screw, tommy bar, parallel guide and pin) gripping a raw crystal, a shallow tray of turned glyph stamps standing glyph-face down (one laid on its side shows its brass face), dividers on a peg and a brass ward-rule, a mallet, wands with crystal and brass heads in a holed block, a half-cut ward-stone on a leather pad; under it an uncut blank and an open crate of crystal offcuts', 'floor', mageBench),
  lg('lg_summoning_brazier', 'A summoning brazier: a broad bronze fire-bowl (rim 52) with four horns and ring handles on lugs, on a ward-stone pedestal with a brass glyph band, a turned bronze foot on claws and a round step; coal and spent crystal heaped in it under dim cold-blue tongues (flames)', 'floor', summoningBrazier),
  lg('lg_staff_rack', 'A staff rack and robe stand: a low oak rack (holed foot trough, top rail at 40) with five staves 62..74 leaning in their notches, each headed differently (a crystal in brass claws, two loose brass rings, a fork, a small ward-bell on a crook, a knotted root); a turned stand with a shoulder yoke and a royal-blue robe hung with its back to us: a hood lying down the back from the neck, bell sleeves, a plain hem; no clasps, no gold (no figure)', 'floor', staffRack),
];

// The Gallery of Mirrors, LARGE builder: EXTRAS part b, the trims (roster in _extras_a.mjs).
import { ex, crackLine, blob, archMask, inset, mould, PROF, tarnish, glass, lacquer, bell, turned, box, rc, hl, vl, stamp, step, shade, H, idx, lerp, vnoise,
  SV, LQ, GL, CR, BL, ST, BK, I, MO, DP, FX, STL, Z, E } from './_extras_kit.mjs';

// ---------------------------------------------------------------- the doorway
// an architrave round an opening x0..x1 (exclusive) from y0 down to yb: prof[k] = [off, n] from the opening's edge outward (n +1 faces
// away from the opening, -1 faces it). The top corners are mitred on the diagonal and lugged (the head runs `lug` px past the jambs).
function architrave(img, x0, x1, y0, yb, prof, R, b, lug = 0, wear) { const t = prof.length;
  for (let Y = y0 - t; Y <= yb; Y++) for (let X = x0 - t - lug; X < x1 + t + lug; X++) { if (X >= x0 && X < x1 && Y >= y0) continue;
    const dl = x0 - 1 - X, dr = X - x1, dt = y0 - 1 - Y; let ring, side;
    if (Y >= y0) { if (dl >= 0 && dl < t) { ring = dl; side = 'L'; } else if (dr >= 0 && dr < t) { ring = dr; side = 'R'; } else continue; }
    else { if (dt >= t) continue; if (X >= x0 && X < x1) { ring = dt; side = 'T'; } else { const dx = dl >= 0 ? dl : dr; if (dx >= t + lug) continue; if (dx >= t) { ring = dt; side = 'T'; } else if (dt >= dx) { ring = dt; side = 'T'; } else { ring = dx; side = dl >= 0 ? 'L' : 'R'; } } }
    const [off, n] = prof[ring], face = n === 0 ? 0 : n > 0 ? { T: 2, L: -1, R: 1 }[side] : { T: -1, L: 1, R: -1 }[side];
    img.px(X, Y, idx(R, b + off + face + (wear ? wear(X, Y, ring) : 0))); } }
const doorFrame = (img) => {
  const W = 72, yb = 121, x0 = 15, x1 = x0 + 42, y0 = yb - 71;                       // the opening: 42 wide, 72 tall (y0..yb)
  // plinth blocks of lacquer at the jambs' feet, the architrave dying onto them
  for (const X of [x0 - 11, x1]) { lacquer(img, X, yb - 15, 11, 16, { b: 3, seed: X, craq: false, period: 20 }); hl(img, X, yb - 15, 11, SV[4]); }
  architrave(img, x0, x1, y0, yb - 16, [[-3, 0], [1, 1], [0, 0], [-1, -1], [1, 1], [2, 1], [0, 0], [-1, -1], [0, 1], [1, 1]], SV, 3, 3, tarnish(23, { rub: [[x0 - 1, yb - 40, 3], [x1, yb - 38, 3]] }));
  // the frieze over the head: a black lacquer band with a silver bead, a C-scroll keystone; the cornice over it, its corona lit
  const fy = y0 - 10 - 7; lacquer(img, x0 - 13, fy, x1 - x0 + 26, 7, { b: 2, seed: 4, craq: false, period: 30 }); hl(img, x0 - 13, fy + 6, x1 - x0 + 26, SV[2]);
  stamp(img, ['.abba.', 'acddca', 'aceeca', '.affa.'], { a: SV[3], b: SV[6], c: SV[5], d: LQ[1], e: SV[4], f: SV[2] }, (x0 + x1) / 2 - 3, fy + 1);
  for (let X = x0 - 15; X < x1 + 15; X++) { img.px(X, fy - 1, SV[3]); img.px(X, fy - 2, LQ[4]); img.px(X, fy - 3, LQ[3]); img.px(X, fy - 4, LQ[6]); img.px(X, fy - 5, SV[2]); img.px(X, fy - 6, SV[5]); }
  img.px(x1 + 14, fy - 4, LQ[7]); img.px(x1 + 14, fy - 6, SV[6]);
  // the overdoor: an arched mirror in a silver frame standing on the cornice, flanked by scrolls, the castle's bell in its cresting
  const mx = x0 + 2, my = 6, mw = x1 - x0 - 4, mh = fy - 7 - my, outer = archMask(mx, my, mw, mh, 8, 'round');
  mould(img, outer, [mx, my, mw, mh], PROF.slim, SV, 3, { wear: tarnish(24) });
  glass(img, inset(mx, my, mw, mh, 8, 7, 'round'), [mx, my, mw, mh], { win: [0.55, 0.2, 0.24, 0.6], pil: [0.2], floor: 0.86, cornice: 0.18, glints: [[0.3, 0.45, 0.4]], fox: 0.9, seed: 25 });
  for (const s of [-1, 1]) { const sx = s < 0 ? mx - 1 : mx + mw; for (let k = 0; k < 9; k++) { const X = sx + s * Math.round(Math.sin(k / 8 * Math.PI) * 5), Y = fy - 7 - k; img.px(X, Y, SV[s > 0 ? 5 : 4]); img.px(X + s, Y, SV[2]); }
    stamp(img, ['ab', 'cb'], { a: SV[4], b: SV[6], c: SV[2] }, sx + s * 2 - (s < 0 ? 1 : 0), fy - 17); }
  const cx = (x0 + x1) / 2; turned(img, cx, [[0, 1], [1, 2.5], [3, 3], [4, 2]], SV, 4); bell(img, cx, 2, SV, 4);
};

// ---------------------------------------------------------------- the cornice, the bead, the swag end, the coping end, the skirting
const mirrorCornice = (img) => {
  // top down: a lit fillet, an ogee, the corona, a bed mould; under it a frieze of small mirror panels between silver modillions, set at
  // the joiner's own spacing (panels of three widths); one panel cracked, one lost to its dark backing; a bead at the foot
  const W = 96; for (let X = 0; X < W; X++) { const ends = X === 0 || X === W - 1; for (const [Y, c] of [[0, SV[6]], [1, LQ[5]], [2, LQ[3]], [3, LQ[2]], [4, LQ[6]], [5, LQ[4]], [6, LQ[3]], [7, LQ[1]], [8, SV[2]]]) img.px(X, Y, ends ? step(c, X ? 1 : -1) : c); }
  let X = 1, k = 0; const widths = [11, 8, 13, 11, 9, 13, 8, 11];
  while (X < W - 4) { // a modillion: a little silver block lit on its right
    rc(img, X, 9, 3, 6, SV[4]); vl(img, X + 2, 9, 6, SV[6]); img.px(X, 14, SV[2]); X += 3; if (X >= W - 1) break;
    const w = Math.min(widths[k % widths.length], W - 1 - X); if (w < 3) break;
    const gx = Math.floor(H(k, 1, 6) * w), pil = k % 3 === 1 ? 1 + Math.floor(H(k, 2, 6) * (w - 3)) : -9;           // a glint in some, the far pilaster in others
    for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) { let c = k === 5 ? (j === 0 ? DP[0] : idx(BK, 1 + ((i + 2) % 5 === 0 ? -1 : 0))) : idx(GL, j === 0 ? 2 : j === 5 ? 2 : i >= pil && i < pil + 2 ? 2 : 3 + (k % 3 !== 1 && Math.abs(i - gx + j * 0.7) < 0.8 ? 2 : 0)); img.px(X + i, 9 + j, c); }
    if (k === 2) crackLine(img, [[X + 1, 9], [X + 5, 12], [X + w - 1, 13]], { seed: 9 });
    X += w; k++; }
  for (let X2 = 0; X2 < W; X2++) img.px(X2, 15, X2 % 4 === 1 ? SV[5] : SV[3]);
};
const beadMoulding = (img) => {
  // a silver bead-and-reel: oval beads (5 x 5) lit on their upper right, pairs of thin reels between; tarnished in patches, a length of its
  // leaf lost (bare dark bole), its right end broken off short
  const W = 92; let X = 1, k = 0;
  while (X < W - 6) { const lost = k === 8 || k === 9, tar = vnoise(X / 9, 0, 41) > 0.62 ? -1 : 0;
    const bead = ['.abc.', 'abccd', 'abcde', 'aabcd', '.aab.'];
    stamp(img, bead, lost ? { a: BL[0], b: BL[1], c: BL[1], d: BL[2], e: BL[2] } : { a: idx(SV, 2 + tar), b: idx(SV, 4 + tar), c: idx(SV, 5 + tar), d: idx(SV, 6 + tar), e: SV[7] }, X, 1);
    const v = H(k, 3, 2); if (!lost && v < 0.3) img.px(X + 1 + (k % 3), 4, BL[1]); else if (!lost && v > 0.8) { img.px(X + 3, 2, SV[7]); img.px(X + 4, 3, SV[5]); }  // a chip to the bole; a bead rubbed bright
    X += 5;
    for (const dx of [0, 2]) { img.px(X + dx, 2, lost ? BL[1] : idx(SV, 5 + tar)); img.px(X + dx, 3, lost ? BL[1] : idx(SV, 4 + tar)); img.px(X + dx, 4, lost ? BL[0] : idx(SV, 2 + tar)); }
    img.px(X + 1, 3, SV[1]); X += 3; k++; }
  for (let X2 = 0; X2 < X; X2++) { img.px(X2, 0, SV[3]); img.px(X2, 6, SV[1]); }
  img.px(X, 2, ST[3]); img.px(X, 3, ST[2]); img.px(X - 1, 5, 0);                                            // the broken end shows its core
};
const bevelDado = (img) => {
  // a dado of bevelled mirror plates, each cut to its own length, held at the joints by small silver clips: each plate's bevel lit on
  // its top and right edges, the room's floor a dark band low in its field; one plate cracked across; one plate gone, leaving the dabs of
  // mastic it was set on and a clip hanging by one screw
  const plates = [17, 13, 19, 12, 15, 16], gone = 3, cracked = 1; let X = 1, k = 0; const joints = [];
  for (const len of plates) { const x0 = X; joints.push(x0);
    if (k === gone) { for (const [cx, cy, r, sd] of [[x0 + 2.5, 3.5, 1.3, 1], [x0 + 8, 4, 1.4, 2], [x0 + 5.5, 8.5, 1.1, 3]]) { const m = blob(cx, cy, r * 1.3, r, sd, 0.5);
        for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (m(cx + i, cy + j)) img.px(Math.floor(cx + i), Math.floor(cy + j), j < -0.5 ? BK[3] : BK[2]); } }
    else for (let j = 0; j < 10; j++) for (let i = 0; i < len; i++) { const Y = 1 + j; let t;
      if (j === 0) t = 6; else if (i === len - 1) t = 5; else if (i === 0) t = 2; else if (j === 9) t = 1; else if (j === 1) t = 4;
      else { t = j >= 6 && j <= 7 ? 2 : 3; if (j === 5) t = 4; if (Math.abs(i - (4 + (k * 5) % (len - 6)) + j * 0.8) < 0.6 && j < 5 && k !== 4) t = 6; }
      img.px(x0 + i, Y, idx(GL, t)); }
    if (k === cracked) crackLine(img, [[x0 + 2, 1], [x0 + 6, 5], [x0 + 5, 8], [x0 + 9, 10]], { seed: 11 });
    X += len; k++; }
  joints.push(X);
  // the clips: a little silver cup-headed screw and its tongue over the joint, top and foot; the gone plate's right-hand clip hangs
  joints.slice(1).forEach((jx, n) => { for (const top of [true, false]) { if (n === gone - 1 && !top) continue;
      const y = top ? 0 : 9, hang = n === gone && top;
      if (hang) { stamp(img, ['ab', 'cb', '.c', '.c'], { a: SV[4], b: SV[6], c: SV[2] }, jx - 1, 2); img.px(jx - 1, 1, DP[0]); continue; }
      stamp(img, top ? ['.a.', 'bcd', '.e.'] : ['.e.', 'bcd', '.a.'], { a: SV[3], b: SV[2], c: SV[6], d: SV[5], e: SV[4] }, jx - 1, y); }
    if (n === gone - 1) img.px(jx, 10, DP[0]); });                                                   // the lower clip's screw hole
};
const copingEnd = (img) => {
  // the bridge coping's last length, broken off: the moulded stone (a lit weathering slope, a flat face, a throated drip), the break
  // jagged with its rubble core showing, an iron cramp sticking out of it bent, a rust run under the cramp
  const W = 46, brk = (Y) => 36 + Math.round(H(Y, 1, 5) * 4) + (Y > 7 ? 2 : 0);
  for (let Y = 0; Y < 12; Y++) for (let X = 0; X < W; X++) { if (X > brk(Y)) continue; let t = Y === 0 ? 6 : Y === 1 ? 5 : Y < 7 ? 3 + (vnoise(X / 6, Y / 3, 3) > 0.66 ? -1 : 0) : Y === 7 ? 4 : Y === 8 ? 1 : 2;
    if (X === 18) t = Y < 2 ? 4 : 1; if (X >= brk(Y) - 2) t = (H(X, Y, 7) > 0.5 ? 2 : 3) + (Y === 0 ? 1 : 0); img.px(X, Y, idx(ST, t)); }
  for (let X = 0; X < W; X++) if (img.a(X, 11)) img.px(X, 12, ST[1]);
  // the iron cramp: a flat bar from the bed joint, bent down at its end; rust run from it down the face
  for (let k = 0; k < 6; k++) img.px(brk(5) + 1 + k, 5, k < 4 ? I[3] : I[2]); img.px(brk(5) + 6, 6, I[2]); img.px(brk(5) + 6, 7, I[1]);
  for (let j = 6; j < 12; j++) if (img.a(brk(5), j)) img.px(brk(5), j, Z.rust[j < 9 ? 2 : 1]);
  for (const [X, Y] of [[8, 0], [9, 0], [27, 0]]) img.px(X, Y, E.verdigris[0]);
};
const skirting = (img) => {
  // a lacquer skirting: a silver bead along its top, a moulded top edge, the plain face; a plinth block at its left end where a door
  // architrave stood; boot scuffs low on it in pale clusters, a chip off its top edge, a split along the grain
  const W = 96, yb = 15;
  lacquer(img, 0, 0, 11, 16, { b: 3, seed: 3, craq: false, period: 18 }); hl(img, 0, 0, 11, SV[5]); hl(img, 1, 1, 9, SV[3]);
  lacquer(img, 11, 3, W - 11, 13, { b: 2, seed: 8, period: 44, band: 20 });
  for (let X = 11; X < W; X++) { img.px(X, 3, SV[X > W - 3 ? 6 : 4]); img.px(X, 4, SV[2]); img.px(X, 5, LQ[5]); img.px(X, 6, LQ[1]); }
  for (const [x0, w] of [[24, 5], [31, 3], [58, 6], [67, 3], [83, 4]]) for (let i = 0; i < w; i++) { img.px(x0 + i, yb - 3 + (i % 3 === 1 ? 1 : 0), LQ[5]); if (i > 0 && i < w - 1) img.px(x0 + i, yb - 2, LQ[4]); }
  img.px(46, 3, 0); img.px(47, 3, 0); img.px(46, 4, LQ[1]); img.px(47, 4, SV[1]); img.px(48, 3, SV[6]);
  for (let X = 72; X < 88; X++) img.px(X, 9 + (X > 80 ? 1 : 0), LQ[0]);
};

export const ITEMS = [
  ex('ex_door_frame', 'A silver-leaf doorway frame round a 42 x 72 opening (frame only): a lugged architrave of mitred mouldings dying onto lacquer plinth blocks, rubbed to the bole where hands go, a lacquer frieze with a scroll keystone, a cornice, and over it an arched mirror in a silver frame between scrolls with the castle\u2019s bell in its cresting', 'floor', 72, 122, doorFrame),
  ex('ex_mirror_cornice', 'A cornice length with a frieze of small mirror panels set between silver modillions at the joiner\u2019s uneven spacing: one panel cracked, one lost to its dark backing', 'wall', 96, 16, mirrorCornice),
  ex('ex_bead_moulding', 'A silver bead-and-reel moulding: oval beads lit on their upper right, reels between, tarnished in patches, a length rubbed to its bole, the end broken off to its core', 'wall', 92, 8, beadMoulding),
  ex('ex_bevel_dado', 'A dado of bevelled mirror plates, each cut to its own length and held at the joints by small silver clips: one plate cracked across, one gone, leaving the dabs of mastic it was set on and a clip hanging by one screw', 'wall', 94, 12, bevelDado),
  ex('ex_coping_end', 'The bridge coping\u2019s last length, broken off: a lit weathering slope, a flat face, a throated drip, the jagged break with its rubble core, the iron cramp sticking out bent, a rust run, lichen', 'wall', 46, 14, copingEnd),
  ex('ex_lacquer_skirting', 'A black lacquer skirting with a silver bead and moulded top on a plinth block at its end: boot scuffs low on it, a chip off the top edge, a split along the grain', 'floor', 96, 16, skirting),
];

// Thorn Conservatory ledges, part B: held, masonry, timber and rock (roster in _plats_a.mjs).
import { mk, rc, gl, idx, P, h3, per, legRole, band, walk, painted, bare, timber, rivet, strut, bracket,
  LF, GR, VG, BN, FB, IR, RU, FS, BK, RT, WD, EA, ST, RB, MI, BL, GM, WP, OL, flaky } from './_plats_kit.mjs';

export const ITEMS = [];

// a brick course row j (0..7) at tile position kx (the joint at kx 15): the bed joint on row 7, lit top row, dark foot
const brickT = (kx, j, b) => (j === 7 || kx === 15 ? null : b + (j === 0 ? 0.7 : j === 6 ? -0.6 : 0) + (kx === 14 ? 0.4 : kx === 0 ? -0.4 : 0));
// a brick corbel under a tile stepped back into the wall: courses of 4 rows (bricks laid on edge), each 2 px shorter at both ends
// than the one over it (ws, top first), the head joint down each course's middle staggered, the bottom course flat
function brickCorbel(img, x0, y, ws, b, soot = 0) {
  ws.forEach((w, k) => { const xs = x0 + 8 - w / 2;
    for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { const yy = y + k * 4 + j, head = i === Math.floor(w / 2) - 1 + (k % 2 ? 3 : 0) - (w < 8 ? 3 : 0);
      if (j === 3 && k < ws.length - 1) { P(img, xs + i, yy, EA, 1.2); continue; } if (head && j < 3 && w > 6) { P(img, xs + i, yy, EA, 1.2); continue; }
      let t = b - k * 0.25 + (j === 0 ? 0.8 : j === 3 ? -0.9 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.8 : 0) - soot * (h3(i >> 1, k, 300) < 0.4 ? 0.8 : 0.2);
      P(img, xs + i, yy, FS, t); } });
}

// 7. the flue top: a terracotta coping (the walking line, a half-round face), a course of brick under it blackened by the flue's soot
// (streaked), a cast-iron soot door in the end tile, and under the ends and middle the brickwork corbelled back into the wall, three
// courses on edge each 2 px shorter at both ends than the one over it (a lone tile's steps 1 px, its foot flat and 10 wide)
ITEMS.push(mk('cvp_flue_top', 'Brick flue top: terracotta coping, a sooty course, the brick corbelled back into the wall', 27, OL, (img, n, W, T) => {
  walk(img, W, FS, 5, FS, 4);
  band(img, W, 3, [[FS, 3.8], [FS, 3.2], [FS, 2.4], [FS, 1.4]], { joint: true });
  for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) { const y = 7 + j, kx = (per(x) + 8) % 16, t = brickT(kx, j, 2.6);
    if (t === null) { P(img, x, y, EA, 0.8); continue; }
    const soot = 1.1 + (h3(kx >> 1, y >> 1, 17) < 0.35 ? 0.6 : 0) + (h3(kx >> 2, 0, 18) < 0.3 ? 0.4 : 0);
    P(img, x, y, FS, t - soot); }
  T((x0, role) => { if (role === 'w' || role === 's') { const dx = x0 + 4;                                        // the soot door
      rc(img, dx, 7, 8, 7, (i, j) => idx(IR, i === 0 || j === 6 ? 1 : i === 7 || j === 0 ? 3 : 2));
      rc(img, dx + 2, 9, 4, 3, (i, j) => idx(IR, i === 3 || j === 0 ? 2.6 : 1.4)); rivet(img, dx + 5, 9, IR, 2.6); }
    if (legRole(role)) brickCorbel(img, x0, 15, role === 's' ? [14, 12, 10] : [14, 10, 6], 2.4, 0.6); });
}));

// 8. a raised bed's kerb: a terracotta rope-top (its strands twisting every 4 px), a frieze of terracotta blocks each with a sunk
// lozenge and a bud in it (the recess's lower west faces lit), a bed mould, salt bloom in clusters, and under the ends and middle a
// terracotta console: an abacus, a body that narrows in a cyma with a leaf down its face, a roll at its foot, flat below
const tcConsole = (img, x0, y) => { const C = [12, 10, 10, 9, 8, 7, 7, 6, 6, 6, 8, 8, 8];
  C.forEach((w, j) => { const xs = x0 + 8 - w / 2 - (w % 2 ? 0.5 : 0);
    for (let i = 0; i < w; i++) { const X = Math.round(xs + i), u = i / (w - 1); let t = 3 + (u > 0.8 ? 0.8 : u < 0.2 ? -0.9 : 0);
      if (j === 0) t = 4.4; else if (j === 1) t = 2; else if (j === 10) t = 4; else if (j === 12) t = 1.6; else if (j === 9) t = 1.8;
      const leaf = j >= 2 && j <= 8 && Math.abs(X + 0.5 - (x0 + 8)) < 2.2 - (j - 2) * 0.22; if (leaf) t = X >= x0 + 8 ? 4 : 2.4;              // the leaf, its east half lit
      P(img, X, y + j, FS, t); } }); };
ITEMS.push(mk('cvp_kerb_coping', 'Terracotta rope-top kerb over a lozenge frieze, on terracotta consoles', 29, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, FS, 5); for (let j = 1; j <= 4; j++) { const q = (per(x) + j) % 4; P(img, x, j, FS, [4.6, 4, 3, 1.8][q] - (j - 1) * 0.35); } img.px(x, 5, OL); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { const k = per(x), y = 6 + j;
    let t = 3 + (j === 0 ? 0.7 : j === 7 ? -0.9 : 0) + (k === 14 ? 0.4 : 0);
    if (k === 15) { P(img, x, y, EA, 1.4); continue; }
    if (k >= 2 && k <= 12 && j >= 1 && j <= 6) { t = 1.9; if (j === 1 || k === 12) t = 1.2; else if (j === 6 || k === 2) t = 3.6;      // the sunk panel
      const dx = Math.abs(k - 7), dy = Math.abs(j - 3.5); if ((dx <= 2 && dy < 1) || (dx < 1 && dy <= 2)) t = dx === 0 && dy < 1 ? 4.2 : (k > 7 || j < 3.5) ? 3.8 : 3; }
    P(img, x, y, FS, t); }
  band(img, W, 14, [[FS, 3.4], [FS, 1.8]]);
  T((x0, role, t) => { for (let s = 0; s < 3; s++) { const sx = x0 + 2 + Math.floor(h3(t, s, 81) * 10), sy = 10 + Math.floor(h3(s, t, 82) * 4); const gy = sy < 12 ? 13 : sy; P(img, sx, gy, GM, 1); P(img, sx + 1, gy, GM, 0.6); }
    if (legRole(role)) tcConsole(img, x0, 16); });
}));

// 9. a slate propagating shelf: a thick slab (the walking line cool and pale), its sawn edge laminated, chipped here and there, a
// joint where two slabs meet; a black T-iron bearer under it, and pierced cast quadrants under the ends and the middle
ITEMS.push(mk('cvp_slate_shelf', 'Slate propagating shelf on an iron bearer and cast quadrants', 22, OL, (img, n, W, T) => {
  walk(img, W, ST, 5, ST, 4);
  band(img, W, 3, [[ST, 3.2], [ST, 2.4], [ST, 2.8], [ST, 2], [ST, 2.4], [ST, 1.4]], { joint: true, fn: (x, j) => (h3(per(x) >> 2, j, 91) < 0.3 ? -0.5 : 0) });
  T((x0, role, t) => { const cx = x0 + 3 + Math.floor(h3(t, 1, 92) * 8); gl(img, cx, 3, 'aab|ab.', { a: idx(ST, 1.2), b: idx(ST, 3.6) }); if (t % 2) { P(img, x0 + 11, 6, MI, 1); P(img, x0 + 12, 6, MI, 2); P(img, x0 + 12, 7, MI, 1); } });
  band(img, W, 9, [[IR, 3], [IR, 2], [IR, 1]]);
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 12, 10, role, bare(1.8), 'quad'); });
}));

// a timber knee brace under a tile from row y, h rows (the staging's own): a 4 px post against the wall at the outer end (the middle and
// a lone tile's central), its two coach bolts, and a 3 px brace sawn plumb at both ends from the post up to under the bearer's far end;
// a lone tile's post braced both ways and stood on a flat cleat. All inside x0+1..x0+14
function kneeT(img, x0, y, h, role) {
  const B = y + h - 1, post = role === 'w' ? x0 + 2 : role === 'e' ? x0 + 10 : x0 + 6;
  for (let yy = y; yy <= B; yy++) for (let i = 0; i < 4; i++) P(img, post + i, yy, WD, yy === B ? 1 : [1.2, 2, 2.4, 3.2][i]);
  rivet(img, post + 1, y + 2, IR, 1.6); rivet(img, post + 1, B - 4, IR, 1.6);
  const brace = (xa, ya, xb, yb) => { const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya)); for (let s = 0; s <= n; s++) { const x = Math.round(xa + ((xb - xa) * s) / n), yy = Math.round(ya + ((yb - ya) * s) / n);
      P(img, x, yy, WD, 3.2); P(img, x, yy + 1, WD, 2.2); P(img, x, yy + 2, WD, 1.2); } };
  if (role === 'w') brace(x0 + 6, B - 4, x0 + 14, y); else if (role === 'e') brace(x0 + 9, B - 4, x0 + 1, y);
  else { brace(x0 + 10, B - 5, x0 + 14, y + 1); brace(x0 + 5, B - 5, x0 + 1, y + 1); }
  if (role === 's') for (let x = x0 + 3; x <= x0 + 12; x++) { P(img, x, B - 1, WD, 2.6); P(img, x, B, WD, 1); }
}

// 10. slatted staging: a weathered front rail (the walking line), old white paint left in flakes on it and a slime of algae along
// its foot, two nail heads to a bay; the slat ends in a row below, the bearer, and timber knee braces on wall posts under the ends and
// middle
ITEMS.push(mk('cvp_staging_top', 'Slatted timber staging on timber knee braces and wall posts', 28, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) { const k = per(x), y = 3 + j, st = flaky(k, y, 71, 0.3, false);
    if (st === 1 && j < 4) P(img, x, y, WP, j === 0 ? 1 : 0); else P(img, x, y, WD, [2.8, 2.4, 2.2, 2, 1.4][j] + (j === 2 && h3(k >> 2, 0, 73) < 0.5 ? -0.6 : 0)); }
  for (let x = 0; x < W; x++) if (per(x) === 3 || per(x) === 12) { P(img, x, 5, IR, 3.4); P(img, x, 6, RU, 0.6); }
  T((x0, role, t) => { for (let i = 0; i < 6; i++) { const x = x0 + 2 + ((t * 3) % 5) + i; P(img, x, 7, GR, i % 3 === 1 ? 2 : 1.4); if (i > 0 && i < 4) P(img, x, 6, GR, 1.4); } });
  band(img, W, 8, [[WD, 2.6], [WD, 2], [WD, 1.4]], { ends: false, fn: (x) => (per(x) % 4 === 3 ? -9 : 0) });
  band(img, W, 11, [[WD, 2.2], [WD, 1.8], [WD, 1.6], [WD, 1]], { joint: true });
  T((x0, role) => { if (legRole(role)) kneeT(img, x0, 15, 13, role); });
}));

// 11. the potting bench: a zinc sheet folded over the front of a thick scrubbed top (the walking line), the top's edge with its grain
// and a knot, a drawer in every bay (its front lit along its top and east edge, a dark gap round it, an iron ring pull), and black iron
// gallows brackets bolted to the wall under the ends and the middle
ITEMS.push(mk('cvp_potting_bench', 'Potting bench: zinc-nosed top, a drawer in every bay, on black iron gallows brackets', 35, OL, (img, n, W, T) => {
  walk(img, W, IR, 4, IR, 3);
  band(img, W, 3, [[IR, 2.6], [IR, 2]], { fn: (x, j) => (j === 0 && per(x) % 8 === 4 ? 1.4 : 0) });
  for (let x = 0; x < W; x++) img.px(x, 5, OL);
  band(img, W, 6, [[WD, 2.8], [WD, 2.4], [WD, 2.2], [WD, 2.2], [WD, 2], [WD, 1.8], [WD, 1.2]], { fn: (x, j) => ((j === 2 || j === 4) && h3(per(x) >> 2, j, 111) < 0.45 ? -0.6 : 0) });
  T((x0, role, t) => { const kx = x0 + 3 + (t * 5) % 7; gl(img, kx, 8, '.aa.|abba|.aa.', { a: idx(WD, 1.2), b: idx(WD, 0.4) }); });
  for (let x = 0; x < W; x++) img.px(x, 13, OL);
  for (let x = 0; x < W; x++) for (let y = 14; y < 22; y++) { const k = per(x), j = y - 14;
    let t = 1.6; if (k >= 2 && k <= 13) { t = k === 2 || j === 0 ? 0.5 : k === 13 ? 2.8 : j === 1 ? 2.8 : j === 7 ? 1.4 : 2.2; if (j === 0 && k > 2) t = 0.5; } P(img, x, y, WD, t); }
  T((x0) => gl(img, x0 + 7, 16, '.a.|b.c|.d.', { a: idx(IR, 3), b: idx(IR, 1.4), c: idx(IR, 3), d: idx(IR, 1.4) }));
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 22, 13, role, bare(1.6), 'brace'); });
}));

// 12. a pulhamite rock shelf: one slab of the artificial rock cut flat on top (the walking line), its face in wavy strata (lit on their
// lips, undercut below), tooling strokes, moss on the ledges of the strata, a hart's-tongue fern breaking out of a crevice in each bay
// (straps up and out); its underside one rough line, thickest along the middle, thinning to the run's free ends where it goes into the
// wall (a lone slab's foot flat, its corners rounded)
ITEMS.push(mk('cvp_fernery_shelf', "Pulhamite rock slab with hart's-tongue ferns, thinning into the wall at its ends", 30, OL, (img, n, W, T) => {
  walk(img, W, RB, 3, RB, 2);
  const base = (k) => 17 + Math.round(1.5 * Math.sin((2 * Math.PI * k) / 16 + 0.6) + 0.8 * Math.sin((4 * Math.PI * k) / 16 + 2)) + (h3(k >> 2, 7, 124) < 0.3 ? 1 : 0);
  const yb = new Int16Array(W);
  T((x0, role) => { for (let k = 0; k < 16; k++) { const b = base(k), f = role === 'w' ? k / 15 : role === 'e' ? (15 - k) / 15 : 1;
      let d = role === 'w' || role === 'e' ? Math.round(7 + (b - 7) * Math.pow(f, 0.55)) : role === 'c' ? b + 1 : b;
      if (role === 's') { const m = Math.min(k, 15 - k); d = b - (m < 3 ? [4, 2, 1][m] : 0); }
      yb[x0 + k] = d; } });
  for (let x = 0; x < W; x++) { const k = per(x);
    for (let y = 3; y <= yb[x]; y++) { const wv = y - 3 + (k >= 4 && k <= 10 ? 1 : 0) + (y > 15 && k > 7 ? 2 : 0), L = Math.floor(wv / 4), r = ((wv % 4) + 4) % 4;
      let t = [1.2, 0.8, 1.4, 0.7][((L % 4) + 4) % 4] + (r === 0 ? 0.6 : r === 3 ? -0.6 : 0);
      if (y === yb[x]) t = 0.4; else if (y === yb[x] - 1) t -= 0.4; if (x === W - 1) t += 0.5; else if (x === 0) t -= 0.6;
      if (r === 0 && y > 4 && y < yb[x] - 1 && h3(k >> 1, L, 122) < 0.35) { P(img, x, y, GR, 1.6 + (h3(k, L, 123) < 0.5 ? 0.6 : 0)); continue; }
      P(img, x, y, RB, t); } }
  for (let x = 0; x < W; x++) { const k = per(x); if (h3(k >> 1, 3, 121) < 0.3 && k < 14) { const y = 7 + ((k * 5) % 7); if (y < yb[x] - 2) { P(img, x, y, RB, 0.2); P(img, x + 1, y, RB, 0.2); P(img, x + 1, y + 1, RB, 2); } } }   // chisel strokes
  T((x0, role, t) => { const cx = x0 + 6 + (t % 3), cy = 12;                                                 // the crevice and its fern
    for (let i = -2; i <= 2; i++) P(img, cx + i, cy + 1, RB, 0);
    [[-1, 5, 6], [-0.4, 7, 7], [0.5, 7, 7], [1.2, 5, 6]].forEach(([dx, L]) => { for (let j = 0; j < L; j++) {                  // strap fronds, rounded tips
      const v = j / L, x = Math.round(cx + dx * (1 + j * 0.8)), y = cy - Math.round(j * (1 - Math.abs(dx) * 0.25)); P(img, x, y, GR, 2 + (dx > 0 ? 0.6 : 0)); P(img, x + 1, y, GR, j > L - 2 ? 2.4 : 3);
      if (j === L - 1) P(img, x + (dx > 0 ? 1 : 0), y - 1, GR, 2.6); if (v > 0.3 && v < 0.8) P(img, x - (dx < 0 ? 1 : 0), y, GR, 1.6); } }); });
}));

// 13. the briar beam: an old timber beam, its face clean (the walking line, the grain split along it), a black-red briar cane run along
// UNDER it in a slow wave from the west (bark-dark body, rot-red only in broken crests on its upper right, hooked thorns hooking back
// toward its base on its lower side), small dark leaves, a hip at the middle. The beam is borne at its ends and middle by oak posts
// against the wall, each on a squared stone padstone bedded in the wall, with a knee brace pegged from the post up to the beam's soffit;
// the cane wound through them (behind the posts, in front of the braces)
const kneeBrace = (img, x0, y, role, postX) => { const mid = role === 'c' || role === 's', w = mid ? 4 : 3, px = role === 'w' ? x0 + 3 : role === 'e' ? x0 + 10 : x0 + 6, foot = y + 9;
  const ok = (x) => x >= x0 + 1 && x <= x0 + 14;
  for (let j = y; j < foot; j++) for (let i = 0; i < w; i++) { postX.add(px + i); P(img, px + i, j, WD, j === y ? 0.8 : i === w - 1 ? 2.4 : i === 0 ? 0.8 : 1.6); }
  // the braces: from low on the post up and out to the soffit, lit along their upper edge
  for (const d of role === 'w' ? [1] : role === 'e' ? [-1] : [1, -1]) { const sx = d > 0 ? px + w : px - 1, len = mid ? 5 : 7;
    for (let k = 0; k < len + 2; k++) { const x = sx + d * k; if (!ok(x)) continue; if (k >= len) { P(img, x, y, WD, 1.4); continue; }
      const yy = y + 6 - Math.round((k * 6) / len); P(img, x, yy, WD, 2.2); P(img, x, yy + 1, WD, 1.2); if (k < len - 1) P(img, x, yy + 2, WD, 0.6); } }
  // the pegs at the joints, and the padstone under the post (a squared block of cool stone bedded in the wall, lit top)
  gl(img, px + 1, y + 1, 'a|b', { a: idx(WD, 3), b: idx(WD, 0.6) }); gl(img, px + 1, y + 5, 'a|b', { a: idx(WD, 3), b: idx(WD, 0.6) });
  for (let j = 0; j < 3; j++) { const pw = w + 4, xs = px + Math.floor(w / 2) - Math.floor(pw / 2);
    for (let i = 0; i < pw; i++) if (ok(xs + i)) P(img, xs + i, foot + j, ST, j === 0 ? 3.6 : j === 2 ? 1.4 : i === pw - 1 ? 3 : i === 0 ? 1.8 : 2.4); } };
ITEMS.push(mk('cvp_briar_beam', 'Timber beam on oak posts and knee braces over padstones, a briar cane wound through', 26, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  band(img, W, 3, [[WD, 2.8], [WD, 2.4], [WD, 2.2], [WD, 2], [WD, 2], [WD, 1.8], [WD, 1.8], [WD, 1.4], [WD, 0.8]], { joint: true, fn: (x, j) => { const k = per(x); return (j === 4 && k >= 2 && k <= 9) || (j === 6 && (k >= 11 || k <= 2)) ? -1 : 0; } });
  for (let x = 0; x < W; x++) img.px(x, 12, OL);
  const postX = new Set(); T((x0, role) => { if (legRole(role)) kneeBrace(img, x0, 13, role, postX); });
  const c = (x) => 15 + Math.round(1.4 * Math.sin((2 * Math.PI * per(x)) / 16 + 1.2));
  for (let x = 0; x < W; x++) { const k = per(x), y = c(x), crest = (k >= 2 && k <= 3) || (k >= 10 && k <= 12); if (postX.has(x)) continue;   // behind the posts
    P(img, x, y - 1, crest ? RT : BK, crest ? (k === 3 || k === 11 ? 1 : 2) : 2); P(img, x, y, crest ? RT : BK, crest ? 0 : 1.6); P(img, x, y + 1, BK, 1); }
  for (let x = 0; x < W; x++) { const k = per(x); if (k === 5 || k === 13) { const y = c(x); P(img, x, y + 2, BK, 1); P(img, x - 1, y + 3, RT, 2); }   // thorns hooked back
    if (k === 8) { const y = c(x); P(img, x + 1, y - 2, RT, 1); P(img, x, y - 2, RT, 2); } }
  for (let x = 0; x < W; x++) if (per(x) === 1) gl(img, x, c(x) + 1, 'ab.|.ba', { a: idx(LF, 2), b: idx(LF, 3) });                    // a leaf off the cane
  T((x0, role) => { if (role === 'c' || role === 's') gl(img, x0 + 9, c(x0 + 9) - 1, '.d.|abc|.e.', { a: idx(RT, 1), b: idx(RT, 2), c: idx(BL, 2), d: idx(LF, 2), e: idx(RT, 0) }); });
}));

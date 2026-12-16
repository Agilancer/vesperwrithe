// Thorn Conservatory ledges, part B: held, masonry, timber and rock (roster in _plats_a.mjs).
import { mk, rc, gl, idx, P, h3, per, legRole, band, walk, painted, bare, timber, rivet, strut, bracket,
  LF, GR, VG, BN, FB, IR, RU, FS, BK, RT, WD, EA, ST, RB, MI, BL, GM, OL, flaky } from './_plats_kit.mjs';

export const ITEMS = [];

// a brick course row j (0..7) at tile position kx (the joint at kx 15): the bed joint on row 7, lit top row, dark foot
const brickT = (kx, j, b) => (j === 7 || kx === 15 ? null : b + (j === 0 ? 0.7 : j === 6 ? -0.6 : 0) + (kx === 14 ? 0.4 : kx === 0 ? -0.4 : 0));
// a two-course brick corbel under a tile, each course 8 rows (the castle's course), the joint down each course's middle
function brickCorbel(img, x0, y, ws, b, soot = 0) {
  ws.forEach((w, k) => { const xs = x0 + 8 - w / 2;
    for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { const last = k === ws.length - 1 && j === 7; if (last && (i === 0 || i === w - 1)) continue;
      const mid = i === w / 2 - 1; if (j === 7 && !last) { P(img, xs + i, y + k * 8 + j, EA, 1.2); continue; } if (mid && !last) { P(img, xs + i, y + k * 8 + j, EA, 1.2); continue; }
      let t = b - k * 0.2 + (j === 0 ? 0.8 : j >= 6 ? -0.7 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.8 : 0) - soot * (h3(i >> 1, j >> 1, 300 + k) < 0.4 ? 0.8 : 0.2);
      P(img, xs + i, y + k * 8 + j, FS, t); } });
}

// 7. the flue top: a terracotta coping (the walking line, a half-round face), two courses of brick under it blackened by the flue's
// soot (thicker near the top, streaked), a cast-iron soot door in the end tile, and stepped brick corbels under the ends and middle
ITEMS.push(mk('cvp_flue_top', 'Brick flue top: terracotta coping, sooty courses, brick corbels', 40, OL, (img, n, W, T) => {
  walk(img, W, FS, 5, FS, 4);
  band(img, W, 3, [[FS, 3.8], [FS, 3.2], [FS, 2.4], [FS, 1.4]], { joint: true });
  for (let c = 0; c < 2; c++) for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) { const y = 7 + c * 8 + j, kx = (per(x) + (c ? 0 : 8)) % 16, t = brickT(kx, j, 2.6);
    if (t === null) { P(img, x, y, EA, c ? 1.2 : 0.8); continue; }
    const soot = (c ? 0.5 : 1.1) + (h3(kx >> 1, (y >> 1) + c * 9, 17) < 0.35 ? 0.6 : 0) + (h3(kx >> 2, c, 18) < 0.3 ? 0.4 : 0);
    P(img, x, y, FS, t - soot); }
  T((x0, role) => { if (role === 'w' || role === 's') { const dx = x0 + 4;                                        // the soot door
      rc(img, dx, 8, 8, 8, (i, j) => idx(IR, i === 0 || j === 7 ? 1 : i === 7 || j === 0 ? 3 : 2));
      rc(img, dx + 2, 10, 4, 4, (i, j) => idx(IR, i === 3 || j === 0 ? 2.6 : 1.4)); rivet(img, dx + 5, 11, IR, 2.6); for (let j = 1; j < 5; j++) P(img, dx + 3, 15 + j, IR, j < 3 ? 1 : 0.4); }
    if (legRole(role)) brickCorbel(img, x0, 23, role === 's' ? [14, 12] : role === 'c' ? [10, 6] : [12, 8], 2.4, 0.6); });
}));

// 8. a raised bed's kerb: a terracotta rope-top (its strands twisting every 4 px), a frieze of terracotta blocks each with a sunk
// lozenge and a bud in it (the recess's lower west faces lit), a bed mould, salt bloom in clusters, and brick corbels under the ends
ITEMS.push(mk('cvp_kerb_coping', 'Terracotta rope-top kerb over a lozenge frieze, on brick corbels', 33, OL, (img, n, W, T) => {
  for (let x = 0; x < W; x++) { P(img, x, 0, FS, 5); for (let j = 1; j <= 4; j++) { const q = (per(x) + j) % 4; P(img, x, j, FS, [4.6, 4, 3, 1.8][q] - (j - 1) * 0.35); } img.px(x, 5, OL); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { const k = per(x), y = 6 + j;
    let t = 3 + (j === 0 ? 0.7 : j === 7 ? -0.9 : 0) + (k === 14 ? 0.4 : 0);
    if (k === 15) { P(img, x, y, EA, 1.4); continue; }
    if (k >= 2 && k <= 12 && j >= 1 && j <= 6) { t = 1.9; if (j === 1 || k === 12) t = 1.2; else if (j === 6 || k === 2) t = 3.6;      // the sunk panel
      const dx = Math.abs(k - 7), dy = Math.abs(j - 3.5); if ((dx <= 2 && dy < 1) || (dx < 1 && dy <= 2)) t = dx === 0 && dy < 1 ? 4.2 : (k > 7 || j < 3.5) ? 3.8 : 3; }
    P(img, x, y, FS, t); }
  band(img, W, 14, [[FS, 3.4], [FS, 1.8]]);
  T((x0, role, t) => { for (let s = 0; s < 3; s++) { const sx = x0 + 2 + Math.floor(h3(t, s, 81) * 10), sy = 10 + Math.floor(h3(s, t, 82) * 4); const gy = sy < 12 ? 13 : sy; P(img, sx, gy, GM, 1); P(img, sx + 1, gy, GM, 0.6); }
    if (legRole(role)) brickCorbel(img, x0, 16, role === 's' ? [14, 12] : role === 'c' ? [10, 6] : [12, 8], 2.8); });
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

// 10. slatted staging: a weathered front rail (the walking line), old white paint left in flakes on it and a slime of algae along
// its foot, two nail heads to a bay; the slat ends in a row below, the bearer, and white-painted knee braces under the ends and middle
ITEMS.push(mk('cvp_staging_top', 'Slatted timber staging on white-painted knee braces', 28, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) { const k = per(x), y = 3 + j, st = flaky(k, y, 71, 0.3, false);
    if (st === 1 && j < 4) P(img, x, y, BN, j === 0 ? 1 : 0); else P(img, x, y, WD, [2.8, 2.4, 2.2, 2, 1.4][j] + (j === 2 && h3(k >> 2, 0, 73) < 0.5 ? -0.6 : 0)); }
  for (let x = 0; x < W; x++) if (per(x) === 3 || per(x) === 12) { P(img, x, 5, IR, 3.4); P(img, x, 6, RU, 0.6); }
  T((x0, role, t) => { for (let i = 0; i < 6; i++) { const x = x0 + 2 + ((t * 3) % 5) + i; P(img, x, 7, GR, i % 3 === 1 ? 2 : 1.4); if (i > 0 && i < 4) P(img, x, 6, GR, 1.4); } });
  band(img, W, 8, [[WD, 2.6], [WD, 2], [WD, 1.4]], { ends: false, fn: (x) => (per(x) % 4 === 3 ? -9 : 0) });
  band(img, W, 11, [[WD, 2.2], [WD, 1.8], [WD, 1.6], [WD, 1]], { joint: true });
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 15, 13, role, painted(74, 0.12), 'brace'); });
}));

// 11. the potting bench: a zinc sheet folded over the front of a thick scrubbed top (the walking line), the top's edge with its grain
// and a knot, a drawer in every bay (its front lit along its top and east edge, a dark gap round it, an iron ring pull), and timber
// knee braces under the ends and the middle
ITEMS.push(mk('cvp_potting_bench', 'Potting bench: zinc-nosed top, a drawer in every bay, knee braces', 30, OL, (img, n, W, T) => {
  walk(img, W, IR, 4, IR, 3);
  band(img, W, 3, [[IR, 2.6], [IR, 2]], { fn: (x, j) => (j === 0 && per(x) % 8 === 4 ? 1.4 : 0) });
  for (let x = 0; x < W; x++) img.px(x, 5, OL);
  band(img, W, 6, [[WD, 2.8], [WD, 2.4], [WD, 2.2], [WD, 2.2], [WD, 2], [WD, 1.8], [WD, 1.2]], { fn: (x, j) => ((j === 2 || j === 4) && h3(per(x) >> 2, j, 111) < 0.45 ? -0.6 : 0) });
  T((x0, role, t) => { const kx = x0 + 3 + (t * 5) % 7; gl(img, kx, 8, '.aa.|abba|.aa.', { a: idx(WD, 1.2), b: idx(WD, 0.4) }); });
  for (let x = 0; x < W; x++) img.px(x, 13, OL);
  for (let x = 0; x < W; x++) for (let y = 14; y < 22; y++) { const k = per(x), j = y - 14;
    let t = 1.6; if (k >= 2 && k <= 13) { t = k === 2 || j === 0 ? 0.5 : k === 13 ? 2.8 : j === 1 ? 2.8 : j === 7 ? 1.4 : 2.2; if (j === 0 && k > 2) t = 0.5; } P(img, x, y, WD, t); }
  T((x0) => gl(img, x0 + 7, 16, '.a.|b.c|.d.', { a: idx(IR, 3), b: idx(IR, 1.4), c: idx(IR, 3), d: idx(IR, 1.4) }));
  T((x0, role) => { if (legRole(role)) bracket(img, x0, 22, 8, role, timber(1.8), 'brace'); });
}));

// 12. a pulhamite rock shelf: the artificial rock cut flat on top (the walking line), its face in wavy strata (lit on their lips,
// undercut below), tooling pits, moss on the ledges of the strata, a hart's-tongue fern breaking out of a crevice in every bay (straps
// up and out), and under the ends and middle the rock swells down into the wall in a blunt mass
ITEMS.push(mk('cvp_fernery_shelf', "Pulhamite rock shelf with hart's-tongue ferns, swelling to the wall", 30, OL, (img, n, W, T) => {
  walk(img, W, RB, 3, RB, 2);
  const deep = new Int16Array(W).fill(0);
  const DEEP = { w: [7, 10, 11, 11, 12, 12, 11, 11, 12, 12, 11, 11, 10, 8], e: [8, 10, 11, 11, 12, 12, 11, 11, 12, 12, 11, 11, 10, 7], c: [6, 9, 10, 10, 11, 11, 10, 10, 11, 11, 10, 10, 9, 6], s: [9, 11, 12, 12, 12, 11, 11, 12, 12, 12, 12, 11, 11, 9] };
  T((x0, role) => { if (!legRole(role)) return; DEEP[role].forEach((d, i) => { deep[x0 + 1 + i] = d; }); });
  for (let x = 0; x < W; x++) { const k = per(x), yb = 14 + (k >= 5 && k <= 9 ? 1 : 0) + (k === 12 ? -1 : 0) + deep[x];
    for (let y = 3; y <= yb; y++) { const wv = y - 3 + (k >= 4 && k <= 10 ? 1 : 0) + (y > 15 && k > 7 ? 2 : 0), L = Math.floor(wv / 4), r = ((wv % 4) + 4) % 4;
      let t = [1.2, 0.8, 1.4, 0.7][((L % 4) + 4) % 4] + (r === 0 ? 0.6 : r === 3 ? -0.6 : 0) + (h3(k >> 1, y >> 1, 121) < 0.12 ? -0.8 : 0);
      if (y === yb) t = 0.6; if (x === W - 1) t += 0.5; else if (x === 0) t -= 0.6;
      if (r === 0 && y > 4 && h3(k >> 1, L, 122) < 0.35) { P(img, x, y, GR, 1.6 + (h3(k, L, 123) < 0.5 ? 0.6 : 0)); continue; }
      P(img, x, y, RB, t); } }
  T((x0, role, t) => { const cx = x0 + 6 + (t % 3), cy = 12;                                                 // the crevice and its fern
    for (let i = -2; i <= 2; i++) P(img, cx + i, cy + 1, RB, 0);
    [[-1, 5, 6], [-0.4, 7, 7], [0.5, 7, 7], [1.2, 5, 6]].forEach(([dx, L, w2]) => { for (let j = 0; j < L; j++) {                  // strap fronds, rounded tips
      const v = j / L, x = Math.round(cx + dx * (1 + j * 0.8)), y = cy - Math.round(j * (1 - Math.abs(dx) * 0.25)); P(img, x, y, GR, 2 + (dx > 0 ? 0.6 : 0)); P(img, x + 1, y, GR, j > L - 2 ? 2.4 : 3);
      if (j === L - 1) P(img, x + (dx > 0 ? 1 : 0), y - 1, GR, 2.6); if (v > 0.3 && v < 0.8) P(img, x - (dx < 0 ? 1 : 0), y, GR, 1.6); } }); });
}));

// 13. the briar beam: an old timber beam (the walking line, the grain split along it) with a black-red briar cane bound along its
// face in a slow wave, a thinner cane under it the other way, hooked thorns on their upper sides only (pale tips, pointing up), small
// dark leaves at the crests and a hip on a middle bay; white-painted iron knee braces under the ends and middle
ITEMS.push(mk('cvp_briar_beam', 'Timber beam bound with briar, on iron knee braces', 26, OL, (img, n, W, T) => {
  walk(img, W, WD, 4, WD, 3);
  band(img, W, 3, [[WD, 2.8], [WD, 2.4], [WD, 2.2], [WD, 2], [WD, 2], [WD, 1.8], [WD, 1.8], [WD, 1.4], [WD, 0.8]], { joint: true, fn: (x, j) => { const k = per(x); return (j === 4 && k >= 2 && k <= 9) || (j === 6 && (k >= 11 || k <= 2)) ? -1 : 0; } });
  for (let x = 0; x < W; x++) img.px(x, 12, OL);
  const foot = (x) => 9 + Math.round(Math.sin((2 * Math.PI * per(x)) / 16 + 1.2));
  for (let x = 0; x < W; x++) { const c = foot(x); P(img, x, c, RT, 1.4); P(img, x, c + 1, BK, 1); P(img, x, c - 1, RT, 2); }
  for (let x = 0; x < W; x++) { const k = per(x); if (k === 3 || k === 11) { const c = foot(x); P(img, x, c - 2, RT, 2); P(img, x + 1, c - 3, BN, 1); } }
  for (let x = 0; x < W; x++) if (per(x) === 7) gl(img, x - 1, foot(x) - 4, '.ab|aab|.a.', { a: idx(LF, 3), b: idx(GR, 2) });
  T((x0, role, t) => { if (!legRole(role)) return; const up = role === 'e' ? -1 : 1, xa = up > 0 ? x0 + 2 : x0 + 13;     // a wrap of cane across the face
    for (let i = 0; i <= 10; i++) { const x = xa + up * i, c = 11 - Math.round(i * 0.75); P(img, x, c - 1, RT, 2); P(img, x, c, RT, 1); P(img, x, c + 1, BK, 1);
      if (i === 3 || i === 8) { P(img, x, c - 2, RT, 2); P(img, x + up, c - 3, BN, 1); } }
    gl(img, up > 0 ? x0 + 9 : x0 + 3, 3, up > 0 ? '.ab|aab|.a.' : 'ba.|baa|.a.', { a: idx(LF, 3), b: idx(GR, 2) }); });
  T((x0, role) => { if (role === 'c' || role === 's') gl(img, x0 + 8, 7, '.d.|abc|.e.', { a: idx(RT, 1), b: idx(RT, 2), c: idx(BL, 2), d: idx(LF, 2), e: idx(RT, 0) });
    if (legRole(role)) bracket(img, x0, 13, 13, role, painted(131, 0.14), 'brace'); });
}));

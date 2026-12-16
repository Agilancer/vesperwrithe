// Mages' Rise surfaces, part B: walls 6..10 (crystal outcrop, stencilled ward-plaster, chain-sealed revetment, ward-bell wall,
// glyph-key blind arcade). Roster: _surfaces_a.mjs. The 256 tiles carry one band (a dado, a bell rack, an arcade) per 256 of height.
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, field, RUNES, RUNES_S, cut, wardCut, deadCut, etch, stud, eyePlate,
  swag, chainDown, padlock, prism, cluster, bell, courses, block, chip, settle, PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD } from './_surfaces_kit.mjs';

// 6. crystal outcrop (256): the Rise's own bedrock, fractured crystalline rock, not masonry: angular masses 16-40 px across, split
// by joints that run at 30 to 60 degrees; each mass a flat facet or two lit by its own tilt to the moon (upper right), its upper-east
// arris lit, its lower-west one in shade, the joints black. Prisms of violet, blue and ice break out of the fractures at irregular
// offsets, the rock crazed and broken round their roots.
function crystalOutcrop() {
  const N = 256, im = mkI(N, DP, 0), pts = [];
  // seeds on a diamond lattice (32 across, 16 down, every other row half a step on), jittered: the cells' sides fall on the
  // diagonals, straight, at 30 to 60 degrees; a few cells merged with a neighbour, so the masses run 16 to 40 and more
  for (let gy = 0; gy < 16; gy++) for (let gx = 0; gx < 8; gx++) pts.push([(gx * 32 + (gy % 2) * 16 + (h3(gx, gy, 71) - 0.5) * 14 + N) % N, (gy * 16 + (h3(gx, gy, 72) - 0.5) * 8 + N) % N]);
  const alias = pts.map((_, k) => k), taken = new Set(); pts.forEach((_, k) => { if (h3(k, 1, 74) < 0.3 && !taken.has(k)) { const gy = Math.floor(k / 8), gx = k % 8, sw = h3(k, 2, 74) < 0.5 ? -1 : 0, t = ((gy + 1) % 16) * 8 + ((gx + (gy % 2) + sw + 8) % 8);
    if (!taken.has(t)) { alias[t] = k; taken.add(t); taken.add(k); } } });
  const root = (k) => alias[k];
  const dd = (x, y, p) => { let dx = Math.abs(x - p[0]), dy = Math.abs(y - p[1]); dx = Math.min(dx, N - dx); dy = Math.min(dy, N - dy); return Math.hypot(dx, dy); };
  const id = new Int16Array(N * N), gap = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const ds = pts.map((p, k) => [dd(x + 0.5, y + 0.5, p), root(k)]).sort((p, q) => p[0] - q[0]);
    const r = ds[0][1], o = ds.find((e) => e[1] !== r); id[y * N + x] = r; gap[y * N + x] = (o[0] - ds[0][0]); }
  const at = (x, y) => id[wrap(y, N) * N + wrap(x, N)];
  // each mass: a facet tilt (two facets, split along a line through its seed), lit by how far it turns to the upper east
  const tilt = pts.map((_, k) => h3(k, 3, 73) * 6.283), split = pts.map((_, k) => 0.5 + h3(k, 4, 73) * 2.1);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = id[y * N + x], g = gap[y * N + x];
    if (g < 0.9) { T(im, x, y, DP, 0); continue; }                                                     // the joint
    const p = pts[k], sx = (x + 0.5 - p[0] + N * 1.5) % N - N / 2, sy = (y + 0.5 - p[1] + N * 1.5) % N - N / 2, side = sx * Math.cos(split[k]) + sy * Math.sin(split[k]) > 0;
    const lit = Math.cos(tilt[k] + (side ? 1.1 : 0) - 5.5);                                           // 5.5 rad: the moon, high in the east
    let t = 2.5 + lit * 1.2;
    if (at(x + 1, y - 1) !== k || at(x + 2, y - 2) !== k) t = Math.max(t + 1.2, 3.2);                 // the upper-east arris, 2 px
    else if (at(x - 1, y + 1) !== k || at(x - 2, y + 2) !== k) t = Math.min(t - 0.9, 1.2);             // the lower-west one
    T(im, x, y, DP, t); }
  // prisms breaking out of the fractures: walk along a joint from a start and let a cluster out where it is wide enough
  const CL = [[38, 60, 6, 30, 6, -0.9, 0.55, 1], [176, 40, 4, 22, 5, -0.4, 0.85, 2], [214, 150, 5, 26, 5, -0.7, 0.7, 3], [96, 172, 3, 14, 4, -0.5, 0.4, 4],
    [130, 96, 2, 10, 3, 0.1, 0.7, 5], [20, 214, 4, 18, 4, -0.6, 0.6, 6], [150, 232, 2, 9, 3, -0.3, 0.3, 7]];
  for (const [x0, y0, n, L, w, a0, a1, sd] of CL) { let x = x0, y = y0, best = 9;                       // snap the root onto the nearest joint
    for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const g = gap[wrap(y0 + j, N) * N + wrap(x0 + i, N)]; if (g < best) { best = g; x = x0 + i; y = y0 + j; } }
    blot(im, x, y + 1, Math.round(L * 0.36 + 2), Math.round(L * 0.18 + 2), sd, (px, py, e, dx, dy) => { if (e > 0.72) lift(im, px, py, dy < 0 ? 1 : -1); else T(im, px, py, DP, e < 0.4 ? 0 : 1); }, 0.35);
    cluster(im, x, y + 2, n, L, w, a0, a1, GV, 2, sd, { ramps: [GV, GB, GV, IC, GB, GV, GB], bs: [2, 1.8, 2, 2.6, 2.2, 2.2, 1.8] });
    for (let k = 0; k < 3; k++) { const fx = x + Math.round((h3(k, sd, 78) - 0.5) * L * 0.9), fy = y + 2 + Math.floor(h3(k, sd, 79) * 2); glyph(im, fx, fy, 'abb|.cc', { a: idx(DP, 3), b: idx(DP, 4), c: idx(DP, 1) }); }
  }
  return im;
}

// 7. stencilled ward-plaster (256): a blue lime-wash, uneven as a wash is, stencilled with a diaper of ward-knots; once a storey a
// glyph border (lozenges, each with a rune, between two ruled lines), a darker dado with stencilled panels, a stone skirting. The
// wash has worn where shoulders brushed the dado rail, damp has risen at the foot, a settlement crack runs down from the border.
function wardPlaster() {
  const S = 256, im = mkI(S, PL, 3), F = field(7, S, 6, 9), BOR = 160, DADO = 176, SK = 238;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let t = y < DADO ? 3 : y < SK ? 2 : 0;
    if (y >= SK) { const j = y - SK; t = j === 0 ? 1.4 : j === 1 ? 3 : j < S - SK - 1 ? 2 : 1.2; T(im, x, y, DP, t + (j > 1 && x % 64 === 37 ? -1.2 : 0)); continue; }
    T(im, x, y, PL, t); }
  // the wash went on in long brush strokes: a few streaks of a thinner, darker coat
  for (let k = 0; k < 22; k++) { const x0 = Math.floor(h3(k, 1, 84) * S), y0 = Math.floor(h3(k, 2, 84) * (BOR - 4)), len = 18 + Math.floor(h3(k, 3, 84) * 40), th = 2 + (k % 2);
    for (let i = 0; i < len; i++) for (let j = 0; j < th; j++) { if ((i < 3 || i > len - 4) && j === th - 1) continue; P(im, x0 + i, y0 + j + (i > len * 0.6 ? 1 : 0), idx(DP, 4)); } }
  // the diaper of ward-knots: a four-lobed knot round a lozenge, flat stencil colour, on a 32 grid with every other row offset
  const knot = '....a....|...a.a...|..a.b.a..|.a.b.b.a.|a.b.c.b.a|.a.b.b.a.|..a.b.a..|...a.a...|....a....';
  for (let gy = 0; gy * 32 + 16 < BOR - 6; gy++) for (let gx = 0; gx < 8; gx++) { const x = gx * 32 + (gy % 2) * 16 + 4, y = gy * 32 + 10, worn = h3(gx, gy, 81);
    if (worn < 0.12) continue; glyph(im, x, y, worn < 0.3 ? knot.replace(/b/g, '.') : knot, { a: idx(GB, 1), b: idx(GB, 2), c: idx(OC, 2.6) }); }
  // the border: two ruled lines and a run of lozenges, a rune stencilled in each, ochre on the blue
  for (let x = 0; x < S; x++) { T(im, x, BOR, GB, 1); T(im, x, BOR + 12, GB, 1); T(im, x, BOR + 14, OC, 2); }
  for (let k = 0; k < 16; k++) { const cx = k * 16 + 8, cy = BOR + 6; for (let i = -5; i <= 5; i++) { const dy = 5 - Math.abs(i); T(im, cx + i, cy - dy, GB, 1); T(im, cx + i, cy + dy, GB, 1); }
    const rs = RUNES_S[(k * 3) % RUNES_S.length].split('|'); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (rs[j][i] === '#') T(im, cx - 1 + i, cy - 2 + j, OC, 2.6); }
  // the dado: a rail (a ruled pair), stencilled panels with a ward-knot each, one panel's stencil scrubbed away
  for (let x = 0; x < S; x++) { T(im, x, DADO, GB, 1); T(im, x, DADO + 1, PL, 3.4); T(im, x, DADO + 3, GB, 1); }
  for (let k = 0; k < 8; k++) { const x0 = k * 32 + 4, y0 = DADO + 10, w = 24, h = SK - DADO - 18; if (k === 5) continue;
    for (let i = 0; i < w; i++) { T(im, x0 + i, y0, OC, 1.6); T(im, x0 + i, y0 + h, OC, 1.6); } for (let j = 0; j <= h; j++) { T(im, x0, y0 + j, OC, 1.6); T(im, x0 + w - 1, y0 + j, OC, 1.6); }
    for (const [cx, cy] of [[x0, y0], [x0 + w - 1, y0], [x0, y0 + h], [x0 + w - 1, y0 + h]]) glyph(im, cx - 1, cy - 1, 'aa|aa', { a: idx(OC, 2.4) });
    glyph(im, x0 + 7, y0 + (h >> 1) - 4, '...a...|..a.a..|.a.b.a.|a.bcb.a|.a.b.a.|..a.a..|...a...', { a: idx(GB, 1), b: idx(GB, 2), c: idx(OC, 2.6) }); }
  // wear and weather with causes: shoulders have rubbed the wash pale along the dado rail; damp has risen from the skirting
  for (let x = 0; x < S; x++) { const rub = Math.sin(x * 0.07) + Math.sin(x * 0.023 + 1) > 0.9; if (rub) for (let j = -6; j < -1; j++) if (G(im, x, DADO + j) === idx(PL, 3) || G(im, x, DADO + j) === idx(PL, 4)) T(im, x, DADO + j, PL, 4);
    const dh = 9 + Math.round(2.5 * Math.sin(x * 0.045) + 2 * h3(x >> 2, 1, 83)); for (let j = 1; j <= dh; j++) if (!(j === dh && h3(x >> 1, 2, 83) < 0.35)) lift(im, x, SK - j, -1); }
  { let x = 150; for (let y = BOR + 15; y < SK - 2; y++) { x += h3(y, 1, 82) < 0.3 ? 1 : h3(y, 2, 82) < 0.2 ? -1 : 0; P(im, x, y, idx(DP, 1)); lift(im, x + 1, y, 1); } }
  return roll(im, 0, 156);
}

// 8. chain-sealed wall (256): the ward-wall's revetment of big polished slabs set in a stack bond, bronze cramps at the four-way
// joints, a ward roundel cut in some slabs; the Duke's dull ochre chains swagged across it from iron staples, padlocked where two
// meet, a loose end left hanging
function chainSealed() {
  const S = 256, im = mkI(S, DP, 0), SW = 64, SH = 32;
  for (let r = 0; r < S / SH; r++) for (let c = 0; c < S / SW; c++) { const v = h3(c, r, 91), b = v < 0.18 ? 3 : 2, x0 = c * SW, y0 = r * SH;
    block(im, x0, y0, SW, SH, PL, b, { jt: idx(DP, 0), hi: 1.2, e: 0.8 });
  }
  for (let r = 0; r < S / SH; r++) for (let c = 0; c < S / SW; c++) glyph(im, c * SW - 3, r * SH - 1, 'abbbbbc|deeeeef', { a: idx(BZ, 2), b: idx(BZ, 3.4), c: idx(BZ, 4), d: idx(BZ, 1), e: idx(BZ, 2), f: idx(BZ, 2.6) });   // the cramps
  // the ward roundels: a ring cut round a rune; three still glow, two are dead
  const ROUND = [[0, 1, 1], [2, 2, 0], [1, 4, 1], [3, 5, 1], [0, 6, 0]];
  for (const [c, r, live] of ROUND) { const cx = c * SW + 32, cy = r * SH + 16, g = idx(live ? GV : DP, live ? 2 : 1); ring(im, cx, cy, 11, g); ring(im, cx, cy, 9, idx(DP, 1)); for (let a = 0; a < 6.28; a += 0.08) lift(im, Math.round(cx + Math.cos(a) * 12), Math.round(cy + Math.sin(a) * 12), a > 0.3 && a < 2.9 ? 1 : 0);
    (live ? wardCut : deadCut)(im, cx - 2, cy - 3, RUNES[(c * 5 + r) % RUNES.length]); }
  // the staples, the swags between them, the padlocks where two chains are locked at one staple, a loose end
  const ST8 = [[18, 52], [104, 58], [176, 48], [274, 52], [60, 150], [150, 186], [226, 150], [316, 150]];
  for (const [x, y] of ST8) eyePlate(im, x - 2, y - 2);
  const H = { heavy: true, b: 2.2 };
  swag(im, 18, 54, 104, 60, 22, H); swag(im, 104, 60, 176, 50, 18, H); swag(im, 176, 50, 274, 54, 26, H);
  swag(im, 60, 152, 150, 188, 10, H); swag(im, 150, 188, 226, 152, 12, H); swag(im, 226, 152, 316, 152, 30, { heavy: true, b: 1.8 });
  padlock(im, 101, 62); padlock(im, 147, 190); padlock(im, 15, 56, { b: 1.8 });
  chainDown(im, 178, 53, 28, { heavy: true, b: 1.8 });
  return roll(im, 32, 16);
}

// 9. ward-bell wall (256): a wall of thin dark slate-stone laid dry in long beds, and across it once a storey a bell rack: two iron
// rails on forged knees, small bronze ward-bells hung from them on hooks, each with its glyph tag, sizes tuned down the rail; one
// hook stands empty, one bell is cracked
function bellWall() {
  const S = 256, im = mkI(S, DP, 0), R1 = 86, R2 = 132;
  { let y = 0, j = 0; while (y < S) { const h = 4 + Math.floor(h3(j, 1, 95) * 4) + (j % 3 === 0 ? 3 : 0), hh = Math.min(h, S - y); let x = Math.floor(h3(j, 2, 95) * S), done = 0, n = 0;
    while (done < S) { let w = 10 + Math.floor(h3(n, j, 96) * 26); if (done + w > S - 6) w = S - done; const v = h3(n, j, 97), b = v < 0.3 ? 1.8 : v > 0.8 ? 3 : 2.4;
      for (let jj = 0; jj < hh; jj++) for (let i = 0; i < w; i++) { let t = b; if (jj === 0 || i === 0) t = 0.4; else if (jj === 1) t = b + 1; else if (jj === hh - 1 && hh > 3) t = b - 0.6; if (i === w - 1 && jj > 0) t += 0.6; T(im, x + i, y + jj, DP, t); }
      x += w; done += w; n++; }
    y += hh; j++; } }
  // the rails on their knees, the knees' straps leaded into the wall
  for (const ry of [R1, R2]) { for (let x = 0; x < S; x++) { T(im, x, ry, IR, 4); T(im, x, ry + 1, IR, 3); T(im, x, ry + 2, IR, 1.4); T(im, x, ry + 4, DP, 0.4); }
    for (let k = 0; k < 4; k++) { const kx = k * 64 + 28 + (ry === R2 ? 24 : 0); for (let j = 3; j < 12; j++) { T(im, kx, ry + j, IR, 2); T(im, kx + 1, ry + j, IR, 3.4); } for (let i = 0; i < 6; i++) { T(im, kx - 4 + i, ry + 11 - (i < 4 ? 0 : i - 3), IR, 2.4); }
      glyph(im, kx - 1, ry + 12, 'abcd|efgh', { a: idx(IR, 2), b: idx(IR, 3), c: idx(IR, 3), d: idx(IR, 4), e: idx(IR, 1), f: idx(IR, 1), g: idx(IR, 2), h: idx(IR, 2) }); } }
  // the bells: tuned from big to small along each rail, each on its hook, a brass tag riveted under the rail with its glyph
  const row = (ry, n, x0, gap, w0, w1, skip, crack) => { for (let k = 0; k < n; k++) { const x = x0 + k * gap, w = Math.round(w0 + ((w1 - w0) * k) / Math.max(1, n - 1)), h = Math.round(w * 1.05) + 1;
      glyph(im, x - 1, ry + 3, 'a.|ab', { a: idx(IR, 2), b: idx(IR, 3) });                                // the hook
      if (k === skip) { glyph(im, x - 1, ry + 5, '.a|a.', { a: idx(IR, 2) }); continue; }
      bell(im, x, ry + 5, w, h, { band: true });
      if (k === crack) { let cx = x + 1; for (let j = 3; j < h; j++) { P(im, cx, ry + 7 + j, idx(BZ, 0)); if (j % 3 === 0) cx++; } }
    } };
  row(R1, 9, 14, 29, 12, 9, -1, 6); row(R2, 11, 6, 24, 9, 6, 4, -1);
  // where the bells have swung against it, the slate behind the lower rail is polished paler in a short arc under each
  return settle(roll(im, 0, 40));
}

// 10. glyph-key blind arcade (256): random-range walling (courses of every height, laid as they came from the quarry) and once a
// storey a blind arcade: a plinth, narrow piers with moulded imposts, round arches of radial voussoirs, the walling cut round their
// extrados, the keystone of each cut with its own glyph (most still glow), the blind panels recessed and laid in small courses in
// shadow, a cornice over all
function voussoirArcade() {
  const S = 256, im = mkI(S, DP, 0), P0 = 214, IMP = 118, CORN = 76, per = 32, open = 20, rI = 10, rE = 18;
  { let y = 0, j = 0; while (y < S) { const h = Math.min(S - y, [8, 14, 10, 18, 7, 12, 16, 9, 11][j % 9]); let x = Math.floor(h3(j, 3, 101) * S), done = 0, n = 0;
    while (done < S) { let w = Math.round(h * (1.4 + h3(n, j, 102) * 1.8)); if (done + w > S - 6) w = S - done; const v = h3(n, j, 103); block(im, x, y, w, h, PL, v < 0.3 ? 2 : v > 0.82 ? 3 : 2.5, { jt: idx(DP, 0), hi: 1, e: 0.6 }); x += w; done += w; n++; }
    y += h; j++; } }
  // the cornice: a weathered top, a lit roll, a cavetto in shade, its shadow on the walling under it
  for (let x = 0; x < S; x++) { [[0, 1.4], [1, 4.4], [2, 3.6], [3, 3], [4, 2.2], [5, 1.4], [6, 2.6], [7, 2], [8, 0.6]].forEach(([j, t]) => T(im, x, CORN + j, PL, t)); for (let j = 9; j < 12; j++) lift(im, x, CORN + j, -1); }
  for (let k = 0; k < 8; k++) { const ax = k * per + 6, cx = ax + open / 2, cy = IMP;                                    // the arch k: its opening ax..ax+open
    // the blind panel: recessed, small courses in shadow, the west reveal lit, the east reveal and the soffit dark
    for (let y = cy - rI; y < P0; y++) for (let x = ax; x < ax + open; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (y < cy && Math.hypot(dx, dy) > rI) continue;
      const row = Math.floor((P0 - 1 - y) / 6), jy = (P0 - 1 - y) % 6 === 5, jx = ((x - ax + (row % 2) * 5) % 10) === 9;
      let t = jy || jx ? 1 : (P0 - 1 - y) % 6 === 4 ? 2.6 : 2; if (x === ax) t = 3; else if (x === ax + 1) t = 2.4; else if (x === ax + open - 1) t = 0.6; if (y < cy && Math.hypot(dx, dy) > rI - 1.5) t = 0.6; else if (y < cy + 6 && x > ax + 2 && (y < cy ? Math.hypot(dx, dy) > rI - 3.5 : y < cy - 2 + 6)) t -= 0.8;
      T(im, x, y, PL, t); }
    // the piers' faces below the impost are the walling; the impost: a moulded block across the pier, lit on top, its underside dark
    for (let x = ax - 6; x < ax + open + 6; x++) { if (x >= ax && x < ax + open) continue; T(im, x, IMP - 1, PL, 1.2); T(im, x, IMP, PL, 4.2); T(im, x, IMP + 1, PL, 3.2); T(im, x, IMP + 2, PL, 1.4); }
    // the voussoirs: 7 stones on radial joints from the intrados (rI) to the extrados (rE); the walling's joint runs round the extrados
    const nV = 7; for (let y = cy - rE - 3; y <= cy; y++) for (let x = Math.floor(cx - rE - 1); x <= Math.ceil(cx + rE + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (dy > 0.5) continue;
      if (r > rE + 1 || r < rI) continue; if (r > rE) { P(im, x, y, idx(DP, 0)); continue; }
      const a = Math.atan2(-dy, dx), s = (Math.PI - a) / Math.PI * nV, k2 = Math.floor(s), fr = s - k2, key = k2 === 3;
      const joint = fr < 0.07 * (rE / r) && k2 > 0; let t = key ? 3.4 : 2.8 + (h3(k2, k, 104) < 0.4 ? -0.4 : 0);
      if (r > rE - 1.2) t += 1; else if (r < rI + 1) t -= 1; if (fr > 0.88) t += 0.5;
      P(im, x, y, joint ? idx(DP, 0) : idx(PL, t)); }
    // the keystone stands proud above the extrados, its glyph cut and glowing
    for (let y = cy - rE - 3; y < cy - rE + 1; y++) for (let x = Math.round(cx) - 4; x < Math.round(cx) + 4; x++) { const i = x - (Math.round(cx) - 4), j = y - (cy - rE - 3); P(im, x, y, idx(PL, j === 0 ? 4.4 : i === 7 ? 4 : i === 0 ? 2.4 : 3.4)); }
    (k % 4 === 2 ? deadCut : wardCut)(im, Math.round(cx) - 2, cy - rE - 1, RUNES[(k * 7 + 3) % RUNES.length]);
    // the arch's own shadow under the cornice line is left to the walling; a step of the plinth under the panel
  }
  // the plinth the arcade stands on: a projecting course, lit weathering, its face, a dark foot
  for (let x = 0; x < S; x++) { [[0, 4.4], [1, 3.8], [2, 3], [3, 3], [4, 3], [5, 3], [6, 2.6], [7, 1.6], [8, 0.6]].forEach(([j, t]) => T(im, x, P0 + j, PL, t)); if (x % 41 === 7) for (let j = 2; j < 8; j++) T(im, x, P0 + j, DP, 0.6); }
  return roll(im, 0, 30);
}

export const ITEMS = [
  { k: 'mr_crystal_outcrop', title: 'Crystal outcrop: jointed bedrock with violet and blue crystal breaking out', kind: 'wall', paint: crystalOutcrop },
  { k: 'mr_ward_plaster', title: 'Stencilled ward-plaster: knot diaper, glyph border, dado', kind: 'wall', paint: wardPlaster },
  { k: 'mr_chain_sealed', title: 'Chain-sealed wall: ward revetment under the Duke\'s padlocked chains', kind: 'wall', paint: chainSealed },
  { k: 'mr_bell_wall', title: 'Ward-bell wall: bronze ward-bells on iron rails over slate-stone', kind: 'wall', paint: bellWall },
  { k: 'mr_voussoir', title: 'Glyph-key blind arcade over random-range walling', kind: 'wall', paint: voussoirArcade },
];

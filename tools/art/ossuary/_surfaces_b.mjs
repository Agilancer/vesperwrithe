// The Ossuary Catacombs' surfaces, part B: the other six walls (roster in _surfaces_a.mjs).
import { mkI, P, G, rect, line, idx, hash, rng, lift, shade, field, blot, tufa, pores, pickWall, benchFace, bedTufa, plasterPatch, darts, stroke, lipY, rampOf, wrap, tags, tagAt, GB, BG, boneEnd, longBone, vertebra, marks, crack, soot, poly, glyph,
  clayLamp, tagSet, roll, scrawl, BI, RU, TF, TG, DT, LM, CR, DP, OC, CP, CPP, HL, EA, GF, BT, BW, BB, BC, FB } from './_surfaces_kit.mjs';
import { cutNiche, gapShade } from './_surfaces_a.mjs';

// a patch of old plaster laid on the tufa: mask(x, y) true where it holds; it stands proud, so its top edge is lit and it throws a
// shadow on the rock under its foot; f(x, y) its colour
function plasterOn(im, mask, f) {
  const S = im.w;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (mask(x, y)) { P(im, x, y, f(x, y)); if (!mask(x, y - 1) || !mask(x + 1, y)) lift(im, x, y, 1); else if (!mask(x, y + 1) || !mask(x - 1, y)) lift(im, x, y, -1); } }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!mask(x, y) && (mask(x, y - 1) || mask(x + 1, y - 1))) lift(im, x, y, -1);
}
// a sacrum seen from the front (the boss a garland hangs from): a broad top tapering down, two columns of holes, 7 x 8
function sacrum(im, x, y, R = BW, b = 2.6) {
  glyph(im, x, y, ['.aabbc.', 'aabbbbc', 'akbbkbc', '.abbbc.', '.akbkc.', '..abc..', '..akc..', '...a...'], { a: idx(R, b - 1), b: idx(R, b), c: idx(R, b + 1), k: idx(R, 0) });
  P(im, x + 4, y, idx(R, b + 2)); P(im, x + 5, y + 1, idx(R, b + 2));
}

export const ITEMS = [
  // 6. vertebra garlands (256): a lime render over the tufa benches with a ground of its own (mottled in three tones, soot-dark under
  // the vault, darkened by damp up from the foot to a salted tide line, fallen away in a few angular flakes). Garlands of vertebrae
  // threaded on cord hang from iron spikes and bone pegs driven into it: spans of 50..88 px, each its own sag, two rows staggered;
  // the big lumbar beads in the belly of a swag, smaller neck beads toward the pegs; one span hangs a second, deeper swag. Each bead
  // has its body (lit on top), the transverse processes out either side and the spinous process under it, and throws its shadow.
  { k: 'os_vertebra_garland', title: 'Vertebra garlands (256): swags 50..88 px from spikes and pegs on a mottled, sooted, damp lime render', kind: 'wall', paint() {
    const S = 256, im = mkI(S); benchFace(im, { b: 2.3, seed: 71, ys: [8, 40, 86, 124, 168, 214], dir0: 1, pores: 5, jit: 2, lipo: { min: 46, max: 110, step: 3, gaps: 0.3 } });
    const F = field(72, S, 6, 6, 6), Fs = field(73, S, 12, 16, 16), Ft = field(74, S, 4, 5, 2), tide = (x) => 222 + Ft(x, 0) * 6;
    const inPoly = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
    const flakes = [[[150, 0], [176, 0], [172, 9], [163, 12], [158, 8], [149, 7]], [[14, 102], [31, 97], [44, 99], [37, 103], [26, 106], [20, 110]],
      [[84, 216], [96, 211], [103, 213], [112, 208], [127, 213], [134, 232], [80, 232]], [[210, 120], [222, 117], [226, 126], [214, 130]]];
    const on = (x, y) => { x = wrap(x, S); y = wrap(y, S); return y < tide(x) && y >= 5 + Math.round(Ft(x * 2, 7) * 3) && !flakes.some((pts) => inPoly(x + 0.5, y + 0.5, pts)); };   // the render begins over the wet rock of the course below
    const Fg = field(77, S, 28, 28, 28), ground = (x, y) => (F(x, y) + Fs(x, y) * 0.3 < -0.5 ? idx(DT, 2) : (Fg(x, y) > 0.55 && F(x, y) > -0.2) || Fs(x, y) + Fg(x, y) * 0.2 > 0.42 ? idx(CR, 0) : idx(TG, 1));
    plasterPatch(im, on, ground, { coarse: () => idx(DT, 2), rimP: 0.6 });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const t = tide(x);
      if (on(x, y) && y < 20 + F(x, 3) * 6) lift(im, x, y, -1);                                                                    // soot along its head
      if (on(x, y) && y > t - 18 - Ft(x, 1) * 5 - F(x * 2, 9) * 4 && y < t) lift(im, x, y, -1);                                                // damp rising
      if (on(x, y) && Math.round(t) - y === 1 && hash(x >> 1, 3, 75) < 0.5) P(im, x, y, idx(TG, 2));                             // salts at the tide line
      if (!on(x, y) && y >= t && y < t + 20) lift(im, x, y, -1); }
    // the render has crazed in a few hairline cracks
    for (const [cx, cy, len, sd] of [[60, 120, 22, 3], [140, 70, 16, 4], [196, 186, 26, 5]]) crack(im, cx, cy, len, sd, { d: -1 });
    const beads = new Set(), K = (x, y) => wrap(x, S) + wrap(y, S) * S;
    // each vertebra is threaded through its canal, so it hangs side-on to the cord: the BODY, a rounded block lit on top, stands on
    // the outer side of the cord, a 1 px disc gap from the next; under the cord its arch and the SPINOUS process slant down toward
    // the tail, the transverse processes a nub either side of the arch
    const PB = (x, y, c) => { P(im, x, y, c); beads.add(K(x, y)); }, spines = new Set();
    const bead = (cx, cy, nx, ny, tx, big, R, b) => { const w = big ? 5 : 4, h = big ? 4 : 3, ox = Math.round(cx + nx * (h / 2 + 1.5) - w / 2), oy = Math.round(cy + ny * (h / 2 + 1.5) - h / 2);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const cor = (i === 0 || i === w - 1) && (j === 0 || j === h - 1); if (cor && !(i === w - 1 && j === h - 1 && big)) continue;
        PB(ox + i, oy + j, idx(R, b + (j === 0 ? 1.3 : j === h - 1 ? -1 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0))); }
      const ax = Math.round(cx), ay = Math.round(cy); PB(ax, ay - 1, idx(R, b - 0.4)); PB(ax - 1, ay, idx(R, b - 1)); PB(ax + 1, ay, idx(R, b + 0.2));
      const L = big ? 3 : 2; for (let k = 1; k <= L; k++) { const px = Math.round(cx - nx * k - tx * k * 0.45), py = Math.round(cy - ny * k); P(im, px, py, idx(R, b - (k === L ? 1 : 0.4))); spines.add(K(px, py)); } };
    const cord = idx(HL, 1);
    const swag = (xa, ya, xb, yb, sag, sd, R0) => { const L = xb - xa, pt = (t) => [xa + t * L, ya + (yb - ya) * t + Math.sin(t * Math.PI) * sag];
      let prev = pt(0); for (let k = 1; k <= 200; k++) { const p = pt(k / 200); line(im, Math.round(prev[0]), Math.round(prev[1]), Math.round(p[0]), Math.round(p[1]), cord); prev = p; }
      const r = rng(sd); let t = 0.05;
      while (t < 0.95) { const big = Math.abs(t - 0.5) < 0.28, [x, y] = pt(t), [x2, y2] = pt(Math.min(1, t + 0.01)), sl = (y2 - y) / (x2 - x);
        const R = r() < 0.2 ? BB : R0; const hn = Math.hypot(1, sl); bead(x, y, sl / hn, -1 / hn, t < 0.5 ? 1 : -1, big, R, 3 + (r() - 0.5) * 0.6);
        t += ((big ? 6 : 5) + (r() < 0.15 ? 1 : 0)) / (L * hn); } };
    const peg = (x, y, kind) => { if (kind === 'iron') { glyph(im, x - 1, y - 1, ['abc', 'dbb', '.d.'], { a: idx(HL, 1), b: idx(RU, 0.6), c: idx(RU, 1.6), d: DP[0] });
        for (let j = 2; j < 9; j++) if (hash(x, j, 76) < 0.8) lift(im, x + (j > 5 ? 1 : 0), y + j, -1); }                           // a rust run under the spike
      else glyph(im, x - 2, y - 2, ['.abb.', 'acccb', 'dcccb', '.dde.'], { a: idx(BW, 3.6), b: idx(BW, 4.6), c: idx(BW, 3.2), d: idx(BW, 2), e: idx(BW, 1.4) }); };
    const rows = [[[10, 44, 'iron'], [74, 40, 'bone'], [152, 46, 'iron'], [202, 42, 'bone']], [[40, 150, 'bone'], [128, 146, 'iron'], [180, 153, 'iron'], [236, 148, 'bone']]];
    const sags = [[16, 22, 11, 17], [24, 12, 15, 13]];
    rows.forEach((pg, q) => pg.forEach(([xa, ya], i) => { const [xb0, yb] = pg[(i + 1) % pg.length], xb = xb0 + (i + 1 === pg.length ? S : 0);
      swag(xa + 2, ya + 1, xb - 2, yb + 1, sags[q][i], 700 + q * 10 + i, BW);
      if (q === 0 && i === 1) swag(xa + 2, ya + 2, xb - 2, yb + 2, sags[q][i] + 14, 790, BW); }));
    rows.forEach((pg) => pg.forEach(([x, y, kind]) => peg(x, y, kind)));
    const sh = new Set(); for (const k of beads) { const x = k % S, y = Math.floor(k / S); for (const [dx, dy] of [[-1, 1]]) { const n = K(x + dx, y + dy); if (!beads.has(n) && !spines.has(n) && !sh.has(n)) { sh.add(n); lift(im, x + dx, y + dy, -1); } } }
    return im;
  } },

  // 7. faded fresco, one register per 256 (a room shows it once): plaster over the tufa benches, its ground in tones (soot-dark under
  // the vault, pale in the middle, stained and salted over a damp foot where it has fallen away to the wet rock up to a tide line);
  // painted in the catacombs' linear manner: a frieze of running scroll, then two panels of unequal width (86 and 138) in red-ochre
  // bands with a green inner line: a dove on an olive twig under a festoon; a vine rising from a cup in scrolls with grapes and a
  // second dove; under them a marbled dado. The plaster stands proud: its broken edges lit, a shadow under them; flakes lost here and there.
  { k: 'os_fresco_faded', title: 'Faded fresco register (256): frieze, two unequal panels (dove, vine), dado, soot above, damp foot below', kind: 'wall', paint() {
    const S = 256, im = mkI(S); benchFace(im, { b: 2.3, seed: 81, ys: [10, 44, 90, 132, 170, 214], dir0: 0, pores: 5, jit: 2, lipo: { min: 50, max: 120, step: 3, gaps: 0.3 } });
    const F = field(82, S, 5, 5, 5), Fk = field(83, S, 6, 14, 14), Ft = field(84, S, 4, 6, 2);
    const tide = (x) => 214 + Ft(x, 0) * 7;
    // the losses break the way plaster does, in angular flakes, most of them off an edge (the vault, a band, the damp)
    const inPoly = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
    const flakes = [[[44, 22], [58, 19], [71, 23], [86, 21], [90, 27], [79, 31], [68, 30], [57, 34], [47, 30]],
      [[246, 96], [252, 98], [252, 140], [243, 136], [238, 127], [232, 124], [235, 112], [241, 108]],
      [[134, 178], [141, 170], [152, 168], [161, 171], [170, 170], [168, 178]],
      [[10, 120], [16, 116], [19, 124], [15, 131], [17, 138], [10, 141]],
      [[196, 198], [206, 186], [214, 190], [221, 182], [229, 187], [236, 199], [244, 203], [246, 226], [194, 226]]];
    const lost = (x, y) => flakes.some((pts) => inPoly(x + 0.5, y + 0.5, pts));
    const on = (x, y) => { x = wrap(x, S); y = wrap(y, S); if (y >= tide(x) || y < 5 + Math.round(Ft(x * 2, 7) * 3)) return false; return !lost(x, y); };
    const ground = (x, y) => { const f = F(x * 2, y * 2); if (y < 36) return y < 14 || F(x, y) * 0.6 + f * 0.4 > -0.5 + (y - 14) / 22 ? idx(DT, 2) : idx(DT, 3);                    // soot under the vault
      if (y > 196) return f > 0 ? idx(TG, 1) : idx(DT, 2);                                                                             // the damp stain over the foot
      return f < -0.3 ? idx(DT, 3) : idx(CR, 0); };
    plasterPatch(im, on, ground, { coarse: () => idx(DT, 3), rimP: 0.6 });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (y < tide(x) - 1 && lost(x, y)) lift(im, x, y, -1);                       // the rock in a loss lies back in shadow
    const pt = (x, y, c) => { if (on(x, y) && on(x, y + 1) && on(x - 1, y)) P(im, x, y, c); }, RED = idx(RU, 1), RED2 = idx(RU, 1.6), GRN = idx(GF, 1), GRN2 = idx(GF, 1.6);
    // the frieze: a running scroll between two red lines
    for (let x = 0; x < S; x++) { pt(x, 40, RED); pt(x, 41, RED2); pt(x, 58, RED); pt(x, 59, RED2); const u = (x % 32) / 32, yy = 49 + Math.round(Math.sin(u * Math.PI * 2) * 4); pt(x, yy, RED); pt(x, yy + 1, RED2);
      if (x % 32 === 8) for (let a = 0; a < 10; a++) pt(x + Math.round(Math.cos(a * 0.7) * (4 - a * 0.3)), 45 + Math.round(Math.sin(a * 0.7) * (3 - a * 0.25)), RED);
      if (x % 32 === 24) for (let a = 0; a < 10; a++) pt(x + Math.round(Math.cos(a * 0.7 + 3) * (4 - a * 0.3)), 53 + Math.round(Math.sin(a * 0.7 + 3) * (3 - a * 0.25)), RED); }
    // the panels and the bands between them
    const PAN = [[10, 86], [112, 138]];
    for (const [px, pw] of PAN) { for (let x = px; x < px + pw; x++) { pt(x, 64, RED); pt(x, 65, RED2); pt(x, 178, RED); pt(x, 179, RED2); pt(x, 69, GRN); pt(x, 173, GRN); }
      for (let y = 64; y < 180; y++) { pt(px, y, RED); pt(px + 1, y, RED2); pt(px + pw - 2, y, RED); pt(px + pw - 1, y, RED2); if (y > 68 && y < 174) { pt(px + 5, y, GRN); pt(px + pw - 6, y, GRN); } } }
    for (const bx of [98, 252]) for (let y = 60; y < 182; y++) for (let i = 0; i < 9; i++) pt(bx + i, y, i < 2 || i > 6 ? RED : RED2);
    // panel A: a festoon from the corners, a dove on an olive twig with a sprig in its beak
    for (let x = 20; x < 88; x++) { const u = (x - 20) / 68, y = 76 + Math.round(Math.sin(u * Math.PI) * 14); pt(x, y, GRN); if (x % 5 === 2) { pt(x, y + 1, GRN2); pt(x + 1, y + 1, GRN); pt(x, y - 1, GRN2); } if (x % 17 === 9) { pt(x, y + 2, RED2); pt(x, y + 3, RED); pt(x + 1, y + 3, RED2); } }
    const dx = 44, dy = 130;
    for (let i = 0; i < 26; i++) pt(dx - 6 + i, dy + 9 + Math.round(Math.sin(i * 0.35) * 1.2), idx(OC, 1));
    for (const [i, j] of [[-3, 8], [-4, 7], [2, 10], [3, 11], [14, 8], [15, 7]]) pt(dx + i, dy + j, GRN2);
    glyph(im, dx, dy, ['......ab...', '.....abbcd.', 'aa..abbbb..', 'eabbbbbbb..', '.eeabbbbe..', '..eeeee....', '...f..f....'], { a: idx(LM, 1.4), b: idx(LM, 1.8), c: DP[1], d: idx(OC, 2), e: idx(LM, 0.8), f: idx(OC, 1) });
    for (const [i, j] of [[4, 2], [5, 3], [6, 3]]) pt(dx + i, dy + j, idx(LM, 1));
    for (const [i, j] of [[10, 1], [11, 1], [12, 0], [12, 2], [13, 1], [14, 0]]) pt(dx + i, dy + j, GRN2);
    // panel B: a cup at the foot, a vine rising in scrolls either way, leaves, grapes, a second dove perched facing west
    const vx = 181; for (let j = 0; j < 9; j++) { const hw = j < 2 ? 6 : j < 6 ? 5 - (j - 2) : j < 8 ? 1 : 3; for (let i = -hw; i <= hw; i++) pt(vx + i, 160 + j, idx(OC, i > 0 && j < 6 ? 2 : 1.4)); }
    for (const sx of [-1, 1]) { pt(vx + sx * 7, 161, idx(OC, 1.4)); pt(vx + sx * 7, 162, idx(OC, 1.4)); pt(vx + sx * 6, 163, idx(OC, 1.4)); }
    for (let y = 80; y < 160; y++) { const x = vx + Math.round(Math.sin(y * 0.08) * 4); pt(x, y, idx(OC, 1)); pt(x + 1, y, idx(OC, 1.6)); }
    for (let k = 0; k < 6; k++) { const y0 = 90 + k * 12, sx = k % 2 ? -1 : 1, x0 = vx + Math.round(Math.sin(y0 * 0.08) * 4) + (sx > 0 ? 2 : -1), R0 = 12 + (k % 3) * 3;
      for (let a = 0; a < 260; a++) { const rr = R0 - a * 0.042, t = a * 0.042; pt(x0 + sx * Math.round(R0 - Math.cos(t) * rr), y0 + Math.round(-Math.sin(t) * rr * 0.7), GRN); }
      glyph(im, x0 + sx * (R0 + 2) - 2, y0 + 1, ['.aa.', 'abba', '.ab.'], { a: GRN, b: GRN2 });
      if (k !== 3) glyph(im, x0 + sx * Math.round(R0 * 0.5) - 1, y0 + 4, ['ab.', 'aab', '.a.'], { a: idx(CPP, 1.4), b: idx(CPP, 2) }); }
    glyph(im, 214, 98, ['...ba......', '.dcbba.....', '..bbbba..aa', '..bbbbbbbae', '..ebbbbaee.', '....eeeee..', '....f..f...'], { a: idx(LM, 1.4), b: idx(LM, 1.8), c: DP[1], d: idx(OC, 2), e: idx(LM, 0.8), f: idx(OC, 1) });
    // the dado: a red-ochre wash marbled with darker veins
    for (let y = 182; y < 196; y++) for (let x = 0; x < S; x++) if (on(x, y) && on(x, y + 1)) P(im, x, y, F(x * 3, y * 4) > 0.3 ? idx(RU, 1.4) : idx(RU, 1));
    for (let k = 0; k < 5; k++) { const x0 = k * 53 + 11; for (let i = 0; i < 34; i++) pt(x0 + i, 184 + Math.round(i * 0.25 + Math.sin(i * 0.18 + k * 2) * 2.5), idx(RU, 0.6)); }
    for (let x = 0; x < S; x++) { pt(x, 181, RED); pt(x, 196, RED); }
    // salts blooming on the stain over the tide line; the wet rock under it
    for (let x = 0; x < S; x++) { const t = Math.round(tide(x)); for (let y = t; y < t + 24; y++) lift(im, x, y, y < t + 10 ? -2 : -1); if (hash(x >> 1, 1, 85) < 0.45) { pt(x, t - 3, idx(TG, 2.4)); if (hash(x, 2, 85) < 0.4) pt(x, t - 4, idx(TG, 2)); } }
    return im;
  } },

  // 8. lamp niches: small niches cut in the tufa benches in two staggered rows, 58..70 px apart (four in the tile, never two alike: a
  // round-headed one with its clay lamp left on the sill, unlit; a shallow one empty with its sill broken; a square-headed one with a
  // shard of lamp; one broken out wider, its edges ragged), each black with the soot of years licking up out of it (soot only: no glow)
  { k: 'os_lamp_niches', title: 'Lamp niches: four different soot-black niches in two staggered rows on tufa benches', kind: 'wall', paint() {
    const S = 128, im = mkI(S); benchFace(im, { b: 2.4, seed: 91, ys: [2, 50, 76, 114], coarse: 2, dir0: 1, pores: 5, macro: false, jit: 2.2, lipo: { min: 40, max: 90, step: 3, gaps: 0.3 } });
    const ns = [[14, 44, 'lamp', 13, 16, 34], [82, 46, 'empty', 11, 13, 28], [42, 108, 'shard', 14, 12, 38], [102, 106, 'broken', 17, 16, 30]];
    for (const [x, y, kind, w, h, sh] of ns) { const Fs = field(x * 7 + y, S, 5, 9, 6);                                                        // the soot: as wide as the niche at its head,
      for (let j = 0; j < sh; j++) { const f = j / sh, hw = w / 2 + 1 + f * w * 0.45; for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { const e = Math.abs(i) / hw + Fs(x + i, y - h - j) * 0.35;   // fanning up, fading, in tongues
        if (e > 1 - f * 0.35) continue; lift(im, Math.round(x + w / 2 + i), y - h - j + 2, f < 0.3 && e < 0.7 ? -2 : -1); } } }
    for (const [x, y, kind, w, h] of ns) { const F = field(x * 3 + y, S, 5, 8, 8);
      const inN = (i, j) => { if (kind === 'broken') { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h; return Math.abs(u) + F(x + i, y + j) * 0.25 < 1 - Math.max(0, 0.35 - v) * 1.6; }
        if (kind === 'shard' || j >= w / 2) return true; return Math.hypot(i + 0.5 - w / 2, j + 0.5 - w / 2) <= w / 2; };
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inN(i, j)) P(im, x + i, y - h + j, idx(DP, j < 3 ? 0 : i < 2 ? 2 : 1));
      for (let j = 0; j < h; j++) for (let i = -1; i <= w; i++) { const a = inN(i, j), l = inN(i - 1, j), rr = inN(i + 1, j), up = inN(i, j - 1);
        if (!a && rr) lift(im, x + i, y - h + j, 1); if (!a && l) lift(im, x + i, y - h + j, -1); if (a && !up && j > 0) P(im, x + i, y - h + j, DP[0]); }
      for (let j = 3; j < h; j++) if (inN(0, j)) P(im, x, y - h + j, idx(TF, 1.6));                                                                   // the west reveal in the niche's own dusk
      const sill = kind === 'empty' ? (i) => i < w - 3 : () => true;
      for (let i = -1; i <= w; i++) { if (!sill(i)) { P(im, x + i, y, idx(DP, 1)); continue; } P(im, x + i, y, idx(TF, 3.6)); P(im, x + i, y + 1, idx(TF, 2)); lift(im, x + i, y + 2, -1); }
      if (kind === 'lamp') clayLamp(im, x + 2, y - 4, 2.2);
      if (kind === 'shard') glyph(im, x + 5, y - 2, ['aab.', 'bbbc'], { a: idx(BT, 3), b: idx(BT, 2), c: idx(BT, 1) });
      if (kind === 'broken') for (const [i, j] of [[2, 0], [3, 0], [10, 0], [11, -1], [12, -1]]) { P(im, x + i, y + j, idx(TF, 2.6)); P(im, x + i + 1, y + j, idx(TF, 1.6)); } }
    return im;
  } },

  // 9. pilgrim plaster: the pilgrims' way was plastered in two coats and the plaster has outlived them. It runs on across the tile
  // (the losses are the islands, never the plaster): the fine skin (a warm lime, mottled) broken back in a few angular flakes to the
  // brown coarse coat with its grit, and inside some of those, to the tufa benches. Every edge has its thickness: lit where it faces
  // the light, the coarse rim where the skin broke back, a shadow on what lies under it. A crack runs through it; no writing here
  // (the scratched names are an extra, once).
  { k: 'os_pilgrim_plaster', title: 'Old plaster in two coats over the tufa, broken back in layers: fine skin, coarse coat, rock', kind: 'wall', paint() {
    const S = 256, im = mkI(S); benchFace(im, { b: 2.4, seed: 101, ys: [6, 40, 74, 104, 136, 170, 198, 230], dir0: 1, pores: 5, jit: 2, macro: false });
    const inPoly = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
    const inAny = (x, y, L) => L.some((pts) => [0, S, -S].some((dx) => [0, S, -S].some((dy) => inPoly(x + 0.5 + dx, y + 0.5 + dy, pts))));
    const skin = [[[58, 14], [74, 8], [92, 12], [104, 9], [111, 21], [101, 33], [86, 40], [71, 36], [62, 27]], [[-12, 92], [6, 85], [18, 93], [31, 97], [35, 110], [22, 118], [4, 123], [-10, 112]],
      [[40, 58], [53, 53], [60, 61], [51, 70], [43, 67]], [[112, 70], [124, 66], [133, 74], [127, 80], [116, 79]]];
    const coat = [[[78, 18], [93, 15], [99, 24], [91, 32], [80, 30]], [[0, 98], [13, 95], [21, 104], [14, 112], [2, 110]], [[100, 118], [116, 116], [125, 124], [121, 136], [104, 133]]];
    // the same hand, elsewhere in the 256: each loss turned, stretched or squashed, so no flake comes round twice
    const T = [([x, y]) => [246 - x * 0.9, 130 + y * 1.1], ([x, y]) => [x * 1.2 + 4, 250 - y * 0.85], ([x, y]) => [150 + y * 0.8, 30 + x * 0.6]];
    [[skin, [2, 2, 1]], [coat, [2, 1, 0]]].forEach(([L, k]) => T.forEach((t, q) => { for (let i = 0; i < k[q]; i++) L.push(L[i].map(t)); }));
    const A1 = new Uint8Array(S * S), A2 = new Uint8Array(S * S), bb = new Map();
    for (const pts of [...skin, ...coat]) bb.set(pts, [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))]);
    const inAnyB = (x, y, L) => L.some((pts) => { const [x0, x1, y0, y1] = bb.get(pts); return [0, S, -S].some((dx) => [0, S, -S].some((dy) => { const px = x + 0.5 + dx, py = y + 0.5 + dy; return px >= x0 && px <= x1 && py >= y0 && py <= y1 && inPoly(px, py, pts); })); });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { A1[y * S + x] = inAnyB(x, y, coat) ? 0 : 1; A2[y * S + x] = A1[y * S + x] && !inAnyB(x, y, skin) ? 1 : 0; }
    const m1 = (x, y) => A1[wrap(y, S) * S + wrap(x, S)] === 1, m2 = (x, y) => A2[wrap(y, S) * S + wrap(x, S)] === 1;
    const F = field(102, S, 4, 4, 4), Fm = field(103, S, 12, 12, 12), grit = new Set();
    for (const [x, y] of darts(S, 0, 0, S, S, 3, 104)) if (hash(x, y, 105) < 0.5) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0]].slice(0, 3 + Math.floor(hash(y, x, 106) * 3))) grit.add(wrap(Math.round(x) + i, S) + wrap(Math.round(y) + j, S) * S);
    plasterPatch(im, m1, (x, y) => (grit.has(x + y * S) ? idx(DT, 3) : F(x, y) < -0.3 ? idx(DT, 1) : idx(DT, 2)), { coarse: () => idx(DT, 1), rimP: 0.4 });
    plasterPatch(im, m2, (x, y) => { const f = F(x, y) * 0.6 + Fm(x, y) * 0.4; return f > 0.32 ? idx(CR, 0) : f < -0.42 ? idx(DT, 2) : idx(TG, 1); }, { coarse: () => idx(DT, 3), rimP: 0.7 });
    crack(im, 30, 18, 30, 7, { d: -1 }); crack(im, 86, 52, 18, 8, { d: -1 }); crack(im, 196, 150, 34, 9, { d: -1 }); crack(im, 40, 190, 14, 10, { d: -1 });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (m2(x, y) && !m2(x, y + 1) && hash(x >> 1, y, 107) < 0.35) P(im, x, y, idx(TG, 2));     // salts on the skin's broken foot
    return im;
  } },

  // 10. stone ossuaries stacked as a wall (256): bone-chests of warm grey peperino and browner tufa, 15..18 px tall, stacked in rows
  // 20..22 deep so a dark slot shows over every lid. Each row runs in STACKS of two to four chests; a stack shows the end face of
  // its last chest at either end (the east one lit, the west one in shade), and between stacks a black void with bones in it or a
  // chest turned end-on, its gable pediment to us. Lids overhang their chests by 2 px and throw a shadow line: flat slabs, gabled
  // with corner akroteria, vaulted, one pushed askew on the bones. Fronts: dressed plain, a sunk framed panel, a blank tabula ansata,
  // S-strigils in 3 px flutes, a wreath with ribbons, one cracked open. No rosettes.
  { k: 'os_stone_ossuaries', title: 'Stone ossuaries stacked in rows (256): chests in stacks with end faces, lids of four kinds, six fronts', kind: 'wall', paint() {
    const S = 256, im = mkI(S, HL, 0), PS = [HL[0], HL[1], DT[1], DT[2], CR[0], CR[1], GB[2], CR[2]], PT = [HL[0], HL[1], DT[1], DT[2], TG[1], DT[3], TG[2], CR[1]];
    const r = rng(111), F = field(112, S, 6, 6, 6);
    const box = (pt, x, y, w, ch) => { for (let j = 0; j < ch; j++) for (let i = 0; i < w; i++) { P(im, x + i, y + j, pt(i, j)); tagSet(im, x + i, y + j, 1); } };
    // a chest seen front-on: x, top of lid y, width w (the chest; the lid overhangs 2 either side), lid kind, front kind, end faces
    const chest = (x, y, w, lid, front, R, ends, sd, ch) => { const lh = lid === 'gable' ? 5 : 4, cy = y + lh, b = 4, rr = rng(sd), damp = hash(sd, 9, 117) < 0.4 ? ch - 3 - Math.floor(hash(sd, 8, 117) * 3) : 99;
      box((i, j) => { let t = b + (j === ch - 1 || j === 1 ? -1 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0); if (F(x + i, cy + j) > 0.45 || j >= damp + Math.round(F(x + i, 3) * 2)) t -= 1; return idx(R, t); }, x, cy, w, ch);
      P(im, x + w - 1, cy + 2, idx(R, b + 1)); P(im, x + w - 2, cy + 2, idx(R, b + 1));                                                // a chipped arris catching the light
      if (ends[1]) box((i, j) => idx(R, b + 1 + (j === ch - 1 ? -1 : 0) - (i === 2 ? 0.5 : 0)), x + w, cy, 3, ch);                     // the lit east end face
      if (ends[0]) box((i, j) => idx(R, b - 1.4 + (j === ch - 1 ? -0.6 : 0)), x - 3, cy, 3, ch);                                       // the west end in shade
      const inner = (i0, j0, i1, j1, f) => { for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(x + i, cy + j, i, j); };
      if (front === 'panel') inner(3, 2, w - 4, ch - 3, (px, py, i, j) => P(im, px, py, idx(R, j === 2 || i === w - 4 ? b - 1.4 : j === ch - 3 || i === 3 ? b + 0.7 : b - 0.6)));
      else if (front === 'tabula') { const tw = Math.min(16, w - 12), t0 = Math.floor((w - tw) / 2); inner(t0, 3, t0 + tw - 1, ch - 4, (px, py, i, j) => P(im, px, py, idx(R, j === 3 || i === t0 + tw - 1 ? b + 0.8 : j === ch - 4 || i === t0 ? b - 1 : b + 0.2)));
        for (const [sx, e] of [[t0 - 1, -1], [t0 + tw, 1]]) for (let k = 0; k < 3; k++) { P(im, x + sx + e * k, cy + 3 + Math.floor(ch / 2) - 3 + k, idx(R, e > 0 ? b + 0.6 : b - 1)); P(im, x + sx + e * k, cy + ch - 4 - k, idx(R, b - 1)); } }
      else if (front === 'strigil') { const half = Math.floor((w - 10) / 2), nf = Math.max(2, Math.floor(half / 3));
        for (const side of [-1, 1]) for (let f = 0; f < nf; f++) for (let j = 2; j < ch - 2; j++) { const u = (j - 2) / (ch - 5), off = Math.round(Math.sin(u * Math.PI) * 1.4) * side, x0 = side < 0 ? 2 + f * 3 : w - 3 - nf * 3 + f * 3;
          for (let k = 0; k < 3; k++) P(im, x + x0 + k + off, cy + j, idx(R, k === 0 ? b - 1.2 : k === 2 ? b + 0.8 : b - 0.4)); } 
        inner(half + 2, 3, w - half - 3, ch - 4, (px, py, i, j) => P(im, px, py, idx(R, j === 3 ? b - 1 : j === ch - 4 ? b + 0.6 : b))); }
      else if (front === 'arcade') { const na = Math.max(3, Math.floor((w - 4) / 7)), aw = Math.floor((w - 4) / na);                // a blind arcade cut in the face
        for (let a = 0; a < na; a++) { const ax = x + 2 + a * aw; for (let j = 4; j < ch - 2; j++) { P(im, ax, cy + j, idx(R, b - 1.6)); P(im, ax + 1, cy + j, idx(R, b + 0.6)); }
          for (let i = 1; i < aw - 1; i++) { const d = Math.abs(i - (aw - 1) / 2), ty = cy + 2 + (d > aw / 2 - 1.6 ? 1 : 0); P(im, ax + i, ty, idx(R, b - 1.6)); for (let j = ty + 1; j < ch - 2 + cy; j++) P(im, ax + i, j, idx(R, b - 0.6)); } }
        for (let j = 4; j < ch - 2; j++) P(im, x + 2 + na * aw, cy + j, idx(R, b - 1.6)); }
      else if (front === 'broken') { const hx = x + 6 + Math.floor(rr() * (w - 18)), pts = [[0, 2], [4, 0], [9, 1], [11, 4], [8, 8], [3, 9], [-1, 6]];
        poly(im, pts.map(([u, v]) => [hx + u, cy + 2 + v]), (px, py) => { P(im, px, py, idx(HL, 0)); });
        boneEnd(im, hx + 2, cy + 5, 5, 3, 'ball', BB, 2.4, sd, { crown: false }); longBone(im, hx + 5, cy + 8, 6, 1, BB, 2.2, { crown: false });
        crack(im, hx + 10, cy + 3, ch - 4, sd, { d: -1 }); }
      else { const px = rr() < 0.5 ? x : x + w - 6, py = cy + ch - 4;                                                            // plain: a corner knocked off its foot
        glyph(im, px, py, px === x ? ['s.....', 'dds...', 'ddds..', 'kkkkk.'] : ['.....s', '...sdl', '..sddl', '.kkkkk'], { s: idx(R, b - 1.6), d: idx(R, b - 1), l: idx(R, b + 0.6), k: idx(HL, 0) }); }
      // the lid: overhangs 2 px either side, its shadow on the chest's top row
      const ask = lid === 'askew' ? 4 : 0, lx = x - 2 + ask, lw = w + 4, ly = y - (ask ? 1 : 0);
      for (let i = 0; i < w; i++) P(im, x + i, cy, idx(R, b - 2));
      if (ask) { for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) P(im, x + i, cy - 1 + j, idx(HL, 0)); boneEnd(im, x, cy - 1, 4, 3, 'ball', BB, 2.6, sd, { crown: false }); }
      for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) { const e = Math.min(i, lw - 1 - i);
        if (lid === 'vault' && ((j === 0 && e < 3) || (j === 1 && e < 1))) continue;
        if (lid === 'gable' && j === 0 && e > 2) continue;                                                                       // akroteria stand at the two ends only
        let t = b + (j === lh - 1 ? -1.2 : j === 0 || (lid === 'gable' && j === 1 && e > 2) || (lid === 'vault' && j === 1) ? 1.4 : j === 1 && lid !== 'flat' ? 0.8 : 0.4) + (i === lw - 1 ? 0.6 : i === 0 ? -0.8 : 0);
        P(im, lx + i, ly + j, idx(R, t)); tagSet(im, lx + i, ly + j, 1); }
      if (ends[1]) for (let j = 0; j < lh; j++) for (let i = 0; i < 2; i++) P(im, lx + lw + i, ly + j + 1, idx(R, b + 0.6 - (j === lh - 1 ? 1.6 : 0)));
      return cy + ch; };
    // a chest turned end-on: its end face and over it the gable pediment, with akroteria at the corners and the apex
    const endOn = (x, y, w, R, sd) => { const ch = 12, cy = y + 5, b = 4;
      box((i, j) => idx(R, b - 0.4 + (j === ch - 1 ? -1 : 0) + (i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0)), x, cy, w, ch);
      for (let i = 0; i < w; i++) P(im, x + i, cy, idx(R, b - 2));
      const lx = x - 2, lw = w + 4, mid = (lw - 1) / 2;
      for (let j = 0; j < 5; j++) for (let i = 0; i < lw; i++) { const d = Math.abs(i - mid), top = Math.max(0, 4 - Math.floor((mid - d) / (mid / 4.5)));
        if (j < top && !(d < 1 && j >= 0) && !(d > mid - 1.5 && j >= 3)) continue;
        const rake = j === top; P(im, lx + i, y + j, idx(R, j === 4 ? b - 1.2 : rake ? (i > mid ? b + 1.4 : b - 1) : b - 0.4)); tagSet(im, lx + i, y + j, 1); } };
    const RH = [21, 22, 20, 22, 21, 22, 21, 22, 20, 22, 21, 22], FR = ['plain', 'panel', 'tabula', 'strigil', 'arcade', 'plain', 'panel', 'strigil'];
    let y = 0, nb = 0;
    RH.forEach((H, row) => { const x0 = Math.floor(r() * 40); let x = x0;
      while (x < x0 + S - 12) { const left = x0 + S - x, n = 2 + Math.floor(r() * 3), items = [];
        let run = 0; for (let k = 0; k < n; k++) { const w = 24 + Math.floor(r() * 16); if (run + w + 3 + 7 > left) break; items.push(w); run += w + 1; }
        if (!items.length) { const w = left - 7; if (w >= 16) items.push(w); else break; }
        x += 3;                                                                                                               // the west end face of the stack
        items.forEach((w, k) => { nb++; const sd = row * 37 + nb, R = hash(nb, 3, 113) < 0.35 ? PT : PS, q = hash(nb, 4, 114);
          const lid = nb % 23 === 7 ? 'askew' : q < 0.35 ? 'flat' : q < 0.7 ? 'gable' : 'vault', front = nb % 19 === 5 ? 'broken' : FR[Math.floor(hash(nb, 5, 115) * FR.length)];
          const ch = 10 + Math.floor(hash(nb, 6, 118) * 4), top = y + H - ch - 4 - (lid === 'gable' ? 1 : 0);
          chest(x, top, w, lid, front, R, [k === 0, k === items.length - 1], sd, ch); x += w + 1; });
        x += 3; const gapL = x0 + S - x;
        if (gapL > 40 && r() < 0.25) { const w = 13 + Math.floor(r() * 4); x += 3; endOn(x, y + H - 17, w, hash(x, row, 116) < 0.5 ? PT : PS, row); x += w + 3; }
        else { const g = Math.min(gapL, 4 + Math.floor(r() * 6)); if (g >= 5 && r() < 0.6) boneEnd(im, x + 1, y + H - 7, Math.min(5, g - 1), 4, 'ball', BB, 2, row * 7 + x, { crown: false }); x += g; } }
      y += H; });
    gapShade(im);
    return im;
  } },

  // 11. a fall: the gallery came down and the blocks lie where they dropped: cut blocks of tufa (one face pick-dressed, the soft
  // bedding lenses tilted with each block, a broken face rough) jammed at all angles, the big ones touching, rubble and dust run into
  // the gaps, a black void where two blocks bridge
  { k: 'os_spoil_fall', title: 'A fall of tufa blocks jammed at all angles, rubble and dust in the gaps', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DT, 1.2), r = rng(121);
    const F = field(122, S, 4, 4, 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, F(x, y) > 0.3 ? 2 : F(x, y) < -0.4 ? 0.6 : 1.4));
    for (let k = 0; k < 220; k++) { const x = Math.floor(r() * S), y = Math.floor(r() * S), w = 2 + Math.floor(r() * 3), h = 2 + Math.floor(r() * 2), R = r() < 0.6 ? TF : TG, b = R === TF ? 2.4 : 1.6;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.5 : 0) - (j === h - 1 ? 1 : 0))); lift(im, x, y + h, -1); }
    const blocks = [[18, 16, 36, 22, 0.3], [64, 12, 30, 20, -0.15], [108, 20, 34, 24, 0.12], [38, 50, 28, 18, -0.45], [88, 58, 38, 24, 0.22], [12, 86, 30, 22, -0.12], [56, 92, 26, 16, 0.55], [104, 100, 32, 20, -0.3], [36, 120, 30, 16, 0.05], [72, 124, 18, 12, -0.6], [62, 38, 16, 11, 0.7], [120, 60, 14, 12, -0.4], [80, 92, 14, 10, 0.2], [2, 50, 16, 12, 0.5], [44, 80, 14, 9, -0.2], [118, 84, 12, 9, 0.4]];
    blocks.forEach(([cx, cy, w, h, a], q) => { const ca = Math.cos(a), sa = Math.sin(a), corner = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca], c1 = 2 + (q % 3) * 2, c2 = 3 + ((q + 1) % 3) * 2;
      const pts = [corner(-w / 2 + c1, -h / 2), corner(w / 2 - 1, -h / 2), corner(w / 2, -h / 2 + 2), corner(w / 2, h / 2 - c2), corner(w / 2 - c2 - 2, h / 2), corner(-w / 2, h / 2), corner(-w / 2, -h / 2 + c1)];
      poly(im, pts.map(([x, y]) => [x + 2, y + 2]), (x, y) => P(im, x, y, idx(DT, 0.3)));
      const R = q % 3 === 1 ? TG : TF, b = R === TF ? 3.1 : 2.2, Fb = field(130 + q, S, 3, 3, 3);
      poly(im, pts, (x, y, e) => { const u = (x + 0.5 - cx) * ca + (y + 0.5 - cy) * sa, v = -(x + 0.5 - cx) * sa + (y + 0.5 - cy) * ca;
        let t = b + (Fb(Math.round(u * 0.6), Math.round(v * 2.4)) > 0.38 ? 1 : Fb(Math.round(u * 0.6), Math.round(v * 2.4)) < -0.42 ? -1 : 0);
        if (e.up) t += 1.6; else if (e.rt) t += 1; else if (e.dn || e.lf) t -= 1;
        P(im, x, y, idx(R, t)); });
      for (let m = 0; m < Math.floor(w / 7); m++) { const u = -w / 2 + 4 + m * 6 + (m % 2), v = -h / 2 + 3 + (m % 3), [x, y] = corner(u, v); lift(im, x, y, -2); lift(im, x + 1, y + 1, -2); lift(im, x + 1, y + 2, -1); lift(im, x, y + 2, 1); }
      pores(im, Math.round(cx - w / 3), Math.round(cy - h / 3), Math.round(w * 0.6), Math.round(h * 0.6), 140 + q, 8); });
    for (const [x, y, w, h] of [[48, 33, 5, 3], [94, 82, 6, 3], [120, 2, 4, 3]]) rect(im, x, y, w, h, idx(DP, 0));
    return shade(im, -1);
  } },
];

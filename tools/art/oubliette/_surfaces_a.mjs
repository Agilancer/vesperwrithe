// THE OUBLIETTE: surfaces roster (30 seamless 64 x 64 textures). Painted at true values: the engine darkens the room to a torch's
// pool, so every texture carries a clear structure at the dim end (lit arrises, dark joints, a few pale accents: wet glints, bone,
// salt, moss) and a ladder of at least four values. Wall courses are 8 px (16 px blocks at most; two walls are deliberately larger
// patterns); every stair shows a 16 px rise.
//
// WALLS (10)                                                         floors, ceilings, stairs are in _surfaces_b / _c / _d
//  0 wet_ashlar       Wet dressed ashlar, runnels       8 px running bond in slate stone; vertical runnels with a wet glint, bitten arrises
//  1 rock_hewn        Pick-hewn rock face               no courses: angular facets lit by their plane, strata lines, a seep
//  2 cell_brick       Cell brick, scratched tally       Flemish-bond brick in 8 px courses; tally gates, a count of days, a scratched bell and a doorway
//  3 mossy_rubble     Mossy rubble                      coursed rubble (8 and 16 px stones, ragged corners) with moss on the tops and in the joints
//  4 iron_clinker     Lapped iron plate lining          overlapping 8 px plates riveted in rows, banded every 32 px, rust runs from the heads
//  5 bone_mortar      Bone-and-mortar wall              stacked long bones laid ends-out in mortar, with a skull course twice in the tile
//  6 limestone_bloom  Limestone with salt bloom         16 / 8 px alternate courses, pale; a wavering tide line of efflorescence and spalled pits
//  7 vault_drips      Vault stone, calcite drips        12 / 8 px courses of dark stone; calcite flows from the joints down to a bead
//  8 plaster_peel     Damp plaster peeling              flaking plaster over rough stone, a lit lip on each flake, damp stain and mould
//  9 slate_orthostat  Black slate on edge               slabs set on end, bedding laminations, stepped joints, quartz veins and mica glints
import { Img, idx, hash, E, ST, DP, IR, GR, HL, BN, MI, RU, Tex, courses, paint, vary3, M, P, Gt, rect, hl, vl, canvas, line, blob, glyph, td, pn, fb, rnd, genRows, layout, blk, runnel, crack } from './_surfaces_kit.mjs';

export const WALLS = [
  // 0: slate-blue ashlar, 8 px courses, blocks 14 to 28 wide; wet runnels run down from the joints; arrises bitten
  { k: 'wet_ashlar', title: 'Wet dressed ashlar, runnels', kind: 'wall', paint() {
    const im = canvas(ST, 1), bl = layout(genRows(11, Array(8).fill(8), 14, 28, 6));
    for (const b of bl) {
      const v = hash(b.id, 1, 11), base = v < 0.22 ? 2 : v > 0.78 ? 4 : 3;
      blk(im, b, ST, base, { J: 0, hi: 2, hi2: 1, t: (i, j) => { const n = fb(b.x + i, b.y + j, 5, 5); return n > 0.64 ? 1 : n < 0.34 ? -1 : 0; } });
    }
    // chipped arrises: a corner bitten out of some blocks
    for (const b of bl) { const k = hash(b.id, 2, 71); if (k < 0.4) { const right = k < 0.2, cx = right ? b.x + b.w - 5 : b.x;
      hl(im, cx, b.y, 4, ST[0]); hl(im, cx + (right ? 1 : 0), b.y + 1, 3, ST[1]); hl(im, cx + (right ? 2 : 0), b.y + 2, 2, ST[2]); } }
    // a hairline crack or two
    crack(im, 9, 3, 12, ST[0], 3, { dx: 0, dy: 1, side: 0.5 }); crack(im, 44, 34, 11, ST[0], 7, { dx: 1, dy: 1, side: 0.4 });
    // wet: a pale glint along the lit arris of some blocks, and the runnels
    for (const b of bl) if (hash(b.id, 3, 12) < 0.5) { const gx = b.x + 2 + Math.floor(hash(b.id, 4, 12) * Math.max(1, b.w - 9)); hl(im, gx, b.y, 4, ST[6]); }
    for (const [x, y, len] of [[17, 1, 26], [34, 22, 22], [51, 8, 30], [6, 40, 18], [60, 33, 20]]) {
      for (let j = 0; j < len; j++) { const cx = x + Math.round(Math.sin(j / 7 + x) * 0.6); if (Gt(im, cx, y + j) !== ST[0]) { P(im, cx, y + j, ST[1]); if ((j + 2) % 7 < 3) P(im, cx + 1, y + j, MI[2]); } }
      P(im, x, y + len, MI[2]); P(im, x, y + len + 1, MI[2]);
    }
    return im;
  } },

  // 1: living rock cut by picks: facets lit by the way they face; strata run across; a seep darkens a line
  { k: 'rock_hewn', title: 'Pick-hewn rock face', kind: 'wall', paint() {
    const ROCK = [DP[0], DP[1], DP[2], ST[1], ST[2], ST[3], ST[4], ST[5]];
    const im = new Img(64, 64), S = [], r = rnd(19);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) S.push([(i + 0.5 + (r() - 0.5) * 0.9 + (j & 1 ? 0.5 : 0)) * 12.8, (j + 0.5 + (r() - 0.5) * 0.9) * 16, r() * Math.PI * 2, 0.4 + r() * 0.9]);
    const own = new Int16Array(64 * 64), edge = new Uint8Array(64 * 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      let d1 = 1e9, d2 = 1e9, id = 0;
      for (let s = 0; s < S.length; s++) { let dx = x + 0.5 - S[s][0], dy = y + 0.5 - S[s][1]; dx -= Math.round(dx / 64) * 64; dy -= Math.round(dy / 64) * 64; const d = Math.hypot(dx * 0.62, dy); if (d < d1) { d2 = d1; d1 = d; id = s; } else if (d < d2) d2 = d; }
      own[y * 64 + x] = id; edge[y * 64 + x] = d2 - d1 < 1.1 ? 1 : 0;
    }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const i = y * 64 + x, s = S[own[i]];
      if (edge[i]) { im.d[i] = ROCK[1]; continue; }
      let dx = x + 0.5 - s[0], dy = y + 0.5 - s[1]; dx -= Math.round(dx / 64) * 64; dy -= Math.round(dy / 64) * 64;
      // a plane per facet: its slope direction decides how lit it is, and tone climbs across it in bands
      const lit = Math.cos(s[2] - (-Math.PI / 4)), grade = (dx * Math.cos(s[2]) + dy * Math.sin(s[2])) * 0.09 * s[3];
      let t = 3.6 + lit * 1.5 + grade; im.d[i] = ROCK[Math.max(2, Math.min(7, Math.round(t)))];
    }
    // lit arris where a facet's upper-right neighbour is lower; shadow where it is higher
    const tn = (c) => ROCK.indexOf(c);
    const src = Img.from(im);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = src.d[y * 64 + x]; if (c === ROCK[1]) continue; const up = src.d[M(y - 1) * 64 + x], rt = src.d[y * 64 + M(x + 1)], lf = src.d[y * 64 + M(x - 1)], dn = src.d[M(y + 1) * 64 + x];
      if (up === ROCK[1] || (rt === ROCK[1] && lf !== ROCK[1])) im.d[y * 64 + x] = ROCK[Math.min(7, tn(c) + 1)]; else if (dn === ROCK[1] && up !== ROCK[1]) im.d[y * 64 + x] = ROCK[Math.max(2, tn(c) - 1)]; }
    // strata: bedding planes run across, a lit lip under each
    for (const [y0, ph, amp] of [[9, 1.2, 1.6], [29, 3.1, 1.4], [49, 5.2, 1.8]]) for (let x = 0; x < 64; x++) { const y = Math.round(y0 + Math.sin((x / 64) * Math.PI * 2 * 2 + ph) * amp); P(im, x, y, ROCK[0]); if (x % 5 !== 0) P(im, x, y + 1, ROCK[5]); }
    // a seep: a dark wet line down the rock with a pale glint
    for (let j = 0; j < 30; j++) { const x = 21 + Math.round(Math.sin(j / 5) * 1.3), y = 14 + j; P(im, x, y, ROCK[0]); if ((j + 1) % 7 < 3) P(im, x + 1, y, MI[2]); }
    P(im, 21, 44, MI[2]); P(im, 21, 45, MI[2]);
    // a few chisel strikes: short pale nicks on the lit planes
    for (const [x, y] of [[50, 22], [8, 50], [39, 57]]) { hl(im, x, y, 3, ST[6]); hl(im, x + 1, y + 1, 2, ROCK[3]); }
    return im;
  } },

  // 2: Flemish bond in 8 px courses; soot, burnt headers; scratches of a prisoner's count
  { k: 'cell_brick', title: 'Cell brick, scratched tally', kind: 'wall', paint() {
    const im = canvas(HL, 1), rows = [];
    for (let r = 0; r < 8; r++) rows.push([8, [16, 8, 16, 8, 16], (r % 2) * 12]);
    const bl = layout(rows);
    for (const b of bl) { const v = hash(b.id, 1, 21), base = v < 0.14 ? 2 : v > 0.86 ? 4 : 3, burnt = hash(b.id, 2, 21) < 0.1 && b.w === 8;
      blk(im, b, HL, burnt ? 2 : base, { J: 1, hi: 2, hi2: 0, e: 1, w: 1, lo: 1, t: (i, j) => { const n = fb(b.x + i, b.y + j, 9, 6); return n > 0.68 ? -1 : n < 0.3 ? 1 : 0; } }); }
    // soot rising from the lowest course: a darker veil in clusters
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = fb(x, y, 41, 3); if (n > 0.64 && Gt(im, x, y) !== HL[1]) { const c = Gt(im, x, y), t = HL.indexOf(c); if (t > 1) P(im, x, y, HL[t - 1]); } }
    const S = HL[6], s = (x, y, rows2) => glyph(im, x, y, rows2, { '#': S });
    // tally gates: four strokes and the strike through them
    s(7, 11, '#.#.#.#.|#.#.#.#.|#.#.#.#.|#.#.#.#.|#.#.#.#.'); line(im, 5, 16, 14, 11, S);
    s(36, 20, '#.#.#.#.|#.#.#.#.|#.#.#.#.|#.#.#.#.|#.#.#.#.'); line(im, 34, 25, 43, 20, S);
    s(10, 45, '#.#.#.|#.#.#.|#.#.#.|#.#.#.|#.#.#.');
    s(52, 44, '#.#.#.#.|#.#.#.#.|#.#.#.#.|#.#.#.#.|#.#.#.#.'); line(im, 50, 49, 59, 44, S);
    // a long count of days, a stroke for each
    for (let i = 0; i < 11; i++) { vl(im, 24 + i * 3 - (i > 5 ? 1 : 0), 52, 4, S); }
    line(im, 23, 57, 57, 57, HL[5]);
    // a bell, scratched (the castle's device), small
    glyph(im, 24, 33, '...##...|..#..#..|..#..#..|.#....#.|.#....#.|#......#|########|...##...', { '#': S });
    // a doorway: a round arch with a latch, a prisoner's wish
    glyph(im, 52, 17, '..####..|.#....#.|#......#|#......#|#......#|#.....##|#......#|#......#', { '#': S });
    return im;
  } },

  // 3: rubble laid roughly in 8 and 16 px courses, ragged corners, chinked; moss on the tops and in the joints
  { k: 'mossy_rubble', title: 'Mossy rubble, coursed rough', kind: 'wall', paint() {
    const ROCK = [DP[1], DP[2], DP[3], ST[1], ST[2], ST[3], ST[4]];
    const rows = [...genRows(31, [8], 11, 22, 1), ...genRows(32, [8], 10, 20, 1), ...genRows(33, [16], 8, 16, 1), ...genRows(34, [8], 11, 22, 1), ...genRows(35, [8], 10, 20, 1), ...genRows(36, [16], 9, 17, 1)];
    // (six independent runs: stack-avoidance is not wanted in rubble)
    const bl = layout(rows), im = canvas(ROCK, 0);
    for (const b of bl) {
      const v = hash(b.id, 1, 31), base = v < 0.25 ? 2 : v > 0.75 ? 4 : 3;
      blk(im, b, ROCK, base, { J: 0, mw: 1 + (hash(b.id, 5, 31) < 0.25 ? 1 : 0), hi: 2, hi2: 1, jr: ROCK, t: (i, j) => { const n = fb(b.x + i, b.y + j, 8, 5); return n > 0.66 ? 1 : n < 0.3 ? -1 : 0; } });
      // ragged corners: each stone is bitten out of at two corners
      const k = hash(b.id, 6, 31), cut = (cx, cy, n) => { for (let q = 0; q < n; q++) for (let p = 0; p < n - q; p++) P(im, cx + p, cy + q, ROCK[0]); };
      const fw = b.w - 1, fh = b.h - 1;
      if (k < 0.55) cut(b.x, b.y, 2 + (k < 0.2 ? 1 : 0)); if (hash(b.id, 7, 31) < 0.5) { for (let q = 0; q < 2; q++) for (let p = 0; p < 2 - q; p++) P(im, b.x + fw - 1 - p, b.y + q, ROCK[0]); }
      if (hash(b.id, 8, 31) < 0.45) { for (let q = 0; q < 2; q++) for (let p = 0; p < 2 - q; p++) P(im, b.x + p, b.y + fh - 1 - q, ROCK[0]); }
      if (hash(b.id, 9, 31) < 0.45) { for (let q = 0; q < 2; q++) for (let p = 0; p < 2 - q; p++) P(im, b.x + fw - 1 - p, b.y + fh - 1 - q, ROCK[0]); }
    }
    // moss: on the top of stones (two rows, a ragged run), drooping into the joint, and filling stretches of joint
    for (const b of bl) { if (hash(b.id, 10, 33) > 0.62) continue;
      const w0 = 3 + Math.floor(hash(b.id, 11, 33) * 3), len = Math.min(b.w - 5, 6 + Math.floor(hash(b.id, 12, 33) * 9));
      for (let i = 0; i < len; i++) { const x = b.x + w0 + i, top = i === 0 || i === len - 1 ? 0 : 1 + (hash(i, b.id, 34) < 0.4 ? 1 : 0);
        P(im, x, b.y, GR[3]); if (top >= 1) P(im, x, b.y + 1, GR[2]); if (top >= 2) P(im, x, b.y + 2, GR[2]); }
      // a lit cushion of moss on the right of the run
      hl(im, b.x + w0 + len - 4, b.y, 3, GR[4]); if (hash(b.id, 13, 33) < 0.35) hl(im, b.x + w0 + len - 3, b.y - 1, 2, GR[5]);
      // a tuft that hangs down into the joint above
      P(im, b.x + w0 + 1, b.y - 1, GR[2]); P(im, b.x + w0 + 2, b.y - 1, GR[3]);
    }
    for (const b of bl) if (hash(b.id, 14, 33) < 0.28) { const x0 = b.x + 2 + Math.floor(hash(b.id, 15, 33) * (b.w - 8)); hl(im, x0, b.y + b.h - 1, 5, GR[1]); hl(im, x0 + 1, b.y + b.h - 2, 3, GR[2]); }
    return im;
  } },

  // 4: overlapping plates 8 px high (each lapped over the one below), riveted in a row; a heavy strap band every 32 px; rust runs
  { k: 'iron_clinker', title: 'Lapped iron plate lining', kind: 'wall', paint() {
    const im = canvas(IR, 1);
    const plateRow = (y0, shift, seed) => {
      const ws = [32, 32]; let x0 = shift;
      for (let q = 0; q < 2; q++) { const w = ws[q], xa = x0, v = hash(q, seed, 5) < 0.3 ? -1 : hash(q, seed, 6) > 0.7 ? 1 : 0;
        for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) {
          let t = 3 + v; if (j === 0) t = 4 + v; else if (j === 1) t = 3 + v; else if (j === 5) t = 2 + v; else if (j === 6) t = 1; else if (j === 7) t = 0;
          if (i === w - 1) t = Math.min(t, 1); else if (i === w - 2 && j > 0 && j < 6) t += 1; else if (i === 0 && j > 0 && j < 6) t -= 1;
          P(im, xa + i, y0 + j, idx(IR, t)); }
        // rivets along the plate: a 2 x 2 head with the dark under it
        for (let i = 4; i < w - 3; i += 8) { P(im, xa + i, y0 + 2, IR[3]); P(im, xa + i + 1, y0 + 2, IR[5]); P(im, xa + i, y0 + 3, IR[1]); P(im, xa + i + 1, y0 + 3, IR[2]); P(im, xa + i - 1, y0 + 3, IR[1]); }
        x0 += w; }
    };
    // courses 0..: [plate, plate, plate, band] twice per tile
    let y = 0;
    for (let rep = 0; rep < 2; rep++) {
      for (let k = 0; k < 3; k++) { plateRow(y, (k * 11 + rep * 5) % 64, rep * 3 + k); y += 8; }
      // the band: a strap 8 px tall with a dark edge each side and large studs every 8 px
      for (let j = 0; j < 8; j++) for (let x = 0; x < 64; x++) { let t = j === 0 ? 5 : j === 1 ? 4 : j < 5 ? 3 : j === 5 ? 2 : j === 6 ? 1 : 0; if (j === 7) t = 0; P(im, x, y + j, idx(IR, t)); }
      for (let x = 2; x < 64; x += 8) { rect(im, x, y + 2, 3, 3, IR[4]); P(im, x + 1, y + 2, IR[5]); P(im, x + 2, y + 2, IR[5]); P(im, x, y + 4, IR[2]); P(im, x + 1, y + 4, IR[2]); P(im, x + 2, y + 4, IR[1]); P(im, x + 3, y + 3, IR[0]); P(im, x + 2, y + 5, IR[0]); }
      y += 8;
    }
    // rust: runs below the rivet heads and blooms at the lapped lip
    const r = rnd(5);
    for (let yy = 0; yy < 64; yy += 8) for (let x = 4; x < 64; x += 8) if (r() < 0.55) { const len = 3 + Math.floor(r() * 7), y0 = yy + 4;
      for (let j = 0; j < len; j++) { const t = j < 2 ? 1 : 0; if (Gt(im, x + 1, y0 + j) !== IR[0]) P(im, x + 1, y0 + j, RU[t]); } if (len > 6) { P(im, x + 1, y0 + len, RU[0]); } }
    for (const [x, yy] of [[10, 20], [44, 14], [26, 38], [57, 46], [6, 60]]) { blob(im, x, yy, 'xxx|xxxx|.xx', RU[0]); blob(im, x + 1, yy, 'xx', RU[1]); }
    return im;
  } },

  // 5: long bones stacked ends-out in mortar, two skull courses; pale bone against dark mortar
  { k: 'bone_mortar', title: 'Bone-and-mortar wall', kind: 'wall', paint() {
    const im = canvas(DP, 1), r = rnd(51);
    // courses: B B S B B S B B (8 px each)
    const kinds = 'BBSBBSBB';
    for (let c = 0; c < 8; c++) {
      const y0 = c * 8;
      if (kinds[c] === 'S') {
        // a course of skulls, a hand of mortar between them
        const sk = ['..LLLL..|.LLxxxL.|LLxxxxxs|LxxxxxxS|LkkxxkkS|LkkxxkkS|.xxkkxs.|..xsxs..|...ss...'];
        const xs = c === 2 ? [2, 15, 28, 41, 54] : [8, 21, 34, 47, 60 - 64];
        for (const x of xs) glyph(im, x, y0 - (c === 2 ? 0 : 0), '..LLLL..|.LxxxxL.|LxxxxxxS|LxxxxxxS|LkkxxkkS|LkkxxkkS|.xxkkxxs|..xxxxs.', { L: BN[3], x: BN[2], S: BN[1], s: BN[1], k: DP[0] });
        // teeth below the cheek, set into the mortar
        for (const x of xs) { P(im, x + 2, y0 + 8 - 1, DP[0]); }
        continue;
      }
      // two sub-rows of leg bones, 4 px each
      for (let sub = 0; sub < 2; sub++) {
        const y1 = y0 + sub * 4; let x = Math.floor(r() * 10) + (c * 7 + sub * 9) % 8;
        const total = 64 + x; let first = true;
        while (x < total) {
          const L = 14 + Math.floor(r() * 7), gap = 1 + (r() < 0.3 ? 1 : 0), tone = r() < 0.25 ? 1 : 2;
          for (let i = 0; i < L; i++) {
            const knob = i < 3 || i >= L - 3, hi = i === L - 1 || (i < 3 && i === 1);
            for (let j = 0; j < 4; j++) {
              if (knob) { if ((i === 0 || i === L - 1) && (j === 0 || j === 3)) continue; if ((i === 1 || i === L - 2) && j === 3 && false) continue; }
              else if (j === 0 || j === 3) continue;
              let t = tone; if (j === 0) t = tone + 1; else if (j === 3) t = tone - 1; else if (!knob && j === 2) t = tone - 1;
              if (i === L - 3 && knob && j > 0) t += 0; P(im, x + i, y1 + j, idx(BN, Math.min(3, Math.max(0, t))));
            }
          }
          x += L + gap;
        }
      }
    }
    // a few bones are stained dark with age
    for (let k = 0; k < 6; k++) { const x = Math.floor(r() * 56), y = [8, 12, 24, 28, 44, 52, 56][k % 7]; for (let i = 0; i < 5; i++) { const c = Gt(im, x + i, y + 1); if (BN.includes(c) && BN.indexOf(c) > 0) P(im, x + i, y + 1, BN[BN.indexOf(c) - 1]); } }
    return im;
  } },

  // 6: pale limestone in tall and low courses; a tide line of salt blooms and crumbled pits below it
  { k: 'limestone_bloom', title: 'Limestone with salt bloom', kind: 'wall', paint() {
    const im = canvas(ST, 1), bl = layout(genRows(61, [16, 8, 16, 8, 16], 20, 36, 7));
    for (const b of bl) {
      const v = hash(b.id, 1, 61), base = v < 0.2 ? 3 : v > 0.8 ? 5 : 4;
      blk(im, b, ST, base, { J: 1, mw: 1, hi: 2, hi2: 0, e: 1, w: 1, lo: 1, t: (i, j) => { const n = fb(b.x + i, b.y + j, 6, 4); return n > 0.66 ? 1 : n < 0.3 ? -1 : 0; } });
    }
    // the tide line: crust crowds in a band under a wavering edge, thinning below
    const tide = (x) => 33 + Math.round(2.4 * Math.sin((x / 64) * Math.PI * 4 + 0.7) + 1.6 * Math.sin((x / 64) * Math.PI * 6 + 2));
    const crust = new Uint8Array(64 * 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const d = y - tide(x); if (d < 0 || d > 14) continue; const n = fb(x, y, 71, 6); if (n < 0.78 - d * 0.035 && !(d < 2)) { if (n > 0.43 - d * 0.02) crust[y * 64 + x] = 1; } else if (d < 2 && n < 0.9) crust[y * 64 + x] = 1; }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (!crust[y * 64 + x]) continue; const c = Gt(im, x, y); if (c === ST[1]) continue;
      const above = crust[M(y - 1) * 64 + x], below = crust[M(y + 1) * 64 + x];
      P(im, x, y, !above ? ST[7] : !below ? ST[5] : ST[6]); }
    // spalls: crumbled pits just under the bloom, dark with a lit lower lip
    for (const [x, y] of [[6, 47], [26, 50], [47, 44], [57, 52], [38, 57]]) { blob(im, x, y, 'xxx|xxxx|xxx', ST[2]); hl(im, x, y, 3, ST[1]); hl(im, x + 1, y + 3, 3, ST[6]); }
    // a dull rust-brown stain from an old nail
    for (let j = 0; j < 9; j++) { P(im, 14, 7 + j, RU[0]); if (j < 5) P(im, 15, 8 + j, RU[0]); }
    return im;
  } },

  // 7: dark stone in 12 and 8 px courses; calcite flows hang from the joints, thickening to a bead
  { k: 'vault_drips', title: 'Vault stone, calcite drips', kind: 'wall', paint() {
    const VS = [DP[0], DP[1], DP[2], DP[3], DP[4], DP[5], ST[4], ST[5]];
    const im = canvas(VS, 1), bl = layout(genRows(81, [12, 12, 8, 12, 12, 8], 18, 30, 6));
    for (const b of bl) { const v = hash(b.id, 1, 81), base = v < 0.2 ? 3 : v > 0.8 ? 5 : 4;
      blk(im, b, VS, base, { J: 0, hi: 2, hi2: 1, e: 1, w: 1, lo: 1, t: (i, j) => { const n = fb(b.x + i, b.y + j, 12, 4); return n > 0.68 ? 1 : n < 0.3 ? -1 : 0; } }); }
    // a wet halo where water has run: the stone is darker either side of each flow
    const flows = [[10, 5, 34, 5], [28, 21, 22, 4], [44, 9, 40, 6], [58, 37, 20, 3], [19, 41, 18, 3]];
    for (const [x, y, len, w] of flows) {
      for (let j = -2; j < len + 4; j++) for (let i = -(w >> 1) - 2; i <= (w >> 1) + 2 + 1; i++) { const c = Gt(im, x + i, y + j), t = VS.indexOf(c); if (t > 1 && c !== VS[0]) P(im, x + i, y + j, VS[t - 1]); }
    }
    for (const [x, y, len, w] of flows) {
      for (let j = 0; j < len; j++) {
        const taper = j > len - 6 ? Math.max(1, w - (j - (len - 6))) : w, wob = Math.round(Math.sin(j / 4 + x) * 0.7), x0 = x + wob - (taper >> 1);
        for (let i = 0; i < taper; i++) { const edge = i === 0, lit = i === taper - 1; P(im, x0 + i, y + j, edge ? ST[4] : lit ? ST[7] : ST[5]); }
        if (taper >= 3 && j % 5 === 2) P(im, x0 + 1, y + j, ST[6]);
      }
      // the bead at the foot: a rounded drop, one bright pixel
      const bx = x + Math.round(Math.sin((len - 1) / 4 + x) * 0.7); P(im, bx, y + len, ST[6]); P(im, bx, y + len + 1, MI[2]); P(im, bx - 1, y + len, ST[4]);
    }
    return im;
  } },

  // 8: plaster over rough stone, flaking in plates; each flake has a lit lip and a shadow cast lower-left; damp and mould
  { k: 'plaster_peel', title: 'Damp plaster peeling', kind: 'wall', paint() {
    const im = new Img(64, 64), under = [DP[0], DP[1], DP[2], DP[3], ST[1]];
    // the stone beneath: rough blocks, 8 px
    const bl = layout(genRows(91, Array(8).fill(8), 12, 24, 5));
    const bg = canvas(under, 1); for (const b of bl) blk(bg, b, under, 2 + (hash(b.id, 1, 91) < 0.4 ? 1 : 0), { J: 0, hi: 1, hi2: 0, e: 0, w: 1, lo: 1 });
    const mask = new Uint8Array(64 * 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = fb(x, y, 93, 3) * 0.75 + pn(x, y, 12, 12, 95) * 0.25; mask[y * 64 + x] = n < 0.56 ? 1 : 0; }
    const pl = (x, y) => mask[M(y) * 64 + M(x)];
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      if (!pl(x, y)) { // bare stone: shadow just under (and left of) a flake
        let c = bg.d[y * 64 + x]; if (pl(x, y - 1) || pl(x + 1, y - 1)) c = DP[0]; im.d[y * 64 + x] = c; continue; }
      let t = 5; const n = pn(x, y, 6, 6, 97); if (n > 0.62) t = 6; else if (n < 0.36) t = 4;
      const damp = fb(x, y, 99, 3) > 0.62 && y > 20; if (damp) t -= 1;
      if (!pl(x, y - 1)) t = 7; else if (!pl(x + 1, y)) t = Math.max(t, 6); else if (!pl(x, y + 1)) t = 3; else if (!pl(x - 1, y)) t = Math.min(t, 4);
      im.d[y * 64 + x] = ST[t];
    }
    // plaster cracks
    crack(im, 5, 6, 13, ST[2], 14, { dx: 1, dy: 1, side: 0.5 }); crack(im, 40, 28, 16, ST[2], 18, { dx: 0, dy: 1, side: 0.5 }); crack(im, 22, 48, 12, ST[2], 22, { dx: 1, dy: 0, side: 0.5 });
    // mould: dark green clusters in the damp, low in the tile
    for (const [x, y] of [[8, 50], [30, 38], [50, 56], [14, 30], [54, 24]]) { const c = Gt(im, x, y); if (ST.includes(c) && ST.indexOf(c) >= 3) { blob(im, x, y, '.xx.|xxxx|xxx.', GR[2]); blob(im, x + 1, y, 'xx', GR[3]); } }
    return im;
  } },

  // 9: slabs of black slate set on edge in two ranks, 32 px tall; hand-cut stepped joints; bedding laminations; quartz and mica
  { k: 'slate_orthostat', title: 'Black slate on edge', kind: 'wall', paint() {
    const im = canvas(IR, 0), rows = [[32, [14, 12, 16, 10, 12], 0], [32, [11, 17, 13, 9, 14], 6]], bl = layout(rows);
    for (const b of bl) {
      const v = hash(b.id, 1, 5), base = v < 0.3 ? 2 : 3;
      for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
        let x = b.x + i, y = b.y + j;
        // the joint at the right and the foot, stepped by hand
        const stepR = Math.round(hash(b.id, j >> 3, 9) * 1.6), stepB = Math.round(hash(b.id, i >> 3, 10) * 1.6);
        if (i >= b.w - 1 - (stepR > 0 && (j >> 2) % 2 ? 1 : 0) || j >= b.h - 1 - (stepB > 0 && (i >> 2) % 2 ? 1 : 0)) { P(im, x, y, IR[0]); continue; }
        let t = base;
        // bedding: a dark line then a lit one every 5 to 7 px (the stone splits along them)
        const lam = (j + b.id * 3) % 6; if (lam === 0) t = base - 1; else if (lam === 1) t = base + 1;
        if (j === 0) t = base + 2; else if (i === b.w - 2) t += 1; else if (i === 0) t -= 1;
        P(im, x, y, idx(IR, t));
      }
    }
    // quartz veins: a thin pale line crossing a slab
    line(im, 17, 6, 24, 19, ST[5]); line(im, 18, 6, 25, 19, ST[3]);
    line(im, 44, 46, 51, 39, ST[5]); line(im, 44, 47, 51, 40, ST[3]);
    // mica glints on a few laminations
    for (const [x, y] of [[4, 11], [31, 15], [40, 25], [8, 45], [56, 52], [26, 56], [60, 8]]) { hl(im, x, y, 3, IR[5]); P(im, x + 3, y, IR[4]); }
    // a pitted patch where a slab has weathered
    for (const [x, y] of [[30, 41], [53, 20]]) blob(im, x, y, '.xx.|xxxx|xxx.', IR[1]);
    return im;
  } },
];

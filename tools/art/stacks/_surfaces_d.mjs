// The Long Library's surfaces, part D: ceilings (coffers, painted vault, iron and glass, gallery soffit, strapwork plaster, sooted beams) and stairs.
import { mkI, P, G, rect, box, line, disc, glyph, book, BOOKS, idx, lift, field, WD, BZ, WX, IR, HL, GR, LE, ST, DP, CP, LN, SK, GL, CL, rng, hash, E, Img } from './_surfaces_kit.mjs';
const S = 128;
const steps = (fn) => { for (let n = 0; n < 4; n++) fn(n * 16, n); };
export const CEIL = [
  // 25. a coffered ceiling: four deep coffers in stepped mouldings, each with its own boss (rose, star, open book, bell)
  { k: 'coffered_bosses', title: 'Oak coffers with four different bosses', kind: 'ceiling', paint() {
    const im = mkI(S, WD, 2);
    for (let py = 0; py < 2; py++) for (let px = 0; px < 2; px++) { const x0 = px * 64, y0 = py * 64, n = py * 2 + px, cx = x0 + 32, cy = y0 + 32;
      box(im, x0 + 2, y0 + 2, 60, 60, WD, 4, { hi: 1, lo: -1, e: 0, w: 0 });
      box(im, x0 + 6, y0 + 6, 52, 52, WD, 1, { hi: -1, lo: 1, e: 1, w: -1 });
      box(im, x0 + 9, y0 + 9, 46, 46, WD, 3, { hi: 1, lo: -1, e: 0, w: 0 });
      box(im, x0 + 13, y0 + 13, 38, 38, WD, 0, { hi: 0, lo: 1, e: 1, w: 0 });
      for (let i = 14; i < 50; i += 6) for (let j = 14; j < 50; j++) P(im, x0 + i, y0 + j, WD[1]);
      if (n === 0) { for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4; disc(im, Math.round(cx + Math.cos(an) * 9), Math.round(cy + Math.sin(an) * 9), 4, WD, 4); } disc(im, cx, cy, 7, BZ, 3); disc(im, cx, cy, 3, BZ, 5); }
      else if (n === 1) { for (let t = -13; t <= 13; t++) { const w = Math.max(1, 3 - Math.floor(Math.abs(t) / 5)); for (let u = -w; u <= w; u++) { P(im, cx + t, cy + u, BZ[3 + (u < 0 ? 1 : 0)]); P(im, cx + u, cy + t, BZ[3 + (u < 0 ? 1 : 0)]); } } for (let t = -8; t <= 8; t++) { P(im, cx + t, cy + t, BZ[4]); P(im, cx + t, cy - t, BZ[3]); } disc(im, cx, cy, 4, BZ, 4); }
      else if (n === 2) { for (let j = 0; j < 16; j++) for (let i = 0; i < 28; i++) { const m = Math.abs(i - 13.5); let c = m < 1 ? WD[0] : (i === 0 || j === 0 ? WX[2] : (i === 27 || j === 15 ? WX[0] : WX[1])); if (m > 2 && j > 2 && j < 13 && j % 3 === 0 && i > 2 && i < 25) c = IR[3]; P(im, cx - 14 + i, cy - 8 + j + Math.floor(m * 0.15), c); } }
      else { glyph(im, cx - 5, cy - 6, '..aab..|.aabbc.|.abbcc.|.abbcc.|aabbccd|abbbccd|dddddd.|...ee..', { a: BZ[6], b: BZ[5], c: BZ[4], d: BZ[3], e: BZ[2] }); for (let t = 0; t < 14; t++) { P(im, cx - 7 + t, cy + 6, BZ[3]); } disc(im, cx, cy + 12, 2, BZ, 4); }
    }
    return im;
  } },
  // 26. painted night vault: plaster deep blue, a thin gilt ecliptic, constellations as lines between star-crosses
  { k: 'celestial_vault', title: 'Painted night sky with constellations', kind: 'ceiling', paint() {
    const im = mkI(S, SK, 2), F = field(26, S, 4, 2), rnd = rng(26);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(SK, f > 0.3 ? 3 : f > -0.1 ? 2 : 1)); }
    // a gilt ecliptic band that wraps once
    for (let x = 0; x < S; x++) { const y = Math.round(64 + Math.sin(x / S * 6.2832) * 22); for (let k = 0; k < 2; k++) P(im, x, y + k, BZ[3 + k]); if (x % 16 < 2) for (let k = -3; k < 5; k++) P(im, x, y + k, BZ[4]); }
    const cons = [[[8, 12], [24, 6], [40, 18], [34, 34], [14, 30]], [[70, 10], [92, 14], [108, 6], [100, 30], [80, 36]], [[10, 92], [30, 100], [48, 90], [58, 112], [28, 118]], [[78, 94], [96, 104], [118, 92], [112, 118]]];
    for (const pts of cons) { for (let k = 0; k + 1 < pts.length; k++) { const [a, b] = [pts[k], pts[k + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = 3; t < L - 2; t += 1) if (Math.floor(t / 3) % 2 === 0) P(im, Math.round(a[0] + (b[0] - a[0]) * t / L), Math.round(a[1] + (b[1] - a[1]) * t / L), SK[5]); }
      for (const [x, y] of pts) { P(im, x, y, WX[2]); P(im, x - 1, y, WX[1]); P(im, x + 1, y, WX[1]); P(im, x, y - 1, WX[1]); P(im, x, y + 1, WX[0]); } }
    for (let k = 0; k < 20; k++) { const x = Math.floor(rnd() * S), y = Math.floor(rnd() * S); if (G(im, x, y) !== WX[2] && Math.abs(y - 64 - Math.sin(x / S * 6.2832) * 22) > 5) { P(im, x, y, SK[7]); P(im, x + 1, y, SK[6]); P(im, x, y + 1, SK[6]); } }
    return im;
  } },
  // 27. iron-and-glass skylight: cast-iron frame with riveted ribs, glazed lights with astragals, a sheen on the glass, a vent flap
  { k: 'skylight_iron_glass', title: 'Iron skylight, astragals and sheen', kind: 'ceiling', paint() {
    const im = mkI(S, IR, 2);
    for (const px of [0, 64]) for (const py of [0, 64]) { const x0 = px + 5, y0 = py + 5, w = 54, h = 54;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = i + j * 0.6; let t = 2 + Math.floor(((i * 0.7 + j * 0.9) % 21) / 7); if (i < 1 || j < 1) t = 1; if (i > w - 3 || j > h - 3) t = 1; P(im, x0 + i, y0 + j, idx(GL, t)); }
      for (const ax of [18, 36]) for (let j = 0; j < h; j++) { P(im, x0 + ax, y0 + j, IR[4]); P(im, x0 + ax + 1, y0 + j, IR[2]); }
      for (const ay of [18, 36]) for (let i = 0; i < w; i++) { P(im, x0 + i, y0 + ay, IR[4]); P(im, x0 + i, y0 + ay + 1, IR[2]); }
      const so = (px / 64 + py / 32) * 9; for (let k = 0; k < 14; k++) { P(im, x0 + 4 + so + k, y0 + 12 + (px ? 22 : 0) - Math.floor(k / 2), GL[5]); } if (px && py) { for (let j = 3; j < 15; j++) for (let i = 22; i < 32; i++) P(im, x0 + i, y0 + 20 + j - 3, idx(IR, j === 3 ? 4 : 2 + (i > 30 ? 1 : 0))); }
    }
    for (let k = 0; k < S; k += 8) for (const ry of [0, 1, 62, 63, 64, 65, 126, 127]) { P(im, k, ry, k % 16 ? IR[3] : IR[4]); } for (let y = 0; y < S; y++) for (const rx of [0, 1, 62, 63, 64, 65, 126, 127]) P(im, rx, y, IR[y % 2 ? 3 : 4]);
    for (const px of [2, 64, 66]) for (const py of [2, 64, 66]) { P(im, px, py, BZ[5]); P(im, px + 1, py, BZ[3]); }
    return im;
  } },
  // 28. the underside of a gallery: deep oak joists across, boards between, iron straps and lamp hooks with a ring
  { k: 'gallery_soffit', title: 'Gallery soffit: joists, boards, lamp hooks', kind: 'ceiling', paint() {
    const im = mkI(S, WD, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const row = Math.floor(x / 9); P(im, x, y, idx(WD, (x % 9 === 0 ? 0 : 2) + (hash(row, Math.floor(y / 40), 3) < 0.3 ? 1 : 0))); }
    for (const jy of [10, 74]) { for (let y = jy; y < jy + 16; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(WD, y === jy ? 4 : y === jy + 15 ? 0 : y < jy + 4 ? 3 : 2 - (y > jy + 11 ? 1 : 0))); for (let x = 5; x < S; x += 27) { rect(im, x, jy + 5, 14, 6, IR[3]); rect(im, x, jy + 5, 14, 1, IR[5]); P(im, x + 2, jy + 8, IR[1]); P(im, x + 11, jy + 8, IR[1]); } }
    for (const [hx, hy] of [[30, 42], [94, 106]]) { rect(im, hx - 1, hy, 3, 5, IR[3]); P(im, hx - 1, hy + 5, IR[2]); for (let t = 0; t < 7; t++) { P(im, hx + Math.round(Math.sin(t / 6 * 3.14) * 4), hy + 5 + t, IR[4]); } for (let t = 0; t < 12; t++) P(im, hx + 4 - Math.round(Math.sin(t / 11 * 3.14) * 4 * 0 ) , hy + 11 + (t % 6) - 3 + 0, IR[2]); }
    return im;
  } },
  // 29. Jacobean strapwork in plaster: octagons sharing sides, squares at the corners; every octagon filled differently, bosses at the knots
  { k: 'plaster_strapwork', title: 'Plaster strapwork of octagons and squares', kind: 'ceiling', paint() {
    const im = mkI(S, HL, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(HL, 4 + (hash(x >> 3, y >> 3, 2) < 0.14 ? -1 : 0)));
    const a = 13.25, A = 32, rib = (x0, y0, x1, y1) => { line(im, x0 - 1, y0 + 1, x1 - 1, y1 + 1, HL[2]); line(im, x0, y0, x1, y1, HL[6]); line(im, x0 + 1, y0, x1 + 1, y1, HL[6]); line(im, x0 + 1, y0 - 1, x1 + 1, y1 - 1, HL[7]); };
    const cs = [[32, 32], [96, 32], [32, 96], [96, 96]];
    cs.forEach(([cx, cy], n) => {
      const v = [[a, -A], [A, -a], [A, a], [a, A], [-a, A], [-A, a], [-A, -a], [-a, -A]];
      for (let k = 0; k < 8; k++) rib(Math.round(cx + v[k][0]), Math.round(cy + v[k][1]), Math.round(cx + v[(k + 1) % 8][0]), Math.round(cy + v[(k + 1) % 8][1]));
      // fillings
      if (n === 0) { for (let r = 0; r < 8; r++) { const an = r * Math.PI / 4; disc(im, Math.round(cx + Math.cos(an) * 12), Math.round(cy + Math.sin(an) * 12), 4, HL, 5); } disc(im, cx, cy, 6, BZ, 3); }
      else if (n === 1) { for (let t = -17; t <= 17; t++) { P(im, cx + t, cy, HL[6]); P(im, cx, cy + t, HL[6]); P(im, cx + t, cy + 1, HL[3]); P(im, cx + 1, cy + t, HL[7]); } for (const [dx, dy] of [[-11, -11], [11, -11], [-11, 11], [11, 11]]) disc(im, cx + dx, cy + dy, 4, HL, 5); disc(im, cx, cy, 4, BZ, 4); }
      else if (n === 2) { for (let j = -7; j <= 7; j++) for (let i = -14; i <= 14; i++) if (Math.abs(i) + Math.abs(j) * 1.6 < 15) P(im, cx + i, cy + j, i === 0 ? HL[2] : (Math.abs(i) + Math.abs(j) * 1.6 > 13 ? HL[6] : (i > 0 ? HL[5] : HL[4]))); disc(im, cx, cy, 3, BZ, 4); }
      else { for (let k = 0; k < 4; k++) { const r = 20 - k * 4; for (let q = 0; q < 8; q++) { const an = q * Math.PI / 4 + k * 0.4; } disc(im, cx, cy, r - 6 > 2 ? r - 6 : 3, HL, 3 + (k % 2 ? 2 : 3)); } disc(im, cx, cy, 5, BZ, 4); glyph(im, cx - 2, cy - 3, '.aa.|abbc|abbc|.bc.', { a: BZ[6], b: BZ[5], c: BZ[3] }); }
    });
    for (const [x, y] of [[0, 0], [64, 0], [0, 64], [64, 64]]) { disc(im, x, y, 5, HL, 6); disc(im, x, y, 2, BZ, 4); } // the squares' bosses at the knots
    return im;
  } },
  // 30. heavy beams in a grid, the plaster between soot-dark from the lamps, hooks and a hanging chain at the crossings
  { k: 'sooted_beam_grid', title: 'Beam grid, lamp-black plaster, hooks and chains', kind: 'ceiling', paint() {
    const im = mkI(S, HL, 1), F = field(30, S, 4, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(HL, f > 0.35 ? 2 : f > -0.2 ? 1 : 0)); }
    for (const b of [4, 68]) { for (let k = 0; k < 14; k++) for (let x = 0; x < S; x++) P(im, x, b + k, idx(WD, k === 0 ? 4 : k === 13 ? 0 : k < 4 ? 3 : 2 - (k > 10 ? 1 : 0))); for (let k = 0; k < 14; k++) for (let y = 0; y < S; y++) { const x = b + k; P(im, x, y, idx(WD, k === 0 ? 2 : k === 13 ? 3 : k < 4 ? 3 : 2 - (k > 10 ? 1 : 0) + (k === 12 ? 2 : 0))); } }
    for (const [hx, hy] of [[11, 11], [75, 75], [75, 11], [11, 75]]) { rect(im, hx - 1, hy - 1, 3, 3, IR[3]); P(im, hx, hy - 1, IR[5]); }
    for (const [hx, hy] of [[11, 11], [75, 75]]) for (let t = 0; t < 14; t++) { const yy = hy + 2 + t; if (t % 2) P(im, hx, yy, IR[3]); else { P(im, hx - 1, yy, IR[3]); P(im, hx, yy, IR[5]); P(im, hx + 1, yy, IR[2]); } }
    for (const y of [40, 104]) for (let x = 0; x < S; x += 8) if (x % 64 > 20 || x % 64 < 0) P(im, x, y, WD[1]);
    return im;
  } },
];
export const STAIRS = [
  // 31. spiral-stair treads: cast iron, a pierced leaf-and-circle plate, open risers showing the stacks beneath
  { k: 'stair_spiral_iron', title: 'Cast-iron spiral treads, pierced, open risers', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j < 8) { c = idx(IR, j === 0 ? 5 : j < 7 ? 3 : 1); const cx = (x + n * 5) % 16; if (j >= 2 && j <= 5 && cx >= 4 && cx <= 11 && Math.hypot(cx - 7.5, j - 3.5) < 3.3) c = DP[0]; else if (j === 7) c = IR[1]; if (x % 16 === 0 && j > 0) c = IR[1]; }
      else if (j < 15) { c = idx(DP, j < 10 ? 1 : 2); if (x % 10 < 2 && j > 8) c = idx(IR, 2 + (j > 12 ? -1 : 0)); const bk = Math.floor((x + n * 11) / 3); if (j > 10 && hash(bk, n, 5) < 0.6 && x % 10 >= 2) c = [LE[1], GR[1], WD[1], ST[2]][Math.floor(hash(bk, n, 6) * 4)]; }
      else c = IR[1]; P(im, x, y0 + j, c); }
      for (let x = 4 + n * 3; x < 64; x += 16) { P(im, x, y0 + 7, BZ[4]); P(im, x + 1, y0 + 7, BZ[3]); } });
    return im;
  } },
  // 32. a ladder-stair: steep, open; deep oak treads with a brass grip strip and a worn dip; risers are only the dark gap and the back brace
  { k: 'stair_ladder_open', title: 'Steep ladder-stair, open risers', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j < 9) { const dip = Math.abs(x - 32) < 14 ? 1 : 0; c = idx(WD, j === 0 ? 5 : j < 7 ? 4 - dip + ((x + n * 13) % 21 === 0 ? -1 : 0) : j === 7 ? 2 : 1); if (j === 1 || j === 2) c = idx(WD, 5 - (j === 2 ? 1 : 0)); if (j === 3 && x % 9 === (n * 4) % 9) c = WD[3]; }
      else if (j < 15) c = idx(DP, j < 11 ? 0 : 1); else c = WD[0];
      if (j === 9 && x > 3) c = WD[1]; if (j >= 9 && j < 15 && (x < 3 || x > 60)) c = WD[3]; P(im, x, y0 + j, c); }
      for (let x = 6; x < 62; x += 3) if (x % 6 === 0) { P(im, x, y0 + 5, BZ[4]); } for (let x = 6; x < 62; x++) if (x < 14 || x > 49) P(im, x, y0 + 6, BZ[3]); });
    return im;
  } },
  // 33. gallery steps: oak treads with a bronze nosing, risers panelled in raised oak, a worn path up the middle
  { k: 'stair_gallery_oak', title: 'Oak gallery steps, bronze nosing, raised risers', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j < 6) { const worn = Math.abs(x - 30 - n * 2) < 11; c = idx(WD, (j === 0 ? 5 : 4) - (worn && j > 1 ? 1 : 0) + ((x * 2 + j * 7 + n) % 29 === 0 ? -1 : 0)); }
      else if (j === 6) c = BZ[5]; else if (j === 7) c = BZ[3];
      else if (j === 8) c = WD[0];
      else if (j === 15) c = WD[1]; else { const px = (x + 4) % 28; const pan = px > 1 && px < 26 && j > 9 && j < 14; c = pan ? idx(WD, j === 10 ? 2 : j === 13 ? 4 : 3) : idx(WD, 2); }
      P(im, x, y0 + j, c); } });
    return im;
  } },
  // 34. a runner on oak steps: oxblood carpet down the middle, held at every riser by a brass rod with end knobs
  { k: 'stair_carpet_rods', title: 'Oak steps with a runner held by brass rods', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { const car = x >= 14 && x < 50; let c;
      if (j < 7) c = car ? (x < 17 || x > 46 ? idx(BZ, 3) : (x < 19 || x > 44 ? CP[1] : idx(CP, j === 0 ? 3 : 2))) : idx(WD, j === 0 ? 5 : 4 - (j > 5 ? 1 : 0));
      else if (j === 7) c = car ? CP[0] : WD[1];
      else if (j < 14) c = car ? (x < 17 || x > 46 ? BZ[2] : idx(CP, j < 9 ? 1 : 2)) : idx(WD, 2);
      else if (j === 14) c = WD[0]; else c = WD[1];
      if (j === 13 && x >= 10 && x < 54) c = x < 12 || x > 51 ? BZ[6] : (x % 7 === 0 ? BZ[3] : BZ[5]); if (j === 14 && x >= 12 && x < 52) c = BZ[2];
      P(im, x, y0 + j, c); } });
    return im;
  } },
  // 35. book-risers: stone treads whose risers are faced with a row of folio spines, an old library's own stair
  { k: 'stair_book_risers', title: 'Stone treads over risers faced with book spines', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j < 6) c = idx(ST, j === 0 ? 6 : j < 4 ? 5 : 4); else if (j === 6) c = ST[2]; else c = WD[0];
      P(im, x, y0 + j, c); }
      for (let j = 7; j < 16; j++) for (let x = 0; x < 64; x++) P(im, x, y0 + j, WD[1]);
      let x = (n * 7) % 5; const r = rng(35 + n); while (x < 62) { const w = 3 + Math.floor(r() * 3), h = 6 + Math.floor(r() * 3), c = BOOKS[Math.floor(r() * BOOKS.length)];
        // spines seen end-on from the stair side: a book lying on its side, h px tall
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y0 + 15 - j, idx(c.R, c.b + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (j === h - 1 ? 1 : 0)));
        if (w >= 4 && h >= 7) { P(im, x + 1, y0 + 15 - 2, BZ[4]); P(im, x + w - 2, y0 + 15 - 2, BZ[5]); } x += w; } });
    return im;
  } },
  // 36. worn sandstone steps with a trail of ink: prints of a boot up the flight, one per step
  { k: 'stair_inked_stone', title: 'Worn stone steps with an ink-footprint trail', kind: 'stair', paint() {
    const im = new Img(64, 64);
    steps((y0, n) => { for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) { let c;
      if (j < 7) { const dip = Math.abs(x - 28 - n * 4) < 12 ? 1 : 0; c = idx(HL, (j === 0 ? 7 : j < 3 ? 6 : 5) - dip - (hash(x >> 2, n, j) < 0.1 ? 1 : 0)); }
      else if (j === 7) c = HL[2]; else if (j === 15) c = HL[3]; else c = idx(HL, 4 - (j > 12 ? 1 : 0));
      P(im, x, y0 + j, c); }
      const fx = 20 + (n % 2 ? 12 : 0) + n * 3; // a boot print: heel and sole
      for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) P(im, fx + i, y0 + 1 + j, i === 0 ? SK[1] : SK[2]);
      for (let i = 0; i < 4; i++) P(im, fx + i, y0 + 6, SK[2]); rect(im, fx, y0 + 0, 4, 1, SK[1]);
      for (let k = 0; k < 3; k++) P(im, fx + 6 + k * 2, y0 + 3 + (k % 2), SK[2]); });
    return im;
  } },
];

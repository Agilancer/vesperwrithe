// Rookeries surfaces, part C: eight floors: mud lane, plank deck, felt roof, trodden straw, worn boards, shingle walk, stepping flags, rag rug.
//  rk_lane_mud | rk_plank_deck | rk_felt_roof | rk_earth_straw | rk_worn_boards | rk_shingle_walk | rk_flags_dirt | rk_rag_rug
import { P, G, idx, hash, mkI, lift, shade, field, SIL, FELT, MUD, STN, SHING, ROPE, TIN, MOSS, DK, E, Z, fit, plank, nail, clump } from './_surfaces_kit.mjs';

const rnd = (a, b, s) => hash(a, b, s);
// a lens (flat water): w x h, ellipse, rim darker, a thin moon sheen on its upper-right
const puddle = (im, cx, cy, w, h, seed) => { for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) { const d = (i * i) / (w * w) + (j * j) / (h * h); if (d > 1) continue; let t = d > 0.72 ? 1.2 : 2.0; if (j === -h + 1 && i > 0 && i < w * 0.7 && d < 0.8) t = 3.2; P(im, cx + i, cy + j, idx(E.water, t)); } for (let j = -h - 1; j <= h + 1; j++) for (let i = -w - 1; i <= w + 1; i++) { const d = (i * i) / ((w + 1) * (w + 1)) + (j * j) / ((h + 1) * (h + 1)); const d0 = (i * i) / (w * w) + (j * j) / (h * h); if (d <= 1 && d0 > 1) P(im, cx + i, cy + j, idx(MUD, 2.2)); } };

export const PART_C = [
  // 17. a gutter-mud lane: packed dirt in three close browns, lumps 4 to 8 px (lit top-right, dark under), two cart ruts that wander a step or two as they go, dark flat puddles in the ruts.
  { k: 'rk_lane_mud', title: 'Packed gutter mud with ruts, lumps and puddles', kind: 'floor', paint() {
    const S = 128, im = mkI(S, MUD, 4.4);
    for (let n = 0; n < 60; n++) { const w = 4 + Math.floor(rnd(n, 1, 201) * 5), h = 2 + Math.floor(rnd(n, 2, 201) * 2), x = Math.floor(rnd(n, 3, 201) * S), y = Math.floor(rnd(n, 4, 201) * S), t = 4.4 + (rnd(n, 5, 201) < 0.5 ? 0.8 : -0.7);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; P(im, x + i, y + j, idx(MUD, t + (j === 0 ? 0.8 : 0) + (j === h - 1 ? -0.9 : 0) + (i === w - 1 ? 0.4 : 0))); } }
    for (const ry of [30, 92]) for (let x = 0; x < S; x++) { const wob = Math.round(Math.sin(((x + ry) / S) * Math.PI * 4) * 1.5); for (let j = 0; j < 6; j++) P(im, x, ry + wob + j, idx(MUD, j === 0 ? 2.6 : j === 5 ? 5.6 : j < 3 ? 2.2 : 3.0)); }
    puddle(im, 24, 33, 14, 2, 1); puddle(im, 96, 95, 18, 2, 2); puddle(im, 62, 66, 7, 1, 3);
    return im;
  } },
  // 18. a plank deck: boards 10 to 12 high laid lengthwise with a dark gap between, butts staggered over the joists (a pair of nails at each butt and one pair per joist, joists 32 apart),
  //     each board its own grey step, a cupped board now and then lighter on its lit edge.
  { k: 'rk_plank_deck', title: 'Silvered plank deck on joists, nails at the butts', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SIL, 3), hs = fit(S, [10, 11, 10, 12, 10, 11, 10, 12, 10, 12], 3); let y = 0;
    hs.forEach((h, r) => { const ws = fit(S, (k, q) => 44 + Math.floor(q * 40), 220 + r); let x = Math.floor(rnd(r, 1, 211) * 60);
      ws.forEach((w, n) => { plank(im, x, y, w, h, SIL, 3.1 + (rnd(r, n, 212) - 0.5) * 1.3, { vert: false, seed: r * 9 + n, joint: 1.8, knot: rnd(r, n, 213) < 0.2 ? [3, 8 + Math.floor(rnd(r, n, 214) * Math.max(1, w - 18))] : null });
        for (let j = 0; j < h; j++) P(im, x, y + j, idx(SIL, 0.8)); nail(im, x + 3, y + 3, SIL, 2.6); nail(im, x + 3, y + h - 4, SIL, 2.6);
        for (let jx = 16; jx < S; jx += 32) { const px = jx + ((r * 3) % 5); if (px > x + 6 && px < x + w - 4) { nail(im, px, y + 4, SIL, 2.6); } } x += w; }); y += h; });
    return im;
  } },
  // 19. a tarpaper and board roof: felt in strips 16 high laid across with a batten of grey board over each seam, tar blobs 2 to 4 px at the nails, a wet sheen on some strips, a blister or two.
  { k: 'rk_felt_roof', title: 'Tarpaper strips and battens with tar blobs', kind: 'floor', paint() {
    const S = 128, im = mkI(S, FELT, 2.8);
    for (let r = 0; r < 8; r++) { const y0 = r * 16, t = 2.8 + (rnd(r, 1, 221) - 0.5) * 1.2;
      for (let j = 3; j < 16; j++) for (let x = 0; x < S; x++) P(im, x, y0 + j, idx(FELT, t + (j === 3 ? 0.8 : j === 15 ? -0.6 : 0) + (rnd(x >> 3, r, 222) < 0.1 ? -0.5 : 0)));
      plank(im, 0, y0, S, 3, SIL, 3.2, { vert: false, seed: r + 220, joint: 1.0 });
      if (rnd(r, 2, 223) < 0.6) { const sx = Math.floor(rnd(r, 3, 223) * 90); for (let i = 0; i < 18; i++) P(im, sx + i, y0 + 5 + (i % 7 < 2 ? 1 : 0), idx(E.iron, 2.4 + (i % 5 === 0 ? 0.4 : 0))); }
      for (let x = 5 + (r * 7) % 10; x < S; x += 14) { nail(im, x, y0 + 1, TIN, 2.4); if (rnd(x, r, 224) < 0.55) clump(im, x - 1, y0 + 5, FELT, 1.2, x + r, 3); }
      }
    return im;
  } },
  // 20. trodden earth and straw: packed brown earth, a few soft lumps and fifteen strands of old straw 5 to 9 long lying every way (flat lines, never dots), a trampled wisp or two.
  { k: 'rk_earth_straw', title: 'Trodden earth with strewn straw', kind: 'floor', paint() {
    const S = 64, im = mkI(S, MUD, 4.3);
    for (let n = 0; n < 16; n++) { const w = 4 + Math.floor(rnd(n, 1, 231) * 4), x = Math.floor(rnd(n, 2, 231) * S), y = Math.floor(rnd(n, 3, 231) * S); for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(MUD, 4.3 + (j === 0 ? 0.9 : -0.9))); }
    for (let n = 0; n < 15; n++) { const len = 4 + Math.floor(rnd(n, 4, 232) * 8), x = Math.floor(rnd(n, 5, 232) * S), y = Math.floor(rnd(n, 6, 232) * S), s = rnd(n, 7, 232) < 0.5 ? 1 : -1, t = 3.0 + rnd(n, 8, 232) * 2; for (let i = 0; i < len; i++) P(im, x + i, y + (Math.floor(i / 4) * s), idx(ROPE, t + (i === len - 1 ? 0.7 : 0))); }
    for (let n = 0; n < 4; n++) { const x = Math.floor(rnd(n, 9, 232) * S), y = Math.floor(rnd(n, 10, 232) * S); for (let k = 0; k < 3; k++) for (let i = 0; i < 5; i++) P(im, x + i + k, y + k * 2, idx(ROPE, 2.4 + k * 0.5)); }
    return im;
  } },
  // 21. a worn tenement floor: wide boards 16 high with the butts staggered, the path of a hundred years of boots polished a step lighter down the middle (wear is a soft ragged column,
  //     each board its own), a cupped board, knots with rings, big hand-cut nails at the butts.
  { k: 'rk_worn_boards', title: 'Wide tenement floorboards polished down a worn path', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SIL, 2.8);
    for (let r = 0; r < 8; r++) { const ws = fit(S, (k, q) => 48 + Math.floor(q * 50), 240 + r); let x = Math.floor(rnd(r, 1, 241) * 70);
      ws.forEach((w, n) => { plank(im, x, r * 16, w, 16, SIL, 2.8 + (rnd(r, n, 242) - 0.5) * 1.1, { vert: false, seed: r * 8 + n, joint: 1.7, knot: rnd(r, n, 243) < 0.3 ? [5, 8 + Math.floor(rnd(r, n, 244) * Math.max(1, w - 18))] : null });
        for (let j = 0; j < 16; j++) P(im, x, r * 16 + j, idx(SIL, 0.6)); for (const ny of [4, 11]) { P(im, x + 3, r * 16 + ny, idx(SIL, 1.2)); P(im, x + 4, r * 16 + ny, idx(SIL, 1.2)); P(im, x + 3, r * 16 + ny + 1, idx(SIL, 4.2)); P(im, x + 4, r * 16 + ny + 1, idx(SIL, 3.4)); } x += w; }); }
    for (let y = 0; y < S; y++) { const c = 64 + Math.round(Math.sin((y / S) * Math.PI * 2 * 2) * 5 + (rnd(y >> 3, 1, 245) - 0.5) * 6), hw = 16 + Math.round(rnd(y >> 4, 2, 245) * 6);
      for (let x = c - hw; x <= c + hw; x++) { const e = Math.abs(x - c) / hw; if (y % 16 === 0 || (e > 0.5 ? rnd(x >> 3, y, 247) < 0.7 : rnd(x >> 3, y, 247) < 0.4)) continue; P(im, x, y, shade(G(im, x, y), 1)); } }
    return im;
  } },
  // 22. a shingle walk: courses 8 high, split shingles 8 to 11 wide each its own brown step, the lower edge of each in a 2 row shade, a cracked or missing shingle (the batten shows dark),
  //     moss in 2 to 4 px groups along the lower courses' edges.
  { k: 'rk_shingle_walk', title: 'Old shingle roof run, mossed in the courses', kind: 'floor', paint() {
    const S = 128, im = mkI(S, E.bark, 1);
    for (let c = 0; c < 16; c++) { const ws = fit(S, (k, q) => 9 + Math.floor(q * 5), 250 + c); let x = Math.floor(rnd(c, 1, 251) * 8) - 4;
      ws.forEach((w, n) => { const t = 2.5 + (rnd(c, n, 252) - 0.5) * 1.0, miss = rnd(c, n, 253) < 0.015;
        for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { let tt = t; if (j === 0) tt += 0.8; if (j >= 6) tt -= j === 7 ? 2.2 : 1.2; if (i === 0) tt -= 1.4; else if (i === w - 1) tt += 0.6; P(im, x + i, c * 8 + j, miss ? idx(DK, j < 3 ? 0.6 : 0.2) : idx(SHING, tt)); }
        if (rnd(c, n, 254) < 0.12) { const cx = x + 2 + Math.floor(rnd(c, n, 255) * (w - 4)); for (let j = 1; j < 6; j++) P(im, cx + (j > 3 ? 1 : 0), c * 8 + j, idx(SHING, 0.4)); }
        if (rnd(c, n, 256) < 0.16) clump(im, x + 1 + Math.floor(rnd(c, n, 257) * (w - 5)), c * 8 + 4, MOSS, 2.0 + rnd(c, n, 258) * 1.5, c * 9 + n, 4);
        x += w; }); }
    return im;
  } },
  // 23. rough stepping flags in a trodden-dirt joint: flat slabs 22 to 38 long, rows of 20 to 30, the corners knocked off, each slab lit on its top and east edge, one cracked across, a puddle
  //     lying in a dip on one flag; the joints 3 to 5 wide dirt. Not cobbles: few, big and flat.
  { k: 'rk_flags_dirt', title: 'Rough stepping flags in a dirt joint', kind: 'floor', paint() {
    const S = 128, im = mkI(S, MUD, 3.2), rows = [[0, 34], [32, 30], [64, 34], [96, 32]];
    rows.forEach(([y0, h], r) => { const ws = fit(S - 0, (k, q) => 30 + Math.floor(q * 24), 260 + r); let x = Math.floor(rnd(r, 1, 261) * 30) + 2;
      ws.forEach((w, n) => { const ww = w - 2 - Math.floor(rnd(r, n, 262) * 3), hh = h - 1 - Math.floor(rnd(r, n, 263) * 6), b = 2.6 + (rnd(r, n, 264) - 0.5) * 1.2, cu = 1 + Math.floor(rnd(r, n, 265) * 5), yo = Math.floor(rnd(r, n, 269) * (h - hh));
        for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { if (i + j < cu || (ww - 1 - i) + j < cu - 1 || i + (hh - 1 - j) < cu || (ww - 1 - i) + (hh - 1 - j) < cu + 1) continue; let t = b; if (j === 0) t += 1.1; else if (j === 1) t += 0.4; else if (j === hh - 1) t -= 1.2; if (i === ww - 1) t += 0.8; else if (i === 0) t -= 0.8; P(im, x + i, y0 + yo + j, idx(STN, t)); }
        if (rnd(r, n, 266) < 0.12) { for (let k = 0; k < hh - 2; k++) P(im, x + Math.floor(ww * 0.4) + Math.round(Math.sin(k) * 1.2), y0 + yo + 1 + k, idx(STN, 0.2)); }
        x += w; }); });
    puddle(im, 60, 70, 11, 2, 4);
    return im;
  } },
  // 24. a rag rug on boards: a woven runner 48 high of muted rag strips (4 to 6 high, never red, no figure), its edge bound in a darker band and fringed with 3 px cords, laid across grey plank.
  { k: 'rk_rag_rug', title: 'Woven rag runner on grey boards', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SIL, 3), RG = [Z.hose[2], Z.ragB[1], Z.gambeson[1], Z.rag[2], Z.hose[1], E.bark[4], Z.ragB[2]];
    for (const [y0, h] of [[0, 12], [12, 12], [88, 10], [98, 10], [108, 10], [118, 10]]) { const ws = fit(S, (k, q) => 40 + Math.floor(q * 40), 270 + y0); let x = Math.floor(rnd(y0, 1, 271) * 50); ws.forEach((w, n) => { plank(im, x, y0, w, h, SIL, 3 + (rnd(y0, n, 272) - 0.5) * 1.0, { vert: false, seed: y0 + n, joint: 1.6 }); for (let j = 0; j < h; j++) P(im, x, y0 + j, idx(SIL, 0.8)); x += w; }); }
    for (let x = 0; x < S; x += 2) for (let j = 0; j < 3; j++) { P(im, x, 33 + j, idx(ROPE, 2.6 - j * 0.4)); P(im, x, 85 + (2 - j), idx(ROPE, 2.6 - j * 0.4)); }
    let y = 36, band = 0; while (y < 85) { const bh = Math.min(85 - y, 3 + Math.floor(rnd(band, 1, 273) * 5)), c1 = RG[Math.floor(rnd(band, 2, 273) * RG.length)], c2 = RG[Math.floor(rnd(band, 3, 273) * RG.length)];
      for (let j = 0; j < bh; j++) for (let x = 0; x < S; x++) { let c = c1; if (y + j < 38 || y + j > 82) c = Z.ragB[1]; else if (j === 0) c = c1; else if (j === bh - 1) c = Z.hose[0]; P(im, x, y + j, c); }
      y += bh; band++; }
    return im;
  } },
];

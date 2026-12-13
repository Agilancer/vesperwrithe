// Oubliette surfaces, part B: eight floors (the face of the ground the hero stands on).
//  10 flag_drain      Flags over a drain gutter       two courses of flags and a wet stone gutter running through the tile
//  11 packed_straw    Packed earth and straw          strata of beaten earth, straw bits, pebbles, a bone splinter
//  12 sunk_cobbles    Sunken cobbles in mud           round-backed cobbles set low in black mud with water glints
//  13 grate_water     Iron grating over black water   flat-bar grating, black water below with pale ripples
//  14 plank_pit       Planks over a pit               6 px boards with black gaps, a joist and a rope in the gaps, one split
//  15 slimed_slabs    Slimed slabs                    big irregular slabs, joints filled with green slime, a drag trail
//  16 guard_tiles     Guardroom quarry tiles          diamond-laid plum tiles, a worn path, chips and a dice mark
//  17 bone_dust       Bone dust and shards            pale dust drifts and splintered bone on dark earth
import { Img, idx, hash, ST, DP, IR, GR, HL, BN, MI, WA, RU, EA, DT, RG, WD, M, P, Gt, rect, hl, vl, canvas, line, blob, pn, fb, rnd, genRows, layout, blk, crack } from './_surfaces_kit.mjs';

export const FLOORS = [
  { k: 'flag_drain', title: 'Flags over a drain gutter', kind: 'floor', paint() {
    const im = canvas(ST, 1), rows = [[16, [20, 24, 20], 4], [16, [26, 18, 20], 20]];
    // courses 0..1 above the gutter, gutter at y 32..45, then two more flag courses
    const bl = [...layout(genRows(101, [16, 16], 18, 28, 6)), ...layout(genRows(102, [16, 16], 18, 28, 6)).map((b) => ({ ...b, y: b.y + 32, id: b.id + 50 }))];
    for (const b of bl) { if (b.y >= 16 && b.y < 32 && false) continue; blk(im, b, ST, 3 + (hash(b.id, 1, 1) < 0.3 ? 1 : 0) - (hash(b.id, 2, 1) < 0.2 ? 1 : 0), { J: 0, hi: 2, hi2: 1, t: (i, j) => { const n = fb(b.x + i, b.y + j, 4, 5); return n > 0.66 ? 1 : n < 0.3 ? -1 : 0; } }); }
    // the gutter: a half-round channel in cut stone (y 26..37): lit lip, dark water, glints
    for (let x = 0; x < 64; x++) { const y0 = 24; const col = [ST[6], ST[4], ST[2], WA[0], WA[1], WA[1], WA[2], WA[1], ST[1], ST[3], ST[2], ST[0]];
      col.forEach((c, j) => P(im, x, y0 + j + 4, c)); for (let j = 0; j < 4; j++) P(im, x, y0 + j, idx(ST, 3 - (j === 3 ? 1 : 0))); }
    for (const x of [6, 25, 41, 57]) { hl(im, x, 34, 5, MI[2]); hl(im, x + 1, 33, 2, MI[1]); }
    for (let x = 0; x < 64; x += 32) vl(im, x, 24, 4, ST[0]);
    // an iron drain grating dropped into the channel once, with bars
    for (let i = 0; i < 12; i++) { vl(im, 14 + i, 27, 8, i % 3 === 0 ? IR[4] : IR[0]); } hl(im, 14, 27, 12, IR[5]);
    // slime tracks in the flag joints
    for (const [x, y, w] of [[8, 15, 9], [44, 47, 8]]) { hl(im, x, y, w, GR[2]); hl(im, x + 1, y - 1, w - 3, GR[3]); }
    crack(im, 50, 3, 12, ST[0], 3, { dx: 0, dy: 1 });
    return im;
  } },

  { k: 'packed_straw', title: 'Packed earth and straw', kind: 'floor', paint() {
    const im = new Img(64, 64), R = [EA[1], EA[2], EA[3], EA[4], EA[5]];
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = fb(x, y * 1.4, 7, 4), band = Math.sin((y / 64) * Math.PI * 2 * 3 + n * 4); im.d[y * 64 + x] = R[band > 0.55 ? 3 : band < -0.5 ? 1 : n > 0.6 ? 3 : 2]; }
    // lit crust at the top of each stratum
    const src = Img.from(im); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = src.d[y * 64 + x], up = src.d[M(y - 1) * 64 + x]; if (R.indexOf(up) < R.indexOf(c) && R.indexOf(c) > 1) im.d[y * 64 + x] = R[Math.min(4, R.indexOf(c) + 1)]; }
    const r = rnd(12);
    // straw: short runs in two tones, always lying along the ground, some at a slight tilt
    for (let k = 0; k < 20; k++) { const x = Math.floor(r() * 64), y = Math.floor(r() * 64), L = 4 + Math.floor(r() * 6), s = r() < 0.4 ? -1 : 0; for (let i = 0; i < L; i++) { P(im, x + i, y + Math.round(i * s * 0.2), RG[3]); if (i % 3 !== 2) P(im, x + i, y + 1 + Math.round(i * s * 0.2), RG[1]); } }
    // pebbles
    for (const [x, y] of [[10, 12], [40, 6], [28, 34], [54, 46], [8, 52], [46, 26]]) { blob(im, x, y, '.xx.|xxxx|.xx.', ST[3]); hl(im, x + 1, y, 2, ST[5]); hl(im, x + 1, y + 2, 2, ST[1]); }
    // a bone splinter
    line(im, 30, 54, 38, 52, BN[2]); line(im, 30, 55, 38, 53, BN[1]);
    return im;
  } },

  { k: 'sunk_cobbles', title: 'Sunken cobbles in mud', kind: 'floor', paint() {
    const im = canvas(DT, 1), r = rnd(31), S = [];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) S.push([(i + 0.5 + (j & 1 ? 0.5 : 0) + (r() - 0.5) * 0.2) * 16, (j + 0.5 + (r() - 0.5) * 0.2) * 16, 6.4 + r() * 1.2, 5.4 + r() * 1.0]);
    for (const [cx, cy, rx, ry] of S) for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1) continue;
      let t = 3 + (v < -0.4 ? 1 : v > 0.55 ? -1 : 0) + (u > 0.45 ? 1 : u < -0.6 ? -1 : 0); if (d > 0.72) t -= 1; P(im, x, y, idx(ST, Math.max(1, t) )); }
    // water lying in the mud between: pale glints
    for (let k = 0; k < 9; k++) { const x = Math.floor(r() * 64), y = Math.floor(r() * 64); if (Gt(im, x, y) === DT[1]) { hl(im, x, y, 3, WA[2]); hl(im, x + 1, y, 1, MI[2]); } }
    return im;
  } },

  { k: 'grate_water', title: 'Iron grating over black water', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = pn(x * 1.0, y, 8, 4, 5); im.d[y * 64 + x] = n > 0.6 ? WA[2] : n > 0.35 ? WA[1] : WA[0]; }
    for (let k = 0; k < 6; k++) { const x = 4 + k * 10 + (k % 2) * 3, y = 6 + ((k * 23) % 56); hl(im, x, y, 5, MI[2]); hl(im, x + 2, y + 1, 3, MI[1]); }
    // flat bars: long bars every 8 px lit on top, cross bars every 16
    for (let y = 0; y < 64; y += 8) { hl(im, 0, y, 64, IR[5]); hl(im, 0, y + 1, 64, IR[4]); hl(im, 0, y + 2, 64, IR[2]); hl(im, 0, y + 3, 64, IR[0]); }
    for (let x = 0; x < 64; x += 16) for (let y = 0; y < 64; y++) { if (y % 8 < 4) continue; P(im, x, y, IR[2]); P(im, x + 1, y, IR[4]); P(im, x + 2, y, IR[1]); }
    // a rust patch, and a lock-bolt
    for (const [x, y] of [[20, 16], [50, 48]]) { blob(im, x, y, 'xxx|xxxx|.xx', RU[0]); P(im, x + 1, y, RU[1]); }
    return im;
  } },

  { k: 'plank_pit', title: 'Planks over a pit', kind: 'floor', paint() {
    const im = canvas(DP, 0);
    // boards 6 px, a 2 px black gap between; the joist and a rope show in the gaps
    for (let c = 0; c < 8; c++) { const y0 = c * 8, off = Math.floor(hash(c, 1, 3) * 40);
      for (let x = 0; x < 64; x++) { const lx = (x + off) % 40, butt = lx === 0 || lx === 39 && false; 
        for (let j = 0; j < 6; j++) { let t = j === 0 ? 5 : j === 1 ? 4 : j === 5 ? 2 : 3; if (lx === 39) t = 1; if (hash(Math.floor((x + off) / 40), c, 4) < 0.25) t -= 1; P(im, x, y0 + j, idx(WD, t)); }
        P(im, x, y0 + 6, WD[0]); P(im, x, y0 + 7, DP[0]); }
      // grain
      const r = rnd(c + 40); for (let k = 0; k < 3; k++) hl(im, Math.floor(r() * 56), y0 + 2 + Math.floor(r() * 3), 5 + Math.floor(r() * 6), WD[2]);
      // nails
      for (const nx of [(off * 3) % 64, (off * 3 + 32) % 64]) { P(im, nx, y0 + 2, IR[4]); P(im, nx + 1, y0 + 2, IR[2]); }
    }
    // the gaps: a joist glimpsed below at two gaps, a rope in one; far down, a pale bone
    for (const c of [1, 4]) for (let x = 0; x < 64; x++) { P(im, x, c * 8 + 7, WD[1]); }
    for (let x = 6; x < 24; x++) P(im, x, 6 * 8 + 7, x % 3 === 0 ? RG[1] : RG[3]);
    hl(im, 44, 3 * 8 + 7, 5, BN[1]);
    // a split board: a long crack with a splintered end
    crack(im, 38, 17, 14, WD[0], 4, { dx: 1, dy: 0, side: 0.3 }); hl(im, 38, 19, 3, WD[5]);
    return im;
  } },

  { k: 'slimed_slabs', title: 'Slimed slabs', kind: 'floor', paint() {
    const im = canvas(GR, 2), rows = genRows(141, [16, 14, 18, 16], 16, 28, 5), bl = layout(rows);
    for (const b of bl) { blk(im, b, ST, 2 + (hash(b.id, 1, 7) < 0.4 ? 1 : 0), { J: 1, mw: 2, mh: 2, jr: GR, hi: 2, hi2: 0, t: (i, j) => { const n = fb(b.x + i, b.y + j, 9, 4); return n > 0.64 ? 1 : n < 0.3 ? -1 : 0; } });
      // slime pooled at a low corner of the slab and rimmed
      if (hash(b.id, 2, 7) < 0.6) { const x = b.x + b.w - 9, y = b.y + b.h - 6; blob(im, x, y, '.xxxx.|xxxxxx|.xxxx.', GR[3]); hl(im, x + 1, y, 3, GR[4]); } }
    // joints: wet green; a bright glint on top
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (Gt(im, x, y) === GR[1] && (x * 7 + y * 3) % 11 < 3) P(im, x, y, GR[3]);
    // a drag trail across slabs: two pale-green lines
    for (let x = 0; x < 38; x++) { const y = 28 + Math.round(Math.sin(x / 6) * 2); const c = Gt(im, x + 8, y); P(im, x + 8, y, GR[4]); P(im, x + 8, y + 1, GR[2]); }
    return im;
  } },

  { k: 'guard_tiles', title: 'Guardroom quarry tiles', kind: 'floor', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const u = (x + y) % 16 < 0 ? 0 : 0, a = ((x + y) % 16 + 16) % 16, b = ((x - y) % 16 + 16) % 16, ia = Math.floor((x + y) / 16), ib = Math.floor((x - y + 64) / 16);
      const id = (ia * 7 + ib * 13) & 63, v = hash(ia % 4, ib % 4, 3);
      let t = 3 + (((ia + ib) & 1) ? 0 : -1) + (v < 0.2 ? -1 : v > 0.85 ? 1 : 0);
      if (a === 0 || b === 0) t = 0; else if (a === 1 || b === 1) t += 1; else if (a === 15 || b === 15) t -= 1;
      // worn path: tiles near the middle diagonal band are paler and scuffed
      const w = fb(x, y, 44, 3); if (w > 0.66 && t > 0) t -= 1;
      im.d[y * 64 + x] = idx(HL, t + (a === 1 && b > 1 ? 0 : 0));
    }
    for (const [x, y] of [[12, 30], [44, 14]]) { blob(im, x, y, 'xx.|xxx|.xx', HL[1]); P(im, x + 3, y + 1, HL[5]); }
    // a die scratched in a tile
    blob(im, 28, 50, 'x.x|.x.|x.x', HL[6]);
    return im;
  } },

  { k: 'bone_dust', title: 'Bone dust and shards', kind: 'floor', paint() {
    const im = new Img(64, 64), R = [DT[0], DT[1], DT[2], DT[3]];
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = fb(x, y, 21, 4); im.d[y * 64 + x] = n > 0.62 ? BN[0] : n > 0.5 ? DT[2] : n > 0.3 ? DT[1] : DT[0]; }
    const src = Img.from(im); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (src.d[y * 64 + x] === BN[0] && src.d[M(y - 1) * 64 + x] !== BN[0]) im.d[y * 64 + x] = BN[1];
    const r = rnd(8);
    for (let k = 0; k < 11; k++) { const x = Math.floor(r() * 60), y = Math.floor(r() * 60), L = 3 + Math.floor(r() * 5), s = r() < 0.5 ? -1 : 1; for (let i = 0; i < L; i++) { P(im, x + i, y + Math.round(i * s * 0.4), BN[3]); P(im, x + i, y + 1 + Math.round(i * s * 0.4), BN[1]); } }
    // a rib arc and a few teeth
    for (let i = 0; i < 12; i++) { const y = 40 - Math.round(Math.sqrt(Math.max(0, 36 - (i - 6) ** 2)) * 0.9); P(im, 10 + i, y, BN[2]); P(im, 10 + i, y + 1, BN[0]); }
    for (const [x, y] of [[44, 30], [47, 33], [52, 28]]) { blob(im, x, y, 'xx|xx', BN[3]); P(im, x, y + 1, BN[1]); }
    return im;
  } },
];

// Oubliette surfaces, part C: five ceilings (seen from below).
//  18 barrel_vault   Low barrel vault with ribs        transverse ribs every 32 px, voussoir courses between, tie-rod anchor plates
//  19 groin_rough    Rough groin vault                 diagonal groins crossing, rubble webs, a plain boss at each crossing
//  20 rock_roots     Rock ceiling with roots           dark facets, roots creeping across with hair-roots, a seep stain
//  21 beams_hurdles  Beams and wattle hurdles          oak beams every 32 px, woven withy hurdles between, iron staples
//  22 iron_saltire   Brick vault with iron saltires    brick in stretcher bond held by crossing iron straps, bolts at the crossings
import { Img, idx, hash, ST, DP, IR, GR, HL, BN, MI, RU, WD, BK, M, P, Gt, rect, hl, vl, canvas, line, blob, pn, fb, rnd, genRows, layout, blk, crack } from './_surfaces_kit.mjs';

export const CEILINGS = [
  { k: 'barrel_vault', title: 'Low barrel vault with ribs', kind: 'ceiling', paint() {
    const im = canvas(DP, 1), bl = layout(genRows(201, Array(8).fill(8), 10, 16, 4)).filter((b) => true);
    for (const b of bl) blk(im, b, ST, 2 + (hash(b.id, 1, 2) < 0.3 ? 1 : 0), { J: 0, hi: 1, hi2: 0, e: 0, w: 0, lo: 1, t: (i, j) => (fb(b.x + i, b.y + j, 6, 4) > 0.65 ? 1 : 0) });
    // ribs: 8 px wide bands of cut ashlar, lit on the right
    for (const x0 of [0, 32]) { for (let y = 0; y < 64; y++) for (let i = 0; i < 9; i++) { const j = y % 8; let t = 4; if (i === 0) t = 2; else if (i === 8) t = 1; else if (i >= 6) t = 5; if (j === 7) t = 1; P(im, x0 + 12 + i - 4, y, idx(ST, t)); } }
    // tie-rod anchor plates on the ribs: a square plate and the rod end
    for (const [x, y] of [[8, 14], [40, 46]]) { rect(im, x, y, 6, 6, (i, j) => (i === 0 || j === 5 ? IR[1] : j === 0 ? IR[5] : IR[3])); rect(im, x + 2, y + 2, 2, 2, IR[0]); P(im, x + 3, y + 2, IR[5]); }
    for (const [x, y] of [[8, 14]]) vl(im, x + 2, y + 6, 0, IR[3]);
    // lime run
    crack(im, 24, 20, 10, MI[2], 4, { dx: 0, dy: 1, side: 0.2 });
    return im;
  } },

  // 19: one bay of a groin vault seen from below. Two diagonal ribs (a ramp step lighter than the infill, no lit edges, a dark
  // seam either side and a joint every 8 px), a 12 px boss at each crossing, infill in 8 px courses that run up to the ribs
  // (horizontal in one web, vertical in the next), the webs shaded a step darker where they dive into the ribs.
  { k: 'groin_rough', title: 'Rough groin vault', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    const mk = (seed) => { const w = canvas(ST, 1); for (const b of layout(genRows(seed, Array(8).fill(8), 9, 17, 4))) blk(w, b, ST, 2 - (hash(b.id, 2, seed) < 0.3 ? 1 : 0), { J: 0, hi: 0, hi2: 0, e: 0, w: 0, lo: 0, t: (i, j) => (fb(b.x + i, b.y + j, 5, 4) < 0.32 ? -1 : 0) }); return w; };
    const webH = mk(221), webV0 = mk(227), webV = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) webV.d[y * 64 + x] = webV0.d[x * 64 + y];
    const sw = (v) => { const m = ((v % 64) + 64) % 64; return m > 32 ? m - 64 : m; };
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const a = sw(x + y), b = sw(x - y), da = Math.abs(a), db = Math.abs(b), d = Math.min(da, db);
      const dia = Math.abs(sw(x)) + Math.abs(sw(y - 32)) < 32;          // the web centred on (0, 32): horizontal courses; the other: vertical
      let c = (dia ? webH : webV).d[y * 64 + x];
      if (d > 3 && d <= 6) c = c === ST[2] ? ST[1] : c;   // the web dives into the rib: a step shaded
      if (d <= 3) { const along = da <= db ? (x - y) : (x + y), jt = ((along % 16) + 16) % 16;
        c = d === 3 ? ST[1] : ST[3];
        if (d < 3 && (jt === 0 || jt === 8)) c = ST[2];                       // voussoir joints across the rib
        if (d === 3 && (da <= db ? a < 0 : b < 0)) c = ST[0]; }
      im.d[y * 64 + x] = c;
    }
    // the bosses: a 12 px round stud with a flat face, a lit upper-right rim and a rosette cut in the middle
    for (const [cx, cy] of [[0, 0], [32, 32]]) { for (let j = -6; j <= 5; j++) for (let i = -6; i <= 5; i++) { const dx = i + 0.5, dy = j + 0.5, r = Math.hypot(dx, dy); if (r > 6) continue;
      let c = ST[4]; if (r > 5) c = dx - dy > 3 ? ST[5] : ST[1]; else if (r > 4) c = dx - dy > 2 ? ST[4] : ST[3];
      if (r < 2.4) c = ST[3]; if (r < 1.2) c = ST[1]; P(im, cx + i, cy + j, c); } }
    return im;
  } },

  { k: 'rock_roots', title: 'Masonry ceiling with roots', kind: 'ceiling', paint() {
    const im = canvas(DP, 1), bl = layout(genRows(207, Array(8).fill(8), 12, 22, 5));
    for (const b of bl) blk(im, b, ST, 2 + (hash(b.id, 1, 2) < 0.3 ? 1 : 0) - (hash(b.id, 2, 2) < 0.2 ? 1 : 0), { J: 0, hi: 1, hi2: 0, e: 1, w: 1, lo: 1, t: (i, j) => (fb(b.x + i, b.y + j, 6, 4) > 0.66 ? 1 : 0) });
    const root = (x0, y0, amp, ph, thick) => { for (let x = 0; x < 64; x++) { const y = Math.round(y0 + Math.sin((x / 64) * Math.PI * 2 + ph) * amp + Math.sin((x / 64) * Math.PI * 6 + ph) * 1.2);
      for (let j = 0; j < thick; j++) P(im, x, y + j, idx(BK, j === 0 ? 4 : j === thick - 1 ? 1 : 3 - (j > thick / 2 ? 1 : 0))); if (x % 11 === 5) for (let h = 1; h < 4 + (x % 3) * 2; h++) P(im, x, y + thick - 1 + h, BK[h > 3 ? 1 : 2]); } };
    root(14, 8, 3, 0.4, 3); root(44, 6, 3, 2.2, 3);
    for (let j = 0; j < 16; j++) { P(im, 8 + Math.round(Math.sin(j / 4)), 24 + j, MI[1]); }
    P(im, 8, 41, MI[2]); P(im, 8, 42, MI[2]);
    return im;
  } },

  { k: 'beams_hurdles', title: 'Beams and wattle hurdles', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    // hurdles: withies woven over and under stakes (basket weave 4 px)
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const cx = Math.floor(x / 4), cy = Math.floor(y / 4), over = (cx + cy) & 1;
      const lx = x % 4, ly = y % 4; let t; if (over) t = ly === 0 ? 4 : ly === 3 ? 2 : 3; else t = lx === 0 ? 2 : lx === 3 ? 4 : 3;
      if (lx === 0 && ly === 0) t = 1; im.d[y * 64 + x] = idx(WD, t - 1 + (hash(cx, cy, 9) < 0.2 ? -1 : 0)); }
    // oak beams: 10 px wide, vertical, every 32 px, lit east
    for (const x0 of [4, 36]) for (let y = 0; y < 64; y++) for (let i = 0; i < 12; i++) { let t = 3; if (i === 0) t = 0; else if (i === 1) t = 2; else if (i >= 10) t = 5 - (i === 11 ? 1 : 0); else if (i >= 8) t = 4; if ((y + x0) % 21 > 17 && i > 2 && i < 8) t -= 1; P(im, x0 + i, y, idx(WD, t)); }
    for (const [x0, y] of [[4, 12], [36, 44], [4, 52], [36, 20]]) { P(im, x0 + 5, y, IR[4]); P(im, x0 + 6, y, IR[2]); P(im, x0 + 5, y + 1, IR[1]); }
    // iron staples with a ring, for hanging irons
    for (const [x, y] of [[40, 30], [8, 38]]) { rect(im, x - 1, y, 5, 2, IR[3]); P(im, x + 3, y, IR[5]); rect(im, x, y + 2, 3, 3, (i, j) => (i === 1 && j === 1 ? WD[0] : IR[2])); }
    return im;
  } },

  { k: 'iron_saltire', title: 'Brick vault with iron tie bars', kind: 'ceiling', paint() {
    const im = canvas(HL, 1), bl = layout(Array.from({ length: 8 }, (_, r) => [8, [16, 16, 16, 16], (r % 2) * 8 + (r > 3 ? 3 : 0)]));
    for (const b of bl) blk(im, b, HL, 2 + (hash(b.id, 1, 4) < 0.3 ? 1 : 0) - (hash(b.id, 2, 4) < 0.15 ? 1 : 0), { J: 0, hi: 1, hi2: 0, e: 1, w: 0, lo: 1, t: (i, j) => (fb(b.x + i, b.y + j, 4, 4) > 0.66 ? -1 : 0) });
    // tie bars: flat iron straps across the vault every 32 px, riveted every 8, a hook-eye where they cross a rib
    for (const y0 of [6, 38]) { for (let j = 0; j < 6; j++) for (let x = 0; x < 64; x++) P(im, x, y0 + j, IR[j === 0 ? 5 : j === 1 ? 4 : j < 4 ? 3 : j === 4 ? 1 : 0]);
      for (let x = 3; x < 64; x += 8) { P(im, x, y0 + 2, IR[5]); P(im, x + 1, y0 + 2, IR[4]); P(im, x, y0 + 3, IR[1]); P(im, x + 1, y0 + 3, IR[2]); }
      for (let x = 4 + (y0 > 20 ? 9 : 0); x < 64; x += 24) { vl(im, x, y0 + 6, 5, RU[0]); } }
    rect(im, 24, 14, 6, 6, (i, j) => (j === 0 ? IR[4] : i === 5 ? IR[3] : IR[2])); rect(im, 26, 16, 2, 2, IR[0]);
    return im;
  } },
];

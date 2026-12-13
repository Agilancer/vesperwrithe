// The Undercroft's extra surfaces (the owner's raised counts): four walls (cheese racks, gnawed boards, onion plaits, tasting slates), a lath-and-plaster ceiling, a stave-tread stair.
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, EA, BN, RG, LE, FC, GM, FB, GR, P, Gt, rect, canvas, shift, glyph, line, pn, ball } from './_surfaces_kit.mjs';

export const WALLS_E = [
  // 13. Cheese wheels stood on their rims in racks: each a rounded slab 15 x 7, rind in cloth bands, three tiers on oak shelves, a red-waxed one among them
  { k: 'cheese_racks', title: 'Cheese wheels on rack shelves', kind: 'wall', paint() {
    const im = canvas(DP, 1);
    for (let t = 0; t < 4; t++) { const sy = t * 16 + 12; rect(im, 0, sy, 64, 4, (i, j) => idx(WD, j === 0 ? 4 : j === 1 ? 3 : j === 2 ? 2 : 0));
      for (let c = 0; c < 4; c++) { const x0 = c * 16 + (t % 2) * 4 - 2, wax = hash(c, t, 5) < 0.2, h = 10;
        for (let j = 0; j < h; j++) for (let i = 0; i < 15; i++) { const ci = Math.min(i, 14 - i); if ((j === 0 || j === h - 1) && ci < 2) continue; if ((j < 2 || j > h - 3) && ci < 1) continue; let col = wax ? idx(CP, j < 3 ? 2 : j < 8 ? 1 : 0) : idx(FC, j < 3 ? 3 : j < 8 ? 2 : 1); if (!wax && (i === 4 || i === 10)) col = idx(GM, j < 3 ? 2 : 1); if (i === 14 && !wax) col = FC[3]; P(im, x0 + i, sy - h + j, col); } } }
    for (const x of [0, 32]) rect(im, x, 0, 2, 64, (i) => WD[i ? 2 : 4]);
    return im;
  } },
  // 14. Oak boards the rats have been at: gnawed corners, a round hole at the foot with a worn lip, scratched runs, a fanned heap of splinters
  { k: 'gnawed_boards', title: 'Boards gnawed by rats', kind: 'wall', paint() {
    const im = canvas(WD, 2);
    rect(im, 0, 0, 64, 64, (i, j) => { const b = Math.floor(i / 10), lx = i % 10; let t = 3 + (hash(b, 1, 5) < 0.3 ? -1 : hash(b, 1, 5) > 0.75 ? 1 : 0); if (lx === 0) t = 1; else if (lx === 9) t += 1; if (lx > 2 && lx < 8 && (j * 3 + b * 5) % 13 === 0 && hash(b, j >> 3, 9) > 0.4) t -= 1; return idx(WD, t); });
    rect(im, 0, 30, 64, 4, WD[2]); rect(im, 0, 30, 64, 1, WD[4]); rect(im, 0, 33, 64, 1, WD[0]);
    for (const [hx, hy] of [[12, 54], [44, 22]]) { for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d < 3.6) P(im, hx + x, hy + y, d < 2.6 ? DP[0] : WD[1]); else if (d < 4.6) P(im, hx + x, hy + y, (x - y) > 0 ? WD[5] : WD[2]); } rect(im, hx + 4, hy + 4, 5, 2, WD[4]); rect(im, hx + 2, hy + 5, 4, 1, WD[5]); }
    for (const [x, y] of [[30, 2], [57, 10], [4, 40], [26, 58]]) glyph(im, x, y, 'xx..|xxx.|.xxx|..xx', { x: DP[0] });
    for (const [x, y] of [[20, 12], [50, 44], [30, 48]]) { line(im, x, y, x + 6, y + 1, WD[5]); line(im, x, y + 2, x + 7, y + 3, WD[1]); }
    return im;
  } },
  // 15. Plaited ropes of onions hung from nails on whitewashed boards: bulbs in papery skins, a plait down the middle, dry tops
  { k: 'onion_plaits', title: 'Onion ropes on boards', kind: 'wall', paint() {
    const im = canvas(WD, 1);
    rect(im, 0, 0, 64, 64, (i, j) => (i % 16 === 0 ? WD[0] : i % 16 === 15 ? WD[2] : j < 20 ? WD[1] : WD[2]));
    for (const [cx, len, k] of [[8, 5, 0], [26, 6, 1], [42, 4, 2], [57, 6, 3]]) { const top = 6 + (k % 2) * 2; rect(im, cx - 1, top - 3, 2, 2, IR[4]); for (let j = 0; j < len; j++) { const y = top + j * 8, off = j % 2 ? 4 : -4; ball(im, cx + off * 0.55, y + 4, 4.3, 4.3, FC, 3 - (hash(k, j, 3) > 0.7 ? 1 : 0)); P(im, cx + off * 0.55 + 1, y + 1, FC[4]); }
      rect(im, cx - 1, top, 2, len * 8, RG[2]); for (let j = 0; j < len; j++) { rect(im, cx - 3, top + j * 8 + 2, 2, 5, LE[2]); rect(im, cx + 1, top + j * 8 + 4, 2, 4, LE[3]); } }
    return im;
  } },
  // 16. Tasting slates: oak-framed slate tablets in two rows, the year and lot chalked and rubbed out and rewritten, pegs under each
  { k: 'tasting_slates', title: 'Slate tally tablets in oak frames', kind: 'wall', paint() {
    const im = canvas(HL, 1);
    rect(im, 0, 0, 64, 64, (i, j) => { const b = (j + (Math.floor(j / 32) % 2 ? 0 : 0)) % 8; return idx(HL, 2 + (hash(Math.floor((i + (Math.floor(j / 8) % 2) * 8) / 16), Math.floor(j / 8), 4) < 0.3 ? -1 : 0) - (b === 7 || (i + (Math.floor(j / 8) % 2) * 8) % 16 === 15 ? 1 : 0)); });
    for (const [x, y] of [[2, 4], [34, 4], [18, 36], [50, 36]]) { rect(im, x, y, 14, 22, (i, j) => idx(WD, i === 0 || j === 0 ? 4 : i === 13 || j === 21 ? 1 : 2)); rect(im, x + 2, y + 2, 10, 18, (i, j) => idx(ST, j === 0 || i === 0 ? 1 : 2 + (hash(i, j, x) > 0.85 ? 1 : 0)));
      for (let r = 0; r < 4; r++) { const w = 3 + Math.floor(hash(r, x, y) * 6); rect(im, x + 3, y + 4 + r * 4, w, 1, BN[1]); rect(im, x + 3 + w + 1, y + 4 + r * 4, 2, 1, BN[0]); }
      rect(im, x + 6, y + 22, 2, 3, IR[3]); P(im, x + 6, y + 22, IR[5]); }
    return im;
  } },
];

export const CEILING_E = [
  // lath and hair-plaster: the plaster has dropped in one place and shows the split oak laths and the joists; sagging lime at the edge
  { k: 'lath_plaster', title: 'Lath and plaster, a fallen patch', kind: 'ceiling', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = pn(x, y, 6, 8); im.d[y * 64 + x] = idx(FB, 2 + (n > 0.62 ? 1 : n < 0.3 ? -1 : 0)); }
    const hole = (x, y) => { const dx = (x - 30) / 20, dy = (y - 30) / 17; return dx * dx + dy * dy < 1 + 0.2 * Math.sin(x * 0.8) + 0.16 * Math.sin(y * 1.1); };
    for (let y = 8; y < 54; y++) for (let x = 6; x < 56; x++) if (hole(x, y)) { const lath = y % 5 < 3; let c = lath ? idx(WD, 2 + (y % 5 === 0 ? 1 : 0) + (hash(x >> 3, y, 3) > 0.7 ? -1 : 0)) : DP[0]; if (x > 28 && x < 36) c = idx(WD, y % 11 < 1 ? 1 : 3); P(im, x, y, c); }
    for (let y = 7; y < 55; y++) for (let x = 5; x < 57; x++) if (!hole(x, y) && (hole(x, y + 1) || hole(x + 1, y + 1) || hole(x - 1, y))) P(im, x, y, FB[1]); else if (!hole(x, y) && hole(x, y - 1)) P(im, x, y, FB[4]);
    for (let k = 0; k < 4; k++) rect(im, 2 + k * 18, 0, 1, 7, FB[1]);
    return im;
  } },
];

export const STAIR_E = [
  // stave treads: each step a tread of barrel staves, the ends banded with an old cask hoop, the risers boards, a worn middle
  { k: 'stair_stave', title: 'Stair of barrel staves and hoops', kind: 'stair', paint() {
    const im = new Img(64, 64);
    for (let n = 0; n < 4; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let i = 0; i < 64; i++) { let t; if (j < 6) { const lx = i % 6, wear = Math.abs(i - 32 + ((n * 7) % 11)) < 12; t = (j === 0 ? 5 : j < 4 ? 4 : 3) + (lx === 0 ? -2 : 0) + (wear && j < 3 ? 1 : 0) + (hash(Math.floor(i / 6), n, 3) < 0.25 ? -1 : 0); } else { t = (i % 12 === 0 ? 0 : 2) + (j === 6 ? -1 : j === 15 ? -1 : 0) + (hash(Math.floor(i / 12), n, 5) > 0.7 ? 1 : 0); } P(im, i, y0 + j, idx(WD, t)); }
      for (const x of [6, 50]) { rect(im, x, y0, 3, 16, (i, j) => idx(IR, j < 6 ? (i === 0 ? 4 : 3) : 2)); rect(im, x, y0 + 15, 3, 1, IR[0]); }
      P(im, 20 + n * 5, y0 + 8, IR[4]); P(im, 40 - n * 3, y0 + 9, IR[4]); }
    return im;
  } },
];

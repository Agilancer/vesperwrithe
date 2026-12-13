// The Cloister's surfaces, part B: carved and worn walls (tracery, quatrefoils, a lily frieze, moss and water, fresco, drums, a pierced screen).
import { Img, hash, idx, E, Z, MB, ST, GR, LF, VG, BZ, WD, SK, HP, M, P, Gt, rect, canvas, shift, line, masonry, coursePlan, wear, drip, settle, sd, mkField, iso, over, leaf, leaf4, relief, circ, anyOf, glyph } from './_surfaces_kit.mjs';

const arch = (x0, W, ys, yb) => (x, y) => {
  const dx = (((x - x0) % 64) + 64) % 64; if (dx >= W || y > yb) return false; if (y >= ys) return true;
  const a = dx + 0.5, b = y - ys + 0.5; return Math.hypot(a - W, b) <= W && Math.hypot(a, b) <= W;
};
const rectM = (x0, y0, w, h) => (x, y) => { const dx = (((x - x0) % 64) + 64) % 64, dy = (((y - y0) % 64) + 64) % 64; return dx < w && dy < h; };
const bell = (im, x, y) => glyph(im, x, y, '..aab..|.aabbc.|.abbcc.|.abbcc.|aabbccd|abbbccd|dddddd.|...ee..', { a: BZ[5], b: BZ[4], c: BZ[3], d: BZ[2], e: BZ[1] });

export const PART_B = [
  // 8. A blind arcade of trefoil tracery: pointed bays, two lancets under a trefoil, cut into the marble face
  { k: 'trefoil_tracery', title: 'Blind arcade: lancets under a trefoil', kind: 'wall', paint() {
    const { im } = masonry(coursePlan(8, 8, 18, 30, 33, 6), MB, { base: 5, joint: 3, top: 1, east: 1, foot: 1, seed: 33 });
    for (const x0 of [4, 36]) {
      relief(im, arch(x0, 24, 30, 58), MB, 3, { raised: false, hi: 2, lo: 2, w: 2 });
      const cx = x0 + 12;
      const tre = anyOf(circ(cx, 18, 3.2), circ(cx - 3.6, 23.4, 3.2), circ(cx + 3.6, 23.4, 3.2), rectM(cx - 1, 20, 3, 3));
      relief(im, tre, MB, 6, { raised: true, hi: 1, lo: 2 });
      relief(im, anyOf(arch(x0 + 3, 8, 38, 55), arch(x0 + 13, 8, 38, 55)), MB, 2, { raised: false, hi: 2, lo: 1 });
      relief(im, rectM(x0 - 1, 56, 26, 3), MB, 6, { raised: true, hi: 1, lo: 2 });
      for (let x = 0; x < 24; x++) P(im, x0 + x, 59, MB[1]);
    }
    return settle(im);
  } },

  // 9. A panelled dado: 32 px bays of quatrefoils; the bell in two of them, a rose in the others
  { k: 'quatrefoil_dado', title: 'Quatrefoil panels, bell and rose bosses', kind: 'wall', paint() {
    const im = canvas(MB, 5);
    for (let py = 0; py < 2; py++) for (let px = 0; px < 2; px++) {
      const x0 = px * 32, y0 = py * 32, cx = x0 + 16, cy = y0 + 16;
      relief(im, rectM(x0 + 3, y0 + 3, 26, 26), MB, 3, { raised: false, hi: 2, lo: 2, w: 2 });
      const q = anyOf(circ(cx - 4.5, cy - 4.5 + 0.5, 4.6), circ(cx + 4.5, cy - 4.5 + 0.5, 4.6), circ(cx - 4.5, cy + 4.5, 4.6), circ(cx + 4.5, cy + 4.5, 4.6), rectM(cx - 6, cy - 6, 12, 12));
      relief(im, q, MB, 6, { raised: true, hi: 1, lo: 2 });
      relief(im, circ(cx - 0.5, cy - 0.5, 4.2), MB, 3, { raised: false, hi: 2, lo: 2 });
      if ((px + py) % 2 === 0) bell(im, cx - 4, cy - 4);
      else { const R = (hash(px, py, 4) < 0.5) ? 0 : 1; for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) relief(im, circ(cx - 0.5 + dx, cy - 0.5 + dy, 1.7 + R * 0.4), MB, 6, { raised: true, hi: 1, lo: 2 }); rect(im, cx - 1, cy - 1, 2, 2, BZ[4]); P(im, cx, cy - 1, BZ[5]); }
    }
    for (let x = 0; x < 64; x++) { P(im, x, 0, MB[7]); P(im, x, 31, MB[4]); P(im, x, 32, MB[7]); P(im, x, 63, MB[4]); }
    return settle(im);
  } },

  // 10. A frieze of lilies between string courses: lily and bud in turn, raised from a dark ground, courses of ashlar above and below
  { k: 'lily_frieze', title: 'Carved lily frieze between string courses', kind: 'wall', paint() {
    const { im } = masonry(coursePlan(8, 8, 18, 30, 41, 6), MB, { base: 5, joint: 3, top: 1, east: 1, foot: 1, seed: 41 });
    const Y0 = 16;
    for (let x = 0; x < 64; x++) { const mt = [7, 6, 5, 3], mb = [6, 5, 2, 1];
      for (let k = 0; k < 4; k++) { P(im, x, Y0 + k, MB[mt[k]]); P(im, x, Y0 + 28 + k, MB[mb[k]]); }
      for (let y = Y0 + 4; y < Y0 + 28; y++) P(im, x, y, MB[y === Y0 + 4 ? 1 : 2]); }
    const LILY = ['.......x.......', '......xxx......', '......xxx......', '.....xxxxx.....', '.....xxxxx.....', '..x..xxxxx..x..', '.xxx.xxxxx.xxx.', '.xxxx.xxx.xxxx.', '.xxxxx.x.xxxxx.', '..xxxxxxxxxxx..', '...xxxxxxxxx...', '....xxxxxxx....', '.....xxxxx.....', '......xxx......', '.....xxxxx.....', '......xxx......', '......xxx......', '...xx.xxx.xx...', '..xxx.xxx.xxx..', '...xxxxxxxxx...'];
    const BUD = ['.......x.......', '......xxx......', '......xxx......', '.....xxxxx.....', '.....xxxxx.....', '.....xxxxx.....', '.....xxxxx.....', '......xxx......', '.....xxxxx.....', '......xxx......', '......xxx......', '.xx...xxx...xx.', 'xxxx..xxx..xxxx', '.xxxxxxxxxxxxx.', '..xxxxxxxxxxx..', '...xxxx.xxxx...', '......xxx......', '......xxx......', '......xxx......', '......xxx......'];
    const rowsAt = (g, ox, oy) => (x, y) => { const dx = (((x - ox) % 64) + 64) % 64, dy = y - oy; return dx < 15 && dy >= 0 && dy < g.length && g[dy][dx] === 'x'; };
    const fs = [];
    for (let k = 0; k < 4; k++) fs.push(rowsAt(k % 2 ? BUD : LILY, k * 16 + 1, Y0 + 6));
    relief(im, anyOf(...fs), MB, 6, { raised: true, hi: 1, lo: 2, t: (x, y) => (hash(x >> 2, y >> 2, 3) < 0.12 ? -1 : 0) });
    return settle(im);
  } },

  // 11. Water and moss: dark damp marble ashlar, weeping stains from the joints, moss cushioned on the course tops, lichen coins
  { k: 'mossy_weeps', title: 'Water-stained marble with moss', kind: 'wall', paint() {
    const { im, blocks } = masonry(coursePlan(8, 8, 16, 30, 47, 6), MB, { base: 4, joint: 2, top: 1, east: 1, foot: 1, seed: 47, chip: 0.3 });
    wear(im, blocks, { share: 0.4, seed: 9, dark: 0.7 });
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 1, 47) * 62), y = Math.floor(hash(k, 2, 47) * 8) * 8 + 7, len = 14 + Math.floor(hash(k, 3, 47) * 30), d = 2 + (k % 3 === 0 ? 1 : 0);
      for (let j = 0; j < len; j++) { const wob = j > len * 0.5 && j % 7 > 3 ? 1 : 0; const taper = len - j < 5 ? 1 : d; for (let i = 0; i < taper; i++) { shift(im, x + i + wob, y + j, -1); if (i === 0 || (i === 1 && d === 3)) shift(im, x + i + wob, y + j, -1); } } }
    for (const [bx, by, w, h] of blocks) { if (hash(bx, by, 51) > 0.45) continue; const mw = 6 + Math.floor(hash(bx, by, 52) * Math.min(14, w - 8)), mx = bx + 2 + Math.floor(hash(bx, by, 53) * (w - mw - 3));
      for (let i = 0; i < mw; i++) { const hh = 1 + Math.round(1.4 * Math.sin(i * 0.9 + bx) ** 2 + (i % 5 < 2 ? 1 : 0)); for (let j = 0; j < hh; j++) P(im, mx + i, by + j, idx(GR, 2 + (j === 0 ? 1 : 0) + (i > mw / 2 && j === 0 ? 1 : 0) - (j >= 2 ? 1 : 0))); } }
    for (let k = 0; k < 5; k++) { const x = Math.floor(hash(k, 4, 47) * 58), y = 1 + Math.floor(hash(k, 5, 47) * 56); if (!((y % 8) < 3 || (y % 8) > 5)) continue; for (const [dx, dy, t] of [[0, 1, 1], [1, 0, 2], [2, 0, 2], [3, 1, 1], [1, 1, 2], [2, 1, 1]]) P(im, x + dx, y + dy, VG[t]); }
    return settle(im);
  } },

  // 12. Faded fresco: lime plaster with a swag of garlands and a madder dado, a patch fallen to show the marble beneath
  { k: 'fresco_plaster', title: 'Plaster with a faded garland, a patch fallen', kind: 'wall', paint() {
    const im = canvas(MB, 6);
    const T = mkField(12, { n: 3, maxf: 3 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const t = T(x * 1.0, y * 1.0); if (t > 0.45) P(im, x, y, MB[7]); else if (t < -0.55) P(im, x, y, MB[5]); }
    // madder dado
    for (let x = 0; x < 64; x++) for (let j = 0; j < 8; j++) { const y = 52 + j; P(im, x, y, idx(E.hall, j === 0 ? 5 : j < 6 ? 4 : j === 6 ? 3 : 2)); }
    for (let x = 0; x < 64; x++) { P(im, x, 51, MB[7]); P(im, x, 60, MB[4]); }
    // swags of garland, two to the tile, a bow where they hang from
    for (let s = 0; s < 2; s++) { const x0 = s * 32;
      for (let x = 0; x < 32; x++) { const u = (x - 16) / 16, y = 8 + Math.round(10 * (1 - u * u)); for (let k = 0; k < 3; k++) P(im, x0 + x, y + k, idx(GR, k === 0 ? 3 : 2));
        if (x % 4 === 1) { leaf(im, x0 + x - 1, y + 2 + (x % 8 === 1 ? 0 : -4), GR, 2, x % 8 === 1 ? 0 : 1); } }
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { P(im, x0 + dx, 7 + dy, idx(E.hall, 5)); P(im, x0 + 15 + dx, 17 + dy, idx(E.hall, 5)); }
      for (const [dx, dy, c] of [[-1, 0, 4], [-1, 1, 3], [2, 0, 4], [2, 1, 3], [0, 2, 3], [1, 2, 3]]) P(im, x0 + dx + 32 * 0, 7 + dy, idx(E.hall, c));
    }
    // a roundel, faded, with a bell in it
    const cx = 32, cy = 36; for (let y = 24; y < 49; y++) for (let x = 20; x < 45; x++) { const d = Math.hypot(x - cx + 0.5, y - cy + 0.5); if (d < 12.5 && d > 10.3) P(im, x, y, idx(E.hall, d > 11.5 ? 5 : 4)); }
    bell(im, cx - 4, cy - 4);
    for (let y = 30; y < 42; y++) for (let x = 26; x < 38; x++) { const c = Gt(im, x, y); if (BZ.includes(c)) P(im, x, y, idx(E.hall, [BZ.indexOf(c)].map((i) => (i >= 4 ? 5 : i >= 3 ? 4 : 3))[0])); }
    // a fallen patch, marble courses showing through it
    const fall = (x, y) => { const u = (x - 52) / 8.5, v = (y - 20) / 11; return u * u + v * v + 0.35 * Math.sin((x + y) * 0.8) * 0.2 < 1; };
    const { im: stone } = masonry(coursePlan(8, 8, 18, 30, 77, 6), MB, { base: 4, joint: 2, top: 1, east: 1, foot: 1, seed: 77 });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const xx = ((x % 64) + 64) % 64; if (fall(x, y) || fall(x - 64, y)) { const edge = !(fall(x - 1, y) && fall(x + 1, y) && fall(x, y - 1) && fall(x, y + 1)); P(im, x, y, edge ? MB[2] : Gt(stone, x, y)); } }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (!fall(x, y) && !fall(x - 64, y) && (fall(x - 1, y) || fall(x - 64 - 1, y) || fall(x, y + 1)) && Gt(im, x, y) !== MB[2]) P(im, x, y, MB[7]);
    return im;
  } },

  // 13. Two shafts of fluted columns standing close: drums 16 high, joints staggered, a flute every 4 px with its own light
  { k: 'fluted_drums', title: 'Fluted column shafts in stacked drums', kind: 'wall', paint() {
    const im = canvas(MB, 1);
    for (let c = 0; c < 2; c++) {
      const x0 = c * 32 + 2, W = 28;
      for (let x = 0; x < W; x++) {
        const u = x / (W - 1), curve = u < 0.1 ? 1 : u < 0.28 ? 3 : u < 0.48 ? 4 : u < 0.72 ? 5 : u < 0.88 ? 6 : 4, fp = x % 4, flute = fp === 0 ? 1 : fp === 1 ? 0 : fp === 2 ? 0 : -1;
        for (let y = 0; y < 64; y++) {
          const dy = (y + 4 + c * 8) % 16, dn = Math.floor((y + 4 + c * 8) / 16), tint = hash(dn, c, 17) < 0.3 ? -1 : hash(dn, c, 17) > 0.8 ? 1 : 0;
          let t = curve + flute + tint; if (dy === 15) t = 0; else if (dy === 14) t -= 1; else if (dy === 0) t += 2; else if (dy === 1) t += 1;
          P(im, x0 + x, y, idx(MB, t));
        }
      }
      for (let y = 0; y < 64; y++) { P(im, x0 - 1, y, MB[0]); P(im, x0 + W, y, MB[0]); }
    }
    for (const y of [0, 1, 2]) for (let x = 0; x < 64; x++) if ((x + 2) % 32 > 1 && (x + 2) % 32 < 30) { /* shafts only */ }
    return im;
  } },

  // 14. A pierced screen: marble bars bent into interlocked rings, the garden dark and green through the openings
  { k: 'pierced_screen', title: 'Pierced marble screen of interlocked rings', kind: 'wall', paint() {
    const im = canvas(LF, 1), B = mkField(21, { n: 4, maxf: 4 }), Sky = mkField(22, { n: 3, maxf: 2 });
    const ring = (x, y) => { for (const cx of [0, 32]) for (const cy of [0, 32]) for (const [ox, oy] of [[0, 0], [16, 16]]) { const d = Math.hypot(sd(x - cx - ox), sd(y - cy - oy)); if (Math.abs(d - 11.5) <= 1.7) return true; } return false; };
    // the garden behind: dark leaf, lighter leaf, a patch of night sky
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const f = B(x, y), sk = Sky(x + 5, y); P(im, x, y, sk > 0.35 ? SK[(f > 0 ? 4 : 3)] : f > 0.5 ? GR[2] : f > 0.15 ? LF[3] : f > -0.3 ? LF[2] : LF[1]); }
    for (let k = 0; k < 40; k++) { const x = Math.floor(hash(k, 1, 60) * 64), y = Math.floor(hash(k, 2, 60) * 64); if (Sky(x + 5, y) < 0.35) leaf(im, x, y, GR, 2, k % 2); }
    relief(im, ring, MB, 5, { raised: true, hi: 1, lo: 2, w: 1, t: (x, y) => ((x * 7 + y * 13) % 29 === 0 ? -1 : 0) });
    // a cast shadow of the bars on the leaves (to the lower left) and a boss where two rings cross
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (!ring(x, y) && (ring(x + 1, y - 1) || ring(x + 2, y - 2))) { const c = Gt(im, x, y); shift(im, x, y, -1); }
    return im;
  } },
];

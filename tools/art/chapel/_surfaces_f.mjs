// The Chapel's surfaces, part F: six stairs (64 x 64: four 16 px rises; the top five rows of each are the tread, then the nosing, then the riser).
import { Tx, mk, hash, idx, MB, ST, HL, DP, WD, IR, CP, GD, BZ, GL, GRd, GG, WX, fld, sd } from './_surfaces_kit.mjs';
const S = 64;
// fn(x, j, n, y) -> colour for row j (0..15) of step n, column x
const stairs = (fn) => { const tx = mk(S); for (let n = 0; n < 4; n++) for (let j = 0; j < 16; j++) for (let x = 0; x < 64; x++) tx.p(x, n * 16 + j, fn(x, j, n, n * 16 + j)); return tx.img(); };

export const PART_F = [
  // 1. nave steps: pale limestone treads, a brass nosing cut with a line of small letters, a riser inlaid with a black lozenge band
  { k: 'stair_nave_brass', title: 'Nave steps, brass nosing and lozenge riser', kind: 'stair', paint() {
    return stairs((x, j, n) => {
      if (j < 5) return idx(MB, [3, 5, 6, 6, 7][j] - ((x + n * 11) % 32 < 3 && j > 1 ? 1 : 0));
      if (j === 5) return idx(BZ, 6); if (j === 6) return idx(BZ, x % 6 < 3 && (x * 7 + n) % 5 !== 0 ? 3 : 4); if (j === 7) return idx(BZ, 2);
      if (j === 8) return idx(MB, 1);
      if (j === 15) return idx(MB, 3);
      const lx = (x + n * 8) % 16, d = Math.abs(lx - 8) + Math.abs(j - 12);
      if (j >= 10 && j <= 14) return d < 4 ? idx(ST, 1) : d < 5 ? idx(MB, 7) : idx(MB, 4);
      return idx(MB, j === 9 ? 5 : 4); });
  } },

  // 2. a newel stair in the bell tower: steep dished treads worn by ringers, a rope-groove, a riser of small rough blocks
  { k: 'stair_bell_tower', title: 'Worn tower steps, ringers dished the treads', kind: 'stair', paint() {
    return stairs((x, j, n) => {
      const dip = Math.max(0, 4 - Math.abs(sd(x - 28 - n * 7, 64)) / 3);
      if (j < 6) { const t = [3, 5, 6, 5, 4, 3][j] - (j > 0 && j - 1 < dip ? 1 : 0) + (j === 0 && dip > 1 ? 0 : 0); return idx(ST, t + 1); }
      if (j === 6) return idx(ST, 7); if (j === 7) return idx(ST, 2);
      const row = Math.floor((j - 8) / 4), off = (row + n) % 2 ? 6 : 0, lx = (x + off + n * 5) % 14;
      if ((j - 8) % 4 === 3 || lx === 13) return idx(ST, 1);
      return idx(ST, 3 + (hash(Math.floor((x + off + n * 5) / 14), row + n * 3, 4) < 0.3 ? 1 : 0) + ((j - 8) % 4 === 0 ? 1 : 0)); });
  } },

  // 3. crypt steps cut in grey limestone: the nosing broken, salt crusted along the foot of each riser, damp in the dished treads
  { k: 'stair_crypt_salt', title: 'Crypt steps, broken nosing, salt at the riser', kind: 'stair', paint() {
    const F = fld(64, 61, { n: 4, maxf: 4 });
    return stairs((x, j, n, y) => {
      const brk = F(x * 1.7 + n * 9, n * 5) > 0.35 ? 1 : 0;
      if (j < 5 + brk * 0) return idx(ST, [4, 5, 5, 4, 3][j] + (F(x, y) > 0.4 ? -1 : 0) + (j < 3 && (x + y) % 7 === 0 ? 0 : 0));
      if (j === 5) return brk ? idx(ST, 3) : idx(ST, 6); if (j === 6) return idx(ST, brk ? 2 : 3); if (j === 7) return idx(ST, 1);
      if (j >= 13) return F(x * 2, y * 3) > -0.1 ? idx(MB, 6 - (j === 15 ? 1 : 0) - (x % 5 < 2 && j === 13 ? 1 : 0)) : idx(ST, 3);
      return idx(ST, 3 + (F(x * 0.8, y * 0.8) > 0.2 ? 1 : 0) - (j === 8 ? 1 : 0)); });
  } },

  // 4. chancel steps under an oxblood runner held by brass rods: the carpet climbs tread and riser, bare stone either side
  { k: 'stair_chancel_runner', title: 'Altar steps with oxblood runner and brass rods', kind: 'stair', paint() {
    return stairs((x, j, n) => {
      const on = x >= 10 && x < 54, stone = j < 5 ? idx(MB, [4, 6, 6, 5, 4][j]) : j === 5 ? idx(MB, 7) : j === 6 ? idx(MB, 5) : j === 7 ? idx(MB, 1) : j === 15 ? idx(MB, 3) : idx(MB, 4 + (x % 32 === 0 ? -1 : 0));
      if (!on) return stone;
      const edge = x < 12 || x >= 52, bound = x === 10 || x === 53;
      if (j < 5) return bound ? idx(GD, 2) : idx(CP, [2, 3, 3, 2, 2][j] - (edge ? 1 : 0) + ((x + n) % 8 < 1 ? -1 : 0));
      if (j === 5 || j === 6) return j === 5 ? idx(BZ, 6) : idx(BZ, 3);
      if (j === 7) return idx(BZ, 1);
      return bound ? idx(GD, 2) : idx(CP, 1 + (j > 12 ? 0 : 1) - (edge ? 1 : 0) + (j === 8 ? -1 : 0) + ((x + n * 3) % 8 < 1 && j < 12 ? 0 : 0)); });
  } },

  // 5. oak choir steps: worn board treads with a rounded nosing, a riser of vertical planks nailed to a rail, dark under the lip
  { k: 'stair_choir_oak', title: 'Oak choir steps with plank risers', kind: 'stair', paint() {
    const G = fld(64, 71, { n: 5, maxf: 5, dir: 0 });
    return stairs((x, j, n, y) => {
      if (j < 5) { const g = G(x * 0.5 + n * 17, j * 6) > 0.45; return idx(WD, [4, 4, 4, 3, 3][j] - (g ? 1 : 0)); }
      if (j === 5) return idx(WD, 5); if (j === 6) return idx(WD, 2); if (j === 7) return idx(WD, 0);
      const pl = (x + n * 5) % 13; if (pl === 0) return idx(WD, 0); if (j === 8) return idx(WD, 1); if (j === 15) return idx(WD, 3);
      if ((j === 10 || j === 13) && pl === 6) return idx(IR, 4);
      return idx(WD, 2 + (pl > 9 ? 1 : 0) + (G(pl * 3 + n * 11, j * 0.5) > 0.5 ? -1 : 0)); });
  } },

  // 6. chantry steps in pale marble, the risers each inlaid with one white lily on a black ground in a brass frame
  { k: 'stair_lily_risers', title: 'Chantry steps, lily-inlaid risers', kind: 'stair', paint() {
    const lily = ['...x...|..xxx..|x.xxx.x|xxxxxxx|.xxxxx.|..xxx..|...x...'.split('|')];
    return stairs((x, j, n) => {
      if (j < 5) return idx(MB, [4, 6, 7, 6, 6][j] - ((x * 3 + n * 7) % 41 < 2 && j > 1 ? 1 : 0));
      if (j === 5) return idx(MB, 7); if (j === 6) return idx(MB, 5); if (j === 7) return idx(MB, 2);
      if (j === 15) return idx(MB, 3);
      const px = (x + 4) % 16, inBox = px >= 1 && px < 15 && j >= 9 && j <= 14;
      if (!inBox) return idx(MB, 4 - (j === 8 ? 1 : 0));
      if (px === 1 || j === 9) return idx(BZ, 5); if (px === 14 || j === 14) return idx(BZ, 2);
      const lx = px - 4, ly = j - 10; if (lx >= 0 && lx < 7 && ly >= 0 && ly < 4 && ['..x.x..', '.xxxxx.', 'x.xxx.x', '...x...'][ly][lx] === 'x') return idx(MB, 7);
      return idx(ST, 1); });
  } },
];

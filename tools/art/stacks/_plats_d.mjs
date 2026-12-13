// The Long Library's ledges, part D (10 hung from the vault on brass chains; chain eyes at both ends).
import { mk, oak, slab, fillR, rc, idx, hash, E, WD, BZ, WX, IR, HL, ST, LE, GR, GL, DP, SK, eyes, bk, tileBooks, brassStud, pull, plate, rng, BOOKS } from './_plats_kit.mjs';
const disc = (img, cx, cy, r, f) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d <= r + 0.3) img.px(cx + i, cy + j, f(i, j, d)); } };
const rope = (img, x, y0, y1, c = WX) => { for (let y = y0; y < y1; y++) { img.px(x, y, c[y % 2 ? 1 : 0]); } };
export function partD() {
  const K = [];
  // 31. a hung shelf: a plank with its books standing under it and a lower board, the chains at the ends of the upper plank
  K.push(mk('hung_shelf', 'Shelf slung on chains, books beneath', 24, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 14, WD[0]); T((x0, r, t) => tileBooks(img, x0, 18, 11, t + 41 + n, { wr: [3, 5] })); fillR(img, 0, W, 19, [4, 3, 2, 1], WD);
    T((x0, role) => { if (role === 'w' || role === 's') rc(img, x0, 5, 2, 18, WD[3]); if (role === 'e' || role === 's') rc(img, x0 + 14, 5, 2, 18, WD[4]); }); eyes(img, W, 1);
  }, { chain: true }));
  // 32. a scroll hanger: a beam with scrolls tied by their ribbons, hanging close side by side, ends tassel-free
  K.push(mk('scroll_hanger', 'Beam with hanging scrolls', 30, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 2, 1], WD);
    T((x0, role, t) => { const r = rng(t * 5 + n); for (let k = 0; k < 4; k++) { const x = x0 + 1 + k * 4, len = 14 + Math.floor(r() * 9), c = r() < 0.7 ? 1 : 3; rope(img, x + 1, 8, 11, [LE, GR, E.stone][Math.floor(r() * 3)].slice(2, 4)); rc(img, x, 11, 3, len, (i, j) => (j === 0 ? (c === 3 ? BZ[5] : WX[2]) : i === 0 ? (c === 3 ? BZ[3] : WX[0]) : i === 2 ? (c === 3 ? BZ[2] : WX[0]) : (c === 3 ? BZ[4] : WX[1]))); rc(img, x - 1, 11 + len - 1, 5, 1, WD[3]); } });
    eyes(img, W, 1);
  }, { chain: true }));
  // 33. map rollers: rolled maps hung in pairs from a bar by loops, brass finials at the ends
  K.push(mk('map_rollers', 'Rolled maps hung from a bar', 34, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 1], WD);
    T((x0, role, t) => { for (let k = 0; k < 2; k++) { const x = x0 + 2 + k * 7, len = 20 + ((t + k * 2) % 3) * 3; rc(img, x + 2, 7, 1, 4, BZ[3]); rc(img, x, 11, 5, len, (i, j) => (i === 0 ? WX[0] : i === 4 ? WX[0] : i === 3 ? WX[2] : WX[1])); rc(img, x, 11, 5, 1, WX[2]); for (let j = 12; j < 11 + len - 2; j += 4) rc(img, x + 1, j, 2, 1, BZ[2]); rc(img, x - 1, 11 + len, 7, 2, WD[3]); brassStud(img, x + 2, 11 + len + 2); } });
    eyes(img, W, 1);
  }, { chain: true }));
  // 34. an orrery beam: a beam with brass rods, each with a sphere of a planet, hung at different drops
  K.push(mk('orrery_beam', 'Beam hung with brass planet spheres', 34, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 1], WD);
    T((x0, role, t) => { const R = [[E.stone, 4], [E.earth, 5], [E.verdigris, 1], [E.bronze, 4], [E.hall, 5]]; for (let k = 0; k < 2; k++) { const cx = x0 + 4 + k * 8, drop = 13 + ((t * 2 + k * 3) % 4) * 3, rr = 3 + ((t + k) % 2), pc = R[(t * 2 + k) % 5]; for (let y = 7; y < drop; y++) { img.px(cx, y, BZ[4]); img.px(cx + 1, y, BZ[2]); } disc(img, cx, drop + rr, rr, (i, j, d) => idx(pc[0], pc[1] + (d > rr - 0.6 ? -1 : (i * 0.5 - j * 0.6) / rr > 0.35 ? 1 : 0))); if (rr === 4) for (let i = -5; i <= 5; i++) img.px(cx + i, drop + rr + 1 + (i > 1 ? 0 : 0), BZ[4 - (i < 0 ? 1 : 0)]); } });
    eyes(img, W, 1);
  }, { chain: true }));
  // 35. a lamp beam: oak beam, brass-bodied reading lamps with green glass shades hung by short chains (unlit)
  K.push(mk('lamp_beam', 'Beam with hung green-shaded lamps', 34, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 2, 1], WD);
    T((x0, role, t) => { const cx = x0 + 8; for (let y = 8; y < 14; y++) { img.px(cx, y, y % 2 ? BZ[3] : BZ[5]); } rc(img, cx - 1, 14, 3, 2, BZ[4]);
      for (let j = 0; j < 9; j++) { const hw = 2 + Math.floor(j * 0.7); rc(img, cx - hw, 16 + j, hw * 2, 1, (i) => (j === 0 ? GR[4] : i < 2 ? GR[1] : i >= hw * 2 - 2 ? GR[3] : GR[2])); } rc(img, cx - 4, 25, 8, 1, BZ[2]); rc(img, cx - 1, 26, 3, 5, (i) => BZ[i ? 3 : 4]); rc(img, cx - 3, 31, 7, 2, BZ[3]); });
    eyes(img, W, 1);
  }, { chain: true }));
  // 36. a chest of drawers slung on chains: a hung cabinet of small drawers with brass pulls, iron bands round it
  K.push(mk('hung_drawers', 'Drawer cabinet slung on chains', 30, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 22, WD[1]);
    T((x0, role, t) => { for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const x = x0 + 1 + c * 7, y = 6 + r * 7; rc(img, x, y, 7, 6, (i, j) => (j === 0 ? WD[5] : j === 5 ? WD[1] : i === 0 ? WD[3] : i === 6 ? WD[5] : WD[4])); rc(img, x + 2, y + 2, 3, 1, BZ[4]); } });
    for (const y of [9, 20]) for (let x = 0; x < W; x++) { img.px(x, y, IR[3]); } fillR(img, 0, W, 27, [3, 2, 1], WD); eyes(img, W, 1);
  }, { chain: true }));
  // 37. an iron lift floor: the dumbwaiter's open frame of flat bars, riveted, with a stack of books riding in the box
  K.push(mk('iron_lift_floor', 'Iron lift platform with a load of books', 26, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 1], IR); for (let y = 5; y < 20; y++) for (let x = 0; x < W; x++) img.px(x, y, IR[0]);
    for (let x = 0; x < W; x++) { for (const y of [5, 19]) { img.px(x, y, IR[4]); img.px(x, y + 1, IR[2]); } }
    T((x0, role, t) => { for (let i = 0; i < 16; i += 8) for (let y = 5; y < 20; y++) { img.px(x0 + i, y, IR[3]); img.px(x0 + i + 1, y, IR[1]); } const r = rng(t * 3 + n); let y = 19; for (let k = 0; k < 3; k++) { const c = BOOKS[Math.floor(r() * BOOKS.length)], h = 3 + Math.floor(r() * 2); for (let j = 0; j < h; j++) rc(img, x0 + 2, y - j, 12, 1, j === 0 ? idx(c.R, c.b + 1) : j === h - 1 ? idx(c.R, c.b - 1) : WX[1]); y -= h; } });
    fillR(img, 0, W, 21, [4, 3, 1], IR); eyes(img, W, 1);
  }, { chain: true }));
  // 38. a brass grating deck: bars in two directions, brass, the dark below showing through; a rim plate
  K.push(mk('brass_grating_deck', 'Brass grating deck', 14, BZ[0], (img, n, W, T) => {
    for (let x = 0; x < W; x++) { img.px(x, 0, BZ[4]); img.px(x, 1, BZ[4]); img.px(x, 2, BZ[3]); img.px(x, 3, BZ[2]); }
    for (let y = 4; y < 11; y++) for (let x = 0; x < W; x++) { const bar = x % 4 < 2; img.px(x, y, bar ? BZ[y < 6 ? 4 : 3 - (y > 8 ? 1 : 0)] : DP[0]); }
    for (let x = 0; x < W; x++) { img.px(x, 11, BZ[3]); img.px(x, 12, BZ[2]); img.px(x, 13, BZ[1]); }
    eyes(img, W, 4);
  }, { chain: true }));
  // 39. an ink tray: a hung board with wells, glass inkwells in a row, a stained blotter edge below
  K.push(mk('ink_tray', 'Hung tray of inkwells', 28, WD[0], (img, n, W, T) => {
    oak(img, n); rc(img, 0, 5, W, 14, WD[1]);
    T((x0, role, t) => { for (let k = 0; k < 2; k++) { const cx = x0 + 4 + k * 8; rc(img, cx - 3, 8, 7, 9, (i, j) => (j === 0 ? IR[5] : i === 0 ? IR[2] : i === 6 ? IR[4] : IR[3])); rc(img, cx - 1, 6, 3, 2, IR[2]); rc(img, cx - 2, 11, 5, 3, SK[2]); img.px(cx + 1, 12, SK[5]); } });
    fillR(img, 0, W, 19, [4, 3, 2, 1, 1], WD); rc(img, 0, 24, W, 4, (i, j) => (j === 0 ? WX[0] : j === 3 ? LE[1] : LE[2])); eyes(img, W, 1);
  }, { chain: true }));
  // 40. a quill tray: a brass rail along the edge, quills lying flat in an open tray with a deep wooden lip
  K.push(mk('quill_rack', 'Hung tray of lying quills', 26, WD[0], (img, n, W, T) => {
    oak(img, n); fillR(img, 0, W, 5, [3, 2, 1], WD); rc(img, 0, 8, W, 9, WD[0]);
    for (let x = 0; x < W; x++) { img.px(x, 7, BZ[4]); img.px(x, 8, BZ[2]); }
    T((x0, role, t) => { const r = rng(t * 3 + n + 6); for (let k = 0; k < 4; k++) { const y = 10 + k * 2, x = x0 + 1 + Math.floor(r() * 3), len = 11 + Math.floor(r() * 4); for (let i = 0; i < len; i++) img.px(x + i, y, i < 4 ? WX[0] : WX[1 + (i > 5 ? 1 : 0)]); if (len > 11) img.px(x + len, y, WX[0]); } });
    rc(img, 0, 17, W, 8, (i, j) => (j === 0 ? WD[5] : j === 7 ? WD[0] : j < 3 ? WD[4] : WD[3])); fillR(img, 0, W, 25, [1], WD); eyes(img, W, 1);
  }, { chain: true }));
  return K;
}

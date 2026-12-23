// What stands about in the scenes of the city and the later scenes of the castle (src/scenes/): painted here, packed with the rest of `sceneprops` by
// tools/art/packs/castlefolk.mjs. Each hands back { img, ox, oy }: the picture and the spot of it that goes on the floor. Lit from the upper left.
//   poster              the reward for Lord Straker, drawn by Lord Velscour (the scarf has a tongue; there are no hands)
//   boots               what the Duke left of Lord Velscour's likeness in bronze
//   tomb                a very good headstone, with the wrong name on it
//   wig_0, wig_1        the Duke's second-best, on its stand; and the same when what lives in it moves
//   chess_0..2          Lord Velscour's board: as it stands; with a pawn down; with the king down
//   vase_a, vase_b (and _x, broken), swan     what stood behind him when he dared Straker to strike
//   goose_0, goose_1, goose_h      a goose, going; and saying so
//   act_s, act_v        a scarf and a knot of tow for whoever plays Straker; a paper crown and a curtain for whoever plays Velscour
//   supper              a table laid for four
//   mail, sock          four hundred letters, in advance; and month three
//   toll                the desk of a man who has no change
import { Img, grid, clamp } from './px.mjs';
import { ENV as E, HERO as H, ARMS as A, FOLK as F } from './palette.mjs';

const INK = E.stone[0], W = E.wood, G = E.gold, I = E.iron, V = A.ivory, P = E.wax, LIN = A.linen, M = E.marble;
export const ink = (img) => { const O = new Img(img.w + 2, img.h + 2); for (let y = -1; y <= img.h; y++) for (let x = -1; x <= img.w; x++) { const q = img.get(x, y); if (q) O.px(x + 1, y + 1, q); else if (img.get(x - 1, y) || img.get(x + 1, y) || img.get(x, y - 1) || img.get(x, y + 1)) O.px(x + 1, y + 1, INK); } return O; };
const L = { A: '010101111101101', B: '110101110101110', D: '110101101101110', E: '111100110100111', H: '101101111101101', I: '111010010010111', K: '101101110101101', L: '100100100100111', N: '111101101101101', O: '111101101101111', R: '110101110101101', S: '011100010001110', T: '111010010010010', W: '101101101111101', V: '101101101101010', U: '101101101101111', C: '011100100100011' };
const word = (img, s, x0, y0, c) => [...s].forEach((ch, k) => { for (let q = 0; q < 15; q++) if (L[ch] && L[ch][q] === '1') img.px(x0 + k * 4 + (q % 3), y0 + (q / 3 | 0), c); });
const out = (img, ox, oy) => { const q = ink(img); return { img: q, ox: ox ?? (q.w >> 1), oy: oy ?? q.h }; };
const round = (img, cx, cy, rx, ry, f) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry, d = a * a + b * b; if (d > 1) continue; const c = f(-a * 0.6 - b * 0.8, Math.sqrt(d), x, y); if (c) img.px(x, y, c); } };

function poster() {   // on two posts and a board, under a little roof
  const img = new Img(50, 70), K = E.stone[1], X = A.plum;
  for (const x of [5, 42]) for (let y = 6; y < 70; y++) { img.px(x, y, W[4]); img.px(x + 1, y, W[3]); img.px(x + 2, y, W[1]); }
  for (let y = 0; y < 6; y++) for (let x = 5 - y; x < 45 + y; x++) img.px(x, y, y === 0 ? W[5] : y === 5 ? W[1] : (x + y * 2) % 9 === 0 ? W[1] : W[y < 3 ? 4 : 3]);
  for (let y = 9; y < 54; y++) for (let x = 3; x < 47; x++) img.px(x, y, y === 9 ? W[4] : y % 9 === 8 ? W[1] : (x * 5 + (y / 9 | 0) * 13) % 23 === 0 ? W[1] : W[2]);
  for (let y = 11; y < 52; y++) for (let x = 9; x < 41; x++) img.px(x, y, (x < 11 && y < 14) || (x > 38 && y > 49) ? P[0] : x > 38 || y > 49 ? P[1] : P[2]); for (const [x, y] of [[11, 12], [37, 12], [11, 49], [37, 49]]) { img.px(x, y, I[4]); img.px(x, y + 1, I[1]); }
  word(img, 'WANTED', 13, 14, A.crimson[1]);
  const g = grid([   // his hand, which is not a steady one
    '..........kk............',
    '.........kkkk...........',
    '......kkkkkkkkk.........',
    '....kkk.......kk........',
    '.kk.k..........k.kk.....',
    'k..kk..kk..kk..kk..k....',
    '.kkkk..kk..kk..kkkk.....',
    '....k...........k.......',
    '....k..kkkkkkk..k.......',
    '....kk.k.k.k.k.k........',
    '.....kk........k........',
    '..XXXXXkkkkkkkkXXXX.....',
    '..XxxxXXXXXXXXXxxxXXX...',
    '..XXXXxxxxxxxxxXXXxxXXX.',
    '.....kXXXXXXXXXk.XXXxxXr',
    '.....k........k....XXXr.',
    '.kkkkk........kkkkk...r.',
    '.....k........k.........',
    '.....k..kkkk..k.........',
    '.....k..k..k..k.........',
    '.....kkkk..kkkk.........'], { k: K, X: X[3], x: X[2], r: A.crimson[3] });
  img.blit(g, 14, 22); for (let x = 14; x < 36; x++) if (x % 7 < 5) { img.px(x, 46, E.stone[4]); } return out(img);
}

function boots() {   // forty feet of him, once; the plinth and the boots are what would not melt
  const img = new Img(72, 62), B = E.bronze, S = E.stone, top = 40;
  for (let y = top; y < 62; y++) { const m = y < top + 4 || y > 57 ? 0 : 4; for (let x = m; x < 72 - m; x++) { const v = y === top || y === 58 ? S[6] : y < top + 3 ? S[5] : y === top + 3 || y === 61 ? S[1] : x < m + 2 ? S[5] : x > 69 - m ? S[2] : S[(x * 3 + y) % 31 === 0 ? 3 : 4]; img.px(x, y, v); } }
  for (let y = 47; y < 56; y++) for (let x = 17; x < 55; x++) img.px(x, y, y === 47 || x === 17 ? G[1] : y === 55 || x === 54 ? G[4] : G[2]); word(img, 'VELSCOUR', 20, 49, G[5]);
  const boot = (x0, dk) => { const C = (k) => B[clamp(k - dk, 0, 6)], shaft = [[3, 15], [2, 16], [2, 16], [3, 16], [3, 16], [3, 15], [4, 15], [4, 15], [4, 15], [4, 15], [4, 16], [4, 16], [3, 17], [3, 18]];
    // the shaft, sawn off through the shin; the foot, its toe turned up; and a heel you could stand a candle on
    for (let i = 0; i < 14; i++) { const [a, b] = shaft[i], y = 6 + i; for (let x = a; x < b; x++) { const t = (x - a) / (b - a); img.px(x0 + x, y, i === 12 ? C(2) : t < 0.14 ? C(4) : t < 0.34 ? C(6) : t < 0.6 ? C(4) : t < 0.84 ? C(3) : C(1)); } }
    [[2, 5], [4, 9], [7, 12], [11, 14]].forEach(([a, b], i) => { for (let x = a; x < b; x++) for (let y = 6 - [2, 4, 1, 3][i]; y < 7; y++) img.px(x0 + x, y, x === a ? C(5) : C(x === b - 1 ? 1 : 3)); });
    for (let i = 0; i < 9; i++) { const a = [3, 3, 3, 4, 5, 8, 12, 15, 18][i], b = [19, 21, 23, 25, 27, 28, 29, 29, 28][i], y = 20 + i; for (let x = a; x < b; x++) img.px(x0 + x, y + 3, i === 0 || (i < 4 && x > b - 4) ? C(6) : i > 6 ? C(1) : x > a + 14 ? C(4) : C(3)); } for (let x = 3; x < 18; x++) for (let y = 20; y < 23; y++) img.px(x0 + x, y, x < 6 ? C(5) : x < 12 ? C(4) : C(2));
    for (let y = 26; y < 40; y++) { const w = y < 30 ? 6 : y < 36 ? 5 : 6; for (let x = 0; x < w; x++) img.px(x0 + 3 + x, y, x === 0 ? C(5) : x === 1 ? C(6) : x < 4 ? C(3) : C(1)); } for (let x = 13; x < 29; x++) for (let y = 32; y < 40; y++) if (y > 31 + (x < 17 ? (17 - x) * 2 : 0)) img.px(x0 + x, y, y > 37 ? C(1) : y < 34 ? C(4) : C(3));
    img.rect(x0 + 9, 15, 5, 4, C(1)); img.rect(x0 + 10, 16, 3, 2, G[4]); };
  boot(5, 1); boot(36, 0); for (const [x, y, n] of [[9, 12, 5], [41, 26, 4], [58, 30, 5], [45, 9, 4]]) for (let i = 0; i < n; i++) { img.px(x, y + i, E.verdigris[2]); if (i < n - 2) img.px(x + 1, y + i, E.verdigris[1]); } return out(img);
}

function tomb() {
  const w = 40, h = 52, img = new Img(w, h), S = E.stone, arch = (x) => (Math.abs(x - 19.5) < 15 ? Math.round(9 - Math.sqrt(Math.max(0, 225 - (x - 19.5) ** 2)) * 0.6) : 12);
  for (let x = 2; x < 38; x++) for (let y = Math.max(0, arch(x)); y < 46; y++) { const e = Math.min(x - 2, 37 - x, y - arch(x)); img.px(x, y, x < 4 || y - arch(x) < 1 ? S[7] : x > 35 ? S[3] : e === 3 ? S[3] : e === 4 ? S[7] : (x * 7 + y * 3) % 53 === 0 ? S[5] : S[6]); }
  for (let y = 46; y < 52; y++) for (let x = 0; x < w; x++) img.px(x, y, y === 46 ? S[7] : y === 51 ? S[2] : x > 37 ? S[3] : S[5]);
  // the corners: he did them twice
  for (const [cx, s] of [[8, 1], [31, -1]]) for (const [cy, t] of [[14, 1], [44, -1]]) for (const [x, y] of [[0, 0], [1, 0], [2, 0], [3, 1], [0, 1], [0, 2], [1, 3], [2, 2], [4, 0], [0, 4]]) { img.px(cx + x * s, cy + y * t, G[4]); }
  const cut = (s, x, y) => { word(img, s, x + 1, y + 1, S[7]); word(img, s, x, y, S[1]); }; cut('HERE', 12, 13); cut('LIES', 12, 20); cut('LORD', 12, 27); word(img, 'BAKER', 11, 35, G[1]); word(img, 'BAKER', 10, 34, G[5]);
  for (const [x, y] of [[1, 47], [2, 46], [5, 47], [36, 46], [38, 47]]) { img.px(x, y - 1, E.grass[4]); img.px(x, y, E.grass[3]); } return out(img);
}

function wig(k) {   // the Duke's second-best, and who has it now
  const img = new Img(38, 66), C = [V[1], V[2], V[3], V[4], M[7]];
  for (let y = 40; y < 62; y++) { const n = y < 44 ? 3 : 2; for (let x = 19 - n; x < 19 + n; x++) img.px(x, y, x < 19 ? W[4] : W[2]); } for (let y = 62; y < 66; y++) for (let x = 19 - (y - 57) * 2; x < 19 + (y - 57) * 2; x++) img.px(x, y, y === 62 ? W[5] : y === 65 ? W[1] : W[3]);
  round(img, 19, 24, 9, 12, (l) => (l > 0.2 ? W[4] : W[3]));
  // sausages of hair, row on row, each lit along its top; the last of them hang to the shoulder
  const curl = (x, y, rx, ry) => round(img, x, y, rx, ry, (l, d) => (d > 0.86 && l < 0.1 ? C[0] : l > 0.55 ? C[4] : l > 0.1 ? C[3] : l > -0.45 ? C[2] : C[1])), u = k ? 2 : 0;
  for (const [x, y, a, b] of [[8, 38, 5, 4], [30, 38, 5, 4], [6, 31, 5.4, 4], [32, 31, 5.4, 4], [7, 24, 5.4, 4.4], [31, 24, 5.4, 4.4], [9, 17, 5.4, 4.6], [29, 17 - u, 5.4, 4.6], [13, 10, 6, 5], [25, 10 - u, 6, 5], [19, 6 - (k ? 1 : 0), 7, 5], [19, 13, 5, 4], [8, 45, 4, 3.4], [30, 45, 4, 3.4]]) curl(x, y, a, b);
  if (k) { const m = ink(grid(['..mm..mm..', '.mpM.mpM..', '.mMMMMMMm.', 'mMMMeMMMMm', 'mMMMMMMMMn', '.mMMMMMMm.', '..mmmmmm..'], { m: F.grey[1], M: F.grey[3], e: INK, p: A.crimson[4], n: A.crimson[3] })); img.blit(m, 19, 1); } else { img.px(26, 8, INK); img.px(27, 8, INK); img.px(28, 8, INK); }
  for (const [x, y] of [[12, 51], [13, 52], [26, 51], [25, 52]]) img.px(x, y - 3, A.plum[3]); return out(img);
}

function chess(k) {   // played from the west side, whites to him; the pieces stand as tall as a hand
  const img = new Img(64, 54), t = 24, B = A.ebony, D = [B[1], B[2], B[3], B[4]], N = [V[1], V[2], V[3], V[4]];
  for (let y = t; y < 54; y++) for (let x = 0; x < 64; x++) { if (y < t + 3) img.px(x, y, y === t ? (((x >> 3) & 1) ? V[4] : W[1]) : y === t + 1 ? W[5] : W[3]); else if (y < t + 7) { if (x > 2 && x < 61) img.px(x, y, y === t + 6 ? W[1] : (x % 13 === 5 ? W[1] : W[4])); } else { const leg = (a) => x >= a && x < a + 4; if (leg(6) || leg(54)) img.px(x, y, x % 48 === 6 ? W[4] : y > 50 ? W[1] : W[2]); else if (y === 46 && x > 9 && x < 55) img.px(x, y, W[3]); } }
  const man = (x, kind, C, down) => { const R = { p: ['.ll.', '.lm.', '.md.', 'lmmd'], r: ['l.m.d', 'lmmmd', '.lmd.', '.lmd.', '.lmd.', 'lmmmd'], n: ['.ll..', 'lmmd.', 'mlmmd', '..mmd', '.lmd.', 'lmmmd'], b: ['..l..', '.lmd.', '.lmd.', '..m..', '.lmd.', '.lmd.', 'lmmmd'], q: ['l.l.d', 'lmmmd', '.lmd.', '..m..', '.lmd.', '.lmd.', '.lmd.', 'lmmmd'], k: ['..g..', '.ggg.', '..g..', 'lmmmd', '.lmd.', '.lmd.', '.lmd.', '.lmd.', 'lmmmd'] }[kind]; const q = grid(R, { l: C[3], m: C[2], d: C[0], g: G[4] }); if (!down) img.blit(q, x, t - q.h); else for (let j = 0; j < q.h; j++) for (let i = 0; i < q.w; i++) { const c = q.get(i, j); if (c) img.px(x - q.h + 3 + (q.h - 1 - j), t - q.w + i, c); } };
  man(2, 'r', N); man(8, 'n', N); man(14, 'q', N); man(20, 'k', N); man(26, 'p', N); man(31, 'p', D, k === 1); man(37, 'p', D); man(42, 'b', D); if (k === 2) man(54, 'k', D, 1); else man(48, 'k', D); man(55, 'r', D); return out(img);
}

const PED = (img, x0, y0) => { for (let y = y0; y < y0 + 26; y++) { const a = y < y0 + 3 || y > y0 + 22 ? 0 : 3; for (let x = a; x < 22 - a; x++) img.px(x0 + x, y, y === y0 || y === y0 + 23 ? M[7] : y === y0 + 2 || y === y0 + 25 ? M[2] : x < a + 2 ? M[6] : x > 19 - a ? M[2] : (x - a) % 5 === 3 && a ? M[3] : M[4]); } };
function vase(kind, broke) {
  const img = new Img(26, 62), T = kind === 'a' ? [A.obsidian[2], F.slate ? F.slate[2] : E.glass[1], E.ice[2], E.ice[4], E.ice[6]] : [A.copper[0], A.copper[1], A.copper[2], A.copper[3], A.copper[4]]; PED(img, 2, 36);
  const prof = kind === 'a' ? [4, 5, 4, 3, 3, 3, 4, 5, 7, 8, 9, 10, 10, 10, 10, 10, 10, 9, 9, 8, 8, 7, 7, 6, 6, 5, 5, 4, 4, 4, 5, 5] : [5, 6, 5, 4, 4, 4, 4, 5, 7, 9, 10, 11, 11, 11, 11, 11, 11, 10, 10, 9, 9, 8, 7, 7, 6, 5, 4, 4, 3, 3, 5, 6], n = prof.length;
  for (let i = 0; i < n; i++) { const r = prof[i], y = 36 - n + i; if (broke && i < 22 + [3, 0, 4, 1, 5, 2, 0, 3][(i * 3) & 7] * 0) continue; for (let x = -r; x < r; x++) { if (broke && i < 22 + [0, 3, 5, 1, 4, 2, 6, 0][(x + 40) & 7]) continue; const v = (x + r) / (2 * r); img.px(13 + x, y, v < 0.12 ? T[2] : v < 0.3 ? T[4] : v < 0.62 ? T[3] : v < 0.86 ? T[2] : T[1]); } }
  if (!broke) { if (kind === 'a') { for (const [y, r] of [[13, 7], [26, 7], [5, 3]]) for (let x = -r; x < r; x++) img.px(13 + x, y, M[7]); for (const [x, y] of [[7, 17], [13, 16], [18, 17]]) for (const [a, b] of [[0, 0], [1, 1], [-1, 1], [0, 2], [2, 2], [-2, 2], [0, 3], [1, 4], [-1, 4], [0, 5]]) img.px(x + a, y + b, M[7]); }
    else { for (const y of [13, 25]) for (let x = -9; x < 9; x++) img.px(13 + x, y, A.ebony[1]); const horse = grid(['.....kk.', '....kkkk', 'k.kkkk..', 'kkkkkk..', '.kkkkk..', '.k.k.kk.', 'k..k...k'], { k: A.ebony[0] }); img.blit(horse, 4, 16); img.blit(horse, 13, 16); for (const s of [-1, 1]) for (const [a, b] of [[5, 6], [7, 6], [8, 7], [9, 8], [9, 9], [9, 10], [8, 11]]) img.px(13 + s * a - (s > 0 ? 1 : 0), b, T[s < 0 ? 4 : 1]); } }
  else for (const [x, y, w] of [[2, 58, 5], [17, 60, 6], [9, 61, 4], [22, 57, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, y, T[i < 2 ? 4 : 2]); if (i && i < w - 1) img.px(x + i, y - 1, T[3]); } return out(img);
}
function swan() {   // it was meant for a swan
  const img = new Img(26, 52), C = [V[0], V[1], V[2], V[3], V[4]]; PED(img, 2, 26);
  round(img, 13, 20, 10, 6.4, (l) => (l > 0.5 ? C[4] : l > 0 ? C[3] : l > -0.5 ? C[2] : C[1])); for (let y = 6; y < 18; y++) { const x = [3, 2, 2, 2, 3, 4, 4, 5, 5, 6, 6, 7][y - 6]; for (let i = 0; i < 5; i++) img.px(x + i, y, i < 1 ? C[3] : i < 3 ? C[4] : C[1]); } round(img, 6, 5, 4, 3.4, (l) => (l > 0.2 ? C[4] : l > -0.4 ? C[3] : C[1]));
  img.rect(0, 5, 3, 2, A.ochre[3]); img.px(0, 7, A.ochre[2]); img.px(5, 4, INK); for (const [x, y] of [[14, 15], [15, 14], [16, 13], [17, 13], [18, 14], [19, 15], [20, 14], [21, 13], [22, 14], [21, 15], [20, 16]]) img.px(x, y, C[3]); for (const [x, y] of [[10, 22], [11, 22], [12, 21], [16, 22], [17, 22], [18, 21]]) img.px(x, y, C[1]);
  for (const [x, y] of [[11, 17], [12, 18], [12, 19], [13, 20], [13, 21]]) img.px(x, y, E.stone[3]); return out(img);   // (it has been dropped, and mended)
}

function goose(k) {   // facing east. She goes as if she owned the place
  const img = new Img(38, 40), C = [M[3], M[4], M[5], M[6], M[7]], O = A.ochre, b = k === 1 ? 1 : 0, hx = k === 'h' ? 3 : 0, hy = k === 'h' ? 3 : 0;
  const leg = (x, y1, f) => { for (let y = 29; y < y1; y++) { img.px(x, y, O[3]); img.px(x + 1, y, O[1]); } for (let i = 0; i < 5; i++) { img.px(x + i, y1, O[i < 3 ? 4 : 3]); if (i > 0) img.px(x + i, y1 + 1, O[2]); } void f; };
  if (k === 0) { leg(12, 37); leg(19, 36); } else if (k === 1) { leg(10, 36); leg(20, 37); } else { leg(13, 37); leg(18, 37); }
  round(img, 15, 23 - b, 13, 8.4, (l, d, x) => (l > 0.52 ? C[4] : l > 0.02 ? C[3] : l > -0.46 ? C[2] : x < 8 ? C[0] : C[1]));
  for (const [x, y, c] of [[0, 17, 3], [1, 17, 4], [2, 18, 4], [1, 18, 3], [3, 19, 4], [2, 19, 3], [0, 16, 4], [3, 18, 4], [4, 18, 4]]) img.px(x, y - b, C[c]);   // (her tail, up)
  for (let i = 0; i < 3; i++) for (let x = 5 + i * 2; x < 20 - i; x++) img.px(x, 22 - b + i * 3 + (x > 16 - i ? -1 : 0), C[i === 2 ? 0 : 1]); for (let x = 7; x < 18; x++) img.px(x, 21 - b, C[4]);   // (the wing, in three rows)
  const N = k === 'h' ? [[24, 18], [25, 17], [26, 16], [27, 15], [28, 14], [28, 13], [29, 12], [29, 11]] : [[23, 19], [24, 17], [25, 15], [25, 13], [25, 11], [25, 9], [25, 8], [25, 7]];
  for (const [x, y] of N) for (let i = -2; i < 4; i++) for (let j = 0; j < 3; j++) img.px(x + i, y + j - b, i < 0 ? C[4] : i < 2 ? C[3] : C[1]);
  const X = 27 + hx, Y = 6 + hy - b; round(img, X, Y, 4.4, 3.6, (l) => (l > 0.2 ? C[4] : l > -0.5 ? C[3] : C[1])); img.px(X + 1, Y - 1, INK); img.px(X + 1, Y, INK);
  if (k === 'h') { for (let i = 0; i < 5; i++) { img.px(X + 4 + i, Y - 2 - (i >> 1), O[4]); img.px(X + 4 + i, Y - 1 - (i >> 1), O[3]); img.px(X + 4 + i, Y + 2 + (i >> 1), O[2]); } img.px(X + 4, Y, A.crimson[3]); img.px(X + 5, Y, A.crimson[3]); img.px(X + 4, Y + 1, A.crimson[2]); } else { for (let i = 0; i < 5; i++) { img.px(X + 4 + i, Y - 1 + (i > 2 ? 1 : 0), O[4]); if (i < 4) img.px(X + 4 + i, Y + (i > 2 ? 1 : 0), O[3]); if (i < 3) img.px(X + 4 + i, Y + 1, O[1]); } }
  return out(img, 17);
}

// for the play: laid over whoever has the part (their feet at its own)
function act(who) {
  if (who === 's') { const X = A.plum, img = grid(['.....hh.......', '....hHHh......', '....hHhh......', '.....hh.......', '..............', '..............', '..............', '..............', '..............', '..............', '..............', '..............', '..............', '...XXXXXXX....', '..XXYYYYYXX...', '..xXXXXXXXx...', '.Xxxxxxxxx....', '.XYX..........', '.XYX..........', 'XXYx..........', 'XYXx..........', 'XYx...........', 'XXx...........', '.X.X..........'], { X: X[3], Y: X[4], x: X[1], h: H.hair[1], H: H.hair[3] }); return out(img, 8, 62); }
  const img = grid(['..G..G..G..', '..Gg.G.gG..', '..GGgGgGG..', '..GGGGGGG..', '..ggggggg..', '...........', '...........', '...........', '...........', '...........', '...........', '...........', '...........', '...RRRRR...', '..RrRRrRR..', '.RRrRRrRRR.', '.RrRRrRRrR.', 'RRrRRrRRrRR', 'RrRRrRRRrRR', 'RrRRrRRRrRR'], { G: P[2], g: P[0], R: A.crimson[2], r: A.crimson[1] }); return out(img, 6, 62);
}

function supper() {   // a plank table, four bowls, a pot, a candle in a bottle; there is a stool to each
  const w = 92, img = new Img(w, 40), t = 14, C = A.copper;
  for (const x of [6, 28, 58, 78]) { for (let i = 0; i < 9; i++) { img.px(x + i, 27, W[4]); img.px(x + i, 28, W[2]); } for (const q of [1, 7]) for (let y = 29; y < 40; y++) img.px(x + q, y, q < 4 ? W[3] : W[1]); }
  for (let y = t; y < 40; y++) for (let x = 0; x < w; x++) { if (y < t + 3) img.px(x, y, y === t ? W[5] : y === t + 2 ? W[1] : (x % 31 === 17 ? W[2] : W[4])); else if ((x > 14 && x < 19) || (x > 72 && x < 77)) img.px(x, y, x === 15 || x === 73 ? W[4] : x === 18 || x === 76 ? W[1] : W[2]); else if (y === 32 && x > 18 && x < 73) img.px(x, y, W[2]); }
  for (const x of [4, 24, 58, 78]) { for (let i = 0; i < 10; i++) { img.px(x + i, t - 4, i < 1 || i > 8 ? W[4] : A.ochre[i < 5 ? 4 : 3]); img.px(x + i, t - 3, W[i < 3 ? 5 : i < 7 ? 4 : 2]); if (i && i < 9) img.px(x + i, t - 2, W[i < 4 ? 4 : 2]); if (i > 1 && i < 8) img.px(x + i, t - 1, W[2]); } }
  for (let y = 3; y < t; y++) for (let x = 38; x < 50; x++) { if (y === 3 && (x < 40 || x > 47)) continue; img.px(x, y, y < 5 ? (y === 3 ? A.ochre[3] : C[4]) : x < 40 ? C[3] : x < 43 ? C[4] : x < 47 ? C[2] : C[1]); } img.px(37, 5, C[3]); img.px(50, 5, C[1]); img.px(36, 6, C[3]); img.px(51, 6, C[1]);
  for (let y = 7; y < t; y++) for (let x = 53; x < 56; x++) img.px(x, y, x === 53 ? E.glassG[4] : E.glassG[2]); for (let y = 3; y < 7; y++) { img.px(54, y, P[2]); img.px(53, y, y > 4 ? P[1] : 0); } img.px(54, 0, E.flame[5]); img.px(54, 1, E.flame[4]); img.px(54, 2, E.flame[3]); return out(img);
}

function mail() {   // a postman's sack, with a year in it
  const img = new Img(34, 36), S = A.ash; round(img, 17, 25, 15, 11, (l, d, x) => (l > 0.5 ? S[4] : l > 0 ? S[3] : l > -0.5 ? S[2] : S[1])); for (let y = 11; y < 24; y++) for (let x = 6; x < 28; x++) if (x > 6 + (y - 11) * -0.2 && !img.get(x, y)) img.px(x, y, x < 10 ? S[4] : x < 20 ? S[3] : S[2]); for (let x = 5; x < 29; x++) { img.px(x, 13, S[1]); img.px(x, 12, S[4]); }
  const e = (x, y, s) => { img.rect(x, y, 10, 7, P[2]); for (let i = 0; i < 5; i++) { img.px(x + i, y + (i * 0.8 | 0), P[0]); img.px(x + 9 - i, y + (i * 0.8 | 0), P[0]); } img.hline(x, x + 9, y + 6, P[1]); img.rect(x + 4, y + 3, 2, 2, s ? A.crimson[3] : E.glass[2]); for (let q = -1; q < 11; q++) if (!img.get(x + q, y - 1)) img.px(x + q, y - 1, 0); };
  e(4, 4, 1); e(17, 5, 0); e(10, 1, 1); for (let x = 5; x < 29; x++) for (let y = 10; y < 12; y++) img.px(x, y, y === 10 ? S[4] : S[3]); img.rect(9, 19, 16, 9, S[1]); img.rect(10, 20, 14, 7, H.leather[3]); img.rect(10, 20, 14, 1, H.leather[4]); img.rect(16, 23, 2, 2, G[4]); return out(img);
}
const sock = () => out(grid(['rRRRRr..', 'wWWWWw..', 'rRRRRr..', 'wWWWWw..', 'rRRRRr..', 'wWWWWw..', 'rRRRRrr.', 'wWWWWWWw', 'rRRRRRRR', '.wWWWWWw', '..rrrrr.'], { r: A.crimson[1], R: A.crimson[3], w: V[2], W: V[4] }), 5, 12);

function toll() {   // a counter, a slot in it, and the word over it on a board
  const img = new Img(52, 62); for (const x of [4, 45]) for (let y = 0; y < 62; y++) { img.px(x, y, W[4]); img.px(x + 1, y, W[3]); img.px(x + 2, y, W[1]); }
  for (let y = 3; y < 15; y++) for (let x = 2; x < 50; x++) img.px(x, y, y === 3 ? W[5] : y === 14 ? W[1] : y === 5 || y === 12 || ((x === 4 || x === 47) && y > 5 && y < 12) ? G[2] : W[2]);
  for (let k = 0; k < 4; k++) for (let q = 0; q < 15; q++) if (L['TOLL'[k]][q] === '1') { const x = 12 + k * 7 + (q % 3) * 2, y = 6 + (q / 3 | 0); img.px(x, y, G[5]); img.px(x + 1, y, G[4]); }
  for (let y = 34; y < 62; y++) for (let x = 0; x < 52; x++) img.px(x, y, y === 34 ? W[5] : y < 37 ? W[4] : y === 37 ? W[1] : x % 13 === 0 ? W[1] : x % 13 === 1 ? W[4] : y > 58 ? W[1] : W[3]); for (let x = 20; x < 32; x++) { img.px(x, 43, I[4]); img.px(x, 44, INK); img.px(x, 45, I[2]); } for (let x = 19; x < 33; x++) if (x < 20 || x > 31) for (let y = 43; y < 46; y++) img.px(x, y, I[3]);
  for (let y = 30; y < 34; y++) for (let x = 35; x < 45; x++) img.px(x, y, y === 30 ? I[4] : x === 35 ? I[4] : y === 33 ? I[1] : I[2]); for (let i = 0; i < 6; i++) { img.px(7 + i, 33, P[2]); img.px(8 + i, 32, P[1]); } return out(img);
}
export const PROPS = { poster, boots, tomb, wig_0: () => wig(0), wig_1: () => wig(1), chess_0: () => chess(0), chess_1: () => chess(1), chess_2: () => chess(2), vase_a: () => vase('a'), vase_ax: () => vase('a', 1), vase_b: () => vase('b'), vase_bx: () => vase('b', 1), swan, goose_0: () => goose(0), goose_1: () => goose(1), goose_h: () => goose('h'), act_s: () => act('s'), act_v: () => act('v'), supper, mail, sock, toll };

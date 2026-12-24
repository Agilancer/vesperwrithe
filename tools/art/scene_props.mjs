// What stands about in the scenes of the city and the later scenes of the castle (src/scenes/): painted here, packed with the rest of `sceneprops` by
// tools/art/packs/castlefolk.mjs. Each hands back { img, ox, oy }: the picture and the spot of it that goes on the floor. Lit from the upper left.
//   poster              the reward for Lord Straker, drawn by Lord Velscour (the scarf has a tongue; there are no hands)
//   boots               what the Duke left of Lord Velscour's likeness in bronze
//   tomb, grave         a very good headstone, with the wrong name on it; the grave it is for, and the spade; mallet: what it was cut with
//   poster_x            the board, when he has been let keep it
//   titles_0..2         Lord Velscour's titles, let down as they are read; the last is struck out
//   act_d               the Leading Man's costume, thrown down
//   coin, button, crust, stick     what is handed over
//   wig_0, wig_1        the Duke's second-best, on its stand; and the same when what lives in it moves
//   chess_0..2          Lord Velscour's board: as it stands; with a pawn down; with the king down
//   vase_a, vase_b (and _x, broken), swan     what stood behind him when he dared Straker to strike
//   goose_0, goose_1, goose_h      a goose, going; and saying so
//   act_s               a scarf and a knot of tow, for whoever plays Lord Straker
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

function poster(gone) {   // on two posts and a board, under a little roof; gone: he has let him keep it
  const img = new Img(50, 70), K = E.stone[1], X = A.plum;
  for (const x of [5, 42]) for (let y = 6; y < 70; y++) { img.px(x, y, W[4]); img.px(x + 1, y, W[3]); img.px(x + 2, y, W[1]); }
  for (let y = 0; y < 6; y++) for (let x = 5 - y; x < 45 + y; x++) img.px(x, y, y === 0 ? W[5] : y === 5 ? W[1] : (x + y * 2) % 9 === 0 ? W[1] : W[y < 3 ? 4 : 3]);
  for (let y = 9; y < 54; y++) for (let x = 3; x < 47; x++) img.px(x, y, y === 9 ? W[4] : y % 9 === 8 ? W[1] : (x * 5 + (y / 9 | 0) * 13) % 23 === 0 ? W[1] : W[2]);
  if (gone) { for (let y = 11; y < 52; y++) for (let x = 9; x < 41; x++) if (y % 9 !== 8) img.px(x, y, W[3]); for (const [x, y] of [[11, 12], [37, 12], [11, 49], [37, 49]]) { img.px(x, y, I[4]); img.px(x, y + 1, I[1]); } for (const [y, n] of [[11, 7], [12, 8], [13, 6], [14, 6], [15, 4], [16, 2]]) for (let x = 41 - n; x < 41; x++) img.px(x, y, x === 41 - n ? P[0] : P[2]); img.px(37, 12, I[4]); return out(img); }   // (the board is paler where it was, and a corner of it is still under its nail)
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

function boots() {   // forty feet of him, once; the plinth and the boots are what would not melt. The boots alone are a man's height
  const img = new Img(110, 88), B = E.bronze, S = E.stone, top = 66, D = E.verdigris;
  for (let y = top; y < 88; y++) { const m = y < top + 4 || y > 83 ? 0 : 5; for (let x = m; x < 110 - m; x++) img.px(x, y, y === top || y === 84 ? S[6] : y < top + 3 ? S[5] : y === top + 3 || y === 87 ? S[1] : x < m + 2 ? S[5] : x > 107 - m ? S[2] : S[(x * 3 + y * 7) % 41 === 0 ? 3 : 4]); }
  for (let y = 72; y < 82; y++) for (let x = 34; x < 76; x++) img.px(x, y, y === 72 || x === 34 ? G[1] : y === 81 || x === 75 ? G[4] : G[2]); word(img, 'VELSCOUR', 39, 75, G[5]);
  const mix = (l, y, [[y0, a], [y1, b]]) => a + ((b - a) * (y - y0)) / (y1 - y0), along = (P, v) => { let k = 0; while (k < P.length - 2 && v > P[k + 1][0]) k++; return mix(0, v, [P[k], P[k + 1]]); };
  const boot = (x0, dk) => { const C = (k) => B[clamp(k - dk, 0, 6)];
    const back = [[2, 7], [10, 5], [20, 6], [30, 9], [38, 8], [46, 5]], front = [[2, 27], [10, 28], [20, 27], [30, 24], [36, 25], [46, 33]];          // the leg of it, behind and before
    const over = [[24, 34], [30, 40], [36, 46], [42, 51], [47, 54], [50, 53]], sole = [[5, 47], [12, 47], [18, 52], [24, 58], [30, 62], [44, 62], [50, 58]];   // the foot, over and under: he stands on his toes
    for (let y = 2; y < 47; y++) { const a = Math.round(along(back, y)), b = Math.round(along(front, y)); for (let x = a; x < b; x++) { const t = (x - a) / (b - a); img.px(x0 + x, y, t < 0.1 ? C(4) : t < 0.32 ? C(6) : t < 0.42 ? C(5) : t < 0.66 ? C(4) : t < 0.86 ? C(3) : C(1)); } }
    for (let x = 5; x < 51; x++) { const u = x < 24 ? 40 : Math.round(along(over, x)), v = Math.round(along(sole, x)); for (let y = u; y <= v; y++) { const t = (y - u) / Math.max(1, v - u); if (x < 24 && y < 45 && x > 6) continue; img.px(x0 + x, y, y >= v - 1 ? C(1) : x < 24 ? (x < 9 ? C(4) : x < 15 ? C(5) : C(4)) : t < 0.16 ? C(6) : t < 0.34 ? C(5) : t < 0.66 ? C(4) : C(3)); } }
    for (let y = 48; y < 66; y++) { const w = y < 52 ? 9 : y < 58 ? 7 : y < 63 ? 6 : 8; for (let x = 0; x < w; x++) img.px(x0 + 5 + x, y, x === 0 ? C(4) : x < 3 ? C(6) : x < w - 2 ? C(3) : C(1)); }   // (and the heel, which is a third of him)
    for (let x = 30; x < 47; x++) for (let y = 63; y < 66; y++) img.px(x0 + x, y, y === 65 ? C(0) : C(2));
    for (let x = 5; x < 29; x++) for (let y = 0; y < 8; y++) { const e = [5, 2, 1, 3, 6, 4, 0, 2, 5, 7, 3, 1][(x * 5 >> 2) % 12]; if (y < e) img.px(x0 + x, y, 0); else if (y === e && img.get(x0 + x, y + 1)) img.px(x0 + x, y, C(6)); }   // (torn off at the shin)
    for (let x = 6; x < 26; x++) { const y = 33 + (x > 16 ? 1 : 0); img.px(x0 + x + 1, y, C(6)); img.px(x0 + x + 1, y + 1, C(2)); img.px(x0 + x + 1, y + 2, C(1)); } img.rect(x0 + 14, 31, 7, 7, G[2]); img.rect(x0 + 14, 31, 7, 1, G[5]); img.rect(x0 + 14, 31, 1, 7, G[5]); img.rect(x0 + 16, 33, 3, 3, C(1)); };
  boot(3, 1); boot(55, 0); for (const [x, y, n] of [[14, 14, 9], [22, 40, 7], [45, 54, 5], [70, 12, 8], [66, 41, 8], [88, 50, 6], [97, 55, 5]]) for (let i = 0; i < n; i++) { img.px(x, y + i, D[2]); if (i < n - 3) { img.px(x + 1, y + i, D[1]); if (i < n - 5) img.px(x + 2, y + i, D[2]); } } return out(img);
}

function tomb() {
  const w = 40, h = 58, img = new Img(w, h), S = E.stone, arch = (x) => (Math.abs(x - 19.5) < 15 ? Math.round(15 - Math.sqrt(Math.max(0, 225 - (x - 19.5) ** 2)) * 0.6) : 18);
  for (let x = 2; x < 38; x++) for (let y = Math.max(0, arch(x)); y < 52; y++) { const e = Math.min(x - 2, 37 - x, y - arch(x)); img.px(x, y, x === 2 || y - arch(x) < 1 ? S[7] : x > 33 ? S[3] : e === 3 ? S[3] : e === 4 ? S[6] : (x * 7 + y * 3) % 53 < 2 ? S[4] : S[5]); }
  for (let y = 52; y < 58; y++) for (let x = 0; x < 40; x++) img.px(x, y, y === 52 ? S[6] : y === 57 ? S[2] : x > 36 ? S[3] : S[4]);
  // the corners: a scroll to each, with a leaf in the turn of it. He did them twice
  const curl = grid(['ggggg', 'g...g', 'g.g.g', 'g.gg.', 'g....'], { g: S[3] }); for (const [cx, m] of [[6, 1], [33, -1]]) for (const [cy, t] of [[17, 1], [50, -1]]) for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) if (curl.get(x, y)) img.px(cx + x * m, cy + y * t, S[3]); else if (x > 0 && y > 0 && curl.get(x - 1, y - 1)) img.px(cx + x * m, cy + y * t, S[6]);
  const cut = (q, x, y) => { word(img, q, x + 1, y + 1, S[7]); word(img, q, x, y, S[1]); }; cut('HERE', 12, 18); cut('LIES', 12, 25); cut('LORD', 12, 32); word(img, 'BAKER', 11, 41, S[1]); word(img, 'BAKER', 10, 40, G[5]); return out(img, 21);
}
function grave() {   // and what it stands at the head of: earth turned this morning, and the spade in it
  const img = new Img(82, 58), D = [W[0], W[1], W[2], W[3], W[4], A.horn[3]];
  const hump = (x) => Math.round(9.5 * Math.pow(Math.max(0, Math.sin(((x - 41) / 40) * Math.PI)), 0.6) + [0, 1, 0, 0, 1, 1, 0][(x >> 1) % 7]);
  for (let x = 41; x < 81; x++) { const n = Math.max(1, hump(x)); for (let y = 58 - n; y < 58; y++) { const k = y - (58 - n), c = ((x + (y >> 2) * 3) % 9) < 5; img.px(x, y, k === 0 ? D[clamp(x < 62 ? D.length - 1 : D.length - 2, 0, D.length - 1)] : y === 57 ? D[0] : (y & 3) === 0 && c ? D[Math.min(D.length - 1, 4)] : c ? D[Math.min(D.length - 1, 3)] : D[Math.min(D.length - 1, 2)]); } }
  for (const [x, y] of [[44, 55], [77, 55], [80, 56]]) { img.rect(x, y, 3, 3, D[2]); img.px(x, y, D[Math.min(4, D.length - 1)]); img.px(x + 1, y, D[3]); }
  for (let y = 14; y < 44; y++) { img.px(63, y, W[5]); img.px(64, y, W[3]); img.px(65, y, W[1]); } for (let x = 59; x < 70; x++) { img.px(x, 11, W[5]); img.px(x, 12, W[3]); img.px(x, 13, W[1]); }   // (the spade)
  for (let y = 42; y < 51; y++) for (let x = 59; x < 70; x++) if (img.get(x, y) === 0 || y < 49) img.px(x, y, y === 42 ? I[5] : x === 59 ? I[4] : x > 67 ? I[1] : x < 63 ? I[3] : I[2]); const q = new Img(42, 48); for (let y = 0; y < 48; y++) for (let x = 0; x < 42; x++) { const c = img.get(x + 40, y + 10); if (c) q.px(x, y, c); } return out(q);
}
function mallet() {   // a mason's, and the chisel by it
  const img = new Img(20, 9); for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) if (!((y === 0 || y === 7) && (x === 0 || x === 8))) img.px(x, y + 1, y === 0 ? W[5] : x < 2 ? W[4] : y > 5 ? W[1] : W[3]); for (let x = 9; x < 19; x++) { img.px(x, 4, W[4]); img.px(x, 5, W[2]); } for (let x = 11; x < 20; x++) img.px(x, 8, x < 15 ? I[5] : I[3]); return out(img);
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

function chess(k) {   // played from the west side, whites to him; the men stand as tall as a hand, four a side: his are copper, to be seen by
  const img = new Img(74, 58), t = 28, K = A.copper, D = [K[0], K[1], K[2], K[4]], N = [V[1], V[2], V[3], V[4]];
  for (let y = t; y < 58; y++) for (let x = 0; x < 74; x++) { if (y < t + 3) img.px(x, y, y === t ? (((x >> 3) & 1) ? V[4] : W[1]) : y === t + 1 ? W[5] : W[3]); else if (y < t + 7) { if (x > 2 && x < 71) img.px(x, y, y === t + 6 ? W[1] : x % 13 === 5 ? W[1] : W[4]); } else { const leg = (a) => x >= a && x < a + 4; if (leg(6) || leg(64)) img.px(x, y, x % 58 === 6 ? W[4] : y > 54 ? W[1] : W[2]); else if (y === 50 && x > 9 && x < 65) img.px(x, y, W[3]); } }
  const M7 = { p: ['..lm...', '.lmmd..', '..lm...', '..lm...', '.llmd..', '..lm...', '..lmd..', '.llmmd.', 'llmmmdd'], r: ['l.lm.d.', 'llmmmd.', '.llmd..', '.llmd..', '.llmd..', '.llmd..', '.llmd..', '.llmmd.', 'llmmmdd', 'llmmmdd'], q: ['l..m..d', 'll.m.dd', '.llmmd.', '..lmd..', '.llmmd.', '..lmd..', '..lmd..', '..lmd..', '..lmd..', '.llmmd.', 'llmmmdd', 'llmmmdd'], k: ['...g...', '..ggg..', '...g...', '.l.m.d.', 'llmmmdd', '.llmmd.', '..lmd..', '.llmmd.', '..lmd..', '..lmd..', '..lmd..', '..lmd..', '.llmmd.', 'llmmmdd', 'llmmmdd'] };
  const man = (x, kind, C, down) => { const q = grid(M7[kind], { l: C[3], m: C[2], d: C[1], g: G[5] }); if (!down) img.blit(q, x, t - q.h); else for (let j = 0; j < q.h; j++) for (let i = 0; i < q.w; i++) if (q.get(i, j)) img.px(x + j, t - 7 + i, i < 3 ? (j < 3 ? G[5] : C[3]) : i < 5 ? (j < 3 ? G[3] : C[2]) : C[1]); };   // (down: on its side, lit along the top of it as it lies)
  man(1, 'r', N); man(9, 'q', N); man(17, 'k', N); man(25, 'p', N); if (k === 1) man(35, 'p', D, 1); else man(36, 'p', D); man(47, 'r', D); if (k === 2) man(57, 'k', D, 1); else man(62, 'k', D); return out(img);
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
  return out(img, 17, 38);
}

// for the play: laid over whoever has the part (their feet at its own)
function act() {
  const X = H.scarf, img = grid(['....hhhh......', '...hHHHHh.....', '...HHHHhh.....', '...hHHhhh.....', '....hhhh......', '....tttt......'], { h: A.ochre[2], H: A.ochre[4], t: INK }), O = new Img(22, 46); O.blit(img, 0, 0);
  for (let y = 16; y < 22; y++) for (let x = 3; x < 17; x++) { if (y === 16 && (x < 5 || x > 14)) continue; O.px(x, y, y === 16 ? X[4] : y < 18 ? X[3] : (x + y) % 5 === 0 ? X[1] : y > 20 ? X[1] : X[2]); }   // (a great deal of scarf, twice round)
  for (let y = 20; y < 46; y++) { const w = Math.round(Math.sin(y * 0.22) * 1.2), a = 1 + w; for (let x = 0; x < 5; x++) if (!(y > 43 && (x & 1))) O.px(a + x, y, x === 0 ? X[4] : x < 3 ? X[3] : x === 3 ? X[2] : X[1]); } return out(O, 9, 66);
}
function down() {   // and as he leaves them: he is not dying in that
  const X = H.scarf, img = new Img(34, 10); for (let x = 0; x < 26; x++) { const n = Math.round(2.4 + 2.6 * Math.sin((x / 25) * Math.PI) + [0, 1, 0, -1][(x >> 2) % 4]); for (let i = 0; i < n; i++) img.px(x, 9 - i, i === n - 1 ? X[4] : i > n - 3 ? X[3] : i === 0 || (x >> 2) % 3 === 2 ? X[1] : X[2]); }
  for (const [x, y] of [[0, 9], [2, 9]]) img.px(x, y, 0); img.blit(grid(['.hhhh.', 'hHHHHh', 'HHHHhh', 'hHHhhh', '.hhhh.'], { h: A.ochre[2], H: A.ochre[4] }), 27, 5); return out(img);
}

function supper() {   // a plank table, four bowls, a pot, a candle in a bottle; a stool to each, and folios under the far end of it, where the fourth place is
  const w = 108, img = new Img(w, 40), t = 14, C = A.copper;
  for (const x of [6, 28, 58]) { for (let i = 0; i < 9; i++) { img.px(x + i, 27, W[4]); img.px(x + i, 28, W[2]); } for (const q of [1, 7]) for (let y = 29; y < 40; y++) img.px(x + q, y, q < 4 ? W[3] : W[1]); }
  for (let y = t; y < 40; y++) for (let x = 0; x < w; x++) { if (y < t + 3) img.px(x, y, y === t ? W[5] : y === t + 2 ? W[1] : (x % 31 === 17 ? W[2] : W[4])); else if ((x > 14 && x < 19) || 0) img.px(x, y, x === 15 ? W[4] : x === 18 ? W[1] : W[2]); else if (y === 32 && x > 18 && x < 80) img.px(x, y, W[2]); }
  for (const [y0, h, a, b, R] of [[t + 3, 5, 82, 104, E.carpet], [t + 8, 6, 79, 106, F.olive], [t + 14, 5, 81, 105, H.leather], [t + 19, 7, 78, 107, F.indigo]]) for (let y = y0; y < y0 + h; y++) for (let x = a; x < b; x++) { const e = y - y0, back = x < a + 4; img.px(x, y, e === 0 ? R[Math.min(4, R.length - 1)] : e === h - 1 ? R[0] : back ? (x === a ? R[3] : (e === 2 ? G[4] : R[2])) : x > b - 3 ? R[1] : e % 2 ? P[1] : P[2]); }   // (their backs to the left, their leaves to him)
  for (const x of [3, 22, 58, 88]) { for (let i = 0; i < 11; i++) { img.px(x + i, t - 5, i < 1 || i > 9 ? V[4] : x === 88 ? V[1] : A.ochre[i < 6 ? 4 : 3]); img.px(x + i, t - 4, V[i < 4 ? 4 : i < 8 ? 3 : 1]); if (i && i < 10) img.px(x + i, t - 3, V[i < 5 ? 3 : 2]); if (i > 1 && i < 9) img.px(x + i, t - 2, V[i < 6 ? 2 : 1]); if (i > 2 && i < 8) img.px(x + i, t - 1, V[1]); } }   // (the last of them has nothing in it yet)
  for (let y = 3; y < t; y++) for (let x = 38; x < 50; x++) { if (y === 3 && (x < 40 || x > 47)) continue; img.px(x, y, y < 5 ? (y === 3 ? A.ochre[3] : C[4]) : x < 40 ? C[3] : x < 43 ? C[4] : x < 47 ? C[2] : C[1]); } img.px(37, 5, C[3]); img.px(50, 5, C[1]); img.px(36, 6, C[3]); img.px(51, 6, C[1]);
  for (let y = 7; y < t; y++) for (let x = 53; x < 56; x++) img.px(x, y, x === 53 ? E.glassG[4] : E.glassG[2]); for (let y = 3; y < 7; y++) { img.px(54, y, P[2]); img.px(53, y, y > 4 ? P[1] : 0); } img.px(54, 0, E.flame[5]); img.px(54, 1, E.flame[4]); img.px(54, 2, E.flame[3]); return out(img);
}

function mail() {   // a postman's sack, with a year in it
  const img = new Img(34, 36), S = F.slate || F.grey; round(img, 17, 25, 15, 11, (l, d, x) => (l > 0.5 ? S[4] : l > 0 ? S[3] : l > -0.5 ? S[2] : S[1])); for (let y = 11; y < 24; y++) for (let x = 6; x < 28; x++) if (x > 6 + (y - 11) * -0.2 && !img.get(x, y)) img.px(x, y, x < 10 ? S[4] : x < 20 ? S[3] : S[2]); for (let x = 5; x < 29; x++) { img.px(x, 13, S[1]); img.px(x, 12, S[4]); }
  const e = (x, y, s) => { img.rect(x, y, 10, 7, P[2]); for (let i = 0; i < 5; i++) { img.px(x + i, y + (i * 0.8 | 0), P[0]); img.px(x + 9 - i, y + (i * 0.8 | 0), P[0]); } img.hline(x, x + 9, y + 6, P[1]); img.rect(x + 4, y + 3, 2, 2, s ? A.crimson[3] : E.glass[2]); for (let q = -1; q < 11; q++) if (!img.get(x + q, y - 1)) img.px(x + q, y - 1, 0); };
  e(4, 4, 1); e(17, 5, 0); e(10, 1, 1); for (let x = 5; x < 29; x++) for (let y = 10; y < 12; y++) img.px(x, y, y === 10 ? S[4] : S[3]); for (let x = 5; x < 29; x++) { img.px(x, 13, A.crimson[3]); img.px(x, 14, A.crimson[1]); } for (const [x, y] of [[7, 15], [7, 16], [8, 17], [10, 15], [10, 16], [11, 17], [11, 18]]) img.px(x, y, A.crimson[3]); img.rect(9, 19, 16, 9, S[1]); img.rect(10, 20, 14, 7, H.leather[3]); img.rect(10, 20, 14, 1, H.leather[4]); img.rect(16, 23, 2, 2, G[4]); return out(img);
}
const sock = () => out(grid(['rRRRRr..', 'wWWWWw..', 'rRRRRr..', 'wWWWWw..', 'rRRRRr..', 'wWWWWw..', 'rRRRRrr.', 'wWWWWWWw', 'rRRRRRRR', '.wWWWWWw', '..rrrrr.'], { r: A.crimson[1], R: A.crimson[3], w: V[2], W: V[4] }), 5, 12);

function toll() {   // a counter, a slot in it, and the word over it on a board
  const img = new Img(52, 90), top = 28; for (const x of [4, 45]) for (let y = 0; y < 90; y++) { img.px(x, y, W[4]); img.px(x + 1, y, W[3]); img.px(x + 2, y, W[1]); }
  for (let y = 3; y < 15; y++) for (let x = 2; x < 50; x++) img.px(x, y, y === 3 ? W[5] : y === 14 ? W[1] : y === 5 || y === 12 || ((x === 4 || x === 47) && y > 5 && y < 12) ? G[2] : W[2]);
  for (let k = 0; k < 4; k++) for (let q = 0; q < 15; q++) if (L['TOLL'[k]][q] === '1') { const x = 12 + k * 7 + (q % 3) * 2, y = 6 + (q / 3 | 0); img.px(x, y, G[5]); img.px(x + 1, y, G[4]); }
  for (let v = 34; v < 62; v++) for (let x = 0; x < 52; x++) img.px(x, v + top, v === 34 ? W[5] : v < 37 ? W[4] : v === 37 ? W[1] : x % 13 === 0 ? W[1] : x % 13 === 1 ? W[4] : v > 58 ? W[1] : W[3]); for (let x = 20; x < 32; x++) { img.px(x, 43 + top, I[4]); img.px(x, 44 + top, INK); img.px(x, 45 + top, I[2]); } for (let x = 19; x < 33; x++) if (x < 20 || x > 31) for (let y = 43; y < 46; y++) img.px(x, y + top, I[3]);
  for (let y = 30; y < 34; y++) for (let x = 35; x < 45; x++) img.px(x, y + top, y === 30 ? I[4] : x === 35 ? I[4] : y === 33 ? I[1] : I[2]); for (let i = 0; i < 6; i++) { img.px(7 + i, 33 + top, P[2]); img.px(8 + i, 32 + top, P[1]); } return out(img);
}
// what is handed over: a gold piece, a button, a crust, a candlestick
const coin = () => out(grid(['.gG.', 'gGGd', '.dd.'], { g: G[5], G: G[4], d: G[2] }), 3, 5), button = () => out(grid(['.lmm.', 'lkmkd', '.mdd.'], { l: A.ember[4], m: A.copper[4], d: A.copper[2], k: INK }), 3, 5), crust = () => out(grid(['..oooo..', '.oOOOOo.', 'oOOOOOOb', 'bOOOOObb', '.bbbbbb.'], { o: A.ochre[4], O: V[4], b: A.ochre[2] }), 5, 6);
const stick = () => out(grid(['...f...', '..fF...', '..lm...', '..lm...', '..lm...', '..lm...', '.sSSd..', '..Sd...', '..Sd...', '.sSSd..', '..Sd...', '..Sd...', '..Sd...', '.sSSd..', 'sSSSSd.', 'sSSSSSd'], { f: 0, F: 0, l: P[2], m: P[1], s: M[7], S: M[6], d: M[3] }), -8, 44);   // (as she holds it)
// his titles, on a stand: a hand that liked writing them, and no sums at all. 2: let down to the last of them, which he has struck out himself
function titles(k) {
  const h = [16, 32, 50][k], img = new Img(38, 66), top = 9, y1 = top + h, C = E.stone[2];
  for (let y = 4; y < 64; y++) { img.px(32, y, W[4]); img.px(33, y, W[2]); } for (let i = 0; i < 8; i++) { img.px(32 - i, 64 + (i > 5 ? 1 : 0), W[4]); img.px(33 + (i >> 1), 64 + (i > 5 ? 1 : 0), W[2]); }
  for (let x = 1; x < 34; x++) { img.px(x, top - 4, W[5]); img.px(x, top - 3, W[4]); img.px(x, top - 2, W[2]); } for (const x of [0, 34]) for (let y = -5; y < -1; y++) img.px(x, top + y, y < -3 ? G[4] : G[2]);
  for (let y = top - 1; y < y1; y++) for (let x = 4; x < 29; x++) img.px(x, y, y < top + 1 ? P[0] : x > 26 || x < 6 ? P[1] : P[2]);
  const row = (y, a, b, c) => { let x = a, q = y * 5; while (x < b) { q = (q * 31 + 17) % 97; const n = 3 + (q % 4); for (let i = 0; i < n && x + i < b; i++) { img.px(x + i, y, c); if (i === 0 || (q + i) % 5 === 0) img.px(x + i, y - 1, c); } x += n + 1; } };
  const rows = k === 2 ? [15, 20, 25, 30, 35] : k ? [15, 20, 25, 30] : [15]; rows.forEach((y, i) => { img.rect(8, y - 2, 2, 3, A.crimson[3]); row(y, 11, [25, 21, 24, 19, 23][i], C); });
  if (k === 2) { const y = 46; for (const [x, n] of [[8, 5], [10, 1], [13, 3], [17, 4], [20, 1], [22, 4]]) for (let i = 0; i < n; i++) { img.px(x + (n > 4 ? 0 : i % 3), y - 2 + (i % 4), C); img.px(x + (i % 4), y, C); } for (let i = 0; i < 20; i++) { img.px(7 + i, y - 1 - (i > 12 ? 1 : 0), A.crimson[3]); img.px(6 + i, y + 1 + (i < 6 ? 1 : 0), A.crimson[3]); if (i % 7 < 4) img.px(7 + i, y - (i > 12 ? 1 : 0), A.crimson[2]); } }
  for (const [y, a, b, c] of [[0, 4, 30, 2], [1, 4, 31, 1], [2, 5, 31, 0], [3, 7, 30, 1]]) for (let x = a; x < b; x++) img.px(x, y1 + y, P[c]); return out(img, 19, 67);
}
export const PROPS = { poster: () => poster(), poster_x: () => poster(1), mallet, coin, button, crust, stick, titles_0: () => titles(0), titles_1: () => titles(1), titles_2: () => titles(2), grave, act_d: () => down(), boots, tomb, wig_0: () => wig(0), wig_1: () => wig(1), chess_0: () => chess(0), chess_1: () => chess(1), chess_2: () => chess(2), vase_a: () => vase('a'), vase_ax: () => vase('a', 1), vase_b: () => vase('b'), vase_bx: () => vase('b', 1), swan, goose_0: () => goose(0), goose_1: () => goose(1), goose_h: () => goose('h'), act_s: act, supper, mail, sock, toll };

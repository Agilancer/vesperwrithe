// Those Lord Straker meets inside the castle who are not there to kill him, and what stands about in their scenes (src/castlescenes.js). Four lazy atlases:
//   folk_rival      Lord Peregrine Ormolu and Pomfret, his man (tools/art/castle_people.mjs)
//   folk_wander     Ansgar Pike, Bettany Locke, Corin Lark, Sir Odo, Harke and Nell
//   folk_house      Master Pell's household: Pip, Jory Tallis, Ondine
//   sceneprops      Gribb's machine (m_off, m_on, m_next; m_cap capped, m_bare with no lens: tools/art/lantern.mjs) and small things: bill_0..3 (a bill coming unrolled), bowl, tea (a small
//                   table laid for tea), papers (a gaoler's desk), sword (Noonday, stood in a floor), letter, stand (a singer's), crate, box_shut, box_open (the strongbox with the ninety-fifth lock); the rest are ../scene_props.mjs
// Frames are <who>_<clip>_<i>, all facing right; the meta lists every clip (`who`), as Bellmourn's folk do.
//
// Preview: node tools/art/packs/castlefolk.mjs out.png  (a contact sheet of each)
import { Img, Atlas, grid } from '../px.mjs';
import { ENV as E, HERO as H, ARMS as A2, FOLK as F2, PHOBOS as PH, FOES_GARRISON as FG, FOES_DEAD as FD } from '../palette.mjs';
import { WHO, PACKS } from '../castle_people.mjs';
import { bakeWho } from './bellmourn.mjs';
import { machine, EYE } from '../lantern.mjs';
import { VELSCOUR, pictureOf } from '../velscour_man.mjs';
import { PROPS } from '../scene_props.mjs'; import { drawChimera } from '../bosses/menagerie.mjs';

const INK = E.stone[0], P = [E.wax[0], E.wax[1], E.wax[2]], W = E.wood, I = E.iron, G = E.gold;
const ink = (img) => { const O = new Img(img.w + 2, img.h + 2); for (let y = -1; y <= img.h; y++) for (let x = -1; x <= img.w; x++) { const q = img.get(x, y); if (q) O.px(x + 1, y + 1, q); else if (img.get(x - 1, y) || img.get(x + 1, y) || img.get(x, y - 1) || img.get(x, y + 1)) O.px(x + 1, y + 1, INK); } return O; };
// lines of a clerk's hand: strokes of two to five px with a gap between, never the same twice
const hand = (img, x0, x1, y, c, s) => { let x = x0, k = s * 7 + y; while (x < x1) { k = (k * 31 + 17) % 97; const n = 2 + (k % 4); for (let i = 0; i < n && x + i < x1; i++) img.px(x + i, y, c); x += n + 1 + (k & 1); } };

// the bill: let down off a roller on a stand of its own, in four lengths. Its foot curls; the last of it runs out along the floor
function bill(k) {
  const h = [16, 32, 47, 54][k], run = k === 3 ? 44 : 0, img = new Img(34 + run, 66), top = 9;
  for (let y = 4; y < 64; y++) { img.px(28, y, W[4]); img.px(29, y, W[2]); } for (let i = 0; i < 8; i++) { img.px(28 - i, 64 + (i > 5 ? 1 : 0), W[4]); img.px(29 + (i >> 1), 64 + (i > 5 ? 1 : 0), W[2]); }   // (the stand)
  for (let x = 1; x < 30; x++) { img.px(x, top - 4, W[5]); img.px(x, top - 3, W[4]); img.px(x, top - 2, W[2]); } for (const x of [0, 30]) for (let y = -5; y < -1; y++) img.px(x, top + y, y < -3 ? G[4] : G[2]);
  const y1 = top + h, sway = (y) => (k < 3 && y > y1 - 8 ? 1 : 0);
  for (let y = top - 1; y < y1; y++) for (let x = 4; x < 25; x++) img.px(x + sway(y), y, y < top + 1 ? P[0] : x > 21 ? P[1] : x < 6 ? P[1] : P[2]);
  for (let y = top + 4; y < y1 - 4; y += 3) { hand(img, 8, 17, y, E.stone[4], y); if ((y / 3 | 0) % 2) hand(img, 19, 23, y, E.blood[2], y + 3); }
  if (!run) for (const [y, a, b, c] of [[0, 4, 26, 2], [1, 4, 27, 1], [2, 5, 27, 0], [3, 7, 26, 1]]) for (let x = a; x < b; x++) img.px(x + 1, y1 + y, P[c]);   // (the roll still in it)
  else { for (let x = 6; x < 25 + run; x++) { img.px(x, y1, P[2]); img.px(x, y1 + 1, P[1]); if (x > 27 && x % 5 < 3) img.px(x, y1, E.stone[4]); } const e = 25 + run; for (let y = -4; y <= 1; y++) for (let x = 0; x < 6; x++) if (!((y === -4 || y === 1) && (x === 0 || x === 5))) img.px(e + x, y1 + y, y < -2 ? P[2] : y < 0 ? P[1] : P[0]); img.px(e + 2, y1 - 2, P[0]); img.px(e + 3, y1 - 2, P[0]); for (let y = y1 + 2; y < 64; y++) for (let x = 0; x < 0; x++) img.px(x, y, INK); }
  return { img: ink(img), ox: 17, oy: 66, drop: run ? 66 - y1 - 3 : 0 };
}
const L35 = { B: '110101110101110', I: '111010010010111', S: '011100010001110', C: '011100100100011', U: '101101101101111', T: '111010010010010' };
function bowl() {   // a great tin bowl, licked clean, and whose it is
  const w = 43, img = new Img(w, 16), col = (t) => (t < 0.1 ? I[5] : t < 0.2 ? I[4] : t < 0.72 ? I[3] : I[2]);
  for (let y = 0; y < 16; y++) { const a = y < 3 ? 0 : (y - 3) * 0.34, x0 = Math.round(a), x1 = Math.round(w - 1 - a); for (let x = x0; x <= x1; x++) img.px(x, y, y === 0 ? I[5] : y < 3 ? (x > 2 && x < w - 3 ? I[1] : I[4]) : y > 13 ? I[1] : col((x - x0) / (x1 - x0))); }
  [...'BISCUIT'].forEach((c, k) => { for (let q = 0; q < 15; q++) if (L35[c][q] === '1') { const x = 8 + k * 4 + (q % 3), y = 6 + (q / 3 | 0); img.px(x, y + 1, I[0]); } }); [...'BISCUIT'].forEach((c, k) => { for (let q = 0; q < 15; q++) if (L35[c][q] === '1') img.px(8 + k * 4 + (q % 3), 6 + (q / 3 | 0), q < 6 ? G[5] : G[4]); });
  return { img: ink(img), ox: 23, oy: 17 };
}
function tea() {   // a round table with a cloth, a pot, three cups
  const img = new Img(46, 34), C = E.marble; for (let y = 12; y < 33; y++) { const w = 21 - (y < 14 ? 1 : 0) + Math.max(0, (y - 26) * 0.4); for (let x = Math.round(22 - w); x <= Math.round(22 + w); x++) { const f = Math.abs(((x * 5 + 3) % 17) - 8); img.px(x, y, y < 14 ? C[7] : f < 2 ? C[4] : f < 5 ? C[5] : C[6]); } }
  for (let x = 2; x < 43; x++) if (x % 6 < 4) img.px(x, 32, E.carpet[3]);
  for (let y = 3; y < 12; y++) { const r = [3, 5, 6, 6, 6, 6, 5, 4, 4][y - 3]; for (let x = -r; x <= r; x++) img.px(22 + x, y, x < -2 ? C[7] : x < 3 ? C[6] : C[4]); } img.rect(20, 1, 4, 2, C[6]); img.px(21, 0, G[3]); img.px(22, 0, G[3]); for (const [x, y] of [[29, 5], [30, 4], [31, 3], [29, 6], [30, 5]]) img.px(x, y, C[5]); for (const [x, y] of [[15, 5], [14, 6], [14, 7], [15, 8]]) img.px(x, y, C[5]); for (const x of [19, 22, 25]) img.px(x, 6, E.carpet[3]);
  for (const x of [5, 34, 39]) { img.rect(x, 8, 5, 3, C[7]); img.px(x + 4, 9, C[5]); img.rect(x + 1, 11, 3, 1, C[5]); img.px(x + 5, 9, C[6]); img.rect(x + 1, 8, 3, 1, W[3]); } return { img: ink(img), ox: 23, oy: 35 };
}
function papers() {   // a gaoler's high desk, the forms on it as tall again
  const img = new Img(44, 58); for (let y = 30; y < 57; y++) for (let x = 4; x < 40; x++) { const leg = x < 9 || x > 34, top = y < 34, drawer = y < 42; if (top || drawer || leg) img.px(x, y, top ? (y === 30 ? W[5] : W[4]) : leg ? (x % 5 === 0 ? W[1] : W[3]) : y === 41 || x === 21 ? W[1] : W[2]); }
  for (let x = 2; x < 42; x++) { img.px(x, 30, W[5]); img.px(x, 31, W[3]); } img.rect(14, 37, 3, 2, G[3]); img.rect(27, 37, 3, 2, G[3]);
  const stack = (x, w, y1, n, s) => { for (let i = 0; i < n; i++) { const o = (i * 7 + s) % 3 - 1; for (let k = 0; k < w; k++) { img.px(x + o + k, y1 - i * 2, k > w - 3 ? P[1] : P[2]); img.px(x + o + k, y1 - 1 - i * 2, i % 5 === 3 ? E.carpet[3] : P[0]); } } }; stack(5, 13, 29, 13, 1); stack(20, 12, 29, 9, 2);
  img.px(36, 29, INK); for (let y = 24; y < 30; y++) for (let x = 34; x < 39; x++) if (y > 25 || (x > 34 && x < 38)) img.px(x, y, x < 36 ? E.glass[2] : E.glass[0]); for (let i = 0; i < 9; i++) { img.px(37 + (i >> 2), 23 - i, C5(i)); img.px(38 + (i >> 2), 23 - i, E.marble[7]); } return { img: ink(img), ox: 22, oy: 58 };
}
const C5 = (i) => (i % 3 ? E.marble[6] : E.marble[5]);
function sword() {   // Noonday, as he wore it (IT.noonday in ../castle_people.mjs): white steel, a gilt guard, an emerald; sunk a hand deep in a crack between two flags
  const img = new Img(23, 54), V = A2.ivory; for (let y = 15; y < 50; y++) for (let x = -2; x <= 2; x++) img.px(11 + x, y, x === 0 && y < 41 ? G[4] : x < 0 ? V[4] : x === 2 ? A2.silver[2] : A2.silver[3]);
  for (let x = 2; x < 21; x++) { img.px(x, 12, x < 4 || x > 18 ? G[3] : G[5]); img.px(x, 13, G[4]); img.px(x, 14, G[2]); } for (const x of [1, 21]) { img.px(x, 11, G[4]); img.px(x, 12, G[4]); img.px(x, 13, G[2]); } img.rect(9, 11, 5, 5, G[4]); img.rect(10, 12, 3, 3, G[5]); img.px(11, 13, V[4]);
  for (let y = 5; y < 11; y++) for (let x = 10; x < 13; x++) img.px(x, y, y & 1 ? F2.teal[2] : x === 10 ? F2.teal[4] : F2.teal[3]); for (let y = 0; y < 5; y++) for (let x = 9; x < 14; x++) if (!((y === 0 || y === 4) && (x === 9 || x === 13))) img.px(x, y, G[y < 2 ? 5 : 3]); img.rect(10, 1, 3, 3, A2.jade[3]); img.px(10, 1, A2.jade[4]); img.px(11, 1, A2.jade[4]);
  const O = ink(img), Q = new Img(O.w + 6, O.h); for (let y = 0; y < O.h; y++) for (let x = 0; x < O.w; x++) { const q = O.get(x, y); if (q && y < 50) Q.px(x + 3, y, q); } for (const [x, y] of [[8, 50], [9, 49], [10, 50], [11, 50], [17, 50], [18, 50], [19, 49], [20, 50], [21, 50], [6, 51], [7, 51], [22, 51], [23, 51]]) Q.px(x, y, y === 49 ? E.stone[5] : E.stone[1]); for (let x = 12; x < 17; x++) Q.px(x, 50, INK);
  return { img: Q, ox: 15, oy: 51 };
}
function letter() { const img = new Img(13, 9); img.rect(0, 0, 13, 9, P[2]); for (let i = 0; i < 6; i++) { img.px(i, i * 0.7 | 0, P[0]); img.px(12 - i, i * 0.7 | 0, P[0]); } img.hline(0, 12, 8, P[1]); img.rect(5, 3, 3, 3, E.carpet[3]); img.px(5, 3, E.carpet[4]); return { img: ink(img), ox: 7, oy: 10 }; }
function crate() { const img = new Img(26, 18); for (let y = 0; y < 18; y++) for (let x = 0; x < 26; x++) { const e = y < 3 || y > 14 || x < 3 || x > 22; img.px(x, y, y === 0 ? W[5] : e ? (y === 2 || x === 2 || x === 25 || y === 17 ? W[2] : W[4]) : (y - 3) % 4 === 3 ? W[1] : W[3]); } for (const [x, y] of [[1, 1], [24, 1], [1, 16], [24, 16]]) img.px(x, y, I[4]); return { img: ink(img), ox: 14, oy: 19 }; }
// an iron strongbox, banded and riveted, a lock on it as big as a fist; and the same with its lid stove open
function strongbox(open) {
  const w = 38, top = open ? 15 : 9, h = top + 19, img = new Img(w, h);
  if (open) { for (let y = 0; y < 15; y++) for (let x = 2; x < w - 2; x++) img.px(x, y, y === 0 ? I[5] : y > 12 ? INK : x % 11 < 2 ? I[3] : y < 3 ? I[4] : I[1]); for (let x = 5; x < w - 5; x++) if ((x * 5) % 7 < 4) { img.px(x, 14, G[3]); if ((x * 3) % 5 < 2) img.px(x, 13, G[5]); } }   // (the lid's inside, and a heap of keys to the brim)
  else for (let y = 0; y < 9; y++) for (let x = Math.max(0, 3 - y); x < w - Math.max(0, 3 - y); x++) img.px(x, y, y === 0 ? I[5] : x % 11 < 3 ? (y < 4 ? I[5] : I[4]) : y < 3 ? I[4] : y < 7 ? I[3] : I[2]);
  for (let y = top; y < h; y++) for (let x = 0; x < w; x++) { const v = y - top, band = x % 11 < 3 || v < 2 || v > 16; img.px(x, y, v === 0 ? I[4] : band ? (x % 11 === 0 && v > 1 && v < 17 ? I[5] : I[3]) : v < 5 ? I[2] : I[1]); }
  for (let x = 1; x < w; x += 11) for (const v of [4, 13]) { img.px(x, top + v, I[5]); img.px(x + 1, top + v + 1, I[1]); }
  const lx = 15, ly = open ? top + 4 : top - 2; for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) if (!((x === 0 || x === 8) && (y === 0 || y === 8))) img.px(lx + x, ly + y, y === 0 || x === 0 ? G[4] : y === 8 || x === 8 ? G[1] : G[2]);
  for (const [x, y] of [[4, 3], [3, 3], [3, 4], [4, 4], [4, 5], [4, 6]]) img.px(lx + x, ly + y, INK); if (open) for (let i = 0; i < 6; i++) img.px(lx + 6 - (i >> 1), ly + 1 + i, INK);   // (the lock, and what a boot did to it)
  return { img: ink(img), ox: 20, oy: h + 1 };
}
function stand() {   // a singer's stand, one sheet on it
  const img = new Img(24, 44); for (let y = 14; y < 41; y++) { img.px(11, y, W[4]); img.px(12, y, W[2]); } for (let i = 0; i < 9; i++) { img.px(11 - i, 41 + (i > 6 ? 1 : 0), W[3]); img.px(12 + i, 41 + (i > 6 ? 1 : 0), W[2]); } for (let y = 0; y < 15; y++) for (let x = 0; x < 20; x++) img.px(2 + x, y, y > 12 ? W[4] : x < 2 || x > 17 ? W[3] : P[2]); for (let y = 2; y < 12; y += 2) hand(img, 5, 18, y, E.stone[4], y); return { img: ink(img), ox: 13, oy: 44 };
}

// a cap on the lens
const capped = () => { const m = machine(1, 0), x = m.ox + EYE[0], y = m.oy + EYE[1]; for (let b = -8; b <= 8; b++) for (let a = -2; a <= 5; a++) if (!(Math.abs(b) === 8 && (a < -1 || a > 3))) { const o = Math.abs(b) === 8 || a === 5 || a === -2; m.img.px(x + a, y + b, o ? INK : b < -4 ? I[3] : a === 4 ? I[2] : I[1]); } for (let a = 0; a < 3; a++) m.img.px(x + a, y - 6, I[4]); return m; };
// and with no lens at all: a hole in the front of it, the ring the lens was screwed into, and the little chain that was there so that nobody could take it away
const bare = () => { const m = machine(0, 0), x = m.ox + EYE[0], y = m.oy + EYE[1], I2 = new Img(m.img.w, m.img.h), cut = x - 9; for (let b = 0; b < m.img.h; b++) for (let a = 0; a < m.img.w; a++) { const q = m.img.get(a, b); if (q && !(a >= cut && b > y - 16 && b < y + 12)) I2.px(a, b, q); }
  for (let b = -8; b <= 8; b++) for (let a = 0; a < 5; a++) { const v = Math.abs(b); if (v === 8 && a > 2) continue; I2.px(cut + a, y + b, v === 8 || a === 4 ? INK : a < 2 ? (v > 5 ? G[4] : a ? INK : G[2]) : v > 5 ? G[3] : INK); }
  for (const [a, b, k] of [[5, 8, 4], [6, 9, 3], [6, 10, 4], [5, 11, 3], [5, 12, 4], [6, 13, 3], [6, 14, 4], [5, 15, 3], [5, 16, 4], [6, 17, 5]]) { I2.px(cut + a, y + b, G[k]); I2.px(cut + a + 1, y + b, INK); I2.px(cut + a - 1, y + b, INK); } return { img: I2, ox: m.ox, oy: m.oy }; };
// a glass to stand before: a gilt arch on two clawed feet. on: only what lies over whoever is seen in it (the frame, and the light across the glass); broken: what is left
function glass(part) {
  const w = 38, h = 92, img = new Img(w, h), c = 18.5, N = E.glass, S = E.ice, inside = (x, y, r) => { const dx = Math.abs(x - c), top = 20; return y < h - 9 && (y >= top ? dx <= r : dx * dx / (r * r) + (y - top) * (y - top) / ((r + 1) * (r + 1)) <= 1) && y > 1; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const O = inside(x, y, 18.4) || (y >= h - 9 && y < h - 4), Q = inside(x, y, 14.4) && y < h - 12; if (!O) continue;
    if (Q) { const d = x + y * 0.6, sh = (d > 34 && d < 41) || (d > 45 && d < 48);
      if (part === 'on') { if (sh && (x + y) % 2 === 0 && y > 8) img.px(x, y, N[4]); continue; }
      if (part === 'x') { const e = 14.4 - Math.abs(x - c), jag = 3 + ((x * 7 + (y >> 2) * 5) % 6), low = h - 13 - y < 5 + ((x * 5) % 9), up = y - 6 < ((x * 11) % 7); img.px(x, y, e < jag || low || up ? (e < jag - 2 || low ? N[2] : S[5]) : INK); continue; }
      img.px(x, y, sh ? N[3] : y < 26 ? N[1] : x < c ? N[2] : N[1]); continue; }
    const dx = Math.abs(x - c), lit = x < c ? 1 : 0, rim = inside(x, y, 15.4) && y < h - 11; img.px(x, y, rim ? G[1] : dx > 17.2 || y >= h - 6 ? G[1 + lit] : G[2 + lit + (dx < 16.6 ? 1 : 0)]); }
  if (part !== 'on') for (const [x, y, k] of [[1, h - 4, 3], [2, h - 4, 3], [0, h - 3, 3], [1, h - 3, 2], [2, h - 3, 2], [0, h - 2, 2], [1, h - 2, 1], [35, h - 4, 2], [36, h - 4, 2], [37, h - 3, 2], [36, h - 3, 1], [35, h - 3, 1], [37, h - 2, 1], [36, h - 2, 1]]) img.px(x, y, G[k]);
  for (const [x, y, k] of [[17, 0, 4], [18, 0, 5], [19, 0, 5], [20, 0, 4], [16, 1, 3], [17, 1, 5], [18, 1, 5], [19, 1, 4], [20, 1, 4], [21, 1, 3], [18, 2, 4], [19, 2, 4]]) img.px(x, y, G[k]);
  if (part === 'on') return { img, ox: 19, oy: h };
  const O = ink(img); if (part !== 'x') return { img: O, ox: 20, oy: h + 1 };
  const R = new Img(O.w + 24, O.h); for (let y = 0; y < O.h; y++) for (let x = 0; x < O.w; x++) { const q = O.get(x, y); if (q) R.px(x + 12, y, q); } for (const [x, y, n] of [[2, 0, 5], [9, 0, 3], [47, 0, 6], [56, 0, 4], [20, 0, 4], [36, 0, 5], [6, 3, 3], [51, 3, 3]]) for (let i = 0; i < n; i++) { R.px(x + i, O.h - 2 - y, i < 2 ? S[6] : S[4]); if (i && i < n - 1) R.px(x + i, O.h - 3 - y, S[5]); }   // (the rest of it is on the floor)
  return { img: R, ox: 32, oy: h + 1 };
}
// the chair he sits in when it is a sending that sits: a lord's, in the lens's own red, and too tall in the seat for him (SEAT in ../velscour_man.mjs)
function redchair() {
  const w = 40, h = 88, B = PH.blood, img = new Img(w, h), f = h - 1, seat = h - 33, V = (x, y, k) => img.px(x, y, B[k]);
  for (let y = 4; y < f; y++) for (let x = 3; x < 9; x++) V(x, y, x < 4 ? 1 : x > 7 ? 4 : y % 12 < 2 ? 1 : 2); for (let i = 0; i < 6; i++) for (let x = i > 3 ? 5 : 4; x < (i > 3 ? 7 : 8); x++) V(x, 3 - i + 1, 4);   // the back, its finial
  for (let y = 12; y < seat - 2; y++) for (let x = 9; x < 12; x++) V(x, y, (y - 12) % 9 === 0 ? 1 : x === 11 ? 3 : 2);   // its padding, buttoned
  for (let x = 3; x < 34; x++) { for (let y = 0; y < 4; y++) V(x, seat + y, y === 0 ? 4 : y === 1 ? 3 : 2); for (let y = 4; y < 8; y++) V(x, seat + y, x % 6 < 2 ? 3 : 1); }
  for (let y = seat + 8; y < f; y++) for (const x of [28, 29, 30, 31]) V(x, y, x === 31 ? 4 : x === 28 ? 1 : 2); for (let x = 9; x < 28; x++) V(x, f - 9, x % 2 ? 2 : 1); for (const x of [2, 3, 9, 27, 32, 33]) { V(x, f - 1, 3); V(x, f, 1); }
  for (let y = seat - 13; y < seat; y++) for (const x of [29, 30, 31]) V(x, y, x === 31 ? 3 : 1); for (let x = 9; x < 34; x++) { V(x, seat - 14, 4); V(x, seat - 13, 2); }
  const O = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = img.get(x, y); if (q) O.px(x, y, q); else if (img.get(x - 1, y) || img.get(x + 1, y) || img.get(x, y - 1) || img.get(x, y + 1)) O.px(x, y, B[0]); } return { img: O, ox: 18, oy: h };
}
// a cobweb slung between two shafts, and what it has caught: a chair
function web() {
  const w = 76, h = 60, img = new Img(w, h), S = A2.ash, T = [E.stone[5], E.stone[4]], at = [38, 26], line = (a, b, k = 0) => { const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let i = 0; i <= n; i++) img.px(Math.round(a[0] + (b[0] - a[0]) * i / n), Math.round(a[1] + (b[1] - a[1]) * i / n), T[k]); };
  const ends = [[0, 0], [14, 0], [38, 0], [62, 0], [75, 0], [75, 22], [72, 44], [52, 54], [24, 54], [3, 44], [0, 22]]; for (const e of ends) line(at, e, 1);
  for (const r of [0.34, 0.56, 0.8]) for (let i = 0; i < ends.length; i++) { const a = ends[i], b = ends[(i + 1) % ends.length], p = (q, k) => [at[0] + (q[0] - at[0]) * k, at[1] + (q[1] - at[1]) * k], m = p([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r * 0.88); line(p(a, r), m); line(m, p(b, r)); }
  // the chair: hung by its back, a little askew: two posts, two broad slats, a seat that comes out of it, four legs
  const C = (x, y, k) => img.px(x, y, W[k]), sl = (y) => (y >> 3); for (let y = 10; y < 46; y++) { const o = sl(y); C(24 + o, y, 4); C(25 + o, y, 2); if (y < 44) { C(39 + o, y - 2, 4); C(40 + o, y - 2, 2); } } for (const x of [24, 25]) C(x + 1, 9, 5); for (const x of [39, 40]) C(x + 1, 7, 5);
  for (const y0 of [12, 20]) for (let x = 0; x < 13; x++) for (let k = 0; k < 5; k++) C(26 + sl(y0 + k) + x, y0 + k - (x >> 3), k === 0 ? 5 : k === 4 ? 1 : 3);
  for (let k = 0; k < 6; k++) for (let x = 0; x < 20 + (k < 4 ? k : 3); x++) C(27 + x + (k >> 1), 30 + k - (x >> 3), k === 0 ? 4 : k < 4 ? 5 : k === 4 ? 3 : 1);
  for (let y = 36; y < 51; y++) { const o = sl(y); if (y < 50) { C(46 + (o - 4), y - 2, 4); C(47 + (o - 4), y - 2, 2); } if (y > 44) { C(24 + o, y, 3); C(25 + o, y, 1); } } const O = ink(img), R = new Img(w + 2, h + 2);
  for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 2; x++) { const q = O.get(x, y), v = img.get(x - 1, y - 1); if (v || (q && [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([a, b]) => { const n = img.get(x - 1 + a, y - 1 + b); return n && W.some((k) => String(k) === String(n)); }))) R.px(x, y, q); } return { img: R, ox: 39, oy: 0 };   // (inked about the chair, not about the threads)
}
// a hurdle on two runners, and one who lies on it under his own cloak
const pinAt = (img, x, y) => { for (const [a, b, k] of [[-3, -2, 3], [-2, -1, 4], [-1, 0, 4], [0, 0, 5], [0, 1, 4], [1, 0, 4], [2, -1, 4], [3, -2, 3], [-1, 2, 3], [1, 2, 3], [0, 2, 4]]) img.px(x + a, y + b, G[k]); };   // (the falcon, at his breast)
function bier() {
  const w = 82, h = 26, img = new Img(w, h), T = F2.teal, f = h - 1; for (let x = 2; x < 80; x++) { img.px(x, f - 7, W[5]); img.px(x, f - 6, W[3]); img.px(x, f - 5, W[1]); } for (let x = 6; x < 76; x++) { img.px(x, f - 1, W[4]); img.px(x, f, W[2]); } for (const [x, y] of [[3, 3], [4, 2], [5, 1], [78, 3], [77, 2], [76, 1]]) { img.px(x, f - y, W[4]); img.px(x, f - y + 1, W[2]); } for (const x of [12, 30, 48, 66]) for (let y = 2; y < 5; y++) { img.px(x, f - y, W[4]); img.px(x + 1, f - y, W[2]); }
  const bump = (x, a, b, r, q) => { const t = (x - a) / r; return Math.abs(t) < 1 ? b * Math.pow(1 - t * t, q) : 0; }, top = (x) => Math.max(bump(x, 70, 9.4, 8, 0.5), bump(x, 53, 10.6, 15, 0.5), bump(x, 34, 6.6, 26, 0.35), bump(x, 14, 7.4, 7, 0.5)), M7 = E.marble;   // (his head, his breast, his legs, his feet)
  for (const x0 of [6, 9]) for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) if (!(y === 7 && x === 2)) img.px(x0 + x, f - 8 - y, x === 0 ? M7[7] : x === 1 ? M7[6] : M7[4]);   // (the soles of his white boots stand out at the end of it)
  const creases = [[16, 30, 0.34], [30, 44, 0.2], [44, 38, -0.3], [60, 50, -0.36], [64, 70, 0.5], [74, 66, -0.5]];
  for (let x = 11; x < 78; x++) { const n = Math.round(top(x)), g = top(x + 1.5) - top(x - 1.5); for (let y = -1; y < n; y++) { const d = n - 1 - y; let k = d < 1 ? 5 : d < 3 ? (g < -0.9 ? 3 : 4) : d < 6 ? 3 : 2; for (const [a, , sl] of creases) if (y > 0 && d > 1 && Math.abs(x - a - (n - y) * sl * 3) < 0.8) k = 1; if (y < 1) img.px(x, f - 8 - y, G[y < 0 ? 2 : (x % 9 < 6 ? 4 : 3)]); else img.px(x, f - 8 - y, k === 5 ? T[5] : T[k]); } }
  pinAt(img, 54, f - 15);
  return { img: ink(img), ox: 41, oy: h + 1 };
}
// a brass mouth on a pipe that goes up through the vault: what is said into it is heard at the top of the house
function tube() {
  const w = 22, h = 190, img = new Img(w, h), B = G; for (let y = 0; y < h - 44; y++) { for (let x = 0; x < 4; x++) img.px(4 + x, y, [B[3], B[4], B[2], B[1]][x]); if (y % 46 === 20) for (let x = 0; x < 8; x++) for (let k = 0; k < 4; k++) img.px(2 + x, y + k, k === 0 ? B[4] : k === 3 ? B[1] : B[2]); }
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4 + i * 0.7; k++) { const x = 5 + i * 1.3, y = h - 45 + i * 0.7; img.px(Math.round(x), Math.round(y + k - i * 0.35), k < 1.5 ? B[4] : k < 3 ? B[3] : B[1]); } for (let y = -7; y <= 7; y++) { const a = Math.round(Math.sqrt(1 - (y * y) / 56) * 3); for (let x = -a; x <= a; x++) img.px(17 + x, h - 38 + y, Math.abs(x) === a || Math.abs(y) === 7 ? B[4] : INK); }
  return { img: ink(img), ox: 7, oy: h + 1 - 4 };
}
function lantern() {   // set down on the floor
  const img = new Img(15, 25), L = [G[5], G[4], G[3]]; for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; img.px(Math.round(7 - Math.cos(a) * 5), Math.round(6 - Math.sin(a) * 5), I[4]); } img.rect(4, 6, 7, 2, I[4]); img.rect(3, 8, 9, 2, I[3]); for (let y = 10; y < 21; y++) for (let x = 3; x < 12; x++) { const d = Math.abs(x - 7) + Math.abs(y - 16) * 0.6; img.px(x, y, x === 3 || x === 11 ? I[3] : d < 2 ? L[0] : d < 4 ? L[1] : W[4]); } img.rect(2, 21, 11, 2, I[4]); img.rect(3, 23, 9, 1, I[2]); return { img: ink(img), ox: 8, oy: 26 };
}

// ---- small things that are spoken of, and so are to be seen
// Osric's helm with the visor put up, over the `wait` picture of the hollow plate (sp_hollowplate_18, facing right): nothing is in it
function visor() {
  const S = FG.steel, V2 = FD.ghostV, k = { a: '#140d1f', b: FG.black[0], i: S[1], j: S[2], k: S[3], h: S[4], l: S[5], m: S[6], p: V2[4], s: V2[2], n: V2[1] };
  return { img: grid([
    '..........aaa...',
    '........aakhha..',
    '.......akhhlmma.',
    '......akkbhbllma',
    '......ajkbkbhlla',
    '.....ajjkkkkhhka',
    '.....ajjjkkkkka.',
    '....aijjjkkkaa..',
    '....aijjjkaa....',
    '...npppppaa.....',
    '...nppppppppn...',
    '...ajbbbbbbbbha.',
    '...ajbbbbbbbbba.',
    '...ajbbbbbbbbba.',
    '...ajbbbbbbbbba.',
    '...ajbbbbbbbbba.',
    '...aijbbbbbbbja.',
    '...aijjbbbbbja..',
    '...aijjjjjjkka..',
  ], k), ox: 2, oy: 81 };
}
// a hat, on the straw behind the bars of the third cage: what a bar would hide of it is not painted
function hat() {
  const T = A2.crimson, D = INK; const g = grid(['..............rrRR......', '......dd....rrRRR.......', '....dtTTTd.rrRR.........', '...dtTTUUTdrRd..........', '...dtTTTUTTddd..........', '...dkkkkkkkkkd..........', '..dttTTTTTTTTtddddd.....', 'dtTTTUUUUUTTTTTTTTtddd..', '.dddttttTTTTTTTTTTTTTtd.', '....dddddddtttttttttdd..', '...........ddddddddd....'], { d: D, t: T[1], T: T[2], U: T[3], k: G[3], r: A2.ivory[2], R: A2.ivory[4] });
  for (let y = 0; y < g.h; y++) for (const x of [10, 11, 12, 13, 22, 23]) g.px(x, y, 0); return { img: g, ox: 0, oy: 11 };
}
// a knee
const knee = () => ({ img: ink(grid(['.WW..WW.', 'WBBWWBBW', 'WBbBBBbB', '.bbBBbb.', '..bbbb..'], { W: FD.bone[5], B: FD.bone[4], b: FD.bone[2] })), ox: 5, oy: 6 });
// a book that has been away for sixty years
const book = () => ({ img: ink(grid(['CCCCCCCCCCCC', 'cCCgCCCCgCCC', 'cPPPPPPPPPPp', 'cpPpPPpPpPPp', 'cccccccccccc'], { C: E.carpet[4], c: E.carpet[2], g: G[4], P: P[2], p: P[0] })), ox: 7, oy: 6 });
// the box from the front of the balcony, with a little rope round it
function footbox() {
  const m = crate(), g = m.img, R1 = G; for (let x = 1; x < 27; x++) { const y = 10 + Math.round(Math.sin(Math.PI * (x - 1) / 25) * 2.4); g.px(x, y, (x >> 1) % 2 ? R1[5] : R1[3]); g.px(x, y + 1, (x >> 1) % 2 ? R1[3] : A2.crimson[2]); g.px(x, y + 2, INK); }
  for (const [x, y, c] of [[13, 14, R1[5]], [14, 14, R1[4]], [13, 15, R1[4]], [14, 15, R1[2]], [12, 16, R1[4]], [13, 16, A2.crimson[3]], [14, 16, A2.crimson[2]], [15, 16, R1[2]], [12, 17, R1[3]], [13, 17, A2.crimson[2]], [14, 17, A2.crimson[2]], [15, 17, R1[2]]]) g.px(x, y, c); return m;
}
// what he has been sitting in, as far as the lens shows it: a line of water in the lens's own red, and the suds on it
function suds() {
  const w = 156, h = 26, B = PH.blood, img = new Img(w, h); for (let x = 0; x < w; x++) { const e = Math.min(x, w - 1 - x), y0 = 13 + ((x * 3) % 17 < 6 ? 1 : 0); if (e < 5 && x % 2) continue; for (let y = y0; y < h; y++) { const d = y - y0; if (d > 6 && (x + y) % 2) continue; if (d > 10 && y % 3) continue; img.px(x, y, d === 0 ? B[5] ?? B[4] : d === 1 ? B[4] : y % 2 ? B[2] : B[1]); } }
  const blob = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x * 0.86, y) / r; if (d > 1.02) continue; const v = (-x * 0.5 - y) / r; img.px(cx + x, cy + y, d > 0.82 ? B[3] : v > 0.55 ? L6 : v > -0.1 ? (B[5] ?? B[4]) : B[4]); } }, L6 = E.flame[5] ?? G[5];
  for (const [x, y, r] of [[14, 12, 4], [22, 9, 6], [32, 11, 5], [40, 13, 3], [58, 12, 4], [66, 10, 5], [74, 13, 3], [92, 13, 3], [100, 10, 6], [110, 12, 4], [124, 11, 5], [133, 8, 6], [142, 12, 4]]) blob(x, y, r); return { img, ox: w >> 1, oy: h };
}
// three of the Duke's people, where they fell on the ramparts: laid straight, with their own cloaks over them (Pomfret did that). Feet to the left, faces up
const FACES = {
  hollis: ['...n........', '..sSs.sshh..', '.kSSSSSShhh.', '.kkSSSSshhhg', '.kksSSssghgg', '..kksssgghg.', '....nnsggg..'],   // (a fencing master: a black point of a beard, grey over the ears)
  quill: ['...n........', '..sSs.sshh..', '.SSSSSSShhhh', '.sSSSSSshhhh', '..sSSsshhhhh', '...ssshhhhh.', '...nnhhhh...'],   // (she wore it short)
  berrin: ['...n........', '..sSs.ss....', 'wWSSSSSSSs..', 'WWwSSSSSSSsw', 'WWWwSSssssww', '.WWWwsssww..', '..WWWwnn....'],   // (old; a white beard, and not much else)
};
function fallen(id) {
  const o = { hollis: { w: 70, b: 10.4, l: 6.6, hair: E.stone[2], g: E.stone[4] }, quill: { w: 64, b: 9, l: 5.8, hair: H.rust[2], g: H.rust[1] }, berrin: { w: 66, b: 11.6, l: 6.2, hair: LINW[3], g: LINW[2] } }[id], w = o.w, h = 24, f = h - 1, img = new Img(w, h), T = F2.teal, M7 = E.marble, k0 = w - 70;
  const bump = (x, a, b, r, q) => { const t = (x - a) / r; return Math.abs(t) < 1 ? b * Math.pow(1 - t * t, q) : 0; }, top = (x) => Math.max(bump(x, 46 + k0, o.b, 13, 0.5), bump(x, 28 + k0 / 2, o.l, 24, 0.35), bump(x, 11, 7.6, 6, 0.5)), X1 = 54 + k0;
  for (const x0 of [3, 6]) for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) if (!(y === 7 && x === 2)) img.px(x0 + x, f - y, x === 0 ? M7[7] : x === 1 ? M7[6] : M7[4]);
  const folds = [[14, 0.34], [24, 0.2], [33, -0.3], [41, 0.4], [49, -0.45]];
  for (let x = 8; x < X1; x++) { const n = Math.max(3, Math.round(top(x))), g = top(x + 1.5) - top(x - 1.5), hem = x > X1 - 4; for (let y = 0; y < n; y++) { const d = n - 1 - y; let k = d < 1 ? 5 : d < 3 ? (g < -0.9 ? 3 : 4) : d < 6 ? 3 : 2; for (const [a, sl] of folds) if (d > 1 && Math.abs(x - a - k0 / 2 - (n - y) * sl * 3) < 0.8) k = 1; img.px(x, f - y, hem ? M7[d < 1 ? 7 : d < 4 ? 6 : 5] : y === 0 ? M7[x % 7 < 5 ? 6 : 5] : T[k]); } }   // (peacock, edged with white: the house's)
  for (let x = X1; x < X1 + 3; x++) for (let y = 0; y < 6; y++) img.px(x, f - y, T[y > 4 ? 4 : 2]);   // (his collar)
  const F = grid(FACES[id], { n: H.skin[3], s: H.skin[2], S: H.skin[3], k: E.stone[1], h: o.hair, g: o.g, w: LINW[3], W: LINW[4] }); img.blit(F, X1 + 1, f - 7);
  if (id === 'berrin') for (let x = 16; x < 50; x++) { img.px(x, f - 1 - Math.round((x - 16) * 0.1), W[4]); img.px(x, f - Math.round((x - 16) * 0.1), W[1]); }   // (his stick beside him)
  if (id === 'hollis') { for (let x = 12; x < 44; x++) { img.px(x, f - 1, A2.silver[4]); img.px(x, f, A2.silver[1]); } for (let y = -3; y <= 1; y++) img.px(44, f - 1 + y, G[y < 0 ? 5 : 3]); for (let x = 45; x < 50; x++) { img.px(x, f - 1, H.leather[3]); img.px(x, f, H.leather[1]); } }   // (and his rapier)
  if (id === 'quill') { pinAt(img, 42, f - 6); } return { img: ink(img), ox: (w >> 1) + 1, oy: h + 1 };
}
const LINW = A2.linen;

// the rime on him when the slide has frozen: laid over that one frame of his (his foot half way to a stamp)
export const FROZE = 1;
function rime() {
  const P = pictureOf(VELSCOUR.clips.stamp.frames[FROZE]), S = E.ice, has = (x, y) => !!P.img.get(x, y), img = new Img(P.img.w, P.img.h + 8);
  for (let x = 0; x < P.img.w; x++) for (let y = 0; y < P.img.h; y++) if (has(x, y) && !has(x, y - 1)) { let n = 1; while (n < 9 && has(x, y + n)) n++; if (n < 3) continue; const k = 1 + ((x * 7 + y * 3) % 5 < 2 ? 1 : 0); for (let i = 0; i < k; i++) img.px(x, y + i, S[i ? 5 : 6]); }   // (settled on whatever of him faces up)
  for (let x = 1; x < P.img.w - 1; x++) for (let y = 20; y < P.img.h - 6; y++) if (has(x, y) && !has(x, y + 1) && !has(x, y + 5) && has(x - 1, y) && (x * 5 + y) % 4 === 0) { const n = 3 + ((x * 3) % 4); for (let i = 0; i < n; i++) img.px(x, y + 1 + i, S[i < 1 ? 5 : i < n - 1 ? 6 : 4]); }   // (and hung from the rest)
  return { img, ox: P.ox, oy: P.oy };
}
// the Chimera (../bosses/menagerie.mjs), as the hunters find it: down, all three heads of it, and the snake let go along the floor
const SLAIN = { by: 40, pitch: 6, fN: [82, 0], fF: [74, 0], hN: [-30, 0], hF: [-38, 0], hd: 38, jaw: 0.4, mane: 0, gn: 245, gh: 280, gj: 0.4, eye: 0, tl: [245, 305, 343, 276], wither: 1 };
export function bakePack() {
  const out = [], size = [128, 128, 56, 108];
  for (const [k, ids] of Object.entries(PACKS)) { const A = new Atlas(1024), who = {}; for (const id of ids) who[id] = bakeWho(A, id, WHO[id], WHO[id].clips, size); out.push({ name: { rival: 'folk_rival', wanderers: 'folk_wander', household: 'folk_house' }[k], atlas: A, meta: { who } }); }
  const S = new Atlas(512), put = (n, o) => S.add(n, o.img, { ox: o.ox, oy: o.oy }); put('chimera', drawChimera(SLAIN)); for (const [n, on, s] of [['m_off', 0, 0], ['m_on', 1, 0], ['m_next', 1, 1]]) put(n, machine(on, s));
  for (let i = 0; i < 4; i++) put('bill_' + i, bill(i)); put('bowl', bowl()); put('tea', tea()); put('papers', papers()); put('sword', sword()); put('letter', letter()); put('crate', crate()); put('box_shut', strongbox(false)); put('box_open', strongbox(true)); put('stand', stand());
  put('m_cap', capped()); put('m_bare', bare()); put('visor', visor()); put('hat', hat()); put('knee', knee()); put('book', book()); put('footbox', footbox()); put('suds', suds()); for (const id of ['hollis', 'quill', 'berrin']) put(id, fallen(id)); put('glass', glass()); put('glass_on', glass('on')); put('glass_x', glass('x')); put('redchair', redchair()); put('web', web()); put('bier', bier()); put('tube', tube()); put('lantern', lantern()); put('rime', rime()); for (const [n, f] of Object.entries(PROPS)) put(n, f());
  out.push({ name: 'sceneprops', atlas: S, meta: {} }); return out;
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { const o = process.argv[2] || 'castlefolk.png'; for (const p of bakePack()) { const r = p.atlas.build(); r.img.save(o.replace('.png', `_${p.name}.png`), p.name === 'sceneprops' ? 4 : 1); console.log(p.name, r.img.w, r.img.h, Object.keys(r.frames).length); } }

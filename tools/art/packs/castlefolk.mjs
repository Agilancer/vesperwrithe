// Those Lord Straker meets inside the castle who are not there to kill him, and what stands about in their scenes (src/castlescenes.js). Four lazy atlases:
//   folk_rival      Lord Peregrine Ormolu and Pomfret, his man (tools/art/castle_people.mjs)
//   folk_wander     Ansgar Pike, Bettany Locke, Corin Lark, Sir Odo, Harke and Nell
//   folk_house      Master Pell's household: Pip, Jory Tallis, Ondine
//   sceneprops      Gribb's machine (m_off, m_on, m_next: tools/art/lantern.mjs) and small things: bill_0..3 (a bill coming unrolled), bowl, tea (a small
//                   table laid for tea), papers (a gaoler's desk), sword (Noonday, stood in a floor), letter, stand (a singer's), crate, box_shut, box_open (the strongbox with the ninety-fifth lock)
// Frames are <who>_<clip>_<i>, all facing right; the meta lists every clip (`who`), as Bellmourn's folk do.
//
// Preview: node tools/art/packs/castlefolk.mjs out.png  (a contact sheet of each)
import { Img, Atlas } from '../px.mjs';
import { ENV as E, HERO as H } from '../palette.mjs';
import { WHO, PACKS } from '../castle_people.mjs';
import { bakeWho } from './bellmourn.mjs';
import { machine } from '../lantern.mjs';

const INK = E.stone[0], P = [E.wax[0], E.wax[1], E.wax[2]], W = E.wood, I = E.iron, G = E.gold;
const ink = (img) => { const O = new Img(img.w + 2, img.h + 2); for (let y = -1; y <= img.h; y++) for (let x = -1; x <= img.w; x++) { const q = img.get(x, y); if (q) O.px(x + 1, y + 1, q); else if (img.get(x - 1, y) || img.get(x + 1, y) || img.get(x, y - 1) || img.get(x, y + 1)) O.px(x + 1, y + 1, INK); } return O; };
// lines of a clerk's hand: strokes of two to five px with a gap between, never the same twice
const hand = (img, x0, x1, y, c, s) => { let x = x0, k = s * 7 + y; while (x < x1) { k = (k * 31 + 17) % 97; const n = 2 + (k % 4); for (let i = 0; i < n && x + i < x1; i++) img.px(x + i, y, c); x += n + 1 + (k & 1); } };

// the bill: held up from a roller at its head, and let down in four lengths, the last of which lies out along the floor
function bill(k) {
  const h = [20, 38, 54, 58][k], run = k === 3 ? 44 : k === 2 ? 8 : 0, img = new Img(26 + run, h + 6), y1 = h;
  for (let y = 3; y < y1; y++) for (let x = 3; x < 21; x++) img.px(x, y, x > 17 ? P[1] : x < 5 ? P[1] : P[2]);
  for (let y = 7; y < y1 - 3; y += 3) { hand(img, 6, 14, y, E.stone[4], y); if ((y / 3 | 0) % 2) hand(img, 16, 19, y, H.scarf ? E.blood[2] : E.blood[2], y + 3); }
  for (let x = 1; x < 23; x++) { img.px(x, 1, W[5]); img.px(x, 2, W[3]); img.px(x, 3, W[2]); } for (const x of [0, 23]) { img.px(x, 1, G[4]); img.px(x, 2, G[2]); }
  if (!run) { for (let x = 3; x < 21; x++) { img.px(x, y1, P[2]); img.px(x, y1 + 1, P[1]); img.px(x, y1 + 2, P[0]); } }
  else { for (let x = 10; x < 21 + run; x++) { img.px(x, y1, P[2]); img.px(x, y1 + 1, P[1]); if (x > 22 && x % 5 < 3) img.px(x, y1, E.stone[4]); } const e = 21 + run; for (let y = -3; y <= 1; y++) for (let x = 0; x < 4; x++) if (!(y === -3 && (x === 0 || x === 3))) img.px(e + x, y1 + y, y < -1 ? P[2] : y < 1 ? P[1] : P[0]); img.px(e + 1, y1 - 1, P[0]); }
  return { img: ink(img), ox: 13, oy: h + 3 };
}
function bowl() {   // a great tin bowl, licked clean, a gilt band round it
  const img = new Img(34, 13); for (let y = 0; y < 13; y++) { const a = y < 3 ? 0 : (y - 3) * 0.55, x0 = Math.round(a), x1 = Math.round(33 - a); for (let x = x0; x <= x1; x++) { const t = (x - x0) / (x1 - x0); img.px(x, y, y === 0 ? I[5] : y < 3 ? (x > 2 && x < 31 ? I[1] : I[4]) : t < 0.16 ? I[4] : t < 0.62 ? I[3] : I[2]); } }
  for (let x = 6; x < 28; x++) img.px(x, 7, x % 7 === 3 ? G[4] : G[2]);
  const O = ink(img); return { img: O, ox: 18, oy: 14 };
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
function sword() {   // Noonday: the best sword that money ever bought, stood in the floor by its point
  const img = new Img(19, 46), S = E.ice, B = I; for (let y = 13; y < 46; y++) { const w = y > 42 ? 0 : 1; for (let x = -w - 1; x <= w + 1; x++) if (y < 41 || Math.abs(x) <= w) img.px(9 + x, y, x < 0 ? E.marble[7] : x === 0 ? S[5] : B[4]); }
  for (let x = 1; x < 18; x++) { img.px(x, 11, G[4]); img.px(x, 12, G[2]); } for (const x of [0, 18]) { img.px(x, 10, G[4]); img.px(x, 11, G[3]); img.px(x, 12, G[2]); } for (let y = 4; y < 11; y++) for (let x = 8; x < 11; x++) img.px(x, y, (y + x) % 3 ? E.verdigris[2] : G[3]); for (let y = 0; y < 5; y++) for (let x = 7; x < 12; x++) if (!((y === 0 || y === 4) && (x === 7 || x === 11))) img.px(x, y, y < 2 ? G[5] : G[3]); img.rect(8, 11, 3, 2, E.carpet[4]); return { img: ink(img), ox: 10, oy: 45 };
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

export function bakePack() {
  const out = [], size = [128, 128, 56, 108];
  for (const [k, ids] of Object.entries(PACKS)) { const A = new Atlas(1024), who = {}; for (const id of ids) who[id] = bakeWho(A, id, WHO[id], WHO[id].clips, size); out.push({ name: { rival: 'folk_rival', wanderers: 'folk_wander', household: 'folk_house' }[k], atlas: A, meta: { who } }); }
  const S = new Atlas(512), put = (n, o) => S.add(n, o.img, { ox: o.ox, oy: o.oy }); for (const [n, on, s] of [['m_off', 0, 0], ['m_on', 1, 0], ['m_next', 1, 1]]) put(n, machine(on, s));
  for (let i = 0; i < 4; i++) put('bill_' + i, bill(i)); put('bowl', bowl()); put('tea', tea()); put('papers', papers()); put('sword', sword()); put('letter', letter()); put('crate', crate()); put('box_shut', strongbox(false)); put('box_open', strongbox(true)); put('stand', stand());
  out.push({ name: 'sceneprops', atlas: S, meta: {} }); return out;
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { const o = process.argv[2] || 'castlefolk.png'; for (const p of bakePack()) { const r = p.atlas.build(); r.img.save(o.replace('.png', `_${p.name}.png`), p.name === 'sceneprops' ? 4 : 1); console.log(p.name, r.img.w, r.img.h, Object.keys(r.frames).length); } }

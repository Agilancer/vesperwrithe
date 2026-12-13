// The Ossuary Catacombs' kinds of ledge (see ../plats.mjs): ten ways to walk the charnel. A course of femur heads set
// end-on in the mortar, a shelf of skulls over a thigh bone, a coffin lid laid across as a bridge, an oak board hung on
// iron chains with the house's bell under it, a slate sarcophagus lid with the bell cut in its frieze, a row of loculi
// with their shrouded dead, a span carried on great ribs, a lip of grave earth with the yews' roots through it, an iron
// bar sheeted in the votive wax of years, and a grave flag broken at both ends. Bone, grave dirt, slate, oak, black iron,
// shroud and wax, as the tileset; one light, upper right. Middle tiles repeat every 16 px; anything special sits in the
// end tiles, the centre tile of an odd run, or the one-tile piece.
import { Img, Shape, render, outline, stamp, skull, bellG, idx, E, Z, hash, box, cyl, slab, fin } from './_kit.mjs';

const B = Z.bone, Dt = Z.dirt, Sh = Z.shroud, D = E.deep, St = E.stone, Wd = E.wood, I = E.iron, Bz = E.bronze, Wx = E.wax, OL = D[0];
export const chain = E.iron;
const isMid = (n, t) => n === 1 || (n >= 3 && n % 2 === 1 && t === (n - 1) / 2);
// a femur head seen end-on: a knuckle 4 wide, 3 tall, lit on its upper right
const knuckle = (img, x, y, b) => stamp(img, ['.aA.', 'aaAA', 'kaak'], { a: idx(B, b), A: idx(B, b + 1), k: idx(B, b - 1) }, x, y);

export default () => {
  const kinds = [];

  // 1. a course of long bones laid end-on in black mortar, as the charnel walls are built; a skull set at each end
  kinds.push({ k: 'femurs', h: 15, run(n) { const W = n * 16, img = new Img(W, 15);
    slab(img, n, [4, 3, 3, 2], Dt, (x, y) => (y === 1 && x % 8 === 5 ? -1 : 0));
    for (let x = 0; x < W; x++) for (let y = 4; y < 12; y++) img.px(x, y, D[y === 4 ? 0 : 1]);
    for (let r = 0; r < 2; r++) for (let x = r ? 2 : 0; x + 4 <= W; x += 4) knuckle(img, x, 5 + r * 3, 1 + ((x >> 2) + r) % 2);
    for (let x = 0; x < W; x++) { img.px(x, 11, Dt[3]); img.px(x, 12, Dt[2]); img.px(x, 13, Dt[1]); }
    for (const e of n === 1 ? [] : [0, 1]) { const x0 = e ? W - 12 : 3; for (let y = 4; y < 12; y++) for (let x = x0 - 1; x < x0 + 9; x++) img.px(x, y, D[0]); skull(img, x0, 4, B, 2, 1); }
    if (n === 1) { for (let y = 4; y < 12; y++) for (let x = 3; x < 13; x++) img.px(x, y, D[0]); skull(img, 4, 4, B, 2, 1); }
    for (let x = 0; x < W; x++) if (x < 1 || x >= W - 1) for (let y = 11; y < 14; y++) img.px(x, y, Dt[x ? 3 : 1]);
    return fin(img, OL); } });

  // 2. a shelf of skulls: a dirt coping, the skulls in a row in the dark, a thigh bone laid along under them
  kinds.push({ k: 'skulls', h: 17, run(n) { const W = n * 16, img = new Img(W, 17);
    slab(img, n, [4, 3, 2, 1], Dt, (x, y) => (y === 2 && x % 16 === 9 ? -1 : 0));
    for (let x = 0; x < W; x++) for (let y = 4; y < 13; y++) img.px(x, y, D[y < 6 ? 0 : 1]);
    for (let t = 0; t < n; t++) { const x0 = t * 16;
      if (isMid(n, t)) skull(img, x0 + 4, 4, B, 2, 1);
      else for (const dx of [0, 8]) { const x = x0 + dx + 1, end = (t === 0 && dx === 0) || (t === n - 1 && dx === 8); if (!end) skull(img, x, 5, B, (dx >> 3) ? 2 : 1, 0); } }
    for (let x = 1; x < W - 1; x++) { img.px(x, 13, B[2]); img.px(x, 14, B[1]); img.px(x, 15, B[0]); }      // the long bone
    for (const e of [0, 1]) { const X = (i) => (e ? W - 1 - i : i), bw = n === 1 ? 2 : 6;
      for (let y = 4; y < 13; y++) for (let i = 0; i < bw; i++) img.px(X(i), y, Dt[i === 0 ? (e ? 3 : 1) : y === 4 ? 3 : e && i < 2 ? 3 : 2]);   // a dirt block closing each end
      stamp(img, e ? ['.AA.', 'AAAA', 'aaaA', '.aa.'] : ['.AA.', 'AAAA', 'aAAA', '.aa.'], { a: B[1], A: B[2] }, e ? W - 4 : 0, 12); img.px(X(1), 16, B[1]); img.px(X(2), 16, B[1]); }  // and the knuckle of the bone
    return fin(img, OL); } });

  // 3. a coffin laid along as a bridge: the lid's moulded overhang to walk on, the box under it in oak boards, the end
  // boards' joints at each end, bronze bail-grips along the side and a cross of nails at the middle
  kinds.push({ k: 'coffin', h: 15, run(n) { const W = n * 16, img = new Img(W, 15);
    slab(img, n, [5, 4, 3, 1], Wd, (x, y) => (y === 2 && x % 16 === 11 ? -1 : 0));
    for (let x = 1; x < W - 1; x++) for (let y = 4; y < 14; y++) { const lx = x % 16; let t = y === 4 ? 1 : y === 13 ? 1 : y === 8 ? 1 : x === W - 2 ? 4 : x === 1 ? 2 : 3; if (y > 4 && y < 13 && y !== 8 && (lx === 4 || lx === 5) && y % 4 === 2) t -= 1; img.px(x, y, Wd[t]); }
    for (let x = 2; x < W - 2; x++) img.px(x, 14, Wd[1]);
    for (const e of [0, 1]) { const X = (i) => (e ? W - 1 - i : i); for (let y = 5; y < 13; y++) { img.px(X(3), y, Wd[1]); img.px(X(4), y, Wd[e ? 4 : 2]); } }   // the end boards
    const grip = (cx) => { for (const dx of [-4, 2]) for (let j = 0; j < 2; j++) { img.px(cx + dx, 6 + j, Bz[j ? 2 : 3]); img.px(cx + dx + 1, 6 + j, Bz[j ? 3 : 5]); }   // the plates
      img.px(cx - 4, 8, Bz[2]); img.px(cx + 3, 8, Bz[4]); for (let i = -4; i < 4; i++) { img.px(cx + i, 9, Bz[i > 0 ? 6 : 5]); img.px(cx + i, 10, Bz[2]); } };   // the bail hung from them
    for (let t = 0; t < n; t++) { const x0 = t * 16; if (isMid(n, t) && n > 1) { for (let y = 5; y < 13; y++) { img.px(x0 + 7, y, Bz[4]); img.px(x0 + 8, y, Bz[5]); } for (let x = x0 + 4; x < x0 + 12; x++) { img.px(x, 6, Bz[x > x0 + 8 ? 6 : 5]); img.px(x, 7, Bz[3]); } }
      else if (n === 1 || t === 0 || t === n - 1) grip(x0 + (n === 1 ? 8 : t === 0 ? 10 : 6)); }
    return fin(img, OL); } });

  // 4. an oak board hung from the vault on iron chains, strapped in iron, the house's bell hung under its middle
  kinds.push({ k: 'bellboard', h: 18, chain: true, run(n) { const W = n * 16, img = new Img(W, 18);
    slab(img, n, [5, 4, 3, 2, 1], Wd, (x, y) => (y === 2 && x % 16 === 12 ? -1 : 0));
    for (let x = 0; x < W; x++) if (x % 16 === 7 || x % 16 === 8) for (let y = 1; y < 5; y++) img.px(x, y, I[x % 16 === 8 ? 4 : 3]);   // straps round the board
    for (let x = 0; x < W; x++) if (x % 16 === 7) img.px(x, 5, I[1]);
    for (const x of n === 1 ? [2, 10] : [2, W - 6]) { for (let i = 0; i < 4; i++) { img.px(x + i, 1, I[i === 3 ? 4 : 3]); } img.px(x + 1, 2, I[0]); img.px(x + 2, 2, I[0]); }   // where the chains are made fast
    for (let t = 0; t < n; t++) if (isMid(n, t)) { const cx = t * 16 + 8; img.px(cx - 1, 5, I[2]); img.px(cx, 5, I[3]); img.px(cx - 1, 6, I[2]); img.px(cx, 6, I[3]); bellG(img, cx, 7, Bz, 3); }
    return fin(img, OL); } });

  // 5. the lid of a slate sarcophagus: a moulded edge, a frieze of sunk panels, the house's bell cut in the middle one,
  // a skull in each end panel, the plinth stepped in under the ends
  kinds.push({ k: 'sarcophagus', h: 18, run(n) { const W = n * 16, img = new Img(W, 18);
    slab(img, n, [6, 5, 4, 3], St);
    for (let x = 0; x < W; x++) { img.px(x, 4, St[2]); img.px(x, 5, St[x === W - 1 ? 5 : 4]); for (let y = 6; y < 14; y++) img.px(x, y, St[x === 0 ? 2 : x === W - 1 ? 5 : 3]); }
    for (let t = 0; t < n; t++) { const x0 = t * 16; for (let y = 7; y < 13; y++) for (let x = x0 + 2; x < x0 + 14; x++) img.px(x, y, y === 7 ? St[1] : x === x0 + 2 ? St[1] : x === x0 + 13 ? St[4] : y === 12 ? St[4] : St[2]);
      if (isMid(n, t)) bellG(img, x0 + 8, 7, St, 4); else if (t === 0 || t === n - 1) skull(img, x0 + 5, 7, St, 4, 0); }
    for (let x = 1; x < W - 1; x++) { img.px(x, 14, St[4]); img.px(x, 15, St[2]); }
    for (let x = 3; x < W - 3; x++) { img.px(x, 16, St[3]); img.px(x, 17, St[1]); }
    return fin(img, OL); } });

  // 6. a row of loculi under a coping of grave dirt: a round-headed niche in each tile, someone in their shroud in it
  kinds.push({ k: 'loculi', h: 22, run(n) { const W = n * 16, img = new Img(W, 22);
    slab(img, n, [4, 3, 3, 2], Dt);
    for (let x = 0; x < W; x++) for (let y = 4; y < 19; y++) { const lx = x % 16; img.px(x, y, Dt[y === 4 ? 1 : lx === 15 ? 1 : lx === 0 ? 3 : 2]); }
    for (let t = 0; t < n; t++) { const x0 = t * 16;
      for (let y = 6; y < 17; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const r = Math.hypot(x + 0.5 - (x0 + 8), Math.max(0, 11 - y)); if (y < 11 && r > 6) continue; img.px(x, y, D[x > x0 + 11 ? 1 : 0]); }
      for (let x = x0 + 2; x < x0 + 14; x++) { img.px(x, 17, Dt[4]); }
      for (let x = x0 + 1; x < x0 + 15; x++) { const r = Math.hypot(x + 0.5 - (x0 + 8), Math.max(0, 11 - 5)); void r; }
      for (const [x, y] of [[2, 6], [3, 6], [12, 6], [13, 6], [2, 7], [13, 7]]) img.px(x0 + x, y, Dt[x > 8 ? 3 : 1]);   // the head of the niche, in voussoirs
      if (isMid(n, t)) skull(img, x0 + 4, 9, B, 2, 0);
      else { const b = new Shape(W, 22); b.poly([[x0 + 3, 17], [x0 + 3, 14], [x0 + 5, 12], [x0 + 7, 13], [x0 + 12, 13], [x0 + 13, 15], [x0 + 13, 17]], 1); render(img, b, { 1: { R: Sh, b: 1, mode: 'cylH' } }); for (const x of [x0 + 7, x0 + 10]) img.px(x, 14, Sh[0]); } }
    for (let x = 0; x < W; x++) { img.px(x, 18, Dt[3]); img.px(x, 19, Dt[2]); if (x > 0 && x < W - 1) { img.px(x, 20, Dt[1]); } }
    return fin(img, OL); } });

  // 7. a span carried on great ribs, as if the Colossus had left a piece of itself: a spine of vertebrae under the
  // walk, a long rib and a short one bowed down and back from it in every tile; at each end the column broken off
  kinds.push({ k: 'ribs', h: 22, run(n) { const W = n * 16, img = new Img(W, 22);
    slab(img, n, [3, 2, 1], B);
    for (let x = 0; x < W; x++) { const v = x % 8; for (let y = 3; y < 8; y++) img.px(x, y, v === 7 ? D[1] : v === 0 ? B[0] : y === 3 ? B[2] : y === 7 ? B[0] : v > 4 ? B[2] : B[1]); }   // the bodies, the discs between
    const rib = (x0, len, b) => { for (let j = 0; j < len; j++) { const u = j / (len - 1), y = 7 + j, x = x0 + Math.round(Math.sin(u * Math.PI * 0.75) * 5 - u * u * 3), w = j > len - 3 ? 1 : 2;
      img.px(x, y, idx(B, b - 1)); if (w > 1) img.px(x + 1, y, idx(B, b + 1)); else img.px(x, y, idx(B, b)); } };
    for (let t = 0; t < n; t++) { const x0 = t * 16; rib(x0 + 2, 14, 2); rib(x0 + 10, 9, 1); }
    for (const e of [0, 1]) { const X = (i) => (e ? W - 1 - i : i); for (const [i, y] of [[0, 3], [0, 4], [1, 4], [0, 6], [0, 7], [1, 7], [2, 7]]) img.px(X(i), y, 0);
      img.px(X(0), 5, B[3]); img.px(X(1), 5, D[1]); img.px(X(1), 6, B[0]); }   // the broken face, the marrow dark in it
    return fin(img, OL); } });

  // 8. a lip of grave earth, the yews' roots come through under it, clods hanging; the ends rounded off under
  kinds.push({ k: 'roots', h: 20, run(n) { const W = n * 16, img = new Img(W, 20);
    slab(img, n, [4, 3, 3, 2], Dt, (x, y) => (y === 2 && (x % 16 === 4 || x % 16 === 5) ? -1 : 0));
    const bot = (x) => { const lx = x % 16, d = Math.min(x, W - 1 - x); let b = 7 + [0, 1, 1, 2, 2, 2, 1, 1, 0, 0, 1, 1, 2, 1, 1, 0][lx]; if (d < 6) b = Math.min(b, 4 + Math.ceil(d * 0.7)); return b; };
    for (let x = 0; x < W; x++) for (let y = 4; y < bot(x); y++) img.px(x, y, Dt[y === bot(x) - 1 ? 0 : (x >> 1) % 3 === 0 && y % 3 === 1 ? 1 : 2]);
    const root = (x, len, w0) => { for (let j = 0; j < len; j++) { const w = Math.max(1, Math.round(w0 * (1 - j / len))), xx = x + (j > len * 0.5 ? 1 : 0); for (let i = 0; i < w; i++) img.px(xx + i, 6 + j, Wd[i === w - 1 && w > 1 ? 4 : i === 0 && w > 1 ? 2 : 3]); } };
    for (let t = 0; t < n; t++) { const x0 = t * 16, endL = t === 0, endR = t === n - 1;
      if (n === 1) { root(5, 12, 3); root(10, 8, 2); continue; }
      if (!endL) root(x0 + 2, isMid(n, t) ? 13 : 9, 3); if (!endR || n === 2) root(x0 + 10, isMid(n, t) ? 8 : 11, 2); if (endL) root(x0 + 9, 7, 2); }
    for (let x = 0; x < W; x++) if (x % 16 === 13) { img.px(x, bot(x), Dt[1]); img.px(x + 1, bot(x), Dt[1]); img.px(x, bot(x) + 1, Dt[1]); img.px(x + 1, bot(x) + 1, Dt[0]); }   // a clod about to drop
    return fin(img, OL); } });

  // 9. a black iron bar the votive candles stood along for a hundred years: wax sheeted over its face and hung in
  // drips under it; a scrolled bracket under each end
  kinds.push({ k: 'waxbar', h: 16, run(n) { const W = n * 16, img = new Img(W, 16);
    slab(img, n, [2, 2, 1], Wx, (x, y) => (y === 1 && x % 16 === 9 ? -1 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 3, I[4]); img.px(x, 4, I[3]); img.px(x, 5, I[3]); img.px(x, 6, I[1]); }
    const drip = [3, 5, 2, 0, 7, 4, 0, 2, 6, 9, 3, 0, 1, 5, 2, 0];   // a pair of columns per entry pair, repeating every 16
    for (let x = 0; x < W; x++) { const lx = x % 16, len = drip[lx & ~1]; if (!len) continue; const right = lx & 1;
      for (let j = 0; j < len; j++) { const y = 3 + j; if (y > 13) break; img.px(x, y, j === len - 1 ? Wx[0] : right ? Wx[1] : Wx[j < 2 ? 2 : 1]); } }
    for (const e of n === 1 ? [] : [0, 1]) { const X = (i) => (e ? W - 1 - i : i); for (let j = 0; j < 9; j++) img.px(X(2 + (j > 5 ? j - 5 : 0)), 7 + j, I[e ? 4 : 2]);
      for (let k = 0; k < 5; k++) img.px(X(3 + k), 7 + k, I[3]); img.px(X(7), 12, I[3]); img.px(X(6), 13, I[2]); img.px(X(5), 13, I[2]); }
    if (n === 1) { for (let y = 7; y < 15; y++) { img.px(7, y, I[2]); img.px(8, y, I[4]); } for (let x = 5; x < 11; x++) img.px(x, 15, I[x > 7 ? 3 : 2]); }
    return fin(img, OL); } });

  // 10. a grave flag left spanning the gap, broken at both ends, the fresh stone showing in the breaks; a crack and the
  // worn line of a name along its face
  kinds.push({ k: 'flag', h: 12, run(n) { const W = n * 16, img = new Img(W, 12);
    slab(img, n, [5, 4, 4, 3], St);
    const brk = [[0, 0, 0, 0, 1, 2, 2, 4, 5, 7, 8, 9], [0, 0, 0, 0, 0, 1, 3, 3, 4, 6, 6, 7]];   // how far each end broke back, by row
    for (let x = 0; x < W; x++) for (let y = 4; y < 11; y++) { const dl = x, dr = W - 1 - x; if (dl < brk[0][y] || dr < brk[1][y]) continue; img.px(x, y, St[y === 10 ? 1 : y === 4 ? 3 : 2]); }
    for (let y = 1; y < 11; y++) for (const e of [0, 1]) { const b = brk[e][y], x = e ? W - 1 - b : b; if (img.a(x, y) && b > 0) { img.px(x, y, St[e ? 6 : 4]); if (b > 2) img.px(e ? x - 1 : x + 1, y, St[e ? 5 : 3]); } }   // the fresh faces of the breaks
    for (let x = 0; x < W; x++) { const lx = x % 16; if (lx > 3 && lx < 13 && lx % 3 !== 0) img.px(x, 6, St[1]); }   // the worn name
    for (let t = 0; t < n; t++) if (isMid(n, t) || (n === 2 && t === 1)) { const x0 = t * 16; for (const [x, y] of [[9, 4], [9, 5], [8, 6], [8, 7], [7, 8], [7, 9], [6, 10]]) { img.px(x0 + x, y, St[0]); img.px(x0 + x + 1, y, St[3]); } }
    return fin(img, OL); } });

  return kinds;
};

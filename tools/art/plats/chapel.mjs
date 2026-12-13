// The Royal Chapel's kinds of ledge (see ../plats.mjs): a corbel table, the front of a singing loft, the rood beam with
// the bell, a rail of votive lamps on chains, a tester's valance, the front of an organ case, a sill over a band of glass,
// a bar of sanctus bells on chains, a shelf the candles have buried in wax, and an oak board on wrought iron.
// Candle-warm stone, oak, gilt, pewter and iron, as the chapel's tileset. One light, upper right.
import { Img, Shape, render, sphere, bellG, idx, E, box, cyl, slab, fin } from './_kit.mjs';

export const chain = E.iron;

export default function chapelPlats() {
  const Hh = E.hall, G = E.gold, WX = E.wax, Wd = E.wood, I = E.iron, CP = E.carpet, GL = E.glass, GR = E.glassR, GG = E.glassG, Bz = E.bronze, OL = Hh[0];
  const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0), TOP = [7, 6, 5, 4, 2], OAK = [5, 4, 3, 1];
  const mid = (n, t) => n === 1 || (n >= 3 && n % 2 === 1 && t === (n - 1) / 2);
  const kinds = [];
  // 1. a corbel table: the slab on a row of little pointed arches, a corbel between each pair
  kinds.push({ k: 'arcade', h: 16, run(n) { const W = n * 16, img = new Img(W, 16); slab(img, n, TOP, Hh, joint);
    for (let x = 1; x < W - 1; x++) { const u = x % 8; for (let y = 5; y < 12; y++) { const open = y >= 7 && u >= 2 && u <= 5 && !(y === 7 && (u === 2 || u === 5)); img.px(x, y, open ? Hh[1] : Hh[y === 5 ? 3 : u === 6 ? 5 : 4]); }
      if (u === 0 || u === 7) { img.px(x, 12, Hh[u === 0 ? 5 : 4]); img.px(x, 13, Hh[u === 0 ? 4 : 3]); } if (u === 0 && x + 1 < W - 1) img.px(x, 14, Hh[3]); if (u === 7 && x > 1) img.px(x, 14, Hh[2]); }
    for (let y = 5; y < 12; y++) { img.px(1, y, Hh[3]); img.px(W - 2, y, Hh[6]); }
    return fin(img, OL); } });
  // 2. the front of a singing loft: oak, a quatrefoil pierced in every panel, a turned drop under each end
  kinds.push({ k: 'loft', h: 21, run(n) { const W = n * 16, img = new Img(W, 21); slab(img, n, OAK, Wd, (x, y) => (y === 1 && x % 16 === 15 ? -1 : 0));
    for (let x = 1; x < W - 1; x++) for (let y = 4; y < 17; y++) { const u = x % 16, stile = u === 0 || u === 15, dx = u - 7.5, dy = y - 10, q = Math.min(Math.hypot(Math.abs(dx) - 2, dy), Math.hypot(dx, Math.abs(dy) - 2));
      img.px(x, y, stile ? Wd[u === 0 ? 4 : 2] : y === 4 ? Wd[1] : y === 16 ? Wd[4] : y === 15 ? Wd[1] : q < 2 ? Wd[0] : q < 3 && dx - dy > 0 ? Wd[4] : u === 1 ? Wd[1] : Wd[2]); }
    for (let x = 0; x < W; x++) { img.px(x, 17, Wd[3]); img.px(x, 18, Wd[1]); }
    for (const cx of n === 1 ? [8] : [3, W - 4]) { const sh = new Shape(W, 21); sh.turn(cx + 0.5, [[17, 2.5], [18, 1.5], [19, 2.5], [20, 1], [21, 1]], 1); render(img, sh, { 1: cyl(Wd, 3) }); }
    return fin(img, OL); } });
  // 3. the rood beam: gilt-banded oak let into stone corbels, the house's bell hung under its middle
  kinds.push({ k: 'roodbeam', h: 20, run(n) { const W = n * 16, img = new Img(W, 20);
    slab(img, n, [5, 4, 3, 3, 3, 2, 1], Wd);
    for (let x = 0; x < W; x++) { img.px(x, 3, G[x % 8 < 2 ? 3 : 2]); img.px(x, 4, G[1]); }
    for (const x0 of n === 1 ? [] : [0, W - 6]) { const sh = new Shape(W, 20); sh.rect(x0, 1, 6, 8, 1); sh.rect(x0 + 1, 9, 4, 2, 1); sh.rect(x0 + 2, 11, 2, 2, 1); render(img, sh, { 1: box(Hh, 4, { hi: 1 }) }); for (let x = x0; x < x0 + 6; x++) img.px(x, 0, Hh[7]); }
    for (let t = 0; t < n; t++) if (mid(n, t)) { const cx = t * 16 + 8; img.px(cx - 1, 7, G[1]); img.px(cx, 7, G[2]); bellG(img, cx, 8, G, 2); }
    return fin(img, OL); } });
  // 4. a rail of iron on chains, a votive lamp of coloured glass hooked under every span, a scroll at each end
  kinds.push({ k: 'lamprail', h: 15, chain: true, run(n) { const W = n * 16, img = new Img(W, 15);
    for (let x = 0; x < W; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[4]); img.px(x, 2, I[x % 8 === 3 ? 4 : 3]); img.px(x, 3, I[1]); }
    for (let t = 0; t < n; t++) { const cx = t * 16 + 8, R = t % 2 ? GR : GL, sh = new Shape(W, 15); img.px(cx - 1, 4, I[3]); img.px(cx, 4, I[4]); img.px(cx - 1, 5, I[2]); img.px(cx, 5, I[3]);
      sh.rect(cx - 4, 6, 8, 2, 1); sh.poly([[cx - 4, 8], [cx + 4, 8], [cx + 3, 11], [cx + 1, 14], [cx - 1, 14], [cx - 3, 11]], 2); render(img, sh, { 1: box(G, 2), 2: cyl(R, 2, { hi: 1, lo: 0 }) });
      img.px(cx - 1, 9, E.flame[2]); img.px(cx, 9, E.flame[3]); img.px(cx - 1, 10, E.flame[2]); img.px(cx, 10, E.flame[2]); }
    for (const e of [0, 1]) { const sh = new Shape(W, 15); sh.ring(e ? W - 3 : 3, 6.5, 1.5, 3, 1); render(img, sh, { 1: box(I, 3, { hi: 1 }) }); }
    return fin(img, OL); } });
  // 5. a tester: an oak frame, its red valance cut in tongues with a gilt fringe, a tassel at each end
  kinds.push({ k: 'valance', h: 16, run(n) { const W = n * 16, img = new Img(W, 16); slab(img, n, OAK, Wd, (x, y) => (y === 2 && x % 4 === 1 ? 1 : 0));
    for (let x = 1; x < W - 1; x++) { const u = x % 8, e = Math.min(u, 7 - u); for (let y = 4; y < 13; y++) { const inset = y < 9 ? 0 : y - 8; if (e < inset) continue; img.px(x, y, y === 4 ? CP[0] : e === inset && u >= 4 ? CP[3] : e === inset ? CP[1] : CP[2]); }
      if (u === 3 || u === 4) { img.px(x, 13, G[u === 4 ? 3 : 2]); img.px(x, 14, G[u === 4 ? 2 : 1]); } else if (u === 2 || u === 5) img.px(x, 12, G[2]); }
    for (const x of [0, W - 1]) for (let y = 4; y < 15; y++) img.px(x, y, y < 6 ? Wd[2] : G[y > 12 ? 1 : x ? 3 : 2]);
    return fin(img, OL); } });
  // 6. the front of an organ case: a cornice, gilt pipe-shades, a flat of pewter pipes standing on their toe-board, oak posts at the ends
  kinds.push({ k: 'organ', h: 20, run(n) { const W = n * 16, img = new Img(W, 20); slab(img, n, OAK, Wd);
    for (let x = 0; x < W; x++) { img.px(x, 4, G[x % 4 === 3 ? 1 : 2]); for (let y = 5; y < 17; y++) img.px(x, y, Wd[0]); img.px(x, 17, Wd[3]); img.px(x, 18, Wd[2]); img.px(x, 19, Wd[1]); if (x % 4 === 1) img.px(x, 17, G[2]); }
    for (let t = 0; t < n; t++) [3, 0, 0, 3].forEach((dy, k) => { const x = t * 16 + 1 + k * 4, top = 5 + dy;
      for (let y = 5; y < top + 1; y++) for (let i = -1; i < 3; i++) img.px(x + i, y, y === top ? G[1] : G[y === 5 ? 3 : 2]);                 // the pipe-shade over a short pipe
      for (let y = top + (dy ? 1 : 0); y < 17; y++) { const f = y - 13;                                                                         // body to row 13, then the conical foot
        if (f < 0) { img.px(x, y, I[2]); img.px(x + 1, y, I[4]); img.px(x + 2, y, I[5]); if (y === 11) { img.px(x, y, I[1]); img.px(x + 1, y, I[0]); img.px(x + 2, y, I[2]); } if (y === 10) img.px(x + 1, y, I[5]); }
        else if (f < 2) { img.px(x, y, I[2]); img.px(x + 1, y, I[4]); img.px(x + 2, y, I[3]); } else { img.px(x + 1, y, I[3]); img.px(x + 2, y, I[2]); } } });
    for (const e of [0, 1]) { const x = e ? W - 2 : 0; for (let y = 4; y < 20; y++) { img.px(x, y, Wd[e ? 3 : 2]); img.px(x + 1, y, Wd[e ? 4 : 3]); } }
    return fin(img, OL); } });
  // 7. a sill over a band of leaded glass: blue quarries, a red lozenge in each light, the bell in gold glass at the middle
  kinds.push({ k: 'glass', h: 18, run(n) { const W = n * 16, img = new Img(W, 18); slab(img, n, TOP, Hh, joint);
    for (let x = 0; x < W; x++) { const u = x % 16, t = (x / 16) | 0, mul = u === 0 || u === 15; for (let y = 5; y < 15; y++) { const dx = Math.abs(u - 7.5), dy = Math.abs(y - 9.5), loz = dx + dy;
        img.px(x, y, mul ? Hh[u === 0 ? 5 : 3] : y === 5 ? Hh[2] : mid(n, t) ? (loz < 6 ? GG[1] : GL[1]) : loz < 3 ? GR[u > 7 ? 3 : 2] : loz < 4 ? GL[0] : (u + y) % 6 === 0 ? GL[0] : GL[u - y > 0 ? 3 : 2]); }
      img.px(x, 15, Hh[5]); img.px(x, 16, Hh[4]); img.px(x, 17, Hh[2]); }
    for (let t = 0; t < n; t++) if (mid(n, t)) bellG(img, t * 16 + 8, 5, GG, 3);
    for (let y = 5; y < 17; y++) { img.px(0, y, Hh[3]); img.px(W - 1, y, Hh[6]); }
    return fin(img, OL); } });
  // 8. a gilt bar on chains, a row of little sanctus bells hung under it
  kinds.push({ k: 'bells', h: 15, chain: true, run(n) { const W = n * 16, img = new Img(W, 15);
    for (let x = 0; x < W; x++) { img.px(x, 0, G[4]); img.px(x, 1, G[3]); img.px(x, 2, G[2]); img.px(x, 3, G[1]); }
    for (const x of [0, W - 1]) for (let y = 0; y < 4; y++) img.px(x, y, G[x ? 3 : 1]); for (let x = 0; x < W; x++) img.px(x, 0, G[4]);
    for (let x0 = 0; x0 < W; x0 += 8) { const cx = x0 + 4, sh = new Shape(W, 15); sh.rect(cx - 1, 4, 2, 2, 1); sh.turn(cx, [[6, 1.5], [8, 2], [10, 2.5], [12, 3.5], [13, 3.5]], 2); render(img, sh, { 1: box(Bz, 3, { hi: 0 }), 2: cyl(Bz, 4, { hi: 0, lo: 0 }) });
      img.px(cx - 1, 13, Bz[2]); img.px(cx, 13, Bz[3]); for (let x = cx - 3; x < cx + 3; x++) if (img.a(x, 11)) img.px(x, 11, Bz[2]); }
    return fin(img, OL); } });
  // 9. a stone shelf the votive candles have buried: wax over its lip, run down in long drips
  kinds.push({ k: 'wax', h: 18, run(n) { const W = n * 16, img = new Img(W, 18);
    slab(img, n, [7, 6, 5, 4, 2], Hh, joint);
    for (let x = 0; x < W; x++) { img.px(x, 0, WX[2]); img.px(x, 1, WX[x % 16 < 11 ? 2 : 1]); if (x % 16 > 2 && x % 16 < 9) img.px(x, 2, WX[1]); }
    for (const cx of n === 1 ? [8] : [4, W - 5]) { const sh = new Shape(W, 18); for (let s = 0; s < 3; s++) sh.rect(cx - 3 + s, 5 + s * 2, 7 - s * 2, 2, 1); render(img, sh, { 1: box(Hh, 4, { hi: 1 }) }); }
    for (let t = 0; t < n; t++) for (const [dx, len, w] of [[2, 8, 3], [7, 13, 2], [11, 5, 3]]) { const x = t * 16 + dx, L = len + ((t * 3) % 2) * 2; for (let j = 0; j < L; j++) for (let i = 0; i < w; i++) { if (j === L - 1 && w > 2 && (i === 0 || i === w - 1)) continue; img.px(x + i, 2 + j, WX[i === w - 1 ? 2 : i === 0 && w > 2 ? 0 : 1]); }
      img.px(x + w - 1, 2 + L - 1, WX[w > 2 ? 0 : 1]); img.px(x + (w > 2 ? 1 : 0), 2 + L - 1, WX[0]); }
    return fin(img, OL); } });
  // 10. an oak board on wrought iron: a bar under it, a pair of scrolls to every span, a curled bracket at each end
  kinds.push({ k: 'scrolls', h: 17, run(n) { const W = n * 16, img = new Img(W, 17); slab(img, n, [5, 4, 2], Wd, (x, y) => (y === 1 && x % 16 === 15 ? -1 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 3, I[4]); img.px(x, 4, I[2]); }
    for (let t = 0; t < n; t++) { const x0 = t * 16, sh = new Shape(W, 17);                                   // an iron festoon to every span, a collared knob where two meet
      sh.ring(x0 + 8, 1, 8.2, 9.8, 1, 0.3, Math.PI - 0.3);
      if (!(n > 1 && t === 0)) { sh.rect(x0, 5, 1, 4, 2); sh.rect(x0, 9, 1, 3, 3); }
      if (!(n > 1 && t === n - 1)) { sh.rect(x0 + 15, 5, 1, 4, 2); sh.rect(x0 + 15, 9, 1, 3, 3); }
      render(img, sh, { 1: box(I, 4, { hi: 1, lo: 2 }), 2: box(I, 3), 3: box(I, 4, { hi: 1 }) }); }
    if (n > 1) for (const e of [0, 1]) { const X = (i) => (e ? W - 1 - i : i), sh = new Shape(W, 17);           // a bracket at each end: a post against the wall line, a strut up to the bar
      for (let y = 5; y < 15; y++) { sh.set(X(0), y, 1); sh.set(X(1), y, 1); } for (let k = 0; k < 10; k++) { const x = X(2 + k), y = 13 - k; sh.set(x, y, 2); sh.set(x, y + 1, 2); }
      sh.set(X(0), 15, 3); sh.set(X(1), 15, 3); render(img, sh, { 1: box(I, e ? 4 : 3, { hi: 0 }), 2: box(I, 4, { hi: 1 }), 3: box(I, 3, { hi: 0 }) }); }
    return fin(img, OL); } });
  return kinds;
}

// Armoury ledges, part B: oak and iron (strapped plank, steel deck, stone corbel table, lance bridge, shield boards, plank on anvils, sword shelf, ballista bed).
import { Shape, render, block, slab, box, cyl, mk, topLine, fillR, vline, idx, hash, E, Z, HP, bellG } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Sn = E.stone, Lt = HP.leather, Bt = Z.boot, Hy = Z.rag;
// the eye a chain is made fast in, at both ends of a hung deck: an iron strap round the deck, a ring on its top face
const eyes = (img, W, h) => { for (const x of [3, W - 5]) { for (let y = 0; y < h; y++) { img.px(x, y, I[y < 1 ? 4 : 3]); img.px(x + 1, y, I[y < 1 ? 4 : 2]); } img.px(x, 1, I[5]); img.px(x + 1, 1, I[4]); } };
const dim = (img, x, y, d = 1) => { const c = img.get(x, y); if (c >>> 24) for (const R of [Wd, I, Sn, Hl, Bz]) { const i = R.indexOf(c); if (i >= 0) { img.px(x, y, R[Math.max(0, i - d)]); return; } } };

const lugs = (img, W, y1) => { for (const x of [3, W - 5]) { for (let y = 1; y < y1; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); } img.px(x, 1, I[5]); img.px(x + 1, 1, I[4]); } };
export function partB() {
  const kinds = [];
  // 9. a thick oak deck bound in iron straps, slung from the vault on its two chains: the straps run under it, and a bearer beam rides beneath
  kinds.push(mk('strapdeck', 'Strapped oak deck on chains', 14, Wd[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 3, 2, 2, 2, 1], Wd, (x, y) => (y === 3 && x % 16 > 8 && x % 16 < 15 ? -1 : 0));
    for (let y = 1; y < 8; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 9) < 0.13 && x % 16 !== 7 && x % 16 !== 8) dim(img, x, y);
    for (let x = 0; x < W; x++) { img.px(x, 9, Wd[2]); img.px(x, 10, Wd[3]); img.px(x, 11, Wd[2]); img.px(x, 12, Wd[1]); img.px(x, 13, Wd[0]); }                          // the bearer beam under the planks
    T((x0) => { for (const dx of [7, 8]) for (let y = 1; y < 12; y++) img.px(x0 + dx, y, I[dx === 7 ? 2 : 3]); for (const [dx, y] of [[7, 3], [8, 7], [7, 10]]) img.px(x0 + dx, y, I[5]); });   // an iron strap round deck and beam in every tile
    eyes(img, W, 12);
  }, { chain: true }));

  // 10. a deck of riveted steel plate on a girder with lightening holes, slung from the vault by its chain lugs
  kinds.push(mk('platedeck', 'Riveted steel deck on chains', 16, Hl[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], Hl, (x, y) => (y >= 1 && x % 16 === 7 ? -2 : y >= 1 && x % 16 === 8 ? 1 : 0));
    T((x0) => { for (const dx of [2, 5, 10, 13]) { img.px(x0 + dx, 1, Hl[5]); img.px(x0 + dx, 2, Hl[1]); } });
    for (let x = 0; x < W; x++) { img.px(x, 5, Hl[1]); img.px(x, 6, Hl[3]); img.px(x, 7, Hl[2]); img.px(x, 13, Hl[3]); img.px(x, 14, Hl[2]); img.px(x, 15, Hl[0]); for (let y = 8; y < 13; y++) img.px(x, y, Hl[x % 16 === 0 ? 1 : 2]); }
    T((x0) => { for (const dx of [1, 6, 11]) { img.px(x0 + dx, 6, Hl[5]); } for (let y = 8; y < 13; y++) { img.px(x0 + 15, y, Hl[3]); }
      block(img, x0 + 3, 8, 10, 5, Hl, 3, { hi: 1 }); for (const [dx, dy] of [[4, 9], [11, 9], [4, 11], [11, 11]]) img.px(x0 + dx, dy, Hl[5]); });
    for (const x0 of [0, W - 3]) for (let y = 1; y < 15; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(Hl, i === 2 ? 4 : i === 0 ? 2 : 3));
    for (const y of [3, 7, 11, 14]) { img.px(1, y, Hl[5]); img.px(W - 2, y, Hl[5]); }
    eyes(img, W, 4);
  }, { chain: true }));

  // 11. a stone slab slung from the vault by iron chain-plates, a collar of moulding under it and turned drops hanging from the collar
  kinds.push(mk('balusters', 'Stone slab on chains, turned drops', 19, Sn[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4, 4, 3, 3], Sn, (x, y) => (y >= 2 && y < 6 && x % 16 === 7 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 7, Sn[2]); img.px(x, 8, Sn[4]); img.px(x, 9, Sn[1]); }
    T((x0) => { for (const cx of [4, 12]) { const sh = new Shape(W, 19); sh.turn(x0 + cx, [[10, 2], [11, 3.5], [12, 3.5], [13, 2], [15, 2], [16, 3], [17, 2.5], [18, 1.5]], 1);
      render(img, sh, { 1: cyl(Sn, 5, { hi: 1, lo: 0 }) }); img.px(x0 + cx + 1, 14, Sn[6]); img.px(x0 + cx - 1, 12, Sn[3]); } });
    for (const x of [3, W - 5]) for (let y = 0; y < 10; y++) { img.px(x, y, I[y < 1 ? 4 : 3]); img.px(x + 1, y, I[y < 1 ? 4 : 2]); }          // the chain-plates round the slab
    for (const x of [3, W - 5]) { img.px(x, 1, I[5]); img.px(x + 1, 1, I[4]); img.px(x, 6, I[5]); }
  }, { chain: true }));

  // 12. lances laid in a rack as a bridge: three shafts bound with straps, steel heads at the west, ferrules at the east, on braced frames standing on one long sill
  kinds.push(mk('lancebridge', 'Lance-rack bridge on a sill', 24, Wd[0], (img, n, W, T) => {
    for (let r = 0; r < 3; r++) { const y0 = r * 3, end = W - (r === 1 ? 3 : 0);
      for (let x = 0; x < end; x++) { img.px(x, y0, idx(Wd, 4 - (r > 1 ? 1 : 0))); img.px(x, y0 + 1, idx(Wd, 4 - (r > 1 ? 1 : 0) - (hash(x >> 3, r, 3) < 0.15 ? 1 : 0))); img.px(x, y0 + 2, Wd[0]); }
      const hd = [5, 4, 6][r];
      for (let i = 0; i < hd; i++) { if (i === 0) { img.px(0, y0 + 1, St[2]); img.px(0, y0, 0); } else { img.px(i, y0, idx(St, 3)); img.px(i, y0 + 1, idx(St, 2)); } img.px(i, y0 + 2, i ? Wd[0] : 0); }
      img.px(hd, y0, I[4]); img.px(hd, y0 + 1, I[3]);
      img.px(end - 1, y0, I[4]); img.px(end - 1, y0 + 1, I[3]); img.px(end - 2, y0, I[3]); img.px(end - 2, y0 + 1, I[2]); }
    img.px(0, 0, St[3]); img.px(0, 1, St[2]);
    T((x0) => { for (const dx of [8, 13]) for (let y = 1; y < 9; y++) if (y % 3 !== 2) { img.px(x0 + dx, y, Z.ragB[y % 3 === 0 ? 3 : 2]); img.px(x0 + dx + 1, y, Z.ragB[1]); } });
    for (let x = 0; x < W; x++) { img.px(x, 21, Wd[3]); img.px(x, 22, Wd[2]); img.px(x, 23, Wd[0]); }                                              // the sill the frames stand on
    T((x0, role) => { if (role === 'm') return; const sh = new Shape(W, 24);
      sh.rect(x0 + 2, 9, 3, 12, 1); sh.rect(x0 + 11, 9, 3, 12, 1); sh.line(x0 + 4, 10, x0 + 12, 20, 2, 2); sh.line(x0 + 12, 10, x0 + 4, 20, 1, 2);
      render(img, sh, { 1: box(Wd, 4, { hi: 1 }), 2: box(Wd, 3, { hi: 1 }) });
      for (const dx of [3, 12]) { img.px(x0 + dx, 12, I[4]); img.px(x0 + dx, 19, I[4]); } });                                                      // braced frames: two posts and a cross-brace, nailed down to the sill
    for (let x = 0; x < W; x += 16) { img.px(x + 7, 21, I[4]); img.px(x + 8, 21, I[3]); }
  }));

  // 13. shields racked on edge: seen side-on each is a thin dished plate, the boss a bump on its face, ranked four to a tile under an oak plank on an oak sill
  kinds.push(mk('shieldrow', 'Rack of shields on edge', 21, E.deep[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 7 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 5, Wd[1]); img.px(x, 17, Wd[4]); img.px(x, 18, Wd[3]); img.px(x, 19, Wd[2]); img.px(x, 20, Wd[0]); }
    const cols = [[Hl, 3], [Wd, 3], [Hl, 2], [Cp, 1], [St, 2]];
    for (let j = 0; j * 4 + 3 < W - 2; j++) { const [R, b] = cols[j % 5], bx = 2 + j * 4;
      for (let y = 6; y < 17; y++) { const v = (y - 11) / 5.5, off = Math.round(2 * (1 - v * v)); img.px(bx + off, y, idx(R, b - 1)); img.px(bx + off + 1, y, idx(R, b + 1 + (y < 8 ? 1 : 0))); }
      for (const [dx, dy] of [[0, 10], [0, 11], [1, 10], [1, 11]]) img.px(bx + 2 + dx, dy, idx(I, dx ? 5 : 4));
      img.px(bx + 1, 6, idx(R, b + 2)); img.px(bx + 1, 16, idx(R, b - 1)); }
    for (const x0 of [0, W - 2]) for (let y = 0; y < 21; y++) { img.px(x0, y, y < 5 ? img.get(x0, y) : Wd[y > 16 ? 3 : 2]); img.px(x0 + 1, y, y < 5 ? img.get(x0 + 1, y) : Wd[y > 16 ? 4 : 3]); }     // an end post at each end of the rack
  }));

  // 14. an oak plank laid over anvils: the horn to the west, the face under the plank, the heel to the east; all standing on a sill
  kinds.push(mk('anvilplank', 'Plank over anvils', 26, E.deep[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 7 ? -2 : y === 1 && (x % 16 === 3 || x % 16 === 12) ? -3 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 3) < 0.13 && x % 16 !== 7) dim(img, x, y);
    for (let x = 0; x < W; x++) { img.px(x, 5, Wd[1]); img.px(x, 6, Wd[2]); img.px(x, 7, Wd[0]); img.px(x, 21, Wd[3]); img.px(x, 22, Wd[3]); img.px(x, 23, Wd[2]); img.px(x, 24, Wd[1]); img.px(x, 25, Wd[0]); }   // the sill under the anvils
    T((x0, role) => { if (role === 'm') return; const flip = role === 'e', X = (x) => (flip ? 15 - x : x), sh = new Shape(16, 26);
      sh.poly([[0, 8], [7, 7], [15, 7], [15, 10], [12, 10], [11, 12], [11, 15], [14, 17], [14, 20], [3, 20], [3, 17], [6, 15], [6, 12], [7, 10]].map(([x, y]) => [X(x) + (flip ? 1 : 0), y]), 1);
      const t = new (img.constructor)(16, 26); render(t, sh, { 1: { R: I, b: 3, mode: 'box', hi: 2, rt: 1 } });
      for (let y = 0; y < 26; y++) for (let x = 0; x < 16; x++) if (t.a(x, y)) img.px(x0 + x, y, t.get(x, y));
      for (let x = 7; x < 15; x++) img.px(x0 + X(x) + (flip ? 1 : 0), 7, I[5]);                                    // the polished face
      img.px(x0 + X(13) + (flip ? 1 : 0), 8, I[1]); img.px(x0 + X(12) + (flip ? 1 : 0), 8, I[1]);                    // the hardy hole
      for (let x = 4; x < 12; x++) img.px(x0 + X(x) + (flip ? 1 : 0), 19, I[2]); });
    lugs(img, W, 8);
  }, { chain: true }));

  // 15. a shelf of oak with a peg rail under it; swords and daggers hung sheathed on the pegs (grip up, chape down)
  kinds.push(mk('armshelf', 'Shelf of sheathed blades', 28, E.deep[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2, 1], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 7 ? -2 : y === 2 && x % 16 === 12 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 6, Wd[3]); img.px(x, 7, Wd[2]); img.px(x, 8, Wd[0]); }
    T((x0) => { for (const dx of [4, 11]) { img.px(x0 + dx, 7, I[4]); img.px(x0 + dx, 8, I[2]); } });
    T((x0) => {
      const x = x0 + 4;                                                                                                  // a sword in its scabbard
      img.px(x, 9, I[4]); for (let y = 10; y < 13; y++) { img.px(x, y, Lt[3]); img.px(x + 1, y, Lt[4]); img.px(x - 1, y, Lt[2]); }
      for (let i = -3; i <= 3; i++) img.px(x + i, 13, idx(I, i < 0 ? 3 : 5)); img.px(x - 4, 13, I[2]); img.px(x + 4, 13, I[4]);
      for (let y = 14; y < 25; y++) { img.px(x - 1, y, Bt[1]); img.px(x, y, Bt[2]); img.px(x + 1, y, Bt[3]); img.px(x + 2, y, y < 22 ? Bt[1] : 0); }
      for (let y = 9; y < 15; y++) { img.px(x - 3, y, Lt[2]); img.px(x - 2, y, Lt[3]); } img.px(x - 2, 14, I[5]); for (let i = -2; i <= 2; i++) img.px(x + i, 15, I[i > 0 ? 5 : 4]);   // the hanger strap and its buckle, and the scabbard's iron throat for (let y = 14; y < 16; y++) { img.px(x - 1, y, I[3]); img.px(x, y, I[4]); img.px(x + 1, y, I[5]); }
      for (let y = 23; y < 26; y++) { img.px(x - 1, y, I[2]); img.px(x, y, I[3]); img.px(x + 1, y, I[4]); }
      const h = x0 + 11;                                                                                                 // a dagger in its sheath
      img.px(h, 9, I[4]); for (let y = 10; y < 12; y++) { img.px(h, y, Lt[3]); img.px(h + 1, y, Lt[4]); } for (let i = -2; i <= 3; i++) img.px(h + i, 12, idx(I, i < 0 ? 3 : 5));
      for (let y = 13; y < 21; y++) { img.px(h, y, Bt[2]); img.px(h + 1, y, Bt[3]); } for (let y = 19; y < 22; y++) { img.px(h, y, I[3]); img.px(h + 1, y, I[4]); } });
  }));

  // 16. the stock of a ballista slung from the vault on its chains: the slide with its bolt groove, the toothed rack under it, the windlass at the rear, the torsion frame, bow-arm and string at the front
  kinds.push(mk('ballista', 'Ballista stock with windlass and bow', 26, Wd[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 3, 2, 1], Wd, (x, y) => (y === 3 && x % 16 > 2 && x % 16 < 13 ? -1 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 2, Wd[1]); }                                                               // the groove the bolt runs in
    for (let x = 0; x < W; x++) { img.px(x, 7, I[3]); img.px(x, 8, I[4]); if (x % 4 < 2) { img.px(x, 9, I[3]); img.px(x, 10, I[1]); } else img.px(x, 9, I[1]); }   // the ratchet rack, teeth down
    eyes(img, W, 7);
    T((x0, role) => {
      if (role === 'w' || role === 's') {                                                                              // the windlass at the rear: a rope-wound drum on an axle, its crank
        const sh = new Shape(W, 26), cx = x0 + 8, cy = 18; sh.ell(cx, cy, 5.5, 5.5, 1); sh.ell(cx, cy, 1.8, 1.8, 2); sh.line(cx, cy, cx + 6, cy + 5, 3, 1);
        render(img, sh, { 1: { R: Z.rag, b: 3, mode: 'ball' }, 2: { R: I, b: 4, mode: 'ball' }, 3: box(Wd, 3) });
        for (let a = 0; a < 6.3; a += 0.6) img.px(Math.round(cx + Math.cos(a) * 4), Math.round(cy + Math.sin(a) * 4), Z.rag[a > 4 || a < 1 ? 4 : 2]);
        for (let y = 11; y < 14; y++) { img.px(cx - 4, y, I[3]); img.px(cx + 4, y, I[3]); } img.px(cx + 6, cy + 5, I[5]); }
      if (role === 'e' || role === 's') { if (role === 's') return;                                                  // the front: a torsion frame, the bow-arm swung back, the string drawn to the nut
        const sh = new Shape(W, 26); sh.rect(x0 + 9, 11, 5, 13, 1); sh.ell(x0 + 11.5, 17, 3.6, 3.6, 2); sh.curve([[x0 + 10, 18], [x0 + 6, 21], [x0 + 2, 23]], 3, 2);
        render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: { R: I, b: 4, mode: 'ball' }, 3: cyl(Wd, 4) });
        for (const y of [13, 21]) for (let x = 9; x < 14; x++) img.px(x0 + x, y, I[3]); img.px(x0 + 11, 17, I[1]); img.px(x0 + 12, 17, I[1]);
        for (let i = 0; i <= 8; i++) { const x = x0 + 2 + Math.round(i * 0.3), y = 23 - Math.round(i * 1.9); img.px(x, y, Z.rag[i % 2 ? 4 : 3]); }
        img.px(x0 + 2, 11, I[4]); img.px(x0 + 3, 11, I[3]); } });
  }, { chain: true }));
  return kinds;
}

// Gallowswood bgobj, part A: the great trees (side-on, bark plates, rim of moon on the right, roots into the ground).
import { Wx, mk, Shape, rng, vn, at, Lf, Bk, Wd, Ea, St, Gr, Cd, Gd, Ir, Wt, PALS, BARK, BARK2, LEAF, BIRCH, CUTW, moss, foot, tufts, waterBand, lantern, clump, trunk, roots, limb, oak, snag, fir, birch, willow, reeds } from './_bgobj_kit.mjs';
const edgeR = (S, cx, y) => { let x = Math.round(cx); while (S.get(x + 1, y)) x++; return x; };
const edgeL = (S, cx, y) => { let x = Math.round(cx); while (S.get(x - 1, y)) x--; return x; };
const tree = (W, H, sd, fn, pals = PALS) => mk(W, H, (T) => { const S = new Shape(W, H, false), R = rng(sd * 97 + 3); const post = fn(S, R, T, W, H); S.paint(T, pals, { rim: 2, seed: sd }); if (post) post(T, S, R); });

// 1: the great oak with its hollow and root plate: a trunk 56 wide, crown to 300
export const greatOak = () => tree(420, 360, 1, (S, R, T, W, H) => { const cx = 210, yb = H - 6; oak(S, R, cx, yb, 244, 48, { limbs: 5, leaf: 26, bole: 0.42, flare: 0.55, bend: 0.1, spread: 1.0, skew: 0.1, reach: 0.78 });
  for (const [y, s] of [[110, 1], [64, 0.8]]) { const x = edgeR(S, cx, yb - y); S.ell(x + 2, yb - y, 10 * s, 3.6 * s, 4); S.ell(x + 3, yb - y - 4, 7 * s, 3 * s, 4); }
  return (T, S) => { moss(T, S, 0.52, [2], 5); const hx = cx + 4; for (let y = -28; y <= 26; y++) for (let x = -15; x <= 15; x++) { const d = Math.hypot(x / 13, (y + 0) / 26); if (d <= 1) T.px(hx + x, yb - 38 + y, x < -3 && y > -16 ? Lf[0] : at(Bk, 0 + (d > 0.8 ? 0 : 0))); else if (d < 1.2 && x > 4 && y < 6) T.px(hx + x, yb - 38 + y, Bk[4]); else if (d < 1.2) T.px(hx + x, yb - 38 + y, Bk[1]); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 12; j++) T.px(hx - 8 + i * 8, yb - 12 + j - 20 + 18, Bk[1]); foot(T, 100, 320, yb + 6, { h: 7 }); tufts(T, 110, 310, yb + 6, 10); }; });
// 2: the dead oak: silvered limbs thrown up like antlers, a knot-hole, a broken stub
export const deadOak = () => tree(380, 330, 2, (S, R, T, W, H) => { const cx = 190, yb = H - 6; oak(S, R, cx, yb, 280, 48, { limbs: 5, dead: true, bole: 0.34, flare: 0.5, bend: 0.2, spread: 1.15, reach: 0.9, skew: -0.1, depth: 2 });
  S.poly([[cx + 30, yb - 120], [cx + 52, yb - 138], [cx + 44, yb - 124], [cx + 62, yb - 120], [cx + 40, yb - 104]], 2); return (T, S) => { moss(T, S, 0.62, [2], 8); for (let y = -9; y <= 9; y++) for (let x = -6; x <= 6; x++) if (Math.hypot(x / 6, y / 9) <= 1) T.px(cx + 6 + x, yb - 78 + y, x < 1 ? Lf[0] : Bk[0]); foot(T, 100, 290, yb + 6, { h: 6 }); tufts(T, 110, 280, yb + 6, 6); }; }, [null, LEAF, BARK2, BIRCH, CUTW, PALS[5], PALS[6]]);
// 3: twin birch growing from one root, leaning apart, pale and slim
export const twinBirch = () => tree(220, 270, 3, (S, R, T, W, H) => { const yb = H - 5; birch(S, R, 92, yb, 250, 26, { lean: -0.12, leaf: 12, limbs: 6 }); birch(S, R, 122, yb, 228, 24, { lean: 0.1, leaf: 11, limbs: 5 }); S.ell(106, yb - 3, 26, 6, 6); roots(S, R, 106, yb, 20, 2, 3);
  return (T) => { foot(T, 60, 160, yb + 5, { h: 6 }); tufts(T, 70, 150, yb + 5, 7); }; });
// 4: the split elm: a bole that forks in a deep cleft, one stem broken off, the other crowned
export const splitElm = () => tree(300, 360, 4, (S, R, T, W, H) => { const cx = 130, yb = H - 6; const [tx, ty] = trunk(S, cx, yb, 120, 50, { flare: 0.55, lean: 0.01, bend: 0.1, top: 0.85 }); roots(S, R, cx, yb, 50, 4);
  limb(S, R, tx - 12, ty + 4, 0.3, 108, 32, { depth: 2, leaf: 24, wob: 0.25, sl: 12, taper: 0.55, side: 0.45 }); clump(S, R, tx + 22, ty - 88, 44, 30, 1);
  limb(S, R, tx - 22, ty + 6, -0.28, 80, 30, { depth: 0, wob: 0.15, sl: 12, taper: 0.8 }); S.poly([[tx - 52, ty - 72], [tx - 47, ty - 96], [tx - 42, ty - 80], [tx - 34, ty - 104], [tx - 26, ty - 76], [tx - 30, ty - 68]], 4); S.rect(tx - 20, ty - 4, tx - 16, ty + 16, 0);
  return (T, S) => { moss(T, S, 0.56, [2], 9); for (let y = 0; y < 38; y++) { const w = Math.max(1, 6 - Math.floor(y / 6)); for (let x = -w; x <= w; x++) T.px(tx - 8 + x, ty + 2 + y, Lf[0]); } foot(T, 54, 200, yb + 6, { h: 6 }); tufts(T, 60, 190, yb + 6, 7); }; }, [null, LEAF, BARK, BIRCH, { s: Wx[0], b: Wx[1], m: Wx[1], h: Wx[2], tex: 'plain' }, PALS[5], PALS[6]]);
// 5: the fallen giant: a trunk 52 thick on its side, its root plate stood on end 140 tall with the roots clawing out
export const fallenGiant = () => tree(420, 190, 5, (S, R, T, W, H) => { const yb = H - 6, x0 = 10, x1 = 210, th = 54;
  S.poly([[x0, yb], [x0 + 2, yb - th * 0.9], [x0 + 40, yb - th - 1], [x1, yb - th + 2], [x1 + 6, yb]], 2); S.ell(x0 + 3, yb - th * 0.5, 11, th * 0.5, 4); S.ell(x0 + 3, yb - th * 0.5, 5, th * 0.26, 4);
  for (const x of [70, 120, 176]) S.seg(x, yb - th + 3, x + (R() - 0.5) * 14, yb - th - 14 - R() * 12, 9, 6, 2); S.seg(150, yb - th, 172, yb - th - 24, 12, 4, 2);
  const cx = x1 + 12, cy = yb - 72; S.ell(cx, cy, 20, 72, 6); S.poly([[x1 - 6, yb], [x1 - 2, yb - 60], [x1 + 8, yb - 100], [x1 + 14, yb - 60], [x1 + 12, yb]], 2);
  for (let i = 0; i < 16; i++) { const th2 = -1.45 + (i / 15) * 2.9 + (R() - 0.5) * 0.15; let x = cx + Math.cos(th2) * 18, y = cy + Math.sin(th2) * 68, ang = th2 * 0.85, w = 12 + R() * 4; const L = 12 + R() * 14;
    for (let s2 = 0; s2 < 4; s2++) { ang += 0.28 + (R() - 0.5) * 0.7; const nx = x + Math.cos(ang) * L, ny = Math.min(yb - 2, y + Math.sin(ang) * L); S.seg(x, y, nx, ny, w, Math.max(2, w * 0.62), 2); x = nx; y = ny; w = Math.max(2, w * 0.68); } }
  for (let i = 0; i < 6; i++) { const a2 = (R() - 0.5) * 2.4; S.seg(cx - 4, cy + a2 * 28, cx - 20, cy + a2 * 40 + 8, 8, 3, 2); }
  return (T, S) => { moss(T, S, 0.5, [2], 3); for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.m[y * S.w + x] === 6 && vn(x, y, 4, 8) > 0.62) T.px(x, y, Ea[x % 3 ? 1 : 3]); foot(T, 0, 330, yb + 6, { h: 6 }); tufts(T, 10, 300, yb + 6, 9); }; });
// 6: the old willow dipping into water: a leaning bole, a crown mound, a curtain of fronds to a pool
export const oldWillow = () => tree(320, 270, 6, (S, R, T, W, H) => { const cx = 150, yb = H - 8; willow(S, R, cx, yb, 250, 42, { lean: 0.1, wide: 0.5, seed: 4, len: 190 });
  return (T, S) => { waterBand(T, 20, 300, yb - 10, yb + 4, { seed: 5 }); for (let x = 20; x < 300; x++) { const e = Math.min(x - 20, 300 - x); if (e < 4) for (let y = yb - 10; y < yb + 4; y++) T.px(x, y, Ea[2]); } const Rr = rng(4); const S2 = new Shape(W, H, false); reeds(S2, Rr, 14, 44, yb - 4, 24, 50, { heads: true }); reeds(S2, Rr, 262, 304, yb - 4, 24, 50, { heads: true }); S2.paint(T, PALS, { rim: 2, seed: 2 }); tufts(T, 8, 30, yb + 4, 3); }; });
// 7: the lightning-struck snag: a blasted bole, a pale spiral scar from crown to root, splinters at its foot
export const lightningSnag = () => tree(240, 340, 7, (S, R, T, W, H) => { const cx = 110, yb = H - 6; const [tx, ty] = snag(S, R, cx, yb, 320, 52, { limbs: 2, lean: 0.02 });
  for (let i = 0; i < 4; i++) { const x = cx - 34 + i * 20, L = 44 + R() * 34; S.poly([[x, yb], [x + 5 + R() * 4, yb - L], [x + 12, yb]], 4); } 
  return (T, S) => { for (let y = ty + 6; y < yb - 8; y++) { const x = Math.round(cx + 3 + 9 * Math.sin(y / 23) + 5 * Math.sin(y / 9 + 1)), wd = 5 + Math.round(2 * Math.sin(y / 7)); for (let i = 0; i < wd; i++) if (S.get(x + i, y)) T.px(x + i, y, i === 0 ? Wd[4] : i === wd - 1 ? Wx[1] : y % 9 < 3 ? Wx[1] : Wx[0]); }
    for (let y = ty; y < yb - 30; y++) for (let x = cx - 34; x < cx - 14; x++) if (S.get(x, y) && vn(x, y, 8, 2) > 0.6) T.px(x, y, Bk[0]); foot(T, 40, 180, yb + 6, { h: 6 }); tufts(T, 50, 170, yb + 6, 5); }; }, [null, LEAF, BARK2, BIRCH, { s: Wx[0], b: Wx[0], m: Wx[1], h: Wx[1], tex: 'plain' }, PALS[5], PALS[6]]);
// 8: a fir with a lantern hung from a bracket at 96: bare bole to 100, then tier on tier
export const firLantern = () => tree(220, 320, 8, (S, R, T, W, H) => { const cx = 100, yb = H - 6; S.seg(cx, yb, cx + 1, yb - 106, 22, 12, 2); roots(S, R, cx, yb, 22, 4); fir(S, R, cx, yb - 96, 214, 132, { tiers: 14 });
  const bx = edgeR(S, cx, yb - 100); S.seg(bx - 2, yb - 112, bx + 20, yb - 118, 5, 4, 2); S.seg(bx + 20, yb - 118, bx + 22, yb - 106, 2, 2, 2); S.rect(bx + 14, yb - 116, bx + 22, yb - 111, 2);
  return (T, S) => { moss(T, S, 0.6, [2], 4); lantern(T, bx + 21, yb - 98); foot(T, 50, 160, yb + 6, { h: 6 }); tufts(T, 56, 150, yb + 6, 6); }; });
export const A = [
  { k: 'great_oak_hollow', title: 'Great oak with a hollow and a root plate', paint: greatOak },
  { k: 'dead_oak_antlers', title: 'Dead oak with antler limbs', paint: deadOak },
  { k: 'twin_birch', title: 'Twin birch from one root', paint: twinBirch },
  { k: 'split_elm', title: 'Split elm with a broken stem', paint: splitElm },
  { k: 'fallen_giant', title: 'The fallen giant and its root plate', paint: fallenGiant },
  { k: 'old_willow_pool', title: 'Old willow dipping into a pool', paint: oldWillow },
  { k: 'lightning_snag', title: 'Lightning-struck snag with a pale scar', paint: lightningSnag },
  { k: 'fir_lantern', title: 'Fir with a lantern hung at 96', paint: firLantern },
];

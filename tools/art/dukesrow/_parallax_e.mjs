// Dukes' Row parallax, part E: six silhouettes (the belvedere, Castle Velscour, the lime rows, the dovecote, the fountain jets, the chimneys). See _parallax_a.mjs.
import * as P from './_parallax_kit.mjs';
const { K, W, silTx, smoke, hash, pn, Gd, GG, Mi, Cd, Dp } = P;

// a roof line in a silhouette: parapet blocks of 64..128 with balustrades (open between the balusters), stacks with pots, an attic pane or two (value 7)
function roofs(S, H, base, v, sd, o = {}) { let x = 0; const panes = []; while (x < W) { const w = 64 * (1 + Math.floor(hash(x, 1, sd) * 2)), top = base - Math.floor(hash(x, 2, sd) * (o.var ?? 20)); S.rect(x, top, Math.min(W, x + w), H, v);
    if (hash(x, 3, sd) > 0.45) { S.rect(x, top - 4, Math.min(W, x + w), top, v); for (let bx = x + 6; bx < Math.min(W, x + w) - 4; bx += 6) { S.rect(bx, top - 18, bx + 3, top - 4, v); } S.rect(x, top - 21, Math.min(W, x + w), top - 17, v); for (let dx = x; dx < Math.min(W, x + w); dx += 32) S.rect(dx, top - 22, dx + 6, top - 4, v); }
    else S.rect(x, top - 10, Math.min(W, x + w), top, v);
    for (let k = 0; k < (o.stacks ?? 1); k++) { if (hash(x, 4 + k, sd) < 0.35) continue; const cx = x + 12 + Math.floor(hash(x, 6 + k, sd) * (w - 24)), sh = 22 + Math.floor(hash(x, 8 + k, sd) * 18), sw = 16 + (k & 1) * 6; S.rect(cx - sw / 2, top - 10 - sh, cx + sw / 2, top, v); S.rect(cx - sw / 2 - 2, top - 14 - sh, cx + sw / 2 + 2, top - 10 - sh, v); for (let p = 0; p < 3; p++) { const px = Math.round(cx - sw / 2 + (p + 0.5) * sw / 3); S.rect(px - 2, top - 21 - sh - (p & 1) * 2, px + 2, top - 14 - sh, v); } if (o.smoke) o.smoke.push([cx, top - 22 - sh, sd + x]); }
    for (let i = 0; i < w / 64; i++) if (hash(x + i, 9, sd) > 0.7) panes.push([x + 24 + i * 64, top + 12]); x += w; }
  return panes; }

// 17 (silhouette): THE BELVEDERE on its mound (drb_belvedere's own numbers) at 0.8, among clipped cones and a hedge foot; the sky between its columns
const belvedere = silTx(224, (S, T, H) => { const g = H - 16;
  for (let i = 0; i < 8; i++) { const cx = 32 + i * 64; if (cx > 150 && cx < 360) continue; K.shapes.cone(S, cx, g + 1, 26, 90 - (i % 3) * 16, 4); }
  P.belvedereSil(S, 256, g, 0.8, 2, 10); S.rect(0, g, W, H, 5); S.rect(0, g - 10, W, g, 5); });

// 18 (silhouette): CASTLE VELSCOUR (the only one in the Row), far and pale over two ranks of the Row's roofs, the Approach's own geometry; a few dim slits
const velscour = silTx(256, (S, T, H) => { const yb = H - 54; P.castleSil(S, 300, yb, 0.9, { v: 11, vb: 1 }); roofs(S, H, H - 46, 2, 181, { var: 14 }); const p2 = roofs(S, H, H - 22, 3, 182, { var: 8 });
  return (TT) => { P.castleLights(TT, 300, yb, 0.9); for (const [x, y] of p2) { TT.px(x, y, GG[0]); TT.px(x + 1, y, GG[0]); TT.px(x, y + 1, Dp[3]); TT.px(x + 1, y + 1, Dp[3]); } }; });

// 19 (silhouette): THE LIME ROWS going away: three ranks of pleached limes, the far one small and high (stems on 32), the middle on 64, the near on 128 with its
// trained limbs, each box flat-topped and square-cut, each rank standing on its own ground line; a hedge foot
const limeRows = silTx(224, (S, T, H) => { const g = H - 14;
  const rank = (gy, stilt, ch, pitch, off, sw, v) => { for (let x = off; x < W; x += pitch) S.rect(x - sw / 2, gy - stilt, x + sw / 2, gy, v === 4 ? 4 : v); for (let x = 0; x < W; x++) { const lip = Math.round(pn(x, 16, gy) * 1.5); S.rect(x, gy - stilt - ch, x + 1, gy - stilt - lip, v); } };
  rank(g - 40, 50, 26, 32, 16, 3, 4); S.rect(0, g - 40, W, g - 20, 4); rank(g - 20, 86, 34, 64, 32, 5, 12); S.rect(0, g - 20, W, g, 12); rank(g, 130, 50, 128, 64, 8, 5);
  for (let x = 0; x < W; x++) S.set(x, g - 130 + 1, 5); S.rect(0, g, W, H, 5); });

// 20 (silhouette): THE DOVECOTE (drb_dovecote's own stages) at 0.8 behind a garden wall with capped piers on 128 and its gilt dove vane against the sky; a pleached
// lime screen and clipped cones behind the wall elsewhere
const dovecote = silTx(256, (S, T, H) => { const wt = H - 60;
  // pleached lime screens behind the wall at an uneven pitch: each box clipped with softened corners on three or four trunks
  for (const [x0, x1, nt] of [[34, 112, 3], [164, 246, 4], [404, 474, 3]]) { const top = wt - 66, bot = wt - 32, rr = 4;
    for (let x = x0; x < x1; x++) { const t = top + Math.round(pn(x, 8, 3) * 2.5), bl = Math.round(pn(x, 8, 7) * 3), cut = x - x0 < rr ? rr - (x - x0) : x1 - 1 - x < rr ? rr - (x1 - 1 - x) : 0, k = cut ? Math.round(rr - Math.sqrt(rr * rr - cut * cut)) : 0; S.rect(x, t + k, x + 1, bot - k - bl, 4); }
    for (let i = 0; i < nt; i++) { const tx = Math.round(x0 + (x1 - x0) * (i + 0.5) / nt); S.rect(tx - 1, bot - 2, tx + 2, wt, 4); S.rect(tx - 2, wt - 3, tx + 3, wt, 4); } }
  for (const cx of [140, 380, 498]) K.shapes.cone(S, cx, wt + 1, 24, 90, 4);
  P.dovecoteSil(S, 320, H - 6, 0.8, 1, 10);
  S.rect(0, wt, W, H, 2); S.rect(0, wt - 4, W, wt, 2); for (let px = 0; px < W; px += 128) { S.rect(px - 10, wt - 14, px + 10, H, 2); S.rect(px - 12, wt - 18, px + 12, wt - 14, 2); S.ell(px, wt - 24, 5, 5, 2); } });

// 21 (silhouette): THE FOUNTAIN JETS of the long canal: jets on 64, tall and short in turn, each a column of water that opens at its top into a crown falling
// back both ways in two unbroken tapering threads that break into drops only at the foot; the canal's balustrade (dies 64, urns 128) at the foot; a far hedge with cones
const jets = silTx(224, (S, T, H) => { const cb = H - 40;
  S.rect(0, cb - 30, W, cb, 4); for (let i = 0; i < 8; i++) K.shapes.cone(S, i * 64, cb - 29, 22, 60 + (i % 3) * 12, 4);
  for (let i = 0; i < 8; i++) { const cx = 32 + i * 64, hgt = i & 1 ? 84 : 128, top = cb - hgt; for (let y = top; y < cb; y++) { const w = y < top + 10 ? 1 : y < cb - 30 ? 2 : 3; S.rect(cx - Math.floor(w / 2), y, cx + Math.ceil(w / 2), y + 1, 8); }
    // the crown falls back each way in two unbroken threads, 2 px near the top and tapering to 1, breaking into short drops only at the foot
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const span = (i & 1 ? 7 : 10) + k * 5 + (s > 0 ? 1 : 0), drop = cb - top - 4, pt = (t) => [cx + s * span * Math.sqrt(t) * (1 + t * 0.2), top + 1 - (1 - t) * t * 10 + t * t * drop];
      for (let t = 0; t < 1; t += 0.02) { if (t > 0.86 && Math.floor(t * 50 + k) % 3 === 0) continue; const [x0, y0] = pt(t), [x1, y1] = pt(t + 0.02); S.seg(x0, y0, x1, y1, t < 0.45 - k * 0.15 ? 2 : 1, t < 0.12 ? 8 : 13); } } }
  S.rect(0, cb, W, H, 2); S.rect(0, cb - 4, W, cb, 2); for (let x = 0; x < W; x += 8) { if (x % 64 === 0) { S.rect(x - 6, cb - 28, x + 7, cb, 2); continue; } S.rect(x - 1, cb - 22, x + 2, cb - 4, 2); S.ell(x + 0.5, cb - 13, 2.4, 4, 2); } S.rect(0, cb - 28, W, cb - 23, 2);
  for (let x = 64; x < W + 64; x += 128) { S.ell(x, cb - 38, 6, 8, 2); S.rect(x - 3, cb - 31, x + 3, cb - 28, 2); S.rect(x - 1, cb - 48, x + 2, cb - 45, 2); } });

// 22 (silhouette): THE CHIMNEYS of the Row: a far roof line (pale) and a near one, parapets and balustrades, stacks with their pots, smoke off a few leaning
// LEFT with the district's one wind, widening into puffs; a lit attic pane here and there
const chimneys = silTx(224, (S, T, H) => { const sm = []; const p1 = roofs(S, H, 120, 1, 191, { stacks: 2, var: 24 }); roofs(S, H, 170, 2, 192, { stacks: 2, var: 18, smoke: sm }); S.rect(0, H - 14, W, H, 3);
  return (TT) => { for (const [x, y] of p1) { TT.px(x, y, GG[0]); TT.px(x + 1, y, GG[0]); TT.px(x, y + 1, Dp[3]); TT.px(x + 1, y + 1, Dp[3]); } sm.slice(0, 3).forEach(([x, y, sd]) => smoke(TT, x, y, 72, { seed: sd })); }; });

export const ITEMS = [
  { k: 'par_sil_belvedere', title: 'Silhouette: the domed belvedere on its mound, sky between its columns, among clipped cones', paint: belvedere },
  { k: 'par_sil_velscour', title: 'Silhouette: Castle Velscour far and pale over two ranks of the Row\'s roofs', paint: velscour },
  { k: 'par_sil_lime_rows', title: 'Silhouette: three ranks of pleached limes on their stilts going away', paint: limeRows },
  { k: 'par_sil_dovecote_vane', title: 'Silhouette: the dovecote and its gilt dove vane over a garden wall with capped piers', paint: dovecote },
  { k: 'par_sil_fountain_jets', title: 'Silhouette: the canal fountain jets rising and falling back in broken threads, a balustrade with urns at the foot', paint: jets },
  { k: 'par_sil_chimneys', title: "Silhouette: the Row's roof line, parapets and chimney stacks with smoke leaning left, a lit attic pane or two", paint: chimneys },
];

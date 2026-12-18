// Ossuary Catacombs parallax, part D (roster in _parallax_a.mjs): the eight SILHOUETTES (alpha above an opaque foot; three depth values, the far one nearest the
// dust-lit dark; a cold rim on tops and right edges; hollows (sockets, niches, doorways) a step darker than the mass; laid over a farther strip).
import * as P from './_parallax_kit.mjs';
const { K, W, Sil, silStrip, airShaft, silSkulls, at, hash, hx, pn, bayer, TU, BN, Dp, Mi, Ir, Fl, Bz, Mb, St, Dt, Lp, Hl } = P;
// pick-cut JITTER: shift a rank's mask sideways in 3-row lifts and up or down in 4-column bites, so every straight edge it has comes out quarried, not ruled
const jit = (M, a, sd) => { const o = M.m.slice(); for (let y = 0; y < M.h; y++) { const jx = Math.round((hash(Math.floor((y + 1) / 3), 1, sd) - 0.5) * 2 * a); for (let x = 0; x < W; x++) { const jy = Math.round((hash(Math.floor(x / 4), 2, sd) - 0.5) * 2 * Math.min(a, 1)), yy = Math.min(M.h - 1, Math.max(0, y - jy)); M.m[y * W + x] = o[yy * W + (((x - jx) % W) + W) % W]; } } };
// paint a rank into its own mask (pick-cut by `a` if given), then lay it over S (a nearer rank covers a farther one)
const rank = (S, fn, a = 0, sd = 1) => { const T = new Sil(S.h); fn(T); if (a) jit(T, a, sd); for (let i = 0; i < T.m.length; i++) if (T.m[i]) S.m[i] = T.m[i]; };
const ragged = (S, y0, amp, v, sd) => { for (let x = 0; x < W; x++) { const b = Math.round(y0 + amp * pn(x, 0, 32, 1, sd) + 3 * pn(x, 0, 8, 1, sd + 1)); for (let y = 0; y < b; y++) S.set(x, y, v); } };
// rubble MOUNDS (never hills): heaps of fallen blocks along the floor, each a lumpy cone of block-sized steps, [cx, half-width, height]
const mounds = (S, list, v, sd) => { for (const [cx, hw, h] of list) { for (let x = Math.floor(cx - hw); x <= cx + hw; x++) { const u = Math.abs(x + 0.5 - cx) / hw, blk = Math.floor((x - cx + 512) / 6), top = S.h - Math.round((h * (1 - u) + 4 * (hash(blk, 1, sd) - 0.5) * (1 - u * 0.5)) / 3) * 3; for (let y = top; y < S.h; y++) S.set(x, y, v); }
  // a few squared blocks lying on the heap, tilted a step, their joints hollow
  for (let k = 0; k < Math.max(1, Math.round(hw / 14)); k++) { const bx = Math.round(cx - hw * 0.6 + hash(k, 2, sd) * hw * 1.2), bw = 8 + Math.floor(hash(k, 3, sd) * 6), u = Math.abs(bx + bw / 2 - cx) / hw, by = Math.round(S.h - h * (1 - u)) - 5; if (by > S.h - 6) continue;
    for (let i = 0; i < bw; i++) { const dy = Math.round(i * (hash(k, 4, sd) - 0.5) * 0.4); for (let j = 0; j < 6; j++) S.set(bx + i, by + j + dy, v); S.set(bx + i, by + 6 + dy, 4); } } } };
const wick = (S, x, y) => S.lights.push((T) => { T.px(x, y, Fl[1]); T.px(x, y - 1, Fl[0]); });
// a rock SPUR left standing (never a trapezoid): each flank its own wandering profile, bulging where the bed is hard and waisted where it is soft, cut back in
// 3 px lifts, leaning a little; w0 across at its head, w1 at its foot
const spur = (R, cx, y0, y1, w0, w1, v, sd) => { for (let y = Math.floor(y0); y < y1; y++) { const q = (y - y0) / (y1 - y0), hw = (w0 + (w1 - w0) * q * q) / 2, s = Math.floor(y / 3), lean = 5 * (pn(0, y, 1, 70, sd + 9) - 0.5);
  const l = hw * (0.8 + 0.4 * pn(0, y, 1, 22, sd)) + (hash(s, 1, sd) - 0.5) * 3, r = hw * (0.8 + 0.4 * pn(0, y, 1, 26, sd + 5)) + (hash(s, 2, sd) - 0.5) * 3; R.rect(cx + lean - l, y, cx + lean + r, y + 1, v); } };
// a CLIFF face between two wandering flanks (xl0, xr0 at the top), splaying out into its talus over the last `toe` rows
const cliff = (R, xl0, xr0, y0, y1, v, sd, toe = 36) => { for (let y = Math.floor(y0); y < y1; y++) { const s = Math.floor(y / 3), t = Math.max(0, y - (y1 - toe)) * 0.45;
  const xl = xl0 - 12 * pn(0, y, 1, 28, sd) + (hash(s, 1, sd) - 0.5) * 4 - (hash(s >> 1, 3, sd) > 0.82 ? 5 : 0) - t, xr = xr0 + 12 * pn(0, y, 1, 32, sd + 1) + (hash(s, 2, sd) - 0.5) * 4 + (hash(s >> 1, 4, sd) > 0.82 ? 5 : 0) + t; R.rect(xl, y, xr, y + 1, v); } };

// 15: a lucernarium shaft: the vault's ragged underside with the shaft's mouth cut up through it (jambs splayed, the left one catching the moon), the light
// falling as a thinning dither with dust to the floor; rock spurs left standing either side, a far gallery's mouth in one; tumbled blocks along the foot
const silLucernarium = silStrip(256, (S, T, H) => {
  rank(S, (R) => { ragged(R, 42, 12, 2, 3); R.ridge(H - 34, 12, 2, 5); spur(R, 84, 34, H, 24, 64, 2, 3); spur(R, 430, 34, H, 20, 56, 2, 4); }, 1.2, 3);
  rank(S, (R) => { ragged(R, 24, 9, 1, 7); R.ridge(H - 16, 10, 1, 9); spur(R, 176, 22, H, 22, 48, 1, 6); spur(R, 346, 22, H, 26, 52, 1, 8); }, 1.4, 7);
  // the mouth cut up through every rank: 16 px across at the top, splaying to 32 where it opens into the vault; its lifts left rough
  for (let y = 0; y < 40; y++) { const s2 = y >> 1, hl = 7 + Math.max(0, y - 22) * 0.5 + Math.round((hash(s2, 3, 5) - 0.5) * 3), hr = 7 + Math.max(0, y - 20) * 0.7 + Math.round((hash(s2, 4, 5) - 0.5) * 3); for (let x = Math.floor(257 - hl); x < 257 + hr; x++) S.set(x, y, 0); }
  for (let y = 40; y < 62; y++) { const hl = 19 + (hash(y >> 1, 5, 5) - 0.5) * 3, hr = 22 + (hash(y >> 1, 6, 5) - 0.5) * 3; for (let x = Math.floor(257 - hl); x < 257 + hr; x++) if (S.get(x, y) === 2) S.set(x, y, 0); }
  rank(S, (R) => { R.ridge(H - 6, 4, 3, 11); mounds(R, [[40, 18, 18], [214, 24, 16], [300, 22, 22], [470, 14, 12]], 3, 11); });
  return (T) => { // the night at the top of the shaft, a cold dither thinning as it comes down; the left jamb faces up to the right and takes the moon
    for (let y = 0; y < 8; y++) for (let x = 240; x < 276; x++) { if (T.a(x, y)) continue; if (bayer(x, y) < 0.75 - y * 0.05) T.px(x, y, y < 4 ? Mi[2] : Mi[1]); }
    for (let y = 0; y < 40; y++) { let x = 257; while (x > 232 && !T.a(x, y)) x--; for (let k = 0; k < 3; k++) { if (!T.a(x - k, y)) break; if (k === 2 && bayer(x - k, y) > 0.5) continue; T.px(x - k, y, k === 0 ? Mb[4] : Mb[2]); } }
    airShaft(T, 258, 8, H - 6, 16, { seed: 5, motes: 8, d0: 0.55 }); };
}, { rock: true, seed: 5, base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 16: arches receding into black: the transverse arches of a long gallery in three ranks, each farther one smaller in pitch and a step nearer the dust-lit dark
const silArches = silStrip(224, (S, T, H) => {
  const arcade = (R, pitch, off, pw, spring, v) => { const r = (pitch - pw) / 2; R.rect(0, 0, W, spring + 2, v); for (let x = off + pitch / 2; x < W + pitch * 2; x += pitch) R.arch(x, spring, r, H, 0); for (let x = off; x < W + pitch; x += pitch) { R.rect(x - pw / 2, 0, x + pw / 2, H, v); R.rect(x - pw / 2 - 3, spring - 4, x + pw / 2 + 3, spring, v); } };
  rank(S, (R) => arcade(R, 64, 16, 12, 124, 2));
  rank(S, (R) => arcade(R, 128, 48, 18, 112, 1));
  rank(S, (R) => { arcade(R, 256, 112, 30, 142, 3); R.ridge(H - 6, 3, 3, 4); });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 17: bone chandeliers hanging in a far vault: the vault's ribs and corbels, chains, the chandeliers drawn side-on (crown of skulls, arms of long bone, cups), dim wicks
const silChandeliers = silStrip(224, (S, T, H) => {
  rank(S, (R) => { R.rect(0, 0, W, 14, 1); for (let x = 0; x < W + 128; x += 128) { R.arch(x + 64, 40, 58, 200, 0); } R.rect(0, 0, W, 12, 1); for (let x = 0; x < W; x += 128) { R.rect(x - 6, 0, x + 6, 44, 1); R.poly([[x - 10, 44], [x + 10, 44], [x + 6, 52], [x - 6, 52]], 1); } });
  // a CROWN of bone: a hoop of skulls (sockets hollow) between two rims, long bones standing up round its top with knuckled ends, short bones hanging under it,
  // slung from a ring on three 2 px chains; wc across (40..60); no flames at this distance
  const crown = (R, cx, yh, yc, wc, v) => { const hw = wc / 2, ring = yc - 22; R.rect(cx - 1, yh, cx + 1, ring, v); R.rect(cx - 3, ring - 2, cx + 3, ring + 2, v); R.set(cx, ring, 4);
    for (const ex of [-hw + 2, hw - 2]) R.seg(cx, ring + 2, cx + ex, yc - 6, 2, v); R.seg(cx, ring + 2, cx, yc - 6, 2, v);
    R.rect(cx - hw, yc - 3, cx + hw, yc, v); R.rect(cx - hw + 1, yc, cx + hw - 1, yc + 8, v); R.rect(cx - hw, yc + 8, cx + hw, yc + 11, v);
    for (let x = cx - hw + 3; x + 5 < cx + hw; x += 8) { R.set(x + 1, yc + 3, 4); R.set(x + 2, yc + 3, 4); R.set(x + 4, yc + 3, 4); R.set(x + 5, yc + 3, 4); R.set(x + 1, yc + 4, 4); R.set(x + 4, yc + 4, 4); R.set(x + 3, yc + 6, 4); }
    for (let x = cx - hw + 2, i = 0; x <= cx + hw - 2; x += 7, i++) { const t = 7 + (i % 2) * 4; R.rect(x - 1, yc - 3 - t, x + 1, yc - 3, v); R.rect(x - 2, yc - 6 - t, x + 2, yc - 2 - t, v); }
    for (let x = cx - hw + 5, i = 0; x < cx + hw - 3; x += 9, i++) { const t = 5 + (i % 3) * 2; R.rect(x - 1, yc + 11, x + 1, yc + 11 + t, v); R.rect(x - 2, yc + 10 + t, x + 2, yc + 13 + t, v); } };
  rank(S, (R) => { crown(R, 64, 40, 124, 42, 2); crown(R, 320, 40, 116, 40, 2); });
  rank(S, (R) => { crown(R, 192, 52, 150, 58, 1); crown(R, 448, 52, 144, 52, 1); });
  rank(S, (R) => { R.ridge(H - 10, 6, 3, 7); for (let i = 0; i < 6; i++) { const x = 30 + i * 86, w = 16 + (i % 3) * 4; R.rect(x, H - 24, x + w, H, 3); R.rect(x - 1, H - 27, x + w + 1, H - 23, 3); } });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 18: a chapel front cut into the rock: a cliff from the vault to the floor and, dressed smooth in it, the front carved in RELIEF out of the same rock (a wall
// plane, four pilasters, a cornice, a low pediment with its raking cornice, the round-headed door, a lamp niche either side at a hand over a man's head); the
// bell-cote carved on the pediment's apex with its bell hung in it, the rock going on over it to the vault. Each carved member is lit along its top and right
// (the light is up to the right) and casts a 1..2 px shadow to its left and under it. Tumbled blocks along the foot.
const silBellcote = silStrip(240, (S, T, H) => {
  const cx = 256, x0 = 204, x1 = 308, yr = 124;
  rank(S, (R) => { ragged(R, 32, 12, 2, 3); R.ridge(H - 28, 8, 2, 6); spur(R, 40, 30, H, 26, 50, 2, 21); spur(R, 476, 30, H, 24, 46, 2, 22); mounds(R, [[130, 30, 16], [400, 36, 20]], 2, 3); }, 1.2, 4);
  rank(S, (R) => { ragged(R, 18, 8, 1, 7); cliff(R, 156, 356, 0, H, 1, 31); }, 1.4, 8);
  rank(S, (R) => { R.arch(180, 152, 7, 170, 4); R.rect(176, 170, 188, 172, 4); R.rect(330, 136, 347, 145, 4); R.arch(338, 102, 6, 116, 4); });
  // the carved members, back to front (each a mask of its own); the openings cut through all of them
  const M = [], mem = (fn) => { const F = new Sil(H); fn(F); M.push(F); };
  mem((F) => { F.rect(x0, yr, x1, H - 6); F.poly([[x0 - 5, yr], [cx, yr - 27], [x1 + 5, yr]]); F.rect(cx - 14, yr - 64, cx + 14, yr - 20); });                       // the wall plane, the tympanum, the cote's pier
  mem((F) => { for (const px of [x0, cx - 30, cx + 24, x1 - 6]) { F.rect(px, yr + 6, px + 6, H - 10); F.rect(px - 1, H - 10, px + 7, H - 6); F.rect(px - 1, yr + 4, px + 7, yr + 7); } });   // pilasters, bases, capitals
  mem((F) => { F.rect(x0 - 6, yr - 1, x1 + 6, yr + 4); for (const sg of [-1, 1]) F.seg(cx, yr - 28, cx + sg * (x1 - cx + 6), yr - 2, 3); F.rect(cx - 2, yr - 31, cx + 2, yr - 27); }); // cornice, raking cornices
  mem((F) => { F.rect(cx - 17, yr - 66, cx + 17, yr - 62); F.poly([[cx - 18, yr - 65], [cx, yr - 76], [cx + 18, yr - 65]]); F.rect(cx - 1, yr - 85, cx + 1, yr - 75); F.rect(cx - 4, yr - 82, cx + 4, yr - 80); F.rect(cx - 16, yr - 22, cx + 16, yr - 19); }); // the cote's gable, its cross, its sill
  const holes = (R) => { R.arch(cx, H - 46, 16, H - 6, 4); R.arch(cx - 37, H - 84, 3, H - 76, 4); R.arch(cx + 43, H - 84, 3, H - 76, 4); R.arch(cx, yr - 48, 8, yr - 26, 4); };
  rank(S, (R) => { for (const F of M) for (let i = 0; i < F.m.length; i++) if (F.m[i]) R.m[i] = 1; holes(R);
    for (let j = 0; j < 13; j++) { const q = j / 12, hw = 2.5 + 1.4 * Math.sin(q * 2.6) + (q > 0.6 ? (q - 0.6) * 9 : 0); R.rect(cx - hw, yr - 52 + j, cx + hw, yr - 51 + j, 2); } R.rect(cx - 6, yr - 54, cx + 6, yr - 52, 2); });
  rank(S, (R) => { R.rect(0, H - 6, W, H, 3); mounds(R, [[96, 40, 30], [420, 44, 34], [x1 + 22, 14, 10], [x0 - 26, 12, 8]], 3, 9); });
  wick(S, cx - 37, H - 78); wick(S, cx + 43, H - 78);
  return (T, H2, S2) => { const smooth = (x, y) => S2.get(x, y) === 1;
    // dress the carved face smooth (no beds through it), then light and shadow each member in turn
    for (const F of M) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (F.m[y * W + x] && smooth(x, y)) T.px(x, y, Dt[1]);
    for (const F of M) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!F.m[y * W + x] || !smooth(x, y)) continue; const g = (a, b) => F.get(a, b);
      if (!g(x, y - 1)) T.px(x, y, St[3]); else if (!g(x + 1, y)) T.px(x, y, Hl[3]); else if (!g(x + 2, y) || !g(x, y - 2)) T.px(x, y, Dt[2]);
      if (!g(x - 1, y) && smooth(x - 1, y)) { T.px(x - 1, y, Dp[0]); if (smooth(x - 2, y) && bayer(x - 2, y) < 0.5) T.px(x - 2, y, Dt[0]); }
      if (!g(x, y + 1) && smooth(x, y + 1)) T.px(x, y + 1, Dp[0]); } };
}, { rock: true, seed: 8, base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 19: the ossuary's far niches, no two alike: a pyramid with bone-end courses between its rows (a skull gone here and there, one fallen), a stack of long bones
// under a row of skulls, an empty niche with one skull left in it, a pile slumped sideways and spilling, tall tiers of skulls and ends, one half walled up
// skulls as a MASK at far scale (7 x 6): 0 front (two sockets, nose, jaw stub), 1 jawless, 2 turned (one socket, the face to the left), 3 tipped back (sockets high)
const skullM = (R, x, y, v, kind = 0) => {
  if (kind === 2) { R.rect(x + 1, y, x + 6, y + 1, v); R.rect(x, y + 1, x + 7, y + 4, v); R.rect(x, y + 4, x + 4, y + 6, v); R.set(x + 1, y + 2, 4); R.set(x + 2, y + 2, 4); R.set(x + 1, y + 3, 4); return; }
  if (kind === 3) { R.rect(x + 1, y + 1, x + 7, y + 2, v); R.rect(x, y + 2, x + 7, y + 6, v); R.set(x + 2, y + 2, 4); R.set(x + 5, y + 2, 4); R.set(x + 3, y + 3, 4); return; }
  R.rect(x + 1, y, x + 6, y + 1, v); R.rect(x, y + 1, x + 7, y + 5, v); if (kind !== 1) R.rect(x + 2, y + 5, x + 5, y + 6, v);
  R.set(x + 1, y + 2, 4); R.set(x + 2, y + 2, 4); R.set(x + 4, y + 2, 4); R.set(x + 5, y + 2, 4); R.set(x + 1, y + 3, 4); R.set(x + 4, y + 3, 4); if (kind !== 1) R.set(x + 3, y + 4, 4); };
const kindOf = (i, sd) => { const h = hash(i, 9, sd); return h < 0.55 ? 0 : h < 0.75 ? 1 : h < 0.9 ? 2 : 3; };
// a row of skulls from x0 to x1 sitting on y (bottom), a few gone, a few nudged
const skullRow = (R, x0, x1, yb, v, sd, gone = 0.1) => { for (let x = x0, i = 0; x + 7 <= x1; i++, x += 8) { if (hash(i, 8, sd) < gone) continue; skullM(R, x + (hash(i, 7, sd) > 0.8 ? 1 : 0), yb - 6, v, kindOf(i, sd)); } };
// a course of BONE ENDS (paired condyles with a notch, 5 wide), 3 tall, sitting on yb
const endsM = (R, x0, x1, yb, v, sd) => { for (let x = x0, i = 0; x + 5 <= x1; i++) { if (hash(i, 4, sd) > 0.1) { R.rect(x, yb - 3, x + 2, yb, v); R.rect(x + 3, yb - 3, x + 5, yb, v); R.set(x + 2, yb - 1, v); } x += 6 + (hash(i, 5, sd) > 0.7 ? 1 : 0); } };
// long bones lying in a course (2 px shafts, knuckled 3 px ends), 3 tall, sitting on yb
const longsM = (R, x0, x1, yb, v, sd) => { for (let x = x0 + Math.floor(hash(0, 6, sd) * 4), i = 0; ; i++) { const l = 13 + Math.floor(hash(i, 6, sd) * 6); if (x + l > x1) break; R.rect(x, yb - 3, x + 2, yb, v); R.rect(x + 2, yb - 2, x + l - 2, yb, v); R.rect(x + l - 2, yb - 3, x + l, yb, v); x += l + 1; } };
const silSkullPiles = silStrip(192, (S, T, H) => {
  const yn = H - 14;   // the niches' sill
  // [centre, half-width, spring (or lintel) height, head, what is in it]
  const NI = [[42, 26, 116, 'round', 'pyramid'], [118, 17, 128, 'flat', 'stack'], [192, 24, 112, 'round', 'empty'], [280, 32, 124, 'seg', 'slumped'], [362, 17, 98, 'round', 'tiers'], [444, 27, 118, 'flat', 'walled']];
  rank(S, (R) => { for (let x = 0; x < W; x++) { const t = Math.round(70 + 5 * pn(x, 0, 64, 1, 13) + 2 * pn(x, 0, 16, 1, 14)); for (let y = t; y < H; y++) R.set(x, y, 1); }
    for (const [cx, hw, ys, head] of NI) { if (head === 'round') R.arch(cx, ys, hw, yn, 4); else if (head === 'flat') R.rect(cx - hw, ys - 4, cx + hw, yn, 4); else { const rise = hw * 0.32, r = (hw * hw + rise * rise) / (2 * rise); for (let y = Math.floor(ys - rise); y < yn; y++) for (let x = cx - hw; x < cx + hw; x++) { const dx = x + 0.5 - cx; if (y < ys && dx * dx + (ys - rise + r - y - 0.5) ** 2 > r * r) continue; R.set(x, y, 4); } } } }, 1.2, 13);
  rank(S, (R) => { for (const [cx, hw, ys, , what] of NI) { const x0 = cx - hw + 1, x1 = cx + hw - 1, sd = cx;
    if (what === 'pyramid') { let yb = yn, n = Math.floor((x1 - x0) / 8); for (let r = 0; n > 0 && yb - 6 > ys - hw + 6; r++, n--) { const w = n * 8, xs = Math.round(cx - w / 2 + (hash(r, 3, sd) - 0.5) * 3); skullRow(R, xs, xs + w, yb, 2, sd + r, r ? 0.12 : 0.04); yb -= 6; if (r % 2 === 0 && n > 1) { endsM(R, xs + 3, xs + w - 3, yb, 2, sd + r); yb -= 3; } } skullM(R, cx + hw + 3, yn - 5, 2, 2); }
    else if (what === 'stack') { let yb = yn; for (let k = 0; k < 11; k++) { const e = k % 4 === 3; (e ? endsM : longsM)(R, x0 + (k % 2), x1, yb, 2, sd + k); yb -= e ? 4 : 3; } skullRow(R, x0 + 1, x1, yb, 2, sd, 0.15); }
    else if (what === 'empty') { skullM(R, cx - 9, yn - 6, 2, 3); R.rect(cx + 2, yn - 2, cx + 16, yn, 2); R.rect(cx + 1, yn - 3, cx + 3, yn, 2); R.rect(cx + 15, yn - 3, cx + 17, yn, 2); }
    else if (what === 'slumped') { for (let r = 0; r < 6; r++) { const n = 7 - r, sh = r * 2 + (r > 2 ? 3 : 0), xs = Math.round(x0 + 2 + sh); skullRow(R, xs, Math.min(x1, xs + n * 8), yn - r * 6 + (r > 3 ? 1 : 0), 2, sd + r, 0.18); }
      for (const [dx, k] of [[hw + 2, 0], [hw + 9, 2]]) skullM(R, cx + dx, yn - 5, 2, k); }
    else if (what === 'tiers') { let yb = yn; for (let k = 0; yb - 6 > ys - hw + 4; k++) { if (k % 2) { endsM(R, x0, x1, yb, 2, sd + k); yb -= 4; } else { skullRow(R, x0, x1, yb, 2, sd + k, 0.08); yb -= 7; } } }
    else if (what === 'walled') { R.rect(cx - hw, yn - 34, cx + hw, yn, 1); skullRow(R, x0 + 2, x1, yn - 34, 2, sd, 0.2); endsM(R, x0 + 3, x1 - 2, yn - 40, 2, sd + 1); } } });
  rank(S, (R) => { for (let x = 0; x < W; x++) { const t = Math.round(H - 14 + 2 * pn(x, 0, 32, 1, 15)); for (let y = t; y < H; y++) R.set(x, y, 3); } });
  return (T) => { // the walled-up niche: its blocks' joints scored in its own mass
    const [cx, hw] = NI[5]; for (let y = yn - 34; y < yn; y++) for (let x = cx - hw; x < cx + hw; x++) { const c = (y - (yn - 34)) % 6, o = Math.floor((y - (yn - 34)) / 6) % 2 ? 7 : 0; if (T.a(x, y) && (c === 5 || (x - cx + hw + o) % 14 === 0)) T.px(x, y, Dp[0]); } };
}, { rock: true, seed: 13, base: Dt[1], base2: BN[3], base3: Dp[1], rimT: St[3], rimT2: BN[5], rimR2: BN[4], lit2: BN[4], inHollow: { 2: 1 }, noBed: { 2: 1, 3: 1 } });
// 20: a far crypt: squat columns with cushion capitals carrying groin vaults, two ranks deep; the diagonal RIBS are 3 px bands (lit over, shadowed under)
const silCrypt = silStrip(256, (S, T, H) => {
  // a low crypt: SQUAT columns (shaft 2..3 diameters tall) with CUSHION capitals (a block rounded off underneath) and a slab abacus, low round arches between them,
  // and over every bay the two DIAGONAL RIBS of the groin vault crossing at its crown; the ribs are kept as a list and laid on after the paint as raised bands
  const ribs = [];
  const crypt = (R, pitch, off, spring, cw, top, v) => { const r = pitch / 2 - cw / 2 - 4; R.rect(0, 0, W, spring + 2, v);
    for (let x = off + pitch / 2; x < W + pitch * 2; x += pitch) R.arch(x, spring, r, H, 0);
    // the diagonal ribs: each springs from a capital and lands two capitals on, so neighbours cross over every bay's crown
    for (let x = off - pitch * 2; x < W + pitch * 2; x += pitch) { let last = null; for (let t = 0; t <= 1; t += 0.002) { const xx = Math.round(x + t * pitch * 2), yy = Math.round(spring - 7 - (spring - 7 - top) * Math.sin(t * Math.PI)); if (last && last[0] === xx && last[1] === yy) continue; last = [xx, yy]; if (yy < spring - 7 && !(Math.abs(((xx - off) % pitch + pitch) % pitch - pitch / 2) <= r + 2 && yy > spring - r - 4)) ribs.push([xx, yy, v]); } }
    for (let x = off; x < W + pitch; x += pitch) { R.rect(x - cw / 2, spring + 8, x + cw / 2, H - 8, v); for (let j = 0; j < 10; j++) { const hw = cw / 2 + 6 - Math.max(0, j - 4) * 1.1; R.rect(x - hw, spring - 2 + j, x + hw, spring - 1 + j, v); } R.rect(x - cw / 2 - 8, spring - 5, x + cw / 2 + 8, spring - 2, v);
      R.rect(x - cw / 2 - 4, H - 8, x + cw / 2 + 4, H, v); R.rect(x - cw / 2 - 2, H - 11, x + cw / 2 + 2, H - 8, v); } };
  rank(S, (R) => crypt(R, 64, 32, H - 92, 12, 70, 2), 0.8, 20);
  rank(S, (R) => { crypt(R, 128, 0, H - 72, 24, 40, 1); R.rect(0, H - 4, W, H, 1); });
  // a rib: its upper pixel catches the light, the middle is the rib's face, the lower its shadow on the web (a groin, not a scratched line)
  const LIT = { 1: [St[3], Dt[2], Dp[0]], 2: [K.Fc[1], Lp[3], Lp[1]] };
  return (T, H2, S2) => { const F = new Map(); for (const [x, y, v] of ribs) for (const [a, b] of [[-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]) { const xx = ((x + a) % W + W) % W; if (S2.get(xx, y + b) === v) F.set((y + b) * W + xx, v); }
    for (const [i, v] of F) { const x = i % W, y = (i - x) / W, C = LIT[v]; T.px(x, y, C[1]); if (!F.has((y - 1) * W + x) && S2.get(x, y - 1) === v) T.px(x, y - 1, C[0]); if (!F.has((y + 1) * W + x) && S2.get(x, y + 1) === v) T.px(x, y + 1, C[2]); } };
}, { rock: true, noBed: { 1: 1, 2: 1, 3: 1 }, seed: 20, base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1], hollow: Dp[0] });
// 21: tufa pillars left standing in a quarried hall: the quarrymen's piers, cut down in benches of uneven height so each is a ragged HOURGLASS (each bench its own
// width either side), the beds of the tuff running through them; a roof cut level in two lifts, spoil heaps on the floor; every edge pick-cut
const silPillars = silStrip(240, (S, T, H) => {
  const pier = (R, cx, w, top, v, sd) => { let y = top; for (let k = 0; y < H; k++) { const h = 5 + Math.floor(hash(k, 3, sd) * 6), q = (y - top + h / 2) / (H - top), waist = 1 - 0.34 * Math.sin(q * Math.PI);
      const hl = Math.round((w / 2) * waist + (hash(k, 1, sd) - 0.5) * 5), hr = Math.round((w / 2) * waist + (hash(k, 2, sd) - 0.5) * 5); R.rect(cx - hl, y, cx + hr, y + h, v); y += h; } };
  rank(S, (R) => { R.rect(0, 0, W, 30, 2); for (let x = 0; x < W; x++) if (pn(x, 0, 128, 1, 31) > 0.5) R.set(x, 30, 2), R.set(x, 31, 2), R.set(x, 32, 2); for (const [x, w] of [[30, 28], [154, 34], [292, 24], [420, 32]]) pier(R, x, w, 30, 2, x); R.ridge(H - 14, 3, 2, 31); }, 1.3, 31);
  rank(S, (R) => { R.rect(0, 0, W, 16, 1); for (let x = 0; x < W; x++) if (Math.floor((x + 40) / 128) % 2) for (let y = 16; y < 20 + Math.floor(hash(x >> 3, 1, 32) * 2); y++) R.set(x, y, 1); for (const [x, w] of [[100, 48], [350, 58]]) pier(R, x, w, 16, 1, x + 3); R.rect(0, H - 6, W, H, 1); }, 1.5, 32);
  rank(S, (R) => { R.rect(0, H - 4, W, H, 3); mounds(R, [[220, 30, 16], [470, 22, 12], [20, 16, 9]], 3, 8); });
}, { rock: true, seed: 31, base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 22: a high grate letting the moon in: a cliff of bedded rock (its flanks wandering, stepped in ledges) with a round-headed opening cut high in it, splayed, barred
// with 2 px irons; the light comes in as a thinning dither falling to the left and lifts the rubble bank where it lands
const silGrate = silStrip(240, (S, T, H) => {
  rank(S, (R) => { ragged(R, 34, 12, 2, 5); R.ridge(H - 30, 10, 2, 4); spur(R, 100, 30, H, 24, 56, 2, 12); mounds(R, [[40, 50, 26], [170, 34, 18], [520, 44, 22]], 2, 5); }, 1.2, 5);
  rank(S, (R) => { ragged(R, 16, 8, 1, 6); cliff(R, 236, 466, 0, H, 1, 14, 40); R.ridge(H - 12, 8, 1, 5); }, 1.4, 14);
  // the opening: round head, jambs splayed a step, cut through every rank; the reveal (one rank back) round it
  const cx = 322, hw = 19, ys = 56, yb = 88, open = (x, y, e) => { const dx = Math.abs(x + 0.5 - cx), h = hw + e + (y > yb - 6 ? 1 : 0); if (y >= yb + e * 0.5 || dx > h) return false; return y >= ys || dx * dx + (ys - y - 0.5) ** 2 <= h * h; };
  for (let y = ys - hw - 6; y < yb + 4; y++) for (let x = cx - hw - 6; x <= cx + hw + 6; x++) { if (open(x, y, 0)) S.set(x, y, 0); else if (open(x, y, 3 + (hash(x >> 1, y >> 2, 22) > 0.6 ? 1 : 0)) && S.get(x, y) === 1) S.set(x, y, 2); }
  rank(S, (R) => { R.rect(0, H - 5, W, H, 3); mounds(R, [[120, 36, 22], [246, 40, 28], [450, 28, 14]], 3, 11); });
  return (T) => { // the night beyond the bars (a cold dither, thickest high), the bars themselves (2 px, lit on the right), then the shaft
    for (let y = ys - hw; y < yb; y++) for (let x = cx - hw - 1; x <= cx + hw + 1; x++) { if (T.a(x, y) || !open(x, y, 0)) continue; if (bayer(x, y) < 0.7 - (y - ys + hw) / (yb - ys + hw) * 0.35) T.px(x, y, y < ys - 8 ? Mi[2] : Mi[1]); }
    for (let bx = cx - hw + 3; bx < cx + hw - 1; bx += 7) for (let y = ys - hw - 3; y < yb + 1; y++) { if (!open(bx, y, 2) && !open(bx + 1, y, 2)) continue; T.px(bx, y, Ir[1]); T.px(bx + 1, y, Ir[3]); }
    for (const y of [ys - 4, ys + 14]) for (let x = cx - hw - 2; x <= cx + hw + 2; x++) { if (!open(x, y, 2)) continue; T.px(x, y, Ir[2]); T.px(x, y + 1, Ir[0]); }
    airShaft(T, cx, yb + 1, H - 6, 34, { seed: 9, slant: 0.55, motes: 6, d0: 0.5 }); };
}, { rock: true, seed: 22, base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
export const ITEMS = [
  { k: 'par_sil_lucernarium', title: 'A lucernarium shaft (silhouette)', paint: silLucernarium },
  { k: 'par_sil_arches', title: 'Arches receding into black (silhouette)', paint: silArches },
  { k: 'par_sil_chandeliers', title: 'Bone chandeliers in a far vault (silhouette)', paint: silChandeliers },
  { k: 'par_sil_bellcote', title: 'A chapel front carved in the rock, its bell-cote on the pediment (silhouette)', paint: silBellcote },
  { k: 'par_sil_skull_piles', title: 'Skulls and bones stacked in far niches, no two alike (silhouette)', paint: silSkullPiles },
  { k: 'par_sil_crypt', title: 'Columns of a far crypt (silhouette)', paint: silCrypt },
  { k: 'par_sil_pillars', title: 'Tufa pillars left standing (silhouette)', paint: silPillars },
  { k: 'par_sil_grate', title: 'A high grate letting the moon in (silhouette)', paint: silGrate },
];

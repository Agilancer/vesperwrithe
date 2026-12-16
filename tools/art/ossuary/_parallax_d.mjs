// Ossuary Catacombs parallax, part D (roster in _parallax_a.mjs): the eight SILHOUETTES (alpha above an opaque foot; three depth values, the far one nearest the
// dust-lit dark; a cold rim on tops and right edges; hollows (sockets, niches, doorways) a step darker than the mass; laid over a farther strip).
import * as P from './_parallax_kit.mjs';
const { K, W, Sil, silStrip, airShaft, silSkulls, at, hash, hx, pn, bayer, TU, BN, Dp, Mi, Ir, Fl, Bz, Mb, St, Dt, Lp } = P;
// paint a rank into its own mask, then lay it over S (a nearer rank covers a farther one)
const rank = (S, fn) => { const T = new Sil(S.h); fn(T); for (let i = 0; i < T.m.length; i++) if (T.m[i]) S.m[i] = T.m[i]; };
const ragged = (S, y0, amp, v, sd) => { for (let x = 0; x < W; x++) { const b = Math.round(y0 + amp * pn(x, 0, 32, 1, sd) + 3 * pn(x, 0, 8, 1, sd + 1)); for (let y = 0; y < b; y++) S.set(x, y, v); } };
const wick = (S, x, y) => S.lights.push((T) => { T.px(x, y, Fl[1]); T.px(x, y - 1, Fl[0]); });

// 15: a lucernarium shaft: the vault's ragged underside with the shaft's mouth cut up through it, cold light falling in thin bands with dust, rock spurs either side
const silLucernarium = silStrip(256, (S, T, H) => {
  rank(S, (R) => { ragged(R, 34, 14, 2, 3); R.ridge(H - 30, 14, 2, 5); for (const [x, w] of [[80, 34], [420, 40]]) R.poly([[x - w, H], [x - w * 0.4, 60], [x - w * 0.2, 30], [x + w * 0.3, 30], [x + w * 0.5, 70], [x + w, H]], 2); });
  rank(S, (R) => { ragged(R, 22, 10, 1, 7); R.ridge(H - 14, 10, 1, 9); R.poly([[150, H], [168, 90], [176, 20], [196, 20], [200, 110], [214, H]], 1); R.poly([[318, H], [326, 120], [338, 22], [352, 22], [356, 100], [372, H]], 1); });
  for (let y = 0; y < 52; y++) for (let x = 248; x < 266; x++) S.set(x, y, 0); for (let y = 0; y < 50; y++) { S.set(247, y, 1); S.set(266, y, 1); }
  rank(S, (R) => { R.ridge(H - 6, 4, 3, 11); for (const x of [40, 300, 470]) R.poly([[x - 16, H], [x - 8, H - 18], [x + 6, H - 22], [x + 16, H]], 3); });
  return (T) => { for (let y = 0; y < 48; y++) for (let x = 248; x < 266; x++) T.px(x, y, y < 16 ? (x > 257 ? Mb[4] : Mb[3]) : y < 34 ? Mb[2] : Mb[1]); for (let x = 249; x < 266; x += 4) for (let y = 2; y < 46; y++) T.px(x, y, Ir[1]);
    airShaft(T, 257, 48, H - 12, 18, { seed: 5, motes: 8 }); };
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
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
  const chand = (R, cx, yh, yHub, s, v) => { for (let y = yh; y < yHub - 14 * s; y++) R.set(cx, y, v); const cw = Math.round(22 * s); R.rect(cx - cw / 2, yHub - 15 * s, cx + cw / 2, yHub - 8 * s, v); for (let i = 0; i < Math.floor(cw / 7); i++) { R.set(cx - cw / 2 + 2 + i * 7, yHub - 13 * s, 4); R.set(cx - cw / 2 + 4 + i * 7, yHub - 13 * s, 4); }
    R.rect(cx - 3 * s, yHub - 8 * s, cx + 3 * s + 1, yHub + 8 * s, v); R.rect(cx - 3, yHub + 8 * s, cx + 4, yHub + 12 * s, v);
    for (const [f, rise] of [[0.45, 0.55], [0.75, 0.75], [1, 1]]) for (const sd of [-1, 1]) { const ex = cx + sd * Math.round(30 * s * f), ey = yHub - Math.round(10 * s * rise), mx = cx + sd * Math.round(30 * s * f * 0.55), my = yHub + Math.round(6 * s); let px = cx, py = yHub;
      for (let i = 1; i <= 8; i++) { const t = i / 8, x = (1 - t) ** 2 * cx + 2 * (1 - t) * t * mx + t * t * ex, y = (1 - t) ** 2 * yHub + 2 * (1 - t) * t * my + t * t * ey; R.seg(px, py, x, y, 2, v); px = x; py = y; } R.rect(ex - 2, ey - 2, ex + 3, ey, v); if (f === 1) wick(S, ex, ey - 3); } };
  rank(S, (R) => { chand(R, 64, 40, 118, 0.9, 2); chand(R, 320, 40, 110, 0.8, 2); });
  rank(S, (R) => { chand(R, 192, 52, 150, 1.4, 1); chand(R, 448, 52, 140, 1.2, 1); });
  rank(S, (R) => { R.ridge(H - 10, 6, 3, 7); for (let i = 0; i < 6; i++) { const x = 30 + i * 86, w = 16 + (i % 3) * 4; R.rect(x, H - 24, x + w, H, 3); R.rect(x - 1, H - 27, x + w + 1, H - 23, 3); } });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 18: a far bell-cote of bone over a chapel arch: the chapel's rock front with its round-headed door, the bone cote on its roof with the bell in it, lower rock either side
const silBellcote = silStrip(240, (S, T, H) => {
  rank(S, (R) => { R.ridge(H - 40, 20, 2, 3); for (const x of [40, 470]) { R.rect(x - 16, H - 96, x + 16, H, 2); R.arch(x, H - 70, 10, H - 40, 0); } });
  rank(S, (R) => { const cx = 256, x0 = 176, x1 = 336, yr = 120; R.rect(x0, yr, x1, H, 1); R.poly([[x0 - 6, yr], [x1 + 6, yr], [x1 + 6, yr - 6], [x0 - 6, yr - 6]], 1); R.arch(cx, H - 50, 22, H, 4);
    // the cote: two bone piers, a lintel, a gable; the bell hung in the opening on its headstock
    R.rect(cx - 30, 40, cx - 18, yr - 6, 1); R.rect(cx + 18, 40, cx + 30, yr - 6, 1); R.rect(cx - 34, 34, cx + 34, 44, 1); R.poly([[cx - 34, 34], [cx, 12], [cx + 34, 34]], 1); R.rect(cx - 18, 50, cx + 18, 54, 1);
    for (let j = 0; j < 22; j++) { const q = j / 21, hw = 7 + 2 * Math.sin(q * 2.6) + (q > 0.6 ? (q - 0.6) * 18 : 0); R.rect(cx - hw, 56 + j, cx + hw, 57 + j, 3); } R.rect(cx - 1, 78, cx + 2, 81, 3);
    for (let y = 46; y < yr - 6; y += 6) { R.set(cx - 24, y, 4); R.set(cx + 24, y + 3, 4); } for (let x = cx - 32; x < cx + 32; x += 6) { R.set(x, 38, 4); R.set(x + 2, 38, 4); } });
  rank(S, (R) => { R.ridge(H - 8, 5, 3, 9); for (const x of [96, 410]) R.poly([[x - 40, H], [x - 20, H - 40], [x + 10, H - 46], [x + 40, H]], 3); });
  wick(S, 236, H - 54); wick(S, 276, H - 54);
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 19: skull pyramids in far niches: a low wall of round-headed niches, a stepped pyramid of skulls in each (sockets dark), a coping over all
const silSkullPiles = silStrip(192, (S, T, H) => {
  rank(S, (R) => { R.rect(0, 78, W, H, 1); R.rect(0, 72, W, 80, 1); for (let i = 0; i < 6; i++) { const cx = Math.round(i * 512 / 6 + 42); R.arch(cx, 112, 30, H - 12, 4); } });
  rank(S, (R) => { for (let i = 0; i < 6; i++) { const cx = Math.round(i * 512 / 6 + 42), n = 6 + (i % 3); for (let r = 0; r < n; r++) { const k = n - r; if (k <= 0) break; const y = H - 12 - (r + 1) * 6, x0 = Math.round(cx - k * 4); for (let j = 0; j < k; j++) { const x = x0 + j * 8; R.rect(x + 1, y, x + 6, y + 1, 2); R.rect(x, y + 1, x + 7, y + 5, 2); R.rect(x + 2, y + 5, x + 5, y + 6, 2); R.set(x + 1, y + 2, 4); R.set(x + 2, y + 2, 4); R.set(x + 4, y + 2, 4); R.set(x + 5, y + 2, 4); } } } });
  rank(S, (R) => { R.rect(0, H - 12, W, H, 3); R.rect(0, H - 14, W, H - 12, 3); });
}, { base: Dt[1], base2: BN[3], base3: Dp[1], rimT: St[3], rimT2: BN[4] });
// 20: a far crypt: squat columns with cushion capitals carrying groin vaults, two ranks deep
const silCrypt = silStrip(256, (S, T, H) => {
  const crypt = (R, pitch, off, spring, cw, v) => { const r = pitch / 2 - cw / 2 - 3; R.rect(0, 0, W, spring + 2, v); for (let x = off + pitch / 2; x < W + pitch * 2; x += pitch) R.arch(x, spring, r, H, 0);
    for (let x = off; x < W + pitch; x += pitch) { R.rect(x - cw / 2, spring, x + cw / 2, H - 6, v); R.poly([[x - cw / 2 - 5, spring - 3], [x + cw / 2 + 5, spring - 3], [x + cw / 2 + 5, spring + 1], [x + cw / 2, spring + 9], [x - cw / 2, spring + 9], [x - cw / 2 - 5, spring + 1]], v); R.rect(x - cw / 2 - 3, H - 8, x + cw / 2 + 3, H, v); R.rect(x - cw / 2 - 1, H - 10, x + cw / 2 + 1, H - 8, v);
      // the groin's arris: a rib line rising from each capital into the vault
      for (let k = 0; k < r * 0.7; k++) { R.set(x - cw / 2 - 5 - k * 0.9, spring - 4 - k, 4); R.set(x + cw / 2 + 5 + k * 0.9, spring - 4 - k, 4); } } };
  rank(S, (R) => crypt(R, 64, 32, 168, 8, 2));
  rank(S, (R) => { crypt(R, 128, 0, 150, 16, 1); R.ridge(H - 4, 2, 1, 3); });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1], hollow: Dp[1] });
// 21: tufa pillars left standing in a quarried hall: waisted rock piers under the ragged roof, a rubble bank along the foot
const silPillars = silStrip(240, (S, T, H) => {
  const pillar = (R, cx, w, sd, v) => { for (let y = 0; y < H; y++) { const q = y / H, waist = 1 - 0.32 * Math.sin(q * Math.PI) ** 1.5, hw = (w / 2) * waist + 3 * (pn(cx, y, 64, 8, sd) - 0.5); R.rect(cx - hw + 2 * (pn(cx + 7, y, 64, 6, sd) - 0.5), y, cx + hw, y + 1, v); } };
  rank(S, (R) => { ragged(R, 40, 16, 2, 13); for (const [x, w] of [[40, 40], [170, 34], [300, 46], [430, 36]]) pillar(R, x, w, x, 2); R.ridge(H - 20, 10, 2, 4); });
  rank(S, (R) => { ragged(R, 22, 12, 1, 17); for (const [x, w] of [[106, 56], [368, 64]]) pillar(R, x, w, x + 1, 1); R.ridge(H - 10, 8, 1, 6); });
  rank(S, (R) => { R.ridge(H - 5, 6, 3, 8); for (const x of [60, 250, 480]) R.poly([[x - 14, H], [x - 6, H - 16], [x + 8, H - 18], [x + 14, H]], 3); });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 22: a high grate letting the moon in: a cliff of rock with a barred opening high up, the cold light falling from it in bands, a rubble bank below
const silGrate = silStrip(240, (S, T, H) => {
  rank(S, (R) => { R.ridge(H - 40, 16, 2, 3); });
  rank(S, (R) => { R.poly([[230, H], [236, 20], [260, 0], [460, 0], [470, 30], [476, H]], 1); for (let y = 40; y < 84; y++) for (let x = 300; x < 344; x++) R.set(x, y, 0); R.ridge(H - 12, 8, 1, 5); });
  rank(S, (R) => { R.ridge(H - 5, 4, 3, 9); });
  return (T) => { for (let y = 40; y < 84; y++) for (let x = 300; x < 344; x++) { const q = (y - 40) / 44; T.px(x, y, q < 0.35 ? (x > 326 ? Mb[4] : Mb[3]) : q < 0.7 ? Mb[2] : Mb[1]); } for (let x = 302; x < 344; x += 6) for (let y = 40; y < 84; y++) { T.px(x, y, Ir[1]); T.px(x + 1, y, Ir[0]); } for (const y of [52, 70]) for (let x = 300; x < 344; x++) T.px(x, y, Ir[2]);
    for (let x = 298; x < 346; x++) T.px(x, 84, Dt[0]); const A = new Uint8Array(W * H); for (let i = 0; i < A.length; i++) A[i] = T.d[i] >>> 24 ? 1 : 0;
    K.shaft(T, 322, 85, H - 10, 22, { slant: 0.55, k: 0.9, rays: [[-0.6, 1], [-0.2, 2], [0.2, 1], [0.6, 2]] }); airShaft(T, 322, 85, H - 10, 22, { seed: 9, slant: 0.55, motes: 6 }); };
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });

export const ITEMS = [
  { k: 'par_sil_lucernarium', title: 'A lucernarium shaft (silhouette)', paint: silLucernarium },
  { k: 'par_sil_arches', title: 'Arches receding into black (silhouette)', paint: silArches },
  { k: 'par_sil_chandeliers', title: 'Bone chandeliers in a far vault (silhouette)', paint: silChandeliers },
  { k: 'par_sil_bellcote', title: 'A far bell-cote of bone over a chapel arch (silhouette)', paint: silBellcote },
  { k: 'par_sil_skull_piles', title: 'Skull pyramids in far niches (silhouette)', paint: silSkullPiles },
  { k: 'par_sil_crypt', title: 'Columns of a far crypt (silhouette)', paint: silCrypt },
  { k: 'par_sil_pillars', title: 'Tufa pillars left standing (silhouette)', paint: silPillars },
  { k: 'par_sil_grate', title: 'A high grate letting the moon in (silhouette)', paint: silGrate },
];

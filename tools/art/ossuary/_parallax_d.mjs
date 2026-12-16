// Ossuary Catacombs parallax, part D (roster in _parallax_a.mjs): the eight SILHOUETTES (alpha above an opaque foot; three depth values, the far one nearest the
// dust-lit dark; a cold rim on tops and right edges; hollows (sockets, niches, doorways) a step darker than the mass; laid over a farther strip).
import * as P from './_parallax_kit.mjs';
const { K, W, Sil, silStrip, airShaft, silSkulls, at, hash, hx, pn, bayer, TU, BN, Dp, Mi, Ir, Fl, Bz, Mb, St, Dt, Lp } = P;
// paint a rank into its own mask, then lay it over S (a nearer rank covers a farther one)
const rank = (S, fn) => { const T = new Sil(S.h); fn(T); for (let i = 0; i < T.m.length; i++) if (T.m[i]) S.m[i] = T.m[i]; };
const ragged = (S, y0, amp, v, sd) => { for (let x = 0; x < W; x++) { const b = Math.round(y0 + amp * pn(x, 0, 32, 1, sd) + 3 * pn(x, 0, 8, 1, sd + 1)); for (let y = 0; y < b; y++) S.set(x, y, v); } };
// rubble MOUNDS (never hills): heaps of fallen blocks along the floor, each a lumpy cone of block-sized steps, [cx, half-width, height]
const mounds = (S, list, v, sd) => { for (const [cx, hw, h] of list) { for (let x = Math.floor(cx - hw); x <= cx + hw; x++) { const u = Math.abs(x + 0.5 - cx) / hw, blk = Math.floor((x - cx + 512) / 6), top = S.h - Math.round((h * (1 - u) + 4 * (hash(blk, 1, sd) - 0.5) * (1 - u * 0.5)) / 3) * 3; for (let y = top; y < S.h; y++) S.set(x, y, v); }
  // a few squared blocks lying on the heap, tilted a step, their joints hollow
  for (let k = 0; k < Math.max(1, Math.round(hw / 14)); k++) { const bx = Math.round(cx - hw * 0.6 + hash(k, 2, sd) * hw * 1.2), bw = 8 + Math.floor(hash(k, 3, sd) * 6), u = Math.abs(bx + bw / 2 - cx) / hw, by = Math.round(S.h - h * (1 - u)) - 5; if (by > S.h - 6) continue;
    for (let i = 0; i < bw; i++) { const dy = Math.round(i * (hash(k, 4, sd) - 0.5) * 0.4); for (let j = 0; j < 6; j++) S.set(bx + i, by + j + dy, v); S.set(bx + i, by + 6 + dy, 4); } } } };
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
// 18: a far bell-cote of bone over a chapel arch: the chapel's rock front with its round-headed door, the bone cote on its roof with the bell in it, lower rock either side
const silBellcote = silStrip(240, (S, T, H) => {
  rank(S, (R) => { ragged(R, 30, 12, 2, 3); mounds(R, [[60, 50, 26], [150, 34, 18], [400, 56, 30], [490, 30, 16]], 2, 3); for (const x of [40, 470]) { R.rect(x - 16, H - 96, x + 16, H, 2); R.arch(x, H - 70, 10, H - 40, 0); } });
  rank(S, (R) => { const cx = 256, x0 = 176, x1 = 336, yr = 120; R.rect(x0, yr, x1, H, 1); R.poly([[x0 - 6, yr], [x1 + 6, yr], [x1 + 6, yr - 6], [x0 - 6, yr - 6]], 1); R.arch(cx, H - 50, 22, H, 4);
    // the cote: two bone piers, a lintel, a gable; the bell hung in the opening on its headstock
    R.rect(cx - 30, 40, cx - 18, yr - 6, 1); R.rect(cx + 18, 40, cx + 30, yr - 6, 1); R.rect(cx - 34, 34, cx + 34, 44, 1); R.poly([[cx - 34, 34], [cx, 14], [cx + 34, 34]], 1); for (const sg of [-1, 1]) { R.seg(cx, 14, cx + sg * 39, 36, 3, 1); R.rect(cx + sg * 39 - 2, 34, cx + sg * 39 + 2, 39, 1); }
    R.rect(cx - 4, 6, cx + 5, 14, 1); R.rect(cx - 3, 4, cx + 4, 6, 1); R.set(cx - 2, 9, 4); R.set(cx - 1, 9, 4); R.set(cx + 2, 9, 4); R.set(cx + 3, 9, 4); R.rect(cx - 18, 50, cx + 18, 54, 1);
    for (let j = 0; j < 22; j++) { const q = j / 21, hw = 7 + 2 * Math.sin(q * 2.6) + (q > 0.6 ? (q - 0.6) * 18 : 0); R.rect(cx - hw, 56 + j, cx + hw, 57 + j, 3); } R.rect(cx - 1, 78, cx + 2, 81, 3);
    for (let y = 46; y < yr - 6; y += 6) { R.set(cx - 24, y, 4); R.set(cx + 24, y + 3, 4); } for (let x = cx - 32; x < cx + 32; x += 6) { R.set(x, 38, 4); R.set(x + 2, 38, 4); } });
  rank(S, (R) => { R.rect(0, H - 6, W, H, 3); mounds(R, [[96, 40, 34], [410, 44, 38], [300, 18, 12]], 3, 9); });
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
  // a low crypt: SQUAT columns (shaft 2..3 diameters tall) with CUSHION capitals (a block rounded off underneath) and a slab abacus, low round arches between them,
  // and over every bay the two DIAGONAL RIBS of the groin vault crossing at its crown (hollow lines in the vault mass)
  const crypt = (R, pitch, off, spring, cw, top, v) => { const r = pitch / 2 - cw / 2 - 4; R.rect(0, 0, W, spring + 2, v);
    for (let x = off + pitch / 2; x < W + pitch * 2; x += pitch) R.arch(x, spring, r, H, 0);
    // the diagonal ribs: each springs from a capital and lands two capitals on, so neighbours cross over every bay's crown (a 2 px hollow line in the vault)
    for (let x = off - pitch * 2; x < W + pitch * 2; x += pitch) for (let t = 0; t <= 1; t += 0.004) { const xx = Math.round(x + t * pitch * 2), yy = Math.round(spring - 6 - (spring - 6 - top) * Math.sin(t * Math.PI)); if (yy < spring - 6 && !(Math.abs(((xx - off) % pitch + pitch) % pitch - pitch / 2) <= r + 1 && yy > spring - r - 3)) { R.set(xx, yy, 4); R.set(xx, yy + 1, 4); } }
    for (let x = off; x < W + pitch; x += pitch) { R.rect(x - cw / 2, spring + 8, x + cw / 2, H - 8, v); for (let j = 0; j < 10; j++) { const hw = cw / 2 + 6 - Math.max(0, j - 4) * 1.1; R.rect(x - hw, spring - 2 + j, x + hw, spring - 1 + j, v); } R.rect(x - cw / 2 - 8, spring - 5, x + cw / 2 + 8, spring - 2, v);
      R.rect(x - cw / 2 - 4, H - 8, x + cw / 2 + 4, H, v); R.rect(x - cw / 2 - 2, H - 11, x + cw / 2 + 2, H - 8, v); } };
  rank(S, (R) => crypt(R, 64, 32, H - 92, 12, 70, 2));
  rank(S, (R) => { crypt(R, 128, 0, H - 72, 24, 40, 1); R.rect(0, H - 4, W, H, 1); });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1], hollow: Dp[0] });
// 21: tufa pillars left standing in a quarried hall: waisted rock piers under the ragged roof, a rubble bank along the foot
const silPillars = silStrip(240, (S, T, H) => {
  // the quarrymen's piers: left standing as they cut the hall down in benches, so each is an HOURGLASS of stepped courses (6 px benches, each step's shadow a hollow
  // line), flat-headed under a roof cut level in two steps; spoil heaps on a level floor
  const pier = (R, cx, w, top, v, sd) => { const n = Math.ceil((H - top) / 6); for (let k = 0; k < n; k++) { const q = (k + 0.5) / n, waist = 1 - 0.36 * Math.sin(q * Math.PI), hw = Math.round((w / 2) * waist + (hash(k, 1, sd) - 0.5) * 2), y0 = top + k * 6;
      R.rect(cx - hw, y0, cx + hw, y0 + 6, v); if (k > 0 && k < n - 1) for (let x = cx - hw + 2; x < cx + hw - 2; x++) if (hash(x >> 2, k, sd) > 0.4) R.set(x, y0, 4); } };
  rank(S, (R) => { R.rect(0, 0, W, 30, 2); for (let x = 0; x < W; x++) if (Math.floor(x / 64) % 2) R.set(x, 30, 2), R.set(x, 31, 2); for (const [x, w] of [[32, 30], [160, 30], [288, 30], [416, 30]]) pier(R, x, w, 30, 2, x); R.rect(0, H - 14, W, H, 2); });
  rank(S, (R) => { R.rect(0, 0, W, 16, 1); for (let x = 0; x < W; x++) if (Math.floor((x + 40) / 128) % 2) for (let y = 16; y < 20; y++) R.set(x, y, 1); for (const [x, w] of [[96, 50], [352, 56]]) pier(R, x, w, 16, 1, x + 3); R.rect(0, H - 6, W, H, 1); });
  rank(S, (R) => { R.rect(0, H - 4, W, H, 3); mounds(R, [[220, 30, 16], [470, 22, 12], [20, 16, 9]], 3, 8); });
}, { base: Dt[1], base2: Lp[2], base3: Dp[1], rimT: St[3], rimT2: K.Fc[1] });
// 22: a high grate letting the moon in: a cliff of rock with a barred opening high up, the cold light falling from it in bands, a rubble bank below
const silGrate = silStrip(240, (S, T, H) => {
  rank(S, (R) => { ragged(R, 34, 12, 2, 5); mounds(R, [[70, 60, 30], [180, 40, 20], [520, 50, 26]], 2, 5); });
  rank(S, (R) => { R.poly([[230, H], [236, 20], [250, 0], [470, 0], [470, 30], [476, H]], 1); ragged(R, 16, 8, 1, 6); for (let y = 40; y < 84; y++) for (let x = 300; x < 344; x++) R.set(x, y, 0); R.ridge(H - 12, 8, 1, 5); });
  rank(S, (R) => { R.rect(0, H - 5, W, H, 3); mounds(R, [[120, 36, 22], [330, 60, 30], [450, 28, 14]], 3, 11); });
  return (T) => { for (let y = 40; y < 84; y++) for (let x = 300; x < 344; x++) { const q = (y - 40) / 44; T.px(x, y, q < 0.35 ? (x > 326 ? Mb[4] : Mb[3]) : q < 0.7 ? Mb[2] : Mb[1]); } for (let x = 302; x < 344; x += 6) for (let y = 40; y < 84; y++) { T.px(x, y, Ir[1]); T.px(x + 1, y, Ir[0]); } for (const y of [52, 70]) for (let x = 300; x < 344; x++) T.px(x, y, Ir[2]);
    for (let x = 298; x < 346; x++) T.px(x, 84, Dt[0]); const A = new Uint8Array(W * H); for (let i = 0; i < A.length; i++) A[i] = T.d[i] >>> 24 ? 1 : 0;
    K.shaft(T, 322, 85, H - 10, 22, { slant: 0.55, k: 0.9 }); airShaft(T, 322, 85, H - 10, 22, { seed: 9, slant: 0.55, motes: 6 }); };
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

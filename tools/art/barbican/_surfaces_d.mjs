// Barbican surfaces, part D: floors.
//  bb_gate_flags_ruts (128) | bb_toll_cinders | bb_wallwalk_flags_gutter | bb_fan_setts | bb_guardroom_boots | bb_iron_grate_walk | bb_earth_straw | bb_winch_slate_trough (128)
import { P, G, idx, hash, lift, cloud, SN, DP, IR, EA, WD, BK, SK, mkI, dressed, soot, tint, chip, rect, fit, rivet, rust, bar, board, blot, wrap } from './_surfaces_kit.mjs';

export const PART_D = [
  // 17. gate flags: big flags 16 high laid in long rows, two wheel-ruts (a track 48 apart) worn across them, a lit lip below each rut where the tyre threw the stone up
  { k: 'bb_gate_flags_ruts', title: 'Gate flags worn into two cart-wheel ruts', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SN, 2), F = cloud(101, S, 7, 5);
    for (let r = 0; r < 8; r++) { const w = fit(S, [24, 40, 32, 24], r * 3 + 1); let x = -((r * 19) % 23);
      w.forEach((ww, n) => { dressed(im, x, r * 16, ww, 16, SN, 3 + (hash(n, r, 5) - 0.5) * 1.5 + (F(x, r * 16) > 0.45 ? 0.6 : F(x, r * 16) < -0.45 ? -0.6 : 0), { face: 0.2, cutR: hash(n, r, 6) < 0.2, cut: 3 }); x += ww; }); }
    for (const y0 of [28, 76]) for (let x = 0; x < S; x++) { // 7 px rut: dark lip above, deepest in the middle, a lit rim at the foot
      const w = Math.round(Math.sin(x * 0.12 + y0) * 0.6);
      for (let j = 0; j < 8; j++) lift(im, x, y0 + j + w, [-1, -2, -2.6, -2.6, -2, -0.6, 1.6, 1.2][j]); }
    for (const [x, y] of [[20, 4], [90, 100], [58, 60]]) chip(im, x, y, 4, 3, SN, 0.4);
    return im;
  } },
  // 18. trodden toll-yard cinders: dark earth and clinker, ash drifts in the lee of the traffic, short wheel-lines
  { k: 'bb_toll_cinders', title: 'Trodden toll-yard cinders and ash', kind: 'floor', paint() {
    const S = 64, im = mkI(S, EA, 1), F = cloud(103, S, 7, 5), G2 = cloud(104, S, 9, 6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 2 + (F(x, y) > 0.3 ? 0.6 : F(x, y) < -0.35 ? -0.5 : 0) + (G2(x, y) > 0.55 ? 0.6 : 0)));
    // clinkers: 3 x 2 to 5 x 3 lumps, dark with a lit edge; ash pockets: paler 5 x 3 patches
    for (let k = 0; k < 22; k++) { const x = Math.floor(hash(k, 1, 9) * S), y = Math.floor(hash(k, 2, 9) * S), w = 3 + (k % 3), h = 2 + (k % 2), ash = k % 4 === 0;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(ash ? SN : EA, ash ? 3.2 - (j === h - 1 ? 0.8 : 0) : 0.8 + (j === 0 ? 1.4 : 0) + (i === w - 1 ? 0.6 : 0))); }
    for (const y of [14, 46]) for (let x = 0; x < S; x++) lift(im, x, y + Math.round(Math.sin(x * 0.2) * 1), -0.8);
    return im;
  } },
  // 19. wall-walk flagging: flags 16 high, a 8 px drain gutter along the back (lit lip, dark channel with a damp glint, lit lip) and a scupper hole through the kerb
  { k: 'bb_wallwalk_flags_gutter', title: 'Wall-walk flags with a drain gutter and scupper', kind: 'floor', paint() {
    const S = 64, im = mkI(S, SN, 2), F = cloud(107, S, 6, 4);
    const rowsY = [[0, 16], [16, 16], [32, 8], [40, 12], [52, 12]];
    rowsY.forEach(([y, h], r) => { if (r === 2) return; const w = fit(S, [20, 24, 16, 28], r * 5 + 2); let x = -((r * 13) % 17); w.forEach((ww, n) => { dressed(im, x, y, ww, h, SN, 3.2 + (hash(n, r, 3) - 0.5) * 0.9 + (F(x, y) > 0.45 ? 0.4 : 0), { face: 0.2 }); x += ww; }); });
    // the gutter y 32..39: kerb lip, channel, far lip
    for (let x = 0; x < S; x++) for (let j = 0; j < 8; j++) { const t = [4.6, 3.4, 1, 0.4, 0.8, 1.4, 3, 1.2][j] + (j === 4 && (x % 12 < 4) ? 1 : 0); P(im, x, 32 + j, idx(j === 4 || j === 3 ? DP : SN, j === 4 || j === 3 ? t - 0.2 : t)); }
    // the scupper: a square hole through the lip, a rusty stain below
    rect(im, 40, 32, 8, 8, (i, j) => idx(DP, j < 2 ? 0 : 0.6)); for (let j = 0; j < 6; j++) { P(im, 39, 32 + j, idx(SN, 1)); P(im, 48, 32 + j, idx(SN, 5)); }
    rust(im, 42, 40, 10, 3);
    return im;
  } },
  // 20. fan setts: granite setts laid in overlapping fans (scales of concentric arcs), the gate mouth's pattern; each sett 4 deep, mortar dark
  { k: 'bb_fan_setts', title: 'Granite setts laid in overlapping fans', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SN, 0), Rr = 20, DX = 32, DY = 16;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { // each pixel belongs to the lowest scale (disc R 12, centres 16 across and 8 down, alternate rows half a fan over) that covers it
      let done = false;
      for (let k = Math.floor((y + Rr - 8) / DY); k >= Math.floor((y - Rr - 8) / DY) && !done; k--) { const cy = k * DY + 8, off = ((k % 2) + 2) % 2 * (DX / 2); let best = null;
        for (let c = Math.floor((x - off) / DX) - 1; c <= Math.floor((x - off) / DX) + 1; c++) { const cx = c * DX + off + 8, r = Math.hypot(x - cx + 0.5, y - cy + 0.5); if (r <= Rr && (!best || r < best.r)) best = { r, cx, c }; }
        if (!best) continue; done = true;
        const { r, cx, c } = best, ring = Math.floor((Rr - r) / 5), fr = (Rr - r) % 5, arc = (Math.atan2(y - cy + 0.5, x - cx + 0.5) + Math.PI) * r, seg = Math.floor(arc / 8), sf = arc % 8, kk = ((k % 8) + 8) % 8, cc = ((c % 4) + 4) % 4;
        let t = 3.2 + (hash(ring + kk * 3, seg + cc * 7, 5) - 0.5) * 1.1;
        if (fr < 1 || sf < 1) t = 0.6; else if (fr > 3.6) t += 0.5;
        if (y - cy > 4 && fr >= 1) t -= 0.5;
        P(im, x, y, idx(SN, t)); }
    }
    return im;
  } },
  // 21. guardroom boards: planks 8 high in long runs, polished pale where boots turn, scuffs 5 to 7 px, a dark ring where a stool stands and a nailed repair
  { k: 'bb_guardroom_boots', title: 'Guardroom planks scuffed by boots', kind: 'floor', paint() {
    const S = 64, im = mkI(S, WD, 2);
    for (let r = 0; r < 8; r++) { const w = fit(S, [40, 56, 32, 64], r * 4 + 3); let x = -((r * 21) % 29); w.forEach((ww, n) => { board(im, x, r * 8, ww, 8, WD, 2.1 + (hash(n, r, 5) - 0.5) * 0.7, { seed: 110 + r * 3 + n }); x += ww; }); }
    for (const [x, y, l] of [[6, 11, 6], [30, 3, 7], [44, 27, 6], [12, 36, 5], [52, 51, 7], [24, 59, 6]]) for (let i = 0; i < l; i++) { lift(im, x + i, y, 1.4); lift(im, x + i + 1, y + 1, -0.8); }
    // a pale polished patch before the door, a darker one under a stool leg's ring
    for (let y = 18; y < 24; y++) for (let x = 20; x < 36; x++) lift(im, x, y, 0.7);
    for (let a = 0; a < 20; a++) { const t = (a / 20) * 6.2832; P(im, 50 + Math.cos(t) * 4, 40 + Math.sin(t) * 3, idx(WD, 1)); }
    return im;
  } },
  // 22. an iron-grate walk over a pit: flat bars 4 tall lying along the walk, tied by cross-straps, the dark shaft below with the far wall just visible
  { k: 'bb_iron_grate_walk', title: 'Iron grate over a pit', kind: 'floor', paint() {
    const S = 64, im = mkI(S, DP, 0);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DP, 0.4 + (((x >> 4) + (y >> 3)) % 2 ? 0.6 : 0)));
    for (let y0 = 0; y0 < S; y0 += 8) bar(im, 0, y0, S, 5, false, IR, 3.2); // five of eight rows iron, three dark
    for (let x0 = 6; x0 < S; x0 += 16) for (let y = 0; y < S; y++) { P(im, x0, y, idx(IR, 2)); P(im, x0 + 1, y, idx(IR, 3.4)); P(im, x0 + 2, y, idx(IR, 4.2)); P(im, x0 + 3, y, idx(IR, 1.6)); }
    for (let x0 = 6; x0 < S; x0 += 16) for (let y0 = 1; y0 < S; y0 += 8) rivet(im, x0 + 1, y0 + 1, IR, 5);
    for (const [x, y] of [[20, 8], [52, 40], [4, 48]]) rust(im, x, y, 6, 2);
    return im;
  } },
  // 23. packed earth under straw: stamped dark earth, straws laid 5 to 8 px long in loose crossing groups, a drag-line where a barrow went
  { k: 'bb_earth_straw', title: 'Packed earth with strewn straw', kind: 'floor', paint() {
    const S = 64, im = mkI(S, EA, 2), F = cloud(113, S, 6, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(EA, 2.2 + (F(x, y) > 0.45 ? 0.5 : F(x, y) < -0.45 ? -0.4 : 0)));
    for (let k = 0; k < 16; k++) { const x = Math.floor(hash(k, 4, 8) * S), y = Math.floor(hash(k, 5, 8) * S), l = 5 + (k % 4), sl = (k % 3) - 1;
      for (let i = 0; i < l; i++) { const yy = y + Math.round((i * sl) / 3); P(im, x + i, yy, idx(WD, 3.8 + (i === l - 1 ? 0.6 : 0))); P(im, x + i, yy + 1, idx(WD, 1.6)); } }
    for (let x = 0; x < S; x++) { lift(im, x, 30 + Math.round(Math.sin(x * 0.18) * 1.4), -0.8); lift(im, x, 31 + Math.round(Math.sin(x * 0.18) * 1.4), -0.5); }
    return im;
  } },
  // 24. winch-house slate: large slate flags 32 x 16, a shallow trough worn across them where the rope ran back and forth, its floor scored with strand marks
  { k: 'bb_winch_slate_trough', title: 'Slate flags with a rope-worn trough', kind: 'floor', paint() {
    const S = 128, im = mkI(S, SN, 3), F = cloud(117, S, 7, 5);
    for (let r = 0; r < 8; r++) { const w = fit(S, [32, 48, 24, 24], r * 5 + 2); let x = -((r * 27) % 31); w.forEach((ww, n) => { dressed(im, x, r * 16, ww, 16, SN, 3.2 + (hash(n, r, 5) - 0.5) * 0.8 + (F(x, r * 16) > 0.45 ? 0.4 : 0), { face: 0.2, m: 0.5 }); x += ww; }); }
    // the trough: 18 px wide band, a dark shoulder, a paler dished floor, a lit far lip; the wear is wavy
    for (let x = 0; x < S; x++) { const o = Math.round(Math.sin(x * 0.05) * 2); for (let j = 0; j < 18; j++) lift(im, x, 52 + j + o, [-1, -1.6, -1.2, 0, 0.5, 0.8, 0.9, 1, 1, 1, 0.9, 0.8, 0.6, 0.2, -0.4, -1, -0.8, 1][j]); }
    for (let k = 0; k < 13; k++) { const x = (k * 10 + 3) % S, y = 56 + (k % 3) * 4; for (let i = 0; i < 6; i++) lift(im, x + i, y + (i >> 1), -1.2); } // strand scores: short slanting runs
    return im;
  } },
];

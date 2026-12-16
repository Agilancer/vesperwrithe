// Thorn Conservatory bgobj, part C (roster in `_bgobj_a.mjs`): the orchid house, the thorn arch, the bell-house, the cold-frame terrace.
import * as K from './_bgobj_kit.mjs';
const { mk, Cv, brick, glazing, night, barH, barV, rib, tube, bez, qbez, cane, briarMass, nettles, dwarf, darken, comp, gableHouse, blind, cresting, bellHouse, coldFrames, fern, flake, footRust, louvre,
  at, hash, pmod, lit, shade, PI, IR, Dp, DR, DW, GL, AL, WD, FS, E, Z } = K;

// a WARDIAN CASE on its stand, as a dark shape behind glass: a glazed box with a ridged lid on four turned legs (the plants dim inside)
function wardian(T, x, yb, w, h) { const lt = yb - 26; for (const lx of [x + 2, x + w - 4]) for (let y = lt; y < yb; y++) { T.px(lx, y, E.bark[2]); T.px(lx + 1, y, E.bark[3]); } T.rect(x, lt - 3, w, 3, E.bark[3]);
  T.rect(x + 1, lt - 3 - h, w - 2, h, E.leaf[2]); for (let i = x + 1; i < x + w - 1; i += 6) T.vline(i, lt - 3 - h, lt - 4, E.bark[3]); T.poly([[x, lt - 3 - h], [x + w / 2, lt - 3 - h - 8], [x + w, lt - 3 - h]], E.bark[3]);
  for (let i = 0; i < 4; i++) T.rect(x + 3 + i * (w - 8) / 3, lt - 9, 3, 6, E.leaf[1]); }

export const ITEMS = [
  { k: 'cvb_orchid_house', title: 'The orchid house: a long low span house, its roof under slatted lath blinds rolled to different depths, Wardian cases inside, a glazed porch', paint: () => mk(384, 176, (T, W, H) => { const yb = H - 1, x0 = 8, x1 = W - 8, ey = yb - 70, ry = yb - 136, dh = 18;
    // the eave wall and the roof band (the slope runs away: its laps close), the house's insides dark behind the glass
    const inside = (x, y) => x >= x0 && x < x1 && y >= ry && y < yb - dh; night(T, x0, ry, x1, yb - dh, { top: 1.5, bot: 2.4, hard: true });
    const tmp = new Cv(W, H); for (let x = x0 + 16; x < x1 - 40; x += 46) wardian(tmp, x, yb - dh, 30, 16); for (let x = x0; x < x1; x++) tmp.px(x, yb - dh - 26, E.bark[3]);
    for (let x = x0 + 40; x < x1 - 30; x += 58) { for (let y = ry + 4; y < ey + 4; y++) tmp.px(x, y, E.bark[2]); for (let j = 0; j < 8; j++) tmp.hline(x - 5 + Math.abs(j - 4) * 0, x + 5, ey + 4 + j, j % 2 ? E.bark[2] : E.bark[3]); for (const d of [-6, -3, 2, 5]) for (let j = 0; j < 9; j++) tmp.px(x + d + (j > 4 ? Math.sign(d) : 0), ey + 12 + j, E.leaf[1]); }
    comp(T, tmp);
    const xs = []; for (let x = x0; x < x1; x += 16) xs.push(x);
    glazing(T, x0, ry, x1, yb - dh, { xs, ys: [ey - 4], bw: 3, th: 6, lap: 14, seed: 71, inside, smash: 0.04, fog: (x, y) => (y < ey ? 1 : 1.4) });
    for (let y = ry + 6; y < ey - 4; y += 6) for (let x = x0; x < x1; x++) if (pmod(x - x0, 16) > 2) T.px(x, y, GL[1]);
    // the blinds: one per bay of 64, rolled down from the ridge to different depths, the roller at the foot of each
    for (let b = 0, x = x0 + 2; x + 60 <= x1; x += 64, b++) { const d = [0.8, 0.35, 1, 0.55, 0.15, 0.9][b % 6], y1 = Math.round(ry + 4 + (ey - 12 - ry) * d); if (y1 > ry + 7) blind(T, x, x + 60, ry + 3, y1, { seed: b + 3 }); }
    barH(T, x0 - 3, ry - 2, x1 + 3, ry + 3, { hi: true, seed: 72 }); cresting(T, x0, x1, ry - 3, { h: 6 }); for (const vx of [x0 + 90, x1 - 120]) { T.rect(vx, ry - 12, 18, 9, IR[2]); louvre(T, vx + 2, ry - 11, vx + 16, ry - 4, { p: 3 }); T.rect(vx - 2, ry - 14, 22, 2, PI[3]); }
    // the gutter and the dwarf wall
    barH(T, x0 - 4, ey - 6, x1 + 4, ey, { hi: true, seed: 73 }); for (let x = x0 - 4; x < x1 + 4; x++) T.px(x, ey, IR[1]); dwarf(T, x0 - 1, x1 + 1, yb, dh, { seed: 74 });
    // the porch: a small glazed gable standing forward, its door frame
    gableHouse(T, 300, yb, 58, 84, 28, { seed: 75, p: 14 }); nettles(T, x0 + 4, x0 + 60, yb, { h: 24, seed: 76 }); briarMass(T, x1 - 34, x1 + 6, yb, { h: 40, seed: 77, n: 3 }); }) },
  { k: 'cvb_thorn_arch', title: 'The thorn arch: an iron hoop pergola end-on, choked in briar, the tunnel dark through it', paint: () => mk(204, 214, (T, W, H) => { const yb = H - 1, cx = 100, hw = 32, sy = yb - 96;
    // the tunnel's dark, a faint far end
    for (let y = sy - hw; y < yb; y++) for (let x = cx - hw; x < cx + hw; x++) { if (y < sy && Math.hypot(x + 0.5 - cx, y + 0.5 - sy) > hw) continue; T.px(x, y, y > yb - 10 ? Dp[1] : Dp[0]); }
    for (let y = sy - 12; y < yb - 6; y++) for (let x = cx - 12; x < cx + 12; x++) { if (y < sy && Math.hypot(x + 0.5 - cx, y + 0.5 - sy) > 12) continue; T.px(x, y, at(GL, y > yb - 30 ? 2 : 1)); }
    const back = new Cv(W, H); briarMass(back, cx - hw, cx + hw, yb - 6, { h: 34, seed: 31, n: 5, w: 3 }); darken(back, 2); comp(T, back);
    // the hoop: two cast-iron uprights and the semicircle over them (a second hoop's arc showing behind it, darker)
    for (const s of [-1, 1]) barV(T, cx + s * (hw + 3) - (s > 0 ? 1 : 4), sy, cx + s * (hw + 3) + (s > 0 ? 4 : 1), yb, { hi: s > 0, seed: 3 + s });
    const P = []; for (let k = 0; k <= 30; k++) { const a = Math.PI + (k / 30) * Math.PI; P.push([cx + Math.cos(a) * (hw + 1.5), sy + Math.sin(a) * (hw + 1.5)]); } rib(T, P, 5);
    for (const s of [-1, 1]) { const x = cx + s * (hw + 3); T.rect(x - 5, yb - 4, 10, 4, at(DR, 2)); T.hline(x - 5, x + 4, yb - 4, DR[3]); }
    // the briar: a mound over the top, canes spiralling up both uprights, a fall of canes over the sides, hips, nothing hanging into the passage under 90
    for (const s of [-1, 1]) { const ux = cx + s * (hw + 3), Pts = []; for (let y = yb - 2; y > sy - 10; y -= 3) Pts.push([ux + 6 * Math.sin((yb - y) / 9 + (s > 0 ? 1 : 0)), y]); cane(T, Pts, { w0: 4.5, w1: 2.2, seed: 40 + s, leaves: 6, hips: 1, kink: 0 }); }
    briarMass(T, 0, 54, yb, { h: 110, seed: 33, n: 5, w: 4.5 }); briarMass(T, W - 52, W, yb, { h: 100, seed: 35, n: 5, w: 4.5 });
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.1), x = cx + Math.cos(a) * hw, y = sy + Math.sin(a) * hw, d = i < 4 ? -1 : i > 4 ? 1 : (i % 2 ? 1 : -1);
      cane(T, bez([x, y + 4], [x + d * 10, y - 30 - (i % 3) * 8], [x + d * 34, y - 30], [x + d * 54, y + 14 + (i % 2) * 20]), { w0: 4.5, w1: 1.2, seed: 50 + i, leaves: 5, hips: i % 3 === 0 ? 1 : 0 }); }
    for (const s of [-1, 1]) cane(T, bez([cx + s * 10, sy - hw - 2], [cx + s * 22, sy - hw + 8], [cx + s * 24, sy - 14], [cx + s * 22, yb - 104]), { w0: 2.6, w1: 1.1, seed: 70 + s, leaves: 2 }); }) },
  { k: 'cvb_bell_house', title: 'The bell-house: a glazed ventilating tower, its louvres, the frost bell in the open cote under an ogee cap, a vane into the wind', paint: () => mk(118, 310, (T, W, H) => { bellHouse(T, W / 2, H - 1, { w: 94, s1: 100, s2: 62 });
    cane(T, bez([14, H - 2], [6, H - 60], [24, H - 98], [10, H - 126]), { w0: 4, w1: 1.3, seed: 81, leaves: 5, hips: 1 }); cane(T, bez([10, H - 2], [30, H - 30], [20, H - 60], [34, H - 74]), { w0: 3, w1: 1.1, seed: 83, leaves: 3 }); }) },
  { k: 'cvb_cold_frames', title: 'The cold-frame terrace: three tiers of frames on brick kerbs, a flight up the middle, lights shut, slid down, smashed and gone to nettles', paint: () => mk(324, 152, (T, W, H) => { const yb = H - 1, sx = 146, sw = 34, tier = 45;
    for (let t = 2; t >= 0; t--) { const by = yb - t * tier;
      // the retaining wall under this tier (tiers 1, 2), its coping
      if (t > 0) { brick(T, 4, by - 1, W - 4, by + 18, { yb: by + 18, seed: 90 + t, damp: 4, blue: [[by - 1, by + 3]] }); for (let x = 3; x < W - 3; x++) { T.px(x, by - 2, DR[3]); T.px(x, by - 1, DR[1]); } }
      // the frames either side of the flight
      for (const [a, b2] of [[8, sx - 4], [sx + sw + 4, W - 8]]) coldFrames(T, a, a + Math.floor((b2 - a) / 32) * 32, by, { lw: 32, fh: 14, kh: 8, seed: 100 + t * 7 + a, states: [['shut', 'down', 'smash', 'shut'], ['gone', 'shut', 'shut', 'down'], ['shut', 'smash', 'gone', 'shut']][t] }); }
    // the flight up the middle: stone treads, each nosing lit, cheek walls of brick either side
    for (let y = yb - 2 * tier - 27; y < yb; y++) { const j = pmod(yb - 1 - y, 7); for (let x = sx; x < sx + sw; x++) T.px(x, y, at(DR, j === 6 ? 3 : j === 5 ? 2 : j === 0 ? 0 : 1)); }
    for (const cx2 of [sx - 4, sx + sw]) { brick(T, cx2, yb - 2 * tier - 30, cx2 + 4, yb, { yb, seed: cx2 }); for (let y = yb - 2 * tier - 31; y < yb; y += 45) T.hline(cx2 - 1, cx2 + 4, y, DR[3]); }
    briarMass(T, W - 70, W - 2, yb - 2 * tier - 27, { h: 30, seed: 107, n: 4, w: 3 }); nettles(T, 8, 60, yb - 2 * tier - 27, { h: 18, seed: 108, dim: 1 });
    cane(T, bez([W - 30, yb], [W - 50, yb - 40], [W - 70, yb - 50], [W - 90, yb - 36]), { w0: 3.5, w1: 1.2, seed: 109, leaves: 3, hips: 1 }); }) },
];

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
    // the briar, GROWN: stools at the hoop's feet and in the thickets either side; the old canes climb the uprights, arch over the hoop and droop on the far side
    // (crossing each other over the crown), young ones whip up straighter, laterals break from the old wood; no tip hangs into the passage under 90
    const pass = (x, y) => Math.abs(x + 0.5 - cx) < hw - 2 && y > yb - 92, keep = (P) => { const out = []; for (const p of P) { if (pass(p[0], p[1]) || p[1] > yb) break; out.push(p); } return out; };
    for (const [x, sd, a0, L, turn, w] of [[cx - hw - 6, 41, -1.5, 200, 2.4, 3.6], [cx - hw - 1, 42, -1.58, 170, 2.1, 3], [cx - hw - 11, 43, -1.25, 150, 2.6, 2.6], [cx - hw - 3, 47, -1.5, 120, 1.4, 2.4],
      [cx + hw + 6, 44, -1.64, 205, -2.4, 3.6], [cx + hw + 1, 45, -1.56, 160, -2.0, 3], [cx + hw + 10, 46, -1.9, 140, -2.5, 2.6], [cx + hw + 4, 48, -1.65, 118, -1.3, 2.4]]) {
      const P = keep(K.canePath(x, yb - 1, L, a0, { seed: sd, turn: Math.abs(turn), dir: turn > 0 ? 1 : -1, wander: 0.07 })); if (P.length > 6) K.briar(T, P, { w0: w, w1: 1, seed: sd, leaves: 6, leaf: 5, hips: sd % 3 === 0 ? 1 : 0, laterals: 2, keep }); }
    for (const [x, sd, h, lean, n] of [[18, 51, 96, 0.2, 5], [44, 52, 70, -0.1, 3], [W - 20, 53, 90, -0.25, 5], [W - 46, 54, 64, 0.15, 3]]) K.briarCrown(T, x, yb, { n, h, seed: sd, lean, w: 3, leaves: 3, spread: 1.4, laterals: 1, keep });
    // the mound over the crown: canes broken out from the old wood up on the hoop, arching outward and hanging down outside it (the back ones a step dimmer)
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.12 + 0.76 * i / 8) + (hash(i, 1, 57) - 0.5) * 0.12, x = cx + Math.cos(a) * (hw + 3), y = sy + Math.sin(a) * (hw + 3), out = Math.cos(a) >= 0 ? 1 : -1;
      const P = keep(K.canePath(x, y, 50 + hash(i, 2, 57) * 50, a + out * 0.25 - (out > 0 ? 0 : 0), { seed: 60 + i, turn: 1.6 + hash(i, 3, 57) * 0.9, dir: out })); K.briar(T, P, { w0: 2.8 - (i % 3) * 0.4, w1: 1, seed: 60 + i, leaves: 3, leaf: 5, dim: i % 3 === 1 ? 1 : 0, hips: i === 4 ? 1 : 0 }); }
    // a young cane over the crown, its tip hanging down the outside of the hoop
    K.briar(T, keep(K.canePath(cx - 4, sy - hw - 1, 64, -0.35, { seed: 55, turn: 1.6, dir: 1 })), { w0: 2, w1: 1, seed: 55, leaves: 2 }); }) },
  { k: 'cvb_bell_house', title: 'The bell-house: a glazed ventilating tower, its louvres, the frost bell in the open cote under an ogee cap, a vane into the wind', paint: () => mk(118, 310, (T, W, H) => { bellHouse(T, W / 2, H - 1, { w: 94, s1: 100, s2: 62 });
    cane(T, bez([14, H - 2], [6, H - 60], [24, H - 98], [10, H - 126]), { w0: 4, w1: 1.3, seed: 81, leaves: 5, hips: 1 }); cane(T, bez([10, H - 2], [30, H - 30], [20, H - 60], [34, H - 74]), { w0: 3, w1: 1.1, seed: 83, leaves: 3 }); }) },
  { k: 'cvb_cold_frames', title: 'The cold-frame terrace: three tiers of frames on brick kerbs, a switchback stair up the side, lights shut, slid down, smashed and gone to nettles', paint: () => mk(324, 156, (T, W, H) => { const yb = H - 1, gx0 = 124, gx1 = 202, tier = 45;
    // the stair well between the frames: the terrace's back wall in brick, a step darker
    { const B = new Cv(W, H); brick(B, gx0, yb - 2 * tier - 2, gx1, yb, { yb, seed: 88, damp: 4 }); darken(B, 1); comp(T, B); }
    for (let t = 2; t >= 0; t--) { const by = yb - t * tier;
      // the retaining wall under this tier (tiers 1, 2), its coping
      if (t > 0) { brick(T, 4, by - 1, W - 4, by + 18, { yb: by + 18, seed: 90 + t, damp: 4, blue: [[by - 1, by + 3]] }); for (let x = 3; x < W - 3; x++) { T.px(x, by - 2, DR[3]); T.px(x, by - 1, DR[1]); } }
      // the frames either side of the stair
      for (const [a, b2] of [[8, gx0 - 2], [gx1 + 2, W - 8]]) { const n = Math.floor((b2 - a) / 32); coldFrames(T, a, a + n * 32, by, { lw: 32, fh: 14, kh: 8, seed: 100 + t * 7 + a, states: [['shut', 'down', 'smash', 'shut'], ['gone', 'shut', 'shut', 'down'], ['shut', 'smash', 'gone', 'shut']][t] }); } }
    // the STAIR, side-on: a flight up from the path to the first terrace rising to the right, a landing, and a flight back up to the second rising to the
    // left; each a solid brick string under stone treads (a lit nosing proud of a dark riser), an iron rail on balusters following the pitch, newels at the ends
    const flight = (x0, y0, n, dir, rs, tr) => { for (let i = 0; i < n; i++) { const top = y0 - Math.round((i + 1) * rs), xa = dir > 0 ? x0 + i * tr : x0 - (i + 1) * tr;
        { const B = new Cv(W, H); brick(B, xa, top + 3, xa + tr, y0, { yb: y0, seed: 120 + i + x0, b: -1 }); comp(T, B); }
        for (let x = xa - (dir > 0 ? 1 : 0); x < xa + tr + (dir < 0 ? 1 : 0); x++) { T.px(x, top, at(DR, 3)); T.px(x, top + 1, at(DR, 2)); T.px(x, top + 2, at(DR, 1)); }
        const rx = dir > 0 ? xa : xa + tr - 1; for (let y = top + 3; y < top + Math.round(rs) + 3 && y < y0; y++) T.px(rx, y, DR[0]); }
      // the STRING: a stone band 5 px deep along the pitch under the steps (its lit top edge, its face, a shadow line under it)
      const run = n * tr, xs0 = dir > 0 ? x0 : x0 - run; for (let x = xs0; x < xs0 + run; x++) { const u = dir > 0 ? (x - x0) / run : (x0 - x) / run, yl = Math.round(y0 - u * n * rs + 2); for (let j = 0; j < 6; j++) { const y = yl + j; if (y >= y0) break; T.px(x, y, j === 0 ? DR[3] : j < 4 ? DR[2] : j === 4 ? DR[1] : DR[0]); } }
      const r0 = [dir > 0 ? x0 + tr * 0.5 : x0 - tr * 0.5, y0 - rs - 26], r1 = [dir > 0 ? x0 + (n - 0.5) * tr : x0 - (n - 0.5) * tr, y0 - n * rs - 26];
      for (let i = 0; i < n; i += 2) { const bx = Math.round(dir > 0 ? x0 + (i + 0.5) * tr : x0 - (i + 0.5) * tr), ty = y0 - Math.round((i + 1) * rs), ry2 = Math.round(r0[1] + (r1[1] - r0[1]) * (i / Math.max(1, n - 1))); T.vline(bx, ry2 + 2, ty - 1, IR[2]); }
      K.line(T, r0[0], r0[1], r1[0], r1[1], IR[3]); K.line(T, r0[0], r0[1] + 1, r1[0], r1[1] + 1, IR[1]);
      for (const [nx, ny, fy] of [[r0[0], r0[1], y0 - Math.round(rs)], [r1[0], r1[1], y0 - Math.round(n * rs)]]) { T.rect(Math.round(nx) - 1, Math.round(ny) - 3, 3, fy - Math.round(ny) + 3, IR[2]); T.vline(Math.round(nx) + 1, Math.round(ny) - 3, fy - 1, IR[3]); T.rect(Math.round(nx) - 2, Math.round(ny) - 5, 5, 2, IR[3]); } };
    flight(gx0 + 6, yb, 6, 1, tier / 6, 10);
    for (let x = gx0 + 66; x < gx1; x++) { T.px(x, yb - tier, at(DR, 3)); T.px(x, yb - tier + 1, at(DR, 2)); T.px(x, yb - tier + 2, at(DR, 1)); }
    flight(gx1 - 6, yb - tier, 6, -1, tier / 6, 10);
    for (let x = gx0 - 4; x < gx1 - 66; x++) { T.px(x, yb - 2 * tier, at(DR, 3)); T.px(x, yb - 2 * tier + 1, at(DR, 2)); T.px(x, yb - 2 * tier + 2, at(DR, 1)); }
    K.briarCrown(T, W - 30, yb - 2 * tier - 27, { n: 4, h: 30, seed: 107, w: 2.6, leaves: 2, lean: -0.2 }); nettles(T, 8, 60, yb - 2 * tier - 27, { h: 18, seed: 108, dim: 1 });
    K.briarCrown(T, W - 14, yb, { n: 3, h: 46, seed: 109, w: 3, leaves: 3, lean: -0.4 }); }) },
];

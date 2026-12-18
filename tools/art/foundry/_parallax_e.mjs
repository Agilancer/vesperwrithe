// The Foundry's parallax, part E (the roster is at the top of `_parallax_a.mjs`): the far ones. The great casting hall seen deep across (its stone
// diaphragm arches), the night over the works; the roofs with their louvre lanterns (mid silhouette).
import * as P from './_parallax_kit.mjs';
import { HERO as HE } from '../palette.mjs';
const { K, W, room, floorBand, silStrip, TIER, silFoot, MS, LIT, ell, night, cloudBank, at, cl, hash, hx, pn, pf, Dp, St, Sk, Cd, FB, ML, SA, BZ, IR, OK, Fs } = P;

// ---- 15 the far hall: the great casting hall seen deep across, in its dark ----------------------------------------------------------------------------
// three stone diaphragm arches of unequal span on tall ashlar piers carry the roof (their voussoirs long and short), the far wall beyond them lost in the
// dark with two high vents; under them, far and dim, a crane bridge on its runway, a furnace mouth (a dull red-brown), bells stood on the floor
const farHall = room(192, (c, H) => { const yf = H - 4;
  c.layer(0.62, (B) => { for (let y = 0; y < yf; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Dp, 1.2 + (pf(x, y, 61) - 0.5) * 0.8 + (y > yf - 50 ? 0.4 : 0)));
    for (const x of [96, 360]) K.vent(B, x, 18, 18, 26, { night: Sk[3] }); });
  c.layer(0.6, (B) => { // the crane runway and bridge, far
    for (let x = 0; x < W; x++) { B.px(x, 64, at(OK, 3)); for (let y = 65; y < 70; y++) B.px(x, y, at(OK, 1.8)); }
    K.craneBridge(B, 150, 330, 70, { bh: 8, b: 2.4, crab: 220, hookY: 120, dip: 10 });
    K.furnace(B, 340, yf, { L: 150, h: 44, fire: 40, b: 2.3, seed: 63, doors: [410] }); for (let y = yf - 22; y < yf - 18; y++) for (let x = 352; x < 370; x++) B.px(x, y, at(Fs, 1.6));
    K.bell(B, 70, yf, 40, { kind: 'bronze', seed: 2, b: 2 }); K.bell(B, 112, yf, 26, { kind: 'old', seed: 4, b: 2 }); K.bell(B, 250, yf, 30, { kind: 'bronze', seed: 6, b: 2 }); });
  c.layer(0.34, (B) => { const piers = [[0, 22], [150, 26], [326, 22], [500, 24]];
    for (const [x, w] of piers) { for (let y = 0; y < yf; y++) for (let xx = x; xx < x + w; xx++) { const row = Math.floor(y / 10), lx = xx - x, jx = (row & 1) ? Math.round(w / 2) : 0; let t = 3 + (hx(xx * 3 + row, row, 62) - 0.5) * 0.6; if (y % 10 === 0 || lx === jx) t = 1.6; if (lx === w - 1) t += 1; if (lx === 0) t -= 0.8; B.px(xx, y, at(St, t)); } }
    // the arches between, each its own span and rise (pointed), springing at its own height
    for (let i = 0; i + 1 < piers.length; i++) { const xa = piers[i][0] + piers[i][1], xb = piers[i + 1][0], span = xb - xa, cx = (xa + xb) / 2, ys = 66 + i * 6, rise = span * 0.42, R = span * 0.78;
      for (let y = 0; y < ys; y++) for (let x = xa; x < xb; x++) { const dl = Math.hypot(x - (xa + R - (R - span / 2) * 2 + (R - span / 2)), 0); const inL = Math.hypot(x + 0.5 - (xb - R), y + 0.5 - ys) < R, inR = Math.hypot(x + 0.5 - (xa + R), y + 0.5 - ys) < R, inside = inL && inR && y > ys - rise - 2;
        const inO = Math.hypot(x + 0.5 - (xb - R), y + 0.5 - ys) < R + 9 && Math.hypot(x + 0.5 - (xa + R), y + 0.5 - ys) < R + 9;
        if (inside) continue; const vou = Math.floor(Math.atan2(ys - y, x - cx) * 9), ring = inO && !inside; let t = ring ? 3.1 + ((vou & 1) ? 0.25 : 0) : 2.6 + (pf(x, y, 64) - 0.5) * 0.6; B.px(x, y, at(St, t)); } } });
  floorBand(c.T, yf, H, { R: FB, b: 1.4, seed: 44 });
});

// ---- 16 the far roofs: the night over the works ----------------------------------------------------------------------------------------------------------
// the night in hard bands, two cloud banks drifting left with cold upper edges (the moon behind them, never shown), the works' roofs far and low along the
// foot: ridges at several heights, a louvre lantern, a stack, the gantry of the yard
const farRoofs = room(176, (c, H) => { const T = c.T;
  night(T, 0, H, { top: 1.2, bot: 4.4, pow: 1.1 });
  // clouds: separate masses, each a run of lumps on a flat base, the lumps lit on top (cold), the base dark; their tails trail left on the wind
  for (const [x0, y0, len, hh, sd] of [[40, 46, 170, 16, 3], [300, 80, 120, 12, 5], [452, 26, 70, 9, 8]]) { const tops = [];
    for (let i = 0; i <= len; i++) { const q = i / len, env = Math.sin(Math.PI * Math.pow(q, 0.7)), h = Math.round(hh * env * (0.6 + 0.4 * pn(i, 0, 16, 1, sd) + 0.3 * pn(i, 0, 8, 1, sd + 1))); tops.push(h); }
    for (let i = 0; i <= len; i++) { const x = x0 + i, h = tops[i]; if (h < 1) continue; const base = y0 + Math.round(2 * Math.sin(i / 23)); for (let y = base - h; y <= base; y++) { const d = y - (base - h); T.px(x, y, d === 0 ? Cd[3] : d < 3 ? Cd[2] : y > base - 2 ? Cd[0] : Cd[1]); } } }
  // the works far and low: long roofs, a louvre lantern, a bell kiln's dome, a stack, the yard gantry
  const m = HE.trouser[0], r = HE.trouser[2], y0 = H - 18, ridge = (x0, x1, h) => { const cx = (x0 + x1) / 2; T.poly([[x0, y0 + 4], [x0, y0 - h * 0.6], [cx, y0 - h], [x1, y0 - h * 0.6], [x1, y0 + 4]], m); for (let x = Math.round(cx); x < x1; x++) T.px(x, Math.round(y0 - h + (x - cx) / (x1 - cx) * h * 0.4), r); };
  T.rect(0, y0, W, H - y0, m); ridge(-10, 130, 30); ridge(150, 330, 40); ridge(350, 452, 24);
  T.rect(222, y0 - 52, 30, 12, m); T.rect(218, y0 - 55, 38, 3, r); for (let k = 0; k <= 20; k++) { const t = k / 20, hw = 16 * Math.sqrt(1 - (1 - t) ** 2); T.rect(Math.round(480 - hw), y0 - 40 + k * 2, Math.round(hw * 2), 2, m); } T.rect(477, y0 - 46, 6, 6, m);
  T.rect(118, y0 - 74, 10, 60, m); T.vline(127, y0 - 74, y0 - 20, r); T.rect(116, y0 - 77, 14, 3, r);
  // the yard's jib crane: its mast, the jib raking out to the left, the tie, the fall
  T.rect(404, y0 - 60, 4, 60, m); T.vline(407, y0 - 60, y0 - 20, r); for (let k = 0; k <= 60; k++) { const x = Math.round(404 - k), y = Math.round(y0 - 22 - k * 0.55); T.rect(x, y, 1, 3, m); } for (let k = 0; k <= 60; k++) T.rect(Math.round(406 - k * 62 / 60), Math.round(y0 - 60 + k * (60 - 22 - 33) / 60), 2, 2, m); T.rect(344, y0 - 55, 2, 24, m); T.rect(342, y0 - 31, 6, 4, m);
});

// ---- silhouettes -----------------------------------------------------------------------------------------------------------------------------------------
// (mid) the roofs and their vents: a long ridge with a louvred lantern along it, a gabled lantern on a higher roof, a round cupola vent, a hoist beam out of
// a loft door with its pulley, a water cistern on its legs
const silVentRoofs = silStrip(176, (B, H) => { const yf = H - 8;
  B.rect(0, yf - 40, 200, 48, MS); B.poly([[-4, yf - 40], [96, yf - 62], [204, yf - 40]], MS);
  B.rect(36, yf - 74, 120, 10, MS); B.poly([[30, yf - 74], [96, yf - 86], [162, yf - 74]], MS); for (let x = 40; x < 152; x += 0) { B.rect(x, yf - 72, 3, 6, Dp[0]); x += 7 + (x % 3); }
  B.rect(220, yf - 64, 150, 72, MS); B.poly([[214, yf - 64], [295, yf - 92], [376, yf - 64]], MS); B.rect(280, yf - 110, 30, 18, MS); B.poly([[276, yf - 110], [295, yf - 122], [314, yf - 110]], MS); for (const x of [284, 291, 298, 305]) B.rect(x, yf - 106, 2, 12, Dp[0]);
  B.rect(232, yf - 48, 18, 24, Dp[0]); K.beam(B, 240, yf - 56, 210, yf - 50, { b: 2.4, checks: false }); K.pulley(B, 214, yf - 46, 4, { b: 2.4 }); B.rect(212, yf - 42, 3, 14, MS);
  B.rect(380, yf - 30, 132, 38, MS); B.poly([[376, yf - 30], [446, yf - 46], [516, yf - 30]], MS); ell(B, 470, yf - 52, 12, 10, MS); B.rect(458, yf - 52, 24, 14, MS); B.rect(468, yf - 66, 4, 6, MS);
  for (const x of [404, 428]) B.rect(x, yf - 74, 3, 30, MS); B.rect(398, yf - 94, 38, 22, MS); B.rect(396, yf - 96, 42, 3, LIT);
  silFoot(B, H, 8, { seed: 12 });
}, { pal: P.TIERS.vent, rim2: true });

export const ITEMS = [
  { k: 'par_far_hall', title: 'The far hall: the great casting hall seen deep across in its dark, three pointed stone diaphragm arches of unequal span on ashlar piers, a far crane bridge, a dull furnace mouth, bells on the floor', paint: farHall },
  { k: 'par_far_roofs', title: "The night over the works: hard bands, two cloud banks drifting left with cold edges, the works' roofs far and low with a lantern, a stack and the yard gantry", paint: farRoofs },
  { k: 'par_sil_vent_roofs', title: 'Silhouette (mid): the roofs and their vents, a long louvred ridge lantern, a gabled lantern on a higher roof, a round cupola vent, a loft hoist with its pulley, a cistern on legs', paint: silVentRoofs },
];

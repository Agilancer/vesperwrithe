// The Castle Approach parallax, part C (opaque 9..12): the wayside shrine terrace, the cut and the gully bridge, the quarry bench of the crag, the far gorge wall.
// The crag's own construction everywhere: basalt cliffs in masses (never a lone row of prisms), cyclopean terraces, black-stone shrines with BELLS (the castle's device).
import * as P from './_parallax_kit.mjs';
const { W, strip, mist, castle, castleLights, cyclo, coping, pole, banner, coals, pn, fb, wrapd, hash, at, lit, Dp, St, Cd, Cp, BS, CY, Ir, Bk, Wd, Wt, Br, vnoise } = P;
import { milestone, steps, lwin } from './_parallax_b.mjs';

// votive rags tied on a thorn: strips 1..2 px wide and 6..10 long streaming downwind (left), waving, from a knot on the branch
export const rags = (B, pts) => { for (const [x, y, k] of pts) { const len = 6 + ((k * 3 + x) % 5), ph = (k + x) % 3; for (let i = 0; i < len; i++) { const yy = y + Math.round(Math.sin(i / 2.2 + ph) * 0.9 + i * 0.18); B.px(x - i, yy, at(Cp, 1.9 - (k % 3) * 0.3 - (i > len - 3 ? 0.5 : 0))); if (i < len * 0.5 && k % 2 === 0) B.px(x - i, yy + 1, at(Cp, 1.1)); } B.px(x + 1, y, Bk[1]); } };

// the gabled NICHE SHRINE (54 x 80 on its foot f): black rock-faced gate-stone on a cyclopean socle, a flat gable end with its verge; an open ARCHED NICHE 28 x 40
// (a voussoir head) with the shrine's icon in it (the flame horns on a red ground in a bronze frame, a bronze bell over it), a sill; the bell cote on the gable
// with its bell (the castle's device). Shared with the bgobj (one landmark, one design).
export function nicheShrine(B, ax, f) { const aw = 54, at0 = f - 78; P.rockface(B, ax - aw / 2, at0, ax + aw / 2, f - 14, { seed: 61, bw: 22, t: 2.3, ref: f - 14 }); cyclo(B, ax - aw / 2, f - 14, ax + aw / 2, f, { sz: 16, szy: 10, seed: 60, base: 2.1, ref: f });
  P.gable(B, ax - aw / 2 - 5, ax + aw / 2 + 5, at0 + 1, 22, { t: 2.0 });
  const ny = f - 12, nt = ny - 40; for (let y = nt - 4; y < ny; y++) for (let x = ax - 18; x < ax + 18; x++) { const dy = nt + 14 - y, r = dy > 0 ? Math.hypot(x + 0.5 - ax, dy) : Math.abs(x + 0.5 - ax);   // the niche: a round head of voussoirs
      if (r < 14) B.px(x, y, at(Dp, 0.5 + (y - nt) / 40 * 0.9 + (x > ax + 9 ? -0.3 : 0))); else if (r < 18 && dy > -1) { const a = Math.atan2(dy, x + 0.5 - ax), k = Math.floor(a / Math.PI * 7), ka = a / Math.PI * 7 - k; B.px(x, y, ka < 0.12 || r < 15 ? Dp[0] : at(CY, 2.6 + (x > ax ? 0.8 : 0) + (r > 16.8 ? 0.8 : 0))); } }
  // the icon: a bronze-framed panel, a red ground, the flame horns in black; a little bronze bell hung over it in the niche's head
  const ix = ax - 7, iy = ny - 26; B.rect(ix, iy, 14, 18, at(P.Br, 1.6)); B.rect(ix + 1, iy + 1, 12, 16, at(P.Br, 2.6)); B.rect(ix + 2, iy + 2, 10, 14, at(Cp, 1.4)); B.vline(ix + 13, iy, iy + 17, at(P.Br, 3.4)); P.horns(B, ax, iy + 5, 0, Dp[0]);
  B.vline(ax, nt - 2, nt + 3, Ir[2]); P.bell(B, ax, nt + 3, 8, { dull: 0.6 });
  P.mono(B, ax - 16, ny, ax + 16, ny + 4, { R: CY, t: 2.8, seed: 62 });
  P.mono(B, ax - 9, at0 - 50, ax - 5, at0 - 16, { R: CY, t: 2.3, seed: 63 }); P.mono(B, ax + 5, at0 - 50, ax + 9, at0 - 18, { R: CY, t: 2.9, seed: 64 }); P.mono(B, ax - 12, at0 - 56, ax + 12, at0 - 50, { R: CY, t: 2.8, seed: 65 }); P.gable(B, ax - 13, ax + 13, at0 - 55, 9, { t: 2.0, verge: 2 });
  B.hline(ax - 5, ax + 4, at0 - 49, Bk[2]); P.bell(B, ax, at0 - 48, 14, { dull: 0.6 }); B.vline(ax, at0 - 34, at0 - 30, Ir[2]); }

// 9: wayside bell-shrines on a terrace above the road: a gabled niche with a horn lantern in it and a BELL in the cote on its gable; a pillar shrine with a bell under its
// little roof; a cairn with a bell on a crook; thorn hung with votive rags; steps up to the terrace; the castle far over the crag
export const shrineTerrace = strip(200, { top: 0.5, bot: 3.9, stars: 12, starsY: 22 }, (ctx, H, T) => {
  P.stormHead(T, 220, 84, 66, 70, { seed: 21, base: 0.3, shear: -24 });   ctx.layer(0.5, (B) => P.cragMasses(B, [{ x0: 0, x1: 512, top: (x) => 82 + Math.round(18 * pn(x, 64, 7)), step: 10, cleft: false, t: -0.5, tiers: [120] }, { x0: 300, x1: 420, top: (x) => 60 + Math.round(16 * Math.abs(wrapd(x, 352)) / 50), step: 14, tiers: [104] }], H, { seed: 41, w: [8, 13], jmin: 6, jmax: 16 }));
  const yb = H - 6, ter = yb - 40;
  ctx.layer(0.26, (B) => { cyclo(B, 0, ter, W, yb, { sz: 16, szy: 11, seed: 51, period: W, base: 2.2 }); P.coping(B, -2, W + 2, ter - 5, 5, { R: CY, seed: 52, bw: 28 });   // polygonal work at the small scale (the switchback's is the large)
    // stair up to the terrace: blocks stepping, each a tread of 8 over a rise of 8
    for (let i = 0; i < 5; i++) P.mono(B, 132 + i * 9, yb - 8 * (i + 1), 190, yb - 8 * i, { R: CY, t: 2.4 + i * 0.15, seed: 60 + i });
    // A: the gabled niche shrine (54 x 80), its bell cote on the gable
    nicheShrine(B, 76, ter - 5);
    // B: the pillar shrine: a square pillar 16 wide, a little gabled roof over a bell on a bracket
    const bx = 268; P.rockface(B, bx - 8, ter - 5 - 96, bx + 8, ter - 5, { seed: 66, bw: 16, t: 2.4, ref: ter - 5 }); P.mono(B, bx - 12, ter - 9, bx + 12, ter - 5, { R: CY, t: 2.6 });
    P.mono(B, bx - 13, ter - 5 - 100, bx + 13, ter - 5 - 96, { R: CY, t: 2.9, seed: 67 }); P.gable(B, bx - 15, bx + 15, ter - 104, 15, { t: 2.0, verge: 2 });
    B.rect(bx - 6, ter - 96, 12, 18, Dp[0]); B.hline(bx - 6, bx + 5, ter - 96, Bk[2]); P.bell(B, bx, ter - 95, 12, { dull: 0.6 }); P.horns(B, bx, ter - 66, 1, Dp[0], at(CY, 3.6));
    // C: the cairn with a bell on a crook, and votive rags on the thorn beside it
    for (let i = 0; i < 26; i++) { const r = 5 + hash(i, 1, 7) * 5, cx2 = 404 + (hash(i, 2, 7) - 0.5) * (40 - i * 1.2), cy2 = ter - 6 - r - Math.floor(i / 5) * 6; P.mono(B, Math.round(cx2 - r), Math.round(cy2 - r * 0.7), Math.round(cx2 + r), Math.round(cy2 + r * 0.7), { R: CY, t: 2.1 + hash(i, 3, 7) * 0.8, seed: i }); }
    pole(B, 402, ter - 92, ter - 30, { w: 3, finial: false }); for (let i = 0; i < 10; i++) B.px(404 + i, ter - 92 + Math.round(i * i * 0.04), Bk[3]); B.vline(413, ter - 88, ter - 84, Ir[2]); P.bell(B, 413, ter - 84, 10, { dull: 0.6 });
    P.thorn(B, 470, ter - 5, { len: 28, w: 4, seed: 13, depth: 3, limbs: 3 }); rags(B, [[446, ter - 40, 0], [458, ter - 48, 1], [436, ter - 32, 2], [470, ter - 52, 3]]);
    P.thorn(B, 180, ter - 5, { len: 16, w: 3, seed: 17, depth: 2, limbs: 3 }); rags(B, [[170, ter - 24, 1], [162, ter - 18, 2]]);
    milestone(B, 222, yb, 26, 18, 'III'); P.road(B, 6, { off: 2 }); }); });

// 10: a cut through the crag and the gully under the road: two basalt cliffs, a stone arch bridge springing from them (voussoir ring, cyclopean spandrels, a coped parapet),
// the road ledges cut along both cliff faces; deep in the gully a thread of water falls into mist; banner poles and a lamp post on the bridge
export const gullyBridge = strip(224, { top: 0.4, bot: 3.8, stars: 14, starsY: 26 }, (ctx, H, T) => {
  P.shelf(T, 260, 500, 36, 8, { seed: 2, base: 0.3 });   const g0 = 196, g1 = 334, deck = 112, gc = (g0 + g1) / 2;
  // the far side of the gully seen through the arch: dark rock fading into mist
  ctx.layer(0.55, (B) => { P.cragMasses(B, [{ x0: g0 - 20, x1: g1 + 20, top: (x) => 96 + Math.round(10 * pn(x, 16, 3)), step: 8, cleft: false, t: -0.8 }], H, { seed: 71, w: [6, 9], soft: true, jmin: 8, jmax: 18 }); });
  ctx.layer(0.0, (B) => { for (let y = deck + 30; y < H; y++) for (let x = g0; x < g1; x++) B.px(x, y, 0); for (let x = gc - 30; x < gc + 34; x += 3) for (let y = 200; y < H; y++) if (vnoise(x / 5, y / 6, 3) > 0.62) B.px(x + (y & 1), y, at(P.Mi, 0)); }, { rim: false });
  ctx.layer(0.2, (B) => { const cl = (x) => 48 + Math.round(22 * pn(x, 32, 11) + 10 * pn(x, 8, 12));
    P.cragMasses(B, [{ x0: g1, x1: g0 + W, top: (x) => cl(x), step: 14, tiers: [150], cleft: false }, { x0: g1 - 4, x1: g1 + 70, top: (x) => cl(x) - 8, step: 12, tiers: [170] }, { x0: g0 - 90, x1: g0 + 2, top: (x) => cl(x) - 4, step: 12, tiers: [160] }], H, { seed: 73, w: [10, 16], jmin: 10, jmax: 30 });
    for (let x = g0; x < g1; x++) for (let y = 0; y < H; y++) if (y > deck + 40) B.px(x, y, 0);
    // the road ledges cut along the cliff faces: the cut face above in shadow, a parapet on the ledge
    for (let x = g1; x < g0 + W; x++) for (let y = deck - 40; y < deck; y++) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, lit(c, -1)); }
    P.parapet(B, g1, g0 + W, deck + 2, 14, { seed: 74, period: W, sz: 12 });
    // the bridge: a round arch of black voussoirs springing at deck + 70, cyclopean spandrels, a coped parapet
    const sp = deck + 74, hw = (g1 - g0) / 2 + 4; cyclo(B, g0 - 6, deck - 2, g1 + 6, sp + 2, { sz: 20, szy: 13, seed: 75, base: 2.3, mask: (x, y) => { const dx = x + 0.5 - gc; return y < sp - Math.sqrt(Math.max(0, hw * hw - dx * dx)) - 10 || Math.abs(dx) > hw + 10; } });
    for (let y = sp - hw - 12; y < sp; y++) for (let x = Math.round(gc - hw - 12); x < gc + hw + 12; x++) { const dx = x + 0.5 - gc, dy = sp - y, r = Math.hypot(dx, dy); if (r < hw || r > hw + 10) continue; const a = Math.atan2(dy, dx), k = Math.floor(a / Math.PI * 15), ka = a / Math.PI * 15 - k; if (ka < 0.1 || r < hw + 1) { B.px(x, y, Dp[0]); continue; } B.px(x, y, at(BS, 3 + (r > hw + 8 ? 1.2 : 0) + (dx > 0 ? 0.4 : -0.3) + (vnoise(x / 4, y / 4, 9) > 0.7 ? -0.8 : 0))); }
    for (let y = sp - hw; y < sp; y++) for (let x = Math.round(gc - hw); x < gc + hw; x++) { const dx = x + 0.5 - gc; if (Math.hypot(dx, sp - y) < hw - 0.5 && y > sp - Math.sqrt(Math.max(0, hw * hw - dx * dx)) + 0.5) B.px(x, y, 0); }
    P.parapet(B, g0 - 6, g1 + 6, deck + 2, 16, { seed: 76, sz: 12 });
    for (const [px, sd] of [[g0 + 14, 1], [g1 - 18, 2]]) { pole(B, px, deck - 96, deck - 14, { w: 3 }); banner(B, px + 5, deck - 90, 16, 48, { tail: 'swallow', dull: 0.8, seed: sd, sway: -3 }); B.hline(px + 3, px + 22, deck - 91, Ir[2]); }
    pole(B, gc - 1, deck - 70, deck - 14, { w: 3, finial: false }); for (let i = 0; i < 8; i++) B.px(gc + 1 + i, deck - 70, Ir[3]); P.lantern(B, gc + 8, deck - 69, { w: 7, h: 11, lit: 2.4 }); B.L.push((T) => T.rect(gc + 6, deck - 64, 3, 4, Wd[3]));
    // the thread of water from a cleft in the far (right) cliff, two leaps, into the gully's mist
    for (let y = deck + 46; y < H; y++) { const x = g1 - 4 + Math.round(Math.sin(y / 9) * 0.6) - (y > 170 ? 3 : 0); for (let i = 0; i < 3; i++) B.px(x + i, y, at(Wt, 2 + (i === 1 ? 1 : 0) + ((y >> 2) % 3 === 0 && i === 2 ? 1 : 0))); } B.rect(g1 - 9, 170, 8, 2, at(BS, 4)); });
  mist(T, H - 40, H, { k: 1.3, seed: 8 }); });

// 11: a quarry bench of the crag: benches stepping up both ways from a working floor, each cut face flat and dark with the half-holes of PLUG-AND-FEATHER drilling in a row
// along its top and split lines across; split blocks on the benches, a block on a timber sledge, a SHEAR-LEGS derrick (two legs, a back guy, a pulley) with a block in a sling
export const quarryBench = strip(208, { top: 0.5, bot: 3.9, stars: 12, starsY: 24 }, (ctx, H, T) => {
  P.stormHead(T, 120, 88, 70, 70, { seed: 33, base: 0.3, shear: -22 });   ctx.layer(0.48, (B) => P.cragMasses(B, [{ x0: 0, x1: 512, top: (x) => 66 + Math.round(20 * pn(x, 64, 21) + 8 * pn(x, 16, 22)), step: 12, cleft: false, t: -0.5, tiers: [110] }], H, { seed: 81, w: [8, 12], jmin: 6, jmax: 16 }));
  const yb = H - 6, benches = [[-60, 40, 88], [40, 110, 108], [110, 176, 128], [176, 330, 168], [330, 392, 138], [392, 452, 112]];
  ctx.layer(0.24, (B) => { const face = (x0, x1, top, sd) => { for (let y = top; y < yb; y++) for (let x = x0; x < x1; x++) { const pl = pn(x, 64, sd, (y - top) >> 5); let v = 2.6 + (pl > 0.66 ? 0.5 : pl < 0.33 ? -0.5 : 0) + (x >= x1 - 2 ? 1 : 0) + (x === x0 ? -1 : 0); if (((y - top) % 26) === 25 && hash(x >> 4, y, sd) > 0.3) v = 0; B.px(x, y, at(BS, v)); }
        for (let x = x0 + 4; x < x1 - 4; x += 7) { B.rect(x, top + 1, 2, 7, Dp[0]); B.px(x + 2, top + 1, at(BS, 4)); B.vline(x + 2, top + 2, top + 7, at(BS, 3.4)); } for (let x = x0; x < x1; x++) { B.px(x, top, St[4]); B.px(x, top + 1, at(BS, 4.4)); } };
    for (const [x0, x1, top] of benches) face(x0, x1, top, x0 + 3); for (const [x0, x1, top] of benches) { B.vline(x0, top, yb, Dp[0]); }
    const block = (x, w, h, sd) => { const top = benches.find(([a, b]) => x >= a && x < b)[2]; P.rockface(B, x, top - h, x + w, top, { seed: sd, ch: h, bw: w + 2, t: 2.5, ref: top, m: 2 }); };
    block(20, 30, 18, 1); block(54, 22, 14, 2); block(410, 26, 16, 3); block(358, 20, 12, 4); block(124, 30, 20, 5);
    // the sledge with its block on the working floor; the shear-legs over the floor with a block slung from the pulley
    const fl = 168; B.rect(196, fl - 5, 52, 3, at(Wd, 2.6)); B.rect(196, fl - 2, 52, 2, Wd[1]); B.poly([[192, fl - 5], [196, fl - 5], [196, fl - 1]], Wd[2]); P.rockface(B, 204, fl - 27, 240, fl - 5, { seed: 6, ch: 22, bw: 38, t: 2.6, ref: fl - 5, m: 2 });
    const ax = 292, ay = 56; B.seg(268, fl - 1, ax, ay, 3, (x, y, j) => at(Wd, j === 2 ? 3 : j === 0 ? 1.2 : 2)); B.seg(318, fl - 1, ax + 1, ay, 3, (x, y, j) => at(Wd, j === 2 ? 3.2 : j === 0 ? 1.4 : 2.2)); B.seg(ax, ay, 372, benches[4][2], 1, Bk[2]);
    B.rect(ax - 3, ay - 2, 7, 4, Ir[2]); B.px(ax + 2, ay - 2, Ir[4]); P.horns && B.rect(ax - 1, ay + 2, 3, 5, Ir[1]); B.vline(ax, ay + 7, fl - 70, Bk[3]); B.vline(ax + 1, ay + 7, fl - 70, Bk[1]);
    for (const dx of [-8, 8]) B.seg(ax, fl - 70, ax + dx, fl - 62, 1, Bk[3]); P.rockface(B, ax - 13, fl - 62, ax + 13, fl - 44, { seed: 7, ch: 18, bw: 28, t: 2.5, ref: fl - 44, m: 2 }); B.hline(ax - 14, ax + 13, fl - 62, Bk[3]);
    for (const [x, y] of [[300, fl - 3], [308, fl - 2], [140, 128]]) { B.rect(x, y - 3, 4, 3, Ir[2]); B.px(x + 3, y - 3, Ir[4]); }
    B.L.push((T) => coals(T, 480, 86)); P.tripod(B, 480, 88, 20); }); });

// 12: the far wall of the gorge: lava flows banded over colonnades (a red-brown baked bole between flows), a WATERFALL in two leaps from a notch, a road ledge cut across with
// a tunnel mouth 60 x 38 and a parapet, the castle high on the rim above
export const gorgeWall = strip(232, { top: 0.4, bot: 3.8, stars: 12, starsY: 22 }, (ctx, H, T) => {
  P.shelf(T, 180, 420, 22, 7, { seed: 6, base: 0.3 });   const rimY = (x) => 50 + Math.round(12 * pn(x, 64, 5) + 5 * pn(x, 16, 6)), wx = 156, ry = 156, bole = (x) => 92 + Math.round(4 * (pn(x, 32, 7) - 0.5));
  ctx.layer(0.34, (B) => {
    // the upper flow: an ENTABLATURE of thin crooked prisms (a hackly black band), then a red-brown baked bole, then the great COLONNADE of broad straight prisms
    P.cragMasses(B, [{ x0: 0, x1: 512, top: (x) => rimY(x), step: 6, cleft: false, t: -0.6 }], 98, { seed: 90, w: [4, 7], jmin: 4, jmax: 10 });
    P.cragMasses(B, [{ x0: 0, x1: 512, top: (x) => bole(x) + 3, step: 2, cleft: false, t: 0.1 }], ry, { seed: 95, w: [12, 19], jmin: 18, jmax: 40 });
    for (let x = 0; x < W; x++) { const y = bole(x); B.px(x, y - 1, at(CY, 3)); for (let j = 0; j < 3; j++) B.px(x, y + j, at(P.Ea, 2.2 - j * 0.6 + (pn(x, 8, 9) > 0.6 ? 0.6 : 0))); }
    // the road ledge cut across the colonnade: the cut face above it in shadow, a coped parapet, the tunnel mouth
    for (let x = 0; x < W; x++) for (let y = ry - 44; y < ry; y++) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, lit(c, y > ry - 14 ? -2 : -1)); }
    // under the road: the talus, a steep slope of fallen prisms and blocks down into the gorge's mist
    P.scree(B, 0, W, H, (x) => ry + 1 + Math.round(3 * pn(x, 16, 8)), { seed: 96, sz: 13, szy: 7, t: 2.1, period: W });
    P.parapet(B, 0, W, ry + 2, 10, { seed: 97, period: W, sz: 10 });
    P.voussoir(B, 438, ry - 8, { w: 38, h: 60, j: 6, ring: 8, t: 2.6, nv: 9 }); for (const px of [60, 250, 330]) { pole(B, px, ry - 66, ry - 10, { w: 2, band: 14 }); banner(B, px + 3, ry - 62, 9, 26, { tail: 'swallow', dull: 1.2, seed: px, sway: -2, rod: false }); }
    // the WATERFALL from a notch in the rim: a first leap down the entablature to a ledge pool on the bole, a broad second leap down the colonnade behind the road, the
    // plunge lost in the talus spray. Water in falling streaks of the water ramp (streaks offset per column, so they read as sheets), a lit right edge, a dark left edge
    const fall = (ya, yb2, x0, w2, sd) => { for (let y = ya; y < yb2; y++) { const sp = Math.min(3, (y - ya) / 14); for (let i = -Math.floor(sp); i < w2 + Math.floor(sp); i++) { const st = ((y + Math.floor(hash(i + 9, 1, sd) * 9)) >> 2) % 5, edge = i <= 0 ? -1.2 : i >= w2 - 1 ? 1.2 : 0; B.px(x0 + i, y, at(Wt, 2 + edge + (st === 0 ? 1.2 : st === 3 ? -0.6 : 0))); } } };
    for (let x = wx - 4; x < wx + 12; x++) for (let y = rimY(wx) - 3; y < rimY(wx) + 6; y++) B.px(x, y, Dp[0]);   // the notch
    fall(rimY(wx) - 2, bole(wx) - 1, wx, 8, 1);
    B.rect(wx - 8, bole(wx) - 3, 26, 3, at(Wt, 2.4)); B.hline(wx - 8, wx + 17, bole(wx) - 3, Wt[4]); B.hline(wx - 9, wx + 18, bole(wx), Dp[0]);   // the ledge pool's lip
    fall(bole(wx), ry - 12, wx - 2, 14, 2); });
  // spray at the foot of each leap, and the gorge's mist rising
  mist(T, H - 52, H, { k: 1.5, seed: 4 }); mist(T, 86, 104, { k: 0.8, seed: 7 }); mist(T, ry - 22, ry - 6, { k: 0.5, seed: 9 }); });

export const ITEMS = [
  { k: 'par_shrine_terrace', title: 'Wayside bell-shrines on a terrace: a gabled niche with a bell in its cote, a pillar shrine and a cairn with bells, rags on thorn', paint: shrineTerrace },
  { k: 'par_gully_bridge', title: 'A cut through the crag: basalt cliffs and a stone arch bridge over a gully, road ledges, banners, a thread of water into mist', paint: gullyBridge },
  { k: 'par_quarry_bench', title: 'A quarry bench of the crag: stepped cut faces with plug-and-feather drill rows, split blocks, a sledge and a shear-legs derrick', paint: quarryBench },
  { k: 'par_gorge_wall', title: 'The far gorge wall: lava flows over colonnades, a waterfall in two leaps, a road ledge with a tunnel mouth, the castle on the rim', paint: gorgeWall },
];

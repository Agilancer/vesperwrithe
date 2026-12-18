// Ossuary Catacombs parallax, part B (roster in _parallax_a.mjs): the lamp corridor, the collapsed gallery, the flooded gallery, the ossuary store, the stair gallery.
import * as P from './_parallax_kit.mjs';
const { K, W, room, floor, vaultBand, deepGallery, at, hash, hx, pn, bayer, TU, BN, OS, Dp, Mi, Rb, Cp, Wd, Ir, Wt, Po, Mb } = P;
const pool = (B, cx, yf, w) => { for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const e = Math.abs(x + 0.5 - cx) / (w / 2); if (e > 0.6 && bayer(x, yf) > (1 - e) * 2.2) continue; for (let y = yf; y < yf + 2; y++) { const c = B.get(x, y); B.px(x, y, y === yf ? Mb[3] : K.lit(c, 1)); } } };

// 6: a lamp-lit corridor (NEAR BAND): its walls faced with DRAFTED ASHLAR where the tufa was rotten, the upper courses and the vault blackened by centuries of lamps;
// one row of lamp niches at a hand over a man's head (each with its soot tongue, two still burning), a cubiculum's doorway in its ring of voussoirs, an older arch
// walled up in rubble and brick, two marble tabulae set in the courses, a lamp on an iron hook, the mourners' bench along the foot
const lampCorridor = room(192, (c, H) => { const yf = H - 8, R = P.RLC;
  c.layer(0, (B) => { P.ashlar(B, 0, 0, W, yf, { R, b: 3.3, seed: 23, ref: yf - 20 }); P.vaultOf(B, 16, R, { b: 1.6, seed: 73 });
    // the smoke of the lamps: the vault and the top courses darkened in long tongues
    for (let y = 16; y < 64; y++) for (let x = 0; x < W; x++) { const c0 = B.get(x, y); if (pn(x, y, 32, 24, 5) * 0.8 + pn(x, 0, 8, 1, 6) * 0.2 > 0.5 + (y - 16) / 40) B.px(x, y, K.lit(c0, -1)); }
    // the cubiculum's doorway: a round-headed opening 46 x 80 in a ring of voussoirs, its chamber dark with an arcosolium's edge glimpsed inside
    K.mouth(B, 112, yf, 46, 80, { kind: 'round', b: 3, deep: deepGallery({ seed: 3, loc: false, fog: 0.55, b: 1.4 }) }); P.ring(B, 112, yf - 80 + 23, 24, 31, R, 3.4, 3);
    // the older arch walled up: its ring of voussoirs over a fill of rubble stones and brick bits laid anyhow in thick mortar
    const bx = 356, bys = yf - 62, bhw = 30, inB = K.archHole(bx, bys, bhw, yf - 20);
    for (let y = bys - bhw; y < yf - 20; y++) for (let x = bx - bhw; x <= bx + bhw; x++) { if (!inB(x, y)) continue; const gy = Math.floor(y / 6), gx = Math.floor((x + (gy & 1) * 4 + Math.floor(hx(gy * 8, 1, 7) * 8)) / 9), k = hx(gx * 9, gy, 8), ix = (x + (gy & 1) * 4 + Math.floor(hx(gy * 8, 1, 7) * 8)) - gx * 9, iy = y - gy * 6;
      let col; if (ix >= 8 || iy >= 5) col = at(R, 1 + (hx(x >> 1, y, 9) > 0.6 ? 1 : 0)); else if (k > 0.8) col = at(P.RBK, iy === 0 ? 4 : 2); else col = at(R, 2.6 + (k > 0.5 ? 0.6 : -0.4) + (iy === 0 ? 1 : 0) - (ix === 0 ? 0.8 : 0)); B.px(x, y, col); }
    P.ring(B, bx, bys, bhw + 1, bhw + 8, R, 3.4, 5);
    // the lamp niches: one row, every one its own gap, at 70..88 over the floor; soot tongues; two lit
    for (const [x, dy, lit] of [[24, 0, false], [70, 6, true], [176, -4, false], [214, 4, false], [262, -2, true], [300, 6, false], [428, 2, false], [478, -6, false]]) K.lampNiche(B, x, yf - 74 + dy, { w: 10, h: 13, lamp: lit || x % 3 === 0, lit, sh: 18 + (x % 7), R, b: 3 });
    // marble tabulae set in the courses, lettered; a lamp hung from an iron hook
    K.tabulaFront(B, 160, yf - 118, 30, 15, { seed: 3, v: -0.6 }); K.tabulaFront(B, 452, yf - 124, 26, 14, { seed: 7, v: -0.8 });
    B.rect(244, 70, 4, 2, Ir[2]); B.px(247, 72, Ir[1]); B.vline(247, 73, 86, Ir[1]); for (let y = 74; y < 86; y += 3) B.px(248, y, Ir[2]); K.lamp(B, 247, 91, { dim: true });
    // the mourners' bench: its seat lit along the arris, its face pick-dressed, worn hollow where they sat; broken off before the doorway
    for (let x = 0; x < W; x++) { if (Math.abs(x - 112) < 26) continue; const worn = P.pn(x, 0, 64, 1, 9) > 0.62 ? 1 : 0; for (let y = yf - 20 + worn; y < yf; y++) { const d = y - (yf - 20 + worn); B.px(x, y, at(R, d === 0 ? 4.6 : d === 1 ? 3.8 : d < 5 ? 2.4 : 3 + (hx(x >> 3, y >> 2, 4) > 0.8 ? -0.6 : 0) - (y === yf - 1 ? 1 : 0))); } }
    P.floorOf(B, yf, H, R, { b: 2.6 }); });
});
// 7: a collapsed gallery (FAR): the vault fallen in over the crossing (a ragged void up into the dark), the rock left as a FRACTURED FACE, the tiers of loculi sheared
// along a crack; the vault's broken edges carried on NEEDLE BEAMS by raking shores on sole plates; a fall of cut blocks and scree at the angle of repose
const collapsed = room(224, (c, H) => { const yf = H - 8, R = P.RCO;
  c.layer(0, (B) => { P.fractured(B, 0, 0, W, yf, { R, seed: 29, b: 2.6 }); P.vaultOf(B, 20, R, { b: 2, seed: 79 });
    // the tiers SHEARED: the rock slipped along a crack running down from the fall, the tiers right of it dropped 6 px, their seals cracked or gone
    const shear = (x, y) => x - 96 + (y - 24) * 0.55 - (hash(y, 4, 77) > 0.8 ? 1 : 0), lo = { seed: 31, wmin: 40, wmax: 56, b: 2.6, v: -1.2, R };
    B.clip((x, y) => shear(x, y) < 0 && x < 200, () => K.loculi(B, -40, 200, 30, yf - 34, { ...lo, open: 0.45 })); B.clip((x, y) => shear(x, y) >= 1 && x < 200, () => K.loculi(B, -40, 200, 36, yf - 28, { ...lo, open: 0.75 }));
    { let jx = 0; for (let y = 24; y < yf - 20; y++) { if (hash(y, 1, 77) > 0.7) jx += hash(y, 2, 77) > 0.5 ? 1 : -1; jx = Math.max(-2, Math.min(2, jx)); const x = Math.round(96 - (y - 24) * 0.55) + jx; B.px(x, y, R[0]); if (hash(y >> 2, 3, 77) > 0.4) B.px(x + 1, y, R[0]); B.px(x - 1, y, at(R, 4)); } }
    K.loculi(B, 436, 480, 30, 100, { seed: 33, open: 0.6, wmin: 40, wmax: 44, b: 2.6, v: -1.2, R });
    // the fall: a ragged void up through the vault over x 230..420, its broken edges lit where they catch, cracks running out from it
    const top = (x) => Math.round(8 + 60 * Math.pow(Math.max(0, 1 - Math.abs(x - 322) / 96), 0.8) * (0.75 + 0.35 * pn(x, 0, 8, 1, 3)));
    for (let x = 226; x < 420; x++) { const t = top(x); for (let y = 0; y < t; y++) B.px(x, y, y > t - 3 ? R[1] : Dp[0]); B.px(x, t, at(R, 5)); B.px(x, t + 1, at(R, 3)); }
    for (const [x0, y0, dx, n] of [[226, 20, -1, 26], [418, 22, 1, 30], [300, 66, -1, 20]]) { let x = x0, y = y0; for (let i = 0; i < n; i++) { B.px(x, y, R[0]); B.px(x - 1, y, at(R, 4)); y++; if (hash(i, x0, 4) > 0.55) x += dx; } }
    K.blockHeap(B, 322, yf, 236, 84, { seed: 41, R, b: 3.6 }); K.blockHeap(B, 196, yf, 64, 22, { seed: 43, R, b: 3.4 }); K.blockHeap(B, 466, yf, 56, 18, { seed: 45, R, b: 3.4 });
    // the needle beams under both broken edges, each held by raking shores down to sole plates clear of the fall
    K.needleShore(B, 230, 21, yf, 62, { dir: 1, shores: [[0.92, 0.36], [0.3, 0.62]], w: 6 }); K.needleShore(B, 416, 21, yf, 46, { dir: -1, shores: [[0.9, 0.34]], w: 6 });
    P.floorOf(B, yf, H, R, { b: 2.4 }); });
});
// 8: the flooded gallery (FAR): the water stood here for years and left its TIDE LINES on the dark rock; LIME seeps from cracks in the vault as tapering curtains and soda
// straws (each its own length), their crust streaking down the wall to the last tide line; a tier of loculi drowned to the sill, another over it; the Aqueduct's culvert
// cut through the tufa with its rusted grate; a fallen slab leaning in the water; level reflections
const flooded = room(224, (c, H) => { const yf = H - 8, yw = H - 46, R = P.RFL;
  c.layer(0, (B) => { P.tideWall(B, 0, 0, W, yw, { R, seed: 37, tides: [[yw - 62, 0.45], [yw - 36, 0.7], [yw - 10, 1]] }); P.vaultOf(B, 18, R, { b: 2.6, seed: 87 });
    K.loculi(B, 206, 506, yw - 22, yw + 2, { h: 16, gap: 4, seed: 39, b: 3, v: -1.4, R, open: 0.3, wmin: 40, wmax: 52 }); K.loculi(B, 232, 470, yw - 78, yw - 56, { h: 16, gap: 4, seed: 40, b: 3, v: -1.2, R, open: 0.4, wmin: 42, wmax: 56 }); K.loculi(B, 150, 330, 34, 52, { h: 16, gap: 4, seed: 42, b: 3, v: -1.4, R, open: 0.5, wmin: 40, wmax: 52 });
    // the cracks in the vault and the lime that came through them
    for (const [x, len, w, st] of [[214, 30, 10, 3], [233, 9, 4, 1], [338, 16, 7, 2], [470, 40, 12, 4], [492, 12, 5, 1], [108, 7, 4, 2]]) { let cx = x; for (let y = 10; y < 20; y++) { B.px(cx, y, R[0]); if (hash(y, x, 4) > 0.6) cx += hash(y, x, 5) > 0.5 ? 1 : -1; } P.limeCurtain(B, cx, 19, len, yw - 10, { seed: x, w, straws: st, R }); }
    // the culvert: a round-headed cut 60 wide at the waterline, its grate of square bars and two flat bands, rust bleeding down the rock under the bands' ends
    const gx = 110, gw = 60, gt = yw - 64, cul = K.archHole(gx, gt + gw / 2, gw / 2, yw + 8); K.cut(B, cul, gx - gw / 2 - 1, gt - 1, gx + gw / 2 + 1, yw + 8, { b: 3, R, fill: (x, y, e) => e === 'soffit' ? Dp[0] : (y > yw - 4 ? Wt[1] : Dp[0]) });
    P.ring(B, gx, gt + gw / 2, gw / 2 + 1, gw / 2 + 7, R, 4, 9);
    for (let x = gx - gw / 2 + 4; x < gx + gw / 2 - 2; x += 7) for (let y = gt + 1; y < yw + 2; y++) { if (!cul(x, y) || !cul(x + 1, y)) continue; B.px(x, y, Ir[1]); B.px(x + 1, y, Ir[2]); if (hash(x, y >> 3, 3) > 0.8) B.px(x + 1, y, K.Ru[0]); }
    for (const by of [gt + 26, gt + 46]) { for (let x = gx - gw / 2 - 3; x < gx + gw / 2 + 3; x++) { B.px(x, by, Ir[3]); B.px(x, by + 1, Ir[1]); B.px(x, by + 2, Ir[0]); } for (const ex of [gx - gw / 2 - 3, gx + gw / 2 + 1]) for (let y = by + 3; y < by + 12 + (ex & 3) * 3; y++) { B.px(ex, y, K.Ru[0]); B.px(ex + 1, y, y & 1 ? Dp[1] : K.Ru[0]); } }
    // a slab fallen from a loculus, leaning against the wall with its foot in the water
    B.poly([[176, yw + 2], [182, yw - 30], [190, yw - 30], [188, yw + 2]], (x, y) => at(K.OS, 2 + (x >= 187 ? 0.8 : x <= 177 ? -0.8 : 0) + (y < yw - 28 ? 0.8 : 0)));
    K.water(B, 0, W, yw, H, { seed: 3 });
    // the culvert's outflow: a slack tongue of current spreading from the grate, a cool sheen line
    for (let x = gx - 24; x < gx + 60; x++) { const d = x - (gx - 24); if (hash(x >> 2, 1, 8) > 0.3) B.px(x, yw + 3 + Math.round(d * 0.06), Po[2]); } });
});
// 9: the ossuary store: four shelves cut deep in the tufa stacked with lidded limestone bone-boxes (two high, some lids off), a sexton's ladder against them
const ossuaryStore = room(240, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 43, ref: yf, damp: 10 }); vaultBand(B, 18);
    const shelves = [[24, 70], [76, 122], [128, 174], [180, yf - 4]];
    for (const [s0, s1] of shelves) { const inBay = (x, y) => { const m = ((x % 128) + 128) % 128; return y >= s0 + (m < 22 || m > 120 ? 2 : 0) && y < s1 && m > 10 && m < 126; }; K.cut(B, inBay, 0, s0, W, s1, { b: 3, fill: (x, y, e) => e === 'soffit' ? Dp[0] : e === 'sill' ? at(TU, 4) : at(TU, 1 + (y > s1 - 8 ? 0.6 : 0)) });
      let x = Math.floor(hash(s0, 1, 3) * 10), i = 0; while (x < W - 2) { const m = ((x % 128) + 128) % 128; if (m < 12 || m > 100) { x += 4; continue; } const w = 18 + Math.floor(hash(i, s0, 4) * 8), h = 13 + Math.floor(hash(i, s0, 5) * 6); if (hash(i, s0, 6) > 0.12) { K.ossuary(B, x, s1 - 1, w, h, { seed: i * 13 + s0, v: -0.4 - (hash(i, s0, 7) > 0.7 ? 0.6 : 0), lidOff: hash(i, s0, 8) > 0.85 ? 4 : 0 });
        if (s1 - s0 > 36 && hash(i, s0, 9) > 0.45) { const w2 = w - 4; K.ossuary(B, x + 2, s1 - 1 - h, w2, h - 2, { seed: i * 17 + s0, v: -0.7 }); } } x += w + 3 + Math.floor(hash(i, s0, 10) * 5); i++; } }
    // the piers between the shelf bays every 128, left standing in the rock
    // the ladder: two rails and rungs, leaning, feet on the floor
    const L0 = [226, yf], L1 = [244, 30]; for (const off of [0, 11]) B.seg(L0[0] + off, L0[1], L1[0] + off, L1[1], 2, (x, y) => at(Wd, off ? 3 : 2)); for (let r = 1; r < 13; r++) { const t = r / 13, x = Math.round(L0[0] + (L1[0] - L0[0]) * t), y = Math.round(L0[1] + (L1[1] - L0[1]) * t); for (let i = 1; i < 11; i++) B.px(x + i, y, Wd[2]); B.px(x + 1, y + 1, Wd[1]); }
    floor(B, yf, H); });
});
// 10: a stair gallery cut down through the deposit (MIDDLE): the BEDDED TUFF laid bare (ash, lapilli, a red palaeosol, hard welded beds standing proud), one long flight cut
// slantwise up the wall to an upper gallery's mouth, lamp niches along it, an arcosolium whose fresco is lost to the sinopia, a gallery mouth at the foot
const stairGallery = room(256, (c, H) => { const yf = H - 8, R = P.RST;
  c.layer(0, (B) => { P.strata(B, 0, 0, W, yf, { R, seed: 47 }); P.vaultOf(B, 20, R, { b: 2, seed: 81 });
    K.arcosolium(B, 392, yf, 66, 100, { seed: 49, lun: 'lost', arch: 'segment', front: 'tabula', R, b: 3 }); K.mouth(B, 470, yf, 50, 80, { kind: 'segment', b: 3, deep: deepGallery({ seed: 9 }) });
    K.flight(B, 330, yf, 96, { rise: 7, run: 10, dir: -1, b: 3, head: 76, R }); K.mouth(B, 64, 96, 50, 72, { kind: 'round', b: 3, deep: deepGallery({ seed: 12 }) }); for (let x = 32; x < 112; x++) { B.px(x, 96, at(R, 5)); B.px(x, 97, at(R, 3)); }
    for (const k of [3, 9, 15, 21]) { const x = 330 - k * 10 - 4, y = yf - k * 7 - 30; K.lampNiche(B, x, y, { w: 10, h: 13, lit: k === 9 || k === 21, sh: 12, R, b: 3 }); }
    for (let x = 120; x < 322; x++) { const y = Math.round(yf - (330 - x) * 0.7 - 46); B.px(x, y, R[1]); B.px(x, y + 1, at(R, 5)); }
    P.floorOf(B, yf, H, R, { b: 3 }); });
});

export const ITEMS = [
  { k: 'par_lamp_corridor', title: 'A lamp-lit corridor of soot-black niches', paint: lampCorridor },
  { k: 'par_collapsed', title: 'A collapsed gallery', paint: collapsed },
  { k: 'par_flooded', title: "The flooded gallery and the Aqueduct's grate", paint: flooded },
  { k: 'par_ossuary_store', title: 'The ossuary store of stone bone-boxes', paint: ossuaryStore },
  { k: 'par_stair_gallery', title: 'A stair gallery cut down through the tufa', paint: stairGallery },
];

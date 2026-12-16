// Ossuary Catacombs parallax, part B (roster in _parallax_a.mjs): the lamp corridor, the collapsed gallery, the flooded gallery, the ossuary store, the stair gallery.
import * as P from './_parallax_kit.mjs';
const { K, W, room, floor, vaultBand, deepGallery, at, hash, hx, pn, bayer, TU, BN, OS, Dp, Mi, Rb, Cp, Wd, Ir, Wt, Po, Mb } = P;
const pool = (B, cx, yf, w) => { for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const e = Math.abs(x + 0.5 - cx) / (w / 2); if (e > 0.6 && bayer(x, yf) > (1 - e) * 2.2) continue; for (let y = yf; y < yf + 2; y++) { const c = B.get(x, y); B.px(x, y, y === yf ? Mb[3] : K.lit(c, 1)); } } };

// 6: a lamp-lit corridor: three staggered rows of small arched lamp niches, soot licking up from each, a few lamps burning at the wick (70..130 over the floor)
const lampCorridor = room(192, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 23, ref: yf, damp: 10 }); vaultBand(B, 16, { b: 1.6 });
    for (let r = 0; r < 3; r++) { const yb = yf - 66 - r * 36; for (let i = 0; i < 12; i++) { const cx = Math.round(i * 512 / 12 + (r % 2) * 21 + 10 + (hash(i, r, 5) - 0.5) * 8); if (hash(i, r, 6) < 0.18) continue; const lit = hash(i, r, 7) > 0.7;
      K.lampNiche(B, cx, yb, { w: 10, h: 13, lamp: hash(i, r, 8) > 0.35 || lit, lit, dim: r === 2, sh: 10 + Math.floor(hash(i, r, 9) * 12) }); } }
    // a bench cut from the rock along the foot of the wall: its seat lit along the arris, its face pick-dressed, worn hollow where the mourners sat
    for (let x = 0; x < W; x++) { const worn = P.pn(x, 0, 64, 1, 9) > 0.62 ? 1 : 0; for (let y = yf - 20 + worn; y < yf; y++) { const d = y - (yf - 20 + worn); B.px(x, y, at(TU, d === 0 ? 4.4 : d === 1 ? 3.6 : d < 5 ? 2.4 : 3 + (hx(x >> 3, y >> 2, 4) > 0.8 ? -0.6 : 0) - (y === yf - 1 ? 1 : 0))); } }
    floor(B, yf, H); });
});
// 7: a collapsed gallery: the vault fallen in (a ragged black void), a rubble cone of tufa blocks, loculi gaping, the last shoring frame holding what stands
const collapsed = room(224, (c, H) => { const yf = H - 8, hole = (x) => { const d = Math.abs(((x - 300 + 768) % W) - 256 + 0) ; return 0; };
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 29, ref: yf, damp: 10 }); vaultBand(B, 20);
    // the tiers SHEARED: the rock slipped along a crack running down from the fall, the tiers right of it dropped 6 px, their seals cracked or gone
    const shear = (x, y) => x - 96 + (y - 24) * 0.55 - (hash(y, 4, 77) > 0.8 ? 1 : 0); B.clip((x, y) => shear(x, y) < 0, () => K.loculi(B, -40, 200, 30, yf - 34, { seed: 31, open: 0.45, wmin: 40, wmax: 56 }));
    B.clip((x, y) => shear(x, y) >= 1, () => K.loculi(B, -40, 200, 36, yf - 28, { seed: 31, open: 0.75, wmin: 40, wmax: 56 }));
    { let jx = 0; for (let y = 24; y < yf - 20; y++) { if (hash(y, 1, 77) > 0.7) jx += hash(y, 2, 77) > 0.5 ? 1 : -1; jx = Math.max(-2, Math.min(2, jx)); const x = Math.round(96 - (y - 24) * 0.55) + jx; B.px(x, y, at(TU, 0)); if (hash(y >> 2, 3, 77) > 0.4) B.px(x + 1, y, at(TU, 1)); B.px(x - 1, y, at(TU, 4)); } }
    K.loculi(B, 430, 476, 30, 100, { seed: 33, open: 0.6, wmin: 40, wmax: 46 });
    // the fall: a ragged void up through the vault over x 230..420, its edges raw (lit breaks), cracks running out from it
    const top = (x) => Math.round(8 + 60 * Math.pow(Math.max(0, 1 - Math.abs(x - 322) / 96), 0.8) * (0.75 + 0.35 * pn(x, 0, 8, 1, 3)));
    for (let x = 226; x < 420; x++) { const t = top(x); for (let y = 0; y < t; y++) B.px(x, y, y > t - 3 ? at(TU, 1) : Dp[0]); B.px(x, t, at(TU, 4)); }
    for (const [x0, y0, dx, n] of [[226, 20, -1, 26], [418, 22, 1, 30], [300, 66, -1, 20]]) { let x = x0, y = y0; for (let i = 0; i < n; i++) { B.px(x, y, at(TU, 0)); B.px(x - 1, y, at(TU, 4)); y++; if (hash(i, x0, 4) > 0.55) x += dx; } }
    K.rubble(B, 322, yf, 210, 92, { seed: 41, cs: 8 }); K.rubble(B, 190, yf, 70, 26, { seed: 43, cs: 6 }); K.rubble(B, 460, yf, 60, 20, { seed: 45, cs: 6 });
    for (const [x, y, w, h] of [[268, yf - 30, 22, 12], [360, yf - 44, 18, 10], [402, yf - 16, 26, 14]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) B.px(x + i, y + j, at(TU, 3 + (j === 0 ? 1.4 : 0) + (i === w - 1 ? 0.7 : 0) - (i === 0 || j === h - 1 ? 1 : 0))); }
    // the last shoring frame, holding the vault's broken edge at the left of the fall
    // the cap beam bears on the rock through LAGGING: boards laid over the cap across to the broken edge, each its own length and sag, driven tight with wedges
    for (let k = 0; k < 9; k++) { const x0 = 188 + k * 9 - (k % 3), len = 8, y0 = 12 - (k % 2) + Math.round(2 * hash(k, 1, 7)); for (let y = y0; y < 20; y++) for (let x = x0; x < x0 + len; x++) B.px(x, y, at(Wd, 1.8 + (y === y0 ? 1.2 : 0) + (x === x0 + len - 1 ? 0.6 : x === x0 ? -0.8 : 0) - (y === 19 ? 0.8 : 0))); for (let x = x0; x < x0 + len; x++) B.px(x, y0 - 1, at(TU, 1)); }
    K.beam(B, 192, 266, 20, 7); for (const wx of [198, 214, 230, 250]) { for (let j = 0; j < 4; j++) for (let i = 0; i <= j; i++) B.px(wx + i, 16 + j, at(Wd, 3 - (i === j ? 0.8 : 0))); B.px(wx, 15, Wd[4]); }
    K.post(B, 204, 27, yf - 3, 7); K.post(B, 248, 27, yf - 34, 7); B.rect(198, yf - 3, 20, 3, at(Wd, 1.5)); B.rect(242, yf - 34, 18, 3, at(Wd, 1.5));
    K.brace(B, 211, 44, 224, 28, 3); K.brace(B, 247, 44, 236, 28, 3); K.brace(B, 180, yf - 2, 204, 60, 4); B.rect(176, yf - 3, 10, 3, at(Wd, 1.5));
    floor(B, yf, H); });
});
// 8: the flooded gallery: still water to the second tier, the Aqueduct's culvert cut square through the tufa with its rusted iron grate, a lime seep, level reflections
const flooded = room(224, (c, H) => { const yf = H - 8, yw = H - 46;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 37, ref: yf, damp: 40 }); vaultBand(B, 18);
    // LIME: seeps from three cracks in the vault, each leaving a few narrow streaks of pale crust that end in a drip bulb, and the crust thick along the old tide line
    for (const [x0, sd] of [[214, 1], [338, 2], [462, 3]]) { let cx = x0; for (let y = 18; y < 40; y++) { B.px(cx, y, at(TU, 0)); B.px(cx - 1, y, at(TU, 4)); if (hash(y, sd, 4) > 0.6) cx += hash(y, sd, 5) > 0.5 ? 1 : -1; }
      for (let k = 0; k < 4; k++) { const sx = x0 - 8 + k * 5 + Math.floor(hash(k, sd, 6) * 3), len = 26 + Math.floor(hash(k, sd, 7) * 50), w = hash(k, sd, 8) > 0.5 ? 3 : 2;
        for (let y = 30; y < 30 + len; y++) for (let i = 0; i < w; i++) B.px(sx + i, y, i === w - 1 ? K.Lm[0] : at(K.OS, 3 + (y < 34 ? 0.6 : 0)));
        for (const [i, j] of [[0, 0], [1, 0], [w - 1, 0], [0, 1], [w - 1, 1], [1, 2]]) B.px(sx + i, 30 + len + j, j === 2 ? at(TU, 1) : K.Lm[0]); } }
    // the culvert: a square-headed cut 64 x 70 at the waterline, its grate of square bars and two flat bands, rust bleeding down the rock under the bands' ends
    const gx = 110, gw = 60, gt = yw - 64, cul = K.archHole(gx, gt + gw / 2, gw / 2, yw + 8); K.cut(B, cul, gx - gw / 2 - 1, gt - 1, gx + gw / 2 + 1, yw + 8, { b: 3, fill: (x, y, e) => e === 'soffit' ? Dp[0] : (y > yw - 4 ? Wt[1] : Dp[0]) });
    for (let a = 0; a <= 180; a += 0.6) { const x = Math.round(gx + Math.cos(a * Math.PI / 180) * (gw / 2 + 4)), y = Math.round(gt + gw / 2 - Math.sin(a * Math.PI / 180) * (gw / 2 + 4)); B.px(x, y, at(TU, 1)); B.px(x + 1, y - 1, at(TU, 4.4)); }
    for (let x = gx - gw / 2 + 4; x < gx + gw / 2 - 2; x += 7) for (let y = gt + 1; y < yw + 2; y++) { if (!cul(x, y) || !cul(x + 1, y)) continue; B.px(x, y, Ir[1]); B.px(x + 1, y, Ir[2]); if (hash(x, y >> 3, 3) > 0.8) B.px(x + 1, y, K.Ru[1]); }
    for (const by of [gt + 26, gt + 46]) { for (let x = gx - gw / 2 - 3; x < gx + gw / 2 + 3; x++) { B.px(x, by, Ir[3]); B.px(x, by + 1, Ir[1]); B.px(x, by + 2, Ir[0]); } for (const ex of [gx - gw / 2 - 3, gx + gw / 2 + 1]) for (let y = by + 3; y < by + 12 + (ex & 3) * 3; y++) { const cc = B.get(ex, y); B.px(ex, y, K.Ru[1]); B.px(ex + 1, y, y & 1 ? K.Ru[0] : K.Ru[1]); } }
    // the lime seep: pale crust streaking down from a crack under the loculi (water came this way)
    // the tide line: a pale lime crust a hand over the water where it stood higher, broken where the loculi are cut
    for (let x = 0; x < W; x++) { const y = yw - 9 + Math.round(2 * pn(x, 0, 32, 1, 5)); for (let j = 0; j < 3; j++) { const c = B.get(x, y + j); if (c >>> 24 && pn(x, j, 8, 1, 6) > 0.3 && P.L(c) > 30) B.px(x, y + j, j === 0 ? K.Lm[0] : K.lit(c, -1)); } }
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
// 10: a stair gallery cut down through the tufa: switchback flights on corbelled landings climbing the wall to an upper gallery's mouth, loculi beside, a lucernarium above
const stairGallery = room(256, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 47, ref: yf, damp: 10 }); vaultBand(B, 20);
    K.arcosolium(B, 392, yf, 66, 100, { seed: 49, motif: 'doves' }); K.mouth(B, 470, yf, 50, 80, { kind: 'segment', deep: deepGallery({ seed: 9 }) });
    // the upper gallery's mouth the stair climbs to, on the left
    K.flight(B, 330, yf, 96, { rise: 7, run: 10, dir: -1, b: 3, head: 76 }); K.mouth(B, 64, 96, 50, 72, { kind: 'round', deep: deepGallery({ seed: 12 }) }); for (let x = 32; x < 112; x++) { B.px(x, 96, at(TU, 4)); B.px(x, 97, at(TU, 3)); }
    // lamp niches cut along the flight at a hand over the treads, lighting the way up; a handhold groove following the pitch
    for (const k of [3, 9, 15, 21]) { const x = 330 - k * 10 - 4, y = yf - k * 7 - 30; K.lampNiche(B, x, y, { w: 10, h: 13, lit: k === 9 || k === 21, sh: 12 }); }
    for (let x = 120; x < 322; x++) { const y = Math.round(yf - (330 - x) * 0.7 - 46); B.px(x, y, at(TU, 1)); B.px(x, y + 1, at(TU, 4)); }
    floor(B, yf, H); });
});

export const ITEMS = [
  { k: 'par_lamp_corridor', title: 'A lamp-lit corridor of soot-black niches', paint: lampCorridor },
  { k: 'par_collapsed', title: 'A collapsed gallery', paint: collapsed },
  { k: 'par_flooded', title: "The flooded gallery and the Aqueduct's grate", paint: flooded },
  { k: 'par_ossuary_store', title: 'The ossuary store of stone bone-boxes', paint: ossuaryStore },
  { k: 'par_stair_gallery', title: 'A stair gallery cut down through the tufa', paint: stairGallery },
];

// Gallery of Mirrors parallax, part B: the chasm under the bridge, the silvering workshop, the portraits turned to the wall, the crystal room, the smoked-glass
// corridor (roster in _parallax_a.mjs). Each its own wall: rough foundation stone and living rock, random rubble, grey-violet damask, cut-crystal facets, smoked
// glass in an iron grid.
import * as P from './_parallax_kit.mjs';
const { K, W, Cv, room, at, hash, hx, pn, pmod, lit, SV, LQ, MG, CR, VV, ST, WB, FX, NI, Dp, Ms, Hs, Hi, Ir, OL, Po, Bk, Wx, frame, mirror, inside, grow, sd, PROF, castShadow, lathe, profile, shards, rubble, floorSection, voussoirs, glazing, mix } = P;
const IC = [P.Dp[0], P.E.ice[0], P.E.ice[1], P.E.ice[2], P.E.ice[3], P.E.ice[4]];       // CRYSTAL      10 20 39 64 94 133 (cut glass, held low)
const RG = [P.Dp[0], P.Z.ragB[0], P.Z.ragB[1], P.Z.ragB[2], P.Z.ragB[3]];             // canvas backs 10 27 49 76 109
const BK = [P.Dp[0], Bk[1], Bk[2], Bk[3], Bk[4]];                                      // dull timber  10 19 30 45 65
const RK = [P.Dp[0], P.St[0], P.Mb[0], P.St[1], P.Mb[1], P.St[2], P.Mb[2], P.St[3]];   // foundation rock 10 13 24 24 40 38 61 57

// 6: the chasm under the crumbling bridge: the castle's foundation wall far behind; nearer, the bridge's DECK on one tall pier, its span snapped in mid-air
// (voussoirs hanging from the ring, balusters dangling from the coping, a stone falling); the void under it falling to black through LEVEL bands of mist
const bridgeVoid = room(208, (c, H) => { const yR = 104;
  c.layer(0.48, (B) => {
    // the wall: rough-dressed stone in 16 px courses, battered buttresses at uneven places, the culvert and its stain, a blocked window
    for (let y = 0; y < yR; y++) for (let x = 0; x < W; x++) { const cr = Math.floor((yR - 1 - y) / 16), ty = 15 - ((yR - 1 - y) - cr * 16), L0 = 40 + (cr % 3) * 8, off = Math.floor(hx(cr, 0, 11) * 40), u = pmod(x + off, L0), id = hx(Math.floor((x + off) / L0), cr, 12);
      let v = 4 + (id > 0.75 ? 1 : id < 0.25 ? -1 : 0); if (ty === 15 || u === 0) v = 2; else if (ty === 0) v += 1; B.px(x, y, at(RK, v)); }
    for (const [bx, bw] of [[40, 34], [214, 26], [356, 40]]) for (let y = 8; y < yR + 6; y++) { const ww = bw + Math.floor((y - 8) / 16) * 4; for (let k = 0; k < ww; k++) { const xx = Math.round(bx - (ww - bw) / 2 + k); B.px(xx, y, at(RK, k >= ww - 2 ? 7 : k < 2 ? 2 : ((y - 8) % 16 === 0 ? 3 : 5))); } }
    { const cx = 150, cy = 76; for (let y = cy - 10; y < cy + 12; y++) for (let x = cx - 10; x < cx + 10; x++) if (y >= cy || Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < 10) B.px(x, y, Dp[0]); voussoirs(B, cx, cy, 10, 5, Math.PI, 2 * Math.PI, { R: RK, b: 5 });
      for (let y = cy + 12; y < yR + 20; y++) for (let x = cx - 7; x < cx + 7; x++) { if (Math.abs(x + 0.5 - cx) > 6 - (y - cy) * 0.05 - pn(x, y, 4, 16, 4) * 2) continue; const cc = B.get(x, y); if (cc >>> 24) B.px(x, y, lit(cc, -2)); } }
    { const sh = { x: 292, y: 26, w: 18, h: 30, head: 'round' }; B.clip(inside(sh), () => rubble(B, sh.x, sh.y, sh.x + sh.w, sh.y + sh.h, { R: RK, b: 3, bh: 5, bw: 7, seed: 5 })); frame(B, sh, { prof: PROF.stone, R: RK, b: 4 }); }
    // the wall's footing: a plain battered plinth, then nothing (the void)
    for (let x = 0; x < W; x++) for (let y = yR; y < yR + 8; y++) B.px(x, y, at(RK, y === yR ? 6 : y === yR + 7 ? 1 : 3));
  });
  // the void: the dark, two bands of cold mist (dither only along their edges)
  // the void: darker by steps the deeper it goes, to black (no glow, no wave)
  c.layer(0, (B) => { for (let x = 0; x < W; x++) for (let y = 118; y < H; y++) { if (c.T.a(x, y) && c.T.get(x, y) !== Dp[1]) continue; B.px(x, y, at(NI, y < 140 ? 2 : y < 172 ? 1 : 0)); } });
  // the bridge: the deck carried from a pier of the wall (x 34) over one tall pier (x 150) and on, snapped off over the void at x 258 (a deck of 224 px)
  c.layer(0.2, (B) => { const solid = P.bridge(B, [[34, 24], [150, 30], [330, 26]], 76, 112, 34, H, { R: ST, b: 3, broken: [[258, 380]], seed: 17, lost: [[96, 108]] });
    // the ring's voussoirs left hanging at the break, each by a corner, turned a little; two balusters dangling from the coping; a stone falling
    for (const [vx, vy, a] of [[248, 86, 0.2], [254, 90, 0.45], [242, 88, 0.08]]) { const ca = Math.cos(a), sa = Math.sin(a); for (let j = 0; j < 9; j++) for (let k = 0; k < 6; k++) { const X = Math.round(vx + k * ca - j * sa), Y = Math.round(vy + k * sa + j * ca); B.px(X, Y, at(ST, (k === 5 ? 5 : j === 0 ? 5 : 3) - (j === 8 ? 1 : 0))); } }
    for (const [bx, by, a, l] of [[256, 62, 0.35, 13], [262, 66, -0.2, 11]]) for (let j = 0; j < l; j++) { const X = bx + Math.sin(a) * j, Y = by + Math.cos(a) * j, hw = j < 2 || j > l - 3 ? 2 : (j > l * 0.4 && j < l * 0.75 ? 2 : 1); for (let k = -hw; k < hw; k++) B.px(Math.round(X + k), Math.round(Y), at(ST, k >= 0 ? 5 : 3)); }
    for (let j = 0; j < 5; j++) for (let k = 0; k < 6; k++) if (j + k > 1 && j + k < 9) B.px(266 + k, 150 + j, at(ST, j === 0 || k === 5 ? 5 : 3)); });
  // LEVEL bands of mist across the void and over the pier's foot: straight edges, each paler than the dark it crosses, fainter as they go down
  c.layer(0, (B) => { for (const [y0, y1, t, tone] of [[120, 128, 0.6, Ms[0]], [146, 151, 0.5, Ms[0]], [170, 173, 0.4, NI[3]]]) for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const cc = c.T.get(x, y); if (!(cc >>> 24)) continue; B.px(x, y, P.nearest((mix(cc, tone, t) | 0xff000000) >>> 0)); } });
});

// 7: the silvering workshop: a rubble-walled room, the great silvering stone with tin foil, a glass weighted down on it and the mercury trough at its end, a rack of
// plates on edge, foil hung over a pole to flatten, a carrying frame with a sheet strapped in it, a high barred window; a hoist block on the tie-beam
const silveringShop = room(224, (c, H) => { const yF = 206, BK = [Dp[0], P.Bk[0], P.Bk[1], P.Bk[2], P.Bk[3]];   // its timber dark
  c.layer(0, (B) => {
    rubble(B, 0, 14, W, yF, { R: ST, b: 2, bh: 9, bw: 18, seed: 41, spread: 0.12, jd: 1 });
    // the old lime plaster over the rubble (flat stone-grey, a step up), fallen in three places only, where plaster falls (under the beam, up from the floor),
    // each loss ragged, its broken edge pale, a shadow under the plaster on the stones, laths left in one; foxing of damp in small clusters of 2-3 px spots
    { const M = new Uint8Array(W * H), wob = (x, s) => Math.sin(x * 0.11 + s) * 0.6 + Math.sin(x * 0.29 + s * 2.1) * 0.4;
      // three losses to the 512, where plaster falls: one hanging from the tie-beam line, two eaten up from the floor by the damp (one
      // behind the silvering stone, one under the foil); each a ragged edge, never a straight side: [x0, x1, from the beam?, depth, seed]
      const LOSS = [[118, 180, true, 42, 1.3], [50, 140, false, 64, 2.9], [334, 394, false, 30, 4.4]];
      for (const [xa, xb, top, dp, sd] of LOSS) { let x = xa, n = 0; while (x < xb) { const run = 3 + Math.floor(hash(n, 7, sd * 10) * 6), u = (x + run / 2 - xa) / (xb - xa);   // the edge breaks in chunks
          const env = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, u))), 0.5), d = Math.round(dp * env * (0.72 + 0.3 * wob(x, sd) + (hash(n, 8, sd * 10) - 0.5) * 0.3));
          for (let i = 0; i < run && x + i < xb; i++) { const dd = d + (i === 0 || i === run - 1 ? -1 : 0); for (let k = 0; k < dd; k++) { const y = top ? 14 + k : yF - 1 - k; M[y * W + pmod(x + i, W)] = 1; } }
          x += run; n++; } }
      const L0 = (x, y) => y < 14 || y >= yF ? 0 : M[y * W + pmod(x, W)];
      const near = (x, y, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (L0(x + i, y + j)) return true; return false; };
      // the plaster flat; round each loss its broken edge pale, 1 px all round and 2 px in places; in the loss the stones, shadowed under the plaster's thickness
      for (let y = 14; y < yF; y++) for (let x = 0; x < W; x++) { if (L0(x, y)) { if (!L0(x + 1, y - 1) || !L0(x + 2, y - 2)) B.px(x, y, at(ST, 1)); continue; }
        B.px(x, y, at(ST, near(x, y, 1) ? 5 : near(x, y, 2) && hash(x >> 1, y >> 1, 47) < 0.5 ? 4 : 3)); }
      // the laths left in the loss under the beam: 2 px strips across it (lit on top), their ends broken off short of the edge at their own places
      { const [xa, xb] = LOSS[0]; for (let y = 16; y < 14 + LOSS[0][3]; y++) { const q = pmod(y - 16, 5); if (q > 1) continue; const cut = 2 + Math.floor(hash(y >> 2, 3, 46) * 4);
        for (let x = xa; x < xb; x++) if (L0(x, y) && !near(x, y, cut > 4 ? 2 : 1) && !(hash(x >> 3, y >> 2, 45) < 0.12)) B.px(x, y, at(BK, q === 0 ? 4 : 2)); } }
      for (let i = 0; i < 7; i++) { const fx = Math.round(hash(i, 21, 49) * W), fy = yF - 12 - Math.round(hash(i, 22, 49) * 60); for (let k = 0; k < 4 + (i % 3); k++) { const sx = fx + Math.round((hash(i, 30 + k, 49) - 0.5) * 22), sy = fy + Math.round((hash(i, 40 + k, 49) - 0.5) * 14), sw = 2 + (k % 2); if (L0(sx, sy) || L0(sx + sw, sy + 2)) continue; B.rect(sx, sy, sw, 2, at(ST, 2)); } } }
    // the roof: a tie-beam of dark timber across, two struts down to wall posts at uneven places, the boarding over it
    for (let y = 0; y < 14; y++) for (let x = 0; x < W; x++) { const j = y; B.px(x, y, j < 5 ? at(BK, pmod(x, 23) === 0 ? 0 : 1) : j === 5 ? at(BK, 4) : j < 12 ? at(BK, 3 - (j > 9 ? 1 : 0) + (pmod(x + j * 7, 37) < 3 ? -1 : 0)) : at(BK, 1)); }
    for (const [px0, dir] of [[96, 1], [318, -1]]) { for (let y = 14; y < yF; y++) for (let k = 0; k < 7; k++) B.px(px0 + k, y, at(BK, k === 6 ? 4 : k === 0 ? 1 : 2 + (pn(px0 + k, y, 2, 24, 9) > 0.7 ? 1 : 0))); B.seg(px0 + 3 + dir * 4, 60, px0 + 3 + dir * 30, 14, 4, (X, Y, t) => at(BK, 3)); }
    // a high window, barred, the moon's cold in it
    { const sh = { x: 402, y: 30, w: 30, h: 46, head: 'seg', rise: 6 }; B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (x, y) => at(NI, x > 420 ? 6 : 5))); for (const bx of [410, 418, 426]) for (let y = sh.y; y < sh.y + sh.h; y++) B.px(bx, y, Hi[1]); frame(B, sh, { prof: PROF.stone, R: ST, b: 4 }); for (let x = sh.x - 3; x < sh.x + sh.w + 3; x++) { B.px(x, sh.y + sh.h + 6, at(ST, 6)); B.px(x, sh.y + sh.h + 7, at(ST, 3)); } }
    // the hoist: a block hung from the tie-beam, its rope down to a sling round a sheet of glass
    for (let y = 14; y < 26; y++) B.px(204, y, at(SV, 3)); lathe(B, 204, 26, profile([[3, 2, 3, 1], [5, 3.5, 3.5], [2, 2.5, 1.5]]), { R: SV, b: 3 });
    for (const xr of [202, 207]) for (let y = 36; y < 94; y++) { B.px(xr, y, at(BK, (y % 4) < 2 ? 4 : 3)); B.px(xr + 1, y, at(BK, 2)); }
    { const sh = { x: 186, y: 94, w: 40, h: 58 }; mirror(B, sh, { b: 3, fox: 0, seed: 71, sheenX: 0.5 }); frame(B, sh, { prof: [[-1, -1], [1, 1]], b: 3 }); for (let x = 184; x < 228; x++) { B.px(x, 96, at(BK, 3)); B.px(x, 97, at(BK, 2)); } }
    // the silvering stone: a long slab on two piers (top at 36 over the floor), the foil spread, the glass laid on it under iron weights, the trough at the end
    { const x0 = 26, x1 = 172, yt = yF - 36; for (let y = yt; y < yt + 7; y++) for (let x = x0; x < x1; x++) B.px(x, y, at(ST, y === yt ? 6 : y === yt + 1 ? 5 : y === yt + 6 ? 2 : 4 - (pmod(x, 29) === 0 ? 1 : 0)));
      for (const [px0, pw0] of [[34, 18], [140, 20]]) for (let y = yt + 7; y < yF; y++) for (let k = 0; k < pw0; k++) B.px(px0 + k, y, at(ST, k === pw0 - 1 ? 4 : k === 0 ? 2 : 3 - (y % 8 === 0 ? 1 : 0)));
      castShadow(B, x0 - 4, yt + 7, x1, yF, (X, Y) => Y < yt + 7 && Y >= yt && X >= x0 && X < x1, { dx: 2, dy: -3, n: 3, d: -1 });
      for (let x = x0 + 6; x < 120; x++) { B.px(x, yt - 1, at(SV, (pmod(x, 7) < 2 ? 3 : 4) + (x > 100 ? 1 : 0))); B.px(x, yt - 2, pmod(x * 3, 11) < 4 ? at(SV, 5) : at(SV, 4)); }
      for (let x = x0 + 14; x < 104; x++) for (let j = 0; j < 3; j++) B.px(x, yt - 3 - j, at(MG, j === 2 ? 6 : 4 + (x > 90 ? 1 : 0)));
      for (const wx of [30, 50, 72, 92]) for (let j = 0; j < 7; j++) for (let k = 0; k < 6; k++) B.px(x0 + wx - 10 + k, yt - 6 - j, j === 6 ? at(Hi, 3) : at(Hi, k === 5 ? 3 : k === 0 ? 1 : 2));
      for (let y = yt - 6; y < yt; y++) for (let x = 124; x < 166; x++) { const e = Math.min(x - 124, 165 - x, y - (yt - 6)); B.px(x, y, e === 0 ? at(ST, y === yt - 6 ? 6 : 4) : y < yt - 4 ? at(MG, x > 150 ? 7 : 5) : at(ST, 2)); } }
    // a rack of plates set on edge in an A-frame: each plate a dark slab with a cold lit edge, leaning against the next
    { const rx = 248, ry = yF; for (let i = 0; i < 6; i++) { const lean = 3 + i, x0 = rx + i * 7, hgt = 64 - i * 3 - (i === 3 ? 10 : 0); for (let y = ry - hgt; y < ry; y++) { const xx = x0 + Math.round((ry - y) * lean / hgt); B.px(xx, y, at(MG, 6)); B.px(xx + 1, y, at(MG, 3 + (i % 2))); B.px(xx + 2, y, at(MG, 2)); } }
      for (const [a, b2] of [[[244, yF], [262, yF - 80]], [[300, yF], [282, yF - 80]]]) B.seg(a[0], a[1], b2[0], b2[1], 3, (X, Y) => at(BK, 3)); for (let x = 256; x < 290; x++) { B.px(x, yF - 78, at(BK, 4)); B.px(x, yF - 77, at(BK, 2)); }
      for (let x = 240; x < 304; x++) for (let j = 0; j < 5; j++) B.px(x, yF - 5 + j, at(BK, j === 0 ? 4 : 2)); }
    // tin foil hung over a pole to flatten (three sheets of different drops), the pole on two pegs
    { for (let x = 330; x < 392; x++) { B.px(x, 94, at(BK, 4)); B.px(x, 95, at(BK, 2)); } for (const px0 of [332, 388]) { B.px(px0, 96, at(Hi, 2)); B.px(px0, 97, at(Hi, 1)); }
      for (const [fx, fw, fh] of [[336, 14, 52], [352, 18, 70], [374, 12, 40]]) for (let y = 96; y < 96 + fh; y++) for (let x = fx; x < fx + fw; x++) { const cr = pn(x, y, 4, 8, fx) > 0.62, e = x === fx || x === fx + fw - 1; B.px(x, y, e ? at(SV, x === fx ? 2 : 5) : at(SV, cr ? 5 : 3 + (pmod(y, 9) === 0 ? 1 : 0))); } }
    // a carrying frame: two stiles and rails of timber with a sheet of glass strapped in, stood against the wall on its foot rail
    { const x0 = 444, y0 = yF - 70; const sh = { x: x0 + 4, y: y0 + 4, w: 38, h: 62 }; mirror(B, sh, { b: 2, fox: 0, seed: 73, sheenX: 0.6 }); for (let y = y0; y < yF; y++) for (const sx of [x0, x0 + 42]) for (let k = 0; k < 4; k++) B.px(sx + k, y, at(BK, k === 3 ? 4 : 2)); for (const yy of [y0, y0 + 30, yF - 4]) for (let x = x0; x < x0 + 46; x++) for (let k = 0; k < 4; k++) B.px(x, yy + k, at(BK, k === 0 ? 4 : 2));
      for (let y = y0 + 8; y < yF - 6; y += 22) for (let x = x0 - 1; x < x0 + 47; x++) B.px(x, y, at(BK, x % 3 ? 3 : 2)); }
    floorSection(B, yF, H, { R: [P.Dp[0], P.Bk[0], P.Bk[1], P.Bk[2], P.Bk[3], P.Bk[4]], b: 3, seed: 43 });
  });
});

// 8: the portraits turned to the wall: on a grey-violet damask, only their backs (stretcher bars, cross-bars, wedge keys at the inner corners, canvas turned over the
// edges and tacked, a blank label), hung on cords from a picture rail; one huge canvas leant on the floor; no faces anywhere
const damask = (x, y) => { const u = pmod(x, 64), v = pmod(y, 96), cx = 32, cy = 48, dx = Math.abs(u + 0.5 - cx), dy = Math.abs(v + 0.5 - cy), lz = dx / 26 + dy / 40; const on = (lz > 0.78 && lz < 0.86) || Math.hypot(dx / 7, (dy - 4) / 11) < 1 && Math.hypot(dx / 7, (dy - 4) / 11) > 0.7 || (dx < 1.5 && dy > 16 && dy < 26) || Math.hypot(dx, v + 0.5 - 6) < 3.5 || Math.hypot(dx, v + 0.5 - 90) < 3.5; return on; };
const portraitBacks = room(224, (c, H) => { const yR = 22, yD = 182, yF = 214;
  c.layer(0, (B) => {
    for (let y = 0; y < yD; y++) for (let x = 0; x < W; x++) { const ph = pmod(x + (Math.floor(y / 96) % 2) * 32, 64); B.px(x, y, at(Po, 1 + (damask(x + (Math.floor(y / 96) % 2) * 32, y) && pn(x, y, 64, 64, 5) > 0.3 ? 1 : 0))); }
    for (let y = 0; y < 16; y++) for (let x = 0; x < W; x++) B.px(x, y, at(LQ, y < 10 ? 1 : y === 12 ? 4 : 2));
    for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) B.px(x, yR + j, at(SV, [5, 4, 2, 1][j]));
    for (let y = yD; y < H; y++) for (let x = 0; x < W; x++) { const j = y - yD; B.px(x, y, j < 3 ? at(SV, [4, 2, 1][j]) : y < yF ? at(LQ, 2 + (pmod(x - 20, 64) === 0 ? -1 : 0)) : at(LQ, y === yF ? 4 : 1)); }
    // a back: the frame's own lip round it (the black-and-silver moulding seen from behind), dark linen turned over and tacked, the stretcher RAISED 3 px off
    // it (a lit face, a side, a shadow on the linen), wedge keys in the inner corners, a cord up to an S-hook on the rail
    const LN = [Dp[0], P.Ea[1], P.Ea[2], P.Ea[3], P.Ea[4]];   // dark raw linen, grey-plum
    const back = (x0, y0, w, h, o = {}) => { const bw = w > 60 ? 8 : 6;
      castShadow(B, x0 - 7, y0 - 3, x0 + w + 3, y0 + h + 7, (X, Y) => X >= x0 - 3 && X < x0 + w + 3 && Y >= y0 - 3 && Y < y0 + h + 3, { dx: 3, dy: -3, n: 1, d: -1 });
      for (let y = y0 - 3; y < y0 + h + 3; y++) for (let x = x0 - 3; x < x0 + w + 3; x++) { const e = Math.min(x - x0 + 3, x0 + w + 2 - x, y - y0 + 3, y0 + h + 2 - y); if (e > 2) continue; B.px(x, y, e === 0 ? ((y === y0 - 3 || x === x0 + w + 2) ? at(SV, 4) : at(LQ, 1)) : at(LQ, e === 1 ? 2 : 1)); }
      for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) B.px(x, y, at(LN, 2 - (x - x0 < 2 || y0 + h - 1 - y < 2 ? 1 : 0) + (pn(x, y, 64, 8, x0) > 0.78 ? 1 : 0)));
      const bar = (bx, by, bwid, bhgt, vert) => { for (let y = by; y < by + bhgt; y++) for (let x = bx; x < bx + bwid; x++) { const k = vert ? x - bx : y - by, kk = vert ? bwid : bhgt; B.px(x, y, at(BK, vert ? (k === kk - 1 ? 4 : k < 2 ? 2 : 3) : (k === 0 ? 4 : k >= kk - 2 ? 2 : 3))); }
        for (let j = 0; j < 3; j++) { if (vert) for (let y = by + 3; y < by + bhgt; y++) { const X = bx - 1 - j; if (X >= x0 && X < x0 + w) B.px(X, y, at(LN, 1)); } else for (let x = bx; x < bx + bwid - 3; x++) { const Y = by + bhgt + j; if (Y < y0 + h) B.px(x, Y, at(LN, 1)); } } };
      bar(x0 + 1, y0 + 1, w - 2, bw, false); bar(x0 + 1, y0 + h - 1 - bw, w - 2, bw, false); bar(x0 + w - 1 - bw, y0 + 1, bw, h - 2, true); bar(x0 + 1, y0 + 1, bw, h - 2, true);
      if (o.cross) { bar(x0 + (w >> 1) - 3, y0 + bw, 7, h - 2 * bw, true); bar(x0 + bw, y0 + (h >> 1) - 3, w - 2 * bw, 7, false); }
      for (const [cx0, cy0, sx, sy] of [[x0 + 1, y0 + 1, 1, 1], [x0 + w - 2, y0 + 1, -1, 1], [x0 + 1, y0 + h - 2, 1, -1], [x0 + w - 2, y0 + h - 2, -1, -1]]) for (let k = 0; k < bw; k++) B.px(cx0 + sx * k, cy0 + sy * k, at(BK, 1));   // the mitres
      for (const [kx, ky, sx, sy] of [[x0 + bw + 1, y0 + bw + 1, 1, 1], [x0 + w - bw - 2, y0 + bw + 1, -1, 1], [x0 + bw + 1, y0 + h - bw - 2, 1, -1], [x0 + w - bw - 2, y0 + h - bw - 2, -1, -1]]) for (let j = 0; j < 5; j++) for (let k = 0; k < 5 - j; k++) B.px(kx + sx * k, ky + sy * j, at(BK, j === 0 || k === 0 ? 3 : 2));
      for (let x = x0 + 4; x < x0 + w - 4; x += 9) { B.rect(x, y0 - 1, 2, 2, at(SV, 3)); B.rect(x, y0 + h - 1, 2, 2, at(SV, 2)); }
      if (o.label) { const lx = x0 + bw + 6, ly = y0 + h - bw - 17; for (let y = ly; y < ly + 11; y++) for (let x = lx; x < lx + 16; x++) B.px(x, y, at(LN, y === ly || x === lx + 15 ? 4 : 4)); B.rect(lx + 3, ly + 3, 9, 2, at(LN, 2)); B.rect(lx + 3, ly + 7, 6, 2, at(LN, 2)); B.rect(lx, ly + 10, 16, 1, at(LN, 2)); }
      if (o.cord !== false) { const hk = o.hook ?? x0 + (w >> 1), top = yR + 4; for (const s of [-1, 1]) B.seg(hk, top + 3, x0 + (w >> 1) + s * (w * 0.32), y0 - 2, 2, (X, Y) => at(BK, 2)); B.rect(hk - 1, top - 1, 3, 2, at(SV, 5)); B.rect(hk - 1, top + 1, 2, 3, at(SV, 4)); } };
    back(20, 60, 58, 74, { label: true }); back(110, 44, 92, 118, { cross: true, label: true }); back(232, 72, 40, 52, {}); back(300, 50, 68, 88, { cross: true }); back(400, 80, 34, 44, { label: true });
    // the huge canvas leant on the floor against the wall, its foot on a pad of folded cloth
    { const x0 = 424, h = 116, w = 78; back(x0, yF - h, w, h, { cross: true, cord: false }); for (let x = x0 + 6; x < x0 + w - 6; x++) for (let j = 0; j < 3; j++) B.px(x, yF - 1 - j, at(CR, j === 2 ? 3 : 2)); }
  });
});

// 9: the crystal room: walls cased in MIRROR PANELS of every width (20..41) between slim silver fillets (their joints at no common height: no grid), a broad sheen
// across them; crystal festoons swagged from nails under the cornice with drop strings at the nails; two wall lustres of long prisms unlike in size; a glazed
// case of loose drops on trays; a floor girandole of stacked cut knops crowned with prisms
const crystalRoom = room(224, (c, H) => { const yC = 26, yD = 190, yF = 212;
  c.layer(0.12, (B) => {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(LQ, 0));
    // the panels: widths 8..22 (summing to 512), each with one or two joints at its own heights; fillets of silver 2 px; the sheen a broad diagonal band
    const panels = []; { let x = 3, i = 0; while (x < W + 3) { let w0 = 20 + Math.floor(hash(i, 1, 91) * 22); if (W + 3 - x - w0 < 20) w0 = W + 3 - x; panels.push([x, w0, i]); x += w0; i++; } }
    for (const [px0, pw, i] of panels) { const j1 = yC + 30 + Math.floor(hash(i, 2, 91) * 70), j2 = hash(i, 3, 91) > 0.5 ? j1 + 26 + Math.floor(hash(i, 4, 91) * 40) : 9999, dk = hash(i, 5, 91) > 0.8 ? -1 : 0;
      for (let y = yC; y < yD; y++) for (let k = 0; k < pw; k++) { const x = px0 + k; if (k < 2) { B.px(x, y, at(SV, k === 0 ? 2 : 4)); continue; } if (y === j1 || y === j2) { B.px(x, y, at(SV, 3)); continue; }
        const sh = pmod(x + (y - yC) * 0.7, W); let v = 3 + dk + (sh > 150 && sh < 196 ? 1 : 0) + (sh > 166 && sh < 178 ? 1 : 0) + (k === pw - 1 ? 1 : 0); if (k === 2 || y === j1 + 1 || y === j2 + 1) v -= 1; B.px(x, y, at(MG, v)); } }
    for (let f = 0; f < 8; f++) { const fx = Math.floor(hash(f, 1, 94) * W), fy = yD - 6 - Math.floor(hash(f, 2, 94) * 26); for (let k = 0; k < 5; k++) B.rect(fx + Math.floor(hash(f, 10 + k, 94) * 12), fy + Math.floor(hash(f, 20 + k, 94) * 8), 2 + (k % 2), 2, at(MG, 1)); }
    for (const [cx0, cy0] of [[86, 120], [404, 78]]) K.starCrack(B, cx0, cy0, 8, 6);
    // cornice and dado
    for (let x = 0; x < W; x++) { for (let j = 0; j < yC; j++) B.px(x, j, (j < 12 ? NI[1] : j < yC - 5 ? NI[2] : at(LQ, 2))); for (let j = 0; j < 4; j++) B.px(x, yC - 4 + j, at(SV, [5, 3, 4, 1][j])); for (let y = yD; y < yF; y++) B.px(x, y, y === yD ? at(SV, 5) : y === yD + 1 ? at(SV, 2) : (pmod(x - 40, 128) === 0 ? NI[1] : NI[2])); }
    // festoons: crystal beads swagged between nails at uneven places, a drop string at each nail (3-5 drops)
    const nails = [14, 70, 112, 190, 236, 300, 348, 420, 470]; for (let n = 0; n < nails.length; n++) { const a = nails[n], b2 = n + 1 < nails.length ? nails[n + 1] : nails[0] + W, sag = 10 + (b2 - a) * 0.12;
      for (let t = 0; t <= 1; t += 3 / (b2 - a)) { const x = a + (b2 - a) * t, y = yC + 3 + sag * 4 * t * (1 - t); B.rect(Math.round(x), Math.round(y), 2, 2, at(IC, (Math.round(x) % 6) < 3 ? 3 : 2)); }
      B.rect(a - 1, yC, 3, 3, at(SV, 5)); const nd = 3 + (n % 3); for (let d = 0; d < nd; d++) { const y = yC + 5 + d * 6; B.rect(a, y, 2, 4, at(IC, 2)); B.px(a + 1, y, at(IC, 4)); } P.drop(B, a, yC + 5 + nd * 6, 1); }
    // two wall lustres: a silver bracket, a pan, a ring of long prisms (each 2-3 px wide, 8-14 long, lit edge right)
    for (const [lx, ly, s] of [[150, 86, 1], [262, 104, 1.5]]) { const L0 = (v) => Math.round(v * s); for (let k = 0; k < L0(14); k++) B.rect(lx - L0(14) + k, ly - Math.round(k * 0.3), 2, 2, at(SV, 4)); B.rect(lx - L0(16), ly - L0(10), 3, L0(12), at(SV, 3));
      for (let k = -L0(9); k <= L0(9); k++) { B.px(lx + k, ly, at(SV, 5)); B.px(lx + k, ly + 1, at(SV, 3)); } for (let i = 0; i < 7; i++) { const px0 = lx - L0(8) + Math.round(i * L0(16) / 6), len = L0(8 + ((i * 5) % 4) * 2 - Math.abs(i - 3)); for (let j = 0; j < len; j++) { B.px(px0, ly + 2 + j, at(IC, 2)); B.px(px0 + 1, ly + 2 + j, at(IC, j < len - 2 ? 4 : 3)); } B.px(px0, ly + 2 + len, at(IC, 3)); } }
    // a glazed case of loose drops on velvet trays (no phials): four trays, the drops in uneven clusters
    { const vx = 182, vw = 64, vh = 92, y0 = yF - vh; for (let y = y0; y < yF; y++) for (let x = vx; x < vx + vw; x++) { const e = Math.min(x - vx, vx + vw - 1 - x, y - y0); B.px(x, y, e < 3 ? at(LQ, e === 0 ? 1 : x > vx + vw - 4 ? 4 : 2) : at(NI, 1)); }
      for (let x = vx - 2; x < vx + vw + 2; x++) { B.px(x, y0, at(SV, 5)); B.px(x, y0 + 1, at(SV, 3)); }
      for (let t = 0; t < 4; t++) { const ty = y0 + 14 + t * 18; for (let x = vx + 3; x < vx + vw - 3; x++) { B.px(x, ty, at(VV, 3)); B.px(x, ty + 1, at(VV, 2)); B.px(x, ty + 2, at(LQ, 1)); } for (let d = 0; d < 9; d++) { const dx = vx + 6 + Math.floor(hash(d, t, 93) * (vw - 14)); B.rect(dx, ty - 3, 2, 3, at(IC, 3)); B.px(dx + 1, ty - 3, at(IC, 5)); } }
      for (let y = y0 + 3; y < yF; y++) { const x = vx + 8 + Math.round((y - y0) * 0.45); if (x < vx + vw - 4) { B.px(x, y, at(MG, 5)); B.px(x + 1, y, at(MG, 4)); } } }
    // the floor girandole: a lacquer pedestal, a column of cut knops (each a lit lozenge), a pan and a crown of prisms
    { const gx = 344, pb = yF; for (let y = pb - 26; y < pb; y++) for (let k = -9; k <= 9; k++) { if (y < pb - 22 && Math.abs(k) > 7) continue; B.px(gx + k, y, at(LQ, k > 6 ? 4 : y === pb - 26 ? 4 : 2)); }
      for (let n = 0; n < 7; n++) { const ky = pb - 30 - n * 12, kw = 4 + ((n * 3) % 4); for (let j = 0; j < 12; j++) { const hw = Math.round(kw * (1 - Math.abs(j - 6) / 7)); for (let k = -hw; k <= hw; k++) B.px(gx + k, ky - j, at(IC, (k > 0 ? 3 : 2) + (j < 6 && k > 0 ? 1 : 0))); } }
      const py = pb - 30 - 7 * 12; for (let k = -16; k <= 16; k++) { B.px(gx + k, py, at(SV, 5)); B.px(gx + k, py + 1, at(SV, 3)); } for (let i = 0; i < 9; i++) { const px0 = gx - 15 + Math.round(i * 30 / 8), len = 10 + ((i * 7) % 5) - Math.abs(i - 4); for (let j = 0; j < len; j++) { B.px(px0, py + 2 + j, at(IC, 2)); B.px(px0 + 1, py + 2 + j, at(IC, 4)); } }
      for (let j = 0; j < 10; j++) for (let k = -3; k <= 3; k++) if (Math.abs(k) <= 3 - Math.floor(j / 3)) B.px(gx + k, py - 1 - j, at(IC, k > 0 ? 4 : 2)); }
    floorSection(B, yF, H, { R: LQ, b: 2, seed: 19 });
  });
});

// 10: the smoked-glass corridor: walls of smoked glass in a riveted black iron grid (bays of three widths), the next room's columns dim behind the glass, two iron
// doorways into the dark; a floor in section
const smokedCorridor = room(192, (c, H) => { const yT = 18, yF = 176;
  c.layer(0, (B) => {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Hi, 0));
    // behind the glass: the next room, its columns and an arch (painted first, seen through the smoke)
    for (let y = yT; y < yF; y++) for (let x = 0; x < W; x++) { const u = pmod(x - 30, 128), col = u < 16, arch = Math.hypot(u - 72, y - 92) < 56 && Math.hypot(u - 72, y - 92) > 46 && y < 92; let v = 3 + (col ? -1 : 0) + (arch ? -1 : 0) + (col && u > 12 ? 1 : 0) + (y > 150 ? -1 : 0); if (y < 40 && !col) v -= 1; B.px(x, y, at(NI, v)); }
    // the grid: posts at uneven pitch, two transoms, rivets in pairs at every joint
    const posts = [0, 52, 96, 160, 214, 250, 318, 372, 404, 466]; const trs = [62, 128];
    for (let y = yT; y < yF; y++) for (const px0 of posts) for (let k = 0; k < 5; k++) B.px(px0 + k, y, at(Hi, k === 4 ? 3 : k === 0 ? 1 : 2));
    for (let x = 0; x < W; x++) { for (const ty of trs) for (let j = 0; j < 4; j++) B.px(x, ty + j, at(Hi, j === 0 ? 3 : j === 3 ? 1 : 2)); for (let j = 0; j < yT; j++) B.px(x, j, at(Hi, j < 10 ? 1 : j === 12 ? 3 : 2)); }
    for (const px0 of posts) for (const ty of [yT + 2, ...trs.map((t) => t + 1), yF - 3]) { B.px(px0 + 1, ty, at(Ir, 4)); B.px(px0 + 3, ty, at(Ir, 4)); B.px(px0 + 1, ty + 1, at(Hi, 1)); B.px(px0 + 3, ty + 1, at(Hi, 1)); }
    // one pane cracked, one pane gone (the room behind clear in it, a step lighter)
    K.starCrack(B, 130, 100, 11, 7); for (let y = 66; y < 128; y++) for (let x = 323; x < 372; x++) B.px(x, y, lit(B.get(x, y), 1));
    for (const [x0, len] of [[323, 9], [360, 6]]) for (let k = 0; k < len; k++) B.px(x0 + k, 127 - (k % 3 === 1 ? 1 : 0), at(Sk2, 6));
    // the landmark: one great silvered glass let into the iron between two posts, the grid stopped round its iron surround
    { for (let y = yT + 2; y < yF - 1; y++) for (let x = 254; x < 318; x++) { const e = Math.min(x - 254, 317 - x); B.px(x, y, at(Hi, e === 0 ? 1 : x > 313 ? 3 : 2)); }
      for (let x = 254; x < 318; x++) { B.px(x, yT + 2, at(Ir, 4)); B.px(x, yF - 2, at(Hi, 1)); }
      const sh = { x: 264, y: 38, w: 44, h: 126, head: 'round' }; mirror(B, sh, { fox: 0.4, cracks: [[292, 120, 14, 8]], seed: 61, sheenX: 0.3, sheenLen: 0.5 });
      frame(B, sh, { prof: PROF.silver, b: 4, bead: 3, tarn: 0.35, seed: 61 });
      for (let k = -5; k <= 5; k++) for (let j = 0; j < 5 - Math.abs(k) / 2; j++) B.px(286 + k, sh.y - 6 - j, at(SV, j === 0 ? 2 : Math.abs(k) < 2 ? 5 : 4)); }
    // two doorways: iron frames round openings 44 x 76 into the dark
    for (const dx of [178, 420]) { const op = { x: dx, y: yF - 76, w: 44, h: 76 }; for (let y = op.y - 6; y < yF; y++) for (let x = op.x - 6; x < op.x + op.w + 6; x++) { const inO = x >= op.x && x < op.x + op.w && y >= op.y; const e = Math.min(x - (op.x - 6), op.x + op.w + 5 - x, y - (op.y - 6)); B.px(x, y, inO ? at(LQ, y > yF - 6 ? 2 : 0) : at(Hi, e === 0 ? 1 : (x >= op.x + op.w ? 3 : 2))); }
      for (let x = op.x - 6; x < op.x + op.w + 6; x++) B.px(x, op.y - 6, at(Ir, 4)); }
    floorSection(B, yF, H, { R: [Dp[0], Hi[0], Hi[1], Hi[2], Ir[3], Ir[4]], b: 2, seed: 51 });
    // the smoke in the glass: panes a step darker at their heads where the soot of years settled
    for (let y = yT; y < yF; y++) for (let x = 0; x < W; x++) { const cc = B.get(x, y); if (NI.includes(cc) && ((y > yT && y < yT + 8) || (y > trs[0] + 3 && y < trs[0] + 9) || (y > trs[1] + 3 && y < trs[1] + 8))) B.px(x, y, lit(cc, -1)); }
  });
});
const Sk2 = P.Sk;

export const ITEMS = [
  { k: 'par_bridge_void', title: 'The chasm under the bridge: the foundations, the broken lower span, the void', paint: bridgeVoid },
  { k: 'par_silvering_shop', title: 'The silvering workshop: the stone, the foil, the plates on edge', paint: silveringShop },
  { k: 'par_portrait_backs', title: 'The portraits turned to the wall (backs only)', paint: portraitBacks },
  { k: 'par_crystal_room', title: 'The crystal room: cut-glass facets, vitrines, a girandole', paint: crystalRoom },
  { k: 'par_smoked_corridor', title: 'The smoked-glass corridor: an iron grid of smoked panes', paint: smokedCorridor },
];

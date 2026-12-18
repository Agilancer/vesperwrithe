// Gallery of Mirrors parallax, part C: four opaque strips (roster in _parallax_a.mjs): the antechamber of pier glasses (oak boiserie), the lacquer cabinet hall
// (oxblood lacquer), the far end of the gallery (two tiers, fogged), the broken gallery (plaster fallen to lath and rubble). Each wall is its own construction.
import * as P from './_parallax_kit.mjs';
const { room, W, at, hash, hx, pn, pmod, SV, LQ, MG, ST, NI, Dp, Sk, St, Ms, frame, mirror, inside, grow, sd, PROF, lathe, profile, balustrade, glazing, floorSection, rubble, ghostNest, ghostWindows, pierGlass, curioCabinet, shell, cscroll, starCrack, shards, cove, bellRows, castShadow } = P;
const Wd = P.Wd, Ea = P.Ea;

// painted BOISERIE (iron) 10 11 25 42 69 107; black LACQUER glossed iron-blue 10 10 15 33 60 107; old PLASTER (grey-violet) 10 17 17 30 47 71
const WD = [Dp[0], P.Ir[0], P.Ir[1], P.Ir[2], P.Ir[3], P.Ir[4]];   // the boiserie painted iron-blue (no gilt, no oak)
import { ENV, HERO } from '../palette.mjs';
const HL = [Dp[0], Dp[0], P.Hi[0], P.Hi[1], P.Hi[2], P.Hi[3]];   // black lacquer, its gloss iron-blue
const PL = [Dp[0], Dp[1], HERO.trouser[0], HERO.trouser[1], HERO.trouser[2], HERO.trouser[3]];   // old plaster, grey-violet
const LT = [Dp[0], P.Bk[1], P.Bk[2], P.Bk[3], P.Bk[4]];   // lath, grey with age

// a moulded panel: field v, its moulding lit on top and right, shadowed below and left (light up and right)
function panel(T, x, y, w, h, R, v, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); let c = v; if (e === 0) c = (j === 0 || i === w - 1) ? v + 2 : v - 1; else if (e === 1) c = (j === 1 || i === w - 2) ? v - 1 : v + 1; else if (e === 2) c = v; else c = v - (o.sunk ? 1 : 0) + (o.tex ? o.tex(x + i, y + j) : 0); T.px(x + i, y + j, at(R, c)); } }

// 15: the antechamber of pier glasses: oak boiserie, two tall night windows with folded shutters in their reveals, two pier glasses on console tables between
// them (the same pier glass as mib_pier_glasses), a pair of oak doors under an overdoor panel
const pierGlasses = room(256, (ctx, H, T) => { const yC = 22, yD = 210, yF = 244;
  // cornice and frieze
  for (let x = 0; x < W; x++) for (let y = 0; y < yC; y++) { const r = [1, 1, 2, 2, 3, 4, 2, 1, 1, 2, 3, 3, 2, 1, 0, 2, 2, 2, 2, 2, 3, 1][y]; T.px(x, y, at(WD, r)); }
  // the wall: stiles and rails, tall panels above, low panels in the dado, the chair rail
  for (let x = 0; x < W; x++) for (let y = yC; y < yF; y++) T.px(x, y, at(WD, 2));
  for (const [px0, pw] of [[82, 100], [262, 76], [440, 88]]) { panel(T, px0, yC + 10, pw, yD - yC - 22, WD, 2, { sunk: true }); panel(T, px0, yD + 6, pw, yF - yD - 12, WD, 2); }
  for (let x = 0; x < W; x++) { T.px(x, yD - 2, at(WD, 4)); T.px(x, yD - 1, at(WD, 3)); T.px(x, yD, at(WD, 1)); T.px(x, yC, at(WD, 0)); }
  // two windows: the architrave, the reveal with its folded shutters, the night (cloud banks, no moon), the glazing bars, the sill and the seat under it
  for (const [wx, ww, head, br] of [[16, 56, 'seg', null], [196, 60, 'round', [1, 2]]]) { const sh = { x: wx, y: 44, w: ww, h: yD - 50, head, rise: 10 }; frame(T, sh, { prof: PROF.stone, R: ST, b: 3, seed: wx }); const ins = inside(sh);
    for (let y = sh.y; y < sh.y + sh.h; y++) for (let x = sh.x; x < sh.x + sh.w; x++) { if (!ins(x, y)) continue; const i = x - sh.x, rv = 7; if (i < rv || i >= ww - rv) { const k = i < rv ? i : ww - 1 - i; T.px(x, y, at(WD, (i < rv ? 3 : 1) + (k === 0 ? -1 : 0) + (pmod(y - sh.y, 40) < 2 ? -1 : 0))); continue; }
      const q = (y - sh.y) / sh.h, cl = pn(x, y, 64, 16, 9 + wx); T.px(x, y, at([Dp[0], Sk[0], Sk[1], Sk[2], Sk[3], Sk[4]], q < 0.3 ? 2 : q < 0.75 ? 3 : 2 + (cl > 0.68 ? 1 : 0) + (cl > 0.85 ? 1 : 0))); }
    const gl = { x: sh.x + 7, y: sh.y, w: ww - 14, h: sh.h, head, rise: 10 };
    if (br) { const [bc, brw] = br, pw0 = Math.round(gl.w / 3), bx = gl.x + bc * pw0, by = gl.y + 30 + brw * 26; for (let y = by; y < by + 26; y++) for (let x = bx; x < bx + pw0; x++) if (hash(x, y >> 2, 4) > 0.2 || y > by + 6) T.px(x, y, at(Sk, 1)); }
    glazing(T, gl, { px: Math.round(gl.w / 3), py: 26, bar: WD[2], barLit: WD[4], mul: WD[2], mulLit: WD[4] });
    for (let x = sh.x - 4; x < sh.x + sh.w + 4; x++) { T.px(x, yD - 4, at(WD, 5)); T.px(x, yD - 3, at(WD, 3)); T.px(x, yD - 2, at(WD, 1)); }
    panel(T, sh.x, yD + 6, sh.w, yF - yD - 12, WD, 1);
    if (br) shards(T, sh.x + 10, sh.x + sh.w - 10, yD - 5, 4, 5, 1); }
  // the pier glasses
  pierGlass(T, 132, yF, 40, 120, { on: 'clock', crest: 'shell', seed: 21, ghost: ghostWindows({ pitch: 64, ww: 18, wt: 40, wb: 160, fy: 200, phase: 7 }), lost: [[118, 150, 4]] });
  pierGlass(T, 300, yF, 34, 112, { on: 'urn', crest: 'bell', seed: 22, cracks: [[306, 118, 12, 7]], ghost: ghostWindows({ pitch: 64, ww: 16, wt: 44, wb: 160, fy: 200, phase: 30 }) });
  // the doors: two oak leaves under an overdoor panel, a step of shadow under them
  { const dx = 368, dw = 56, dy = 152; frame(T, { x: dx, y: dy, w: dw, h: yF - dy }, { prof: PROF.lacquer, R: WD, b: 3 }); for (const lx of [dx, dx + dw / 2]) { panel(T, lx, dy, dw / 2, yF - dy, WD, 2); panel(T, lx + 5, dy + 6, dw / 2 - 10, 40, WD, 2, { sunk: true }); panel(T, lx + 5, dy + 52, dw / 2 - 10, 30, WD, 2, { sunk: true }); }
    T.rect(dx + dw / 2 - 1, dy, 2, yF - dy, at(WD, 0)); for (const s of [-4, 2]) T.rect(dx + dw / 2 + s, dy + 50, 2, 5, at(SV, 5));
    panel(T, dx - 4, dy - 42, dw + 8, 30, WD, 2); shell(T, dx + dw / 2, dy - 18, 9, { R: WD, b: 3 }); for (let x = dx - 8; x < dx + dw + 8; x++) { T.px(x, dy - 12, at(WD, 4)); T.px(x, dy - 11, at(WD, 2)); T.px(x, dy - 44, at(WD, 4)); T.px(x, dy - 45, at(WD, 3)); } }
  // skirting and the parquet's lip, in section
  for (let x = 0; x < W; x++) { T.px(x, yF - 1, at(WD, 3)); }
  floorSection(T, yF, H, { R: WD, b: 2, seed: 15 });
}, { bg: WD[2] });

// 16: the lacquer cabinet hall: oxblood lacquer walls in tall bordered panels, a cabinet of curiosities shut and one standing open (the same cabinet as
// mib_curio_cabinet), a low chest on its stand with a covered jar, a folding screen of six leaves catching the light leaf by leaf
const lacquerHall = room(224, (ctx, H, T) => { const yC = 16, yF = 208;
  for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) T.px(x, y, at(HL, 2));
  for (let x = 0; x < W; x++) for (let y = 0; y < yC; y++) { const r = [1, 1, 2, 3, 2, 2, 1, 1, 2, 4, 3, 2, 2, 1, 1, 0][y]; T.px(x, y, y === 9 ? at(SV, 3) : at(HL, r)); }
  // the panels: borders of a dim silver bead, each panel's lacquer with long faint brush lanes
  let x = 6; for (const pw of [70, 58, 84, 46, 76, 64, 66, 30]) { const y0 = yC + 8, h0 = yF - yC - 30; for (let j = 0; j < h0; j++) for (let i = 0; i < pw - 6; i++) { const e = Math.min(i, j, pw - 7 - i, h0 - 1 - j); const X = x + 3 + i, Y = y0 + j; T.px(X, Y, e === 0 ? at(SV, j === 0 || i === pw - 7 ? 3 : 1) : e === 1 ? at(HL, 1) : at(HL, 2 + (pn(X, Y, 128, 8, 61) > 0.8 ? 1 : 0))); } x += pw; }
  for (let X = 0; X < W; X++) { for (let y = yF - 18; y < yF; y++) T.px(X, y, at(HL, y === yF - 18 ? 4 : y === yF - 17 ? 1 : y > yF - 4 ? 1 : 2)); }
  // the folding screen: six leaves of black lacquer, each leaf lit or turned from the light, their hinges
  { let sx = 396; const sw = [14, 12, 15, 13, 14, 12], top = yF - 120; sw.forEach((w0, k) => { const litL = k % 2 === 1; for (let y = top + (k % 3 === 1 ? 2 : 0); y < yF - 2; y++) for (let i = 0; i < w0; i++) { const e = Math.min(i, w0 - 1 - i, y - top); T.px(sx + i, y, at(LQ, (litL ? 3 : 1) + (e === 0 ? (litL ? 1 : -1) : 0) + (y > top + 14 && y < top + 20 ? -1 : 0))); }
      for (const [py, ph] of [[top + 8, 58], [top + 72, 34]]) for (let j = 0; j < ph; j++) for (let i = 3; i < w0 - 3; i++) { const e = Math.min(i - 3, j, w0 - 4 - i, ph - 1 - j); if (e === 0) T.px(sx + i, py + j, at(SV, litL ? (j === 0 || i === w0 - 4 ? 4 : 2) : (j === 0 || i === w0 - 4 ? 2 : 1))); }
      for (const hy of [top + 24, yF - 30]) T.rect(sx + w0 - 1, hy, 2, 4, at(SV, litL ? 5 : 3)); sx += w0; }); }
  // the low chest on its stand, a covered jar on it
  { const cx = 196, w = 72, yS = yF - 26, h = 40; for (let y = yS - h; y < yS; y++) for (let X = cx - w / 2; X < cx + w / 2; X++) T.px(X, y, at(LQ, 2 + (X >= cx + w / 2 - 2 ? 2 : 0) + (y === yS - h ? 2 : 0)));
    for (const dx of [-w / 2 + 4, 4]) { panel(T, cx + dx, yS - h + 6, w / 2 - 8, h - 12, LQ, 2); T.rect(cx + dx + (w / 2 - 8) / 2 - 3, yS - h / 2 - 3, 6, 6, at(SV, 4)); T.rect(cx + dx + (w / 2 - 8) / 2, yS - h / 2 - 3, 3, 6, at(SV, 5)); }
    for (const [lx] of [[cx - w / 2 + 2], [cx + w / 2 - 6]]) { T.rect(lx, yS, 4, yF - yS, at(LQ, 2)); T.rect(lx + 2, yS, 2, yF - yS, at(LQ, 4)); T.rect(lx - 1, yF - 3, 6, 3, at(SV, 3)); }
    for (let X = cx - w / 2 - 2; X < cx + w / 2 + 2; X++) { T.px(X, yS, at(LQ, 3)); T.px(X, yS + 1, at(LQ, 1)); }
    lathe(T, cx - 12, yS - h - 26, profile([[2, 1, 1], [3, 3, 5], [2, 7, 7], [12, 8, 10, 2], [6, 9, 5, 1], [2, 5, 6]]), { R: SV, b: 3 }); }
  curioCabinet(T, 82, yF, 62, 172, { seed: 3, ghost: ghostNest({ x: 60, y: 60, w: 22, h: 80 }) });
  curioCabinet(T, 316, yF, 58, 160, { open: true, seed: 4, cracks: [[300, 110, 8, 5]] });
  floorSection(T, yF, H, { R: LQ, b: 2, seed: 16 });
}, { bg: HL[2] });

// 17: the far end of the gallery: two tiers of mirror bays between stone piers, an entablature, the balustraded upper walk, the cove over it; one wide way on
// into the dark (64 px); compressed, fogged deep, finer than any near strip
const farGallery = room(176, (ctx, H, T) => { ctx.layer(0.6, (B) => { const yU = 26, yW = 80, yE = 96, yF = 164;
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) B.px(x, y, at(ST, 2));
    for (let x = 0; x < W; x++) for (let y = 0; y < yU; y++) B.px(x, y, at(LQ, y < 10 ? 0 : y < 20 ? 1 : y === yU - 1 ? 4 : 2));
    // upper tier: small arched glasses between pilasters, uneven
    // upper tier: glass bays of uneven widths, broken by two BLIND bays (a sunk panel, a plaque) and two COLLAPSES (the wall fallen through to the dark)
    const UP = [[44, 'b'], [26], [34], [18], [52, 'c'], [30], [22], [60, 'b'], [28], [36], [20], [42], [24]]; UP.push([512 - UP.reduce((t, [w0]) => t + w0, 0), 'c']); const falls = [];
    let x = 4; for (const [bw, ty] of UP) { B.rect(x, yU, 4, yW - yU, at(ST, 3)); B.rect(x + 3, yU, 1, yW - yU, at(ST, 5));
      if (ty === 'b') { const pn0 = { x: x + 9, y: yU + 8, w: bw - 14, h: yW - yU - 16 }; frame(B, pn0, { prof: [[-1, -1], [1, 1], [0, 0]], R: ST, b: 4 }); B.rect(x + bw / 2 - 5, yU + 20, 10, 7, at(ST, 4)); B.rect(x + bw / 2 - 5, yU + 20, 10, 1, at(ST, 5)); }
      else if (ty === 'c') { falls.push([x + 4, x + bw]); for (let X = x + 5; X < x + bw - 1; X++) { const top = yU + 6 + Math.floor(hash(Math.floor(X / 5), 3, 55) * 14) + Math.abs(X - (x + bw / 2)) * 0.3; for (let y = Math.round(top); y < yW; y++) B.px(X, y, y < top + 2 ? at(ST, 1) : at(NI, 0)); }
        for (let k = 0; k < 5; k++) { const rx = x + 8 + Math.floor(hash(k, 4, 55) * (bw - 16)); B.rect(rx, yW - 5 - (k % 2) * 3, 5, 4, at(ST, 3)); B.rect(rx, yW - 5 - (k % 2) * 3, 5, 1, at(ST, 5)); } }
      else { const k0 = Math.round(x / 7) % 4, sh = { x: x + 8, y: yU + 8, w: bw - 12, h: yW - yU - 14, head: ['round', 'seg', 'flat', 'round'][k0], rise: 5 }; if (sh.w > 6) { mirror(B, sh, { fox: 0.2, seed: x, sheenX: 0.5, sheenLen: 0.5, b: 2 }); frame(B, sh, { prof: [[-1, -1], [1, 1], [0, 0]], b: 4 }); } }
      x += bw; }
    // the upper walk: entablature and balustrade
    for (let X = 0; X < W; X++) for (let j = 0; j < yE - yW; j++) B.px(X, yW + j, at(ST, j === 0 ? 5 : j < 3 ? 4 : j === 8 ? 5 : j === yE - yW - 1 ? 1 : 3));
    balustrade(B, 0, W, yW, 16, { R: ST, b: 3, pitch: 8, gap: (X) => falls.some(([a, c2]) => pmod(X - a, W) < c2 - a - 6) });
    // lower tier: taller bays on piers; the way on, open and dark
    x = 10; for (const bw of [46, 38, 54, 68, 42, 50, 36, 62, 44, 72]) { B.rect(x, yE, 6, yF - yE, at(ST, 3)); B.rect(x + 5, yE, 1, yF - yE, at(ST, 5)); const sh = { x: x + 10, y: yE + 10, w: bw - 16, h: yF - yE - 14, head: bw > 50 ? 'round' : 'seg', rise: 7 };
      if (bw === 72) { const op = { x: x + 4, y: yE + 4, w: 64, h: yF - yE - 4, head: 'round' }; B.clip(inside(op), () => B.rect(op.x, op.y, op.w, op.h, at(NI, 0))); frame(B, op, { prof: PROF.stone, R: ST, b: 3 }); for (let y = yF - 14; y < yF; y++) for (let X = op.x + 6; X < op.x + op.w - 6; X++) B.px(X, y, at(ST, y === yF - 14 ? 3 : 1)); }
      else if (bw === 38) { B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (X, Y) => at(LQ, pmod(X - sh.x, 7) === 0 ? 0 : 1))); frame(B, sh, { prof: PROF.slim, b: 3 }); }
      else if (bw === 36) { const nc = { x: x + 11, y: yE + 12, w: bw - 18, h: yF - yE - 16, head: 'round' }; B.clip(inside(nc), () => B.rect(nc.x, nc.y, nc.w, nc.h, at(ST, 1))); frame(B, nc, { prof: [[-1, -1], [1, 1], [0, 0]], R: ST, b: 4 }); const ux = x + bw / 2 + 2; B.rect(ux - 5, yF - 22, 10, 18, at(ST, 3)); B.rect(ux + 2, yF - 22, 3, 18, at(ST, 5)); lathe(B, ux, yF - 40, profile([[2, 1, 1], [9, 3, 5, 2], [4, 4, 2, 1], [2, 2, 3]]), { R: ST, b: 4 }); }
      else if (bw === 44) { mirror(B, sh, { fox: 0.3, seed: x + 5, b: 2 }); frame(B, sh, { prof: PROF.slim, b: 4 }); P.crape(B, sh.x - 4, sh.x + sh.w + 4, sh.y - 6, sh.y + sh.h - 8, [sh.x - 2, sh.x + sh.w / 2, sh.x + sh.w + 2], { seed: 8 }); }
      else { const sq = bw === 50 || bw === 62; const s2 = sq ? { ...sh, y: sh.y + 12, h: sh.h - 12, head: 'flat' } : sh; mirror(B, s2, { fox: 0.3, seed: x + 5, sheenX: 0.45, sheenLen: 0.5, b: 2, ghost: ghostNest(s2, { q: 0.7, n: 4 }) }); frame(B, s2, { prof: PROF.slim, b: 4 }); if (sq) { const pn0 = { x: sh.x + 4, y: yE + 6, w: sh.w - 8, h: 8 }; frame(B, pn0, { prof: [[-1, -1], [1, 1], [0, 0]], R: ST, b: 4 }); } } x += bw; }
    floorSection(B, yF, H, { R: ST, b: 2, seed: 17 });
  }, Sk[1]); }, { bg: Dp[1] });

// 18: the broken gallery: the plaster fallen in sheets to its lath and, where the lath is gone, to the rubble wall; the frames still up have lost their glass; one hangs
// askew on a single nail, one leans on the floor, one is only a clean patch on the plaster where it hung; the debris along the skirting
const brokenGallery = room(224, (ctx, H, T) => { const yC = 20, yF = 206;
  const studs = [30, 74, 120, 168, 210, 258, 300, 348, 392, 436, 484];
  const inFrame = (x, y) => x >= 90 && x < 152 && y >= 56 && y < 158 && !(y < 66 && Math.abs(x - 121) > 31 - (y - 56) * 0.4);
  const fallen = (x, y) => { if (inFrame(x, y)) return true; const v = pn(x, y, 128, 64, 81) * 0.7 + pn(x, y, 32, 32, 82) * 0.3; return v > 0.6 + (y < yC + 20 ? 0.1 : 0); };
  const bare = (x, y) => pn(x, y, 64, 32, 83) > 0.62;   // where the lath has gone too, the rubble shows
  rubble(T, 0, yC, W, yF, { R: ST, b: 2, seed: 18, bh: 10, bw: 18, spread: 0.12, jd: 1 });
  for (let y = yC; y < yF; y++) for (let x = 0; x < W; x++) { if (!fallen(x, y)) { const up = fallen(x, y - 1) || fallen(x + 1, y) || fallen(x, y - 2) || fallen(x + 2, y), dn = fallen(x, y + 1) || fallen(x - 1, y); T.px(x, y, at(PL, 3 + (up ? 1 : dn ? -1 : 0) )); continue; }
    if (!fallen(x + 2, y - 2) || !fallen(x + 1, y - 1)) { T.px(x, y, at(Dp, 1)); continue; }
    if (bare(x, y) || inFrame(x, y) && pn(x, y, 32, 32, 87) > 0.5) continue; const ls = pmod(y - yC, 5), stud = studs.some((s) => pmod(x - s, W) < 4); if (stud) { T.px(x, y, at(LT, pmod(x - studs.find((s) => pmod(x - s, W) < 4), W) === 3 ? 3 : 2)); continue; } if (ls < 3 && hash(x >> 4, (y - yC) / 5 | 0, 85) > 0.12) T.px(x, y, at(LT, ls === 0 ? 3 : 2)); }
  // the cornice, broken
  for (let x = 0; x < W; x++) for (let y = 0; y < yC; y++) { const gone = pn(x, 0, 64, 1, 86) > 0.7 && y > 4; if (gone) { T.px(x, y, at(LT, y % 4 < 2 ? 2 : 1)); continue; } T.px(x, y, at(PL, [1, 1, 2, 3, 2, 2, 4, 3, 2, 2, 1, 2, 3, 3, 2, 2, 1, 1, 2, 4][y])); }
  // the frames: the great one with its glass and backing gone (lath and rubble through it), the askew one, the clean patch, the leaning oval
  { const sh = { x: 86, y: 58, w: 70, h: 104, head: 'seg', rise: 10 }; frame(T, sh, { prof: PROF.silver, b: 3, seed: 18 }); shards(T, sh.x + 2, sh.x + sh.w - 2, sh.y + sh.h - 1, 6, 18, 1); for (let k = 0; k < 4; k++) { const sx = sh.x + 8 + k * 17 + (k * 7) % 5; T.poly([[sx, sh.y], [sx + 6, sh.y], [sx + 2, sh.y + 8 + k * 3]], at(MG, 4)); } }
  { const cx = 300, cy = 104, w = 54, h = 66, a = -0.24, ca = Math.cos(a), sa = Math.sin(a); const E = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca; return Math.min(w / 2 - Math.abs(u), h / 2 - Math.abs(v)); };
    // the edges are taken from the 4-neighbours, so every outline is one pixel thin on its steps (no doubled corners)
    for (let y = 50; y < 160; y++) for (let x = 250; x < 352; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca, e = E(x, y); if (e < 0 || e >= 7) continue; const lt = (v < 0 && -v > Math.abs(u) * h / w) || (u > 0 && Math.abs(v) <= u * h / w);
      const n4 = [E(x - 1, y), E(x + 1, y), E(x, y - 1), E(x, y + 1)], outer = n4.some((q) => q < 0), inner = n4.some((q) => q >= 7); T.px(x, y, at(SV, (outer ? 2 : inner ? 3 : e < 4 ? 4 : 5) + (lt ? 1 : -1))); }
    const nx = cx + (-w / 2 + 4) * ca - (-h / 2) * sa, ny = cy + (-w / 2 + 4) * sa + (-h / 2) * ca; T.seg(nx, ny, 286, 60, 2, at(LT, 1)); T.rect(285, 58, 3, 3, at(SV, 4)); castShadow(T, 250, 50, 352, 160, (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca; return Math.min(w / 2 - Math.abs(u), h / 2 - Math.abs(v)) >= 0 && Math.min(w / 2 - Math.abs(u), h / 2 - Math.abs(v)) < 7; }); }
  { const px0 = 418, py0 = 70, pw = 46, ph = 58; for (let y = py0; y < py0 + ph; y++) for (let x = px0; x < px0 + pw; x++) if (!fallen(x, y)) T.px(x, y, at(PL, 4 - (x === px0 || y === py0 + ph - 1 ? 1 : 0))); T.rect(px0 + pw / 2 - 1, py0 - 12, 3, 3, at(SV, 4)); T.seg(px0 + pw / 2, py0 - 9, px0 + pw / 2 - 5, py0 + 2, 2, at(LT, 1)); }
  // skirting, floorboards in section, the debris heaped along the wall
  for (let x = 0; x < W; x++) for (let y = yF - 10; y < yF; y++) T.px(x, y, at(PL, y === yF - 10 ? 4 : y > yF - 3 ? 1 : 2));
  floorSection(T, yF, H, { R: [Dp[0], P.Bk[1], P.Bk[2], P.Bk[3], P.Bk[4]], b: 2, seed: 18 });
  // the debris: low mounds of plaster lumps along the skirting, a few laths lying across them
  for (const [mx, mw, mh] of [[52, 84, 14], [232, 58, 9], [458, 74, 12]]) { for (let k = 0; k < mw / 2.5; k++) { const t = hash(k, mx, 1), cx = Math.round(mx + t * mw), cw = 4 + Math.floor(hash(k, mx, 2) * 6), ch = 3 + Math.floor(hash(k, mx, 3) * 3), top = yF - ch - Math.round((mh - ch) * Math.sin(Math.PI * t) * (0.5 + 0.5 * hash(k, mx, 4)));
      for (let j = 0; j < ch; j++) for (let i = 0; i < cw - (j === 0 ? 2 : 0); i++) T.px(cx + i + (j === 0 ? 1 : 0), top + j, at(PL, j === 0 ? 5 : i === cw - 1 ? 4 : j === ch - 1 ? 2 : 3)); }
    for (let k = 0; k < 3; k++) { const lx = mx + 8 + hash(k, mx, 6) * (mw - 30), ly = yF - 4 - hash(k, mx, 7) * mh * 0.6, ln = 16 + hash(k, mx, 8) * 14, dy = (hash(k, mx, 9) - 0.5) * 8; T.seg(lx, ly, lx + ln, ly + dy, 2, at(LT, 2)); T.seg(lx, ly - 1, lx + ln, ly + dy - 1, 1, at(LT, 4)); } }
  // the oval leant against the skirting, its glass star-cracked
  { const sh = { x: 372, y: 150, w: 30, h: 46, head: 'oval' }; mirror(T, sh, { fox: 0.5, seed: 19, sheenX: 0.5, b: 2, cracks: [[386, 170, 10, 7]] }); frame(T, sh, { prof: PROF.slim, b: 4 }); }
}, { bg: PL[2] });

export const ITEMS = [
  { k: 'par_pier_glasses', title: 'An antechamber of pier glasses between tall night windows', paint: pierGlasses },
  { k: 'par_lacquer_hall', title: 'The lacquer cabinet hall, one cabinet standing open', paint: lacquerHall },
  { k: 'par_far_gallery', title: "The gallery's far end: two tiers of mirror bays, the upper walk", paint: farGallery },
  { k: 'par_broken_gallery', title: 'The broken gallery: plaster fallen to lath, frames without glass', paint: brokenGallery },
];

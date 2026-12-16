// Dukes' Row parallax, part C: the orangery, the stair hall, the grotto, the gazebo terrace. See _parallax_a.mjs for the roster.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, wm, at, hash, pn, Ls, DR, STU, St, Gd, Ir, Dp, Cd, Sk, Bk, Gr, YEW, BOX, Hl, GG, Pl, Wd, Wt, Mi, Fs } = P;

const gravel = (B, g, H) => { for (let x = 0; x < W; x++) for (let y = g; y < H; y++) B.px(x, y, y === g ? St[3] : ((x * 5 + y * 3) % 8) < 3 ? St[2] : St[1]); };
function farCones(B, H, g, o = {}) { const M = wm(H); K.hedgeMask(M, -2, 514, g, o.hh ?? 26); for (let i = 0; i < 8; i++) { const cx = 32 + i * 64 + (o.dx ?? 0); K.shapes.cone(M, cx, g - 4, o.w ?? 26, (o.h ?? 96) - (i & 1) * 18); } K.clipped(B, M, 0, 0, W, g, { b: 1.8, seed: o.seed ?? 3, marks: 0.6 }); }
function farHouse(B, H, x0, w, top, sd) { K.stucco(B, x0, top + 6, x0 + w, H, { b: 2.5, seed: sd }); K.band(B, x0, x0 + w, top, 'cornice', { ov: 2 }); K.balustrade(B, x0, x0 + w, top, { h: 22, dw: 10, n: 4, pitch: 7 }); for (let i = 0; i < w / 64; i++) K.sash(B, x0 + 32 + i * 64, top + 16, 22, 34, { head: i & 1 ? 'seg' : 'tri', lit: hash(x0 + i, 3, sd) > 0.6, seed: sd + i }); }
// an orange tree set out in its Versailles box: the clipped ball of leaves, a few dull fruit, a straight stem
function orangeTree(B, cx, g, H, sd) { const top = K.tub(B, cx, g, 24, 20, { b: 2.4 }); for (let y = top - 30; y < top; y++) { B.px(cx, y, Bk[2]); B.px(cx + 1, y, Bk[3]); } const M = wm(H); M.ell(cx, top - 44, 16, 17); K.clipped(B, M, cx - 20, top - 64, cx + 20, top - 24, { R: BOX, b: 1.5, seed: sd });
  for (let k = 0; k < 9; k++) { const ox = cx - 12 + Math.floor(hash(k, cx, sd) * 24), oy = top - 58 + Math.floor(hash(k, cx + 1, sd) * 26); if (M.get(ox, oy) && M.get(ox + 1, oy + 1)) { B.px(ox, oy, Fs[4]); B.px(ox + 1, oy, Fs[3]); B.px(ox, oy + 1, Fs[3]); B.px(ox + 1, oy + 1, Fs[2]); } } }

// 9: THE ORANGERY FRONT: eight bays of 64 between rusticated piers, each a tall round-headed sash with a tree in its box behind the glass (the bgobj's own bay),
// every fourth bay an arched door under a segmental pediment (so the pitch is 256); a dentil cornice with gilt swags in the frieze, a balustrade with urns
// (dies 64, urns 128); orange trees set out along the walk on 256; far off, cones and a house top
const orangery = strip(240, { nStars: 18, starY: 40, seed: 31 }, [
  { t: 0.66, fn: (B, H) => { farHouse(B, H, 96, 128, 6, 91); farCones(B, H, H - 60, { seed: 92, h: 120 }); } },
  { t: 0.04, fn: (B, H) => { const g = H - 4, pl = 10, ys = g - pl, wh = 124, ww = 34, top = ys - wh - 18, sd = 93; gravel(B, g, H);
    for (let y = ys; y < g; y++) for (let x = 0; x < W; x++) B.px(x, y, at(DR, 2.9 + (y === ys ? 1.2 : y === g - 1 ? -1 : 0)));
    K.vermic(B, 0, top, W, ys, { ch: 10, bl: 32, seed: sd, b: 2.8, plain: true });
    for (let i = 0; i < 8; i++) { const cx = 32 + i * 64; if (i % 4 === 3) { K.doorway(B, cx, ys, { kind: 'arch', w: 42, h: 72, fan: 21, fanLit: i === 3 }); for (let k = 0; k < 2; k++) for (let y = ys + k * 5; y < ys + 5 + k * 5; y++) for (let x = cx - 30 - k * 6; x < cx + 30 + k * 6; x++) if (y < g) B.px(x, y, at(DR, 3 + (y === ys + k * 5 ? 1 : 0))); continue; } K.orangeryBay(B, cx, ys, ww, wh, sd + i, { glimmer: i === 5 }); }
    const yC = top - 13; K.band(B, -4, W + 4, yC, 'dentil', { ov: 5, seed: sd }); for (let y = yC + 8; y < top; y++) for (let x = 0; x < W; x++) B.px(x, y, at(STU, 3 + (y === top - 1 ? -1 : 0)));
    for (let i = 0; i < 8; i++) { const cx = 32 + i * 64; for (let k = -1; k <= 1; k += 2) for (let t = 0; t < 12; t++) B.px(cx + k * t, yC + 9 + Math.round(Math.sin(t / 11 * Math.PI) * 2), t % 3 === 0 ? Gd[2] : Gd[1]); }
    const dies = K.balustrade(B, -3, 515, yC, { h: 28, dw: 14, n: 6, pitch: 8, seed: sd }); dies.forEach((dx, i) => { if (i % 2 === 1) K.urn(B, dx, yC - 28, 16, {}); });
    for (const cx of [224, 480]) { const pw = 96, r = (pw * pw / 4 + 22 * 22) / 44, yc = yC + r - 22; for (let y = yC - 24; y < yC; y++) for (let x = cx - pw / 2; x < cx + pw / 2; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (d > r) continue; B.px(x, y, d > r - 2 ? at(DR, 4) : d > r - 5 ? at(DR, 3) : d > r - 6 ? at(DR, 1.4) : at(STU, 2.4)); } K.cartouche(B, cx, yC - 10, 6); }
    for (const cx of [96, 352]) orangeTree(B, cx, g, H, sd + cx);
    K.moss(B, 0, yC - 30, W, yC + 10, 0.06, 7); } },
]);

// 10: THE STAIR HALL (inside): an imperial stair in grey stone, two flights rising from the far ends to a landing in the middle at 112, a plum runner held by
// gilt rods on every tread, gilt wrought rails; the gallery runs across at the landing's height with its gilt railing; on it, two pedimented doorcases (on 256)
// and between them panels of grey stone; under the landing a shell-headed niche holding a bronze urn; the coved ceiling opens at the middle into a glazed
// lantern with the night in it
const stairHall = strip(256, { nStars: 10, starY: 30, seed: 33, bot: 2.2, y1: 40 }, [
  { t: 0, sheen: false, fn: (B, H) => { const gl = H - 112, cove = 34, sd = 101;
    // honey stucco walls (the Row's own render, not the Barbican's slate ashlar), the cove over them in the same honey shading up into the dark
    K.stucco(B, 0, cove, W, H, { b: 2.8, seed: sd });
    for (let y = 0; y < cove; y++) for (let x = 0; x < W; x++) B.px(x, y, at(STU, 0.6 + y / cove * 2));
    for (let x = 0; x < W; x++) { B.px(x, cove, Gd[1]); B.px(x, cove + 1, Gd[2]); for (let j = 2; j < 8; j++) B.px(x, cove + j, at(DR, 2.8 + (j === 2 ? 0.8 : j === 7 ? -1.2 : 0) + ((j === 4 || j === 5) && x % 8 === 0 ? -1 : 0))); }
    // gilt-lined panels between the doorcases: a sunk field, its gilt fillet lit on the top and right, the shadow inside on the left and under the top
    const panel = (x0, y0, x1, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const e = x === x0 || x === x1 - 1 || y === y0 || y === y1 - 1; if (e) B.px(x, y, y === y0 || x === x1 - 1 ? Gd[2] : Gd[1]); else if (x === x0 + 1 || y === y0 + 1) B.px(x, y, K.lit(B.get(x, y), -1)); else if (x === x1 - 2 || y === y1 - 2) B.px(x, y, K.lit(B.get(x, y), 1)); } };
    panel(-30, cove + 24, 30, gl - 14); panel(226, cove + 70, 286, gl - 14);
    // a flat LUNETTE high in the middle wall: a half-round window on a sill, a moulded frame with a keystone, radial glazing bars, the night in its glass
    { const lx = 256, lb = cove + 58, r = 34; for (let y = lb - r - 6; y < lb; y++) for (let x = lx - r - 6; x < lx + r + 6; x++) { const d = Math.hypot(x + 0.5 - lx, y + 0.5 - lb); if (d > r + 5) continue;
        if (d < r) { const a = Math.atan2(lb - y - 0.5, x + 0.5 - lx), s2 = (a / Math.PI) * 6, bar = Math.abs(s2 - Math.round(s2)) * d < 0.55 || Math.abs(d - r * 0.45) < 0.5; B.px(x, y, bar ? Ir[1] : d < r * 0.45 ? Dp[1] : y < lb - r * 0.55 ? (x > lx ? Sk[3] : Sk[2]) : Sk[2]); }
        else B.px(x, y, d > r + 4 ? at(DR, 4 + (x > lx ? 0.4 : 0)) : d < r + 1 ? Gd[x > lx ? 2 : 1] : at(DR, 2.9 + (x > lx + 4 ? 0.5 : x < lx - 4 ? -0.5 : 0))); }
      B.poly([[lx - 4, lb - r - 8], [lx + 4, lb - r - 8], [lx + 3, lb - r + 2], [lx - 3, lb - r + 2]], (x, y) => at(DR, 3 + (x >= lx + 1 ? 1 : 0.2) + (y === lb - r - 8 ? 0.7 : 0)));
      B.rect(lx + 12, lb - r + 10, 2, 2, Cd[3]); B.px(lx + 14, lb - r + 10, Cd[2]);
      for (let y = lb; y < lb + 4; y++) for (let x = lx - r - 8; x < lx + r + 8; x++) B.px(x, y, at(DR, 3 + (y === lb ? 1.2 : y === lb + 3 ? -1.2 : 0.2) + (x >= lx + r + 7 ? 0.5 : 0))); K.castShadow(B, lx - r - 8, lx + r + 8, lb + 4, 2); }
    // the doorcases on the gallery
    for (const cx of [128, 384]) { K.doorway(B, cx, gl - 6, { kind: 'aedicule', w: 42, h: 72, R: DR, b: 2.9, fan: 0 }); }
    // the gallery's floor band and rail, the rail OPEN over the landing where the flights arrive, between two newels with pineapple finials
    for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) B.px(x, gl - 6 + j, at(St, 3 + (j === 0 ? 1 : j === 1 ? 0.4 : j === 7 ? -1.4 : 0)));
    K.railing(B, 316, W + 196, gl - 6, 30, { pitch: 8, std: 64 });
    for (const nx of [196, 316]) { for (let y = gl - 40; y < gl - 6; y++) for (let x = nx - 4; x < nx + 4; x++) B.px(x, y, at(St, 2.8 + (x === nx + 3 ? 1 : x === nx - 4 ? -1 : 0) + (y === gl - 40 ? 1 : y === gl - 37 ? -1 : 0))); K.pineapple(B, nx, gl - 40, 12, { gilt: true }); }
    // under the landing: a shell-headed niche with a bronze urn on a pedestal
    { const cx = 256, nb = H, nt = nb - 74, r = 18; for (let y = nt; y < nb - 4; y++) for (let x = cx - r; x < cx + r; x++) { const dy = y - (nt + r); if (dy < 0 && Math.hypot(x + 0.5 - cx, dy + 0.5) > r) continue; const sh = dy < 0 ? Math.atan2(-dy, x + 0.5 - cx) : 0; let c = at(St, 1.4 + (x > cx + 10 ? -0.6 : 0)); if (dy < -3 && Math.abs(((sh / Math.PI) * 9) % 1 - 0.5) < 0.16) c = at(St, 2.6); B.px(x, y, c); }
      for (let y = nb - 30; y < nb - 4; y++) for (let x = cx - 7; x < cx + 7; x++) B.px(x, y, at(St, 2.6 + (x === cx + 6 ? 0.9 : x === cx - 7 ? -0.8 : 0) + (y === nb - 30 ? 1 : 0))); K.urn(B, cx, nb - 30, 22, { R: Wd, b: 2.2 }); }
    // the flights: grey stone, solid, a moulded string; a plum runner and gilt rods on the treads; gilt wrought rails
    for (const [fx, dir] of [[48, 1], [464, -1]]) { const n = 14, rise = 8, go = 12, L = n * go; K.flight(B, fx, H, n, rise, go, dir, { R: St, b: 2.6, rail: 28, tail: 0 });
      for (let k = 0; k < n; k++) { const x0 = fx + dir * k * go, top = H - (k + 1) * rise; for (let i = 0; i < go; i++) { const x = x0 + dir * i; if (i > 1 && i < go - 1) B.px(x, top, Pl[2]); } B.px(x0 + dir * (go - 3), top, Gd[2]); }
      for (let i = 0; i < L; i++) { const x = fx + dir * i, y = Math.round(H - (i / go) * rise) - 3; for (let j = 0; j < 3; j++) B.px(x, y + j, at(St, j === 0 ? 3.8 : 1.6)); } }
    for (let x = 216; x < 296; x++) for (let y = gl; y < gl + 6; y++) B.px(x, y, at(St, 3 + (y === gl ? 1 : y === gl + 5 ? -1 : 0)));
    K.castShadow(B, 0, W, cove + 8, 3); } },
]);

// 11: THE GROTTO WALL under a terrace: heavy vermiculated rustication on a pitch of 128 between round-headed niches lined with tufa and shells (never a black
// void), a gilt mask in each spouting a thread into one long trough that runs the whole wall (water level, a pixel under its lip); frost-work icicles hanging
// from the cornice; the terrace balustrade on top and, beyond it, clipped cones and a far house
const grotto = strip(224, { nStars: 18, starY: 40, seed: 35 }, [
  { t: 0.64, fn: (B, H) => { farHouse(B, H, 320, 192, 24, 111); farCones(B, H, H - 100, { seed: 112, h: 90, dx: 16 }); } },
  { t: 0.04, fn: (B, H) => { const g = H, tr = 22, top = g - 132, sd = 113;
    K.vermic(B, 0, top, W, g - tr, { ch: 16, bl: 32, seed: sd, b: 2.5 });
    for (let i = 0; i < 4; i++) { const cx = 64 + i * 128, r = 22, nt = top + 22, nb = g - tr - 2, inN = (x, y) => y >= nt && y < nb && x >= cx - r && x < cx + r && (y >= nt + r || Math.hypot(x + 0.5 - cx, y + 0.5 - (nt + r)) <= r);
      K.tufa(B, cx - r, nt, cx + r, nb, inN, sd + i, { b: 0.9 }); for (let y = nt; y < nb; y++) for (let x = cx - r; x < cx + r; x++) if (inN(x, y) && (x < cx - r + 4 || (y < nt + r && Math.hypot(x + 0.5 - cx, y + 0.5 - (nt + r)) > r - 4))) B.px(x, y, K.lit(B.get(x, y), -1));
      for (let k = 0; k <= 12; k++) { const a = Math.PI + k * Math.PI / 12; for (let rr = r; rr < r + 9; rr++) for (let s2 = -0.12; s2 < 0.13; s2 += 0.02) { const x = Math.round(cx + Math.cos(a + s2) * rr), y = Math.round(nt + r + Math.sin(a + s2) * rr); if (y > nt + r) continue; B.px(x, y, Math.abs(s2) > 0.1 ? at(DR, 1.2) : at(DR, 2.6 + (rr === r + 8 ? 0.8 : rr === r ? -0.8 : 0) + (Math.cos(a) > 0.3 ? 0.4 : 0))); } }
      // two masks by turns, the lion and the river god, in a dulled gilt (gold 1..3); each spouts into its own scallop basin on a baluster stem, which spills
      // into the trough
      const god = i & 1, [, my] = god ? K.godMask(B, cx, nt + 23, 9, { b: 1.7 }) : K.lionMask(B, cx, nt + 26, 8, { b: 1.7 });
      B.map(cx - 14, nt + 10, cx + 14, nt + 46, (c) => (c === Gd[0] ? Gd[1] : c === Gd[4] || c === Gd[5] ? Gd[3] : c));
      const by = g - tr - 30; for (let y = by + 8; y < g - tr - 1; y++) { const q = (y - by - 8) / (g - tr - 9 - by), hw = 3 + (q < 0.15 ? 1 : q > 0.8 ? 2 : Math.sin(q * Math.PI) * 1.5); for (let x = Math.round(cx - hw); x < cx + hw; x++) B.px(x, y, at(DR, 2.5 + (x > cx + hw * 0.3 ? 0.8 : x < cx - hw * 0.5 ? -0.8 : 0))); }
      K.basin(B, cx, by, god ? 30 : 26, 9, { b: 2.6 });
      K.stream(B, cx, my, by + 1, god ? 3 : 2, { seed: sd + i * 7, splash: false });
      for (const [sx, w] of god ? [[1, 2], [-1, 1]] : [[1, 2]]) { const lx = cx + sx * ((god ? 15 : 13) - 1); K.stream(B, lx, by + 4, g - tr - 1, w, { seed: sd + i * 11 + sx, spread: sx * 3 }); } }
    // the trough: its front a long stone slab with a lit lip; water a pixel under the lip, one cool sheen row, ripples where each thread falls
    for (let y = g - tr; y < g; y++) for (let x = 0; x < W; x++) { const j = y - (g - tr); B.px(x, y, at(DR, 2.5 + (j === 0 ? 1.4 : j === 1 ? 0.6 : j === tr - 1 ? -1 : 0) + ((x % 128) === 0 && j > 2 ? -1 : 0))); }
    for (let x = 0; x < W; x++) { B.px(x, g - tr - 1, at(Wt, 2 + (Math.abs((x % 128) - 64) > 12 && Math.abs((x % 128) - 64) < 20 ? 1 : 0))); B.px(x, g - tr - 2, DR[3]); }
    for (let x = 0; x < W; x += 3) if (hash(x >> 1, 1, sd) < 0.4) { const l = 2 + Math.floor(hash(x, 2, sd) * 6); for (let j = 0; j < l; j++) B.px(x, g - tr + 2 + j, j < 2 ? Gr[1] : K.Lf[2]); }
    // the cornice with frost-work icicles hanging from it (stone drips in clumps), the terrace coping and balustrade
    K.band(B, -4, W + 4, top - 10, 'cornice', { ov: 3, seed: sd }); for (let x = 0; x < W; x++) { const n = pn(x, 8, sd + 3), l = n > 0.55 ? Math.round((n - 0.55) * 22) : 0; for (let j = 0; j < l; j++) B.px(x, top + 1 + j, at(DR, 2.4 + (j === l - 1 ? -0.8 : 0) + (x % 3 === 2 ? 0.6 : 0))); }
    const dies = K.balustrade(B, -3, 515, top - 10, { h: 30, dw: 14, n: 6, pitch: 8, seed: sd }); dies.forEach((dx, i) => { if (i % 2 === 0) K.urn(B, dx, top - 40, 16, {}); });
    K.moss(B, 0, top - 14, W, top + 4, 0.08, 8); K.moss(B, 0, g - tr - 30, W, g - tr - 2, 0.04, 9); } },
  // after the rim and fog: the masks' gilt held dull (gold 1..2), one gold-3 glint each on the upper-right-most lit pixel
  { post: (T, H) => { const nt = H - 132 + 22; for (let i = 0; i < 4; i++) { const cx = 64 + i * 128, x0 = cx - 14, x1 = cx + 14, y0 = nt + 6, y1 = nt + 46; let best = null, bs = -1e9;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y), k = Gd.indexOf(c); if (k < 0) continue; const nc = k === 0 ? Gd[1] : k >= 3 ? Gd[2] : c; T.px(x, y, nc); if (nc === Gd[2] && x - y > bs) { bs = x - y; best = [x, y]; } }
    if (best) T.px(best[0], best[1], Gd[3]); } } },
]);

// 12: THE GAZEBO TERRACE: on a low terrace wall, two garden pavilions on 256, each a pair of grey columns with gilt capitals under a lead ogee dome and a gilt
// pineapple, its back a trellis of diamond lattice with the dark behind, a bench inside at seat height; a balustrade (dies 64, urns 128) runs between them;
// behind, pleached limes and, far off, a wood of free trees leaning with the wind
const gazebos = strip(240, { nStars: 22, starY: 70, seed: 37, clouds: [[52, 6, 13, 0, 512]] }, [
  { t: 0.7, fn: (B, H) => { for (let i = 0; i < 16; i++) K.crown(B, i * 32 + 16, H - 60, 70 + Math.floor(hash(i, 1, 37) * 30), 40, { seed: 120 + i, b: 1.6, lean: 1 }); } },
  { t: 0.42, fn: (B, H) => { const g = H - 40; for (let i = 0; i < 8; i++) K.limeStem(B, 32 + i * 64, g, g - 60, { w: 5, reach: 0 }); K.limeBox(B, -2, 514, g - 104, 46, { seed: 121, b: 1.7, mass: 16, marks: 0.7 }); } },
  { t: 0.04, fn: (B, H) => { const g = H - 22, sd = 123;
    K.vermic(B, 0, g, W, H, { ch: 11, bl: 32, seed: sd, b: 2.6, plain: true }); K.coping(B, 0, W, g - 6, { b: 2.6 });
    const dies = K.balustrade(B, -3, 515, g - 6, { h: 32, dw: 14, n: 6, pitch: 8, seed: sd }); dies.forEach((dx, i) => { if (i % 2 === 1) K.urn(B, dx, g - 38, 16, {}); });
    for (const cx of [128, 384]) { const hw = 46, ch = 104, et = g - 6 - ch;
      for (let y = et; y < g - 6; y++) for (let x = cx - hw + 6; x < cx + hw - 6; x++) { const u = x - cx, v = y - et, d1 = ((u + v) % 12 + 12) % 12, d2 = ((u - v) % 12 + 12) % 12; B.px(x, y, d1 === 0 || d2 === 0 ? at(Wd, 1.6 + (d1 === 0 ? 0.6 : 0)) : Dp[0]); }
      const sy = g - 6 - 18; for (let y = sy; y < sy + 4; y++) for (let x = cx - 30; x < cx + 30; x++) B.px(x, y, at(Wd, 2 + (y === sy ? 1 : y === sy + 3 ? -1 : 0))); for (const lx of [cx - 26, cx + 24]) for (let y = sy + 4; y < g - 6; y++) { B.px(lx, y, Wd[1]); B.px(lx + 1, y, Wd[2]); }
      for (const s of [-1, 1]) K.column(B, cx + s * (hw - 5), g - 6, ch, 10, { gilt: true, R: St, b: 2.8 });
      for (let y = et - 12; y < et; y++) for (let x = cx - hw - 4; x < cx + hw + 4; x++) { const j = y - (et - 12); B.px(x, y, j === 4 ? (x % 9 === 0 ? Gd[2] : Gd[1]) : at(St, 3 + (j === 0 ? 1 : j === 3 || j === 11 ? -1 : 0) + (x >= cx + hw + 3 ? 0.6 : 0))); }
      K.castShadow(B, cx - hw - 4, cx + hw + 4, et, 3);
      const dh = 46, db = et - 12; for (let j = 0; j < dh; j++) { const y = db - 1 - j, w = (hw + 2) * K.ogeeW(j / dh) + 1; for (let x = Math.floor(cx - w); x < Math.ceil(cx + w); x++) { const u = (x + 0.5 - cx) / w; let t = 2 + (u > 0.84 ? 0 : u > 0.2 ? 1 : u > -0.3 ? 0 : u > -0.74 ? -0.8 : -1.4); for (let k = 1; k < 6; k++) { const rx = Math.round(cx + w * Math.sin(-Math.PI / 2 + k * Math.PI / 6)); if (x === rx) t += 1; else if (x === rx - 1) t -= 0.6; } B.px(x, y, at(Ir, t)); } }
      K.pineapple(B, cx, db - dh + 2, 14, { gilt: true }); }
    K.moss(B, 0, g - 10, W, g, 0.06, 5); } },
]);

export const ITEMS = [
  { k: 'par_orangery', title: 'The orangery front: tall round-headed sashes with trees behind the glass, arched doors under pediments, orange trees set out in boxes', paint: orangery },
  { k: 'par_stair_hall', title: 'A stair hall inside: an imperial stair in grey stone with a plum runner and gilt rails, the gallery and its doorcases, a lantern in the cove', paint: stairHall },
  { k: 'par_grotto', title: 'A grotto wall under a terrace: vermiculated rustication, tufa niches with gilt masks spouting into one long trough, frost-work icicles', paint: grotto },
  { k: 'par_gazebo_terrace', title: 'A terrace of garden pavilions: grey columns under lead ogee domes, trellised backs, a balustrade between, pleached limes behind', paint: gazebos },
];

// Dukes' Row parallax, part B: the topiary walk, the lime allée, the boiserie salon, the coach yard. See _parallax_a.mjs for the roster.
import * as P from './_parallax_kit.mjs';
import { coach } from './_bgobj_a.mjs';
const { K, W, strip, wm, at, hash, pn, Ls, DR, STU, St, Gd, Ir, Dp, Cd, Sk, Bk, Gr, YEW, BOX, Hl, GG, Pl, Wd, Mo } = P;

const gravel = (B, g, H) => { for (let x = 0; x < W; x++) for (let y = g; y < H; y++) B.px(x, y, y === g ? St[3] : ((x * 5 + y * 3) % 8) < 3 ? St[2] : St[1]); };
// a far run of tall clipped yew cones on a pitch of 64, with a low hedge at their feet
function farCones(B, H, g, o = {}) { const M = wm(H); K.hedgeMask(M, -2, 514, g, o.hh ?? 26); for (let i = 0; i < 8; i++) { const cx = 32 + i * 64; K.shapes.cone(M, cx, g - 4, o.w ?? 26, (o.h ?? 96) - (i & 1) * 18); } K.clipped(B, M, 0, 0, W, g, { b: 1.8, seed: o.seed ?? 3, marks: 0.6 }); }

// 5: THE TOPIARY WALK: a yew hedge 96 high with two round-headed arches cut clean through it (the far cones show in them), hounds and peacocks clipped on its
// top on a pitch of 128 between the arches, cones in Versailles boxes along the walk; far off, more cones and a house
const topiaryWalk = strip(224, { nStars: 18, starY: 70, seed: 21, clouds: [[44, 5, 9, 60, 300]] }, [
  { t: 0.66, fn: (B, H) => { K.stucco(B, 160, 70, 352, H, { b: 2.6, seed: 61 }); K.band(B, 156, 356, 70, 'cornice', { ov: 2 }); K.balustrade(B, 156, 356, 70, { h: 24, dw: 10, n: 4, pitch: 7 }); for (let i = 0; i < 3; i++) K.sash(B, 192 + i * 64, 90, 22, 34, { head: 'tri', lit: i === 1, seed: 61 + i });
    farCones(B, H, H - 30, { seed: 62, h: 104 }); } },
  { t: 0.24, fn: (B, H) => { const g = H - 6, yh = g - 96, M = wm(H); gravel(B, g, H); K.hedgeMask(M, -2, 514, g, 96);
    for (const ax of [128, 384]) { const r = 23, sp = g - 70; for (let y = sp - r; y < g; y++) for (let x = ax - r; x < ax + r; x++) { if (y < sp && Math.hypot(x + 0.5 - ax, y + 0.5 - sp) > r) continue; M.set(x, y, 0); } }
    K.shapes.hound(M, 64, yh, 50, 1, 1); K.shapes.peacock(M, 192, yh, 56, 1, -1); K.shapes.hound(M, 320, yh, 50, 1, -1); K.shapes.peacock(M, 448, yh, 56, 1, 1);
    K.clipped(B, M, 0, 0, W, g, { b: 2, seed: 63, rough: 0.03, marks: 0.4 }); } },
  { t: 0, fn: (B, H) => { const g = H - 4, M = wm(H); gravel(B, g, H); for (const cx of [32, 224, 288, 480]) { const top = K.tub(B, cx, g, 22, 18); K.shapes.cone(M, cx, top, 24, 62); for (let y = top - 4; y < top; y++) B.px(cx, y, Bk[2]); } K.clipped(B, M, 0, 0, W, g, { b: 2.4, seed: 64 }); } },
]);

// 6: THE LIME ALLEE: two ranks of pleached limes, the near one taller (stems on 128 at 64, its box from 186 to 130 over the walk), the far one finer and
// fogged (stems on 128 at 0, its box lower), so the far box shows under the near and both sets of stems stand in the vista; box edging, two stone benches
const limeAllee = strip(240, { nStars: 16, starY: 50, seed: 23 }, [
  { t: 0.72, fn: (B, H) => farCones(B, H, H - 22, { seed: 71, h: 70, hh: 30, w: 20 }) },
  { t: 0.42, fn: (B, H) => { const g = H - 16; gravel(B, g, H); for (let i = 0; i < 4; i++) K.limeStem(B, i * 128, g, g - 82, { w: 6, reach: 0 }); K.limeBox(B, -2, 514, g - 124, 44, { seed: 72, b: 1.7, mass: 32, marks: 0.7 }); } },
  { t: 0.05, fn: (B, H) => { const g = H - 6, ytop = g - 124 - 56, ch = 56, stems = [64, 192, 320, 448]; gravel(B, g, H);
    for (const bx of [128, 384]) { const sy = g - 18; for (let y = sy; y < sy + 4; y++) for (let x = bx - 22; x < bx + 22; x++) B.px(x, y, at(DR, 2.4 + (y === sy ? 1.1 : y === sy + 3 ? -1 : 0) + (x === bx + 21 ? 0.7 : 0))); for (const lx of [bx - 16, bx + 12]) for (let y = sy + 4; y < g; y++) for (let x = lx; x < lx + 5; x++) B.px(x, y, at(DR, 2.2 + (x === lx + 4 ? 0.8 : x === lx ? -0.7 : 0))); }
    for (const cx of stems) { K.limeStem(B, cx, g, ytop + ch - 2, { w: 9, reach: 0 }); for (const [dy, s2] of [[-30, 1], [-58, -1], [-84, 1]]) { const by = g + dy; for (let j = 0; j < 3; j++) B.px(cx + s2 * 5, by + j - 1, at(Bk, 3 - j)); B.px(cx + s2 * 6, by, Bk[2]); } }
    K.limeBox(B, -2, 514, ytop, ch, { seed: 73, b: 1.8, rough: 0.05, mass: 32, marks: 0.75 });
    const ly = ytop + ch; for (let x = 0; x < W; x++) { let y = ly - 1; while (y > ytop + ch - 6 && !(B.get(x, y - 1) >>> 24)) { B.px(x, y - 1, BOX[0]); y--; } B.px(x, ly, Bk[2]); B.px(x, ly + 1, Bk[1]); if ((x * 7) % 23 === 0 && !stems.some((c) => Math.abs(x - c) < 6)) { B.px(x, ly + 1, Bk[3]); B.px(x, ly + 2, Bk[1]); } }
    for (let x = 0; x < W; x++) { if (hash(x >> 2, 3, 73) > 0.22) continue; const l = 2 + Math.floor(hash(x, 4, 73) * 4); for (let j = 0; j < l; j++) B.px(x + (j > 2 ? 1 : 0), ly + 2 + j, j === l - 1 ? BOX[2] : BOX[1]); }
    const E = wm(H); K.hedgeMask(E, -2, 514, g, 12); K.clipped(B, E, 0, g - 16, W, g, { R: BOX, b: 1.6, seed: 74, rough: 0.02, marks: 0.7 }); } },
]);

// 7: THE BOISERIE SALON (inside, at night): grey-and-gold panelling on bays of 128, plum damask in the fields; two tall French windows (the night and the
// far roofs through the glass, plum curtains looped back on gilt tiebacks, boxed shutters in the reveals) alternate with two pier glasses over gilt console
// tables, each glass holding a pale reflection of the window across the room; a coved cornice with a gilt fillet, a dado, a skirting
function damask(B, x0, y0, x1, y1) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = ((x % 16) + 16) % 16, v = ((y - y0) % 24 + 24) % 24, w = Math.abs(u - 8) - 6 * Math.abs(Math.sin(v / 24 * Math.PI)), f = Math.hypot(u - 8, v - 12);
    B.px(x, y, Math.abs(w) < 0.7 ? Pl[1] : f < 2.2 ? (f < 1 ? Pl[1] : Hl[2]) : Pl[0]); } }
function frame(B, x0, y0, x1, y1, gilt = true) { for (let x = x0; x < x1; x++) { B.px(x, y0, gilt ? Gd[2] : at(St, 4)); B.px(x, y1 - 1, gilt ? Gd[0] : at(St, 2)); } for (let y = y0; y < y1; y++) { B.px(x0, y, gilt ? Gd[1] : at(St, 2)); B.px(x1 - 1, y, gilt ? Gd[2] : at(St, 4)); } }
const salon = strip(256, { nStars: 26, starY: 200, seed: 25 }, [
  { t: 0.6, fn: (B, H) => { for (const [x0, w, top] of [[0, 128, 150], [128, 128, 160], [256, 128, 146], [384, 128, 156]]) { K.stucco(B, x0, top, x0 + w, H, { b: 2.4, seed: x0 + 5 }); K.band(B, x0, x0 + w, top, 'cornice', { ov: 2 }); K.balustrade(B, x0, x0 + w, top, { h: 22, dw: 10, n: 4, pitch: 7 }); K.sash(B, x0 + 64, top + 16, 22, 34, { head: 'key', lit: x0 === 128, seed: x0 }); } } },
  { t: 0, sheen: false, fn: (B, H) => { const cov = 22, cor = 32, dado = H - 46, skirt = H - 9;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(St, 2.4));
    for (let y = 0; y < cov; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Hl, 1 + y / cov * 1.6));
    for (let x = 0; x < W; x++) { B.px(x, cov, Gd[1]); B.px(x, cov + 1, Gd[2]); for (let j = 2; j < cor - cov; j++) B.px(x, cov + j, at(St, 3 + (j === 2 ? 1 : j === 5 ? -1 : j > 7 ? -0.6 : 0) + ((j === 6 || j === 7) && x % 6 === 0 ? -1.2 : 0))); }
    for (let i = 0; i < 4; i++) { const bx0 = i * 128, cx = bx0 + 64; damask(B, bx0 + 10, cor + 8, bx0 + 118, dado - 8); frame(B, bx0 + 9, cor + 7, bx0 + 119, dado - 7); frame(B, bx0 + 7, cor + 5, bx0 + 121, dado - 5, false);
      for (const dx of [12, 110]) for (let y = dado + 6; y < skirt - 4; y += 1) { B.px(bx0 + dx, y, Gd[1]); } frame(B, bx0 + 12, dado + 6, bx0 + 116, skirt - 4);
      if (i % 2 === 0) { // the French window: the night through the glass (left clear), glazing bars, shutters folded into the reveals, curtains looped back
        const wx0 = cx - 24, wx1 = cx + 24, wy0 = cor + 12, wy1 = dado + 2; for (let y = wy0 - 4; y < wy1 + 4; y++) for (let x = wx0 - 12; x < wx1 + 12; x++) B.px(x, y, at(St, 2 + (x >= wx1 + 8 ? 0.8 : 0)));
        for (let y = wy0; y < wy1; y++) for (let x = wx0; x < wx1; x++) B.px(x, y, 0); for (const sx of [wx0 - 10, wx1 + 2]) { frame(B, sx, wy0 + 4, sx + 8, wy0 + 60, false); frame(B, sx, wy0 + 64, sx + 8, wy1 - 4, false); }
        for (let k = 1; k < 3; k++) { const x = wx0 + k * 16; for (let y = wy0; y < wy1; y++) B.px(x, y, at(St, 1.4)); } for (let k = 1; k < 7; k++) { const y = wy0 + Math.round(k * (wy1 - wy0) / 7); for (let x = wx0; x < wx1; x++) B.px(x, y, at(St, 1.4)); } for (let x = wx0; x < wx1; x++) { B.px(x, wy1 - 1, at(St, 3.6)); B.px(x, wy1, at(St, 1)); }
        for (const [cx0, dir] of [[wx0 - 14, 1], [wx1 + 14, -1]]) for (let y = wy0 - 8; y < wy1 + 6; y++) { const q = (y - wy0 + 8) / (wy1 - wy0 + 14), tie = 0.62, wv = q < tie ? 9 + Math.round(q / tie * 8) : 17 - Math.round((q - tie) / (1 - tie) * 9) + Math.round(((q - tie) / (1 - tie)) ** 2 * 9);
          for (let k = 0; k < wv; k++) { const x = dir > 0 ? cx0 + k : cx0 - k, f = (k + (y >> 4)) % 4; B.px(x, y, at(Pl, f === 0 ? 0.6 : f === 2 ? 2.2 : 1.4)); } if (Math.abs(q - tie) < 0.02) for (let k = 0; k < wv + 1; k++) B.px(dir > 0 ? cx0 + k : cx0 - k, y, k > wv - 3 ? Gd[2] : Gd[1]); }
        for (let y = wy0 - 14; y < wy0 - 4; y++) for (let x = wx0 - 16; x < wx1 + 16; x++) { const sc = Math.abs(Math.sin((x - wx0 + 16) / 22 * Math.PI)) * 4; if (y - (wy0 - 14) > 6 + sc) continue; B.px(x, y, y === wy0 - 14 ? Gd[2] : at(Pl, 1.6 + (y - wy0 + 14 > 4 + sc ? 0.8 : 0))); }
        for (let x = wx0 - 16; x < wx1 + 16; x++) B.px(x, wy0 - 15, Gd[1]); }
      else { // the pier glass and its console: a gilt frame with a crest, the glass dark with the far window's pale ghost, the gilt table on its cabriole legs
        const gx0 = cx - 20, gx1 = cx + 20, gy0 = cor + 18, gy1 = dado - 34; for (let y = gy0; y < gy1; y++) for (let x = gx0; x < gx1; x++) { const u = (x - gx0) - (y - gy0) * 0.25; B.px(x, y, u > 14 && u < 24 && y > gy0 + 14 && y < gy1 - 30 ? (u > 16 && u < 22 && ((y - gy0) % 20) > 1 ? Cd[1] : Dp[3]) : at(Dp, 1.4 + (x > gx1 - 6 ? 0.6 : 0))); }
        frame(B, gx0 - 3, gy0 - 3, gx1 + 3, gy1 + 3); frame(B, gx0 - 1, gy0 - 1, gx1 + 1, gy1 + 1); K.cartouche(B, cx, gy0 - 9, 6); for (const s of [-1, 1]) for (let k = 0; k < 9; k++) B.px(cx + s * (7 + k), gy0 - 6 + Math.round(Math.sin(k / 8 * Math.PI) * 2), Gd[1]);
        const ty = dado - 18; for (let x = cx - 26; x < cx + 26; x++) { B.px(x, ty, Gd[2]); B.px(x, ty + 1, Gd[1]); B.px(x, ty + 2, Gd[0]); } for (let x = cx - 22; x < cx + 22; x++) B.px(x, ty + 3, Gd[0]); for (let k = 0; k < 7; k++) { const x = cx - 3 + k; B.px(x, ty + 4 + (k === 3 ? 2 : k === 2 || k === 4 ? 1 : 0), Gd[1]); }
        for (const s of [-1, 1]) for (let y = ty + 3; y < skirt; y++) { const q = (y - ty - 3) / (skirt - ty - 3), x = Math.round(cx + s * (20 - Math.sin(q * Math.PI * 0.9) * 5 + (q > 0.85 ? 3 : 0))); B.px(x, y, s > 0 ? Gd[2] : Gd[1]); B.px(x - s, y, Gd[0]); } }
    }
    for (let x = 0; x < W; x++) { B.px(x, dado - 2, at(St, 4)); B.px(x, dado - 1, Gd[1]); B.px(x, dado, at(St, 1.4)); for (let y = skirt; y < H; y++) B.px(x, y, at(St, y === skirt ? 3.6 : 1.6)); }
    K.castShadow(B, 0, W, cor, 3); } },
]);

// 8: THE COACH YARD: a single-storey range of bossaged coach houses, 108 high under a cornice and a balustrade (dies 64, urns 128), two wide segmental
// arches on 256 with the Duke's coaches standing dim inside, plain stable doors between them on 256 (lanterns over them at 96), the clock turret (the coach
// house's own) over the middle door; far roofs; setts underfoot
// the empty bay's back wall: a peg rail with the coach horses' harness hung on it (two collars, bridles, traces looped up), a saddle on its tree, a bucket
function harness(B, ax, yb) { const ry = yb - 52; for (let x = ax - 62; x < ax + 62; x++) { B.px(x, ry, at(Wd, 2.4)); B.px(x, ry + 1, at(Wd, 1.4)); B.px(x, ry + 2, Wd[0]); }
  for (const [px, kind] of [[-50, 'col'], [-26, 'bri'], [-6, 'col'], [18, 'trace'], [42, 'bri']]) { const x = ax + px; B.rect(x, ry - 2, 2, 3, at(Wd, 3));
    if (kind === 'col') { for (let y = ry - 1; y < ry + 22; y++) for (let xx = x - 9; xx < x + 10; xx++) { const u = (xx + 0.5 - x) / 9, v = (y + 0.5 - ry - 10) / 11, d = u * u + v * v; if (d > 1 || d < 0.3) continue; B.px(xx, y, at(Bk, 2.2 + (u - v > 0.6 ? 1 : u - v < -0.5 ? -0.8 : 0) + (d > 0.85 ? -0.4 : 0))); }
      for (const s2 of [-1, 1]) { B.rect(x + s2 * 6 - (s2 < 0 ? 1 : 0), ry + 3, 2, 3, Gd[1]); B.px(x + s2 * 6, ry + 3, Gd[2]); } }
    else if (kind === 'bri') { for (let y = ry + 1; y < ry + 30; y++) { B.px(x - 2, y, at(Bk, 1.6)); B.px(x + 2, y, at(Bk, 2.2)); } B.rect(x - 3, ry + 30, 7, 2, Gd[1]); B.px(x + 2, ry + 30, Gd[2]); B.hline(x - 2, x + 2, ry + 12, at(Bk, 2)); }
    else { for (let k = 0; k < 2; k++) { const sag = 26 + k * 8; for (let i = -10; i <= 10; i++) { const y = ry + Math.round(sag * (1 - (i / 10) ** 2)), xx = x + i; B.px(xx, y, at(Bk, 2 + (k ? -0.4 : 0.4))); B.px(xx, y + 1, at(Bk, 1.2)); } } } }
  // the saddle on its tree, a bucket under it
  { const sx = ax + 30, st = yb - 26; for (let y = st; y < yb; y++) { B.px(sx - 4, y, at(Wd, 1.6)); B.px(sx + 4, y, at(Wd, 2.2)); } B.hline(sx - 6, sx + 6, st, at(Wd, 2.6));
    for (let x = sx - 11; x < sx + 12; x++) { const u = (x + 0.5 - sx) / 11, top = Math.round(st - 3 - (u < 0 ? 6 * u * u * u * u : 4 * u * u * u * u) - (u < -0.85 ? 1 : 0)); for (let y = top; y < st + 1; y++) B.px(x, y, at(Bk, 2.3 + (y === top ? 1 : 0) + (u > 0.5 ? 0.5 : u < -0.6 ? -0.5 : 0))); }
    for (let y = st + 1; y < st + 11; y++) for (let x = sx - 3; x < sx + 5 - (y > st + 8 ? 1 : 0); x++) B.px(x, y, at(Bk, 1.8 + (x === sx + 4 ? 0.8 : 0) + (y === st + 10 ? -0.6 : 0)));
    for (let y = st + 1; y < st + 15; y++) B.px(sx + 6, y, at(Bk, 1.4)); for (const [dx, dy] of [[5, 15], [6, 15], [7, 15], [5, 16], [7, 16], [5, 17], [6, 17], [7, 17]]) B.px(sx + dx, st + dy, Ir[3]);
    const bx = ax - 30; for (let y = yb - 12; y < yb; y++) { const q = (y - yb + 12) / 12, hw = 6 - q * 1.5; for (let x = Math.round(bx - hw); x < bx + hw; x++) B.px(x, y, (y - yb + 12) % 5 === 1 ? Ir[2] : at(Wd, 2 + (x > bx + 2 ? 0.8 : x < bx - 3 ? -0.6 : 0))); } } }
function bigArch(B, ax, yb, aw, spring, rise, sd, empty = false) { const R = (aw * aw / 4 + rise * rise) / (2 * rise), ay = yb - spring, yc = ay - rise + R, inA = (x, y) => x >= ax - aw / 2 && x < ax + aw / 2 && (y >= ay ? y < yb : Math.hypot(x + 0.5 - ax, y + 0.5 - yc) < R);
  for (let y = ay - rise; y < yb; y++) for (let x = ax - aw / 2; x < ax + aw / 2; x++) if (inA(x, y)) B.px(x, y, at(Dp, y > yb - 6 ? 1.6 : y < ay - 10 ? 0 : 0.8));
  if (empty) harness(B, ax, yb); else coach(B, ax - 78, yb - 1); B.map(ax - aw / 2, ay - rise, ax + aw / 2, yb, (c) => (Dp.includes(c) ? c : K.lit(c, -1)));
  const n = 15; for (let k = 0; k < n; k++) { const a0 = Math.PI + Math.asin((aw / 2) / R) * 0 + 0, th0 = -Math.PI / 2 - Math.asin(aw / 2 / R), th1 = -Math.PI / 2 + Math.asin(aw / 2 / R), a = th0 + (th1 - th0) * (k / n), b2 = th0 + (th1 - th0) * ((k + 1) / n); void a0;
    for (let s = 0; s < 1; s += 0.01) { const th = a + (b2 - a) * s; for (let rr = R; rr < R + (k === 7 ? 15 : 11); rr++) { const x = Math.round(ax + Math.cos(th) * rr), y = Math.round(yc + Math.sin(th) * rr); B.px(x, y, s < 0.06 ? at(DR, 1.2) : at(DR, 2.7 + (rr === R ? -0.8 : rr >= R + 10 ? 0.8 : 0) + (k === 7 ? 0.4 : 0) + (Math.cos(th) > 0.3 ? 0.3 : 0))); } } }
  for (let y = ay; y < yb; y++) { B.px(ax - aw / 2 - 1, y, at(DR, 1.4)); B.px(ax + aw / 2, y, at(DR, 3.4)); } }
const coachYard = strip(240, { nStars: 22, starY: 90, seed: 27, clouds: [[70, 6, 11, 300, 240]] }, [
  { t: 0.62, fn: (B, H) => { for (const [x0, w, top, st] of [[0, 128, 92, [[30, 20]]], [128, 192, 104, []], [320, 192, 86, [[60, 24], [150, 18]]]]) { for (const [dx, h] of st) K.chimney(B, x0 + dx, top, 16, h, { b: 2.4 }); K.stucco(B, x0, top + 6, x0 + w, H, { b: 2.5, seed: x0 + 9 }); K.band(B, x0, x0 + w, top, 'cornice', { ov: 2 }); for (let i = 0; i < w / 64; i++) K.sash(B, x0 + 32 + i * 64, top + 18, 22, 34, { head: 'seg', lit: hash(x0 + i, 5, 27) > 0.65, seed: x0 + i }); } } },
  { t: 0.04, fn: (B, H) => { const g = H - 4, top = g - 108;
    for (let x = 0; x < W; x++) for (let y = g; y < H; y++) B.px(x, y, ((x + (y & 1) * 4) % 8 === 0) ? St[1] : at(St, 2.4 + (hash(x >> 3, y, 3) > 0.7 ? 0.6 : 0)));
    K.vermic(B, 0, top, W, g, { ch: 12, bl: 32, seed: 81, b: 2.7, plain: true });
    for (const ax of [128, 384]) bigArch(B, ax, g, 164, 72, 24, 81 + ax, ax === 384);
    for (const dx of [0, 256]) { K.doorway(B, dx, g, { kind: 'plain', w: 42, h: 72 }); const ly = g - 98; for (let x = dx - 6; x < dx + 7; x++) B.px(x, ly, Ir[2]); B.px(dx, ly - 1, Ir[3]); B.px(dx, ly + 1, Ir[2]); for (let y = ly + 2; y < ly + 12; y++) for (let x = dx - 3; x < dx + 4; x++) { const e = x === dx - 3 || x === dx + 3 || y === ly + 2 || y === ly + 11; B.px(x, y, e ? (x === dx + 3 ? Ir[3] : Ir[1]) : dx === 0 ? (y < ly + 6 ? GG[1] : GG[0]) : Dp[1]); } }
    K.band(B, -4, W + 4, top, 'cornice', { ov: 3, seed: 82 }); const dies = K.balustrade(B, -3, 515, top - 2, { h: 28, dw: 14, n: 6, pitch: 8, seed: 83 }); dies.forEach((dx, i) => { if (i % 2 === 1) K.urn(B, dx, top - 30, 16, {}); });
    for (let y = top - 2; y < top + 12; y++) for (let x = 236; x < 276; x++) B.px(x, y, at(DR, 2.6 + (x === 275 ? 0.8 : x === 236 ? -0.8 : 0) + (y === top - 2 ? 1 : 0)));
    K.clockTurret(B, 256, top - 2, 85); K.moss(B, 0, top - 4, W, top + 6, 0.05, 8); } },
]);

export const ITEMS = [
  { k: 'par_topiary_walk', title: 'A topiary walk: a yew hedge with arches cut through it, hounds and peacocks clipped on its top, cones in Versailles boxes', paint: topiaryWalk },
  { k: 'par_lime_allee', title: 'The lime allée: two ranks of pleached limes on their stilts, the far one finer, box edging and stone benches along the walk', paint: limeAllee },
  { k: 'par_boiserie_salon', title: 'A salon at night: grey-and-gold boiserie and plum damask, tall French windows onto the roofs, pier glasses over gilt consoles', paint: salon },
  { k: 'par_coach_yard', title: "The coach yard: bossaged coach houses, the Duke's coach dim in one arch and the harness hung in the empty other, stable doors, the clock turret", paint: coachYard },
];

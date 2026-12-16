// Dukes' Row background objects, part C: the horseshoe stair, the pleached-lime allée, the dovecote, the sundial obelisk. See _bgobj_a.mjs for the roster.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, cl, Ls, DR, St, Gd, Ir, Dp, Bk, Gr, Fs, Wd, Wt, Bn, YEW, BOX } = K;
// the dovecote's brick: a dull red body, the moonlit band dulled toward fleshC (cold light takes the colour out), lime joints a step dark
const BRK = K.BRK;

// a raking stone balustrade over a flight whose nosings are given (x of each step's mid, its tread y): vase balusters standing on the treads, a handrail that
// follows the nosings (so a curving flight shows its curve in the rail), a die at the foot carrying an urn
function rakeBalustrade(T, steps, o = {}) { const h = o.h ?? 24, b = o.b ?? 2.6, R = DR;
  for (const [x, y] of steps) { const by0 = y - h + 4; for (let yy = by0; yy < y; yy++) { const q = (yy - by0) / (y - by0), hw = q < 0.15 ? 1.5 : q < 0.55 ? 1.5 + (q - 0.15) * 3 : q < 0.85 ? 2.7 - (q - 0.55) * 3 : 2; for (let xx = Math.floor(x - hw); xx < Math.ceil(x + hw); xx++) { const u = (xx + 0.5 - x) / hw; T.px(xx, yy, at(R, b + (u > 0.4 ? 0.9 : u < -0.3 ? -0.9 : 0))); } } }
  for (let i = 0; i + 1 < steps.length; i++) { const [xa, ya] = steps[i], [xb, yb2] = steps[i + 1], n = Math.abs(xb - xa); for (let k = 0; k <= n; k++) { const x = Math.round(xa + Math.sign(xb - xa) * k), y = Math.round(ya + (yb2 - ya) * (k / Math.max(1, n))) - h; for (let j = 0; j < 4; j++) T.px(x, y + j, at(R, b + (j === 0 ? 1.4 : j === 3 ? -1.2 : 0.2))); } } }

// 10: a HORSESHOE STAIR: two flights curve down from a central landing to their feet far apart (their goings widen toward the landing, where the flights run across
// the view, and pinch at the feet, where they turn toward it), the bottom step drawn out into a curtail; a vermiculated terrace wall 96 high behind, its
// balustrade and urns; under the landing a dark grotto arch with a carved mask for its keystone, water dripping to a trough inside
export const horseshoeStair = () => mk(420, 190, (T) => { const cx = 210, yb = 189, rise = 8, n = 12, yT = yb - n * rise, sd = 101;
  K.vermic(T, 8, yT + 6, 412, yb, { ch: 12, bl: 30, seed: sd, b: 1.9, plain: true });
  K.coping(T, 10, 410, yT, { b: 2.4 });
  // the terrace balustrade, OPEN at each flight head between two piers (58 px clear), a pedestal between the two openings carries the great urn
  const pier = (x0, w, h, uh) => { for (let y = yT - h; y < yT; y++) for (let x = x0; x < x0 + w; x++) { const j = y - (yT - h); T.px(x, y, at(DR, 2.3 + (x === x0 + w - 1 ? 0.9 : x === x0 ? -0.8 : 0) + (j < 2 ? 1.2 - j * 0.4 : j === 2 ? -1.2 : j === 6 ? -0.6 : 0) + (y >= yT - 5 ? (y === yT - 5 ? 0.8 : 0) : 0))); }
    for (let y = yT - h - 3; y < yT - h; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, y, at(DR, 2.3 + (y === yT - h - 3 ? 1.3 : y === yT - h - 1 ? -1.1 : 0.3) + (x >= x0 + w + 1 ? 0.5 : 0)));
    K.castShadow(T, x0 - 2, x0 + w + 2, yT - h, 2); K.urn(T, x0 + w / 2, yT - h - 3, uh, { b: 2.4 }); };
  K.balustrade(T, 10, cx - 88, yT, { h: 34, b: 2.2, n: 5, urns: 'urn', uh: 18, seed: sd }); K.balustrade(T, cx + 73, 410, yT, { h: 34, b: 2.2, n: 5, urns: 'urn', uh: 18, seed: sd + 1 });
  pier(cx - 88, 12, 38, 18); pier(cx + 76, 12, 38, 18); pier(cx - 18, 36, 34, 26);
  // the landing's front, a step nearer: vermiculated, quoined; the grotto arch with radial voussoirs and the mask keystone
  const lw = 46; K.vermic(T, cx - lw, yT + 6, cx + lw, yb, { ch: 12, bl: 23, seed: sd + 2, b: 2.4, k: 2.6 }); for (let y = yT + 6; y < yb; y++) { T.px(cx + lw - 1, y, at(DR, 3)); T.px(cx - lw, y, at(DR, 1.4)); }
  const aw = 21, ah = 64, at0 = yb - ah, ar = aw, acy = at0 + ar, inA = (x, y) => y >= at0 && y < yb && x >= cx - aw && x < cx + aw && (y >= acy || (x + 0.5 - cx) ** 2 + (y + 0.5 - acy) ** 2 <= ar * ar);
  K.tufa(T, cx - aw, at0, cx + aw, yb, inA, sd, { b: 0.7 }); for (let y = at0; y < yb; y++) for (let x = cx - aw; x < cx + aw; x++) { if (!inA(x, y)) continue; const dx = x + 0.5 - cx, dy = y + 0.5 - acy; if ((y < acy && Math.hypot(dx, dy) > ar - 3) || x < cx - aw + 3) T.px(x, y, K.lit(T.get(x, y), -1)); }
  for (let x = cx - aw + 3; x < cx + aw - 3; x++) { T.px(x, yb - 4, x % 7 === 0 ? Wt[3] : Wt[2]); T.px(x, yb - 3, Wt[1]); T.px(x, yb - 2, Wt[0]); } for (let y = acy - 4; y < yb - 4; y += 7) T.px(cx + 3, y, Wt[2]);
  for (let a = Math.PI; a <= 2 * Math.PI + 1e-6; a += Math.PI / 11) { for (let rr = ar; rr < ar + 9; rr++) { const x = Math.round(cx + Math.cos(a) * rr), y = Math.round(acy + Math.sin(a) * rr); T.px(x, y, at(DR, 2.2 + (rr === ar + 8 ? 0.8 : 0))); } }
  for (let a = Math.PI; a < 2 * Math.PI; a += 0.004) for (let rr = ar; rr < ar + 9; rr++) { const k = Math.floor((a - Math.PI) / (Math.PI / 11)), x = Math.round(cx + Math.cos(a) * rr), y = Math.round(acy + Math.sin(a) * rr), f = (a - Math.PI) / (Math.PI / 11) - k; T.px(x, y, f < 0.08 ? at(DR, 1) : at(DR, 2.6 + (Math.cos(a) > 0.3 ? 0.6 : Math.cos(a) < -0.4 ? -0.5 : 0) + (rr === ar ? -0.8 : rr === ar + 8 ? 0.8 : 0))); }
  for (let y = acy; y < yb; y++) { for (let i = 0; i < 4; i++) { T.px(cx - aw - 4 + i, y, at(DR, 2 + (i === 0 ? -0.6 : 0))); T.px(cx + aw + i, y, at(DR, 2.8 + (i === 3 ? 0.8 : 0))); } }
  K.lionMask(T, cx, at0 - 3, 8, { R: DR, b: 2.6 }); for (let y = at0 + 4; y < at0 + 26; y++) { const c = T.get(cx - 1, y); if (c >>> 24 && !K.Dp.includes(c)) T.px(cx - 1, y, K.lit(c, -1)); }
  // the flights: nosings by a curve, solid stone under them in courses
  for (const dir of [-1, 1]) { const xl = cx + dir * lw, xf = cx + dir * 174, f = (t) => 0.55 * t + 0.45 * t * t, xs = []; for (let k = 0; k <= n; k++) xs.push(Math.round(xf + (xl - xf) * f(k / n)));
    const ext = xf - dir * 10, lo = Math.min(ext, xl), hi = Math.max(ext, xl);
    const ds = xs.map((v) => (v - xf) * -dir);
    for (let x = lo; x < hi; x++) { const dist = (x - xf) * -dir; let k = 0; while (k < n - 1 && dist >= ds[k + 1]) k++; const top = yb - (k + 1) * rise, edge = dist === ds[k] || (k === 0 && dist === -10);
      for (let y = top; y < yb; y++) { const d = y - top, crs = Math.floor((yb - y) / rise); let t = 2.5 + (d === 0 ? 1.3 : d === 1 ? 0.4 : 0); if (d > 1 && (yb - y) % rise === 0) t = 1.8; if (d > 1 && ((x + crs * 9 + 999) % 17) === 0) t = 1.8; if (d === 0 && edge) t = 3.4; if (d > 1 && edge) t = dir < 0 ? 1.6 : 3; T.px(x, y, at(DR, t)); } }
    const steps = []; for (let k = 0; k < n; k++) steps.push([Math.round((xs[k] + xs[k + 1]) / 2), yb - (k + 1) * rise]); rakeBalustrade(T, steps, { h: 24, b: 2.4 });
    const nx = xf - dir * 4; for (let y = yb - 26; y < yb; y++) for (let x = nx - 6; x < nx + 6; x++) T.px(x, y, at(DR, 2.6 + (x === nx + 5 ? 0.9 : x === nx - 6 ? -0.9 : 0) + (y === yb - 26 ? 1.1 : y === yb - 23 ? -1 : 0))); K.urn(T, nx, yb - 26, 16, { b: 2.6 }); }
  K.moss(T, cx - lw, yb - 18, cx + lw, yb, 0.1, 6); K.moss(T, 8, yT + 4, 412, yT + 10, 0.05, 7);
});

// 11: the PLEACHED-LIME ALLEE: four clear stems on a strict pitch carry a boxed hedge on stilts (flat underside, flat top, square-cut ends), their trained limbs
// showing at the underside; clipped suckers at the feet, low box edging along the walk, a dark yew hedge behind, and down the vista between, a far urn
export const limeAllee = () => mk(420, 250, (T) => { const yb = 249, g = yb - 4, sd = 111, stilt = 112, ch = 60, ytop = g - stilt - ch, x0 = 14, x1 = 406, pitch = 100, stems = [60, 160, 260, 360];
  for (let x = 6; x < 414; x++) for (let y = g; y < yb; y++) T.px(x, y, y === g ? St[3] : ((x * 5 + y * 3) % 9) < 3 ? St[2] : St[1]);
  // down the vista, far off and dim: two clipped cones and the urn on its pedestal at the walk's end
  { const M = new K.Mask(T.w, T.h); for (const cx of [110, 310]) K.shapes.cone(M, cx, g - 10, 16, 40); K.clipped(T, M, 90, g - 54, 330, g, { R: YEW, b: 0.9, seed: sd + 4 }); }
  { const cx = 210, pt = g - 30; for (let y = pt; y < g - 10; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, at(DR, 1.6 + (x === cx + 5 ? 0.8 : x === cx - 6 ? -0.6 : 0) + (y === pt ? 1 : y === pt + 2 ? -0.8 : 0))); K.urn(T, cx, pt, 14, { b: 1.6 }); }
  for (const bx of [110, 310]) { const sy = g - 18; for (let y = sy; y < sy + 4; y++) for (let x = bx - 22; x < bx + 22; x++) T.px(x, y, at(DR, 2.4 + (y === sy ? 1.1 : y === sy + 3 ? -1 : 0) + (x === bx + 21 ? 0.7 : 0)));
    for (const lx of [bx - 16, bx + 12]) for (let y = sy + 4; y < g; y++) for (let x = lx; x < lx + 5; x++) { const q = (y - sy - 4) / (g - sy - 4), inset = q < 0.3 ? 0 : q < 0.7 ? 1 : 0; if (x < lx + inset || x >= lx + 5 - inset) continue; T.px(x, y, at(DR, 2.2 + (x === lx + 4 - inset ? 0.8 : x === lx + inset ? -0.7 : 0) + (q > 0.85 ? -0.4 : 0))); }
    K.castShadow(T, bx - 22, bx + 22, sy + 4, 2); }
  for (const cx of stems) { K.limeStem(T, cx, g, ytop + ch - 2, { w: 9, reach: 0 });
    for (const [dy, s2] of [[-30, 1], [-58, -1], [-84, 1]]) { const by = g + dy; for (let j = 0; j < 3; j++) T.px(cx + s2 * 5, by + j - 1, at(Bk, 3 - j)); T.px(cx + s2 * 6, by, Bk[2]); }
    for (let k = 0; k < 3; k++) { const ty = g - 5 - Math.floor(hash(cx, k, sd) * 10), sx = cx + (k === 1 ? 6 : -6) + (k === 2 ? -3 : 0); const M = new K.Mask(T.w, T.h); M.ell(sx, ty, 3.4, 2.8); K.clipped(T, M, sx - 5, ty - 4, sx + 5, ty + 4, { R: BOX, b: 1.5, seed: sd + k }); } }
  K.limeBox(T, x0, x1, ytop, ch, { seed: sd, b: 1.9, clusters: true, tiers: 15 });
  // the trained limbs, tied in from tree to tree just under the box, with the knuckles where they were headed back; a few long shoots hang from the underside
  const ly = ytop + ch; for (let x = x0 + 4; x < x1 - 4; x++) { const near = Math.min(...stems.map((c) => Math.abs(x - c))); let y = ly - 1; while (y > ytop + ch - 6 && !(T.get(x, y - 1) >>> 24)) { T.px(x, y - 1, BOX[0]); y--; } T.px(x, ly, Bk[2]); T.px(x, ly + 1, Bk[1]); if (near > 5 && (x * 7) % 23 === 0) { T.px(x, ly + 1, Bk[3]); T.px(x, ly + 2, Bk[1]); } }
  for (let x = x0 + 6; x < x1 - 6; x += 7) { if (hash(x >> 3, 3, sd) > 0.4) continue; const l = 2 + Math.floor(hash(x, 4, sd) * 3), hx = x + Math.floor(hash(x, 5, sd) * 4); T.px(hx, ly + 2, Bk[2]); T.px(hx, ly + 3, Bk[1]); for (let j = 0; j < 3; j++) for (let i = -1; i < 2; i++) if (!(j === 2 && i !== 0)) T.px(hx + i, ly + 2 + l + j, at(BOX, 1.4 + (i === 1 || j === 0 ? 0.8 : -0.4))); for (let j = 2; j < l + 2; j++) T.px(hx, ly + 2 + j, Bk[1]); }
  const E = new K.Mask(T.w, T.h); K.hedgeMask(E, 10, 410, g, 12); K.clipped(T, E, 10, g - 16, 410, g, { R: BOX, b: 1.6, seed: sd + 9, rough: 0.02, marks: 0.7 });
});

// 12: the DOVECOTE (one design with the far silhouette, see DOVE in the kit): a round drum of narrow garden brick banded across its width (the joints crowd to the
// edges), two stone rat courses, three tiers of holes on their landing ledges (pale droppings under a few), a small plank door in a stone surround, the dentil
// eave, the lead ogee cap with its rolls, the open glover, the gilt dove vane
export const dovecote = () => mk(200, 340, (T) => { const cx = 100, yb = 339, D = K.DOVE, S = K.doveStages(yb), r = D.r, sd = 121;
  const tone = (x, rr) => { const u = (x + 0.5 - cx) / rr; return u > 0.86 ? 0 : u > 0.2 ? 1 : u > -0.3 ? 0 : u > -0.74 ? -1 : -1.6; };
  const arc = (x, rr = r) => Math.asin(cl((x + 0.5 - cx) / rr, -1, 1)) * rr;
  for (let y = S.p; y < yb; y++) for (let x = cx - r - 3; x < cx + r + 3; x++) T.px(x, y, at(Ls, 2.8 + tone(x, r + 3) + (y === S.p ? 1 : y === S.p + 1 ? 0.4 : 0)));
  // the brick drum: rows of 4, a header every fourth; joints placed along the curve so they crowd to the edges
  for (let y = S.d; y < S.p; y++) { const dd = S.p - 1 - y, row = Math.floor(dd / 4), ry = dd - row * 4, hdr = row % 4 === 3, len = hdr ? 6 : 11, off = hdr ? 2 : (row & 1) * 5;
    for (let x = cx - r; x < cx + r; x++) { const s0 = arc(x) + 200 + off, s1 = arc(x - 1) + 200 + off, k = Math.floor(s0 / len), joint = x > cx - r && Math.floor(s1 / len) !== k, hv = hash(k, row, sd), tn = tone(x, r);
      let t = 3 + tn * 0.9 + (hv < 0.18 ? -0.6 : hv > 0.86 ? 0.5 : 0); if (ry === 0 || joint) t = 2.1 + tn * 0.9; T.px(x, y, at(BRK, t)); } }
  // the rat courses
  for (const h of D.rats) { const y0 = S.p - h; for (let j = 0; j < 4; j++) for (let x = cx - r - 2; x < cx + r + 2; x++) T.px(x, y0 + j, at(Ls, 3 + tone(x, r + 2) + (j === 0 ? 1.1 : j === 3 ? -1.2 : 0))); K.castShadow(T, cx - r - 2, cx + r + 2, y0 + 4, 2); }
  // three tiers of holes on ledges, under the eave; droppings below a few
  for (let tier = 0; tier < 3; tier++) { const ly = S.d + 16 + tier * 13; for (let x = cx - r; x < cx + r; x++) { T.px(x, ly, at(Ls, 3.6 + tone(x, r))); T.px(x, ly + 1, at(Ls, 2.2 + tone(x, r))); }
    for (let a = -1.2 + (tier & 1) * 0.11; a < 1.25; a += 0.22) { const hx = Math.round(cx + Math.sin(a) * r), hw = Math.cos(a) > 0.55 ? 3 : Math.cos(a) > 0.3 ? 2 : 1; if (Math.abs(Math.sin(a)) > 0.93) continue;
      for (let y = ly - 6; y < ly; y++) for (let x = hx - 1; x < hx - 1 + hw; x++) { if (y === ly - 6 && hw === 3 && x !== hx) continue; T.px(x, y, Dp[0]); }
      if (hash(hx, tier, sd) > 0.62) { const l = 3 + Math.floor(hash(hx, tier + 5, sd) * 6); for (let j = 0; j < l; j++) { T.px(hx, ly + 2 + j, j < l / 2 ? Bn[0] : K.lit(T.get(hx, ly + 2 + j), 1)); } } } }
  // the doorway: a stone frame (jambs, a flat lintel, a keystone) round a dark opening 42 x 72 that he can walk through, cut down through the plinth to a worn sill
  { const dw = 42, dh = 72, x0 = cx - dw / 2, x1 = x0 + dw, top = yb - dh; K.doorway(T, cx, yb, { w: dw, h: dh, kind: 'arch', fan: 0, R: Ls, b: 2.7, j: 5 });
    for (let y = top - 8; y < top; y++) for (let x = x0 - 6; x < x1 + 6; x++) { const j = y - (top - 8); T.px(x, y, at(Ls, 2.7 + tone(x, r) * 0.6 + (j < 2 ? 1.1 - j * 0.4 : j === 7 ? -1.3 : 0) + (x >= x1 + 5 ? 0.5 : x === x0 - 6 ? -0.6 : 0))); }
    T.poly([[cx - 5, top - 10], [cx + 5, top - 10], [cx + 4, top + 1], [cx - 4, top + 1]], (x, y) => at(Ls, 2.7 + (x >= cx + 1 ? 1 : 0.2) + (y === top - 10 ? 0.7 : 0)));
    K.castShadow(T, x0 - 6, x1 + 6, top, 3);
    for (let y = yb - 3; y < yb; y++) for (let x = x0 - 9; x < x1 + 9; x++) T.px(x, y, at(Ls, 2.6 + (y === yb - 3 ? 1.1 : y === yb - 1 ? -1.1 : 0) + (x >= x1 + 8 ? 0.5 : 0))); }
  // the eave: dentils along the curve, a lit lip, cast shadow
  for (let j = 0; j < D.eave; j++) { const y = S.e + j; for (let x = cx - r - 4; x < cx + r + 4; x++) { const tn = tone(x, r + 4); let t = 3.2 + tn + (j === 0 ? 1.1 : j === 1 ? 0.4 : j === 3 ? -1 : 0); if (j >= 4 && j < 7 && Math.floor(arc(x, r + 4) + 300) % 4 === 0) t = 1.6 + tn; if (j === 7) t = 2 + tn; T.px(x, y, at(Ls, t)); } }
  K.castShadow(T, cx - r - 4, cx + r + 4, S.d, 3);
  // the lead ogee cap with rolls crowding to its edges
  const capH = S.e - S.c; for (let j = 0; j < capH; j++) { const y = S.e - 1 - j, q = j / capH, w = Math.max((r + 2) * K.ogeeW(q), S.glR * 0.8); for (let x = Math.floor(cx - w); x < Math.ceil(cx + w); x++) { const u = (x + 0.5 - cx) / w; let t = 2 + (u > 0.84 ? 0 : u > 0.2 ? 1 : u > -0.3 ? 0 : u > -0.74 ? -0.8 : -1.4); for (let k = 1; k < 8; k++) { const rx = Math.round(cx + w * Math.sin(-Math.PI / 2 + k * Math.PI / 8)); if (x === rx) t += 1; else if (x === rx - 1) t -= 0.6; } if (j === 0) t -= 1; T.px(x, y, at(Ir, t)); } }
  // the glover: posts, two arched openings, a little ogee, the gilt ball and the vane
  for (let y = S.g; y < S.c; y++) for (let x = cx - S.glR; x < cx + S.glR; x++) { const lx = x - (cx - S.glR), op = (lx >= 3 && lx < 10) || (lx >= 14 && lx < 21), oy = y - S.g; let c = at(Ir, 2 + (lx >= 2 * S.glR - 2 ? 1 : lx < 2 ? -0.7 : 0) + (oy === 0 ? 1 : 0)); if (op && oy > 5 && oy < D.glover - 2) { const oc = lx < 10 ? 6.5 : 17.5, ry = oy - 9; c = ry < 0 && (lx + 0.5 - oc) ** 2 + (ry * 1.2) ** 2 > 12.5 ? c : Dp[0]; } T.px(x, y, c); }
  for (let j = 0; j < S.g - S.c2; j++) { const y = S.g - 1 - j, w = Math.max(S.glR + 2, 1) * K.ogeeW(j / (S.g - S.c2)) + 1; for (let x = Math.floor(cx - w); x < Math.ceil(cx + w); x++) { const u = (x + 0.5 - cx) / w; T.px(x, y, at(Ir, 2 + (u > 0.2 ? 1 : u < -0.4 ? -1 : 0))); } }
  for (let y = S.b; y < S.c2; y++) for (let x = cx - 3; x < cx + 3; x++) { const u = (x + 0.5 - cx) / 3, v = (y + 0.5 - (S.b + S.c2) / 2) / 2.6; if (u * u + v * v > 1.1) continue; T.px(x, y, u > 0.2 && v < 0 ? Gd[3] : u < -0.3 || v > 0.4 ? Gd[1] : Gd[2]); }
  K.vaneDraw((x, y, t) => T.px(x, y, Gd[t]), cx, S.b, 1);
});

// 13: the SUNDIAL OBELISK: four steps, a moulded pedestal whose die is a vertical dial (gilt hour lines fanned from the gnomon's root, a chapter ring, the bronze
// gnomon edge-on, a verdigris stain run down from it), the needle raised on gilt balls, coursed, its pyramidion and a gilt ball at the top
export const sundialObelisk = () => mk(150, 300, (T) => { const cx = 75, yb = 299;
  let y = yb; for (const hw of [56, 50, 44, 38]) { for (let yy = y - 5; yy < y; yy++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, yy, at(DR, 2.5 + (yy === y - 5 ? 1.1 : yy === y - 1 ? -0.7 : 0) + (x === cx + hw - 1 ? 0.7 : x === cx - hw ? -0.7 : 0) + ((x * 3 + yy) % 29 === 0 ? -1 : 0))); y -= 5; }
  const mould = (y0, rows, hw, flip) => { rows.forEach((d, j) => { const yy = flip ? y0 - rows.length + j : y0 + j, w = hw + d[0]; for (let x = cx - w; x < cx + w; x++) T.px(x, yy, at(DR, 2.5 + d[1] + (x === cx + w - 1 ? 0.6 : x === cx - w ? -0.6 : 0))); }); };
  mould(y, [[4, 1.1], [4, 0], [3, -0.9], [2, 0.5], [1, 0], [0, -0.6]], 30, true); y -= 6;
  const dt = y - 48; for (let yy = dt; yy < y; yy++) for (let x = cx - 28; x < cx + 28; x++) T.px(x, yy, at(DR, 2.4 + (x === cx + 27 ? 0.8 : x === cx - 28 ? -0.8 : 0) + (hash(x >> 2, yy >> 3, 131) > 0.92 ? -0.4 : 0)));
  for (let yy = dt + 4; yy < y - 4; yy++) { T.px(cx - 24, yy, DR[2]); T.px(cx + 23, yy, DR[4]); } T.hline(cx - 24, cx + 23, dt + 4, DR[2]); T.hline(cx - 24, cx + 23, y - 5, DR[4]);
  const gy = dt + 8; for (let a = -75; a <= 75; a += 15) { const rd = a * Math.PI / 180, L = 30; for (let i = 4; i < L; i++) { const x = Math.round(cx + Math.sin(rd) * i), yy = Math.round(gy + Math.cos(rd) * i * 1.05); if (yy >= y - 6 || x <= cx - 23 || x >= cx + 22) break; T.px(x, yy, i > L - 7 ? Gd[1] : Gd[0]); } }
  for (let a = -84; a <= 84; a += 1) { const rd = a * Math.PI / 180; for (const rr of [32, 34]) { const x = Math.round(cx + Math.sin(rd) * rr * 0.68), yy = Math.round(gy + Math.cos(rd) * rr); if (yy >= y - 6 || yy <= dt + 4 || x <= cx - 24 || x >= cx + 23) continue; T.px(x, yy, rr === 32 ? Gd[1] : Gd[0]); } }
  for (let yy = gy; yy < gy + 20; yy++) T.px(cx, yy, yy < gy + 3 ? Gd[3] : Gd[2]); T.px(cx - 1, gy, Gd[1]); T.px(cx + 1, gy, Gd[2]);
  for (let j = 0; j < 9; j++) { T.px(cx - 1, gy + 20 + j, j < 5 ? Gr[1] : K.Lf[2]); if (j < 4) T.px(cx, gy + 20 + j, Gr[2]); }
  mould(dt, [[3, 1.2], [3, 0.3], [2, -1.1], [1, 0.4], [0, 0], [0, -0.8]], 30, true); let st = dt - 6;
  K.castShadow(T, cx - 30, cx + 30, dt, 3);
  for (const bx of [cx - 11, cx + 11]) for (let yy = st - 8; yy < st; yy++) for (let x = bx - 4; x < bx + 4; x++) { const u = (x + 0.5 - bx) / 4, v = (yy + 0.5 - (st - 4)) / 4; if (u * u + v * v > 1.05) continue; T.px(x, yy, u > 0.15 && v < -0.1 ? Gd[2] : u < -0.4 || v > 0.5 ? Gd[0] : Gd[1]); }
  st -= 8; T.px(cx + 13, st + 1, Gd[3]); for (let x = cx - 14; x < cx + 14; x++) { T.px(x, st - 1, at(Ls, x >= cx + 12 ? 4 : 3.6)); T.px(x, st - 2, at(Ls, 3)); } st -= 2;
  const sh = 150, top = st - sh; for (let yy = top; yy < st; yy++) { const q = (st - yy) / sh, hw = Math.round(12 - q * 4); for (let x = cx - hw; x < cx + hw; x++) { const lx = x - (cx - hw); let t = 2.7 + (lx >= 2 * hw - 2 ? 1 : lx < 2 ? -0.9 : 0); if ((st - yy) % 25 === 0) t = 1.6; T.px(x, yy, at(Ls, t)); } }
  for (let j = 0; j < 14; j++) { const yy = top - 1 - j, hw = Math.max(0, Math.round(8 * (1 - j / 14))); for (let x = cx - hw; x < cx + hw; x++) T.px(x, yy, at(Ls, 3.3 + (x >= cx + hw - 1 ? 0.8 : x < cx - hw + 1 ? -0.7 : 0))); }
  for (let yy = top - 22; yy < top - 14; yy++) for (let x = cx - 4; x < cx + 4; x++) { const u = (x + 0.5 - cx) / 4, v = (yy + 0.5 - (top - 18)) / 4; if (u * u + v * v > 1.05) continue; T.px(x, yy, u > 0.15 && v < -0.1 ? Gd[2] : u < -0.4 || v > 0.5 ? Gd[0] : Gd[1]); } T.px(cx + 1, top - 21, Gd[3]);
  // lichen low on the shaded side of the needle, and on the steps (in clumps, never an even speckle)
  for (const [lx, ly] of [[cx - 10, st - 20], [cx - 10, st - 26], [cx - 9, st - 60], [cx - 40, yb - 12], [cx + 30, yb - 4]]) { T.px(lx, ly, Gr[2]); T.px(lx + 1, ly, Gr[1]); T.px(lx, ly + 1, Gr[1]); }
});

export const ITEMS = [
  { k: 'drb_horseshoe_stair', title: 'A horseshoe stair: two flights curving down from a central landing, a vermiculated terrace wall and balustrade, a grotto arch under the landing', paint: horseshoeStair },
  { k: 'drb_lime_allee', title: 'A pleached-lime allée: clear stems carrying a boxed hedge on stilts, box edging, a far urn down the vista', paint: limeAllee },
  { k: 'drb_dovecote', title: 'The dovecote: a round brick drum with rat courses and ledged holes, a lead ogee cap, an open glover, the gilt dove vane', paint: dovecote },
  { k: 'drb_sundial_obelisk', title: 'A sundial obelisk: the needle on gilt balls over a pedestal whose die is a vertical dial with a bronze gnomon', paint: sundialObelisk },
];

// The Banner Knight (kind `bannerknight`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The garrison's
// standard-bearer: a round close helm ringed with a gilt circlet and a short plume, a herald's wine tabard to the knee
// with short wide sleeves, the castle's bell on the chest. The standard is taller than he is: a dark pole shod in steel,
// a gilt knop and a steel spike at its head, and under them a crossbar from which the wine banner hangs, the bell on it
// too. He stands at the order, the butt by his front foot; raises it overhead and waves it to rally the line; couches
// it to jab with the spike. Timing, root motion, boxes and events are the old clips' to the tick (src/foes/knights.js).
import { armiger, TONES as AT } from './_armiger.mjs';
import { helmOf } from './_drape.mjs';
import { scaleNow, shear } from './_plate.mjs';
import { plateRig, collapse, FG, GD, WD, O, SM, VOID, L2, f, add, sub, dir, perp, lerp, clamp, ribbon, local, px, blend, snapU, litSide, unit, len, drawStreak } from './_plate.mjs';

const S = FG.steel, WN = FG.wine, PL = FG.plume;
// his steel tops out one step short of the white: the one white on him is the 2-px glint on his crown (w)
const M = [...S.slice(0, 6), S[5]];
// ---- the crowned great helm: flat-topped and tall, a gilt crown band round its top with three raised points, one small
// glint under it; a sight slit with the oath-light in it, ringed in dark steel. 0-6 steel, k the dark of the slit, e E
// the light, d g h G the gilt, w the glint
const CROWN = { at: [6, 14], mt: [2, 2], shear: 0.14, pal: { h: GD[3], d: GD[1], w: S[6] }, g: [
  '..dg...gh..hG..',
  '..dg...gh..hG..',
  '.dgghhhhhhhGGG.',
  '.ddggghhhhhhhG.',
  '.0112233344ww4.',
  '.0112233344454.',
  '.0112233332223.',
  '.01122kkkkeEe1.',
  '.0112233321112.',
  '.011223334443..',
  '.011223334432..',
  '.0112233332....',
  '..01122332.....',
  '...0112221.....',
  '....01110......'] };
// the plume: a spray of three swept feathers rising from a gilt socket at the back of the crown and streaming back
const PLUME = [
  '...3344..',
  '.2333444.',
  '22...234.',
  '2.....34.',
  '......23.',
  '......hG.'];
const PLC = { 2: PL[2], 3: PL[3], 4: PL[4], h: GD[2], G: GD[4] };
const PSOCK = [6, 5];

// ---- the standard: along the pole from the butt (a steel shoe), the crossbar at SPAR, the gilt finial at KNOP, the
// spike from SPK to TOT. The colours hang FH from the crossbar and stand FW out from the pole, on the side the crossbar
// points (ahead of the pole when it stands). GR is where his fist holds it at the order
const TOT = 85, SPAR = 70, KNOP = 71.2, SPK = 75.4, FH = 25, FW = 22, GR = 44;
// a pole two pixels thick on whatever even step it is drawn at: tone(t, side) with t along it from h, side +1 the lit
// one (the side the light is: ahead of an upright line, on top of a level one)
function shaft(L, h, u, t0, t1, tone0) {
  const zk = scaleNow(), tone = (t, side) => tone0(t / zk, side); t0 *= zk; t1 *= zk;   // (a bigger man's shaft: its lengths grow, its tones are asked in the painter's own numbers)
  if (Math.abs(u[1]) >= Math.abs(u[0])) {
    const ya = h[1] + u[1] * t0, yb = h[1] + u[1] * t1;
    for (let y = Math.ceil(Math.min(ya, yb) - 0.5); y <= Math.floor(Math.max(ya, yb) - 0.5); y++) {
      const t = (y + 0.5 - h[1]) / u[1], x = Math.round(h[0] + u[0] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y, a); if (b) px(L, x - 1, y, b);
    }
  } else {
    const xa = h[0] + u[0] * t0, xb = h[0] + u[0] * t1;
    for (let x = Math.ceil(Math.min(xa, xb) - 0.5); x <= Math.floor(Math.max(xa, xb) - 0.5); x++) {
      const t = (x + 0.5 - h[0]) / u[0], y = Math.round(h[1] + u[1] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y - 1, a); if (b) px(L, x, y, b);
    }
  }
}
// the bell device in gilt: crown, shoulders, the flared lip and the clapper. A small one on his chest, a large one on the
// banner
const BELL = [
  '..h..',
  '.hGG.',
  '.hGG.',
  'ghhGG',
  'ggggg',
  '..g..'];
const BIG = [
  '...h...',
  '..hGG..',
  '.hhGGG.',
  '.hhGGG.',
  '.hhGGG.',
  'ghhhGGG',
  'ggggggg',
  '...g...'];
const GT = { g: GD[2], h: GD[3], G: GD[4], d: GD[1] };
const rot = (rows) => { const w = rows[0].length; return Array.from({ length: w }, (_, c) => rows.map((r) => r[c]).reverse().join('')); };   // a quarter clockwise
const turns = (g) => { const r = [g]; for (let i = 1; i < 4; i++) r.push(rot(r[i - 1])); return r; };
const BELLS = turns(BELL), BIGS = turns(BIG);
// the device with its crown toward `up`, centred on c; bend [column, rows]: the columns from that one on dropped by a fold
function device(L, c, up, big, bend) {
  const q = Math.abs(up[0]) > Math.abs(up[1]) ? (up[0] > 0 ? 1 : 3) : up[1] < 0 ? 0 : 2, g = (big ? BIGS : BELLS)[q], h = g.length, w = g[0].length;
  const x0 = Math.round(c[0] - w / 2), y0 = Math.round(c[1] - h / 2);
  g.forEach((r, j) => [...r].forEach((ch, i) => { if (GT[ch]) L.px(x0 + i, y0 + j + (bend && i >= bend[0] ? bend[1] : 0), bend && i >= bend[0] && ch === 'G' ? GD[3] : GT[ch]); }));
}
// ---- the colours, with weight. The cloth is FW wide and FH deep, sewn by its head round the crossbar and laced by its
// hoist down the pole, so no point of it can stand further from the bar than it is deep there, nor further from the
// pole than it is wide there. Within that, every point goes as far as it can the way it is pulled: by its weight, and
// by the way the pole is moving, which the simulation measures at the bar's fly end and at the foot of the hoist with a
// quick and a slow plumb line each (p.cEq, p.cEs, p.cBq, p.cBs: the way each hangs; a pose never simulated hangs
// plumb). So it hangs square from a standing pole and as a curtain under a couched one, stands taut when it streams
// from the bar, gathers into folds when its fly swings in, shows its darker back where it is blown through past the
// pole, and heaps where it meets the flags. The picture is cut afresh from that shape every frame (a pixel takes the
// point of the cloth nearest its centre: nothing is turned or sheared as a bitmap): the folds are hard bands down the
// cloth, deeper where it is gathered, lit on the flank that faces the light; a gilt fringe on the swallowtail; the
// bell rides its middle, turned with the cloth there to the nearest even step.
// Q the bar's root at the pole, R along the bar (out from the pole), H down the pole; floor: the row of the flags
const NOTCH = 8, FOLDS = [[5, 0.25], [17.2, 0.5]];   // the swallowtail's depth; where a fold runs [across, how deep it stays at rest]
const tailAt = (b) => FH - Math.max(0, NOTCH - Math.abs(b - FW / 2) * (NOTCH / (FW / 2 - 2.4)));
const PLUMB = [0, 1], SLACK = 0.3;
function colours(L, Q, R, H, p, floor) {
  const zk = scaleNow(), W = FW * zk, D = FH * zk, ST = 0.25, na = Math.ceil(D / ST), nb = Math.ceil(W / ST), row = na + 1;
  // a plumb line's way as so much cloth feels it: weighed toward its own weight, never thrown much above the level, and
  // the quick line never far from the slow one (the cloth bends, it does not knot)
  const feel = (d) => { let x = d[0], y = d[1] + 0.35; const l = Math.hypot(x, y) || 1; x /= l; y /= l; return y < -0.28 ? [(x < 0 ? -1 : 1) * 0.96, -0.28] : [x, y]; };
  const ph = p.ph || 0, amp = p.amp ?? 1, Es = feel(p.cEs || PLUMB), Bs = feel(p.cBs || PLUMB), q2 = (d, s) => { const f = feel(d); return [(f[0] + s[0]) / 2, (f[1] + s[1]) / 2]; }, Eq = q2(p.cEq || PLUMB, Es), Bq = q2(p.cBq || PLUMB, Bs);
  const X = new Float32Array(row * (nb + 1) * 2); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let j = 0; j <= nb; j++) {
    const be = j / nb, b = be * W;
    for (let i = 0; i <= na; i++) {
      const s = i / na, a = s * D, k = (j * row + i) * 2;
      const c1x = Q[0] + R[0] * b, c1y = Q[1] + R[1] * b, c2x = Q[0] + H[0] * a, c2y = Q[1] + H[1] * a; let x = c1x + H[0] * a, y = c1y + H[1] * a;
      if (i && j) {
        // the way this point is pulled: between the two places measured, the slow line's way the further it is from
        // bar and pole; and stirred a little by the air (a wave that runs down the cloth)
        const dep = Math.max(s, be), wE = be + 0.2, wB = s + 0.2, th = Math.sin(ph + be * 1.1 - s * 2.4) * 0.055 * amp;
        let fx = lerp(Eq[0], Es[0], dep) * wE + lerp(Bq[0], Bs[0], dep) * wB, fy = lerp(Eq[1], Es[1], dep) * wE + lerp(Bq[1], Bs[1], dep) * wB;
        const fl = Math.hypot(fx, fy) || 1, cs = Math.cos(th), sn = Math.sin(th); fx /= fl; fy /= fl; [fx, fy] = [fx * cs - fy * sn, fx * sn + fy * cs];
        // as far that way as the bar lets it (a from its point there), if the lacing lets that (its width from the pole
        // and the slack of the cords, which are longer toward the foot); or as far as the lacing lets it, if the bar does;
        // else it is held taut by both, on whichever side of them the pull lies
        const r2 = b + SLACK * a, p1x = c1x + fx * a, p1y = c1y + fy * a, p2x = c2x + fx * r2, p2y = c2y + fy * r2;
        if (Math.hypot(p1x - c2x, p1y - c2y) <= r2 + 0.3) { x = p1x; y = p1y; }
        else if (Math.hypot(p2x - c1x, p2y - c1y) <= a + 0.3) { x = p2x; y = p2y; }
        else { const dx = c2x - c1x, dy = c2y - c1y, d = Math.hypot(dx, dy), l = (d * d + a * a - r2 * r2) / (2 * d), hh = Math.sqrt(Math.max(0, a * a - l * l)), ex = dx / d, ey = dy / d, sd = -ey * fx + ex * fy >= 0 ? 1 : -1;
          x = c1x + ex * l - ey * hh * sd; y = c1y + ey * l + ex * hh * sd; }
      }
      if (y > floor - 0.6) y = floor - 0.6 - Math.min(2.4, (y - floor + 0.6) * 0.3);
      X[k] = x; X[k + 1] = y;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  // each pixel: the point of the cloth nearest its centre (of the fold that lies uppermost: the fly's side)
  const bx = Math.floor(x0) - 1, by = Math.floor(y0) - 1, bw = Math.ceil(x1) - bx + 2, bh = Math.ceil(y1) - by + 2;
  const near = new Float32Array(bw * bh).fill(9), ci = new Int16Array(bw * bh).fill(-1), cj = new Int16Array(bw * bh);
  for (let j = 0; j < nb; j++) for (let i = 0; i < na; i++) {
    // (a patch of cloth pulled long is sampled as finely as it is long, so no pixel of it is missed)
    const k = (j * row + i) * 2, k2 = k + row * 2, ax = X[k], ay = X[k + 1], bx2 = X[k + 2], by2 = X[k + 3], cx = X[k2], cy = X[k2 + 1], dx = X[k2 + 2], dy = X[k2 + 3];
    const n = clamp(Math.ceil(Math.max(Math.hypot(bx2 - ax, by2 - ay), Math.hypot(cx - ax, cy - ay), Math.hypot(dx - bx2, dy - by2), Math.hypot(dx - cx, dy - cy)) / 0.3), 1, 16);
    for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) {
      const fu = u / n, fv = v / n; if (((i + fu) / na) * FH > tailAt(((j + fv) / nb) * FW)) continue;
      const x = lerp(lerp(ax, bx2, fu), lerp(cx, dx, fu), fv), y = lerp(lerp(ay, by2, fu), lerp(cy, dy, fu), fv), qx = Math.floor(x), qy = Math.floor(y), dc = Math.max(Math.abs(x - qx - 0.5), Math.abs(y - qy - 0.5)); if (dc > 0.34) continue;
      const q = (qy - by) * bw + (qx - bx);
      if (ci[q] >= 0 && Math.abs(ci[q] - i) < 12 && Math.abs(cj[q] - j) < 12 && dc >= near[q]) continue;
      near[q] = dc; ci[q] = i; cj[q] = j;
    }
  }
  const at = (i, j) => { const k = (j * row + i) * 2; return [X[k], X[k + 1]]; }, hung = clamp(H[1] * 1.4 - 0.2, 0, 1);   // (how much of it hangs from the bar: all under a standing pole, none under a level one)
  const slope = (i, j) => { const i0 = Math.max(0, i - 4), i1 = Math.min(na, i + 4), j0 = Math.max(0, j - 4), j1 = Math.min(nb, j + 4), a0 = at(i0, j), a1 = at(i1, j), b0 = at(i, j0), b1 = at(i, j1);
    return { dv: [a1[0] - a0[0], a1[1] - a0[1]], du: [b1[0] - b0[0], b1[1] - b0[1]], wide: Math.hypot(b1[0] - b0[0], b1[1] - b0[1]) / (((j1 - j0) * W) / nb) }; };
  // (where one fold of it lies over another, the one beneath is in shadow along the edge of the one above)
  const far = (a, b) => b >= 0 && ci[b] >= 0 && (Math.abs(ci[a] - ci[b]) >= 12 || Math.abs(cj[a] - cj[b]) >= 12) && (cj[b] > cj[a] + 11 || (Math.abs(cj[b] - cj[a]) < 12 && ci[b] > ci[a]));
  for (let q = 0; q < bw * bh; q++) {
    const i = ci[q]; if (i < 0) continue; const j = cj[q], af = (i / na) * FH, bf = (j / nb) * FW, tail = tailAt(bf), g = slope(i, j);
    if (far(q, q - 1) || far(q, q + 1) || far(q, q - bw) || far(q, q + bw)) { L.px(bx + (q % bw), by + ((q / bw) | 0), WN[0]); continue; }
    const back = g.dv[0] * g.du[1] - g.dv[1] * g.du[0] > 0, base = 2, sg = g.du[0] * L2[0] + g.du[1] * L2[1] >= 0 ? 1 : -1, gather = clamp((0.88 - g.wide) / 0.5, 0, 1);
    // a fold: a shadowed flank and a lit one either side of its line, both broader toward the hem and where the cloth
    // is gathered; its line slides a little as the cloth stirs
    let t = 0;
    for (let k = 0; k < FOLDS.length && !t; k++) {
      const deep = clamp(FOLDS[k][1] * hung + gather * 1.2 + (amp - 1) * 0.4, 0, 1), fit = (0.55 + 0.55 * (af / FH)) / clamp(g.wide, 0.45, 1);   // (a band keeps its breadth on the screen where the cloth is gathered)
      if (deep < 0.2) continue;
      const e = (bf - FOLDS[k][0] - 0.7 * Math.sin(ph + k * 2.1)) * sg, ws = Math.max(1.7, (1.4 + 1.8 * deep) * fit), wl = deep > 0.4 ? Math.max(1.7, (1.2 + 1.2 * deep) * fit) : 0;
      if (e >= -ws && e < 0) t = deep > 0.8 && e > -1.4 * fit ? -2 : -1; else if (e >= 0 && e < wl) t = af < 9 && !back && hung > 0.7 ? 2 : 1;
    }
    let c;
    if (af > tail - 1.7) c = GD[back || t < 0 ? 2 : 3];                                            // the fringe
    else if (af < 1.8) c = WN[1];                                                                  // the sleeve round the bar
    else if (bf < 1.3 || bf > FW - 1.1) c = WN[base - 1];                                          // the laced hoist; the fly's turned edge
    else c = WN[clamp(base + t, 0, 4)];
    L.px(bx + (q % bw), by + ((q / bw) | 0), c);
  }
  // the bell on its field
  { const i = Math.round(na * 0.44), j = Math.round(nb * 0.5), c = at(i, j), g = slope(i, j), dn = snapU(unit([0, 0], g.dv)), back = g.dv[0] * g.du[1] - g.dv[1] * g.du[0] > 0;
    bell(L, [Math.round(c[0]), Math.round(c[1])], dn, back ? 1 : 0); }
}
// the castle's bell in gilt, cut afresh at the angle it hangs (dn: from its crown to its lip): the loop, the shoulder,
// the waist, the flared lip and the clapper; lit on the side toward the light. dim: its tones a step down (the cloth's back)
function bell(L, c, dn, dim = 0) {
  const n = perp(dn), lit = litSide(n), G = (i) => GD[clamp(i - dim, 1, 5)];
  local(L, c, dn, n, 7, (a, b) => {
    const q = b * lit; let hw;
    if (a < -4.2 || a > 4.4) return 0;
    if (a < -3.2) hw = 0.75; else if (a < -1.2) hw = lerp(1.5, 2.5, (a + 3.2) / 2); else if (a < 1.4) hw = lerp(2.5, 2.9, (a + 1.2) / 2.6); else if (a < 2.9) hw = lerp(2.9, 4, (a - 1.4) / 1.5); else if (a < 3.5) hw = 4; else hw = 0.8;
    if (Math.abs(b) > hw) return 0;
    if (a >= 3.5) return G(2);                                  // the clapper
    if (a >= 2.5) return G(q > 1.6 ? 3 : 2);                    // the lip, in its own shadow
    if (a < -3.2) return G(3);
    return G(q > 1.3 && a < 0.2 && a > -2.4 ? 5 : q > -0.3 ? 4 : q > -1.6 ? 3 : 2);
  });
}
// the standard in the fist h, pointing u (to the spike); p.gr: where the fist is along it from the butt; p.bare: the
// banner gone from it; p.lying: on the flags or falling free (p.flag: its banner still on it). From the butt: a steel
// shoe, the dark pole with a gilt ferrule under the bar, the crossbar with its gilt caps and the little bell hung from
// its end on a cord (p.bbl: where the bell stands from the bar's end; it swings on its own beat), the gilt finial cast as
// a bell, and out of its crown the spike: a socket, two short lugs and a long steel leaf
function standard(L, h0, u, p, ctx) {
  const zk = scaleNow(), h = [Math.round(h0[0]), Math.round(h0[1])], gr = p.gr ?? GR, n = perp(u), lit = litSide(n);
  const a0 = -gr, aS = SPAR - gr, aK = KNOP - gr, aP = SPK - gr, a1 = TOT - gr, floor = ctx && !p.air ? ctx.F.oy : 1e9;
  const pt = (t, s = 0) => [h[0] + (u[0] * t + n[0] * s) * zk, h[1] + (u[1] * t + n[1] * s) * zk], Q = pt(aS);
  if (!p.bare && (!p.lying || p.flag)) {
    if (p.flag !== 2) colours(L, Q, n, [-u[0], -u[1]], p, floor);   // (flag 2: the pole has fallen behind him, and its cloth is drawn before him: the `front` hook)
    // the crossbar: dark wood, lit on the side the light is, a gilt cap on each end
    shaft(L, Q, n, -1.6, FW + 2.4, (t, side) => (t < 0 || t > FW + 0.6 ? GD[side > 0 ? 4 : 2] : WD[side > 0 ? 4 : 1]));
    // the little bell on its cord from the bar's end
    { const e = pt(aS, FW + 1.6), d = p.bbl || [0, 6 * zk], dl = Math.hypot(d[0], d[1]) || 1, v = [d[0] / dl, d[1] / dl], c = [e[0] + v[0] * 5.2 * zk, Math.min(e[1] + v[1] * 5.2 * zk, floor - 3)];
      for (let t = 0.6; t < 2.6 * zk; t += 0.5) px(L, e[0] + v[0] * t, e[1] + v[1] * t, GD[2]);
      const x = Math.round(c[0]) - 2, y = Math.round(c[1]) - 2; TINK.forEach((r, jj) => [...r].forEach((ch, ii) => { if (GT[ch]) L.px(x + ii, y + jj, GT[ch]); })); }
  }
  // the pole: dark wood lit along one side, a steel shoe on the butt, a gilt ferrule under the bar
  shaft(L, h, u, a0, aK + 0.4, (t, side) => (t < a0 + 2.4 ? S[side > 0 ? 5 : 2] : t > aS - 4.4 && t < aS - 2 ? GD[side > 0 ? 4 : 2] : WD[side > 0 ? 4 : 2]));
  // the finial: a gilt bell, its lip toward the bar
  local(L, pt(aK), u, n, 7, (a, b) => {
    if (a < 0 || a > 4.4) return 0; const q = b * lit, hw = a < 1.1 ? 3.1 : a < 2 ? lerp(3.1, 2.1, (a - 1.1) / 0.9) : lerp(2.1, 1.2, (a - 2) / 2.4); if (Math.abs(b) > hw) return 0;
    if (a < 1.1) return GD[q > 1 ? 3 : q > -1.6 ? 2 : 1];
    return GD[q > 0.9 && a < 3.4 ? 5 : q > -0.2 ? 4 : q > -1.2 ? 3 : 2];
  });
  // the spike: a socket, two short lugs, and a long four-sided leaf drawn to a point
  local(L, pt(aP), u, n, 12, (a, b) => {
    const l = a1 - aP; if (a < -0.2 || a > l) return 0; const q = b * lit;
    if (a < 1.5) return Math.abs(b) < 1 ? S[q > 0 ? 4 : 2] : 0;
    if (a < 2.5 && Math.abs(b) < 3.3) return S[Math.abs(b) > 2.3 ? 5 : q > 0 ? 4 : 2];
    const w = a < 4.6 ? lerp(1.2, 2.1, (a - 2.5) / 2.1) : (2.1 * (l - a)) / (l - 4.6) + 0.25; if (Math.abs(b) > w) return 0;
    return S[q > 0.35 ? 6 : q > -0.45 ? 5 : 3];
  });
}
// the little bell that hangs from the bar's end
const TINK = ['.hG..', 'hhGG.', 'hhGG.', 'gggGG', '..g..'];
// a point of the standard in a pose, world space: bf of the cloth's width out along the crossbar and af of its depth
// down the pole from it; on the pole in his fist, or on the pole let go and falling (p.floorW)
function barPt(g, p, Rg, bf, af = 0) {
  const Z = Rg.Z, fw = p.floorW, h = fw ? [fw[0] * Z, -fw[1] * Z] : g.armN.hand, u = fw ? snapU(dir(fw[2])) : g.wu, d = (SPAR - (p.gr ?? GR) - af * FH) * Z, n = perp(u);
  return [h[0] + u[0] * d + n[0] * bf * FW * Z, h[1] + u[1] * d + n[1] * bf * FW * Z];
}
// a plumb line the simulation hangs on the standard to measure how the cloth is pulled there (bf, af: where; len: a
// short one answers quickly, a long one late); `key` the pose field its way is left in
const plumb = (bf, af, len, key, lead) => ({ len, drag: 0.93, anchor: (g, p, Rg) => barPt(g, p, Rg, bf, af),
  out: (d, sp, T, p) => { const l = Math.hypot(d[0], d[1]) || 1; return { [key]: [+(d[0] / l).toFixed(3), +(d[1] / l).toFixed(3)], ...(lead ? { ph: p.ph ?? +(T * 0.2).toFixed(2), amp: p.amp ?? +clamp(0.8 + sp * 0.5, 0.8, 1.8).toFixed(2) } : {}) }; } });

// the bell on his chest, where the arm that holds the standard out leaves it clear
const BELL_U = 7.6, BELL_V = 1;
// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
// his gilt: the shared gilt ramp (deep-brown core shadow, the palest gold on top) with its third step taken from the
// brass one higher, so the bounce under a plate and the far side of a thigh are shaded gold, not leather
const BRS = AT.FG.brass, GILT = [BRS[0], BRS[1], BRS[3], BRS[4], BRS[5], BRS[6], AT.ENV.gold[5]];
const ARMS = { id: 'bannerknight', drop: ['over', 'back', 'skirt', 'crest'], Z: 1.24, M: GILT, far: 0, trim: AT.ENV.gold, cloth: AT.FG.wine, pauld: { s: 0.95 }, coat: { k: 'tabard', ramp: AT.FG.wine, device: 'bell' },
  plume: { ramp: AT.FG.plume, n: 9, seg: 2.2, w: [2.6, 4.6, 4.4, 2.4], rake: 0.3, bend: 0.15 }, cape: { ramp: AT.FG.wine, len: 36, w: 15 }, tabard: { ramp: AT.FG.wine, len: 18, w: 9, hem: AT.ENV.gold },
  helmGrid: { at: [7, 15], mt: [2, 3], g: [
    '..j....j....j....',
    '..i..j.i..j.i....',
    '.hihhihihhihii...',
    '.ghhfdhhhfdhhi...',
    '..12223333333....',
    '.1223345555544...',
    '.1223345555554...',
    '.1223345666654...',
    '.12233kkk5kEE4...',
    '.12233455555544..',
    '.1223345k5k5k4...',
    '.122334555554....',
    '.11222111111.....',
    '..112233444......',
    '...11223334......',
    '....112233.......'] } };
// ---- what he wears on the shoulder, laid over the skin's own arm (the skin draws its pauldron first; this covers it,
// cut on the same shoulder at the same size): a herald's cap sleeve of the wine cloth hanging from under the cop to
// above the elbow, a gilt hem on it, and the cop itself as one clean dome: a lit plane, a turned plane, the core shadow
// low at the back, a gilt rim, and one hard specular. The far shoulder's is the same a step down, with no specular.
const COP = [5.6, 6.6], CAP = 8.6;   // the dome's half-axes (down the arm, across it); how far the sleeve hangs from the cop's middle
function shoulder(L, T, g, p, a, far, z) {
  const zz = z * ARMS.pauld.s * (far ? 0.8 : 1) * (p.pz || 1), sh = T(a.sh), ua = unit(a.sh, a.el);
  const ax = unit([0, 0], [ua[0] - g.u2[0] * 1.2, ua[1] - g.u2[1] * 1.2]), n0 = perp(ax), n = n0[0] * L2[0] + n0[1] * L2[1] >= 0 ? n0 : [-n0[0], -n0[1]];
  const c = [sh[0] - ax[0] * 1.4 * zz - (far ? 0 : n[0] * 0.6 * zz), sh[1] - ax[1] * 1.4 * zz - (far ? 0 : n[1] * 0.6 * zz)], RY = COP[1] * zz, sway = clamp(p.tb || 0, -5, 5) * 0.16;
  local(L, c, ax, n, 16 * zz, (A0, B0, X, Y) => {
    const aa = A0 / zz, b = B0 / zz, e = (aa / COP[0]) ** 2 + (b / COP[1]) ** 2;
    if (e <= 1 && aa < 2.4) {
      if (e > 0.78 && aa > -3.2) return far ? GD[2] : GD[b > 1 ? 4 : b > -3 ? 3 : 2];                // the gilt rim
      const qx = (X + 0.5 - c[0]) / RY, qy = (Y + 0.5 - c[1]) / RY, v = qx * L2[0] + qy * L2[1];
      if (far) return GILT[v > 0.05 ? 3 : 2];
      if ((qx - 0.3) ** 2 + (qy + 0.42) ** 2 < 0.062) return GILT[6];                                 // the one specular
      return GILT[v > 0 ? 4 : v > -0.62 ? 3 : qy > 0.15 ? 2 : 1];
    }
    // the cap sleeve: it hangs a little behind the arm's swing
    const bs = b + sway * (aa / CAP) ** 2, hw = 6.5 + (aa - 1.6) * 0.08;
    if (aa < 1.2 || aa > CAP || Math.abs(bs) > hw) return 0;
    if (aa > CAP - 1.25) return far ? GD[1] : GD[bs > -1 ? 3 : 2];                                    // its gilt hem
    if (far) return WN[bs > 2 ? 1 : 0];
    if (aa < 3.3 && e < 1.5) return WN[1];                                                           // in the cop's shadow
    if (bs > hw - 1.7) return WN[3];
    if (bs < 1.5 - hw) return WN[1];
    if (bs > -2.6 && bs < -0.9 && aa > 3.6) return WN[1];                                            // one fold down it
    return WN[2];
  });
}
// ---- the oath-light in his sight. The helm's grid keeps only its core (E), so that it is the same light wherever the
// helm is drawn; here, over the finished frame, the two slots are lit through: the far one glowing back from the core,
// the near one faint, and both flaring when he raises the colours (eye 1). A slot something stands in front of is left.
const SIGHT = { 0: [0, 0, 1, 2, 3, 4], 1: [1, 2, 3, 3, 4, 4], 2: [0, 0, 0, 0, 2, 3], 3: [0, 0, 0, 0, 1, 2] };   // near slot (3 cells) and far slot (3), the light's tones (0: dark)
const HVAR = { level: ARMS.helmGrid, nod: shear(ARMS.helmGrid, 0.2), back: shear(ARMS.helmGrid, -0.2) };
function sight(L, { F, T, g, p, R: Rg }) {
  const tones = SIGHT[p.eye || 0]; if (!tones || p.helmOff) return;
  const HG = ARMS.helmGrid, helm = helmOf(g, Rg, ARMS, p, HG), hdeg = (p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0)), H = HVAR[hdeg > 9 ? 'nod' : hdeg < -9 ? 'back' : 'level'];
  const o = T([helm.x, helm.y]), r = H.g.findIndex((s) => s.includes('E')), cE = H.g[r].indexOf('E'), x0 = o[0] + HG.at[0] - H.at[0], y = o[1] + r, seen = new Set([VOID, ...O]);
  [-5, -4, -3, -1, 0, 1].forEach((dc, i) => { const x = x0 + cE + dc; if (seen.has(F.img.get(x, y))) L.px(x, y, tones[i] ? O[tones[i]] : VOID); });
}
// his harness with that on its shoulders
const HARNESS = armiger(ARMS);
const dressed = (F, g, p, T, ctx) => { const sk = HARNESS.skin(F, g, p, T, ctx), arm = sk.arm; return { ...sk, arm: (L, a, far) => { arm(L, a, far); if (a) shoulder(L, T, g, p, a, far, ctx.R.k); } }; };
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0, chest: 1.16, neck: 2.8,
  M, helm: CROWN,
  stand: { hip: [0, 32], lean: 0, curl: -2, ht: -3, anT: [14, 44], w: 180, gr: GR, afT: [-3, 31], afB: -1, fn: [3, 0, 0], ff: [-6, 0, 0] },
  wlen: TOT - GR,
  springs: { tb: ['hip', 0.08, 0.2, 1.5, 0.7] },
  weapon: (L, h, u, p, Rg, ctx) => standard(L, h, u, p, ctx),
  // the colours have weight (tools/art/foes/_drape.mjs): four plumb lines are hung on the standard (a quick one and a
  // slow one at the fly end of the crossbar and at the foot of the hoist) and carried through every clip as the pole
  // really moves, in the fist or falling free; the painter lets the whole cloth go the way they hang. Its stir runs on
  // with the clock (a pose may key `ph` to close a loop) and deepens with the pole's speed. The little bell on the
  // bar's end swings on its own cord.
  swing: [plumb(1, 0, FH * 0.4, 'cEq'), plumb(1, 0, FH, 'cEs', true), plumb(0, 1, FH * 0.4, 'cBq'), plumb(0, 1, FH, 'cBs'),
    { len: 6, drag: 0.95, anchor: (g, p, Rg) => barPt(g, p, Rg, (FW + 1.6) / FW), out: (d) => ({ bbl: [+d[0].toFixed(1), +d[1].toFixed(1)] }) }],
  // the tabard over the breastplate: wine in flat bands, the fold under the arm, a gilt neckline
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9 || u > 16.3) return undefined;
    if (u > 15.4) return GD[v > 1 ? 3 : 2];
    if (db < 1) return WN[0];
    if (v < -2.6) return WN[1];
    if (Math.abs(v + 1.4) < 0.45 && u < 14) return WN[1];
    if (df < 1) return WN[2];
    if (df < 2.6 && u > 9.6) return WN[u > 11.4 && u < 14 ? 4 : 3];
    return WN[v > 0.6 ? 3 : 2];
  },
  // the bell on the chest, upright with him
  over: (L, { T, g, p }) => { if (p.noBell) return; const c = T(g.at(BELL_U, BELL_V)); device(L, c, g.u2, false); },
  // behind him: the back panel of the tabard to the knee
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.2, -3.2), b = add(a, [-2 - sw * 0.9, 15]);
    ribbon(L, [T(a), T(b)], [5.4, 7], (s, u) => (u > 13.6 ? GD[2] : s > 0.4 ? WN[0] : WN[1]), { flat: true });
  },
  backSep: S[0],
  // the front panel over the thighs to the knee, unsplit, a gilt hem; and the far sleeve, behind the chest
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.9, 0.4), ln = 15, b = add(a, [1 - sw * 0.7, ln]), m = add(a, [0.6 - sw * 0.25, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.6, 10.4, 11.6], (s, u) => {
      if (u > ln - 1.3) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.78) return WN[1];
      if (s < -0.7) return WN[3];
      if (Math.abs(s - 0.15) < 0.13 && u > 2.5) return WN[1];
      if (Math.abs(s + 0.32) < 0.14 && u > 4) return WN[3];
      return WN[2];
    }, { flat: true });
    if (!p.noSleeve) sleeve(L, T, g, g.armF, true);
  },
  skirtSep: WN[0],
  // before him: the cloth of the standard as it falls over him (the pole itself falls behind), the banner laid over him
  // when he has fallen, and the crescent of a level sweep
  front: (L, { T, g, p, F }) => {
    if (p.floorW && p.flag === 2) { const q = T([p.floorW[0], -p.floorW[1]]), u = snapU(dir(p.floorW[2])), d = (SPAR - (p.gr ?? GR)) * scaleNow(); colours(L, [Math.round(q[0]) + u[0] * d, Math.round(q[1]) + u[1] * d], perp(u), [-u[0], -u[1]], p, F.oy); }
    if (p.shroud) shroud(L, T, p.shroud);
    if (p.smear && p.smear.level) levelSmear(L, T, p.smear.level);
  },
  // the plume in its gilt socket at the back of the crown
  crest: (L, { head, T }) => {
    if (!head || !head.mt) return; const q = T(head.mt), x0 = Math.floor(q[0]) - PSOCK[0], y0 = Math.floor(q[1]) - PSOCK[1];
    PLUME.forEach((r, j) => [...r].forEach((ch, i) => { if (PLC[ch]) L.px(x0 + i, y0 + j, PLC[ch]); }));
  },
  crestSep: S[0],
  ...HARNESS, skin: dressed, glow: sight,
});
// a herald's sleeve: a square flap from the top of the shoulder over the upper arm, falling with it, its hem gilt
function sleeve(L, T, g, arm, far) {
  const ua = unit(arm.sh, arm.el), hd = unit([0, 0], [ua[0] * 0.8, ua[1] * 0.8 + 0.3]), n = perp(hd), lf = litSide(n);
  const A = T(add(add(arm.sh, g.u2, 1.4), hd, -0.4)), l = 5.2, w = 2.6;
  local(L, A, hd, n, 8, (a, b) => {
    if (a < 0 || a > l || Math.abs(b) > w) return 0; const q = b * lf;
    if (a > l - 1.2) return far ? GD[1] : GD[q > 0 ? 3 : 2];
    if (far) return WN[q > 1.4 ? 2 : 1];
    if (q < -1.7) return WN[0];
    if (q > 1.4 || a < 1) return WN[4];
    return WN[3];
  });
}
// the banner laid over him: a cloth over his shape (d.top [x, h] from the back to the front: its line over him) falling to
// the flags. Its folds fan down from the high points it hangs from (d.peaks): creases, each with a lit ridge beside it,
// lit on the side toward the light and shadowed behind; its hem pools on the flags in clusters (d.pool [x, width,
// height]); the bell on its flank is broken by a fold (d.dev [x, h], d.bend); the crossbar it hangs from runs down its
// head (d.bar [x, h, x, h]) or shows its end (d.cap [x, h])
// (d.hem [x, h]: the line of its hem while it is still coming down over him, off the flags, its fringe on it. The pose
// grows d.top and d.peaks with him; the rest of d is written in his own pixels and grown here)
function shroud(L, T, d) {
  const zk = scaleNow(), pr = d.top, ph = d.ph || 0, x0 = Math.round(pr[0][0]), x1 = Math.round(pr[pr.length - 1][0]), N = d.fan ?? 6;
  const line = (pts, k) => (x) => { const n = pts.length; if (x <= pts[0][0] * k) return pts[0][1] * k; if (x >= pts[n - 1][0] * k) return pts[n - 1][1] * k; for (let i = 0; i + 1 < n; i++) { const xa = pts[i][0] * k, xb = pts[i + 1][0] * k; if (x >= xa && x <= xb) return lerp(pts[i][1], pts[i + 1][1], (x - xa) / (xb - xa || 1)) * k; } return 0; };
  const topAt = line(pr, 1), hemAt = d.hem ? line(d.hem, zk) : () => 0;
  const put = (x, h, c) => { const q = T([x, -h - 1]); L.px(q[0], q[1], c); };
  for (let x = x0; x < x1; x++) {
    const top = Math.round(topAt(x + 0.5) - 0.01), low = Math.max(0, Math.round(hemAt(x + 0.5))); if (top < low) continue;
    let pk = d.peaks[0]; for (const q of d.peaks) if (Math.abs(q[0] - x - 0.5) < Math.abs(pk[0] - x - 0.5)) pk = q;
    const dx = x + 0.5 - pk[0], side = dx > 1 ? 1 : dx < -1.5 ? -1 : 0;
    for (let h = top; h >= low; h--) {
      const dh = pk[1] - h, r = Math.hypot(dx, dh), th = Math.atan2(dx, Math.max(dh, 0.5)), fr = ((((th * N + ph) / (2 * Math.PI)) % 1) + 1) % 1;
      let i = side > 0 ? 3 : 2;
      if (h === top) i = side > 0 || r < 2 ? 4 : 3;                                              // the crest over him, catching the light
      else if (r >= 2.5) { if (fr < 0.14) i -= side < 0 ? 2 : 1; else if (fr < 0.36 && side >= 0) i += 1; else if (side < 0 && fr > 0.7) i -= 1; }
      if (low > 0 && h <= low + 1 && h < top) { put(x, h, GD[side < 0 || fr < 0.14 ? 2 : 3]); continue; }   // its fringe, while the hem still hangs
      if (!low && h <= 1) i = Math.min(i, ((x + (h ? 1 : 0)) & 3) < 2 ? 2 : 1);                // the hem on the flags, bunched
      put(x, h, WN[clamp(i, 0, 4)]);
    }
  }
  // the hem pooled on the flags past its ends: low mounds, lit on their tops
  for (const [xp, w0, h0] of d.pool || []) { const x = Math.round(xp * zk), w = Math.round(w0 * zk), hh = Math.round(h0 * zk); for (let i = 0; i < w; i++) { const t = hh - (i === 0 || i === w - 1 ? 1 : 0); for (let h = 0; h < t; h++) put(x + i, h, h === t - 1 && i > 0 ? WN[3] : WN[h ? 2 : 1]); } }
  if (d.dev) device(L, T([d.dev[0] * zk, -d.dev[1] * zk]), [0, -1], false, d.bend);
  if (d.bar) {   // the crossbar the cloth hangs from, running down its head
    const [xa, ha, xb, hb] = d.bar.map((v) => v * zk), n = Math.max(Math.abs(xb - xa), Math.abs(hb - ha)) * 2;
    for (let i = 0; i <= n; i++) { const t = i / n, q = T([lerp(xa, xb, t), -lerp(ha, hb, t) - 1]); L.px(Math.floor(q[0]), Math.floor(q[1]), WD[4]); L.px(Math.floor(q[0]) - 1, Math.floor(q[1]), WD[2]); }
  }
  if (d.cap) { const q = T([d.cap[0] * zk, -d.cap[1] * zk - 1]); L.px(q[0], q[1], GD[4]); L.px(q[0] - 1, q[1], GD[3]); L.px(q[0], q[1] + 1, GD[2]); L.px(q[0] - 1, q[1] + 1, GD[1]); }
}
const { P, stepFoot, solve } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// where the spike's point is in a pose (world space, y down)
const tipAt = (p) => { const g = solve(p); return add(g.armN.hand, g.wu, (TOT - (p.gr ?? GR)) * R.Z); };
// ---- the smear of a level sweep. The spike goes round him in a level ring, which the eye sees from a little above as a
// flat ellipse (sy: its height over its width) about c: back on the far side, low past his knees on the near side,
// forward. One hard crescent on that path, the rig's own two tones (a lit rim on the spike's path, one body tone, no
// dither), as broad on the screen all the way round, a pixel at its tail and a pixel where it meets the spike.
// levelOf: from where the spike was (ta) round the near side to where it is (tb), the first `from` of the way left out.
// It rides in the pose as p.smear.level (the rig's own smear painter is handed a ring of no size, and draws nothing).
function levelOf(c, ta, tb, from, sy, w) {
  const qa = [ta[0] - c[0], (ta[1] - c[1]) / sy], qb = [tb[0] - c[0], (tb[1] - c[1]) / sy], ra = Math.hypot(qa[0], qa[1]), rb = Math.hypot(qb[0], qb[1]), s0 = Math.atan2(qa[1], qa[0]);
  let a1 = Math.atan2(qb[1], qb[0]); while (a1 > s0) a1 -= Math.PI * 2;   // (on the screen's angles the near side is the way they fall)
  return { c: [0, 0], a0: 0, a1: 1, ra: -9, rb: -9, w: 1, level: { c, a0: lerp(s0, a1, from), a1, ra: lerp(ra, rb, from), rb, sy, w } };
}
function levelSmear(L, T, s) {
  const c = T(s.c), R0 = Math.max(s.ra, s.rb) + 2;
  for (let y = Math.floor(c[1] - R0 * s.sy - 2); y <= Math.ceil(c[1] + R0 * s.sy + 2); y++) for (let x = Math.floor(c[0] - R0); x <= Math.ceil(c[0] + R0); x++) {
    const dx = x + 0.5 - c[0], dy = (y + 0.5 - c[1]) / s.sy, r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx);
    while (an > s.a0) an -= Math.PI * 2; while (an < s.a0 - Math.PI * 2) an += Math.PI * 2;
    const t = (an - s.a0) / (s.a1 - s.a0); if (t < 0 || t > 1) continue;
    const d = (lerp(s.ra, s.rb, t) - r) * Math.hypot(Math.cos(an), s.sy * Math.sin(an)), w = 1 + (s.w - 1) * Math.sin(Math.PI * Math.min(1, t * 1.12)) ** 0.85; if (d < 0 || d > w) continue;
    L.px(x, y, d < Math.max(1.2, w * 0.34) ? SM[t > 0.22 ? 3 : 2] : SM[t > 0.5 ? 2 : 1]);
  }
}

function anims() {
  // idle: at the order, the standard planted ahead of his lead foot at the end of his arm, the free fist on his hip; the
  // plate settles, the banner stirs
  const idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(9, P({ hy: i === 2 || i === 3 ? -1 : 0, eye: i === 2 || i === 3 ? 1 : 0, ph: i * (Math.PI / 3), amp: 0.9 }))) };
  // walk: a proud march, the standard carried upright a hand off the flags at the end of his arm, the banner swinging a
  // beat behind
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], W = { adv: 2, x0: 6 };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(7, P({
    hip: [0, 32 + bob[i]], lean: 2, curl: -2, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: plant(i), ff: plant(i + 4),
    anT: [14, 42 + bob[(i + 7) % 8]], gr: 39, af: [[-14, 30], [-8, 30], [0, 30], [8, 30], [14, 30], [8, 30], [0, 30], [-8, 30]][i], afT: undefined,
    ph: i * (Math.PI / 4), sw: -0.12, amp: 1,
  }), { adv: 2 })) };
  // rally: both fists take the pole, sink under it, and drive the standard up to the full stretch of his arms, the
  // fists before his crown and the colours a man's height over it; there he sweeps it forward and back twice with his
  // weight, the cloth flung to the far side of each sweep, the light flaring in his sight; then it comes down to the
  // order again
  const up = (w, o) => P({ hip: [0, 32.5], lean: 0, curl: -3, tw: 0.6, ht: -8, anT: [10, 59], w, both: -12, gr: 30, eye: 1, fn: [5, 0, 0], ff: [-7, 0, 0], ...o });
  const fore = up(156, { hip: [2, 32], lean: 5, curl: 0, ht: -3, anT: [13, 58], fn: [6, 0, 0], ff: [-6, 1.5, 16] });
  const aft = up(204, { hip: [-2, 32], lean: -6, curl: -4, tw: 0.8, ht: -12, anT: [7, 57], fn: [5, 1.5, -14], ff: [-8, 0, 0] });
  const rally = { loop: false, frames: [
    f(8, P({ hip: [0, 30.5], lean: 4, curl: 2, anT: [13, 43], w: 180, both: -9, gr: 41, ht: 4, fn: [4, 0, 0], ff: [-6, 0, 0] })),
    f(6, up(180, { ff: [-7, 1.5, 16] })),
    f(6, fore),
    f(6, aft, { ev: 'rally', pt: [2, -62] }),
    f(6, up(184, { lean: -1 })),
    f(6, fore),
    f(6, aft),
    f(6, up(180, { hip: [0, 32], anT: [12, 50], gr: 38, both: -10, ht: -4 })),
    f(10, P({ hip: [0, 31.5], lean: 1, curl: 0, anT: [14, 45], w: 180, both: -8, gr: 45, ht: 2 })),
  ] };
  // the jab: the standard is lowered into both fists and drawn back level along his flank as he sits on the back leg
  // (held: the spike looks at you, the light in his sight); then the back leg drives, the front foot lands a stride out
  // and the spike is thrown level to the end of the lunge, the cloth streaming back under the pole; he hangs on it a
  // moment over the front knee, and draws the foot and the pole back to the order
  const j0 = P({ hip: [-1, 32], lean: 2, anT: [11, 40], w: 126, both: -11, gr: 34 });
  const j1 = P({ hip: [-4, 30], lean: -6, curl: -3, tw: -0.8, anT: [0, 35], w: 90, both: -11, gr: 32, fn: [6, 0, 0], ff: [-9, 0, 0], ht: 6, eye: 1 });
  const j2 = P({ hip: [3, 29.5], lean: 13, curl: 2, tw: 0.9, anT: [15, 35], w: 90, both: -12, gr: 31, fn: [13, 0, 0], ff: [-7, 1.5, 18], ht: -2 });
  const j3 = P({ hip: [3, 30], lean: 11, curl: 2, tw: 0.8, anT: [14, 35], w: 90, both: -12, gr: 31, fn: [10, 0, 0], ff: [-8, 1.5, 18] });
  const j4 = P({ hip: [1, 31], lean: 4, anT: [13, 40], w: 160, both: -11, gr: 38, fn: [10, 1.5, 0], ff: [-6, 0, 0] });
  const jab = { loop: false, frames: [
    f(8, j0), f(8, j1),
    f(3, { ...j2, streak: { at: tipAt(j2), u: [1, 0], len: 24, hard: 1 } }, { adv: 3, hit: [10, -44, 59, 20] }),
    f(10, j3, { hit: [10, -44, 58, 19] }), f(10, j4),
  ] };
  // the sweep (crowded, he clears the ground round him with the standard itself): the pole is thrown back level over
  // his shoulder in both fists, the butt out ahead of him and the colours hanging down his back, and he sits coiled on
  // the back leg behind it (held); then he steps in and brings it round level, the spike low past his knees on the
  // near side and up to the full stretch of his arms at the chest, the cloth cracking out behind the pole; the swing
  // carries it on up past him, the cloth wrapping forward round the pole, and he stands it back at the order
  const s0 = P({ hip: [-1, 32], lean: -1, anT: [11, 46], w: 198, both: -10, gr: 38, fn: [4, 0, 0], ff: [-7, 0, 0], ht: -2 });
  const s1 = P({ hip: [-4, 30], lean: -6, curl: -4, tw: -1, anT: [-2, 48], w: 256, both: -10, gr: 36, fn: [6, 0, 0], ff: [-9, 0, 0], ht: 6, eye: 1 });
  const s1b = { ...s1, hip: [-5, 29], lean: -9, anT: [-3, 48], ht: 9 };
  const s2 = P({ hip: [0, 30], lean: 5, curl: 2, tw: 0.9, anT: [-3, 40.5], w: 76, both: -10, gr: 36, fn: [10, 0, 0], ff: [-8, 1.5, 16], ht: 2 });
  const s3 = P({ hip: [4, 30], lean: 12, curl: 2, tw: 1, anT: [19.5, 38.5], w: 90, both: -10, gr: 31, fn: [12, 0, 0], ff: [-8, 1.5, 20], ht: -2 });
  const s4 = P({ hip: [3, 31], lean: 8, curl: 0, tw: 1.2, anT: [15, 44], w: 128, both: -10, gr: 32, fn: [12, 0, 0], ff: [-8, 1, 12], ht: -4 });
  const s5 = P({ hip: [1, 32], lean: 2, curl: -1, tw: 0.4, anT: [14, 45], w: 166, both: -9, gr: 40, fn: [9, 1, 0], ff: [-6, 0, 0] });
  // (the ring the spike goes round: about his shoulders' height, 0.27 as high as it is wide to the eye)
  const SWC = [7 * R.Z, -45 * R.Z], round = (a, b, from, back = 0) => levelOf(SWC, [tipAt(a)[0] - back * R.Z, tipAt(a)[1]], tipAt(b), from, 0.27, 8);
  const sweep = { loop: false, frames: [
    f(7, s0), f(8, s1), f(11, s1b),
    f(3, { ...s2, smear: round(s1b, s2, 0.5) }, { adv: 3, hit: [20, -46, 29, 31] }),
    f(3, { ...s3, smear: round(s2, s3, 0, 3) }, { hit: [45, -46, 32, 31] }),
    f(10, s4), f(10, s5), f(8, P({})),
  ] };
  // hurt: knocked back upright, the standard jolted back in his fist and the banner thrown out; a step to find his feet
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [11, 40], w: 166, gr: 40, ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0], ph: 1, sw: 0.4, amp: 1.2 });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -3, anT: [12, 42], w: 174, gr: 42, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18], ph: 2.2, sw: 0.2 });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 180, gr: GR, fn: [3, 0, 0], ff: [-6, 0, 0], ph: 3.4, sw: 0 })] };
  // death: struck, he lets the standard go; its butt skids back along the flags and its head comes down forward over him
  // on his far side, the banner riding on its crossbar, and as it lands the cloth falls across his back. He folds down
  // under it; the helm rolls out from under its edge to lie by the spike, the light seeps up out of the shroud
  // (the pole falls behind him; while it falls its cloth is drawn before him, flag: 2, coming down over his head. As
  // the pole lands along his back the cloth is the shroud: first with its hem and fringe still off the flags, then
  // touching down, then settled and pooled)
  const open = { wn: null, hn: 'open', hf: 'open', noBell: 1 };
  const pole = (x, h, w, o = {}) => ({ floorW: [x, h, w], floorBack: 1, gr: 0, ...o });
  const kneel = P({ ...open, ...pole(-42, 0, 128, { flag: 2 }), hip: [-2, 16], lean: 30, curl: 16, an: [30, 30], af: [40, 30], ht: 18, eye: 3, fn: [8, 0, 0], ff: [-10, 0.2, 60] });
  const heap = P({ ...open, ...pole(-58, 0.5, 90), hip: [-6, 9], lean: 72, curl: 16, an: [80, 10], af: [90, 10], fn: [-12, 0.3, 82], ff: [-16, 0.3, 84], eye: 4,
    shroud: { top: [[-20, 0], [-19.5, 5], [-18, 10], [-16, 14.5], [-13, 18], [-10, 19.5], [-6, 21], [-2, 22.3], [1, 22.6], [3.2, 24], [5, 24.8], [8, 24.8], [10, 23], [12, 20.5], [14, 18.5], [15.5, 16], [16.5, 9], [17, 0]], peaks: [[6.5, 24.8], [-8, 20]], ph: 0.5, pool: [[-22.5, 3, 2], [16, 4, 2]], dev: [-3, 10], bend: [3, 1], cap: [19, 1] } });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, w: 172, fn: [6, 2.5, -16] },
    stagger: P({ hip: [-2, 29], lean: 14, curl: 8, anT: [10, 33], w: 160, gr: 30, af: [20, 20], ht: 10, fn: [5, 0, 0], ff: [-8, 0, 0], eye: 2 }),
    buckle: P({ ...open, ...pole(-24, 0, 150, { flag: 2 }), hip: [-1, 22], lean: 18, curl: 12, an: [40, 40], af: [50, 40], fn: [8, 0, 0], ff: [-9, 2, 24], ht: 12, eye: 2 }),
    kneel,
    sink: [{ ...kneel, ...pole(-55, 0, 112), flag: 0, hip: [-3, 13], lean: 45, curl: 18,
      shroud: { top: [[-15, 16], [-14, 19], [-11.3, 25], [-8, 28.5], [-4.8, 30.5], [-1.6, 32], [1.6, 34.5], [6.5, 34.5], [8, 32.5], [11.3, 30.5], [13, 29], [15.5, 19], [18, 9]], hem: [[-15, 12], [-9, 8], [-2, 13], [5, 8], [11, 10], [15.5, 14], [18, 9]], peaks: [[4, 34.5], [-8, 28.5]], ph: 2.2, dev: [-3, 20], bend: [2, 1], bar: [13, 28.5, 18.5, 7.5] } },
    { ...kneel, ...pole(-58, 0, 98), flag: 0, hip: [-5, 11], lean: 60, curl: 16, an: [60, 16], af: [70, 14],
      shroud: { top: [[-18, 6], [-17, 13], [-15, 17.5], [-12, 21], [-8, 23.5], [-4, 27], [-1, 29.2], [2.4, 29.5], [4, 30.3], [6, 30.3], [8.9, 29.3], [10.5, 26.5], [12, 24.5], [14, 22], [15.5, 18], [17, 9], [17.5, 2]], hem: [[-18, 4], [-11, 1], [-4, 5], [3, 1], [10, 3], [17.5, 1]], peaks: [[5, 30.3], [-8, 23.5]], ph: 1.2, dev: [-3, 13], bend: [3, 1], bar: [15, 17, 18, 2] } }],
    heap, helm: [[15, 16, 'nod'], [22, 8, 'air'], [29, 3, 'rest'], [31, 4, 'rest'], [32, 3, 'rest']], wisp: [13, 9], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, rally, jab, sweep, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;

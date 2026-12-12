// Mother Nettle, the boss of the Thorn Conservatory (src/bosses/conservatory.js). Atlas boss_conservatory.
// A matron of the glasshouse rooted in its central bed: a gnarled root ball sunk in the earth, a braided briar stalk for
// a body, a bark face under a hood of great serrated nettle leaves, thorn hair down her back, a plum bloom at her breast
// and two long briar arms ending in twig claws. She is about 150 px tall and never leaves her bed.
// Her pieces: the figure (every pose rasterised afresh from a posed skeleton, nothing rotated or scaled), the lash vine
// at each length of its crack, the root spikes, her seeds at eight angles, the sprouts they become, and the bramble bed.
// Faces right; feet (the ground line) on y = 0; units are pixels.
import { Img, C, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len, LIGHT, ikp, blend, ease } from '../rig.mjs';
import { ENV, BOSSES_3 as B } from '../palette.mjs';

const ID = 'conservatory';
const BR = B.briar, NT = B.nettle, RT = B.root, TH = B.thorn, BL = B.bloom, PO = B.pollen, EA = ENV.earth;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
const perp = (u) => [-u[1], u[0]];
const rot = (u, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [u[0] * c - u[1] * s, u[0] * s + u[1] * c]; };
// a withering body steps every ramp down
let WD = 0; const W = (R) => (WD ? R.map((c, i) => R[Math.max(0, i - WD)]) : R);

// a shaded ellipse: a sphere's light in hard bands
function orb(L, c, rx, ry, R, o = {}) {
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return tone(R, (u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2] + 0.28) / 1.3 + (o.bias || 0)); });
}
// a serrated nettle leaf from base along u (unit), len x wid; two halves split by the rib, the half facing the light a
// step up, veins running out to the teeth
function leaf(L, base, u, ln, wid, R, o = {}) {
  const n = perp(u), lu = u[0] * LIGHT[0] + u[1] * LIGHT[1], ln2 = n[0] * LIGHT[0] + n[1] * LIGHT[1], b = o.bias || 0;
  const x0 = Math.floor(Math.min(base[0], base[0] + u[0] * ln) - wid - 2), x1 = Math.ceil(Math.max(base[0], base[0] + u[0] * ln) + wid + 2);
  const y0 = Math.floor(Math.min(base[1], base[1] + u[1] * ln) - wid - 2), y1 = Math.ceil(Math.max(base[1], base[1] + u[1] * ln) + wid + 2);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const q = [x + 0.5 - base[0], y + 0.5 - base[1]], a = q[0] * u[0] + q[1] * u[1], v = q[0] * n[0] + q[1] * n[1]; if (a < 0 || a > ln) continue;
    const t = a / ln; let w = wid * Math.sin(Math.PI * Math.pow(t, 0.72)); if (o.teeth !== false) w *= 1 - 0.24 * ((a * 0.5 + (v > 0 ? 0.5 : 0)) % 1);
    if (Math.abs(v) > w) continue;
    const litSide = v * ln2 > 0, rib = Math.abs(v) < 0.75 && t < 0.9, vein = ((a - Math.abs(v) * 0.85) % 4.6 + 4.6) % 4.6 < 0.9 && Math.abs(v) > 1.2;
    let i = litSide ? 3 : 2; if (rib) i = litSide ? 2 : 1; else if (vein) i -= 1; else if (litSide && Math.abs(v) > w - 1.4 && t < 0.8) i = 4;
    if (lu < -0.3 && !rib) i -= 1;
    L.px(x, y, R[clamp(i + b, 0, R.length - 1)]);
  }
}
// hooked thorns along a polyline, every `every` px on both edges (or one), each a 2-3 px cluster pointing back along it
function thorns(L, pts, w, every = 7, o = {}) {
  let acc = (o.phase || 0) % every;
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], u = unit(a, b), n = perp(u), l = len(sub(b, a));
    for (let s = every - acc; s < l; s += every) {
      const p = add(a, u, s), ww = (typeof w === 'function' ? w(i, s / l) : w) / 2, side = o.side || (Math.floor((s + i * 13) / every) % 2 ? 1 : -1);
      const q = add(p, n, side * (ww - 0.4)), t1 = add(add(q, n, side * 1.6), u, -0.9), t2 = add(add(q, n, side * 2.7), u, -2.1);
      const up = (n[0] * side * LIGHT[0] + n[1] * side * LIGHT[1]) > 0;
      L.px(Math.round(q[0]), Math.round(q[1]), TH[1]); L.px(Math.round(t1[0]), Math.round(t1[1]), TH[up ? 3 : 2]); L.px(Math.round(t2[0]), Math.round(t2[1]), TH[up ? 2 : 1]);
    }
    acc = (acc + l) % every;
  }
}
const seg = (L, a, b, w0, w1, R, bias = 0) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }));

// ------------------------------------------------------------------------------------------------ the figure
// pose: lean (deg forward), sway (px), crouch (0..1 the stalk bows down), head (deg nod), an / af near and far arm
// [upper, bend] (0 = down, 90 = forward, 180 = up) or anT / afT hand targets (x, height), hn / hf hand ('claw' 'open'
// 'curl' 'sunk'), bloom 0..1, hair (sway of the thorn hair), pulse (the root ball breathing), eye (0 shut .. 2 blazing),
// wither 0..3 (death), coil (the lash vine coiled in the near hand), roar (jaw open)
const BASE = { lean: 4, sway: 0, crouch: 0, head: 6, an: [20, 30], af: [16, 26], hn: 'claw', hf: 'claw', bloom: 0, hair: 0, pulse: 0, eye: 1, wither: 0, coil: 0, roar: 0, sink: 0 };
const UA = 31, FA = 30;
function solve(p) {
  const u0 = dir(180 - p.lean * 0.35), u = dir(180 - p.lean), f = perp(u);   // f: forward (x+ when upright)
  const Ls = 60 * (1 - p.crouch * 0.42), b0 = [0, -28 + p.pulse * 0.6], mid = add(add(b0, u0, Ls * 0.5), [p.sway * 0.45, 0]), chest = add(add(mid, u, Ls * 0.5), [p.sway * 0.55, 0]);
  const neck = add(chest, u, 12), hu = dir(180 - p.lean - p.head), hf = perp(hu), head = add(add(neck, hu, 10), hf, 1.5);
  const shN = add(add(chest, u, 5), f, -8), shF = add(add(chest, u, 6.5), f, 7);
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, [tgt[0], -tgt[1]], UA, FA, bend); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), FA) };
  };
  return { u0, u, f, b0, mid, chest, neck, hu, hf, head, armN: arm(shN, p.an, p.anT, p.anB ?? 1), armF: arm(shF, p.af, p.afT, p.afB ?? 1) };
}

// the face: a long mask of bark with a pointed chin, deep sockets lit by pollen, a long split of a mouth; c = centre,
// hu = up the face, hf = forward. Seen three-quarters: the far eye sits near the front edge, the near eye nearer the middle.
function face(L, c, hu, hf, p) {
  const R = W(RT), rx = 8.4, ry = 13;
  for (let y = Math.floor(c[1] - 16); y <= c[1] + 16; y++) for (let x = Math.floor(c[0] - 14); x <= c[0] + 14; x++) {
    const q = [x + 0.5 - c[0], y + 0.5 - c[1]], b = q[0] * hf[0] + q[1] * hf[1], aa = q[0] * hu[0] + q[1] * hu[1]; // b forward, aa up the face
    const wx = aa < 0 ? rx * Math.max(0.2, 1 + aa / (ry * 1.5)) : rx, bc = b - (aa < 0 ? -aa * 0.12 : 0);
    if ((bc / wx) ** 2 + (aa / ry) ** 2 > 1) continue;
    const nu = clamp(bc / wx, -1, 1), nv = clamp(-aa / ry, -1, 1), nz = Math.sqrt(Math.max(0, 1 - nu * nu - nv * nv)), sx = nu * hf[0] - nv * hu[0], sy = nu * hf[1] - nv * hu[1];
    const v = (sx * LIGHT[0] + sy * LIGHT[1] + nz * LIGHT[2] + 0.3) / 1.3; let col = tone(R, v);
    if (Math.floor(bc * 0.8 + Math.sin(aa * 0.3) + 40) % 4 === 0 && aa < 4 && aa > -9 && v < 0.62) col = tone(R, v - 0.18);   // grain
    if (aa > 3.6 && aa < 5.8 && b > -4) col = tone(R, v + 0.24);                                                     // brow ridge
    if (aa > -3.4 && aa < -1.4 && b > -2 && b < 5) col = tone(R, v + 0.16);                                          // cheekbones
    const eN = [b - 1.2, aa - 1.2], eF = [b - 5.6, aa - 1.0];
    const inN = (eN[0] / 2.6) ** 2 + (eN[1] / 2.2) ** 2 <= 1, inF = (eF[0] / 1.5) ** 2 + (eF[1] / 2) ** 2 <= 1;
    if (inN || inF) { col = R[0]; if (p.eye > 0 && ((inN && eN[0] > -1 && eN[0] < 1.2 && eN[1] > -1.2 && eN[1] < 0.8) || (inF && Math.abs(eF[0]) < 0.8 && eF[1] > -1.1 && eF[1] < 0.8))) col = p.eye > 1.5 ? PO[3] : PO[2]; }
    const mo = p.roar ? 3.4 : 0.8, my = -6.2;
    if (aa < my && aa > my - mo && b > -1.5 && b < 7.2 + (aa - my) * 0.5) col = p.roar && aa < my - 0.9 ? BL[0] : R[0];
    if (p.roar && aa < my - 0.9 && aa > my - 2 && b > 0 && b < 6 && Math.floor(b) % 2 === 0) col = TH[2];
    L.px(x, y, col);
  }
}
// the bloom: a closed plum bud in green sepals, opening into a ring of petals round a disc of pollen
function bloom(L, c, f, o, R = BL) {
  const up = [0, -1];
  if (o < 0.15) {
    for (const a of [-55, 0, 55]) leaf(L, add(c, up, -3), rot(up.map((v) => -v), a), 6, 2.2, W(NT), { teeth: false });
    orb(L, c, 5, 7, R); return;
  }
  const n = 7, r0 = 2 + o * 3;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) {
    const a = (i / n) * 360 + 10, u = rot(up, a), back = u[1] < 0; if ((pass === 0) !== back) continue;
    leaf(L, add(c, u, r0 * 0.4), u, 5 + o * 7, 2.4 + o * 2.2, R, { teeth: false, bias: back ? -1 : 0 });
  }
  orb(L, c, 2 + o * 2.2, 2 + o * 2.2, PO, { bias: o > 0.8 ? 0.25 : 0 });
}

export function drawNettle(pose, o = {}) {
  const p = { ...BASE, ...pose }, F = new Frame(300, 220, 150, 196), g = solve(p), T = (q) => F.P(q);
  WD = Math.round(p.wither);
  const NTw = W(NT), BRw = W(BR), RTw = W(RT);
  // thorn hair: heavy locks from the back of the head, swinging down behind her shoulders
  F.part((L) => {
    const top = add(g.head, g.hu, 6), back = g.f.map((v) => -v);
    for (const [k, l, w] of [[0, 50, 5.2], [1, 60, 4.6], [2, 44, 4.2], [3, 56, 3.8], [4, 36, 3.4]]) {
      const a = add(add(top, back, 2 + k * 1.6), g.hu, -k * 2.4), sw = p.hair * (0.6 + k * 0.2);
      const pts = [a, add(add(a, back, 8 + k * 1.5), [0, 5]), add(add(a, back, 14 + k * 2.6 + sw * 0.5), [0, l * 0.5]), add(add(a, back, 13 + k * 3 + sw), [0, l])];
      ribbon(L, pts.map(T), [w, w, w * 0.8, 1.4], (s, u, x, y, nx, ny) => tone(BRw, lit(s, nx, ny) - 0.1 + (((u + k * 3) % 9) < 1.4 ? -0.2 : 0)));
      thorns(L, pts.map(T), w, 7, { phase: k * 2 });
    }
  });
  const drawArm = (L, a, far, hand) => {
    const sh = T(a.sh), el = T(a.el), hd = T(a.hand), bias = far ? -0.22 : 0;
    ribbon(L, [sh, el], [9.4, 7.6], cyl(BRw, { bias }));
    ribbon(L, [el, hd], [7.6, 5.4], cyl(BRw, { bias }));
    thorns(L, [sh, el, hd], (i, t) => (i ? lerp(7.6, 5.4, t) : lerp(9.4, 7.6, t)), 6, { phase: far ? 3 : 0 });
    // a cuff of leaves at the wrist, then the twig claws
    const u = unit(el, hd);
    for (const s of [-1, 1]) leaf(L, add(hd, u, -6), rot(u, 150 * s), 9, 3.2, NTw, { bias: far ? -1 : 0 });
    if (hand === 'sunk') return;
    const spread = hand === 'open' ? 34 : hand === 'curl' ? 14 : 24, curl = hand === 'curl' ? 46 : hand === 'claw' ? 26 : 8;
    for (let k = 0; k < 4; k++) {
      const a0 = (k - 1.5) * spread * 0.66, d1 = rot(u, a0), j = add(hd, d1, 8), d2 = rot(d1, curl * (k % 2 ? 1 : 0.8)), tip = add(j, d2, 8 - Math.abs(k - 1.5));
      ribbon(L, [add(hd, d1, 1), j, tip], [3.2, 2.4, 1.4], (s, uu, x, y, nx, ny) => tone(RTw, lit(s, nx, ny) + 0.1 + bias));
      L.px(Math.round(tip[0]), Math.round(tip[1]), TH[far ? 1 : 2]);
    }
  };
  // the far arm
  F.part((L) => drawArm(L, g.armF, true, p.hf), { sep: BR[0] });
  // the root ball, sunk in the earth: five gnarled lobes and the roots that grip the ground
  const sink = p.sink || 0;
  F.part((L) => {
    const lobes = [[-32, -8, 16, 13], [32, -9, 16, 14], [-15, -15, 19, 17], [17, -16, 19, 17], [0, -21 - p.pulse, 21, 18]];
    lobes.forEach(([x, y, rx, ry], li) => {
      const LL = new Img(L.w, L.h), q = T([x, y + sink]); orb(LL, q, rx + p.pulse * 0.3, ry + p.pulse * 0.3, RTw, { bias: -0.06 });
      // grooves: three wavering furrows wrapping each lobe, and a few knots catching the light
      for (let yy = 0; yy < LL.h; yy++) for (let xx = 0; xx < LL.w; xx++) {
        if (!LL.a(xx, yy)) continue; const dx = (xx + 0.5 - q[0]) / rx, dy = (yy + 0.5 - q[1]) / ry;
        for (const [k, t0] of [[0, -0.55], [1, 0.02], [2, 0.52]]) { const t = t0 + Math.sin(dy * 5 + k * 2 + li) * 0.1 + dy * dy * t0 * 0.4; if (Math.abs(dx - t) < 0.07 + 0.03 * (1 - Math.abs(dy))) LL.px(xx, yy, RTw[1]); }
        if (hash(Math.floor(xx / 3), Math.floor(yy / 3), li) > 0.93 && dy < 0.2 && dx > -0.6) LL.px(xx, yy, RTw[Math.min(5, 4)]);
      }
      for (let yy = 0; yy < LL.h; yy++) for (let xx = 0; xx < LL.w; xx++) if (!LL.a(xx, yy) && L.a(xx, yy) && (LL.a(xx + 1, yy) || LL.a(xx, yy - 1))) L.px(xx, yy, RT[0]);
      L.blit(LL, 0, 0);
    });
    for (const [x0, y0, x1, y1, w] of [[-40, -5, -62, 2, 8], [40, -6, 60, 2, 8], [-24, -3, -40, 3, 6], [26, -3, 44, 3, 6], [-8, -2, -14, 3, 5], [10, -2, 20, 3, 5]]) {
      const pts = [T([x0, y0 + sink]), T([lerp(x0, x1, 0.45), y0 - 2.5 + sink]), T([lerp(x0, x1, 0.8), y1 - 2]), T([x1, y1 + 2])];
      ribbon(L, pts, [w, w * 0.8, w * 0.55, w * 0.3], cyl(RTw, { bias: -0.06 }));
    }
    thorns(L, [T([-46, -14 + sink]), T([-30, -28 + sink]), T([-6, -38 + sink]), T([18, -36 + sink]), T([42, -20 + sink])], 0.5, 9, { side: -1 });
  }, { sep: RT[0] });
  // the stalk: three briar stems braided from the root ball to the breast
  const path = (t) => { const a = g.b0, b = g.mid, c = g.chest, q = (1 - t) * (1 - t), r = 2 * (1 - t) * t, s = t * t; return [a[0] * q + (2 * b[0] - (a[0] + c[0]) / 2) * r + c[0] * s, a[1] * q + (2 * b[1] - (a[1] + c[1]) / 2) * r + c[1] * s]; };
  const stem = (k, front) => (L) => {
    const pts = [], N = 10; for (let i = 0; i <= N; i++) { const t = i / N, q = path(t), tg = unit(path(Math.max(0, t - 0.05)), path(Math.min(1, t + 0.05))), n = perp(tg), ph = t * Math.PI * 2.6 + (k * Math.PI * 2) / 3, z = Math.cos(ph); if ((z > 0.2) !== front && i > 0 && i < N) { pts.push(null); continue; } pts.push(T(add(q, n, Math.sin(ph) * 5.6 * (1 - t * 0.25)))); }
    let run = []; const flush = () => { if (run.length > 1) { ribbon(L, run, run.map(() => 9.2), cyl(BRw, { bias: front ? 0.04 : -0.14 })); thorns(L, run, 9.2, 8, { phase: k * 3 }); } run = []; };
    for (const q of pts) { if (q) run.push(q); else flush(); } flush();
  };
  for (let k = 0; k < 3; k++) F.part(stem(k, false), { sep: BR[0] });
  for (let k = 0; k < 3; k++) F.part(stem(k, true), { sep: BR[0], sepAll: true });
  // the skirt of leaves where the stalk leaves the root ball
  F.part((L) => { for (const [a, l, w, b] of [[-118, 26, 8.5, -1], [118, 26, 8.5, 0], [-150, 22, 7.5, -1], [150, 22, 7.5, 0], [180, 18, 7, 0], [-92, 20, 6.5, -1], [92, 21, 6.5, 0]]) leaf(L, T(add(g.b0, [0, -7])), rot([0, -1], a), l, w, NTw, { bias: b }); }, { sep: NT[0] });
  // her cape: great leaves hanging from the shoulders down her back, two rows
  F.part((L) => { for (const [u, s, a, l, w] of [[2, -10, -165, 34, 11], [2, -6, -145, 32, 10.5], [10, -8, -175, 38, 11], [10, -4, -150, 34, 10], [10, 0, -130, 28, 9]]) leaf(L, T(add(add(g.chest, g.u, u), g.f, s)), rot(g.u, a), l, w, NTw, { bias: -1 }); }, { sep: NT[0] });
  // breast: a bodice of bark, laced down the front
  F.part((L) => { orb(L, T(add(g.chest, g.u, 1)), 13.5, 14.5, RTw, { bias: 0.02 }); for (let i = -2; i <= 2; i++) { const a = T(add(add(g.chest, g.f, i * 4), g.u, 11)), b = T(add(add(g.chest, g.f, i * 2.6), g.u, -10)); L.line(a[0], a[1], b[0], b[1], RTw[1]); } }, { sep: RT[0] });
  // the shawl over her shoulders
  F.part((L) => { for (const [s, a, l, w, b] of [[-5, -70, 26, 9, -1], [-5, -100, 26, 9, -1], [4, 66, 24, 8.5, 0], [4, 104, 22, 8, 0], [0, 140, 18, 7, 0]]) leaf(L, T(add(add(g.chest, g.u, 10), g.f, s)), rot(g.u, a), l, w, NTw, { bias: b }); }, { sep: NT[0], sepAll: true });
  // the head under its hood of nettle leaves
  F.part((L) => { for (const [a, l, w] of [[-155, 32, 10], [-128, 36, 11], [-98, 34, 10.5], [-62, 30, 9.5], [-28, 24, 8], [-178, 26, 9]]) leaf(L, T(add(add(g.head, g.hu, 4), g.hf, -3)), rot(g.hu, a), l, w, NTw, { bias: a < -110 ? -1 : 0 }); }, { sep: NT[0] });
  F.part((L) => { seg(L, T(g.neck), T(add(g.head, g.hu, -7)), 8, 7, RTw, -0.1); face(L, T(g.head), g.hu, g.hf, p); }, { sep: RT[0], sepAll: true });
  F.part((L) => { for (const [a, l, w] of [[-70, 20, 7.5], [-38, 16, 6.5], [-108, 22, 8]]) leaf(L, T(add(add(g.head, g.hu, 11), g.hf, -3)), rot(g.hu, a), l, w, NTw, { bias: 0 }); }, { sep: NT[0], sepAll: true });
  // the bloom at her breast
  F.part((L) => bloom(L, T(add(add(g.chest, g.f, 9), g.u, 2)), g.f, p.bloom, W(BL)), { sep: BL[0], sepAll: true });
  // the near arm and the lash coiled in its fist
  F.part((L) => drawArm(L, g.armN, false, p.hn), { sep: BR[0], sepAll: true });
  if (p.coil) F.part((L) => { const h = T(g.armN.hand); for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI * 2 + k * 0.6, r = 9 + k * 3 + i * 0.25; pts.push([h[0] - 4 + Math.cos(a) * r * 0.9, h[1] + 6 + Math.sin(a) * r * 0.7 + k * 2]); } ribbon(L, pts, pts.map(() => 4), cyl(BRw)); thorns(L, pts, 4, 6, { phase: k }); } }, { sep: BR[0] });
  // nothing below the ground line
  for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) { const d = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 5) * 0.4 < d) F.img.px(x, y, 0); }
  F.finish();
  for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  WD = 0;
  const R = (q) => [Math.round(q[0]), Math.round(q[1])];
  F.anchors = { handN: R(g.armN.hand), handF: R(g.armF.hand), bloom: R(add(add(g.chest, g.f, 9), g.u, 2)), head: R(g.head), chest: R(g.chest) };
  return F;
}

// ------------------------------------------------------------------------------------------------ the lash vine
// The lash leaves her near hand and cracks along: n = how far out (px), y = how far it sags below the hand line at its
// tip, wave = the ripple running down it. Origin at the root (her hand); it runs to x+.
function drawVine(n, wave, drop, ph) {
  const F = new Frame(n + 40, Math.max(60, drop + 40), 8, 20), pts = [];
  for (let i = 0; i <= 18; i++) { const t = i / 18, x = t * n, d = clamp(x / 46), y = drop * d * d * (3 - 2 * d) + Math.sin(t * Math.PI * 2.2 + ph) * wave * t; pts.push(F.P([x, y])); }
  F.part((L) => { ribbon(L, pts, pts.map((_, i) => lerp(6.4, 2.6, i / 18)), cyl(BR)); thorns(L, pts, (i, t) => lerp(6.4, 2.6, (i + t) / 18), 6); });
  // a few leaves still on it near the root
  F.part((L) => { for (const [i, s] of [[2, -1], [4, 1], [7, -1]]) { const a = pts[i], b = pts[i + 1], u = unit(a, b); leaf(L, a, rot(u, s * -120), 7, 2.6, NT); } }, { sep: NT[0] });
  F.finish(); return F;
}
// a root spike breaking up through the earth: 0 the ground heaves, 1 it splits, 2..4 the spike climbs, 5 it withdraws
function drawSpike(st) {
  const F = new Frame(48, 80, 24, 70), h = [0, 0, 18, 38, 46, 26][st];
  if (st <= 1) F.part((L) => { const c = F.P([0, 0]); L.ellipse(c[0], c[1], 11 + st * 2, 4 + st * 2, (x, y, u, v) => (v < -0.4 ? EA[5] : v < 0.1 ? EA[4] : EA[3])); if (st === 1) { L.line(c[0] - 6, c[1] - 3, c[0] - 1, c[1] - 6, EA[1]); L.line(c[0] + 1, c[1] - 6, c[0] + 7, c[1] - 2, EA[1]); L.line(c[0] - 1, c[1] - 6, c[0] + 1, c[1] - 6, EA[1]); } });
  else {
    F.part((L) => { for (const [dx, k, w] of [[-5, 0.7, 6], [5, 0.62, 5.4], [0, 1, 8]]) { const a = F.P([dx * 0.6, 2]), b = F.P([dx, -h * k]); ribbon(L, [a, F.P([dx * 0.9, -h * k * 0.55]), b], [w, w * 0.7, 1], cyl(RT, { bias: dx > 0 ? 0.08 : -0.04 })); thorns(L, [a, b], w * 0.6, 6, { phase: dx }); } }, { sep: RT[0] });
    F.part((L) => { const c = F.P([0, 0]); L.ellipse(c[0], c[1] + 1, 12, 4, (x, y, u, v) => (v < -0.3 ? EA[4] : EA[3])); });
  }
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish(); return F;
}
// a seed: a barbed pod, drawn at each of eight headings (0 = flying right, clockwise in screen space)
function drawSeed(k) {
  const F = new Frame(28, 28, 14, 14), u = [Math.cos((k * Math.PI) / 4), Math.sin((k * Math.PI) / 4)], n = perp(u), c = F.P([0, 0]);
  F.part((L) => { ribbon(L, [add(c, u, -6), add(c, u, -1), add(c, u, 5)], [2, 5.4, 1.4], (s, uu, x, y, nx, ny) => tone(BL, lit(s, nx, ny) + 0.05)); for (const sd of [-1, 1]) for (const t of [-3, 0]) { const q = add(add(c, u, t), n, sd * 2.4), e = add(add(q, n, sd * 1.4), u, -1.6); L.px(Math.round(q[0]), Math.round(q[1]), TH[2]); L.px(Math.round(e[0]), Math.round(e[1]), TH[3]); } const tl = add(c, u, -7); L.px(Math.round(tl[0]), Math.round(tl[1]), NT[3]); L.px(Math.round(tl[0] - u[0]), Math.round(tl[1] - u[1]), NT[2]); });
  F.finish({ selout: false }); return F;
}
// a sprout: the seed split and a little thorn-thing walking on root legs; frames 0..3 walk, 4 bursts
function drawSprout(k) {
  const F = new Frame(40, 40, 20, 34), st = [0, 1, 0, -1][k % 4];
  if (k === 4) { F.part((L) => { for (let i = 0; i < 6; i++) { const u = rot([0, -1], i * 60 + 20); leaf(L, F.P(add([0, -8], u, 3)), u, 7, 2.4, NT); } orb(L, F.P([0, -8]), 3, 3, BL); }); F.finish(); return F; }
  F.part((L) => { for (const s of [-1, 1]) { const hip = F.P([s * 2.5, -8]), ft = F.P([s * 5 + st * s * 2, 0]); ribbon(L, [hip, F.P([s * 5, -4 - (s === st ? 2 : 0)]), ft], [2.4, 2, 1.6], cyl(RT)); } });
  F.part((L) => { orb(L, F.P([0, -12]), 6.5, 6, BL, { bias: 0.04 }); for (const a of [-40, 0, 40]) leaf(L, F.P([0, -17]), rot([0, -1], a + st * 6), 8, 2.6, NT); const e = F.P([3, -13]); L.rect(e[0], e[1], 2, 1, PO[3]); }, { sep: BL[0] });
  F.part((L) => thorns(L, [F.P([-6, -16]), F.P([0, -18]), F.P([6, -15])], 3, 4, { side: -1 }));
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish(); return F;
}
// the bramble bed that overgrows the glasshouse floor: a 32 px run that tiles (0, 1), its two ends (2, 3), and the
// creeping front as it grows (4)
function drawBramble(k) {
  const F = new Frame(48, 40, 8, 34), Rr = (s) => hash(s, k, 77);
  F.part((L) => {
    const x0 = k === 3 ? 0 : 0, x1 = k === 2 ? 30 : 32, hgt = k === 4 ? 10 : 22;
    for (let i = 0; i < 5; i++) {
      const a = F.P([x0 + Rr(i) * (x1 - x0), 1]), b = F.P([x0 + Rr(i + 9) * (x1 - x0), -hgt * (0.5 + Rr(i + 4) * 0.5)]), m = F.P([(a[0] - F.ox + b[0] - F.ox) / 2 + (Rr(i + 2) - 0.5) * 14, -hgt * 0.8]);
      const pts = [a, m, b].map((q, j) => (j === 1 ? [q[0] + F.ox, q[1]] : q));
      ribbon(L, pts, [3.4, 2.6, 1.4], cyl(BR, { bias: (Rr(i + 5) - 0.5) * 0.2 })); thorns(L, pts, 2.6, 4, { phase: i });
    }
    if (k !== 4) for (let i = 0; i < 3; i++) leaf(L, F.P([4 + i * 11, -6 - Rr(i + 20) * 10]), rot([0, -1], (Rr(i + 30) - 0.5) * 120), 7, 2.6, NT, { bias: -1 });
  }, { sep: BR[0] });
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish(); return F;
}
// a leaf drifting down when she withers (four turns of it, each drawn, not rotated)
function drawLeafBit(k) { const F = new Frame(20, 20, 10, 10); F.part((L) => leaf(L, F.P([-4, 0]), rot([1, 0], k * 45 + 10), 9, 3, k % 2 ? NT : BR)); F.finish({ selout: false }); return F; }

// ------------------------------------------------------------------------------------------------ animation
const P_ = (o) => ({ ...BASE, ...o });
// keys: [dur, pose]; in-betweens are blended keys, each a drawn frame
function seq(keys, o = {}) { const frames = []; for (const [d, p, x] of keys) frames.push({ d, p: P_(p), ...(x || {}) }); return { frames, loop: !!o.loop }; }
const tween = (a, b, n, d, e = 'io') => Array.from({ length: n }, (_, i) => [d, blend(P_(a), P_(b), ease[e]((i + 1) / (n + 1)))]);
export function nettleAnims() {
  const A = {};
  const idle = (i) => { const t = (i / 8) * Math.PI * 2; return { lean: 4 + Math.sin(t) * 2, sway: Math.sin(t) * 1.5, head: 6 + Math.sin(t - 0.8) * 4, an: [18 + Math.sin(t) * 5, 32 + Math.sin(t - 0.6) * 8], af: [14 - Math.sin(t) * 4, 28 + Math.sin(t + 0.5) * 6], hair: Math.sin(t - 1.2) * 4, pulse: Math.max(0, Math.sin(t)) * 1.2, hn: i % 4 < 2 ? 'claw' : 'curl', hf: i % 4 < 2 ? 'curl' : 'claw' }; };
  A.idle = seq(Array.from({ length: 8 }, (_, i) => [9, idle(i)]), { loop: true });
  // the low lash: the arm goes back and down behind her, the vine coiled in the fist, she twists away from him;
  // then it whips through low, the hand ends near the ground ahead and the vine runs on along the floor
  const loBack = { lean: -12, sway: -6, head: 14, an: [-50, 30], af: [40, 40], hn: 'curl', coil: 1, hair: 6, eye: 2 };
  const loHit = { lean: 44, crouch: 0.5, sway: 6, head: 22, anT: [74, 10], anB: -1, af: [-20, 30], hn: 'open', hair: -6, eye: 2 };
  A.lashLoWind = seq([[5, { lean: -2, sway: -2, head: 10, an: [-10, 40], af: [30, 30], hn: 'curl', hair: 3 }], [5, { ...loBack, an: [-40, 34], lean: -8 }], [6, loBack], [6, { ...loBack, sway: -7, hair: 7, pulse: 1 }]]);
  A.lashLo = seq([[2, { lean: 14, crouch: 0.2, sway: 0, head: 16, an: [30, 10], af: [10, 30], hn: 'open', hair: 4, eye: 2 }], [3, loHit], [16, { ...loHit, hair: -8 }], [6, { lean: 12, sway: 2, head: 10, anT: [54, 30], anB: -1, af: [0, 30], hn: 'claw' }], [6, { lean: 6, head: 8, an: [30, 30], af: [12, 28] }]]);
  // the high lash: the arm goes up and back over her hood; it whips through level at the height of a man's head
  const hiBack = { lean: -14, sway: -4, head: -6, an: [200, 20], af: [60, 50], hn: 'curl', coil: 1, hair: 6, eye: 2 };
  const hiHit = { lean: 22, crouch: 0.15, sway: 6, head: 12, anT: [80, 58], anB: 1, af: [-10, 40], hn: 'open', hair: -6, eye: 2 };
  A.lashHiWind = seq([[5, { lean: -4, head: 2, an: [120, 30], af: [40, 40], hn: 'curl', hair: 3 }], [5, { ...hiBack, an: [170, 30] }], [6, hiBack], [6, { ...hiBack, sway: -5, hair: 8, pulse: 1 }]]);
  A.lashHi = seq([[2, { lean: 4, head: 6, an: [110, 10], af: [20, 40], hn: 'open', hair: 4, eye: 2 }], [3, hiHit], [16, { ...hiHit, hair: -8 }], [6, { lean: 10, head: 8, an: [60, 30], af: [10, 30], hn: 'claw' }], [6, { lean: 6, head: 8, an: [30, 30], af: [12, 28] }]]);
  // the plunge: both arms high, then driven down into the bed before her; she holds there while the spikes come
  const up = { lean: -10, head: -10, an: [175, 10], af: [168, 14], hn: 'claw', hf: 'claw', hair: 4, eye: 2, roar: 1 };
  const down = { lean: 40, crouch: 0.7, head: 26, anT: [56, -6], anB: -1, afT: [40, -6], afB: -1, hn: 'sunk', hf: 'sunk', hair: -4, eye: 2, pulse: 1 };
  A.plungeWind = seq([[6, { lean: -4, head: -2, an: [120, 20], af: [110, 30], hair: 2 }], [6, up], [8, { ...up, lean: -12, hair: 6 }], [8, { ...up, lean: -11, an: [178, 8], hair: 5 }]]);
  A.plunge = seq([[3, { lean: 20, crouch: 0.3, head: 14, an: [100, 20], af: [92, 24], hn: 'claw', hf: 'claw', eye: 2 }], [3, down], [10, { ...down, pulse: 0 }], [10, { ...down, pulse: 1.2 }]], { loop: false });
  A.plungeHold = seq([[8, { ...down, pulse: 0 }], [8, { ...down, pulse: 1.2, hair: -2 }]], { loop: true });
  A.unplunge = seq([[6, { lean: 26, crouch: 0.4, head: 16, anT: [50, 20], anB: -1, afT: [36, 22], afB: -1, hn: 'claw', hf: 'claw' }], [8, { lean: 8, head: 8, an: [40, 40], af: [30, 40] }]]);
  // the bloom: she rears, the bud swells and opens, she bows and spits, it closes
  A.bloomWind = seq([[6, { lean: -6, head: -4, bloom: 0.2, an: [60, 60], af: [50, 70], hn: 'curl', hf: 'curl' }], [6, { lean: -10, head: -8, bloom: 0.5, an: [80, 70], af: [70, 70], hn: 'open', hf: 'open', eye: 2 }], [8, { lean: -12, head: -10, bloom: 0.8, an: [92, 74], af: [80, 72], hn: 'open', hf: 'open', eye: 2, pulse: 1 }], [8, { lean: -12, head: -12, bloom: 0.85, an: [94, 76], af: [82, 72], hn: 'open', hf: 'open', eye: 2 }]]);
  A.bloomSpit = seq([[3, { lean: 16, head: 20, bloom: 1, an: [40, 40], af: [30, 50], hn: 'claw', hf: 'claw', eye: 2, hair: -5 }], [10, { lean: 14, head: 18, bloom: 1, an: [36, 40], af: [26, 50], eye: 2, hair: -6 }], [6, { lean: 8, head: 10, bloom: 0.5, an: [30, 36], af: [20, 36] }], [6, { lean: 5, head: 7, bloom: 0, an: [22, 32], af: [16, 28] }]]);
  // the roar at half her life: head thrown back, arms wide, bloom wide open
  A.roar = seq([[6, { lean: -8, head: -6, an: [100, 30], af: [90, 40], bloom: 0.5, hn: 'open', hf: 'open', eye: 2 }], [6, { lean: -16, head: -24, an: [140, 20], af: [130, 30], bloom: 1, hn: 'open', hf: 'open', eye: 2, roar: 1, hair: 8 }], [10, { lean: -17, head: -26, an: [146, 16], af: [136, 26], bloom: 1, hn: 'open', hf: 'open', eye: 2, roar: 1, hair: 10, sway: 2 }], [10, { lean: -16, head: -24, an: [142, 18], af: [132, 28], bloom: 1, hn: 'open', hf: 'open', eye: 2, roar: 1, hair: 9, sway: -2 }], [8, { lean: 0, head: 4, an: [40, 30], af: [30, 30], bloom: 0.6 }]]);
  A.hurt = seq([[3, { lean: -10, sway: -5, head: -12, an: [60, 50], af: [50, 50], hn: 'open', hf: 'open', eye: 2, hair: 8 }], [6, { lean: -4, sway: -3, head: 0, an: [36, 40], af: [30, 40], hair: 4 }]]);
  // death: a shudder, she sags, the leaves go and she folds forward over her root, withering, and is gone
  const sag = { lean: 50, crouch: 0.8, head: 40, an: [10, 10], af: [4, 8], hn: 'curl', hf: 'curl', eye: 0, hair: -6 };
  A.death = seq([
    [4, { lean: -14, head: -20, an: [120, 30], af: [110, 30], hn: 'open', hf: 'open', eye: 2, roar: 1, bloom: 1, hair: 9 }],
    [4, { lean: -10, sway: 3, head: -14, an: [110, 40], af: [100, 40], hn: 'open', hf: 'open', eye: 2, roar: 1, bloom: 1, hair: -6 }],
    [4, { lean: -14, sway: -3, head: -22, an: [126, 30], af: [114, 30], hn: 'open', hf: 'open', eye: 2, roar: 1, bloom: 0.8, hair: 9 }],
    [10, { lean: 10, crouch: 0.3, head: 20, an: [40, 20], af: [30, 20], eye: 1, bloom: 0.6, wither: 1 }],
    [10, { ...sag, crouch: 0.6, lean: 34, wither: 1, bloom: 0.3 }],
    [14, { ...sag, wither: 2, bloom: 0 }],
    [12, { ...sag, lean: 62, crouch: 1, head: 50, sink: 2, wither: 3 }],
    [8, { ...sag, lean: 62, crouch: 1, head: 50, sink: 2, wither: 3 }, { o: { dissolve: 0.3 } }],
    [8, { ...sag, lean: 62, crouch: 1, head: 50, sink: 3, wither: 3 }, { o: { dissolve: 0.55 } }],
    [8, { ...sag, lean: 62, crouch: 1, head: 50, sink: 3, wither: 3 }, { o: { dissolve: 0.8 } }],
  ]);
  return A;
}

// ------------------------------------------------------------------------------------------------ bake
export function bake() {
  const atlas = new Atlas(1024), A = nettleAnims(), kinds = { [ID]: {} }, seen = new Map(), anchors = {}; let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (kinds[ID][name] = { frames: [], dur: an.frames.map((f) => f.d), loop: an.loop }); anchors[name] = [];
    for (const fr of an.frames) {
      const key = JSON.stringify([fr.p, fr.o || 0]); let hit = seen.get(key);
      if (!hit) { const F = drawNettle(fr.p, fr.o || {}), k = `n_${n++}`; atlas.add(k, F.img, { ox: F.ox, oy: F.oy }); hit = { k, a: F.anchors }; seen.set(key, hit); }
      m.frames.push(hit.k); anchors[name].push(hit.a);
    }
    m.hn = anchors[name].map((a) => a.handN); m.bl = anchors[name].map((a) => a.bloom);   // the near hand and the bloom, per frame
  }
  // the lash: low (along the floor) and high (level at head height), cracking out over five frames
  const vine = {};
  // each drops from her hand (as it is in the strike) to the height it runs at: a hand's breadth off the floor, or a man's head
  for (const [kind, an, run] of [['lo', 'lashLo', 9], ['hi', 'lashHi', 48]]) { const hy = -anchors[an][1].handN[1], drop = Math.max(0, hy - run); vine[kind] = drop;
    [[60, 6, 0], [130, 8, 1.2], [200, 6, 2.4], [236, 4, 3.4], [236, 2, 4.4], [150, 6, 5.6]].forEach(([nn, wv, ph], i) => { const F = drawVine(nn, wv, drop, ph), k = `vine_${kind}_${i}`; atlas.add(k, F.img, { ox: F.ox, oy: F.oy }); }); }
  for (let i = 0; i < 6; i++) { const F = drawSpike(i); atlas.add(`spike_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 8; i++) { const F = drawSeed(i); atlas.add(`seed_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 5; i++) { const F = drawSprout(i); atlas.add(`sprout_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 5; i++) { const F = drawBramble(i); atlas.add(`bramble_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  for (let i = 0; i < 4; i++) { const F = drawLeafBit(i); atlas.add(`leaf_${i}`, F.img, { ox: F.ox, oy: F.oy }); }
  return { atlas, meta: { kinds } };
}

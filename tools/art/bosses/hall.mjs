// The Gatewarden: the boss of the Grand Entrance (src/bosses/hall.js), atlas boss_hall.
// The suit of gate-armour that stood guard at the foot of the great stair, empty for a hundred years and kneeling there
// still, until something walks onto the carpet. Nearly three times Straker's height: blued plate gone black in the hollows,
// a wine-red tabard with the castle's bell on it in gold, a closed helm with a slit full of cold soulfire, a tower shield
// on the far arm, and in the near fist a flail whose head is a spiked bronze bell on a chain. The shield is a still of its
// own (drawn by the game at the far hand, behind him) so that he can lose it at half his life.
// Every frame is posed on a skeleton and rasterised part by part (tools/art/rig.mjs), lit from the one light.
import { Img, C, clamp, lerp, Atlas } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, ZOMBIE as Z, BOSSES_1 as B1 } from '../palette.mjs';
import { tone, lit, unit, P, axes, lump, smear, clipRow, bakeAnims, addStill, angled, contact, INK } from './_kit1.mjs';

const PL = B1.plate, SO = B1.soul, TB = Z.tabard, GD = E.gold, BZ = E.bronze, IR = E.iron, WD = E.wood, ST = E.stone;
const VOID = C('#07050c');
const D = { T: 44, UA: 26, FA: 25, TH: 33, SH: 31, ANK: 5, HAFT: 24, CHAIN: 28 };
const LEG = D.TH + D.SH - 2;

// ---------------------------------------------------------------- skeleton
// pose: hip [x, y], lean / curl / nod (degrees forward), fn / ff feet [x, y, pitch], hN near hand (the flail), hF far hand
// (the shield grip), haft (rig angle of the flail's haft from the near fist), head (the flail's head [x, y], or null:
// it hangs), glow 0..2 (the soulfire in the helm), helm false (knocked off), sway (the tabard)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -7), f2, 3), shF = add(add(neck, u2, -7), f2, -5);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(neck, dir(headA), 4);
  const armN = arm(shN, p.hN || add(shN, [6, 46])), armF = arm(shF, p.hF || add(shF, [14, 40]));
  const haftA = p.haft ?? 10, hEnd = add(armN.hand, dir(haftA), D.HAFT);
  const fh = p.head || add(hEnd, [2, D.CHAIN]);
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, legN: leg(add(hip, f1, 2), p.fn), legF: leg(add(hip, f1, -3), p.ff), haftA, hEnd, fh };
}

// ---------------------------------------------------------------- shading
// blued plate: banded from the light, a hard white glint where it turns to face it, near black in the hollows
const plate = (bias = 0) => (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny) + bias; return v > 0.93 ? PL[6] : v > 0.8 ? PL[5] : tone(PL, v * 0.86); };
const seg = (L, a, b, w0, w1, bias) => ribbon(L, [a, b], [w0, w1], plate(bias));
const vlerp = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- parts
function sabaton(L, ankle, pitch, far) {
  const A = axes(ankle, 90 + pitch), b = far ? -0.22 : 0;
  A.poly(L, [[-6, -4], [-6.5, 4.5], [4, 5.6], [13, 5.6], [17, 4], [14, 1], [7, -1.4], [3, -5.5], [-3, -6]], (s, t) => {
    const v = 0.55 + b - t * 0.05 + (t < -2 ? 0.2 : 0) - (t > 4 ? 0.3 : 0); if (s > 2 && Math.round(s) % 4 === 0 && t < 4) return PL[1]; return v > 0.72 ? PL[5] : tone(PL, v * 0.86);
  });
  A.poly(L, [[-6.6, 4.4], [16.4, 4.4], [16, 6.4], [-6.6, 6.4]], () => PL[0]);
}
function gauntlet(L, el, q, far, grip) {
  const u = unit(el, q), n = [-u[1], u[0]], b = far ? -0.2 : 0, c = add(q, u, 1.5);
  L.ellipse(c[0], c[1], 5.6, 5.6, lump(PL, c[0], c[1], 5.6, 5.6, b));
  for (let i = -2; i <= 2; i++) { P(L, add(add(c, u, 4.2), n, i * 1.6), PL[i < 0 ? 5 : 3]); P(L, add(add(c, u, 3.2), n, i * 1.6), PL[1]); }   // the knuckle plates
  ribbon(L, [add(q, u, -8), add(q, u, -1)], [13, 10], plate(b + 0.04), { flat: true });       // the flared cuff
  if (grip) P(L, add(c, n, -3), PL[1]);
}
function plateArm(L, a, far, o = {}) {
  const b = far ? -0.26 : -0.04;
  seg(L, a.sh, a.el, 14, 12, b);
  seg(L, a.el, a.hand, 12, 10, b - 0.05);
  L.ellipse(a.el[0], a.el[1], 7, 7, lump(PL, a.el[0], a.el[1], 7, 7, b + 0.1));     // the couter
  { const u = unit(a.sh, a.el); P(L, add(a.el, u, 4.5), PL[1]); }
  if (o.hand !== false) gauntlet(L, a.el, a.hand, far, o.grip);
}
// the pauldron: three lames over the shoulder, the top one ridged
function pauldron(L, sh, u2, far) {
  const b = far ? -0.26 : 0, up = [-u2[0], -u2[1]]; void up;
  for (let i = 2; i >= 0; i--) {
    const c = add(sh, u2, -i * 6 + 5), w = 32 - i * 3, h = 14 - i;
    L.ellipse(c[0], c[1], w / 2, h / 2, (x, y) => { const k = lump(PL, c[0], c[1] - 2, w / 2, h / 2, b + 0.08 - i * 0.04)(x, y); return y + 0.5 > c[1] + h / 2 - 1.4 ? PL[1] : k; });
  }
  const r = add(sh, u2, 8); P(L, r, PL[6]); P(L, add(r, [1, 0]), PL[5]);
}
function plateLeg(L, g, far) {
  const b = far ? -0.24 : 0;
  seg(L, g.root, g.knee, 20, 15, b - 0.02);
  seg(L, g.knee, g.ankle, 15, 11, b - 0.06);
  L.ellipse(g.knee[0] + 3, g.knee[1], 8, 7, lump(PL, g.knee[0] + 3, g.knee[1], 8, 7, b + 0.12));   // the poleyn
  { const q = add(g.knee, [5, 0]); P(L, q, PL[6]); P(L, add(q, [0, 1]), PL[4]); }
  sabaton(L, g.ankle, g.pitch, far);
}
// breastplate with a ridge down it and a gorget, then the faulds (lames round the hips)
function torso(L, g, p) {
  const us = [-2, D.T * 0.3, D.T * 0.66, D.T + 1], ws = [32, 30, 36, 26];
  ribbon(L, us.map((u) => g.at(u)), ws, (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny) - 0.02; if (Math.abs(s - 0.32) < 0.07 && u > D.T * 0.4) return PL[6]; return plate(0)(s, u, x, y, nx, ny) === PL[6] && u < D.T * 0.4 ? PL[5] : v > 0.9 ? PL[6] : v > 0.78 ? PL[5] : tone(PL, v * 0.86); });
  ribbon(L, [g.at(D.T - 2, -1), g.at(D.T + 6, -2)], [22, 18], plate(0.02));   // the gorget
  for (let i = 0; i < 3; i++) { const a = g.at(D.T - 1 + i * 2.6, -11.5), b = g.at(D.T - 1 + i * 2.6, 9.5); L.line(a[0], a[1], b[0], b[1], PL[1]); }
}
function faulds(L, g) {
  for (let i = 0; i < 4; i++) { const u = 6 - i * 5.6; ribbon(L, [g.at(u, -18 + i * 0.4), g.at(u, 17 + i * 0.6)], [8, 8], (s, uu, x, y, nx, ny) => (s > 0.55 ? PL[1] : plate(0.05 - i * 0.04)(s, uu, x, y, nx, ny)), { flat: true }); }
}
// the tabard: open at the sides, a panel before and a panel behind, hanging from the belt to below the knee, the gold
// edged, the front one with the castle's bell on it; ragged at the hem. back = the panel behind (drawn behind the legs)
function tabard(L, g, p, back) {
  const sw = p.sway || 0, top = g.at(1, back ? -13 : 11), mid = add(top, [back ? -2 - sw * 0.4 : 3 - sw * 0.6, 24]), low = add(top, [back ? -4 + sw : 6 - sw, 52]);
  ribbon(L, [top, mid, low], [back ? 16 : 17, 17, back ? 18 : 19], (s, u, x, y, nx, ny) => {
    const v = lit(s, nx, ny) * 0.8 + Math.sin(s * 1.3 * Math.PI + u * 0.08 + sw * 0.5) * 0.12 + (back ? -0.22 : 0);
    if (Math.abs(s) > 0.8) return GD[(s > 0) !== back ? 3 : 1];
    return tone(TB, v);
  }, { flat: true });
  if (!back) {   // the device: a bell, gold, under the belt
    const A = axes(add(top, [1.5, 14]), 180);
    A.poly(L, [[6, -1.2], [5, -2.6], [-1, -3.8], [-4, -5.6], [-4, 5.6], [-1, 3.8], [5, 2.6], [6, 1.2]], (s, t) => (s < -2.8 ? GD[2] : tone(GD, 0.62 + t * 0.04)));
    P(L, A.at(-5.2, 0), GD[4]); P(L, A.at(7, 0), GD[2]);
  }
  for (let x = 0; x < L.w; x++) { let y = L.h - 1; while (y > 0 && !L.a(x, y)) y--; if (y < 2 || !L.a(x, y)) continue; const n = [0, 2, 1, 0, 3, 1, 0, 2][(x * 3 + 1) % 8]; for (let j = 0; j < n; j++) L.px(x, y - j, 0); }
  // the belt over it
  if (!back) { const a = g.at(2.5, -16), b2 = g.at(2.5, 16); ribbon(L, [a, b2], [4, 4], (s) => (s > 0.3 ? E.wood[3] : E.wood[2]), { flat: true }); const k = g.at(2.5, 12); L.rect(Math.round(k[0]) - 1, Math.round(k[1]) - 2, 3, 4, GD[3]); }
}
// the helm: a tall closed helm with a ridge crest, the visor slit glowing with soulfire, breaths of it rising from the slit
function helm(L, q, a, p) {
  const A = axes(q, a), g = p.glow ?? 1;
  // a great helm: a tall barrel, flat on top, the face plate drawn to a ridge down the front
  A.poly(L, [[-1, -11], [23, -12], [27, -9.5], [28, 4], [27, 11], [23, 13.5], [12, 14.6], [3, 13], [-1, 10]], (s, t, x, y) => {
    const u = (s - 13) / 15, v = t / 14, k = 0.6 + (-u * 0.16 + v * 0.34) + (t > 12.6 ? -0.34 : 0) - (s < 4 ? 0.2 : 0) - (t < -9 ? 0.18 : 0);
    if (s > 22.5 && s < 25.5) return GD[t > 4 ? 3 : 2];                                   // the gold band round the crown
    if (t > 11 && t < 12.2 && s > 2 && s < 22) return PL[5];                                // the ridge, lit
    return k > 0.92 ? PL[6] : k > 0.78 ? PL[5] : tone(PL, k * 0.86);
  });
  // the bell on the crown
  A.poly(L, [[27.5, -4], [30, -4.6], [34, -3], [36, 0], [34, 3], [30, 4.6], [27.5, 4]], (s, t) => (s < 29 ? E.verdigris[1] : tone(BZ, 0.62 + t * 0.05)));
  P(L, A.at(37, 0), BZ[5]);
  // the sight: a slit across the face, the soulfire in it; breaths below it
  A.poly(L, [[15, 2], [18.5, 2], [18.5, 15], [15, 15]], (s, t) => (g > 0 ? (s > 16 && s < 17.7 && t > 6 ? (g > 1 ? SO[5] : SO[4]) : SO[g > 1 ? 3 : 2]) : VOID));
  for (let i = 0; i < 3; i++) { const r = A.at(7 + (i % 2) * 3, 9 + i * 1.6); L.rect(Math.round(r[0]), Math.round(r[1]), 2, 1, g > 0 ? SO[2] : VOID); }
  if (g > 0) for (const [t0, l] of [[9, 4 + g * 3], [14, 3 + g * 2]]) { const a0 = A.at(19, t0); for (let j = 0; j < l; j++) { const xx = Math.round(a0[0] + Math.sin(j * 0.8 + t0) * 0.9 - j * 0.2), yy = Math.round(a0[1]) - j - 1; L.px(xx, yy, SO[j < 2 ? 4 : j < 5 ? 3 : 2]); L.px(xx + 1, yy, SO[j < 3 ? 3 : 2]); } }
}
// the flail: an ash haft bound in iron, a chain, and the head: a bronze bell with iron spikes, mouth away from the chain
function flail(L, g, p) {
  const A = axes(g.armN.hand, g.haftA);
  ribbon(L, [A.at(-5), A.at(D.HAFT)], [4.2, 4.2], (s) => WD[s > 0.3 ? 5 : s < -0.4 ? 2 : 4], { flat: true });
  for (const s of [-3, 8, D.HAFT - 3]) ribbon(L, [A.at(s), A.at(s + 2.2)], [5.4, 5.4], (t) => IR[t > 0 ? 4 : 2], { flat: true });
  // the chain, sagging from the haft's end to the head
  const a = g.hEnd, b = g.fh, d = len(sub(b, a)), sag = Math.max(0, D.CHAIN - d) * 0.6 + 2, c = add(vlerp(a, b, 0.5), [0, sag]);
  const n = Math.max(4, Math.round(Math.max(d, D.CHAIN) / 2.6));
  for (let i = 0; i <= n; i++) { const t = i / n, q = [lerp(lerp(a[0], c[0], t), lerp(c[0], b[0], t), t), lerp(lerp(a[1], c[1], t), lerp(c[1], b[1], t), t)]; const x = Math.round(q[0]), y = Math.round(q[1]);
    if (i % 2) { L.px(x, y, IR[4]); L.px(x + 1, y, IR[3]); L.px(x, y + 1, IR[2]); } else { L.px(x, y, IR[3]); L.px(x, y + 1, IR[1]); L.px(x + 1, y + 1, IR[2]); } }
  bellHead(L, b, unit(c, b));
}
function bellHead(L, q, u) {
  const a = (Math.atan2(u[0], u[1]) * 180) / Math.PI, H = axes(add(q, u, -9), a, 1.3);
  for (const [s, t] of [[4, -9], [4, 9], [11, -10.5], [11, 10.5]]) { const r = H.at(s, t), o = H.at(s, t * 0.7); L.line(o[0], o[1], r[0], r[1], IR[4]); P(L, r, IR[5]); }   // spikes
  P(L, H.at(16.5, 0), IR[4]); P(L, H.at(17.5, 0), IR[5]);
  H.poly(L, [[-1.5, -2.2], [1, -4], [8, -6.6], [12.5, -8.6], [14.4, -8.2], [14.6, 8.2], [12.5, 8.6], [8, 6.6], [1, 4], [-1.5, 2.2]], (s, t, x, y) => {
    if (s > 13) return E.verdigris[t < 0 ? 2 : 1];
    const v = 0.55 - t * 0.04 - (s - 7) * 0.012 + (((x + y) & 3) === 0 && s > 6 && s < 12 ? 0 : 0); return tone(BZ, v + 0.12);
  });
  P(L, H.at(-2.5, 0), IR[4]);
}

// ---------------------------------------------------------------- the whole figure
export function drawWarden(p) {
  const F = new Frame(330, 260, 160, 226), g = solve(p), T = (q) => F.P(q), sep = PL[0];
  const TG = { ...g, at: (u, v) => T(g.at(u, v)) };
  const A2 = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) });
  const flailG = { armN: { hand: T(g.armN.hand) }, haftA: g.haftA, hEnd: T(g.hEnd), fh: T(g.fh) };
  if (p.smearB) F.part((L) => smear(L, p.smearB.map(T), p.smearW || [1, 5, 8, 11]));
  if (p.flailBack) F.part((L) => flail(L, flailG, p), { sep: INK });
  F.part((L) => { pauldron(L, T(g.armF.sh), g.u2, true); plateArm(L, A2(g.armF), true, { grip: true }); }, { sep });
  F.part((L) => tabard(L, TG, p, true), { sep: TB[0] });
  F.part((L) => plateLeg(L, { root: T(g.legF.root), knee: T(g.legF.knee), ankle: T(g.legF.ankle), pitch: g.legF.pitch }, true), { sep });
  F.part((L) => plateLeg(L, { root: T(g.legN.root), knee: T(g.legN.knee), ankle: T(g.legN.ankle), pitch: g.legN.pitch }, false), { sep, sepAll: true });
  F.part((L) => faulds(L, TG), { sep });
  F.part((L) => torso(L, TG, p), { sep, sepAll: true });
  F.part((L) => tabard(L, TG, p, false), { sep: TB[0] });
  if (p.helm !== false) F.part((L) => helm(L, T(g.hq), g.headA, p), { sep: INK, sepAll: true });
  else F.part((L) => { const c = T(add(g.neck, g.u2, 2)); L.ellipse(c[0], c[1], 6, 3, () => VOID); }, {});
  F.part((L) => { pauldron(L, T(g.armN.sh), g.u2, false); plateArm(L, A2(g.armN), false); }, { sep, sepAll: true });
  if (!p.flailBack && p.flail !== false) F.part((L) => flail(L, flailG, p), { sep: INK });
  if (p.smear) F.part((L) => smear(L, p.smear.map(T), p.smearW || [1, 3, 5, 7]));
  if (p.clip !== false) clipRow(F.img, F.oy + 1);
  F.finish();
  const eye = axes(g.hq, g.headA).at(17, 11);
  return { img: F.img, ox: F.ox, oy: F.oy, pts: { fh: g.fh, hand: g.armN.hand, sh: g.armF.hand, eye, helm: g.hq, hip: g.hip } };
}

// ---------------------------------------------------------------- the shield (a still: the game draws it at his far hand)
function shieldImg(o = {}) {
  const img = new Img(40, 96), gx = 20, gy = 50;   // the grip: the anchor
  const pts = [[8, 4], [30, 2], [34, 10], [34, 70], [28, 84], [20, 93], [12, 84], [6, 70], [6, 10]];
  img.poly(pts, (x, y) => {
    const u = (x + 0.5 - 20) / 14, rim = x < 9 || x > 31 || y < 6 || (y > 70 && (Math.abs(x + 0.5 - 20) > 13 - (y - 70) * 0.55));
    if (rim) return tone(IR, 0.62 - u * 0.25 - y * 0.002);
    return tone(TB, 0.62 - u * 0.3 + (y < 14 ? 0.1 : 0));
  });
  // the bell device and the boss
  const B = axes([20, 26], 0);
  B.poly(img, [[0, -1.4], [2, -3], [10, -6], [16, -8.4], [18.6, -8.6], [18.6, 8.6], [16, 8.4], [10, 6], [2, 3], [0, 1.4]], (s, t) => (s > 17 ? GD[1] : tone(GD, 0.6 - t * 0.04)));
  img.rect(19, 24, 2, 2, GD[4]);
  img.rect(18, 50, 5, 5, IR[3]); img.rect(18, 50, 2, 2, IR[5]); img.rect(21, 53, 2, 2, IR[1]);
  for (const y of [12, 40, 66]) { img.rect(9, y, 2, 2, IR[5]); img.rect(29, y, 2, 2, IR[4]); }
  if (o.broken) { for (let y = 0; y < 96; y++) for (let x = 0; x < 40; x++) { const k = x - 20 - (y - 40) * 0.35 + Math.sin(y * 0.6) * 2; if (k > 0 && y > 30) img.px(x, y, 0); } }
  img.outline(INK);
  return { img, ox: gx, oy: gy };
}
// the shield lying flat on the carpet where he threw it, split
function shieldDown() {
  const img = new Img(100, 16), base = 15;
  img.poly([[4, 12], [10, 6], [70, 5], [86, 8], [96, 12], [92, 15], [6, 15]], (x, y) => (y < 8 ? tone(IR, 0.6) : x > 50 && x < 56 ? 0 : tone(TB, 0.55 - (y - 8) * 0.05)));
  img.rect(30, 8, 12, 3, GD[3]); img.rect(30, 8, 3, 3, GD[4]);
  img.outline(INK, { only: (x, y) => y < base });
  return img;
}
// the toll of the bell on the floor, running along it: a low ripple of shaken air and grit
function wave(k) {
  const img = new Img(40, 22), base = 21;
  for (let x = 0; x < 40; x++) { const u = (x - 20) / 18, h = Math.max(0, (1 - u * u)) * (13 + k * 2) * (0.85 + 0.15 * Math.sin(x * 0.8 + k)); for (let j = 0; j < h; j++) { const y = base - j; const top = j > h - 3; img.px(x, y, top ? SO[4] : j > h - 6 ? SO[3] : (x + y + k) % 3 === 0 ? 0 : SO[2]); } }
  img.outline(INK, { only: (x, y) => y < base });
  return img;
}
function stone(L, a, c) {
  const A = axes(c, a);
  A.poly(L, [[-7, -5], [-2, -7.5], [6, -6], [8, 0], [6, 6], [-1, 7.5], [-7, 4]], (s, t, x, y) => { const v = 0.6 - (x + 0.5 - c[0]) * 0.05 - (y + 0.5 - c[1]) * 0.06; return tone(E.hall, v + 0.15); });
  A.line(L, -4, -2, 3, 1, E.hall[2]);
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -62], lean: 6, curl: 4, nod: 2, fn: [10, 0, 0], ff: [-10, 0, 0], sway: 0, glow: 1 };
const pose = (o) => ({ ...BASE, hN: [18, -62], haft: 34, hF: [30, -70], ...o });
export function anims() {
  const A = {};
  // ---- dormant: on one knee at the stair's foot, head bowed, the flail laid by; the soulfire out
  const kneel = (o) => ({ ...BASE, hip: [-2, -36], lean: 16, curl: 10, nod: 24, fn: [16, 0, 0], ff: [-26, 0, 70], hN: [20, -14], haft: 92, head: [70, -7], hF: [30, -40], glow: 0, ...o });
  A.dormant = { loop: true, frames: [f(60, kneel({}))] };
  A.wake = { loop: false, frames: [
    f(20, kneel({ glow: 1 })), f(16, kneel({ glow: 2, nod: 6, lean: 10 })),
    f(14, { ...BASE, hip: [0, -50], lean: 20, curl: 8, nod: 2, fn: [14, 0, 0], ff: [-18, 0, 30], hN: [22, -24], haft: 70, head: [60, -7], hF: [30, -52], glow: 2 }),
    f(14, pose({ hip: [0, -62], lean: 2, curl: -4, nod: -10, glow: 2, hN: [20, -48], haft: 40 })),
    f(16, pose({ glow: 2, nod: -4 })),
  ] };
  // ---- idle: breathing without breath, the chain swaying
  A.idle = { loop: true, frames: [f(16, pose({})), f(14, pose({ hip: [0, -61.4], head: null, sway: 1 })), f(16, pose({ hip: [0, -61], nod: 4, sway: 2, glow: 2 })), f(14, pose({ hip: [0, -61.6], sway: 1 }))] };
  // ---- walk: heavy, deliberate, 6 px a frame, the shield carried before him
  const FT = [[18, 0, -8, -16, 0, 14], [9, 0, 0, -8, -7, 10], [0, 0, 0, 4, -10, -4], [-9, 0, 6, 14, -4, -10], [-18, 0, 14, 18, 0, -8], [-8, -7, 10, 9, 0, 0], [4, -10, -4, 0, 0, 0], [14, -4, -10, -9, 0, 6]];
  const BOB = [-60, -62.5, -63.5, -62, -60, -62.5, -63.5, -62];
  A.walk = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: FT.map((q, i) => f(10, pose({ hip: [1, BOB[i]], lean: 8, fn: [q[0], q[1], q[2]], ff: [q[3], q[4], q[5]], sway: [2, 1, -1, -2, -2, -1, 1, 2][i], hN: [16 + [4, 2, -1, -4, -5, -3, 0, 3][i], -50], hF: [28, -66 + (BOB[i] + 62)] }))) };
  // ---- the whirl and the slam: the flail swung round over his helm (the tell), then brought over and down ahead of him
  const whirl = (hd, back) => pose({ hip: [-2, -62], lean: -2, curl: -6, nod: -8, hN: [6, -136], haft: 170, head: hd, flailBack: back, glow: 2, ff: [-14, 0, 0], fn: [14, 0, 0] });
  A.whirlUp = { loop: false, frames: [f(8, pose({ hN: [12, -96], haft: 160, head: [-10, -88], glow: 2 })), f(8, whirl([-44, -150], true))] };
  A.whirl = { loop: true, frames: [f(4, whirl([-40, -158], true)), f(4, whirl([4, -176], true)), f(4, whirl([46, -160], false)), f(4, whirl([10, -146], false))] };
  const over = pose({ hip: [-4, -62], lean: -8, curl: -8, nod: -10, hN: [-4, -138], haft: 190, head: [-40, -150], flailBack: true, glow: 2, fn: [16, 0, 0], ff: [-14, 0, 0] });
  const down = pose({ hip: [8, -56], lean: 24, curl: 12, nod: 4, hN: [44, -96], haft: 120, head: [104, -60], glow: 2, fn: [30, 0, -6], ff: [-16, 0, 16], smear: [[-30, -176], [40, -190], [96, -120], [110, -62]] });
  const hit = pose({ hip: [12, -50], lean: 36, curl: 14, nod: 10, hN: [52, -62], haft: 100, head: [116, -9], glow: 2, fn: [34, 0, -8], ff: [-16, 0, 22], sway: -2, smear: [[110, -110], [120, -50], [118, -12]] });
  const lie = pose({ hip: [12, -49], lean: 36, curl: 14, nod: 14, hN: [50, -58], haft: 96, head: [118, -9], glow: 1, fn: [34, 0, -8], ff: [-16, 0, 22], sway: -1 });
  A.slam = { loop: false, extra: { active: [1, 2] }, frames: [f(6, over), f(3, down), f(4, hit), f(6, lie)] };
  A.slamStuck = { loop: true, frames: [f(8, lie), f(8, { ...lie, hip: [12, -48.4], nod: 16 })] };
  A.slamBack = { loop: false, frames: [f(8, pose({ hip: [8, -54], lean: 24, curl: 10, hN: [40, -66], haft: 120, head: [90, -9], fn: [26, 0, -6], ff: [-14, 0, 14] })), f(8, pose({ hip: [4, -58], lean: 14, hN: [26, -62], haft: 100, head: [56, -30] })), f(8, pose({}))] };
  A.rip = { loop: false, frames: [f(6, pose({ hip: [6, -56], lean: 16, hN: [30, -100], haft: 170, head: [40, -120], glow: 2, smear: [[118, -12], [96, -80], [46, -120]] })), f(6, over)] };
  // ---- the low sweep: down on one knee's worth, the head drawn back along the floor behind, then round low in front
  const low = pose({ hip: [-6, -46], lean: 26, curl: 8, nod: -4, hN: [-14, -40], haft: 260, head: [-70, -9], flailBack: true, glow: 2, fn: [18, 0, 0], ff: [-24, 0, 18], sway: 3 });
  A.sweepUp = { loop: false, frames: [f(8, pose({ hip: [-2, -56], lean: 16, hN: [0, -50], haft: 240, head: [-40, -20], flailBack: true })), f(12, low)] };
  A.sweepHold = { loop: true, frames: [f(5, low), f(5, { ...low, hip: [-6.6, -46], head: [-72, -9] })] };
  const sw1 = pose({ hip: [6, -48], lean: 24, curl: 6, nod: 0, hN: [34, -40], haft: 84, head: [96, -12], glow: 2, fn: [26, 0, -8], ff: [-18, 0, 16], sway: -3, smear: [[-80, -8], [-20, -2], [40, -2], [100, -12]] });
  const sw2 = pose({ hip: [8, -52], lean: 16, curl: 2, nod: -4, hN: [40, -62], haft: 60, head: [100, -64], glow: 2, fn: [26, 0, -8], ff: [-16, 0, 14], sway: -3, smear: [[100, -12], [112, -40], [100, -66]] });
  A.sweep = { loop: false, extra: { active: [0] }, frames: [f(4, sw1), f(6, sw2), f(10, pose({ hip: [4, -58], lean: 10, hN: [30, -70], haft: 40, head: [56, -96] })), f(10, pose({}))] };
  // ---- the shield bash: he sets himself low behind the shield (the far hand forward), then runs at Straker behind it
  const brace = pose({ hip: [-4, -50], lean: 22, curl: 8, nod: 6, hF: [36, -58], hN: [4, -44], haft: 20, glow: 2, fn: [18, 0, 0], ff: [-26, 0, 20] });
  A.brace = { loop: true, frames: [f(6, brace), f(6, { ...brace, hip: [-4.6, -50] })] };
  const run = (i) => pose({ hip: [6, -56 + (i ? -2 : 0)], lean: 26, curl: 8, nod: 6, hF: [46, -62], hN: [0, -46], haft: 300, head: [-36, -26], glow: 2, fn: i ? [22, -6, -10] : [6, 0, 0], ff: i ? [-20, 0, 20] : [-10, -10, 10], sway: -3 });
  A.charge = { loop: true, frames: [f(5, run(0)), f(5, run(1))] };
  A.chargeEnd = { loop: false, frames: [f(8, pose({ hip: [8, -52], lean: 30, curl: 10, hF: [44, -56], fn: [28, 0, -6], ff: [-18, 0, 18] })), f(14, pose({ hip: [4, -56], lean: 18, hF: [36, -60], fn: [20, 0, 0], ff: [-14, 0, 10] })), f(10, pose({}))] };
  // ---- half his life: the soulfire roars up, he tears the shield from his arm and flings it behind him
  A.roar = { loop: false, frames: [
    f(10, pose({ hip: [-2, -60], lean: 18, curl: 14, nod: 18, glow: 2, hF: [26, -48] })),
    f(12, pose({ hip: [-3, -63], lean: -8, curl: -10, nod: -22, glow: 2, hF: [10, -120] })),
    f(8, pose({ hip: [-3, -63], lean: -10, curl: -12, nod: -24, glow: 2, hF: [-30, -112] })),
    f(8, pose({ hip: [-2, -62], lean: -4, curl: -4, nod: -10, glow: 2, hF: [-40, -60] })),
    f(16, pose({ hip: [0, -62], lean: 10, curl: 6, nod: 4, glow: 2, hF: [-6, -40] })),
  ] };
  // ---- the toll: both hands up and the bell-head driven straight down on the floor before him (half his life)
  const raise = pose({ hip: [-2, -64], lean: -6, curl: -6, nod: -12, hN: [10, -140], hF: [4, -136], haft: 176, head: [6, -196], glow: 2, fn: [16, 0, 0], ff: [-14, 0, 0] });
  const pound = pose({ hip: [6, -50], lean: 30, curl: 16, nod: 12, hN: [36, -72], hF: [30, -70], haft: 112, head: [58, -9], glow: 2, fn: [24, 0, -4], ff: [-18, 0, 18], smear: [[10, -200], [52, -110], [58, -14]] });
  A.poundUp = { loop: false, frames: [f(10, pose({ hN: [14, -100], hF: [10, -98], haft: 170, head: [10, -150], glow: 2 })), f(12, raise)] };
  A.poundHold = { loop: true, frames: [f(4, raise), f(4, { ...raise, head: [5, -197], hip: [-2, -64.6] })] };
  A.pound = { loop: false, extra: { active: [1] }, frames: [f(3, pound), f(10, { ...pound, smear: undefined }), f(12, pose({ hip: [2, -58], lean: 14, hN: [26, -64], haft: 100, head: [52, -14], fn: [18, 0, 0], ff: [-14, 0, 10] })), f(8, pose({}))] };
  // ---- the end: the soulfire gutters, he goes to his knees, the helm falls, and the empty plate comes down in a heap
  const kn = kneel({ glow: 1, nod: 30, lean: 24, hN: [26, -10], head: [70, -9] });
  A.death = { loop: false, frames: [
    f(10, pose({ hip: [-6, -61], lean: -10, curl: -10, nod: -24, glow: 2, hF: [6, -40] })),
    f(12, pose({ hip: [-8, -58], lean: 4, curl: 6, nod: 16, glow: 1, hF: [10, -30], head: null, hN: [20, -30], haft: 40 })),
    f(18, kn), f(14, { ...kn, glow: 0 }),
    f(10, { ...kn, glow: 0, helm: false, hip: [-2, -32], lean: 34, curl: 16 }),
    f(8, { ...kn, glow: 0, helm: false, hip: [2, -22], lean: 60, curl: 20, fn: [16, 0, 0], ff: [-26, 0, 80], hN: [44, -4], hF: [36, -6] }),
    f(40, { ...kn, glow: 0, helm: false, hip: [6, -14], lean: 80, curl: 10, nod: 0, fn: [16, 0, 0], ff: [-26, 0, 80], hN: [56, -4], hF: [48, -5] }),
  ] };
  return A;
}

export function bake() {
  const B = bakeAnims('hall', anims(), (p) => drawWarden(p), new Atlas(1024));
  { const s = shieldImg(); addStill(B, 'shield', s.img, s.ox, s.oy); }
  { const s = shieldImg({ broken: true }); addStill(B, 'shield_split', s.img, s.ox, s.oy); }
  addStill(B, 'shield_down', shieldDown(), 50, 15);
  // the helm, rolled off the heap
  { const F = new Frame(48, 40, 24, 36); F.part((L) => helm(L, F.P([-14, -6]), 120, { glow: 0 })); F.finish(); addStill(B, 'helm', F.img, F.ox, F.oy); }
  for (let k = 0; k < 3; k++) addStill(B, 'wave_' + k, wave(k), 20, 21, 'wave');
  angled(B, 'stone', 8, 22, (L, a, c) => stone(L, a, c));
  return { atlas: B.atlas, meta: B.meta, preview: B.preview };
}

if (process.argv[1] && process.argv[1].endsWith('hall.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || p.anim.startsWith(only));
  contact(fr, { cols: 8, cell: [220, 240], origin: [96, 214], title: 'THE GATEWARDEN' }).save(out + 'boss_hall' + (only ? '_' + only : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}

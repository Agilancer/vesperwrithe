// THE LAST ARCHIVIST, the boss of the Long Library (src/bosses/stacks.js), atlas boss_stacks. Baked by stacks.mjs
// (which also carries the kit the second set of bosses share); skipped on its own by tools/bake_packs.mjs.
//
// The castle's last keeper of records, two men tall and with no feet under him: he hangs in the air between the shelf
// walls. A deep cowl of ink-blue with its liripipe trailing down his back, a gaunt ashen face sunk in it, a hooked
// nose, round brass spectacles that burn like lamps, a long pale beard. A short cape over the shoulders, edged in
// gilt; a robe of old vellum, its hem soaked in ink; a stole of ink-blue down the front with the castle's bell on it;
// under the robe no legs but tiers of written leaves, lapped like feathers, that lift and riffle in turn. On his
// back a carrying frame of ledgers strapped one on another, a roll of charters across the top, and an iron crook
// that reaches forward over his head with a reading lamp hung from it. In the near hand the quill, a swan's pinion
// as long as a man with a brass-shod nib (he thrusts it like the lance it has become); on the far arm the great
// Ledger, oxblood boards with brass corners and clasps, chained to his belt.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (_forge.mjs): forms
// modelled from their silhouettes and lit from the one light, never a rotated or scaled bitmap. He has no footfalls:
// his weight is in what hangs from him. Robe, leaves, sleeves, beard, liripipe, lamp and the Ledger's chain all take
// `sw` (how far the cloth is left behind) and `up` (how far it is lifted), the slow ones a frame late.
import { Img, C, clamp, lerp, Atlas, hash } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp, LIGHT } from '../rig.mjs';
import { BOSSES_2 as B2, ENV as E, HERO, PHOBOS as PH, INK } from '../palette.mjs';
import { bakeAnims, addStill, angled, contact, clipRow } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, engrave, drape, chain, smear, rim, despeckle, audit, flattest, angOf, tone, step, ON, hole, crumble } from './_forge.mjs';

const VL = B2.vellum, IK = B2.ink, AS = B2.ashen, LN = B2.lens, GD = E.gold, CB = E.carpet, WD = E.wood, LE = PH.leather, IR = E.iron, GL = E.glass, GR = E.grass, SM = PH.smear;
const D = { T: 44, UA: 25, FA: 24, NIB: 31, VANE: 58 };
const FAR = -0.2;
const vl = (bevel, base, o = {}) => ({ bevel, base, contrast: 0.46, ...o });
const R2 = (q) => [Math.round(q[0]), Math.round(q[1])];

// ---------------------------------------------------------------- skeleton
// pose: hip (the waist), lean, curl, nod; hN / hF the hands; qa the quill's angle (grip -> nib), q where the quill is
// ('hand' | 'book' | 'none'); book { k: 'open' | 'r0'..'r2' | 'shut' | 'none', a, front }; sw / up the cloth
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - p.curl);
  const mid = add(hip, u1, D.T / 2), neck = add(mid, u2, D.T / 2), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const shN = at(D.T - 7, 5), shF = at(D.T - 7, -2);
  const headA = 180 - p.lean - p.curl - p.nod, hq = at(D.T + 1, 7);
  const arm = (sh, t, bend) => { const r = ikp(sh, t, D.UA, D.FA, bend); return { sh, el: r.mid, hand: r.end }; };
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN: arm(shN, p.hN, p.bN ?? 1), armF: arm(shF, p.hF, p.bF ?? 1) };
}

// ---------------------------------------------------------------- cloth cut by the scan line
// a hanging cloth between a back edge and a front edge (polylines running down, frame pixels), shaded in S folds as
// forge's drape() is, but the folds follow the edges' curve: `folds` of them, deeper toward the hem; hem(u) px added
// to the foot at u (0 back .. 1 front); rag: torn by that many px in clusters; trim / trimW: a band along the hem
function hang(L, back, front, R, o = {}) {
  const xAt = (E2, y) => { if (y <= E2[0][1]) return E2[0][0]; for (let i = 0; i + 1 < E2.length; i++) { const a = E2[i], b = E2[i + 1]; if (y <= b[1]) return lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1] || 1)); } return E2[E2.length - 1][0]; };
  const y0b = back[0][1], y0f = front[0][1], y1b = back[back.length - 1][1], y1f = front[front.length - 1][1], m = new Img(L.w, L.h);
  const F = o.folds ?? 3, dp = o.depth ?? 0.34, ph = o.phase ?? 0, rag = o.rag || 0, yTop = Math.floor(Math.min(y0b, y0f)), yBot = Math.ceil(Math.max(y1b, y1f)) + 4;
  for (let y = yTop; y <= yBot; y++) {
    const xb = xAt(back, y + 0.5), xf = xAt(front, y + 0.5), xl = Math.min(xb, xf), xr = Math.max(xb, xf);
    for (let x = Math.round(xl); x < Math.round(xr); x++) {
      const u = xf > xb ? (x + 0.5 - xb) / (xf - xb || 1) : (xb - x - 0.5) / (xb - xf || 1), top = lerp(y0b, y0f, u), bot = lerp(y1b, y1f, u) + (o.hem ? o.hem(u) : 0);
      const cut = rag ? Math.round(rag * (0.25 + hash(Math.floor(u * F * 3.2 + 7), o.seed ?? 0, 11))) : 0;
      if (y + 0.5 < top || y + 0.5 > bot - cut) continue;
      const v = clamp((y + 0.5 - top) / (bot - top || 1)), uu = u + 0.035 * Math.sin(u * 11 + (o.seed ?? 0)), q = (uu * F + ph + v * (o.lean ?? 0.2) + (o.wave ?? 0.11) * Math.sin(v * 5.2 + u * 5 + (o.seed ?? 0))) * Math.PI * 2, w = Math.sin(q), amp = dp * (0.4 + 0.6 * v), lit = LIGHT[0] * Math.cos(q);
      let val = (o.base ?? 0.5) + w * amp * 0.55 + lit * amp * 0.45 + (u - 0.5) * (o.turn ?? 0.2) - v * (o.fall ?? 0.05);
      let c = tone(R, val);
      if (o.lining && w < -0.84 && v > 0.35) c = tone(o.lining, 0.3 + v * 0.3);
      if (o.trim && y + 0.5 > bot - cut - (o.trimW ?? 3)) c = tone(o.trim, 0.45 + w * 0.3 + (u - 0.5) * 0.3);
      else if (o.band && y + 0.5 > bot - cut - (o.trimW ?? 3) - (o.bandW ?? 2)) c = tone(o.band, 0.55 + w * 0.3);
      L.px(x, y, c); m.px(x, y, ON);
    }
  }
  return m;
}

// ---------------------------------------------------------------- hands
// a long gaunt hand from the wrist q along rig angle a. kind: 'open' (splayed), 'point' (one finger raised), 'claw'
function hand(L, q, a, kind, far) {
  const J = joint(q, a, 6), b = far ? FAR : 0;
  const fing = (s, t, da, n, w = 1.5) => { const K = J.sub(s, t, da, 6); sculpt(L, K.pts(lathe([[-1, w], [n * 0.55, w * 0.9], [n, w * 0.55]])), AS, { bevel: 1, base: 0.62 + b, contrast: 0.5 }); const k = K.at(n * 0.5, 0); L.px(Math.round(k[0]), Math.round(k[1]), AS[far ? 1 : 2]); };
  if (kind === 'open') { fing(6, -2.6, -22, 10); fing(7, -0.8, -8, 12); fing(7, 1, 6, 11); fing(6, 2.8, 20, 9); fing(1, 3, 62, 7, 1.6); }
  else if (kind === 'claw') { fing(6, -2.6, -6, 8); fing(7, -0.8, 14, 9); fing(7, 1, 30, 9); fing(6, 2.8, 46, 8); fing(1, 3, 80, 6, 1.6); }
  else if (kind === 'point') { fing(6, -1.6, 0, 13, 1.5); }
  const m = sculpt(L, J.pts([[-3, -2.6], [4, -3.8], [8, -3.2], [9, 0], [8, 3.4], [4, 3.8], [-3, 2.4]]), AS, { bevel: 1.6, base: 0.64 + b, contrast: 0.5 });
  if (kind === 'point') { for (const t of [0.4, 2]) engrave(L, [J.at(5, t), J.at(8.6, t)], AS, m, { dark: 1, lip: false }); sculpt(L, J.pts([[2, 1], [7, 4.6], [8, 3], [5, 0.4]]), AS, { bevel: 1, base: 0.56 + b }); }
  else for (const t of [-1.6, 0.2, 2]) engrave(L, [J.at(1, t * 0.6), J.at(6, t)], AS, m, { dark: 1, lip: false });   // the bones of the back of the hand
}
// a hand shut on something that lies along frame W at s (the quill's shaft, a board's edge)
function gripOn(L, W, s, far) {
  const b = far ? FAR : 0, m = sculpt(L, W.pts([[s - 4.4, -3.6], [s + 3.6, -4.2], [s + 5, -1], [s + 4.4, 3], [s + 1, 4.2], [s - 4, 3.4]]), AS, { bevel: 1.5, base: 0.64 + b, contrast: 0.5 });
  for (const d of [-1.8, 0.6, 3]) engrave(L, [W.at(s + d, -4), W.at(s + d - 0.6, 1.4)], AS, m, { dark: 1, lip: false });   // fingers over it
  sculpt(L, W.pts([[s - 3, 1.6], [s + 4, 1], [s + 6.4, 2.4], [s + 4, 3.6], [s - 2, 3.4]]), AS, { bevel: 1, base: 0.58 + b });     // the thumb laid along it
}

// ---------------------------------------------------------------- the arms in their bell sleeves
function arm(L, a, far, p, late, o = {}) {
  const b = far ? FAR : 0, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  // the wrist and the bandaged forearm that shows past the cuff
  const wr = sculpt(L, Jf.pts(lathe([[FA - 9, 2.6], [FA + 1, 2.2]])), AS, { bevel: 1.2, base: 0.5 + b });
  for (const s of [FA - 7, FA - 4]) engrave(L, [Jf.at(s, -2.4), Jf.at(s + 1.5, 2.4)], AS, wr, { dark: 1, lip: false });
  // the bell of the sleeve hanging under the forearm: its ink lining shows in the mouth, at the wrist's end
  const dn = Jf.n[1] >= 0 ? 1 : -1, hangY = 24 - Math.abs(Jf.u[1]) * 16, sx = -(p.sw * 0.5 + late.sw * 0.7), sy = -(p.up * 0.4 + late.up * 0.5), nb = far ? 0 : 0.04;
  const t0 = Jf.at(FA * 0.25, dn * 3), t1 = Jf.at(FA - 4, dn * 6), fw = Jf.u[0] >= 0 ? 1 : -1;
  if (hangY > 6) {
    const e0 = [t0[0] + sx * 0.4 - fw * 1, t0[1] + hangY * 0.5 + sy * 0.4], e1 = [t1[0] + sx - fw * 3, t1[1] + hangY + sy], SR = far ? [VL[0], VL[1], VL[2], VL[3]] : [VL[0], VL[1], VL[2], VL[3], VL[4], VL[5]];
    L.poly([t1, [t1[0] + fw * 2.4, t1[1] + 2], [e1[0] + fw * 3, e1[1] - 1], e1], IK[far ? 0 : 1]);                           // the lining, in the mouth of the bell
    const bk = [t0, [(t0[0] + e0[0]) / 2 - fw * 1.5, (t0[1] + e0[1]) / 2], e0], ft = [t1, [(t1[0] + e1[0]) / 2 + fw * 1, (t1[1] + e1[1]) / 2], e1];
    hang(L, fw > 0 ? bk : ft, fw > 0 ? ft : bk, SR, { folds: 2, depth: 0.5, base: 0.4, phase: 0.3, lean: 0.3, turn: 0.2 * fw, trim: [IK[1], IK[2], IK[3]], trimW: 2.6, band: far ? GD.slice(0, 2) : GD.slice(1, 4), bandW: 1.1 });
  }
  // the folds of a sleeve: bands across it that lean down its length
  const folds = (J, n) => (x, y, v) => { const [s2, t] = J.st(x, y), q = (((s2 * 0.9 + t * dn * 0.7) % 9) + 9) % 9; return v + (q < 2.2 ? -0.13 : q > 6.4 ? 0.07 : 0) - (t * dn > 2.4 ? 0.08 : 0) + (s2 > n - 3 ? 0.05 : 0); };
  // the upper sleeve, gathered at the shoulder; the elbow; the forearm sleeve widening to its cuff, a band of ink and
  // a gilt thread at the mouth
  sculpt(L, Ju.pts(lathe([[-3, 5.6], [UA * 0.45, 5.8], [UA + 1, 4.6]])), VL, vl(3, 0.44 + b + nb, { contrast: 0.56, fn: folds(Ju, UA) }));
  sculpt(L, (M) => M.ellipse(a.el[0], a.el[1], 5, 5, ON), VL, vl(2.4, 0.42 + b + nb, { dome: 0.2, contrast: 0.56 }));
  const mf = sculpt(L, Jf.pts(lathe([[-2, 4.6], [FA * 0.5, 5.8], [FA - 4, 8.4]])), VL, vl(2.8, 0.46 + b + nb, { contrast: 0.56, fn: folds(Jf, FA) }));
  inlay(L, mf, (t) => { t.poly(Jf.pts([[FA - 7, -10], [FA - 4, -10], [FA - 4, 10], [FA - 7, 10]]), far ? IK[1] : IK[2]); t.poly(Jf.pts([[FA - 8.2, -10], [FA - 7, -10], [FA - 7, 10], [FA - 8.2, 10]]), far ? GD[1] : GD[3]); });
  if (o.grip) gripOn(L, o.grip, o.gs ?? 0, far); else if (o.hand !== 'none') hand(L, a.hand, o.ha ?? angOf(a.el, a.hand), o.hand || 'open', far);
}

// ---------------------------------------------------------------- the quill
// a swan's pinion as long as a man: a brass ferrule and a slit steel nib, the bare calamus through the fist, the vane
// broad on its upper side and narrow under, split in notches, its lower barbs black with old ink
function quill(L, hnd, a, p) {
  const J = joint(hnd, a, 2), V = D.VANE, N = D.NIB, up = J.n[1] > 0 ? -1 : 1;   // the broad side of the vane is the upper one
  const prof = (s) => { const t = clamp((-6 - s) / (V - 6)); return Math.sin(Math.min(1, t * 1.25 + 0.06) * Math.PI * 0.9) ** 0.7; };
  const poly = []; const NN = 16;
  for (let i = 0; i <= NN; i++) { const s = lerp(-6, -V, i / NN); poly.push([s, up * (1 + 8.4 * prof(s))]); }
  poly.push([-V - 5, up * 1.5]);
  for (let i = NN; i >= 0; i--) { const s = lerp(-6, -V, i / NN); poly.push([s, -up * (0.8 + 4 * prof(s))]); }
  const notch = [[-17, 1], [-30, 1], [-43, 1], [-24, -1], [-39, -1]];
  const m = sculpt(L, J.pts(poly), VL, { bevel: 2, base: 0.8, contrast: 0.34, fn: (x, y, v) => { const [s, t] = J.st(x, y), k = t * up;
    for (const [ns, nd] of notch) { const d = (s - ns) + Math.abs(t) * 0.55; if (nd * k > 2.2 && d > 0 && d < 1.7) return { c: 0 }; }
    if (Math.abs(t) < 0.75) return { c: VL[3] };                                               // the rachis
    const barb = (((s - Math.abs(t) * 0.8) % 4) + 4) % 4 < 1 ? -0.14 : 0, inked = s > -15 - Math.abs(t) * 0.6;
    if (inked) return { c: step(IK, k > 0 ? (barb ? 2 : 3) : 1) };
    return v + barb + (k > 0 ? 0.06 : -0.14); } });
  // the bare shaft, the ferrule, the nib
  L.poly(J.pts([[-8, -1.3], [N - 13, -1.3], [N - 13, 1.3], [-8, 1.3]]), (x, y) => (J.st(x, y)[1] * up > 0.1 ? VL[6] : VL[4]));
  const fe = sculpt(L, J.pts([[N - 15, -2.6], [N - 10, -2.8], [N - 10, 2.8], [N - 15, 2.6]]), GD, { bevel: 1.2, base: 0.56, spec: true });
  engrave(L, [J.at(N - 12.6, -3), J.at(N - 12.6, 3)], GD, fe, { dark: 1, lip: false });
  const nb = sculpt(L, J.pts([[N - 10, -2.6], [N - 5, -2.2], [N, 0], [N - 5, 2.2], [N - 10, 2.6]]), GD, { bevel: 1.2, base: 0.62, spec: true, specAt: 0.76 });
  engrave(L, [J.at(N - 7, 0), J.at(N - 0.5, 0)], GD, nb, { dark: 0, lip: false });               // the slit
  const tipP = R2(J.at(N - 1.4, 0)); L.rect(tipP[0] - 1, tipP[1] - 1, 2, 2, IK[1]);                // wet with ink
  if (p.ink) { const q = R2(J.at(N, 0)); for (let k = 0; k < p.ink; k++) { L.rect(q[0] - 1, q[1] + 2 + k * 5, 2, 3, IK[k === p.ink - 1 ? 3 : 2]); L.px(q[0] - 1, q[1] + 2 + k * 5, IK[4]); } }
  void m; return J;
}

// ---------------------------------------------------------------- the Ledger
const BELL = (() => { const g = ['..33..', '.3443.', '.3454.', '.3454.', '334543', '345554', '333333', '..23..'], im = new Img(6, 8); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
// in its own frame B: s across the page (the way the lines run), t down the page. Open: two leaves swelling from the
// gutter, ruled and written, a rubric at the head of each, the boards showing round them with their brass corners,
// the clasps hanging, a ribbon marker; 'r0'..'r2': leaves standing up out of the gutter, turning; 'shut': the front
// board, tooled, the castle's bell stamped in gold, five bosses, the page block at the fore-edge
function ledger(L, B, kind, p, late) {
  const W = 23, H = 16;
  if (kind === 'shut') {
    const w = 14, h = 18;
    L.poly(B.pts([[w, -h + 2], [w + 4, -h + 3], [w + 4, h + 2], [w, h]]), (x, y) => { const t = B.st(x, y)[1]; return (Math.floor(t + 40) % 3) ? VL[5] : VL[3]; });   // the fore-edge of the leaves
    L.poly(B.pts([[-w + 1, h], [w, h], [w + 4, h + 2], [-w + 4, h + 2.6]]), (x, y) => { const s = B.st(x, y)[0]; return (Math.floor(s + 40) % 4) ? VL[4] : VL[2]; });  // and their foot
    const bd = sculpt(L, B.pts([[-w, -h], [w + 1, -h], [w + 1, h], [-w, h]]), CB, { bevel: 2, base: 0.46, contrast: 0.5 });
    const sp = sculpt(L, B.pts([[-w - 3, -h + 1], [-w + 1, -h], [-w + 1, h], [-w - 3, h - 1]]), CB, { bevel: 1.4, base: 0.32, contrast: 0.5 });
    for (const t of [-11, -4, 4, 11]) engrave(L, [B.at(-w - 3, t), B.at(-w + 1, t)], CB, sp, { dark: 0, light: 4 });        // the raised bands of the spine
    for (const [a, b] of [[[-w + 4, -h + 4], [w - 3, -h + 4]], [[w - 3, -h + 4], [w - 3, h - 4]], [[w - 3, h - 4], [-w + 4, h - 4]], [[-w + 4, h - 4], [-w + 4, -h + 4]]]) engrave(L, [B.at(a[0], a[1]), B.at(b[0], b[1])], CB, bd, { dark: 1, light: 4 });   // the tooled frame
    inlay(L, bd, (t) => { const c = R2(B.at(0, -1)); t.blit(BELL, c[0] - 3, c[1] - 4); });
    for (const [s, t] of [[-w + 1, -h + 1], [w - 2, -h + 1], [-w + 1, h - 2], [w - 2, h - 2]]) { const k = sculpt(L, B.pts([[s - 1, t - 1], [s + 4 * Math.sign(-s), t - 1], [s - 1, t + 4 * Math.sign(-t)]].map(([a, b]) => [a + (s > 0 ? 1 : 0), b + (t > 0 ? 1 : 0)])), GD, { bevel: 1, base: 0.6, spec: true }); void k; }
    rivets(L, [[-w + 6, -h + 6], [w - 6, -h + 6], [-w + 6, h - 7], [w - 6, h - 7]].map(([s, t]) => { const q = B.at(s, t); return [q[0] - 1, q[1] - 1]; }), GD, bd);
    for (const t of [-8, 8]) { const k = sculpt(L, B.pts([[w - 5, t - 1.6], [w + 5, t - 1.6], [w + 5, t + 1.6], [w - 5, t + 1.6]]), GD, { bevel: 1, base: 0.56, spec: true }); void k; }   // the clasps
    return;
  }
  // the boards behind the leaves
  const bd = sculpt(L, B.pts([[-W - 2, -H - 1], [W + 2, -H - 1], [W + 2, H + 2], [-W - 2, H + 2]]), CB, { bevel: 1.6, base: 0.42, contrast: 0.5 });
  for (const [s, t] of [[-W - 2, -H - 1], [W - 2, -H - 1], [-W - 2, H - 2], [W - 2, H - 2]]) { const q = R2(B.at(s + 2, t + 2)); L.rect(q[0] - 2, q[1] - 2, 4, 4, GD[2]); L.rect(q[0] - 1, q[1] - 2, 2, 2, GD[4]); L.px(q[0] + 1, q[1] + 1, GD[1]); }
  void bd;
  // the leaves: each side swells up from the gutter and falls to the fore-edge, the edges of the block showing at its foot
  for (const sd of [-1, 1]) {
    const pg = [], N = 8; for (let i = 0; i <= N; i++) { const k = i / N; pg.push([sd * k * W, -H + 1 - Math.sin(k * Math.PI) * 2.2 + k * 1]); }
    for (let i = N; i >= 0; i--) { const k = i / N; pg.push([sd * k * W, H - 1 - Math.sin(k * Math.PI) * 1.6 + k * 1.4]); }
    const m = sculpt(L, B.pts(pg), VL, { bevel: 1.4, base: sd > 0 ? 0.86 : 0.72, contrast: 0.3, fn: (x, y, v) => { const [s] = B.st(x, y), k = Math.abs(s) / W; return v - (k < 0.14 ? 0.34 : k < 0.26 ? 0.14 : 0) + (k > 0.5 && k < 0.8 ? 0.06 : 0); } });
    inlay(L, m, (t) => {
      for (let r = 0; r < 8; r++) { const tt = -H + 5 + r * 3.4, x0 = 3 + (r === 0 ? 4 : 0), x1 = W - 3 - Math.floor(hash(r, sd, 3) * 6);
        for (let s = x0; s <= x1; s += 1) { if (hash(Math.floor(s / 3), r * 5 + sd, 7) < 0.2) continue; const k = s / W, q = R2(B.at(sd * s, tt - Math.sin(k * Math.PI) * 1.9 + k * 1.2)); t.px(q[0], q[1], IK[sd > 0 ? 2 : 1]); } }
      const q = R2(B.at(sd * 4, -H + 5)); t.rect(q[0] - 1, q[1] - 2, 3, 4, CB[3]); t.px(q[0] - 1, q[1] - 2, CB[5]);   // the rubric
    });
    for (let j = 0; j < 2; j++) L.poly(B.pts([[sd * 2, H - 1 + j * 1.2 + 0.2], [sd * W, H + 0.4 + j * 1.2 + 0.2], [sd * W, H + 1.4 + j * 1.2], [sd * 2, H + j * 1.2 + 0.4]]), j ? VL[2] : VL[4]);   // the edges of the block
  }
  engrave(L, [B.at(0, -H + 1), B.at(0, H)], VL, null, { dark: 1, lip: false });                                      // the gutter
  // the ribbon marker and the two clasps, hanging
  const sx = -(p.sw * 0.4 + late.sw * 0.5), rb = B.at(1.5, H + 1); ribbon(L, [rb, [rb[0] + sx * 0.5, rb[1] + 5], [rb[0] + sx, rb[1] + 10 - late.up * 0.4]], [2.4, 2.4, 2], (s) => (s > 0 ? CB[4] : CB[2]), { flat: true });
  for (const t of [-7, 7]) { const c = B.at(W + 2, t), q = [c[0] + sx * 0.3, c[1] + 6]; L.line(c[0], c[1], q[0], q[1], GD[2]); L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 3, 3, GD[3]); L.px(Math.round(q[0]) - 1, Math.round(q[1]), GD[5]); }
  if (kind[0] === 'r') {   // leaves standing out of the gutter and going over, three at different heights of their turn
    const k0 = +kind[1];
    for (let n = 0; n < 4; n++) { const t = ((k0 + n * 0.75) % 3) / 3, a = lerp(-78, 78, t), r = W - 2, tip = [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * 9 - 2], bend = [tip[0] * 0.45 + (a < 0 ? -3 : 3) * (1 - Math.abs(a) / 90), tip[1] * 0.75];
      const lf = [[0, -H + 2], [bend[0], -H + 2 + bend[1]], [tip[0], -H + 3 + tip[1]], [tip[0], H - 3 + tip[1]], [bend[0], H - 2 + bend[1]], [0, H - 1]];
      const mm = sculpt(L, B.pts(lf), VL, { bevel: 1.2, base: n & 1 ? 0.9 : 0.78, contrast: 0.3 });
      inlay(L, mm, (tt) => { for (let r2 = 0; r2 < 6; r2++) { const a0 = B.at(bend[0] * 0.5, -H + 7 + r2 * 4 + bend[1] * 0.5), a1 = B.at(tip[0] * 0.86, -H + 7 + r2 * 4 + tip[1]); tt.line(a0[0], a0[1], a1[0], a1[1], IK[2]); } });
      engrave(L, [B.at(tip[0], -H + 3 + tip[1]), B.at(tip[0], H - 3 + tip[1])], VL, null, { dark: 3, lip: false }); }
  }
}

// ---------------------------------------------------------------- what he carries on his back
// a carrying frame of ledgers strapped one on another (each its own leather, bands on the spine, the leaves at the
// fore-edge), a roll of charters across the top, and the iron crook that holds the reading lamp out over his head
const TOMES = [[6, 19, 6, CB, 0.26, 3], [16.5, 17, 4.6, LE, 0.36, -3], [26, 20, 5.4, GL, 0.24, 2], [36, 16, 4.8, GR, 0.4, -3], [45.4, 18, 4.8, WD, 0.34, 2], [53.6, 13, 3.6, CB, 0.2, -3]];
function pack(L, g, p, late) {
  const sA = angOf(g.at(10, 0), g.at(40, 0));
  // the frame: two uprights of turned wood behind the books
  for (const v of [-29, -11]) { const a = g.at(2, v), b = g.at(58, v), J = joint(a, angOf(a, b), 3); sculpt(L, J.pts([[-2, -1.6], [len(sub(b, a)), -1.6], [len(sub(b, a)), 1.6], [-2, 1.6]]), WD, { bevel: 1, base: 0.5, contrast: 0.5 }); }
  TOMES.forEach(([u, w, h, R, base, jit], i) => {
    const c = g.at(u + (i & 1 ? late.up * 0.12 : 0), -20 - (i & 1)), J = joint(c, sA - 90 + jit, 3);     // s runs back -> front across the spine... t up the pile
    const m = sculpt(L, J.pts([[-w / 2, -h], [w / 2, -h], [w / 2, h], [-w / 2, h]]), R, { bevel: 1.6, base, contrast: 0.5 });
    // the leaves at the fore-edge (toward his back), the bands of the spine (toward us: the near end)
    inlay(L, m, (t) => { t.poly(J.pts([[-w / 2, -h + 1.4], [-w / 2 + 3.4, -h + 1.4], [-w / 2 + 3.4, h - 1.4], [-w / 2, h - 1.4]]), (x, y) => (Math.floor(J.st(x, y)[1] + 20) % 2 ? VL[4] : VL[2])); });
    for (const s of [w / 2 - 3, w / 2 - 7]) engrave(L, [J.at(s, -h), J.at(s, h)], R, m, { dark: 0, light: R.length - 2 });
    const lb = R2(J.at(0, 0)); if (i % 2 === 0) { L.rect(lb[0] - 2, lb[1] - 1, 5, 3, GD[2]); L.rect(lb[0] - 2, lb[1] - 1, 5, 1, GD[4]); }
  });
  // the roll of charters laid across the top, its end a spiral
  { const a = g.at(59, -30), b = g.at(60, -10), J = joint(a, angOf(a, b), 3), n = len(sub(b, a)); const m = sculpt(L, J.pts(lathe([[0, 3.6], [n, 3.6]])), VL, { bevel: 2.4, base: 0.46, contrast: 0.5 });
    engrave(L, [J.at(n * 0.5 - 1, -4), J.at(n * 0.5 - 1, 4)], CB, m, { dark: 3, light: 5 }); engrave(L, [J.at(n * 0.5 + 1, -4), J.at(n * 0.5 + 1, 4)], CB, m, { dark: 2, lip: false });
    const e = R2(J.at(n, 0)); L.rect(e[0] - 1, e[1] - 2, 3, 5, VL[3]); L.px(e[0], e[1], VL[1]); L.px(e[0] - 1, e[1] - 2, VL[5]); }
  // two straps round the pile with their buckles
  for (const [u0, u1] of [[3, 30], [28, 57]]) { const a = g.at(u0, -31), b = g.at(u1, -9); const J = joint(a, angOf(a, b), 3), n = len(sub(b, a)); L.poly(J.pts([[0, -1.2], [n, -1.2], [n, 1.2], [0, 1.2]]), (x, y) => (J.st(x, y)[1] < 0 ? LE[4] : LE[2])); const q = R2(J.at(n * 0.55, 0)); L.rect(q[0] - 2, q[1] - 2, 4, 4, GD[2]); L.rect(q[0] - 1, q[1] - 1, 2, 2, LE[1]); L.px(q[0] - 2, q[1] - 2, GD[5]); }
}
// the crook over his head and the lamp that swings from it; returns the lamp's middle (frame pixels)
function crook(L, g, p, late) {
  const pts = [g.at(54, -22), g.at(72, -24), g.at(86, -19), g.at(93, -8), g.at(94, 3), g.at(90, 7)];
  ribbon(L, pts, [3, 2.6, 2.4, 2.2, 2, 2], (s, u, x, y, nx, ny) => { const k = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return IR[k > 0.3 ? 4 : k < -0.3 ? 1 : 3]; });
  const tip = pts[pts.length - 1], sw = clamp(-(late.sw * 3.4) + (p.lampA || 0), -50, 50), c = add(tip, dir(sw), 11), x = Math.round(c[0]), y = Math.round(c[1]);
  chain(L, add(tip, [0, 1]), add(tip, dir(sw), 6), IR, { pitch: 3, w: 1 });
  const lit = p.lamp ?? 1, G = lit ? LN : [GL[0], GL[0], GL[1], GL[1], GL[2]];
  // a hood, a cage of four bars round the glass, a foot
  sculpt(L, [[x - 4, y - 3], [x, y - 7], [x + 4, y - 3]], GD, { bevel: 1, base: 0.5, spec: true });
  L.rect(x - 3, y - 3, 7, 8, G[lit ? 2 : 1]); if (lit) { L.rect(x - 1, y - 2, 3, 6, G[3]); L.rect(x, y - 1, 1, 4, G[4]); } else L.rect(x - 1, y, 2, 3, G[2]);
  for (const dx of [-4, 3]) L.rect(x + dx, y - 3, 1, 8, GD[dx < 0 ? 2 : 3]); L.rect(x - 4, y + 5, 8, 2, GD[2]); L.rect(x - 3, y + 5, 5, 1, GD[4]); L.rect(x - 1, y + 7, 2, 2, GD[1]);
  return [x, y + 1];
}

// ---------------------------------------------------------------- the robe below the belt
// no legs under it: the robe hangs to a hem soaked in ink, and under the hem tiers of written leaves lapped like
// feathers; they lift in turn (ph) and stream behind when he moves
function leafTiers(L, C0, p, late) {
  const ph = p.ph || 0;
  for (let tier = 2; tier >= 0; tier--) {
    const n = 7 - tier * 2, y = C0[1] - 4 + tier * 6, half = 19 - tier * 5.6, lag = -(p.sw * (0.5 + tier * 0.6) + late.sw * (0.3 + tier * 0.5)) - tier * 2.4, lift = -(p.up * 0.3 + late.up * (0.3 + tier * 0.25));
    for (let j = 0; j < n; j++) {
      const i = j & 1 ? n - 1 - (j >> 1) : j >> 1;   // from both ends in, so the middle leaves lap the outer
      const k = n > 1 ? i / (n - 1) : 0.5, x = C0[0] + lag + lerp(-half, half, k) - 1, wob = Math.sin(ph + i * 1.9 + tier * 1.3), a = clamp(-lag * 1.5 + wob * 10 + (k - 0.5) * 34, -56, 56), ln = 11 + Math.round(hash(i, tier, 5) * 4) - tier;
      if (p.torn && hash(i, tier, 9) < 0.3) continue;
      const J = joint([x, y + lift + (wob > 0.4 ? -1 : 0)], a, 6), w = 3.4, dk = 0.74 - tier * 0.04 - Math.abs(k - 0.62) * 0.3;
      L.poly(J.pts([[1, -w - 1], [ln - 2, -w - 1], [ln + 1, -w + 2.4], [ln, w + 1], [1, w + 1]]), VL[1]);                 // its own shadow on the leaf under it
      const m = sculpt(L, J.pts([[0, -w], [ln - 3, -w], [ln, -w + 2.4], [ln - 1, w], [0, w]]), VL, { bevel: 1.2, base: dk, contrast: 0.36 });
      inlay(L, m, (t) => { for (let r = 3; r < ln - 2; r += 3) { const a0 = J.at(r, -w + 1.4), a1 = J.at(r, w - 1.6 - (hash(i, r, tier) < 0.4 ? 2 : 0)); t.line(a0[0], a0[1], a1[0], a1[1], IK[2]); } });
    }
  }
}
function robe(L, g, p, late) {
  const hip = g.hip, sw = p.sw, up = p.up, fl = p.flare || 0;
  const Hc = [hip[0] - sw * 1.3 - late.sw * 0.5 - 2, hip[1] + 48 - up * 0.7 - late.up * 0.3], Kn = [hip[0] - sw * 0.45 - 1, hip[1] + 24 - up * 0.2];
  const b0 = g.at(2, -11.5), f0 = g.at(2, 13);
  const back = [b0, [Kn[0] - 19 - fl * 0.4, Kn[1]], [Hc[0] - 23 - fl - late.sw * 0.6, Hc[1] + 2]], front = [f0, [Kn[0] + 19 + fl * 0.4, Kn[1] - 1], [Hc[0] + 21 + fl - sw * 0.2, Hc[1] - 2]];
  return { Hc, m: hang(L, back, front, VL, { folds: 3.3, depth: 0.42, base: 0.47, phase: 0.1 + sw * 0.035, lean: 0.16, turn: 0.26, fall: 0.1, rag: 5, seed: 2, trim: [IK[0], IK[1], IK[2], IK[3]], trimW: 5, band: GD.slice(1, 4), bandW: 1.2, hem: (u) => Math.sin(u * Math.PI) * 3 }) };
}
// the back of the robe, a longer tail of it that is left behind most
function backTail(L, g, p, late) {
  const hip = g.hip, sw = p.sw + late.sw * 0.9, up = p.up * 0.5 + late.up * 0.6, b0 = g.at(4, -13), f0 = g.at(4, -2);
  hang(L, [b0, [hip[0] - 22 - sw * 0.9, hip[1] + 26 - up * 0.3], [hip[0] - 30 - sw * 2.2, hip[1] + 60 - up]], [f0, [hip[0] - 6 - sw * 0.6, hip[1] + 28], [hip[0] - 13 - sw * 1.6, hip[1] + 64 - up]], [VL[0], VL[1], VL[2], VL[3]], { folds: 1.6, depth: 0.4, base: 0.5, phase: 0.55, rag: 6, seed: 5, turn: 0.2 });
}

// ---------------------------------------------------------------- the trunk
function torso(L, g, p, late) {
  // the robe over a narrow hunched chest
  const ch = sculpt(L, [g.at(-3, -11), g.at(-3, 12.5), g.at(12, 12), g.at(26, 11.4), g.at(38, 10), g.at(45, 5), g.at(46, -4), g.at(40, -10), g.at(26, -11.5), g.at(12, -11)], VL, vl(5, 0.36, { dome: 0.14 }));
  engrave(L, [g.at(34, -3), g.at(20, -5), g.at(7, -4)], VL, ch, { dark: 2, light: 5 }); engrave(L, [g.at(30, 3), g.at(18, 2), g.at(6, 4)], VL, ch, { dark: 2, lip: false }); engrave(L, [g.at(28, -9), g.at(14, -10)], VL, ch, { dark: 1, lip: false });
  // two writs sealed to the breast: a wax seal each, the tails of its ribbon
  for (const [u, v, s2] of [[22, -6, 3], [11, 0, 6]]) { const q = R2(g.at(u, v)); L.rect(q[0] - 3, q[1] - 5, 7, 6, VL[5]); L.rect(q[0] - 3, q[1] - 5, 7, 1, VL[6]); for (let r = 0; r < 2; r++) L.rect(q[0] - 2, q[1] - 3 + r * 2, 5 - r * 2, 1, IK[2]);
    L.rect(q[0] - 1, q[1] + 1, 4, 4, CB[3]); L.rect(q[0], q[1] + 1, 2, 2, CB[5]); L.px(q[0] + 2, q[1] + 4, CB[1]); const sx = Math.round(-(late.sw * 0.4)); L.vline(q[0], q[1] + 5, q[1] + 8, CB[2]); L.line(q[0] + 2, q[1] + 5, q[0] + 2 + sx, q[1] + 5 + s2, CB[4]); }
  // the stole: ink-blue down the front, banded in gilt, and its end hanging free with the bell on it
  const st = sculpt(L, [g.at(40, 4), g.at(40, 11.5), g.at(26, 13), g.at(3, 13.4), g.at(3, 6), g.at(26, 5.6)], IK, { bevel: 1.6, base: 0.5, contrast: 0.55 });
  for (const u of [30, 14]) { engrave(L, [g.at(u, 4), g.at(u, 14)], GD, st, { dark: 3, lip: false }); engrave(L, [g.at(u - 2, 4), g.at(u - 2, 14)], GD, st, { dark: 1, lip: false }); }
  const s0 = g.at(3, 6), s1 = g.at(3, 13.4), sx = -(p.sw * 0.8 + late.sw * 0.6), sy = -(p.up * 0.3 + late.up * 0.4);
  const sm = drape(L, [s0, s1], [[s0[0] + sx - 1, s0[1] + 27 + sy], [s1[0] + sx + 1, s1[1] + 25 + sy]], IK, { folds: 1, depth: 0.3, base: 0.56, phase: 0.2, trim: GD.slice(1, 5), trimW: 2 });
  inlay(L, sm, (t) => { t.blit(BELL, Math.round((s0[0] + s1[0]) / 2 + sx * 0.7) - 3, Math.round(s0[1] + 12 + sy * 0.6)); });
  // the girdle with its buckle; the ring of the archive's keys and the ink-horn hang from it
  const be = sculpt(L, [g.at(0, -12), g.at(0, 13.6), g.at(4, 13.6), g.at(4, -12)], LE, { bevel: 1.4, base: 0.6, contrast: 0.5 });
  rivets(L, [g.at(2.6, -9), g.at(2.6, -3)].map((q) => [q[0] - 1, q[1] - 1]), GD, be);
  const kx = -(late.sw * 0.5), kr = R2(g.at(0, 2)); for (let a = 0; a < 14; a++) L.px(Math.round(kr[0] + Math.cos(a / 2.2) * 3), Math.round(kr[1] + 4 + Math.sin(a / 2.2) * 3), GD[a < 7 ? 2 : 4]);
  for (const [dx, n] of [[-2, 9], [1, 11], [3, 8]]) { const x1 = kr[0] + dx + Math.round(kx * (n / 11)); L.line(kr[0] + dx, kr[1] + 7, x1, kr[1] + 7 + n, GD[dx > 0 ? 4 : 3]); L.rect(x1, kr[1] + 5 + n, 2, 2, GD[2]); L.px(x1 + 1, kr[1] + 7 + n, GD[2]); }
  { const h0 = g.at(0, -7), q = R2([h0[0] + kx * 0.6, h0[1] + 6]); L.line(h0[0], h0[1], q[0], q[1], LE[4]);
    sculpt(L, [[q[0] - 3, q[1]], [q[0] + 3, q[1] - 1], [q[0] + 4, q[1] + 4], [q[0] + 1, q[1] + 10], [q[0] - 3, q[1] + 12], [q[0] - 4, q[1] + 5]], E.bronze, { bevel: 1.6, base: 0.56, contrast: 0.5, spec: true }); L.rect(q[0] - 3, q[1] - 1, 7, 2, GD[3]); L.px(q[0] - 3, q[1] - 1, GD[5]); }
  // the cape over the shoulders, edged in gilt, a brooch at the throat
  const cp = sculpt(L, [g.at(48, -8), g.at(49, 4), g.at(46, 11), g.at(37, 14.5), g.at(31, 13), g.at(32, 4), g.at(30, -8), g.at(32, -14), g.at(40, -13)], IK, { bevel: 3, base: 0.5, contrast: 0.6, dome: 0.2 });
  trim(L, cp, GD, { w: 1.6, base: 0.5, only: (x, y) => { const d = sub([x, y], g.at(31, 0)), u = d[0] * g.u2[0] + d[1] * g.u2[1]; return u < 3.4; } });
  engrave(L, [g.at(46, 2), g.at(38, 4), g.at(32, 3)], IK, cp, { dark: 0, light: 3 });
  const br = R2(g.at(43, 10)); L.rect(br[0] - 1, br[1] - 1, 3, 3, GD[3]); L.px(br[0] - 1, br[1] - 1, GD[5]); L.px(br[0], br[1], CB[4]);
}

// ---------------------------------------------------------------- the head
// in the head's own frame J (s up the skull, t forward): the cowl and the dark in its mouth, the long face, the beak
// of a nose, the hollow cheek, the spectacles (a ring of brass round a lamp; the far lens past the bridge)
function head(L, g, p, late) {
  const J = joint(g.hq, g.headA, 5), at = (s, t) => J.at(s, t), px = (s, t) => R2(J.at(s, t));
  const c0 = at(3, 14), ey = px(18.4, 14.4), gl = p.glow ?? 1;
  // the liripipe: the cowl's peak drawn out into a long tail down his back, a gilt tag at its end
  { const a = at(27, -10), sx = -(p.sw * 0.9 + late.sw * 1.6), sy = -(late.up * 0.9);
    const pts = [a, [a[0] - 12 + sx * 0.25, a[1] + 2 + sy * 0.2], [a[0] - 19 + sx * 0.6, a[1] + 14 + sy * 0.5], [a[0] - 18 + sx, a[1] + 29 + sy], [a[0] - 23 + sx * 1.3, a[1] + 42 + sy * 1.2]];
    ribbon(L, pts, [9, 8, 5.6, 4, 2.6], (s, u, x, y, nx, ny) => { const k = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return IK[k > 0.45 ? 3 : k > -0.1 ? 2 : 1]; }, { flat: true });
    const e = R2(pts[4]); L.rect(e[0] - 1, e[1], 3, 4, GD[3]); L.rect(e[0] - 1, e[1], 1, 4, GD[5]); L.px(e[0] + 1, e[1] + 3, GD[1]); }
  sculpt(L, J.pts([[30, -7], [25, -15], [13, -19.6], [1, -22], [-8, -19], [-10, -12], [4, -11]]), IK, { bevel: 2.6, base: 0.42, contrast: 0.5 });   // the peak, gathered where the tail leaves it
  // the far side of the cowl and the dark inside it
  sculpt(L, J.pts([[29, 6], [31, 12], [28.6, 17.4], [24, 18], [20, 13], [8, 12], [0, 13], [-4, 8], [4, 2], [20, 2]]), IK, { bevel: 2, base: 0.12, contrast: 0.3 });
  // the face, when there is one in the cowl: a long skull, the brow, the beak of a nose, a thin mouth, the chin
  if (p.face !== false) {
    // the beard: long and thin, in two locks, left behind when he moves
    const sx = -(p.sw * 0.7 + late.sw * 0.9), sy = -(late.up * 0.5), bl = 31;
    for (const [dx, n, w, base] of [[-3, bl * 0.62, 2.2, 0.66], [0.4, bl, 3, 0.9]]) {
      const a = [c0[0] + dx, c0[1] - 2], b = [a[0] + sx * 0.4 - 1, a[1] + n * 0.5 + sy * 0.3], c = [a[0] + sx + 0.6, a[1] + n + sy];
      ribbon(L, [a, b, c], [w * 2, w * 1.7, 1.4], (s, u) => tone(VL, base + s * 0.16 - (u / n) * 0.1 - (Math.floor(u / 4) % 2 ? 0.1 : 0)), { flat: true }); }
    const fc = sculpt(L, J.pts([[24.4, 13], [23.4, 17.6], [20.4, 19.4], [17.6, 19.6], [15, 24.4], [11.6, 25.4], [10.8, 20.6], [9.2, 20.2], [8.2, 18.6], [6.4, 19], [3.4, 17.6], [1.4, 14], [3, 9], [10, 7], [18, 8]]), AS, { bevel: 2.2, base: 0.58, contrast: 0.56 });
    engrave(L, [at(13.6, 12), at(8.4, 14.4), at(5.4, 13.6)], AS, fc, { dark: 1, lip: false });                           // the hollow of the cheek
    engrave(L, [at(12, 21), at(14, 19.6)], AS, fc, { dark: 2, lip: false });                                              // the wing of the nose
    if (p.mouth) { const m0 = px(7, 16.6); L.rect(m0[0] - 1, m0[1] - 1, 3, 1 + p.mouth * 2, IK[0]); L.px(m0[0], m0[1] - 2, AS[1]); } else engrave(L, [at(7.8, 15.4), at(7.6, 19)], AS, fc, { dark: 0, lip: false });
    engrave(L, [at(10, 16.8), at(9.2, 20.4)], VL, null, { dark: 5, lip: false });                                         // the moustache
    if (p.specs === false || p.specs === 'hang') { const [ex, e2] = ey; L.rect(ex - 2, e2 - 1, 4, 3, IK[0]); L.rect(ex - 1, e2, 2, 1, LN[gl ? 3 : 1]); L.hline(ex - 2, ex + 2, e2 - 2, AS[1]); }   // bare: a sunk eye under the brow
  }
  // the near side of the cowl over it: the crown, folds running back to the peak, the rim round the face in gilt thread
  const rimP = [[29.6, 12.4], [27, 17.6], [24.4, 17], [23, 12.6], [17, 10], [8, 10.4], [1.4, 12.4], [-4, 14.4]];
  const cw = sculpt(L, J.pts([[-9, -13], [-2, -15], [10, -16], [20, -15], [27.6, -11], [31.6, -3.6], [32.4, 5], ...rimP, [-8, 12], [-10, 0]]), IK, { bevel: 4.6, base: 0.5, contrast: 0.6, dome: 0.2,
    fn: (x, y, v) => { const [s2, t] = J.st(x, y), d = Math.hypot((s2 - 13) * 0.8, t - 14), q = Math.sin(d * 0.62 - 0.6); return v + (q > 0.62 ? 0.14 : q < -0.66 ? -0.14 : 0) - (s2 < 4 ? 0.08 : 0); } });
  for (let i = 0; i + 1 < rimP.length; i++) { const a = at(rimP[i][0], rimP[i][1]), b = at(rimP[i + 1][0], rimP[i + 1][1]); engrave(L, [[a[0] - J.n[0], a[1] - J.n[1]], [b[0] - J.n[0], b[1] - J.n[1]]], GD, cw, { dark: i < 3 ? 3 : 2, lip: false }); }
  // the spectacles
  if (p.specs !== false && p.specs !== 'hang' && p.face !== false) {
    const fx = px(18, 21); L.rect(fx[0] - 2, fx[1] - 2, 4, 5, GD[2]); L.rect(fx[0] - 1, fx[1] - 1, 2, 3, LN[gl ? 2 : 0]); L.px(fx[0] - 1, fx[1] - 2, GD[4]);   // the far lens, past the bridge of the nose
    const [ex, e2] = ey; sculpt(L, (M) => { M.ellipse(ex + 0.5, e2 + 0.5, 4.7, 4.7, ON); }, GD, { bevel: 1.4, base: 0.56, contrast: 0.5, spec: true });
    L.ellipse(ex + 0.5, e2 + 0.5, 3.2, 3.2, (x, y, u, v) => { const d = Math.hypot(u + 0.25, v + 0.3); return gl >= 2 ? (d < 0.62 ? LN[4] : LN[3]) : gl ? (d < 0.4 ? LN[4] : d < 0.8 ? LN[3] : LN[2]) : d < 0.4 ? LN[1] : LN[0]; });
    const t0 = px(19, 9.6); L.line(ex - 4, e2, t0[0], t0[1], GD[2]);
    // the cord of the spectacles, looped to the collar
    const c1 = [ex - 5 - Math.round(late.sw * 0.3), e2 + 14]; L.line(ex - 4, e2 + 4, c1[0], c1[1], GD[1]); L.px(c1[0], c1[1] + 1, GD[3]);
  }
  if (p.specs === 'hang') { const c = R2([c0[0] + 1 - late.sw * 0.6, c0[1] + 16 - late.up * 0.4]); L.line(c0[0] - 3, c0[1] + 2, c[0], c[1] - 3, GD[1]); L.rect(c[0] - 2, c[1] - 3, 5, 6, GD[3]); L.rect(c[0] - 1, c[1] - 2, 3, 4, LN[1]); L.px(c[0] - 2, c[1] - 3, GD[5]); L.rect(c[0] + 3, c[1] - 2, 3, 4, GD[2]); L.rect(c[0] + 4, c[1] - 1, 1, 2, LN[0]); }   // the spectacles hang on their cord
  return { eye: ey };
}

// no orphan pixels: one that shares its colour with none of its eight neighbours takes the commonest colour beside it
// (the forge's despeckle() asks for two neighbours agreed; a rim along a steep edge leaves singles that have only one).
// A glint is left: the lamp-glass, and the two top steps of the gilt
const GLINT = (c) => LN.includes(c) || c === GD[5] || c === GD[4] || c === CB[5];
function tidy(img) {
  const src = Img.from(img);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    const c = src.get(x, y); if (!(c >>> 24) || GLINT(c)) continue; let same = 0; const seen = new Map();
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = src.get(x + i, y + j); if (q === c) same++; else if (q >>> 24 && (!i || !j)) seen.set(q, (seen.get(q) || 0) + 1); }
    if (same || !seen.size) continue; let best = c, bn = 0; for (const [q, k] of seen) if (k > bn) { bn = k; best = q; } img.px(x, y, best);
  }
}

// ---------------------------------------------------------------- the whole figure
const BASE = { hip: [0, -72], lean: 12, curl: 12, nod: -4, sw: 0, up: 0, ph: 0, flare: 0, hN: [47, -86], qa: -32, q: 'hand', hF: [29, -62], book: { k: 'open', a: 66, front: 1 }, glow: 1, mouth: 0, lamp: 1, ink: 0 };
export function drawArchivist(pose, late = { sw: 0, up: 0 }) {
  const p = { ...BASE, ...pose }, Fr = new Frame(360, 300, 150, 244), g0 = solve(p), T = (q) => Fr.P(q), sep = VL[0];
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) });
  const g = { ...g0, hip: T(g0.hip), at: (u, v) => T(g0.at(u, v)), armN: TA(g0.armN), armF: TA(g0.armF), hq: T(g0.hq) };
  // where the quill and the Ledger are
  const bk = p.book, Bo = bk.k !== 'none' ? joint(bk.at ? T(bk.at) : add(g.armF.hand, bk.off || (bk.k === 'shut' ? [3, -6] : [6, -13])), bk.a, 3) : null;
  const free = Array.isArray(p.q), qa = p.q === 'book' ? bk.a - 100 : p.q === 'tuck' ? 78 : p.qa, qAt = p.q === 'hand' ? g.armN.hand : p.q === 'book' && Bo ? Bo.at(-4, -13) : p.q === 'tuck' ? add(g.armF.el, [2, 4]) : free ? T(p.q) : null, W = qAt ? joint(qAt, qa, 2) : null;
  let lampC = null, hd = null;
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || 7, SM, { side: p.smearSide ?? 1 }));
  if (!p.heap) Fr.part((L) => backTail(L, g, p, late), { sep: INK });
  Fr.part((L) => arm(L, g.armF, true, p, late, bk.k !== 'none' && !bk.at ? { hand: 'none' } : { hand: p.handF || 'open', ha: p.haF }), { sep: INK });
  if (Bo && !bk.front) Fr.part((L) => { if (p.q === 'book') quill(L, W.o, qa, p); ledger(L, Bo, bk.k, p, late); }, { sep: INK, sepAll: true });
  Fr.part((L) => pack(L, g, p, late), { sep: INK, sepAll: true });
  if (p.q === 'tuck') Fr.part((L) => quill(L, W.o, qa, p), { sep: INK, sepAll: true });
  let Hc = null;
  if (!p.heap) Fr.part((L) => { Hc = [g.hip[0] - p.sw * 1.3 - late.sw * 0.5 - 2, g.hip[1] + 48 - p.up * 0.7 - late.up * 0.3]; leafTiers(L, Hc, p, late); }, { sep: INK });
  Fr.part((L) => { if (p.heap) heapRobe(L, g, p); else robe(L, g, p, late); }, { sep });
  Fr.part((L) => torso(L, g, p, late), { sep, sepAll: true });
  Fr.part((L) => { const J = joint(g.at(D.T - 3, 5), angOf(g.at(D.T - 3, 5), g.hq), 5); sculpt(L, J.pts(lathe([[0, 4.6], [9, 4]])), IK, { bevel: 2, base: 0.3 }); hd = head(L, g, p, late); }, { sep: INK, sepAll: true });
  Fr.part((L) => { lampC = crook(L, g, p, late); }, { sep: INK, sepAll: true });
  if (Bo && bk.front && p.q === 'book') Fr.part((L) => quill(L, W.o, qa, p), { sep: INK, sepAll: true });
  if (Bo && bk.front) Fr.part((L) => { ledger(L, Bo, bk.k, p, late); if (bk.at) return;
    // the far hand's fingers come round the foot of the board; the chain from the Ledger's spine to his girdle
    const e = bk.k === 'shut' ? Bo.at(-4, 17) : Bo.at(-8, 17); for (let i = 0; i < 3; i++) { const q = R2([e[0] + i * 3, e[1]]); L.rect(q[0], q[1] - 3, 2, 4, AS[2]); L.px(q[0], q[1] - 3, AS[3]); }
  }, { sep: INK, sepAll: true });
  if (Bo) Fr.part((L) => { const a = bk.k === 'shut' ? Bo.at(-15, 14) : Bo.at(-22, 16), b = g.at(2, bk.front ? 13 : -6); chain(L, a, b, IR, { sag: clamp(26 - len(sub(a, b)) * 0.3, 4, 16) - late.up * 0.5, pitch: 4, w: 1 }); });
  Fr.part((L) => arm(L, g.armN, false, p, late, p.q === 'hand' ? { hand: 'none' } : { hand: p.handN || 'open', ha: p.haN }), { sep, sepAll: true });
  if (p.q === 'hand') Fr.part((L) => { quill(L, g.armN.hand, qa, p); gripOn(L, W, 0, false); }, { sep: INK, sepAll: true });
  if (free) Fr.part((L) => quill(L, W.o, qa, p), { sep: INK, sepAll: true });
  if (p.clip) clipRow(Fr.img, Fr.oy + 1);
  rim(Fr.img, { up: 1, cap: 1, keep: (c) => LN.includes(c) });
  despeckle(Fr.img, { keep: GLINT }); tidy(Fr.img); tidy(Fr.img);
  if (p.crumble) Fr.img = crumble(Fr.img, p.crumble, Fr.oy + 1, { seed: 7, cell: 10, spread: 46 });
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 7, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  if (!p.raw) Fr.finish();
  const un = (q) => (q ? [q[0] - Fr.ox, q[1] - Fr.oy] : [0, 0]);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { nib: W ? un(W.at(D.NIB, 0)) : un(g.armN.hand), hand: un(g.armN.hand), book: Bo ? un(Bo.o) : un(g.armF.hand), eye: un(hd.eye), lamp: un(lampC), hip: g0.hip } };
}
// fallen out of the air: the robe pooled on the boards about him
function heapRobe(L, g, p) {
  const hip = g.hip, y1 = hip[1] + (p.heap || 20);
  for (const [dx, a, n, dy] of [[-52, 98, 13, 0], [-34, 76, 12, -2], [50, -84, 13, 0], [34, -104, 12, -3]]) { const J = joint([hip[0] + dx, y1 - 3 + dy], a, 6), m = sculpt(L, J.pts([[0, -3.6], [n - 2, -3.6], [n, -1.6], [n, 3.6], [0, 3.6]]), VL, { bevel: 1.2, base: 0.74, contrast: 0.36 }); inlay(L, m, (t) => { for (let r = 3; r < n - 1; r += 3) { const a0 = J.at(r, -2), a1 = J.at(r, 2); t.line(a0[0], a0[1], a1[0], a1[1], IK[2]); } }); }
  hang(L, [g.at(2, -12), [hip[0] - 28, y1 - 12], [hip[0] - 46, y1]], [g.at(2, 13), [hip[0] + 26, y1 - 13], [hip[0] + 42, y1]], VL, { folds: 4.4, depth: 0.46, base: 0.46, phase: 0.3, lean: 0.5, turn: 0.24, seed: 3, wave: 0.2, trim: [IK[0], IK[1], IK[2], IK[3]], trimW: 4, band: GD.slice(1, 4), bandW: 1.2 });
}

// ---------------------------------------------------------------- missiles, script and marks
// a razor leaf flying along rig angle a: a leaf of vellum with its lines of ink, the leading edge bright, a corner curled
function page(L, a, c) {
  const J = joint(c, a, 0), m = sculpt(L, J.pts([[-7, -4.4], [5, -4.6], [7.4, -2.4], [7, 4.4], [-5.4, 4.6], [-7.4, 2]]), VL, { bevel: 1.4, base: 0.78, contrast: 0.4 });
  inlay(L, m, (t) => { for (const tt of [-2.2, 0.4, 2.8]) { const a0 = J.at(-4.6, tt), a1 = J.at(4 - (tt > 2 ? 3 : 0), tt); t.line(a0[0], a0[1], a1[0], a1[1], IK[2]); } });
  const e0 = J.at(7.2, -2.6), e1 = J.at(6.8, 4.2); L.line(e0[0], e0[1], e1[0], e1[1], VL[6]);
}
// a heavy folio tumbling end over end
function folio(L, a, c, R) {
  const J = joint(c, a, 0), w = 9, h = 6;
  L.poly(J.pts([[w - 1, -h + 1.4], [w + 1.6, -h + 2], [w + 1.6, h - 2], [w - 1, h - 1.4]]), (x, y) => (Math.floor(J.st(x, y)[1] + 20) % 2 ? VL[5] : VL[3]));
  const m = sculpt(L, J.pts([[-w, -h], [w, -h], [w, h], [-w, h]]), R, { bevel: 1.8, base: 0.5, contrast: 0.55 });
  for (const s2 of [-w + 2.4, -w + 5.4]) engrave(L, [J.at(s2, -h), J.at(s2, h)], R, m, { dark: 0, light: R.length - 2 });
  for (const [s2, t] of [[w - 2.4, -h + 0.4], [w - 2.4, h - 2.4]]) { const q = R2(J.at(s2, t)); L.rect(q[0], q[1], 2, 2, GD[3]); L.px(q[0], q[1], GD[5]); }
  const q = R2(J.at(1, -0.5)); L.rect(q[0] - 2, q[1] - 1, 4, 2, GD[2]); L.px(q[0] - 2, q[1] - 1, GD[4]);
}
// the burning script of the erasure: four runes of the castle's old hand, each written (wet ink), kindling, and white
const RUNES = [['.X..X.', 'XXXXXX', '.X..X.', '.X..X.', 'XX..XX'], ['XXXX..', 'X..X..', 'XXXXXX', '...X.X', '..XXX.'], ['X....X', '.X..X.', '..XX..', '.X..X.', 'XXXXXX'], ['.XXX..', 'X...X.', 'X.X.XX', 'X...X.', '.XXX..']];
function rune(i, k) { const img = new Img(22, 20), R = k === 0 ? [IK[3], IK[4]] : k === 1 ? [LN[2], LN[3]] : [LN[4], LN[4]];
  RUNES[i].forEach((r, j) => { for (let x = 0; x < 6; x++) if (r[x] === 'X') img.rect(5 + x * 2, 5 + j * 2, 2, 2, j === 0 ? R[1] : R[0]); });
  if (k === 0) img.outline(IK[0]); else if (k === 1) { img.outline(LN[1]); img.outline(LN[0]); } else { img.outline(LN[3]); img.outline(LN[2]); img.outline(LN[0]); } return img; }
// an ink blot left on the boards by the nib
function blot(k) { const img = new Img(40, 6), w = [14, 18, 12][k]; for (let x = -w; x <= w; x++) { const h = Math.max(1, Math.round(2.4 * Math.sqrt(1 - (x / (w + 1)) ** 2))); for (let y = 0; y < h; y++) img.px(20 + x, 5 - y, y === h - 1 ? IK[2] : IK[1]); } img.rect(20 - w + 3, 3, 2, 1, IK[3]); return img; }
// the glare of his spectacles once the Ledger is torn: a four-pointed star, two sizes
function flare(k) { const n = k ? 9 : 6, img = new Img(n * 2 + 1, n * 2 + 1); for (let i = -n; i <= n; i++) { const c = Math.abs(i) < n * 0.4 ? LN[4] : Math.abs(i) < n * 0.75 ? LN[3] : LN[2]; img.px(n + i, n, c); img.px(n, n + i, c); } img.rect(n - 1, n - 1, 3, 3, LN[4]); if (k) for (const [dx, dy] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) img.px(n + dx, n + dy, LN[3]); return img; }
// where a noise was made in the hush: rings of it going out, three sizes
function hark(k) { const r = [4, 7, 10][k], img = new Img(26, 26); for (let a = 0; a < 64; a++) { const an = (a / 64) * Math.PI * 2; if (k && (a % 16) > 10) continue; const x = Math.round(13 + Math.cos(an) * r), y = Math.round(13 + Math.sin(an) * r * 0.8); img.rect(x, y, 1, 1, k === 2 ? LN[1] : LN[3]); if (k < 2) img.px(x, y + 1, LN[1]); } if (!k) img.rect(12, 12, 2, 2, LN[4]); return img; }

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const P0 = (o) => ({ ...o });
const OPEN = (a = 66, k = 'open') => ({ k, a, front: 1 }), SHUT = (a = 80, front = 1) => ({ k: 'shut', a, front });
const CARRY = { hN: [9, -62], qa: 62 };                    // the quill carried low at his side, the nib forward and down
export function anims() {
  const A = {};
  // ---- at rest he reads what he writes: the Ledger open on the far arm, the nib scratching, the leaves under the
  // hem lifting in turn, everything that hangs from him a beat behind the slow rise and fall of the hover
  const BOB = [0, -0.7, -1.6, -2.2, -1.6, -0.7], UPS = [1, -1.4, -1.6, 0, 1.4, 1.6], PEN = [[47, -86], [49, -85], [51, -86], [49, -87], [47, -87], [46, -86]];
  A.idle = { loop: true, frames: BOB.map((y, i) => f(10, P0({ hip: [0, -72 + y], curl: 12 - (i === 2 || i === 3 ? 2 : 0), nod: 2 + (i > 2 ? 2 : 0), up: UPS[i], ph: i * 1.05, hN: [PEN[i][0], PEN[i][1] + y], hF: [29, -62 + y], sw: [0, 0.4, 0.8, 0.4, -0.2, -0.4][i], lampA: [0, 5, 7, 3, -4, -6][i] }))) };
  // ---- under way: the trunk goes first and the cloth is left streaming behind it; backing off, it swings out before him
  A.glide = { loop: true, frames: [0, 1, 2, 3].map((i) => f(8, P0({ hip: [2, -72 + [0, -1, 0, 1][i]], lean: 24, curl: 6, nod: -12, sw: [6, 7, 6, 5][i], up: [1, 0, -1, 0][i], ph: i * 1.6, ...CARRY, hF: [26, -66], book: OPEN(60) }))) };
  A.back = { loop: true, frames: [0, 1, 2, 3].map((i) => f(8, P0({ hip: [-2, -72 + [0, -1, 0, 1][i]], lean: 2, curl: 16, nod: 0, sw: [-4, -5, -4, -3][i], up: [1, 0, -1, 0][i], ph: i * 1.6, ...CARRY, hF: [27, -64] }))) };
  // ---- the folio flurry: he rears, swings the Ledger up before his face and riffles it, the lenses kindling; then
  // the whole of him snaps forward behind the book flung open at arm's length
  const rf = (k, o) => P0({ hip: [-3, -73], lean: 4, curl: 10, nod: -8, sw: -2, ...CARRY, hF: [38, -92], book: OPEN(84, k), glow: 2, ...o });
  A.riffle = { loop: false, frames: [f(6, P0({ hip: [-1, -72], lean: 8, nod: -4, sw: -1, ...CARRY, hF: [34, -76], book: OPEN(74), glow: 1 })), f(5, rf('r0', { glow: 1 })), f(5, rf('r1', { glow: 1, ph: 1 })), f(5, rf('r2', { ph: 2 })), f(5, rf('r0', { ph: 3, hip: [-4, -73.6] })), f(5, rf('r1', { ph: 4, hip: [-4, -73.6] })), f(8, rf('r2', { hip: [-6, -74], lean: -2, nod: -12, sw: -3, ph: 5 }))] };
  A.fling = { loop: false, frames: [f(3, P0({ hip: [6, -70], lean: 30, curl: 6, nod: -18, sw: 6, up: 2, flare: 3, ...CARRY, hN: [-6, -66], qa: 78, hF: [64, -96], book: OPEN(100, 'r1'), glow: 2, mouth: 1, smear: [[30, -112], [50, -116], [70, -110], [82, -96]], smearSide: -1, smearW: 6 })),
    f(14, P0({ hip: [7, -70], lean: 32, curl: 6, nod: -18, sw: 3, up: -1, ...CARRY, hN: [-6, -66], qa: 78, hF: [66, -94], book: OPEN(102), glow: 1, mouth: 1, ph: 2 })),
    f(8, P0({ hip: [3, -71], lean: 20, nod: -6, sw: -2, ...CARRY, hF: [44, -76], book: OPEN(80) })), f(6, P0({ sw: -1, hN: [40, -84], qa: 10 }))] };
  // ---- the quill lance. The tell: the quill drawn back level past his ear like a javelin, the Ledger shut and held
  // out before him for the aim, the nib dripping; for the dive it is raised high, the nib tipped down at the boards
  const drw = (o) => P0({ hip: [-5, -72], lean: -2, curl: 8, nod: -10, sw: -4, hN: [-12, -103], qa: 92, hF: [38, -80], book: SHUT(84), glow: 2, ...o });
  A.draw = { loop: false, frames: [f(6, P0({ hip: [-2, -72], lean: 6, curl: 10, nod: -6, sw: -2, hN: [14, -92], qa: 110, hF: [34, -72], book: SHUT(76), glow: 1, ink: 1 })), f(10, drw({ ink: 2 })), f(10, drw({ hip: [-6, -72.6], sw: -5, ink: 3, lean: -4, ph: 2 }))] };
  const drd = (o) => P0({ hip: [-4, -74], lean: 2, curl: 4, nod: 4, sw: -3, up: -2, bN: -1, hN: [-8, -136], qa: 44, hF: [36, -70], book: SHUT(70), glow: 2, ...o });
  A.drawDive = { loop: false, frames: [f(6, P0({ hip: [-2, -73], lean: 6, curl: 8, nod: 0, sw: -2, hN: [10, -116], qa: 70, hF: [34, -70], book: SHUT(74), glow: 1, ink: 1 })), f(10, drd({ ink: 2 })), f(10, drd({ hip: [-5, -74.6], sw: -4, ink: 3, ph: 2 }))] };
  const lnc = (o) => P0({ hip: [4, -70], lean: 44, curl: 2, nod: -34, sw: 10, up: 2, flare: -2, hN: [76, -90], qa: 90, hF: [-22, -74], bF: -1, book: SHUT(40, 0), glow: 1, mouth: 1, ...o });
  A.lance = { loop: false, frames: [f(3, lnc({ glow: 2, sw: 7, smear: [[-6, -98], [40, -96], [84, -93], [108, -91]], smearSide: -1, smearW: 7 })), f(6, lnc({ ph: 1 })), f(6, lnc({ ph: 3, sw: 11, up: 3 }))] };
  A.lanceEnd = { loop: false, frames: [f(8, P0({ hip: [3, -71], lean: 26, curl: 6, nod: -14, sw: -4, hN: [54, -84], qa: 100, hF: [10, -62], book: SHUT(70) })), f(8, P0({ hip: [0, -72], lean: 10, sw: -3, hN: [42, -82], qa: -10, hF: [26, -64], book: SHUT(70) }))] };
  const dv = (o) => P0({ hip: [2, -72], lean: 62, curl: 4, nod: -30, sw: 8, up: 9, hN: [56, -52], qa: 45, hF: [-26, -92], bF: -1, book: SHUT(20, 0), glow: 1, mouth: 1, ...o });
  A.dive = { loop: false, frames: [f(3, dv({ glow: 2, smear: [[18, -118], [44, -86], [66, -60], [80, -42]], smearSide: -1, smearW: 7 })), f(6, dv({ ph: 1 })), f(6, dv({ ph: 3, up: 11 }))] };
  // the nib driven into the boards: he comes down onto his hem behind it, low and open, and works it loose
  const stk = (o) => P0({ hip: [-2, -52], lean: 44, curl: 16, nod: -6, sw: 0, up: 3, clip: 1, hN: [47, -27], qa: 26, hF: [22, -40], book: SHUT(74), glow: 1, ...o });
  A.stuck = { loop: false, frames: [f(4, stk({ hip: [0, -50], lean: 50, up: -6, sw: -5, glow: 2, mouth: 1 })), f(12, stk({ up: 5, sw: 2 })), f(12, stk({ hip: [-4, -53], lean: 40, hN: [46, -28], qa: 25, sw: 1, ph: 2 }))] };
  A.pull = { loop: false, frames: [f(6, P0({ hip: [-6, -58], lean: 24, curl: 14, nod: -8, sw: 3, up: -3, clip: 1, hN: [40, -36], qa: 30, hF: [20, -48], book: SHUT(74), mouth: 1 })), f(8, P0({ hip: [-4, -70], lean: 4, curl: 10, nod: -10, sw: -3, up: -5, hN: [34, -96], qa: 140, hF: [24, -62], book: SHUT(74), smear: [[58, -6], [64, -50], [56, -92], [44, -122]], smearSide: 1, smearW: 6 })), f(8, P0({ sw: -2, up: 2, hN: [40, -84], qa: 10, book: SHUT(70) }))] };
  // ---- the shelf-fall: the Ledger shut and heaved up over his head in both hands, his head thrown back, crying out;
  // then brought down like a gavel
  const smn = (o) => P0({ hip: [-2, -75], lean: -6, curl: -4, nod: -26, sw: -2, up: -4, bN: -1, hN: [22, -142], q: 'none', handN: 'claw', haN: 170, hF: [10, -144], book: { ...SHUT(92), off: [4, -14] }, glow: 2, mouth: 2, ...o });
  A.summon = { loop: false, frames: [f(6, P0({ hip: [-1, -73], lean: 4, curl: 6, nod: -10, sw: -1, up: -2, hN: [30, -108], q: 'book', qa: 196, hF: [24, -104], book: SHUT(84), glow: 1 })), f(12, smn({ q: 'book', qa: 200 })), f(12, smn({ q: 'book', qa: 200, hip: [-2, -75.6], ph: 2, up: -3 }))] };
  A.slam = { loop: false, frames: [f(3, P0({ hip: [4, -68], lean: 34, curl: 18, nod: 6, sw: 4, up: 8, flare: 4, hN: [44, -66], q: 'book', qa: 250, handN: 'claw', hF: [40, -62], book: { ...SHUT(118), off: [4, -8] }, glow: 2, mouth: 1, smear: [[14, -160], [40, -140], [54, -108], [56, -74]], smearSide: -1, smearW: 8 })),
    f(14, P0({ hip: [4, -66], lean: 36, curl: 20, nod: 8, sw: 1, up: -3, hN: [44, -64], q: 'book', qa: 250, handN: 'claw', hF: [40, -60], book: { ...SHUT(118), off: [4, -8] }, glow: 1, ph: 2 })), f(10, P0({ sw: -2, up: 2, hN: [40, -84], qa: 10 }))] };
  // ---- half his life: he hugs the Ledger shut, then tears it open; its leaves burst out and go round him
  const tr = (k, o) => P0({ hip: [-2, -75], lean: -8, curl: -6, nod: -24, sw: -3, up: -5, flare: 4, hN: [52, -104], qa: 174, hF: [-16, -142], bF: -1, book: { k, a: 100, front: 0, off: [-2, -14] }, glow: 2, mouth: 2, torn: 1, ...o });
  A.tear = { loop: false, frames: [f(8, P0({ hip: [2, -68], lean: 26, curl: 22, nod: 18, sw: 2, up: 4, hN: [30, -70], q: 'book', qa: 190, handN: 'claw', hF: [26, -66], book: SHUT(80), glow: 1 })), f(6, tr('r0', { up: -8 })), f(10, tr('r1', { ph: 1 })), f(10, tr('r2', { ph: 2, hip: [-2, -75.6] })), f(10, tr('r0', { ph: 3 }))] };
  // ---- the erasure: the Ledger read from, the quill drawn through the air in three strokes
  const wr = (o) => P0({ hip: [0, -72], lean: 16, curl: 8, nod: -8, hF: [24, -60], book: OPEN(62), glow: 2, ...o });
  A.write = { loop: false, frames: [f(8, wr({ lean: 6, sw: -2, hN: [22, -134], qa: 160, glow: 1 })), f(6, wr({ lean: 14, sw: 2, hN: [52, -120], qa: 124 })), f(6, wr({ lean: 22, sw: 4, hN: [62, -100], qa: 98, smear: [[40, -152], [68, -140], [86, -120], [94, -102]], smearSide: -1, smearW: 5 })), f(6, wr({ lean: 24, sw: 4, hN: [58, -80], qa: 70, smear: [[94, -100], [94, -86], [88, -74], [80, -66]], smearSide: -1, smearW: 5 })), f(12, wr({ lean: 18, sw: -1, hN: [46, -74], qa: 50, glow: 1 })), f(8, P0({ sw: -1 }))] };
  // ---- THE HUSH: the quill laid in the shut Ledger, one long finger raised to his lips, the lamp turned down; he
  // hangs and listens. A noise turns his head (the lenses flare); struck, he starts out of the air
  const hs = (o) => P0({ hip: [0, -72], lean: 4, curl: 14, nod: -8, q: 'tuck', hF: [22, -66], book: SHUT(80), handN: 'point', haN: 176, hN: [40, -104], glow: 1, lamp: 0, ...o });
  A.hushUp = { loop: false, frames: [f(7, P0({ lean: 8, sw: -1, q: 'tuck', hF: [26, -64], book: SHUT(74), handN: 'open', haN: 130, hN: [44, -80], glow: 1 })), f(7, hs({ hN: [44, -94], haN: 160, glow: 1, lamp: 1 })), f(10, hs({ sw: -1 }))] };
  A.hush = { loop: true, frames: [f(14, hs({})), f(14, hs({ hip: [0, -72.8], nod: -10, up: -1, ph: 1.4 })), f(14, hs({ hip: [0, -73.4], nod: -6, ph: 2.8 })), f(14, hs({ hip: [0, -72.6], nod: -4, up: 1, ph: 4.2 }))] };
  A.glare = { loop: false, frames: [f(5, hs({ lean: 0, nod: -22, glow: 2, sw: -2, lampA: 14 })), f(9, hs({ lean: 2, nod: -18, glow: 2, sw: 1 }))] };
  const fl = (o) => P0({ lean: -16, curl: -8, nod: -30, handN: 'open', haN: 150, handF: 'open', haF: 200, specs: 'hang', glow: 2, mouth: 2, lamp: 0, ...o });
  A.startle = { loop: false, frames: [f(4, fl({ hip: [-3, -78], sw: -5, up: -6, hN: [46, -134], hF: [-28, -128], bF: -1, lampA: -30, book: { ...SHUT(60), at: [30, -70] }, q: [58, -122], qa: 140 })), f(6, fl({ hip: [-5, -76], sw: -3, up: 6, hN: [40, -140], hF: [-32, -120], bF: -1, lean: -24, lampA: 20, book: { ...SHUT(100), at: [28, -52] }, q: [66, -112], qa: 200 }))] };
  A.drop = { loop: true, frames: [f(4, fl({ hip: [-4, -70], lean: -20, up: 14, sw: -2, hN: [34, -142], hF: [-30, -132], bF: -1, flare: 5, book: { ...SHUT(74), at: [22, -74] }, q: [64, -92], qa: 250 })), f(4, fl({ hip: [-4, -70], lean: -22, up: 16, sw: -1, hN: [36, -140], hF: [-28, -134], bF: -1, flare: 6, ph: 2, book: { ...SHUT(80), at: [22, -78] }, q: [64, -100], qa: 280 }))] };
  // fallen: in a heap of his robe on the boards, groping for the spectacles that hang on their cord; the Ledger lies
  // by him on its chain, the quill where it fell
  const hp = (o) => P0({ hip: [-4, -30], lean: 24, curl: 26, nod: 22, heap: 26, clip: 1, q: [64, -4], qa: 86, handN: 'claw', haN: 60, hN: [40, -8], hF: [8, -16], handF: 'claw', haF: 20, book: { k: 'shut', a: 14, front: 1, at: [26, -10] }, specs: 'hang', glow: 0, lamp: 0, ...o });
  A.land = { loop: false, frames: [f(5, hp({ hip: [-4, -24], lean: 34, curl: 30, nod: 30, hN: [34, -4], mouth: 2, lampA: 30, q: [60, -16], qa: 70 })), f(7, hp({ hip: [-4, -28], lean: 28, lampA: -18, mouth: 1 }))] };
  A.heap = { loop: true, frames: [f(12, hp({})), f(12, hp({ hN: [46, -9], haN: 70, nod: 18 })), f(12, hp({ hN: [36, -10], haN: 50, lean: 22, nod: 24 }))] };
  A.gather = { loop: false, frames: [f(8, hp({ hN: [34, -52], haN: 150, nod: 10, lean: 20 })), f(8, P0({ hip: [-3, -48], lean: 14, curl: 16, up: -8, clip: 1, hN: [52, -30], qa: 70, hF: [22, -30], book: SHUT(40), glow: 1, lamp: 1 })), f(8, P0({ hip: [-1, -66], up: -6, sw: -1, glow: 2, hN: [40, -82], qa: 10, book: SHUT(70) })), f(6, P0({ up: 3 }))] };
  // ---- struck while he drifts: the head snaps back, the Ledger is hugged in, the cloth is flung on past him
  A.hurt = { loop: false, frames: [f(4, P0({ hip: [-4, -72], lean: -8, curl: 2, nod: -22, sw: -6, up: 2, hN: [30, -100], qa: 6, hF: [18, -72], book: OPEN(50), glow: 2, mouth: 1, lampA: 24 })), f(5, P0({ hip: [-5, -73], lean: -4, curl: 6, nod: -12, sw: -3, hN: [36, -94], qa: -10, hF: [22, -68], book: OPEN(58), glow: 2 })), f(5, P0({ hip: [-2, -72], lean: 8, sw: 2, hN: [44, -88], qa: -26 }))] };
  // ---- the end: he arches back with his arms flung wide, the Ledger and the quill go from his hands, the face goes
  // from the cowl, and the empty robe comes apart in leaves
  const dd = (o) => P0({ q: 'none', book: { k: 'none' }, handN: 'open', handF: 'open', glow: 2, mouth: 2, ...o });
  const empty = { face: false, specs: 'hang', lamp: 0, glow: 0, handN: 'none', handF: 'none', q: 'none', book: { k: 'none' }, hip: [-2, -66], lean: 16, curl: 30, nod: 30, sw: -2, up: 6, hN: [24, -62], hF: [6, -60], torn: 1 };
  A.death = { loop: false, frames: [f(6, P0({ hip: [-3, -74], lean: -12, curl: -6, nod: -28, sw: -6, up: -3, hN: [50, -128], qa: 150, hF: [-26, -124], bF: -1, book: { k: 'r1', a: 60, front: 0 }, glow: 2, mouth: 2, lampA: 30 })),
    f(10, dd({ hip: [-5, -76], lean: -20, curl: -10, nod: -34, sw: -3, up: -6, flare: 5, hN: [44, -140], haN: 160, hF: [-34, -130], haF: 210, bF: -1, lampA: -24 })),
    f(8, dd({ hip: [-4, -72], lean: -6, curl: 10, nod: 4, sw: 2, up: 4, hN: [36, -100], haN: 120, hF: [-20, -90], haF: 240, bF: -1, face: false, specs: 'hang', lamp: 0, glow: 0, mouth: 0 })),
    f(8, P0(empty)), ...[0.25, 0.5, 0.75, 1].map((k) => f(7, P0({ ...empty, crumble: k })))] };
  // what hangs from him is a frame late: each frame carries the cloth of the one before it
  for (const an of Object.values(A)) { const n = an.frames.length; an.frames.forEach((fr, i) => { const q = an.frames[an.loop ? (i + n - 1) % n : Math.max(0, i - 1)].p; fr.late = { sw: q.sw || 0, up: q.up || 0 }; }); for (const fr of an.frames) fr.p = { ...fr.p, late: fr.late }; }
  return A;
}

export function bake() {
  const B = bakeAnims('stacks', anims(), (p) => drawArchivist(p, p.late), new Atlas(2048), 'la');
  angled(B, 'page', 16, 24, (L, a, c) => page(L, a, c));
  angled(B, 'book', 8, 30, (L, a, c) => folio(L, a, c, CB));
  angled(B, 'bookb', 8, 30, (L, a, c) => folio(L, a, c, GL));
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) addStill(B, `rune_${i}_${k}`, rune(i, k), 11, 10, 'rune');
  for (let k = 0; k < 3; k++) addStill(B, `blot_${k}`, blot(k), 20, 5, 'blot');
  for (let k = 0; k < 2; k++) { const im = flare(k); addStill(B, `flare_${k}`, im, im.w >> 1, im.h >> 1, 'flare'); }
  for (let k = 0; k < 3; k++) addStill(B, `hark_${k}`, hark(k), 13, 13, 'hark');
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('_stacks_archivist.mjs')) {
  const out = process.env.OUT || '/tmp/out/', only = process.argv[2];
  if (only === 'audit') {   // every pose before its outline: colours off the master ramps, soft pixels, orphans, the largest flat run
    let off = 0, soft = 0, orphan = 0, n = 0, flat = 0, frames = 0; const offs = new Set();
    for (const [name, an] of Object.entries(anims())) for (const fr of an.frames) { if (fr.p.crumble) continue; const r = drawArchivist({ ...fr.p, raw: 1 }, fr.p.late), a = audit(r.img); frames++; off += a.off; soft += a.soft; orphan += a.orphan; n += a.n; a.offs.forEach((c) => offs.add(c)); flat = Math.max(flat, flattest(r.img)[1]); if (a.orphan > 12) console.log(name, 'orphans', a.orphan); }
    console.log(frames, 'poses,', n, 'px: off the ramps', off, [...offs].join(' '), '| soft', soft, '| orphans', orphan, '| largest flat run', flat, 'px');
  } else if (only === 'head') { const r = drawArchivist({}), bg = new Img(r.img.w, r.img.h); bg.rect(0, 0, bg.w, bg.h, C('#24223f')); bg.blit(r.img, 0, 0); bg.crop(r.ox - 20, r.oy - 170, 100, 80).save(out + 'head.png', 8); }
  else if (only === 'rest') { const r = drawArchivist({}), b = r.img.bounds(); const bg = new Img(r.img.w, r.img.h); bg.rect(0, 0, bg.w, bg.h, C('#24223f')); bg.blit(r.img, 0, 0); bg.crop(b.x - 6, b.y - 6, b.w + 12, b.h + 12).save(out + 'rest.png', 4); }
  else { const { preview, atlas } = bake(), fr = preview.filter((q) => (only ? q.anim.startsWith(only) : true) && q.i !== '');
    contact(fr, { cols: +(process.argv[4] || 7), cell: [230, 230], origin: [110, 196], title: 'THE LAST ARCHIVIST' }).save(out + 'sheet' + (only ? '_' + only : '') + '.png', +(process.argv[3] || 1));
    const b = atlas.build(); console.log(fr.length, 'frames; atlas', b.img.w, 'x', b.img.h); }
}

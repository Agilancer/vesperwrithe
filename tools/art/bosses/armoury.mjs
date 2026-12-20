import {castellans} from './_relics.mjs';
// The boss of the Armoury: THE TWIN CASTELLANS. Two knights in blued plate, the castle's last wardens, hollow now:
// what moves in the armour is ash, and a dull ember in each visor slit. The Elder wears the oxblood surcoat and a gold
// coronet on his great helm and swings a two-handed greatsword; the Younger wears night blue and a tall spike on his
// helm, and fights behind a tower shield with a spear over its rim (in the second phase he throws the armoury's
// javelins from the racks).
//
// Each is drawn from a skeleton (hip, spine, shoulders, two-bone arms and legs solved to the hands and feet a pose asks
// for) with its plate, surcoat, helm and arms painted along it, facing right; the game mirrors them. The blade and the
// spear are painted at the heading each pose holds them, never turned.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, ribbon, cyl, cloth, dir, add, sub, len, ik2 } from '../rig.mjs';
import { BOSSES_2 as B2, ENV } from '../palette.mjs';
import { tone, lit3, ballShade, construct, Pack, sheetMain } from './stacks.mjs';

const PL = B2.plate, AS = B2.ash, EM = B2.lens, GD = ENV.gold, WD = ENV.wood, LE = ENV.leather || B2.ash, VOID = C('#06050c');
const PLF = [PL[0], PL[0], PL[1], PL[2], PL[3], PL[4]];                   // the far limbs: the plate a step into the dark
const TH = 38, SH = 38, ANK = 6, TOR = 50, UA = 30, FA = 28, BLADE = 92, SPEAR = 150;
const KN = {
  elder: { coat: B2.oxblood, mark: GD },
  younger: { coat: B2.nightcoat, mark: PL },
};
const BASE = { hx: 0, hy: 78, lean: 6, head: 0, fn: [14, 0], ff: [-12, 0], nh: [28, -94], fh: [24, -98], ne: -1, fe: -1, w: 150, blen: 1, sway: 0, sm: null, helm: true, shield: false, spear: false, sword: false };

// the figure; returns a Frame with anchors: tip (the weapon's point), hand
function knight(kind, pose) {
  const k = KN[kind], p = { ...BASE, ...(kind === 'elder' ? { sword: true } : { spear: true, shield: true }), ...pose }, F = new Frame(340, 300, 160, 280), T = (q) => F.P(q);
  const hip = [p.hx, -p.hy], u = dir(180 - p.lean), f = [-u[1], u[0]], neck = add(hip, u, TOR), waist = add(hip, u, 8);
  const shN = add(add(neck, u, -8), f, 1), shF = add(add(neck, u, -8), f, -6);
  const leg = (root, ft) => { const a = [ft[0], -ANK - ft[1]], r = ik2(root, a, TH, SH, 1); return { root, knee: r.mid, ank: r.end }; };
  const arm = (sh, h, side) => { const r = ik2(sh, h, UA, FA, side); return { sh, el: r.mid, hd: r.end }; };
  const lN = leg(add(hip, f, 3), p.fn), lF = leg(add(hip, f, -4), p.ff), aN = arm(shN, p.nh, p.ne), aF = arm(shF, p.fh, p.fe);
  const coat = (R, b = 0) => cloth(R, { folds: 2.4, depth: 0.16, bias: b });
  const drawLeg = (L, g, R, b) => {
    ribbon(L, [T(g.root), T(g.knee)], [21, 16], cyl(R, { bias: b - 0.08 }));
    ribbon(L, [T(g.knee), T(g.ank)], [16, 13], cyl(R, { bias: b - 0.12 }));
    const kq = T(g.knee); L.ellipse(kq[0], kq[1], 10, 9, ballShade(R, { bias: b }));
    const a = T(g.ank); ribbon(L, [[a[0] - 5, a[1] + 1], [a[0] + 4, a[1] + 4], [a[0] + 15, a[1] + 5]], [10, 9, 6], cyl(R, { bias: b }));   // the sabaton
  };
  const drawArm = (L, g, R, b, fist = true) => {
    ribbon(L, [T(g.sh), T(g.el)], [17, 14], cyl(R, { bias: b - 0.08 })); ribbon(L, [T(g.el), T(g.hd)], [15, 13], cyl(R, { bias: b - 0.12 }));
    const e = T(g.el); L.ellipse(e[0], e[1], 9, 9, ballShade(R, { bias: b }));
    if (fist) { const h = T(g.hd); L.ellipse(h[0], h[1], 8, 7.5, ballShade(R, { bias: b + 0.04 })); }
  };
  const sword = (L, hd, deg, blen = 1) => {
    const w = dir(deg), n = [-w[1], w[0]], at = (s, t = 0) => T(add(add(hd, w, s), n, t)), B = BLADE * blen;
    ribbon(L, [at(-16), at(-4)], [6, 6], (s) => tone(LE, 0.4 + s * 0.2), { flat: true });                         // the grip
    const pm = at(-18); L.ellipse(pm[0], pm[1], 4.5, 4.5, ballShade(GD));                                         // the pommel
    if (B > 4) ribbon(L, [at(8), at(8 + B * 0.85), at(8 + B)], [9, 7, 1], (s, uu) => (Math.abs(s) < 0.22 && uu < B * 0.7 ? PL[3] : s < -0.5 ? PL[4] : s > 0.5 ? PL[7] : PL[6]), { flat: true });
    ribbon(L, [at(4, -12), at(4, 12)], [6, 6], cyl(GD));                                                           // the cross
  };
  const spear = (L, hd, deg) => {
    const w = dir(deg), at = (s) => T(add(hd, w, s)), n = [-w[1], w[0]];
    ribbon(L, [at(-60), at(SPEAR - 80)], [5, 5], (s) => tone(WD, 0.45 + s * 0.25), { flat: true });
    const b = SPEAR - 80; ribbon(L, [at(b - 4), at(b + 8), at(b + 26)], [5, 10, 1], (s) => (s < -0.3 ? PL[4] : s > 0.3 ? PL[7] : PL[6]), { flat: true });
    const q = at(b - 2); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 5, 5, PL[3]); void n;
  };
  const helm = (L) => {
    const c = add(neck, u, 15), hu = u, hf = f;
    construct(L, T(c), 30, 0, (x, y) => {
      const s = x * hf[0] + y * hf[1], t = -(x * hu[0] + y * hu[1]);                  // s forward, t up along the spine
      if (t < -15 || t > 14 || Math.abs(s) > 12.5) return 0;
      if (t > 9 && Math.abs(s) > 12.5 - (t - 9) * 1.2) return 0;                      // the rounded crown
      const slit = t > 1 && t < 4 && s > -3; if (slit) return s > 6 ? EM[2] : s > 1 ? EM[1] : VOID;
      if (t < -2 && t > -9 && s > 2 && (Math.floor(s) + Math.floor(t)) % 3 === 0) return PL[1];   // breaths
      if (Math.abs(t - 0.5) < 0.7) return PL[2];                                       // the brow band
      return tone(PL, lit3(s / 13, -t / 16, 0.75) + (s > 8 ? 0.1 : 0));
    });
    if (kind === 'elder') { for (let i = -2; i <= 2; i++) { const q = T(add(add(c, hu, 14 + (i % 2 === 0 ? 3 : 0)), hf, i * 5)); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 2, 3, 4, GD[i % 2 === 0 ? 4 : 3]); } const a = T(add(c, hu, 14)); L.rect(Math.round(a[0]) - 12, Math.round(a[1]), 24, 3, GD[2]); }
    else ribbon(L, [T(add(c, hu, 13)), T(add(add(c, hu, 34), hf, -4))], [6, 1], cyl(PL));
  };
  const shield = (L) => {
    const c = add(add(aN.hd, [0, 4]), [6, 0]);
    construct(L, T(c), 46, 0, (x, y) => { const h = 36, w = 12 - Math.max(0, y - 18) * 0.55; if (y < -h || y > 40 || Math.abs(x) > w) return 0; if (Math.abs(x) > w - 2 || y < -h + 2) return PL[5];
      const dv = Math.abs(x) < 2 + Math.max(0, -y) * 0 && y > -24 && y < 20; if (dv) return PL[6];                          // the device: a silver pale
      if (y > -6 && y < -2 && Math.abs(x) < w - 2) return PL[6];
      return tone(k.coat, 0.55 - x / 30 - y / 120); });
    const b = T(c); L.ellipse(b[0], b[1] - 4, 3.5, 3.5, ballShade(PL));
  };
  const SEP = PL[0];
  // far side
  F.part((L) => drawLeg(L, lF, PLF, -0.1));
  if (!p.shieldOnly) F.part((L) => drawArm(L, aF, PLF, -0.1), { sep: SEP });
  if (p.spear && p.wpn !== false) F.part((L) => spear(L, aF.hd, p.w), { sep: SEP });
  if (p.sword && p.behind) F.part((L) => sword(L, aN.hd, p.w, p.blen), { sep: SEP });
  F.part((L) => drawLeg(L, lN, PL, 0), { sep: SEP, sepAll: true });
  // the surcoat's skirts, front and back, swinging
  F.part((L) => { const kn = (lN.knee[1] + lF.knee[1]) / 2 + 4;
    ribbon(L, [T(add(waist, f, 4)), T([hip[0] + 10 + p.sway, kn])], [20, 24], coat(k.coat), { flat: true });
    ribbon(L, [T(add(waist, f, -6)), T([hip[0] - 10 + p.sway * 1.3, kn + 2])], [18, 22], coat(k.coat, -0.12), { flat: true }); }, { sep: k.coat[0] });
  // the body: plate under a surcoat, a belt, the device on the breast
  F.part((L) => {
    ribbon(L, [T(hip), T(add(hip, u, TOR * 0.5)), T(add(neck, u, -2))], [30, 36, 32], coat(k.coat));
    const b0 = T(add(waist, u, -2)), b1 = T(add(waist, u, 2)); ribbon(L, [b0, b1], [28, 28], (s) => tone(LE, 0.3 + s * 0.15), { flat: true });
    const bk = T(add(add(waist, f, 6), u, 0)); L.rect(Math.round(bk[0]) - 2, Math.round(bk[1]) - 2, 4, 4, GD[4]);
    const m = T(add(add(hip, u, TOR * 0.68), f, 6)); L.ellipse(m[0], m[1], 5, 6, (x, y, uu, vv) => (Math.abs(uu) < 0.3 || Math.abs(vv) < 0.25 ? k.mark[k.mark.length - 2] : 0));
    const g = T(add(neck, u, -1)); L.ellipse(g[0], g[1], 8, 5, ballShade(PL));                                                // the gorget
  }, { sep: SEP, sepAll: true });
  if (p.helm) F.part(helm, { sep: SEP, sepAll: true });
  if (p.sword && !p.behind) F.part((L) => sword(L, aN.hd, p.w, p.blen), { sep: SEP, sepAll: true });
  if (p.carry) F.part((L) => spear(L, aF.hd, p.carry), { sep: SEP });
  // the near arm, its pauldron over the shoulder
  F.part((L) => { drawArm(L, aN, PL, 0.02); const s = T(add(shN, u, 2)); L.ellipse(s[0], s[1], 14, 12, ballShade(PL, { bias: -0.04 })); L.ellipse(s[0] - 1, s[1] + 5, 11, 3, (x, y, uu, vv) => (vv > 0 ? PL[2] : 0)); }, { sep: SEP, sepAll: true });
  if (p.shield) F.part(shield, { sep: SEP, sepAll: true });
  // a swing's smear: arcs of pale steel behind the blade
  if (p.sm) F.part((L) => { const [a0, a1, r0, r1] = p.sm, hd = p.sword ? aN.hd : aF.hd, n = 7, pts = [], ws = [];
    for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; pts.push(T(add(hd, dir(a), (r0 + r1) / 2))); ws.push((r1 - r0) * (0.2 + (0.6 * i) / n)); }
    ribbon(L, pts, ws, (s, uu, x, y) => { const t = uu / ((r1 + r0) * 0.5 * Math.abs((a1 - a0) * Math.PI / 180) || 1); if (t < 0.35 && hash(x >> 1, y >> 1, 7) > t * 2.6) return 0; return Math.abs(s) < 0.35 ? PL[6] : PL[5]; }, { flat: true }); });
  if(!p.fall) castellans(F,kind,shN,hip,aN.el,aN.hd,p.lean);
  F.finish();
  const wpnHand = p.sword ? aN.hd : aF.hd, wdeg = p.w, wl = p.sword ? 8 + BLADE * p.blen : SPEAR - 54;
  F.anchors = { tip: add(wpnHand, dir(wdeg), wl), hand: wpnHand };
  return F;
}
// what is left when the ash goes out of it: the plate fallen in a heap, the helm on top, the surcoat under it
function fallen(kind) {
  const k = KN[kind], F = new Frame(150, 60, 75, 52);
  F.part((L) => { ribbon(L, [F.P([-50, -4]), F.P([0, -10]), F.P([48, -3])], [10, 16, 8], cloth(k.coat, { folds: 3 })); });
  F.part((L) => { for (const [x, y, rx, ry] of [[-30, -10, 14, 8], [-8, -14, 16, 10], [16, -10, 13, 8], [34, -6, 10, 6]]) { const q = F.P([x, y]); L.ellipse(q[0], q[1], rx, ry, ballShade(PL, { bias: -0.05 })); } }, { sep: PL[0], sepAll: true });
  F.part((L) => { const q = F.P([-4, -26]); L.ellipse(q[0], q[1], 12, 12, ballShade(PL)); L.rect(q[0] - 2, q[1] - 2, 12, 3, VOID);
    if (kind === 'elder') L.rect(q[0] - 10, q[1] - 13, 20, 3, GD[3]); }, { sep: PL[0], sepAll: true });
  F.finish(); return F;
}
// a javelin in flight (16 headings) and a flake of ash
function javelin(deg) {
  const F = new Frame(80, 80, 40, 40), w = dir(deg), at = (s) => F.P([w[0] * s, w[1] * s]);
  F.part((L) => { ribbon(L, [at(-30), at(18)], [3, 3], (s) => tone(WD, 0.5 + s * 0.25), { flat: true }); ribbon(L, [at(16), at(24), at(34)], [4, 7, 1], (s) => (s < -0.3 ? PL[4] : PL[6]), { flat: true }); });
  F.finish({ selout: false }); return F;
}
// the rack of javelins on the armoury wall (k 0: full, 1: torn down), drawn by the game in front of the back wall
function rack(k) {
  const F = new Frame(90, 120, 45, 116);
  F.part((L) => { for (const y of [-100, -30]) ribbon(L, [F.P([-40, y]), F.P([40, y])], [7, 7], cyl(WD)); for (const x of [-38, 38]) ribbon(L, [F.P([x, -112]), F.P([x, 0])], [7, 7], cyl(WD)); });
  if (!k) F.part((L) => { for (let i = 0; i < 6; i++) { const x = -26 + i * 10.5; ribbon(L, [F.P([x, -6]), F.P([x + 1, -104])], [3, 3], (s) => tone(WD, 0.5 + s * 0.2), { flat: true }); ribbon(L, [F.P([x + 1, -102]), F.P([x + 1, -112]), F.P([x + 1, -122])], [3, 6, 1], (s) => (s < 0 ? PL[4] : PL[6]), { flat: true }); } }, { sep: PL[0] });
  else F.part((L) => { ribbon(L, [F.P([-30, -98]), F.P([10, -70])], [4, 4], (s) => tone(WD, 0.35 + s * 0.2), { flat: true }); });
  F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ the animations
const walk = (b0) => { const b = { hy: BASE.hy, ...b0 }; return [
  [8, { ...b, fn: [22, 0], ff: [-18, 0], hy: b.hy - 1, sway: -2 }], [8, { ...b, fn: [8, 6], ff: [-6, 0], hy: b.hy + 1, sway: 0 }],
  [8, { ...b, fn: [-16, 0], ff: [20, 0], hy: b.hy - 1, sway: 2 }], [8, { ...b, fn: [-4, 0], ff: [6, 6], hy: b.hy + 1, sway: 0 }]]; };
const E0 = { nh: [30, -92], fh: [26, -96], w: 150 };
export const ELDER = {
  idle: [[24, E0], [24, { ...E0, hy: 77, nh: [30, -91], fh: [26, -95] }]],
  walk: walk(E0),
  raise: [[8, { lean: 0, nh: [14, -128], fh: [10, -130], w: 175 }], [30, { lean: -6, nh: [-2, -150], fh: [-6, -152], w: 205, hy: 80 }]],
  cleave: [[3, { lean: 14, hy: 74, nh: [42, -128], fh: [38, -130], w: 105, fn: [24, 0], sm: [205, 105, 70, 104] }], [6, { lean: 26, hy: 66, nh: [48, -66], fh: [44, -70], w: 50, fn: [30, 0], ff: [-24, 0], sm: [105, 50, 70, 104] }], [26, { lean: 24, hy: 66, nh: [48, -64], fh: [44, -68], w: 50, fn: [30, 0], ff: [-24, 0] }]],
  back: [[8, { lean: 4, hy: 70, nh: [-10, -70], fh: [-14, -74], w: 260, behind: true }], [24, { lean: -4, hy: 64, nh: [-24, -60], fh: [-28, -64], w: 250, behind: true, fn: [18, 0], ff: [-26, 0] }]],
  reap: [[3, { lean: 20, hy: 58, nh: [20, -40], fh: [16, -44], w: 95, fn: [30, 0], ff: [-28, 0], sm: [250, 455, 70, 104] }], [6, { lean: 30, hy: 58, nh: [40, -42], fh: [36, -46], w: 100, fn: [32, 0], ff: [-28, 0], sm: [380, 460, 70, 104] }], [20, { lean: 22, hy: 62, nh: [40, -60], fh: [36, -64], w: 125, fn: [30, 0], ff: [-26, 0] }]],
  whirl: [[4, { lean: 8, hy: 70, nh: [36, -72], fh: [32, -76], w: 95, sm: [-90, 95, 70, 104] }], [4, { lean: 8, hy: 70, nh: [26, -74], fh: [22, -78], w: 60, blen: 0.35 }], [4, { lean: 8, hy: 70, nh: [-24, -74], fh: [-28, -78], w: 265, behind: true }], [4, { lean: 8, hy: 70, nh: [-6, -76], fh: [-10, -80], w: 180, blen: 0.05, behind: true }]],
  hurt: [[14, { lean: -12, hy: 74, nh: [20, -100], fh: [16, -104], w: 165, ff: [-22, 0] }]],
  death: [[16, { lean: 10, hy: 52, fn: [22, 0], ff: [-26, 26], nh: [30, -100], fh: [26, -104], w: 2, head: 10 }], [30, { lean: 34, hy: 44, fn: [24, 0], ff: [-30, 30], nh: [34, -94], fh: [30, -98], w: 4, head: 20 }]],
};
const Y0 = { nh: [26, -80], fh: [6, -110], w: 100, fe: -1 };
export const YOUNGER = {
  idle: [[26, Y0], [26, { ...Y0, hy: 77, nh: [26, -79], fh: [6, -109] }]],
  walk: walk(Y0),
  couch: [[8, { lean: 4, hy: 68, nh: [24, -72], fh: [-10, -66], w: 84 }], [26, { lean: 2, hy: 60, nh: [22, -64], fh: [-26, -60], w: 82, fn: [22, 0], ff: [-28, 0] }]],
  lunge: [[4, { lean: 26, hy: 58, nh: [14, -70], fh: [44, -54], w: 80, fn: [34, 0], ff: [-36, 0] }], [24, { lean: 30, hy: 56, nh: [12, -68], fh: [60, -48], w: 80, fn: [38, 0], ff: [-40, 0] }]],
  heave: [[8, { lean: -4, nh: [22, -80], fh: [-10, -130], w: 130, spear: false, carry: 130 }], [22, { lean: -10, hy: 76, nh: [22, -78], fh: [-24, -132], w: 122, spear: false, carry: 122 }]],
  hurl: [[4, { lean: 14, nh: [20, -82], fh: [40, -112], w: 110, spear: false }], [18, { lean: 18, hy: 74, nh: [18, -82], fh: [52, -96], w: 100, spear: false }]],
  hurt: [[14, { lean: -12, hy: 74, nh: [16, -86], fh: [0, -112], w: 110, ff: [-22, 0] }]],
  death: [[16, { lean: 10, hy: 52, fn: [22, 0], ff: [-26, 26], nh: [30, -40], fh: [0, -70], w: 160, head: 10, shield: false }], [30, { lean: 34, hy: 44, fn: [24, 0], ff: [-30, 30], nh: [34, -30], fh: [10, -52], w: 120, head: 20, shield: false }]],
};

export function bake() {
  const P = new Pack('armoury');
  for (const [who, A, kind] of [['e', ELDER, 'elder'], ['y', YOUNGER, 'younger']])
    for (const [nm, keys] of Object.entries(A)) P.anim(`${who}_${nm}`, keys.map(([dur, pose]) => ({ dur, key: `${kind}:${JSON.stringify(pose)}`, make: () => knight(kind, kind === 'elder' ? { ...E0, ...pose } : { ...Y0, ...pose }) })), nm === 'idle' || nm === 'walk' || nm === 'whirl');
  P.put('e_fallen', fallen('elder'), 'fallen'); P.put('y_fallen', fallen('younger'), 'fallen');
  P.angles('jav', 16, (d) => javelin(d), 'javelin');
  P.put('rack_0', rack(0), 'rack'); P.put('rack_1', rack(1), 'rack');
  // where the blade's point and the spear's are in the frames the game strikes with
  const tips = {}; for (const [who, A, kind] of [['e', ELDER, 'elder'], ['y', YOUNGER, 'younger']]) for (const [nm, keys] of Object.entries(A)) tips[`${who}_${nm}`] = keys.map(([, pose]) => knight(kind, kind === 'elder' ? { ...E0, ...pose } : { ...Y0, ...pose }).anchors.tip.map(Math.round));
  P.info('tips', tips);
  return P.done();
}
sheetMain(import.meta.url, bake, 'The Twin Castellans');

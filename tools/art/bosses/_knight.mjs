import {bench,cop,skirt} from './_relics.mjs';
// A huge man in plate, posed from a skeleton and painted part by part at the angle each pose needs (the Gate Captain
// and General Varkoth). The look comes from a style: colours, helm, pauldrons, what he carries. Everything is in frame
// space: facing right, feet on y = 0, the light from the upper front.
import { Frame, Img, C, clamp, lerp, dir, add, sub, len, ang, ikp, axes, lump, tone, lit, seg, unit, mid, dot2, smear, bladeSmear, arcSmear, sweepSmear, ribbon, across, P, P2, ENV, HERO, GORE, INK, bayer, hash, clipRow } from './_pk.mjs';

// the proportions of a man about 210 px tall
export const D = { torso: 70, ua: 44, fa: 42, th: 54, sh: 50, ankle: 10, head: 32 };
// the skeleton of a pose: p = { hip, lean, head, fn, ff, hn, hf } (feet: where the ankle stands over the ground, y = 0 floor)
export function bones(p, d = D) {
  const T = dir(180 - p.lean), F = [T[1] * -1, T[0]];   // up the spine, and forward across it
  const hip = p.hip, chest = add(hip, T, d.torso), neck = add(chest, dir(180 - p.lean * 0.6 - (p.nod || 0) * 0.4), 7);
  const head = add(neck, dir(180 - p.lean * 0.4 - (p.nod || 0)), d.head * 0.48);
  const shN = add(add(chest, T, -12), [F[0] * -1, F[1] * -1], -4), shF = add(shN, [-9, -3]);
  const hipN = add(hip, [3, 2]), hipF = add(hip, [-6, 0]);
  const ank = (f) => [f[0], f[1] - d.ankle];
  const legN = ikp(hipN, ank(p.fn), d.th, d.sh, -1), legF = ikp(hipF, ank(p.ff), d.th, d.sh, -1);
  const armN = ikp(shN, p.hn, d.ua, d.fa, p.bn ?? 1), armF = ikp(shF, p.hf, d.ua, d.fa, p.bf ?? 1);
  return { T, F, hip, chest, neck, head, shN, shF, hipN, hipF, kneeN: legN.mid, ankN: legN.end, kneeF: legF.mid, ankF: legF.end, elbN: armN.mid, handN: armN.end, elbF: armF.mid, handF: armF.end };
}

// ---------------------------------------------------------------- parts
const shadeR = (R, k) => R.slice(0, Math.max(2, R.length - k));
// a plate tube (cuisse, greave, vambrace): banded across, a hard crest of light along the lit side and a dark lame line
function tube(L, a, b, w0, w1, S, o = {}) {
  const R = o.dark ? shadeR(S.plate, o.dark) : S.plate, k = S.thin || 1;
  ribbon(L, [a, b], [w0 * k, w1 * k], (s, u, x, y, nx, ny) => {
    const k = Math.min(1, Math.abs(s)), l = lit(nx * s, ny * s, Math.sqrt(1 - k * k * 0.92));
    let c = tone(R, l * 0.82 - 0.04);
    if (l > 0.88 && Math.abs(s) < 0.7) c = R[R.length - 2];
    const rim = Math.abs(s);
    if(rim>.72&&rim<.84&&l>.2)c=R[R.length-1];
    // Fluting cut with the axis of each limb, buckles crossing it.
    if(!o.dark&&s>-.36&&s<-.19)c=R[1];
    const end=len(sub(b,a))-u;
    if(end>7&&end<13)c=end<9?R[0]:end<11?S.gold[2]:R[2];
    for (const t of o.lames || []) if (Math.abs(u - t * len(sub(b, a))) < 1) c = R[1];
    return c;
  });
}
// a rounded plate (couter, poleyn, pauldron lame): an ellipse with its own light
const cap = (L, c, rx, ry, R, bias = 0) => L.ellipse(c[0], c[1], rx, ry, lump(R, c[0], c[1], rx, ry, bias - 0.12));
// the foot in a sabaton: heel at ankle, toe forward; lift > 0 raises the toe (rig degrees)
function foot(L, ank, gy, S, o = {}) {
  const R = o.dark ? shadeR(S.plate, o.dark) : S.plate, h = 10, x = ank[0], y = Math.min(gy, ank[1] + 9), tilt = o.tilt || 0;
  const A = axes([x - 7, y], 90 - tilt);
  A.poly(L, [[0, 0], [0, -h], [8, -h - 1], [20, -6], [27, -2], [27, 0]], (s, t) => tone(R, lit(0, -1, 0.5) - s * 0.012 + (t < -h + 3 ? 0.18 : t > -2 ? -0.25 : 0)));
  cap(L, [ank[0], ank[1] + 2], 7, 6, R);
}
// cloth hanging from a line: top edge pts a..b, falling to length h, swung back by sw; folds from the light
function drape(L, top, h, R, o = {}) {
  const n = top.length, sw = o.swing || 0, pts = [...top];
  for (let i = n - 1; i >= 0; i--) { const t = i / (n - 1 || 1), q = top[i]; pts.push([q[0] - sw * (0.4 + t * 0.6) + (o.flare || 0) * (t - 0.5) * 2, q[1] + h * (o.taper ? 1 - o.taper * Math.abs(t - 0.5) : 1) + (o.hem ? Math.sin(t * 9 + (o.ph || 0)) * o.hem : 0)]); }
  const x0 = Math.min(...pts.map((q) => q[0])), x1 = Math.max(...pts.map((q) => q[0]));
  L.poly(pts, (x, y) => { const u = (x - x0) / (x1 - x0 || 1), f = Math.sin(u * (o.folds || 5) * Math.PI + (o.ph || 0)); return tone(R, 0.42 + f * 0.2 + (o.bias || 0) + (u - 0.5) * 0.3); });
}

// ---------------------------------------------------------------- the whole man
// S: style { plate, red, gold, helm: 'great'|'general', crest, shield, weapon: 'sword'|'halberd', cape } ; p: pose.
// Returns { img, ox, oy, pts }
export function paintKnight(p, S, o = {}) {
  const W = 560, H = 440, OX = 250, OY = 400, Fr = new Frame(W, H, OX, OY), B = bones(p, S.d || D), at = (q) => Fr.P(q);
  const red = S.red, gold = S.gold, sep = INK, J = S.joint ?? (S.thin ? 0.7 : 1);   // a thin man's joints are smaller knobs
  // a joint's plate; with S.capTop its top face catches the light (a flat facet, not a bead)
  const jc = (L, c, rx, ry, R, b) => { cap(L, c, rx, ry, R, b); if (S.capTop) L.ellipse(c[0] + rx * 0.15, c[1] - ry * 0.42, rx * 0.62, ry * 0.36, R[R.length - 2]); };
  const FK = S.fistK ?? J, pts = { hip: B.hip, head: B.head, hand: B.handN, chest: B.chest };
  // ---- the weapon's line, worked out first (the hands follow it)
  let wp = null;
  if (p.g) { const u = dir(p.wa), g = p.g; wp = { u, g, pom: add(g, u, -(S.grip || 14)), guard: add(g, u, 9), tip: add(g, u, 9 + (S.blade || 120)) }; pts.tip = wp.tip; pts.hand = g; }
  // ---- the cape, behind everything
  if (S.cape && !p.nocape) Fr.part((L, Q) => {
    const sw = (p.cape ?? 0) * 26, a = Q(add(B.shN, [-2, -4])), b = Q(add(B.shF, [-12, -2])), m = mid(B.shN, B.shF), low = (S.capeLen || 150) - (p.torn ? 30 : 0);
    const top = [a, Q(add(m, [-8, -6])), b];
    drape(L, top, low + (B.hip[1] + 100) * 0.4, S.capeR || red, { swing: 34 + sw, flare: 14, hem: p.torn ? 5 : 2, ph: p.cph || 0, folds: 4, bias: -0.18 });
    clipRow(L, Math.round(Fr.oy + Math.max(p.fn[1], p.ff[1])));
  });
  // ---- the regimental standard slung across his back (Varkoth's, until he plants it)
  if (S.lantern && !p.nolamp) Fr.part((L, Q) => { const base = Q(add(B.chest, B.T, -40)), top = add(base, [-34, -120]); seg(L, base, top, 5, 4, ENV.wood, 0); seg(L, top, add(top, [-16, 6]), 4, 4, ENV.wood, 0); if (!p.hl) { lanternPaint(L, add(top, [-16, 10]), p, S, S.lampK); if (S.lampPt) pts.lamp = sub(add(top, [-16, 10 + 12 * (S.lampK || 1)]), [Fr.ox, Fr.oy]); } });
  if (S.standard && !p.nostd) Fr.part((L, Q) => standardPaint(L, Q(add(B.chest, B.T, -44)), B.T, p, S, { lean: -0.75, len: 150 }));
  // ---- far leg, far arm and what it holds
  Fr.part((L, Q) => { tube(L, Q(B.hipF), Q(B.kneeF), 32, 23, S, { dark: 2 }); tube(L, Q(B.kneeF), Q(B.ankF), 23, 15, S, { dark: 2 }); jc(L, Q(B.kneeF), 9 * J, 8 * J, shadeR(S.plate, 2)); cop(L,Q(B.kneeF),Q(B.ankF),HERO.iron,gold,J*.88); foot(L, Q(B.ankF), Fr.oy + Math.min(0, p.ff[1]), S, { dark: 2, tilt: p.tf || 0 }); });
  const farArm = (L, Q) => { tube(L, Q(B.shF), Q(B.elbF), 24, 19, S, { dark: 2 }); tube(L, Q(B.elbF), Q(B.handF), 18, 23, S, { dark: 2 }); jc(L, Q(B.elbF), 7 * J, 7 * J, shadeR(S.plate, 2)); jc(L, Q(B.handF), 10 * FK, 9 * FK, shadeR(S.plate, 1)); };
  if (S.shield && p.sc && !p.noshield) {
    Fr.part(farArm, { sep });
    Fr.part((L, Q) => shieldPaint(L, Q, p, S), { sep });
    pts.sc = p.sc; pts.sTop = add(p.sc, [0, -58]); pts.sBot = add(p.sc, [0, 52]);
  } else Fr.part(farArm, { sep });
  // the lantern taken off its crook and held up in the far fist, hanging from it by its ring (the Lantern Provost's signal)
  const heldLamp = (L, Q) => { const h = Q(B.handF), k = S.lampK || 1; lanternPaint(L, add(h, [0, 8 * k]), p, S, k); if (S.lampPt) pts.lamp = add(B.handF, [0, 20 * k]); };
  if (S.lantern && p.hl && !p.nolamp && !S.lampOver) Fr.part(heldLamp, { sep });
  // ---- the body: tassets and tabard, cuirass, gorget
  Fr.part((L, Q) => {
    const A = axes(Q(B.hip), 180 - p.lean);
    // the cuirass: waist to the top of the chest, its front bellied forward
    A.poly(L, [[-6, -17], [20, -20], [44, -26], [62, -25], [74, -14], [76, 14], [60, 22], [32, 18], [6, 16], [-6, 14]], (s, t) => {
      const u = t / 24, v = (s - 38) / 42, w = Math.max(0, 1 - u * u * 0.8 - v * v * 0.6); let l = lit(-u * 0.9 + (p.lean > 0 ? 0.1 : 0), -v * 0.4 - 0.2, Math.sqrt(w));
      let c = tone(S.plate, l * 0.72 - 0.06); if (l > 0.9 && t > 6) c = S.plate[S.plate.length - 2]; if (Math.abs(s - 30) < 1 || Math.abs(s - 22) < 1) c = S.plate[1]; return c; });
    // the plackart's gold edge and the belt
    A.line(L, 30, -20, 30, 17, gold[1]); A.line(L, 31, -20, 31, 16, gold[3]);
    A.poly(L, [[-2, -19], [6, -19], [6, 17], [-2, 17]], (s, t) => tone(HERO.leather, 0.5 - t * 0.02 + (s > 4 ? 0.2 : 0)));
    A.poly(L, [[-2, -5], [7, -5], [7, 2], [-2, 2]], (s, t) => tone(gold, 0.7 - t * 0.03));
    // faulds: three plates over the hips under the belt
    for (let i = 0; i < 3; i++) { const s0 = -4 - i * 7; A.poly(L, [[s0, -19 - i], [s0 - 8, -20 - i * 1.5], [s0 - 8, 18 + i], [s0, 17]], (s, t) => tone(S.plate, lit(-t / 20, 0.3, 0.8) - 0.05 - i * 0.04)); A.line(L, s0 - 8, -18 - i * 1.5, s0 - 8, 16 + i, S.plate[1]); }
    // the tabard of his livery over the cuirass front, falling between the legs
    if (S.tabard !== false) {
      const sw = p.tab ?? 0, tl = p.tabLen || 0;
      // a panel of his red down the front of the cuirass and over the faulds to mid-thigh, its hem swinging
      A.poly(L, [[64, -4], [64, 18], [40, 20], [6, 20], [-44 - tl, 18 + sw * 0.6], [-48 - tl, 4 + sw * 0.8], [-44 - tl, -8 + sw], [6, -6], [40, -10]], (s, t) => {
        const f = Math.sin(t * 0.5 + s * 0.06 + (p.cph || 0)); return tone(red, 0.5 + (s < 0 ? f * 0.14 : 0) + t * 0.012 + (s > 6 ? 0.08 : -0.06)); });
      A.line(L, 6, -6, 6, 20, red[1]);
      markPaint(L, A.at(40, 7), S, 1);
    }
    // the gorget
    cap(L, Q(add(B.chest, B.T, 2)), 19, 10, S.plate, 0.05);
  }, { sep });
  // ---- near leg
  Fr.part((L, Q) => { tube(L, Q(B.hipN), Q(B.kneeN), 34, 24, S, { lames: [0.3, 0.6] }); tube(L, Q(B.kneeN), Q(B.ankN), 25, 16, S); jc(L, Q(B.kneeN), 10 * J, 9 * J, S.plate, 0.05); cop(L,Q(B.kneeN),Q(B.ankN),S.plate,gold,J);
    skirt(L,Q(B.hipN),Math.atan2(B.kneeN[1]-B.hipN[1],B.kneeN[0]-B.hipN[0])-Math.PI/2,S.plate,gold);
    foot(L, Q(B.ankN), Fr.oy + Math.min(0, p.fn[1]), S, { tilt: p.tn || 0 }); }, { sep });
  // ---- a long coat's skirts over both thighs (the Row Warden's), swinging with his stride
  if (S.coat) Fr.part((L, Q) => {
    const h = Q(B.hip), kn = Q(B.kneeN), kf = Q(B.kneeF), sw = p.tab ?? 0, low = Math.max(kn[1], kf[1]) + 14;
    const pts = [add(h, [-16, -14]), add(h, [24, -14]), [Math.max(kn[0], h[0] + 20) + 12 + sw, low - 4], [(kn[0] + kf[0]) / 2 + sw * 1.5, low + 6], [Math.min(kf[0], h[0] - 16) - 14 + sw * 2, low]];
    const x0 = Math.min(...pts.map((q) => q[0])), x1 = Math.max(...pts.map((q) => q[0]));
    L.poly(pts, (x, y) => { const u = (x - x0) / (x1 - x0 || 1), f = Math.sin(u * 4 * Math.PI + (p.cph || 0)); return tone(S.coat, 0.4 + f * 0.16 + (u - 0.5) * 0.3 - (y - h[1]) * 0.002); });
    L.line(h[0] + 4, h[1] - 12, (kn[0] + kf[0]) / 2 + sw, low + 4, S.coat[0]);
  }, { sep });
  // ---- the head
  Fr.part((L, Q) => helmPaint(L, Q, B, p, S), { sep });
  if (S.lantern && p.hl && !p.nolamp && S.lampOver) Fr.part(heldLamp, { sep });   // held up clear of him: over the hat's brim
  // ---- the near arm, and the weapon in its fist
  const nearArm = (L, Q) => {
    const pa = Q(B.shN);
    tube(L, pa, Q(B.elbN), 26, 20, S); tube(L, Q(B.elbN), Q(B.handN), 19, 25, S, { lames: [0.72] }); jc(L, Q(B.elbN), 8 * J, 8 * J, S.plate, 0.05);
    cop(L,Q(B.elbN),Q(B.handN),S.plate,gold,J);
    if (S.mantle) return mantlePaint(L, pa, Q(B.neck), S);
    // the pauldron: three lames over the shoulder, gold-edged
    for (let i = 2; i >= 0; i--) { const c = add(pa, [-1 + i * 1.5, -4 + i * 6]); cap(L, c, 23 - i * 3, 15 - i * 2, S.plate, 0.08 - i * 0.06); L.ellipse(c[0], c[1] + 10 - i * 2, 17 - i * 2.5, 2, (x, y) => (y > c[1] + 9 - i * 2 ? gold[1] : 0)); }
    const shell=bench(L,pa);
    for(const sign of [-1,1]){
      shell.line(gold[2],sign*19,3,sign*12,-7,0,-12);
      shell.line(gold[3],sign*19,4,sign*11,10,0,12);
      shell.line(S.plate[1],sign*16,4,sign*10,8,0,10);
      for(let j=0;j<3;j++)shell.line(gold[3],sign*(8+j*3),5-j*2,sign*(9+j*3),6-j*2)
    }
    shell.jewel(0,-2,S.shield?8:6,S.helm==='hood'?S.bone:red);
    if (S.pauldronSpike) { const c = add(pa, [-6, -12]); L.poly([c, add(c, [-10, -14]), add(c, [6, -4])], (x, y) => tone(S.plate, 0.55 - (y - c[1]) * 0.02)); }
  };
  const fist = (L, Q, q) => { jc(L, Q(q), 10 * FK, 9 * FK, S.plate, 0.1); const hand=bench(L,Q(q),-p.wa*Math.PI/180||0);
    for(let j=-2;j<2;j++){const v=j*4*FK;hand.line(INK,-6*FK,v,3*FK,v+1,6*FK,v-1);hand.line(S.plate[3],-5*FK,v+1,1*FK,v+2)}
    dot2(L, add(Q(q), [1, -3]), S.plate[S.plate.length - 1]); };
  // ---- the smear of a stroke, behind the arm and blade: from angle a0 to a1 about the shoulder
  if (p.sm && wp) Fr.part((L, Q) => (S.smearFn || sweepSmear)(L, Q([p.sm[0], p.sm[1]]), p.sm[2], Q(wp.g), p.wa, 20, 9 + (S.blade || 120) + (S.weapon === 'halberd' ? 0 : 4), S.smearR));
  if (wp) {
    Fr.part((L, Q) => { nearArm(L, Q); weaponPaint(L, Q, wp, p, S); fist(L, Q, B.handN); if (p.two) fist(L, Q, B.handF); }, { sep });
  } else Fr.part((L, Q) => { nearArm(L, Q); fist(L, Q, B.handN); }, { sep });
  if (p.clip) clipRow(Fr.img, Fr.oy);
  Fr.finish();
  if (o.clip !== undefined) clipRow(Fr.img, Fr.oy + o.clip);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts };
}

// the regimental standard: an ash pole with an iron finial, a red banner off its top with his ring and horns
export function standardPaint(L, base, T, p, S, o = {}) {
  const lean = o.lean ?? -0.32, u = unit([0, 0], [T[0] + lean, T[1]]), top = add(base, u, o.len || 150), n = [-u[1], u[0]];
  seg(L, add(base, u, -20), top, 5, 4, ENV.wood, 0.05);
  L.poly([add(top, u, 2), add(top, u, 14), add(add(top, u, 4), n, 3)], (x, y) => tone(S.gold, 0.7));
  const sw = p.flag ?? 0, b0 = add(top, u, -4), w = 44, h = 52, A = axes(b0, 0);   // the banner hangs from a crossbar, down
  L.line(...add(b0, [-w / 2 - 2, 0]), ...add(b0, [w / 2 + 2, 0]), S.gold[2]);
  A.poly(L, [[0, -w / 2], [0, w / 2], [h - 6 + sw * 3, w / 2 - sw * 6], [h + 6, 2 - sw * 6], [h - 2, -w / 2 - sw * 6]], (s2, t) => tone(S.red, 0.48 + Math.sin(t * 0.3 + sw) * 0.1 - s2 * 0.003 + (t < -w / 2 + 3 ? -0.15 : 0)));
  markPaint(L, A.at(22, -sw * 3), S, 1.5);
}
// his mark: an iron ring with two red flame horns rising off it (no letter, no cross)
export function markPaint(L, c, S, k = 1) {
  const r = 5 * k; L.ellipse(c[0], c[1], r + 1.5, r + 1.5, (x, y) => { const d = Math.hypot(x + 0.5 - c[0], y + 0.5 - c[1]); return d > r - 1.5 ? tone(S.plate, 0.55 - (y - c[1]) * 0.06) : 0; });
  for (const s of [-1, 1]) L.poly([add(c, [s * 3 * k, -r + 1]), add(c, [s * 9 * k, -r - 9 * k]), add(c, [s * 7 * k, -r - 2]), add(c, [s * 5 * k, -r + 2])], (x, y) => tone(S.red, 0.95 - (y - c[1] + r) * -0.04));
}
function shieldPaint(L, Q, p, S) {
  const c = Q(p.sc), w = S.shieldW || 40, h = S.shieldH || 112, tilt = p.st || 0, A = axes(c, 180 + tilt);   // s up the shield, t across (toward the viewer's right is +)
  const outline = [[-h / 2, -w / 2], [h / 2 - 12, -w / 2], [h / 2, -w / 4], [h / 2 + 3, 0], [h / 2, w / 4], [h / 2 - 12, w / 2], [-h / 2, w / 2], [-h / 2 - 5, 0]];
  A.poly(L, outline, (s, t) => { const u = t / (w / 2), bow = lit(u * 0.75, -0.25, Math.sqrt(1 - u * u * 0.6)); const rim = Math.abs(u) > 0.84 || s > h / 2 - 5 || s < -h / 2 + 3;
    if (rim) return tone(S.plate, bow + 0.08); const band = Math.abs(s - h * 0.22) < 2.5 || Math.abs(s + h * 0.25) < 2.5; if (band) return tone(S.plate, bow - 0.02);
    return tone(S.shieldFace || S.red, bow * 0.7 + 0.02); });
  for (const s of [h * 0.22, -h * 0.25]) for (const t of [-w / 2 + 5, w / 2 - 5]) dot2(L, A.at(s, t), S.plate[S.plate.length - 2]);
  markPaint(L, A.at(h * 0.02, 1), S, 1.8);
  if (p.crack) { A.line(L, h * 0.4, -4, h * 0.1, 3, INK); A.line(L, h * 0.1, 3, -h * 0.2, -2, INK); A.line(L, -h * 0.2, -2, -h * 0.45, 4, INK); }
}
function weaponPaint(L, Q, wp, p, S) {
  const g = Q(wp.g), u = wp.u, n = [-u[1], u[0]];
  if (S.weapon === 'halberd') return halberdPaint(L, Q, wp, p, S);
  if (S.weapon === 'spade') return spadePaint(L, Q, wp, p, S);
  if (S.weapon === 'bill') return billPaint(L, Q, wp, p, S);
  // the grip, wrapped; the pommel; the cross; the blade with its fuller
  seg(L, Q(wp.pom), Q(wp.guard), 6, 6, HERO.leather, 0.1);
  L.ellipse(...add(Q(wp.pom), u, -3), 5, 5, lump(S.gold, ...add(Q(wp.pom), u, -3), 5, 5));
  const cg = Q(wp.guard); L.poly([add(add(cg, n, -14), u, -2), add(add(cg, n, 14), u, -2), add(add(cg, n, 16), u, 2), add(add(cg, n, -16), u, 2)], (x, y) => tone(S.gold, 0.55 + ((x - cg[0]) * n[0] + (y - cg[1]) * n[1]) * -0.02));
  const bl = S.blade || 120, b0 = add(cg, u, 2), tip = Q(wp.tip), bw = S.bladeW || 6;
  const A = axes(b0, Math.atan2(u[0], u[1]) * 180 / Math.PI);
  A.poly(L, [[0, -bw], [bl - 18, -bw + 1], [bl, 0], [bl - 18, bw - 1], [0, bw]], (s, t) => { const side = t < 0 ? lit(n[0], n[1], 0.4) : lit(-n[0], -n[1], 0.4); if (Math.abs(t) < 1.2 && s < bl - 24) return HERO.steel[1]; return tone(HERO.steel, side * 0.9 + 0.15 + (Math.abs(t) > bw - 1.5 ? 0.2 : 0)); });
  if (p.bloodied) A.poly(L, [[bl * 0.55, -bw], [bl, 0], [bl * 0.55, bw]], (s, t) => (bayer(Math.round(s), Math.round(t)) < 0.5 ? GORE.blood[2] : 0));
}
// a grave-digger's spade grown to his size: an ash haft with a D-grip at the butt, an iron-shod blade at the head
function spadePaint(L, Q, wp, p, S) {
  const u = wp.u, n = [-u[1], u[0]], g = Q(wp.g), butt = add(g, u, -(S.haftBack || 40)), top = add(g, u, S.haft || 110);
  seg(L, butt, top, 6, 6, ENV.wood, 0.05);
  const A = axes(butt, Math.atan2(u[0], u[1]) * 180 / Math.PI);   // the D-grip
  A.poly(L, [[0, -8], [0, 8], [-14, 9], [-16, 0], [-14, -9]], (s, t) => (Math.abs(t) < 5 && s > -12 && s < -2 ? 0 : tone(ENV.wood, 0.55 - t * 0.02)));
  const B = axes(top, Math.atan2(u[0], u[1]) * 180 / Math.PI), w = S.spadeW || 17, l = S.spadeL || 40;
  // the socket, the tread at the shoulders, the blade tapering to a rounded point, its worn edge bright
  B.poly(L, [[-6, -4], [-6, 4], [6, 5], [6, -5]], () => ENV.iron[2]);
  B.poly(L, [[4, -w], [4, w], [l * 0.55, w * 0.92], [l - 6, w * 0.55], [l + 2, 0], [l - 6, -w * 0.55], [l * 0.55, -w * 0.92]], (s, t) => {
    const edge = s > l - 7 - (Math.abs(t) / w) * 14 ? 1 : 0; if (edge) return ENV.iron[5];
    if (s < 8) return tone(ENV.iron, 0.75); return tone(ENV.iron, 0.5 + (t / w) * 0.18 * (n[0] > 0 ? 1 : -1) - s * 0.002); });
  B.line(L, 8, -w + 2, 8, w - 2, ENV.iron[1]);
  if (p.bloodied) B.poly(L, [[l - 16, -w], [l + 3, 0], [l - 16, w]], () => ENV.earth[3]);
}
// a watchman's bill grown to his size (the Lantern Provost's): an ash haft shod with iron at the butt; at the head a
// socket with long langets, a broad cleaver blade whose edge runs forward and curls over into a hook at the top, a spike
// straight on up the haft's line and a short spur behind. Forward is the n side (the edge leads in a chop).
export function billPaint(L, Q, wp, p, S) {
  const u = wp.u, g = Q(wp.g), hl = S.haft || 150, butt = add(g, u, -(S.haftBack || 50)), top = add(g, u, hl), Ir = S.billR || HERO.steel;
  seg(L, butt, top, 6, 6, S.haftR || ENV.wood, 0.05);
  seg(L, butt, add(butt, u, 7), 7, 7, ENV.iron, 0.1);   // the butt's iron shoe
  const A = axes(add(top, u, -44), Math.atan2(u[0], u[1]) * 180 / Math.PI), fw = u[1] < 0 ? 1 : -1;   // fw: is the blade's flat turned to the light
  A.poly(L, [[-16, -3], [8, -4], [8, 4], [-16, 3]], (s, t) => tone(ENV.iron, 0.55 - t * 0.04));   // the langets down the haft
  A.poly(L, [[4, -5], [14, -5], [14, 5], [4, 5]], (s, t) => tone(ENV.iron, 0.5 - t * 0.05));        // the socket
  if (S.billClear) return billHead(L, A, p, S);
  // the blade: its back straight on the haft's line, the edge running forward and up and curling over into the hook
  A.poly(L, [[12, -4], [50, -4], [58, 2], [60, 10], [56, 20], [48, 28], [46, 20], [49, 14], [44, 11], [36, 13], [24, 17], [14, 14]], (s, t) => {
    const e = (t > 13.5 && s < 40) || (s >= 40 && s < 46 && t > 9.5 && t < 13.5) || (s > 53 && t > 4);
    if (e) return Ir[Ir.length - 2];
    return tone(Ir, 0.36 + (t < 4 ? 0.1 * fw : -0.04 * fw) - (s > 46 && t > 16 ? 0.1 : 0)); });
  A.line(L, 14, 1, 46, 1, Ir[0]);   // the fuller along the back
  A.poly(L, [[52, -3], [54, 2], [84, -1]], (s, t) => tone(Ir, 0.55 - t * 0.06));                    // the spike
  A.poly(L, [[22, -4], [30, -4], [22, -15], [19, -15]], (s, t) => tone(Ir, 0.3));                    // the spur behind
  if (p.bloodied) A.poly(L, [[24, 17], [48, 28], [46, 20], [44, 11]], () => GORE.blood[2]);
  if (p.dye) A.poly(L, [[12, -4], [40, -4], [36, 12], [16, 14]], (s, t) => (bayer(Math.round(s), Math.round(t)) < 0.4 ? p.dye[2] : 0));
}
// a short shoulder cape of his coat's cloth (S.mantle: its ramp), in place of the pauldron: from the neck over the
// shoulder to the upper arm, lit on its top and front, its hem edged in his red
function mantlePaint(L, pa, nk, S) {
  const R = S.mantle, x0 = Math.min(nk[0], pa[0]) - 22, x1 = pa[0] + 24, y0 = Math.min(nk[1], pa[1] - 14);
  const pts = [[nk[0] - 8, nk[1] - 2], [pa[0] + 6, pa[1] - 15], [pa[0] + 18, pa[1] - 8], [pa[0] + 24, pa[1] + 6], [pa[0] + 20, pa[1] + 20], [pa[0] + 6, pa[1] + 25], [pa[0] - 10, pa[1] + 23], [pa[0] - 22, pa[1] + 16], [x0, pa[1] + 2]];
  L.poly(pts, (x, y) => { const u = (x - x0) / (x1 - x0 || 1), v = (y - y0) / 40; return tone(R, 0.3 + u * 0.4 - v * 0.25 + (Math.sin(u * 3 * Math.PI) > 0.7 ? -0.1 : 0)); });
  for (let k = 0; k < 2; k++) L.line(pa[0] + 20 - k, pa[1] + 20 + k, pa[0] - 22, pa[1] + 16 + k, S.red[2 + k]);   // the hem, his red
  L.line(pa[0] + 6, pa[1] - 15, pa[0] + 18, pa[1] - 8, R[R.length - 1]); L.line(pa[0] + 18, pa[1] - 8, pa[0] + 24, pa[1] + 6, R[R.length - 2]);   // its lit shoulder
}
// the bill's head drawn plain (S.billClear: three pale values of S.billR, darkest to brightest): the blade, its
// forward edge running up into a hook that curls back down over a clear throat; the spike straight on up the haft's
// line; the back-hook curving down behind. Big, flat shapes, so each part reads at a glance.
function billHead(L, A, p, S) {
  const Ir = S.billR || HERO.steel, n = Ir.length, V0 = Ir[n - 3], V1 = Ir[n - 2], V2 = Ir[n - 1];
  A.poly(L, [[50, -4], [50, 4], [98, 0]], V1); A.line(L, 52, -3, 96, 0, V2);   // the spike
  A.poly(L, [[18, -3], [29, -3], [26, -8], [20, -13], [13, -17], [12, -14], [16, -9], [18, -6]], V1); A.line(L, 27, -4, 13, -16, V2);   // the back-hook
  A.poly(L, [[10, -3], [50, -3], [57, 2], [61, 10], [61, 20], [57, 28], [50, 33], [52, 24], [50, 18], [44, 14], [34, 19], [22, 23], [14, 21], [10, 15]], V0);   // the blade
  for (let k = 0; k < 2; k++) { A.line(L, 10, 15 - k, 14, 21 - k, V2); A.line(L, 14, 21 - k, 22, 23 - k, V2); A.line(L, 22, 23 - k, 34, 19 - k, V2); A.line(L, 34, 19 - k, 44, 14 - k, V2);   // the edge, bright
    A.line(L, 44 + k, 14, 50 + k, 18, V2); A.line(L, 50 + k, 18, 52 + k, 24, V2); A.line(L, 52 - k, 24, 50 - k, 33, V2); }
  A.poly(L, [[50, -3], [57, 2], [61, 10], [61, 20], [57, 20], [55, 8]], V1);   // the hook's back, lit from above
  if (p.bloodied) A.poly(L, [[22, 21], [34, 17], [44, 12], [40, 10], [24, 16]], () => GORE.blood[2]);
}
// a lantern of the Lantern Watch on a crook over his shoulder: an iron cage, its flame (grave light when he calls the rows)
export function lanternPaint(L, at, p, S, k = 1) {
  const glow = p.lamp ? S.glow : ENV.flame, x = Math.round(at[0]), y = Math.round(at[1]);
  L.rect(x - 1, y - 6 * k, 3, 6 * k, ENV.iron[2]); L.rect(x - 8 * k, y, 16 * k, 3, ENV.iron[3]); L.rect(x - 7 * k, y + 3, 14 * k, 18 * k, ENV.iron[1]);
  L.rect(x - 5 * k, y + 4, 10 * k, 15 * k, glow[S.lampHot ? 4 : 3]); L.rect(x - 2 * k, y + 7, 5 * k, 9 * k, glow[5] || glow[4]); for (const dx of [-4, 0, 4]) L.rect(x + dx * k, y + 3, 1, 18 * k, ENV.iron[2]); L.rect(x - 8 * k, y + 20 * k, 16 * k, 3, ENV.iron[3]);
}
function halberdPaint(L, Q, wp, p, S) {
  const u = wp.u, n = [-u[1], u[0]], g = Q(wp.g), butt = add(g, u, -(S.haftBack || 70)), top = add(g, u, S.haft || 120);
  seg(L, butt, top, 6, 6, ENV.wood, 0.05);
  for (const k of [0.15, 0.55]) { const q = add(g, u, (S.haft || 120) * k); seg(L, add(q, u, -2), add(q, u, 2), 8, 8, S.plate, 0.1); }
  L.ellipse(butt[0], butt[1], 3.5, 3.5, lump(S.plate, butt[0], butt[1], 3.5, 3.5));
  // the head: a broad axe blade forward of the haft, a beak behind, a spike on top (forward = n side)
  const h0 = add(top, u, -34), A = axes(h0, Math.atan2(u[0], u[1]) * 180 / Math.PI);
  A.poly(L, [[0, -4], [34, -4], [44, 0], [56, -2], [34, 4], [30, 4]], (s, t) => tone(S.plate, 0.5 + s * 0.006));
  const bl = (s, t) => { const e = t > 30; return e ? HERO.steel[3] : tone(HERO.steel, 0.2 + (t / 40) * 0.35 - (s / 60) * 0.1); };
  A.poly(L, [[2, 4], [30, 4], [40, 22], [36, 34], [28, 38], [18, 33], [4, 22]], bl);   // the blade, curved edge forward
  A.poly(L, [[12, -4], [22, -4], [16, -18], [12, -20]], (s, t) => tone(HERO.steel, 0.3 - t * 0.01));   // the beak
  A.poly(L, [[30, -3], [30, 3], [70, 0]], (s, t) => tone(HERO.steel, 0.45 - t * 0.06));   // the spike
  A.line(L, 4, 22, 28, 38, HERO.steel[1]);
  if (p.bloodied) A.poly(L, [[20, 30], [36, 34], [28, 38], [18, 33]], () => GORE.blood[2]);
}
function helmPaint(L, Q, B, p, S) {
  const c = Q(B.head), tilt = (p.nod || 0) + p.lean * 0.3, A = axes(c, 180 - tilt);   // s up the face, t forward
  const R = S.plate;
  if (S.helm === 'hood') {
    // a deep hood of his coat's cloth, its mouth dark; in it the face of the long dead, and the grave light for eyes.
    // With the hood thrown back (p.bare) the skull stands bare, the light in it
    const B2 = S.bone, glow = S.glow || ENV.flame;
    if (!p.bare) {
      A.poly(L, [[-18, -16], [8, -20], [20, -8], [22, 6], [14, 18], [-4, 22], [-20, 16], [-22, 0]], (s, t) => tone(S.coat, lit(t / 20 * 0.8, -s / 20 * 0.5, 0.7) + 0.05));
      A.poly(L, [[-12, 4], [6, 6], [16, 6], [18, 18], [4, 20], [-10, 16]], (s, t) => S.coat[0]);   // the mouth of the hood, forward
      A.poly(L, [[-6, 8], [8, 9], [14, 12], [12, 18], [0, 18], [-6, 14]], (s, t) => tone(B2, 0.35 + t * 0.02 - s * 0.01));
      for (const [s0, t0] of [[2, 12]]) { const e = A.at(s0,t0),orb=bench(L,e);
        orb.fill(S.bone[0],-5,0,-2,-4,4,-3,5,1,1,4,-4,3);
        orb.line(S.bone[3],-5,-2,-2,-5,4,-4);
        orb.line(glow[p.glow?4:3],-1,0,2,0);orb.dot(glow[4],0,-1); }
    } else {
      A.poly(L, [[-14, -10], [6, -14], [14, -8], [16, 4], [12, 14], [-2, 16], [-14, 12]], (s, t) => tone(B2, lit(t / 15 * 0.85, -s / 16 * 0.5, 0.75)));
      A.poly(L, [[-10, 4], [8, 6], [12, 16], [-2, 18], [-10, 14]], (s, t) => (Math.round(t) % 3 === 0 && s > 10 ? B2[1] : tone(B2, 0.45)));
      const e = A.at(2, 9); L.rect(Math.round(e[0]) - 2, Math.round(e[1]) - 2, 5, 4, S.bone[0]); L.rect(Math.round(e[0]) - 1, Math.round(e[1]) - 1, 3, 2, glow[4]);
    }
  } else if (S.helm === 'brim') {
    // the Lantern Watch's broad-brimmed hat, its tall crown banded in his red, over a face muffled to the eyes: the brim's
    // shadow across the eyes and the lantern's light caught in them. Bare (p.bare): the hat gone, cropped grey hair and a
    // shaved neck, the muffle still up over the nose.
    const Sk = S.skin, Rg = S.rag || R, Ht = S.hat || R, eye = p.glow ? ENV.flame[4] : ENV.flame[3];
    if (p.bare && S.faceFlat) {
      // bare and plain (S.faceFlat = [shadow, lit, hair, slit]): the head in two tones split by the light, the muffle
      // and the cropped hair one tone each, a dark slit for the eyes
      const [f0, f1, hr, sl] = S.faceFlat;
      A.poly(L, [[-14, -12], [4, -14], [14, -9], [16, 4], [12, 13], [-2, 15], [-14, 12]], (s, t) => (t > 2 && s > -6 ? f1 : f0));
      A.poly(L, [[8, -14], [14, -10], [17, 0], [17, 8], [14, 12], [12, 2], [8, -4], [2, -10]], hr);
      A.poly(L, [[-15, -11], [-13, 14], [-5, 17], [3, 17], [5, 6], [3, -12]], (s, t) => (t > 8 ? Rg[3] : Rg[2]));
      A.poly(L, [[6, 4], [9, 4], [9, 16], [6, 16]], sl);
      return;
    }
    // the head under it: brow and cheek in the hat's shadow, the muffle wound over the jaw and nose
    A.poly(L, [[-14, -12], [4, -14], [14, -9], [16, 4], [12, 13], [-2, 15], [-14, 12]], (s, t) => tone(Sk, lit(t / 15 * 0.85, -s / 16 * 0.5, 0.75) - (p.bare ? 0.2 : 0.3)));
    A.poly(L, [[-15, -11], [-13, 14], [-5, 17], [3, 17], [5, 6], [3, -12]], (s, t) => { const f = Math.sin(s * 0.7 + t * 0.2); return tone(Rg, lit(t / 16 * 0.8, -s / 14 * 0.5, 0.7) + (f > 0.6 ? 0.1 : 0) - 0.04); });
    A.line(L, -9, 2, 1, 12, Rg[1]);
    const e = A.at(7, 10); L.rect(Math.round(e[0]) - 2, Math.round(e[1]) - 1, 5, 3, Sk[0]); L.rect(Math.round(e[0]), Math.round(e[1]) - 1, 2, 2, eye);
    if (p.bare) {
      // cropped grey hair over the crown and the back of the head; an ear
      A.poly(L, [[8, -14], [14, -10], [17, 0], [17, 8], [14, 12], [12, 2], [8, -4], [2, -10]], (s, t) => tone(S.hair || Rg, 0.34 + s * 0.02 + t * 0.01));
      A.poly(L, [[-2, -7], [5, -8], [5, -2], [-2, -1]], (s, t) => tone(Sk, 0.35 - t * 0.02));
      if (p.dye) A.poly(L, [[12, -10], [17, -2], [17, 8], [13, 10], [10, 0]], (s, t) => (Math.round(t + s * 0.5) % 4 === 0 ? 0 : tone(p.dye, 0.45 + s * 0.02)));
    } else {
      // the crown, banded, the brim wide and swept down a little at the front and back
      A.poly(L, [[14, -12], [38, -11], [41, -5], [42, 5], [39, 12], [14, 14]], (s, t) => { const band = s < 21; const R2 = band ? S.red : Ht; return tone(R2, lit(t / 12 * 0.85, -0.3, 0.7) + (band ? -0.05 : 0.02) + (s > 33 ? 0.1 : 0)); });
      A.poly(L, [[12, -36], [17, -36], [19, -16], [19, 16], [17, 40], [10, 43], [11, 26], [12, 0], [11, -28]], (s, t) => tone(Ht, lit(t / 30 * 0.5, -0.9, 0.4) + (s > 16 ? 0.12 : -0.08)));
      A.line(L, 11, -28, 10, 43, Ht[0]);
      A.line(L, 19, -14, 19, 12, Ht[Ht.length - 1]);
    }
  } else if (S.helm === 'great') {
    // a great helm, its face plates drawn to a ridge, a sight slit and breaths; two flame horns of his mark off the crown
    for (const sd of [-1]) { const h0 = A.at(14, -6), h1 = A.at(34, -22), h2 = A.at(22, -10); L.poly([h0, h1, add(h2, [0, 2])], (x, y) => tone(S.red, 0.6 + (y - h1[1]) * -0.01)); }
    { const h0 = A.at(14, 4), h1 = A.at(36, 14), h2 = A.at(20, 10); L.poly([h0, h1, h2], (x, y) => tone(S.red, 0.85 + (y - h1[1]) * -0.012)); }
    A.poly(L, [[-16, -13], [10, -15], [16, -11], [18, 0], [16, 12], [6, 15], [-6, 16], [-16, 15]], (s, t) => {
      const u = t / 15, v = s / 16; let l = lit(u * 0.85, -v * 0.5, Math.sqrt(Math.max(0, 1 - u * u * 0.7))); let col = tone(R, l * 1.05);
      if (Math.abs(s - 1) < 1.6 && t > -6) col = INK; if (t > 13 && s < 4) col = tone(R, l - 0.15);
      if (s < -6 && t > 4 && (Math.round(s) % 4 === 0) && t < 13) col = R[0];
      return col; });
    // the eyes behind the slit
    const e = A.at(1, 9); L.rect(Math.round(e[0]) - 1, Math.round(e[1]) - 1, 3, 2, p.glow ? C('#ffe08a') : C('#e2684e'));
    if (p.glow) { const e2 = A.at(1, 3); L.rect(Math.round(e2[0]) - 1, Math.round(e2[1]) - 1, 2, 2, C('#ff7a2a')); }
    A.line(L, 16, -11, 16, 10, R[R.length - 1]);
    if (p.cracked) { A.line(L, 16, 2, 6, 6, INK); A.line(L, 6, 6, 0, 2, INK); }
  } else {
    // the general's close helm: a bowl with a comb, a raised visor of bars, a plume of his red; his face in shadow
    A.poly(L, [[-14, -12], [8, -14], [16, -8], [18, 4], [12, 14], [-2, 16], [-14, 14]], (s, t) => { const u = t / 15, v = s / 16; return tone(R, lit(u * 0.85, -v * 0.5, Math.sqrt(Math.max(0, 1 - u * u * 0.7)))); });
    A.poly(L, [[14, -10], [24, -6], [20, 4], [16, 2]], (s, t) => tone(R, 0.55 + t * 0.01));   // the comb
    A.poly(L, [[-12, 4], [6, 6], [8, 16], [-6, 17], [-12, 14]], (s, t) => (Math.round(t) % 4 === 0 ? R[0] : tone(R, 0.6 + t * 0.01)));   // the bevor of bars over the jaw
    const e = A.at(2, 10); L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 3, 2, p.glow ? C('#ffe08a') : C('#bc3438'));
    // the plume off the comb, thrown back
    const pl0 = A.at(20, -2); ribbon(L, [pl0, add(pl0, [-12 - (p.plume || 0) * 6, -10]), add(pl0, [-34 - (p.plume || 0) * 10, 2 + (p.plume || 0) * 4]), add(pl0, [-50 - (p.plume || 0) * 12, 18])], [10, 12, 9, 3], (s, u2, x, y) => tone(S.red, 0.7 - u2 * 0.006 + s * 0.15));
  }
}

// The Wick Eft: a slip of a newt in dark old wax. Its spine is a candle's wick: a twisted cord that stands up out of the ridge of its
// back in snuffed ends, each in a collar of wax that has run down the flank and set; it goes on through the tail and burns there. The flame is the one bright
// thing: the wax is red-brown everywhere but where that light falls (the tail, the rump, the rim of the hind leg, the runs nearest it).
import { Pad, C, INK, clamp, lerp, crv, part, bone2, step } from './_pad.mjs'; import * as PAL from '../../../palette.mjs'; import { clip, mix, foot } from './_clips.mjs';
const EMBER = PAL.FOES_BEASTS.ember, WAX = [...PAL.PHOBOS.ember, EMBER[4]], FL = PAL.ENV.flame, EYE = PAL.FOES_DEAD.soul.slice(2), CORD = [PAL.PHOBOS.char[1], PAL.PHOBOS.ember[1]];
// cold: the wax with no light behind it, a step down its own ramp, the collars grey
const COLD = [0, 0, 1, 2, 3, 3, 4].map((i) => WAX[i]), DEAD = [0, 1, 1, 2, 3, 3].map((i) => WAX[i]);
const ASH = PAL.PHOBOS.ash, W = 112, H = 64, OX = 52, OY = 52;
// sp: hips, loin, back, shoulders, nape; tail: from the hips to where it burns; hd: how far the nose is down; feet: x, lift; fl: the flame's height, width, lean
export const IDLE = { sp: [[-7, -9], [-3, -9.6], [1, -9.6], [5, -9.6], [8.2, -11.4]], tail: [[-7, -9], [-12.4, -5.4], [-17.8, -3], [-21.6, -6], [-21.8, -12]], hd: 9, jaw: 0, fl: [10, 5.4, 2], hN: [-4.6, 0], hF: [-12, 0], aN: [12.8, 0], aF: [5, 0], glow: 1 };
export const TELL = { ...IDLE, sp: [[-8, -6.8], [-4, -8], [-0.6, -9], [2.2, -11.4], [3.6, -15]], tail: [[-8, -6.8], [-14, -4.6], [-19, -7], [-20.6, -13], [-16.4, -17.6]], hd: -24, jaw: 50, fl: [15, 6.6, 4], hN: [-6.6, 0], hF: [-12, 0], aN: [5, 0], aF: [-0.4, 0], glow: 2 };

export function draw(p0 = {}) {
  const p = { ...IDLE, ...p0 }, rx = p.x || 0, D = Object.assign(new Pad(W, H, OX + rx, OY), { strict: true }), WX = p.cold ? COLD : WAX, HOT = p.cold ? DEAD : EMBER, S = p.sp, hip = S[0], sh = crv(S, 3), e = p.tail[p.tail.length - 1], fire = [e[0] + p.fl[2] * 0.3, e[1] - p.fl[0] * 0.4], reach = 13 + p.glow * 2;
  // how much of the flame's light a place takes that faces (nx, ny): 0, 1 or 2 steps
  const lamp = (x, y, nx, ny) => { if (p.fl[0] < 2) return 0; const dx = fire[0] - x, dy = fire[1] - y, d = Math.hypot(dx, dy), f = (nx * dx + ny * dy) / (d || 1); return f < 0.35 ? 0 : d < reach * 0.42 ? 3 : d < reach * 0.7 ? 2 : d < reach ? 1 : 0; };
  const leg = (a, foot, l1, l2, side, far, hind) => {
    const f = [foot[0], -1.6 - foot[1]], k = bone2(a, f, l1, l2, side), T = far ? [1, 2, 2] : [2, 3, 4], seg = (P, R) => D.tube(P, R, ({ s, x, y }) => WX[clamp(T[s > 0.3 ? 2 : s > -0.4 ? 1 : 0] + (!far && hind && s > 0 ? lamp(x, y, -0.5, -0.85) : 0), 0, 5)], { line: far ? 0 : WX[0], straight: 1 });
    if (hind) { seg([a, k], (t) => lerp(2.4, 1.3, t)); seg([k, f], (t) => lerp(1.35, 0.95, t)); } else { const q = far ? 0.75 : 1; seg([a, k, f], (t) => q * (t < 0.5 ? lerp(2.1, 1.4, t * 2) : lerp(1.4, 0.9, t * 2 - 1))); } const x = Math.round(f[0]), y = -Math.round(foot[1]);
    D.set(far ? ['ttt  ', 'ttttt'] : ['ttt   ', 'tttoo ', 'oo ooo'].slice(1), { t: WX[far ? 2 : 3], o: far ? WX[3] : WX[5] }, x - 2, y - 2);   // long toes, their tips worn thin
  };
  leg([hip[0] + 1.4, hip[1] + 1.8], p.hF, 4.6, 5, 1, 1, 1); leg([sh[0] - 2.6, sh[1] + 1], p.aF, 5, 5.6, 1, 1, 0);
  const spine = [...p.tail.slice(1).reverse(), ...S], nT = p.tail.length - 1, n = spine.length - 1, up = (t) => { const a = crv(spine, Math.max(0, t - 0.05)), b = crv(spine, Math.min(n, t + 0.05)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; };
  const RB = (t) => (t < nT ? lerp(0.95, 2.5, Math.pow(t / nT, 0.9)) : crv([2.5, 2.7, 3.2, 3, 2.1], t - nT));
  // tail and body, one run of wax: dark, darkest beneath
  D.tube(spine, (t) => RB(t * n), ({ t, s, x, y }) => { const u = up(t * n), w = s * Math.sign(u[0] * 0.48 - u[1] * 0.62 || 1); return WX[clamp((s > 0.36 ? 4 : s > -0.36 ? 3 : 2) + (t * n > nT + 0.3 && s < 0 ? (s < -0.45 ? -1 : s < -0.36 ? 0 : -1) : 0) + Math.min(t * n > nT - 0.3 ? 0 : 3, lamp(x, y, u[0] * w, u[1] * w)), 0, 6)]; }, { line: INK });
  // the wick: ends of dark twisted cord that stand up and lean back, each out of its own collar of wax; the ridge between them is wax
  // too, bright by the flame and duller with every end farther from it
  { const wax = [[HOT[4], HOT[5]], [HOT[4], HOT[5]], [HOT[3], HOT[4]], [HOT[3], HOT[4]], [WX[5], HOT[3]]], ENDS = p.ends || [[-0.9, 5], [-0.1, 6], [0.8, 8], [1.7, 8], [2.5, 6]], hot = p.ember ?? 1, T = { d: WX[3], l: WX[4], b: wax[4][0], h: [HOT[2], HOT[3], HOT[4]][hot], H: [HOT[3], HOT[4], HOT[5]][hot], y: [HOT[3], FL[4], FL[4]][hot] };
    // each end leans back as it stands: a cord two wide in the flank's own brown, lit on the tail's side, wide at the foot where it comes out of the back; its tip still smoulders
    ENDS.forEach(([t, h], i) => { const q = crv(spine, nT + t), u = up(nT + t), r = RB(nT + t), x = Math.round(q[0] + u[0] * r), y = Math.round(q[1] + u[1] * r), lean = p.sway || 0; for (let j = 0; j <= h; j++) { const k = Math.max(0, h - 1 - j), s = Math.round(-k * 0.34 + (k / h) * lean); D.set([j === 0 ? ' y' : j === 1 ? 'Hy' : j === 2 ? 'hH' : j < h ? 'ld' : 'lld'], T, x - 1 + s, y - h - 1 + j); }
});
    // the ridge itself, one lit line from the nape to the root of the tail; and two short runs of wax that got away down the flank
    D.line(Array.from({ length: 60 }, (_, i) => { const t = lerp(nT - 0.7, n - 0.2, i / 59), q = crv(spine, t), u = up(t), r = RB(t) - 0.5; return [q[0] + u[0] * r, q[1] + u[1] * r]; }), wax[0][0]);
    for (const [t, len] of p.runs || [[1.3, 3], [2.15, 4]]) { const q = crv(spine, nT + t), u = up(nT + t), r = RB(nT + t) - 1, x = Math.round(q[0] + u[0] * r), y = Math.round(q[1] + u[1] * r); D.set(Array(len).fill('a'), { a: HOT[3] }, x, y, { on: 1 }); } }
  // the bare end of the wick, charred
  D.tube([crv(spine, 0), crv(spine, 0.42)], [0.9, 1], ({ s }) => CORD[s > 0 ? 1 : 0], { keep: 1 });
  leg([hip[0] + 2.4, hip[1] + 1.2], p.hN, 5.2, 5.4, 1, 0, 1);
  // the head: a flat wedge, wide in the mouth
  const h = part([0, 0], S[4], p.hd), j = part([0.4, 0.8], h(0.4, 0.8), p.hd + p.jaw), pt = (f, A) => A.map((a) => f(...a));
  D.poly(pt(j, [[-1.6, 0.4], [3, 0.9], [9, 0.7], [9.8, 1.6], [7.6, 2.9], [3, 3.3], [-1.6, 2.6]]), ({ d, n }) => WX[n > 0.2 && d < 1.1 ? 4 : n < -0.4 && d < 1.1 ? 1 : 2], { line: INK });
  if (p.jaw > 6) D.poly([h(0.4, 0.6), h(8.4, 0.7), h(4.6, 3.4), j(7.8, 0.8), j(1, 1)], ({ x, y }) => { const [a, b] = h(1.6, 1.8), q = Math.hypot(x - a, y - b); return p.spurt ? WX[0] : q < 2 ? HOT[4] : q < 3.6 ? HOT[2] : WX[1]; }, { keep: 1 });
  D.poly(pt(h, [[-2.6, -1.4], [-0.6, -2.8], [2.6, -3.7], [5.4, -3], [8.6, -1.4], [10.4, 0], [10, 1], [5, 1.2], [0, 1.4], [-2.4, 1.6]]), ({ x, y, d, n }) => WX[n > 0.35 && d < 1.2 ? (Math.hypot(x - h(2.4, -3)[0], y - h(2.4, -3)[1]) < 3.4 ? 5 : 4) : n < -0.2 && d < 1.2 ? 2 : d < 2.4 && n > 0 ? 4 : 3], { line: p.jaw > 6 ? INK : WX[0] });
  { const [x, y] = h(3.6, -2).map(Math.round); D.set(p.shut ? ['     ', ' aBBa', 'kkkkk'] : [' aBBa', 'kttwk', 'kttkk', ' ggk '], { k: INK, w: EYE[3], t: EYE[2], g: EYE[1], B: HOT[4], a: HOT[3] }, x - 3, y - 2, { spare: 1 }); }
  leg([sh[0] - 0.4, sh[1] + 1.4], p.aN, 5, 5.6, 1, 0, 0);
  if (p.fl[0] >= 2) D.flame(e[0], e[1] + 0.6, p.fl[0], p.fl[1], p.fl[2], FL);
  // what it spits as it snaps: out of the open mouth, over the lower jaw, thinning to a forked point
  if (p.spurt) { const l = p.spurt, q = part([0, 0], h(4, 1.9), p.hd + p.jaw * 0.44); D.tube([q(0, 0), q(l * 0.34, -0.2), q(l * 0.62, -0.2)], (t) => (t < 0.5 ? 0.7 + t * 1.5 : 1.45 - (t - 0.5) * 0.7), () => FL[3], { line: 0 }); D.line([q(l * 0.6, -0.8), q(l * 0.8, -1.2), q(l, -1.8)], FL[2]); D.line([q(l * 0.6, 0.4), q(l * 0.84, 0.9)], FL[2]); D.line([q(1, 0), q(l * 0.56, -0.2)], FL[4]); }
  if (p.smoke) { const [n, k] = p.smoke, q = p.fl[0] >= 2 ? [e[0], e[1] - p.fl[0]] : e; for (let i = 0; i < n; i += 2) { const x = q[0] + Math.sin(i * 0.34 + k) * (0.6 + i * 0.12) - 0.5, y = q[1] - 2 - i; D.set(['aa', 'bb'], { a: ASH[i > n * 0.6 ? 2 : 4], b: ASH[i > n * 0.6 ? 2 : 3] }, x, y - 1); } }
  D.OX = OX; return D.done();
}

// ---------------------------------------------------------------- its clips
// the way it goes: a wave runs from its nose to the end of its tail, wider as it goes, and the feet push against it
const wave = (q, a, k) => q.sp.map(([x, y], i) => [x + Math.cos(k - i * 1.15) * a * 0.5, y + Math.sin(k - i * 1.15) * a]), lash = (q, a, k) => q.tail.map(([x, y], i) => [x - Math.cos(k + i * 1.2) * a * 0.3 * i, y + Math.sin(k + i * 1.2) * a * (i ? 0.7 + i * 0.35 : 1)]);
const swim = (k, a, o = {}) => ({ sp: wave({ ...IDLE, ...o }, a, k), tail: lash({ ...IDLE, ...o }, a, k), hd: 8 + Math.sin(k - 5) * 5 * a, ...o.more });
// the feet of one round: near hind and far fore together, then the others
const feet = (u, on, span, lift) => { const f = (d, c, r) => { const [x, y] = foot(u + d, on, span, lift); return [c + x - r, y].map((v, i) => (i ? v : v + r)); }; return { hN: f(0, -9, 0), aF: f(0.06, 5, 0), aN: f(0.5, 9, 0), hF: f(0.56, -11, 0) }; };
const by = (d, q = IDLE) => ({ sp: q.sp.map(([x, y]) => [x + d, y]) });
const FLAT = { sp: [[-8.4, -5], [-4.4, -6.2], [-0.4, -6.4], [3.6, -6.2], [7, -7]], tail: [[-8.4, -5], [-13.4, -4], [-18, -3.4], [-22, -4.6], [-24.6, -8]], hd: 6, jaw: 0, fl: [8, 5, -5], hN: [-9, 0], hF: [-13, 0], aN: [9, 0], aF: [4, 0], glow: 1, sway: -4 };
const LONG = { sp: [[-4, -7], [2, -9], [8, -10], [14, -10.4], [18.6, -10.8]], tail: [[-4, -7], [-9, -6], [-14, -6.4], [-19, -7.4], [-23, -10]], hN: [-9, 0], hF: [-13, 0], aN: [19, 3], aF: [14, 2], hd: -2, jaw: 40, fl: [8, 5, -5], glow: 1 };
const body = (p) => { const x = p.x || 0, a = p.sp[0][0] - 3, b = p.sp[4][0] + 9, t = Math.min(...p.sp.map((q) => q[1])) - 4.6; return [x + a, t, b - a, -t]; };
// its tail gone, a stump of char: what is left of each pose
const stub = (p) => { const h = p.tail[0], d = p.tail.map(([x, y]) => [h[0] + (x - h[0]) * 0.34, h[1] + (y - h[1]) * 0.34]); return { ...p, tail: d, fl: [0, 0, 0], smoke: null, glow: 0 }; };
export const clips = (cut = false) => {
  const c = (keys, o) => clip((p) => draw(cut ? stub(p) : p), IDLE, body, keys, o);
  return {
    idle: c([[9, {}], [8, { ...swim(0.8, 0.35), hd: 8, fl: [11, 5.4, 1] }], [8, { ...swim(1.9, 0.4), hd: 7, fl: [9, 5.6, 3] }], [5, { ...swim(2.8, 0.4), hd: 7, fl: [11, 5.2, 2], shut: 1 }], [8, { ...swim(3.8, 0.4), hd: 8, fl: [10, 5.6, 0.6] }], [8, { ...swim(5, 0.35), hd: 9, fl: [12, 5.2, 2.4] }]], { loop: true }),
    // 20 px a round: ten keys of 2 px, each foot on the floor for six of them
    walk: c(Array.from({ length: 10 }, (_, i) => { const u = i / 10, k = u * Math.PI * 2; return [2, { ...swim(k, 1.1), ...feet(u, 0.6, 12, 2.6), fl: [9 + (i % 3), 5.2, -1.4 - (i % 2)] }]; }), { loop: true }),
    // it gathers, throws its head up with its mouth wide, holds, and springs its own length, a tongue of fire going before the teeth
    attack: c([[4, { ...mix(IDLE, TELL, 0.4), x: -1 }], [4, { ...mix(IDLE, TELL, 0.8), x: -2 }], [13, { ...TELL, x: -2 }], [7, { ...TELL, sp: TELL.sp.map(([x, y], i) => [x - i * 0.4, y + 0.6]), x: -3, hd: -30, fl: [18, 6.6, 1.6] }],
      [3, { ...LONG, x: -2, hd: -14, jaw: 46 }], [2, { ...LONG, x: 3, hd: -10, jaw: 48, spurt: 13, aN: [22, 1], aF: [16, 0.5] }], [2, { ...LONG, x: 5, hd: -12, jaw: 46, spurt: 15, aN: [20, 0], aF: [15, 0] }], [4, { ...LONG, x: 5, hd: 8, jaw: 0, aN: [20, 0], aF: [15, 0], fl: [6, 4.4, -4] }],
      [6, { ...LONG, x: 4, sp: LONG.sp.map(([x, y], i) => [x - i * 0.6, y + 2.2]), hd: 14, jaw: 0, aN: [18, 0], aF: [13, 0], fl: [5, 4, -1] }], [5, { ...mix(LONG, IDLE, 0.45), x: 3, jaw: 0, fl: [7, 4.6, -1] }], [5, { ...mix(LONG, IDLE, 0.8), x: 1, jaw: 0, fl: [9, 5, 0] }], [4, {}]],
      { tell: [2, 'glint', 14, [8, -22]], hit: { 5: [8, -18, 30, 13], 6: [10, -18, 30, 13], 7: [10, -16, 24, 12] }, ev: { 5: 'spurt' }, pt: { 5: [32, -10] } }),
    // down flat, its tail drawn out behind it, its flame laid back: then it runs
    coil: c([[4, mix(IDLE, FLAT, 0.6)], [5, FLAT], [16, { ...FLAT, x: -1, fl: [11, 5.4, -8], hd: 4 }], [7, { ...FLAT, x: -3, sp: FLAT.sp.map(([x, y], i) => [x + (4 - i) * 0.7, y - (i < 2 ? 1.4 : 0)]), fl: [13, 5.6, -10], hd: 2 }]], { tell: [2, 'glint', 14, [12, -12]] }),
    dash: c(Array.from({ length: 6 }, (_, i) => { const u = i / 6, k = u * Math.PI * 2; return [2, { ...swim(k, 1.7, { sp: FLAT.sp.map(([x, y]) => [x * 1.12, y - 1.2]), tail: FLAT.tail, more: { sway: -3 } }), ...feet(u, 0.4, 14, 3), hd: 4 + Math.sin(k) * 5, fl: [8 + (i % 2) * 2, 5, -8] }]; }), { loop: true, go: Array(6).fill(3), hit: Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [i, [-4, -13, 22, 12]])), ev: { 0: 'drip' } }),
    skid: c([[4, { ...FLAT, x: 1, sp: [[-6, -9], [-2, -9], [2, -8], [6, -7.6], [9, -9]], hd: 14, aN: [15, 0], aF: [11, 0], hN: [-3, 0], hF: [-7, 0], tail: [[-6, -9], [-10, -13], [-14, -16], [-15, -20], [-12, -23]], fl: [9, 5, 6] }], [7, { ...mix(FLAT, IDLE, 0.5), hd: 16, fl: [7, 5, 3] }], [9, { ...swim(2, 0.6), hd: 18, jaw: 12, fl: [8, 5, 1] }], [5, {}]], { ev: { 0: 'stamp' } }),
    hurt: c([[4, { x: -3, sp: [[-6, -7], [-3, -11], [0, -13], [3, -13], [5, -15]], hd: -34, jaw: 26, shut: 1, tail: [[-6, -7], [-11, -5], [-16, -7], [-18, -12], [-14, -16]], fl: [5, 4, -3], aN: [8, 4], aF: [3, 3] }], [5, { x: -4, sp: [[-7, -7], [-3, -9.6], [1, -10.6], [5, -11], [8, -13]], hd: -14, jaw: 8, shut: 1, fl: [6, 4.4, -2] }], [5, { x: -2, hd: 14, fl: [8, 5, 0] }]], {}),
    // gone out: the last of the fire leaps, the wicks go dark one key after another, and it lies there with a thread of smoke
    death: c([[4, { x: -2, sp: [[-6, -7], [-3, -11], [0, -13], [3, -13], [5, -15]], hd: -40, jaw: 40, fl: [17, 6.6, 2], glow: 2, ember: 2, aN: [8, 5], aF: [3, 4] }], [4, { x: -3, sp: [[-7, -7], [-3, -10], [1, -11], [5, -11], [8, -12.6]], hd: -20, jaw: 24, fl: [8, 5, -3], ember: 1, shut: 1 }], [4, { x: -3, hd: 20, fl: [4, 3.4, -1], ember: 1, shut: 1, smoke: [6, 0] }],
      [4, { x: -3, cold: 1, ember: 0, shut: 1, sp: [[-7, -5], [-3, -6], [1, -6], [5, -5.6], [8.4, -5.6]], tail: [[-7, -5], [-12.4, -3.4], [-17.8, -2], [-22, -2.4], [-24, -5]], hd: 14, hN: [-3, 0], hF: [-13, 0], aN: [12, 0], aF: [0, 0], fl: [0, 0, 0], glow: 0, smoke: [10, 0.6] }], [6, dead(14, 1.3)], [7, dead(18, 2.1)], [7, dead(18, 2.9)], [24, dead(12, 3.6)]], { ev: { 0: 'cry', 3: 'out' } }),
    jump: c([[3, { sp: IDLE.sp.map(([x, y]) => [x, y + 2.4]), hd: 4 }], [3, { sp: [[-7, -6], [-3, -9], [1, -11.4], [5, -13.4], [8.6, -16]], tail: [[-7, -6], [-12, -3.6], [-16, -1.8], [-21, -1.6], [-25, -3]], hd: -20, hN: [-10, 0], hF: [-13, 1], aN: [10, 7], aF: [6, 6], fl: [7, 5, -5] }], [3, { sp: [[-7, -12], [-3, -12.4], [1, -11.6], [5, -10], [8.6, -9]], tail: [[-7, -12], [-12, -14], [-16, -17], [-18, -21], [-18, -25]], hd: 18, hN: [-8, 5], hF: [-12, 6], aN: [11, 1], aF: [7, 2], fl: [8, 5, -3] }]], {}),
    land: c([[3, { sp: IDLE.sp.map(([x, y]) => [x, y + 3]), hd: 16, aN: [10, 0], aF: [5, 0] }], [3, { sp: IDLE.sp.map(([x, y]) => [x, y + 1]), hd: 12 }], [3, {}]], {}),
  };
};
function dead(n, k) { return { x: -3, cold: 1, ember: 0, shut: 1, sp: [[-7, -3.6], [-3, -4.4], [1, -4.4], [5, -3.8], [8.6, -3.4]], tail: [[-7, -3.6], [-12.4, -2.4], [-17.8, -1.8], [-22.6, -1.8], [-26, -2]], hd: 6, hN: [-1, 0], hF: [-14, 0], aN: [13, 0], aF: [-2, 0], fl: [0, 0, 0], glow: 0, smoke: [n, k] }; }
// ---------------------------------------------------------------- what it leaves on the floor: a flame of its own wax, low and wide, and its tail
const fire = (h, w, lean, two) => { const D = new Pad(24, 24, 12, 20); if (two) D.flame(-3.4, 0, h * 0.62, w * 0.7, lean * 0.5, FL); D.flame(two ? 1 : 0, 0, h, w, lean, FL); if (two) D.flame(4.6, 0, h * 0.46, w * 0.55, -lean * 0.4, FL); return D.done(); };
const lost = (h, w, lean, k) => { const D = new Pad(40, 32, 20, 28), P = [[-9, -1.6], [-4, -1.8 - Math.max(0, k)], [2, -1.6], [7, -2 + Math.min(0, k)], [11, -4]]; D.tube(P, (t) => 2.3 - t * 1.3, ({ s }) => WAX[s > 0.36 ? 4 : s > -0.36 ? 3 : 2], { line: INK }); D.set(['bb', 'ab'], { a: EMBER[3], b: EMBER[4] }, -11, -3); if (h > 1) D.flame(11, -3.4, h, w, lean, FL); return D.done(); };
export const bakeKind = () => { const A = clips(), B = clips(true), out = { ...A }; for (const k of Object.keys(B)) out[k + 'Cut'] = B[k]; delete out.coilCut; const { hit, ...run } = B.dash; out.bolt = { ...run, go: Array(6).fill(2.4), ev: {} }; delete out.dashCut; delete out.skidCut;
  // the drop: the tail lashes, and is off
  out.shed = clip(draw, IDLE, body, [[3, { hd: -12, jaw: 14, tail: [[-7, -7.4], [-12, -9], [-16, -13], [-19, -18], [-17, -23]], fl: [13, 6, 4], glow: 2 }], [3, { hd: -6, x: 1, tail: [[-7, -7.4], [-13, -8], [-19, -5], [-25, -4], [-29, -7]], fl: [9, 5, -6] }], [4, stub({ ...IDLE, x: 2, hd: 2, sp: IDLE.sp.map(([x, y], i) => [x + i * 0.4, y - 1]) })]], { ev: { 2: 'drop' }, pt: { 2: [-20, 0] } });
  return { clips: out, shots: { flame: [fire(4, 3.4, 1), fire(8, 5, 1.6), fire(10, 6, -1, 1), fire(11, 6, 1.6, 1), fire(9, 6.4, 0.4, 1), fire(6, 5, 1), fire(3, 3, 0.4)], tail: [lost(9, 5, 2, 1), lost(11, 5.4, -1, -1), lost(10, 5.2, 1.4, 1.4), lost(6, 4.4, 1, 0), lost(3, 3, 0, 0), lost(0, 0, 0, 0)] } }; };

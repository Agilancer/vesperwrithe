// The Keelborn, remade: a king carved for the bow of a ship, who went on being a king when the ship stopped being one. Oak from the crown down, sea-green paint in his hair and beard, a gilt stem running
// up under him out of the wreck of her bows; and he has her anchor. He gets about by throwing it ahead of him and hauling the rest of himself up to it.
import { stage, STUFF, PAL, INK, bakeTable, casts, S, TAU, clay, egg, ball, bar, box, rope, slab, join, lerp, clamp, frame3, turn3, mul, go, at3, figure, chain, crescent, streaks } from '../small/_dead.mjs';
import { visage, lying, eyes } from '../_visage.mjs'; import { poses } from '../_visages.mjs';
const { PHOBOS: PH, HERO, ENV, FOES_ELEMENTS: FE, FOES_GARRISON: FG } = PAL, W = ENV.wood, WD = [W[0], W[1], W[2], W[3], W[4], W[5], FE.scaleB[3]], GO = ENV.gold, ST = [W[0], W[1], GO[0], GO[1], GO[2], GO[3], GO[4]], TL = FG.teal, IR = PH.plate, BN = PH.bone, BL = FE.star, RM = [WD, GO, ST, TL, IR, BN, BL], SM = [HERO.smear[3], HERO.smear[2], HERO.smear[1]];
export const K = { w: 26, h: 68, back: -90, low: 60 };
// his head, on the skull they all have: the crown cut from the one block with it, the hair dragged back off a high brow, a square beard
const V = visage('keelborn', { rise: 3, px: `
  ....T...T...T....
  ...TTT.TTT.TTT...
  ...TTTTTTTTTTT...
  ...tJttttJttttJ..
  ..344545544lll...
  .3445544333mlLl..
  .23443332s3mmll..
  2344332.aasmrrrr.
  233432..lLmmweL..
  .2332...asmmmllLl
  .232....UUsmmmlL.
  ..2.....UuvvvNMv.
  ........UuuvvVVv.
  ........UUuuvvVv.
  .........UUuuvv..
  ..........UUuv...` }, { skin: [W[2], W[3], W[4], W[5], W[5]], brow: TL[1], lip: W[2], hair: TL, beard: TL, trim: [GO[4], GO[2]], jewel: [FE.star?.[3] ?? IR[5], GO[5]] });
const HEADS = poses(V, { level: ['level'], blink: ['level', 'blink'], hard: ['level', 'strain'], up: ['up', 'wide'], down: ['down'], shut: ['down', 'blink'], cry: ['level', 'wide'] }); { const h = lying(V('level', 'blink'), 1); HEADS.lie = { g: h.g, piv: h.piv }; }
// oak: a joint of the plate across the breast painted for a collar, gilt along its edge; the grain below it
const breast = ({ x, y, z }) => { const e = y + 11 - Math.abs(z) * 0.4, k = Math.abs(y + 4.6 - Math.abs(Math.abs(z) - 3.6) * -0.34); if (x > 1.5 && e > 0.7) { if (k < 0.62) return -2; if (k < 1.8 && y + 4.6 < 0) return 1; if (y > -2.6 && Math.abs(((y + 40) % 3) - 1) < 0.5 && Math.abs(z) > 1.6) return -1; } return x > -1 && Math.abs(e) < 0.7 ? { R: GO, d: 0 } : x > -1 && e < 0 ? { R: TL, d: ((y * 1.2 + Math.abs(z) + 40) % 3.4) < 1 ? -1 : 0 } : Math.abs(z) < 0.5 && x > 2 ? -1 : 0; };
const B = { yaw: 26, hip: 36, waist: 6.4, sh: 13, sw: 8, neck: 14, nx: 1.6, lean: 16, bend: 6, look: 0, R: WD, th: STUFF.skin, ramps: RM, far: -1, nk: 0, legs: null,
  torso: { hip: [4.8, 4, 5.4], belly: [4.8, 5, 5.2], chest: [8, 7.2, 8.6], bx: 0.4, low: ({ y, z, x }) => (x > 1 && (Math.abs(z) < 0.45 || Math.abs(((y + 40) % 3.6) - 1) < 0.4) ? -1 : 0), high: breast },
  arms: { len: [12.6, 12], r: [3.7, 3, 2.3], hand: 1.02, hd: 0, tone: ({ u }) => (Math.abs(u - 1.72) < 0.1 ? { R: GO, d: 0 } : 0), more: (j, s, P) => [egg([P[0], P[1] + 0.2, P[2] + s * 0.8], [4.4, 4.3, 4.1]), ball([lerp(P[0], j.J[0], 0.52), lerp(P[1], j.J[1], 0.52), lerp(P[2], j.J[2], 0.52)], 3.7)] } };
// ---- the bows of her: a hollow of planks on a curved stem, broken off behind him
const stemAt = (y) => { const u = clamp(-y / 35); return 15.4 - 17 * (1 - u) * (1 - u); };
const ENDS = [-35, -42, -29, -37, -24, -15, -10], PL = 5.8;
const hullF = (x, y, z) => { const u = clamp(-y / 35), d = stemAt(y) - x, b = (1.6 + (3.4 + 6 * u) * Math.pow(clamp(d / 22), 0.6)) * (0.5 + 0.5 * clamp(u * 3)), r = clamp(Math.floor(-y / PL), 0, 6), t = (((-y / PL) % 1) + 1) % 1, e = ENDS[r] + Math.abs(t - [0.3, 0.7, 0.5, 0.2, 0.6, 0.5, 0.5][r]) * 11, top = -35 + clamp((4 - x) / 34) * 20; return Math.max(Math.abs(z) - b, -d, e - x, top - y, y) * 0.62; };
const beam = (x, y) => (1.6 + (3.4 + 6 * clamp(-y / 35)) * Math.pow(clamp((stemAt(y) - x) / 22), 0.6)) * (0.5 + 0.5 * clamp(clamp(-y / 35) * 3));
const hull = (c, H, p) => {
  const w = p.w || 0, M = H.M;
  // two of her ribs, standing up out of the break
  for (const [x, h, z] of [[-13, 33, -4], [-25, 24, -3], [-19, 29, 4]]) c.body({ f: rope([[x, -6, z], [x - 2.6, -h * 0.62, z * 1.3], [x - 0.6, -h, z * 0.9]], [2, 1.9, 1.1]), at: H.at, M, mid: [x, -h / 2, z], r: h * 0.6 + 4, R: WD, d: z < 0 ? -2 : -1, lo: 0, th: STUFF.matte, id: z < 0 ? 1 : 2, ramps: RM });
  c.body({ f: hullF, at: H.at, M, mid: [-12, -16, 0], r: 38, R: WD, d: 0, lo: 0, th: STUFF.matte, id: 10, ramps: RM, tone: ({ x, y }) => { const r = Math.floor(-y / PL), t = (((-y / PL) % 1) + 1) % 1; return t < 0.17 ? { c: WD[1] } : t > 0.8 ? 1 : Math.abs(((x + r * 7.3 + 90) % 16) - 1) < 0.7 && t > 0.3 && t < 0.7 ? { c: WD[1] } : ((x * 0.6 + r * 5 + 60) % 9) < 3 && t > 0.4 && t < 0.62 ? -1 : 0; } });
  // the stem, gilt once, scrolled over at the foot; the keel behind it
  c.body({ f: join(0.6, rope([[-1.4, -2.2, 0], [7.4, -8.6, 0], [12.6, -17, 0], [15.4, -26, 0], [16, -36, 0]], [2.4, 2.5, 2.6, 2.5, 2.1]), bar([-1.4, -2, 0], [-27, -2, 0], 1.9, 1.5)), at: H.at, M, mid: [2, -16, 0], r: 34, R: ST, d: 0, lo: 1, th: STUFF.matte, id: 12, ramps: RM, tone: ({ x, y }) => (x < -4 ? -1 : ((y + 60) % 7) < 0.9 ? -2 : 0) });
  // shells on her, and the weed that hangs from her rail
  for (const [x, y, r] of [[-2.5, -9, 2.5], [-6.4, -7, 1.9], [0.8, -12.6, 1.7], [-17, -13.4, 2.1], [-20, -11.4, 1.5]]) c.body({ f: join(0.2, egg([0, 0, 0], [r, r * 1.1, r])), at: H.p([x, y, beam(x, y) - 0.2]), M, mid: [0, 0, 0], r: r + 2, R: BN, d: 0, lo: 1, th: STUFF.matte, id: 14, ramps: RM });
  for (const [i, [x, L]] of [[-5, 15], [-10, 9], [-15, 17], [-26, 12]].entries()) { const y0 = -35 + clamp((4 - x) / 34) * 20, q = S(w + i * 1.7) * 0.9, z = beam(x, y0) + 0.7; c.body({ f: rope([[x, y0 - 0.6, z - 3], [x - 0.6, y0 + 1.6, z], [x - 1 + q * 0.5, y0 + L * 0.55, z], [x - 0.2 + q, y0 + L, z - 1]], [1.8, 2, 1.7, 0.4]), at: H.at, M, mid: [x, y0 + L / 2, z], r: L * 0.6 + 5, R: TL, d: 0, lo: 1, th: STUFF.matte, id: 15 + (i & 1), ramps: RM }); }
};
// ---- the anchor. at [x, up, z] its ring end; a the way the shank points from there (degrees, 0 ahead, 90 down)
const ANCH = [13, 16];
const anchor = (c, X, [x, up, a, z = 12, rl = 0]) => {
  const M = turn3([0, a, rl]), at = [X + x, -up, z], g = Math.PI / 180, o = { at, M, ramps: RM }, P = [-74, -40, 0, 40, 74].map((q) => [ANCH[0] + Math.cos(q * g) * ANCH[1], S(q * g) * ANCH[1], 0]);
  c.body({ ...o, f: (u, v, w) => Math.max(Math.abs(Math.hypot(u + 2.4, v) - 2.7) - 0.9, Math.abs(w) - 1), mid: [-2.4, 0, 0], r: 5, R: IR, d: -1, lo: 1, th: STUFF.metal, id: 60 });
  c.body({ ...o, f: join(0.8, bar([0, 0, 0], [28, 0, 0], 1.7, 2.3), rope(P, [1.7, 2.3, 2.8, 2.3, 1.7])), mid: [15, 0, 0], r: 24, R: IR, d: 0, lo: 1, th: STUFF.metal, id: 61, tone: ({ x: u, y: v }) => (u < 26 && Math.abs(v) < 1.7 && Math.abs(((u + 40) % 7) - 1) < 0.5 ? -1 : 0) });
  for (const s of [-1, 1]) c.body({ ...o, f: slab([[P[s < 0 ? 0 : 4][0] - 6, s * 21], [P[4][0] + 5.4, s * 14.6], [P[4][0] - 4.4, s * 9.6]], 1.2, 0.5), mid: [17, s * 15, 0], r: 11, R: IR, d: 1, lo: 2, th: STUFF.metal, id: 62 });
  c.body({ ...o, f: bar([3.4, -8, 0], [3.4, 8, 0], 1.5), mid: [3.4, 0, 0], r: 10, R: WD, d: 1, lo: 2, th: STUFF.matte, id: 63 });
  c.body({ ...o, f: join(0, ball([3.4, -8.4, 0], 2), ball([3.4, 8.4, 0], 2), (u, v, w) => Math.max(Math.hypot(v, w) - 3, Math.abs(u - 25.4) - 1.3)), mid: [14, 0, 0], r: 18, R: GO, d: 0, lo: 1, th: STUFF.metal, id: 64 });
};
const on = ([x, up, a], t) => { const g = (a * Math.PI) / 180; return [x + Math.cos(g) * t, up - S(g) * t]; };
// p: x; pi the bows' pitch (nose up below 0) about pv; lf lifted; lean bend tw of him; hd which head; an the anchor [x, up, turned, z]; tn tf where on its shank his hands are (null: not on it); ha hg a hand elsewhere [x, up, z]; ln: chain from his hand to its ring; w
export const paint = (st, f, p) => {
  const X = p.x || 0, c = clay(st), pv = p.pv ?? ((p.pi || 0) < 0 ? -30 : 2), MH = turn3([12, p.pi || 0, p.rl || 0]), A0 = go(MH, [pv, 0, 0]), HU = frame3([X + pv - A0[0], -(p.lf || 0) - A0[1], -A0[2]], null, MH), yaw = B.yaw, hip = p.hip ? [X + p.hip[0], -p.hip[1], 0] : HU.p([3.6, -37, 0]);
  const MY = turn3([yaw]), lean = p.lean ?? B.lean, T0 = frame3([hip[0], hip[1], 0], [yaw + (p.tw || 0), lean, p.side || 0]), C0 = T0.on([p.tc || 0, p.bend ?? B.bend, 0], [0, -B.waist, 0]), S0 = C0.p([0.4, -B.sh, 0]), E3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => go(MY, e)), un = ([x, u, z]) => { const v = [X + x - S0[0], -u - S0[1], z - S0[2]]; return E3.map((e) => e[0] * v[0] + e[1] * v[1] + e[2] * v[2]); };
  const an = p.an, hand = (own, t, z) => (own ? own : an ? [...on(an, t), z] : [12, 40, z]), ha = hand(p.ha, p.tn ?? 6, (an?.[3] ?? 12) + 1), hg = hand(p.hg, p.tf ?? 14, (an?.[3] ?? 12) - 4);
  if (p.wreck) p.wreck(c, X); else hull(c, HU, p);
  const cy = Math.cos(yaw / 57.3), Q = { ...p, lean, x: hip[0], hx: 0, hy: -hip[1], hn: un(ha), hf: un(hg), cn: p.cn ?? 1, cf: p.cf ?? 1 }; void cy;
  if (an && p.back) anchor(c, X, an);
  const F = figure(c, Q, B), { C } = F;
  // where the oak of him goes into the oak of her: a ruff of painted weed, gilt under it
  if (!p.wreck) c.body({ f: (x, y, z) => { const r = Math.hypot(x / 6.6, z / 7), a = Math.atan2(z, x); return Math.max((r - 1) * 5.4, y - 2.4 - Math.abs(S(a * 4.5)) * 2.2, -1.6 - y) * 0.8; }, at: F.T.p([0, 1.2, 0]), M: F.T.M, mid: [0, 1, 0], r: 11, R: TL, d: 0, lo: 1, th: STUFF.matte, id: 13, ramps: RM, tone: ({ y, x, z }) => (y < 0.2 ? { R: GO, d: 0 } : S(Math.atan2(z, x) * 9) > 0.6 ? -1 : 0) });
  c.body({ f: ball([0, 0, 0], 1.9), at: C.p([6.6, -6.4, 0.4]), M: C.M, mid: [0, 0, 0], r: 4, R: IR, d: 2, lo: 3, th: STUFF.wet, id: 16, ramps: RM });
  if (p.sh) for (const [i, [dx, dy, a]] of [[-3, -5, -62], [2, -6, -84], [5, -3, -112]].entries()) c.body({ f: slab([[-9, -1.6], [-3, -2.2], [10, 0], [-3, 1.8], [-9, 1.2]], 1.2, 0.3), at: [X + ha[0] + dx, -ha[1] + dy, 16 - i], turn: [0, a, 0], mid: [0, 0, 0], r: 12, R: WD, d: 1, lo: 2, th: STUFF.matte, id: 66 + i, ramps: RM });
  if (p.ln) chain(c, [ha[0] + X, -ha[1], 13], [X + an[0] - Math.cos(an[2] / 57.3) * 4, -an[1] + S(an[2] / 57.3) * 4, 13], p.sag ?? 1, { R: IR, d: 0, r: 1.5, links: 1, id: 70 });
  if (p.lk) chain(c, [ha[0] + X, -ha[1], 13], [X + p.lk[0], -p.lk[1], 13], p.sag ?? 0, { R: IR, d: 0, r: 1.5, links: 1, id: 70 });
  if (an && !p.back) anchor(c, X, an);
  // the hair, as it was cut: five locks of it lying back in the wind of a ship that was moving
  const N = C.p([1.2, -B.sh + 0.4, 0]), q = p.at0 ? [X + p.at0[0], -p.at0[1]] : [N[0], N[1]], h = HEADS[p.hd || 'level'], tl = ((p.ht || 0) * Math.PI) / 180, R2 = ([x, y]) => [q[0] + x * Math.cos(tl) - y * S(tl), q[1] + x * S(tl) + y * Math.cos(tl)];
  if (!p.nohair) for (const [i, [a, b, d]] of [[[-4, -10], [-11, -10.6], [-19, -8]], [[-4.6, -7.4], [-12, -6], [-20, -1.6]], [[-4.6, -5], [-10.6, -1.6], [-16.4, 4]], [[-4, -3], [-8.4, 2], [-11.6, 8.4]]].entries()) c.body({ f: rope([[...R2(a), 3 - i], [...R2(b), 3.4 - i], [...R2(d), 2 - i]], [2.4, 2.5, 0.5]), at: [0, 0, 0], mid: [...R2(b), 2], r: 14, R: TL, d: i === 1 ? 1 : 0, lo: 1, th: STUFF.matte, id: 17 + (i & 1), ramps: RM });
  c.bake();
  const L = st.frame.img, ox = Math.round(st.frame.ox + q[0]) - h.piv[0], oy = Math.round(st.frame.oy + q[1]) - h.piv[1], g = h.g; for (let y = -1; y <= g.h; y++) for (let x = -1; x <= g.w; x++) if (!g.a(x, y) && (g.a(x - 1, y) || g.a(x + 1, y) || g.a(x, y - 1) || g.a(x, y + 1)) && L.a(ox + x, oy + y)) L.px(ox + x, oy + y, INK);
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.a(x, y)) L.px(ox + x, oy + y, g.get(x, y));
  if (p.over) { const c2 = clay(st); if (p.ln) chain(c2, [ha[0] + X, -ha[1], 13], [X + an[0] - Math.cos(an[2] / 57.3) * 4, -an[1] + S(an[2] / 57.3) * 4, 13], p.sag ?? 1, { R: IR, d: 0, r: 1.5, links: 1, id: 70 }); if (an) anchor(c2, X, an); figure(c2, Q, { ...B, torso: null }); c2.bake(); }
  const cr = p.crown; if (cr) { const c3 = clay(st); c3.body({ f: join(0.2, box([0, 0, 0], [5.4, 1.8, 3], 0.6), ...[-4.4, 0, 4.4].map((x) => bar([x, -1, 0], [x, -4.4, 0], 1.4, 0.5))), at: [X + cr[0], -cr[1], 20], turn: [0, cr[2] || 0], mid: [0, -1, 0], r: 9, R: GO, d: 0, lo: 1, th: STUFF.metal, id: 90, ramps: RM }); c3.bake(); }
  const top = Math.min(76, Math.max(30, -q[1] + 12)); return { lies: p.lies, body: p.body || (p.lies ? undefined : [X - 16, -top, 40, top]), keep: (v) => eyes(v) || v === GO[5] || v === W[2], after: (M) => { for (const k of p.whips || []) crescent(st, [X + k[0], -k[1]], k[2], k[3], k[4], k[5] || 4, [IR[6], IR[5], IR[4]])(M); if (p.air) streaks(st, p.air.map(([x, u, n]) => [X + x, u, n]), SM)(M); } };
};
const ID = (o = {}) => ({ an: [15, 44, 24], ...o });
// the walk: the anchor lies where it fell, and he comes up to it hand over hand
const FAR = 46, PULL = 4.2;
const HAUL = (i) => { const g = i * PULL, u = i & 1; return { an: [FAR - g, 23, 32], ln: 1, sag: 1.5 - i * 0.2, ha: [u ? 15 : 24 - i * 0.5, u ? 41 : 43, 14], hg: [u ? 24 - i * 0.5 : 15, u ? 43 : 40, 4], lean: 26 - (u ? 5 : 0), bend: 12, pi: [2, -2, -4, -3, 0][i], lf: [0, 0.6, 1.4, 0.8, 0][i], w: i * 0.8 }; };
const LASSO = (i) => ({ lean: 6, bend: 0, an: [[16, 88, -8], [2, 92, -64], [-14, 88, 188], [8, 92, -116]][i & 3].concat([[14, 2, -8, 2][i & 3]]), ha: [6, 79, 10], hg: [20, 38, 0], ln: 1, sag: 0, hd: 'hard', w: i * 1.2, back: (i & 3) === 2 });
const PRONE = (i) => ({ pi: -7 + i * 2, lf: 1 + i, lean: 64, bend: 8, ha: [43, 43 + i, 12], hg: [47, 41 + i, 0], hd: 'hard', ht: 10, w: i * 2, tw: 0, air: [[-44, 30 + i * 3, 14], [-50, 18 - i * 2, 18], [-42, 8 + i, 12]] });
const DOWN = (o = {}) => ({ lies: 1, wreck: WRECK(0), hip: [2, 8.4], lean: 87, bend: 5, hd: 'lie', at0: [23, 6.4], ha: [36, 3, 14], hg: [31, 3, -8], cn: 0.2, cf: 0.2, ht: 34, an: [50, 5, 3, -8, 72], back: 1, ...o });
const WRECK = (k) => (c, X) => { for (const [i, [x, u, l, a, z, d]] of [[-20, 13, 27, -38, -7, -2], [-34, 11, 21, 32, -6, -2], [-27, 9, 25, -16, -3, -1], [-10, 9, 20, -58, -6, -1], [-36, 2.6, 23, 2, 6, 0], [-22, 6.4, 23, 9, 2, 0], [-12, 2.8, 20, -5, 10, 1], [4, 2.4, 13, 3, 12, 0]].entries()) c.body({ f: slab([[-l / 2, -2], [l / 2 - 3, -2.4], [l / 2, 0.6], [l / 2 - 5, 2.2], [-l / 2 + 4, 2.2], [-l / 2 - 1.6, 0]], 2.2, 0.4), at: [X + x + k * [-6, -9, -2, 3, -7, -3, 2, 7][i], -u - k * [14, 6, 19, 12, 3, 16, 8, 3][i], z], turn: [0, a + k * [-22, 30, 24, -14, 12, -34, 26, -40][i], 0], mid: [0, 0, 0], r: l / 2 + 4, R: WD, d, lo: 1, th: STUFF.matte, id: 40 + i, ramps: RM, tone: ({ x: q, y }) => (y > 1.2 ? -1 : Math.abs(((q + 40) % 9) - 1) < 0.7 && Math.abs(y) < 0.7 ? { c: WD[1] } : 0) });
  c.body({ f: rope([[0, 0, 0], [8, -5.6, 0], [17, -8, 0], [25, -6, 0]], [2.6, 2.7, 2.6, 2]), at: [X - 42 + k * 34, -2.8 - k * 6, 12], turn: [0, -9 - k * 48, 0], mid: [12, -4, 0], r: 18, R: ST, d: 0, lo: 1, th: STUFF.matte, id: 50, ramps: RM, tone: ({ x }) => (((x + 60) % 7) < 0.9 ? -2 : 0) });
  for (const [x, z] of [[-18, 13], [-13, 14]]) c.body({ f: ball([0, 0, 0], 2.1), at: [X + x - k * 4, -2.2 - k * 12, z], mid: [0, 0, 0], r: 4, R: BN, d: 0, lo: 1, th: STUFF.matte, id: 51, ramps: RM });
  c.body({ f: rope([[-6, -1.4, 0], [0, -2.6, 0], [7, -1.2, 0]], [1.8, 2.1, 0.6]), at: [X + 12, 0, 16], mid: [0, -1, 0], r: 9, R: TL, d: 0, lo: 1, th: STUFF.matte, id: 52, ramps: RM }); };
const SAG = (i) => ({ pi: 4, lean: 54 + i * 3, bend: 34, hd: 'shut', ht: -74, an: [29, 31, 88, 14], tn: 1, tf: 9, cn: 0.2, cf: 0.2, ha: [33, 24 - i, 17], hg: [22, 24 - i, 6], w: i * 0.7 });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => { const s = S((i / 6) * TAU); return [9, ID({ lean: 16 + s * 1.4, bend: 6 + s * 1.4, an: [15, 44 + s * 1.2, 24 + s * 1.4], w: (i / 6) * TAU, hd: i === 4 ? 'blink' : 'level' })]; }) },
  walk: { loop: true, speed: 0, sfx: { 0: 'clank', 2: 'creak' }, keys: [...[0, 1, 2, 3, 4].map((i) => [5, HAUL(i)]), [5, ID({ an: [18, 38, 44], lean: 20, w: 4 })], [5, ID({ an: [4, 47, 96], lean: 8, ha: [6, 43, 14], hg: [14, 46, 4], ln: 0, w: 4.8 })], [5, ID({ an: [32, 44, -14], lean: 26, ln: 1, sag: 0, ha: [26, 49, 14], hg: [20, 45, 4], w: 5.6 })]] },
  // the anchor up over his crown, all the way back; and out to the end of its chain, and down
  heft: { tell: [1, 'glint', 24, [-22, -92, 10, 10]], sfx: { 0: 'creak', 1: 'groan' }, keys: [[8, ID({ an: [16, 60, -40], lean: 6, pi: -2 })], [12, ID({ an: [5, 73, -148], tn: 4, tf: 11, lean: -6, bend: -4, pi: -5, hd: 'hard' })], [12, ID({ an: [4, 72, -154], tn: 4, tf: 11, lean: -10, bend: -6, pi: -7, hd: 'hard', w: 1 })]] },
  fling: { sfx: { 0: 'swingHeavy', 2: 'clang' }, ev: { 2: 'bite' }, pt: { 2: [92, -3] }, hit: { 0: [52, -94, 44, 38], 1: [62, -66, 44, 46], 2: [66, -40, 42, 40] }, keys: [[2, { an: [54, 68, -16], ln: 1, sag: -3, ha: [23, 64, 13], hg: [17, 62, 2], lean: 24, bend: 14, pi: 2, hd: 'cry', whips: [[6, 52, 86, -76, -24, 7]] }], [3, { an: [66, 46, 34], ln: 1, sag: -2, ha: [27, 53, 13], hg: [21, 51, 2], lean: 30, bend: 18, pi: 3, hd: 'cry', whips: [[6, 46, 94, -48, -4, 7]] }], [3, { an: [70, 25, 32], ln: 1, sag: 0, ha: [27, 46, 13], hg: [21, 44, 2], lean: 32, bend: 20, pi: 4, hd: 'hard' }], [9, { an: [70, 25, 32], ln: 1, sag: 3, ha: [25, 43, 13], hg: [19, 41, 2], lean: 30, bend: 22, pi: 4, hd: 'down' }]] },
  drag: { sfx: { 0: 'clank', 2: 'clank' }, keys: [0, 1, 2, 3].map((i) => [10, { an: [[58, 46, 35, 26][i], 24, 32], ln: 1, sag: [2, 1.4, 1, 0][i], ha: [i & 1 ? 24 : 12, i & 1 ? 40 : 37, 14], hg: [i & 1 ? 13 : 23, i & 1 ? 37 : 40, 4], lean: i & 1 ? 30 : 16, bend: 20, pi: 2, hd: 'down', w: i * 0.8 }]) },
  // a rail of his own ship comes away in his hand
  wrench: { tell: [1, 'glint', 24, [-12, -44, 10, 10]], sfx: { 0: 'creak', 1: 'groan', 2: 'slam' }, keys: [[8, ID({ an: [23, 35, 88], tf: 3, ha: [-5, 34, 15], lean: 14, bend: 10, tw: 10, hd: 'down' })], [14, ID({ an: [23, 35, 88], tf: 3, ha: [-7, 31, 15], lean: 8, bend: 16, tw: 16, pi: 2, hd: 'down', w: 1 })], [12, ID({ an: [23, 35, 88], tf: 3, ha: [-10, 60, 14], lean: 0, bend: -2, tw: 14, pi: -2, hd: 'hard', sh: 1, w: 2 })]] },
  strew: { sfx: { 0: 'swing' }, ev: { 0: 'splint' }, pt: { 0: [30, -56] }, keys: [[3, ID({ an: [23, 35, 88], tf: 3, ha: [26, 58, 13], lean: 26, bend: 14, tw: -10, hd: 'cry', cn: 0.2, whips: [[8, 54, 24, -120, -20, 4]] })], [9, ID({ an: [23, 35, 88], tf: 3, ha: [25, 42, 13], lean: 30, bend: 18, tw: -12, hd: 'hard', cn: 0.2 })], [8, ID({ an: [20, 40, 60], lean: 20 })]] },
  // she puts her head down, comes up on her stern with him at the top of it, and falls on the man in front
  rear: { tell: [2, 'heavy', 28, [6, -44, 12, 12]], sfx: { 0: 'creak', 1: 'groan', 2: 'creak' }, keys: [[7, ID({ pi: 7, lean: 30, bend: 12, an: [20, 34, 40], hd: 'down' })], [9, ID({ pi: -14, pv: -30, lean: 2, bend: 2, an: [10, 56, 82], hd: 'hard', w: 1 })], [12, ID({ pi: -29, pv: -30, lean: -16, bend: -6, an: [-8, 72, 76], hd: 'hard', w: 2 })], [10, ID({ pi: -31, pv: -30, lean: -19, bend: -7, an: [-10, 73, 73], hd: 'hard', w: 3 })]] },
  crash: { sfx: { 0: 'swingHeavy', 2: 'slam' }, go: { 0: 4.6, 1: 4.6 }, ev: { 2: 'bow' }, pt: { 2: [16, -3] }, hit: { 1: [-2, -50, 46, 50], 2: [-2, -44, 48, 44] }, keys: [[3, ID({ pi: -15, pv: -30, lean: 14, bend: 6, an: [15, 61, 84], hd: 'cry', air: [[-30, 60, 14], [-26, 44, 18]] })], [3, ID({ pi: -4, lean: 34, bend: 14, an: [19, 51, 86], hd: 'cry', air: [[-34, 50, 12], [-30, 34, 16]] })], [9, ID({ pi: 5, lean: 40, bend: 18, an: [24, 44, 88], hd: 'hard' })]] },
  sag: { loop: true, sfx: {}, keys: [0, 1].map((i) => [16, SAG(i)]) },
  // new: the anchor round over his head, out over his man and into the floor beyond; and he comes up the chain to it, laid out along the bow as he was carved to be
  lasso: { tell: [0, 'heavy', 36, [0, -88, 12, 12]], sfx: { 0: 'swing', 2: 'swing', 4: 'swing', 6: 'swing' }, keys: [0, 1, 2, 3, 0, 1, 2, 3].map((i, n) => [n < 4 ? 5 : 4, LASSO(i)]) },
  hurl: { sfx: { 0: 'swingHeavy' }, ev: { 1: 'anchor' }, pt: { 1: [50, -76] }, keys: [[3, { an: [30, 78, -24], ln: 1, sag: 0, ha: [22, 70, 13], hg: [12, 56, -4], lean: 22, bend: 10, hd: 'cry' }], [40, { ha: [29, 58, 13], hg: [32, 50, -7], lean: 30, bend: 14, pi: 2, hd: 'cry' }]] },
  taut: { sfx: { 0: 'clank' }, keys: [[10, { ha: [22, 47, 13], hg: [15, 44, 4], lean: 2, bend: 10, pi: -5, hd: 'hard' }]] },
  plough: { loop: true, sfx: { 0: 'grind' }, hit: { 0: [-2, -30, 26, 30], 1: [-2, -30, 26, 30] }, keys: [0, 1].map((i) => [4, PRONE(i)]) },
  weigh: { sfx: { 0: 'clang' }, keys: [[8, { an: [30, 24, 32], ha: [32, 27, 14], hg: [28, 32, 6], lean: 46, bend: 20, pi: 3, hd: 'down' }], [8, { an: [21, 36, 70], lean: 34, bend: 18, pi: 3, hd: 'down' }]] },
  // her anchor stood up before his face
  guard: { sfx: { 0: 'clank' }, keys: [[4, ID({ an: [18, 42, -30], lean: 10 })], ...[0, 1].map((i) => [14, ID({ over: 1, an: [31, 36 + i, -90, 16], tn: 2, tf: 12, lean: 11 + i, bend: 14, hd: 'down', pi: 1, w: i })]), [4, ID({ an: [17, 42, -20], lean: 12 })]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, ID({ x: -4, pi: -5, over: 1, an: [23, 38, -100, 16], tn: 2, tf: 12, lean: -6, bend: 14, hd: 'shut', w: 2 })], [5, ID({ x: -2, pi: -1, over: 1, an: [28, 37, -94, 16], tn: 2, tf: 12, lean: 8, bend: 16, hd: 'down', w: 3 })], [4, ID({ an: [16, 43, 0] })]] },
  // off with the crown of it against the stones, and back she goes
  shy: { sfx: { 0: 'clank', 1: 'grind' }, go: { 1: -4.4, 2: -3 }, keys: [[4, ID({ an: [19, 36, 62], lean: 28, bend: 14, hd: 'hard' })], [4, ID({ an: [29, 36, 52], ha: [28, 41, 14], hg: [25, 44, 4], lean: 22, bend: 8, pi: -7, lf: 1, hd: 'hard', w: 2, air: [[34, 26, 10], [30, 14, 12]] })], [5, ID({ an: [26, 38, 44], lean: 16, pi: -4, w: 3 })], [6, ID({ an: [18, 42, 30], lean: 16, w: 3.6 })]] },
  hurt: { sfx: { 0: 'knock' }, keys: [[5, ID({ x: -3, pi: -7, lean: -10, bend: -12, hd: 'up', ht: 12, an: [20, 50, -26], ha: [15, 56, 16], hg: [26, 46, 2], w: 2 })], [8, ID({ x: -1, pi: 3, lean: 28, bend: 18, hd: 'shut', an: [19, 36, 46], w: 3 })]] },
  // he throws up his hands; she goes at the seams; and he goes over her bow as he was always going to
  death: { sfx: { 0: 'groan', 1: 'clang', 2: 'slam', 4: 'slam' }, ev: { 2: 'burst' }, pt: { 2: [-10, -14] }, keys: [[9, { pi: -11, lean: -18, bend: -14, hd: 'cry', ht: 16, an: [30, 52, -34], ha: [4, 78, 14], hg: [18, 74, -4], cn: 0.1, cf: 0.1, w: 2 }], [8, { pi: 9, lf: -0.6, lean: 34, bend: 18, hd: 'shut', an: [40, 25, 44], ha: [22, 42, 14], hg: [26, 38, 0], cn: 0.1, cf: 0.1, w: 3 }], [6, { wreck: WRECK(1), hip: [2, 27], lean: 44, bend: 14, hd: 'shut', ha: [27, 36, 14], hg: [30, 30, -4], cn: 0.1, cf: 0.1, an: [47, 17, 10, -8, 44], back: 1 }], [5, { wreck: WRECK(0.4), hip: [2, 17], lean: 66, bend: 12, hd: 'shut', ht: 20, ha: [32, 16, 14], hg: [30, 12, -4], cn: 0.1, cf: 0.1, an: [50, 9, 5, -8, 64], back: 1 }], ...[[6, 9.4], [46, 8.4], [6, 8.4], [6, 8.4]].map(([n, hy]) => [n, DOWN({ hip: [2, hy] })])] },
};
// a splinter of her, turned sixteen ways; the anchor in the air, and in the floor; two links of chain
const shot = (w, draw) => { const s = stage({ w, h: w, n: 1 }, { name: 's', j: 0 }), c = clay(s); draw(c); c.bake(); const L = s.frame.img, [ox, oy] = s.P([0, 0]).map(Math.round); L.outline(INK); return { img: L, ox, oy: oy - w / 2 }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {
  splint: Array.from({ length: 16 }, (_, i) => shot(40, (c) => c.body({ f: slab([[-10, -1.6], [-4, -2.4], [11, 0], [-3, 2], [-8, 1.4], [-6, 0]], 1.3, 0.3), at: [0, -20, 0], turn: [0, i * 22.5, 0], mid: [0, 0, 0], r: 14, R: WD, d: 1, lo: 2, th: STUFF.matte, id: 1, ramps: RM, tone: ({ x, y }) => (x < -5 ? 1 : y > 0.6 ? -1 : 0) }))),
  anchor: [-50, -20, 10, 40, 66, 36].map((a) => shot(76, (c) => anchor(c, 0, [Math.cos((a * Math.PI) / 180) * -15, 38 + S((a * Math.PI) / 180) * 15, a, 0]))),
  link: [0, 1].map((n) => shot(10, (c) => c.body({ f: n ? egg([0, 0, 0], [2.4, 1, 1.5]) : egg([0, 0, 0], [1.7, 1.9, 1.7]), at: [0, -5, 0], mid: [0, 0, 0], r: 4, R: IR, d: n ? -1 : 1, lo: 1, th: STUFF.metal, id: 1, ramps: RM }))) } });

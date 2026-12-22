// The Bone-witch's figure: the old hedge-witch, drawn again. A great hooked nose and a long chin, grey hair under a dark
// circlet with two slim blue horns; a dead giant's ribs and collar bones worn over the shoulders for a mantle; a charcoal gown
// in long folds that trails on the floor behind her, blue at the cuffs; a belt with a blue stone and a pouch of knuckle bones;
// and one great pale thigh bone, knobbed at both ends, held low on the shaft. Her curse is green, at the bone's far end.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key
// Built on the robbers' body (../rogues/_men.mjs). The light is upper front.
import { lay, face, bodyOf, shape, tube, rag, leg, legOf, armTo, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, INK, PAL, LIGHT, at } from '../rogues/_men.mjs';
const { PHOBOS: PH, HERO, FOES_GARRISON: FG } = PAL;
export const K = { w: 7, h: 46 }, B = { TH: 12.6, SH: 11, UA: 9.8, FA: 9.6 };
export const GOWN = PH.rag, BONE = PH.bone, OLD = PH.bone, BLUE = PH.frost, BELT = PH.leather, SHOE = PH.leather, SKIN = HERO.skin, HAIR = PH.bone;
const HP = { k: INK, ...key({ ABCDE: [BLUE, 1] }), ...key({ ghijJ: [HAIR, 0] }), ...key({ stuvw: [SKIN, 0] }), W: HERO.shirt[3], x: PH.black[1], y: PH.black[2], z: PH.black[3] };
const CROWN = `
    ..D................D....
    ..E................E....
    ..DD..............CD....
    ..CD..............CD....
    ..CDD............CDD....
    ...CDD...jjjj...BCD.....
    ...BCDiijJJJjji.BCD.....
    ....BByCCCDDDDCCBC......
    ...hhxyyBBBCCCCBB.......
`;
export const HEAD = {
  level: mk(CROWN + `
    ..hhiijiiijisttuv.......
    ..hiijjiijihskkkkv......
    .hhiijiiijhhtukWkuv.....
    .hhijjiijihsttuuvvv.....
    .hhijiiijihstutuuvvv....
    .hiijiijihhttuuuuuvvv...
    .hhijiijihstuuusstuuvv..
    ..hhijiihhsttuuts.stuvw.
    ..hhijihh.sttsss...stuw.
    ..hhijiih.ssttuu....st..
    ...hhiih..sstuuu........
    ....hhi...sstuuuu.......
    ...........sstuuuuu.....
    ............ssttuuuvv...
    ..............sssttu....`, HP, [8, 18]),
  // the same face cackling: the jaw dropped, one tooth in it, the eye wide
  cackle: mk(CROWN + `
    ..hhiijiiijsttuuv.......
    ..hiijjiiijihskkkkv.....
    .hhiijiiijhhttkWWuv.....
    .hhijjiijihsttuuvvv.....
    .hhijiiijihstutuuvvv....
    .hiijiijihhttuuuuuvvv...
    .hhijiijihstuuusstuuvv..
    ..hhijiihhstukkts.stuvw.
    ..hhijihh.stukJkk..stuw.
    ..hhijiih.stukkkk...st..
    ...hhiih..sstukkk.......
    ....hhi...sstuuuuu......
    ...........sstuuuuu.....
    ............ssttuuuvv...
    ..............sssttu....`, HP, [8, 18]),
};
// ---- her hands: bony, long in the finger; a fist about a shaft, a claw with every finger out
const GP = { k: INK, ...key({ 12345: [SKIN, 0] }) };
const HAND = {
  fist: mk(`
    .3443.
    344344
    344344
    233233
    .1221.`, GP, [2, 2]),
  claw: mk(`
    ....4....
    ....34..4
    .4..34.34
    .34.3434.
    .2333443.
    22333333.
    .22222344
    ..11...34`, GP, [1, 5]),
};
// ---- a thigh bone: q the fist on it, a its way (180 up, 90 forward), n px beyond the fist and h behind it. The far end is
// the knee's, two knobs with a cleft; the near one the hip's, a ball to one side and a spur to the other
export function femur(L, q, a, n = 20, h = 6, M = BONE) {
  const u = dir(a), w = [u[1], -u[0]], F = (s, t) => [q[0] + u[0] * s + w[0] * t, q[1] + u[1] * s + w[1] * t], balls = [[n - 1.6, 2.5, 3], [n - 2.2, -2.4, 2.8], [-h + 0.6, 2, 2.4], [-h + 1.6, -1.8, 1.9]].map(([s, t, r]) => [...F(s, t), r]);
  for (let y = Math.floor(q[1] - n - 6); y < q[1] + n + 6; y++) for (let x = Math.floor(q[0] - n - 6); x < q[0] + n + 6; x++) {
    const e = [x + 0.5 - q[0], y + 0.5 - q[1]], s = e[0] * u[0] + e[1] * u[1], t = e[0] * w[0] + e[1] * w[1]; let v = -9;
    const c = clamp((s + h) / (n + h)), hw = 1.55 + 1.5 * Math.pow(Math.abs(c - 0.46) * 2, 4);
    if (s > -h && s < n - 1 && Math.abs(t) <= hw) { const k = t / hw, l = (w[0] * LIGHT[0] + w[1] * LIGHT[1]) * k; v = l > 0.25 ? 5 : l > -0.35 ? 4 : 3; }
    for (const [bx, by, r] of balls) { const dx = x + 0.5 - bx, dy = y + 0.5 - by, d = Math.hypot(dx, dy); if (d > r) continue; const l = (dx * LIGHT[0] + dy * LIGHT[1]) / r; v = Math.max(l > 0.1 ? 5 : l > -0.5 ? 4 : 3, 0); }
    if (v > 0) { if (s > n - 3.4 && Math.abs(t) < 0.6) v = 2; L.px(x, y, M[v]); }
  }
  return F(n, 0);
}
const POUCH = mk(`
    ..bb..
    .4cc3.
    ..23..
    .4543.
    355432
    345432
    234321
    .2221.`, { ...key({ 12345: [PH.leather, 1] }), b: PH.rope[3], c: PH.rope[4] }, [3, 0]);
const STONE = mk(`
    .3443.
    345543
    234432
    .1221.`, key({ 12345: [BLUE, 1] }), [3, 2]);
const LEG = { cloth: PH.black, ci: 1, thigh: [[0, 3, 3], [1, 2.6, 2.6]], calf: [[0, 2.6, 2.6], [1, 2, 2]], boot: SHOE, bi: 3, top: 0.5, shaft: [[0, 2.4, 2.4], [1, 2.3, 2.3]] };
export const IDLE = { hip: [-1, 26.4], lean: 5, curl: 8, head: 'level', an: [14.4, 30.2], bone: 132, bn: 1, af: [1, 28], fh: 'fist', fn: [4.6, 0, 0], ff: [-3.4, 0, 0], sa: 0, sw: 0, trail: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.4, 11), SF = m(4.6, 11.6), H = hip, sw = Math.tan((clamp(p.sw, -28, 28) * Math.PI) / 180), F = p.hip[1] - 0.6;
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(2.4 + (p.hx || 0), 13.4 + (p.hy || 0) + 1);
  const lN = legOf(P, hip, 0.8, p.fn, B), lF = legOf(P, hip, -0.8, p.ff, B);
  const ft = Math.max(0, Math.max(lN.an[0], lF.an[0]) + 1 - H[0] - 7), kb = Math.max(0, H[0] - Math.min(lN.an[0], lF.an[0]) - 4);
  // the gown's own space: x forward, y down from the belt in 25ths of the way to the floor
  const sk = (x, y) => { const d = clamp(y / 25), X = x + (x > 3 ? ft * d : x < -2 ? -kb * d - p.trail * d * d : 0) + sw * Math.max(0, y); return [H[0] + X, H[1] + (y > 0 ? (y / 25) * F : y)]; };
  return { m, hip, SN, SF, aN, aF, nk, lN, lF, sk };
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], out = p.armOut;
  let tip = [0, 0];
  const cuff = (n) => ({ s, k, n: N, p: q }) => (q > N - 1.4 ? [BLUE, k > 0 ? 3 : 2, 0] : 0);
  const sleeve = (L, a, far, part = 3) => { const M = far ? down(GOWN, 1) : GOWN; if (part & 1) tube(L, a.sh, a.el, [[0, 3.4, 3.2], [1, 2.9, 2.9]], M, 3, { cap0: 2, cap1: 2.4 }); if (part & 2) tube(L, a.el, add(a.el, sub(a.wr, a.el), 0.86), [[0, 2.8, 2.8], [0.5, 3, 2.9], [1, 3.6, 2.6]], M, 3, { cap0: 2.6, cap1: 0, map: ['..-..', '.-...', '.....', '.-...'], mark: cuff() }); };
  const farArm = () => lay(st, (L) => { tube(L, add(aF.el, sub(aF.wr, aF.el), 0.7), aF.wr, [[0, 1.5, 1.4], [1, 1.2, 1.2]], SKIN, 2, {}); sleeve(L, aF, 1); stamp(L, HAND[p.fh], aF.wr); }, { sep: INK });
  farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the gown from the belt to the floor: three great folds and the small ones between, the train lying behind
  lay(st, (L) => shape(L, sk, [[-5.2, -2, 1], [5.6, -2, 1], [7.2, 6], [8.6, 14], [9.6, 22, 1], [6.4, 23.4], [2, 23], [-1.6, 24.8], [-7, 24.4], [-12, 25.4], [-18, 25.6, 1], [-12.6, 21], [-9, 14], [-6.6, 6]], GOWN, 3, {
    planes: [[2, [[-6, -3], [-2.8, -3], [-3.8, 6], [-6.4, 16], [-11, 26], [-22, 27], [-12, 18]]], [1, [[-6, 1], [-5, 1], [-6.4, 9], [-9.4, 18], [-14, 26], [-20, 27], [-12, 20], [-8, 11]]], [4, [[-2, 0], [-1, 0], [-1.6, 9], [-3, 17], [-4.4, 26], [-7.6, 26], [-5, 15], [-3, 7]]], [1, [[-0.2, 3], [0.5, 3], [0.4, 12], [0, 26], [-2.6, 26], [-1.2, 14]]], [2, [[2.6, -1], [3.4, -1], [4, 9], [4.4, 26], [2, 26], [2.6, 12]]], [4, [[4.4, -2], [6.4, -2], [8, 6], [9.4, 14], [10.6, 24], [7.4, 24], [6.4, 13], [5, 5]]], [5, [[7.4, 10], [8.6, 12], [10, 22], [8.8, 22]]]],
    top: 0, front: 0, back: -1, under: -1 }), { sep: INK });
  // the body of the gown
  lay(st, (L) => shape(L, m, [[-5, 12.4], [0, 14], [5.4, 12.6], [7, 8.6], [6.2, 4], [5.6, -3, 1], [-5, -3, 1], [-6, 6]], GOWN, 2, { planes: [[1, [[-8, 14], [-1, 14], [-1, -1], [-8, -1]]], [3, [[4.6, 12], [7.4, 8], [6, -3], [4.4, -3]]]] }), { sep: INK });
  // the belt, its stone, the pouch of knuckle bones at her hip
  lay(st, (L) => { shape(L, m, [[-5.6, 0, 1], [6.2, -0.4, 1], [6.4, -3.4, 1], [-5.6, -3, 1]], BELT, 3, { sharp: 1, top: 1, under: -1 }); }, { sep: INK });
  if (!p.nopouch) lay(st, (L) => stamp(L, POUCH, sk(-4.8, 3)), { sep: INK });
  if (!out) lay(st, (L) => sleeve(L, aN, 0, 1), { sep: INK });
  // the mantle of bones: the spine's knobs down her back, the near ribs bowed from it round to the breastbone with the dark
  // between them, the shoulder blade standing up behind her like a horn, the collar bones about her throat
  const line = (pts) => { const l = pts.map(([x, y]) => m(x, y)), o = []; for (let i = 0; i + 1 < l.length; i++) { const a = l[Math.max(0, i - 1)], b = l[i], c = l[i + 1], d = l[Math.min(l.length - 1, i + 2)]; for (let k = 0; k < 14; k++) { const t = k / 14; o.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t)).map(Math.floor)); } } return o; };
  const rib = (L, pts, hi = 5) => { const l = line(pts); for (const [x, y] of l) L.px(x, y + 1, OLD[3]); l.forEach(([x, y], i) => L.px(x, y, OLD[i < 12 ? 3 : i > l.length * 0.45 ? hi : 4])); };
  lay(st, (L) => shape(L, m, [[-7.4, 13], [-2, 13.4], [5, 12.4], [8.4, 11], [8.8, 6], [7, 1.4], [1, -1.6], [-5, -1.4], [-8.2, 1.6], [-9, 7]], PH.black, 1, { top: 0, back: 0, under: 0 }), { sep: INK });
  lay(st, (L) => { rib(L, [[-8, 3.6], [-5.6, 0.8], [-1.6, -0.4], [2.4, 0.4]], 4); rib(L, [[-8.6, 7.6], [-5.6, 4.6], [-0.6, 3.2], [4, 3.8], [7.4, 5.4]]); rib(L, [[-8.8, 11.8], [-5.6, 8.8], [-0.6, 7.4], [4, 8], [7.8, 9.8]]); });
  lay(st, (L) => { for (const [x, y, n] of [[7.4, 11.6, 3], [7.9, 8.8, 3], [7.4, 5.8, 3]]) { const q = m(x, y).map(R); L.rect(q[0], q[1] - 1, 2, n, OLD[5]); L.rect(q[0], q[1] + n - 2, 2, 1, OLD[3]); } });
  lay(st, (L) => { for (const [x, y] of [[-8.8, 10.4], [-8.9, 6.6], [-8.2, 2.8]]) { const q = m(x, y).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, OLD[4]); L.rect(q[0] - 1, q[1] + 1, 3, 1, OLD[2]); L.px(q[0] - 1, q[1], OLD[3]); } }, { sep: INK });
  lay(st, (L) => rag(L, [[-6, 11.6], [-8.8, 14.4], [-10.6, 18], [-10.2, 22.2]].map(([x, y]) => m(x, y)), [2, 1.9, 1.4, 0.4], OLD, [3, 4, 5], [1]), { sep: INK });
  lay(st, (L) => { rag(L, [[-7, 12.4], [-2, 12.2], [3.4, 10.8], [7.6, 12]].map(([x, y]) => m(x, y)), [1.2, 1.4, 1.2, 1.3], OLD, [3, 4, 5], [1]); const q = m(8, 12.2).map(R); L.rect(q[0] - 1, q[1] - 2, 3, 4, OLD[4]); L.rect(q[0] - 1, q[1] - 2, 3, 2, OLD[5]); }, { sep: INK });
  lay(st, (L) => stamp(L, STONE, m(1.2, -1.8)), { sep: INK });
  face(st, HEAD[p.head], g.nk, { sep: INK });
  if (out) lay(st, (L) => sleeve(L, aN, 0, 1), { sep: INK });
  // the near forearm, the thigh bone, the fist about it
  lay(st, (L) => { tube(L, add(aN.el, sub(aN.wr, aN.el), 0.7), aN.wr, [[0, 1.6, 1.5], [1, 1.3, 1.3]], SKIN, 2, {}); sleeve(L, aN, 0, 2); }, { sep: INK });
  lay(st, (L) => { tip = femur(L, aN.wr, p.bone, p.bl ?? 20, 6.6); }, { sep: INK });
  lay(st, (L) => stamp(L, HAND.fist, aN.wr), { sep: INK });
  return { ...finish(st, { foot: 60, hold: (c) => c === BONE[3] || c === BONE[4] || c === BONE[5], body: p.box || [-K.w, -K.h, 2 * K.w, K.h], tip: W(tip), anch: { tailN: W(sk(-13, 23)), tailF: W(sk(-9, 23)), boneA: W(m(-6, 0)), boneB: W(m(-5, 0)) } }) };
}
export const POSES = {
  IDLE,
  // the great bone heaved up and back over her head in one fist, the other hand flung out at him with every finger crooked
  TELL: { hip: [-3, 26], lean: -7, curl: 5, head: 'cackle', hx: 1.4, an: [-13.4, 52.6], bn: -1, armOut: 1, bone: 218, af: [18.6, 29.6], fh: 'claw', fn: [7, 0.6, -9], ff: [-7, 0, 0], sw: 2, trail: 2 },
};

// The Bone-witch's figure: the old hedge-witch, drawn again. A great hooked nose and a long chin, grey hair under a dark
// circlet with two slim blue horns; a dead giant's ribs and collar bones worn over the shoulders for a mantle; a charcoal gown
// in long folds that trails on the floor behind her, blue at the cuffs; a belt with a blue stone and a pouch of knuckle bones;
// and one great pale thigh bone, knobbed at both ends, held low on the shaft. Her curse is green, at the bone's far end.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key; clips: every key of every clip
// Built on the robbers' body (../rogues/_men.mjs). The light is upper front.
import { lay, face, bodyOf, shape, tube, rag, leg, legOf, armTo, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, LIGHT, quarter, walkKey, puff } from '../rogues/_men.mjs';
import { whip } from '../servants/_springs.mjs';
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
  // bent down over her bone: the crown tipped forward, the hair falling off the nape, the nose at her chest
  down: mk(`
    ....D...................
    ....E...............D...
    ....DD..............E...
    ....CD.............DD...
    ....CDD...jjj......CD...
    .....CDjjjJJJjj...CDD...
    .....BCjJJJJJjjj.BCD....
    ....iByyCJJJCCCDDCC.....
    ...hiijyxxBCCCCCBB......
    ..hhiijjiiyyBBBBuv......
    ..hiijjijiihsskkkkv.....
    .hhiijjiijihsttkkWkv....
    .hhijjiijihhstuuuvvvv...
    .hiijiijiihsttuuuuvvvv..
    .hhijiijihhsttuuuuuvvvv.
    .hhijjiijihsttuus.stuuvv
    ..hhijiijihssttk...ssuuv
    ..hhhijiihhsttk......stw
    ...hhhiiihhsskk.......s.
    .....hhhi..ssttk........
    ...........sssttuu......
    ............ssttuuv.....
    .............ssttu......`, HP, [8, 17]),
  // dead: the lids shut in one line, the mouth fallen to, the chin on her breast
  dead: mk(CROWN + `
    ..hhiijiiijisttuv.......
    ..hiijjiijihsttuuv......
    .hhiijiiijhhtuuuuv......
    .hhijjiijihstkkkuuv.....
    .hhijiiijihsttuuuvvv....
    .hiijiijihhttuuuuuvv....
    .hhijiijihstuuuustuvv...
    ..hhijiihhsttuuusstuw...
    ..hhijihh.sttuuuksst....
    ..hhijiih.sstttkku......
    ...hhiih..ssttuuuu......
    ....hhi....ssttuuv......
    ............sstt........`, HP, [8, 18]),
};
// the same, muttering (her lips parted), and with the eye shut
const edit = (h, fn) => { const img = Img.from(h.img); fn(img); return { img, piv: h.piv }; };
const shut = (h) => edit(h, (g) => { for (let y = 8; y < 14; y++) for (let x = 12; x < g.w; x++) { if (g.get(x, y) === HERO.shirt[3]) g.px(x, y, SKIN[1]); } for (let y = 8; y < 14; y++) for (let x = 13; x < g.w; x++) if (g.get(x, y) === INK && g.get(x, y - 1) === INK) g.px(x, y, SKIN[1]); });
HEAD.mutter = edit(HEAD.level, (g) => { for (const x of [13, 14, 15]) g.px(x, 17, INK); g.px(12, 18, SKIN[1]); });
HEAD.wince = shut(HEAD.cackle); HEAD.spent = shut(HEAD.down); HEAD.out = shut(HEAD.level);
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
  limp: mk(`
    .3444.
    345433
    234.43
    .23..4
    ..3...`, GP, [1, 1]),
};
// a knuckle bone, lying (0), standing (1) or falling (2); and the green light at the bone's end, a small skull coming in it
const KN = [mk(`
    55..55
    .5444.
    44..33`, key({ 12345: [BONE, 1] }), [2, 1]), mk(`
    .55...
    455...
    ..44..
    ...433
    ...33.`, key({ 12345: [BONE, 1] }), [2, 2]), mk(`
    ...55.
    ...554
    ..44..
    343...
    .33...`, key({ 12345: [BONE, 1] }), [2, 2])];
export const NECRO = PH.necro;
const FACE = mk(`
    .3443.
    344554
    3k4kk4
    3k4kk4
    .34k4.
    .3k43.`, { k: NECRO[1], 3: NECRO[4], 4: NECRO[5], 5: BONE[5] }, [3, 3]);
export function light(L, q, r, skull) {
  for (let y = Math.floor(q[1] - r - 4); y <= q[1] + r + 1; y++) for (let x = Math.floor(q[0] - r - 2); x <= q[0] + r + 1; x++) {
    const dx = x + 0.5 - q[0], dy = y + 0.5 - q[1], up = dy < 0 ? dy * (dx < 0 ? 0.74 : 0.86) : dy, d = Math.hypot(dx, up); if (d > r) continue; const l = (dx * LIGHT[0] + dy * LIGHT[1]) / r;
    L.px(x, y, d > r - 1.1 ? NECRO[2] : d > r * 0.62 ? NECRO[3] : l > -0.2 ? NECRO[5] : NECRO[4]);
  }
  if (skull) stamp(L, FACE, q);
}
// ---- a thigh bone: q the fist on it, a its way (180 up, 90 forward), n px beyond the fist and h behind it. The far end is
// the knee's, two knobs with a cleft; the near one the hip's, a ball to one side and a spur to the other
export function femur(L, q, a, n = 20, h = 6, M = BONE) {
  const u = dir(a), w = [u[1], -u[0]], F = (s, t) => [q[0] + u[0] * s + w[0] * t, q[1] + u[1] * s + w[1] * t], balls = [[n - 1.6, 2.5, 3], [n - 2.2, -2.4, 2.8], [-h + 0.6, 2, 2.4], [-h + 1.6, -1.8, 1.9]].map(([s, t, r]) => [...F(s, t), r]);
  for (let y = Math.floor(q[1] - n - 6); y < q[1] + n + 6; y++) for (let x = Math.floor(q[0] - n - 6); x < q[0] + n + 6; x++) {
    const e = [x + 0.5 - q[0], y + 0.5 - q[1]], s = e[0] * u[0] + e[1] * u[1], t = e[0] * w[0] + e[1] * w[1]; let v = -9;
    const c = clamp((s + h) / (n + h)), hw = 1.55 + 1.5 * Math.pow(Math.abs(c - 0.46) * 2, 4);
    if (s > -h && s < n - 1 && Math.abs(t) <= hw) { const k = t / hw, l = (w[0] * LIGHT[0] + w[1] * LIGHT[1]) * k; v = l > 0.25 ? 5 : l > -0.35 ? 4 : 3; }
    for (const [bx, by, r] of balls) { const dx = x + 0.5 - bx, dy = y + 0.5 - by, d = Math.hypot(dx, dy); if (d > r) continue; const l = (dx * LIGHT[0] + dy * LIGHT[1]) / r; v = Math.max(l > 0.1 ? 5 : l > -0.5 ? 4 : 3, 0) - (s < 0 ? 1 : 0); }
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
const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]];
export const IDLE = { hip: [-1, 26.4], lean: 5, curl: 8, head: 'level', an: [14.4, 30.2], nh: 'fist', bone: 132, bn: 1, af: [1, 28], fh: 'fist', fn: [4.6, 0, 0], ff: [-3.4, 0, 0], sa: 0, sw: 0, trail: 0, tw: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.4 + p.tw, 11), SF = m(4.6 - p.tw * 0.8, 11.6), H = hip, sw = Math.tan((clamp(p.sw, -28, 28) * Math.PI) / 180), F = p.sa ? 24 : p.hip[1] - 0.6 - (p.hem || 0), fy = H[1] + p.hip[1], r = (p.sa * Math.PI) / 180, ca = Math.cos(r), sa = Math.sin(r);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), p.reach ? { UA: B.UA * p.reach, FA: B.FA * p.reach } : B, p.bf ?? 1), nk = m(2.4 + (p.hx || 0), 13.4 + (p.hy || 0) + 1);
  const lN = legOf(P, hip, 0.8, p.fn, B), lF = legOf(P, hip, -0.8, p.ff, B);
  const ft = p.sa ? 0 : Math.max(0, Math.max(lN.an[0], lF.an[0]) + 1 - H[0] - 7), kf = p.sa ? 0 : Math.max(0, Math.max(lN.kn[0], lF.kn[0]) + 3 - H[0] - 8), kb = p.sa ? 0 : Math.max(0, H[0] - Math.min(lN.an[0], lF.an[0]) - 4), up = p.sa ? Math.max(0, H[1] - Math.min(lN.kn[1], lF.kn[1]) - 3) : 0;
  // the gown's own space: x forward, y down from the belt in 25ths of the way to the floor (laid along the floor when she is)
  const sk = (x, y) => { const d = clamp(y / 25); let X = x + (x > 3 ? Math.max(ft * d, (kf + (p.kp || 0)) * Math.sin(Math.PI * Math.min(1, d * 1.1))) : x < -2 ? -kb * d - p.trail * d * d : 0) + sw * Math.max(0, y); const Y = y > 0 ? (y / 25) * F : y; if (!p.sa) return [H[0] + X, Math.min(H[1] + Y, fy + 1)];
    X *= X > 0 ? 1 - 0.35 * d : 0.8; if (x > 0) X += up * Math.min(1, x / 6) * (d < 0.5 ? d / 0.5 : Math.max(0, 1 - (d - 0.5) / 0.5)); return [H[0] + X * ca - Y * sa, Math.min(H[1] + X * sa + Y * ca, fy - 1)]; };
  return { m, hip, SN, SF, aN, aF, nk, lN, lF, sk };
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], out = p.armOut, flat = p.sa < -40;
  let tip = [0, 0];
  const cuff = () => ({ k, n: N, p: q }) => (q > N - 1.4 ? [BLUE, k > 0 ? 3 : 2, 0] : 0);
  const sleeve = (L, a, far, part = 3) => { const M = far && !p.lift ? down(GOWN, 1) : GOWN; if (part & 1) tube(L, a.sh, a.el, [[0, 3.4, 3.2], [1, 2.9, 2.9]], M, 3, { cap0: 2, cap1: 2.4 }); if (part & 2) tube(L, a.el, add(a.el, sub(a.wr, a.el), 0.86), [[0, 2.8, 2.8], [0.5, 3, 2.9], [1, 3.6, 2.6]], M, 3, { cap0: 2.6, cap1: 0, map: ['..-..', '.-...', '.....', '.-...'], mark: cuff() }); };
  const farArm = () => { lay(st, (L) => { tube(L, add(aF.el, sub(aF.wr, aF.el), 0.7), aF.wr, [[0, 1.5, 1.4], [1, 1.2, 1.2]], SKIN, 2, {}); sleeve(L, aF, 1); if (p.knucks) for (const [x, y, v] of p.knucks) stamp(L, KN[v], add(aF.wr, [x, y])); stamp(L, HAND[p.fh], aF.wr); }, { sep: INK }); };
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  const dead = flat && p.lie, F0 = (a, b) => [ox + a, oy - b], hx0 = p.hip[0], hy0 = p.hip[1], KP = [g.lN.kn[0] - ox, oy - g.lN.kn[1]];
  if (p.left) lay(st, (L) => shape(L, F0, [[hx0 - p.left, 0, 1], [hx0 - p.left + 5, 2.6], [hx0 - 4, 5], [hx0 + 6, 3], [hx0 + 6, 0, 1]], GOWN, 2, { planes: [[3, [[hx0 - p.left + 4, 2.4], [hx0 - 5, 4.6], [hx0 - 3, 3.2], [hx0 - p.left + 6, 1.4]]]], top: 1, under: 0 }), { sep: INK });
  // on her back, a knee up: the gown goes up the thigh and over the knee in one hard lit fold, falls from it to the floor and lies spread there
  if (dead) lay(st, (L) => { const [kx, ky] = KP, fx = p.fn[0]; shape(L, F0, [[hx0 - 2, 1, 1], [hx0 - 2, hy0 + 5.4, 1], [hx0 + 4, hy0 + 4.6], [kx - 3.4, ky + 1.4], [kx - 0.4, ky + 3], [kx + 3.6, ky + 1, 1], [kx + 7, ky - 5], [fx + 3.6, 4], [fx + 6, 2], [fx + 9, 1.2, 1], [fx + 8.6, 0, 1], [kx, 0, 1]], GOWN, 2, {
    planes: [[3, [[hx0 - 3, hy0 + 6], [hx0 + 4, hy0 + 5], [kx, ky + 3.6], [kx + 1, ky - 0.6], [hx0 + 4, hy0 + 1], [hx0 - 3, hy0 + 2]]], [5, [[hx0 + 3, hy0 + 5], [kx - 2.4, ky + 2.4], [kx + 2.6, ky + 1.8], [kx + 1, ky + 0.6], [kx - 2.6, ky + 0.2], [hx0 + 4, hy0 + 3]]], [3, [[kx + 1.4, ky], [kx + 3.8, ky + 0.6], [kx + 7.4, ky - 5], [fx + 3.6, 4.2], [fx + 9, 1.6], [fx + 5, 1], [fx + 2, 2.4], [kx + 5, ky - 6]]], [1, [[hx0 + 3, hy0 - 3], [kx - 2.6, ky - 5.6], [kx - 0.4, 0], [hx0 + 1, 0]]]], lines: [[1, [[kx - 1.4, ky - 1.6], [kx + 0.6, ky - 7], [kx + 1.2, 0]]], [1, [[hx0 + 2, hy0 + 0.6], [kx - 5, ky - 4.4]]]], top: 1, front: 0, back: 0, under: 0 }); }, { sep: INK });
  // the gown from the belt to the floor: three great folds and the small ones between, the train lying behind
  if (!dead) lay(st, (L) => shape(L, sk, [[-5.2, -2, 1], [5.6, -2, 1], [7.2, 6], [8.6, 14], [9.6, 22, 1], [6.4, 23.4], [2, 23], [-1.6, 24.8], [-7, 24.4], [-12, 25.4], [-18, 25.6, 1], [-12.6, 21], [-9, 14], [-6.6, 6]], GOWN, 3, {
    planes: [[2, [[-6, -3], [-2.8, -3], [-3.8, 6], [-6.4, 16], [-11, 26], [-22, 27], [-12, 18]]], [1, [[-6, 1], [-5, 1], [-6.4, 9], [-9.4, 18], [-14, 26], [-20, 27], [-12, 20], [-8, 11]]], [4, [[-2, 0], [-1, 0], [-1.6, 9], [-3, 17], [-4.4, 26], [-7.6, 26], [-5, 15], [-3, 7]]], [1, [[-0.2, 3], [0.5, 3], [0.4, 12], [0, 26], [-2.6, 26], [-1.2, 14]]], [2, [[2.6, -1], [3.4, -1], [4, 9], [4.4, 26], [2, 26], [2.6, 12]]], [4, [[4.4, -2], [6.4, -2], [8, 6], [9.4, 14], [10.6, 24], [7.4, 24], [6.4, 13], [5, 5]]], [5, [[7.4, 10], [8.6, 12], [10, 22], [8.8, 22]]]],
    top: 0, front: 0, back: -1, under: -1 }), { sep: INK });
  // the body of the gown
  lay(st, (L) => shape(L, m, [[-5, 12.4], [0, 14], [5.4, 12.6], [7, 8.6], [6.2, 4], [5.6, -3, 1], [-5, -3, 1], [-6, 6]], GOWN, 2, { planes: [[1, [[-8, 14], [-1, 14], [-1, -1], [-8, -1]]], [3, [[4.6, 12], [7.4, 8], [6, -3], [4.4, -3]]]] }), { sep: INK });
  // the belt, its stone, the pouch of knuckle bones at her hip
  lay(st, (L) => { shape(L, m, [[-5.6, 0, 1], [6.2, -0.4, 1], [6.4, -3.4, 1], [-5.6, -3, 1]], BELT, 3, { sharp: 1, top: 1, under: -1 }); }, { sep: INK });
  lay(st, (L) => stamp(L, flat ? quarter(POUCH, 3) : POUCH, sk(flat ? -1 : -4.8 + (p.pz || 0), 3)), { sep: INK });
  if (!out) lay(st, (L) => sleeve(L, aN, 0, 1), { sep: INK });
  // the mantle of bones: the spine's knobs down her back, the near ribs bowed from it round to the breastbone with the dark
  // between them, the shoulder blade lying on her back, the collar bones about her throat
  const line = (pts) => { const l = pts.map(([x, y]) => m(x, y)), o = []; for (let i = 0; i + 1 < l.length; i++) { const a = l[Math.max(0, i - 1)], b = l[i], c = l[i + 1], d = l[Math.min(l.length - 1, i + 2)]; for (let k = 0; k < 14; k++) { const t = k / 14; o.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t)).map(Math.floor)); } } return o; };
  const rib = (L, pts, lo, mid, hi) => { const l = line(pts); for (const [x, y] of l) L.px(x, y + 1, OLD[Math.max(1, lo - 1)]); l.forEach(([x, y], i) => L.px(x, y, OLD[i < l.length * 0.24 ? lo : i > l.length * 0.52 && i < l.length * 0.86 ? hi : mid])); };
  if (!p.bare) {
    lay(st, (L) => rag(L, [[-6.4, 10], [-9, 12.6], [-10, 15.4], [-9.2, 17.6]].map(([x, y]) => m(x, y)), [2.4, 2.2, 1.5, 0.6], OLD, [2, 3, 3], [1]), { sep: INK });
    lay(st, (L) => shape(L, m, [[-7.4, 13], [-2, 13.4], [5, 12.4], [8.4, 11], [8.8, 6], [7, 1.4], [1, -1.6], [-5, -1.4], [-8.2, 1.6], [-9, 7]], PH.black, 1, { top: 0, back: 0, under: 0 }), { sep: INK });
    lay(st, (L) => { rib(L, [[-7.8, 2.2], [-5.4, -0.2], [-1.8, -0.8], [1.6, -0.2]], 2, 2, 3); rib(L, [[-8.6, 6.4], [-5.6, 3.2], [-0.6, 2], [3.6, 2.8], [6.4, 3.6], [7.2, 1.8]], 2, 3, 3); rib(L, [[-8.8, 11.8], [-5.6, 8.6], [-0.6, 7], [4, 7.8], [7.2, 9], [8.2, 6.6]], 3, 3, 5); });
    lay(st, (L) => { const a = m(8, 11.4).map(R), b = m(7.4, 5).map(R); L.line(a[0], a[1], b[0], b[1], OLD[3]); L.line(a[0] + 1, a[1], b[0] + 1, b[1], OLD[4]); });
    lay(st, (L) => { for (const [x, y] of [[-8.8, 10.4], [-8.9, 6.6], [-8.2, 2.8]]) { const q = m(x, y).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, OLD[3]); L.rect(q[0] - 1, q[1] + 1, 3, 1, OLD[1]); L.px(q[0] - 1, q[1], OLD[2]); } }, { sep: INK });
    lay(st, (L) => { rag(L, [[-7, 12.4], [-2, 12.2], [3.4, 10.8], [7.6, 12]].map(([x, y]) => m(x, y)), [1.2, 1.4, 1.2, 1.3], OLD, [2, 3, 4], [1]); const q = m(8, 12.2).map(R); L.rect(q[0] - 1, q[1] - 2, 3, 4, OLD[3]); L.rect(q[0] - 1, q[1] - 2, 3, 2, OLD[4]); }, { sep: INK });
  }
  lay(st, (L) => stamp(L, STONE, m(1.2, -1.8)), { sep: INK });
  if (p.farOver) farArm();
  if (p.fhOver) lay(st, (L) => stamp(L, HAND[p.fh], aF.wr), { sep: INK });
  if (p.hq) lay(st, (L) => stamp(L, quarter(HEAD[p.head], p.hq), g.nk), { sep: INK }); else face(st, HEAD[p.head], g.nk, { sep: INK });
  if (out) lay(st, (L) => sleeve(L, aN, 0, 1), { sep: INK });
  // the near forearm, the thigh bone, the fist about it (or where it has fallen)
  const thigh = () => lay(st, (L) => { const q = p.lost ? P([p.lost[0], -p.lost[1]]) : aN.wr; tip = femur(L, q, p.lost ? p.lost[2] : p.bone, 20, 6.6); }, { sep: INK });
  if (p.lost) thigh();
  lay(st, (L) => { tube(L, add(aN.el, sub(aN.wr, aN.el), 0.7), aN.wr, [[0, 1.6, 1.5], [1, 1.3, 1.3]], SKIN, 2, {}); sleeve(L, aN, 0, 2); }, { sep: INK });
  if (!p.lost) thigh();
  lay(st, (L) => stamp(L, HAND[p.lost && p.nh === 'fist' ? 'limp' : p.nh], aN.wr), { sep: INK });
  if (p.bits) lay(st, (L) => { for (const [x, y, v] of p.bits) stamp(L, KN[v], P([x, -y])); }, { sep: INK });
  const knob = add(aN.wr, dir(p.bone), 18.6), lq = add(aN.wr, dir(p.bone), 21.6 + (p.lit || 0) * 0.45); if (p.lit) lay(st, (L) => light(L, lq, p.lit, p.lit > 4.4));
  // the air behind the bone: one hard arc, p.arc: [cx, cy, radius and angle at the bone, radius and angle where it ends]; two px, then one
  const arc = p.arc && ((I) => { const [cx, cy, r0, a0, r1, a1] = p.arc, c = P([cx, -cy]), N = 300, seen = new Set(); let last = null; for (let i = 0; i <= N; i++) { const t = i / N, u = dir(lerp(a0, a1, t)), r = lerp(r0, r1, t), x = R(c[0] + u[0] * r), y = R(c[1] + u[1] * r); if (last && last[0] === x && last[1] === y) continue; const col = OLD[t < 0.5 ? 5 : t < 0.8 ? 4 : 3]; I.px(x, y, col); if (last && last[0] !== x && last[1] !== y) I.px(last[0], y, col); if (t < 0.58) { const e = add(c, u, r - 1); I.px(R(e[0]), R(e[1]), OLD[t < 0.3 ? 5 : 4]); } last = [x, y]; } });
  const glow = new Set([NECRO[2], NECRO[3], NECRO[4], NECRO[5]]);
  return { ...finish(st, { foot: 60, keep: (c) => glow.has(c), hold: (c) => c === BONE[3] || c === BONE[4] || c === BONE[5], body: [-K.w, -K.h, 2 * K.w, K.h], tip: W(p.lit ? lq : tip), after: arc || 0, anch: { tailN: W(add(g.nk, flat ? [-2, 6] : [-6, 2])), tailF: W(add(g.nk, flat ? [-4, 5] : [-4, 3])), boneA: W(m(2.6, -2.6)), boneB: W(m(3.8, -2.6)) }, air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 }), knob: W(knob), fist: W(aN.wr), claw: W(aF.wr) };
}

// ---------------------------------------------------------------- the springs, and every clip key by key
const spring = (cl, loop, o = {}) => {
  const gs = cl.map(({ p }) => rig({ ...IDLE, ...p })), dur = cl.map((c) => c.dur), b = whip(gs.map((g, j) => ({ p: g.hip, a: cl[j].p.sx || 0 })), dur, { rest: [o.ca || 0, o.ca || 0], k: 0.15, g: 0.2, c: 0.23, l: 10, loop });
  return cl.map((k, j) => ({ ...k, p: { sw: clamp(b[j][1] * 0.5, -14, 14), ...k.p } }));
};
const k = (dur, p) => ({ dur, p }), WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6], EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
// she hobbles: down on each foot as it takes her, up as she hauls over it, the head and the bone's end a key behind, the knee in the gown, the train bunched and then dragged
const step = (j, x) => { const c = WK[j] / 2; return { ...walkKey(j, 2.5, 0.6, -0.4, 0.8), tw: -c, hip: [-1, 25.4 + [-1.8, -0.8, 1, 0.4, -1.6, -0.6, 1.2, 0.5][j]], hx: [0.2, 2, 1.2, 0, 0.2, 2, 1.2, 0][j], hy: [0.6, -1.2, -1.2, 0, 0.6, -1.2, -1.2, 0][j], kp: [0.6, 0, 1.6, 3.6, 0.6, 0, 1.6, 3.6][j], pz: [1, 1.2, 0, -1, -1, -1.2, 0, 1][j], trail: [-1.6, -2.6, 1.4, 4.4, -1.6, -2.6, 1.4, 4.4][j], ...x(c, j) }; }, DIP = [0.4, 1, 0.5, 0, 0.4, 1, 0.5, 0], TILT = [1.6, 3, 0, -1.6, 1.6, 3, 0, -1.6];
// the great bone heaved up and back over her head in one fist, the other hand flung out at him with every finger crooked
const HEAVE = { hip: [-3, 26], lean: -7, curl: 5, head: 'cackle', hx: 1.8, an: [-15.8, 54.6], bn: -1, armOut: 1, bone: 220, af: [18.6, 29.6], fh: 'claw', fn: [7, 0.6, -9], ff: [-7, 0, 0], trail: 2 };
const CONJURE = { hip: [-2.6, 25], lean: 7, curl: 10, tw: -2, head: 'mutter', hx: -0.4, hy: -3.4, an: [18.4, 23.4], bone: 150, af: [30.4, 57], reach: 1.42, lift: 1, bf: -1, fh: 'claw', fn: [5.6, 0, 0], ff: [-4.6, 0, 0], trail: 1 };
const RATTLE = { hip: [-2.4, 26], lean: -6, curl: 5, head: 'cackle', hx: 1, an: [-9, 24], bn: -1, armOut: 1, bone: 200, af: [18.4, 40], fh: 'claw', fn: [6, 0, 0], ff: [-5.6, 0, 0], trail: 2 };
const DEAD = { lean: -88, curl: 0, head: 'dead', hq: 3, sa: -86, lost: [35, 3.4, 91], nh: 'limp', bn: 1, bf: 1, trail: 0, hx: 0.6, lie: 1 };
export const clips = {
  // she stands bowed over her bone and mutters at it; the jaw goes, the head bobs, the claw at her belt picks at nothing
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.4, 0.8, 1, 0.9, 0.6, 0.2, 0][j]; return k(7, { hip: [-1, 26.4 - b * 0.7], curl: 8 + b * 2, pz: [0, 0, 0.6, 1, 0.6, 0, -0.6, 0][j], head: [0, 0, 0, 1, 1, 0, 0, 0][j] ? 'mutter' : 'level', hy: [0, -0.2, -0.4, -0.8, -0.6, -0.4, 0, 0][j], hx: b * 0.2, an: [14.6 + b * 0.8, 29.8 - b * 1.7], bone: 131 + [0, -1, -2, -4, -5, -3, -1, 0][j], af: [1 + b * 0.6, 28 - b * 0.6] }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => k(5, step(j, (c) => ({ lean: 8 + TILT[j], curl: 9, an: [15 - c * 1.2, 28.6 + [-1.2, -1.6, 0.6, 0.6, -1.2, -1.6, 0.8, 0.6][j]], bone: 130 - DIP[j] * 9, af: [2 + c * 2.6, 27] })))), true, { ca: -4 }) },
  back: { loop: 1, keys: spring([0, 7, 6, 5, 4, 3, 2, 1].map((j) => k(5, step(j, (c) => ({ lean: -3 + TILT[j], curl: 9, an: [13 - c, 29.4 + [-1.2, -1.6, 0.6, 0.6, -1.2, -1.6, 0.8, 0.6][j]], bone: 128 - DIP[j] * 9, af: [17 + c, 22 - DIP[j] * 1.6], fh: 'claw', trail: [-3, -4, -2, 0, -3, -4, -2, 0][j] })))), true, { ca: 3 }) },
  jump: { keys: spring([
    k(4, { hip: [-1, 20.6], lean: 18, curl: 13, head: 'down', an: [13.6, 21], bone: 112, af: [12, 16], fh: 'claw', fn: [5.4, 0, 0], ff: [-6, 0, 10] }), k(4, { hip: [-1, 28], lean: 3, curl: 5, an: [16.4, 31], bone: 124, af: [-8, 26], bf: -1, fh: 'claw', fn: [4, 5, 14], ff: [-5, 2, 38], sw: -7, trail: -3, hem: 3 }),
    k(4, { hip: [-1, 27.4], lean: 4, curl: 8, head: 'cackle', an: [16, 27], bone: 106, af: [-10, 31], bf: -1, fh: 'claw', fn: [6, 4, -10], ff: [-4, 7, 18], sw: -11, trail: 2, hem: 4 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 18.8], lean: 22, curl: 14, head: 'down', an: [15, 15.6], bone: 104, af: [18, 7.6], fh: 'claw', fn: [7.4, 0, 0], ff: [-7.6, 0, 10], sw: 0, trail: 4, dust: [[-15, 3], [16, 3]] }), k(5, { hip: [-1, 23.8], lean: 11, curl: 11, an: [14.6, 25.4], bone: 122, af: [6, 23], fn: [6, 0, 0], ff: [-5, 0, 0], trail: 2 }),
  ]) },
  // both feet set, up goes the bone behind her head (held); round and over it comes, level at his face and on down to the
  // stones; and she hangs over it there, bent double
  attack: { hit: { 4: [13, -57, 27, 25], 5: [15, -22, 25, 22] }, pt: { 4: [33, -50], 5: [33, -2] }, keys: spring([
    k(3, { hip: [-1.6, 25.4], lean: 5, curl: 10, an: [8.6, 26], bone: 116, af: [8, 25] }), k(4, { hip: [-2.4, 26.2], lean: -1, curl: 7, an: [-14, 40], bn: -1, armOut: 1, bone: 176, af: [14, 28], fh: 'claw', fn: [5.8, 0, 0], ff: [-5, 0, 0], trail: 1 }),
    k(8, HEAVE), k(13, { ...HEAVE, hip: [-3.8, 25.4], lean: -9, an: [-17.4, 53.2], bone: 226, af: [18, 31], fn: [7, 2, -14] }),
    k(3, { hip: [3.4, 25.8], lean: 9, curl: 7, tw: 3, head: 'cackle', an: [18, 32.6], bone: 98, armOut: 1, af: [3, 25], fh: 'fist', fn: [10.6, 0, 0], ff: [-8, 0, 24], trail: 4, arc: [6, 38, 32.6, 99, 38.4, 201] }),
    k(4, { hip: [6, 20.4], lean: 33, curl: 14, tw: 2, head: 'down', an: [21, 16.6], bone: 52, armOut: 1, af: [5, 15], fh: 'fist', fn: [12, 0, 0], ff: [-8, 0, 32], trail: 5, dust: [[34, 3.4], [41, 2.4]] }),
    k(6, { hip: [4, 22.4], lean: 27, curl: 15, tw: 1, head: 'down', an: [19.4, 21], bone: 70, armOut: 1, af: [5, 17], fh: 'fist', fn: [12, 0, 0], ff: [-8, 0, 30], trail: 4 }),
    k(5, { hip: [0.6, 25.4], lean: 9, curl: 10, head: 'level', an: [15, 27.6], bone: 116, af: [3, 25], fn: [6.8, 0, 0], ff: [-4.6, 0, 4], trail: 1.6 }),
  ]) },
  // she holds the bone up to her lips and mutters a light into its end; a skull comes in the light (held); she draws it to
  // her, throws it off the bone, and sags on the bone as on a crutch with the light gone out of it
  curse: { ev: { 6: 'skull' }, pt: { 6: [19, -44] }, keys: spring([
    k(3, { hip: [-1.2, 26], lean: 4, curl: 11, an: [14.4, 28.4], bone: 138, af: [7, 28] }), k(3, { ...CONJURE, hy: -1.6, reach: 1.1, an: [16.6, 26], af: [24, 45], bone: 142, lit: 1.8 }), k(4, { ...CONJURE, hy: -3, af: [27.6, 53], lit: 3.6 }), k(9, { ...CONJURE, lit: 5 }), k(9, { ...CONJURE, hip: [-2.6, 24.7], head: 'cackle', af: [31.4, 58], lit: 6 }),
    k(3, { ...CONJURE, hip: [-3.6, 25.8], lean: -9, curl: 4, head: 'cackle', an: [14.6, 31.6], bone: 160, af: [23.6, 38.6], bf: 1, lit: 5 }), k(4, { hip: [-1, 25], lean: -9, curl: 4, tw: 2, head: 'cackle', hx: -1, an: [15.4, 28], bone: 157, af: [1, 25], fh: 'fist', fn: [8.4, 0, 0], ff: [-6.6, 0, 8], trail: 3, dust: [[-15, 2.6]] }),
    k(4, { hip: [0.4, 24.4], lean: 4, curl: 8, tw: 2, head: 'cackle', an: [20, 22], bone: 116, af: [2, 24], fh: 'fist', fn: [8.4, 0, 0], ff: [-6.6, 0, 12], trail: 3 }),
    k(4, { hip: [0, 21.8], lean: 24, curl: 16, head: 'spent', an: [19, 17.2], bone: 34, af: [4, 17], fh: 'fist', fn: [7.4, 0, 0], ff: [-6, 0, 8], trail: 2 }), k(4, { hip: [-0.4, 21.6], lean: 25, curl: 17, head: 'spent', hy: 0.7, an: [19, 17], bone: 34, af: [4, 16], fh: 'fist', fn: [6.6, 0, 0], ff: [-5.4, 0, 4], trail: 2 }),
    k(4, { hip: [-0.8, 24], lean: 13, curl: 12, head: 'down', an: [16.6, 23], bone: 74, af: [3, 23], fn: [5.6, 0, 0], ff: [-4.4, 0, 0], trail: 1 }), k(4, { hip: [-1, 26], lean: 7, curl: 9, an: [15, 29], bone: 116, af: [2, 27], fn: [5, 0, 0], ff: [-3.8, 0, 0] }),
  ]) },
  // the far claw goes down into the pouch, comes up full of knuckle bones and rattles them at him (held); they go down at his
  // feet, and she stays bent over the throw with an empty hand
  jaw: { ev: { 6: 'bones' }, pt: { 6: [28, -24] }, keys: spring([
    k(3, { hip: [-1.4, 25.4], lean: 8, curl: 12, head: 'down', an: [-5, 27], bn: -1, armOut: 1, bone: 188, af: [0, 24], farOver: 1, fh: 'fist' }), k(3, { hip: [-1.4, 25], lean: 10, curl: 13, head: 'down', an: [-6, 25], bn: -1, armOut: 1, bone: 190, af: [-2.4, 21.6], farOver: 1, fh: 'fist' }),
    k(4, { ...RATTLE, hip: [-2, 25.6], lean: 0, head: 'mutter', af: [16.6, 32], knucks: [[2, -4, 1], [5, -3, 0]] }), k(9, { ...RATTLE, knucks: [[1, -6, 1], [5, -5, 2], [8, -2, 0]] }), k(9, { ...RATTLE, hip: [-2.8, 25.6], af: [18, 42], knucks: [[2, -7, 0], [6, -4, 1], [9, -1, 2]] }),
    k(3, { ...RATTLE, hip: [-3.6, 25], lean: -10, af: [14, 46], knucks: [[1, -5, 2], [5, -4, 1]] }), k(4, { hip: [4, 23.4], lean: 22, curl: 9, tw: -3, head: 'cackle', an: [-10, 26], bn: -1, armOut: 1, bone: 214, af: [27, 26], fh: 'claw', fn: [10.4, 0, 0], ff: [-7.6, 0, 26], trail: 4, bits: [[36, 24, 2], [33, 17, 1], [40, 16, 0]] }),
    k(5, { hip: [4.6, 21.8], lean: 30, curl: 12, tw: -3, head: 'cackle', an: [-9, 24], bn: -1, armOut: 1, bone: 212, af: [25, 15], fh: 'claw', fn: [10.4, 0, 0], ff: [-7.6, 0, 28], trail: 4 }), k(5, { hip: [4, 21], lean: 33, curl: 16, tw: -2, head: 'down', an: [-5, 20], bn: -1, armOut: 1, bone: 206, af: [22, 11], fh: 'limp', fn: [10.4, 0, 0], ff: [-7.6, 0, 24], trail: 4 }),
    k(4, { hip: [2.4, 22], lean: 25, curl: 14, head: 'down', an: [-3, 19], bn: -1, armOut: 1, bone: 196, af: [17, 13], fh: 'limp', fn: [9, 0, 0], ff: [-6.4, 0, 14], trail: 3 }), k(4, { hip: [0.6, 24.2], lean: 14, curl: 11, an: [13, 23], bone: 108, af: [8, 21], fn: [6.8, 0, 0], ff: [-5, 0, 0], trail: 1 }), k(4, { hip: [-0.6, 26], lean: 7, curl: 9, an: [13.8, 28.8], bone: 132, af: [2, 27], fn: [5.2, 0, 0], ff: [-3.8, 0, 0] }),
  ]) },
  // she throws up both arms and the dead giant's ribs go up out of the floor round her; she squats in them behind her bone
  cage: { ev: { 2: 'up' }, pt: { 2: [15, -44] }, keys: spring([
    k(3, { hip: [-1, 21.6], lean: 16, curl: 14, head: 'down', an: [13, 18], bone: 114, af: [14, 8], fh: 'claw', fn: [5.6, 0, 0], ff: [-5, 0, 0], trail: 2 }), k(3, { hip: [-1.4, 26.6], lean: -4, curl: 3, head: 'cackle', an: [17, 32], bone: 158, af: [0, 30], fh: 'fist', fn: [5.6, 0, 0], ff: [-5, 0, 0] }),
    k(5, { hip: [-1.4, 27], lean: -6, curl: 1, head: 'cackle', an: [17.4, 33.6], bone: 164, af: [-15, 44], bf: -1, fh: 'claw', fn: [5.6, 0, 0], ff: [-5, 0, 0], dust: [[-22, 3.4], [22, 3]] }), k(6, { hip: [-1.4, 22.4], lean: 10, curl: 13, head: 'level', an: [15.4, 23], bone: 122, af: [17.6, 14], fh: 'claw', fn: [6, 0, 0], ff: [-5.4, 0, 0], trail: 2 }),
    k(6, { hip: [-1.4, 21.4], lean: 12, curl: 14, head: 'mutter', an: [15.4, 22], bone: 120, af: [17.6, 12.6], fh: 'claw', fn: [6, 0, 0], ff: [-5.4, 0, 0], trail: 2 }), k(5, { hip: [-1.4, 22], lean: 11, curl: 13, head: 'cackle', an: [15.4, 23.4], bone: 122, af: [14, 14], fh: 'claw', fn: [5.8, 0, 0], ff: [-5, 0, 0], trail: 2 }),
    k(4, { hip: [-1.2, 24], lean: 8, curl: 11, an: [15.2, 26.6], bone: 126, af: [6, 24], fn: [5.2, 0, 0], ff: [-4.2, 0, 0], trail: 1 }), k(4, { hip: [-1, 25.8], lean: 6, curl: 9, an: [14.4, 29.6], bone: 134, af: [2.4, 27], fn: [4.8, 0, 0], ff: [-3.6, 0, 0] }),
  ]) },
  hurt: { keys: spring([
    k(4, { hip: [-3, 25.8], lean: -15, curl: -4, tw: -2, head: 'wince', an: [13.4, 30], bone: 78, af: [14, 38], fh: 'claw', fn: [5, 3, -16], ff: [-7, 0, 0], trail: 1 }), k(4, { hip: [-5.4, 24.4], lean: -22, curl: -5, tw: -3, head: 'wince', an: [11, 24], bone: 86, af: [12.4, 37], fh: 'claw', fn: [2.6, 6, -26], ff: [-10, 0, 0], trail: 1 }),
    k(4, { hip: [-5, 22], lean: 6, curl: 18, head: 'spent', an: [12, 20], bone: 52, af: [2, 24], fn: [2.4, 0, 0], ff: [-10.4, 0, 0], trail: 2 }), k(4, { hip: [-3.4, 22], lean: 19, curl: 18, head: 'spent', an: [14.6, 17.8], bone: 42, af: [3, 22], fn: [3.6, 0, 0], ff: [-8.6, 0, 6], trail: 2 }),
    k(4, { hip: [-1.4, 25.6], lean: 8, curl: 10, head: 'level', an: [14.8, 27.8], bone: 116, af: [2, 26.4], fn: [4.4, 0, 0], ff: [-4.6, 0, 0], trail: 1 }),
  ]) },
  // the bone drops out of her fist, she folds, sits, and goes over on her back in the ribs she wore, one knee up under the
  // gown, the horned circlet still on her, her eyes shut
  death: { keys: spring([
    k(4, { hip: [-3, 25.8], lean: -15, curl: -4, tw: -2, head: 'wince', an: [13.4, 30], bone: 78, af: [14, 38], fh: 'claw', fn: [5, 2, -12], ff: [-7, 0, 0] }), k(4, { hip: [-4.4, 23.8], lean: -8, curl: 8, head: 'wince', an: [12, 28], nh: 'claw', lost: [18, 27, 76], af: [4, 30], fn: [4.6, 0, 0], ff: [-8, 0, 0] }),
    k(5, { hip: [-6, 18], lean: -12, curl: 10, head: 'spent', an: [9, 21], nh: 'claw', lost: [24, 9, 84], left: 20, af: [3, 24], fn: [5.6, 0, 0], ff: [-6, 0, 24] }), k(5, { hip: [-8.4, 10.4], lean: -30, curl: 0, head: 'wince', hx: 0, an: [6, 13], nh: 'claw', lost: [32, 3.6, 92], af: [0, 14], fh: 'fist', fn: [9, 0, 0], ff: [1, 2, -20], sa: -36, trail: 0, left: 20 }),
    k(5, { ...DEAD, hip: [-8, 8.6], lean: -60, sa: -70, head: 'wince', an: [-3, 15], nh: 'claw', af: [-5, 24], fh: 'claw', farOver: 1, fn: [10, 0, 0], ff: [14, 2, -50], hx: 0 }), k(5, { ...DEAD, hip: [-8, 7.6], an: [-3, 11], nh: 'claw', af: [-8, 18], fh: 'claw', farOver: 1, fn: [9, 0, 0], ff: [15.4, 0, -60], dust: [[-46, 4], [-52, 2.6]] }),
    k(5, { ...DEAD, hip: [-8, 8.8], lean: -87, an: [2, 5], af: [-9.4, 15.6], fhOver: 1, fn: [9, 0, 0], ff: [15.4, 0, -58] }), k(6, { ...DEAD, hip: [-8, 8.2], an: [3.4, 3.6], af: [-9.4, 14.8], fhOver: 1, fn: [9, 0, 0], ff: [15.4, 0, -58] }),
    k(7, { ...DEAD, hip: [-8, 7.9], an: [3.6, 3.2], af: [-9.4, 14.4], fhOver: 1, fn: [9, 0, 0], ff: [15.4, 0, -58] }), k(17, { ...DEAD, hip: [-8, 7.6], an: [3.6, 3], af: [-9.4, 14], fhOver: 1, fn: [9, 0, 0], ff: [15.4, 0, -58] }),
  ]) },
};

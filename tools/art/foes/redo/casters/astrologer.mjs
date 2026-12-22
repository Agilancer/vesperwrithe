// The Astrologer (the Coven), remade from scratch. A tall star-reader: a midnight skirt worked with one bright
// constellation, a violet-blue bodice under a broad gold pectoral, a pale face under a wimple and a crescent of gold
// horns, and an armillary of gold hoops about a star, held aloft before her and clear of her head. She faces right,
// soles on y = 0. Her sleeves' tippets, the veil of fine chain at her back and her sash are cloth the game hangs on
// her (src/foes/redo/astrologer.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_ELEMENTS: E, ENV } = PAL;
const NIGHT = G.star, BOD = E.lilac, GOLD = ENV.gold, SKIN = G.porcelain, LIT = G.starfire, STAR = E.star, SASH = E.lilac, DUSTC = [ENV.bark[3], ENV.bark[4], NIGHT[4]];
const BOD_F = dim(BOD, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([LIT[3], LIT[4], STAR[3], STAR[4]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- grids
// her face under the wimple and its gold circlet (pivot: the top of her neck): v 0 eyes shut, 1 open, 2 alight
const FACES = [0, 1, 2].map((v) => grid(`
  ..nnnnn...
  .NnnnnNn..
  .Nnggggggg
  .Nn45mm5..
  .Nn4mEm5..
  .Nn445545.
  .Nn34554..
  .NNg3rr4..
  ..Ng3444..
  ..NNggg...
  ...Nn2....`, { n: NIGHT[3], N: NIGHT[1], g: GOLD[4], 2: SKIN[2], 3: SKIN[3], 4: SKIN[4], 5: SKIN[5], m: NIGHT[0], r: SASH[3], E: [NIGHT[0], STAR[3], STAR[4]][v] }));
// the armillary: gold hoops about a star, at two turns of its inner hoop
const AP = { g: GOLD[4], G: GOLD[5], h: GOLD[2], s: LIT[2], S: LIT[3], W: STAR[4] };
const ARMS = [`
  ...gGGGg...
  ..g..h..g..
  .g...h...g.
  g....h....G
  g...sSs...G
  ghhhSWShhhg
  g...sSs...g
  h....h....g
  .h...h...g.
  ..h..h..g..
  ...hhggg...`, `
  ...gGGGg...
  ..g.hhh.g..
  .g.h...h.g.
  g..h...h..G
  g.h.sSs.h.G
  g.h.SWS.h.g
  g.h.sSs.h.g
  h..h...h..g
  .h.h...h.g.
  ..h.hhh.g..
  ...hhggg...`];
const ARM = ARMS.map((t) => grid(t, AP));
// a star: its four long points, then turned
const SP = { a: LIT[1], b: LIT[2], c: LIT[3], d: STAR[4] };
const STARS = [`
  ....b....
  ....c....
  ....c....
  ...bdb...
  bccdddccb
  ...bdb...
  ....c....
  ....c....
  ....b....`, `
  .........
  .b.....b.
  ..c...c..
  ...cdc...
  ...ddd...
  ...cdc...
  ..c...c..
  .b.....b.
  .........`, `
  ....a....
  ....b....
  ..b.c.b..
  ...cdc...
  abcdddcba
  ...cdc...
  ..b.c.b..
  ....b....
  ....a....`];
const STARG = STARS.map((t) => grid(t, SP)), SPARK = grid(`
  ..c..
  ..d..
  cdddc
  ..d..
  ..c..`, SP);

// ---------------------------------------------------------------- parts
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.6], [2.6, -2], [3.6, 0], [2.6, 2], [-1, 1.6]]), S, { bevel: 1, base: 0.7, contrast: 0.4 });
  const fan = kind === 'claw' ? [[-50, 5, 30], [-18, 6, 22], [14, 6, 20], [46, 5, 24]] : kind === 'point' ? [[-6, 8, 0], [34, 4, 80], [58, 4, 80]] : [[-20, 4, 70], [6, 4, 76], [30, 4, 80]];
  for (const [a0, l, bend] of fan) { const b = J.at(3.2, a0 / 24), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[4]); L.px(R(tip[0] - 0.5), R(tip[1] - 0.5), S[5]); }
  return kind === 'point' ? add(J.at(3.2, -0.25), dir(J.a - 6), 9) : J.at(7, 0);
}
// the armillary about a point (frame px): v its turn, fl rays off it (0..2)
function armil(L, q, v, fl) {
  const x = R(q[0]), y = R(q[1]);
  if (fl) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + 0.2 * fl, n = i & 1 ? 10 + fl * 2 : 13 + fl * 4; for (let r = 8; r < n; r++) if (r % 4 !== 3) L.px(R(x + Math.cos(a) * r), R(y + Math.sin(a) * r), r < 10 ? STAR[4] : LIT[3]); }
  L.rect(x, y + 5, 1, 5, GOLD[2]); L.rect(x - 1, y + 9, 3, 1, GOLD[3]); L.blit(ARM[v & 1], x - 5, y - 5);
}
// the crescent of horns on her brow (s up, t to the front)
function crescent(L, J) {
  sculpt(L, J.pts([[10.4, -7.6], [5, -7.2], [1.4, -4], [0.4, 0], [1.4, 4], [5, 7.2], [10.4, 7.6], [6.6, 4.8], [4.2, 2.8], [3.4, 0], [4.2, -2.8], [6.6, -4.8]]), GOLD, { bevel: 1.4, base: 0.66, contrast: 0.6 });
  const g = J.at(7.4, 0).map(R); L.rect(g[0] - 1, g[1], 3, 1, LIT[3]); L.rect(g[0], g[1] - 1, 1, 3, LIT[3]); L.px(g[0], g[1], STAR[4]);
}
// her constellation on the cloth: five stars and the lines between them
function constel(L, P, o, m) {
  const pts = [[-7, 9], [-3, 15], [2, 11], [4, 20], [-5, 24]].map((q) => P(add(o, q)).map(R));
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let k = 2; k < n - 1; k += 2) { const x = R(a[0] + ((b[0] - a[0]) * k) / n), y = R(a[1] + ((b[1] - a[1]) * k) / n); if (!m || m.a(x, y)) L.px(x, y, NIGHT[5]); } }
  pts.forEach(([x, y], i) => { if (m && !m.a(x, y)) return; L.px(x, y, STAR[4]); if (i === 1 || i === 3) { L.px(x + 1, y, LIT[3]); L.px(x - 1, y, LIT[3]); L.px(x, y - 1, LIT[3]); L.px(x, y + 1, LIT[3]); } });
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-1, -31], lean: 4, nod: 0, near: [6, 13], nk: 'curl', far: [12, -10], spin: 0, flare: 0, eyes: 1, sway: 0, toes: [3, 0, -4, 0], d: 0, stars: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(20.5, 2), SF = wT(21, 4), TN = add(SN, p.near), TF = add(SF, p.far);
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 9, 9, 1).mid, Rb = far ? BOD_F : BOD, Sk = far ? SKIN_F : SKIN;
    if (!far) tube(L, [add(P(S), [-1, 2]), add(P(el), [-1, 3.4])], 3.8, dim(BOD, 3), 1, { flat: true });   // the shadow her arm lays on the bodice
    st.limb(L, el, T, 1.6, 1.3, Sk, { bevel: 1.1, base: 0.66, contrast: 0.5 });
    st.limb(L, S, mix(S, el, 1.05), 2.8, 2.6, Rb, { belly: 0.08, bevel: 2, base: 0.56, contrast: 0.6 });
    const A = P(el), B = P(mix(el, T, 0.66)), Jv = joint(A, angOf(A, B), 3), n = hypot(B[0] - A[0], B[1] - A[1]);   // the sleeve's mouth, lined pale
    sculpt(L, Jv.pts([[-2, -2.6], [n * 0.5, -2.8], [n, -3], [n + 1, 0], [n, 4.6], [n * 0.5, 3.6], [-2, 2.6]]), Rb, { bevel: 1.8, base: 0.6, contrast: 0.6 });
    const a = Jv.at(n - 0.6, -3), b = Jv.at(n - 0.6, 4.6); L.line(a[0], a[1], b[0], b[1], far ? LIT[1] : LIT[2]);
    return { tipPx: hand(L, P(T), angOf(P(el), P(T)), kind, Sk), wrist: W(Jv.at(n, 4.6)) };
  };
  // ---- the far arm and the armillary it holds aloft
  let wF = TF, wN = TN, ft = TN; const orb = p.orbAt || add(TF, [1, -9]);
  st.part((L) => { wF = arm(L, SF, TF, p.orbAt ? 'claw' : 'curl', true).wrist; });
  st.part((L) => armil(L, P(orb), p.spin, p.flare));
  // ---- the skirt: midnight in long folds, a gold hem, her constellation; a knee and a slipper as she walks
  const toe = (L, x, up, far) => { const q = P([x, -up]).map(R); L.rect(q[0] - 1, q[1] - 2, 5, 2, GOLD[far ? 1 : 3]); L.px(q[0] + 4, q[1] - 2, GOLD[far ? 2 : 4]); L.rect(q[0] - 1, q[1] - 1, 6, 1, GOLD[far ? 0 : 1]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], true); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], false); });
  st.part((L) => {
    const hu = p.hemUp || 0, top = [JT.at(2, -6.6), JT.at(1, -2.2), JT.at(1, 2.2), JT.at(2, 6.6)], hem = [[-14 - p.d + p.sway, -1 - hu], [-5 + p.sway * 0.6, -hu * 0.7], [3 + p.sway * 0.6, -hu * 0.6], [10 + p.d + p.sway, -2 - hu * 0.4]].map(P);
    const m = drape(L, top, hem, NIGHT, { folds: 5, depth: 0.34, base: 0.5, lean: 0.12, trim: dim(GOLD, 1), trimW: 2, phase: p.sway * 0.2 });
    if (p.knee) { const q = P([p.knee[0], -17]); sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], NIGHT, { bevel: 2, base: p.knee[1] ? 0.72 : 0.62, contrast: 0.5 }); }
    constel(L, P, add(p.hip, [p.sway * 0.5, 0]), m && m.a ? m : null);
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], false);
  }, { sep: NIGHT[0] });
  // ---- the bodice, the girdle, the broad pectoral
  st.part((L) => {
    sculpt(L, JT.pts([[0, -6.6], [8, -6], [15, -6], [20, -5], [23.4, -1.5], [22.6, 3], [18, 5.6], [13, 6.4], [7, 5], [0, 6.6]]), dim(BOD, 1), { bevel: 3.4, base: 0.5, contrast: 0.62 });
    L.poly(JT.pts([[0.4, -6.8], [3, -6.6], [2.6, 6.2], [0.2, 6.8]]), (x, y) => (JT.st(x, y)[0] > 1.8 ? GOLD[4] : GOLD[2])); const c = JT.at(1.6, 5.4).map(R); L.rect(c[0] - 1, c[1] - 1, 3, 3, GOLD[5]); L.px(c[0], c[1], LIT[3]);
    const pm = sculpt(L, JT.pts([[23.6, -3], [23.2, 4], [19.4, 6.6], [16.6, 5.8], [17.8, 0], [18.2, -5.6], [20.6, -5.8]]), GOLD, { bevel: 1.6, base: 0.6, contrast: 0.6 });
    for (const [s, t, c2] of [[19.4, 4, LIT[3]], [19.6, 0.6, STAR[4]], [20, -3, LIT[3]]]) { const q = JT.at(s, t).map(R); if (pm.a(q[0], q[1])) L.rect(q[0], q[1], 1, 2, c2); }
  }, { sep: BOD[0] });
  // ---- the head: wimple, face, the crescent of horns
  const N = add(wT(23.6, 2), [p.nod * 0.12, 0]), crown = add(N, [0.6, -10.6]), JH = joint(P(crown), 183 - p.nod * 0.5, 3);
  st.part((L) => { st.stamp(L, FACES[p.eyes], [4, 10], N); }, { sep: NIGHT[0] });
  st.part((L) => crescent(L, JH), { sep: GOLD[0] });
  // ---- the near arm; what she gathers
  st.part((L) => { const r = arm(L, SN, TN, p.nk, false); ft = W(r.tipPx); wN = r.wrist; }, { sep: BOD[0] });
  if (p.stars) st.part((L) => { for (let i = 0; i < p.stars; i++) st.stamp(L, p.stars > 2 && i === 1 ? STARG[j & 1] : SPARK, p.stars > 2 && i === 1 ? [4, 4] : [2, 2], add(ft, [[-7, -4], [1, -9], [9, -5]][i])); });
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([10, -1]), 5, j + 3, DUSTC); });
  st.aim(f.name === 'starfall' ? W(P(orb)) : add(ft, [2, -4]));
  return st.done({ keep: (c) => GLOW.has(c), anch: { tipN: wN, tipF: wF, veil: add(N, [-3.4, -6]), sash: wT(2, 4.6) } });
}
// the eclipse: she is a shape cut out of the night with a thin corona; v 1 dim, 2 bright, 3 the flare
function eclipse(d, v) {
  const im = d.F.img.d ? d.F.img : d.F.img.img, w = im.w, h = im.h, src = im.d.slice(), at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : src[y * w + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!at(x, y)) continue; const edge = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1), near = v > 2 && (!at(x - 2, y) || !at(x + 2, y) || !at(x, y - 2) || !at(x, y + 2));
    im.d[y * w + x] = edge ? [0, LIT[2], LIT[3], STAR[4]][v] : near ? LIT[3] : (x + y) % 9 === 0 && v > 1 && at(x, y) === STAR[4] ? LIT[1] : NIGHT[0];
  }
  return d;
}
// fallen: her skirt in a heap with its stars on it, the crescent off her brow, the armillary rolled to rest
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => armil(L, P(o.orb), o.spin || 0, 0));
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.82], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    const m = drape(L, top, hem, NIGHT, { folds: 4, depth: 0.4, base: 0.54, trim: dim(GOLD, 1), trimW: 2 });
    constel(L, (q) => P([q[0] * 1.5, q[1] * 0.42]), [x0 * 0.1 + 2, -h * 2.2], m && m.a ? m : null);
    sculpt(L, [[x0 + w * 0.5, -h * 0.84], [x0 + w * 0.74, -h * 0.7], [x0 + w * 0.8, -h * 0.3], [x0 + w * 0.56, -h * 0.4]].map(P), BOD, { bevel: 2, base: 0.56, contrast: 0.6 });
    hand(L, P([x0 + w * 0.7, -1.6]), 98, 'claw', SKIN);
  }, { sep: NIGHT[0] });
  st.part((L) => crescent(L, joint(P(o.horn.at), o.horn.a, 3)), { sep: GOLD[0] });
  if (o.motes) st.part((L) => { for (let i = 0; i < 3; i++) if (o.motes + i < 6) st.stamp(L, i === 1 && o.motes < 3 ? STARG[1] : SPARK, i === 1 && o.motes < 3 ? [4, 4] : [2, 2], [x0 + w * (0.25 + i * 0.25), -h - 3 - o.motes * (7 + i * 2)]); });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 8, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { tipN: [x0 + w * 0.66, -2], tipF: [x0 + w * 0.5, -2], veil: add(o.horn.at, [-3, 2]), sash: [x0 + w * 0.4, -2] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f; p.spin = j >> 1;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 0; return b; }   // the walk run backward, upright
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -31 + b]; p.far = [12, -10 - T([0, 1, 1, 2, 2, 1, 1, 0], j) + b]; p.near = [6 + T([0, 0, 1, 1, 1, 0, 0, 0], j), 13 - b]; p.nk = j >= 4 && j <= 6 ? 'claw' : 'curl'; p.eyes = j === 7 ? 0 : 1; p.nod = T([0, 0, -2, -4, -4, -2, 0, 0], j); }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -31 - b]; p.lean = 8; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1;
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.near = [5 - STEP[j] * 1.5, 13]; p.far = [12, -9 - b];
  } else if (name === 'cast') {
    p.near = T([[7, 9], [1, 0], [-6, -6], [-8, -12], [-8.6, -12.6], [6, -15], [16.4, -3], [16, 0], [13, 5], [10, 9], [8, 12], [6, 13]], j); p.nk = j >= 2 && j <= 5 ? 'claw' : j >= 6 && j <= 8 ? 'point' : 'curl';
    p.far = T([[12, -10], [13, -7], [14, -3], [14.6, -1], [14.6, -1], [13, -4], [11, -9], [11, -10], [12, -10], [12, -10], [12, -10], [12, -10]], j); p.stars = T([0, 1, 2, 3, 3, 3, 0, 0, 0, 0, 0, 0], j);
    p.lean = T([4, 1, -3, -6, -7, 2, 12, 13, 10, 7, 5, 4], j); p.nod = T([0, -3, -8, -12, -12, -2, 8, 8, 6, 3, 1, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.hip = [-1 + T([0, -1, -1, -2, -2, 0, 2, 2, 1, 0, 0, 0], j), -31]; p.flare = j === 3 || j === 4 ? 1 : 0;
  } else if (name === 'starfall') {
    p.far = T([[12, -12], [8, -15], [3, -17.4], [2, -18], [3, -17.6], [8, -8], [14, 4], [14, 5], [13, 0], [12, -6], [12, -9], [12, -10]], j); p.near = T([[7, 11], [9, 12], [10, 13.6], [10, 14], [10, 13.6], [9, 9], [6, 6], [6, 8], [6, 11], [6, 13], [6, 13], [6, 13]], j);
    p.nk = j >= 1 && j <= 6 ? 'point' : 'curl'; p.flare = T([0, 1, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0], j); p.lean = T([4, 0, -4, -5, -4, 4, 14, 15, 10, 7, 5, 4], j); p.nod = T([0, -8, -16, -18, -16, 0, 10, 10, 6, 3, 1, 0], j);
    p.hip = [-1, -31 - T([0, 1, 2, 2, 2, 0, -2, -2, -1, 0, 0, 0], j)]; p.eyes = j >= 1 && j <= 7 ? 2 : 1; p.spin = j;
  } else if (name === 'eclipse') {
    p.near = T([[5, 3], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [-2, -11], [4, 8]], j); p.far = T([[6, -2], [3, 0], [3, 0], [3, 0], [3, 0], [3, 0], [3, 0], [11, -14], [12, -11]], j);
    p.lean = T([6, 9, 9, 9, 9, 9, 9, -8, -2], j); p.nod = T([6, 12, 12, 12, 12, 12, 12, -12, -4], j); p.eyes = j < 7 ? 0 : 2; p.nk = j === 7 ? 'claw' : 'curl'; p.hip = [-1 - (j === 7 ? 2 : 0), -31]; p.spin = 0;
  } else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -31]; p.lean = 4 - T([8, 18, 15, 8, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[9, -4], [4, -13], [7, -9], [8, 4], [6, 11]], j); p.nk = j < 3 ? 'claw' : 'curl';
    p.far = T([[10, -12], [5, -15], [7, -14], [10, -12], [12, -10], [12, -10]], j); p.eyes = 2; p.sway = -T([1, 2, 2, 1, 0], j); p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -4, 0];
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.nk = 'claw'; p.hip = T([[-4, -31], [-4, -30], [-2, -21], [-1, -13], [0, -9]], j); p.lean = T([-12, -6, 18, 46, 74], j); p.nod = T([-14, -6, 10, 14, 16], j); p.d = T([0, 0, 3, 6, 8], j);
    p.near = T([[4, -13], [5, 4], [11, 12], [12, 12], [11, 8]], j); p.far = T([[6, -15], [10, -6], [10, 8], [9, 11], [8, 9]], j); if (j >= 1) p.orbAt = T([0, [16, -52], [21, -34], [24, -15], [25, -6]], j);
  } else if (name === 'jump') { p.hip = [-1, T([-25, -33, -31], j)]; p.lean = T([20, 0, 10], j); p.nod = T([10, -6, 6], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 8], j); p.sway = T([0, -2, 0], j); p.near = T([[8, 12], [9, 6], [7, -5]], j); p.far = T([[12, -6], [11, -13], [10, -14]], j); p.nk = j ? 'claw' : 'curl'; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-1, T([-24, -28], j)]; p.lean = T([22, 12], j); p.nod = T([12, 6], j); p.d = T([4, 2], j); p.near = T([[9, 13], [7, 13]], j); p.far = T([[13, -4], [12, -8]], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[32, 16, { dust: 1, orb: [26, -6], horn: { at: [24, -16], a: 150 } }], [36, 12, { motes: 1, orb: [28, -6], spin: 1, horn: { at: [27, -7], a: 110 } }], [34, 13, { motes: 2, orb: [29, -6], horn: { at: [27, -4], a: 96 } }], [34, 13, { motes: 3, orb: [29, -6], horn: { at: [27, -4], a: 96 } }], [34, 13, { motes: 4, orb: [29, -6], horn: { at: [27, -4], a: 96 } }]];

// ---------------------------------------------------------------- her missiles: the stars, the orb, the star that falls and where it lands
function comet(v) {
  const im = new Img(13, 40), g = STARG[v ? 2 : 0];
  for (const [x, w, y0, c] of [[6, 1, 0, LIT[1]], [5, 3, 8 + v * 3, LIT[2]], [6, 1, 12, LIT[3]], [4, 1, 16 - v * 4, LIT[1]], [8, 1, 20 + v * 2, LIT[1]], [5, 3, 22, LIT[3]], [6, 1, 18, STAR[4]]]) im.rect(x, y0, w, 30 - y0, c);
  im.blit(g, 2, 29); im.outline(INK); return { img: im, ox: 6, oy: 34 };
}
function shatter(v) {
  const im = new Img(46, 22), cx = 23, cy = 20;
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.04 + (i / 8) * 0.92), r0 = 3 + v * 5, r1 = r0 + (i & 1 ? 9 : 5) - v; for (let r = r0; r < r1; r++) { const x = R(cx + Math.cos(a) * r * 1.2), y = R(cy + Math.sin(a) * r); im.rect(x, y, v < 2 && r < r0 + 3 ? 2 : 1, 1, r < r0 + 2 ? STAR[4] : v > 1 ? LIT[1] : LIT[3]); } }
  if (v < 2) im.blit(STARG[v], cx - 4, cy - 9 + v * 2); im.outline(INK); return { img: im, ox: 23, oy: 20 };
}
const shot = (g, ox, oy) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox, oy }; };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 3, 4, 4, 4, 4, 4], key, { ev: { 6: 'stars' } }),
      starfall: clip(K, 'starfall', 12, [3, 4, 8, 8, 8, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 2: 'mark', 6: 'fall' } }),
      eclipse: clip(K, 'eclipse', 9, [3, 3, 8, 8, 8, 8, 5, 7, 5], (st, f) => { const d = key(st, f), v = [0, 1, 2, 1, 2, 1, 3, 0, 0][f.j]; return v ? eclipse(d, v) : d; }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { star: STARG.map((g) => shot(g, 5, 5)), orb: ARM.map((g) => shot(g, 6, 6)), comet: [0, 1].map(comet), shatter: [0, 1, 2].map(shatter) },
  };
}

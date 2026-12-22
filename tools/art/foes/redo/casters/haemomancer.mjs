// The Haemomancer (the Coven), remade from scratch. A bled-white aristocrat-surgeon: an oxblood coat with a collar
// that stands to his ears, gold buttons, a rose waistcoat, black breeches and boots; black hair drawn back in a
// ribboned queue from a face like paper, one red eye that looks at you; his sleeves rolled to the elbow on forearms
// scored with old cuts; a lancet low in one hand and a gold chalice held out in the other, and his own blood standing
// in the air about it in ribbons.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// coat's two tails, the jabot at his throat and the rosary of garnets at his hip are cloth the game hangs on him
// (src/foes/redo/haemomancer.js): this painter gives their hoists.
import { clip, joint, sculpt, smear, inlay, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, FOES_BEASTS: Z, ENV } = PAL;
const COAT = Z.vamp, VEST = G.rose, BLK = G.black, SKIN = D.porcelain, GOLD = ENV.gold, BLOOD = ENV.blood, HOT = ENV.carpet, STEEL = G.steel, LINEN = G.linen;
const COAT_F = dim(COAT, 2), SKIN_F = dim(SKIN, 1), BLK_F = dim(BLK, 1);
const SMEAR = [BLOOD[2], BLOOD[3], HOT[4], HOT[5]];
const K = { w: 8, h: 52, n: 7 };
const GLOW = new Set([BLOOD[3], HOT[4], HOT[5], LINEN[4], STEEL[6], GOLD[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: h H the black hair, q its ribbon, s S T the bled face, k the brow and the hollow of the eye, e E the eye,
// n the nose's edge, o the mouth
const HEAD = [
  '...hhHHh',
  '..hhHHHHHh',
  '.hhHHHsSSTT',
  'qhhHHsSSSTTT',
  'qqhHssSkkkTT',
  '.qhhssSSkeTT',
  '.qhhsSSSSSTTn',
  '..hhscSSSSTn',
  '..hhssccSSS',
  '...hsSoooS',
  '....ssSSs',
  '.....sss'];
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 1, 1, 1, 0, 0, 0, -1, -1, -2, -2], up: [-2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2] };
const cache = new Map();
function head(tilt, eye, pale) {
  const id = tilt + eye + (pale ? 'p' : ''); let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => ('.'.repeat(3 + off[i]) + r).padEnd(20, '.'));
  g = grid(rows.join('\n'), { h: BLK[1], H: BLK[3], q: COAT[4], s: SKIN[pale ? 3 : 2], S: SKIN[pale ? 4 : 3], T: SKIN[pale ? 5 : 4], k: BLK[1], c: SKIN[1], e: eye > 1 ? HOT[5] : eye ? BLOOD[3] : BLK[1], n: SKIN[5], o: COAT[2] });
  g.pivot = [8 + off[10], 11]; g.throat = [10 + off[11], 11];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] });
const BOOT = `
  .bcc....
  .bccc...
  abcccdc.
  aabbccdd`;
const FIST = `
  .bcd.
  bcddc
  bcdcc
  abccb
  .abb.`;
const OPEN = `
  ..cd.d.
  .bcdcdd
  .bcddd.
  abcddcd
  abccc..
  .abb...`;
const CUP = `
  gGGGGHg
  gbbBbbg
  .gGGHg.
  ..gGg..
  ...G...
  ...G...
  ..gGg..
  .gGGHg.`;
const cup = () => mk('cup', CUP, { g: GOLD[2], G: GOLD[3], H: GOLD[5], b: BLOOD[2], B: HOT[4] });

// ---------------------------------------------------------------- blood, as broken shapes with a pale core
// a ribbon of it through points (frame px): two px of body, a hot thread along it, a bead at its end
function strand(L, pts, bead = true) {
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; L.line(R(a[0]), R(a[1]) + 1, R(b[0]), R(b[1]) + 1, BLOOD[1]); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BLOOD[3]); if (i & 1) L.line(R(a[0]), R(a[1]), R((a[0] + b[0]) / 2), R((a[1] + b[1]) / 2), HOT[5]); }
  if (bead) { const e = pts[pts.length - 1]; L.rect(R(e[0]) - 1, R(e[1]) - 1, 3, 3, BLOOD[3]); L.px(R(e[0]) - 1, R(e[1]) - 1, HOT[5]); L.px(R(e[0]) + 1, R(e[1]) + 1, BLOOD[1]); }
}
// a body of blood standing on (cx, cy): an uneven edge, a pale rim to the light, a hot core, drips, beads about it
function gout(L, cx, cy, w, h, seed, drip = true) {
  const m = new Img(L.w, L.h), n = 16, pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, r = 1 + (hash(i, seed, 1) - 0.5) * 0.44; pts.push([cx + Math.cos(a) * w * r, cy - h * 0.5 + Math.sin(a) * h * 0.5 * r]); }
  m.poly(pts, BLOOD[2]);
  if (drip) for (let i = 0; i < 4; i++) { const x = R(cx + (hash(i, seed, 2) - 0.5) * w * 1.7), l = 3 + ((hash(i, seed, 3) * 6) | 0), y0 = R(cy - h * (0.1 + hash(i, seed, 4) * 0.3)); m.rect(x, y0, 2, l, BLOOD[2]); m.rect(x - 1, y0 + l - 1, 3, 2, BLOOD[2]); }
  for (let i = 0; i < 6; i++) { const a = hash(i, seed, 5) * Math.PI * 2, d = 1.25 + hash(i, seed, 6) * 0.5, x = R(cx + Math.cos(a) * w * d), y = R(cy - h * 0.5 + Math.sin(a) * h * 0.5 * d); m.rect(x - 1, y, 3, 2, BLOOD[2]); m.rect(x, y - 1, 1, 3, BLOOD[2]); }
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, !m.a(x - 1, y) || !m.a(x, y - 1) ? HOT[5] : !m.a(x + 1, y) || !m.a(x, y + 1) ? BLOOD[0] : !m.a(x - 2, y - 1) || !m.a(x - 1, y - 2) ? HOT[4] : m.a(x - 4, y) && m.a(x + 3, y) && (x + (y >> 2)) % 5 === 0 ? BLOOD[3] : BLOOD[2]);
}
const beads = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1 + hash(i, seed, 1)), d = r * (0.4 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d * 0.9); L.rect(x, y, 2, 2, BLOOD[3]); L.px(x, y, HOT[5]); L.px(x + 1, y + 2, BLOOD[1]); } };
// thorns of it standing on a floor line: [x, h, lean]
function thorns(L, by, list) {
  for (const [x, h, ln] of list) { if (h < 2) continue; const w = 2 + h * 0.12; L.poly([[x - w, by], [x + ln, by - h], [x + w, by]], BLOOD[2]); L.poly([[x - w, by], [x + ln, by - h], [x - w * 0.2, by]], BLOOD[3]); L.line(R(x - w), by - 1, R(x + ln), R(by - h), HOT[5]); L.line(R(x + w), by - 1, R(x + ln) + 1, R(by - h) + 2, BLOOD[0]); }
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -30], lean: 3, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [10, -25], la: 105, fh: [16, -45], cupOn: 1, eye: 1, flv: 0, rib: 1, col: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the cut: the chalice hand held out, the lancet lifted high over it, held; drawn down across the forearm, and the
  // blood flicked to the floor, where it runs at him in thorns
  cast: {
    hip: [[0, 0], [0, -1], [-1, -1], [-1, -2], [-1, -2], [0, 0], [2, 2], [2, 2], [1, 1], [0, 0], [0, 0], [0, 0]],
    lean: [3, 0, -3, -6, -6, 6, 18, 18, 12, 9, 6, 3],
    head: ['level', 'level', 'up', 'up', 'up', 'down', 'down', 'down', 'level', 'level', 'level', 'level'],
    nh: [[8, -34], [4, -48], [2, -58], [1, -62], [1, -63], [14, -44], [20, -20], [21, -16], [17, -20], [13, -23], [11, -25], [10, -25]],
    la: [150, 180, 195, 201, 201, 120, 60, 54, 81, 96, 102, 105],
    fh: [[17, -42], [18, -40], [19, -40], [19, -40], [19, -40], [19, -40], [15, -38], [14, -40], [15, -43], [16, -45], [16, -45], [16, -45]],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1], glint: [0, 0, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0], spurt: [0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0], rib: [1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
  },
  // the pool: the chalice lifted over his head in both hands, brimming, held; then tipped out before him
  castPool: {
    hip: [[0, 0], [0, -1], [0, -2], [-1, -2], [-1, -2], [1, -1], [2, 0], [2, 0], [1, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    lean: [3, 0, -3, -6, -6, 6, 12, 12, 9, 6, 3, 3, 3, 3],
    head: ['level', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'level', 'level', 'level', 'level', 'level', 'level'],
    fh: [[14, -50], [10, -58], [6, -62], [5, -63], [5, -64], [14, -58], [19, -52], [19, -51], [18, -48], [17, -46], [16, -45], [16, -45], [16, -45], [16, -45]],
    nh: [[9, -34], [6, -48], [3, -56], [2, -58], [2, -59], [10, -52], [13, -40], [12, -32], [11, -27], [10, -25], [10, -25], [10, -25], [10, -25], [10, -25]],
    la: [130, 170, 180, 180, 180, 150, 120, 110, 105, 105, 105, 105, 105, 105],
    eye: [1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1], brim: [0, 1, 2, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0], pour: [0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0, 0], rib: [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
  },
  // the transfusion: struck, he is only blood: a column of it that leaves (the controller carries it across the room
  // while key 3 holds), stands up again somewhere else, and is him: paler, bent, open
  transfuse: {
    hip: [[-2, 0], 0, 0, 0, 0, 0, [0, 1], [0, 4], [0, 2]],
    lean: [-9, 0, 0, 0, 0, 0, 6, 21, 15], head: ['up', 'level', 'level', 'level', 'level', 'level', 'level', 'down', 'down'],
    nh: [[14, -40], 0, 0, 0, 0, 0, [12, -30], [10, -22], [10, -24]], fh: [[-8, -42], 0, 0, 0, 0, 0, [12, -40], [8, -30], [12, -38]],
    col: [0, 1, 2, 3, 4, 5, 6, 0, 0], eye: [2, 2, 2, 0, 2, 2, 2, 1, 1], pale: [0, 0, 0, 0, 0, 0, 1, 1, 1], rib: [0, 0, 0, 0, 0, 0, 0, 0, 0], cupOn: [1, 0, 0, 0, 0, 0, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-9, -15, -6, 0], head: ['up', 'up', 'level', 'level'],
    nh: [[12, -30], [14, -34], [12, -28], [10, -26]], fh: [[10, -50], [6, -54], [12, -48], [15, -46]], eye: [2, 2, 2, 1], spill: [1, 2, 0, 0], rib: [0, 0, 0, 1],
    ff: [[-8, 0], [-10, 0], [-9, 0], [-7, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, what he has spent a life commanding leaves him: it stands out of his breast in ribbons, the chalice falls,
  // he goes white to his knees and down (the heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 0], [-4, 1], [-3, 5], [-3, 12], [-2, 17], [-3, 20]],
    lean: [-12, -6, 9, 24, 54, 78], head: ['up', 'up', 'up', 'down', 'down', 'down'],
    nh: [[12, -36], [8, -38], [6, -34], [8, -16], [14, -8], [18, -3]], fh: [[4, -52], [0, -46], [2, -36], [6, -14], [12, -6], [16, -2]], la: [120, 90, 60, 40, 80, 90],
    nf: [[3, 0], [2, 0], [4, 0], [8, 0], [-6, 0], [-10, 0]], ff: [[-8, 0], [-8, 0], [-9, 0], [-12, 0], [-16, 0], [-19, 0]],
    eye: [2, 2, 1, 1, 0, 0], leave: [1, 2, 3, 3, 2, 1], pale: [0, 0, 1, 1, 1, 1], cupOn: [1, 0, 0, 0, 0, 0], drop: [0, 1, 2, 3, 3, 3], rib: [0, 0, 0, 0, 0, 0], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [15, 0, -3], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[11, -22], [6, -30], [2, -36]], fh: [[16, -40], [15, -48], [14, -50]] },
  land: { hip: [[0, 7], [0, 3]], lean: [18, 9], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[12, -20], [11, -23]], fh: [[17, -38], [16, -42]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined || (v === 0 && (k === 'hip' || k === 'nh' || k === 'fh'))) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    p.hip = [-1, -30 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.fh = [16 + [0, 0, 1, 1, 0, 0, -1, -1][j], -45 + [0, -1, -1, 0, 1, 1, 0, 0][j]]; p.nh = [10, -25 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
    p.eye = [1, 1, 1, 2, 2, 1, 1, 0][j]; p.la = [105, 105, 102, 102, 105, 108, 108, 105][j];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -30 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 6; p.nh = [8 + [3, 2, 0, -2, -3, -2, 0, 2][j], -25]; p.fh = [17, -45 + [1, 0, -1, 0, 1, 0, -1, 0][j]];
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(19, 0.5), shN = wT(18.5, -1.5), shF = wT(18, 2.5);
  const G0 = head(p.head, p.eye, p.pale), hq = add(neck, dir(180 - p.lean), 3), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const anch = { tailN: wT(1, -5.5), tailF: wT(2, -4), jabot: W([hx + G0.throat[0], hy + G0.throat[1] + 2]), rosary: wT(0.5, 3) };
  const body = [p.hip[0] - 7, p.low ? -42 : -52, 16, p.low ? 42 : 52];
  // ---- the keys he is only blood
  if (p.col >= 1 && p.col <= 5) {
    const b = p.col, c = P([0, 0]), eyeAt = (L, q) => { L.rect(R(q[0]) - 1, R(q[1]) - 1, 5, 3, BLOOD[0]); L.rect(R(q[0]), R(q[1]), 3, 1, HOT[5]); L.px(R(q[0]) + 1, R(q[1]), LINEN[4]); };
    st.part((L) => {
      if (b === 1) { gout(L, c[0], c[1], 10, 56, 3); gout(L, c[0] + 4, c[1] - 34, 8, 22, 8, false); eyeAt(L, [c[0] + 5, c[1] - 50]); }
      else if (b === 2) { gout(L, c[0], c[1], 6, 40, 5); strand(L, [[c[0] + 1, c[1] - 38], [c[0] + 6, c[1] - 52], [c[0] + 16, c[1] - 62], [c[0] + 28, c[1] - 66]]); strand(L, [[c[0] - 2, c[1] - 30], [c[0] + 4, c[1] - 46], [c[0] + 12, c[1] - 54]]); beads(L, [c[0], c[1] - 40], 6, 3, 14); }
      else if (b === 3) { gout(L, c[0], c[1] + 2, 13, 5, 6, false); beads(L, [c[0], c[1] - 3], 4, 5, 9); }
      else if (b === 4) { gout(L, c[0], c[1] + 2, 14, 5, 9, false); gout(L, c[0], c[1], 5, 34, 11); strand(L, [[c[0] - 24, c[1] - 60], [c[0] - 12, c[1] - 52], [c[0] - 4, c[1] - 40], [c[0], c[1] - 30]], false); }
      else { gout(L, c[0], c[1], 10, 54, 12); gout(L, c[0] + 4, c[1] - 34, 8, 22, 14, false); eyeAt(L, [c[0] + 5, c[1] - 50]); }
    });
    st.aim([0, -30]);
    return st.done({ body, keep: (c2) => GLOW.has(c2), anch: { tailN: [-6, -6], tailF: [-4, -6], jabot: [3, -6], rosary: [2, -4] } });
  }
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? COAT_F : COAT, S = far ? SKIN_F : p.pale ? [SKIN[2], SKIN[3], SKIN[4], SKIN[5], SKIN[5], SKIN[5]] : SKIN, el = ikp(sh, hand, 9, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 3.5, 3.2, C, { belly: 0.1, bevel: 2.3, base: far ? 0.5 : 0.64, contrast: 0.56 });
    const fa = st.limb(L, el, wr, 2.6, 2, S, { belly: 0.14, bevel: 1.6, base: far ? 0.55 : 0.68, contrast: 0.5 });   // the bare forearm,
    for (const s of [fa.n * 0.35, fa.n * 0.62]) { const q = fa.J.at(s, -0.6), q2 = fa.J.at(s + 1.4, 1.2); L.line(R(q[0]), R(q[1]), R(q2[0]), R(q2[1]), BLOOD[far ? 1 : 2]); }   // scored
    const cu = joint(P(el), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-1.6, -3.8], [1.2, -3.8], [1.2, 3.8], [-1.6, 3.8]]), far ? LINEN[2] : LINEN[3]);   // the rolled sleeve
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(S)) : mk('fist' + far, FIST, SP(S)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? BLK_F : BLK, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 13, 13.5, -1).mid;
    st.limb(L, hj, kn, 3.6, 3, B, { belly: 0.14, bevel: 2.2, base: far ? 0.4 : 0.5, contrast: 0.6 });
    st.limb(L, kn, an, 3, 2.5, B, { belly: 0.16, bevel: 2, base: far ? 0.42 : 0.56, contrast: 0.7, spec: !far });
    const c = P(kn); L.rect(R(c[0]) - 3, R(c[1]) - 1, 6, 2, far ? BLK[3] : BLK[5]);   // the boot's turned top at the knee
    st.stamp(L, mk('boot' + far, BOOT, SP(B)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm and the chalice it holds out, the ribbons of his blood about it
  const cq = add(p.fh, [1, -6]);
  st.part((L) => {
    arm(L, shF, p.fh, 1, 'fist');
    if (p.cupOn) { st.stamp(L, cup(), [3, 7], add(p.fh, [1, -2])); if (p.brim) { const q = P(cq); gout(L, q[0], q[1] + 2, 3 + p.brim, 4 + p.brim * 2, j, false); } }
  });
  // ---- legs, bent at the knee
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  // ---- the coat: its high collar behind the head, the body, the waistcoat and buttons, the skirt's short fronts
  st.part((L) => sculpt(L, JT.pts([[17, -7], [25.5, -6.6], [27, -3], [22, -1], [18, 1]]), COAT, { bevel: 1.6, base: 0.5, contrast: 0.6 }), { sep: COAT[0] });
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-10, -7], [0, -6], [7, -5.6], [13, -6.6], [18, -6.4], [20.5, -2.5], [20.5, 3], [17, 6], [9, 5.2], [1, 5.6], [-8, 4.6], [-11, -1]]), COAT, { bevel: 4, base: 0.6, contrast: 0.6 });
    inlay(L, m, (M) => {
      sculpt(M, JT.pts([[19, 2.6], [19, 6.6], [3, 6.2], [3, 3.2]]), VEST, { bevel: 1.2, base: 0.6, contrast: 0.5 });
      for (const s of [5.5, 9.5, 13.5]) { const q = JT.at(s, 2.2); M.rect(R(q[0]), R(q[1]), 2, 2, GOLD[4]); M.px(R(q[0]), R(q[1]), GOLD[5]); }
      M.poly(JT.pts([[1, -7], [3, -7], [3, 7], [1, 7]]), (x2, y2) => BLK[JT.st(x2, y2)[0] > 2 ? 3 : 1]);
      const bq = JT.at(2, 3.4); M.rect(R(bq[0]), R(bq[1]) - 1, 2, 2, GOLD[4]);
    });
  }, { sep: COAT[0] });
  // ---- the head; the white at his throat
  st.part((L) => { L.blit(G0, hx, hy); const t = [hx + G0.throat[0], hy + G0.throat[1]]; L.rect(t[0] - 2, t[1], 5, 2, LINEN[4]); L.rect(t[0] - 1, t[1] + 2, 4, 1, LINEN[3]); }, { sep: BLK[0] });
  // ---- the near arm and the lancet in it
  const JL = joint(P(p.nh), p.la, 3);
  st.part((L) => { const a = JL.at(1, 0), b = JL.at(11, 0); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), STEEL[5]); L.line(R(a[0]), R(a[1]) + 1, R(JL.at(8, 0)[0]), R(JL.at(8, 0)[1]) + 1, STEEL[3]); L.px(R(b[0]), R(b[1]), STEEL[6]); const h0 = JL.at(-4, 0); L.line(R(h0[0]), R(h0[1]), R(a[0]), R(a[1]), GOLD[3]); if (p.glint) { const g = JL.at(9, 0); L.rect(R(g[0]) - 2, R(g[1]), 5, 1, STEEL[6]); L.rect(R(g[0]), R(g[1]) - 2, 1, 5, STEEL[6]); } }, { sep: BLK[0] });
  st.part((L) => arm(L, shN, p.nh, 0, 'fist'), { sep: COAT[0] });

  // ---- his blood in the air
  let tip = cq;
  if (p.rib) st.part((L) => {
    // one ribbon: out of the cup, once round, and down to a drop
    const q = P(cq), w = [0, 1, 1, 0, -1, -1, 0, 0][j & 7], v = [0, 0, 1, 1, 0, 0, -1, -1][j & 7];
    strand(L, [[q[0], q[1] + 1], [q[0] + 4 + w, q[1] - 5], [q[0] + 9 + w, q[1] - 9 + v], [q[0] + 8, q[1] - 15 + v], [q[0] + 2 - w, q[1] - 16], [q[0] - 2 - w, q[1] - 11], [q[0] + 3, q[1] - 8]], false);
    const t0 = [q[0] + 3, q[1] - 8], t1 = [q[0] + 10 + w, q[1] - 7 + v], t2 = [q[0] + 14 + w, q[1] - 2 + v]; L.line(R(t0[0]), R(t0[1]), R(t1[0]), R(t1[1]), BLOOD[3]); L.line(R(t1[0]), R(t1[1]), R(t2[0]), R(t2[1]), BLOOD[2]);
    L.rect(R(t2[0]) - 1, R(t2[1]) + 1 + (j & 1), 2, 3, BLOOD[3]); L.px(R(t2[0]) - 1, R(t2[1]) + 1 + (j & 1), HOT[5]);
  });
  if (name === 'cast') {
    const fa = add(p.fh, [-4, 3]);
    if (p.spurt === 1) st.part((L) => { const q = P(fa); beads(L, q, 6, 2, 10); strand(L, [q, [q[0] + 3, q[1] - 7], [q[0] + 8, q[1] - 10]]); });
    if (j === 5) st.under((L) => smear(L, [[1, -63], [10, -60], [15, -52], [14, -44]].map(P), 6, [STEEL[3], STEEL[4], STEEL[5], STEEL[6]], { side: -1 }));
    if (p.spurt === 2) st.part((L) => { const q = P([p.nh[0] + 6, -1]); strand(L, [P(fa), P([p.nh[0], p.nh[1] - 6]), P(add(p.nh, [4, 6])), [q[0], q[1] - 4]], false); thorns(L, R(q[1]), [[q[0] - 2, 6, 1], [q[0] + 4, 10, 2], [q[0] + 9, 5, 1]]); });
    if (j === 7) st.part((L) => { const q = P([p.nh[0] + 8, -1]); thorns(L, R(q[1]), [[q[0], 5, 1], [q[0] + 7, 8, 2]]); });
    tip = [p.nh[0] + 8, -3];
  } else if (name === 'castPool') {
    if (p.pour) st.part((L) => { const q = P(add(p.fh, [5, -5])), fl = P([p.fh[0] + 14, 0]), s = p.pour; const pts = [q, [q[0] + 5, q[1] + 6], [q[0] + 8, q[1] + 20], [fl[0], fl[1] - (s === 1 ? 22 : 2)]]; strand(L, pts, s === 1); if (s > 1) strand(L, pts.map(([x, y]) => [x + 2, y + 1]), false); if (s > 1) gout(L, fl[0], fl[1] + 2, 5 + s * 2, 4, s, false); });
    tip = [p.fh[0] + 14, -2];
  }
  if (p.spill) st.part((L) => beads(L, P(cq), 3 + p.spill * 2, j, 7 + p.spill * 4));
  if (p.leave) st.part((L) => { const q = P(wT(12, 4)), n = p.leave; for (let i = 0; i < n + 1; i++) { const x = q[0] + (i - n / 2) * 5, h = 10 + n * 6 + ((i * 7 + j * 3) % 9); strand(L, [[x, q[1]], [x + (i & 1 ? 3 : -2), q[1] - h * 0.4], [x + (i & 1 ? -1 : 2), q[1] - h * 0.75], [x + (i & 1 ? 2 : -3), q[1] - h]]); } });
  if (p.drop) st.part((L) => { const q = P([[18, -30], [22, -12], [24, -3]][p.drop - 1]), g = cup(); if (p.drop < 3) L.blit(g, R(q[0]) - 3, R(q[1]) - 7); else { fallen(L, q); } });
  if (name === 'transfuse' && p.col === 6) st.part((L) => { const c = P([p.hip[0], 0]); gout(L, c[0], c[1] + 2, 13, 5, 4, false); beads(L, [c[0], c[1] - 30], 8, 6, 20); });
  st.aim(tip);
  return st.done({ body, keep: (c) => GLOW.has(c), anch });
}
// the chalice on its side, what was in it run out before it
function fallen(L, q) {
  const x = R(q[0]), y = R(q[1]);
  L.rect(x, y - 5, 2, 6, GOLD[3]); L.rect(x + 2, y - 3, 3, 2, GOLD[3]); L.poly([[x + 5, y - 6], [x + 11, y - 7], [x + 11, y + 1], [x + 5, y]], GOLD[3]); L.rect(x + 5, y - 6, 6, 1, GOLD[5]); L.rect(x + 10, y - 5, 1, 5, BLOOD[1]); L.rect(x, y - 5, 2, 1, GOLD[5]); L.rect(x + 5, y, 6, 1, GOLD[2]);
}
// the end of him: the coat a low heap, white hand out of it, the chalice on its side in what it spilled
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [9, 8, 7, 7][k];
  st.under((L) => { const c = P([14, 0]); gout(L, c[0], c[1] + 2, [14, 19, 23, 25][k], 5, 2, false); });
  st.part((L) => {
    const m = sculpt(L, [[-20, -1], [-18, -h * 0.5], [-11, -h], [-2, -h * 0.9], [6, -h * 0.55], [11, -3], [13, -1]].map(P), COAT, { bevel: 3, base: 0.54, contrast: 0.62 });
    inlay(L, m, (M) => { M.poly([[-4, -h * 0.85], [4, -h * 0.6], [8, -3], [1, -2]].map(P), VEST[3]); for (const x of [-1, 3]) { const q = P([x, -h * 0.5]); M.rect(R(q[0]), R(q[1]), 2, 2, GOLD[4]); } });
    for (const [x, y] of [[-14, -h * 0.6], [-8, -h * 0.4]]) { const q = P([x, y]); L.rect(R(q[0]), R(q[1]), 4, 1, COAT[0]); L.rect(R(q[0]) + 1, R(q[1]) + 1, 4, 1, COAT[4]); }
    const b = P([-24, -1]); L.blit(mk('boot0', BOOT, SP(BLK)), R(b[0]) - 6, R(b[1]) - 3, { flip: true });
  }, { sep: COAT[0] });
  st.part((L) => { const q = P([-13, -h + 1]), g = head('down', 0, 1); L.blit(g, R(q[0]) - 8, R(q[1]) - 6); }, { sep: BLK[0] });
  st.part((L) => { const q = P([12, -2]); L.blit(mk('open0p', OPEN, SP([SKIN[2], SKIN[3], SKIN[4], SKIN[5], SKIN[5], SKIN[5]])), R(q[0]) - 2, R(q[1]) - 5); fallen(L, P([19, -1])); });
  if (k < 3) st.part((L) => { const q = P([4, -h]); strand(L, [[q[0], q[1]], [q[0] + 2, q[1] - 8 + k * 2], [q[0] - 1, q[1] - 15 + k * 4]]); });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { tailN: [-16, -4], tailF: [-12, -5], jabot: [-6, -5], rosary: [6, -3] } });
}

// ---------------------------------------------------------------- his missiles
// thorns that stand up out of the floor and sink (the runner's, and the tall ones out of the pool); the pool; the stream
function rise(w, h, base, heights) {
  return heights.map((k, i) => { const im = new Img(w, h); thorns(im, h - 2, base.map(([x, t, ln], n) => [x, t * k * (0.8 + ((n + i) & 1) * 0.3), ln])); if (k > 0.5) { im.rect(2, h - 3, w - 4, 1, BLOOD[2]); im.rect(4, h - 3, w - 9, 1, HOT[4]); } im.outline(BLOOD[0]); return { img: im, ox: w >> 1, oy: h - 2 }; });
}
function pools() { return [0, 1, 2].map((i) => { const im = new Img(52, 12); gout(im, 26, 9, [9, 16, 22][i], 5, 3 + i, false); im.outline(BLOOD[0]); return { img: im, ox: 26, oy: 8 }; }); }
function streams() { return [0, 1, 2].map((i) => { const im = new Img(30, 24); gout(im, 17, 18, 6, 12, 4 + i, false); strand(im, [[3, 4 + i * 2], [9, 8], [14, 11]], false); im.outline(BLOOD[0]); return { img: im, ox: 17, oy: 12 }; }); }
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 5: 'cut', 6: 'spikes' } }),
      castPool: C('castPool', 14, [3, 3, 4, 9, 9, 4, 6, 6, 4, 4, 4, 4, 4, 4], { ev: { 5: 'pool' } }),
      transfuse: C('transfuse', 9, [3, 4, 4, 6, 5, 5, 5, 12, 12]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: {
      spike: rise(26, 26, [[5, 12, -1], [10, 21, 1], [15, 16, -1], [20, 11, 2]], [0.25, 0.7, 1, 1, 0.5]),
      geyser: rise(44, 50, [[6, 22, -2], [12, 38, 1], [18, 46, -1], [24, 40, 2], [30, 44, -1], [37, 24, 2]], [0.3, 0.75, 1, 1, 0.9, 0.5]),
      pool: pools(), stream: streams(),
    },
  };
}

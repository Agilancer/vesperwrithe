// The Butler (the Household), remade from scratch on the Household's shared body (_body.mjs): a very tall, gaunt old man
// who never stopped serving, and looks down a long nose at whoever comes in. A bald crown, silver side-whiskers cut
// short at the ear, a heavy lid; a full white stock; a black tailcoat edged in silver cut away over a waistcoat striped in old gold;
// black satin breeches, silver stockings, long buckled shoes. The far hand carries a silver salver on its fingertips with
// a tower of plates on it; a damask cloth lies over the near forearm. He faces right, soles on y = 0. The coat's two
// tails and the cloth are run through each clip (hang() in _body.mjs), so they lag and settle.
import { clip, joint, sculpt, smear, ikp, add, dir, mix, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { T, walkFeet, plankHip, figure, neckOf, hang, sheet, surface, swept, swivel } from './_body.mjs';
import { ribbon } from '../../../rig.mjs';

const K = { w: 8, h: 56 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV, PHOBOS: PH, ARMS } = PAL;
const g = PH.grey, BLACK = [ARMS.ebony[0], g[0], g[1], g[1], g[2], g[3]], GILT = ENV.bronze, SILVER = PH.plate, WHITE = PH.bone, SKIN = D.skin, PORC = G.porcelain;
const down = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
const BLACK_F = down(BLACK), WHITE_F = down(WHITE), HOSE = [WHITE[1], WHITE[2], WHITE[3], WHITE[4], WHITE[5]], HOSE_F = [WHITE[0], WHITE[1], WHITE[2], WHITE[3], WHITE[3]];
const TL = 20.4;

// ---------------------------------------------------------------- his head, by hand, at each tilt it is seen at
const HP = { k: BLACK[0], S: SKIN[5], s: SKIN[4], d: SKIN[3], D: SKIN[2], e: SKIN[1], H: WHITE[4], h: WHITE[3], g: WHITE[2], u: WHITE[1], i: WHITE[5], E: INK, W: WHITE[5], w: WHITE[4], v: WHITE[3], b: BLACK[2], B: BLACK[4] };
const face = (rows, piv, tilt) => ({ g: grid(rows, HP), piv, tilt });
const HEADS = {
  // level: his eye down his nose at you; and the lid come down over it
  calm: face(`
....sSSSS.....
..dsSSSSSSS...
.ddssSSSSSSS..
.uddsSSSSSSSS.
ghudssSSssHHH.
HHhuddsSshhDDe
gHHgudssDiES..
uhhgudsssddSS.
.gHHgudSSssdSSS
..uhgudSSSsddSS
....eDddsssdDd.
....eDddsdeeD..
.vw.eDddddsSSs.
.wWWveDDdssSSW.
.vwWWWvvvwWWw..
..vwwWWWWWWv...`, [6, 15], 0),
  shut: face(`
....sSSSS.....
..dsSSSSSSS...
.ddssSSSSSSS..
.uddsSSSSSSSS.
ghudssSSssSSS.
HHhuddsSsHHHHd
gHHgudssdDDD..
uhhgudsssddSS.
.gHHgudSSssdSSS
..uhgudSSSsddSS
....eDddsssdDd.
....eDddsdeeD..
.vw.eDddddsSSs.
.wWWveDDdssSSW.
.vwWWWvvvwWWw..
..vwwWWWWWWv...`, [6, 15], 0),
  // his chin lifted: something here is not as it should be
  up: face(`
....SSSSSS.....
..sSSSSSSSSS...
.dsSSSSSSSHHd..
.ddsSSSSSshDDe.
uddssSSSsDiES..
uudddsssSsddSSS
ghuudddssssddSS
HHHguuddsSSsdDd
uhHHguddddsdee.
.uhHgudDddddSS.
..uguuDDdddsSSS
....ueDDdddsSW.
.....eeDDdddWW.
...wWWWveDWWW..
...vwWWWWWWv...
....vvwwwv.....`, [8, 15], 20),
  // thrown back, the eye screwed shut and the jaw dropped
  cry: face(`
....SSSSSS.....
..sSSSSSSSSS...
.dsSSSSSSSSHd..
.ddsSSSSSsHHDe.
uddssSSSssdDD..
uudddsssSssdSSS
ghuudddssssddSS
HHHguuddsSseDd.
uhHHgudddseee..
.uhHgudDdddeeSS
..uguuDDdddddSS
....ueDDddddSS.
.....eeDDDdddW.
...wWWWveDWWW..
...vwWWWWWWv...
....vvwwwv.....`, [8, 15], 20),
  // his weight behind it, the brow down
  down: face(`
....dssSSS.....
...uddsSSSSS...
..ghudssSSSSS..
..HHhdssSSSSSS.
..HHHudsSSSSSS.
..hhgudsSSsHHH.
..gHgudsssDDDe.
..hHHuddsDiES..
..uhHgudsSddSS.
...uhgudSSsdSSS
.ww..uDdsSssdSS
wWWv.eDddddedD.
vWWWveDdddeeD..
.wWWvDDddssSS..
...WWveDDdSSs..
.....WWWWWWv...
.......ww......`, [4, 14], -20),
  // bowed right down: the crown first
  bow: face(`
......dddss.....
....uudssSSSS...
...ghudssSSSSS..
...HHhudsSSSSSS.
..ghHgudsSSSSSSS
..hHHuddsSSSSSSS
..gHHHudssSSSSSS
.wwuHHgudsssSSHH
vWWwuHgudssDDHHh
wWWWvuudsSSsDDDe
wwWWveDddSSsdSS.
.wWWWveDdssddSS.
..WWWveDdeeddSSS
...WWveDdddDdSS.
....WWWwudSSdD..
......wWWwSS....`, [3, 12], -48),
  // going over backward, not a hair of him put out
  fall: face(`
......SSSS......
...sSSSSSSHH....
..SSSSSSSHDDe...
.SSSSSSSshDdSS..
.SSSSSSssdDSSSS.
.sSSSSSSssddsSSS
ddsssSSSssSsdDDd
dddddsssSSddeee.
uuuuuudddduddeSS
.uhHHguudddddsSS
..gHHhgudddddSSW
...uhHguDDddddWW
.....uuveeDDdWWW
.......vwweeWWv.
........vWWWWv..
.........vwwv...`, [13, 13], 48),
  // on his back, his nose in the air
  floor: face(`
..........S.....
........SSSd....
...sHHd.SSSdee..
..SSHDDdSSSdeeSS
.SSSHhDdssSddeSW
.SSSShdssSSsddWW
SSSSSSsSSssdddvW
SSSSSSSSSssddDvW
SSSSSSsssdddDDeW
sSSSssdddddDDeWW
dssssduuddDDevWw
.ddddugHgudevWWw
..uuugHHhguvWWWv
...uhHHHhgu.wwv.
....gHHhgu......`, [15, 9], 90),
};

// ---------------------------------------------------------------- what he carries
const ell = (c, a, b, th, n = 20) => Array.from({ length: n }, (_, i) => { const u = (i / n) * Math.PI * 2, x = Math.cos(u) * a, y = Math.sin(u) * b; return [c[0] + x * Math.cos(th) + y * Math.sin(th), c[1] - x * Math.sin(th) + y * Math.cos(th)]; });
// the salver: seen from its edge a thin bright bar with a turned rim; turned to us, a wide silver face
function salver(L, c, th, b, a = 10.5) {
  if (b < 2.6) {
    const u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)], at = (s, t) => [c[0] + u[0] * s + n[0] * t, c[1] + u[1] * s + n[1] * t];
    for (let s = -a; s <= a; s += 0.5) for (const [t, i] of Math.abs(s) > a - 1.6 ? [[1, 6], [0, 5]] : [[0.4, Math.abs(s + 3) < 2.5 ? 6 : 5], [-0.6, 4], [-1.6, Math.abs(s) < a - 4 ? 3 : 0]]) if (i) { const q = at(s, t); L.px(R(q[0]), R(q[1]), SILVER[i]); }
    return;
  }
  const m = sculpt(L, ell(c, a, b, th, 28), SILVER, { bevel: 2, base: 0.62, contrast: 0.7 });
  for (const q of ell(c, a - 2.6, b - 2.4, th, 60)) { const x = R(q[0]), y = R(q[1]); if (m.a(x, y)) L.px(x, y, q[1] + (q[0] - c[0]) * 0.3 < c[1] ? SILVER[3] : SILVER[6]); }
}
// one plate, edge on: its centre in frame pixels, the way it lies (th), its half-width
function plate(L, c, th, hw = 4.5) {
  const u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)], at = (s, t) => [c[0] + u[0] * s + n[0] * t, c[1] + u[1] * s + n[1] * t];
  L.poly([at(-hw, 1), at(hw, 1), at(hw - 1.4, -1), at(-hw + 1.4, -1)], (x, y) => { const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], t = dx * n[0] + dy * n[1], s = dx * u[0] + dy * u[1]; return t > 0 ? (s < 1 ? PORC[5] : PORC[4]) : PORC[2]; });
}
// one plate seen full face: a white round, its rim turned
function facePlate(L, c, b = 4.6, a = 5.4) {
  L.poly(ell(c, a, b, 0.2), (x, y) => (x + y - c[0] - c[1] > 4.4 ? PORC[3] : PORC[5])); for (const q of ell(c, a - 2.2, b - 2, 0.2, 26)) L.px(R(q[0] - 0.5), R(q[1] - 0.5), q[1] < c[1] ? PORC[3] : PORC[4]);
}
// the tower on whatever carries it: n plates, each a little out of line (sway: how far the topmost has gone over)
function tower(L, c, p, th = 0) { for (let i = 0; i < p.n; i++) { const up = 2 + i * 2 + (p.hop || 0) * (i + 1) * 0.5, sl = (p.jig || 0) * ((i & 1) * 2 - 1) * (i / 4) + (p.sway || 0) * Math.pow(i / 4, 1.4); plate(L, [c[0] - Math.sin(th) * up + sl, c[1] - Math.cos(th) * up], th); } }

// ---------------------------------------------------------------- the coat, its tails, the cloth on his arm
const armOf = (p) => { const S = neckOf(p, TL).S, H = p.nearW || (p.nearT ? neckOf(p, TL).at(p.nearT[0], p.nearT[1]) : add(S, p.near)); return { S, H, E: ikp(S, H, 10.5, 10.5, p.bendN ?? 1).mid }; };
const threads = (thr) => surface(Array.from({ length: thr[0].length }, (_, k) => thr.map((t) => t[k])));
const TAILS = 4, tailTops = (p, k) => { const { at } = neckOf(p, TL); return Array.from({ length: TAILS }, (_, i) => at(1.6 - k * 0.6, -5.2 + k * 2.2 + i * 1.5)); };
function tail(L, c, thr, k) {
  const at = threads(thr), Bk = k ? BLACK : BLACK_F, n = thr[0].length;
  sheet(L, (u, v) => { const q = at(u, v); return c.P([q[0] - v * (5.4 - u * 3 - k), q[1]]); }, (u, v) => {
    const cut = 1 - 0.1 * u; if (v > cut) return 0;                                                   // cut on the slant
    if (u < 0.12 || v > cut - 0.045) return k ? SILVER[4] : v > cut - 0.045 ? SILVER[3] : BLACK[4];           // the lace down its edge and round its foot
    return Bk[u < 0.4 ? 4 : u < 0.7 ? 2 : 1];
  }, { nu: 30, nv: 100 });
}
// it lies over his forearm; raise the hand and it slides down into the crook of the elbow, drop the hand and it slides to the wrist
const napTops = (p) => { const { E, H } = armOf(p), d = H[1] - E[1]; return d < -4 ? [-2.7, -0.9, 0.9, 2.7].map((x) => add(E, [x + 0.6, -0.6])) : d > 8 ? [-2.4, -0.8, 0.8, 2.4].map((x) => add(mix(E, H, 0.7), [x, 0])) : [0.02, 0.22, 0.42, 0.62].map((t) => add(mix(E, H, t), [0, -1])); };
function napkin(L, c, thr) {
  // flung out along one line it is still a cloth: held open across the way it streams
  const m = thr.length - 1, e = thr[0].length - 1, a0 = mix(thr[0][0], thr[m][0], 0.5), a1 = mix(thr[0][e], thr[m][e], 0.5), l = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) || 1, nx = -(a1[1] - a0[1]) / l, ny = (a1[0] - a0[0]) / l, w = (thr[m][0][0] - thr[0][0][0]) * nx + (thr[m][0][1] - thr[0][0][1]) * ny, more = Math.abs(w) < 6.4 ? (w < 0 ? -1 : 1) * (6.4 - Math.abs(w)) : 0;
  const at0 = threads(thr), at = (u, v) => { const q = at0(u, v), d = (u - 0.5) * more; return [q[0] + nx * d, q[1] + ny * d]; };
  sheet(L, (u, v) => c.P(at(u, v)), (u, v) => {
    const hem = 0.78 + 0.22 * (1 - Math.abs(u - 0.7) * 1.4); if (v > hem) return 0;
    if (v > hem - 0.17 && v < hem - 0.08) return GILT[4];
    const f = Math.cos((u * 2.1 + v * 0.22 + 0.1) * Math.PI * 2); return WHITE[f > 0.2 ? 5 : f > -0.55 ? 4 : 3];
  }, { nu: 40, nv: 60 });
}
const shoeOf = (Rp, far) => (L, q, up, f, turn = 0) => {   // long, narrow, a low heel, a big square silver buckle
  const V = swivel(q, turn), m = sculpt(L, [V(-2.6, -1.6), V(1.8, -2), V(4, 0.2), V(7.4, 1.8), V(8.4, 3.2), V(8, 4), V(1.6, 4), V(1, 3.2), V(-0.4, 3.2), V(-0.6, 4), V(-2.8, 4)], Rp, { bevel: 1.4, base: 0.4, contrast: 0.8 });
  const b = V(2, -0.6).map(R); if (m.a(b[0], b[1])) { L.rect(b[0], b[1], 2, 2, SILVER[far ? 3 : 5]); L.px(b[0], b[1], SILVER[far ? 4 : 6]); }
};
const kneeBand = (far) => (L, kn) => { const x = R(kn[0]), y = R(kn[1]); L.rect(x - 2, y - 1, 5, 2, BLACK[far ? 1 : 2]); L.rect(x + 1, y - 1, 2, 2, SILVER[far ? 3 : 5]); };

// his gloves, finger by finger: loose, closed on something, or held flat with the tips up under a load
let NOW = {};
const glove = (Rp) => (L, J, how) => {
  if (how === 'flat') { const h = J.at(0, 0).map(R); L.rect(h[0] - 2, h[1] - 1, 5, 3, Rp[4]); L.rect(h[0] - 2, h[1] + 1, 5, 1, Rp[2]); for (const x of [-3, -1, 1, 3]) L.rect(h[0] + x, h[1] - 3, 1, 3, Rp[x === 3 ? 4 : 5]); for (const x of [-2, 0, 2]) L.rect(h[0] + x, h[1] - 2, 1, 1, Rp[2]); return; }
  if (how === 'fist') { L.poly(J.pts([[-1.6, -2.2], [2, -2.4], [3, -1], [3, 1.4], [2, 2.4], [-1.6, 2]]), Rp[4]); for (const t of [-1.4, 0, 1.4]) { const a = J.at(2.4, t).map(R), b = J.at(0.6, t).map(R); L.px(a[0], a[1], Rp[5]); L.px(b[0], b[1], Rp[2]); } return; }
  L.poly(J.pts([[-1.6, -2], [1.6, -2.4], [2.2, 2], [-1.6, 2]]), Rp[4]);
  for (const [t, e] of [[-1.8, 4], [-0.6, 5], [0.6, 5], [1.8, 4]]) { const a = J.at(1.4, t).map(R), b = J.at(e, t).map(R); L.line(a[0], a[1], b[0], b[1], Rp[t < 0 ? 5 : t < 1 ? 3 : 4]); }
  const a = J.at(-0.4, -2.4).map(R); L.rect(a[0], a[1], 2, 1, Rp[5]);
};

const LOOK = {
  torso: TL, sep: BLACK[0], headSep: BLACK[0],
  armN: { coat: BLACK, cuff: WHITE, hand: (L, J) => glove(WHITE)(L, J, NOW.handN), w: [3.4, 3, 3, 3], capR: 0.94 },
  armF: { coat: BLACK_F, cuff: WHITE_F, hand: (L, J) => glove(WHITE_F)(L, J, NOW.handF), w: [3.2, 2.8, 2.8, 2.8] },
  legN: { ramp: BLACK, shin: HOSE, shoe: BLACK, bend: -1, base: 0.42, crease: false, w: [4, 3.3, 2.3, 1.6], calf: 0.42, knee: kneeBand(0), foot: shoeOf(BLACK, 0) },
  legF: { ramp: BLACK_F, shin: HOSE_F, shoe: BLACK, bend: -1, base: 0.4, crease: false, w: [4, 3.3, 2.3, 1.6], calf: 0.42, knee: kneeBand(1), foot: shoeOf(BLACK_F, 1) },
  back(c) { c.st.part((L) => tail(L, c, c.p.tailF, 0), { sep: BLACK[0] }); },
  farHand(L, J, c) {
    if (c.p.sv && !c.p.svFront) { const s = c.P(svOf(c)); if (c.p.n && !c.p.towerN) tower(L, s, c.p, c.p.sv.th || 0); salver(L, s, c.p.sv.th || 0, c.p.sv.b || 1.6); }
  },
  mid(c) { c.st.part((L) => tail(L, c, c.p.tailN, 1), { sep: BLACK[0] }); },
  trunk(L, JT, c) {
    const wc = (s) => (s > 12 ? 0.2 : s > 3 ? -1.2 + (s - 3) * 0.15 : -2.2 + (s + 3) * 0.16);   // the front edge of the coat
    const m = sculpt(L, JT.pts([[-1.6, -4.2], [6, -4], [13, -5], [18, -4.6], [20.6, -2.4], [20.4, 2], [17.4, 4.6], [11, 4.8], [5, 4.4], [1, 4.8], [-3.6, 4.4], [-3.8, 1.4], [-2, -0.6]]), BLACK, { bevel: 2.4, base: 0.4, contrast: 0.75,
      fn(x, y, v) { const [s, t] = JT.st(x, y), e = wc(s); if (s > 17.5 || t < e - 0.6) return v; if (t < e + 0.5) return { c: SILVER[s > 12 ? 5 : 4] };   // silver lace down its edge
        const k = Math.floor((t - e - 0.5) / 1.02); return { c: GILT[(k & 1 ? 2 : 5) + (v < 0.3 ? -1 : 0)] }; } });   // the waistcoat, striped
    for (const s of [2, 5.4, 8.8]) { const q = JT.at(s, 3.4).map(R); if (m.a(q[0], q[1])) L.rect(q[0], q[1], 1, 1, SILVER[6]); }
    { const a = JT.at(16, -1.4).map(R), b = JT.at(8, -0.8).map(R); L.line(a[0], a[1], b[0], b[1], BLACK[4]); }   // the lapel's fold
    if (c.p.lean > -60) for (let s = -1; s <= 18; s += 0.5) { if (((s + 1) % 7) > 4.6) continue; for (let t = -8; t < 0; t += 0.5) { const q = JT.at(s, t).map(R); if (m.a(q[0], q[1])) { L.px(q[0], q[1], BLACK[5]); break; } } }   // the light along his back, broken, from the shoulder to the tails
    // the stock: wound high about his throat, its fall before him in two folds
    const w = sculpt(L, JT.pts([[22, -3.4], [22.4, 3], [20.4, 5], [17.6, 6.4], [13.8, 6.6], [12.4, 5.2], [13.6, 3], [17, 0.2], [18.6, -3.2]]), WHITE, { bevel: 1.6, base: 0.82, contrast: 0.5 });
    for (const [s0, t0, s1, t1, i] of [[19.8, -1.6, 19.4, 4, 3], [17.6, 2, 14, 3.8, 3]]) { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); if (w.a(b[0], b[1])) L.line(a[0], a[1], b[0], b[1], WHITE[i]); }
    { const a = JT.at(20.8, -3.4), b = JT.at(17, -4.6); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), SILVER[4]); }   // the lace on his collar
  },
  head(L, N, c) { const h = HEADS[c.p.hd]; c.st.stamp(L, h.g, h.piv, add(N, c.p.nod || [0, 0])); },
  nearHand(L, J, c) {
    // the turned-back cuff: black, laced in silver, two buttons
    const q = sculpt(L, J.pts([[-6.4, -2.4], [-2.6, -2.8], [-2.6, 2.8], [-6.4, 2.4]]), BLACK, { bevel: 1.2, base: 0.5, contrast: 0.6 }); const a = J.at(-2.8, -2.4).map(R), b = J.at(-2.8, 2.4).map(R); L.line(a[0], a[1], b[0], b[1], SILVER[5]);
    if (c.p.laid) {   // ... and he is laid out with it over his middle
      const n = sculpt(L, c.JT.pts([[1.4, 2], [2, 5.4], [4, 6.6], [9, 6.4], [11, 5.2], [11.4, 1.6], [9.6, -1.6], [6, -0.8], [3, -2]]), WHITE, { bevel: 1.4, base: 0.8, contrast: 0.5 }); for (const [a, b] of [[4.4, 3.6], [7.6, 8.2]]) { const u = c.JT.at(a, 5).map(R), v = c.JT.at(b, -0.4).map(R); if (n.a(v[0], v[1])) L.line(u[0], u[1], v[0], v[1], WHITE[3]); }
    } else if (c.p.napN) {
      if (c.TN[1] - c.SN[1] > 2) for (let y = R(c.P(c.SN)[1]) - 1, e = R(c.P(armOf(c.p).E)[1]) - 1, n = 0; y <= e; y++, n++) { if (n % 6 === 4) continue; const x0 = R(Math.min(c.P(c.SN)[0], c.P(armOf(c.p).E)[0])) - 7; for (let x = x0; x < x0 + 9; x++) if (L.a(x, y)) { L.px(x, y, BLACK[5]); break; } }   // his arm hangs over his back: the broken light runs on down it
      napkin(L, c, c.p.napN);
      if (c.p.handN === 'open') {   // the glove out from under the cloth: its shadow between the two, a thumb, and three fingers with a dark break either side of the middle one
        for (let t = -2.8; t <= 3; t += 0.5) { const q = J.at(-1.8, t).map(R); L.px(q[0], q[1], WHITE[1]); }
        L.poly(J.pts([[-1, -2.6], [2, -2.8], [2.4, 2.6], [-1, 2.6]]), WHITE[4]); for (const [t, e, i] of [[-2, 5.4, 5], [-1, 4.8, 1], [0, 5.8, 5], [1, 4.6, 1], [2, 4.8, 4]]) { const u = J.at(i === 1 ? 1.8 : 1, t).map(R), v = J.at(e, t).map(R); L.line(u[0], u[1], v[0], v[1], WHITE[i]); }
        const u = J.at(0, -3).map(R), v = J.at(2.6, -3).map(R); L.line(u[0], u[1], v[0], v[1], WHITE[5]);
      }
    }
    if (c.p.held) { facePlate(L, c.P(add(c.TN, c.p.held)), c.p.heldB || 4.6); const h = c.P(c.TN).map(R); L.rect(h[0] - 1, h[1] - 2, 2, 2, WHITE[4]); }   // his thumb over its rim
    if (c.p.towerN) { const h = c.P(c.TN).map(R); tower(L, [h[0], h[1] - 1], c.p); }   // the plates on the flat of his hand
  },
  front(c) {
    if (c.p.svFront) c.st.part((L) => { const s = c.P(svOf(c)); glove(WHITE_F)(L, joint(c.P(c.TF), 0, 90), 'flat'); tower(L, s, c.p); salver(L, s, 0, 1.6); }, { sep: BLACK[0] });   // drawn in before his belt
    if (c.p.shield) c.st.part((L) => { const [x, y, a, b, th] = c.p.shield; salver(L, c.P([x, y]), th || 0, b, a); }, { sep: SILVER[0] });   // ... or full face between you, a shield
  },
};
const svOf = (c) => add(c.TF, [(c.p.sv.dx || 0) + 1, -4.6]);

// ---------------------------------------------------------------- how he stands and moves
const base = () => ({ hip: [-1, -32], lean: -4, near: [9, 11], far: [17.5, -1], bendN: 1, bendF: 1, feet: [4, 0, -4, 0], hd: 'calm', nod: [0, 0], turn: -1.4, sv: { th: 0, b: 1.6 }, n: 5, nap: 1, jig: 0, sway: 0, hop: 0, handN: 'open', handF: 'flat' });
const STRIDE = 2.88, BACK = 3.2;   // 0.32 px a tick on, over keys of 9; 0.8 px a tick back, over keys of 4 (src/foes/redo/butler.js)
const D_ = { throw: [3, 4, 5, 5, 5, 5, 3, 3, 3, 4], serve: [3, 4, 6, 6, 6, 3, 5, 5, 4], lash: [3, 4, 7, 7, 7, 3, 3, 4, 5, 5, 4], salver: [3, 7, 7, 7, 7, 4, 3, 6, 6, 5], hurt: [3, 4, 4, 5, 4], death: [5, 4, 4, 4, 4, 5, 6, 6, 7, 17] };
function poseOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // he breathes through his nose, the plates settle a moment after him; and he finds something wanting
    const b = k([0, 0.4, 1, 1.6, 1.6, 1.2, 0.6, 0]); p.hip = [-1, -32 + k([0, 0, 0, 1, 1, 1, 0, 0])]; p.lean = -3 - b * 1.8; p.near = [9 - b * 0.4, 11 - b]; p.far = [17.5 + b * 0.5, -1 - b]; p.turn = -1.4 - b * 0.4;
    p.hd = k(['calm', 'calm', 'calm', 'up', 'up', 'up', 'shut', 'calm']); p.jig = k([0.6, 0, 0.6, 1.2, -0.8, 0.8, -1.2, 0]); p.sway = k([0, 0, -0.4, -1, -0.6, 0.4, 1, 0.6]);
  } else if (name === 'walk') {   // level and unhurried: the shoulders turn against the hips, the tower follows a step behind
    const tw = k([-1.6, -1.2, 0, 1.2, 1.6, 1.2, 0, -1.2]), d = k([1, 2, 1, 0, 1, 2, 1, 0]); p.hip = [-1, -32.4 + d * 0.8]; p.lean = -2 + k([1, 0, -2, -1, 1, 0, -2, -1]); p.feet = walkFeet(j, STRIDE, 1.6, -1.6, 1.4); p.turnN = k([10, 0, 0, 0, -16, -34, -10, 14]); p.turnF = k([-16, -34, -10, 14, 10, 0, 0, 0]);
    p.turn = -1.4 + tw; p.near = [8 + tw * 1.4, 11 - k([0, 1, 0, 0, 0, 1, 0, 0])]; p.far = [17.5 - tw * 0.6, -1 + k([1, 0, 0, -1, 1, 0, 0, -1])]; p.nod = [k([0, 0, 1, 0, 0, 0, 1, 0]), k([0, 1, 0, 0, 0, 1, 0, 0])]; p.sway = k([1.2, 1.6, 0.4, -1, -1.4, -0.4, 0.8, 0.4]); p.jig = k([1, -0.8, 0.6, -0.4, 1, -0.8, 0.6, -0.4]);
  } else if (name === 'back') {   // giving ground: back on his heels, the salver drawn in out of harm's way
    const q = 7 - j, tw = k([1.2, 1.6, 1.2, 0, -1.2, -1.6, -1.2, 0]); p.hip = [-2, -31 + k([0, 1, 1, 0, 0, 1, 1, 0])]; p.lean = -9 + k([0, 1, 2, 1, 0, 1, 2, 1]); p.feet = walkFeet(q, BACK, 1.6, -1.6, 1.2); p.turnN = T([10, 0, 0, 0, -10, -24, -6, 14], q); p.turnF = T([-10, -24, -6, 14, 10, 0, 0, 0], q);
    p.turn = -1.4 + tw * 0.8; p.near = [10 + tw, 6]; p.far = [14, -2 + k([0, 1, 0, 0, 0, 1, 0, 0])]; p.hd = 'up'; p.sway = k([2, 2.6, 2, 1.6, 2, 2.6, 2, 1.6]); p.jig = k([1, -1, 1, -1, 1, -1, 1, -1]);
  } else if (name === 'throw') {   // a plate off the top of the tower, cocked behind his head, his weight back (held); and flicked flat
    p.lean = k([2, -2, -9, -12, -13, -15, 13, 16, 8, -1]); p.hip = k([[0, -32], [-1, -32], [-3, -31], [-4, -31], [-4, -31], [-4.6, -31], [4, -30], [5, -29], [2, -31], [0, -32]]); p.turn = k([0, -1.4, -3, -3.4, -3.4, -3.6, 1.6, 2, 0, -1.4]);
    p.near = k([[17, -9], [12, -17], [-13, -14], [-15, -14], [-15.4, -13.6], [-16, -13], [20, -3], [17, 9], [10, 13], [9, 11]]); p.bendN = j >= 1 && j <= 5 ? -1 : 1; p.far = k([[13, -1], [15, 0], [18, 2], [18.6, 1.6], [18.4, 2], [18, 2], [18, 6], [18, 7], [18, 2], [17.5, -1]]);
    p.n = j >= 1 ? 4 : 5; p.held = k([0, [1, -4], [-3, -4], [-3.4, -4], [-3.4, -4], [-3.6, -4], 0, 0, 0, 0]); p.heldB = k([0, 1.8, 4.6, 5, 5, 5, 0, 0, 0, 0]); p.handN = p.held ? 'fist' : 'open';
    p.feet = k([[5, 0, -4, 0], [5, 0, -4, 0], [8, 0, -7, 0], [9, 1, -7, 0], [9, 1, -7, 0], [9, 2, -7, 0], [13, 0, -8, 0], [13, 0, -8, 0], [9, 0, -5, 0], [5, 0, -4, 0]]); p.turnN = k([0, 0, 0, 16, 16, 20, 0, 0, 0, 0]); p.turnF = k([0, 0, 0, 0, 0, 0, -24, -30, 0, 0]);
    p.hd = k(['up', 'up', 'calm', 'calm', 'calm', 'calm', 'down', 'down', 'shut', 'calm']); p.sway = k([0, 1, 1.6, 1, 1.6, 1, -2.4, -1.4, 1.4, 0.4]); p.jig = k([0, 1.2, -0.8, 0.8, -0.8, 0.8, 1.2, -1, 0.8, 0]); p.aim = [24, -48];
  } else if (name === 'serve') {   // gathered over his back foot, the salver drawn in to his belt (held); and its rim driven out, not a plate stirred
    p.far = k([[13, 3], [8, 11], [6, 14], [5.4, 14], [5, 14], [19.4, 6], [20, 7], [17, 3], [17.5, -1]]); p.lean = k([-6, -10, -13, -15, -17, 20, 23, 9, -3]); p.hip = k([[-2, -31], [-4, -29], [-5, -28], [-5, -28], [-6, -28], [5, -28], [6, -27], [3, -30], [0, -32]]); p.svFront = j <= 4;
    p.near = k([[2, 14], [-9, 8], [-14, 1], [-15, 0], [-15, -1], [-13, 6], [-14, 7], [-4, 14], [8, 11]]); p.bendN = k([1, 1, -1, -1, -1, 1, 1, 1, 1]); p.turn = k([-1.4, -2.4, -3, -3, -3, 2, 2.4, 0, -1.4]);
    p.feet = k([[5, 0, -4, 0], [7, 0, -7, 0], [8, 1, -8, 0], [8, 2, -8, 0], [8, 2, -8, 0], [15, 0, -9, 0], [16, 0, -9, 0], [10, 0, -6, 0], [5, 0, -4, 0]]); p.turnN = k([0, 0, 14, 18, 18, 0, 0, 0, 0]); p.turnF = k([0, 0, 0, 0, 0, -28, -30, 0, 0]);
    p.hd = k(['calm', 'calm', 'calm', 'calm', 'calm', 'down', 'down', 'shut', 'calm']); p.sway = k([0.6, 1.6, 0.6, -0.4, 0.4, -3, -1.6, 1.4, 0.4]); p.jig = k([0, 0.8, 0, 0.8, -0.8, 0, 0.8, -0.8, 0]);
  } else if (name === 'lash') {   // the cloth shaken out to its full length and swung back at arm's length, low (held); and cracked out along the floor
    p.near = k([[2, 15], [-9, 13], [-18, 5], [-19, 3], [-19, 2], [-4, -19], [19, 7], [19, 9], [15, 11], [8, 14], [9, 11]]); p.bendN = k([1, 1, 1, 1, 1, -1, 1, 1, 1, 1, 1]); p.lean = k([-2, 0, 6, 8, 9, -6, 20, 23, 14, 5, -2]); p.turn = k([-1.4, -2, -3.4, -3.8, -4, 0, 2.4, 2.6, 1, 0, -1.4]);
    p.hip = k([[-1, -32], [-2, -31], [-3, -28], [-3, -27], [-3, -27], [0, -30], [4, -28], [4, -27], [2, -30], [0, -31], [-1, -32]]); p.feet = k([[4, 0, -4, 0], [6, 0, -5, 0], [9, 0, -8, 0], [9, 0, -9, 0], [9, 0, -9, 0], [9, 3, -8, 0], [14, 0, -9, 0], [14, 0, -9, 0], [10, 0, -6, 0], [6, 0, -4, 0], [4, 0, -4, 0]]); p.turnN = k([0, 0, 0, 0, 0, 18, 0, 0, 0, 0, 0]); p.turnF = k([0, 0, 0, 0, 0, 0, -28, -30, 0, 0, 0]);
    p.far = k([[17, -1], [18, -3], [19, -5], [19, -6], [19, -6], [17, -4], [18, -9], [18, -8], [18, -5], [17, -2], [17.5, -1]]); p.hd = k(['calm', 'calm', 'down', 'down', 'down', 'up', 'down', 'down', 'down', 'calm', 'shut']); p.nap = j === 0 || j === 10 ? 1 : 0; p.sway = k([0, 0.8, 1.6, 0.8, 1.4, 2.4, -3, -1.6, 1.2, 0.6, 0]); p.jig = k([0, 0.8, -0.8, 0.8, -0.8, 0, 1, -1, 0.8, 0, 0]);
    p.run = k([0, [[0, 0], [-2, 7], [-1, 14], [-4, 20]], [[0, 0], [-4, 6], [-6, 15], [-11, 23], [-13, 31]], [[0, 0], [-5, 6], [-6, 14], [-10, 23], [-16, 32]], [[0, 0], [-4, 6], [-7, 15], [-9, 23], [-14, 32]],
      [[0, 0], [-9, -5], [-20, -3], [-29, 5], [-34, 16]], [[0, 0], [13, 3], [27, 9], [41, 7], [55, 11]], [[0, 0], [12, 6], [26, 7], [40, 12], [53, 12]], [[0, 0], [7, 9], [17, 17], [30, 18]], [[0, 0], [3, 8], [6, 15], [13, 19]], 0]); if (p.run) p.handN = 'fist';
  } else if (name === 'salver') {   // he whips the salver out from under the tower, catches the tower on his other hand, and holds the silver between you (held); then a bow that is a blow
    p.shield = k([0, [15, -44, 8, 10.6, 0], [15, -44, 9.6, 11.4, 0], [15, -44, 9.8, 11.4, 0], [15, -43, 9.6, 11.4, 0], [10, -33, 8, 5, -0.7], 0, 0, 0, 0]); p.sv = j === 0 ? { th: 0.3, b: 1.8 } : j >= 9 ? { th: 0, b: 1.6 } : j >= 6 ? { th: k([0, 0, 0, 0, 0, 0, 0.9, 0.8, 0.4, 0]), b: 2.4, dx: -4 } : null;
    p.far = k([[14, 2], [12, 5], [12, 5], [12, 5], [12, 6], [6, 14], [-15, 9], [-16, 8], [2, 14], [17.5, -1]]); p.near = k([[13, -9], [-10, -16], [-12, -16], [-12, -16], [-13, -15.4], [-10, -14], [-13, -12], [-14, -11.6], [-4, -16], [10, -4]]); p.bendN = j >= 1 && j <= 8 ? -1 : 1; p.bendF = j >= 6 && j <= 7 ? -1 : 1;
    p.lean = k([0, -6, -8, -9, -7, 14, 46, 50, 22, -2]); p.hip = k([[-1, -32], [-2, -31], [-3, -30], [-3, -30], [-3, -30], [0, -30], [3, -29], [3, -28], [1, -30], [-1, -32]]); p.turn = k([-1, -2.6, -3, -3, -3, 0, 1, 1, 0, -1.4]); p.towerN = j >= 1 && j <= 8; if (p.towerN) { p.handN = 'flat'; p.n = 5; }
    p.feet = k([[4, 0, -4, 0], [7, 0, -6, 0], [7, 0, -7, 0], [7, 0, -7, 0], [7, 0, -7, 0], [9, 0, -7, 0], [12, 0, -8, 0], [12, 0, -8, 0], [8, 0, -6, 0], [4, 0, -4, 0]]); p.turnF = k([0, 0, 0, 0, 0, 0, -22, -26, 0, 0]);
    p.hd = k(['up', 'calm', 'calm', 'calm', 'calm', 'down', 'bow', 'bow', 'down', 'shut']); p.sway = k([1, 2.6, -2.8, 2.2, -1.6, 3, -3, 2, -1, 0.6]); p.jig = k([0.6, -1, 1, -0.8, 0.8, 0.6, -0.8, 0.8, 0.6, 0]);
  } else if (name === 'ring') { const b = poseOf('salver', 2); b.ring = j; b.shield = [15 - T([2, 1, 0], j), -44, 9.6, 11.4, 0]; b.sway = T([4, 1, -2], j); b.lean = -11 + j; return b; }
  else if (name === 'hurt') {   // knocked off his dignity: the trunk thrown back, the jaw dropped, a foot off the floor, daylight between the plates
    p.hip = k([[-2, -31], [-5, -31], [-5, -30], [-3, -31], [-1, -32]]); p.lean = k([-14, -23, -20, -10, -5]); p.near = k([[7, 6], [-7, 10], [-9, 11], [2, 13], [8, 11]]); p.far = k([[17, -4], [15, -9], [16, -7], [17, -3], [17.5, -1]]); p.hop = k([1, 2.6, 1.8, 0.4, 0]); p.jig = k([1, 2, -2, 1.4, -0.6]); p.sway = k([1.6, 3.4, 3, -1.6, 0.6]);
    p.feet = k([[5, 2, -4, 0], [7, 6, -7, 0], [5, 2, -8, 0], [4, 0, -6, 0], [4, 0, -4, 0]]); p.turnN = k([10, 28, 14, 0, 0]); p.hd = k(['cry', 'cry', 'cry', 'shut', 'calm']); p.nap = 1; p.turn = -2.4;
  } else if (name === 'death') {   // he stiffens, the tower goes, and he falls back like a board: one body from first to last
    const th = k([5, 14, 36, 62, 81, 90, 86, 90, 90, 90]), q = plankHip(th, 31.6, -3); p.hip = [q[0], Math.min(q[1], k([-9, -9, -9, -9, -8, -5, -6.4, -5, -5, -5]))]; p.lean = -th; p.turnN = p.turnF = j ? th * 0.96 : 6; p.feet = [-2 + (th > 60 ? 1 : 0), k([0, 0, 0, 1, 2, 1, 2, 1, 1, 1]), -3 - (th > 60 ? 1 : 0), k([0, 0, 0, 2, 3, 2, 3, 2, 2, 2])];
    p.nearT = k([[4, 5], [6, 5.4], [6, 5.6], [6, 5.6], [6, 5.6], [6, 5.6], [6, 5.6], [6, 5.6], [6, 5.6], [6, 5.6]]); p.farT = k([[21, 15], [18, 17], [8, 13], [2, 6], [1, 5.4], [1, 5], [1, 5.6], [1, 5], [1, 5], [1, 5]]); p.sv = j ? null : { th: 0.24, b: 1.8 }; p.n = j ? 0 : 5; p.hop = 3; p.jig = 1.6; p.sway = 2; p.handF = 'open';
    p.hd = k(['cry', 'cry', 'fall', 'fall', 'fall', 'floor', 'floor', 'floor', 'floor', 'floor']); p.nod = [0, k([0, 0, 0, 0, 0, 0, -1, 0, 0, 0])]; p.wreck = j; p.turn = 0; p.laid = j >= 4;
  } else if (name === 'jump') { p.hip = [-1, k([-27, -34, -32])]; p.lean = k([8, -5, -1]); p.feet = k([[5, 0, -5, 0], [3, 5, -3, 3], [6, 3, -5, 7]]); p.turnN = k([0, -20, 14]); p.turnF = k([0, -34, -16]); p.far = k([[16, 2], [17, 0], [17, -5]]); p.hop = k([0, 0, 1.6]); p.jig = k([0.6, 0.4, 1.4]); p.hd = k(['down', 'up', 'calm']); p.sway = k([0, 1, -1.4]); }
  else if (name === 'land') { p.hip = [-1, k([-26, -30])]; p.lean = k([9, 0]); p.feet = [6, 0, -6, 0]; p.far = k([[16, 4], [17, 0]]); p.hop = k([1.8, 0.4]); p.jig = k([1.6, -0.8]); p.hd = k(['down', 'shut']); }
  return p;
}
// ---------------------------------------------------------------- the cloth shaken out: a yard of damask, two folds down it, its corner ragged
function longCloth(L, c, whip) {
  const O = c.TN, q = c.p.run.map((d) => add(O, d)), n = q.length, pts = [];
  for (let i = 0; i + 1 < n; i++) for (let e = 0; e < 4; e++) { const t = e / 4, A = q[Math.max(0, i - 1)], B = q[i], C = q[i + 1], D2 = q[Math.min(n - 1, i + 2)], cr = (a, b, d, g2) => 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - g2) * t * t + (3 * b - a - 3 * d + g2) * t * t * t); pts.push([cr(A[0], B[0], C[0], D2[0]), Math.min(-1.6, cr(A[1], B[1], C[1], D2[1]))]); }
  pts.push([q[n - 1][0], Math.min(-1.6, q[n - 1][1])]);
  let len = 0; for (let i = 0; i + 1 < pts.length; i++) len += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  const m = pts.length - 1, w = pts.map((_, i) => { const t = i / m; return whip ? 3 + t * 4.4 - (t > 0.86 ? (t - 0.86) * 18 : 0) : 3 + Math.min(1, t * 2.6) * 6.4 - (t > 0.84 ? (t - 0.84) * 26 : 0); });
  ribbon(L, pts.map(c.P), w, (e, u) => {
    const v = u / len; if (v > 0.93 && ((u | 0) + (e > 0 ? 1 : 0)) % 3 === 0) return 0;   // the ragged corner
    if (v > 0.84 && v < 0.88) return GILT[4];
    if (whip) { const z = ((u * 0.24 + e * 0.9) % 1 + 1) % 1; return WHITE[z < 0.24 ? 2 : z < 0.5 ? 4 : 5]; }      // wrung to a rope: the twist runs round it
    const f = e + Math.sin(u * 0.16 + c.f.j) * 0.2; return WHITE[Math.abs(f + 0.38) < 0.17 || Math.abs(f - 0.36) < 0.17 ? 2 : f > 0.5 ? 3 : f > -0.2 && f < 0.2 ? 4 : 5];
  });
  return pts;
}
// ---------------------------------------------------------------- the wreck of the tower: five plates and a salver let go at the first key of his death
// each plate thrown as it left the salver, broken where it strikes; the last of them comes down whole, flat on his shirt front
const FLY = [[17, -57, 0.7, -1.4, 0.05], [20, -59, 1, -1.8, -0.07], [18, -61, 0.4, -2.2, 0.09], [21, -63, 1.3, -2.3, 0.06]], G_ = 0.19;
const shard = (L, q, k) => { const s = 2 + (k % 3); L.poly([[q[0] - s, q[1]], [q[0] - 1 + (k & 1), q[1] - s], [q[0] + s, q[1]]], PORC[k & 1 ? 5 : 4]); L.rect(R(q[0] - s), R(q[1]) - 1, 2, 1, PORC[2]); };
function wreck(st, c, j) {
  const at = (n) => D_.death.slice(0, n).reduce((a, b) => a + b, 0), t = at(j) + D_.death[j] * 0.5 - at(1) + 2; if (j < 1) return;
  st.part((L) => {
    FLY.forEach(([x, y, vx, vy, w], k) => {
      const X = x + vx * t, Y = y + vy * t + 0.5 * G_ * t * t; if (Y < -2.4) { plate(L, st.P([X, Y]), Math.sin(w * t * 1.6 + k) * 1.1); return; }
      const t1 = (-vy + Math.sqrt(vy * vy + 2 * G_ * (-y - 2.4))) / G_, X1 = x + vx * t1, a = t - t1; for (let i = 0; i < 3; i++) { const h = Math.max(0, a * (1.5 - i * 0.3) - 0.14 * a * a), dx = (i - 1) * Math.min(9, a * 0.9 + 1.5) + Math.min(3, a * 0.3); shard(L, st.P([X1 + dx, -0.4 - h]), k * 3 + i); }
    });
    if (j < 7) { const s = t / (at(7) - at(1)), X = 19 - 64 * s, Y = -65 - 120 * s * (1 - s) + 53 * s * s; plate(L, st.P([X, Y]), Math.sin(t * 0.21) * 0.8); } else plate(L, st.P([-46, -11.6 - (j === 7 ? 1 : 0)]), 0);
    // the salver: over and over, down on its rim, and round and round till it lies still
    const S = [0, [21, -46, -0.7, 5], [26, -34, -1.2, 8], [30, -20, 0.5, 8], [32, -9, 0.9, 6], [33, -7, -0.5, 6], [33, -5.6, 0.34, 5], [33, -4.4, -0.2, 3.6], [33, -3.2, 0.1, 2.8], [33, -2, 0, 1.6]][j]; salver(L, st.P([S[0], S[1]]), S[2], S[3], 10);
  }, { sep: PORC[0] });
}
// thin streaks along the path a thing has come: [offset to its inner side, from, to (shares of the path), colour]
function streaks(L, path, list) {
  const m = path.length - 1, at = (t) => { const i = Math.min(m - 1, Math.floor(t * m)); return mix(path[i], path[i + 1], t * m - i); };
  for (const [o, a, b, col] of list) { let q0 = null; for (let i = 0; i <= 16; i++) { const t = a + ((b - a) * i) / 16, q = at(t), e = at(Math.min(1, t + 0.02)), g0 = at(Math.max(0, t - 0.02)), l = Math.hypot(e[0] - g0[0], e[1] - g0[1]) || 1, w = [R(q[0] - ((e[1] - g0[1]) / l) * o), R(q[1] + ((e[0] - g0[0]) / l) * o)]; if (q0) { L.line(q0[0], q0[1], w[0], w[1], col); if (i > 9) L.line(q0[0], q0[1] + 1, w[0], w[1] + 1, col); } q0 = w; } }
}
// ---------------------------------------------------------------- a key
const headTip = (p) => add(neckOf(p, TL).N, [Math.sin((p.lean * Math.PI) / 180) * 13 + 2, -Math.cos((p.lean * Math.PI) / 180) * 13]);
function paint(st, f, p, ps) {
  const j = f.j, whip = p.run && (j === 6 || j === 7); NOW = p;
  if (p.run && j <= 5) st.part((L) => longCloth(L, { TN: armOf(p).H, P: st.P, p, f }, 0), { sep: WHITE[0] });
  const c = figure(st, f, p, LOOK), { P } = st; let end = null;
  if (p.run && j > 5) { st.part((L) => { const q = longCloth(L, { TN: c.TN, P, p, f }, whip); end = q[q.length - 1]; }, { sep: WHITE[0] }); st.part((L) => glove(WHITE)(L, c.JN, 'fist')); }
  if (p.wreck) wreck(st, c, p.wreck);
  if (p.ring !== undefined) st.part((L) => { const q = P([p.shield[0], p.shield[1]]); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.4, r = 14 + p.ring * 4; for (const e of [-0.13, 0, 0.13]) L.rect(R(q[0] + Math.cos(a + e) * r), R(q[1] + Math.sin(a + e) * r), 1 + (p.ring < 2 ? 1 : 0), 1, SILVER[6]); } });   // the silver ringing: short arcs standing off it
  if (f.name === 'serve' && f.live) {
    const s = svOf(c), tip = add(s, [10.6, 0]); if (j === 5) st.under((L) => { for (const [dy, x0, x1, i] of [[-3, -30, -11, 5], [0, -36, -10, 6], [3, -26, -9, 4]]) { const a = P(add(s, [x0, dy])).map(R), b = P(add(s, [x1, dy])).map(R); L.line(a[0], a[1], b[0], b[1], SILVER[i]); } });   // the way its rim has come
    st.hit(add(s, [-2, 0]), add(s, [5, 0]), 5.6); st.aim(tip);
  } else if (f.name === 'lash' && f.live) {
    if (j === 6) st.under((L) => smear(L, [[37, -52], [47, -49], [58, -41], [70, -30]].map(P), 4, [WHITE[1], WHITE[2], WHITE[3], WHITE[4]], { side: 1, hard: true }));   // the way its end has come
    if (j === 6 && end) st.part((L) => { const q = P(end).map(R); for (const [dx, dy, w, h] of [[2, -5, 2, 3], [5, -2, 4, 1], [4, 2, 3, 2], [0, 4, 1, 2]]) L.rect(q[0] + dx, q[1] + dy, w, h, WHITE[5]); });   // the crack of it
    st.hit([26, -29], [48, -29], 6); st.hit([48, -29], [Math.min(72, end ? end[0] - 2 : 72), -26], 6); st.aim(add(c.N, [8, -4]));
  } else if (f.name === 'salver' && f.live) {
    const h = headTip(p); if (j === 6) { const path = swept(headTip, ps[5], p, 0, 12); st.under((L) => streaks(L, path.map(P), [[-1, 0, 0.8, WHITE[4]], [2, 0.15, 0.9, SKIN[4]], [5, 0.3, 1, WHITE[3]]])); }
    st.hit(add(h, [-6, 1]), add(h, [-1, 1]), 7); st.aim(add(h, [3, 0]));
  } else st.aim(p.aim || add(c.N, [8, -4]));
  return st.done({ keep: (x) => x === HP.i || x === HP.E });
}
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0), run = (tops, o) => hang(ps.map(tops), dur, { loop, start: loop ? undefined : tops(rest), ...o });
  const tn = run((p) => tailTops(p, 1), { n: 7, seg: 3.5, g: 0.4, drag: 0.86, gap: 1.7 }), tf = run((p) => tailTops(p, 0), { n: 7, seg: 3.3, g: 0.4, drag: 0.86, gap: 1.7 }), nn = run(napTops, { n: 5, seg: 3, g: 0.4, drag: 0.84, gap: 2.5 });
  ps.forEach((p, j) => { p.tailN = tn[j]; p.tailF = tf[j]; if (p.nap) p.napN = nn[j]; });
  return ps;
}
// a plate in the air, turning over: four views of it, drawn each as it is
function plateShot(v) {
  const im = new Img(13, 11), c = [6.5, 5.5], b = [1.4, 3, 4.6, 3][v], th = [0.25, 0.1, 0, -0.1][v];
  im.poly(ell(c, 5.4, b, th, 16), (x, y) => (y + 0.5 < c[1] - b * 0.3 ? PORC[5] : PORC[4])); if (b > 2) { for (const q of ell(c, 3, b - 1.6, th, 12)) im.px(R(q[0]), R(q[1]), PORC[3]); im.px(5, 4, PORC[5]); } else im.rect(2, 6, 9, 1, PORC[2]);
  im.outline(INK); return { img: im, ox: 6, oy: 5 };
}
export function bakeKind(only) {
  const make = (name, n, dur, o = {}) => { if (only && !only.includes(name)) return null; const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  return {
    clips: {
      idle: make('idle', 8, 9, { loop: true }),
      walk: make('walk', 8, 9, { loop: true }),
      back: make('back', 8, 4, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      throw: make('throw', 10, D_.throw, { ev: { 6: 'plate' } }),
      serve: make('serve', 9, D_.serve, { live: [5, 6] }),
      lash: make('lash', 11, D_.lash, { live: [6, 7] }),
      salver: make('salver', 10, D_.salver, { live: [6, 7] }),
      ring: make('ring', 3, 3),
      hurt: make('hurt', 5, D_.hurt),
      death: make('death', 10, D_.death),
    },
    shots: { plate: [0, 1, 2, 3].map(plateShot) },
  };
}

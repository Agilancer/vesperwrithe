// Velscour himself, the man (docs/VELSCOUR.md): the face of the sending over the moat (tools/art/packs/gatescene.mjs) on a
// body no bigger than Lord Straker's, and by a pixel or three a smaller one. Built on the rig of the folk of Bellmourn
// (tools/art/folk/): a body in three dimensions, cloth that hangs, the head and hands pixelled by hand.
import { C, Img, clamp, lerp, grid, hash } from './px.mjs';
import { add, dir } from './rig.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E, BOSSES_4 as Q, PHOBOS as PH, INK } from './palette.mjs';
import { HEADS, makeHead, holdOf } from './folk/heads.mjs';
import { B0, G, ANK, frameOf, peel, mat, lum, standOf, drawLeg, drawArm, drawTrunk, drawNeck, drawRings, cloths, surf, norm2, rimOf } from './folk/body.mjs';
import { clip, stroll, dress } from './folk/moves.mjs';
import { drape, pin } from './folk_people.mjs';

// ---------------------------------------------------------------- the head
// Sixteen rows from the crown of his hair to his chin, where another man has twelve: a long gaunt face, a nose that comes a
// good three pixels out and ends in a point, a jaw like a drawer; straight black hair past the shoulder and a lock of it
// before the ear; the circlet with its four points and its stone. The horns are drawn along the sending's own curve.
// Letters over those of folk/heads.mjs: g G Y the gold (shade, body, light), R S the stone (light, core), y the eye's fire.
HEADS.velscour = { rise: 6, fold: 0, px: `
    ........Y.....Y....
    .....Y..GY.Y..GY...
    .....Y2.GG3Y32YG...
    ....2YYYYYYYYYYSR..
    ...12gGGgGGgGGgRS..
    ..1232243slllLLl...
    ..12322543bbbbL....
    ..12332542aweLL....
    ..12322542ssllLl...
    ..12322552smlllLl..
    ..12232542asmmllLLl
    ..12232542aasmsaasl
    ..12332542aasmll...
    ..12322552assNMM...
    ..12322542assmlL...
    ..12232452asmmllL..
    ..12232452aassmml..
    ..12322.42..aaas...
    .112322.42.........
    .123321.52.........
    .12322..4..........
    ..1121.............`,
};
// his looks: a brow (three rows over the eye) and a mouth (from the lip to under the jaw, which drops a row to shout)
const BROW = { cross: ['bbll', 'asbbLL', 'awebL'], up: ['bbbbL', 'swwlLL', 'aweLL'], hurt: ['llbbL', 'bbslL', 'aweLL'], shut: ['llLLl', 'bbbbL', 'aaaLL'] };
const JAW = { shout: ['assNttt.', 'asaDDD..', 'assDDml.', 'asmmllL.', 'aassmml.', '..aaas..'], oh: ['asssDDl.', 'asssDDl.', 'asmmllL.', 'aassmml.', '..aaas..'], talk: ['assNDD..', 'assmlL..'], teeth: ['assttt..', 'assmlL..'], smile: ['asDmll..', 'assDMt..', 'assmlL..'] };
const look = (br, jw) => [10, 5, [...(BROW[br] ? BROW[br].map((r) => '.' + r) : ['.', '.', '.']), '.', '.', '.', '.', ...(jw === 'smile' ? [] : ['.']), ...(JAW[jw] || ['.'])].join('\n')];
HEADS.velscour.faces = { slip: [4, 0, `
    ______________
    ____Y_________
    Y__GY_233_____
    YY_GYY2233Y___
    gGYYYY22Y3GY__
    3gGGGYYYYYYYY__
    .54ggGGGGGGYYSR
    .54.aagggGGGgRS
    .....ssllgggL..`], talk: look('', 'talk'), wide: look('', 'shout'), smile: look('', 'smile'), blink: look('shut', ''), cross: look('cross', ''), snarl: look('cross', 'teeth'), rage: look('cross', 'shout'), shock: look('up', 'shout'), oh: look('up', 'oh'), brow: look('up', ''), ask: look('up', 'talk'), hurt: look('hurt', ''), hurtTalk: look('hurt', 'talk'), wry: look('hurt', 'smile'), proud: look('shut', ''), proudTalk: look('shut', 'talk') };
// ---------------------------------------------------------------- the head bowed
// (his face in the shadow of his own hair, the lock hanging plumb, the circlet tipped down before him)
const BOWED = { n: `
    ................Y..........
    ...........12..YG..Y.......
    ..........1233gGY.YG.......
    .........12343gGGYYG.......
    ........12233432gGGY...Y...
    .......1223233432gGGYY.YG..
    ......12232322542gGGGYYG...
    .....1223223225542ggGGYG...
    ....12232232225542lggGGRS..
    ....12232223222542bbbLgSR..
    ...122322232222542awebLL...
    ...1232222322.2542asslLl...
    ..12322223221.2.42aasmlLL..
    ..1232.123221.2542.asmmlLl.
    ..1221..12221.2542.asmsslL.
    ...1.....1221..542.aasNaas.
    ..........11...542..asmM...
    ...............42...aasmL..
    ...............42....aas...
    ................2..........` };
BOWED.shut = BOWED.n.replace('542aweb', '542aaaL').replace('bbbLgSR', 'bbbbgSR');
BOWED.talk = BOWED.n.replace('aasNaas.', 'aasNaas.').replace('..asmM...', '..asDD...');

// (his face gone into the dark of the cloak: every tone of his skin the shade under it)
BOWED.dark = BOWED.shut.split('\n').map((r) => r.replace(/[asmlLNM]/g, (c) => ({ a: '2', s: '3', m: '3', l: 'a', L: 'a', N: '1', M: '2' })[c])).join('\n');
// ---- and with his nose in the air
const HIGH = { n: `
    .........GY..........
    ...Y..Y..GG..........
    ...GY.Y32YYSR........
    Y..GG3YYYYGRS........
    YG2YYYYgGGLl.........
    YYYYgGGlllLL.........
    gGGG3slllLLl...Ll....
    2222543bbbbLl.LLl....
    2322542saaallLLl.....
    2332542smllmllas.....
    23222552asmmlaa......
    12322542aasmll.......
    12232542aassNMM......
    122322542assmlLL.....
    .12332552assmlll.....
    .12322542aasmmss.....
    .122322452aaaaa......
    ..12232452...........
    ..12232.42...........
    ..12322..52..........
    ..12321...4..........
    ..12332..............
    ..12321..............
    ..1.112..............` };

export const SKIN = [Q.velSkin[1], Q.velSkin[2], Q.velSkin[3], Q.velSkin[4], A.ivory[4]];
const HAIR = [F.black[1], F.black[2], F.black[3], F.black[4], PH.black[5]];
const HORN = [A.horn[1], A.horn[2], A.horn[4], A.ivory[2]], HORNF = [A.horn[0], A.horn[1], A.horn[2], A.horn[3]];
export const LOOKS = { skin: SKIN, hair: HAIR, brow: F.black[0], lipN: SKIN[0], lipM: SKIN[0], lip: SKIN[2], eye: [E.flame[4], E.flame[3]],
  ink: { g: E.gold[2], G: E.gold[3], Y: E.gold[4], R: E.flame[4], S: E.flame[2], b: F.black[0], y: E.flame[3], t: C('#f2e6d0'), D: C('#2a0d14') } };
// a horn along a spine of [x, y, half width] in the head's own pixels: ringed every third pixel, its outer curve lit
function horn(im, sp, R, k, cy, ox, oy, skip) {
  const N = 160, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), P = (i) => sp[clamp(i, 0, sp.length - 1)];
  const at = (t) => { const f = t * (sp.length - 1), i = Math.min(sp.length - 2, Math.floor(f)), u = f - i; const q = [0, 1, 2].map((c) => cr(P(i - 1)[c], P(i)[c], P(i + 1)[c], P(i + 2)[c], u)); return [q[0] + (cy - q[1]) * k, q[1], q[2]]; };
  const pts = Array.from({ length: N + 1 }, (_, i) => at(i / N)), L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const px = x + 0.5 - ox, py = y + 0.5 - oy; let b = 1e9, bi = 0; for (let i = 0; i <= N; i++) { const d = Math.hypot(px - pts[i][0], py - pts[i][1]) - pts[i][2]; if (d < b) { b = d; bi = i; } }
    if (b > 0 || skip(x, y)) continue; const p = pts[bi], q = pts[Math.min(N, bi + 1)], o = pts[Math.max(0, bi - 1)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, e = ((px - p[0]) * -dy + (py - p[1]) * dx) / l / Math.max(0.6, p[2]);
    const lit = e * (-dy * 0.48 / l - dx * 0.62 / l) * 1.6; im.px(x, y, L[bi] % 3 < 1 && p[2] > 0.7 ? R[lit > 0.35 ? 1 : 0] : lit > 0.3 ? R[3] : lit > -0.45 ? R[2] : R[1]); }
}
const NEAR = [[8.4, 4.2, 1.9], [4.6, 2.2, 1.8], [2.2, -2.4, 1.6], [3, -7, 1.3], [6.2, -10.6, 1], [10.4, -12, 0.7], [13.4, -11.6, 0.4]], FAR = [[10.4, 3, 1.6], [7, 0.8, 1.5], [5.4, -3, 1.3], [6.6, -6.6, 1], [9.4, -8.8, 0.8], [12.6, -9.4, 0.4]];
export function velHeads() {
  const out = makeHead('velscour', LOOKS), up = 16, L = 4, gold = new Set([E.gold[2], E.gold[3], E.gold[4], E.flame[4], E.flame[2]]);
  const crown = (h, near, far, k, cy, row, R, pre = 2) => { const im = new Img(h.im.w + L + R, h.im.h + up), ox = L + pre, oy = up + row; horn(im, far, HORNF, k, cy, ox, oy, () => false); horn(im, near.map(([x, y, w]) => [x, y, w + 0.9]), [INK, INK, INK, INK], k, cy, ox, oy, (x, y) => !im.get(x, y)); im.blit(h.im, L, up);
    horn(im, near, HORN, k, cy, ox, oy, (x, y) => gold.has(h.im.get(x - L, y - up))); h.im = im; h.px += L; h.py += up; };
  for (const [hold, k] of [['level', 0], ['down', 0.14], ['up', -0.12]]) for (const h of Object.values(out[hold])) crown(h, NEAR, FAR, k, 17, h.py - 17, L);
  // bowed: the same horns turned with his head about the neck
  const turn = (q, deg = 36, y0 = 16.5) => q.map(([x, y, w]) => { const a = (deg * Math.PI) / 180; return [10.5 + (x - 10.5) * Math.cos(a) - (y - 17.5) * Math.sin(a), y0 + (x - 10.5) * Math.sin(a) + (y - 17.5) * Math.cos(a), w]; }), look0 = makeHead.legend('velscour', LOOKS);
  out.bow = {}; for (const [f, px] of Object.entries(BOWED)) { const rows = px.split('\n').map((r) => r.trim()).filter(Boolean).map((r) => '..' + r), h = out.bow[f] = { im: grid(rows, look0), px: 12, py: 16 }; crown(h, turn(NEAR), turn(FAR), 0, 17, 0, 10); }
  { const h = { im: grid(HIGH.n.split('\n').map((r) => r.trim()).filter(Boolean).map((r) => '........' + r), look0), px: 18, py: 17 }; crown(h, turn(NEAR, -18, 17.5), turn(FAR, -18, 17.5), 0, 17, 0, 0, 8); out.high = { n: h }; }
  return out;
}

// ---------------------------------------------------------------- what he wears
const GOLD = E.gold, BLACK = [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[3]], VEL = Q.velCloak, RED = PH.blood;
const BLK = mat(BLACK, 2), VLT = mat(VEL, 3), CLK = mat(VEL, 3), LIN = mat(RED, 2), HOSE = mat(PH.hose, 1), BOOT = mat(BLACK, 1);
const B = { ...B0, torso: 15, ua: 8.3, fa: 7.8, thi: 14.9, shi: 14.2, shr: 6.9, shu: 2.2, hr: 2.8, arm: 0.92, leg: 0.88, cw: 0.92, cd: 0.96, ww: 0.84, wd: 0.84, bust: 0.9, hunch: -0.6, foot: 0.96 };
const HIP = standOf(B);
const cloakPaint = (rag) => (q) => { const { end, jj } = q; if (rag) { const r = 1.5 + 5.5 * hash(Math.floor(jj * 1.3), 3, 17) * (Math.floor(jj * 1.3) & 1 ? 1 : 0.35); if (end < r) return 0; }
  if (q.back) return !rag && end < 1.3 ? GOLD[2] : LIN(q.v - 0.15, ((jj * 0.6) % 1) < 0.34 ? -1 : 0);
  return drape(CLK, { hem: rag ? null : [1.3, GOLD], pl: 1.7, off: 0.4, from: 0.08 })(q); };
const CLOTH = {
  cloak: { n: 15, kn: 9, a0: -112, a1: 116, u: 13, rf: 4.6, rs: 7.2, fl: 0.7, off: 0.8, chest: true, keep: 1.6, damp: 0.8, drop: (a) => 40.6 - Math.abs(a) * 0.02, group: G.skirt },
  skirt: { n: 11, kn: 4, a0: -140, a1: 150, u: 3.6, rf: 4.4, rs: 5.8, fl: 0.9, off: 0.8, drop: () => 9.4, group: G.apron, bias: 0.4 },
};
const skirtPaint = (q) => (!q.back && q.edge < 0.34 ? GOLD[q.v > 0.4 ? 3 : 2] : drape(BLK, { hem: [1.2, GOLD], pl: 2, line: LIN })(q));
// a sheet of the cloak held out by a hand: its top edge from the shoulder to the fist, its hem swung under it. Its lining is
// to us. o: { hem: [x, y] of the hem's far corner, foot: [x, y] of its near one, sag, red (its lining to us), z }
function sail(V, sh, hand, o) {
  const N = 14, K = 9, top = (j) => { const t = j / N; return [lerp(sh[0], hand[0], t), lerp(sh[1], hand[1], t) + Math.sin(t * Math.PI) * (o.sag ?? 2)]; }, foot = o.foot, hem = o.hem, rows = [];
  const low = (j) => { const t = j / N; return [lerp(foot[0], hem[0], t), lerp(foot[1], hem[1], t) + Math.sin(t * Math.PI) * (o.belly ?? 2) + (Math.cos(t * Math.PI * 7) * (o.wave ?? 0.8))]; };
  for (let i = 0; i <= K; i++) { const u = i / K, r = []; for (let j = 0; j <= N; j++) { const a = top(j), b = low(j), t = j / N, bow = Math.sin(u * Math.PI) * (o.bow ?? 1.6) * (t - 0.3); r.push([lerp(a[0], b[0], u) + bow, Math.min(-1.2, lerp(a[1], b[1], u)), (o.z ?? 0) + Math.sin(t * Math.PI * 7) * 1.5 * (0.3 + u)]); } rows.push(r); }
  const T = o.red ? LIN : CLK;
  V.mesh(rows, (q) => { const u = q.i / K, f = ((q.j / N) * 3.5) % 1; if (u > 0.955 || q.j > N - 0.35) return GOLD[lum(q) > 0.55 ? 3 : 2]; return T(lum(q) + (o.red ? 0 : -0.05), f < 0.2 + u * 0.14 ? -1 : f > 0.62 && f < 0.84 && u > 0.12 ? 1 : 0); }, o.g ?? G.back, {});
}
// the cup: gold, on a stem, at any of the angles it is drawn at (a: which way its mouth looks, 180 up)
export function cup(V, c, z, a = 180, wine = true, g = G.prop) {
  const u = dir(a), at = (l) => [c[0] + u[0] * l, c[1] + u[1] * l, z], gd = (q) => { const v = lum(q); return GOLD[v > 0.86 ? 5 : v > 0.6 ? 4 : v > 0.2 ? 3 : 2]; };
  V.tube([at(-4.6), at(-3.4)], [2.3, 2.3], gd, g, { flat0: true, flat1: true }); V.tube([at(-3.6), at(0)], [0.9, 0.9], gd, g);
  V.tube([at(-0.6), at(0.8), at(4)], [1.4, 2.7, 3], (q) => (q.q > 0.8 && wine ? RED[lum(q) > 0.5 ? 4 : 3] : q.q > 0.66 ? GOLD[4] : gd(q)), g, { flat1: true });
  return at(4);
}
// his collar: two points of it, one standing before the throat and one behind his hair, stiff, lined with the red
const COLLAR = { back: grid(['Y.........', 'YV........', 'YrV.......', 'YrrV......', '.YrrV.....', '.YrrrV....', '..YrrrV...', '..YrrrrV..', '...YrrrrVV', '...YYrrrrr'], { Y: GOLD[3], V: VEL[4], r: RED[2] }), front: grid(['...Y..', '..YrY.', '.YrrVY', 'YrrVVV'], { Y: GOLD[3], V: VEL[3], r: RED[2] }) };

function headOn(V, g, p, S) {
  const hs = S.head[p.hold || holdOf(p.hd || 0)], h = hs[p.face || 'n'] || hs.n, le = p.lean || 0, u = norm2([g.up[0] * 0.55, g.up[1] * 0.55 - 0.45]), f = [-u[1], u[0]], hb = add(add([g.neck[0] - Math.max(0, le) * 0.03, g.neck[1]], u, 0.6), f, 0.9), x = Math.round(hb[0] - h.px + (p.hx || 0)), y = Math.round(hb[1] - h.py + (p.hy || 0));
  V.sprite(h.im, x, y, p.headZ ?? 11.6, G.head); return [x + h.px, y + h.py];
}
function trunk({ u, s, as, v }) {
  if (u > 14.4) return BLK(v, -1);
  if (u > 3 && u < 4.8) return as < 1.7 ? GOLD[u > 4 ? 4 : 3] : BLACK[u > 4.1 ? 3 : 1];
  const w = lerp(1.2, 3.4, clamp((u - 5) / 8)); if (u >= 4.8 && as < w) return Math.abs((u * 0.62) % 1 - 0.5) < 0.2 && as < 0.8 ? GOLD[4] : VLT(v, 0);
  if (u >= 4.8 && as < w + 0.9) return GOLD[v > 0.5 ? 3 : 2];
  if (u > 5 && Math.abs(as - w - 3.6) < 0.45) return VEL[v > 0.5 ? 4 : 2]; return BLK(v);
}
const ARM = { S: BLK, kind: 'full', cuff: VLT, trim: GOLD, cuffL: 3.6, under: mat(H.shirt, 2), hand: SKIN };
function draw(V, g, p, X, S) {
  const neck = g.neck;
  if (p.drape) seatCloak(V, g, p);
  if (p.shroud) shroud(V, g, p); else {
    if (!p.half) { drawLeg(V, g, g.legF, true, S.legs); drawLeg(V, g, g.legN, false, S.legs); if (p.skirt !== false) cloths(V, p, S, 'skirt', skirtPaint, G.apron, { bias: 0.4 }); }
    if (p.cloak !== false) cloths(V, p, S, 'cloak', cloakPaint(p.rag), G.skirt, {});
    drawTrunk(V, g, p, trunk);
    for (const [sd, A, key] of [['F', g.armF, 'sailF'], ['N', g.armN, 'sailN']]) if (p[key]) { const o = p[key], far = sd === 'F'; sail(V, [A.sh[0] + (o.dx || 0), A.sh[1] - 1.4], A.hand, { z: far ? -7 : -1.5, red: true, ...o }); }
    const hold = (A, r, w) => { if (p.cup !== w) return; const a = p.cupA ?? 180, u = dir(a), c = [A.hand[0] + (p.cupAt ? p.cupAt[0] : 0.6) + u[0] * 2.4, A.hand[1] + (p.cupAt ? p.cupAt[1] : 0) + u[1] * 2.4], m = cup(V, c, r.hz + 0.6, a, !p.dry); X.anchors.cup = [Math.round(m[0]), Math.round(m[1])]; if (p.slop) slop(X, m, p.slop); };
    const aF = drawArm(V, g, g.armF, true, { ...ARM, shape: p.handF || 'fist', front: p.front ?? true, swing: p.swingF, z: p.zF }); hold(g.armF, aF, 'F');
    const aN = drawArm(V, g, g.armN, false, { ...ARM, shape: p.handN || 'fist', swing: p.swingN, z: p.zN }); hold(g.armN, aN, 'N');
    // the shoulders' own rolls of black and violet
    for (const A of [g.armF, g.armN]) { const n = A === g.armN, d = [A.el[0] - A.sh[0], A.el[1] - A.sh[1]], l = Math.hypot(...d) || 1, z = A.z + (n ? 0.8 : 3.6); V.tube([[A.sh[0] - d[0] / l * 1.4, A.sh[1] - d[1] / l * 1.4, z], [A.sh[0] + d[0] / l * 2.8, A.sh[1] + d[1] / l * 2.8, z]], [3.9, 4], (q) => (q.q > 0.84 ? GOLD[n || lum(q) > 0.5 ? 3 : 2] : ((q.s + 2.1) * 1.7) % 1 < 0.42 ? VLT(lum(q), n ? 0 : -1) : BLK(lum(q), 0)), n ? G.plateN : G.plateF, { flat1: true }); }
  }
  drawNeck(V, g, mat(SKIN, 2), 2.1);
  const at = headOn(V, g, p, S), cx = Math.round(neck[0]), cy = Math.round(neck[1]);
  if (!p.shroud) { V.sprite(COLLAR.back, cx - 11, cy - 8, 3, G.collar); V.sprite(COLLAR.front, cx + 2, cy + 1, 10.4, G.collar); }
  X.anchors.mouth = [at[0] + 6, at[1] - 4]; X.anchors.head = [at[0] + 2, at[1] - 9];
  if (p.half) X.late.push((im, Fr) => { Fr.oy -= CUT; for (const q of Object.values(X.anchors)) q[1] += CUT; for (let y = Fr.oy; y < im.h; y++) for (let x = 0; x < im.w; x++) im.d[y * im.w + x] = 0; });
}
// wine that has left the cup: drops of three to five pixels. t: how long ago
function slop(X, m, t) {
  X.after.push((im, Fr) => { const R = RED; [[1, -2, 1.1], [4, -4, 1.5], [-2, -5, 0.8]].forEach(([dx, dy, k], i) => { const x = Math.round(m[0] + Fr.ox + dx + t * k * 1.2), y = Math.round(m[1] + Fr.oy + dy + t * t * 0.35 - t * k); if (y > Fr.oy - 3) return; im.rect(x, y, 2, i === 1 ? 2 : 1, R[4]); im.px(x, y + (i === 1 ? 2 : 1), R[3]); im.px(x + 1, y - 1, R[5]); }); });
}
// the cloak of a man sat down: off his shoulders, along the seat behind him, and over its near edge in folds
function seatCloak(V, g, p) {
  const N = 16, d = p.drape, sw = p.dsw || 0, top = -p.seat[0], nk = g.neck, rows = [], mix2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const A = (t) => { const q = mix2([nk[0] - 4.5, nk[1] + 1.6], [nk[0] - 6.4, top - 7], clamp(t * 1.5)); return t < 0.66 ? q : mix2([nk[0] - 6.4, top - 7], [g.hip[0] + 6, top - 3], (t - 0.66) / 0.34); }, Bq = (t) => mix2([nk[0] - 8.6, top + 0.4], [g.hip[0] + 10.5, top + 0.6], t), Cq = (t) => { const q = mix2([nk[0] - 9.4 + sw, top + d], [g.hip[0] + 11.4 + sw, top + d * 0.66], t); q[1] += Math.sin(t * Math.PI) * 2.4 + Math.cos(t * Math.PI * 8) * 0.9; return q; };
  for (let i = 0; i <= 4; i++) rows.push(Array.from({ length: N + 1 }, (_, j) => { const t = j / N, a = A(t), b = Bq(t), k = i / 4; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k * k), -4 + k * 3.4 + Math.sin(t * Math.PI * 8) * 0.8]; }));
  for (let i = 1; i <= 5; i++) rows.push(Array.from({ length: N + 1 }, (_, j) => { const t = j / N, b = Bq(t), c = Cq(t), k = i / 5; return [lerp(b[0], c[0], k), lerp(b[1], c[1], k), -0.6 + Math.sin(t * Math.PI * 8) * (0.6 + k * 1.2)]; }));
  V.mesh(rows, (q) => { const f = ((q.j / N) * 8) % 2 / 2, over = q.i > 4; if (q.i > 8.72) return GOLD[lum(q) > 0.5 ? 3 : 2]; if (over && q.i < 4.7) return CLK(0.7, 0); return CLK(lum(q) - (over ? 0.24 : 0.3), f < 0.24 ? -1 : f > 0.55 && f < 0.75 && over ? 1 : 0); }, G.skirt, {});
}
// the cloak shut round him: a column, its folds running down from the throat, the hem on the floor
function shroud(V, g, p) {
  const w = p.shroud, n = 40, [hx] = g.hip, top = g.neck[1] - 1, R = [[0, 3.4, 4], [2.4, 5.4, 7.4], [8, 5.6, 8], [18, 5.3, 7.2], [30, 5.8, 7.4], [38, 6.6, 8.4], [-top - 1.3, 7.6, 9.6]], y0 = top;
  const rows = R.map(([d, a, b], i) => { const t = i / (R.length - 1), x = lerp(g.neck[0], hx * 0.4, clamp(t * 1.4)); return Array.from({ length: n + 1 }, (_, j) => { const th = (j / n) * Math.PI * 2, f = 1 + Math.cos(th * 9) * 0.07 * (0.3 + t) * w; return [x + (Math.cos(th) * a * 0.92 - Math.sin(th) * b * 0.42) * f, Math.min(-1.3, y0 + d), (Math.sin(th) * b * 0.8 + Math.cos(th) * a * 0.4) * f]; }); });
  V.mesh(rows, (q) => { const f = ((q.j / n) * 9) % 1, t = q.i / (R.length - 1), v = lum(q); if (t > 0.965) return GOLD[v > 0.5 ? 3 : 2]; const seam = Math.abs(q.j / n - 0.2) < 0.012; if (seam) return GOLD[v > 0.4 ? 3 : 2]; return CLK(v - 0.12, (f < 0.3 ? -1 : f > 0.6 && f < 0.82 && t > 0.1 ? 1 : 0) - (p.dark || 0)); }, G.skirt, {});
}

// ---------------------------------------------------------------- what he does
export const VELSCOUR = { id: 'velscour', B, legs: { R: HOSE, boot: BOOT, kind: 'tall' }, cloth: CLOTH, skin: mat(SKIN, 2), size: [176, 136, 80, 112],
  rim: rimOf([[BLACK, Q.velArmour[5], F.black[3]], [VEL, VEL[4], VEL[3]]]), rimSkirt: true };
VELSCOUR.head = velHeads(); VELSCOUR.draw = (V, g, p, X) => draw(V, g, p, X, VELSCOUR);
const base = { hip: [-0.8, 0], lean: -4, yaw: 40, yawP: 24, fn: [-5, ANK, 0], ff: [6.4, ANK, 0], hn: [-6.4, -30], elN: 1, handN: 'fist', hf: [6.4, -37.6], handF: 'fist', hd: 0, face: 'n', cw: 0, zF: 0 };
const P = (o) => { const q = { ...base, ...o }; for (const k of ['N', 'F']) { const a = 'a' + k.toLowerCase(), h = 'h' + k.toLowerCase(); if (o[a]) delete q[h]; if (o[h]) delete q[a]; } return q; };
const K = (keys, o = {}) => clip(keys.map((k) => [P(k[0]), ...k.slice(1)]), { tb: 3, ...o });
const toes = (d) => ({ fn: peel(-5, d), ff: peel(6.4, d) });
const C1 = {};
// at his ease, and never for a moment not being looked at: he breathes himself up, and goes up on his toes for the sake of it
C1.idle = K([[{}, 16], [{ br: 0.5, lean: -5 }, 14], [{ br: 1, lean: -6, sy: 1, hf: [6.4, -38.6] }, 12], [{ ...toes(18), hip: [-0.4, 1.6], br: 1, lean: -6, sy: 1, hf: [6.4, -40], face: 'proud' }, 6], [{ ...toes(26), hip: [-0.2, 2.6], br: 1, lean: -7, sy: 1, hf: [6.4, -41], face: 'proud' }, 16], [{ ...toes(14), hip: [-0.4, 1.2], br: 0.6, lean: -5, hf: [6.4, -39] }, 5], [{ br: 0.2, hip: [-1, -0.4], lean: -3, hf: [6.4, -37] }, 12], [{ hip: [-1, 0], br: 0, lean: -4, face: 'blink' }, 5], [{ hip: [-1, 0] }, 14]], { loop: true });
C1.talk = K([[{ face: 'talk', hf: [12, -40], handF: 'cup', lean: -3 }, 6], [{ face: 'wide', hf: [15, -45], handF: 'splay', lean: -5, sy: 1 }, 7], [{ face: 'talk', hf: [14, -42], handF: 'open', lean: -4 }, 6], [{ face: 'ask', hf: [11, -44], handF: 'pinch', lean: -2, hd: 8, yaw: 34 }, 8], [{ face: 'wide', hf: [16, -38], handF: 'open', lean: -1, hip: [0, -0.4], yaw: 32 }, 7], [{ face: 'n', hf: [12, -36], handF: 'open', lean: -4 }, 8], [{ face: 'proud', hd: -8, lean: -6, hf: [8, -37], sy: 1 }, 12]], { loop: true });
C1.walk = stroll({ ...P({ an: [-10, 26], af: [12, 26] }), lean: -5 }, { st: 3, t: 5, lift: 1.35, heel: 1.2, bob: 1.3, tw: 10, roll: 8, lean: 0, sw: 22, cw: 15 });
const SPREAD = (hem, wave) => ({ sailF: { foot: [3, -4], hem: [hem, -8 - (hem - 17) * 1.2], belly: 3, wave }, sailN: { foot: [-4, -3], hem: [-hem - 2, -7 - (hem - 17) * 1.2], belly: 3, wave } });
C1.grand = K([[{}, 4], [{ hip: [-1.4, -2.4], lean: 8, hn: [2, -32], hf: [6, -34], hd: 9, face: 'cross', yaw: 30 }, 7], [{ hip: [-0.6, 0], lean: -4, hn: [-12, -40], hf: [17, -48], face: 'talk', yaw: 46, ...SPREAD(14, 0.6) }, 4], [{ hip: [-1, 0.6], lean: -9, sy: 2, hn: [-18.4, -46], hf: [22, -58], handF: 'splay', face: 'wide', hd: -8, yaw: 52, ...SPREAD(23, 1.2) }, 6], [{ hip: [-1, 0.4], lean: -8, sy: 1.4, hn: [-18, -44], hf: [22, -55.6], handF: 'splay', face: 'wide', hd: -8, yaw: 50, ...SPREAD(20, 1) }, 9], [{ hip: [-1, 0.2], lean: -7, sy: 1, hn: [-17.6, -43], hf: [21.6, -54.6], handF: 'open', face: 'proud', hd: -8, yaw: 50, ...SPREAD(18, 0.6) }, 20]]);
C1.point = K([[{}, 3], [{ hip: [-2.4, -1], lean: -10, hf: [5, -47], handF: 'fist', face: 'shock', yaw: 58, hn: [-9, -34] }, 7], [{ hip: [1.4, -1.6], lean: 9, hf: [28, -47], handF: 'point', face: 'rage', yaw: 22, an: [-46, 14], ff: [9.4, ANK, 0], fn: peel(-5, 14) }, 4], [{ hip: [2, -2.2], lean: 12, hf: [29, -46.6], handF: 'point', face: 'rage', yaw: 16, an: [-56, 10], ff: [9.4, ANK, 0], fn: peel(-5, 18) }, 14], [{ hip: [1.4, -1.4], lean: 8, hf: [28, -46], handF: 'point', face: 'snarl', yaw: 22, an: [-44, 18], ff: [9.4, ANK, 0], fn: peel(-5, 10) }, 16]]);
// a tantrum: both fists go up, and both feet come down
const up = (o) => ({ hn: [-13, -53], elN: -1, hf: [16, -55], face: 'rage', lean: -5, sy: 2, hd: -8, yaw: 48, ...o }), down = (o) => ({ hn: [-9, -31], elN: 1, hf: [13, -32], face: 'cross', lean: 10, hd: 8, yaw: 32, kick: [0, -2.4], ...o });
const SN = { fn: [-3, 14, 10], hip: [0, 0.8] }, SF = { ff: [8, 14, 10], hip: [-1.4, 0.8] };
C1.stamp = K([[up(SN), 5], [up({ ...SN, hn: [-11, -55], hf: [14, -57], face: 'snarl' }), 3], [down({ hip: [-0.4, -2.4] }), 6], [up({ hip: [-0.8, 0], face: 'snarl', lean: 0, hn: [-14, -44], hf: [17, -44], hd: 0 }), 3], [up(SF), 5], [up({ ...SF, hn: [-11, -55], hf: [14, -57], face: 'snarl' }), 3], [down({ hip: [-0.4, -2.4] }), 6], [up({ hip: [-0.8, 0], face: 'snarl', lean: 0, hn: [-14, -44], hf: [17, -44], hd: 0 }), 3]], { loop: true });
const ARMS = { hn: [2, -38.6], zN: 4, hf: [-4, -39.6], handF: 'open', zF: 18 };
C1.huff = K([[{}, 4], [{ hip: [-0.2, -1.2], lean: 6, hf: [14, -40], hn: [4, -34], handF: 'open', handN: 'open', hd: 9, face: 'cross' }, 7], [{ hip: [-1, 0], lean: -3, ...ARMS, face: 'cross', yaw: 34 }, 5], [{ hip: [-1.6, 0.8], lean: -11, sy: 2, ...ARMS, hn: [1, -40], hf: [-5, -41], hold: 'high', yaw: 42 }, 6], [{ hip: [-1.6, 0.3], lean: -9, sy: 1, ...ARMS, hn: [1, -39.2], hf: [-5, -40.2], hold: 'high', yaw: 40 }, 24]]);
// the cup, thrown: it leaves his hand on the frame marked `throw`
C1.fling = K([[{ cup: 'N', hn: [9, -40], elN: 1, face: 'n', yaw: 34 }, 4], [{ cup: 'N', cupA: 160, dry: 1, hn: [9, -42], face: 'cross', hd: 8, yaw: 34, lean: 0 }, 6], [{ cup: 'N', cupA: 220, dry: 1, hn: [-14, -52], elN: -1, hip: [-2.4, -0.6], lean: -12, face: 'rage', yaw: 58, hf: [14, -44], handF: 'open', ff: [8, 5, -12] }, 7], [{ hn: [17, -52], handN: 'splay', zN: 6, hip: [1, -1], lean: 8, face: 'rage', yaw: 6, af: [-20, 30], ff: [9, ANK, 0], fn: peel(-5, 20) }, 3, 0, { ev: 'throw' }], [{ hn: [15, -34], handN: 'open', zN: 6, hip: [2, -2.6], lean: 18, face: 'rage', yaw: 0, af: [-36, 24], ff: [9, ANK, 0], fn: peel(-5, 26), kick: [1, -1.4] }, 8], [{ an: [6, 24], hip: [0.6, -0.8], lean: 5, face: 'snarl', yaw: 24, ff: [8, ANK, 0] }, 8], [{ face: 'cross', lean: -3 }, 12]]);
// ---- on the throne: the seat's top is 34 px over the floor, his hips at x = 0, and nothing of him reaches the ground
const SEAT = 34, HIPS = SEAT + 3.4 - HIP;
const sit = (o) => ({ seat: [SEAT, 9], drape: 11, cloak: false, hip: [0, HIPS], lean: -17, yaw: 46, yawP: 26, fn: [20, 31, -6], ff: [14.6, 22, 16], cup: 'N', hn: [10.4, -50], elN: 1, handN: 'cup', hf: [9, -43], handF: 'open', face: 'n', ...o });
const swirl = (i) => { const a = (i / 8) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return { hn: [10.6 + c * 1.6, -50 + s * 1.1], cupA: 180 - c * 13 - 4, fn: [20 + Math.sin(a) * 0.8, 31 + c * 1.2, -8 + s * 9], dsw: s * 0.5 }; };
C1.sit = K([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [sit({ ...swirl(i), br: i > 2 && i < 6 ? 1 : 0, sy: i > 2 && i < 6 ? 1 : 0, face: i === 6 ? 'blink' : i > 0 && i < 4 ? 'proud' : 'n', hd: i > 1 && i < 4 ? 8 : 0 }), i === 6 ? 6 : 12]), { loop: true });
C1.sit_talk = K([[sit({ face: 'talk', hn: [13, -51], cupA: 172 }), 6], [sit({ face: 'wide', hn: [17, -55], cupA: 164, lean: -14, sy: 1 }), 8], [sit({ face: 'talk', hn: [15, -53], cupA: 176, lean: -14 }), 6], [sit({ face: 'ask', hn: [11, -52], cupA: 188, lean: -17, hf: [14, -44], handF: 'cup' }), 8], [sit({ face: 'wide', hn: [15.6, -47], cupA: 150, lean: -11, hf: [17, -46], handF: 'open', hd: 8 }), 8], [sit({ face: 'n', hn: [12, -49], cupA: 176, lean: -15, hf: [12, -43] }), 8], [sit({ face: 'proud', hd: -8, lean: -20, hn: [11, -51], cupA: 184, sy: 1 }), 12]], { loop: true });
C1.sit_drink = K([[sit({}), 4], [sit({ hn: [8, -53], cupA: 190, face: 'n', lean: -16 }), 6], [sit({ hn: [7.4, -57], cupA: 206, face: 'proud', lean: -18, zN: 10 }), 6], [sit({ hn: [8.6, -61], cupA: 246, face: 'shut', hd: -8, lean: -24, zN: 10, dry: 1 }), 12], [sit({ hn: [8.4, -61.4], cupA: 252, face: 'shut', hd: -8, lean: -25, zN: 10, dry: 1 }), 10], [sit({ hn: [9, -54], cupA: 192, face: 'proud', lean: -18, zN: 6 }), 7], [sit({ hn: [12, -48], cupA: 176, face: 'smile', lean: -15 }), 12]]);
const bolt = { hip: [1, HIPS], lean: 5, yaw: 34, ff: [21, 27, -12], fn: [21, 25, -14], drape: 11 };
C1.sit_up = K([[sit({}), 3], [sit({ hd: -8, face: 'brow', lean: -20, hn: [10, -51] }), 6], [sit({ ...bolt, lean: 9, sy: 2, face: 'shock', hn: [15, -53], cupA: 150, slop: 1, hf: [9, -36.4], handF: 'splay' }), 4], [sit({ ...bolt, lean: 6, sy: 1.4, face: 'shock', hn: [15, -51], cupA: 196, slop: 3, hf: [9, -36.4], handF: 'splay' }), 5], [sit({ ...bolt, sy: 1, face: 'rage', hn: [14.6, -50], cupA: 176, slop: 5.5, hf: [9, -36.4], handF: 'fist' }), 8], [sit({ ...bolt, lean: 3, face: 'snarl', hn: [14.4, -49], cupA: 180, hf: [9, -36.4], handF: 'fist' }), 24]]);
// down off it. He goes 16 px ahead of where he sat (`on` in the clip) and arrives a little sooner than he meant to
const J = 16, off = (x, o) => { const q = { ...o }; for (const k of ['hip', 'fn', 'ff', 'hn', 'hf']) if (q[k]) q[k] = [q[k][0] + x, ...q[k].slice(1)]; return q; }, land = (o) => off(J, { hip: [-0.8, 0], fn: [-5, ANK, 0], ff: [6.4, ANK, 0], hn: [-6.4, -30], hf: [6.4, -37.6], ...o });
C1.hop = K([[{ ...sit({ cup: 0, lean: 0, hn: [-3, -36.6], handN: 'open', hf: [8, -36.6], handF: 'open', ff: [16, 23, 10], fn: [17, 24, 8], elN: 1, face: 'brow' }) }, 6], [{ seat: [SEAT, 9], hip: [6, HIPS - 0.4], lean: 12, yaw: 34, hn: [-2, -36.4], hf: [10, -36.4], ff: [21, 21, 14], fn: [20, 20, 16], face: 'cross', hd: 8 }, 6], [{ seat: [SEAT, 9], hip: [12, HIPS - 2.6], lean: -8, yaw: 40, hn: [0, -42], hf: [22, -46], handF: 'splay', handN: 'splay', ff: [22, 15, 22], fn: [19, 14, 24], face: 'shock' }, 4], [off(J, { hip: [-1, 6.5], lean: -4, hn: [-15, -56], elN: -1, hf: [15, -59], handF: 'splay', handN: 'splay', ff: [5, 10, 28], fn: [-4, 8, 30], face: 'shock', kick: [0, -1.4] }), 5], [off(J, { hip: [-0.4, 3], lean: 0, hn: [-14, -57], elN: -1, hf: [16, -58], handF: 'splay', handN: 'splay', ff: [6, 6, 16], fn: [-4, 5, 14], face: 'shock', kick: [0, -0.6] }), 3],
  [land({ hip: [0, -8.6], lean: 26, hn: [8, -22], handN: 'open', hf: [17, -24], handF: 'splay', face: 'slip', hd: 0, sy: -1 }), 6], [land({ hip: [3.4, -3], lean: 14, fn: peel(-5, 34), ff: [13, ANK, 0], hn: [-10, -40], elN: -1, handN: 'splay', hf: [18, -40], handF: 'splay', face: 'slip' }), 5], [land({ hip: [-2.6, -1], lean: -13, fn: [-5, ANK, 0], ff: [8, 6, -18], hn: [-14, -46], elN: -1, handN: 'splay', hf: [13, -48], handF: 'splay', face: 'slip' }), 5], [land({ hip: [-0.6, -0.4], lean: 0, hf: [11.4, -56], handF: 'pinch', zF: 6, face: 'slip' }), 7], [land({ lean: -3, hf: [9.6, -61], handF: 'pinch', zF: 6, face: 'cross' }), 6], [land({ lean: -7, sy: 1, hip: [-1, 0.2], face: 'proud', hd: -8 }), 9]]);
C1.hop.on = J;
// ---- the change: the cloak goes across him and shuts
C1.shut = K([[{}, 3], [{ hip: [-1, 0.4], lean: -6, yaw: 50, hn: [-17, -44], face: 'cross', sailN: { foot: [-4, -3], hem: [-20, -8], belly: 3, wave: 1 } }, 6], [{ hip: [-0.6, -0.6], lean: 2, yaw: 20, hn: [12, -50], zN: 8, face: 'cross', hd: 8, sailN: { foot: [-9, -3], hem: [10, -5], belly: 2, wave: 0.6, red: false, z: 12, g: G.back } }, 4], [{ hip: [-0.4, -1.6], lean: 6, yaw: 6, hn: [9, -54], zN: 10, face: 'shut', hd: 8, sailN: { foot: [-10, -2], hem: [10, -3], belly: 1.4, wave: 0.6, red: false, z: 14, g: G.back } }, 5], [{ shroud: 1.6, hip: [-0.4, -1.6], lean: 6, hold: 'bow', face: 'shut', hy: -1 }, 6], [{ shroud: 1, hip: [-0.4, -2.6], lean: 8, hold: 'bow', face: 'dark' }, 7], [{ shroud: 0.7, hip: [-0.4, -3.4], lean: 9, hold: 'bow', face: 'dark', dark: 2 }, 20]]);
// ---- telling a tale (src/prologue.js, src/lanternshow.js): an arm to the picture; behind his hand; at what is funny; at what is not; and the snap
C1.tell = K([[{ face: 'talk', hf: [16, -40], handF: 'open', lean: -2, yaw: 36 }, 7], [{ face: 'wide', hf: [23, -49], handF: 'open', lean: -4, sy: 1, yaw: 30, hn: [-9, -32] }, 9], [{ face: 'talk', hf: [24, -46], handF: 'open', lean: -1, yaw: 28, hn: [-9, -31] }, 7], [{ face: 'n', hf: [19, -39], handF: 'cup', lean: 1, yaw: 32 }, 7], [{ face: 'ask', hf: [14, -44], handF: 'pinch', hn: [-13, -41], elN: -1, handN: 'open', lean: -3, yaw: 42 }, 8], [{ face: 'wide', hf: [20, -52], handF: 'splay', hn: [-16, -45], elN: -1, handN: 'splay', lean: -6, sy: 2, yaw: 46 }, 9], [{ face: 'proud', hf: [13, -42], handF: 'open', hn: [-10, -36], lean: -5, hd: -8, sy: 1 }, 10]], { loop: true });
C1.aside = K([[{ face: 'talk', hf: [9.4, -55], handF: 'open', zF: 10, lean: 7, hd: 8, yaw: 26 }, 7], [{ face: 'wry', hf: [9.4, -55], handF: 'open', zF: 10, lean: 8, hd: 8, yaw: 24 }, 9], [{ face: 'talk', hf: [9, -54], handF: 'open', zF: 10, lean: 8, hd: 8, yaw: 24, sy: 1 }, 7], [{ face: 'ask', hf: [9.4, -55], handF: 'open', zF: 10, lean: 6, hd: 8, yaw: 28 }, 9]], { loop: true });
C1.laugh = K([[{ face: 'wide', lean: -10, sy: 2, hd: -8, hn: [2, -30], handN: 'splay', zN: 6, hf: [13, -38], handF: 'open', yaw: 44 }, 5], [{ face: 'smile', lean: -7, sy: 0, hd: -8, hn: [2, -29], handN: 'splay', zN: 6, hf: [12, -36], handF: 'open', yaw: 42, hip: [-0.8, -0.8] }, 5], [{ face: 'wide', lean: -12, sy: 2, hd: -8, hn: [2, -30.6], handN: 'splay', zN: 6, hf: [14, -40], handF: 'splay', yaw: 46 }, 5], [{ face: 'smile', lean: -8, sy: 0, hd: -8, hn: [2, -29], handN: 'splay', zN: 6, hf: [12, -37], handF: 'open', yaw: 42, hip: [-0.8, -0.8] }, 5]], { loop: true });
C1.sigh = K([[{}, 6], [{ face: 'n', sy: 1, br: 1, lean: -5, hf: [7, -34], handF: 'open' }, 14], [{ face: 'shut', sy: -1.4, lean: 3, hd: 8, hip: [-0.8, -0.8], hn: [-6, -27], hf: [7, -26], handF: 'open', handN: 'open' }, 16], [{ face: 'n', sy: -1.6, lean: 5, hd: 8, hip: [-0.8, -1], hn: [-6, -26], hf: [7, -25], handF: 'open', handN: 'open' }, 40]]);
C1.snap = K([[{}, 4], [{ face: 'brow', hf: [11, -46], handF: 'open', lean: -3, yaw: 34 }, 7], [{ face: 'proud', hf: [16, -61], handF: 'pinch', lean: -7, sy: 1.6, hd: -8, yaw: 44, hn: [-8, -31] }, 20], [{ face: 'proud', hf: [16.4, -62], handF: 'pinch', lean: -8, sy: 2, hd: -8, yaw: 46, hn: [-8, -31] }, 7], [{ face: 'smile', hf: [18, -57], handF: 'fist', lean: -5, sy: 1, yaw: 38, hn: [-8, -31] }, 3, 0, { ev: 'snap' }], [{ face: 'smile', hf: [18.6, -56], handF: 'point', lean: -4, sy: 1, yaw: 36, hn: [-8, -31] }, 22]]);
// ---- beaten: one knee down, the cloak in rags
const knee = (o) => ({ rag: 1, hip: [-1, -15.6], lean: 12, yaw: 32, yawP: 20, fn: [-14, 4, 150], ff: [11, ANK, 0], hn: [3, -14], handN: 'open', hf: [11, -20], handF: 'open', face: 'hurt', ...o });
C1.kneel = K([[knee({ lean: 47, hip: [-2, -17], hn: [15, -2.6], handN: 'splay', hf: [10, -16], hold: 'bow', hx: -1, hy: 1 }), 34], [knee({ lean: 45, hip: [-2, -16.8], hn: [15, -2.6], handN: 'splay', hf: [10, -16.4], hold: 'bow', hx: -1, sy: 1, br: 1 }), 30]], { loop: true });
const fing = (x, y, o) => knee({ hf: [x, y], handF: 'point', hn: [2, -15], ...o });
C1.lecture = K([[fing(13, -40, { face: 'hurtTalk' }), 9], [fing(14.4, -43, { face: 'wide', lean: 8, sy: 1 }), 9], [fing(13, -40.6, { face: 'n', lean: 10 }), 9], [fing(15, -42.4, { face: 'talk', lean: 12, hd: 8 }), 9], [fing(16.4, -39.6, { face: 'ask', lean: 15, hd: 8 }), 10], [fing(14, -41, { face: 'talk', lean: 10 }), 9], [fing(13, -43.4, { face: 'proud', lean: 6, hd: -8, sy: 1 }), 16], [fing(13, -41, { face: 'hurt', lean: 10 }), 9]], { loop: true });
const size = (w, y, o) => knee({ hn: [9 - w * 0.2, y + 7], hf: [12 + w, y + 5], handN: 'splay', handF: 'splay', zN: 4, lean: 9, ...o });
C1.lecture2 = K([[size(4, -30, { face: 'talk', hd: 8 }), 10], [size(3, -31, { face: 'n', hd: 8 }), 9], [size(8, -32, { face: 'talk', lean: 6 }), 6], [size(13, -34, { face: 'wide', lean: 2, sy: 1 }), 12], [size(12, -33, { face: 'ask', lean: 3 }), 10], [size(7, -31, { face: 'talk', lean: 7 }), 7]], { loop: true });
C1.last = K([[knee({ face: 'hurt', hold: 'bow', lean: 16, hn: [3, -13] }), 10], [knee({ face: 'hurt', lean: 12, hd: 0 }), 8], [knee({ face: 'n', lean: 8, hd: -8, hf: [12, -19] }), 8], [knee({ face: 'smile', lean: 5, hd: -8, hf: [12, -19] }), 30]]);
// ---- to the belt only: sunk in the biggest of himself, conducting it. y = 0 is the cut
// (he is drawn standing, and all of him from the belt down is left out: CUT is where, over his soles)
const CUT = Math.round(HIP) + 3, half = (o) => { const q = { half: true, skirt: false, hip: [0, 0], hn: [8, -24], hf: [14, -26], lean: 0, yaw: 44, handN: 'pinch', handF: 'pinch', ...o }; return { ...q, hn: [q.hn[0], q.hn[1] - CUT], hf: [q.hf[0], q.hf[1] - CUT] }; };
C1.conduct = K([[half({ lean: -9, hn: [-13, -30], elN: -1, hf: [15, -33], face: 'rage', hd: -8, sy: 2 }), 6], [half({ lean: -11, hn: [-10, -35], elN: -1, hf: [12, -36], face: 'wide', hd: -8, sy: 2 }), 6], [half({ lean: 9, hn: [-10, -8], hf: [17, -10], face: 'snarl', hd: 8 }), 5], [half({ lean: 12, hn: [-5, -5], hf: [13, -6], face: 'cross', hd: 8 }), 7], [half({ lean: 6, yaw: 16, hn: [16, -13], zN: 6, hf: [18, -32], face: 'rage' }), 6], [half({ lean: -2, yaw: 62, hn: [-17, -19], elN: 1, hf: [20, -27], handF: 'splay', handN: 'splay', face: 'wide', sy: 1 }), 7], [half({ lean: 4, yaw: 24, hn: [12, -14], zN: 6, hf: [17, -31], face: 'snarl' }), 5], [half({ lean: -5, yaw: 50, hn: [-15, -24], elN: -1, hf: [18, -22], face: 'rage', sy: 1 }), 6]], { loop: true });
C1.conduct_oh = K([[half({ lean: -3, hn: [-13, -28], elN: -1, hf: [16, -30], face: 'wide' }), 5], [half({ lean: 2, hn: [-8, -14], hf: [15, -16], face: 'shock', hd: 8 }), 8], [half({ lean: 11, hn: [4, -16.4], zN: 10, hf: [16, -15.4], handN: 'splay', handF: 'splay', face: 'oh', hold: 'down', sy: 2, yaw: 32 }), 6], [half({ lean: 14, hn: [5, -15], zN: 10, hf: [16, -14], handN: 'splay', handF: 'splay', face: 'oh', hold: 'down', sy: 2, yaw: 30 }), 24]]);
VELSCOUR.clips = {}; for (const [k, c] of Object.entries(C1)) { const n = c.on; VELSCOUR.clips[k] = dress(VELSCOUR, c); if (n) VELSCOUR.clips[k].on = n; }
// ---- pieces: the circlet, and the cup as it tumbles (its mouth a step of 45 degrees on in each) and as it ends
const CROWNL = { Y: GOLD[4], G: GOLD[3], g: GOLD[2], d: GOLD[1], W: GOLD[5], R: E.flame[4], S: E.flame[2] };
const inked = (im) => { const o = new Img(im.w + 2, im.h + 2); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const c = im.get(x - 1, y - 1); if (c) o.px(x, y, c); else if (im.get(x - 2, y - 1) || im.get(x, y - 1) || im.get(x - 1, y - 2) || im.get(x - 1, y)) o.px(x, y, INK); } return o; };
const CROWNS = {
  level: [7, 6, `
    ...Y.....Y....
    Y..GY.Y..GY..Y
    GY.GGdGYdGGdYG
    YYYYYYYYYYYYSR
    gGGgGGgGGgGGRS
    .dgggggggggdd.`],
  tip: [7, 9, `
    ..Y...........
    .YGY..Y.......
    .GGG..GY......
    .YYYdYGG..Y...
    ..gGYYYYdYGY..
    ...dgGGYYYGG.Y
    .....dgGGYYYYG
    .......dgGGYSR
    .........dggRS`],
  back: [7, 7, `
    ..........Y...
    ......Y..YG...
    ..Y..YG.dGG.Y.
    .YG.dGGYYYYYSR
    .GGYYYYYYGGGRS
    YYYYGGGGggd...
    gGGgggdd......`] };
const crownOf = (k) => { const [px, py, g] = CROWNS[k]; return { img: inked(grid(g, CROWNL)), ox: px + 1, oy: py + 1 }; };
const cupPic = (i) => { const { F } = frameOf({ draw: (V) => cup(V, [0, -14], 0, 180 - i * 45, false) }, { g: {} }, [32, 36, 16, 30]); return { img: F.img, ox: 16, oy: 16 }; };
const CUPX = { ...CROWNL, r: RED[2], q: RED[3], w: RED[4] };
export const PIECES = {
  ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => ['cup' + i, cupPic(i)])),
  // snapped at the stem: the bowl over on its side, the foot rolled off from it, and what was in it
  cup_break: { img: inked(grid(`
    .......w..........w......
    ......wq....w.....q......
    .w........w.q.........w..
    .qw..YYYY............wq..
    ....YWYYGG......dY.......
    ...qYWYGGGgd....GY..w....
    ..qqdYGGGggdgG..GG.wq....
    .rqqdGGGggd..d..gG.......
    rrqqqdggggqqqrrqdgqqrr...
    .rrrqqqqrrrrrqqqqrrrr....`, CUPX)), ox: 12, oy: 10 },
  crown: crownOf('level'),
};
// ---- and the end of him. He goes from the edges in and from the crown down, as cinders: each clump of him glows, comes
// off and drifts up, smaller as it burns out. The circlet keeps, and drops, and rocks, and lies there
export const pictureOf = (fr) => { if (fr.pic) return { ...fr.pic, anchors: {} }; const { F } = frameOf(VELSCOUR, fr.pose, VELSCOUR.size); return { img: F.img, ox: F.ox, oy: F.oy, anchors: F.anchors }; };
function dustClip() {
  const end = pictureOf(VELSCOUR.clips.last.frames.at(-1)), { img, ox, oy } = end, W = img.w, H0 = img.h, gold = new Set([E.gold[2], E.gold[3], E.gold[4], E.flame[4], E.flame[2]]), hd = end.anchors.head;
  let top = H0, bot = 0; for (let y = 0; y < H0; y++) for (let x = 0; x < W; x++) if (img.get(x, y)) { top = Math.min(top, y); bot = Math.max(bot, y); }
  const isCrown = (x, y) => gold.has(img.get(x, y)) && Math.abs(x - ox - hd[0]) < 11 && y - oy < hd[1] + 4 && y - oy > hd[1] - 9;
  // how deep in him a pixel lies, and so when it goes
  const deep = new Float32Array(W * H0).fill(99); for (let y = 0; y < H0; y++) for (let x = 0; x < W; x++) if (!img.get(x, y)) deep[y * W + x] = 0;
  for (let r = 0; r < 12; r++) for (let y = 1; y < H0 - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; deep[i] = Math.min(deep[i], 1 + Math.min(deep[i - 1], deep[i + 1], deep[i - W], deep[i + W])); }
  const when = (x, y) => { const cx = (x + (y >> 1) % 3) >> 2, cy = y >> 1; return clamp(0.66 * ((y - top) / (bot - top)) + 0.3 * clamp(deep[y * W + x] / 7) + 0.26 * hash(cx, cy, 41) - 0.06, 0.02, 1); };
  const bits = []; for (let y = top; y <= bot; y += 3) for (let x = 0; x < W; x += 4) { let n = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (img.get(x + i, y + j) && !isCrown(x + i, y + j)) n++; if (n > 5 && hash(x, y, 7) < 0.62) bits.push({ x, y, w: when(x + 1, y + 1), s: hash(x, y, 19), v: hash(x, y, 23) }); }
  const HOT = [E.flame[4], E.flame[3], E.flame[2], E.flame[1], E.flame[0]], SHAPE = [['.##', '###', '#..'], ['.#.', '###', '.#.'], ['##.', '.##'], ['.#', '##'], ['##', '.#']];
  const out = [], T = [0.1, 0.24, 0.39, 0.54, 0.69, 0.84, 1.02, 1.3], D = [6, 6, 6, 6, 6, 7, 9, 40];
  const fall = [null, null, null, ['level', 10], ['tip', 34], ['tip', -1], ['back', -1], ['level', 0]];
  T.forEach((t, k) => { const im = new Img(W, H0), next = 0.15;
    for (let y = top; y <= bot; y++) for (let x = 0; x < W; x++) { const c = img.get(x, y); if (!c) continue; if (isCrown(x, y)) { if (!fall[k]) im.px(x, y, c); continue; } const w = when(x, y); if (w < t) continue; im.px(x, y, w < t + 0.035 ? HOT[0] : w < t + 0.075 ? HOT[1] : w < t + next ? (c === INK ? E.flame[0] : HOT[2]) : c); }
    if (k < 7) for (const b of bits) { const age = (t - b.w) / 0.15; if (age < 0 || age > 3.4) continue; const a = Math.floor(age), sh = SHAPE[Math.min(4, a + (b.v > 0.6 ? 1 : 0))], x = Math.round(b.x + (b.s - 0.35) * 5 * age + Math.sin(age * 1.7 + b.v * 6) * 1.6), y = Math.round(b.y - 5.5 * age * (0.6 + b.v * 0.8) - 1), c = HOT[Math.min(4, a + (b.s > 0.5 ? 1 : 0))]; sh.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') im.px(x + i, y + j, c); }); }
    if (fall[k]) { const [kind, dy] = fall[k], cr = crownOf(kind), cx = ox + hd[0] + (k > 4 ? 3 : 1), cy = dy > 0 ? oy + hd[1] + dy - 2 : oy; im.blit(cr.img, cx - cr.ox, cy - cr.oy); }
    out.push({ t: D[k], pic: { img: im, ox, oy } }); });
  return { frames: out, loop: false, crown: [hd[0] + 3, 0] };
}
VELSCOUR.clips.dust = dustClip();

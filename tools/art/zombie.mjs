import {harness} from './foes/_recast.mjs';
import { deadKit, headSprite, headAt, GK } from './zombie_kit.mjs';
import {orders, register} from './foes/_orders.mjs';
import { DEAD, bakeDead } from './foes/redo/dead/_bake.mjs';
// The risen dead of Castle Velscour. Three different bodies, not one:
//   Gravewalker  bent low, long arms dragging, burial rags gone to mould, the grave-bell still corded to its wrist
//   Mourner      upright and narrow in an ash-violet winding sheet, cowled, hair over the face, the jaw bound shut
//   Gate Corpse  tall and broad in a rusted kettle helm and gambeson, arrows in the back, a broken halberd haft in hand
// The Gravewalker and the Mourner are painted, clip by clip, in foes/redo/dead/ (walker.mjs, mourner.mjs; _bake.mjs lays
// them into this sheet): what is still keyed for them in this file and in zombie_kit.mjs is the old painter's, and nothing
// of it reaches the sheet. The Gate Corpse is painted here by the recast's harness, exactly as on 18 December.
// Each has its own skeleton, walk, attack and wounds. Heads, hands and feet are pixelled by hand as character
// grids (several angles each, picked by the pose); limbs and cloth are rasterised at the angle each frame needs.
import { Img, C, grid, clamp, lerp, Atlas, sheet, hash, bayer } from './px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, ik2, blend, len, LIGHT } from './rig.mjs';
import { ZOMBIE as Z, GORE, INK, ENV } from './palette.mjs';

const VOID = C('#0e0814'), WHITE = C('#ffffff'), BL = GORE.blood;
const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
const seg = (L, a, b, w0, w1, R, bias = 0) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }));
const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };

// ------------------------------------------------------------------------------------------------ kinds
const KINDS = {
  walker: {
    d: { T: 17, UA: 11, FA: 11.5, TH: 12, SH: 11.5, ANK: 3, shN: -1.2, shF: 2.2, shD: 2 },
    flesh: Z.flesh, cloth: Z.rag, leg: Z.rag, rim: Z.rag[4], eye: Z.eye, eye2: Z.eyeGlow,
    tw: [8, 8.5, 11, 8], aw: [5, 3.5, 3.8, 2.5], lw: [6.2, 4.5, 4, 2.7], neck: 3,
    base: { hip: [0, 19.5], lean: 36, curl: 26, head: 'level', an: [6, 16], af: [70, -22], fn: [5, 0, 0], ff: [-5, 0, 0], sway: 0 },
  },
  mourner: {
    d: { T: 20, UA: 10, FA: 9.5, TH: 14, SH: 13.5, ANK: 2.5, shN: -0.8, shF: 1.6, shD: 2.2 },
    flesh: Z.fleshB, cloth: Z.shroud, leg: Z.shroud, rim: Z.shroud[4], eye: Z.eye, eye2: Z.eyeGlow,
    tw: [7, 6.4, 7.6, 7.4], aw: [3.4, 2.8, 2.6, 2], lw: [4, 3.2, 2.8, 2.2], neck: 2.6,
    base: { hip: [0, 28], lean: 6, curl: 14, head: 'hang', an: [-4, 118], af: [10, 12], fn: [3, 0, 0], ff: [-3, 0, 0], sway: 0 },
  },
  guard: {
    d: { T: 22, UA: 11.5, FA: 11, TH: 15.5, SH: 15, ANK: 4, shN: -1.5, shF: 3.2, shD: 2.6 },
    flesh: Z.fleshC, cloth: Z.gambeson, leg: Z.hose, rim: Z.gambeson[4], eye: Z.eyeGlow, eye2: Z.rust[2],
    tw: [11, 11, 13, 12], aw: [6.2, 5.2, 4.8, 3.8], lw: [7, 5.6, 5.6, 4.6], neck: 4,
    base: { hip: [0, 32.5], lean: 4, curl: 6, head: 'level', an: [-6, 22], af: [16, 24], fn: [5, 0, 0], ff: [-5, 0, 0], sway: 0, haft: { drag: 1, g: 5 } },
  },
};
const HAFT = 38;
const pal = (k, far = false) => {
  const f = far ? [k.flesh[0], k.flesh[0], k.flesh[1], k.flesh[2], k.flesh[3]] : k.flesh, c = k.cloth;
  return { 1: f[0], 2: f[1], 3: f[2], 4: f[3], 5: f[4], a: c[0], b: c[1], c: c[2], d: c[3], e: c[4], h: Z.hair[0], H: Z.hair[1], j: Z.hair[2], k: k === KINDS.walker ? INK : VOID, o: k.eye, O: k.eye2, X: BL[3], Y: BL[2], z: Z.rot[0],
    t: Z.bone[2], T: Z.bone[3], s: Z.bone[1], S: Z.bone[2], r: Z.rot[1], R: Z.rot[2], u: Z.rust[0], v: Z.rust[1], w: Z.rust[2], x: Z.rust[3], y: Z.rust[4], g: ENV.iron[5], G: ENV.iron[3], l: Z.helm[0], i: Z.helm[1], I: Z.helm[2], f: Z.helm[3], F: Z.helm[4], W: Z.helm[5],
    m: Z.boot[1], M: Z.boot[2], n: Z.boot[3], N: Z.boot[4], D: Z.dirt[2], q: Z.dirt[3] };
};
const bonePal = { 1: Z.bone[0], 2: Z.bone[0], 3: Z.bone[1], 4: Z.bone[2], 5: Z.bone[2] };

// ------------------------------------------------------------------------------------------------ heads
// All face right. `at` is the pixel where the top of the neck meets the base of the skull.
const HEADS = {
  // A collapsed cheek, a single live coal under the brow and a torn
  // masseter. The open jaw hinges at the ear on the forward lunge.
  walker: {
    level: { at: [5, 10], g: `
      .....stt54...
      ...jst55443..
      ..jHj3455543.
      .jHH23334454.
      .HHh2432kkk3.
      hHh3221kOok5.
      hHh3r25t42k34
      h.h22344Rrkk.
      ..h12rRztTkT.
      ...112Rzkkzk.
      ....12r3tTt..
      ......12344..` },
    bite: { at: [5, 10], g: `
      .....stt54...
      ...jst55443..
      ..jHj3455543.
      .jHH23334454.
      .HHh2432kkk3.
      hHh3221kOok5.
      hHh3r25t42k34
      h.h22344Rrkk.
      ..h12rRztTkT.
      ...112Rzkk.k.
      ....12rzk....
      .....13Rrzt..
      ......23443..` },
    hang: { at: [5, 10], g: `
      ....jsst.....
      ..jHHstt54...
      .jHHj345554..
      .HHh23334453.
      hHh324323345.
      hHh2r21kkk43.
      h.h2232kOok3.
      ..h1234532k4.
      ...12rR43rk34
      ...112Rzstkk.
      ....12RzkkTt.
      .....132trk..
      ......1234...` },
    back: { at: [5, 11], g: `
      ......stt54..
      ....jst55443.
      ...jHj344554.
      ..jHH2332kk3.
      .jHH243kOok4.
      .Hh3223kk2345
      hHh3r2354Rkk.
      hHh22334rttT.
      h.h12rRzkk...
      ..h112Rzkkt..
      ...112r3st4..
      ....122343...
      .....12......` },
    down: { at: [2, 4], g: `
      ....jsst54..
      ..jHHst5544.
      .jHH23334453
      hHh3r22kkk43
      h.h2223kOok3
      ...12R34432.
      .....rRzsTt.` },
  },
  // The Mourner's face is hand-pixelled: a peaked cowl with a nape tail, two wet locks of hair hanging out of it
  // across the face and past the chin, ONE eye glint in the gap between them, and the pale strip that binds the jaw.
  mourner: {
    level: { at: [7, 13], g: `
      ......cddd.......
      ....bcdddeec.....
      ...bbccdddeed....
      ..abbcccddddee...
      ..abccdcwxxwdec..
      .abbcdcwassswec..
      .abbcdwa1kkk2wd..
      .abccdwkkoOkkwc..
      .abccdw1k2k23wc..
      ..abcdwa12k23wc..
      ..abcddw1ttt2wc..
      .aabbccw1kkk1wc..
      ..abbccwakkawd...
      ..aabcdcwwwwd....
      ....abccdddd.....` },
    hang: { at: [7, 16], g: `
      ..................
      ..................
      ..................
      ....bccdd.........
      ..abbcdddd........
      ..abbccddeec......
      .abbccccddee......
      .abbcddcwdddd.....
      .abbcdcwaxxwee....
      .abccdwa1sssdec...
      ..accdwkkkkkwec...
      ..abcdw1koOk2wd...
      .aabcdwa12k2kwc...
      ..abbcdw12k23wc...
      ..abbccw1ttt3wc...
      ...abccwakkk2wc...
      ....abdcwkka1wc...
      ......ccdwwwwd....
      .........dddd.....
      ..................
      ..................` },
    back: { at: [7, 16], g: `
      ..................
      ..................
      .........d........
      ......cddeecd.....
      ......ddddeeee....
      ....bccddddddec...
      ...bbcccdxxwwec...
      ...bbcdcwsss2wd...
      ..abcccwakkkkwc...
      ..abcdwa1oOk3wc...
      .abbcdwkk2k23wc...
      .abccdw1k2k22wc...
      .abccdwa1ttt1wc...
      .abbcddw1kkkwd....
      ..abcdcw1kkad.....
      ..abbccwawww......
      .aabbcdcwddd......
      ..aabcccd.........
      ..a.ab............
      ..................
      ..................` },
    down: { at: [1, 4], g: `
      ...abbccdd.......
      .aabccddddee.....
      abbccdddeeeeed...
      abccddeeeeeeeeh..
      .abccdcahHhT4Hh..
      ..abdahHhHST3hHh.
      ...ahHh.hH.hH.hHh` },
  },
  // The Gate Corpse wears an iron kettle helm: flat crown, wide straight brim with a lit top edge and a dark
  // underside, steel-grey with rust blooming up from the brim, one glint.
  guard: {
    level: { at: [5, 11], g: `
      ..viIIFWWFFi...
      ..viIFFFWWFFi..
      .viIIffFWWFfIi.
      .iivwwvfwfwvii.
      IfFFFi.FFwFFf..
      .luvi..lliivu..
      ..ibc1kkkk23...
      ..iIc12kok34...
      ..iIdM234k4k...
      ...cdM23tTtT...
      ...bcdMkkkk....
      ....bc1MtTt....
      .....b1223.....` },
    shut: { at: [5, 10], g: `
      ..viIIFWWFFi...
      ..viIFFFWWFFi..
      .viIIffFWWFfIi.
      .iivwwvfwfwvii.
      IfFFFi.FFwFFf..
      .luvi..lliivu..
      ..ibc1kkkk23...
      ..iIc12kok34...
      ..iIdM234k4k...
      ...cdM23tTtT...
      ...bcdMktTt....
      ....bc1223.....` },
    hang: { at: [5, 11], g: `
      .....iIfffFi....
      ....iIIfFWWFi...
      .viIIffFWWFfIi..
      IfFivIIfffvwi...
      .lIfFFFvwIfffi..
      ...liIfFFFFFFFFf
      ...b1lliiiivull.
      ...bc12kkok4l...
      ...bdM23k4k.....
      ...cdM2tTt......
      ...bcdMkkT......
      ....bc1Mtt......
      .....b122.......` },
    back: { at: [5, 10], g: `
      ...iIffFi......
      ..iIfFWWFi...Ff
      ..iIIfFFffiFFfl
      .ivIIffffFFfil.
      IfFFFFFFFfiil..
      liuviilllkk23..
      .llbc.1kok34...
      ...bcd123k44kT.
      ...bcdM2334kkT.
      ....bcdM23kktT.
      ....bcd1M2334..
      .....bc.1223...` },
    down: { at: [1, 5], g: `
      ....iIfFFi....
      ..iIIfFWFffi..
      .iIvwIfffffIIf
      IfFFFFFFFFFflF
      bcliiuviiillf.
      bcd1kkk23.ll..
      .cdM2kok4.....
      ..dMtTk4......` },
    // helm gone, lying on its back: crown to the left, face to the sky, jaw fallen open
    lieup: { at: [11, 5], g: `
      ...344..4.....
      ..34455k4tT...
      .23445ko4kk3..
      .23444444tT23.
      .1233334432bc.
      ..11223322bcd.
      ....1122.bccd.` },
  },
};
HEADS.mourner.shut = { at: HEADS.mourner.level.at, g: HEADS.mourner.level.g.replace('o', '2') };
// the helm on its own, for when it leaves the head: sitting on its brim, and tipped as it rolls
const HELM = {
  up: { at: [7, 5], g: `
      ..viIIFWWFFi...
      ..viIFFFWWFFi..
      .viIIffFWWFfIi.
      .iivwwvfwfwvii.
      IfFFFi.FFwFFf..
      .luvi..lliivu..` },
  tip: { at: [7, 5], g: `
      ...iIffFi......
      ..iIfFWWFi...Ff
      ..iIIfFFffiFFfl
      .ivIIffffFFfil.
      IfFFFFFFFfiil..
      liuviilll......` },
};
// hands: `at` is the wrist. hang = fingers down, claw = reaching forward, up = raised, plant = flat on the ground, fist
const slackHand = { at: [2, 0], g: `
  .345..
  23454.
  234453
  23.4.3
  .s.5..
  .t....` };
const HANDS = {
  hang: { at: [2, 0], g: `
    .344.
    23445
    23445
    2.4.5
    2.3.4
    ..3..` },
  claw: { at: [0, 2], g: `
    ....45.
    .3445.5
    3444...
    2344555
    .2345..
    ...3.45` },
  up: { at: [2, 5], g: `
    ..4..
    3.4.5
    3.4.5
    23445
    23445
    .234.` },
  plant: { at: [1, 0], g: `
    .344...
    2344555
    123.4.5` },
  fist: { at: [1, 1], g: `
    .344.
    23445
    23445
    .234.` },
};
// feet: `at` is the ankle (top of the grid). flat has heel, arch and toes; tip = heel lifted; heel = toes lifted; drag = dragged on its top
const FEET = {
  bare: {
    flat: { at: [2, 0], g: `
      .234....
      .2344...
      12344554
      1.233445` },
    tip: { at: [1, 0], g: `
      234...
      2344..
      .2344.
      ..3455
      ...345` },
    heel: { at: [2, 0], g: `
      .234..45
      .2344455
      .23445..
      ..234...` },
    drag: { at: [5, 0], g: `
      ....234
      ...2344
      .234455
      1223445` },
  },
  boot: {
    flat: { at: [3, 0], g: `
      .mMnn....
      .mMMn....
      .mMMnn...
      mmMMMnnN.
      mm.mmMMMn` },
    tip: { at: [2, 0], g: `
      mMnn...
      mMMn...
      .mMMn..
      .mmMMnN
      ..mmMMn` },
    heel: { at: [3, 0], g: `
      .mMnn..N.
      .mMMn.nN.
      .mMMMnn..
      .mmMMn...
      ..mm.....` },
    drag: { at: [5, 0], g: `
      ...mMnn
      ...mMMn
      .mMMMnn
      mmMMMn.` },
  },
};
const G_ = new Map();
const spr = (src, k, far = false, bone = false) => { const key = src.g + k.flesh[2] + far + bone; if (!G_.has(key)) G_.set(key, grid(src.g, bone ? { ...pal(k, far), ...bonePal } : pal(k, far))); return G_.get(key); };
// stamp a grid with its anchor on point q; flip mirrors it about the anchor
const stamp = (L, im, at, q, flip = false) => L.blit(im, Math.round(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), Math.round(q[1]) - at[1], { flip });

// ------------------------------------------------------------------------------------------------ skeleton
// two-bone IK that lets the caller choose which way the middle joint folds
function ik(root, tgt, l1, l2, pick) {
  let dx = tgt[0] - root[0], dy = tgt[1] - root[1], d = Math.hypot(dx, dy); const dmax = l1 + l2 - 0.01, dmin = Math.abs(l1 - l2) + 0.01;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } else if (d < dmin) { const q = dmin / (d || 1); dx = (dx || 0.01) * q; dy *= q; d = dmin; }
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), b = Math.atan2(dy, dx);
  const j1 = [root[0] + l1 * Math.cos(b + a), root[1] + l1 * Math.sin(b + a)], j2 = [root[0] + l1 * Math.cos(b - a), root[1] + l1 * Math.sin(b - a)];
  return { mid: pick(j1, j2) ? j1 : j2, end: [root[0] + dx, root[1] + dy] };
}
function solve(k, p) {
  const d = k.d, hip = [p.hip[0], -p.hip[1]], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, d.T * 0.5), neck = add(mid, u2, d.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -d.shD), f2, d.shN), shF = add(add(neck, u2, -d.shD), f2, d.shF);
  const arm = (sh, a, tgt, side) => {
    if (tgt) { const r = ik(sh, [tgt[0], -tgt[1]], d.UA, d.FA, side === 'back' ? (a, b) => a[0] < b[0] : (a, b) => a[1] < b[1]); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), d.UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), d.FA) };
  };
  const leg = (root, f) => { const r = ik(root, [f[0], -f[1] - d.ANK], d.TH, d.SH, (a, b) => a[0] > b[0]); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0, drag: f[3] }; };
  const armN = arm(shN, p.an, p.anT, p.anS);
  let hf = p.haft;
  if (hf && (hf.drag || hf.fwd)) { const hh = -armN.hand[1] - 1, c = clamp(hh / (HAFT - hf.g), -1, 1), a = (Math.acos(c) * 180) / Math.PI; hf = { ...hf, a: hf.fwd ? a : -a }; }
  let afT = p.afT; if (hf && hf.f !== undefined) { const q = add(armN.hand, dir(hf.a), hf.f - hf.g); afT = [q[0], -q[1]]; }
  // a point in the torso: u px up the spine from the hip, v px forward of it
  const at = (u, v = 0) => (u < d.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - d.T / 2), f2, v));
  return { hip, mid, neck, u1, u2, f1, f2, at, haft: hf, armN, armF: arm(shF, p.af, afT, p.afS), legN: leg(add(hip, f1, 0.6), p.fn), legF: leg(add(hip, f1, -0.8), p.ff) };
}

// ------------------------------------------------------------------------------------------------ parts
function hand(L, k, el, hd, far, style, bone) {
  const u = unit(el, hd), ang = (Math.atan2(u[0], u[1]) * 180) / Math.PI; // 0 down, 90 forward, 180 up
  let s = style, flip = false;
  if (!s) { if (Math.abs(ang) <= 38) s = 'hang'; else if (Math.abs(ang) >= 132) s = 'up'; else { s = 'claw'; flip = ang < 0; } }
  const h = k === KINDS.walker && !far && s === 'hang' ? slackHand : HANDS[s]; stamp(L, spr(h, k, far, bone), h.at, hd, flip);
}
// the far forearm is stripped to radius and ulna: two thin bones with a gap, knuckled at both ends
function bones(L, a, b) {
  const u = unit(a, b), n = [-u[1], u[0]], B = Z.bone;
  for (const [s, c] of [[-1.1, B[1]], [1.1, B[2]]]) L.line(a[0] + n[0] * s, a[1] + n[1] * s, b[0] + n[0] * s, b[1] + n[1] * s, c);
  for (const q of [a, b]) { L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, B[2]); L.px(Math.round(q[0]), Math.round(q[1]) - 1, B[3]); }
}
// a strip of cloth hanging from q: w px wide, n px long, swung by sway
function strip(L, q, w, n, sway, R, seed = 0) {
  const pts = [q, [q[0] - sway * 0.4, q[1] + n * 0.5], [q[0] - sway, q[1] + n]];
  ribbon(L, pts, [w, w, w - 0.6], (s, u, x, y) => (u > n - 1.2 && hash(x, seed) > 0.5 ? 0 : tone(R, 0.42 - s * 0.3 + (u < 2 ? 0.2 : 0))), { flat: true });
}
// a cut end, w px across: a dark rim where the skin stops, wet red, the bone standing proud of it, one ragged tag
function wound(L, c, out, w = 3) {
  const n = [-out[1], out[0]], h = (w - 1) / 2, P = (q, col) => L.px(Math.round(q[0]), Math.round(q[1]), col);
  for (let s = -h; s <= h; s += 0.5) { const q = add(c, n, s); P(add(q, out, -1), Z.rot[0]); P(q, s < 0 ? BL[3] : BL[2]); }
  P(c, Z.bone[2]); P(add(c, out, 1), Z.bone[3]); P(add(add(c, out, 1), n, h), BL[2]); P(add(add(c, out, 1), n, -h), BL[3]);
}
// the broken halberd; hnd, u in pixel space. The head is still on it: an iron socket with langets riveted down the
// shaft, the axe blade snapped across a hand's width out, a back fluke, and the stump of the top spike.
function haft(L, hnd, a, g) {
  const u = dir(a), n = [-u[1], u[0]], butt = add(hnd, u, -g), top = add(hnd, u, HAFT - g), W = ENV.wood, I = Z.helm, R = Z.rust;
  const at = (s, t) => add(add(top, u, s), n, t), st = (x, y) => [(x + 0.5 - top[0]) * u[0] + (y + 0.5 - top[1]) * u[1], (x + 0.5 - top[0]) * n[0] + (y + 0.5 - top[1]) * n[1]];
  L.poly([at(-10.5, 1), at(-11.5, 6), at(-8, 8.2), at(-6.6, 5.4), at(-4.6, 7), at(-2.6, 4.2), at(-2.4, 1)], (x, y) => { const [s, t] = st(x, y); return s < -9.6 && t > 2.5 ? R[t > 5 ? 3 : 2] : t > 5.6 || s > -3.4 ? I[4] : t < 2.4 ? I[2] : I[3]; });
  { const q = at(-6, 3.4); L.px(q[0], q[1], I[5]); }
  L.poly([at(-8.4, -1), at(-7, -5), at(-5, -1)], (x, y) => { const [, t] = st(x, y); return t < -3.4 ? R[3] : I[2]; });
  ribbon(L, [butt, add(top, u, -3)], [2.4, 2.4], (s) => W[s > 0.2 ? 5 : s < -0.4 ? 3 : 4], { flat: true });
  const cap = add(butt, u, 1); L.rect(Math.round(cap[0]) - 1, Math.round(cap[1]) - 1, 3, 3, I[2]); L.px(Math.round(cap[0]), Math.round(cap[1]) - 1, I[4]);
  for (let i = 0; i < 7; i++) { const q = at(-19 + i, 0); for (const sd of [-1.3, 1.3]) L.px(q[0] + n[0] * sd, q[1] + n[1] * sd, i === 3 ? I[4] : I[sd > 0 ? 3 : 1]); }
  ribbon(L, [at(-12, 0), at(-1.5, 0)], [4, 3.6], (s, uu) => (uu < 1 || uu > 9.4 ? I[1] : (uu > 4.4 && uu < 5.6) ? R[2] : s > 0.3 ? I[4] : s < -0.35 ? I[2] : I[3]), { flat: true });
  ribbon(L, [at(-1.5, 0), at(2.4, 0.4)], [2.4, 1.2], (s, uu) => (uu > 2.8 ? R[3] : s > 0 ? I[4] : I[2]), { flat: true });
}
// motion smear: white on the leading end, breaking up towards the tail
function smear(L, pts, ws) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / tot; if (t > 0.7) return Math.abs(s) < 0.6 ? WHITE : GORE.flash[2]; return bayer(x, y) < t * 1.5 - 0.1 ? GORE.flash[t > 0.4 ? 2 : 1] : 0; }, { flat: true });
}

// the Mourner's limbs on their own (severed): the same painters, with no body round them
const gibKit = (kind) => deadKit(kind, { F: { oy: 0 }, g: { neck: [0, 0], hip: [0, 0], u2: [0, -1], f2: [1, 0], at: () => [0, 0] }, p: {}, T: (q) => q, k: KINDS[kind] });
// arm: A shoulder, B elbow, Cc wrist, all in pixel space
function drawArm(L, kind, A, B, Cc, far, o = {}) {
  if (kind === 'mourner') return gibKit(kind).limbArm(L, A, B, Cc, far, { hand: o.hand });   // zombie_kit.mjs
  const k = KINDS[kind], fl = k.flesh, sw = o.sw || 0, bias = far ? -0.24 : 0;
  if (kind === 'walker') {
    const u = unit(A, B), cuff = add(A, u, 5);
    // A bloodied shirt sleeve over the deltoid and a bare elbow.
    seg(L, A, B, k.aw[0], k.aw[1], fl, bias);
    ribbon(L, [A, add(A, u, 2), cuff], [6, 6.6, 5.2], (s, t, x, y, nx, ny) => {
      if (t > 3.4 && s < .15) return Z.rot[s > -.5 ? 2 : 1];
      const light = lit(s, -nx, ny) + bias;
      return tone(Z.gambeson, light, t > 4.6 ? -1 : 0);
    });
    if (!far && !o.bare) strip(L, add(cuff, [-2, 0]), 1.8, 4, sw, Z.gambeson, 3);
  } else if (kind === 'mourner') seg(L, A, B, k.aw[0] + 0.6, k.aw[1], k.cloth, bias);
  else seg(L, A, B, k.aw[0], k.aw[1], k.cloth, bias - 0.04);
  if (far) bones(L, B, Cc);
  else if (kind === 'mourner') { // forearms wound in bands, an end come loose at the wrist
    ribbon(L, [B, Cc], [k.aw[2], k.aw[3]], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); return ((u + 0.5) % 3.4) < 1 ? tone(k.cloth, v, -1) : tone(k.cloth, v + 0.1); });
    if (!o.bare) strip(L, [Cc[0] - 1, Cc[1] - 1], 1.6, 7, sw + 1.5, k.cloth, 9);
  } else if (kind === 'guard') { seg(L, B, Cc, k.aw[2], k.aw[3], k.cloth, -0.08); const u = unit(B, Cc); ribbon(L, [add(B, u, k.d.FA * 0.45), add(Cc, u, -0.5)], [k.aw[3] + 1.6, k.aw[3] + 0.8], cyl(Z.boot, { bias: -0.05 }), { flat: true }); }
  else seg(L, B, Cc, k.aw[2], k.aw[3], fl, 0);
  if (o.hand !== 'none') hand(L, k, B, Cc, far, o.hand, far);
  if (!far && kind === 'walker' && !o.bare) { // the grave-bell: corded to the wrist when they buried him, in case he woke
    const u = unit(B, Cc), w = [Math.round(Cc[0] - u[0] * 2), Math.round(Cc[1] - u[1] * 2)], bx = w[0] - Math.round(sw * 0.8) - 2;
    L.line(w[0], w[1], bx + 1, w[1] + 4, Z.dirt[4]); L.rect(bx, w[1] + 5, 3, 2, ENV.bronze[3]); L.px(bx + 1, w[1] + 4, ENV.bronze[4]); L.px(bx + 2, w[1] + 5, ENV.bronze[6]); L.px(bx, w[1] + 6, ENV.verdigris[2]); L.px(bx, w[1] + 5, ENV.verdigris[1]); L.px(bx + 1, w[1] + 7, ENV.bronze[1]);
  }
}
// leg: A hip, B knee, Cc ankle. o.toe (a unit vector) draws the foot at any angle for severed legs
function drawLeg(L, kind, A, B, Cc, far, o = {}) {
  if (kind === 'mourner') return gibKit(kind).limbLeg(L, A, B, Cc, far, o);   // zombie_kit.mjs
  const k = KINDS[kind], fl = k.flesh, boots = kind === 'guard', bias = far ? -0.24 : 0;
  if (boots) { seg(L, A, B, k.lw[0], k.lw[1], k.leg, bias); seg(L, B, Cc, k.lw[2], k.lw[3], Z.boot, bias); const u = unit(B, Cc); ribbon(L, [add(B, u, 0.5), add(B, u, 2.5)], [k.lw[2] + 1.8, k.lw[2] + 1.4], cyl(Z.boot, { bias: bias + 0.14 }), { flat: true }); }
  else if (kind === 'walker') {
    seg(L, A, B, k.lw[0], k.lw[1], k.cloth, bias - 0.1);
    seg(L, B, Cc, k.lw[2], k.lw[3], fl, bias);
    if (!far && !o.toe) {
      strip(L, [B[0] - 1.5, B[1]], 2.4, 4, o.sw || 0, k.cloth, 11);
      const shin = unit(B, Cc), ridge = [shin[1], -shin[0]];
      // the shin is open to the bone down its front: the tibia's edge, the dark behind it
      L.line(...add(add(B, shin, 3), ridge, 0.2), ...add(add(B, shin, 8), ridge, 0.2), Z.rot[0]);
      L.line(...add(add(B, shin, 2), ridge), ...add(add(B, shin, 8), ridge), Z.bone[2]);
      { const q = add(add(B, shin, 2), ridge); L.px(Math.round(q[0]), Math.round(q[1]), Z.bone[3]); }
      L.line(...add(B, shin, 1), ...add(B, shin, 3), Z.rot[2]);
    }
  } else { seg(L, A, B, k.lw[0], k.lw[1], fl, bias - 0.1); seg(L, B, Cc, k.lw[2], k.lw[3], fl, bias); }
  // the Gate Corpse's legs carry a lit front edge so they hold against a dark wall
  if (boots && !far) { const R = (x, y) => (y < B[1] - 0.5 ? k.leg[3] : Z.boot[4]);
    if (Math.abs(A[1] - Cc[1]) >= Math.abs(A[0] - Cc[0])) { for (let y = 0; y < L.h; y++) { let x = L.w - 1; while (x >= 0 && !L.a(x, y)) x--; if (x > 0 && L.a(x - 1, y)) L.px(x, y, R(x, y)); } }
    else for (let x = 0; x < L.w; x++) { let y = 0; while (y < L.h && !L.a(x, y)) y++; if (y < L.h - 1 && L.a(x, y + 1)) L.px(x, y, x < B[0] === A[0] < B[0] ? k.leg[3] : Z.boot[4]); } }
  if (o.toe) { const t = o.toe, R = boots ? Z.boot : fl; ribbon(L, [add(Cc, t, -1), add(Cc, t, boots ? 5.5 : 5)], [k.lw[3] + 0.6, k.lw[3] - 0.4], cyl(R, { bias: 0.06 })); return; }
  const set = FEET[boots ? 'boot' : 'bare'], f = o.drag ? set.drag : o.pitch > 14 ? set.tip : o.pitch < -10 ? set.heel : set.flat;
  stamp(L, spr(f, k, far), f.at, Cc);
}

// what the torso is made of, looked up in body space: t = px down from the neck, s = -1 (back) .. 1 (front)
const WALKER_MAP = ['Dffff....', 'DDfff-...', 'ffff-....', 'fFf-.....', 'ff-......', 'f-.......', '-........', '.........', '..-......', '.........', '.........', '..-......', '.........', '.........', '+++++++++', '---------', '.........'];
const MARK = {
  walker: (t, s) => { const r = WALKER_MAP[clamp(Math.floor(t), 0, WALKER_MAP.length - 1)]; return r[clamp(Math.floor((s * 0.5 + 0.5) * r.length), 0, r.length - 1)]; },
  // winding bands slanting down to the front, a dark edge under each, the cowl's drape over the shoulders
  mourner: (t, s) => { if (t < 3.2 - s * 1.2) return '+'; const b = ((t + s * 3.4) % 6 + 6) % 6; return b < 1 ? 'k' : b < 3.4 ? '.' : b < 4.2 ? '-' : '+'; },
  // quilted gambeson, a belt, and what is left of the gate's tabard down the front
  guard: (t, s) => { if (t > 15.6 && t < 18.4) return s > 0.3 && s < 0.62 && t > 16 && t < 18 ? 'g' : 'l'; if (s > 0.16 && t > 3 && !(t > 12 && s < 0.3 + (t - 12) * 0.03)) return s < 0.26 ? 'T' : 't'; const q = Math.floor((s * 0.5 + 0.5) * 12); return q % 3 === 0 ? '-' : '.'; },
};
const ink = (k, ch, v) => {
  switch (ch) {
    case '-': return tone(k.cloth, v, -1); case '+': return tone(k.cloth, v + 0.12, 1);
    case 'f': return tone(k.flesh, v + 0.1); case 'F': return tone(k.flesh, v - 0.15);
    case 'k': return k.cloth[0]; case 'D': return tone(Z.dirt, v * 0.6 + 0.3); case 't': return tone(Z.tabard, v + 0.08); case 'T': return Z.tabard[0];
    case 'l': return tone(Z.boot, v * 0.7); case 'g': return ENV.gold[v > 0.4 ? 4 : 3];
    default: return tone(k.cloth, v);
  }
};
// torso from u0 to the neck. at(u, v) gives pixel space; occ(x, y) says whether something is already drawn there
function drawTorso(L, kind, at, o = {}) {
  const k = KINDS[kind], d = k.d, u0 = o.from || 0, mark = MARK[kind], us = [u0, Math.max(u0, d.T * 0.36), d.T * 0.72, d.T - 0.5], sw = o.sw || 0;
  const ws = us.map((u) => { const t = (u / d.T) * 3, i = Math.min(2, Math.floor(t)); return lerp(k.tw[i], k.tw[i + 1], t - i); });
  ribbon(L, us.map((u) => at(u, 0)), ws, (s, u, x, y, nx, ny) => ink(k, mark(d.T - u0 - u, s), lit(s, nx, ny)), o.from ? { flat: true } : {});
  if (!o.noRim) for (let y = 0; y < L.h; y++) for (let x = 1; x < L.w; x++) if (L.a(x, y) && !L.a(x - 1, y) && L.a(x + 1, y) && !(o.occ && o.occ(x - 1, y))) L.px(x, y, k.rim);
  if (kind === 'walker') { // the rags are torn open over the flank: three ribs standing in the dark; the spine shows through the back
    const q = (u, v) => at(u, v); L.poly([q(11.2, -1.6), q(11.4, 3.4), q(4.6, 3.6), q(4.2, -0.4)], (x, y) => (L.a(x, y) ? Z.rot[0] : 0));
    for (const u of [10.2, 7.8, 5.4]) { const a = q(u, -0.8), b = q(u - 0.8, 3.3); L.line(a[0], a[1], b[0], b[1], Z.bone[2]); L.px(Math.round(b[0]), Math.round(b[1]), Z.bone[3]); }
    for (const u of [5.5, 8.5, 11.5, 14.2]) { if (u < u0) continue; const b = q(u, -k.tw[1] / 2 - 0.4); L.rect(Math.round(b[0]), Math.round(b[1]), 2, 1, Z.bone[3]); L.px(Math.round(b[0]), Math.round(b[1]) + 1, Z.bone[1]); }
  }
  if (kind === 'guard' && !o.from) { // tabard tail below the belt, torn
    const a = at(4.5, 3.6), b = [a[0] - sw * 0.9 + 0.5, a[1] + 12]; ribbon(L, [a, b], [5.4, 4.6], (s, u, x, y) => (u > 9.5 && hash(x, 7) > 0.45 ? 0 : s < -0.55 ? Z.tabard[0] : tone(Z.tabard, 0.5 + s * 0.3 - (u > 8 ? 0.2 : 0))), { flat: true });
  }
}
const spaulder = (L, c) => {
  for(let j=0;j<3;j++){
    const a=add(c,[-3-j*2,j]),b=add(a,[-3,8+j*2]);
    seg(L,c,a,6,5,Z.shroud);
    seg(L,a,b,5,1,Z.shroud);
  }
  L.ellipse(c[0], c[1], 4.4, 3.8, (x, y, u, v) => (v > 0.55 ? Z.rust[1] : Z.rust[clamp(Math.round(2.4 + u * 0.9 - v * 1.6), 1, 4)])); L.px(c[0] + 1, c[1] - 2, ENV.iron[5]); };
const arrows = (L, at, lean) => { for (const [u, a, n] of [[17, -50, 14], [12, -70, 12]]) { const A = at(u, -4.5), e = dir(180 + a - lean), B = add(A, e, n); L.line(A[0], A[1], B[0], B[1], ENV.wood[4]); const w = unit(A, B), nn = [-w[1], w[0]]; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) L.px(B[0] - w[0] * i + nn[0] * s, B[1] - w[1] * i + nn[1] * s, Z.bone[i === 1 ? 3 : 2]); } };

// ------------------------------------------------------------------------------------------------ the figure
// o: clip (hide what is under the floor), dissolve 0..1, noHead, noNear (near arm gone), lower (legs and pelvis only)
export function drawZombie(kind, pose, o = {}) {
  const k = KINDS[kind]; let p = { ...k.base, ...pose };
  // Outside the technique clips the recast hands back a levelled stance; the dead keep the poses keyed here (the
  // lurch onto each foot, the head that lolls a frame late, the recoil), so those are put back.
  if (kind !== 'guard' && p.recast && p.own && !(p.recast.act >= 0)) p = { ...p.own, recast: p.recast };
  const d = k.d, F = new Frame(184, 156, 80, 124), g = solve(k, p), T = (q) => F.P(q), sw = p.sway || 0;
  // The walker keeps the long human arms, half-stripped bones and
  // neck poses of the burial rig, including the detached parts.
  // the Mourner is painted by zombie_kit.mjs, the Gate Corpse by the recast's harness; the walker by this file
  const mk = deadKit(kind, { F, g, p, T, k }), kit = kind === 'guard' ? harness(F, g, p, T) : mk, sepC = mk ? INK : k.cloth[0];
  if (p.recast) F.recast = true;
  if(!o.lower)kit?.back();
  const arm = (L, a, far) => kit ? kit.arm(L,a,far) : drawArm(L, kind, T(a.sh), T(a.el), T(a.hand), far, { sw, hand: far ? p.hf : p.hn });
  const leg = (L, a, far) => kit ? kit.leg(L,a,far) : drawLeg(L, kind, T(a.root), T(a.knee), T(a.ankle), far, { sw, pitch: a.pitch, drag: a.drag, toe: p.toeUp ? [0.12, -0.99] : undefined });
  const at = (u, v) => T(g.at(u, v));
  if(!o.lower && !o.noHead && kind==='mourner' && !p.pool)F.part(L=>{
    const deep=[Z.shroud[0],Z.shroud[0],Z.shroud[1],Z.shroud[2],Z.shroud[3]];
    for(let i=0;i<3;i++){
      const tail=add(at(4,-5),[-7+i*3-sw,6+i*4]);
      ribbon(L,[at(21,-2),at(14,-6-i),tail],[6,7,1],cyl(deep,{bias:-.1+i*.08}));
    }
  });
  if(kind==='walker')F.part(L=>{
    const knot=at(3,-4),cloth=[Z.rag[0],Z.rust[0],Z.rust[1],Z.rust[2],Z.rust[3]];
    for(const [dx,dy] of [[-4,13],[-9,8]]){
      const b=add(knot,[dx-sw*.45,3]),end=add(knot,[dx-1-sw*.5,dy]);
      ribbon(L,[knot,b,end],[3.6,3,1.8],cyl(cloth,{bias:-.08}),{flat:true});
      L.line(...add(end,[1,-3]),...add(end,[1,0]),cloth[2]);
    }
  });
  if (p.haftFree && !o.noNear && !o.lower) F.part((L) => haft(L, T([p.haftFree.x, -(p.haftFree.y || 0) - 1]), p.haftFree.a, 0), { sep: INK });
  if (!o.lower) F.part((L) => arm(L, g.armF, true));
  if (kind === 'guard' && !o.lower) F.part((L) => arrows(L, at, p.lean));
  F.part((L) => leg(L, g.legF, true), { sep: sepC });
  F.part((L) => leg(L, g.legN, false), { sep: sepC, sepAll: true });
  // skirts and hems
  if (kind === 'mourner') F.part((L) => {
    const a = g.at(3.5), hem = [a[0] - 2.5 - sw, -1.6], knee = [a[0] - 0.8 - sw * 0.35, a[1] * 0.5];
    const SK = kit.skirt; ribbon(L, [T(a), T(knee), T(hem)], [7.6, 10, 13.5], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny) + Math.sin(s * 2.6 * Math.PI + u * 0.12 + sw * 0.3) * 0.2; const b = ((u * 0.9 + s * 2.6) % 9 + 9) % 9; return b < 1 ? tone(SK, v, -1) : tone(SK, v); }, { flat: true });
    for (let x = 0; x < L.w; x++) { let y = L.h - 1; while (y > 0 && !L.a(x, y)) y--; if (!y) continue; const n = Math.floor(hash(x >> 1, 31) * 3.4); for (let j = 0; j < n; j++) L.px(x, y - j, 0); }
    strip(L, T([hem[0] - 5, -4.5]), 2.4, 4, sw * 0.5 + 2, k.cloth, 21);
    if(!p.pool){
      for(let i=-2;i<=2;i++){
        const edge=T([hem[0]+i*3,-3-(i%2===0?0:3)]);
        seg(L,at(4,i*1.6),edge,1.6,3.5,SK,i%2===0?-.2:.08);
        seg(L,edge,add(edge,[2,-1]),1.6,1,Z.rust,.18);
      }
    }
    // the sheet pooled on the floor round a body that has gone down inside it
    if (p.pool) { const [x0, x1, hh] = p.pool; ribbon(L, [T([x0, -hh * 0.4]), T([(x0 + x1) / 2, -hh * 0.5]), T([x1, -hh * 0.35])], [hh * 0.8, hh, hh * 0.7], (s, u, x) => { const fold = ((x + (x0 | 0)) % 5 + 5) % 5; return fold === 0 ? k.cloth[1] : tone(k.cloth, 0.5 - s * 0.32 + (fold === 1 ? 0.14 : 0)); }); }
  }, { sep: sepC });
  if (kind === 'walker') F.part((L) => { strip(L, at(1.5, -3.4), 3.2, 9, sw + 1, k.cloth, 1); strip(L, at(1, 0.4), 2.6, 5.5, sw * 0.8, k.cloth, 2); strip(L, at(1.5, 3.6), 3, 7.5, sw * 1.2, k.cloth, 4); }, { sep: sepC });
  if (kind === 'guard') F.part((L) => { const a = g.at(2), b = add(a, [-sw * 0.3, 8]); ribbon(L, [T(a), T(b)], [12, 13.4], (s, u, x, y, nx, ny) => { const q = Math.floor((s * 0.5 + 0.5) * 12); return tone(k.cloth, lit(s, nx, ny) - 0.12, q % 3 === 0 ? -1 : 0); }, { flat: true }); }, { sep: sepC });
  if (o.lower) { // what is left standing when the top is gone: the cut, wet, and a nub of spine
    F.part((L) => { const c = T(add(g.hip, g.u1, 2.5)), w = k.tw[0] / 2; L.ellipse(c[0], c[1], w, 2.2, (x, y, u, v) => (v < -0.1 ? (Math.abs(u) < 0.7 ? BL[3] : BL[2]) : Z.rot[0])); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 4, 2, 4, Z.bone[2]); L.px(Math.round(c[0]), Math.round(c[1]) - 5, Z.bone[3]); L.px(Math.round(c[0]) - 1, Math.round(c[1]) - 3, Z.bone[1]); }, { sep: sepC });
  } else {
    F.part((L) => kit ? kit.chest(L) : drawTorso(L, kind, at, { sw, occ: (x, y) => F.img.a(x, y) }), { sep: sepC, sepAll: true });
    if(!kit&&kind==='guard')F.part(L=>{
      for(let j=0;j<4;j++){
        const h=14-j*2.4;
        seg(L,at(h,-1),at(h-1.8,5),3,2.8,Z.boot);
        seg(L,at(h,-1),at(h-1,4.6),1.5,1.3,Z.bone);
      }
    });
    // The Mourner wears the brass wake chain. The Gravewalker's split coat exposes a rib cage.
    if(!kit&&kind==='guard')F.part(L=>{
      // Corroded mail, brass baldric and the split breastplate.
      for(let j=0;j<4;j++){
        const h=15-j*2.5;
        seg(L,at(h,-4),at(h-1,4),2.5,2,Z.rust,-.08);
      }
      seg(L,at(17,4),at(4,-4),3,2.5,Z.boot);
      const [x,y]=at(11,0).map(Math.round);
      L.rect(x-1,y-1,3,3,Z.rust[4]);L.px(x,y,Z.rust[1]);
    });
    if(!kit&&kind!=='guard')F.part(L=>{
      if(kind==='mourner'){
        for(const side of [-1,1]){
          seg(L,at(18,side*4),at(14,side*4.6),3,2.5,Z.shroud);
          seg(L,at(15,side*4),at(10,1),1.5,1.8,Z.rust);
        }
        const [x,y]=at(10,1).map(Math.round);
        L.rect(x-1,y,3,4,Z.rust[2]);L.rect(x,y,2,3,Z.rust[4]);L.px(x,y+1,VOID);
        for(let i=0;i<3;i++)seg(L,at(8-i*2,-3),at(8-i*2,3),1,1,Z.shroud,-.2);
      } else {
        // Remnant of the grave shirt across the shoulder blades.
        // Broken lower edge leaves the three ribs in drawTorso exposed.
        const linen = Z.gambeson;
        ribbon(L, [at(3, -3), at(8, -4), at(13, -4), at(16, -2)], [2, 4, 5, 4],
          (s, u) => linen[s > .55 ? 0 : s > .1 ? 1 : s > -.55 ? 2 : 3]);
        const a = at(14, -4), b = at(11, -2);
        L.line(...a, ...b, Z.rot[2]);
        L.line(...at(14, -3), ...at(10, -1), Z.rot[1]);
        ribbon(L, [at(4, -4), at(3, 0), at(3, 4)], [2, 2.4, 1.6], cyl(Z.boot));
        const [x, y] = at(3, 2).map(Math.round);
        L.rect(x - 1, y, 3, 2, ENV.bronze[4]);
        L.px(x, y, ENV.bronze[6]);
      }
    });
    const face = kind === 'walker' && p.head === 'shut' ? 'level'
      : kind === 'walker' && p.head === 'level' && (p.jaw >= 3 || (p.lean >= 64 && !p.eyeOff)) ? 'bite' : p.head;
    const hd = HEADS[kind][face] || HEADS[kind].level, hq = add(add(g.neck, g.u2, 2.6), [p.hx || 0, p.hy || 0]);
    if (o.pierced) F.part((L) => { const q = at(d.T * 0.62, 1.5), x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x - 1, y - 1, 3, 3, Z.rot[0]); L.rect(x, y - 1, 2, 2, BL[2]); L.px(x, y, BL[3]); L.px(x, y + 2, BL[2]); L.px(x, y + 3, BL[1]); });
    const headPart = () => {
      if (!o.noHead) {
        F.part((L) => seg(L, T(add(g.neck, g.u2, -1.5)), T(hq), k.neck + 0.6, k.neck, mk ? mk.neck : kind === 'walker' ? k.flesh : k.cloth, -0.18));
        F.part((L) => { if(kit)return kit.head(L,T(hq));stamp(L, spr(hd, k), hd.at, T(hq)); if (p.eyeOff || (kind === 'walker' && p.head === 'shut')) L.recolor((c) => (c === k.eye || c === k.eye2 ? INK : c)); }, { sep: INK, sepAll: true });
        if (p.helm) F.part((L) => { const h = HELM[p.helm.s || 'up']; stamp(L, spr(h, k), h.at, T([p.helm.x, -p.helm.y])); }, { sep: INK, sepAll: true });
      } else F.part((L) => { seg(L, T(add(g.neck, g.u2, -1.5)), T(add(g.neck, g.u2, 1.4)), k.neck + 0.6, k.neck, mk ? mk.neck : kind === 'walker' ? k.flesh : k.cloth, -0.18); wound(L, T(add(g.neck, g.u2, 2.4)), [g.u2[0], g.u2[1]], 4); }, { sep: sepC });
    };
    // a body lying on its face keeps its head: the skull is drawn over the arm that lies beside it
    if (!p.headOver) headPart();
    if (!o.noNear) { if (g.haft && !o.noHaft) F.part((L) => haft(L, T(g.armN.hand), g.haft.a, g.haft.g), { sep: INK });
      F.part((L) => { arm(L, g.armN, false); if (kind === 'guard') spaulder(L, T(add(g.armN.sh, g.u2, 0.5))); }, { sep: sepC, sepAll: true }); }
    else F.part((L) => { const u = unit([0, 0], add(dir(20), g.f2, -0.6)), a = T(g.armN.sh), b = add(a, u, 3); seg(L, a, b, k.aw[0], k.aw[0] - 0.4, kind === 'walker' ? k.flesh : k.cloth, 0); wound(L, add(b, u, 1.4), u, 4); }, { sep: sepC });
    if (p.headOver) headPart();
    if (p.smear) F.part((L) => { for (const m of p.smear) smear(L, m.pts.map((q) => T([q[0], -q[1]])), m.w); });
  }
  if (o.clip !== false) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) { const dd = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < dd) F.img.px(x, y, 0); }
  F.finish({ selout: kind !== 'walker' });
  if (o.clip !== false) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  F.g = g;
  return F;
}

// ------------------------------------------------------------------------------------------------ animation
// Every frame is a key pose with its own duration (ticks at 60/s). `adv` is how far the body travels during a
// frame so that planted feet stay where they are; the game moves the zombie by exactly that.
export function zombieAnims(kind) {
  const k = KINDS[kind], B = k.base, H = B.hip[1], L0 = B.lean, C0 = B.curl, d = k.d, LEG = d.TH + d.SH - 2, A = {};
  const f = (dur, p, x = {}) => ({ dur, p, ...x }), below = (hy) => ({ fn: [2, hy - LEG, 0], ff: [-2, hy - LEG - 1, 0] });
  const flail = kind === 'guard' ? {} : { an: [44, 30] };
  // In-betweens: a walk key that travels more than `max` px is split into smaller steps, each pose blended exactly
  // as far along as the root has moved, so planted feet stay planted and the body never jumps 3-4 px in one tick.
  const full = (p) => ({ hx: 0, hy: 0, ...B, ...p });
  const steps = (frames, max = 2) => { const out = []; frames.forEach((fr, i) => { const nx = frames[(i + 1) % frames.length], a = fr.adv || 0, n = Math.max(1, Math.ceil(a / max)); let done = 0, dd = 0;
    for (let j = 0; j < n; j++) { const to = Math.round((a * (j + 1)) / n), dt = Math.round((fr.dur * (j + 1)) / n); out.push({ ...fr, dur: dt - dd, p: j ? blend(full(fr.p), full(nx.p), done / a) : fr.p, adv: to - done }); done = to; dd = dt; } }); return out; };
  // ---- walk, idle, turn, attack: each kind's own
  if (kind === 'walker') {
    // a lurch: swings the good leg out, falls onto it, then hitches the dead one up behind
    A.walk = { loop: true, frames: steps([
      f(5, { hip: [-1, H + 0.5], lean: 34, fn: [-7, 3, 25], ff: [-3, 0, 0], an: [-10, 14], af: [76, -20], sway: 1 }, { adv: 1 }),
      f(5, { hip: [0, H + 1], lean: 38, fn: [3, 4, -15], ff: [-4, 0, 0], an: [4, 10], af: [68, -24], sway: 2 }, { adv: 2 }),
      f(8, { hip: [3, H - 3], lean: 47, fn: [10, 0, 0], ff: [-6, 0.6, 20], an: [24, 4], af: [58, -30], sway: -2, hn: 'hang' }, { adv: 3 }),
      f(6, { hip: [3, H - 2.5], lean: 45, fn: [7, 0, 0], ff: [-8, 0, 0, 1], an: [18, 10], af: [54, -32], head: 'hang', sway: -3 }, { adv: 3 }),
      f(5, { hip: [2, H - 1], lean: 40, fn: [4, 0, 0], ff: [-10, 0, 0, 1], an: [9, 15], af: [60, -27], head: 'hang', sway: -1 }, { adv: 4 }),
      f(5, { hip: [1, H], lean: 36, fn: [0, 0, 0], ff: [-9, 0.5, 0, 1], an: [0, 18], af: [66, -22], sway: 1 }, { adv: 4 }),
      f(5, { hip: [0, H + 1.5], lean: 32, fn: [-4, 0, 0], ff: [-5, 1, 0, 1], an: [-8, 18], af: [73, -18], sway: 2 }, { adv: 3 }),
      f(8, { hip: [-1, H + 1], lean: 32, fn: [-7, 0, 0], ff: [1, 0, 0], an: [-12, 16], af: [78, -16], sway: 0 }, { adv: 2 }),
      f(6, { hip: [-1, H + 0.5], lean: 34, fn: [-9, 0, 0], ff: [-1, 0, 0], an: [-14, 16], af: [78, -18], sway: -1 }, { adv: 1 }),
      f(5, { hip: [-1, H + 0.5], lean: 34, fn: [-10, 1, 30], ff: [-2, 0, 0], an: [-13, 15], af: [77, -19], sway: 0 }, { adv: 1 }),
    ]) };
    A.idle = { loop: true, frames: [f(11, {}), f(11, { lean: 38, hip: [0.5, H - 0.5], head: 'hang', an: [9, 14], sway: 1 }), f(11, { lean: 37, head: 'shut', an: [8, 15], af: [66, -26] }), f(11, { lean: 34, hip: [-0.5, H + 0.4], an: [4, 17], af: [72, -20], sway: -1 })] };
    A.turn = { loop: false, frames: [f(5, { lean: 18, curl: 14, an: [4, 10], af: [24, 8], fn: [2, 0, 0], ff: [-2, 0, 0], hip: [0, H + 1] }), f(5, { lean: 28, curl: 22, an: [5, 13], af: [50, -10], fn: [4, 0, 0], ff: [-3, 0, 0] })] };
    const rear = { hip: [-3, H + 2.5], lean: 16, curl: 2, head: 'back', an: [158, 62], af: [96, 46], fn: [4, 0, 0], ff: [-6, 0, 0], sway: -2 };
    const ext = { hip: [7, H - 7], lean: 72, curl: 8, an: [92, 6], af: [101, -2], fn: [12, 0, 0], ff: [-12, 0, 0, 1], head: 'level', sway: 6 };
    A.attack = { loop: false, active: [5, 7], box: [2, -30, 36, 30], frames: [
      f(6, rear), f(3, { ...rear, hx: -1, hip: [-3.5, H + 2.5] }), f(3, { ...rear, hx: 1, an: [154, 66], af: [100, 42] }), f(2, { ...rear, hx: -1, hip: [-3.5, H + 2.5] }),
      f(4, { hip: [-3, H - 4], lean: 42, curl: 30, an: [-48, 84], af: [-28, 104], fn: [4, 0, 0], ff: [-6, 0, 0], head: 'shut', sway: 2 }),
      f(2, { hip: [4, H - 5], lean: 64, curl: 10, an: [98, 0], af: [106, 4], fn: [8, 2, -15], ff: [-12, 1, 30], head: 'level', sway: 5 }, { adv: 9, sm: 1 }),
      f(2, { ...ext }, { adv: 7, sm: 1 }),
      f(6, { ...ext, an: [80, 12], af: [92, 4], hn: 'claw', sway: -3 }),
      f(5, { hip: [6, H - 5], lean: 56, curl: 20, an: [38, 22], af: [62, -4], fn: [12, 0, 0], ff: [-8, 0, 0, 1], head: 'hang', sway: 2 }, { adv: 6 }),
      f(5, { hip: [1, H - 1], lean: 44, an: [14, 16], fn: [6, 0, 0], ff: [-3, 2, 20], head: 'hang' }),
      f(6, { lean: 38, an: [8, 16] }),
    ] };
  } else if (kind === 'mourner') {
    // a head-down stagger: she pitches onto each footfall (a long lurch onto the near foot, a short catch on the far),
    // the head lolls a frame late, the near hand paws at the air, the bone arm swings, and the sheet's hem trails
    // on the pass and swings through after the foot has landed
    A.walk = { loop: true, frames: steps([
      f(5, { hip: [1, H - 2], lean: 12, curl: 17, fn: [6, 0, -12], ff: [-5, 0.4, 22], an: [5, 106], af: [-10, 14], sway: -1 }, { adv: 2 }),
      f(4, { hip: [1, H - 1.4], lean: 10, curl: 19, fn: [4, 0, 0], ff: [-5, 2, 24], an: [1, 112], af: [-3, 12], sway: -3, hy: 2 }, { adv: 3 }),
      f(4, { hip: [0, H + 0.4], lean: 6, curl: 14, fn: [1, 0, 0], ff: [-1, 3, 6], an: [-6, 120], af: [10, 12], sway: 1, hy: 1 }, { adv: 3 }),
      f(4, { hip: [0, H + 0.2], lean: 3, curl: 11, fn: [-2, 0, 0], ff: [3, 1.5, -10], an: [-9, 127], af: [22, 10], sway: 4 }, { adv: 2 }),
      f(5, { hip: [0, H - 1.8], lean: 10, curl: 16, fn: [-4, 0.4, 20], ff: [5, 0, -12], an: [-7, 123], af: [30, 8], sway: 2 }, { adv: 2 }),
      f(4, { hip: [0, H - 1.2], lean: 8, curl: 18, fn: [-5, 1.8, 24], ff: [3, 0, 0], an: [-2, 116], af: [24, 10], sway: -2, hy: 2 }, { adv: 2 }),
      f(4, { hip: [0, H + 0.3], lean: 5, curl: 14, fn: [-1, 2.6, 6], ff: [1, 0, 0], an: [2, 110], af: [12, 12], sway: 0, hy: 1 }, { adv: 3 }),
      f(4, { hip: [1, H], lean: 4, curl: 12, fn: [3, 1.5, -10], ff: [-2, 0, 0], an: [6, 104], af: [0, 14], sway: 4 }, { adv: 3 }),
    ]) };
    A.idle = { loop: true, frames: [f(12, {}), f(12, { lean: 7, sway: 1, an: [-3, 116], af: [12, 12] }), f(12, { lean: 6, curl: 8, head: 'shut', af: [14, 10] }), f(12, { lean: 7, sway: -1, an: [-5, 119], af: [11, 12] })] };
    A.turn = { loop: false, frames: [f(5, { lean: 2, curl: 8, sway: -3, af: [4, 8] }), f(5, { lean: 4, curl: 12, sway: 3, af: [16, 10] })] };
    const rear = { hip: [-1, H + 1.5], lean: -5, curl: -6, head: 'back', an: [136, 78], af: [174, 12], sway: -2, fn: [3, 0, 0], ff: [-4, 0, 0] };
    const ext = { hip: [5, H - 2], lean: 34, curl: 4, an: [76, 8], af: [100, -6], head: 'level', fn: [9, 0, 0], ff: [-7, 0.6, 25], sway: 6 };
    A.attack = { loop: false, active: [5, 7], box: [2, -52, 34, 34], frames: [
      f(9, rear), f(2, { ...rear, hx: -1 }), f(2, { ...rear, hx: 1, sway: -3, an: [146, 50], af: [168, 24] }), f(2, { ...rear, hx: -1 }),
      f(5, { hip: [-2, H - 2.5], lean: 12, curl: 22, head: 'hang', an: [178, 64], af: [-166, 52], sway: -4, fn: [3, 0, 0], ff: [-4, 0, 0] }),
      f(2, { hip: [3, H - 1], lean: 28, curl: 4, an: [84, 0], af: [106, 4], head: 'level', fn: [7, 1.5, -12], ff: [-6, 1, 25], sway: 6 }, { adv: 8, sm: 1 }),
      f(3, { ...ext }, { adv: 5, sm: 1 }),
      f(4, { ...ext, an: [72, 22], af: [94, 6], hn: 'fist', hf: 'fist', sway: -3 }),
      f(7, { hip: [5, H - 1], lean: 22, curl: 14, an: [40, 44], af: [52, 18], head: 'hang', fn: [9, 0, 0], ff: [-7, 0, 0, 1], sway: 2 }, { adv: 5 }),
      f(6, { lean: 12, fn: [4, 0, 0], ff: [-2, 1.5, 0], an: [10, 84], sway: -1 }),
      f(5, {}),
    ] };
  } else {
    // a slow stamp; the helm nods a frame after each footfall and the haft drags behind
    const ad = [2, 3, 3, 2, 2, 3, 3, 2], N = [[6, 0, 0], [4, 0, 0], [1, 0, 0], [-2, 0, 0], [-4, 1, 22], [-4, 3, 22], [1, 5, 0], [5, 3, -14]];
    A.walk = { loop: true, frames: steps(ad.map((a, i) => f([9, 7, 7, 8, 9, 7, 7, 8][i], { hip: [i % 4 === 0 ? 1 : 0, H + [-1.6, -0.8, 0.4, 0.2][i % 4]], lean: 4 + [3, 2, 0, 0][i % 4], fn: N[i], ff: N[(i + 4) % 8], an: [-8 + [2, 0, -2, -3, -2, 0, 2, 3][i], 14], af: [16 + [-10, -6, 0, 6, 10, 6, 0, -6][i], 22], hy: i % 4 === 1 ? 1 : 0, head: i % 4 === 1 ? 'hang' : 'level', sway: [2, 1, -1, 0][i % 4] }, { adv: a }))) };
    A.idle = { loop: true, frames: [f(14, {}), f(14, { lean: 5, hip: [0, H - 0.4], af: [18, 22] }), f(14, { lean: 6, hip: [0.5, H - 0.6], hy: 1, af: [20, 20], sway: 1, head: 'shut' }), f(14, { lean: 5, hip: [0, H - 0.2], af: [17, 23] })] };
    A.turn = { loop: false, frames: [f(6, { lean: 1, curl: 2, an: [-4, 10], af: [8, 12], fn: [2, 0, 0], ff: [-2, 0, 0] }), f(6, { lean: 3, curl: 4, an: [-5, 16], af: [12, 18], fn: [4, 0, 0], ff: [-3, 0, 0] })] };
    const up = { hip: [-1, H + 0.5], lean: -5, curl: -2, head: 'level', an: [172, -14], haft: { a: 214, g: 8, f: 17 }, fn: [5, 0, 0], ff: [-5, 0, 0], sway: 1 };
    const hit = { hip: [5, H - 8], lean: 46, curl: 16, head: 'hang', an: [36, 4], haft: { fwd: 1, g: 8, f: 17 }, fn: [12, 0, 0], ff: [-8, 0.6, 22], sway: 5 };
    A.attack = { loop: false, active: [6, 8], box: [4, -64, 58, 64], slam: 7, frames: [
      f(4, { hip: [0, H], lean: 0, an: [108, 44], haft: { a: 172, g: 8, f: 17 }, head: 'level' }),
      f(5, up), f(3, { ...up, hx: -1, haft: { a: 217, g: 8, f: 17 } }), f(3, { ...up, hx: 1, an: [170, -12], haft: { a: 211, g: 8, f: 17 } }), f(3, { ...up, hx: -1, haft: { a: 217, g: 8, f: 17 } }),
      f(4, { ...up, hip: [-2, H + 1.6], lean: -11, curl: -6, head: 'back', haft: { a: 236, g: 8, f: 17 }, fn: [5, 0.8, 22], ff: [-5, 0.8, 22] }),
      f(2, { hip: [2, H - 1], lean: 16, curl: 10, an: [126, -12], haft: { a: 150, g: 8, f: 17 }, head: 'level', fn: [8, 2, -14], ff: [-6, 0, 0], sway: 4 }, { adv: 3, sm: 1 }),
      f(2, { ...hit }, { adv: 3, sm: 1 }),
      f(8, { ...hit, hx: 1, hy: 1, sway: -3 }),
      f(6, { hip: [4, H - 4], lean: 28, curl: 12, an: [30, 24], haft: { fwd: 1, g: 8 }, head: 'hang', fn: [12, 0, 0], ff: [-7, 0, 0], sway: 1 }),
      f(6, { hip: [1, H - 0.5], lean: 9, an: [12, 30], haft: { fwd: 1, g: 6 }, fn: [12, 0, 0], ff: [-3, 2, 10] }, { adv: 7 }),
      f(7, { lean: 5 }),
    ] };
  }
  // smears follow what actually moved: both hands (or the tip of the haft) from the last pose to this one
  A.attack.frames.forEach((fr, i) => { if (!fr.sm) return; const g0 = solve(k, { ...B, ...A.attack.frames[i - 1].p }), g1 = solve(k, { ...B, ...fr.p }), fl = (q) => [q[0], -q[1]];
    const one = (a, b, w) => { const m = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.22, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.22], e = unit(m, b); return { pts: [fl(a), fl(m), fl(add(b, e, 3))], w }; };
    const tip = (g) => add(g.armN.hand, dir(g.haft.a), HAFT - g.haft.g);
    fr.p = { ...fr.p, smear: kind === 'guard' ? [one(tip(g0), tip(g1), [1.5, 5, 7])] : [one(g0.armN.hand, g1.armN.hand, [1, 3.4, 4.6]), one(g0.armF.hand, g1.armF.hand, [1, 2.6, 3.6])] }; });
  // ---- rise, hurt and death are each kind's own performance: different key order, different beats
  const D = d.T, pl = { anT: [9, 3], afT: [13.5, 3], hn: 'plant', hf: 'plant' }, nh = { o: { noHaft: 1 } };
  const kn = d.TH * 0.86, flatH = k.tw[1] / 2 + 0.6, gone = (fr) => [0.3, 0.56, 0.8].map((dd) => f(fr.dur, { ...fr.p, eyeOff: 1 }, { o: { dissolve: dd } }));
  let death, down = 5, lieX = 14, clang;
  if (kind === 'walker') {
    // the hands come up, plant and push; it strains, heaves its chest out, drags its legs after, shakes the earth off
    const s3 = { hip: [0, -(D - 9)], lean: 12, curl: 12, head: 'hang', ...pl, ...below(-(D - 9)) };
    A.rise = { loop: false, frames: [
      f(5, { hip: [0, -(D + 8)], lean: 3, curl: 0, head: 'hang', af: [178, 4], an: [150, 40], ...below(-(D + 8)) }),
      f(5, { hip: [0, -(D + 5)], lean: 4, curl: 0, head: 'hang', af: [158, -56], an: [176, 2], ...below(-(D + 5)) }),
      f(5, { hip: [0, -(D - 4)], lean: 8, curl: 6, head: 'hang', ...pl, ...below(-(D - 4)) }),
      f(4, s3), f(3, { ...s3, hip: [0.6, -(D - 10)], hx: 1 }), f(3, s3),
      f(4, { hip: [1, -D * 0.3], lean: -3, curl: -8, head: 'back', ...pl, ...below(-D * 0.3) }),
      f(5, { hip: [2, 1], lean: 38, curl: 24, head: 'level', ...pl, fn: [5, -3, 0], ff: [-2, -9, 0] }),
      f(5, { hip: [2, H * 0.48], lean: 46, curl: 26, head: 'level', ...pl, fn: [6, 0, 0], ff: [-3, -4, 0] }),
      f(5, { hip: [1, H * 0.8], lean: L0 + 12, curl: C0, head: 'hang', ...flail, af: [30, 10], fn: [5, 0, 0], ff: [-5, 0, 0] }),
      f(4, { hip: [0, H + 1], lean: L0 - 12, curl: C0 - 10, head: 'back', af: [40, 10] }),
      f(3, { lean: L0 - 5, hx: -1, head: 'level', sway: 2 }), f(3, { lean: L0 + 3, hx: 1, head: 'hang', sway: -2 }), f(4, {}),
    ] };
    // the chest goes back first, the head whips after it, a stagger step
    A.hurt = { loop: false, frames: [
      f(3, { hip: [-2, H], lean: L0 - 14, curl: C0 - 8, head: 'hang', ...flail, af: [82, 10], sway: 3 }),
      f(5, { hip: [-3, H + 0.5], lean: L0 - 26, curl: C0 - 22, head: 'back', an: [-24, 52], af: [124, 18], fn: [3, 2, -15], ff: [-8, 0, 0], sway: 5 }),
      f(6, { hip: [-2, H - 0.5], lean: L0 - 8, fn: [4, 0, 0], ff: [-7, 0, 0], sway: -2 }),
    ] };
    // knocked back, the knees go, it kneels a moment, then pitches onto its face. It lies with its cheek on the ground,
    // the skull over the arm that reaches past it
    const lie = { hip: [5, flatH], lean: 90, curl: 0, head: 'down', headOver: 1, anT: [5 + D + 19, 1.4], anS: 'back', af: [-84, 4], fn: [-15, 0.4, 0, 1], ff: [-18, 0.4, 0, 1], hn: 'plant', hf: 'plant', sway: 0 };
    death = [
      f(3, { hip: [-2, H], lean: L0 - 22, curl: C0 - 14, head: 'hang', ...flail, af: [92, 8], sway: 4 }),
      f(4, { hip: [-5, H + 0.5], lean: L0 - 38, curl: -10, head: 'back', an: [132, 30], af: [152, 10], fn: [3, 0, -20], ff: [-8, 0, 0], sway: 6 }),
      f(5, { hip: [-5, H * 0.66], lean: 8, curl: 22, head: 'hang', an: [30, 20], af: [52, 8], fn: [4, 0, 0], ff: [-8, 0.6, 22], sway: 2 }),
      f(5, { hip: [-3, kn], lean: 20, curl: 24, head: 'hang', an: [10, 12], af: [22, 10], fn: [-7, 0, 0, 1], ff: [-11, 0, 0, 1], sway: -1 }),
      f(4, { hip: [1, kn * 0.78], lean: 56, curl: 10, head: 'level', an: [36, 12], af: [58, 8], fn: [-9, 0, 0, 1], ff: [-13, 0, 0, 1], sway: -4 }),
      f(3, { ...lie }), f(3, { ...lie, hip: [5, flatH + 1.6], lean: 85, head: 'level', hy: -2, anT: [5 + D + 16, 6], af: [-60, 30], fn: [-16, 2.4, 0, 1], hn: null }), f(5, { ...lie }), f(46, { ...lie }), ...gone(f(6, lie)),
    ];
  } else if (kind === 'mourner') {
    // drawn up out of the ground straight as a plank, one hand first, the head bowed until the last
    const up = (h) => ({ fn: [2, Math.min(0, h - LEG), 0], ff: [-2, Math.min(0, h - LEG - 1), 0] }), st = (h, { dur, ...p }) => f(dur, { hip: [0, h], ...up(h), ...p });
    A.rise = { loop: false, frames: [
      st(-(D + 9), { dur: 7, lean: 0, curl: 0, head: 'hang', an: [176, 4], af: [8, 4] }),
      st(-(D + 5), { dur: 5, lean: 0, curl: 0, head: 'hang', an: [168, 22], af: [8, 4], hn: 'claw' }),
      st(-(D - 8), { dur: 6, lean: 2, curl: 8, head: 'hang', an: [150, 52], af: [20, 8] }),
      st(-D * 0.35, { dur: 5, lean: 3, curl: 10, head: 'hang', an: [64, 80], af: [12, 10], sway: 1 }),
      st(3, { dur: 5, lean: 4, curl: 12, head: 'hang', an: [10, 112], sway: 2 }),
      st(H * 0.45, { dur: 5, lean: 5, curl: 14, head: 'hang', sway: 3 }),
      st(H * 0.8, { dur: 4, lean: 6, head: 'hang', sway: 3 }),
      st(H + 1, { dur: 5, lean: -1, curl: 0, head: 'back', an: [-10, 100], af: [22, 20], sway: -2 }),
      f(3, { hx: -1, sway: 2 }), f(3, { hx: 1, head: 'shut', sway: -2 }), f(5, {}),
    ] };
    // she recoils far: thrown back off her feet with the arms up, then folds forward over the blow
    A.hurt = { loop: false, frames: [
      f(2, { hip: [-2, H + 0.5], lean: L0 - 16, curl: C0 - 12, head: 'back', an: [-30, 80], af: [60, 30], sway: 4 }),
      f(4, { hip: [-5, H], lean: L0 - 30, curl: C0 - 26, head: 'back', hx: -1, an: [150, 40], af: [128, 24], fn: [2, 1.5, -12], ff: [-8, 0, 0], sway: 7 }),
      f(5, { hip: [-5, H - 1], lean: L0 - 12, curl: C0, head: 'hang', an: [20, 60], af: [50, 20], fn: [1, 0, 0], ff: [-8, 0, 0], sway: -3 }),
      f(5, { hip: [-2, H - 0.5], lean: L0 + 6, curl: C0 + 6, head: 'hang', hy: 1, fn: [3, 0, 0], ff: [-5, 0, 0], sway: -2 }),
    ] };
    // she crumples straight down inside the sheet: a jolt, the knees give, she sinks onto her heels and folds over
    // them, and the cloth comes down and spreads two frames after the body has stopped
    const heap = { hip: [-3, 5.4], lean: 76, curl: 42, head: 'down', hy: -1, headOver: 1, anT: [4, 1.2], anS: 'back', afT: [32, 1.2], afS: 'back', hn: 'plant', hf: 'plant', fn: [-9, 0, 0, 1], ff: [-12, 0, 0, 1], sway: 0, pool: [-14, 13, 4.5] };
    death = [
      f(2, { hip: [-1, H + 0.5], lean: -6, curl: 2, head: 'back', an: [-22, 96], af: [34, 28], sway: 3 }),
      f(4, { hip: [-1, H * 0.8], lean: 1, curl: 16, head: 'hang', an: [-2, 40], af: [10, 12], fn: [3, 0, 0], ff: [-3, 0, 0], sway: 5 }),
      f(4, { hip: [-1.5, H * 0.56], lean: 8, curl: 26, head: 'hang', hy: 1, an: [4, 14], af: [10, 6], fn: [3, 0, 0], ff: [-4, 0.5, 20], sway: 6 }),
      f(5, { hip: [-2, kn * 0.8], lean: 22, curl: 34, head: 'hang', hy: 2, an: [10, 8], af: [16, 4], fn: [-6, 0, 0, 1], ff: [-9, 0, 0, 1], sway: 5 }),
      f(4, { hip: [-3, 7], lean: 52, curl: 40, head: 'hang', hy: 1, an: [24, 6], af: [40, 4], fn: [-8, 0, 0, 1], ff: [-11, 0, 0, 1], sway: 2, pool: [-8, 5, 3] }),
      f(3, { ...heap, hip: [-3, 5], pool: [-9, 8, 6], sway: -3 }), f(3, { ...heap, pool: [-12, 11, 5.5], sway: -1 }), f(4, { ...heap, pool: [-13, 12, 5] }), f(48, heap), ...gone(f(6, heap)),
    ];
    lieX = 6;
  } else {
    // the helm comes up through the floor first and looks about; then shoulders, hands, one long heave, a boot stamped out
    const lo = (h, x = {}) => ({ hip: [0, h], lean: 2, curl: 0, an: [4, 4], af: [6, 4], ...below(h), ...x });
    A.rise = { loop: false, frames: [
      f(8, lo(-(D + 10), { head: 'level' }), nh), f(5, lo(-(D + 4), { head: 'level' }), nh), f(5, lo(-(D + 4), { head: 'hang', hx: 1 }), nh),
      f(6, { hip: [0, -(D - 7)], lean: 6, curl: 4, head: 'hang', ...pl, ...below(-(D - 7)) }, nh),
      f(4, { hip: [0.6, -(D - 9)], lean: 9, curl: 8, head: 'hang', hx: 1, ...pl, ...below(-(D - 9)) }, nh),
      f(7, { hip: [1, -D * 0.25], lean: -2, curl: -6, head: 'back', ...pl, ...below(-D * 0.25) }, nh),
      f(6, { hip: [3, 2], lean: 30, curl: 16, head: 'level', ...pl, fn: [7, -2, 0], ff: [-2, -10, 0] }, nh),
      f(6, { hip: [3, H * 0.5], lean: 34, curl: 14, head: 'level', anT: [10, 3], afT: [14, 3], hn: 'plant', hf: 'plant', fn: [8, 0, 0], ff: [-3, -4, 0] }, nh),
      f(6, { hip: [2, H * 0.82], lean: 16, curl: 10, head: 'hang', af: [30, 10], fn: [6, 0, 0], ff: [-5, 0, 0] }),
      f(6, { hip: [0, H], lean: 8, head: 'level' }), f(7, {}),
    ] };
    // it barely rocks: the helm goes back, then nods
    A.hurt = { loop: false, frames: [
      f(4, { hip: [-1, H], lean: L0 - 8, curl: -3, head: 'back', af: [34, 26], sway: 2 }),
      f(6, { hip: [-0.5, H - 0.5], lean: L0 - 3, head: 'hang', hy: 1, af: [22, 24], sway: -1 }),
    ] };
    // it topples backward stiff as a post: rocked onto its heels, a long teeter, down flat on its back. The helm
    // jumps off on the impact and rolls clear; the halberd is left standing and falls on its own beat afterwards
    const bx = -18, ft = (y = 0.2) => ({ fn: [bx + LEG + 1.6, y, -14], ff: [bx + LEG + 0.2, y, -14], toeUp: 1 });
    const back = { hip: [bx, flatH], lean: -90, curl: 0, head: 'lieup', hy: 4, an: [80, 8], af: [97, -8], hn: 'plant', hf: 'plant', ...ft(), haft: null, sway: 0, helm: { x: bx - D - 23, y: 0, s: 'up' }, haftFree: { x: 13, a: 101 } };
    death = [
      f(5, { hip: [-2, H], lean: -8, curl: -2, head: 'back', af: [44, 30], fn: [5, 0, 0], ff: [-5, 0, 0], sway: 2 }),
      f(6, { hip: [-7, H - 0.6], lean: -19, curl: -2, head: 'back', an: [34, 24], af: [72, 22], fn: [5, 0, -14], ff: [-4, 0, -14], sway: 3, haft: null, haftFree: { x: 9, a: 178 } }),
      f(3, { hip: [-14, H * 0.8], lean: -44, curl: 0, head: 'back', an: [66, 12], af: [96, 10], fn: [6, 0, -14], ff: [-2, 0, -14], sway: 5, haft: null, haftFree: { x: 9, a: 175 } }),
      f(2, { hip: [-18, H * 0.46], lean: -70, curl: 0, head: 'back', an: [88, 4], af: [112, 4], fn: [8, 0, -14], ff: [2, 0, -14], sway: 6, haft: null, haftFree: { x: 10, a: 168 } }),
      f(3, { ...back, an: [124, 10], af: [134, 6], ...ft(4), helm: { x: bx - D - 15, y: 8, s: 'tip' }, haftFree: { x: 11, a: 154 } }),
      f(3, { ...back, hip: [bx, flatH + 1.5], lean: -86, ...ft(1.6), an: [102, 10], helm: { x: bx - D - 20, y: 3, s: 'tip' }, haftFree: { x: 12, a: 134 } }),
      f(4, { ...back, helm: { x: bx - D - 23, y: 0, s: 'tip' }, haftFree: { x: 13, a: 112 } }),
      f(4, { ...back, haftFree: { x: 13, y: 1.5, a: 97 } }), f(50, back), ...gone(f(7, back)),
    ];
    down = 4; lieX = -34; clang = 7;
  }
  A.death = { loop: false, down, lieX, clang, frames: death.map((fr) => ({ ...fr, o: { ...fr.o, pierced: 1 } })) };
  A.death_nohead = { loop: false, down, lieX, clang, frames: death.map((fr) => ({ ...fr, o: { ...fr.o, noHead: 1 } })) };
  A.death_noarm = { loop: false, down, lieX, frames: death.map((fr) => ({ ...fr, o: { ...fr.o, noNear: 1 } })) };
  // ---- the legs left standing when the top is cut away: a heartbeat upright, a wobble, then they fold
  const lo = { o: { lower: 1 } };
  A.stump = { loop: false, frames: [
    f(9, { hip: [0, H], lean: 4, curl: 0 }, lo), f(7, { hip: [1, H - 0.5], lean: 10, curl: 0 }, lo), f(7, { hip: [-1.5, H - 0.5], lean: -8, curl: 0 }, lo), f(6, { hip: [1, H - 1], lean: 12, curl: 0 }, lo),
    f(5, { hip: [0, H * 0.62], lean: -16, curl: 0, fn: [5, 0, 0], ff: [-5, 0.6, 22] }, lo), f(4, { hip: [-5, kn * 0.7], lean: -50, curl: 0, fn: [4, 0, 0], ff: [-3, 0, 0, 1] }, lo),
    f(6, { hip: [-8, k.lw[0] / 2 + 0.5], lean: -88, curl: 0, fn: [-8 + LEG + 1.6, 0.2, -14], ff: [-8 + LEG + 0.4, 0.2, -14] }, lo),
  ] };
  // ---- the dead do not jump: they clamber up a step and topple off a ledge (src/enemies.js plays these while it
  // carries the body). climb is drawn as the feet rise: [0] at the foot of the step, both hands on a lip about 18 px
  // above the feet; [1] the near knee up on the lip, hands pushing, the far toe still on the floor; [2] up on the lip, crouched, hauling the trailing leg after (no root motion: the game
  // lifts the body). fall: [0] pitched off the edge, [1] dropping, arms flung up and legs kicking (held to the floor).
  const lip = { walker: 20, mourner: 26, guard: 28 }[kind], hl = lip / 2;
  // both hands pushing off the near knee as it stands up on the lip
  const onKnee = (p) => { const g = solve(k, { ...B, ...p }), q = g.legN.knee; return { ...p, anT: [q[0] + 1.5, -q[1] + 1], afT: [q[0] + 3.5, -q[1] + 0.5] }; };
  if (kind === 'walker') {
    A.climb = { loop: false, frames: [
      f(9, { hip: [-4, H - 1], lean: 30, curl: 18, head: 'back', anT: [15, lip + 1], afT: [18, lip], hn: 'plant', hf: 'plant', fn: [1, 0, 0], ff: [-6, 0, 0], sway: 2 }),
      f(9, { hip: [1, hl + 3], lean: 62, curl: 18, head: 'hang', anT: [13, hl], afT: [16, hl], hn: 'plant', hf: 'plant', fn: [8, hl, 0], ff: [-6, 0, 30, 1], sway: -2 }),
      f(9, onKnee({ hip: [1, H - 6], lean: 50, curl: 24, head: 'level', hn: 'plant', hf: 'plant', fn: [7, 0, 0], ff: [-7, 0, 30, 1], sway: 1 })),
    ] };
    A.fall = { loop: false, frames: [
      f(6, { hip: [2, H], lean: 62, curl: 12, head: 'level', an: [100, 20], af: [120, 10], fn: [6, 0, 0], ff: [-8, 4, 40], sway: 4 }),
      f(12, { hip: [0, H + 1], lean: 46, curl: 4, head: 'back', an: [160, 30], af: [128, 50], fn: [2, 6, 20], ff: [-7, 3, 40], sway: -4 }),
    ] };
  } else if (kind === 'mourner') {
    A.climb = { loop: false, frames: [
      f(9, { hip: [-3, H - 1], lean: 18, curl: 16, head: 'hang', anT: [13, lip + 1], afT: [16, lip], hn: 'plant', hf: 'plant', fn: [2, 0, 0], ff: [-5, 0, 0], sway: -2 }),
      f(9, { hip: [1, hl + 5], lean: 48, curl: 20, head: 'hang', anT: [13, hl], afT: [16, hl], hn: 'plant', hf: 'plant', fn: [8, hl, 0], ff: [-5, 0, 30, 1], sway: 3 }),
      f(9, onKnee({ hip: [1, H - 11], lean: 34, curl: 22, head: 'hang', hn: 'plant', hf: 'plant', fn: [7, 0, 0], ff: [-7, 0, 30, 1], sway: -1 })),
    ] };
    A.fall = { loop: false, frames: [
      f(6, { hip: [2, H], lean: 30, curl: 12, head: 'level', an: [80, 40], af: [110, 10], fn: [5, 0, 0], ff: [-7, 4, 40], sway: 4 }),
      f(12, { hip: [0, H + 1], lean: 14, curl: 2, head: 'back', an: [150, 30], af: [170, 10], fn: [3, 5, 20], ff: [-6, 3, 40], sway: -5 }),
    ] };
  } else {
    // the gate corpse lays its haft on the step and climbs over it; the far hand takes the lip
    A.climb = { loop: false, frames: [
      f(10, { hip: [-4, H - 2], lean: 14, curl: 12, head: 'back', anT: [13, lip + 1], afT: [16, lip], hn: 'plant', hf: 'plant', haft: { a: 92, g: 6 }, fn: [2, 0, 0], ff: [-6, 0, 0], sway: 1 }),
      f(10, { hip: [1, hl + 6], lean: 46, curl: 18, head: 'hang', anT: [14, hl], afT: [17, hl], hn: 'plant', hf: 'plant', haft: { a: 92, g: 8 }, fn: [9, hl, 0], ff: [-6, 0, 30, 1], sway: -2 }),
      f(10, { ...onKnee({ hip: [1, H - 13], lean: 32, curl: 18, head: 'level', hn: 'plant', hf: 'plant', fn: [8, 0, 0], ff: [-8, 0, 30, 1], sway: 0 }), haft: { a: 100, g: 8 } }),
    ] };
    A.fall = { loop: false, frames: [
      f(6, { hip: [2, H], lean: 22, curl: 8, head: 'level', an: [90, 20], af: [100, 20], haft: { a: 150, g: 8 }, fn: [6, 0, 0], ff: [-8, 5, 40], sway: 4 }),
      f(12, { hip: [0, H + 1], lean: 6, curl: 0, head: 'back', an: [150, 20], af: [160, 30], haft: { a: 200, g: 8 }, fn: [3, 6, 20], ff: [-7, 4, 40], sway: -4 }),
    ] };
    // the raised guard: feet set wide, the haft held across the body in both fists, the helm down behind it
    A.brace = { loop: true, frames: [
      f(16, { hip: [-2, H - 2.5], lean: 8, curl: 10, head: 'hang', an: [62, 52], haft: { a: 128, g: 6, f: 20 }, hn: 'fist', hf: 'fist', fn: [7, 0, 0], ff: [-8, 0, 0], sway: 1 }),
      f(14, { hip: [-2, H - 3], lean: 9, curl: 11, head: 'hang', hy: 1, an: [60, 54], haft: { a: 127, g: 6, f: 20 }, hn: 'fist', hf: 'fist', fn: [7, 0, 0], ff: [-8, 0, 0], sway: 0 }),
    ] };
  }
  return A;
}

// ------------------------------------------------------------------------------------------------ gibs
// Severed heads are built from shapes in head space and rasterised afresh at each of eight angles, lit from
// the same side as everything else, so a tumbling head never turns into a rotated bitmap.
const capsule = (x, y, a, b, r) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) <= r; };
function gibHead(kind, deg) {
  const k = KINDS[kind], F = new Frame(44, 44, 22, 22), a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), fl = k.flesh;
  const sh = (R, x, y, cx, cy, rx, ry, b = 0) => { const lx = (x - cx) / rx, ly = (y - cy) / ry, wx = lx * ca - ly * sa, wy = lx * sa + ly * ca; return tone(R, 0.5 + 0.42 * (wx * 0.61 - wy * 0.79) + b); };
  const ell = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const at = (x, y) => {
    // the cut neck: a stub of skin, the rim, the wet, the bone
    if (x > -3.3 && x < -1.9 && y > 7 && y < 8.3) return Z.bone[3];
    if (x > -4.4 && x < -0.7 && y > 4.6 && y <= 7.1) return y < 5.5 ? fl[1] : y < 6.2 ? Z.rot[0] : x > -3.3 && x < -1.9 ? Z.bone[2] : BL[x < -2.6 ? 3 : 2];
    if (kind === 'guard') { // iron kettle helm: flat crown, straight brim lit along its top, rust creeping up from the brim
      if (Math.hypot(x - 2.2, y + 5.6) < 0.9) return Z.helm[5];
      if (capsule(x, y, [-7.4, -2.2], [7.4, -1.6], 1.25)) return Math.abs(x + 3) < 0.8 ? Z.rust[2] : y < -1.9 + x * 0.04 ? Z.helm[4] : Z.helm[1];
      if (Math.abs(x) < 4.6 && y > -7.4 && y < -2) return (x < -2.2 && y > -4.4) || (x > 3 && y > -3.6) ? Z.rust[x < -3.4 ? 1 : 2] : sh(Z.helm.slice(1, 5), x, y, 0, -4.6, 5.2, 3.6, 0.04);
      if (ell(x, y, -3.4, 3.2, 2.6, 4)) return sh(k.cloth, x, y, -3.4, 3.2, 2.6, 4, -0.1);
    }
    if (kind === 'mourner') { // the veiled skull under its tiara (zombie_kit.mjs)
      const B5 = GK.bone.slice(1, 6);
      if (Math.hypot(x - 3, y + 6.3) < 0.8) return GK.violet[5];
      if (Math.hypot(x - 3, y + 7) < 1.5 || capsule(x, y, [0.4, -5.5], [4.8, -4.7], 1.1)) return ENV.gold[y < -6.4 ? 4 : 3];
      if (Math.hypot(x - 3.5, y + 0.7) < 0.7) return k.eye;
      if (Math.hypot(x - 3.2, y + 0.6) < 1.9 || Math.hypot(x - 5.3, y - 1.6) < 0.8) return INK;
      if (x > 1.8 && x < 5.8 && y > 3.1 && y <= 4.2) return Math.floor(x * 0.9) % 2 ? B5[4] : B5[2];
      if (ell(x, y, -2.4, -0.4, 5.6, 6.6) && x < 0.4 || capsule(x, y, [-4, 4], [-7.6, 8.6], 1.4)) return sh(k.cloth, x, y, -2.4, -0.4, 5.6, 6.6);
      if (ell(x, y, 2.9, 5.1, 3, 2.2)) return sh(B5, x, y, 2.9, 5.1, 3, 2.2, -0.2);
      if (ell(x, y, 0.6, 0, 5, 5)) return sh(B5, x, y, 0.6, 0, 5, 5, 0.05);
      if (ell(x, y, 3, 2.4, 3.2, 2.8)) return sh(B5, x, y, 3, 2.4, 3.2, 2.8);
      return 0;
    }
    if (kind === 'walker') {
      if (capsule(x, y, [-5, -2.2], [-6.4, 4.8], 1.1)) return Z.hair[x < -5.6 ? 0 : 1];
      if (Math.hypot(x + 2.3, y + 3.7) < 1.9) return Z.bone[x * ca - y * sa > -2 ? 2 : 1];
    }
    if (Math.hypot(x - 3.2, y + 0.4) < 0.8) return k.eye;
    if (Math.hypot(x - 2.8, y + 0.6) < 1.95) return VOID;
    if (Math.hypot(x - 5.1, y - 1.5) < 0.8) return VOID;
    if (x > 1.6 && x < 5.8 && y > 3.1 && y <= 4.2) return Z.bone[3];
    if (x > 1.9 && x < 5.1 && y > 4.2 && y <= 5.5) return VOID;
    if (x > 1.9 && x < 5.1 && y > 5.5 && y <= 6.4) return Z.bone[2];
    if (ell(x, y, 2.7, 5.2, 3.1, 2.5)) return sh(fl, x, y, 2.7, 5.2, 3.1, 2.5, -0.2);
    if (ell(x, y, 0, 0, 5.4, 5.2)) return sh(fl, x, y, 0, 0, 5.4, 5.2, 0.05);
    if (ell(x, y, 2.7, 2.4, 3.3, 2.9)) return sh(fl, x, y, 2.7, 2.4, 3.3, 2.9);
    return 0;
  };
  F.part((L) => { for (let py = -20; py < 20; py++) for (let px = -20; px < 20; px++) { const wx = px + 0.5, wy = py + 0.5, c = at(wx * ca + wy * sa, -wx * sa + wy * ca); if (c) L.px(22 + px, 22 + py, c); } });
  F.finish({ selout: false }); return F;
}
// small pieces, pixelled by hand: two tumbling views and one lying at rest
const CHUNKS = {
  rib: [`
    .YXTTt.
    YX...Tt
    zYTTt.T
    .Y..Tt.`, `
    .zY.
    YXY.
    T.T.
    T.T.
    t.Tt
    .t.t`, `
    .TTTt..
    T.YXTTt
    tYXt..T`],
  hand: [`
    ..4.5.
    Y34455
    XY3445
    .z34.5`, `
    .YX..
    .34..
    3445.
    3445.
    4.4.5`, `
    ...4.5.
    YX34455
    zY33445`],
  jaw: [`
    T.T.T.
    tTtTt3
    Y2334.
    .Y22..`, `
    .Y3T
    Y23t
    .23T
    .23t
    ..3T`, `
    T.T.T.
    tTtTt3
    Y23344
    zY223.`],
  flap: [`
    .YXX..
    YXXYX4
    zYXY34
    .zYY3.`, `
    .Y4.
    YX34
    XXY3
    YXY.
    zYX.
    .zY.`, `
    .YXXY..
    YXYXX34
    zzYYY3.`],
  vert: [`
    T.Y.T
    tTTTt
    .tTt.
    .Yt..`, `
    .Tt.
    YTTt
    .TtT
    YTt.
    .Tt.`, `
    T...T
    tTTTt
    YtTtY`],
  foot: [`
    YX.....
    Y344...
    2344554
    1.23344`, `
    .XY.
    .34.
    .34.
    .345
    .345
    ..45`, `
    YX.....
    Y344...
    2344554
    1223344`],
  gut: [`
    .pPQ..
    p..PQ.
    P.zYP.
    .pPQ..`, `
    .pP.
    p.PQ
    pP.Q
    .pPP
    ..pP
    .pP.`, `
    .pPQ.pP.
    pPzPQP.Q
    .pPPp.PP`],
};
const BOOT_FOOT = [`
    YX.......
    YMnn.....
    mMMMnnN..
    mm.mmMMn.`, `
    .XY..
    .Mn..
    .Mn..
    mMnn.
    mMMn.
    .mMN.`, `
    YX.......
    YMnn.....
    mMMMnnN..
    mmmmmMMn.`];

export function bakeGibs(atlas, meta, kind, preview) {
  const k = KINDS[kind], d = k.d, G = (meta[kind].gibs = {}), cp = { ...pal(k), X: BL[3], Y: BL[2], z: Z.rot[0], p: Z.gut[1], P: Z.gut[2], Q: Z.gut[3] };
  if (kind === 'mourner') Object.assign(cp, { 1: GK.bone[1], 2: GK.bone[2], 3: GK.bone[3], 4: GK.bone[4], 5: GK.bone[5] });
  const put = (name, i, img, ox, oy) => { const key = `g_${kind}_${name}_${i}`; atlas.add(key, img, { ox, oy }); preview.push({ img, ox, oy, kind, anim: 'gibs' }); return key; };
  const lying = (img) => { const b = img.bounds(); return [b.x + (b.w >> 1), b.y + b.h]; };
  const set = (name, draw, restAngle = 0) => {
    const frames = []; for (let a = 0; a < 8; a++) { const F = new Frame(72, 72, 36, 36), r = (a / 8) * Math.PI * 2, u = [Math.cos(r), Math.sin(r)]; F.part((L) => draw(L, u, [-u[1], u[0]], (q) => F.P(q))); F.finish({ selout: false }); frames.push(put(name, a, F.img, F.ox, F.oy)); }
    const F = new Frame(72, 72, 36, 36), r = (restAngle * Math.PI) / 180, u = [Math.cos(r), Math.sin(r)]; F.part((L) => draw(L, u, [-u[1], u[0]], (q) => F.P(q), true)); F.finish({ selout: false }); const [ox, oy] = lying(F.img);
    G[name] = { frames, rest: put(name, 'rest', F.img, ox, oy) };
  };
  const lin = (u, n, a, b) => [u[0] * a + n[0] * b, u[1] * a + n[1] * b];
  const HR = kind === 'mourner' ? gibKit(kind).neck : k.flesh;
  // arm and leg: the cut end ragged and wet, bone at the core
  set('arm', (L, u, n, P) => { const A = P(lin(u, n, -d.UA * 0.8, 0)), Bq = P(lin(u, n, d.UA * 0.2, 0)), Cq = P(lin(u, n, d.UA * 0.2 + d.FA * 0.9, 3)), w = unit(Bq, Cq), m = [-w[1], w[0]];
    drawArm(L, kind, A, Bq, Cq, false, { bare: 1, hand: 'none' });
    L.ellipse(Cq[0] + w[0], Cq[1] + w[1], 1.7, 1.7, HR[3]); for (const [a, c] of [[-0.55, 4], [0, 3], [0.55, 4]]) { const e = [w[0] * Math.cos(a) - w[1] * Math.sin(a), w[0] * Math.sin(a) + w[1] * Math.cos(a)]; for (let j = 2; j <= 4; j++) L.px(Cq[0] + e[0] * j, Cq[1] + e[1] * j, HR[j === 4 ? 2 : c]); } L.px(Cq[0] - m[0] * 2, Cq[1] - m[1] * 2, HR[2]);
    wound(L, add(A, u, -1.2), [-u[0], -u[1]], 3); });
  set('leg', (L, u, n, P) => { const A = P(lin(u, n, -d.TH * 0.9, 0)), Bq = P(lin(u, n, d.TH * 0.1, 0)), Cq = P(lin(u, n, d.TH * 0.1 + d.SH * 0.9, -3)); drawLeg(L, kind, A, Bq, Cq, false, { toe: n }); wound(L, add(A, u, -1.6), [-u[0], -u[1]], 4); });
  // torso: seen from the front as it tumbles: a wedge of ribcage, wide at the shoulders, with a stub where each arm
  // was, the neck cut short, the spine standing out of the cut below and a loop of gut trailing after it
  const TW = { walker: [7, 10.5, 12.5, 13], mourner: [6, 8.5, 10.5, 15], guard: [10, 13.5, 16, 16] }[kind];
  set('torso', (L, u, n, P, rest) => {
    const Ln = TW[3], at = (a, b) => P(lin(u, n, a - Ln / 2, b)), cl = kind === 'mourner' ? GK.violet.slice(1, 6) : k.cloth;
    const lo = TW[0] / 2 - 0.5; ribbon(L, rest ? [at(-1, lo - 1), at(-4.5, lo + 1), at(-8.5, lo + 2), at(-12, lo + 2)] : [at(-1, 1.5), at(-4.5, 4), at(-8.5, 0.5), at(-12, 3.5)], [2.6, 2.4, 2.4, 2], (s, uu) => Z.gut[(uu % 3.2) < 0.8 ? 1 : s > 0.25 ? 3 : s < -0.35 ? 1 : 2]);
    for (let j = 0; j < 4; j++) { const q = at(-j, -0.5); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, Z.bone[j === 3 ? 3 : j === 1 ? 1 : 2]); }
    for (const sd of [-1, 1]) { const a0 = at(Ln - 2, sd * (TW[2] / 2 - 1)), e = unit([0, 0], lin(u, n, rest ? -0.95 : -0.45, sd * (rest ? 0.3 : 0.9))), a1 = add(a0, e, rest ? 3 : 4); seg(L, a0, a1, k.aw[0] + 0.6, k.aw[0], kind === 'walker' && sd < 0 ? k.flesh : cl, sd > 0 ? -0.12 : 0.06); wound(L, add(a1, e, 1.2), e, 3); }
    seg(L, at(Ln - 1, 0), at(Ln + 1.6, 0), k.neck + 1, k.neck, kind === 'walker' ? k.flesh : cl, -0.1); wound(L, at(Ln + 2.6, 0), u, 3);
    ribbon(L, [at(0, 0), at(Ln * 0.5, 0), at(Ln, 0)], TW.slice(0, 3), (s, uu, x, y, nx, ny) => {
      const v = lit(s, nx, ny) * 0.75 + 0.2, t = uu / Ln, as = Math.abs(s);
      if (uu < 1.3) return as > 0.8 ? Z.rot[0] : uu < 0.7 ? BL[2] : BL[3];
      if (kind === 'walker') { if (s > -0.62 && s < 0.8 && t > 0.14 && t < 0.74) return as < 0.12 ? Z.bone[1] : ((uu + 0.2) % 2.9) < 1.25 ? Z.bone[s > 0 ? 3 : 2] : Z.rot[s > 0 ? 1 : 0]; if (t > 0.74 && s < 0.1) return tone(k.flesh, v + 0.1); return tone(cl, v, as < 0.1 ? -1 : 0); }
      if (kind === 'mourner') { if (s > -0.5 && s < 0.5 && t > 0.2 && t < 0.72) return as < 0.1 ? GK.bone[2] : ((uu + 0.2) % 2.6) < 1.2 ? GK.bone[s > 0 ? 5 : 4] : GK.violet[0]; return t > 0.82 ? GK.bone[s > 0 ? 4 : 3] : tone(cl, v); }
      if (as < 0.4) return as > 0.3 ? Z.tabard[0] : uu > 5 && uu < 9 && as < 0.14 ? ENV.gold[3] : tone(Z.tabard, v + 0.1);
      return tone(cl, v, Math.floor((s * 0.5 + 0.5) * 12) % 3 === 0 ? -1 : 0); }, { flat: true });
    for (const b of [-TW[0] / 2 + 0.5, TW[0] / 2 - 1]) { const q = at(-1.2, b); L.px(q[0], q[1], cl[1]); }
  }, 0);
  if (kind === 'guard') set('haft', (L, u, n, P) => haft(L, P(lin(u, n, -HAFT / 2 + 6, 0)), (Math.atan2(u[0], u[1]) * 180) / Math.PI, 6));
  // head: eight constructed views for the tumble; at rest it lies face-down as pixelled, with the stump showing
  { const frames = []; for (let a = 0; a < 8; a++) { const F = gibHead(kind, a * 45); frames.push(put('head', a, F.img, F.ox, F.oy)); }
    const hd = HEADS[kind].down, F = new Frame(44, 44, 22, 22);
    F.part((L) => { if (kind !== 'mourner') stamp(L, spr(hd, k), hd.at, [14, 22]); else stamp(L, headSprite('down'), headAt('down'), [14, 22]);
      wound(L, [13, 22 + (kind === 'walker' ? 0 : 1)], [-1, 0], 3); }); F.finish({ selout: false }); const [ox, oy] = lying(F.img);
    G.head = { frames, rest: put('head', 'rest', F.img, ox, oy) }; }
  // chunks
  G.chunks = [];
  for (const [name, src] of Object.entries(CHUNKS)) {
    const gs = (name === 'foot' && kind === 'guard' ? BOOT_FOOT : src).map((s) => { const F = new Frame(20, 20, 6, 6); F.part((L) => L.blit(grid(s, cp), 6, 6)); F.finish({ selout: false }); return F.img; });
    const c = (im) => { const b = im.bounds(); return [b.x + (b.w >> 1), b.y + (b.h >> 1)]; };
    const frames = [put(name, 0, gs[0], ...c(gs[0])), put(name, 1, gs[1], ...c(gs[1])), put(name, 2, gs[0].flipX(), ...c(gs[0].flipX())), put(name, 3, gs[1].flipX(), ...c(gs[1].flipX()))];
    G.chunks.push({ name, frames, rest: put(name, 'rest', gs[2], ...lying(gs[2])) });
  }
}

// ------------------------------------------------------------------------------------------------ bake
export function bakeZombies(atlas = new Atlas(1024)) {
  const meta = {}, preview = [], techniques = {};
  for (const kind of Object.keys(KINDS)) {
    if (DEAD[kind]) { bakeDead(atlas, meta, techniques, preview, kind, CHUNKS); continue; }
    const A = zombieAnims(kind), k = KINDS[kind], seen = new Map(); meta[kind] = {}; let n = 0;
    for (const [name, an] of Object.entries(A)) {
      const m = (meta[kind][name] = { frames: [], dur: an.frames.map((fr) => fr.dur), loop: an.loop });
      if (an.frames.some((fr) => fr.adv)) m.adv = an.frames.map((fr) => fr.adv || 0);
      if (an.active) { m.active = an.active; m.box = an.box; } if (an.slam) m.slam = an.slam;
      if (name.startsWith('death')) { m.spurt = []; m.down = an.down; m.lieX = an.lieX; if (an.clang) m.clang = an.clang; }
      an.frames.forEach((fr) => {
        const id = JSON.stringify([fr.p, fr.o || 0]); let hit = seen.get(id);
        if (!hit) { const F = drawZombie(kind, fr.p, { clip: true, ...(fr.o || {}) }), key = `z_${kind}_${n++}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy });
          register(atlas,F,kind==='guard'?{...k.base,...fr.p}:{...k.base,...fr.p,own:{...k.base,...fr.p}},q=>drawZombie(kind,q,{clip:true,...fr.o}));
          const g = F.g, q = name === 'death_noarm' ? g.armN.sh : name === 'death' ? g.at(k.d.T * 0.62, 1) : add(g.neck, g.u2, 1); hit = { key, img: F.img, ox: F.ox, oy: F.oy, q: [Math.round(q[0]), Math.round(q[1])], up: [g.u2[0], g.u2[1]] }; seen.set(id, hit); }
        m.frames.push(hit.key); if (m.spurt) m.spurt.push([hit.q[0], hit.q[1], +hit.up[0].toFixed(2), +hit.up[1].toFixed(2)]);
        preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, kind, anim: name });
      });
      if (m.adv) m.speed = +(m.adv.reduce((s, v) => s + v, 0) / m.dur.reduce((s, v) => s + v, 0)).toFixed(4);
    }
    bakeGibs(atlas, meta, kind, preview);
  }
  // The room tint is applied to one image, including all three new attacks.
  const extra = orders(atlas, {kinds:{guard:meta.guard}});
  atlas.items.push(...extra.atlas.items);
  atlas.maxW = 1024;
  return { atlas, meta, preview, techniques:{ ...techniques, ...extra.meta.kinds } };
}

if (process.argv[1] && process.argv[1].endsWith('zombie.mjs')) {
  const mode = process.argv[2] || 'walker', out = process.env.ZOUT || '/tmp/out/enemy/', bgs = ['#24223f', '#2c2848'];
  if (mode === 'heads') {
    const fr = []; for (const kind of Object.keys(KINDS)) for (const h of Object.values(HEADS[kind])) { const im = spr(h, KINDS[kind]); fr.push({ img: im, ox: im.w >> 1, oy: im.h }); }
    for (const kind of ['walker', 'guard']) for (const far of [false, true]) { for (const h of Object.values(HANDS)) { const im = spr(h, KINDS[kind], far, far); fr.push({ img: im, ox: im.w >> 1, oy: im.h }); } }
    for (const kind of ['walker', 'guard']) for (const h of Object.values(FEET[kind === 'guard' ? 'boot' : 'bare'])) { const im = spr(h, KINDS[kind]); fr.push({ img: im, ox: im.w >> 1, oy: im.h }); }
    for (const h of Object.values(HELM)) { const im = spr(h, KINDS.guard); fr.push({ img: im, ox: im.w >> 1, oy: im.h }); }
    sheet(fr, { cols: 8, cell: [22, 22], origin: [11, 20], bg: ['#24223f', '#321c30'] }).save(out + 'heads.png', 8);
  } else if (mode === 'pick') { // node zombie.mjs pick <anim> <i,j,..> [scale]: chosen frames of all three kinds on wide cells
    const an = process.argv[3] || 'death', idx = (process.argv[4] || '8').split(',').map(Number), fr = [];
    for (const kind of Object.keys(KINDS)) { const A = zombieAnims(kind)[an]; for (const i of idx) { const q = A.frames[i]; if (!q) continue; const F = drawZombie(kind, q.p, { clip: true, ...(q.o || {}) }); fr.push({ img: F.img, ox: F.ox, oy: F.oy }); } }
    sheet(fr, { cols: idx.length, cell: [184, 100], origin: [84, 92], bg: ['#24223f', '#321c30'] }).save(`${out}pick_${an}.png`, +(process.argv[5] || 4));
  } else if (mode === 'base') {
    const fr = Object.keys(KINDS).map((kind) => { const F = drawZombie(kind, {}); return { img: F.img, ox: F.ox, oy: F.oy }; });
    sheet(fr, { cols: 3, cell: [72, 96], origin: [30, 88], bg: ['#24223f', '#321c30'] }).save(out + 'base.png', 6);
  } else {
    const { preview, meta } = bakeZombies(), only = process.argv[3], sc = +(process.argv[4] || 3);
    const fr = preview.filter((p) => p.kind === mode && (!only || p.anim.startsWith(only)));
    const gib = only === 'gibs';
    sheet(fr, gib ? { cols: 9, cell: [44, 40], origin: [22, 24], bg: bgs } : { cols: only ? 8 : 14, cell: mode === 'guard' ? [104, 112] : [96, 84], origin: mode === 'guard' ? [44, 104] : [40, 76], bg: bgs }).save(`${out}zombie_${mode}${only ? '_' + only : ''}.png`, sc).save('/tmp/out/zombie.png', sc);
    for (const [n, m] of Object.entries(meta[mode])) if (m.speed) console.log(mode, n, 'px/tick', m.speed, 'ticks', m.dur.reduce((s, v) => s + v, 0));
    console.log(fr.length, 'frames');
  }
}

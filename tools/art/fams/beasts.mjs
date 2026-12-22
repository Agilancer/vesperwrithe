// The four-footed: the bone hound, the sacristy cat, the bell toad.
import { cel, part, lay, blob, limb, ln, pal, R, stamp, moonrim, tone, ink, icon, lerp, rad, lit, OX, GY, W, H, Img, INK } from './_kit.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, FOES_BEASTS_RAW as B, FOES_ELEMENTS_RAW as X, FOES_DEAD_RAW as D, FOES_GARRISON_RAW as K } from '../palette.mjs';
import { ik, step, bound, wave, gp } from './_gait.mjs';

const N8 = [0, 1, 2, 3, 4, 5, 6, 7];
// the gallop: the hind feet strike one after the other, the fore feet after them, and twice in the round none is down; the back
// opens as he reaches and closes as he gathers. By frame: how far the rump and the withers rise, and how far the back is drawn out
const GAL = { hip: [1, 1, 0, -1, -2, -2, -2, 0], sh: [-2, -2, -2, -1, 1, 1, 0, -2], ex: [-1, 0, 1, 1.6, 1, 0, -1, -1.6], fore: [0.45, 0.55], hind: [0, 0.9] };

// ---------------------------------------------------------------- Bone Hound
const Bo = D.bone, hoP = pal('abcdef', Bo, 'm', D.marrow[1], 'k', INK, 'o', Z.eyeGlow, 'y', Z.eye, 'r', E.carpet[3], 'R', E.carpet[4], 'q', E.carpet[2], 'g', E.gold[4]);
const HO_HEAD = R(`
  .e.............
  .ed.ee.........
  ..dedeef.......
  ..deffffff.....
  .deffffffffe...
  .dfmmmffffffffe
  .demoymeffeefff
  ..dmoommeeeeekk
  ..cdmmeddeeedkc
  ...ccddefcfcfcf`);
const HO_JAW = R(`
  ..bcddeecfcfcf
  ...bcdddddddd.
  .....bccccc...`);
// the head he carries: the same skull, two pixels shorter in the muzzle (the icon keeps the long one)
const HO_H = R(`
  .e...........
  .ed.ee.......
  ..dedeef.....
  ..defffff....
  .defffffffe..
  .dfmmmffffffe
  .demoymefefff
  ..dmoommeeekk
  ..cdmmedeedkc
  ...ccdefcfcff`);
const HO_J = R(`
  ..bcdeecfcfc
  ...bcdddddd.
  ....bccccc..`);
// all of him but the skull a tone under it, so it is the skull that is seen, and he is not one of theirs
const Rib = Bo.slice(0, 5);
const HO_RAGGED = E.carpet;
const bone = (q, A, T, r, c = Bo) => { limb(q, [[A[0], A[1], r + 0.35], [(A[0] + T[0]) / 2, (A[1] + T[1]) / 2, r - 0.1], [T[0], T[1], r + 0.3]], c); };
function hound(i, o = {}) {
  const img = cel(), run = o.run ?? true, gal = o.gal, ph = i / 8, bob = gal ? 0 : o.bob ?? (run ? [0, -1, -1, 0, 0, -1, -1, 0][i] : [0, 0, 0, -1, -1, -1, 0, 0][i]);
  const hipY = -13.6 + bob + (gal ? GAL.hip[i] - 0.4 : (o.hip || 0) - 0.4), shY = -15 + bob + (gal ? GAL.sh[i] : o.sh || 0), ex = gal ? GAL.ex[i] : 0, hip = gp(-6 - ex, hipY), sh = gp(4 + ex * 0.6, shY), S = 22;
  const leg = (kind, phase, far) => { const fore = kind === 'f', base = fore ? 3.4 : -6, st = o.feet ? o.feet[(fore ? 0 : 1) + (far ? 2 : 0)] : gal ? bound(ph + (fore ? GAL.fore : GAL.hind)[far ? 1 : 0], 56, 0.2, 5, 2) : run ? step(ph + phase, S, 0.5, 5) : [far ? (fore ? 2 : 2) : (fore ? -1 : -2), 0];
    const F = gp(base + st[0] + (fore ? 1 : 0), -2.5 + st[1]), A = fore ? [sh[0] + (far ? 1.5 : 0), sh[1] + 1.5] : [hip[0] + (far ? 1.5 : 0), hip[1] + 1], c = far ? Rib.slice(0, 3) : Rib;
    lay(img, part((q) => { if (fore) { const K1 = ik(A, [F[0], F[1] - 1], 6.6, 6.8, -1); bone(q, A, K1, 1.1, c); bone(q, K1, [F[0] - 0.6, F[1] - 0.5], 0.85, c); } else { const hk = [F[0] - 2.4 - st[1] * 0.2, F[1] - 4.2], K1 = ik(A, hk, 5.6, 5.6, 1); bone(q, A, K1, 1.25, c); bone(q, K1, hk, 0.9, c); bone(q, hk, [F[0] - 0.8, F[1] - 0.4], 0.75, c); } const y = Math.round(F[1]); ln(q, [[F[0] - 1, y], [F[0] + 2, y]], c[c.length - 2]); q.px(F[0] - 1, y + 1, c[1]); ln(q, [[F[0], y + 1], [F[0] + 2, y + 1]], c[c.length - 3]); }), Bo[0]); };
  leg('h', 0.5, true); leg('f', 0, true);
  // tail: a whip of little bones, wagging behind the beat
  const t1 = wave(i, 8, -0.1), t2 = wave(i, 8, -0.28), T = o.tail || [[-2, -3], [-4, -5.5 + t1 * 0.5], [-5 + t1 * 0.6, -9 + t2 * 0.5], [-4.5 + t2 * 1.8, -12.5]];
  lay(img, part((q) => { const Q = [[hip[0], hip[1] - 1], ...T.map(([a, b]) => [hip[0] + a, hip[1] + b])]; limb(q, Q.map(([a, b], j) => [a, b, [1.3, 1.1, 1, 0.9, 0.7][j]]), Rib, { fn: (x, y, l, at) => ((at * 2.4) % 1 < 0.3 ? Bo[1] : tone(Rib.slice(1), l)) }); }), Bo[0]);
  // the cage of ribs: dark inside, five bows of bone, the keel under them
  lay(img, part((q) => { const x0 = sh[0] - 6.4, y0 = (hip[1] + sh[1]) / 2; q.poly([[x0, y0], [sh[0] + 2, sh[1]], [sh[0] + 3, sh[1] + 5], [sh[0] - 1, sh[1] + 8], [x0 + 1, y0 + 5]], D.marrow[1]);
    for (let j = 0; j < 5; j++) { const x = x0 + 0.3 + j * 1.8, l = 4.6 + j * 0.75; const yy = lerp(y0, sh[1], j / 4); ln(q, [[x, yy + 1], [x - 0.8, yy + l * 0.5], [x + 0.6, yy + l + 0.5]], j < 2 ? Bo[2] : Bo[3]); q.px(x + 0.6, yy + l + 0.5, Bo[1]); }
    limb(q, [[x0 + 2, y0 + 6, 0.8], [sh[0] + 1, sh[1] + 8, 1]], Bo.slice(0, 4)); }), Bo[0]);
  // spine and pelvis
  lay(img, part((q) => { limb(q, [[hip[0] - 1, hip[1], 1.7], [hip[0] + 3, hip[1] - 0.6, 1.2], [sh[0] - 3, sh[1] - 0.8, 1.3], [sh[0] + 2, sh[1] - 0.5, 1.7]], Rib); for (let x = Math.round(hip[0]) + 2; x < sh[0] + 1; x += 3) { const y = Math.round(lerp(hip[1], sh[1], (x - hip[0]) / 10)); q.px(x, y - 2, Bo[4]); q.px(x, y - 1, Bo[3]); q.px(x + 1, y, Bo[1]); } blob(q, hip[0] - 0.5, hip[1] + 1, 2.6, 2.3, Rib); q.px(hip[0], hip[1] + 1, D.marrow[1]); q.px(hip[0] + 1, hip[1] + 1, D.marrow[1]); }), Bo[0]);
  leg('h', 0, false); leg('f', 0.5, false);
  const [hx, hy] = o.head || [4, -11 + (run ? [0, 1, 1, 0, 0, 1, 1, 0][i] : [0, 0, 0, 0, -1, -1, 0, 0][i])], X0 = Math.round(sh[0] + hx - 4), Y0 = Math.round(sh[1] + hy);
  lay(img, part((q) => { limb(q, [[sh[0] + 1, sh[1], 1.8], [X0 + 4, Y0 + 7, 1.7]], Rib); }), Bo[0]);
  // what is left of his collar, and its tag
  lay(img, part((q) => { const cx = (sh[0] + 1 + X0 + 4) / 2 + 0.5, cy = (sh[1] + Y0 + 7) / 2 + 0.5; limb(q, [[cx - 2.2, cy - 1.4, 1.1], [cx + 1.8, cy + 1.2, 1.1]], [HO_RAGGED[2], HO_RAGGED[3], HO_RAGGED[4]]); q.px(cx + 2, cy + 3, E.gold[4]); q.px(cx + 1, cy + 3, E.gold[3]); q.px(cx + 2, cy + 4, E.gold[3]); }), Bo[0]);
  if (o.howl) { const cx = X0 + 6, cy = Y0 + 4; lay(img, part((q) => { limb(q, [[cx + 1, cy + 1, 2.2], [cx + 7, cy - 4, 1.3]], Bo.slice(1, 5)); }), Bo[0]); lay(img, part((q) => { limb(q, [[cx - 3, cy + 1, 1], [cx - 7, cy + 3, 0.7]], Bo.slice(2)); limb(q, [[cx - 2, cy - 1, 1], [cx - 6, cy, 0.7]], Bo.slice(2)); blob(q, cx, cy, 4, 3.8, Bo.slice(1)); limb(q, [[cx + 1, cy - 1, 2.6], [cx + 4.4, cy - 9, 1.5]], Bo.slice(1), { b: 0.15 }); q.px(cx + 4, cy - 11, INK); q.px(cx + 5, cy - 11, INK); for (const [x, y] of [[5, -4], [6, -6], [6, -8]]) q.px(cx + x, cy + y, Bo[5]); }), Bo[0]); img.rect(cx - 1, cy - 2, 3, 3, D.marrow[1]); img.rect(cx, cy - 2, 2, 2, Z.eyeGlow); img.px(cx + 1, cy - 2, Z.eye); }
  else { const j = o.jaw || 0; if (j) lay(img, part((q) => { q.rect(X0 + 5, Y0 + 9, 5, j + 1, D.marrow[1]); }), null); lay(img, part((q) => stamp(q, HO_J, hoP, X0 + 1 - (j > 2 ? 1 : 0), Y0 + 9 + (j || 1))), Bo[0]); lay(img, part((q) => stamp(q, o.blink ? HO_H.map((r) => r.replace(/oy/, 'mm').replace(/oo/, 'mm')) : HO_H, hoP, X0, Y0)), Bo[1]); }
  return ink(img);
}
const HOUND = { dur: 3, stride: 22, frames: N8.map((i) => hound(i)),
  acts: { run: { dur: 3, stride: 56, frames: N8.map((i) => hound(i, { gal: 1, head: [4, -11 + [1, 1, 0, 0, -1, -1, 0, 1][i]], jaw: [0, 0, 1, 2, 2, 1, 0, 0][i], tail: [[-2, -2.4], [-4, -4.4 + wave(i, 8, -0.1) * 0.6], [-6, -7 + wave(i, 8, -0.2)], [-6.6, -10.4 + wave(i, 8, -0.3) * 1.6]] })) },
    crouch: { dur: 6, frames: [hound(0, { run: false, bob: 0, hip: 2, sh: 5, head: [6, -8], jaw: 1, tail: [[-2, -2], [-4, -3], [-6.4, -4.6], [-7.4, -7.4]], feet: [[4, 0], [1, 0], [6, 0], [3, 0]] })] },
    idle: { dur: 9, frames: N8.map((i) => hound(i, { run: false, blink: i === 6, jaw: [0, 0, 1, 2, 2, 1, 0, 0][i] })) },
    bite: { dur: 4, frames: [hound(0, { run: false, head: [1, -11], jaw: 4, hip: -1, sh: 1, feet: [[-1, 0], [-1, 0], [3, 0], [2, 0]] }), hound(2, { run: false, head: [6, -8], jaw: 0, hip: 0, sh: 1, feet: [[4, 0], [-4, 0], [6, 0], [-1, 0]] })] },
    pounce: { dur: 5, frames: [hound(1, { run: false, head: [4, -11], jaw: 3, hip: 0, sh: -3, tail: [[-3, -1], [-5, -1], [-7, -2], [-9, -4]], feet: [[7, -7], [-7, -3], [9, -9], [-5, -5]] }), hound(3, { run: false, head: [5, -10], jaw: 4, hip: -3, sh: -1, tail: [[-3, -2], [-5, -4], [-7, -6], [-8, -9]], feet: [[8, -3], [-6, -6], [10, -5], [-3, -8]] })] },
    cry: { dur: 7, frames: [hound(1, { run: false, howl: 1, head: [0, -11], hip: 3, feet: [[0, 0], [3, 0], [2, 0], [5, 0]] }), hound(3, { run: false, howl: 1, head: [0, -12], hip: 3, feet: [[0, 0], [3, 0], [2, 0], [5, 0]] })] } },
  icon: icon((q) => { stamp(q, HO_JAW, hoP, 1, 11); stamp(q, HO_HEAD, hoP, 0, 1); }) };

// ---------------------------------------------------------------- Sacristy Cat: black, a silver edge, two lamps
const Ct = [P.trouser[0], P.trouser[1], P.trouser[2], P.trouser[3], E.stone[5]], caP = pal('abcde', Ct, 's', P.steel[2], 'S', P.steel[3], 'y', B.leaf[7], 'Y', E.flame[4], 'k', INK, 'p', B.pink[2], 'g', E.gold[4], 'G', E.gold[2], 'r', E.carpet[3], 'R', E.carpet[4], 'w', Z.bone[3]);
const CAT_HEAD = R(`
  .s......s..
  .es....Sd..
  .dpe..edpd.
  .deeSSeddd.
  .deedddddd.
  dYkydddYkyb
  dyyycddyyyb
  .ddddpddddb
  .bccdkddccb
  ..bbcccbb..`);
const CAT_SHUT = CAT_HEAD.map((r, i) => (i === 5 ? 'ddddddddddb' : i === 6 ? 'dkkkcddkkkb' : r)), CAT_HISS = CAT_HEAD.map((r, i) => (i === 0 ? '...........' : i === 1 ? 's.........s' : i === 2 ? 'dde.....edd' : i === 7 ? '.ddwrRrwddb' : i === 8 ? '.bcrRpRrccb' : i === 9 ? '..bwrRrwb..' : r));
const catSide = (img, x, y, o = {}) => lay(img, part((q) => stamp(q, o.g || CAT_HEAD, caP, x, y)), Ct[0]);
function cat(i, o = {}) {
  const img = cel(), gal = o.gal, ph = i / 8, bob = gal ? GAL.hip[i] : o.bob ?? [0, 0, -1, -1, 0, 0, -1, -1][i], S = 24, ex = gal ? GAL.ex[i] : 0, hip = gp(-7 - ex * 0.6, -10 + bob + (o.hip || 0)), sh = gp(5 + ex * 0.6, -10 + (gal ? GAL.sh[i] : o.bob ?? [-1, 0, 0, 0, -1, 0, 0, 0][i]) + (o.sh || 0));
  const leg = (fore, phase, far) => { const st = o.feet ? o.feet[(fore ? 0 : 1) + (far ? 2 : 0)] : gal ? bound(ph + (fore ? GAL.fore : GAL.hind)[far ? 1 : 0], 56, 0.2, 4.4, 2) : step(ph + phase, S, 0.62, 4), F = gp((fore ? 6 : -7) + st[0], -1 + st[1]), A = fore ? [sh[0] + (far ? 1 : 0), sh[1] + 1.5] : [hip[0] + (far ? 1 : 0), hip[1] + 1], c = far ? Ct.slice(1, 4) : Ct.slice(1, 5);
    lay(img, part((q) => { if (fore) { const K1 = ik(A, F, 5, 5.2, -1); limb(q, [[...A, 1.9], [...K1, 1.3], [F[0], F[1], 0.95]], c); } else { const hk = [F[0] - 2, F[1] - 3], K1 = ik(A, hk, 4.6, 4.4, 1); limb(q, [[...A, 2.4], [...K1, 1.6], [...hk, 1], [F[0], F[1], 0.95]], c); } limb(q, [[F[0], F[1] + 0.2, 0.9], [F[0] + 1.4, F[1] + 0.3, 0.8]], c); }), Ct[0]); };
  const t1 = wave(i, 8, -0.1), t2 = wave(i, 8, -0.3), T = o.tail || [[-3, -3], [-5, -7 + t1 * 0.5], [-5 + t1, -11], [-7.5 + t2 * 1.5, -13.5], [-9 + t2 * 1.5, -12]];
  leg(false, 0.5, true); leg(true, 0.25, true);
  lay(img, part((q) => limb(q, [[hip[0] - 1, hip[1] - 1, 1.6], ...T.map(([a, b], j) => [hip[0] + a, hip[1] + b, [1.3, 1.2, 1.2, 1.1, 0.8][j]])], Ct.slice(1))), Ct[0]);
  lay(img, part((q) => limb(q, [[hip[0], hip[1], 3.3], [(hip[0] + sh[0]) / 2, (hip[1] + sh[1]) / 2 + 0.6 + (o.arch || 0) + (gal ? ex * 0.9 - 0.6 : 0), 2.9], [sh[0], sh[1], 3.2]], Ct.slice(1))), Ct[0]);
  leg(false, 0, false); leg(true, 0.75, false);
  const [hx, hy] = o.head || [1, -10]; lay(img, part((q) => limb(q, [[sh[0] + 1, sh[1] - 1, 2.6], [sh[0] + hx + 4, sh[1] + hy + 6, 2.4]], Ct.slice(1))), Ct[0]);
  lay(img, part((q) => { const x = Math.round(sh[0] + hx + 2), y = Math.round(sh[1] + hy + 9); ln(q, [[x, y], [x + 5, y]], E.carpet[3]); q.px(x, y, E.carpet[2]); q.px(x + 4, y + 1, E.gold[4]); q.px(x + 5, y + 1, E.gold[3]); q.px(x + 4, y + 2, E.gold[3]); }));
  catSide(img, Math.round(sh[0] + hx), Math.round(sh[1] + hy), { g: o.g });
  if (o.claw) lay(img, part((q) => { const [x, y] = [sh[0] + o.claw[0], sh[1] + o.claw[1]]; limb(q, [[sh[0] + 1, sh[1] + 1, 1.6], [(sh[0] + 1 + x) / 2, (sh[1] + y) / 2 - 1, 1.4], [x, y, 1.6]], Ct.slice(1)); for (const d of [-1, 0, 1]) { q.px(x + 2, y + d * 1.4, P.steel[4]); q.px(x + 3, y + d * 1.4 + 1, P.steel[3]); } }), Ct[0]);
  moonrim(img, (c, up, side, x, y) => (Ct.slice(2, 5).includes(c) && up ? (side ? P.steel[2] : E.stone[6]) : 0), { min: 4 });
  return ink(img);
}
// sat down: haunches under him, forefeet together, the tail round them with a mind of its own
function catSit(i) {
  const img = cel(), br = [0, 0, 0, 1, 1, 1, 0, 0][i], t = wave(i, 8, 0), tip = [0, 1, 2, 3, 3, 2, 1.4, 0.6][i], g = i === 5 ? CAT_SHUT : i === 2 ? CAT_HEAD.map((r, k) => (k < 2 ? r.replace(/S|s\.\.$/g, (m) => m) : r)) : CAT_HEAD;
  lay(img, part((q) => limb(q, [[...gp(-6, -2.2), 1.6], [...gp(-10, -2), 1.4], [...gp(-13, -3 - tip * 0.4), 1.3], [...gp(-14 - (tip > 1 ? 1 : 0), -6 - tip * 1.2), 1]], Ct.slice(1))), Ct[0]);
  lay(img, part((q) => { blob(q, ...gp(-3, -5), 6, 5.2, Ct.slice(1)); limb(q, [[...gp(-3, -7), 4], [...gp(0.5, -12.5 - br * 0.5), 3.2]], Ct.slice(1)); }), Ct[0]);
  lay(img, part((q) => limb(q, [[...gp(3, -9), 1.7], [...gp(3.6, -4), 1.3], [...gp(4, -1), 1.1], [...gp(5.2, -0.9), 0.9]], Ct.slice(1, 4))), Ct[0]);
  lay(img, part((q) => limb(q, [[...gp(1, -9), 1.9], [...gp(1.4, -4), 1.4], [...gp(1.5, -1), 1.1], [...gp(3, -0.9), 0.9]], Ct.slice(1))), Ct[0]);
  lay(img, part((q) => { blob(q, ...gp(-4.4, -4), 3.8, 3.7, Ct.slice(1)); limb(q, [[...gp(-4, -1), 1.1], [...gp(-0.6, -0.9), 0.9]], Ct.slice(1)); }), Ct[0]);
  const x = OX - 3, y = GY - 24 - br; lay(img, part((q) => { ln(q, [[x + 3, y + 10], [x + 8, y + 10]], E.carpet[3]); q.px(x + 3, y + 10, E.carpet[2]); q.px(x + 6, y + 11, E.gold[4]); q.px(x + 7, y + 11, E.gold[3]); q.px(x + 6, y + 12, E.gold[3]); }));
  catSide(img, x, y, { g }); if (i === 2 || i === 3) { img.px(x + 9, y, 0); img.px(x + 8, y, 0); img.px(x + 9, y + 1, Ct[4]); }
  moonrim(img, (c, up, side) => (Ct.slice(2, 5).includes(c) && up ? (side ? P.steel[2] : E.stone[6]) : 0), { min: 4 });
  return ink(img);
}
const CAT = { dur: 4, stride: 24, frames: N8.map((i) => cat(i)),
  acts: { run: { dur: 3, stride: 56, frames: N8.map((i) => cat(i, { gal: 1, head: [1.6, -9 + [1, 1, 0, 0, -1, -1, 0, 1][i]], tail: [[-3, -2], [-6, -3 + wave(i, 8, -0.1) * 0.6], [-8.6, -5.4 + wave(i, 8, -0.2)], [-10.6, -8 + wave(i, 8, -0.3) * 1.4], [-11, -10 + wave(i, 8, -0.36) * 1.8]] })) },
    crouch: { dur: 6, frames: [cat(1, { bob: 0, hip: 1, sh: 3, arch: 0.4, head: [3, -9.4], tail: [[-3, -0.6], [-6, 0.6], [-8.6, 0.4], [-10.8, -1.4], [-11.4, -3.6]], feet: [[4, 0], [1, 0], [5, 0], [3, 0]] })] },
    idle: { dur: 11, frames: N8.map(catSit) },
    bite: { dur: 4, frames: [cat(1, { bob: 0, g: CAT_HISS, head: [0, -10], sh: -3, claw: [11, -12], feet: [[3, 0], [0, 0], [2, 0], [2, 0]] }), cat(2, { bob: 0, g: CAT_HISS, head: [3, -9], sh: -1, claw: [12, 2], feet: [[3, 0], [-2, 0], [3, 0], [1, 0]] })] },
    pounce: { dur: 5, frames: [cat(1, { bob: 0, sh: -4, hip: 0, head: [3, -9], tail: [[-3, 0], [-6, 1], [-9, 0], [-12, -2], [-13, -4]], feet: [[6, -8], [-6, -2], [8, -10], [-4, -4]] }), cat(3, { bob: 0, sh: -1, hip: -4, head: [4, -8], g: CAT_HISS, tail: [[-3, -2], [-6, -4], [-9, -6], [-11, -9], [-10, -11]], feet: [[7, -2], [-3, -8], [9, -4], [-1, -9]] })] },
    cry: { dur: 5, frames: [0, 1].map((k) => cat(1 + k * 2, { bob: 0, g: CAT_HISS, arch: -4, hip: -2, sh: -1, head: [2, -8], tail: [[-2, -4], [-2, -8], [-1 + k, -12], [-1 - k, -15], [-1 + k * 2, -18]], feet: [[-2, 0], [2, 0], [0, 0], [4, 0]] })) } },
  icon: icon((q) => { limb(q, [[7, 14, 4.5], [8, 10, 4]], Ct.slice(1)); stamp(q, CAT_HEAD, caP, 3, 2); ln(q, [[5, 12], [10, 12]], E.carpet[3]); q.px(8, 13, E.gold[4]); q.px(9, 13, E.gold[3]); }) };

// ---------------------------------------------------------------- Bell Toad: bronze gone green, a throat that tolls
const Bz = E.bronze, Vd = P.verdigris, toP = pal('abcdefg', Bz, 'v', Vd[0], 'V', Vd[1], 'W', Vd[2], 'k', INK, 'y', E.gold[4], 'o', E.gold[2], 'w', X.toadB[3], 'x', X.toadB[2], 'z', X.toadB[4], 'p', B.pink[3], 'P', B.pink[2]);
// [forward, up, squash (down < 0 < up), pose of the hind legs, pose of the fore]
const HOP = [[0, 0, 0, 'sit', 'sit'], [-4, 0, -2, 'sit', 'sit'], [1, 0, 1, 'push', 'lift'], [3, 6, 2, 'trail', 'tuck'], [5, 9, 1, 'trail', 'tuck'], [7, 6, 0, 'tuck', 'reach'], [8, 0, -1, 'tuck', 'plant'], [4, 0, -2, 'sit', 'sit']];
// its run: a leap four times its own length, down for two frames of the eight
const LEAP = [[5, 0, -1, 'tuck', 'plant'], [-3, 0, -2, 'sit', 'sit'], [-3, 2, 1, 'push', 'lift'], [-2, 7, 2, 'trail', 'tuck'], [0, 11, 2, 'trail', 'tuck'], [2, 12, 1, 'trail', 'tuck'], [4, 9, 0, 'tuck', 'reach'], [6, 4, 0, 'tuck', 'reach']], LEAN = [10, -14, -30, -26, -14, -2, 12, 16];
function toad(i, o = {}) {
  const img = cel(), [dx, up, sq, hl, fl] = o.hop || HOP[i], x = OX + dx, y = GY - up, tilt = o.tilt ?? (fl === 'lift' ? -26 : fl === 'tuck' ? (i === 3 ? -22 : -6) : fl === 'reach' ? 14 : fl === 'plant' ? 10 : -14), cy = y - 8 - sq * 0.4;
  const c = Math.cos(rad(tilt)), s = Math.sin(rad(tilt)), L = (a, b) => [x + a * c - b * s, cy + a * s + b * c];
  const hind = (far) => { const d = far ? 1.5 : 0, C = far ? Bz.slice(1, 5) : Bz.slice(2), A = L(-5 + d, 2); let J;
    if (hl === 'sit') J = [A, [x - 1 + d, y - 6 - sq * 0.2], [x - 8 + d, y - 2.4], [x - 1 + d, y - 1.1]]; else if (hl === 'push') J = [A, [x - 5 + d, y - 3], [x - 9 + d, y - 3], [x - 11 + d, y - 1]]; else if (hl === 'trail') J = [A, L(-8 + d, 5), L(-12 + d, 3), L(-16 + d, 6)]; else J = [A, L(0 + d, 6), L(-6 + d, 8), L(1 + d, 9.4)];
    for (const j of J) j[1] = Math.min(j[1], GY - 1.1);
    lay(img, part((q) => { limb(q, [[...J[0], 2.8], [...J[1], 2.3], [...J[2], 1.4], [...J[3], 1]], C); const [fx, fy] = J[3]; ln(q, [[fx, fy], [fx + 3, fy + (hl === 'trail' ? 1 : 0)]], C[2]); q.px(fx + 1, fy + 1, C[1]); }), Bz[0]); };
  const fore = (far) => { const d = far ? 2 : 0, C = far ? Bz.slice(1, 5) : Bz.slice(2), A = L(4 + d, 3); let J; if (fl === 'sit') J = [A, [x + 3 + d, y - 3], [x + 6 + d, y - 1]]; else if (fl === 'lift') J = [A, L(7 + d, 7), L(9 + d, 9)]; else if (fl === 'tuck') J = [A, L(2 + d, 7), L(6 + d, 8)]; else if (fl === 'reach') J = [A, L(8 + d, 5), L(11 + d, 7)]; else J = [A, [x + 8 + d, y - 4], [x + 8 + d, y - 1]];
    for (const j of J) j[1] = Math.min(j[1], GY - 1.6);
    lay(img, part((q) => { limb(q, [[...J[0], 1.8], [...J[1], 1.4], [...J[2], 1]], C); const [fx, fy] = J[2]; ln(q, [[fx - 1, fy], [fx + 2, fy]], C[2]); }), Bz[0]); };
  hind(true); fore(true);
  // the pale throat, swelling when he croaks
  const th = o.throat || 0; lay(img, part((q) => { const [a, b] = L(6 + th * 0.4, 3.4); blob(q, a, b, 4 + th, 3 + th * 0.9, X.toadB, { b: 0.05 }); }), Bz[0]);
  lay(img, part((q) => { limb(q, [[...L(-5.5, 0.6), 4.6 + sq * -0.2], [...L(0, -0.6), 5.6 + sq * -0.25], [...L(5, -1.6), 4.2]], Bz.slice(1), { b: 0.02 });
    // the mouth's long line, the warts gone green, a stripe of light down the back
    const m = o.mouth || 0; ln(q, [L(9.4, 0.4), L(6, 1.4), L(3, 0.8)], Bz[1]); if (m) { q.poly([L(9.6, -0.6), L(3.4, 0.6), L(4.4, 3 + m), L(9.8, 2 + m)], D.marrow[2]); }
    for (const [a, b, r, k] of [[-7, -1.6, 1.1, 1], [-3, -3.4, 1.3, 2], [1, -3.6, 1, 1], [-4.4, 1.2, 1.2, 0], [0, 0.8, 1.1, 1], [2.8, -1, 0.9, 0]]) { const [p1, p2] = L(a, b); blob(q, p1, p2, r, r, [Vd[Math.max(0, k - 1)], Vd[k]]); } }), Bz[0]);
  hind(false); fore(false);
  // the eye stands up off his head
  { const [a, b] = L(5.4, -5.4); const X0 = Math.round(a) - 2, Y0 = Math.round(b) - 2; lay(img, part((q) => stamp(q, o.shut ? `
    .ffe.
    feeed
    dkkkc
    .ddc.` : `
    .gfe.
    fyyyd
    eykkd
    .ooc.`, toP, X0, Y0)), Bz[1]); const [n1, n2] = L(9, -2.6); img.px(n1, n2, Bz[1]); }
  if (o.tongue) { const [a, b] = L(9.4, 1.6); lay(img, part((q) => { limb(q, [[a - 1, b, 1], [a + o.tongue, b - 1.4, 0.8]], [B.pink[2], B.pink[3]]); blob(q, a + o.tongue + 1, b - 1.4, 2, 1.8, B.pink.slice(2)); }), B.pink[0]); }
  return ink(img);
}
const TOAD = { dur: 5, stride: 32, frames: N8.map((i) => toad(i)),
  acts: { run: { dur: 3, stride: 64, frames: N8.map((i) => toad(i, { hop: LEAP[i], tilt: LEAN[i], throat: [0, 0.4, 0, 0, 0, 0, 0, 0][i] })) },
    crouch: { dur: 6, frames: [toad(0, { hop: [0, 0, -4, 'sit', 'sit'], tilt: -2, throat: 0.6 })] },
    idle: { dur: 9, frames: N8.map((i) => toad(i, { hop: [0, 0, [0, 0, 0, 0, -1, -1, 0, 0][i], 'sit', 'sit'], throat: [0, 0.6, 1.4, 0.6, 0, 0.8, 1.6, 0.6][i], shut: i === 4 })) },
    bite: { dur: 4, frames: [toad(0, { hop: [-1, 0, -1, 'sit', 'sit'], mouth: 1.5, tilt: -18 }), toad(0, { hop: [1, 0, 0, 'sit', 'sit'], mouth: 2, tongue: 9, tilt: -12 }), toad(0, { hop: [0, 0, 0, 'sit', 'sit'], mouth: 1.5, tongue: 4, tilt: -12 })] },
    pounce: { dur: 5, frames: [toad(0, { hop: [0, 0, 2, 'trail', 'reach'], tilt: -24 }), toad(0, { hop: [0, 0, 1, 'trail', 'reach'], tilt: 4, mouth: 1.5 })] },
    spit: { dur: 4, frames: [toad(0, { hop: [-1, 0, -2, 'sit', 'sit'], throat: 2.4, shut: true }), toad(0, { hop: [1, 0, 1, 'sit', 'sit'], mouth: 2.4, tilt: -24 })] } },
  icon: icon((q) => stamp(q, `
    .....gfe......
    ....fyyyd.....
    ..ffeykkdee...
    .ffeeyyyoeeed.
    ffeVVeoodeeeed
    feVWVveeeeeked
    feeVVeeeeeeeec
    eeeeeeeedddddd
    edVvedkkkkkkkc
    ddVveezzzzzwx.
    cddeezzzzzzwx.
    .cddezzzzzwxx.
    ..ccdwwwwwxx..`, toP, 1, 1)) };

export const BEASTS = { hound: HOUND, cat: CAT, toad: TOAD };

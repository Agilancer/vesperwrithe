// The winged beasts: the belfry bat, the carrion raven, the chapel owl.
import { cel, part, lay, blob, limb, ln, pal, R, stamp, skinWing, feather, featherWing, moonrim, tone, ink, icon, at, lerp, OX, OY, Img, INK } from './_kit.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, FOES_BEASTS_RAW as B, FOES_ELEMENTS_RAW as X, FOES_GARRISON_RAW as K } from '../palette.mjs';

const SILVER = [P.steel[2], P.steel[3]];
// eight beats of a wing: the stroke down is three of them, the way up five
const BOB = [1, 0, -1, -2, -1, 0, 1, 1];

// ---------------------------------------------------------------- Belfry Bat
const batP = pal('abcde', [B.batFur, 1], 's', P.steel[3], 'p', B.batSkin[3], 'q', B.batSkin[4], 'y', Z.eye, 'o', Z.eyeGlow, 'k', INK, 'w', Z.bone[3], 'r', E.blood[2]);
const BAT_HEAD = R(`
  .s.........d.
  .se.......sc.
  .epd.....dpb.
  .epqd...dqpb.
  .dqpcdddcqpa.
  ..dcdeedddba.
  ..cdeeeeddcb.
  ..cyydeeyycb.
  ..bykdqeykbb.
  ..bcceqqecb..
  ...bwccdwb...
  ....bbbbb....`);
const BAT_CRY = [...BAT_HEAD.slice(0, 9), ...R(`
  ..bcwqqqwcb..
  ...bkkrkkb...
  ...bwkrkwb...
  ....bbbbb....`)];
const BAT_BLINK = BAT_HEAD.map((r, i) => (i === 7 ? '..cbbdeebbcb.' : i === 8 ? '..bccdqeccbb.' : r));
// the near wing (the picture's left): elbow, wrist, the four finger ends, all from the shoulder
const BATW = [
  [[-4, -5], [-7, -10], [[-15, -9], [-14, -1], [-8, 4]]],
  [[-5, -4], [-9, -7], [[-17, -7], [-16, 1], [-9, 5]]],
  [[-6, -1], [-10, -2], [[-18, -5], [-17, 3], [-9, 6]]],
  [[-5, 1], [-9, 3], [[-17, 3], [-14, 10], [-7, 9]]],
  [[-4, 0], [-7, 4], [[-12, 9], [-9, 12], [-5, 10]], 0.12],
  [[-5, -3], [-7, 0], [[-11, 6], [-9, 10], [-5, 9]], 0.12],
  [[-5, -5], [-9, -4], [[-14, 2], [-11, 7], [-6, 7]], 0.18],
  [[-4, -6], [-8, -8], [[-15, -4], [-13, 3], [-7, 5]], 0.22],
];
const batWing = (img, k, side, y, dark) => {
  const [e, w, t, sag = 0.3] = k, f = (q) => at(side < 0 ? q[0] - 2 : 2 - q[0] * 0.88, q[1] + y - 1);
  const skin = dark ? [B.batSkin[0], B.batSkin[1], B.batSkin[2]] : [B.batSkin[1], B.batSkin[2], B.batSkin[3]];
  return lay(img, part((q) => skinWing(q, { S: f([0, 0]), E: f(e), K: f(w), tips: t.map(f), root: f([1, 6]), skin, bone: dark ? [B.batFur[1], B.batSkin[3], B.batSkin[4]] : [B.batFur[2], B.batSkin[4], B.batSkin[5]], claw: [0, -2], sag })), B.batFur[0]);
};
function bat(k, y, o = {}) {
  const img = cel(); batWing(img, k, 1, y, true); batWing(img, k, -1, y, false);
  lay(img, part((q) => { limb(q, [[OX - 1.5, OY + y + 7, 0.8], [OX - 1.5, OY + y + 10, 0.6]], [B.batFur[1], B.batFur[3]]); limb(q, [[OX + 2.5, OY + y + 7, 0.8], [OX + 2.5, OY + y + 10, 0.6]], [B.batFur[1], B.batFur[2]]); }));
  lay(img, part((q) => { limb(q, [[OX, OY + y + 2, 4.6], [OX, OY + y + 5.5, 3.2]], B.batFur.slice(1, 6)); stamp(q, `.eeed.
    eeeddd
    .e.dc.`, batP, OX - 3, OY + y + 3); }), B.batFur[0]);
  lay(img, part((q) => stamp(q, o.head || BAT_HEAD, batP, OX - 6 + (o.hx || 0), OY + y - 9 + (o.hy || 0))), B.batFur[0]);
  return ink(img);
}
const BAT = {
  dur: 4, frames: BATW.map((k, i) => bat(k, BOB[i], { hy: [0, 0, 1, 1, 0, 0, 0, 0][i], head: i === 5 ? BAT_BLINK : BAT_HEAD })),
  acts: {
    dive: { dur: 3, frames: [bat([[-3, -5], [-6, -8], [[-15, -13], [-13, -5], [-7, 2]]], 1, { head: BAT_CRY, hx: 1, hy: 2 }), bat([[-4, -5], [-7, -7], [[-16, -11], [-14, -3], [-7, 3]]], 1, { head: BAT_CRY, hx: 1, hy: 2 })] },
    bite: { dur: 3, frames: [bat(BATW[7], 0, { hy: -1 }), bat(BATW[2], 1, { head: BAT_CRY, hx: 2, hy: 3 })] },
    cry: { dur: 4, frames: [bat(BATW[5], 1, { hy: 1 }), bat(BATW[1], -1, { head: BAT_CRY, hy: -1 }), bat(BATW[2], -1, { head: BAT_CRY, hy: -1 })] },
  },
  icon: icon((q) => stamp(q, BAT_HEAD, batP, 1, 2)),
};

// ---------------------------------------------------------------- Carrion Raven
const RF = K.black, ravP = pal('abcdefg', RF, 'y', Z.eye, 'o', Z.eyeGlow, 'k', INK, 'h', E.iron[5], 'i', E.iron[4], 'j', E.iron[3], 'r', E.blood[3]);
const RAV_HEAD = R(`
  ..fgff........
  .feddde.......
  feddcccd......
  eddcyyccihh...
  eddcykcihhhhh.
  dedcccciiiiihh
  .dccccbjjjj.ih
  .cdcbbb.....j.`);
const RAV_CAW = R(`
  ..fgff...hhh..
  .feddde.ihhhhh
  feddcccdiiii.h
  eddcyyccijr...
  eddcykccrr....
  dedccccbjjii..
  .dccccbb.jjii.
  .cdcbbb.......`);
// wrist from the shoulder, then the fan: its leading and last feather's angles and lengths
const RAVW = [
  [[-1, -7], -92, -160, 12, 9], [[-3, -6], -118, -184, 13, 9], [[-5, -2], -158, -218, 13, 8], [[-4, 3], -206, -252, 12, 8],
  [[-1, 6], -256, -212, 11, 7], [[-4, 2], -226, -200, 10, 7], [[-5, -2], -186, -214, 10, 7], [[-3, -6], -132, -188, 11, 8]];
const ravenWing = (img, k, x, y, far) => { const [w, a0, a1, l0, l1] = k, S = at(x, y);
  return featherWing(img, { S, K: [S[0] + w[0] * (far ? 0.7 : 1), S[1] + w[1]], a0: far ? a0 + 24 : a0, a1: far ? a1 + 24 : a1, l0: far ? l0 - 1 : l0, l1, n: 5, m: 4, sl: [5, 6], sa: [(a1 * 2 + -184) / 3, a1], F: far ? [RF[1], RF[2], RF[3], RF[2], RF[3], RF[4]] : [RF[1], RF[3], RF[4], RF[4], RF[5], RF[6]], sep: RF[0], wide: 1.6 }); };
function raven(k, y, o = {}) {
  const img = cel(), t = o.tail || 0;
  ravenWing(img, k, 4, y - 2, true);
  lay(img, part((q) => { for (const [d, l] of [[168, 8], [186, 8], [177, 10]]) feather(q, OX - 6, OY + y + 1.5, d - t * 5, l, 1.6, RF[3], RF[1], 1, { pt: 0.7 }); }), RF[0]);
  lay(img, part((q) => limb(q, [[OX - 7, OY + y + 1.5, 1.6], [OX - 2, OY + y + 1.5, 3.7], [OX + 4, OY + y + 0.5, 3.8], [OX + 8, OY + y - 1.5, 2.8]], RF.slice(1, 6))), RF[0]);
  if (!o.claws) lay(img, part((q) => { ln(q, [at(-1, y + 5), at(-4, y + 6)], E.iron[3]); ln(q, [at(2, y + 5), at(-1, y + 6)], E.iron[4]); }));
  else lay(img, part((q) => { for (const [x, c] of [[1, 3], [4, 4]]) { ln(q, [at(x, y + 4), at(x + 2, y + 7)], E.iron[c]); ln(q, [at(x + 2, y + 7), at(x + 5, y + 7)], E.iron[c + 1 > 5 ? 5 : c + 1]); q.px(OX + x + 5, OY + y + 8, E.iron[c]); ln(q, [at(x + 2, y + 8), at(x + 3, y + 9)], E.iron[c]); } }));
  lay(img, part((q) => { stamp(q, o.head || RAV_HEAD, ravP, OX + 5 + (o.hx || 0), OY + y - 7 + (o.hy || 0)); stamp(q, `dcc
    .cb`, ravP, OX + 7 + (o.hx || 0), OY + y + 1 + (o.hy || 0)); }), RF[0]);
  ravenWing(img, k, 1, y - 2, false);
  moonrim(img, (c, up, side) => (c === RF[4] || c === RF[5] || c === RF[3]) && up ? RF[6] : 0, { min: 4 });
  return ink(img);
}
const RAVEN = {
  dur: 4, frames: RAVW.map((k, i) => raven(k, BOB[i], { tail: [1, 1, 0, -1, -1, 0, 1, 1][i], hy: [0, 0, 1, 1, 1, 0, 0, 0][i] })),
  acts: {
    dive: { dur: 3, frames: [raven([[-6, -3], -172, -190, 13, 9], 1, { head: RAV_CAW, claws: 1, tail: -2, hx: 1, hy: 2 }), raven([[-6, -4], -166, -186, 13, 9], 1, { head: RAV_CAW, claws: 1, tail: -1, hx: 1, hy: 2 })] },
    bite: { dur: 3, frames: [raven(RAVW[7], 0, { hx: -1, hy: -2 }), raven(RAVW[2], 1, { head: RAV_CAW, claws: 1, hx: 2, hy: 3 })] },
    cry: { dur: 5, frames: [raven(RAVW[1], 0, { head: RAV_CAW, hy: -1 }), raven(RAVW[2], -1, { head: RAV_CAW, hy: -2, hx: 1 })] },
  },
  icon: icon((q) => { limb(q, [[2, 15, 4], [5, 9, 4]], RF.slice(1, 6)); stamp(q, RAV_HEAD, ravP, 1, 3); }),
};

// ---------------------------------------------------------------- Chapel Owl
const OF = X.owl, OC = X.cream, owlP = pal('abcdef', OF, 'mnop', [OC, 1], 'y', E.flame[3], 'Y', E.flame[4], 'k', INK, 'h', B.beak[3], 'H', B.beak[4], 'j', B.beak[2]);
const OWL_HEAD = R(`
  .f...........d.
  .ee.........dd.
  .eeed.....dedc.
  ..feeddddddec..
  ..eoooeddnnnc..
  .eoyyyonnyyynb.
  .eoykYynnykYyb.
  .eoykkyHnykkyb.
  .doyyyohhyyynb.
  ..doopohhnonc..
  ...dnnnjnnnb...
  ....cddddcb....`);
const OWL_BLINK = OWL_HEAD.map((r, i) => (i === 5 ? '.eooooonnooonb.' : i === 6 ? '.eoddddnndddnb.' : i === 7 ? '.eokkkkHnkkknb.' : i === 8 ? '.doooohhhnonnb.' : r));
const OWL_HOOT = OWL_HEAD.map((r, i) => (i === 8 ? '.doyyyoHHyyynb.' : i === 9 ? '..doopokknonc..' : i === 10 ? '...dnnnhhnnb...' : r));
const OWLW = [
  [[-6, -7], -104, -168, 11, 8], [[-8, -4], -138, -192, 11, 8], [[-8, 0], -172, -216, 11, 8], [[-7, 4], -212, -240, 11, 8],
  [[-5, 5], -238, -248, 10, 7], [[-6, 1], -214, -232, 9, 7], [[-7, -3], -180, -216, 9, 7], [[-7, -6], -136, -190, 10, 8]];
const owlWing = (img, k, side, y) => { const [w, a0, a1, l0, l1] = [k[0].map((v) => v * 0.85), k[1], k[2], k[3] * 0.8, k[4] * 0.88], S = at(side * 3.5, y + 1), m = (a) => (side < 0 ? a : 180 - a);
  return featherWing(img, { S, K: [S[0] - side * w[0] * (side > 0 ? 0.9 : 1), S[1] + w[1]], a0: m(a0), a1: m(a1), l0, l1, n: 5, m: 4, sl: [5, 6], sa: [m(-236), m(a1)], F: side < 0 ? [OF[1], OF[3], OF[4], OF[3], OF[4], OF[5]] : [OF[1], OF[2], OF[3], OF[3], OF[3], OF[4]], sep: OF[0], wide: 1.6, bars: side < 0 ? OF[2] : OF[1] }); };
function owl(k, y, o = {}) {
  const img = cel(); owlWing(img, k, 1, y); owlWing(img, k, -1, y);
  lay(img, part((q) => { for (const [x, l] of [[-2.5, 12], [2.5, 12], [0, 13]]) lay(q, part((z) => limb(z, [[OX + x * 0.6, OY + y + 7, 1.6], [OX + x + (o.tail || 0), OY + y + l, 1.3]], OF.slice(1, 5), { fn: (X0, Y0, v) => tone(OF.slice(1, 5), v, (Y0 - y) % 4 < 2 ? 0 : -0.5) })), OF[0], true); }), OF[0]);
  if (o.talons) lay(img, part((q) => { for (const x of [-4, 2]) { limb(q, [[OX + x + 1.5, OY + y + 8, 1.6], [OX + x + 2.5, OY + y + 11, 1.2]], OC.slice(1)); for (const d of [0, 2, 4]) ln(q, [at(x + d, y + 12), at(x + d + 1, y + 14)], B.beak[4]); ln(q, [at(x, y + 12), at(x + 4, y + 12)], B.beak[3]); } }), OF[0], true);
  lay(img, part((q) => { limb(q, [[OX, OY + y + 1, 5], [OX + 0.3, OY + y + 6.5, 4.2]], [OF[2], OC[1], OC[2], OC[3]], { fn: (X0, Y0, v) => { const c = tone([OF[2], OC[1], OC[2], OC[3]], v, 0.12), r = Y0 - OY - y; return r > 2 && r % 3 === 0 && (X0 + (r % 2)) % 3 !== 0 ? OF[3] : c; } }); }), OF[0]);
  if (!o.talons) lay(img, part((q) => { for (const x of [-3, 1]) { ln(q, [at(x, y + 10), at(x + 2, y + 10)], B.beak[3]); q.px(OX + x, OY + y + 11, B.beak[4]); q.px(OX + x + 2, OY + y + 11, B.beak[4]); } }), OF[0]);
  lay(img, part((q) => stamp(q, o.head || OWL_HEAD, owlP, OX - 7 + (o.hx || 0), OY + y - 10 + (o.hy || 0))), OF[0]);
  return ink(img);
}
const OWL = {
  dur: 5, frames: OWLW.map((k, i) => owl(k, BOB[i], { hy: [0, 0, 1, 1, 1, 0, 0, 0][i], head: i === 5 ? OWL_BLINK : OWL_HEAD })),
  acts: {
    dive: { dur: 4, frames: [owl([[-6, -8], -98, -150, 11, 8], 0, { talons: 1, hx: 1, hy: 1 }), owl([[-7, -7], -106, -160, 11, 8], 1, { talons: 1, hx: 1, hy: 1 })] },
    cry: { dur: 5, frames: [owl(OWLW[4], 1, { head: OWL_BLINK, hy: 1 }), owl(OWLW[2], -1, { head: OWL_HOOT, hy: -1 }), owl(OWLW[1], -1, { head: OWL_HOOT, hy: -1 })] },
  },
  icon: icon((q) => stamp(q, OWL_HEAD, owlP, 0, 2)),
};

export const BIRDS = { bat: BAT, raven: RAVEN, owl: OWL };

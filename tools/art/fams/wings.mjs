// The other winged ones: the ink imp, the gutter gargoyle, the vesper moth, the vial sprite.
import { cel, part, lay, blob, limb, ln, pal, R, stamp, skinWing, moonrim, tone, ink, icon, at, lerp, rad, OX, OY, Img, INK } from './_kit.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, FOES_BEASTS_RAW as B, FOES_ELEMENTS_RAW as X } from '../palette.mjs';

const BOB = [1, 0, -1, -2, -1, 0, 1, 1];

// ---------------------------------------------------------------- Ink Imp: escaped from a margin, with the quill that drew him
const G = E.glass, impP = pal('abcdef', G, 'mn', [Z.bone, 1], 'N', Z.bone[3], 'y', E.flame[3], 'Y', E.flame[4], 'o', E.flame[1], 'w', Z.bone[3], 'v', Z.bone[2], 'k', INK, 't', E.carpet[4]);
const IMP_HEAD = R(`
  N...........N..
  nm.........mn..
  nnm..ccdd..mnm.
  .nnmdeefedcnnm.
  ..nmeeffeddnmc.
  c..eeeeeeeddcc.
  ed.dYyyedYyyyb.
  eedeoykedoyykb.
  .ccdeeedddddcb.
  ..dwweeedddwwb.
  ..ckwwwwwwwvkb.
  ...ckwkwkwkbb..
  ....bbcccbb....`);
const IMP_YELL = [...IMP_HEAD.slice(0, 9), ...R(`
  ..dwweeedddwwb.
  ..ckwwkwkwvkkb.
  ..ckktttttkkb..
  ...bwktttkwb...
  ....bbbbbbb....`)];
const IMP_BLINK = IMP_HEAD.map((r, i) => (i === 6 ? 'ed.deeeeedddcb.' : i === 7 ? 'eedekkkedkkkkb.' : r));
const IMPW = [
  [[-3, -5], [-5, -9], [[-13, -9], [-12, -3], [-7, 1]]], [[-4, -4], [-7, -7], [[-15, -6], [-13, 0], [-7, 2]]], [[-5, -1], [-8, -2], [[-15, -3], [-13, 3], [-7, 4]]], [[-4, 1], [-7, 2], [[-13, 4], [-10, 8], [-5, 6]]],
  [[-4, 1], [-6, 3], [[-10, 8], [-7, 9], [-4, 7]], 0.12], [[-4, -2], [-6, -1], [[-10, 4], [-8, 7], [-4, 6]], 0.12], [[-4, -4], [-7, -4], [[-12, 1], [-10, 5], [-5, 5]], 0.18], [[-3, -5], [-6, -7], [[-13, -4], [-11, 2], [-6, 3]], 0.24]];
const impWing = (img, k, y, far) => { const [e, w, t, sag = 0.3] = k, f = (q) => (far ? at(4 - q[0] * 0.75, q[1] + y - 1) : at(q[0] - 3, q[1] + y));
  return lay(img, part((q) => skinWing(q, { S: f([0, 0]), E: f(e), K: f(w), tips: t.map(f), root: f([0, 4]), skin: far ? [G[0], G[1], G[1]] : [G[1], G[1], G[2]], bone: far ? [G[1], G[2], G[3]] : [G[2], G[3], G[4]], sag })), G[0]); };
// his quill: the nib's foot at (x, y), the shaft bowed as it goes up `n` rows leaning `dx` a row, the vane widest at its middle
const quill = (img, x, y, dx, n = 17, up = 1) => { for (let i = 0; i <= n; i++) { const t = i / n, bow = Math.sin(t * Math.PI) * 1.6, X0 = Math.round(x + dx * i - bow), Y0 = Math.round(y - i * up), v = t < 0.28 ? 0 : t < 0.42 ? 1 : t < 0.88 ? 2 : t < 0.98 ? 1 : 0;
  for (let j = 1; j <= v; j++) { img.px(X0 - j, Y0 + (up > 0 ? j - 1 : 0), X.cream[4]); if (!(j === v && (i === 9 || i === 13))) img.px(X0 + j, Y0 + (up > 0 ? j - 1 : 0), X.cream[2]); } img.px(X0, Y0, i < 2 ? G[2] : i < 5 ? X.cream[1] : X.cream[3]); } return img; };
function imp(i, k, y, o = {}) {
  const img = cel(), s = Math.sin((i / 8) * Math.PI * 2), c = Math.cos((i / 8) * Math.PI * 2);
  impWing(img, k, y, true);
  lay(img, part((q) => { const tx = OX - 11 + s * 1.5, ty = OY + y + 7 - c; limb(q, [[OX - 3, OY + y + 9, 1.1], [OX - 7, OY + y + 12, 0.9], [OX - 11, OY + y + 11, 0.8], [tx, ty, 0.7]], [G[2], G[3]]); stamp(q, `..d..
    .ded.
    dedcb
    .c.b.`, impP, Math.round(tx) - 2, Math.round(ty) - 4); }), G[0]);
  impWing(img, k, y, false);
  const kick = o.kick || 0;
  lay(img, part((q) => { limb(q, [[OX + 1, OY + y + 9, 1.7], [OX + 4 + kick, OY + y + 11, 1.3], [OX + 2 + kick, OY + y + 14, 0.9], [OX + 4 + kick, OY + y + 14.5, 0.8]], G.slice(1, 4)); }), G[0]);
  lay(img, part((q) => { limb(q, [[OX - 1, OY + y + 4, 2.8], [OX - 2, OY + y + 8, 3.3]], G.slice(1, 5)); stamp(q, `.e.
    eee
    .ed`, impP, OX - 1, OY + y + 6); }), G[0]);
  lay(img, part((q) => { limb(q, [[OX - 3, OY + y + 9, 1.8], [OX - 1 - kick, OY + y + 12, 1.4], [OX - 3 - kick, OY + y + 15 + (s > 0 ? 1 : 0), 0.9], [OX - 1 - kick, OY + y + 15.5 + (s > 0 ? 1 : 0), 0.8]], G.slice(1, 5)); }), G[0]);
  const [hx, hy] = o.hand || [9, 7 + (s > 0.3 ? 1 : 0)], q0 = o.quill === undefined ? [hx - 1, hy + 5, 0.34, 17] : o.quill;
  if (q0) lay(img, part((q) => quill(q, OX + q0[0], OY + y + q0[1], q0[2], q0[3])));
  lay(img, part((q) => limb(q, [[OX + 1, OY + y + 4, 1.3], [OX + (1 + hx) / 2 + (o.hand ? 0 : 0.5), OY + y + (4 + hy) / 2 + (o.hand ? 0 : 1.5), 1.1], [OX + hx, OY + y + hy, 1.3]], G.slice(1, 5))), G[0]);
  lay(img, part((q) => stamp(q, o.head || IMP_HEAD, impP, OX - 7 + (o.hx || 0), OY + y - 10 + (o.hy || 0))), G[0]);
  if (o.ink) lay(img, part((q) => stamp(q, o.ink > 1 ? `..cc.
    .cddc
    cdedb
    .cbb.` : `.cc.
    cdeb
    .bb.`, impP, OX + hx + 1, OY + y + hy - 3)));
  if (!o.hand && (i === 1 || i === 2)) { img.px(OX + 8, OY + y + 12 + i * 2, G[4]); img.px(OX + 8, OY + y + 13 + i * 2, G[3]); }
  return ink(img);
}
const IMP = {
  dur: 4, frames: IMPW.map((k, i) => imp(i, k, BOB[i], { hy: [0, 0, 1, 1, 0, 0, 0, 0][i], head: i === 6 ? IMP_BLINK : IMP_HEAD })),
  acts: { cast: { dur: 4, once: 1, frames: [
    imp(1, IMPW[0], 0, { hand: [-6, -2], quill: [-1, -1, -0.62, 14], hx: -1, hy: -1, ink: 0, kick: -1 }),
    imp(3, IMPW[2], 0, { hand: [10, 1], quill: null, head: IMP_YELL, hx: 1, hy: 1, ink: 2, kick: 1 }),
    imp(4, IMPW[3], -1, { hand: [9, 4], quill: null, head: IMP_YELL, hx: 1, ink: 0, kick: 1 })] } },
  icon: icon((q) => stamp(q, IMP_HEAD, impP, 0, 2)),
};

// ---------------------------------------------------------------- Gutter Gargoyle: the chapel's rainwater went out of its mouth for two hundred years
const S = X.gargo, garP = pal('abcdef', S, 'n', E.limeH[2], 'm', E.limeH[1], 'y', E.flame[3], 'Y', E.flame[4], 'w', Z.bone[3], 'k', INK, 'g', B.lichen[2], 'G', B.lichen[3], 'r', E.carpet[3]);
const GAR_HEAD = R(`
  ..nn...........
  .nmm..nn.......
  nmm..nmm.......
  nm..edcc.dd....
  .meeeeedde.....
  .deeedddddee...
  ddeedkkdkkdeff.
  cceedyYkyYdeeef
  .ccdddddddddkke
  ..ccdddcwcwcwc.
  ..bcccdkkkkkkb.
  ...bccwdddcwb..
  ....bbccccb....`);
// the head he carries, small enough for him (the icon keeps the big one)
const GAR_H = R(`
  .nn..n......
  nmm.nm......
  nm.edcdd....
  .meeeeed....
  .deeedddde..
  ddedkkkkdef.
  ccedYykYydef
  .cddddddddke
  ..cddcwcwcw.
  ...ccckkkkb.
  ....bbcccb..`);
const GAR_R = [...GAR_H.slice(0, 8), ...R(`
  ..cddcwkwkw.
  ..bcckkkkkk.
  ...bcrrrkk..
  ...bccwkkw..
  ....bcdddd..
  .....bbcc...`)];
const GS = 0.73;   // every joint of him is laid out at his old size and drawn in to this
const GARW = [
  [[-3, -7], [-6, -13], [[-17, -13], [-17, -4], [-10, 2]]], [[-5, -6], [-9, -10], [[-19, -8], [-18, 0], [-10, 4]]], [[-6, -2], [-11, -4], [[-20, -5], [-18, 4], [-10, 6]]], [[-5, 1], [-10, 2], [[-18, 3], [-15, 10], [-8, 8]]],
  [[-5, 1], [-8, 4], [[-13, 10], [-10, 12], [-5, 9]], 0.12], [[-5, -3], [-8, -1], [[-13, 6], [-10, 10], [-5, 8]], 0.12], [[-5, -6], [-9, -6], [[-15, 1], [-12, 7], [-6, 7]], 0.18], [[-4, -7], [-8, -10], [[-17, -6], [-14, 3], [-8, 5]], 0.22]];
const garWing = (img, k, y, far) => { const [e, w, t, sag = 0.28] = k, f = (q) => (far ? at(2 - q[0] * 0.62 * GS, q[1] * GS + y - 2.5) : at(q[0] * GS - 1.5, q[1] * GS + y - 1.5));
  return lay(img, part((q) => { skinWing(q, { S: f([0, 0]), E: f(e), K: f(w), tips: t.map(f), root: f([0, 6]), skin: far ? [S[0], S[1], S[1]] : [S[1], S[2], S[3]], bone: far ? [S[1], S[2], S[3]] : [S[2], S[4], S[5]], sag, claw: [0, -2] }); }), S[0]); };
function gargoyle(i, k, y, o = {}) {
  const img = cel(), s = Math.sin((i / 8) * Math.PI * 2);
  garWing(img, k, y, true);
  lay(img, part((q) => { const t = o.tail || [[-7, 4], [-11, 6], [-14, 3 + s], [-13 - s, -1 + s]]; limb(q, t.map(([a, b], j) => [OX + a * GS, OY + y + b * GS, [1.3, 1.1, 0.9, 0.7][j]]), S.slice(1, 5)); const e = t[3].map((v) => v * GS); stamp(q, `.e.
    eed
    .dc`, garP, Math.round(OX + e[0]) - 1, Math.round(OY + y + e[1]) - 3); }), S[0]);
  const Q = ([a, b]) => [a * GS, b * GS], f = (o.flat ? [[6, 5], [10, 6], [9, 9.6]] : o.curl ? [[5, 5], [8, 7], [5, 9]] : [[5, 5], [8, 8], [7, 12]]).map(Q), h = (o.flat ? [[-5, 5], [-1, 8], [-6, 9.6]] : o.curl ? [[-4, 6], [0, 10], [-3, 11]] : [[-4, 6], [0, 10 + (s > 0 ? 1.2 : 0)], [-4, 13 + (s > 0 ? 1.2 : 0)]]).map(Q);
  const claw = (q, x, yy, c) => { ln(q, [at(x - 1, y + yy), at(x + 1, y + yy)], S[c > 5 ? 4 : 3]); for (const d of [-1, 1]) q.px(OX + x + d, OY + y + yy + 1, B.grot[c]); q.px(OX + x + 2, OY + y + yy + 1, B.grot[c]); };
  lay(img, part((q) => { limb(q, [[OX + f[0][0] + 1, OY + y + f[0][1] - 1, 1.5], [OX + f[1][0] + 1, OY + y + f[1][1] - 1, 1.2], [OX + f[2][0] + 1, OY + y + f[2][1] - 1, 1]], S.slice(1, 4)); claw(q, f[2][0] + 1, f[2][1] - 1, 4); }), S[0]);
  lay(img, part((q) => { limb(q, [[OX - 4, OY + y + 4, 2.7], [OX, OY + y + 1.6, 3.5], [OX + 2.4, OY + y + 0.8, 3.7]], S.slice(1), { b: 0.12 }); stamp(q, `.GG.
    gGg.
    .g..`, garP, OX - 4, OY + y + 1); ln(q, [at(1, y + 4), at(2, y + 2), at(3, y + 2)], S[1]); }), S[0]);
  lay(img, part((q) => { limb(q, h.map(([a, b], j) => [OX + a, OY + y + b, [2.3, 1.4, 1.1][j]]), S.slice(1, 6)); claw(q, h[2][0], h[2][1] + 1, 6); }), S[0]);
  lay(img, part((q) => { limb(q, f.map(([a, b], j) => [OX + a - 1.6, OY + y + b, [1.9, 1.4, 1.1][j]]), S.slice(1, 6)); claw(q, f[2][0] - 1.6, f[2][1] + 1, 6); }), S[0]);
  garWing(img, k, y, false);
  lay(img, part((q) => stamp(q, o.head || GAR_H, garP, OX + (o.hx || 0), OY + y - 9 + (o.hy || 0))), S[0]);
  return ink(img);
}
const GARGOYLE = {
  dur: 6, frames: GARW.map((k, i) => gargoyle(i, k, BOB[i], { hy: [0, 0, 1, 1, 0, 0, 0, 0][i] })),
  acts: {
    dive: { dur: 4, frames: [gargoyle(1, [[-6, -4], [-10, -8], [[-19, -12], [-18, -4], [-9, 3]]], 1, { head: GAR_R, hx: 1, hy: 1 }), gargoyle(2, [[-6, -3], [-10, -7], [[-20, -10], [-18, -2], [-9, 4]]], 1, { head: GAR_R, hx: 1, hy: 2 })] },
    hammerfall: { dur: 4, frames: [gargoyle(1, [[-2, -7], [-3, -13], [[-8, -21], [-11, -13], [-7, -3]], 0.2], 1, { head: GAR_H, curl: 1, hy: 2, tail: [[-6, 3], [-9, 0], [-10, -5], [-8, -9]] }), gargoyle(2, [[-3, -7], [-4, -12], [[-10, -20], [-12, -12], [-7, -2]], 0.2], 1, { head: GAR_H, curl: 1, hy: 2, tail: [[-6, 3], [-9, -1], [-9, -6], [-10, -10]] }),
      // down: squashed on its haunches where it struck, its wings slammed flat either side; its claws stand on the floor (eight under it)
      gargoyle(2, [[-7, 1], [-11, 3], [[-20, 11], [-15, 12.4], [-8, 10]], 0.12], -2, { head: GAR_R, flat: 1, hx: 1, hy: 3, tail: [[-6, 4], [-10, 4], [-13, 1], [-12, -3]] })] },
  },
  icon: icon((q) => stamp(q, GAR_HEAD, garP, 0, 2)),
};

// ---------------------------------------------------------------- Vesper Moth: an evening moth, a moon on each wing
const M = X.moth, V = B.violet;
const inside = (P0, x, y) => { let c = false; for (let i = 0, j = P0.length - 1; i < P0.length; j = i++) { const [xi, yi] = P0[i], [xj, yj] = P0[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const FORE = [[0, -3], [5, -8], [11, -12], [15, -12], [16, -9], [14, -4], [12, 0], [7, 2], [0, 1]], HIND = [[0, 0], [6, 1], [11, 1], [12, 5], [10, 9], [9, 14], [7, 13], [6, 9], [3, 7], [0, 5]];
// the wing is painted in its own plane (x out from the body, y down it) and seen at the angle it stands at
const mothFore = (x, y) => { const lead = y + 3 + x * 0.68; if (lead < 1.4) return V[6]; const d = Math.hypot(x - 10, y + 6); if (d < 1.2) return INK; if (d < 2.4) return E.gold[4]; if (d < 3.4) return V[2]; if (x > 13.4 || y - 2 > -x * 0.2 + 0.1) return M[4]; if (x > 11.6) return V[3]; if (x > 4.6 && x < 6.2) return V[4]; return x < 4.6 ? M[4] : V[5]; };
const mothHind = (x, y) => { const d = Math.hypot(x - 7.6, y - 4.6); if (d < 0.9) return INK; if (d < 2) return E.gold[3]; if (d < 2.9) return V[2]; if (y > 10.5) return V[5]; if (x > 10 || y > 7.5) return M[3]; if (x < 3) return M[3]; return V[4]; };
function mothSide(img, side, th, y, dim) {
  const c = Math.cos(rad(th)), s = Math.sin(rad(th)), k = side < 0 ? 1 : 0.86, S0 = side < 0 ? -1 : 1;
  const plot = (poly, fn, oy) => part((q) => { for (let Y = 0; Y < q.h; Y++) for (let XX = 0; XX < q.w; XX++) { const u = ((XX + 0.5 - OX - S0) * side) / Math.max(0.16, c) / k * 1.18; if (u < 0) continue; const v = (Y + 0.5 - OY - y) * 1.14 + u * s * 0.62 - oy; if (inside(poly, u, v)) { let t = fn(u, v); if (dim) t = t === M[4] ? M[3] : t === M[3] ? M[2] : t === V[6] ? V[5] : t === V[5] ? V[4] : t === V[4] ? V[3] : t; q.px(XX, Y, t); } } });
  lay(img, plot(HIND, mothHind, 0), V[1]); return lay(img, plot(FORE, mothFore, 0), V[1]);
}
const MTH = [52, 24, -8, -34, -28, 0, 34, 54];
function moth(i, th, y, o = {}) {
  const img = cel(), s = Math.sin((i / 8) * Math.PI * 2); mothSide(img, 1, th, y, th < 0); mothSide(img, -1, th, y, false);
  lay(img, part((q) => { limb(q, [[OX, OY + y + 2, 2], [OX - 0.4 * s, OY + y + 6, 1.8], [OX - s, OY + y + 10, 1]], B.moth.slice(2), { fn: (x, yy, v) => tone(B.moth.slice(2), v, (yy - y) % 3 === 0 ? -0.6 : 0.1) }); }), V[1]);
  lay(img, part((q) => { blob(q, OX, OY + y - 1.5, 2.9, 2.6, B.moth.slice(2)); }), V[1]);
  lay(img, part((q) => { stamp(q, `.ccc.
    kcdck
    .ccc.`, { c: B.moth[5], d: B.moth[6], k: INK }, OX - 3, OY + y - 6); const a = s > 0 ? 1 : 0; stamp(q, a ? `
    gh......hg
    .gh....hg.
    ..ghgghg..
    ...g..g...` : `
    .g......g.
    hgh....hgh
    ..gh..hg..
    ...g..g...`, { g: E.gold[4], h: E.gold[2] }, OX - 5, OY + y - 9); }), V[1]);
  if (o.dust) for (const [x, yy, c] of o.dust) { img.px(OX + x, OY + yy, c); img.px(OX + x + 1, OY + yy, c); img.px(OX + x, OY + yy + 1, c); }
  return ink(img);
}
const DUST = [[-14, 12, M[4]], [-6, 15, E.gold[4]], [5, 15, M[4]], [12, 11, E.gold[4]]];
const MOTH = {
  dur: 4, frames: MTH.map((t, i) => moth(i, t, BOB[i])),
  acts: { cast: { dur: 4, frames: [moth(0, 14, -1, { dust: DUST }), moth(2, -14, 0, { dust: DUST.map(([x, y, c]) => [x + 1, y + 2, c]) }), moth(3, 6, -1, { dust: DUST.map(([x, y, c], j) => [x + (j & 1 ? 2 : -1), y + 1, c]) })] } },
  icon: icon((q) => stamp(q, `
    vv..........vv
    wVv..g..g..vVw
    wVyV..gg..VyVw
    .VykV.mm.VkyV.
    .vVyVmnnmVyVv.
    ..vVVmnmmVVv..
    ...ddcmmcdd...
    ..dVyVccVyVd..
    ..dVkV.cVkVd..
    ..ddVV.cVVdd..
    ...dV....Vd...
    ...v......v...`, { v: V[5], V: V[4], w: M[4], y: E.gold[4], k: INK, g: E.gold[3], m: B.moth[5], n: B.moth[6], c: B.moth[3], d: M[3] }, 1, 2)),
};

// ---------------------------------------------------------------- Vial Sprite
const GW = B.wingGlass, faiP = pal('hHIJ', [E.gold, 1], 'sST', [P.skin, 1], 'U', P.skin[4], 'aglL', [B.leaf, 2], 'M', B.leaf[7], 'k', INK, 'c', P.leather[4], 'vwW', [GW, 2], 'rRQ', [E.blood, 1], 'q', E.carpet[4], 'x', E.wax[2], 'e', P.verdigris[1]);
const FAI = R(`
  ....hIIh......
  ...hIJJIIh....
  ..hIJJIITTh...
  ..hIIIITUUT...
  .hIIhIITUkUk..
  .hIhhIsTUeTe..
  hII.hhsTTTTS..
  hIh...sSTSS...
  hI....gsSS....
  .h...glLLLl...
  .....glLMLg...
  .....aglLLg...
  ......glLg....
  .....aglLLg...
  ....aglLMLLg..
  ...aglLLgLLlg.
  ...alLg.glLLg.
  ..alL..a.glLg.
  ..g.sS..sSgl..
  ....sT..sT....
  ....sS...sT...
  .....sT...sS..
  .....s.....s..`);
const FAI_BLINK = FAI.map((r, i) => (i === 4 ? '.hIIhIITUUUU..' : i === 5 ? '.hIhhIsTkkTk..' : r));
const VIAL = R(`
  ..cc..
  .xWWx.
  ..vW..
  .vRRw.
  vRqRRw
  vRRRQv
  vrRRRv
  .vvvv.`), VIAL_HOT = VIAL.map((r) => r.replace(/q/g, 'x').replace(/RR/g, 'Rq'));
const wingF = (img, a, l, wd, x, y, far) => { const u = [Math.cos(rad(a)), Math.sin(rad(a))]; return lay(img, part((q) => limb(q, [[OX + x, OY + y, 0.8], [OX + x + u[0] * l * 0.62, OY + y + u[1] * l * 0.62, wd], [OX + x + u[0] * l, OY + y + u[1] * l, wd * 0.6]], GW, { fn: (X0, Y0, v, t) => { const dx = X0 + 0.5 - OX - x, dy = Y0 + 0.5 - OY - y, c = dx * -u[1] + dy * u[0], d = dx * u[0] + dy * u[1]; if (Math.abs(c) < 0.55 && d < l * 0.8) return GW[far ? 2 : 3]; if (d > l * 0.86) return GW[far ? 3 : 4]; return tone(far ? [GW[1], GW[2], GW[2]] : [GW[2], GW[3], GW[4]], v); } })), GW[0], true); };
const FW = [[-148, -188], [-166, -200], [-190, -216], [-208, -228], [-178, -206], [-150, -190], [-170, -204], [-200, -222]];
function fairy(i, y, o = {}) {
  const img = cel(), s = Math.sin((i / 8) * Math.PI * 2), [a, b] = o.w || FW[i];
  wingF(img, a + 26, 11, 2, -1, y - 3, true); wingF(img, b + 18, 8, 1.6, -1, y - 1, true);
  lay(img, part((q) => { const rows = (o.fig || FAI).map((r, j) => { let d = 0; if (j >= 18) d = s > 0.4 ? 1 : 0; if (j >= 14 && j < 18) d = 0; return d ? ('.' + r).slice(0, 14) : r; }); stamp(q, rows, faiP, OX - 5, OY + y - 11); }));
  wingF(img, b, 9, 1.8, -2, y - 1, false); wingF(img, a, 13, 2.4, -2, y - 3, false);
  const [vx, vy] = o.vial || [7, -1 + (s > 0 ? 1 : 0)];
  lay(img, part((q) => { stamp(q, o.hot ? VIAL_HOT : VIAL, faiP, OX + vx - 1, OY + y + vy - 2); }));
  lay(img, part((q) => { limb(q, [[OX + 1.5, OY + y - 0.5, 0.9], [OX + (1.5 + vx) / 2 + 0.5, OY + y + (vy + 1) / 2 + (o.vial ? 0 : 1), 0.8], [OX + vx, OY + y + vy + 2.5, 0.95]], P.skin.slice(2)); }), P.skin[1]);
  if (o.spark) for (const [x, yy, r] of o.spark) { const c = E.flame[4]; ln(img, [at(x - r, yy), at(x + r, yy)], E.carpet[4]); ln(img, [at(x, yy - r), at(x, yy + r)], E.carpet[4]); img.px(OX + x, OY + yy, c); }
  return ink(img);
}
const FAIRY = {
  dur: 3, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => fairy(i, [0, 0, -1, -1, 0, 0, 1, 1][i], { fig: i === 6 ? FAI_BLINK : FAI })),
  acts: { cast: { dur: 4, frames: [fairy(0, -1, { vial: [11, -9], hot: 1, spark: [[17, -13, 2]] }), fairy(2, -1, { vial: [11, -10], hot: 1, spark: [[8, -14, 1], [19, -6, 2]] }), fairy(5, -1, { vial: [11, -9], hot: 1, spark: [[17, -15, 1], [7, -12, 1]] })] } },
  icon: icon((q) => { for (let y = 0; y < 11; y++) for (let x = 0; x < 14; x++) if (FAI[y][x] !== '.') q.px(x - 1 + 1, y + 1, faiP[FAI[y][x]]); stamp(q, VIAL, faiP, 9, 7); }),
};

export const WINGS = { imp: IMP, gargoyle: GARGOYLE, moth: MOTH, fairy: FAIRY };

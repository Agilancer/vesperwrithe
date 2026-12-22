// The spirits and the haunted: the pale chorister, the corpse candle, the chattering skull, the warden eye, the porcelain ward.
import { cel, part, lay, blob, limb, ln, pal, R, stamp, tone, ink, icon, at, lerp, rad, lit, fadeDown, OX, OY, W, H, Img, INK } from './_kit.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, GORE, FOES_BEASTS_RAW as B, FOES_ELEMENTS_RAW as X, FOES_DEAD_RAW as D, FOES_GARRISON_RAW as K, BOSSES_2 as B2 } from '../palette.mjs';

const TAU = Math.PI * 2, wave = (i, n = 8, ph = 0) => Math.sin((i / n + ph) * TAU);

// ---------------------------------------------------------------- Pale Chorister: a choirboy's shade, still on the evening office
const Gh = D.ghost, ghP = pal('abcdef', Gh, 'k', Gh[0], 'h', Gh[2], 'H', Gh[3], 'J', Gh[4], 'g', E.gold[4], 'r', E.carpet[3]);
const GH_TOP = R(`
  ....HHhHH....
  ..hHJJHhHHH..
  .hHJJHHHhHHh.
  .HJJHHHHHhHhh
  hHJHHHJHHHhHh
  hHHJHfHHffHHh
  hhHHffHfffHhh
  hHhHfffffffHh`);
const GH_EYES = R(`
  .HHfkkfffkkfh
  .hHfkkfffkkfe
  .hhfdffffffde`), GH_SHUT = R(`
  .HHffffffffeh
  .hHfkkfffkkfe
  .hhfdffffffde`);
const GH_MOUTH = [R(`
  .hhffffkfffe.
  ..heffffffd..
  ...eeffeed...`), R(`
  .hhfffkkfffe.
  ..heffkkffd..
  ...eeffeed...`), R(`
  .hhfffkkfffe.
  ..hefkkkkfd..
  ...eefkkfd...
  ....eeeed....`)];
const SING = [0, 1, 2, 2, 1, 1, 2, 1];
function ghost(i, o = {}) {
  const img = cel(), y0 = OY + 1 + [0, 0, 0, 0, 1, 1, 1, 0][i], m = o.m ?? SING[i], sh = o.shut ?? (i === 3 || i === 4);
  // his surplice, its folds running down into nothing
  const hem = (y) => { const t = (y - y0) / 19; return { c: OX - 0.5 - t * t * 5 + Math.sin(i / 8 * TAU - t * 5) * t * 2.4, w: lerp(4, 7.4, Math.min(1, t * 2.2)) * (t > 0.6 ? 1 - (t - 0.6) * 1.5 : 1) }; };
  lay(img, part((q) => { for (let y = y0; y < y0 + 19; y++) { const { c, w } = hem(y); for (let x = Math.floor(c - w); x <= c + w; x++) { const n = (x + 0.5 - c) / w; if (Math.abs(n) > 1) continue; const f = Math.sin(n * 7.5 + 0.6 + (y - y0) * 0.1), l = lit(n * 0.9, -0.1); let v = tone(Gh.slice(1), l, 0.42 - (y - y0) * 0.028); if (f > 0.72 && y > y0 + 4) v = Gh[Math.max(1, Gh.indexOf(v) - 1)]; q.px(x, y, v); } } fadeDown(q, y0 + 11, y0 + 20); }));
  // arms in wide sleeves, the hymnal open between his hands (thrown wide when he lets it out)
  if (o.wide) for (const s of [1, -1]) lay(img, part((q) => { limb(q, [[OX + s * 3, y0 + 2, 1.8], [OX + s * 8, y0 + 1 - o.wide, 2], [OX + s * 11, y0 - 1 - o.wide, 2.4]], Gh.slice(2)); blob(q, OX + s * 13, y0 - 2.5 - o.wide, 1.3, 1.3, [Gh[4], Gh[5]]); }), Gh[1]);
  else { lay(img, part((q) => { limb(q, [[OX - 4, y0 + 2, 1.7], [OX - 4, y0 + 6, 2.2], [OX + 1, y0 + 8, 2.3]], Gh.slice(2)); }), Gh[1]);
    lay(img, part((q) => stamp(q, `
      pp.....PP.
      ppPq.PPPPPq
      phhPqPhhhPq
      ppPPqPPPPqq
      rphPqqPhhqr
      .rrpqqPrrr.
      ...rrrr....`, { p: X.cream[4], P: X.cream[3], q: X.cream[2], h: Gh[2], r: E.carpet[3] }, OX - 1, y0 + 3)), Gh[1]);
    lay(img, part((q) => { blob(q, OX + 2, y0 + 9.4, 1.5, 1.2, [Gh[4], Gh[5]]); }), Gh[1]); }
  // the ruff
  lay(img, part((q) => stamp(q, `
    .ffeffeffe.
    ffeffeffeed
    .dedeededd.`, ghP, OX - 5, y0 - 1)), Gh[2]);
  const hd = [...GH_TOP, ...(sh ? GH_SHUT : GH_EYES), ...GH_MOUTH[m]];
  lay(img, part((q) => stamp(q, hd, ghP, OX - 6 + (o.hx || 0), y0 - 14 + (m === 2 ? -1 : 0))), Gh[2]);
  return ink(img);
}
const GHOST = { dur: 8, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ghost(i)),
  acts: { cast: { dur: 4, frames: [ghost(1, { m: 2, wide: 0, shut: true }), ghost(2, { m: 2, wide: 2, shut: false }), ghost(5, { m: 2, wide: 3, shut: false })] } },
  icon: icon((q) => stamp(q, [...GH_TOP, ...GH_EYES, ...GH_MOUTH[1]], ghP, 1, 1)) };

// ---------------------------------------------------------------- Corpse Candle
const Fl = E.flame, Wx = X.cream;
function wisp(i, o = {}) {
  const img = cel(), by = OY + 5, h = (o.h || 17) + [0, 1, 0, -1, 0, 1, 1, 0][i], ph = (i / 8) * TAU;
  // the flame: a teardrop whose tip runs away in the draught, three skins of fire over a white heart
  const prof = (t) => (t < 0.32 ? 5.6 * Math.sqrt(Math.max(0, 1 - ((0.32 - t) / 0.42) ** 2)) : 5.6 * Math.pow(1 - (t - 0.32) / 0.68, 1.15) + 0.25) * (o.w || 1), cxAt = (t) => OX - t * t * 2.4 + Math.sin(ph - t * 4.4) * t * t * 2.6;
  lay(img, part((q) => {
    for (const [k, c, sh] of [[1, 1, 0], [0.8, 2, 0.6], [0.6, 3, 1.2], [0.42, 4, 1.8]]) for (let y = 0; y < h * (k * 0.55 + 0.45); y++) { const t = y / (h * (k * 0.55 + 0.45)), w = prof(t) * k + 0.1, c0 = cxAt(t * (k * 0.55 + 0.45)) + (k < 1 ? 0.3 : 0); for (let x = Math.floor(c0 - w); x <= c0 + w; x++) if (Math.abs(x + 0.5 - c0) <= w) q.px(x, by - Math.round(sh) - y, Fl[c]); }
    // a tongue torn off the tip, climbing and going out
    const j = i % 4, ty = by - h - 1 - j * 1.5, tx = cxAt(1) - 1 + (j & 1); if (j < 3) { q.px(tx, ty, Fl[3 - (j > 1)]); q.px(tx, ty - 1, Fl[2 - (j > 1)]); if (j < 2) q.px(tx - 1, ty, Fl[2]); }
    // licks at its sides
    const s1 = (i % 4) < 2 ? 1 : 0; ln(q, [[OX - 6, by - 6 - s1 * 2], [OX - 7, by - 8 - s1 * 3]], Fl[2]); ln(q, [[OX + 5, by - 5 - (1 - s1) * 2], [OX + 6, by - 7 - (1 - s1) * 3]], Fl[1]);
  }));
  // the face of it: two burnt eyes and a mouth
  const fy = by - 7 + (o.fy || 0), e = o.blink ? 1 : 3; for (const x of [-3, 2]) { img.rect(OX + x, fy + (3 - e), 2, e, Fl[0]); if (e > 1) img.px(OX + x + (x > 0 ? 1 : 0), fy, Fl[0]); }
  const mo = o.mouth || [0, 0, 1, 1, 0, 0, 0, 1][i]; if (mo === 2) { img.rect(OX - 1, fy + 3, 3, 3, Fl[0]); img.rect(OX, fy + 4, 1, 1, Fl[2]); } else { img.rect(OX - 1, fy + 4, 3, 1 + mo, Fl[0]); }
  // the tallow it burns on, running over its own sides, and the wick's pan
  lay(img, part((q) => { limb(q, [[OX, by + 3, 3.7], [OX, by + 7, 3.8]], Wx.slice(1), { b: 0.1 }); for (const [x, l, c] of [[-4, 6, 4], [-3, 3, 4], [-1, 5, 3], [2, 4, 3], [3, 7, 2]]) for (let k = 0; k < l; k++) q.px(OX + x, by + 1 + k, k === l - 1 ? Wx[Math.min(4, c + 1)] : Wx[c]); for (let x = -3; x < 4; x++) q.px(OX + x, by, x < 1 ? Fl[4] : Fl[3]); const d = (i * 2) % 8; if (d < 5) { q.px(OX - 4, by + 7 + d, Wx[4]); if (d < 3) q.px(OX - 4, by + 6 + d, Wx[3]); } }), Wx[0]);
  lay(img, part((q) => { const b6 = E.bronze; for (let x = -6; x < 6; x++) { q.px(OX + x, by + 10, x < -2 ? b6[6] : x < 3 ? b6[5] : b6[3]); if (Math.abs(x + 0.5) < 5) q.px(OX + x, by + 11, x < 0 ? b6[4] : b6[2]); } ln(q, [[OX + 6, by + 9], [OX + 8, by + 9]], b6[5]); q.px(OX + 8, by + 10, b6[4]); ln(q, [[OX + 6, by + 11], [OX + 8, by + 11]], b6[3]); }));
  return ink(img);
}
const WISP = { dur: 5, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => wisp(i, { blink: i === 5 })), acts: { cast: { dur: 3, frames: [wisp(1, { h: 13, w: 1.14, mouth: 1, blink: 1 }), wisp(3, { h: 21, mouth: 2, fy: -1 }), wisp(6, { h: 20, mouth: 2, fy: -1, w: 1.05 })] } },
  icon: icon((q) => { const m = wisp(0); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const c = m.get(OX - 8 + x, OY - 9 + y); if (c && c !== INK && x > 0 && x < 15 && y > 0 && y < 15) q.px(x, y, c); } }) };

// ---------------------------------------------------------------- Chattering Skull
const Bo = D.bone, skP = pal('abcdef', Bo, 'k', INK, 'm', D.marrow[1], 'o', Z.eyeGlow, 'y', Z.eye, 'r', E.flame[1], 'g', E.gold[4]);
const SKULL = R(`
  .....eefffe......
  ...eeffffffee....
  ..eefffffffeed...
  .deffffffffeeed..
  .deffffffbfeeedd.
  cdeefffffbeeeeed.
  cdeeeffffebeeeedd
  cddeeeeeeebeeedde
  ccddemmmeeedmmme.
  ccddmmkkmeemkkkm.
  bcddmkkkkedmkkkkc
  bccdmkkkkedkkkkkc
  .bcddkkkeedekkke.
  .bbccdddekkedddec
  ..bbcceddkkkeedd.
  ...bbcedeeeeeeed.
  ....becebebebebe.
  ....befefefefefe.`);
const JAW = R(`
  ...bbefefefefed
  ..bcbececebebed
  ..bcddeeeeeedd.
  ...bccdddeeddc.
  .....bbcccccb..`);
function skull(i, o = {}) {
  const img = cel(), y = OY - 11 + (o.y ?? [0, -1, -1, 0, 0, 1, 1, 0][i]), x = OX - 9 + (o.x || 0), open = o.open ?? [0, 2, 3, 0, 2, 0, 3, 1][i], ph = (i / 8) * TAU;
  // the ember that keeps it up: a lick of low fire at the root of the skull, streaming behind
  lay(img, part((q) => { const w = (k) => Math.sin(ph - k) * k * 0.9; for (const [r, c, l] of [[3.1, 1, 1], [2.1, 2, 0.84], [1.1, 3, 0.62]]) limb(q, [[x + 5, y + 15.5, r], [x + 2 - w(1) * 0.4, y + 18.5, r], [x + 2 - 4.5 * l, y + 21 + w(1.2), r * 0.8], [x + 2 - 9 * l, y + 21 + w(2) * 1.4, r * 0.35]], [Fl[c]]); blob(q, x + 3.5, y + 17.5, 1.4, 1, [Fl[4]]); const j = i % 4; q.rect(Math.round(x - 7 - j), Math.round(y + 19 - j + w(2)), 2, 1, Fl[j > 1 ? 1 : 2]); if (j < 2) q.px(Math.round(x - 7 - j), Math.round(y + 18 - j + w(2)), Fl[2]); }));
  lay(img, part((q) => { if (open) q.rect(x + 5, y + 16, 9, 2 + open, D.marrow[1]); stamp(q, JAW, skP, x + 1 - (open > 2 ? 1 : 0), y + 17 + open); }), Bo[1]);
  lay(img, part((q) => stamp(q, SKULL, skP, x, y)), Bo[1]);
  // coals in the sockets
  const g = o.g ?? [0, 0, 1, 1, 0, 0, 1, 0][i]; for (const [ex, ey] of [[6, 10], [13, 10]]) { img.rect(x + ex, y + ey, 2, 2, Z.eyeGlow); img.px(x + ex, y + ey, Z.eye); if (g || o.g) { img.px(x + ex + 2, y + ey, Fl[1]); img.px(x + ex - 1, y + ey + 1, Fl[1]); img.px(x + ex, y + ey - 1, Fl[1]); } }
  return ink(img);
}
const SKULLF = { dur: 4, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => skull(i)), acts: { bite: { dur: 3, frames: [skull(1, { open: 6, x: -1, y: -2, g: 1 }), skull(4, { open: 0, x: 2, y: 0, g: 1 })] }, dive: { dur: 4, frames: [skull(1, { open: 5, y: -1, g: 1 }), skull(3, { open: 6, y: -1, g: 1 })] } },
  icon: icon((q) => stamp(q, `
    ...deefee....
    ..eefffffee..
    .deffffffeed.
    ddefffffeeedd
    cdeeffffeeeed
    cddmmmeedmmme
    cdmkoykemkoyk
    cdmkookemkook
    bcdkkkeeekkkd
    .bcdddekkeedd
    ..bbceeeeeed.
    ...befbfbfbf.
    ...bkekekeke.
    ...bcdeeeedc.`, skP, 1, 1)) };

// ---------------------------------------------------------------- Warden Eye: a gaoler's, by the key on its nerve
const Sc = B.eye, Ir = K.frost, Gu = Z.gut;
function eye(i, o = {}) {
  const img = cel(), y = OY - 1 + [0, -1, -1, 0, 0, 1, 1, 0][i], [lx, ly] = o.look || [[2, 0], [3, 0], [3, 0], [2, -2], [0, -2], [1, 0], [2, 1], [3, 1]][i], lid = o.lid ?? [0, 0, 0, 0, 0, 2, 0, 0][i];
  const w1 = wave(i, 8, -0.1), w2 = wave(i, 8, -0.25), kx = OX - 9 - w2 * 2, ky = y + 16;
  // the nerve, and what it carries
  lay(img, part((q) => { limb(q, [[OX - 6, y + 5, 2.6], [OX - 9 + w1 * 0.6, y + 9, 1.7], [OX - 7 - w1, y + 12, 1.2], [kx, ky - 2, 0.9]], Gu); limb(q, [[OX - 7, y + 3, 1.6], [OX - 12, y + 6 + w1, 1], [OX - 14, y + 5 + w2 * 2, 0.7]], Gu.slice(0, 3)); }));
  lay(img, part((q) => stamp(q, `
    .gGG..
    gG.kGh
    g.k.Gh
    gGkGGh
    .GGGh.
    ..gh..
    ..ghGG
    ..gh.h
    ..ghGG
    ..gh..`.replace(/k/g, '.'), { g: E.gold[4], G: E.gold[3], h: E.gold[2] }, Math.round(kx) - 3, ky - 3)));
  lay(img, part((q) => { blob(q, OX, y, 9.4, 9, Gu.slice(0, 3)); blob(q, OX + 0.8, y - 0.1, 8.4, 8.1, Sc, { b: 0.22 }); }));
  // veins creeping from behind, then the iris turned to what it watches
  for (const v of [[[-7, -3], [-4, -4], [-3, -6]], [[-7, 1], [-5, 1], [-4, 3], [-2, 4]], [[-5, 5], [-3, 6]]]) ln(img, v.map(([a, b]) => [OX + a, y + b]), Gu[2]);
  const ix = OX + 1.5 + lx, iy = y + ly, r = 4.6; lay(img, part((q) => { blob(q, ix, iy, r * (lx > 2 ? 0.92 : 1), r, Ir, { fn: (X0, Y0, l, u, v) => { const d = Math.hypot(u, v), a = Math.atan2(v, u); if (d > 0.84) return Ir[0]; const glow = o.hot ? 1 : 0; return v > 0.15 ? Ir[Math.min(5, 3 + glow + (d < 0.6 ? 1 : 0))] : Ir[Math.min(5, 2 + glow + (d < 0.6 ? 0 : 0))]; } }); }));
  const pw = o.hot ? 1 : 2, px0 = Math.round(ix - pw / 2); img.rect(px0, Math.round(iy) - 2, pw, 5, INK); if (!o.hot) img.rect(px0 - 0, Math.round(iy) - 1, pw, 3, INK); img.rect(Math.round(ix) - 3, Math.round(iy) - 3, 2, 2, Sc[3]);
  if (o.hot) { img.px(px0 + 1, Math.round(iy), Ir[5]); img.px(px0 - 1, Math.round(iy), Ir[5]); }
  // the lids: a heavy brow of flesh with its lashes, coming down when it blinks
  const cut = [-5.5, -1, 9][lid] + (o.wide ? -2 : 0), low = [7, 5, 9][lid];
  lay(img, part((q) => { blob(q, OX, y, 9.9, 9.4, Gu, { fn: (X0, Y0, l) => { const d = Y0 + 0.5 - y, arch = ((X0 + 0.5 - OX - 1) ** 2) * 0.03; return d < cut + arch * (lid === 2 ? 0 : 1) || d > low - arch * 0.7 ? tone(Gu, l, -0.05) : 0; } }); if (lid === 2) for (let x = -7; x < 9; x++) q.px(OX + x, Math.round(y + 2 - ((x - 1) ** 2) * 0.05), Gu[0]); }), Gu[0]);
  if (lid < 2) for (const [x, d, l] of [[-5, -1, 2], [-1, -1, 3], [3, 0, 3], [7, 1, 2]]) ln(img, [at(x, y - OY - 8 + Math.abs(x) * 0.2), at(x + d, y - OY - 8 - l + Math.abs(x) * 0.25)], Gu[1]);
  return ink(img);
}
const EYE = { dur: 8, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => eye(i, i === 4 ? { lid: 1 } : i === 6 ? { lid: 1 } : {})), acts: { cast: { dur: 4, frames: [eye(2, { look: [3, 0], lid: 1 }), eye(1, { look: [3, 0], hot: 1, wide: 1 }), eye(3, { look: [3, 0], hot: 1, wide: 1 })] } },
  icon: icon((q) => { const m = eye(2, { look: [2, 0] }); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const c = m.get(OX - 8 + x, OY - 10 + y), d = Math.hypot(x - 7.5, y - 7.6); if (c && c !== INK && d < 7.4) q.px(x, y, c); else if (c && d < 6) q.px(x, y, c); } }) };

// ---------------------------------------------------------------- Porcelain Ward
const Po = D.porcelain, Hr = P.hair, Rd = E.carpet, Ln = K.linen, doP = pal('abcdef', Po, 'hHIJ', [Hr, 1], 'qrRS', [Rd, 1], 'T', Rd[5], 'k', INK, 'o', D.gaze[3], 'p', D.rosy[3], 'P', D.rosy[2], 'lLM', [Ln, 2], 's', B.tar[3], 'S', B.tar[5], 'x', Po[1]);
const DOLL_HEAD = R(`
  ....HIIJIH.....
  ..HIIJJJIIHh...
  .HIJJJIIIHHhRR.
  .HIJJIIHHHHRRS.
  hHIIHeeeeHHhRr.
  hHIHeffffeeHh..
  HHIeffffffeeh..
  hHIfkkkffkkkhh.
  HHIfkokffkokHh.
  hHIfkkkffkkkhh.
  .HHepffffxfpHh.
  hHHeefrrffxdhHh
  HIhHdeffeexhHIh
  hHh..ddeed.hHHh
  .hH........hHh.`);
const DOLL_COLD = DOLL_HEAD.map((r) => r.replace(/kok/g, 'kSk')).map((r, i) => (i === 7 || i === 9 ? r.replace(/kkk/g, 'kkk') : r));
const DOLL_SHUT = DOLL_HEAD.map((r, i) => (i === 7 ? 'hHIfffffffffhh.' : i === 8 ? 'HHIfkkkffkkkHh.' : i === 9 ? 'hHIffffffffehh.' : r));
function doll(i, o = {}) {
  const img = cel(), y = OY + 2 + [0, -1, -1, -1, 0, 1, 1, 0][i], s = wave(i, 8, -0.1), s2 = wave(i, 8, -0.24);
  // legs hung like a puppet's, a beat behind the skirt
  for (const [x, k, c] of [[2, 0.9, 0], [-2, 1.2, 1]]) lay(img, part((q) => { const fx = OX + x - s2 * 2.4 * k; limb(q, [[OX + x, y + 9, 1.2], [fx, y + 15, 1]], c ? [Ln[2], Ln[3], Ln[4]] : [Ln[1], Ln[2], Ln[3]]); stamp(q, `.SS.
    sSss
    ssss`, doP, Math.round(fx) - 1, y + 15); }), Ln[0]);
  // far arm
  lay(img, part((q) => { const h = o.arm ? [7, 6] : [7, 7 + (s > 0 ? 1 : 0)]; limb(q, [[OX + 3, y + 3, 1.7], [OX + 5, y + 5, 1.7]], Rd.slice(1, 4)); limb(q, [[OX + 5, y + 5, 1], [OX + h[0], y + h[1], 1]], Po.slice(2, 5)); }), Rd[0]);
  // the frock: a tight bodice, a bell of red silk in hard folds, two rows of lace
  lay(img, part((q) => { for (let r = 0; r < 13; r++) { const t = Math.max(0, (r - 3) / 9), c = OX - s * t * 2.2, w = r < 3 ? 3.2 : lerp(3.2, 8.2, Math.pow(t, 0.75)), lace = r === 12 || r === 11; for (let x = Math.floor(c - w); x <= c + w; x++) { const n = (x + 0.5 - c) / w; if (Math.abs(n) > 1) continue; const f = Math.sin(n * 8.6 + 1 + s * 0.6), l = lit(n * 0.95, -0.05); let v = tone(Rd.slice(0, 5), l, 0.16 + (f > 0.62 && r > 4 ? 0.3 : f < -0.5 && r > 4 ? -0.42 : 0)); if (lace) v = r === 12 && Math.floor((n + 1) * 6) % 2 ? 0 : n < 0.1 ? Ln[4] : n < 0.6 ? Ln[3] : Ln[2]; if (v) q.px(x, y + r + 1, v); } } for (let x = -3; x < 4; x++) q.px(OX + x, y + 5, Rd[0]); stamp(q, `lMMLl
    .LML.
    ..l..`, doP, OX - 2, y + 1); }), Rd[0]);
  lay(img, part((q) => stamp(q, o.head || (i === 6 ? DOLL_SHUT : DOLL_HEAD), doP, OX - 7 + (o.hx || 0), y - 13 + (o.hy || 0))), Hr[0]);
  // near arm: a puffed sleeve, a jointed porcelain hand, and the long needle with its red thread
  const [hx, hy] = o.arm || [-7, 9 + (s > 0.3 ? 1 : 0)], n = o.needle || [-11, 15, 0.9, -0.95];
  const tx = OX + n[0], ty = y + n[1]; lay(img, part((q) => { for (let k = 0; k < 13; k++) q.px(tx + n[2] * k, ty + n[3] * k, k < 9 ? P.steel[4] : P.steel[3]); }));
  img.blit(part((q) => { const ex = tx + n[2] * 12, ey = ty + n[3] * 12; if (!o.thread) ln(q, [[tx, ty], [tx - 1, ty + 3], [tx + 1 + s2, ty + 6], [tx - 1 + s2 * 2, ty + 8]], Rd[4]); else ln(q, [[tx, ty], [tx - 4, ty + 2], [tx - 8, ty - 1], [tx - 12, ty + 1]], Rd[4]); }), 0, 0, { under: true });
  lay(img, part((q) => { const ex = o.arm ? (hx - 4) / 2 : -6, ey = o.arm ? (hy + 3) / 2 : 6; limb(q, [[OX + ex, y + ey, 1], [OX + hx, y + hy, 1.1]], Po.slice(2)); blob(q, OX + hx, y + hy, 1.4, 1.3, Po.slice(3)); limb(q, [[OX - 3, y + 3, 2.1], [OX - 3 + (ex + 3) * 0.55, y + 3 + (ey - 3) * 0.55, 2.1]], Rd.slice(1, 5), { b: 0.15 }); }), Rd[0]);
  return ink(img);
}
const DOLL = { dur: 7, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => doll(i)),
  acts: { cast: { dur: 4, frames: [doll(5, { arm: [-9, -1], needle: [-13, -6, 0.9, 0.6], hy: 0, hx: -1, thread: 0 }), doll(1, { arm: [8, 2], needle: [4, 3, 1, -0.12], hx: 1, thread: 1 }), doll(2, { arm: [8, 3], needle: [4, 4, 1, -0.05], hx: 1, thread: 1 })] } },
  icon: icon((q) => stamp(q, DOLL_HEAD.map((r) => r.slice(0, 14)), doP, 1, 1)) };

export const SPIRITS = { ghost: GHOST, wisp: WISP, skull: SKULLF, eye: EYE, doll: DOLL };

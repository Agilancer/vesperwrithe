// The Row Warden of the Lantern Watch (Velscour's curfew men), who keeps the Bone Yards for the city: a gaunt giant
// in the Watch's oxblood coat and hood over the red, a grave-digger's spade his size, and the Watch's lantern on a
// crook over his shoulder, whose grave light calls the dead up out of the rows. Poses only: the man is
// tools/art/bosses/_knight.mjs, in cloth.
//   node tools/art/bosses/boneyards.mjs [dir]   contact sheets
import { paintKnight, markPaint, lanternPaint } from './_knight.mjs';
import { Bake, keys, saveSheets, P2, HERO, ENV, INK, Img, C, dir, add, bayer, hash } from './_pk.mjs';
import { sky, keep, ashlar, tone, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { FOES_DEAD as FD, FOES_GARRISON as FG } from '../palette.mjs';
import { pathToFileURL } from 'node:url';

export const STYLE = { plate: FG.tails, coat: FD.hood, red: P2.red, gold: ENV.iron, bone: FD.bone, glow: FD.soul, helm: 'hood', weapon: 'spade', haft: 118, haftBack: 40, spadeW: 18, spadeL: 42, lantern: true, thin: 0.84,
  d: { torso: 76, ua: 48, fa: 46, th: 58, sh: 56, ankle: 10, head: 30 } };

const sp = (g, wa, o = {}) => ({ g, wa, hn: g, hf: add(g, dir(wa), -34), two: 1, bf: 1, noshield: 1, ...o });
const st = (hx, hy, lean, fn, ff, o = {}) => ({ hip: [hx, hy], lean, fn, ff, ...o });
const P = (...parts) => Object.assign({}, ...parts);
const II = { bare: 1, nolamp: 1, glow: 1 };   // the second phase: the hood thrown back, the lantern broken, the light in the skull

export function poses() {
  const A = {}, H = -118;   // his hip stands higher than a knight's: longer legs
  const guard = (b, o = {}) => P(st(0, H + b, 10, [22, 0], [-22, 0]), sp([30, -104 + b], 150), { nod: 6 }, o);
  A.idle = { loop: 1, k: keys([[guard(0), 18], [guard(2), 18]]) };
  const stride = (t, o = {}) => { const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2), lift = (q) => Math.max(0, q) * 12;
    return P(st(4 + s * 2, H + Math.abs(s) * 3, 14, [8 + s * 30, -lift(-c)], [-8 - s * 30, -lift(c)]), { tab: -s * 5, cph: t * 6, nod: 8 }, o); };
  A.walk = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: P(stride(i / 4), sp([28, -106 + (i % 2)], 152)), d: 12 })) };
  // the chop: the spade swung up over his shoulder and down, edge first, into the earth ahead
  const cw = P(st(-8, H + 4, -10, [28, 0], [-28, 0]), sp([-8, -196], 208), { nod: -6 });
  const cw2 = P(st(-10, H + 6, -14, [28, 0], [-30, 0]), sp([-14, -198], 216), { nod: -8 });
  const cs1 = P(st(8, H + 4, 14, [34, 0], [-28, 0]), sp([30, -176], 136), { sm: [-14, -198, 216] });
  const cs2 = P(st(18, H + 12, 28, [42, 0], [-32, 0]), sp([52, -118], 80), { sm: [30, -176, 136], tab: 6 });
  const cs3 = P(st(20, H + 18, 34, [44, 0], [-32, 0]), sp([56, -100], 52), { tab: 8, clip: 1 });
  A.chop = { k: keys([[guard(0), 4], [cw, 10, 1, 'out', 5], [cw2, 26], [cs1, 3], [cs2, 3], [cs3, 30], [P(cs3, { hip: [16, H + 12] }), 10, 1], [guard(0), 10, 1]]), extra: { hit: [5, 6] } };
  // the fling: the spade driven into the grave earth ahead, then heaved up and over: earth and old bones thrown
  const fd = P(st(10, H + 20, 30, [40, 0], [-30, 0]), sp([50, -80], 58), { clip: 1, tab: 6 });
  const fh = P(st(-6, H + 2, -12, [28, 0], [-28, 0]), sp([4, -176], 176), { sm: [50, -80, 58], nod: -10 });
  A.fling = { k: keys([[guard(0), 4], [fd, 10, 1], [P(fd, { hip: [12, H + 22] }), 16], [fh, 4], [P(fh, { sm: undefined }), 16], [guard(0), 12, 1]]), extra: { throw: [5] } };
  // the call: the spade set point down in the earth, a hand raised to the lantern; its flame goes to grave light
  const cl = P(st(-2, H, -4, [22, 0], [-24, 0]), { g: [52, -150], wa: 4, hn: [52, -150], hf: [-20, -250], bf: -1, noshield: 1, nod: -12, lamp: 1, clip: 1 });
  A.call = { k: keys([[guard(0), 4], [P(cl, { lamp: 0 }), 10, 1], [cl, 30], [guard(0), 12, 1]]) };
  // the break: he tears the lantern off its crook and dashes it down; the hood falls back from a skull full of light
  const b1 = P(st(-4, H, -8, [22, 0], [-24, 0]), sp([30, -104], 150), { hf: [-30, -236], two: 0, bf: -1, nod: -10, lamp: 1 });
  const b2 = P(st(10, H + 16, 26, [38, 0], [-28, 0]), sp([30, -100], 150), { hf: [60, -40], two: 0, nolamp: 1, nod: 16 });
  A.smash = { k: keys([[guard(0), 4], [b1, 16, 1], [b2, 8, 1], [P(b2, { bare: 1, glow: 1 }), 24], [P(guard(0), II, { nod: -16 }), 26, 1], [guard(0, II), 10, 1]]) };
  // the second phase
  A.idle2 = { loop: 1, k: keys([[guard(0, II), 12], [guard(2, II), 12]]) };
  A.walk2 = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: P(stride(i / 4, II), sp([28, -106 + (i % 2)], 152)), d: 9 })) };
  A.chop2 = { k: keys([[guard(0, II), 3], [P(cw, II), 8, 1, 'out', 4], [P(cw2, II), 14], [P(cs1, II), 2], [P(cs2, II), 2], [P(cs3, II), 24], [guard(0, II), 10, 1]]), extra: { hit: [4, 5] } };
  A.fling2 = { k: keys([[guard(0, II), 3], [P(fd, II), 8, 1], [P(fd, II, { hip: [12, H + 22] }), 10], [P(fh, II), 4], [P(fh, II, { sm: undefined }), 12], [guard(0, II), 10, 1]]), extra: { throw: [5] } };
  const lc = P(st(-4, H + 30, 16, [30, 0], [-28, 0]), sp([-6, -160], 212), II);
  const la = P(st(0, H - 8, 0, [26, -36], [-28, -22]), sp([-12, -200], 208), II);
  A.leap = { k: keys([[guard(0, II), 3], [lc, 12, 1], [la, 8]]) };
  A.air = { loop: 1, k: [{ p: la, d: 8 }] };
  A.land = { k: keys([[P(cs1, II), 2], [P(cs2, II), 2], [P(cs3, II, { hip: [20, H + 26] }), 26], [guard(0, II), 10, 1]]), extra: { hit: [0, 1] } };
  // death: the light goes out of him; down on his knees over the spade, and on his face in the earth
  const d1 = P(st(-10, H + 2, -14, [20, 0], [-30, 0]), sp([30, -110], 150), II, { nod: -14 });
  const d2 = P(st(0, -74, 10, [30, 0], [-50, 0]), sp([50, -150], 176, { hf: [44, -126] }), II, { nod: 18, glow: 0, clip: 1 });
  const d3 = P(st(2, -70, 20, [30, 0], [-52, 0]), sp([52, -146], 174, { hf: [46, -120] }), II, { nod: 30, glow: 0, clip: 1 });
  const d4 = P(st(-12, -36, 72, [-12, 0], [-60, 0]), { g: [108, -24], wa: 96, hn: [108, -24], hf: [90, -12], noshield: 1, nolamp: 1, bare: 1, nod: 26, clip: 1 });
  const d5 = P(st(-26, -18, 86, [-88, 0], [-100, 0]), { g: [112, -10], wa: 92, hn: [112, -10], hf: [94, -6], noshield: 1, nolamp: 1, bare: 1, nod: 36, clip: 1 });
  A.death = { k: keys([[d1, 20], [d2, 18, 1], [d3, 40], [d4, 5, 1], [d5, 90]]) };
  return A;
}

// ---------------------------------------------------------------- the rows' dead, the markers, the thrown earth
function props() {
  const out = [], B = FD.bone, E = ENV.earth, soul = FD.soul;
  // a hand clawing up out of the earth: three heights, the soil broken round its wrist
  for (let k = 0; k < 3; k++) { const h = [10, 24, 38][k], I = new Img(30, 46);
    const wx = 15, top = 44 - h;
    I.rect(wx - 4, top + 8, 8, h - 6, B[2]); I.rect(wx - 4, top + 8, 2, h - 6, B[3]);
    for (let f = 0; f < 4; f++) { const fx = wx - 6 + f * 4, fl = 6 + (f === 1 || f === 2 ? 3 : 0) - (k === 0 ? 3 : 0); I.rect(fx, top + 8 - fl, 2, fl, B[f < 2 ? 4 : 3]); I.rect(fx + (f < 2 ? -1 : 1), top + 8 - fl - 1, 2, 2, B[5]); }
    I.ellipse(15, 44, 14, 4, (x, y) => (y < 44 ? tone(E, 0.5 + (x - 15) * -0.02) : 0)); I.rect(4, 42, 4, 2, E[4]); I.rect(21, 41, 3, 2, E[5]);
    out.push(['rw_hand' + k, I, 15, 44]); }
  // a row's marker: a rounded headstone of the city's pale stone with an iron ring set in it; and broken
  for (const broken of [0, 1]) { const I = new Img(34, 54), S = AR.stone;
    if (!broken) { I.poly([[3, 54], [31, 54], [31, 14], [24, 4], [17, 2], [10, 4], [3, 14]], (x, y) => tone(S, 0.62 - (x - 3) * 0.012 - y * 0.002)); I.rect(3, 50, 28, 4, E[2]); markPaint(I, [17, 26], { plate: S, red: soul }, 1.1); }
    else { I.poly([[3, 54], [31, 54], [31, 34], [22, 30], [14, 36], [3, 28]], (x, y) => tone(S, 0.55 - (x - 3) * 0.012)); for (const [x, y] of [[8, 46], [20, 50], [26, 44]]) I.rect(x, y, 3, 2, S[6]); }
    out.push([broken ? 'rw_marker_broken' : 'rw_marker', I, 17, 54]); }
  // the grave light along a called row: a low dithered glow on the earth
  { const I = new Img(64, 12); for (let y = 0; y < 12; y++) for (let x = 0; x < 64; x++) if (bayer(x, y) < 0.42 - y * -0.02 && (x + y) % 2 === 0 && y > 4 - Math.sin(x / 10) * 2) I.px(x, y, soul[y > 8 ? 4 : 3]); out.push(['rw_glow', I, 32, 12]); }
  // a clod of grave earth with a bone in it, two turns
  for (let k = 0; k < 2; k++) { const I = new Img(16, 14); I.ellipse(8, 7, 7, 6, (x, y) => tone(E, 0.6 - (x - 8) * 0.05 - (y - 7) * 0.05)); if (k) I.rect(3, 6, 10, 2, B[4]); else I.rect(7, 2, 2, 10, B[4]); out.push(['rw_clod' + k, I, 8, 7]); }
  // the dashed lantern: iron and grave light spilling on the earth
  { const I = new Img(40, 16); I.ellipse(20, 12, 19, 4, (x, y) => (bayer(x, y) < 0.5 ? soul[3] : 0)); for (const [x, y, w] of [[8, 8, 6], [18, 10, 8], [28, 7, 5]]) I.rect(x, y, w, 2, ENV.iron[2]); I.rect(17, 6, 5, 5, soul[5]); out.push(['rw_lamp_down', I, 20, 14]); }
  return out;
}

export function bake() {
  const B = new Bake('boneyards', (p) => paintKnight(p, STYLE));
  for (const [name, a] of Object.entries(poses())) B.anim(name, a.k, { loop: !!a.loop, extra: a.extra });
  for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy);
  return Object.assign(B.build(), { B });
}

// ---------------------------------------------------------------- the yard of the rows (atlas arena_boneyards)
// bone-grey ashlar walls, yews, the rows of the dead under their stones, a mausoleum at each end whose roof is a ledge
export function bakeArena() {
  const list = [], S = AR.stone, H = P2.hedge;
  list.push(['sky', sky(256, 420, 31), 128, 420]);
  list.push(['keep', keep(340, 260, 13), 170, 260]);
  // the yard's wall with a yew before it
  { const w = 160, h = 190, I = new Img(w, h);
    ashlar(I, 0, 40, w, h, S, { v: 0.4, bw: 30, course: 15, seed: 3, shade: (x, y) => -(y / h) * 0.14 });
    I.rect(0, 34, w, 6, S[5]); I.rect(0, 40, w, 2, S[2]);
    // a yew: a dark flame of clipped needles
    const cx = 80; for (let y = 0; y < h; y++) { const t = y / h, hw = Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.55) * 34 * (1 - Math.max(0, t - 0.82) * 4); for (let x = Math.floor(cx - hw); x < cx + hw; x++) I.px(x, y, dith(H, 0.25 + ((x - cx) / (hw || 1)) * -0.2 + (Math.sin(y / 6 + x / 9) > 0.6 ? 0.12 : 0), x, y)); }
    I.rect(cx - 3, h - 22, 6, 22, ENV.bark[2]);
    list.push(['wall', I, w / 2, h]); }
  // the back rows: low rounded stones and a stone box tomb, no crosses, no letters
  { const w = 200, h = 70, I = new Img(w, h);
    for (let i = 0; i < 6; i++) { const x = 8 + i * 32 + (i % 2) * 6, hh = 28 + ((i * 7) % 12), lean = (i % 3) - 1; I.poly([[x, h], [x + 18, h], [x + 18 + lean, h - hh + 6], [x + 9 + lean, h - hh], [x + lean, h - hh + 6]], (px, py) => tone(S, 0.5 - (px - x) * 0.015 - (i % 2) * 0.06)); }
    I.ellipse(w / 2, h, w / 2, 6, (x, y) => (y >= h - 6 ? ENV.earth[2] : 0));
    list.push(['rows', I, w / 2, h]); }
  // a mausoleum: a stone house of the dead with a flat roof he can stand on, its door sealed with a slab
  { const w = 9 * 16, h = 6 * 16, I = new Img(w, h + 12);
    ashlar(I, 6, 16, w - 6, h + 12, S, { v: 0.46, bw: 24, course: 12, seed: 8, shade: (x) => (x < 12 ? 0.08 : x > w - 14 ? -0.12 : 0) });
    I.rect(0, 0, w, 16, S[5]); I.rect(0, 0, w, 3, S[6]); I.rect(0, 14, w, 2, S[2]);
    const dx = w / 2 - 18; I.rect(dx, 40, 36, h - 28, S[3]); I.rect(dx, 40, 36, 3, S[5]); I.rect(dx + 4, 46, 28, h - 34, S[2]); markPaint(I, [w / 2, 64], { plate: S, red: ENV.iron }, 1.2);
    list.push(['tomb', I, w / 2, h + 12]); }
  return bakeAtlas(list);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = bake(), b = r.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  saveSheets(r.B, process.argv[2] || '/tmp/boss_boneyards', [['p1', ['idle', 'walk', 'chop', 'fling', 'call'], 8], ['p2', ['smash', 'idle2', 'walk2', 'chop2', 'fling2'], 8], ['p3', ['leap', 'air', 'land', 'death'], 8]], 2);
}

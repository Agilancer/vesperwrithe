// General Varkoth, who keeps the curfew of the Barracks Ward: a huge man in blackened plate with gold at its edges,
// the close helm of a general with a red plume, a spiked pauldron, the city's red over it, a halberd, and the
// regiment's standard slung on his back until he plants it. Poses only: the man is tools/art/bosses/_knight.mjs.
//   node tools/art/bosses/barracks.mjs [dir]   contact sheets of every animation
import { paintKnight, standardPaint, markPaint } from './_knight.mjs';
import { Bake, keys, saveSheets, P2, HERO, ENV, INK, Img, C, dir, add, bayer } from './_pk.mjs';
import { sky, keep, ashlar, battlement, tone, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { pathToFileURL } from 'node:url';
import { ARMS } from '../palette.mjs';

export const STYLE = { plate: P2.plate, red: P2.red, gold: HERO.gold, helm: 'general', cape: true, capeLen: 140, weapon: 'halberd', haft: 122, haftBack: 64, pauldronSpike: true, standard: true };

// the halberd in both hands: the leading fist at g, the haft along rig angle wa, the other fist down the haft
const hal = (g, wa, o = {}) => ({ g, wa, hn: g, hf: add(g, dir(wa), -36), two: 1, bf: 1, noshield: 1, ...o });
const st = (hx, hy, lean, fn, ff, o = {}) => ({ hip: [hx, hy], lean, fn, ff, ...o });
const P = (...parts) => Object.assign({}, ...parts);
const II = { glow: 1, nostd: 1, plume: 1 };   // the second phase: the standard planted, his eyes lit, the plume thrown back

export function poses() {
  const A = {};
  const guard = (b, o = {}) => P(st(0, -104 + b, 4, [22, 0], [-22, 0]), hal([28, -96 + b], 146), { cape: b * 0.1 }, o);
  A.idle = { loop: 1, k: keys([[guard(0), 16], [guard(2), 16]]) };
  const stride = (t, o = {}) => { const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2), lift = (q) => Math.max(0, q) * 12;
    return P(st(4 + s * 2, -104 + Math.abs(s) * 3, 8, [6 + s * 26, -lift(-c)], [-6 - s * 26, -lift(c)]), { cape: 0.3 + Math.abs(s) * 0.25, cph: t * 6, tab: -s * 4, flag: s }, o); };
  A.walk = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: P(stride(i / 4), hal([26, -98 + (i % 2)], 148)), d: 12 })) };
  // the chop: the halberd swung up and back over his head, held, and brought down so the axe bites the ground ahead
  const cw = P(st(-8, -100, -12, [26, 0], [-26, 0]), hal([-6, -176], 206), { nod: -6, cape: 0.2 });
  const cw2 = P(st(-10, -98, -16, [26, 0], [-28, 0]), hal([-12, -178], 214), { nod: -8, cape: 0.3 });
  const cs1 = P(st(8, -98, 12, [32, 0], [-26, 0]), hal([26, -160], 136), { sm: [-12, -178, 214], cape: -0.2 });
  const cs2 = P(st(16, -90, 26, [40, 0], [-30, 0]), hal([46, -110], 82), { sm: [26, -160, 136], cape: -0.5, tab: 6 });
  const cs3 = P(st(18, -84, 30, [42, 0], [-30, 0]), hal([48, -100], 56), { cape: -0.6, tab: 8, clip: 1 });
  A.chop = { k: keys([[guard(0), 4], [cw, 10, 1, 'out', 5], [cw2, 30], [cs1, 3], [cs2, 3], [cs3, 28], [P(cs3, { hip: [14, -90] }), 10, 1], [guard(0), 10, 1]]), extra: { hit: [5, 6] } };
  // the thrust: the haft drawn back along his side, then the spike driven straight out at a man's chest, a long lunge
  const tw = P(st(-12, -100, -10, [22, 0], [-30, 0]), hal([-14, -108], 92), { cape: 0.2, nod: -4 });
  const ts = P(st(30, -90, 22, [70, 0], [-26, 0]), hal([84, -112], 90), { cape: -0.6, tab: 6 });
  A.thrust = { k: keys([[guard(0), 4], [tw, 10, 1], [P(tw, { hip: [-14, -98] }), 20], [P(ts, { sm: [-14, -108, 90] }), 3], [ts, 22], [guard(0), 14, 2]]), extra: { hit: [4, 5] } };
  // the call: the halberd raised high; the watch on the towers looses where the lanterns found him
  const cl = P(st(-2, -104, -4, [20, 0], [-22, 0]), hal([22, -170], 176), { nod: -14 });
  A.call = { k: keys([[guard(0), 4], [cl, 8, 1], [P(cl, { flag: 1 }), 30], [guard(0), 10, 1]]) };
  // the standard: he reaches back for it, sets it in the ground behind him, and comes on with his eyes alight
  const r1 = P(st(-4, -100, -6, [22, 0], [-24, 0]), { g: [30, -96], wa: 146, hn: [30, -96], hf: [-24, -170], noshield: 1, nod: -10 });
  const r2 = P(st(-8, -94, 10, [24, 0], [-30, 0]), { g: [30, -96], wa: 146, hn: [30, -96], hf: [-48, -60], noshield: 1, nostd: 1, nod: 8 });
  A.rally = { k: keys([[guard(0), 4], [r1, 12, 1], [r2, 16, 1], [P(guard(0), II, { nod: -18 }), 24, 1], [guard(0, II), 10, 1]]) };
  // the second phase: the same, faster, and the leap: up, the halberd high, and down on him
  A.idle2 = { loop: 1, k: keys([[guard(0, II), 12], [guard(2, II), 12]]) };
  A.walk2 = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: P(stride(i / 4, II), hal([26, -98 + (i % 2)], 148)), d: 9 })) };
  A.chop2 = { k: keys([[guard(0, II), 3], [P(cw, II), 8, 1, 'out', 3], [P(cw2, II), 14], [P(cs1, II), 2], [P(cs2, II), 2], [P(cs3, II), 30], [guard(0, II), 10, 1]]), extra: { hit: [4, 5] } };
  A.thrust2 = { k: keys([[guard(0, II), 3], [P(tw, II), 8, 1], [P(tw, II, { hip: [-14, -98] }), 12], [P(ts, II, { sm: [-14, -108, 90] }), 2], [P(ts, II), 16], [guard(0, II), 10, 1]]), extra: { hit: [3, 4] } };
  const lc = P(st(-4, -80, 14, [28, 0], [-26, 0]), hal([-4, -150], 210), II);
  const la = P(st(0, -112, 0, [24, -34], [-26, -20]), hal([-10, -184], 206), II, { cape: 0.8 });
  A.leap = { k: keys([[guard(0, II), 3], [lc, 12, 1], [la, 8]]) };
  A.air = { loop: 1, k: [{ p: la, d: 8 }] };
  A.land = { k: keys([[P(cs1, II), 2], [P(cs2, II), 2], [P(cs3, II, { hip: [20, -78] }), 26], [guard(0, II), 10, 1]]), extra: { hit: [0, 1] } };
  // death: he reels, sinks to a knee with the halberd planted, and falls forward over it
  const d1 = P(st(-10, -100, -14, [20, 0], [-30, 0]), hal([30, -100], 150), II, { nod: -14 });
  const d2 = P(st(0, -66, 8, [28, 0], [-46, 0]), hal([46, -132], 178, { hf: [40, -110] }), II, { nod: 14, glow: 0 });
  const d3 = P(st(2, -62, 18, [28, 0], [-48, 0]), hal([48, -128], 176, { hf: [42, -104] }), II, { nod: 28, glow: 0, cape: -0.3 });
  const d4 = P(st(-10, -34, 70, [-10, 0], [-56, 0]), { g: [100, -24], wa: 96, hn: [100, -24], hf: [84, -14], noshield: 1, nostd: 1, nod: 24, cape: -0.6, clip: 1 });
  const d5 = P(st(-24, -18, 86, [-80, 0], [-92, 0]), { g: [104, -10], wa: 92, hn: [104, -10], hf: [88, -6], noshield: 1, nostd: 1, nod: 34, cape: -0.9, clip: 1 });
  A.death = { k: keys([[d1, 20], [d2, 18, 1], [d3, 40], [d4, 5, 1], [d5, 90]]) };
  return A;
}

// ---------------------------------------------------------------- what stands in the yard with him
function props() {
  const out = [], Ir = ENV.iron, Wd = ENV.wood;
  // the planted standard, whole and cut down
  for (const k of [0, 1, 2]) { const I = new Img(80, 200); if (k < 2) standardPaint(I, [40, 196], [0, -1], { flag: k * 0.8 }, STYLE, { lean: 0.05, len: 180 }); else { const L = I; L.rect(37, 170, 6, 26, Wd[2]); L.rect(37, 170, 2, 26, Wd[4]); L.poly([[30, 196], [60, 196], [54, 186], [34, 188]], P2.red[1]); } out.push(['vk_standard' + (k === 2 ? '_down' : k), I, 40, 196]); }
  // the lantern's pool on the flags, and the beam down to it from the tower (a column of thin light: dithered, never a blend)
  { const I = new Img(120, 16); I.ellipse(60, 8, 59, 7.5, (x, y) => { const d = Math.hypot((x + 0.5 - 60) / 59, (y + 0.5 - 8) / 7.5); return bayer(x, y) < (d < 0.6 ? 0.5 : 0.25) ? (d < 0.6 ? ENV.flame[4] : ENV.flame[3]) : 0; }); out.push(['vk_pool', I, 60, 10]); }
  { const H = 400, I = new Img(120, H); for (let y = 18; y < H; y++) { const t = y / H, hw = 6 + t * 52; for (let x = Math.round(60 - hw); x < 60 + hw; x++) if (bayer(x, y) < 0.05 + t * 0.05 && (x + y) % 2 === 0) I.px(x, y, ENV.flame[4]); }
    // the curfew lantern itself, held out over the eaves on a pole: an iron cage, its flame
    I.rect(30, 2, 32, 2, ENV.wood[2]); I.rect(57, 2, 2, 6, Ir[2]); I.rect(53, 6, 14, 2, Ir[3]); I.rect(54, 8, 12, 12, Ir[1]); I.rect(56, 9, 8, 10, ENV.flame[3]); I.rect(58, 11, 4, 6, ENV.flame[5]); I.rect(54, 20, 12, 2, Ir[3]);
    out.push(['vk_beam', I, 60, H]); }
  // a bolt (the same slope as the Gate's: 5 across, 4 down)
  { const I = new Img(26, 22), u = [5 / Math.hypot(5, 4), -4 / Math.hypot(5, 4)], tip = [1, 20];
    for (let k = 0; k < 24; k++) I.rect(Math.round(tip[0] + u[0] * k), Math.round(tip[1] + u[1] * k), 2, 1, k < 4 ? HERO.steel[3] : Wd[k > 18 ? 4 : 3]);
    out.push(['vk_bolt', I, 1, 20]); }
  { const I = new Img(36, 8); I.ellipse(18, 4, 17, 3.6, (x, y) => (bayer(x, y) < 0.55 ? (Math.abs(x + 0.5 - 18) < 8 ? P2.red[5] : P2.red[4]) : 0)); out.push(['vk_mark', I, 18, 6]); }
  // the crack the chop leaves in the flags
  { const I = new Img(60, 10); for (const [a, b] of [[[30, 9], [12, 3]], [[30, 9], [46, 2]], [[30, 9], [24, 0]], [[30, 9], [54, 7]]]) I.line(a[0], a[1], b[0], b[1], INK); out.push(['vk_crack', I, 30, 9]); }
  return out;
}

export function bake() {
  const B = new Bake('barracks', (p) => paintKnight(p, STYLE));
  for (const [name, a] of Object.entries(poses())) B.anim(name, a.k, { loop: !!a.loop, extra: a.extra });
  for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy);
  return Object.assign(B.build(), { B });
}

// ---------------------------------------------------------------- the parade ground (atlas arena_barracks)
// grey stone with gold at its edges: the barracks block across the back, its windows shuttered for the curfew, the
// two lantern towers, the drill posts
export function bakeArena() {
  const T = 16, list = [], S = AR.stone, gold = ENV.gold;
  list.push(['sky', sky(256, 420, 21), 128, 420]);
  list.push(['keep', keep(360, 280, 8), 180, 280]);
  // a bay of the barracks block: three storeys of shuttered windows, a string course of gold-edged stone
  { const w = 240, h = 26 * T, I = new Img(w, h);
    ashlar(I, 0, 30, w, h, S, { v: 0.32, bw: 40, course: 20, seed: 4, shade: (x, y) => -(y / h) * 0.1 });
    // the eaves and roof line
    I.rect(0, 18, w, 12, S[2]); I.rect(0, 18, w, 2, S[4]); I.poly([[0, 18], [w, 18], [w, 4], [0, 4]], C('#1c1a2e')); for (let x = 0; x < w; x += 8) I.rect(x, 4, 2, 14, C('#26243c'));
    for (const y of [130, 250]) { I.rect(0, y, w, 6, S[4]); I.rect(0, y, w, 1, gold[3]); I.rect(0, y + 6, w, 2, S[1]); }
    for (const fy of [60, 170, 290]) for (const fx of [40, 120, 200]) { // shutters closed for the curfew, one a crack open
      I.rect(fx - 16, fy - 4, 32, 6, S[5]); I.rect(fx - 14, fy + 2, 28, 46, Wd(1)); for (let k = 0; k < 6; k++) I.rect(fx - 13, fy + 5 + k * 7, 26, 2, Wd(2)); I.rect(fx - 1, fy + 2, 2, 46, Wd(0));
      if (fx === 120 && fy === 170) { I.rect(fx - 1, fy + 4, 3, 40, ENV.flame[2]); I.rect(fx, fy + 6, 1, 34, ENV.flame[4]); } }
    list.push(['block', I, w / 2, h]); }
  // a lantern tower at each end of the ground: a square tower, the lantern room at the top glowing through its bars
  { const w = 96, h = 36 * T, I = new Img(w, h);
    ashlar(I, 8, 70, w - 8, h, S, { v: 0.36, bw: 28, course: 18, seed: 6, shade: (x) => (x < 16 ? 0.08 : x > w - 18 ? -0.12 : 0) });
    battlement(I, 4, w - 4, 56, S);
    I.rect(20, 10, w - 40, 44, C('#0c0a14')); for (let x = 22; x < w - 22; x += 8) I.rect(x, 10, 3, 44, AR.iron[2]); I.rect(26, 20, w - 52, 30, ENV.flame[3]); I.rect(30, 26, w - 60, 20, ENV.flame[4]);
    I.poly([[14, 10], [w - 14, 10], [w / 2, -0]], C('#1c1a2e'));
    for (let y = 100; y < h - 40; y += 90) { I.rect(w / 2 - 2, y, 5, 26, C('#04030c')); I.rect(w / 2 - 2, y, 5, 1, S[2]); }   // arrow slits
    list.push(['tower', I, w / 2, h]); }
  // a drill post with a straw man hung on it, and a rack of halberds
  { const I = new Img(40, 86); I.rect(18, 0, 5, 86, ENV.wood[2]); I.rect(18, 0, 2, 86, ENV.wood[4]); I.rect(4, 20, 32, 5, ENV.wood[2]); I.ellipse(20, 40, 11, 16, (x, y) => tone(ARMS.ochre, 0.6 - (x - 20) * 0.03 - (y - 40) * 0.01)); I.ellipse(20, 18, 7, 7, (x, y) => tone(ARMS.ochre, 0.5 - (x - 20) * 0.04)); list.push(['post', I, 20, 86]); }
  { const I = new Img(70, 120); I.rect(2, 60, 66, 6, ENV.wood[3]); I.rect(2, 112, 66, 6, ENV.wood[2]); for (let k = 0; k < 5; k++) { const x = 8 + k * 13; I.rect(x, 0, 3, 116, ENV.wood[3]); I.rect(x, 0, 1, 116, ENV.wood[4]); I.poly([[x + 3, 6], [x + 11, 10], [x + 11, 20], [x + 3, 24]], HERO.steel[2]); I.rect(x, 0, 3, 6, HERO.steel[3]); } list.push(['rack', I, 35, 120]); }
  return bakeAtlas(list);
}
const Wd = (i) => ENV.wood[i];

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = bake(), b = r.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  saveSheets(r.B, process.argv[2] || '/tmp/boss_barracks', [['p1', ['idle', 'walk', 'chop', 'thrust'], 8], ['p1b', ['call', 'rally', 'idle2', 'walk2', 'chop2'], 8], ['p2', ['thrust2', 'leap', 'air', 'land', 'death'], 8]], 2);
}

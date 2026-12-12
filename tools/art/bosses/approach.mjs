// The Gate Captain, who holds the Castle Gate at the top of the Approach: a huge man in blackened plate under the
// blood red of the city, a great helm with the two flame horns of Velscour's mark, a tower shield with the iron ring
// on its face and a bastard sword. When the shield breaks he takes the sword in both hands, his cape torn and the
// slit of his helm alight. Poses only: the man is painted by tools/art/bosses/_knight.mjs.
//   node tools/art/bosses/approach.mjs   writes contact sheets of every animation to /tmp/boss_approach (x3)
import { paintKnight } from './_knight.mjs';
import { Bake, keys, saveSheets, P2, HERO, ENV, INK, Img, C, dir, add, bayer, hash } from './_pk.mjs';
import { sky, keep, ashlar, gallery, battlement, tone, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { markPaint } from './_knight.mjs';
import { pathToFileURL } from 'node:url';

export const STYLE = { plate: P2.plate, red: P2.red, gold: HERO.gold, helm: 'great', cape: true, capeLen: 156, shield: true, weapon: 'sword', blade: 132, bladeW: 6, grip: 16, shieldW: 48, shieldH: 124, shieldFace: P2.red };

// --- pose helpers: the sword in the near fist (g, at rig angle wa), or in both fists
const one = (g, wa, o = {}) => ({ g, wa, hn: g, ...o });
const two = (g, wa, o = {}) => ({ g, wa, hn: g, hf: add(g, dir(wa), -12), two: 1, bf: 1, noshield: 1, ...o });
// the stance under it: hip, lean, feet
const st = (hx, hy, lean, fn, ff, o = {}) => ({ hip: [hx, hy], lean, fn, ff, ...o });
// the shield on the far arm: its centre and the far fist behind it
const sh = (sc, st2 = 0) => ({ sc, hf: add(sc, [-6, 2]), st: st2 });
const P = (...parts) => Object.assign({}, ...parts);
const II = { torn: 1, glow: 1, cape: -0.2 };   // the second phase: shield gone, cape torn, the slit alight

export function poses() {
  const A = {};
  // ---------------- phase one: shield and sword
  const guard = (b) => P(st(0, -104 + b, 4, [20, 0], [-22, 0]), one([30, -82 + b], 68), sh([46, -112 + b * 0.5]), { cape: b * 0.1 });
  A.idle = { loop: 1, k: keys([[guard(0), 14], [guard(1), 10, 1], [guard(2), 14, 1], [guard(1), 10, 1]]) };
  const stride = (t, o = {}) => {   // t 0..1 over one full cycle: the near foot leads at 0, the far at .5
    const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2), lift = (q) => Math.max(0, q) * 12;
    return P(st(4 + s * 2, -104 + Math.abs(s) * 3, 8, [6 + s * 26, -lift(-c)], [-6 - s * 26, -lift(c)]), { cape: 0.3 + Math.abs(s) * 0.25, cph: t * 6, tab: -s * 4 }, o);
  };
  A.walk = { loop: 1, k: [0, 1, 2, 3, 4, 5].map((i) => ({ p: P(stride(i / 6), one([28, -84 + (i % 3)], 66), sh([50, -112])), d: 9 })) };
  // the cleave: the sword drawn back over the right shoulder, held, brought over and down into the stones ahead
  const cw = P(st(-8, -100, -10, [26, 0], [-26, 0]), one([-20, -186], 206), sh([38, -120], -6), { nod: -6, cape: 0.2 });
  const cw2 = P(st(-10, -98, -14, [26, 0], [-28, 0]), one([-26, -184], 214), sh([36, -122], -8), { nod: -8, cape: 0.3 });
  const cs1 = P(st(6, -98, 10, [30, 0], [-26, 0]), one([28, -168], 140), sh([30, -110], -4), { sm: [-20, -186, 206], cape: -0.2 });
  const cs2 = P(st(16, -90, 26, [38, 0], [-30, 0]), one([66, -104], 82), sh([28, -100], -2), { sm: [28, -168, 140], cape: -0.5, tab: 6 });
  const cs3 = P(st(18, -86, 30, [40, 0], [-30, 0]), one([70, -70], 61), sh([30, -96]), { cape: -0.6, tab: 8 });
  const cr = P(st(10, -96, 14, [34, 0], [-26, 0]), one([46, -80], 64), sh([42, -106]), { cape: -0.2 });
  A.cleave = { k: keys([[guard(0), 4], [cw, 10, 2, 'out', 4], [cw2, 26], [cs1, 3], [cs2, 3], [cs3, 44], [cr, 14, 1], [guard(0), 10, 1]]), extra: { hit: [5, 6] } };
  // the bash: the shield drawn in, then driven down onto the stones so the yard shakes
  const bw = P(st(-6, -100, -6, [24, 0], [-24, 0]), one([-8, -124], 196), sh([18, -128], 8), { cape: 0.2 });
  const bs1 = P(st(10, -92, 20, [36, 0], [-28, 0]), one([-12, -118], 204), sh([62, -96], -6), { cape: -0.3 });
  const bs2 = P(st(16, -82, 30, [40, 0], [-30, 0]), one([-10, -108], 206), sh([76, -62], -4), { cape: -0.5 });
  A.bash = { k: keys([[guard(0), 4], [bw, 12, 1], [P(bw, { hip: [-8, -98] }), 18], [bs1, 3], [bs2, 26], [P(bs2, { hip: [12, -88] }), 10], [guard(0), 10, 1]]), extra: { hit: [4, 5] } };
  // the charge: down behind the shield at a run, the sword held back
  const run = (t) => { const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2);
    return P(st(14 + s * 3, -98 + Math.abs(s) * 4, 24, [20 + s * 34, -Math.max(0, -c) * 16], [8 - s * 34, -Math.max(0, c) * 16]), one([-12, -126], 204), sh([62, -114], -4), { cape: 0.7, cph: t * 6, tab: -5, nod: 6 }); };
  A.chargeIn = { k: keys([[guard(0), 4], [P(run(0), { hip: [4, -92] }), 14, 1]]) };
  A.charge = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: run(i / 4), d: 6 })) };
  // the call: the sword raised straight up to the walls for a volley
  const cl = P(st(-2, -104, -4, [20, 0], [-22, 0]), one([18, -206], 178), sh([44, -112]), { nod: -14, cape: 0.15 });
  A.call = { k: keys([[guard(0), 4], [cl, 8, 1], [P(cl, { g: [18, -210] , hn: [18, -210] }), 34], [guard(0), 10, 1]]) };
  // the shield breaks: he reels, the shield cracked through and flung, and he takes the sword in both hands
  const rl = P(st(-12, -100, -16, [22, 0], [-30, 0]), one([30, -112], 110), sh([24, -128], 14), { crack: 1, nod: -10, cape: 0.4 });
  A.shatter = { k: keys([[rl, 16], [P(rl, { hip: [-14, -96], lean: -20 }), 22, 1], [P(st(-6, -100, -6, [22, 0], [-24, 0]), two([20, -112], 120), II, { cape: 0.1 }), 14, 1], [P(st(-4, -104, 2, [22, 0], [-24, 0]), two([24, -118], 124), II), 16]]) };
  A.hurt = { k: keys([[P(st(-6, -102, -6, [20, 0], [-24, 0]), one([24, -90], 80), sh([40, -116], 6), { nod: -8 }), 10], [guard(0), 8, 1]]) };
  // ---------------- phase two: the sword in both hands
  const g2 = (b) => P(st(0, -103 + b, 6, [22, 0], [-24, 0]), two([24, -114 + b], 122), II, { cph: b });
  A.idle2 = { loop: 1, k: keys([[g2(0), 10], [g2(1), 8, 1], [g2(2), 10, 1], [g2(1), 8, 1]]) };
  A.walk2 = { loop: 1, k: [0, 1, 2, 3, 4, 5].map((i) => ({ p: P(stride(i / 6, II), two([22, -116 + (i % 3)], 124)), d: 7 })) };
  const w2 = P(st(-10, -98, -14, [28, 0], [-28, 0]), two([-18, -190], 212), II, { nod: -8 });
  const s21 = P(st(6, -96, 12, [32, 0], [-26, 0]), two([30, -170], 140), II, { sm: [-18, -190, 212] });
  const s22 = P(st(18, -88, 28, [40, 0], [-30, 0]), two([70, -100], 80), II, { sm: [30, -170, 140], tab: 6 });
  const s23 = P(st(20, -84, 32, [42, 0], [-30, 0]), two([72, -70], 61), II, { tab: 8, bloodied: 0 });
  A.cleave2 = { k: keys([[g2(0), 3], [w2, 8, 1, 'out', 3], [P(w2, { hip: [-12, -96] }), 14], [s21, 2], [s22, 2], [s23, 30], [g2(0), 10, 1]]), extra: { hit: [4, 5] } };
  // the leaping cleave: down, up with the sword high, and down on you
  const lc = P(st(-4, -80, 14, [28, 0], [-26, 0]), two([-12, -150], 214), II, { nod: 4 });
  const la = P(st(0, -112, 0, [24, -34], [-26, -20]), two([-20, -206], 208), II, { nod: -6, cape: 0.8 });
  A.leap = { k: keys([[g2(0), 3], [lc, 12, 1], [la, 8]]) };
  A.air = { loop: 1, k: [{ p: la, d: 8 }, { p: P(la, { cph: 2 }), d: 8 }] };
  A.land = { k: keys([[s21, 2], [s22, 2], [P(s23, { hip: [20, -76] }), 24], [g2(0), 10, 1]]), extra: { hit: [0, 1] } };
  // the roar: the sword set point down before him and both hands on the pommel, head thrown up; the gate's teeth fall
  const ro = P(st(-2, -104, -4, [22, 0], [-24, 0]), two([42, -138], 0, { hf: [36, -136] }), II, { nod: -18 });
  A.roar = { k: keys([[g2(0), 3], [ro, 10, 1], [P(ro, { nod: -24, hip: [-4, -106] }), 40], [g2(0), 10, 1]]) };
  A.hurt2 = { k: keys([[P(st(-6, -102, -6, [20, 0], [-24, 0]), two([22, -108], 110), II, { nod: -8 }), 10], [g2(0), 8, 1]]) };
  // ---------------- death: he staggers, goes down on one knee on his planted sword, and falls on his face
  const d1 = P(st(-10, -100, -14, [20, 0], [-30, 0]), two([30, -104], 100), II, { nod: -14 });
  const d2 = P(st(0, -66, 8, [28, 0], [-46, 0], { bf: 1 }), two([48, -142], 4, { hf: [42, -140] }), II, { nod: 14, glow: 0 });
  const d3 = P(st(2, -62, 18, [28, 0], [-48, 0]), two([50, -140], 6, { hf: [44, -138] }), II, { nod: 26, glow: 0, cape: -0.3 });
  const d4 = P(st(-10, -34, 70, [-10, 0], [-56, 0]), { g: [100, -26], wa: 96, hn: [100, -26], hf: [84, -14], noshield: 1, torn: 1, nod: 24, cape: -0.6, clip: 1 });
  const d5 = P(st(-24, -18, 86, [-80, 0], [-92, 0]), { g: [104, -10], wa: 92, hn: [104, -10], hf: [88, -6], noshield: 1, torn: 1, nod: 34, cape: -0.9, clip: 1 });
  A.death = { k: keys([[d1, 20], [d2, 18, 1], [d3, 40], [d4, 5, 1], [d5, 90]]) };
  return A;
}

export function bake() {
  const B = new Bake('approach', (p) => paintKnight(p, STYLE));
  for (const [name, a] of Object.entries(poses())) B.anim(name, a.k, { loop: !!a.loop, extra: a.extra });
  for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy);
  return Object.assign(B.build(), { B });
}

// ---------------------------------------------------------------- what he brings into the yard
function props() {
  const out = [], Ir = ENV.iron, Wd = ENV.wood, St = ENV.stone, red = P2.red;
  // the gate's teeth: a grille of iron bars, cross-banded and riveted, its foot a row of spikes
  { const w = 56, h = 184, I = new Img(w, h);
    for (let i = 0; i < 6; i++) { const x = 3 + i * 10; I.rect(x, 0, 6, h - 14, Ir[2]); I.rect(x, 0, 2, h - 14, Ir[4]); I.rect(x + 5, 0, 1, h - 14, Ir[1]); I.poly([[x - 0.5, h - 14], [x + 6.5, h - 14], [x + 3, h]], (px, py) => (px < x + 3 ? Ir[5] : Ir[3])); }
    for (const y of [10, 66, 122]) { I.rect(0, y, w, 7, Ir[3]); I.rect(0, y, w, 2, Ir[5]); I.rect(0, y + 6, w, 1, Ir[1]); for (let i = 0; i < 6; i++) I.rect(5 + i * 10, y + 2, 2, 2, Ir[5]); }
    out.push(['ap_grille', I, 28, h]); }
  // a crossbow bolt, point first, coming down and to the west (the slope it flies at: 5 across for 4 down)
  { const I = new Img(26, 22), u = [5 / Math.hypot(5, 4), -4 / Math.hypot(5, 4)], tip = [1, 20];
    for (let k = 0; k < 24; k++) { const x = tip[0] + u[0] * k, y = tip[1] + u[1] * k; I.rect(Math.round(x), Math.round(y), 2, 1, k < 4 ? HERO.steel[3] : Wd[k > 18 ? 4 : 3]); }
    for (const s of [-1, 1]) for (let k = 17; k < 23; k++) I.px(Math.round(tip[0] + u[0] * k + s * 2), Math.round(tip[1] + u[1] * k + 1 + s), C('#d2b6b2'));
    out.push(['ap_bolt', I, 1, 20]); }
  // the quake: flags heaved up and broken, three phases
  for (let k = 0; k < 3; k++) { const w = 40, h = 30, I = new Img(w, h);
    for (let j = 0; j < 4; j++) { const cx = 6 + j * 9 + ((k + j) % 2) * 2, ht = 10 + ((j * 7 + k * 5) % 13) + (j === 1 || j === 2 ? 6 : 0), lean = (j - 1.5) * 2 + (k - 1);
      I.poly([[cx - 5, h], [cx + 5, h], [cx + 3 + lean, h - ht], [cx - 2 + lean, h - ht + 2]], (x, y) => tone(St, (x < cx + lean ? 0.62 : 0.38) - (h - y) * -0.004)); I.line(cx - 2 + lean, h - ht + 2, cx + 3 + lean, h - ht, St[6]); }
    for (let i = 0; i < 5; i++) I.rect(4 + ((i * 11 + k * 5) % 32), 4 + ((i * 7 + k * 3) % 12), 2, 2, St[(i + k) % 2 ? 4 : 3]);
    out.push(['ap_rock' + k, I, 20, h]); }
  // a pavise: a tall wooden shield on a prop leg, painted in the city's red with his ring and horns, iron bound
  for (const broken of [0, 1]) { const w = 44, h = 70, I = new Img(w, h);
    I.poly([[30, h], [36, h], [26, 20], [22, 22]], Wd[1]);
    const top = broken ? 30 : 0; I.poly([[4, h - 2], [38, h - 2], [38, 8 + top], [21, top], [4, 8 + top]], (x, y) => (x < 7 || x > 35 || y > h - 6 ? Ir[x < 7 ? 4 : 2] : tone(red, 0.5 - (x - 4) * 0.008 + (y < 14 + top ? 0.1 : 0))));
    if (!broken) markPaint(I, [21, 30], { plate: P2.plate, red: ENV.flame }, 1.3);
    else for (let i = 0; i < 5; i++) I.poly([[6 + i * 7, 8 + top + (i & 1) * 4], [12 + i * 7, 4 + top + ((i + 1) & 1) * 5], [10 + i * 7, 12 + top]], Wd[4]);
    out.push([broken ? 'ap_pavise_broken' : 'ap_pavise', I, 22, h]); }
  // a mark on the flags where the bolts will fall: the red of the wall walk's lanterns caught on the stones
  { const I = new Img(36, 8); I.ellipse(18, 4, 17, 3.6, (x, y) => (bayer(x, y) < 0.55 ? (Math.abs(x + 0.5 - 18) < 8 ? red[5] : red[4]) : 0)); out.push(['ap_mark', I, 18, 6]); }
  // a grille's shadow on the flags under its slot
  for (const k of [0, 1]) { const I = new Img(64, 10); I.ellipse(32, 5, 31, 4.5, (x, y) => (bayer(x, y) < (k ? 0.35 : 0.75) ? INK : 0)); out.push([k ? 'ap_shadow2' : 'ap_shadow', I, 32, 7]); }
  return out;
}

// ---------------------------------------------------------------- the yard (atlas arena_approach)
export function bakeArena() {
  const T = 16, list = [];
  list.push(['sky', sky(256, 420, 11), 128, 420]);
  list.push(['keep', keep(380, 300, 4), 190, 300]);
  // the curtain wall: fifteen tiles of it, its wall walk and battlements at the top, a lantern bracket
  { const w = 240, h = 22 * T + 22, I = new Img(w, h), top = 22;
    battlement(I, 0, w, top, AR.stone);
    ashlar(I, 0, top + 25, w, h, AR.stone, { v: 0.28, bw: 46, course: 22, shade: (x, y) => -((y - top) / h) * 0.1 });
    // a buttress at the joint of each run of wall, stepped back twice, lit down its left face
    ashlar(I, 0, top + 25, 26, h, AR.stone, { v: 0.36, bw: 26, course: 22, seed: 7, shade: (x) => (x < 4 ? 0.1 : x > 21 ? -0.12 : 0) });
    for (const y of [top + 120, top + 240]) { I.rect(0, y, 26, 4, AR.stone[4]); I.rect(0, y + 4, 26, 2, AR.stone[1]); }
    // an arrow loop, and a lantern on a bracket under the wall walk: the walk's red glass
    { const x = 132; I.rect(x - 2, top + 70, 5, 26, C('#04030c')); I.rect(x - 6, top + 80, 13, 4, C('#04030c')); I.rect(x - 2, top + 70, 5, 1, AR.stone[2]); }
    { const x = 70, y = top + 44; I.rect(x - 1, y - 8, 12, 2, AR.iron[2]); I.rect(x + 9, y - 6, 2, 4, AR.iron[2]); I.rect(x + 6, y - 2, 8, 11, AR.iron[1]); I.rect(x + 7, y - 1, 6, 8, P2.red[4]); I.rect(x + 8, y, 3, 4, ENV.flame[3]); }
    out(list, 'wall', I, w / 2, h); }
  // the gallery over the yard, its slot where the teeth hang
  list.push(['gallery', gallery(240, 56), 120, 56]);
  // the gatehouse at the east end: two drum towers and the gate passage between them, arched, its portcullis up in
  // the arch (the doorway in the east wall is the way through)
  { const w = 16 * T, h = 28 * T, I = new Img(w, h), S = AR.stone;
    ashlar(I, 0, 40, w, h, S, { v: 0.38, bw: 28, course: 14, seed: 9, shade: (x) => (x < 30 || x > w - 30 ? -0.08 : 0) });
    battlement(I, 0, w, 40, S);
    // the arch over the passage (at the foot, its right half under the east wall)
    const ax = w - 56, ay = h - 6 * T, aw = 104;
    for (let y = ay - 40; y < h; y++) for (let x = ax - aw / 2; x < ax + aw / 2; x++) { const dx = (x - ax) / (aw / 2), r = y < ay ? Math.hypot(dx, (y - ay) / 40) : Math.abs(dx); if (r < 1) I.px(x, y, r > 0.84 ? S[r > 0.92 ? 5 : 3] : C('#06050e')); }
    for (let x = ax - aw / 2 + 10; x < ax + aw / 2 - 8; x += 12) { I.rect(x, ay - 34, 4, 22, AR.iron[2]); I.rect(x, ay - 34, 1, 22, AR.iron[4]); I.poly([[x, ay - 12], [x + 4, ay - 12], [x + 2, ay - 4]], AR.iron[3]); }
    // the arms over the gate: Velscour's ring and horns, carved and painted
    markPaint(I, [ax, ay - 66], { plate: S, red: P2.red }, 2.4);
    // banners of the city's red down the towers
    for (const bx of [26, w - 140]) { I.rect(bx, 70, 30, 120, P2.red[2]); I.rect(bx, 70, 3, 120, P2.red[4]); I.poly([[bx, 190], [bx + 30, 190], [bx + 15, 204]], P2.red[2]); I.rect(bx - 2, 66, 34, 4, AR.iron[3]); }
    list.push(['gatehouse', I, w / 2, h]); }
  // the west end: the road's last bend comes in through a lower arch in the wall
  { const w = 16 * T, h = 16 * T, I = new Img(w, h), S = AR.stone;
    ashlar(I, 0, 22, w, h, S, { v: 0.34, bw: 26, course: 13, seed: 2 }); battlement(I, 0, w, 22, S);
    const ax = 40, ay = h - 6 * T, aw = 90;
    for (let y = ay - 34; y < h; y++) for (let x = ax - aw / 2; x < ax + aw / 2; x++) { const dx = (x - ax) / (aw / 2), r = y < ay ? Math.hypot(dx, (y - ay) / 34) : Math.abs(dx); if (r < 1) I.px(x, y, r > 0.84 ? S[r > 0.92 ? 5 : 3] : C('#06050e')); }
    list.push(['bend', I, w / 2, h]); }
  return bakeAtlas(list);
}
function out(list, k, I, ox, oy) { list.push([k, I, ox, oy]); }

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = bake(), b = r.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  saveSheets(r.B, process.argv[2] || '/tmp/boss_approach', [['p1', ['idle', 'walk', 'cleave', 'hurt'], 8], ['p1b', ['bash', 'chargeIn', 'charge', 'call', 'shatter'], 8], ['p2', ['idle2', 'walk2', 'cleave2', 'hurt2', 'roar'], 8], ['p2b', ['leap', 'air', 'land', 'death'], 8]], 2);
}

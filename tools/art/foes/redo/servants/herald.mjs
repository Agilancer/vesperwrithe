// The Herald (the Household), remade from scratch on the Household's shared body (_body.mjs). A stout, puffed-up court
// herald with nobody left to announce: a cloth-of-gold cap and its long ostrich plume, white whiskers, a ruddy jowly
// face that blows out round on the blast, an ermine tippet over a gold coat, and over all of it his tabard, quartered
// crimson and gold from the shoulders to a dagged hem. His banner is tied by its top edge to the tube of a long brass
// trumpet and hangs, trails and blows as cloth does (hang() in _body.mjs runs it tick by tick between the keys).
// He stands chest out and leaning back, the trumpet carried upright before him.
import { clip, joint, sculpt, smear, add, mix, dir, ikp, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, figure, neckOf, hang, sheet, surface, swept } from './_body.mjs';
import { LIGHT } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV, PHOBOS: PH, HERO, ARMS } = PAL;
const GOLD = ENV.gold, OCHRE = PH.ochre, RED = PH.blood, HIDE = PH.leather, SKIN = HERO.skin, FUR = ARMS.ivory, BRASS = G.brass, BONE = D.bone, GLOVE = G.linen;
const OCHRE_F = OCHRE.map((_, i) => OCHRE[Math.max(0, i - 1)]), HIDE_F = HIDE.map((_, i) => HIDE[Math.max(0, i - 1)]), GLOVE_F = GLOVE.map((_, i) => GLOVE[Math.max(0, i - 1)]);

// ---------------------------------------------------------------- his head, by hand, at each tilt it is seen at
const HP = { k: HIDE[0], Q: OCHRE[1], q: OCHRE[2], o: OCHRE[3], O: OCHRE[4], Z: OCHRE[5], Y: GOLD[4], y: GOLD[2], S: SKIN[2], L: SKIN[3], D: SKIN[1], d: SKIN[0], c: RED[4], C: RED[5], r: RED[4], w: BONE[5], E: INK, H: FUR[3], h: FUR[2] };
const CAP = `
...kkkkkkkkkk....
..kOOOOOOOZZZkk..
.kOOoOOOoOOOOZZk.
kOooOOooOOOooOOk.
kooqOooqOOoqOook.
kqoqqoqqooqqoqk..
.kkqkYYYYYYYYYYk.
...kkyyyyyyyyyyk.`, UPCAP = `
.......kkkkkk.....
.....kkOOZZZZk....
...kkOOOOOOZZOk...
..kOOOOOOoOOZOk...
.kOOOoOOOoOOOok...
kOOoOOOqOOoqoYYk..
kOOoOoOqooYYYyyk..
kOoqOqoqYYyyykk...
.koqqoYYyyLLLk....
.kkqkkyyhHHHLLk...`;
const face = (cap, rows, piv, tilt) => ({ g: grid(cap + '\n' + rows, HP), piv, tilt });
const HEADS = {
  // level: his eye down his nose at you, the mouth pursed; v: he blinks
  calm: face(CAP, `
...khhSSSLLLLk...
...kHhSShHHHHk...
...khhSSSwEdLLk..
...khHDSSSSSLLLk.
...kHhSCCSSSDLLk.
...khHSCcCSkddk..
...kkhDSSSDSSLk..
...kDDDSSSSDDk...
....kkdDDDDkk....`, [7, 16], 0),
  blink: face(CAP, `
...khhSSSLLLLk...
...kHhSSShHHHk...
...khhSSddddLLk..
...khHDSSSSSLLLk.
...kHhSCCSSSDLLk.
...khHSCcCSkddk..
...kkhDSSSDSSLk..
...kDDDSSSSDDk...
....kkdDDDDkk....`, [7, 16], 0),
  // blowing: the cheek out past the line of the jaw, lit on its crown, the eye screwed shut
  blow: face(CAP, `
...khhSSSSLLLk...
...kHhShHHHHHk...
...khhSSddddLLk..
...khHDCCCCSLLLk.
...kHhCCLLCCkLk..
..kkhHCLCCCcd....
..kDhDCCCCcckk...
...kDDcCCccDk....
....kkkddddk.....`, [7, 16], 0),
  // ... and emptying: the cheek fallen in, one eye open to see how it was taken
  spent: face(CAP, `
...khhSSSLLLLk...
...kHhSShHHHHk...
...khhSSSwEdLLk..
...khHDSSSSSLLLk.
...kHhSCCSSSkLk..
...khHSDCcScd....
...kkhDDcDSSk....
...kDDDSSSSDk....
....kkdDDDDk.....`, [7, 16], 0),
  // thrown back: breathing in, then full to bursting; and struck, crying out
  up: face(UPCAP, `
..k.khhShSwEdLLkk.
....khHSSSSSSDLLLk
....khhSSSSSSDDLk.
....kHhDSCCSkkkk..
.....khHSCcSdLk...
.....kkhDSSDSSk...
......kDDDDDDk....
.......kkkkkk.....`, [9, 17], 20),
  full: face(UPCAP, `
..k.khhShddddLLkk.
....khHSSSSSSDLLLk
....khhSCCCCCDLLk.
....kHhCCLLCCckk..
.....khCLCCCcd....
.....kkCCCCcckk...
......kDcCccDk....
.......kkddkk.....`, [9, 17], 20),
  cry: face(UPCAP, `
..k.khhShddddLLkk.
....khHSSSSSSDLLLk
....khhSSSSSDDDLk.
....kHhDSCCkkkkk..
.....khHSCckrrk...
.....kkhDSSkkkk...
......kDDDDSSk....
.......kkkkkk.....`, [9, 17], 20),
  // pitched forward over a swing or a stumble, and going down
  down: face(`
.....kkkk.........
...kkOOOOkkkk.....
..kOOOOOOOOOOkk...
.kOoOOoOOOOOOZZk..
.kooqOOoOOoOOZZk..
.kqoqqooqoOOOOZk..
..kkYYqooqqoOOOk..
..khyyYYqqooqOOOk.
..khhSyyYYqoqoOok.`, `
..kHhSSLyyYYoqok..
.khhSShHHLyyYYk...
.khHDSSSwHHHyyk...
kkhHSCCSEdHLkk....
kdhHSCcSSSLLLk....
.kDDSSSSDDLLLk....
..kDDSSSkddLk.....
...kDDSSSSSk......
....kkkkkkk.......`, [4, 17], -20),
  fall: face(`
........kkkk.......
......kkOOOOkk.....
.....koOOOOOOOk....
.....kqoOoOOOOOk...
.....kkqooqOOOOOk..
....kkYqqooOoOOOOk.
..kkhhyYYqooqOOOZk.
.khhHhSyyYYqooOOZZk`, `
.khHhSSLLyyYoqoOOZk
kkhhDSShHHyyYooOOk.
kdDSCCSdhHHyYYqok..
kDDSCcSSddLLyyYk...
.kDDSSSSSSSLkkk....
.kkDSSSkkDSLLk.....
...kDSSkrkDLLk.....
....kkSSkkkLk......
......kkkk.kk......`, [2, 12], -50),
  // on his face on the floor, the cap still on
  floor: face(`
...........kkkkk...
.........kkqooOOk..
.........kqqooOOOk.
...kkkkkkyYqoOOOOk.
.kkhHhhHhyYqooOOOk.
kkhHhHhhSyYqqoOOOOk
kdDDSSDSSyYqoOOOOOk`, `
kDDSCCSShyYqqoOOOZk
kDDScCSdHyYqooOOOZk
.kSSDSSdHyYqoOOOZZk
.kDSSDSdSyYqqoOOZZk
..kSkkDSSyYqoOOZZk.
..kkkkDLLyYqooOZk..
.....kLLLkkkkkkk...
......kkk..........`, [0, 7], -90),
};
// where the lips meet the mouthpiece, from the foot of the neck
const LIPS = { calm: [5, -3], blink: [5, -3], blow: [5, -4], spent: [5, -4], up: [4, -4], full: [4, -4], cry: [4, -4], down: [6, -2], fall: [7, 4], floor: [5, 6] };
const turnBy = ([x, y], a) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); return [x * c + y * s, -x * s + y * c]; };   // + : thrown back
// the plume: rooted in the band before his brow, over the crown and down behind; lag bends it (it follows his head)
function plume(L, c, id, lag) {
  const h = HEADS[id], N = add(c.N, c.p.nod || [0, 0]), q = [];
  let p = add(N, turnBy([1, -10], h.tilt)), a = 172 + h.tilt - lag * 0.25;
  for (let i = 0; i <= 8; i++) { q.push(c.P([p[0], Math.min(p[1], -2)])); a += 4 + i * 3 + lag * (0.35 + i * 0.12) * 0.5; if (c.p.flop) a = [126, 118, 104, 90, 76, 66, 62, 76, 88][i]; p = add(p, dir(a), 2.9); }   // (flop: fallen forward over the crown to the floor)
  const w = [1.6, 1.8, 2.4, 4.4, 5.8, 6, 5.4, 4, 2];
  const I = (s, u) => { const e = Math.abs(s); if (e > 0.62 && ((u + (s > 0 ? 1 : 0)) % 4 | 0) === 0) return 0; return e < 0.2 ? FUR[2] : s > 0 ? (e > 0.7 ? FUR[3] : FUR[4]) : e > 0.62 ? FUR[1] : FUR[3]; };
  rib(L, q, w, I);
  const b = c.P(add(N, turnBy([1, -10], h.tilt))).map(R); L.rect(b[0] - 1, b[1] - 1, 3, 3, RED[4]); L.rect(b[0], b[1] - 1, 2, 1, RED[5]);   // the brooch it is pinned with
}
import { ribbon as rib } from '../../../rig.mjs';

// ---------------------------------------------------------------- the trumpet and its banner
const TIE = [9.5, 21.5], LINES = 7;   // the two ties of the banner along the tube, and how many threads it is run on
const tubeOf = (p) => joint(p.nearW || add(neckOf(p, 19).S, p.near), p.ta, 2);
const bellOf = (p) => tubeOf(p).at(28, 0);
const tops = (p) => { const J = tubeOf(p); return Array.from({ length: LINES }, (_, i) => J.at(TIE[0] + ((TIE[1] - TIE[0]) * i) / (LINES - 1), 1)); };
const CROWN = ['g..g..g', 'g.ggg.g', 'ggggggg', 'ggggggg'];
function banner(L, c, thr) {
  const m = thr.length, n = thr[0].length, y0 = thr[0][0][1], y1 = thr[m - 1][0][1], x1 = thr[m - 1][0][0], x0 = thr[0][0][0], steep = Math.min(1, Math.abs(y1 - y0) / 11.6), side = c.p.banSide ?? 1;
  const at = surface(Array.from({ length: n }, (_, k) => thr.map((t) => t[k])));
  const mt = thr[m >> 1], ax = [x1 - x0, y1 - y0], bx = [mt[n - 1][0] - mt[0][0], mt[n - 1][1] - mt[0][1]], open = Math.abs(ax[0] * bx[1] - ax[1] * bx[0]) / 168;   // how far the cloth is spread to view
  // pulled in along an upright tube it hangs in folds: they stand off the tube, the topmost farthest out
  const high = (u) => (y1 < y0 ? u : 1 - u), off = (u, v) => side * steep * steep * 7 * high(u) * Math.min(1, v * 2.4), folds = 1.5 + steep * 0.6;
  const pt = (u, v) => { const q = at(u, v), w = Math.sin((u * folds + v * 0.35 + c.f.j * 0.13) * Math.PI * 2) * (1 - steep) * v * 0.9; return c.P([q[0] + off(u, v) + w, q[1]]); };
  const ink = (u, v) => {
    const dag = 0.86 + 0.14 * Math.abs(((u * 3) % 1) * 2 - 1); if (v > dag) return 0;
    const f = Math.cos((u * folds + v * 0.35 + c.f.j * 0.13) * Math.PI * 2), sh = f > 0.55 ? 1 : f < -0.5 ? -1 : 0;
    if (v < 0.07) return BRASS[2];
    if (v > dag - 0.1 || u < 0.075 || u > 0.925) return GOLD[3 + (sh > 0 ? 1 : sh < 0 ? -1 : 0)];
    const dx = Math.floor((u - 0.5) * 12.6 + 3.5), dy = Math.floor((v - 0.27) * 15.5); if (open > 0.7 && dy >= 0 && dy < 4 && CROWN[dy][dx] === 'g') return GOLD[4 + (sh < 0 ? -1 : 0)];
    return RED[3 + sh];
  };
  sheet(L, pt, ink, { side: steep > 0.5 });
}
function trumpet(L, J, hand) {
  tube(L, [J.at(-7, 0), J.at(23, 0)], 2.2, BRASS, 4);
  { const a = J.at(-7, 0).map(R); L.rect(a[0], a[1] - 1, 1, 3, BRASS[6]); }   // the mouthpiece
  for (const s of [3, 8.6, 22]) { const a = J.at(s, -1.6).map(R), b = J.at(s, 1.6).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[6]); const e = J.at(s + 1, 1.2).map(R); L.px(e[0], e[1], BRASS[2]); }
  sculpt(L, J.pts([[20, -1.2], [24, -2], [27, -3.6], [29, -5.8], [29.6, 0], [29, 5.8], [27, 3.6], [24, 2], [20, 1.2]]), BRASS, { bevel: 1.6, base: 0.7, contrast: 0.7 });
  { const a = J.at(28.8, -5.4).map(R), b = J.at(28.8, 5.4).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[6]); const m0 = J.at(27.4, -3).map(R), m1 = J.at(27.4, 3).map(R); L.line(m0[0], m0[1], m1[0], m1[1], BRASS[3]); }
  if (hand) for (const [s, Gv] of hand) { const h = J.at(s, 0).map(R); L.rect(h[0] - 2, h[1] - 1, 4, 3, Gv[3]); L.rect(h[0] - 1, h[1] - 2, 3, 1, Gv[4]); L.rect(h[0] - 2, h[1] + 1, 4, 1, Gv[2]); }
}

// ---------------------------------------------------------------- the tabard, the tippet, the coat-tail behind him
const lightOn = (b, f) => { const x = f[0] - b[0], y = f[1] - b[1], l = Math.hypot(x, y) || 1; return (x / l) * LIGHT[0] + (y / l) * LIGHT[1]; };   // how far the light favours its front edge
const kneeAt = (p, k) => { const h = add(p.hip, [k ? 1.4 : -0.6, 0.6]); return ikp(h, [p.feet[k * 2], -4 - p.feet[k * 2 + 1]], 13.5, 13.5, -1).mid; };
const FLEUR = ['..g..', '.ggg.', 'ggggg', '.ggg.', '..g..'];
function tabard(L, c) {
  const { p, wT, P } = c, sk = p.skirt || 0, dn = dir(sk), ac = [dn[1], -dn[0]], len = p.hemL ?? 14, hb = wT(-1, -7.4), hf = wT(-1.6, 9), sw = p.swing || 0;
  // its skirt falls from his belly by its own weight, and the thigh he puts forward carries the front of it
  const lead = Math.max(kneeAt(p, 0)[0], kneeAt(p, 1)[0]) + 4.6, floor = (q) => [q[0], Math.min(q[1], -1)];
  let bb = floor(add(add(hb, dn, len), ac, -1 + sw)), ff = floor(add(add(hf, dn, len), ac, 0.6 + sw * 0.7)); if (!sk && lead > ff[0]) ff = [Math.min(lead, ff[0] + 6), ff[1] - (lead - ff[0]) * 0.18];
  const secs = [[wT(17.4, -6), wT(17.6, 5.4)], [wT(11.6, -7.4), wT(11, 7.8)], [wT(5, -7.4), wT(4.6, 9.8)], [hb, hf], [mix(hb, bb, 0.5), add(mix(hf, ff, 0.5), [0.6, 0])], [bb, ff]];
  const rows = secs.map(([b, f], k) => { const x = f[0] - b[0], y = f[1] - b[1], l = Math.hypot(x, y) || 1, d = [-y / l, x / l], sag = [1.2, 2, 2.6, 2.2, 1.6, 1.2][k]; return [0, 0.25, 0.5, 0.75, 1].map((u) => add(mix(b, f, u), d, sag * 4 * u * (1 - u))); });
  const at = surface(rows), li = secs.map(([b, f]) => lightOn(b, f)), VC = 0.5, slit = Math.min(3.2, 0.6 + Math.abs(p.feet[0] - p.feet[2]) * 0.12);
  const ink = (u, v) => {
    const dag = 0.915 + 0.085 * Math.abs(((u * 4 + 0.5) % 1) * 2 - 1); if (v > dag) return 0;
    const us = 0.6 + (v - 0.72) * 0.1; if (v > 0.74 && Math.abs(u - us) * 16 < ((v - 0.74) / 0.26) * slit) return 0;   // split up the side of the leading thigh
    const k = li[Math.min(5, Math.round(v * 5))], cyl = (2 * u - 1) * k * 1.5 - (u < 0.14 ? 0.2 : 0), deep = Math.max(0, v - 0.42) * 1.9, f = Math.cos((u * 2.9 + 0.22 + v * 0.28 + sw * 0.03) * Math.PI * 2) * deep, belly = v > 0.24 && v < 0.5 ? 0.25 * Math.sin(((v - 0.24) / 0.26) * Math.PI) : 0;
    const q = cyl + f + belly, sh = q > 0.52 ? 1 : q < -0.5 ? (q < -1.05 ? -2 : -1) : 0;
    if (v > dag - 0.06 || u > 0.95) return GOLD[Math.max(2, 4 + Math.min(0, sh))]; if (v > dag - 0.095 || u < 0.05 || u > 0.9) return GOLD[Math.max(1, 2 + Math.min(0, sh))];
    const uc = 0.5 + 0.1 * Math.sin(Math.min(1, v * 1.5) * Math.PI), W = (u - uc) * 16.5, H = (v - VC) * 33;
    if (Math.abs(W) < 0.55 || Math.abs(H) < 0.55) return GOLD[3 + (sh > 0 ? 1 : sh < 0 ? -1 : 0)];   // the gold cord between the quarters
    const gold = W < 0 === H < 0;
    if (H > 0) { const dx = Math.floor(W + (gold ? -3.8 : 4.4) + 2.5), dy = Math.floor(H - 4.2); if (dy >= 0 && dy < 5 && dx >= 0 && dx < 5 && FLEUR[dy][dx] === 'g') return gold ? RED[3 + Math.min(0, sh)] : GOLD[3 + Math.max(-1, sh)]; }
    return gold ? OCHRE[Math.max(1, Math.min(5, 3 + sh + (sh >= 0 ? 1 : 0) - (sh > 0 ? 1 : 0)))] : RED[Math.max(1, Math.min(4, 3 + sh))];
  };
  sheet(L, (u, v) => P(at(u, v)), ink, { nu: 80, nv: 140 });
}
// ermine: tufts laid over each other in rows, the hem in soft scallops, the little black tails
const TAILS = [[0.2, 0.62], [0.47, 0.4], [0.72, 0.66]];
function tippet(L, c, u0 = 0, u1 = 1) {
  const { wT, P } = c, secs = [[wT(20.4, -5), wT(20.4, 5.6)], [wT(17.4, -8.6), wT(17, 8)], [wT(12.6, -9.8), wT(12, 9.4)]], li = lightOn(...secs[1]);
  const rows = secs.map(([b, f], k) => { const x = f[0] - b[0], y = f[1] - b[1], l = Math.hypot(x, y) || 1, d = [-y / l, x / l]; return [0, 0.25, 0.5, 0.75, 1].map((u) => add(mix(b, f, u), d, [2, 2.4, 2.6][k] * 4 * u * (1 - u))); });
  const at = surface(rows);
  sheet(L, (u, v) => P(at(u0 + (u1 - u0) * u, v)), (uu, v) => {
    const u = u0 + (u1 - u0) * uu, hem = 0.82 + 0.18 * Math.sin((((u * 5) % 1) + 0) * Math.PI) ** 0.6; if (v > hem) return 0;
    for (const [a, b] of TAILS) if (Math.abs(u - a) * 19 < 0.75 && v > b - 0.11 && v < b + 0.11) return HIDE[0];
    const row = Math.floor(v * 3.4), cell = ((u * 6.2 + (row & 1) * 0.5) % 1), inV = (v * 3.4) % 1, lit = (2 * u - 1) * li;
    const t = (inV > 0.66 && cell > 0.3 ? 2 : cell > 0.78 ? 3 : 4) + (lit < -0.28 ? -1 : 0); return v > hem - 0.1 ? FUR[Math.max(1, t - 1)] : FUR[Math.max(1, Math.min(4, t))];
  }, { nu: 90, nv: 60 });
}
const TAIL = 4;
const tailTops = (p) => { const { at } = neckOf(p, 19); return Array.from({ length: TAIL }, (_, i) => at(12.8, -10 + i * 2)); };
function coatTail(L, c, thr) {
  const at = surface(Array.from({ length: thr[0].length }, (_, k) => thr.map((t, i) => [t[k][0] - (k / thr[0].length) * (2.4 - i * 0.8), t[k][1]])));
  sheet(L, (u, v) => c.P(at(u, v)), (u, v) => (v > 0.89 ? GOLD[v > 0.955 ? 2 : u > 0.3 ? 4 : 3] : OCHRE[u < 0.18 ? 3 : u < 0.5 ? 2 : u < 0.72 ? 1 : 2]), { nu: 40, nv: 90 });
}

const LOOK = {
  torso: 19, sep: HIDE[0], headSep: HIDE[0],
  armN: { coat: OCHRE, cap: OCHRE, cuff: FUR, glove: GLOVE, l1: 10, l2: 10, w: [3.6, 3.2, 2.9, 2.5] },
  armF: { coat: OCHRE_F, cuff: FUR.map((_, i) => FUR[Math.max(0, i - 1)]), glove: GLOVE_F, l1: 10, l2: 10, w: [3.4, 3, 2.8, 2.4] },
  legN: { ramp: HIDE, shoe: HIDE, bend: -1, l: 13.5, crease: false, base: 0.6 },
  legF: { ramp: HIDE_F, shoe: HIDE, bend: -1, l: 13.5, base: 0.5 },
  back(c) { c.st.part((L) => coatTail(L, c, c.p.tailN)); if (c.p.under) c.st.part((L) => { banner(L, c, c.p.banN); trumpet(L, trumpetJ(c)); }, { sep: BRASS[0] }); },
  trunk(L, JT, c) { tabard(L, c); tippet(L, c); },
  head(L, N, c) { const h = HEADS[c.p.hd]; c.st.stamp(L, h.g, h.piv, add(N, c.p.nod || [0, 0])); plume(L, c, c.p.hd, c.p.lag || 0); },
  capOver(L, SN, c) { tippet(L, c, 0, 0.72); },
  nearHand(L, J, c) { if (!c.p.under) { const Jt = trumpetJ(c); banner(L, c, c.p.banN); trumpet(L, Jt, c.p.grip ? [[c.p.grip[1], GLOVE_F], [0, GLOVE]] : [[0, GLOVE]]); } },
};
const trumpetJ = (c) => joint(c.P(c.TN), c.p.ta, 2);

const base = () => ({ hip: [-1, -30], lean: -7, near: [14, 5], ta: 172, far: [4, 14], bendF: 1, bendN: 1, feet: [5, 0, -4, 0], hd: 'calm', nod: [0, 0], swing: 0, turn: 0, ban: 0 });
const STRIDE = 2.25, D_ = { blast: [4, 4, 4, 4, 4, 4, 3, 3, 4, 4, 5, 6, 7, 10], clout: [4, 5, 5, 5, 4, 3, 4, 4, 4, 6], death: [4, 4, 4, 4, 4, 3, 4, 5, 6, 13] };
function poseOf(name, j) {
  const p = base();
  if (name === 'idle') {   // he breathes: the chest up, the elbows out, the trumpet shifted in his grip, a look down his nose
    const b = T([0, 0.4, 1, 1.6, 1.6, 1, 0.4, 0], j); p.hip = [-1, -29 + T([0, 0, 0, -1, -1, 0, 0, 0], j)]; p.lean = -6 - b * 1.6; p.near = [14, 5 - b * 0.7]; p.ta = T([172, 172, 174, 176, 175, 173, 171, 170], j); p.hd = j === 6 ? 'blink' : 'calm'; p.nod = [0, T([0, 0, 0, 0, 1, 1, 0, 0], j)]; p.grip = [180, T([7, 7, 7, 7, 6, 5, 6, 7], j)]; p.swing = T([0, 0, 0.5, 1, 1, 0.5, 0, -0.5], j);
  } else if (name === 'walk') {   // he processes: down on each heel, the shoulders turning against the hips, the belly after them
    const b = T([1, 2, 1, 0, 1, 2, 1, 0], j), tw = T([-1.4, -1, 0, 1, 1.4, 1, 0, -1], j); p.hip = [-1 + T([0, 0, 1, 0, 0, 0, 1, 0], j), -29.6 + b * 0.8]; p.lean = -8 + T([2, 0, -1, 0, 2, 0, -1, 0], j); p.feet = walkFeet(j, STRIDE, 2, -2, 1.8); p.turn = tw; p.near = [14 + tw * 0.8, 5 + T([0, 1, 1, 0, 0, 1, 1, 0], j)]; p.ta = 172 + T([2, 0, -3, -4, -2, 0, 3, 4], j);
    p.far = [3 - tw * 4, 16 - Math.abs(tw)]; p.nod = [0, T([0, 1, 0, 0, 0, 1, 0, 0], j)]; p.swing = T([1.2, 0.4, -0.8, -1.4, -0.6, 0.4, 1, 1.4], j);
  } else if (name === 'blast') {   // the trumpet to his lips, a breath that lifts him off his heels (held, the cheeks filling), and blown level; it kicks
    const k = (v) => T(v, j);
    p.hd = k(['calm', 'up', 'up', 'full', 'full', 'full', 'blow', 'blow', 'blow', 'blow', 'blow', 'spent', 'spent', 'calm']);
    p.ta = k([152, 130, 122, 120, 121, 120, 92, 98, 92, 95, 92, 94, 86, 142]); p.lean = k([-8, -11, -14, -16, -18, -17, 9, 1, 7, 4, 6, 2, 3, -5]);
    p.hip = k([[-1, -29], [-2, -29], [-2, -29.6], [-3, -30], [-3, -30], [-3, -30], [3, -27], [1, -28], [2, -28], [1, -28], [2, -28], [1, -28], [1, -27], [-1, -29]]);
    p.feet = k([[5, 0, -4, 0], [6, 0, -5, 0], [6, 0, -6, 0], [6, 0, -6, 0], [6, 0, -6, 0], [6, 0, -6, 0], [10, 0, -7, 0], [10, 0, -7, 0], [10, 0, -7, 0], [10, 0, -7, 0], [10, 0, -7, 0], [9, 0, -7, 0], [8, 0, -6, 0], [5, 0, -4, 0]]);
    p.mouth = j >= 1 && j <= 12; if (!p.mouth) p.near = j ? [13, 3] : [12, 1]; p.grip = [p.ta, 7]; p.swing = k([0, 0.5, 1, 1.5, 2, 1.6, -3, -1, -2.4, -1.4, -1, 0, 0.6, 0]); p.ban = k([0, 0, 0, 0, 0, 0, 0.8, 0.95, 0.55, 0.65, 0.4, 0.15, 0, 0]);
  } else if (name === 'clout') {   // gripped by its throat and drawn back over his shoulder, his weight on the back foot (held); and swung flat across
    const k = (v) => T(v, j);
    p.ta = k([184, 216, 234, 238, 241, 134, 86, 58, 64, 150]); p.near = k([[12, 0], [0, -13], [-4, -11], [-4, -11], [-5, -11], [9, -14.6], [16, 0], [12, 9], [12, 9], [13, 5]]); p.lean = k([-9, -13, -15, -17, -19, 6, 17, 20, 13, -4]);
    p.hip = k([[-1, -29], [-3, -29], [-4, -28], [-4, -28], [-5, -28], [2, -28], [5, -26], [5, -25], [3, -27], [0, -29]]); p.feet = k([[5, 0, -4, 0], [5, 0, -6, 0], [6, 1, -7, 0], [6, 2, -7, 0], [6, 2, -7, 0], [11, 1, -7, 0], [14, 0, -7, 0], [14, 0, -7, 0], [11, 0, -6, 0], [5, 0, -4, 0]]);
    p.hd = k(['calm', 'full', 'full', 'full', 'full', 'blow', 'down', 'down', 'spent', 'calm']); p.bendN = j >= 1 && j <= 4 ? -1 : 1; p.far = k([[3, 14], [9, 9], [12, 6], [13, 5], [13, 4], [-6, 6], [-9, 2], [-8, 6], [-4, 12], [3, 14]]); p.bendF = j >= 1 && j <= 4 ? -1 : 1; p.swing = k([0, 1, 1.6, 1.6, 2, -2, -3, 1, 1.4, 0.4]); p.banSide = j >= 1 && j <= 4 ? -1 : 1; p.turn = k([0, -1.4, -2, -2, -2, 1, 2, 2, 1, 0]);
  } else if (name === 'hurt') { const k = (v) => T(v, j); p.hip = [-1 - k([3, 4, 2]), -29 + k([0, 1, 0])]; p.lean = k([-16, -21, -12]); p.near = k([[10, 4], [9, 1], [12, 5]]); p.ta = k([184, 194, 178]); p.far = k([[-6, 10], [-10, 6], [-3, 13]]); p.feet = [5 - k([1, 3, 1]), k([2, 0, 0]), -4 - k([2, 4, 1]), 0]; p.hd = k(['cry', 'cry', 'up']); p.swing = k([2.4, 1, -1]); }
  else if (name === 'death') {   // the wind goes out of him: he rocks back, his knees go, and he comes down on his face over his own trumpet
    const k = (v) => T(v, j);
    p.hip = k([[-3, -28], [-1, -26], [2, -21], [4, -16], [5, -13.4], [5, -11], [5, -9], [5, -10], [5, -9], [5, -9]]); p.lean = k([-17, -2, 20, 40, 60, 78, 91, 88, 90, 90]);
    p.hd = k(['cry', 'cry', 'down', 'down', 'fall', 'fall', 'floor', 'floor', 'floor', 'floor']); p.feet = k([[4, 0, -6, 0], [4, 0, -6, 0], [0, 0, -7, 0], [-6, 0, -9, 0], [-9, 0, -12, 0], [-13, 0, -16, 0], [-17, 0, -20, 0], [-17, 1, -20, 0], [-18, 0, -20, 0], [-18, 0, -20, 0]]);
    p.turnN = k([0, 0, -20, -44, -56, -64, -70, -70, -70, -70]); p.turnF = k([0, -10, -30, -50, -60, -66, -70, -70, -70, -70]);
    p.ta = k([184, 160, 132, 112, 100, 94, 90, 90, 90, 90]); p.near = k([[11, 3], [13, 4], [14, 8], [13, 13], [10, 14], [7, 11], [6, 7.6], [6, 8], [6, 7.6], [6, 7.6]]);
    p.far = k([[-7, 6], [6, 9], [11, 10], [12, 14], [12, 14], [15, 10], [17, 8], [17, 8], [17, 8], [17, 8]]); p.swing = k([2, 1, -1, -1, 0, 0, 0, 0, 0, 0]); p.skirt = k([0, 0, 0, -16, -38, -62, -86, -80, -86, -86]); p.hemL = 13; p.under = j >= 5; if (j >= 6) p.flop = 1; if (j >= 6) p.nod = [T([0, 0, 1, 1], j - 6), T([0, -1, 0, 0], j - 6)];
  } else if (name === 'jump') { p.hip = [-1, T([-25, -32, -30], j)]; p.lean = T([6, -8, -2], j); p.feet = T([[5, 0, -4, 0], [3, 5, -3, 3], [6, 2, -4, 6]], j); p.hd = T(['down', 'up', 'calm'], j); p.swing = T([0, -1, 2], j); }
  else if (name === 'land') { p.hip = [-1, T([-24, -27], j)]; p.lean = T([8, -2], j); p.feet = [6, 0, -5, 0]; p.hd = T(['down', 'calm'], j); p.swing = T([-1.5, 1], j); }
  if (p.mouth) p.nearW = add(add(neckOf(p, 19).N, add(LIPS[p.hd], p.nod)), dir(Math.round(p.ta / 2) * 2), 7);
  return p;
}
// every key of a clip at once, with its hung cloth run through it: the banner on the tube, the coat-tail, the plume
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0), blown = (j) => ps[j].ban || 0;
  const ban = hang(ps.map(tops), dur, { n: 6, seg: 2.8, loop, start: loop ? undefined : tops(rest), g: 0.44, drag: 0.8, gap: 2, wind: (j, a, i) => [(name === 'walk' ? -0.03 : 0) + blown(j) * (0.72 + 0.16 * Math.sin(a * 1.9 + j * 2.4)), (name === 'blast' && j === 6 ? -1.1 : -blown(j) * 0.1) * (i / 5)] });
  const tail = hang(ps.map(tailTops), dur, { n: 6, seg: 5.6, loop, start: loop ? undefined : tailTops(rest), g: 0.42, drag: 0.84, gap: 2, wind: () => [name === 'walk' ? -0.05 : 0, 0] });
  let a = 0, v = 0; const xOf = (p) => neckOf(p, 19).N[0] - (HEADS[p.hd].tilt * 0.2), lag = [];
  for (let r = loop ? 4 : 1; r > 0; r--) for (let j = 0; j < n; j++) { const d = Array.isArray(dur) ? dur[j] : dur, dx = xOf(ps[j]) - xOf(j ? ps[j - 1] : loop ? ps[n - 1] : rest); v += dx * 1.1; for (let t = 0; t < d; t++) { v += -a * 0.05; v *= 0.86; a += v * 0.5; if (t === d >> 1) lag[j] = Math.max(-16, Math.min(18, a * 1.4)); } }
  ps.forEach((p, j) => { p.banN = ban[j]; p.tailN = tail[j]; p.lag = lag[j]; });
  return ps;
}
function paint(st, f, p, ps) {
  const c = figure(st, f, p, LOOK), { P } = st, J = tubeOf(p), at = (s) => J.at(s, 0);
  if (f.live) {   // the bell's own path, from the key before to this one
    const path = swept(bellOf, ps[f.j - 1], p, f.j === 5 ? 0.35 : 0.1, 12); st.under((L) => smear(L, path.map(P), 6.5, [BRASS[3], BRASS[4], BRASS[5], BRASS[6]], { side: 1, hard: true }));
    st.hit(at(3), at(24), 6);
  }
  st.aim(at(30));
  return st.done({ keep: (x) => x === HP.w || x === HP.E });
}
// the blast: three bars of noise, swelling as it goes
function blastShot(v) {
  const im = new Img(22, 46), cy = 23;
  for (let k = 0; k < 3; k++) { const x0 = 2 + k * 6, h = 8 + k * 5 + v * 3, c = [BONE[5], BRASS[6], BRASS[5]][(k + v) % 3]; for (let y = -h; y <= h; y++) { const x = x0 + Math.round(4 * (1 - (y * y) / (h * h))); im.rect(x, cy + y, 2, 1, c); } }
  im.outline(INK); return { img: im, ox: 11, oy: cy };
}
export function bakeKind() {
  const make = (name, n, dur, o = {}) => { const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  return {
    clips: {
      idle: make('idle', 8, 7, { loop: true }),
      walk: make('walk', 8, 6, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      blast: make('blast', 14, D_.blast, { ev: { 6: 'blast' } }),
      clout: make('clout', 10, D_.clout, { live: [5, 6] }),
      hurt: make('hurt', 3, [3, 6, 6]),
      death: make('death', 10, D_.death),
    },
    shots: { blast: [0, 1, 2, 3].map(blastShot) },
  };
}

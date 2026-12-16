// The Storm Herald (kind `stormherald`, atlas foe_sky) on the plate rig (tools/art/foes/_plate.mjs), with a body of his
// own: no knight. The storm's crier on the ramparts and in the observatory: a lean, hard-faced man in a slate-grey cowl
// and cloak, the cowl's mantle over his shoulders, the storm's pale bolt as its clasp, an indigo tabard, a black belt
// and soft boots. He carries a tall iron rod with an iron collar and a tuning fork's two tines at its head, taller
// than he is, its foot planted as he walks. He keeps away from Straker behind it; to call the storm he swings it up high over his head (his
// face always clear of it: the arm goes up behind the cowl), throws his free hand out at the place he means, and the
// lightning walks along the floor to it, bolt after bolt, the fork crackling at each and the charged air lifting his
// hem, his cloak and the hair at the cowl's edge. He dies by his own rod: the last bolt comes down into the fork, he
// goes rigid with it, smoking, the rod gets away from him and he topples forward like a felled post, face down on the
// flags with his hand out ahead of him and the smoke going up off his back.
// Frame counts, timings and the clips' own fields (hit, at, speed) are the old ones (src/foes/sky.js reads them); each
// clip's `meta` carries them in the sky family's form (tools/art/foes/_plated.mjs bakePlatedAs). `at` is the fork's
// head, where the crackle sits.
import { plateRig, ENV, HERO, f, add, sub, len, dir, perp, lerp, clamp, local, px, unit, bayer, dot2, neg, L2, VOID, snapU, shear } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { grid } from '../px.mjs';
import { FOES_ELEMENTS as E } from '../palette.mjs';

const SM = E.storm, BO = E.bolt, WO = E.wolf, SK = HERO.skin, LE = HERO.leather, IR = ENV.iron;
const M = [SM[0], SM[0], SM[1], SM[2], SM[3], SM[4], SM[5]];
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));

// ---- the head in its cowl, facing forward (right): the cowl's crown lit along its top and front, its peak drawn
// forward over the brow, the face set back in its shadow: a deep eye under the peak, a lit cheekbone over a hollow
// cheek, a long straight nose, a hard mouth, a narrow stubbled jaw. 2-6 the cowl (dark to lit), k its inside; a b c
// skin (shadow to lit), d its darkest, e the eye, s the stubble
const HEAD = { at: [4, 12], shear: 0.12, g: [
  '.....23344...',
  '...23344555..',
  '..233445555..',
  '.2334455565..',
  '.233445kkk5..',
  '2334455kddc..',
  '2334455kWebc.',
  '233445kacccL.',
  '233445kabuv..',
  '123345kuvcd..',
  '12234ksuuv...',
  '.12234kssu...',
  '.1223344k....',
  '..1122334....',
  '...111222....'] };
const HPAL = { a: SK[1], b: SK[2], c: SK[3], d: SK[0], e: VOID, W: HERO.shirt[3], L: SK[4], u: HERO.stubble[0], v: HERO.stubble[2], s: WO[2], k: VOID, h: WO[3], H: WO[4] };
// shouting the storm on: the mouth open
const SHOUT = (r, i) => (i === 9 ? '123345kabkd..' : i === 10 ? '12234ksabd...' : r);
const headOf = (mods) => ({ ...HEAD, g: HEAD.g.map((r, i) => mods.reduce((s, m) => m(s, i), r)) });

// ---- lean hands at eight angles (as the rig's gauntlets are): 1 the shadow, 4 the lit knuckle
const HANDS = {
  grip: { r: ['2344.', '23443', '12332', '.12..'], dr: ['23...', '2344.', '.2343', '..12.'], d: ['233', '234', '233', '.2.'] },
  open: { r: ['2344..', '234434', '123332', '.1....'], dr: ['23....', '2344..', '.23443', '..1.32'], d: ['233', '234', '2.3', '2.3'] },
  point: { r: ['2344...', '2343444', '12332..', '.1.....'], dr: ['23.....', '2344...', '.2343..', '..12.4.', '......4'], d: ['233', '234', '233', '.3.', '.3.'] },
  claw: { r: ['2344..', '2343.4', '12.3..', '.1..2.'], dr: ['23....', '2344..', '.23.4.', '..1..3'], d: ['233', '2.4', '2.3', '1.2'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.grip, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), SK[clamp(i - 1 - (far ? 1 : 0), 0, 3)]]))), r = { img, c: [Math.floor(img.w / 2), Math.floor(img.h / 2)] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'grip', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

// ---- the arms: a close sleeve of the cloak, a dark cuff at the wrist, a lean wrist and the hand. p.under: the near arm
// goes up behind the cowl (drawn in the crest hook, under the head), and the rod with it
function arm(L, T, a, g, far, o) {
  if (!far && o.p && o.p.under && !o.crest) return;
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), lf = len(sub(hd, el));
  const cuff = add(el, uf, Math.max(2.5, lf - 2.6));
  { const n = lit(perp(uf)), l = len(sub(hd, cuff)); if (l > 0.3) local(L, cuff, uf, n, l + 2, (aa, bb) => (aa < -0.5 || aa > l - 0.6 || Math.abs(bb) > 1.0 ? 0 : col(SK, bb > 0.2 ? 2 : 1, far))); }
  hand(L, hd, uf, o.hand, far);
  const sleeve = (p0, p1, w0, w1, end) => {
    const u = unit(p0, p1), fr = lit(perp(u)), l = len(sub(p1, p0));
    R.piece(L, p0, p1, fr, (t) => { const w = lerp(w0, w1, t); return [w / 2, -w / 2]; }, { far, a0: -1, a1: end ? 0.3 : 1.2, extra: (aa, b, t, dl, dd) => {
      if (end && aa > l - 1.4) return col(SM, dl < 1 ? 2 : 1, far);                    // the cuff, dark
      if (dl < 1) return col(SM, 4, far);
      if (dd < 1.1) return col(SM, 1, far);
      if (dd < 2.2) return col(SM, 2, far);
      return col(SM, 3, far);
    } });
  };
  sleeve(sh, el, 4.8, 4.4, false);
  sleeve(add(el, ua, -0.8), cuff, 4.4, 4.0, true);
}

// ---- the legs: under the robe only the shins in dark hose and soft black boots
const BOOT = {
  flat: { at: [2, 1], g: ['.34.....', '.234....', '.2344...', '1234444.', '.111111.'] },
  tip: { at: [2, 1], g: ['.34....', '.234...', '.12344.', '..12344', '...1112'] },
  heel: { at: [2, 1], g: ['.34...4', '.23444.', '.2344..', '1223...', '.11....'] },
  up: { at: [2, 3], g: ['....4.', '...434', '..2343', '.12343', '.1234.', '..12..'] },
  // lying face down: the toes in the floor, the sole turned back to the left
  down: { at: [3, 0], g: ['.2344', '12344', '12343', '1234.', '1123.', '.12..'] },
};
const BI = {}; const bootImg = (key, far) => BI[key + far] || (BI[key + far] = grid(BOOT[key].g, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), LE[clamp(i - (far ? 1 : 0), 0, 4)]]))));
function leg(L, T, g, lg, far) {
  const kn = T(lg.knee), an = T(lg.ankle), n = lit(perp(unit(kn, an))), l = len(sub(an, kn));
  local(L, kn, unit(kn, an), n, l + 3, (aa, bb) => (aa < -0.5 || aa > l + 0.5 || Math.abs(bb) > 1.3 ? 0 : col(WO, bb > 0.4 ? 3 : 2, far)));
  const key = lg.pitch > 60 ? 'up' : lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (the rig's units: up the spine 0-18, forward / back): a lean chest, the cowl's mantle making
// the shoulders square
const prof = {
  front: (u) => (u < 4 ? 4.2 : u < 10 ? lerp(4.2, 4.4, (u - 4) / 6) : u < 13.4 ? lerp(4.4, 5.0, (u - 10) / 3.4) : u < 16.4 ? lerp(5.2, 4.6, (u - 13.4) / 3) : lerp(4.6, 2.8, (u - 16.4) / 2)),
  back: (u) => (u < 4 ? -4.4 : u < 11 ? lerp(-4.4, -4.6, (u - 4) / 7) : u < 13.4 ? lerp(-4.6, -5.6, (u - 11) / 2.4) : u < 16 ? lerp(-5.8, -5.0, (u - 13.4) / 2.6) : lerp(-5.0, -3.6, (u - 16) / 2.4)),
};
// the clasp of his cloak at the throat: the storm's bolt, in its own pale light (2 its body, 3 its lit edge)
const CLASP = grid(['..3', '.32', '332', '23.', '2..'], { 2: BO[1], 3: BO[2] });

const R = plateRig({
  M, k: 1, wide: 1, chest: 1, pauldron: 0, neck: 0.4, shN: -2.0, shF: 1.8, rim: 4,
  B: { T: 14, UA: 7.6, FA: 7.2, TH: 11.2, SH: 10.8, ANK: 2.4 },
  helm: { ...HEAD, pal: HPAL }, prof, arm, leg, hand,
  stand: { hip: [0, 22], lean: 3, curl: 2, anT: [8.7, 23.7], w: 160, gp: 25, afT: [-1, 18], hn: 'grip', hf: 'open', fn: [4, 0, 0], ff: [-4, 0, 0] },
  wlen: 30,
  springs: { rb: ['hip', 0.08, 0.24, 1.0, 0.4], cb: ['neck', 0.07, 0.22, 1.3, 0.5] },
  weapon: (L, h, u, p) => { if (!p.under) rod(L, h, u, p); },
  torso: ({ u, v, df, db }) => {
    // the cowl's mantle over the shoulders: lit along its top and front, its lower edge dark
    if (u > 13.0) { if (u < 13.8) return SM[db < 1 ? 0 : 1]; return SM[db < 1 ? 1 : df < 1 ? 5 : df < 2.6 ? 4 : db < 2.4 ? 2 : 3]; }
    // the black belt, an iron buckle at the front
    if (u > 3.0 && u < 4.2) return df < 1.8 ? (u > 3.6 ? IR[5] : IR[3]) : LE[db < 1 ? 0 : u > 3.6 ? 2 : 1];
    // the tabard over the front of the chest: deep indigo, lit along its front edge, its border dark
    if (v > -0.6) { if (v < 0.2) return SM[1]; return df < 1 ? SM[1] : BO[0]; }
    // the robe at the side and the back
    return SM[db < 1 ? 1 : db < 2.4 ? 2 : 3];
  },
  skirt: (L, { T, g, p }) => robe(L, T, g, p),
  back: (L, ctx) => { cape(L, ctx); if (ctx.p.rodAt && !ctx.p.rodFront) loose(L, ctx.T, ctx.p); },
  over: (L, { T, g, p }) => { if (Math.abs(p.lean) < 30) { const c = T(g.at(10.6, 2.8)); L.blit(CLASP, Math.round(c[0] - 1), Math.round(c[1] - 2)); } },
  front: (L, { T, p }) => { if (p.rodAt && p.rodFront) loose(L, T, p); },
  crest: (L, { T, g, p }) => { if (p.under) { rod(L, T(g.armN.hand), g.wu, p); arm(L, T, g.armN, g, false, { hand: p.hn, p, crest: true }); } },
  glow: (L, ctx) => light(L, ctx),
});
const { P, solve } = R;

// the head's states: level, nodding, thrown back; shouting; the hair lifting in the charged air; lying face down
for (const [key, mods] of [['', []], ['o', [SHOUT]]]) {
  const h0 = headOf(mods);
  Object.assign(R.HELMS, { [key + 'level']: h0, [key + 'nod']: shear(h0, 0.14), [key + 'back']: shear(h0, -0.14) });
}
// face down: the cowl lying along the floor like a teardrop, its round crown ahead (right), its peak trailing back over
// his shoulders; one fold creased across it, the dark rim of its opening on the floor, and in it a sliver of the
// stubbled jaw and cheek
R.HELMS.lie = { at: [4, 3], g: [
  '..........23455..',
  '.......223344556.',
  '....223332444565.',
  '..12233324445565.',
  '.1223332334445554',
  '11222233333444443',
  '.1111222222333321',
  '..11111kkkkksabk.'] };
const hk = (m, tilt) => (m || '') + (tilt || 'level');

// ---- the rod: black iron, 2 px, a shod foot, a leather grip; at its head an iron collar, and over it the fork: two
// straight tines of one length standing apart, open at the top like a tuning fork's. Drawn from the fist: gp is how far
// up the rod from its foot the fist holds it, LR the rod's length from its foot to its head (the point between the
// tines near their tips, where the crackle sits). p.spread: the tines' distance from the rod's line (2.5; a rod lying on
// the floor has its fork rolled flat, the tines one behind the other)
const LR = 54, CL = LR - 7;
function rod(L, h, u, p) {
  const gp = p.gp ?? 25, a = add(h, u, -gp), ln = lit(perp(u)), sp = p.spread ?? 2.5;
  // each tine ends where its tip stands level with the other's on screen while the rod is up (a leaning rod would
  // otherwise drop one tip below the other)
  const lv = Math.abs(u[1]) > 0.7 ? clamp(ln[1] * sp / Math.abs(u[1]), -1, 1) : 0;
  local(L, a, u, ln, LR + 6, (aa, bb) => {
    if (aa < 0 || aa > LR + 2.2) return 0;
    if (aa < CL) {
      if (Math.abs(bb) > 1.05) return 0;
      if (aa < 2.2) return IR[bb > 0.2 ? 5 : 3];                                   // the shod foot
      if (aa > gp - 4.5 && aa < gp + 2.5) return LE[bb > 0.2 ? 3 : 1];            // the grip, under the fist
      return IR[bb > 0.25 ? 4 : bb > -0.45 ? 3 : 2];
    }
    if (aa < CL + 2) return Math.abs(bb) > Math.max(2.3, sp + 0.6) ? 0 : IR[aa > CL + 1 ? (bb > 0 ? 5 : 4) : 2];   // the collar
    // the tines: straight up from the collar, each one pixel, catching the light, their tips brighter
    for (const s of [-1, 1]) { const end = LR + 1.2 + s * lv; if (aa <= end && Math.abs(bb - s * sp) < 0.52) return IR[aa > end - 1.6 ? 5 : 4]; }
    return 0;
  });
}
const headOfRod = (h, u, gp) => add(h, u, LR - gp);
// the rod loose: in the air and falling, or lying; p.rodAt [x, h, angle] where its foot is; p.rodSp its fork's spread
function loose(L, T, p) { const [x, h, w] = p.rodAt, u = snapU(dir(w)); rod(L, add(T([x, -h]), u, 25), u, { gp: 25, spread: p.rodSp ?? 2.5 }); }

// ---- the robe below the waist, laid along the body's own axis (from the waist to the feet), so it hangs when he
// stands and lies along the floor when he lies: it falls straight, pushed out round each knee and shin, swings a beat
// behind him (p.rb), lifts over a foot that leaves the floor, and in the charged air (p.chg) its hem stands out and
// ripples; the tabard hangs down its front to the knee
function robe(L, T, g, p) {
  const W = g.at(2.4), fm = [(g.legN.ankle[0] + g.legF.ankle[0]) / 2, (g.legN.ankle[1] + g.legF.ankle[1]) / 2];
  const ax = unit(W, fm), cr0 = perp(ax), cr = dot2(cr0, g.f1) >= 0 ? cr0 : neg(cr0);
  const Lh = dot2(sub(fm, W), ax) + (p.hemOff ?? 0.6), sw = clamp(p.rb || 0, -6, 8) * 0.6, chg = p.chg || 0, ph = p.ph || 0;
  const toL = (q) => { const d = sub(q, W); return [dot2(d, ax), dot2(d, cr)]; };
  const segs = [g.legN, g.legF].map((lg) => [toL(lg.root), toL(lg.knee), toL(lg.ankle), lg]);
  const reach = (t) => { let lo = null, hi = null; for (const [r, k, a] of segs) for (const [p0, p1] of [[r, k], [k, a]]) { const t0 = Math.min(p0[0], p1[0]), t1 = Math.max(p0[0], p1[0]); if (t < t0 || t > t1 || t1 - t0 < 0.01) continue; const v = lerp(p0[1], p1[1], (t - p0[0]) / (p1[0] - p0[0])); lo = lo === null ? v : Math.min(lo, v); hi = hi === null ? v : Math.max(hi, v); } return [lo, hi]; };
  const edge = (t) => { const tt = clamp(t / Lh), e = tt ** 1.3; let sf = 3.8 + 1.8 * e - sw * e + chg * e * 1.5, sb = -4.2 - 2.6 * e - sw * e * 1.3 - chg * e * 3; const [lo, hi] = reach(t); if (hi !== null) { sf = Math.max(sf, hi + 3.2); sb = Math.min(sb, lo - 3.2); } return [sb, sf, tt]; };
  const lifted = segs.map(([, , a, lg]) => [a[1], Math.max(0, -lg.ankle[1] - 2.6) * 0.8]);
  const hemAt = (s, sb, sf) => { let h = Lh; for (const [sa, lf] of lifted) if (lf > 0.2) h = Math.min(h, Lh - lf * clamp(1 - Math.abs(s - sa) / 7)); if (chg) h -= chg * (1.2 + 1.2 * Math.sin(s * 0.9 + ph * 6.3)) * clamp((s - sb) / Math.max(1, sf - sb) < 0.5 ? 1 : 0.6); if (p.hemT) h -= p.hemT * clamp((sf - s) / Math.max(1, sf - sb)) + Math.sin(s * 1.2) * 0.6; return h; };
  local(L, T(W), ax, cr, Lh + 16, (t, sv) => {
    if (t < 0) return 0; const [sb, sf, tt] = edge(t); if (sv < sb || sv > sf) return 0;
    const up = hemAt(sv, sb, sf) - t; if (up < 0) return 0;
    const dfp = sf - sv, dbp = sv - sb, wv = sf - sb, q = dbp / wv;
    // the tabard down the front, to the knee, its own lit edge; dark where it hangs off the robe
    if (tt < 0.56 && dfp < 3.6 && !(tt > 0.5 && dfp > 2.4)) return dfp < 0.8 || dfp > 2.8 ? SM[1] : BO[0];
    if (up < 1.2) return SM[dfp < 2 ? 2 : 1];                                         // the hem, heavy and dark
    // its lit front edge catches the light over the knee only, and goes to the mid tone down the shin, where the rod runs
    let base = dbp < 1.1 ? 1 : dbp < 2.2 ? 2 : dfp < 1 ? (tt < 0.72 ? 4 : 3) : dfp < 3.2 ? 3 : 2;
    const fq = 0.42, d = (q - fq) * wv, w = 0.35 + tt * 0.7;                          // one fold down the robe
    if (tt > 0.2 && d > -w && d < w && base >= 2) base = 1;
    else if (tt > 0.25 && d >= w && d < w + 1 && base >= 2) base = 3;
    return SM[base];
  });
}

// ---- the cloak behind him, hung from the mantle down his back to the calf: it swings a beat behind him (p.cb), and in
// the charged air (p.chg) it stands out behind and its tail lifts and ripples (p.capeK scales its swing, p.capeW
// its flare, p.capeR ripples its edge). Lit along its outer edge where it turns
// up to the light, dark against his back
function cape(L, { T, g, p }) {
  const A = g.at(15.6, -2.4), fm = [(g.legN.ankle[0] + g.legF.ankle[0]) / 2, (g.legN.ankle[1] + g.legF.ankle[1]) / 2];
  const ax = unit(A, fm), cr0 = perp(ax), cr = dot2(cr0, g.f1) >= 0 ? cr0 : neg(cr0), chg = p.chg || 0, ph = p.ph || 0;
  const Lc = dot2(sub(fm, A), ax) * 0.82 - chg * 4, sw = clamp(p.cb || 0, -6, 8) * 0.7 * (p.capeK ?? 1) + chg * 3;
  local(L, T(A), ax, cr, Lc + 18, (t, sv) => {
    if (t < -0.5) return 0; const tt = clamp(t / Lc), e = tt ** 1.15;
    const rip = chg * 1.2 + (p.capeR || 0), sb = -2.6 - 4.6 * e * (p.capeW ?? 1) - sw * e - (rip ? Math.sin(tt * 5 + ph * 6.3) * rip * e : 0), sf = 2;
    if (sv < sb || sv > sf) return 0;
    const hem = Lc + Math.sin(sv * 0.8 + ph * 6.3) * (0.6 + chg) - (sv < sb + 2 ? chg * 2 : 0) - (p.hemT ? p.hemT * clamp((sf - sv) / Math.max(1, sf - sb)) : 0); if (t > hem) return 0;
    const dbp = sv - sb;
    if (t > hem - 1) return SM[1];
    return SM[dbp < 1 ? 3 : dbp < 2.2 ? 2 : 1];
  });
}

// ---- light that is not drawn round: the crackle at the fork's head (p.ck 0-1), the bolt that comes down into it as
// he dies (p.struck), the smoke going up off him (p.smoke)
const jag = (a, b, seed, amp) => { const pts = [a], n = Math.max(2, Math.round(len(sub(b, a)) / 3.2)), nn = perp(unit(a, b)); for (let i = 1; i < n; i++) { const t = i / n, s = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; pts.push(add(add(a, sub(b, a), t), nn, ((s - Math.floor(s)) * 2 - 1) * amp)); } pts.push(b); return pts; };
function zig(L, pts, core, edge) {
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = len(sub(b, a)), u = unit(a, b);
    for (let t = 0; t <= l; t += 0.4) { const q = add(a, u, t); px(L, q[0], q[1], core); if (edge) { px(L, q[0] + 1, q[1], edge); px(L, q[0] - 1, q[1], edge); } } }
}
// a crackle's arc, one pixel wide, through its kinks; k(i, n) its tone along it
function arc(L, pts, k) {
  const out = []; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.round(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))));
    for (let j = i ? 1 : 0; j <= n; j++) { const q = [Math.round(a[0] + ((b[0] - a[0]) * j) / n), Math.round(a[1] + ((b[1] - a[1]) * j) / n)]; const l = out[out.length - 1]; if (!l || l[0] !== q[0] || l[1] !== q[1]) out.push(q); } }
  out.forEach((q, i) => L.px(q[0], q[1], k(i, out.length)));
}
// the arcs of each bolt frame, in the fork's own frame: [along the rod from its head, across it] (the tines at +-2.5,
// their tips at +1.2). Each a different shape: one leaping between the tines, one or two jumping off the tips
const ARCS = {
  4: [[[0, -2], [1.6, -0.8], [0.4, 0.6], [1.4, 2]], [[1.2, -2.5], [2.8, -3.6], [3.8, -2.8], [5.4, -4]], [[1.2, 2.5], [2.4, 3.8], [3.4, 3.4], [4.6, 5]]],
  6: [[[-0.6, -2], [0.6, -0.6], [-0.4, 0.8], [0.8, 2]], [[1.2, 2.5], [2.8, 3.2], [3.6, 4.6], [5.4, 5]]],
  8: [[[0.6, -2], [-0.4, -0.6], [1.4, 0.6], [0.4, 2]], [[1.2, -2.5], [2.4, -3.8], [3.6, -3.2], [4.8, -4.4]], [[1.2, 2.5], [2.8, 2], [3.8, 3.2], [5, 2.8]]],
  9: [[[0, -2], [1.4, -0.6], [0.2, 0.8], [1.2, 2]], [[1.2, -2.5], [2.6, -3.8], [3.6, -3], [4.8, -4.2]], [[1.2, 2.5], [2.8, 3.6], [3.6, 3.2], [4.8, 4.6]]],
};
function light(L0, { F, T, g, p }) {
  const L = { px: (x, y, k) => { if (!F.img.a(Math.floor(x), Math.floor(y))) L0.px(Math.floor(x), Math.floor(y), k); } };
  const held = p.wn !== null && (p.ck || p.struck);
  if (held) {
    const hd = headOfRod(T(g.armN.hand), g.wu, p.gp ?? 25), u = g.wu, n0 = perp(u), n = n0[0] >= 0 ? n0 : neg(n0), ck = p.ck || 1;
    const W = ([s, c]) => add(add(hd, u, s), n, c);
    if (ck >= 1) {
      // the arcs, every one a connected zig-zag, no loose pixel: a near-white core leaping between the tines (two
      // pixels deep at its middle), and off the tips the two blues, darkening to their ends
      const set = ARCS[p.seed] || ARCS[4];
      set.forEach((pts, j) => arc(L0, pts.map(W), j === 0 ? (i, m) => (i > 0 && i < m - 1 ? BO[2] : BO[1]) : (i, m) => (i < m - 1 ? BO[1] : BO[0])));
      arc(L0, set[0].slice(1, 3).map((q) => W([q[0] + 1, q[1]])), () => BO[2]);
    } else {
      // kindling: a spark off one tip, two or three pixels, no more
      const sg = (p.seed || 1) % 2 ? -1 : 1;
      arc(L0, [W([1.2, sg * 2.5]), W([2.6, sg * 3.3]), W([3.4, sg * 2.7])].slice(0, ck > 0.4 ? 3 : 2), (i) => (i ? BO[0] : BO[1]));
    }
    if (p.struck) { const sky = add(hd, [((p.seed || 1) % 3) - 1, -34]); zig(L0, jag(sky, hd, 7 + (p.seed || 1), 2.6), BO[2], BO[1]); }
  }
  if (p.smoke) { const { t, at } = p.smoke;
    for (const [i, [u0, v0]] of at.entries()) { const q = T(g.at(u0, v0)), h = lerp(9, 18, t) - i * 3;
      for (let y = 0; y < h; y++) { const fade = y / h, cx = Math.sin(y * 0.38 + t * 5 + i * 2.2) * 1.8 * fade, w = 0.8 + Math.sin(fade * Math.PI) * 1.4;
        for (let x = -3; x <= 3; x++) { const d = Math.abs(x - cx); if (d > w) continue; if (bayer(x + 12 + i, y + 7) < (fade - 0.25) * 1.5 + t * 0.25 + (d > w - 0.8 ? 0.35 : 0)) continue;
          L.px(Math.floor(q[0]) + x, Math.floor(q[1]) - 2 - y, SM[fade < 0.3 && d < w - 0.6 ? 3 : 2]); } } } }
}

// where the fist must be for the fork's head to stand at `at` [x, -h], the rod at angle w held gp from its foot
const hold = (x, h, w = 160, gp = 25) => { const u = snapU(dir(w)), q = add([x, -h], u, gp); return [q[0], -q[1]]; };
const fistFor = (at, w, gp) => { const u = snapU(dir(w)), q = add([at[0], at[1]], u, -(LR - gp)); return [q[0], -q[1]]; };

function anims() {
  // idle: upright behind the rod, its foot planted beside his front boot; he draws a breath and lets it go, his free
  // hand closing at his side; a spark creeps in the fork
  const idle = { loop: true, meta: {}, frames: [
    f(18, P({ helm: hk('', 'level') })),
    f(14, P({ hip: [0, 22.4], afT: [-1, 18.5], hf: 'grip', ck: 0.25, seed: 2, helm: hk('', 'level') })),
    f(18, P({ hip: [0, 22.6], curl: 3, afT: [-1.5, 19], hf: 'grip', helm: hk('', 'level') })),
    f(14, P({ hip: [0, 22.2], afT: [-1, 18.4], helm: hk('', 'level') })),
  ] };
  // move: a slow, measured walk, each foot planted six frames of eight and lifted clear for two; the rod's foot planted
  // with the far foot and carried forward with the near one, held upright at his front
  const A = 0.188 * 8, W = { adv: A, x0: 4, n: 8, pl: 6, lift: [3.6, 3.4] };
  const bob = [0, -0.6, 0, 0, 0, -0.6, 0, 0];
  const sx = (i) => { const j = ((i % 8) + 8) % 8; return j < 2 ? 2.3 - A * j : 2.3 - A + (A * (j - 1)) / 7; };
  const sy = (i) => { const j = ((i % 8) + 8) % 8; return j < 2 ? 0 : 1.4; };
  const move = { loop: true, meta: { speed: 0.188 }, frames: Array.from({ length: 8 }, (_, i) => f(8, P({ hip: [0, 22 + bob[i]], lean: 5,
    fn: R.stepFoot(i, W), ff: R.stepFoot(i + 4, W), anT: hold(sx(i + 4), sy(i + 4), 160, 26), gp: 26, afT: [-2 + Math.sin((i / 8) * Math.PI * 2) * 1.5, 18], hf: 'grip', helm: hk('', 'level') }), { adv: A })) };
  // attack: he plants his feet and draws the rod up off the floor (f0); swings it up behind him and over, the arm going
  // up behind the cowl, the fork high and back over his head and kindling, his free fist at his chest (the tell, f1);
  // at the top (f2); he throws his free hand out at the place he means and shouts, and the first bolt falls (f3, hit);
  // the fork crackles on through the second and the third, his hand pointing on along the floor after them (f4-f7);
  // and he brings the rod down and plants it again, the front foot lifting and setting down (f8, f9). The charged air
  // lifts his hem and his cloak
  const up = { under: true, w: 160, gp: 26, hn: 'grip', curl: -2 }, cast = (at) => fistFor(at, 160, 26);
  const attack = { loop: false, meta: { hit: [3, 5, 7], at: [[1, -74], [3, -74], [3, -74]] }, frames: [
    f(10, P({ hip: [0, 21.5], lean: 6, anT: hold(3.5, 5, 160, 21), gp: 21, afT: [2, 19], hf: 'grip', ck: 0.2, seed: 1, helm: hk('', 'nod'), fn: [6, 3, -10], ff: [-4, 0, 0] })),
    f(12, P({ ...up, hip: [-1, 22], lean: -3, anT: cast([-3, -68]), afT: [7, 26], hf: 'claw', ck: 0.5, seed: 2, chg: 0.4, ph: 0.1, helm: hk('', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(10, P({ ...up, hip: [-1, 22], lean: -3, anT: cast([0, -72]), afT: [10, 28], hf: 'open', ck: 0.6, seed: 3, chg: 0.7, ph: 0.3, helm: hk('', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(8, P({ ...up, hip: [0, 22], lean: 0, anT: cast([1, -74]), afT: [14.5, 32], hf: 'point', ck: 1, seed: 4, chg: 1, ph: 0.5, helm: hk('o', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(4, P({ ...up, hip: [0, 22], lean: 0, anT: cast([2, -73]), afT: [14.5, 32.5], hf: 'point', ck: 0.5, seed: 5, chg: 0.8, ph: 0.65, helm: hk('', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(8, P({ ...up, hip: [0, 22], lean: 1, anT: cast([3, -74]), afT: [14.5, 33], hf: 'point', ck: 1, seed: 6, chg: 1, ph: 0.8, helm: hk('o', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(4, P({ ...up, hip: [0, 22], lean: 1, anT: cast([3, -73]), afT: [14.5, 33.5], hf: 'point', ck: 0.5, seed: 7, chg: 0.8, ph: 0.95, helm: hk('', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(10, P({ ...up, hip: [0, 22], lean: 2, anT: cast([3, -74]), afT: [14.5, 34.5], hf: 'point', ck: 1, seed: 8, chg: 1, ph: 1.1, helm: hk('o', 'level'), fn: [7, 0, 0], ff: [-4, 0, 0] })),
    f(10, P({ hip: [0, 21.5], lean: 7, anT: hold(2.5, 3, 160, 22), gp: 22, afT: [4, 21], hf: 'open', chg: 0.3, ph: 1.3, helm: hk('', 'nod'), fn: [6, 3, -10], ff: [-4, 0, 0] })),
    f(6, P({ afT: [0, 18.5] })),
  ] };
  // hurt: knocked back on his heels, the rod rocked back, the cowl thrown back; then hunched behind it again
  const hurt = { loop: false, meta: {}, frames: [
    f(3, P({ hip: [-2, 22], lean: -8, curl: -2, anT: [7, 26], w: 154, gp: 25, afT: [6, 28], hf: 'open', helm: hk('o', 'back'), fn: [5, 2, -14], ff: [-4, 0, 0] })),
    f(8, P({ hip: [-1, 21.5], lean: 10, curl: 4, anT: hold(1.5, 0), afT: [3, 19], hf: 'claw', helm: hk('', 'nod') })),
  ] };
  // death: the last bolt comes down into the fork and he goes rigid with it, the rod jerked up (f0); smoking, stiff as a
  // post, the rod gets away from him and he starts to tip forward (f1); falling forward, straight, the rod falling ahead
  // of him (f2); face down on the flags, his arms at his sides, the rod lying along his far side with its fork past his
  // head, the smoke going up off his back (f3); and he is gone
  const lay = { hip: [23, 4.5], lean: 90, curl: 0, anT: [27, 1.5], wn: null, afT: [30, 2], hn: 'open', hf: 'open', fn: [0, 2, -80], ff: [-1, 3, -80], helm: 'lie', rodAt: [3, 0.5, 90], rodSp: 0.6 };
  const death = { loop: false, meta: {}, frames: [
    f(5, P({ hip: [0, 22.4], lean: -2, curl: -2, anT: hold(2, 8, 166, 23.7), w: 166, gp: 23.7, afT: [-3, 15], hf: 'claw', struck: 1, ck: 1, seed: 9, chg: 1, ph: 0.2, helm: hk('o', 'back'), fn: [4, 0, 0], ff: [-4, 0, 0] })),
    f(7, P({ hip: [6, 21.2], lean: 16, curl: 0, an: [-16, 4], af: [-14, 4], hn: 'open', hf: 'open', wn: null, rodAt: [3, 0.5, 148], rodFront: true, smoke: { t: 0.1, at: [[14, -5], [9, -5]] }, chg: 0.3, ph: 0.4, helm: hk('', 'nod'), fn: [4, 0, 0], ff: [-4, 0, 0] })),
    f(6, P({ hip: [20, 7.5], lean: 72, curl: 0, an: [-72, 4], af: [-70, 4], hn: 'open', hf: 'open', wn: null, rodAt: [3, 0.5, 125], capeK: 0.3, capeW: 0.5, capeR: 1.4, hemT: 4, ph: 0.35, smoke: { t: 0.3, at: [[14, -5], [9, -5]] }, helm: 'lie', fn: [1, 1, -60], ff: [-1, 1.5, -60] })),
    f(30, P({ ...lay, smoke: { t: 0.6, at: [[12, -3], [7, -2]] } })),
    ...[0.3, 0.55, 0.8].map((d, i) => f(5, P({ ...lay, ...(i === 0 ? { smoke: { t: 0.9, at: [[12, -3]] } } : {}) }), { o: { dissolve: d } })),
  ] };
  return { idle, move, attack, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 1 }) };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
export { HEAD, HPAL };

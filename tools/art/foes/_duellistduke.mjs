// The Duellist Duke (kind `duellistduke`, atlas foe_lords) on the plate rig (tools/art/foes/_plate.mjs), with limbs of
// his own: no knight, a nobleman of Dukes' Row. Lean and quick and vain: a doublet of violet slashed to show the gold
// beneath, a white falling collar and lace at the wrists, paned trunk hose, black hose and tall black bucket boots
// turned down at the knee to show their tan lining, a short black cloak lined violet over the shoulders. Black hair
// swept back, a waxed moustache and a pointed beard, a gilt coronet. A rapier in his right hand, its swept gilt hilt
// round the knuckles; a main-gauche in his left, its wide gilt quillons for catching a blade. He stands side-on at
// the guard and advances like a fencer (the front foot steps, the rear foot follows, the feet never cross); he lunges,
// catches a blow on the main-gauche and answers it at once. He dies of a touch: a hand to his breast, a step back, the
// sword let fall, and he sinks down and curls on his side. Timing, boxes and events are the old clips' to the tick
// (src/foes/lords.js reads them; lords.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, HERO, SM, GD, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, px, blend, unit, bayer, dot2, neg, L2, bar, litSide, shear, quarter, snapU } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH, INK } from '../palette.mjs';

const VI = PH.violet, BK = PH.black, BN = PH.bone, LT = PH.leather, ST = PH.plate, SK = HERO.skin;
const K = 1.0, WIDE = 0.86;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];

// The Duke's profile uses Straker's light ear, dark brow and two-pixel gaze. Keep the gold band
// and the last three rows (the ruff) registered to the same neck pivot in every tilt.
const HEAD = { at: [7, 13], mt: [6, 0], shear: 0.2, g: [
  '.....y...y..y.',
  '...HHgGgggGgG.',
  '..HjooggggggG.',
  '.HjJJjjhhSTTL.',
  'JjHHjhhsSsSTL.',
  'jJjjhhjjsbbbb.',
  'jjjhhTLjsWkTLT',
  'hjJhhsTjsSTTTs',
  'hjjjhasjSmBBbb',
  '.hjJjhamsbTTs.',
  '.hhjjh.aumbB..',
  '..hhh..aaubB..',
  '.......aasbb..',
  '.cCCwwCCwwwwC.',
  'ccCCCCwCCwwwwc',
  '.ccccCCCCCCcc.'] };
// his head bare, the coronet gone
const BARE = { ...HEAD, g: HEAD.g.map((r, i) => (i === 0 ? '.'.repeat(r.length) : i === 1 ? '....JHHHHjj...' : i === 2 ? '..HHJjjjjJjh..' : r.replace('Wk', 'aa'))) };
const HEADPAL = {
  h: BK[1], j: BK[2], J: BK[3], H: BK[4], g: GD[3], G: GD[4], y: GD[5], o: GD[1],
  a: SK[0], s: SK[1], S: SK[2], T: SK[3], L: SK[4], W: HERO.shirt[3], k: INK,
  m: HERO.stubble[0], u: HERO.stubble[1], b: BK[1], B: BK[3], c: BN[2], C: BN[3], w: BN[4],
};

// ---- hands: fine kid gloves pixelled as grids at eight angles (as the rig's gauntlets are), the knuckles catching the
// light; the lace cuff is the arm's
const HANDS = {
  fist: { r: ['2344.', '23443', '1233.', '.12..'], dr: ['23...', '2344.', '.2343', '..12.'], d: ['233', '234', '233', '.2.'] },
  open: { r: ['2344..', '234434', '123332', '.1....'], dr: ['23....', '2344..', '.23443', '..1.32'], d: ['233', '234', '2.3', '2.3'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + 1 - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));

// ---- the arms: a puffed upper sleeve of violet slashed in gold, a close forearm, a white lace cuff turned back over
// the glove; a rolled wing at the shoulder seam
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd);
  // the upper sleeve: full at the shoulder, gathered at the elbow, two short slashes down it, staggered, showing the gilt
  R.piece(L, sh, el, lit(perp(ua)), (t) => { const w = 2.9 + Math.sin(Math.min(1, t * 1.25) * Math.PI) * 0.9 - t * 0.6; return [w, -w]; }, {
    far, ramp: VI, a0: -1.2, a1: 0.4,
    extra: (aa, b, t, dl, dd, l) => {
      if (!far && ((t > 0.3 && t < 0.55 && Math.abs(b - 0.9) < 0.42) || (t > 0.5 && t < 0.75 && Math.abs(b + 1.1) < 0.42))) return GD[b > 0 ? 3 : 2];
      if (dl < 1) return 4; if (dd < 1) return 1; if (dd < 2.2) return 2; return 3;
    },
  });
  // forearm: the sleeve close to the wrist
  const wr = add(hd, uf, -1.6);
  R.piece(L, el, wr, lit(perp(uf)), (t) => { const w = lerp(2.3, 1.7, t); return [w, -w]; }, {
    far, ramp: VI, a0: -0.6, a1: 0.4, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  // the lace cuff, flaring back over the wrist
  { const n = perp(uf); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.3 || aa > 0.6 || Math.abs(b) > 1.8 + (-aa) * 0.7) return 0; return col(BN, far ? 2 : b * litSide(n) > 0.4 ? 5 : aa < -0.8 ? 2 : 4, far); }); }
  // the shoulder's rolled wing, gilt-edged
  // (a welt across the top of the sleeve, its lower rim gilt)
  if (!far) { const n = perp(ua), ls = litSide(n); local(L, add(sh, ua, 0.6), ua, n, 4, (aa, b) => { if (aa < -0.8 || aa > 1.3 || Math.abs(b) > 3.3 - Math.max(0, -aa) * 1.2) return 0; return aa > 0.4 ? GD[b * ls > 0.5 ? 4 : b * ls > -1.5 ? 3 : 2] : VI[b * ls > 0 ? 4 : 3]; }); }
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: paned trunk hose puffed over the thigh (violet panes on black), black hose, tall black bucket boots
// turned down under the knee in a wide cuff that shows their tan lining
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343...4', '.2443.44', '.234444.', '.123331.', '.1111...'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), BK[clamp(i + 1 - (far ? 1 : 0), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  // the trunk hose: full over the upper thigh, panes of violet over black, the lit pane brightest; black hose below
  R.piece(L, hp, kn, fr, (t) => [t < 0.55 ? 3.6 - t * 0.6 : lerp(3.3, 2.2, (t - 0.55) / 0.45), -(t < 0.55 ? 3.9 - t * 0.4 : lerp(3.7, 2.4, (t - 0.55) / 0.45))], {
    far, ramp: BK, a0: -2, a1: 0.8,
    extra: (aa, b, t, dl, dd, l) => {
      if (t < 0.55) {
        if (t > 0.5) return far ? 1 : 2;                                                  // the hose's band at the knee of the puff
        const pane = Math.floor((b + 4) / 1.6) % 2 === 0;
        if (pane) return VI[far ? (dl < 1.2 ? 2 : 1) : dl < 1.2 ? 4 : dd < 1 ? 1 : 2];
        return dl < 1 ? 3 : dd < 1 ? 0 : 1;
      }
      if (far) return dl < 1 ? 4 : dd < 1 ? 1 : 2;
      return dl < 1.7 ? BN[2] : dl < 2.8 ? BN[1] : dd < 1 ? 1 : 2;                             // silk hose: its lit front plane
    },
  });
  // the boot: the shin in black leather, lit down its front; the bucket cuff turned down below the knee
  R.piece(L, kn, an, fr, (t) => [lerp(2.4, 1.9, t), -(lerp(2.3, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.0)], {
    far, ramp: BK, a0: -0.2, a1: 1,
    extra: (aa, b, t, dl, dd) => (dl < 1 ? 5 : far ? (dd < 1 ? 1 : 2) : dd < 1 ? 2 : 3),
  });
  { const ux = unit(kn, an), n = perp(ux), c = add(kn, ux, 2.6), lf = litSide(n);
    local(L, c, ux, n, 6, (aa, b) => {
      const hw = 3.3 + aa * 0.45; if (aa < -1.6 || aa > 1.4 || Math.abs(b) > hw) return 0;
      if (aa < -0.7) return col(LT, b * lf > 0 ? 5 : 4, far);                                                   // the tan lining at the turn
      return col(BK, b * lf > hw - 1.2 ? 5 : aa > 0.7 ? 2 : 4, far);
    }); }
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (in the rig's units: up the spine 0-18, forward / back): narrow in the waist, the doublet's
// pointed belly (the peascod) standing out low in front, a straight back, sloping shoulders
const prof = {
  front: (u) => (u < 3 ? 4.0 : u < 7.5 ? lerp(4.0, 5.6, Math.sin(((u - 3) / 4.5) * Math.PI / 2)) : u < 11 ? lerp(5.6, 5.0, (u - 7.5) / 3.5) : u < 15.5 ? lerp(5.0, 4.6, (u - 11) / 4.5) : lerp(4.6, 3.2, (u - 15.5) / 2.9)),
  back: (u) => (u < 3 ? -4.4 : u < 7 ? lerp(-4.4, -3.9, (u - 3) / 4) : u < 14.5 ? lerp(-3.9, -5.2, (u - 7) / 7.5) : lerp(-5.2, -3.4, (u - 14.5) / 3.9)),
};

const R = plateRig({
  M: VI, k: K, wide: WIDE, chest: 1, pauldron: 0, neck: 0.4, shN: -1.2, shF: 1.6, rim: 4,
  B: { T: 17.4, UA: 8.6, FA: 8.2, TH: 15.2, SH: 14.8 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 30], lean: 3, curl: 1, anT: [17, 40], w: 84, afT: [9, 33], wf: 66, hn: 'fist', hf: 'fist', fn: [10, 0, 0], ff: [-8, 0, 0] },
  wlen: 41,
  springs: { cl: ['neck', 0.08, 0.24, 1.3, 0.6], hs: ['hip', 0.12, 0.3, 0.8, 0.4] },
  weapon: (L, h, u, p) => (p.far ? dagger(L, h, u, p) : rapier(L, h, u, p)),
  torso: ({ u, v, df, db, s, x, y }) => {
    // the collar of the doublet under the falling band
    if (u > 16.2) return VI[df < 1.2 ? 3 : 1];
    // the waist: the doublet's point dips to the front; a gilt girdle along it; below it the doublet's short skirt of tabs
    const w0 = 4.6 - Math.max(0, v) * 0.42;
    if (u < w0 + 0.9 && u > w0 - 0.4) return GD[db < 1 ? 1 : df < 1.6 ? 4 : 3];
    if (u <= w0 - 0.4) { const tab = Math.floor((v + 8) / 2.2) % 2 === 0; return VI[db < 1 ? 0 : tab ? (df < 1.2 ? 3 : 2) : 1]; }
    // the slashes: two columns of short upright slits down the chest, staggered, each showing the gilt silk under it
    // (lit at its top); the doublet's front edge a continuous gilt placket
    if (df < 1) return GD[u > 15 ? 2 : 3];
    for (const [c, off] of [[3.2, 0]]) {
      if (Math.abs(df - c) < 0.5 && u > 8.6 && u < 15) { const ph = ((u - w0 - off) % 2.8 + 2.8) % 2.8; if (ph < 1.7) return GD[ph < 0.6 ? 4 : 2]; }
    }
    if (df < 2) return VI[4];
    if (db < 1) return VI[0];
    if (df < 3.4 && u > 6 && u < 14.5) return VI[3];
    return VI[s < -0.3 ? 1 : 2];
  },
  // the cloak: short, black, over the shoulders and down the back to the hips, lined violet; it flies a beat behind him
  back: (L, { T, g, p }) => cloak(L, T, g, p),
  backSep: BK[0],
  front: (L, ctx) => { ruffFront(L, ctx); loose(L, ctx.T, ctx.p); },
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
R.HELMS.bare = BARE; R.HELMS.bareNod = shear(BARE, 0.2); R.HELMS.bareBack = shear(BARE, -0.2);
// lying on his back: the ruff seen end-on between the head and the shoulders, a short tapered roll, not a board
{ const n = BARE.g.length, q = quarter(BARE.g.map((r, i) => (i === n - 3 ? '.....CwwC.....' : i === n - 2 ? '....cCwwCc....' : i === n - 1 ? '.....cCCc.....' : r)));
  R.HELMS.bareSide = { g: q, at: [Math.floor(q[0].length / 2), q.length - 1] }; }
// the ruff's front, under the jaw, laid again over the near shoulder (the ruff sits on it); sheared with the head it
// belongs to
const RUFF = (() => { const n = HEAD.g.length, g = HEAD.g.map((r, i) => (i < n - 3 ? '.'.repeat(r.length) : '.'.repeat(7) + r.slice(7))), out = new Map();
  for (const [key, kk] of [['level', 0], ['nod', 0.2], ['back', -0.2], ['bare', 0], ['bareNod', 0.2], ['bareBack', -0.2]]) out.set(R.HELMS[key], grid(kk ? shear({ g, at: HEAD.at }, kk).g : g, HEADPAL));
  return out; })();
function ruffFront(L, { head, p }) { const im = head && !p.ruffUnder && RUFF.get(head.H); if (im) L.blit(im, head.x, head.y); }

function cloak(L, T, g, p) {
  const a = clamp(p.cl || 0, -10, 30) * 1.6, top = g.at(16.8, -2.6 * WIDE), d1 = dir(-a * 0.5 - 4), d2 = dir(-a - 8), ln = p.cloakLen ?? 21;
  const m = add(add(top, d1, ln * 0.5), [-1.4, 0]), b = add(m, d2, ln * 0.5);
  ribbon(L, [T(top), T(m), T(b)], [5.5, 8.5, 10.5], (s, uu) => {
    if (uu > ln - 1.6) return VI[s < -0.2 ? 4 : 3];                  // the hem: the violet lining turned up along it
    if (s < -0.8) return VI[4];                                      // the lining showing down its leading edge, lit
    if (s < -0.58) return VI[3];
    if (s > 0.62) return BK[1];
    if (uu < 3.5) return BK[s < -0.1 ? 4 : 3];
    if (Math.abs(s - 0.15) < 0.13 && uu > 6) return BK[1];          // a fold
    return BK[s < -0.25 ? 3 : 2];
  }, { flat: true });
}
// ---- the rapier: a long narrow blade of bright steel, one edge lit; a gilt swept hilt: the ring of the ricasso, a
// straight cross, the knuckle-bow sweeping back over the fist to the pommel; the grip bound in wire
const BLADE = 43;
function rapier(L, h, u, p) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lt = litSide(n), flash = p.flash;
  bar(L, h, u, -4.4, 1.2, 0.7, (t, s) => (Math.abs(t + 2.2) < 0.4 ? GD[2] : LT[s > 0 ? 4 : 3]));      // the grip
  { const pm = add(h, u, -5.6); local(L, pm, u, n, 2, (a, b) => (Math.abs(a) < 1.1 && Math.abs(b) < 1.2 ? GD[b * lt > 0.2 ? 4 : 2] : 0)); }   // the pommel
  bar(L, add(h, u, 2), u, 0, 0.6, 3.4, (t, s) => GD[s > 2.6 ? 4 : s > -0.5 ? 3 : 2]);                  // the cross
  // the knuckle-bow: from the cross over the fist (on the lit side) back to the pommel
  if (!p.lying) for (let t = 0; t <= 1; t += 0.08) { const q = add(add(h, u, lerp(1.6, -5.2, t)), n, lt * (2.6 + Math.sin(t * Math.PI) * 1.3)); px(L, q[0], q[1], GD[t < 0.5 ? 4 : 3]); }
  { const rg = add(h, u, 3.4); local(L, rg, u, n, 2, (a, b) => (Math.abs(a) < 0.9 && Math.abs(b) < 1.6 && Math.abs(b) > 0.5 ? GD[b * lt > 0 ? 4 : 2] : 0)); }   // the ring
  const fl = (t) => flash && t > BLADE * 0.33 && (t > BLADE * 0.55 || bayer(Math.floor(t * 2), 1) < (t / BLADE - 0.33) * 4);
  bar(L, add(h, u, 3), u, 0, 9, 0.55, (t, s) => (s * lt > 0 ? ST[6] : ST[4]));                          // the forte, two pixels
  bar(L, add(h, u, 3), u, 9, BLADE, 0.15, (t) => (fl(t) ? SM[t > BLADE * 0.72 ? 3 : 2] : t > BLADE - 1.5 ? ST[6] : ST[5]));
}
// ---- the main-gauche: a short broad blade, wide straight gilt quillons for catching a blade, a side ring, a pommel
const DAG = 12;
function dagger(L, h, u, p) {
  const n = perp(u), lt = litSide(n);
  bar(L, h, u, -2.6, 1, 0.7, (t, s) => LT[s > 0 ? 4 : 3]);
  { const pm = add(h, u, -3.6); local(L, pm, u, n, 2, (a, b) => (Math.abs(a) < 0.9 && Math.abs(b) < 1 ? GD[b * lt > 0 ? 4 : 2] : 0)); }
  bar(L, add(h, u, 1.8), u, 0, 0.6, 4.2, (t, s) => GD[Math.abs(s) > 3.6 ? 4 : s > 0 ? 4 : 2]);
  bar(L, add(h, u, 2.6), u, 0, DAG, 0.8, (t, s) => {
    const hw = lerp(0.75, 0.2, clamp((t - DAG * 0.4) / (DAG * 0.6))); if (Math.abs(s) > hw) return 0;
    return s * lt > 0.1 ? ST[6] : ST[4];
  });
  // the catch: a glint where the blade comes onto the quillons
  if (p.catchAt) { const q = add(add(h, u, 2.2), n, lt * 3.6); for (const [dx, dy, c] of [[0, 0, SM[3]], [1, 0, SM[2]], [-1, 0, SM[2]], [0, 1, SM[2]], [0, -1, SM[2]], [2, 0, SM[1]], [-2, 0, SM[1]], [0, 2, SM[1]], [0, -2, SM[1]]]) px(L, q[0] + dx, q[1] + dy, c); }
}
// the things he lets fall: the main-gauche and the rapier on the floor, the coronet rolled off his head
const CROWN = grid(['y...y...y', 'gG.gG.gGG', 'oggggggGG', '.oogggg..'], { g: GD[3], G: GD[4], y: GD[5], o: GD[1] });
function loose(L, T, p) {
  if (p.dropD) { const [x, h, w] = p.dropD; dagger(L, T([x, -h]), dirSnap(w), { lying: 1 }); }
  if (p.dropR) { const [x, h, w] = p.dropR; rapier(L, T([x, -h]), dirSnap(w), { lying: w > 60 && w < 120 ? 1 : 0 }); }
  if (p.crown) { const [x, h] = p.crown, q = T([x, -h]); L.blit(CROWN, Math.round(q[0] - 4), Math.round(q[1] - CROWN.h + 1)); }
}
const dirSnap = (w) => snapU(dir(w));

// a planted foot stays on its pixel of the floor (the distance carried is placed rounded); the heel lifts on the last
// planted frame about the toe
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, 0, 0] : j === W.pl - 1 ? [x, 2, 16] : q; };

function anims() {
  // idle: side-on at the guard, the rapier out before him at the level of your eyes, the main-gauche held up at his
  // breast; he breathes, the point lifting and dropping a pixel, the cloak and the hose settling a beat behind
  const idle = { loop: true, frames: [
    f(10, P({})),
    f(8, P({ hip: [0, 30], hy: 0, anT: [17, 41], w: 82 })),
    f(10, P({ hip: [0, 29.5], anT: [17, 41], w: 80, afT: [9, 32], ht: 2 })),
    f(8, P({ hip: [0, 29.5], anT: [17, 40], w: 82, ht: 2 })),
  ] };
  // walk: a fencer's advance: the front foot steps out (its heel then toe), the rear foot follows up, the feet never
  // crossing; each planted four frames of eight against the pace (3.5 px a frame); the guard held level through it
  const WF = { adv: 3.5, x0: 12, n: 8, pl: 4, lift: [4, 5, 4.5, 4] }, WR = { adv: 3.5, x0: -4, n: 8, pl: 4, lift: [4, 5, 4.5, 4] };
  const pF = planter(WF), pR = planter(WR), dip = [0, 0.5, 1, 0.5, 0, -0.5, -0.5, 0];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(4, P({ hip: [0, 30 - dip[i]], lean: 4, fn: pF(i), ff: pR(i + 4), anT: [17, 40 - dip[i] * 0.5], w: 84, afT: [9, 33 - dip[i] * 0.5] }), { adv: 3.5 })) };

  // ---- the lunge: he draws the point back a hand and sinks on the rear knee (the tell, the eye on you); the arm shoots
  // out and the front foot leaves the floor; the lunge, long and low, the rear leg straight, the point at your breast,
  // held; he pushes back off the front foot to the guard
  const RF = [-8, 0, 0], FN = GUARD.fn;
  const a0 = P({ hip: [-1, 29], lean: 2, anT: [14, 41], w: 84, afT: [8, 33], fn: FN, ff: RF });
  const a1 = P({ hip: [-4, 26], lean: -4, curl: -2, tw: -0.6, anT: [6, 40.5], w: 95, afT: [12, 36], wf: 70, fn: FN, ff: [-8, 0, 0], ht: -2 });
  const a2 = P({ hip: [3, 27], lean: 6, curl: 2, anT: [27, 40], w: 90, afT: [-6, 38], wf: 130, fn: [18, 4.5, -10], ff: RF, ht: 1 });
  const a3 = P({ hip: [14, 20.5], lean: 16, curl: 4, anT: [50, 39], w: 90, af: [-120, 10], fn: [34, 0, 0], ff: [-8, 0, 0], ht: 4, flash: 1 });
  const a4 = P({ hip: [14, 21], lean: 15, curl: 4, anT: [50, 39.5], w: 90, af: [-115, 12], fn: [34, 0, 0], ff: [-8, 0, 0], ht: 3 });
  const a5 = P({ hip: [6, 25.5], lean: 7, curl: 2, anT: [30, 40], w: 88, afT: [-2, 40], wf: 120, fn: [22, 4.5, -10], ff: RF, ht: 1 });
  const a6 = { ...mix(a5, GUARD, 0.7), anT: [18, 40], w: 84, afT: [9, 33], fn: FN, ff: RF };
  const attack = { loop: false, frames: [
    f(5, a0), f(7, a1, { ev: { tell: 1 } }), f(2, a2),
    f(3, a3, { hit: [44, -43, 38, 8] }), f(6, a4, { hit: [44, -43, 38, 8] }),
    f(5, a5), f(6, a6),
  ] };
  // parry: the main-gauche comes up across his face, its quillons crossed to catch the blade, the rapier drawn back
  // to his hip, cocked to answer
  const p0 = P({ hip: [-1, 30], lean: -1, anT: [9, 37], w: 78, afT: [14, 50], wf: 30, ht: -2 });
  const p1 = P({ hip: [-2, 29], lean: -3, curl: -1, anT: [7, 36], w: 76, afT: [15, 53], wf: 22, ht: -3, catchAt: 1 });
  const parry = { loop: false, frames: [f(2, p0), f(10, p1, { ev: { parry: 1 } }), f(3, { ...mix(p1, GUARD, 0.5), anT: [12, 38], w: 80, afT: [12, 47], wf: 40 })] };
  // riposte: from the parry straight in, a short lunge high at your face, held, and back
  const r0 = P({ hip: [0, 29], lean: 2, anT: [11, 41], w: 84, afT: [13, 50], wf: 30, fn: [12, 4, -6], ff: RF });
  const r1 = P({ hip: [10, 24], lean: 15, curl: 4, anT: [42, 43], w: 90, afT: [15, 45], wf: 40, fn: [25, 0, 0], ff: [-8, 0, 0], ht: 4, flash: 1 });
  const r2 = P({ hip: [10, 24.5], lean: 14, curl: 4, anT: [42, 43.5], w: 90, afT: [14, 44.5], wf: 44, fn: [25, 0, 0], ff: [-8, 0, 0], ht: 3 });
  const r3 = { ...mix(r2, GUARD, 0.6), fn: [15, 4.5, -8], ff: RF, anT: [21, 41], w: 85, afT: [11, 38], wf: 56 };
  const riposte = { loop: false, frames: [f(3, r0), f(2, r1, { hit: [37, -47, 38, 8] }), f(7, r2, { hit: [38, -46, 38, 8] }), f(6, r3)] };
  // hurt: the touch rocks him back on his heels, the point flung up and wide, the head snapped back
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 30], lean: -9, curl: -5, anT: [12, 46], w: 130, afT: [2, 44], wf: 100, fn: [9, 2, -14], ht: -14 })),
    f(8, P({ hip: [-2, 30], lean: -3, curl: -2, anT: [15, 42], w: 96, afT: [6, 33], ht: -5 })),
  ] };
  // death: the touch goes home: he jerks upright, the main-gauche falling from his left hand as it goes to his breast;
  // he steps back, bowed over the wound, the rapier hanging from his fingers; it falls; his knees give and he sits down
  // on the floor; he sinks over onto his side and lies curled, the coronet rolled from his head
  const DD = [16, 1, 90], DR = [20, 1, 90];
  const d0 = P({ hip: [-2, 31], lean: -12, curl: -8, anT: [24, 36], w: 120, afT: [6, 40], wf: undefined, hf: 'open', ht: -16, fn: [7, 4.5, -14], dropD: [15, 18, 170] });
  const d1 = P({ hip: [-6, 29], lean: 12, curl: 12, anT: [14, 26], w: 56, afT: [3, 40], hf: 'open', wf: undefined, fn: [-2, 0, 0], ff: [-8, 0, 0], ht: 18, dropD: DD });
  const d2 = P({ hip: [-7, 18], lean: 16, curl: 14, an: [40, 10], hn: 'open', wn: null, afT: [2, 30], hf: 'open', wf: undefined, fn: [-2, 0, 0], ff: [-8, 1.5, 40], ht: 22, dropD: DD, dropR: [10, 14, 70] });
  const d3 = P({ hip: [-8, 7], lean: 4, curl: 16, an: [30, 30], hn: 'open', wn: null, afT: [0, 22], hf: 'open', wf: undefined, fn: [8, 0, 0], ff: [3, 0, 10], ht: 20, dropD: DD, dropR: DR });
  const d4 = P({ hip: [-8, 5], lean: -50, curl: 6, an: [60, 40], hn: 'open', wn: null, afT: [2, 14], hf: 'open', wf: undefined, fn: [6, 3, 0], ff: [0, 1, 0], ht: 10, helm: 'bare', crown: [-24, 8], dropD: DD, dropR: DR, cloakLen: 18 });
  const d5 = P({ hip: [-9, 4], lean: -86, curl: 4, an: [-40, 50], hn: 'open', wn: null, af: [80, 60], hf: 'open', wf: undefined, fn: [4, 6, 0], ff: [1, 4, 0], helm: 'bareSide', hx: -3, crown: [-30, 0], dropD: DD, dropR: DR, cloakLen: 16 });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, parry, riposte, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 1.2 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;

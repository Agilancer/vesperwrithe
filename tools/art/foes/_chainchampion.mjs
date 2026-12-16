// The Chain Duke's Champion (kind `chainchampion`, atlas foe_lords) on the plate rig (tools/art/foes/_plate.mjs), with
// limbs of his own: no knight. The Chain Market's pit champion, a head taller than a man and twice as broad, hunched
// over a gut; a sleeveless mail shirt to the thigh, the Duke's ochre sash knotted at his hip, his arms bare and
// sun-browned, leather breeches and heavy boots. A plain iron kettle helm, its brim shading the eyes, a black beard
// under it. His weapon is an iron ball on a chain, the chain's end wound round his forearm and run through his fist:
// it rests on the flags by his boot, swings off his fist as he walks, is whirled over his head and brought down over
// the top onto whatever is in front of him. He dies a man: falls on his face. Timing, boxes and events are the old
// clips' to the tick (src/foes/lords.js reads them; lords.mjs puts them in the family's form).
import { plateRig, ENV, HERO, SM, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, px, blend, unit, bayer, dot2, neg, L2, VOID } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const SK = HERO.skin, IR = ENV.iron, OC = PH.ochre, LT = PH.leather, BT = PH.black, HR = HERO.hair, K = 1.12, WIDE = 1.4;
const M = [IR[0], IR[1], IR[2], IR[3], IR[4], IR[5], IR[5]];

// ---- the kettle helm: a round iron crown lit from the front, a dark band, a broad brim lit along its top and dark
// under it. Under the brim his face, the brow in its shadow, the eye a dark pixel, the nose and cheek catching the
// light, a black beard to the throat, the hair cropped dark behind. 0-5 iron; k shadow; s S T skin; b B h the beard
const KETTLE = { at: [9, 16], mt: [9, 0], shear: 0.14, g: [
  '........34455.......',
  '......2334455555....',
  '.....122334445555...',
  '.....112233344455...',
  '....0111222333444...',
  '...00011111222233...',
  '..122333344444455555',
  '.0111111122222223344',
  '00.kkkkkkkkkkkkk..23',
  '...bbkkkkkkksSSS....',
  '...bbbsSsssSkSST....',
  '...bbbsSssSSSSSTT...',
  '...bbbbsssSSSSSs....',
  '...bbbbbbbbbBBBh....',
  '....bbbbbbbbBBh.....',
  '.....bbbbbbbBh......',
  '......bbbbbBb.......'] };

// ---- the ball: an iron ball a hand across with a hoop riveted round it, lit from the front; drawn in two turns of
// the hoop so it tumbles as it flies and rolls as it drags
const BALL0 = [
  '....2334....',
  '..22333444..',
  '.2233344554.',
  '.2233344555.',
  '122333444554',
  '122233344444',
  '112223333443',
  '112222333333',
  '.1122222333.',
  '.1112222232.',
  '..11112222..',
  '....1111....'];
const BR = 6;   // its radius: the middle of the grid
function ballRows(turn) {
  const g = BALL0.map((r) => [...r]), put = (x, y, up) => { if (!g[y] || g[y][x] === undefined || g[y][x] === '.') return; const t = +g[y][x]; g[y][x] = String(up ? Math.min(5, t + 1) : Math.max(0, Math.min(1, t - 1))); };
  for (let i = 0; i < 12; i++) {
    if (turn === 0) { const y = Math.round(6.5 - 1.8 * ((i + 0.5 - 6) / 6) ** 2); put(i, y, true); put(i, y + 1, false); }        // the hoop round its belly
    else { const x = Math.round(5.5 + 1.6 * (1 - ((i + 0.5 - 6) / 6) ** 2)); put(x, i, true); put(x - 1, i, false); }           // turned up over it
  }
  return g.map((r) => r.join(''));
}

// ---- hands: bare fists pixelled as grids at eight angles (as the rig's gauntlets are), the knuckles catching the
// light, a leather wrap at the wrist (0)
const HANDS = {
  fist: { r: ['03445.', '034454', '023444', '0.2332'], dr: ['03....', '0344..', '.03454', '..2344', '...22.'], d: ['0000', '3445', '2344', '2345', '.23.'] },
  open: { r: ['0344...', '0344454', '0234443', '0.22...'], dr: ['03....', '0344..', '.03444', '..2.44', '....22'], d: ['0000', '3445', '2344', '2.3.4', '2.3.3'] },
};
const SKM = (far) => ({ 0: LT[far ? 1 : 2], 1: SK[0], 2: SK[far ? 0 : 0], 3: SK[far ? 0 : 1], 4: SK[far ? 1 : 2], 5: SK[far ? 2 : 3], 6: SK[far ? 2 : 3] });
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-6]/g, (c) => String(clamp(7 - +c, 1, 6))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, SKM(far)), r = { img, c: [img.w / 2, img.h / 2] }; HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
// a limb's front: the side its middle joint stands out on
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }

// ---- the arms: bare, the deltoid and the biceps swelling, a forearm as thick; a cap of the mail shirt over the
// shoulder; on the chain arm a leather bracer with two turns of the chain round it
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), p = o.p || {};
  const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
  const tone = (dl, dd, glint) => (dl < 1 ? (glint ? 4 : 3) : dd < 1 ? 0 : dd < 2.2 ? 1 : 2);
  // the deltoid: a round cap over the shoulder joint, lit on its upper front
  const dc = add(sh, ua, 1.6), rd = 4.3;
  local(L, dc, ua, perp(ua), 6, (aa, bb, X, Y) => {
    const r = Math.hypot(aa / 1.05, bb); if (r > rd) return 0;
    const v = ((X + 0.5 - dc[0]) * L2[0] + (Y + 0.5 - dc[1]) * L2[1]) / rd;
    return col(SK, v > 0.72 && !far ? 4 : v > 0.4 ? 3 : v > -0.35 ? 2 : r > rd - 1 ? 0 : 1, far);
  });
  // upper arm: the deltoid narrowing to its insertion, the biceps swelling before the elbow, the triceps behind
  R.piece(L, sh, el, lit(perp(ua)), (t) => [t < 0.45 ? lerp(4.0, 3.0, t / 0.45) : 3.0 + Math.sin(((t - 0.45) / 0.55) * Math.PI) * 0.8 - (t - 0.45) * 0.8, -(lerp(4.1, 2.9, t) + Math.sin(Math.min(1, t * 1.4) * Math.PI) * 0.6)], {
    far, ramp: SK, a0: 0, a1: 0.8,
    extra: (aa, b, t, dl, dd, l) => {
      if (dl < 1) return t > 0.5 && t < 0.85 && !far ? 3 : t < 0.42 ? 2 : 3;
      if (dd < 1) return 0;
      if (dd < 2.4) return 1;
      if (t > 0.38 && t < 0.5 && dl < 3) return 1;                                     // where the deltoid ends
      return 2;
    },
  });
  // forearm: thick under the elbow, narrowing to the wrist
  const wr = add(hd, uf, -1.4), chained = !far && p.wn !== null;
  R.piece(L, el, wr, lit(perp(uf)), (t) => [2.9 + Math.sin(Math.min(1, t * 1.6) * Math.PI) * 0.8 - t * 0.7, -(3.1 + Math.sin(Math.min(1, t * 1.5) * Math.PI) * 1.0 - t * 0.9)], {
    far, ramp: SK, a0: -1, a1: 0.6,
    extra: (aa, b, t, dl, dd, l) => {
      if (chained && t > 0.42) {                                                        // the bracer and the chain round it
        const w = (aa - l * 0.42) / (l * 0.58), turn = (b * 0.55 + aa) % 3.2;
        if (w > 0.15 && w < 0.92 && turn < 1.3) return turn < 0.65 ? IR[dl < 1.5 ? 5 : 4] : IR[2];
        return LT[dl < 1 ? 4 : dd < 1 ? 1 : 3];
      }
      if (!chained && t > 0.82) return col(LT, dl < 1 ? 4 : 2, far);                   // a leather wrap at the wrist
      return tone(dl, dd, false);
    },
  });
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: leather breeches full in the thigh, heavy boots to under the knee, a turned-down cuff
const BOOT = {
  flat: { at: [3, 1], g: ['.3443......', '.2444......', '.23443.....', '.233444455.', '1223344455.', '11122222221'] },
  tip: { at: [3, 1], g: ['.343.....', '.2443....', '.23444...', '.123445..', '..1234455', '...112334', '.....1122'] },
  heel: { at: [3, 1], g: ['.343....45', '.2444..455', '.234445553', '.12334441.', '.1222211..'] },
  down: { at: [2, 2], g: ['.4442', '34443', '23443', '23342', '22332', '12331', '.122.', '..11.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), BT[clamp(i - (far ? 1 : 0), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  // thigh: the breeches, a seam down the front, a fold behind the knee
  R.piece(L, hp, kn, fr, (t) => [lerp(5.0, 3.5, t), -(lerp(5.4, 3.7, t) + Math.sin(t * Math.PI) * 0.6)], {
    far, ramp: LT, a0: -2, a1: 1.6,
    extra: (aa, b, t, dl, dd, l) => (dl < 1 ? 5 : dd < 1 ? 1 : dd < 2.4 ? 2 : aa > l - 1.2 && dd < 3.4 ? 2 : 3),
  });
  // shin: the boot, its cuff turned down under the knee, the calf swelling behind it
  R.piece(L, kn, an, fr, (t) => [lerp(3.5, 2.6, t), -(lerp(3.3, 2.4, t) + Math.sin(clamp(t / 0.75) * Math.PI) * 1.7)], {
    far, ramp: BT, a0: -0.4, a1: 1,
    extra: (aa, b, t, dl, dd, l) => {
      if (aa < 3.2) return aa < 0.9 ? (dl < 1 ? 5 : 3) : aa > 2.3 ? 1 : dl < 1 ? 5 : dd < 1 ? 2 : 4;   // the cuff
      return dl < 1 ? 4 : dd < 1 ? 1 : dd < 2.2 ? 2 : 3;
    },
  });
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (in the rig's units: up the spine 0-18, forward / back): a gut slung low, a deep chest,
// the back bowed over, the shoulders sloping up into a bull neck
const prof = {
  front: (u) => (u < 2 ? 4.7 : u < 7 ? lerp(4.7, 6.1, Math.sin(((u - 2) / 5) * Math.PI / 2)) : u < 10 ? lerp(6.1, 5.6, (u - 7) / 3) : u < 13.5 ? lerp(5.6, 5.9, (u - 10) / 3.5) : u < 16 ? lerp(5.9, 4.6, (u - 13.5) / 2.5) : lerp(4.6, 3.4, (u - 16) / 2.4)),
  back: (u) => (u < 3 ? -4.9 : u < 7 ? lerp(-4.9, -4.5, (u - 3) / 4) : u < 14.5 ? lerp(-4.5, -6.3, (u - 7) / 7.5) : lerp(-6.3, -4.2, (u - 14.5) / 3.9)),
};
// mail: rows of links two pixels deep, staggered by a third, each link lit along its top and down one side
const mail = (t, row, col, top) => { const m = ((col + row * 2) % 3 + 3) % 3; return top ? (m === 0 ? t - 1 : t) : m === 1 ? t : t - 1; };

const R = plateRig({
  M, k: K, wide: WIDE, chest: 1, pauldron: 0, neck: 0.2, shN: -1.2, shF: 1.6,
  B: { T: 20, UA: 10.6, FA: 10, TH: 16.4, SH: 15.8 },
  helm: { ...KETTLE, pal: { k: VOID, s: SK[1], S: SK[2], T: SK[3], b: HR[0], B: HR[1], h: HR[2] } },
  prof, arm, leg, hand,
  stand: { hip: [0, 33], lean: 5, curl: 5, anT: [10, 26], afT: [-9, 25], hn: 'fist', hf: 'fist', fn: [7, 0, 0], ff: [-8, 0, 0], ball: [19, BR], cl: 18 },
  wlen: 10,
  springs: { sk: ['hip', 0.1, 0.26, 0.9, 0.5], sa: ['hip', 0.08, 0.24, 1.1, 0.5] },
  weapon: (L, h, u, p, Rg, ctx) => chain(L, h, p, ctx),
  torso: ({ u, v, df, db, s }) => {
    const py = u * (R.B.T / 18), row = Math.floor(py / 2), top = py / 2 - row < 0.5, col = Math.floor(v * WIDE);
    // the bull neck above the shirt's neckline
    const nk = 16.2 + Math.max(0, -s) * 1.8;
    if (u > nk + 0.7) return SK[df < 1.2 ? 3 : db < 1 ? 0 : s > -0.2 ? 2 : 1];
    if (u > nk) return IR[1];
    // the sash, knotted at the hip, slanting down to the front under the gut
    const u0 = 4.2 - v * 0.16, d = u - u0;
    if (Math.abs(d) < 1.9) {
      if (Math.abs(d - 0.5) < 0.35 || Math.abs(d + 0.9) < 0.3) return OC[db < 1 ? 0 : 1];
      if (d > 1.3) return OC[df < 3 ? 5 : 4];
      return OC[db < 1 ? 1 : df < 1 ? 4 : s > -0.1 ? 3 : 2];
    }
    // the mail shirt
    const t = db < 1 ? 2 : df < 1 ? 5 : df < 3 && u > 8 && u < 15 ? 4 : s < -0.35 ? 3 : 3;
    return IR[clamp(mail(t, row, col, top), 1, 5)];
  },
  // the mail shirt's skirt over the thighs, a beat behind the hips, its hem a dark line
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.sk || 0, -5, 7), a = g.at(1.2, -0.2 * WIDE), ln = 9.5, b = add(a, [-0.4 - sw * 0.35, ln]);
    const a2 = add(a, [0, 0]), w0 = 13.6, w1 = 15.4;
    ribbon(L, [T(a2), T(b)], [w0, w1], (s, uu, x, y, nx) => {
      const fwd = s * Math.sign(nx || 1), row = Math.floor(uu / 2), top = uu / 2 - row < 0.5;
      if (uu > ln - 1.1) return IR[1];
      const t = fwd > 0.75 ? 4 : fwd < -0.6 ? 2 : 3;
      return IR[clamp(mail(t, row, Math.floor((fwd + 1) * 7), top), 1, 5)];
    }, { flat: true });
  },
  skirtSep: IR[0],
  // over the shirt: the sash's knot at his hip and its two tails, swinging a beat behind
  over: (L, { T, g, p }) => {
    const sw = clamp(p.sa || 0, -6, 8), k0 = g.at(4.0, -4.4 * WIDE);
    for (const [dx, ln, w] of [[-1.2, 6, 2], [0.6, 4, 1.8]]) {
      const a = add(k0, [dx * 0.4, 0]), m = add(a, [dx * 0.3 - sw * 0.4, ln * 0.5]), b = add(a, [dx * 0.6 - 1 - sw * 0.9, ln]);
      ribbon(L, [T(a), T(m), T(b)], [w, w, w - 0.6], (s2, uu) => (uu > ln - 1 ? OC[1] : s2 > 0.4 ? OC[1] : s2 < -0.3 ? OC[3] : OC[2]), { flat: true });
    }
    local(L, T(k0), [1, 0], [0, 1], 3, (x, y) => { const r = Math.hypot(x * 0.9, y); return r > 1.7 ? 0 : OC[x - y > 0.6 ? 4 : r > 1.2 ? 1 : 3]; });
  },
  overSep: OC[0],
  front: (L, { T, p }) => hat(L, T, p.hat),
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// ---- the chain and the ball. p.ball [x, h]: the ball's middle (feet space); p.cl: how much chain is let out between
// the fist and the ball (the rest is round his forearm): slack, it sags, never under the flags; p.taut: drawn
// straight (flying); p.lag [x, h]: its middle pulled that way; p.spin: the ball's turn; p.trail: its smear
const BI = {}, ballImg = (t) => BI[t] || (BI[t] = grid(ballRows(t), Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), IR[i]]))));
function chain(L, h, p, ctx) {
  const T = ctx.T, bq = T([p.ball[0], -p.ball[1]]), cl = p.cl ?? 18;
  if (p.trail) bsmear(L, T, p.trail.path, p.trail.piv, p.trail.R);
  const du = unit(h, bq), start = add(h, du, 1.4), end = add(bq, du, -BR + 0.6), d = len(sub(end, start));
  const sag = p.taut ? 0 : Math.sqrt(Math.max(0, cl * cl - d * d)) * 0.5, fy = T([0, -1])[1];
  let m = add(add(mid(start, end), [0, sag]), p.lag ? [p.lag[0], -p.lag[1]] : [0, 0]); m = [m[0], Math.min(m[1], fy)];
  const bz = (t) => [(1 - t) ** 2 * start[0] + 2 * t * (1 - t) * m[0] + t * t * end[0], Math.min(fy, (1 - t) ** 2 * start[1] + 2 * t * (1 - t) * m[1] + t * t * end[1])];
  let lc = 0, prev = start; for (let i = 1; i <= 30; i++) { const q = bz(i / 30); lc += len(sub(q, prev)); prev = q; }
  const nl = Math.max(2, Math.round(lc / 2.6));
  for (let i = 0; i <= nl; i++) {
    const q = bz(i / nl), cd = unit(bz(Math.max(0, i / nl - 0.02)), bz(Math.min(1, i / nl + 0.02)));
    const x = Math.floor(q[0]), y = Math.floor(q[1]);
    if (i % 2 === 0) {                                   // a link seen flat: a ring, lit at its top and front, dark through it
      L.px(x, y - 1, IR[5]); L.px(x + 1, y, IR[4]); L.px(x - 1, y, IR[4]); L.px(x, y + 1, IR[2]); L.px(x, y, VOID);
    } else {                                             // the next seen edge-on: a short bar along the chain
      px(L, q[0] - cd[0] * 0.6, q[1] - cd[1] * 0.6, IR[3]); px(L, q[0] + cd[0] * 0.6, q[1] + cd[1] * 0.6, IR[3]);
    }
  }
  const im = ballImg(p.spin ? 1 : 0);
  L.blit(im, Math.floor(bq[0]) - BR, Math.floor(bq[1]) - BR);
}
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// the smear a ball leaves: a band as wide as the ball along the path it came by (feet-space points, tail first, the
// ball's middle last), tapering to nothing at the tail; its rim away from the pivot it turns about is white, the side
// toward it the deep blue, breaking into dither as it thins. The ball is drawn over its head.
function bsmear(L, T, path, piv, Rr = 5) {
  const q = path.map((v) => T([v[0], -v[1]])), pv = T([piv[0], -piv[1]]), cum = [0];
  for (let i = 1; i < q.length; i++) cum.push(cum[i - 1] + len(sub(q[i], q[i - 1])));
  const tot = cum[cum.length - 1] || 1, xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
  for (let y = Math.floor(Math.min(...ys) - Rr - 1); y <= Math.ceil(Math.max(...ys) + Rr + 1); y++) for (let x = Math.floor(Math.min(...xs) - Rr - 1); x <= Math.ceil(Math.max(...xs) + Rr + 1); x++) {
    const c = [x + 0.5, y + 0.5]; let best = 1e9, bt = -1, bq = null;
    for (let i = 1; i < q.length; i++) {
      const a = q[i - 1], d = sub(q[i], a), l2 = d[0] * d[0] + d[1] * d[1] || 1, u = ((c[0] - a[0]) * d[0] + (c[1] - a[1]) * d[1]) / l2;
      if ((i === 1 && u < 0) || (i === q.length - 1 && u > 1)) continue;
      const uu = clamp(u, 0, 1), m = add(a, d, uu), e = len(sub(c, m));
      if (e < best) { best = e; bt = (cum[i - 1] + uu * (cum[i] - cum[i - 1])) / tot; bq = m; }
    }
    if (bt < 0) continue;
    const hw = Rr * (0.45 + 0.55 * bt ** 0.7); if (best > hw) continue;
    const out = dot2(sub(c, bq), sub(bq, pv)) > 0, edge = best > hw - 1.25, dz = bayer(x, y);
    let col = 0;
    if (edge && out) col = bt > 0.72 ? SM[3] : bt > 0.4 ? SM[2] : dz < bt * 2 ? SM[1] : 0;
    else if (edge) col = bt > 0.45 ? SM[1] : dz < bt * 1.6 ? SM[0] : 0;
    else col = bt > 0.72 ? SM[2] : bt > 0.4 ? SM[1] : dz < bt * 2.2 ? SM[bt > 0.22 ? 1 : 0] : 0;
    if (col) L.px(x, y, col);
  }
}
// the ball's path about a pivot from a to b, the short way round or as dirn says (+1 clockwise on screen), its
// radius easing between; from: how much of it to keep
function swing(piv, a, b, dirn = 1, from = 0, n = 16) {
  const qa = sub(a, piv), qb = sub(b, piv), ra = len(qa), rb = len(qb), s0 = Math.atan2(qa[1], qa[0]); let s1 = Math.atan2(qb[1], qb[0]);
  if (dirn > 0) while (s1 > s0) s1 -= Math.PI * 2; else while (s1 < s0) s1 += Math.PI * 2;
  return Array.from({ length: n + 1 }, (_, i) => { const t = lerp(from, 1, i / n), an = lerp(s0, s1, t), r = lerp(ra, rb, t); return add(piv, [Math.cos(an), Math.sin(an)], r); });
}

// ---- his head bare (the helm knocked off as he goes down): the hair cropped to a dark stubble, the beard, the brow;
// and the back of it, face down on the flags
const BARE = { at: [5, 12], g: [
  '...bbbb....',
  '..bbbBBB...',
  '.bbbBBBBh..',
  '.bbbbBBhhs.',
  '.bbbbssSSS.',
  '.bbbssSkSS.',
  '.bbssSSSSST',
  '.bbsssSSSS.',
  '..bbsbbbBh.',
  '..bbbbbbBh.',
  '...bbbbbBh.',
  '....bbbBb..',
  '.....bb....'] };
const DOWN = { at: [1, 6], g: [
  '....bbbb...',
  '..bbBBBBb..',
  '.sbBBBhhBb.',
  'ssbBBhhhBb.',
  'sbbBBBhBBbb',
  'sbbbBBBBbbb',
  '.bbbbbbbbb.',
  '..bbbbbbb..',
  '....bbb....'] };
R.HELMS.bare = BARE; R.HELMS.down = DOWN;
// the kettle helm knocked loose: only the helm, flying (tipped up at the front) or come to rest on its brim
const HAT = KETTLE.g.slice(0, 8);
const HATI = {}; const hatImg = (k) => HATI[k] || (HATI[k] = grid(k === 'air' ? R.HELMS.air.g.slice(0, 8).map((r) => r.replace(/[kbBhsSTe]/g, '.')) : HAT, Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i), IR[i]]))));
function hat(L, T, h) { if (!h) return; const im = hatImg(h.k), q = T([h.x, -h.h]); L.blit(im, Math.round(q[0] - im.w / 2), Math.round(q[1] - im.h + 1)); }

function anims() {
  // idle: the ball at rest on the flags by his boot, the chain slack to his fist; he breathes, and the fist rising
  // with his shoulders draws a little of the slack up
  const idle = { loop: true, frames: [
    f(14, P({})), f(8, P({ hip: [0, 34], hy: 0, anT: [10, 27] })), f(14, P({ hip: [0, 34], ht: 3, anT: [10, 27] })), f(8, P({ ht: 3 })),
  ] };
  // walk: heavy, five frames of eight on each planted boot; the ball taken up short on the chain and carried, swinging
  // off his fist against the stride a beat late
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], sw = [2, 3, 2, 0, -2, -3, -2, 0], W = { adv: 3, x0: 7, lift: [3, 5, 2.6] };
  const hang = (fx, fh, a, l = 17) => [fx + Math.sin((a * Math.PI) / 180) * l, fh - Math.cos((a * Math.PI) / 180) * l];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => {
    const fx = 13 + sw[i] * 0.8, fh = 29 + bob[(i + 7) % 8];
    return f(6, P({ hip: [0, 33 + bob[i]], lean: 7, curl: 5, tw: -sw[i] * 0.08, fn: stepFoot(i, W), ff: stepFoot(i + 4, W),
      anT: [fx, fh], afT: [-8 - sw[i] * 1.2, 26 + bob[i]], ball: hang(fx, fh, 8 - sw[(i + 6) % 8] * 5), cl: 11, spin: i >> 2 & 1, ht: 2 }), { adv: 3 });
  }) };
  // ---- the blow. He hauls the ball up off the flags; whirls it round over his head on the full chain, the fist up
  // over his helm (four frames, the tell); swings it back behind him and brings it over the top and down onto you, a
  // long step in; it carries on down to the flags in front of him, and he drags it back to his boot
  const OC0 = [4, 75], ORX = 21, ORH = 4.5, ang = (d) => (d * Math.PI) / 180;
  const orb = (d) => [OC0[0] + ORX * Math.cos(ang(d)), OC0[1] + ORH * Math.sin(ang(d))];
  const arc = (d0, d1, n = 10) => Array.from({ length: n + 1 }, (_, i) => orb(lerp(d0, d1, i / n)));
  const WH = { hip: [0, 31], lean: -2, curl: 0, fn: [9, 0, 0], ff: [-9, 0, 0], ht: -5, cl: 30, taut: 1, afT: [4, 33], hf: 'fist' };
  const whirl = (d, from) => { const q = orb(d), fq = [7 + Math.cos(ang(d)) * 2.5, 67 + Math.sin(ang(d)) * 0.8];
    return P({ ...WH, tw: -0.4 + 0.3 * Math.cos(ang(d)), anT: fq, ball: q, wBack: Math.sin(ang(d)) < -0.1 ? 1 : 0, spin: Math.round(d / 90) & 1, lag: [-Math.sin(ang(d)) * 2, Math.cos(ang(d)) * 1.2],
      trail: from === undefined ? undefined : { path: arc(from, d), piv: OC0, R: 5 } }); };
  const a0 = P({ hip: [-1, 32], lean: -4, curl: 2, anT: [9, 47], ball: [17, 24], cl: 18, taut: 1, af: [20, 30], fn: [8, 0, 0], ff: [-8, 0, 0], ht: -3,
    trail: { path: [[19, 6], [19, 12], [18, 18], [17, 24]], piv: [60, 20], R: 4 } });
  const a5 = P({ hip: [-2, 31], lean: -8, curl: -3, tw: -0.8, anT: [-1, 66], ball: [-20, 80], cl: 22, taut: 1, afT: [4, 33], fn: [11, 2.5, -8], ff: [-9, 0, 0], ht: -6, wBack: 1,
    trail: { path: arc(-140, -195, 8).map((q) => [q[0], q[1] + 2]), piv: OC0, R: 5 } });
  const a6b = [47, 31], a7b = [44, 16];
  const a6 = P({ hip: [3, 29], lean: 20, curl: 6, tw: 0.8, anT: [26, 39], ball: a6b, cl: 22, taut: 1, af: [-30, 30], fn: [14, 0, 0], ff: [-10, 1.5, 18], ht: 6, spin: 1 });
  const a7 = P({ hip: [3, 27], lean: 26, curl: 8, tw: 0.9, anT: [24, 30], ball: a7b, cl: 22, taut: 1, af: [-36, 30], fn: [14, 0, 0], ff: [-11, 2, 24], ht: 9 });
  const a8 = P({ hip: [2, 29], lean: 18, curl: 7, tw: 0.6, anT: [22, 28], ball: [47, BR], cl: 26, af: [-24, 30], fn: [14, 0, 0], ff: [-10, 1.5, 18], ht: 7 });
  const a9 = P({ hip: [1, 32], lean: 9, curl: 5, tw: 0.2, anT: [14, 28], ball: [31, BR], cl: 18, taut: 1, spin: 1, af: [-10, 25], fn: [10, 1.5, -6], ff: [-8, 0, 0], ht: 3 });
  const sh = (p) => { const q = solve(p).shN; return [q[0], -q[1]]; };
  const attack = { loop: false, frames: [
    f(5, a0),
    f(5, whirl(160, 215), { ev: { tell: 1 } }),
    f(5, whirl(70, 125), { ev: { tell: 1 } }),
    f(5, whirl(-20, 35), { ev: { tell: 1 } }),
    f(5, whirl(-145, -80), { ev: { tell: 1 } }),
    f(2, a5),
    f(3, { ...a6, trail: { path: swing(sh(a6), [-20, 80], a6b, 1, 0.25), piv: sh(a6), R: 6 } }, { ev: { shake: 1 }, hit: [32, -41, 27, 20] }),
    f(10, { ...a7, trail: { path: swing(sh(a7), a6b, a7b, 1, 0), piv: sh(a7), R: 5 } }, { hit: [30, -34, 23, 25] }),
    f(10, a8), f(6, a9),
  ] };
  // hurt: rocked back on his heels, his head snapped back, the chain jerked taut off the ball where it lies
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 33], lean: -10, curl: -4, anT: [5, 34], taut: 1, af: [-40, 30], fn: [6, 2, -14], ht: -12 })),
    f(8, P({ hip: [-2, 33], lean: -3, curl: 2, anT: [8, 28], af: [-20, 25], ht: -4 })),
  ] };
  // death: the blow rocks him back; he lurches forward a step, the fist opening; down on one knee, then both, the
  // chain slipping off his arm; he pitches forward, the helm flying off his head, and lies on his face on the flags
  const kneel = { fn: [-10, 0, -80], ff: [-13, 0, -80] };
  const death = { loop: false, frames: [
    f(5, P({ hip: [-4, 33], lean: -14, curl: -6, anT: [3, 40], taut: 1, af: [-40, 40], fn: [6, 2.5, -16], ht: -14 })),
    f(6, P({ hip: [1, 31], lean: 14, curl: 8, anT: [11, 23], af: [-10, 20], fn: [8, 0, 0], ff: [-6, 1.5, 18], ht: 6, hn: 'open', ball: [24, BR], cl: 20, spin: 1 })),
    f(7, P({ hip: [-3, 19], lean: 8, curl: 8, an: [12, 8], af: [-4, 8], hn: 'open', fn: [7, 0, 0], ff: [-14, 0.2, 70], ht: 8, ball: [29, BR], cl: 26 })),
    f(5, P({ hip: [-3, 15], lean: 5, curl: 10, an: [6, 4], af: [-6, 4], hn: 'open', ...kneel, ht: 14, ball: [29, BR], cl: 28 })),
    f(3, P({ hip: [-3, 13], lean: 52, curl: 12, an: [70, 20], af: [60, 20], hn: 'open', ...kneel, helm: 'bare', ht: 10, ball: [29, BR], cl: 30, hat: { x: 30, h: 30, k: 'air' } })),
    f(18, P({ ...prone })),
    ...[0.3, 0.55, 0.8].map((d) => f(5, P({ ...prone }), { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
const prone = { hip: [-10, 5.5], lean: 86, curl: 2, an: [-84, 4], af: [96, 4], hn: 'open', hf: 'open', fn: [-39, 2, -90], ff: [-37, 1, -90], helm: 'down', ball: [29, BR], cl: 30, hat: { x: 46, h: 0, k: 'rest' } };
export const kind = () => R.kindOf(anims);
export const rig = R;

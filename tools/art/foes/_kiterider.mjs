// The Kite Rider (kind `kiterider`, atlas foe_sky) on the plate rig (tools/art/foes/_plate.mjs), with limbs of his own:
// a goblin of the ramparts riding the wind under a red war-kite. Small and wiry, a long hooked nose, a yellow eye, a
// tan leather flying cap with its brass goggles pushed up on the brow, a mustard scarf streaming back from the neck; a
// dark leather jerkin with a harness strapped over it, indigo breeches to the knee, bare green shins and long bare feet
// dangling. The harness hangs him by a strap from his back to the ring of a wooden bar slung under the kite, and his
// far hand keeps hold of the bar above his cap; the near hand is free, for the satchel of firepots at his hip.
// The kite is red cloth laced on a cross of wooden spars, a painted eye on its upper panel, a tail of rag bows; the
// cloth ripples back along it in the wind, the body swings a beat behind the kite and the legs a beat behind the body.
// He pulls a pot from the satchel, holds it out with its fuse spitting (the tell), and lets it fall; struck, the spar
// snaps, the kite folds over him and he drops out of the sky with it, and what lands is a goblin in a heap of red rag.
// Timing and the pot's point are the old clips' to the tick, in the sky family's form (`meta`; see bakePlatedAs).
import { plateRig, f, add, sub, len, dir, perp, lerp, clamp, local, px, unit, bayer, dot2, neg, L2, VOID, litSide, ribbon } from './_plate.mjs';
import { grid } from '../px.mjs';
import { FOES_ELEMENTS as E, PHOBOS as PH, FOES_DEAD as FD, ENV } from '../palette.mjs';

const KI = E.kite, GR = E.grem, ST = E.storm, SC = E.gold, CR = E.cream, HF = E.hellfire, GA = E.gale;
const CL = PH.blood;   // the war-kite's cloth: Velscour's own blood red, stolen off a rampart
const LT = PH.leather, WD = ENV.wood, BR = ENV.gold, HP = FD.hemp;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const rot = (v, a) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const TAU = Math.PI * 2;

// ---- the head, facing forward (right): the cap round the back of the skull and down over the ear in a flap, the brass
// goggles pushed up on its brow, the green face under it: a heavy brow, the yellow eye, a long hooked nose, a wide
// mouth with one tooth up over the lip, a sharp chin. 1-5 the cap's leather (dark to lit); o O y the brass (shadow,
// body, glint); l L the lens; a s S T U the skin (shadow to lit); e the eye, k its pupil; n the mouth; w the tooth
const HEAD = { at: [5, 11], shear: 0.2, g: [
  '....12333.....',
  '..12344443....',
  '.12333oOOO....',
  '.1233oLLlO....',
  '12233oOOOTT...',
  '12233sSTTTTs..',
  '1223asSSekTT..',
  '1223asSSSSTTTU',
  '.122asSSSssTT.',
  '.112asnwnnn...',
  '..11asSSs.....',
  '....asSs......'] };
const HEADPAL = { 1: LT[1], 2: LT[2], 3: LT[3], 4: LT[4], 5: LT[5], o: BR[1], O: BR[3], y: BR[4], l: GA[1], L: GA[3],
  a: GR[1], s: GR[2], S: GR[3], T: GR[4], U: GR[5], e: BR[4], k: VOID, n: GR[0], w: CR[3] };
// the mouth wide open (struck, falling)
const GASP = { ...HEAD, g: HEAD.g.map((r, i) => (i === 9 ? '.112asnnnnn...' : i === 10 ? '..11asnnns....' : i === 11 ? '....asSs......' : r)) };

// ---- hands: long green fingers pixelled as grids at eight angles (as the rig's gauntlets are), the knuckles lit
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
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), GR[clamp(i - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));

// ---- the arms: bare, thin and green; a leather bracer laced on the forearm
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd);
  R.piece(L, sh, el, lit(perp(ua)), (t) => { const w = lerp(1.5, 1.1, t); return [w, -w]; }, {
    far, ramp: GR, a0: -0.8, a1: 0.5, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : 3),
  });
  // the forearm: the green wrist showing under a leather bracer laced from the elbow
  const wr = add(hd, uf, -1.4);
  R.piece(L, el, wr, lit(perp(uf)), (t) => { const w = t > 0.75 ? 1.05 : lerp(1.45, 1.3, t); return [w, -w]; }, {
    far, ramp: LT, a0: -0.4, a1: 0.4,
    extra: (aa, b, t, dl, dd) => (t > 0.75 ? col(GR, dl < 1 ? 4 : dd < 1 ? 1 : 3, far) : dl < 1 ? 4 : dd < 1 ? 1 : 3),
  });
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: indigo breeches to the knee, tied there; bare green shins; long bare feet with the toes curled
const FOOT = {
  flat: { at: [1, 0], g: ['.34...', '23444.', '122333'] },
  tip: { at: [1, 0], g: ['.34..', '2344.', '12344', '..123'] },
  hang: { at: [1, 0], g: ['.34', '234', '234.', '1234', '.123', '..12'] },
};
const FOOTI = {}; const footImg = (key, far) => FOOTI[key + far] || (FOOTI[key + far] = grid(FOOT[key].g, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), GR[clamp(i - (far ? 1 : 0), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(2.0, 1.7, t), -lerp(2.2, 1.7, t)], {
    far, ramp: ST, a0: -1.6, a1: 0.9,
    extra: (aa, b, t, dl, dd, l) => (aa > l - 0.2 ? 1 : dl < 1 ? 4 : dd < 1 ? 1 : dd < 1.8 ? 2 : 3),
  });
  R.piece(L, kn, an, fr, (t) => [lerp(1.0, 0.8, t), -lerp(1.2, 0.8, t) - Math.sin(clamp(t / 0.7) * Math.PI) * 0.4], {
    far, ramp: GR, a0: 0.2, a1: 0.6, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : 3),
  });
  const key = lg.pitch > 40 ? 'hang' : lg.pitch > 14 ? 'tip' : 'flat', ft = FOOT[key];
  L.blit(footImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (the rig's units: up the spine 0-18, forward / back): a pot belly, a hunched back, a thin neck
const prof = {
  front: (u) => (u < 3 ? 4.4 : u < 8 ? lerp(4.4, 5.8, Math.sin(((u - 3) / 5) * Math.PI / 2)) : u < 13 ? lerp(5.8, 4.6, (u - 8) / 5) : lerp(4.6, 2.8, (u - 13) / 5)),
  back: (u) => (u < 3 ? -4.6 : u < 12 ? lerp(-4.6, -6.2, (u - 3) / 9) : lerp(-6.2, -2.6, (u - 12) / 6)),
};

const R = plateRig({
  M: LT, k: 1, wide: 0.6, chest: 1, pauldron: 0, neck: 0.2, shN: -0.4, shF: 1.0, rim: 4,
  B: { T: 8.5, UA: 7.0, FA: 6.6, TH: 5.2, SH: 5.0, ANK: 1.0 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 15], lean: 12, curl: 6, anT: [6, 8], af: [-170, 10], fn: [4, 5, 62], ff: [-1, 6.5, 56], hn: 'open' },
  springs: { sc: ['neck', 0.14, 0.3, 1.6, 0.5] },
  torso: ({ u, v, df, db, s }) => {
    // breeches under the belt, the harness belt with its brass buckle at the front
    if (u < 4.4) return ST[db < 1 ? 1 : df < 1 ? 4 : df < 2.2 ? 3 : 2];
    if (u < 5.8) return df < 1.6 ? BR[u > 5.1 ? 4 : 2] : LT[db < 1 ? 0 : u > 5.3 ? 3 : 1];
    // the strap of the harness across the chest from the far shoulder to the near hip, a brass ring on it
    const sv = lerp(-3.4, 4.2, (17 - u) / 12);
    if (Math.abs(v - sv) < 0.95 && u > 5) { if (Math.abs(u - 11) < 0.9) return BR[v > sv ? 4 : 3]; return LT[v > sv ? 3 : 1]; }
    // the harness over his back: a strap down from the ring to the belt behind, and the band round him under the arms,
    // each a line of paler leather over the jerkin so the back does not run into one brown shell with the bag
    if (u > 6 && u < 15.5) { const bd = lerp(0.4, 3.8, (u - 6) / 9.5); if (Math.abs(db - bd) < 0.55) return LT[4]; if (Math.abs(db - bd - 1) < 0.45) return LT[0]; }
    if (v < sv - 1 && Math.abs(u - 12.2) < 0.55) return LT[4];
    // the jerkin, lit down its front, laced
    if (df < 1) return LT[u > 15 ? 3 : 4];
    if (db < 1) return LT[1];
    if (df < 2.2) return LT[3];
    return LT[2];
  },
  back: (L, ctx) => rigging(L, ctx),
  backSep: KI[0],
  over: (L, ctx) => satchel(L, ctx),
  front: (L, ctx) => { potInHand(L, ctx); if (ctx.p.wreck) wreck(L, (q) => ctx.T([q[0], -q[1]]), ctx.p.wreck); },
  glow: (L, ctx) => spark(L, ctx),
});
const { P } = R;
R.HELMS.gasp = GASP;

// ---- the kite: [x, h] in its own space (h up), turned th degrees about the crossing of its spars c; fold 0 open .. 1
// shut (the wings swing up together like a closed fan), tear 0 .. 1 (the fore spar snapped, the cloth there torn away)
const KP = { top: [1, 7.5], fr: [15, 1], bot: [0, -6.5], bk: [-14, 0] };
const RING = [-2.5, -9.5];
function kitePts(K) {
  const fo = K.fold || 0, tear = K.tear || 0;
  const fr = add(KP.fr, sub([3, 5], KP.fr), Math.max(fo, tear * 0.5)), bk = add(KP.bk, sub([-3, 4.5], KP.bk), fo * 0.9);
  const bot = add(KP.bot, [0.5, 1.5], fo), top = KP.top;
  const W = (q) => { const r = rot(q, K.th || 0); return [K.c[0] + r[0], K.c[1] + r[1]]; };
  return { top: W(top), fr: W(fr), bot: W(bot), bk: W(bk), x: W([0.5, 0.5 + fo * 2.5]), W };
}
function kite(L, s, K) {
  const pts = kitePts(K), ph = K.ph || 0, fo = K.fold || 0, tear = K.tear || 0;
  // the cloth: the two leeward edges belly and ripple, the wave running back along them; the windward ones are taut
  const edge = (a, b, n, amp, lag) => { const out = []; for (let i = 0; i <= n; i++) { const t = i / n, q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], d = unit(a, b), nn = [-d[1], d[0]];
    out.push(add(q, nn, Math.sin(t * Math.PI) * (amp + Math.sin(TAU * ph - t * 3 + lag) * 0.6 * (1 - fo * 0.5)))); } return out; };
  const outline = [...edge(pts.top, pts.fr, 6, -0.2, 0), ...edge(pts.fr, pts.bot, 6, -0.3, 1).slice(1), ...edge(pts.bot, pts.bk, 7, 0.9, 2).slice(1), ...edge(pts.bk, pts.top, 7, 1.0, 3).slice(1, -1)].map(s);
  const X = s(pts.x), Tp = s(pts.top), Bt = s(pts.bot), Fr = s(pts.fr), Bk = s(pts.bk);
  const side = (q, a, b) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
  const dsp = (q, a, b) => { const u = unit(a, b), d = sub(q, a), t = dot2(d, u); return t < -0.5 || t > len(sub(b, a)) + 0.5 ? 9 : Math.abs(d[0] * -u[1] + d[1] * u[0]); };
  const eye = s(pts.W([3.5, 3.2 - fo * 2]));
  const torn = (x, y) => tear > 0 && side([x + 0.5, y + 0.5], X, Fr) < 0 && Math.hypot(x + 0.5 - Fr[0], y + 0.5 - Fr[1]) < 3 + tear * 5 && bayer(x, y) < 0.2 + tear * 0.8;
  const inv = (q) => rot(sub([q[0] - s([0, 0])[0], -(q[1] - s([0, 0])[1])], K.c), -(K.th || 0));   // back into the kite's own space
  L.poly(outline, (x, y) => {
    const q = [x + 0.5, y + 0.5];
    if (torn(x, y)) return 0;
    // the spars under the cloth: a seam a tone down, the lacing over it
    if (dsp(q, Tp, Bt) < 0.5 || dsp(q, Bk, Fr) < 0.5) return CL[2];
    // the painted eye on the upper fore panel: an almond of pale ochre round a black pupil, a dark lid over it
    if (fo < 0.5) { const ex = (q[0] - eye[0]) / 3.8, ey = (q[1] - eye[1]) / 1.8; if (ex * ex + ey * ey < 1) return Math.abs(q[0] - eye[0] - 0.5) < 1 && Math.abs(q[1] - eye[1]) < 1 ? KI[0] : CR[3]; if (ex * ex + ey * ey < 1.8 && q[1] < eye[1]) return CL[1]; }
    // one sheet of cloth in the light: brightest along the upper fore edge, falling away to the trailing foot; a fold
    // of shadow runs back over it with the wind, deeper on the leeward half
    const l = inv(q); let v = 3.5 + l[1] * 0.09 + l[0] * 0.04 - fo * 0.7;
    v += Math.sin(TAU * ph + l[0] * 0.42 - l[1] * 0.15) * (l[0] < 0 ? 0.6 : 0.3);
    return CL[clamp(Math.floor(v), 1, 4)];
  });
  // the hem: lit along the windward top edge, dark round the rest
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length], n = Math.max(1, Math.ceil(len(sub(b, a)) * 2));
    for (let j = 0; j < n; j++) { const q = add(a, sub(b, a), j / n), x = Math.floor(q[0]), y = Math.floor(q[1]); if (!L.a(x, y) || torn(x, y)) continue;
      const nn = [-(b[1] - a[1]), b[0] - a[0]]; L.px(x, y, dot2(nn, L2) < -0.3 ? CL[5] : CL[1]); }
  }
  // the spar ends standing proud of the cloth at the corners
  for (const [p0, p1] of [[Tp, Bt], [Bk, Fr]]) { const u = unit(p0, p1); for (const [q, d] of [[p0, -1], [p1, 1]]) { if ((tear > 0.3 && q === Fr) || fo > 0.5) continue; for (let t = 0.5; t < 2; t += 0.5) { const r = add(q, u, d * t); px(L, r[0], r[1], WD[d < 0 ? 4 : 3]); } } }
  // the snapped spar: its broken end hanging out of the tear, pale where it split
  if (tear > 0.3) { const b = add(X, unit(X, Fr), 6 + tear * 2); for (let t = 0; t <= 1; t += 0.08) px(L, lerp(X[0], b[0], t), lerp(X[1], b[1], t), WD[t > 0.8 ? 5 : 3]); }
  return pts;
}
// the tail: a cord from the kite's foot trailing back and down, three rag bows knotted on it, the wave running down it
function tail(L, s, K) {
  const pts = kitePts(K), ph = K.ph || 0, fo = K.fold || 0, rise = K.tailRise || 0;
  const nodes = [pts.bk]; for (let j = 1; j <= 6; j++) nodes.push(add(nodes[j - 1], [-2.9 + fo * 1.2, -0.9 + rise + Math.sin(TAU * ph - j * 1.0) * (0.4 + j * 0.2)]));
  const S = nodes.map(s);
  for (let j = 0; j + 1 < S.length; j++) for (let t = 0; t < 1; t += 0.2) px(L, lerp(S[j][0], S[j + 1][0], t), lerp(S[j][1], S[j + 1][1], t), HP[2]);
  for (const j of [2, 4, 6]) { const c = S[j], B = j === 4 ? SC : CL, up = Math.sin(TAU * ph - j * 1.0) > 0 ? -1 : 0, x = Math.round(c[0]), y = Math.round(c[1]);
    for (const [dx, dy, i] of [[-1, up, 3], [0, 0, 2], [1, -1 - up, 3], [1, 0, 2], [-1, 1 + up, 2]]) L.px(x + dx, y + dy, B[i]); }
}
// a straight cord between two points
const cord = (L, a, b, c) => { const n = Math.ceil(len(sub(b, a)) * 2); for (let j = 0; j <= n; j++) { const q = add(a, sub(b, a), j / n); px(L, q[0], q[1], c); } };
// a bridle line gone slack: it sags under its own weight between its ends (screen y down)
const slack = (L, a, b, sag) => { const n = Math.ceil(len(sub(b, a)) * 2) + 2; for (let j = 0; j <= n; j++) { const t = j / n, q = add(a, sub(b, a), t); px(L, q[0], q[1] + Math.sin(t * Math.PI) * sag, HP[1]); } };
// a snapped bridle line hanging from the kite: it falls away and curls back in the wind as the wreck drops
const hang = (L, a, n, k, ph) => { let q = a; for (let j = 1; j <= n * 2; j++) { const t = j / (n * 2), nq = add(q, [-0.3 + Math.sin(TAU * ph + t * 4 + k) * 0.35, 0.5]); px(L, nq[0], nq[1], HP[1]); q = nq; } };
// what hangs under the kite: the bridle cords from the spar ends to a ring, the wooden toggle on it that his far fist
// holds, the strap from it down to the harness on his back; the scarf from his neck streaming back
function rigging(L, ctx) {
  const { T, g, p } = ctx, K = p.kite;
  const s = (q) => T([q[0], -q[1]]);
  if (K) {
    const pts = kite(L, s, K); tail(L, s, K);
    const ring = s(p.ring), fo = K.fold || 0;
    if (p.letGo) for (const [q, k] of [[pts.bk, 1], [pts.fr, -1]]) hang(L, s(q), 6 + k, k, K.ph || 0);
    else for (const q of [pts.bk, pts.fr]) slack(L, s(q), ring, fo * 3);
    if (!p.letGo) {
      const bk = T(g.at(R.B.T * 0.7, -2.6)), gp = s(p.grip); for (const [a, b] of [[ring, gp], [gp, bk]]) { cord(L, a, b, LT[1]); cord(L, add(a, [1, 0]), add(b, [1, 0]), LT[3]); }
      const x = Math.round(ring[0]), y = Math.round(ring[1]); for (let dx = -2; dx <= 2; dx++) { L.px(x + dx, y, WD[dx < 0 ? 4 : 3]); L.px(x + dx, y + 1, WD[2]); }
    }
  }
  scarf(L, ctx);
}
function scarf(L, { T, g, p }) {
  const ph = p.kite ? p.kite.ph || 0 : p.ph || 0, a = clamp(p.sc || 0, -6, 10) * 1.5, root = g.at(R.B.T * 0.95, -0.8), up = p.scarfUp || 0;
  const n = [root]; for (let j = 1; j <= 3; j++) n.push(add(n[j - 1], [-2.6, 0.3 - up - a * 0.05 + Math.sin(TAU * ph - j * 1.3) * 0.6 * j * 0.6]));
  ribbon(L, n.map(T), [2.2, 2.0, 1.6, 1.0], (sx, u) => SC[u > 7 ? (sx < 0 ? 2 : 1) : sx < -0.25 ? 3 : sx > 0.5 ? 1 : 2]);
}
// the kite come down: a crumpled heap of red cloth across his legs, its folds lit on their tops, the snapped spar
// standing out of it, the tail trailing on the floor behind
function wreck(L, s, W) {
  const [x0, w] = W, top = (x) => { const t = (x - x0) / w; return t < 0 || t > 1 ? -1 : 2.5 + Math.sin(t * Math.PI) * 5 + Math.sin(t * 9.4) * 1.2; };
  for (let x = Math.floor(x0); x <= Math.ceil(x0 + w); x++) { const hTop = top(x + 0.5); if (hTop < 0) continue;
    for (let h = 0; h < hTop; h++) { const q = s([x, h + 1]), d = hTop - h, fold = Math.sin((x - x0) * 0.95 + h * 0.5); L.px(Math.round(q[0]), Math.round(q[1]), d < 1 ? CL[fold > -0.2 ? 4 : 3] : CL[h < 1.2 ? 1 : fold > 0.4 ? 3 : 2]); } }
  const a = s([x0 + w * 0.55, 4]), b = s([x0 + w * 0.55 + 7, 13]); for (let t = 0; t <= 1; t += 0.08) { const q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; px(L, q[0], q[1], WD[t > 0.85 ? 5 : 3]); px(L, q[0] + 1, q[1], WD[2]); }
  const c = s([x0 + w * 0.2, 1]); for (let j = 0; j < 9; j++) L.px(Math.round(c[0]) - 3 - j, Math.round(c[1]) - (j % 4 === 2 ? 1 : 0), HP[2]);
  for (const [dx, B] of [[-5, CL], [-10, SC]]) for (const [ex, ey, i] of [[-1, 0, 3], [0, 0, 2], [1, -1, 3], [1, 0, 2]]) L.px(Math.round(c[0]) + dx + ex, Math.round(c[1]) + ey, B[i]);
}
// the satchel at his near hip, two pots in it with their fuses up
function satchel(L, { T, g, p }) {
  if (p.noBag) return;
  const c = T(g.at(-1.6, 1.2)), x0 = Math.round(c[0]) - 2, y0 = Math.round(c[1]) - 1;
  const b0 = T(g.at(2.6, -0.6)); for (let t = 0; t <= 1; t += 0.2) L.px(Math.round(lerp(b0[0], x0 - 1, t)), Math.round(lerp(b0[1], y0 + 1, t)), LT[3]);
  const pot = (x, y) => { for (const [dx, dy, i] of [[0, 0, 3], [1, 0, 4], [-1, 1, 2], [0, 1, 3], [1, 1, 3], [2, 1, 2]]) L.px(x + dx, y + dy, KI[i]); L.px(x + 1, y - 1, CR[2]); };
  if ((p.pots ?? 2) > 1) pot(x0, y0 - 1);
  if ((p.pots ?? 2) > 0) pot(x0 + 3, y0);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { if (y === 4 && (x === 0 || x === 5)) continue; L.px(x0 - 1 + x, y0 + 1 + y, y === 0 ? LT[4] : x === 5 || y === 4 ? LT[1] : x === 0 ? LT[3] : LT[2]); }
  L.px(x0 + 2, y0 + 2, BR[3]); L.px(x0 + 3, y0 + 2, BR[2]);
}
// the pot in his near hand, held by its neck; a spark at the fuse's end when it is lit
const potAt = (ctx) => { const hd = ctx.T(ctx.g.armN.hand); return [Math.round(hd[0]) + 1, Math.round(hd[1]) + 3]; };
function potInHand(L, ctx) {
  const { p } = ctx; if (!p.pot) return;
  const [x, y] = potAt(ctx);
  for (const [dx, dy, i] of [[-1, -1, 3], [0, -1, 4], [1, -1, 3], [-2, 0, 2], [-1, 0, 3], [0, 0, 4], [1, 0, 3], [2, 0, 2], [-2, 1, 1], [-1, 1, 2], [0, 1, 3], [1, 1, 2], [2, 1, 1], [-1, 2, 1], [0, 2, 1], [1, 2, 1]]) L.px(x + dx, y + dy, KI[i]);
  L.px(x, y - 2, CR[2]); L.px(x + 1, y - 3, CR[3]);
}
function spark(L, ctx) {
  const { p } = ctx; if (!p.pot || !p.lit) return;
  const [x, y] = potAt(ctx), q = [x + 1, y - 4];
  if (p.lit < 2) { for (const [dx, dy, c] of [[0, 0, HF[4]], [1, -1, HF[3]], [-1, -1, HF[2]], [1, 1, HF[2]]]) L.px(q[0] + dx, q[1] + dy, c); return; }
  // the lit fuse: a four-point star five pixels across, the core pale, the arms yellow going to orange
  L.px(q[0], q[1], HF[5]);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { L.px(q[0] + dx, q[1] + dy, HF[4]); L.px(q[0] + dx * 2, q[1] + dy * 2, HF[3]); }
}

// ---- the poses. The kite flies at kc [x, h], turned th; its bridle meets at the ring 11.5 under it and behind, and his
// far fist holds the toggle there above his cap; `pose` places them and the far arm together
function pose(o) {
  const kc = o.kc || [1, 46.5], kite = { c: kc, th: o.th || 0, ph: o.ph || 0, fold: o.fold || 0, tear: o.tear || 0, tailRise: o.tailRise || 0 };
  const ring = o.ring || add(kc, RING), grip = [ring[0] - 3, ring[1] - 4.5];
  const { kc: _a, th: _b, ph: _c, fold: _d, tear: _e, tailRise: _g, ring: _r, ...rest } = o;
  return P({ afT: grip, hf: 'fist', ...rest, kite, ring, grip });
}

function anims() {
  // the drift: the kite rides the wind and bobs, the body hangs a quarter beat behind it and the legs a quarter beat
  // behind the body; the cloth ripples back along the kite and the tail waves
  const cyc = (i, o) => { const t = i / 4, ky = Math.sin(TAU * t) * 1.2, by = Math.sin(TAU * (t - 0.25)) * 1.0, bx = Math.sin(TAU * (t - 0.25)) * 0.7, lx = Math.sin(TAU * (t - 0.5));
    return pose({ kc: [1 + o.kx, 46.5 + ky], th: o.th + Math.sin(TAU * t) * 1.5, ph: t, hip: [bx, 15 + by], lean: o.lean + bx * 2, curl: 6,
      fn: [4 + o.legX + lx * 1.4, 5 + by + Math.max(0, -lx) * 0.6, 62], ff: [-1 + o.legX - lx * 1.1, 6.4 + by + Math.max(0, lx) * 0.5, 56],
      anT: o.anT ? [o.anT[0] + bx, o.anT[1] + by] : undefined, an: o.an, hn: o.hn || 'open', ht: o.ht ?? 2 }); };
  const idle = { loop: true, frames: [0, 1, 2, 3].map((i) => f(8, cyc(i, { kx: 0, th: 0, lean: 12, legX: 0, anT: [6, 9] }))) };
  const move = { loop: true, frames: [0, 1, 2, 3].map((i) => f(8, cyc(i, { kx: 1, th: 4, lean: 16, legX: -2.5, an: [-25 + Math.sin(TAU * i / 4) * 6, 30], ht: 4 }))) };

  // the pot: he dips into the satchel and brings one out; holds it out before him, the fuse spitting, looking down at
  // you (the tell: the face clear above the hand); lets it fall (the hand opens low, the pot is the missile now); the
  // arm swings back and he rides on
  const a0 = pose({ kc: [1, 47], ph: 0.2, hip: [0, 16], lean: 16, curl: 8, anT: [3, 12], hn: 'fist', pot: 1, lit: 1, pots: 1, fn: [3, 5.4, 62], ff: [-2, 6.6, 55], ht: 8 });
  const a1 = pose({ kc: [0, 47.5], th: -2, ph: 0.4, hip: [-1, 16.5], lean: 8, curl: 4, anT: [7, 24], hn: 'fist', pot: 1, lit: 2, pots: 1, fn: [2, 6, 60], ff: [-3, 7.2, 52], ht: 12 });
  const a2 = pose({ kc: [1, 47], th: 2, ph: 0.6, hip: [1, 16], lean: 20, curl: 8, anT: [3, 10], hn: 'open', pots: 1, fn: [5, 5, 64], ff: [0, 6.2, 58], ht: 14 });
  const a3 = pose({ kc: [1, 46.5], th: 1, ph: 0.8, hip: [0, 15.5], lean: 14, curl: 6, anT: [4, 12], hn: 'open', pots: 1, fn: [5.5, 5.2, 62], ff: [0, 6.4, 56], ht: 4 });
  const attack = { loop: false, meta: { hit: 2, at: [4, -7] }, frames: [f(10, a0), f(12, a1), f(4, a2), f(12, a3)] };
  // hurt: the blow swings him back under the ring, the legs flung on ahead, the head snapped back; he swings back
  const hurt = { loop: false, frames: [
    f(3, pose({ kc: [0, 47.5], th: -6, ph: 0.5, hip: [-3, 16.5], lean: -4, curl: -2, an: [60, 30], hn: 'open', fn: [8, 7, 40], ff: [3, 8, 30], ht: -12, helm: 'gasp' })),
    f(6, pose({ kc: [1, 47], th: -2, ph: 0.7, hip: [-1, 16], lean: 8, curl: 4, anT: [6, 9], hn: 'open', fn: [6, 5.6, 55], ff: [1, 6.8, 50], ht: 0 })),
  ] };
  // death: the blow snaps the fore spar and the cloth there tears; the kite folds shut over him and he drops, hanging on;
  // he lets go and falls under the red rag of it, the pots spilling; he comes down on his back with the wreck of the
  // kite over his legs, and goes
  const d0 = pose({ kc: [0, 48], th: -8, ph: 0.3, tear: 0.6, hip: [-2, 16.5], lean: -8, curl: -4, an: [140, 30], hn: 'open', fn: [7, 7, 35], ff: [2, 8.5, 30], ht: -14, helm: 'gasp' });
  const d1 = pose({ kc: [-1, 45], th: -16, ph: 0.6, tear: 1, fold: 0.55, tailRise: 1, hip: [0, 16], lean: 4, curl: 2, an: [170, 10], hn: 'open', fn: [5, 6, 50], ff: [0, 7, 45], ht: -10, helm: 'gasp' });
  const d2 = pose({ kc: [-3, 42], th: -26, ph: 0.9, tear: 1, fold: 0.95, tailRise: 1.6, hip: [0, 14], lean: -20, curl: -6, an: [190, 20], hn: 'open', fn: [8, 9, 20], ff: [4, 6, 10], ht: -10, helm: 'gasp', scarfUp: 1.5 });
  const d3 = P({ kite: { c: [-12, 34], th: -50, ph: 0.2, fold: 1, tear: 1, tailRise: 1.4 }, ring: [-6, 24], letGo: 1, hip: [0, 11], lean: -64, curl: -10, an: [160, 30], af: [-150, 30], hn: 'open', hf: 'open', fn: [9, 13, 0], ff: [6, 10, -10], ht: -6, helm: 'gasp', pots: 0, scarfUp: 2, spill: 1 });
  const heap = { hip: [-1, 4], lean: -84, curl: -6, an: [150, 40], af: [-120, 50], hn: 'open', hf: 'open', fn: [9, 6, -20], ff: [5, 3, -30], ht: 0, helm: 'side', hx: -2, pots: 0, noBag: 1, ph: 0.5 };
  const d4 = P({ kite: { c: [-14, 36], th: -70, ph: 0.6, fold: 1, tear: 1, tailRise: 2 }, ring: [-8, 26], letGo: 1, hip: [0, 10], lean: -96, curl: -12, an: [150, 50], af: [-130, 40], hn: 'open', hf: 'open', fn: [11, 10, -20], ff: [8, 6, -34], ht: -4, helm: 'gasp', pots: 0, scarfUp: 3, spill: 1 });
  const d5 = P({ ...heap, wreck: [-4, 20] });
  const death = { loop: false, frames: [f(5, d0), f(6, d1), f(6, d2), f(6, d3), f(6, d4), f(6, d5, { o: { dissolve: 0.2 } })] };
  return { idle, move, attack, hurt, death };
}
export const kind = () => ({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.kiterider._polish = { lift: 0, spread: false }; } });
export const rig = R;

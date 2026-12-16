// The Drowned Bosun (kind `bosun`, atlas foe_deep) on the plate rig (tools/art/foes/_plate.mjs), with limbs of his own:
// no knight, a ship's bosun the sea gave back to the aqueduct. A short, thick man gone soft and blue-white with the
// water in him: a knitted watch cap faded to a dull red pulled down to his brow, black hair plastered under it with a
// bit of weed caught in it, a swollen face with a heavy brow, a sunk milky eye, a short thick nose, a slack mouth and a
// grey fringe of whisker along the jaw; a navy reefer jacket worn open over a striped jersey, the wool gone black-heavy
// and shining wet across the shoulders, his bosun's call hanging on its lanyard over the stripes; canvas slops rolled
// to the shin, bloated bare calves and bare feet. Water drips off his hem and his fingers wherever he stands.
// He carries a barbed harpoon low at the trail, its point up at you, two more slung on his far side, and throws:
// the harpoon up to the shoulder, then drawn back high over his cap with the elbow behind his head (the eye clear),
// the free hand pointing at you and the front foot lifted; then the whole body thrown after it, the hand flung out
// open at the place the harpoon leaves from; he follows through, straightens empty-handed and reaches back over his
// shoulder for the next. He dies of the water in him: it runs out of his cuffs, his hem and the back of his cap in
// thin threads straight down (no more than a trickle at the corner of the mouth), the harpoon drops, his knees go and
// he sits down hard in the wet, sways, and goes over on his back, nose and chin up and his arms slack on the stone,
// the sea running out of him into a pool. Clip timing and points are the old
// clips' to the tick, in the deep family's form (`meta`; see bakePlatedAs).
import { plateRig, f, add, sub, len, perp, unit, lerp, clamp, ribbon, dot2, neg, L2, local, bar, litSide, snapU, dir, px, SM } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { grid } from './_garrison.mjs';
import { FOES_ELEMENTS as E, ENV, HERO, PHOBOS, ARMS, ZOMBIE } from '../palette.mjs';

const SK = E.drown, WO = E.wool, BA = E.barn, KP = E.kelp, WA = E.water, CP = E.web, IK = E.ink;
const WD = ENV.wood, GD = ENV.gold, IR = HERO.iron, SV = ARMS.silver, RP = PHOBOS.rope, CV = ZOMBIE.rag;
const K = 0.82;
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
const frontOf = (a, m, b, fb) => { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); };

// ---- the head, facing forward (right), small on his thick shoulders: the watch cap pulled down to the brow (q r R P
// its knit, dark to lit), its turned-up cuff (n B b) standing a pixel proud of it; under it black hair plastered flat at
// the back (h) with a bit of weed caught in it (u v) inside the outline; the face swollen and lit from above and before
// (a s S T W, shadow to glint), a heavy brow, a small sunk eye (o the brow, X the milky white, i the pupil), a short thick nose,
// the slack mouth (m) and a jowl, a grey fringe of whisker along the jaw (d D)
const HEAD = { at: [5, 11], shear: 0.2, g: [
  '...qrrRRP...',
  '..qrrrrRRP..',
  '.qrrrrrRRRP.',
  '.nBBBBBBBBBn',
  '.nbbbbbbbbn.',
  '.hhuhSsoooT.',
  '.hhvSThXiTT.',
  '.hhhsThSTTWW',
  '..hassSTTsSa',
  '..aadsSammT.',
  '...adddSTSa.',
  '...addDDDD..'] };
// the same head lying face up on the stone, the crown to the left and the neck to the right, the back of the head on
// the floor: the cap, the brow, the milky eye under it, the nose standing up two pixels, the slack mouth sunk between
// it and the chin, the whiskers down the jaw
const SUPINE = { at: [12, 5], g: [
  '.......W....',
  '.......Ws.T.',
  '..PBnToWTmSD',
  '.PRBboasSmSD',
  'PRRBboasTaTD',
  'RRRBboshSsSD',
  'RrrBbSWhssdd',
  'rrrBbhTTsadD',
  'qrrBbuvsaaad',
  '.qrBbhhhha..',
  '..qnnhhh....'] };
const HEADPAL = { q: CP[1], r: CP[2], R: CP[3], P: CP[4], n: CP[0], b: CP[2], B: CP[3], h: IK[1], u: KP[2], v: KP[4],
  a: SK[1], s: SK[2], S: SK[3], T: SK[4], W: SK[5], o: SK[0], i: IK[0], X: HERO.shirt[3], m: IK[1], d: BA[2], D: BA[3] };

// ---- hands: swollen, pale, the fingers fat; pixelled as grids at eight angles (1-4 shadow to lit)
const HANDS = {
  fist: { r: ['2344.', '23444', '12343', '.122.'], dr: ['23...', '2344.', '12344', '.2343', '..12.'], d: ['2334', '2344', '2343', '.22.'] },
  open: { r: ['2344..', '234444', '123333', '.1.2..'], dr: ['23....', '2344..', '.23443', '..1332', '...2..'], d: ['233', '2344', '2.33', '2.3.'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), SK[clamp(i - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

// ---- the arms: the reefer's sleeves, full and sodden, lit along the top, a wide cuff at the wrist, the swollen hand
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd);
  R.piece(L, sh, el, lit(perp(ua)), (t) => { const w = lerp(2.9, 2.5, t); return [w, -w - 0.3]; }, {
    far, ramp: WO, a0: -1.4, a1: 0.6, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2.2 ? 3 : 2),
  });
  const wr = add(hd, uf, -1.8);
  R.piece(L, el, wr, lit(perp(uf)), (t) => { const w = lerp(2.3, 2.6, t); return [w, -w]; }, {
    far, ramp: WO, a0: -0.8, a1: 0.4, extra: (aa, b, t, dl, dd, l) => (aa > l - 1.4 ? (dl < 1 ? 3 : 1) : dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: canvas slops, wide in the thigh and dark with water, rolled up under the knee; the bare calf below,
// bloated, and the bare foot (up: lying on his back, the heel on the stone and the toes to the roof)
const FEET = {
  flat: { at: [2, 1], g: ['.33.....', '.233....', '12333...', '.2223334'] },
  tip: { at: [2, 1], g: ['.34....', '.2344..', '.12344.', '..1234.', '...123.'] },
  heel: { at: [2, 1], g: ['.34...3', '.2344344', '123344.', '.122...'] },
  down: { at: [2, 1], g: ['.34.', '.244', '.234', '.234', '..23', '..2.'] },
  up: { at: [1, 3], g: ['...4', '..34', '.234', '2333', '122.'] },
};
const FI = {}; const footImg = (key, far) => FI[key + far] || (FI[key + far] = grid(FEET[key].g, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), SK[clamp(i - (far ? 1 : 0), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  const ls = len(sub(an, kn)), us = unit(kn, an), rq = add(kn, us, ls * 0.4);
  // the bare shin and its swollen calf
  R.piece(L, rq, an, fr, (t) => [lerp(1.5, 1.2, t), -(lerp(1.4, 1.1, t) + Math.sin(clamp(t / 0.7) * Math.PI) * 0.8)], {
    far, ramp: SK, a0: -1, a1: 0.6, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 2 : 3),
  });
  // the slops: the thigh, then the leg below the knee to its roll
  R.piece(L, hp, kn, fr, (t) => [lerp(3.2, 2.7, t), -lerp(3.6, 2.9, t)], {
    far, ramp: CV, a0: -1.6, a1: 0.9, extra: (aa, b, t, dl, dd) => (dl < 1 ? 3 : dd < 1 ? 1 : 2),
  });
  R.piece(L, kn, rq, fr, (t) => [lerp(2.7, 2.9, t), -lerp(2.9, 3.1, t)], {
    far, ramp: CV, a0: -0.4, a1: 0.6, extra: (aa, b, t, dl, dd, l) => (aa > l - 1.5 ? (aa > l - 0.5 ? 1 : dl < 1.5 ? 4 : 3) : dl < 1 ? 3 : dd < 1 ? 1 : 2),
  });
  const key = lg.pitch > 80 ? 'up' : lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = FEET[key];
  L.blit(footImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (up the spine 0-18, forward / back in px): the water-swollen belly low in front, a round
// stooped back, the jacket's collar up at the nape
const prof = {
  front: (u) => (u < 3 ? 4.4 : u < 8 ? lerp(4.4, 6.0, Math.sin(((u - 3) / 5) * Math.PI / 2)) : u < 12 ? lerp(6.0, 5.4, (u - 8) / 4) : u < 15.5 ? lerp(5.4, 4.8, (u - 12) / 3.5) : lerp(4.8, 3.0, (u - 15.5) / 2.9)),
  back: (u) => (u < 3 ? -4.6 : u < 8 ? lerp(-4.6, -4.4, (u - 3) / 5) : u < 15 ? lerp(-4.4, -5.8, (u - 8) / 7) : lerp(-5.8, -3.2, (u - 15) / 3.4)),
};
// the jersey's stripes, level on the screen and run under the cloth on both sides of the opening: a row of a dulled
// sea-washed white (kept below the red of the cap), a row of navy
const JW = E.gargo[5];
const stripe = (y) => ((y & 1) === 0 ? JW : WO[1]);
// how far in from the front edge the open jacket shows jersey, up the spine; the far lapel covers the first pixel and
// the near lapel the last, so the stripes end under cloth on both sides
const opening = (u) => (u > 16.2 ? 3.8 : u > 2 ? lerp(4.2, 6, (u - 2) / 14.2) : 0);

// ---- weed: a wet strand hanging from q under its own weight, bent by sway
function strand(L, q, l, sw, w = 1.8) {
  const n = Math.max(2, Math.round(l / 3)), pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([q[0] + sw * t * t * l * 0.12, q[1] + t * l]); }
  ribbon(L, pts, pts.map((_, i) => lerp(w, 1, i / n)), (s, u) => (s > 0.3 ? KP[4] : s < -0.4 ? KP[1] : KP[u > l * 0.6 ? 2 : 3]), { flat: true });
  return pts[n];
}
// a drop falling straight down: two pixels, the lit one on top
const drop = (L, x, y) => { L.px(Math.round(x), Math.round(y), WA[4]); L.px(Math.round(x), Math.round(y) + 1, WA[3]); };

// ---- the harpoon, measured along its shaft from the hand (u toward the head): the butt lashed with line, the ash
// shaft lit down one side, the iron socket, the leaf of the head with its two barbs swept back
const NB = 8, NS = 17, NH = 6;
function harpoon(L, h, u, p) {
  if (p && p.grip !== undefined) h = add(h, u, NB - p.grip);   // held nearer the butt (the grip, px from it)
  const n = perp(u), lt = litSide(n);
  bar(L, h, u, -NB, NS, 0.55, (t, s) => (t < -NB + 4.4 && t > -NB + 0.6 ? (Math.floor((t + NB) / 1.5) % 2 ? RP[4] : RP[3]) : s > 0 ? WD[4] : WD[2]));
  bar(L, add(h, u, NS), u, 0, 2, 1.1, (t, s) => IR[s > 0.4 ? 4 : s > -0.4 ? 3 : 1]);
  bar(L, add(h, u, NS + 2), u, 0, NH, 1.4, (t, s) => { const hw = lerp(1.3, 0.1, t / NH); if (Math.abs(s) > hw) return 0; return t > NH - 1.2 ? IR[4] : s > 0 ? IR[4] : IR[2]; });
  for (const sd of [-1, 1]) for (let t = 0; t <= 1; t += 0.2) { const q = add(add(h, u, NS + 2.4 - t * 2.4), n, sd * lerp(1, 3.2, t)); px(L, q[0], q[1], sd * lt > 0 ? IR[4] : IR[2]); }
}

// ---- water: the pool spreading on the floor (two rows lying on it, the upper lit), a sheet falling straight down
function pool(L, F, x0, x1) {
  const y = F.oy, X0 = Math.floor(x0), X1 = Math.ceil(x1);
  for (let x = X0; x <= X1; x++) {
    const e = Math.min(x - X0, X1 - x);
    L.px(x, y - 1, WA[e < 2 ? 1 : 2]);
    if (e >= 2) L.px(x, y - 2, e > 3 && (x - X0) % 9 > 5 ? WA[3] : WA[1]);
  }
}
function sheet(L, F, q, w, ln = 0, to = F.oy - 2) {
  const x = Math.round(q[0]), y0 = Math.round(q[1]), fy = Math.round(to);
  if (y0 >= fy - 1) return;
  // a gush off the lip, then breaking up into drops as it falls, a splash where it lands
  for (let y = y0; y < fy; y++) {
    const d = y - y0;
    if (d > 5 && (d + ln) % 5 > 2) continue;
    const gl = d < 2 || (d > 5 && (d + ln) % 5 === 0);
    for (let i = 0; i < (d > 5 ? 1 : w); i++) L.px(x + i, y, WA[gl && i === 0 ? 4 : 3]);
  }
  if (fy >= F.oy - 2) { L.px(x - 1, fy - 1, WA[3]); L.px(x + w, fy - 1, WA[3]); }
}
// a thread of water one pixel wide running straight down from q to the floor: a short run off the cloth, then drops,
// each two pixels with a bright head; ln steps the drops along from frame to frame
function thread(L, F, q, ln = 0) {
  const x = Math.round(q[0]), y0 = Math.round(q[1]), fy = F.oy - 2;
  for (let y = y0; y < fy; y++) {
    const d = y - y0, k = (d + ln) % 4;
    if (d < 3) { L.px(x, y, WA[3]); continue; }
    if (k === 0) L.px(x, y, WA[4]); else if (k === 1) L.px(x, y, WA[3]);
  }
  if (y0 < fy - 1) L.px(x + 1, fy - 1, WA[3]);
}
// the sea running out of all of him: off both cuffs, off the hem front and back, off the back of the cap; at the
// mouth only a trickle at the corner
function seep(L, F, T, g, head, ln) {
  const cuff = (a) => T(add(a.hand, unit(a.el, a.hand), -1.8)), hem = (v) => T(add(add(g.hip, neg(g.u1), 5), g.f1, v));
  for (const [q, o] of [[cuff(g.armN), 0], [cuff(g.armF), 2], [hem(3.6), 1], [hem(-4.4), 3]]) thread(L, F, add(q, [0, 1]), ln + o);
  if (head) {
    thread(L, F, [head.x + 1, head.y + 6], ln + 2);
    const m = mouthOf(head); if (m) { L.px(m[0], m[1], WA[3]); L.px(m[0], m[1] + 1, WA[4]); }
  }
}
// where the mouth is in the head as drawn (the last row with mouth in it, its front end)
function mouthOf(head) {
  const g = head.H.g; let at = null;
  g.forEach((row, r) => { const c = row.lastIndexOf('m'); if (c >= 0) at = [head.x + c, head.y + r + 1]; });
  return at;
}
// the throw's trail: one line along the harpoon's flight from the open hand toward where it leaves, pale at its far
// end and breaking into two-pixel dashes over the half nearest the hand
function trail(L, T, tr) {
  const a = T(tr.a), b = T(tr.b), l = len(sub(b, a)), u = unit(a, b);
  for (let t = 0; t <= l; t += 0.5) {
    const q = add(a, u, t), k = t / l;
    if (k < 0.5 && Math.floor(t) % 4 > 1) continue;
    px(L, q[0], q[1], SM[k > 0.7 ? 3 : 2]);
  }
}

const R = plateRig({
  M: [IK[1], WO[0], WO[1], WO[2], WO[3], WO[4], SK[5]], k: K, wide: 1, chest: 1, pauldron: 0, neck: 0.4, shN: -3.2, shF: 1.4,
  B: { T: 14, UA: 7.4, FA: 6.8, TH: 11.5, SH: 14, ANK: 3 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 26], lean: 6, curl: 5, anT: [3, 24], w: 124, hn: 'fist', afT: [-4, 20], hf: 'open', fn: [5, 0, 0], ff: [-6, 0, 0] },
  wlen: NS + NH + 2,
  springs: { cs: ['hip', 0.12, 0.28, 0.9, 0.4], wd: ['neck', 0.1, 0.22, 1.2, 0.5] },
  weapon: (L, h, u, p) => harpoon(L, h, u, p),
  // the reefer: open down the front over the striped jersey, its lapel rolled and lit along the opening; the collar
  // turned up at the nape; the wool black-heavy with water, its shoulders shining wet where the light falls on them
  torso: ({ u, df, db, y }) => {
    const jw = opening(u);
    if (u > 16.2) return db < 1.6 ? WO[u > 17.2 ? 2 : 1] : df < jw ? (u > 17 ? SV[2] : JW) : df < jw + 1.2 ? WO[4] : df < jw + 3 ? WO[4] : WO[2];
    if (jw && df < 1) return WO[3];
    if (df < jw) return stripe(y);
    if (db < 1) return WO[0];
    if (df < jw + 0.1) return WO[4];
    if (u < 1) return WO[1];
    if (u > 10 && df < jw + 3.6) return WO[4];
    if (u > 13 && db > 1.6) return u > 14.8 && db > 3 && db < 4.6 ? WA[3] : WO[4];
    if (df < jw + 3) return WO[3];
    return u > 9 && db < 2.6 ? WO[1] : WO[2];
  },
  // the jacket's skirt over the thighs, its tails a beat behind him
  skirt: (L, { T, g, p }) => {
    if (p.noSkirt) return;
    const sw = clamp(p.cs || 0, -3, 3), d = neg(g.u1), n = g.f1;
    local(L, T(g.hip), d, n, 12, (a, b) => {
      if (a < -3 || a > 5.5) return 0;
      const fr = 4.6 + Math.max(0, a) * 0.2 + sw * Math.max(0, a) / 6, bk = -4.8 - Math.max(0, a) * 0.25 + sw * Math.max(0, a) / 6;
      if (b > fr || b < bk) return 0;
      const df = fr - b, db = b - bk;
      if (a > 4.5) return WO[df < 1 ? 2 : 1];
      if (df < 1) return WO[3];
      if (db < 1) return WO[0];
      return df < 3 ? WO[3] : WO[2];
    });
  },
  // a strand of weed hung over the back of his collar (the spare harpoons ride slung on his far side, out of sight
  // behind him until he reaches back over his shoulder for one)
  back: (L, { T, g, p }) => {
    if (!p.noWeed) strand(L, T(g.at(16.6, -4.4)), 8, clamp((p.wd || 0) - 2, -4, 2), 2);
  },
  // the bosun's call on its lanyard, hanging over the stripes of the jersey
  over: (L, { T, g, p }) => {
    if (p.noCall) return;
    const a = T(g.at(16.8, 2.6)), c = T(g.at(12.6, 3.8));
    for (let t = 0; t <= 1; t += 0.15) { const q = [lerp(a[0], c[0], t), lerp(a[1], c[1], t)]; px(L, q[0], q[1], RP[1]); }
    const x = Math.round(c[0]), yy = Math.round(c[1]);
    L.px(x - 1, yy + 1, GD[2]); L.px(x, yy + 1, GD[3]); L.px(x, yy, GD[2]); L.px(x + 1, yy + 1, GD[4]); L.px(x + 1, yy + 2, GD[2]);
  },
  glow: (L, { F, T, g, p, head }) => {
    if (p.pool) pool(L, F, F.ox + p.pool[0], F.ox + p.pool[1]);
    if (p.seep !== undefined) seep(L, F, T, g, head, p.seep);
    if (p.drip !== undefined) {
      const hem = T(g.at(-5.4, -4.4)), fy = F.oy - 2, y = hem[1] + 1 + p.drip * 4;
      if (y < fy) drop(L, hem[0], y); else for (let i = -1; i <= 1; i++) L.px(Math.round(hem[0]) + i, fy + 1, WA[i ? 2 : 3]);
      const hd = T(g.armF.hand), y2 = hd[1] + 3 + ((p.drip + 2) % 4) * 3;
      if (y2 < fy) drop(L, hd[0], y2);
    }
    if (p.spray) for (const [x, h] of p.spray) { const q = T([x, -h]); drop(L, q[0], q[1]); }
    if (p.trail) trail(L, T, p.trail);
  },
});
const { P, stepFoot } = R;
R.HELMS.supine = SUPINE;
// a planted foot stays on its pixel of the floor (the distance carried is placed rounded); the heel peels on the last
// planted frame about the toe
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, 0, 0] : j === W.pl - 1 ? [x, 1, 16] : q; };

function anims() {
  const H = R.cfg.stand.hip[1];
  // idle: he stands under the weight of the water in him, the head lolling and coming up; water runs off his hem
  const idle = { loop: true, frames: [
    f(14, P({ drip: 0 })),
    f(14, P({ hip: [0, H - 1], anT: [5, 20], ht: 5, drip: 1 })),
    f(14, P({ hip: [0, H - 1], lean: 7, anT: [5, 20], ht: 7, drip: 2 })),
    f(14, P({ ht: 2, drip: 3 })),
  ] };
  // walk: a heavy, flat-footed shamble, each foot planted five frames of eight against the pace (0.286 px a tick, 7
  // ticks a frame), swung through 4-5 px off the floor; the harpoon carried low at the trail
  const W = { adv: 2, x0: 5, n: 8, pl: 5, lift: [4, 5, 4] }, pl = planter(W);
  const bob = [-1, 0, 0, 0, -1, 0, 0, 0], sway = [0, 1, 1, 0, 0, -1, -1, 0];
  const move = { loop: true, meta: { speed: 0.286 }, frames: Array.from({ length: 8 }, (_, i) => f(7, P({
    hip: [0, H + bob[i]], lean: 8, fn: pl(i), ff: pl(i + 4), anT: [5 + sway[i], 21 + bob[i]], afT: [-4 - sway[i] * 2, 20 + bob[i]], ht: i % 4 === 0 ? 5 : 2, drip: i % 4,
  }), { adv: 2 })) };
  // the throw: the harpoon brought up to the shoulder, the weight going back; the tell: drawn back high over the cap
  // with the elbow behind his head (the eye clear), the free hand pointing at you, the front foot lifted; drawn back a
  // little further, held; the whole body thrown after it, the front foot stamping down and the hand flung out open at
  // the place it leaves from (a line of its flight left in the air); the follow-through, the back foot dragged up on
  // its toe; he straightens empty-handed, the front foot lifted to step back; he reaches back over his shoulder for
  // another; he draws it from the sling; he stands with it
  const a0 = P({ hip: [-1, H], lean: 2, curl: 2, anT: [3, 33], w: 124, afT: [7, 25], fn: [5, 1.5, 12], ht: -2 });
  const a1 = P({ hip: [-3, H], lean: -8, curl: -4, anT: [-11, 44], anB: -1, w: 124, afT: [13, 34], fn: [7, 4.5, -8], ht: -4 });
  const a2 = P({ hip: [-4, H - 1], lean: -11, curl: -6, anT: [-13, 44], anB: -1, w: 124, afT: [14, 33], fn: [9, 3, -10], ht: -5 });
  const a3 = P({ hip: [3, H - 1], lean: 14, curl: 8, anT: [19, 37], hn: 'open', wn: null, afT: [-4, 26], fn: [12, 0, 0], ff: [-6, 1, 16], ht: 4,
    trail: { a: [24, -39], b: [41, -44] } });
  const a4 = P({ hip: [4, H - 2], lean: 22, curl: 10, anT: [14, 23], hn: 'open', wn: null, afT: [-6, 22], fn: [12, 0, 0], ff: [-5, 1, 20], ht: 6 });
  const a5 = P({ hip: [3, H - 1], lean: 10, curl: 6, anT: [9, 22], hn: 'open', wn: null, afT: [-3, 19], fn: [12, 3, -10], ff: [-6, 0, 0], ht: 1 });
  const a6 = P({ hip: [1, H], lean: 4, anT: [-7, 40], anB: -1, w: 15, grip: 5.5, wBack: 1, fn: [8, 3.5, -8], ht: 0 });
  const a7 = P({ hip: [0, H], lean: 5, anT: [-1, 38], anB: -1, w: 207, grip: 4, wBack: 1, fn: [5, 0, 0], ht: 1 });
  const attack = { loop: false, meta: { hit: 3, at: [45, -45] }, frames: [
    f(6, a0), f(8, a1), f(5, a2), f(2, a3), f(5, a4), f(8, a5), f(8, a6), f(6, a7), f(6, P({})),
  ] };
  // hurt: the blow throws his head back and the water off him; he totters, the front foot lifted; he settles
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-2, H], lean: -8, curl: -6, anT: [4, 24], w: 140, afT: [-7, 23], ht: -14, spray: [[-9, 45], [-12, 39], [-10, 49], [-14, 32]] })),
    f(7, P({ hip: [-3, H - 1], lean: -4, curl: -2, anT: [4, 22], afT: [-5, 20], fn: [7, 4, -10], ht: -6 })),
    f(6, P({ hip: [-1, H], lean: 4, ht: 0 })),
  ] };
  // death: the blow rocks him; the sea comes out of all of him, running straight down off his cuffs, his hem and the
  // back of his cap, a trickle at the corner of his mouth, the harpoon dropping from his hand and his knees going; he
  // sits down hard in the wet, the harpoon flat on the stone, still running with water; he sways back, and goes over on
  // his back, the swollen belly up and his arms slack, the pool spreading round him
  const slack = { hn: 'open', hf: 'open', wn: null };
  const d0 = P({ hip: [-2, H], lean: -10, curl: -8, anT: [3, 29], w: 150, afT: [-8, 27], ht: -16, spray: [[-13, 47], [-16, 41], [-12, 36]] });
  const d1 = P({ ...slack, hip: [0, H - 5], lean: 16, curl: 10, anT: [9, 19], afT: [-3, 18], fn: [6, 0, 0], ff: [-6, 0, 0], ht: 16, seep: 0, pool: [-8, 16], floorW: [15, 4, 100] });
  const d2 = P({ ...slack, hip: [-3, 5], lean: 6, curl: 12, anT: [9, 9], afT: [-6, 4], fn: [16, 0, 0], ff: [13, 0, 0], ht: 20, floorW: [18, 1.5, 90], seep: 2, pool: [-14, 26] });
  const d3 = P({ ...slack, hip: [-4, 5], lean: -40, curl: -10, anT: [-4, 18], afT: [-14, 10], fn: [15, 0, -10], ff: [12, 1, 0], ht: -10, floorW: [18, 1.5, 90], pool: [-18, 28] });
  const d4 = P({ ...slack, hip: [-4, 6], lean: -84, curl: -4, anT: [0, 9], afT: [-31, 2], fn: [20, 2, 90], ff: [18, 2, 90], helm: 'supine', floorW: [18, 1.5, 90], pool: [-26, 28], lying: 1 });
  const d5 = P({ ...d4, pool: [-30, 32] });
  const death = { loop: false, frames: [
    f(4, d0), f(6, d1), f(6, d2), f(4, d3), f(4, d4), f(30, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, move, attack, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 0.7 }) };
}
// the finishing pass may clean his pixels but not climb his tones: the drowned flesh stays grey-blue, under the hero
export const kind = () => ({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.bosun._polish = { lift: 0, spread: false }; } });
export const rig = R;

// The Tide Priest (kind `tidepriest`, atlas foe_deep) on the plate rig (tools/art/foes/_plate.mjs), with a body of his
// own: no knight and no fish. A living man who serves the deep, priest of the drowned in the aqueduct: a small stooped
// figure in sodden vestments of kelp-dark green, falling in one bell to a hem gone to weed; a stole of hemp net down
// his front with a pearl shell knotted in it, a rope cincture; a low rounded hood, and under it a pale, hollow-cheeked
// old face with a dark wet beard; bare feet. He leans on a staff of driftwood with a conch lashed on its head, the conch standing clear above his hood, and plants it as he walks. To call the water he
// lifts the staff up before him, the conch brimming over and pouring straight down (the tell, his face clear under
// it), drives its foot down on the stone and the sea answers, racing along the floor toward his quarry; the geyser
// rises where the runtime says. He dies as the sea takes him back: the water bursts out of him, runs out of him and
// takes him from the feet up, and he goes to water, straight down, leaving his vestment empty in a sodden heap on the
// wet stone, the hood face down and the stole over it, weed lying out in the spill and his staff fallen beside it.
// Clip timing and points are the old clips' to the tick, in the deep family's form (`meta`; see bakePlatedAs); the
// geyser is still the old def's missile (deep.mjs keeps it).
import { plateRig, f, add, sub, len, dir, perp, lerp, clamp, local, px, unit, bayer, dot2, neg, L2, VOID, shear, snapU, quarter } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { grid, hash } from '../px.mjs';
import { FOES_ELEMENTS as E, FOLK, PHOBOS as PH, FOES_DEAD, ZOMBIE } from '../palette.mjs';

// kelp-dark cloth (0 the seams, 1 the side in shadow, 2 the body, 3 the lit plane, 4 the lit edge, 5 a wet sheen);
// sea water; pale skin, gone violet in its shadows; pearl for the stole's shells; the conch's bone-pale
// whorls and its pink mouth; driftwood; hemp net and rope; the beard
const KL = E.kelp, WA = E.water, SK = E.cream, PL = E.drown, CN = FOLK.cream, RO = FOES_DEAD.rosy, DW = ZOMBIE.gambeson, RP = PH.rope, BD = PH.rag;
const M = [KL[0], KL[0], KL[1], KL[2], KL[3], KL[4], KL[5]];
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));

// ---- the head, facing the way he faces: a low hood, rounded over the crown, lit along its top and its front rim, its
// back in shadow; inside the hood, the face: the brow catching the light over a deep eye, a long nose, the cheekbone
// lit over the hollow of the cheek, a thin mouth, a short wet beard. o h H j J the hood; z a b c C the skin; e the
// eye; d D the beard
const HEAD = { at: [5, 12], shear: 0.2, g: [
  '.............',
  '....ohhhjjJ..',
  '..ohHHHjjjjJ.',
  '.ohHHHHjjjjJJ',
  'ohHHHHHjjjJJJ',
  'ohHHHHoozzzcJ',
  'ohHHHHoaWecC.',
  'ohHHHHoabcCCc',
  'ohHHHHozabca.',
  'ohHHHHozdbmc.',
  '.hHHHHozddD..',
  '.ohHHHhoddD..',
  '..ohHHhodD...',
  '...ohhhoo....'] };
const HPAL = { o: KL[0], h: KL[1], H: KL[2], j: KL[3], J: KL[4], z: SK[0], a: SK[1], b: SK[2], c: SK[3], C: SK[4], e: VOID, W: CN[4], d: BD[2], D: BD[4], m: SK[0] };

// ---- hands, pale and thin, pixelled at eight angles as the rig's gauntlets are: the knuckles catching the light
const HANDS = {
  fist: { r: ['2344.', '23443', '1233.', '.12..'], dr: ['23...', '2344.', '.2343', '..12.'], d: ['233', '234', '233', '.2.'] },
  open: { r: ['2344..', '234434', '123332', '.1....'], dr: ['23....', '2344..', '.23443', '..1.32'], d: ['233', '234', '2.3', '2.3'] },
  limp: { r: ['234..', '2343.', '12.3.', '.1..2'], dr: ['23...', '234..', '.23.3', '..2.2'], d: ['233', '234', '2.3', '2..'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), SK[clamp(i - (far ? 1 : 0), 0, 4)]]))), r = { img, c: [Math.floor(img.w / 2), Math.floor(img.h / 2)] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }
// a thin pale limb between two points, lit along its upper side
function limb(L, a, b, w, far) {
  const u = unit(a, b), n = lit(perp(u)), l = len(sub(b, a));
  local(L, a, u, n, l + 3, (aa, bb) => { if (aa < -0.3 || aa > l + 0.3 || Math.abs(bb) > w) return 0; return SK[clamp((bb > w - 0.9 ? 3 : bb > -0.3 ? 2 : 1) - (far ? 1 : 0), 0, 4)]; });
}

// ---- the arms: a sleeve of the vestment, heavy with water: close at the shoulder, widening to its mouth below the
// elbow, its lower side hanging straight down from the forearm; its mouth dark and wet. Out of it the thin wrist and
// the hand
function cuffOf(a) { const lf = len(sub(a.hand, a.el)); return add(a.el, unit(a.el, a.hand), lf * 0.45); }
function arm(L, T, a, g, far, o) {
  const p = o.p || {}; if (p.gone) return;
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), cuff = T(cuffOf(a));
  limb(L, add(cuff, uf, -1), add(hd, uf, -1.4), 0.95, far); hand(L, hd, uf, o.hand, far);
  const sleeve = (p0, p1, w0, w1, end) => {
    const u = unit(p0, p1), fr = lit(perp(u)), down = perp(u)[1] > 0 ? perp(u) : neg(perp(u)), l = len(sub(p1, p0)), hang = Math.max(0, Math.abs(u[0]) - 0.25);
    R.piece(L, p0, p1, fr, (t) => {
      const w = lerp(w0, w1, t), dr = end ? Math.max(0, t - 0.3) * 4.2 * hang : 0, dn = dot2(down, fr) > 0;
      return [w / 2 + (dn ? dr : 0), -(w / 2) - (dn ? 0 : dr)];
    }, { far, a0: -1, a1: end ? 0.4 : 1.2, extra: (aa, b, t, dl, dd) => {
      if (end && aa > l - 1.1) return col(KL, dl < 1.5 ? 2 : 0, far);                // the mouth, wet and dark
      if (dl < 1) return col(KL, 4, far);
      if (dd < 1.1) return col(KL, 1, far);
      if (dl < 2.4) return col(KL, 3, far);
      return col(KL, 2, far);
    } });
  };
  sleeve(sh, el, 5.2, 5.0, false);
  sleeve(add(el, ua, -0.8), cuff, 5.0, 6.6, true);
}

// ---- legs: thin pale shins under the vestment and bare feet, pixelled flat, on the toes, and toes up
const FEET = {
  flat: { at: [2, 1], g: ['.23...', '12343.', '112344'] },
  tip: { at: [2, 1], g: ['.23..', '.1243', '..134', '...12'] },
  heel: { at: [2, 1], g: ['.23.34', '12343.', '112...'] },
};
const FOOT = Object.fromEntries(Object.entries(FEET).map(([k, v]) => [k, [0, 1].map((far) => ({ at: v.at, im: grid(v.g, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), SK[clamp(i - far, 0, 4)]]))) }))]));
function leg(L, T, g, lg, far, p) {
  if (p.gone || p.melt > 0.5) return;
  const kn = T(lg.knee), an = T(lg.ankle);
  limb(L, kn, an, 1.1, far);
  const ft = FOOT[lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat'][far ? 1 : 0];
  L.blit(ft.im, Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (u up the spine 0-18, v forward): a narrow man stooped under wet cloth, the cowl of the hood
// lying over his shoulders and rounding his back
const prof = {
  front: (u) => (u < 4 ? 3.8 : u < 10 ? lerp(3.8, 4.3, (u - 4) / 6) : u < 15 ? lerp(4.3, 4.0, (u - 10) / 5) : lerp(4.0, 2.6, (u - 15) / 3.4)),
  back: (u) => (u < 4 ? -4.2 : u < 10 ? lerp(-4.2, -4.6, (u - 4) / 6) : u < 15.5 ? lerp(-4.6, -5.8, (u - 10) / 5.5) : lerp(-5.8, -3.4, (u - 15.5) / 2.9)),
};
// the stole of net: hemp cord lit along its front edge and shadowed along its back, between them a mesh, its holes
// a regular rhythm offset by row (the dark of the cloth showing through)
const NET = (x, y, far) => ((y & 1) && ((x + (y >> 1)) & 1) ? KL[0] : RP[far ? 2 : 3]);
const stole = (df, x, y, far) => (df > 2.4 ? RP[far ? 0 : 1] : df < 0.9 ? RP[far ? 3 : 4] : NET(x, y, far));
const SHELL = ['sS', 'qs'];
const shellAt = (x, y, x0, y0) => { const dx = x - x0, dy = y - y0; if (dx < 0 || dy < 0 || dx > 1 || dy > 1) return 0; return { q: PL[2], s: PL[3], S: PL[4] }[SHELL[dy][dx]]; };

// ---- the staff: driftwood, grey and worn smooth, lit along one side, knotted; a conch lashed on its head with cord.
// Measured from the fist: SB down to its foot, SF up to the cord
const SB = 28, SF = 21;
// the conch, upright: its spire in three whorls, each lit on its upper front with the dark suture under it; the body
// whorl lit toward him; the pink mouth and its pale flared lip on his side; the canal tapering into the cord.
// q a s S W the whorls, dark to lit; r R the mouth
const CONCH = { at: [3, 11], g: [
  '...W....',
  '..sW....',
  '..aS....',
  '.asSW...',
  'aqsSSW..',
  'asSSSWRW',
  'asSSWrRW',
  '.asSWrRW',
  '.aasSrW.',
  '..asSr..',
  '..aaS...',
  '...a....'] };
const CPAL = (far, w) => ({ q: CN[1], a: CN[far ? 1 : 2], s: CN[far ? 2 : 3], S: CN[far ? 3 : 4], W: CN[4], r: w ? WA[w > 1 ? 3 : 2] : RO[far ? 1 : 2], R: w ? WA[w > 1 ? 4 : 3] : RO[far ? 2 : 3] });
const CC = new Map();
function conchImg(k, far, w, lying) {
  const id = [k, far, w, lying].join(); if (CC.has(id)) return CC.get(id);
  let g = CONCH.g, at = CONCH.at;
  // lying, its spire away from the staff and its mouth up: the grid turned a clean quarter and turned over
  if (lying) { const H0 = g.length, W0 = g[0].length; g = Array.from({ length: W0 }, (_, r) => Array.from({ length: H0 }, (_, c) => CONCH.g[H0 - 1 - c][W0 - 1 - r]).join('')); at = [H0 - 1 - CONCH.at[1], W0 - 1 - CONCH.at[0]]; }
  else if (k) { const s = shear({ g, at }, k); g = s.g; at = s.at; }
  const r = { img: grid(g, CPAL(far, w)), at }; CC.set(id, r); return r;
}
function staff(L, h0, u, o = {}) {
  // on the pixel grid, so the shaft keeps the same lit and shadowed columns wherever the fist holds it
  const h = [Math.round(h0[0]), Math.round(h0[1])], n = perp(u), ln = lit(n), far = !!o.far, a = add(h, u, -SB), b = add(h, u, SF), ls = len(sub(b, a));
  local(L, a, u, ln, ls + 3, (aa, bb) => {
    if (aa < 0 || aa > ls) return 0;
    const kn = [7, 19, 35].some((k) => Math.abs(aa - k) < 0.9), w = kn ? 1.45 : 0.95;
    if (Math.abs(bb) > w) return 0;
    if (aa > ls - 2.4) return col(RP, bb > 0 ? 4 : 2, far);                              // the cord
    return col(DW, kn ? (bb > 0 ? 3 : 1) : bb > 0.25 ? 3 : bb > -0.45 ? 2 : 1, far);
  });
  // the conch on its head, the canal in the cord; leaning with the staff, its rows slid
  const lying = Math.abs(u[1]) < 0.5, k = lying ? 0 : Math.round((u[0] / -u[1]) * 4) / 4;
  const im = conchImg(k, far, o.glow ? (o.glow > 1 ? 2 : 1) : 0, lying);
  const top = add(b, u, 1);
  L.blit(im.img, Math.round(top[0] - im.at[0]), Math.round(top[1] - im.at[1]));
}
// the conch's lip, where the water pours from (screen)
const lipOf = (h, u) => { const k = Math.round((u[0] / -u[1]) * 4) / 4, top = add(add(h, u, SF), u, 1); return [Math.round(top[0] - CONCH.at[0]) + 6 + Math.round(-k * 3), Math.round(top[1] - CONCH.at[1]) + 8]; };

const R = plateRig({
  M, k: 1, wide: 1, chest: 1, pauldron: 0, neck: 0.3, shN: -1.2, shF: 1.6,
  B: { T: 16, UA: 8, FA: 7.6, TH: 12.5, SH: 12, ANK: 2 },
  helm: { ...HEAD, pal: HPAL }, prof, arm, leg, hand,
  stand: { hip: [0, 25], lean: 7, curl: 5, anT: [2, 23], hn: 'limp', afT: [11, 28], hf: 'fist', sw: 180, wn: null, fn: [4, 0, 0], ff: [-4, 0, 0], ht: 2 },
  springs: { rb: ['hip', 0.08, 0.24, 0.9, 0.3], rv: ['hip', 0.14, 0.3, 0, 1], st: ['neck', 0.1, 0.25, 1.0, 0.4] },
  torso: ({ u, v, df, db, x, y, p }) => {
    // the cincture: a hemp rope round the waist, lit on its upper turn
    if (u > 2.5 && u < 3.9) return RP[db < 1 ? 1 : u > 3.3 ? (df < 2.4 ? 4 : 3) : 2];
    // the cowl of the hood over the shoulders: lit along its top, its edge a dark roll
    const cb = 14.6 - Math.max(0, -v) * 0.35;
    if (u > cb) {
      if (u < cb + 0.8) return KL[0];
      if (df < 2.6 && u < 17.2) return stole(df, x, y);
      return db < 1 ? KL[1] : u > 16.6 || df < 1.2 ? KL[4] : db < 2.4 ? KL[2] : KL[3];
    }
    // the stole: net down his front, its edges corded, a pearl shell knotted in it at the breast
    if (df < 3.2) { if (u > 10.4 && u < 12.6 && df > 0.6 && df < 2.6) return shellAt(Math.floor(df - 0.6), Math.floor(12.6 - u), 0, 0) || stole(df, x, y); return stole(df, x, y); }
    // the vestment: a lit plane behind the stole, a fold hanging straight, the side in shadow
    if (db < 1.1) return KL[1];
    if (df < 4.2) return KL[3];
    if (Math.abs(v + 1.2) < 0.5 && u < 12) return KL[1];
    return KL[2];
  },
  // the vestment below the cincture, to the hem; the stole's ends over it
  skirt: (L, ctx) => { if (!ctx.p.gone) { robe(L, ctx); stoleEnds(L, ctx); } },
  // behind him: the staff in his far hand, or let go
  back: (L, { T, g, p }) => {
    if (p.sw !== undefined && !p.gone) staff(L, T(g.armF.hand), snapU(dir(p.sw)), { far: 1, glow: p.glow });
    if (p.staffAt) { const [x, h, w] = p.staffAt, u = snapU(dir(w)); staff(L, add(T([x, -h]), u, SB), u, { far: p.gone ? 1 : 0 }); }
  },
  backSep: KL[0],
  front: (L, ctx) => { if (ctx.p.heap) remains(L, ctx); },
  glow: (L, ctx) => water(L, ctx),
  frame: [200, 160, 90, 120],
});
const { P } = R;

// the leg's centre line at a height y (rig space), or null
function legX(lg, y) {
  const pts = [lg.root, lg.knee, lg.ankle];
  for (let i = 0; i < 2; i++) { const a = pts[i], b = pts[i + 1]; if ((y - a[1]) * (y - b[1]) <= 0 && a[1] !== b[1]) return lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1])); }
  return null;
}
// ---- the vestment below the waist. It hangs straight from the cincture in one bell, the back flaring more than the
// front, and is carried by the legs: walking, the leading knee pushes its front out and the trailing leg its back; the
// hem rides the hip (a set length of cloth) a beat late (p.rv) and swings behind him (p.rb). One fold hangs straight
// down it, shadowed on its back and lit on its front; its last hand's breadth is sodden, a tone darker, and weed
// hangs off its edge in strands that trail behind as he wades (p.rip).
function robe(L, { T, g, p }) {
  const uS = 3, top = g.at(uS), fT = g.at(uS, 3.8)[0], bT = g.at(uS, -4.2)[0], yT = top[1];
  const yH = Math.min(-3, g.hip[1] + LEN - clamp(p.rv || 0, -2, 2) * 0.7), sw = clamp(p.rb || 0, -5, 5) * 0.6, rip = p.rip ?? 0;
  const edge = (y) => {
    const t = clamp((y - yT) / (yH - yT)), e = t ** 1.3;
    let xf = lerp(fT, fT + 1.4, e) - sw * e + (p.kick || 0) * e, xb = lerp(bT, bT - 3.2, e) - sw * e;
    for (const lg of [g.legN, g.legF]) { const lx = legX(lg, y); if (lx === null) continue; xf = Math.max(xf, lx + 2.2); xb = Math.min(xb, lx - 2.2); }
    return [xb, xf, t];
  };
  // weed strands off the hem: which columns (counted from the back, moving back along it as he walks), how long
  const weed = (cx, xb) => { const c = Math.floor(cx - xb + rip * 5), h = hash(c, 11); return c % 4 === 1 && h < 0.75 ? (h < 0.35 ? 3 : 2) : 0; };
  for (let y = Math.floor(yT); y <= Math.ceil(yH) + 3; y++) {
    const [xb, xf, t] = edge(Math.min(y + 0.5, yH)), wv = xf - xb;
    for (let x = Math.floor(xb); x <= Math.ceil(xf); x++) {
      const cx = x + 0.5; if (cx < xb || cx > xf) continue;
      const up = yH - (y + 0.5), dfp = xf - cx, dbp = cx - xb, q = dbp / wv, wet = up < 4.2;
      // below the hem only the weed
      if (up < 0) { const w = dfp > 1 && dbp > 1 ? weed(cx, xb) : 0; if (-up < w) L.px(...T([x, y]).map(Math.floor), KL[-up < 1 ? 2 : 3]); continue; }
      let k;
      if (up < 1) k = KL[dfp < 1.5 ? 2 : 0];                                         // the wet edge
      else if (dfp < 1) k = KL[wet ? 3 : 4];                                         // the lit edge
      else if (dbp < 1.1) k = KL[wet ? 0 : 1];                                       // the back, in shadow
      else if (dfp < 3.2) k = KL[wet ? 2 : 3];                                       // the front plane
      else {
        const d = (q - 0.42) * wv;                                                    // the fold
        k = t > 0.18 && d > -0.5 && d < 0.5 ? KL[wet ? 0 : 1] : t > 0.3 && d >= 0.5 && d < 1.5 ? KL[wet ? 2 : 3] : KL[wet ? 1 : 2];
      }
      const P0 = T([x, y]); L.px(Math.floor(P0[0]), Math.floor(P0[1]), k);
    }
  }
}
const LEN = 20.5;
// the stole's end hanging down the front of the vestment from under the cincture to the knee, swinging a beat behind
// him: the same net between corded edges, a pearl shell knotted at its foot and a fringe of cord under it
function stoleEnds(L, { T, g, p }) {
  const sw = clamp(p.st || 0, -5, 5), a = T(g.at(2.4, 2.2)), b = add(a, [-sw * 0.5 - 0.4, 10]);
  const u = unit(a, b), n = lit(perp(u)), ln = len(sub(b, a));
  local(L, a, u, n, ln + 4, (aa, bb, X, Y) => {
    if (aa < 0 || aa > ln + 0.5 || Math.abs(bb) > 1.6) return 0;
    if (aa > ln - 2) { const sh = shellAt(Math.floor(-bb + 1.6), Math.floor(aa - (ln - 2)), 0, 0); if (sh) return sh; }
    return stole(1.6 - bb, X, Y);
  });
  const e = add(b, u, 1); for (const dx of [-1, 1]) px(L, e[0] + dx, e[1], RP[2]);
}
// what the sea leaves where he stood (p.heap): his vestment, empty and sodden, slumped in a low heap on the wet stone;
// the skirt a long fold rising from behind, shadowed on its back slope and lit along its top; the hood lying at its
// front where his head went down, rounded, its back to us and its opening pressed to the floor, a dark slit there;
// over the top his stole of net between its corded edges, its end trailing down the back of the heap to the pearl
// shell lying on the stone. Long strands of weed lie out in
// the water either side. Falling (p.heap.fall: px above the heap), the stole is still coming down through the spray.
// o h H j J the cloth, dark to lit; v the dark under the hood's opening; R n N m x the stole's cords and mesh; p q Q the shell
const HEAP = { at: [10, 6], g: [
  '............ohjJJ...',
  '...........ohHjjJJ..',
  '...........ohHHjjJJ.',
  '...ohHjjjjjhHHHjjjJj',
  '..ohHHHHHHHhHHHHHjJj',
  '.ohHHjjjHHjhhHHHHHjj',
  'ohhhHHhhhHHhohhHvvvo'] };
const STOLE = { at: [0, 2], g: ['.....RnNnNn', '.....mxmxmN', '....nRnRnRn', '.qQn.......', '.pq........'] };
const HEAPPAL = { o: KL[0], h: KL[1], H: KL[2], j: KL[3], J: KL[4], v: VOID, R: RP[1], n: RP[2], m: RP[3], N: RP[4], x: KL[0], p: PL[2], q: PL[3], Q: PL[4] };
const HEAPIMG = grid(HEAP.g, HEAPPAL), STOLEIMG = grid(STOLE.g, HEAPPAL);
function remains(L, { T, p }) {
  const { x = 0, fall = 0 } = p.heap, c = T([x, 0]), x0 = Math.round(c[0]), fy = Math.round(c[1]);
  const hx = x0 - HEAP.at[0], hy = fy - 1 - HEAP.at[1];
  L.blit(HEAPIMG, hx, hy); L.blit(STOLEIMG, hx + STOLE.at[0], hy + STOLE.at[1] - fall);
  if (!fall) for (const [a, l] of [[-16, 6], [11, 5]]) for (let i = 0; i < l; i++) L.px(x0 + a + i, fy - 1, KL[i === 0 || i === l - 1 ? 2 : (i & 1) ? 4 : 3]);
}

// ---- water, painted last over everything (no outline): drops from his sleeve and his hem; the conch brimming and
// pouring straight down; the stroke of the staff on the stone and the sea answering along the floor; spray when he is
// struck; and at the end the water taking him
function water(L0, { F, T, g, p }) {
  const fy = F.oy, L = { px: (x, y, c) => { if (y < fy) L0.px(x, y, c); } };
  if (p.melt) melt(L, F, T, g, p);
  if (p.drip !== undefined) {
    const cf = T(cuffOf(g.armN)), q = [Math.round(cf[0]) - 1, Math.round(cf[1]) + 3];
    drop(L, F, q, p.drip);
    const hm = T([g.at(3, -4.2)[0] - 2, g.hip[1] + LEN]); drop(L, F, [Math.round(hm[0]), Math.round(hm[1]) + 1], (p.drip + 2) % 4);
  }
  if (p.pour !== undefined && p.sw !== undefined) pour(L, F, lipOf(T(g.armF.hand), snapU(dir(p.sw))), p.pour);
  if (p.stroke) stroke(L, F, T([p.stroke.x, 0]), p.stroke.t);
  if (p.spray) for (const [x, h, l] of p.spray) { const q = T([x, -h]); for (let j = 0; j < (l || 2); j++) L.px(Math.round(q[0]), Math.round(q[1]) + j, WA[j ? 3 : 4]); }
  if (p.spill) spill(L, F, T, p.spill);
}
// a drop leaving a wet edge: forming (0), falling (1, 2), splashing on the stone (3)
function drop(L, F, q, ph) {
  const [x, y0] = q, fy = F.oy;
  if (ph === 0) { L.px(x, y0 - 1, WA[3]); return; }
  if (ph === 3) { L.px(x - 1, fy - 1, WA[3]); L.px(x + 1, fy - 1, WA[3]); L.px(x - 2, fy - 2, WA[2]); L.px(x + 2, fy - 2, WA[2]); return; }
  const y = Math.round(lerp(y0, fy - 2, ph === 1 ? 0.35 : 0.75)); L.px(x, y, WA[4]); L.px(x, y + 1, WA[3]);
}
// water poured from the conch's lip, straight down to the stone, broken near the bottom, splashing there; t < 1 it is
// only brimming over (a short fall from the lip)
function pour(L, F, q, t) {
  const [x, y0] = q, fy = F.oy - 1, yE = t < 1 ? Math.min(fy, y0 + 2 + Math.round(t * 10)) : fy;
  L.px(x - 1, y0 - 1, WA[4]); L.px(x, y0 - 1, WA[3]);
  for (let y = y0; y < yE; y++) { const k = (y - y0) / Math.max(1, fy - y0); if (k > 0.78 && (y - y0) % 4 === 3) continue; L.px(x, y, WA[(y - y0) % 7 === 0 ? 4 : 3]); if (k < 0.3) L.px(x - 1, y, WA[2]); }
  if (t >= 1) { L.px(x - 1, fy - 1, WA[4]); L.px(x + 1, fy - 1, WA[4]); L.px(x - 2, fy - 2, WA[3]); L.px(x + 2, fy - 2, WA[3]); L.px(x - 3, fy - 1, WA[2]); L.px(x + 3, fy - 1, WA[2]); }
}
// the staff struck on the stone: water thrown up round its foot in a crown, and the sea's answer running along the
// floor away from him toward his quarry (t 0 the stroke, 1 run out further), thinning as it goes
function stroke(L, F, c, t) {
  const x0 = Math.round(c[0]), fy = F.oy;
  // the crown: spurts thrown up round the staff's foot, each a short fall of water; falling back (t 1), lower and wider
  for (const [dx, h] of [[-5, 4], [-3, 8], [-1, 10], [1, 9], [3, 7], [5, 3]]) {
    const x = x0 + Math.round(dx * (t ? 1.5 : 1)), hh = Math.round(h * (t ? 0.5 : 1)), l = hh > 5 ? 3 : 2;
    for (let j = 0; j < l; j++) L.px(x, fy - 1 - hh + j, WA[j ? 3 : 4]);
  }
  for (let x = -6; x <= 5; x++) L.px(x0 + x, fy - 1, WA[Math.abs(x) < 2 ? 4 : 3]);
  // the sea's answer: water racing along the floor toward his quarry, two rows deep behind a wave front three high
  const r0 = t ? 8 : 4, r1 = t ? 36 : 20;
  for (let x = r0; x <= r1; x++) { const k = (x - r0) / (r1 - r0); L.px(x0 + x, fy - 1, WA[k > 0.85 ? 4 : 3]); if (k > 0.3) L.px(x0 + x, fy - 2, WA[2]); }
  for (const [dx, h] of [[-2, 2], [-1, 3], [0, 3], [1, 2]]) for (let j = 1; j <= h; j++) L.px(x0 + r1 + dx, fy - j, WA[j === h ? 4 : 3]);
}
// the water taking him: from his feet up to the line t of his height his pixels go to water, by their own lightness, in
// sheets falling straight down (every third column a bright run, every fourth thinning away), and it pours on down from
// the lowest of him to the stone, pooling there
function melt(L, F, T, g, p) {
  const t = p.melt, img = F.img, fy = F.oy, b = img.bounds(); if (!b) return;
  // the staff he has let go of is wood, not him: it neither turns to water nor pours (its outline too)
  const SM = F.layer(); if (p.staffAt) { const [x, h, w] = p.staffAt, u = snapU(dir(w)); staff(SM, add(T([x, -h]), u, SB), u, {}); }
  const wood = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => SM.get(x + i, y + j) >>> 24);
  let top = fy; for (let y = b.y; y < fy && top === fy; y++) for (let x = b.x; x < b.x + b.w; x++) if (img.get(x, y) >>> 24 && !wood(x, y)) { top = y; break; }
  const yM = fy - (fy - top) * t, lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
  const low = new Map();
  for (let y = b.y; y < fy; y++) for (let x = b.x; x < b.x + b.w; x++) {
    const c = img.get(x, y); if (!(c >>> 24) || wood(x, y)) continue;
    if (y + 0.5 < yM + Math.sin(x * 0.9) * 1.2) continue;
    low.set(x, Math.max(low.get(x) ?? -1, y));
    if ((x & 3) === 3 && hash(x, y >> 2) < t) { img.px(x, y, 0); continue; }
    const v = lum(c), i = v < 36 ? 0 : v < 62 ? 1 : v < 100 ? 2 : 3;
    img.px(x, y, WA[(x % 3 === 1 && i > 0) ? Math.min(4, i + 1) : i]);
  }
  for (const [x, y] of low) for (let yy = y + 1; yy < fy; yy++) { if ((yy + x) % 5 === 4) continue; L.px(x, yy, WA[(x % 3 === 1) ? 3 : 2]); }
  if (low.size) { const xs = [...low.keys()], x0 = Math.min(...xs) - 3, x1 = Math.max(...xs) + 3; for (let x = x0; x <= x1; x++) { L.px(x, fy - 1, WA[x === x0 || x === x1 ? 3 : 2]); if (x > x0 + 1 && x < x1 - 1 && (x & 3) === 0) L.px(x, fy - 2, WA[4]); } }
}
// the spill he leaves: water spread on the stone, a darker body under a lit skin with its glints, lying under what
// is left of him (it does not paint over the weed, the stole or the staff); the splash crown standing up from it while
// it is still falling (p.spill.crown)
function spill(L, F, T, s) {
  const c = T([s.x ?? 2, 0]), x0 = Math.round(c[0]), fy = F.oy, w0 = Math.round(s.w0 ?? -18), w1 = Math.round(s.w1 ?? 22);
  const free = (x, y) => !(F.img.get(x, y) >>> 24);
  for (let x = w0; x <= w1; x++) {
    const e = Math.min(x - w0, w1 - x);
    L.px(x0 + x, fy - 1, WA[e < 1 ? 2 : free(x0 + x, fy - 1) ? 1 : 2]);
    if (e >= 2 && free(x0 + x, fy - 2)) L.px(x0 + x, fy - 2, (((x - w0) % 7) === 3 || ((x - w0) % 7) === 4) && e > 3 ? WA[3] : WA[2]);
  }
  if (s.crown) {
    const k = s.crown;
    for (const [dx, h, l] of [[-9, 5, 2], [-6, 9, 3], [-2, 12, 3], [2, 11, 3], [6, 8, 3], [10, 4, 2], [-12, 2, 1], [13, 2, 1]]) {
      const hh = Math.round(h * k); for (let j = 0; j < l; j++) L.px(x0 + dx, fy - 2 - hh + j, WA[j ? 3 : 4]);
    }
    for (let x = -7; x <= 7; x++) { const hh = Math.round((1 - (x / 8) ** 2) * 4 * k); for (let y = 2; y < 2 + hh; y++) L.px(x0 + x, fy - y, WA[(x & 1) ? 2 : 3]); }
  }
}

function anims() {
  const S0 = R.cfg.stand, H = S0.hip[1];
  // idle: he leans on the staff and breathes, the hem rising and settling a beat behind him; the water drips from his
  // sleeve and his hem, a drop forming, falling straight down, splashing
  const idle = { loop: true, frames: [0, 0, -1, -1].map((b, i) => f(14, P({ hip: [0, H + b], anT: [6, 24 + b], afT: [11, 28], ht: 2 + (i === 2 ? 1 : 0), drip: i }))) };
  // walk: a slow wading tread, the staff planted with the near foot and walked past, then swung forward; the bare feet
  // planted against the ground (0.5 px a tick, 7 ticks a frame), the hem carried on the legs
  const ADV = 3.5, bob = [-1, 0, 0, 0, -1, 0, 0, 0];
  const staffX = (i) => (i < 4 ? 13 - ADV * i : lerp(13 - ADV * 3, 13, (i - 3) / 5));
  const staffH = [0, 0, 0, 0, 2, 3, 3, 1.5];
  const move = { loop: true, meta: { speed: 0.5 }, frames: Array.from({ length: 8 }, (_, i) => f(7, P({
    hip: [0, H + bob[i]], lean: 9, curl: 5,
    fn: R.stepFoot(i, { n: 8, pl: 5, adv: ADV, x0: 7, lift: [2, 3, 1.5] }), ff: R.stepFoot(i + 4, { n: 8, pl: 5, adv: ADV, x0: 7, lift: [2, 3, 1.5] }),
    afT: [+staffX(i).toFixed(2), SB + staffH[i]], anT: [6 + [-1, -1.5, -1, 0, 1, 1.5, 1, 0][i], 24 + bob[i]], ht: i % 4 === 0 ? 3 : 2, rip: i / 8,
  }), { adv: ADV })) };
  // the call. He takes the staff up off the stone and bows over it; lifts it up before him at arm's length, his free
  // hand rising palm up beside it, the conch brimming; holds it high, the water pouring from its lip straight down to
  // the stone (the tell: his face clear under it); drives it down onto the stone and sweeps his free hand low after it,
  // and the sea answers along the floor; he holds there while it runs out, then straightens on the staff
  const attack = { loop: false, meta: { hit: 5, at: [7, -39] }, frames: [
    f(6, P({ hip: [-1, H - 1], lean: 3, curl: 3, anT: [7, 29], hn: 'open', afT: [10, 31], ht: 6 })),
    f(8, P({ hip: [-2, H - 1.5], lean: -3, curl: -3, anT: [12, 34], hn: 'open', afT: [12, 43], ht: -2, glow: 0.6, pour: 0, kick: 2 })),
    f(6, P({ hip: [-2, H - 1], lean: -6, curl: -5, anT: [13, 37], hn: 'open', afT: [13, 46], ht: -4, glow: 1, pour: 0.6, kick: 2 })),
    f(4, P({ hip: [-3, H - 1], lean: -8, curl: -6, anT: [13, 38], hn: 'open', afT: [13, 47], ht: -5, glow: 2, pour: 1, kick: 2 })),
    f(2, P({ hip: [1, H - 2], lean: 14, curl: 8, anT: [14, 25], hn: 'open', afT: [14, 31], ht: 6, glow: 1, fn: [6, 3, 20] })),
    f(10, P({ hip: [3, H - 4], lean: 26, curl: 10, anT: [15, 19], hn: 'open', afT: [15, 27], ht: 8, stroke: { x: 15, t: 0 }, fn: [8, 0, 0], ff: [-4, 0, 0] })),
    f(10, P({ hip: [3, H - 3], lean: 22, curl: 9, anT: [14, 20], hn: 'open', afT: [15, 27], ht: 6, stroke: { x: 15, t: 1 }, fn: [8, 0, 0], ff: [-4, 0, 0] })),
    f(6, P({ hip: [1, H - 1], lean: 12, curl: 6, anT: [8, 23], afT: [12, 28], ht: 4, fn: [6, 2, 10], ff: [-4, 0, 0] })),
  ] };
  // hurt: struck, he rocks back, the hood snapped up, water thrown off him; bent over the staff; and gathers himself
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-3, H], lean: -10, curl: -8, anT: [-1, 30], hn: 'open', afT: [8, 30], sw: 190, ht: -16, spray: [[-7, 40, 2], [-10, 32, 2], [-4, 47, 2], [-12, 24, 1]] })),
    f(7, P({ hip: [-2, H - 1], lean: 4, curl: 4, anT: [5, 25], afT: [9, 28], ht: -6, hx: -1 })),
    f(6, P({ hip: [-1, H], lean: 6, curl: 5, anT: [6, 24], afT: [10, 28], ht: 3 })),
  ] };
  // death, his own: the blow throws him back on his toes with the water bursting out of him, the staff tipping back;
  // he stands with his arms flung out and the sea runs out of his sleeves and his hem and takes him from the feet up,
  // the staff leaving his hand; he goes to water, all of him, straight down onto the stone in a crown of spray, the
  // stole falling through it and the staff striking the floor; his vestment left empty in a sodden heap in the
  // spill, the hood face down and the stole over it, weed lying out either side and the staff beside it
  const lying = { gone: true, sw: undefined, hip: [0, -60], fn: [4, -60, 0], ff: [-4, -60, 0], anT: [6, -40], afT: [10, -40], staffAt: [5, 1, 90] };
  const death = { loop: false, frames: [
    f(4, P({ hip: [-3, H + 1], lean: -14, curl: -12, anT: [-7, 39], hn: 'open', afT: [7, 33], sw: 200, ht: -24, fn: [6, 1, 14], spray: [[-8, 44, 3], [-12, 37, 2], [-5, 52, 2], [-15, 29, 2], [4, 50, 2], [8, 42, 2], [-17, 20, 1], [10, 34, 1]] })),
    f(6, P({ hip: [-1, H], lean: -2, curl: -3, anT: [11, 32], hn: 'open', af: [-120, 20], hf: 'open', sw: undefined, ht: -6, melt: 0.3, staffAt: [11, 0, 165] })),
    f(6, P({ hip: [0, H - 8], lean: 8, curl: 10, anT: [8, 18], hn: 'limp', af: [-60, 20], hf: 'limp', sw: undefined, ht: 14, melt: 0.72, staffAt: [6, 0, 128] })),
    f(6, P({ ...lying, heap: { fall: 4 }, spill: { w0: -12, w1: 12, crown: 1 } })),
    f(30, P({ ...lying, heap: {}, spill: {} })),
    ...[0.3, 0.55, 0.8].map((d) => f(5, P({ ...lying, heap: {}, spill: {} }), { o: { dissolve: d } })),
  ] };
  return { idle, move, attack, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 0.7 }) };
}
export const kind = () => R.kindOf(anims);
export const rig = R;

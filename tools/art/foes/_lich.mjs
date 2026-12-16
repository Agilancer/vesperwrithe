// The Lich (kind `lich`, atlas foe_lords) on the plate rig (tools/art/foes/_plate.mjs), with a body of his own: no
// knight. A dead king of the Bone Yards and Mages' Rise. A crowned skull in grave-light, a tall black mantle on his
// shoulders with a standing collar lined in rot-red behind the skull, a robe of the necromancers' black-green gone to
// rot at its hem with a wine stole edged in gold down its front, bone hands out of bell sleeves; and a staff of bone
// taller than he is, its head a claw of bone round a ball of grave-light. He floats a hand's breadth off the flags, a
// pool of grave-light under his hem. He kindles a skull of grave-light in his palm, holds it back at his hip and
// throws it from the open hand; to call the dead up he lifts the staff high and drives it down onto the flags. He
// dies as nothing else in the Bone Yards does: the light goes out of him, the staff falls, the robe empties and
// sinks, the skull drops through the collar and the crown rolls away; what is left is a heap of cloth, a skull and a
// thread of grave-light going out. Timing, the release point and events are the old clips' to the tick
// (src/foes/lords.js reads them; lords.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, ENV, f, add, sub, len, dir, perp, lerp, clamp, local, px, unit, bayer, dot2, neg, L2, VOID, shear, snapU } from './_plate.mjs';
import { grid, hash } from '../px.mjs';
import { PHOBOS as PH, FOES_DEAD, ZOMBIE } from '../palette.mjs';

const BN = FOES_DEAD.bone, RB = PH.grave, MN = PH.black, RT = ZOMBIE.rot, NC = PH.necro, GO = ENV.gold, K = 1.06, WD = 1.0;
const M = [RB[1], RB[1], RB[2], RB[3], RB[4], RB[5], RB[5]];

// ---- the crowned skull, facing the way he faces: the cranium lit along its crown and brow, its back in shadow, the
// hollows plum; the orbit dark with the grave-light burning in it; the cheekbone catching the light over the nasal
// notch; the teeth, the jaw hung under the face and the dark under the skull where the spine went. A circlet of gold
// on the cranium, its dome showing between the three tines, a grave-light stone in its band and its shadow on the brow.
// p a b B d D bone; k the dark; n N m grave-light; g h H y Y gold; x the stone
const CROWN = [
  '..y...Y....y.',
  '..H..hHh...H.',
  '.hHhabHhBdhHh',
  '.gHbbBHBBBdHy',
  '.gHHHHHHHHHHy',
  '.ghhhhxhhhhhH'];
const DOME = [
  '.....abbb....',
  '...abbBBBdd..',
  '..abbBBBBBdd.',
  '.abbbBBBBBBdd',
  'abbbBBBBBBBBd'];
const SKULL = [
  'apaabbbbbbbbB',
  'abbbBBBBBBBdd',
  'abbbBBBBkkkkd',
  'abbbBBBkkNnkB',
  '.abbbBBBkkkBd',
  '.aabbbBdddBkB',
  '..pab.abBBBkB',
  '..pa..dBdBdB.',
  '...p.akkkkkk.',
  '.....aBdBdBd.',
  '.....pabbbbb.',
  '......paaab..'];
const HPAL = { p: BN[0], a: BN[1], b: BN[2], B: BN[3], d: BN[4], D: BN[5], k: VOID, n: NC[3], N: NC[5], m: NC[1],
  g: GO[1], h: GO[2], H: GO[3], y: GO[4], Y: GO[5], x: NC[4] };
// the light in the sockets: burning (as drawn), flared, guttering, out
const EYE = { '': (s) => s, f: (s) => s.replace('kkNnk', 'kNNNk').replace('BBkkkkd', 'BBkkNkd'), d: (s) => s.replace('kkNnk', 'kkmkk'), o: (s) => s.replace('kkNnk', 'kkkkk').replace(/x/g, 'm') };
const head = (crown, eye) => { const rows = (crown ? [...CROWN, ...SKULL] : [...DOME, 'abbbBBBBBBBBd', ...SKULL.slice(1)]).map((r) => EYE[eye](r).padEnd(13, '.')); return { g: rows, at: [4, rows.length - 4] }; };
const HELM = { ...head(true, ''), pal: HPAL, shear: 0.2 };

const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));

// ---- bone hands at eight angles (pixelled as the rig's gauntlets are): long fingers with the dark between them, the
// knuckles catching the light; 0 the wrist's shadow
const HANDS = {
  fist: { r: ['0344.', '03443', '02343', '0.2.2'], dr: ['03...', '0344.', '.0343', '..243', '...2.'], d: ['000', '344', '234', '2.3', '2.2'] },
  claw: { r: ['0344..', '03444.', '024.4.', '0.3..3', '..2...'], dr: ['03....', '0344..', '.0344.', '..2.4.', '..3..3'], d: ['000.', '3443', '2.3.', '2.3.', '.2.2'] },
  open: { r: ['...4..', '0344.4', '034444', '023...', '.2.3..'], dr: ['03..4.', '0344.4', '.0344.', '..2.4.', '...3..'], d: ['000.', '3444', '2.3.4', '2.3.3', '..2.2'] },
  cup: { r: ['..4.4.', '034444', '02333.', '0.22..'], dr: ['03..4', '0344.', '.0333', '..22.'], d: ['0004', '3443', '2334', '.22.'] },
  limp: { r: ['034...', '0344..', '02.3..', '0.2.3.', '...2..'], dr: ['03....', '0344..', '.02.3.', '..2..3', '...2..'], d: ['000', '343', '2.3', '2.3', '2..'] },
};
const BMAP = (far) => ({ 0: BN[far ? 0 : 1], 1: BN[far ? 0 : 1], 2: BN[far ? 1 : 2], 3: BN[far ? 2 : 3], 4: BN[far ? 2 : 4], 5: BN[far ? 3 : 4], 6: BN[far ? 3 : 5] });
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.claw, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-6]/g, (c) => String(clamp(7 - +c, 1, 6))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, BMAP(far)), r = { img, c: [Math.floor(img.w / 2), Math.floor(img.h / 2)] }; HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'claw', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }
// a bone between two points: two pixels thick, lit along its upper side, a knob at its far end
function bone(L, a, b, far, knob = true) {
  const u = unit(a, b), n = lit(perp(u)), l = len(sub(b, a));
  local(L, a, u, n, l + 3, (aa, bb) => { if (aa < 0 || aa > l) return 0; const w = knob && aa > l - 1.6 ? 1.4 : 0.95; if (Math.abs(bb) > w) return 0; return col(BN, bb > 0.2 ? 4 : bb > -0.4 ? 3 : 1, far); });
}

// ---- the arms: the black of the capelet over the shoulder, then a bell sleeve of the robe to below the elbow, its
// mouth dark and rotted, its lower side hanging; out of it the bone of the forearm and the hand. p.empty: the sleeves
// hang empty (the bones have fallen through)
function arm(L, T, a, g, far, o) {
  const p = o.p || {}; if (p.gone) return;
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), lf = len(sub(hd, el));
  const cuff = add(el, uf, lf * 0.42);
  if (!p.empty) { bone(L, add(cuff, uf, -1), add(hd, uf, -1.6), far); hand(L, hd, uf, o.hand, far); }
  const sleeve = (p0, p1, w0, w1, end) => {
    const u = unit(p0, p1), fr = lit(perp(u)), down = perp(u)[1] > 0 ? perp(u) : neg(perp(u)), l = len(sub(p1, p0));
    R.piece(L, p0, p1, fr, (t) => {
      const w = lerp(w0, w1, t), dr = end ? Math.max(0, t - 0.35) * 3.2 * Math.max(0, dot2(down, fr) < 0 ? 1 : 0.4) : 0;
      return [w / 2 + (dot2(down, fr) > 0 ? dr : 0), -(w / 2) - (dot2(down, fr) <= 0 ? dr : 0)];
    }, { far, a0: -1, a1: end ? 0.4 : 1.2, extra: (aa, b, t, dl, dd) => {
      if (end && aa > l - 1.1) return col(RT, 1, far);                                  // the mouth of the sleeve, rotted
      if (!end && !p.empty && aa < 4.2) {                                               // the capelet over the shoulder
        if (aa > 3.2) return col(RT, 1, far);
        return col(MN, dl < 1 ? 4 : dd < 1.1 ? 1 : 3, far);
      }
      if (dl < 1) return col(RB, 4, far);
      if (dd < 1.1) return col(RB, 1, far);
      if (dd < 2.3) return col(RB, 2, far);
      return col(RB, 3, far);
    } });
    return down;
  };
  sleeve(sh, el, 5.4 * WD, 5.6 * WD, false);
  const down = sleeve(add(el, ua, -0.6), cuff, 5.4 * WD, 7.8 * WD, true);
  // the sleeve's empty mouth when the arm is gone out of it: dark inside
  if (p.empty) local(L, cuff, uf, down, 4, (aa, bb) => (aa > -1.4 && aa < -0.4 && Math.abs(bb) < 2.6 ? VOID : 0));
}

// ---- the torso's outline (the rig's units: up the spine 0-18, forward / back): narrow at the waist, the robe hanging
// straight, the shoulders squared and broadened behind by the capelet of the mantle
const prof = {
  front: (u) => (u < 4 ? 4.0 : u < 9 ? lerp(4.0, 4.6, (u - 4) / 5) : u < 14 ? lerp(4.6, 5.0, (u - 9) / 5) : u < 16.5 ? lerp(5.0, 4.4, (u - 14) / 2.5) : lerp(4.4, 3.0, (u - 16.5) / 1.9)),
  back: (u) => (u < 4 ? -4.4 : u < 11 ? lerp(-4.4, -5.0, (u - 4) / 7) : u < 16.4 ? lerp(-5.0, -6.4, (u - 11) / 5.4) : lerp(-6.4, -4.2, (u - 16.4) / 2.2)),
};

const R = plateRig({
  M, k: K, wide: WD, chest: 1, pauldron: 0, neck: 0.4, shN: -1.0, shF: 1.8,
  B: { T: 18.5, UA: 9.6, FA: 9.0, TH: 15.5, SH: 15 },
  helm: HELM, prof, arm, leg: () => {}, hand,
  stand: { hip: [0, 37], lean: 3, curl: 2, anT: [8, 37], afT: [13, 44], wn: null, wf: 180, hn: 'claw', hf: 'fist', fn: [4, 4, 0], ff: [-4, 4, 0], hem: 7 },
  wlen: 30,
  springs: { rb: ['hip', 0.07, 0.22, 0.9, 0.5], mt: ['neck', 0.06, 0.2, 1.1, 0.4] },
  weapon: (L, h, u, p) => staff(L, h, u, p),
  torso: ({ u, v, df, db, s, p }) => {
    if (p.gone) return 0;
    // the mantle's capelet over the shoulders, its lining showing at its edge, lower behind than in front
    const cb = 13.2 - Math.max(0, -v) * 0.36;
    if (u > cb) {
      if (u > 16.4 && df < 2.6 && df > 0.4) return u > 17.3 ? GO[3] : df < 1.4 ? GO[4] : NC[4];     // the clasp at the throat
      if (u < cb + 0.9) return RT[1];                                                                // its edge, the lining
      return db < 1 ? MN[1] : df < 1 ? MN[4] : u > 16.2 ? MN[3] : s < -0.2 ? MN[2] : MN[3];
    }
    // the stole down the front: a wine band edged in gold
    if (df < 1) return GO[3];
    if (df < 2.6) return u > 11.2 && u < 12.2 ? GO[2] : RT[1];
    // the robe: a dark back, the body, a lit plane behind the stole, a fold down the side
    if (db < 1.1) return RB[1];
    if (db < 2.3) return RB[2];
    if (df < 3.6) return RB[4];
    if (Math.abs(v + 1.4) < 0.45 && u < 11) return RB[2];
    return RB[3];
  },
  // the robe below the waist: a bell to the hem, the stole down its front, folds widening to the hem, the hem itself
  // gone to rot and rags; it swings a beat behind him (p.rb) and pools when he sinks (p.pool)
  skirt: (L, { T, g, p }) => { if (!p.gone) robe(L, T, g, p); },
  // behind him: the staff when it has left his hand, and the mantle from the shoulders to near the hem
  back: (L, { T, g, p }) => { if (p.staffAt) { const [x, h, w] = p.staffAt, u = snapU(dir(w)); staff(L, add(T([x, -h]), u, SB), u, { orb: p.orb ?? 0.2 }); } if (!p.gone) mantle(L, T, g, p); },
  backSep: MN[1],
  // the standing collar behind the skull, its face rot-red, gilt along its top
  crest: (L, { T, g, p }) => collar(L, T, g, p),
  front: (L, ctx) => fallen(L, ctx),
  glow: (L, ctx) => light(L, ctx),
});
const { P, solve } = R;

// the head's states: crowned or bare ('b'); lit, flared ('f'), dim ('d'), out ('o'); level, nod, back
for (const cr of [true, false]) for (const e of ['', 'f', 'd', 'o']) {
  const h0 = head(cr, e), pre = (cr ? '' : 'b') + e;
  Object.assign(R.HELMS, { [pre + 'level']: h0, [pre + 'nod']: shear(h0, 0.2), [pre + 'back']: shear(h0, -0.2) });
}
const hk = (eye, tilt, crown = true) => (crown ? '' : 'b') + eye + tilt;

// ---- the staff of bone: a long shaft with knuckled joints, shod at its foot, its head a claw of three talons round a
// ball of grave-light. Drawn from the fist up (u) and down; p.orb: how bright the ball burns (0-2)
const SF = 30, SB = 36;
const orbAt = (h, u) => add(add(h, u, SF), u, 3.2);
function staff(L, h, u, p) {
  const n = perp(u), ln = lit(n), far = !!p.far, a = add(h, u, -SB), b = add(h, u, SF), ls = len(sub(b, a));
  local(L, a, u, ln, ls + 4, (aa, bb) => {
    if (aa < 0 || aa > ls) return 0; const j = (aa - 6) % 9.5, knob = aa > 4 && j > -0.6 && j < 1.2, w = knob ? 1.5 : aa < 2 ? 1.2 : 0.95;
    if (Math.abs(bb) > w) return 0;
    return col(BN, knob ? (bb > 0 ? 4 : 2) : bb > 0.25 ? 4 : bb > -0.45 ? 3 : 1, far);
  });
  // the talons and the ball they hold
  const c = orbAt(h, u);
  for (const s of [-1, 0, 1]) {
    const root = add(b, n, s * 1.2), tip = add(add(c, u, 2.4 + (s ? 0 : 1)), n, s * 3.2);
    for (let t = 0; t <= 1; t += 0.12) { const m = add(add(root, sub(tip, root), t), n, s * Math.sin(t * Math.PI) * 1.4); px(L, m[0], m[1], col(BN, t > 0.6 ? 4 : 3, far)); }
  }
  const lvl = p.orb ?? 0.6, r = 2.6 + lvl * 0.3;
  local(L, c, [1, 0], [0, 1], 5, (x, y) => { const d = Math.hypot(x, y); if (d > r) return 0; const v = (x * 0.55 - y * 0.62) / r; return NC[clamp(Math.round(2 + lvl + v * 1.4 + (d < 1.2 ? 1 : 0)), 1, 5)]; });
}

// ---- the robe below the waist
function robe(L, T, g, p) {
  const uS = 2.6, top = g.at(uS), fT = g.at(uS, 4.0 * WD)[0], bT = g.at(uS, -4.4 * WD)[0], yT = top[1];
  const pool = p.pool || 0, yH = -(p.hem ?? 7), sw = clamp(p.rb || 0, -6, 8) * 0.7 - (p.stir || 0), rip = p.rip, lit0 = !pool && (p.glowPool ?? 1) > 0.5;
  const fH = fT + 2.4 + pool * 6, bH = bT - 5.5 - pool * 7;
  const edge = (y) => { const t = clamp((y - yT) / (yH - yT)), e = t ** 1.35; return [lerp(bT, bH, e) - sw * e * 1.2, lerp(fT, fH, e) - sw * e, t]; };
  const xbH = edge(yH)[0];
  for (let y = Math.floor(yT); y <= Math.ceil(yH); y++) {
    const [xb, xf, t] = edge(y + 0.5), wv = xf - xb;
    for (let x = Math.floor(xb); x <= Math.ceil(xf); x++) {
      const cx = x + 0.5; if (cx < xb || cx > xf) continue;
      // the rags: a ragged triangle wave along the hem; walking, it runs back along the hem and the hem's line rolls
      const c = Math.floor(cx - xbH + (rip ?? 0) * 5), tri = Math.abs(((c % 5) + 5) % 5 - 2) / 2;
      const roll = rip === undefined ? 0 : Math.round(Math.sin((cx - xbH) * 0.42 + rip * Math.PI * 2) * 1.1);
      const cut = pool ? 0.3 + tri : 0.8 + tri * 2.6 + (hash(c, 11) < 0.25 ? 1 : 0) + roll, up = yH - (y + 0.5);
      if (up < cut) continue;
      const dfp = xf - cx, dbp = cx - xb, q = dbp / wv;
      let k;
      if (lit0 && up < cut + 1) k = NC[1];                                                          // its underside, in the grave-light
      else if (up < cut + 1.4) k = dfp < 1 ? RT[2] : RT[1];                                        // the hem gone to rot
      else if (dfp < 1) k = GO[t > 0.8 ? 2 : 3];
      else if (dfp < 2.6) k = RT[1];
      else if (dbp < 1.1) k = RB[1];
      else if (dbp < 2.2) k = RB[2];
      else {
        k = RB[3];
        for (const fq of [0.3, 0.62]) { const d = (q - fq) * wv, wd = 0.45 + t * 1.1; if (d > -wd && d < wd) { k = RB[2]; break; } if (d >= wd && d < wd + 1 && t > 0.15) { k = RB[4]; break; } }
        if (dfp < 3.6 && k === RB[3]) k = RB[4];
      }
      const P0 = T([x, y]); L.px(Math.floor(P0[0]), Math.floor(P0[1]), k);
    }
  }
}

// ---- the mantle behind him: hung from the shoulders, falling to just above his hem and spreading wide behind him,
// trailing as he moves (p.mt); its rotted lower edge turns up its red lining
function mantle(L, T, g, p) {
  const ys = Math.round(g.at(16.8, -3)[1]), xs = g.at(16.2, -6.4)[0], pool = p.pool || 0;
  const yB = -(p.hem ?? 7) - 1, sw = clamp(p.mt || 0, -6, 9) * 0.9 - (p.stir || 0) * 0.8, spine = (y) => { const t = clamp((y - g.hip[1]) / (g.neck[1] - g.hip[1])); return lerp(g.hip[0], g.neck[0], t); };
  for (let y = ys; y <= yB; y++) {
    const t = clamp((y + 0.5 - ys) / (yB - ys)), e = t ** 1.1, xb = xs - e * (8.5 + pool * 6) - sw * e * 1.3 - Math.sin(t * Math.PI) * 1.2, xf = Math.max(xb + 2, spine(y + 0.5));
    const c0 = Math.floor(xb), up = yB - (y + 0.5);
    for (let x = Math.floor(xb); x <= Math.ceil(xf); x++) {
      const cx = x + 0.5; if (cx < xb || cx > xf) continue;
      const tri = Math.abs((((x - c0) % 4) + 4) % 4 - 1.5) / 1.5; if (up < tri * 1.8) continue;
      const d = cx - xb; let k;
      if (up < 1.2 + tri * 1.8 && d < 6) k = RT[d < 1.5 ? 2 : 1];                                     // the lining, turned up
      else if (t < 0.1) k = MN[3];                                                                     // the shoulders, in the light
      else if (d < 1) k = MN[1];
      else if (Math.abs(d - (3 + t * 3.5)) < 0.55 && t > 0.15) k = MN[1];                              // a fold, deepening as it falls
      else if (Math.abs(d - (4 + t * 3.5)) < 0.55 && t > 0.15) k = MN[3];
      else k = MN[2];
      const q = T([x, y]); L.px(Math.floor(q[0]), Math.floor(q[1]), k);
    }
  }
}

// ---- the standing collar: stiff black flaring up and back from the capelet behind the skull, its top a rounded edge
// in three shallow scallops that stays below the circlet's band, gilt all along it; its face lined in rot-red. It
// tilts with his back; leaning back, it is pressed lower so it stays behind the skull; p.sag folds it down as the robe
// empties
function collar(L, T, g, p) {
  if (p.gone) return;
  const tilt = Math.max(0, -(p.lean + (p.curl || 0))), z = (1 - tilt / 70) * (1 - (p.sag || 0) * 0.45);
  const base = T(add(g.neck, g.u2, -2.6)), up = g.u2, fw = g.f2;
  local(L, base, up, fw, 16, (a, b) => {
    if (a < 0 || b > -1) return 0; a /= z;
    const w = -b - 1, bb = 7.2 + a * 0.5 + (p.sag || 0) * 2;                                                // its flare back
    if (w > bb) return 0;
    const top = 11 - (w / 10) ** 2 * 3.6 - Math.abs(Math.sin(w * Math.PI / 3.4)) * 0.8;                    // rounded, scalloped
    if (a > top) return 0;
    if (a > top - 1.15) return w < 4.5 ? GO[3] : GO[2];                                                    // the gilt edge
    if (w < 2.2) return a > 7 ? RT[2] : RT[1];                                                             // the lining, by the skull
    if (w > bb - 1) return MN[1];
    return a > top - 2.4 ? MN[3] : MN[2];
  });
}

// ---- over him: the dither of the casting hand's path, and the collar standing empty once the skull has dropped out of it
function over(L, { T, g, p }) {
  if (p.sweep) { const s = p.sweep, c = T([s.c[0], -s.c[1]]); sweep(L, c, s.a0, s.a1, s.r0, s.r1); }
  if (p.helmOff && !p.gone) collar(L, T, g, p);   // standing empty
}
// ---- what lies on the flags (the crown, the heap of the robe) and what he holds (the light in his palm): drawn over
// him; the loose crown is all gold (the bone between its tines was the skull's)
const CROWNI = {};
const crownImg = (k) => CROWNI[k] || (CROWNI[k] = grid(shear({ g: CROWN }, k === 'air' ? -0.5 : 0.34).g, { ...HPAL, a: GO[1], b: GO[2], B: GO[2], d: GO[3] }));
function fallen(L, { T, g, p }) {
  if (p.light) {                                                                                         // the skull of light kindling in his palm
    const hd = T(g.armN.hand), c = add(hd, [0, -(p.light.up ?? 3)]), r = p.light.r;
    local(L, c, [1, 0], [0, 1], r + 2, (x, y) => { const d = Math.hypot(x, y * 1.1); if (d > r) return 0; if (r > 3 && y > -1.6 && y < 0.2 && Math.abs(Math.abs(x - 0.6) - 1.1) < 0.6) return VOID; const v = (x * 0.5 - y * 0.6) / r; return NC[clamp(Math.round(3 + v * 1.4 + (d < r * 0.45 ? 1 : 0)), 2, 5)]; });
  }
  if (p.heap) heap(L, T, p);
  if (p.crown) { const im = crownImg(p.crown.k), q = T([p.crown.x, -p.crown.h]); L.blit(im, Math.round(q[0] - im.w / 2), Math.round(q[1] - im.h)); }
}
// the heap: the robe sunk on the flags, the mantle fallen over its back, the collar lying open on top of it; the rotted
// hem round its foot and the stole's gold down its front and over its top
function heap(L, T, p) {
  const w0 = -15, w1 = 11, H = p.heap.h ?? 12, pk = -3;
  const top = (x) => { const t = x < pk ? (x - w0) / (pk - w0) : 1 - (x - pk) / (w1 - pk); return H * Math.sin(clamp(t) * Math.PI / 2) ** (x < pk ? 0.6 : 0.9) - (hash(x, 5) < 0.25 ? 1 : 0); };
  const put = (x, y, k) => { const q = T([x, -y]); L.px(Math.floor(q[0]), Math.floor(q[1]), k); };
  for (let x = w0; x <= w1; x++) {
    const tp = Math.round(top(x));
    for (let y = 1; y <= tp; y++) {
      const up = tp - y, mant = x < pk + 2 - y * 0.5 && y > 1;
      let k;
      if (y === 1 || (y === 2 && hash(x, 9) < 0.45)) k = RT[(x & 1) ? 1 : 2];                              // the rotted hem
      else if (mant) k = up < 1 ? MN[3] : Math.abs(x - pk + 4 - y * 0.3) < 0.5 ? MN[1] : MN[2];             // the mantle
      else if (Math.abs(x - 4 - (y - 2) * -0.55) < 0.6) k = GO[3];                                          // the stole's gilt edge
      else if (Math.abs(x - 5.2 - (y - 2) * -0.55) < 0.7) k = RT[1];
      else k = up < 1 ? RB[4] : Math.abs(((x + y * 0.7) % 4) - 2) < 0.5 ? RB[2] : RB[3];
      if (up < 1 && x > pk && x < 8) k = GO[3];                                                             // the stole, over its top
      else if (up < 2 && up >= 1 && x > pk && x < 8) k = RT[1];
      put(x, y, k);
    }
  }
  // the collar lying open over the top of the heap: its red lining and its gilt rim
  for (let x = -11; x <= -2; x++) { const tp = Math.round(top(x)); put(x, tp + 1, x < -9 ? GO[3] : x < -8 ? GO[2] : RT[x < -5 ? 1 : 2]); if (x > -9 && x < -4) put(x, tp + 2, MN[2]); }
}
// ---- light that is not drawn round: the pool of grave-light under his hem, the halo of the staff's ball, the flare as
// the skull leaves his hand, the stroke of the staff on the flags, the last thread of the light leaving the skull
function light(L0, { F, T, g, p }) {
  const L = { px: (x, y, k) => { if (y < F.oy) L0.px(x, y, k); } };                                    // nothing below the floor
  const pool = p.glowPool ?? 1;
  if (pool) {                                                                                            // a glow, densest under him
    const c = T([0, 0]), hw = 12 * pool;
    for (let y = -3; y <= -1; y++) for (let x = -Math.ceil(hw); x <= Math.ceil(hw); x++) {
      const e = (x / hw) ** 2 + ((y + 1) / 2.4) ** 2; if (e > 1) continue;
      const v = (1 - e) ** 0.8; if (bayer(x + 40, y + 40) > v * 1.05) continue;
      const q = [c[0] + x, c[1] + y]; if (!F.img.a(q[0], q[1])) L.px(q[0], q[1], NC[v > 0.62 && y === -1 ? 3 : v > 0.3 ? 2 : 1]);
    }
  }
  if (p.halo && p.wf !== undefined) { const c = orbAt(T(g.armF.hand), snapU(dir(p.wf))); halo(L, F, c, p.halo); }
  if (p.flare) burst(L, T(p.flare.at), p.flare.r ?? 4, p.flare.t ?? 0);
  if (p.stroke) stroke(L, F, T([p.stroke.x, 0]), p.stroke.r ?? 20);
  if (p.thread) { const hO = p.helmOff; thread(L, T([hO.x + 8, -(hO.h + 9)]), p.thread.t); }
}
// a ring of dithered light round the staff's ball, outside what is already drawn
function halo(L, F, c, r) {
  const x0 = Math.floor(c[0]), y0 = Math.floor(c[1]);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y) / r; if (d > 1 || d < 0.45 || F.img.a(x0 + x, y0 + y)) continue;
    if (bayer(x + 16, y + 16) > (1 - d) * 1.7) continue; L.px(x0 + x, y0 + y, NC[d < 0.7 ? 3 : 2]);
  }
  for (let i = r - 1; i <= r + 2; i++) for (const [sx, sy] of [[0, -1], [1, 0], [-1, 0]]) L.px(x0 + sx * i, y0 + sy * i, NC[i < r + 1 ? 4 : 3]);
}
// a star of grave-light: a bright core, four rays, the diagonals shorter
function burst(L, c, r, t) {
  const x0 = Math.floor(c[0]), y0 = Math.floor(c[1]);
  for (let i = -r; i <= r; i++) { const k = Math.abs(i) < r * 0.4 ? 5 : Math.abs(i) < r * 0.75 ? 4 : 3; if (t > 0.4 && Math.abs(i) > r * 0.6) continue; L.px(x0 + i, y0, NC[k]); L.px(x0, y0 + i, NC[k]); }
  for (let i = 1; i <= Math.floor(r * 0.5); i++) for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) L.px(x0 + sx * i, y0 + sy * i, NC[3]);
  L.px(x0, y0, NC[5]);
}
// the staff struck on the flags: light running out over the stones both ways from its foot, thinning as it goes, and
// sparks of it standing up off them
function stroke(L, F, c, r) {
  const x0 = Math.floor(c[0]), y0 = Math.floor(c[1]);
  for (let x = -r; x <= r; x++) { const t = Math.abs(x) / r, h = t < 0.2 ? 3 : t < 0.55 ? 2 : 1; for (let y = 1; y <= h; y++) { if (t > 0.5 && bayer(x + 8, y) < (t - 0.5) * 2) continue; if (!F.img.a(x0 + x, y0 - y)) L.px(x0 + x, y0 - y, NC[y === 1 ? (t < 0.3 ? 5 : t < 0.7 ? 4 : 3) : 3]); } }
  for (const [x, h, l] of [[-11, 7, 3], [-6, 4, 2], [-3, 10, 3], [4, 6, 3], [8, 11, 2], [13, 5, 2], [-16, 3, 1], [17, 4, 1]]) for (let y = 0; y < l; y++) L.px(x0 + x, y0 - h - y, NC[y === 0 ? 4 : 3]);
  burst(L, [x0, y0 - 3], 4, 0);
}
// the last of the grave-light going up out of the skull, thinning as it goes
function thread(L, q, t) {
  const h = lerp(9, 14, t);
  for (let y = 0; y < h; y++) {
    const x = 1 + Math.round(y * 0.35 + Math.sin(y * 0.55 + t * 4) * 1.2 * (y / h)), fade = y / h;
    if (fade > 0.5 && bayer(x + 9, y + 9) < (fade - 0.5) * 1.6 + t * 0.5) continue;
    L.px(Math.floor(q[0]) + x, Math.floor(q[1]) - y, NC[fade < 0.3 ? 4 : fade < 0.65 ? 3 : 2]);
  }
}
// the trail of the cast: an open arc of grave-light along the path the hand swept about the shoulder (screen radians;
// its radius goes from rs to re as the arm straightens), a sparse dither behind a bright leading edge; broken in its
// first third, brightest at the hand
function sweep(L, c, a0, a1, rs, re) {
  const ccw = a1 < a0, R1 = Math.max(rs, re) + 1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const rp = lerp(rs, re, t), w = lerp(1.2, 3.4, t), d = rp - r; if (d < -0.5 || d > w) continue;
    if (t < 0.34 && Math.floor(t * 14) % 2) continue;                                                    // broken at its tail
    let k = 0;
    if (d < 0.5) k = NC[t > 0.8 ? 5 : t > 0.55 ? 4 : 3];                                                   // the edge, the hand's own path
    else if (bayer(x, y) < t * 0.55 * (1 - d / w)) k = NC[t > 0.6 ? 3 : 2];
    if (k) L.px(x, y, k);
  }
}
R.cfg.over = over;

// he floats: the body is carried LIFT above where it stood on the old clips, the hem a hand's breadth over the pool of
// grave-light; a frame's targets (hip, hands) are lifted with it unless pinned (the release point)
const LIFT = 2;
const up2 = (q) => q && [q[0], q[1] + LIFT];
const Q = (o, pin = {}) => { const st = R.cfg.stand, anT = o.an ? undefined : o.anT ?? st.anT, afT = o.af ? undefined : o.afT ?? st.afT;
  return P({ ...o, hip: up2(o.hip), ...(anT && { anT: pin.anT ? anT : up2(anT) }), ...(afT && { afT: up2(afT) }) }); };

function anims() {
  // idle: he hangs in the air and rises and settles on it, the hem rising and settling a beat behind him; the light in
  // his eyes and in the staff swells as he rises
  const bob = [0, 1, 2, 1], late = (i) => bob[(i + 3) % 4];
  const idle = { loop: true, frames: bob.map((b, i) => f(12, Q({ hip: [0, 37 + b], anT: [8, 37 + b - (i === 2 ? 1 : 0)], afT: [13, 44 + b], hem: 7 + late(i), orb: [0.5, 0.8, 1, 0.8][i], helm: i === 2 ? hk('f', 'level') : undefined }))) };
  // walk: he drifts, leaning into it, the hem riding the bob a beat late and a ripple running back along it, the mantle
  // streaming; the staff carried a little forward
  const walk = { loop: true, frames: bob.map((b, i) => f(8, Q({ hip: [1, 38 + b], lean: 9, curl: 3, anT: [6, 36 + b], afT: [15, 45 + b], wf: 175, hem: 8 + late(i), rip: i / 4, orb: 0.6 + b * 0.15 }), { adv: 7.2 })) };
  // ---- the cast. He turns his palm up; draws it back to his hip, where a skull of grave-light kindles in it (the
  // tell, held); swells it there, leaning back from it; throws it underhand from the open hand at you, the light
  // bursting from his fingers as it goes; holds the hand out; and takes it back
  const shN = (p) => { const q = solve(p).shN; return [q[0], -q[1]]; };
  const from = [-7, 37 + LIFT], to = [22, 51];
  const a3 = Q({ hip: [2, 37], lean: 8, curl: 4, tw: 0.4, anT: to, hn: 'open', ht: 3, helm: hk('f', 'level'), orb: 1, afT: [17, 41], hem: 7, flare: { at: [25, -51], r: 5 } }, { anT: 1 });
  const c3 = shN(a3), ang = (q) => Math.atan2(-(q[1] - c3[1]), q[0] - c3[0]);
  const attack = { loop: false, frames: [
    f(6, Q({ hip: [0, 37], lean: 1, anT: [9, 42], hn: 'cup', orb: 0.8, hem: 7 })),
    f(8, Q({ hip: [0, 37], lean: -3, tw: -0.3, anT: [-4, 38], hn: 'cup', ht: -3, light: { r: 2.4, up: 3 }, orb: 1.1, helm: hk('', 'back'), hem: 7 }), { ev: { tell: 1 } }),
    f(14, Q({ hip: [-1, 37], lean: -6, curl: -2, tw: -0.5, anT: [-7, 37], hn: 'cup', ht: -6, helm: hk('f', 'back'), light: { r: 4.2, up: 4 }, orb: 1.4, stir: 1, hem: 8 }), { ev: { tell: 1 } }),
    f(3, { ...a3, sweep: { c: c3, a0: ang(from), a1: ang(to), r0: len(sub(from, c3)), r1: len(sub(to, c3)) } }, { rel: [25, -51] }),
    f(6, Q({ hip: [2, 37], lean: 7, curl: 3, tw: 0.3, anT: [21, 49], hn: 'open', ht: 2, orb: 0.8, afT: [17, 42], hem: 7, flare: { at: [25, -51], r: 3, t: 0.6 } }, { anT: 1 })),
    f(8, Q({ hip: [1, 37], lean: 5, curl: 2, anT: [12, 41], ht: 1, orb: 0.6, afT: [15, 43], hem: 7 })),
  ] };
  // ---- the summoning. He lifts the staff off the flags and turns his palm up; takes it in both hands and holds it high
  // over him, rising on the air, the hem rising with him, the ball and his eyes blazing (the tell); sinks and drives its
  // foot down onto the flags and the light runs out over the stones (the call: the dead come up); and lets it stand
  const summon = { loop: false, frames: [
    f(8, Q({ hip: [0, 38], lean: -2, anT: [10, 44], hn: 'cup', afT: [13, 49], orb: 1.2, ht: -2, hem: 7 })),
    f(14, Q({ hip: [0, 41], lean: -5, curl: -3, anT: [13, 47], hn: 'fist', afT: [13, 62], orb: 2, halo: 5, ht: -6, helm: hk('f', 'back'), stir: 2, hem: 10 }), { ev: { tell: 1 } }),
    f(16, P({ hip: [1, 34], lean: 7, curl: 4, anT: [15, 45], hn: 'fist', afT: [15, 37.5], orb: 1.6, ht: 6, helm: hk('f', 'level'), stroke: { x: 15 }, hem: 7 }), { ev: { call: 1 } }),
    f(8, Q({ hip: [1, 37], lean: 4, curl: 2, anT: [9, 38], afT: [14, 43], orb: 0.9, ht: 2, hem: 7 })),
  ] };
  // hurt: thrown back on the air, the hem flung up, the skull snapped back, the staff rocked; then hanging, steadying
  const hurt = { loop: false, frames: [
    f(4, Q({ hip: [-3, 38], lean: -15, curl: -6, anT: [-2, 42], hn: 'open', afT: [10, 45], wf: 192, ht: -12, helm: hk('f', 'back'), orb: 1.2, stir: -2, hem: 9 })),
    f(8, Q({ hip: [-2, 37], lean: -6, curl: -2, anT: [5, 37], afT: [12, 44], wf: 185, ht: -4, orb: 0.7, hem: 7 })),
  ] };
  // death, his own: the blow throws him back, the light flaring in his eyes; it fails: the skull drops, the arms hang,
  // the staff leaves his hand and he sags down the air to the flags; the robe empties and goes down, the skull falling
  // out of the collar as it folds, the crown flung off it; a heap of cloth with the skull rolled off it and the crown
  // on the flags, and the last of the light going up out of the skull
  const heapP = { hip: [0, -80], gone: true, wf: undefined, glowPool: 0, staffAt: [13, 1.5, 270], helmOff: { x: 19, h: 0, k: 'bdnod' }, crown: { x: 31, h: 0, k: 'down' }, heap: {} };
  const death = { loop: false, frames: [
    f(6, Q({ hip: [-4, 39], lean: -18, curl: -8, anT: [-6, 46], hn: 'open', afT: [9, 46], wf: 196, ht: -14, helm: hk('f', 'back'), orb: 1.6, stir: -3, hem: 9 })),
    f(8, P({ hip: [0, 31], lean: 10, curl: 14, anT: [9, 22], hn: 'limp', afT: [6, 28], hf: 'limp', wf: undefined, ht: 20, helm: hk('d', 'nod'), hem: 1, staffAt: [12, 0.5, 215], orb: 0.3, glowPool: 0.6 })),
    f(10, P({ hip: [-1, 9], lean: -6, curl: 8, an: [8, 6], af: [-8, 6], empty: true, wf: undefined, pool: 1, hem: 0, sag: 1, helmOff: { x: 5, h: 12, k: 'bdnod' }, crown: { x: 19, h: 30, k: 'air' }, staffAt: [13, 1.5, 270], glowPool: 0.3 })),
    f(16, P({ ...heapP, thread: { t: 0 } })),
    f(5, P({ ...heapP, helmOff: { ...heapP.helmOff, k: 'bonod' }, thread: { t: 0.6 } }), { o: { dissolve: 0.35 } }),
    f(5, P({ ...heapP, helmOff: { ...heapP.helmOff, k: 'bonod' } }), { o: { dissolve: 0.7 } }),
  ] };
  return { idle, walk, attack, summon, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.6 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;

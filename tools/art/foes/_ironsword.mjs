// The Iron Ward Swordsman (kind `ironsword`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs):
// a soldier of General Varkoth's Iron Ward in the Barracks, the owner's grey-with-gold livery. A drilled man, not a
// lord: plate of plain gunmetal grey, its edges gilt (the plackart's rim, the pauldrons' lowest lames), a grey arming
// skirt hemmed in gilt under the faulds; a comb morion with a gilt crest, his face bare under its brim, strapped under
// the jaw; a kite shield of the Ward, grey with Velscour's gilt V and an iron rim, carried square before him on the far
// arm; an arming sword with a gilt cross and pommel, its point kept up over the shield's rim at the guard. He cocks the
// sword back over his shoulder behind the shield (the tell) and cuts over the rim at your head; he guards with the
// shield up to the brim of his morion and the sword drawn back low to answer. He dies on his face: the blow flings the
// sword arm up and out, the blade drops behind him, he goes to his knees and pitches forward onto his shield, the rim
// showing under his chest; the morion flies off ahead and rocks on its brim. Timing, boxes and events are the old clips' to the tick
// (src/foes/soldiery.js reads them; soldiery.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, ENV, HERO, f, ribbon, add, sub, len, perp, unit, clamp, local, bar, blend, shear, quarter, bayer, VOID, GD, LE } from './_plate.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const GR = PH.grey, BK = PH.black, SK = HERO.skin, IR = ENV.iron, ST = PH.plate, K = 1.0;
// the plate: gunmetal grey on the Halberdier's ramp (one company), the palest grey only its lit edge, the one glint cold
const M = [...GR, ST[6]];

// ---- the head, facing forward (right). A comb morion: the crest standing up off the bowl with its rim gilt, the brim a
// crescent swept up to points fore and aft, its lip gilt; his face under it, the brow in the brim's shadow, a short
// nose, a set mouth, a square jaw with the morion's strap under it; black hair at the nape. 0-6 the plate; a g G y the
// gilt (shadow to light); p q r t the skin (shadow to lit), k the eye; h j the hair; l m the strap
const HELM = { at: [10, 17], mt: [8, 0], shear: 0.2, g: [
  '........aG.......',
  '.......a45G......',
  '......a3455G.....',
  '......a3445G.....',
  '....1223344556...',
  '4...1122334455..5',
  'a45.1122333445.5G',
  '.aa411222333444G.',
  '...ag2122334GGG..',
  '...hhagggGGGqqr..',
  '....hhqpqqrrkrt..',
  '....hhqpqqrrrrtt.',
  '.....hqqqrrrrrq..',
  '......qqqrrrrpr..',
  '......pqqrrrrrq..',
  '.......llllllll..',
  '........pqqp.....'] };
// his head bare, the morion gone (and its strap with it): cropped black hair over the crown
const BARE = { at: HELM.at, shear: HELM.shear, g: [
  '.................',
  '.................',
  '.................',
  '.................',
  '.................',
  '......hhhh.......',
  '.....hhhjjj......',
  '....hhhjjjjj.....',
  '....hhhjjjjjjr...',
  '...hhhjjjjjqqrr..',
  ...HELM.g.slice(10).map((r) => r.replace(/[lm]/g, 'q'))] };
const HEADPAL = { a: GD[1], g: GD[2], G: GD[3], y: GD[4], p: SK[0], q: SK[1], r: SK[2], t: SK[3], k: VOID, h: BK[1], j: BK[3], l: LE[1], m: LE[3] };
// the morion alone, knocked loose: upright on its brim, rocked fore and aft, and turned over in the air
const LOOSE = { g: [...HELM.g.slice(0, 9), HELM.g[9].replace(/[hpqrt]/g, '.')], at: [8, 9] };

// ---- the kite shield of the Ward: a heater's flat top drawn down to a point, an iron rim lit along its top and front,
// the field matte grey in two bands, Velscour's V across it in gilt. Built as a grid (i I o the iron rim, b c d the
// field from shadow to lit, a g G the gilt) and seen upright, its top tipped at you (fwd) or knocked back
const SW = 14, SHH = 24;
const halfW = (r) => (r === 0 ? 4.8 : r < 9 ? 7 : 7 * Math.pow(1 - (r - 8) / (SHH - 8), 0.85) + 0.4);
function shieldRows() {
  const inside = (x, r) => r >= 0 && r < SHH && Math.abs(x + 0.5 - SW / 2) <= halfW(r);
  const rows = [];
  for (let r = 0; r < SHH; r++) {
    let s = '';
    for (let x = 0; x < SW; x++) {
      if (!inside(x, r)) { s += '.'; continue; }
      const L = !inside(x - 1, r), Rt = !inside(x + 1, r), U = !inside(x, r - 1), D = !inside(x, r + 1);
      if (U || L || Rt || D) { s += U ? (x > SW / 2 ? 'I' : 'i') : Rt ? (r < 12 ? 'I' : 'i') : L ? 'o' : 'o'; continue; }
      const t = (x + 0.5) / SW;
      // the V: two gilt bands from the upper corners meeting low in the middle
      const cx = SW / 2, vy = 15.2 - Math.abs(x + 0.5 - cx) * 1.5, dv = r + 0.5 - vy;
      if (dv > -1.6 && dv < 0.4 && r > 1) { s += x + 0.5 > cx ? (dv > -0.6 ? 'G' : 'g') : dv > -0.6 ? 'g' : 'a'; continue; }
      s += t < 0.22 ? 'b' : t > 0.62 && r < 13 ? 'd' : 'c';
    }
    rows.push(s);
  }
  return rows;
}
const SH0 = { g: shieldRows(), at: [7, 9] };
const SHIELDS = { up: SH0, fwd: shear(SH0, 0.2), back: shear(SH0, -0.2), flat: { at: [12, 3], g: [
  '...oiiiiiiiiiiiiiiiiIIi..',
  '..obbbccccccaggGccddddIi.',
  '.oIIIIIIIIIIIIIIIIIIIIIIo',
  '.o1111111111111111111111o'] } };
const SHPAL = { b: GR[1], c: GR[2], d: GR[3], i: IR[2], I: IR[4], o: IR[1], 1: IR[0], a: GD[1], g: GD[2], G: GD[3] };

// ---- the arming sword: a gilt wheel pommel, the grip bound in dark leather, a straight gilt cross, a blade of bright
// steel with one lit edge and a fuller down its forte
const BLADE = 28, GRIPL = 4, WLEN = BLADE + 3;
function sword(L, h, u, p) {
  const n = perp(u), dm = p.far ? 1 : 0, S = (i) => ST[clamp(i - dm, 0, 6)];
  bar(L, add(h, u, 3), u, 0, BLADE, 1.5, (t, s) => {
    const hw = t < BLADE - 6 ? 1.5 : 1.5 * (BLADE - t) / 6 + 0.3; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.8) return S(6);
    if (s < -hw + 0.8) return S(2);
    if (t < BLADE * 0.6 && Math.abs(s) < 0.4) return S(3);
    return s > 0 ? S(5) : S(4);
  });
  bar(L, h, u, -GRIPL, 1.2, 0.8, (t, s) => (Math.abs(t + 2.2) < 0.5 ? LE[1] : LE[s > 0 ? 3 : 2]));
  local(L, add(h, u, -GRIPL - 1.2), u, n, 3, (a, b) => (Math.hypot(a * 1.1, b) < 1.7 ? GD[b > 0.3 ? 4 : b < -0.7 ? 2 : 3] : 0));
  const up = n[1] < 0 ? 1 : -1;
  for (const [at, rear] of [[2.4, 0]]) {
    const c = add(h, u, at);
    for (let i = -3; i <= 3; i++) { const q = add(c, n, i), j = i * up; L.px(Math.floor(q[0]), Math.floor(q[1]), GD[rear ? 2 : j > 1 ? 4 : j > -1 ? 3 : 2]); }
  }
}

// ---- the shield where it is: on the far fist (at its offset), or loose (falling, or lying on the floor)
function shieldAt(L, T, g, p) {
  if (p.shAt) { const [x, h, key] = p.shAt, S = SHIELDS[key], q = T([x, -h]); L.blit(SIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1])); return; }
  if (p.sv === null) return;
  const key = p.sv || 'up', S = SHIELDS[key], d = p.sd || [1, 0], q = T(add(g.armF.hand, [d[0], -d[1]]));
  L.blit(SIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1]));
}
// the loose morion: [x, h, key] where its brim's lip sits
function morionAt(L, T, mo) {
  const [x, h, key] = mo, im = LIMG[key], S = LOOSES[key], q = T([x, -h]);
  L.blit(im, Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1]));
}

const R = plateRig({
  M, k: K, wide: 1.04, chest: 1.02, armW: 0.94, rim: 4, helm: { ...HELM, pal: HEADPAL }, neck: 0.2, pauldron: 1.0, farPauldron: 0.9,
  pauldronTrim: GD, trim: GD,
  stand: { hip: [0, 32], lean: 4, curl: 1, anT: [7, 37], w: 120, afT: [15, 34], hf: 'fist', fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  weapon: sword,
  // a plain sword belt of black leather, its buckle gilt
  torso: ({ u, v, db, bl }) => {
    if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.4 && v < 3.2) return GD[u > bl ? 4 : 2]; return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    return undefined;
  },
  // the arming skirt under the faulds: grey, matte, split up the front, hemmed in gilt, swinging a beat behind the hips
  skirt: (L, { T, g, p }) => {
    if (p.noSkirt) return;
    const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.2, 0.2), ln = p.skl ?? 13, b = add(a, [0.6 - sw * 0.5, ln]), m = add(a, [0.4 - sw * 0.15, ln * 0.5]);
    ribbonSkirt(L, T, a, m, b, ln);
  },
  skirtSep: GR[0],
  back: (L, { T, g, p }) => { if (p.shBack) shieldAt(L, T, g, p); },
  backSep: IR[0],
  over: (L, { T, g, p }) => { if (!p.shFront && !p.shBack) shieldAt(L, T, g, p); },
  overSep: IR[0],
  front: (L, ctx) => {
    const { T, g, p } = ctx;
    // the tell: the sword hand goes back by his ear, so the head is laid again over the arm
    if (p.headFront && ctx.head) { const { x, y, H } = ctx.head; ctx.F.part((M2) => M2.blit(headImg(H), x, y), { sep: GR[0] }); }
    if (p.shFront) shieldAt(L, T, g, p);
    if (p.mo) morionAt(L, T, p.mo);
  },
  // the blade's smear, laid after the ink so its dither stays open, and only in the air round him
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
});
const SIMG = Object.fromEntries(Object.entries(SHIELDS).map(([k, v]) => [k, R.G(v.g, SHPAL)]));
const LOOSES = { up: LOOSE, fwd: shear(LOOSE, 0.3), back: shear(LOOSE, -0.3), air: { g: quarter(LOOSE.g), at: [4, 8] } };
const LIMG = Object.fromEntries(Object.entries(LOOSES).map(([k, v]) => [k, R.G(v.g, HEADPAL)]));
// the bare head at the angles it is seen, and lying on its back (a quarter turn, face up, the crown toward the floor's
// left); `at` the neck
R.HELMS.bare = BARE; R.HELMS.bareNod = shear(BARE, 0.2); R.HELMS.bareBack = shear(BARE, -0.2);
// and face down (the other quarter turn: the crown forward, the face to the floor)
{ const H = BARE.g.length, w = Math.max(...BARE.g.map((r) => r.length)), cw = Array.from({ length: w }, (_, r) => BARE.g.map((row) => row[r] || '.').reverse().join(''));
  R.HELMS.bareDown = { g: cw, at: [H - BARE.at[1], BARE.at[0]] }; }
const HIMG = new Map(), headImg = (H) => { if (!HIMG.has(H)) HIMG.set(H, R.G(H.g, HEADPAL)); return HIMG.get(H); };

function ribbonSkirt(L, T, a, m, b, ln) {
  ribbon(L, [T(a), T(m), T(b)], [9.4, 10, 10.6], (s, uu) => {
    if (uu > ln - 3 && Math.abs(s + 0.05) < (uu - (ln - 3)) * 0.08) return 0;            // split up the front
    if (uu > ln - 1) return GD[s < -0.3 ? 3 : s > 0.5 ? 1 : 2];                          // the gilt hem
    if (s > 0.7) return GR[0];
    if (s < -0.7) return GR[3];
    if (Math.abs(s - 0.22) < 0.12 && uu > 2.5) return GR[1];                              // a fold
    return GR[s < -0.25 ? 3 : 2];
  }, { flat: true });
}

// a blade's smear: the sector the blade swept about the fist, in its own cool steel, all of it dither: nothing in its
// first third out from the fist, thin toward the tail of the sweep, a broken one-pixel rim on the point's path in the
// last third of it
function drawFan(L, fn, T, under) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1 && t > 0.66;
    if (k < 0.34) continue;
    let d = (0.1 + 0.42 * k) * t ** 1.4;
    if (rim) d = Math.min(0.6, d + 0.24);
    else if (t > 0.9) d = Math.min(0.5, d + 0.12);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? ST[t > 0.85 ? 6 : 5] : d > 0.34 ? ST[5] : ST[4]);
  }
}
const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { c, a0, a1, r1 };
};

const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.7) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep);
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: square behind the shield, the sword's point up over its rim; he breathes: the head and the shield settle a
  // pixel and lift, the point after them
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, sd: [1, -1] })),
    f(12, P({ hy: -1, sd: [1, -1], anT: [7, 36] })),
    f(8, P({ anT: [7, 36] })),
  ] };
  // walk: the drilled march, each foot planted five frames of eight; the shield and the point ride the steps, the
  // skirt a beat behind
  const W = { adv: 3.25, x0: 6, n: 8, pl: 5, lift: [3, 4.6, 2.4] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    hip: [0, 32 + bob[i]], lean: 6 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [7 + roll[i], 37 + bob[(i + 7) % 8]], afT: [15 - roll[i], 34 + bob[(i + 7) % 8]],
  }), { adv: 3.25 })) };

  // the cut: the shield goes out before him and the sword is drawn back over his shoulder, the hand by his ear and the
  // point behind him (held: the tell); he steps in and the blade comes over the top and level across the shield's rim at
  // your head, and on down to your chest; the front foot lifts as he comes back behind the shield
  const a0 = P({ hip: [-1, 32], lean: 2, curl: 0, tw: -0.3, anT: [11, 44], w: 160, afT: [16, 36], fn: [6, 0, 0], ff: [-7, 0, 0], ht: -2 });
  const a1 = P({ headFront: 1, hip: [-3, 31], lean: -5, curl: -4, tw: -0.8, anT: [-13, 56], anB: -1, w: 250, wBack: 1, afT: [16, 38], sd: [1, -1], fn: [7, 1, -12], ff: [-7, 0, 0], ht: -5 });
  const a2 = P({ hip: [2, 31], lean: 8, curl: 2, tw: 0.3, anT: [12, 58], w: 150, afT: [15, 36], fn: [12, 1.5, -6], ff: [-7, 0, 0], ht: -2 });
  const a3 = P({ hip: [6, 29], lean: 20, curl: 4, tw: 1, anT: [27, 46], w: 90, afT: [14, 32], fn: [16, 0, 0], ff: [-5, 1.5, 18], ht: 3 });
  const a4 = P({ hip: [6, 28], lean: 22, curl: 5, tw: 1, anT: [28, 41], w: 76, afT: [14, 31], fn: [16, 0, 0], ff: [-5, 1.8, 22], ht: 5 });
  const a5 = P({ hip: [6, 28], lean: 22, curl: 5, tw: 1, anT: [27, 38], w: 72, afT: [14, 31], fn: [16, 0, 0], ff: [-5, 1.8, 22], ht: 6 });
  const a6 = P({ hip: [3, 30], lean: 12, curl: 3, tw: 0.5, anT: [16, 36], w: 100, afT: [14, 33], fn: [11, 2.5, -8], ff: [-7, 0, 0], ht: 2 });
  const a7 = { ...mix(a6, GUARD, 0.6), w: 120, fn: [6, 0, 0], ff: [-7, 0, 0] };
  const attack = { loop: false, frames: [
    f(4, a0), f(9, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: fan(a1, a2, 1, 0.9) }),
    f(2, { ...a3, fan: fan(a2, a3, 1, 1.2) }, { hit: [29, -49, 30, 8] }),
    f(5, { ...a4, fan: fan(a3, a4, 1, 0.3) }, { hit: [31, -42, 30, 10] }),
    f(3, a5, { hit: [30, -40, 29, 12] }),
    f(4, a6), f(5, a7),
  ] };

  // block: the shield up to the brim of his morion, its top tipped at you so its face reads; the head down behind its
  // rim; the sword drawn back low at his hip for the answer; the feet set wide
  const block = { loop: true, frames: [f(6, P({ hip: [-1, 30], lean: 10, curl: 3, tw: -0.3, anT: [3, 30], w: 110, afT: [13, 42], sv: 'fwd', sd: [1, 1], shFront: 1, fn: [7, 0, 0], ff: [-8, 1, 14], ht: 8, hy: -1 }))] };

  // hurt: the blow gets past the shield: rocked back on his heels, the head snapped back under the brim, the shield
  // knocked out wide and the sword arm thrown up; then he settles back behind the shield
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 32], lean: -9, curl: -6, anT: [4, 46], w: 160, afT: [17, 40], sv: 'back', ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 32], lean: -2, curl: -2, anT: [7, 36], w: 125, afT: [15, 35], ht: -4 })),
  ] };

  // death: the blow rocks him back on his heels and flings the sword arm up and out; the hand opens and the blade
  // drops behind him; his legs go and he drops to his knees, the shield's point on the floor; he pitches forward, the
  // morion flying off ahead, and falls on his face, the shield flat under his chest with its rim showing; the morion
  // rolls on ahead of him and rocks on its brim
  const open = { hn: 'open' }, dropped = { wn: null, floorW: [-10, 1.5, 270], floorBack: 1 };
  const knees = { fn: [-10, 1, 70], ff: [-13, 0.5, 72] };
  const prone = { ...open, ...dropped, helm: 'bareDown', hip: [12, 8], lean: 86, curl: 2, anT: [8, 2], hf: 'open', afT: [24, 3], shAt: [17, 1, 'flat'], shFront: 1, sv: null, hy: -3, fn: [-16, 4, 80], ff: [-18, 3, 85] };
  const rest = P({ ...prone, mo: [54, 0, 'up'] });
  const death = { loop: false, frames: [
    f(5, P({ hip: [-4, 32], lean: -12, curl: -8, anT: [15, 58], anB: -1, w: 145, afT: [20, 33], sv: 'back', ht: -14, fn: [7, 0, 0], ff: [-8, 0, 0] })),
    f(6, P({ ...open, wn: null, floorW: [-13, 36, 345], floorBack: 1, hip: [-2, 26], lean: 6, curl: 6, anT: [4, 30], afT: [12, 26], sv: 'up', ht: 10, fn: [7, 0, 0], ff: [-8, 0.5, 20] })),
    f(7, P({ ...open, ...dropped, ...knees, hip: [1, 16], lean: 10, curl: 10, anT: [6, 10], afT: [12, 12], shAt: [14, 12, 'fwd'], sv: null, ht: 14 })),
    f(5, P({ ...open, ...dropped, ...knees, helm: 'bareNod', mo: [38, 30, 'air'], hip: [5, 13], lean: 50, curl: 8, anT: [26, 8], afT: [22, 8], shAt: [22, 6, 'fwd'], sv: null })),
    f(3, P({ ...prone, mo: [50, 3, 'fwd'] })),
    f(18, rest),
    ...[0.3, 0.55, 0.8].map((d) => f(5, rest, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death, block };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.7 }));   // jump and land: tools/art/foes/_plated.mjs
export const ironsword = kind;
export const rig = R;

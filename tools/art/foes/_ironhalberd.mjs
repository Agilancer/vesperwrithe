// The Iron Ward Halberdier (kind `ironhalberd`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// with legs of his own: a heavy foot soldier of General Varkoth's Iron Ward in the Barracks, one of a drilled company,
// not a knight. Munition half-armour in the Ward's grey with its gold: a sallet whose tail sweeps down over the nape
// and a bevor up to the sight, a gilt brow band and comb; a plain breastplate struck with the Ward's gilt chevron,
// pauldrons edged in gilt, mail at the upper arm; tassets of two lames over grey hose, and tall leather boots. A
// Swiss halberd longer than he is tall: a broad straight-edged blade, a back spike and a top spike on an ash haft, a
// gilt ring at the socket. He carries it at the port, swings it up behind his head and brings it down in one heavy
// chop; struck down, his legs go from under him, he sits down hard and falls back, and the halberd falls across him.
// Timing, boxes and events are the old clip's to the tick (src/foes/soldiery.js reads them; soldiery.mjs puts them in
// the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, GD, f, add, sub, len, dir, perp, lerp, clamp, local, bar, blend, litSide, bayer, unit, dot2, L2, neg, VOID } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH, ENV } from '../palette.mjs';

// the Ward's gunmetal grey, its one glint cold: the same plate as the Swordsman of his company (_ironsword.mjs); leather,
// hose and the ash of the haft
const GR = PH.grey, S = [GR[0], GR[2], GR[3], GR[4], GR[5], GR[5], PH.plate[5]], LT = PH.leather, HO = PH.hose, WD = ENV.wood;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];

// ---- the sallet: 0-6 grey, g G y the gilt (comb, brow band, rivets), k the dark of the sight
const SALLET = { at: [8, 10], mt: [9, 0], shear: 0.16, pal: { g: GD[2], G: GD[4], y: GD[3], k: VOID }, g: [
  '........gGy......',
  '......11gG344....',
  '....1122gG34445..',
  '...11223334445...',
  '..1122ggyyyyGGGG.',
  '.0112222333kkkkk.',
  '0011122223344566.',
  '000.111223344456.',
  '.....1122334445..',
  '......11223344...',
  '........1122.....'] };

// ---- the halberd: an ash haft shod with a steel butt, langets down from the socket and a gilt ring at it; a broad
// blade with a straight edge on the edge side, a back spike opposite and a four-sided spike on top. FORE px of haft lie
// ahead of the near fist to the socket, BUTT behind it
const FORE = 28, BLADE = 12, SPIKE = 8, BUTT = 19, WLEN = FORE + BLADE + SPIKE;
function halberd(L, h, u, p) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n);
  // the haft: ash lit along its upper side, the steel shoe at the butt, the langets riveted down from the socket
  bar(L, h, u, -BUTT, FORE + 1, 0.9, (t, s) => {
    if (t < -BUTT + 2.5) return S[s > 0 ? 5 : 2];
    if (t > FORE - 7) return S[s > 0 ? 5 : 3];
    return s > 0 ? WD[4] : WD[2];
  });
  // the gilt ring at the socket
  bar(L, add(h, u, FORE - 1.2), u, 0, 1.2, 1.4, (t, s) => GD[s > 0.3 ? 4 : s > -0.6 ? 3 : 2]);
  const c = add(h, u, FORE);
  local(L, c, u, n, 22, (a, b) => {
    // the top spike: four-sided, its lit face and its ridge
    if (a > BLADE - 1 && a <= BLADE + SPIKE && Math.abs(b) < 1.7 - (a - BLADE + 1) * 0.18) return S[b * lit > 0.2 ? 6 : b * lit > -0.5 ? 4 : 2];
    if (a < -0.4 || a > BLADE) return 0;
    // the blade: broad, its edge straight and a little hollowed, its upper corner running up into the spike, its lower
    // one swept back toward the haft
    if (b > 0.6) {
      const edge = 7.6 - Math.sin((a / BLADE) * Math.PI) * 0.6, top = BLADE - 0.4 - (b - 0.6) * 0.32, bot = 1.6 + (b > 5 ? (b - 5) * 1.1 : 0);
      if (b > edge || a > top || a < bot - 1.2 + (b < 2 ? -1 : 0)) return 0;
      if (b > edge - 1.1) return S[6];
      if (b > edge - 2.1) return S[5];
      if (b < 1.6) return S[2];
      return S[a * lit > BLADE * 0.62 ? 4 : a < 3.4 ? 2 : 3];
    }
    // the back spike: a short beak, turned a little up toward the head
    if (b < -0.6) {
      const m = 6.4 + (-b - 0.6) * 0.34, w = 1.7 - (-b - 0.6) * 0.33;
      if (b < -5.6 || Math.abs(a - m) > w) return 0;
      return S[a > m ? 4 : 2];
    }
    return 0;
  });
}

// ---- hose and boots: the thigh in the Ward's grey hose under the tassets, a tall boot of brown leather from under the
// knee, lit down its front, its top turned down in a cuff
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343...4', '.2443.44', '.234444.', '.123331.', '.1111...'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  // the hose
  R.piece(L, hp, kn, fr, (t) => [lerp(3.0, 2.3, t), -lerp(3.4, 2.4, t)], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  // the hose on down past the knee to the boot's top
  R.piece(L, kn, an, fr, (t) => [lerp(2.4, 2.0, t), -(lerp(2.3, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.0)], { far, ramp: HO, a0: -0.5, a1: -8, extra: (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  // the boot's leg from a hand under the knee, its cuff turned down
  R.piece(L, kn, an, fr, (t) => [lerp(2.6, 2.0, t), -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.1)], {
    far, ramp: LT, a0: 3.4, a1: 1,
    extra: (a, b, t, dl, dd) => (a < 5.6 ? (a < 4.3 ? 2 : dl < 1.2 ? 5 : 4) : dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  // the knee cop: a small almond of plate over the knee, its glint up and forward
  { const ut = unit(hp, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : neg(n0);
    local(L, add(kn, n, 0.9), ax, n, 5, (a, b) => {
      const e = (a / 2.5) ** 2 + (b / 2.1) ** 2; if (e > 1) return 0;
      const v = -a / 2.5 * 0.7 + (b / 2.1) * 0.7;
      return col(S, far ? (v > -0.2 ? 3 : v > -0.7 ? 2 : 1) : v > 0.35 && e < 0.5 ? 5 : v > -0.2 ? 4 : v > -0.7 ? 3 : 1, 0);
    }); }
  // the tasset: two lames of plate riding the thigh, wider than it, from under the faulds to above the knee; a gilt
  // rivet on each lame
  R.piece(L, hp, kn, fr, (t) => [lerp(3.9, 3.6, t), -lerp(3.9, 3.3, t)], {
    far, a0: -2.5, a1: 0,
    extra: (a, b, t, dl, dd, l) => {
      if (t > 0.56) return 0;
      const lame = a < l * 0.27 ? 0 : 1, a0 = lame ? l * 0.27 : -2.5, a1 = lame ? l * 0.56 : l * 0.27;
      if (a > a1 - 0.9) return 1;                                                         // the lame's dark lower lip
      if (!far && Math.abs(a - (a0 + a1) / 2) < 0.6 && Math.abs(dl - 1.6) < 0.6) return GD[3];
      if (a < a0 + 1.1) return dl < 2.4 ? 5 : dd < 1 ? 2 : 4;                                   // the roll along its top
      return dl < 1 ? 5 : dl < 2.6 ? 4 : dd < 1 ? 1 : dd < 2 ? 2 : 3;
    },
  });
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

const R = plateRig({
  M: S, k: 1, wide: 1.06, chest: 1.04, armW: 0.94, rim: 4, helm: SALLET, neck: 0.2, mail: S, pauldron: 1.0, farPauldron: 0.9, pauldronTrim: GD,
  trim: GD,
  stand: { hip: [0, 32], lean: 4, curl: 1, anT: [10, 39], w: 150, both: -15, fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN, leg,
  weapon: halberd,
  // the breastplate struck with the Ward's chevron in gilt
  torso: ({ u, v, df, db, bl }) => {
    // faulds: two lames under the breastplate, each rolled and lit along its top
    if (u < 5.2 && !(u > bl - 0.8 && u < bl + 0.9)) { const fl = ((5.2 - u) / 2.6) % 1; if (fl > 0.8) return S[db < 1 ? 0 : 1]; if (fl < 0.3) return S[db < 1 ? 2 : df < 2.6 ? 5 : 4]; return S[db < 1 ? 1 : df < 1.4 ? 5 : df < 4 ? 3 : 2]; }
    if (u > 9.6 && u < 14.6) { const e = Math.abs(v - 1.9), uc = 10.4 + e * 1.15; if (e < 2.6 && u > uc && u < uc + 1.3) return GD[u < uc + 0.6 ? (df < 2.4 ? 4 : 3) : 2]; }
    return undefined;
  },
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
});

// the halberd's smear: the sector its head swept about the fists, in the Ward's own grey, all of it dither. Thin toward
// the tail of the sweep, broken in its first third out from the hands, densest (never solid) along the point's path
function drawFan(L, fn, T, under) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.6, ik = fn.inner || 0;
    if (k < ik) continue;
    const kk = ik ? (k - ik) / (1 - ik) : k;
    let d = kk < 0.34 ? 0.2 * (kk / 0.34) * t : (0.14 + 0.46 * kk) * t ** 1.3;
    if (ik) d *= 0.35 + 0.65 * kk;
    if (rim) d = Math.min(0.56, d + 0.2 * t);
    else if (t > 0.88 && k > 0.34) d = Math.min(0.6, d + 0.2);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? S[t > 0.6 ? 6 : 5] : d > 0.38 ? S[5] : S[4]);
  }
}
const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7, inner = 0) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { c, a0, a1, r1, inner };
};

const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.7, inner = 0) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep, inner);
// a planted foot stays on the same pixel of the floor, and the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: at the port, the lead fist high on the haft and the rear one at his hip, the head up before him; he breathes,
  // and the head of the halberd dips a pixel with it
  const idle = { loop: true, frames: [
    f(12, P({})), f(8, P({ hy: -1 })), f(12, P({ hy: -1, anT: [10, 37] })), f(8, P({ anT: [10, 37] })),
  ] };
  // walk: the company's march, each foot planted five frames of eight, the halberd steady at the port
  const W = { adv: 3.25, x0: 7, n: 8, pl: 5, lift: [3, 5, 2.6] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({ hip: [0, 32 + bob[i]], lean: 5 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4), anT: [10 + roll[i] * 2, 38 + bob[(i + 7) % 8]] }), { adv: 3.25 })) };

  // the chop: the halberd is swung up and back over his head and held there (the tell); it comes over the top as he
  // steps in, cuts level through your chest and drives on down to your knees, his weight behind it (the shake)
  const RF = [-7, 0, 0], FN = GUARD.fn;
  const a0 = P({ hip: [-1, 32], lean: 0, anT: [8, 44], w: 172, both: -14, fn: FN, ff: RF, ht: -2 });
  const a1 = P({ hip: [-3, 31], lean: -10, curl: -6, tw: -0.8, anT: [-8, 52], w: 225, both: 8, wBack: 1, fn: [9, 2, -12], ff: RF, ht: -4 });
  const a2 = P({ hip: [0, 31], lean: 6, curl: 2, tw: 0.4, anT: [10, 58], w: 140, both: -12, fn: [13, 3.5, -4], ff: [-7, 0.5, 8] });
  const a3 = P({ hip: [4, 29], lean: 18, curl: 4, tw: 1.6, anT: [17, 40], w: 88, both: -12, fn: [17, 0, 0], ff: [-7, 1.5, 18], ht: 4 });
  const a4 = P({ hip: [5, 27], lean: 26, curl: 6, tw: 1.8, anT: [17, 39], w: 70, both: -12, fn: [17, 0, 0], ff: [-8, 2, 24], ht: 8 });
  const a5 = P({ hip: [5, 27], lean: 24, curl: 5, tw: 1.6, anT: [17, 39], w: 70, both: -12, fn: [17, 0, 0], ff: [-8, 2, 22], ht: 6 });
  const a6 = P({ hip: [2, 30], lean: 10, curl: 3, tw: 0.5, anT: [13, 40], w: 120, both: -13, fn: [12, 3, -8], ff: RF, ht: 2 });
  const a7 = { ...mix(a6, GUARD, 0.65), w: 145, both: -14, fn: FN, ff: RF };
  const attack = { loop: false, frames: [
    f(5, a0), f(13, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: fan(a1, a2, 1, 0.7, 0.45) }),
    f(2, { ...a3, fan: fan(a2, a3, 1, 1.2) }, { hit: [34, -45, 34, 14] }),
    f(7, { ...a4, fan: fan(a3, a4, 1, 0.6) }, { ev: { shake: 1 }, hit: [34, -39, 32, 22] }),
    f(4, a5), f(7, a6), f(5, a7),
  ] };

  // hurt: the blow rocks him back on his heels, the halberd's head thrown up, the helm snapped back
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 32], lean: -9, curl: -6, anT: [8, 42], w: 168, ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 32], lean: -2, curl: -2, anT: [9, 39], w: 156, ht: -4 })),
  ] };

  // death: he reels; the halberd slips from his hands and topples forward as his legs go from under him; he sits down
  // hard, the halberd crashes across his shins, and he falls back flat and lies there under it
  const open = { hn: 'open', hf: 'open' };
  const fallen = (bx, a) => { const u = dir(a); return [bx + u[0] * BUTT, u[1] < 0 ? -u[1] * BUTT : 0, a]; };   // the haft's grip point with its butt at bx on the floor
  const d0 = P({ hip: [-3, 32], lean: -12, curl: -7, anT: [8, 44], w: 176, both: -14, ht: -14, fn: [7, 2.5, -16] });
  const d1 = P({ ...open, both: undefined, wn: null, floorW: fallen(8, 150), hip: [-6, 30], lean: -10, curl: -6, an: [60, 40], af: [-30, 40], fn: [5, 3, -18], ff: [-12, 0, 0], ht: -10 });
  const d2 = P({ ...open, both: undefined, wn: null, floorW: fallen(8, 118), hip: [-11, 11], lean: -14, curl: -4, an: [40, 30], af: [-50, 30], fn: [8, 1, -40], ff: [-1, 0.5, -30], ht: -4 });
  const d3 = P({ ...open, both: undefined, wn: null, floorW: [9, 3, 92], hip: [-12, 6], lean: -52, curl: -6, an: [-30, 30], af: [-60, 20], fn: [12, 1.5, -70], ff: [4, 0.5, -60], ht: -2 });
  const d4 = P({ ...open, both: undefined, wn: null, floorW: [9, 3, 92], hip: [-14, 6], lean: -74, curl: -8, an: [-70, 30], af: [-90, 20], fn: [14, 2, -76], ff: [6, 1, -66], ht: -6 });
  const d5 = P({ ...open, both: undefined, wn: null, floorW: [9, 3, 92], hip: [-14, 5], lean: -82, curl: -4, an: [-80, 20], af: [-100, 20], fn: [14, 1.5, -80], ff: [6, 0.5, -70], helm: 'side', hx: -6, hy: -6 });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.7 }));   // jump and land: tools/art/foes/_plated.mjs
export const ironhalberd = kind;
export const rig = R;

// Cestus Knight. A pugilist in copper plate gone green at the seams: a round armet with a barred grille sunk between his
// shoulders, a leather fauld, forearms wound in chain, and no weapon but a pair of great spiked gauntlets. He fights with
// his guard up: a jab and a cross, an uppercut from the floor, or both fists hammered down so the flags heave out on both
// sides of him.
// He stands in the armiger's harness (tools/art/foes/_armiger.mjs): its plate in his copper, great round pauldrons carried
// high in a boxer's hunch, the breast beaten (the hammer's dents all over it, verdigris in its seam), a comb of green
// horsehair, a leather tongue at the belt and a prize-fighter's green sash behind, all three simulated
// (tools/art/foes/_drape.mjs). The harness's arms are his; over each fist this file lays the cestus and winds the chain.
import { armiger } from './_armiger.mjs';
import { plateRig, collapse, f, add, perp, neg, unit, snapU, dot2, L2, clamp, local, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS } from '../palette.mjs';
import { sealed } from './_oathkit.mjs';

const M = [...FG.copper, ENV.gold[5]], V = ARMS.teal, LE = PHOBOS.leather, I = ENV.iron, HO = FG.holy;
// ---- the armet: 0-6 copper, v V the verdigris on its brow band and collar, k the slots of the grille, c e E the light
const helm = { at:[8,13], mt:[5,1], shear:.14, pal:{ v:V[2], V:V[4] }, g:[
  '......23344556.......',
  '....122334455666.....',
  '...12233445556666....',
  '..1223334445556666...',
  '..12233344455566665..',
  '.122vvVVvvVVvvVVVV5..',
  '.1223334445kkkkkeEk4.',
  '.12233344455666666654',
  '.1223334445kkkkkekk4.',
  '.12233344455666666654',
  '.1223334445kkkkckk4..',
  '..1223334445556665...',
  '..vvVVvvVVvvVVvvV....',
  '...12233344444443....',
  '....112223333322.....',
] };

// The cestus, worn over the fist at `hd`, knuckles along the forearm (snapped to a clean angle): a cuff belled over the
// wrist with a green rolled lip, a block of three lames, a knuckle plate in the light and three iron spikes out of it.
// As long as his forearm and broader than his helm's face. z the man's size; far: a step down, in the shade.
function cestus(L, el, hd, far, z) {
  const u = snapU(unit(el, hd)), n0 = perp(u), n = dot2(n0, L2) >= 0 ? n0 : neg(n0), sh = far ? 1 : 0, t = (i) => M[clamp(i - sh, 0, 6)];
  local(L, hd, u, n, 9 * z, (a0, b0) => {
    const a = a0 / z, s = b0 / z, ab = Math.abs(s);
    if (a < -4.8 || a > 7.6) return 0;
    if (a < -1.4) {                                                                   // the cuff
      const hw = 3.1 + (-1.4 - a) * 0.36; if (ab > hw) return 0;
      if (a < -4.1) return far ? V[1] : V[s > 0.6 ? 4 : s > -1.4 ? 3 : 2];
      return t(s > hw - 0.8 ? 5 : s > 0.4 ? 4 : s < 0.9 - hw ? 1 : s < -1 ? 2 : 3);
    }
    if (a < 3.3) {                                                                    // the lames over the back of the hand
      if (ab > 4.3) return 0;
      if (Math.abs(a - 0.15) < 0.36 || Math.abs(a - 1.75) < 0.36) return t(s > 2.4 ? 3 : 1);
      return t(s > 3.5 ? 5 : s > 1.4 ? (a < 0 || (a > 0.5 && a < 1.2) || (a > 2.1 && a < 2.8) ? 6 : 5) : s > -1.6 ? 4 : s > -3.4 ? 3 : 2);
    }
    if (a < 4.7) return ab > 4.5 ? 0 : t(s > 1 ? 6 : s > -2 ? 5 : 3);               // the knuckle plate
    for (const c of [-2.9, 0, 2.9]) { const d = a - 4.7, w = 1.2 - d * 0.36; if (Math.abs(s - c) < w) return far ? I[2] : d > 2 ? I[5] : s > c + 0.1 ? I[4] : I[2]; }
    return 0;
  });
}
// the chain wound round a forearm: links of iron laid slantwise over the vambrace the harness has drawn (only where
// its plate is)
function chain(L, el, hd, far, z) {
  const u = unit(el, hd), n0 = perp(u), n = dot2(n0, L2) >= 0 ? n0 : neg(n0), l = Math.hypot(hd[0] - el[0], hd[1] - el[1]);
  local(L, el, u, n, l, (a, s, x, y) => {
    if (a < 2.2 * z || a > l - 4.9 * z || !L.a(x, y)) return 0;
    const w = (a + s * 0.7 + 40) % (2.7 * z);
    if (w > 1.25 * z) return 0;
    return far ? I[w < 0.5 * z ? 3 : 2] : I[w < 0.5 * z ? (s > 0 ? 5 : 4) : s > 1 ? 4 : 2];
  });
}

// beaten copper: the breast is planished all over, the hammer's dents in staggered rows (each a dark hollow with the
// light on its lower lip), and where the breast meets the plate under it the seam has gone green and wept
function breast({ u, v, df, db, keel }) {
  if (u < 9.5 || u > 15.6) return undefined;
  const pu = u * 1.5, pv = v * 1.75, row = Math.floor(pu / 4), fu = pu - row * 4, fv = (((pv + (row & 1) * 2 + 40) % 4) + 4) % 4, front = v > keel + 0.35;
  if (u < 10.6 && Math.abs(v - keel) > 0.4) { const w = (((pv + 40) % 6) + 6) % 6; if (w < 2.2 && u < 9.9 + (w < 1.1 ? 0.7 : 0.3)) return V[front ? 3 : 2]; }
  if (df < 1.6 || db < 4.4 || Math.abs(v - keel) < 0.5) return undefined;
  if (fv >= 1 && fv < 3) { if (fu >= 1.4 && fu < 3.2) return M[front ? 3 : 2]; if (fu < 1.4 && fu >= 0.3 && front) return M[u > 11.6 ? 6 : 5]; }
  return undefined;
}

const A = armiger({ id:'cestusknight', Z:1.1, M, trim:V, cloth:V, chest:1.14, pauld:{ k:'dome', s:1.16 },
  plume:{ ramp:V, n:9, seg:1.9, w:[1.8, 2.7, 2.5, 1.3], rake:0.85 }, tabard:{ ramp:LE, len:13, w:10, hem:V }, tail:{ ramp:V, len:25, w:6.5, n:6 }, breast });
// his arms are the harness's, with the cestus over each fist and the chain round each forearm
const skin = (F, g, p, T, ctx) => {
  const s = A.skin(F, g, p, T, ctx), arm0 = s.arm, z = ctx.R.k;
  return { ...s, arm(L, a, far) { arm0(L, a, far); if (!a) return; chain(L, T(a.el), T(a.hand), far, z); cestus(L, T(a.el), T(a.hand), far, z); } };
};
export const rig = plateRig({
  k:1.4, wide:1.72, shN:-3.4, shF:4, neck:1.4, helm,
  stand:{ hip:[0,40], lean:10, curl:7, fn:[13,0,0], ff:[-12,0,0], anT:[20,58], afT:[13,62], wn:null, hn:'none', hf:'none' },
  ...A, skin,
});

const { P, stepFoot } = rig;
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  // a fighter's bounce on the balls of the feet, the fists trading the lead
  const idle = { loop:true, frames:[key(9), key(8, { hip:[0,39], anT:[21,57], afT:[14,61] }), key(9, { hip:[0,39], anT:[19,59], afT:[14,63], eye:1 }), key(8, { hip:[0,40], anT:[20,59] })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,5,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [39,40,41,40][i % 4]], fn:foot(i), ff:foot(i + 4), lean:12, tw:[.4,.2,0,-.2,-.4,-.2,0,.2][i],
    anT:[20 + [1,0,-1,0][i % 4], 58], afT:[13 + [-1,0,1,0][i % 4], 62],
  }, { adv:4 })) };

  // jab and cross: the near fist snaps out and back, then the far one comes through with the shoulders behind it
  const jab = clip(
    key(5, { anT:[16,57], afT:[12,62], lean:8 }),
    key(4, { hip:[7,40], lean:24, curl:2, anT:[46,60], afT:[14,62], tw:1.6, eye:1 }, { hit:[24,-76,36,22], adv:3 }),
    key(5, { hip:[2,40], lean:12, anT:[30,59], afT:[14,62] }),
    key(4, { hip:[9,39], lean:27, curl:2, tw:-1.6, anT:[16,56], afT:[50,60], armBehind:1 }, { hit:[26,-74,38,22], adv:4 }),
    key(7, { hip:[4,39], lean:18, tw:1, anT:[18,56], afT:[34,60], armBehind:1 }),
    key(10, { hip:[2,40], lean:12, anT:[20,58], afT:[14,62] }));

  // the uppercut: he sinks under the guard and comes up through it, the fist past his own crown
  const upper = clip(
    key(7, { hip:[-2,37], lean:6, anT:[14,52], afT:[12,60] }),
    key(12, { hip:[-3,29], lean:18, anT:[10,30], afT:[16,56], eye:1 }),
    key(3, { hip:[5,38], lean:12, tw:1, anT:[32,52], afT:[14,60] }, { hit:[14,-66,30,46], adv:4 }),
    key(4, { hip:[8,48], lean:-3, curl:-4, tw:1.2, anT:[27,104], afT:[8,64], fn:[14,4,10], ff:[-10,0,0] }, { hit:[8,-122,34,66], adv:3 }),
    key(12, { hip:[3,45], lean:-4, anT:[20,94], afT:[8,62] }),
    key(9, { hip:[1,41], lean:6, anT:[20,64], afT:[12,62] }),
    key(7));

  // the pound: both fists up over the helm, and down on the flags in front of him
  const pound = clip(
    key(7, { hip:[-1,39], lean:4, anT:[16,66], afT:[12,66] }),
    key(16, { hip:[-2,43], lean:-8, ht:-6, anT:[6,100], afT:[12,98], eye:1 }),
    key(3, { hip:[2,40], lean:12, anT:[24,80], afT:[28,78] }, { hit:[10,-100,42,40] }),
    key(4, { hip:[4,24], lean:44, curl:6, anT:[34,4], afT:[40,6] }, { hit:[16,-50,40,50], ev:'thud', pt:[40,-1] }),
    key(16, { hip:[4,23], lean:44, curl:6, anT:[34,4], afT:[40,6] }),
    key(9, { hip:[2,33], lean:24, anT:[24,36], afT:[22,40] }),
    key(8, { hip:[0,39], lean:12, anT:[20,56], afT:[14,60] }));

  const reel = P({ hip:[-6,38], lean:-22, ht:-14, anT:[4,70], afT:[-4,62], eye:2, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-8, anT:[12,62], afT:[8,62] }), key(5, { lean:4 }));
  const heap = P({ heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], anT:undefined, afT:undefined, fn:[-18,3,-66], ff:[-29,2,-70] });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[14,44], afT:[10,48] }), buckle:P({ hip:[0,23], lean:24, anT:[18,22], afT:[12,30] }),
    kneel:P({ ...heap, hip:[0,15], lean:38, helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[22,-8]],
  });
  return { idle, walk, jab, upper, pound, hurt, death };
}

const kind = rig.air(rig.kindOf(clips), { tuck:.5 });
export const cestusknight = sealed(kind, HO, [M, V, LE, I, HO, HERO.smear, Object.values(FG).flat()]);

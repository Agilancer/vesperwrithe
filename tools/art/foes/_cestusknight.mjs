// Cestus Knight. A pugilist in copper plate gone green at the seams: a round armet with a barred grille, a leather fauld,
// forearms wound in chain, and no weapon but a pair of great spiked gauntlets. He fights with his guard up: a jab and a
// cross, an uppercut from the floor, or both fists hammered down so the flags heave out on both sides of him.
import { plateRig, collapse, f, add, perp, unit, snapU, clamp, local, litSide, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS } from '../palette.mjs';
import { pen, sealed } from './_oathkit.mjs';

const M = [...FG.copper, ENV.gold[5]], V = ARMS.teal, LE = PHOBOS.leather, CH = PHOBOS.black, I = ENV.iron, HO = FG.holy;
const helm = { at:[10,17], shear:.14, pal:{ v:V[2], V:V[4] }, g:[
  '.......V.V.V..........',
  '......1233445V........',
  '.....12334455566......',
  '....1233344555666.....',
  '...123334445556666....',
  '...12333444555666654..',
  '..1223vvVVvvVVvvVVV54.',
  '..122333444555kkkeEk4.',
  '..1223334445556666654.',
  '..122333444555kkkekk4.',
  '..122333444555666665..',
  '..122333444555kkckk4..',
  '...12233344455566654..',
  '...vvVVvvVVvvVVvvVV...',
  '....1223334444443.....',
  '.....11222333332......',
  '......1111222211......',
] };

// The gauntlet, worn over the fist at `at`, knuckles along u: a cuff belled over the wrist, a block of lames, a knuckle
// ridge in the light and three iron spikes out of it. Painted in the fist's own frame, at a clean angle.
function gauntlet(L, at, u0, far) {
  const u = snapU(u0), n = perp(u), lit = litSide(n), sh = far ? 1 : 0, t = (i) => M[clamp(i - sh, 0, 6)];
  local(L, at, u, n, 14, (a0, b0) => {
    const a = a0 / 1.35, b = b0 / 1.35, s = b * lit, ab = Math.abs(b);
    if (a > -5.5 && a < -1.6 && ab < 3.4 + (a + 5.5) * 0.3) return a < -4.8 ? t(1) : t(s > 1.4 ? 5 : s > -1 ? 4 : 2);
    if (a >= -1.6 && a < 4.6 && ab < 4.6) {
      if (a > 3.5) return t(s > 0.6 ? 6 : s > -1.6 ? 4 : 2);
      if (a > -0.6 && a < 3 && Math.abs(a - 1.2) < 0.38) return t(s > 2 ? 3 : 1);
      return t(s > 1.8 ? 5 : s > -1.2 ? 3 : 2);
    }
    for (const c of [-2.8, 0, 2.8]) { const d = a - 4.6, w = 1.1 - d * 0.32; if (d >= 0 && d < 3.2 && Math.abs(b - c) < w) return d > 2.2 ? I[5] : s > c * lit + 0.2 ? I[4] : I[2]; }
    return 0;
  });
}

export const rig = plateRig({
  k:1.4, wide:1.72, armW:1.34, chest:1.28, pauldron:1.2, shN:-3.4, shF:4, neck:2,
  M, trim:V, pauldronTrim:V, mail:CH, helm,
  stand:{ hip:[0,40], lean:10, fn:[13,0,0], ff:[-12,0,0], anT:[20,58], afT:[13,62], wn:null, hn:'none', hf:'none' },
  springs:{ sway:['hip',.07,.24,.4,.2] },
  // each arm paints its own gauntlet, so a fist behind his body stays behind it
  arm(L, T, a, g, far, o) { rig.limbs.arm(L, T, a, g, far, { ...o, hand:'none' }); gauntlet(L, T(a.hand), unit(T(a.el), T(a.hand)), far); },
  torso:({ u, v }) => (u > 9 && u < 14.5 && Math.abs(v - 1.2) < 0.5 && Math.floor(u) % 2 === 0 ? V[4] : undefined),
  skirt(L, { T, g, p }) {
    if (p.heap) return;
    const { fill, line } = pen(L, T(g.hip)), sw = Math.round(p.sway || 0);
    // the fauld: three tongues of studded leather that swing on the hips
    for (const [x0, w, l, d] of [[-9, 6, 15, 0], [-3, 6, 17, 1], [3, 6, 15, 2]]) {
      const x = x0 + Math.round(sw * (0.5 + d * 0.25));
      fill(LE[d === 1 ? 3 : 2], [x0, 0], [x0 + w, 0], [x + w, l], [x, l]);
      line(LE[1], x + w, l, x, l); line(LE[4], x0 + 1, 1, x + 1, l - 1);
      line(V[3], x + 2, l - 3, x + 3, l - 3); line(V[4], x + 2, 4, x + 3, 4);
    }
    line(LE[1], -10, 0, 9, 0);
  },
  crest(L, { head, p }) {
    // a short comb of green horsehair, stiff, combed back
    const s = clamp(Math.round(p.sway || 0), -2, 2), { fill, line } = pen(L, [head.x + 9, head.y + 1]);
    fill(V[1], [-8, 1], [-4, -4], [2, -5], [5, -2], [4, 1]);
    fill(V[3], [-6, 0], [-3, -4], [2, -5], [3, -2], [-1, -1]);
    line(V[4], -2, -4, 2, -5); line(V[2], -9 + s, 3, -6, 0);
  },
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
    key(4, { hip:[2,40], lean:14, anT:[42,60], afT:[14,62], tw:.5, eye:1 }, { hit:[24,-76,36,22], adv:3 }),
    key(5, { hip:[2,40], lean:12, anT:[30,59], afT:[14,62] }),
    key(4, { hip:[4,39], lean:20, tw:1.4, anT:[16,56], afT:[44,60], armBehind:1 }, { hit:[26,-74,38,22], adv:4 }),
    key(7, { hip:[4,39], lean:18, tw:1, anT:[18,56], afT:[34,60], armBehind:1 }),
    key(10, { hip:[2,40], lean:12, anT:[20,58], afT:[14,62] }));

  // the uppercut: he sinks under the guard and comes up through it, the fist past his own crown
  const upper = clip(
    key(7, { hip:[-2,37], lean:6, anT:[14,52], afT:[12,60] }),
    key(12, { hip:[-3,29], lean:18, anT:[10,30], afT:[16,56], eye:1 }),
    key(3, { hip:[2,38], lean:10, anT:[26,52], afT:[14,60] }, { hit:[14,-66,30,46], adv:4 }),
    key(4, { hip:[4,47], lean:-6, tw:.6, anT:[22,98], afT:[8,64], fn:[14,4,10], ff:[-10,0,0] }, { hit:[8,-122,34,66], adv:3 }),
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
export const cestusknight = sealed(kind, HO, [M, V, LE, CH, I, HO, HERO.smear, Object.values(FG).flat()]);

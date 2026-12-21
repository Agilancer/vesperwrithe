// Barrow Knight. Plate of old bronze gone green in the earth, a spectacle helm with a mail curtain, a grave-shroud for a
// cloak and a string of finger bones across the breast, and a war-mattock: a pick brought over the top that bites the
// flags and is wrenched out of them, or the blade dragged through the grave-dirt so the clods fly at you.
import { plateRig, collapse, f, add, perp, clamp, litSide, bar, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS } from '../palette.mjs';
import { pen, swinger, sealed } from './_oathkit.mjs';

const M = [PHOBOS.grave[0], ...ARMS.teal, HERO.verdigris[2]], BZ = ENV.bronze, R = PHOBOS.rag, BN = PHOBOS.bone, WD = ENV.wood, I = ENV.iron;
const NE = PHOBOS.necro, LIGHT = NE.slice(1);
const helm = { at:[9,16], shear:.14, pal:{ b:BZ[3], B:BZ[5], m:M[1], n:M[3] }, g:[
  '.......bBBb...........',
  '.....b123344b.........',
  '....b12334455b........',
  '...b1233445566b.......',
  '...b12334455666b......',
  '..b123344556666Bb.....',
  '..bbbbbbbbbbBBBBBBb...',
  '..12334455bkkkeEkB....',
  '..12334455bkkceEkB....',
  '..1233445bBbBBBBbB....',
  '..mnmnmnmnmbnB5b......',
  '..nmnmnmnmnbmB4.......',
  '..mnmnmnmnmnmnm.......',
  '..nmnmnmnmnmnmn.......',
  '...mnmnmnmnmnm........',
  '...nmnmnmnmnm.........',
  '....mmmmmmmm..........',
] };

// The mattock, haft in the fist at h, head along u: a haft of grave-black oak bound in bronze, a socket, a long pick
// curving away on the +n side (the side that leads a blow over the top) and a broad adze on the other.
const LEN = 46;
function mattock(L, h, u, p = {}) {
  const n = perp(u), lit = litSide(n), { fill, line } = pen(L, h, u, n);
  bar(L, h, u, -20, 41, 1.2, (t, s) => ([-17, 14, 34].some((b) => Math.abs(t - b) < 0.9) ? (s > 0.2 ? BZ[5] : BZ[3]) : s > 0.5 ? WD[3] : s > -0.5 ? WD[2] : WD[1]));
  const L1 = lit > 0 ? 1 : 0;
  // the pick, a long tooth curving back toward the haft
  fill(I[2], [37, 1.5], [43, 1.5], [45, 6], [45, 12], [42, 19], [40, 13], [39, 7]);
  fill(I[L1 ? 4 : 3], [41, 2], [43, 2], [44.5, 6.5], [44, 12], [42, 17], [42, 11]);
  line(I[5], 44, 5, 44, 10);
  // the adze, broad and short, its edge turned to the floor
  fill(I[2], [37, -1.5], [43, -1.5], [44, -5], [47, -9], [35, -9], [37, -5]);
  fill(I[L1 ? 3 : 4], [38, -2], [42, -2], [43, -5], [45, -8], [37, -8]);
  line(I[5], 35, -9, 47, -9);
  // the socket, bronze, over all
  fill(BZ[2], [36, -2.5], [44, -2.5], [44, 2.5], [36, 2.5]);
  line(BZ[5], 36, lit > 0 ? 2 : -2, 44, lit > 0 ? 2 : -2);
  line(BZ[4], 40, -2, 40, 2);
}

export const rig = plateRig({
  k:1.44, wide:1.7, armW:1.24, chest:1.22, pauldron:1.28, shN:-4, shF:4, neck:2,
  M, trim:BZ, pauldronTrim:BZ, mail:PHOBOS.grave, helm, wlen:LEN,
  stand:{ hip:[0,41], lean:7, fn:[12,0,0], ff:[-11,0,0], anT:[8,40], w:140, both:11 },
  springs:{ sway:['neck',.055,.24,.35,.28] },
  weapon:(L, h, u, p) => mattock(L, h, u, p),
  back(L, { T, g, p }) {
    if (p.heap) {
      const fl = (x, y) => T([x, -y]);
      L.poly([fl(-44, 0), fl(-38, 4), fl(-28, 6), fl(-18, 4), fl(-9, 8), fl(2, 5), fl(4, 0)], R[2]);
      L.poly([fl(-38, 0), fl(-30, 3), fl(-21, 2), fl(-12, 5), fl(-4, 2), fl(-1, 0)], R[1]);
      return;
    }
    // a grave-shroud, grey and torn into tongues at the hem
    const s = clamp(p.sway || 0, -5, 5), hem = -g.neck[1] - 6, { fill, line } = pen(L, T(g.neck)), x = -18 + s - (p.flare || 0);
    fill(R[2], [-3, -2], [-12, 4], [x - 5, hem * 0.5], [x - 8, hem - 4], [x - 5, hem], [x - 2, hem - 6], [x + 2, hem + 1], [x + 6, hem - 5], [x + 10, hem], [x + 13, hem - 7], [-1, hem - 12], [4, 6]);
    fill(R[1], [-9, 5], [x - 3, hem * 0.55], [x - 6, hem - 5], [x - 1, hem - 7], [x + 1, hem * 0.6]);
    fill(R[3], [-6, 6], [x + 6, hem * 0.5], [x + 9, hem - 4], [x + 8, hem * 0.48], [-2, 10]);
    line(R[4], -5, 8, x + 8, hem * 0.48);
    for (const t of [-5, 2, 10]) line(R[5], x + t, hem - 2, x + t, hem - 1);
  },
  skirt(L, { T, g, p }) {
    if (p.heap) return;
    const sw = Math.round(p.sway || 0), { fill, line } = pen(L, T(g.hip)), x = sw;
    fill(R[2], [-8, -2], [6, 0], [x + 6, 17], [x + 3, 21], [x, 17], [x - 3, 22], [x - 7, 17]);
    fill(R[3], [-4, 0], [3, 1], [x + 3, 17], [x - 3, 16]);
    line(R[4], 5, 1, x + 5, 16);
    line(BZ[4], -9, 0, 7, 0);
  },
  over(L, { T, g, p }) {
    if (p.heap) return;
    // a string of finger bones and teeth hung from the far shoulder across the breast
    const a = g.shF, b = g.at(5, 2.5);
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, q = T([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 3]);
      const x = Math.round(q[0]), y = Math.round(q[1]);
      L.rect(x, y, 2, i % 2 ? 1 : 2, BN[i % 2 ? 3 : 4]);
      if (i % 2 === 0) L.px(x, y + 2, BN[2]);
    }
  },
});

const { P, stepFoot } = rig;
const swing = swinger(rig);
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  const idle = { loop:true, frames:[key(14), key(12, { hy:1, anT:[8,41], eye:1 }), key(13, { hy:1, w:143 }), key(11, { ht:2 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,5,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(7, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:10, tw:[.6,.3,0,-.3,-.6,-.3,0,.3][i],
    anT:[8 + [3,2,0,-2,-3,-2,0,2][i], 40], w:[134,136,138,136,134,132,130,132][i], both:11,
  }, { adv:4 })) };

  // The hook: the pick goes up behind his crown, comes over and bites; he leans back on the haft and wrenches it out.
  const high = P({ hip:[-3,42], lean:-10, ht:-6, anT:[2,76], w:210, both:10, eye:1 });
  const crown = P({ hip:[0,42], lean:4, anT:[14,74], w:166, both:10 });
  const down = P({ hip:[4,38], lean:20, tw:1, anT:[22,52], w:116, both:10 });
  const bite = P({ hip:[6,33], lean:34, curl:6, tw:1, anT:[22,34], w:84, both:10 });
  const hook = clip(
    key(7, { hip:[-2,40], lean:2, anT:[4,44], w:150 }),
    key(7, { lean:-4, anT:[8,62], w:180, both:10 }),
    f(15, high), f(3, crown),
    swing(3, crown, down, 1, [24,-118,52,64]),
    swing(4, down, bite, 1, [26,-70,50,70], { ev:'thud', pt:[54,-1] }),
    f(12, bite),
    key(6, { hip:[2,38], lean:-6, curl:-4, anT:[12,38], w:96, both:10, flare:-4 }, { adv:-2 }),
    key(8, { hip:[0,40], lean:4, anT:[8,44], w:128, both:10 }),
    key(7));

  // The dig: the blade drawn back low, then dragged forward through the dirt of the floor; the clods leave off its edge.
  const cock = P({ hip:[-5,37], lean:-6, tw:-1, anT:[-12,36], w:290, both:10, eye:1 });
  const plough = P({ hip:[2,33], lean:18, anT:[8,30], w:404, both:10 });
  const flick = P({ hip:[5,39], lean:6, tw:1, anT:[16,58], w:510, both:10, flare:4 });
  const dig = clip(
    key(6, { hip:[-1,40], lean:3, anT:[2,42], w:200 }),
    key(7, { hip:[-4,38], lean:-4, tw:-1, anT:[-10,38], w:262, both:10 }),
    f(13, cock),
    swing(4, cock, plough, -1, [-8,-36,62,36]),
    swing(4, plough, flick, -1, [8,-92,50,64], { ev:'cast', pt:[44,-8] }),
    key(12, { ...flick, w:520, flare:2 }),
    key(9, { hip:[1,40], lean:7, anT:[8,42], w:160 }),
    key(7));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[-8,48], w:130, eye:2, flare:-6, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[2,44], w:136, flare:-3 }), key(5, { lean:3, w:138 }));
  const heap = P({ wn:null, both:undefined, hn:'open', heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], fn:[-18,3,-66], ff:[-29,2,-70], floorW:[14,4,90] });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[6,38], w:120 }), buckle:P({ hip:[0,23], lean:24, anT:[12,30], w:100 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, floorW:[16,5,90], helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[40,-8]],
  });
  return { idle, walk, hook, dig, hurt, death };
}

const kind = rig.air(rig.kindOf(clips), { tuck:.5, sq:.75 });
export const barrowknight = sealed(kind, LIGHT, [M, BZ, R, BN, WD, I, NE, PHOBOS.grave, HERO.smear, Object.values(FG).flat()]);

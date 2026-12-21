// Barrow Knight. Plate of old bronze gone green in the earth, a spectacle helm with a mail curtain, a grave-shroud for a
// cloak and a string of finger bones across the breast, and a war-mattock: a pick brought over the top that bites the
// flags and is wrenched out of them, or the blade dragged through the grave-dirt so the clods fly at you.
import { plateRig, collapse, f, add, perp, clamp, local, bar, dot2, L2, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS } from '../palette.mjs';
import { swinger, sealed } from './_oathkit.mjs';
import { armiger } from './_armiger.mjs';

// the plate: bronze under a green crust. Seven master tones: the teal's for its shadows and its body, the verdigris on
// its lit planes, and where a plate's crest takes the light (where the crust has been rubbed away) the bronze itself.
// VB: the pale bloom of the crust.
const BZ = ENV.bronze, R = PHOBOS.rag, BN = PHOBOS.bone, WD = ENV.wood, I = ENV.iron, ER = ENV.earth;
const M = [ARMS.teal[0], ARMS.teal[1], ARMS.teal[2], ARMS.teal[3], HERO.verdigris[1], BZ[5], BZ[6]], VB = [ARMS.teal[4], HERO.verdigris[2]];
// the shroud: the rag's own greys, its body a step up the ramp so the winding sheet reads pale against the plate
const SH = [R[1], R[2], R[3], R[4], R[5], R[5]];
const NE = PHOBOS.necro, LIGHT = NE.slice(1);
// The spectacle helm: a round cap under a bronze ridge that ends in a beak over the brow, a bronze brow band, the near
// ocular a ring of bronze round the dark where the grave-light sits, and a curtain of mail hung from the band all the
// way round, over the jaw and down onto the shoulders. 0-6 the plate, g h i j bronze, k the dark, c e E the light.
const SPECS = { at: [8, 15], mt: [6, 0], g: [
  '.......ghiijj........',
  '.....gh334455ij......',
  '....g2334455566j.....',
  '...g233444555666j....',
  '..g2334444555666ijj..',
  '..22334444555665hij..',
  '..2233444455555544i..',
  '.ghhhhhhhiiiiijjjjjjj',
  '..112211hijjjjjjji...',
  '..221122ijkkkkkkkij..',
  '..112211ijkkkceEkkj..',
  '..221122hikkkkkkkih..',
  '..1122112hiiiiiiih...',
  '..2211221122113311...',
  '.11221122112233113...',
  '.22112211221133113...',
  '112211221122113311...',
  '221122112211331133...',
  '.1221122112211331....',
  '.21.1221.2211.33.....',
] };

// The mattock, haft in the fist at h, head along u: a haft of grave-black oak shod and banded in bronze, langets up to a
// bronze eye, a long pick curving back toward the fist on the +n side (the side that leads a blow over the top) and a
// broad adze on the other, grave-dirt still caked on it. The head is cut as contours about its eye (EYE px up the haft),
// so it is the same head at every angle he swings it through.
const LEN = 46, EYE = 40, PICK = 27, ADZE = 13.5;
function mattock(L, h, u, p = {}) {
  const n = perp(u), la = dot2(u, L2) >= 0 ? 1 : -1;   // (la: the side of the head, along the haft, that the light falls on)
  bar(L, h, u, -21, EYE - 3, 1.35, (t, s) => {
    if (t < -18.6) return s > 0.3 ? BZ[5] : s > -0.6 ? BZ[4] : BZ[2];                              // the shoe on its butt
    if ([-8.5, 14].some((b) => Math.abs(t - b) < 0.9)) return s > 0.3 ? BZ[5] : BZ[3];           // two bands
    if (t > EYE - 11) return Math.abs(s) > 0.6 ? (s > 0 ? BZ[4] : BZ[2]) : WD[2];                 // the langets
    return s > 0.55 ? WD[4] : s > -0.5 ? WD[3] : WD[1];
  });
  local(L, add(h, u, EYE), u, n, 31, (a, b) => {
    // the eye: a bronze socket, the haft's end standing through it
    if (Math.abs(b) < 3.2 && a > -4.8 && a < 4.8) {
      if (a * la > 3.7) return BZ[6];
      if (Math.abs(b) > 2.2) return BZ[b * la > 0 ? 3 : 2];
      if (Math.abs(a) < 0.6) return BZ[1];
      return BZ[a * la > 1.6 ? 5 : a * la > -2.6 ? 4 : 2];
    }
    if (Math.abs(b) < 1.5 && a >= 4.8 && a < 6.6) return WD[a < 5.6 ? 2 : 4];
    if (b > 0) {
      // the pick: a tooth of square section drawn out to a point, its line curving back toward the fist
      if (b > PICK) return 0; const t = clamp((b - 2.6) / (PICK - 2.6)), ac = 1.2 - 7.4 * t ** 1.7, hw = 4.5 - 4.1 * t ** 0.8, s = (a - ac) * la;
      if (Math.abs(a - ac) > hw) return 0;
      if (t > 0.9) return I[5];                                                                    // the point, worn bright
      if (s > hw - 1) return I[5];
      if (s < 1 - hw) return I[1];
      if (b < 4) return I[2];                                                                      // the shadow under the eye
      return s > 0.3 ? I[4] : s > -0.6 ? I[3] : I[2];
    }
    // the adze: a broad blade flaring to its edge, a bevel ground along it
    const t = clamp((-b - 2.6) / (ADZE - 2.6)), lo = -(3.4 + 4.4 * t), hi = 3.4 + 5.4 * t ** 1.2, edge = ADZE - ((a - 0.6) / 9) ** 2 * 2.2;
    if (-b > edge || a < lo || a > hi) return 0;
    if (-b > edge - 1.2) return I[5];
    if (-b > edge - 2.3) return I[4];
    if (-b < 4) return I[2];
    const s = a * la;
    if (!p.echo && -b > edge - 6.4 && -b < edge - 2.3 && Math.abs(a + 1.2 * la) < 3.1 - Math.abs(-b - edge + 4.4) * 0.7) return ER[-b > edge - 4.3 ? 5 : 4];   // a clod of the grave
    return s > hi - 1.1 || s > -lo - 1.1 ? I[4] : s < -2.6 ? I[2] : I[3];
  });
}

// the breast: the green crust worn through to bare bronze where the globe stands proudest, and blooms of pale verdigris
// on the plane behind its keel. Laid in the trunk's own space (u up the spine, v forward), so it rides the plate.
function breast({ u, v, df, db }) {
  if (u < 9.2 || u > 15.6 || db < 1.2 || df < 1.2) return undefined;
  for (const [u0, v0, ru, rv] of [[14.1, 0.4, 1.0, 1.5], [10.8, -1.6, 1.2, 1.3], [11.6, 1.7, 0.8, 1.0], [13.2, -3.4, 0.9, 1.1]]) {
    const e = ((u - u0) / ru) ** 2 + ((v - v0) / rv) ** 2;
    if (e < 1) return VB[e < 0.3 ? 1 : 0];
  }
  return undefined;
}

export const rig = plateRig({
  k:1.44, wide:1.7, armW:1.24, chest:1.22, pauldron:1.28, shN:-4, shF:4, neck:2,
  M, trim:BZ, pauldronTrim:BZ, mail:PHOBOS.grave, wlen:LEN,
  helm:{ ...SPECS, shear:.14, pal:{ g:BZ[1], h:BZ[2], i:BZ[4], j:BZ[5] } },
  stand:{ hip:[0,41], lean:8, curl:9, ht:3, fn:[12,0,0], ff:[-11,0,0], anT:[8,40], w:140, both:11 },
  weapon:(L, h, u, p) => mattock(L, h, u, p),
  // where he lies at the last, the shroud lies over him and round him on the flags
  back(L, { T, p, R: Rg }) {
    if (!p.heap) return;
    const Z = Rg.Z, fl = (x, y) => T([x * Z, -y * Z]);
    L.poly([fl(-45, 0), fl(-40, 3.6), fl(-29, 5.6), fl(-19, 3.6), fl(-9, 7.6), fl(2, 4.6), fl(5, 0)], SH[2]);
    L.poly([fl(-39, 0), fl(-31, 3), fl(-21, 2), fl(-12, 5), fl(-4, 2), fl(-1, 0)], SH[1]);
    L.poly([fl(-40, 3.6), fl(-29, 5.6), fl(-27, 4.4), fl(-38, 2.6)], SH[4]);
    L.poly([fl(-9, 7.6), fl(2, 4.6), fl(0, 3.6), fl(-9, 6.2)], SH[3]);
  },
  over(L, { T, g, p }) {
    if (p.heap) return;
    // a cord of finger bones slung from the throat across the breast to the near hip: each bone hangs from the cord
    // by its own weight, lit at its knuckle, long and short by turns
    const a = g.at(22.4, 6.4), b = g.at(10, -5.6), n = Math.max(3, Math.round(Math.abs(b[0] - a[0]) / 3.2));
    for (let i = 0; i <= n; i++) {
      const t = i / n, q = T([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 2.6]);
      const x = Math.round(q[0]), y = Math.round(q[1]), long = i % 2 === 0;
      L.rect(x - 1, y - 1, 3, 1, R[0]);
      L.rect(x, y, 2, long ? 4 : 3, BN[3]);
      L.rect(x, y, 2, 1, BN[5]);
      L.rect(x, y + 1, 1, long ? 2 : 1, BN[4]);
    }
  },
  ...armiger({ id: 'barrowknight', Z: 1.1, M, trim: BZ, cloth: SH, chest: 1.06, hf: 4, pauld: { k: 'dome', s: 1.0 },
    helmGrid: SPECS, breast, drop: ['skirt'],
    cape: { ramp: SH, len: 44, w: 18, n: 9, torn: true }, tabard: { ramp: SH, len: 17, w: 9, torn: true } }),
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

  // The hook: he hefts it to his shoulder, the pick goes up behind his crown (the haft behind his helm, so the face he
  // turns on you is never hidden), comes over and bites the flags; he leans back on the haft and wrenches it out.
  const high = P({ hip:[-3,42], lean:-10, curl:4, ht:-8, anT:[-4,83], anB:-1, w:210, both:4, wBack:1, eye:1 });
  const crown = P({ hip:[0,42], lean:2, curl:6, ht:-2, anT:[1,84], anB:-1, w:166, both:5, wBack:1 });
  const down = P({ hip:[4,38], lean:20, tw:1, anT:[22,52], w:116, both:10 });
  const bite = P({ hip:[6,33], lean:34, curl:6, tw:1, anT:[22,28], w:84, both:10 });
  const hook = clip(
    key(7, { hip:[-2,40], lean:2, anT:[4,44], w:150 }),
    key(7, { hip:[-1,41], lean:-3, curl:6, anT:[0,64], w:192, both:9 }),
    f(15, high), f(3, crown),
    swing(3, crown, down, 1, [24,-118,52,64]),
    swing(4, down, bite, 1, [26,-70,50,70], { ev:'thud', pt:[54,-1] }),
    f(12, bite),
    key(6, { hip:[2,38], lean:-6, curl:-4, anT:[12,38], w:96, both:10 }, { adv:-2 }),
    key(8, { hip:[0,40], lean:4, anT:[8,44], w:128, both:10 }),
    key(7));

  // The dig: the blade drawn back low, then dragged forward through the dirt of the floor; the clods leave off its edge.
  const cock = P({ hip:[-5,37], lean:-6, tw:-1, anT:[-12,36], w:290, both:10, eye:1 });
  const plough = P({ hip:[2,33], lean:18, anT:[8,30], w:404, both:10 });
  const flick = P({ hip:[5,39], lean:6, tw:1, anT:[13,50], w:510, both:10 });
  const dig = clip(
    key(6, { hip:[-1,40], lean:3, anT:[1,42], w:225 }),
    key(7, { hip:[-4,38], lean:-4, tw:-1, anT:[-10,38], w:262, both:10 }),
    f(13, cock),
    swing(4, cock, plough, -1, [-8,-36,62,36]),
    swing(4, plough, flick, -1, [8,-92,50,64], { ev:'cast', pt:[44,-8] }),
    key(12, { ...flick, anT:[19,50], w:520 }),
    key(9, { hip:[1,40], lean:7, anT:[14,43], w:146 }),
    key(7));

  const reel = P({ hip:[-6,38], lean:-21, curl:-2, ht:-14, anT:[-8,48], w:130, eye:2, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, curl:3, anT:[2,44], w:136 }), key(5, { lean:3, w:138 }));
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
export const barrowknight = sealed(kind, LIGHT, [M, VB, BZ, R, BN, WD, I, ER, NE, PHOBOS.grave, PHOBOS.leather, HERO.smear, Object.values(FG).flat()]);

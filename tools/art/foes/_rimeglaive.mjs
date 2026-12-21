// Rimeglaive. A hounskull of rimed steel with a beak for a visor and a crown of icicles, an indigo cloak hemmed in white
// fur, and a silver glaive on an ebony staff: a long reaping sweep from behind him, or a vault over the gap
// that comes down blade first and sets the frost running out along the flags.
import { plateRig, collapse, f, add, perp, dir, clamp, local, litSide, bar, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS, BOSSES_3, BOSSES_4 } from '../palette.mjs';
import { pen, swinger, sealed } from './_oathkit.mjs';

const M = ENV.ice, S = ARMS.silver, C = BOSSES_4.seerRobe, W = PHOBOS.bone, E = ARMS.ebony, F = FG.frost;
const LIGHT = F.slice(1);
const helm = { at:[10,17], shear:.15, pal:{ s:S[2], S:S[3], w:S[4] }, g:[
  '........1233..........',
  '......123445S.........',
  '.....12344556S........',
  '....1234455666S.......',
  '...123445566666S......',
  '...1234455666666S.....',
  '..12344556666666w.....',
  '..12kkkkkkceeEEEkk....',
  '..123445566666666555..',
  '..1234455666666666655.',
  '..12344556665555554433',
  '..1234k5k6k5k4k44432..',
  '...12344555544433221..',
  '...1233444444332211...',
  '....12333333322211....',
  '....sSSwSSwSSwSSs.....',
  '.....1222222222221....',
  '......11111111111.....',
] };

// The glaive, staff in the fist at h, blade along u: an ebony staff banded in silver with a spiked ferrule, a socket
// collar, and a long single-edged blade whose edge bellies out toward the point (on the +n side, the side that leads an
// overhead blow) with a hooked fluke on its back. o.rime: frost has run out along the edge (it glints).
const LEN = 64;
function glaive(L, h, u, o = {}) {
  const n = perp(u), lit = litSide(n);
  bar(L, h, u, -23, 41, 1.2, (t, s) => {
    if (t < -20) return Math.abs(s) < 1.25 - (-20 - t) * 0.4 ? (s > 0.2 ? S[3] : S[1]) : 0;
    if ([-12, 9, 31].some((b) => Math.abs(t - b) < 0.9)) return s > 0.2 ? S[4] : S[2];
    return s > 0.5 ? E[3] : s > -0.5 ? E[2] : E[1];
  });
  local(L, add(h, u, 52), u, n, 16, (a0, b) => {
    const a = a0 + 52, s = b * lit;
    if (a < 39.5 || a > LEN) return 0;
    if (a < 42.5) return Math.abs(b) < 2.1 ? (a < 40.5 ? S[1] : s > 0.4 ? S[4] : s > -0.6 ? S[3] : S[2]) : 0;
    const edge = a < 54 ? 2.6 + (a - 42.5) * 0.35 : 6.6 * Math.sqrt((LEN - a) / (LEN - 54)) - 1.6 * (a - 54) / (LEN - 54);
    const back = a < LEN - 7 ? -2.3 : -2.3 + 0.7 * (a - LEN + 7) / 7;
    // the fluke: a hooked spike off the back, raked toward the staff
    const d = -b - 2.3;
    if (d > 0 && d < 5.8 && a > 46 - d * 0.4 && a < 50 - d * 0.95) return d > 4.6 ? S[1] : s > 0 ? S[3] : (a < 47.5 - d * 0.6 ? S[1] : S[2]);
    if (b <= back || b >= edge) return 0;
    if (b > edge - 1.2) return o.rime && a > 50 && a < 58 ? F[5] : s > 0 ? S[4] : S[3];
    if (b < back + 1) return s > 0 ? S[3] : S[1];
    if (a > 44 && a < LEN - 7 && b > -0.4 && b < 0.7) return o.rime ? F[3] : F[2];
    return S[2];
  });
  if (o.rime) {
    const t = add(add(h, u, 55), n, 6);
    for (const [x, y] of [[4, 0], [0, 4]]) L.line(Math.round(t[0] - x), Math.round(t[1] - y), Math.round(t[0] + x), Math.round(t[1] + y), F[4]);
    L.line(Math.round(t[0]), Math.round(t[1]), Math.round(t[0]), Math.round(t[1]), F[5]);
  }
}

const icicles = (L, x, y, k = 1) => {
  for (const [dx, dy, hgt, lean] of [[4, 4, 6, -2], [7, 1, 10, -3], [10, 0, 12, -3], [13, 2, 8, -2]]) {
    const b = [x + dx, y + dy], t = [b[0] + lean, b[1] - hgt * k];
    L.poly([[b[0] - 1.5, b[1] + 1], [b[0] + 1.5, b[1] + 1], t], F[2]);
    L.line(b[0] + 1, b[1], t[0], t[1] + 1, F[4]);
    L.line(Math.round(t[0]), Math.round(t[1]), Math.round(t[0]), Math.round(t[1]) + 1, F[5]);
  }
};

export const rig = plateRig({
  k:1.4, wide:1.6, armW:1.18, chest:1.2, pauldron:1.24, shN:-4, shF:4, neck:2,
  M, trim:S, pauldronTrim:S, mail:BOSSES_3.blued, helm, wlen:LEN,
  stand:{ hip:[0,41], lean:5, fn:[11,0,0], ff:[-11,0,0], anT:[12,44], w:172, both:13 },
  springs:{ sway:['neck',.06,.24,.35,.28] },
  weapon:(L, h, u, p) => glaive(L, h, u, p),
  torso:({ u, v }) => (Math.abs(u - 11.5) + Math.abs(v - 1.4) * 0.9 < 1.6 ? S[Math.abs(u - 11.5) < 0.6 ? 4 : 3] : undefined),
  back(L, { T, g, p }) {
    const a = T(g.neck), s = clamp(p.sway || 0, -5, 5), hem = -g.neck[1] - 8;
    if (p.heap) {
      const fl = (x, y) => T([x, -y]);
      L.poly([fl(-46, 0), fl(-41, 5), fl(-30, 8), fl(-20, 6), fl(-10, 10), fl(0, 7), fl(4, 0)], C[2]);
      L.poly([fl(-40, 0), fl(-32, 5), fl(-24, 2), fl(-14, 7), fl(-6, 3), fl(-2, 0)], C[1]);
      L.line(...fl(-46, 1), ...fl(-41, 5), S[3]); L.line(...fl(-30, 8), ...fl(-20, 6), C[3]);
      return;
    }
    const { fill, line } = pen(L, a), x = -22 + s - (p.flare || 0);
    fill(C[2], [-3, -2], [-13, 4], [x - 4, hem * 0.55], [x - 8, hem - 2], [x + 2, hem], [x + 10, hem - 3], [x + 16, hem], [-2, hem - 10], [4, 6]);
    fill(C[1], [-9, 5], [x - 3, hem * 0.6], [x - 6, hem - 3], [x + 1, hem - 1], [x + 1, hem * 0.62]);
    fill(C[3], [-6, 6], [x + 6, hem * 0.55], [x + 11, hem - 4], [x + 9, hem * 0.5], [-2, 10]);
    line(C[4], -5, 8, x + 9, hem * 0.5);
    // a hem of white fur in locks
    fill(W[2], [x - 9, hem - 5], [x - 8, hem], [x + 2, hem + 1], [x + 10, hem - 2], [x + 16, hem + 1], [x + 15, hem - 4], [x + 10, hem - 6], [x + 2, hem - 3]);
    line(W[4], x - 9, hem - 5, x + 2, hem - 3); line(W[4], x + 2, hem - 3, x + 10, hem - 6); line(W[5], x + 10, hem - 6, x + 15, hem - 4);
    for (const t of [-6, -1, 5, 12]) line(W[1], x + t, hem - 2, x + t + 1, hem);
  },
  skirt(L, { T, g, p }) {
    if (p.heap) return;
    const a = T(g.hip), sw = Math.round(p.sway || 0), { fill, line } = pen(L, a), x = -1 + sw;
    fill(C[2], [-6, -2], [6, 0], [x + 6, 19], [x, 23], [x - 6, 18]);
    fill(C[3], [-3, 0], [3, 1], [x + 3, 20], [x - 2, 18]);
    line(C[4], 5, 1, x + 5, 18);
    line(S[3], x - 6, 18, x, 23); line(S[4], x, 23, x + 6, 19);
    // a silver star of rime on the panel
    line(S[4], x, 7, x, 13); line(S[3], x - 3, 10, x + 3, 10); line(S[2], x - 2, 8, x + 2, 12); line(S[2], x - 2, 12, x + 2, 8);
  },
  crest(L, { head }) { icicles(L, head.x, head.y); },
});

const { P, stepFoot } = rig;
const swing = swinger(rig);
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  const idle = { loop:true, frames:[key(13), key(11, { hy:1, anT:[12,45], eye:1 }), key(12, { hy:1, w:175 }), key(11, { ht:2 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:8, tw:[.5,.2,0,-.2,-.5,-.2,0,.2][i],
    anT:[12 + Math.round(3 * Math.cos(i * Math.PI / 4)), 44], w:[150,152,154,152,150,148,146,148][i], both:12,
  }, { adv:4 })) };

  // The reap: the glaive is drawn round behind him, low, then sweeps under and out in front at the height of a man.
  const wind = P({ hip:[-5,37], lean:-8, tw:-1, anT:[-16,37], w:292, both:12, eye:1, rime:1 });
  const low = P({ hip:[2,34], lean:12, anT:[5,33], w:430, both:12 });
  const out = P({ hip:[6,36], lean:20, tw:1, anT:[19,41], w:468, both:12, flare:6 });
  const reap = clip(
    key(6, { hip:[-1,40], lean:2, anT:[3,42], w:200 }),
    key(7, { hip:[-4,38], lean:-6, tw:-1, anT:[-12,38], w:262 }),
    f(14, wind),
    swing(3, wind, low, -1, [-20,-40,90,40]),
    swing(4, low, out, -1, [10,-82,74,62]),
    key(12, { ...out, w:498, smear:undefined, flare:3 }),
    key(9, { hip:[2,39], lean:10, anT:[12,42], w:180 }),
    key(7));

  // The vault: down on his haunches, up and over with the blade cocked behind his crown, and down onto the flags with it.
  const crouch = P({ hip:[-3,29], lean:18, fn:[13,0,0], ff:[-12,0,0], anT:[2,36], w:222, both:12 });
  const rise = P({ hip:[2,54], lean:6, fn:[12,12,14], ff:[-8,16,-6], anT:[2,76], w:206, both:12 });
  const apex = P({ hip:[4,62], lean:0, fn:[15,24,10], ff:[-4,28,-8], anT:[0,84], w:214, both:12, eye:1, rime:1 });
  const fall = P({ hip:[6,48], lean:18, fn:[16,12,0], ff:[-6,15,-4], anT:[22,60], w:128, both:12 });
  const bite = P({ hip:[6,30], lean:34, curl:4, fn:[15,0,0], ff:[-11,0,0], anT:[22,30], w:66, both:12, flare:4 });
  const vault = clip(
    key(7, { hip:[-1,39], lean:6, anT:[4,44], w:196 }),
    f(10, crouch),
    f(4, rise, { adv:10 }), f(5, apex, { adv:10 }),
    swing(3, apex, fall, 1, [16,-128,62,74], { adv:8 }),
    swing(3, fall, bite, 1, [18,-78,62,78], { adv:3, ev:'thud', pt:[70,-1] }),
    f(16, { ...bite, rime:1 }),
    key(9, { hip:[2,36], lean:18, anT:[16,38], w:120 }),
    key(8, { hip:[0,39], lean:9, anT:[12,43], w:160 }));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[-8,50], w:150, eye:2, flare:-6, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[2,46], w:160, flare:-3 }), key(5, { lean:2, w:168 }));
  const heap = P({ wn:null, both:undefined, hn:'open', heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], fn:[-18,3,-66], ff:[-29,2,-70], floorW:[-6,4,95] });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[6,40], w:140 }), buckle:P({ hip:[0,23], lean:24, anT:[12,32], w:110 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, floorW:[0,5,95], helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[30,-8]],
  });
  return { idle, walk, reap, vault, hurt, death };
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55 });
export const rimeglaive = sealed(kind, LIGHT, [M, S, C, W, E, F, BOSSES_3.blued, HERO.smear, Object.values(FG).flat()]);

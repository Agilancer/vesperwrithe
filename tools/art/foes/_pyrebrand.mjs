// Pyrebrand. Black plate with fire in its cracks, a flat-topped great helm with a burning cross for a visor and a crest
// of living flame, a scorched crimson cloak, and a flamberge whose wavering edges run molten when he swings: a rising
// cut dragged up off the flags that sends a wall of fire running along them, or a cleave brought down from over his crown.
import { plateRig, collapse, f, add, perp, clamp, local, litSide, ENV, HERO, FG } from './_plate.mjs';
import { PHOBOS, BOSSES_3, BOSSES_4 } from '../palette.mjs';
import { pen, swinger, sealed } from './_oathkit.mjs';

const M = BOSSES_4.blackPlate, H = BOSSES_3.heat, MO = BOSSES_3.molten, C = ENV.carpet, CH = PHOBOS.char, FL = ENV.flame;
const LIGHT = FL.slice(0, 5);
const helm = { at:[9,17], shear:.12, pal:{ h:H[2], H:H[4] }, g:[
  '...1223344455566.....',
  '..12233444555666h....',
  '..1223344455566665...',
  '..12233444555666665..',
  '..hhHHhhHHhhHHhhHHh..',
  '..12233444555666665..',
  '..122334445556666654.',
  '..12kkkkkkkkeEEEkk54.',
  '..12233444555kEk6654.',
  '..12233444555kEk6654.',
  '..12233444555kek6654.',
  '..12233444555kck665..',
  '..1223344455566665...',
  '..hhHHhhHHhhHHhhHH...',
  '..1223344455566654...',
  '...12233344455543....',
  '...1122333444432.....',
  '....111222233221.....',
] };

// The flamberge, grip in the fist at h, point along u: a bronze-heat pommel, a long grip in char leather for two hands, a
// straight cross with flared ends, a narrow ricasso with parrying lugs, and a blade whose edges waver like a flame.
// o.hot: 1 the fuller glows, 2 the whole edge runs molten.
const LEN = 58;
function flamberge(L, h, u, o = {}) {
  const n = perp(u), lit = litSide(n), hot = o.hot || 0;
  local(L, add(h, u, 22), u, n, 40, (a0, b) => {
    const a = a0 + 22, ab = Math.abs(b), s = b * lit;
    if (a < -15 || a > LEN) return 0;
    if (a < -11.5) { const d = Math.abs(a + 13.2) + ab * 0.8; return d < 2.2 ? (d < 0.8 ? H[4] : s > 0 ? H[3] : H[1]) : 0; }
    if (a < 0) return ab < 1.3 ? (Math.floor(a + 20) % 3 === 0 ? CH[1] : s > 0.3 ? CH[4] : CH[2]) : 0;
    if (a < 2.2) { const w = 7.5 + (Math.abs(b) > 6 ? 0 : 0); if (ab > w + (a > 1.1 ? 0 : 0.8)) return 0; return ab > 6.3 ? H[s > 0 ? 4 : 2] : s > 0 ? M[5] : M[3]; }
    if (a < 11) {
      if (a > 8.6 && a < 10.6 && ab < 3.6) return ab > 2.4 ? (s > 0 ? M[5] : M[2]) : M[4];
      return ab < 1.7 ? (s > 0.4 ? M[5] : s > -0.4 ? M[4] : M[2]) : 0;
    }
    let hw = 2.5 + 0.85 * Math.sin((a - 11) * 0.78);
    if (a > LEN - 9) hw *= (LEN - a) / 9;
    if (ab >= hw) return 0;
    if (ab < 0.6 && a < LEN - 8) return hot ? MO[a < 20 ? 3 : 2] : M[1];
    if (ab > hw - 1.05) return hot > 1 ? MO[s > 0 ? 4 : 2] : s > 0 ? (a > LEN - 5 ? M[6] : H[4]) : M[2];
    return s > 0 ? M[4] : M[3];
  });
}

// tongues of flame (fk turns them frame by frame)
function flames(L, x, y, fk = 0, k = 1) {
  const T = [[2, 6], [5, 10], [8, 13], [11, 9], [14, 5]];
  T.forEach(([dx, hgt], i) => {
    const hh = Math.round(hgt * k + [0, 2, -1][(i + fk) % 3]), b = [x + dx, y + 1], lean = -2 - ((i + fk) % 2);
    L.poly([[b[0] - 2, b[1]], [b[0] + 2, b[1]], [b[0] + lean + 0.5, b[1] - hh]], FL[1]);
    L.poly([[b[0] - 1, b[1]], [b[0] + 1, b[1]], [b[0] + lean * 0.6, b[1] - hh * 0.65]], FL[2]);
    L.line(b[0], b[1] - 1, Math.round(b[0] + lean * 0.3), Math.round(b[1] - hh * 0.35), FL[3]);
  });
}

export const rig = plateRig({
  k:1.42, wide:1.66, armW:1.2, chest:1.22, pauldron:1.3, shN:-4, shF:4, neck:2,
  M, trim:H, pauldronTrim:H, mail:CH, helm, wlen:LEN,
  stand:{ hip:[0,41], lean:6, fn:[12,0,0], ff:[-11,0,0], anT:[10,40], w:150, both:9 },
  springs:{ sway:['neck',.06,.24,.35,.28] },
  weapon:(L, h, u, p) => flamberge(L, h, u, p),
  // fire in the breastplate's cracks
  torso:({ u, v }) => (u > 8.4 && u < 15.4 && Math.abs(v - 0.8 - 0.9 * Math.sin(u * 1.4)) < 0.45 ? H[u > 12 ? 4 : 3] : undefined),
  back(L, { T, g, p }) {
    const s = clamp(p.sway || 0, -5, 5), hem = -g.neck[1] - 10;
    if (p.heap) {
      const fl = (x, y) => T([x, -y]);
      L.poly([fl(-44, 0), fl(-38, 5), fl(-27, 7), fl(-17, 5), fl(-8, 9), fl(2, 6), fl(4, 0)], C[2]);
      L.poly([fl(-38, 0), fl(-30, 4), fl(-21, 2), fl(-12, 6), fl(-4, 2), fl(-1, 0)], C[1]);
      for (const x of [-44, -33, -22]) L.line(...fl(x, 1), ...fl(x + 4, 2), CH[2]);
      return;
    }
    const { fill, line } = pen(L, T(g.neck)), x = -20 + s - (p.flare || 0);
    // a cloak burnt ragged at the hem, the burn edged in char and the last of the fire
    fill(C[2], [-3, -2], [-12, 4], [x - 5, hem * 0.55], [x - 7, hem - 3], [x - 2, hem + 1], [x + 3, hem - 4], [x + 8, hem + 1], [x + 12, hem - 5], [x + 17, hem - 1], [-1, hem - 12], [4, 6]);
    fill(C[1], [-9, 5], [x - 3, hem * 0.6], [x - 6, hem - 4], [x, hem - 2], [x + 1, hem * 0.62]);
    fill(C[3], [-6, 6], [x + 6, hem * 0.55], [x + 10, hem - 6], [x + 9, hem * 0.5], [-2, 10]);
    line(C[4], -5, 8, x + 9, hem * 0.5);
    line(CH[2], x - 7, hem - 3, x - 2, hem + 1); line(H[3], x - 2, hem + 1, x + 3, hem - 4); line(CH[2], x + 3, hem - 4, x + 8, hem + 1);
    line(H[2], x + 8, hem + 1, x + 12, hem - 5); line(CH[2], x + 12, hem - 5, x + 17, hem - 1);
  },
  skirt(L, { T, g, p }) {
    if (p.heap) return;
    const sw = Math.round(p.sway || 0), { fill, line } = pen(L, T(g.hip)), x = sw;
    fill(C[2], [-7, -2], [6, 0], [x + 6, 20], [x, 17], [x - 6, 21]);
    fill(C[3], [-3, 0], [3, 1], [x + 3, 18], [x - 2, 16]);
    line(C[4], 5, 1, x + 5, 19);
    line(H[3], x - 6, 21, x, 17); line(H[4], x, 17, x + 6, 20);
    // a black brand on the cloth: a sword point down in a ring
    fill(M[1], [x - 2, 6], [x + 2, 6], [x + 3, 9], [x, 13], [x - 3, 9]);
    line(H[3], x, 5, x, 12);
  },
  crest(L, { head, p }) { flames(L, head.x + 2, head.y, p.fk || 0); },
});

const { P, stepFoot } = rig;
const swing = swinger(rig);
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  const idle = { loop:true, frames:[key(12), key(10, { hy:1, anT:[10,41], eye:1 }), key(12, { hy:1, w:153, hot:1 }), key(10, { ht:2 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:9, tw:[.5,.2,0,-.2,-.5,-.2,0,.2][i],
    anT:[10 + Math.round(3 * Math.cos(i * Math.PI / 4)), 40], w:[142,144,146,144,142,140,138,140][i], both:9,
  }, { adv:4 })) };

  // The rend: the point trails on the flags behind him, is dragged forward through them (the fire wakes where it bites)
  // and comes up in a rising cut.
  const drag = P({ hip:[-5,36], lean:-4, tw:-1, anT:[-14,34], w:300, both:9, hot:1, eye:1 });
  const scrape = P({ hip:[2,34], lean:14, anT:[8,32], w:418, both:9, hot:2 });
  const rise = P({ hip:[5,41], lean:5, tw:1, anT:[14,64], w:520, both:9, hot:2, flare:5 });
  const rend = clip(
    key(6, { hip:[-1,40], lean:2, anT:[2,40], w:200 }),
    key(7, { hip:[-4,37], lean:-2, tw:-1, anT:[-10,35], w:276, hot:1 }),
    f(13, drag),
    swing(3, drag, scrape, -1, [-10,-34,74,34], { ev:'cast', pt:[54,-2] }),
    swing(4, scrape, rise, -1, [8,-100,58,74]),
    key(12, { ...rise, w:530, flare:2 }),
    key(9, { hip:[2,40], lean:8, anT:[10,44], w:170, hot:1 }),
    key(7));

  // The cleave: up over his crown, a beat, and down through the whole height of a man.
  const high = P({ hip:[-3,41], lean:-8, ht:-5, anT:[0,78], w:204, both:9, hot:1, eye:1 });
  const top = P({ hip:[0,41], lean:4, anT:[12,76], w:162, both:9, hot:2 });
  const down = P({ hip:[5,36], lean:22, tw:1, anT:[22,50], w:104, both:9, hot:2 });
  const end = P({ hip:[6,32], lean:32, curl:5, tw:1, anT:[22,32], w:68, both:9, hot:2, flare:4 });
  const cleave = clip(
    key(7, { hip:[-2,39], lean:1, anT:[4,44], w:150 }),
    key(7, { lean:-3, anT:[6,62], w:182 }),
    f(16, high), f(3, top),
    swing(3, top, down, 1, [20,-118,58,70]),
    swing(4, down, end, 1, [22,-70,56,70], { ev:'thud', pt:[62,-1] }),
    f(14, { ...end, hot:1 }),
    key(8, { hip:[2,37], lean:20, anT:[16,38], w:100 }),
    key(9, { lean:10, anT:[10,41], w:135 }));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[-6,46], w:120, eye:2, flare:-6, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[2,42], w:135, flare:-3 }), key(5, { lean:2, w:145 }));
  const heap = P({ wn:null, both:undefined, hn:'open', heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], fn:[-18,3,-66], ff:[-29,2,-70], floorW:[2,4,92] });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[6,38], w:120 }), buckle:P({ hip:[0,23], lean:24, anT:[12,30], w:100 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, floorW:[4,5,92], helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[30,-8]],
  });
  const A = { idle, walk, rend, cleave, hurt, death };
  // the crest burns on its own clock
  for (const an of Object.values(A)) an.frames.forEach((fr, i) => { fr.p = { ...fr.p, fk:i % 3 }; });
  return A;
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55 });
export const pyrebrand = sealed(kind, LIGHT, [M, H, MO, C, CH, FL, HERO.smear, Object.values(FG).flat()]);

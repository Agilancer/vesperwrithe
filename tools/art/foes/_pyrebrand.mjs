// Pyrebrand. Black plate with fire in its cracks, a low flat-topped great helm with a burning cross for a visor and a
// crown of living flame, a scorched crimson cloak, and a flamberge whose wavering edges run molten when he swings: a rising
// cut dragged up off the flags that sends a wall of fire running along them, or a cleave brought down from over his crown.
// He stands in the armiger's harness (tools/art/foes/_armiger.mjs): its plate in his black, spiked pauldrons rimmed in
// heat, the breast cracked and the embers in the cracks breathing, the cloak (burnt ragged) and the belt cloth simulated
// (tools/art/foes/_drape.mjs); the fire at his crown leans with a weight of its own (cfg.swing), and his blade's smear
// is fire, not moonlight.
import { armiger } from './_armiger.mjs';
import { plateRig, collapse, f, add, perp, neg, dot2, L2, clamp, local, litSide, ENV, HERO, FG } from './_plate.mjs';
import { PHOBOS, BOSSES_3, BOSSES_4 } from '../palette.mjs';
import { swinger, sealed } from './_oathkit.mjs';

const M = BOSSES_4.blackPlate, H = BOSSES_3.heat, MO = BOSSES_3.molten, C = ENV.carpet.slice(0, 5), CH = PHOBOS.char, FL = ENV.flame;
const LIGHT = FL.slice(0, 5);
// ---- the great helm, low and broad: 0-6 black plate, h H the bands of heat round its brow and its foot, m n the coals
// in its open crown (the fire stands on them), k the sight, c e E the light in the cross
const helm = { at:[9,13], mt:[10,0], shear:.12, pal:{ h:H[2], H:H[4], m:MO[0], n:MO[1] }, g:[
  '...mmnnmmnnnmmnnm....',
  '..1223344455566665...',
  '..hhHHhhHHhhHHhhHHh..',
  '..12233444555666665..',
  '..122334445556666654.',
  '..12kkkkkkkceEEEkk54.',
  '..12233444555kEk6654.',
  '..12233444555kEk6654.',
  '..12233444555kek6654.',
  '..12233444555kck665..',
  '..1223344455566665...',
  '..hhHHhhHHhhHHhhHH...',
  '...12233344455543....',
  '....111222233221.....',
] };

// The flamberge, grip in the fist at h, point along u: a bronze-heat pommel, a long grip in char leather for two hands, a
// straight cross with flared ends, a ricasso with parrying lugs, and a blade whose edges waver like a flame, a third
// broader than it was from the same point. o.hot: 1 the fuller glows, 2 the whole edge runs molten. It burns: tongues
// of flame stand up off it (straight up, whatever way it points), taller the hotter it is.
const LEN = 58;
function flamberge(L, h, u, o = {}) {
  const n = perp(u), lit = litSide(n), hot = o.hot || 0;
  if (!o.lying && !o.echo) for (const [a, k] of [[17, 0], [27, 1], [37, 2], [47, 0]]) {
    const q = add(h, u, a), hh = 3 + hot * 2 + [0, 2, 1][(k + (o.fk || 0)) % 3];
    tongue(L, q[0], q[1] - 1, hh, 2.2, -1 - ((k + (o.fk || 0)) % 2));
  }
  local(L, add(h, u, 22), u, n, 40, (a0, b) => {
    const a = a0 + 22, ab = Math.abs(b), s = b * lit;
    if (a < -15 || a > LEN) return 0;
    if (a < -11.5) { const d = Math.abs(a + 13.2) + ab * 0.8; return d < 2.4 ? (d < 0.9 ? H[4] : s > 0 ? H[3] : H[1]) : 0; }
    if (a < 0) return ab < 1.4 ? (Math.floor(a + 20) % 3 === 0 ? CH[1] : s > 0.3 ? CH[5] : CH[3]) : 0;
    if (a < 2.4) { if (ab > 9.2 || (ab > 7 && a < 0.5)) return 0; return ab > 7.4 ? H[s > 0 ? 4 : 2] : s > 0 ? M[6] : M[4]; }
    if (a < 11) {
      if (a > 7.6 && a < 10.6 && ab < 4.8 - (a - 7.6) * 0.5) return ab > 3 ? (s > 0 ? M[6] : M[3]) : M[5];
      return ab < 2 ? (s > 0.5 ? M[6] : s > -0.5 ? M[5] : M[3]) : 0;
    }
    let hw = 3.3 + 1.1 * Math.sin((a - 11) * 0.72);
    if (a > LEN - 10) hw *= ((LEN - a) / 10) ** 0.8;
    if (ab >= hw) return 0;
    if (ab < 0.7 && a < LEN - 9) return hot ? MO[a < 22 ? 3 : 2] : H[3];
    if (ab > hw - 1.15) return hot > 1 ? MO[s > 0 ? 3 : 1] : s > 0 ? (a > LEN - 6 ? M[6] : H[4]) : H[1];
    return s > 0 ? M[5] : M[3];
  });
}
// one tongue of flame standing on (x, y): hh tall, hw half as broad at its foot, its tip `lean` px off the foot. Three
// hard tones, the pale one at the foot and the heart
function tongue(L, x, y, hh, hw, lean) {
  for (let j = 0; j < hh; j++) {
    const t = j / hh, cx = x + lean * t ** 1.4, w = hw * (1 - t) ** 0.75 + 0.35;
    for (let i = Math.round(cx - w); i <= Math.round(cx + w - 1); i++) { const d = Math.abs(i + 0.5 - cx) / w; L.px(i, Math.round(y) - j, t < 0.3 && d < 0.5 ? FL[3] : t < 0.62 && d < 0.72 ? FL[2] : FL[1]); }
  }
}

// embers in the breast: cracks across the black plate (u up the trunk, v forward, as the harness gives them), the fire
// in them breathing with the frame (p.fk), a dull glow in the plate at their lips
const CRACKS = [[[15.6, 6.4], [13.8, 4.6], [12.4, 5.8], [10.8, 4.0], [9.3, 5.0]], [[13.8, 4.6], [13.2, 2.6], [11.6, 1.4], [11.2, -0.6]], [[12.4, 5.8], [11.6, 7.4]], [[10.8, 4.0], [9.9, 2.2]]];
const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); };
function breast({ u, v, p }) {
  if (u < 8.9 || u > 15.9) return undefined;
  const q = [u * 1.45, v * 1.7]; let d = 9;
  for (const c of CRACKS) for (let i = 0; i + 1 < c.length; i++) d = Math.min(d, seg(q, [c[i][0] * 1.45, c[i][1] * 1.7], [c[i + 1][0] * 1.45, c[i + 1][1] * 1.7]));
  if (d < 0.62) return (p.fk || 0) === 1 || p.hot ? MO[2] : H[4];
  if (d < 1.5) return H[(p.fk || 0) === 2 ? 1 : 2];
  return undefined;
}

export const rig = plateRig({
  k:1.42, wide:1.66, shN:-4, shF:4, neck:2.6, helm, wlen:LEN,
  stand:{ hip:[0,41], lean:6, fn:[12,0,0], ff:[-11,0,0], anT:[10,40], w:150, both:9 },
  weapon:(L, h, u, p) => flamberge(L, h, u, p),
  hand:(L, at, u) => farFist(L, at, u),
  // the fire at his crown has weight: a short chain hung from the helm, carried through every clip; the flames lean the
  // way its free end trails (fl) and turn on the clip's own clock (fk)
  swing:[{ len:9, drag:0.88, anchor:(g, p, R) => [g.neck[0] + g.u2[0] * 16 * R.Z, g.neck[1] + g.u2[1] * 16 * R.Z],
    out:(d, speed, tick) => ({ fl:clamp(Math.round(d[0] * 0.8), -8, 8), fk:Math.floor(tick / 5) % 3 }) }],
  back(L, { T, p, R }) {
    if (!p.heap || Math.abs(p.lean) <= 60) return;
    // the cloak where he lies: fallen in a heap on the flags, its burnt edge still alight here and there
    const Z = R.Z, fl = (x, y) => T([x * Z, -y * Z]);
    L.poly([fl(-44, 0), fl(-38, 5), fl(-27, 7), fl(-17, 5), fl(-8, 9), fl(2, 6), fl(4, 0)], C[2]);
    L.poly([fl(-38, 0), fl(-30, 4), fl(-21, 2), fl(-12, 6), fl(-4, 2), fl(-1, 0)], C[1]);
    L.poly([fl(-27, 7), fl(-17, 5), fl(-8, 9), fl(-10, 7), fl(-17, 3.6), fl(-26, 5.4)], C[3]);
    for (const x of [-44, -33]) { const q = fl(x, 1.5); L.rect(Math.round(q[0]), Math.round(q[1]), 3, 2, H[3]); }
  },
  // the crown of flame, behind the helm's rim: five tongues on the coals, leaning with their own weight
  crest(L, { T, head, p, R }) {
    const q = T(head.mt), z = R.Z, fk = p.fk || 0, lean = p.fl || 0;
    [[-6, 7], [-3, 11], [0, 14], [3, 10], [6, 6]].forEach(([dx, hh], i) => tongue(L, q[0] + dx * z, q[1] + 1, Math.round((hh + [0, 2, -1][(i + fk) % 3]) * z), 2.4 * z, lean * (hh / 14) - 1.5));
  },
  ...armiger({ id:'pyrebrand', Z:1.1, M, trim:H, cloth:C, legLift:1, chest:1.08, pauld:{ k:'spike', s:1.02 },
    cape:{ ramp:C, len:38, w:16, n:9, torn:true, hem:H }, tabard:{ ramp:C, len:15, w:8, hem:H }, breast }),
});
// The far fist closed round the ricasso: the harness's own far gauntlet (a step down, in the shade), laid again over the
// weapon it holds. (The rig's stock grid is a man's hand; his is half as big again.)
function farFist(L, at, u) {
  const z = rig.k, n0 = perp(u), n = dot2(n0, L2) >= 0 ? n0 : neg(n0), hw = 3 * z, t = (i) => M[Math.max(0, i - 1)];
  local(L, at, u, n, 5 * z, (a, s) => {
    if (a < -z || a > 2.2 * z || Math.abs(s) > hw || (a > 2.2 * z - 1.2 && Math.abs(s) > hw - 1.2)) return 0;
    if (a < 1 - z) return t(1);
    if (a > 0.5 * z && a < 0.5 * z + 1.2) return t(s > 0 ? 6 : 4);
    if (a > 0.5 * z + 1.2 && Math.abs((s + hw) % (1.5 * z) - 0.5) < 0.4) return t(1);
    return t(s > hw - 1 ? 4 : s > 0 ? 3 : s < 1 - hw ? 1 : 2);
  });
}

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
  return { idle, walk, rend, cleave, hurt, death };
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55 });
// his blade's smear is fire: the smear's own four tones (nothing else on him wears them) turned to the flame's, the
// ember-red tail to the straw rim
const FIRE = new Map(HERO.smear.map((c, i) => [c, FL[i]]));
const fired = (kd) => ({ ...kd, draw(p, o) { const fr = kd.draw(p, o), d = fr.img.d; for (let i = 0; i < d.length; i++) { const c = FIRE.get(d[i]); if (c) d[i] = c; } return fr; } });
export const pyrebrand = fired(sealed(kind, LIGHT, [M, H, MO, ENV.carpet, CH, FL, PHOBOS.leather, HERO.smear, Object.values(FG).flat()]));

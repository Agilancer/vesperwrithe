// Greatbow Knight. Bronze plate, a sallet with a long tail and a bevor, two green feathers, a forester's green hood-cape
// and a quiver on his back, and a warbow of horn as tall as he is. He looses a heavy shaft straight at you, or bends the
// bow at the sky and lets three come down where you stand; close in, he kicks you off his feet and steps back to shoot.
import { plateRig, collapse, f, add, perp, clamp, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS } from '../palette.mjs';
import { pen, sealed } from './_oathkit.mjs';

const M = ENV.bronze, IR = HERO.iron, GR = PHOBOS.forest, HN = ARMS.horn, LN = ARMS.linen, WD = ENV.wood, LE = PHOBOS.leather;
const LIGHT = PHOBOS.blood.slice(1);
const helm = { at:[11,15], shear:.14, pal:{ t:IR[2], T:IR[4] }, g:[
  '.........12333.........',
  '.......1233344455......',
  '......123334445556.....',
  '.....12333444555666....',
  '....12233344455566665..',
  '..1122333444555666666..',
  '1122233kkkkkkkeeEEEkk5.',
  '.11223344455566666666..',
  '...1223344455566665....',
  '.....tttTTTtttTTTT.....',
  '.......12333444443.....',
  '........1233444321.....',
  '.........12233221......',
] };

// The warbow held in the fist at h, the shaft laid along u: a stave of horn curving back from the grip to nocked tips,
// a leather grip, and its string to the drawing hand (the far fist, while he draws) with the arrow on it.
const HALF = 32;
export function warbow(L, h, u, p = {}, R, ctx) {
  const n = perp(u), drawn = !!p.draw, bend = drawn ? 9 : 4;
  const at = (t) => add(add(h, n, t), u, -bend * (t / HALF) ** 2 + (Math.abs(t) < 3 ? 1 : 0));
  for (let t = -HALF; t <= HALF; t += 0.5) {
    const q = at(t), x = Math.floor(q[0]), y = Math.floor(q[1]), th = Math.abs(t) < 4 ? 2 : Math.abs(t) > HALF - 5 ? 1 : 1.5;
    const grip = Math.abs(t) < 3.5;
    L.px(x, y, grip ? LE[3] : HN[3]);
    const f1 = add(q, u, 1), b1 = add(q, u, -1);
    L.px(Math.floor(f1[0]), Math.floor(f1[1]), grip ? LE[4] : HN[4]);
    if (th > 1) L.px(Math.floor(b1[0]), Math.floor(b1[1]), grip ? LE[1] : HN[1]);
  }
  for (const s of [-1, 1]) { const q = at(s * HALF); L.rect(Math.floor(q[0]) - 1, Math.floor(q[1]) - 1, 2, 2, IR[4]); }
  const t0 = at(-HALF), t1 = at(HALF);
  const pull = drawn && ctx ? ctx.T(ctx.g.armF.hand) : null;
  if (pull) { L.line(Math.round(t0[0]), Math.round(t0[1]), Math.round(pull[0]), Math.round(pull[1]), LN[3]); L.line(Math.round(pull[0]), Math.round(pull[1]), Math.round(t1[0]), Math.round(t1[1]), LN[3]); }
  else L.line(Math.round(t0[0]), Math.round(t0[1]), Math.round(t1[0]), Math.round(t1[1]), LN[2]);
  if (p.nock && pull) {
    const head = add(h, u, 9), tail = add(pull, u, -2);
    L.line(Math.round(tail[0]), Math.round(tail[1]), Math.round(head[0]), Math.round(head[1]), WD[4]);
    const hp = add(head, u, 3);
    L.poly([add(head, n, 1.6), hp, add(head, n, -1.6)], IR[4]);
    for (const s of [-1, 1]) L.line(Math.round(tail[0] + n[0] * s * 1.5), Math.round(tail[1] + n[1] * s * 1.5), Math.round(tail[0] + u[0] * 4), Math.round(tail[1] + u[1] * 4), GR[5]);
  }
}

export const rig = plateRig({
  k:1.38, wide:1.56, armW:1.12, chest:1.16, pauldron:1.18, shN:-4, shF:4, neck:2,
  M, trim:IR, pauldronTrim:IR, mail:IR, helm, wlen:12,
  stand:{ hip:[0,41], lean:5, fn:[11,0,0], ff:[-10,0,0], anT:[16,42], afT:[6,46], w:90 },
  springs:{ sway:['neck',.06,.24,.35,.28] },
  weapon:(L, h, u, p, R, ctx) => warbow(L, h, u, p, R, ctx),
  back(L, { T, g, p }) {
    const s = clamp(p.sway || 0, -5, 5);
    if (p.heap) {
      const fl = (x, y) => T([x, -y]);
      L.poly([fl(-40, 0), fl(-34, 4), fl(-24, 6), fl(-14, 4), fl(-5, 7), fl(3, 4), fl(4, 0)], GR[2]);
      L.poly([fl(-34, 0), fl(-26, 3), fl(-18, 2), fl(-10, 4), fl(-3, 1), fl(-1, 0)], GR[1]);
      return;
    }
    // the quiver, slung across the back, its fletchings over the far shoulder
    const q = pen(L, T(g.neck), g.u2, g.f2);
    q.fill(LE[2], [-22, -7], [-20, -11], [2, -6], [1, -2]);
    q.line(LE[4], -21, -10, 1, -5); q.line(IR[3], -15, -9, -15, -4); q.line(IR[3], -4, -7, -4, -3);
    for (const [y, c] of [[-8, GR[5]], [-6, GR[4]], [-4, FG.linen[3]]]) q.line(c, 2, y, 7, y - 1);
    // the hood-cape: a short shoulder cape in forest green with a dagged hem
    const { fill, line } = pen(L, T(g.neck)), x = -12 + s - (p.flare || 0);
    fill(GR[2], [-2, -3], [-10, 2], [x - 4, 14], [x - 1, 18], [x + 3, 14], [x + 6, 19], [x + 9, 14], [x + 13, 18], [3, 8]);
    fill(GR[3], [-5, 2], [x + 2, 12], [x + 6, 16], [x + 8, 12], [0, 6]);
    line(GR[4], -3, 3, x + 7, 12);
    line(GR[1], x - 4, 14, x - 1, 18);
  },
  skirt(L, { T, g, p }) {
    if (p.heap) return;
    const sw = Math.round(p.sway || 0), { fill, line } = pen(L, T(g.hip)), x = sw;
    fill(GR[2], [-8, -2], [6, 0], [x + 6, 18], [x - 7, 18]);
    fill(GR[3], [-4, 0], [3, 1], [x + 3, 17], [x - 3, 17]);
    line(GR[4], 5, 1, x + 5, 17);
    line(IR[3], x - 7, 18, x + 6, 18);
    // a hunting horn worked on the panel
    line(M[5], x - 3, 6, x + 2, 9); line(M[4], x + 2, 9, x + 2, 12); line(M[6], x - 3, 6, x - 3, 7);
  },
  crest(L, { head, p }) {
    // two long feathers from the back of the sallet, laid back in the wind of him
    const s = clamp(p.sway || 0, -4, 4), a = [head.x + 8, head.y + 2];
    for (const [dy, l, c] of [[0, 15, GR[4]], [2, 12, GR[3]]]) {
      const tip = [a[0] - l + s, a[1] + dy - 6 - s * 0.5], mid = [a[0] - l * 0.5, a[1] + dy - 5];
      L.poly([[a[0], a[1] + dy], mid, tip, [mid[0] + 1, mid[1] + 3]], c);
      L.line(a[0], a[1] + dy, Math.round(tip[0]), Math.round(tip[1]), GR[5]);
    }
  },
});

const { P, stepFoot } = rig;
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  const idle = { loop:true, frames:[key(13), key(11, { hy:1, anT:[16,43], eye:1 }), key(12, { hy:1, afT:[6,47] }), key(11, { ht:2 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:7, tw:[.4,.2,0,-.2,-.4,-.2,0,.2][i],
    anT:[16 + Math.round(3 * Math.cos(i * Math.PI / 4)), 42], afT:[6 - Math.round(3 * Math.cos(i * Math.PI / 4)), 46],
  }, { adv:4 })) };

  // The loose: bow up and out at the height of his shoulder, the string drawn to his cheek, a long aim, and the shaft goes.
  const aim = { hip:[-2,41], lean:-2, tw:-.4, anT:[26,62], w:90 };
  const loose = clip(
    key(6, { hip:[-1,41], anT:[20,52], afT:[10,54] }),
    key(6, { ...aim, afT:[14,62], nock:1, draw:1 }),
    key(18, { ...aim, afT:[-6,64], nock:1, draw:1, eye:1 }),
    key(3, { ...aim, afT:[-14,62], hf:'open', lean:-4 }, { ev:'cast', pt:[44,-62] }),
    key(10, { ...aim, afT:[-12,58], hf:'open', lean:-3 }),
    key(8, { hip:[0,41], lean:3, anT:[20,48], afT:[6,48] }),
    key(6));

  // The volley: the bow bent at the sky; three go up together and come down where he aims them.
  const sky = { hip:[-3,40], lean:-12, ht:-8, anT:[18,76], w:140 };
  const volley = clip(
    key(7, { hip:[-1,41], anT:[18,58], afT:[10,56] }),
    key(7, { ...sky, afT:[12,64], nock:1, draw:1 }),
    key(20, { ...sky, afT:[-2,56], nock:1, draw:1, eye:1 }),
    key(3, { ...sky, afT:[-8,52], hf:'open', lean:-14 }, { ev:'cast', pt:[30,-92] }),
    key(12, { ...sky, afT:[-6,50], hf:'open', lean:-12 }),
    key(8, { hip:[0,41], lean:2, anT:[18,50], afT:[6,48] }),
    key(6));

  // The kick: weight back on the far foot, the near boot driven into you, and a step away after it.
  const kick = clip(
    key(5, { hip:[-2,41], lean:-4, anT:[12,46], afT:[2,48] }),
    key(6, { hip:[-4,42], lean:-12, fn:[8,10,10], ff:[-10,0,0], anT:[8,50], afT:[-2,50] }),
    key(4, { hip:[-2,42], lean:-16, fn:[30,22,30], ff:[-10,0,0], anT:[8,54], afT:[-4,52] }, { hit:[14,-46,30,30] }),
    key(8, { hip:[-2,42], lean:-12, fn:[24,16,20], ff:[-10,0,0], anT:[10,52], afT:[-2,50] }),
    key(7, { hip:[-4,41], lean:-2, fn:[4,4,0], ff:[-12,0,0] }, { adv:-4 }),
    key(7, {}, { adv:-2 }));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[6,56], afT:[-8,50], w:70, eye:2, flare:-6, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[12,48], w:80, flare:-3 }), key(5, { lean:2 }));
  const heap = P({ wn:null, hn:'open', heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], anT:undefined, afT:undefined, fn:[-18,3,-66], ff:[-29,2,-70], floorW:[20,2,180] });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[12,40], w:80 }), buckle:P({ hip:[0,23], lean:24, anT:[16,30], w:60 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[30,-8]],
  });
  return { idle, walk, loose, volley, kick, hurt, death };
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55 });
export const greatbow = sealed(kind, LIGHT, [M, IR, GR, HN, LN, WD, LE, LIGHT, HERO.smear, Object.values(FG).flat()]);

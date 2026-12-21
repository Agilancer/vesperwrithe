// Greatbow Knight. Brass-brown plate, a sallet with a long tail and a bevor, a long green feather, a forester's hood-cape
// and a quiver on his back, and a warbow of horn as tall as he is. He looses a heavy shaft straight at you, or bends the
// bow at the sky and lets three come down where you stand; close in, he kicks you off his feet and steps back to shoot.
import { plateRig, collapse, f, add, perp, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS } from '../palette.mjs';
import { pen, sealed } from './_oathkit.mjs';
import { armiger } from './_armiger.mjs';

// (the plate: the bell bronze a step up its own ramp, a brass light at the top, so its brown reads as metal and not as mud)
const BZ = ENV.bronze, M = [BZ[1], BZ[2], BZ[3], BZ[4], BZ[5], BZ[6], FG.brass[6]], IR = HERO.iron, GR = PHOBOS.forest, HN = ARMS.horn, LN = ARMS.linen, WD = ENV.wood, LE = PHOBOS.leather;
const LIGHT = PHOBOS.blood.slice(1);
// The archer's sallet: a deep skull drawn out behind into a long tail over the nape, an iron reinforce across the brow,
// one sight under it, and a bevor standing up before the chin with the dark of the gap between them. 0-6 the bronze,
// g h i j iron, k the dark, c e E the light. The feather is rooted at the back of the crown (mt).
const SALLET = { at: [10, 13], mt: [6, 1], g: [
  '.........3445554.....',
  '.......23445566654...',
  '......2334556666554..',
  '.....223345566665544.',
  '....22334455666655443',
  '...223344555666555443',
  '..2233344ghhhhhhhhii.',
  '.1122334kkkkkkkceEek.',
  '00112233445555555443.',
  '.000112234kkkkkkk....',
  '...001.12334455554...',
  '.......123344555443..',
  '.......12233445543...',
  '........112233443....',
  '.........1122332.....',
] };

// The warbow held in the fist at h, the shaft laid along u: a stave of horn as long as he is, thick at the leather grip
// and drawn fine toward tips that curl forward again to iron nocks; its string from nock to nock (through the drawing
// hand, the far fist, while he draws), and on it a war shaft with a broad iron head and three green flights.
const HALF = 38;
export function warbow(L, h, u, p = {}, R, ctx) {
  const n = perp(u), drawn = !!p.draw, bend = drawn ? 12 : 6;
  // (the stave's line: bowed back from the grip, the last sixth of each limb turned forward again)
  const off = (t) => { const q = Math.abs(t) / HALF; return -bend * q * q + (q > 0.84 ? (q - 0.84) * 26 * (q - 0.84) * 6 : 0) + (Math.abs(t) < 4 ? 1 : 0); };
  const at = (t, s = 0) => add(add(h, n, t), u, off(t) + s);
  for (let t = -HALF; t <= HALF; t += 0.4) {
    const a = Math.abs(t), grip = a < 4.2, hw = grip ? 1.7 : a > HALF - 6 ? 0.8 : 1.55 - a / HALF * 0.6;
    for (let s = -hw; s <= hw + 0.01; s += 0.4) {
      const q = at(t, s), c = grip ? (s > 0.5 ? LE[5] : s > -0.7 ? LE[3] : LE[1]) : s > hw - 0.75 ? HN[4] : s < 0.75 - hw ? HN[1] : HN[a % 9 < 1.2 ? 2 : 3];
      L.px(Math.floor(q[0]), Math.floor(q[1]), c);
    }
  }
  for (const s of [-1, 1]) { const q = at(s * HALF); L.rect(Math.floor(q[0]) - 1, Math.floor(q[1]) - 1, 2, 2, IR[4]); L.px(Math.floor(q[0]), Math.floor(q[1]) - 1, IR[3]); }
  const t0 = at(-HALF), t1 = at(HALF), pull = drawn && ctx ? ctx.T(ctx.g.armF.hand) : null;
  if (pull) { L.line(Math.round(t0[0]), Math.round(t0[1]), Math.round(pull[0]), Math.round(pull[1]), LN[3]); L.line(Math.round(pull[0]), Math.round(pull[1]), Math.round(t1[0]), Math.round(t1[1]), LN[3]); }
  else L.line(Math.round(t0[0]), Math.round(t0[1]), Math.round(t1[0]), Math.round(t1[1]), LN[p.lying ? 2 : 3]);
  if (p.nock && pull) {
    const head = add(h, u, 11), tail = add(pull, u, -2), R2 = (q) => [Math.round(q[0]), Math.round(q[1])], ln = (a, b, c) => L.line(...R2(a), ...R2(b), c);
    ln(tail, head, WD[4]); ln(add(tail, n, 1), add(head, n, 1), WD[2]);
    L.poly([add(head, n, 3.2), add(head, u, 6.5), add(head, n, -2.2), add(head, u, 1.2)], IR[3]);
    ln(add(head, n, -1.6), add(head, u, 6), IR[4]);
    for (const [s, c] of [[-2.2, GR[5]], [0.5, GR[3]], [3.2, GR[4]]]) L.poly([add(tail, u, 1), add(add(tail, u, 2.5), n, s), add(add(tail, u, 8), n, s), add(tail, u, 9.5)], c);
  }
}

// the breast: the quiver's baldric over the surcoat, hide from the far shoulder down to the near hip, an iron buckle
// on it and a brass horn-mouth of a tip below
function breast({ u, v, db }) {
  const d = (u - 11.6) - (v - 1) * 1.25;
  if (db < 0.9 || Math.abs(d) > 0.95) return undefined;
  if (Math.abs(v - 2.4) < 0.75) return IR[d > 0 ? 4 : 2];
  return LE[d > 0.4 ? 4 : d > -0.4 ? 3 : 1];
}

export const rig = plateRig({
  k:1.38, wide:1.56, armW:1.12, chest:1.16, pauldron:1.18, shN:-4, shF:4, neck:2,
  M, trim:IR, pauldronTrim:IR, mail:IR, wlen:12,
  helm:{ ...SALLET, shear:.14, pal:{ g:IR[1], h:IR[2], i:IR[3], j:IR[4] } },
  stand:{ hip:[0,41], lean:5, fn:[11,0,0], ff:[-10,0,0], anT:[16,45], afT:[6,46], w:80 },
  weapon:(L, h, u, p, R, ctx) => warbow(L, h, u, p, R, ctx),
  back(L, { T, g, p, R: Rg }) {
    if (p.heap) {
      const Z = Rg.Z, fl = (x, y) => T([x * Z, -y * Z]);
      L.poly([fl(-40, 0), fl(-34, 4), fl(-24, 6), fl(-14, 4), fl(-5, 7), fl(3, 4), fl(4, 0)], GR[2]);
      L.poly([fl(-34, 0), fl(-26, 3), fl(-18, 2), fl(-10, 4), fl(-3, 1), fl(-1, 0)], GR[1]);
      L.poly([fl(-34, 4), fl(-24, 6), fl(-23, 4.8), fl(-33, 3)], GR[4]);
      return;
    }
    // the quiver, slung across the back over the hood-cape: a long case of hide bound in iron, leaning back off the
    // far shoulder, and the flights of his shafts standing out of its mouth
    const q = pen(L, T(g.neck), g.u2, g.f2);
    const qa = (x, y) => [x, y - (x + 20) * 0.3];   // (it leans back from the hip: 3 back for every 10 up the spine)
    for (const [y, c, l] of [[-13.2, GR[5], 11.5], [-11.4, LN[3], 13], [-9.6, GR[4], 10.5]]) { q.line(WD[4], ...qa(2, y), ...qa(l - 4, y)); q.fill(c, qa(l - 4.5, y - 1.3), qa(l, y - 1.6), qa(l + 1.2, y + 0.4), qa(l - 3.5, y + 0.9)); }
    q.fill(LE[3], qa(-20, -8.6), qa(-19.4, -12.6), qa(4, -14.4), qa(4.6, -8.2));
    q.fill(LE[5], qa(-19.4, -11.4), qa(-19.4, -12.6), qa(4, -14.4), qa(4, -13));
    q.fill(LE[1], qa(-20, -8.6), qa(-19.8, -9.8), qa(4.4, -9.4), qa(4.6, -8.2));
    for (const x of [-14, 2.4]) q.fill(IR[3], qa(x, -8.4), qa(x, -13.2 - (x + 20) * 0.07), qa(x + 1.7, -13.3 - (x + 20) * 0.07), qa(x + 1.7, -8.4));
  },
  ...armiger({ id: 'greatbow', Z: 1.1, M, trim: IR, cloth: GR, hf: 2, chest: 0.96, pauld: { k: 'dome', s: 0.8 }, helmGrid: SALLET,
    coat: { k: 'tabard', ramp: GR }, breast,
    plume: { ramp: GR, n: 9, seg: 2.1, w: [1.0, 1.7, 1.5, 0.8], rake: 0.8, bend: 0.05, lift: 3 },
    cape: { ramp: GR, len: 21, w: 15, n: 6, scallop: 0.16 }, tabard: { ramp: GR, len: 18, w: 9, hem: M }, tail: { ramp: GR, len: 19, w: 11, hem: M },
    drop: ['skirt', 'crest'] }),
});

const { P, stepFoot } = rig;
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  const idle = { loop:true, frames:[key(13), key(11, { hy:1, anT:[16,46], eye:1 }), key(12, { hy:1, afT:[6,47] }), key(11, { ht:2 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:7, tw:[.4,.2,0,-.2,-.4,-.2,0,.2][i],
    anT:[16 + Math.round(2 * Math.cos(i * Math.PI / 4)), 45], afT:[6 - Math.round(3 * Math.cos(i * Math.PI / 4)), 46],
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
export const greatbow = sealed(kind, LIGHT, [M, BZ, IR, GR, HN, LN, WD, LE, LIGHT, HERO.smear, Object.values(FG).flat()]);

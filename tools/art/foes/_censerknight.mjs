// Censer Knight. Plate whitened like a chapel's stone, a helm raised into a mitre with purple lappets behind, a violet
// cope and chasuble banded in gold, and a brass censer on a long chain whose smoke never stops: he whirls it over his mitre and
// lashes it out a long way, or slings it underhand so a burning coal of incense flies out at you in an arc.
import { plateRig, collapse, arcOf, f, add, perp, local, scaled, scaleNow, L2, FG, ENV, HERO } from './_plate.mjs';
import { PHOBOS } from '../palette.mjs';
import { sealed } from './_oathkit.mjs';
import { armiger, CHAINS } from './_armiger.mjs';

const M = ENV.marble.slice(1), G = FG.brass, V = PHOBOS.violet, I = ENV.iron, A = PHOBOS.ash, RU = PHOBOS.rune;
// The mitre-helm: two tall horns of pale steel standing off a gilt circlet, the front one the higher and a gilt orphrey
// up its face, the back one in its shadow, the cleft between them open at the top; under the circlet a plain barrel with
// one long sight, three breaths, and a gilt collar. 0-6 the steel, g h i j the gilt, k the dark, c e E the light.
const MITRE = { at: [8, 19], mt: [2, 12], g: [
  '..........5........',
  '.....2...456.......',
  '....123.34566......',
  '....123.345j66.....',
  '...1223344ij566....',
  '...1223344ij5666...',
  '...12233445ij566...',
  '..112233445ij5666..',
  '..112233445ij5666..',
  '..1122334455ij5666.',
  '..1122334455ij5666.',
  '.ghhhhhiiiiijjjjjjj',
  '.2233445556666665..',
  '.223kkkkkkkceEek5..',
  '.2233445555666655..',
  '.1223344k5k5k5665..',
  '.12233445555566654.',
  '..122334455566654..',
  '..ghhhhhiiiijjjj...',
  '...1223344455543...',
  '....11223334432....',
] };

// The censer on `reach` px of chain from the fist at h along u: iron links, then the thurible hung true to its chain: the
// ring it hangs by, a domed lid pierced in a row where the coal shows through, a bright belt, the bowl and its foot.
const BODY = 6;   // (the thurible's middle, that far past the chain's end)
function censer(L, h, u, p = {}) {
  const k = scaleNow(), reach = p.reach ?? 16, n = perp(u), c = add(h, u, reach + BODY);
  // the chain, laid pixel by pixel from the fist to the ring so it never opens whatever his size: a link seen flat (lit
  // iron, two px wide) and a link seen on edge (dark, one px) by turns
  for (let t = 1.5, l = (reach - 2.6) * k; t <= l; t += 0.5) {
    const x = h[0] + u[0] * t, y = h[1] + u[1] * t, flat = Math.floor(t / 3) % 2;
    L.px(Math.floor(x), Math.floor(y), flat ? I[4] : I[2]);
    if (flat) L.px(Math.floor(x + n[0]), Math.floor(y + n[1]), I[3]);
  }
  const glow = RU[p.coal ? 4 : 3];
  local(L, c, u, n, 11, (a, b, x, y) => {
    const ab = Math.abs(b), v = ((x + 0.5 - c[0]) * L2[0] + (y + 0.5 - c[1]) * L2[1]) / (6.2 * k);
    if (a < -6.5) return a > -9.2 && ab < 1.5 && !(a > -8.4 && a < -7.3 && ab < 0.6) ? G[v > -0.9 ? 5 : 3] : 0;   // the ring
    if (a > 5.5) return a < 7.7 && ab < 1.6 + (a - 5.5) * 1.2 ? G[a > 6.9 ? 2 : ab > 1.2 ? 3 : 4] : 0;                 // the foot
    const hw = a < -0.9 ? 5.4 * Math.sqrt(Math.max(0, 1 - ((a + 0.9) / 5.7) ** 2)) : a > 0.9 ? 5.9 * Math.sqrt(Math.max(0, 1 - ((a - 0.9) / 4.9) ** 2)) : 6.2;
    if (ab > hw) return 0;
    if (ab <= 6.2 && a >= -0.9 && a <= 0.9) return G[v > 0.15 ? 6 : v > -0.35 ? 5 : 3];                               // the belt
    if (a > 0.9 && a < 1.8) return G[1];
    if (a > -4.6 && a < -2.2 && ab < hw - 1.1 && Math.floor((b + 20) / 1.7) % 2 === 0) return a < -3.8 ? RU[2] : glow;   // the piercings
    if (hw - ab < 1 && v < -0.2) return G[1];
    return G[v > 0.55 ? 6 : v > 0.2 ? 5 : v > -0.2 ? 4 : v > -0.6 ? 3 : 2];
  });
}

// the breast: a gilt cross let into the pale steel, its head under the gorget and its foot on the plackart
function breast({ u, v }) {
  const c = 1.5;
  if (u > 9.5 && u < 15.4 && Math.abs(v - c) < 0.8) return G[v > c + 0.15 ? 5 : 3];
  if (Math.abs(u - 13.3) < 0.75 && Math.abs(v - c) < 2.7) return G[u > 13.3 ? 5 : 4];
  return undefined;
}

export const rig = plateRig({
  k:1.38, wide:1.6, armW:1.14, chest:1.18, pauldron:1.22, shN:-4, shF:4, neck:2,
  M, trim:G, pauldronTrim:G, mail:FG.black, wlen:30,
  helm:{ ...MITRE, shear:.14, pal:{ g:G[1], h:G[2], i:G[4], j:G[5] } },
  stand:{ hip:[0,41], lean:4, fn:[11,0,0], ff:[-10,0,0], anT:[17,51], afT:[12,50], w:8, reach:21 },
  weapon:(L, h, u, p) => censer(L, h, u, p),
  // where he lies at the last, the cope lies round him on the flags, its gilt hem uppermost
  back(L, { T, p, R: Rg }) {
    if (!p.heap) return;
    const Z = Rg.Z, fl = (x, y) => T([x * Z, -y * Z]);
    L.poly([fl(-42, 0), fl(-36, 5), fl(-25, 7), fl(-15, 5), fl(-6, 8), fl(3, 5), fl(4, 0)], V[2]);
    L.poly([fl(-36, 0), fl(-28, 4), fl(-20, 2), fl(-11, 5), fl(-3, 2), fl(-1, 0)], V[1]);
    L.poly([fl(-36, 5), fl(-25, 7), fl(-24, 5.6), fl(-35, 3.8)], V[4]);
    L.poly([fl(-42, 0), fl(-36, 5), fl(-35, 3.8), fl(-40, 0)], G[4]);
  },
  // the smoke, over all of him and with no line round it: a puff where the censer hung one, two and three frames ago
  // (p.smk, from where it hangs now), each a ball of pale ash lit on the side the light is, smaller and greyer as it
  // ages. A censer going too fast to leave puffs leaves its arc instead (p.smear, in the same ash).
  front(L, { T, g, p, R: Rg }) {
    if (p.wn === null || !p.smk) return;
    const l = (p.reach + BODY) * Rg.Z, c = T([g.armN.hand[0] + g.wu[0] * l, g.armN.hand[1] + g.wu[1] * l]);
    for (let i = p.smk.length - 1; i >= 0; i--) {
      const o = p.smk[i]; if (!o) continue; const q = [c[0] + o[0], c[1] + o[1]], r = [2.7, 3.2, 2.5][i];
      for (let y = Math.floor(q[1] - r); y <= q[1] + r; y++) for (let x = Math.floor(q[0] - r); x <= q[0] + r; x++) {
        const a = x + 0.5 - q[0], b = y + 0.5 - q[1], d = Math.hypot(a, b); if (d > r) continue;
        L.px(x, y, d < r - 1.2 && a * L2[0] + b * L2[1] > -0.6 ? A[i > 1 ? 4 : 5] : A[i > 1 ? 3 : 4]);
      }
    }
  },
  // the orphrey: a gilt band down the chasuble's front and a cross of it, laid along the cloth as it really hangs
  // (the chain the simulation left: tools/art/foes/_drape.mjs), so it swings with the panel it is sewn to
  over(L, { T, g, p, R: Rg }) {
    const sim = p.sim && p.sim.tabard; if (!sim || Math.abs(p.lean || 0) > 60 || -g.hip[1] < 19 * Rg.k) return;
    const A0 = CHAINS.tabard.anchor(g, Rg), pts = sim.map((o) => T([A0[0] + o[0], A0[1] + o[1]]));
    let acc = 0; const tot = pts.reduce((t, q, i) => (i ? t + Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) : 0), 0) || 1;
    scaled(1, () => { for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, uu = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n0 = perp(uu), fr = n0[0] >= 0 ? n0 : [-n0[0], -n0[1]], a0 = acc; acc += l;
      local(L, a, uu, fr, l + 2, (t, s) => {
        if (t < -0.5 || t > l + 0.5) return 0; const tt = (a0 + Math.min(Math.max(t, 0), l)) / tot;
        if (tt < 0.1 || tt > 0.86) return 0;
        if (Math.abs(tt - 0.4) < 1.2 / tot && s > -3.6 && s < 5.6) return G[s > 1 ? 5 : 4];
        if (s > -0.2 && s < 2.8) return G[s > 1.6 ? 5 : s > 0.8 ? 4 : 2];
        return 0; });
    } });
  },
  ...armiger({ id: 'censerknight', Z: 1.1, M, trim: G, cloth: V, hf: 2, pauld: { k: 'dome', s: 0.88 }, helmGrid: MITRE, breast,
    plume: { ramp: V, n: 7, seg: 2.5, w: [1.5, 1.6, 1.5, 1.3], rake: 2.6, soft: true },
    cape: { ramp: V, len: 50, w: 20, n: 9, hem: G }, tabard: { ramp: V, len: 25, w: 10, hem: G }, drop: ['skirt', 'crest'] }),
});

const { P, stepFoot } = rig;
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  // the censer swings a little on its chain while he stands
  const idle = { loop:true, frames:[key(12, { w:4 }), key(11, { hy:1, w:12, eye:1 }), key(12, { hy:1, w:16 }), key(11, { ht:2, w:10 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:7, tw:[.4,.2,0,-.2,-.4,-.2,0,.2][i],
    anT:[16 + Math.round(2 * Math.cos(i * Math.PI / 4)), 51], w:[-12,-5,4,13,18,13,4,-5][i],
  }, { adv:4 })) };

  // the lash: up over the mitre, round twice on a long chain (over the top and forward, the way it will leave), and
  // out at the length of it, down onto the flags
  const over = (w, r = 26) => key(3, { hip:[-1,42], lean:0, ht:-4, anT:[-3,86], anB:-1, afT:[16,58], w, reach:r, arc:1 });
  const lash = clip(
    key(6, { anT:[12,54], w:150, reach:18 }),
    over(90), over(10), over(290), over(210), over(130, 30), over(50, 32), over(330, 32), over(250, 32),
    key(4, { hip:[0,42], lean:-6, ht:-6, anT:[-4,86], anB:-1, w:170, reach:32, eye:1, arc:1 }),
    key(3, { hip:[4,40], lean:16, tw:1, anT:[24,70], w:100, reach:40, arc:1 }, { hit:[30,-96,56,40] }),
    key(4, { hip:[6,37], lean:24, tw:1, anT:[28,56], w:88, reach:47, arc:1 }, { hit:[40,-76,58,36] }),
    key(5, { hip:[7,35], lean:28, tw:1, anT:[30,35], w:54, reach:46, arc:1 }, { ev:'thud', pt:[78,-1] }),
    key(12, { hip:[5,37], lean:18, anT:[24,50], w:48, reach:40 }),
    key(8, { hip:[2,40], lean:10, anT:[18,48], w:30, reach:26 }),
    key(8, { hip:[0,41], lean:5, anT:[14,45], w:14, reach:18 }));

  // the sling: back and low, then up and out underhand; the coal leaves the censer at the top of it
  const sling = clip(
    key(6, { anT:[8,42], w:340 }),
    key(8, { hip:[-4,38], lean:-6, tw:-1, anT:[-14,34], w:300, reach:20 }),
    key(10, { hip:[-5,37], lean:-8, tw:-1, anT:[-16,32], w:316, reach:20, eye:1, coal:1 }),
    key(3, { hip:[0,38], lean:6, anT:[6,30], w:400, reach:22, coal:1, arc:-1 }),
    key(4, { hip:[4,40], lean:14, tw:1, anT:[22,58], w:495, reach:22, coal:1, arc:-1 }, { ev:'cast', pt:[40,-80] }),
    key(10, { hip:[4,40], lean:12, tw:1, anT:[21,59], w:510, reach:20 }),
    key(9, { hip:[1,41], lean:6, anT:[14,46], w:40, reach:18 }),
    key(6));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[-9,50], w:236, reach:18, eye:2, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[4,46], w:120 }), key(5, { lean:2, w:40 }));
  const heap = P({ heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], anT:undefined, afT:undefined, fn:[-18,3,-66], ff:[-29,2,-70], wn:null, hn:'open', floorW:[30,2,92], reach:12 });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[8,40], w:40 }), buckle:P({ hip:[0,23], lean:24, anT:[14,30], w:60 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[30,-8]],
  });
  const all = { idle, walk, lash, sling, hurt, death };
  // the smoke: three puffs left where the censer was one, two and three frames ago (the floor he has covered since
  // taken off), each risen and drifted for as long as it has hung there. Where it went too far in a frame to leave a
  // puff, it leaves the arc it flew: ash while he whirls it, the blow's own light on the frames that hurt.
  for (const an of Object.values(all)) {
    const fr = an.frames, n = fr.length, Z = rig.Z;
    const G0 = fr.map((q) => rig.solve(q.p)), at = G0.map((g, i) => { const l = (fr[i].p.reach + BODY) * Z; return [g.armN.hand[0] + g.wu[0] * l, g.armN.hand[1] + g.wu[1] * l]; });
    fr.forEach((q, i) => {
      const smk = []; let ticks = 0, gone = 0;
      for (let j = 1; j <= 3; j++) {
        const real = an.loop || i - j >= 0, k = real ? (i - j + n) % n : 0;
        ticks += real ? fr[k].dur : 9; gone += real ? (fr[k].adv || 0) * Z : 0;
        const t = Math.min(ticks, 34), o = [Math.round(at[k][0] - at[i][0] - gone + 2 + t * 0.14), Math.round(at[k][1] - at[i][1] - 5 - t * 0.4)];
        smk.push(Math.hypot(o[0], o[1] + 5 + t * 0.4) > 15 ? null : o);
      }
      q.p = { ...q.p, smk };
      if (i > 0 && q.p.wn !== null && fr[i - 1].p.wn !== null) {
        const a = [at[i - 1][0] - (fr[i - 1].adv || 0) * Z, at[i - 1][1]], b = at[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (d > 24 && q.p.arc) q.p.smear = { ...arcOf(G0[i].armN.hand, a, b, q.hit ? 9 : 7, q.hit ? 0.25 : 0.35, q.p.arc), ...(q.hit ? {} : { pal: [A[2], A[3], A[4], A[5]] }) };
      }
    });
  }
  return all;
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55, strip:['sim', 'smk', 'smear', 'arc'] });
export const censerknight = sealed(kind, RU, [M, G, V, I, A, RU, PHOBOS.leather, HERO.smear, Object.values(FG).flat()]);

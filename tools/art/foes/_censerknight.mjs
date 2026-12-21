// Censer Knight. Plate whitened like a chapel's stone, a helm raised into a mitre with purple lappets behind, a violet
// chasuble banded in gold, and a brass censer on a long chain whose smoke never stops: he whirls it over his mitre and
// lashes it out a long way, or slings it underhand so a burning coal of incense flies out at you in an arc.
import { plateRig, collapse, f, add, perp, clamp, local, ribbon, FG, ENV, HERO } from './_plate.mjs';
import { PHOBOS } from '../palette.mjs';
import { pen, sealed } from './_oathkit.mjs';

const M = ENV.marble.slice(1), G = FG.brass, V = PHOBOS.violet, I = ENV.iron, A = PHOBOS.ash, RU = PHOBOS.rune;
const helm = { at:[10,18], shear:.14, pal:{ b:G[3], B:G[5] }, g:[
  '........1.2...........',
  '.......12.34..........',
  '......123.345.........',
  '.....1234.3455........',
  '.....1234b4556........',
  '....12344b45566.......',
  '....12344b455666......',
  '...bbbbbbBbbbbbBB.....',
  '...123344555666665....',
  '..1223kkkkkkkeeEEk5...',
  '..12234455556kEk665...',
  '..12234455556kek6654..',
  '..12234455556kck654...',
  '..122344555566666654..',
  '...12233445556666654..',
  '...bbBbbbBbbbBbbbBb...',
  '....1223334444443.....',
  '.....11222333332......',
  '......1111222211......',
] };

// The censer swinging at the end of `reach` px of chain from the fist at h along u: iron links, a brass globe pierced
// round its belly where the coal shows through, a domed lid and a ring of a foot, and its smoke (fk turns it) going up.
function censer(L, h, u, p = {}) {
  const reach = p.reach ?? 16, fk = p.fk || 0, n = perp(u);
  for (let t = 1; t < reach; t += 1) {
    const q = add(h, u, t), x = Math.floor(q[0]), y = Math.floor(q[1]), ring = Math.floor(t / 2.5) % 2;
    L.px(x, y, ring ? I[4] : I[2]);
    if (ring) { const s = add(q, n, 1); L.px(Math.floor(s[0]), Math.floor(s[1]), I[1]); }
  }
  const c = add(h, u, reach + 5);
  // the smoke rises off it whichever way it swings, thinning as it goes
  if (!p.lying) for (let i = 0; i < 3; i++) {
    const r = [2.6, 3.4, 2.8][i], q = [c[0] - 2 - i * 3 + ((i + fk) % 2), c[1] - 7 - i * 5 - fk];
    local(L, q, [1, 0], [0, 1], 4, (a, b) => { const d = Math.hypot(a, b); if (d > r) return 0; return d < r - 1.2 && a > -0.5 && b < 0.4 ? A[i ? 4 : 5] : A[i > 1 ? 2 : 3]; });
  }
  local(L, c, [1, 0], [0, 1], 8, (a, b) => {
    const d = Math.hypot(a, b * 1.1);
    if (b > 4.4 && b < 6 && Math.abs(a) < 2.2) return G[2];
    if (d > 5.2) return 0;
    if (Math.abs(b) < 1 && d < 5) return Math.round(a + 6) % 3 === 0 ? (p.coal ? RU[4] : RU[3]) : G[1];
    const lit = -a * 0.55 + b * 0.75;
    return lit < -2.6 ? G[6] : lit < -0.8 ? G[5] : lit < 1.4 ? G[4] : lit < 3 ? G[3] : G[2];
  });
  const k = add(c, u, -5.4);
  L.rect(Math.round(k[0]) - 1, Math.round(k[1]) - 1, 2, 2, G[5]);
}

export const rig = plateRig({
  k:1.38, wide:1.6, armW:1.14, chest:1.18, pauldron:1.22, shN:-4, shF:4, neck:2,
  M, trim:G, pauldronTrim:G, mail:FG.black, helm, wlen:30,
  stand:{ hip:[0,41], lean:4, fn:[11,0,0], ff:[-10,0,0], anT:[14,44], afT:[16,52], w:8, reach:16 },
  springs:{ sway:['neck',.06,.24,.35,.28], hem:['hip',.06,.24,.4,.2] },
  weapon:(L, h, u, p) => censer(L, h, u, p),
  torso:({ u, v }) => (Math.abs(v - 1) < 0.5 && u > 8 && u < 15.5 ? G[5] : Math.abs(u - 12.6) < 0.5 && v > -1.4 && v < 3.4 ? G[4] : undefined),
  back(L, { T, g, p }) {
    if (p.heap) {
      const fl = (x, y) => T([x, -y]);
      L.poly([fl(-42, 0), fl(-36, 5), fl(-25, 7), fl(-15, 5), fl(-6, 8), fl(3, 5), fl(4, 0)], V[2]);
      L.poly([fl(-36, 0), fl(-28, 4), fl(-20, 2), fl(-11, 5), fl(-3, 2), fl(-1, 0)], V[1]);
      L.line(...fl(-42, 1), ...fl(-36, 5), G[4]);
      return;
    }
    const s = clamp(p.sway || 0, -5, 5), hem = -g.neck[1] - 12, { fill, line } = pen(L, T(g.neck)), x = -16 + s - (p.flare || 0);
    // the chasuble's back, a bell of violet to the knee, banded in gold
    fill(V[2], [-3, -2], [-11, 4], [x - 2, hem * 0.6], [x - 5, hem], [x + 6, hem + 2], [x + 15, hem + 1], [2, hem - 10], [4, 6]);
    fill(V[1], [-8, 5], [x - 1, hem * 0.62], [x - 3, hem - 1], [x + 3, hem], [x + 3, hem * 0.64]);
    fill(V[3], [-5, 6], [x + 7, hem * 0.55], [x + 11, hem - 2], [x + 9, hem * 0.5], [-1, 10]);
    line(V[4], -4, 8, x + 9, hem * 0.5);
    line(G[4], x - 5, hem, x + 6, hem + 2); line(G[5], x + 6, hem + 2, x + 15, hem + 1);
  },
  skirt(L, { T, g, p }) {
    if (p.heap) return;
    const sw = Math.round(p.hem || 0), { fill, line } = pen(L, T(g.hip)), x = sw;
    fill(V[2], [-8, -2], [7, 0], [x + 8, 24], [x - 8, 24]);
    fill(V[3], [-4, 0], [4, 1], [x + 4, 23], [x - 3, 23]);
    line(V[4], 6, 1, x + 7, 22);
    line(G[4], x - 8, 24, x + 8, 24);
    // the orphrey: a gold band down the front with a cross of it
    line(G[5], x - 1, 0, x - 1, 23); line(G[3], x, 1, x, 23); line(G[5], x - 5, 7, x + 3, 7);
  },
  crest(L, { head, p }) {
    // the mitre's lappets hang from its back and stream as he moves
    const s = clamp(p.sway || 0, -5, 5), a = [head.x + 4, head.y + 9];
    for (const [dx, l] of [[0, 15], [3, 12]]) ribbon(L, [[a[0] + dx, a[1]], [a[0] + dx - 2 - s * 0.6, a[1] + l * 0.55], [a[0] + dx - 4 - s, a[1] + l]], [2.2, 2.2, 2], (v) => (v < -0.4 ? V[4] : v > 0.4 ? V[2] : V[3]), { flat:true });
  },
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
    anT:[14 + Math.round(3 * Math.cos(i * Math.PI / 4)), 44], w:[-14,-6,4,14,20,14,4,-6][i],
  }, { adv:4 })) };

  // the lash: up over the mitre, round twice on a long chain, and out at the length of it
  const over = (w, r = 26) => key(3, { hip:[-1,42], lean:0, ht:-4, anT:[6,84], afT:[16,58], w, reach:r });
  const lash = clip(
    key(6, { anT:[12,54], w:150, reach:18 }),
    over(200), over(270), over(340), over(50), over(140, 30), over(220, 32), over(300, 32), over(20, 32),
    key(4, { hip:[0,42], lean:-6, ht:-6, anT:[2,86], w:150, reach:32, eye:1 }),
    key(3, { hip:[4,40], lean:16, tw:1, anT:[24,70], w:100, reach:40 }, { hit:[30,-96,56,40] }),
    key(4, { hip:[6,37], lean:24, tw:1, anT:[28,56], w:80, reach:48 }, { hit:[40,-76,58,36] }),
    key(5, { hip:[6,36], lean:24, tw:1, anT:[28,52], w:62, reach:46 }, { ev:'thud', pt:[78,-1] }),
    key(12, { hip:[5,37], lean:18, anT:[24,50], w:48, reach:40 }),
    key(8, { hip:[2,40], lean:10, anT:[18,48], w:30, reach:26 }),
    key(8, { hip:[0,41], lean:5, anT:[14,45], w:14, reach:18 }));

  // the sling: back and low, then up and out underhand; the coal leaves the censer at the top of it
  const sling = clip(
    key(6, { anT:[8,42], w:340 }),
    key(8, { hip:[-4,38], lean:-6, tw:-1, anT:[-14,34], w:300, reach:20 }),
    key(10, { hip:[-5,37], lean:-8, tw:-1, anT:[-16,32], w:316, reach:20, eye:1, coal:1 }),
    key(3, { hip:[0,38], lean:6, anT:[6,30], w:400, reach:22, coal:1 }),
    key(4, { hip:[4,40], lean:14, tw:1, anT:[22,52], w:470, reach:22, coal:1 }, { ev:'cast', pt:[40,-80] }),
    key(10, { hip:[4,40], lean:12, tw:1, anT:[22,56], w:500, reach:20 }),
    key(9, { hip:[1,41], lean:6, anT:[14,46], w:40, reach:18 }),
    key(6));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[-6,52], w:200, eye:2, flare:-6, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[4,46], w:120, flare:-3 }), key(5, { lean:2, w:40 }));
  const heap = P({ heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], anT:undefined, afT:undefined, fn:[-18,3,-66], ff:[-29,2,-70], wn:null, hn:'open', floorW:[30,2,92], reach:12 });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[8,40], w:40 }), buckle:P({ hip:[0,23], lean:24, anT:[14,30], w:60 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[30,-8]],
  });
  const all = { idle, walk, lash, sling, hurt, death };
  for (const an of Object.values(all)) an.frames.forEach((fr, i) => { fr.p = { ...fr.p, fk:i % 3 }; });
  return all;
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55 });
export const censerknight = sealed(kind, RU, [M, G, V, I, A, RU, HERO.smear, Object.values(FG).flat()]);

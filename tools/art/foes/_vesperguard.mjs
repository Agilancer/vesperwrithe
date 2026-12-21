// Vesperguard. A walking gate of the Iron Garrison. The far fist carries the
// ribbed pavise, leaving the near arm free to couch the lance across its face.
import { plateRig, collapse, FG, HERO, f, add, perp, dir, clamp, O, SM, ribbon } from './_plate.mjs';
import { INK } from '../palette.mjs';
import { forgeHelm, profile } from './_helmforge.mjs';

const S = FG.steel, M = FG.black, G = FG.brass, C = FG.teal, L = FG.linen;
// An armet: a tall roped comb of brass over the skull, a sparrow-beak visor thrust forward with its breaths, a gilt
// brow band over the sight, a rondel standing off the back of the neck, the bevor closing under the chin.
const helm = forgeHelm({ w: 23, rows: 22, at: [10, 21], shear: .16, pal: { k: INK, g: G[3], G: G[5], A: G[6], r: G[2] },
  edge: profile([[4,7,13],[5,5,15],[7,3,17],[9,2,18],[11,2,19],[13,2,21.5],[14,2.5,21],[16,3,19],[18,4,17],[20,5.5,14.5],[21,7,13]]),
  bulge: (y) => y < 9 ? (9 - y) / 6 : y > 17 ? -(y - 17) / 5 : 0,
  feat(x, y, q) {
    const cx = x + .5;
    // the comb: a fin over the skull, its top arched, twisted like a rope in two brasses
    if (cx > 4 && cx < 15.5 && y >= Math.round(.4 + 3.6 * ((cx - 10) / 5.6) ** 2) && (q.out ? y < 6 : y < 4 + Math.abs(cx - 10) * .2)) {
      if (y === Math.round(.4 + 3.6 * ((cx - 10) / 5.6) ** 2)) return cx > 9 ? 'A' : 'G';
      return (x + y) % 3 === 0 ? 'r' : cx > 10 ? 'G' : 'g';
    }
    // the rondel off the back of the neck: a gilt rim about a dark boss
    { const d = Math.hypot(cx - 2.2, y + .5 - 15.5); if (d < 3.1 && cx < 5) return d > 2.1 ? (cx > 2 ? 'G' : 'g') : d > 1 ? '2' : '4'; }
    if (q.out) return null;
    // the brow band, gilt over the sight
    if (y === 9 && cx > 8) return cx > 14 ? 'A' : 'G';
    // the sight: a dark slit, the oath burning in it
    if (y === 10 && cx > 8.5) return 'k';
    if (y === 11 && cx > 8.5) return cx < 10 ? 'k' : cx < 12 ? 'c' : cx < 16 ? 'e' : cx < 19 ? 'E' : 'e';
    if (y === 12 && cx > 9) return cx > 18 ? '6' : '2';
    // the breaths: three slots cut in the beak, each two pixels tall
    if ((y === 14 || y === 15) && [13.5, 16.5, 19.5].some((b) => Math.abs(cx - b) < .6) && cx < q.f - 1) return 'k';
    // the bevor's lames under the chin
    if ((y === 18 || y === 20) && cx > 6) return y === 18 ? '2' : '1';
    // two rivets at the visor's pivot
    if ((y === 12 || y === 13) && (x === 6 || x === 7)) return y === 12 ? '6' : '5';
    return null;
  } });

// Local axes are snapped only at raster time, including the shield as it falls.
function brush(layer, origin, u, v = perp(u)) {
  const at = (x, y = 0) => add(add(origin, u, x), v, y);
  const fill = (color, ...points) => layer.poly(points.map(q => at(...q)), color);
  const line = (color, x, y, a, b) => layer.line(...at(x, y), ...at(a, b), color);
  return { at, fill, line };
}
// Paint only where the finished figure left the frame empty: a smear trails behind its plate.
function behind(layer, F, paint) {
  const t = F.layer(); paint(t);
  for (let i = 0; i < t.d.length; i++) if (t.d[i] && !(F.img.d[i] >>> 24)) layer.d[i] = t.d[i];
}

// The lance pennon: an ivory swallowtail under the socket, hung from two points on
// the shaft. p.pen is where its tail has got to (screen px from the hoist).
function pennon(layer, at, p) {
  const t = p.pen || (p.lying ? [-12, 3] : [-4, 18]);
  const a = at(55, 1), b = at(64, 1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const to = (q, k, x = 0) => [q[0] + t[0] * k + x, q[1] + t[1] * k];
  // a teal swallowtail, gilt along its head and its tails, the gate of the order worked on it in brass
  layer.poly([a, b, to(b, .45, 1), to(b, 1), to(m, .62), to(a, .92), to(a, .45, -1)], C[2]);
  layer.poly([a, m, to(m, .62), to(a, .92), to(a, .45, -1)], C[3]);
  layer.line(...to(b, .45, 1), ...to(b, 1), G[4]);
  layer.line(...to(a, .45, -1), ...to(a, .92), G[5]);
  layer.poly([to(a, .14), to(b, .14), to(b, .34), to(a, .34)], G[3]);
  layer.line(...to(a, .14), ...to(b, .14), G[5]);
  layer.line(...to(m, .42), ...to(m, .58), G[4]);
}

function lance(layer, hand, u, p) {
  const { fill, line, at } = brush(layer, hand, u);
  pennon(layer, at, p);
  fill(M[1], [-32,0], [-27,-3], [63,-2], [70,0], [63,2], [-27,3]);
  line(G[4], -27,-1, 67,-1);
  if (!p.lying) {
    // the vamplate: a brass cone flaring back over the fist, lit along its upper flank, a dark lip at its mouth
    fill(G[2], [1,-2], [11,-7], [13,-7], [13,7], [11,7], [1,2]);
    fill(G[4], [1,-2], [11,-7], [12,-6], [12,0], [1,0]);
    line(G[6], 3,-3, 10,-6);
    line(M[1], 13,-7, 13,7);
    line(G[5], 12,-6, 12,-2);
  }
  line(G[2], -26,0, 66,0);
  line(G[5], -31,0, -26,-2);
  for (const t of [-24,-11,9,52,58]) {
    line(G[3], t,-2, t,2);
    line(G[6], t+1,-2, t+1,0);
  }
  // Bell guard and tapered fluted steel. Sockets flare into two hooked wings.
  for (const side of [-1,1]) {
    const y = side, lit = y < 0;
    fill(G[lit ? 5 : 3], [6,y*9], [9,y*9], [18,y*3], [26,0], [7,0]);
    fill(S[lit ? 5 : 3], [12,y*4], [23,y*3], [49,y], [16,0]);
    line(G[lit ? 6 : 4], 7,y*8, 16,y*3);
    fill(G[lit ? 5 : 3], [55,y*7], [63,y*5], [71,0], [61,y]);
    fill(S[lit ? 5 : 3], [62,0], [69,y*5], [78,y*3], [94,0]);
    line(S[lit ? 6 : 4], 69,y*5, 93,0);
  }
  line(M[2], 61,0, 85,0);
  line(O[3], 67,0, 78,0);
  fill(O[4], [64,0], [68,-2], [72,0], [68,2]);
  if (p.shine) {
    // The tell: a four-rayed star on the point, held through the whole brace.
    const [x, y] = at(90).map(Math.round);
    layer.line(x-9,y,x+9,y,O[3]); layer.line(x,y-11,x,y+11,O[3]);
    layer.line(x-6,y,x+6,y,O[4]); layer.line(x,y-7,x,y+7,O[4]);
    layer.line(x-3,y-3,x+3,y+3,O[3]); layer.line(x-3,y+3,x+3,y-3,O[3]);
    layer.poly([[x-2,y+.5],[x+.5,y-2],[x+3,y+.5],[x+.5,y+3]], L[4]);
  }
}

// The pavise, forged anew: a tall arched board with a keel down its face, its field teal, its rim brass and studded,
// a steel boss under the arch with the oath-stone in it, and the order's gate (a portcullis) worked in brass below.
const PAVISE = [[-17,-25], [-13,-31], [-5,-35], [5,-35], [12,-31], [15,-25], [15,26], [11,31], [1,35], [-12,31], [-17,26]];
function shieldBrush(layer, { T, g, p }) {
  const center = p.drop ? T([p.drop[0], -p.drop[1]]) : T(add(g.armF.hand, [6,0], 1));
  const down = dir(p.tilt || 0);
  return brush(layer, center, [down[1],-down[0]], down);
}
function shield(layer, ctx) {
  const { p } = ctx, { fill, line } = shieldBrush(layer, ctx);
  fill(M[1], ...PAVISE);
  // the board's thickness on its inner edge, lit along its crown
  fill(M[3], [-16,-24], [-12,-29], [-12,28], [-16,25]);
  fill(M[2], [-16,6], [-12,6], [-12,28], [-16,25]);
  line(M[5], -15,-25, -12,-29);
  // the brass rim
  fill(G[3], [-12,-29], [-5,-33], [5,-33], [11,-29], [14,-24], [14,25], [10,30], [1,33], [-11,29]);
  fill(G[2], [9,-28], [14,-24], [14,25], [10,30], [6,31]);
  line(G[6], -11,-29, -5,-32); line(G[5], -5,-32, 5,-32); line(G[4], 5,-32, 11,-28);
  // the field, bowed: the plane left of the keel in shade, the near plane lit
  fill(C[1], [-10,-26], [-4,-30], [1,-30], [1,29], [-9,26]);
  fill(C[3], [2,-30], [6,-30], [11,-26], [11,24], [8,28], [2,30]);
  fill(C[2], [-8,-24], [-4,-28], [0,-28], [0,27], [-8,25]);
  fill(C[4], [3,-27], [6,-27], [9,-24], [9,-6], [3,-6]);
  // the keel: a brass ridge down the middle, lit on its near side
  line(G[3], 0,-31, 0,31); line(G[5], 1,-31, 1,31); line(G[6], 1,-29, 1,-18);
  // studs round the rim, two pixels each, lit toward the light
  for (const [x,y] of [[-10,-24],[-10,-12],[-10,0],[-10,12],[-10,22],[12,-22],[12,-10],[12,2],[12,14],[8,27],[-6,28]]) { fill(G[6], [x,y], [x+1,y], [x+1,y+1], [x,y+1]); line(G[2], x,y+2, x+1,y+2); }
  // the boss under the arch, the oath-stone set in it
  fill(M[1], [-4,-19], [0,-23], [5,-19], [5,-12], [0,-8], [-4,-12]);
  fill(S[3], [-3,-19], [0,-22], [4,-19], [4,-12], [0,-9], [-3,-12]);
  fill(S[5], [0,-22], [4,-19], [4,-15], [0,-15]);
  line(S[6], 1,-21, 3,-19);
  fill(O[2], [-1,-17], [1,-19], [3,-17], [1,-14]);
  line(O[4], 1,-18, 1,-17);
  // the gate: two posts and a lintel arched over three bars, a crossbar, the points of the bars at its foot
  for (const x of [-7, 8]) { fill(G[2], [x,-3], [x+2,-3], [x+2,24], [x,24]); line(G[5], x+1,-3, x+1,24); }
  fill(G[3], [-8,-5], [-4,-8], [5,-8], [10,-5], [10,-2], [-8,-2]); line(G[6], -6,-7, 4,-7);
  for (const x of [-3, 1, 5]) { line(G[2], x+1,-2, x+1,20); line(G[4], x,-2, x,20); fill(G[4], [x-1,20], [x+1,20], [x,23]); }
  for (const y of [5, 13]) { line(G[2], -6,y+1, 8,y+1); line(G[5], -6,y, 8,y); }
  if (p.glint) {
    // the tell: the boss and the stone in it flare
    line(G[6], -7,-15, 9,-15); line(G[6], 1,-26, 1,-5);
    line(G[5], -3,-20, 5,-11); line(G[5], -3,-11, 5,-20);
    fill(L[4], [-1,-15], [1,-18], [3,-15], [1,-12]);
  }
}

// Sabatons broad enough to carry the harness: four lames over the instep, a long steel toe.
const SAB = {
  flat: { at: [3, 3], g: [
    '..3443.......',
    '.244551......',
    '.2344551.....',
    '.234455144...',
    '.2334451551..',
    '1223345145662',
  ] },
  tip: { at: [3, 2], g: [
    '..3443......',
    '.244551.....',
    '.2344551....',
    '.23445514...',
    '.123445155..',
    '...1234515..',
    '.....123456.',
    '.......1232.',
  ] },
  heel: { at: [3, 2], g: [
    '..3443.....5.',
    '.244551...56.',
    '.234455144561',
    '.23344515542.',
    '.1223345432..',
    '...12332.....',
  ] },
};

// The cloak and tabard once the oath lets go: no longer worn, they slide off the harness and pool behind it.
function pool(layer, { T, g }) {
  const { fill, line } = brush(layer, T([0,0]), [1,0], [0,1]);
  const hx = g.hip[0], top = Math.min(-10, g.hip[1]+1);
  fill(C[2], [-42,0], [-39,-4], [-27,-7], [hx-8,top], [hx+4,top+2], [10,-3], [14,0]);
  fill(C[3], [-38,-4], [-27,-7], [hx-8,top], [hx-3,top+1], [-16,-4], [-30,-2]);
  fill(C[1], [-24,0], [-14,-3], [hx-2,top+3], [4,-2], [8,0]);
  line(C[4], -26,-7, hx-8,top);
  line(G[5], -41,-1, -39,-4);
  line(G[5], -39,-4, -28,-7);
  line(G[3], -41,0, -30,-2);
}
// The crest: a long tail of teal horsehair from the top of the comb, arched back and falling to the shoulders, lit
// along its crown, its underside in shadow; sway lifts it.
function plume(layer, x, y, sw = 0) {
  const at = (a, b) => [x + a, y + b + sw * a / 30];
  const tone = (v) => v > .5 ? C[4] : v > -.05 ? C[3] : v > -.6 ? C[2] : C[1];
  ribbon(layer, [at(1,1), at(-6,-4), at(-14,-4), at(-21,1), at(-25,9), at(-26,18), at(-24,27)], [4,6.5,7.5,7,6,4.5,2], tone, { flat: true });
  for (const [i, w] of [[0,2.6],[1,2.2]]) ribbon(layer, [at(-20,4+i*3), at(-28-i*2,13+i*3), at(-29-i*3,22+i*3)], [w,w*.8,1.2], (v) => v > .2 ? C[3] : C[2], { flat: true });
  layer.line(...at(-3,-3), ...at(-13,-5), C[4]); layer.line(...at(-14,-5), ...at(-20,-1), C[4]);
}

export const rig = plateRig({selout:"ramp",hardSmear:true,fine:true,
  k: 1.4, wide: 1.64, armW: 1.22, chest: 1.2, pauldron: 1.3, shN: -4, shF: 4, rim: 5,
  pauldronTrim: G, trim: G, helm, neck: 2, M, mail: S, wlen: 94, sab: SAB,
  stand: { hip:[0,41], lean:4, fn:[11,0,0], ff:[-11,0,0], anT:[-6,43], afT:[23,39], w:115 },
  springs: { sway:['neck',.06,.24,.35,.28] },
  weapon: lance, overSep: INK,
  over(layer, ctx) { if (!ctx.p.raised) shield(layer, ctx); },
  back(layer, ctx) {
    const { T, g, p } = ctx;
    if (p.drop) return pool(layer, ctx);
    // a mantle of teal to the calves, in three falls of cloth from the shoulders, a gilt edge down its lead
    const { fill, line } = brush(layer, T(g.neck), [1,0], [0,1]);
    const end = -g.neck[1]-12, sw = clamp(p.sway || 0,-5,5) - (p.flare || 0), x = -24 + sw;
    fill(C[1], [-6,-3], [-14,8], [x-6,end+2], [x+6,end+5], [x+16,end+2], [4,6]);
    fill(C[2], [-9,4], [x-2,end+1], [x+5,end+4], [-3,14]);
    fill(C[3], [-4,2], [x+8,end+3], [x+13,end+1], [0,10]);
    line(C[0], -10,8, x+1,end);
    line(C[4], -3,4, x+10,end+1);
    line(G[4], x-6,end+2, x+6,end+5); line(G[3], x+6,end+5, x+16,end+2);
  },
  skirt(layer, { T, g, p }) {
    if (p.drop) return;
    // the tabard to the knee: teal, the order's chequer of teal and black round its hem, a brass edge
    const { fill, line } = brush(layer, T(g.hip), [1,0], [0,1]);
    const x = Math.round(p.sway || 0);
    fill(C[2], [-9,-1], [8,0], [x+9,25], [x-9,25]);
    fill(C[1], [-9,-1], [-6,0], [x-6,25], [x-9,25]);
    fill(C[3], [3,0], [8,0], [x+9,25], [x+5,25]);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const cx = x - 9 + i * 2, cy = 21 + j * 2; fill((i + j) % 2 ? M[1] : C[i > 5 ? 4 : 3], [cx,cy], [cx+2,cy], [cx+2,cy+2], [cx,cy+2]); }
    line(G[5], x-9,20, x+9,20); line(G[3], x-9,25, x+9,25);
    line(G[4], 8,0, x+9,20);
  },
  crest(layer, { head, p }) { plume(layer, head.x+8, head.y+2, clamp(p.sway || 0,-4,4)); },
  // The helm keeps its wings when it is struck off: they tumble with it and lie where it lies.
  looseCrest(layer, { at, key }) { plume(layer, at[0] + (key === 'air' ? 10 : 8), at[1] + (key === 'side' ? 9 : 2), key === 'air' ? -3 : 0); },
  // (the pauldron is the rig's own, fine: lames, a haute-piece and the gilt rim)
  front(layer, ctx) { if (ctx.p.raised) shield(layer, ctx); },
  // Motion, drawn last and never outlined: hard bands in the smear ramp, no dither.
  glow(layer, ctx) {
    const { F, T, g, p } = ctx;
    if (p.rush) {
      // The pavise leaves its own outline behind it, twice, and a white edge where it lands.
      // The pavise drags three hard wedges back off its crown, grip and foot, and lands with a white edge.
      const far = p.rush === 1 ? 1 : .5;
      behind(layer, F, t => {
        const { fill } = shieldBrush(t, ctx);
        for (const [y, len, h] of [[-25,30,3], [-12,22,2], [2,36,3], [15,24,2], [26,30,3]]) {
          fill(SM[1], [-17-len*far,y], [-17,y-h], [-17,y+h]);
          fill(SM[2], [-17-len*far*.55,y], [-17,y-h+1], [-17,y+h-1]);
        }
      });
      if (p.rush === 1) { const { line } = shieldBrush(layer, ctx); line(SM[3], 15,-25, 14,22); line(SM[3], 11,-27, 15,-26); }
    }
    if (p.dash) {
      // The charge: hard wedges stream back off his back at the pauldron, the belt and the knee, laid only where the
      // figure leaves the frame empty (p.dash 2: the shorter of the two lengths, so they flicker as he runs).
      const k = p.dash === 1 ? 1 : .7;
      behind(layer, F, t => {
        const { fill } = brush(t, T([0,0]), [1,0], [0,1]);
        for (const [x, h, len, w] of [[-8,74,30,3], [-12,50,40,4], [-10,26,26,3]]) {
          fill(SM[1], [x,-h-w], [x-len*k,-h], [x,-h+w]);
          fill(SM[2], [x,-h-w+1], [x-len*k*.55,-h], [x,-h+w-1]);
        }
      });
    }
    if (p.lunge) {
      // The blade's shoulders drag two tapering bands back down the shaft; the edge itself goes white.
      const { fill, line } = brush(layer, T(g.armN.hand), g.wu), far = p.lunge === 1 ? 27 : 44;
      for (const s of [-1,1]) {
        if (p.lunge === 1) fill(SM[0], [far-22,s*2], [far+4,s*3], [far+4,s*2]);
        fill(SM[1], [far,s*2], [56,s*5], [56,s*3]);
        fill(SM[2], [48,s*3], [69,s*6], [69,s*4]);
        if (p.lunge === 1) line(SM[3], 69,s*5, 93,0);
      }
      if (p.lunge === 1) { fill(SM[3], [84,-1], [96,0], [84,1]); line(SM[2], 60,-8, 82,-8); line(SM[2], 56,8, 76,8); }
    }
  }
});

const { P, stepFoot } = rig;
const key = (d, pose={}, more) => f(d, P(pose), more);
const clip = (...frames) => ({ loop:false, frames });
function thrustFrame(d, pose) {
  const p = P(pose), [tip, y] = rig.tipOf(p);
  return f(d, p, { hit:[10,Math.round(y)-5,Math.round(tip)-10,11] });
}
function clips() {
  // He breathes under the weight: the harness settles a pixel, the cloak and the pennon stir.
  const idle = { loop:true, frames:[
    key(15,{ sway:0, pen:[-4,18] }),
    key(11,{ hip:[0,40], anT:[-6,43], afT:[23,38], sway:1, pen:[-5,18] }),
    key(14,{ hip:[0,40], hy:1, eye:1, anT:[-6,43], afT:[23,39], sway:2, pen:[-6,17] }),
    key(12,{ afT:[23,40], sway:1, pen:[-5,18] })
  ] };
  const foot = i => stepFoot(i,{ adv:4, x0:8, lift:[3,7,4] });
  const walk = { loop:true, frames:Array.from({length:8}, (_,i) => key(7,{
    fn:foot(i), ff:foot(i+4), hip:[0,[40,41,42,41][i%4]], lean:7,
    anT:[-5+[2,1,0,-1,-2,-1,0,1][i], [43,44,45,44][i%4]], afT:[24,[40,39,40,41][i%4]], w:110,
    hy:[0,0,1,0][i%4], pen:[[-8,-9,-10,-9][i%4], [17,16,16,17][i%4]]
  }, { adv:4 })) };
  const brace = { hip:[-4,38], lean:-5, anT:[-18,39], afT:[17,41], w:90, tilt:5, pen:[4,18] };
  const coil = { hip:[-7,37], lean:-10, anT:[-26,40], afT:[19,42], w:90, tilt:7, ht:9, flare:-4 };
  const thrust = clip(
    key(7,{ anT:[-8,40], w:102, pen:[0,18] }), key(9,brace),
    key(17,{ ...coil, shine:1, eye:1, pen:[1,18] }),
    key(3,{ hip:[1,38], lean:13, anT:[4,39], afT:[17,42], w:90, flare:6, pen:[-14,8] }),
    thrustFrame(5,{ hip:[6,37], lean:29, tw:1, anT:[34,39], afT:[18,43], w:90, flare:14, lunge:1, eye:1, pen:[-20,3] }),
    thrustFrame(6,{ hip:[5,37], lean:26, tw:1, anT:[30,39], afT:[18,42], w:90, flare:11, lunge:2, pen:[-18,4] }),
    key(11,{ hip:[3,38], lean:20, anT:[14,39], afT:[19,40], w:91, flare:5, pen:[-9,14] }),
    key(8,{ lean:9, anT:[0,40], w:98, pen:[1,18] }), key(6,{ w:108, pen:[-1,18] })
  );
  const lock = { hip:[-3,39], lean:2, anT:[-13,39], afT:[17,40], w:112, tilt:6 };
  const raised = { ...lock, raised:1, hip:[-2,35], lean:13, ht:12, afT:[16,51], tilt:3, w:122 };
  const block = clip(key(5,raised), key(6,{ ...raised, afT:[15,50], glint:1, eye:1 }),
    key(5,{ ...raised, lean:7, afT:[18,45], tilt:1, w:118 }));
  const cock = { ...lock, hip:[-5,38], lean:-4, afT:[11,44], w:135, wBack:1, tilt:-10 };
  const bash = clip(
    key(7,{ ...lock, w:125 }), key(14,{ ...cock, eye:1, glint:1 }),
    key(3,{ ...cock, hip:[-3,39], lean:12, afT:[24,42], tilt:0 }),
    key(5,{ hip:[5,38], lean:24, afT:[37,40], anT:[-3,42], w:135, wBack:1, flare:9, rush:1, eye:1 },{ hit:[20,-67,37,54] }),
    key(5,{ lean:19, afT:[32,39], w:133, wBack:1, flare:5, rush:2 },{ hit:[20,-66,32,53] }),
    key(12,{ lean:9, afT:[26,39], w:124 })
  );
  // Struck: the helm snaps back, the pavise is knocked wide and the lance flies up out of line.
  const reel = P({ hip:[-5,38], lean:-17, ht:-16, anT:[-21,45], afT:[6,46], tilt:17, w:132, eye:2, flare:-7, pen:[9,15] });
  const hurt = clip(f(5,reel), key(6,{ ...lock, lean:-6, tilt:9, pen:[4,18] }), key(6,{ w:108 }));
  const heap = P({ wn:null, hip:[0,7], lean:83, an:[-65,19], af:[70,10], fn:[-18,3,-66], ff:[-29,2,-70],
    floorW:[7,5,90], floorBack:1, drop:[36,11], tilt:90 });
  const death = collapse({
    reel, stagger:P({ ...lock, hip:[0,33], w:95 }), buckle:P({ lean:22, hip:[0,23], afT:[26,34], tilt:21, anT:[-6,26], w:84 }),
    kneel:P({ ...heap, lean:35, hip:[0,16], drop:[34,27], tilt:49, helmOff:{x:8,h:52,k:'air'} }),
    sink:[{ ...heap, lean:58, hip:[0,13], drop:[37,20], tilt:72 },{ ...heap, lean:72, drop:[37,14] }], heap,
    helm:[[-9,31,'air'],[-24,9,'side'],[-34,0,'side'],[-37,4,'rest'],[-39,0,'rest']],
    wisp:[11,14], pts:[[0,-14],[29,-10]]
  });
  // The charge: he ducks his helm behind the pavise (it glints), then runs the gate at you, the shield dragging its
  // wedges back; he can be jumped, not met. He skids out of it, the lance still couched.
  const ram = { hip:[-4,37], lean:12, ht:12, anT:[-10,38], afT:[24,44], w:112, tilt:2 };
  const run6 = i => stepFoot(i,{ n:6, pl:3, adv:12, x0:18, lift:[6,9,6] });
  const charge = clip(
    key(8,{ ...ram, eye:1, pen:[-2,18] }),
    key(10,{ ...ram, hip:[-5,35], sq:.05, lean:18, hy:-6, afT:[28,50], glint:1, eye:1, pen:[-4,17] },{ ev:'tell' }),
    ...[0,1,2,3,4,5].map(i => key(4,{ ...ram, hip:[2,[38,41,39,38,41,39][i]], lean:24, afT:[36,50], fn:run6(i), ff:run6(i+3), dash:1+(i&1), flare:10, pen:[-20,6] },{ adv:12, hit:[24,-64,58,52], ...(i%3 ? {} : { ev:'step', pt:[4,-1] }) })),
    key(8,{ ...ram, hip:[3,36], lean:4, ht:2, afT:[26,42], fn:[17,0,-8], ff:[-12,0,0], dash:2, flare:6, pen:[-12,12] },{ adv:4 }),
    key(12,{ ...lock, lean:6, w:110, pen:[-3,18] })
  );
  // The skewer: for a man in the air close in, he sinks under the lance and drives it up into him.
  const sunk = { hip:[-4,35], sq:.07, lean:-6, anT:[-14,30], afT:[18,40], w:142, ht:-6 };
  const upFrame = (d, pose) => { const p = P(pose), g = rig.solve(p), a = add(g.armN.hand, g.wu, 20), b = add(g.armN.hand, g.wu, 72);
    const x0 = Math.min(a[0], b[0]) - 5, y0 = Math.min(a[1], b[1]) - 5;
    return f(d, p, { hit:[Math.round(x0), Math.round(y0), Math.round(Math.abs(b[0]-a[0]) + 10), Math.round(Math.abs(b[1]-a[1]) + 10)] }); };
  const skewer = clip(
    key(7,{ ...sunk, sq:.04, hip:[-3,37], pen:[2,18] }),
    key(8,{ ...sunk, shine:1, eye:1, pen:[3,18] }),
    key(3,{ hip:[0,40], lean:-10, anT:[2,48], afT:[18,42], w:150, pen:[0,16] }),
    upFrame(5,{ hip:[3,45], sq:-.04, lean:-14, anT:[12,64], afT:[16,44], w:152, lunge:1, eye:1, fn:[13,3,18], ff:[-10,0,0], flare:-6, pen:[-9,10] }),
    upFrame(6,{ hip:[3,44], lean:-12, anT:[11,62], afT:[16,44], w:152, lunge:2, fn:[13,2,12], ff:[-10,0,0], pen:[-8,12] }),
    key(10,{ hip:[1,40], lean:-4, anT:[0,46], w:130, pen:[-3,16] }),
    key(7,{ w:116, pen:[-4,18] })
  );
  return { idle, walk, thrust, bash, block, charge, skewer, hurt, death };
}

const knight = rig.air(rig.kindOf(clips), { tuck:.55 });
// As on the Vowblade, use master ink for the rig's mixed edge shades.
const tones = new Set([0, INK, ...Object.values(FG).flat(), ...Object.values(HERO).flat()]);
export const vesperguard = {
  ...knight,
  draw(p, o) {
    const frame = knight.draw(p, o), pixels = frame.img.d;
    for (let i=0; i<pixels.length; i++) if (!tones.has(pixels[i])) pixels[i] = INK;
    return frame;
  },
};

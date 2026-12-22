// Vesperguard. A walking gate of the Iron Garrison. The far fist carries the
// ribbed pavise, leaving the near arm free to couch the lance across its face.
import { plateRig, collapse, scaled, scaleNow, FG, HERO, f, add, perp, dir, clamp, O, SM, ribbon } from './_plate.mjs';
import { INK, PHOBOS } from '../palette.mjs';
import { forgeHelm, profile } from './_helmforge.mjs';
import { armiger } from './_armiger.mjs';

const S = FG.steel, M = FG.black, G = FG.brass, C = FG.teal, L = FG.linen;
// the mantle, the tabard and the crest are the order's teal (simulated: tools/art/foes/_drape.mjs)
const CLOAK = C;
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
  // (p.pen is hung by the rig's `swing` below, in the pixels of the man as he is drawn; fallen, it lies along the shaft)
  const z = scaleNow(), t = p.lying ? [-12 * z, 3 * z] : p.pen || [-4 * z, 18 * z];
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

// The war lance: a brass vamplate cone over the fist, then the shaft fluted in a spiral of brass and black, tapering
// all the way to a long four-sided bodkin of steel, a collar of brass at its socket.
function lance(layer, hand, u, p) {
  const { fill, line, at } = brush(layer, hand, u);
  pennon(layer, at, p);
  // the butt, a brass cap, and the shaft behind the fist
  fill(M[1], [-32,0], [-29,-3], [0,-3], [0,3], [-29,3]);
  line(M[4], -29,-2, 0,-2);
  fill(G[3], [-33,0], [-30,-3], [-27,-3], [-27,3], [-30,3]); line(G[6], -32,-1, -28,-2);
  // the fluted shaft, thick at the vamplate and thinning to the head: lit flank, shadow flank, the spiral over both
  const hw = (x) => 3.4 - (x - 12) / 56 * 2;
  fill(M[1], [12,-hw(12)], [68,-hw(68)], [68,hw(68)], [12,hw(12)]);
  fill(M[3], [12,-hw(12)], [68,-hw(68)], [68,0], [12,0]);
  line(M[5], 12,-hw(12)+.4, 68,-hw(68)+.4);
  for (let x = 14; x < 66; x += 6) { fill(G[3], [x,-hw(x)], [x+2,-hw(x+2)], [x+5,hw(x+5)], [x+3,hw(x+3)]); line(G[5], x,-hw(x)+.5, x+2,-hw(x+2)+.5); }
  if (!p.lying) {
    // the vamplate: a broad brass cone flaring back over the fist, lit along its upper flank, its rim dark
    fill(G[2], [-1,-2], [2,-8], [5,-9], [15,-3], [15,3], [5,9], [2,8], [-1,2]);
    fill(G[4], [-1,-2], [2,-8], [5,-9], [15,-3], [15,0], [-1,0]);
    line(G[6], 3,-8, 13,-3);
    line(M[1], 2,-8, 2,8);
    line(G[5], 0,-2, 0,2);
  }
  // the collar at the socket, then the bodkin: four faces to a needle point, its spine catching the light
  fill(G[3], [67,-4], [71,-4], [71,4], [67,4]); line(G[6], 68,-3, 70,-3); line(G[2], 68,3, 70,3);
  fill(S[2], [71,-3], [94,0], [71,3]);
  fill(S[4], [71,-3], [94,0], [71,0]);
  line(S[6], 72,-2, 92,0);
  line(S[1], 72,2, 92,0);
  line(O[3], 74,0, 84,0);
  if (p.shine) {
    // The tell: a four-rayed star on the point, held through the whole brace.
    const [x, y] = at(90).map(Math.round);
    layer.line(x-9,y,x+9,y,O[3]); layer.line(x,y-11,x,y+11,O[3]);
    layer.line(x-6,y,x+6,y,O[4]); layer.line(x,y-7,x,y+7,O[4]);
    layer.line(x-3,y-3,x+3,y+3,O[3]); layer.line(x-3,y+3,x+3,y-3,O[3]);
    layer.poly([[x-2,y+.5],[x+.5,y-2],[x+3,y+.5],[x+.5,y+3]], L[4]);
  }
}

// The pavise: a tall flat-topped board of dark planks bound in iron, a notch cut in its crown for the lance to rest in,
// a raised ridge down its middle, its foot squared and shod with two short spikes to bite the floor; the order's gate
// (a portcullis) in teal across the ridge, the oath-stone in a steel boss above it.
const UP = -5, TURN = process.env.GRIP === '1' ? 1 : 0.74;
function shieldBrush(layer, { T, g, p }) {
  const z = scaleNow(), center = p.drop ? T([p.drop[0] * z, -p.drop[1] * z]) : T(add(g.armF.hand, [TURN < 1 ? 11 : 6,UP], 1));
  const down = dir(p.tilt || 0);
  // turned to the man he faces: the board drawn to three quarters of its width, held out ahead of the fist
  return brush(layer, center, [down[1] * TURN,-down[0] * TURN], down);
}
function shield(layer, ctx) {
  const { p } = ctx, { fill, line } = shieldBrush(layer, ctx);
  // the spikes at the foot, then the board
  for (const x of [-12, 11]) { fill(S[2], [x-2,25], [x+2,25], [x,32]); line(S[5], x,25, x,30); }
  fill(M[1], [-17,-30], [-13,-36], [6,-36], [7,-33], [9,-31], [12,-30], [16,-30], [16,27], [-17,27]);
  // the board's thickness on its inner edge
  fill(M[3], [-16,-29], [-13,-34], [-13,26], [-16,26]);
  line(M[5], -16,-29, -13,-34);
  // the planks: the far half in shade, the near half lit, the seams between them
  fill(M[2], [-12,-34], [-1,-34], [-1,25], [-12,25]);
  fill(M[4], [4,-34], [6,-34], [7,-31], [9,-29], [14,-28], [14,25], [4,25]);
  fill(M[5], [9,-28], [14,-28], [14,-10], [10,-10]);
  for (const x of [-7, 9]) line(x < 0 ? M[1] : M[3], x,-33, x,24);
  // the ridge down the middle: lit on its near flank, a brass line along its crest
  fill(M[3], [-1,-34], [1,-34], [1,25], [-1,25]);
  fill(M[5], [2,-34], [4,-34], [4,25], [2,25]);
  line(G[4], 1,-34, 1,25);
  // iron bands across the crown and the foot, riveted
  for (const [y0, y1] of [[-27,-24], [19,22]]) {
    fill(S[2], [-13,y0], [14,y0], [14,y1], [-13,y1]); line(S[5], -13,y0, 14,y0);
    for (const x of [-10,-4,6,12]) { fill(S[6], [x,y0+1], [x+1,y0+1], [x+1,y0+2], [x,y0+2]); }
  }
  // the notch's lips, worn bright by the lance
  line(S[5], 6,-35, 8,-32); line(S[6], 9,-31, 15,-30);
  // the gate across the ridge: two posts and an arched lintel over four bars, two crossbars, points at its foot
  for (const x of [-9, 10]) { fill(C[1], [x,-7], [x+2,-7], [x+2,15], [x,15]); line(C[3], x+1,-7, x+1,15); }
  fill(C[2], [-10,-9], [-5,-12], [6,-12], [12,-9], [12,-6], [-10,-6]); line(C[4], -7,-11, 5,-11);
  for (const x of [-5, -1, 3, 7]) { line(C[1], x+1,-6, x+1,12); line(C[3], x,-6, x,12); fill(C[3], [x-1,12], [x+1,12], [x,15]); }
  for (const y of [0, 7]) { line(C[1], -8,y+1, 10,y+1); line(C[4], -8,y, 10,y); }
  // the boss above the gate, the oath-stone set in it
  fill(M[1], [-4,-23], [1,-27], [6,-23], [6,-16], [1,-12], [-4,-16]);
  fill(S[3], [-3,-23], [1,-26], [5,-23], [5,-16], [1,-13], [-3,-16]);
  fill(S[5], [1,-26], [5,-23], [5,-19], [1,-19]);
  line(S[6], 2,-25, 4,-23);
  fill(O[2], [-1,-20], [1,-22], [3,-20], [1,-17]);
  line(O[4], 1,-21, 1,-20);
  if (p.glint === 2) {
    // the bash's tell: a hard flash runs along the iron band at the pavise's foot, the edge he will drive into you
    line(G[6], -6,20, 14,20); line(G[5], -9,21, 17,21);
    line(L[4], 12,15, 12,25); line(L[4], 8,20, 16,20); line(G[6], 10,18, 14,22); line(G[6], 10,22, 14,18);
  } else if (p.glint) {
    // the guard's tell: the boss and the stone in it flare
    line(G[6], -7,-19, 9,-19); line(G[6], 1,-30, 1,-9);
    line(G[5], -3,-24, 5,-15); line(G[5], -3,-15, 5,-24);
    fill(L[4], [-1,-19], [1,-22], [3,-19], [1,-16]);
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
  const z = scaleNow(), hx = g.hip[0] / z, top = Math.min(-10, (g.hip[1]+1) / z);
  fill(CLOAK[2], [-42,0], [-39,-4], [-27,-7], [hx-8,top], [hx+4,top+2], [10,-3], [14,0]);
  fill(CLOAK[3], [-38,-4], [-27,-7], [hx-8,top], [hx-3,top+1], [-16,-4], [-30,-2]);
  fill(CLOAK[1], [-24,0], [-14,-3], [hx-2,top+3], [4,-2], [8,0]);
  line(CLOAK[4], -26,-7, hx-8,top);
  line(G[5], -41,-1, -39,-4);
  line(G[5], -39,-4, -28,-7);
  line(G[3], -41,0, -30,-2);
}
// The crest on a helm struck off (worn, it is the armiger's simulated plume): the same teal feather gone limp, arched
// back off its brass holder and drooping, lit along its crown, its underside in shadow; sw lifts it.
function plume(layer, x, y, sw = 0) {
  const at = (a, b) => [x + a, y + b + sw * a / 30];
  ribbon(layer, [at(1,1), at(-4,-5), at(-11,-8), at(-18,-6), at(-23,0), at(-25,8)], [3,6,8,8,6,3],
    (v) => v > .55 ? C[4] : v > .1 ? C[3] : v > -.55 ? C[2] : C[v > -.8 ? 1 : 0], { flat: true });
  const [hx, hy] = at(1,1).map(Math.round);
  layer.rect(hx-1, hy-1, 3, 3, G[4]); layer.rect(hx, hy-1, 2, 1, G[6]);
}

export const rig = plateRig({selout:"ramp",hardSmear:true,fine:true,
  k: 1.4, wide: 1.64, armW: 1.22, chest: 1.2, pauldron: 1.3, shN: -4, shF: 4, rim: 5,
  pauldronTrim: G, trim: G, helm, neck: 2, M, mail: S, wlen: 94, sab: SAB,
  stand: { hip:[0,41], lean:4, fn:[11,0,0], ff:[-11,0,0], anT:[-6,43], afT:[23,39], w:115 },
  springs: { sway:['neck',.06,.24,.35,.28] },
  weapon: lance, overSep: INK,
  over(layer, ctx) { if (!ctx.p.raised) shield(layer, ctx); },
  // the pennon has weight (tools/art/foes/_drape.mjs): a short chain hung from its hoist under the socket and carried
  // through every clip as the lance really moves, so it hangs at the order, streams in the charge and swings past after
  swing: [{ len: 17, drag: 0.9, anchor: (g, p, Rg) => { const d = 59.5 * Rg.Z; return [g.armN.hand[0] + g.wu[0] * d, g.armN.hand[1] + g.wu[1] * d]; },
    out: (d) => ({ pen: [Math.round(d[0]), Math.round(d[1])] }) }],
  // (the mantle, the tabard and the crest are the armiger's, simulated; what is left of the old cloth is the pool it
  // makes on the flags once the oath lets go)
  back(layer, ctx) { if (ctx.p.drop) pool(layer, ctx); },
  // The helm keeps its wings when it is struck off: they tumble with it and lie where it lies.
  looseCrest(layer, { at, key }) { plume(layer, at[0] + (key === 'air' ? 10 : 8), at[1] + (key === 'side' ? 9 : 2), key === 'air' ? -3 : 0); },
  // (the pauldron is the rig's own, fine: lames, a haute-piece and the gilt rim)
  front(layer, ctx) { if (ctx.p.raised) shield(layer, ctx); },
  // Motion, drawn last and never outlined: hard bands in the smear ramp, no dither.
  glow(layer, ctx) { scaled(ctx.R.Z, () => motion(layer, ctx)); },
  ...armiger({ id:'vesperguard', Z:1.1, M, legLift:1, trim:G, cloth:CLOAK, chest:1.08, pauld:{ k:'haute', s:1.1 },
    plume:{ ramp:C, n:9, seg:2.4, w:[3,5,4.6,2.6] }, cape:{ ramp:CLOAK, len:40, w:17, n:7, hem:G }, tabard:{ ramp:CLOAK, len:17, w:9, hem:G },
    drop:[] })
});
// (the rig lays `glow` on after the outline pass at the size of the pixels: it is given the man's scale here)
function motion(layer, ctx) {
    const { F, T, g, p } = ctx;
    if (p.rush) {
      // The pavise leaves its own outline behind it, twice, and a white edge where it lands.
      // The pavise drags three hard wedges back off its crown, grip and foot, and lands with a white edge.
      const far = p.rush === 1 ? 1 : .5;
      behind(layer, F, t => {
        const { fill } = shieldBrush(t, ctx);
        for (const [y, len, h] of [[-28,30,3], [-15,22,2], [-1,36,3], [12,24,2], [24,30,3]]) {
          fill(SM[1], [-17-len*far,y], [-17,y-h], [-17,y+h]);
          fill(SM[2], [-17-len*far*.55,y], [-17,y-h+1], [-17,y+h-1]);
        }
      });
      if (p.rush === 1) { const { line } = shieldBrush(layer, ctx); line(SM[3], 16,-31, 16,26); line(SM[3], 12,-35, 16,-32); }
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

const { P, stepFoot } = rig;
const key = (d, pose={}, more) => f(d, P(pose), more);
const clip = (...frames) => ({ loop:false, frames });
function thrustFrame(d, pose) {
  // (the box is written in the clips' own numbers: the rig grows it with him)
  const p = P(pose), [tip, y] = rig.tipOf(p).map((v) => v / rig.Z);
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
    key(7,{ ...lock, w:125 }), key(14,{ ...cock, eye:1, glint:2 }),
    key(3,{ ...cock, hip:[-3,39], lean:12, afT:[24,42], tilt:0 }),
    key(5,{ hip:[5,38], lean:24, afT:[37,40], anT:[-3,42], w:135, wBack:1, flare:9, rush:1, eye:1 },{ hit:[20+REACH,-72,37,59] }),
    key(5,{ lean:19, afT:[32,39], w:133, wBack:1, flare:5, rush:2 },{ hit:[20+REACH,-71,32,58] }),
    key(12,{ lean:9, afT:[26,39], w:124 })
  );
  // Struck: the helm snaps back, the pavise is knocked wide and the lance flies up out of line.
  const reel = P({ hip:[-5,38], lean:-17, ht:-16, anT:[-21,45], afT:[6,46], tilt:17, w:132, eye:2, flare:-7, pen:[9,15] });
  const hurt = clip(f(5,reel), key(6,{ ...lock, lean:-6, tilt:9, pen:[4,18] }), key(6,{ w:108 }));
  const heap = P({ wn:null, pz:.85, hip:[0,7], lean:83, an:[-65,19], af:[70,10], fn:[-18,3,-66], ff:[-29,2,-70],
    floorW:[7,5,90], floorBack:1, drop:[36,11], tilt:90 });
  const death = collapse({
    reel, stagger:P({ ...lock, hip:[0,33], w:95 }), buckle:P({ lean:22, hip:[0,23], afT:[26,34], tilt:21, anT:[-6,26], w:84 }),
    kneel:P({ ...heap, lean:35, hip:[0,16], drop:[34,27], tilt:49, helmOff:{x:8,h:52,k:'air'} }),
    sink:[{ ...heap, lean:58, hip:[0,13], drop:[37,20], tilt:72 },{ ...heap, lean:72, drop:[37,14] }], heap,
    helm:[[-9,31,'air'],[-24,9,'side'],[-34,0,'side'],[-37,4,'rest'],[-39,0,'rest']],
    wisp:[11,14], pts:[[0,-14],[29,-10]]
  });
  // The charge: he ducks his helm behind the pavise (the lance's point glints over it), then runs the gate at you, the shield dragging its
  // wedges back; he can be jumped, not met. He skids out of it, the lance still couched.
  const ram = { hip:[-4,37], lean:12, ht:12, anT:[-10,38], afT:[24,44], w:112, tilt:2 };
  const run6 = i => stepFoot(i,{ n:6, pl:3, adv:12, x0:18, lift:[6,9,6] });
  // the charge's box: the pavise's, grown to hold the couched lance out to its point
  const ZR = rig.Z, along = (g, t) => add(g.armN.hand, g.wu, t * ZR).map((v) => v / ZR);   // a place on the lance, in the clips' own numbers
  const couched = (pose, box) => { const g = rig.solve(P(pose)), a = along(g, 40), b = along(g, 94);
    const x0 = Math.min(box[0], a[0], b[0]), y0 = Math.min(box[1], a[1] - 3, b[1] - 3), x1 = Math.max(box[0] + box[2], a[0], b[0]), y1 = Math.max(box[1] + box[3], a[1] + 3, b[1] + 3);
    return [Math.round(x0), Math.round(y0), Math.round(x1 - x0), Math.round(y1 - y0)]; };
  const charge = clip(
    key(8,{ ...ram, eye:1, pen:[-2,18] }),
    key(10,{ ...ram, hip:[-5,35], sq:.05, lean:18, hy:-6, afT:[28,50], shine:1, eye:1, pen:[-4,17] },{ ev:'tell' }),
    ...[0,1,2,3,4,5].map(i => { const q = { ...ram, hip:[2,[38,41,39,38,41,39][i]], lean:24, afT:[36,50], fn:run6(i), ff:run6(i+3), dash:1+(i&1), flare:10, pen:[-20,6] };
      return key(4,q,{ adv:12, hit:couched(q,[24,-69,58,57]), ...(i%3 ? {} : { ev:'step', pt:[4,-1] }) }); }),
    key(8,{ ...ram, hip:[3,36], lean:4, ht:2, afT:[26,42], fn:[17,0,-8], ff:[-12,0,0], dash:2, flare:6, pen:[-12,12] },{ adv:4 }),
    key(12,{ ...lock, lean:6, w:110, pen:[-3,18] })
  );
  // The skewer: for a man in the air close in, he sinks under the lance and drives it up into him.
  const sunk = { hip:[-4,35], sq:.07, lean:-6, anT:[-14,30], afT:[18,40], w:142, ht:-6 };
  const upFrame = (d, pose) => { const p = P(pose), g = rig.solve(p), a = along(g, 20), b = along(g, 90);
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

// the shield arm held out from the body: every pose that carries the shield has its far fist set that much further forward
const held = (A, dx, on) => { for (const an of Object.values(A)) an.frames = an.frames.map((fr) => (fr.p.afT && fr.p.afT[0] > 0 && on(fr.p) ? { ...fr, p: { ...fr.p, afT: [fr.p.afT[0] + dx, fr.p.afT[1]] } } : fr)); return A; };
const REACH = process.env.GRIP === '1' ? 0 : 5;
const knight = rig.air(rig.kindOf(() => held(clips(), REACH, (p) => !p.drop)), { tuck:.55 });
// As on the Vowblade, use master ink for the rig's mixed edge shades.
const tones = new Set([0, INK, ...Object.values(FG).flat(), ...Object.values(HERO).flat(), ...PHOBOS.leather]);
export const vesperguard = {
  ...knight,
  draw(p, o) {
    const frame = knight.draw(p, o), pixels = frame.img.d;
    for (let i=0; i<pixels.length; i++) if (!tones.has(pixels[i])) pixels[i] = INK;
    return frame;
  },
};

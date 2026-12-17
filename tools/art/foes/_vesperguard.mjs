// Vesperguard. A walking gate of the Iron Garrison. The far fist carries the
// ribbed pavise, leaving the near arm free to couch the lance across its face.
import { plateRig, collapse, FG, HERO, f, add, perp, dir, clamp, O } from './_plate.mjs';
import { INK } from '../palette.mjs';

const S = FG.steel, M = FG.black, G = FG.brass, C = FG.teal, L = FG.linen;
const helm = { at: [10, 19], shear: .16, pal: { k: INK, g: G[3], G: G[5], A: G[6] }, g: [
  '.........A...........',
  '.......4GA3..........',
  '.....456GA543........',
  '....4654Gg44332......',
  '...45433Gg332233.....',
  '..345332Gg32223332...',
  '..24532gGg233445543..',
  '..24gGAAGGGGGggggggg.',
  '..13g32kGgkkkkkkkkkk.',
  '..13G21kGgceeeEEeek..',
  '..12G332Gg345665432..',
  '...2g432Gg34343432...',
  '...12433Gg23232321...',
  '....1243Gg2323232....',
  '.....134Gg343432.....',
  '......23Gg33332......',
  '.......2Gg2332.......',
  '........gGg32........',
  '.........gg2.........',
] };

// Local axes are snapped only at raster time, including the shield as it falls.
function brush(layer, origin, u, v = perp(u)) {
  const at = (x, y = 0) => add(add(origin, u, x), v, y);
  const fill = (color, ...points) => layer.poly(points.map(q => at(...q)), color);
  const line = (color, x, y, a, b) => layer.line(...at(x, y), ...at(a, b), color);
  return { at, fill, line };
}

function lance(layer, hand, u, p) {
  const { fill, line, at } = brush(layer, hand, u);
  fill(M[1], [-32,0], [-27,-3], [63,-2], [70,0], [63,2], [-27,3]);
  line(G[4], -27,-1, 67,-1);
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
    const tip = at(90);
    layer.line(tip[0]-5,tip[1],tip[0]+5,tip[1],O[4]);
    layer.line(tip[0],tip[1]-7,tip[0],tip[1]+7,O[3]);
  }
}

function shield(layer, { T, g, p }) {
  const center = p.drop ? T([p.drop[0], -p.drop[1]]) : T(add(g.armF.hand, [6,0], 1));
  const down = dir(p.tilt || 0);
  const { fill, line } = brush(layer, center, [down[1],-down[0]], down);
  if (p.rush) {
    line(G[5], -32,-16, -13,-16);
    line(G[3], -24,-14, -13,-14);
    line(G[4], -29,17, -14,17);
  }
  // Arched crown, rolled brass rim and deep return on the inside edge.
  fill(M[1], [-17,-24], [-10,-26], [2,-34], [10,-27], [15,-26], [14,23],
    [10,30], [3,34], [-12,30], [-17,24]);
  fill(M[4], [-16,-23], [-11,-24], [-11,28], [-15,23]);
  line(S[5], -16,-22, -16,11);
  fill(G[3], [-12,-25], [2,-33], [14,-25], [13,23], [4,33], [-11,27]);
  fill(C[1], [-10,-23], [2,-30], [12,-24], [11,22], [4,30], [-9,25]);
  fill(C[2], [-9,-22], [2,-28], [4,28], [-8,24]);
  line(G[6], -12,-25, 2,-33);
  line(G[5], -12,-24, -11,21);
  line(G[4], 2,-32, 13,-25);
  // A lancet window with a suspended star, mirrored tracery and a lower finial.
  for (const s of [-1,1]) {
    const x = 2+s*8, gold = s < 0 ? G[5] : G[4];
    line(gold, x,-12, 2,-25);
    line(C[4], x,-10, 2,-21);
    line(gold, x,-12, x,14);
    line(gold, x,14, 4,25);
    line(G[3], 2,-3, x,-12);
    line(G[3], 3,9, x,3);
    fill(gold, [2,-13], [2+s*4,-6], [2,9], [2+s,-5]);
    for (const y of [-22,20]) line(G[6], x,y, x+1,y+1);
  }
  fill(G[5], [2,-19], [4,-7], [11,-4], [5,-2], [3,20], [1,-2], [-7,-4], [1,-7]);
  fill(M[1], [2,-12], [7,-4], [2,4], [-3,-4]);
  fill(O[2], [2,-10], [5,-4], [2,2], [-1,-4]);
  line(O[4], 2,-8, 1,-4);
  line(G[6], 2,5, 3,16);
  line(G[5], -10,26, 4,32);
  if (p.glint) {
    line(G[6], 8,-19, 20,-19);
    line(G[5], 14,-26, 14,-12);
    fill(L[4], [11,-19], [14,-22], [17,-19], [14,-16]);
  }
}

const rig = plateRig({
  k: 1.4, wide: 1.64, armW: 1.22, chest: 1.2, pauldron: 1.3, shN: -4, shF: 4,
  pauldronTrim: G, trim: G, helm, neck: 2, M, mail: S, wlen: 94,
  stand: { hip:[0,41], lean:4, fn:[11,0,0], ff:[-11,0,0], anT:[-6,43], afT:[23,39], w:115 },
  springs: { sway:['neck',.06,.24,.35,.28] },
  weapon: lance, overSep: INK,
  over(layer, ctx) { if (!ctx.p.raised) shield(layer, ctx); },
  back(layer, { T, g, p }) {
    if (p.drop) return;
    const { fill, line } = brush(layer, T(g.neck), [1,0], [0,1]);
    const end = -g.neck[1]-5, x = -30 + clamp(p.sway || 0,-5,5) - (p.flare || 0);
    fill(C[1], [-9,-2], [-17,15], [x,end], [-5,end-7], [3,5]);
    fill(C[3], [-11,4], [x+2,end-3], [x+8,end-8], [-7,14]);
    fill(C[2], [-6,11], [x+9,end-2], [-4,end-13], [1,19]);
    line(G[4], x+1,end-3, x+9,end-9);
    line(C[4], -12,6, x+4,end-15);
  },
  skirt(layer, { T, g, p }) {
    if (p.drop) return;
    const { fill, line } = brush(layer, T(g.hip), [1,0], [0,1]);
    const x = -5 + Math.round(p.sway || 0);
    fill(C[2], [-10,-1], [7,0], [x+7,24], [x,30], [x-7,24]);
    fill(C[3], [-6,1], [0,2], [x,27], [x-4,23]);
    line(G[5], -6,4, x-5,23);
    line(G[4], x-5,23, x,27);
    line(G[4], x,27, x+6,22);
  },
  crest(layer, { head }) {
    const { fill, line } = brush(layer, [head.x+6,head.y+8], [1,0], [0,1]);
    // Ivory pinions sweep back from a gold temple disc.
    for (let i=0; i<3; i++) {
      const x=-15-i*2, y=-20+i*7;
      fill(L[2], [1,2], [-7,1+i], [x,y], [x+7,y+6], [1,-4]);
      fill(L[4], [x,y], [x+9,y+8], [-3,i-2], [x+5,y+8]);
      line(L[1], x+4,y+7, -3,i+1);
    }
    fill(G[4], [-6,0], [-2,-5], [2,-1], [-1,5]);
    line(G[6], -5,0, -2,-4);
    line(O[3], -2,-2, -2,1);
  },
  front(layer, ctx) {
    const { T, g, p } = ctx;
    if (p.raised) shield(layer, ctx);
    const { fill, line } = brush(layer, T(g.shN), [1,0], [0,1]);
    for (let i=0; i<3; i++) {
      const y=i*3;
      fill(M[3], [-15,y-6], [-6,y-3], [4,y], [-4,y+3], [-12,y]);
      line(i ? G[4] : G[6], -15,y-6, -4,y+1);
      line(G[3], -4,y+1, 4,y);
    }
    fill(G[5], [-4,-2], [0,-8], [4,-2], [0,5]);
    line(O[1], 0,-6, 0,2);
    line(O[4], 0,-5, 0,-2);
  }
});

const { P, stepFoot } = rig;
const key = (d, pose={}, more) => f(d, P(pose), more);
const clip = (...frames) => ({ loop:false, frames });
function thrustFrame(d, pose) {
  const p = P(pose), [tip, y] = rig.tipOf(p);
  p.streak = { at:[tip-5,y-6], u:[1,0], len:44 };
  return f(d, p, { hit:[10,Math.round(y)-5,Math.round(tip)-10,11] });
}
function clips() {
  const idle = { loop:true, frames:[
    key(15), key(11,{ hy:1, anT:[-6,44] }), key(14,{ hy:1, eye:1, afT:[23,40] }), key(12,{ afT:[23,40] })
  ] };
  const foot = i => stepFoot(i,{ adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({length:8}, (_,i) => key(7,{
    fn:foot(i), ff:foot(i+4), hip:[0,[40,41,42,41][i%4]], lean:7,
    anT:[-5+[2,1,0,-1,-2,-1,0,1][i], [43,44,45,44][i%4]], afT:[24,40], w:110
  }, { adv:4 })) };
  const brace = { hip:[-4,38], lean:-5, anT:[-18,39], afT:[17,41], w:90, tilt:5 };
  const thrust = clip(
    key(7,{ anT:[-8,40], w:102 }), key(9,brace),
    key(17,{ ...brace, anT:[-21,39], shine:1, eye:1, ht:7 }),
    key(3,{ hip:[1,38], lean:13, anT:[4,39], afT:[17,42], w:90, flare:6 }),
    thrustFrame(5,{ hip:[6,37], lean:29, tw:1, anT:[34,39], afT:[18,43], w:90, flare:14 }),
    thrustFrame(6,{ hip:[5,37], lean:26, tw:1, anT:[30,39], afT:[18,42], w:90, flare:11 }),
    key(11,{ hip:[3,38], lean:20, anT:[14,39], afT:[19,40], w:91, flare:5 }),
    key(8,{ lean:9, anT:[0,40], w:98 }), key(6,{ w:108 })
  );
  const lock = { hip:[-3,39], lean:2, anT:[-13,39], afT:[17,40], w:112, tilt:6 };
  const raised = { ...lock, raised:1, hip:[-2,35], lean:13, ht:12, afT:[16,51], tilt:3, w:122 };
  const block = clip(key(5,raised), key(6,{ ...raised, afT:[15,50], glint:1, eye:1 }),
    key(5,{ ...raised, lean:7, afT:[18,45], tilt:1, w:118 }));
  const cock = { ...lock, afT:[13,43], w:135, wBack:1, tilt:-8 };
  const bash = clip(
    key(7,{ ...lock, w:125 }), key(14,{ ...cock, eye:1 }),
    key(3,{ ...cock, lean:12, afT:[24,42], tilt:0 }),
    key(5,{ hip:[5,38], lean:24, afT:[37,40], anT:[-3,42], w:135, wBack:1, flare:9, rush:1 },{ hit:[20,-67,37,54] }),
    key(5,{ lean:19, afT:[32,39], w:133, wBack:1 },{ hit:[20,-66,32,53] }),
    key(12,{ lean:9, afT:[26,39], w:124 })
  );
  const reel = P({ hip:[-4,38], lean:-15, ht:-14, anT:[-20,43], afT:[9,44], tilt:14, w:126, eye:2 });
  const hurt = clip(f(5,reel), key(6,{ ...lock, lean:-6, tilt:9 }), key(6,{ w:108 }));
  const heap = P({ wn:null, hip:[0,7], lean:83, an:[-65,19], af:[70,10], fn:[-18,3,-66], ff:[-29,2,-70],
    floorW:[7,5,90], floorBack:1, drop:[36,11], tilt:90 });
  const death = collapse({
    reel, stagger:P({ ...lock, hip:[0,33], w:95 }), buckle:P({ lean:22, hip:[0,23], afT:[26,34], tilt:21, anT:[-6,26], w:84 }),
    kneel:P({ ...heap, lean:35, hip:[0,16], drop:[34,27], tilt:49, helmOff:{x:8,h:52,k:'air'} }),
    sink:[{ ...heap, lean:58, hip:[0,13], drop:[37,20], tilt:72 },{ ...heap, lean:72, drop:[37,14] }], heap,
    helm:[[-9,31,'air'],[-24,9,'side'],[-34,0,'side'],[-37,4,'rest'],[-39,0,'rest']],
    wisp:[11,14], pts:[[0,-14],[29,-10]]
  });
  return { idle, walk, thrust, bash, block, hurt, death };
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

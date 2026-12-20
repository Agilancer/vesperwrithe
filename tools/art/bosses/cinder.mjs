import {bench} from './_relics.mjs';
// The Burnt Chandler, boss of the Cinder Quarter (src/bosses/cinder.js): the chandler who would not leave his shop
// when the quarter burned, and came out of the fire grown into his own tallow. A hunched giant of melted wax over a
// charred frame, a single wick burning in his crown, wielding the great iron dipping-ladle of the chandlery.
// The charred frame is the body (body anims); the tallow over it is its own layer (wax_<anim>) so that when it melts
// off at half his life only the black frame with its ember cracks goes on. His candle flames are drawn by the game
// (flare frames at the head anchor) so they can flare. Also: tallow globs, burning pools, embers, the chandlery's
// vats, racks of hung candles and shelves.
import { C, clamp, lerp, Img, frame, finish, pillowPoly, pillowShapes, seg, rib, glow,
  ikp, dir, add, rot, keyed, Pack, layered, ENV, PAL } from './_phobos.mjs';

const WAX = PAL.ARMS.ivory, CHAR = PAL.ARMS.ebony, IRON = ENV.iron, FL = ENV.flame, WOOD = ENV.wood, BRICK = ENV.hall, INK0 = C('#140d1f');
const W = 540, H = 411, OX = 204, OY = 399;
const L_TH = 66, L_SH = 62, A_UP = 52, A_FO = 48, POLE = 196;

// ---------------------------------------------------------------- the body
// hip, lean (deg forward), la: the ladle's angle (deg, 0 = straight out in front, 90 = down, -90 = up), lb: where the
// near hand grips it, fN / fF feet, head (tilt), jaw, melt (0..1: the tallow sliding off), glow (the bowl's heat)
const BASE = { hip: [0, -108], lean: 14, la: 18, lb: [40, -80], fN: [-20, 0], fF: [24, 0], liftN: 0, liftF: 0, head: 0, jaw: 0, melt: 0, glow: 0 };
const P = (o) => ({ ...BASE, ...o });
function skel(p) {
  const hip = [p.hip[0], p.hip[1] - 16], up = dir(180 - p.lean), fwd = [-up[1], up[0]];
  const neck = add(hip, up, 90), head = add(add(neck, up, 20), fwd, 20);
  const shN = add(add(neck, fwd, -26), up, -12), shF = add(add(neck, fwd, 26), up, -10);
  // The old resting angle buried the entire bowl below the floor.
  // Settle onto the lip, then raise it on the back swing.
  let g0 = [p.lb[0] + 6, p.lb[1] - 14];
  const limit=Math.asin(Math.min(1,Math.max(0,(-g0[1]-29)/194)))*180/Math.PI;
  const pitch=p.contactPitch ?? (p.la>90?Math.max(180-limit,p.la):Math.min(limit,p.la));
  const u = dir(90 - pitch);
  // Project the entire grip into the intersection of the two reach
  // circles. Moving only one hand here would stretch the iron shaft.
  for(let i=0;i<8;i++){
    g0=ikp(shN,g0,A_UP-1,A_FO).end;
    const far=ikp(shF,add(g0,u,34),A_UP-1,A_FO).end;
    g0=add(far,u,-34);
  }
  const g1=add(g0,u,34),bowl=add(g0,u,POLE-40),tail=add(g0,u,-40);
  const legN = ikp(add(hip, fwd, -10), [p.fN[0], p.fN[1] - 6 - p.liftN], L_TH, L_SH, -1), legF = ikp(add(hip, fwd, 12), [p.fF[0], p.fF[1] - 6 - p.liftF], L_TH, L_SH, -1);
  const armN = ikp(shN, g0, A_UP, A_FO, 1), armF = ikp(shF, g1, A_UP, A_FO, 1);
  return { hip, up, fwd, neck, head, shN, shF, u, g0, g1, bowl, tail, legN, legF, armN, armF };
}
// the charred frame: black, cracked, the cracks glowing
const cracks = (seed) => (x, y, c) => { const v = Math.sin(x * 0.31 + seed) + Math.sin(y * 0.23 - x * 0.11 + seed * 2); return Math.abs(v) < 0.09 ? FL[2] : Math.abs(v) < 0.2 ? FL[1] : c; };
function limb(L, a, b, c, w0, w1, w2, far) { const bb = far ? -0.18 : 0; seg(L, a, b, w0, w1, CHAR, bb); seg(L, b, c, w1, w2, CHAR, bb - 0.04);
 const t=Math.atan2(c[1]-b[1],c[0]-b[0])-Math.PI/2;
 const k=bench(L,b,t),w=w1*.39,h=Math.hypot(c[0]-b[0],c[1]-b[1]);
 k.line(IRON[3],-w,-2,-w+2,h*.55,-w+3,h-6);
 k.line(FL[2],w-1,3,1,h*.26,4,h*.42,-1,h*.58);
 for(let i of [4,9,h-9]){
  k.line(INK0,-w,i-2,0,i+1,w-1,i);
  k.line(far?IRON[2]:WAX[3],-w,i,0,i+3,w-1,i+2)
 }
 if(w0<34)k.jewel(0,1,4,FL);
 else {
  k.fill(CHAR[1],-15,-5,-6,-12,6,-11,15,-5,11,6,3,14,-7,11,-13,4);
  k.fill(CHAR[3],-14,-5,-6,-11,4,-10,-1,0,-9,6);
  k.line(IRON[3],-14,-4,-6,-10,2,-10);
  k.line(FL[1],-6,-5,-2,-2,2,-5,-1,4,4,10);
  k.line(FL[3],-1,0,1,-3)
 }
 if(w0>=34){
  const foot=bench(L,c);
  foot.fill(INK0,-10,-8,7,-8,10,-2,19,1,21,5,-10,5);
  foot.fill(CHAR[2],-8,-7,4,-7,9,-1,18,2,18,3,-8,3);
  foot.line(FL[2],-5,-4,4,-4,8,0,13,1);
  foot.line(IRON[3],-7,2,-3,0,2,2);
  foot.line(WAX[3],13,1,17,2)
 }
 }
function core(F, Q, s, p) {
  const far = (fn) => F.part((L) => fn(L), {});
  far((L) => limb(L, Q(s.shF), Q(s.armF.mid), Q(s.armF.end), 26, 21, 18, true));
  far((L) => limb(L, Q(add(s.hip, s.fwd, 12)), Q(s.legF.mid), Q(s.legF.end), 34, 25, 19, true));
  F.part((L) => limb(L, Q(add(s.hip, s.fwd, -10)), Q(s.legN.mid), Q(s.legN.end), 36, 27, 20, false), { sep: INK0 });
  // the trunk: a barrel of ribs, hunched
  F.part((L) => {
    const at = (b, a, c) => Q(add(add(b, s.fwd, a), s.up, c));
    pillowPoly(L, [at(s.neck, -36, 6), at(s.neck, 32, 2), at(s.hip, 38, 40), at(s.hip, 26, -6), at(s.hip, -28, -6), at(s.hip, -40, 40)], CHAR, { r: 16, bias: 0.08, fn: cracks(3) });
    furnace(bench(L,Q(s.neck),p.lean*Math.PI/180));
    deathMask(bench(L,Q(s.head),p.head*Math.PI/180),p.jaw,CHAR);
  }, { sep: INK0 });
  ladle(F, Q, s, p);
  F.part((L) => limb(L, Q(s.shN), Q(s.armN.mid), Q(s.armN.end), 28, 23, 19, false), { sep: INK0 });
  grip(F,Q,s);
}
function grip(F,Q,s) {
  F.part((L) => { for (const g of [s.g0, s.g1]) { const q = Q(g); pillowShapes(L, [[q[0], q[1], 9, 8]], CHAR, { r: 4, bias: 0.1 });
    const fingers=bench(L,q,Math.atan2(s.u[1],s.u[0]));
    for(let j=-2;j<2;j++){
      fingers.line(INK0,j*4,-6,j*4+2,0,j*4,6);
      fingers.line(IRON[3],j*4+1,-5,j*4+3,-1)
    }
  } }, { sep: INK0 });
}
// The ribs wrap from the far edge of the furnace into a broken sternum.
function furnace({fill,line}) {
  fill(CHAR[0],-19,11,12,0,31,13,33,40,26,66,11,78,-10,68,-23,34);
  fill(FL[0],-12,17,15,5,28,14,29,38,20,58,8,70,-6,57,-16,30);
  fill(FL[1],-8,39,3,13,5,23,16,9,14,25,21,19,24,40,10,60);
  fill(FL[3],0,36,10,21,10,34,17,28,15,43,8,52);
  fill(FL[4],6,38,11,32,12,38,8,43);
  for (let i=0;i<5;i++) {
    const y=10+i*12, x=-22+i*2, tip=16-i;
    fill(CHAR[1],x,y+2,x+11,y-4,tip,y+4,tip-4,y+9,x+7,y+5,x,y+11);
    fill(CHAR[3],x+2,y+2,x+11,y-3,tip-1,y+4,tip-8,y+5,x+10,y+2);
    line(CHAR[4],x+3,y+1,x+11,y-3,tip-3,y+3);
    line(FL[2],tip-12,y+5,tip-5,y+6,tip-3,y+5);
    fill(CHAR[2],tip+3,y+5,28,y-3,32,y,29,y+6,tip+6,y+9);
    line(CHAR[4],tip+4,y+5,28,y-2,31,y);
    line(FL[1],tip+5,y+7,29,y+3);
  }
  line(FL[1],-26,54,-21,65,-9,69,-7,81,11,85,6,93);
  line(FL[3],-17,67,-9,69,-8,75);
}

// Forge the ladle around its original impact point. The rim and pouring
// lip rotate with the shaft, and the tallow lights up on the backswing.
function ladle(F, Q, s, p) {
  F.part(L=>{
    rib(L,[Q(s.tail),Q(s.bowl)],[8,8],IRON,.05,{flat:true});
    const {fill,line,dot}=bench(L,Q(add(s.bowl,s.u,18)),Math.atan2(s.u[1],s.u[0]));
    const [ink,dark,steel,blue,lit,silver]=IRON;
    for(const x of [-210,-203,-45,-40,-34]) {
      fill(BRASS[2],x,-5,x+4,-6,x+4,5,x,5);
      line(BRASS[5],x,-5,x+2,-5,x+2,1);
      dot(BRASS[6],x+1,-3);
    }
    fill(ink,-33,-6,-15,-9,-13,10,-24,7,-33,5);
    fill(blue,-33,-4,-23,-6,-19,2,-29,3);
    line(silver,-32,-4,-23,-6);
    fill(ink,-30,-11,-21,-19,0,-22,22,-17,32,-20,27,-7,23,9,16,20,8,25,-7,25,-17,20,-24,8);
    fill(dark,-26,-9,25,-8,21,8,14,20,4,24,-7,23,-18,16);
    fill(steel,-24,-7,19,-4,15,10,7,20,-8,21,-19,13);
    fill(blue,-22,-6,-7,-3,-5,15,3,20,-9,18,-18,12);
    fill(lit,-20,-3,-15,0,-13,9,-8,15,-17,10);
    fill(blue,12,-4,22,-6,17,9,10,16);
    line(silver,-20,2,-18,8,-14,11);
    line(BRASS[4],-16,18,-5,22,8,22,16,18);
    line(BRASS[6],-12,20,-5,22,0,22);
    // Bronze band follows the ellipse of the mouth.
    fill(BRASS[2],-27,-11,-5,-6,18,-8,27,-12,23,0,7,5,-12,4,-24,0);
    fill(BRASS[4],-25,-8,-6,-5,17,-7,23,-9,21,-4,11,0,-9,1,-23,-3);
    line(BRASS[6],-23,-2,-11,2,6,3,20,-1);
    for(const [x,y] of [[-19,-5],[-9,-2],[4,-2],[17,-4]]){
      line(ink,x-1,y,x,y+2,x+1,y);
      line(BRASS[6],x-1,y-1,x,y-1);
    }
    fill(lit,-29,-11,-21,-18,-2,-21,18,-18,23,-15,30,-18,24,-9,6,-4,-13,-5);
    fill(ink,-26,-12,-18,-17,0,-19,18,-16,23,-13,28,-16,23,-10,6,-6,-12,-7);
    fill(BRASS[2],-21,-12,-12,-16,3,-17,19,-13,15,-9,3,-7,-13,-9);
    line(silver,-28,-12,-20,-18,-4,-21,11,-19);
    const hot=p.glow>.2;
    fill(hot?FL[1]:WAX[2],-21,-11,-9,-14,6,-14,17,-11,24,-12,16,-9,3,-7,-11,-8);
    fill(hot?FL[3]:WAX[3],-16,-10,-9,-13,9,-13,15,-11,6,-9,-8,-9);
    line(hot?FL[5]:WAX[4],-11,-11,0,-12,6,-12);
    if(hot) {
      fill(FL[2],-13,-10,-10,-20,-6,-16,1,-16-p.glow*14,3,-17,9,-21,10,-11);
      fill(FL[4],-8,-10,-6,-15,-4,-13,0,-14-p.glow*9,4,-12,8,-10);
      line(FL[5],-4,-11,2,-12,4,-11);
    }
  },{sep:INK0});
}

// One continuous pour across the back. Shadowed undercuts split the cooled
// sheets, with the hottest fractures exposing the same core as phase two.
const BRASS = ENV.bronze;
function mantle(k, heat) {
  const {fill,line,dot} = k, [burn, shade, mid, wax, edge] = WAX;
  fill(burn, -59,9,-50,-12,-32,-27,-6,-37,19,-34,36,-12,43,11,38,30,
    29,25,22,37,12,27,-7,21,-10,29,-29,38,-35,55,-52,66,-49,56,-58,57,-54,36,-62,40);
  fill(shade, -57,11,-41,-15,-4,-32,29,-14,41,8,36,25,30,20,22,32,
    14,20,-9,17,-17,28,-30,34,-37,50,-48,60,-47,50,-56,54,-51,31,-60,37);
  // Underside of the broken back edge. The layers follow the hunch.
  fill(mid, -55,14,-16,5,-16,22,-34,32,-37,44,-45,53,-44,45,-54,49,-49,29,-58,34);
  fill(wax, -54,17,-20,12,-39,28,-39,38,-49,44,-47,28,-57,32);
  line(edge, -57,31,-53,20,-48,16);
  line(shade, -54,39,-43,33,-37,24,-21,19);
  line(burn, -47,51,-39,45,-32,29,-23,28);
  line(FL[2], -44,48,-39,44,-37,38);
  fill(burn, -59,17,-49,-7,-27,-23,8,-29,1,10,-19,18,-28,28,-28,22,-47,30,-44,22,-60,27);
  fill(mid, -57,12,-47,-10,-27,-24,4,-31,0,4,-18,14,-26,21,-24,16,-44,27,-40,17,-59,24);
  fill(wax, -57,10,-45,-12,-29,-21,5,-31,-7,-3,-22,7,-31,17,-31,11,-50,19,-46,10,-58,16);
  fill(edge, -55,6,-45,-11,-32,-20,-20,-21,-36,-11,-40,-5,-50,1,-54,8);
  // Hot seam under the curl of the shoulder, interrupted by char.
  fill(burn, -56,6,-39,-6,-26,-6,-13,-16,2,-21,-12,-7,-23,1,-37,0,-46,7,-42,1);
  fill(FL[0], -51,4,-38,-4,-24,-4,-13,-12,-5,-15,-24,-1,-37,-2);
  line(heat, -47,1,-38,-3,-26,-3,-19,-7);
  line(FL[4], -37,-3,-32,-3);
  line(shade, -36,-1,-32,5,-39,12,-39,19);
  line(edge, -33,1,-30,5,-37,13);
  line(mid, -43,7,-49,12,-51,16);
  // The light breaks in wide steps across the slope of the shoulder.
  fill(mid, -50,-6,-39,-21,-19,-32,-3,-39,15,-36,23,-24,11,-14,-3,-20,-23,-9,-36,-8);
  fill(wax, -48,-8,-37,-21,-21,-30,-2,-38,13,-35,12,-28,-7,-28,-25,-14,-36,-14);
  fill(edge, -42,-16,-24,-28,-5,-36,7,-36,-11,-31,-21,-24,-29,-23);
  line(edge, -40,-12,-31,-17,-26,-17);
  line(shade, -27,-27,-25,-22,-16,-19,-18,-14,-14,-12);
  line(edge, -24,-26,-23,-23,-14,-20);
  fill(burn, -18,-33,-14,-34,-10,-28,-13,-24,-2,-21,-5,-16,-5,-21,-15,-24,-12,-28);
  line(heat, -16,-33,-11,-28,-14,-24,-8,-23);
  // A shallow pool curls over the harder ridge below it.
  fill(shade,-53,6,-46,4,-41,3,-34,5,-33,7,-39,11,-46,10,-51,12,-56,11);
  fill(wax,-55,5,-48,2,-38,2,-34,6,-39,9,-47,8,-52,10,-56,9);
  line(edge,-54,6,-50,4,-45,4);
  line(edge,-43,6,-40,7,-37,6);
  // Brass clasp and the weight of its chain run diagonally around the arm.
  line(INK0, -55,22,-43,19,-22,6,-12,-7);
  for (const [x,y] of [[-52,21],[-44,18],[-37,14],[-30,10],[-17,-3],[-12,-10]]) {
    line(BRASS[1],x-4,y+2,x-1,y-2,x+4,y-3,x+3,y+1,x-3,y+3,x-4,y+2);
    line(BRASS[6],x-4,y+1,x-1,y-2,x+2,y-2);
    line(BRASS[4],x,y+2,x+3,y);
  }
  fill(BRASS[0], -35,5,-30,-4,-20,-7,-12,-2,-11,7,-18,16,-28,15);
  fill(BRASS[4], -33,5,-29,-3,-21,-5,-14,-1,-13,7,-19,14,-27,13);
  fill(CHAR[1], -31,5,-27,-1,-21,-3,-16,0,-15,6,-20,12,-26,11);
  line(BRASS[6],-33,5,-29,-3,-22,-5,-18,-3);
  line(BRASS[2],-31,9,-27,13,-19,14,-14,9);
  // Maker's flame in the seal.
  fill(FL[1],-28,7,-23,-2,-23,3,-20,1,-18,7,-22,10,-26,9);
  fill(FL[3],-26,8,-23,4,-22,6,-21,5,-21,9,-25,9);
  dot(edge,-24,8);
  fill(mid, 8,6,32,-3,39,10,36,22,31,16,23,28,19,15,8,18);
  fill(wax, 17,13,37,5,35,17,29,14,24,22,24,14);
  line(edge, 20,16,23,23,26,18);
}

// This mask is part of the pour. Its mouth opens with the real jaw.
function deathMask({fill,line,dot}, jaw, surface = WAX) {
  const [burn, shade, mid, wax, edge] = surface;
  fill(burn,-26,-12,-17,-24,8,-26,21,-15,23,2,19,8,17,16+jaw,6,22+jaw,-9,18,-19,9,-21,13,-27,0);
  fill(mid,-25,-12,-12,-23,10,-22,19,-14,21,-1,15,10,5,13,-5,11,-13,16,-11,7,-21,10);
  fill(wax,-19,-18,8,-22,19,-14,20,-5,11,4,-4,1,-13,5,-12,-4,-21,0);
  fill(edge, -15,-17,4,-18,17,-13,18,-9,11,-8,2,-13,-9,-12);
  fill(shade,-24,-9,-17,-11,-12,-5,-17,-3,-14,4,-20,7);
  line(edge,-19,-9,-16,-6,-19,-3);
  // Deep, canted sockets. The broken side of the mask shows the furnace.
  fill(CHAR[0],-12,-8,-4,-7,6,-3,2,4,-6,6,-10,1);
  fill(FL[1], -8,-4,4,-2,0,2,-5,2);
  line(FL[3],-6,-3,2,-1,-3,0,-6,-3);
  line(FL[5],-3,-2,-1,-1);
  fill(burn, 12,-3,20,-8,20,-2,16,2,13,1);
  line(FL[3],14,-2,18,-5,17,-2,14,-2);
  dot(FL[5],16,-3);
  fill(edge,-11,-11,-1,-9,8,-4,7,-2,-6,-7);
  fill(wax,6,-5,11,-5,15,4,9,7,3,4);
  line(edge,10,-4,13,3,10,4);
  fill(burn,8,2,12,6,6,6);
  line(shade,1,-17,-3,-12,1,-9,0,-6);
  line(FL[2],2,-16,-1,-12,2,-10);
  line(edge,-10,5,-5,7,1,5);
  fill(CHAR[0],-7,8,0,11,6,8,13,8,20,4,17,13+jaw,7,19+jaw,-3,15+jaw);
  fill(FL[0],-2,11,10,12,17,8,14,13+jaw,5,16+jaw);
  line(FL[2], 2,12,7,13+jaw*.5,14,11);
  for(const x of [2,6,11,15]) fill(wax,x,8,x+3,7,x+1,x===6?13:11);
  fill(mid,-8,10,2,15+jaw,14,14+jaw,18,11+jaw,15,18+jaw,5,22+jaw,-5,18+jaw*.5);
  fill(wax,1,16+jaw,14,15+jaw,16,14+jaw,14,18+jaw,6,21+jaw);
  line(edge,6,16+jaw,14,16+jaw);
  if (surface === CHAR) {
    line(FL[2],-24,-11,-15,-23,-6,-24,-9,-18,-3,-12,2,-11,6,-4);
    line(FL[3],-11,-10,-3,-7,5,-3);
    line(FL[2],13,-5,20,-11,14,-16,15,-19);
    line(FL[1],-18,3,-13,1,-9,8,-2,10,3,15+jaw);
    line(FL[3],-11,6,-9,8,-6,9);
    line(FL[2],4,19+jaw,11,17+jaw,14,18+jaw);
  }
}

// A wide metal socket cast into the top of the wax. Keep its fire vertical
// in world space even while the Chandler throws his head back.
const WICK = [-6,-31];
function brazier({fill,line}) {
  fill(BRASS[0],-33,-37,-21,-33,-9,-36,10,-36,21,-39,17,-27,8,-16,-3,-13,-22,-15,-30,-24);
  fill(BRASS[3],-31,-34,-17,-30,6,-30,19,-36,13,-26,6,-19,-10,-17,-24,-19);
  fill(BRASS[1],-27,-29,-7,-25,15,-31,6,-21,-12,-19,-22,-21);
  fill(FL[1],-28,-33,-14,-36,9,-35,17,-34,8,-29,-9,-27,-23,-30);
  fill(FL[3],-23,-32,-11,-34,11,-33,4,-30,-10,-29);
  line(FL[4],-16,-32,-8,-31,3,-32);
  line(BRASS[6],-31,-35,-23,-30,-7,-27,8,-29,17,-34);
  line(BRASS[5],-25,-22,-15,-19,3,-20,10,-24);
  for (const x of [-21,-14,-7,0,7]) {
    line(BRASS[4],x,-26-Math.abs(x+7)*.19,x+2,-22);
    line(BRASS[6],x,-26-Math.abs(x+7)*.19,x+1,-25);
  }
  fill(BRASS[0],-11,-25,-6,-29,0,-25,-5,-13);
  fill(BRASS[5],-10,-25,-6,-28,-2,-25,-5,-16);
  fill(FL[1],-8,-24,-6,-26,-4,-24,-5,-19);
  line(FL[4],-6,-25,-6,-23);
  line(CHAR[0],-5,-31,-7,-35,-6,-38);
}

// The shell softens from the underside, then fractures into cooling flakes.
// Carve into the wax only, keeping the skull and forearms underneath intact.
function shed(L,x,y,m){
  const q=bench(L,[x,y]);
  if(m>=.35) {
    q.fill(0,-80,8,-42,14,-25,5,-33,14,-20,12,-48,19,-75,25);
    q.line(FL[3],-54,15,-35,11,-29,8);
    q.fill(0,6,-44,0,-25,7,-15,2,-2,10,18,11,30,3,17,-2,-2,4,-15,-4,-23,-1,-40);
  }
  if(m>=.6) {
    q.fill(0,-84,32,-37,32,-12,19,-26,39,-19,56,4,31,6,6,16,16,28,6,49,-5,53,77,-84,77);
    q.fill(0,-70,-34,-6,-45,-14,-24,-23,-19,-28,-10,-45,-10,-62,-1);
    for(const [u,v,r] of [[-47,35,7],[-32,51,4],[-17,60,8],[1,39,6],[17,41,5],[26,21,7],[34,68,4]]) {
      q.fill(WAX[2],u-r,v,u-3,v-r,u+r,v-2,u,v+r);
      q.line(WAX[4],u-r,v,u-3,v-r,u+1,v-3);
    }
  }
  if(m>.8) {
    q.fill(0,-56,-35,47,-41,57,17,29,-2,18,5,8,-6,-12,-1,-20,-6,-40,6,-51,5);
  }
}

function waxLayer(p) {
  const F=frame(W,H,OX,OY), s=skel(p), m=p.melt;
  F.part(L=>{
    if (m < 1) {
      const [x,y]=F.P(s.neck);
      const origin=[x-32*m, y+220*m*m];
      mantle(bench(L,origin,(p.lean-42*m)*Math.PI/180), m ? FL[4] : FL[2]);
      if(m) shed(L,...origin,m);
    }
    if (m < .35) {
      const [x,y]=F.P(s.head);
      const k=bench(L,[x-12*m,y+175*m*m],p.head*Math.PI/180);
      deathMask(k,p.jaw);
      brazier(k);
    } else if (m < .6) {
      // The mask cracks off at the brow. Leave the socket clear of the
      // exposed face instead of sliding a second pair of eyes across it.
      const [x,y]=F.P(s.head);
      const q=bench(L,[x-4,y+25],p.head*Math.PI/180);
      q.fill(WAX[1],-22,-10,-11,-6,0,6,-4,18,-19,12,-16,5);
      q.fill(WAX[3],-20,-8,-10,-3,-9,5,-5,10,-16,5);
      q.line(WAX[4],-20,-8,-11,-4,-10,0);
      q.fill(WAX[2],9,9,21,4,17,15,12,20,1,17);
      q.line(WAX[4],5,15,10,10,19,7);
    }
    if (m >= .6) {
      const r = 70*m;
      pillowShapes(L,[[OX,OY-6,r,6],[OX-r*.48,OY-8,24,6],[OX+r*.4,OY-7,27,6]],WAX,{r:5,bias:-.1});
    }
  });
  // Hold the ladle in front of the wax on the lift. Cut its actual outline
  // out of the upper layer so neither grip disappears under the mantle.
  if (s.u[1]<0 || (m>0 && m<1)) {
    const front=frame(W,H,OX,OY), Q=q=>front.P(q);
    ladle(front,Q,s,p);
    grip(front,Q,s);
    if (s.g0[1]<-170 || m>0) {
      front.part(L=>seg(L,Q(s.armN.mid),Q(s.armN.end),19,17,CHAR));
    }
    front.img.outline(INK0);
    for(let i=0;i<F.img.d.length;i++) if(front.img.d[i]) F.img.d[i]=0;
  }
  return finish(F);
}

function wick(s,p) {
  if (p.melt>=.35) return add(s.head,s.up,18);
  const [x,y]=rot(WICK,p.head);
  return [s.head[0]+x-12*p.melt, s.head[1]+y+175*p.melt*p.melt];
}

function body(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q);
  core(F, Q, s, p); finish(F);
  return { F, bowl: add(s.bowl, s.u, 18), wick: wick(s,p), skull: add(s.head, s.up, 18), hand: s.g0 };
}

// ---------------------------------------------------------------- poses
const IDLE = [0, 1, 2, 3].map((k) => { const t = (k / 4) * Math.PI * 2; return P({ hip: [0, -108 + Math.sin(t) * 2], head: Math.sin(t) * 2, la: 18 + Math.sin(t) * 2, lb: [40, -80 + Math.sin(t) * 2] }); });
function walkPose(i) {
  // Five planted intervals per foot, matching the steps in walk().
  const st=25, ph=i/8, q=x=>{
    x=x%1;
    if (x<=5/8) return [lerp(st/2,-st/2,x*8/5),0];
    const u=(x*8-5)/3;
    return [lerp(-st/2,st/2,u),Math.sin(u*Math.PI)*14];
  };
  const a = q(ph), b = q(ph + 0.5), bob = Math.abs(Math.sin(ph * Math.PI * 2)) * 4;
  return P({ hip: [2, -106 + bob], lean: 16, fN: [a[0] - 4, 0], liftN: a[1], fF: [b[0] + 6, 0], liftF: b[1], head: Math.sin(ph * Math.PI * 2) * 3, la: 16, lb: [42 - a[0] * 0.2, -78 + bob] });
}
// the fling: the bowl dipped down behind him (it glows), held (the tell), then swung up and over to throw
const FLING = keyed([
  [6, P({}), 'io'],
  [12, P({ hip: [-6, -102], lean: 8, la: -103, lb: [17, -113], glow: 0.4, fN: [-30, 0], fF: [24, 0], head: -4 }), 'out'],     // dipped behind
  [14, P({ hip: [-8, -100], lean: 6, la: -125, lb: [14, -121], glow: 1, fN: [-30, 0], fF: [24, 0], head: -6, jaw: 4 }), 'io'],   // held
  [6, P({ hip: [8, -110], lean: 18, la: -60, lb: [44, -120], glow: 0.6, fN: [-30, 0], fF: [30, 0], head: 4, jaw: 6 }), 'in'],    // up and over: away
  [10, P({ hip: [10, -108], lean: 22, la: -20, lb: [52, -110], glow: 0, fN: [-30, 0], fF: [30, 0], head: 6 }), 'out'],
  [12, P({}), 'io'],
]);
// the smash: the ladle up over his head and back, held, then down onto the floor in front of him
const SMASH = keyed([
  [6, P({}), 'io'],
  [12, P({ hip: [-6, -110], lean: -6, la: -120, lb: [0, -176], fN: [-26, 0], fF: [26, 0], head: -8 }), 'out'],
  [12, P({ hip: [-8, -112], lean: -10, la: -132, lb: [-6, -182], fN: [-26, 0], fF: [26, 0], head: -10, jaw: 4 }), 'io'],      // held: the tell
  [5, P({ hip: [14, -90], lean: 40, la: 12, lb: [70, -76], fN: [-30, 0], fF: [36, 0], head: 10, jaw: 6 }), 'in'],              // down
  [14, P({ hip: [14, -88], lean: 42, la: 16, lb: [72, -72], fN: [-30, 0], fF: [36, 0], head: 12, jaw: 3 }), 'io'],
  [12, P({}), 'io'],
]);
// the flare: he straightens, arms out, head back, and his crown flares (the game rains embers)
const FLARE = [
  P({ hip: [0, -110], lean: 4, la: 80, lb: [30, -70], head: -6 }),
  P({ hip: [-2, -114], lean: -6, la: 84, lb: [34, -66], head: -14, jaw: 6 }),
  P({ hip: [-2, -115], lean: -8, la: 86, lb: [34, -64], head: -16, jaw: 8 }),
];
// the melt: he reels, the tallow slides off him and pools at his feet
const MELT = [0, 0.15, 0.35, 0.6, 0.85, 1].map((m, i) => P({ hip: [0, -108 + (i & 1) * 3], lean: 18 + (i & 1) * 8, la: 80, lb: [36, -74], head: (i & 1 ? 8 : -6), jaw: 5, melt: m }));
const DEATH = [
  P({ hip: [-6, -104], lean: -4, la: 100, lb: [20, -60], head: -14, jaw: 8 }),
  P({ hip: [0, -84], lean: 20, la: 110, lb: [36, -36], head: 4, jaw: 6, fN: [-34, 0], fF: [30, 0] }),
  P({ hip: [0, -62], lean: 34, la: 120, lb: [50, -20], head: 10, jaw: 4, fN: [-40, 0], fF: [26, 0] }),
  P({ hip: [0, -40], lean: 60, la: 170, lb: [80, -10], head: 14, jaw: 3, fN: [-50, 0], fF: [-36, 0] }),
  P({ hip: [-4, -20], lean: 84, la: 178, lb: [100, -6], head: 8, jaw: 2, fN: [-76, 0], fF: [-64, 0] }),
];

// ---------------------------------------------------------------- the things round him
function props(pk) {
  // a glob of tallow in flight (4 turns, painted at each), a burning pool (3 flickers, 2 sizes), an ember, a splash
  for (let k = 0; k < 4; k++) { const img = new Img(20, 20), a = k * 45; const pts = [[-7, -5], [6, -7], [8, 3], [-2, 8], [-8, 4]].map((v) => { const q = rot(v, a); return [10 + q[0], 10 + q[1]]; }); pillowPoly(img, pts, WAX, { r: 4, bias: 0.1 }); img.rect(8, 7, 3, 3, FL[3]); img.outline(INK0); pk.put('glob' + k, img, 10, 10, 'fx'); }
  for (let k = 0; k < 3; k++) {
    const img = new Img(56, 24); pillowShapes(img, [[28, 20, 26, 4]], WAX, { r: 3, bias: -0.1 });
    for (let j = 0; j < 4; j++) { const x = 8 + j * 13 + ((k + j) % 3) * 2, h = 6 + ((j * 5 + k * 3) % 7); pillowPoly(img, [[x - 4, 19], [x + 4, 19], [x + 1, 19 - h], [x - 1, 19 - h - 2]], [FL[1], FL[2], FL[3], FL[4]], { r: 2 }); }
    pk.put('pool' + k, img, 28, 22, 'fx');
  }
  for (let k = 0; k < 2; k++) { const img = new Img(14, 18); glow(img, 7, 10, 6, [FL[1], FL[2], FL[3]], { ry: 8 }); img.rect(5, 8 + k, 4, 5, FL[4]); pk.put('ember' + k, img, 7, 10, 'fx'); }
  // The flame bends at the tip and stays rooted in the dish.
  for (let s=0;s<4;s++) for (let k=0;k<2;k++) {
    const h=9+s*8, r=4+s*2, img=new Img(2*r+6,h+4), b=bench(img,[r+3,h+2]);
    const tip=k?-r*.65:r*.6;
    b.fill(FL[1],-r,0,-r-1,-h*.51,-r*.5,-h*.36,-r*.45,-h*.73,tip,-h,1,-h*.57,r*.7,-h*.4,r,-h*.64,r,-3,4,0);
    b.fill(FL[2],-r+1,0,-r*.65,-h*.33,0,-h*.73,tip,-h,1,-h*.53,r*.72,-h*.36,r-1,-h*.46,r-2,0);
    b.fill(FL[3],-r+2,0,-r*.4,-h*.36,0,-h*.26,0,-h*.68,r-2,-h*.27,r*.46,0);
    b.fill(FL[4],-3,0,-2,-h*.25,1,-h*.43,3,-h*.1,3,0);
    b.line(FL[5],-1,-1,0,-h*.22,1,-1);
    pk.put('flame'+s+'_'+k,img,r+3,h+2,'flames');
  }
  // smoke where the tallow lands
  for (let k = 0; k < 3; k++) { const img = new Img(30, 26); for (let j = 0; j < 3; j++) img.ellipse(15 + (j - 1) * 6, 20 - j * 5 - k * 2, 5 + k, 4 + k, CHAR[clamp(4 - k - (j & 1), 1, 4)]); pk.put('smoke' + k, img, 15, 24, 'fx'); }
  // the pool of tallow he leaves when it melts off him, and what is left of him
  { const img = new Img(150, 16); pillowShapes(img, [[75, 10, 72, 5], [40, 9, 26, 6], [104, 9, 30, 6]], WAX, { r: 4, bias: -0.08 }); img.outline(INK0); pk.put('waxpool', img, 75, 15, 'fx'); }
  // the chandlery: a tallow vat on its brick hearth, a rack of candles hung up to dry, a shelf (a ledge) with candles
  { const img = new Img(110, 96);
    pillowPoly(img, [[6, 95], [6, 54], [104, 54], [104, 95]], BRICK, { r: 4, tex: (x, y) => ((y % 10 < 1) || ((x + (Math.floor(y / 10) & 1) * 8) % 16 < 1) ? -0.25 : 0) });
    img.rect(40, 72, 30, 18, CHAR[0]); for (let k = 0; k < 3; k++) img.rect(46 + k * 7, 80 - k * 2, 5, 10, FL[2 + (k & 1)]);
    pillowShapes(img, [[55, 40, 46, 20]], IRON, { r: 10, bias: -0.05 }); pillowShapes(img, [[55, 24, 42, 6]], WAX, { r: 3, bias: 0.15 });
    img.outline(INK0); pk.put('vat', img, 55, 95, 'set'); }
  { const img = new Img(120, 70); rib(img, [[2, 4], [117, 4]], [6, 6], WOOD, 0, { flat: true });
    for (let k = 0; k < 10; k++) { const x = 8 + k * 11, l = 30 + (k % 3) * 8; img.line(x, 6, x, 10 + l - 26, WOOD[1]); pillowPoly(img, [[x - 2, 10 + l - 26], [x + 2, 10 + l - 26], [x + 2, 10 + l], [x - 2, 10 + l]], WAX, { r: 2, bias: 0.05 }); }
    img.outline(INK0); pk.put('rack', img, 60, 0, 'set'); }
  { const img = new Img(68, 30); for (let k = 0; k < 6; k++) { const x = 8 + k * 10, h = 8 + (k % 3) * 4; pillowPoly(img, [[x - 3, 20], [x + 3, 20], [x + 3, 20 - h], [x - 3, 20 - h]], WAX, { r: 2, bias: 0.08 }); }
    rib(img, [[2, 22], [65, 22]], [6, 6], WOOD, 0.04, { flat: true }); for (const x of [10, 54]) rib(img, [[x, 24], [x + 5, 29]], [4, 3], IRON, 0); img.outline(INK0); pk.put('shelf', img, 2, 21, 'set'); }
}

export function pack() {
  const pk = new Pack('cinder'), keys = ['bowl', 'wick', 'skull', 'hand'];
  const put = (name, poses, durs, loop = false) => layered(pk, name, poses, durs, loop, { body, layers: [{ pre: 'wax', fn: waxLayer }], keys });
  put('idle', IDLE, [12, 10, 12, 10], true);
  put('walk', Array.from({ length: 8 }, (_, i) => walkPose(i)), 7, true);
  // Same five-pixel foot plants after shedding. Shorter holds give the
  // exposed frame its quicker stride without lengthening either leg.
  const walk=pk.kinds.cinder.walk;
  pk.kinds.cinder.walk2={...walk,dur:walk.frames.map(()=>5)};

  // Both ladle arcs hold on tick 14 and release on tick 38. Return to the
  // first frame on recovery so neither layer needs a second atlas slot.
  function strike(name,poses,hold) {
    const start=poses[0], ready=body(start), wax=waxLayer(start);
    layered(pk,name,[...poses,start],[3,3,3,3,2,12,4,4,4,3,hold,12],false,{
      body:p=>p===start?ready:body(p),
      layers:[{pre:'wax',fn:p=>p===start?wax:waxLayer(p)}],keys
    });
  }
  strike('fling',[0,1,2,3.5,8,18,23,27,30,37,44].map(t=>FLING.at(t)),8);
  strike('smash',[0,1,2,3.5,8,18,23,26,28,33,40].map(t=>({
    ...SMASH.at(t),contactPitch:t===33?20.7:t===40?23.8:undefined
  })),12);
  put('flare', FLARE, [10, 12, 40]);
  put('melt', MELT, [10, 10, 10, 12, 12, 20]);
  put('death', DEATH, [10, 14, 14, 12, 60]);
  props(pk);
  return pk;
}
export const bake = () => pack().bake();

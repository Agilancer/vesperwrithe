// The Walking Yew. Everything below is in world pixels, facing right, soles at y=0.
// The two root plates stay apart. Weight moves across them as the free one is pulled out of the soil.
import { add, mid, along, unit, perp, ikp, cycle, INK } from './_wild.mjs';
import { frameOf, stamp, trace, shape, model, taper } from './_craft.mjs';
import { FOES_BEASTS as B, ENV } from '../palette.mjs';

const bark = [...B.bark, B.root[5], B.root[6]], fire = B.ember;
const green = [B.leaf[0], B.leaf[1], B.lichen[1], B.lichen[2], B.lichen[3], B.beetle[5], B.beetle[6], B.leaf[7]];
const sep = { sep: INK }, offset = (q, x, y) => [q[0] + x, q[1] + y];
const path = (at, pts) => pts.map(([x, y]) => at(x, y));
const fill = (L, at, c, pts) => L.poly(path(at, pts), c);
const line = (L, at, c, pts) => trace(L, path(at, pts), c);
const strand = (L, at, c, pts) => L.poly(taper(pts.map(([x, y, w]) => [...at(x, y), w])), c);

// A sheaf of twisted grain. Radius and the direction facing the light vary with each bone.
// Split the lit side into two ridges with exposed heartwood at the break.
function timber(L, a, b, r, end, far, bend, spur = 0) {
  const v = unit(a, b), n = perp(v), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const light = n[0] * .5 - n[1] < 0 ? -1 : 1;
  const at = (x, y) => add(add(a, v, len * y), n,
    (r + (end - r) * y) * x * light + bend * 4 * y * (1 - y));
  const cut = (c, ...pts) => fill(L, at, bark[Math.max(0, c - (far ? 1 : 0))], pts);
  cut(2, [-.76,-.08],[.1,-.23],[.82,-.11],[1,.14],[.87,.44],[1.07,.7],[.85,1.08],[.2,1.22],[-.66,1.14],[-1,.87],[-.85,.6],[-1.08,.32]);
  cut(4, [-.56,-.05],[.23,-.16],[.81,.02],[.95,.22],[.64,.49],[.86,.81],[.5,1.09],[-.12,1.16],[-.51,.9],[-.16,.55],[-.47,.28]);
  cut(5, [-.35,.07],[.42,-.06],[1,.14],[.59,.49],[.8,.75],[.39,1.03],[.3,.68],[.05,.47]);
  cut(6, [.36,.01],[.97,.14],[.54,.49],[.33,.33]);
  cut(3, [-.91,.21],[-.55,.08],[-.36,.37],[-.6,.76],[-.49,1.04],[-.84,.91],[-.71,.54]);
  cut(1, [-.56,.16],[-.19,.42],[-.48,.72],[-.27,1.02],[-.67,.75],[-.37,.42]);
  cut(6, [-.25,.18],[.06,.29],[.21,.63],[-.16,.45]);
  cut(7, [.44,.08],[.79,.12],[.55,.24]);
  line(L,at,bark[far?4:6],[[-.79,.32],[-.68,.44],[-.76,.65]]);
  line(L,at,bark[far?5:7],[[.84,.22],[.69,.34],[.66,.42]]);
  line(L,at,bark[far?2:3],[[.44,.42],[.22,.64],[.51,.87]]);
  if (spur) {
    const t = (x, y) => at(x * spur * light, y);
    fill(L, t, bark[far ? 2 : 3], [[.6,.75],[1.73,.38],[1.91,.04],[1.28,.35],[.58,.4]]);
    fill(L, t, bark[far ? 4 : 6], [[.72,.42],[1.28,.34],[1.91,.04],[1.55,.39],[.85,.55]]);
  }
}

// Needle fans, grey lichen and a cluster of red arils. The tassels drag a beat behind the joint.
const sprays = [
  ['...........5666...45...', '......55566445556654...', '...566444355443344332..',
   '.554433253332242123442.', '34432244222133211112332', '332123311112221..211.22',
   '21.2221..121.1....1...1', '1..21....21...........1', '...1.....1.............'],
  ['.......665....', '...4565543455.', '.5544432544322', '34332243322112',
   '2321321211...1', '1.121..11.....', '..11..........']
];
function moss(L, q, drag, small = false, berries = false) {
  const [x,y] = q, r = small ? 5 : 9;
  for (const [i,h] of [[-r,small ? 8 : 12],[-r+3,small ? 5 : 9],[r-2,6]]) {
    const tip = [x + i - drag, y + h];
    L.poly(taper([[x+i,y,1.6],[x+i-1,y+4,1.2],[...tip,.46]]), green[2]);
    trace(L, [[x+i,y+2],[x+i-1,y+4],[tip[0],tip[1]-1]], green[i < 0 ? 4 : 3]);
  }
  stamp(L, sprays[+small], green, q, small ? [7,3] : [11,4]);
  if (berries) stamp(L, ['.ab..','acc.a','.b.ac','....b'], {a:B.petal[2],b:B.petal[3],c:B.petal[5]}, offset(q,1,0));
}

// A bronze chapel bell caught on the dead western fork.
function bell(L, q, sway) {
  const at = frameOf(q, sway);
  line(L, at, bark[5], [[-1,-1],[0,2],[0,10]]);
  line(L, at, bark[2], [[1,0],[1,10]]);
  stamp(L, ['..22..','..46..','.3432.','.3521.','235521','146632','..2...'], ENV.bronze, at(0,9), [3,0]);
}
function crown(L, at, drag) {
  const fork = (pts, lit = 6) => {
    strand(L,at,bark[2],pts);
    strand(L,at,bark[lit-1],pts.map(([x,y,r])=>[x+r*.23,y-r*.3,r*.59]));
    strand(L,at,bark[lit],pts.map(([x,y,r])=>[x+r*.38,y-r*.52,r*.22]));
  };
  fork([[-8,9,9],[-17,-10,7],[-32,-18,4.5],[-38,-33,2.7],[-35,-45,.5]]);
  fork([[-32,-18,3.6],[-48,-19,2.4],[-58,-26,.45]]);
  fork([[-42,-19,1.8],[-50,-27,1.3],[-49,-35,.5]],5);
  fork([[-37,-30,2.6],[-45,-37,1.4],[-46,-43,.4]]);
  fork([[-15,-9,5],[-19,-27,3.4],[-15,-42,1.6],[-21,-51,.45]]);
  fork([[-19,-26,2.7],[-27,-33,1.8],[-29,-43,.55]]);
  fork([[-16,-37,1.65],[-10,-43,1.2],[-9,-50,.4]]);
  fork([[2,2,9],[14,-15,6],[27,-26,3.4],[35,-39,.7]]);
  fork([[23,-23,3.5],[36,-23,2],[44,-31,.45]]);
  fork([[14,-14,4.4],[14,-28,2.7],[20,-38,1.2],[19,-45,.4]]);
  fork([[14,-29,1.85],[9,-34,1.4],[8,-41,.4]],5);
  fork([[35,-23,1.6],[42,-21,1],[48,-24,.4]],5);
  bell(L,at(-48,-19),drag*4);
  moss(L,at(-48,-20),drag,true);
  moss(L,at(-36,-32),drag,true);
  moss(L,at(-18,-30),drag,false,true);
  moss(L,at(32,-25),drag,false,true);
  moss(L,at(15,-36),drag,true);
  moss(L,at(-30,-17),drag*.6,true);
  moss(L,at(-11,-9),drag*.7,false,true);
  moss(L,at(21,-18),drag,true);
}

// The mask is grown into the front of the bole. One foreshortened temple, a hooked
// nasal ridge, a second moving grid for the split jaw, and roots that hang from it.
const brow = [
  '...3..24......45....5....',
  '..243.3453..2465..3654...',
  '..25642565234654246543.4.',
  '..1345534655356436543465.',
  '...246764356546645345653.',
  '.32334567634565434567642.',
  '..332123567545534676421..',
  '...21000123565456521002..',
  '...10aa0001234563100aa1..',
  '..321bcda001344510adc21..',
  '.24521bccba134651bcb014..',
  '..235411aaa123561a01254..',
  '...12463101234675235543..',
  '....223452234126432431...',
  '....310244212012212131...',
  '....210012301a01010021...',
  '.....10a001aaba0a0a01....'
];
const jaw = [
  '...21..0..00.00.0..12...',
  '...2310a00ab0ba0a0132...',
  '....24200a0aa00a01241...',
  '....1254210000012453....',
  '.....123565323565431....',
  '......1234465643421.....',
  '.......21134543121......',
  '........212343112.......',
  '..........2321..........'
];
function mask(L,q,p) {
  const gape = p.jaw || 0, drag = p.drag || 0;
  const pal = {...bark, 6:B.root[5], 7:B.quill[4], a:fire[1], b:fire[2], c:fire[4], d:fire[5]};
  if (p.fall > .65) Object.assign(pal,{a:bark[0],b:bark[1],c:bark[2],d:bark[2]});
  const chin = offset(q,0,7+gape);
  for (const [x,l] of [[-7,9],[-3,13],[1,11],[5,8]]) {
    const at=frameOf(offset(chin,x,3), drag*3-x*.7);
    strand(L,at,bark[2],[[0,0,2.2],[1,5,1.5],[-1,l,.4]]);
    line(L,at,bark[5],[[1,0],[2,4],[0,l-2]]);
  }
  stamp(L,jaw,pal,chin,[12,0]);
  stamp(L,brow,pal,q,[12,9]);
  if (gape) {
    const at=frameOf(offset(q,0,8));
    fill(L,at,bark[0],[[-7,-1],[8,-1],[7,gape],[-5,gape]]);
    line(L,at,pal.b,[[-3,gape-1],[0,gape-2],[3,gape-1]]);
  }
}

function trunk(L,at,p) {
  const cut=(i,...pts)=>fill(L,at,bark[i],pts);
  model(L,shape(L,path(at,[[-8,4],[-13,-6],[-14,-15],[-22,-26],[-20,-36],[-8,-42],[7,-41],[19,-36],[23,-28],[14,-13],[12,-4],[7,3]])),bark,{hi:6});
  // Long folds flowing down toward the pelvis, split by the hot hollow.
  cut(2,[-15,-29],[-6,-33],[15,-30],[19,-23],[10,-9],[9,2],[4,-4],[-6,-3],[-11,-12]);
  cut(0,[-8,-24],[5,-32],[15,-22],[12,-17],[7,-11],[5,-6],[2,-13],[-5,-16]);
  stamp(L,['....a.....','..a.ab..a.','..baab.aa.','.abbbbba..','aacbcbbba.',
    '.abccdcba.','..abcdcba.','..abccba..','...abba...','....ba....','....a.....'],
    {a:fire[0],b:fire[2],c:fire[p.flare ? 4 : 3],d:fire[p.flare ? 5 : 4]},at(4,-16),[5,5]);
  for (const s of [-1,1]) {
    const edge=(x,y)=>at(5+x*s,y);
    for(const [x,y] of [[14,-31],[11,-22],[8,-12]]) {
      fill(L,edge,bark[3],[[x,y-7],[x+2,y-1],[x-2,y+5],[x-8,y+9],[x-5,y+2]]);
      fill(L,edge,bark[5],[[x+1,y-4],[x,y+1],[x-7,y+7],[x-3,y+1]]);
      line(L,edge,bark[6],[[x,y-3],[x-1,y+1],[x-5,y+4]]);
    }
  }
  cut(4,[-8,3],[-13,-7],[-15,-21],[-10,-15],[-9,-9],[-2,-3],[2,6],[-4,1]);
  cut(6,[-12,-13],[-6,-6],[0,-2],[-4,-2],[-10,-7]);
  cut(5,[-11,-30],[-19,-37],[-18,-47],[-11,-39],[-5,-46],[1,-35]);
  cut(6,[-16,-41],[-11,-37],[-7,-28],[-14,-36]);
}

// Hooked, splayed root plates at the ankle. The stance foot tracks the walk's .4 px/tick.
function leg(L,hip,p,far,T) {
  const s = far ? 1 : -1, cycle = ((p.step ?? 0) + (far ? .5 : 0)) % 1;
  const swing = cycle < .5 ? 0 : Math.sin((cycle - .5) * Math.PI * 2);
  const stride = p.step == null ? 0 : (cycle < .5 ? .25-cycle : cycle-.75)*14.4;
  const a = offset(hip, s*8, -1);
  const ankle = T([s*17+stride, -6-6*swing]);
  const knee = ikp(a,ankle,18,18,-s).mid;
  timber(L,a,knee,9,6,far,1);
  timber(L,knee,ankle,6.8,5,far,-1,s);
  const foot=frameOf(ankle, swing*16);
  for(const [x,y,d] of [[-2,-3,-1],[0,-2,1],[4,0,1]]) {
    const root=(u,v)=>foot(x+d*u,y+v);
    fill(L,root,bark[far?1:2],[[-2,-4],[4,-3],[7,1],[12,3],[14,6-y],[2,6-y],[-3,3]]);
    fill(L,root,bark[far?3:4],[[-1,-3],[4,-2],[7,1],[12,3],[13,5-y],[10,4],[4,3],[0,5]]);
    line(L,root,bark[far?6:7],[[2,-2],[6,1],[10,2],[12,4]]);
    line(L,root,bark[1],[[0,4],[4,2],[8,3],[10,5]]);
  }
  // One toe hooks back up out of the earth, the other runs along the soil.
  const toe=(x,y)=>foot(far?x:-x,y);
  strand(L,toe,bark[2],[[2,2,3.5],[8,3,3],[13,1,2],[17,0,1],[20,2,.45]]);
  strand(L,toe,bark[far?4:5],[[4,1,1.5],[9,2,1.4],[13,0,1],[17,0,.4]]);
  line(L,toe,bark[far?6:7],[[8,1],[12,-1],[15,-1]]);
  line(L,toe,bark[4],[[11,4],[16,5],[21,5]]);
  stamp(L,['..33345.','.3422566','24112543','23234431','.123431.','..1211..'],far?[bark[0],...bark]:bark,knee,[4,3]);
}

function talons(L, q, angle, curl, far) {
  const at = frameOf(q, -angle);
  fill(L,at,bark[2],[[-8,-4],[-4,-8],[5,-6],[9,0],[8,6],[1,10],[-7,6]]);
  fill(L,at,bark[far?3:5],[[-6,-2],[2,-5],[6,-2],[8,3],[3,7],[-4,4]]);
  line(L,at,bark[far?5:7],[[-3,-2],[3,-3],[6,0]]);
  for (const [x,y,spread,len] of [[5,0,5,12],[1,2,2,14],[-4,1,-2,13],[-6,-2,-5,9]]) {
    const f = (u,v)=>at(x+u,y+v), hook = len*(1-curl*.6);
    const tip = spread-3-4*curl;
    strand(L,f,bark[1],[[0,0,3],[spread,hook*.56,2.9],[spread,hook,2],[tip,hook+3-4*curl,.5]]);
    strand(L,f,bark[far?3:5],[[.5,0,1.8],[spread+.4,hook*.56,1.8],[spread,hook,1.4],[tip,hook+3-4*curl,.4]]);
    line(L,f,bark[far?5:7],[[spread+1,hook*.53],[spread+1,hook*.8],[spread,hook]]);
    line(L,f,bark[far?4:6],[[spread*.4,hook*.25],[spread,hook*.46]]);
    if (far) {
      line(L,f,bark[6],[[spread+1,hook*.52],[spread+1,hook*.8],[spread,hook]]);
      line(L,f,bark[5],[[spread*.35,hook*.17],[spread,hook*.37]]);
    }
  }
}

function arm(L,sh,p,far,T) {
  const [upper,lower,angle] = far ? p.far : p.near;
  let el = along(sh,upper,24), hand = along(el,lower,26);
  if (p.plant) {
    const goal = T([far ? p.plant+17 : p.plant, -10]);
    const r=ikp(sh,goal,24,26,far?-1:1);
    el=r.mid; hand=r.end;
  }
  timber(L,sh,el,9,6.5,far,1);
  timber(L,el,hand,9,6,far,-2,far?-1:1);
  const cuff = mid(el,hand,.27);
  stamp(L,['..45543.','.5322554','43134332','52212531','3543532.','.33221..'],
    far?[bark[0],...bark]:bark,cuff,[4,3]);
  if (!far) moss(L,offset(el,-3,-2),p.drag,true);
  const at=frameOf(sh);
  const hull=[[-12,3],[-11,-7],[-15,-16],[-6,-12],[-3,-17],[2,-10],[9,-6],[10,1],[6,7],[-4,11]];
  fill(L,at,bark[2],hull);
  fill(L,at,bark[far?3:5],[[-12,-12],[-5,-7],[-3,-12],[5,-8],[9,-2],[5,4],[-4,8],[-7,3]]);
  fill(L,at,bark[far?4:6],[[-4,-5],[6,-5],[8,0],[3,1],[-5,6],[0,-1]]);
  line(L,at,bark[3],[[-8,-4],[-5,1],[3,-3],[5,0],[1,4]]);
  moss(L,at(0,-7),p.drag,far,!far);
  if (!far) {
    moss(L,at(-8,-4),p.drag,true);
    strand(L,at,green[2],[[-10,-5,3],[-12,2,2],[-11-p.drag,10,.4]]);
    line(L,at,green[5],[[-11,-5],[-12,0],[-11,4]]);
  }
  talons(L,hand,angle,p.curl,far);
}

// Broken clods lead the spikes. Their bases are always on the same line as the feet.
function roots(L,at,h) {
  for(const [x,len,lean,bend,fork] of [[23,17,7,-4],[36,25,5,-3,true],[50,18,10,2],[65,27,1,-6],
    [77,15,9,1],[89,24,9,-1,true],[103,19,6,-4]]) {
    const a=(u,v)=>at(x+u,v*h);
    const k = len*.56;
    fill(L,a,bark[2],[[-9,0],[-3,-7],[bend-2,-k],[lean,-len],[bend+6,-k],[7,-6],[10,0]]);
    fill(L,a,bark[5],[[-5,0],[0,-7],[bend,-k],[lean,-len],[bend+4,-k],[7,0]]);
    fill(L,a,bark[7],[[2,-6],[bend+1,-k],[lean,-len],[bend+4,-k]]);
    if (fork) {
      fill(L,a,bark[4],[[0,-7],[-9,-15],[-11,-22],[-6,-16],[2,-14]]);
      line(L,a,bark[6],[[-10,-20],[-6,-15],[-1,-14]]);
    }
    strand(L,a,bark[1],[[-9,-1,2],[-5,-5,2],[1,-3,2.2],[6,-6,1],[9,-6,.45]]);
    line(L,a,fire[h===1?3:2],fork ? [[-5,-4],[-3,-5],[1,-3]] : [[0,-2],[4,-4],[5,-6]]);
  }
}

function sweep(L,T) {
  // Where the two fists went. Splinters trail the leading edge.
  for (const [x,y,w] of [[-16,5,1.8],[0,0,3.5]]) {
    const at=(u,v)=>T([x+u,y+v]);
    strand(L,at,bark[4],[[69,-57,.45],[71,-37,w],[63,-13,w*.45]]);
    strand(L,at,B.root[5],[[75,-48,.4],[74,-34,w*.55],[67,-11,w*.2]]);
    line(L,at,B.root[6],[[75,-33],[72,-22],[68,-15]]);
    line(L,at,bark[5],[[52,-86],[56,-81]]);
    line(L,at,bark[6],[[61,-77],[65,-70]]);
    line(L,at,bark[5],[[67,-62],[69,-57]]);
    line(L,at,bark[6],[[71,-64],[74,-56]]);
    line(L,at,bark[5],[[65,-49],[66,-44],[66,-38]]);
  }
}
function draw(F,p) {
  const hip=F.P([p.x,-p.h]), at=frameOf(hip,p.lean);
  const fall=p.fall||0, top=at(0,-32);
  const shoulder=(s)=>offset(top,s*(14-6*fall),s*2+p.shrug);
  const face=offset(top,10-12*fall,-7+p.nod);
  const rack=frameOf(at(-3,-31),p.lean*.56+13*fall+p.drag);
  F.part(L=>crown(L,rack,p.drag));
  F.part((L,T)=>leg(L,hip,p,true,T),sep);
  F.part((L,T)=>arm(L,shoulder(1),p,true,T),sep);
  F.part(L=>trunk(L,at,p),sep);
  F.part((L,T)=>leg(L,hip,p,false,T),sep);
  if(fall<.9) F.part(L=>mask(L,face,p),sep);
  if(p.sweep) F.part(sweep);
  F.part((L,T)=>arm(L,shoulder(-1),p,false,T),sep);
  if(fall>=.9) F.part(L=>mask(L,offset(face,1,-3),p),sep);
  if(p.roots) F.part((L,T)=>roots(L,(x,y)=>T([x,y]),p.roots));
  if(p.thorns) F.part((L,T)=>{
    for(const side of [-1,1]) {
      const at=(x,y)=>T([side*x,y*p.thorns]);
      for(const x of [21,32,42]) {
        const h=x===32?26:17;
        strand(L,at,bark[3],[[x-6,0,6],[x,-h*.52,4],[x+3,-h,.6]]);
        strand(L,at,B.root[5],[[x-5,0,2],[x+1,-h*.52,1.4],[x+3,-h,.4]]);
      }
    }
  });
  if(p.dust) F.part((L,T)=>{
    for(const [x,y] of [[31,-6],[40,-10],[53,-8],[69,-16],[77,-9],[65,-7]]) {
      const a=frameOf(T([x+(x-51)*p.dust*.21,y*p.dust]),x*5*p.dust);
      fill(L,a,bark[4],[[-2,-1],[1,-2],[2,1],[0,2],[-2,1]]);
      line(L,a,bark[6],[[-1,-1],[1,-2]]);
    }
  });
}

// Arm keys are upper, forearm and hand angles measured from hanging straight down.
// Wind-up holds are timed by the game's heavy tell. Keep the old slam on tick 26
// of the clip and give the return a full 25 ticks before it walks again.
const base = { h:36, x:0, lean:4, shrug:0, drag:0, nod:0, jaw:0, curl:0, near:[-46,-5,-8], far:[48,7,2] };
const still = (t)=>Math.sin(t*2*Math.PI);
const lift = {h:38, x:-2, lean:-9, shrug:-4, near:[148,194,168], far:[110,157,156], jaw:4, drag:2, flare:true};
const hit = {h:28, x:5, lean:51, plant:44, near:[0,0,7],far:[0,0,14], curl:1, jaw:3, nod:3, flare:true};
const dig = {h:25, x:2, lean:24, plant:20, near:[0,0,0],far:[0,0,25], curl:1, nod:3};
const fallen = {x:-5,h:13,lean:-82,fall:1,near:[77,88,80],far:[115,82,89],nod:-1};
export const treant = {
  draw, base, size:[256,168,128,150],
  anims:{
    idle:{loop:true,frames:cycle(8,11,t=>{
      const b=still(t),d=still(t-.25);
      return {h:36+b,lean:4-d*2,shrug:-b,near:[-46+d*3,-5-b*4,-8+d*5],far:[48-d*3,7+b*4,2-d*3],nod:d,drag:b,jaw:Math.round(1+b)};
    })},
    walk:{loop:true,speed:.4,frames:cycle(12,3,t=>{
      const b=still(t),d=still(t-.25);
      return {step:t,h:35-1.5*still(t*2+.25),x:b,lean:7-3*b,near:[-46+d*10,-5+d*10,-8-b*11],
        far:[50-d*10,11-d*9,2+b*10],drag:2*d,nod:still(t*2),jaw:1};
    })},
    attack:{hit:7,frames:[
      [4,{h:32,lean:12,near:[-58,10,-8],far:[56,11,3],drag:-2}],
      [4,{h:34,lean:6,near:[-36,65,25],far:[62,48,30],jaw:2}],
      [4,{h:37,lean:0,near:[36,111,78],far:[76,111,78],jaw:3,drag:3}],
      [4,{...lift,lean:-5,near:[111,158,119],far:[100,145,122]}],
      [4,{...lift,near:[138,180,152]}],
      [4,lift],
      [2,{...lift,h:35,lean:9,x:2,near:[90,120,138],far:[84,110,131],curl:.7,drag:-3}],
      [3,{...hit,dust:.55,drag:-5,sweep:true}],
      [5,{...hit,dust:1.3,drag:5,h:27,nod:5}],
      [7,{...hit,dust:.6,drag:1,jaw:1}],
      [5,{h:30,lean:32,near:[9,38,16],far:[38,13,3],curl:.7,drag:3}],
      [5,{h:34,lean:15,near:[-30,16,8],far:[47,9,4],drag:2}]
    ]},
    roots:{hit:5,frames:[
      [5,{lean:-6,near:[-68,6,-3],far:[69,16,5],jaw:2}],
      [6,{h:34,lean:12,near:[-32,34,18],far:[35,41,22],jaw:3,drag:-3}],
      [6,{...dig,drag:-4,h:23,lean:28,roots:.09}],
      [9,{...dig,drag:2,flare:true,roots:.14}],
      [6,{...dig,h:26,lean:26,shrug:1,nod:0,jaw:4,flare:true,roots:.23}],
      [4,{...dig,h:21,lean:32,flare:true,drag:3,roots:1,jaw:4}],
      [5,{...dig,h:22,lean:29,drag:-3,roots:.87,jaw:3}],
      [5,{...dig,h:24,shrug:2,drag:-1,roots:.45}],
      [6,{h:33,lean:14,near:[-22,20,0],far:[46,12,7],drag:2,roots:.1}]
    ]},
    // The shared armoured counter holds the first key until tick 26. Its
    // collision spans both sides of the trunk, unlike the aimed slam.
    sweep:{hit:1,frames:[
      [1,{h:32,lean:-3,near:[-39,72,38],far:[42,-64,-29],jaw:3,flare:true,curl:.6}],
      [4,{h:30,lean:0,near:[-74,1,9],far:[74,-1,-9],jaw:4,thorns:1,drag:4}],
      [5,{h:29,lean:4,near:[-79,4,-15],far:[76,1,7],jaw:3,thorns:.85,drag:-2}],
      [5,{h:31,lean:6,near:[-60,-2,-12],far:[59,4,8],thorns:.34}],
      [9,{h:34,lean:5,near:[-50,-4,-9],far:[53,6,4],drag:1}]
    ]},
    hurt:{frames:[[3,{lean:-12,near:[-68,15,-12],far:[52,24,9],drag:4,jaw:3}],[4,{lean:-5,h:34,drag:-3}],[4,{}]]},
    death:{frames:[
      [5,{lean:-12,near:[-68,19,6],far:[65,66,28],jaw:4,drag:4,flare:true}],
      [5,{h:27,lean:12,near:[-52,9,12],far:[47,15,8],drag:-3,jaw:3}],
      [4,{h:19,lean:-12,near:[-58,38,28],far:[58,33,18],drag:3,fall:.3}],
      [4,{h:15,lean:-51,near:[-30,71,52],far:[84,70,35],fall:.72}],
      [30,fallen],...[.35,.65,.88].map(fade=>[5,{...fallen,fade}])
    ]}
  }
};

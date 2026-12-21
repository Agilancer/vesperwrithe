// The outland anatomies. All joints and contact paths are in sole space.
// Rotate local contour coordinates before rasterizing, never the final pixels.
import {studio,INK,ENV,HERO,M,S,K,G,A,W,B,V,T,O,F,C,H,L,J,P,Y,at,along,ikp,add,dir,angOf,R,sin,cos,PI,abs} from './kit.mjs';
import {FOES_BEASTS as Z,FOES_DEAD as D} from '../../palette.mjs';

const bone=D.bone,blood=Z.vamp,scales=Z.beetle,cloth=M.frock,fur=Z.wolf,stone=Z.grot;
const end=(p,d,a)=>add(p,dir(a),d);
function local(p,angle=90){
 const u=dir(R(angle/2)*2);
 return (x,y=0)=>[R(p[0])+x*u[0]-y*u[1],R(p[1])+x*u[1]+y*u[0]];
}
function kit(k,f){
 const g=studio(k,f),{line,cut,gem,dot,stem}=g;
 // Cloth and loose ornaments drag behind the release, whip through as
 // the joint stops, then settle. Offset the keys down each extension.
 function lag(delay=0){
   if(f.atk>=0)return [0,.12,.33,.41,.32,-.33,-1,-.88,-.45,.31,.54,.16,-.14,0][Math.max(0,f.j-delay)];
   return .52*sin(f.a-delay*.9)-f.dodge*.7+f.hurt*.95;
 }
 function stroke(pts,c){
   for(let i=1;i<pts.length;i++)line(pts[i-1],pts[i],c);
 }
 function eye(q,r=F,size=1){
   const z=local(q);stroke([z(-2*size,-1),z(-size,1),z(size,1),z(2*size,-2)],INK);
   line(z(-size,0),z(size,0),r[2]);dot(z(0,0),r.at(-1));
 }
 // Three knuckle clusters topped by tapered sickle nails.
 function claw(q,angle,r=bone,span=1){
   const j=local(q,angle);
   cut(q,[[-3,-1],[-1,-3],[4,-2],[6,1],[3,3],[-2,2]],r,angle);
   for(let i=-1;i<=1;i++){
     const len=(i===0?9:7)*span;
     stroke([j(2,i*2),j(len-1,i*3),j(len,i*3+2)],r[1]);
     line(j(3,i*2-1),j(len,i*3-1),r.at(-1));
   }
   return j(8*span,0);
 }
 // Bent fingers/tendrils. Group surfaces along the path instead of paneling every node.
 function cord(pts,r,width=1){
   for(const [dx,dy,c] of [[-1,0,INK],[1,1,INK],[0,1,r[1]],[0,0,r.at(-2)]]){
     stroke(pts.map(p=>at(p,dx,dy)),c);
   }
   if(width>1)stroke(pts.map(p=>at(p,0,-1)),r.at(-1));
 }
 function teeth(q,n,step,depth,side=1,angle=90){
   const j=local(q,angle);
   for(let i=0;i<n;i++){
     let y=side*(depth-(i%3?1:0)),x=i*step;
     line(j(x,0),j(x+1,y),bone.at(-2));line(j(x+1,0),j(x+1,y*.7),bone[5]);
   }
 }
 function paw(hip,u,offset,heel,front,near,r,hoof=false){
   const phase=(f.j+offset)%8;
   const x=f.walk?f.stride*[2,1,0,-1,-2,-1.4,.1,1.5][phase]:0;
   const y=f.walk?[0,0,0,0,0,4,6,3][phase]:0;
   const foot=at(heel,x,-y),d=near?0:-1;
   const low=at(foot,front?1:-5,-u*.42);
   const knee=ikp(hip,low,u*.95,u*.8,front?1:-1).mid;
   stem(hip,knee,front?5:6,3,r,d);
   stem(knee,low,3,2,r,d);stem(low,foot,2.2,1.6,r,d);
   if(hoof){
     cut(foot,[[-2,-1],[1,-2],[4,1],[5,3],[-2,3]],A,90,d);
     line(at(foot,2,1),at(foot,3,3),H[0]);
   }else{
     cut(foot,[[-3,-1],[0,-3],[6,0],[7,3],[-3,3]],r,90,d);
     for(let i=0;i<3;i++)line(at(foot,2*i+2,1),at(foot,2*i+3,3),B[3]);
   }
 }
 return {...g,stroke,eye,claw,cord,teeth,paw,lag};
}

// A separate pivot for the mortuary box and each antler tine.
function stag(g,f){
 const {cut,stem,dot,line,link,eye,cord,paw,gem,claw,trail,hit,finish}=g;
 const {name,a,j,load:u,fire:v,bob,death:d,hurt:h,dodge:e}=f;
 const charge=name==='antler',lift=name==='bier',grab=name==='clutch';
 const airborne=9*e+u*(lift?15:0);
 const bend=charge?18*v:lift?16*v:grab?14*v:0;
 // Gather on key four. The hocks leave the ground at takeoff, the forefeet
 // come down on the very last movement key. No root advance on the landing.
 const bound=(charge||lift)?[0,0,0,0,0,4,8,6,0,0,0,0,0,0][j]:0;
 const y=-35+R(bob*1.2)+d*22+u*3-bound;
 const hip=[-17,y-e*8],sh=[15+v*4,y-4-airborne+bend*.45];
 const skull=at(sh,12+v*(charge?12:5)-u*7-h*9,-20+bend*.88+h*3+d*9);
 const sep=at(hip,-4,-7+sin(a)*3);
 cut(sep,[[1,0],[-4,-7],[-12,-10],[-9,-6],[-12,-5],[-6,1],[1,4]],K,91+24*g.lag(1));
 for(const near of [false,true]){
   for(const front of [false,true]){
     const p=front?sh:hip,side=near===front?1:-1;
     const raised=front?airborne:8*e;
     const reach=front?(lift?u*11:0):0;
     const x=(front?18:-18)+side*6+reach+bound*(front?1:-1);
     const tuck=bound*(front?.55:.85);
     paw(at(p,side*2,2),18,(near?0:4)+(front?1:4),[x,-4-raised-bound-tuck],front,near,K,true);
   }
   if(near)break;
   const r=at(hip,-2,-1);
   cut(r,[[-7,-5],[-2,-10],[12,-8],[24,-10],[37,-14],[47,-8],[43,5],[38,12],[25,10],[17,5],[7,8],[-5,6]],K,angOf(hip,sh));
   const flank=local(r,angOf(hip,sh));
   g.stroke([flank(-5,-3),flank(-1,-7),flank(7,-6),flank(11,-4)],K[4]);
   g.stroke([flank(-3,-1),flank(2,-4),flank(7,-4)],K[2]);
   line(flank(4,-3),flank(9,-1),K[2]);
   for(let i=0;i<5;i++){
     const z=at(along(hip,sh,.42+.105*i),0,-5);
     cord([z,at(z,-2,4),at(z,-1,8+i),at(z,1,10+i)],i%2?Z.claw:Z.wolf);
   }
   stem(sh,skull,9,5,K);
   cut(sh,[[-6,1],[-1,-10],[8,-8],[9,2],[5,13],[3,7],[-1,11]],K,angOf(sh,skull)-90);
   for(let i=0;i<3;i++){
     const tuft=at(along(sh,skull,.16+i*.24),-6,0);
     cut(tuft,[[1,-3],[-4,-4],[-7,-1],[-11,1],[-6,2],[-8,5],[1,3]],K,88+14*g.lag(i));
   }
 }
 const boxAngle=103+u*23-(lift?99:charge?64:grab?37:2)*v-52*d+e*16;
 const root=at(skull,-1,-6+d*8);
 const branch=(s)=>{
   const z=local(at(root,s*3,0),boxAngle);
   const tree=[z(0,1),z(8*s,-8),z(13*s,-11),z(17*s,-24),z(21*s,-29)];
   cord(tree,s<0?A:bone,2);
   for(let i=1;i<=3;i++){
     const b=tree[i];
     cord([b,at(b,s*(i===2?6:-3),-6),at(b,s*(i===2?7:-3),-11)],s<0?A:bone);
   }
 };
 branch(-1);
 const z=local(root,boxAngle),cap=z(0,-39);
 const hull=[[-6,0],[-10,-30],[-6,-40],[5,-40],[10,-30],[6,0]];
 cut(root,hull,A,boxAngle);
 cut(root,[[-4,-2],[-8,-29],[-5,-38],[4,-38],[8,-29],[4,-2]],H,boxAngle);
 for(const y of [-31,-9]){
   line(z(-8,y),z(8,y),G[2]);line(z(-7,y-1),z(6,y-1),G[4]);
   for(let i of [-1,1])dot(z(5*i,y),INK);
 }
 stem(z(0,-27),z(0,-13),1.4,1.5,G);
 stem(z(-5,-23),z(5,-23),1.1,1,G);
 // Scrolled corners of the lid and a garnet at the crossing.
 for(const s of [-1,1]){
   g.stroke([z(2*s,-36),z(4*s,-35),z(5*s,-32)],A[4]);
   g.stroke([z(6*s,-26),z(4*s,-28),z(2*s,-27)],G[2]);
   g.stroke([z(5*s,-20),z(5*s,-17),z(2*s,-14)],A[3]);
 }
 gem(z(0,-23),2.5,C);dot(z(-1,-24),W[5]);
 if(grab||d){
   const reach=grab?v*38+u*6:d*12;
   const b=z(6,-23),el=at(b,reach*.46,7+v*9),hand=at(el,reach*.54,-7*u+14*v);
   stem(b,el,2.4,2,bone);stem(el,hand,2,1.3,bone);
   const tip=claw(hand,100+42*u-24*v,bone,1.4);
   if(grab)hit(el,tip,6);
 }
 branch(1);
 link(at(sh,-5,-3),at(skull,4,4),A,10+3*bob);
 const clasp=at(along(sh,skull,.47),0,10+3*bob);
 const bell=at(clasp,2+R(7*g.lag(1)),8-3*abs(g.lag(1)));
 cord([clasp,along(clasp,bell,.6),bell],G);
 cut(bell,[[-1,-3],[2,-2],[3,1],[5,3],[-4,3],[-2,0]],A,90-22*g.lag(1));
 dot(at(bell,0,4),G[3]);line(at(bell,-2,2),at(bell,3,2),G[3]);
 const snout=local(skull,74-12*v+25*u);
 cut(skull,[[-6,-4],[-11,-11],[-4,-9],[0,-6],[6,-5],[7,-1],[15,4],[14,8],[10,8],[5,4],[-2,4],[-6,1]],bone,74-12*v+25*u);
 g.stroke([snout(-4,-2),snout(1,-4),snout(5,-4)],bone[5]);
 g.stroke([snout(-2,1),snout(2,0),snout(5,2),snout(7,2)],bone[2]);
 gem(snout(4,-1),2.8,K,-2);eye(snout(4,-1),C);
 line(snout(12,4),snout(14,6),INK);line(snout(6,4),snout(13,7),A[1]);
 for(let i=0;i<3;i++)line(snout(7+2*i,4+i),snout(6+2*i,6+i),bone[4]);
 if(lift){hit(z(1,-10),cap,9);trail(root,39,136,84-25*(j-6),6)}
 else if(charge){hit(skull,z(17,-24),8);hit(z(12,-12),z(22,-30),6);trail(skull,26,149,111,4)}
 return finish([hip[0]-6,Math.min(skull[1]-6,hip[1]-7),skull[0]-hip[0]+11,-Math.min(skull[1]-6,hip[1]-7)-4-bound]);
}

function skin(g,f){
 const {cut,cord,claw,teeth,stem,gem,ink,line,dot,eye,trail,hit,finish}=g;
 const {a,bob,walk,j,load:u,fire:v,hurt:h,dodge:e,death:d,name}=f;
 const rear=name==='pelt'?Math.min(1,(u+v)*1.6):name==='maul'?u*.57:0;
 const leap=name==='bound'?v*16:e*9;
 const hip=[-9+6*rear,-25-leap-14*rear+5*u+15*d];
 const sh=at(hip,20-15*rear+5*v-9*h,-9-17*rear+R(1.5*bob)+4*d);
 const head=at(sh,7-4*rear,-6-3*rear);
 const paw=(rearLeg,near)=>{
   const root=at(rearLeg?hip:sh,near?-3:3,0),p=(j+(near?0:4)+(rearLeg?4:1))%8;
   const x=walk?f.stride*[2,1,0,-1,-2,-1,0,1][p]:near?-6:6;
   const up=(walk?[0,0,0,0,0,5,8,4][p]:0)+leap;
   const target=rearLeg?[hip[0]+x,-4-up]:[sh[0]+(near?6:13)+x,-6-up];
   if(!rearLeg&&f.atk>=0){
     target[0]+=26*v-u*18;target[1]-=34*rear+v*(name==='maul'?19:4);
   }
   const z=ikp(root,target,rearLeg?20:18,rearLeg?18:17,rearLeg?-1:1);
   stem(root,z.mid,rearLeg?5:4,2.6,L,near?0:-1);stem(z.mid,z.end,3.1,1.9,L,near?0:-1);
   if(rearLeg){
     cut(z.end,[[-2,-2],[1,-3],[9,1],[9,3],[-3,3]],L);
     for(let t=0;t<3;t++)line(at(z.end,4+2*t,1),at(z.end,5+2*t,3),B[3]);
   }else{
     const tip=claw(z.end,44+v*40,L,1.24);
     if(name!=='pelt')hit(z.end,tip,5);
     if(near&&name!=='pelt')trail(root,37,134,90-(j-6)*23,5);
   }
 };
 paw(true,false);paw(false,false);
 stem(hip,sh,8,10,L);
 for(let i=0;i<4;i++)cord([at(sh,-3-i*3,1),at(sh,1-i*3,8),at(sh,-1-i*3,10)],bone);
 paw(true,true);paw(false,true);
 cut(head,[[-5,-4],[0,-7],[5,-5],[7,0],[6,4],[3,6],[-2,5],[-5,1]],L);
 eye(at(head,4,-1),O);line(at(head,3,3),at(head,6,3),INK);
 const tail=at(hip,-14+3*sin(a),6+R(3*cos(a)+5*g.lag(2)));
 const hood=(anchor,an)=>{
   cut(anchor,[[-10,1],[-8,-7],[-9,-14],[-2,-9],[5,-10],[7,-5],[16,-4],[14,0],[8,-1],[4,0],[-1,-2],[-5,3],[-9,8]],fur,an);
   const q=local(anchor,an);eye(q(4,-6),F);line(q(13,-3),q(15,-3),INK);teeth(q(7,-1),3,3,3,1,an);
   g.stroke([q(-7,-11),q(-6,-7),q(-3,-6)],Z.pink[2]);
   g.stroke([q(-2,-4),q(0,-7),q(4,-8)],fur[5]);
   line(q(9,-3),q(12,-3),fur[4]);dot(q(14,-2),INK);
   line(q(9,0),q(10,4),bone[5]);
   if(name==='pelt')hit(q(8,-3),q(15,-3),4);
 };
 if(!f.second&&(name!=='pelt'||v<.75)){
   for(let i=0;i<4;i++){
     const p=at(along(tail,head,.19+i*.22),0,-3);
     const an=angOf(hip,sh)+i*3+g.lag(3-i)*13;
     cut(p,[[-16,3],[-6,-6],[6,-8],[12,-3],[6,3],[-5,9],[-2,5],[-14,10],[-11,5],[-19,7],[-13,0]],fur,an);
     const z=local(p,an);
     g.stroke([z(-13,1),z(-7,-3),z(-1,-4)],fur[5]);
     g.stroke([z(-15,5),z(-9,1),z(-10,4),z(-4,1)],fur[1]);
     g.stroke([z(-11,7),z(-6,5),z(-3,2)],fur[4]);
   }
   hood(at(head,0,-3),85+5*u);
   line(at(head,2,-2),at(head,5,-2),INK);dot(at(head,4,-2),F.at(-1));
 }else{
   cut(at(sh,-4,-1),[[-4,-3],[6,-4],[10,1],[3,2],[-4,6]],C);
   const jaw=at(head,-1,4+R(v*3+u));
   cut(jaw,[[-3,-2],[2,-1],[7,0],[5,3],[-2,2]],L);
   line(at(head,0,2),at(head,5,2),INK);teeth(at(head,1,2),3,2,2);
   for(let i=0;i<3;i++){
     const spine=at(sh,-3-4*i,-1+2*i);
     cut(spine,[[1,1],[-2,0],[-5,-8+i],[1,-4],[3,-1]],bone,86+18*g.lag(i));
     line(at(spine,0,0),at(spine,-1,3),C[3]);
   }
   hit(at(head,6,-5),at(head,12,-4),4);
 }
 if(name==='bound')hit(head,at(head,15,0),7);
 return finish([hip[0]-7,head[1]-7,head[0]-hip[0]+13,-head[1]+5]);
}


// Wet stone, torn cope, ribbed bat wings and the sculpted mitre.
function bishop(g,f){
 const {cut,stem,line,eye,claw,ink,dot,cloth,cord,trail,hit,finish,gem}=g;
 const {name,bob,load:u,fire:v,death:d,hurt:h,dodge:e,a}=f;
 const dive=name==='plummet',height=(dive?[0,5,18,30,31,28,18,8,0,-2,0,0,0,0][f.j]:0)+e*15;
 const hip=[0,-20-height+13*d+R(1.8*bob)];
 const chest=at(hip,2-5*h+v*7,-18+h*3);
 const head=at(chest,5+6*v-6*u,-11+v*5+h*2);
 for(const side of [1,-1]){
   const root=at(chest,side*4,-3);
   const upper=at(root,-15+side*10,-14+R(sin(a+.4+side*.28)*4)-u*6+v*6);
   const edge=at(upper,-17+side*5+4*g.lag(1),dive&&u?-13:13+v*17+R(cos(a)*5)+g.lag(1)*6);
   const ribs=[edge,at(edge,4-g.lag(2)*4,13),at(edge,11-g.lag(2)*6,24),at(root,-10,19)];
   for(let i=0;i<3;i++){
     cut(upper,[[0,0],[ribs[i][0]-upper[0],ribs[i][1]-upper[1]],[ribs[i+1][0]-upper[0]+4,ribs[i+1][1]-upper[1]-8],[ribs[i+1][0]-upper[0],ribs[i+1][1]-upper[1]],[root[0]-upper[0],root[1]-upper[1]]],M.wine,90,side===1?-1:0);
   }
   for(let i=0;i<3;i++){
     const crease=along(ribs[i],ribs[i+1],.44);
     g.stroke([along(upper,crease,.22),at(along(upper,crease,.64),1,-3),along(upper,crease,.85)],C[2]);
   }
   for(let i=0;i<4;i++)cord([upper,at(along(upper,ribs[i],.55),3,-4),ribs[i]],stone);
   stem(root,upper,3,2,stone);cut(upper,[[-2,1],[-4,-9],[1,-4],[3,2]],bone);
 }
 for(const side of [1,-1]){
   const phase=(f.j+(side===1?0:4))%8;
   const z=at(hip,side*5,0),foot=[side*9+(f.walk?[4,2,0,-2,-4,-2,0,2][phase]:0),-5-height-(f.walk?[0,0,0,0,0,4,5,3][phase]:0)];
   const m=ikp(z,foot,12,11,-1);
   stem(z,m.mid,5,4,stone);stem(m.mid,foot,3,2,stone);
   cut(foot,[[-4,-1],[0,-4],[4,0],[9,3],[-4,4]],stone);
   for(let i=0;i<3;i++)line(at(foot,1+2*i,1),at(foot,3+i*2,4),B[3]);
 }
 const far=at(chest,6,2),bend=at(far,7+u*2,8),palm=at(bend,9+v*2,-5+v*8);
 stem(far,bend,4,3,stone,-1);stem(bend,palm,3,2,stone,-1);claw(palm,105-v*30,stone);
 const hem=at(hip,-18-v*5+7*g.lag(1),14-5*abs(g.lag(2)));
 cloth(at(chest,-10,0),at(chest,7,2),hem,at(hip,10,12),C,5,2);
 const stole=at(hem,8,1);
 stem(at(chest,-3,4),stole,3,4,M.wine);
 for(const s of [-1,1])line(at(chest,-3+3*s,5),at(stole,3*s,0),A[4]);
 line(at(stole,2,-10),at(stole,0,-2),G[3]);line(at(stole,-1,-7),at(stole,3,-7),G[3]);
 stem(chest,hip,10,6,stone);
 cut(chest,[[-11,-5],[-3,-8],[9,-4],[13,1],[5,8],[-8,5]],V);
 cord([at(chest,-9,-2),at(chest,3,7),at(chest,11,1)],G);gem(at(chest,3,7),2,G);
 const ga=at(chest,-8,0),el=at(ga,-5-6*u+12*v,10+2*v),hand=at(el,11+v*4,5+5*v-8*u);
 stem(ga,el,5,4,stone);stem(el,hand,4,3,stone);claw(hand,67-15*v,stone);
 cut(head,[[-8,-4],[-7,-14],[-1,-23],[6,-15],[7,-4]],A);
 cut(head,[[-6,-7],[-5,-14],[-1,-20],[4,-15],[5,-7]],C);
 line(at(head,-1,-17),at(head,-1,-9),G[3]);line(at(head,-4,-14),at(head,2,-14),G[3]);
 cut(head,[[-10,-4],[-7,-7],[6,-8],[9,-1],[5,7],[0,8],[-6,5]],stone);
 cut(head,[[-4,0],[-15,-6],[-9,2],[-5,4]],stone);
 const an=86+16*u-v*13,sp=local(head,an);
 cut(head,[[4,0],[17,-1],[20,-4],[23,0],[22,8],[17,6],[6,7]],stone,an);
 stem(sp(5,4),sp(19,3),1,2,K);eye(at(head,5,-3),O);
 g.stroke([at(head,-1,-7),at(head,-2,-4),at(head,1,-2),at(head,0,3)],stone[1]);
 line(at(head,-3,-3),at(head,-1,-1),stone[5]);
 line(sp(6,1),sp(16,0),stone[6]);
 g.stroke([sp(18,4),sp(19,0),sp(21,-1),sp(22,1)],stone[5]);
 for(let i=0;i<3;i++)line(sp(8+3*i,3),sp(9+3*i,4),stone[4]);
 line(sp(20,2),sp(20,6),O[3]);dot(sp(20,8),O[2]);
 if(!f.live&&!d){
   const drop=at(sp(20,8),0,1+R(f.t*f.t*23));
   if(drop[1]<-2){line(drop,at(drop,0,2),O[2]);dot(at(drop,0,1),O[4])}
 }
 if(dive){hit(hand,sp(17,6),9);trail(head,34,146,61,6)}
 else hit(sp(20,3),sp(22,3),4);
 return finish([hip[0]-10,head[1]-8,head[0]+20,hip[1]-head[1]+26]);
}

// The hair is a second set of limbs. It can hook upwards or lance out horizontally.
function maiden(g,f){
 const {cut,dot,stem,cloth,stroke,gem,cord,eye,claw,hit,trail,finish}=g;
 const {a,bob,load:u,fire:v,name,hurt:h,death:d,dodge:e}=f;
 const rise=name==='breach'?v:0,lasso=name==='tress',catching=name==='grasp';
 const z=R(bob*1.5+u*12+e*25+d*33-rise*20);
 const hip=[-2-h*5,-20+z],chest=at(hip,3+v*7,-19),face=at(chest,2-6*h+u*3,-11);
 const hairEnd=at(face,8+v*56,10+v*15-u*19);
 for(let i=0;i<8;i++){
   const q=at(face,-3+i*.6,-4),reach=i<3&&lasso;
   const b=reach?at(hairEnd,i*2,i*3):[-19-3*i+R(5*sin(a+i)+10*g.lag(2)),Math.min(-4,face[1]+21+i*2+7*g.lag(1))];
   const pts=Array.from({length:9},(_,j)=>{
     const t=j/8;
     return at(along(q,b,t),-10*sin(t*PI)+4*sin(a+t*PI*3+i)*sin(t*PI),sin(t*PI)*(6*sin(a+i*.6+t*6)-13*(reach?u+v:0)));
   });
   for(let j=0;j<8;j++)stem(pts[j],pts[j+1],j<5?3:2,j<5?2:1,j%2?T:K);
   stroke(pts,i%2?T[3]:T[2]);
   if(!reach&&i%3===1){
     const knot=pts[5],pendant=at(knot,5*g.lag(i%3),6);
     gem(knot,2,A);g.line(knot,pendant,A[3]);gem(pendant,1.8,O);
   }
   if(reach){const tip=claw(b,93+10*i,T);hit(pts[6],tip,4)}
 }
 const hand=(near)=>{
   const shoulder=at(chest,near?-5:5,2),wrist=at(shoulder,11+12*v-u*15,near?12-12*v+5*u:8-14*v-12*u);
   const bend=ikp(shoulder,wrist,11,13);
   stem(shoulder,bend.mid,2.9,2,near?Y:L);
   stem(bend.mid,bend.end,2.5,1.8,near?Y:L);
   const tip=claw(bend.end,89+v*17,Y,1.2);
   const cuff=along(bend.mid,bend.end,.75);
   gem(cuff,2.9,A);dot(at(cuff,0,-1),O[4]);
   if(!lasso)hit(bend.end,tip,4);
 };
 hand(false);
 cloth(at(hip,-6,-6),at(hip,6,-6),[-19+4*sin(a),-2],[10,-3],M.frock,5,4);
 cut(chest,[[-8,-1],[-5,-4],[4,-3],[8,4],[5,12],[7,19],[-6,20],[-4,10]],Y);
 cut(chest,[[-6,5],[-1,8],[6,4],[6,11],[4,14],[7,21],[-7,20],[-5,13]],T);
 for(let i=0;i<3;i++){
   g.line(at(chest,-2,9+i*3),at(chest,3,12+i*3),T[1]);
   g.line(at(chest,3,9+i*3),at(chest,-2,12+i*3),T[4]);
 }
 stroke([at(chest,-6,17),at(chest,0,20),at(chest,6,17)],A[4]);
 cord([at(chest,-5,0),at(chest,2,6),at(chest,6,2)],A);gem(at(chest,2,6),2,O);
 cut(face,[[-5,-5],[0,-7],[5,-4],[5,0],[6,2],[4,2],[4,6],[0,5],[-5,1]],Y);
 cut(face,[[-8,3],[-7,-5],[0,-9],[7,-7],[4,-4],[2,0],[1,-4],[-2,-2],[-4,9],[-6,5],[-11,12]],T);
 stroke([at(face,-7,-5),at(face,-1,-4),at(face,3,-3),at(face,6,-6)],S[5]);
 gem(at(face,2,-4),1.8,O);dot(at(face,-3,1),G[3]);
 eye(at(face,3,0),O);dot(at(face,3,4),M.wine[2]);
 hand(true);
 const water=[[-37,0],[-24,-3],[-14,-4],[-8,-8],[0,-6],[10,-7],[16,-3],[31,-2],[35,0]];
 cut([0,-1],water,T);
 const wave=R(4*cos(a)+6*g.lag(1));
 stroke([[-25,-2],[-16+wave,-4],[-4,-3],[5+wave,-6],[12+wave,-4],[22,-3]],O[3]);
 for(const s of [-1,1]){
   const curl=[s*14+wave,-3-R(3*abs(bob)+6*rise)];
   stroke([[s*6,-2],at(curl,-3*s,2),curl,at(curl,4*s,1),at(curl,2*s,3)],T[4]);
   g.line(curl,at(curl,2*s,0),O[4]);
 }
 for(let i=0;i<7;i++){
   const h=Math.max(0,sin(a+i*3.4))*(6+rise*22+e*9),p=[(i%2?1:-1)*(10+i*3),-3-h];
   if(h>1)stem(p,at(p,0,3),1,1,O);
 }
 if(catching||rise)trail(chest,34,70,125,4,O);
 return finish([hip[0]-9,face[1]-7,face[0]-hip[0]+16,Math.max(12,Math.min(58,-face[1]+7))]);
}

function choir(g,f){
 const {cut,line,stem,dot,gem,teeth,cloth,cord,hit,finish}=g;
 const {a,bob,fire:v,load:u,atk,second,hurt:h,dodge:e,death:d}=f;
 const point=[3-R(7*h)-u*6,-40+R(2*bob)-18*e+18*d];
 const sites=[at(point,-24+R(2*sin(a)),0),at(point,0,-25),at(point,20+R(2*cos(a)),3)];
 for(const i of [1,0,2]){
   const sway=1-Math.min(1,u+v*1.5);
   const mask=at(sites[i],g.lag(i)*4*sway,(3*sin(a+2*i)-4*g.lag(i))*sway),back=at(point,-11,-3);
   for(let j=0;j<6;j++){
     const vertebra=at(along(back,mask,j/5),-R(7*sin(PI*j/5)),0);
     cut(vertebra,[[-4,0],[-3,-2],[0,-4],[3,-1],[3,2],[0,3]],bone,angOf(back,mask));
   }
   if(second&&i!==1){gem(at(mask,0,1),4,blood);continue}
   const selected=i===atk||second||atk===2;
   const q=at(mask,selected?v*11-u*4:0,selected?-6*u:0);
   const open=R(2+abs(sin(a+i))*2+(selected?u*3+v*6:0));
   const r=i===1?C:V;
   const hem=at(q,-11+R(sin(a+i)*5+g.lag(i+1)*8),i===1?48:29);
   cloth(at(q,-6,2),at(q,5,3),at(hem,-10,0),at(hem,13,4),i===1?M.wine:clothRamp,5,4);
   g.stroke([at(q,-4,5),at(along(q,hem,.65),-5,1),at(hem,-7,-3),at(hem,-1,-1),at(hem,3,-4)],i===1?C[3]:V[2]);
   cut(q,[[-13,8],[-11,0],[-8,-8],[0,-15],[7,-8],[11,1],[11,open+5],[6,open+9],[-3,open+7],[-8,open+3]],r);
   cut(q,[[-6,-1],[1,-10],[7,-4],[9,1],[8,open+2],[3,open+6],[-3,open+3]],G);
   cut(q,[[-5,0],[1,-8],[6,-3],[7,1],[7,open+2],[4,open+4],[-3,open+2]],K);
   g.stroke([at(q,-12,4),at(q,-8,-4),at(q,-1,-12),at(q,3,-9)],r[3]);
   g.stroke([at(q,-10,5),at(q,-6,1),at(q,-7,6)],r[1]);
   line(at(q,-3,0),at(q,6,0),C[4]);line(at(q,-1,open+1),at(q,5,open+1),C[4]);
   teeth(at(q,-3,0),4,2,3,1);teeth(at(q,-1,open+1),4,2,3,-1);
   for(const x of [-3,6])line(at(q,x,0),at(q,x,Math.min(5,open)),bone[5]);
   if(open>6){gem(at(q,3,R(open*.55)),2,i===0?O:i===1?F:V)}
   cord([at(q,-8,open+5),at(q,0,open+10),at(q,8,open+7)],G);
   const clasp=at(q,1,open+11),tongue=at(clasp,5*g.lag(i+1),i===1?11:6);
   line(clasp,tongue,A[3]);gem(tongue,2.3,i===0?O:i===1?C:V);
   gem(clasp,2.6,G);
   // Keep each singer identifiable throughout anticipation. Their own
   // colours are repeated in the throat and the hinged enamel clasp.
   if(selected&&(u>.4||v>.4)){
     const light=[O,F,V][atk===2?i:atk];
     const focus=at(q,1,-9);
     gem(focus,3.7,light);gem(at(focus,-.7,-1),1.7,W);
     line(at(focus,-5,0),at(focus,5,0),light.at(-1));
     gem(clasp,3.4,light);dot(at(clasp,-1,-1),W[5]);
   }
   if(selected)hit(at(q,4,open*.5),at(q,7,open*.5),5);
 }
 return finish([point[0]-(second?14:25),point[1]-35,second?28:51,second?53:65]);
}
const clothRamp=M.frock;

export function draw(k,f,prev){
 const render={1:stag,2:skin,4:bishop,7:maiden,8:choir,10:bookworm,16:door,24:rats,32:hands,34:basilisk}[k.n];
 return render(kit(k,f),f,prev);
}

// Gilt spines form the dorsal surface. The pale compressed edges of the
// leaves ride inside each bend. An upper and lower cover become the jaws.
function bookworm(g,f){
 const {cut,line,stem,gem,teeth,dot,eye,cord,hit,trail,finish}=g;
 const {a,j,walk,load:u,fire:v,dodge:e,hurt:h,death:d,name}=f;
 const pages=name==='pages',coil=name==='coil',devour=name==='devour';
 let p=[-23+R(3*sin(a)), -7-4*e];
 const bones=[p],cover=[H,M.wine,T,H,V,M.wine,T,H,M.wine];
 const seq=[98,95,113,149,173,198,191,164,135];
 const cinch=[101,81,73,137,210,228,196,184,236];
 const lunge=[101,83,97,110,134,120,112,95,88];
 const flick=[82,102,88,179,216,179,106,68,12];
 const fling=[98,95,110,154,172,177,137,98,89];
 const launch=devour?lunge:coil?flick:fling;
 for(let i=0;i<9;i++){
   const n=seq[i]+(cinch[i]-seq[i])*u+(launch[i]-seq[i])*v+sin(a-i*.52)*(walk?9:3)+h*11+e*7+d*(92-seq[i]);
   const next=end(p,8,n);next[1]=Math.min(next[1],-7);
   const z=local(p,n),w=i?10:7;
   cut(p,[[0,-w-1],[7,-w-1],[8,-w+1],[8,w],[1,w+1],[-1,w-1]],cover[i],n);
   cut(p,[[1,-w+4],[6,-w+4],[6,w-1],[1,w]],bone,n);
   line(z(3,-w+4),z(3,w-2),A[1]);line(z(5,-w+5),z(5,w*.55),W[4]);
   line(z(1,-w+1),z(7,-w+1),G[3]);
   gem(z(4,-w+1),1.4,G);
   // Each spine opens into a fan of leaves on the stretched side.
   const fan=R(2+3*sin(a*2-i*.8)+4*g.lag(i%3));
   line(z(2,w-1),z(2+fan*.55,w+1),bone[3]);
   line(z(5,w-2),z(6+fan*.7,w+2),bone[4]);
   if(i>2&&i%2){
     const endMark=z(3+fan,w+9+R(2*sin(a+i)));
     cord([z(6,w-2),z(5,w+3),endMark],blood);
     cut(endMark,[[-1,-1],[2,-1],[2,5],[0,3],[-2,5]],C,n-6*fan);
   }
   p=next;bones.push(p);
 }
 const head=at(p,1,0),open=10+(devour?49:25)*u+(pages?20:4)*v+3*sin(a);
 const an=devour?86+8*u:coil?84-27*v:86+u*15;
 for(const sign of [-1,1]){
   const b=at(head,0,4*sign),angle=an-sign*open,q=local(b,angle);
   cut(b,[[-5,-3],[19,-3],[23,0],[21,4],[0,4]],H,angle);
   cut(b,[[-1,-2],[20,-2],[21,1],[2,2]],bone,angle);
   line(q(2,0),q(21,0),A[2]);line(q(1,3*sign),q(20,3*sign),G[3]);
   g.stroke([q(5,4*sign),q(8,6*sign),q(12,6*sign),q(14,4*sign)],A[3]);
   line(q(8,5*sign),q(11,5*sign),G[3]);
   gem(q(18,3*sign),1.7,G);
   teeth(q(4,-2*sign),6,3,3,-sign,angle);
   line(q(18,-2*sign),q(17,-7*sign),bone[4]);
   line(q(19,-2*sign),q(18,-6*sign),bone[5]);
 }
 gem(head,7,M.wine);gem(head,5,G);gem(head,4,K);
 const pupil=at(head,R(1.45*sin(a)),R(u-v));
 eye(pupil,O,1.5);line(at(pupil,0,-1),at(pupil,0,1),INK);dot(at(pupil,-1,-1),W[5]);
 for(const s of [-1,1]){
   const scroll=at(head,-11+5*g.lag(s+1),s*(7+3*u));
   cord([at(head,-4,3*s),at(scroll,3,-s*3),scroll,at(scroll,-2,-3*s)],A);
 }
 if(pages){
   for(let i=0;i<3;i++){
     const origin=at(head,12+6*v,0);
     if(f.live)cut(origin,[[1,-1],[8,-3],[6,0],[10,2],[3,3]],bone,90+28*(i-1));
   }
   hit(at(head,11,0),at(head,22,0),5);
 }else{
   if(coil)hit(bones[5],bones[8],8);
   hit(head,local(head,an)(22),8);
   trail(head,22,131,67,4);
 }
 const neck=bones[6];
 const left=Math.min(neck[0]-8,bones[4][0]-8),top=Math.min(neck[1],head[1],bones[7][1])-8;
 return finish([left,top,Math.max(head[0]+5,neck[0]+8)-left,-top-2]);
}

// Pointed tympanum, bronze tracery and hooked iron straps. A plinth
// separates into articulated legs as the two stone jambs flex outwards.
function door(g,f){
 const {cut,line,stem,gem,teeth,dot,eye,cord,claw,hit,trail,finish}=g;
 const {second,name,walk,a,j,atk,load:u,fire:v,dodge:e,hurt:h,death:d}=f;
 const moving=second||walk||name==='crawl'||e>0;
 const wake=moving?1:Math.min(1,u+v+h+d*4);
 const spring=name==='crawl'?[0,0,0,-2,-3,5,10,6,0,-2,0,0,0,0][j]:0;
 const stretch=R(moving?9+1.6*f.bob+e*9+spring:0);
 const root=[R(-7*h+v*5),-stretch-2+R(15*d)];
 const q=local(root);
 const tongue=name==='tongue',jaw=name==='jaws',crawl=name==='crawl';
 const mouth=q(0,-33);
 function jamb(side){
   const top=q(20*side,-53);
   const strain=wake*(1-Math.min(1,v*1.5+u));
   const knuckle=at(top,side*(4+R(wake*10+strain*6*g.lag(side+1)))+(crawl?v*17:0),19-(crawl?u*19:0)+strain*4*sin(a+side));
   const wrist=q(side*20+(crawl?v*30:0),-3-wake*11);
   stem(top,knuckle,4,6,stone);stem(knuckle,wrist,5,4,stone);
   for(const [p,b] of [[top,knuckle],[knuckle,wrist]]){
     const facet=along(p,b,.38);
     g.stroke([at(facet,-2,0),facet,at(facet,1,3),at(facet,3,5)],stone[1]);
     line(at(facet,-1,1),at(facet,0,4),stone[5]);
   }
   for(const p of [along(top,knuckle,.1),along(top,knuckle,.92),wrist]){
     gem(p,5,A);gem(p,2.6,wake>.5?C:K);
     dot(at(p,-1,-1),A[5]);
   }
   if(wake>.2){
     const t=claw(wrist,crawl?75+v*18:31,stone,1.6);
     if(side>0&&crawl)hit(knuckle,t,7);
   }
 }
 if(moving)for(let s of [-1,1]){
   const phase=(j+(s===1?0:4))%8;
   const foot=[14*s+(walk?[4,2,0,-2,-4,-2,0,2][phase]:0),-4-e*6-(walk?[0,0,0,0,0,3,5,2][phase]:0)];
   if(spring>0){foot[0]+=R(s*spring*.7);foot[1]-=spring+3}
   const leg=q(s*11,-4),knee=at(leg,11*s,4);
   stem(leg,knee,4,3,A);stem(knee,foot,3,2,stone);claw(foot,76,stone,1.2);
 }
 cut(root,[[-23,0],[-23,-52],[-20,-61],[-13,-70],[0,-82],[14,-70],[21,-60],[23,-52],[23,0]],stone);
 cut(root,[[-18,-1],[-18,-53],[-13,-63],[0,-75],[12,-64],[18,-53],[18,-1]],A);
 cut(root,[[-16,0],[-16,-52],[-12,-62],[0,-72],[11,-62],[16,-52],[16,0]],H);
 for(let x=-12;x<16;x+=4)line(q(x,-65+abs(x)),q(x,-1),H[0]);
 for(const [x,y,n] of [[-14,-25,5],[-6,-37,7],[2,-22,6],[10,-33,8],[6,-54,4]]){
   g.stroke([q(x-1,y-n),q(x-1,y-3),q(x+1,y),q(x,y+3),q(x,y+n)],H[1]);
   line(q(x,y-3),q(x+1,y-1),H[3]);dot(q(x-1,y),H[0]);
 }
 for(let s of [-1,1]){
   const arch=[q(0,-76),q(12*s,-66),q(19*s,-54)];
   cord(arch,G);cord([q(0,-68),q(10*s,-60),q(15*s,-51)],A);
   g.stroke([q(3*s,-69),q(6*s,-69),q(10*s,-65),q(10*s,-63),q(7*s,-66)],G[2]);
   cut(q(s*20,-54),[[-5,1],[-3,-6],[0,-14],[3,-6],[5,1]],stone);
   for(let y of [-48,-12]){
     const start=q(s*17,y),end=q(s*3,y);
     stem(start,end,2.7,1.6,K);
     for(let n of [-1,1]){
       g.stroke([q(s*12,y),q(s*8,y+4*n),q(s*5,y+4*n),q(s*6,y+2*n)],S[2]);
       dot(q(s*7,y+3*n),S[4]);
     }
     gem(end,2,A);dot(q(s*11,y),G[3]);
   }
 }
 if(wake>.05){
   const width=R(3+10*wake),depth=R(2+10*wake+(jaw?13*u:0));
   cut(mouth,[[-width,-depth+3],[-4,-depth-2],[6,-depth],[width,-depth+2],[width,depth-2],[3,depth+2],[-width+1,depth-1]],blood);
   cut(mouth,[[-width+2,-depth+6],[-3,-depth+3],[width-1,-depth+5],[width-1,depth-2],[3,depth],[-width+2,depth-3]],K);
   for(let s of [-1,1])teeth(at(mouth,-width+1,(depth-4)*s),Math.floor(width*.65),3,6,-s);
   if(tongue){
     const length=11+56*v;
     let tail=mouth;
     for(let i=1;i<=8;i++){
       const t=i/8,p=at(mouth,t*length,10*sin(t*PI)+u*12*t-8*v*t);
       stem(tail,p,5-2*t,5-2.4*t,Z.pink);if(i>1)hit(tail,p,4);tail=p;
     }
     claw(tail,101,blood,.9);
   }
   if(jaw)for(const s of [-1,1]){
     const hinge=at(mouth,5,(depth-4)*s),q=local(hinge,90-s*(4-23*u+16*v)),n=7+30*v+6*u;
     cut(hinge,[[-3,-4],[n,-4],[n+4,0],[n,3],[0,4]],Z.pink,90-s*(4-23*u+16*v));
     teeth(q(1,-2*s),Math.floor(n/3),3,5,-s,90-s*(4-23*u+16*v));hit(hinge,q(n,0),5);
   }
 }
 for(let s of [-1,1])jamb(s);
 const knocker=q(0,-51-10*wake);
 gem(knocker,7,G);gem(knocker,5,K);
 if(wake>.05){
   const pupil=at(knocker,R(sin(a)*1.3),R(1.5*g.lag(1)));
   gem(knocker,4,C);eye(knocker,F,2);
   line(at(pupil,0,-2),at(pupil,0,2),INK);dot(at(pupil,-1,-1),F[5]);
   for(const s of [-1,1]){
     const tooth=at(knocker,5*s,3);
     cut(tooth,[[-2,-1],[2,-1],[1,4],[0,7]],A,90+s*g.lag(1)*32);
   }
 }else{
   const swing=R(1.3*sin(a));
   gem(knocker,3,A);cord([q(-4,-50),q(-5+swing,-44),q(swing,-40),q(5+swing,-44),q(4,-50)],G);
 }
 return finish([root[0]-19,root[1]-69,38,69]);
}

const ratMask=[
 '.........e..',
 '...233..35..',
 '.1234543445.',
 '1233443433r.',
 '233441132225',
 '.1221..1..1.',
 '.2.3...2.3..'];
function rats(g,f){
 const {cut,line,stem,gem,dot,stroke,cord,hit,trail,finish}=g;
 const {a,bob,walk,atk,load:u,fire:v,death:d,hurt:h,dodge:e,name}=f;
 const flatten=name==='carpet'?v:0;
 const scatter=name==='swarm'?v:0;
 const shrink=Math.max(flatten,d,e*.7);
 const base=[-7*h+4*v,-10];
 const center=at(base,2-4*u,-R((1-shrink)*30+2*bob));
 const crown=at(center,2-6*h+9*scatter,-R(17-12*shrink));
 function rat(p,flip=false,w=0,r=Z.rat){
   const s=flip?-1:1,q=(x,y)=>at(p,s*(x-6),y-3);
   stroke([q(0,3),q(-3,3+sin(a+w)*2),q(-6,3+cos(a+w)*2),q(-7,5)],Z.pink[3]);
   for(let y=0;y<7;y++)for(let x=0;x<12;x++){
     const c=ratMask[y][x];if(!c||c==='.')continue;
     dot(q(x,y),c==='e'?Z.pink[3]:c==='r'?F[4]:r[+c]);
   }
 }
 // Foreground rats have their own profiles. Pale hooked tails lie on the
 // velvet and lead into the dark rump, rose ears and a jutting muzzle.
 function leadingRat(p,s,w){
   const q=(x,y)=>at(p,s*x,y);
   const whip=R(3*sin(a+w)+5*g.lag((w+1)%3));
   const tail=[q(-5,1),q(-10,2),q(-14,6),q(-20,6+whip*.65),q(-23,4+whip),q(-21,2+whip)];
   stroke(tail.map(b=>at(b,0,1)),INK);stroke(tail,Z.pink[4]);
   cut(p,[[-7*s,2],[-6*s,-2],[-2*s,-5],[3*s,-4],[5*s,-2],[8*s,-2],[10*s,0],[14*s,1],[13*s,3],[6*s,4],[2*s,3],[-2*s,4]],Z.wolf,90,-1);
   gem(q(3,-4),2.7,Z.pink,1);
   line(q(1,-5),q(4,-6),bone[5]);dot(q(3,-4),Z.pink[1]);
   line(q(7,-1),q(10,1),INK);dot(q(8,0),F.at(-1));dot(q(9,0),F[3]);
   line(q(13,1),q(14,2),Z.pink[4]);line(q(11,3),q(11,4),W[4]);
   line(q(4,4),q(7,4),Z.pink[4]);
 }
 const bulk=R((1-shrink)*6)+2;
 for(let side of [-1,1]){
   const l=at(center,side*7,1);
   const paw=at(l,side===1?15+v*(scatter?21:26)-u*15:-12,6+u*12-v*8);
   for(let i=0;i<6;i++){
     const p=at(along(l,paw,i/5),0,R(4*sin(i*.65+a)));
     rat(p,side<0,i);
   }
   if(side>0){
     if(name==='vermin'){hit(l,paw,6);trail(l,35,53,112,4)}
     if(scatter||name==='swarm')hit(paw,at(paw,4,0),5);
   }
 }
 if(shrink<.83){
   g.cloth(at(center,-11,-8),at(center,10,-8),at(base,-18-bob*3,7),at(base,10,8),M.wine,5,3);
   const staff=at(center,16,1);
   const top=at(staff,v*12+u*3+6*g.lag(1),-21+u*5);
   stem(at(staff,-3,24-14*e),top,1.8,1.4,A);gem(top,4,G);gem(top,2,C);
   for(const s of [-1,1]){
     stroke([at(top,0,6),at(top,5*s,1),at(top,4*s,-3),at(top,2*s,-5)],A[4]);
   }
   const silk=at(top,4+8*g.lag(1),11);
   stroke([at(top,4,1),silk,at(silk,4*g.lag(2),6)],C[3]);
   dot(at(top,-1,-1),F[5]);
 }
 for(let y=0;y<bulk;y++){
   const t=y/(bulk-1),p=at(along(base,crown,t),-2,1);
   const count=Math.max(2,R(4-2*t+shrink*5));
   for(let i=0;i<count;i++){
     const offset=(i-(count-1)/2)*(8+shrink*3);
     const wave=sin(a+y+i*2);
     rat(at(p,offset+2*wave+R(flatten*9),R(1.6*cos(a+y+i)+3*(1-t))),i===0,i+y,(i+y)%4===0?Z.wolf:Z.rat);
   }
 }
 if(name==='carpet')hit([0,-9],[12+31*flatten,-8],7);
 if(shrink<.83){
   // A mantle breaks the rat mass into a collar, robe and two sleeves.
   const collar=at(crown,0,12);
   const hem=at(base,-21-R(bob*2)+R(4*g.lag(1)),7);
   g.cloth(at(collar,-9,1),at(collar,2,0),hem,at(base,-2,4),C,4,3);
   stroke([at(collar,-8,2),at(along(collar,hem,.6),-4,-1),at(hem,2,-3),at(hem,9,-1),at(hem,15,-4)],A[4]);
   const crest=at(along(collar,hem,.51),2,1);
   stroke([at(crest,-2,-3),at(crest,0,-1),at(crest,2,-3),at(crest,0,2),at(crest,0,4)],G[2]);
   cord([at(collar,-9,2),at(collar,1,7),at(collar,10,3)],G);
   gem(at(collar,1,7),3,V);
   cut(crown,[[-6,4],[1,2],[7,6],[13,8],[11,12],[7,11],[3,14],[-5,10]],Z.rat,90,1);
   gem(at(crown,-3,5),3,Z.pink);dot(at(crown,5,7),F.at(-1));
   line(at(crown,1,4),at(crown,6,6),Z.rat[1]);
   dot(at(crown,12,8),Z.pink[4]);
   for(const s of [-1,1])stroke([at(crown,8,9),at(crown,13,9+s),at(crown,17,9+s*3+R(g.lag(1)*2))],bone[3]);
   line(at(crown,6,10),at(crown,13,10),INK);line(at(crown,10,10),at(crown,10,12),W[4]);
 }
 if(shrink<.68){
   const fore=at(center,22+v*(scatter?21:26)-u*15,7+u*12-v*8);
   const shoulder=at(center,7,-2);
   stem(shoulder,fore,6,4,M.wine);
   gem(along(shoulder,fore,.65),4,A);
   leadingRat(fore,1,0);
   leadingRat(at(center,-14,6+R(1.3*bob)),-1,2);
   leadingRat(at(base,9,-8+R(1.7*cos(a))),1,4);
   leadingRat(at(base,-8,3+R(1.6*bob)),-1,5);
 }else for(const s of [-1,1])leadingRat(at(base,27*s+7*flatten,2),s,s+2);
 const tilt=93+6*bob+12*g.lag(1);
 const q=local(crown,tilt);
 cut(crown,[[-10,-10],[-5,-6],[0,-13],[4,-6],[11,-10],[7,-1],[-7,0]],G,tilt);
 for(const s of [-1,1]){
   dot(q(5*s,-4),V[1]);dot(q(6*s,-4),V[3]);dot(q(9*s,-10),G[4]);
 }
 line(q(-7,-3),q(7,-3),A[1]);gem(q(0,-4),2.3,C);
 if(shrink>.9)for(let s of [-1,1])rat(at(crown,s*(39+20*d),4),s<0,4);
 return finish([base[0]-15-21*shrink,crown[1]-5,31+50*shrink,-crown[1]+4]);
}


// A crawling hand and its ceiling partner. The index curls against the
// thumb before the flick, while the remaining fingers bear the weight.
function hands(g,f){
 const {cut,line,stem,gem,dot,cord,stroke,hit,trail,finish}=g;
 const {a,j,bob,load:u,fire:v,dodge:e,hurt:h,death:d,walk,name}=f;
 const clap=name==='clap',flick=name==='flick',cast=name==='sigil';
 let near,far;
 for(const overhead of [true,false]){
   const sign=overhead?-1:1;
   const center=[R((overhead?-5:1)+clap*(v*34-u*10)+flick*(v*11-u*7)+cast*v*9-10*h),R(-35+sign*(19+2*bob-clap*13*v+clap*u*6-8*e-9*cast*u)+d*(overhead?40:8))];
   const q=(x,y)=>at(center,x,y*sign);
   if(overhead)far=center;else near=center;
   const skin=overhead?L:Z.harpySkin;
   cut(center,[[-16,-5],[-4,-10],[7,-11],[15,-6],[17,2],[11,8],[-1,9],[-14,5]],skin,90);
   cut(q(-15,0),[[-6,-9],[0,-6],[2,6],[-7,10],[-10,6],[-8,-5]],M.wine,90);
   const streamer=at(q(-22,0),-6+4*g.lag(1),sign*8*g.lag(overhead?1:2));
   const tassel=at(streamer,-4,sign*(3+5*g.lag(2)));
   cut(streamer,[[-4,-4],[3,-2],[8,-5],[9,3],[0,2],[-3,5],[-1,0]],C,90-21*sign*g.lag(1));
   g.link(q(-18,1),tassel,A,3*sign);gem(tassel,2.6,V);
   for(let k=-1;k<=1;k++)line(q(-22,k*5),q(-17,k*3),C[3]);
   stem(q(-14,-7),q(-15,7),3,3,G);
   gem(q(-14,-1),3.1,V);dot(q(-15,-2),W.at(-1));
   stroke([q(-9,-3),q(0,-2),q(5,-7)],M.wine[2]);
   stroke([q(-9,3),q(-2,2),q(5,6)],M.wine[2]);
   const pulse=Math.min(1,cast?(u+v):f.live*.7),signet=q(0,-1);
   gem(signet,4.5,A);gem(signet,3.4,pulse>.5?O:C);
   line(q(-2,-1),q(2,-1),pulse>.5?O[4]:C[4]);line(q(0,-3),q(0,1),pulse>.5?W[5]:G[3]);
   for(let i=0;i<4;i++){
     const index=i===3,step=(j+i*2+(overhead?3:0))%8;
     const anchor=q(i*6-6,4),length=[11,13,14,16][i];
     let an=(overhead?180:0)+sign*(11+i*10+R(4*sin(a+i)));
     if(index&&flick)an+=sign*(v*58-u*86);
     if(cast)an+=sign*(u*33+v*(i*26-10));
     if(clap)an+=sign*(70*v-20*u);
     if(!index)an+=sign*(i+1)*10*g.lag(3-i);
     const mid=end(anchor,length*.55,an),bend=end(mid,length*.46,an-sign*25);
     const target=q(i*9-8+(walk?[4,2,0,-2,-4,-6,-2,3][step]:0),abs(center[1]+(overhead?69:1))-(walk?[2,0,0,0,0,2,6,5][step]:0));
     const curl=clap||cast||index&&flick?Math.min(1,(u+v)*1.65):Math.max(e,d);
     const n=along(target,end(bend,length*.42,an-20*sign),curl);
     n[1]=Math.min(-3,n[1]);
     const kn=along(ikp(anchor,target,length*.68,length*.83,sign).mid,mid,curl);
     const ridge=q(i*4-5,-5+R(2*sin(a+i+(overhead?1:0))));
     const tendon=along(anchor,kn,.28);
     if(i!==1)stroke([ridge,at(anchor,-1,-2*sign),tendon],skin[3]);
     line(at(anchor,-2,-3*sign),at(anchor,1,-2*sign),skin[1]);
     stem(anchor,kn,3.8,3,skin);stem(kn,n,3,1.65,skin);
     gem(kn,2.7,skin);
     const ring=along(anchor,kn,.6);gem(ring,i===2?3:2.4,G);dot(at(ring,-1,0),i===1?V.at(-1):T.at(-1));
     stem(along(kn,n,.8),n,1.6,1.1,bone);
     if(index){
       if(flick){
         hit(kn,n,5);trail(anchor,length*1.42,an-sign*46,an,3);
       }else if(cast)hit(kn,n,4);
     }
   }
   const hook=q(11,-6),top=q(22+v*6,-12+7*v-2*u),tip=q(29+v*4,-6+6*u+4*v);
   stem(hook,top,5,3,skin);stem(top,tip,3,2,skin);
   stem(along(top,tip,.7),tip,2,1,bone);
   if(clap)hit(center,tip,8);
 }
 return finish([Math.min(far[0],near[0])-14,far[1]-12,Math.abs(far[0]-near[0])+34,Math.max(16,near[1]-far[1]+25)]);
}

function basilisk(g,f){
 const {cut,stem,paw,gem,line,dot,eye,teeth,cord,trail,hit,finish}=g;
 const {a,j,bob,load:u,fire:v,hurt:h,dodge:e,death:d,name}=f;
 const sweep=name==='tail',seed=name==='pods',glare=name==='gaze';
 const y=R(-21+bob*1.5+4*u+10*d-7*e);
 const hip=[-17,y],sh=[16+v*4,y-3+5*h],head=at(sh,12-u*7-h*12+v*5,-8-6*u+v*3);

 const tail=[hip];
 const angle=sweep?265-58*u-158*v:259;
 for(let i=1;i<=7;i++){
   const sway=sweep?1-Math.min(1,u+v*1.5):1;
   const n=angle+14*sin(a*(sweep?.8:1)-i*.66)-i*5+(sweep?u*2*i:0)+sway*8*g.lag(Math.floor(i/3));
   const b=end(tail.at(-1),10,n);
   b[1]=Math.min(b[1],-11);tail.push(b);
 }
 function mace(){
   for(let i=0;i<7;i++){
     stem(tail[i],tail[i+1],7-i*.63,5-i*.5,scales);
     const bar=local(tail[i],angOf(tail[i],tail[i+1]));
     g.stroke([bar(1,-2),bar(5,-1),bar(7,1)],scales[1]);
     line(bar(2,2),bar(6,3),T[3]);
     gem(tail[i+1],4.7-i*.38,A);
     if(sweep&&i>2)hit(tail[i],tail[i+1],5);
   }
   const pivot=tail.at(-1);
   for(let i=0;i<6;i++){
     const an=i*60+R(a*180/PI)+R(g.lag(2)*30);
     cut(pivot,[[4,-3],[14,0],[4,3]],A,an);
     const barb=local(pivot,an);line(barb(7,-1),barb(13,0),G[3]);
   }
   gem(pivot,8,K);gem(pivot,5,A);gem(pivot,3,T);
   if(sweep){hit(tail[6],pivot,10);trail(hip,64,angle+33,angle,6)}
 }
 if(!(sweep&&v>.6))mace();
 for(let near of [false,true]){
   for(let front of [false,true]){
     const side=near===front?1:-1,p=front?sh:hip;
     paw(at(p,side*2,3),11,(near?0:4)+(front?4:0),[(front?20:-20)+5*side,-4-7*e],front,near,scales);
   }
   if(near)break;
   cut(hip,[[-8,2],[-4,-9],[8,-14],[18,-11],[29,-11],[37,-13],[44,-6],[41,6],[34,9],[20,11],[7,8],[-2,5]],scales,angOf(hip,sh));
   for(let n=0;n<6;n++){
     const q=at(along(hip,sh,(n+.5)/6),0,3+R(bob));
     cut(q,[[-4,0],[-1,-4],[4,-2],[3,3],[0,6],[-3,3]],scales);
     g.stroke([at(q,-3,1),at(q,0,3),at(q,2,1)],scales[4]);
   }
   for(let i=0;i<7;i++){
     const ripple=seed&&i===6?1.7*sin(i+a*.2):2*sin(i+a)+g.lag(Math.floor((6-i)/2))*2;
     const base=at(along(hip,sh,i/6),-1,-9+R(ripple));
     cut(base,[[-6,-4],[-2,-6],[4,-4],[6,3],[1,12],[-5,5]],i%2?T:scales,90);
     g.stroke([at(base,-3,1),at(base,1,6),at(base,3,4)],i%2?T[3]:scales[4]);
     line(at(base,1,6),at(base,1,9),scales[1]);
     cut(base,[[-3,-1],[-7,-10-u*5],[2,-6],[3,1]],A);
     const bud=at(base,-5,-9-u*4);
     gem(bud,2.4,i%2?C:G);
     if(seed&&i===6)hit(base,bud,4);
   }
 }
 stem(sh,head,8,7,scales);
 for(let i=0;i<7;i++){
   const span=glare?(u+v)*.95:seed?.5*u:.15;
   const direction=160+i*(13+span*9)+sin(a+i)*4+g.lag(i%3)*10;
   const root=at(head,-3,-3+i*.6);
   const endPt=end(root,13+span*11,direction);
   cut(root,[[0,-2],[9,-4],[13+span*11,0],[7,5],[0,3]],i%2?Z.pink:C,direction);
   const vein=local(root,direction);
   g.stroke([vein(2,0),vein(7,-1),vein(11+span*9,0)],i%2?Z.pink[2]:C[2]);
   line(vein(6,-1),vein(9,-3),i%2?Z.pink[4]:C[3]);
   if(i%2===0)gem(along(root,endPt,.7),2,G);
 }
 cut(head,[[-9,-7],[-1,-10],[7,-5],[16,-3],[18,3],[12,7],[3,6],[-5,4]],scales);
 cut(head,[[-6,0],[3,-4],[12,-3],[15,-1],[7,0],[1,4]],T);
 line(at(head,5,3),at(head,16,2),INK);
 teeth(at(head,7,3),4,2,3,1);
 g.stroke([at(head,-5,-5),at(head,-1,-7),at(head,6,-5),at(head,8,-4)],scales[5]);
 g.stroke([at(head,-3,1),at(head,1,2),at(head,4,0)],T[4]);
 gem(at(head,3,-3),2.7,A);line(at(head,13,-1),at(head,15,0),scales[1]);
 eye(at(head,3,-3),F,glare&&v?2:1);dot(at(head,14,-2),INK);
 if(glare)hit(at(head,3,-3),at(head,6,-3),4);
 if(sweep&&v>.6)mace();
 return finish([hip[0]-7,head[1]-10,head[0]-hip[0]+19,-head[1]+8]);
}

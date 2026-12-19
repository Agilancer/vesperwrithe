import {HERO as P, INK as I} from './palette.mjs';
import {Img,grid,clamp,lerp} from './px.mjs';
import {ribbon,dir,add,sub,len,vlerp} from './rig.mjs';
const {sin,cos,PI,round:R}=Math,rad=PI/180;
const line=(L,a,b,c)=>L.line(...a,...b,c),pt=(L,a,c)=>L.px(...a.map(R),c);
import {ease,at,pose} from './straker_keys.mjs';
const {scarf:V,steel:S,smear:U,gold:G,coat:C,iron:B,lining:M}=P;
const polar=(r,deg)=>[r*cos(rad*deg),r*sin(rad*deg)];
const curve=(t,arr)=>at(t,arr.map(([k,v])=>[k,{v}]),{}).v;
const dot=(L,q,c)=>pt(L,q,c);
function star(L,q,r,color=U){
 if(r<.7)return;const [x,y]=q.map(R),d=R(r);
 L.hline(x-d,x+d,y,color[1]);L.vline(x,y-d-1,y+d+1,color[1]);
 if(d>=3){L.rect(x-1,y-1,3,3,color[2]);L.hline(x-d+1,x+d-1,y,color[2]);L.vline(x,y-d+1,y+d-1,color[2]);}
 L.px(x,y,U[3]);
}
function stroke(L,a,b,c,w=1){
 if(w===1)line(L,a,b,c);else ribbon(L,[a,b],[w,w],()=>c)
}
function crescent(L,center,r,from,to,w,pal){
 for(let [offset,width,c] of [[0,w,pal[0]],[1,w*.72,pal[1]],[1.2,w*.29,pal[2]],[1,.75,pal[3]]]){
  const n=28,pts=[],ww=[];
  for(let i=0;i<=n;i++){
   let f=i/n;
   pts.push(add(center,polar(r+offset*width*.39+f*2,lerp(from,to,f))));
   ww.push((i===0||i===n)?.3:Math.max(.7,width*sin(f*PI)**.72));
  }
  ribbon(L,pts,ww,()=>c);
 }
}
function plume(L,base,tip,w,ink,palette,curve=1){
 const v=sub(tip,base),m=len(v)||1,n=[-v[1]/m,v[0]/m],a=(f,x)=>add(vlerp(base,tip,f),n,(x+curve*sin(f*PI)*.32)*w);
 const [dark,mid,hot]=palette;
 const pts=[a(0,-.1),a(.22,-.5),a(.64,-.38),a(1,0),a(.6,.32),a(.46,.03),a(.48,.38),a(.25,.5),a(0,.14)];
 L.poly(pts,dark);
 L.poly([a(0,0),a(.26,-.46),a(.61,-.32),a(.98,0),a(.5,.03)],mid);
 line(L,a(.12,-.29),a(.5,-.42),hot);line(L,a(.32,.02),a(.88,0),ink);
}
export function wingbeat(F,p,t){
 const age=p.flap;
 if(age<0||age>40)return;
 const L=F.layer(), T=v=>F.P(v),A=age;
 if(A<19){
  const tilt=curve(A,[[0,-60],[3,-44],[6,-19],[10,22],[14,62],[19,84]]),scale=curve(A,[[0,.25],[3,.95],[6,1],[11,.93],[15,.56],[19,.12]]);
  for(let sign of [1,-1]){
   let z=sign===1?.87:1;
   const pivot=T(add(F.g.neck,[-1,7]));
   const wing=(x,y)=>{x*=z*scale;y*=scale;return add(pivot,[sign*(cos(tilt*rad)*x-sin(tilt*rad)*y),sin(tilt*rad)*x+cos(tilt*rad)*y])};
   const darks=[B[0],B[1],S[1]],blues=[B[1],S[0],U[0]];
   L.poly([[0,0],[12,-9],[27,-12],[46,-7],[35,12],[14,17],[3,10]].map(d=>wing(...d)),I);
   for(let i=8;i>=0;i--){
    let tip=wing(68-i*6.8, -13+7.4*i-.36*i*i),base=wing(27-2.9*i,-9+1.9*i);
    plume(L,base,tip,scale*(9-i*.28),B[0],i%2?darks:blues,sign===1?1:-1);
   }
   for(let i=6;i>=0;i--)plume(L,wing(9-i, -4+i*1.1),wing(43-5.2*i,-6+6*i-.32*i*i),8*scale,S[1],[B[0],S[0],U[0]],sign===1?1:-1);
   for(let i=5;i>=0;i--)plume(L,wing(1,3),wing(28-3.2*i,-10+i*4.5),6*scale,S[0],[B[1],V[1],V[2]]);
   const arc=[[0,1],[8,-7],[19,-12],[27,-12],[45,-9],[64,-13]].map(a=>wing(...a));
   ribbon(L,arc,[3,5,5,4,2,1],(s,d)=>Math.abs(s)>.5?U[0]:S[0]);
   for(let i=0;i<arc.length-1;i++)line(L,arc[i],arc[i+1],i<2?S[3]:S[2]);
   if(A<10)star(L,wing(19+4*A,-11),3-A*.24);
  }
  L.outline(I);
 }
 for(let i=0;i<18;i++){
  let f=(A-5-i%6)/27;if(f<0||f>1)continue;
  const s=i%2?1:-1,k=PI*2*f+i*2.3;
  const start=T([s*(14+(i*23%37)+sin(k)*6+f*14),-46+(i*13%28)+f*48+(p.dy+118)*.45]);
  plume(L,start,add(start,polar(10*(1-f)+2,90+sin(k)*78)),3.5,I,[B[0],S[1],U[1]]);
 }
 F.img.blit(L,0,0,{under:true});
}
function blade(L,hand,ang,length,drawn,free,glint=0){
 const u=polar(1,ang),v=[-u[1],u[0]],A=(x,y=0)=>add(add(hand,u,x),v,y),l=(x,y,x2,y2,c)=>line(L,A(x,y),A(x2,y2),c),Q=(c,...p)=>L.poly(p.map(d=>A(...d)),c);
 let r=4+drawn*(length-4);
 if(drawn<=.01)return;
 if(drawn>.04){
  Q(S[2],[3,-1.55],[r-3,-1.05],[r+.3,0],[r-3,1.25],[3,1.65]);
  Q(U[0],[4,0],[r-4,0],[r,0],[r-3,1.05],[4,1.55]);
  l(4,-1,r,0,S[4]);l(6,.4,r-5,.32,S[1]);l(5,-.12,8,-.12,G[2]);
  if(glint)star(L,A(glint*r),3.8*sin(glint*PI));
 }
 l(-5,0,4,0,P.leather[3]);l(-6,0,-4,0,G[2]);
 for(let sign of [-1,1]){
  l(2,0,3.5,sign*4,G[1]);l(3,0,4,sign*4,G[3]);l(4,sign*4,5,sign*5,G[2]);
  dot(L,A(5,sign*5),G[4]);
 }
 dot(L,A(3),V[4]);dot(L,A(-6),G[4]);
}
export function sword(F,name,t,p,handAt){
 const throwA=handAt("catch",24),throwB=handAt("catch",56);
 const H=F.anchors.hand.map(Math.floor),L=F.layer(),E=F.layer(),T=q=>F.P(q);
 let a=0,q=H,w=1,span=33,flash=0,free=false;
 if(name==='catch'){
  w=ease(t,6,17)-ease(t,95,105);
  a=curve(t,[[5,-10],[17,28],[24,-28],[56,-28],[61,9],[71,-76],[82,-76],[96,15],[105,12]]);
  if(t>=24&&t<=56){
   const f=(t-24)/32;
   free=t>24&&t<56;
   a=-28+720*f;
   // Toss around the centre of mass, returning the pommel to a moving palm.
   const centre=add(add(vlerp(throwA,throwB,f),polar(11,-28)),[7*sin(f*PI),-41*4*f*(1-f)]);
   q=add(centre,polar(-11,a));
   if(f>.02&&f<.99)crescent(E,T(centre),20,a-81,a-4,2.2,[V[1],U[0],U[1],U[2]]);
   if(f>.17&&f<.88)star(E,T(add(centre,polar(22,a))),2);
  }
  if(t>=70&&t<=84)flash=(t-70)/14;
  if(t>=55&&t<62)star(E,T(add(q,[4,0])),4-Math.abs(t-56)*.85,G);
 }else if(name==='guard'){
  w=ease(t,10,21)-ease(t,76,90);
  a=curve(t,[[10,9],[24,32],[30,27],[36,-43],[39,-65],[42,-74],[49,-35],[59,-23],[73,13],[89,14]]);
  if(t>=32&&t<40)crescent(E,T(q),29,Math.max(a,21-(t-32)*5),a,3.5,U);
  const hit=add(handAt('guard',39),polar(15,-65));
  if(t>=39&&t<=54){
   const z=t-39,point=T(add(hit,z<0?[-z*6.3,-z*.28]:[z*5.1,-z*3.35])),v=z<0?[1,-.04]:[-1,.66];
   if(z>0&&z<9){
    const cols=z<0?[M[2],P.rust[2],G[3]]:U;
    E.poly([add(point,[0,-2]),add(point,v,20),add(point,[0,2])],cols[0]);
    line(E,point,add(point,v,13),cols[1]);line(E,point,add(point,v,5),cols[2]);
    star(E,point,2,z<0?G:U)
   }
   if(z>=0){
    const center=T(hit);
    for(let i=0;i<24;i++){
     const angle=i*137.51,len=(1+z)*(.9+(i%9)*.35);
     const tip=add(add(center,polar(len,angle)),[0,.105*z*z]);
     if(z<7+i%9)line(E,tip,add(tip,polar(-Math.max(1,7-z*.44),angle)),i%2?G[z<5?4:2]:U[z<4?3:1])
    }
    star(E,center,11-z*1.99,G);
   }
  }
 }else{
  a=90;span=31;w=ease(t,10,24)-ease(t,123,140);
  if(t>=43&&t<58)star(E,T([12,-2]),7-(t-43)*.5,G);
  if(t>=93&&t<107)flash=1-(t-93)/14;
 }
 if(w<=0)return;
 const h=T(q);
 blade(L,h,a,span,w,free,flash);
 L.outline(I);
 if(!free)L.rect(h[0]-1,h[1]-1,3,3,0);
 F.img.blit(L,0,0);F.img.blit(E,0,0);
 F.weapon={hand:H,grip:q,angle:a,free,reach:span*w};
}
function seal(F,t){
 if(t<43||t>126)return;
 const L=F.layer(),T=q=>F.P(q),base=T([0,-41]);
 let f=ease(t,43,65),fade=ease(t,104,126),r=39*f;
 if(r<1)return;
 const ring=(rr,c,steps=96,phase=0)=>{
  for(let j=0;j<steps;j++)line(L,add(base,polar(rr,j*360/steps+phase)),add(base,polar(rr,(j+1)*360/steps+phase)),c);
 };
 // A twelve-lancet rose window grows outwards from the hilt.
 const angle=t*.26;
 for(let j=0;j<12;j++){
  let theta=j*30+angle;
  const d=(a,s)=>add(base,polar(s*r,theta+a));
  let pts=[d(0,.32),d(-12,.58),d(-10,.74),d(0,.91),d(10,.74),d(12,.58)];
  L.poly(pts,j%2?V[1]:S[0]);
  L.poly([d(0,.47),d(-8,.68),d(0,.87),d(8,.68)],j%2?V[2]:U[0]);
  for(let k=0;k<pts.length;k++)line(L,pts[k],pts[(k+1)%6],k===2||k===3?G[3]:G[1]);
  line(L,d(0,.34),d(0,.73),S[3]);dot(L,d(0,.78),G[4]);
  line(L,d(15,.38),d(15,.98),V[3]);
  line(L,d(0,.99),d(0,1.12),G[2]);
  if(f>.97)star(L,d(0,1.12),2+sin(t*.19+j),G);
 }
 ring(r,G[2]);ring(r*.94,S[2]);ring(r*.33,G[3]);ring(r*.39,V[3]);
 for(let k=0;k<2;k++){
  const ar=69*(1-.24*k)*ease(t,43+k*6,58+k*6);
  let a;for(let i=0;i<=180;i++){
   const b=T([12+ar*cos(i*2*rad),-1+.069*ar*sin(i*2*rad)]);
   if(i>0)line(L,a,b,k?V[3]:G[2]);a=b
  }
 }
 for(let j=0;j<32;j++){
  let z=(t+j*7)%36,x=(j*41%113)-53;
  if(t-44<z)continue;
  let tip=T([x,-z*(.8+(j%5)*.23)]);line(L,tip,add(tip,[0,j%4]),j%2?G[3]:V[4]);
 }
 if(fade>0)for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++)if((x*3+y*7)%13<fade*13)L.px(x,y,0);
 F.img.blit(L,0,0,{under:true});
}
const birds=[
`..3.......2...
..23.....32...
..123...321...
...112.321....
...101221...3.
....1000111e1b
....11100011..
..31000111....
.21..11.......`,`
...........3...
.33322..2211e1b
..13322100011..
...11100011....
..310001111....
.21..11223332..
........112233.`,`
...........3..
......22111e1b
....31000011..
..311000111...
.21..11012....
.....110122...
....2100112...
....21..012...
...32....12...
...3.....3....`].map(s=>grid(s,{'0':I,'1':B[1],'2':S[1],'3':U[1],e:G[3],b:S[2]}).outline(I));
function flock(F,p,t){
 if(t<18||t>=76)return;
 const f=p.fade;
 if(f>0){
  // Shed the coat in hard diagonal bands of thread.
  const L=F.img,b=L.bounds();
  for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){
   const k=y*L.w+x;if(!L.d[k])continue;
   const z=(y-b.y)/b.h*.47+.1*sin(x*.24+y*.39)+((13*x+27*y)%31)*.012+.08;
   const m=(t<37?z:1-z)-f;
   if(m<=0||f>=.999)L.d[k]=0;else if(m<.09)L.d[k]=m<.04?V[4]:V[2];
  }
 }
 const Q=F.layer();
 for(let j=0;j<13;j++){
  const age=t-18-j*.88,k=age/(36+j%5);if(k<=0||k>1)continue;
  const s=sin(PI*k);
  const x=25-50*ease(k,0,1)+p.dx*.46+(j-6)*5.5*s+sin(j*5)*s*6;
  const y=-33+(j%5-2)*6-cos(j*1.75)*21*s-s*7+sin(t*.4+j)*3;
  const bird=birds[[0,1,2,1][Math.floor((t*1.1+j*2)/3)%4]];
  const a=F.P([x,y]);
  line(Q,add(a,[5,1]),add(a,[5+13*s,1]),V[2]);
  if(s<.22)star(Q,a,3);else Q.blit(bird,...add(a,[-7,-5]),{flip:true});
 }
 for(let i=0;i<21;i++){
  const z=(t-21-i)/33;
  if(z<0||z>1)continue;
  const a=F.P([24+p.dx*.46-2*i-z*9,-16-(i*13%33)+z*17]);
  plume(Q,a,add(a,polar(8*(1-z)+2,65+sin(z*6+i)*75)),3,I,[B[0],S[0],U[1]]);
 }
 F.img.blit(Q,0,0);
}
export function magic(F,name,p,t,handAt){
 if(name==='double')wingbeat(F,p,t);
 if(name==='oath')seal(F,t);
 if(['catch','oath','guard'].includes(name))sword(F,name,t,p,handAt);
 if(name==='murder')flock(F,p,t);
 if(name==='heel'&&t>=23&&t<=43){
  const k=F.layer(),a=F.P(F.g.hip),b=add(F.g.legN.ankle,polar(5,F.g.legN.pitch)),v=sub(b,F.g.hip),u=Math.atan2(v[1],v[0])/rad;
  const end=t>34?-42:u, start=lerp(87,-42,ease(t,29,43));
  if(start>end){
   crescent(k,a,32,start,end,6,[V[2],V[3],V[4],U[3]]);crescent(k,a,37,start+11,end+10,1.2,U);
  }
  if(t>=27&&t<=35)star(k,F.P(b),4.5-Math.abs(t-31),U);
  F.img.blit(k,0,0,{under:true});
 }
 // A brief spray of disturbed grit tied to collision, not to the arc's apex.
 const j=name==='heel'?t-54:p.landing;
 if(j>=0&&j<13){
  for(let i=0;i<13;i++){
   if(j>=7+i%6)continue;
   let k=i%2?-1:1,a=F.P([k*(6+(j+1)*(1+(i%6)*.33)),Math.min(0,-j*(.65+.22*(i%4))+.1*j*j)]);
   line(F.img,a,add(a,[k*Math.max(0,3-j*.3),0]),i%2?S[1]:G[1]);
  }
 }
}

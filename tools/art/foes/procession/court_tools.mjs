// Moving props, headdresses, arms, hands, and their contact points.
import {R,cos,sin,PI,add,at,along,dir,M,INK,HERO,H,K,A,G,O,S,V,C,F,T,J,L,P,Y,W,B} from './kit.mjs';
const D=M.brass,E=M.rose,U=M.copper;
const around=(p,rad,theta)=>at(p,rad*cos(theta),rad*sin(theta));
function wheel(s,p,r,count,m,b){
 const a=Array.from({length:count},(_,i)=>around(p,r,2*PI*i/count));
 for(let i=0;i<count;i++){
   const q=a[i],v=a[(i+1)%count];
   s.line(at(q,0,1),at(v,0,1),m[1]);
   s.line(q,v,m[q[1]<p[1]?m.length-1:m.length-2]);
   if(i%2===0&&b)s.gem(q,b,m);
 }
}
export function insignia(s,g){
 const {n,neck:q,head:p,hip:h,torso:c,wind,hang,f}=g;
 const {stem,line,link,gem,cut,cloth,dot}=s;
 const {a,load:u,fire:v,name}=f;
 if(n===3){
   if(hang){
     const hook=[0,-150],end=at(q,3,-9);
     // The top knot stays on the joist as the body sweeps across the floor.
     line(hook,end,H[4]);line(at(hook,-1,0),at(end,-1,0),A[5]);
     for(let i=1;i<21;i++){
       const wrap=along(hook,end,i/21);
       line(at(wrap,-1,1),at(wrap,1,-1),H[2]);
     }
     stem(at(q,1,1),end,2,1,H);
   }
   const plume=at(p,-3,-13);
   cut(plume,[[7,6],[5,0],[0,-3],[-11,-4],[-19,-2],[-24,3],[-26,9],[-22,6],[-23,12],[-14,4],[-4,4],[0,8]],C,90-wind);
   const flick=10*sin(a-1.5)+14*v;
   cut(plume,[[-4,-3],[-17,-1],[-28,6],[-32,14],[-25,9],[-29,15],[-14,6]],C,90-flick);
   cut(plume,[[-7,-3],[-19,0],[-28,8],[-21,5]],M.plume,90-flick,0,null);
   const left=at(h,-32-wind,10+5*sin(a-.6)-v*8),right=at(h,-7,21+2*cos(a));
   cloth(at(q,-8,0),at(q,5,3),left,right,C,5,4);
   // Herringbone embroidery follows each of the cape's trailing pleats.
   for(let i=0;i<5;i++){
     const b=along(left,right,(i+.5)/5),low=at(b,1,-2);
     line(at(b,-2,-4),low,M.plume[4]);line(low,at(b,2,-4),C[1]);
     dot(low,D[4]);
   }
 }
 if(n===5){
   // Two captives on opposite ends of the auction beam.
   const ctr=at(q,-2,-4),attack=name==='scales',bid=name==='bid';
   for(const side of [-1,1]){
     const top=at(ctr,side*36,side*(6+3*f.bob+(attack?8*u-12*v:bid?15*v:0)));
     stem(ctr,top,3.5,2,A);gem(top,4,D);
     const drop=attack?(side>0?u*-11+v*23:-v*9):0;
     const pan=at(top,side*(4+3*sin(a+side)+drop),27-(attack?15*u+5*v:0)-(bid&&side<0?v*16:0));
     line(top,at(pan,0,-10),K[3]);link(top,at(pan,0,-10),S,0);
     cut(pan,[[-10,6],[-9,-5],[-5,-10],[4,-10],[9,-4],[10,7],[6,11],[-6,11]],K,90,-1.5);
     const victim=at(pan,side,2+1.6*cos(2*a+side));
     gem(at(victim,0,-5),3,side>0?P:J);dot(at(victim,1,-5),INK);
     stem(at(victim,-2,-2),at(victim,1,6),4,4,side>0?C:T);
     for(let i=-8;i<=8;i+=4){
       const t=at(pan,i*.55,-8),b=at(pan,i,7);
       line(t,b,S[4]);line(at(t,-1,0),at(b,-1,0),K[1]);
     }
     for(let y of [-8,7])stem(at(pan,y>0?-10:-6,y),at(pan,y>0?10:6,y),2,2,D);
     // Fingers slip along the bars as each prisoner fights the swing.
     for(const z of [-1,1]){
       const palm=at(pan,z*4,1+2.5*sin(a+side+z));
       line(at(palm,-1,-1),at(palm,1,-1),side>0?P[3]:J[3]);
       line(at(palm,0,0),at(palm,1,0),side>0?P[2]:J[2]);
     }
     if(cos(a+side)>-.76)line(at(victim,-.2,-5),at(victim,1,-5),F[3]);
     gem(at(pan,0,7),2,G);dot(at(pan,0,7),H[1]);
     if(attack&&side===1){s.hit(at(pan,-7,4),at(pan,6,4),9);s.trail(top,38,-28,42,5)}
   }
 }
 if(n===6){
   wheel(s,at(p,-3,-8),13,16,D,0);
   for(let j=0;j<5;j++){
     const z=at(p,-4,-7),r=216-j*21;
     const tip=add(z,dir(r),j===2?21:16);
     stem(add(z,dir(r),12),tip,1.5,.6,G);
     if(j%2===0)gem(at(tip,0,-1),j===2?3:2,T);
   }
   for(const side of [-1,1])for(const j of [0,1]){
     const root=at(q,-7,4+j*6),t=at(root,side*(15+3*j)+4,7+j*6+4*cos(a+j));
     const curl=sin(a-j*1.8+side);
     const wrist=at(t,(side===1?8:-2)+5*cos(a+side-j)-side*u*6,-11+9*j+6*curl-u*(j?1:7));
     const target=along(wrist,at(q,39-j*6,4+j*16+side*6),name==='swipe'?v:.0);
     const elbow=along(t,at(q,15-j*3,6+j*16+side*5),name==='swipe'?v:0);
     stem(root,elbow,3,2,M.frock);stem(elbow,target,2.6,1.8,J);gem(target,2.6,J);
     const cuff=along(elbow,target,.65);
     gem(cuff,2.8,D);dot(at(cuff,-1,0),G[4]);
     for(let i=0;i<3;i++){
       const tip=at(target,6-i-(1-v)*(1+curl),-2+i*3-v*i);
       line(at(target,1,i-1),tip,J[4]);dot(at(tip,0,i===2?-1:1),J[3]);
     }
     if(name==='swipe'&&side===1)s.hit(target,at(target,4,0),4);
   }
 }
 if(n===9){
   const pack=at(c,-17,0);
   for(let j=0;j<5;j++){
     const rattle=sin(a*2-j)*1.8+(u-v)*3;
     const top=at(pack,-14+4*j+rattle,-17-5*(j%3)-Math.abs(rattle));
     stem(at(pack,j,7),top,2,1.7,B);gem(at(top,-2,0),2.4,B);gem(at(top,1,-1),2.4,B);
   }
   cut(pack,[[-10,-8],[5,-12],[9,-8],[8,8],[-6,14]],H);
   for(let i=0;i<3;i++)stem(at(pack,-9+i,-6+7*i),at(pack,6,-10+7*i),1.8,1.8,A);
   stem(at(pack,-6,-8),at(pack,-1,10),2.6,2,H);
   gem(at(pack,-3,0),3,A);dot(at(pack,-3,0),H[0]);
   link(at(pack,-8,4),at(h,-1,0),S,13+R(wind));
 }
 if(n===11){
   cloth(at(p,-5,-12),at(p,3,-11),at(h,-24-wind,-3),at(h,-7,2),M.frock,5,6);
   for(let i=0;i<4;i++){
     const tip=at(h,-22-5*i-wind,2-i*6+sin(f.a+i)*3);
     const root=at(p,-4,-8),mid=at(along(root,tip,.56),0,4*cos(a+i*.75));
     stem(root,mid,3,2.1,i%2?V:K);stem(mid,tip,2.1,.7,i%2?V:K);
     const bead=at(tip,-1,2+4*(1+cos(a-i)));
     line(tip,at(bead,0,-1),K[2]);gem(bead,1.8,V);
   }
 }
 if(n===12){
   for(let i of [0,1]){
     const top=at(c,-23+i*6,-13-i*8),bottom=at(c,-15+i*8,10);
     stem(bottom,top,6,4.3,K);
     stem(at(top,-5,1),at(top,5,-1),2.5,2.5,U);
     const pulse=sin(a*2+i*2);
     stem(at(top,-3,6),at(top,6,4),1.6,1.6,A);
     cut(top,[[-4,-1],[-6,-8+3*pulse],[-1,-5],[2*pulse,-14-4*pulse-5*u],[4,-2],[2,-1]],F,80-wind+u*8);
     cut(top,[[-3,-2],[-2,-6],[0,-4],[2,-8+3*pulse],[1,-2]],F,80-wind+u*8,1,null);
     const ash=at(top,-4-3*pulse,-19+4*cos(2*a+i*2));
     line(ash,at(ash,-1,-2),F[2]);
   }
 }
 if(n===13){
   for(let i of [-1,1]){
     const end=at(h,i*(17+4*cos(a+i)),20+sin(a+i)*3);
     const hook=at(p,i*9,-7),elbow=at(q,i*17,7+4*f.bob);
     stem(hook,elbow,2.4,1.8,O);
     const drift=at(along(elbow,end,.63),i*5*sin(a+i-1),0);
     stem(elbow,drift,1.6,1.4,O);stem(drift,end,1.5,.9,O);
     cut(end,[[-3,0],[0,-3],[3,1],[0,8]],O,90-21*cos(a+i));dot(end,W[5]);
   }
   wheel(s,at(p,-1,-7),14,12,T,0);
   for(let i=-1;i<=1;i++)cut(at(p,-1+i*8,-21+Math.abs(i)*2),[[-2,0],[0,-7-2*cos(a+i*2)],[2,0],[0,2]],O,90-i*32);
 }
 if(n===14){
   for(let i=0;i<4;i++){
     const b=at(h,-7,-2),m=at(c,-13-i*2,4+sin(a+i)*3),tip=at(q,-12-5*i,-16+i*8+sin(a+i)*3);
     stem(b,m,3,2,T);stem(m,tip,2,1,M.moss);
     cut(along(m,tip,.56),[[0,1],[-9,-5],[-13,-12],[-6,-9],[-2,-4]],T,65-30*i);
     const side=along(m,tip,.46);
     cut(side,[[0,0],[-4,2],[-6,6],[-2,4]],M.moss,90+16*sin(a-i));
     const bud=at(tip,-3*cos(a-1+i),-2-3*u+sin(a+i));
     stem(tip,bud,2,1,T);bloom(s,bud,2.8+.8*(i%2)+u+.65*sin(a-i));
   }
 }
 if(n===15){
   cloth(at(q,-7,3),at(q,7,4),at(h,-26-wind,20),at(h,-6,21),M.nightblue,4,3);
   const cog=at(c,-9,-3);
   for(let i=0;i<12;i++){
     const t=(i+jog(f))/6*PI;
     stem(around(cog,9,t),around(cog,16,t),2,2,A);
   }
   wheel(s,cog,12,16,D,0);
 }
 if(n===21){
   const left=at(h,-33-wind,19+4*cos(a)),right=at(h,0,23);
   cloth(at(q,-9,-1),at(q,7,2),left,right,T,5,4);
   for(let i=0;i<5;i++){
     const quill=along(left,right,(i+.5)/5);
     cut(quill,[[-1,-12],[-4,-5],[-3,4],[1,0],[4,-7]],T,73+12*sin(a-i*.48),i%2?-.9:0);
     line(at(quill,-2,0),at(quill,0,-4),T[4]);
   }
   for(let j=0;j<4;j++){
     const pom=at(q,-27+4*j+2*sin(a+j),-3+j*4);
     stem(at(h,-3,0),pom,1.4,1.3,H);gem(pom,2,S);
   }
 }
 if(n===22){
   for(let i=0;i<9;i++){
     if((name==='nail'||name==='wire')&&u+v>.3&&i===2)continue;
     const root=at(q,-4,2+i*2),t=222+12*i+sin(a*2-i*.85)*4+f.hurt*16+u*(i-4)*3;
     const end=add(root,dir(t),i%2?17:22);
     stem(root,end,1.2,2,S);cut(end,[[-1,-4],[1,-4],[2,2],[0,4],[-2,3]],A,t);
   }
   link(at(h,-5,-1),at(h,-7,14),S,2);
   const knot=at(q,-3,2),ribbon=at(q,-29-wind,6+8*sin(a-.5));
   cloth(knot,at(knot,3,4),ribbon,at(ribbon,7,6),C,2,4);
 }
}
const jog=f=>f.name==='rewind'?-f.t*6:f.a*.17;
function bloom(s,p,r){
 for(let i=0;i<5;i++)s.gem(around(p,r*.76,i*.4*PI),r*.74,E);
 s.gem(p,r*.5,G);
}
export function ornaments(s,g){
 const {n,neck:q,head:p,hip:h,torso:m,wind,f}=g;
 const {stem,line,link,gem,cut,dot}=s;
 if(n===6){
   for(let j=0;j<2;j++)link(at(q,-8,6),at(q,9,4),G,6+j*5);
   gem(at(q,1,15),3,D);gem(at(q,1,15),1.5,O);
 }
 if(n===15){
   const m=at(g.torso,3,0);
   cut(m,[[-10,-2],[-7,-8],[0,-10],[8,-7],[10,2],[7,8],[0,10],[-8,6]],D);
   cut(m,[[-8,0],[-6,-6],[0,-8],[6,-5],[8,1],[6,6],[0,8],[-6,6]],K);
   for(let i=0;i<12;i++){
     const t=i*PI/6;
     if(i%3===0)line(around(m,5,t),around(m,7,t),W[4]);
     else dot(around(m,6,t),G[2]);
   }
   const anchor=at(h,-3,0),weight=add(anchor,dir(-22+32*sin(f.a-.8)-26*f.fire),18);
   stem(anchor,weight,1.1,.9,D);gem(weight,4,D);gem(weight,2,O);
   line(m,around(m,6,jog(f)*3),W[5]);line(m,around(m,4,jog(f)-2),G[3]);gem(m,1.6,O);
 }
 if(n===3){stem(at(q,-8,0),at(q,5,1),2.7,2.4,H);gem(at(q,-3,2),2.5,G)}
 if(n===11||n===14||n===21){
   cut(q,[[-10,-5],[-6,-3],[4,0],[8,-4],[7,3],[1,5],[-8,2]],n===11?V:n===14?W:M.moss);
   if(n===14){
     const knot=at(q,2,3);
     cut(knot,[[-3,-1],[2,-2],[4,5],[1,11],[-2,5]],Y,90+10*sin(f.a));
     gem(knot,2,A);bloom(s,at(q,-6,2),3);
   }
   else gem(at(q,1,3),2.5,n===11?E:G);
 }
 if(n===11){
   const veil=at(p,-5,-8);
   bloom(s,veil,2.6);link(veil,at(q,2,5),E,6);
   for(let i=0;i<3;i++){
     const t=at(m,2,i*3);
     line(at(t,-3,-2),at(t,2,1),V[2]);line(at(t,2,-2),at(t,-2,1),E[4]);
   }
 }
 if(n===22){stem(at(q,-5,2),at(q,6,2),2,2,Z);gem(at(q,3,2),2,A)}
}
const Z=M.plume;
export function weapon(s,g){
 const {n,neck:q,head:h,torso:m,far,near,f}=g;
 const {cut,gem,line,stem,dot,hit,trail,sword,link}=s;
 const {a,load:u,fire:v,name,j,live}=f,p=near.palm,e=far.palm;
 const angle=(rest,pre,mid,end)=>rest+(pre-rest)*u+(mid-rest)*v+(j===6?(mid>pre?-15:20):j===8?end-mid:0)*v+2*sin(a);
 const impact=(o,z,r,x=0)=>add(add(o,dir(z),r),dir(z-90),x);
 const melee=(p,z,len,w,start=6,colour=HERO.smear)=>{
    const tip=impact(p,z,len);hit(impact(p,z,start),tip,w);trail(p,len-2,z+(j===6?51:j===7?27:13),z,w+1,colour);
    return tip;
 };
 const spell=(base,r,rad=6)=>{
   const q=at(base,3+v*4,-1-u*3);
   if(f.atk>=0){
     for(let i=0;i<4;i++){
       const t=a*2+i*1.571;
       const p=around(q,rad*(.4+u*.8),t);
       cut(p,[[0,-2],[2,0],[0,3],[-2,0]],r,90,0,null);
     }
     gem(q,2+R(2*u+2*v),r);dot(q,r.at(-1));
   }
   hit(q,q,4);return q;
 };
 if(n===3){
   const d=name==='pendulum'?angle(84,32,68,50):angle(87,208,85,61);
   const end=sword(p,d,39,3.4,S);
   cut(end,[[-16,2],[-7,-3],[3,-6],[0,0],[-7,3]],S,d);
   line(impact(p,d,6,-1),impact(p,d,27,-1),S[6]);
   gem(impact(p,d,6),2,D);dot(impact(p,d,6),C[4]);
   melee(p,d,39,5);
 }
 if(n===5||n===9){
   const bone=n===9,L=bone?34:27,slam=name==='mallet'||name==='hammer';
   const d=slam?angle(120,203,54,49):angle(bone?109:54,161,84,70);
   const head=impact(p,d,L);
   const active=slam||name==='knuckle';
   if(active){hit(impact(p,d,9),head,4);hit(impact(head,d-90,-10),impact(head,d-90,10),7);trail(p,L+4,d+46,d,8,bone?HERO.smear:F)}
   stem(impact(p,d,-5),head,2.3,2.3,H);gem(impact(p,d,-6),2.7,A);
   const material=bone?B:U;
   cut(head,[[-6,-14],[7,-14],[8,-10],[5,-5],[5,7],[8,10],[6,14],[-7,14],[-7,9],[-5,6],[-5,-6],[-7,-10]],material,d);
   for(let side of [-1,1]){
     const z=impact(head,d-90,side*10);
     if(bone){
       gem(impact(z,d,3),4.8,B);gem(impact(z,d,-4),4.5,B);
       for(let eye of [-1,1]){
         const pit=impact(z,d,eye*3,-side);
         gem(pit,1.7,K);dot(pit,f.tip?O[4]:O[2]);
       }
       line(impact(z,d,-2,side*2),impact(z,d,2,side*2),B[0]);
     }else cut(z,[[-8,-2],[8,-2],[8,2],[-8,2]],D,d);
   }
   for(let i=-1;i<=1;i++)line(impact(p,d,L*.52+i*3,-2),impact(p,d,L*.52+2+i*3,1),bone?Y[2]:G[2]);
   gem(head,4,A);gem(head,2,bone?O:G);
   if(name==='build')spell(e,O);
   if(name==='bid')spell(e,G);
   if(name==='knuckle'){
     const q=at(head,22*v,-6*v);stem(head,q,5,4,B);
     for(let i=-1;i<=1;i++)stem(at(q,0,i*5),at(q,8,-2+i*5),3,2.7,B);
     hit(head,q,8);
   }
 }
 if(n===6){
   if(name==='alms')spell(p,G);
   else{hit(e,at(e,6,1),4);hit(p,at(p,6,0),4);trail(p,8,155,60,3,G)}
 }
 if(n===11){
   const b=at(e,6,-11);
   if(name==='portrait'){
     wheel(s,at(b,2,1),9,8,V,1);
     spell(b,O);return;
   }
   cut(e,[[0,0],[-4,-11],[-1,-22],[4,-28],[7,-15],[4,-13],[5,-7]],W,85+u*27-43*v);
   const shaft=175+u*27-43*v;
   line(e,impact(e,shaft,23),K[1]);
   for(let i=7;i<20;i+=4)line(impact(e,shaft,i),impact(e,shaft,i+3,-3),V[2]);
   gem(at(e,0,-3),2,D);
   spell(name==='blot'?p:e,V);
 }
 if(n===12){
   const chop=name==='cleave',d=chop?angle(78,196,60,57):name==='inhale'?angle(78,141,65,66):angle(78,102,66,72);

   if(chop)melee(p,d,37,8,11,F);
   stem(impact(p,d,-5),impact(p,d,15),2.6,2.2,H);
   cut(p,[[6,-4],[38,-8],[39,3],[34,9],[18,9],[12,6],[6,7]],K,d);
   cut(p,[[9,5],[36,5],[40,2],[36,10],[31,12],[17,10]],F,d,0,null);
   line(impact(p,d,9,-2),impact(p,d,33,-5),K[5]);
   for(let i of [-1,1])line(impact(p,d,19+i*3,-2),impact(p,d,19-i*3,2),A[4]);
   gem(impact(p,d,33,-4),2,A);dot(impact(p,d,33,-4),K[0]);
   if(name==='inhale'||name==='furnace')spell(at(m,8,2),F,13);
 }
 if(n===13){
   const b=name==='birth'?at(m,9,7):e;
   if(name==='lance'){
     const z=at(e,8+32*v,-1);stem(e,z,3,1,O);hit(e,z,4);trail(e,23,126,79,4,O);
   }else spell(b,name==='acid'?T:V);
 }
 if(n===14){
   const active=name==='shear',pivot=along(e,p,.5);
   const z=at(pivot,12,-2);
   for(let i of [-1,1]){
     const palm=i<0?e:p;
     const d=active?91-i*(13+u*26-12*v):99+i*6;
     stem(palm,z,2,2,D);gem(palm,4,A);
     cut(z,[[-2,-3],[10,-4],[23,-3],[36,1],[22,2],[3,3]],S,d);
     line(impact(z,d,2),impact(z,d,27),W[4]);
     if(active){hit(z,impact(z,d,34),4);trail(z,33,d-i*26,d,4)}
   }
   gem(z,3.5,D);gem(z,1.7,E);
   line(at(z,-1,0),at(z,0,-1),G[4]);
   if(!active)spell(name==='seed'?e:p,E);
 }
 if(n===15){
   for(const [palm,len,d,w,active] of [[e,39,angle(117,155,92,75),2.2,name==='minute'],[p,26,angle(66,208,59,42),5,name==='chime']]){
     if(active)melee(palm,d,len,w>3?6:4,3,G);
     sword(palm,d,len,w,D);
     cut(palm,[[4,0],[10,-w],[len-6,-1],[len-11,0],[len-7,1],[8,w]],O,d,0,null);
     gem(impact(palm,d,len-7),2,G);
   }
   if(name==='rewind')spell(at(m,5,-4),O);
 }
 if(n===21){
   const angleShot=name==='bolt'?angle(60,116,89,86):angle(60,117,38,57);
   const muzzle=impact(e,angleShot,22);
   stem(impact(e,angleShot,-10),muzzle,3.4,2,H);
   cut(e,[[-4,0],[4,-5],[18,-4],[20,0],[14,2]],A,angleShot);
   const rear=impact(e,angleShot,-7);
   const draw=name==='bolt'?v*23-u*3:0;
   const hook=impact(rear,angleShot,draw);
   if(name!=='bolt'||j<6||j>11){
     line(impact(hook,angleShot,0,-2),impact(muzzle,angleShot,0,-2),W[3]);
     cut(muzzle,[[-5,-6],[3,-2],[-5,1],[-3,-2]],S,angleShot);
   }
   gem(impact(e,angleShot,5),2.7,D);
   for(const i of [-1,1]){
     const x=impact(e,angleShot,9,i*14);
     stem(x,muzzle,1.2,2,S);line(x,hook,Y[2]);
   }
   if(name==='knife'){
     const d=angle(45,174,80,52);sword(p,d,22,3,S);melee(p,d,22,4);
   }else if(name==='release')hit(at(h,15,-6),at(h,15,-6),5);
   else hit(muzzle,muzzle,4);
 }
 if(n===22&&name!=='kick'){
   const d=name==='wire'?angle(42,34,68,64):angle(49,178,88,77);
   const head=impact(p,d,-4);
   stem(head,impact(p,d,20),2,.8,S);cut(head,[[-1,-3],[2,-3],[1,4],[-1,4]],A,d);
   if(name==='wire'){
     line(e,head,S[4]);link(e,head,A,4+f.bob*3);
     const b=at(e,8,-3);stem(e,b,2,.7,S);
   }
   melee(p,d,20,3,2);
 }
}

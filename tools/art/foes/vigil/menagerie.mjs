// Ten separate skeletons. Coordinates below are relative to the soles.
// The jaws, stingers and talons return their own contact sites as they draw.
import {Frame,add,dir,ikp} from '../../rig.mjs';
import {clamp} from '../../px.mjs';
import {FG,ENV,GD,HERO,LE,ribbon} from '../_plate.mjs';
import {INK,ZOMBIE,PHOBOS} from '../../palette.mjs';
import {joint,sculpt,trim,blade,pommel,haft,chain,lathe,rivets,angOf,mid,smear,arc,rim,despeckle,crumble} from '../../bosses/_forge.mjs';
import {metals,ring,vowSmear} from './armour.mjs';

const {round,sin,cos,PI}=Math, tau=2*PI;
const S=FG.steel,B=FG.black,U=FG.burnish,W=FG.porcelain,A=FG.brass,O=FG.oath,M=FG.teal;
const C=FG.rose,L=FG.hide,H=ZOMBIE.bone,F=ENV.flame,D=GD,I=ENV.ice,V=HERO.scarf;
const plates=[metals[1],U,metals[13],B,S,A,W,C,metals[10],I];
const holds=[17,14,16,13,18,20,15,16,14,19];
const speeds=[3,2,2,3,3,2,3,2,4,2];
const thrusts=[28,8,7,30,36,7,13,9,29,6];
const paint=(L,J,pts,R,edge=null,base=.51)=>{
 const m=sculpt(L,J.pts(pts),R,{base,bevel:3,spec:true,core:true,dome:.16});
 if(edge)trim(L,m,edge,{w:1.1});return m;
};
const box=(a,b,w)=>[round(Math.min(a[0],b[0])-w),round(Math.min(a[1],b[1])-w),round(Math.abs(a[0]-b[0])+2*w),round(Math.abs(a[1]-b[1])+2*w)];
const cap=[[-13,3],[-11,-5],[-5,-10],[1,-11],[9,-7],[14,-1],[11,6],[2,9],[-6,8]];
const feather=[[-4,1],[1,-4],[11,-4],[21,0],[27,6],[12,4],[4,5]];
const shield=[[-9,-4],[-3,-8],[6,-6],[11,1],[5,9],[0,13],[-8,6]];
const tooth=[[0,-3],[9,0],[14,6],[8,3],[0,2]];
const leaf=[[-4,0],[2,-5],[15,-6],[24,-1],[18,1],[8,5],[1,4]];
function draw(k,f,prev,name){
 const z=k.index-15,metal=plates[z],gem=[F,O,F,O,F,F,V,O,F,O][z];
 const {a=0,load=0,fire=0,bob=0,fold=0,dead=0,hurt=0,evade=0,open=0,hop=0}=f;
 const walk=name==='march',active=f.live,alt=name===k.drill[1];
 const sway=sin(a),breath=cos(a),lift=round(hop+evade*(z===3?24:8));
 const dx=round(fire*7-load*5-hurt*6),settle=round(4*load+dead*5+fold*4-lift-bob);
 const Q=new Frame(286,174,119,157),T=q=>Q.P(q),P=(x,y)=>[x+dx,y+settle];
 const part=fn=>Q.part(fn,{sep:INK});
 const J=(q,an=90)=>joint(T(q),an);
 const plate=(l,q,form=cap,r=metal,d=D,an=90)=>paint(l,J(q,an),form,r,d);
 const tube=(l,a,b,w,r,band=D)=>{
   const j=J(a,angOf(a,b)),len=Math.hypot(b[0]-a[0],b[1]-a[1]);
   paint(l,j,lathe([[-2,w*.52],[0,w],[len*.5,w*.83],[len,w*.56],[len+2,w*.28]]),r);
   if(band)haft(l,j,len*.63,len*.83,w*.92,band);
 };
 const eye=(l,q,g=gem)=>{
   const j=J(q);
   paint(l,j,[[-5,-1],[-2,-3],[6,-4],[3,1],[-2,2]],B);
   if(dead>.7)return;
   l.poly(j.pts([[-3,-1],[4,-3],[2,0],[-1,1]]),g[g.length-2]);
   l.rect(round(j.o[0]),round(j.o[1])-2,2,2,f.tip?S[6]:g.at(-1));
 };
 const fang=(l,q,an,r=W)=>paint(l,J(q,an),tooth,r);
 const talon=(l,q,size=12)=>{
   const j=J(q);
   paint(l,j,[[-6,0],[-4,-6],[2,-8],[size-3,-4],[size,0]],metal);
   for(let i=0;i<3;i++)paint(l,j,[[i*4,-4],[i*4+4,-3],[i*4+6,0],[i*4+1,0]],H);
 };
 const flit=(s,t)=>round(s+sin(a+t)*2);
 const feet=(b,n,delay=0)=>{
   const j=((f.n||0)+delay)%8, v=walk?[2,1,0,-1,-2,-1,0,1][j]*speeds[z]:0;
   return [b+v+round(dead*(n?10:-10)),-lift-(walk?[0,0,0,0,0,4,6,3][j]:0)];
 };
 let torso;const boxes=[];let tip=P(24,-30);
 const bite=(from,to,radius)=>{
   tip=to;
   if(active){
     const b=box(from,to,radius);
     b[3]=Math.min(b[3],-b[1]);
     if(b[3]>0)boxes.push(b);
   }
 };
 // Leading edges leave a tapered streak only while armed.
 const streak=(start,end,w=7)=>{if(active)part(l=>smear(l,[T(start),T(mid(start,end,.35)),T(end)],w,HERO.smear))};
 const hinge=(l,from,to,len,sign,width,r)=>{
   const h=ikp(from,to,len,len,sign);
   tube(l,from,h.mid,width,r);tube(l,h.mid,h.end,width*.78,r);
   pommel(l,J(h.mid),0,width*.8,U,{gem:S});
 };
 const beast=z===0||z===8;
 if(z===0){
   // Bracken Ram: a war-ram of the Gallowswood, rust fleece under a bronze chanfron and saddle-plate, horns of old bone
   // curled once round, bracken grown up through its barding. Before the butt it rears up on its hocks, horns tucked;
   // before the toss it drops its horns to the earth. Its blows leave a hard crescent of bronze dust.
   const FL=U,FU=[U[0],U[1],U[2],U[3],U[4]],HD=FG.hide,FD=[HD[0],HD[0],HD[1],HD[2],HD[3]],SH=[INK,HD[0],HD[1],HD[2]],BN=PHOBOS.bone.slice(1),BD=PHOBOS.bone.slice(0,5),HF=[ENV.wood[0],ENV.wood[0],ENV.wood[1],ENV.wood[2]];
   const BZ=ENV.bronze,CP=FG.copper,FR=PHOBOS.forest,TR=[BZ[3],BZ[4],BZ[5],BZ[6]];
   const up=alt?0:load,low=alt?load:0,span=16,plunge=alt?low*9-fire*10:fire*5;
   const c=P(0,-26-up*5),rear=add(c,[-span,-1+up*5]),shoulder=add(c,[span-up*3,plunge*.46-up*9]);
   const muzzle=add(shoulder,[12+fire*(alt?9:6),plunge-3-open*3]),attacks=add(muzzle,[16,alt?-9:2]);
   const hang=90+fire*(alt?28:-8)-up*22-low*30+hurt*18-dead*30;
   // a horn: one turn of a spiral out of the poll, back, down round the cheek and forward, ridged across its curve
   const horn=(l,m,R,o=[0,0])=>{
     const hc=[-7+o[0],1+o[1]],rr=(d)=>11-5.5*(-50-d)/335,ww=(d)=>7-4.8*(-50-d)/335,at=(r,d)=>[hc[0]+Math.cos(d*PI/180)*r,hc[1]+Math.sin(d*PI/180)*r];
     const out=[],inn=[];for(let d=-50;d>=-385;d-=11){out.push(at(rr(d)+ww(d)/2,d));inn.unshift(at(rr(d)-ww(d)/2,d))}
     sculpt(l,m.pts([...out,...inn]),R,{base:.56,bevel:1.6,spec:true,dome:.2,contrast:.5});
     for(let d=-72;d>=-350;d-=21)l.line(...m.at(...at(rr(d)-ww(d)/2+.6,d)).map(round),...m.at(...at(rr(d)+ww(d)/2-.6,d)).map(round),R[1]);
   };
   const leg=(l,hip,t,front,far)=>{
     const ankle=add(t,[-2,-6]),h=ikp(hip,ankle,13,13,front?1:-1),R=far?FU:FL;
     paint(l,J(hip,angOf(hip,h.mid)),lathe([[-3,5.6],[0,7],[6,6],[11,3.6],[14,2.2]]),R,null,.5);
     paint(l,J(h.mid,angOf(h.mid,ankle)),lathe([[-1,2.4],[0,2.6],[11,1.9],[14,1.6]]),far?SH:FD,null,.5);
     const j=J(t);paint(l,j,[[-4,0],[-3,-5],[3,-5],[5,0]],HF);l.line(...j.at(1,-1).map(round),...j.at(1,-3).map(round),INK);
   };
   function pair(far){
     for(const side of [-1,1]){
       const a=side<0?rear:shoulder,t=feet(side*span+(far?-5:5),side>0,(far?4:0)+(side<0?4:0));
       if(fire){const n=clamp(f.n-(side>0?5:6)-(far?1:0),0,6);t[0]+=[0,4,8,3,-3,-2,0][n];t[1]-=[0,5,9,5,0,0,0][n]}
       // rearing, the forefeet come up off the earth and fold; stooping, they brace wide
       if(side>0){t[0]+=-up*4+low*(far?-3:4);t[1]-=up*13}
       part(l=>leg(l,a,t,side>0,far));
     }
   }
   pair(true);
   part(l=>{
     const m=J(muzzle,hang);horn(l,m,BD,[-2,-1]);
     const j=J(rear,angOf(rear,shoulder)),len=Math.hypot(shoulder[0]-rear[0],shoulder[1]-rear[1]);
     // the tail, then the fleece: a bumped hull, three locks heavy on the flank, a ruff under the throat
     paint(l,j.sub(-6,-5),[[-5,-2],[-1,-4],[3,-2],[2,3],[-3,4]],FL,null,.5);
     const fleece=(s0,t0,rx,ry,n=20)=>Array.from({length:n},(_,i)=>{const q=i/n*tau,b=i%2?.84:1;return [s0+cos(q)*rx*b,t0+sin(q)*ry*b]});
     // the fleece: a hull, then locks laid over it a row at a time from the spine down, each a curl lit on its own
     // upper side and shadowed under the next, so the outline scallops and the coat reads as wool
     const rx=len/2+8,ry=11.5;paint(l,j,fleece(len/2,0,rx-1,ry-1,24),FL,null,.4);
     for(let r=0;r<6;r++){const t0=-9.5+r*4,half=Math.sqrt(Math.max(0,1-(t0/(ry+.5))**2))*rx;
       for(let s0=len/2-half+2+(r%2)*2.7,n=0;s0<=len/2+half-1;s0+=5.4,n++){const w=1+.16*sin(r*2.3+n*1.7),dt=sin(r*1.1+n*2.9)*.8;
         sculpt(l,j.pts(Array.from({length:10},(_,i)=>[s0+cos(i/10*tau)*3.4*w,t0+dt+sin(i/10*tau)*2.9*w])),FL,{base:.58,bevel:1.2,dome:.3,contrast:.7});}}
     // bracken through the barding: three fronds arching back off the saddle, leaflets paired down each stem
     for(const [n,s0] of [[0,len*.36],[1,len*.64]]){
       const w=sin(a+n)*1.5+(walk?-2:0)+fire*-3,b=[s0,-11],stem=[b,[s0-3,-18-n],[s0-9-w,-22-n],[s0-15-w*1.4,-20-n*.5]];
       ribbon(l,j.pts(stem),[2,1.7,1.3,.6],()=>FR[2],{flat:true});
       for(let k=1;k<=5;k++){const u=k/6,i=Math.min(2,Math.floor(u*3)),v=u*3-i,A0=stem[i],A1=stem[i+1],q=[A0[0]+(A1[0]-A0[0])*v,A0[1]+(A1[1]-A0[1])*v],
         tg=[(A1[0]-A0[0]),(A1[1]-A0[1])],tl=Math.hypot(...tg)||1,tu=[tg[0]/tl,tg[1]/tl],nn=[-tu[1],tu[0]],sz=4.6*(1-u*.5);
         for(const sd of [-1,1])l.poly(j.pts([[q[0]-tu[0]*.9,q[1]-tu[1]*.9],[q[0]+nn[0]*sd*sz+tu[0]*1.6,q[1]+nn[1]*sd*sz+tu[1]*1.6],[q[0]+tu[0]*1.3,q[1]+tu[1]*1.3]]),sd<0?FR[4]:FR[3])}
     }
     // the saddle-plate: bronze over the back, a copper lip, riveted along its skirt
     const sp=[[len*.08,-8],[len*.3,-13],[len*.76,-12.5],[len*.98,-7],[len*.86,-2],[len*.6,0],[len*.34,0],[len*.1,-3]];
     paint(l,j,sp,BZ,CP,.55);rivets(l,j.pts([[len*.25,-2],[len*.5,-.5],[len*.75,-1.5]]),CP);
     paint(l,j,[[len+1,2],[len+8,4],[len+9,11],[len+3,13],[len-2,8]],FL,null,.5);
   });
   pair(false);
   part(l=>{
     const m=J(muzzle,hang),nk=add(muzzle,[-9,-3]);
     paint(l,J(shoulder,angOf(shoulder,nk)),lathe([[-4,8],[0,9],[Math.hypot(nk[0]-shoulder[0],nk[1]-shoulder[1]),7]]),FL,null,.5);
     // the head: a long Roman nose under a bronze chanfron with a copper boss, nostril and mouth cut in
     paint(l,m,[[-8,-5],[0,-8],[7,-7],[12,-4],[16,1],[15,5],[10,7],[2,6],[-5,5],[-9,0]],FD,null,.52);
     paint(l,m,[[-2,-8.5],[7,-8],[13,-4.5],[15.5,-.5],[11.5,-1],[5,-4],[-2,-4]],BZ,CP,.58);
     pommel(l,m,4,2.2,CP);
     l.line(...m.at(13,1.5).map(round),...m.at(14,1.5).map(round),INK);l.line(...m.at(10,5).map(round),...m.at(15,5).map(round),INK);
     horn(l,m,BN);
     const e=m.at(7,-2);l.rect(round(e[0])-2,round(e[1])-1,4,3,INK);
     if(dead<=.7){l.rect(round(e[0])-1,round(e[1])-1,3,2,F[3]);l.rect(round(e[0]),round(e[1])-1,2,1,f.tip?F[5]:F[4])}
   });
   if(active)part(l=>vowSmear(l,arc(T(muzzle),21,alt?44:160,alt?150:58),8,TR,alt?1:-1));
   bite(muzzle,attacks,9);
 }else if(beast){
   const ram=z===0,span=ram?16:21,plunge=alt?load*3-fire*10:fire*5;
   const c=P(0,ram?-26:-29),rear=add(c,[-span,-1]),shoulder=add(c,[span,plunge*.46]);
   const muzzle=add(shoulder,[12+fire*(alt?9:6),plunge-(ram?3:1)-open*3]);
   const attacks=ram?add(muzzle,[16,alt?-9:2]):add(muzzle,[24,3]);

   function pair(far){
     for(const side of [-1,1]){
       const a=side<0?rear:shoulder,x=side*span+(far?-5:5);
       const t=feet(x,side>0,(far?4:0)+(side<0?4:0));
       if(fire){
         const n=clamp(f.n-(side>0?5:6)-(far?1:0),0,6);
         t[0]+=[0,4,8,3,-3,-2,0][n];t[1]-=[0,5,9,5,0,0,0][n];
       }
       const ankle=add(t,[-2,-6]);
       part(l=>{
         hinge(l,a,ankle,ram?14:16,side,5.8,far?B:L);
         if(!far)plate(l,a,shield,metal,GD,side*20+90);
         if(ram){
           const j=J(t);
           for(const x of [-5,1])paint(l,j.sub(x,0),[[0,0],[1,-6],[4,-7],[6,-1],[5,0]],B,U);
         }else talon(l,t,12);
       });
     }
   }
   pair(true);
   part(l=>{
     const tail=[rear,add(rear,[-13,flit(-7,0)]),add(rear,[-24,flit(-3,2)]),add(rear,[-33,flit(-10,4)])];
     if(ram)fang(l,rear,-113,U);
     else{
       for(let j=0;j<3;j++)tube(l,tail[j],tail[j+1],5-j,metal);
       blade(l,J(tail[3],-120),0,17,4,S);
     }
     tube(l,rear,shoulder,14,ram?U:B,null);
     for(let j=0;j<4;j++){
       const q=add(mid(rear,shoulder,j/3),[0,-6-3*sin(j*.9)]);
       if(!ram)fang(l,q,-132-5*j,S);
       plate(l,q,cap,metal,j===3?GD:U,71+j*4);
       if(!ram)paint(l,J(q),[[-7,-6],[2,-3],[8,5],[-1,0]],FG.plume);
       rivets(l,J(q).pts([[-4,4],[4,5]]),S);
     }
   });
   pair(false);
   part(l=>{
     tube(l,shoulder,muzzle,10,metal);
     const m=J(muzzle,90+fire*(ram&&alt?28:-8));
     if(!ram){
       const jaw=m.sub(1,6,-open*32);
       paint(l,jaw,[[0,-2],[19,-2],[25,-6],[21,3],[6,6],[-3,2]],U,H);
       for(let d=5;d<21;d+=5)blade(l,jaw.sub(d,0,80),0,6,2,H);
       paint(l,m,[[-8,-9],[6,-10],[13,-6],[24,-4],[26,0],[21,4],[7,2],[-5,6]],metal,D);
       for(let d=8;d<24;d+=5)blade(l,m.sub(d,1,-85),0,d===18?11:6,2.6,W);
       fang(l,add(muzzle,[-3,-6]),-126,metal);
     }else{
       paint(l,m,[[-8,-7],[6,-9],[14,-4],[17,5],[12,10],[1,7],[-7,3]],U,W);
       paint(l,m,[[4,-9],[10,-12],[17,-6],[20,1],[10,-1],[6,2]],S);
       const horn=m.sub(-5,-4);
       paint(l,horn,[[-5,12],[-14,8],[-19,-4],[-14,-14],[-4,-17],[4,-13],[8,-3],[4,4],[-3,6],[-7,2],[-4,-2],[0,0],[-2,-7],[-9,-6],[-11,0],[-7,7]],A,H);
       for(let i=0;i<4;i++)haft(l,horn.sub(-12+i*4,-13-i%2*2,10+i*18),-1,4,1,U);
     }
     eye(l,add(muzzle,[8,-4]));if(!ram)blade(l,m.sub(-2,-6,13),0,9,1.5,F);
   });
   if(active)part(l=>smear(l,arc(T(muzzle),ram?21:28,152,62),5,HERO.smear));
   bite(muzzle,attacks,ram?9:8);
 }else if(z===1){
   // Reliquary Crab: a copper crab of the aqueduct with a reliquary on its back, a gilt shrine with ivory panels and a
   // lancet window lit from within, its eyes on stalks before it. Before the pinch it lifts its great claw high and gapes
   // it; before the scissors it spreads both claws wide, one high and one low. Its claws leave hard crescents of copper fire.
   const CU=FG.copper,CD=[CU[0],CU[0],CU[1],CU[2],CU[3]],BN=PHOBOS.bone.slice(1),TR=[CU[3],CU[4],CU[5],F[4]];
   const core=P(0,-24),hot=f.tip||load>.6;
   const limb=(l,a,b,w0,w1,R)=>paint(l,J(a,angOf(a,b)),lathe([[-1.5,w0*.8],[0,w0],[Math.hypot(b[0]-a[0],b[1]-a[1]),w1],[Math.hypot(b[0]-a[0],b[1]-a[1])+1.5,w1*.5]]),R,null,.5);
   // walking legs: a femur up and out to a knee standing over the shell's rim, then an angled drop splayed out to a
   // bone point; four on the far side a step darker, laid first, four on the near side over the shell's skirt
   const crabLeg=(l,s,j,far)=>{
     const to=feet(s*(17+j*12)+(far?-3*s:0),s===1,j*3+(s===1?0:4)+(far?2:0)),hip=add(core,[s*(5+j*5),far?-1:3]);
     const knee=add(core,[s*(16+j*9)+(far?-2*s:0),-15+j*3-(far?2:0)+(to[1]+lift)*-.5]),tipq=add(to,[0,-1]),R=far?[INK,CU[0],CU[1],CU[2],CU[3]]:CD;
     limb(l,hip,knee,3.4,2.8,R);
     paint(l,J(knee,angOf(knee,tipq)),[[-1.5,-2.4],[3,-2.6],[Math.hypot(tipq[0]-knee[0],tipq[1]-knee[1])-3,-1.4],[Math.hypot(tipq[0]-knee[0],tipq[1]-knee[1])-3,1.4],[3,2.2],[-1.5,2.2]],R,null,.5);
     const kj=J(knee,angOf(knee,tipq)),ln=Math.hypot(tipq[0]-knee[0],tipq[1]-knee[1]);
     paint(l,kj,[[ln-4,-1.5],[ln+.5,0],[ln-4,1.5]],far?[BN[0],BN[0],BN[1],BN[2]]:BN,null,.55);
     paint(l,J(knee),[[-2.5,-1.8],[0,-3],[2.5,-1.8],[2,1.8],[-2,1.8]],R,null,.6);
   };
   part(l=>{for(const s of [-1,1])for(let j=1;j>=0;j--)crabLeg(l,s,j,true)});

   const claw=(side)=>{
     const origin=add(core,[11,0]),far=side<0;
     const extension=fire*(far&&!alt?-9:far?27:34);
     // the holds: the pinch's great claw reared up before its face and gaping, the other tucked low; the scissors'
     // two spread, the near one high and the far one low
     const hold=alt?(far?[3,40]:[3,-16]):(far?[-5,11]:[7,-25]);
     const end=add(origin,[16+extension-load*9+hold[0]*load,(far?-17:5)+sin(a+side)*3-(alt?15*load:0)+fire*(alt?-side*13:far?-6:-3)+hold[1]*load]);
     return {origin,end,far,p:add(end,[21,0]),tilt:load*(alt?(far?-30:40):(far?0:55))};
   };
   const arm=(l,c)=>{
     const {origin,end,far,tilt}=c,h=ikp(origin,end,14,14,far?-1:1),R=far?CD:CU,P2=far?[BN[0],BN[0],BN[1],BN[2]]:BN;
     limb(l,origin,h.mid,4.6,3.8,R);limb(l,h.mid,end,3.8,3.2,R);
     paint(l,J(h.mid),[[-3.5,-2.5],[0,-4],[3.5,-2.5],[2.5,2.5],[-2.5,2.5]],far?CD:CU,null,.6);
     // the chela: a swollen palm, the fixed finger running on from it, the moving finger hinged over it, both toothed
     const gape=open*24+(hot&&!far?14:0),j=J(end,90+(far?-1:1)*8+load*16+tilt);
     paint(l,j,[[-6,-6],[3,-8],[10,-6],[12,1],[10,6],[1,7],[-6,5],[-8,0]],R,null,.55);
     paint(l,j,[[9,0],[17,1],[19,2],[19,6.3],[10,6]],R,null,.6);paint(l,j,[[18,1.5],[24,3],[26,6],[20,6.5],[18,6.3]],P2,null,.6);
     const m=j.sub(9,-3,-gape);
     paint(l,m,[[-1,-2.5],[8,-3],[11,-2.4],[11,1.8],[0,2]],R,null,.6);paint(l,m,[[10,-2.6],[15,-1],[17,2],[12,1.5],[10,1.7]],P2,null,.6);
     for(const [q,t,d] of [[j,5,[13,18,22]],[m,1,[5,9,13]]])for(const x of d)l.line(...q.at(x,t).map(round),...q.at(x+1,t-1).map(round),BN[3]);
   };
   const C1=claw(-1),C2=claw(1);
   part(l=>arm(l,C1));
   part(l=>{
     // the shell: a broad copper dome, a darker skirt under it, a toothed brow; the eyes up on stalks
     paint(l,J(core),[[-28,2],[-25,-5],[-15,-10],[1,-12],[16,-10],[26,-5],[30,1],[26,6],[-23,7]],CU,null,.5);
     paint(l,J(core),[[-26,3],[28,2],[24,7],[-21,8]],CD,null,.45);
     for(const x of [21,25,29])paint(l,J(add(core,[x,-5+(x-21)*.75])),[[-2,1],[1,-3],[2.5,1.5]],CU,null,.62);
     for(const d of [0,3]){const b=add(core,[19+d,-9]),t=add(b,[1+d*.3,-7+sin(a+d)]);
       limb(l,b,t,1.6,1.3,d?CD:CU);const e=T(t);l.rect(round(e[0])-1,round(e[1])-2,3,3,INK);
       if(dead<=.7){l.rect(round(e[0])-1,round(e[1])-2,2,2,F[3]);l.px(round(e[0]),round(e[1])-2,hot?F[5]:F[4])}}
     // the reliquary: an ivory casket framed in gilt, a lancet window lit from within, a gilt roof and finial
     const r=J(add(core,[-5,-10]));
     paint(l,r,[[-10,0],[-10,-11],[10,-11],[10,0]],BN,null,.55);
     paint(l,r,[[-11,1],[11,1],[11,-1.5],[-11,-1.5]],GD,null,.6);
     for(const x of [-10.5,9])paint(l,r,[[x,0],[x,-11],[x+1.8,-11],[x+1.8,0]],GD,null,.6);
     paint(l,r,[[-12,-10],[0,-19],[12,-10],[9,-9],[0,-15.5],[-9,-9]],GD,null,.58);
     paint(l,r,[[-9,-10],[0,-16],[9,-10]],BN,null,.5);
     paint(l,r,[[-1.2,-18],[-1.2,-23],[1.2,-23],[1.2,-18]],GD,null,.6);pommel(l,r,0,1.8,GD);
     const w=r.sub(0,-22.5);pommel(l,w,0,1.9,GD);
     l.poly(r.pts([[-3.5,-1.5],[-3.5,-7],[0,-10],[3.5,-7],[3.5,-1.5]]),INK);
     l.poly(r.pts([[-2.5,-2.5],[-2.5,-6.8],[0,-9],[2.5,-6.8],[2.5,-2.5]]),hot?F[4]:F[3]);
     l.poly(r.pts([[-1,-3.5],[-1,-6.8],[1,-6.8],[1,-3.5]]),hot?F[5]:F[4]);
   });
   part(l=>{for(const s of [-1,1])for(let j=1;j>=0;j--)crabLeg(l,s,j,false)});
   part(l=>arm(l,C2));
   for(const c of [C1,C2])if(!c.far||alt){
     bite(c.end,c.p,10);
     // the crescent: the claw's own sweep about its shoulder, from above for the pinch and the far blade of the
     // scissors, from below for the near one, which rises
     if(active){const R=Math.hypot(c.p[0]-c.origin[0],c.p[1]-c.origin[1]),a1=angOf(c.origin,c.p),d=alt&&!c.far?-1:1;
       part(l=>vowSmear(l,arc(T(c.origin),R,a1+d*36,a1,12),6,TR,d))}
   }
 }else if(z===1||z===5||z===6){
   const crab=z===1,organ=z===5,core=P(0,crab?-24:organ?-23:-27);
   for(const s of [-1,1])for(let j=0;j<3;j++){
     const x=s*(14+j*10),to=feet(x,s===1,j*2+(s===1?0:4));
     const knee=add(core,[s*(12+j*7),-4+4*j+(to[1]+lift)*-.7]);
     part(l=>{
       tube(l,add(core,[s*7,1]),knee,5,B);tube(l,knee,add(to,[-2*s,-3]),4,metal);
       pommel(l,J(knee),0,4,U,{gem:S});blade(l,J(to,-s*35+180),0,9,3,S);
     });
   }
   let pipeTip;
   if(organ)part(l=>{
     for(let i=-2;i<=2;i++){
       const j=J(add(core,[i*7,2]),180+i*10-fire*28),len=41-3*Math.abs(i)+round(3*cos(a+i))-load*4;
       if(i===0)pipeTip=add(add(core,[0,2]),j.u,len+1);
       haft(l,j,0,len,3.4,U,{bands:[len-6,len-1],bandR:A});
       paint(l,j,lathe([[len-5,3],[len,6],[len+3,5]]),A);
       haft(l,j,len,len+1.5,4,B);
       if(f.tip||fire>.5)blade(l,j,len+1,len+9,3,F);
     }
   });
   part(l=>{
     paint(l,J(core),[[-25,0],[-18,-12],[-6,-17],[12,-16],[26,-7],[29,3],[18,12],[-13,11]],metal,U);
     for(let d=-1;d<=1;d++)plate(l,add(core,[d*13,-5]),shield,d===0?metal:B,A,80+d*13);
     if(organ){
       const lens=add(core,[5,-7]);
       pommel(l,J(lens),0,7,B,{gem:F});eye(l,lens);
     }
     if(crab){
       const r=J(add(core,[-4,-17]));
       paint(l,r,[[-14,0],[-12,-10],[-5,-15],[4,-15],[12,-10],[13,0]],A,S);
       for(const d of [-7,0,7])blade(l,r.sub(d,0,90),0,13-Math.abs(d)*.5,3,B);
       pommel(l,r,0,4,GD,{gem:O});
     }
     for(const y of [-3,2])eye(l,add(core,[18,y]));
   });
   if(!crab&&!organ){
     const pivot=add(core,[10,-3]),angle=27*open+7+12*load,span=43;
     for(const s of [-1,1]){
       const j=J(pivot,90+s*angle+(alt?fire*19:0));
       part(l=>{
         paint(l,j,[[0,-6],[23,-6],[40,-4],[48,1],[36,3],[13,5],[-4,2]],W,U);
         for(let d=9;d<=40;d+=7)blade(l,j.sub(d,0,-s*82),0,8,3,U);
         pommel(l,j,2,6,A,{gem:F});
       });
       const end=add(pivot,j.u,span);bite(pivot,end,5);
     }
   }else for(const side of [-1,1]){
     const origin=add(core,[11,0]),far=side<0;
     const extension=fire*(far&&!alt?-9:far?27:34);
     const end=add(origin,[(far&&organ?-30:16)+extension-load*9,
       (far?-17:5)+sin(a+side)*3-(alt?15*load:0)+fire*(alt?-side*13:far?-6:-3)]);

     part(l=>{
       hinge(l,origin,end,27,side,5,far?B:metal);
       const j=J(end,90+side*8+load*16);
       if(crab){
         for(const s of [-1,1]){
           const a=j.sub(0,0,open*28*s);
           paint(l,a,[[-4,0],[1,9*s],[10,10*s],[19,6*s],[24,0],[14,4*s],[7,3*s],[2,-1*s]],far?B:U,D);
           fang(l,add(end,[7,4*s]),90+s*32,S);
         }
       }else{
         paint(l,j,[[-7,-10],[6,-12],[14,-8],[14,9],[7,12],[-7,9]],U,A);
         for(let t=-7;t<=7;t+=7)blade(l,j.sub(7,t),0,11,3.6,S);
       }
       pommel(l,j,-3,5,A,{gem:gem});
     });
     const p=add(end,[crab?21:15,0]);
     if(!far||alt){streak(origin,p);bite(end,p,10)}
   }
   if(name==='pipe')tip=pipeTip;
 }else if(z===2){
   // Lantern Wyrm: a bookworm of the stacks, its body bound like a run of books in wine leather banded in gilt, vellum
   // under its belly, its tail coiled on the floor; its head an iron skull pierced like a lantern with the fire inside
   // showing through its jaws. Before the bite it coils low and back; before the flare it rears high, jaws wide and
   // white-hot. Its blows leave hard crescents of flame.
   const LT=FG.wine,LD=[LT[0],LT[0],LT[1],LT[2],LT[3]],BN=PHOBOS.bone.slice(1),IR=PHOBOS.grey,TR=[F[2],F[3],F[4],F[5]],hot=f.tip||load>.6;
   const base=P(-9,-9),head=P(12-load*(alt?18:14)+fire*(alt?46:40),-59+load*(alt?-10:16)+fire*(alt?3:30)+2*sway);
   const top=round(head[1]-15),left=round(Math.min(base[0],head[0])-12);
   torso=[left,top,round(Math.max(base[0],head[0])+13-left),-top-lift];
   const spine=[];
   for(let n=0;n<=9;n++){const t=n/9,off=sin(t*tau)*(-16+sway*4)*(1-fire*.83);spine.push(add(mid(base,head,t),[off,-8*sin(t*PI)]))}
   // a binding: a leather barrel with a vellum belly, two raised gilt bands, a gilt clasp along its back
   const binding=(l,pos,next,r,dark)=>{
     const j=J(pos,angOf(pos,next)),R=dark?LD:LT,w=r*.75;
     paint(l,j,[[-w,-r],[w*.7,-r],[w*1.1,-r*.45],[w*1.1,r*.45],[w*.7,r],[-w,r],[-w*1.3,r*.4],[-w*1.3,-r*.4]],R,null,.5);
     paint(l,j,[[-w,r*.5],[w*.8,r*.5],[w*.9,r],[-w,r*1.08]],dark?[BN[0],BN[0],BN[1],BN[2]]:BN,null,.55);
     l.line(...j.at(w*.2,-r+.6).map(round),...j.at(w*.2,r*.4).map(round),GD[dark?2:3]);
     paint(l,j,[[-1.5,-r-.5],[1.5,-r-.5],[1,-r+1.5],[-1,-r+1.5]],GD,null,.6);
   };
   part(l=>{
     // the tail coiled on the floor behind it, the bindings running small to its tip
     const tail=[base,add(base,[-9,3]),add(base,[-17,2]),add(base,[-21,-3]),add(base,[-17,-7]),add(base,[-13,-6])];
     for(let n=tail.length-2;n>=0;n--)binding(l,tail[n],tail[n+1],Math.max(2.4,6-n*.8),n%2===1);
     for(let n=0;n<9;n++)binding(l,spine[n],spine[n+1],n<2?6:n>6?5.2:6.8,n%2===1);
   });
   part(l=>{
     const j=J(head,90-10*load+10*fire+(alt?-12*load:0)),gap=open*(alt?44:30)+(hot?8:0);
     // the horns, swept back off the crown in bone
     for(const [d,R] of [[-2,[BN[0],BN[0],BN[1],BN[2]]],[0,BN]])ribbon(l,j.pts([[-6+d,-10],[-13+d,-15],[-20+d,-15],[-25+d,-11]]),[3.4,2.8,1.8,.6],(q)=>R[q<-.4?3:q>.4?0:1],{flat:true});
     // the fire in its throat, showing between the jaws
     const jaw=j.sub(-6,2,-gap);
     l.poly(j.pts([[-6,0],[16,-1],[20,2],[18,6],[-4,6]]),INK);
     paint(l,jaw,[[0,-1],[23,0],[25,3],[16,7],[2,6],[-3,2]],IR,null,.45);
     for(let n=0;n<3;n++){const ss=8+n*5;l.line(...jaw.at(ss,-1).map(round),...jaw.at(ss+1,-3).map(round),BN[3])}
     const fl=j.sub(2,2,-gap*.5);l.poly(fl.pts([[-6,-2],[14,-2.5],[18,0],[14,3],[-6,3]]),hot?F[4]:F[3]);l.poly(fl.pts([[-4,-.8],[11,-1],[13,.2],[11,1.5],[-4,1.5]]),hot?F[5]:F[4]);
     // the iron skull, pierced with three lancets lit from within, a dark eye under a heavy brow, teeth along its lip
     paint(l,j,[[-13,-4],[-8,-11],[2,-13],[11,-10],[18,-5],[22,0],[20,2],[8,1],[-6,2],[-13,3]],IR,null,.52);
     for(let n=0;n<4;n++){const ss=6+n*4.5;l.line(...j.at(ss,1).map(round),...j.at(ss+1,3).map(round),BN[3])}
     for(const [x,y] of [[-7,-5],[-2,-6],[3,-6]]){l.poly(j.pts([[x-1.4,y+2],[x-1.4,y-1.5],[x,y-3],[x+1.4,y-1.5],[x+1.4,y+2]]),INK);
       l.poly(j.pts([[x-.6,y+1.4],[x-.6,y-1.4],[x+.6,y-1.4],[x+.6,y+1.4]]),hot?F[5]:F[3])}
     paint(l,j,[[6,-9],[14,-8],[16,-5],[8,-5]],IR,null,.7);
     const e=j.at(11,-4);l.rect(round(e[0])-1,round(e[1])-1,3,2,INK);if(dead<=.7)l.rect(round(e[0]),round(e[1])-1,2,1,hot?F[5]:F[4]);
   });
   bite(head,add(head,[18,2]),8);
   // the bite's jaws slam down through a hard crescent before its snout; the flare's tongue of fire out of them
   if(active&&!alt)part(l=>vowSmear(l,arc(T(add(head,[2,2])),19,150,86,10),6,TR,1));
   if(active&&alt)part(l=>{const m=J(head,90);l.poly(m.pts([[14,-3],[24,-5],[30,-1],[24,4],[14,4]]),F[3]);l.poly(m.pts([[15,-1.5],[23,-2.5],[27,0],[23,2],[15,2]]),F[4]);l.poly(m.pts([[16,-.5],[21,-1],[21,1],[16,1]]),F[5])});

 }else if(z===2||z===7){
   const flower=z===7;
   const base=P(-9,-9),head=P(12-load*14+fire*(flower&&!alt?23:alt?46:40),
     -59+load*16+fire*(flower&&!alt?8:alt&&!flower?3:30)+2*sway);
   const top=round(head[1]-(flower?14:15)),left=round(Math.min(base[0],head[0])-12);
   torso=[left,top,round(Math.max(base[0],head[0])+13-left),-top-lift];
   const spine=[];
   for(let n=0;n<=9;n++){
     const t=n/9,off=sin(t*tau)*(-16+sway*4)*(1-fire*.83);
     spine.push(add(mid(base,head,t),[off,-8*sin(t*PI)]));
   }
   part(l=>{
     for(let n=0;n<9;n++){
       const pos=spine[n],j=J(pos,angOf(pos,spine[n+1]));
       tube(l,pos,spine[n+1],flower?6:9,B);
       paint(l,j,[[-3,-9],[5,-7],[9,0],[6,8],[-2,9],[1,1]],flower?M:I,D);
       if(n%2===0)blade(l,j.sub(3,-6,74),0,10,3,A);
     }
     for(let n=0;n<3;n++){
       const t=feet(-23+n*19,n>0,n*3);
       tube(l,base,add(t,[0,-3]),6,metal);talon(l,t);
     }
   });
   if(flower){
     for(let n=0;n<8;n++)part(l=>{
       const q=J(head,n*45+25*sway+65*fire+20*open);
       paint(l,q,leaf,n%2?C:U,n%2?W:D);
       blade(l,q,12,19,1.6,W);
     });
     part(l=>{plate(l,head,cap,C,D);eye(l,head);});
     const end=add(head,[alt?13+24*fire:13,0]);
     if(alt)part(l=>blade(l,J(head),6,13+24*fire,4,W,{fuller:true}));
     bite(head,end,alt?5:14);streak(base,end);
   }else{
     part(l=>{
       const j=J(head,90-10*load+10*fire);
       paint(l,j,[[-14,-8],[-7,-16],[7,-14],[16,-7],[20,1],[9,5],[-9,6]],metal,D);
       for(let n=-1;n<2;n++)blade(l,j.sub(-6,0,90+n*19),0,23,3.4,S);
       const chin=j.sub(0,5,-open*42);paint(l,chin,[[0,0],[20,-1],[14,5],[2,5]],U,H);
       for(let d=5;d<19;d+=6)blade(l,j.sub(d,0,-90),0,7,2.5,H);
       eye(l,add(head,[7,-5]));
       const q=add(head,[18+sway*5,Math.min(21,-head[1]-10)]);
       chain(l,T(add(head,[12,3])),T(q),S,{pitch:3,w:1.5});
       const cage=J(q);
       paint(l,cage,[[-6,-5],[-2,-9],[2,-9],[6,-5],[5,6],[0,9],[-5,6]],U,D);
       for(const v of [-2,2])haft(l,cage.sub(v,0,90),-5,5,1.25,F);
     });
     bite(head,add(head,[18,2]),8);streak(spine[5],tip);
   }
 }else if(z===3){
   // Iron Rook: a rook of the Throne Spire in iron feathers with a violet sheen, a pick for a beak, a little crenellated
   // turret for a crown, ember eyes. Before the dive it crouches with its wings thrown up high over its back; before
   // the fan it spreads them wide behind it. Its blows leave hard crescents of violet.
   const IR=PHOBOS.grey,PV=PHOBOS.violet,ID=[INK,IR[0],IR[1],IR[2],IR[3]],SHN=[PV[3],PV[4],PV[5]],BK=[INK,IR[0],IR[1],IR[2],IR[4]],BN=PHOBOS.bone.slice(1),TR=[PV[3],PV[4],PV[5],IR[5]],hot=f.tip||load>.6;
   const body=P(0,-30),neck=add(body,[10+fire*16-(alt?0:load*6),-14+fire*12-load*3]),end=add(neck,[24,2+fire*6]);
   const root=add(body,[-3,-6]),wingA=(n)=>-36-12*n+load*(alt?-24-6*n:-80+5*n)-42*hop/12+(alt?fire*125:fire*22)+sway*7;
   // a blade feather: long and pointed, iron with its upper edge taking the violet sheen
   const quill=(l,j,len,R,sheen=true)=>{paint(l,j,[[-2,-3.4],[len*.5,-3.8],[len,0],[len*.5,3.2],[-2,3]],R,null,.5);
     if(sheen)l.line(...j.at(2,-2.4).map(round),...j.at(len*.7,-1.6).map(round),SHN[1]);};
   part(l=>{
     // the far wing behind the body, darker
     for(let n=6;n>=0;n-=2){const aa=wingA(n)+6,h=add(root,dir(aa),13);quill(l,J(h,aa-12),22,ID,false)}
     // legs: feathered iron thighs, bare dark shanks, three toes clawed in bone
     for(const s of [-1,1]){
       const to=feet(9*s,s>0,s>0?0:4),k=add(body,[s*3,10]),R=s<0?ID:IR;
       paint(l,J(add(body,[s*2,4]),angOf(add(body,[s*2,4]),k)),lathe([[-2,5],[0,6],[8,4],[10,2.5]]),R,null,.5);
       paint(l,J(k,angOf(k,to)),lathe([[0,1.8],[Math.hypot(to[0]-k[0],to[1]-k[1]),1.5]]),BK,null,.5);
       const j=J(to);for(const [x,y] of [[-6,0],[0,0],[5,0]])paint(l,j.sub(x*.6,0),x<0?[[0,-1.5],[-5,-1],[-6,1],[0,1]]:[[0,-1.5],[x?5:4,-1],[x?7:6,1],[0,1]],BK,null,.5);
       for(const x of [-6.5,6.5])l.px(...j.at(x,.5).map(round),BN[3]);
     }
     // the tail: three blade feathers fanned back and down
     for(let n=2;n>=0;n--)quill(l,J(add(body,[-10,4]),-55-n*12+sway*3),24-n*2,n===1?ID:IR);
     // the body: a heavy iron breast, feathers laid in rows down it, each edged in the sheen
     paint(l,J(body),[[-15,2],[-11,-8],[0,-12],[11,-9],[16,-1],[12,9],[0,12],[-11,9]],IR,null,.5);
     for(let r=0;r<3;r++)for(let c=0;c<3-(r===2?1:0);c++){const q=J(add(body,[-6+c*7+r*2,-4+r*5]),20);
       paint(l,q,[[-3,-2],[3,-2],[4,1],[0,3],[-4,1]],IR,null,.56);l.line(...q.at(-3,-2).map(round),...q.at(3,-2).map(round),SHN[0])}
     // the neck and head: a thick iron neck, a round crown with a little turret on it, a dark pick for a beak
     paint(l,J(body,angOf(body,neck)),lathe([[0,9],[Math.hypot(neck[0]-body[0],neck[1]-body[1]),6.5]]),IR,null,.5);
     const hj=J(neck,90-fire*13);
     paint(l,hj,[[-7,2],[-6,-5],[0,-8],[7,-6],[9,0],[6,5],[-3,6]],IR,null,.52);
     paint(l,hj,[[-4,-6],[-4,-12],[-2.5,-12],[-2.5,-10],[-.5,-10],[-.5,-12],[1,-12],[1,-10],[3,-10],[3,-12],[4.5,-12],[4.5,-6.5]],[IR[1],IR[2],IR[3],IR[4],IR[5]],null,.6);
     paint(l,hj,[[6,-4],[15,-4.5],[24,-1.5],[27,3],[22,2],[15,3],[7,3]],BK,null,.55);
     l.line(...hj.at(8,-3.6).map(round),...hj.at(21,-2.4).map(round),IR[3]);
     const e=hj.at(3,-2);l.rect(round(e[0])-1,round(e[1])-1,3,3,INK);if(dead<=.7){l.rect(round(e[0]),round(e[1])-1,2,2,F[3]);l.px(round(e[0])+1,round(e[1])-1,hot?F[5]:F[4])}
   });
   // the near wing: seven blade feathers from the shoulder, the fan's last three its blades
   // the near wing: its coverts a solid fan from the shoulder, seven blade feathers out of them laid back to front;
   // the fan's last three are its blades
   part(l=>{
     const hs=Array.from({length:7},(_,n)=>add(root,dir(wingA(n)),15));
     for(let n=6;n>=0;n--)quill(l,J(hs[n],wingA(n)-12),24,n%2?ID:IR);
     paint(l,J(root),[[0,0],...hs.map(h=>[h[0]-root[0],h[1]-root[1]]).reverse()].map(([x,y],i)=>i?[x*.92,y*.92]:[x,y]),IR,null,.52);
   });
   for(let n=4;n<7;n++)if(alt){const aa=wingA(n),hg=add(root,dir(aa),15);bite(hg,add(hg,dir(aa-12),24),4)}
   part(l=>{const j=J(add(root,[2,1]));paint(l,j,[[-8,-4],[2,-7],[9,-3],[8,4],[-6,5]],IR,null,.58);l.line(...j.at(-6,-4).map(round),...j.at(6,-5).map(round),SHN[1])});
   bite(neck,end,6);
   if(active){
     if(alt){const aT=wingA(6)-8;part(l=>vowSmear(l,arc(T(root),37,aT-70,aT,12),7,TR,1))}
     else{const R=Math.hypot(end[0]-body[0],end[1]-body[1]),a1=angOf(body,end);part(l=>vowSmear(l,arc(T(body),R,a1+40,a1,12),7,TR,1))}
   }
 }else{
   const star=z===9,hub=P(0,star?-39:-(30-bob)),rad=star?32:23;
   if(star&&alt)hub[1]+=round(9*load-8*fire);
   const spin=(walk?f.n*speeds[z]/rad:0)+fire*2.1-load*.85+evade*1.6;
   if(star)part(l=>{
     for(const s of [-1,1]){
       const t=feet(s*13,s>0,s>0?0:4);
       hinge(l,hub,add(t,[0,-4]),21,s,4,U);talon(l,t);
     }
   });
   part(l=>{
     const j=J(hub,90-spin*57);
     ring(l,j,0,rad,metal);
     for(let n=0;n<(star?6:10);n++){
       const q=j.sub(0,0,n*(star?60:36)),t=star?rad-6+(alt?-14*load+fire*4:fire*13):rad-3;
       haft(l,q,4,t,1.8,U,{bands:[9,t-3],bandR:D});
       const spike=q.sub(t,0,star?0:-29);
       paint(l,spike,star?tooth:[[-4,-5],[4,-6],[11,-1],[4,0],[2,5],[-5,5]],star?W:S,D);
       if(star){
         pommel(l,q,t,5,U,{gem:O});
         if(alt)blade(l,q,t+1,t+6+8*fire,2.4,O);
       }
     }
     plate(l,hub,shield,metal,D,90-spin*57);
     pommel(l,j,0,8,U,{gem});
     if(star)eye(l,hub);
     if(!star){
       const skull=add(hub,[3,-5]);plate(l,skull,cap,W,U);
       eye(l,add(skull,[6,-1]));
       for(let n=0;n<3;n++)blade(l,J(add(skull,[n*4,6])),0,9,2,H);
     }
   });
   const p=add(hub,[rad+5+fire*(star?14:5),0]);
   if(active)part(l=>smear(l,arc(T(hub),rad+3,170,18),7,HERO.smear));
   bite(add(hub,[8,-rad*.6]),add(p,[0,rad*.6]),4);tip=p;
 }
 if(f.tip&&dead===0)part(l=>{
   const j=J(tip);blade(l,j,-5,6,1.8,F);blade(l,j.sub(0,0,90),-6,7,1.7,W);
 });
 rim(Q.img);despeckle(Q.img);Q.finish({selout:false});
 for(let y=Q.oy;y<Q.h;y++)Q.img.d.fill(0,y*Q.w,(y+1)*Q.w);
 if(dead>.18){
   // Once the clasps give way the plates separate and land on the floor.
   Q.img=crumble(Q.img,clamp((dead-.18)/.82),Q.oy,{seed:47+z,spread:beast?28:40,cell:beast?13:9});
 }
 const top=Math.max(12,k.h-settle);
 return {F:Q,boxes,body:torso||[dx-k.w,-top,k.w*2,top-lift],tip:tip.map(round)};
}
export function menagerie(k){
 const z=k.index-15,clips={};
 function clip(name,n,fn,loop=false){
   clips[name]={loop,frames:Array.from({length:n},(_,j)=>({a:j*tau/n,n:j,d:4,...fn(j,j*tau/n)}))};
 }
 clip('idle',10,(j,a)=>({bob:sin(a),d:7+z%3,open:.15+.1*cos(a)}),true);
 clip('march',8,(j,a)=>({d:[3,4,4,3,3,5,4,4,3,4][z],adv:speeds[z],bob:-cos(2*a)*2}),true);
 for(const [m,name] of k.drill.entries()){
   const dist=thrusts[z]+m*3;
   clip(name,15,(j,a)=>{
     const fire=[0,0,0,0,0,.13,.5,.9,1,.96,.7,.35,.15,.05,0][j];
     const load=[0,.24,.58,.87,1,.92,.37,0,0,0,0,0,0,0,0][j];
     const hop=(name==='dive'?26:name==='pounce'?15:name==='toss'?7:name==='mill'?22:name==='roll'?4:name==='bloom'?6:0)*[0,0,0,0,0,.44,.88,1,.67,.18,0,0,0,0,0][j];
     return {load,fire,hop,open:[.1,.2,.42,.78,1,1,1,.83,.12,0,.2,.26,.14,.07,0][j],d:[2,4,4,4,holds[z]+m*3,3,2,2,3,4,5,5,5,6,5][j],
       tip:j===4,adv:[0,0,0,0,0,0,.25,.5,.25,0,0,0,0,0,0][j]*dist,live:j>=7&&j<=9?1:0};
   });
 }
 clip('dodge',8,j=>({evade:[0,0,.65,1,.75,.3,0,0][j],adv:j>=2&&j<=4?-8:0,fold:[0,1,0,0,0,.3,1,0][j],d:3}));
 clip('hurt',4,j=>({hurt:[1,.8,.4,0][j],open:1-j/3,d:3}));
 clip('death',12,j=>({hurt:1-Math.min(j,3)/3,dead:[0,.08,.18,.28,.39,.51,.62,.75,.85,.94,1,1][j],
    a:Math.min(j,3)*.36,open:Math.min(j,3)/3,d:j===11?18:4}));
 return {clips,draw:(...args)=>draw(k,...args)};
}

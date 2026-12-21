// Ten separate skeletons. Coordinates below are relative to the soles.
// The jaws, stingers and talons return their own contact sites as they draw.
import {Frame,add,dir,ikp} from '../../rig.mjs';
import {clamp} from '../../px.mjs';
import {FG,ENV,GD,HERO} from '../_plate.mjs';
import {INK,ZOMBIE} from '../../palette.mjs';
import {joint,sculpt,trim,blade,pommel,haft,chain,lathe,rivets,angOf,mid,smear,arc,rim,despeckle,crumble} from '../../bosses/_forge.mjs';
import {metals,ring} from './armour.mjs';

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
 if(beast){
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
   const body=P(0,-30),neck=add(body,[10+fire*16,-14+fire*12-load*3]),end=add(neck,[24,2+fire*6]);
   part(l=>{
     for(const s of [-1,1]){
       const to=feet(9*s,s>0,s>0?0:4);
       hinge(l,body,add(to,[0,-5]),16,s,4,U);talon(l,to);
     }
     for(let n=0;n<4;n++)paint(l,J(body,-53+11*n+sway*5),feather,B,S);
     tube(l,body,neck,12,metal);plate(l,body,shield,U,GD);
     plate(l,neck,cap,B,S);
     paint(l,J(neck,90-fire*13),[[6,-4],[15,-5],[24,-2],[27,5],[24,10],[21,5],[7,3]],A,W);
     eye(l,add(neck,[6,-3]));
   });
   for(let n=0;n<7;n++)part(l=>{
     const a=-36-12*n-22*load-42*hop/12+(alt?fire*125:fire*22)+sway*7;
     const root=add(body,[-3,-6]),hinge=add(root,dir(a),15);
     tube(l,root,hinge,6,B,null);paint(l,J(hinge,a-12),feather,n%2?B:S,U);
     if(alt&&n>3)bite(hinge,add(hinge,dir(a-12),24),4);
   });
   part(l=>{plate(l,body,cap,B,D);pommel(l,J(body),0,5,U,{gem:O})});
   bite(neck,end,6);streak(body,end);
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

// Courtiers, tradesmen and condemned. Footfalls share the collision clock.
// All dimensions are native pixels; the hero's torso is 16, arm 8.5+7.5,
// thigh/shin 15.5+15 and head ~11x12. Widths include costume.
import {studio,R,sin,cos,PI,abs,at,add,along,dir,ikp,angOf,M,INK,S,K,G,A,W,B,V,T,O,F,C,H,L,J,P,Y,HERO,ZOMBIE} from './kit.mjs';
import {mask} from './court_faces.mjs';
import {insignia,ornaments,weapon} from './court_tools.mjs';
const D=M.brass,E=M.rose,N=M.clay;
const patterns={
 // leg length, torso, half shoulders, half waist, arm length, girth, lean, foot spread, coat, armour, flesh
 3:[34,18,9,6,19,3,11,8,C,S,B],
 5:[39,22,15,16,25,5,6,11,M.frock,A,M.clay],
 6:[28,16,10,7,19,2.4,28,7,M.frock,H,J],
 9:[40,22,11,7,24,3.5,14,9,T,A,B],
 11:[34,17,8,5,18,2.7,3,6,K,V,L],
 12:[39,23,16,10,26,5.2,11,12,C,M.copper,N],
 13:[41,21,9,7,22,2.9,-6,7,O,T,W],
 14:[39,19,10,8,21,3.4,12,8,M.moss,E,J],
 15:[38,18,10,6,21,3,8,9,K,D,B],
 21:[34,18,10,7,19,3.3,10,8,T,H,L],
 22:[44,21,8,5,26,2.5,18,11,L,K,L]
};
const snap=q=>q.map(R);
const mod=(x,n)=>(x+n)%n;
const step=(f,far)=>{
 const u=mod(f.j+(far?4:0),8);
 return [(2-(u>4?8-u:u))*f.stride,u>4?Math.round(7*sin((u-4)*PI/4)):0];
};
const angle=(a,b,c,f)=>a+(b-a)*f.load+(c-a)*f.fire;
function solve(k,f){
 const {n}=k,{walk,j,a,load:u,fire:v,hurt:i,dodge:z,death:d,name}=f;
 const [legs,back,shoulders,waist,reach,r,lean,spread,coat,metal,skin]=patterns[n];
 const hang=n===3&&!f.second&&!d;
 const swing=name==='pendulum',kick=name==='kick',cast=['portrait','ink','blot','acid','birth','seed','uproot','rewind','build','alms','bid','release','inhale'].includes(name);
 const heavy=['hammer','mallet','cleave','chime','knuckle'].includes(name);
 const wind=sin(a-1)*1.4+(walk?3:0)+3*u+v*6+z*4;
 const D=n===11?Math.max(z,name==='blot'?u:0,d):0;
 const flare=walk?cos(a):0;
 const dance=n===3?sin(a)*3:0;
 const jump=hang?16+R(2*f.bob+u*17+v*8+z*29):z*6+(kick?24*v:0);
 const tilt=lean+i*-33+z*-13+(walk?3+2*flare:2*f.bob)-u*(heavy?39:cast?16:21)+v*(heavy?28:cast?14:25);
 const hip=snap([hang?dance-12*u+v*(swing?36:12):4*v-2*u-4*i, -legs-.5-jump+R(-f.bob)+u*3+v*(heavy?6:2)+d*13+D*11]);
 const neck=add(hip,dir(180-tilt),back),head=at(neck,1.5+2*v,-1.4+.6*f.bob);
 const torso=along(hip,neck,.56),sh=along(hip,neck,.86);
 const shouldersX=shoulders*.66;
 const nearSh=at(sh,-shouldersX+v*shoulders*.67-u*2,-1+u*-2),farSh=at(sh,shouldersX-v*shoulders*.28,1);
 const side=far=>{
   const sign=far?1:-1;
   let [sx,up]=walk?step(f,far):[spread*sign,0],root=at(hip,sign*waist*.5,0);
   let end=[sx+z*sign*3,-3-up];
   if(hang)end=at(root,4*sign+4*cos(a+sign)-u*5-v*(swing?-16:6),legs-3-abs(4*flare+sign*3)-v*6);
   if(z||kick)end=at(end,sign*z*4-v*8,-jump*.87-2*z);
   if(kick&&!far)end=along(end,at(root,legs-3,16),v);
   const leg=ikp(root,end,legs*.526,legs*.502,-1);
   const shoulder=far?farSh:nearSh;
   let rest=far?[9+4*flare,reach*.66]:[12-6*flare,reach*.54];
   let pull=far?[reach,9]:[-10,-reach+4],extend=far?[-13,reach*.76]:[reach+2,5];
   if(n===3&&!hang&&far)rest=[9,14];
   if(n===3&&hang&&far){rest=[-4,-16];pull=[2,-19];extend=[-6,-17]}
   if(n===3&&!far){rest=[14,13];if(swing){extend=[19,8];pull=[-8,10]}}
   if(n===5){rest=far?[21,7]:[7,20];if(name==='scales'){pull=far?[4,-8]:[-13,6];extend=far?[22,5]:[10,21]}}
   if(n===6){rest=far?[14,7]:[10,12];pull=[-10,10];extend=[23,4]}
   if(n===9){rest=far?[9,21]:[15,10];if(name==='knuckle')extend=[reach,6]}
   if(n===11||n===13){
     rest=far?[15,7]:[-4,reach-2];
     extend=far?[22,6]:[17,12];pull=far?[-1,-18]:[9,-7];
     if(name==='portrait'||name==='birth'){pull=far?[6,15]:[16,14];extend=far?[19,-4]:[-9,16]}
     if(name==='lance'){pull=far?[3,2]:[15,4];extend=far?[24,13]:[10,9]}
   }
   if(n===12){rest=far?[21,16]:[12,22];if(name!=='cleave'){pull=far?[22,-9]:[-17,18];extend=far?[15,17]:[-8,23]}if(name==='furnace'){pull=far?[6,-9]:[19,14];extend=far?[21,9]:[-13,14]}}
   if(n===14){rest=far?[17,5]:[17,9];if(name==='shear'){pull=far?[21,2]:[0,17];extend=far?[17,0]:[20,9]}}
   if(n===15){rest=far?[12,11]:[12,15];if(far&&name==='minute'){pull=[5,-10];extend=[22,0]}}
   if(n===21){rest=far?[14,12]:[10,10];if(name==='bolt'){pull=far?[14,4]:[3,1];extend=far?[20,5]:[13,4]}}
   if(n===22){rest=far?[7,reach]:[-2,reach];pull=far?[19,16]:[-5,-22];if(kick){extend=far?[13,19]:[-20,6]}if(name==='wire'){pull=far?[10,-14]:[-17,16];extend=far?[13,-8]:[20,17]}}
   if(cast&&![5,11,12,13].includes(n)){pull=far?[13,5]:[5,-14];extend=far?[-4,14]:[reach+1,5]}
   if(heavy&&!far)extend=[reach,12];
   const target=at(shoulder,angle(rest[0],pull[0],extend[0],f)-z*7-i*12,angle(rest[1],pull[1],extend[1],f)+2*sin(a+sign)-i*9-z*11);
   const arm=ikp(shoulder,target,reach*.515,reach*.485,1);
   return {root,knee:leg.mid,foot:leg.end,shoulder,elbow:arm.mid,palm:arm.end,far};
 };
 return {n,k,f,legs,back,shoulders,waist,reach,r,coat,metal,skin,near:side(false),far:side(true),hip,torso,neck,head,tilt,hang,wind,jump,cast,heavy,kick,D};
}

export function falcon(s,q,f){
 const {cut,gem,line}=s;
 const a=90-62*cos(f.a)*f.fire;
 for(const z of [-1,1]){
   const x=at(q,-3,-5);
   if(f.fire>0)for(let j=0;j<5;j++){
     let len=18+7*f.fire-j*2;
     cut(x,[[0,1],[-8,-7],[-len,-9+j],[-len+6,-4+j],[-12,1+j],[-6,3+j]],z<0?K:S,a+z*(22+23*f.fire)+j*7,z===1?-.3:-1);
   }
   else if(z===-1){
     const a=90-9*sin(f.a-.7);
     cut(x,[[1,2],[-8,-8],[-20,-13],[-16,-7],[-18,-7],[-11,0],[-7,0]],S,a);
     cut(x,[[-5,-3],[-15,-8],[-13,-4],[-8,-1]],W,a,-1,null);
   }
   else {
     // The paired fans lift out of phase before the launch.
     for(let i=0;i<3;i++){
       const len=14+i*2;
       cut(x,[[0,-2],[-8,-3],[-len,-2],[-len+4,1],[-4,3]],i===1?S:K,77+i*14+11*sin(f.a-i*.35),i===2?-1:0);
     }
   }
   if(z===-1)mask(21,s,q,f,.04);
 }
 line(at(q,-5,-4),at(q,-12,-7),A[5]);gem(at(q,-4,-3),2,D);
}

function leg(s,g,j){
 const {foot:p,knee:m,root:a,far}=j;
 const {n,r,metal,coat,skin,f}=g;
 const {stem,gem,cut,line}=s,d=far?-1:0;
 const bone=n===9||n===22;
 stem(a,m,bone?r*.85:r*1.23,r*.82,bone?skin:coat,d);
 stem(m,p,bone?r*.72:r,r*.57,bone?skin:metal,d);
 if(n===9){
   const b=along(m,p,.82);
   stem(at(m,-3,2),at(b,-2,0),1.5,1,B,d);
 }else{
   const q=along(m,p,.26);
   cut(q,[[-r-1,-3],[r,-3],[r+1,1],[-r,2]],n===22?H:metal,90,d);
   if(!far)line(at(q,-r,-2),at(q,2,-2),n===3?W[4]:A[4]);
 }
 const t=n===3||n===15||n===12;
 gem(m,r*.86+1,t?metal:bone?skin:coat,d);
 if(t&&!far)gem(at(m,1,-1),1.6,G);
 const angle=g.hang?52:g.kick&&!far?90+70*f.fire:90;
 cut(p,[[-2,-4],[2,-3],[4,-1],[8,0],[9,2],[6,3],[-3,3],[-3,-1]],bone?skin:t?metal:n===13?O:H,angle,d);
 if(!bone&&n!==13&&!g.hang&&!far&&!(g.kick&&f.fire)){
   line(at(p,-2,2),at(p,7,2),t?K[1]:H[0]);
   line(at(p,-2,-2),at(p,3,-1),t?S[4]:H[4]);s.dot(at(p,2,-1),A[5]);
   line(at(p,5,0),at(p,7,0),t?metal.at(-2):H[4]);
 }
 if(g.kick&&!far){
   const toe=add(p,dir(angle),8);
   s.hit(m,toe,5);s.trail(a,g.legs+3,17,angOf(a,toe),6);
 }
}
function arm(s,g,j){
 const {palm:p,elbow:m,shoulder:a,far}=j;
 const {n,r,metal,coat,skin,f}=g;
 const {stem,gem,cut,line}=s,d=far?-1:0;
 const bare=[6,9,12,13,22].includes(n),steel=[3,5,15].includes(n);
 stem(a,m,r*1.1,r*.74,bare?skin:coat,d);
 gem(m,r*.83,bare?skin:metal,d);
 stem(m,p,r*.99,r*.59,bare?skin:metal,d);
 if(![11,13,22].includes(n)){
   const q=along(m,p,.68);
   cut(q,[[-2,-r],[1,-r],[2,r],[-2,r]],steel?D:n===12?K:metal,angOf(m,p),d);
 }
 if(steel){
   cut(a,[[-r-3,3],[-r,-4],[1,-r-2],[r,-3],[r+1,2],[1,r+2],[-3,r+1]],metal,90,d);
   if(!far)gem(at(a,0,-1),2,G);
 } else if(n===14||n===11){
   cut(a,[[-6,-1],[-3,-5],[1,-6],[4,-3],[4,1],[0,5],[-3,4]],coat,90,d);gem(at(a,-1,2),1.6,E);
 } else if(n===21){
   for(let i=0;i<3;i++)cut(at(a,-3+i*2,-2+i),[[-5,-1],[-2,-3],[4,-1],[2,4],[-5,6]],T,87+i*3,d);
 } else if(n===12){
   gem(a,r+1,skin,d);
   cut(a,[[-8,1],[-6,-6],[0,-8],[6,-4],[6,1],[0,-1],[-4,1],[-7,4]],M.copper,90,d);
   line(at(a,-6,0),at(a,-2,-2),A[5]);gem(at(a,-2,-4),1.7,K);
 }
 if(n===3){
   for(let i=0;i<2;i++){
     const z=along(a,m,.21+.27*i);
     cut(z,[[-3,-5],[1,-5],[3,-1],[3,4],[-1,4],[-3,0]],S,angOf(a,m),d);
   }
   gem(at(a,-1,-1),2,G);
 } else if(n===13){
   const u=along(a,m,.4);
   line(at(a,-1,0),at(u,-1,0),O[4]);gem(m,2.5,O,d);
   line(at(m,-2,1),at(along(m,p,.7),-2,0),O[3]);
 } else if(n===22){
   const cuff=along(m,p,.64);
   cut(cuff,[[-2,-4],[2,-4],[3,3],[-2,4]],A,angOf(m,p),d);
   if(!far){
     const end=at(cuff,-3-6*sin(f.a-1)-f.fire*9,12-5*f.fire);
     s.link(cuff,end,S,2);gem(end,2.5,A);s.dot(end,INK);
   }
 }
}
function fist(s,g,j){
 const p=j.palm,r=Math.min(4,g.r*.72+.75),m=[3,5,15,21].includes(g.n)?g.metal:g.skin;
 const d=j.far?-.6:0;
 s.cut(p,[[-r,0],[-r*.55,-r],[r*.72,-r],[r,0],[r*.72,r],[0,r],[-r,.5*r]],m,90,d);
 s.line(at(p,-1,-1),at(p,1,-1),m.at(-2));s.dot(at(p,1,0),m[1]);
 s.line(at(p,-2,0),at(p,-1,1),m.at(-2));s.dot(at(p,0,1),m[1]);
 if(g.cast||g.n===6||g.n===22){
   for(let i=0;i<3;i++){
     const q=at(p,1,i*1.45-1.4),z=at(q,3+g.f.fire*(i===1?3:2),i-1);
     s.line(q,z,m.at(-2));s.dot(at(z,0,i===2?-1:1),m.at(-1));
     if(i===1&&g.n===6)s.dot(q,G[3]);
   }
 }
}
function hem(s,g){
 const {hip:q,coat,metal,waist:w,n,f,wind,neck:t}=g;
 const {cut,cloth,stem,line,gem}=s;
 if(n===14){
   for(let i=-2;i<=2;i++){
     const [x,lift]=f.walk?step(f,i%2===0):[0,0];
     const a=at(q,i*3,-4),base=[i*12+x,-2-lift];
     if(f.dodge>0){base[1]-=f.dodge*8;base[0]-=i*4*f.dodge}
     const root=ikp(a,base,22,21,i<0?1:-1);
     const m=at(root.mid,2*sin(f.a+i),0);
     stem(a,m,6,4,i%2?T:coat,-.1*abs(i));stem(m,base,4,2,i%2?T:coat);
     const toe=at(base,(i<0?-1:1)*(7+abs(i)*3),-2+2*sin(i*3+f.a));
     stem(base,toe,2.6,.8,T);
     for(let u of [0,.5,.78]){
       const root=along(m,base,u),branch=at(root,4*sin(f.a+i+u)+4,4);
       stem(root,branch,1.8,.6,T);
     }
     line(at(toe,0,-1),at(toe,-3,-3),M.moss[4]);
     cut(m,[[0,0],[1,-7],[6,-10],[5,-6],[7,-6],[3,0]],M.moss,90-i*34);
     gem(m,2.5,E);
   }
   return;
 }
 if(n===11){
   const l=at(q,-w,-4),r=at(q,w,-4);
   const x=-26-wind;
   cloth(l,r,[x,-2],[13+f.bob,-2],coat,7,3);
   cloth(at(l,1,1),r,[x+7,-6],[7,-6],M.frock,6,3);
   for(let i=0;i<8;i++){
     const b=at(q,i-5,-4),p=[x+7*i, -2+R(sin(f.a+i))];
     const pleat=at(along(b,p,.6),2.8*sin(f.a-i*.65),-2);
     stem(b,pleat,1.6,2.7,coat,-.3);
     stem(at(pleat,0,-2+sin(f.a-i)),p,2.7,i%2?1:3,coat,-1.3);
     const tip=along(pleat,p,.79);
     if(i%2)line(pleat,tip,K[5]);
     stem(at(p,0,-1),at(p,-4,0),1,2,V);
   }
   return;
 }
 if(n===13)return;
 const long=n===21||n===5||n===6;
 const hemY=long?16:11;
 cloth(at(q,-w,-4),at(q,w,-4),at(q,-w-4-wind,hemY),at(q,w+3,hemY-2),coat,n===22?3:5,n===22?5:2);
 if(n===3||n===9||n===15||n===12){
   const top=at(q,-4,-4);
   cloth(top,at(q,6,-4),at(q,-6-wind*.7,17),at(q,5,15),n===12?H:n===15?M.nightblue:coat,3,2);
   gem(at(q,1,8),2.2,n===9?B:A);
 }
}
function trunk(s,g){
 const {hip:q,metal,coat,skin,waist:w,neck:t,n,shoulders:b,f}=g;
 const {cut,gem,line,stem,link,dot}=s,m=g.torso;
 if(n===9||n===22){
   stem(q,t,5,4,n===9?K:ZOMBIE.rot);
   for(let i=0;i<6;i++){
     const p=along(t,q,.23+i*.115),h=10-i*.95;
     cut(p,[[-h,-1],[-h*.67,-3],[h*.5,-2],[h,-1],[h-1,2],[4,2],[1,4],[1,0],[-4,-1],[-h,2]],n===9?B:L,90-g.tilt*.6,-i*.09);
   }
   if(n===9){
     stem(at(t,-7,1),at(q,5,-1),2,1.8,H);
     gem(at(m,-1,2),2.5,A);dot(at(m,-1,2),H[1]);
   }else{
     const base=at(m,1,1);
     line(at(base,-2,-4),at(base,2,5),C[1]);
     for(let i=-1;i<=1;i++)line(at(base,-2+i,1+i*3),at(base,2+i,i*3),A[4]);
   }
 }else if(n===13){
   stem(q,t,7,5,M.teal);
   cut(m,[[-7,-12],[-5,-9],[5,-11],[10,-6],[8,2],[11,7],[9,15],[4,18],[-4,18],[-10,14],[-11,6],[-6,-1]],O,90,-.65);
   for(let i=0;i<5;i++){
     const x=5-Math.floor(i/2);
     cut(at(m,0,-8+2*i),[[-x,-1],[1,1],[x,-1],[x,0],[1,2],[-x,0]],Y,90,.3,null);
   }
   for(let i=-8;i<=8;i++){
     const bottom=16-R(i*i*.045),start=R(4+2*sin(.38*i+f.a));
     for(let y=start;y<bottom;y++)dot(at(m,i,y),T[Math.max(0,3-R(abs(i)/4)-R((y-start)/12))]);
     dot(at(m,i,start),O[3]);
   }
   const bud=at(m,1+2*cos(f.a),8+R(f.bob)-2*f.load);
   const curl=at(bud,-2,4);
   line(at(m,-8,10),at(curl,-2,2),T[5]);
   stem(at(bud,-2,2),curl,1.8,2.2,L);stem(curl,at(curl,5,0),1.4,.9,W);
   gem(bud,3.6,W);
   dot(at(bud,1,0),INK);line(at(bud,2,1),at(bud,3,1),L[2]);
   line(at(m,-8,13),at(m,-5,16),O[3]);line(at(m,-4,17),at(m,4,17),O[2]);
   line(at(m,-10,4),at(m,-9,12),O[4]);
   line(at(m,9,1),at(m,10,10),O[3]);

   for(let i of [0,3,7])line(at(m,-8+i*.4,5-i),at(m,-7+i*.4,1-i),W[5]);
   for(let j=0;j<4;j++)dot(at(m,-6+3*j,3+R((j*5-f.a*2+13)%11)),O[3]);
   return;
 }else{
   const deep=n===5||n===12;
   const shape=[at(t,-b,4),at(t,-6,-3),at(t,5,-3),at(t,b,4),at(m,b+(deep?3:0),4),at(q,w+1,2),at(q,-w-2,2),at(m,-b,1)];
   cut([0,0],shape,n===3?S:n===12?skin:coat);
   if(n===5){
     cut(m,[[-12,-10],[4,-12],[13,-5],[18,6],[15,13],[4,17],[-10,12],[-12,6]],M.copper);
     for(let i of [-5,1,7])stem(at(m,-7,i),at(m,12,i+2),1.8,2,A);
     link(at(m,-8,-8),at(m,13,-5),G,7);
     stem(at(m,10,-7),at(m,13,11),2.5,2.5,H);
     for(let i of [-3,3,9])gem(at(m,11+i*.12,i),1.7,G);
   }else if(n===12){
     const grate=at(m,4,0),span=10+R(f.load*3-f.fire*2);
     cut(grate,[[-span,-9],[span,-9],[span-1,8],[0,11],[-span+1,7]],K);
     // As the bellows expand the grate opens and a second flame rises.
     for(let i=-span+1;i<span;i++){
       const y=R(-4-3*sin(2*f.a+i*.8)-2*f.load);
       for(let j=-7;j<=7;j++){
         const heat=R(2.4+.5*sin(i*.5+f.a)+j*.25+f.load*1.5);
         dot(at(grate,i,j),F[j<y?0:Math.min(4,Math.max(1,heat))]);
       }
     }
     for(let i=-1;i<=1;i++){
       const x=i*R(span*.52);
       line(at(grate,x,-8),at(grate,x,8),K[1]);line(at(grate,x-1,-8),at(grate,x-1,8),A[3]);
     }
     for(let z of [-1,1]){
       stem(at(grate,z*span,-9),at(grate,z*(span-1),9),2.6,2,D);
       stem(at(grate,-span+1,z*8),at(grate,span-1,z*8),1.7,1.6,K);
       gem(at(grate,z*span,-8),2,D);
     }
   }else{
     for(let i=0;i<3;i++){
       const y=3+i*5;
       line(at(t,-5,y),at(t,2,y+3),n===11?V[2]:metal.at(-2));gem(at(t,3,y+3),1.4,G);
     }
   }
 }
 if(n!==13){
   stem(at(q,-w-2,0),at(q,w+1,1),2.5,2.5,H);gem(at(q,3,0),3,n===9?B:G);
   if(n===6||n===5||n===21)for(let i=-1;i<=1;i++){
     if(n===21&&i!==-1)continue;
     const x=at(q,7*i+1+sin(f.a-i)*(f.walk?3:1)-4*f.fire,5+i%2+cos(f.a-i));
     gem(x,i===0?5:4,H);line(at(x,-2,-3),at(x,2,-3),G[2]);gem(x,1.5,G);
     if(n===6&&i===0){
       line(at(x,0,-2),at(x,0,2),G[3]);line(at(x,-1,-1),at(x,1,-1),G[4]);
     }
   }
 }
}
export function draw(k,f){
 const g=solve(k,f),s=studio(k,f);
 const {n,hip,neck,head,far,near,hang,wind,jump}=g;
 insignia(s,g);arm(s,g,far);fist(s,g,far);
 if(n!==14&&n!==11){leg(s,g,far);leg(s,g,near)}
 hem(s,g);trunk(s,g);
 if(n===21){
    if(!f.second&&!(f.name==='release'&&f.j>=6))falcon(s,at(head,0,-2),{...f,fire:f.name==='release'?f.load:0});
    else s.cut(neck,[[-8,-3],[3,0],[8,-3],[7,2],[-8,1]],C);
 }else mask(n,s,head,f,Math.max(-.32,Math.min(.36,(g.tilt-6)*.009)));
 ornaments(s,g);arm(s,g,near);
 weapon(s,g);fist(s,g,near);
 let top=R(head[1]-12),bottom=-jump;
 if(n===21&&f.second)top+=10;
 if(n===11&&g.D>0){
   const q=s.frame.img,ox=s.frame.ox,oy=s.frame.oy,pixels=q.d.slice();
   const drop=R(g.D*(f.death?78:37));
   q.d.fill(0);
   for(let y=0;y<oy-drop;y++)for(let i=0;i<q.w;i++){
     const color=pixels[y*q.w+i];if(color)q.px(i,y+drop,color);
   }
   s.stem([-24,-2],[22,-2],2,2,V);
   top+=drop;
   if(f.name==='blot')s.hit([4,-5],[18,-4],4);
 }
 const w=k.w-(n===5?4:n===12?3:1),x=R(hip[0]*.5+neck[0]*.5);
 // Spare the last independent prop as the rest of the body comes apart.
 const out=s.finish([x-w,top,2*w,Math.max(7,bottom-top)],undefined,n!==11);
 if(f.death>.22){
   const t=(f.death-.22)/.78;
   const dropped=studio(k,f),{gem,stem,cut,line}=dropped;
   if(n===3){
     const pivot=along([0,-68],[-13,-4],Math.min(1,t*t*2));
     stem(at(pivot,-9,0),at(pivot,9,0),2,2,H);
     for(let i=0;i<3;i++)line(at(pivot,-8,i-1),at(pivot,-18,-10*(1-t)+i-4),A[3]);
   }
   if(n===6||n===15||n===5)for(let j=0;j<9;j++){
     const p=[(j-4)*13*t,-2-Math.abs(Math.sin((1-t)*(4+j*.29)))*(1-t)*57];
     gem(p,2.3+j%2,n===5?A:G);
     if(n===15)gem(p,1.2,K);
   }
   if(n===12||n===13||n===14||n===22||n===9){
     const material=n===12?F:n===22?S:n===13?O:n===14?E:B;
     for(let i=-4;i<=4;i++){
       const q=[i*14*t,-5-(1-t)*(32+Math.abs(sin(i+1))*49)];
       const angle=70+t*360*(i%2?-1:1);
       if(n===9||n===22){
         const end=add(q,dir(angle),n===22?14:8);
         stem(q,end,n===22?1.8:1.4,n===22?.5:1.4,material);
         if(n===9)gem(end,2.4,B);gem(q,2,n===22?A:B);
       }else cut(q,[[-2,0],[1,-5],[3,-2],[0,4]],material,angle);
     }
   }
   if(n===21&&!f.second)falcon(dropped,[-8-t*43,-61-50*t],{a:t*10,fire:1});
   dropped.frame.finish({selout:false});
   out.F.img.blit(dropped.frame.img,0,0);
   out.F.img.d.fill(0,out.F.w*out.F.oy);
 }
 return out;
}

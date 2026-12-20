// Costume pieces are painted in the local space of the original bones.
// No resampling or interpolation of finished sprites.
import {HERO,INK} from '../palette.mjs';
import {Img} from '../px.mjs';
const {sin,cos,PI,round:R}=Math;
const gold=HERO.gold,steel=HERO.steel,night=HERO.iron,ivory=[...HERO.skin.slice(0,3),HERO.skin[4],HERO.shirt[3]],
 violet=[...HERO.scarf.slice(1),HERO.shirt[3]],sea=HERO.coat.slice(1),red=[...HERO.lining,...HERO.skin.slice(2,4)];
export function bench(L,[x,y],a=0){
 const c=cos(a),s=sin(a),P=(u,v)=>[R(x+u*c-v*s),R(y+u*s+v*c)];
 const line=(k,...q)=>{for(let i=2;i<q.length;i+=2)L.line(...P(q[i-2],q[i-1]),...P(q[i],q[i+1]),k)};
 const fill=(k,...q)=>{let path=[];for(let j=0;j<q.length;j+=2)path.push(P(q[j],q[j+1]));L.poly(path,k)};
 const dot=(k,u,v)=>L.px(...P(u,v),k);
 const jewel=(u,v,r,C)=>{
  fill(INK,u-r-2,v,u,v-r-2,u+r+2,v,u,v+r+2);
  fill(C[1],u-r,v,u,v-r,u+r,v,u,v+r);
  fill(C[3],u-r,v,u,v-r,u+1,v,u,v+2);
  line(C[2],u,v+r-1,u+r-1,v);line(C[4],u-2,v-1,u,v-2)
 };
 // A fold is a chain of tapered quads, with the hem facing the light.
 function fold(C,w,points,trim=gold){
  let left=[],right=[],ridge=[];
  for(let i=0;i<points.length;i++){
   let [x,y]=points[i],b=points[i+1]||points[i],p=points[i-1]||points[i];
   let t=Math.atan2(b[1]-p[1],b[0]-p[0]),h=w*(1-i/(points.length-.96)),u=sin(t)*h,v=-cos(t)*h;
   left.push([x-u,y-v]);right.push([x+u,y+v]);ridge.push([x+u*.34,y+v*.34])
  }
  for(let i=1;i<points.length;i++){
   const j=i-1;
   fill(C[1],...left[j],...right[j],...right[i],...left[i]);
   fill(C[2],...left[j],...ridge[j],...ridge[i],...left[i]);
   line(INK,...right[j],...right[i]);line(trim[3],...left[j],...left[i]);
   if(i!==2)line(C[3],...ridge[j],...ridge[i])
  }
 }
 function knot(u,v,size,C){
  for(let side of [-1,1]){
   let b=side*size;
   fill(INK,u,v-3,u+b*.66,v-size*.62,u+b,v-3,u+b*.84,v+4,u+b*.47,v+6,u,v+3);
   line(C[2],u,v,u+b*.7,v-size*.5,u+b*.9,v-2,u+b*.64,v+3,u,v);
   line(C[4],u+b*.3,v-3,u+b*.67,v-size*.5)
  }
  jewel(u,v,4,C)
 }
 function plume(u,v,w,h,b,C){
  fill(INK,u,v,u-3,v-h*.39,u+w*.38,v-h*.84,u+w*.72,v-h,u+w+b,v-h*.74,u+w+b*1.4,v-h*.51,u+w*.69,v-h*.64,u+w*.4,v-h*.52);
  for(let k=0;k<4;k++){
   let y=v-h+k*2;
   line(C[3-(k>>1)],u,v,u+w*.37,y+h*.21,u+w*.73,y+1,u+w+b+k,y+h*.24+k);
  }
  line(C[4],u+w*.42,v-h*.83,u+w*.67,v-h+1,u+w*.8,v-h+1)
 }
 const inset=(k,u,v)=>{const [i,j]=P(u,v);if(L.a(i,j)&&L.a(i,j-1))L.px(i,j,k)};
 return {line,fill,dot,jewel,fold,knot,plume,P,inset}
}
// An articulated elbow shell. The ridged outer flange travels with the ulna.
export function cop(L,p,q,C=steel,trim=gold,size=1){
 const {line,fill,jewel}=bench(L,p,Math.atan2(q[1]-p[1],q[0]-p[0])-PI*.5);
 const scale=arr=>arr.map(v=>v*size);
 fill(INK,...scale([-18,-4,-6,-10,5,-10,11,-4,10,5,3,13,-7,9]));
 fill(C[1],...scale([-15,-4,-6,-8,4,-9,9,-3,8,4,3,11,-6,8]));
 fill(C[2],...scale([-15,-4,-5,-7,4,-8,6,-3,1,5,-7,5]));
 line(C[4],...scale([-14,-4,-4,-7,3,-8,6,-5]));
 line(trim[2],...scale([-12,0,-5,6,3,9,8,4]));line(trim[4],...scale([-8,3,-5,6,-2,7]));
 jewel(-2,-1,3,trim)
}
export function skirt(L,p,lean,C,trim){
 const {fill,line}=bench(L,p,lean);
 for(let j=2;j>=0;j--){
  let v=j*7;
  fill(INK,-17,v-6,11,v-6,13,v+1,1,v+9,-15,v+5);
  fill(C[1],-15,v-5,10,v-5,11,v+1,1,v+7,-14,v+4);
  fill(C[2],-14,v-4,1,v-5,5,v+4,0,v+6,-14,v+3);
  line(trim[3],-14,v+3,0,v+6,10,v+1);
  line(C[4],-10,v,-3,v+2)
 }
}
export function clockwork(F,g,p,smith){
 const C=smith?red:gold;
 const {line,fill,fold,plume,jewel}=bench(F.img,F.P(g.SN),p.lean*PI/180);
 if(smith){
  for(let j=0;j<3;j++){
   const x=-18+j*5,y=-8-j*2;
   fill(INK,x-4,1,x-7,y,x+1,y-2,x+4,1);
   line(steel[2],x-4,-1,x-6,y+2,x,y,x+2,-3);
   line(gold[3],x-5,y+2,x-1,y+1);
   line(red[3],x-3,y-1,x-4,y-4-j,x-2,y-6)
  }
  skirt(F.img,F.P(g.SN),-.22,night,gold);jewel(-6,8,4,gold);
  if(!p.dropped&&g.head[1]<=-10){
  const k=bench(F.img,F.P(g.head),p.ha*PI/-180);
  k.jewel(0,0,7,gold);k.line(gold[3],-9,-7,-4,-11,6,-11,10,-7)
  }
 }else{
  const angle=p.clock*PI*2;
  for(let j=0;j<8;j++){
   const a=angle+j*PI/4;
   line(gold[j<4?2:3],11*cos(a),11*sin(a),14*cos(a),14*sin(a))
  }
  line(night[0],-11,0,-8,-8,0,-11,8,-8,11,0,8,8,0,11,-8,8,-11,0);
  line(gold[3],-9,0,-7,-7,0,-9,7,-7,9,-1);
  line(gold[4],0,0,9*cos(angle),9*sin(angle));
  const d=bench(F.img,F.P(g.bob));
  d.line(night[1],-6,-4,0,7,6,-4);d.line(gold[4],-6,-6,0,-9,5,-6);
  d.line(INK,0,0,6*cos(angle),6*sin(angle));d.jewel(0,0,2,sea)
 }
 cop(F.img,F.P(g.aN.el),F.P(g.aN.hand),smith?night:steel,C,.66);
 cop(F.img,F.P(g.lN.knee),F.P(g.lN.ank),night,gold,.66)
}
export function castellans(F,kind,sh,hip,el,hd,lean){
 const elder=kind==='elder',C=elder?red:sea;
 const {plume,fold,jewel,line}=bench(F.img,F.P(sh));
 const wind=sin(lean*.08);
 for(let j=0;j<3;j++)plume(-5,-7,-23-j*6,14+j*6,6*wind,j===1?gold:C);
 fold(C,7,[[-9,0],[-20,15],[-22+5*wind,30],[-32+8*wind,48]]);
 jewel(-4,0,6,gold);
 line(gold[2],-12,0,-10,6,-4,9,5,6,8,1);
 cop(F.img,F.P(el),F.P(hd),steel,C,.74);
 skirt(F.img,F.P(hip),-.1,C,gold)
}
export function chimera(F,g,p,M){
 const {line,fill}=bench(F.img,F.P(g.S),p.pitch*PI/180);
 for(let j=3;j>=0;j--){
  const y=-22+j*6,x=-19+(j%2)*4-4*p.mane;
  fill(M[0],6,y+1,-3,y-4,-13,y-1,x,y+9,-8,y+6,2,y+8);
  fill(M[2],3,y,-4,y-3,x+6,y+1,x+3,y+6,-9,y+3);
  line(M[3],-2,y-2,-8,y-1,x+5,y+3);
  line(M[1],2,y+2,-7,y+1,-11,y+3)
 }
}


// Follow the pose's actual hand, neck, helm or weapon sockets. Any trim
// expansion is balanced in the atlas pivot. Never resize or rescale a pose.
export function vest(pack,atlas,meta){
 const id=pack.slice(5);
 if(!wardrobe[id])return;
 const frames=new Map(atlas.items.map(it=>[it.name,it])),used=new Set();
 for(const clips of Object.values(meta.kinds))for(const [name,clip] of Object.entries(clips)){
  if(!clip.frames||/death|^ash$|^die$|crumble|fallen$|dissolve|heap|break|melt|unmask|tear|kneel|dead/i.test(name))continue;
  const framesInCycle=clip.frames.length;
  clip.frames.forEach((key,i)=>{
   let it=frames.get(key);
   if(!it||used.has(it))return;
   const phase=2*PI*i/framesInCycle,dx=sin(phase),lift=cos(phase);
   const sockets=clips[name.replace(/^coat_/,'')]||clip;
   const point=n=>sockets.pt?.[n]?.[i]||sockets[n]?.[i];
   const base=wardrobe[id].at(point,key,name);
   if(!base||!base.every(Number.isFinite))return;
   const [x,y]=base;
   // If a socket belongs to a separate layer, leave this one alone.
   let ok=false;
   for(let a=-6;a<=6;a+=2)for(let b=-6;b<=6;b+=2)if(it.img.a(R(x)+it.ox+a,R(y)+it.oy+b))ok=true;
   if(!ok)return;
   used.add(it);
   const border=76,L=new Img(it.img.w+border*2,it.img.h+border*2);
   const offset=[border+it.ox,border+it.oy],anchor=[offset[0]+x,offset[1]+y];
   L.blit(it.img,border,border);
   const trail=wardrobe[id].at(n=>sockets.pt?.[n]?.[Math.max(0,i-1)]||sockets[n]?.[Math.max(0,i-1)],key,name)||base;
   const wind=Math.max(-1,Math.min(1,(x-trail[0])*.065+dx*.5));
   wardrobe[id].paint(bench(L,anchor),wind,lift,point,name,phase);
   const b=L.bounds();it.img=L.crop(b.x,b.y,b.w,b.h);it.ox=offset[0]-b.x;it.oy=offset[1]-b.y
  })
 }
}
const at=k=>p=>p(k);
const wardrobe={
 approach:{at:at('head'),paint({line,fill,jewel,plume},t){
  for(let j=0;j<3;j++)plume(-7-j*3,-10,-21-j*6,13+j*5,6*t,j===1?gold:red);
  for(let i=0;i<4;i++)line(i===0?gold[3]:steel[1],-14,-10+i*5,-4,-7+i*5,9,-8+i*5);
  fill(INK,-5,-5,12,-5,10,-2,0,0);line(red[3],0,-4,10,-4);jewel(-10,-6,4,gold)
 }},
 barracks:{at:at('chest'),paint({fold,line,knot},t,c){
  for(let i=0;i<2;i++)fold(i?red:night,10,[[-16,0],[-33,5+i*8],[-42-t*9,16+i*13],[-60-t*10,21+c*6+i*15]]);
  knot(-12,1,10,gold);line(gold[3],-3,2,5,8,16,6)
 }},
 boneyards:{at:at('head'),paint({line},t){
  line(red[1],-14,4,-16,-7,-8,-16,2,-18);
  line(red[3],-15,-7,-7,-15,3,-17);
  for(let j=0;j<3;j++)line(ivory[2],-14+j*3,-9-j*3,-11+j*3,-6-j*3)
 }},
 chainmarket:{at:at('head'),paint({line,jewel,fold},t,c){
  for(let j=0;j<2;j++){
   const x=-13-j*5;
   line(gold[2],x,4,x-4,18,x-4-t*6,28+j*6);
   for(let i=0;i<4;i++)jewel(x-3-i*t,10+i*6,2,i%2?steel:gold)
  }
  fold(red,6,[[-6,-12],[-21,-10],[-36,1+c*3],[-47-t*9,11]],gold);
  jewel(-10,-13,5,gold);line(red[2],-2,1,8,0)
 }},
 chapel:{at:at('head'),paint({line,jewel,fold},t,c){
  for(let j=0;j<2;j++){
   fold(j?night:violet,5,[[-9,3],[-17-j*4,15],[-14-j*8-t*7,32],[-25-j*10-t*12,51+c*6]],ivory)
  }
  for(let j=0;j<5;j++){
   let a=-2.9+j*.45;line(gold[2],12*cos(a),12*sin(a),19*cos(a),19*sin(a));jewel(19*cos(a),19*sin(a),2,ivory)
  }
 }},
 cinder:{at:(p,key,n)=>n.startsWith('wax')?null:p('skull'),paint({line,fold,jewel},t,c){
  for(let j=0;j<3;j++){
   const x=-17-j*10;line(ivory[2],x,-10,x-3,5,x-6,17+c*3+j*6);
   jewel(x-6,17+c*3+j*6,3,red);
   fold(j===1?red:gold,5,[[x,-12],[x+3,-22],[x-3-t*4,-29],[x+2-t*7,-41+j*4]])
  }
 }},
 cloister:{at:at('guard'),paint({line,jewel,fold},t,c){
  fold(steel,4,[[0,0],[-7,9],[-9+6*t,17],[-15+10*t,29+c*3]],gold);
  for(let j of [-1,1])line(gold[3],0,-2,j*7,-5,j*10,-9);
  jewel(0,0,5,gold)
 }},
 conservatory:{at:at('bl'),paint({fill,line},t,c){
  for(let j=0;j<5;j++){
   const a=j*PI*.4+t*.22,p=(r,u)=>[r*cos(a+u),r*sin(a+u)];
   fill(red[1],...p(6,-.35),...p(14,-.54),...p(19+c*3,-.18),...p(16,.25),...p(8,.48));
   fill(red[2],...p(7,-.3),...p(14,-.44),...p(17+c*3,-.18),...p(13,.13));
   line(red[4],...p(10,-.39),...p(14,-.4),...p(18+c*3,-.2))
  }
 }},
 dukesrow:{at:at('chest'),paint({line,knot,fold,jewel},t,c){
  for(let i=0;i<4;i++)line(ivory[3],-14+i,-3+i*4,-4,3+i*5,6,5+i*5,13,i*4);
  line(gold[2],-13,-2,-9,4,-11,13,-7,20,-1,23,9,20);
 }},
 hall:{at:at('helm'),paint({line,jewel,fold},t,c){
  line(steel[1],-11,4,-13,-4,-7,-13,3,-16,10,-10);
  line(steel[4],-12,-4,-6,-12,3,-15,10,-9);
  for(let j=0;j<3;j++)line(gold[1],-10+j*4,-5,-9+j*4,1)
 }},
 magesrise:{at:at('chest'),paint({line,knot,jewel,fold},t,c){
  for(let i=0;i<3;i++){
   fold(i===0?violet:night,8,[[-20,0],[-34,8+i*7],[-45-t*8,16+i*13],[-52-t*16,30+i*18+c*7]],i===1?gold:sea);
   line(gold[2],-18,5+i*3,-4,13+i*5,12,15+i*3,24,4)
  }
 }},
 road:{at:at('wick'),paint({line},t){
  line(ivory[1],-3,3,-4,7,-3,12,-4,15);
  line(ivory[4],-2,3,-3,7,-2,11);
  line(gold[2],-6,10,-3,12,2,12,4,10)
 }},
 rookeries:{at:at('chest'),paint({line,fill},t,c){
  for(let j=0;j<7;j++){
   const x=-21+j*5,u=x-11+j+t*3,y=15+(j%3)*5+c*2;
   fill(night[0],x-3,-2,x+4,3,u+5,y-6,u,y,u-2,y-6);
   line(night[2],x-1,2,u+1,y-6,u,y-2);
   line(violet[1],x-2,6,u-1,y-7)
  }
 }},
 stacks:{at:at('book'),paint({line,fold,jewel},t,c){
  fold(red,3,[[0,4],[-3,11],[-5+t*4,17],[-10+t*8,25+c*5]]);
  line(gold[3],-5,-3,0,-8,5,-3,0,3,-5,-3);jewel(0,-2,3,sea)
 }},
 tanners:{at:at('lamp'),paint({line},t,c){
  line(gold[1],-8,-10,-4,-14,3,-14,8,-10,8,9,2,14,-4,14,-8,9,-8,-10);
  line(gold[3],-7,-10,-4,-13,2,-13);
  line(steel[2],-6,-9,-6,9,0,12,6,9,6,-9)
 }},
 undercroft:{at:at('back'),paint({line},t,c){
  line(night[0],-4,0,-2,-3,2,-3,4,0,2,3,-2,3,-4,0);
  line(steel[4],-3,1,-1,3,2,3);
  line(red[1],-3,4,-4,9,-3,11)
 }},
 wharf:{at:at('eyes'),paint({line,jewel},t,c){
  for(let j=0;j<3;j++){
   let x=10+j*12,y=-21-j*4+c*4;
   line(night[0],-4,3,x,y,x+13+t*8,y+4+j*5);
   line(sea[3],-4,2,x,y-1,x+13+t*8,y+3+j*5)
  }
  jewel(-5,5,4,sea)
 }},
 mirrors:{at:at('sc'),paint({line,fold},t,c){
  for(let j=0;j<2;j++)fold(j?night:violet,3,[[0,0],[-9,j*3],[-17,j*6+t*5],[-28-t*6,j*7+c*4]],steel);
  line(violet[3],-4,0,0,3,5,1)
 }},
 observatory:{at:at('head'),paint({line,jewel},t,c,p,n,a){
  for(let j=0;j<6;j++){
   let u=a+j*PI/3,x=cos(u)*26,y=sin(u)*11-x*.48;
   jewel(x,y,j%2?2:3,j%2?gold:steel)
  }
 }},
 oubliette:{at:at('belly'),paint({line},t,c){
  for(let j=0;j<3;j++){
   const x=-24+j*7,u=x+t*5,y=18+(j%2)*6;
   line(night[0],x-4,-2,x-2,-6,x+3,-6,x+4,0,x+1,3,x-3,2,x-4,-2);
   line(steel[2],x-3,-3,x,-5,x+3,-4);
   line(gold[2],x,3,u,y,u+4,y,u+4,y-4,u,y-4);
   line(gold[3],u-1,y-7,u-1,y)
  }
 }},
 ramparts:{at:at('sh'),paint({fill,line},t,c){
  fill(night[0],-5,3,-15,0,-24,-12,-12,-7,-4,-7,3,-2);
  fill(ivory[1],-5,2,-14,-1,-22,-10,-12,-6,-4,-6);
  line(ivory[3],-20,-9,-12,-5,-5,-5);
  line(ivory[2],-14,-5,-10,-2,-6,-1)
 }},
 keep:{at:at('head'),paint({plume,fold,jewel},t,c,p,n){
  const C=n.startsWith('vert')?sea:n.startsWith('red')?red:n.startsWith('sable')?steel:violet;
  plume(-6,-8,-17,10,6*t,C);jewel(-6,-5,3,gold);
  fold(C,5,[[-7,5],[-16,9],[-21,17+t*5],[-24-t*9,31+c*3]])
 }},
 spire:{at:at('head'),paint({inset,line,fold},t,c){
  for(let j=0;j<3;j++){
   line(gold[2],-9+j*6,-7,-11+j*7,-17+j%2*4)
  }
  for(const d of [-1,1])for(let i=0;i<3;i++){
   const x=d*(12+i),y=-12-i*4;
   for(let u=-3;u<=2;u++)inset(violet[2],x+d*u,y+(u===0?1:u===2?-1:0))
  }
  fold(violet,6,[[-9,9],[-21,15],[-32-t*6,30],[-42-t*14,42+c*4]],gold)
 }}
};
wardrobe.tanners2=wardrobe.tanners;

// Frame IO, interpolation and drawing supplies. No model, skeleton, posture
// or attack paths here. Each painter supplies its own joint hierarchy.
import {inlay} from './_inlay.mjs';
import { P, PI, TAU, sin, max, min, round, snap, ease, canvas, arg, dist, mix, local, add } from './_engrave.mjs';
import { tracks, stride } from './_choreography.mjs';
import { specials } from '../../../src/bosses/specials.js';
import contacts from './_contacts.json' with {type:'json'};
import { arc, crystal } from './_geometry.mjs';
export const centre=([x,y,w,h])=>[x+w*.5,y+h*.5];

export function score(d,name,i,between=0,settle=0){
 const time=tracks(d)[name],last=time.length-1,walk=name==='walk',t=(i+between)/(walk||name==='idle'?last+1:last),w=walk&&settle?(t>.5?t-1:t)*TAU*(1-settle):walk||name==='idle'?TAU*t:sin(PI*t)*min(1.1,last*.09);
 const [,form,delay,near,far,count]=specials[d.area],special=name==='signature',h=special?i-delay:i;
 const cast=name==='cast',active=cast||special||name==='sweep'||name==='drive';
 const ct=contacts[d.area],hits=ct[name]?.[i] instanceof Array?ct[name][i]:[];
 const g=canvas(!ct.body[name]?160:12),E=P[d.light];
 // Only transient visual effects use these pulses.
 const p={name,i,h,special,cast,form,near,far,count,tell:active&&h>=6&&h<=(special?11:10),
  snap:cast?ease((i-8)/4)*ease((17-i)/4):0,death:name==='death',
  hurt:name==='hurt'?sin(t*PI):0,rage:['ascend','fury'].includes(name)?sin(t*PI):0};
 Object.assign(g,{p,i,t,w,walk,d,s:d.H/170,id:d.area,H:d.H,M:P[d.shell],A:P[d.accent],E,hits,castPoint:ct.cast,links:[],arc,
  crystal:(a,b,r,C)=>crystal(g,a,b,r,C)});
 // A key row is [frame, ...channels]. Each channel is local to its artist.
 g.key=(n,clips,at=i+between)=>{
   const zero=[0,...Array(n).fill(0)],rows=clips[name];
   if(!rows)return zero.slice(1);
   let a=zero,b=[last+(walk||name==="idle"?1:0),...zero.slice(1)];
   for(let r of rows){
     if(r.length!==n+1)throw Error([d.area,name,'bad key',r]);
     if(at<r[0]){b=r;break}a=r
   }
   if(at===a[0])return a.slice(1);
   let u=ease((at-a[0])/(b[0]-a[0]));
   return a.slice(1).map((x,j)=>x+(b[j+1]-x)*u)
 };
 // A point travelling at the room's exact floor speed for the support
 // half of a step. Its parent bones and swing path belong to the painter.
 g.travel=walk?t*stride(d):0;
 g.support=[];
 g.foot=(x,phase,lift,cycles=1)=>{
   if(!walk)return [x,-1];
   const u=(t*cycles+phase+.25)%1,step=stride(d)/cycles;
   const dx=z=>step*(.25-z+ease(2*z-1));
   const first=dx((phase+.25)%1);
   const rise=u<=.5?0:sin(PI*(u-.5)*2);
   const offset=dx(u)-first;
   // Round the support in world space, then remove the whole-pixel
   // travel that draw() will add back. An independent local round
   // can make a foot oscillate a pixel while its sole bears weight.
   const px=round(x+offset+g.travel+1e-7)-round(g.travel+1e-7);
   const height=lift*rise*min(1,t*14,(1-t)*14);
   const f=[px,-1-height];
   if(settle){
     // When travel stops, finish the airborne leg first. Keep one
     // supporting sole in place until the other foot can take the load.
     if(u<=.5&&!g.carrier){
       g.carrier=true;
       if(settle>.5){
         f[0]=round((px+x)*.5);f[1]=-1-min(7,Math.abs(x-px)*.44)
       }
     }else if(settle>.5){
       f[0]=x;f[1]=-1
     }else{
       f[0]=round((px+x)*.5);f[1]=-1-max(height*.55,min(7,Math.abs(x-px)*.44))
     }
   }
   g.support.push({x:x+offset,px,y:f[1],planted:u<=.5});
   return f
 };
 g.contact=(j=0)=>centre(ct[name==='drive'?'drive':'sweep'][min(14,max(11,i))].at(j));
 g.inlay=q=>inlay(g,q);
 g.mark=(head,muzzle,l,r,y)=>{
   g.head=head;g.muzzle=muzzle;g.body=[round(l),round(y),round(r)-round(l),-round(y)]
 };
 g.move=(x,y)=>{
   x=round(x);y=round(y);g.offset=[x,y];
   g.body[0]+=x;g.body[1]+=y;g.head=add(g.head,x,y);g.muzzle=add(g.muzzle,x,y);
   g.links=g.links.map(chain=>chain.map(q=>add(q,x,y)));
   for(let b of hits){b[0]+=x;b[1]+=y}
 };
 g.hit=([x,y],w,h)=>{
   const [dx,dy]=g.offset||[0,0],top=round(y-h/2);
   if(round(h)>0)hits.push([round(x-w/2)+dx,top+dy,round(w),round(h)])
 };
 // Explicit active segments follow the same sampled pixels as the stroke.
 g.edge=(a,b,r,C,live=true)=>{
   g.pen(a,b,r,C,0,'wire');
   if(live){
     const n=max(1,Math.ceil(dist(a,b)/(r*1.6)));
     for(let k=0;k<=n;k++)g.hit(mix(a,b,k/n),2*r,2*r)
   }
 };
 g.bones=(...chains)=>{for(let row of chains){
   if(!row.flat().every(Number.isFinite))throw Error([d.area,name,i,row]);
   g.links.push(row.map(snap))
 }};
 // Facet fill for a hand-drawn polygon expressed in a local basis.
 g.cut=(Q,C,...xy)=>{
   let v=[];for(let j=0;j<xy.length;j+=2)v.push(Q(xy[j],xy[j+1]));
   let o=v.reduce((a,b,j)=>mix(a,b,1/(j+1)));
   g.poly(C[1],...v);
   g.poly(C[2],...v.map(x=>mix(x,o,.08)));
   for(let j=0;j<v.length;j++){
     let a=v[j],b=v[(j+1)%v.length],k=arg(a,b);
     let l=sin(k)*.57-Math.cos(k)*.82;
     g.poly(C[l>.59?4:l>.1?3:l<-.55?1:2],mix(a,o,.08),mix(b,o,.08),mix(b,o,.34),mix(a,o,.48));
     g.line(C[l>.7?5:l>.25?4:l<-.5?1:2],a,b)
   }
 };
 g.band=(a,b,r,C,n=5)=>{
   let f=local(a,arg(a,b)),L=dist(a,b);g.pen(a,b,r,C,0,'wire');
   for(let j=0;j<n;j++){
     let x=L*j/n;g.line(C[1],f(x,-r),f(x+L/n,r));g.line(C[4],f(x+1,-r+1),f(x+L/n,r*.2))
   }
 };
 g.flash=(a,b,width,bend,C=E)=>{
   if(!hits.length||special)return;
   g.pen(a,b,width,C,bend);g.pen(mix(a,b,.22),b,width*.41,C,bend*.68);
   g.line(C[5],mix(b,a,.04),b)
 };
 return g
}

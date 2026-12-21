import {suit,DONE,REBUILT} from './armour.mjs';
import {blend,fanOf,dir,add} from '../_plate.mjs';

// Hand key [lift, lean, fist x, fist above pelvis, angle, twist].
// Heavy cuts plant on the last active key. Pick and draw cuts pull back.
const strokes={
 verdict:[[-3,-13,-7,26,229,-1],[2,2,4,32,166,0],[-5,22,31,6,88,1],[-10,29,27,0,67,1]],
 reap:[[-12,4,-9,0,84,-1],[-13,12,4,-1,77,-.4],[-14,22,26,-1,79,1],[-10,16,24,2,91,1]],
 impale:[[-6,-8,-12,6,103,-1],[-7,2,-1,7,95,0],[-7,22,32,6,89,1],[-6,24,34,6,89,1]],
 rake:[[-4,-8,8,19,159,-1],[-4,10,17,21,121,0],[-3,17,27,11,85,1],[-8,23,22,2,64,1]],
 hook:[[0,0,11,22,146,.4],[-3,18,26,15,115,1],[-7,22,33,8,90,1],[-9,-6,3,3,76,-1]],
 vault:[[-13,24,13,17,179,-1],[12,3,9,28,191,-.4],[6,26,29,14,110,.8],[-12,34,28,1,65,1]],
 gouge:[[-9,3,-7,4,61,-1],[-12,11,8,0,51,0],[-5,15,26,7,92,1],[0,0,17,24,144,.8]],
 toll:[[0,-16,-11,24,230,-1],[-2,-12,-6,28,212,0],[-6,16,25,14,110,1],[-12,32,31,3,73,1]],
 crush:[[-6,-4,2,32,185,0],[0,9,13,33,163,.3],[-7,22,29,7,94,1],[-15,28,23,-1,77,1]],
 cross:[[-3,0,-6,19,191,-1],[-7,8,6,20,139,-.5],[-8,21,26,10,79,1],[-4,17,20,9,61,.5]],
 riposte:[[-5,-13,-1,16,133,-1],[-8,-5,5,11,108,0],[-8,13,24,4,93,1],[-5,19,27,6,100,1]],
 vesper:[[-12,-5,-8,2,54,-1],[-14,8,8,-2,47,-.4],[-12,24,29,-1,82,1],[0,4,16,23,142,.6]]
};
// Caldris's own keys: the reap drawn back behind the trailing hip, the thrust chambered at the rear hip.
const vow={
 reap:[[-12,-2,-12,12,-100,-1],[-13,12,4,9,-60,-.4],[-14,22,26,-1,79,1],[-10,16,24,2,91,1]],
 gouge:[[-9,-6,-16,8,95,-1],[-12,8,4,4,72,0],[-5,15,26,7,92,1],[0,0,17,24,144,.8]],
 impale:[[-4,-14,-21,7,90,-1],[-7,2,-1,9,91,0],[-7,22,32,6,89,1],[-6,24,34,6,89,1]]
};
// a kind's own holds, where the shared one would look like another of its blows
const own={
 1:{reap:[[-12,-2,-12,6,-82,-1],[-13,12,4,6,-60,-.4],[-14,22,26,-1,79,1],[-10,16,24,2,91,1]]},
 4:{riposte:[[-6,-12,-18,6,90,-1],[-8,-5,5,11,108,0],[-8,13,24,4,93,1],[-5,19,27,6,100,1]],
    vault:[[-13,24,6,6,-88,-1],[12,3,9,28,191,-.4],[6,26,29,14,110,.8],[-12,34,28,1,65,1]]},
 5:{hook:[[-4,-10,-8,24,262,-1],[-3,18,26,15,115,1],[-7,22,33,8,90,1],[-9,-6,3,3,76,-1]]},
 6:{vault:[[-13,24,6,6,-88,-1],[12,3,9,28,191,-.4],[6,26,29,14,110,.8],[-12,34,28,1,65,1]],
    gouge:[[-9,-6,-16,8,95,-1],[-12,8,4,4,72,0],[-5,15,26,7,102,1],[0,0,17,24,144,.8]]},
 3:{rake:[[-12,-2,-12,10,-95,-1],[-13,10,4,10,-80,-.4],[-3,17,27,11,85,1],[-8,23,22,2,64,1]],
    crush:[[-4,-10,-8,24,262,-1],[0,9,6,33,185,0],[-7,22,29,7,94,1],[-15,28,23,-1,77,1]]},
 // Candlemas: only the toll comes from overhead; the crush is hauled flat over the trailing shoulder, the hook low behind the hip
 7:{crush:[[-4,-10,-8,24,262,-1],[0,9,6,33,185,0],[-7,22,29,7,94,1],[-15,28,23,-1,77,1]],
    hook:[[-12,-2,-12,10,-95,-1],[-13,10,4,10,-80,-.4],[-7,22,33,8,90,1],[-9,-6,3,3,76,-1]]},
 // the Asp's gouge starts with both points dropped to the floor behind the trailing hip (a seventh key: the far blade)
 8:{gouge:[[-9,-4,-14,6,-62,-1,-58],[-12,8,4,2,30,0],[-5,15,26,7,92,1],[0,0,17,24,144,.8]]},
 // Ash Mantle: the toll alone from overhead; the crush hauled flat over the trailing shoulder, the verdict drawn low behind the hip
 10:{crush:[[-4,-10,-8,24,262,-1],[0,9,6,33,185,0],[-7,22,29,7,94,1],[-15,28,23,-1,77,1]],
    verdict:[[-12,-2,-12,10,-95,-1],[-13,10,4,10,-80,-.4],[-5,22,31,6,88,1],[-10,29,27,0,67,1]]},
 // Chime Splitter: the rake from a low guard before him, apart from the vault's upright lift and the reap's draw behind
 11:{rake:[[-6,4,14,8,40,-.5],[-4,10,17,21,121,0],[-3,17,27,11,85,1],[-8,23,22,2,64,1]]},
 // Ivory Hart: the rake drawn low behind the hip, apart from the verdict over the shoulder and the thrust at the rear hip
 12:{rake:[[-12,-2,-12,10,-95,-1],[-13,10,4,10,-80,-.4],[-3,17,27,11,85,1],[-8,23,22,2,64,1]]},
 // Veil Razor: the vault from both razors low behind him, the riposte drawn level from behind the hip, the cross held high
 13:{vault:[[-13,24,6,6,-88,-1],[12,3,9,28,191,-.4],[6,26,29,14,110,.8],[-12,34,28,1,65,1]],
    riposte:[[-6,-12,-18,6,90,-1],[-8,-5,5,11,108,0],[-8,13,24,4,93,1],[-5,19,27,6,100,1]]},
 // the Iron Abbot: the verdict swept up from the crook low behind him, apart from the toll overhead and the gouge before him
 14:{verdict:[[-12,-2,-12,10,-95,-1],[-13,10,4,10,-80,-.4],[-5,22,31,6,88,1],[-10,29,27,0,67,1]]}
};
// a reap that finishes rising, where a long weapon cannot sweep the floor
const reapW={9:[104,108]};
const steps={riposte:17,impale:24,vault:30,verdict:10,crush:6,reap:12,hook:5,gouge:10,cross:14,toll:9,rake:11,vesper:24};
const warning={riposte:10,impale:18,vault:19,verdict:23,crush:21,reap:16,hook:13,gouge:14,cross:12,toll:26,rake:14,vesper:20};
const round=Math.round;
export function knights(k){
 const {rig:r,stand:s,H,length,twin}=suit(k),i=k.index,nu=DONE.has(i);
 const clips={},mix=(a,b,t)=>blend(a,b,t), pose=v=>({...s,...v});
 const frame=(p,d,adv=0,live=0,tip=false)=>({p,d,adv,live,tip});
 const make=(name,frames,loop=false)=>{clips[name]={frames,loop}};
 const cycle=(n,fn)=>Array.from({length:n},(_,j)=>fn(j,j*2*Math.PI/n));
 make('idle',cycle(10,(j,a)=>{
   const b=Math.sin(a),d=Math.sin(a-1.3);
   return frame(pose({hip:[0,H+round(.65*b)],lean:s.lean+b*1.5,hy:round(b*.57),ht:b*6,wind:d*3,
     w:s.w+(nu?0:3*b),anT:[12,s.anT[1]+round(d)],eye:j===5?1:0,...(twin?{wf:s.wf-5*b}:{})}),7+i%3);
 }),true);
 // Root takes the exact displacement of the planted ankle at a frame boundary.
 const stride=twin||!i?4:3;
 make('march',cycle(8,(j,a)=>{
   const b=Math.sin(a),d=round(-Math.cos(2*a)),options={adv:stride,x0:2*stride,lift:[3,6,3]};
   return frame(pose({hip:[0,H+d],lean:7+b*2,wind:nu?4+7*b:5+3*b,tw:b*.7,ht:3*d,
     fn:r.stepFoot(j,options),ff:r.stepFoot(j+4,options),w:s.w+6*b-6,
     anT:[13+2*b,s.anT[1]+d],...(twin?{wf:s.wf-9*b,afT:[14-4*b,H+16+d]}:{})}),
     i===0?3:twin?3:4+i%2,stride);
 }),true);
 function set([lift,lean,x,y,w,tw,wf],next=0){
   const high=lift>4?lift:0;
   const base=pose({hip:[round(tw*3),H+lift],lean,curl:lean*.22,tw,w,ht:lean*.25,
     anT:[x,H+lift+y],wind:tw*8,fn:[10+next,high,high?-12:0],ff:[-9-next*.65,high*1.4,high?21:0]});
   if(twin){base.wf=wf??176-w*.72;base.afT=[Math.max(10,x-2),H+lift+18-y*.4]}
   return base;
 }
 for(const name of k.drill){
   const [wind,pass,hit,end]=(nu&&(own[i]?.[name]||vow[name])||strokes[name]).map((v,n)=>set(v,[0,2,4,2][n]));
   const thrust=name==='impale'||name==='riposte', leap=name==='vault', pause=warning[name]+(i%3)-1;
   const dist=steps[name],push=round(dist*.45), recover=mix(end,s,.25);
   if(name==='reap'){[hit.w,end.w]=reapW[i]||[74,73]}
   if(name==='cross'){hit.wf=107;end.wf=153;wind.wf=36}
   // A lifted front foot, push from the rear foot, then the back foot catches up.
   wind.fn=[6,3,-9];pass.fn[1]+=5;pass.ff=[-9-push,leap?18:3,22];
   hit.ff=[-14,leap?11:4,25];end.ff=[-12,1,10];
   if(leap){pass.fn=[13,20,-12];hit.fn=[14,7,-10]}
   const late=mix(wind,pass,.26),drive=mix(pass,hit,.53);
   const attack=[frame(s,2),frame(mix(s,wind,.32),4),frame(mix(s,wind,.8),5),
     frame({...wind,eye:1,lit:true},pause,0,0,true),frame(late,3),
     frame(pass,leap?5:3,push),frame(drive,2,round(dist*.3),thrust?0:1),
     frame(hit,3,dist-push-round(dist*.3),1),frame(end,4,0,1)];
   if(name==='vesper'||name==='cross'||name==='toll'){
     const up=set(name==='cross'?[-3,-5,6,15,65,-1]:[-3,-8,4,26,197,-1]);
     const down=set(name==='cross'?[-6,22,25,12,121,1]:[-12,27,28,0,71,1]);
     attack.push(frame(mix(end,up,.48),6),frame({...up,lit:true},name==='vesper'?19:11,0,0,true),
       frame(mix(up,down,.56),3,4,2),frame(down,5,5,2));
     Object.assign(recover,mix(down,s,.16));
   }
   attack.push(frame(recover,7),frame({...recover,hy:-1,ht:8,wind:1},twin?6:12),frame(mix(recover,s,.36),5),frame(mix(recover,s,.8),5));
   make(name,attack);
 }
 const bent=set([-10,17,8,9,112,-1]),air=set([twin?14:7,-15,8,16,148,0]),land=set([-9,16,16,5,82,.6]);
 air.fn=[12,15,-8];air.ff=[-9,12,19];air.wind=-9;
 const back=twin?12:i===0?14:8+i%4;
 make('dodge',[frame(mix(s,bent,.5),3),frame(bent,3),frame(mix(bent,air,.75),2,-back),frame(air,3,-back),
   frame(mix(air,land,.6),3,-back),frame(land,4),frame(mix(land,s,.46),4),frame(mix(land,s,.9),3)]);
 const reel=set([-2,-16,3,20,s.w+12,-.7]);
 reel.ht=-13;
 make('hurt',[frame(reel,4),frame(mix(reel,s,.25),3),frame(mix(reel,s,.7),4),frame(s,2)]);
 const kneel=set([-16,22,21,3,67,.4]);kneel.ht=17;
 if(!i){
   const salute=set([0,-2,12,18,174,.1]);
   make('kneel',[frame(kneel,30)],true);
   make('salute',[frame(kneel,12),frame(mix(kneel,s,.25),5),frame(mix(kneel,s,.62),5),frame(s,7),
     frame(mix(s,salute,.55),5),frame({...salute,lit:true,eye:1},18),frame(mix(salute,s,.6),6)]);
   make('kindle',[frame(kneel,10),frame({...kneel,lit:true},9),frame(mix(kneel,salute,.6),5),
     ...cycle(6,(j)=>frame({...salute,lit:true,wind:4+j*2,hy:j%2,eye:1},4)),frame(s,5)]);
 }
 // The grip loosens first. The weapon lands independently, followed by the helm.
 const fall=[frame(reel,5),frame(mix(reel,kneel,.38),5),frame(kneel,7)];
 for(const [n,[hp,tilt,x,hh,a]] of [[24,33,24,36,65],[19,48,29,29,74],[15,65,35,18,83],[9,79,41,9,90],[7,86,45,7,90],[8,83,47,8,90],[7,86,48,7,90]].entries()){
   const p=pose({hip:[-4,hp],lean:tilt,anT:[30,5],afT:[17,5],wn:null,hn:'open',hf:'open',floorW:[x,hh,a],floorBack:1,
     fn:[-Math.min(36,5+n*8),1,67],ff:[-Math.min(39,13+n*7),1,66],wind:8-n,eye:4});
   delete p.both;delete p.wf;
   // a rebuilt kind's helm flies clear of the weapon, tumbles, and comes to rest upright on its rim beyond the head
   if(n>0)p.helmOff=REBUILT.has(i)?{x:round(28+(52+length)*[0,.2,.38,.56,.75,.9,1][n]),h:[0,46,40,24,1,6,1][n],k:n===3?'side':n>3?'rest':'air',eye:4}
     :{x:28+n*4,h:[0,46,33,17,5,10,5][n],k:n>=3?'side':'air',eye:4};
   fall.push(frame(p,n===6?24:4));
 }
 make('death',fall);
 function draw(f,prev,name){
   let p={...f.p};
   if(nu&&p.eye===1){p.eye=0;p.blaze=1}
   // Raise low guards by the measured clearance of the edge. Keep the same
   // solved angle for artwork, the glint, the smear and every damage slice.
   if(p.wn!==null){
     const shoulder=[3,7,9,10,11,14].includes(i)?21:i===5?20:8;
     for(let n=0;n<30;n++){
       const g=r.solve(p),a=g.armN.hand,b=g.wu;
       if(b[1]<=0 || a[1]+Math.max(length*b[1]+5,(length-12)*b[1]+Math.abs(b[0])*shoulder)<-1)break;
       p.w+=3;
     }
     if(twin)while(p.wf<90&&r.solve(p).armF.hand[1]+dir(p.wf)[1]*length>-6)p.wf+=3;
   }
   // Bring both wrists into the intersection of their reach circles.
   if(p.both!=null){
     const g=r.solve(p),q=[...g.armN.hand],lim=r.B.UA+r.B.FA-.1;
     for(let n=0;n<4;n++)for(const c of [add(g.shF,g.wu,-p.both),g.shN]){
       const dx=q[0]-c[0],dy=q[1]-c[1],d=Math.hypot(dx,dy);
       if(d>lim){q[0]=c[0]+dx*lim/d;q[1]=c[1]+dy*lim/d}
     }
     p.anT=[q[0],-q[1]];
   }
   const g=r.solve(p),hand=g.armN.hand,tip=r.tipOf(p),boxes=[];
   const contact=(a,b,w)=>{
     const count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/13);
     for(let n=0;n<count;n++){
       const u=mix(a,b,n/count),v=mix(a,b,(n+1)/count),x=round(Math.min(u[0],v[0])-w),y=round(Math.min(u[1],v[1])-w);
       if(y<0)boxes.push([x,y,round(Math.abs(u[0]-v[0])+w*2),Math.min(-y,round(Math.abs(u[1]-v[1])+w*2))]);
     }
   };
   if(f.live){
     const delta=prev.angle-p.w;
     if(Math.abs(delta)>(nu&&!i?24:10)){
       const z=fanOf(hand,prev.point,tip,Math.sign(delta),Math.abs(delta)*Math.PI/180+.08,.42);
       p[nu?'vow':'smear']=z;if(nu&&name==='reap')z.sy=.4;
       for(let n=1;n<=2;n++)contact(add(hand,g.wu,length*.48),add(hand,[Math.cos(z.a0+(z.a1-z.a0)*n/3),Math.sin(z.a0+(z.a1-z.a0)*n/3)],length-.8),4);
     }else if(['impale','riposte','reap','vesper'].includes(name))p[nu?'vowStreak':'streak']={at:tip,u:g.wu,len:32};
     contact(add(hand,g.wu,4),tip,i?4:6);
     if(twin)contact(g.armF.hand,add(g.armF.hand,dir(p.wf),length),3);
     if([3,5,7,9,10,11,14].includes(i)){
       const hub=add(hand,g.wu,length-13),n=[-g.wu[1],g.wu[0]];
       contact(add(hub,n,-(i===11?17:5)),add(hub,n,i===7?10:16),5);
     }
   }
   f.point=tip;f.angle=p.w;
   const center=round(g.mdl[0]),top=round(-g.neck[1]+k.h-H-r.B.T);
   const feet=Math.min(0,round(Math.min(p.fn[1],p.ff[1]))*-1);
   return {F:r.figure(p),body:[center-k.w,-top,2*k.w,top+feet],boxes,tip:tip.map(round)};
 }
 return {clips,draw};
}

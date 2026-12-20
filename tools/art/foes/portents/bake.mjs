import {Img,Atlas} from '../../px.mjs';
import {portentFamilies} from '../../../../src/foes/portents.js';
import {pen,finish,R,K,round,tau,sin,cos,PI,clamp} from './ink.mjs';
import {small,wing,root,drift} from './strange.mjs';
import {beast,bird} from './wild.mjs';
import {hunter,giant} from './court.mjs';

const painters=[small,wing,root,drift,beast,bird,hunter,giant];
// Millipede shuffle through to the last ponderous stride. The stance phase
// moves back by advance each drawing, including over the loop boundary.
const advances=[[1,1,1,1,1],[],[],[],[3,2,3,3,3],[2,2,3,2,3],[2,2,2,2,2],[3,3,3,3,3]];
const holds=[[1,1,1,2,2],[2,3,2,2,3],[],[3,2,4,3,3],[3,2,2,4,3],[2,3,3,2,3],[2,3,2,3,2],[4,4,5,3,5]];
const wind=[0,.16,.4,.76,.97,1,.82,.28,0,0,0,0,0,0,0,0,0,0];
const thrust=[0,0,0,0,0,0,0,.31,.82,1,.98,.89,.73,.52,.31,.14,.04,0];
const jaw=[0,.1,.25,.43,.58,.74,.89,1,1,.76,.25,.06,0,.05,.22,.16,.06,0];
const arc=[0,.14,.35,.62,.88,1,.96,.81,.56,.36,.23,.15,.17,.23,.34,.37,.25,0];
export function pose(g,j,k,state,i) {
  const walk=state==='walk',idle=state==='idle',cast=state==='cast',dead=state==='death';
  const t=(idle?i/12:walk?i/16:i/18)*tau,adv=advances[g][j]||0;
  const turn=walk?sin(t):0,alt=walk?cos(t):0,step=walk?sin(2*t):0;
  const recoil=state==='hurt'?[.65,1,.62,.23][i]:dead?[.6,1,.82,.5,.3,.14][i]||0:0;
  const bend=state==='jump'?[1,.12,.37][i]:state==='land'?[1,.6,.19][i]:0;
  const air=state==='jump'&&i>0,fall=dead?clamp((i-2)/5):0;
  const w=cast?wind[i]:0,l=cast?thrust[i]:0,open=cast?jaw[i]:.11*recoil;
  const sway=sin(t),lag=sin(t-.86),breath=idle?sway:0;
  const bob=walk?cos(t*2):breath;
  const p={g,j,k,state,i,t,walk,idle,cast,dead,turn,alt,step,bob,recoil,bend,air,fall,w,l,open,
    arc:cast?arc[i]:0,sway,lag,breath,adv,hit:[],shift:0,lower:0,contact:[],tip:[k.w,-k.h*.6]};
  p.foot=(side,x,stance,lift,phase=0)=>{
    const f=(i+side*8+phase)%16;
    if(!walk)return [x+stance*(side?-1:1),air?-lift*(side?1.4:.75):0];
    const moving=f>8;
    const target=[x+(moving?-4+(f-8):4-f)*adv,moving?-round(lift*sin(PI*(f-8)/8)):0];
    p.contact.push({f,target}); return target;
  };
  // A strike is made up of painted sections, in sole-relative coordinates.
  p.live=(a,b,r)=>{
    if(!cast||i<8||i>11)return;
    const n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/(r*1.5)));
    for(let m=0;m<=n;m++){
      const x=round(a[0]+(b[0]-a[0])*m/n),y=round(a[1]+(b[1]-a[1])*m/n);
      p.hit.push([x-r,y-r,2*r,Math.min(2*r,r-y)]);
    }
  };
  return p;
}
const ox=124,oy=174;
export function paint(g,j,k,state,i){
  const p=pose(g,j,k,state,i),img=new Img(272,210);
  painters[g](pen(img,[ox,oy]),p);
  if(!k.fly)img.d.fill(0,(oy-1)*img.w);
  finish(img);
  if(p.dead&&i>=4){
    // Hot edge climbs up through the silhouette in forks of cold fire.
    const b=img.bounds(),r=p.glow||R.soul;
    for(let x=b.x;x<b.x+b.w;x++){
      const y0=b.y+b.h*(1-(i-3)/10)+4*cos(x*.33+i*.3)+2*sin(x*.8);
      for(let y=b.y;y<b.y+b.h;y++)if(img.a(x,y)){
        const dy=y0-y; if(dy<4)img.px(x,y,dy<0?0:r[dy<1?4:dy<2?3:1]);
      }
    }
  }
  return {img,ox,oy,p};
}
function missile(atlas,id,r) {
  return Array.from({length:6},(_,i)=>{
    const img=new Img(24,20),d=pen(img,[13,10]),a=i*tau/6;
    for(const z of [-1,1]){
      d.brush(r,2,[3,2,.6],[[0,z],[-5,z*3],[-11,z*(2+2*cos(a))]]);
      d.at(0,0,a+z*PI/2).brush(r,3,[3,.5],[[2,0],[6,1]]);
    }
    d.stamp(-4,-4,'..2333../.244443./23455543/34554554/34433554/23444543/.233443./..1222..',r);
    finish(img); const key=id+'_spark'+i;atlas.add(key,img,{ox:13,oy:10});return key;
  });
}
export function bake(g){
  const atlas=new Atlas(1920), kinds={};
  for(const [j,[id,k]] of Object.entries(portentFamilies[g].kinds).entries()){
    const clips=kinds[id]={_polish:false};
    const pace=holds[g][j], mass=k.hp>=30?1:0;
    const seq={idle:[12,k.fly?3:5+j%3,true],
      ...(!k.rooted?{walk:[16,pace,true]}:{}),
      ...(!k.rooted&&!k.fly?{jump:[3,[3,4,4]],land:[3,[2,2,2]]}:{}),
      cast:[18,[3,3,3,3,2,2,2,1+mass,2,2,2,2,3,3,3,3,3,3]],
      hurt:[4,[2,3,3,3]],death:[14,3+mass]};
    for(const [state,[n,dur,loop=false]] of Object.entries(seq)){
      const clip=clips[state]={frames:[],dur,loop};
      if(state==='walk')clip.adv=[];
      if(state==='cast')Object.assign(clip,{body:[],tell:5,hold:11+mass*5+j,strikes:{}});
      for(let i=0;i<n;i++){
        const {img,p}=paint(g,j,k,state,i);
        const frame=id+'_'+state+i;
        atlas.add(frame,img,{ox,oy});clip.frames.push(frame);
        if(state==='walk')clip.adv.push(p.adv);
        if(state==='cast'){
          clip.body.push([round(p.shift),round(k.h-p.lower)]);
          if(i===clip.tell)clip.tip=[...p.tip.map(round),1,1];
          if(p.hit.length)clip.strikes[i]=p.hit;
          if(k.fly&&i===9){
            clip.fire=i;clip.mouth=p.tip.map(round);clip.bolt=missile(atlas,id,p.glow);
          }
        }
      }
    }
  }
  return {atlas,meta:{kinds}};
}

// Running strikes reuse the artist's finished keys. Neither the run nor the
// weapon animation is resampled at the other's clock. Each cross-product frame
// is one whole figure drawn by drawHero, including its clothing coordinates.
import {pose, ease} from './straker_keys.mjs';
import {magic} from './straker_fx.mjs';
import {lerp} from './px.mjs';
import {sub,add,len,vlerp} from './rig.mjs';

const map=(a,b,u)=>a.map((x,i)=>lerp(x,b[i],u));
const frameAt=(clip,t)=>{
 for(let p of clip.frames){if(t<p.d)return p;t-=p.d}
 return clip.frames.at(-1);
};
const clip=(frames,extra={})=>({frames,dur:frames.map(p=>p.d),loop:false,...extra});

function running(key,step,K) {
 // Move the entire striking chain by WHOLE pixels. The equipment, the
 // slash trace, whip cells and hit boxes all follow this exact translation.
 const dx=Math.round(step.hip[0]-key.hip[0]),dy=Math.round((key.hip[1]-step.hip[1])*K);
 const p={...key,hip:[key.hip[0]+dx,key.hip[1]-dy/K],d:1,shift:[dx,dy]};
 for(const k of ['fn','ff','kn','kf','coatA','panA','panFA','clen','cwid','scab','cw','air'])p[k]=step[k];
 return p;
}

function flourish(A,id,t,K,solve){
 // Start on an actual key from this character, retaining its coat rig,
 // colour indices and the near and far leg assignment of his stance.
 const air=id==='double'||id==='heel',k=pose(id,t);
 if(id==='murder')return {...frameAt(A.dash,t),d:1,effect:[id,Math.round(14+t*3.1)]};
 const source=id==='heel'?frameAt(A.jump,t-21):id==='double'?frameAt(A.apex,t-38):frameAt(A.idle,t%180);
 const p={...source,d:1,effect:[id,t]};
 const amount=id==='catch'?ease(t,0,12)-ease(t,94,117):id==='guard'?1-ease(t,68,90):
              id==='oath'?ease(t,5,20)-ease(t,130,152):id==='heel'?ease(t,20,24)-ease(t,42,49):
              ease(t,37,41)-ease(t,59,67);
 const target=id==='double'&&t>=59?A.fall.frames[0]:source;
 p.hip=map(target.hip,[k.x||0,k.h/K],amount);
 p.lean=lerp(target.lean,k.lean,amount);p.tw=lerp(target.tw,k.tw-.35*(k.drive||0),amount);
 p.ha=lerp(target.ha,[-17,2,13,25][k.look],amount);
 p.sy=lerp(target.sy||0,k.lift||0,amount);
 p.an=map(target.an,k.a,amount);p.af=map(target.af,k.b,amount);
 p.handN=k.fingersN?'open':amount>.25?'grip':target.handN;
 p.handF=k.fingersF==='reach'?'splay':target.handF;
 p.air=air;
 if(air){
  p.fn=map(target.fn,k.near,amount);p.ff=map(target.ff,k.far,amount);
  // The rear skirt catches air a moment after the leading boot lifts.
  for(const key of ['coatA','panA'])p[key]=target[key].map((a,j)=>lerp(a,k.sweep*(.67+.097*j)+(key==='coatA'?9:0)+6*Math.sin(t*.21-j*.88),amount));
 }else if(id==='oath'){
  const low=ease(t,26,44)-ease(t,107,127),c=A.crouch.frames[0];
  p.fn=map(source.fn,[15,3,0],low);p.ff=map(source.ff,[-16,6.5,77],low);
  for(const key of ['coatA','panA'])p[key]=map(source[key],c[key],low);
  if(k.lock){
   const g=solve(p);
   p.hn=sub(vlerp(g.armN.hand,k.nHand,k.lock),g.armN.sh);
   p.hf=sub(vlerp(g.armF.hand,k.fHand,k.lock),g.armF.sh);p.elF=true;
  }
 }else if(id==='guard'){
  const ready=ease(t,28,38)-ease(t,60,90);
  p.fn=map(source.fn,[12,3,0],ready);p.ff=map(source.ff,[-10,3,0],ready);
  p.coatA=map(source.coatA,A.run.frames[0].coatA,ready*.65);
  if(t<55)p.face='atk';
 }
 return p;
}
export function supplemental(A,K,solve){
 const extras={};
 for(const [name,attack] of Object.entries(A))if(name.endsWith('_stand')){
  const key='run_'+name.split('_')[0];
  const frames=attack.frames.flatMap(p=>A.run.frames.map(s=>running(p,s,K)));
  extras[key]=clip(frames,{offset:frames.map(p=>p.shift)});
 }
 const sample=(name,id,n,time,step=()=>1)=>{
  const frames=[];for(let t=0;t<n;){
   const p=flourish(A,id,time(t),K,solve);
   p.d=Math.min(step(t),n-t);t+=p.d;frames.push(p)
  }
  extras[name]=clip(frames)
 };
 sample('doubleJump','double',30,t=>38+t);
 sample('silverToss','catch',120,t=>t,t=>t<18?3:t<62?1:3);
 sample('bellguard','guard',24,t=>[28,32,36,39,40,41,42,43,44,45,46,47,48,49,50,52,54,57,61,66,71,79,85,90][t]);
 sample('gallowsHeel','heel',29,t=>21+t);
 sample('murderStep','murder',22,t=>t);
 sample('vesperOath','oath',132,t=>Math.round(t*155/131),t=>t>=34&&t<57?1:3);
 return extras
}
export function decorate(F,p,g,A,K,solve){
 const [id,t]=p.effect,body=F.img.d.slice();F.g=g;
 const handAt=(key,j)=>{
  const a=solve(flourish(A,key,j,K,solve)).armN,d=sub(a.hand,a.el);
  return add(a.hand,d,1.2/(len(d)||1)).map(Math.floor)
 };
 magic(F,id,pose(id,t),t,handAt);
 for(let i=0;i<body.length;i++)if(body[i]!==F.img.d[i])F.cloth[i]=0;
 delete F.g
}

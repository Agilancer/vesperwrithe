// His six flourishes: the double jump, the silver toss, the bellguard, the gallows heel, the murder step and the vesper oath.
// Each starts on an actual key of his own (tools/art/straker/moves.mjs), is keyed in straker_keys.mjs and lit by
// straker_fx.mjs. The coat is hung on the finished clip like any other.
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

function flourish(A,id,t,K,solve){
 // Start on an actual key from this character, retaining its coat rig,
 // colour indices and the near and far leg assignment of his stance.
 const air=id==='double'||id==='heel',k=pose(id,t);
 if(id==='murder')return {...frameAt(A.dash,t),d:1,effect:[id,Math.round(14+t*3.1)]};
 const source=id==='heel'?frameAt(A.jump,t-21):id==='double'?frameAt(A.apex,t-38):frameAt(A.idle,t%180);
 const p={...source,d:1,effect:[id,t]};delete p.cloth;delete p.yawP;delete p.kick;
 const amount=id==='catch'?ease(t,0,12)-ease(t,94,117):id==='guard'?1-ease(t,68,90):
              id==='oath'?ease(t,5,20)-ease(t,130,152):id==='heel'?ease(t,20,24)-ease(t,42,49):
              ease(t,37,41)-ease(t,59,67);
 const target=id==='double'&&t>=59?A.fall.frames[0]:source;
 p.hip=map(target.hip,[k.x||0,k.h/K],amount);
 p.lean=lerp(target.lean,k.lean,amount);p.yaw=lerp(target.yaw,30+(k.tw-.35*(k.drive||0))*42,amount);p.cw=lerp(target.cw||0,k.sweep||0,amount);p.fl=lerp(target.fl||0,(k.flare||0)*.4,amount);
 p.ha=lerp(target.ha,[-17,2,13,25][k.look],amount);
 p.sy=lerp(target.sy||0,k.lift||0,amount);
 p.an=map(target.an,k.a,amount);p.af=map(target.af,k.b,amount);
 p.handN=k.fingersN?'open':amount>.25?'grip':target.handN;
 p.handF=k.fingersF==='reach'?'splay':target.handF;
 p.air=air;
 if(air){
  p.fn=map(target.fn,k.near,amount);p.ff=map(target.ff,k.far,amount);
 }else if(id==='oath'){
  const low=ease(t,26,44)-ease(t,107,127);
  p.fn=map(source.fn,[-15,6.9,62],low);p.ff=map(source.ff,[8.5,3,0],low);
  if(k.lock){
   const g=solve(p);
   p.hn=sub(vlerp(g.armN.hand,k.nHand,k.lock),g.armN.sh);
   p.hf=sub(vlerp(g.armF.hand,k.fHand,k.lock),g.armF.sh);p.elF=true;
  }
 }else if(id==='guard'){
  const ready=ease(t,28,38)-ease(t,60,90);
  p.fn=map(source.fn,[-10,3,0],ready);p.ff=map(source.ff,[12,3,0],ready);
  p.cw=lerp(p.cw,60,ready*.65);
  if(t<55)p.face='atk';
 }
 return p;
}
export function supplemental(A,K,solve,hang){
 const extras={};
 const sample=(name,id,n,time,step=()=>1)=>{
  const frames=[];for(let t=0;t<n;){
   const p=flourish(A,id,time(t),K,solve);
   p.d=Math.min(step(t),n-t);t+=p.d;frames.push(p)
  }
  if(id!=='murder')hang(frames,false,{pre:frames[0].cw,rip:2.4,pull:.8});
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

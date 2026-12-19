// Moonfang. The haunch folds at the stifle then reverses at the hock.
// Feet and paw targets are in stage pixels. The spine carries the throat,
// head and shoulder girdle; the tail follows the pelvis with a phase lag.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B } from '../palette.mjs';
import { Frame,grid,FG,INK,add,unit,perp,ikp,f,bakeFamily,angles } from './_garrison.mjs';

const G=FG.brass,S=FG.steel,I=B.tusk;
const breeds={
  gorehide:{fur:B.vamp,bib:B.boar,eye:B.ember,trim:G,bulk:2,crest:'chain'},
  rimehowl:{fur:[S[0],S[2],S[4],S[5],I[2],I[3]],bib:FG.frost,eye:FG.oath,trim:S,bulk:0,crest:'ice'},
  duskrend:{fur:B.feather,bib:FG.witch,eye:FG.starfire,trim:FG.burnish,bulk:-1,crest:'veil'},
};
const vec=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const mix=(a,b,t)=>a+(b-a)*t;
const mid=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x),v,y);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {fill,line,at};
}
function local(L,a,b){
  const u=unit(a,b),v=perp(u);
  return pen(L,a,u,v[1]+.62*v[0]>0?[-v[0],-v[1]]:v);
}
const profile=[
'......554454443',
'....5544433333433',
'..45443322223334432',
'.54433211111222333332',
'4433322111kk111222233',
'.3333321kkkkrEekkk1111',
'..32222332kkkrRkkabbbbaaaakkk',
'33211343332111abbcccccbbakkkk',
'.3212333222aaabcccccbbbaakka',
'..11232111aabbbaaakkkaaaaaa',
'.12332kkkaaaakkkkiikkiikk',
'12321kkrrrkkk..kki...ik',
'..21krrRRrrkk...k....i',
'.21kkrrrrrrrk',
'11kkkrkkkkk',
];
const sky=[
'...................kkk',
'..................kkkka',
'.................bccba',
'................bccbai',
'...............bccbai',
'.............3acbbaki',
'............33abbaa',
'..........4332akkk',
'......5544332rEkki',
'...4554432221kRki',
'..54443211111kka',
'.4433233332111ka',
'33212344432211kr',
'.21233332111krrr',
'..23321111kkrrRr',
'.332111kkkkrrRrr',
'32111kkkrrrRrrka',
];
function masks(b){
  const pal={...b.fur,a:b.bib[1],b:b.bib[3],c:b.bib[4],k:INK,i:I[3],r:B.vamp[2],R:b.eye[3],E:b.eye[4],e:I[3]};
  return {low:grid(profile,pal),high:grid(sky,pal)};
}
function head(part,b,m,q,p){
  const {fur:r,bib:h,eye:e}=b;
  part(q,(L,t)=>{
    const {fill,line}=pen(L,t);
    const a=p.ear||0,j=p.jaw;
    if(p.up){
      fill(h[1],[0,7],[8,1],[14,-10],[15,-7],[12,4],[5,11]);
      fill(h[3],[1,8],[7,6],[14,-8],[12,3],[6,10]);
      line(I[2],11,-2,10,-7);
      line(h[4],7,9,13,2);
      L.blit(m.high,t[0]-10,t[1]-12);
    }else{
      fill(h[1],[-2,2],[13,4+j],[17,2+j],[15,7+j],[4,9+j],[-4,7]);
      fill(h[3],[1,6],[10,6+j],[16,4+j],[14,7+j],[5,8+j]);
      line(I[2],12,5+j,14,2+j);
      line(I[1],8,5+j,9,3+j);
      if(j>1)line(B.vamp[4],0,4,9,4+j);
      L.blit(m.low,t[0]-10,t[1]-7);
    }
    const y=p.up?-5:-3;
    fill(r[2],[-10,y],[-14-a,y-12],[-3,y-6],[1,y]);
    fill(r[4],[-13-a,y-11],[-4,y-6],[-7,y-5]);
    line(r[5],-13-a,y-11,-5,y-6);
    line(h[1],-11-a,y-7,-8,y-2);
    fill(r[3],[-8,0],[-16,7],[-10,6],[-14,12],[-5,7],[0,2]);
    line(r[5],-13,6,-6,1);
    line(r[2],-9,7,-3,3);
    if(b.crest==='chain'){
      line(I[1],-9,-6,-7,-3);
      line(I[2],0,-6,3,-2);
      line(G[5],-11,-7,-9,-8);
    }else if(b.crest==='ice'){
      fill(S[4],[-10,-4],[-18,-17-a],[-8,-10],[-5,-4]);
      line(FG.frost[5],-17,-16-a,-9,-8);
      line(FG.frost[3],-14,-12,-10,-6);
    }else{
      fill(r[3],[-10,-6],[-21,-8-a],[-16,-3],[-10,1]);
      line(r[5],-20,-8-a,-12,-6);
      line(e[2],-10,4,-4,2);
      if(!p.up){
        line(S[4],-2,-5,4,-4);
        line(S[4],8,-1,13,-1);
        line(e[5],3,-2,4,-2);
      }
    }
    if(p.glint){
      const x=p.up?4:3,dy=p.up?-4:-2;
      line(e[3],x-4,dy,x+6,dy);
      line(e[4],x,dy-2,x,dy+2);
    }
  });
}
function flesh(L,a,z,w,r,d=0,tuft=false){
  const n=Math.hypot(z[0]-a[0],z[1]-a[1]),{fill,line}=local(L,a,z);
  fill(r[1],[-3,2],[0,-w*.7],[6,-w],[n-1,-w*.5],[n+2,1],[n-1,w*.56],[5,w],[0,w*.8]);
  fill(r[3-d],[-2,2],[3,-w*.5],[9,-w*.6],[n,1],[n-2,w*.4],[5,w]);
  fill(r[4-d],[0,3],[4,0],[8,1],[n-4,w*.45],[6,w]);
  line(r[5-d],1,w*.7,6,w);
  line(r[2-d],8,0,n-3,1);
  if(tuft){
    fill(r[3-d],[2,w*.65],[-5,w+4],[4,w+2],[1,w+6],[12,w*.55]);
    line(r[5-d],-4,w+3,5,w);
    line(r[4-d],2,w+5,9,w*.8);
  }
}
function cuff(L,a,z,b,d){
  const q=mid(a,z,.76),u=unit(a,z),{fill,line}=pen(L,q,u);
  const g=b.trim,w=5+b.bulk*.5;
  fill(g[1],[-3,-w],[3,-w],[4,0],[3,w],[-3,w],[-4,0]);
  line(g[4-d],-2,-w,-2,w);
  line(g[3-d],1,-w,1,w);
  line(g[6-d],-2,-2,-2,1);
  if(b.crest==='chain'){
    fill(S[4],[-3,w],[-6,w+5],[2,w]);
    line(S[6],-5,w+4,-2,w);
  }
}
function leg(part,b,p,far){
  const toe=far?p.ff:p.fn,r=b.fur,d=far?1:0;
  const hip=add(p.hip,[far?4:-4,0]);
  const heel=add(toe,[-8,-12+p.fold*5]);
  const joint=ikp(hip,heel,19,17,-1);
  part(hip,(L,q)=>{
    const at=v=>add(q,[v[0]-hip[0],v[1]-hip[1]]);
    const k=at(joint.mid),h=at(heel),t=at(toe);
    flesh(L,q,k,8+b.bulk*.65,r,d);
    flesh(L,k,h,5,r,d,true);
    const {fill,line}=pen(L,h);
    fill(r[2-d],[-3,-1],[3,-3],[11,10-p.fold*5],[5,11-p.fold*5],[-2,4]);
    line(r[4-d],-2,0,5,9-p.fold*5);
    line(r[3-d],2,1,8,8-p.fold*5);
    const foot=pen(L,t);
    foot.fill(r[2-d],[-5,-4],[-1,-7],[4,-5],[8,-1],[-5,-1]);
    foot.line(r[4-d],-3,-5,2,-5);
    for(let i=-1;i<7;i+=3)foot.line(I[2-d],i,-3,i+2,-1);
  });
}
function brush(part,b,p){
  let q=add(p.hip,[-5,-2]);
  const r=b.fur;
  part(q,(L,start)=>{
    // Sweep one contour across the tail bones, with long overlapping locks.
    const spine=[start];
    for(const a of p.tail)spine.push(add(spine.at(-1),vec(a),12));
    const at=(i,y)=>add(spine[i|0],perp(vec(p.tail[Math.min(3,i|0)])),y)
      .map((v,k)=>v+vec(p.tail[Math.min(3,i|0)])[k]*12*(i%1));
    const lock=(color,...path)=>L.poly(path.map(([i,y])=>at(i,y)),color);
    lock(r[1],[0,-3],[1,-5],[2,-7],[2.9,-6],[3.8,-3],[4.3,1],[3.4,4],[3.8,7],
      [2.5,6],[2.7,9],[1.5,6],[.7,4],[0,4]);
    lock(r[2],[0,-1],[1,-2],[1.9,-5],[2.5,-3],[3.4,-4],[4.3,1],[3.2,2],[2.2,6],[1,3]);
    lock(r[3],[.1,2],[1.5,1],[2.3,-3],[2,1],[3,0],[3.6,4],[2.1,6],[2.5,8],[1.3,5]);
    lock(r[4],[.3,3],[1.5,4],[2.5,8],[1.4,6]);
    const tip=b.crest==='ice'?FG.frost:b.bib;
    lock(tip[3],[2.1,2],[3.3,-2],[3,-.5],[4.4,1],[3.6,3],[4,6],[3,4],[2.5,5],[2.9,2]);
    lock(tip[4],[2.4,4],[3.4,2],[4.1,2],[3.6,3],[3.9,5],[3.1,4]);
  });
}
function trunk(part,b,p){
  const {fur:r,bib:h,trim:g}=b;
  part(p.c,(L,q)=>{
    const hip=add(q,[p.hip[0]-p.c[0],p.hip[1]-p.c[1]]);
    const {fill,line}=pen(L,q),w=13+b.bulk;
    flesh(L,hip,q,10+b.bulk,r);
    fill(r[2],[-w,4],[-w,-7],[-3,-12],[12,-9],[w+2,-1],[11,10],[1,16],[-9,11]);
    fill(r[4],[-w+1,-4],[-7,-10],[5,-10],[11,-5],[2,0],[-3,8]);
    fill(h[3],[-3,-2],[12,-7],[16,1],[9,10],[7,15],[1,11],[-4,8]);
    fill(h[4],[-1,0],[12,-5],[8,0],[13,-1],[6,6],[1,5]);
    line(h[1],-2,6,4,9);line(h[1],4,9,11,6);
    line(h[2],-1,11,5,14);
    for(let j=0;j<3;j++){
      const x=-6-j*3,y=-11+j*7,n=[11,13,8][j]+b.bulk;
      fill(r[2],[x+8,y+5],[x-n,y-4],[x-n+3,y+4],[x-n-2,y+10],[x+1,y+9]);
      fill(r[4],[x+6,y+2],[x-n,y-4],[x-n+5,y+3],[x-n+1,y+7]);
      line(r[5],x-n,y-4,x+1,y);
      line(r[3],x-n+6,y+4,x+1,y+2);
    }
    if(b.crest==='ice'){
      for(let j=0;j<3;j++){
        const x=-4-j*6,y=-6+j*6;
        fill(S[3],[x-5,y],[x-12,y-18+j],[x+1,y-8],[x+3,y]);
        line(FG.frost[5],x-11,y-17+j,x,y-7);
        line(FG.frost[3],x-9,y-12+j,x-5,y-3);
      }
    }
    if(b.crest==='veil'){
      for(const s of [0,1]){
        const y=p.sash+10*s;
        fill(FG.witch[3],[-2,-9],[-25,y-6],[-39,y-3],[-55,y-11],[-46,y],[-54,y+2],[-35,y+4],[-19,y],[-5,2]);
        line(FG.starfire[2],-47,y-2,-35,y+2);
        line(FG.witch[5],-34,y+2,-19,y-2);
      }
    }
    const belt=pen(L,hip);
    belt.fill(h[1],[-10,-7],[10,-6],[8,6],[5,13],[2,8],[-2,15],[-7,7],[-12,11]);
    belt.line(h[3],-8,-3,-5,6);belt.line(h[4],-2,0,-2,10);
    belt.line(g[4],-10,-6,5,-3);belt.line(g[2],-10,-4,6,-1);
    belt.line(g[5],1,-4,3,-1);
  });
}
function arm(part,b,p,far){
  const [x,y,angle]=far?p.a:p.n;
  const sh=add(p.c,far?[8,0]:[-7,-1]),r=b.fur,d=far?1:0;
  const {mid:k,end:hand}=ikp(sh,[x,y],19,20,far?.84:1);
  part(sh,(L,q)=>{
    const map=a=>add(q,[a[0]-sh[0],a[1]-sh[1]]);
    const el=map(k),w=map(hand);
    flesh(L,q,el,7+b.bulk*.65,r,d,true);
    flesh(L,el,w,6+b.bulk*.65,r,d,true);
    cuff(L,el,w,b,d);
    const u=vec(angle),{fill,line}=pen(L,w,u);
    fill(r[2-d],[-3,0],[0,-5],[6,-5],[9,1],[5,6],[0,5]);
    fill(r[4-d],[0,-4],[5,-4],[7,-1],[1,1]);
    line(r[5-d],1,-4,5,-4);
    if(b.crest==='veil'){
      line(S[4],0,-5,5,-5);
      line(S[4],5,-4,7,-2);
    }
    for(let j=-1;j<=1;j++){
      const l=(b.crest==='veil'?15:13)-Math.abs(j)*2;
      const y=j*4;
      line(r[3-d],4,y,8,y-1);
      line(b.crest==='ice'?FG.frost[4]:I[b.crest==='veil'?2:2-d],7,y-1,l,y);
      line(I[3-d],l,y,l+1,y+3);
    }
    line(I[1],2,5,6,8);
    line(I[2],6,8,9,7);
  });
  return add(hand,vec(angle),14);
}
function collar(part,b,q,p){
  part(q,(L,t)=>{
    const {fill,line}=pen(L,t),g=b.trim;
    fill(b.fur[2],[-10,-3],[4,-8],[14,-10],[9,5],[2,10],[-3,6]);
    if(b.crest==='chain'){
      fill(g[1],[-5,-8],[1,-11],[10,6],[4,8]);
      for(let i=0;i<4;i++){
        line(g[4],i*3-4,i*4-8,i*3,i*4-10);
        line(g[6],i*3-3,i*4-7,i*3,i*4-8);
      }
      for(let j=0;j<4;j++){
        const x=8+j+(j%2)+Math.round(p.sash*j*.12),y=7+j*4;
        line(g[5],x,y,x-1,y+3);line(g[3],x+2,y,x+2,y+3);line(g[4],x,y+3,x+2,y+3);
      }
    }else{
      line(g[4],-2,-7,7,7);
      fill(b.eye[2],[7,4],[11,8],[8,14],[5,8]);
      line(b.eye[4],7,7,8,11);
    }
  });
}
// Curved parallel claw trails. Each ends at the solved paw, even if the
// animator asked for a reach outside the joint's physical range.
function sweep(L,from,via,end,r){
  for(let j=-1;j<=1;j++){
    let prev=from;
    const off=j*5;
    for(let i=1;i<=24;i++){
      const t=i/24,m=mid(mid(from,via,t),mid(via,end,t),t);
      for(let w=0;w<(i<8?1:i<19?3:2);w++){
        L.line(prev[0]+off,prev[1]+off+w,m[0]+off,m[1]+off+w,r[w?2:i<6?1:i<13?3:4]);
      }
      prev=m;
    }
  }
}
function render(b,m,p){
  const F=new Frame(204,152,98,132);
  const part=(q,fn)=>F.part(L=>fn(L,F.P(q)),{sep:INK});
  brush(part,b,p);
  leg(part,b,p,true);
  const a=arm(part,b,p,true);
  trunk(part,b,p);
  leg(part,b,p,false);
  collar(part,b,p.c,p);
  const n=arm(part,b,p,false);
  const h=add(p.c,p.head);
  head(part,b,m,h,p);
  if(p.arc){
    const [start,control,far]=p.arc;
    F.part(L=>sweep(L,F.P(start),F.P(control),F.P(far?a:n),b.eye));
  }
  if(p.speed)F.part((L,T)=>{
    for(let j=0;j<4;j++){
      const [x,y]=T(add(p.c,[-15+j*3,j*6-6]));
      L.line(x,y,x-33+j*4,y+2,b.eye[2]);
      L.line(x-5,y,x-17,y+1,b.eye[4]);
    }
  });
  F.pts={eye:add(h,p.up?[4,-4]:[3,-2]),tip:n,mouth:add(h,p.up?[10,-9]:[18,3]),far:a};
  F.finish({color:INK,selout:false});
  return F;
}
const tail=[164,178,197,217];
const base={hip:[-7,-36],c:[5,-59],head:[14,-7],n:[-4,-26,52],a:[34,-39,26],
  fn:[-16,0],ff:[16,0],fold:0,jaw:1,tail,sash:4};
const pose=(n,p={},o)=>f(n,{...base,...p},o);
const clip=(...frames)=>({frames});
const loop=frames=>({frames,loop:true});
const tell={ev:'tell',pt:'eye'};
const cut=hit=>({ev:'cut',hit});
const low={hip:[-9,-23],c:[9,-40],n:[9,-12,28],a:[34,-16,18],fold:.8,head:[14,-5],jaw:3,tail:[175,179,185,190]};
const rear={hip:[-9,-34],c:[-12,-60],n:[-42,-71,-50],a:[19,-51,15],jaw:6,ear:3,sash:-6,tail:[157,157,181,204]};
const swipe={c:[16,-52],hip:[-2,-33],n:[47,-40,2],a:[20,-23,55],arc:[[1,-90],[63,-93]],sash:-10,jaw:4};
const rush={...swipe,fn:[-30,-9],ff:[7,-7],speed:true};
const after={c:[15,-49],hip:[-3,-32],n:[38,-22,28],a:[16,-28,100],jaw:5,sash:-7};
const up={...rear,c:[-6,-65],hip:[-5,-40],up:true,head:[8,-9],n:[-29,-35,114],a:[28,-56,12],tail:[140,157,166,189]};
const hurt={c:[-12,-54],head:[12,-9],n:[-31,-31,130],a:[15,-34,45],jaw:6,ear:4,sash:-5};
const pile={c:[12,-14],hip:[-11,-13],head:[16,-1],n:[25,-8,0],a:[40,-8,-5],fold:1,ear:5,
  fn:[-23,0],ff:[-3,0],jaw:2,tail:[162,164,175,185],sash:-3};
function gait(run){
  const count=run?16:24,stride=run?16:12;
  function foot(t){
    const f=(t%count)/(count/2);
    return f<1?[stride/2-stride*f,0]:[stride*(f-1.5),-Math.sin((f-1)*Math.PI)*(run?12:7)];
  }
  return loop(Array.from({length:count/2},(_,i)=>{
    const t=i*2,a=t/count*Math.PI*2,x=Math.cos(a),y=Math.round(Math.cos(2*a)*2);
    const paw=k=>[7+k*x*(run?26:18),-30-Math.round(10*x*x),53-k*x*30];
    return pose(2,{hip:[-6,-35+y],c:[run?12:6,(run?-54:-59)+y],fn:foot(t),ff:foot(t+count/2),
      n:paw(-1),a:paw(1),head:[14,-7-y*.5],sash:-8+y,
      tail:tail.map((v,j)=>v+(run?14:0)+Math.round(Math.sin(a-j*.65)*8))});
  }));
}
function clips(b){
  const idle=loop([0,1,2,1,0,-1,-2,-1].map((y,i)=>pose(5,{
    c:[5,-59+y],head:[14,-7-Math.round(y*.5)],jaw:i>3?2:1,ear:i===6?2:0,
    n:[-4+y,-26+y,52+y],a:[34,-39-y,26-y],sash:4+y,
    tail:tail.map((v,j)=>v+Math.round(Math.sin(i*.785-j*.65)*9))})));
  const wind=pose(16,{...rear,glint:true},tell);
  const cross=pose(4,swipe,cut([8,-71,55,43]));
  const slam=pose(6,{...low,c:[14,-39],n:[39,-14,23],arc:[[6,-90],[68,-71]]},{ev:'slam',hit:[9,-58,48,57]});
  const crouch=clip(pose(6,{...low,c:[7,-48]}),pose(15,{...low,glint:true}));
  const spring={...low,c:[9,-57],hip:[-11,-42],n:[38,-48,8],a:[43,-60,-12],fn:[-35,-21],ff:[5,-19],tail:[178,188,198,211]};
  const land=clip(pose(6,low),pose(5,{...low,c:[9,-46]}),pose(5,{}));
  const clips={
    idle,move:gait(false),run:gait(true),
    attack:clip(pose(6,{...rear,n:[-26,-47,-45]}),wind,cross,pose(6,after),pose(9,{})),
    bite:clip(pose(7,low),pose(13,{...low,glint:true,jaw:8},tell),
      pose(5,{...low,c:[19,-38],head:[19,-5],jaw:6},cut([14,-46,44,24])),
      pose(6,{...low,c:[17,-37],head:[17,-4],jaw:0}),pose(8,low)),
    howl:clip(pose(8,low),pose(6,{...up,up:false}),pose(14,{...up,glint:true}),pose(12,{...up,c:[-7,-67],sash:-10}),pose(7,{})),
    crouch,jump:clip(pose(6,{...spring,n:[-27,-20,152]}),pose(12,spring)),
    air:loop([pose(5,spring,{hit:[12,-65,45,40]}),pose(5,{...spring,n:[36,-36,18]},{hit:[12,-61,42,38]})]),
    pland:clip(pose(7,{...low,n:[25,-10,4]}),...land.frames),land,
    dash:clip(pose(6,low),pose(15,{...low,glint:true},tell),pose(6,rush,cut([7,-63,56,34])),pose(10,after)),
    upclaw:clip(pose(7,low),pose(14,{...low,n:[13,-13,-15],glint:true},tell),
      pose(5,{c:[10,-60],n:[35,-80,-57],arc:[[8,-12],[77,-34]],jaw:6},cut([3,-91,53,72])),
      pose(6,{c:[8,-62],n:[22,-84,-96]}),pose(9,{})),
    hurt:clip(pose(5,hurt),pose(6,{})),
    reel:clip(pose(6,hurt),pose(7,{...hurt,up:true}),pose(10,low),pose(5,{})),
    death:clip(pose(6,{...hurt,up:true}),pose(6,hurt),pose(6,low),pose(6,pile),pose(4,{...pile,c:[12,-18]}),pose(30,pile)),
  };
  if(b.crest==='chain')clips.frenzy=clip(pose(5,low),wind,cross,pose(5,after),
    pose(4,{...after,a:[50,-58,-34],arc:[[26,-10],[81,-18],true]},cut([9,-66,54,50])),
    pose(5,{...up,up:false,n:[10,-94,-66]}),pose(10,{...up,up:false,n:[13,-94,-70],glint:true}),
    slam,pose(12,low));
  if(b.crest==='ice')clips.volley=clip(pose(6,low),pose(7,up),pose(18,{...up,glint:true},tell),
    pose(6,{c:[11,-58],jaw:8,glint:true,sash:-8},{ev:'ice',pt:'mouth'}),pose(7,hurt),pose(9,{}));
  if(b.crest==='veil')clips.nightfall=clip(pose(5,rear),pose(18,{...low,glint:true},tell),
    pose(6,rush,cut([8,-70,55,47])),
    pose(5,{...after,fn:[-31,-15],ff:[19,-4],speed:true},{hit:[4,-52,49,44]}),
    pose(5,{...after,fn:[-19,-7],ff:[22,-3],a:[48,-63,-35],arc:[[23,-11],[78,-20],true],speed:true},cut([0,-71,60,61])),
    pose(10,{...low,sash:-12}),pose(6,{}));
  return clips;
}
export function bake(){
  const defs={};
  for(const [name,b] of Object.entries(breeds)){
    const m=masks(b);
    const moves=clips(b);
    defs[name]={anims:()=>moves,draw:p=>render(b,m,p),extra:(_,meta)=>{
      // Stable width, height follows the shoulders. Keep tucked feet clear.
      for(const [key,move] of Object.entries(moves)){
        meta.kinds[name][key].body=move.frames.map(({p})=>[
          Math.round((p.c[0]+p.hip[0])*.5),p.c[1]-15,Math.max(p.fn[1],p.ff[1])]);
      }
    }};
  }
  return bakeFamily('mf',defs,new Atlas(2048),{shots:{ice:angles(16,(L,q,u)=>{
    const {fill,line}=pen(L,q,u);
    fill(S[3],[-12,-3],[0,-4],[8,0],[0,4],[-8,2],[-4,0]);
    fill(FG.frost[3],[-10,-2],[0,-3],[7,0],[-2,1]);
    line(FG.frost[5],-4,-2,6,0);
    line(FG.frost[4],-2,2,5,0);
  },30)}});
}

// Vaultweaver. All targets are relative to the centre of the thorax.
// The armoured brow hangs upright while pairs of legs transfer their grip.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B } from '../palette.mjs';
import { Frame, grid, FG, INK, add, perp, unit, f, bakeFamily } from './_garrison.mjs';

const S=FG.steel,G=FG.brass,R=FG.rose,I=B.tusk,E=B.ember,W=B.silk;
const mix=(a,b,t)=>a+(b-a)*t;
const between=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x),v,y);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {fill,line,at};
}
// `post` paints over the finished, outlined figure: smears and glints,
// which are light and carry no ink line of their own.
function sprite(w,h,y,draw,post){
  const F=new Frame(w,h,w/2,y);
  draw((q,fn)=>F.part(L=>fn(L,F.P(q)),{sep:INK}));
  F.finish({color:INK,selout:false});
  if(post)post((q,fn)=>fn(F.img,F.P(q)));
  return F;
}
// The coxa folds under the breastplate. A ridged femur, gold knee
// and scalloped greave lead into an exposed hooked tarsus.
function bone(L,a,b,kind,far){
  const u=unit(a,b),v=perp(u),n=Math.hypot(a[0]-b[0],a[1]-b[1]);
  const lit=v[1]+v[0]*.6>0?-1:1;
  const {fill,line}=pen(L,a,u,[v[0]*lit,v[1]*lit]);
  const k=far?1:0;
  if(kind===2){
    fill(S[1],[0,-2],[n,0],[n*.4,2],[0,3]);
    line(I[2-k],1,2,n-1,0);
    line(S[far?4:5],n*.47,1,n,0);
    line(S[far?5:6],n-4,0,n,0);
    line(G[3-k],2,-1,3,1);
    return;
  }
  const d=kind?4:5;
  fill(S[1],[0,-2],[4,-d],[n-3,-2],[n,1],[n-6,3],[6,d],[1,3]);
  fill(S[3-k],[2,1],[6,-2],[n-4,0],[n-6,2],[5,d]);
  fill(S[4-k],[3,2],[7,d],[n-7,2],[9,2]);
  line(S[6-k],6,d,n*.57,3);
  line(S[2],n*.4,-1,n-5,-1);
  if(kind){
    fill(S[3-k],[1,2],[6,9],[7,5],[15,3]);
    line(S[5-k],2,3,6,9);
    line(G[4-k],n-5,-2,n-6,2);
    line(G[5-k],n-6,1,n-4,2);
  }else{
    line(G[4-k],8,-3,10,4);
    line(G[6-k],9,2,10,4);
    line(R[3],12,-2,n-4,-2);
  }
}
function joint(L,q,far){
  const {fill,line}=pen(L,q),k=far?1:0;
  fill(G[2],[-5,-1],[-2,-5],[3,-4],[5,1],[2,5],[-4,3]);
  fill(G[4-k],[-4,0],[-2,-4],[3,-3],[0,1],[-3,2]);
  line(G[6-k],-4,-1,-2,-4);
  line(S[1],-1,1,2,-2);
  line(R[4-k],0,1,1,0);
}
function chain(part,root,knee,ankle,toe,far){
  part(root,(L,q)=>{
    const point=p=>add(q,[p[0]-root[0],p[1]-root[1]]);
    bone(L,q,point(knee),0,far);
    bone(L,point(knee),point(ankle),1,far);
    bone(L,point(ankle),point(toe),2,far);
    joint(L,point(knee),far);
  });
}
function leg(part,p,s,j){
  const far=j<2;
  const phase=((p.step||0)+j*3+(s<0?8:0))%16;
  const swing=phase>8?Math.sin((phase-8)*Math.PI/8):0;
  const gait=(Math.abs(8-phase)-4)*2;
  // A right-angle transfer, one claw at a time. The groups on opposite
  // sides of the face stay braced until the other group has taken weight.
  const t=Math.min(1,Math.max(0,((p.turn??1)*14-2*j-(s<0?3:0))/5));
  const width=[60,44,28,12][j];
  const point=(a,b)=>between([-b,-a],[a,-b],t);
  const grip=point(width*s+gait,79-10*swing);
  const elbow=point((66-10*j)*s+gait*.45,14+j*6-6*swing);
  const heel=point(s*(width+9)+gait,55-7*swing);
  const root=point(s*14,-6+j*5);
  const b=p.free||0,c=p.curl||0;
  const pulse=(p.flare||0)*(j%2?1:-1);
  const fold=p.crash||0;
  const raise=j>=2?p.eggs||0:0;
  const kx=[52,65,55,40][j]-c*17;
  const ky=[-31,-12,4,-9][j]+pulse+fold*12-raise*28;
  const ax=[79,81,64,35][j]-c*26;
  const ay=[-18,8,17,14][j]+pulse-c*8-raise*46;
  const footX=[86,73,51,23][j]-c*31;
  const footY=[-6,27,31,31][j]+pulse-c*19-raise*50;
  // A flinch throws the two front pairs up and wide. In death every leg
  // draws in over its own knee, claws tucked back under the breastplate.
  const rear=j<2?p.rear||0:0,dead=p.dead||0;
  const free=(base,x,y,up,curl)=>between(between(base,[s*mix(x,x*.66,fold),mix(y,18+(j%2)*8,fold)-rear*up],b),[s*curl[0],curl[1]],dead);
  chain(part,between(root,[s*15,-5+j*4],b),
    free(elbow,kx,ky,12,[[45,52,43,31][j],[-9,4,13,11][j]]),
    free(heel,ax+rear*6,ay,25,[[55,49,37,26][j],[15,22,26,27][j]]),
    free(grip,footX+rear*10,footY,38,[[39,32,23,15][j],[27,30,31,31][j]]),far);
}
const face=[
'..........65555443',
'.......65554444333332',
'.....65443322aa22334432',
'...6544322aabbccaa2233432',
'..54432aabcceffeccbaa22332',
'.5442abcdddcbaabcdddcba2232',
'4432bcddcbakkrRrkkabcddba232',
'432bcbakkkrkRFFRkrkkkabcba32',
'32abaakrrRrkRFFRkrRrrkaaba22',
'32abakrFFRrkkrRkkrRFFrkaba22',
'21abakRFRrkbaaaabkrRFRkaba21',
'21aabkrrrkabceecbakrrrkbaa21',
'1abcbakkabcddeeddcbakkabcba1',
'.abccbbbcdecbccbcedcbbbccba',
'.aabccbcdcbakbbkabcdcbccbaa',
'..aabcccbakkkkkkkkabcccbaa',
'....abbakkrRrrrrRrkkabba',
'.....aakkRrrkkkkrrRkkaa',
'.......kkrkkkkkkkkrkk',
],visor={...S,k:INK,a:G[1],b:G[3],c:G[4],d:G[5],e:I[2],f:I[3],r:R[3],R:E[3],F:E[5]};
const mask=grid(face,visor);
// Eyes shut: squeezed in a flinch, put out in death. Lit: the wind-up.
const shut=grid(face,{...visor,r:R[1],R:R[1],F:R[2]});
const lit=grid(face,{...visor,r:E[3],R:E[4],F:E[5]});
// The abdomen rides behind the breastplate: soft banded chitin, a pale
// false eye on each lobe and the spinnerets at its crown. It trails the
// thorax (ax, ay) and swells or sags (swell).
function abdomen(part,p){
  const w=p.swell||0,c=[p.ax||0,-58+(p.lift||0)+(p.ay||0)];
  part(c,(L,q)=>{
    for(const s of [1,-1]){
      const {fill,line}=pen(L,q,[s,0],[0,1]),d=s>0?1:0;
      fill(R[1],[-1,-19-w],[9,-18-w],[18,-13-w],[24+w,-4],[25+w,6],[21+w,16],[-1,20]);
      fill(R[2],[-1,-17-w],[9,-16-w],[17,-11-w],[22+w,-3],[23+w,6],[19+w,14],[-1,16]);
      if(d){
        fill(R[3],[0,-16-w],[6,-15-w],[10,-11],[4,-9],[0,-10]);
        // moonlight coming back off the vault along the far flank
        line(R[3],22+w,-1,23+w,5);line(R[3],23+w,5,21+w,11);
      }
      else{
        fill(R[3],[0,-16-w],[9,-15-w],[16,-10-w],[21+w,-3],[18+w,3],[9,-3],[0,-5]);
        fill(R[4],[4,-14-w],[10,-13-w],[15,-9-w],[18+w,-4],[12,-8],[5,-10]);
        line(R[5],9,-13-w,13,-10-w);
      }
      // segment bands, bowed with the dome
      line(R[1],16,-4,22+w,0);
      line(R[1],3,2,14,4);line(R[1],14,4,22+w,8);
      if(p.burst){
        // split from the crown down the flank, wet at the lip
        fill(INK,[3,-19-w],[8,-15],[6,-11],[13,-8],[19,-1],[15,-3],[9,-7],[3,-11]);
        line(R[5],9,-15,7,-11);line(R[5],14,-8,19,-2);
        if(p.burst>1){
          fill(R[4],[18,-1],[21,1],[21,9],[19,12],[18,6]);
          line(R[5],19,1,19,7);
          line(R[4],23+w,9,23+w,12);
        }
      }else{
        const m=p.glow?E:I;
        fill(R[1],[6,-11],[11,-17],[17,-11],[11,-5]);
        fill(m[p.glow?4:2],[8,-11],[11,-15],[15,-11],[11,-7]);
        line(m[p.glow?5:3],9,-12,11,-14);
        line(R[1],11,-11,12,-10);
      }
    }
    const {fill,line}=pen(L,q);
    fill(G[1],[-4,-18-w],[-2,-23-w],[0,-21-w],[2,-24-w],[4,-18-w],[2,-15-w],[-2,-15-w]);
    line(G[4],-2,-21-w,-3,-18-w);
    line(G[5],2,-22-w,1,-19-w);
    line(W[3],0,-20-w,0,-18-w);
  });
}
function carapace(part,p){
  const y=-32+(p.lift||0);
  part([0,y],(L,q)=>{
    for(const s of [-1,1]){
      const {fill,line}=pen(L,q,[s,0],[0,1]),d=s>0?1:0;
      fill(R[1],[-1,-22],[10,-22],[24,-14],[27,-8],[22,6],[11,19],[-1,18]);
      // Layered fluted side plates with a brushed gold lip.
      for(let j=1;j<3;j++){
        const h=-23+j*10,x=j===1?2:0;
        fill(S[1],[3,h+9],[16,h+4],[28+x,h-5],[25+x,h+7],[16,h+14],[6,h+15]);
        fill(S[3-d],[7,h+9],[18,h+5],[27+x,h-4],[23+x,h+6],[15,h+10]);
        fill(S[4-d],[9,h+8],[19,h+3],[25+x,h-2],[21,h+4]);
        line(S[6-d],18,h+4,26+x,h-4);
        line(G[4-d],8,h+12,18,h+9);
        line(G[5-d],19,h+9,24+x,h+5);
      }
      fill(G[2],[0,-27],[9,-26],[19,-30],[15,-20],[7,-15],[1,-7]);
      fill(G[4-d],[0,-26],[9,-24],[18,-29],[11,-21],[4,-19]);
      line(G[6-d],9,-25,18,-29);
      line(I[2-d],1,-25,8,-24);
      line(G[3],2,-20,9,-10);
      line(G[5-d],9,-10,16,-14);
    }
    const {fill,line}=pen(L,q);
    fill(INK,[0,-27],[7,-17],[0,-4],[-7,-17]);
    fill(R[2],[0,-25],[5,-17],[0,-8],[-5,-17]);
    fill(R[4],[0,-24],[2,-18],[-1,-13],[-4,-17]);
    line(I[3],-3,-17,0,-21);
    if(p.glow){
      fill(E[3],[0,-25],[5,-17],[0,-8],[-5,-17]);
      fill(E[4],[0,-23],[3,-17],[0,-11],[-3,-17]);
      line(E[5],0,-22,0,-12);
    }
  });
  for(const s of [-1,1])part([s*9,Math.min(-22,y+10)],(L,q)=>{
    const {fill,line}=pen(L,q,[s,0],[0,1]),a=p.fang||0;
    fill(G[2],[-4,1],[4,-2],[8+a,7],[5+a,15],[-1+a,19],[-3,10]);
    fill(I[1],[-2,6],[5+a,6],[4+a,14],[-6+a,21],[-1+a,13]);
    line(I[3],4+a,8,3+a,14);
    line(I[2],3+a,14,-5+a,20);
    line(G[5],0,3,6+a,5);
    fill(S[3],[6,2],[12,0],[16,10],[10,15],[11,8]);
    line(S[5],10,2,14,9);
  });
  part([0,y+6],(L,q)=>{
    for(const s of [-1,1]){
      const {fill,line}=pen(L,q,[s,0],[0,1]);
      fill(S[2],[7,-6],[22,-13],[19,-4],[23,1],[16,9],[11,11]);
      line(G[4],10,-6,21,-12);
      line(S[5],16,5,21,1);
      line(E[3],15,-1,18,-3);
      line(E[5],15,-1,16,-2);
    }
    L.blit(p.shut?shut:p.glow?lit:mask,q[0]-14,q[1]-9);
    if(p.shut===1)L.line(q[0]-9,q[1]+1,q[0]+8,q[1]+1,E[4]);
  });
}
function queen(p){
  return sprite(208,176,128,part=>{
    abdomen(part,p);
    for(let j=0;j<4;j++)for(const s of [-1,1])leg((r,fn)=>part(add(r,[0,-32]),fn),p,s,j);
    carapace(part,p);
    if(p.eggs)for(const s of [-1,1])part([s*21,-25],(L,q)=>{
      const {fill,line}=pen(L,q,[s,0],[0,1]);
      fill(R[2],[-6,-5],[4,-12],[12,-6],[9,4],[2,8],[-4,4]);
      for(const [x,y] of [[0,-6],[6,-5],[2,0],[8,1],[3,5]].slice(0,p.eggs===1?5:3)){
        fill(G[3],[x-3,y],[x-1,y-3],[x+2,y-2],[x+2,y+1],[x,y+3],[x-2,y+2]);
        line(I[2],x-2,y,x,y-2);
        line(G[6],x-1,y+1,x+1,y-1);
        line(S[6],x-1,y-1,x,y-1);
      }
    });
    if(p.slash)for(const s of [-1,1])part([s*22,-4],(L,q)=>{
      const {fill,line}=pen(L,q,[s,0],[0,1]);
      fill(R[3],[1,-22],[6,-9],[-7,1],[1,-10]);
      line(I[3],4,-8,-6,0);
    });
  },p.trail===undefined?(p.glow&&!p.burst&&!p.eggs?paint=>paint([0,-49+(p.lift||0)],(L,q)=>{
    // the tell: a four-point glint off the brow gem
    const {line}=pen(L,q);
    line(E[4],-7,0,7,0);line(E[4],0,-9,0,8);
    line(E[5],-4,0,4,0);line(E[5],0,-6,0,5);
    line(I[3],-1,0,1,0);line(I[3],0,-2,0,2);
  }):null):paint=>{
    // The dive: hard streaks of steel light torn off the knees and the
    // abdomen, a different set each frame so the fall flickers.
    const k=p.trail;
    for(const s of [-1,1])[[52,-68,22],[65,-49,16],[13,-78,24],[86,-41,10]].forEach(([x,y,n],i)=>{
      if((i+k+(s>0?2:0))%4===0)return;
      const len=n+((i*5+k*7)%4)*4;
      paint([s*x,y+(i<2?(p.flare||0)*(i?1:-1):0)],(L,q)=>{
        const {fill,line}=pen(L,q);
        fill(S[4],[-2,0],[3,0],[1,-len],[0,-len]);
        fill(S[5],[-1,0],[2,0],[1,-len+6],[0,-len+6]);
        line(S[6],0,0,0,-(len>>1));
      });
    });
  });
}
const clip=(...frames)=>({frames});
const loop=frames=>({frames,loop:true});
const floating=(dur,p={})=>f(dur,{free:1,...p});
function clips(){
  // The abdomen swings a quarter of a stride behind the thorax.
  const crawl=turn=>loop(Array.from({length:16},(_,step)=>f(1,{turn,step,lift:Math.round(Math.sin(step*Math.PI/4)),
    ...(turn?{ax:Math.round(Math.sin((step-2)*Math.PI/8)*2)}:{ay:Math.round(Math.sin((step-2)*Math.PI/8)*2)})})));
  const turn=Array.from({length:15},(_,i)=>f(2,{turn:i/14,step:8}));
  const fold=Array.from({length:7},(_,i)=>f(2,{free:i/6,curl:.6,lift:-Math.round(i*.6),fang:i,ay:-Math.round(i*.5)}));
  return {
    idle:loop([0,1,2,1].map(lift=>f(7,{lift,turn:0,ay:-lift,swell:lift>1?1:0}))),
    wall:crawl(0),corner:clip(...turn),ceiling:crawl(1),
    windup:clip(...fold,floating(7,{curl:.85,lift:-4,fang:5,ay:-4,swell:1}),floating(16,{curl:1,lift:-6,fang:7,glow:true,ay:-6,swell:2})),
    attack:loop([0,2,0,-2].map((flare,trail)=>f(3,{free:1,flare,fang:4+(trail%2)*2,slash:true,trail,ay:-3,swell:-1},{hit:[-32,-34,64,34]}))),
    land:clip(floating(4,{lift:5,fang:1,crash:.3,ay:5,swell:2}),floating(8,{lift:1,ay:-2}),floating(9,{lift:-2,fang:3,ay:-1})),
    brood:clip(floating(4,{eggs:.3,swell:1}),floating(4,{eggs:.65,lift:-2,swell:2,ay:-1}),floating(10,{eggs:1,lift:-4,fang:4,swell:3,ay:-2}),
      floating(3,{eggs:.65,glow:true,fang:5,lift:3,swell:-1,ay:3}),floating(3,{eggs:.3,fang:3,swell:-1,ay:1}),
      floating(8,{lift:2,ay:1}),floating(10,{}),floating(9,{lift:-1,ay:-1}),floating(6,{})),
    hoist:loop([0,.25,.5,.2].map(curl=>floating(3,{curl,lift:-Math.round(curl*6),ay:2-Math.round(curl*8)}))),
    grip:clip(...fold.slice().reverse()),return:crawl(1),uncorner:clip(...turn.slice().reverse()),down:crawl(0),
    hurt:clip(floating(4,{lift:-5,fang:7,curl:.25,rear:1,shut:1,ax:-2,ay:4,swell:-1}),floating(5,{lift:-2,fang:3,rear:.45,shut:2,ay:-2})),
    fall:loop([.5,.8,1,.7].map(curl=>floating(3,{curl,fang:4,shut:2,ay:-3-Math.round(curl*3)}))),
    death:clip(floating(5,{lift:4,crash:.4,shut:1,ay:4,swell:2}),floating(5,{lift:-2,crash:.6,glow:true,rear:.7,burst:1,ay:-3,swell:1}),
      floating(7,{lift:6,crash:.5,dead:.6,shut:2,burst:2,ay:3,swell:-1}),floating(24,{lift:9,crash:.2,dead:1,shut:2,burst:2,ay:6,swell:-2})),
  };
}
// Thornling: a thumb of rose chitin under three bone thorns, a steel
// brow with one ember eye and a pair of fangs. Painted facing +X.
const brat=[
'..i...i......',
'.rIr.rIr.....',
'rRRRrRRRr.55.',
'rRPRRRRRr5554',
'1rRRRRr1444F4',
'.1rrrr1.33FF3',
'..1111...c.c.',
],bratPal={...S,r:R[2],R:R[3],P:R[5],1:R[1],I:I[2],i:I[3],c:I[3],k:INK,F:E[5]};
const small=grid(brat,bratPal),smallOver=grid(brat.slice().reverse(),{...bratPal,F:R[1]});
function thornling({step=0,up=0,tuck=0,glint=false,air=0,over=0}){
  return sprite(42,36,28,part=>{
    for(const side of [-1,1])for(let j=0;j<4;j++){
      const stride=(step+j*2+(side<0?4:0))%8;
      const x=air?side*(12-j*2-tuck)+(air===1?-3:air===3?2:0)
        :side*(12-j*2-tuck)+Math.abs(4-stride)-2;
      const y=air?[-1,-1,-6,-1][air]+(air===1&&side>0?-5:0):stride>4?-3:-1;
      part([0,-7-up],(L,q)=>{
        const {line}=pen(L,q),far=j%2;
        if(over){
          // on its back: the legs fold in over the belly
          const kx=side*(8-j-over),tx=side*Math.max(1,5-j-over*2);
          line(S[far?2:4],side*2,2,kx,-3-j%2);
          line(S[far?3:5],kx,-3-j%2,tx,-6+over*2);
          return;
        }
        const knee=[side*(9-j),j-5+(stride>4&&!air?-1:0)];
        line(S[far?2:4],side*2,1,...knee);
        line(S[far?3:5],...knee,x,y+up+7);
        line(far?S[5]:I[3],x,y+up+6,x,y+up+7);
      });
    }
    part([-6,over?-8:-12-up],(L,q)=>{
      L.blit(over?smallOver:small,...q);
      if(glint){
        const {line}=pen(L,q);
        line(E[3],6,4,15,4);
        line(E[4],11,0,11,8);
        line(E[5],9,4,13,4);
      }
    });
  },air&&air<3?paint=>paint([-7,-9-up],(L,q)=>{
    // the pounce tears two short streaks off its back
    const {line}=pen(L,q),n=air===1?7:5;
    line(R[4],0,air===1?2:-1,-n,air===1?5:-1);
    line(S[5],-1,air===1?5:2,-n+2,air===1?7:2);
  }):null);
}
function smallClips(){
  return {
    idle:loop([f(4,{up:1,tuck:2})]),
    walk:loop(Array.from({length:8},(_,step)=>f(1,{step}))),
    coil:clip(f(6,{up:-1}),f(9,{up:-2,tuck:2,glint:true})),
    leap:clip(...[1,2,3].map(air=>f(8,{air,up:1,tuck:air===2?4:1},{hit:[-6,-12,15,12]}))),
    hurt:clip(f(7,{up:3,tuck:-3})),
    death:clip(f(5,{over:1}),f(8,{over:2})),
  };
}
export function bake(){
  const b=bakeFamily('sw',{vaultweaver:{anims:clips,draw:queen},thornling:{anims:smallClips,draw:thornling}},new Atlas(2048));
  for(const knot of [false,true]){
    const F=sprite(32,32,6,part=>part([0,0],(L,q)=>{
      const {line}=pen(L,q);
      // Twisted silk: two pale plies cross every six pixels, a bead of
      // gum where they lock. The knot fans guy lines onto the vault.
      if(knot)for(const s of [-1,1]){
        line(W[1],s*13,0,s,10);
        line(W[2],s*12,0,0,9);
        line(W[1],s*5,0,0,7);
        line(W[2],s*8,3,s*3,5);
        line(W[3],s*12,0,s*8,3);
      }
      line(W[1],1,0,1,11);
      line(W[2],0,0,0,11);
      for(const y of [0,6]){
        line(W[3],0,y+1,0,y+3);
        line(W[3],1,y+4,1,y+5);
        line(W[1],0,y+5,0,y+5);
      }
    }));
    b.atlas.add(knot?'knot':'cord',F.img,{ox:F.ox,oy:F.oy});
  }
  return b;
}

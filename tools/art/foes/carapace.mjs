// Ironsting. Local axes follow the armour, with a world-space key from
// above and left. The same tail solve supplies the venom's release point.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B } from '../palette.mjs';
import { Frame,grid,FG,INK,add,perp,unit,ikp,f,bakeFamily,angles } from './_garrison.mjs';

const S=FG.black,T=FG.teal,G=FG.brass,V=FG.hex,I=B.tusk,E=B.ember;
const vec=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const mix=(a,b,t)=>a+(b-a)*t;
const between=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x),v,y);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {fill,line,at};
}
function lit(L,q,u){
  const v=perp(u);
  return pen(L,q,u,v[0]*.65+v[1]>0?[-v[0],-v[1]]:v);
}
const rest=[-165,-138,-110,-84,-52,-21,15,43,78];
const coil=[-169,-157,-128,-99,-68,-34,1,24,55];
const plunge=[-97,-70,-39,-20,-2,14,37,55,80];
const aim=[-135,-109,-78,-47,-21,2,18,24,18];
const folded=[-186,-183,-168,-164,-148,-126,-84,-59,9];
// The metasoma tapers from a thick root to the last narrow ring, and the
// telson is the biggest thing on its end: a brass vesicle and a hooked sting.
const girth=[12,11,10,9,8,7,7,6];
function chain(a,q){
  const out=[q];
  for(let j=0;j<8;j++)out.push(q=add(q,vec(a[j]),20));
  out.push(add(q,vec(a[8]),28));
  return out;
}
// The path the sting has just cut, as one hard-edged wedge.
function streak(L,P,from,to,root){
  const pts=[];
  for(let i=0;i<=8;i++)pts.push(P(chain(between(from,to,i/8),root)[9]));
  const side=k=>pts.map((q,i)=>{
    const u=unit(pts[Math.max(0,i-1)],pts[Math.min(8,i+1)]),w=i*1.25*k;
    return [q[0]-u[1]*w,q[1]+u[0]*w];
  });
  const wedge=(c,k,n)=>L.poly([...side(k).slice(n),...side(-k*.4).slice(n).reverse()],c);
  wedge(V[2],1,0);
  wedge(V[3],.7,2);
  wedge(V[5],.3,4);
  for(let i=5;i<8;i++)L.line(...pts[i].map(Math.round),...pts[i+1].map(Math.round),V[5]);
}
function tail(part,p,barbOnly=false){
  // `still`: the tail holds its place over a body that rocks under it, so a
  // tell's glint and the venom's mouth stay where the fight expects them.
  const a=p.tail||rest,root=p.still?[-38,-33]:[-38+p.bx,-33+p.y];
  let q=root;
  for(let j=0;j<8;j++){
    const u=vec(a[j]),h=girth[j],d=h-2;
    if(!barbOnly)part(q,(L,o)=>{
      const {fill,line}=lit(L,o,u);
      fill(S[1],[-3,3],[1,-d],[10,-d-1],[16,-d],[21,-d+2],[21,h-5],[13,h],[4,h-1]);
      fill(S[3],[0,1],[3,-d+2],[12,-d+1],[17,-d+3],[15,4],[7,h-2]);
      line(S[2],4,-d+1,13,-d);
      fill(T[3],[1,3],[6,0],[14,1],[16,h-4],[12,h],[4,h-1]);
      fill(T[4],[4,h-2],[11,3],[17,h-4],[12,h-1]);
      line(S[6],4,h-1,12,h-1);
      line(T[1],4,2,11,-2);
      fill(G[2],[15,-d+2],[22,-d+2],[23,h-6],[17,h-4]);
      line(G[4],17,1,21,1);
      line(G[3],16,-d+1,17,h-4);
      line(G[5],17,h-3,13,h);
      line(G[2],1,-3,2,4);
      line(G[5],2,4,5,h-2);
      if(j%2===0){
        fill(G[3],[3,h-1],[8,h+6-(j>>1)],[9,h+2],[14,h-1]);
        line(I[2],5,h,8,h+6-(j>>1));
      }
      const charge=(p.charge??0)>j;
      line(charge?V[5]:V[3],6,0,10,-2);
      line(charge?V[4]:V[2],10,-1,13,-1);
    });
    q=add(q,u,20);
  }
  const u=vec(a[8]);
  if(p.smear)part(q,(L,o)=>streak(L,x=>add(o,[x[0]-q[0],x[1]-q[1]]),p.smear[0],p.smear[1],root));
  part(q,(L,o)=>{
    const {fill,line}=lit(L,o,u);
    fill(G[1],[-5,2],[-2,-8],[6,-11],[14,-8],[18,0],[16,7],[9,11],[0,10],[-4,6]);
    fill(G[2],[-4,2],[-1,-7],[6,-10],[13,-7],[17,0],[15,6],[9,10],[0,9]);
    fill(G[4],[-2,5],[3,1],[13,3],[14,6],[8,10],[1,9]);
    fill(G[5],[1,8],[5,5],[12,6],[8,9]);
    line(G[6],2,9,8,9);
    line(G[3],-2,-6,5,-9);
    fill(INK,[1,0],[6,-8],[14,-4],[12,3],[6,5]);
    fill(V[p.charge?4:3],[3,0],[6,-6],[12,-4],[10,2],[6,3]);
    fill(V[p.charge?5:4],[5,0],[7,-3],[10,-2],[9,1]);
    line(V[5],5,1,9,2);
    fill(I[0],[12,7],[15,-6],[21,-6],[26,-3],[28,0],[23,1],[18,4]);
    fill(I[1],[14,5],[16,-4],[21,-4],[25,-2],[27,0],[20,1]);
    line(I[3],15,4,21,1);
    line(I[2],21,0,26,0);
    line(p.charge?V[5]:I[3],23,0,28,0);
    if(p.charge>=8){
      line(V[4],25,-2,25,3);
      line(V[5],22,0,29,0);
    }
  });
  return add(q,u,28).map(Math.round);
}
// Chitin: blue-black, one cold edge along the lit side, a teal sheen under it.
function bone(L,a,b,w0,w1,far){
  const n=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const {fill,line}=lit(L,a,unit(a,b)),k=far?1:0;
  fill(S[1],[-2,0],[0,-w0],[n,-w1],[n+2,0],[n,w1],[0,w0]);
  fill(S[2-k],[0,-w0+1],[n,-w1+1],[n,w1-1],[0,w0-1]);
  fill(S[3-k],[0,-w0+2.4],[n,-w1+1.8],[n,w1-1],[0,w0-1]);
  fill(S[4-k],[1,w0-2.2],[n-1,w1-1.8],[n-1,w1-1],[1,w0-1]);
  line(S[6-k-k],2,w0-1,n*.55,mix(w0,w1,.55)-1);
}
// The pedipalp arms wear the same plate as the back.
function plate(L,a,b,w,far,e=w){
  const n=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const {fill,line}=lit(L,a,unit(a,b)),k=far?1:0;
  fill(S[1],[-2,1],[3,-w],[n-2,-e+2],[n+2,0],[n-3,e-1],[4,w]);
  fill(S[3-k],[0,0],[4,-w+1],[n-3,-e+3],[n,0],[n-4,e-2],[4,w-1]);
  fill(T[3-k],[1,1],[5,-1],[n-3,0],[n-4,e-1],[4,w]);
  fill(T[4-k],[5,w-2],[n*.6,mix(w,e,.6)-2.4],[n*.6,mix(w,e,.6)-1],[5,w]);
  line(S[5-k],4,w,n*.7,mix(w,e,.7)-.6);
  line(G[3-k],n-5,-e+2,n-5,e-1);
  line(G[5-k],n-5,1,n-5,e-1);
}
function knuckle(L,q,r,far){
  const {fill,line}=pen(L,q),d=far?1:0;
  fill(S[1],[-r-1,0],[-1,-r-1],[r,-r],[r+1,1],[1,r+1],[-r,r]);
  fill(G[3-d],[-r,0],[-1,-r],[r-1,-r+1],[r,1],[0,r],[-r+1,r-1]);
  fill(G[4-d],[-r+1,-1],[-1,-r+1],[r-2,-r+2],[0,0]);
  line(G[6-d],-r+1,-2,-1,-r+1);
}
// Four walking legs a side, all hung from the prosoma: the first reaches
// forward, the last trails back the length of the abdomen. Each is a
// femur up to a high knee, a long tibia down, and a short clawed tarsus.
const HIP=[-7,1,9,17],FOOT=[-55,-32,22,42],FEM=[30,25,17,20],TIB=[42,36,24,28],PHASE=[0,10,4,14];
function knee(a,b,l1,l2,s){
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,Math.hypot(dx,dy)));
  const u=[dx/Math.hypot(dx,dy),dy/Math.hypot(dx,dy)],k=(d*d+l1*l1-l2*l2)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-k*k));
  const n=[-u[1],u[0]],m=n[1]-.6*s*n[0]>0?[-n[0],-n[1]]:n;
  return [a[0]+u[0]*k+m[0]*h,a[1]+u[1]*k+m[1]*h];
}
function legs(part,p,far){
  for(const j of [1,2,0,3]){
    const t=(p.step+PHASE[j]+(far?8:0))%16,s=j<2?-1:1,o=far?6:0;
    const lift=p.gait?Math.max(0,-Math.sin(t*Math.PI/8))*6:0;
    const z=Math.abs(8-t)-4;
    const hip=[HIP[j]+o+p.bx,-25+p.y+(far?-2:0)];
    const toe=[FOOT[j]+o*1.5+z+s*p.dead*11,-1-lift];
    const ank=[toe[0]-s*4,toe[1]-7+p.dead*3];
    const kn=knee(hip,ank,FEM[j],TIB[j],s);
    part(hip,(L,q)=>{
      const at=v=>add(q,[v[0]-hip[0],v[1]-hip[1]]).map(Math.round);
      const H=at(hip),K=at(kn),A=at(ank),T=at(toe);
      bone(L,A,T,2.2,1.2,far);
      L.line(T[0]-s,T[1]-2,T[0]+s,T[1],I[far?1:2]);
      L.px(T[0]+s,T[1],I[far?2:3]);
      plate(L,K,A,4,far,3);
      plate(L,H,K,5,far,4.4);
      knuckle(L,K,3,far);
      if(!far){
        const c=pen(L,H);
        c.fill(S[1],[-6,-2],[-2,-6],[4,-5],[7,0],[4,5],[-3,5]);
        c.fill(S[3],[-5,-2],[-2,-5],[4,-4],[6,0],[3,4],[-3,4]);
        c.fill(S[4],[-4,-2],[-2,-4],[2,-4],[0,-1]);
        c.line(S[6],-3,-3,-1,-4);
        c.line(G[4],-2,4,3,4);
      }
    },true);
  }
}
function shell(part,p){
  part([p.bx,-34+p.y],(L,q)=>{
    const {fill,line}=pen(L,q);
    fill(S[1],[-46,-2],[-40,-12],[-18,-19],[20,-16],[37,-8],[33,11],[15,17],[-23,16],[-42,9]);
    fill(G[2],[-36,2],[-9,9],[24,5],[14,16],[-13,18],[-33,12]);
    for(let j=-25;j<22;j+=7)line(G[4],j,9,j+2,15);
    for(let j=0;j<5;j++){
      const x=-36+j*13,y=[-7,-14,-17,-16,-12][j];
      const r=pen(L,add(q,[x,y])),h=8-y;
      r.fill(INK,[-10,-7],[7,-4],[13,5],[8,h],[2,h+3],[-8,h-3],[-6,4]);
      r.fill(T[2],[-9,-6],[6,-3],[12,5],[7,h-1],[1,h+2],[-7,h-3],[-5,4]);
      r.fill(T[3],[-8,-5],[5,-2],[10,5],[4,9],[-6,13],[-4,3]);
      r.fill(T[4],[-7,-5],[3,-2],[6,1],[-1,3],[-4,8],[-4,1]);
      r.line(S[6],-7,-5,1,-3);
      r.line(G[5],-4,4,-7,h-4);
      r.line(G[3],-6,h-4,0,h+1);
      r.line(G[4],1,h+1,7,h-1);
      r.line(S[1],-2,11,5,6);
      r.line(S[1],0,14,6,10);
      r.line(V[j===2?4:3],0,10,4,7);
      if(j===1||j===3){
        r.fill(G[3],[-6,-3],[-11,-11],[2,-4],[3,-1]);
        r.line(I[2],-10,-10,1,-4);
      }
    }
  });
}
const skull=grid([
'.......655554443',
'....655443333334432',
'..6543322111112234432',
'.54321aabbcccbbba123432',
'5432abccdddeeddccccba332',
'432abbccbaakkkaabbbcca232',
'32abaakkkrRRrkkkkkaabcca2',
'21bakrRrkRFFRrkrRRrkkabca',
'1abakRFRkRFRrkkRFFRrrkaab',
'1abcakrkkaakkkaarrRkkkaab',
'1aabccbbcccdcbbaaaakkabaa',
'.1kaabcdddeeddccbbbcbbba',
'..1kkaabbccbabbcccccbaa',
'...1akkkrrrkkaabbbaakka',
'....1aakkrRRrrkkkkkka',
'......1abakkrrrkkkaa',
'........1abbaaakk',
],{...S,k:INK,a:G[1],b:G[3],c:G[4],d:G[5],e:I[2],r:E[2],R:E[4],F:E[5]});
function face(part,p){
  part([17+p.bx,-42+p.y],(L,q)=>{
    const {fill,line}=pen(L,q);
    for(const x of [9,17]){
      fill(I[1],[x,11],[x+5,10],[x+10,17],[x+8,23],[x+5,17],[x,16]);
      line(I[3],x+4,12,x+9,17);
      line(G[3],x+3,15,x+6,14);
    }
    L.blit(skull,q[0],q[1]);
    fill(S[3],[-7,3],[-12,-8],[2,-3],[8,2],[4,9],[0,18]);
    fill(T[4],[-11,-7],[0,-3],[6,2],[-2,3]);
    line(G[6],-11,-7,1,-3);
    line(G[4],5,3,0,17);
    line(S[6],-6,1,0,4);
    line(S[2],-3,6,2,8);
    line(V[4],-3,7,1,9);
  });
}
// Both the closing digit and opposing hook pivot on the palm.
// The foreground claw is re-used above Straker for the actual restraint.
function claw(part,p,far){
  const wrist=[p.x+(far?11:0),p.h+(far?-13:0)];
  const sh=[(far?23:13)+p.bx,-24+p.y];
  const el=ikp(sh,wrist,25,23,far?-1:1).mid;
  el[1]=Math.min(-9,el[1]);
  part(sh,(L,q)=>{
    const k=add(q,[el[0]-sh[0],el[1]-sh[1]]);
    plate(L,q,k,6,far);
    plate(L,k,add(q,[wrist[0]-sh[0],wrist[1]-sh[1]]),5,far);
    knuckle(L,k,3,far);
  });
  const d=far?1:0;
  // What the closing fingers have just swept, cut hard.
  if(p.shut&&!far)for(const s of [1,-1])part(add(wrist,[10,5*s]),(L,q)=>{
    const arc=(r,c)=>Array.from({length:6},(_,i)=>add(q,vec(s*mix(p.shut,p.open,i/5)),r-(c?i:0)));
    L.poly([...arc(39),...arc(26,1).reverse()],I[1]);
    L.poly([...arc(39).slice(2),...arc(31,1).slice(2).reverse()],I[2]);
    const e=arc(39).map(v=>v.map(Math.round));
    for(let i=2;i<5;i++)L.line(...e[i],...e[i+1],I[3]);
  });
  for(const s of [1,-1]){
    const u=vec(s*p.open+(far?-7:0));
    part(add(wrist,[10,5*s]),(L,q)=>{
      const {fill,line}=pen(L,q,u,[-s*u[1],s*u[0]]);
      fill(S[1],[0,-4],[15,-4],[24,0],[32,-1],[39,-6],[36,2],[26,7],[11,8],[1,5]);
      fill(T[3-d],[3,1],[10,-3],[23,0],[28,5],[13,7]);
      fill(T[4-d],[7,1],[17,0],[22,2],[12,3]);
      fill(G[3-d],[17,5],[26,3],[33,-1],[39,-6],[36,2],[27,7]);
      line(I[3-d],26,4,37,-4);
      line(G[5-d],17,6,26,6);
      line(S[5-d],8,0,16,-1);
      for(const x of [11,17]){
        fill(I[1],[x,-2],[x+2,-6],[x+4,-1]);
        line(I[2-d],x+2,-5,x+3,-2);
      }
      line(G[4],19,-2,16,6);
      if(p.flash)line(I[3],30,2,38,-5);
    });
  }
  part(wrist,(L,q)=>{
    const {fill,line}=pen(L,q);
    fill(S[1],[-9,-4],[-4,-11],[6,-14],[15,-10],[19,-2],[15,9],[6,12],[-6,9]);
    fill(T[2-d],[-8,-3],[-3,-10],[6,-12],[13,-9],[17,-1],[13,7],[6,10],[-5,7]);
    fill(T[3-d],[-7,-3],[-4,-9],[5,-12],[13,-8],[6,-2],[-5,2]);
    fill(T[4-d],[-5,-7],[5,-12],[10,-9],[4,-7],[-4,-3]);
    line(S[6-d],-4,-9,5,-12);
    line(G[4-d],-6,4,3,10);
    line(G[5-d],4,10,13,7);
    line(G[5-d],11,-9,16,-1);
    line(G[3-d],16,0,13,6);
    fill(G[3],[0,-3],[6,-6],[12,-1],[7,5],[1,3]);
    line(G[6-d],0,-3,6,-6);
    fill(S[1],[2,-2],[6,-4],[10,-1],[6,3]);
    line(V[4-d],4,-2,7,0);
    line(V[5-d],5,-2,6,-2);
  });
}
const close={x:48,h:-26,open:0};
function render(p,front=false){
  const F=new Frame(384,182,194,162);
  const part=(q,fn,all)=>F.part(L=>fn(L,F.P(q)),{sep:INK,sepAll:!!all});
  const body={x:34,h:-20,open:9,y:0,step:0,dead:0,bx:0,...p};
  if(!front){
    legs(part,body,true);
    claw(part,body,true);
    F.pts={tip:tail(part,body)};
    shell(part,body);
    legs(part,body,false);
    face(part,body);
  }
  claw(part,body,false);
  if(body.smear)tail(part,body,true);
  F.finish({color:INK,selout:false});
  return F;
}
const clip=(...frames)=>({frames});
const cycle=frames=>({loop:true,frames});
function clips(){
  const breathe=t=>({y:Math.round(Math.sin(t)*2),open:9+Math.round(Math.cos(t)*3),
    tail:rest.map((a,j)=>a+Math.round(Math.sin(t-j*.32)*2))});
  // On the move the whole tail rides the stride, the sting swinging widest,
  // and the claws are carried one up, one down.
  const scuttle=step=>{
    const t=step*Math.PI/8;
    return {step,gait:1,y:Math.round(Math.sin(t*2)*1.4),open:10+Math.round(Math.cos(t)*4),h:-20+Math.round(Math.sin(t)*2),
      x:34+Math.round(Math.cos(t)),tail:rest.map((a,j)=>a+Math.round(Math.sin(t-j*.5)*(1.5+j*.5)))};
  };
  const tell={ev:'tell',pt:'tip'};
  const snap={...close,x:51,open:6,tail:coil};
  const flinch=rest.map((a,j)=>a-3-j*4);
  const whip=[between(rest,plunge,.2),between(rest,plunge,.67)],drive=[between(rest,plunge,.55),plunge];
  return {
    idle:cycle(Array.from({length:8},(_,i)=>f(6,breathe(i*Math.PI/4)))),
    walk:cycle(Array.from({length:16},(_,step)=>f(1,scuttle(step)))),
    claw:clip(f(6,{open:16,x:31,h:-19,bx:-1}),f(6,{open:24,x:28,h:-21,bx:-3,y:1,tail:between(rest,coil,.5)}),
      f(16,{x:28,h:-24,open:31,bx:-5,y:2,tail:coil,flash:true,still:1},tell),
      f(3,{x:45,h:-26,open:20,bx:3,tail:coil,shut:31},{ev:'snap'}),
      f(4,{...snap,bx:5,shut:20},{hit:[44,-42,53,32]}),f(7,{...snap,open:0,bx:3})),
    sting:clip(f(8,{...close,tail:coil,bx:-2}),f(8,{...close,tail:between(coil,rest,.6),charge:4,bx:-2,y:1,still:1},tell),
      f(12,{...close,tail:rest,charge:8,bx:-3,y:2}),f(2,{...close,tail:between(rest,plunge,.33),charge:8}),
      f(2,{...close,tail:between(rest,plunge,.67),charge:8,smear:whip}),
      f(4,{...close,tail:plunge,smear:drive,charge:8},{hit:[65,-46,15,19]}),
      f(5,{...close,open:14,tail:between(rest,plunge,.82)}),
      f(6,{x:43,h:-22,open:19,tail:between(rest,plunge,.36)})),
    shoot:clip(f(6,{tail:coil,charge:2}),f(6,{tail:between(coil,aim,.35),charge:4,bx:-1}),
      f(8,{tail:between(coil,aim,.7),charge:6,bx:-2,y:1,still:1},tell),f(14,{tail:aim,charge:8,bx:-3,y:2,x:31,h:-17}),
      f(3,{tail:aim,charge:9,open:15,bx:-6,y:1,still:1},{ev:'venom',pt:'tip'}),
      f(4,{tail:between(rest,aim,.74),open:14,bx:-4}),f(6,{tail:between(rest,aim,.4),bx:-1})),
    recover:clip(f(6,{x:35,h:-19,open:12}),f(10,{})),
    hurt:clip(f(4,{tail:flinch,x:23,h:-28,open:24,y:3,bx:-6}),f(5,{open:14,y:2,bx:-3,x:29,h:-23,tail:between(flinch,rest,.6)}),f(5,{})),
    death:clip(f(6,{tail:flinch,x:25,h:-30,open:26,bx:-5,y:-2}),f(5,{y:5,dead:.35,bx:-2,open:18,tail:between(rest,folded,.25)}),
      f(5,{dead:.65,y:9,tail:between(rest,folded,.55)}),f(4,{y:13,dead:1,h:-14,open:0,tail:folded}),
      f(5,{y:10,dead:.8,h:-16,open:0,tail:between(rest,folded,.87)}),f(27,{y:13,dead:1,h:-14,open:0,tail:folded})),
  };
}
export function bake(){
  const b=bakeFamily('is',{ironsting:{anims:clips,draw:p=>render(p)}},new Atlas(2048),{
    shots:{venom:angles(16,(L,q,u)=>{
      const {fill,line}=pen(L,q,u);
      fill(V[2],[-14,-2],[-5,-3],[0,-5],[5,-2],[6,1],[2,5],[-4,4],[-10,5],[-6,1]);
      fill(V[4],[-10,-1],[0,-4],[4,-1],[2,2],[-2,3]);
      line(V[5],-3,-2,1,-3);
      line(I[3],1,-3,3,-1);
      line(V[3],-12,4,-10,3);
    },34)},
  });
  const F=render(close,true);
  b.atlas.add('clasp',F.img,{ox:F.ox,oy:F.oy});
  const hit=render({...close,tail:plunge,charge:8,smear:[between(rest,plunge,.55),plunge]},true);
  b.atlas.add('pierce',hit.img,{ox:hit.ox,oy:hit.oy});
  return b;
}

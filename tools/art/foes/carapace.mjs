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
function tail(part,p,barbOnly=false){
  const a=p.tail||rest;
  let q=[-38,-33+p.y];
  for(let j=0;j<8;j++){
    const u=vec(a[j]),w=j<2?10:j<5?9:7;
    if(!barbOnly)part(q,(L,o)=>{
      const {fill,line}=lit(L,o,u);
      fill(S[1],[-3,3],[1,-6],[10,-w],[16,-6],[21,-4],[21,4],[13,w],[4,w-1]);
      fill(S[3],[0,1],[3,-4],[12,-6],[17,-3],[15,4],[7,w-2]);
      fill(T[3],[1,3],[6,0],[14,1],[16,5],[12,w],[4,w-1]);
      fill(T[4],[4,w-2],[11,3],[17,4],[12,w-1]);
      line(S[6],4,w-1,12,w-1);
      line(T[1],4,2,11,-3);
      fill(G[2],[15,-4],[22,-4],[23,2],[17,4]);
      line(G[4],17,2,21,2);
      line(G[3],16,-5,17,4);
      line(G[5],17,5,13,w);
      line(G[2],1,-3,2,4);
      line(G[5],2,4,5,w-2);
      if(j%2===0){
        fill(G[3],[3,w-1],[8,w+6],[9,w+2],[14,w-1]);
        line(I[2],5,w,8,w+6);
      }
      const charge=(p.charge??0)>j;
      line(charge?V[5]:V[3],6,0,10,-2);
      line(charge?V[4]:V[2],10,-1,13,-1);
    });
    q=add(q,u,20);
  }
  const u=vec(a[8]);
  part(q,(L,o)=>{
    const {fill,line}=lit(L,o,u);
    fill(G[2],[-4,3],[0,-7],[7,-9],[15,-4],[17,4],[10,8],[1,7]);
    fill(G[4],[-2,4],[3,0],[12,2],[13,6],[3,8]);
    line(G[6],2,7,9,7);
    fill(INK,[1,0],[6,-7],[14,-3],[11,3],[6,5]);
    fill(V[p.charge?4:3],[3,0],[6,-5],[12,-3],[10,2],[6,3]);
    line(V[5],5,1,9,2);
    fill(I[1],[12,5],[15,-4],[21,-3],[28,0],[18,1]);
    line(I[3],13,4,20,0);
    line(p.charge?V[5]:I[2],20,0,28,0);
    if(p.charge>=8){
      line(V[4],25,-2,25,3);
      line(V[5],22,0,29,0);
    }
    if(p.smear){
      fill(V[3],[10,5],[24,4],[28,0],[-14,15]);
      line(V[5],-6,13,27,1);
      line(V[4],15,1,28,0);
      line(V[5],18,0,27,-1);
    }
  });
  return add(q,u,28).map(Math.round);
}
function limb(L,a,b,w,far){
  const n=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const {fill,line}=lit(L,a,unit(a,b)),k=far?1:0;
  fill(S[1],[-2,1],[3,-w],[n-2,-w+2],[n+2,0],[n-3,w-1],[4,w]);
  fill(T[3-k],[1,1],[5,-2],[n-3,0],[n-4,w-1],[4,w]);
  line(S[5-k],4,w,n*.7,w-1);
  line(G[3-k],n-5,-w+2,n-5,w-1);
  line(G[5-k],n-5,1,n-5,w-1);
  line(S[2],6,-2,n-8,-1);
}
function legs(part,p,far){
  for(let j=0;j<4;j++){
    const t=(p.step+j*5+(far?8:0))%16;
    const x=-29+j*17+(far?7:0),s=j<2?-1:1;
    const h=p.dead?0:Math.max(0,-Math.sin(t*Math.PI/8))*6;
    const z=Math.abs(8-t)-4;
    const knee=[x+s*(12+p.dead*6)+z*.4,-29-h*.5+p.dead*17+p.y*.25];
    const ankle=[x+s*20+z,-10-h+p.dead*5];
    part([x,-21+p.y],(L,q)=>{
      const k=add(q,[knee[0]-x,knee[1]+21-p.y]),a=add(q,[ankle[0]-x,ankle[1]+21-p.y]);
      limb(L,q,k,5,far);
      limb(L,k,a,4,far);
      const {fill,line}=pen(L,a,[s,0],[0,1]),d=far?1:0;
      const y=9-p.dead*5;
      fill(S[2],[-3,0],[2,-3],[3,4],[-3,y]);
      line(I[2-d],2,0,-3,y);
      line(G[4-d],-2,1,2,2);
      const cap=pen(L,k,[s,0],[0,1]);
      cap.fill(S[3-d],[-5,-2],[0,-7],[9,-8],[5,0],[2,5],[-3,3]);
      cap.line(G[5-d],-1,-6,8,-8);
      cap.line(T[4-d],-3,-2,2,1);
    });
  }
}
function shell(part,p){
  part([0,-34+p.y],(L,q)=>{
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
  part([17,-42+p.y],(L,q)=>{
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
  const sh=[far?23:13,-24+p.y];
  const el=ikp(sh,wrist,25,23,far?-1:1).mid;
  el[1]=Math.min(-9,el[1]);
  part(sh,(L,q)=>{
    const k=add(q,[el[0]-sh[0],el[1]-sh[1]]);
    limb(L,q,k,6,far);
    limb(L,k,add(q,[wrist[0]-sh[0],wrist[1]-sh[1]]),5,far);
  });
  const d=far?1:0;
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
  const part=(q,fn)=>F.part(L=>fn(L,F.P(q)),{sep:INK});
  const body={x:34,h:-20,open:9,y:0,step:0,dead:0,...p};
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
  const tell={ev:'tell',pt:'tip'};
  const snap={...close,x:51,open:6,tail:coil};
  return {
    idle:cycle(Array.from({length:8},(_,i)=>f(6,breathe(i*Math.PI/4)))),
    walk:cycle(Array.from({length:16},(_,step)=>f(1,{...breathe(step*Math.PI/8),step}))),
    claw:clip(f(6,{open:16,x:31,h:-19}),f(6,{open:24,x:30,h:-18,tail:between(rest,coil,.5)}),
      f(16,{x:33,h:-19,open:27,tail:coil,flash:true},tell),
      f(3,{x:45,h:-26,open:20,tail:coil},{ev:'snap'}),
      f(4,snap,{hit:[44,-42,53,32]}),f(7,{...snap,open:0})),
    sting:clip(f(8,{...close,tail:coil}),f(8,{...close,tail:between(coil,rest,.6),charge:4},tell),
      f(12,{...close,tail:rest,charge:8}),f(2,{...close,tail:between(rest,plunge,.33),charge:8}),
      f(2,{...close,tail:between(rest,plunge,.67),charge:8,smear:true}),
      f(4,{...close,tail:plunge,smear:true,charge:8},{hit:[65,-46,15,19]}),
      f(5,{...close,open:14,tail:between(rest,plunge,.82)}),
      f(6,{x:43,h:-22,open:19,tail:between(rest,plunge,.36)})),
    shoot:clip(f(6,{tail:coil,charge:2}),f(6,{tail:between(coil,aim,.35),charge:4}),
      f(8,{tail:between(coil,aim,.7),charge:6},tell),f(14,{tail:aim,charge:8}),
      f(3,{tail:aim,charge:9,open:15},{ev:'venom',pt:'tip'}),
      f(4,{tail:between(rest,aim,.74),open:14}),f(6,{tail:between(rest,aim,.4)})),
    recover:clip(f(6,{x:35,h:-19,open:12}),f(10,{})),
    hurt:clip(f(4,{tail:coil,x:26,open:20,y:3}),f(5,{open:14,y:2}),f(5,{})),
    death:clip(f(6,{tail:coil,x:28,h:-24,open:18}),f(5,{y:5,dead:.35,tail:between(rest,folded,.25)}),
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
  const hit=render({...close,tail:plunge,charge:8,smear:true},true);
  b.atlas.add('pierce',hit.img,{ox:hit.ox,oy:hit.oy});
  return b;
}

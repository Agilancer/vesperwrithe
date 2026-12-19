// Moonfang. The haunch folds at the stifle then reverses at the hock.
// Feet and paw targets are in stage pixels. The spine carries the throat,
// head and shoulder girdle; the tail follows the pelvis with a phase lag.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B } from '../palette.mjs';
import { Frame,FG,INK,add,unit,perp,ikp,f,bakeFamily,angles } from './_garrison.mjs';

const G=FG.brass,S=FG.steel,I=B.tusk;
const breeds={
  gorehide:{fur:[B.vamp[1],B.vamp[2],B.vamp[3],B.vamp[3],B.vamp[4],B.vamp[5]],bib:B.boar,eye:B.ember,trim:G,bulk:2,crest:'chain'},
  rimehowl:{fur:[S[0],S[2],S[4],S[5],I[2],I[3]],bib:FG.frost,eye:FG.oath,trim:S,bulk:0,crest:'ice'},
  duskrend:{fur:B.feather.slice(1),bib:FG.witch,eye:FG.starfire,trim:FG.burnish,bulk:-1,crest:'veil'},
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
// One limb segment in its own frame: +y is the back (or under) side of the bone, where the muscle bellies and
// the fur hangs. The lit side is whichever faces up and left on the stage.
function limb(L,a,z,w0,w1,r,d=0,o={}){
  const u=unit(a,z),v=perp(u),n=Math.hypot(z[0]-a[0],z[1]-a[1]);
  const {fill,line}=pen(L,a,u,v);
  const s=v[1]+.62*v[0]>0?-1:1,m=n*(o.at??.35),bk=o.back||0,fr=o.front||0;
  const E=(g,x,k=1)=>{
    const w=g>0?[w0,w0+bk,w1]:[w0,w0+fr,w1];
    return g*k*(x<m?mix(w[0],w[1],x/m):mix(w[1],w[2],(x-m)/(n-m||1)));
  };
  const T=k=>Math.max(0,Math.min(r.length-1,k-d));
  fill(r[T(2)],[-2,0],[0,E(-1,0)],[m,E(-1,m)],[n,E(-1,n)],[n+2,0],[n,E(1,n)],[m,E(1,m)],[0,E(1,0)]);
  fill(r[T(1)],[0,E(-s,0)],[m,E(-s,m)],[n,E(-s,n)],[n,E(-s,n,.3)],[m,E(-s,m,.45)],[0,E(-s,0,.4)]);
  fill(r[T(3)],[1,E(s,1,.95)],[m,E(s,m,.95)],[n-1,E(s,n-1,.9)],[n-2,E(s,n,.2)],[m,E(s,m,.2)],[1,E(s,1,.3)]);
  fill(r[T(4)],[2,E(s,2,.9)],[m,E(s,m,.9)],[m+n*.2,E(s,m+n*.2,.85)],[m,E(s,m,.55)],[3,E(s,3,.6)]);
  if(!d)line(r[5],2,E(s,2,.9),m,E(s,m,.9));
  for(const x of o.tuft||[]){
    const y=E(1,x)-1,c=s>0?3:1;
    fill(r[T(2)],[x-3,y],[x+7,y+5],[x+6,E(1,x+6)-1]);
    fill(r[T(c)],[x-1,y],[x+6,y+4],[x+3,y]);
  }
}
function head(part,b,q,p){
  const {fur:r,bib:h,eye:e}=b;
  const tilt=p.tilt??(p.up?-58:0),u=vec(tilt),a=p.ear||0,j=p.jaw||0;
  part(q,(L,t)=>{
    const {fill,line,at}=pen(L,t,u);
    const dot=(c,x,y)=>{const [X,Y]=at(x,y);L.px(Math.round(X),Math.round(Y),c);};
    const jy=x=>3+j*(x+2)/21;
    // The far ear, then the open mouth and the lower jaw swinging on its hinge.
    fill(r[1],[-2,-7],[-1-a,-17+a*.6],[3,-8]);
    line(r[2],-1-a,-16+a*.6,2,-9);
    if(j>1){
      fill(B.vamp[0],[0,3],[19,3],[19,jy(19)+1],[0,jy(0)+1]);
      if(j>3){fill(B.vamp[3],[3,jy(3)-1],[14,jy(14)-2],[16,jy(16)],[4,jy(4)+1]);line(B.vamp[4],5,jy(5)-1,13,jy(13)-2);}
    }
    fill(h[1],[-4,3],[0,jy(0)],[18,jy(18)+1],[20,jy(20)+2],[18,jy(18)+5],[7,jy(7)+5],[-3,8]);
    fill(h[3],[1,jy(1)+2],[17,jy(17)+2],[17,jy(17)+4],[7,jy(7)+4]);
    line(h[4],9,jy(9)+2,16,jy(16)+2);
    const tusk=b.crest==='chain'?4:3;
    line(I[3],17,jy(17)+1,17,jy(17)-tusk+1);line(I[2],16,jy(16)+1,16,jy(16)-1);
    line(I[3],12,jy(12),12,jy(12)-1);dot(I[2],8,jy(8));
    if(b.crest==='ice'){
      fill(FG.frost[3],[9,jy(9)+5],[10,jy(10)+10],[13,jy(13)+5]);
      fill(FG.frost[4],[13,jy(13)+5],[15,jy(15)+8],[17,jy(17)+5]);
    }
    // Skull and muzzle: lit crown and bridge, a dark cheek under the brow.
    fill(r[2],[-9,-1],[-8,-6],[-3,-9],[3,-8],[6,-5],[19,-3],[21,-1],[21,2],[19,4],[5,4],[-1,7],[-8,5]);
    fill(r[3],[-8,-5],[-3,-8],[3,-7],[6,-4],[19,-2],[20,0],[8,1],[1,2],[-7,1]);
    fill(r[4],[-7,-6],[-3,-8],[3,-7],[5,-5],[0,-5],[-5,-3]);
    line(r[4],7,-4,18,-2);line(r[4],7,-3,14,-2);
    line(r[5],-4,-9,2,-8);line(r[5],9,-4,16,-3);
    fill(r[1],[-8,3],[2,3],[5,4],[-1,7],[-8,5]);
    // Cheek ruff: three locks swept back from the jaw's corner.
    fill(r[2],[-1,2],[-12,5],[-7,6],[-13,10],[-5,9],[-8,13],[2,7]);
    fill(r[3],[-1,2],[-11,5],[-5,5]);
    line(r[4],-10,5,-2,3);line(r[3],-11,9,-3,6);
    // Lip, fangs, nose.
    line(INK,6,4,19,4);
    line(B.vamp[2],7,3,12,3);
    line(I[3],17,4,17,6+(j>2?1:0));line(I[3],18,4,18,5);
    line(I[3],14,4,14,5);line(I[2],11,4,11,5);dot(I[2],8,4);
    fill(INK,[19,-3],[22,-2],[22,1],[20,1]);
    dot(r[4],20,-2);
    // Eye: a hot slit in an ink socket under a heavy brow.
    fill(INK,[1,-6],[7,-4],[7,-2],[2,-3]);
    dot(e[4],4,-4);dot(e[5]??e[4],5,-4);dot(e[3],3,-4);dot(e[2],5,-3);
    line(r[5],0,-7,6,-5);
    // The near ear, laid back by `ear`.
    fill(r[2],[-8,-5],[-9-a*1.6,-19+a],[-1,-8]);
    fill(r[4],[-7,-7],[-9-a*1.6,-18+a],[-5,-9]);
    fill(h[2],[-5,-8],[-8-a*1.4,-15+a],[-2,-8]);
    line(r[5],-8,-7,-9-a*1.6,-18+a);
    if(b.crest==='chain'){
      // A torn ear and an old scar across the muzzle.
      fill(0,[-6,-12],[-4-a,-15+a],[-3,-10]);
      line(B.pink[3],9,-3,12,2);dot(B.pink[4],10,-1);
      line(G[5],-8,-10,-7,-12);
    }else if(b.crest==='ice'){
      fill(S[3],[-6,-6],[-17,-18-a],[-9,-9],[-13,-6],[-7,-3]);
      line(FG.frost[5],-16,-17-a,-7,-7);line(FG.frost[3],-12,-7,-8,-4);
      fill(S[4],[1,-8],[0,-14],[4,-8]);line(FG.frost[5],0,-13,2,-9);
    }else{
      // A swept plume and a steel half-mask over the brow and bridge.
      fill(r[3],[-8,-6],[-22,-9-a],[-15,-4],[-20,-2],[-8,0]);
      line(r[5],-21,-9-a,-9,-6);line(e[2],-18,-3,-10,-1);
      fill(S[3],[-1,-8],[6,-6],[17,-3],[17,-1],[8,-2],[7,-1],[1,-3]);
      line(S[5],0,-8,6,-6);line(S[5],7,-5,16,-3);
      fill(INK,[2,-5],[6,-4],[6,-3],[3,-4]);
      dot(e[5],4,-4);dot(e[4],5,-4);dot(e[5],3,-5);
      line(S[2],9,-2,16,-1);
    }
    if(p.glint){
      line(e[3],0,-4,10,-4);
      line(e[4],4,-7,4,-1);
      dot(e[5]??e[4],4,-4);
    }
  });
}
function cuff(L,a,z,b,d){
  const q=mid(a,z,.72),u=unit(a,z),{fill,line}=pen(L,q,u);
  const g=b.trim,w=5+b.bulk*.5;
  fill(g[1],[-3,-w],[3,-w],[4,0],[3,w],[-3,w],[-4,0]);
  line(g[4-d],-2,-w,-2,w);
  line(g[3-d],1,-w,1,w);
  line(g[6-d],-2,-2,-2,1);
  if(b.crest==='chain'){
    const e=add(q,u,-1),y=e[1]+w;
    for(let i=0;i<3;i++){
      L.line(e[0]+(i&1),y+i*3,e[0]+(i&1),y+i*3+2,S[5-d]);
      L.px(Math.round(e[0])+1-(i&1),Math.round(y+i*3+1),S[3-d]);
    }
  }
}
function leg(part,b,p,far){
  const toe=far?p.ff:p.fn,r=b.fur,d=far?1:0;
  const hip=add(p.hip,[far?4:-4,0]);
  const heel=add(toe,[-8,-12+p.fold*5]);
  const joint=ikp(hip,heel,19,17,-1);
  part(hip,(L,q)=>{
    const at=v=>add(q,[Math.round(v[0]-hip[0]),Math.round(v[1]-hip[1])]);
    const k=at(joint.mid),h=at(heel),t=at(toe),up=toe[1]<-2;
    // Haunch, gaskin and the long hock of a beast that walks on its toes.
    limb(L,h,add(t,[-1,-3]),3,3,r,d);
    limb(L,k,h,5,3,r,d,{back:2,at:.3,tuft:[9]});
    limb(L,q,k,9+b.bulk*.7,5,r,d,{back:3+b.bulk*.4,front:1,at:.4,tuft:[5]});
    const {fill,line}=pen(L,h);
    fill(r[2-d],[-4,-2],[-1,-4],[2,0],[-2,3]);
    line(r[4-d],-3,-2,-1,-3);
    const foot=pen(L,t),s=up?2:0;
    foot.fill(r[2-d],[-5,0],[-4,-4],[1,-6],[6,-4],[9,-1+s],[9,0+s],[3,0+s*.5]);
    foot.fill(r[3-d],[-3,-4],[1,-5],[5,-3],[1,-2]);
    foot.line(r[4-d],-2,-5,2,-5);
    foot.line(INK,3,-2,3,-1+s*.5);foot.line(INK,6,-2,6,-1+s);
    for(const x of [2,5,8])foot.line(I[3-d],x+1,-1+s*x/8,x+3,s*x/8);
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
function veil(part,b,p){
  if(b.crest!=='veil')return;
  part(p.c,(L,q)=>{
    const {fill,line}=pen(L,q);
    for(const s of [0,1]){
      const y=p.sash+10*s;
      fill(FG.witch[2],[-2,-9],[-25,y-6],[-39,y-3],[-55,y-11],[-46,y],[-54,y+2],[-35,y+4],[-19,y],[-5,2]);
      fill(FG.witch[3],[-4,-7],[-25,y-5],[-38,y-2],[-46,y-5],[-36,y+1],[-20,y-2]);
      line(FG.starfire[2],-47,y-2,-35,y+2);
      line(FG.witch[5],-34,y-2,-19,y-4);
    }
  });
}
// The trunk is drawn along the spine from the pelvis to the withers: -y is the back, +y the belly.
function trunk(part,b,p){
  const {fur:r,bib:h,trim:g}=b;
  part(p.hip,(L,q)=>{
    const c=add(q,[Math.round(p.c[0]-p.hip[0]),Math.round(p.c[1]-p.hip[1])]);
    const u=unit(q,c),n=Math.hypot(c[0]-q[0],c[1]-q[1]),k=1+b.bulk*.07;
    const P=pen(L,q,u);
    const fill=(col,...pts)=>P.fill(col,...pts.map(([x,y])=>[x,y*k]));
    const line=(col,x,y,a,z)=>P.line(col,x,y*k,a,z*k);
    // Back fur first, so the body overlaps its roots: ragged hackles, ice spines, or a sleek ridge.
    const rows=b.crest==='chain'?[[n+6,11],[n-2,13],[n-10,10],[n-18,8],[n-25,6]]
      :b.crest==='ice'?[[n+5,17],[n-4,20],[n-13,15],[n-21,11]]
      :[[n+4,7],[n-5,8],[n-14,6]];
    for(const [x,l] of rows){
      const y=-9-(x>n-12?3:0);
      if(b.crest==='ice'){
        fill(S[3],[x+4,y+2],[x-l*.55,y-l],[x-5,y+2]);
        fill(S[5],[x+3,y+1],[x-l*.55,y-l],[x-1,y+1]);
        line(FG.frost[5],x+3,y,x-l*.55,y-l);
        line(FG.frost[3],x-4,y+1,x-l*.4,y-l*.55);
      }else{
        fill(r[2],[x+5,y+2],[x-l*.8,y-l*.75],[x-6,y+3]);
        fill(r[4],[x+4,y+1],[x-l*.8,y-l*.75],[x-1,y+1]);
        line(r[5],x+4,y,x-l*.8,y-l*.75);
      }
    }
    fill(r[2],[-8,-2],[-5,-8],[5,-9],[n-8,-11],[n,-14],[n+8,-12],[n+13,-4],[n+12,5],[n+5,13],[n-5,12],[n-13,6],[-2,8],[-8,4]);
    fill(r[3],[-5,-7],[5,-8],[n-8,-10],[n,-13],[n+8,-11],[n+11,-5],[n+3,-2],[n-8,-1],[2,-2]);
    fill(r[4],[n-10,-10],[n,-13],[n+7,-11],[n+9,-7],[n+2,-6],[n-7,-4]);
    fill(r[4],[-3,-7],[5,-8],[n-12,-9],[n-13,-6],[3,-5]);
    line(r[5],n-7,-11,n+5,-12);line(r[5],0,-8,n-14,-9);
    // The flank: the shadow under the ribs, tucked up to the loin.
    fill(r[1],[-3,8],[n-13,6],[n-5,12],[n-4,7],[n-12,2],[-2,3]);
    line(r[2],n-16,4,n-6,9);
    line(r[1],n-11,0,n-8,5);line(r[1],n-15,-1,n-12,3);line(r[3],n-10,0,n-7,5);
    // The bib down the breast, in locks.
    fill(h[2],[n-4,4],[n+3,1],[n+12,-2],[n+12,5],[n+6,13],[n+2,10],[n-1,14],[n-3,9],[n-7,11]);
    fill(h[3],[n,3],[n+11,-1],[n+11,4],[n+6,10],[n+4,6],[n,9]);
    fill(h[4],[n+4,1],[n+10,0],[n+9,3],[n+5,5]);
    line(h[1],n+1,6,n+1,11);line(h[1],n+5,7,n+6,11);
    // A ragged hide belt at the loin.
    const belt=pen(L,q);
    belt.fill(h[1],[-9,-6],[9,-5],[8,5],[5,11],[2,6],[-2,13],[-6,6],[-11,9]);
    belt.line(h[3],-7,-2,-5,5);belt.line(h[3],-1,0,-1,9);belt.line(h[2],4,0,5,8);
    belt.line(g[4],-9,-6,8,-4);belt.line(g[2],-9,-4,8,-2);
    belt.line(g[5],0,-5,3,-4);
  });
}
function arm(part,b,p,far){
  const [x,y,angle]=far?p.a:p.n;
  const sh=add(p.c,far?[8,0]:[-7,-1]),r=b.fur,d=far?1:0;
  const {mid:k,end:hand}=ikp(sh,[x,y],19,20,far?.84:1);
  part(sh,(L,q)=>{
    const map=a=>add(q,[Math.round(a[0]-sh[0]),Math.round(a[1]-sh[1])]);
    const el=map(k),w=map(hand),bw=b.bulk*.6;
    limb(L,el,w,6+bw,4,r,d,{back:2,at:.3,tuft:[3,9]});
    limb(L,q,el,8+bw,6+bw,r,d,{back:2,front:1,at:.35,tuft:[10]});
    if(!far){
      // The shoulder cap rides over the arm's root.
      const s=pen(L,q);
      s.fill(r[3],[-8,-2],[-5,-8],[3,-9],[8,-3],[6,4],[-4,5]);
      s.fill(r[4],[-6,-3],[-4,-7],[3,-8],[5,-4],[-1,-2]);
      s.line(r[5],-4,-8,2,-9);
      s.line(r[2],-5,4,5,4);
    }
    cuff(L,el,w,b,d);
    const u=vec(angle),{fill,line}=pen(L,w,u);
    fill(r[2-d],[-3,-1],[0,-6],[7,-6],[10,-2],[9,4],[4,6],[-1,5]);
    fill(r[3-d],[0,-5],[6,-5],[8,-2],[1,0]);
    line(r[4-d],1,-5,6,-5);
    if(b.crest==='veil'){line(S[4],0,-6,6,-6);line(S[5],6,-5,8,-3);}
    const bone=b.crest==='ice'?FG.frost:I,hi=bone===I?3:5,lo=bone===I?1:3;
    const len=b.crest==='veil'?16:14;
    for(let j=-1;j<=1;j++){
      const l=len-Math.abs(j)*2,y=j*4-1;
      // A knuckled finger, then a hooked claw two pixels deep at its root.
      fill(r[2-d],[6,y-1],[10,y-2],[10,y+1],[6,y+2]);
      line(r[4-d],6,y-1,9,y-2);
      fill(bone[hi-1-d],[9,y-2],[l-2,y-2],[l+1,y+2],[l-2,y],[9,y+1]);
      line(bone[hi-d],9,y-2,l-2,y-2);
      line(bone[hi-d],l-2,y-1,l+1,y+2);
    }
    fill(bone[lo+1],[2,5],[6,9],[9,8],[5,5]);
    line(bone[hi-d],6,9,9,8);
  });
  return add(hand,vec(angle),14);
}
function collar(part,b,q,p){
  const hd=p.head,r=b.fur,h=b.bib,g=b.trim;
  part(q,(L,t)=>{
    const {fill,line}=pen(L,t),[x,y]=hd.map(Math.round);
    // The neck: a thick wedge from the withers to the skull, bib under the throat, hackles up the nape.
    fill(r[2],[-9,-7],[x-9,y-6],[x-3,y-8],[x,y+7],[11,7],[2,10],[-6,3]);
    fill(r[3],[-8,-7],[x-8,y-5],[x-3,y-6],[x-4,y],[-2,-1]);
    fill(r[4],[-6,-8],[x-8,y-6],[x-5,y-6],[-1,-5]);
    fill(h[2],[3,6],[x-2,y+3],[x+1,y+7],[11,8],[6,11]);
    fill(h[3],[6,6],[x-1,y+5],[x,y+7],[9,8]);
    const nape=b.crest==='ice'?[]:b.crest==='chain'?[[.2,10],[.55,11],[.9,8]]:[[.3,6],[.75,6]];
    for(const [f,l] of nape){
      const X=mix(-8,x-9,f),Y=mix(-8,y-6,f);
      fill(r[2],[X+5,Y+2],[X-l*.9,Y-l*.5],[X-4,Y+4]);
      fill(r[4],[X+4,Y+1],[X-l*.9,Y-l*.5],[X,Y+1]);
      line(r[5],X+4,Y,X-l*.9,Y-l*.5);
    }
    if(b.crest==='ice'){
      for(const [f,l] of [[.25,15],[.7,12]]){
        const X=mix(-8,x-9,f),Y=mix(-8,y-6,f);
        fill(S[3],[X+4,Y+2],[X-l*.6,Y-l],[X-4,Y+3]);
        fill(S[5],[X+3,Y+1],[X-l*.6,Y-l],[X,Y+1]);
        line(FG.frost[5],X+3,Y,X-l*.6,Y-l);
      }
    }
    if(b.crest==='chain'){
      // An iron collar, and the broken chain that swings from it.
      fill(g[1],[-4,-7],[2,-9],[11,6],[5,9]);
      for(let i=0;i<4;i++){
        line(g[4],i*3-3,i*4-7,i*3+1,i*4-9);
        line(g[6],i*3-2,i*4-6,i*3+1,i*4-7);
      }
      for(let j=0;j<5;j++){
        const X=8+(j%2)+Math.round(p.sash*j*.14),Y=8+j*4;
        line(g[5],X,Y,X-1,Y+3);line(g[3],X+2,Y,X+2,Y+3);line(g[4],X,Y+3,X+2,Y+3);
      }
    }else{
      line(g[4],-3,-6,7,7);line(g[5],-3,-7,1,-2);
      fill(b.eye[2],[7,5],[11,9],[8,15],[5,9]);
      line(b.eye[4],7,8,8,12);
      L.px(t[0]+7,t[1]+7,b.eye[5]??b.eye[4]);
    }
  });
}
// Curved parallel claw trails. Each ends at the solved paw, even if the
// animator asked for a reach outside the joint's physical range.
function sweep(L,from,via,end,r){
  // Three claw trails: each a hard-edged ribbon that swells then thins toward the paw, hot on its leading edge.
  const at=t=>mid(mid(from,via,t),mid(via,end,t),t),N=28;
  for(let j=-1;j<=1;j++){
    const lag=j*.05,row=[];
    for(let i=0;i<=N;i++){
      const t=Math.min(1,Math.max(0,i/N*(1-Math.abs(lag))+Math.max(0,lag))),q=at(t),z=at(Math.min(1,t+.03)),o=at(Math.max(0,t-.03));
      const n=perp(unit(o,z)),w=i<5?.5:Math.min(3.4-Math.abs(j)*.6,(i-3)*.5,(N-i)*.9+.6);
      row.push([add(q,n,j*6-w),add(q,n,j*6+w),add(q,n,j*6-w*.2),add(q,n,j*6-w+1)]);
    }
    for(let i=1;i<=N;i++){
      const a=row[i-1],b=row[i];
      L.poly([a[0],b[0],b[1],a[1]],r[i<9?1:2]);
      if(i>8)L.poly([a[0],b[0],b[2],a[2]],r[i<16?3:4]);
      if(i>17)L.line(...a[0],...b[0],r[5]??r[4]);
      if(i<6)L.line(...a[0],...b[0],r[1]);
    }
  }
}
function render(b,p){
  const F=new Frame(204,152,98,132);
  const part=(q,fn)=>F.part(L=>fn(L,F.P(q).map(Math.round)),{sep:INK});
  brush(part,b,p);
  veil(part,b,p);
  leg(part,b,p,true);
  const a=arm(part,b,p,true);
  trunk(part,b,p);
  leg(part,b,p,false);
  collar(part,b,p.c,p);
  const n=arm(part,b,p,false);
  const h=add(p.c,p.head);
  // A thrown-back head turns about the nape: keep its eye where the tell's glint is struck.
  head(part,b,p.up?add(h,[5,1]):h,p);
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
const base={hip:[-7,-36],c:[5,-59],head:[14,-7],n:[17,-32,32],a:[34,-39,26],
  fn:[-16,0],ff:[16,0],fold:0,jaw:1,tail,sash:4};
const pose=(n,p={},o)=>f(n,{...base,...p},o);
const clip=(...frames)=>({frames});
const loop=frames=>({frames,loop:true});
const tell={ev:'tell',pt:'eye'};
const cut=hit=>({ev:'cut',hit});
const low={hip:[-9,-23],c:[9,-40],n:[9,-12,28],a:[34,-16,18],fold:.8,head:[14,-5],jaw:3,tilt:6,ear:2,tail:[175,179,185,190]};
const rear={hip:[-9,-34],c:[-12,-60],n:[-40,-73,-98],a:[19,-51,15],jaw:6,ear:3,tilt:-14,sash:-6,tail:[157,157,181,204]};
const swipe={c:[16,-52],hip:[-2,-33],n:[47,-40,2],a:[20,-23,55],arc:[[1,-90],[63,-93]],sash:-10,jaw:7,tilt:12,ear:5,tail:[150,160,176,196]};
const rush={...swipe,fn:[-30,-9],ff:[7,-7],speed:true};
const after={c:[15,-49],hip:[-3,-32],n:[38,-22,28],a:[16,-28,100],jaw:5,sash:-7,tilt:16,ear:2,tail:[172,190,212,232]};
const up={...rear,c:[-6,-65],hip:[-5,-40],up:true,tilt:-58,head:[8,-9],n:[-29,-35,114],a:[28,-56,12],tail:[140,157,166,189]};
const hurt={c:[-12,-54],head:[11,-10],n:[-31,-31,130],a:[15,-34,45],jaw:7,ear:6,sash:-5,tilt:-30,tail:[205,222,236,244]};
const flinch={bc:[-12,-54],bhip:[-7,-36],c:[-15,-50],hip:[-9,-33],head:[9,-12],n:[-34,-44,150],a:[10,-52,-60],jaw:9,ear:7,sash:-12,tilt:-44,fn:[-19,0],ff:[13,0],tail:[214,236,250,256]};
const pile={c:[12,-14],hip:[-11,-13],head:[15,2],n:[25,-9,0],a:[38,-9,-4],fold:1,ear:6,tilt:14,
  fn:[-23,0],ff:[-3,0],jaw:4,tail:[168,176,186,192],sash:-3};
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
      n:paw(-1),a:paw(1),head:[14+Math.round(Math.sin(a)*1.5),-7-Math.round(y*.5)],sash:-8+y*2+Math.round(Math.sin(a)*3),
      tilt:(run?8:3)+Math.round(Math.sin(2*a-.9)*(run?5:4)),ear:(run?3:0)+Math.max(0,Math.round(Math.sin(2*a-1.8)*2)),jaw:run?4:1+(Math.sin(a)>.5?1:0),
      tail:tail.map((v,j)=>v+(run?14:0)+Math.round(Math.sin(a-j*.65)*8))});
  }));
}
function clips(b){
  const idle=loop([0,1,2,1,0,-1,-2,-1].map((y,i)=>pose(5,{
    c:[5,-59+y],head:[14,-7-Math.round(y*.5)],jaw:i>3?2:1,ear:i===6?3:i===5?1:0,tilt:[0,1,3,2,0,-2,-4,-2][i],
    n:[17+y,-32+y,32+y*2],a:[34,-39-y,26-y],sash:4+y,
    tail:tail.map((v,j)=>v+Math.round(Math.sin(i*.785-j*.65)*9))})));
  const wind=pose(16,{...rear,glint:true},tell);
  const cross=pose(4,swipe,cut([8,-71,55,43]));
  const slam=pose(6,{...low,c:[14,-39],n:[39,-14,23],arc:[[6,-90],[68,-71]]},{ev:'slam',hit:[9,-58,48,57]});
  const crouch=clip(pose(6,{...low,c:[7,-48]}),pose(15,{...low,glint:true}));
  const spring={...low,c:[9,-57],hip:[-11,-42],n:[38,-48,8],a:[43,-60,-12],fn:[-35,-21],ff:[5,-19],tail:[178,188,198,211]};
  const land=clip(pose(6,low),pose(5,{...low,c:[9,-46]}),pose(5,{}));
  const clips={
    idle,move:gait(false),run:gait(true),
    attack:clip(pose(6,{...rear,n:[-26,-47,-45],tilt:-4,jaw:3}),wind,cross,pose(6,after),pose(9,{tilt:5,tail:[170,186,204,222]})),
    bite:clip(pose(7,low),pose(13,{...low,glint:true,jaw:10,tilt:-20,ear:5},tell),
      pose(5,{...low,c:[19,-38],head:[21,-4],jaw:7,tilt:8,ear:6,speed:true},cut([14,-46,44,24])),
      pose(6,{...low,c:[17,-37],head:[18,-3],jaw:0,tilt:14,ear:4}),pose(8,low)),
    howl:clip(pose(8,low),pose(6,{...up,up:false,tilt:-26,jaw:3}),pose(14,{...up,glint:true}),pose(12,{...up,c:[-7,-67],sash:-10,tilt:-64,jaw:9,ear:5}),pose(7,{tilt:-8})),
    crouch,jump:clip(pose(6,{...spring,n:[-27,-20,152]}),pose(12,spring)),
    air:loop([pose(5,spring,{hit:[12,-65,45,40]}),pose(5,{...spring,n:[36,-36,18]},{hit:[12,-61,42,38]})]),
    pland:clip(pose(7,{...low,n:[25,-10,4]}),...land.frames),land,
    dash:clip(pose(6,low),pose(15,{...low,glint:true},tell),pose(6,rush,cut([7,-63,56,34])),pose(10,after)),
    upclaw:clip(pose(7,low),pose(14,{...low,n:[13,-13,-15],glint:true},tell),
      pose(5,{c:[10,-60],n:[35,-80,-57],arc:[[8,-12],[77,-34]],jaw:7,tilt:-26,ear:5,tail:[190,200,208,214]},cut([3,-91,53,72])),
      pose(6,{c:[8,-62],n:[22,-84,-96],tilt:-34,jaw:4,ear:3}),pose(9,{tilt:-8})),
    hurt:clip(pose(5,flinch),pose(6,{...hurt,bc:[5,-59],c:[-6,-56],tilt:-12,jaw:4,ear:4})),
    reel:clip(pose(6,flinch),pose(7,{...hurt,tilt:-50,bc:[-12,-54],c:[-14,-52]}),pose(10,{...low,tilt:22,jaw:6,ear:5,head:[13,-2]}),pose(5,{tilt:8})),
    death:clip(pose(6,{...flinch,tilt:-62,jaw:10,c:[-13,-58]}),pose(6,{...hurt,bc:[-12,-54],bhip:[-7,-36],c:[-8,-46],hip:[-10,-28],fold:.5,n:[-28,-20,100],tilt:-34}),
      pose(6,{...low,bc:[9,-40],bhip:[-9,-23],c:[8,-30],hip:[-10,-20],tilt:24,jaw:8,ear:6,head:[14,-1],n:[20,-10,0],a:[36,-11,0],tail:[150,160,172,186]}),
      pose(6,{...pile,jaw:8,tail:[140,152,170,186]}),pose(4,{...pile,c:[12,-18],head:[15,0],tilt:6,jaw:6,tail:[160,170,182,190]}),pose(30,pile)),
  };
  if(b.crest==='chain')clips.frenzy=clip(pose(5,low),wind,cross,pose(5,after),
    pose(4,{...after,a:[50,-58,-34],arc:[[26,-10],[81,-18],true]},cut([9,-66,54,50])),
    pose(5,{...up,up:false,tilt:-30,n:[10,-94,-66]}),pose(10,{...up,up:false,tilt:-38,jaw:9,n:[13,-94,-70],glint:true}),
    slam,pose(12,low));
  if(b.crest==='ice')clips.volley=clip(pose(6,low),pose(7,up),pose(18,{...up,glint:true},tell),
    pose(6,{c:[11,-58],jaw:10,tilt:6,ear:6,glint:true,sash:-8},{ev:'ice',pt:'mouth'}),pose(7,{...hurt,tilt:-10,jaw:5}),pose(9,{}));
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
    const moves=clips(b);
    defs[name]={anims:()=>moves,draw:p=>render(b,p),extra:(_,meta)=>{
      // Stable width, height follows the shoulders. Keep tucked feet clear.
      for(const [key,move] of Object.entries(moves)){
        // `bc`/`bhip` keep the hurt box where it was when a pose's drawing moves the trunk.
        meta.kinds[name][key].body=move.frames.map(({p})=>{
          const c=p.bc||p.c,hip=p.bhip||p.hip;
          return [Math.round((c[0]+hip[0])*.5),c[1]-15,Math.max(p.fn[1],p.ff[1])];
        });
      }
    }};
  }
  return bakeFamily('mf',defs,new Atlas(2040),{shots:{ice:angles(16,(L,q,u)=>{
    const {fill,line}=pen(L,q,u);
    fill(S[3],[-12,-3],[0,-4],[8,0],[0,4],[-8,2],[-4,0]);
    fill(FG.frost[3],[-10,-2],[0,-3],[7,0],[-2,1]);
    line(FG.frost[5],-4,-2,6,0);
    line(FG.frost[4],-2,2,5,0);
  },30)}});
}

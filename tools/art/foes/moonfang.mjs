// Moonfang. The haunch folds at the stifle then reverses at the hock.
// Feet and paw targets are in stage pixels. The spine carries the throat,
// head and shoulder girdle; the tail follows the pelvis with a phase lag.
// One light, upper front (the side he faces): every limb, lock and shard takes its lit edge from LIGHT.
// The fur is drawn as locks (tapered, curving clumps lit along one edge), never as rows of spikes; the hackles,
// the nape, the elbows, the hocks and the belly break the outline with them. The last three breeds wear the
// Gallowswood lycans' coats on this body: the grey lycan's slate mane, the Moonhowler's night coat, silver mane,
// scar and manacle, and the whelp's sleek grey under a dark saddle.
import { Atlas, hash } from '../px.mjs';
import { FOES_BEASTS as B, ENV } from '../palette.mjs';
import { Frame,FG,INK,LIGHT,add,unit,perp,ikp,f,bakeFamily,angles } from './_garrison.mjs';

const G=FG.brass,S=FG.steel,I=B.tusk,FR=FG.frost;
// the lycans' coats (tools/art/foes/lycans.mjs): grey wolf over a slate mane; near black with a silver mane
const GREY=[B.wolf[2],B.wolf[3],B.wolf[4],B.wolf[4],B.wolf[5],B.wolf[6]];
const SLATE=[B.crow[1],B.crow[2],B.crow[3],B.crow[4],B.crow[5],B.wolf[5]];
const NIGHT=[B.hound[0],B.hound[1],B.hound[2],B.hound[3],B.hound[4],B.hound[5]];
const SILVER=[B.crow[3],B.crow[4],B.feather[5],B.feather[6],ENV.moon[1],ENV.moon[2]];
const MOON=[ENV.moon[0],ENV.moon[0],ENV.moon[1],ENV.moon[2],ENV.moon[3],ENV.moon[3]];
// fur, bib (throat, breast, belt), eye, trim (cuffs, collar), mane (hackles, ruff; the fur when none), tip (the
// tail's end), bulk; hackle: ragged / frost / sleek; the rest are what each one wears
const breeds={
  gorehide:{fur:[B.vamp[1],B.vamp[2],B.vamp[3],B.vamp[3],B.vamp[4],B.vamp[5]],bib:B.boar,eye:B.ember,trim:G,bulk:2,hackle:'ragged',
    special:'frenzy',belt:true,cuffs:true,cuffChain:true,collarChain:true,scar:'muzzle',tornEar:true},
  rimehowl:{fur:[S[1],S[2],S[3],S[3],S[4],S[5]],bib:FR,eye:FG.oath,trim:S,bulk:0,hackle:'frost',tip:FR,
    special:'volley',belt:true,cuffs:true,pendant:true,ice:true},
  duskrend:{fur:B.feather.slice(1),bib:FG.witch,eye:FG.starfire,trim:FG.burnish,bulk:-1,hackle:'sleek',
    special:'nightfall',belt:true,cuffs:true,pendant:true,mask:true,veil:true},
  // the Gallowswood Lycan's coat: grey fur, a slate mane behind the muzzle and down the withers, ember eyes
  greyfang:{fur:GREY,bib:[B.wolf[2],B.wolf[3],B.wolf[4],B.wolf[5],B.wolf[6]],eye:B.ember,trim:S,mane:SLATE,bulk:0,hackle:'ragged',maneMass:.7,snarl:3,
    special:'frenzy',tip:[B.wolf[2],B.wolf[3],B.wolf[4],B.wolf[5],B.wolf[6]]},
  // the Moonhowler's: near black, a silver mane and breast, a moon-pale eye under a scar, a torn ear, the broken
  // manacle on his wrist (the gorehide's cuff and chain, in black iron); built an eighth larger (z), to stand his height
  nightmane:{fur:NIGHT,bib:SILVER,eye:MOON,trim:ENV.iron,mane:SILVER,bulk:2,hackle:'ragged',maneK:1.35,maneMass:1,snarl:3,z:1.12,stride:1/1.12,
    special:'frenzy',manacle:true,scar:'eye',tornEar:true,tip:SILVER},
  // the whelp's coat on a grown body: sleek grey under the crow's dark saddle, the ears a little long
  ashback:{fur:GREY,bib:[B.wolf[2],B.wolf[3],B.wolf[4],B.wolf[5],B.wolf[6]],eye:B.ember,trim:S,mane:[B.crow[0],B.crow[1],B.crow[2],B.crow[3],B.crow[4],B.crow[5]],
    bulk:-2,hackle:'sleek',earK:1.15,saddle:true,special:'nightfall',tip:SLATE},
  // the ashback lycan: the same coat on a young one built at a little over a third of the size (z), the Lycan Whelp's
  // height; long in the ear and the stride for its size
  ashlycan:{fur:GREY,bib:[B.wolf[2],B.wolf[3],B.wolf[4],B.wolf[5],B.wolf[6]],eye:B.ember,trim:S,mane:[B.crow[0],B.crow[1],B.crow[2],B.crow[3],B.crow[4],B.crow[5]],
    bulk:-2,hackle:'sleek',earK:1.35,saddle:true,special:'nightfall',tip:SLATE,z:.4,headK:1.15,stride:1.25},
};
// The breed being drawn: Z its size against the grown body (1), drawn at that size length by length, never shrunk
// as a picture; FLOOR the stage row of the ground under it (a chain that reaches it lies along it).
let Z=1,FLOOR=1e9;
const vec=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const mix=(a,b,t)=>a+(b-a)*t;
const mid=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
// how squarely a stage normal faces the light (upper front)
const toLight=n=>n[0]*LIGHT[0]+n[1]*LIGHT[1];
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x*Z),v,y*Z);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {fill,line,at};
}
// A lock of fur in stage pixels: from the root q along the unit d, len long, w half-wide at the root, turning by bend
// (radians) over its length. R: [shade, body, lit, top]. The edge that faces the light carries the lit band and, on a
// long lock, a run of the top tone; the shade sits along the other edge near the root, where the lock leaves the coat.
function lockS(L,q,d,len,w,bend,R,o={}){
  const N=Math.max(3,Math.round(len/1.5)),A=[],Z=[],a0=Math.atan2(d[1],d[0]);
  let x=q[0],y=q[1];
  for(let k=0;k<=N;k++){
    const t=k/N,a=a0+bend*t,u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]],ww=Math.max(.3,w*Math.pow(1-t,o.taper??.8));
    A.push([x+n[0]*ww,y+n[1]*ww,x,y,ww]);Z.push([x-n[0]*ww,y-n[1]*ww,x,y,ww]);
    x+=u[0]*len/N;y+=u[1]*len/N;
  }
  const n0=[-Math.sin(a0),Math.cos(a0)],[lit,dark]=toLight(n0)>=0?[A,Z]:[Z,A];
  L.poly([...A,...[...Z].reverse()].map(p=>[p[0],p[1]]),R[1]);
  const inner=(p,k)=>[mix(p[2],p[0],k),mix(p[3],p[1],k)];
  const band=(side,c,t0,t1,k)=>{const i0=Math.round(t0*N),i1=Math.round(t1*N);if(i1-i0<1)return;
    L.poly([...side.slice(i0,i1+1).map(p=>[p[0],p[1]]),...side.slice(i0,i1+1).reverse().map(p=>inner(p,k))],c);};
  band(lit,R[2],.08,o.litTo??.78,o.litK??.1);
  if(o.top&&len>=8)band(lit,R[3],.2,.5,.55);
  band(dark,R[0],0,.45,.35);
}
// the same, given in a pen's own frame (x, y, angle in degrees, bend in degrees), so it rides the bone it grows from
function lock(L,P,x,y,ang,len,w,bend,R,o){
  const q=P.at(x,y),e=P.at(x+Math.cos(ang*Math.PI/180),y+Math.sin(ang*Math.PI/180));
  const e2=P.at(x+Math.cos((ang+bend)*Math.PI/180),y+Math.sin((ang+bend)*Math.PI/180));
  const d=unit(q,e),d2=unit(q,e2),turn=Math.atan2(d[0]*d2[1]-d[1]*d2[0],d[0]*d2[0]+d[1]*d2[1]);
  lockS(L,q,d,len*Z,Math.max(.8,w*Z),turn,R,o);
}
// A shard of rime in a pen's frame: two facets meeting on a kinked ridge, the one that faces the light pale, the
// other a cold steel; a short glint runs up the lit facet's edge.
function shard(L,P,x,y,ang,len,w){
  const c=Math.cos(ang*Math.PI/180),s=Math.sin(ang*Math.PI/180),at=(a,b)=>P.at(x+a*c-b*s,y+a*s+b*c);
  const tip=at(len,w*.1),b1=at(0,-w),b2=at(0,w),r1=at(len*.42,-w*.2),r2=at(len*.7,w*.3);
  const n=unit(b2,b1),[hi,lo]=toLight(n)>=0?[[b1,r1],[b2,r2]]:[[b2,r2],[b1,r1]];
  L.poly([hi[0],hi[1],tip,r2,r1],FR[4]);
  L.poly([lo[0],lo[1],tip,r2,r1],S[3]);
  L.poly([b1,r1,r2,b2],FR[3]);
  L.line(...hi[0].map(Math.round),...mid(hi[1],tip,.5).map(Math.round),FR[5]);
}
// One limb segment in its own frame: +y is the back (or under) side of the bone, where the muscle bellies and
// the fur hangs. The lit side is whichever faces the light (upper front).
function limb(L,a,z,w0,w1,r,d=0,o={}){
  const u=unit(a,z),v=perp(u),n=Math.hypot(z[0]-a[0],z[1]-a[1])/Z;
  const P=pen(L,a,u,v),{fill,line}=P;
  const s=toLight(v)>0?1:-1,m=n*(o.at??.35),bk=o.back||0,fr=o.front||0;
  const E=(g,x,k=1)=>{
    const w=g>0?[w0,w0+bk,w1]:[w0,w0+fr,w1];
    return g*k*(x<m?mix(w[0],w[1],x/m):mix(w[1],w[2],(x-m)/(n-m||1)));
  };
  const T=k=>Math.max(0,Math.min(r.length-1,k-d));
  fill(r[T(2)],[-2,0],[0,E(-1,0)],[m,E(-1,m)],[n,E(-1,n)],[n+2,0],[n,E(1,n)],[m,E(1,m)],[0,E(1,0)]);
  fill(r[T(1)],[0,E(-s,0)],[m,E(-s,m)],[n,E(-s,n)],[n,E(-s,n,-.05)],[m,E(-s,m,0)],[0,E(-s,0,0)]);
  fill(r[T(3)],[1,E(s,1,.95)],[m,E(s,m,.95)],[n-1,E(s,n-1,.9)],[n-2,E(s,n,.2)],[m,E(s,m,.2)],[1,E(s,1,.3)]);
  if(o.hi&&!d){fill(r[T(4)],[2,E(s,2,.9)],[m,E(s,m,.9)],[m+n*.2,E(s,m+n*.2,.85)],[m,E(s,m,.55)],[3,E(s,3,.6)]);line(r[5],2,E(s,2,.9),m,E(s,m,.9));}
  // the fur that hangs off the back of the bone: two locks, the second shorter, both swept toward the joint below
  for(const x of Z<.6?[]:o.tuft||[]){
    const y=E(1,x)-.5,R=[r[T(1)],r[T(2)],r[T(3)],r[T(4)]];
    lock(L,P,x,y,24,8,2.4,22,R);
    lock(L,P,x+3,y-.5,14,5,1.8,16,R);
  }
}
function head(part,b,q,p){
  const {fur:r,bib:h,eye:e}=b,mn=b.mane||r,ek=b.earK||1,sd=b.saddle?mn:r;
  const tilt=p.tilt??(p.up?-58:0),u=vec(tilt),a=p.ear||0,j=Math.max(p.jaw||0,b.snarl||0);
  part(q,(L,t)=>{
    const P=pen(L,t,u),{fill,line,at}=P;
    const dot=(c,x,y)=>{const [X,Y]=at(x,y);L.px(Math.round(X),Math.round(Y),c);};
    // The masked one's crimson plume springs from the back of the skull, behind both ears, and streams back clear of them.
    if(b.mask)lock(L,P,-6,-6,210,14,3,-12,[B.vamp[2],B.vamp[3],B.vamp[4],B.vamp[5]],{top:true});
    // an ear's tip, drawn out from its root by earK
    const ear=(rx,ry,tx,ty)=>[rx+(tx-rx)*ek,ry+(ty-ry)*ek];
    const jy=x=>3+j*(x+2)/19;
    // The far ear, then the open mouth and the lower jaw swinging on its hinge.
    fill(sd[1],[-2,-7],ear(-2,-7,-1-a,-17+a*.6),[3,-8]);
    line(sd[2],...ear(-2,-7,-1-a,-16+a*.6),2,-9);
    if(j>1){
      fill(B.vamp[0],[0,3],[17,3],[17,jy(17)+1],[0,jy(0)+1]);
      if(j>3){fill(B.vamp[3],[3,jy(3)-1],[12,jy(12)-2],[14,jy(14)],[4,jy(4)+1]);line(B.vamp[4],5,jy(5)-1,11,jy(11)-2);}
    }
    // The lower jaw, deep at the hinge and thinning to the chin; one fang rises from it.
    fill(h[1],[-4,3],[0,jy(0)],[16,jy(16)+1],[18,jy(18)+1],[16,jy(16)+3],[7,jy(7)+4],[-3,8]);
    fill(h[3],[1,jy(1)+2],[15,jy(15)+2],[15,jy(15)+3],[7,jy(7)+3]);
    line(h[4],9,jy(9)+2,14,jy(14)+2);
    const tusk=b.bulk>=2?4:3;
    line(I[3],12,jy(12)+1,12,jy(12)-tusk+1);line(I[2],11,jy(11)+1,11,jy(11));
    if(b.ice){
      fill(FR[3],[7,jy(7)+4],[8,jy(8)+9],[11,jy(11)+4]);
      fill(FR[4],[11,jy(11)+3],[13,jy(13)+6],[14,jy(14)+3]);
    }
    // Skull and muzzle: the muzzle tapers from the stop to a blunt nose; lit crown and bridge, a dark cheek.
    fill(r[2],[-9,-1],[-8,-6],[-3,-9],[3,-8],[6,-5],[17,-1],[19,0],[19,2],[17,4],[5,4],[-1,7],[-8,5]);
    fill(r[3],[-8,-5],[-3,-8],[3,-7],[6,-4],[16,0],[17,1],[8,2],[1,2],[-7,1]);
    fill(r[4],[-7,-6],[-3,-8],[3,-7],[5,-5],[0,-5],[-5,-3]);
    line(r[4],7,-4,16,-1);
    line(r[5],-4,-9,2,-8);
    fill(r[1],[-8,3],[2,3],[5,4],[-1,7],[-8,5]);
    // Cheek ruff: two broad locks swept back from the jaw's corner, in the mane's colour where it has one.
    const RR=[mn[1],mn[2],mn[3],mn[4]],mk=b.maneK||1;
    lock(L,P,-2,5,160,9*mk,3.6,-14,RR);
    lock(L,P,-2,7,134,8*mk,3.2,-10,RR);
    // Lip and the one upper fang, the nose.
    line(INK,6,4,17,4);
    line(B.vamp[2],7,3,11,3);
    line(I[3],15,4,15,6+(j>2?1:0));line(I[2],14,4,14,5);
    fill(INK,[17,-1],[20,0],[20,2],[18,2]);
    dot(r[4],18,0);
    // Eye: a hot slit in an ink socket under a heavy brow (a scar runs down behind it, never across it).
    if(b.scar==='eye')line(B.pink[2],1,-10,2,0);
    fill(INK,[1,-6],[7,-4],[7,-2],[2,-3]);
    dot(e[4],4,-4);dot(e[5]??e[4],5,-4);dot(e[3],3,-4);dot(e[2],5,-3);
    line(r[5],0,-7,6,-5);
    // The near ear, laid back by `ear`; its back in the saddle's dark on the breed that has one.
    const tip=ear(-8,-5,-9-a*1.6,-19+a);
    fill(sd[2],[-8,-5],tip,[-1,-8]);
    fill(sd[3],[-7,-7],ear(-7,-7,-9-a*1.6,-18+a),[-5,-9]);
    fill(h[2],[-5,-8],ear(-5,-8,-8-a*1.4,-15+a),[-2,-8]);
    line(sd[4],-8,-7,...ear(-8,-5,-9-a*1.6,-18+a));
    if(b.tornEar)fill(0,[-6,-12],ear(-6,-6,-4-a,-15+a),[-3,-10]);
    if(b.scar==='muzzle'){line(B.pink[3],9,-3,12,2);dot(B.pink[4],10,-1);}
    if(b.collarChain)line(S[3],-8,-10,-7,-12);
    if(b.ice){
      // one shard of rime grown from the brow, broad at its root, its glint low on the lit face
      fill(S[3],[0,-7],[1,-15],[4,-8]);
      fill(FR[3],[2,-8],[1,-14],[4,-8]);
      line(FR[5],3,-9,2,-11);
    }else if(b.mask){
      // A steel half-mask over the brow and bridge; the eye burns in its slot.
      fill(S[2],[-1,-8],[6,-6],[15,-1],[15,1],[8,0],[7,1],[1,-3]);
      line(S[4],-1,-8,6,-6);line(S[4],7,-6,14,-2);
      line(INK,8,1,15,1);
      dot(S[5],11,-2);
      fill(INK,[2,-5],[6,-4],[6,-3],[3,-4]);
      dot(e[5],4,-4);dot(e[4],5,-4);dot(e[4],3,-4);
    }
    if(p.glint){
      line(e[3],0,-4,10,-4);
      line(e[4],4,-7,4,-1);
      dot(e[5]??e[4],4,-4);
    }
  });
}
// A hanging chain of n links from (x, y) down: a ring three wide with an ink eye, then a link seen edge-on as a bar,
// in turn; each lower link swings dx further aside. Lit on its upper front pixel. C: an iron ramp, k: its step.
function chain(L,x,y,n,C,k,dx=0){
  if(Z<.6)return;
  let fx=0;
  for(let i=0;i<n;i++){
    let X=Math.round(x+dx*i),Y=Math.round(y+i*3);
    if(Y+3>FLOOR){fx+=3;X=Math.round(x+dx*i)-fx;Y=FLOOR-3;}
    if(i%2===0){
      L.rect(X-1,Y,3,3,C[k]);L.px(X,Y+1,INK);L.px(X+1,Y,C[k+1]);
    }else{
      L.line(X,Y,X,Y+2,C[k+1]);L.px(X,Y,C[k+2]);
    }
  }
}
function cuff(L,a,z,b,d,near){
  if(!b.cuffs&&!(b.manacle&&near))return;
  const q=mid(a,z,.72),u=unit(a,z),{fill,line}=pen(L,q,u);
  const g=b.trim,w=5+b.bulk*.5;
  fill(g[1],[-3,-w],[3,-w],[4,0],[3,w],[-3,w],[-4,0]);
  // its bands run across the forearm: on a slant a stroke one pixel wide breaks into a dotted stair, so there the
  // band is laid two wide, lit along its upper edge only
  const deg=Math.abs(Math.atan2(u[1],u[0])*180/Math.PI)%90;
  if(Math.min(deg,90-deg)>20){
    fill(g[3-d],[-3,-w],[-1,-w],[-1,w],[-3,w]);
    line(g[4-d],-3,-w,-1,-w);
  }else{
    line(g[4-d],-2,-w,-2,w);
    line(g[3-d],1,-w,1,w);
    line(g[Math.min(g.length-1,6-d)],-2,-2,-2,1);
  }
  if(b.cuffChain){
    // three links of the broken chain, hanging from the cuff whatever way the arm lies
    const e=add(q,u,-1);
    chain(L,e[0],e[1]+w*Z,3,S,1-d,.3);
  }
}
function leg(part,b,p,far){
  const toe=far?p.ff:p.fn,r=b.fur,d=far?(Z<.6?2:1):0;
  const hip=add(p.hip,[(far?4:-4)*Z,0]),pitch=(toe[2]||0)*Math.PI/180,cs=Math.cos(pitch),sn=Math.sin(pitch);
  // the heel turns about the toe by the foot's pitch (the heel peels up as the stride ends, the paw hangs in the swing);
  // the paw turns about its pads, so a pitched foot is lifted until its claw tips rest on the ground, never in it
  const lift=Math.max(0,5*sn*Z),hv=[-8*Z,(-12+p.fold*5)*Z],heel=add(toe,[hv[0]*cs-hv[1]*sn,hv[0]*sn+hv[1]*cs-lift]);
  const joint=ikp(hip,heel,19*Z,17*Z,-1);
  part(hip,(L,q)=>{
    const at=v=>add(q,[Math.round(v[0]-hip[0]),Math.round(v[1]-hip[1])]);
    const k=at(joint.mid),h=at(heel),t=add(at(toe),[0,-1-Math.round(lift)]),up=toe[1]<-2;
    // Haunch, gaskin and the long hock of a beast that walks on its toes.
    limb(L,h,add(t,[-1*Z,-3*Z]),3,3,r,d);
    limb(L,k,h,5,3,r,d,{back:2,at:.3,tuft:[9]});
    limb(L,q,k,9+b.bulk*.7,5,r,d,{back:3+b.bulk*.4,front:1,at:.4,tuft:[5],hi:true});
    const {fill,line}=pen(L,h);
    fill(r[2-d],[-4,-2],[-1,-4],[2,0],[-2,3]);
    line(r[4-d],-3,-2,-1,-3);
    // the paw turns with the heel about the front of its pads, so the claws keep their grip
    const fu=[cs,sn],foot=pen(L,add(t,[6*Z-6*Z*cs,-6*Z*sn]),fu),s=up?2:0;
    foot.fill(r[2-d],[-5,0],[-4,-4],[1,-6],[6,-4],[9,-1+s],[9,0+s],[3,0+s*.5]);
    foot.fill(r[3-d],[-3,-4],[1,-5],[5,-3],[1,-2]);
    foot.line(r[4-d],-2,-5,2,-5);
    foot.line(INK,3,-2,3,-1+s*.5);foot.line(INK,6,-2,6,-1+s);
    for(const x of Z<.6?[2,7]:[2,5,8])foot.line(I[Math.max(1,3-d)],x+1,-1+s*x/8,x+3,s*x/8);
  });
}
function brush(part,b,p){
  let q=add(p.hip,[-5*Z,-2*Z]);
  const r=b.fur;
  part(q,(L,start)=>{
    // Sweep one contour across the tail bones, with long overlapping locks.
    const spine=[start];
    for(const a of p.tail)spine.push(add(spine.at(-1),vec(a),12*Z));
    const at=(i,y)=>add(spine[i|0],perp(vec(p.tail[Math.min(3,i|0)])),y*Z)
      .map((v,k)=>v+vec(p.tail[Math.min(3,i|0)])[k]*12*Z*(i%1));
    const lock=(color,...path)=>L.poly(path.map(([i,y])=>at(i,y)),color);
    const sd=b.saddle?b.mane.slice(-5):r;
    lock(sd[1],[0,-3],[1,-5],[2,-7],[2.9,-6],[3.8,-3],[4.3,1],[3.4,4],[3.8,7],
      [2.5,6],[2.7,9],[1.5,6],[.7,4],[0,4]);
    lock(sd[2],[0,-1],[1,-2],[1.9,-5],[2.5,-3],[3.4,-4],[4.3,1],[3.2,2],[2.2,6],[1,3]);
    lock(r[3],[.1,2],[1.5,1],[2.3,-3],[2,1],[3,0],[3.6,4],[2.1,6],[2.5,8],[1.3,5]);
    lock(r[4],[.3,3],[1.5,4],[2.5,8],[1.4,6]);
    const tip=b.tip||b.bib;
    lock(tip[3],[2.1,2],[3.3,-2],[3,-.5],[4.4,1],[3.6,3],[4,6],[3,4],[2.5,5],[2.9,2]);
    lock(tip[4],[2.4,4],[3.4,2],[4.1,2],[3.6,3],[3.9,5],[3.1,4]);
  });
}
// Duskrend's veil: a length of night-silk thrown over the withers. It hangs down the back past the haunch and its
// hem is torn into ragged notches; `sash` lifts it behind. Two folds start below the shoulder and kink once, a step
// down its ramp; the upper edge, toward the light, a step up; starfire thread only along the torn hem.
function veil(part,b,p){
  if(!b.veil)return;
  part(p.c,(L,q)=>{
    const da=Math.atan2(p.c[1]-p.hip[1],p.c[0]-p.hip[0])-Math.atan2(-23,12),u=[Math.cos(da),Math.sin(da)];
    const {fill,line}=pen(L,q,u),s=p.sash*.6,W=FG.witch,H=FG.starfire;
    const hem=[[-35+s*.5,17+s*.8],[-31+s*.5,19+s*.8],[-31+s*.45,24+s*.7],[-27+s*.4,21+s*.6],[-25+s*.35,27+s*.5],[-21+s*.3,23+s*.4],[-18+s*.25,28+s*.3],[-15+s*.2,22+s*.2]];
    fill(W[2],[5,-9],[-2,-11],[-11,-9],[-19,-4+s*.2],[-26,3+s*.4],[-31,10+s*.6],...hem,[-9,16],[-3,8],[2,0]);
    fill(W[1],[-8,-5],[-17,5+s*.3],[-27,16+s*.6],[-25,17+s*.6],[-15,6+s*.3],[-6,-3]);
    fill(W[1],[-4,3],[-12,12+s*.2],[-20,22+s*.4],[-18,23+s*.4],[-10,13+s*.2],[-2,5]);
    fill(W[3],[4,-9],[-2,-11],[-11,-9],[-19,-4+s*.2],[-17,-2+s*.2],[-10,-7],[-2,-9]);
    line(W[4],-2,-10,-10,-8);
    for(let i=0;i+1<hem.length;i++)line(H[1],...hem[i],...hem[i+1]);
  });
}
// The trunk is drawn along the spine from the pelvis to the withers: -y is the back, +y the belly.
function trunk(part,b,p){
  const {fur:r,bib:h,trim:g}=b,mn=b.mane||r,mk=b.maneK||1;
  part(p.hip,(L,q)=>{
    const c=add(q,[Math.round(p.c[0]-p.hip[0]),Math.round(p.c[1]-p.hip[1])]);
    const u=unit(q,c),n=Math.hypot(c[0]-q[0],c[1]-q[1])/Z,k=1+b.bulk*.07;
    const P=pen(L,q,u);
    const fill=(col,...pts)=>P.fill(col,...pts.map(([x,y])=>[x,y*k]));
    const line=(col,x,y,a,z)=>P.line(col,x,y*k,a,z*k);
    const lk=(x,y,ang,len,w,bend,R,o)=>lock(L,P,x,y*k,ang,len,w,bend,R,o);
    // Back fur first, so the body overlaps its roots: the hackles as locks of uneven length that rise off the
    // withers and lie back along the spine, longest over the shoulders; rime shards on the frost breed.
    const RM=[mn[1],mn[2],mn[3],mn[4]];
    if(b.maneMass){
      // A maned breed's mane is one mass over the withers, highest behind the nape and falling away to the middle of
      // the back; its back and lower edges break into lock tips (the hackles below), its crest alone takes the top tone.
      const D=7*b.maneMass*mk;
      fill(mn[2],[n+9,-11],[n+7,-12-D*.85],[n+2,-12-D],[n-5,-11-D*.75],[n-12,-10-D*.4],[n-18,-8],[n-8,-6],[n+3,-7]);
      fill(mn[3],[n+7,-12-D*.75],[n+3,-12-D*.92],[n-2,-12-D*.82],[n+3,-12-D*.6]);
    }
    if(b.hackle==='ragged'){
      // the back line is one arc: the locks lie back from the withers, each shorter and flatter toward the loin; on a
      // maned breed they fan a little wider, so their tips stand apart and notch the mane's edge
      const fan=b.maneMass?1:0,end=b.maneMass?5:7;
      for(const [i,[x,y,a,l,w,bd,top]] of [[n+7,-12,222,11,3,-28,1],[n+2,-13,216,13,3.4,-30,1],[n-4,-12,210,11,3.2,-24],
        [n-9,-11,204,9,3,-18],[n-14,-10,199,7,2.6,-14],[n-19,-9,195,5,2.2,-10],[n-24,-8,191,4,1.8,-6]].slice(0,end).entries())
        lk(x,y-fan*2,a+fan*[0,2,5,8,10][i],l*mk,w*Math.sqrt(mk),bd*(1-fan*.5),RM,{top:top&&!fan});
    }else if(b.hackle==='frost'){
      for(const [x,y,a,l,w,bd,top] of [[n+5,-12,218,11,3.2,-26,1],[n-2,-12,209,10,3,-22,1],[n-9,-11,202,8,2.6,-16],[n-16,-10,196,6,2.2,-10]])
        lk(x,y,a,l,w,bd,[S[2],S[3],S[4],S[5]],{top});
      shard(L,P,n+4,-12*k,230,13,3.2);shard(L,P,n-3,-12*k,216,10,2.8);shard(L,P,n-11,-11*k,205,7,2.2);
    }else{
      for(const [x,y,a,l,w,bd] of [[n+5,-12,214,7,2.6,-18],[n-1,-11,204,6,2.4,-14],[n-7,-10,198,5,2,-10]])
        lk(x,y,a,l,w,bd,RM);
    }
    fill(r[2],[-8,-2],[-5,-8],[5,-9],[n-8,-11],[n,-14],[n+8,-12],[n+13,-4],[n+12,5],[n+5,13],[n-5,12],[n-13,6],[-2,8],[-8,4]);
    fill(r[3],[-5,-7],[5,-8],[n-8,-10],[n,-13],[n+8,-11],[n+11,-5],[n+3,-2],[n-8,-1],[2,-2]);
    fill(r[4],[n-10,-10],[n,-13],[n+7,-11],[n+9,-7],[n+2,-6],[n-7,-4]);
    fill(r[4],[-3,-7],[5,-8],[n-12,-9],[n-13,-6],[3,-5]);
    line(r[5],n-7,-11,n+5,-12);line(r[5],0,-8,n-14,-9);
    if(b.saddle){
      // the whelp's saddle: a dark coat over the top third of the trunk from the withers to the loin
      fill(mn[2],[-8,-2],[-5,-8],[5,-9],[n-8,-11],[n,-14],[n+8,-12],[n+11,-6],[n+3,-4],[n-8,-3],[2,-3],[-6,0]);
      fill(mn[3],[-4,-7],[5,-8],[n-8,-10],[n,-13],[n+7,-11],[n+8,-8],[n,-9],[n-9,-8],[4,-6]);
      line(mn[4],n-6,-11,n+4,-12);
      line(mn[1],n-8,-3,n+2,-4);
    }
    // The flank: the shadow under the ribs, tucked up to the loin, and the belly fur hanging off it.
    fill(r[1],[-3,8],[n-13,6],[n-5,12],[n-4,7],[n-12,2],[-2,3]);
    line(r[2],n-16,4,n-6,9);
    line(r[1],n-11,0,n-8,5);line(r[1],n-15,-1,n-12,3);line(r[3],n-10,0,n-7,5);
    const RB=[r[0],r[1],r[2],r[2]];
    if(Z>=.6){lk(n-5,11,118,6,2.2,18,RB);lk(n-10,8,124,6,2,16,RB);lk(n-15,6,130,5,1.8,12,RB);}
    // The bib down the breast, in locks.
    fill(h[2],[n-4,4],[n+3,1],[n+12,-2],[n+12,5],[n+6,13],[n+2,10],[n-1,14],[n-3,9],[n-7,11]);
    fill(h[3],[n,3],[n+11,-1],[n+11,4],[n+6,10],[n+4,6],[n,9]);
    fill(h[4],[n+4,1],[n+10,0],[n+9,3],[n+5,5]);
    line(h[1],n+1,6,n+1,11);line(h[1],n+5,7,n+6,11);
    if(!b.belt)return;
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
  // the far limbs sit a step down the ramp; on a small one two, or its legs run together
  const sh=add(p.c,(far?[8,0]:[-7,-1]).map(v=>v*Z)),r=b.fur,d=far?(Z<.6?2:1):0;
  const {mid:k,end:hand}=ikp(sh,[x,y],19*Z,20*Z,far?.84:1);
  part(sh,(L,q)=>{
    const map=a=>add(q,[Math.round(a[0]-sh[0]),Math.round(a[1]-sh[1])]);
    const el=map(k),w=map(hand),bw=b.bulk*.6;
    limb(L,el,w,6+bw,4,r,d,{back:2,at:.3,tuft:[3]});
    limb(L,q,el,8+bw,6+bw,r,d,{back:2,front:1,at:.35,tuft:[11],hi:true});
    if(!far){
      // The shoulder cap rides over the arm's root.
      const s=pen(L,q);
      const sd=b.saddle?b.mane.slice(-5):r.slice(-5);
      if(b.saddle){
        // the saddle runs on down the back of the shoulder to the loin in three locks that taper into the grey
        const A=pen(L,q,unit(q,el)),RS=[b.mane[1],b.mane[2],b.mane[3],b.mane[3]];
        for(const [x,y,l,w] of [[-1,7.5,17,3.2],[1,4.5,12,2.6],[2,1.5,8,2.2]])lock(L,A,x,y+bw,3,l,w,-3,RS);
      }
      s.fill(sd[1],[-8,-2],[-5,-8],[3,-9],[8,-3],[6,4],[-4,5]);
      s.fill(sd[2],[-4,-7],[3,-8],[7,-4],[2,-3]);
      s.line(sd[3],-1,-8,4,-7);
      if(!b.saddle)s.line(r[2],-5,4,5,4);
    }
    cuff(L,el,w,b,d,!far);
    const u=vec(angle),{fill,line}=pen(L,w,u);
    fill(r[2-d],[-3,-1],[0,-6],[7,-6],[10,-2],[9,4],[4,6],[-1,5]);
    fill(r[3-d],[0,-5],[6,-5],[8,-2],[1,0]);
    line(r[4-d],1,-5,6,-5);
    if(b.mask){line(S[4],0,-6,6,-6);line(S[5],6,-5,8,-3);}
    const bone=b.ice?FR:I,hi=bone===I?3:5,lo=bone===I?1:3;
    if(Z<.6){
      // On a small one three claws run into one pale blot: two single strokes, and none on a paw swung back past
      // the hip, where they would flicker on the thigh.
      if(hand[0]>=p.hip[0])for(const j of [-1,1]){
        const y=j*4-1;
        fill(r[2-d],[6,y-1],[10,y-2],[10,y+1],[6,y+2]);
        line(bone[d?1:2],10,y-1,13,y+1);
      }
    }else{
      // Three knuckled fingers, each ending in a claw that hooks down: dark where it leaves the finger, pale at
      // the point. A werewolf's claw is long for a hand, not for a sword.
      for(let j=-1;j<=1;j++){
        const l=(b.mask?13:12)-Math.abs(j)*2,y=j*4-1;
        fill(r[2-d],[6,y-1],[10,y-2],[10,y+1],[6,y+2]);
        line(r[4-d],6,y-1,9,y-2);
        fill(bone[lo],[9,y-2],[l-2,y-2],[l+1,y+2],[l-2,y],[9,y+1]);
        fill(bone[hi-1-d],[11,y-2],[l-2,y-2],[l+1,y+2],[l-2,y]);
        line(bone[hi-d],11,y-2,l-2,y-2);
      }
      fill(bone[lo+1],[2,5],[5,8],[8,7],[5,5]);
      line(bone[hi-d],5,8,8,7);
    }
    // the broken manacle's chain hangs clear of the paw, four links from the cuff's lower edge
    if(b.manacle&&!far){const e=add(mid(el,w,.6),[0,(5+b.bulk*.5)*Z]);chain(L,e[0],e[1],4,B.chain,2,.3);}
  });
  return add(hand,vec(angle),14*Z);
}
function collar(part,b,q,p){
  const hd=p.head,r=b.fur,h=b.bib,g=b.trim,mn=b.mane||r,mk=b.maneK||1;
  part(q,(L,t)=>{
    const P=pen(L,t),{fill,line}=P,[x,y]=hd.map(Math.round);
    // The neck: a thick wedge from the withers to the skull, bib under the throat, hackles up the nape.
    const RM=[mn[1],mn[2],mn[3],mn[4]];
    // the nape's locks stand highest by the skull and lie flatter toward the withers, so the back line runs in one arc
    const nape=b.hackle==='frost'?[[.3,8,206],[.75,8,216]]:b.hackle==='ragged'?[[.15,10,200],[.45,12,209],[.8,10,219]]:[[.3,6,200],[.75,6,208]];
    if(b.maneMass){
      // the mane's mass up the nape stops short of the skull, so the head stands clear of it (never a hood)
      const D=5*b.maneMass*mk;
      fill(mn[2],[-10,-4],[-12,-8-D*.6],[mix(-8,x-9,.5)-3,mix(-8,y-6,.5)-D],[x-10,y-6-D*.6],[x-6,y-4],[x-4,y+2],[-4,0]);
      fill(mn[3],[-10,-8-D*.5],[mix(-8,x-9,.5)-3,mix(-8,y-6,.5)-D*.9],[x-10,y-6-D*.5],[mix(-8,x-9,.5)-1,mix(-8,y-6,.5)-D*.5]);
    }
    for(const [f,l,a] of nape){
      const X=mix(-8,x-9,f),Y=mix(-8,y-6,f);
      lock(L,P,X,Y,a,l*mk,3*Math.sqrt(mk),-26,b.hackle==='frost'?[S[2],S[3],S[4],S[5]]:RM,{top:true});
    }
    const sd=b.saddle?mn:r;
    fill(r[2],[-9,-7],[x-9,y-6],[x-3,y-8],[x,y+7],[11,7],[2,10],[-6,3]);
    fill(sd[3],[-8,-7],[x-8,y-5],[x-3,y-6],[x-4,y],[-2,-1]);
    fill(sd[4],[-6,-8],[x-8,y-6],[x-5,y-6],[-1,-5]);
    fill(h[2],[3,6],[x-2,y+3],[x+1,y+7],[11,8],[6,11]);
    fill(h[3],[6,6],[x-1,y+5],[x,y+7],[9,8]);
    if(b.hackle==='frost')shard(L,P,mix(-8,x-9,.55),mix(-8,y-6,.55),232,10,2.6);
    if(b.mane&&b.hackle==='ragged'){
      // the mane carries on down the breast in a ruff of locks under the throat
      for(const [X,Y,a,l,w] of [[x-1,y+6,112,10,3.8],[5,8,100,8,3.4]])lock(L,P,X,Y,a,l*mk,w,-10,[mn[1],mn[2],mn[3],mn[4]]);
    }
    if(b.collarChain){
      // An iron collar, and the broken chain that swings from it.
      fill(S[1],[-4,-7],[2,-9],[11,6],[5,9]);
      for(let i=0;i<4;i++)line(S[2],i*3-3,i*4-7,i*3+1,i*4-9);
      line(S[4],-3,-7,1,-9);line(S[3],8,3,10,1);
      chain(L,...P.at(8,9),6,S,2,p.sash*.12);
    }else if(b.pendant){
      line(g[4],-3,-6,7,7);line(g[5],-3,-7,1,-2);
      fill(b.eye[2],[7,5],[11,9],[8,15],[5,9]);
      line(b.eye[4],7,8,8,12);
      L.px(...P.at(7,7).map(Math.round),b.eye[5]??b.eye[4]);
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
      const o6=j*6*Z,ww=w*Math.max(.45,Z);
      row.push([add(q,n,o6-ww),add(q,n,o6+ww),add(q,n,o6-ww*.2),add(q,n,o6-ww+1)]);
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
// No lone pixel in the coat: a pixel of a coat ramp that shares its colour with none of its eight neighbours takes the
// colour most of its four sides share (another coat colour). Eyes, teeth, claws, iron and ink are never touched, nor
// a one-pixel line, whose pixels meet corner to corner.
const lum=v=>(v&255)+(v>>8&255)+(v>>16&255);
function despeckle(img,b){
  const coat=new Set([b.fur,b.bib,b.mane,b.tip].filter(Boolean).flat()),{w,h,d}=img,src=d.slice();
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const i=y*w+x,c=src[i];
    if(!coat.has(c))continue;
    const N=[src[i-1],src[i+1],src[i-w],src[i+w]];
    if(N.some(v=>v===c||!(v>>>24)))continue;
    // joined only at a corner it may be a line, and stays unless three of its four sides agree
    const line=[src[i-w-1],src[i-w+1],src[i+w-1],src[i+w+1]].includes(c);
    let best=0,most=line?2:1;
    for(const v of N){if(!coat.has(v))continue;const k=N.filter(q=>q===v).length;if(k>most){most=k;best=v;}}
    // caught in the notch of a separation line it takes the darker coat colour beside it
    if(!best&&!line&&N.filter(v=>v===INK).length>=2)for(const v of N)if(coat.has(v)&&(!best||lum(v)<lum(best)))best=v;
    if(best)d[i]=best;
  }
}
// a pose in stage pixels for a breed of size z: points scale, angles and the head's own offset do not
const scaled=(p,z)=>{
  if(z===1)return p;
  const q={...p},m=v=>v&&[v[0]*z,v[1]*z,...v.slice(2)];
  for(const k of ['hip','c','fn','ff','n','a','bc','bhip'])if(p[k])q[k]=m(p[k]);
  // a small one's paws are held clear of its floor, or the claws that hang below them go into it
  if(z<.6)for(const k of ['n','a'])q[k]=[q[k][0],Math.min(q[k][1],-7),...q[k].slice(2)];
  if(p.arc)q.arc=p.arc.map(v=>Array.isArray(v)?m(v):v);
  return q;
};
function render(b,p0,o={}){
  Z=b.z||1;
  const p=scaled(p0,Z),F=new Frame(204,152,98,132);
  FLOOR=F.P([0,0])[1];
  const part=(q,fn)=>F.part(L=>fn(L,F.P(q).map(Math.round)),{sep:INK});
  brush(part,b,p);
  veil(part,b,p);
  leg(part,b,p,true);
  const a=arm(part,b,p,true);
  trunk(part,b,p);
  leg(part,b,p,false);
  collar(part,b,p.c,p);
  const n=arm(part,b,p,false);
  const h=add(p.c,p.head.map(v=>v*Z)),off=v=>v.map(x=>x*Z);
  // A thrown-back head turns about the nape: keep its eye where the tell's glint is struck.
  Z*=b.headK||1;
  head(part,b,p.up?add(h,off([5,1])):h,p);
  Z=b.z||1;
  if(p.arc){
    const [start,control,far]=p.arc;
    F.part(L=>sweep(L,F.P(start),F.P(control),F.P(far?a:n),b.eye));
  }
  if(p.speed)F.part((L,T)=>{
    for(let j=0;j<4;j++){
      const [x,y]=T(add(p.c,off([-15+j*3,j*6-6])));
      L.line(x,y,x-(33-j*4)*Z,y+2*Z,b.eye[2]);
      L.line(x-5*Z,y,x-17*Z,y+Z,b.eye[4]);
    }
  });
  F.pts={eye:add(h,off(p.up?[4,-4]:[3,-2])),tip:n,mouth:add(h,off(p.up?[10,-9]:[18,3])),far:a};
  despeckle(F.img,b);
  // the dead lycan's melt (as the Gallowswood lycans melt): the body goes in squares of three, from the top down
  if(o.melt){
    const im=F.img,bb=im.bounds();
    if(bb)for(let y=bb.y;y<bb.y+bb.h;y++)for(let x=bb.x;x<bb.x+bb.w;x++)
      if(hash((x/3)|0,(y/3)|0,7)<o.melt*(1.25-.5*(y-bb.y)/bb.h))im.px(x,y,0);
  }
  F.finish({color:INK,selout:false});
  Z=1;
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
const hurt={c:[-12,-54],head:[11,-10],n:[-31,-31,130],a:[15,-34,45],jaw:7,ear:6,sash:-5,tilt:-30,tail:[160,148,140,136]};
const flinch={bc:[-12,-54],bhip:[-7,-36],c:[-15,-50],hip:[-9,-33],head:[9,-12],n:[-30,-26,120],a:[10,-52,-60],jaw:9,ear:7,sash:-12,tilt:-44,fn:[-19,0],ff:[13,0],tail:[186,170,158,150]};
const pile={c:[12,-25],hip:[-11,-24],bc:[12,-14],bhip:[-11,-13],head:[15,0],n:[34,-18,-8],a:[44,-15,-6],fold:1,ear:6,tilt:14,
  fn:[-23,0],ff:[-3,0],jaw:4,tail:[168,176,186,192],sash:-3};
// a tell coils the body: the tail cocks up, the ears go flat, the head drops, the chain or veil is drawn back
const coil=(p,o={})=>({...p,glint:true,tail:[188,202,218,230],ear:6,tilt:(p.tilt??0)+8,sash:(p.sash??4)-6,...o});
function gait(run,sk=1){
  const count=run?16:24,stride=(run?16:12)*sk,lift=(run?17:9)*Math.min(1.3,sk);
  // a foot: [x, y, pitch]: flat through the stance until its last third, where the heel peels up off the toe (0 to
  // 20 degrees); thrown up behind (45) as it leaves and reaching heel-first (-20) as it comes down
  function foot(t){
    const f=(t%count)/(count/2);
    if(f<1)return [stride/2-stride*f,0,f<.7?0:(f-.7)/.3*20];
    return [stride*(f-1.5),-Math.sin((f-1)*Math.PI)*lift,45-(f-1)*65];
  }
  return loop(Array.from({length:count/2},(_,i)=>{
    const t=i*2,a=t/count*Math.PI*2,x=Math.cos(a),y=Math.round(Math.cos(2*a)*2),h=(i>>1)*2*2/count*Math.PI*2;
    // the run is lowest at mid-stance (drawn so); its box stays where the walk's phase put it
    const dy=run?-y:y;
    const paw=k=>[7+k*x*(run?26:18),-30-Math.round(10*Math.max(0,k*x)**2)+Math.round(5*Math.max(0,-k*x)),53-k*x*30];
    return pose(2,{hip:[-6,-35+dy],c:[run?12:6,(run?-54:-59)+dy],bc:[run?12:6,(run?-54:-59)+y],bhip:[-6,-35+y],fn:foot(t),ff:foot(t+count/2),
      n:paw(-1),a:paw(1),head:[14+Math.round(Math.sin(a)*1.5),-7-Math.round(dy*.5)],sash:-8+dy*2+Math.round(Math.sin(a)*3),
      tilt:(run?8:3)+Math.round(Math.sin(2*h-.9)*(run?5:4)),ear:(run?3:0)+Math.max(0,Math.round(Math.sin(2*a-1.8)*2)),jaw:run?4:1+(Math.sin(a)>.5?1:0),
      tail:tail.map((v,j)=>v+(run?14:0)+Math.round(Math.sin(a-j*.65)*8))});
  }));
}
function clips(b){
  // the breath lifts the whole body as one (hip, withers, head and both arms ride it, so nothing shimmers); the head
  // nods in held pairs; the near paw hangs a little lower than the far one
  const idle=loop([0,1,2,1,0,-1,-2,-1].map((y,i)=>pose(5,{
    hip:[-7,-36+y],c:[5,-59+y],head:[14,-7],jaw:i>3?2:1,ear:i===6?3:i===5?1:0,tilt:[0,0,2,2,0,0,-2,-2][i],
    n:[16,-27+y,40],a:[34,-39+y,26+y],sash:4+y,
    tail:tail.map((v,j)=>v+Math.round(Math.sin(i*.785-j*.65)*9))})));
  const wind=pose(16,coil(rear),tell);
  const cross=pose(4,swipe,cut([8,-71,55,43]));
  const slam=pose(6,{...low,c:[14,-39],n:[39,-14,23],arc:[[6,-90],[68,-71]]},{ev:'slam',hit:[9,-58,48,57]});
  const crouch=clip(pose(6,{...low,c:[7,-48]}),pose(15,coil(low)));
  const spring={...low,c:[9,-57],hip:[-11,-42],n:[38,-48,8],a:[43,-60,-12],fn:[-35,-21],ff:[5,-19],tail:[178,188,198,211]};
  const land=clip(pose(6,{...low,tail:[166,158,152,150],sash:8,ear:5}),pose(5,{...low,c:[9,-46],tail:[178,186,196,206],sash:2}),pose(5,{}));
  const clips={
    idle,move:gait(false,b.stride),run:gait(true,b.stride),
    attack:clip(pose(6,{...rear,n:[-26,-47,-45],tilt:-4,jaw:3}),wind,cross,pose(6,after),pose(9,{tilt:5,tail:[170,186,204,222]})),
    // the bite: the jaws gape in the tell, are already shutting as it lands, and shake as they tear
    bite:clip(pose(7,low),pose(13,coil(low,{jaw:10,tilt:-12}),tell),
      pose(5,{...low,c:[19,-38],head:[21,-4],jaw:2,tilt:8,ear:6,speed:true},cut([14,-46,44,24])),
      pose(6,{...low,c:[17,-37],head:[19,-2],jaw:0,tilt:18,ear:4}),pose(8,low)),
    howl:clip(pose(8,low),pose(6,{...up,up:false,tilt:-26,jaw:3}),pose(14,{...up,glint:true,ear:5,sash:-8}),pose(12,{...up,c:[-7,-67],sash:-10,tilt:-64,jaw:9,ear:5}),pose(7,{tilt:-8})),
    crouch,jump:clip(pose(6,{...spring,n:[-27,-20,152]}),pose(12,spring)),
    air:loop([pose(5,spring,{hit:[12,-65,45,40]}),pose(5,{...spring,n:[36,-36,18],tail:[184,196,210,222]},{hit:[12,-61,42,38]})]),
    pland:clip(pose(7,{...low,n:[25,-10,4]}),...land.frames),land,
    dash:clip(pose(6,low),pose(15,coil(low,{n:[-2,-14,62]}),tell),pose(6,rush,cut([7,-63,56,34])),pose(10,after)),
    upclaw:clip(pose(7,low),pose(14,coil(low,{n:[6,-10,-30]}),tell),
      pose(5,{c:[10,-60],n:[35,-80,-57],arc:[[8,-12],[77,-34]],jaw:7,tilt:-26,ear:5,tail:[190,200,208,214]},cut([3,-91,53,72])),
      pose(6,{c:[8,-62],n:[22,-84,-96],tilt:-34,jaw:4,ear:3}),pose(9,{tilt:-8})),
    hurt:clip(pose(5,flinch),pose(6,{...hurt,bc:[5,-59],c:[-6,-56],tilt:-12,jaw:4,ear:4})),
    reel:clip(pose(6,flinch),pose(7,{...hurt,tilt:-50,bc:[-12,-54],c:[-14,-52]}),pose(10,{...low,tilt:22,jaw:6,ear:5,head:[13,-2]}),pose(5,{tilt:8})),
    death:clip(pose(6,{...flinch,tilt:-62,jaw:10,c:[-13,-58]}),pose(6,{...hurt,bc:[-12,-54],bhip:[-7,-36],c:[-8,-46],hip:[-10,-28],fold:.5,n:[-28,-20,100],tilt:-34}),
      pose(6,{...low,bc:[9,-40],bhip:[-9,-23],c:[8,-30],hip:[-10,-23],tilt:24,jaw:8,ear:6,head:[14,-2],n:[20,-13,0],a:[36,-13,0],tail:[150,160,172,186]}),
      pose(6,{...pile,jaw:8,tail:[140,152,170,186]}),pose(4,{...pile,c:[12,-29],bc:[12,-18],head:[15,0],tilt:6,jaw:6,tail:[160,170,182,190]}),pose(30,pile)),
  };
  if(b.special==='frenzy')clips.frenzy=clip(pose(5,low),wind,cross,pose(5,after),
    pose(4,{...after,a:[50,-58,-34],arc:[[26,-10],[81,-18],true]},cut([9,-66,54,50])),
    pose(5,{...up,up:false,tilt:-30,n:[10,-94,-66]}),pose(10,{...up,up:false,tilt:-38,jaw:9,n:[13,-94,-70],glint:true,tail:[188,202,218,230],ear:6}),
    slam,pose(12,low));
  // the volley: reared back, then the breath thrown forward; the spit rocks him back on his heels (his own recoil)
  if(b.special==='volley')clips.volley=clip(pose(6,low),pose(7,up),pose(18,{...up,glint:true,ear:6,sash:-10,tail:[150,166,182,200]},tell),
    pose(6,{c:[11,-58],jaw:10,tilt:6,ear:6,glint:true,sash:-8},{ev:'ice',pt:'mouth'}),
    pose(7,{c:[-6,-60],bc:[-12,-54],head:[13,-9],jaw:6,tilt:-16,ear:5,n:[-18,-40,110],a:[24,-44,40],sash:-4,tail:[176,170,168,172]}),pose(9,{}));
  if(b.special==='nightfall')clips.nightfall=clip(pose(5,rear),pose(18,coil(low,{n:[-2,-14,62]}),tell),
    pose(6,rush,cut([8,-70,55,47])),
    pose(5,{...after,fn:[-31,-15],ff:[19,-4],speed:true},{hit:[4,-52,49,44]}),
    pose(5,{...after,fn:[-19,-7],ff:[22,-3],a:[48,-63,-35],arc:[[23,-11],[78,-20],true],speed:true},cut([0,-71,60,61])),
    pose(10,{...low,sash:-12}),pose(6,{}));
  return clips;
}
// ---------------------------------------------------------------- the Gallowswood lycans, on this body
// The Lycan (the greyfang's coat) and the Moonhowler (the nightmane's) as the woods' own kinds: every clip that
// src/foes/lycans.js plays, frame for frame and tick for tick as the old drawings had them, the same blow frames, boxes
// and speeds (tools/art/foes/lycans.mjs bakes them into foe_lycans beside the whelp).
// A gait timed for those clips: frames of the given lengths, the body carried `speed` px a tick. A foot is planted for
// `duty` of the cycle and slides back exactly as far as the body goes in that time, so it never skates; the run's duty
// is under a half, so it has its moments off the ground.
function paced(run,durs,speed,z,duty){
  const T=durs.reduce((s,v)=>s+v,0),S=speed*T*duty/z,lift=run?17:9;
  const foot=ph=>{
    ph=((ph%1)+1)%1;
    if(ph<duty){const f=ph/duty;return [S/2-S*f,0,f<.7?0:(f-.7)/.3*20];}
    const u=(ph-duty)/(1-duty);
    return [S*(u-.5),-Math.sin(u*Math.PI)*lift,45-u*65];
  };
  let acc=0;
  return {loop:true,speed,frames:durs.map(d=>{
    const ph=acc/T,a=ph*Math.PI*2,x=Math.cos(a),y=Math.round(Math.cos(2*a)*2),dy=run?-y:y;
    acc+=d;
    const paw=k=>[7+k*x*(run?26:18),-30-Math.round(10*Math.max(0,k*x)**2)+Math.round(5*Math.max(0,-k*x)),53-k*x*30];
    return pose(d,{hip:[-6,-35+dy],c:[run?12:6,(run?-54:-59)+dy],bc:[run?12:6,(run?-54:-59)+y],bhip:[-6,-35+y],fn:foot(ph),ff:foot(ph+.5),
      n:paw(-1),a:paw(1),head:[14+Math.round(Math.sin(a)*1.5),-7-Math.round(dy*.5)],sash:-8+dy*2+Math.round(Math.sin(a)*3),
      tilt:(run?8:3)+Math.round(Math.sin(2*a-.9)*(run?5:4)),ear:(run?3:0)+Math.max(0,Math.round(Math.sin(2*a-1.8)*2)),jaw:run?4:1+(Math.sin(a)>.5?1:0),
      tail:tail.map((v,j)=>v+(run?14:0)+Math.round(Math.sin(a-j*.65)*8))});
  })};
}
// o: z the breed's size; walk, run (px a tick); old: the Moonhowler (a two-fisted smash for the rake, no bite, dash or
// rising claw); the boxes of the old clips
function lycanClips(o){
  const W=[10,11,10,11,10,11,10,11],z=o.z;
  const idle=loop([[14,0,0,1,0],[10,-1,0,1,0],[14,-2,2,2,1],[10,-1,2,1,0]].map(([d,y,t,jaw,ear],i)=>pose(d,{
    hip:[-7,-36+y],c:[5,-59+y],head:[14,-7],jaw,ear,tilt:t,n:[16,-27+y,40],a:[34,-39+y,26+y],sash:4+y,
    tail:tail.map((v,j)=>v+Math.round(Math.sin(i*1.57-j*.65)*9))})));
  const spring={...low,c:[9,-57],hip:[-11,-42],n:[38,-48,8],a:[43,-60,-12],fn:[-35,-21],ff:[5,-19],tail:[178,188,198,211]};
  const reach={...swipe,arc:undefined,n:[50,-37,8],a:[22,-25,60],jaw:6,tilt:14};
  // the rake: drawn back, the claw cocked behind the shoulder and held (the tell, its glint), across him, the reach
  // held, back
  const rake={hit:[3,4],box:o.rakeBox,frames:[pose(5,{...rear,n:[-26,-47,-45],tilt:-4,jaw:3}),pose(11,rear),pose(6,coil(rear)),
    pose(3,swipe),pose(8,reach),pose(10,after),pose(8,{tilt:5,tail:[170,186,204,222]})]};
  // the Moonhowler's smash: both fists up, held over his head (the tell), deeper with the glint, down through the arc
  // into the ground, and up off it
  const fists=(t,n,a,x={})=>({...up,up:false,tilt:t,n,a,...x});
  // (the fists go up behind the head, never across the muzzle)
  const smash={hit:[3,4],box:o.rakeBox,frames:[pose(5,fists(-12,[-16,-80,-112],[-2,-78,-96],{jaw:3})),pose(12,fists(-26,[-10,-98,-96],[4,-97,-86])),
    pose(6,fists(-34,[-13,-99,-104],[2,-98,-92],{jaw:9,glint:true,tail:[188,202,218,230],ear:6})),
    pose(3,{...low,c:[14,-39],n:[39,-14,23],a:[46,-13,20],jaw:8,arc:[[6,-90],[68,-71]]}),pose(8,{...low,c:[14,-38],n:[40,-12,16],a:[47,-11,14],jaw:6,ear:5}),
    pose(10,{...low,c:[10,-44],hip:[-8,-27],n:[30,-18,30],a:[42,-20,20],fold:.5,jaw:3}),pose(8,{tilt:5,tail:[170,186,204,222]})]};
  // the bite: low, the jaws wide in the tell, in, shut, and the shake as it lets go
  const bite={hit:[2,3],box:o.biteBox,frames:[pose(6,low),pose(14,coil(low,{jaw:10,tilt:-12})),
    pose(3,{...low,c:[19,-38],head:[21,-4],jaw:2,tilt:8,ear:6,speed:true}),pose(7,{...low,c:[17,-37],head:[19,-2],jaw:0,tilt:18,ear:4}),
    pose(10,{...low,c:[13,-39],head:[16,-4],jaw:3,tilt:10,ear:3}),pose(8,{...low,hip:[-8,-30],c:[7,-50],n:[13,-22,30],a:[34,-28,22],fold:.4,jaw:1,tilt:2})]};
  // the howl: down, the head goes up and back (the glint), the throat works through the held note, down again
  const sing={...up,c:[-7,-67],sash:-10,tilt:-64,jaw:9,ear:5},draw={...sing,c:[-7,-66],jaw:7,tilt:-60,sash:-9};
  const howl={hit:3,frames:[pose(6,low),pose(6,{...up,up:false,tilt:-26,jaw:3}),pose(6,{...up,glint:true,ear:5,sash:-8}),
    pose(10,sing),pose(10,draw),pose(10,sing),pose(10,draw),pose(10,{tilt:-8})]};
  const A={
    idle,move:paced(false,W,o.walk,z,.5),run:paced(true,Array(8).fill(3),o.run,z,.35),
    attack:o.old?smash:rake,...(o.old?{}:{bite}),howl,
    crouch:clip(pose(6,{...low,c:[7,-48]}),pose(10,coil(low))),
    air:{loop:true,hit:[0,1],box:o.airBox,frames:[pose(5,spring),pose(5,{...spring,n:[36,-36,18],tail:[184,196,210,222]})]},
    pland:clip(pose(4,{...low,n:[25,-10,4],tail:[166,158,152,150],sash:8,ear:5}),pose(8,{...low,c:[9,-46],tail:[178,186,196,206],sash:2}),pose(6,{})),
    // the core's hop: crouched with the arms thrown back, rising, falling
    jump:clip(pose(6,{...low,n:[-20,-22,150],a:[-4,-26,140],tail:[188,196,206,216]}),pose(6,{...spring,n:[-27,-20,152]}),pose(6,spring)),
    land:clip(pose(4,{...low,tail:[166,158,152,150],sash:8,ear:5}),pose(6,{...low,c:[9,-50],hip:[-8,-29],fold:.4,tail:[178,186,196,206],sash:2})),
  };
  if(!o.old){
    // the lunge's own drawing: flat out along the floor, the claws past the muzzle, the legs changing over
    const flat={...rush,arc:undefined,c:[20,-45],hip:[-4,-31],head:[16,-4],n:[50,-33,2],a:[42,-38,14],jaw:6,tilt:10,ear:6,sash:-12,tail:[172,176,182,190]};
    A.dash={loop:true,frames:[pose(4,flat),pose(4,{...flat,fn:[6,-7],ff:[-29,-10],c:[20,-46],tail:[174,180,186,194]})]};
    // the rising claw: sunk under him looking up with the claws cocked at the hip (the tell), up through him, held
    // overhead, down
    A.upclaw={hit:[1,2],box:o.upBox,frames:[pose(12,coil(low,{n:[6,-10,-30],tilt:-20})),
      pose(3,{c:[10,-60],n:[35,-80,-57],arc:[[8,-12],[77,-34]],jaw:7,tilt:-26,ear:5,tail:[190,200,208,214]}),
      pose(8,{c:[8,-62],n:[22,-84,-96],tilt:-34,jaw:4,ear:3}),pose(10,{tilt:-8})]};
  }
  A.hurt=clip(pose(3,flinch),pose(8,{...hurt,bc:[5,-59],c:[-6,-56],tilt:-12,jaw:4,ear:4}),pose(5,{tilt:-4,jaw:2}));
  const melt=(n)=>Array.from({length:3},(_,j)=>pose(n,pile,{o:{melt:(j+1)/4}}));
  A.death=clip(pose(5,{...flinch,tilt:-62,jaw:10,c:[-13,-58]}),pose(7,{...hurt,bc:[-12,-54],bhip:[-7,-36],c:[-8,-46],hip:[-10,-28],fold:.5,n:[-28,-20,100],tilt:-34}),
    pose(6,{...low,bc:[9,-40],bhip:[-9,-23],c:[8,-30],hip:[-10,-23],tilt:24,jaw:8,ear:6,head:[14,-2],n:[20,-13,0],a:[36,-13,0],tail:[150,160,172,186]}),
    pose(30,pile),...melt(5));
  return A;
}
// -> { kind: {meta clips}, ... } added to `atlas` under the frame prefix `ly`
export function lycanCast(atlas){
  const cast={
    lycan:[breeds.greyfang,{z:1,walk:.417,run:2.6,rakeBox:[6,-70,46,67],biteBox:[20,-46,52,33],airBox:[-3,-58,49,49],upBox:[-8,-106,38,66]}],
    moonhowler:[breeds.nightmane,{z:breeds.nightmane.z,old:true,walk:.542,run:2.8,rakeBox:[6,-112,58,112],airBox:[-4,-70,60,60]}],
  };
  const defs={},spec={};
  for(const [id,[b,o]] of Object.entries(cast)){spec[id]=lycanClips(o);defs[id]={anims:()=>spec[id],draw:(p,x)=>render(b,p,x)};}
  const {meta}=bakeFamily('ly',defs,atlas);
  // the game reads these clips as the woods' lycans always had them: hit frame indices and one box, no events
  for(const [id,clips] of Object.entries(spec))for(const [nm,c] of Object.entries(clips)){
    const m=meta.kinds[id][nm],out={frames:m.frames,dur:m.dur,loop:m.loop};
    for(const k of ['hit','box','speed'])if(c[k]!==undefined)out[k]=c[k];
    meta.kinds[id][nm]=out;
  }
  for(const kind of Object.values(meta.kinds))kind._relief=false;
  return meta.kinds;
}
export function bake(){
  const defs={};
  for(const [name,b] of Object.entries(breeds)){
    const moves=clips(b),z=b.z||1;
    // a smaller breed's blows reach as far as its arms do
    if(z!==1)for(const m of Object.values(moves))for(const fr of m.frames)if(Array.isArray(fr.hit))fr.hit=fr.hit.map(v=>Math.round(v*z));
    defs[name]={anims:()=>moves,draw:p=>render(b,p),extra:(_,meta)=>{
      // Stable width, height follows the shoulders. Keep tucked feet clear.
      for(const [key,move] of Object.entries(moves)){
        // `bc`/`bhip` keep the hurt box where it was when a pose's drawing moves the trunk.
        meta.kinds[name][key].body=move.frames.map(({p})=>{
          const c=p.bc||p.c,hip=p.bhip||p.hip;
          return [Math.round((c[0]+hip[0])*.5*z),Math.round((c[1]-15)*z),Math.round(Math.max(p.fn[1],p.ff[1])*z)];
        });
      }
    }};
  }
  // The coat is modelled lock by lock under the one light, so the shared engraving pass leaves it as painted (on top
  // of the locks it scatters single pixels).
  const out=bakeFamily('mf',defs,new Atlas(2040),{shots:{ice:angles(16,(L,q,u)=>{
    const {fill,line}=pen(L,q,u);
    fill(S[3],[-12,-3],[0,-4],[8,0],[0,4],[-8,2],[-4,0]);
    fill(FG.frost[3],[-10,-2],[0,-3],[7,0],[-2,1]);
    line(FG.frost[5],-4,-2,6,0);
    line(FG.frost[4],-2,2,5,0);
  },30)}});
  for(const kind of Object.values(out.meta.kinds))kind._relief=false;
  return out;
}

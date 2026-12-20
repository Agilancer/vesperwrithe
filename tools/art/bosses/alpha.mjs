import {bench} from './_relics.mjs';
// Vargan, the Crownless. All lengths are in Straker's stage pixels.
// +X faces the prey. On a wall the origin rides 52 px inside the stone.
import {Atlas} from '../px.mjs';
import {HERO,FOES_BEASTS as B} from '../palette.mjs';
import {Frame,FG,INK,add,sub,unit,perp,ikp,f,bakeFamily,bayer} from '../foes/_garrison.mjs';

const R=FG.black,M=FG.steel,G=FG.brass,W=FG.wine,E=B.ember,I=B.tusk;
const vector=d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)];
const mix=(a,b,t)=>add(a,sub(b,a),t);
function pen(L,o,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(o,u,x),v,y);
  const poly=(c,...xy)=>L.poly(Array.from({length:xy.length/2},(_,i)=>at(xy[i*2],xy[i*2+1])),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {at,poly,line};
}
// Long guard hairs over a shorter undercoat. The tips fork on the dark side.
function lock(L,a,b,w,r,shade=0){
  const d=Math.hypot(...sub(b,a)),u=unit(a,b),v=perp(u);
  const {poly,line}=pen(L,a,u,v[1]+.55*v[0]>0?[-v[0],-v[1]]:v);
  const t=d*.54;
  poly(r[2-shade],-2,0,2,-w,t,-w*.8,d,0,d*.72,0,d*.91,w*.61,t,w,d*.28,w*.8,0,w*.35);
  poly(r[3-shade],0,-1,4,-w,t,-w*.6,d,0,t,0,d*.7,w*.51,2,w*.35);
  poly(r[4-shade],2,w*.15,t,w*.19,d*.89,w*.6,t,w,0,w*.53);
  line(r[5-shade],3,w*.58,t,w);
  line(r[4-shade],t,w,d*.87,w*.57);
}
// Old claw furrows raked across a limb: a dark lip, the raw line and a pale healed edge.
function furrows(L,a,b,x0,n,far=0,len=1){
  const u=unit(a,b),v=perp(u);
  const {line}=pen(L,a,u,v[1]+.55*v[0]>0?[-v[0],-v[1]]:v);
  for(let i=0;i<n;i++){
    const x=x0+i*6,k=(i===1?9:7)*len;
    line(W[1],x-1,-k+1,x+k*.9-1,k);line(W[3-far],x,-k+1,x+k*.9,k);line(W[4-far],x+1,-k+2,x+k*.6,k*.4);
  }
}
function muscle(L,a,b,w,far){
  const u=unit(a,b),v=perp(u),d=Math.hypot(...sub(b,a));
  const {poly,line}=pen(L,a,u,v[1]+.55*v[0]>0?[-v[0],-v[1]]:v);
  poly(R[2-far],-4,-w*.45,d*.35,-w,d,-w*.48,d+4,1,d,w*.6,d*.33,w,-4,w*.6);
  poly(R[3-far],-3,-2,d*.27,-w*.55,d*.72,-w*.46,d-2,-2,d-5,w*.33,d*.45,w*.9,2,w*.62);
  poly(R[4-far],-2,w*.4,d*.31,w*.15,d*.68,w*.28,d*.38,w,1,w*.63);
  line(M[4-far],0,w*.63,d*.32,w);
  line(R[2-far],d*.38,-w*.52,d*.7,-2);
  // The moon: a lit facet on the crest of the muscle and a hard rim along its upper edge.
  if(d>16){
    poly(R[5-far],3,w*.62,d*.26,w*.42,d*.5,w*.5,d*.37,w*.9);
    line(M[5-far],d*.1,w*.78,d*.34,w);
    line(M[4-far],d*.4,w*.95,d*.6,w*.52);
  }
}
function skull(L,q,p){
  const {at,poly,line}=pen(L,q,vector(p.pitch)),j=p.jaw;
  // Far ear and throat, the open maw and the lower canines.
  poly(R[2],-7,-7,-9,-26,2,-17,6,-7);
  line(M[4],-9,-26,0,-16);
  poly(INK,-12,1,26,1,19,8+j,2,12+j,-9,8);
  poly(W[2],-6,3,5,5,15,8+j,-2,9+j);
  line(W[4],-1,7,10,7+j);
  poly(M[2],-12,2,1,8+j,23,5+j,19,12+j,6,14+j,-6,13,-12,8);
  poly(M[4],0,8+j,22,5+j,17,10+j,7,12+j);
  line(M[6],9,10+j,17,8+j);
  for(const x of [9,16])poly(I[3],x,8+j,x+2,2+j,x+3,8+j);
  poly(R[2],-19,-8,-10,-16,4,-14,11,-8,13,-4,28,-5,26,2,21,5,3,3,-6,11,-17,10);
  poly(M[3],-19,-7,-10,-15,3,-14,12,-5,3,-7,-6,0,-10,8,-18,4);
  poly(M[5],-16,-9,-7,-15,4,-13,9,-9,0,-11,-10,-5);
  poly(M[4],-1,3,10,-3,25,-4,21,3,10,4,4,2,-7,6);
  poly(M[6],8,0,13,-3,23,-4,16,0,9,2);
  poly(INK,21,-4,27,-6,30,-4,28,0,24,2);
  line(M[4],24,-5,28,-5);
  line(R[2],14,1,17,1);
  for(const [x,n] of [[5,4],[10,8],[16,5],[20,7]]){
    poly(I[1],x,3,x+4,3,x+2,3+n);
    line(I[3],x+1,3,x+2,2+n);
  }
  // Split brow, ember eye and old claw scars.
  poly(INK,-8,-9,2,-6,11,-7,7,-2,1,0,-4,-3);
  if(p.dead){line(R[1],-2,-4,7,-3);line(M[3],-2,-3,6,-2);}
  else{poly(E[2],-3,-6,8,-5,6,-2,1,-2);line(E[4],0,-5,6,-4);line(E[5],3,-5,3,-3);}
  line(M[6],-5,-10,6,-7);
  line(W[4],-3,-14,0,-7);line(W[3],2,-2,4,2);
  if(p.lit){line(E[3],-8,-5,17,-5);line(E[5],3,-9,3,-1);}
  if(p.dead){poly(W[2],8,7+j,16,7+j,21,13+j,15,15+j,9,12+j);poly(W[4],10,8+j,15,8+j,18,12+j,13,12+j);}
  poly(R[3],-15,-6,-25-p.ear,-26,-10,-19,-5,-10);
  poly(W[2],-16,-9,-22-p.ear,-23,-12,-16);
  line(M[6],-24-p.ear,-25,-10,-18);
  line(G[5],-20,-14,-17,-14);line(G[4],-19,-13,-19,-10);
  for(const [x,y,w] of [[-28,5,5],[-24,15,6],[-15,20,5]])lock(L,at(-8,-2),at(x,y),w,M);
  if(p.crown===undefined)diadem(L,q,vector(p.pitch));
}
// A broken antler diadem with a garnet over the bridge of the nose: the hind tine is sheared to a split stump.
function diadem(L,q,u,v){
  const {poly,line}=pen(L,q,u,v);
  poly(G[2],-12,-12,-15,-18,-13,-16,-11,-19,-9,-17,-5,-28,-2,-18,4,-23,4,-15,9,-14,6,-9,-2,-13);
  line(G[5],-12,-13,-4,-16);line(G[6],-5,-27,-7,-17);
  line(G[4],-5,-24,-3,-16);line(G[5],3,-22,1,-15);
  line(G[5],-4,-16,7,-12);line(G[3],-10,-12,-3,-14);
  line(G[6],-14,-17,-13,-15);line(G[1],-11,-18,-11,-14);
  poly(E[2],-3,-16,0,-19,3,-15,0,-12);line(E[5],-1,-16,0,-18);
}
function fetter(L,a,z,w,d){
  const {poly,line}=pen(L,z,unit(a,z));
  poly(G[1],-17,-w,-5,-w-1,-1,0,-4,w,-17,w-1,-14,0);
  poly(G[3-d],-14,-w,-8,-w,-5,-1,-8,w-1,-14,w-1,-11,0);
  for(const x of [-16,-7]){
    line(G[4-d],x,-w,x+3,0);line(G[5-d],x+3,0,x,w-1);
    line(G[6-d],x+2,-3,x+3,1);
  }
  poly(G[2],-14,-3,-10,-6,-6,-2,-10,2);
  line(G[6-d],-13,-3,-10,-5);line(G[4-d],-10,-5,-7,-2);
  line(E[3-d],-10,-3,-10,-1);
  line(G[2],-12,-6,-9,0);line(G[5-d],-12,4,-11,6);
}
function arm(part,p,d){
  const root=add(p.c,d?[13,2]:[-12,0]),[x,y,angle]=d?p.far:p.paw;
  const {mid:k,end:z}=ikp(root,[x,y],35,38,p.wall&&y>root[1]?-1:1);
  part(root,(L,q)=>{
    const el=add(q,sub(k,root)),hand=add(q,sub(z,root));
    muscle(L,q,el,14,d);muscle(L,el,hand,12,d);
    const u=unit(el,hand);
    if(d)furrows(L,q,el,9,2,1,.8);else furrows(L,el,hand,3,2,0,.7);
    lock(L,add(el,u,8),add(el,[-13,-7]),6,R,d);
    lock(L,add(el,u,14),add(el,[-15,5]),6,R,d);
    fetter(L,el,hand,11,d);
    const {poly,line}=pen(L,hand,vector(angle));
    poly(R[2-d],-4,-6,4,-10,14,-8,17,3,9,9,0,7);
    poly(R[4-d],0,-7,7,-9,15,-6,11,1,1,2);
    for(let i=0;i<4;i++){
      const y=i*5-8,n=[20,24,23,18][i];
      poly(R[3-d],5,y,10,y-3,n-6,y-2,n-5,y+2,11,y+3);
      line(M[5-d],8,y-2,n-7,y-2);
      poly(p.tell?E[3-d]:I[1],n-7,y-2,n,y,n+1,y+6,n-3,y+2,n-7,y+1);
      line(p.tell?E[5-d]:I[d?2:3],n-6,y-2,n,y);line(p.tell?E[4-d]:I[3-d],n,y,n+1,y+5);
    }
    line(M[5-d],0,-8,8,-10);line(M[6-d],8,-10,13,-9);
    line(I[2],2,7,6,13);line(I[3],6,13,12,12);
  });
  return add(z,vector(angle),24);
}
function leg(part,p,d){
  const root=add(p.hip,[d?8:-7,0]),toe=d?p.back:p.foot;
  const hock=add(toe,p.wall?[17,7]:[-14,p.low?-11:-20]);
  const {mid}=ikp(root,hock,36,33,p.down&&!d?1:-1);
  part(root,(L,q)=>{
    const knee=add(q,sub(mid,root)),h=add(q,sub(hock,root)),t=add(q,sub(toe,root));
    muscle(L,q,knee,16,d);muscle(L,knee,h,10,d);
    if(!d)furrows(L,q,knee,11,3);
    lock(L,add(knee,[-3,-4]),add(knee,[-18,9]),8,R,d);
    muscle(L,h,add(t,p.wall?[5,0]:[0,-5]),7,d);
    const rim=pen(L,knee,unit(knee,h));
    rim.line(M[4-d],0,5,8,7);rim.line(M[3-d],8,7,17,6);
    const heel=pen(L,h,unit(h,t));
    heel.line(M[4-d],-2,4,5,6);heel.line(M[3-d],5,6,11,4);
    const {poly,line}=pen(L,t,vector(p.wall?90:0));
    poly(R[2-d],-8,-2,-6,-9,1,-12,12,-7,16,-1,-8,-1);
    line(M[4-d],-4,-8,4,-10);
    for(let x=0;x<14;x+=5){
      line(R[4-d],x,-7,x+4,-5);line(I[2-d],x+3,-5,x+6,-1);
    }
  });
}
function tail(part,p){
  part(p.hip,(L,q)=>{
    const s=[q];
    for(const a of p.tail)s.push(add(s.at(-1),vector(a),20));
    const pt=(t,w)=>add(mix(s[Math.floor(t)],s[Math.min(4,Math.floor(t)+1)],t%1),perp(vector(p.tail[Math.min(3,Math.floor(t))])),w);
    const tuft=(c,...path)=>L.poly(path.map(([x,y])=>pt(x,y)),c);
    tuft(R[2],[0,-6],[1,-10],[2,-13],[2.8,-12],[2.5,-16],[3.6,-8],[4,0],[3.4,3],[3.7,9],[2.9,8],[2,13],[1.4,9],[.8,9],[0,5]);
    tuft(R[3],[0,-1],[1,-5],[2,-6],[3,-10],[4,0],[2.5,5],[1.6,2],[.8,6]);
    tuft(R[4],[0,3],[1,4],[2,1],[1.7,5],[3,3],[2,12],[1,7]);
    tuft(R[5],[.9,6],[1.7,6],[2.3,9],[2,11]);
    tuft(R[3],[1.1,-6],[2,-11],[2.4,-10],[1.8,-6]);
    tuft(M[4],[2.1,2],[3,-6],[2.8,-2],[3.6,-6],[4,0],[3.2,2],[3.6,8],[2.6,6],[2.9,3]);
    tuft(M[5],[2.4,6],[3.4,1],[3.2,4],[3.6,8]);
  });
}
function body(part,p){
  part(p.c,(L,q)=>{
    const hip=add(q,sub(p.hip,p.c));
    muscle(L,hip,q,22,0);
    // Three old furrows raked across the flank, and the cut of the belly under the ribs.
    const flank=pen(L,hip,unit(hip,q));
    for(let i=0;i<3;i++){
      const x=6+i*10;
      flank.poly(R[3],x,7,x+8,6,x+9,15-i,x+1,17-i);
      flank.line(R[4],x,7,x+8,6);flank.line(R[1],x+9,6,x+10,16-i);
    }
    for(let i=0;i<3;i++){
      const x=9+i*7;
      flank.line(W[1],x-1,3,x+9,17);flank.line(W[3],x,3,x+10,17);flank.line(W[4],x+1,4,x+7,12);
    }
    const {poly,line,at}=pen(L,q);
    poly(R[2],-28,-3,-20,-18,5,-20,24,-9,29,9,12,26,-12,23,-23,13);
    poly(R[4],-24,-3,-16,-14,3,-14,21,-4,18,3,3,9,-7,5);
    for(const [x,y,w] of [[-9,17,8],[4,29,10],[16,22,9],[23,13,7]])
      lock(L,at(x-3,-4),at(x,y),w,M);
    const belt=pen(L,hip);
    belt.poly(W[1],-19,-10,12,-7,20,3,12,19,5,12,0,26,-8,14,-22,19,-17,5);
    belt.poly(W[3],-16,-7,12,-4,13,11,6,5,0,22,-4,9,-16,14,-8,2);
    belt.line(W[4],-16,-4,11,-1);belt.line(W[4],-2,3,0,18);
    belt.line(G[4],-16,-7,12,-3);belt.line(G[5],5,-4,10,-3);
    for(let i=0;i<3;i++){
      const x=1+i*6;
      belt.poly(I[1],x,-1,x+4,0,x+1,9-i);
      belt.line(I[3],x,0,x+1,6-i);
    }
    // Wind-torn sash. On the wall its free end hangs into the room.
    const sx=p.wall||p.turn?1:-1,sy=p.sash;
    const scarf=pen(L,hip,[sx,0],[0,1]);
    scarf.poly(W[2],0,-9,28,sy-7,44,sy+1,66,sy-6,55,sy+3,64,sy+6,42,sy+11,26,sy+2,5,1);
    scarf.line(W[4],2,-8,28,sy-6);scarf.line(W[3],28,sy-6,44,sy+2);
    scarf.line(W[4],44,sy+2,61,sy-4);scarf.line(G[4],45,sy+7,55,sy+4);
  });
}
function mantle(part,p){
  part(p.c,(L,q)=>{
    const {at,poly,line}=pen(L,q);
    const drift=p.sash*.28;
    // A windswept ruff, with overlapping silver hackles.
    for(const [x,y,w] of [[-31,21,9],[-43,17,10],[-56,7,10],[-42,-6,10],[-57,-21,12],[-40,-26,9],[-35,-41,10],[-15,-33,11]]){
      lock(L,at(-6,-8),at(p.wall?x*.62:x,y+drift),w,M,y<-30?-1:0);
    }
    for(const [x,y,w] of [[-27,13,7],[-39,1,7],[-33,-17,8],[-19,-30,7]])
      lock(L,at(0,-10),at(x,y+drift*.5),w,R);
    line(M[5],-21,-16,-10,-12);line(M[4],-24,2,-10,-6);
    line(M[3],-26,3,-15,0);
    // Crescent clasp over a red mantle.
    poly(W[2],-16,-12,-4,-16,17,-6,23,6,12,15,-1,8,-14,-1);
    poly(W[3],-14,-10,2,-10,19,2,5,1,14,10,-4,4);
    line(W[4],-8,-8,8,0);line(G[4],-14,-2,9,13);
    poly(G[3],1,1,4,8,11,10,19,5,17,12,11,16,4,13,0,7);
    line(G[6],1,2,4,10);line(G[5],4,10,11,14);line(G[5],14,12,19,6);
    poly(E[2],6,4,10,-1,14,4,10,10);line(E[5],8,4,10,1);
    for(let i=0;i<4;i++){
      const x=10+Math.round(i*p.sash/8),y=15+i*5;
      line(G[3],x-2,y,x-1,y+4);line(G[5],x+2,y,x+1,y+4);line(G[4],x-1,y+4,x+1,y+4);
    }
    // What is left of the crown he lost hangs from the chain, tines down.
    const x=10+Math.round(p.sash/2),y=35;
    poly(G[1],x-9,y-1,x+9,y-1,x+9,y+8,x+7,y+10,x+5,y+6,x+2,y+6,x,y+15,x-2,y+6,x-4,y+6,x-6,y+12,x-9,y+7);
    poly(G[3],x-8,y,x+8,y,x+8,y+7,x+7,y+8,x+5,y+4,x+2,y+4,x,y+13,x-2,y+4,x-4,y+4,x-6,y+10,x-8,y+6);
    poly(G[4],x-8,y,x+8,y,x+8,y+3,x-8,y+3);
    line(G[6],x-7,y,x+2,y);line(G[5],x-7,y+1,x+6,y+1);line(G[5],x,y+5,x,y+11);line(G[5],x-6,y+5,x-6,y+8);
    poly(E[2],x-2,y+1,x+2,y+1,x,y+4);line(E[4],x-1,y+1,x+1,y+1);
  });
}
// Three claws' wake: a white rim where the points went, a pale band, the hot body and a dithered inside edge;
// the first third is only a broken tail.
function trail(L,a,b,c){
  const m=mix(a,c,.5),N=260;
  for(let i=-1;i<=1;i++){
    const shift=[i*9,i*7];
    for(let j=0;j<=N;j++){
      const t=j/N,q=add(mix(mix(a,b,t),mix(b,c,t),t),shift);
      const tan=sub(mix(b,c,t),mix(a,b,t)),l=Math.hypot(...tan)||1;
      let n=[-tan[1]/l,tan[0]/l];
      if((b[0]-m[0])*n[0]+(b[1]-m[1])*n[1]<0)n=[-n[0],-n[1]];
      const w=t<.33?1+t*4:Math.min(7,1.5+(t-.2)*8.5)*(t>.94?(1.04-t)*10:1);
      for(let k=0;k<=w;k+=.5){
        const x=Math.round(q[0]-n[0]*k),y=Math.round(q[1]-n[1]*k);
        if(t<.33){if(bayer(x>>1,y>>1)<t*2.4)L.px(x,y,E[k<1?4:3]);continue;}
        const s=k/w;
        if(k<1.2)L.px(x,y,t>.5?I[3]:E[5]);
        else if(s<.45)L.px(x,y,E[5]);
        else if(s<.78)L.px(x,y,E[4]);
        else if(bayer(x,y)<.55)L.px(x,y,E[3]);
      }
    }
  }
}
// The glint on a held blow: a four-pointed star at the claws or the fangs.
function glint(L,q){
  const [x,y]=q.map(Math.round);
  for(let k=1;k<=7;k++)for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
    L.px(x+u*k,y+v*k,k<5?I[3]:E[5]);
    if(k<4)L.px(x+u*k+(v?1:0),y+v*k+(u?1:0),E[5]);
  }
  for(let k=2;k<=3;k++)for(const [u,v] of [[1,1],[-1,1],[1,-1],[-1,-1]])L.px(x+u*k,y+v*k,E[4]);
  L.rect(x-1,y-1,3,3,I[3]);
}
// A three-pointed lunar seal, tinged with the coat of the wolf about to arrive.
function seal(L,o,p){
  const r=[E,FG.frost,FG.starfire][p.call],k=p.flare;
  const {line,poly}=pen(L,add(o,[40,-161-k*5]));
  const light=r.at(-1);
  for(const sign of [-1,1]){
    const a=pen(L,add(o,[40,-161-k*5]),[sign,0],[0,1]);
    a.poly(r[2],0,7,9,5,17,-2,21,-15,22,-2,17,8,8,14,0,15);
    a.line(r[3],0,7,9,5);a.line(light,9,5,17,-2);a.line(light,17,-2,21,-15);
    a.line(r[3],1,13,10,11);
    a.line(r[2],13+k*4,-14,18+k*4,-21);
    a.line(r[3],26+k*4,0,28+k*4,-3);
  }
  poly(r[2],0,-17,-4,-6,0,2,4,-6);
  line(light,0,-14,0,-1);line(light,-6,-6,6,-6);
  line(r[3],0,12,0,20);
}
function render(p){
  const frame=new Frame(352,280,164,221);
  const part=(q,fn)=>frame.part((L,T)=>fn(L,T(q)),{sep:INK});
  if(p.flare)frame.part((L,T)=>seal(L,T([0,0]),p));
  tail(part,p);leg(part,p,1);
  const a=arm(part,p,1);
  body(part,p);leg(part,p,0);
  const n=arm(part,p,0);
  mantle(part,p);
  const h=add(p.c,p.head);
  part(h,(L,q)=>skull(L,q,p));
  if(!p.wall&&!p.rush){
    // Flatten the loaded heel and the folded haunch at the floor.
    frame.img.d.fill(0,frame.oy*frame.w);
  }
  if(p.arc)frame.part((L,T)=>trail(L,T(p.arc[0]),T(p.arc[1]),T(p.arc[2]?a:n)));
  if(p.tell)frame.part((L,T)=>glint(L,T(p.fang?add(h,vector(p.pitch),22):add(n,[-3,0]))));
  if(p.crown)frame.part((L,T)=>{
    const [x,y,a,flip]=p.crown,u=vector(a);
    diadem(L,T([x,y]),u,flip?[u[1],-u[0]]:undefined);
  });
  if(p.rush&&!p.turn)frame.part((L,T)=>{
    for(let i=0;i<4;i++){
      const q=T(add(p.c,[-24+i*4,8*i-10]));
      L.line(...q,...add(q,[-73+i*8,-p.rush]),M[3]);
      L.line(...q,...add(q,[-35+i*4,-p.rush*.5]),M[5]);
    }
  });
  frame.pts={eye:add(h,vector(p.pitch),4)};
  const clasp=bench(frame.img,frame.P(p.c));
  const leather=HERO.leather;
  clasp.fill(INK,-14,-7,-6,0,9,4,14,1,11,9,2,10,-3,15,-5,9,-12,7);
  clasp.fill(leather[2],-12,-4,-6,1,11,5,9,8,-3,7,-10,4);
  clasp.line(leather[3],-12,-5,-6,1,9,5);
  const swing=3*Math.sin(p.sash*.3);
  clasp.line(M[2],-5,7,-8+swing,13,-6+swing,18,swing,20);
  clasp.line(M[3],-4,7,swing+2,11,swing+2,15);
  clasp.line(M[4],-7+swing,12,-6+swing,10)
  frame.finish({color:INK,selout:false});
  return frame;
}
const tailAngles=[152,169,188,208];
const base={c:[7,-99],hip:[-13,-58],head:[26,-11],pitch:6,ear:0,jaw:3,sash:2,
  paw:[-11,-41,59],far:[55,-64,30],foot:[-24,0],back:[29,0],tail:tailAngles};
const pose=(ticks,p={},ev,hit)=>f(ticks,{...base,...p},{ev,hit,pt:'eye'});
const clip=(...frames)=>({frames}),loop=frames=>({frames,loop:true});
const low={c:[11,-62],hip:[-14,-39],head:[26,-6],paw:[16,-21,14],far:[55,-31,25],low:true,jaw:6,sash:9,tail:[166,178,191,205]};
const pull={c:[-11,-105],hip:[-19,-60],paw:[-60,-157,-59],far:[48,-76,28],jaw:10,sash:-8,ear:3};
const up={c:[-9,-114],hip:[-11,-67],pitch:-52,head:[14,-16],jaw:15,paw:[-49,-63,138],far:[49,-75,29],sash:-9};
const swipe={c:[28,-80],hip:[-5,-50],paw:[83,-51,10],far:[34,-41,60],jaw:9,sash:-22,arc:[[-18,-153],[117,-164]]};
const finish={c:[26,-73],hip:[-4,-47],paw:[72,-30,25],far:[46,-57,-5],sash:-12,ear:4};
const slam={...low,c:[24,-57],paw:[69,-15,10],far:[51,-13,6],arc:[[14,-156],[107,-104]],sash:-16};
const raised={...up,pitch:7,paw:[4,-166,-73],far:[41,-154,-55],head:[23,-8]};
const fall={...low,down:true,hip:[-19,-22],c:[14,-27],head:[28,2],pitch:15,paw:[43,-12,0],far:[68,-10,0],
  foot:[-48,0],back:[20,0],tail:[183,175,180,193],sash:8};
const wall={c:[-3,-84],hip:[-9,-46],head:[22,-12],wall:true,pitch:17,foot:[-52,-12],back:[-52,-38],
  paw:[-30,-141,-149],far:[-30,-104,163],jaw:6,tail:[93,86,67,57],sash:20};
const dive={c:[11,-69],hip:[-27,-81],head:[26,-4],pitch:29,paw:[64,-21,34],far:[76,-48,22],
  foot:[-67,-57],back:[-43,-33],tail:[178,182,193,207],jaw:13,sash:-15,rush:29};
const recoil={...pull,pitch:-22,c:[-23,-87],paw:[-46,-37,128],far:[22,-52,31],jaw:12,ear:5};
function steps(wallRun){
  return loop(Array.from({length:12},(_,i)=>{
    const th=i*Math.PI/6,y=Math.round(Math.cos(th*2)*3);
    function step(j){
      const k=(i+j)%12;
      return k<6?[18-6*k,0]:[6*(k-9),Math.round(-14*Math.sin((k-6)*Math.PI/6))];
    }
    if(wallRun){
      const pad=(j,h,offset)=>{const [t,l]=step(j);return [offset-l,h-t];};
      return pose(2,{...wall,c:[-4+y,-88],foot:pad(0,-12,-52),back:pad(6,-26,-52),
        paw:[...pad(6,-135,-30),-148],far:[...pad(0,-105,-30),165],sash:20+y,
        tail:wall.tail.map((a,k)=>a+Math.round(9*Math.sin(th-k)))});
    }
    const x=Math.cos(th);
    return pose(2,{hip:[-10,-58+y],c:[15,-92+y],paw:[8-44*x,-44-20*x*x,58+x*45],
      far:[24+43*x,-49-17*x*x,55-x*40],foot:step(0),back:step(6),sash:-16+y,
      head:[26,-11+Math.round(2*Math.sin(th*2+.9))],jaw:4+Math.round(2*Math.sin(th*2)),ear:y>1?2:0,
      tail:tailAngles.map((a,k)=>a+10+Math.round(7*Math.sin(th-k)))});
  }));
}
function moves(){
  const wind=pose(23,{...pull,lit:true,tell:true},'tell');
  const cut=pose(5,swipe,'cut',[8,-107,103,75]);
  const land=pose(7,slam,'slam',[-14,-56,110,55]);
  const guard=pose(22,{...low,lit:true,tell:true},'tell');
  const howl=pose(12,{...up,lit:true},'call');
  return {
    idle:loop([0,1,2,3,2,0,-1,-2].map((y,i)=>pose(6,{c:[7,-99+y],head:[26,-11-Math.round(y*.5)],
      paw:[-11+y,-41+y,59-y],far:[55,-64+y,30+y],ear:i===3?2:0,jaw:i>3?3:5,sash:3+y,
      tail:tailAngles.map((a,k)=>a+Math.round(8*Math.sin(i*.785-k*.75)))}))),
    run:steps(false),
    howl:clip(pose(9,low),pose(8,{...up,pitch:-22}),howl,pose(14,{...up,ear:5,sash:-17}),pose(9,{})),
    summon:clip(pose(11,low),pose(9,{...up,pitch:-16}),pose(17,up),howl,
      pose(14,{...up,ear:4,sash:-17}),pose(11,{...up,pitch:-27}),pose(12,{})),
    rend:clip(pose(7,low),wind,cut,pose(9,finish),
      pose(7,{...finish,far:[82,-89,-41],arc:[[19,-10],[140,-14],true]},'cut',[9,-107,97,100]),pose(15,pull),pose(9,{})),
    uppercut:clip(pose(6,low),guard,pose(6,{c:[15,-97],paw:[61,-133,-62],arc:[[11,-13],[128,-36]],jaw:11},'cut',[6,-148,90,131]),
      pose(10,{...up,paw:[25,-156,-88]}),pose(14,{})),
    crush:clip(pose(9,pull),pose(24,{...raised,lit:true,tell:true},'tell'),land,pose(17,low),pose(10,{})),
    maul:clip(pose(6,low),pose(22,{...low,jaw:16,pitch:-14,lit:true,tell:true,fang:true},'tell'),
      pose(6,{...low,c:[32,-55],head:[32,-3],jaw:16,pitch:13},'cut',[25,-68,68,45]),
      pose(8,{...low,c:[32,-55],head:[32,-3],jaw:0,pitch:13}),pose(16,low)),
    rush:clip(pose(8,pull),guard,pose(9,{...swipe,foot:[-52,-14],back:[12,-10],rush:4},'cut',[0,-90,109,64]),
      pose(7,{...finish,foot:[-39,-16],back:[29,-4],rush:3},null,[2,-64,92,58]),pose(16,low)),
    mount:clip(
      pose(5,{...low,turn:true,tail:[144,115,43,-26],sash:10}),
      pose(4,{turn:true,c:[0,-82],hip:[-11,-48],paw:[-22,-111,-126],far:[36,-48,47],
        foot:[-25,0],back:[22,0],tail:[143,113,46,-22],sash:9}),
      pose(3,{...wall,tail:[134,78,20,-12],hip:[-6,-54],foot:[-37,-15],back:[-7,-8],
        paw:[-29,-146,-146],far:[-9,-85,167]}),
      pose(3,{...wall,tail:[117,90,39,13],hip:[-4,-55],foot:[-52,-31],back:[-28,-17],paw:[-30,-136,-146]}),
      pose(4,{...wall,tail:[98,84,55,34],foot:[-52,-21],back:[-46,-12],paw:[-30,-126,-146]})),

    climb:steps(true),
    perch:clip(pose(9,wall),pose(23,{...wall,c:[-7,-73],lit:true,tell:true,paw:[18,-47,57],far:[-30,-128,-151],jaw:14},'tell')),
    leap:clip(pose(3,{...wall,c:[8,-80],hip:[-11,-64],paw:[29,-51,33],far:[55,-82,8],
        foot:[-52,-52],back:[-52,-23],tail:[104,91,69,61],sash:15}),
      pose(3,{...dive,turn:true,tail:[126,98,75,61],foot:[-61,-68],paw:[-16,-49,88]}),pose(9,{...dive,pitch:12,far:[83,-70,6]}),
      pose(17,dive,'cut',[17,-71,71,67])),
    impact:clip(land,pose(17,low),pose(9,finish),pose(9,{})),
    hurt:clip(pose(6,recoil),pose(7,pull),pose(8,{})),
    // The diadem is thrown from his head as he goes down and comes to rest ahead of him.
    death:clip(pose(9,recoil),pose(10,up),pose(8,{...up,ear:4,jaw:18}),pose(14,{...low,crown:[78,-66,38]}),
      pose(6,{...fall,crown:[106,-24,115]}),
      pose(5,{...fall,c:[13,-33],crown:[118,9,180,true]}),pose(36,{...fall,jaw:4,ear:5,dead:true,crown:[118,9,180,true]})),
  };
}
export function bake(){
  const set=moves();
  for(let call=0;call<3;call++){
    set['summon'+call]=clip(...set.summon.frames.map((fr,i)=>{
      const flare=[0,0,1,2,3,0,0][i];
      return flare?{...fr,p:{...fr.p,flare,call}}:fr;
    }));
  }
  delete set.summon;
  const result=bakeFamily('crown',{vargan:{anims:()=>set,draw:render}},new Atlas(2048));
  for(const [name,anim] of Object.entries(set)){
    result.meta.kinds.vargan[name].body=anim.frames.map(({p})=>{
      const x=Math.round((p.c[0]+p.hip[0])/2),top=Math.min(p.c[1]-21,p.hip[1]-16);
      const bottom=Math.max(p.foot[1],p.back[1],p.hip[1]+15);
      return [x-36,top,72,bottom-top];
    });
  }
  return result;
}

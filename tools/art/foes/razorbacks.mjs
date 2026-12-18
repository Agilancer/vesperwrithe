// Razorbacks. Feet-relative targets are in pixels, positive height above the floor.
// Both wrists and ankles solve against the moving rib cage and pelvis at bake time.
import { Atlas } from '../px.mjs';
import { FOES_BEASTS as B, ZOMBIE as Z } from '../palette.mjs';
import { Frame, grid, FG, HERO, INK, GORE, add, unit, perp, ikp, f, bakeFamily, angles } from './_garrison.mjs';
import { arcOf, drawSmear } from './_plate.mjs';

const S=FG.steel,G=FG.brass,D=FG.burnish,I=B.tusk,fire=B.ember;
const breeds={
  ironmaw:     { fur:B.ape, hide:B.apeSkin, metal:S, trim:G, eye:fire, design:'bars' },
  chainback:   { fur:B.boar, hide:B.harpySkin, metal:D, trim:S, eye:fire, design:'links' },
  slagmane:    { fur:B.vamp, hide:B.apeSkin, metal:FG.black, trim:G, eye:fire, design:'forge' },
  rimeback:    { fur:B.quill, hide:B.feather, metal:FG.black, trim:S, eye:FG.oath, design:'wings' },
  ossuarch:    { fur:[...Z.fleshB,I[3]], hide:Z.flesh, metal:D, trim:S, eye:FG.oath, design:'dead' },
};
const vec=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
function pen(L,q,u=[1,0],v=perp(u)){
  const at=(x,y)=>add(add(q,u,x),v,y);
  const fill=(c,...pts)=>L.poly(pts.map(t=>at(...t)),c);
  const line=(c,x,y,a,b)=>L.line(...at(x,y),...at(a,b),c);
  return {fill,line,at};
}
// Heavy supraorbital ridge, flattened bridge and a projecting muzzle. Teeth sit
// on two different grids, so roaring opens the jaw without scaling the skull.
const brow=[
 '.......45445543',
 '.....345554544432',
 '....34544333334332',
 '...34343322abbccccba',
 '..343332abbcdddccbbba',
 '.343332abdddeedddccccba',
 '.34332abbbaaaaabbbbbbaaa',
 '23443bccaakkkkakkkkkkkka',
 '23332caabkkrEErkkbkrEkk',
 '23332babbaakkkkabccbaaa',
 '123332abbbcbaabccdddcbbba',
 '.233322abcbcbcddeedddcccb',
 '.123322abbccdcbbkkcbkkbba',
 '..23322abcccbbaakkbakkbaa',
 '..12332abbcccbbbaaaaabbba',
 '...1222abbbaabcccccccbba',
 '....122abbaTTttttttttTTa',
 '.....12abkkTTkkkkkkkkTTk',
 '......12akkTkkkkkkkkkkT',
];
const skull=[
 '.......32334432',
 '.....234455554432',
 '....2344uuUUtuuut',
 '...234uUUTTTuTtuuu',
 '..234uUTTuututtuuut',
 '.2334uUTtuttuuuTTTTuuut',
 '.234utttuuTuuuuuttttttt',
 '223utbbtukkkkkttkkkkkkkt',
 '233utaatkkkrEEkkutkrEkk',
 '2322tbtukkkkkkktttkkkkk',
 '12332tutkkkkkkutUUtkkkt',
 '.2332tuuttkkttuUTTUuttu',
 '.1232autUTuttukktukkttu',
 '..232abututtukkktkkkttu',
 '..1222abtuttuutttttuut',
 '...12aabtttutuuuuuuutt',
 '....12aatTuTTtTtTtTtTTt',
 '.....1aakkTTkkkkkkkkTTk',
 '......1akkTkkkkkkkkkkT',
];
const chin=['...abkkTktktktktkkT','..abbcccccccbbbbbba','..aabcdddddddcccba','...abbcccccccbbaa','....aaaaabbbbaaa'];
const jawbone=['...atUTkTTkkkTktkT','..abtUUTuutkuuTuUt','..abtuUUUuttuuUUU','...attuutUUUUtuu','....aatttuuttat'];
function faceArt(b){
  const pal={k:INK,t:I[1],u:I[2],U:I[3],T:I[3],r:b.eye.at(-3),E:b.eye.at(-1)};
  b.fur.forEach((c,i)=>pal[i]=c);
  b.hide.slice(0,5).forEach((c,i)=>pal['abcde'[i]]=c);
  const dead=b.design==='dead';
  return {top:grid(dead?skull:brow,pal),bottom:grid(dead?jawbone:chin,pal)};
}
function head(L,q,b,p,art){
  const {fill,line}=pen(L,q);
  const h=p.jaw||0;
  fill(b.fur[1],[-11,-6],[3,-5],[10,6+h],[-2,10+h],[-9,5],[-15,10]);
  fill(GORE.blood[1],[-4,0],[11,3],[10,5+h],[-1,6+h]);
  if(b.design==='dead'){
    fill(INK,[-6,0],[10,3],[10,6+h],[-3,6+h]);
    line(I[2],-6,1,-4,6+h);
  }else if(h>2)line(GORE.blood[3],1,4+h,7,4+h);
  L.blit(art.top,Math.round(q[0])-12,Math.round(q[1])-13);
  L.blit(art.bottom,Math.round(q[0])-7,Math.round(q[1])+4+h);
  if(b.design==='links'){
    fill(D[2],[-11,-7],[-5,-15],[4,-14],[10,-10],[12,-7],[7,-8],[4,-6],[-3,-8]);
    fill(D[4],[-8,-10],[-4,-15],[3,-13],[8,-10],[2,-11]);
    line(G[5],-5,-10,4,-8);
    line(D[1],0,-8,4,-6);line(D[1],5,-6,9,-8);line(D[3],9,-9,11,-8);
    line(I[2],10,3,12,8);
    line(G[5],-7,-11,6,-11);
    line(G[5],6,1,7,4);line(G[4],7,4,10,3);
  }else if(b.design==='forge'){
    for(let j=0;j<3;j++){
      const x=-8+j*5;
      fill(B.vamp[4],[x,-10],[x-7,-20+j],[x+3,-15],[x+5,-10]);
      line(fire[3],x-6,-19+j,x+2,-15);
    }
  }else if(b.design==='wings'){
    fill(I[2],[-10,-6],[-19,-12],[-13,0],[-15,4],[-8,1]);
    line(I[3],-18,-11,-10,-6);line(I[1],-14,-6,-10,-2);
  }else if(b.design==='bars'){
    line(G[5],-6,-10,1,-12);line(G[4],1,-12,6,-10);
    line(G[5],-7,-10,-9,-5);
  }else{
    line(INK,0,-11,3,-9);line(INK,3,-9,1,-7);
  }
}

// Local X follows the bone. Swap the lit plane when the elbow rises.
function segment(L,a,z,w,r,far,iron=false){
  const u=unit(a,z),v=perp(u),d=Math.hypot(z[0]-a[0],z[1]-a[1]);
  const {fill,line}=pen(L,a,u,v.map(n=>n*(v[1]+v[0]*.6<0?-1:1)));
  const tone=i=>r[Math.max(0,i-(far?1:0))];
  fill(tone(1),[-4,-w*.6],[d*.28,-w],[d*.72,-w*.84],[d+3,-w*.46],[d+3,w*.5],[d*.45,w],[-2,w*.82]);
  fill(tone(2),[-3,-w*.6],[d*.3,-w],[d*.88,-w*.61],[d,w*.32],[d*.37,w*.56],[0,w*.48]);
  fill(tone(3),[0,-w*.62],[d*.34,-w],[d,-w*.55],[d*.55,-w*.22],[d*.29,w*.17]);
  fill(tone(4),[0,-w*.67],[d*.38,-w],[d*.72,-w*.74],[d*.31,-w*.58]);
  if(iron){
    line(tone(5),3,-w*.83,d*.5,-w*.92);
    line(tone(4),d*.57,-w*.2,d-1,-w*.49);
    for(const t of [.29,.78]){
      line(tone(1),d*t,-w*.7,d*t+3,w*.6);
      line(tone(4),d*t-1,-w*.7,d*t+1,0);
    }
  }else{
    for(const t of [.26,.55]){
      fill(tone(2),[t*d,w*.26],[t*d+7,w*1.17],[t*d+6,w*.36]);
      line(tone(4),t*d,-w*.78,t*d+5,-w*.42);
    }
  }
}

function pauldron(L,q,b,far){
  const {fill,line}=pen(L,q),m=b.metal,t=b.trim;
  const d=b.design;
  if(!far){
    if(d==='wings'){
      for(let i=0;i<3;i++){
        const x=-26+i*2,y=-19+i*7;
        fill(S[2],[x,y],[x+14,y+6],[1,2],[-9,7],[x+4,y+9]);
        fill(I[2],[x,y],[x+14,y+6],[-10,2],[x+7,y+7]);
        line(I[3],x,y,x+9,y+5);
      }
    }
    if(d==='forge'){
      for(let i=0;i<3;i++){
        const x=-17+9*i,y=-14-Math.round(8*Math.sin(i*1.2));
        fill(G[2],[x-6,y],[x+6,-9],[x+2,-4],[x-3,-6]);
        line(G[5],x-6,y,x-3,-6);
      }
    }
    if(d==='dead'){
      fill(W[1],[-4,-11],[-19,-15],[-29,-4],[-25,-5],[-30,6],[-11,2]);
      line(W[4],-26,-6,-18,-14);
    }
  }
  for(let i=2;i>=0;i--){
    const y=i*5,x=-16+i*2;
    fill(m[1],[x,y],[-8,y-10],[3,y-12],[12,y-4],[9,y+4],[-3,y+7]);
    fill(m[far?2:3],[x,y-1],[-8,y-10],[3,y-11],[10,y-4],[1,y+3]);
    fill(m[far?3:4],[x,y],[-8,y-10],[0,y-10],[-7,y-5],[-8,y+1]);
    line(t[far?3:5],x,y,-3,y+6);line(t[far?2:4],-3,y+6,8,y+3);
    line(m[far?4:6],x,y-1,-8,y-9);
  }
  if(far)return;
  line(m[6],-8,-9,2,-11);
  if(d==='links'){
    for(let i=0;i<6;i++){
      const x=-15+4*i,y=3+Math.round(Math.sin(i*.7)*7);
      line(S[1],x,y,x+4,y+2);line(S[5],x,y-1,x+3,y+1);line(S[3],x+3,y+1,x+2,y+3);
    }
    fill(G[4],[-8,8],[-4,6],[0,9],[-1,16],[-7,16]);line(D[1],-4,10,-4,13);
  }else if(d==='dead'){
    fill(I[1],[-11,-3],[-5,-9],[3,-7],[6,-1],[3,3],[2,9],[-5,7],[-6,3]);
    fill(I[2],[-10,-3],[-4,-9],[2,-7],[4,0],[-2,3],[-6,1]);
    line(I[3],-8,-5,-3,-8);
    line(INK,-7,-2,-4,0);line(INK,0,0,3,-2);line(INK,-2,1,-2,3);
    for(let j=-4;j<3;j+=2)line(D[1],j,5,j,7);
  }else if(d==='forge'){
    fill(G[4],[-11,-3],[-3,-9],[7,-4],[1,7],[-4,11]);
    fill(W[1],[-8,-3],[-3,-7],[5,-3],[-3,8]);
    fill(fire[4],[-5,2],[-1,-5],[-2,1],[2,-1],[-3,6]);
  }else{
    for(let i=-1;i<=1;i++){
      const x=-5+i*4;
      line(m[1],x,-5,x+3,3);line(t[5],x+1,-5,x+4,3);
      line(t[6],x+1,-5,x+2,-3);
    }
  }
}
const W=FG.wine;

function palm(L,q,angle,b,far,grip,flash){
  const {fill,line,at}=pen(L,q,vec(angle)),m=b.metal;
  if(grip){
    // Claws are sunk into the soffit. Leave the ball of the hand below it.
    fill(m[2],[-9,0],[-6,-5],[6,-5],[9,0],[5,7],[-5,6]);
    for(let i=-6;i<=6;i+=4){
      line(S[5],i,-5,i+1,0);line(m[4],i+1,0,i+2,4);
      line(S[1],i+2,-4,i+3,0);
    }
    line(b.trim[5],-5,4,5,5);
    return;
  }
  // Four individual tangs emerge from the knuckle guard, with the thumb
  // folded under the palm. Outer fingers are shorter and splay away.
  for(let i=0;i<4;i++){
    const y=-6+i*4,x=[21,27,26,20][i],z=y+(i-1.5)*2-(i===3?3:0);
    fill(S[1],[1,y-2],[x-6,z-2],[x+1,z],[x-6,z+2],[2,y+2]);
    fill(S[far?3:4],[2,y-1],[x-5,z-1],[x,z],[7,y+1]);
    line(S[far?4:6],6,y-1,x-4,z-1);
    line(S[far?4:5],x-4,z-1,x,z);
    line(m[3],3,y-2,5,y+1);
  }
  fill(m[1],[-8,-4],[-1,-9],[5,-8],[7,-4],[10,-3],[9,3],[6,4],[5,7],[-4,7]);
  fill(m[far?2:3],[-7,-4],[0,-8],[6,-6],[6,4],[0,5],[-5,2]);
  for(let i=0;i<4;i++){
    const x=[4,7,6,3][i],y=-6+i*4;
    line(m[1],0,y+1,x+1,y+1);
    line(m[far?3:5],0,y,x,y-1);
    line(m[far?4:6],x,y-1,x+1,y);
  }
  // Opposable thumb hooked under the index knuckle.
  fill(m[1],[-6,-4],[-3,-9],[1,-10],[5,-6],[3,-3],[-1,-6],[-4,-1]);
  line(b.trim[far?3:5],-5,-5,-1,-9);
  line(m[far?3:5],0,-9,4,-6);
  line(b.trim[4],-5,-5,-4,4);
  line(m[4],-4,5,2,7);
  if(flash){
    const [x,y]=at(24,-3);
    L.line(x-7,y,x+7,y,S[6]);L.line(x,y-7,x,y+7,S[6]);L.line(x-2,y-2,x+2,y+2,G[5]);
  }
}

function boulder(L,q,u=[1,0]){
  const {fill,line}=pen(L,q,u),r=B.grot;
  fill(r[2],[-10,-3],[-4,-9],[5,-8],[10,-1],[7,6],[1,9],[-8,5]);
  fill(r[4],[-10,-3],[-4,-8],[5,-7],[8,-1],[0,5],[-6,3]);
  fill(r[6],[-10,-3],[-4,-9],[4,-7],[0,-4],[-5,-2]);
  line(r[7],-9,-4,-4,-8);line(r[1],-5,-1,0,-3);line(r[3],0,-3,2,2);
}
const pos=([x,h])=>[x,-h];
export function skeleton(p){
  const hip=pos(p.hip),chest=pos(p.c);
  function arm(t,d){
    const sh=add(chest,[d*10,d===1?1:0]);
    const a=ikp(sh,pos(t),28,31,t[3]??1);
    return {sh,el:a.mid,hand:a.end,angle:t[2],grip:t[4],error:Math.hypot(t[0]-a.end[0],t[1]+a.end[1])};
  }
  function leg(t,d){
    const root=add(hip,[d*5,0]),l=ikp(root,pos(t),19,19,-1);
    return {root,knee:l.mid,ankle:l.end};
  }
  return {hip,chest,near:arm(p.n,-1),far:arm(p.a,1),ln:leg(p.fn,-1),lf:leg(p.ff,1)};
}
function render(b,art,p){
  const F=new Frame(244,200,96,174),T=q=>F.P(q);
  const g=skeleton(p),{hip,chest,near,far}=g;
  const part=fn=>F.part(fn,{sep:INK});
  const fur=b.fur,m=b.metal;
  function leg(l,back){
    part(L=>{
      const a=T(l.root),k=T(l.knee),foot=T(l.ankle);
      segment(L,a,k,11,fur,back);
      segment(L,k,foot,7,m,back,true);
      const {fill,line}=pen(L,foot);
      fill(b.hide[1],[-6,-4],[3,-4],[7,-1],[12,1],[11,4],[-6,4]);
      fill(b.hide[back?2:3],[-4,-4],[2,-3],[9,1],[3,2],[-4,1]);
      for(let i=2;i<=9;i+=3)line(b.hide[back?2:4],i,1,i+1,3);
    });
  }
  function arm(a,back){
    const sh=T(a.sh),el=T(a.el),q=T(a.hand);
    part(L=>{
      segment(L,sh,el,13,fur,back);
      segment(L,el,q,10,m,back,true);
      const u=unit(el,q),{line,fill}=pen(L,el,u);
      fill(m[1],[-6,-6],[4,-10],[1,0],[4,10],[-6,6]);
      line(b.trim[back?3:5],4,-9,5,8);
      line(b.trim[back?3:4],21,-6,22,6);
      // Different smiths made the bracers. Keep the decoration in ulna space.
      if(b.design==='forge'){
        for(let i=0;i<3;i++)line(fire[3],8+i*4,-5,12+i*4,1);
      }else if(b.design==='links'){
        for(let i=0;i<5;i++){
          const x=8+2*i;
          line(S[i%2?3:5],x,-6+3*i,x+2,-5+3*i);
        }
      }else if(b.design==='wings'){
        fill(S[4],[2,1],[12,-5],[20,-3],[12,-1]);
        line(S[6],3,0,12,-5);
      }else if(b.design==='bars'){
        line(G[4],6,-5,18,-3);line(S[6],8,-4,12,-3);
        line(G[4],6,4,18,3);
      }
      if(b.design==='dead'){
        for(let j=0;j<3;j++)line(I[2],7+j*4,-7,11+j*4,4);
      }
    });
    part(L=>pauldron(L,sh,b,back));
    part(L=>palm(L,q,a.angle,b,back,a.grip,p.flash&&!back));
  }
  arm(far,true);
  leg(g.lf,true);
  leg(g.ln,false);
  part(L=>{
    const u=unit(T(hip),T(chest)),{fill,line}=pen(L,T(hip),perp(u),[-u[0],-u[1]]);
    fill(fur[1],[-15,4],[-24,-23],[-21,-36],[-11,-47],[9,-47],[23,-32],[16,-6],[8,6]);
    fill(fur[3],[-14,1],[-23,-23],[-18,-37],[-9,-44],[1,-29],[-5,-9]);
    if(b.design==='links'){
      for(let j=0;j<5;j++){
        const x=-19+j*5,y=[-35,-47,-45,-53,-42][j];
        fill(fur[2],[x,-30],[x-6,y],[x+1,y+4],[x+7,-29]);
        line(fur[5],x-6,y,x+1,y+5);
        line(fur[4],x-3,y+5,x-1,y+10);
      }
    }else for(let j=0;j<4;j++){
      const x=-17+j*6;
      fill(fur[3],[x-5,-29],[x-6,-43+j%2*3],[x,-40],[x,-49],[x+9,-42],[x+7,-24]);
      line(fur[5],x,-48,x+6,-43);line(fur[4],x-6,-41,x-2,-36);
    }
    fill(b.hide[1],[-4,-26],[12,-37],[23,-29],[16,-8],[3,-3]);
    fill(b.hide[2],[0,-30],[11,-35],[22,-27],[14,-19],[6,-18]);
    fill(b.hide[3],[5,-30],[14,-33],[21,-27],[15,-25],[10,-26]);
    line(b.hide[4],11,-31,17,-30);
    line(b.hide[3],4,-22,14,-19);
    line(b.hide[1],12,-18,19,-21);
    line(b.hide[3],10,-16,15,-16);
    line(b.hide[3],5,-13,13,-12);
    fill(m[1],[-15,-12],[14,-5],[10,4],[-13,-1]);
    line(b.trim[4],-15,-11,13,-4);line(m[4],-11,-5,11,1);
    if(b.design==='dead'){
      for(let i=0;i<4;i++){
        const y=-29+i*5;
        line(I[2],0,y,12,y+4);line(I[3],12,y+4,19-i,y+1);
      }
    }else{
      fill(m[2],[-13,-42],[-7,-43],[17,-7],[10,-5]);
      line(b.trim[4],-12,-41,11,-6);
      line(m[5],-5,-38,16,-9);
    }
  });
  if(!near.grip)arm(near,false);
  part(L=>head(L,T(add(chest,[p.hx??17,p.hy??-4])),b,p,art));
  if(near.grip)arm(near,false);
  if(p.rock)part(L=>boulder(L,T(add(near.hand,[5,-4]))));
  if(p.smear)F.part(L=>drawSmear(L,p.smear,T));
  if(p.trail)F.part(L=>{
    const {line}=pen(L,T(near.hand));
    for(let i=-1;i<=1;i++){
      const x=-25+Math.abs(i)*8,y=i*5;
      line(HERO.smear[0],x,y+1,-4,y);
      line(HERO.smear[2],x+5,y,-2,y);
      line(HERO.smear[3],-8,y,-2,y);
    }
  });
  F.finish({color:INK,selout:false});
  F.img.d.fill(0,F.oy*F.w);
  // Keep the swing trail below the supporting beam.
  if(far.grip)F.img.d.fill(0,0,(F.oy-116)*F.w);
  F.pts={release:add(near.hand,[5,-4])};
  return F;
}

const rest={hip:[-12,31],c:[5,58],fn:[-26,5],ff:[3,5],n:[2,10,-8],a:[40,12,-9]};
const P=o=>({...rest,...o});
const held={c:[0,61],hip:[-5,30],fn:[-22,13],ff:[14,9],n:[-17,111,0,-1,true],a:[17,111,0,1,true]};
const H=o=>P({...held,...o});
const clip=(...frames)=>({loop:false,frames});
const loop=(...frames)=>({loop:true,frames});
const key=(d,o)=>f(d,P(o));
const tip=p=>{
  const a=skeleton(p).near;
  return add(a.hand,vec(a.angle),27);
};
function cut(d,from,to,hit,sign=1,extra={}){
  const c=skeleton(to).near.sh;
  return f(d,{...to,smear:arcOf(c,tip(from),tip(to),10,.1,sign)},{hit,...extra});
}
export function clips(){
  const idle=loop(key(10,{}),key(9,{c:[5,60],hy:-5}),key(10,{c:[6,60],hip:[-12,32],jaw:2}),key(9,{c:[6,59],jaw:1}));
  // Contralateral knuckles and feet plant for half a stride.
  const step=(i,x,y)=>{
    const j=i%8;
    return [x+[10,5,0,-5,-10,-5,0,5][j],y+[0,0,0,0,0,6,10,5][j]];
  };
  const walk=loop(...Array.from({length:8},(_,i)=>{
    const h=[0,2,0,-3][i%4];
    return f(5,P({hip:[-11,30+h],c:[6,56+h],fn:step(i,-20,5),ff:step(i+4,-2,5),
      n:[...step(i+4,8,11),-9],a:[...step(i,35,11),-9],jaw:i%4}),{adv:5});
  }));
  const rear=P({c:[-5,65],hip:[-10,34],n:[-34,76,-69,-1],a:[34,21,-12],jaw:5,flash:1});
  const reach=P({c:[12,57],hip:[-6,30],n:[57,55,0],a:[36,12,-10],jaw:6});
  const rake=P({c:[15,49],hip:[-5,26],n:[41,23,30],a:[34,12,-8],jaw:4});
  const arc=P({c:[3,62],n:[25,87,-26,-1],a:[30,15,-6],jaw:7});
  const slash=clip(key(7,{n:[-24,34,-25],c:[0,56]}),f(9,rear),f(3,arc),
    cut(4,arc,reach,[26,-74,58,30]),cut(5,reach,rake,[34,-51,47,48]),f(8,rake),
    key(7,{n:[24,12,-7],c:[9,51]}),key(6,{}));
  const crouch=P({c:[1,49],hip:[-14,26],n:[-17,12,-8],a:[31,11,0],jaw:4});
  const scoop=P({c:[10,50],hip:[-6,25],n:[42,16,-7],a:[37,13,-14]});
  const rip=P({c:[10,63],hip:[-5,34],n:[46,65,-41],a:[23,19,-14],jaw:8});
  const rise=clip(key(6,{hip:[-15,26],c:[2,51]}),f(8,{...crouch,flash:1}),
    cut(4,crouch,scoop,[13,-28,55,25],-1),cut(5,scoop,rip,[38,-81,32,62],-1),
    key(8,{...rip,n:[24,90,-65,-1]}),key(7,{n:[20,37,-15]}),key(6,{}));
  const lift=P({c:[-3,65],hip:[-10,34],n:[-32,104,-42,-1],a:[27,105,-23],jaw:8,flash:1});
  const over=P({c:[8,61],hip:[-9,32],n:[34,97,-5,-1],a:[56,86,15],jaw:7});
  const crash=P({c:[15,43],hip:[-7,23],n:[33,11,-4],a:[56,12,-4],jaw:3});
  const hammer=P({c:[12,54],hip:[-7,29],n:[51,58,20],a:[71,55,28],jaw:6});
  const slam=clip(f(7,crouch),key(6,{...rear,flash:0,a:[49,55,-32]}),f(11,lift),f(3,over),
    cut(3,over,hammer,[49,-74,47,49]),
    cut(5,hammer,crash,[24,-68,60,67],1,{ev:'slam',pt:[49,-1]}),f(12,crash),
    key(7,{c:[12,49],n:[24,12,0],a:[49,13,-8]}),key(9,{}));
  const brace=P({c:[-4,56],hip:[-15,27],n:[-22,42,0],a:[25,12,-8],jaw:5,flash:1});
  const thrust=P({c:[20,44],hip:[-3,24],n:[67,35,0],a:[49,11,-6],jaw:6});
  const stab=clip(key(7,{n:[-9,30,0]}),f(8,brace),key(3,{c:[8,52],n:[26,37,0],a:[29,12,-8],jaw:5}),
    f(7,{...thrust,trail:1},{hit:[33,-45,61,21]}),key(10,{...thrust,n:[56,29,7]}),
    key(8,{c:[10,48],n:[28,19,-10]}),key(5,{}));
  const beat=P({c:[-4,65],hip:[-11,35],n:[4,52,-54],a:[32,46,-45],jaw:7});
  const out=P({...beat,n:[-47,44,-114],a:[54,43,-14],jaw:9});
  const roar=clip(f(7,crouch),f(6,out),f(4,beat),key(5,{...out,c:[-7,63],hy:-7}),
    key(4,{...beat,n:[5,47,-17],a:[22,54,-17]}),f(9,out),key(5,{n:[-22,31,-20],a:[43,29,-10]}),key(5,{}));

  const left=H({c:[-6,63],hip:[-16,33],fn:[-30,15],ff:[3,10]});
  const right=H({c:[6,63],hip:[8,32],fn:[-8,10],ff:[24,13],jaw:3});
  const perch=loop(f(10,H({})),f(13,left),f(9,H({jaw:1})),f(13,right));
  const hangBack=H({...left,n:[-48,79,-50,-1],jaw:6,flash:1});
  const swipe=H({...right,n:[45,44,25],jaw:7});
  const down=H({c:[6,59],hip:[6,28],n:[24,16,19],jaw:5});
  const swing=H({n:[17,84,-12,-1],jaw:7});
  const catchBeam=H({n:[-32,89,-52,-1]});
  const hangslash=clip(f(7,left),f(10,hangBack),f(3,swing),cut(4,swing,swipe,[28,-57,44,34]),
    cut(6,swipe,down,[13,-41,54,39]),f(8,down),f(4,swipe),f(4,swing),f(5,catchBeam),f(6,H({})));
  const load=H({...left,n:[-27,97,-19,-1],rock:1});
  const cock=H({...left,n:[-56,77,-42,-1],rock:1,jaw:7});
  const send=H({...right,n:[47,76,10],jaw:6});
  const hurl=clip(f(10,load),f(19,cock),f(3,H({n:[-24,94,-24,-1],rock:1})),
    f(2,H({n:[7,94,-14,-1],rock:1})),
    f(3,H({...right,n:[36,83,3,-1],rock:1,jaw:5})),
    f(5,send,{ev:'throw',pt:'release'}),f(6,swipe),f(4,swing),f(5,catchBeam),f(6,H({})));
  const fall=loop(key(4,{c:[2,58],fn:[-19,11],ff:[12,10],n:[-41,72,-57,-1],a:[50,74,-20]}),
    key(5,{c:[3,58],fn:[-20,9],ff:[12,7],n:[-49,53,-65],a:[59,56,8],jaw:5}));
  const land=clip(f(6,crash),key(6,{c:[7,52]}),key(4,{}));
  const recoil=P({hip:[-15,29],c:[-13,58],n:[-42,25,-45],a:[21,28,-35],hy:-9,jaw:6});
  const hurt=clip(f(5,recoil),key(6,{c:[-4,51],hip:[-15,25],n:[-12,15,-19],jaw:3}),key(4,{}));
  const pile=P({hip:[-17,15],c:[10,19],n:[-22,10,-8],a:[54,11,-6],fn:[-41,5],ff:[-28,5],hy:4,jaw:1});
  const death=clip(f(6,recoil),f(7,crouch),f(6,crash),key(5,{...pile,c:[12,29],n:[6,10,-9]}),
    f(5,pile,{ev:'slam',pt:[5,-1]}),key(5,{...pile,c:[9,22]}),f(32,pile));
  // Hold the loaded pose, not the short passing pose on the way to contact.
  for(const move of [slash,rise,slam,stab,hangslash]){
    const tell=move.frames.find(frame=>frame.p.flash);
    tell.ev='windup';
    tell.pt=tip(tell.p);
  }
  return {idle,walk,slash,rise,slam,stab,roar,perch,hangslash,hurl,fall,land,hurt,death};
}
export function bake(){
  const defs={};
  for(const [id,b] of Object.entries(breeds)){
    const art=faceArt(b);
    defs[id]={anims:clips,draw:p=>render(b,art,p)};
  }
  return bakeFamily('rb',defs,new Atlas(2048),{shots:{stone:angles(6,boulder,30)}});
}

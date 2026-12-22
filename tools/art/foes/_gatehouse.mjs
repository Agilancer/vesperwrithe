// Phobos melee line. Coordinates are relative to planted feet, facing right.
// The hand and blade transforms also supply the live edge of each blow.
//
// WHERE THINGS LIVE (rig pass, 19 December; per-kind identity work goes in the marked places, not in the shared body)
//   kits[id]      weapon type, guard angle, weapon length            (per kind; the hit bounds follow these: leave them)
//   BUILD[id]     the man himself: how tall he stands over the old hip (lift), torso / thigh / shin / arm lengths,
//                 mail or plate sleeves, which breast he wears, how far his mantle falls   (per kind)
//   stance        the four numbers of each weapon's guard (lean, hand x, hand y, half the width of the feet)
//   heads / arms  (_harness.mjs) one helm and one weapon head or shield face per weapon type
//   plate         (_harness.mjs) the shared harness every one of them wears: cuirass, fauld, limbs, gorget
//   draw(p):      `solve(p)` is the OLD rig and is the contract: the weapon hand, the blade's angle, the off hand and
//                 the blow's box come from it untouched, so every hit box stays where the fight was tuned. The body
//                 is then stood up around those hands. Per-kind art sits in the blocks tagged  // KIND:  (mantle,
//                 tabard, crest and horns, shield face, lamp, pauldron and its trim, shoulder cloth).
//   poses         anims() keeps every clip, frame count, hold and event; a pose's extra fields only move the body:
//                 tw (shoulders counter-turn, px), sw (free arm swing), hd [x, y] head, tilt (helm, degrees),
//                 wind (cloth), glint (the held tell), jab / shove (hard speed lines), trail (the cut's smear).
import {gheads as heads,suit,garms as arms,plate} from './_harness.mjs';
import {LORDS} from './_gatehouse_lords.mjs';
import {ikp} from '../rig.mjs';
import {INK} from '../palette.mjs';
import {Img, ENV} from './_garrison.mjs';
import {PHOBOS as P} from '../palette.mjs';
import * as RED from './_gatehouse_red.mjs';
import {wardKit} from './_gatehouse_ward.mjs';
const gold=ENV.gold, red=P.blood, steel=P.plate, rad=Math.PI/180;
const kits={
  redsword:['falchion',-18,36], redspear:['spear',-7,52], redhalberd:['axe',-60,47],
  redshield:['tower',-63,29], watchman:['bill',-73,45], sergeant:['mace',-103,33],
  ironsword:['kite',-48,38], ironhalberd:['hammer',-69,46],
  knightcaptain:['greatsword',-36,50], blackknight:['greataxe',-27,49], skullknight:['bone',-49,39]
};
// The man under the harness. Straker stands with his hip at 32 and his neck at 48: the light men match him, the
// heavy men carry a longer back, the lords are bigger men altogether. lift is over the old rig's hip (30 or 31).
const BUILD={
  redsword:{lift:2,torso:16,sleeve:'mail'}, redspear:{lift:2,torso:16,sleeve:'padded',breast:'gambeson'},
  watchman:{lift:2,torso:16,sleeve:'mail'}, redhalberd:{lift:2,torso:16},
  redshield:{lift:1,torso:17,breast:'breast'}, sergeant:{lift:1,torso:17,breast:'breast'},
  ironsword:{lift:1,torso:17,breast:'breast'}, ironhalberd:{lift:1,torso:17,breast:'breast'},
  knightcaptain:{lift:3,torso:18,thigh:16.5,shin:16,arm:[10,9.5],breast:'breast'},
  blackknight:{lift:4,torso:19,thigh:17,shin:16,arm:[10.5,10],breast:'breast'},
  skullknight:{lift:2,torso:18,thigh:16,shin:15.5,arm:[9.5,9],breast:'breast'}
};
const pt=(a,x,y)=>[a[0]+x,a[1]+y];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const round=a=>a.map(Math.round);
export function guard(id){
 const [type,ready,length]=kits[id], lord=id.includes('knight'), iron=id.startsWith('iron'),
 dark=type==='greataxe', skull=type==='bone', watch=type==='bill', tower=type==='tower',
 shield=tower||skull||type==='kite', pole=['axe','hammer','bill','spear'].includes(type),
 heavy=lord||tower||iron||type==='mace', M=dark?P.black:skull?P.bone:steel,
 C=iron?P.grey:dark?P.black:red, stance={
   falchion:[3,8,11,9],spear:[4,8,7,10],axe:[1,6,10,8],tower:[4,5,11,9],
   bill:[2,8,10,7],mace:[1,-9,6,8],kite:[2,9,8,8],hammer:[0,7,9,9],
   greatsword:[1,8,12,9],greataxe:[4,8,10,11],bone:[2,9,10,8]
  }[type];
 const W=wardKit(id,stance); // KIND: the Watch and the Iron Ward (_gatehouse_ward.mjs)
 // hip travel, compression, shoulder lead, weapon hand relative to chest, blade angle, stance
 function pose(x=0,y=0,l=2,h=9,v=5,w=ready,s=8,o={}){return {x,y,l,h,v,w,s,...o}}
 const K=LORDS[id];   // the three knight lords' own drawings and pose touches (_gatehouse_lords.mjs)
 function anims(){
  const clip=(rows,loop=false,speed)=>({loop,speed,frames:rows.map(([dur,p,hit,ev])=>({dur,p,hit,ev}))});
  const gait=run=>clip(Array.from({length:8},(_,i)=>{
   const t=i*Math.PI/4,a=[1,.5,0,-.5,-1,-.5,0,.5][i],b=Math.sin(t),k=run?12:8;
   // the shoulders turn against the hips, the free arm swings with the far leg, cloth and crest lag a beat behind
   const lag=Math.sin(t-Math.PI/3);
   return [run?2:4,pose(0,Math.round((run?4:2)*Math.abs(a)),run?8:stance[0]+1+Math.abs(a)*.8,run?15:stance[1]-a*1.5,run?0:stance[2]+b*2,run?0:ready+5*b,8,
    {feet:[[k*a,-Math.max(0,-b)*(run?8:5)],[-k*a,-Math.max(0,b)*(run?8:5)]],wind:(run?7:3)+lag*3,tw:-a*(run?2:1.5),sw:a*(run?6:4),sy:-Math.abs(a)*2,
     hd:[0,i===1||i===5?1:0],kick:-a*2}),run]
  }),true,run?3:1);
  const A={idle:clip([0,1,2,1,0,-1].map((n,i)=>[8,pose(0,n*.66,stance[0]+n*.24,stance[1],stance[2]-n*.3,ready+n*1.4,stance[3],{wind:i%4})]),true),
   walk:gait(false),// struck: the head and the weapon arm are thrown back off the front foot, then he doubles over the blow
   hurt:clip([[4,pose(-5,2,-8,3,-1,ready-45,9,{hd:[-3,0],tilt:-14,feet:[[-10,0],[5,-3]],wind:-6,sw:-6,sy:-5,tw:-1,kick:3})],
    [5,pose(-4,6,4,9,8,Math.min(25,ready+30),10,{hd:[1,2],wind:7,sw:3,tw:1})],[4,pose(-1,3,3,9,6,ready,9,{hd:[0,1],wind:4})]]),
   jump:clip([[5,pose(0,6,6)],[7,pose(0,-1,5,10,0,-56,8,{feet:[[-8,-9],[9,-5]]})],[8,pose(0,0,2,10,3,-28,8,{feet:[[-9,-5],[9,0]]})]]),
   land:clip([[5,pose(1,7,7,11,5,4)],[5,pose(0,3,4)]]),
   // the killing blow lifts him off his front foot; the knees go, the weapon leaves the hand, and the harness
   // carries him down on his face with the mantle settling after him
   death:clip([[5,pose(-5,1,-9,4,-5,ready-60,9,{hd:[-3,-1],tilt:-18,feet:[[-10,0],[6,-4]],wind:-7,sw:-7,sy:-7,tw:-2,kick:4})],
    [6,pose(-7,7,-5,9,6,Math.min(30,ready+40),10,{hd:[-1,2],tilt:8,wind:1,sw:4,tw:1})],
    [6,pose(-3,13,6,9,7,0,10,{drop:1,hd:[2,3],tilt:28,wind:9,feet:[[-12,0],[7,0]],sw:6,sy:6})],
    [5,pose(1,15,13,10,5,4,11,{drop:2,hd:[3,1],tilt:55,wind:11,sw:8,sy:4})],
    [5,pose(2,19,19,13,3,1,12,{drop:3,puff:3})],[12,pose(2,21,20,12,1,0,12,{drop:4})]])};
  RED.poses(id,A,ready);
  const tell={tell:1},slam={shake:1};
  // Each windup holds a different silhouette. Wind-down is vulnerable.
  function blow(n,wind,load,snap,cut,end,beats,impact){
   // a thrust has no arc to smear: it gets speed lines instead
   const jab=Math.abs(snap.w-cut.w)<=7?{jab:1}:{};
   A[n]=clip([[5,{...wind,tw:-1,wind:1}],[beats,{...load,glint:1,tw:-2,hd:[-1,0],wind:0},false,tell],[3,{...snap,tw:1,wind:-3}],
    [3,{...cut,trail:snap.w,...jab,tw:2,hd:[1,1],wind:-5,kick:-3},true,impact],[4,{...end,trail:cut.w,...jab,tw:2,hd:[1,1],wind:2},true],
    [6,{...end,y:end.y+1,wind:8,hd:[1,1]}],[7,pose(2,4,5,10,7,Math.max(-48,Math.min(10,end.w)),10)],[5,pose()]]);
  }
  blow('attack',pose(-2,2,0,6,-2,-88),pose(-4,3,-3,0,-10,-132),pose(0,1,6,10,-9,-68),
    pose(4,4,7,14,-3,-12,12),pose(5,7,8,13,2,19,13),heavy?16:12,heavy?slam:null);
  blow('reap',pose(-2,4,2,7,9,5),pose(-4,7,2,-6,7,160),pose(0,7,5,7,7,24),
    pose(4,9,8,13,8,16,13),pose(4,6,7,14,5,4,13),14);
  blow('impale',pose(-2,0,0,7,0,-16),pose(-5,4,-2,2,1,-5),pose(0,3,4,8,1,-2),
    pose(5,4,7,16,0,0,13),pose(6,5,7,17,0,0,13),11);
  blow('rising',pose(-2,3,3,6,7,10),pose(-4,5,-5,3,6,27),pose(0,6,6,8,6,21),
    pose(3,3,6,15,3,-6,11),pose(3,0,5,12,-4,-34,11),12);
  // Close press: fold the weapon across the chest and drive the elbow out.
  A.check=clip([[5,pose(-2,3,1,5,3,-71)],[9,pose(-4,4,0,2,2,-85,8,{glint:1,tw:-2}),false,tell],
   [3,pose(0,4,3,5,4,-75)],[5,pose(3,4,6,15,6,-68,10,{press:1}),true],
   [6,pose(2,5,4,8,5,-69)],[9,pose()]]);
  if(type==='spear'){
   A.attack=A.impale; delete A.impale;
   A.hopthrust=clip([[6,pose(0,6)],[11,pose(-2,8,1,5,4,-40,8,{glint:1,tw:-2}),false,tell],[4,pose(0,1,4,8,-3,-60)],[4,pose(1,0,4,10,-7,-58,8,{jab:1,tw:2}),true],[6,pose(1,0,4,10,-6,-53,8,{jab:1,tw:2}),true],[5,pose()]]);
  }
  if(shield){
   A.block=clip([[5,pose(-3,4,1,4,4,-74,10,{guard:1})],[12,pose(-1,3,3,6,5,-69,9,{guard:1})]]);
   if(tower)for(const n of ['attack','gbreak']){
    const d=n==='attack'?0:5;
    A[n]=clip([[5,pose(-2,2,0)],[d?22:13,pose(-4,5,-2,4,8,-80,9,{guard:1,glint:1}),false,tell],
      [4,pose(3,4,7,4,6,-74,12,{bash:10+d}),true,slam],[4,pose(5,6,7,6,5,-66,13,{bash:11+d}),true],[9,pose(3,6,5,7,6,-68)],[9,pose()]]);
   }
  }
  if(watch||type==='mace')A[watch?'alarm':'call']=clip([[6,pose()],[12,pose(0,1,-1,8,3,-75,8,{call:10}),false,tell],[18,pose(0,-1,-2,7,0,-86,9,{call:21}),false,{call:1}],[8,pose(0,0,1,8,2,-71,8,{call:9})]]);
  if(lord&&!skull){A.charge=gait(true);A.brace=clip([[6,pose(-3,3,4,7,3,-26,8,{glint:1}),false,tell],[14,pose(-4,6,6,10,0,0,11)]]);}
  // Each attack resolves into this fighter's own guard. Keep the drill's duration.
  for(const n of ['attack','reap','impale','rising','check','gbreak']){
   if(A[n])A[n].frames.at(-1).p=A.idle.frames[0].p;
  }
  if(W)W.poses(A,pose,ready);
  if(K)K.poses(A,pose,ready);
  return A;
 }
 // ---- the old rig, kept whole: the weapon hand, the blade, the off hand and the blow's box. Hit bounds are tuned
 // to these numbers (docs/ENEMY_ART_HANDOFF.md): do not change anything in solve().
 const OX=100,OY=132;
 const step=(a,t,d)=>pt(a,Math.cos(t)*d,Math.sin(t)*d);
 const two=pole&&!watch||lord&&!skull,staff=pole||dark;
 const reach=length+(pole?4:lord?4:1);
 function solve(p){
  const ox=OX,oy=OY,r=Math.round;
  const falling=p.drop||0,flat=falling>=3;
  const hip=[ox+p.x,oy-(flat?6:falling===2?13:31-p.y)+(heavy?0:1)];
  const lean=flat?-0.07:falling===2?-0.65:-Math.PI/2+p.l*.057;
  const neck=step(hip,lean,heavy?17:16),chest=mix(hip,neck,.84);
  const sh=step(chest,lean-Math.PI/2,heavy?5:4),back=step(chest,lean+Math.PI/2,4);
  let theta=p.w*rad;
  const want=flat?pt(hip,26,-1):pt(chest,p.h,p.v);
  const arm=ikp(sh,want,9,8.5,1);
  const hand=arm.end;
  const grip=falling?[ox+14+falling*3,oy-6-(4-falling)*5]:hand;
  if(!falling&&Math.sin(theta)>0){
   const limit=Math.asin(Math.min(1,Math.max(0,(oy-grip[1]-(staff?9:4))/reach)));
   theta=Math.cos(theta)>0?Math.min(theta,limit):Math.max(theta,Math.PI-limit);
  }
  const edge=(s,d=0)=>step(step(grip,theta,s),theta+Math.PI/2,d);
  const second=two&&!falling;
  // Slide the support hand along the haft only as far as the elbow can follow.
  let slide=staff?9:-5;
  while(second&&Math.abs(slide)>0&&Math.hypot(edge(slide)[0]-back[0],edge(slide)[1]-back[1])>17.49)slide-=Math.sign(slide);
  const front=second?edge(slide):pt(back,shield?(p.bash?19:skull?16:11):watch?13:p.call?6:5,flat?0:(shield?10:8)-(p.call||0));
  const distance=Math.hypot(front[0]-back[0],front[1]-back[1]);
  const farRoot=second&&distance>17.49?mix(back,front,1-17.49/distance):back;
  const farArm=ikp(farRoot,front,9,8.5,-1);
  const off=second?front:farArm.end;
  const tip=edge(reach),base=edge(staff?13:6);
  const pad=dark?9:type==='axe'||watch||type==='hammer'?7:4;
  const left=r(Math.min(tip[0],base[0])-ox)-3,top=r(Math.min(tip[1],base[1])-oy)-pad;
  const hitBox=p.press?[3,-42,r(hand[0]-ox)+1,16]:p.bash?[6,r(off[1]-oy)-16,r(off[0]-ox)+2,37]:
   [left,top,r(Math.abs(tip[0]-base[0]))+6,r(Math.abs(tip[1]-base[1]))+pad*2+1];
  return {falling,flat,hip,lean,hand,grip,theta,edge,second,front,off,hitBox};
 }
 function draw(p){
  const ox=OX,oy=OY,L=new Img(224,160),r=Math.round;
  const S=solve(p),{falling,flat,hand,grip,theta,edge,second,off}=S;
  const B=BUILD[id],[A1,A2]=B.arm||[9,8.5],TH=B.thigh||15.5,SN=B.shin||15;
  const metal=dark?[P.black[1],P.black[2],P.black[4],P.black[5],steel[4],steel[5],steel[6]]:M;
  const dye=watch?P.black:skull?P.grey:dark?P.black:C;
  const pal={k:INK,'*':dark?red[5]:gold[5],u:ENV.flame[1],v:ENV.flame[3],w:ENV.flame[4]};
  for(const [letters,ramp] of [['0123456',metal],['abcdef',dye],['ghij',gold.slice(1)],['mno',P.leather.slice(1)]])
   [...letters].forEach((c,i)=>pal[c]=ramp[Math.min(i,ramp.length-1)]);
  Object.assign(pal,RED.letters);
  if(W)W.ink(pal);
  const far={...pal},bright={...pal},dim={};
  for(let i=0;i<=6;i++){far[i]=metal[Math.min(metal.length-1,Math.max(0,i-1))];bright[i]=steel[i]}
  // a part's own cast shadow where it crosses the body: one hard step, the deepest tone of the harness
  for(const c of Object.keys(pal))dim[c]=dark?metal[0]:metal[1];
  function stamp(rows,a,x0,y0,map=pal,sway=0){
   const [x,y]=round(a);
   rows.forEach((row,j)=>{
    const shift=r(sway*(j/rows.length)**2);
    for(let i=0;i<row.length;i++)if(map[row[i]])L.px(x+i+x0+shift,y+j+y0,map[row[i]]);
   });
  }
  // Bone-local inverse raster. Integer samples, no interpolation or canvas transforms.
  function fit(rows,a,b,map=pal,anchor=0.5){
   const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
   const ux=dx/len,uy=dy/len,w=Math.max(...rows.map(q=>q.length)),h=rows.length;
   for(let y=Math.floor(Math.min(a[1],b[1])-w);y<=Math.max(a[1],b[1])+w;y++)
    for(let x=Math.floor(Math.min(a[0],b[0])-w);x<=Math.max(a[0],b[0])+w;x++){
     const s=(x-a[0])*ux+(y-a[1])*uy;
     if(s<0||s>=len)continue;
     const i=Math.floor((x-a[0])*uy-(y-a[1])*ux+w*anchor);
     const c=map[rows[Math.min(h-1,Math.floor(s*h/len))][i]];
     if(c)L.px(x,y,c);
    }
  }
  // ---- the body stood up around the old rig's hands
  const feet=p.feet||[[-p.s,0],[p.s,0]];
  const ankles=[0,1].map(i=>flat?pt(S.hip,i?-30:-27,i?2:1):[ox+feet[i][0],oy+feet[i][1]-3]);
  let lift=flat||falling===2?0:B.lift;
  // a wide stance sinks the hips: never lift him off a planted foot
  const far2=h=>Math.max(...[0,1].map(i=>feet[i][1]?0:Math.hypot(ankles[i][0]-(h[0]+(i?2:-2)),ankles[i][1]-h[1])));
  while(lift>0&&far2(pt(S.hip,0,-lift))>TH+SN-.4)lift-=.5;
  const hip=pt(S.hip,0,-lift),lean=S.lean+(p.arch||0)*rad;
  const neck=step(hip,lean,flat||falling===2?(heavy?17:16):B.torso),chest=mix(hip,neck,.84);
  const tw=p.tw||0;
  let sh=pt(step(chest,lean-Math.PI/2,heavy?5:4),tw,0),back=pt(step(chest,lean+Math.PI/2,4),-tw,0);
  // the shoulder follows a long reach before the elbow has to open past straight
  const pull=(a,b,l,most)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return d>l?mix(a,b,Math.min(most,d-l)/d):a};
  const want=falling&&!flat?pt(chest,p.h,p.v+2):hand;
  sh=pull(sh,want,A1+A2-.3,5);
  const arm=ikp(sh,want,A1,A2,1);
  const hd=p.hd||[0,0],head=flat?pt(neck,5,0):pt(neck,2+hd[0],-3+hd[1]);
  const wind=r((p.wind||0)+p.x*.8);
  const front=second?S.front:pt(S.front,(p.sw||0)-tw,(p.sy||0)-(flat?0:lift*.5));
  const fd=Math.hypot(front[0]-back[0],front[1]-back[1]);
  const farRoot=second&&fd>A1+A2-.01?mix(back,front,1-(A1+A2-.01)/fd):back;
  const farArm=ikp(farRoot,front,A1,A2,-1);
  const offN=second?off:p.bash||p.guard?off:farArm.end;
  const sleeve=plate[B.sleeve]||plate.upper;
  const G=K&&{L,p,S,pal,far,bright,dim,metal,dye,stamp,fit,sh,back,neck,hip,chest,head,lean,wind,flat,falling,lift,ox,oy,tw,offN,arm,farArm,edge:S.edge,reach,grip,theta,second,off,hand};
  if(K)K.dress(G);
  // KIND: the mantle. It follows the shoulder seam; loose hems trail and settle after contact.
  if(K)K.mantle(G);else
  if(!flat){
   const span=lord?41:iron?28:watch?34:heavy?32:type==='spear'?18:24;
   for(let j=0;j<span&&sh[1]+j<oy-2;j++){
    const t=j/span,flap=r((wind+4)*t*t),x=r(sh[0]-3-t*(lord?14:watch?9:7))-flap;
    const row=t<.14?'..cdedddccbcbb':t<.29?'cdeedccbcbbaaba':t<.57?'cddcbcbaabccbaaa':t<.82?'cdcbabbabcbbabaa':t<.92?'cbbaabaacbbaa.ba':lord?'hhg.bba.hihg..a':'bba..ba.bba...a';
    stamp([row],[x,r(sh[1])+j],0,0);
    if(lord||tower||watch)stamp([t>.9?'aaabbbahhg':'abbcbbaabbba'],[x+14,r(sh[1])+j],0,0);
   }
  }
  if(W)W.mantle({stamp,sh,wind,oy,flat,r});
  function leg(i){
   const root=pt(hip,i?2:-2,0),{mid:knee,end}=ikp(root,ankles[i],TH,SN,flat?1:-1),map=i?pal:far;
   if(i&&!flat){fit(suit.thigh,pt(root,1,1),pt(knee,1,1),dim);fit(suit.shin,pt(knee,-1,0),pt(end,-1,0),dim);}
   if(heavy)fit(suit.thigh,pt(root,-2,0),pt(knee,-1,0),far);
   fit(suit.thigh,root,knee,map);fit(suit.shin,knee,end,map);
   stamp(suit.knee,knee,-3,-3,map);
   stamp(plate.sabaton,end,-3,-3,map);
  }
  function limb(a,g,map,cast){
   if(cast){fit(sleeve,pt(a,0,1),pt(g.mid,0,1),dim);fit(plate.vambrace,pt(g.mid,0,1),pt(g.end,0,1),dim);}
   fit(sleeve,a,g.mid,map);fit(plate.vambrace,g.mid,g.end,map);
   stamp(plate.elbow,g.mid,-3,-2,map);
   stamp(plate.gauntlet,g.end,-3,-2,map);
  }
  // KIND: the Blood-red soldiers' own pieces (_gatehouse_red.mjs) hang on X
  const X={id,p,pal,far,stamp,fit,pt,step,hip,neck,sh,head,wind,flat,offN,edge,reach};
  RED.behind(X);
  limb(farRoot,farArm,far);
  leg(0);leg(1);
  if(!flat){
   const swing=-wind*.55+(p.kick||0);
   stamp(suit.skirt,hip,-7,1,pal,swing);
   if(heavy&&!lord)stamp(plate.hem,hip,-6,6,far,swing*.5);
   stamp(plate.fauld,hip,-6,1,pal,-wind*.2);
  }
  if(W)W.fauld({stamp,hip,wind,flat});
  const breast=plate[B.breast||'cuirass'];
  if(heavy)fit(breast,pt(neck,2,0),pt(hip,1,0),far);
  fit(breast,neck,hip);
  // KIND: the tabard down the breast
  if(!flat&&(type==='spear'||type==='mace'||lord||watch)){
   fit(['cddcbbb','cdedcbb','cddccbb','cdcbabc','chcbahb','cghbhba','cbghbba','bcghbba','bbchbaa','abcbbaa'],pt(neck,4,1),pt(hip,4,0));
  }
  if(W)W.breast({stamp,fit,neck,hip,sh,flat,step,lean});
  if(K)K.breast(G);
  if(!flat)stamp(suit.waist,hip,-8,-2);
  RED.chest(X);
  if(flat){
   // the mantle settles over the fallen back and trails behind the legs
   const cloak=['......bccdcb','...bcdddeddccb','.bcddccdcccbbbbba','bcdccbbccbbbaaabbbaa','abbbaaabbbaaaaaaabbaaa'];
   stamp(cloak,hip,lord||watch?-19:-13,-13-(p.puff?1:0));
   if(p.puff)stamp(['...bcddcb','.bcdccccbba'],hip,-9,-16);
   stamp(['.bccba','bcbbbaa','abbaaaa'],hip,lord||watch?-27:-20,-9);
  }
  stamp(['..bcccdddddccbb','abccdeedccbbbaa','..bcbbbaaabbba','....aaabbba'],neck,-8,-2);
  const helm=heads[type],h=helm.length;
  if(flat)fit(helm,pt(head,6,-1),pt(head,-7,-1));
  else{
   stamp(lord||heavy?plate.gorget:plate.aventail,head,-3,-2);
   const tilt=(p.tilt||0)*rad,top=step(head,-Math.PI/2+tilt,h-1);
   // KIND: crest and horns ride the crown
   if(W&&W.crest)W.crest({stamp,top,h,wind,r});else
   if(['greatsword','mace','kite'].includes(type)){
    stamp(suit.crest,pt(top,0,h-1),-18-r(wind*.3),-h-4,iron?{...pal,b:gold[1],c:gold[2],d:gold[3],e:gold[4],f:gold[5]}:pal,-wind*.5);
   }
   if(K)K.crown(G,pt(top,0,h-1),h,tilt);
   if(tilt)fit(helm,pt(top,1,0),pt(head,1,1),falling?{...pal,'*':INK}:pal);
   else stamp(helm,head,-5,-h+1,falling?{...pal,'*':INK}:pal,r(p.l*.2));
  }
  X.h=h;RED.helm(X);
  // KIND: the shield's face
  if(shield){
   const field=arms[type];
   if(flat)fit(field,pt(hip,-20,-4),pt(hip,9,-3));
   else {
    const shieldInk=skull?{...pal,1:P.black[1],2:P.black[2]}:iron?{...pal,2:P.grey[1],3:P.grey[2]}:pal;
    stamp(field,offN,skull?-3:-6,-(tower?16:8),shieldInk,p.guard?-3:2);
    if(p.bash)for(const [dy,n] of [[-12,4],[-3,6],[7,4]])for(let i=0;i<n;i++){L.px(r(offN[0])+10+i,r(offN[1])+dy,steel[i<n-2?6:4]);L.px(r(offN[0])+10+i,r(offN[1])+dy+1,steel[4]);}
   }
  }
  // KIND: the watch's lamp
  if(watch)stamp(suit.lamp,[offN[0],Math.min(oy-15,offN[1]+2)],-4,0,pal,r(-wind*.22));
  // The cut's smear: a hard crescent on the edge's own pivot and radius, three flat tones, widest at the blade.
  if(p.trail!==undefined&&Math.abs(p.trail-p.w)>7){
   const sweep=(p.trail-p.w)*rad,n=Math.ceil(Math.abs(sweep)*reach*1.6);
   for(let j=1;j<=n;j++){
    const t=j/n,a=theta+sweep*t,wide=Math.ceil(13*(1-t)**.8);
    for(let z=0;z<wide;z++){
     const b=step(grip,a,reach-z-t*4);
     L.px(...round(b),steel[z<2?(t<.5?6:5):z<5&&t<.7?5:t>.6?3:4]);
    }
   }
  }
  // A thrust's speed lines: straight, hard, behind the point.
  if(p.jab){
   for(const [d,from,n] of [[-4,6,22],[4,2,26],[-7,16,12],[7,13,14]])
    for(let i=0;i<n;i++){const q=round(edge(reach-from-i,d));L.px(q[0],q[1],steel[i<4?6:i<n-5?5:3]);}
  }
  const blade=(rows,lo,hi,map=bright)=>fit(rows,edge(lo),edge(hi),map);
  if(K&&K.weapon(G,blade)){}else
  if(staff||type==='mace'){
   blade(['1341','mnom','mnmm','mnom','mnom','mnom','gihg'],staff?-15:-6,reach-6);
   const axe=dark||type==='axe'||watch;
   if(W)W.head({blade,reach});else
   if(type==='axe')blade(RED.halberd,reach-20,reach);else
   if(axe)blade(dark?arms.crescent:arms.beak,reach-(dark?19:16),reach);
   else if(type==='hammer'||type==='mace')blade(arms[type],reach-13,reach);
   else blade(RED.spearHead,reach,reach-18);
   if(type==='spear')RED.flag(X);
  }else{
   blade(['ihg','mom','nom','mom','hih'],-8,6);
   blade(['....h','..ghih','ghiiijhhhg','iihghgghhi','hg......gh'],3,8);
   blade(type==='falchion'?['.6','.56','.456','3456','33456','23346','23346','12346','12346','12346','1346','1346','ihg']:
    ['..6','..56','.3456','23456','23456','23456','23456','23456','23456','23456','23456','23h56','23i56','23h56','23456'],reach,7);
  }
  if(two&&!falling)stamp(plate.gauntlet,off,-3,-2);
  limb(sh,arm,pal,!flat);
  // the shove of a close press: the forearm's own lines
  if(p.press)for(const [dy,n] of [[-5,4],[0,6],[5,4]])for(let i=0;i<n;i++){L.px(r(hand[0])+5+i,r(hand[1])+dy,steel[i<n-2?6:4]);L.px(r(hand[0])+5+i,r(hand[1])+dy+1,steel[4]);}
  RED.front(X);
  const keep=K&&L.d.slice();
  // KIND: the pauldron, its trim and the cloth on the shoulder
  const cop=lord||iron||type==='axe'?suit.wing:heavy?suit.shell:suit.guard;
  if(!flat)stamp(cop,sh,-7,-3,dim);
  stamp(cop,sh,-7,-4);
  if(heavy)stamp(['..h','ghiig','.ghg'],sh,-4,2);
  if(!flat&&(lord||type==='mace'||type==='axe'||tower)){
   const trim=dark||iron||lord?['.....h','...hig','..ihg','ghhg']:['....e','..edd','cdcc','bbba'];
   stamp(trim,sh,-7,2);
   stamp(['.34433221','33221111','11ghhhg'],sh,-8,6);
  }
  if(!flat&&(watch||type==='spear'))stamp(['.cdedddccbb','cdccbbbaa','bbbaaa'],sh,-6,-2,watch?{...pal,c:red[2],d:red[3],e:red[4]}:pal);
  if(!flat&&(!iron&&!lord||type==='greatsword')){
   const band=watch?{...pal,d:red[4],e:red[5],c:red[3],b:red[1]}:pal;
   stamp(['...cdddeeed','..bcdccbbba','..cbbbaa'],sh,-7,-3,band);
  }
  RED.shoulder(X);
  if(W)W.top({L,stamp,sh,neck,hip,offN,oy,flat,wind,r,pal});
  // The held tell: one hard glint on the weapon (the shield's rim when the shield is the blow).
  if(p.glint){
   const g=tower&&p.guard?pt(offN,1,-15):edge(reach-3);
   stamp(plate.glint,g,-3,-3,{5:steel[5],6:steel[6]});
  }
  if(K){L.d.set(keep);K.finish(G);}
  if(!flat)L.d.fill(0,oy*L.w);
  rim(L,[metal,dye,steel]);
  L.outline(INK);L.d.fill(0,oy*L.w);
  return {img:L,ox,oy,hitBox:S.hitBox};
 }
 return {draw,anims};
}
// One light, upper left: the top of every silhouette edge of plate or cloth climbs one step of its own ramp, and the
// deepest tones along the under edge take the cold bounce (one step up from the pit). Runs before the outline.
function rim(L,ramps){
 const where=new Map();
 for(const R of ramps)R.forEach((c,i)=>{if(!where.has(c))where.set(c,[R,i])});
 const src=new Uint32Array(L.d),w=L.w,h=L.h,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&src[y*w+x]>>>24;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const c=src[y*w+x];if(!(c>>>24))continue;
  const at=where.get(c);if(!at)continue;
  const [R,i]=at;
  if(!A(x,y-1)&&A(x,y+1)&&i<R.length-1&&i>0)L.d[y*w+x]=R[i+1];
  else if(!A(x,y+1)&&!A(x+1,y)&&i<2&&A(x,y-1))L.d[y*w+x]=R[i+1];
 }
}

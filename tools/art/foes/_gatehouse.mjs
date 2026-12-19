// Phobos melee line. Coordinates are relative to planted feet, facing right.
// The hand and blade transforms also supply the live edge of each blow.
import {heads,suit,arms} from './_harness.mjs';
import {ikp} from '../rig.mjs';
import {INK} from '../palette.mjs';
import {Img, ENV} from './_garrison.mjs';
import {PHOBOS as P} from '../palette.mjs';
const gold=ENV.gold, red=P.blood, steel=P.plate, rad=Math.PI/180;
const kits={
  redsword:['falchion',-18,36], redspear:['spear',-7,52], redhalberd:['axe',-60,47],
  redshield:['tower',-63,29], watchman:['bill',-73,45], sergeant:['mace',-103,33],
  ironsword:['kite',-48,38], ironhalberd:['hammer',-69,46],
  knightcaptain:['greatsword',-36,50], blackknight:['greataxe',-27,49], skullknight:['bone',-49,39]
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
 // hip travel, compression, shoulder lead, weapon hand relative to chest, blade angle, stance
 function pose(x=0,y=0,l=2,h=9,v=5,w=ready,s=8,o={}){return {x,y,l,h,v,w,s,...o}}
 function anims(){
  const clip=(rows,loop=false,speed)=>({loop,speed,frames:rows.map(([dur,p,hit,ev])=>({dur,p,hit,ev}))});
  const gait=run=>clip(Array.from({length:8},(_,i)=>{
   const t=i*Math.PI/4,a=[1,.5,0,-.5,-1,-.5,0,.5][i],b=Math.sin(t),k=run?12:8;
   return [run?2:4,pose(0,Math.round((run?4:2)*Math.abs(a)),run?8:stance[0]+1,run?15:stance[1],run?0:stance[2]+b*2,run?0:ready+5*b,8,
    {feet:[[k*a,-Math.max(0,-b)*(run?8:5)],[-k*a,-Math.max(0,b)*(run?8:5)]],wind:3+b*3}),run]
  }),true,run?3:1);
  const A={idle:clip([0,1,2,1,0,-1].map((n,i)=>[8,pose(0,n*.66,stance[0]+n*.24,stance[1],stance[2]-n*.3,ready+n*1.4,stance[3],{wind:i%4})]),true),
   walk:gait(false),hurt:clip([[4,pose(-4,3,-6,8,0,-78)],[5,pose(-3,6,-2,10,7,12)],[4,pose(0,3)]]),
   jump:clip([[5,pose(0,6,6)],[7,pose(0,-1,5,10,0,-56,8,{feet:[[-8,-9],[9,-5]]})],[8,pose(0,0,2,10,3,-28,8,{feet:[[-9,-5],[9,0]]})]]),
   land:clip([[5,pose(1,7,7,11,5,4)],[5,pose(0,3,4)]]),
   death:clip([[5,pose(-4,1,-6,12,-4,-78)],[6,pose(-5,7,-4,8,3,-39)],[6,pose(-2,12,4,9,7,0,10,{drop:1})],[5,pose(1,15,13,10,5,4,11,{drop:2})],[5,pose(2,19,19,13,3,1,12,{drop:3})],[12,pose(2,21,20,12,1,0,12,{drop:4})]])};
  const tell={tell:1},slam={shake:1};
  // Each windup holds a different silhouette. Wind-down is vulnerable.
  function blow(n,wind,load,snap,cut,end,beats,impact){
   A[n]=clip([[5,wind],[beats,load,false,tell],[3,snap],[3,{...cut,trail:snap.w},true,impact],[4,{...end,trail:cut.w},true],
    [6,{...end,y:end.y+1,wind:6}],[7,pose(2,4,5,10,7,Math.max(-48,Math.min(10,end.w)),10)],[5,pose()]]);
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
  A.check=clip([[5,pose(-2,3,1,5,3,-71)],[9,pose(-4,4,0,2,2,-85),false,tell],
   [3,pose(0,4,3,5,4,-75)],[5,pose(3,4,6,15,6,-68,10,{press:1}),true],
   [6,pose(2,5,4,8,5,-69)],[9,pose()]]);
  if(type==='spear'){
   A.attack=A.impale; delete A.impale;
   A.hopthrust=clip([[6,pose(0,6)],[11,pose(-2,8,1,5,4,-40),false,tell],[4,pose(0,1,4,8,-3,-60)],[4,pose(1,0,4,10,-7,-58),true],[6,pose(1,0,4,10,-6,-53),true],[5,pose()]]);
  }
  if(shield){
   A.block=clip([[5,pose(-3,4,1,4,4,-74,10,{guard:1})],[12,pose(-1,3,3,6,5,-69,9,{guard:1})]]);
   if(tower)for(const n of ['attack','gbreak']){
    const d=n==='attack'?0:5;
    A[n]=clip([[5,pose(-2,2,0)],[d?22:13,pose(-4,5,-2,4,8,-80,9,{guard:1}),false,tell],
      [4,pose(3,4,7,4,6,-74,12,{bash:10+d}),true,slam],[4,pose(5,6,7,6,5,-66,13,{bash:11+d}),true],[9,pose(3,6,5,7,6,-68)],[9,pose()]]);
   }
  }
  if(watch||type==='mace')A[watch?'alarm':'call']=clip([[6,pose()],[12,pose(0,1,-1,8,3,-75,8,{call:10}),false,tell],[18,pose(0,-1,-2,7,0,-86,9,{call:21}),false,{call:1}],[8,pose(0,0,1,8,2,-71,8,{call:9})]]);
  if(lord&&!skull){A.charge=gait(true);A.brace=clip([[6,pose(-3,3,4,7,3,-26),false,tell],[14,pose(-4,6,6,10,0,0,11)]]);}
  // Each attack resolves into this fighter's own guard. Keep the drill's duration.
  for(const n of ['attack','reap','impale','rising','check','gbreak']){
   if(A[n])A[n].frames.at(-1).p=A.idle.frames[0].p;
  }
  return A;
 }
 function draw(p){
  const ox=100,oy=132,L=new Img(224,160),r=Math.round;
  const metal=dark?[P.black[1],P.black[2],P.black[4],P.black[5],steel[4],steel[5],steel[6]]:M;
  const dye=watch?P.black:skull?P.grey:dark?P.black:C;
  const pal={k:INK,'*':dark?red[5]:gold[5],u:ENV.flame[1],v:ENV.flame[3],w:ENV.flame[4]};
  for(const [letters,ramp] of [['0123456',metal],['abcdef',dye],['ghij',gold.slice(1)],['mno',P.leather.slice(1)]])
   [...letters].forEach((c,i)=>pal[c]=ramp[Math.min(i,ramp.length-1)]);
  const far={...pal},bright={...pal};
  for(let i=0;i<=6;i++){far[i]=metal[Math.min(metal.length-1,Math.max(0,i-1))];bright[i]=steel[i]}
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
  const step=(a,t,d)=>pt(a,Math.cos(t)*d,Math.sin(t)*d);

  const falling=p.drop||0,flat=falling>=3;
  // Straker reference: hip 32.19, neck 48.18, ankle 3. Armor rests lower in guard.
  const hip=[ox+p.x,oy-(flat?6:falling===2?13:31-p.y)+(heavy?0:1)];
  const lean=flat?-0.07:falling===2?-0.65:-Math.PI/2+p.l*.057;
  const neck=step(hip,lean,heavy?17:16),chest=mix(hip,neck,.84);
  const sh=step(chest,lean-Math.PI/2,heavy?5:4),back=step(chest,lean+Math.PI/2,4);

  const head=pt(neck,flat?5:2,flat?0:-2);
  const wind=r((p.wind||0)+p.x*.8);
  const feet=p.feet||[[-p.s,0],[p.s,0]];
  const two=pole&&!watch||lord&&!skull,staff=pole||dark;
  const reach=length+(pole?4:lord?4:1);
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
  const front=second?edge(slide):pt(back,shield?(p.bash?19:11):watch?13:p.call?6:5,flat?0:(shield?10:8)-(p.call||0));
  // Let the far shoulder protract on a reach instead of extending a forearm.
  const distance=Math.hypot(front[0]-back[0],front[1]-back[1]);
  const farRoot=second&&distance>17.49?mix(back,front,1-17.49/distance):back;
  const farArm=ikp(farRoot,front,9,8.5,-1);
  const off=second?front:farArm.end;
  // Mantle follows the shoulder seam. Loose hems trail and settle after contact.
  if(!flat){
   const span=lord?41:iron?28:watch?34:heavy?32:type==='spear'?18:24;
   for(let j=0;j<span&&sh[1]+j<oy-2;j++){
    const t=j/span,flap=r((wind+4)*t*t),x=r(sh[0]-3-t*(lord?14:watch?9:7))-flap;
    const row=t<.14?'..cdedddccbcbb':t<.29?'cdeedccbcbbaaba':t<.57?'cddcbcbaabccbaaa':t<.82?'cdcbabbabcbbabaa':t<.92?'cbbaabaacbbaa.ba':lord?'hhg.bba.hihg..a':'bba..ba.bba...a';
    stamp([row],[x,r(sh[1])+j],0,0);
    if(lord||tower||watch)stamp([t>.9?'aaabbbahhg':'abbcbbaabbba'],[x+14,r(sh[1])+j],0,0);
   }
  }
  if(flat){
   const hem=['.......bcbbabbbccbbbba','....bcdccbbbccbbbcbbaaaa','..bcdddeedddcbbbaaaaabbba','bcdccbbbccccbbbaaaaabbaa','aaaabbaaabbbaaaaaaaaaaa'];
   stamp(hem,hip,lord||watch?-33:-22,1);
   if(lord||heavy)stamp(hem,hip,-13,1);
  }
  function leg(i){
   const root=pt(hip,i?2:-2,0),ankle=flat?pt(hip,i?-26:-23,i?3:1):[ox+feet[i][0],oy+feet[i][1]-3];
   const {mid:knee,end}=ikp(root,ankle,15.5,15,-1),map=i?pal:far;
   if(heavy)fit(suit.thigh,pt(root,-2,0),pt(knee,-1,0),far);
   fit(suit.thigh,root,knee,map);fit(suit.shin,knee,end,map);
   stamp(suit.knee,knee,-3,-3,map);
   stamp(suit.shoe,end,-3,-3,map);
  }
  function limb(a,g,map){
   fit(suit.upper,a,g.mid,map);fit(suit.vambrace,g.mid,g.end,map);
   stamp(suit.elbow,g.mid,-3,-2,map);
   stamp(suit.fist,g.end,-3,-2,map);
  }
  limb(farRoot,farArm,far);
  leg(0);leg(1);
  if(!flat){
   stamp(suit.skirt,hip,-7,1,pal,-wind*.55);
   stamp(suit.tasset,hip,-10,1,iron||lord?pal:far,-wind*.2);
  }
  if(heavy)fit(suit.cuirass,pt(neck,2,0),pt(hip,1,0),far);
  fit(suit.cuirass,neck,hip);
  if(!flat&&(type==='spear'||type==='mace'||lord||watch)){
   fit(['cddcbbb','cdedcbb','cddccbb','cdcbabc','chcbahb','cghbhba','cbghbba','bcghbba','bbchbaa','abcbbaa'],pt(neck,4,1),pt(hip,4,0));
  }
  if(!flat)stamp(suit.waist,hip,-8,-2);
  stamp(['..bcccdddddccbb','abccdeedccbbbaa','..bcbbbaaabbba','....aaabbba'],neck,-8,-2);
  const helm=heads[type],h=helm.length;
  if(flat)fit(helm,pt(head,6,0),pt(head,-7,0));
  else{
   if(['falchion','greatsword','mace','kite'].includes(type)){
    stamp(suit.crest,head,-18-r(wind*.3),-h-4,iron?{...pal,b:gold[1],c:gold[2],d:gold[3],e:gold[4],f:gold[5]}:pal,-wind*.5);
   }
   if(dark||skull)stamp(suit.horns,head,-11,-h-3);
   stamp(helm,head,-5,-h+1,falling?{...pal,'*':INK}:pal,r(p.l*.2));
  }
  if(shield){
   const field=arms[type];
   if(flat)fit(field,pt(hip,-20,-4),pt(hip,9,-3));
   else {
    const shieldInk=skull?{...pal,1:P.black[1],2:P.black[2]}:iron?{...pal,2:P.grey[1],3:P.grey[2]}:pal;
    stamp(field,off,-6,-(tower?16:8),shieldInk,p.guard?-3:2);
   }
  }
  if(watch)stamp(suit.lamp,[off[0],Math.min(oy-15,off[1]+2)],-4,0,pal,r(-wind*.22));
  // Edges of a crescent share the pivot and radius of the cutting edge.
  if(p.trail!==undefined&&Math.abs(p.trail-p.w)>7){
   for(let j=1;j<=72;j++){
    const t=j/72,a=theta+(p.trail-p.w)*rad*t;
    for(let z=0;z<8*(1-t);z++){
     const b=step(grip,a,reach-z-t*5);
     L.px(...round(b),steel[z===0?5:t>.66?2:z<2?4:3]);
    }
   }
  }
  const blade=(rows,lo,hi,map=bright)=>fit(rows,edge(lo),edge(hi),map);
  if(staff||type==='mace'){
   blade(['1341','mnom','mnmm','mnom','mnom','mnom','gihg'],staff?-15:-6,reach-6);
   const axe=dark||type==='axe'||watch;
   if(axe)blade(dark?arms.crescent:arms.beak,reach-(dark?19:16),reach);
   else if(type==='hammer'||type==='mace')blade(arms[type],reach-13,reach);
   else blade(['..6','..56','.456','.4556','34456','23345','1234','.23','.hg'],reach,reach-17);
   if(type==='spear'&&!p.drop)stamp(['..eedc','..dccb','.cdcb','ccbb','bb','a'],edge(reach-17),-4,0,pal,-wind);
  }else{
   blade(['ihg','mom','nom','mom','hih'],-8,6);
   blade(['....h','..ghih','ghiiijhhhg','iihghgghhi','hg......gh'],3,8);
   blade(type==='falchion'?['.6','.56','.456','3456','33456','23346','23346','12346','12346','12346','1346','1346','ihg']:
    ['..6','..56','.3456','23456','23456','23456','23456','23456','23456','23456','23456','23h56','23i56','23h56','23456'],reach,7);
  }
  if(two&&!falling)stamp(suit.fist,off,-3,-2);
  limb(sh,arm,pal);
  stamp(lord||iron||type==='axe'?suit.wing:heavy?suit.shell:suit.guard,sh,-7,-6);
  if(heavy)stamp(['..h','ghiig','.ghg'],sh,-4,0);
  if(!flat&&(lord||type==='mace'||type==='axe'||tower)){
   const trim=dark||iron||lord?['.....h','...hig','..ihg','ghhg']:['....e','..edd','cdcc','bbba'];
   stamp(trim,sh,-7,0);
   stamp(['.34433221','33221111','11ghhhg'],sh,-8,4);
  }
  if(!flat&&(watch||type==='spear'))stamp(['.cdedddccbb','cdccbbbaa','bbbaaa'],sh,-6,-4,watch?{...pal,c:red[2],d:red[3],e:red[4]}:pal);
  if(!flat&&(!iron&&!lord||type==='greatsword')){
   const band=watch?{...pal,d:red[4],e:red[5],c:red[3],b:red[1]}:pal;
   stamp(['...cdddeeed','..bcdccbbba','..cbbbaa'],sh,-7,-5,band);
  }
  if(!flat)L.d.fill(0,oy*L.w);
  L.outline(INK);L.d.fill(0,oy*L.w);
  const tip=edge(reach),base=edge(staff?13:6);
  const pad=dark?9:type==='axe'||watch||type==='hammer'?7:4;
  const left=r(Math.min(tip[0],base[0])-ox)-3,top=r(Math.min(tip[1],base[1])-oy)-pad;
  const hitBox=p.press?[3,-42,r(hand[0]-ox)+1,16]:p.bash?[6,r(off[1]-oy)-16,r(off[0]-ox)+2,37]:
   [left,top,r(Math.abs(tip[0]-base[0]))+6,r(Math.abs(tip[1]-base[1]))+pad*2+1];
  return {img:L,ox,oy,hitBox};
 }
 return {draw,anims};
}

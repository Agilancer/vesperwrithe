import {Img} from '../px.mjs';
import {streetKit} from './_recast_street.mjs';
import {wardenSkin,wardenPose,wardenFinish} from './_recast_wardens.mjs';
// Full resolution joint-local drawings. Bind in the native painter, before
// weapons, front hands and dissolves. Logical units match hero idle_0.
// Reference: 64px ink height, pelvis 32.19, neck 48.18, shoulder span 9.79,
// upper/lower arm 8.5/7.5, femur/tibia 15.5/15, heel 3. No bitmap transforms.
import { PHOBOS as P, HERO, ENV, INK } from '../palette.mjs';
import { heads, suit } from './_harness.mjs';
import { restlessKit } from './_recast_restless.mjs';
import { isGarrison, ownPose, garrisonSkin, garrisonPose } from './_recast_garrison.mjs';
import { courtKit, courtPose } from './_recast_court.mjs';
import { marshKit, marshPose, marshFinish } from './_recast_marsh.mjs';
import { pitKit, pitPose, pitFinish } from './_recast_pit.mjs';
import { covenKit, covenPose } from './_recast_coven.mjs';
import { skyKit, skyFlight, skyGhost, skyPose, skyFinish, witchHat, witchFallen as skyWitchFallen } from './_recast_sky.mjs';
const plus = (a,x,y) => [a[0]+x,a[1]+y], r=Math.round;
const rows = s=>s.split('/');
const visor = {
 ...heads,
 raven:rows('......45/....45654/...4553432/..354333322/.35433345554/234444332221/13221kkk***kk/22233221k34554/12123433223345/11223223212/.112122122/..1111211'),
 citadel:rows('..g...h...g/..hi.ihi.ih/..ghiihhhhg/.34555444332/245443333321/2443334455553/33222111kk**k/2312344322343/1123443322332/1124332232322/1123221222121/.12112112121/..111111111'),
 barbute:rows('.....ii/....3ih3/...45ih43/..454hg432/.4533gh3221/34332gh22221/333345555555/23221kkk***k/12332kkk23k/112331kk12k/1122132kk2k/.112112121/..1111111'),
 headsman:rows('...abbcdcc/..bccddcbbb/.bccbbbaaaab/.ccbbakkk*** /bcdbbaakkkk/ccbbbcbaakk/bbabaacbbaa/bbabaaabbbab/baabcbbaaba/aaabcdcbba/.aabcbbba/..aabbba'),
 reliquary:rows('....ghhig/....hijhg/...gghhhhg/..hih33343g/.hih33445432/.ig232233321/.hg32kkkk**k/ghg322343321/hhg332232332/hhg233233232/ghg122232121/.hg12212211/..gg111111'),
 hound:rows('..6......5/..54...554/..454455432/.34543333322/345433222222/234322111kk*/123322k***k/2234321234432/11232212345554/1122211122332/.12121kkk12/..12122221/....11111'),
};
const atlas={
 ...suit,
 brigand:rows('...3455443332211/..345433211222221/.3443222233333332/234321345554456543/143234544333233343/132343332222122232/123322212332222122/122112334432233321/.1123454321234321/..12332112233221/..11112333321111/...123432222221/...112223333211/....1222111121/....111111111'),
 basilica:rows('..ghhgg....ghhgg/..hiiihgggghiiih/.345ghihhhihg3432/.34543gijihg34432/2344433ghhg344443/134332234h3433322/122233234h3233321/112334344h3443221/.11223443h344221/..1132222h22221/..1223332h233221/...122222g22221/...112233g33211/....1111111111'),
 fan:rows('6.........5/55.......54/454.....544/34543345543/.34555444332/.234443333321/..23222111221/...1134554321/...134432221/...12223443/....134432/....12221/.....11'),
 lion:rows('....hiiihhg/...iijhghhig/..hiihghhhihg/.hihhiggggigh/hihhjigkkiikg/ighhhigkgigkg/ghgiigghihiig/.gghhghgkkgg/.ghigggghhg/..ghiihggg/..ghhgggg/...ggg.g'),
 claw:rows('.....45..5/....454.54/..34554543/.455433332/34533211121/232213344321/12134433221/.1344221111/.122223432/..1343221/..132111/...111'),
 cuir:rows('....45665543/...4544333321/..454332222321/.3543211111121/243211344444321/321344554433221/12344333222211/13432211123321/.111234443321/..2344322111/..122233332/...1222211/....1111'),
 spur:rows('.....4/....54/...5543/..454332/.34543321/3432212221/132244332/123432211/.1222111/..1111'),
 fork:rows('......i.......i/......ih.....hi/.....hih.....hih/....hihg.....ghih/...hihg.......ghih/..hihg.........ghih/.gihg...........ghig/..hihg.........ghih/...ghhhg.....ghhhg/.....gghhggghhgg'),
 sail:rows('.............f/...........eed/.........eefed/.......eefedc/....deeedccb/...decdccbaa/..edccbbaaa/.edcbbba/edcbba/dcbaa/bbaa/aa'),
 comet:rows('.............defed/.........cdefffeedd/.......cdeeedcccdeed/.....cdedccbbbbaacddb/...cddcbbaaa.....accb/..cdccbaa..........ab/.dccba/ccba/cba/aa'),
 veil:rows('....cddedcc/...cdeedcbbb/..cdeedcbbaa/.cddcbbabbaa/.dcbbaababa/cdcba.abaa/cbbaa..bba/bbaaa..aba/bba.a...a/ba..a/a'),
 mantle:rows('.......deeddccb/.....cdeedccbbaa/....cddccbbbaaab/..cddccbbabbbaab/.cddcbbbaabcbba/.dccbabbaccbbaa/cdcbbaabcdcbaa/dcbbaabcddcbaa/dcbaabccdcbaa/cbbaabcdccbaa/bba.bcdccbaa/ba..bccbbaa/a...bcbaa/....bbaa/....baa/....aa'),
 stole:rows('...hiihhgg/..hidddebhg/.hgeedccbgg/.ghddcbbagh/.ghcdcbbagh/.ghbcdcbagh/.ghabddbagh/.ghabccbagh/.ghacdcbaig/ghbcdcbagh/ghbccbbagh/ghccbbagh/hiedccbhg/hihhihhg/..g..g'),
};
const metals={
 frost:[...P.frost,P.plate[6]], iron:P.plate,
 abyss:[P.black[1],P.black[2],P.black[3],P.black[4],P.black[5],P.plate[4],P.plate[6]],
 gild:[ENV.gold[0],ENV.gold[1],ENV.gold[2],ENV.gold[3],ENV.gold[4],ENV.gold[5],P.bone[5]],
 ivory:[P.rag[2],...P.bone],
};
const plans = {};
// The death painter dresses its own poses in the same skins as the living foes.
export const costumeOf = id => plans[id];
// Mass, metal, dye, face, shoulder, headpiece, mantle length, stance pitch,
// then separate action source, draw angle and impact angle for each move.
function plan(id,mass,metal,dye,face,shoulder,crown,tail,pitch,...actions){
 plans[id]={id,mass,metal,dye,face,shoulder,crown,tail,pitch,actions};
}
plan('axeknight',2,'iron','blood','raven','claw','comet',24,8,'throwLo 130 55','throwHi 215 72','throwHi 154 86');
plan('shieldknight',3,'abyss','royal','citadel','lion','fork',32,10,'bash 102 89','cut 38 80','cut 12 143');
plan('halberdier',2,'ivory','forest','barbute','fan','sail',22,6,'thrustLong 127 91','sweep 152 57','thrust 35 101');
plan('greatknight',3,'iron','violet','greatsword','cuir','horns',46,1,'cleave 187 38','cleave 204 18','rise 6 123');
plan('lancer',1,'abyss','blood','spear','wing','comet',35,13,'ready 107 90','run 139 82','skid 55 117');
plan('flailknight',3,'abyss','storm','hound','claw','fork',21,9,'lash 165 64','whirl 65 132','windup 175 21');
plan('crossbowman',1,'iron','grey','bill','guard','veil',19,12,'aim0 108 82','aim1 121 90','aim2 137 76');
plan('hollowchamp',2,'abyss','blood','greataxe','fan','horns',42,7,'leap 25 139','lunge 114 92','back 66 154');
plan('executioner',3,'abyss','blood','headsman','lion','veil',28,14,'wrench 133 46','chop 201 55','chop 178 18');
plan('bannerknight',2,'gild','blood','mace','wing','comet',34,2,'jab 139 89','rally 177 129','jab 142 53');
plan('bellwarden',3,'gild','ochre','reliquary','cuir','fork',37,4,'toll 166 82','toll 188 25','toll 104 68');
plan('squire',0,'iron','royal','kite','guard','sail',13,13,'stab 55 87','hop 11 127','stab 126 77');
plan('hammerknight',3,'iron','forest','hammer','fan','fork',30,11,'pound 191 21','pound 36 134','pound 129 76');
plan('javelineer',1,'ivory','forest','raven','claw','sail',26,7,'poke 119 90','poke 71 134','throw 168 101');

function palette(s,far){
 const metal=metals[s.metal], cloth=P[s.dye]||HERO[s.dye];
 const map={k:INK,B:HERO.hair[0],W:HERO.shirt[3],M:HERO.skin[0],'*':s.metal==='gild'||s.face==='headsman'?P.plate[6]:s.dye==='blood'?ENV.flame[4]:ENV.gold[5]};
 for(const [keys,values] of [['pqrst',HERO.skin],['0123456',metal],['abcdef',cloth],['ghij',ENV.gold.slice(1)],['mno',P.leather.slice(1)]])
  [...keys].forEach((k,i)=>map[k]=values[Math.max(0,Math.min(values.length-1,i-(far?1:0)))]);
 if(s.role){
  const trim=['frost','storm','coat','rag'].includes(s.dye)?P.frost:
   ['forest','blood','ember'].includes(s.dye)?P.bone:null;
  if(trim)for(const [j,k] of [...'ghij'].entries())map[k]=trim[j+(far?1:2)];
 }
 return map;
}
function stamp(L,a,m,x,y,pal,sway=0){
 const x0=r(a[0])+x,y0=r(a[1])+y;
 m.forEach((row,j)=>{
  const q=r(sway*(j/m.length)**2);
  for(let i=0;i<row.length;i++)if(pal[row[i]])L.px(x0+i+q,y0+j,pal[row[i]]);
 });
}
// Inverse sample a mask in a bone's longitudinal frame, one pixel per column.
function bone(L,a,b,m,pal,centre=.5){
 const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
 if(d<1)return;
 const u=dx/d,v=dy/d,w=Math.max(...m.map(l=>l.length)),p=Math.ceil(w*.65);
 for(let y=Math.floor(Math.min(a[1],b[1]))-p;y<=Math.max(a[1],b[1])+p;y++)
  for(let x=Math.floor(Math.min(a[0],b[0]))-p;x<=Math.max(a[0],b[0])+p;x++){
   const t=(x-a[0])*u+(y-a[1])*v;
   if(t<0||t>=d)continue;
   const key=m[Math.min(m.length-1,Math.floor(t*m.length/d))][Math.floor((x-a[0])*v-(y-a[1])*u+w*centre)];
   if(pal[key])L.px(x,y,pal[key]);
  }
}
// A wind-folded crown over a stiff, pinned brim. Only the tip can
// bend in flight. The lower edge stays indexed to the sibyl's brow.
const witchCrown = [
 '....fedc',
 '..eddccbbb',
 '.edb..cccbbb',
 'db.....bccdcb',
 'a.......bedccb',
 '.........dffcbb',
 '..........efdcba',
 '..........dedccba',
 '..........ccbaabba',
 '.........decbaabccb',
 '.........efedcccbbba',
 '........deedccbbbbba',
 '........edccbbbbbaaba',
 '.......dcbbaaammmiibba',
 '.......aoonnghhhi*jigh',
 '......giijjiiihhihihgga',
 '.....ahhhggggggggghbaab',
 '.....ccccbbbbbbbaaaabcccdd',
 '...cdefffeeddcccccddddeeffedc',
 '.defedccbbbaaaaaabbbccccbbbaab',
 'efedcbbaaaaaakkkkkkaaaa',
 'cbbbaaa',
];
const witchFallen = [
 '..................de',
 '.................dec',
 '................deb',
 '...............ieh',
 '............dcghiba',
 '........dffffcgiaab',
 '...eddddeedcciihcbb',
 '.edccbaabbbbgihbbdc',
 'db...abcccbbghgbbec',
 'a......baaaabbbaafe',
 '.................bb',
];

export function harness(F,g,p,T){
 const art=p.recast;
 if(!art)return null;
 const ward=wardenSkin(F,g,p,T,art);if(ward)return ward;
 if(isGarrison(art.s.id))return garrisonSkin(F,g,p,T);
 const {s,wind,flat}=art,main=palette(s,false),dim=palette(s,true);
 const neck=T(g.neck||g.N),hip=T(g.hip||g.H),a=g.armN||g.aN,near=T(a?.sh||g.shN||g.neck);
 const engine=(s.role==='forge'&&s.mass>1)||s.id==='snowgolem';
 const beast=['marsh','hell','raptor','frost'].includes(s.role);
 const deadBody=['bones','corpse','spirit'].includes(s.role);
 const part=fn=>F.part(fn,{sep:INK}),heavy=s.mass>=2;
 F.recast=true;
 function back(){
  if(engine||flat||s.id==='bonecrawler')return;
  if(beast&&s.tail<12)return;
  if(s.role==='spirit'){
   part(L=>{
    const tip=plus(hip,-9-wind,Math.min(s.tail,F.oy-hip[1]-2));
    bone(L,neck,tip,atlas.mist,dim);
    bone(L,plus(hip,4,-4),plus(tip,10,-3),atlas.mist,main);
   });
   return;
  }
  part(L=>{
   if(s.role){
    const target=plus(hip,-s.tail*.45-4-wind,Math.min(s.tail*.68,F.oy-hip[1]-4));
    if(s.id==='witch')target[1]=hip[1]+6;
    if(s.mass||s.tail>=20)bone(L,plus(neck,-3,0),target,atlas.mantle,main);
    if(s.role==='robe'&&s.mass>=2)bone(L,neck,plus(target,6,0),atlas.frock,dim);
    return;
   }
   const reach=s.tail<26?.28:s.crown==='comet'?.48:.17;
   const root=plus(neck,-6,1),tip=plus(hip,-6-s.tail*reach-wind,s.tail-(hip[1]-neck[1])-Math.abs(wind)*.5);
   bone(L,root,tip,atlas.mantle,main);
   if(s.mass===3&&s.tail>28)bone(L,plus(root,5,0),plus(tip,8,-5),atlas.mantle,dim);
  });
 }
 function leg(L,l,far){
  const root=T(l.root),knee=T(l.knee),ankle=T(l.ankle||l.ank),m=far?dim:main;
  if(engine){
   bone(L,root,knee,atlas.piston,m);bone(L,knee,ankle,atlas.piston,m);
   stamp(L,knee,atlas.guard,-5,-4,m);
   stamp(L,ankle,atlas.mallet,-6,-6,m);return;
  }
  if(beast){
   const talon=s.role==='raptor'||s.role==='hell';
   if(heavy)bone(L,plus(root,-2,0),plus(knee,-2,0),atlas.tendon,dim);
   bone(L,root,knee,atlas.tendon,m);
   bone(L,knee,ankle,talon?atlas.femur:atlas.tendon,m);
   stamp(L,knee,heavy?atlas.fin:['.4543','34332','12321'],heavy?-5:-2,heavy?-4:-2,m);
   if(flat)bone(L,ankle,plus(ankle,-1,-7),atlas.clawed,m);
   else stamp(L,ankle,talon?atlas.clawed:atlas.web,-4,-3,m);
   return;
  }
  if(deadBody){
   bone(L,root,knee,s.role==='bones'?atlas.femur:atlas.soft,m);
   if(s.mass>=2)bone(L,plus(root,-2,0),plus(knee,-2,0),atlas.soft,dim);
   bone(L,knee,ankle,heavy?suit.shin:atlas.femur,m);
   stamp(L,knee,['.4553','343332','123221','.111'],-2,-2,m);
   if(flat)bone(L,ankle,plus(ankle,-2,-7),atlas.toes,m);
   else stamp(L,ankle,atlas.toes,-3,-3,m);
   return;
  }
  if(s.id==='doll'||s.id==='ballerina'||s.id==='marionette'){
   const silk={...m,a:P.bone[1],b:P.bone[2],c:P.bone[3],d:P.bone[4]};
   bone(L,root,knee,atlas.soft,silk);
   bone(L,knee,ankle,['.bcddb','bcccb','bcdbb','bcccba','bcdbb','bcdbb','.bcb','.dcb','.bdb','.bcb'],silk);
   stamp(L,knee,['.3454','34kk43','13kk31','.1221'],-3,-2,s.id==='marionette'?m:silk);
   const slipper=['..dccb','..bccb','..abcdcb','.cdccdeed','abcdeccba','..aaaaaa'];
   if(flat||l.pitch>16)bone(L,ankle,plus(ankle,3,flat?-6:6),slipper,m);
   else stamp(L,ankle,slipper,-3,-2,m);
   return;
  }
  if(s.role){
   bone(L,root,knee,atlas.soft,m);bone(L,knee,ankle,atlas.gaiter,m);
   stamp(L,knee,['.ccbbba','bcccbba','abcbaa','..aba'],-3,-2,m);
   if(flat)bone(L,ankle,plus(ankle,-2,-8),atlas.foot,m);
   else stamp(L,ankle,atlas.foot,-3,-3,m);
   return;
  }
  if(heavy)bone(L,plus(root,-2,0),plus(knee,-2,0),suit.thigh,dim);
  bone(L,root,knee,suit.thigh,m);bone(L,knee,ankle,suit.shin,m);
  stamp(L,knee,heavy?atlas.spur:suit.knee,-4,heavy?-5:-3,m);
  if(flat)bone(L,plus(ankle,-1,1),plus(ankle,1,-8),suit.shoe,m);
  else stamp(L,ankle,suit.shoe,-4,-3,m);
 }
 function chest(L){
  if(s.role){
   if(engine){
    bone(L,plus(neck,-4,0),plus(hip,-3,0),atlas.boiler,dim);
    bone(L,plus(neck,4,0),plus(hip,2,0),atlas.boiler,main);
    stamp(L,hip,suit.waist,-8,-3,main);
    return;
   }
   if(beast){
    const hull=s.role==='marsh'&&!s.id.includes('gh')?atlas.scale:atlas.ghoul;
    if(heavy)bone(L,plus(neck,-3,0),plus(hip,-2,0),hull,dim);
    bone(L,neck,hip,hull,main);
    if(s.id==='biledemon')stamp(L,hip,atlas.bile,-4,-11,main);
    if(!flat&&s.tail>=8){
     stamp(L,hip,atlas.baldric,-6,-3,main);
     if(s.tail>=14)bone(L,hip,plus(hip,-wind-4,s.tail*.7),atlas.veil,main);
     if(heavy)stamp(L,neck,atlas.collar,-6,-3,main);
    }
    return;
   }
   if(deadBody){
    if(s.role==='spirit')bone(L,neck,plus(hip,0,4),atlas.mist,main);
    else if(heavy)bone(L,plus(neck,-4,0),plus(hip,-2,0),atlas.ghoul,dim);
    bone(L,neck,hip,s.role==='corpse'?atlas.ghoul:atlas.ribs,main);
    if(!flat&&s.id!=='bonecrawler'){
     if(s.tail>=14)bone(L,plus(hip,-2,0),plus(hip,-wind-5,Math.min(s.tail,F.oy-hip[1]-3)),atlas.veil,main);
     if(s.role!=='spirit')stamp(L,hip,atlas.baldric,-6,-3,main);
     if(s.role!=='bones'||heavy)stamp(L,neck,atlas.scarf,-6,-2,main);
    }
    return;
   }
   if(s.role==='court'){
    const dress=['maid','ballerina','doll','seamstress'].includes(s.id);
    if(!flat){
     const hem=Math.min(F.oy-hip[1]-2,s.tail);
     const sweep=s.id==='ballerina'?13:s.id==='doll'?8:5;
     for(const dir of [-1,1]){
      const to=plus(hip,sweep*dir-wind,hem-(dir<0?3:0));
      bone(L,plus(hip,dir*2,-2),to,dress?atlas.frock:atlas.mantle,dir<0?dim:main);
     }
     if(dress)bone(L,hip,plus(hip,-wind,hem),atlas.frock,main);
    }
    bone(L,neck,hip,dress?atlas.bodice:atlas.doublet,main);
    stamp(L,neck,atlas.ruff,-8,-3,main);
    stamp(L,hip,['.hggghhhihhhh','ghihghhjihhhg','..gggggihggg'],-6,-2,main);
    return;
   }
   if(s.role==='street'){
    const mask=s.mass>=2?atlas.harness:atlas.jerkin;
    if(s.id==='brute')bone(L,plus(neck,5,0),plus(hip,3,0),mask,main);
    if(heavy)bone(L,plus(neck,-3,0),plus(hip,-2,0),mask,dim);
    bone(L,neck,hip,mask,main);
    if(!flat){
     if(s.tail>=12)bone(L,plus(hip,-2,0),plus(hip,-7-wind,s.tail-4),atlas.mantle,main);
     stamp(L,hip,atlas.baldric,-6,-3,main);
     if(s.mass===1)stamp(L,hip,atlas.knife,-6,-9,dim);
     stamp(L,neck,atlas.scarf,-6,-3,main);
    }
    return;
   }
   if(!flat&&s.tail){
    const len=Math.min(s.tail,F.oy-hip[1]-(s.id==='lich'?8:2));
    const tug=g.legN&&g.legF?((g.legN.knee[0]-g.legF.knee[0])*.12):0;
    const tip=s.id==='witch'?plus(hip,-16-wind,8):plus(hip,-wind*.65-tug,len);
    bone(L,plus(hip,-3,-1),plus(tip,-4,-1),atlas.frock,dim);
    bone(L,plus(hip,1,0),plus(tip,3,0),atlas.frock,main);
    bone(L,plus(hip,3,0),plus(tip,7+tug,-3),atlas.stole2,main);
   }
   if(heavy)bone(L,plus(neck,-3,0),plus(hip,-2,0),atlas.cassock,dim);
   bone(L,neck,hip,atlas.cassock,main);
   if(!flat){
    stamp(L,hip,['..nnoonnnmmmn','.onmmnnghihhgn','mnnnmmmgijhgm','..mmmmmmghgm'],-7,-2,main);
    stamp(L,neck,atlas.collar,-7,-4,main);
   }
   return;
  }
  const mask=s.mass===3?atlas.brigand:s.metal==='gild'||s.crown==='sail'?atlas.basilica:suit.cuirass;
  if(heavy)bone(L,plus(neck,3,0),plus(hip,1,0),mask,dim);
  bone(L,neck,hip,mask,main);
  if(!flat){
   if(s.tail>=24)stamp(L,hip,suit.skirt,-6,0,main,-wind*.4);
   if(heavy)stamp(L,hip,suit.tasset,-11,1,main,-wind*.2);
   if(s.crown==='comet'||s.metal==='gild')stamp(L,hip,atlas.stole,0,0,main,-wind*.25);
   stamp(L,hip,suit.waist,-8,-2,main);
   stamp(L,neck,['..cdddeeedccba','ccdeedccbbaaaa','bbbccbaaaa','..aaba'], -7,-2,main);
  }
 }
 function head(L,q){
  const m=visor[s.face],h=m.length;
  if(s.id==='anvilhead'&&!flat){
   stamp(L,neck,visor.anvil,-10,-9,main);return;
  }
  if(flat){
   bone(L,plus(q,7,0),plus(q,-6,0),m,dim);
   if(s.id==='witch')stamp(L,q,skyWitchFallen,-24,-7,main);
   return;
  }
  if(s.role)q=plus(neck,1+r(Math.sin((p.lean||0)*Math.PI/180)*4),0);
  q=plus(q,1,-1);
  const c=atlas[s.crown];
  if(s.crown==='horns'||s.crown==='fork'){
   stamp(L,q,s.crown==='horns'?atlas.horns:atlas.fork,-10,-h-2,main);
   stamp(L,q,['..ghhhhhhgg','.hihghihghig','ghhg.gh.gghg'], -6,-h,main);
  }
  if(s.crown==='bun')stamp(L,q,c,-7,-h-4,main);
  if(s.role&&c&&['brim','diadem','tiara','spire','coif','crescent'].includes(s.crown)){
   stamp(L,q,m,-6,1-h,art.dead?{...main,'*':INK,...(s.face==='sibyl'||s.face==='sage'?{W:main.q,k:main.p}:{})}:main);
   if(s.id==='witch'){
    witchHat(L,stamp,q,h,main,wind);
    return;
   }
   const [x,y]={brim:[-14,-8],diadem:[-7,-4],tiara:[-5,-6],spire:[-7,-7],coif:[-9,-2],crescent:[-10,-5]}[s.crown];
   stamp(L,q,c,x,y-h,main,-wind*.18);return;
  }
  if(c&&s.crown!=='bun'&&s.crown!=='horns'&&s.crown!=='fork')stamp(L,q,c,s.crown==='comet'?-17:s.crown==='veil'?-10:-Math.floor(Math.max(...c.map(l=>l.length))*.72),-h-(s.crown==='veil'?0:5),main,-wind*.5);
  stamp(L,q,m,-6,1-h,art.dead?{...main,'*':INK,...(s.face==='sibyl'||s.face==='sage'?{W:main.q,k:main.p}:{})}:main,Math.max(-2,Math.min(2,-(p.lean||0)*.08)));
 }
 function arm(L,j,far){
  if(!j)return;
  const sh=T(j.sh||(far?g.shF:g.shN)),el=T(j.el),hand=T(j.hand||j.fist||j.wr),m=far?dim:main;
  if(engine){
   bone(L,sh,el,atlas.piston,m);bone(L,el,hand,atlas.brigand,m);
   stamp(L,sh,atlas.cuir,-8,-6,m);stamp(L,sh,atlas[s.shoulder],-8,-6,m);
   stamp(L,el,atlas.guard,-4,-4,m);
   if(far||p.hn!=='none')stamp(L,hand,atlas.mallet,-5,-4,m);
   return;
  }
  if(beast){
   if(heavy)bone(L,plus(sh,-2,0),plus(el,-2,0),atlas.tendon,dim);
   bone(L,sh,el,atlas.tendon,m);bone(L,el,hand,atlas.tendon,m);
   stamp(L,el,['..454','344332','12231'],-3,-2,m);
   stamp(L,hand,atlas.clawed,-3,-3,m);
   if(!far)stamp(L,sh,atlas[s.shoulder],-7,-4,m);
   return;
  }
  if(deadBody){
   if(heavy)bone(L,plus(sh,-2,1),plus(el,-2,0),atlas.soft,m);
   bone(L,sh,el,s.role==='bones'?atlas.femur:atlas.sleeve,m);
   bone(L,el,hand,s.role==='spirit'?atlas.mist:heavy?atlas.fore:atlas.femur,m);
   stamp(L,hand,atlas.clawed,-3,-3,m);
   if(!far)stamp(L,sh,atlas[s.shoulder],-7,-4,m);
   return;
  }
  if(s.id==='brute'||s.id==='convict'){
   if(s.id==='brute'){
    bone(L,plus(sh,-2,0),plus(el,-2,0),atlas.bicep,dim);
    bone(L,plus(el,-1,0),plus(hand,-2,0),atlas.bicep,dim);
   }
   bone(L,sh,el,atlas.bicep,m);bone(L,el,hand,atlas.bicep,m);
   stamp(L,sh,far?atlas.bicep:atlas[s.shoulder],-6,-5,m);
   stamp(L,el,['..rssrq','.qrrsrrp','pqrqrqp','.pqqpp'],-3,-2,m);
   stamp(L,hand,['..rsrrrq','.qrssrsrp','qrqrrqrqp','pqqpqpqpp','.pppppp'],-3,-2,m);
   bone(L,plus(el,(hand[0]-el[0])*.36,(hand[1]-el[1])*.36),hand,
    ['.45555443','3454333332','1322211121','2343444321','123222221'],m);
   return;
  }
  if(s.role){
   const street=s.role==='street'||s.role==='court';
   bone(L,sh,el,s.role==='court'?atlas.puff:street&&heavy?atlas.bicep:atlas.sleeve,m);
   bone(L,el,hand,street?atlas.fore:atlas.bell,m);
   stamp(L,el,['..dccb','.ccbcba','bcbbba','.abba'],-3,-2,m);
   if(!far&&s.tail>=22&&!flat)bone(L,plus(el,0,-2),plus(el,-wind-3,10),atlas.sleeve,m);
   stamp(L,hand,art.cast?atlas.palm:suit.fist,-3,-3,m);
   const cap=far?atlas.sleeve:atlas[s.shoulder];
   stamp(L,sh,cap,-Math.floor(Math.max(...cap.map(l=>l.length))*.68),-Math.floor(cap.length*.43),m);
   return;
  }
  bone(L,sh,el,suit.upper,m);bone(L,el,hand,suit.vambrace,m);
  stamp(L,el,suit.elbow,-3,-2,m);stamp(L,hand,suit.fist,-3,-2,m);
  const cap=far?atlas.guard:atlas[s.shoulder];
  const joint=plus(sh,far?1:-2,1);
  stamp(L,joint,cap,far?-3:-Math.floor(Math.max(...cap.map(l=>l.length))*.65),-Math.floor(cap.length*.52),m);
  if(!far&&s.mass>=1){
   const emblem=s.shoulder==='lion'?['.jhi','ihkg','hig']:s.crown==='sail'?['...i','..ih','.ihg','ghg']:
    s.crown==='comet'?['..i','.hjh','hgigh','.hgh','..g']:['..55','34543','23321','.121'];
   stamp(L,joint,emblem,-4,-2,m);
  }
 }
 const sky=skyKit({F,g,p,T,s,main,dim,neck,hip,wind,flat,atlas,stamp,bone,back,leg,chest,head,arm,part,near});if(sky)return sky; // _recast_sky.mjs
 const mine=restlessKit({F,g,p,T,s,main,dim,neck,hip,wind,flat,heavy,atlas,bone,stamp,plus,back,leg,chest,head,arm,part,near});if(mine)return mine;
 const marsh=marshKit({F,g,p,T,s,main,dim,neck,hip,wind,flat,heavy,atlas,bone,stamp,plus,back,leg,chest,head,arm,part,near});if(marsh)return marsh; // _recast_marsh.mjs
 const pit=pitKit({F,g,p,T,s,main,dim,neck,hip,wind,flat,heavy,atlas,bone,stamp,plus,back,leg,chest,head,arm,part,near});if(pit)return pit; // _recast_pit.mjs
 if(s.role==='street')return streetKit({cloth:true,back,leg,chest,head,arm,part,neck,near},{F,g,p,T,s,wind,flat,atlas,main,dim,stamp,bone}); // _recast_street.mjs
 if(s.role==='court')return courtKit({cloth:true,back,leg,chest,head,arm,part,neck,near},{F,g,p,T,s,wind,flat,atlas,main,dim,stamp,bone}); // _recast_court.mjs
 if(s.role==='robe')return covenKit({cloth:true,back,leg,chest,head,arm,part,neck,near},{F,g,p,T,s,wind,flat,atlas,main,dim,stamp,bone}); // _recast_coven.mjs
 return {cloth:!!s.role,back,leg,chest,head,arm,part,neck,near};
}
export function remake(it,id,n,i,count,action=-1,rest=null,dry=false,hung=null){
 const s=plans[id],rig=it.rig;
 if(!s||!rig?.g||!rig.render)return;
 const phase=2*Math.PI*i/count,p={...rig.p},city=rig.mode==='city',down=city||rig.mode==='wing';
 const dead=/death|die|fall|collapse/.test(n),flat=Math.abs(p.lean||0)>60&&dead;
 const walk=/^(walk|move|run|idle|hover)$/.test(n),hurt=/hurt|reel/.test(n);
 const wind=r(Math.sin(phase-.8)*(walk?2:3)+(action>=0?[0,0,-2,-1,3,7,5,3,0][i]:0));
 p.recast={s,wind,flat,dead,cast:s.role==='robe'&&(action>=0||/cast|attack|summon|ward/.test(n))};
 if(id==='walker'||id==='mourner')p.recast.act=action; // the Gravewalker and the Mourner keep their own keyed poses outside techniques (zombie.mjs)
 if(walk&&p.hip){
  p.lean=s.pitch+r(Math.sin(phase)*2);
  if(s.id==='greatknight'&&p.anT)p.anT=plus(p.anT,2,-5);
  p.hip=plus(p.hip,0,(down?1:-1)*(s.mass===3?2:1));
  p.tw=(p.tw||0)+Math.sin(phase)*.26;
 }else if(hurt&&p.hip){
  p.lean=(p.lean||0)-(i?4:10);
  p.hip=plus(p.hip,i?0:-2,(down?1:-1)*(i?1:3));
 }else if(dead&&!flat&&p.hip){
  p.lean=(p.lean||0)+(i>1?6:-6);
  p.ht=(p.ht||0)+(i?10:-9);
 }
 if(id==='imp'&&action>=0){
  p.y+=r(Math.sin(phase)*(3+action));p.wa+=wind*6;
  p.an=[i<4?128+action*17:90-action*12,14];p.fb=i<4?1:0;
 }
 if(id==='shroud'&&action>=0){
  p.lean=[0,-1,-5,-3,7,11,9,4,0][i];p.trail=6+wind;
  p.up=(p.up||0)+r(Math.sin(phase)*(action+2));p.mouth=i>=2&&i<7?4:0;
 }
 if(action>=0&&p.hip){
  const [,windup,impact]=s.actions[action].split(' ').map(Number);
  const drive=[0,-1,-3,-2,2,4,3,1,0][i],load=[0,2,5,4,2,4,3,2,0][i];
  const lift=impact>105,high=windup>145;
  p.hip=plus(p.hip,drive,(down?1:-1)*(lift&&i===5?-1:load));
  p.lean=(p.lean||0)+[0,-5,high?-17:lift?10:-9,-6,6,lift?-6:12,8,4,0][i];
  p.tw=(p.tw||0)+[0,-.3,-1,-.6,.5,1,.6,.3,0][i];
  if(Number.isFinite(p.w)){
   const aim=i<4?windup:impact,t=[0,.58,1,.86,.86,1,.76,.34,0][i];
   p.w+=((city?aim-90:aim)-p.w)*t;
  }
  if(Array.isArray(p.anT))p.anT=plus(p.anT,drive,[0,3,high?9:lift?-7:2,2,1,2,0,0,0][i]);
  if(city&&Array.isArray(p.hn))p.hn=plus(p.hn,drive,[0,-2,high?-8:lift?7:-3,0,1,2,1,0,0][i]);
  if(rest?.fn&&rest.ff&&!p.air){
   p.fn=rest.fn;p.ff=rest.ff;
  }
  if(id==='guard'){
   const a=i<4?windup:impact;
   p.haft={a,g:5,f:13};
   p.anT=[8+drive*2,38+(i<4?high?15:-6:impact<65?-12:0)];
  }
  if(id==='mourner'){
   p.anT=i<4?[3,high?58:28]:[20,42-action*5];
   p.afT=i<4?[10,37]:[13,28+action*7];
   p.sway=wind;
  }
  // The supplementary axe cuts keep their weapon through recovery. Only
  // the third action actually releases the hatchet.
  if(s.role==='forge'&&s.mass===3){
   const raise=i<4?windup:impact;
   if(id==='irongolem'&&n!=='bolt')p.hn='mitt';
   const elevation=p.hip[1]+18-19*Math.cos(raise*Math.PI/180);
   p.anT=[i<4?3:23,elevation];
   if(n==='quake'||n==='ram')p.afT=[i<4?1:18,elevation-2];
  }
  if(id==='axeknight'&&action<2){
   delete p.wn;delete p.hn;
   p.anT=[rest.anT,[3,42],[-4,54],[4,49],[15,40],[19,33],[16,28],[11,29],rest.anT][i];
  }
  if(id==='crossbowman'&&action===0){
   delete p.floorW;delete p.wn;delete p.lever;
  }
  // A bow stave strike and a stock slam are standing actions. Load the
  // back leg, shoulder the weapon and drive through the front hand.
  if((id==='risewarden'||id==='redbow')&&n==='stock'){
   const drive=[0,0,-2,-1,4,6,4,1,0][i];
   p.hip=plus(rest.hip,drive,(down?1:-1)*load);
   p.lean=[0,-3,-13,-6,16,23,17,8,0][i];
   p.w=(city?0:90)+[0,8,36,24,-4,-12,-15,-6,0][i];
   if(city)p.hn=[7+drive,-2];
   else p.anT=[9+drive,40-load];
  }
  if(id==='wallarcher'){
   if(n==='nick'){
    p.afT=[[9,40],[4,33],[-3,32],[4,36],[15,35],[19,30],[17,28],[12,33],[9,40]][i];
    p.ba=[0,21,47,33,-8,-28,-38,-20,0][i];p.anT=[7,40];delete p.elN;
    p.ar=0;p.bd=0;p.nk=0;delete p.twang;
   }else if(n==='volley'){
    p.hip=plus(p.hip,0,-8);p.ba=14;
    p.anT=plus(p.anT,0,-8);p.afT=plus(p.afT,0,-4);
   }
  }
  if(id==='hollowplate'){
   p.anT=n==='ram'?[10+drive*2,38]:[10+drive*2,32+(i>3?i*2:-5)];
   p.hn='fist';p.w=i<4?windup:impact;
  }
  if(['marsh','hell','raptor','frost','forge'].includes(s.role)){
   const t=[0,.55,1,.79,.96,1,.72,.27,0][i];
   const aim=i<4?windup:impact;
   const angle=aim*Math.PI/180;
   const water=rest.hip[1]<6;
   const reach=s.mass===0?11:17;
   const y=p.hip[1]+(s.mass===0?10:14)-Math.cos(angle)*reach;
   const h=p.anT||[6,p.hip[1]+6];
   if(water)p.hip[1]+=load;
   if(p.an||p.anT)p.anT=[h[0]*(1-t)+(reach*Math.sin(angle)-(i<4?9:0))*t,h[1]+(y-h[1])*t];
   if(p.wa!==undefined&&s.role==='marsh')p.wa+=(90-aim-p.wa)*t;
   if(id==='weirwarden'||(id==='lizjavelin'&&n!=='javelin')){
    p.wa=i<4?90-windup:(n==='pin'?[0,0,0,0,-7,0,4,-21,-80][i]:Math.min(32,90-impact));
    if(id==='weirwarden')p.anT=[i<4?6:15,i<4?22:15];
   }
   if(id==='bosun'&&n!=='javelin'){
    delete p.wn;delete p.trail;
    p.hn='fist';
   }
   p.jaw=r(t*5);
  }
  if(['bones','corpse','spirit'].includes(s.role)){
   const t=[0,.52,1,.81,.94,1,.72,.38,0][i];
   const angle=(i<4?windup:impact)*Math.PI/180;
   const h=[Math.sin(angle)*16,Math.cos(angle)*16];
   h[0]=i<4?h[0]-9:Math.max(h[0],12);
   const aim=(a,x,y)=>[a[0]+(x-a[0])*t,a[1]+(y-a[1])*t];
   if(city&&p.hn)p.hn=aim(p.hn,...h);
   else if(!city){
    p.anT=aim(p.anT||[6,p.hip[1]+5],h[0],p.hip[1]+13-h[1]);
    if(s.role==='spirit')p.afT=[11-drive*3,p.hip[1]+8+wind];
   }
   const strike=i<4?windup:impact;
   for(const key of ['scy','pole','club','sab'])if(Number.isFinite(p[key]))
    p[key]+=(strike-p[key])*t;
   if(p.two)p.two={...p.two,a:p.two.a+(strike-p.two.a)*t};
   if(id==='bonecrawler'){
    const y=[5,6,10,10,9,7,6,5,5][i];
    p.hip=[-6+drive,y];p.lean=[72,62,47,49,59,64,67,70,72][i];
    p.anT=[9+drive*3,i<4?4:action===1?10:5,1];
    p.afT=[7+drive,1,1];
   }
   if(id==='walker'){
    const reach=i>=4&&i<=6;
    p.hip=[[0,-1,-3,-1,4,6,5,2,0][i],[19,20,22,18,16,15,16,18,19][i]];
    p.lean=[36,23,7,26,46,58,54,44,36][i];
    p.curl=reach?6:17;
    p.anT=reach?[34,[24,10,30][action]]:[4,high?42:32];
    p.afT=reach?[30,19]:[10,23];
   }
   p.jaw=1+Math.round(t*3);
  }
  if(s.role==='court'){
   const power=[0,.5,1,.83,.86,1,.76,.42,0][i];
   const arc=(i<4?windup:impact)*Math.PI/180;
   const fx=16*Math.sin(arc),fy=p.hip[1]+16-15*Math.cos(arc);
   const aim=p.anT||[8,p.hip[1]+9];
   p.anT=[aim[0]+(fx-aim[0])*power,aim[1]+(fy-aim[1])*power];
   if(!p.both)p.afT=[4-power*12,p.hip[1]+6+power*(lift?16:4)];
   if(id==='ballerina'||id==='marionette'){
    const lift=[0,4,14,11,19,27,20,7,0][i];
    p.fn=[5+lift*.8,lift,20];p.tw=Math.sin(phase)*1.7;
   }
  }
  if(s.role==='street'){
   const heave=i<4?(high?-11:lift?12:1):lift?-8:impact<60?10:2;
   const lunge=i<4?(high?-6:lift?3:-3):15;
   const t=[0,.5,1,.84,.86,1,.75,.29,0][i];
   const follow=(a,x,y)=>[a[0]+(x-a[0])*t,a[1]+(y-a[1])*t];
   if(id==='brute'&&n==='quake'){
    p.anT=i<4?[5,87,1]:[23,12,1];p.afT=i<4?[2,85,1]:[20,13,1];
   }else if(city&&p.hn)p.hn=follow(p.hn,lunge,heave);
   else if(p.heroIK){
    p.hn=follow(p.hn||[5,8],lunge,heave);
    delete p.wi;
   }else if(p.an){
    p.anT=follow(p.anT||[8,p.hip[1]+6],lunge,p.hip[1]+14-heave);
   }
   if(p.w!==undefined&&!city&&!p.heroIK)p.w=(i<4?windup:impact);
  }
  if(s.role==='robe'){
   // Cast from above the brow, scoop from the knee, or pull into the
   // ribs. Bring the throwing palm back under the moving spell on release.
   const t=[0,.56,1,.84,.9,1,.8,.3,0][i];
   const at=i<4?(high?[0,-14]:lift?[3,12]:[-6,2]):
    n==='spike'?[12,10]:n==='nova'?[11,-7]:[17,3];
   const blend=(a,b)=>a.map((v,j)=>v+(b[j]-v)*t);
   if(id==='witch'){
    p.w=96+drive*2;p.afT=[at[0]+4,p.hip[1]+17-at[1]];p.hip[1]+=load;
   }else if(city){
    p.hn=blend(p.hn||[4,9],at);
    p.hf=blend(p.hf||[4,7],i<4?[11,0]:[-4,13]);
   }else{
    const y=p.hip[1]+16;
    p.anT=blend(p.anT||[7,y-10],[at[0],y-at[1]]);
    if(!p.both)p.afT=blend(p.afT||[7,y-12],i<4?[12,y+3]:[-3,y-11]);
   }
  }
  delete p.smear;delete p.streak;delete p.sm;delete p.fan;
  if(!i||i===8)return it;
 }
 if(id==='bonecrawler'&&hurt){
  p.hip=[-7,6];p.lean=i?66:47;
 }
 if(s.role==='raptor'&&action>=0){
  const t=[0,.6,1,.9,.78,1,.83,.32,0][i];
  if(id==='stormharpy'){
   p.wa=[-110,-127,-141,-120,-34,8,31,-36,-110][i]-action*9;
   p.hip[1]+=r(t*(action===1?3:7));p.fn=[4+t*6,7-t*4,34];
  }else if(id==='harpy'){
   p.wa=i<4?180+t*20:76+t*23;p.fk=[4+4*t,7-7*t];p.ff=[1+10*t,13-8*t];p.grip=t;
  }else if(id==='cherub'){
   p.draw=i<4?t:0;p.aim=90+[4,-8,11][action]*t;p.fl=Math.sin(phase);
   p.y+=r(Math.sin(phase)*5);
  }else if(id==='gargoyle')p.fh=[4+t*15,p.hip[1]-6+t*(action-1)*6];
 }
 if(s.role==='frost'&&!p.hip&&action>=0){
  p.y=(p.y||0)+r(Math.sin(phase)*(3+action));
  p.ph=phase/(2*Math.PI);p.sw=wind*.28;
  p.recast.thrust=[0,-3,-6,-4,4,9,6,2,0][i];
  if(id==='sleetsprite')p.wa+=wind*5;
 }
 wardenPose(p,rig,id,n,i,count,action,rest);
 marshPose(p,id,n,i); // _recast_marsh.mjs
 if(ownPose(id))garrisonPose(p,rig.p,n,i,count,action);
 if(s.role==='court')courtPose(p,id,n,i,count,action,rig.p); // _recast_court.mjs
 pitPose(p,rig,id,n,i,count,action,rest); // _recast_pit.mjs
 if(s.role==='robe')covenPose(p,rig,id,n,i,count,action,rest); // _recast_coven.mjs
 skyPose(p,rig,id,n,i,count,action);
 if(dry)return p;   // the pose alone (tools/art/foes/_orders.mjs carries the cloth through a move's poses first)
 if(hung)for(const key of ['sim','sw','ph','amp','pd'])if(hung[key]!==undefined)p[key]=hung[key];
 const F=rig.render(p);
 if(!F.recast)throw Error('Missing painter: '+id);
 wardenFinish(F,id);
 marshFinish(F); // _recast_marsh.mjs
 pitFinish(F,id); // _recast_pit.mjs
 skyFinish(F,id,palette,s);
 for(let j=0;j<F.img.d.length;j++)if(F.img.d[j])F.img.d[j]=indexed(F.img.d[j]);
 const b=F.img.bounds()||{x:0,y:0,w:1,h:1};
 return {img:F.img.crop(b.x,b.y,b.w,b.h),ox:F.ox-b.x,oy:F.oy-b.y,rig:{...rig,g:F.g,p:rig.p,tip:F.tipAt}};
}
export function sequence(id,index,clips,fallback){
 const s=plans[id];if(!s)return fallback;
 return clips[s.actions[index].split(' ')[0]]||fallback;
}

// A new row per shelf wastes space under tall spear and standard frames.
// Fill the shallowest horizontal span first, using integer-aligned crops without gutters.
export function packArmour(){
 const slots=new Map(),sky=new Uint16Array(this.maxW);
 let height=0,width=0;
 for(const it of [...this.items].sort((a,b)=>b.img.h-a.img.h||b.img.w-a.img.w)){
  const w=it.img.w,h=it.img.h;
  let top=Infinity,left=0;
  for(let x=0;x+w<=this.maxW;){
   let y=sky[x],next=x+1;
   while(next<sky.length&&sky[next]===sky[x])next++;
   for(let i=next;i<x+w;i++)y=Math.max(y,sky[i]);
   if(y<top){left=x;top=y;}
   x=next;
  }
  sky.fill(top+h,left,left+w);
  width=Math.max(width,left+w);height=Math.max(height,top+h);
  slots.set(it,{x:left,y:top,w,h,ox:it.ox,oy:it.oy});
 }
 const img=new Img(width,height),frames={};
 for(const it of this.items){
  const q=slots.get(it);
  img.blit(it.img,q.x,q.y);
  frames[it.name]={...it.meta,...q};
 }
 return {img,frames};
}

// Legacy weapon artists sometimes mix their own edge colours. Resolve these
// against the actual family ramps once, without a runtime lookup.
import * as master from '../palette.mjs';
const swatches=new Set([INK]),lookup=new Map();
function collect(a){
 if(Number.isInteger(a)&&a>>>24===255)swatches.add(a);
 else if(a&&typeof a==='object')Object.values(a).forEach(collect);
}
collect(master);
function indexed(c){
 if(!c||swatches.has(c))return c;
 if(lookup.has(c))return lookup.get(c);
 let best=Infinity,answer=INK;
 for(const t of swatches){
  const d=((c&255)-(t&255))**2+2*((c>>8&255)-(t>>8&255))**2+((c>>16&255)-(t>>16&255))**2;
  if(d<best){best=d;answer=t;}
 }
 lookup.set(c,answer);
 return answer;
}
// Wardens of the eight districts. The twin grips still belong to the host weapon.
plan('charnelknight',3,'ivory','rag','bone','claw','fork',34,17,'attack 118 49','attack 151 35','attack 196 65');
plan('barnacleknight',3,'frost','forest','hound','fan','sail',27,9,'attack 16 139','attack 136 59','attack 164 83');
plan('hellknight',3,'abyss','ember','barbute','lion','horns',43,4,'attack 205 61','attack 139 90','attack 188 16');
plan('glacialknight',2,'frost','grey','spear','fan','fork',31,8,'brace 161 115','charge 140 90','attack 183 30');
plan('hollowplate',2,'iron','violet','raven','wing','veil',33,1,'idle 20 146','check 113 72','idle 22 119');
plan('skylancer',1,'gild','royal','raven','wing','sail',25,22,'charge 116 86','attack 154 111','attack 22 140');
plan('boneguard',1,'ivory','blood','bone','claw','comet',17,11,'attack 137 90','attack 33 150','attack 142 51');
plan('sluiceguard',2,'iron','forest','hound','cuir','sail',29,12,'attack 129 41','attack 44 72','attack 109 84');
plan('risewarden',2,'frost','royal','citadel','guard','comet',34,6,'attack 67 85','attack 125 91','attack 153 110');
plan('redbow',1,'abyss','blood','bill','guard','veil',23,12,'attack 109 90','attack 34 106','attack 145 86');
plan('wallarcher',1,'iron','grey','barbute','claw','sail',19,8,'attack 136 93','attack 58 102','attack 151 78');
plan('standardbearer',2,'iron','ochre','mace','lion','comet',38,4,'rally 180 134','attack 131 89','attack 159 55');
plan('chainchampion',3,'abyss','ochre','headsman','cuir','horns',19,14,'attack 147 61','attack 24 148','attack 113 74');
plan('duellistduke',1,'gild','violet','greatsword','wing','comet',44,6,'riposte 111 95','parry 64 87','attack 44 132');
// Cloth turns with the spine. Split train, trailing stole and bishop sleeves
// have their own pivots. Sockets stay in the original rig's coordinate space.
Object.assign(visor,{
 sibyl:rows('...45554432/..4554332321/.4543334543/354325543rsst/34324qrrrBBBB/23432qsrrWkt/23232qrrrssts/13232pqrrrst/13232ppqrqMr/123321pqrrs/123321ppqr/12321..pp'),
 cowl:rows('....eefed/...deeeddcb/..deedccdcc/.deccbaabbdc/cdccbaakkabc/ccbaakk***kk/cbcaakkkkka/bcdbakkkabb/abcdcbaaba/abbcdedcb/baabcdec/..abbcc'),
 mask:rows('....cdedcc/...ddccdcba/..ddcgiiiihg/.ccdcihhgghi/cdcbhgkkgkk*/cccbgg*khgih/cbbahhggiijhg/bacbgihhgggihg/abcbghgg..ghhg/.abcggg.....hg/..abbg'),
 crone:rows('...4333221/..454321232/.34433225433/3432234qrrqq/231232qppkk*/23323pqrrqsp/13232pqrqprrs/123231prqppp/123213ppkqqr/1223121prqq/2132211.pprr/112321..pp'),
 seer:rows('....ccdddcb/..cdeccbaaba/.cdcbbrssrrq/cdcbbqrsstsr/cdcghiiiihhh/bcbabbccdcbb/bacbiihhghii/bbcbrqrrrsst/abcbqppprqs/.bacbqrpqrr/.bacbpppqqq/..abb..ppp'),
 skull:rows('....455543/...45655443/..4554333454/.35434555544/.34334555433/23443211kkk2/2323k**1k**k/12342134k155/12234454k134/.11223k3232/..112132323/...11233433'),
 mitre:rows('....efedc/...edcdcccb/..dcggghhhg/.ceghhiiighg/.ddhghhhgghg/cdchkg**k**g/ccchghghhihg/bcbhghhghhhg/bcahgggighg/abbhghhghhg/.abgggghgg/..agggggg'),
 sage:rows('..44566543/.3545443432/3443232rssst/3422321rrsst/232321qrrBBBB/13232qsrrWkt/1232qrrrrssts/123324rr4556/.23433443kk4/..1323344543/...12344543/....123443/.....1343/......132/......12'),
});
Object.assign(atlas,{
 brim:rows('.....eddccba/...cddcbbb/..dccedccb/..bceddccba/...cdeedccbb/....deccdcbba/....cdccbbaaa/....ghiihhhggg/...hiihhgggghhg/...cdeeedddcccbba/.cdeedccbbbaabcdeedcba/efedccbbbaaaabbbbbccccc/bcccbaaa'),
 diadem:rows('i......j.......i/ih....iji.....hi/.hi...iji....ih/.ghi.hijih..ihg/..gihihehihihg/...gihghhghhg/....ghhihhhg/.....gghhg'),
 crescent:rows('.....ij/..hijh/.ijhg/ihg/ihg/ihg/ihg/.ihg/.ghhg/..ghhhg/...ghhiihg'),
 tiara:rows('......j/.....iji/....ihghi/...ihgdghi/..ghgdedghg/.ghghdedghhg/..ghgcdcghg/...ghghghg/....ghhhg'),
 coif:rows('.....456554/...455433343/..45432221221/.354323344332/343323433221/33232332211/23213221/1321321/123121/12221/12321/13211/1221/1231/121/11'),
 spire:rows('........6/.......56/......454/......453/..5..4532/..5445321..4/..4454321234/..344332343/.345434432/.23444332/..123332'),
 cassock:rows('..ddeccbbbbccb/.ddeecbccdcbbaa/cdedcbbcdccbbaab/cdcbghdcbbaahhbb/ccbbchighggihbab/bcbbcdhgijhgcbab/babbcdch*hgcbaaa/.abcdbbhhgcbaaa/.abcbcbagbbaba/..abcbbahcbab/..acbcbbgbba/..abbcbbhbba/...abbcagbaa/...abbbagbaa/...aaabbgaa'),
 frock:rows('..eddcbbccba/.ddccbbcdeccb/.ccbaabbccdcb/.cbbaacbccdcbb/cbbaabdcbbdcba/bbbabcdbbacdba/bbabcddbbacdbba/abaacddbbaccbbb/aaacdecbbaaccbba/baacddcbaaaacdba/baacdccbbbaabcdba/aabcccbabcbaabccbb/abbccbabbcdbabccba/abbcbbaabcdbbabccb/ghghhhihggghhhhhggg/hiihhghhhhiiiihhghg/gghgghhhhhggghgghg'),
 sleeve:rows('.eedccb/edccbbba/dcbcdccb/cccbdcbb/bcbbccbb/accbbcbba/abdbbccba/bcdbbacdbb/acdcbabccb/accbbbacbb/abcchighgg/.gghhihhg'),
 bell:rows('..edccb/.dccbbcba/.dcbaccbba/cccbbcdccba/bdcbbbcdbba/acdcbacdcbb/accdbabcdbba/abcdbbacdcba/abcdbbaaccbba/.hggghhhihhhg/..ihhggghhggg/...ggghhhhgg'),
 stole2:rows('...hiiig/..hijdhg/..hiefhg/..hcdchg/..hcbchg/.hgcbbgh/.ihbccgh/.ghbccgh/.hgcbbgh/hhgcbagh/hgdcbagh/hgchihgh/ihghihhg/ghhgghg/.ghhhg/..ghg'),
 collar:rows('5...........4/65.........54/454.......541/3454.....5421/234543..54321/.23444454432/..123443321/...112321'),
 palm:rows('...s.t/..rssrtt/.qrsrss/.qrqrrs/.pqrrq/..ppq'),
 soft:rows('.bcddcba/bcdccbba/ccbccbaa/bcbbcbaa/abbccaab/.abcbba/.abbcba/.bbccba/.bccbba/.abcbba/..abba'),
 gaiter:rows('..nnoonm/.nooonmm/monnnmmm/.nmnmmn/.nomnmm/.nommm/.nnnmm/.mommm/.monmm/.nmnmm/.nonmm/..mmm'),
 foot:rows('..nonmm/..oonmm/.nnonmm/.onmmnnn/.nnnnnooon/mmmmmnnnnnm/kkkkkkkkkkk'),
});
function costume(role,lines){
 for(const line of lines.trim().split(/\n/)){
  const [id,face,crown,dye,metal,shoulder,cut,lean,mass,source,poses]=line.trim().split(/ +/);
  const moves=poses.split(',').map((pair,i)=>[source.split('/')[i]||source.split('/')[0],...pair.split('-')].join(' '));
  plan(id,+mass,metal,dye,face,shoulder,crown,+cut,+lean,...moves);
  plans[id].role=role;
 }
}
costume('robe',`
witch sibyl brim violet ivory veil 22 15 0 cast 175-73,63-132,121-87
cultist cowl none blood abyss claw 26 6 1 castBack/cast 106-87,181-26,44-133
hexer crone sail forest gild mantle 29 12 0 cast/castBack 60-116,121-68,178-104
alchemist mask coif coat iron guard 18 5 2 castBack/cast 155-42,80-102,188-26
astrologer seer crescent royal gild wing 30 -2 0 cast 182-137,107-89,45-121
lichpriest skull tiara violet ivory fan 32 3 1 cast/castBack 188-36,56-105,138-75
rimescholar sage spire frost ivory collar 26 4 2 castBack/cast 120-89,42-127,183-54
scribe sibyl coif storm gild stole 20 8 0 castBack/cast 127-90,179-48,61-132
thurifer mitre tiara ochre ivory lion 31 2 3 cast 38-160,154-87,120-105
stormcaller cowl spire storm frost wing 28 3 2 castBack/cast 52-120,93-75,168-109
haemomancer seer fork blood gild claw 22 4 0 cast 132-63,184-33,49-121
illusionist mask crescent violet gild veil 25 -3 1 castBack/cast 117-90,69-141,173-64
apprentice cowl brim coat iron guard 15 6 0 castBack/cast 173-64,124-90,52-133
augur mask diadem storm ivory fan 28 2 2 cast 43-136,113-78,188-23
emberadept cowl sail ember gild mantle 18 5 1 attack 160-73,129-89,194-29
rimemagus sage diadem frost iron fan 26 3 2 attack 125-85,175-32,41-143
stormmagus mitre spire royal frost claw 23 4 1 attack 68-131,184-50,110-91
blinker sibyl comet scarf abyss guard 12 10 0 attack 57-140,102-85,169-47
wardweaver seer tiara coat ivory wing 26 0 1 ward/attack 169-44,46-148,121-90
necromancer skull fork forest ivory claw 25 5 2 summon/attack 183-30,136-86,54-118
bonewitch crone horns rag ivory fan 19 12 0 curse/attack 106-89,155-53,47-129
blindaugur seer diadem ochre abyss collar 27 -2 1 attack 179-67,57-125,134-88
bloodacolyte sibyl veil blood iron claw 17 5 0 attack 129-70,42-120,178-32
lich skull diadem violet gild lion 38 1 3 summon/attack 135-86,196-26,61-129
`);
Object.assign(visor,{
 outlaw:rows('...cdeedcb/..ddeeccbbb/.dedccbbccba/cddcbbcbcded/dbccdeedcbba/cdcbbprrqqqp/bcbaqprpk**/abbbaccbppqr/.abaccdeedcc/..abcdeccbb/..abbaacbb/....aaaab'),
 nail:rows('....mmnnoo/..monnoonmm/.noonnmnmmnm/mnnmmmnnnnmm/mnmnommqrsss/mmmpqrqprqqq/nmnqrpssk**/mmpqrsrqppqr/mmqprqrrsrst/mmppqpkkqrq/.mpnpqqprrr/..mmmmpqqq/..mmnmmm'),
 cut:rows('..ddeeccbb/.deffedccba/efedccbaabb/ecbaabccdbb/bbqrsssrqqq/bqrsspqppkk/bpprrqpk**/bqppqrsrqprr/apppqrrqrrs/.pqpprpppp/..ppqprsrr/....pppqq'),
 brute:rows('....qqrssrq/...qrstttssr/..qrrssrrrss/.pqrssrrqqqq/.pprqrqppppp/pqrpqpkpk**k/pqpqrrprrqrr/pqppnmrqrrsst/.pqmoonnnrqq/.pmmonmmkkkq/..mmnnnprrrr/..mnnmmnpqqq/...mnmmpqpp/....mmmmp'),
 wrap:rows('...bcdeeedc/..cddccbbccb/.ccbbcdeedcb/cdedeccbaaab/cbaaaakkk***/abcddkk**kkk/bcccdeedcbbb/bcbaaaabcddc/abcdeedccbba/..abbccdddc/...bcbaabc/....aabaa'),
});
Object.assign(atlas,{
 jerkin:rows('..ooihoooonnm/.onmihnnoonmm/oonmohgoonmonm/onmnnhionnmmnoo/nnmnonghimmnonm/nmmnnnoghinnmmm/mmnnoonmghioonn/.mmnnmmnmmghhn/.mmnommnnmmggm/..mnnoonnnmmm/..mmnmmnnnomm/...mnnoonmnm/...mmmmnnnmm'),
 harness:rows('..qrssstsrqqp/.qrsstrrssssrq/qrssrqppqrssrq/oqrrrssrrrqqrp/ooqrrqprssrrpq/nooqpppqrrrqpp/pnooqrrqpppqq/.qnooqppqppqp/.qqnoorrprqp/..qrnooqprqp/..pprnooppqp/...pqprooppp/...ppppnoom'),
 baldric:rows('..ooonghhgg/.onnnmghhmm/monnoonmmmm/mnnnnommnnn/.mmmnnnnnm/..mmnnmmm/...m.mmm'),
 fore:rows('.nonmm/noonmn/onmnmm/nnnomm/234332/mnoonm/nnmmn/oghih/11221'),
 bicep:rows('..rsrr/.rssstq/qrssrrp/qrrqrpp/pqrqqrp/.prrqpp/.pqqpp/..qpp'),
 knife:rows('....5/...54/...43/..432/.4432/.4321/ihihhg/..on/..mn/..hg'),
 scarf:rows('....edeedcbb/..deeddccbbba/.eedccbbcceedd/dccbbcdddccccb/bbcdeedcbbbba/abccbaababb/baaabbaa'),
});
costume('street',`
footpad outlaw none forest iron scarf 10 3 0 attack 31-114,142-85,179-23
hedgeknife cut comet blood abyss guard 8 4 1 attack/hop 163-42,53-98,14-151
waylayer nail veil coat iron claw 17 7 2 attack/run 189-39,30-140,121-59
poacher cowl veil forest ivory mantle 14 3 1 attack/idle 123-86,40-100,160-78
snatcher outlaw coif rag iron scarf 7 10 0 attack 41-104,154-55,90-79
knifeman wrap none blood iron guard 9 6 0 attack/stab 134-92,105-84,36-139
roofrunner cowl comet coat abyss wing 13 11 0 attack/crouch 65-118,13-141,185-28
garrotter wrap veil storm iron scarf 10 6 1 attack 178-42,45-163,113-89
bravo cut comet violet gild lion 18 2 1 attack/parry 130-91,73-122,36-149
bruiser brute none ochre iron claw 6 5 3 attack 110-93,182-67,36-141
chainman nail none ochre iron guard 9 5 2 attack 156-57,52-167,196-21
pitchlobber mask coif rag iron scarf 11 7 1 attack 168-83,116-61,48-101
dockhook outlaw sail coat frost fan 14 6 2 attack 29-158,131-53,177-28
convict nail none rag iron guard 5 9 2 swing 167-149,105-92,186-38
headsman headsman fork blood abyss claw 15 5 3 chop 194-32,113-61,173-9
brander cut sail ember iron scarf 8 6 2 fling/jab 151-64,114-85,182-55
turnkey brute veil forest iron cuir 15 5 2 poke 131-83,57-96,166-49
pillory wrap none rag iron claw 5 30 3 charge 114-96,151-50,46-97
hangman cowl veil violet abyss stole 20 6 1 cast 176-27,119-80,43-140
flagellant seer none blood ivory scarf 9 12 0 lash 35-150,184-39,88-103
brute brute horns rag iron fan 10 11 3 hammer/charge 197-17,121-89,21-140
inquisitor mask tiara storm gild lion 22 3 1 swing 72-143,135-84,172-43
starveling skull none rag ivory soft 3 64 0 leap 116-90,154-44,32-118
boltwarden outlaw sail ochre iron guard 14 4 1 shoot/idle 115-86,50-90,148-73
`);
Object.assign(visor,{
 porcelain:rows('...456654/...56655554/..455454455/.34555455444/.3455kk5kkk*/.234k**54k54/.23455453455/..2345544555/..233544bb4/...12345544/....122343'),
 count:rows('...34554543/..4554433333/.454333222232/3432211qrssqr/23221pqrssst/1321qqrqqkkk/121pqrsrrk*/132pqrrsrqrs/.12qpprrrsst/..1pqnnnknn/...pprqqrsr/....pqqprr'),
 fool:rows('...23ddccb/..3455cdecb/.34554bccddb/.35543bccdcb/234k11bkkk**/1344k**ddbbb/1234554dcbbb/1233454cbccdd/.12343kkk*bb/..123454cbc/...12334cb/....1123b'),
});
Object.assign(atlas,{
 ruff:rows('..6..56....65..6/..564565..565465/.454345465454354/..3434345454343/...23234343432/....123343321/......12321'),
 bodice:rows('..defdcbbcedc/.dcdeedcdccedc/cdbcccdbcdccdcb/cbaaabcdeecbaac/dbbcddcbbbcddcb/bacccddbbbcdcbb/.abbbcgcgiccca/..bcdccgibcbb/..abccgigcbb/...abbchhccb/...bacgihbb/...bacchhbb/...bcbbgibb'),
 doublet:rows('..34554333321/.d34433454332c/dec2343453321cb/ddcb13454321cbc/cbbca123321acdb/bcccca121acdccb/acdeedcigccdcbb/.abbbbcggbbbab/.abcddcihccbba/..abcbchgbcba/..abcbcihcbaa/...abcchgcba/...abbbigcba'),
 puff:rows('...eedeec/..feeedddcb/.edccdecbccb/decbbcecbcab/cecbacdcbcab/cdccbbccbbba/bccdbbccbba/abccbaabbba/.bbbaabcba/..hihghhg/...ggghh'),
 bells:rows('..j...........j/.ihi.........ihi/..g...........g/..cddec...cdeec/.cddaadc.cddacdc/.cba.acdccca..ba/bba..abcdbca...b/.....abccbb'),
 bun:rows('...4554/..456543/.34434432/.34221232/.23332321/..123321/...igihg/..ghhig'),
});
costume('court',`
butler count coif rag iron ruff 16 2 1 throw 150-77,61-110,170-47
maid sibyl bun coat ivory puff 22 5 0 sweep/swat 154-47,56-134,185-23
jester fool bells blood ivory ruff 7 10 0 fan 132-88,42-163,176-28
valet count sail violet iron puff 14 5 1 slash 42-137,112-91,188-40
footman mitre comet royal gild wing 17 0 2 thrust/wind 120-86,56-97,175-38
herald cut sail ochre gild ruff 18 2 2 blast 121-84,64-133,180-53
seamstress seer coif coat ivory puff 25 9 0 snip/pins 32-121,141-75,110-89
candlepage cowl tiara ember gild ruff 12 3 0 flick/swing 168-59,118-91,50-137
doll porcelain bun blood ivory puff 14 2 0 lunge 38-138,130-92,178-54
marionette fool diadem storm ivory guard 9 5 0 kick 44-161,125-85,167-59
ballerina porcelain bun scarf ivory ruff 9 0 0 spin 54-174,177-61,28-128
`);
Object.assign(visor,{
 carrion:rows('..abbcbb/..bcdbccba/.bcdcc444432/cdcba3454332/cbb234343222/bb32321kkk**/a1232kk**k23/..11234423455/..1223341k13/..11231k232/...112k212/...1232234/....11232'),
 mourner:rows('...4554432/..455655443/.3454554321/.35432112332/34532k23kkk*/3432k**1k*43/234323344435/13421234444/1232113kkk3/1321124kkk4/1232.123432/12321.1222/1121...11/121/12'),
 marrow:rows('...456654/..45655554/.3445455554/.33444544434/234433333321/13432kk3kkk*/1233k**2k*54/.1234554k345/.1233433k132/..12312k414/..123k32323/...12232324/....112222'),
});
Object.assign(atlas,{
 ribs:rows('...4554433443/..343223344432/.34455534455543/244321134411232/132345434345432/123432134311234/133454534344432/.1432113431123/..234543434432/...211232211/.....13432/.....23321/....132331/...34432344/..3454333443/...23323232/....112111'),
 femur:rows('.45444/344332/23321/.342/.342/.342/.342/.332/.342/.343/13432/23321'),
 ghoul:rows('....4454433321/...454343344332/..45543333455433/.344332223444432/2334323433322332/1323443211233321/143323334433321/133454332122231/.1332212333221/.123443321131/..1122233321/..123332121/...11223211/...1221111'),
 mist:rows('.....56554/....5454433/...454343243/..45434323232/.4543343b3221/35432342bc211/34223431bcba1/2431332bcdab/2341221bccba/1341211bcca/123211.abba/12321..abb/1321....ba/121.....aa/12......a/1'),
 clawed:rows('..343/..454332/34433344/233321.43/121332..3/.122443/..11.233/......12'),
 toes:rows('..432/..342/.34433/.23234433/12332233432/..11.22.12'),
});
costume('bones',`
bonelobber marrow none rag ivory guard 7 7 0 throw 162-70,113-90,22-128
knitbones skull coif coat ivory claw 8 11 0 claw 141-45,33-147,165-81
bonespear marrow sail blood ivory wing 14 5 1 thrust/lunge/thrustUp 119-90,143-71,58-112
bonearcher wrap veil forest ivory guard 10 6 0 shoot/lob 109-90,155-101,47-123
boneshield hound comet storm ivory cuir 17 6 2 bash/chop 117-89,176-30,49-114
bonegiant marrow fork ochre ivory lion 22 9 3 smash/stamp 193-25,115-82,45-137
bonecrawler skull none rag ivory guard 3 69 0 lunge 120-83,64-128,143-52
bonecantor skull tiara violet ivory fan 24 3 1 cast 167-64,81-116,137-75
bonesabre marrow comet coat ivory claw 12 5 1 slash/lunge/parry 178-47,103-91,34-142
`);
costume('corpse',`
risen carrion none rag ivory scarf 13 14 0 attack 149-67,57-101,98-87
ashrisen skull veil ember abyss claw 18 12 1 attack 175-37,24-145,123-85
plaguedead mask coif forest ivory mantle 17 13 2 attack 159-70,87-91,42-130
hanged wrap none rag ivory ruff 9 17 0 attack 114-85,46-139,180-39
burnt carrion sail blood abyss guard 8 15 2 attack 138-91,166-42,61-128
drowned mourner coif coat frost claw 16 13 1 attack 116-88,44-133,180-54
`);
costume('spirit',`
shade cowl veil violet frost claw 16 11 1 grasp 135-80,32-127,171-58
banshee mourner crescent storm ivory collar 23 7 0 wail 54-128,178-36,108-94
wraith skull sail coat frost fan 19 9 2 reap 180-31,67-125,114-91
lanternghost mask veil ochre ivory guard 16 11 1 swing 165-51,43-142,112-93
headless skull none blood iron ruff 20 6 2 bowl 138-80,177-55,64-111
chorister porcelain tiara storm ivory ruff 23 1 0 sing 165-85,127-90,43-146
fettered wrap fork rag iron claw 13 14 2 lash 135-53,28-158,171-49
waltzer mourner bun scarf ivory puff 22 4 0 spin/bow 46-158,172-47,121-82
shroud cowl none coat ivory veil 10 9 0 wrap 132-64,55-140,109-90
inkshade carrion comet violet frost guard 11 15 0 flick 116-81,45-136,171-40
`);

export function winding(F,p){
 const art=p.recast;
 const m=palette(art.s,false),x=p.lean||0,y=-(p.up||0);
 const top=F.P([x-1,y-24]),hip=F.P([x-4,y-10]);
 F.part(L=>{
  bone(L,top,plus(hip,-4-art.wind,9),atlas.mist,m);
  bone(L,plus(top,-5,1),plus(hip,-8-art.wind,5),atlas.veil,m);
  bone(L,plus(top,4,3),plus(hip,8+art.wind,7),atlas.stole2,m);
  stamp(L,top,visor.cowl,-6,-9,m);
  stamp(L,top,atlas.collar,-8,-1,m);
  if(p.mouth)stamp(L,top,visor.mourner,-5,-9,m);
 },{sep:INK});
 F.recast=true;
}
Object.assign(visor,{
 eel:rows('......45443/..5..45433432/..453433432221/..345432111k**/.543322k***k32343/454432323344344553/..1333211223111111/.2332115kk5kk5k5/..12221kk44kk44/....12334344333/.....11222221'),
 drake:rows('..6/..54..654/..45345432..45/.354534453234/345444343354332/12343222111111/..2343kk***k234443/.354334423334455454/2432211123443321112/.12334432111115kk5/..12322125343kk4k/....1122343343443/.......11223321'),
 leviathan:rows('.....6..6/...545445/..45434432/34534434322/..34345443343/.232134321111/2343443k***kk/1343443344333223/..123234443445554/..11233221123112/....1235k5k5k54/.....125454443/......112221'),
 biter:rows('...45432/..45543432/.343344321/23211kk**k23/.132213432343/.12233432211/..1214k4kk4/...1123433'),
});
Object.assign(atlas,{
 frill:rows('5......5/55...45/.454454..54/.345454454/.234543443/..1234332/...123321/....112'),
 scale:rows('...4545543332/..453432344332/.34433234324333/343432123432321/232234443233223/132343223434432/12322134234321/.1323432322321/.123213343321/..1123223221/...11233321/....122321/....11221'),
 tendon:rows('..4543/.454332/3443321/3432321/2323321/232321/133231/.23221/.13221/.12321/..121'),
 fin:rows('..6...5/..54.54..5/.454443..54/3454354454/.34434354/..3432123/..132322/..11221'),
 web:rows('.3...5/..43344/..3443332/23433432134/12232334443/..11233345554/....11232..23'),
});
metals.jade=[P.forest[1],HERO.coat[1],HERO.coat[2],HERO.coat[3],HERO.coat[4],HERO.coat[5],P.bone[5]];
metals.moss=[P.forest[0],...P.forest.slice(1),P.bone[4]];
metals.rust=[P.ember[0],P.ember[1],P.ember[2],P.ember[3],P.ember[4],P.ochre[5],P.bone[4]];
costume('marsh',`
gillwretch biter frill rag jade fin 4 22 0 spit 127-68,41-124,175-44
merrow leviathan fork forest frost claw 11 10 2 attack 121-87,26-137,178-52
bosun eel veil ochre jade cuir 14 8 3 attack 152-54,113-94,36-134
tidepriest leviathan tiara storm ivory fan 23 2 1 attack 179-45,131-90,54-138
lizardman drake frill ochre moss guard 10 8 2 attack/guard 162-44,49-124,129-84
lizjavelin eel sail blood jade wing 8 10 1 attack 104-89,177-47,43-115
drakeshaman drake fork violet rust fin 19 14 1 attack 182-40,110-82,48-152
frillspitter biter sail ember rust frill 6 20 0 flare/attack 93-85,168-44,38-115
nix sibyl frill coat jade fin 8 11 0 attack 115-91,51-143,172-38
grindylow biter none forest moss claw 4 26 0 attack 139-47,38-142,120-87
weirwarden leviathan spire royal frost fan 9 7 2 attack 187-29,115-86,52-138
mireghoul carrion none forest moss claw 12 26 2 attack 114-89,158-43,45-122
lankghast mourner coif rag ivory fin 9 32 0 attack 43-112,168-31,126-79
rootgnawer biter frill rag rust guard 4 24 0 attack/burst 122-88,168-36,54-122
`);
Object.assign(visor,{
 furnace:rows('...45454444/...343232232/.454343333343/34433211123332/3421kk***kk112/231k*hhh***k21/132231kk112321/12334454334431/.13321k*kk1221/.1231k*h**k131/..131k*hh*k21/..11233333321/...111222111'),
 kiln:rows('....45555443/..45433434332/.3454433455432/344434332333321/3432221111kk**k/23212k**kkk1221/132332kk3343432/.1233433354331/..14343212331/..1233kkk*11/...123443332/....111221'),
 fiend:rows('6.........6/54.......54/454..45.544/34544554543/234334333432/1323211kk**k/123kk**133343/.123344334455/.12335kkk5kk5/..123kk44kk4/...12334443/....11221'),
 familiar:rows('5......5/54....54/24544543/13343211/23k**1*4/123343345/.1235kk5/..12334'),
});
Object.assign(atlas,{
 boiler:rows('...4555433345543321/..454333223333344332/.35433234444322343321/3454323445544332344321/3443234511115432243321/34322431k***1433223431/2321342k*hih*243212321/1322342k*iji*243222321/12322431*hhh1432212321/1234323431134332123321/.12343223444321234421/..123443222223344321/...1233344444333221/....12233222333221/....12333444333221/.....112222222211'),
 mallet:rows('..456654433/.34545434332/3443332222321/3322324324321/2324324324321/1234324324321/123432432431/112212212211/.1111111111'),
 piston:rows('..45454433/.3454343321/34544334332/12322222111/.234344321/.233243321/.232243321/.132242321/.132232321/23433344432/12322222221'),
});
costume('hell',`
imp familiar none ember rust fin 3 14 0 attack 160-72,119-86,42-134
hornbrute fiend fork blood rust claw 11 13 3 attack/rush 173-31,103-92,27-152
temptress sibyl horns blood ivory wing 19 2 1 attack 118-80,46-136,161-42
firefiend fiend sail ember gild fan 12 10 2 cast/attack 184-38,114-93,35-142
gremlin familiar frill forest moss fin 4 20 0 attack 147-68,58-127,115-90
homunculus biter spire rag ivory guard 5 14 0 attack 131-90,164-58,47-118
retortimp familiar sail ochre rust fin 4 14 0 attack 150-43,110-94,46-137
biledemon leviathan horns ochre moss claw 8 4 3 bump/attack 107-89,179-52,37-119
pitgargoyle fiend none storm iron fan 7 24 0 swoop 176-35,142-78,38-121
chainfiend fiend horns blood abyss lion 16 7 3 sweep/attack 37-147,158-51,194-23
`);
costume('forge',`
claygolem kiln none ochre rust guard 0 9 3 slam 192-16,125-92,33-146
brassgolem furnace spire ember gild lion 0 5 3 punch/vent 105-86,175-24,41-144
irongolem furnace fork blood iron cuir 0 6 3 launch/idle 142-83,56-123,175-31
anvilhead anvil none storm abyss fan 0 12 3 leap 181-22,119-93,61-141
clocksoldier mitre sail ochre gild wing 11 1 1 aim 114-88,47-137,173-32
`);

export function impSkin(k,p,g){
 const {s,wind}=p.recast,m=palette(s,false),d=palette(s,true);
 const F=k.F,sh=F.P(g.neck),hip=F.P(g.hip);
 const ar=(p.an?.[0]||30)*Math.PI/180;
 const hand=plus(sh,9*Math.sin(ar),9*Math.cos(ar));
 g.armN.hand=[hand[0]-F.ox,hand[1]-F.oy];
 k.part(()=>{
  bone(k.L,plus(hip,-1,0),plus(hip,-7,7),atlas.femur,d);
  bone(k.L,plus(sh,-2,1),plus(sh,5,6),atlas.tendon,d);
  bone(k.L,sh,hip,atlas.scale,m);
  stamp(k.L,sh,visor.familiar,0,-7,m);
  stamp(k.L,hip,atlas.clawed,-1,0,m);
  bone(k.L,sh,hand,atlas.tendon,m);
  stamp(k.L,hand,atlas.clawed,-2,-2,m);
  if(p.fb)stamp(k.L,hand,['..j','.iji','ijhji','.ihi'],2,-5,m);
 },{sep:INK});
 F.recast=true;
}
visor.anvil=rows('...455544433333333344554/3456544333322222234455543/2444433333322222233344432/.12333322222222222111321/...12234332111111111221/.....123432kk******21/.......1343221kkk121/.......123443333321/.......11223333221/........112222111');
atlas.bile=rows('....ghhhiiihhg/..ghijjhhihhiig/.ghiiihhggghiihg/ghiihghgghghhihhg/ghihggghhhgghhhhg/ghhhggghhiiiiihhg/gghhhhhhhhihhhggg/ggghhhihhhhhgggg/.ggghhhhhhggggg/..gggghhgggggg/....gggggggg');
metals.snow=[P.storm[1],P.storm[2],P.storm[3],P.frost[4],P.frost[5],P.bone[4],P.bone[5]];
Object.assign(visor,{
 shrike:rows('....65...5/..56545454/.4543545321/354334334543/234321ghhhih/13232qpk***k/12321prrqrhiig/13221prqrrghiih/112321pqrq..hg/..1121pqqq...g/...11..pp'),
 banshee:rows('..456554433/.45433445433/345234321332/342321kkk***4/2312k**k13432/132344443234/1321k4433222/123124kkk443/1321135kk54/121..14kk43/11....2332'),
});
Object.assign(atlas,{
 feather:rows('...454/..45432/.354332/.454232/3443231/2432321/2342321/2331321/.231321/.23121/.13221/.12321/..1221/..121/..12/...1'),
 flight:rows('..5654/.454432/3432343/2343432/.343232/..33221/..13221/...121/...12'),
 talons:rows('...hih/..hiih/..hhg/.ghhiihhg/ghiihhghihg/ig.gihg..ghg/h..g.hig...g/g.....hg/......g'),
});
costume('frost',`
icewraith banshee spire frost frost fan 19 9 1 attack 126-84,43-137,171-37
snowgolem kiln spire frost snow fan 7 14 3 slam/attack 188-32,119-89,37-141
frostarcher cowl veil royal frost wing 16 10 1 attack 116-83,44-117,149-89
astronomer sage crescent storm gild collar 21 10 1 attack 163-77,190-27,39-122
sleetsprite familiar spire coat frost fin 7 2 0 attack 147-76,61-122,119-91
windwraith banshee comet coat jade wing 16 18 1 attack 49-121,112-91,169-52
kiterider outlaw sail forest iron guard 7 18 0 attack 138-74,43-132,176-53
stormherald mitre fork storm frost wing 21 3 2 attack 107-88,187-35,36-126
woodwraith skull fork forest moss claw 19 21 2 claw 152-39,115-89,176-21
gallowshade wrap veil rag ivory scarf 16 14 1 attack 113-83,160-34,47-144
`);
costume('raptor',`
stormharpy shrike none violet frost wing 0 13 0 attack 162-67,139-45,34-141
gargoyle fiend fork storm iron claw 5 36 2 attack 162-45,111-90,36-123
harpy sibyl comet blood ivory wing 0 11 1 talon/attack 31-146,167-44,122-83
cherub porcelain tiara royal ivory wing 3 2 0 attack 104-88,148-73,57-114
`);

// Leading edge, elbow, wrist and overlapping primary feathers. The wing folds
// back at the wrist to leave the face readable at the top of the stroke.
export function pinions(F,p,root,far){
 const {s,wind}=p.recast,storm=s.id==='stormharpy',small=s.id==='sleetsprite';
 const m=palette(s,far),q=F.P(root),a=((storm||small?p.wa:90-p.wa)+(far?14:0))*Math.PI/180;
 const reach=small?6:storm?11:15;
 if(storm){
  const sweep=Math.cos(a),lift=-Math.sin(a);
  const elbow=plus(q,11*sweep,-11*lift);
  const wrist=plus(elbow,-9+5*sweep,-8*lift);
  const paletteWing={...m,1:P.storm[2],2:P.frost[2],3:P.frost[3],4:P.frost[4],5:P.frost[5],6:P.bone[5]};
  F.part(L=>{
   for(let j=6;j>=0;j--){
    const t=j/7;
    const start=plus(wrist,(elbow[0]-wrist[0])*t,(elbow[1]-wrist[1])*t);
    const bias=far?5:-1;
    const open=Math.max(0,sweep);
    const end=plus(start,-16+3*t+4*sweep+bias+open*13,
     (-15+j*4)*lift+wind*.15+open*(19-2*j)+(j%2)*2);
    bone(L,start,end,atlas.feather,j%2===0?paletteWing:m);
   }
   bone(L,elbow,wrist,atlas.flight,m);
   bone(L,q,elbow,atlas.tendon,m);
   stamp(L,elbow,atlas.fin,-5,-4,m);
  },{sep:INK});
  return;
 }
 const el=plus(q,reach*Math.cos(a),reach*Math.sin(a));
 const wrist=plus(el,-reach*.86,Math.sin(a)*reach*.55+wind*.26);
 const tangent=storm?14:19;
 const delta=far?3:0;
 F.part(L=>{
  for(let j=5;j>=0;j--){
   const t=j/6,u=plus(wrist,(el[0]-wrist[0])*t,(el[1]-wrist[1])*t);
   const tip=plus(u,-(small?7:tangent)+j*1.6+delta,Math.sin(a)*5+j*2.4+wind*.2);
   bone(L,u,tip,atlas.feather,j%2?m:palette(s,true));
  }
  bone(L,el,wrist,atlas.flight,m);
  bone(L,q,el,atlas.tendon,m);
  stamp(L,el,atlas.fin,-6,-4,m);
 },{sep:INK});
}
export function flight(F,p){
 if(skyFlight(F,p,{palette,stamp,bone,atlas,visor}))return;
 const {s,wind,flat,cast}=p.recast,g=F.g,m=palette(s,false),d=palette(s,true);
 const hip=F.P(g.hip),neck=F.P(g.neck),root=plus(neck,-2,3);
 const bird=s.id==='harpy'||s.id==='stormharpy',girl=s.id==='harpy';
 const arm=g.armN,foot=g.legN;
 if(bird)pinions(F,p,plus(g.neck,1,2),true);
 F.part(L=>{
  for(let i=3;i>=0;i--)bone(L,hip,plus(hip,-18+i*3-wind,2+i*2),atlas.feather,i%2?d:m);
  bone(L,root,hip,atlas.scale,d);
  bone(L,neck,plus(hip,3,0),atlas.bodice,m);
  stamp(L,neck,atlas.collar,-7,-1,m);
  stamp(L,hip,atlas.flight,-5,-4,m);
 },{sep:INK});
 for(const far of [true,false]){
  const leg=far?g.legF:foot;
  const fk=p.fk||[3,6],ff=p.ff||[1,14];
  const knee=leg?F.P(leg.knee):plus(hip,fk[0]+(far?-4:0),fk[1]);
  const ankle=leg?F.P(leg.ankle):plus(knee,ff[0]+(far?-3:0),ff[1]);
  F.part(L=>{
   bone(L,hip,knee,atlas.tendon,far?d:m);
   bone(L,knee,ankle,atlas.femur,far?d:m);
   stamp(L,ankle,atlas.talons,-4,-3,far?d:m);
  },{sep:INK});
 }
 if(bird)pinions(F,p,plus(g.neck,-2,3),false);
 F.part(L=>{
  const pt=plus(neck,3,0);
  bone(L,plus(pt,0,-7),plus(pt,-17-wind,-6+(p.hair||0)*.24),atlas.feather,m);
  stamp(L,pt,visor[s.face],-5,-10,m);
  stamp(L,pt,atlas.frill,-10,-12,m);
  if(!girl)stamp(L,pt,['.j','ihig','.hhihg','..gggh'], -6,-9,m);
  if(!flat)stamp(L,pt,['..hi','ihijhg','.hg'],-4,-2,m);
 },{sep:INK});
 if(arm&&p.wa!=null&&!girl)arm.hand=plus(g.neck,Math.cos(p.wa*Math.PI/180)*12,Math.sin(p.wa*Math.PI/180)*12);
 F.recast=true;
}

// The air spirits retain the native cast origin sampled by their source pen.
export function apparition(k,p){
 const F=k.F,g=F.g,{s,wind}=p.recast;
 const m=palette(s,false),d=palette(s,true),ice=s.id==='sleetsprite';
 const n=F.P(g.neck),h=F.P(g.hip),t=F.P(k.marks.fire||g.armN.hand);
 if(p.recast.thrust){
  t[0]+=p.recast.thrust;
  t[1]+=p.recast.thrust*.45;
  n[0]+=p.recast.thrust*.5;
 }
 const drift=(p.sw||0)*3+wind+Math.sin((p.ph||0)*Math.PI*2)*4;
 F.img=F.layer();
 if(skyGhost(F,p,{palette,stamp,atlas,visor,n,h,t,drift})){g.armN.hand=[t[0]-F.ox,t[1]-F.oy];F.recast=true;return;}
 if(ice)pinions(F,p,g.neck,true);
 F.part(L=>{
  bone(L,n,plus(h,-9-drift,9),atlas.mist,d);
  bone(L,plus(n,4,0),plus(h,-1+drift*.5,10),atlas.mist,m);
  if(s.id==='windwraith'){
   bone(L,plus(n,-3,-4),plus(h,-18+drift,-6),atlas.flight,m);
   bone(L,plus(h,-3,1),plus(h,10+drift,7),atlas.flight,m);
  }else if(s.id==='icewraith'){
   stamp(L,n,atlas.spire,2,-14,m);
   stamp(L,h,atlas.frill,-9,-6,m);
  }else if(s.id==='woodwraith'){
   bone(L,plus(n,-2,0),plus(h,-8-drift,12),atlas.veil,m);
   bone(L,plus(n,-1,-7),plus(n,-12,-20),atlas.feather,d);
   bone(L,plus(n,2,-7),plus(n,8,-21),atlas.feather,d);
  }
  bone(L,n,h,ice?atlas.scale:atlas.ribs,m);
  const elbow=plus(n,-5,8+wind);
  bone(L,n,elbow,atlas.sleeve,m);
  bone(L,elbow,t,atlas.tendon,m);
  stamp(L,t,atlas.clawed,-4,-3,m);
  stamp(L,n,atlas[s.shoulder],-8,-1,m);
  if(s.crown==='fork')stamp(L,n,atlas.fork,-11,-15,m);
  else stamp(L,n,atlas[s.crown],-13,-14,m,drift*.33);
  stamp(L,n,visor[s.face],-4,-10,m);
  if(p.gl||p.f||p.mo>1)stamp(L,t,['..6','.565','65656','.565','..6'],-2,-2,m);
 },{sep:INK});
 g.armN.hand=[t[0]-F.ox,t[1]-F.oy];F.recast=true;
}

// The original dead share the world sprite page and keep the limb-loss
// variants, dropped haft, arrows, burial bell and winding sheet.
costume('corpse',`
walker carrion veil forest moss claw 8 38 1 attack 108-89,158-44,39-114
`);
costume('spirit',`
mourner mourner tiara violet ivory collar 26 12 0 attack 151-79,58-128,117-62
`);
plan('guard',3,'iron','blood','hound','fan','comet',20,12,'attack 124 88','attack 156 47','attack 193 24');

// The Sump Glutton. The bronze portcullis of a drain, torn free and grown into its back.
// All dimensions in 1:1 world pixels. Straker idle_0 64 high, 12 crown to chin,
// shoulder centres 9.8 apart, hip 32.2, upper/forearm 8.5/7.5, thigh/shin 15.5/15.
// The Glutton doubles the head, spreads the shoulders and carries its gut on bowed legs.
import { Img, Atlas } from '../px.mjs';
import { ikp, dir, add, vlerp } from '../rig.mjs';
import { INK, ZOMBIE as Z, FOES_DEAD_RAW as D, BOSSES_4 as B, BOSSES_1, PHOBOS, ENV, GORE, HERO } from '../palette.mjs';

const skin=[D.bone[0],Z.flesh[0],Z.flesh[1],Z.flesh[2],Z.flesh[3],Z.flesh[4],B.wyvHide[7],D.bone[4]];
const brass=[ENV.bronze[1],ENV.bronze[2],ENV.bronze[3],ENV.bronze[4],ENV.bronze[5],ENV.bronze[6],ENV.gold[5]];
const blood=GORE.blood, raw=BOSSES_1.meat, bile=D.bile, ivory=D.bone, cold=PHOBOS.plate, hide=PHOBOS.leather;
const R=Math.round, P=(a,x,y)=>[R(a[0]+x),R(a[1]+y)], snap=q=>q.map(R), origin=[106,158];
const near={...skin,k:INK,a:ivory[1],b:ivory[2],c:ivory[3],d:ivory[4],e:ivory[5],
 w:raw[1],r:blood[2],R:blood[3],p:raw[4],s:raw[3],t:raw[2],v:bile[2],l:bile[4],j:bile[5],
 g:brass[2],h:brass[4],i:brass[5],f:brass[6],m:cold[2],n:cold[3],o:cold[5],x:ENV.flame[1],y:Z.eye,z:HERO.gold[4]};
const far={...near,...skin.map((_,i)=>skin[Math.max(1,i-1)]),c:ivory[2],d:ivory[3],e:ivory[4]};
// Local contours are filled directly at the solved joint. Bone coordinates (u,v)
// are distance along and across a rigid link. No transformed raster surfaces.
function studio(img) {
  function plane(at) {
    const points=coords=>{const out=[];for(let i=0;i<coords.length;i+=2)out.push(at(coords[i],coords[i+1]));return out;};
    return {
      fill(c,...coords){img.poly(points(coords),c);},
      line(c,...coords){const a=points(coords);for(let i=1;i<a.length;i++)img.line(...a[i-1],...a[i],c);},
      stamp(x,y,rows,pal=near){
        const [u,v]=at(x,y);
        rows.forEach((s,j)=>{for(let i=0;i<s.length;i++)if(s[i]!=='.'){
          const c=pal[s[i]];if(!c)throw Error('missing index '+s[i]);img.px(u+i,v+j,c);
        }});
      }
    };
  }
  const xy=q=>plane((x,y)=>P(origin,q[0]+x,q[1]+y));
  const bone=(a,b,restLength=0)=>{
    const t=Math.atan2(b[1]-a[1],b[0]-a[0]),x=Math.cos(t),y=Math.sin(t);
    const q=restLength?Math.hypot(b[0]-a[0],b[1]-a[1])/restLength:1;
    return plane((u,v)=>P(origin,a[0]+u*q*x+v*y,a[1]+u*q*y-v*x));
  };
  return {xy,bone};
}
const ulcer=['..wtttw','.tsppssw','wtppprrt','wsprrrwt','2trwwrt1','.1tttw1','..2112'];
const welt=['.tss','tppst','tsrt2','.tt2'];
const link=['..hhg','.ifkig','hg..gh','ig..gg','hg..gg','ghkig','.ghg'];
const rivet=['.hh','ifhg','ghgg','.gg'];
const pick=['.....i','....ih','...hihg','...ihgg','..hihgg','..ihggg','..igghgg','.ighhihg','ihigghgg','gghhggg','..ihgg','..hhgg','..gggg'];
const foot=[
 '..2333432221','..3345433221','.23454323432','.2334233345322',
 '23332334443333222','22323455432444334321','12233443323233233221',
 '12233323b32cdb2cdc1','1122232bcb2ccbaabb1','111222abb11ab11aa11'];
// The talons curl over the ball as the heel lifts. Each contour is drawn at
// its actual pitch. The final row is the part making contact with the floor.
const feet={
 flat:[-6,-5,foot],
 heel:[-6,-6,[
  '...334433221','..34554332221','..34434333432','..2333433445432..22',
  '.2333244554333444332','.2333443333343b33cc1','2333333232cdb2cdbba1',
  '22333232b2cba1aa111','1222322bcb11111','1122222111','1111111']],
 roll:[-6,-5,[
  '..233343221','.23454433221','233454343321','233343334432',
  '2234333444432','12233443345432','1122232333343432','..1122332433434432',
  '....1223233443333321','.....11233b332332321','.......12bcb2cdbcdc1',
  '........1abb1ccbaba1','..........111aa1aa1']],
 push:[-6,-5,[
  '...23433221','..2345543321','.23454433332','.23333343432',
  '.233433344432','.122343323432','..122232345432','...11222334432',
  '.....1223334432','......1123334432','.......1223434321','........1233433321',
  '........1233b33321','........12bcbbccdb','.........1bba2cbba','..........1aa1aa1']]
};
const claw=[
 '...233443221','..23454333421','.2344443343321','.23433343443321',
 '2343334433433211','2334324332332221','23332233212212b1','2222123321221acb',
 '1bb2123221bb1.ab','1cc21bbb1acc1..b','1dc21cdc1.ccb','1cb1.ccb..bc1',
 '.bc1.bcc1..ab','..b1..bc1...b','...b...bc','........b'];
const reach=[
 '..........3443211','........3454443321','..2333344433222343cba',
 '.24455444334443322cdcb','2334444333444443322abcc','2333333343322222221..ac',
 '123332232334444333221..b','1122223334444332222cdcba','.11122333222111...1abcdbc',
 '...1122333334433321.....bc','.....1222333323222dcba...b','......1cca111...11abcdb',
 '......1bcc1..........acb','.......1bcba...........b','.........bbb'];
const brow=[
 '.........3445543321','.......34566554443221','......3567776655443331',
 '.....356666554444433321','....34554444433334443221','....34433322223333222221',
 '...3432344444433323343321','..23334566665544322344332','1232332344456665543344321',
 '3432321122233445554332221','25432111kkk1122334331kkx1','1343211kxxxyyxx123421xyy1',
 '.2323211kxyzzzyx12321xxk1','.123333221xxxxk1343321123','..12345443322233455443322',
 '...1245433333433454444431','...22333222tt322211221121','....2221wtssppstwwtssst1',
 '....21wwsrRrrrrtttttrrsw1','....1wtcddbcbbcdcbccbcdba','.....waccb.ac.abba.ab.acb',
 '......wbb..a...ba.....ab','.......a.......a.......a'];
const jaw=[
 '..ab...a...b......a..a','..bc..ab..bc..b..bc.ac',
 '.1ccbadcb.cc.ab.bccbcc','12bbabbcbacbabcaccaabb1',
 '122wtsrrrttwwttrrrtsw1','1233233344544333333321',
 '123444333344455544321','.1233332222333444321','..12223333333332221',
 '....11222233322211','.......11122211'];
const gasp=[
 '...........344554321','.........345666554432','........35677766554431',
 '.......3566655544443321','......345543333334443321','.....3443234555543322231',
 '....233233455666555433332','..233322211223445554334321',
 '.34332111kkk11223443111x21','25443211kxxxyyyx12321xyy1','13443211kxyzzzyx13341xxk1',
 '.234332221xxxx11345544223','..123454433222334444433321','...1245433323432111221121',
 '...2233322tt322wtsppssstw','....2221wtsppsrRrrrttccdba','....21wtsrrtttccdcbcdbaacb',
 '....1wtccdcbcbbaaba.ab..ab','.....waccbabba..a........a','......wbb..a','.......a'];
function head(S,g,p) {
  const {xy}=S,{skull}=g, agape=p.open>=6, sag=p.sag||0;
  const b=xy(skull), {fill:f,stamp:m,line:l}=b;
  const by=p.open+18, chin=agape?-2:1;
  f(INK,1,11,17,9,24,14,23,by+6,12,by+11,2,by+5,-2,18);
  f(raw[1],2,12,17,13,9,by,17,by+5,5,by+5,1,20);
  f(blood[2],6,by+1,13,by-2,19,by-1,23,by+4,7,by+4);
  l(raw[4],10,by,14,by-1,18,by-1);
  f(skin[2],-3,13,2,11,6,18,3,by-1,6,by+7,0,by+3,-3,23);
  if(agape){
    f(raw[2],3,15,8,17,5,by-1,9,by+3,5,by+5,1,by);
    l(raw[4],4,17,6,21,4,by,6,by+2);
    l(blood[3],9,by-2,14,by-3,20,by);
  }
  m(chin,by,jaw);
  m(0,0,agape?gasp:brow,p.dead?{...near,x:INK,y:INK,z:raw[1]}:near);
  if(!p.dead){
    m(3,4,['.tt2','tsst','2tt2']);
    m(11,2,['..1t','.2t3','.t3','t3','23']);
    m(8,agape?15:18,['.wdc','..cc','..bc','..ab','...a']);
    m(4,by+6,['.wt','tRt','2rt','.r','.t']);
    if(!p.jet&&p.open>2)l(bile[3],19,agape?18:21,19,by+1);
    m(1,14,['hg.','ig.','ig.','ghi']);
    if(!p.jet){
      const x=chin+16,y=by+4;
      m(x,y,['vvlllv','.ljllv','.vlvv','..lv']);
      l(bile[3],x+2,y+3,x+2,y+6+sag,x+3,y+7+sag);
      m(x+2,y+6+sag,['ll','jlv','lv']);
      if(p.charge){m(12,by-5,['..vvvllvv','.vljjjlllv','vllljllllv','vvlllllvv','..vvlvv']);}
    }
  }
}
function gate(S,q,drop) {
  // Broken casting. A row of lancets and a torn-out centre bar make the negative spaces.
  const {fill:f,line:l,stamp:m}=S.xy(q),r=brass;
  for(const [x,y] of [[-24,-10],[-16,-20],[-6,-24],[5,-23],[15,-17],[23,-8]]){
    const bottom= x===-6?y+9:4;
    f(r[1],x-3,y,x+2,y,x+3,bottom,x-3,bottom);l(r[4],x-2,y,x-2,bottom);l(r[3],x,y+1,x,bottom);
    m(x-2,y-6,['..i','.ihg','.ihg','ifhhg','hihgg','.hgg']);
  }
  const arc=[[-30,7],[-30,-7],[-26,-16],[-19,-23],[-10,-27],[3,-28],[13,-25],[22,-19],[28,-10],[30,1],[28,6]];
  const edge=(n)=>arc.map(([x,y])=>[R(x*n),R(y*n)]).flat();
  for(const [a,b,c] of [[1,.72,r[0]],[.98,.78,r[3]],[.96,.88,r[5]],[.86,.82,r[1]]]){
    const outer=edge(a),inner=edge(b);for(let i=2;i<outer.length;i+=2)f(c,...outer.slice(i-2,i+2),...inner.slice(i,i+2),...inner.slice(i-2,i));
  }
  l(r[6],-23,-18,-18,-22,-13,-24);l(r[5],-30,-4,-30,-7,-27,-14);
  m(-11,-27,rivet);m(-26,-17,rivet);m(10,-25,rivet);m(22,-15,rivet);
  m(-34,-9,['..hihh','..ihgg','..hgmm','..nm','mnomm','..mm']);
  if(!drop){
    m(-31,-4,link);m(-31,1,link);
    m(-14,-38,pick);m(-27,-28,pick.slice(2));m(2,-34,pick.slice(4));
    m(-21,-25,['...nno','..ommm','.onmk','nmmk','mk']);
    m(-7,-28,['.ihhgh','ighgggg','hgmnogg','ghonmgh','.hgghh']);
    l(r[0],-7,-26,-6,-24,-8,-22,-7,-20);l(r[4],-18,-23,-18,-14);
  }
}
function cuff(S,a,b,farther) {
  const {fill:f,line:l,stamp:m}=S.bone(a,b),r=cold;
  f(INK,12,-9,16,-10,23,-8,24,8,18,10,13,8);
  f(r[2],13,-8,16,-9,22,-7,23,7,18,9,14,7);
  f(r[3],14,-7,16,-7,16,0,17,3,21,3,22,6,15,6);
  l(r[4],13,-6,14,0,14,6);l(r[1],19,-7,20,-2,20,6);
  l(brass[4],22,-6,23,1,23,6);
  if(!farther){l(r[6],14,-5,14,-2);m(16,-2,rivet);}
}
function leg(S,L,back) {
  const {hip,knee,ankle,pitch}=L,r=back?far:near;
  let {fill:f,line:l}=S.bone(hip,knee,pitch?24:0);
  f(r[1],-6,-8,3,-13,12,-12,20,-8,26,-7,27,8,18,9,9,13,-4,11);
  f(r[3],1,-8,9,-11,16,-9,23,-6,24,6,15,8,12,11,4,10);
  f(r[4],8,-10,17,-7,22,-5,17,-4,12,-1,8,3,4,0);
  f(r[2],13,9,18,2,23,0,27,7,20,8);
  const shin=S.bone(knee,ankle,pitch?21:0);
  ({fill:f,line:l}=shin);
  if(pitch&&!back)f(INK,-4,-8,6,-10,13,-9,20,-7,24,-5,23,7,13,6,5,9,-4,8);
  f(r[1],-4,-7,6,-9,12,-8,19,-6,23,-5,22,6,13,5,5,8,-3,7);
  f(r[3],0,-6,6,-8,12,-6,16,-4,21,-3,21,4,11,3,4,5);
  f(r[4],3,-5,8,-7,13,-4,15,-2,10,-1,7,2,3,0);
  l(r[2],8,4,13,2,18,2);l(r[5],6,-7,9,-7,11,-6);
  f(hide[1],11,-7,16,-6,18,6,12,6);l(hide[4],12,-6,13,-2,13,4);l(brass[3],15,-5,16,2,16,4);
  const m=S.xy(knee).stamp;
  m(-6,-5,['....234433221','..234555543332','.23465554433432','234544333233432','123433333212332','122332221112321','.122212343321','..112222221','....11111'],r);
  const [dx,dy,sole]=feet[pitch||'flat'];
  S.xy(ankle).stamp(dx,dy,sole,r);
  m(-2,0,['.3221','21321','22..2'],r);
  if(!back){
    shin.stamp(12,-3,['ghhhgg','hgkkhg','ggghhg','ggggg']);
    l(r[5],1,-6,4,-8,7,-8);
  }
}
function arm(S,A,back,p) {
  const {sh,el,wrist}=A,r=back?far:near;
  let {fill:f,line:l}=S.bone(sh,el);
  f(r[1],-6,-8,2,-11,12,-10,17,-8,25,-7,28,2,24,8,18,9,12,11,1,10,-6,5);
  f(r[3],0,-9,9,-10,15,-8,20,-5,23,3,17,6,12,9,5,8);
  f(r[4],5,-9,12,-8,18,-5,20,-1,16,1,12,5,7,5);
  f(r[5],7,-7,12,-7,16,-4,13,-3,10,-1,7,2);
  l(r[2],10,8,16,5,20,0,23,-1);
  ({fill:f,line:l}=S.bone(el,wrist));
  f(r[1],-6,-5,-1,-9,5,-11,9,-10,14,-8,23,-6,25,5,17,6,9,10,4,10,-4,7);
  f(r[3],-4,-3,2,-8,8,-9,15,-7,19,-2,12,4,8,7,3,7,-1,4);
  f(r[4],-2,-2,3,-6,8,-7,14,-5,11,-2,6,0,3,4);
  f(r[5],0,-2,4,-6,8,-6,6,-4,4,-1);
  l(r[2],4,7,8,3,13,1);l(r[4],10,4,14,1);
  if(!back){
    f(ivory[1],6,-7,3,-13,-3,-17,0,-12,1,-7);
    f(ivory[3],4,-9,2,-13,-3,-17,0,-11);l(ivory[4],-3,-17,0,-14);
    S.xy(el).stamp(-5,1,welt);
  }
  const h=S.xy(wrist);
  h.stamp(p.extend&&back?-4:-7,-3,p.extend&&back?reach:claw,r);
  cuff(S,el,wrist,back);
  if(!back&&!p.dead){
    const sway=p.swing||0;
    for(let i=0;i<3;i++)h.stamp(-11+R(sway*(i+1)/3),-4+i*5,link);
  }
  const b=S.xy(sh);
  b.fill(r[1],-13,1,-11,-7,-6,-12,2,-13,9,-9,13,-2,11,6,7,9,1,10,-8,6);
  b.fill(r[3],-12,1,-10,-7,-5,-11,3,-11,9,-7,11,1,8,5,1,7,-6,4);
  b.fill(r[4],-11,0,-9,-7,-4,-10,3,-10,8,-6,9,-2,6,1,3,5,0,2,-5,1);
  b.fill(r[5],-10,-2,-7,-8,-2,-10,3,-9,5,-6,1,-6,-4,-3,-7,0);
  b.line(r[6],-10,-5,-7,-9,-4,-10,0,-10);
  b.line(r[2],-6,4,-2,5,3,4,6,2);
  if(!back){
    b.stamp(-5,-5,ulcer);b.stamp(3,-7,welt);b.stamp(-9,0,['ts','st']);
    b.stamp(-13,-11,['..a','.acb','.cdbb','.cddb','..ccb1','..bb112','...2232']);
    b.stamp(-6,0,['..tw','.trt','2r2','2r','1t']);
    b.line(r[5],-11,-2,-12,2,-11,5);
    b.line(r[2],5,-2,6,-1,6,2,3,5);
    b.line(r[3],-6,6,0,8,4,7);b.line(r[2],-6,8,1,10,6,8);
  }else{
    b.line(r[5],2,-11,7,-8,10,-4);
    S.xy(el).stamp(0,-5,['.3343','34322','43','2'],r);
  }
}
// A loose, coiled length of gut, with the highlights cut across the bends.
const coil=[
 '....wwtttww......wwww','..wtspppssttw..wtssstw',
 '.wtpprrrrpsstwwsppprssw','wtsrrttttrssstssrtttrstw',
 'wsprtw..wttrsssrtt.wrstw','wsrtw.wttsrrtrrtw..wrstw',
 'wsrtwwtsppssrttww.wtssrw','wtrrsssprrrsssttttsprtw',
 '.wtrsssrrttrrrsssssrtw','..wwttttwwwttrrrrrttw','....wwww...wwttttww'];
function trunk(S,g,p){
  const {chest,hip,gut}=g;
  // Loose leather skirts at the pelvis, under the wound.
  let {fill:f,line:l,stamp:m}=S.xy(hip);
  const flap=p.flap||0;
  f(hide[0],-24,-5,18,-9,24,6,21,15,16,12,13,21,9,16,3,23+flap,-2,19,-7,23,-9,16,-16,19,-19,12,-24,14);
  f(hide[2],-21,-1,16,-3,20,5,17,11,14,9,12,16,8,12,3,21+flap,-1,15,-5,20,-7,13,-13,16,-13,6,-20,9);
  f(hide[4],-15,0,-5,3,-12,13,-10,6,-16,8);f(hide[3],0,2,7,6,2,18+flap,1,12,-4,16);
  l(hide[1],-8,19,-6,11,-3,8);l(brass[3],-18,8,-15,7,-14,13);
  // Trapezius, the hunched back and asymmetrical pectoral planes.
  const r=skin;
  ({fill:f,line:l,stamp:m}=S.xy(chest));
  f(r[1],-31,0,-25,-11,-18,-16,-9,-20,2,-19,13,-15,22,-10,29,-1,30,13,26,28,19,35,-17,32,-28,19);
  f(r[3],-28,-3,-19,-14,-10,-18,0,-17,12,-14,20,-8,27,-1,28,13,24,24,16,29,-15,25,-25,14);
  f(r[4],-24,-5,-18,-13,-8,-17,0,-17,9,-13,4,-9,-7,-7,-13,-2,-17,6);
  f(r[5],-21,-9,-15,-15,-6,-18,0,-16,-7,-14,-7,-12,-14,-12);
  l(r[6],-18,-13,-11,-17,-6,-18);
  f(r[2],-16,-6,-7,-8,1,-8,12,-4,27,-4,29,8,21,12,10,9,-3,5);
  f(r[1],-15,2,0,-2,8,3,18,2,25,6,26,11,21,16,8,15,1,18,-12,14);
  f(r[4],-16,3,-8,-1,0,0,8,5,8,10,3,14,-5,14,-13,11);
  f(r[5],-13,4,-9,1,0,1,5,4,4,6,-3,5,-6,8,-12,8);
  f(r[3],-12,10,-4,12,3,11,8,8,8,11,3,14,-6,14);
  l(r[6],-10,2,-6,1,-3,1);l(r[2],-10,13,-4,14,2,14);
  f(r[3],13,6,22,3,27,6,26,11,21,14,14,13);
  f(r[4],16,7,22,5,26,7,24,10,19,10);
  m(-13,-14,welt);m(-5,-16,['.tt','tspt','2tt']);
  // The leather hanger is threaded under the shoulder and disappears behind the belly.
  f(hide[1],-22,-12,-17,-15,-8,-9,-2,-2,2,9,0,17,-7,17,-6,10,-10,1);
  f(hide[3],-20,-13,-17,-14,-9,-9,-4,-1,0,8,-1,16,-4,16,-5,6,-10,-2);
  l(hide[5],-18,-13,-13,-10,-7,-4,-4,1);l(hide[4],-3,6,-2,13);
  m(-9,-2,rivet);m(-6,6,rivet);
  m(-6,10,['ghhhihg','igggghg','hg..ggg','hg.ihgg','hg..ggg','ghihhgg','.ggggg']);
  // The pendulous abdomen has its own delayed centre of gravity relative to the sternum.
  ({fill:f,line:l,stamp:m}=S.xy(gut));
  f(r[1],-29,-6,-23,-15,-14,-18,-5,-17,3,-15,16,-16,25,-13,30,-7,32,3,31,10,28,14,26,18,20,22,12,24,-3,24,-13,21,-21,17,-27,11,-30,3);
  f(r[3],-28,-6,-22,-15,-13,-17,-5,-16,3,-14,16,-15,24,-12,29,-6,31,2,29,9,24,15,14,19,3,20,-9,18,-19,13,-25,8,-28,1);
  f(r[4],-27,-5,-22,-13,-14,-16,-6,-15,3,-13,13,-14,23,-11,29,-4,28,4,23,7,22,10,16,13,3,15,-6,13,-15,9,-22,6,-26,1);
  f(r[5],-24,-6,-20,-12,-13,-14,-6,-14,1,-11,-3,-9,-12,-7,-17,0,-22,-1);
  f(r[5],-15,2,-11,-4,-4,-7,3,-5,0,1,6,4,3,9,-6,7,-9,5,-13,6);
  f(r[5],17,-12,23,-10,27,-5,24,-5,19,-7);
  f(r[2],-26,5,-17,11,-9,12,-3,15,11,17,22,14,28,10,26,15,19,19,8,22,-3,22,-15,18,-23,12);
  l(r[3],-18,12,-12,14,-6,14,-1,16,6,17);l(r[4],-12,15,-8,16,-4,16);
  l(r[1],-15,18,-8,20,3,21,10,21,18,19);
  l(r[3],-10,-10,-7,-7,-5,-7,-4,-6);l(r[3],-6,-7,-5,-10,-2,-11);
  l(r[5],-23,1,-20,5,-15,8,-11,9);
  l(r[2],-21,8,-19,10,-13,12,-7,12);l(r[4],-20,10,-14,13,-10,13);
  l(r[3],-6,9,-1,10,2,8);l(r[3],-10,-12,-5,-13,-1,-12);
  m(-16,-6,ulcer);m(-20,0,welt);m(-12,3,['.stt','tptw','ttw']);m(23,4,welt);
  // Rib ends emerge from a torn oblique seam; the organ loops hang below it.
  const writhe=p.writhe||0;
  f(raw[2],-4,-13,4,-14,9,-17,13,-14,20,-16,24,-10,22,-5,25,0,21,5,22,9,15,11,9,16,4,13,-1,14,0,8,-6,4,-3,-1,-7,-6,-2,-7);
  f(blood[0],-2,-12,8,-14,13,-12,20,-13,23,-9,20,-6,22,-1,17,6,16,10,10,13,5,10,1,11,1,7,-4,3,-1,-1,-4,-6,0,-8);
  f(blood[1],3,-10,10,-12,17,-9,19,-6,15,-4,11,0,11,6,2,7,-2,3,1,0);
  l(blood[3],-4,-8,-3,-6,-5,-5,-2,-2,-4,2,-2,5,-1,10,-1,14);
  l(blood[2],20,-6,23,-3,21,2,17,5,18,13,17,16);
  for(const [x,y] of [[-5,-12],[-4,-7],[-2,-2]]){
    m(x,y,['cdccba','bccdddcba','.aabbcccdba','....aaabbca','.........aa']);
  }
  m(14,-13,['.....bcdb','...bcddb','..cdbba','.cba','ab']);
  m(16,-7,['....cdb','..bcdb','.bcba','ab']);
  m(2,-2+writhe,coil);
  m(-1,4+writhe,['......wwtttww...ww','.....wtspppstwwwttw','....wtprrrrpstwtspstw','..wtsprtw.wrpstprrrstw',
    '.wtpprtw..wtrprrtwrstw','wtprrtw...wttrrtwwtrtw','wsrtww...wtssstwwtrtw','wtrsstwwtsppsstwwwtw',
    '.wtrpsssprrrrrtwwww','..wtrrrrrttwwttw','....wwwwww','.......tt']);
  m(17,8+writhe,['.wtsprtw','wtspprtw','wsprrtw','wsrtw','wtsstww','.wrpssttw','..wtrrrrw','....wwww']);
  m(2,11+writhe,['wrrw','.rRr','.tRr','..rr','..rt','..t','..r','..t']);
  l(blood[3],7,13+writhe,7,17+writhe,8,19+writhe);l(blood[2],11,12,12,16,12,21,13,22);
  m(-5,3,['..no','.nm','on']);m(-3,8,['..no','.nm','on']);
  if(p.burst)m(6,13+p.burst,coil);
}
function solve(p) {
  const hip=[p.x||0,-p.h], spine=dir(180-p.lean);
  const chest=snap(add(hip,spine,36)),gut=P(vlerp(hip,chest,.28),3+(p.gx||0),p.bob||0);
  const skull=P(chest,3+(p.nod||0),-26+(p.dip||0));
  const leg=(side,end)=>{
    if(end[2]){
      // The bowed knees turn out of the drawing plane. Project a fixed 24/21
      // link pair about the hip-ankle axis, retaining a forward bend on both.
      const farLeg=side>0, k=(p.pitch+(farLeg?0:8))%16;
      const reach=Math.cos(k*Math.PI/8);
      const root=P(hip,side*10+R(reach*2),0),target=[end[0],-5-end[1]];
      const L=ikp(root,target,24,21,-1), opposite=ikp(root,target,24,21,1);
      const forward=farLeg ? .98 : .46+.31*Math.cos((k+1)*Math.PI/8);
      const knee=snap(vlerp(opposite.mid,L.mid,(1+forward)*.5));
      return {hip:root,knee,ankle:snap(L.end),pitch:end[2]};
    }
    const root=P(hip,side*11,0), L=ikp(root,[end[0],-5-end[1]],24,21,side<0?1:-1);
    return {hip:root,knee:snap(L.mid),ankle:snap(L.end)};
  };
  const arm=(side,angles)=>{
    const sh=P(chest,side*(21-(p.turn||0)),side<0?(p.lift||0):1+(p.farLift||0));
    const el=add(sh,dir(angles[0]),24),wrist=add(el,dir(angles[1]),22);
    return {sh,el:snap(el),wrist:snap(wrist)};
  };
  return {hip,chest,gut,skull,gate:P(chest,-6,-7+(p.drop||0)),near:arm(-1,p.a),far:arm(1,p.b),
    left:leg(-1,p.fn),right:leg(1,p.ff)};
}
const rest={h:46,lean:5,a:[-33,9],b:[29,0],fn:[-16,0],ff:[14,0],open:1};
const pose=o=>({...rest,...o});
const idle=Array.from({length:12},(_,i)=>{
  const t=i*Math.PI/6,s=Math.sin(t),lag=Math.sin(t-.9);
  return pose({h:46+R(1.25*s),lean:5-2*s,dip:1-R(s),nod:R(lag),lift:-R(s),bob:R(lag),
    a:[-33+3*lag,9-4*s],b:[29-2*lag,4*s],open:1+R(1+lag),sag:R(2*lag),writhe:R(lag),swing:R(-2*lag)});
});
// Far heel lands first, close to his wide planted stance. The opposite
// forefoot is still pushing on the floor. The feet then exchange places.
function stride(k,lane){
  const x=[9,7,5,3,1,-1,-3,-5,-7,-10,-14,-15,-11,-3,5,9][k]+lane;
  const rise=[0,0,0,0,0,0,0,0,3,8,12,13,13,10,7,3][k];
  const pitch=k===0||k>=14?'heel':k===8||k===11||k===12?'roll':k>=9&&k<=11?'push':'flat';
  return [x,rise,pitch];
}
const walk=Array.from({length:16},(_,i)=>{
  const j=i%8, t=i*Math.PI/8, arm=Math.cos(t-.34), yaw=Math.cos(t), lag=Math.sin(t-.55);
  // Stomp, yield, carry the load, rise onto the ball. Weight travels down
  // the spine a drawing before the chain and exposed viscera catch up.
  return pose({
    x:R(1.4*Math.sin(t+.45)), h:[46,43,43,44,45,46,47,47][j],
    lean:[7,8,10,10,9,7,6,6][j]-1.5*lag,
    pitch:i, fn:stride((i+8)%16,-1), ff:stride(i,1),
    lift:R(2*lag), farLift:R(-2*lag), turn:R(2*yaw),
    a:[-36+18*arm,12+23*Math.cos(t-.64)], b:[29-14*arm,11-21*Math.cos(t-.59)],
    dip:[0,0,1,2,2,1,0,0][j],nod:R(1.5*lag),
    bob:[-1,-2,0,2,2,1,0,-1][j], gx:R(-2.4*Math.sin(t-.25)),
    open:[1,2,3,3,2,2,1,1][j],sag:[-1,-2,0,2,3,1,0,-1][j],
    writhe:[0,-1,-1,0,2,2,1,0][j],flap:R(2*lag),swing:R(5*Math.sin(t-.48))
  });
});
// A swallow backwards, scapulae raised. The muzzle drops before the fluid arrives.
const swallow=[
 {h:43,lean:10,dip:4,a:[-29,20],b:[24,-5]},
 {h:41,lean:12,dip:6,a:[-22,27],b:[23,-12],bob:3,open:0},
 {h:44,lean:3,dip:2,a:[-31,30],b:[34,-6],bob:3,open:2},
 {h:47,lean:-4,dip:-1,a:[-45,24],b:[39,8],bob:0,open:4},
 {h:49,lean:-8,dip:-3,nod:-2,a:[-54,15],b:[49,19],lift:-3,bob:-2,open:7,charge:1},
 {h:49,lean:-10,dip:-4,nod:-3,a:[-60,7],b:[54,26],lift:-4,bob:-3,open:10,charge:1,glint:1},
 {h:46,lean:10,dip:2,nod:3,a:[-50,-16],b:[44,32],lift:-3,bob:-2,open:11,charge:1},
].map(pose);
const gush=Array.from({length:12},(_,i)=>{
  const kick=[0,1,2,1,0,-1,0,1,2,1,0,-1][i];
  return pose({x:3,h:40+kick,lean:30+kick,dip:7-kick,nod:4,open:11-R(i/6),
    a:[-45-kick*2,-18-3*kick],b:[28+kick,6+kick],lift:2,farLift:3,
    gx:3,bob:i<3?3:1,swing:i<3?-7+i:2*kick,writhe:kick-1,jet:i+1});
});
const recovery=[
 {x:3,h:39,lean:31,dip:10,nod:3,open:7,a:[-44,-16],b:[27,2],sag:4,swing:6,bob:2},
 {x:2,h:39,lean:28,dip:11,nod:3,open:5,a:[-42,-9],b:[26,1],sag:6,swing:5,bob:3},
 {x:1,h:41,lean:22,dip:7,nod:2,open:3,a:[-43,0],b:[24,4],sag:4,swing:3,bob:2},
 {h:44,lean:13,dip:4,open:1,a:[-38,5],b:[25,3],sag:1,swing:-1},
 {h:46,lean:6,dip:1,open:1,swing:-3}
].map((o,i)=>pose({...o,drain:i<4?i:null}));
const swipe=[
 {h:44,lean:6,b:[35,14],a:[-30,20]},
 {h:42,lean:1,b:[55,46],a:[-19,28],farLift:-3,dip:4},
 {h:44,lean:-5,b:[80,80],a:[-16,33],farLift:-5,dip:2,extend:1},
 {h:47,lean:-8,b:[104,114],a:[-23,27],farLift:-6,open:4,extend:1},
 {h:47,lean:-9,b:[119,125],a:[-28,20],farLift:-6,open:6,extend:1,glint:1},
 {x:1,h:42,lean:14,b:[78,66],a:[-46,-8],farLift:-1,open:7,extend:1,cut:1},
 {x:4,h:39,lean:29,b:[51,48],a:[-57,-20],farLift:3,open:6,extend:1,cut:2,dip:6,bob:2},
 {x:4,h:37,lean:30,b:[36,19],a:[-56,-26],farLift:4,open:4,cut:3,dip:8,bob:3},
 {x:4,h:37,lean:27,b:[20,-29],a:[-53,-22],farLift:4,open:3,dip:8,bob:3,cut:4},
 {x:2,h:40,lean:20,b:[24,-8],a:[-48,-8],farLift:2,open:2,dip:4},
 {h:43,lean:13,b:[26,-6],a:[-39,5],open:2},{}
].map(pose);
const hurt=[
 {x:-4,h:44,lean:-10,nod:-2,dip:-2,a:[-59,-30],b:[37,18],open:7,swing:5},
 {x:-5,h:43,lean:-14,nod:-3,dip:-3,a:[-61,-36],b:[42,32],open:8,swing:7,bob:2},
 {x:-3,h:42,lean:-8,a:[-47,-26],b:[39,15],open:5,swing:5,bob:3},
 {h:43,lean:1,a:[-39,2],b:[35,7],open:3,swing:-3,bob:1}
].map(pose);
const death=[hurt[0],hurt[1],
 ...[
 {h:46,lean:-9,a:[-75,-27],b:[62,25],open:8,bob:2,burst:1},
 {h:47,lean:-5,a:[-81,-36],b:[66,32],open:11,burst:2},
 {h:43,lean:2,a:[-69,-32],b:[58,35],open:10,burst:4},
 {h:37,lean:9,a:[-49,-17],b:[42,16],dip:3,open:8,burst:5},
 {h:28,lean:16,a:[-42,-21],b:[40,16],dip:6,open:6,burst:6},
 {h:18,lean:19,a:[-47,-27],b:[43,34],dip:9,open:6,burst:7},
 {h:21,lean:22,a:[-53,-26],b:[48,28],dip:8,open:6,burst:6},
 {h:19,lean:36,a:[-58,-41],b:[53,46],dip:10,open:5,burst:6,drop:5},
 {h:17,lean:52,a:[-66,-48],b:[64,58],dip:15,open:4,burst:6,drop:12},
 {h:15,lean:72,a:[-81,-68],b:[80,70],dip:19,open:2,burst:6,drop:24},
 {h:13,lean:80,a:[-86,-79],b:[82,79],dip:15,open:1,burst:6,drop:29},
 {h:15,lean:73,a:[-82,-69],b:[81,73],dip:16,open:2,burst:6,drop:27},
 {h:13,lean:78,a:[-86,-76],b:[82,77],dip:15,open:1,burst:6,drop:28},
 {h:13,lean:79,a:[-87,-77],b:[83,78],dip:15,open:0,burst:6,drop:29}
 ].map((o,i)=>pose({...o,dead:i>3,spill:i,ff:[14+Math.min(10,i),0],fn:[-16-Math.min(9,i),0]}))];
function jet(S,g,t,boxes) {
  const [mx,my]=P(g.skull,14,23),{fill:f,line:l,stamp:m}=S.xy([mx,my]);
  const phase=t-1,full=105+[0,0,0,3,8,5,0,-3,2,8,1,-7][phase],stop= t<=3?[24,57,86][phase]:full;
  const start=t>10?(t-10)*34:0;
  const centre=x=>R((x/full)**2*(-my-5)+(x/full)*(1-x/full)*(-16+3*Math.sin(t)));
  const radius=x=>R((t>10?4:7)+3*x/full+1.8*Math.sin(x*.24-1.8*t)+Math.sin(.47*x-.67*t));
  function layer(c,from,to,low,high,offset=0){
    let u=[],v=[];
    for(let x=from;x<to+3;x+=3){
      const xx=Math.min(x,to),y=centre(xx)+offset;
      u.push(xx,y+R(radius(xx)*low));v.unshift(xx,y+R(radius(xx)*high));
    } f(c,...u,...v);
  }
  layer(bile[1],start,stop,-1,1);layer(bile[3],start,stop,-.95,.71);
  layer(bile[4],start,stop,-.81,-.07);
  if(start===0){
    // Follow the back of the mouth, lace vomit between teeth and over the lip.
    f(bile[2],-6,2,-4,-2,2,-6,9,-4,14,1,7,5,2,8,-2,7);
    f(bile[4],-5,2,-2,-2,2,-5,9,-3,14,0,7,1,3,5,1,2,-2,3);
    m(-4,-3,['....ljjjl','..ljllv','.lllv']);
    m(-2,5,['.vlllv','.vlvvl','..lv.l','..lv','..ll','..vv']);
  }else m(start-5,centre(start)-4,['....vll','..vljjl','.vljlll','vlllllv','vvvlvvv','..vvv']);
  if(t<4){
    m(stop-2,centre(stop)-7,['llvv','ljjllv','llljllv','llljlllv','vlllllv','vlvvvv','vvvvv','vvvv','vvv','vv','v']);
    m(stop+6,centre(stop)+3,['.llv','ljllv','vllv','.vv']);
    m(stop+11,centre(stop)-3,['.ll','lvv']);
  }
  for(let x=start;x<stop;x+=7){
    const w=Math.min(7,stop-x),y=centre(x+w/2),r=radius(x+w/2);
    boxes.push([mx+x,my+y-r+1,w,Math.min(-my-y+r-1,2*r-2)]);
  }
  for(let i=0;i<7;i++){
    const x=(t*10+i*17)%119;
    if(x<start||x+8>=stop)continue;
    layer(bile[5],x,Math.min(stop,x+10),-.7,-.48,-1);
    layer(bile[2],x+1,Math.min(stop,x+14),.13,.46);
    m(x+2,centre(x+2)-radius(x+2)-2,i%2?['..ljl','lljllv','lvv']:['..vl','vljll','llvv']);
    const s=i%2?1:-1;
    m(x-1,centre(x)+s*(11+(i%3)*3),i%3?['.ll','lllv','.vv']:['.tt','rRrt','wtt']);
  }
  if(stop===full){
    // The backwash, vertical run and forward spray crest on different drawings.
    const y=-my-1, j=t-4;
    const back=[11,18,21,17,11,14,19,13,9][j], lift=[13,22,24,19,15,18,22,16,10][j];
    const fan=[9,12,18,20,14,10,17,18,11][j];
    f(bile[2],full-15,y,full-10,y-5,full-19,y-back,full-9,y-back+5,full-2,y-7,full+4,y-lift+7,full+9,y-lift,full+10,y-7,full+20,y-fan,full+17,y-fan+6,full+11,y-5,full+23,y-2,full+27,y);
    f(bile[4],full-14,y,full-6,y-4,full-10,y-back+6,full-1,y-6,full+7,y-lift+5,full+6,y-5,full+15,y-fan+5,full+9,y-4,full+17,y-1);
    l(bile[5],full-6,y-2,full-1,y-3,full+5,y-3);l(bile[3],full+16,y-1,full+29,y-1);
    m(full+11+(j%5)*4,y-[15,24,29,25,17,20,25,21,11][j],['.lv','ljlv','vllv','.vv']);
    m(full-19-t%4,y-back-5,['ll','lv']);boxes.push([mx+full-10,-12,23,11]);
  }
}
// Spent fluid flattens and breaks up. The last jet lands at x=139.
function runoff(S,i){
  const {fill:f,line:l,stamp:m}=S.xy([139,-1]);
  const w=[22,25,20,12][i], h=[8,5,3,2][i];
  f(bile[1],-w,0,-w+5,-2,-8,-3,-11,-h,0,-3,6,-h+1,13,-2,w,-1,w,1,-w,1);
  l(bile[3],-w+4,0,-7,-1,1,-h+2,6,-1,w-4,0);
  l(bile[4],-6,-1,1,-1,4,0);
  if(i<2){
    m(23+i*4,-10+i*6,['.ll','ljlv','vvv']);
    m(-16-i*4,-7+i*3,['.lv','llv']);
  }
}
function rake(S,g,p,boxes){
  const {fill:f,line:l}=S.xy([0,0]),r=PHOBOS.smear;
  const [x,y]=g.far.wrist;
  if(p.glint){
    const [u,v]=p.extend?[x+17,y+3]:P(g.skull,19,20);
    l(HERO.gold[4],u-5,v,u+5,v);l(HERO.gold[4],u,v-5,u,v+5);
    f(HERO.gold[4],u-2,v,u,v-3,u+3,v,u,v+3);
  }
  if(!p.cut)return;
  const [sx,sy,cx,cy]=[[0,0],[55,-113,98,-94],[84,-87,107,-66],[98,-51,95,-21],[82,-31,72,-6]][p.cut];
  const u=x+(p.extend?20:6),v=y+(p.extend?5:9);
  for(let i=0;i<3;i++){
    const a=u-i*3,b=v-i*4,dx=sx-i*5,outer=[],inner=[];
    for(let j=0;j<=10;j++){
      const t=j/10,k=1-t;
      const X=R(dx*k*k+2*t*k*(cx-i*5)+a*t*t),Y=R(sy*k*k+2*t*k*(cy-i*5)+b*t*t);
      const w=R(3*Math.sin(Math.PI*t));
      outer.push(X,Y);inner.unshift(X-(p.cut<3?w:R(w*.5)),Y-(p.cut>=3?w:0));
    }
    f(i===0?r[2]:blood[3],...outer,...inner);
    l(i===0?r[3]:blood[4],...outer);
  }
  boxes.push([x-(p.extend?1:6),y-3,p.extend?23:15,15]);
  if(p.cut===3)boxes.push([x+5,y-9,16,10]);
  if(p.cut===4)boxes.push([x+5,y+1,21,11]);
  if(p.cut===2)boxes.push([u-11,y-13,13,13]);
}
function spill(S,g,p,ground=false){
  const {fill:f,line:l,stamp:m}=S.xy([0,0]),t=p.spill;
  if(ground){
    const d=Math.min(64,(t-4)*9);
    f(blood[1],-d,-1,-d+6,-4,-d+15,-4,3,-11,30,-7,d+12,-6,d+29,-2,d+31,0,-d,0);
    l(blood[3],-d+4,-2,-d+19,-3,17,-3,d+14,-3);
    l(blood[4],d+4,-3,d+12,-3);
  }
  if(ground)return;
  if(t>=0&&t<10){
    const [x,y]=g.gut;
    for(let i=0;i<8;i++){
      const a=x+9+(i-2)*t*2,b=y+4-(i%4+2)*t+R(.74*t*t);
      f(blood[2],a-4,b-3,a+2,b-2,a+4,b+2,a+1,b+5,a-4,b+1);
      l(blood[4],a-3,b-2,a,b-1,a+2,b+1);
      if(t<5)l(blood[3],x+9,y+4,a,b,a+2,b-2);
    }
  }
  if(t>=7){
    m(-9,-12,coil);m(7,-10,coil);
    if(t>9)m(26,-9,coil);
  }
}
export function paint(p){
  const img=new Img(320,164),S=studio(img),g=solve(p),boxes=[];
  if(p.spill>=5)spill(S,g,p,true);
  gate(S,g.gate,p.drop);
  if(!p.cut)arm(S,g.far,true,p);
  leg(S,g.right,true);leg(S,g.left,false);
  trunk(S,g,p);
  if(p.cut)arm(S,g.far,true,p);
  arm(S,g.near,false,p);head(S,g,p);
  if(p.jet)jet(S,g,p.jet,boxes);
  if(p.drain!=null)runoff(S,p.drain);
  rake(S,g,p,boxes);
  if(p.spill>=0)spill(S,g,p);
  img.d.fill(0,origin[1]*img.w);
  img.outline(INK,{only:(x,y)=>y<origin[1]});
  if(img.bounds().x<=0||img.bounds().y<=0||img.bounds().x+img.bounds().w>=img.w)throw Error('Glutton out of frame');
  return {img,ox:origin[0],oy:origin[1],boxes,g};
}
export const clips={
 idle:[idle,7,true],walk:[walk,4,true],
 spit:[[...swallow,...gush,...recovery],[5,4,4,4,4,6,2,...gush.map(()=>3),4,5,5,5,5]],
 swipe:[swipe,[5,4,4,4,5,2,3,3,5,5,5,5]],hurt:[hurt,[2,3,3,4]],death:[death,[3,3,4,4,3,3,3,3,4,4,4,3,2,4,6,16]],
 jump:[[walk[1],walk[10],walk[13]],4],land:[[walk[1],walk[2],idle[0]],[3,3,3]]
};
export function bake(){
  const atlas=new Atlas(1024),kind={_polish:false},seen=new Map();
  for(const [name,[poses,dur,loop=false]] of Object.entries(clips)){
    const clip=kind[name]={frames:[],dur,loop};
    poses.forEach((p,i)=>{
      const {img,ox,oy,boxes,g}=paint(p),key=seen.get(p)||name+'_'+i;
      if(!seen.has(p)){atlas.add(key,img,{ox,oy});seen.set(p,key);}
      clip.frames.push(key);
      if(name==='spit'||name==='swipe'){
        const shift=R((g.chest[0]+g.gut[0])/2)-3;
        (clip.body??=[]).push([shift,-g.skull[1]-1]);
      }
      if(boxes.length){
        (clip.strikes??={})[i]=boxes;
        if(name==='swipe'&&clip.hit==null){clip.hit=i;clip.box=boxes[0];}
      }
      if(p.glint){clip.tell=i;clip.tip=name==='spit'?[29,-98,4,4]:[48,-107,5,4];}
    });
    if(name==='walk'){
      clip.adv=poses.map(()=>2);
      clip.contact={0:poses[0].ff[0]-3,8:poses[8].fn[0]-3};
    }
  }
  return {atlas,meta:{kinds:{sumpglutton:kind}}};
}

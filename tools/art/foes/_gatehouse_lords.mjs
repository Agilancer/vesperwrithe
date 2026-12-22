// The three knight lords of the Phobos line: what makes each his own man (identity pass, 19 December).
// _gatehouse.mjs stands every guard up on the shared rig; for a kind listed in LORDS it calls these at its  // KIND:
// places instead of (or over) the shared drawing. Nothing here moves a hand, a blade or a blow's box.
//   dress(G)      extra letters for the kind's palette
//   mantle(G)     the cloak, first thing on the canvas (behind the whole man)
//   breast(G)     over the shared cuirass: the front of the breast, the fauld's lips
//   crown(G,..)   what rides the crown behind the helm (horns)
//   weapon(G,..)  the whole weapon; true when it drew it
//   finish(G)     the pauldron and what lies over it (the shared pauldron is taken off first)
//   poses(A,..)   the kind's own touches to its clips (never a frame count, a hold, an event or a striking frame)
// Letters as in _harness.mjs: 0..6 the kind's metal, a..f its cloth, g..j brass, m..o leather, k ink, * the slit.
import {gheads as heads,garms as arms,plate} from './_harness.mjs';
import {INK,PHOBOS as P} from '../palette.mjs';
import {ENV} from './_garrison.mjs';
const gold=ENV.gold,red=P.blood,steel=P.plate,r=Math.round;
const pt=(a,x,y)=>[a[0]+x,a[1]+y];

// ---- helms (the shared rig stamps heads[type]; these three types are worn by the lords alone)
// knight-captain: a crowned armet, three fleurons and a blood stone on the circlet, a gilt comb, breaths in the visor
heads.greatsword=[
 '......j','..j..hjh..j','..ih.ijh.hi','..hiihjfjhih','..ghhgiehhgg','..3566h54332','.34565h44322','.34554h33221',
 '.23443h32211','1344hiiihhhgg','12332kkkk**k','12343h323541','12233hk2k343','.1223h212232','.1122g111221','..111g11111'];
// black knight: a hounskull under a bladed comb; the slit burns, the crown and the snout take the cold light
heads.greataxe=[
 '......56','.....4562','....356321','...3563221','..35632211','.356322111','.463222111','25322211111',
 '3322211kkkkk','2322kkuvwvu','1222211kkk343','11223211123542','.1122321112332','.111222111222','..1112221112','....1111111'];
// skull knight: a death's head turned three-quarters down his facing, scowling down his facing: a domed cranium with a temple shadow, a heavy
// brow that falls to the nose over a deep socket (a cold point set far back in it), the far socket a sliver, the nose a sunken notch, a sharp
// cheekbone over a hollow, clenched teeth on the upper jaw and a bevor of bone plate under them
heads.bone=[
 '....345554','..34556655443','.3455655544332','23455444333322','23444555443332','23432455554455','1232kkk4555kk4','123kkkkkk54kk3',
 '123k*kkkk43k32','1234kkkk3kk32','113455543k43','.1112234444432','.11122k5k5k5k5','..1122k4k4k4k4','..112333444432','...1122333322'];
// skull knight's shield: a black kite, a lit bone rim, the death's head large on it with the same grave-light
// (turned three-quarters to the man he faces, held out before him: the face to three fifths of its width, the bone rim's
// thickness down the edge he holds it by)
arms.bone=[
 '...4554..','.45222234','352222224','352454213','354555413','355k5k413','355k5*413','3545k5413','352434213','352222213',
 '342222213','342222212','342222212','.42222212','.3422221.','..422221.','..342221.','...42221.','...34221','....4221',
 '....3421','.....421','.....32'];

// ---- the cloak. Rows fall from the shoulder seam; folds radiate from it, each lit on its upper-left flank; the part
// behind the body shows the lining. The hem trails the wind a beat late (the quartic term) and may be gilt or torn.
function cape(G,o){
 const {L,sh,wind,oy,flat}=G;
 if(flat)return;
 const F=o.folds,span=o.span,deep=o.scallop||0;
 for(let j=0;j<span+deep;j++){
  const y=r(sh[1])+j-1; if(y>=oy-1)break;
  const t=j/span,flap=r((wind+4)*t*t)+r(wind*.35*t*t*t*t);
  const xl=r(sh[0]-4-o.flare*Math.pow(t,1.15))-flap,xr=r(sh[0]+18-(o.tuck||5)*t)-r(flap*.3),w=xr-xl;
  for(let x=xl;x<=xr;x++){
   const u=(x-xl)/w;let k=0;while(k<F.length-2&&u>=F[k+1])k++;
   const v=(u-F[k])/(F[k+1]-F[k]);
   const torn=o.hem?o.hem[Math.min(o.hem.length-1,Math.floor(u*o.hem.length))]:0;
   const end=span-torn+r(Math.sin(v*Math.PI)*deep);
   if(j>=end)continue;
   if(o.holes&&o.holes.some(([hu,ht,hw,hh])=>u>=hu&&u<hu+hw&&t>=ht&&t<ht+hh))continue;
   let c;
   if(x>sh[0]+9+t*2)c=o.lin[v<.3?2:v<.7?1:0];
   else{let i=v<.13?3:v<.5?2:v<.84?1:0;if(t<.09&&v<.5)i++;if(t>.84&&i>0&&v>.5)i--;c=o.out[i];}
   if(o.trim&&j>=end-2)c=o.trim[j>=end-1?0:v<.5?2:1];
   L.px(x,y,c);
  }
 }
}
// the fallen cloak: it settles over the back of the man on the ground (the shared block draws the body's own)
const strip=(G,rows,map)=>G.fit(rows,pt(G.neck,4,1),pt(G.hip,4,0),map);
const cast=(G,rows,x,y)=>{if(!G.flat)G.stamp(rows,G.sh,x,y+1,G.dim);G.stamp(rows,G.sh,x,y);};
const glintOf=G=>{if(G.p.glint)G.stamp(plate.glint,G.edge(G.reach-3),-3,-3,{5:steel[5],6:steel[6]});};
// a two-handed lord struck: the weapon is beaten down across him, not thrown up like a wind-up
const beaten=(A,ready,w0,w1)=>{const h=A.hurt.frames;h[0].p={...h[0].p,w:ready+w0,h:5,v:2};h[1].p={...h[1].p,w:ready+w1};};

// =============================================================== the knight-captain: Velscour's blood and gilt
const captain={
 dress(G){},
 mantle(G){cape(G,{span:49,flare:16,front:2,scallop:2,folds:[0,.17,.36,.56,.78,1],out:[red[1],red[2],red[3],red[4],red[5]],lin:[red[0],red[1],red[2]],
  trim:[gold[2],gold[3],gold[4]]});},
 breast(G){
  if(G.flat)return;
  // gilt lips on the fauld's lames, then the front of the breast: a gilt medial ridge, a gilt neck and waist
  G.stamp(['.2334443321','13455443322','.ghhiihhggg','.2344433221','13444433221','.ghhiihhgg','..1111111'],G.hip,-6,1,G.pal,-G.wind*.2);
  strip(G,['hiiihgg','543i322','443h322','433i223','433h214','332i214','332h213','322i213','221h112','221g112','211g112','111g122',
   'hhhgggg','3322211','hhggggg','1111111','3322211','hhggggg']);
 },
 crown(G,at,h){},
 weapon(G,blade){
  // a two-hander: wheel pommel, a long grip, quillons that turn to the point round a blood stone, a fullered blade
  blade(['.ghg.','ghjhg','.ihi.','.mom.','.nom.','.mom.','.nom.','.mom.','.hih.'],-11,6);
  blade(['.....ghiihg','ghhiiijefjiiihhg','hiihhhijjihhhiih','ig....hiih....gi','g.....g..g.....g'],3,9,{...G.bright,e:red[3],f:red[5]});
  blade(['...6','...66','..456','..4566','.34566','.345266','3452566','3452566','3452566','3452566','3452566','3452566','3452566',
   '3452566','3452566','345h566','34hih66','345h566','3455566'],G.reach,8);
  return true;
 },
 finish(G){
  // a gilt-edged pauldron of two lames with a rondel; the mantle is pinned at the collar by a gilt clasp and its stone
  cast(G,['.....hiijih','...hi5666543h','..i56665544332h','.h5665544332221g','.i565544332211hg','h5654433hih2211g','i554433hijih211g',
   'h54433221hih111g','ghhiiihhhggg11g','.2344443322211','.1233333222111','..ghhiihhgggg','..12333222111','...111111111'],-8,-5);
  if(!G.flat)G.stamp(['.hih','hjfih','iefeh','hieig','.ghg'],G.neck,3,-1,{...G.pal,e:red[3],f:red[5]});
  glintOf(G);
 },
 poses(A,pose,ready){beaten(A,ready,22,34);}
};

// =============================================================== the black knight: blacked iron, embers, cold light
const sym=(rows,mid)=>rows.map((l,i)=>l+mid[i]+[...l].reverse().join(''));
const bit=['.............1','..5..........2','..65........12','.665.......122','.6654.....1222','66543....12232','665432..122322',
 '6654322.223221','66543222232211','6654332223ghhg','665433222ghiih','665433222hijji','665433222ghiih','6654332223ghhg','66543222232211',
 '6654322.223221','665432..122322','66543....12232','.6654.....1222','.665.......122','..65........12','..5..........2','.............1',
 '..............','..............','..............'];
const axe=sym(bit,'3333333333jjj3333333333456');
const black={
 dress(G){Object.assign(G.pal,{x:red[2],y:red[3],z:red[5]});},
 // a heavy black mantle lined in blood, its hem torn to ribbons
 mantle(G){cape(G,{span:48,flare:16,front:2,folds:[0,.2,.37,.6,.8,1],out:[P.black[1],P.black[2],P.black[3],P.black[4],P.black[5]],
  lin:[red[0],red[1],red[2]],hem:[1,0,3,8,2,0,1,5,11,4,1,0,2,7,3,0,1,4,9,2,0,2,6,1,0,3]});},
 breast(G){
  if(G.flat)return;
  // the front of the breast: a cold medial ridge and a blood sigil let into the iron
  strip(G,['3454321','2463211','2363211','136yy11','13yzzy1','1yzzyyx','13yzyx1','125yx11','1252111','1142111','1142112','1131112',
   '1111111','2332211','1222111','1111111','2343211','1222111']);
 },
 crown(G,at,h){
  // bull's horns of blacked iron, the upper flank of each catching the cold light
  G.stamp(['5......................4','55....................44','355..................443','2355................4432','23555..............44432',
   '.23555............444321','.1235555........4444321','..12335555....44443211','...1122333....3322211'],at,-12,-h-5);
 },
 weapon(G,blade){
  const iron={...G.bright};for(let i=0;i<4;i++)iron[i]=G.metal[i];
  blade(['.56','2452','mnom','mnmm','1331','mnom','mnmm','mnom','mnmm','1331','mnom','mnom','gihg','2442'],-17,G.reach-4);
  blade(axe,G.reach-22,G.reach+4,iron);
  return true;
 },
 finish(G){
  // a heavier pauldron than any man's: three lames under a spike, cold on every upper edge
  cast(G,['......5','.....462','....35621','...3456532211','..356543322211','.35643322221111','.46433222211111','3543322221111121',
   '353322211111221','243222111112221','.3455554433221','.1222222221111','..34444332211','..12222221111','...111111111'],-9,-8);
  glintOf(G);
 },
 poses(A,pose,ready){beaten(A,ready,20,34);}
};

// =============================================================== the skull knight: white plate wrought as bone
// a horn swept back off the temple: tapered, the upper flank lit, the under side dark
const HORN=['5','54','453','.4532','.34553','..2345543','...23455543','.....2344554','.......23344','.........223'];
const skull={
 dress(G){Object.assign(G.pal,{'*':P.frost[5],x:P.frost[3]});},
 // a grave shroud on the corpse: grey, moth-eaten, torn short
 mantle(G){cape(G,{span:44,flare:14,front:1,folds:[0,.22,.4,.61,.8,1],out:[P.grey[1],P.grey[2],P.grey[3],P.grey[4],P.grey[5]],
  lin:[P.grey[0],P.grey[1],P.grey[2]],hem:[0,2,6,1,0,3,9,4,0,1,5,2,0,7,3,1,0,4,10,2,0,1,6,3,0,2],
  holes:[[.12,.62,.07,.09],[.47,.74,.06,.08],[.3,.45,.05,.06]]});},
 breast(G){
  if(G.flat)return;
  // ribs across the breast, a breastbone of knuckled bone down the front
  G.fit(['....2344432','...234555432','..2345665432','.2345565443322','.1233443322212','11111111111112','123455544332212','112334433221112',
   '.1111111111112','.1234554332112','.1123443221123','..11111111112','..11111111111','..233443322211','..122332221111','..111111111111',
   '..234443322211','..122332221111'],G.neck,G.hip);
  strip(G,['3454322','2k55k21','2345321','33k54k1','2245311','11k45k2','3345312','22k54k2','1145312','33k43k2','2234213','11k32k2',
   '1111111','3322211','2221111','1111111','3322211','2221111']);
 },
 crown(G,at,h){
  // the far horn, behind the skull; the near one is rooted on the temple in finish()
  G.at=at;G.h=h;
  G.stamp(HORN,at,-7,-h-4,G.far);
 },
 weapon(G,blade){
  // an old broadsword out of the ossuary: a knuckle-bone for a guard, a notched edge
  blade(['.454.','45k54','.343.','.mom.','.nom.','.mom.','.343.'],-8,6,G.pal);
  blade(['45........54','455544445554','344333333443','43........34'],4,8,G.pal);
  blade(['..6','..56','.3456','23456','23456','2345','23456','23456','23456','23456','2345','23456','23456','23456','23456'],G.reach,7);
  return true;
 },
 finish(G){
  // a pauldron like a shoulder blade, a ridge of vertebrae along its crest, ribs let into the lame under it
  cast(G,['....34554','..3455k55443','.3455545k54332','345554444k43321','3455443333322211','2443333222221121','2333222211112231',
   '122211112234432','.11123444433221','.1234k43k32k21','.112333222111','..1111111111'],-8,-5);
  if(G.at)G.stamp(HORN,G.at,-12,-G.h-4);
  glintOf(G);
 },
 poses(A,pose,ready){}
};
export const LORDS={knightcaptain:captain,blackknight:black,skullknight:skull};

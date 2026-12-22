import {remake,sequence,packArmour} from './_recast.mjs';
import {restlessHits,restlessReach} from './_recast_restless.mjs';
import {wardenBox} from './_recast_wardens.mjs';
import {garrisonBox,garrisonZ} from './_recast_garrison.mjs';
import {marshHits} from './_recast_marsh.mjs';
import {pitHits,pitReach} from './_recast_pit.mjs';
import {skyHits,skyReach} from './_recast_sky.mjs';
import {KNIGHTS} from './panoply/registry.mjs';
// Extra fighting styles are opt-in. Garments and equipment are authored in
// logical pixels on the native rigs. A separate lazy pack holds the new poses.
import {Atlas,Img} from '../px.mjs';
import {INK,PHOBOS as P, ENV, HERO} from '../palette.mjs';
import {suit} from './_harness.mjs';
const trims={
  garnet:P.blood, moss:ENV.grass, blue:P.royal, ivory:P.bone, ash:P.grey,
  brass:ENV.gold, violet:HERO.scarf, teal:HERO.coat, ember:ENV.flame, night:P.black
};
const gear={
  crest:['.........defed','......cdeffdedc','....cdeedcbabccd','...ddcbba....bcch','..cdba........bh','ccba','ba'],
  fins:['.......i','..h...hi','..hi.hig','..hihihg','.ghhhgg','..ggg'],
  links:['....4...4','.ghhgighg','hg..gh..g','g...hg..h','hg.g..hg','..h....g'],
  fur:['..h..4..5','..44555445','.4556544344','354543433233','233232221112','12.12.11.1'],
  epaulet:['.....ijh','...ihhghg','..hghhgggg','ghihggihg','hghgghghg','g.g.h.g.g','....g'],
  scale:['....34453','..34565432','.345433221','24321134321','1113443321','1344322111','132112332','..13221'],
  cloth:['...cdeedc','..deedcbba','.cddcbaabb','cdcbaabbba','cbaabccba','baaccba','acbba','ba'],
  brooch:['...i','..igi','.ighgi','hidgeih','.hgggh','..hgh','...g'],
  belt:['..nnnmmnnn','onmmghiihmmo','nnnnghjihnmn','mmmnnngggmm','..mmonm','...mnm'],
  chain:['.h...h','g.g.g.g','.g.g.g','..h.h','...g','...h'],
  cuff:['..4554','.34332','233221','1hihg','1121'],
  sash:['.abbccdccbb','bcdeeddccbab','abcdcbbbaabc','..bbaaabcc','...bccbba','..ccbba','..bbaa','..aa'],
  rag:['...cdc','..cdedcc','.cddccbaa','.cbbabcb','cbba.bcba','cba..ba.a','ba...a','a'],
  rune:['...i','..heh','ihgfghi','..heh','...i'],
  spine:['...54','..5521','.45321','3422133','212332','13221','2211'],
  braid:['..hi','ghihg','.hih','..hg','..hi','...hg','..hih','..gh','.ghg','..g'],
  hood:['....cded','..cdeedcc','.cddcaabbb','cdccbaa','dcba','cba','bba','ba','ab','a']
};
const rosters={};
function group(style,spec){
 for(const row of spec.trim().split(/\s*\n\s*/)){
  const [id,color,motif,cut,source,...moves]=row.split(/ +/);
  rosters[id]={style,color,motif,cut:Number(cut),source,moves};
 }
}
group('plate',`
axeknight garnet crest 22 throwLo hook split hatchet
shieldknight blue links 17 bash ram sweep rise
halberdier moss fins 25 thrust pin reap hook
greatknight violet crest 39 cleave split quake rise
lancer garnet braid 27 run pin ram lift
flailknight night links 21 lash hook wheel quake
crossbowman ash fur 15 aim1 stock bolt volley
hollowchamp garnet fins 36 lunge rise pin wheel
executioner night scale 28 chop reap split quake
bannerknight garnet epaulet 28 jab pin rally reap
bellwarden brass links 32 toll toll quake ram
squire blue cloth 12 stab nick rise stock
hammerknight moss fins 24 pound quake lift ram
javelineer moss braid 19 poke pin hook javelin
`);
export function register(atlas,F,pose,render,mode='plate'){
 const it=atlas.items.at(-1);
 if(it)it.rig={g:F.g,p:pose,render,mode,sim:F.simOf,tip:F.tipAt};
}
const add=(a,x,y)=>[a[0]+x,a[1]+y];
const r=Math.round;
function colors(o){
 const c=trims[o.color],m=o.style==='bone'?P.bone:P.plate;
 const ink={k:INK};
 for(const [s,p] of [['0123456',m],['abcdef',c],['ghij',ENV.gold.slice(1)],['mno',P.leather.slice(1)]])
  [...s].forEach((v,i)=>ink[v]=p[Math.min(i,p.length-1)]);
 return ink;
}
function stamp(L,q,rows,pal,dx,dy,lag=0){
 const x=r(q[0])+dx,y=r(q[1])+dy;
 rows.forEach((row,j)=>{
  const drift=r(lag*(j/rows.length)**2);
  for(let i=0;i<row.length;i++)if(pal[row[i]])L.px(x+i+drift,y+j,pal[row[i]]);
 });
}
function dress(it,o,act,phase){
 const {img,ox,oy}=it,g=it.rig?.g;
 const a=g?.hip||g?.H,n=g?.neck||g?.N;
 if(!a||!n||!img.bounds()||!Number.isFinite(n[0])||(n[1]>a[1]-4&&o.cut!==6))return it;
 const X=92,Y=142,L=new Img(254,202),layer=new Img(254,202),pal=colors(o);
 const at=q=>add(q,X,Y),neck=at(n),hip=at(a),sh=at(g.shN||g.armN?.sh||add(n,-2,3));
 const heavy=o.style==='plate'||o.style==='warden',drift=r(Math.sin(phase)*2+(act?4:0));
 const cloth=o.cut,fall=Math.min(cloth,r(Y-neck[1])-1);
 // Contoured hems and curved fold ridges, pinned at the rear shoulder.
 for(let j=0;j<fall;j++){
  const t=j/cloth,x=r(neck[0]-5-t*(cloth*.34)-drift*t*t);
  const rows=['...cdedccbb','..cdeedccbba','.cdeedccbbbab','cdecdcbabcbaa','cddccbaabccbaa','cdccbbaacdcbbba','dccbbaa.bcccbba','ccbbaaa.bccbba','bcba.a..bcbba','bba.....abba','aa......aba'];
  let row=rows[Math.min(10,Math.floor(t*11))];
  if(t>.76&&t<.82&&heavy)row='hiihg...ghihg';
  stamp(layer,[x,r(neck[1])+j],[row],pal,0,0);
 }
 const draw=(q,v,x,y,s=0)=>stamp(layer,q,gear[v]||suit[v],pal,x,y,s);
 if(o.motif==='crest')draw(neck,'crest',-15,-17,-drift);
 if(o.motif==='fins'&&o.style!=='marsh'&&o.style!=='rime'&&o.style!=='infernal')draw(neck,'fins',-7,-16);
 if(o.motif==='braid')draw(neck,'braid',-9,-8,-drift);
 L.blit(layer,0,0);layer.d.fill(0);L.blit(img,X-ox,Y-oy);
 if(heavy||o.style==='warden'){
  draw(hip,'tasset',-9,0,-drift*.3);
  if(g.legN?.knee)draw(at(g.legN.knee),'knee',-4,-3);
  draw(hip,'belt',-6,-2);
  draw(sh,o.cut>=26?'wing':o.cut>=18?'shell':'scale',-8,-5);
  draw(sh,'sash',-7,-3);
  if(g.armN?.el)draw(at(g.armN.el),'cuff',-3,-2);
 }else{
  if(o.style==='robe'){
   // Votive stole with a double border, embroidered in the school's colors.
   const p=add(neck,1,4),tassels=o.cut>26;
   const body=['hiihcb','ghigab','ghigab','gcdcab','gcddab','gbcbab','gabcab','gbcdab','gcdcaa','gdbbaa','gbcbab','gabbaa'];
   stamp(layer,p,body,pal,0,0,r((hip[0]-neck[0])*.6));
   const edge=tassels?['ghigg','gcdcba','gcedba','gbcdba','gbccba','gaba.a','ghihg','hgghg','g..g','...h']:['hihi','ghhg','ggg','..g'];
   stamp(layer,hip,edge,pal,1,0,-drift);
   draw(sh,'epaulet',-6,-4);
   if(o.motif==='hood')draw(neck,'hood',-8,-12);
   if(o.motif==='rune'||o.motif==='fins')draw(neck,'rune',-2,-18);
  }else if(o.style==='leather'){
   const side=add(hip,-6,0),leather={...pal,2:P.leather[2],3:P.leather[3],4:P.leather[4],5:P.leather[5]};
   stamp(layer,side,['.hihmnnoonm','ghgmmmmmnn','mnoom..nom','mmnnm..mm','mohom','mmnm'],pal,-1,-1);
   if(g.armN?.el||g.aN?.el)stamp(layer,at((g.armN||g.aN).el),gear.cuff,leather,-2,-2);
   stamp(layer,sh,o.cut>=16?suit.guard:gear.scale,leather,-7,-4);
   if(o.cut>=16)draw(hip,'scale',-8,1,-drift*.4);
   if(o.motif==='hood')draw(neck,'hood',-7,-12,-drift*.3);
   draw(neck,'sash',-6,-1,-drift*.4);
  }else if(o.style==='court'){
   const frill=['...654..54','..654546545','.5454345432','4343234321','32.2121','2'];
   stamp(layer,neck,frill,{...pal,5:P.bone[5],4:P.bone[4],3:P.bone[3]},-6,-2);
   draw(hip,'sash',-6,-2,-drift);
   if(o.motif==='brooch'||o.motif==='braid'){
    stamp(layer,hip,['.cde..cdc','cdeehhdec','cdbbihccb','abbaaabb','..ba..ab','..ab..ab','..b....a'],pal,-8,-3,-drift);
   }else if(o.cut>=20)draw(sh,'epaulet',-5,-2);
   if(g.armN?.el)draw(at(g.armN.el),'cuff',-3,-1);
  }else if(o.style==='bone'){
   // Split, overlapping bone lamellae. Leave the centre open on the crawlers.
   stamp(layer,sh,['....6554','..6554321','.654321121','5432165432','321654322','..543211','..32154','....43'],pal,-7,-4);
   if(o.cut>=17){
    draw(hip,'rag',-5,-2,-drift);
    draw(hip,'links',-6,-3);
    draw(sh,'chain',-2,1);
   }
   if(o.motif==='hood')draw(neck,'hood',-8,-11);
  }else if(o.style==='veil'){
   stamp(layer,sh,['....edcd','..edcbbed','.edbbababa','edba..bab','cba..cb.a','ca..cb..a','ba..b...','a...b','....a'],pal,-8,-2,-drift);
   draw(neck,'chain',-2,2);
   if(o.cut>19)draw(hip,'rag',-5,-1,-drift);
   if(o.motif==='hood')draw(neck,'hood',-8,-12);
  }else if(o.style==='marsh'){
   // Webbed shoulder fin with overlapping, irregular rows of scales.
   const ray=['.f.....e','.ef..eed..e','..eddefc.ed','..dededcde','.cdcccbdda','cdcbcbbba','babcbaa','..bba'];
   const hide=['..edc..edc','.dccbadccba','cbbacdbbaa','..adcbbacd','..cbabdcba','...a..abb'];
   if(o.motif==='fins'||o.motif==='spine')stamp(layer,sh,ray,pal,-9,-8,-drift*.4);
   else if(o.motif==='rag'||o.motif==='links')draw(sh,'spine',-6,-4);
   stamp(layer,hip,hide,pal,-6,-2,-drift*.25);
   if(o.cut>=14)draw(hip,'belt',-6,-3);
   if(g.armN?.el)draw(at(g.armN.el),'cuff',-2,-2);
  }else if(o.style==='infernal'){
   const horns=['6........5','55......54','.54....542','.453.4542','..4323431','..321211','...11'];
   if(o.cut>=16){
    stamp(layer,sh,horns,{...pal,5:P.bone[5],4:P.bone[4],3:P.bone[3]},-8,-8);
    draw(hip,'links',-5,-1);
    if(g.armN?.el)draw(at(g.armN.el),'spine',-5,-4);
   }else stamp(layer,hip,['.hiiihg','hgcdehg','g.beb.g','..ba'],pal,-3,-1);
  }else if(o.style==='forge'){
   draw(sh,'shell',-8,-6);
   draw(hip,'belt',-6,-2);
   if(g.legN?.knee)draw(at(g.legN.knee),'knee',-4,-3);
   if(g.armN?.el)draw(at(g.armN.el),'scale',-6,-3);
   stamp(layer,neck,['...ihh','..higgh','..hgefg','..hgdeg','...hgg','...gh'],pal,-2,4);
  }else if(o.style==='rime'){
   const ice=['......6..5','...5.56.54','..45.5454','.45545342','445434323','34323212','2121'];
   stamp(layer,sh,ice,pal,-6,-6);
   if(o.cut>=20){
    draw(hip,'sash',-5,-1,-drift);
    draw(sh,'chain',-4,1);
    if(o.motif==='hood')draw(neck,'hood',-8,-11);
   }
  }else draw(hip,'belt',-5,-1);
  draw(sh,'cloth',-7,-4);
 }
 if(!['crest','braid','fins'].includes(o.motif))draw(sh,o.motif,-8,-5);
 if(o.cut>20&&o.style==='plate')draw(sh,'brooch',-5,-1);
 if(o.style==='warden'&&o.motif==='links')draw(sh,'chain',-5,2);
 if(o.style==='warden'&&o.motif==='fur')draw(sh,'spine',-7,2);
 layer.d.fill(0,Y*layer.w);
 L.blit(layer,0,0);L.outline(INK);
 if(oy>=img.h)L.d.fill(0,Y*L.w);
 const b=L.bounds();if(!b)return it;return {...it,img:L.crop(b.x,b.y,b.w,b.h),ox:X-b.x,oy:Y-b.y};
}
// Key the torso and supporting limbs around both grounded feet. Original
// weapon attachments, grip solutions and secondary bones stay on that rig.
function key(it,o,move,i){
 const rig=it.rig;if(!rig?.render)return it;
 if(!rig.p.hip){
  if(o.style==='rime'){
   const p={...rig.p,y:(rig.p.y||0)+[0,1,3,2,-1,-3,-1,0,0][i],lean:(rig.p.lean||0)+[0,-3,-9,-5,4,9,5,2,0][i]};
   const F=rig.render(p); return {img:F.img,ox:F.ox,oy:F.oy,rig:{...rig,g:F.g,p}};
  }
  if(o.style!=='veil'&&o.style!=='infernal')return it;
  if(o.style==='infernal'){
   const p={...rig.p,x:(rig.p.x||0)+[0,-2,-4,-2,2,6,4,2,0][i],wa:(rig.p.wa||0)+[0,-8,-26,-10,8,26,10,4,0][i]};
   const F=rig.render(p);return {img:F.img,ox:F.ox,oy:F.oy,rig:{...rig,g:F.g,p}};
  }
  const p={...rig.p,lean:(rig.p.lean||0)+[0,-1,-3,-2,2,4,2,1,0][i],flap:i*.8};
  const F=rig.render(p);return {img:F.img,ox:F.ox,oy:F.oy,rig:{...rig,g:F.g,p}};
 }
 const p={...rig.p}, ph=rig.mode==='city';
 const low=/reap|sweep|quake|hook|nick/.test(move),up=/rise|lift|wheel/.test(move);
 const cast=/bolt|volley|javelin|hatchet|toll|rally|spell|flare|shard|curse|spike|dart|cinder|gale|breath|sting/.test(move);
 const shift=[0,-1,-3,-2,2,4,3,1,0][i],sink=[0,2,low?6:up?7:3,4,low?6:2,up?-1:4,3,2,0][i];
 const high=move==='nova'||move==='backhand',lowCast=move==='chime'||move==='thorn';
 const tilt=high?[0,-10,-24,-12,4,11,8,3,0][i]:lowCast?[0,2,6,2,12,22,17,6,0][i]:[0,-5,-13,-5,10,16,10,5,0][i];
 p.hip=add(p.hip,shift,(ph||rig.mode==='wing'?1:-1)*(o.cut===6?Math.min(2,sink):sink));
 p.lean=(p.lean||0)+tilt*(cast?.48:1);
 p.tw=(p.tw||0)+tilt*.06;
 if(p.w!==undefined){
  const swings=cast?[0,8,22,12,0,-4,-3,0,0]:low?[0,-8,-24,-16,-4,3,7,4,0]:up?[0,-16,-42,-24,-3,22,36,16,0]:[0,22,58,34,3,-14,-23,-11,0];
  p.w+=swings[i];
 }
 delete p.smear; delete p.streak; delete p.sm;
 const dx=[0,-2,-5,-2,4,5,2,0,0][i],dy=high?[0,4,11,8,5,2,-3,0,0][i]:lowCast?[0,-4,-8,-5,-3,-1,0,0,0][i]:[0,2,up?-4:5,2,low?-3:2,up?6:0,0,1,0][i];
 if(ph&&p.hn)p.hn=add(p.hn,dx,-dy);
 else if(p.anT)p.anT=add(p.anT,dx,dy-sink);
 else if(Array.isArray(p.an))p.an=add(p.an,dy*3,dx*3);
 const F=rig.render(p);
 return {img:F.img,ox:F.ox,oy:F.oy,rig:{...rig,g:F.g,p}};
}
const projectiles={
 bolt:['...........6','..34445555556','22233344555556','..23333333445','...........4'],
 volley:['..345556','3334455556','..22334','','.....345556','...234455556','.....22334'],
 hatchet:['.6...6','6565656','.544445','..4h44','..gh.54','.gh...5','hg'],
 javelin:['.............56','....344455555556','mnnnnoohi34445556','...........3445'],
 shard:['.......6','....45665','..4556654','24556544','..2344','...2'],
 dart:['...g....5','mhhi445556','...g....4'],
 flare:['....f','...efe','..edfdde','edfffedce','.deffedc','..eddec','....c'],
 curse:['...e...e','..edeeede','.ed..f..de','de..fff..ed','.ed..f..de','..edeeede','...e...e'],
 cinder:['.......f','...e.deed','..deefffec','deefffffed','..dceffed','...ceecd','.....c'],
};
// ZC: how much taller than a man the kind being drawn stands (a kind in the armiger's harness with a Z of its own,
// tools/art/foes/_armiger.mjs); every length this painter lays an effect off by, or looks for a weapon within, grows by it
let ZC=1;
function effect(o,move,i,L,X,Y,hand,tailored,pin){
 const pal=colors(o),t=i-4,zc=n=>r(n*ZC);
 const contact=ZC===1?o.contact?.[move]?.[t]:o.contact?.[move]?.[t]?.map(zc);
 const shot=projectiles[move],ground=/quake|spike|rally/.test(move),wave=/toll|spell|breath|gale|sting/.test(move);
 const fx=new Img(L.w,L.h);
 if((o.style==='robe'||o.style==='veil')&&i>0&&i<=4){
  const sigil=move==='curse'||move==='sting'?['...f...f','..edeeede','.ed..f..de','de..fff..ed','.ed..f..de','..edeeede','...e...e']:move==='spike'||move==='shard'?['...6','..565','.54f45','54fff45','.54f45','..565','...6']:['....f','..ddedd','.de...ed','.e..f..e','ff.fff.ff','.e..f..e','.de...ed','..ddedd','....f'];
  stamp(L,hand,sigil,pal,1,-5);
  if(i===2||i===3)stamp(L,hand,gear.rune,pal,4,-13);
 }
 if(i===2||i===3)stamp(fx,hand,['...5','...6','..565','4566654','..565','...6','...5'],pal,-3,-3);
 if(t>=0&&t<=2){
  if(move==='nova'){
   const star=['.......6','......565','..5..d565d..5','..d5de656ed5d','...deefffeed','..cdff666ffdc','456666666666654','..cdff666ffdc','...deefffeed','..d5de656ed5d','..5..d565d..5','......565','.......6'];
   const c=[X+20+19*t,Y-[45,36,22][t]];
   stamp(fx,c,star,pal,-7,-6);
   stamp(fx,c,['cdeef','..cdef','....cdeef','......cde'],pal,-13,-8);
  }else if(move==='chime'){
   // Outward-moving twin sound fronts with a widening opening.
   const edge=['fe','ffe','efed','cdefe','..defe','...deef','....def','....def','.....ef','.....ef'];
   const ring=edge.concat(edge.slice().reverse());
   stamp(fx,[X+19+18*t,Y-29],ring,pal,-5,-10);
   stamp(fx,[X+19+18*t,Y-29],['hih','.hiih','...hih','....hih',...ring,'....hih','...hih','.hiih','hih'],pal,3,-14);
  }else if(move==='thorn'){
   const sting=['..........e','.....ddeefff','cdeffffff66665','..ccdeefedc','.....deeb','....cb'];
   for(const side of [-1,1])stamp(fx,[X+15+20*t,Y-25+side*(3+3*t)],sting,pal,-1,-3);
  }else if(move==='backhand'){
   const arc=['.....23445','...23445665','.234455666','234456654','3445654','45554','454','34'];
   stamp(fx,[X+17+6*t,Y-41+6*t],arc,pal,0,0);
   stamp(fx,[X+17+6*t,Y-41+6*t],['..45','234','34'],pal,-4,4);
  }else if(shot){
   const q=pin?[X+pin[0]+pin[2]+3-Math.max(...shot.map(l=>l.length)),Y+pin[1]+(pin[3]>>1)]:[X+zc(23+t*21),Math.max(Y-zc(46),Math.min(Y-zc(14),hand[1]))+(move==='hatchet'?zc([-1,2,7][t]):0)];   // Iron Garrison: on its held box
   stamp(fx,q,shot,pal,-3,-3);
   stamp(fx,q,['...34455','123344','..22'],pal,-12,-2);
  }else if(ground){
   const height=pin?pin[3]:zc([10,24,18][t]);
   pal.f=ENV.gold[5];pal.e=ENV.gold[4];
   if(pin){pal.b=ENV.stone[3];pal.c=ENV.stone[4];pal.d=ENV.stone[5];pal.e=ENV.stone[6];pal.f=ENV.stone[7];}   // Iron Garrison: broken flags, not cloth
   for(let j=0;j<3;j++)for(let h=0;h<height-j*3;h++){
    const x=(pin?X+pin[0]+r(j*(pin[2]-8)/2.6):X+zc(10+t*16+j*8))+r(h*.33),y=Y-1-h;
    stamp(fx,[x,y],[h<4?'bcdeedcb':h>height-j*3-4?'ef':'bfedcb'],pal,0,0);
   }
  }else{
   const up=/rise|lift|wheel/.test(move),low=/reap|sweep|hook|nick/.test(move);
   const short=/stock|ram|nick|clout/.test(move);
   const thrust=/pin|ram|stock|clout|fang/.test(move);
   // Trace the distal edge in the striking lane. The arc must meet the
   // blade on compact weapons as well as on full-length polearms.
   let edge=X+zc(16),level=hand[1];
   if(contact){
    // Use the authored reach even when a curled finger or a loose bell
    // would otherwise become the outermost pixel on the striking arm.
    edge=X+contact[0]+contact[2]-(thrust?3:4);
    level=thrust?Y+contact[1]+8:Y-17;
   }else if(tailored&&!wave){
    for(let y=Y-zc(52);y<Y-6;y++)for(let x=edge;x<X+zc(78);x++)
     if(L.a(x,y)){edge=x;level=y;}
   }
   if(pin){edge=X+pin[0]+pin[2]-4;level=Y+pin[1]+(pin[3]>>1);}   // Iron Garrison: the arc goes where the held box is (_recast_garrison.mjs)
   const radius=tailored&&!wave?Math.max(thrust?11:14,edge-X-(thrust?11:3)):zc(short?22:wave?25+t*11:move==='split'?44:35);
   const cy=pin&&!wave?level:tailored&&!wave?Math.max(Y-zc(42),Math.min(Y-zc(12),level)):thrust?Math.min(Y-zc(10),Math.max(Y-zc(39),hand[1])):Y+zc(low?-18:up?-35:wave?-31:-32);
   const NS=pin||ZC>1?(thrust?150:100):60;   // (a bigger man's arc: sampled finely enough that it is a solid stroke)
   for(let n=0;n<NS;n++){
    const s=n/NS,a=thrust?0:tailored&&!wave?(up?-1:1)*((s-.52)*.81+(t-1)*.26):(up?-1:1)*((s-.5)*(wave?1.5:1.08)+(t-1)*.48);
    const x=X+zc(thrust?13:6)+r(thrust?s*radius:radius*Math.cos(a)),y=r(cy+(thrust?0:radius*Math.sin(a)));
    const line=wave?'cdefed':thrust?(s<.22?'3':s<.52?'45':s<.75?'456':s<.91?'56':'6'):s<.17?'245':s<.74?'234456':'3456';
    for(let z=0;z<line.length;z++)if(y<Y)fx.px(thrust?x:x-z,thrust?y+z-3:y,pal[line[z]]);
   }
   if(contact&&thrust){
    // The two upper fingers rake above the palm on the way out.
    stamp(fx,[edge-1,Y+contact[1]],['...56','..45','.34','34','3'],pal,-3,0);
   }
   if(move==='wheel'||move==='hook'||move==='split')stamp(fx,[X+radius,cy],['...5','..56','455665','..56','...5'],pal,-2,-2);
  }
 }
 const b=fx.bounds();
 // Include the visible weapon and fist on contact, excluding plume, trailing
 // cloth and boots. Spell and missile damage remains on the effect itself.
 if(!contact&&b&&t>=0&&!shot&&!ground&&!wave&&!['nova','chime','thorn'].includes(move)){
  const start=X+zc(12);
  let right=b.x+b.w,top=b.y,bottom=b.y+b.h;
  for(let y=Math.max(Y-zc(58),b.y-5);y<Math.min(Y-3,b.y+b.h+5);y++){
   for(let x=start;x<X+zc(83);x++)if(L.a(x,y)){
    right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1);
   }
  }
  b.x=Math.min(start,b.x);b.w=right-b.x;b.y=top;b.h=bottom-top;
 }
 if(o.keep?.[move]?.[i]&&reach(fx,L,o.keep[move][i],X,Y,pal['5'])&&!b){fx.outline(INK);L.blit(fx,0,0);} // street and gaol
 if(b){fx.outline(INK);L.blit(fx,0,0);}
 if(o.keep?.[move])return o.keep[move][i]??null; // street and gaol: the tuned boxes (_recast_street_boxes.mjs)
 return contact ?? (t>=0&&t<=2&&b?[b.x-X,b.y-Y,b.w,b.h]:null);
}
export function orders(atlas,meta){
 const dict=new Map(atlas.items.map(it=>[it.name,it])),moves=new Atlas(2048),kinds={};
 for(const [id,clips] of Object.entries(meta.kinds||{})){
  const o=rosters[id];if(!o)continue;
  // the knights on the new bones (panoply/) swing their techniques with their own bodies; nothing is dressed over them
  const kn=KNIGHTS.get(id);if(kn&&kn.bake){kinds[id]={_relief:false,...kn.bake(moves,o.moves)};continue;}
  const idle=clips.idle||clips.hover||clips.walk||clips.fly||clips.move;
  if(!idle?.frames?.length)throw Error('Missing rest pose '+id);
  const initial=clips[o.source]||clips.attack||idle;
  const seen=new Set();
  for(const [n,clip] of Object.entries(clips))if(clip?.frames)clip.frames.forEach((key,i)=>{
   if(seen.has(key))return;seen.add(key);
   const it=dict.get(key);if(!it)return;
   Object.assign(it,remake(it,id,n,i,clip.frames.length) || dress(it,o,false,i*2*Math.PI/clip.frames.length));
  });
  const base=dict.get(idle.frames[0]);
  if(!base.rig?.g)console.log('missing joints',id);
  const out=kinds[id]={};
  // Preserve the painter’s finish on special moves as well as the base poses.
  if (clips._relief === false) out._relief = false;
  for(const [index,move] of o.moves.entries()){
   const source=sequence(id,index,clips,initial);
   const m=out[move]={frames:[],dur:[4,5,9,4,3,3,3,6,8],hit:{},loop:false};
   if(/quake|split|spike|rally/.test(move))m.dur[2]=15;
   if(/nick|stock|dart/.test(move))m.dur[2]=6;
   if(move==='nova'||move==='chime')m.dur[2]=13;
   if(move==='backhand'||move==='thorn')m.dur[2]=7;
   // what hangs on him (tools/art/foes/_drape.mjs) is carried through the nine poses of the move as through any clip
   let hung=null;
   if(base.rig?.sim){
    const ps=[];
    for(let i=0;i<9;i++){
     const idx=r([0,.13,.24,.34,.47,.56,.67,.81,1][i]*(source.frames.length-1));
     const a=i===0||i===8?base:dict.get(source.frames[idx]);
     ps.push(remake(a,id,move,i,9,index,base.rig?.p,true));
    }
    if(ps.every(q=>q&&q.hip)){const an={loop:false,frames:ps.map((p,i)=>({dur:m.dur[i],p}))};base.rig.sim(an);hung=an.frames.map(q=>q.p);}
   }
   for(let i=0;i<9;i++){
    const idx=r([0,.13,.24,.34,.47,.56,.67,.81,1][i]*(source.frames.length-1));
    const a=i===0||i===8?base:dict.get(source.frames[idx]);
    const fresh=remake(a,id,move,i,9,index,base.rig?.p,false,hung?.[i]);
    const tmp=fresh||key(a,o,move,i),it=fresh||(tmp===a?a:dress(tmp,o,true,i*.82));
    const X=120,Y=200,L=new Img(360,268);L.blit(it.img,X-it.ox,Y-it.oy);
    const g=it.rig?.g,hand=g?.armN?.hand||g?.aN?.fist||[12,-32];
    ZC=garrisonZ(id);
    let pin=garrisonBox(id,move,i);
    // a rising cut's blow is where the blade is: once it is up (the move's last two live frames) the box is the drawn
    // weapon's, from the fist to its point, not the sliver at the shin the smaller man's box was held to
    if(pin&&/rise|lift/.test(move)&&i>=5&&i<=6&&fresh?.rig?.tip&&fresh.rig.g?.armN){const hh=fresh.rig.g.armN.hand,tt=fresh.rig.tip,x0=Math.max(8,Math.min(hh[0],tt[0])-4),x1=Math.max(hh[0],tt[0])+4,y0=Math.min(hh[1],tt[1])-4,y1=Math.min(-4,Math.max(hh[1],tt[1])+4);if(x1-x0>8&&y1-y0>8)pin=[r(x0),r(y0),r(x1-x0),r(y1-y0)];}
    const trial=pin&&effect(o,move,i,Img.from(L),X,Y,add(hand,X,Y),!!fresh);
    const b=effect(o,move,i,L,X,Y,add(hand,X,Y),!!fresh,pin&&garrisonZ(id)!==1?pin:trial&&trial.some((v,j)=>Math.abs(v-pin[j])>6)?pin:undefined);   // (a grown man's effects always go to his held box)
    if(b)m.hit[i]=pin||b;
    restlessReach(id,move,i,L,X,Y);
    wardenBox(m.hit,id,move,i,L,X,Y);
    pitReach(id,move,i,L,X,Y);
    skyReach(id,move,i,L,X,Y);
    // (a blow's box never leaves its own picture: what is outside what was painted is cut off it)
    if(m.hit[i]){const bb=L.bounds();if(bb){const [hx,hy,hw,hh]=m.hit[i],x0=Math.max(hx,bb.x-X),y0=Math.max(hy,bb.y-Y),x1=Math.min(hx+hw,bb.x+bb.w-X),y1=Math.min(hy+hh,bb.y+bb.h-Y);if(x1-x0>=4&&y1-y0>=4)m.hit[i]=[x0,y0,x1-x0,y1-y0];}}
    const name=id+'_'+move+'_'+i;m.frames.push(name);moves.add(name,L,{ox:X,oy:Y});
   }
   m.hit=restlessHits(id,move)||m.hit;
   m.hit=marshHits(id,move)||m.hit; // _recast_marsh.mjs
   m.hit=pitHits(id,move)||m.hit;
   m.hit=skyHits(id,move)||m.hit;
  }
 }
 if(kinds.axeknight)atlas.build=packArmour;
 if(moves.items.length){atlas.maxW=2048;return {atlas:moves,meta:{kinds}};}
}
group('warden',`
charnelknight ash links 29 attack hook reap spike
barnacleknight teal spine 21 attack lift hook gale
hellknight garnet fins 36 attack split cinder quake
glacialknight blue fur 26 attack shard pin spike
hollowplate violet links 22 throw wheel ram rise
skylancer ivory braid 18 attack pin gale lift
boneguard ivory spine 20 attack pin rise reap
sluiceguard moss fins 23 attack hook sweep ram
risewarden blue epaulet 26 attack stock bolt volley
redbow garnet scale 14 attack bolt stock dart
wallarcher moss hood 16 attack volley nick bolt
standardbearer brass braid 32 attack rally pin reap
chainchampion garnet links 15 attack hook wheel ram
duellistduke violet epaulet 26 riposte pin nick rise
`);
group('robe',`
witch violet braid 22 cast curse gale shard
cultist garnet hood 32 castBack cinder spike nick
hexer moss rune 24 cast curse sting gale
alchemist ash links 15 cast flare dart spike
astrologer blue epaulet 31 cast nova shard chime
lichpriest ivory spine 35 castBack spike curse spell
rimescholar teal fur 32 cast shard gale spike
scribe violet cloth 18 castBack dart spell curse
thurifer brass links 30 cast wheel cinder toll
stormcaller blue fins 33 castBack gale shard nova
haemomancer garnet rune 26 cast sting spike curse
illusionist violet brooch 29 cast shard curse flare
apprentice teal rag 19 castBack flare dart spell
augur night fins 35 cast toll curse spike
emberadept ember hood 26 attack cinder flare spike
rimemagus teal fur 35 attack shard spike gale
stormmagus blue rune 27 attack gale nova bolt
blinker violet cloth 16 attack nick dart curse
wardweaver ivory braid 30 ward rally nova chime
necromancer moss spine 37 summon spike curse sting
bonewitch ivory links 26 attack shard curse hook
blindaugur brass hood 30 attack nova chime flare
bloodacolyte garnet braid 18 attack sting nick spike
lich violet fins 39 summon curse spike toll
`);
group('leather',`
footpad moss rag 13 attack nick dart hook
hedgeknife garnet braid 11 attack hook nick lift
waylayer teal links 19 attack split rise reap
poacher moss hood 17 attack bolt stock volley
snatcher ash rag 12 attack nick hook dart
knifeman garnet cuff 14 stab dart pin nick
roofrunner moss hood 15 attack nick rise sweep
garrotter night braid 18 attack hook wheel stock
bravo violet epaulet 24 attack pin nick rise
bruiser ivory fur 16 attack ram backhand lift
chainman brass links 18 attack hook reap wheel
pitchlobber ash belt 10 attack cinder flare stock
dockhook teal scale 20 attack lift hook reap
convict ash links 10 swing wheel ram sweep
headsman garnet hood 17 chop split reap quake
brander ember cuff 12 jab cinder pin flare
turnkey moss links 20 poke pin stock hook
pillory night rag 10 charge ram backhand sweep
hangman violet hood 29 cast hook curse wheel
flagellant ivory braid 17 lash wheel hook sting
brute ash fur 16 hammer quake ram lift
inquisitor night epaulet 32 swing toll cinder hook
starveling moss rag 8 leap fang nick rise
boltwarden brass scale 15 shoot bolt stock volley
`);
group('court',`
butler ash epaulet 18 throw dart stock volley
maid ivory cloth 16 swat sweep nick hook
jester garnet braid 20 fan dart wheel nick
valet violet cuff 21 slash rise pin split
footman blue fins 26 thrust pin ram sweep
herald brass epaulet 25 blast chime gale stock
seamstress teal braid 18 snip nick dart pin
candlepage ember cloth 12 swing flare cinder hook
doll garnet brooch 9 lunge nick curse rise
marionette ash links 13 kick wheel ram sting
ballerina violet brooch 17 spin wheel gale lift
`);
group('bone',`
bonelobber ash links 12 throw dart hook nick
knitbones moss rag 9 claw fang clout spike
bonespear garnet braid 18 thrust pin rise sweep
bonearcher moss hood 17 shoot bolt volley stock
boneshield brass scale 24 bash ram pin sweep
bonegiant ivory spine 29 smash split quake lift
bonecrawler night rag 6 lunge fang nick hook
bonecantor violet fins 29 cast spell curse spike
bonesabre blue crest 17 slash rise pin nick
risen ash rag 14 attack fang clout rise
ashrisen ember cuff 13 attack cinder fang hook
plaguedead moss hood 21 attack sting curse sweep
hanged night links 20 attack hook wheel curse
burnt garnet rag 13 attack flare fang cinder
drowned teal links 22 attack gale hook thorn
`);
group('veil',`
shade night rag 17 grasp fang sting curse
banshee violet braid 25 wail gale nova chime
wraith ash hood 34 reap hook curse reap
lanternghost brass links 20 swing flare wheel cinder
headless garnet scale 17 bowl hook dart ram
chorister ivory brooch 19 sing nova chime shard
fettered blue links 23 lash wheel hook sting
waltzer violet epaulet 21 spin rise gale wheel
shroud ash rag 15 wrap curse clout nick
inkshade night cloth 18 flick dart curse spike
`);
group('marsh',`
gillwretch teal fins 11 spit sting nick fang
merrow blue spine 18 attack pin sweep gale
bosun garnet epaulet 16 attack hook javelin stock
tidepriest teal links 28 attack gale spike nova
lizardman moss scale 14 attack split nick lift
lizjavelin ivory braid 16 attack pin javelin sweep
drakeshaman ember spine 25 attack breath cinder spike
frillspitter garnet fins 10 attack sting fang flare
nix violet fins 12 attack nick nova gale
grindylow teal spine 11 attack fang hook sting
weirwarden brass scale 19 attack pin gale spike
mireghoul moss rag 12 attack hook fang sting
lankghast ivory links 21 attack reap wheel curse
rootgnawer brass rag 10 attack fang spike hook
`);
group('infernal',`
imp garnet fins 8 attack cinder nick sting
hornbrute brass spine 20 attack ram quake lift
temptress violet braid 24 attack curse hook gale
firefiend ember fins 23 cast cinder flare breath
gremlin moss rag 7 attack nick fang hook
homunculus ivory cuff 8 attack sting dart nick
retortimp teal links 10 attack flare sting cinder
biledemon moss spine 18 attack breath clout spike
pitgargoyle night scale 12 swoop hook fang reap
chainfiend blue links 29 sweep wheel hook sting
`);
group('forge',`
claygolem ember scale 21 slam quake ram lift
brassgolem brass links 29 punch clout flare toll
irongolem ash spine 27 launch stock bolt quake
anvilhead blue scale 18 leap ram quake split
clocksoldier blue epaulet 20 aim bolt volley stock
`);
group('rime',`
icewraith teal fins 26 attack shard gale curse
snowgolem blue fur 22 slam quake shard ram
frostarcher ash hood 23 attack bolt shard volley
astronomer brass links 34 attack spell spike flare
sleetsprite ivory fins 9 attack shard sting nick
stormharpy violet braid 16 attack gale hook rise
windwraith teal rag 19 attack gale curse nova
kiterider moss links 14 attack dart nick cinder
stormherald blue fins 30 attack bolt gale chime
woodwraith moss hood 31 claw hook sting spike
gallowshade night links 20 attack curse hook wheel
gargoyle ash spine 18 attack hook ram fang
harpy garnet braid 15 talon rise gale nick
cherub ivory links 9 attack bolt volley shard
`);
group('bone',`
walker moss rag 12 attack fang hook clout
mourner violet braid 25 attack curse sting nick
`);
// Original body-relative F.strike bounds, active frames 4–6. The hook
// sweeps down while the bite and the high strike hold their lanes.
rosters.walker.contact={
 fang:Array(3).fill([12,-31,31,13]),
 hook:[[12,-39,30,35],[12,-32,32,32],[12,-23,32,23]],
 clout:Array(3).fill([12,-37,31,13])
};

group('warden',`
guard garnet scale 24 attack pin reap quake
`);
// The Mourner keeps the blow boxes her technique clips were tuned with (zombie_kit.mjs redraws her).
rosters.mourner.keep={curse:{4:[11,-38,20,7],5:[32,-35,20,7],6:[53,-38,20,7]},sting:{4:[9,-55,23,31],5:[27,-56,16,50],6:[37,-44,17,44]},nick:{4:[12,-58,19,25],5:[12,-58,28,34],6:[12,-52,25,34]}};
// The street fighters and the gaol keep the blow boxes their technique clips were tuned with.
import {STREET_BOXES,reach} from './_recast_street_boxes.mjs';
for(const [id,b] of Object.entries(STREET_BOXES))rosters[id].keep=b;
// The Household's servants and dancers keep theirs too (_recast_court.mjs).
import {COURT_BOXES} from './_recast_court.mjs';
for(const [id,b] of Object.entries(COURT_BOXES))rosters[id].keep=b;
// The Coven keeps the blow boxes its technique clips were baked with.
import {COVEN_BOXES} from './_recast_coven.mjs';
for(const [id,b] of Object.entries(COVEN_BOXES))rosters[id].keep=b;

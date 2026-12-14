// Phobos, from the last tomb to Mages' Rise. One neck socket, ten profiles.
// Digits shade the main material. a/b/c are the local accent ramp.
import {PH, ENV, HERO, add, seg, band} from './_phobos.mjs';

const designs={
 skullknight:[PH.bone,PH.plate,[
  'b.............b','cb..3455543..bc','.cb345555554bc.',
  '.bb344555443bb.','..23344GG4433..','..34433223344..',
  '.1230003300032.','.1230e020e0032.','.1232003200232.',
  '.1123330033321.','..a1234ww432a..','..ba13w0w0w1b..',
  '...ba131313a...','....ab333ba....','.....aaaaa.....']],
 drowned:[PH.drowned,PH.forest,[
  '...aabbaa......','..ab1ab222a....','.aba22b3443a...',
  '.ab123344443...','aab1234333443..','ab12123000233..',
  'a112b220g0023..','a112b323002340.','b112a234333344.',
  'a011a22100000..','a.01b210w0w0...','.a01a2133333...',
  '.b.00112222....','a...01111......']],
 sluiceguard:[PH.plate,PH.forest,[
  '.....bc.......','....abcba.....','....23443.....',
  '...2345543....','..123344543...','.11223334432..',
  '.abbbGGbbbbba.','12334455555443','112210000001..',
  '.12210w00w0...','.1122aabbbb...','..1123abcb....',
  '...1122aa.....']],
 rimemagus:[PH.frost,PH.bone,[
  '..c.....w....c..','..b4...5c...5b..','..c54.4545.45c..',
  '..b45c43b4c54b..','..23455555543...','.1234bbbcbbb43..',
  '.123bcb454bcb4..','1123cb110001b4..','123bc2105w0124..',
  '123cb233223344..','123bc23444332...','12bc1233bcbc....',
  '1bc11223bcb.....','bb.1122bcb......','b..11.bcb.......']],
 bloodacolyte:[PH.black,PH.blood,[
  '......b.......','.....abb......','....a23b......',
  '...a2343b.....','..a233443b....','.a22333343b...',
  '.a233bbb33b...','a123b0000b3b..','a12b0e00e0b3..',
  'a12300000023..','a1123a00a32...','.a1123aa32....',
  '..a112332.....','...aa111......']],
 plaguedead:[PH.plague,PH.boil,[
  '....233bba.....','..23344bcba3...','.123344bb3443..',
  '1233ba33334443.','123bcb22111123.','123ab3200g0023.',
  '112233330002344','1122a333333400.','112bcb2200w0w..',
  '.12aba310000...','.112233300ww3..','..1122334433...',
  '...11122233....']],
 garrotter:[PH.ash,PH.leather,[
  '....223333....','..122334443...','.11223334443..',
  '1222332223334.','1223321000001.','1123210w00w0..',
  '.11233100001..','.11222abbba...','..1123baaba...',
  '..11221aba....','...112211.....']],
 blindaugur:[PH.ochre,PH.bone,[
  '.....GG.......','...34bb43.....','..34455543....',
  '.2344555443...','123343334443..','12334abbaaa1..',
  '1200000000000.','110111111100..','1234abssssss..',
  '1123absssss...','1123bccbbab...','1123abcbba....',
  '11223abcb.....','..112abb......','.....ab.......']],
 wardweaver:[PH.bone,PH.rune,[
  '....22222.....','...2333332....','..233444432...',
  '.123aabbaa3...','123baacbaab3..','123a0sssss0a..',
  '12210ss0b0ss..','11221sssss0s..','112210sssaa...',
  '1122100sss....','1122100aa.....','1122100b......']],
 risewarden:[PH.plate,PH.royal,[
  '......b...c....','.....bc..bc....','....bbcabca....',
  '...abbbbaaa....','...23455443....','..1233445543...',
  '.12344bbGbb43..','12333322112344.','11222100000000.',
  '1123320g00001..','.1223333445543.','..11232131313..',
  '...112233333...','....111222.....']]
};

const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const prone=p=>p.head==='flat'||(p.gone&&p.lean>=55);
export function dressWharf(look,id){
 const [main,trim,head]=designs[id];
 const skull=id==='skullknight',wet=id==='drowned',green=id==='sluiceguard',
  ice=id==='rimemagus',red=id==='bloodacolyte',sick=id==='plaguedead',
  thief=id==='garrotter',seer=id==='blindaugur',weaver=id==='wardweaver',blue=id==='risewarden';
 const caster=ice||red||seer||weaver,guard=skull||green||blue;
 const pal={...main,0:PH.black[0],a:trim[1],b:trim[2],c:trim[3],G:ENV.gold[4],
  s:HERO.skin[3],w:PH.bone[5],g:sick?PH.boil[3]:PH.frost[5],e:PH.ember[4]};
 const grid=(L,q,x,y,rows)=>{
  const u=Math.round(q[0])+x,v=Math.round(q[1])+y;
  rows.forEach((row,j)=>[...row].forEach((k,i)=>{
   if(k==='.')return;
   if(pal[k]===undefined)throw Error(id+' missing shade '+k);
   L.px(u+i,v+j,pal[k]);
  }));
 };
 const {under,mid,over}=look;
 look.head=null;
 look.pauldron=null;
 look.under=(L,g,T,p,F)=>{
  under?.(L,g,T,p,F);
  if(prone(p))return;
  const a=T(g.shF),b=T(g.hipF),wind=Math.round((p.cape||0)*.2);
  if(guard||caster){
   const cloth=guard||red?trim:main;
   seg(L,a,add(b,[-4,0]),10,12,band(cloth,2));
   for(let j=0;j<3;j++){
    const end=add(b,[-12+4*j-wind,(caster?18:9)-j*2]);
    seg(L,add(b,[-8+3*j,-2]),end,5,1,band(cloth,3-j%2));
    if(seer||blue)grid(L,end,-1,-3,['G.','bG']);
   }
  }
  if(blue)for(let j=0;j<3;j++){
   const t=add(a,[-11+j*2,-7-j*2]);
   seg(L,t,add(b,[-3,0]),2,2,band(PH.leather,3));
   grid(L,t,-1,-2,['bc.','abc','.ab']);
  }
  if(wet||sick)for(let j=0;j<4;j++){
   const start=mix(a,b,.21*j);
   const mid=add(start,[-6-j,wet?-3:2]);
   seg(L,start,mid,6,3,band(wet?trim:main,2));
   if(wet)seg(L,mid,add(mid,[-2,8+j*2]),3,1,band(trim,3));
   else grid(L,mid,-2,-3,['.bbb.','bcbbb','bbbba','.aaa.']);
  }
 };
 look.mid=(L,g,T,p,F)=>{
  mid?.(L,g,T,p,F);
  const a=T(g.top),b=T(g.hipN),nod=p.nod||0;
  const q=T(add(add(g.top,g.n,(p.hx||0)+nod*.6),[0,(p.hy||0)+nod*.5]));
  if(prone(p)){
   grid(L,q,-1,-5,red?[
    "....aabbba.....","..aaabbbbaaa...","abbb22334bbbaa.","ab2200000233bba","ab2100000123bba","ab21000e0023ba.","aab22000012ba..","..aabb222bba...","....aaaaaa....."]:['...1233332..','..123344432.','.1223344443.','1122abb33443',
    '11231001b343','112320001b43','.11232101b3.','..11223332..','....11111...']);
   grid(L,a,-2,-5,['ba1','ab2','cb2','bc1','ab1','bc2','ba1','ab2']);
   if(skull||ice||blue)grid(L,q,6,-9,['...c..','..bc..','.abc..','aabbb.','..bbb.']);
   return;
  }
  if(caster){
   for(const side of [-1,1]){
    const x=side*8;
    if(weaver)continue;
    if(red&&side===1){grid(L,a,3,-3,['.112.','12221','12211','11111']);continue;}
    grid(L,a,x-2,ice?-8:-5,ice?['..w..','..5..','.454.','.343.','34543','23332','12221']:
      ['..c..','.bcb.','abbba','a232a','12221']);
    seg(L,add(a,[x,0]),add(b,[side*3,-3]),3,1.5,band(trim,2));
   }
   for(let j=0;j<3;j++){
    const v=add(b,[1,1+j*5]);
    grid(L,v,-2,0,red?['.0b0.','00c00','.0b0.','..a..']:weaver?['a...a','ab.ba','.aca.','..a..']:seer?['.bGb.','b000b','.bGb.']:['..w..','.454.','..4..','..3..']);
   }
   if(seer)grid(L,q,-12,-7,['...00110','..011100','.0110.11','011...01','10....00']);
   if(weaver){
    grid(L,a,-9,-2,['cb..............bc','acb............bca','1acbb........bbca1','.1abccbb..bbccba1.','..1aabbbccbbbaa1..','....11aabbaa11....']);
   }
  }
  if(thief||guard){
   const strap=thief?PH.leather:trim;
   seg(L,add(a,[6,3]),add(b,[-4,0]),3,3,band(strap,3));
   grid(L,a,-7,-1,['.abbbbbbbba..','abccccccccbba','1aabbGGbbaaa1','.111abba111..']);
   grid(L,b,-6,-4,['11111111111','abbaGbbGbaa','1111a00a111','....1bb1...']);
  }
  if(sick||wet)for(let j=0;j<3;j++){
   grid(L,mix(a,b,.32+.17*j),-5,0,wet?['aa12334432','..ba11221.','...aab....']:['.abcb.12.','..aba1233','.....1122']);
  }
  if(thief)grid(L,q,-13,-11,['.23344..','23433342','331..122','21....11']);
  grid(L,q,-Math.floor(Math.max(...head.map(r=>r.length))/2),2-head.length,head);
 };
 look.over=(L,g,T,p,F)=>{
  over?.(L,g,T,p,F);
  if(prone(p)||!g.aN)return;
  const a=T(g.shN);
  if(skull)grid(L,a,-6,-6,['...344443...','..34555543..','.2344444432.','12300033000.','1230e0200e0.','.1233303332.','..123w3w32..','...111111...']);
  else if(guard)grid(L,a,-6,-5,['....34554...','..23445543..','.1233444432.','122233333221','1GabbccbbbaG','..11222221..','...123321...']);
  else if(sick)grid(L,a,-5,-5,['..abbb..','.abccba.','abbbcbb.','abaaaaba','.aa1bcb.','...1aba.']);
  else if(wet)grid(L,a,-5,-4,['...33443..','..ab33332.','.abbb1221.','ab1ba31...','a11ab11...','a..aa.....','...b......']);
  else if(weaver)grid(L,a,-5,-3,['..34443..','.3445543.','234444432','1abbcbba1','.1aaaaa1.']);
  else grid(L,a,-5,-4,['...bcb...','..bcccb..','.ab343ba.','ab33G33ba','.ab343ba.','..ababa..','...1a1...']);
  for(const t of [.25,.66]){
   const {el,wr}=g.aN;
   seg(L,T(mix(el,wr,t)),T(mix(el,wr,t+.14)),guard?6:5,guard?6:5,band(trim,2));
  }
  if(red){
   const {el,wr}=g.aN;
   const u=T(el),v=T(wr);
   L.line(Math.round(u[0]),Math.round(u[1]-2),Math.round(v[0]),Math.round(v[1]-2),PH.blood[5]);
  }
  if(weaver){
   const hand=T(g.aN.fist);
   grid(L,hand,-4,-8,['....b....','.c.....c.','.........','b.......b']);
  }
  if(guard){
   const k=T(g.legN.knee);
   grid(L,k,-3,-2,['.34443.','2345432','12bGb21','.12321.']);
  }
 };
}

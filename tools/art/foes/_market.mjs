// Phobos street profiles, centred on the rig's neck socket. Numbers shade
// the primary fabric or metal. Letters select contrasting materials.
import {PH, ENV, HERO, add, seg, band} from './_phobos.mjs';

const profiles = {
 snatcher: [
  '.....34443...', '...23455543..', '..1234443453.', '.11233322234.',
  '1223311000034','1233200g00g0.', '123321000011.', '.1222aabbccc.',
  '..1221aabbb..', '..11221aaab..', '.112333211...'],
 redbow: [
  '......54......','.....4554.....','....345544....','...23455443...',
  '..1234455543..','..1233444554..','.122233344443.','12334455555554',
  '1122200000000.','.11220g000g0..','.11223223343..','..1223141413..',
  '...12213131...','....112222....'],
 blinker: [
  '........c....','......3b4....','....234543...','...23445543..',
  '..123443454..','.1134b333454.','.123b200023b.','123b00e0e00b.',
  '123b000g000b.', '1223100e0013.', '.1223400034..','..1234b0b4...',
  '..11234b43...'],
 bravo: [
  '.....aaabbb....','..aabbbbbbbba..','.abbbaaaabbbba.','aabbbaabbbbba..',
  '.aaHHhjh123341.','..hHhhHh123343.','..hh234h100003.','...h142h2g034..',
  '...h1231233344.', '....h1u123321..','...a1uuvHHhhHa.','..aa.1uu2321..a',
  '......11uHa....','.........a.....'],
 chainman: [
  '.......2223....','......234443...','.....23344443..','....123333334..',
  '...12222233334.','..122330011123.','.122230AB0000C.','1122230ABg0BC1.',
  '11222330ABCC41.','11222233aaaab..','.11222a0000a...','..1222bababab..',
  '...1122aaaaa...','....1111222....'],
 roofrunner: [
  '..12333444....','...122344543..','..12233334443.','.112232222334.',
  '122233baaaabb4','..122abug0bug.', '.12221aaaaaaa.','..1122300011..',
  '...112233342..','..112223331...','....11111.....'],
 pitchlobber: [
  '....223333....','...23344443...','..1233433343..','.122232223334.',
  '.1222aaaaaaaab','1222abGgabGgab','12231aaaaaaaa.', '1223311a33a...',
  '112331ab44ba..','.11221a2332a..','..12211a22a...','..11122111....'],
 ashrisen: [
  '....e.....b...', '...a2..b.a3...', '...22123342...', '..123e233343..',
  '.1122b3233443.','.12232b232344.','1122333000023.','.112220eg0e01.',
  '..11231000230.', '...1223323443.', '....1120e0e0..','...11210a0a0..',
  '....1223333...','.....11221....'],
 bruiser: [
  '.....1223333....','...1222334443...','..112233444443..','..1122334a33443.',
  '.1112233a223343.','.1u1122a2100003.','..u234a12g01334.','..u132112333344.',
  '..u112uv233212..','...uuvv2310012..','...0uuvv223332..','....0uuuvv2211..',
  '.....00uuuuu1...','.......0000.....']
};

const fabrics = {
 snatcher:[PH.rag,PH.ochre], redbow:[PH.plate,PH.blood],
 blinker:[PH.violet,PH.rune],
 bravo:[HERO.skin,PH.blood], chainman:[PH.char,ENV.gold],
 roofrunner:[PH.black,ENV.bronze], pitchlobber:[PH.ash,ENV.bronze],
 ashrisen:[PH.char,PH.ember], bruiser:[HERO.skin,PH.blood]
};
// The downed profile has its own brow and jaw, with the neck on the left.
const fallen = [
 '....1223332...', '...123344443..','..12334444443.',
 '.112233333443.', '11222aaaa2334.', '112321001a234.',
 '.123310001a23.', '.122231001a2..','..11232111a...',
 '.....11221....'
];
// Side profiles retain the same socket and coverage as the shared fall.
const fallenFaces = {
 bravo: [
  '....hhHHHjh...',
  '...hhHjjHHhh..',
  '..hHHhhHHhHhh.',
  '.hhHh2322hhHh.',
  'hhHh123432hhH.',
  'hhHh123210hhH.',
  '.1uuv23210HHh.',
  '.1uuvv3210Ha..',
  '..1uu2321Ha...',
  '.....11221....'],
 bruiser: [
  '....1122233...',
  '...112233443..',
  '..11223334443.',
  '.112233a33443.',
  '1uu123a233344.',
  '1uuv122100334.',
  '.uuvv22100123.',
  '.0uuuvv22123..',
  '..00uuuvv21...',
  '.....01111....'],
 chainman: [
  '....1122233...',
  '...112223333..',
  '..11222333343.',
  '.112223334443.',
  '1122233333344.',
  '1122300AB0123.',
  '.1122a0AB0013.',
  '.1122ba00a13..',
  '..112aabba1...',
  '.....11221....'],
};
// A released pot also sets gone. Only turn the head sideways on the fall.
const fallenPose=p=>p.head==='flat'||(p.gone&&p.lean>=55);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function drawGrid(L,q,rows,pal,x,y){
 const u=Math.round(q[0])+x,v=Math.round(q[1])+y;
 rows.forEach((row,j)=>[...row].forEach((c,i)=>{
  if(c==='.')return;
  if(pal[c]===undefined)throw Error('Missing street colour '+c);
  L.px(u+i,v+j,pal[c]);
 }));
}

export function dressMarket(look,id){
 const [base,trim]=fabrics[id], face=profiles[id];
 const thief=id==='snatcher',guard=id==='redbow',mage=id==='blinker',
       fop=id==='bravo',jailer=id==='chainman',runner=id==='roofrunner',pot=id==='pitchlobber',
       ash=id==='ashrisen',big=id==='bruiser';
 const pal={...base,0:PH.black[0],a:trim[2],b:trim[3],c:trim[4],g:mage?PH.rune[4]:PH.bone[5],
   e:mage?PH.violet[5]:PH.ember[4],s:PH.plate[2],t:PH.plate[4],u:PH.plate[5],
   w:PH.bone[4],l:PH.leather[2],m:PH.leather[4],G:ENV.gold[4]};
 // Facial tones are local to these profiles. The hood and grille retain their own ramps.
 if(fop||big)Object.assign(pal,{h:HERO.hair[0],H:HERO.hair[2],j:HERO.hair[4],u:HERO.stubble[0],v:HERO.stubble[1],g:HERO.shirt[3]});
 if(jailer)Object.assign(pal,{g:ENV.gold[5],A:HERO.skin[0],B:HERO.skin[1],C:HERO.skin[2]});
 const draw=(L,q,x,y,rows)=>drawGrid(L,q,rows,pal,x,y);
 const oldUnder=look.under,oldMid=look.mid,oldOver=look.over;
 look.head=null;
 look.under=(L,g,T,p,F)=>{
  oldUnder?.(L,g,T,p,F);
  const a=T(g.shF),b=T(g.legF.root),sway=Math.round((p.cape||0)*.17);
  if(fallenPose(p))return;
  if(mage||runner||thief||fop){
   const cloth=runner?PH.forest:trim;
   for(let j=0;j<2;j++){
    const end=add(a,[-11-j*6-sway,(runner?0:5)+j*4]);
    const bend=add(a,[-8,2-j*2]);
    seg(L,a,bend,5,4,band(cloth,runner?5-j:3-j));
    seg(L,bend,end,4,1,band(cloth,runner?5-j:3-j));
   }
  }
  if(guard){
   for(let j=0;j<3;j++){
    const q=add(a,[-9-j*2,-9+j*3]);
    seg(L,q,add(b,[-3,0]),1.5,1.5,band(PH.leather,3));
    draw(L,q,-2,-2,['ab.','abc','.ab']);
   }
   seg(L,add(a,[-8,0]),add(b,[-4,1]),6,5,band(PH.leather,3));
  }
  if(pot){
   seg(L,add(a,[-6,-1]),add(b,[-6,0]),9,11,band(PH.leather,2));
   draw(L,a,-12,-5,['..sssstt.','.sttttttt','..llmlml.','.lmllllml','lmlaaaaml','lllaeeall','lllabblll','.lllllll.']);
  }
  if(ash)for(let j=0;j<3;j++){
   const q=mix(a,b,.3*j);
   seg(L,q,add(q,[-9+j,-6+j]),4,1,band(PH.char,3));
   draw(L,q,-7+j,-5+j,['.a','ab']);
  }
 };
 look.mid=(L,g,T,p,F)=>{
  oldMid?.(L,g,T,p,F);
  const a=T(g.top),b=T(g.legN.root),nod=p.nod||0;
  const socket=add(add(g.top,g.n,(p.hx||0)+nod*.6),[0,(p.hy||0)+nod*.5]);
  const lift=pot&&!fallenPose(p)?Math.min(1,Math.max(0,(4-(p.hn?.[1]??5))/8)):0;
  const h=T(add(socket,[-3*lift,-2*lift]));
  if(fallenPose(p)){
   draw(L,h,-1,-5,fallenFaces[id] || fallen);
   if(fop){
    draw(L,h,7,-7,['.aaa..','aabba.','abbba.','abbbba','aabbba','.abbba','.abbaa','..aaa.']);
    draw(L,h,7,-12,['ww...','.ww..','..ww.','...wt','....t']);
   }
   draw(L,a,-3,-5,['aab','abc','aab','aa1','ab1','abc','aaa','1aa','1ab']);
   return;
  }
  const chest=mix(a,b,.38);
  if(jailer){
   for(let j=0;j<6;j++){
    const q=mix(add(a,[5,3]),add(b,[-2,-3]),j/6);
    draw(L,q,-2,-2,j%2?['.t','ss','ss','.s']:['.tu.','s..t','s..s','.ss.']);
   }
   draw(L,b,-3,-5,['.abbbba.','abGccGba','ab1001ba','.ab11ba.','..aGGa..']);
  }else if(ash){
   for(let j=0;j<3;j++)draw(L,chest,-5,j*3-3,['3ab112223','..2aeea12','...1222..']);
  }else if(mage){
   for(let j=0;j<3;j++)draw(L,b,-3,2+j*4,['..b..','.b3b.','..c..']);
  }else{
   const q=add(b,[-4,1]);
   seg(L,add(a,[4,3]),q,3.5,3,band(PH.leather,3));
   draw(L,chest,-2,-1,['.bG.','b11b','.bb.']);
   if(thief||pot||big)draw(L,q,-4,-4,['.lllll.','lmmmmml','llmGmll','1lllll1','1lmlml1','.11111.']);
  }
  if(fop)draw(L,a,-8,-1,['.w.w.w.w.w.w.w.','wwwwwwwwwwwwwww','.wtwtwtwtwtwtw.','..sssstttssss..']);
  else if(mage||thief||runner||guard||pot)draw(L,a,-7,-1,
   ['.aaabbbbbbaaa.','aabbccccbbbaaa','1aaaaaGaaaaa11','.1111bab1111..','.....1b1......']);
  if(fop)draw(L,h,-16,-16,['wwww.......','..wwwww....','....wwwtt..','......tttt.','........sst','..........s']);
  if(jailer)draw(L,h,-13,-13,['...34443..','..23443443','.12232..23','11221.....','111.......']);
  if(mage)for(const sign of [-1,1])draw(L,h,sign*9-1,-11+Math.round(nod),['.b.','bcb','.b.']);
  draw(L,h,-Math.floor(Math.max(...face.map(s=>s.length))/2),2-face.length,face);
 };
 look.over=(L,g,T,p,F)=>{
  oldOver?.(L,g,T,p,F);
  const a=T(g.shN);
  if(!fallenPose(p)){
   if(guard)draw(L,a,-6,-5,['...sttuuut...','..stttttttt..','.stsssssssst.','stssGssssGsst','sssssssssssss','.sttttttttts.','..sssssGsss..','...sttttts...','....sssss....']);
   if(big||jailer)draw(L,a,-6,-4,['..mllmllm..','.lGlmllmGm.','mlllllllllm','llGlllllGll','1llllGllll1','.111lll111.','....111....']);
   if(ash)draw(L,a,-4,-4,['..332...','.33a22..','12ab312.','1ae2111.','.a111a2.','..12ae..']);
   if(thief||fop||mage||runner||pot)draw(L,a,-4,-3,['..bbbb..','.bbcbbb.','abbGGbba','1aabbaaa','.11aa11.','...11...']);
  }
  if(g.aN&&!ash){
   const {el,wr}=g.aN;
   for(const t of [.32,.76]){
    const q=T(mix(el,wr,t));
    seg(L,q,T(mix(el,wr,t+.13)),big?7:5,big?7:5,band(guard?PH.plate:trim,3));
   }
  }
 };
}

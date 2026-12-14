// Barracks and Bone Yards. The face sockets follow the shared neck solver.
// Digits are values on the material ramp, letters pick out heraldry and eyes.
import {PH,ENV,add,seg,band} from './_phobos.mjs';

const heads={
 knightcaptain:[
  '....G...G...G....','....b3.3b3.3b....','....abbbbbba.....','...2345555443....',
  '..123344554443...','..123334G43333...','.12344bbGbb4443..','.1231000G000013..',
  '.12310e0b0e0013..','.1233344b443333..','..123131b13133...','..123131b13133...',
  '...1233444433....','....11233332.....','.....111221......'],
 ironsword:[
  '.....45........','....3454.......','....34554......','...23455443....',
  '..1234455544...','.123344445543..','12334bbGGbbbb3.','123333221111111',
  '112232100w000..','.1223443344554.','..12233333343..','...122234443...',
  '....1112222....'],
 redspear:[
  '.....23443....','....2345543...','...123344443..','..12334455443.',
  '.112222333333.','12334445555554','121210000000..','1121210w00w0..',
  '121212rrrrrr..','112121rrRRr...','1212121rrr....','112121211.....'],
 ironhalberd:[
  '...........54...','........34454...','....234445553...','..123344455543..',
  '.12334443334443.','1233333bbGGbbba.','123332110000000.','123321110w0000..',
  '1223333322344544','.11223334141413.','..112233313131..','....112233443...',
  '......111222....'],
 hanged:[
  '..01110111....','.0112121111...','011121233311..','011212334443..',
  '110112233334..','110122100003..','10112210g023..','1101122232344.',
  '100112330111..','01001123000...','..001122333...','....011111....'],
 standardbearer:[
  '......Gb.......','.....bGGb......','......b3.......','....2345543....',
  '...123345543...','..12334445543..','.12333bGGb3343.','12344bb33bb4443',
  '12233100000000.','.122210w00001..','..12333334443..','..1123b333b3...',
  '...1123b3b3....','....1122b2.....'],
 sergeant:[
  '......45.......','.....3454......','....234554.....','...234455543...',
  '..12333445543..','.1222bbGbbaa43.','123344455555543','1122210000000..',
  '.112210e0001...','.112233333444..','..11232131313..','...112313131...',
  '....1123333....','.....11221.....'],
 lich:[
  '..G.....G.....G..','..ba...bGb...ab..','..abG.abGba.Gba..','...abbbaGabbba...',
  '...12bbbbbbb21...','..0123445554320..','..0123344444320..','..0110003300010..',
  '.00120gg020gg020.','.001233300033320.','00111223333321110','0011013w0w0w31010',
  '01100120000021010','010..012333210.10','.....00111100....'],
 boneguard:[
  '....1234443....','...123455543...','..12344555443..','.1123344444443.',
  '.1233334443333.','11222000330000.','112320g0020g01.','11223300220332.',
  '1211223300333..','1121123w3w3w3..','121211111111...','112121222222...']
};
const prone=['....2233432..','..1233444433.','.122333444443','12223abb33443',
 '122210001b343','1123210e01343','1123310001233','.12233111222.','..112233321..'];
function pixels(L,q,pal,x,y,grid){
 const u=Math.round(q[0])+x,v=Math.round(q[1])+y;
 grid.forEach((row,j)=>[...row].forEach((key,i)=>{
  if(key==='.')return;
  if(pal[key]===undefined)throw Error('No ward colour for '+key);
  L.px(u+i,v+j,pal[key]);
 }));
}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function ward(look,id){
 const captain=id==='knightcaptain', sword=id==='ironsword', spear=id==='redspear',
  axe=id==='ironhalberd', bearer=id==='standardbearer', officer=id==='sergeant',
  ghost=id==='hanged', lich=id==='lich', bone=id==='boneguard';
 const gilt=sword||axe||bearer;
 const metal=gilt?PH.grey:ghost?PH.ash:lich||bone?PH.bone:PH.plate;
 const cloth=gilt?PH.grey:ghost?PH.rope:lich?PH.grave:bone?PH.bone:PH.blood;
 const pal={...metal,0:PH.black[0],a:ENV.gold[1],b:ENV.gold[3],G:ENV.gold[4],
  r:PH.blood[2],R:PH.blood[4],w:PH.bone[5],g:PH.necro[5],e:PH.ember[4],
  m:cloth[2],n:cloth[3],h:cloth[4]};
 const mark=(L,q,x,y,rows)=>pixels(L,q,pal,x,y,rows);
 const down=p=>p.head==='flat'||(p.gone&&p.lean>=55);
 const {under,mid,over}=look;
 look.head=null;
 look.pauldron=null;
 look.under=(L,g,T,p,F)=>{
  under?.(L,g,T,p,F);
  if(down(p))return;
  const a=T(g.shF),b=T(g.hipF),wind=Math.round((p.cape||0)*.18);
  if(spear||ghost){
   for(let i=0;i<2;i++){
    const q=add(a,[-8,3+i*2]);
    seg(L,a,q,4,3,band(cloth,3-i));
    seg(L,q,add(q,[ghost?1:-6-wind,ghost?10+i*6:2+i*3]),3,1,band(cloth,3-i));
   }
  }else if(!lich&&!captain){
   const edge=add(b,[-7-wind,6]);
   seg(L,a,add(b,[-5,0]),9,12,band(cloth,2));
   for(let j=0;j<3;j++){
    const end=add(edge,[j*3-4,4-j*2]);
    seg(L,add(b,[j*3-9,-1]),end,5,1,band(cloth,3-j%2));
    if(gilt)mark(L,end,-1,-3,['bG','a.']);
   }
  }
 };
 look.mid=(L,g,T,p,F)=>{
  mid?.(L,g,T,p,F);
  const a=T(g.top),b=T(g.hipN),nod=p.nod||0;
  const q=T(add(add(g.top,g.n,(p.hx||0)+nod*.6),[0,(p.hy||0)+nod*.5]));
  if(down(p)){
   mark(L,q,-1,-5,prone);
   mark(L,a,-3,-5,['nm1','hh2','mn1','mh2','hm1','nh2','mm1','mn2']);
   if(captain||officer)mark(L,q,5,-9,['rRRRrr','..rrRRr','....rrRr','.....rrr']);
   if(lich)mark(L,q,10,-5,['abG','ab.','ba.','bbG','ab.','ab.','bbG']);
   return;
  }
  if(ghost){
   mark(L,a,-6,-2,['.nnnhhhnnn..','mmhhnnnhhhnn','nnnmmmnnnmmm','.mhhnnhhhnn.','..mmmnnmmm..']);
   for(let j=0;j<4;j++)mark(L,mix(a,b,.3+j*.15),-3,0,['..1112','12343.','..112.']);
  }else if(lich){
   for(let i=0;i<3;i++)mark(L,mix(a,b,.3+i*.23),-6,0,['.2332....2332','...23433432..','.....1221....']);
   for(let j=0;j<3;j++)mark(L,b,-2,2+j*6,['..n..','.ngn.','n.0.n','.ngn.','..n..']);
   for(const s of [-1,1])mark(L,a,s*9-2,-9,['..h..','.nhn.','.mhn.','mnhnm','mmnnm','mmnmm','mmmmn']);
  }else{
   mark(L,a,-7,-1,['.nnnnnhhhhnnn.','mnnnhhhnnhhnnm','11mmmmbGbmnn11','..2333aba332..','....123432....']);
   const belt=add(b,[-3,-5]);
   mark(L,belt,-4,0,['11111111111','22222bGGb22','11111a00b11','.....abba..']);
   if(gilt||captain)for(let j=0;j<3;j++)mark(L,b,-3,1+j*3,['12334321','.12bb21.','..1111..']);
  }
  if(captain||officer){
   const plume=captain?['....rRRRRRRrr...','..rRRRRrrrRRRr..','.rRRrr....rrRRr.','rRrr........rRRr','rr...........rrr','r.............b.']:
    ['....RR...','...rRRr..','..rRrRr..','.rrr.rr..','rr...rR..','.....rr..'];
   mark(L,q,captain?-14:-6,captain?-18:-17,plume);
  }
  if(axe||sword)mark(L,q,-12,-11,axe?['bG......','.bbG....','..abbb..','....abb.']:['....G.....','...bG.....','..abb.....','.abbb2344.','abbb3G4332','....123321']);
  const rows=heads[id];
  mark(L,q,-Math.floor(Math.max(...rows.map(r=>r.length))/2),2-rows.length,rows);
 };
 look.over=(L,g,T,p,F)=>{
  over?.(L,g,T,p,F);
  if(down(p)||!g.aN)return;
  const shoulder=T(g.shN);
  if(lich||bone)mark(L,shoulder,-5,-6,['..334443..','.23455543.','1234444432','1230003000','1230g020g0','.12333033.','..12w3w3w.','...11111..']);
  else if(!ghost)mark(L,shoulder,-6,-5,spear?
   ['...33443...','..3445543..','.123333432.','1122rrr2221','.121212121.','..1212121..']:
   ['....344554...','..234555443..','.12334444332.','1222233332221','1bGbbbbbbbGb1','.12233333221.','..123444321..','...1122211...']);
  const {el,wr}=g.aN;
  for(const t of [.18,.62]){
   const r=ghost?PH.rope:lich?PH.necro:gilt?ENV.gold:cloth;
   seg(L,T(mix(el,wr,t)),T(mix(el,wr,t+.15)),ghost?4:6,ghost?4:6,band(r,3));
  }
  if(!ghost&&!lich){
   const k=T(g.legN.knee);
   mark(L,k,-3,-2,['.34443.','2345432','12bbb21','.12321.','..111..']);
  }
 };
}

// Keep the canine jaw on the head socket through the leap and bite.
export function graveMask(L,q,pose){
 const pal={...PH.bone,0:PH.black[0],g:PH.necro[5],n:PH.necro[3],a:PH.black[2],b:PH.black[4]};
 const brow=['.b.....b.........','.ab...ab.........','.aab.aab.........',
  '..ab234443.......','..a23455543......','.aa123333443....','aa12300033344....',
  '.a1230gn023344300','..123300223345500','...1233344433332.'];
 const lower=pose==='open'?['...a12050050005..','....a000000000...','.....a0nn000.....','.....a23444555...','......1122222....']:
  ['...a12205050052..','....a123333332...','.....a1111111....'];
 pixels(L,q,pal,-6,pose==='flat'?-10:-8,[...brow,...lower]);
}

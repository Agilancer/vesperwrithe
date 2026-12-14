// Last Phobos encounters. All ornament is bound to solved joints.
import {PH,ENV,HERO,add,seg,band} from './_phobos.mjs';
const heads={
 stormmagus:[
  '..c.........c..','..bc...5...cb..','...b4345434b...','...23455543....',
  '..1234455443...','.1234abbba432..','1234b10001b43..','123b00c0c00b3..',
  '1233100c00133..','1123410001432..','112334b0b4332..','1112334b4332...','..112233321....'],
 blackknight:[
  '5.............5','45...........54','345..34443..543','234534555435432',
  '.1234455544321.','..12344544332..','.1233345433321.','.123eec4cee321.',
  '.1120e030e0211.','.1123334333321.','..12313131332..','...123141312...',
  '....1233321....','.....11221.....'],
 duellistduke:[
  '...G...G...G...','...bG.bGb.Gb...','...abbbbbbba...','..01112222221..',
  '.0122333344321.','01232111111121.','122110sssss21..','12110ss00w0s...',
  '11210s4sssss4..','011120ssss11...','10112000000001.','..0110sss4s..01',
  '...1110000.....','.......00......']
};
export function dressCourt(look,id){
 const storm=id==='stormmagus',duke=id==='duellistduke';
 const r=storm?PH.storm:duke?PH.violet:PH.black,t=storm?PH.spark:duke?ENV.gold:PH.plate;
 const colors={...r,0:PH.black[0],a:t[1],b:t[2],c:t[4],G:ENV.gold[4],s:HERO.skin[3],w:PH.bone[5],e:PH.ember[4]};
 const grid=(L,q,x,y,rows)=>rows.forEach((row,j)=>[...row].forEach((v,i)=>{
  if(v!=='.')L.px(Math.round(q[0])+x+i,Math.round(q[1])+y+j,colors[v]);
 }));
 const fallen=p=>p.head==='flat'||(p.gone&&p.lean>=55);
 const {mid,over}=look;
 look.head=null;look.pauldron=null;
 look.mid=(L,g,T,p,F)=>{
  mid?.(L,g,T,p,F);
  const a=T(g.top),b=T(g.hipN),nod=p.nod||0;
  const h=T(add(add(g.top,g.n,(p.hx||0)+nod*.6),[0,(p.hy||0)+nod*.5]));
  if(fallen(p)){
   grid(L,h,0,-5,['...122332..','..12344432.','.1233445432','11230013443','12310c01343','12230013443','.1223103432','..12333321.','....1221...']);
   if(duke)grid(L,h,8,-5,['bG','b.','bG','b.','bG']);
   return;
  }
  if(duke){
   grid(L,h,-15,-16,['www........','.wccww.....','..bbccww...','.....bccw..','.......bbc.','.........bb']);
   grid(L,a,-8,-1,['w.w.w.w.w.w.w.w','wwwwwwwwwwwwwww','.wcwcwcwcwcwcw.','..11aabGbaa11..']);
  }else{
   for(const s of [-1,1])grid(L,a,s*7-2,-7,['..5..','.454.','.343.','23432','12321','11211','12221']);
   grid(L,a,-6,-1,['334444444433','12345cc54321','.1234bb4321.','..11233111..']);
  }
  if(storm)for(let j=0;j<3;j++)grid(L,b,-3,1+j*5,['...bc.','..bc..','.bcbb.','...b..','..b...']);
  else grid(L,b,-6,-4,['111111111111','2222bGGb2222','1111a00a1111','.122abba221.']);
  grid(L,h,-7,2-heads[id].length,heads[id]);
 };
 look.over=(L,g,T,p,F)=>{
  over?.(L,g,T,p,F);
  if(fallen(p)||!g.aN)return;
  const a=T(g.shN);
  grid(L,a,-6,-5,duke?['..3b3b3b3..','.34G4G4G43.','234b4b4b432','12333333321','.112bbb211.']:
    storm?['....3454...','..23455443.','.123344432.','1233bccb321','.12bbcb321.','..112321...']:
    ['5....34454...','35.23455443..','234443334443.','1233322223321','.12344cc4432.','..112333321..','...1122221...']);
  const {el,wr}=g.aN;
  const at=k=>T(el.map((v,i)=>v+k*(wr[i]-v)));
  for(const k of [.25,.7])seg(L,at(k),at(k+.12),6,5,band(duke||storm?t:PH.black,storm?2:3));
  if(!storm&&!duke)grid(L,at(.65),-1,-2,['bc.']);
 };
}

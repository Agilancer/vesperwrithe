// Masks keyed to a five-step face, headdress and hardware ramp; the eye,
// paint and glints are separate so they can catch light on the warning.
import {INK,HERO,M,at,B,C,J,H,K,S,G,A,L,T,Y,O,F,V,W,P,cos,R} from './kit.mjs';
const masks={
  3:[B,S,G,F,9,14,`
....667887766....
...67889987776...
..67889998876bc..
..6798bcdba65ced.
.6787cdbbbbaceda.
.5aabcdddeeeedcb.
.abceedddddcccba.
.55556##11111##..
..5667##00#*+0...
...667ba02#03#2..
...657cba12233#..
..567678bb2#1#...
....5556c#10220..
.......5#.01212..
...........011...`],
  5:[A,K,M.brass,F,9,14,`
......aabbce....
....67899cecba..
...679899cebca..
..6778babcbaa6..
.6788cdbcdeedcb.
.568cdaabaaabbca
.555abceddc###0.
..56767ddc##+*#.
..65667cdcb#bce.
...5aabcccbd#cc.
....bca2bcbacdb.
....abc2bccaabc.
.....ce3acbbaba.
......a012bca#..
........01aba...`],
  6:[J,M.frock,G,F,8,12,`
...55677765....
..5678987766...
.567877655676..
.578766###5666.
.57865#11342#5.
57876502#1#*+1.
67766501#122340
578675c#012231.
568765b#11#0#1.
556786#0121311.
.567865##1131..
...5666555#0...
....56665......`],
  9:[B,K,A,O,9,13,`
.....12344432...
....1234443332..
...12233433332..
..011223232322..
..012231133210..
..00abbcdddedd..
..01a0121###02..
..1102231#*+#21.
...10233#0#123#.
...00220012#1#..
.....10000#0#...
.....112102212..
.......123232...
........0121....`],
  11:[L,K,V,O,10,13,`
.....556788765....
....56789987765...
...67898767ceb65..
...6798766becb75..
..56798655123225..
..5688755#1234#5..
.567876510###*#5..
.567866cc0112332..
6678766db012322#..
57866566#0212a2...
56776565..01132...
56765665..5011....
.566.56566#0......
..65..66765.......`],
  12:[M.clay,H,A,F,8,13,`
......2334321...
.....234433300..
....2343#233211.
...122#12332321.
...012222#00#01.
..001cdccccdcdca
..10ba12210#+*#.
..22ba0112002330
...11abcccbaa11.
...01bc#bb#bcba.
...01cb#cb#bcb#.
....0bc#cb#bcba.
.....0bbbbbbba..
......001111....`],
  13:[W,T,O,V,9,13,`
.....bceeedca....
....bdebdabcca...
...cecc5454dbba..
..bdeba4334adca..
..ceb5401234aca..
..cdb41121234ba..
..bdd2#322##*+1..
...ce43231112330.
...aca31123322#..
...bbcb0121#02...
....bcba012232...
.....bcca.0111...
......bcb011.....
......aa021......`],
  14:[J,W,M.rose,F,10,13,`
.67889988.55666....
578987678876789865.
689875578788987665.
67986567755776bc65.
.56787655#1222321..
67767876511122221..
67876565#1200###0..
56678765#10122#*+2.
.568766511111023321
..6677655011444431.
...5665556771#01b..
.....55566765#132..
........56550111...
.............00....`],
  15:[B,K,M.brass,O,8,13,`
.....567887665...
....67789987bc...
...67899887cdea..
...6778988cba65..
..6778baacccbba..
..5bbbcdddeeddca.
.aabedc#######ab.
..5678cca10#+*#..
..5678becb12002..
...665aba0b234#..
....55##1ba1#1...
......#12ca232...
.......02bc120...
.......001ba.....`],
  21:[A,K,M.brass,F,9,11,`
...67789..87765....
....67788999876....
..5678998ccdcbb....
...56788dba#*+1a...
...5667babccbaedca.
..5567789edcabbceca
...5677889dda...ba.
..56788778dcba..a..
...5678658dca......
..577865655ba......
..6656655..5.......`],
  22:[L,K,H,F,9,13,`
.....56788987.....
...56789877656....
..578987666555....
..6788755533221...
.5678865510#232...
.577865511#31#0...
567876550012#*+#..
56676551#10212331.
.56565111011212#..
.56555#0112##021..
..65.5.#01#011##..
....5..00111112...
.......0011111....
.......00#0.......`]
};
const cache={};
for(const [n,[skin,cloth,metal,glow,ox,oy,map]] of Object.entries(masks)){
 const ramp=[skin,cloth,metal].flatMap(r=>Array.from({length:5},(_,i)=>r[R(i*(r.length-1)/4)]));
 const pixels=[];
 map.trim().split('\n').forEach((row,y)=>[...row].forEach((ch,x)=>{
   if(ch!=='.')pixels.push([x-ox,y-oy,ch==='#'?INK:ch==='*'?glow.at(-2):ch==='+'?glow.at(-1):ramp[parseInt(ch,16)],ch==='*'||ch==='+']);
 }));
 cache[n]=pixels;
}
export function mask(n,s,q,f,pitch){
 const [x,y]=q.map(R);
 const pos=(u,v)=>[x+u-R((6+v)*pitch),y+v+R(u*pitch*.45)];
 for(const [u,v,c,eye] of cache[n]){
   s.dot(pos(u,v),eye&&f.tip?HERO.gold[4]:c);
 }
 // Small profile corrections share the chin pivot with the keyed masks.
 const mark=(u,v,c)=>s.dot(pos(u,v),c);
 if(n===3){
   s.line(pos(-3,-5),pos(0,-2),G[2]);mark(-2,-5,G[4]);
   mark(3,-3,B[3]);mark(5,-3,B[2]);
 }else if(n===5){
   s.line(pos(-1,-13),pos(-1,-10),A[5]);
   s.line(pos(3,-5),pos(3,-2),A[1]);mark(5,-4,A[2]);mark(2,-6,G[3]);
 }else if(n===6){
   s.line(pos(-3,-8),pos(-2,-10),G[2]);mark(-3,-7,G[4]);
   mark(4,-5,J[4]);mark(5,-4,J[0]);mark(3,-3,Y[3]);
 }else if(n===9){
   mark(-2,-12,B[0]);mark(-1,-11,B[1]);mark(-2,-10,B[0]);
   mark(2,-2,B[3]);mark(4,-2,B[3]);mark(1,-5,INK);
 }else if(n===11){
   mark(2,-6,L[4]);mark(4,-5,L[4]);mark(5,-4,INK);mark(4,-3,M.rose[4]);
 }else if(n===12){
   s.line(pos(-3,-12),pos(0,-10),M.clay[1]);mark(-1,-12,M.clay[5]);
   for(let i=-1;i<6;i+=3)mark(i,-3,F[f.tip?4:1]);
 }else if(n===13){
   mark(1,-8,W[5]);mark(1,-6,O[2]);mark(2,-5,O[3]);mark(2,-4,O[4]);
 }else if(n===14){
   mark(-3,-5,A[4]);mark(-3,-4,A[5]);mark(6,-5,J[4]);mark(7,-5,J[3]);
 }else if(n===15){
   s.line(pos(-3,-5),pos(-1,-3),A[3]);mark(-3,-5,O[3]);mark(5,-4,B[3]);
 }else if(n===21){
   s.line(pos(-5,-9),pos(-1,-8),S[4]);mark(7,-6,G[4]);mark(4,-6,A[1]);
 }else if(n===22){
   mark(3,-6,M.wine[4]);mark(3,-5,M.wine[3]);
   mark(3,-3,Y[2]);mark(5,-3,L[4]);mark(6,-5,L[4]);
 }
}

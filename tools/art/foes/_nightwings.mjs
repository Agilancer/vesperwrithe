// Separate winged silhouettes. Native pixels even for the individual members of a swarm.
import {FOES_BEASTS as P, HERO as H,INK} from '../palette.mjs';
import {stamp,tube,ball,add,dv} from './_wild.mjs';
const A=(q,x,y)=>[q[0]+x,q[1]+y], E=P.ember,B=P.tusk,G=H.gold;
const draw=(L,q,r,x,y,R,pal)=>stamp(L,r.join('\n'),{...R,...pal},[x,y],q);
const spark={e:E[4],g:E[5],a:P.vamp[3],b:P.vamp[5],w:B[3]};
export function shriek(L,q,p){
 const open=p.mouth>.25,spread=(p.ears||0)*.1;
 for(const d of [-1,1]){
  const root=A(q,d*3,-1),tip=A(q,d*(8+spread),-13);
  tube(L,[root,A(root,d*2,-6),tip],[4,6,1],P.batFur);
  tube(L,[root,A(root,d*2,-5),A(tip,0,2)],[2,3,1],P.pink);
 }
 const r=['...334443...','.2344555432.','123344543321','121112211121','210eg33ge012','12223bb32221','.1244aa4421.'];
 r.push(...(open?['..20w00w02..','..10w00w01..','..10000001..','..20abba02..','...234432...']:['..220ww022..','...122221...']));
 draw(L,q,r,6,4,P.batFur,{...spark,e:p.eye?E[3]:INK,g:p.eye?E[5]:INK});
}
export function cloud(F,p){
 const set={
  up:['3...........4','23.........34','1a2.2...2.2a1','1ba3234323ab1','.1a21e1e12a1.','..112333211..','.....212.....'],
  mid:['....2...2....','.34323432343.','21a21e1e12a12','1ba2233322ab1','1..1.212.1..1'],
  down:['....2...2....','....23432....','..321e1e123..','.2a2233322a2.','2ba1.212.1ab2','1a1.......1a1','11.........11'],
  tumble:['......43....','.....3a1....','...22331....','..1e223.....','..12311.....','.2321.......','141.........']};
 F.part((L,T)=>draw(L,T([0,-4]),set[p.g]||set.mid,6,p.g==='up'?4:2,P.batFur,{...spark,e:p.eyeHot?E[5]:E[3]}));
}
export function raven(L,q,p){
 const pitch=(p.tilt||0)+(p.head||0);
 if(pitch>24){
  const up=['..........y...','.........yx...','........yy..y.','...3444xy..y..','..34555x..y...','.1231eg11y....','123321123.....','.12233321.....','..123322......','...1232.......'];
  draw(L,q,up,5,5,P.crow,{...spark,x:P.beak[2],y:P.beak[4]});return;
 }
 const r=['..2233444.....','1233445554....','.2233112344...','..121eg0123yy.','.122211123xyyy','112223334xyy.x','.123322111....','..12321.......'];
 if(p.beak){r[4]='.1222111xyyyyy';r[5]='112223334.....';r[6]='.12332211x....';r[7]='..122211..yyy.';}
 draw(L,A(q,0,-(p.head||0)*.045),r,5,3,P.crow,{...spark,x:P.beak[2],y:P.beak[4]});
}
export function siren(L,q,p){
 const r=['..34....5......','...344.56.3....','....3456545....','..2334555433...','.122344444433..','1122332223454..','.123311cddddd..','.1222ccb110bb..','..123bba0egec..','..121aabcccbd..','..121caabbcc...','...21abbb0a....','...212acabbb...','...1..1aaa.....'];
 if(p.mouth)r[11]='...21abb000a...';
 draw(L,q,r,8,8,P.feather,{...spark,a:P.harpySkin[2],b:P.harpySkin[3],c:P.harpySkin[4],d:G[3]});
 tube(L,[A(q,-2,1),A(q,-3,6),A(q,-1,7)],[1.6,2,1],G);
}


// Phobos: replacement costume and head painters mounted on the original pose and event tracks.
import {PHOBOS as P, HERO as H,FOES_BEASTS as B,INK} from '../palette.mjs';
import {stamp,tube,mid,add} from './_wild.mjs';
const G=H.gold,E=B.ember,S=P.plate,T=B.tusk;
const delta=(a,x,y)=>[a[0]+x,a[1]+y];
const brush=(L,q,s,R,extra,x,y)=>stamp(L,s.join('\n'),{...R,...extra},[x,y],q);
const heads={
 redshield:[S,8,16,[
 '.....aaabbbcc....',
 '..aabbbbcccbba...',
 '.abbaaabbbaa.....',
 'aba...ggg........',
 'aa...234545......',
 '....23445564.....',
 '...1233344554....',
 '...12223334554...',
 '..gggggGGGGGGGG..',
 '...1222100000e0..',
 '...12223334456...',
 '...12234304245...',
 '...12334304245...',
 '..12323330424....',
 '..1222233334.....',
 '...11112223......',
 '....122222.......']],
 knifeman:[P.grave,8,14,[
 '.....334444......',
 '....33455554.....',
 '...2334455554....',
 '..223334445554...',
 '.12222333344554..',
 '112222211123344..',
 '.1222100001112...',
 '..122105440x34...',
 '..11210aabbbaa...',
 '...110abbbcccb...',
 '..1110aabbbaa....',
 '.11222aabbba.....',
 '..122333aaa......',
 '...122233344.....',
 '....1122334......']],
 burnt:[P.ash,6,14,[
 '......b.....a..',
 '...a..bc...ba..',
 '...ba.bcb.bb...',
 '..abccbccaab...',
 '...abbccbab....',
 '...122334454...',
 '..1122233455...',
 '..11a1223345...',
 '...10b1000000..',
 '...21000ee0ec..',
 '...2113440055..',
 '..11a15455555..',
 '..100a4w0w0w...',
 '...110455555...',
 '...11123344....']],
 emberadept:[P.ember,9,19,[
 '.........G.........',
 '........gGg........',
 '........gGg........',
 '.......g345g.......',
 '......g33455g......',
 '.....g2334455g.....',
 '....g223344455g....',
 '...g12223334455g...',
 '...1233344555554...',
 '..12234ggGGGGGGGg..',
 '..1223g100000000...',
 '.12233g100e00e0....',
 '.11223g1100000.....',
 '..1223g112gGg......',
 '.12233g122gGg......',
 '112233g112gg.......',
 '..1233g11111.......',
 '...1234gggGg.......',
 '....122334455......',
 '.....1223344.......']]
};
function tower(L,q){
 brush(L,q,[
 '.....gGGGGg.....','...gg344556gg...','.gg2333444556gg.','g12333344445556G','g122111aaaabb45G','g121aaaabbccb45G','g121aaaabbccb45G','g121aaagGgbcb45G','g121aagGGGgcb45G','g121agGgGgGgb45G','g121agaaGaagb45G','g121aaaGGGbcb45G','g121aag333Gcb45G','g121aag244Gcb45G','g121aag244Gcb45G','g121agG455GGb45G','g121aaaagabcb45G','g121aaaabbccb45G','g121aaaabbccb45G','g122111aaaabb45G','g12233344455556G','.g122333344556G.','.g112223334455G.','..g1122223345G..','...g11222334G...','....g112234G....','.....g1234G.....','......g23G......','.......gG.......'],S,{a:P.blood[1],b:P.blood[2],c:P.blood[3],g:G[2],G:G[4]},7,13);
}
export function dress(K,id){
 const guard=id==='redshield', thief=id==='knifeman', ash=id==='burnt', mage=id==='emberadept';
 const C=guard?P.blood:thief?P.grave:ash?P.char:P.ember;
 const b={...K.look.b,chestW:guard?15:ash?9:11,hipW:guard?12:9};
 const [R,x,y,rows]=heads[id];
 const look={b,wpn:K.look.wpn,wpnF:guard?{...K.look.wpnF,draw:tower}:null,
 skin:ash?P.ash:H.skin,head:null,torso:{R:guard?S:C,metal:guard},arm:guard?S:C,armMetal:guard,
 leg:ash?P.ash:P.black,legI:ash?3:2,boot:guard?S:ash?P.rag:P.leather,bootTop:guard?.7:.38,
 belt:P.leather,buckle:G[3],sash:thief?P.ochre:null,glove:guard?S:ash?null:thief?P.leather:P.black,
 pauldron:guard?S:null,greave:guard?S:null,kneeCop:guard?S:null,
 cloak:guard?{R:P.blood,len:32,flare:9}:thief?{R:P.grave,len:18,flare:10}:mage?{R:P.violet,len:38,flare:8}:null,
 tabard:guard?{R:P.blood,len:11,trim:[G[2],G[3]]}:null,
 skirt:thief||ash?{R:thief?P.grave:P.rag,len:ash?.45:.7}:null,
 robe:mage?{R:P.ember,hem:7,trim:G[3],trim2:P.blood[2]}:null,
 mid(L,g,T,p){
  const q=T(g.N),hip=T(g.H);
  if(mage||guard){
   for(let i of [-1,1])tube(L,[delta(q,i*6,0),delta(q,i*3,4),delta(q,1,7)],[3,2,1],G);
   if(mage)tube(L,[delta(q,0,6),hip,delta(hip,1,18)],[3,4,5],P.blood);
  }
  if(thief){
   tube(L,[delta(q,4,0),delta(hip,-4,-2)],[3,3],P.leather);
   for(let i=0;i<3;i++)tube(L,[delta(hip,i*3-3,-4),delta(hip,i*3-6,4)],[2,1],S);
   tube(L,[delta(q,-2,1),delta(q,-12,4),delta(q,-19,2+(p.cape||0)*.2)],[4,3,1],P.ochre);
  }
  if(ash){
   for(let i=0;i<4;i++)tube(L,[delta(q,-4,3+i*2),delta(q,1,5+i*2),delta(q,4,4+i*2)],[1.5,2,1],i===1?E:P.ash);
  }
 },
 over(L,g,T,p){
  const q=T(delta(g.top,(p.hx||0)+(p.nod||0)*.6,(p.hy||0)+(p.nod||0)*.5));
  const a=guard?P.blood:thief?P.ochre:E;
  brush(L,q,rows,R,{g:G[2],G:G[4],a:a[2],b:a[3],c:a[4],x:H.skin[4],e:E[5],w:TUSK},x,y);
  if(thief&&g.aN){
   const a=T(g.aN.el),d=T(g.aN.wr);
   tube(L,[a,mid(a,d,.72),d],[4,3.7,3],P.leather,{bias:.14});
   tube(L,[mid(a,d,.67),mid(a,d,.84)],[4.5,4],G);
   tube(L,[delta(d,0,-1),delta(T(g.aN.fist),0,-1)],[1.7,1.3],B.root,{bias:.18});
  }
  if(ash&&g.aN){
   const a=T(g.aN.el),d=T(g.aN.wr);
   tube(L,[a,delta(mid(a,d,.42),1,-1),mid(a,d,.62),d],[1.2,2,1.2,.8],E);
   const j=T(g.aN.sh);
   brush(L,j,['..a...','..ba.b','..babb','.abcba','abbccb','121aba','122311'],P.ash,{a:E[2],b:E[3],c:E[4]},3,5);
  }
 }};
 K.look=look;
}
const TUSK=T[2];

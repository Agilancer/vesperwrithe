import {R,K,B,G,S,H,C,J,sin,cos,tau,PI,round,clamp,lerp,ikp,add,polar,vlerp,barb,fire,cord,eye,medallion,tooth} from './ink.mjs';

import {antlers} from './wild.mjs';

// The court hunts on foot. Segment lengths and joint offsets for a man
// are Straker's 15.5/15, 16, 8.5/7.5. The cadet is a digitigrade rat.
function stride(d,p,hip,side,leg,build,r,s,boot,stance){
  const heavy=p.g===7,z=side?1:2;
  const foot=p.foot(side,0,stance,heavy?10:7);
  const a=add(foot,0,heavy?-5:-3),root=add(hip,(side?-1:1)*(heavy?6:1),0);
  const q=ikp(root,a,leg+.5,leg,-1).mid;
  const bulge=add(vlerp(q,a,.36),-build*.16,0);
  d.brush(r,z,[build,build*.9,build*.69],[root,vlerp(root,q,.56),q],true);
  d.brush(boot,z,[build*.81,build*.86,build*.52,build*.56],[q,bulge,vlerp(q,a,.86),a],true);
  d.brush(s,z+1,[build*.86,build*.86],[q,vlerp(q,a,.1)]);
  d.line(boot[z+2],[add(q,build*.24,1),add(bulge,build*.32,0),add(a,build*.18,-2)]);
  if(heavy){
    const f=d.at(...a);
    if(p.j===1){
      f.carve(R.gown,'-6,-9 6,-9 5,-2 11,0 14,-3 13,2 8,4 -6,4',z+1);
      f.line(G[z+1],'-6,2 8,2 13,0');
      f.brush(G,z,[2,2],[[-7,-6],[6,-6]]);
      return;
    }
    f.carve(boot,'-7,-5 -3,-7 3,-7 6,-3 11,0 13,4 -8,4',z);
    if(p.j===3||p.j===4)for(let i=0;i<3;i++)barb(f,B,[i*4-2,0],[i*4+2,1],[i*4+4,3],1.8);
    else f.line(s[z+1],'-6,1 4,1 9,2');
    const knee=d.at(...q);
    knee.carve(boot,'-7,-4 1,-7 7,-4 8,1 3,7 -4,5 -7,1',z+1);
    knee.line(s[z+2],'-4,-3 1,-4 5,-3');
    if(p.j===2)medallion(knee,-3,-3,H);
  }else{
    d.at(...a).stamp(-3,-2,'..2334/.2333444/1233333444/1222222233/0111111111',side?R.ink:boot);
    d.line(s[z+1],[add(a,-2,-2),add(a,2,-2)]);
  }
}
function mask(d,p,r,s,gl){
  const {j,lag,t}=p;
  if(j===0){
    d.stamp(-9,-12,'.2334..3344/2333344444444/23BB344433334/.3BC33441#!+*4/..22333110##3455/..1222343334445555/..123334444455554##/...123333444333##/....123344433ww/....122333311w',R.fur,G,R.rose,H);
    d.stamp(-9,-18,'........efed/......eefddc/....effeedc/..cddddccc/..b2223334/.b222334445/.b12222334444/bbcdeeeefffeedd',r);
    d.line(B[3],'6,-6 13,-8');d.line(B[3],'6,-6 14,-4');
    d.brush(C,3,[4,2,.8],[[-2,-15],[-8,-20],[-18,-19+lag*2]]);
  }else if(j===1){
    for(const i of [-1,1]){
      const q=cord(d,G,[i*3,-9],14,5,t+i,.27,1.6,3,-1.7+i*.47);
      d.stamp(q[0]-2,q[1]-2,'.de./eef/.dc',r);
    }
    d.stamp(-9,-15,'....34445554/...3455444444/..345443344444/.23443223334444/123343bccddeee4/123432bcddd####/123432bceddw#e/123432bcddddeeee/1234321bcdddde/123321.bccdbbd/122321..bbccdd/122221...bbcc/123211....bbc/123211',s,B,C,gl);
    d.stamp(-10,-4,'cdd.....dde/..cc...cd../...bbcc',s);
  }else if(j===2){
    for(let i=0;i<4;i++)barb(d,s,[-3,-10+i*2],[-7,-12+i],[-14+i,-16+i*3+lag*2],2.1);
    d.stamp(-7,-14,'....233445554/...23444445554/..2334443333334/.23344332111223/1233432112##!+*/123342212311##3/12334322333444444/1233223312233344554/1222211122211AABBB/1233211.23334ooww/12321...12322211/1232.....0111',r,G,C,H);
    for(const i of [-1,1])cord(d,J,[6+i,-4],10+i*2,5,t+i,.65,2,3,1.3+i*.35);
  }else if(j===3){
    antlers(d,B,lag,6);
    d.stamp(-8,-14,'..bcdeeefedc/.bc23445554dc/..c34455544ed/.bc332334444d/.b3344311133dc/ab33331#!+*#3d/.b22231##1234dc/..bc2233123444dc/.abcc1223334444dc/.b.abb1233442332db/.b...a12333422111a/......a1233332211/......aa12222111/.......aaaaaaa',S,G,C,J);
    barb(d,r,[-5,-6],[-10,-8],[-14,-12+lag],3);
  }else{
    for(let i of [-1,1]){
      const q=cord(d,i>0?r:s,[0,-9],17,6,t+i,.98,6,3,-1.9+i*.65);
      d.stamp(q[0]-2,q[1]-2,'.de./eef/.dc',s);
    }
    d.stamp(-8,-15,'..CCDDDC...aa/..CDEEDCCbccba/.BCDDEEDbccdda/..BCDDDbcdeeda/..BCDDeffeeedd/..BC233444555/.BC2233344####/.BC1234334w#5/.BC123333445554/.BC.123333445/.C...12233##4/.C....1223344/.B.....112334/........1123',B,s,r,J);
  }
}
function weapon(d,p,hand,len,angle,r,s){
  const {j,cast,i}=p;
  const a=d.at(...hand,angle);
  a.brush(R.leather,3,[3,3],[[-6,0],[len-5,0]],true);
  a.line(G[3],'-5,-1 6,-1');
  a.stamp(-6,-1,'de/ed',r);
  if(j===0){
    a.brush(G,3,[2,3,2],[[4,-6],[6,0],[3,5]]);
    a.brush(S,4,[3,2,.5],[[6,0],[len-6,0],[len,0]],true);
    a.line(S[5],[[8,-1],[len,0]]);
  }else if(j===1){
    a.brush(G,3,[2,3,2],[[4,-6],[6,0],[4,6]]);
    a.brush(R.ice,3,[4,7,5,.7],[[8,0],[len-15,2],[len-6,0],[len,-6]],true);
    a.line(B[4],[[10,2],[len-14,5],[len-6,2],[len,-6]]);
    a.brush(G,3,[1,3,1],[[6,-2],[11,0],[6,2]]);
  }else if(j===2){
    a.carve(S,[[6,-1],[len-13,-2],[len-2,-6],[len,3],[len-3,6],[len-12,6],[len-14,4],[6,3]],3);
    a.line(B[5],[[7,2],[len-8,5],[len-2,4]]);
    a.line(C[4],[[len-3,-5],[len-4,-1],[len-8,-1]]);
    a.line(G[4],'6,-3 6,4');
  }else if(j===3){
    a.brush(G,3,[3,3],[[len-19,0],[len-9,0]],true);
    const head=a.at(len-11,0);
    head.carve(S,'-5,-2 -1,-4 2,-11 7,-14 5,-8 6,-3 12,6 11,11 3,16 -8,16 -13,10 -5,10 0,6 -1,3 -6,1',3);
    head.line(B[5],'11,6 9,11 3,14 -8,15 -12,11');
    medallion(head,-3,-2,J);
  }else{
    a.brush(R.root,3,[4,8,10,6],[[6,0],[len-15,0],[len-6,0],[len,0]],true);
    for(let i=0;i<3;i++)for(let s of [-1,1])barb(a,R.leaf,[len-15+6*i,0],[len-17+6*i,s*5],[len-20+6*i,s*9],2);
    medallion(a,len-9,-3,R.necro);
  }
  if(cast&&i>=8&&i<=10){
    const v=[-.63,-.41,-.21,-.06,0].map((q,n)=>polar(hand,angle+q,len-3+n*.7));
    if(!j)a.brush(R.smear,3,[.5,2,1],[[-4,3],[13,3],[len,1]]);
    else d.brush(R.smear,2,[.4,2,4,3,1],v);
  }
  p.tip=polar(hand,angle,len);
  p.live(hand,p.tip,j===0?3:j===3?8:5);
}
export function hunter(d,p){
  const {k,j,w,l,t,walk,turn,lag,bob,bend,recoil,fall,arc}=p;
  const [r,s,gl,leg,spine,arm,build]=[
    [R.royal,C,H,12,14,7,6],[R.violet,B,J,15,16,8,6],[R.jade,R.rose,H,15,17,8.5,7],
    [R.blood,S,J,16,18,9,8],[R.forest,R.violet,J,15,16,8,6.5]][j];
  const x=round(4*l-3*w-3*recoil),y=round(-leg*2-2+2*w+2*l+5*bend+fall*10+Math.max(0,bob)*1.4);
  const hip=[x,y],neck=polar(hip,-PI/2+.09+.39*l-.23*w-.25*recoil+fall*.7+turn*.07,spine);
  const [nx,ny]=neck,boot=j===3?S:R.leather;
  p.shift=round((x+nx)*.5);p.lower=round(ny+leg*2+spine+2);p.glow=gl;
  const cloth=d.at(...hip);
  if(!j)cord(cloth,R.rose,[-2,0],39,9,t,.87,3,2,2.68);
  if(j===1)for(const i of [-1,1]){
    const b=d.at(nx-3,ny+4,.2*lag+.38*i-.3*w);
    b.carve(r,'0,0 -10,-3 -17,-7 -28,-4 -31,1 -25,12 -13,19 -9,16 -18,21 -20,29 -17,38 -8,33 -2,19',2);
    b.line(s[3],'-27,-4 -30,1 -24,11 -14,17');
    b.line(s[2],'-25,1 -13,8 -3,5');medallion(b,-23,2,J);medallion(b,-16,22,J);
  }
  const below=20+(j===1?6:0),sw=-8*walk+lag*3-l*9;
  if(j>0){
    cloth.carve(r,[[-5,-4],[4,-4],[4,9],[sw,below-3],[sw-4,below],[sw-9,below-4],[sw-13,below],[-8,3]]);
    cloth.line(s[3],[[sw-12,below-3],[sw-9,below-6],[sw-4,below-2],[sw,below-5]]);
    cloth.poly(r[3],[[-3,1],[sw-5,below-4],[sw-8,below-8]]);
  }
  stride(d,p,hip,1,leg,build,r,s,boot,6);
  stride(d,p,hip,0,leg,build,R.hose,s,boot,j===0?5:7);
  function arms(side){
    const sh=[nx+(side?4.8:-4.6)+l*(side?-3:7),ny+3-(side?0:3*w)];
    const aim=side?[10-turn*5-19*l,12-7*w-4*l]:[13+turn*5-17*w+6*l,8-22*w-9*l+2*lag];
    const {mid,end}=ikp(sh,add(sh,...aim),arm+.5,arm-.5,1);
    const z=side?1:3;
    d.brush(r,z,[build,build-1,build*.69],[sh,vlerp(sh,mid,.5),mid],true);
    d.brush(j===3?S:s,z-1,[5,5,3],[mid,vlerp(mid,end,.4),end],true);
    d.brush(G,side?1:3,[4,4],[vlerp(mid,end,.67),vlerp(mid,end,.8)]);
    if(!side){
      const e=d.at(...sh);
      if(j===3)e.carve(S,'-6,1 -5,-5 0,-7 6,-5 8,-1 7,2 0,4 -7,3',3);
      if(j===2)e.stamp(-5,-4,'..34444/.3443555/23443DD4/234DDDDD/13443DD4/12334444',B);
      e.line(G[3],'-3,0 0,-2 3,-1');
      const angle=[-.39,-.9,-.66,-.97,-.74][j]+lag*.07-1.45*w+(j===0?.34:.92)*l+.48*(p.i>9?1:0)*arc;
      weapon(d,p,end,k.reach-20,angle,r,s);
      p.live(mid,end,3);
    }
    d.at(...end).stamp(-2,-2,'.344/34443/23332/12221/.111',side?R.leather:R.hide);
  }
  arms(1);
  const coat=d.at(...hip,Math.atan2(nx-x,y-ny));
  coat.carve(r,[[-6,3],[-5,-6],[-8,3-spine],[-6,-spine],[4,-spine],[8,4-spine],[5,-4],[7,5],[3,9],[-1,5],[-8,8]],3);
  coat.poly(s[2],[[-5,1-spine],[5,4-spine],[4,2],[0,-3]]);
  coat.line(s[4],[[5,4-spine],[2,-6],[3,-1]]);
  coat.brush(R.leather,2,[4,4],[[-6,-1],[6,0]]);
  coat.stamp(0,-2,'cdee/dbad/cccc',G);
  if(j===2)coat.stamp(-4,2,'33444554/23344544/2344DD44/2344CDC4/23344D44/23443D44/23443444/2344344/1233444/1233444/1233344/1233344/1233344/1233344',B);
  if(j===4)for(let i=-2;i<=2;i++)barb(coat,i%2?r:s,[i*2,1],[i*3,6],[i*4+lag*3,13-i%2*3],3);
  const collar=d.at(nx,ny);
  collar.brush(s,3,[5,6,4],[[-7,-1],[0,2],[7,0]],true);
  if(j===0||j===3)cord(collar,r===C?R.royal:C,[-5,1],20,6,t,.54,5,3,2.85);
  mask(d.at(round(nx+2+lag),round(ny-1+w*2)),p,r,s,gl);
  arms(0);
}

// A different load on each spine. Kiln flues, a scale beam, organ pipes,
// the ape's head and the abbot's cowl move with the breast, never the feet.
function burden(a,p,r,s,gl){
  const {j,t,lag,l,w}=p;
  if(j===0){
    for(const [x,y] of [[-20,-18],[-10,-33],[0,-25]]){
      const b=a.at(x,0);
      b.carve(S,[[-6,y],[5,y],[5,-6],[9,2],[6,12],[-7,13],[-9,0],[-5,-7]]);
      b.line(S[4],[[3,y],[3,-7],[6,1]]);
      for(let i=0;i<2;i++)b.brush(G,2,[3,3],[[-6,y+i*6],[5,y+i*6]],true);
      fire(b,-1,y,t+x,H,1.45+w*.52);
    }
  }else if(j===1){
    const yoke=a.at(-1,-2,.05*lag+.15*w-.23*l);
    yoke.carve(R.hide,'-48,-11 -36,-10 -15,-7 2,-8 20,-10 35,-15 35,-8 22,-3 3,0 -18,-1 -42,-4');
    yoke.line(G[3],'-46,-10 -16,-5 4,-6 29,-11');
    for(const [x,y] of [[-42,-6],[29,-10]]){
      const b=yoke.at(x,y,.14*lag-.24*w+.35*l);
      b.stamp(-3,-5,'eddcde/ebbcde/daacde/dabcde/cbbcde/bccccd',r);
      for(let i=0;i<9;i++)b.stamp(-2,4*i,'bcc/d.a/b.c/bcc',r);
      b.carve(G,'-12,34 11,34 7,40 2,43 -4,42 -10,39',3);
      b.line(B[3],'-11,34 10,34');
      b.line(G[2],'0,22 -9,34');b.line(G[2],'0,22 9,34');
      if(x<0)b.stamp(-6,24,'..3444555/.234445554/2333333333/232###2###/233##33##3/.123331333/..123###3/..123333',B);
    }
  }else if(j===2){
    for(let i=-3;i<=3;i++){
      const y=-43+Math.abs(i)*9+(i===0?0:lag*2);
      const b=a.at(-10+i*7,y);
      b.brush(G,2,[7,7],[[0,1],[0,12-y]],true);
      b.line(G[4],[[1,0],[1,-y+6]]);
      b.stamp(-4,-2,'cdeeeeeed/bccddddcb/b#######c/bc#####cb/.bcdedcb/.bcdedcb/.bcdedcb/.bcdedcb/.bcdedcb/.b####cb/.b#!!#cb/.bccdccb',r,s,C,gl);
      if(w>.2&&i%2===0)fire(b,0,0,t+i,gl,w);
    }
    a.carve(R.leather,'-35,-6 -28,-1 -13,0 11,-9 20,-3 18,12 -4,24 -30,16');
    a.line(G[3],'-34,-5 -30,1 -10,4 12,-5');
  }else if(j===3){
    a.carve(r,'-32,13 -29,1 -25,-4 -30,-4 -17,-18 -11,-16 -8,-20 9,-21 22,-14 28,-2 21,7 -18,16',3);
    for(let i=0;i<5;i++)barb(a,i%2?B:s,[-15+6*i,-6],[-20+6*i,-15],[-25+6*i,-21-i%3*4+lag],3.2);
  }else{
    for(let i=0;i<7;i++){
      const b=a.at(-1,-1,-1.17+i*.34+.06*lag);
      b.carve(R.ice,'-5,0 -5,-14 -2,-24 2,-36 6,-19 5,-5 2,1',2);
      b.poly(R.ice[4],'0,-11 2,-33 5,-18');
      b.line(B[5],'2,-34 4,-26');
    }
    a.carve(r,'-30,-3 -19,-10 1,-10 22,-5 20,9 15,25 -5,39 -28,26');
  }
}
function giantHead(a,p,r,s,gl){
  const {j,t,w,l,lag}=p;
  if(j===0){
    a.carve(S,'-16,0 -11,-12 1,-16 10,-11 17,0 14,14 6,19 -10,14',3);
    a.stamp(-11,-10,'.....cdeeeedc/..bccdeffffedcc/..bcddeeeeddddcba/.babbccccccccccbba/bbbbaaaaaaaabbbbbbb/a00##!!+**###!!+**#0a/a00##!!++*###!!++##0a/.a00#######a######00a/.aaaabbcccccccbbaaaa',r,G,C,H);
    for(let i=-2;i<3;i++){
      const y=2+Math.abs(i);
      a.brush(H,3,[2,3],[[4*i+1,y],[4*i+2,y+8+w*3]],true);
    }
    a.line(G[3],'-10,10 2,15 12,12');
  }else if(j===1){
    a.carve(R.gown,'-19,7 -16,-10 -11,-17 -1,-21 11,-16 17,-7 15,15 11,10 4,15 -10,10 -16,15');
    a.stamp(-11,-12,'....233344455555/...23334445555554/..233344445555555/..2333444445555554/.22333444444######/.1223354443ww##5/.1223344433ww#*55/.122333444433445555/..12233344444444545/..1223334444444454/..11223334444433/...1122333443AAAC/...11222333444C/.....112223333444/......1112223344',B,G,C,R.rune);
    for(let i=0;i<3;i++)cord(a,r,[-10-i*2,-4],19+3*i,7,t+i*.32,.45,4,2,1.97);
    medallion(a,-2,-18,gl);a.stamp(10,-2,'..de./.cddc/bd..ed/cb..ed/.cddc/..cb',r);
  }else if(j===2){
    a.carve(G,'-13,-11 -8,-17 -3,-15 2,-22 7,-15 14,-18 16,-6 14,8 6,15 -2,12 -10,6',3);
    a.stamp(-9,-10,'...34455555444554/..3445555444455554/.234454333443334443/1233421112331112334/12331#!+*#33#!+*#33/12221#!!#2442#!!#23/1233211123444321133/1234444434555444432/.12333323444434333/.1223311aaaaa1233/..12331a####a1233/...1221a#!!#a123/....121a#!!#a12/.....121####12/......1233332/.......11221',B,R.leather,C,gl);
    a.line(G[5],'-11,-9 0,-12 12,-9');
  }else if(j===3){
    a.carve(r,'-21,-7 -14,-15 -5,-17 11,-16 18,-9 17,1 21,5 18,15 9,17 -8,14 -17,6 -23,10');
    a.stamp(-14,-13,'....2333444445555554/...2333444555544444444/..1233333344445555544333/.123333222333344443333332/.1233211111222333221111123/12332100##!+*#222##!+*#001/1233343211###123321###0123/12233434322112344332212344/.12334112233444555544433334/.12233223334433111333334444/..123333334311##33##1133344/...123333344333333333334443/....1223333322222233333333',R.hide,B,C,H);
    const jaw=a.at(0,0,.15*p.open);
    jaw.carve(R.hide,'-9,-1 12,-1 20,3 21,9 15,14 5,16 -7,12 -12,4',3);
    jaw.poly(K,'-8,2 16,3 16,9 2,10 -6,8');
    for(let i=0;i<5;i++)tooth(jaw,i*4-4,3,i===0||i===4?8:3);
    for(let i of [-1,1])jaw.brush(B,3,[5,3,.7],[[4+i*10,10],[4+i*13,5],[4+i*14,-4]]);
  }else{
    a.carve(r,'-20,9 -16,-9 -8,-21 0,-27 11,-17 15,-9 18,7 11,1 -8,7 -14,13',3);
    a.line(G[4],'-17,5 -10,-11 1,-19 12,-10 15,2');
    a.stamp(-9,-12,'......23444543/....233445555443/...2344444555554/..233444444555554/.2233444444######/.2233454443ww##5/.1223444433ww#*55/.12233444443345555/.122334444444454544/..1223344443##4544/..12233344444444/...1222333344444',B,G,C,gl);
    for(let i=-2;i<=2;i++)barb(a,R.ice,[2+i*3,-2],[3+i*4,7],[2+i*4+lag*3,19-Math.abs(i)*4],3.5,4);
    medallion(a,-2,-21,J);
  }
}

export function giant(d,p){
  const {k,j,t,lag,w,l,fall,bend,turn,bob,recoil}=p;
  const [r,s,gl,leg,trunk,arm,size]=[
    [S,R.brass,H,18,29,26,16],[R.gown,G,R.rune,20,32,25,14],
    [R.leather,G,H,20,34,31,17],[R.fur,R.hide,H,17,28,31,19],[R.storm,R.ice,J,23,37,32,17]][j];
  const x=round(6*l-5*w-4*recoil),y=round(-2*leg-1+bob*1.6+5*w+5*l+8*bend+15*fall);
  const hip=[x,y],lean=.04+(j===3?.34:0)+.44*l-.25*w-.26*recoil+.58*fall+.065*turn;
  const chest=polar(hip,lean-PI/2,trunk),[cx,cy]=chest;
  const [hx,hy]=add(chest,j===3?17:6+2*lag,j===3?-1:-11+lag+w*3+3*l);
  p.shift=round((x+cx)/2);p.lower=round(k.h+hy-12);p.glow=gl;
  const boot=j===3?r:j===4?s:j===1?R.gown:S;
  if(j===4||j===1){
    const coat=d.at(...chest);
    if(j===4){
      coat.carve(R.storm,'-17,0 -9,-4 -11,40 -22,62 -32,59 -38,68 -29,27');
      for(let i=0;i<3;i++)coat.brush(R.storm,3,[1,4,1],[[-17+i*4,5],[-24+i*4,29],[-34+i*5,60-i]]);
      coat.line(G[3],'-36,62 -31,56 -23,59 -18,54');
    }
    for(let i=0;i<5;i++){
      const ex=-12+i*7-7*p.walk+lag*4-l*18;
      coat.carve(i%2?r:j===4?R.royal:R.rose,[[i*5-18,4],[ex-7,-cy-20],[ex-10,-cy-7],[ex,-cy-12],[ex+5,-cy-6],[ex+7,-cy-16],[i*5-11,3]]);
      coat.line(s[3],[[ex-7,-cy-13],[ex,-cy-15],[ex+4,-cy-12]]);
    }
  }
  stride(d,p,hip,1,leg,size,r,s,boot,14);
  stride(d,p,hip,0,leg,size,r,s,boot,14);
  burden(d.at(...chest),p,r,s,gl);
  function armature(side){
    const z=side?1:3;
    const sh=add(chest,side?15-6*l:-15+16*l,3-4*w+(j===2&&!side?6:0));
    const ready=[1.13,.73,1.36,1.23,.54][j]+.17*turn+.07*lag;
    const windup=[-1.48,-.96,-1.27,-1.61,-.8][j];
    const aim=[.37,.45,.28,.24,.41][j];
    const angle=lerp(lerp(ready,windup,w),aim,l);
    const radius=arm*lerp([1.56,1.37,1.42,1.51,1.47][j],1.94,l)-w*4;
    const target=side?add(sh,13-turn*8-32*l,arm*(j===1?1.04:1.33)-11*w):
      polar(sh,angle,radius);
    target[1]=Math.min(target[1],j>=3?-22:-17);
    const {mid,end}=ikp(sh,target,arm,arm-2,1);
    d.brush(r,z,[size+5,size+3,size*.78],[sh,vlerp(sh,mid,.51),mid],true);
    d.brush(j===3?r:s,z-1,[size*.85,size*1.14,size*.68],[mid,vlerp(mid,end,.34),end],true);
    const edge=vlerp(mid,end,.73);
    d.brush(j===3?s:S,z,[size*.95,size*.95],[vlerp(mid,end,.59),edge],true);
    d.at(...edge).stamp(-3,-3,'.cde./deffb/.bab',s);
    const pauldron=d.at(...sh);
    if(j===3){
      pauldron.carve(r,'-12,-4 -5,-12 4,-10 12,-4 10,5 6,3 7,11 2,8 0,16 -7,10 -10,14 -12,6 -17,9 -14,1 -18,2',z);
      for(let i=0;i<3;i++)barb(pauldron,r,[-9+i*6,-2],[-10+i*6,3],[-14+i*6,11-i*2],3);
    }else pauldron.carve(j===0?S:r,'-14,4 -12,-6 -7,-11 3,-13 10,-9 14,-2 11,6 8,10 -1,13 -9,10 -15,11 -12,7',z);
    if(j!==3)pauldron.line(s[z+1],'-11,4 -8,-4 0,-8 8,-5 11,0');
    if(j===3||j===4)for(let i=0;i<3;i++)barb(pauldron,j===3?B:s,[-7+i*6,1],[-10+i*6,-7],[-15+i*6,-15-i*3],3,3);
    if(j===1)pauldron.stamp(-7,-6,'..cddeec/.cecccdde/ceebccbadc/cecbdeecbdc/cdcdeffedec/.bccdddeec/..cbaaacc',s);
    if(!side&&j===2)medallion(pauldron,-3,-4,H);
    const fist=d.at(...end,(side?.24:-.14)-l*.95);
    if(j===1){
      fist.carve(R.gown,'-7,-6 7,-5 9,2 5,7 -4,8 -8,2',z);
      for(let i=0;i<4;i++)fist.brush(R.gown,z,[3.5,3,1],[[i*3-5,2],[i*3-4,9-i],[i*3+1,11-i*1.5]],true);
      fist.line(G[4],'-7,-3 0,-2 6,-3');
      medallion(fist,-3,-1,gl);
    }else if(j===2){
      fist.carve(R.leather,'-11,-6 11,-6 12,8 10,12 -11,12',z);
      for(let i=0;i<5;i++){
        const key=fist.at(i*4-8,1);
        key.brush(B,z,[3.4,3.4],[[0,0],[0,9]],true);
        if(i!==2)key.line(K,'2,0 2,5');
      }
      fist.line(G[4],'-10,-2 11,-2');
    }else if(j===4){
      fist.carve(r,'-7,-6 6,-5 8,4 3,7 -6,6',z);
      for(let i=0;i<4;i++){
        const pivot=[-6+i*4,3],tip=add(pivot,(i-1.5)*4,10+sin(i)*4);
        barb(fist,R.ice,pivot,vlerp(pivot,tip,.45),tip,3,4);
      }
      medallion(fist,-3,-3,J);
    }else{
      fist.carve(j===3?s:boot,'-8,-5 -2,-7 7,-5 10,0 10,9 6,14 -6,13 -10,7',z);
      for(let i=0;i<4;i++){
        const b=fist.at(-7+i*4,2);
        b.brush(j===3?R.hide:boot,z,[4,3],[[0,0],[0,9-i%2]],true);
        if(j===3)b.brush(B,z,[3,2,.6],[[0,7],[1,11],[3+4*l,12+5*l]]);
      }
    }
    if(j===0){
      fist.line(G[z+1],'-8,-1 0,-3 8,-1');
      medallion(fist,-3,-4,H);
    }
    if(!side){
      p.tip=add(end,10,3);
      p.live(vlerp(sh,mid,.64),mid,8);p.live(mid,end,10);
      p.live(end,add(end,6,4),10);
      if(w>.5)fire(fist,3,0,t,gl,w);
      if((j===0||j===2||j===3)&&p.cast&&(p.i===7||p.i===8)){
        const sweep=p.i===7?.7:.44;
        const streak=[-.92,-.6,-.3,0].map(u=>polar(sh,angle+sweep*u,radius+10));
        d.brush(j===3?B:H,3,[.6,2,3,1],streak);
      }
    }
  }
  armature(1);
  const a=d.at(...hip,lean);
  a.carve(r,[[-19,6],[-14,-12],[-23,-trunk+9],[-20,-trunk-1],[-12,-trunk-6],[14,-trunk-4],[23,-trunk+5],[20,-trunk+18],[14,-5],[18,8],[7,12],[-11,9]],3);
  if(j===0){
    a.carve(R.leather,'-16,-16 -14,-25 -6,-30 5,-30 13,-23 14,-11 -14,-11');
    for(let i=-2;i<3;i++)a.brush(H,3,[3,3],[[i*5,-25+Math.abs(i)*2],[i*5,-14]]);
    a.line(G[4],'-14,-12 13,-12');
  }else if(j===2){
    for(let i=0;i<9;i++)a.brush(B,3,[3,3],[[-15+i*4,-24],[-15+i*4,-12+i%2]],true);
    for(let i of [-3,-2,0,1,2])a.brush(R.ink,1,[2,2],[[i*4,-25],[i*4,-18]]);
  }else if(j===3){
    for(let i=0;i<4;i++)a.brush(B,2,[3,4,2],[[-16,-25+i*6],[-6,-20+i*5],[7,-18+i*5]]);
  }else{
    a.poly(s[2],'-12,-31 4,-32 14,-24 -1,0 -12,2 3,-24');
    a.line(G[4],'-9,-30 2,-19 -8,-3');
    a.line(G[3],'11,-28 3,-12 1,-4');
    medallion(a,0,-19,gl);
  }
  a.brush(j===3?R.hide:R.leather,2,[8,7,7],[[-15,-3],[3,0],[16,-4]],true);
  a.line(s[4],'-16,-6 2,-3 15,-7');
  medallion(a,1,-4,gl);
  giantHead(d.at(round(hx),round(hy)),p,r,s,gl);
  armature(0);
}

import {R,K,B,G,S,H,C,J,sin,cos,tau,PI,round,clamp,lerp,ikp,add,polar,vlerp,barb,fire,cord,eye,medallion,tooth} from './ink.mjs';

// Ungulates and low predators. Four independent contacts. The carpus folds
// forward on the foreleg while the hock trails the driving hind paw.
export function antlers(d,r,t,short=0){
  for(const side of [1,-1]){
    const a=d.at(side*4,-6,side*.34+.05*t);
    a.brush(r,side===1?2:3,[5,4,3,1],[ [0,0],[-7,-7],[-10,-17+short],[-8,-27+short] ],true);
    a.brush(r,3,[3,2,.7],[[-8,-11],[-15,-15],[-19,-23+short]]);
    a.brush(r,3,[3,2,.7],[[-6,-6],[1,-12],[3,-20+short]]);
    a.line(r[4],'-2,-3 -6,-8 -8,-14');
  }
}
function muzzle(a,p,r,s,gl,len){
  const {j,open,lag,t}=p;
  const gap=round(open*(j===3?7:5));
  const jaw=a.at(0,2,.45*open);
  a.poly(K,[[0,-3],[len,-1],[len-2,4+gap],[0,5]]);
  jaw.brush(j===4?S:s,2,[7,5,3],[[1,0],[len*.6,3],[len-2,2]],true);
  tooth(jaw,len-5,2,-4);
  if(j===0){
    antlers(a,R.brass,lag);
    a.carve(r,'-10,-9 0,-10 7,-6 12,-2 18,-1 19,2 11,3 4,1 0,5 -7,5 -10,1',3);
    a.stamp(-7,-9,'...33344555/..33455544333/.2344311155544/12333#!+*#13444/123321##10333444/.1234444533333444/..112233344445544/.11112333222233444555###/..1..1223..1122333333##',r,G,C,J);
    barb(a,r,[-4,-4],[-11,-7],[-16,-11+3*lag],3);
    for(let i=0;i<3;i++)cord(a,R.moss,[-4+i*3,1],15-i*2,5,t+i,.55,4,2,1.85);
  }else if(j===1){
    a.carve(r,'-10,-5 -6,-10 4,-10 10,-5 15,-3 18,1 15,3 4,2 -7,5 -12,0');
    a.stamp(-9,-10,'..3445...4445555/.34554334455555544/..43333445552222344/.22233345521##!**#34/12223444321##!+*#1234/12234432111122333455544/13343211112233344554444/34432111..12344455544###/232111...1233333444###/111..11123334444333',B,G,C,H);
    a.line(H[3],'-9,0 -4,-3 -3,-5');
    for(let i=0;i<3;i++)tooth(a,6+3*i,-1,i===2?5:3);
    fire(a,-3,-8,t,H,.58);
  }else if(j===2){
    for(let i of [-1,1]){
      const b=a.at(i*6,-5,i*.37+lag*.23);
      b.carve(r,'-4,1 -4,-6 -2,-11 0,-13 2,-10 3,0');
      b.line(s[4],'-1,-9 1,-3');
      b.line(K,'0,-11 -1,-17');
    }
    a.carve(r,'-10,-4 -5,-9 3,-10 10,-7 11,-3 15,0 12,3 5,2 -7,6 -10,9 -12,2 -16,3');
    a.stamp(-10,-9,'...334455555444/..233334455555444/.23311233345544233/123334443331110!+*/12344455521!+*#12/1232333432#!+#345/012223123331134555544/.12212.2333444555CCC/.233.1233445554444B/.23..1234455554433/.3..112234444332',s,G,C,J);
    a.line(s[4],'6,1 18,4');a.line(s[3],'7,2 15,6');
    tooth(a,9,1,8);
  }else if(j===3){
    a.carve(r,'-16,-6 -9,-15 4,-14 10,-10 13,-5 15,-4 21,-3 23,3 17,5 8,3 4,8 -5,15 -6,11 -12,17 -14,10 -18,11',3);
    a.stamp(-7,-11,'..33445555555/.3344554455544/123344333443344/1233221133311223/12223111000##!+*/1233443332#!+*#2/12333234433112334/..12223443112333444/..1123343221233444555444/....12233221223344322##2/.......123112334431##112/........1122233444322222',B,G,C,R.ice);
    a.brush(R.ice,3,[8,6,3,.8],[[-7,-3],[-15,-8],[-20,-18],[-19,-25+lag]],true);
    a.brush(B,3,[5,4,.7],[[5,5],[16,5+gap],[24,-6+gap]],true);
    for(let i=0;i<3;i++)barb(a,s,[-8+i*4,0],[-10+i*4,7],[-12+i*4,17-i*2+lag],3);
  }else{
    a.carve(S,'-12,-7 -3,-13 5,-10 8,-6 18,-1 21,4 19,8 13,7 4,2 -3,3 -10,0',3);
    a.stamp(-7,-11,'...bcdeedcc/..cd4555554d/.cd344555444dc/.b34443234544dc/bc3433##!+*#44dc/bd4432#!+#112344dc/c3434321133322344dc/bc34333221122233345dc/.bd423342211222344343dc/..bcd33322111223443111db/...bcddcba...1223431##1db/......baa.....123433122db/................1233333bc',S,G,C,R.rune);
    barb(a,S,[0,-8],[6,-17],[15,-30+lag],3,4);
    a.brush(G,3,[2,2,2],[[-8,-9],[-6,3],[11,7+gap]]);
    a.line(B[3],'8,-2 10,1 16,3');
  }
}

export function beast(d,p){
  const {j,k,t,walk,w,l,lag,bob,bend,air,fall,recoil}=p;
  const [r,s,gl,span,height,neck,len,fat]=[
    [R.hide,R.moss,J,16,32,19,17,8],[R.grey,R.ember,H,16,17,8,16,10],
    [R.jade,R.fur,J,15,24,12,13,8],[R.drowned,B,R.ice,21,31,13,20,14],[R.hose,R.violet,R.rune,19,39,23,19,10]][j];
  const dip=round(3*w+3*l+fall*height*.4+4*bend+bob*1.45);
  const shift=round(-4*w+6*l-4*recoil);
  const hip=[-span+shift,-height+dip],shoulder=[span+shift,-height+dip+round(p.step*1.5-2-4*w+3*l)];
  const earHeight=[-12,-5,-6,0,-16][j];
  const head=add(shoulder,neck*(.63-.38*w+.30*l)+lag+1,earHeight-4*w+lag+7*l);
  head[1]=Math.min(head[1],j===1?-12:j===3?-18:-15);
  p.shift=shift;p.lower=dip;p.glow=gl;
  const q=vlerp(shoulder,head,.5);
  const mane=add(q,-4,-[4,1,2,8,7][j]);
  const body=d.at(shift,-height+dip);
  function legs(side){
    for(let n of [0,1]){
      const base=add(n?shoulder:hip,side?-2:2,1);
      const [fx,y]=p.foot(side,n?span+2:-span-2,5,Math.min(9,height*.27),n?8:0);
      const ankle=[fx,y-3],hock=add(ankle,n?-1:-4,-height*.26);
      const knee=ikp(base,hock,height*.44+(j===1||j===2?2:0),height*.44+(j===1||j===2?2:0),n?1:-1).mid;
      const size=fat*.59,m=side?1:2;
      d.brush(r,m,[size*1.7,size*1.2,size,.6*size,.65*size],[base,vlerp(base,knee,.54),knee,hock,ankle],true);
      d.brush(j===4?S:r,m+1,[size,size*.7,size*.46],[knee,vlerp(knee,hock,.37),hock]);
      const f=d.at(...ankle);
      if(j===1||j===2){
        f.stamp(-3,-2,'..234/.2333344/1233343434/0123222323/0110011001',side?R.ink:r);
        if(!side)f.line(B[3],'4,0 6,1');
      }else{
        f.stamp(-2,-3,'1234/12334/01123/123334/0122334/0112211',side?R.ink:j===0?R.root:S);
        if(j===4||j===3)f.line((j===4?G:B)[side?1:3],'-2,-4 1,-3 3,-4');
      }
    }
  }
  const tail=body.at(-span-4,-2);
  if(j===0)barb(tail,B,[0,1],[-5,-3],[-11,-10+lag*3],4);
  if(j===1||j===3)cord(tail,r,[0,0],j===1?12:25,6,t,.51,5,2,2.19);
  if(j===2){
    const tip=cord(tail,r,[0,0],38,10,t,.76,5,3,3.8);
    tail.brush(s,3,[6,3,.5],[tip,add(tip,-5,-5),add(tip,-7,-11+lag*5)]);
  }
  if(j===4)for(let i=0;i<5;i++)cord(tail,i%2?s:r,[0,i-2],38-i,7,t+i*.55,.55,7,2,2.6+.11*i);
  legs(1);
  const b=span,f=fat;
  body.carve(r,[[-b-f,0],[-b-f+2,-f*.8],[-b,-f-2],[-6,-f+1],[b-4,-f-4],[b+f,-f],[b+f+2,0],[b+f-2,f],[b-3,f+3],[1,f-2],[-b+3,f],[-b-6,f-1]]);
  body.poly(r[3],[[-b-5,-4],[-b,-f],[-3,-f+3],[6,-f+1],[2,-3],[-10,-1],[-14,-4]]);
  d.brush(r,2,[fat*2.4,fat*2.05,fat*1.35],[shoulder,mane,head]);
  if(j===0){
    for(let i=0;i<6;i++)barb(body,i%2?R.leaf:s,[-18+i*6,-4],[-21+i*6,-10],[-26+i*6,-17+(i%3)*2+lag],3.8);
    body.stamp(-10,-4,'o..o...o.o/.o...o.....o/...o...o',B);
    medallion(body,7,-4,J);
  }else if(j===1){
    for(let i=0;i<5;i++){
      const a=body.at(-18+i*7,-6,-.45);
      a.carve(S,'-4,5 -4,-4 1,-10 4,-3 5,5',2);
      a.line(H[3],'-2,-2 -2,-5 1,-9');if(i%2===0)fire(a,1,-7,t+i,H,.58);
    }
    body.line(H[3],'-11,1 -6,0 -2,4 3,-2 7,0');
  }else if(j===2){
    for(let i=0;i<4;i++)body.carve(S,[[-15+7*i,-7],[-9+7*i,-6],[-14+7*i,i%2?1:-2]],1);
    for(let i=0;i<4;i++)barb(body,s,[10,-4+i*3],[6,-2+i*3],[1,1+i*3+lag],3);
  }else if(j===3){
    body.carve(r,'-12,-4 -9,-17 1,-23 12,-24 21,-20 28,-11 24,2 18,8 12,14 12,9 8,16 4,10 -3,12 -1,5 -9,7',3);
    for(let i=0;i<5;i++){
      const x=-14+7*i;
      barb(body,R.ice,[x,-10],[x-3,-18-sin(i)*3],[x-8,-26-i%3*5],4,4);
      body.line(B[2],[[x,-9],[x+2,-6],[x-1,-1]]);
    }
  }else{
    body.carve(s,'-18,-8 -12,-13 4,-11 12,-14 15,-4 8,17 4,14 -1,22 -8,13 -12,17 -14,6 -20,10');
    body.line(G[3],'-18,6 -14,2 -11,12 -7,8 -1,18 4,10 7,13 11,0');
    body.poly(s[3],'-12,-9 -7,-10 -9,5 -10,2');body.poly(s[4],'-4,-10 2,-9 -2,12');
    medallion(body,-5,-6,gl);
    for(let i=0;i<5;i++)cord(d,i%2?s:S,add(mane,1+i,-3-i),19,5,t+i*.32,.54,6,2,3.14);
  }
  legs(0);
  const near=d.at(...shoulder);
  near.carve(j===4?S:r,[[-f,-2],[-f+3,-f],[0,-f-2],[f-2,-f+1],[f,0],[f-3,f*.65],[1,f+2],[0,f-1],[-4,f+1]],j===3?3:2);
  near.line((j===1?H:j===4?G:r)[4],[[-f+4,-3],[0,-f+1],[f-4,-f+3]]);
  muzzle(d.at(...head),p,r,s,gl,len);
  p.tip=add(head,len,1);
  p.live(add(shoulder,0,1),head,7);p.live(head,p.tip,j===3?8:6);
}

// Waders. Two length-constrained neck links drive the peck. The breast
// settles toward the foot before the bill reaches the low line.
export function bird(d,p){
  const {j,t,bob,k,w,l,open,bend,lag,recoil,fall}=p;
  const [r,s,gl,height,neck,length,thick]=[
    [B,C,H,27,16,23,3],[R.fur,R.ochre,H,16,12,14,5],[S,G,J,34,18,24,4],
    [R.jade,R.rose,R.rune,26,16,18,4],[R.ink,B,C,38,22,25,4]][j];
  const x=round(6*l-3*w-3*recoil),y=round(-height+1.5*bob+3*w+fall*height*.45+bend*5+4*l);
  const a=d.at(x,y);
  const head=[x+10+lag+[3,-2,-3,1,6][j]*(1-l)+round((k.reach-length-18)*l)-6*w,
    y-(k.h-height-7)*(1-l)+bob-w*4-3*l];
  const root=[x+6,y-3],elbow=ikp(root,head,neck+1.75,neck+1.75,1).mid;
  p.shift=x;p.lower=round((height+y)+l*(k.h-height-12));p.glow=gl;
  function foot(side){
    const point=p.foot(side,0,6,Math.min(10,height*.35)),tip=add(point,0,-3);
    const hip=add([x,y],side?-3:3,0);
    const hock=ikp(hip,tip,height*.55,height*.53,1).mid;
    d.brush(j===2?G:s,side?1:3,[thick+1,thick-1,thick,thick*.53],[hip,vlerp(hip,hock,.7),hock,tip],true);
    const b=d.at(...tip),v=side?1:3;
    b.brush(s,v,[1,4,3,.7],[[-5,2],[0,0],[6,0],[10,2]]);
    b.line(s[v+1],'1,0 4,-1 8,1');b.line(s[v],'-1,0 3,2');
    if(j===2){d.at(...hock).stamp(-2,-2,'.ded./deafe/dafac/.abc.',s);b.line(G[3],'4,0 4,2 6,2 6,0');}
    if(j===4)d.at(...hock).stamp(-3,-2,'..bcd./bcdeecd/abccdda',s);
  }
  foot(1);
  if(j===3){
    for(let i=0;i<10;i++){
      const u=2.8+i*.224+lag*.05+.09*l;
      const tip=polar([-7,0],u,34+12*sin(i*.38)-5*w),q=vlerp([-7,0],tip,.75);
      tip[1]=Math.min(tip[1],-y-6);
      q[1]=Math.min(q[1]-4,-y-7);q[0]-=2;
      a.brush(i%2?r:R.violet,2,[3,8,5],[[-7,0],q,tip],true);
      a.line(G[2],[[-7,0],q,tip]);
      a.stamp(tip[0]-3,tip[1]-4,'..ded./.d233d/d23#43d/d2#!*3d/.c2#3c/..ccc',r,G,C,R.rune);
    }
  }else if(j===2){
    const key=a.at(-8,-3,-.23+lag*.27);
    key.brush(G,2,[3,4],[[0,0],[-21,0]]);
    key.stamp(-31,-6,'...cdeedc/..dea..bed/.de.....bed/bdb......cdc/bdb......cdc/.cdc....cdc/..cde..cdb/...abcdda',r);
  }else for(let i=0;i<4;i++)barb(a,i%2?s:r,[-5,-4],[-14,-3+i*2],[-28+i*2,-8+i*4+lag*4],3);
  d.brush(r,2,[10,7,6,6,7],[root,vlerp(root,elbow,.57),elbow,vlerp(elbow,head,.65),head],true);
  if(j===4||j===0)for(let i=0;i<4;i++){
    const q=vlerp(elbow,head,.2*i);
    barb(d,s,q,add(q,-3,-2),add(q,-8,-6+lag*3),2);
  }
  if(j===1){
    a.carve(r,'-19,-3 -17,-10 -10,-15 3,-14 13,-9 18,-4 17,2 12,10 4,12 -6,10 -16,6',3);
    a.poly(B[3],'3,-11 13,-7 17,-1 15,5 10,9 4,8 -3,4');
    a.stamp(6,-1,'..cdc/..efe/.deeed/.deeed/cdddddc/...b',r);
  }else{
    a.carve(r,'-20,-7 -7,-12 3,-12 11,-9 15,-4 14,3 10,8 1,9 -9,4 -14,-2',3);
    a.brush(s,2,[4,3,1],[[6,-7],[9,0],[7,7]]);
  }
  foot(0);
  const wing=a.at(1,-4,-lag*.1+.53*w-.35*l);
  wing.carve(j===2?G:r,'-20,-2 -10,-7 -2,-7 5,-4 5,0 0,5 -8,4 -13,2 -20,3 -16,0',3);
  for(let i=0;i<4;i++)barb(wing,i%3?r:s,[-1,-4+i*2],[-9,-4+i*2],[-20+i*2,-6+i*3],2.2);
  if(j===2)medallion(wing,-6,-4,J);
  const b=d.at(...head);
  if(j===0){
    cord(b,C,[-3,-5],26,6,t,.49,4,3,3.27);
    b.stamp(-9,-9,'...DDDEEEE/..DDEEFEEEEED/.D334455555544/233444334433444/12333100#!+*#334/112334311##12334/12234444444332/..1233444432/..11112233',r,s,C,H);
  }else if(j===1){
    b.stamp(-10,-12,'..cdeedc..ddef/..bedccddcddbb/...ad24444443a/..233455555544/.23444555433444/1233344331112334/1233320##!+*#234/0122331##!!+#334/..1223321112334/..1123344443321/...11233444321/....011122223',r,s,C,H);
    b.stamp(-12,-17,'....DDEEEEDDC/...CDDEEEEEEDD/..CDDEEEEEEEEED/.CDDCCCDDEEDDCCDC/bccdeeffffeeeedddc/..aaaabbbbbbbbba',r);
    b.brush(C,3,[4,5,2],[[6,3],[7,10],[4,12]]);
  }else if(j===2){
    b.carve(S,'-11,0 -7,-10 -1,-13 6,-10 10,-4 8,2 -1,6 -8,4');
    b.stamp(-9,-9,'..cdeeeedc/.cde34444edd/.cd33###333ed/cd23#!+*#334dc/cd23#!++#334dc/.cd333##333dc/..ccdeeeeedc/....1122211',S,G,C,J);
    b.line(G[3],'-6,-10 -12,-17 -16,-17 -16,-12 -10,-12');
  }else if(j===3){
    for(let i=-1;i<=1;i++){
      const end=cord(b,G,[0,-5],14,4,t,.22,1.6,3,-2+i*.55);
      b.stamp(end[0]-2,end[1]-2,'.DE./DFFE/.ED.',r,s,s);
    }
    b.stamp(-8,-9,'...3444444/..345555544/.34443333444/2333311##133/123421#!+*#33/1233421##123/012234455544/.1223333443',r,G,C,gl);
    medallion(b,0,3,gl);
  }else{
    b.carve(B,'-11,-5 -8,-12 -2,-15 7,-11 10,-5 8,1 -1,2 -7,6 -10,1',3);
    b.stamp(-9,-10,'..23344445554/.2334433334454/123321111144444/123310##!+*#333/123211##!!#233/12233321002333/..11122233333/....12233221',B,G,C,C);
    cord(b,r,[-7,-10],25,6,t,.44,6,2,2.59);
    b.brush(C,3,[2,3,.7],[[-6,-4],[-8,6],[-12,16]]);
  }
  const reach=length,dy=j===1?5:j===4?8:1;
  const tip=add(head,reach,dy+5*l-4*w);
  const beak=j===4?S:j===0?R.steel:j===3?G:s;
  d.brush(beak,2,[5,3,.8],[add(head,4,1),add(head,length*.6,2+dy*.44+7*open),add(tip,-1,2+8*open)]);
  d.brush(beak,3,[j===1?10:6,j===1?9:4,j===1?3:1],[add(head,5,-2),add(head,length*.65,-3+dy*.46+2*l),tip],true);
  if(j===2)d.line(G[4],[add(tip,-6,0),add(tip,-6,3),add(tip,-3,3),add(tip,-3,0)]);
  d.line(beak[5],[add(head,6,-4),add(head,length*.68,-4+dy*.46+2*l)]);
  p.tip=tip;
  p.live(add(root,0,2),head,5);p.live(head,tip,5);
}

import {R,K,B,G,S,H,C,J,sin,cos,tau,PI,round,clamp,lerp,ikp,add,polar,vlerp,barb,fire,cord,eye,medallion,tooth} from './ink.mjs';
// Five little liabilities. The pot pours from its spout, the purse
// unrolls its tongue and the shell animal tilts its saw on a stalk.
export function small(d,p){
  const {j,t,bob,k,w,l,open,recoil,fall,bend,lag}=p;
  const [r,s,h]=[[C,G,10],[R.ember,H,8],[R.fur,B,12],[R.porcelain,R.royal,14],[S,R.jade,13]][j];
  const x=round(3*l-2*w-2*recoil),y=round(-h+1.6*w+fall*4+bend*2+bob*.7);
  p.shift=x;p.lower=y+h;p.glow=s;
  const a=d.at(x,y),pour=-.18*lag-.32*w+.17*l;
  function feet(side){
    for(const end of [-1,1]){
      const [fx,fy]=p.foot(side,end*(j===1?8:6),3,3,end===1?8:0);
      const root=[x+end*5,y+2],foot=[fx+end*2,fy-2];
      const {mid}=ikp(root,foot,h*.51+(j===1?2:1),h*.55+(j===1?2:1),-end);
      d.brush(j===3?G:r,side?1:3,[4,3,1.8],[root,mid,foot],true);
      d.line(side?r[2]:s[3],[foot,add(foot,2,0),[foot[0]+3,fy-1]]);
    }
  }
  if(j!==4)feet(1);
  if(j===0){
    a.brush(G,2,[2,2,1],[[-6,-4],[-13,-9],[-18,-6+lag*2]]);
    a.stamp(-21,-8+lag*2,'.de./dcef/dbee/.bc.',r);
    a.carve(r,'-10,3 -9,-2 -6,-6 4,-7 10,-2 11,4 7,7 0,8 -7,7');
    a.stamp(-9,-4,'..ccddddeefedc./.db1112223cdbc/ca123234433..ba/b.22323443...ba/..12233443...a./..0122333...a/..001122..ba',r);
    a.stamp(-4,-10,'.de...de/dffe.deff/.cbccdcba/..abcca',r);
    eye(a,2,-4,J);
  } else if(j===1){
    const tip=cord(a,r,[-7,0],22,6,t,.83,6,3,3.35);
    fire(a,...tip,t,H,.8);
    a.carve(r,'-13,1 -9,-3 1,-4 10,-2 10,4 1,5 -9,4');
    for(let n=0;n<4;n++)barb(a,H,[-9+n*4,-2],[-11+n*4,-5],[-13+n*4,-6-n+lag],1.7);
    a.stamp(3,-7,'...34444../..34455554/.2334113344/1231!+*01444/2231!+01455a/12331133432/11223oooow/..1111111',r,G,C,J);
  } else if(j===2){
    a.stamp(-15,-7,'..23./.2444/345554/23442/.112',B);
    a.carve(r,'-11,1 -10,-6 -5,-9 1,-8 8,-3 6,7 -4,8 -12,6');
    a.stamp(-9,-6,'..4554/.344443/2333243/232112/12...1',r);
    for(const side of [-1,1]){
      const b=a.at(5+side*2,-6,side*.32-.42+lag*.12-l*.48);
      b.carve(B,'-2,0 -3,-9 -2,-15 0,-18 2,-14 2,-6 1,0');
      b.brush(C,3,[2,1],[[0,-3],[-1,-14]]);
    }
    a.stamp(0,-10,'..3455444/.2344455554/.1343301444/12320!+*134/22330!!01454/..123301111a/...12334555/...012344w/.....011',B,G,C,C);
    a.line(B[4],'9,-4 17,-6');a.line(B[3],'9,-4 16,-3');
  } else if(j===3){
    a.brush(G,3,[3,3,2,3,4],[[-7,-3],[-14,-6],[-17,-3],[-15,2],[-7,5]],true);
    a.carve(r,'-10,-2 -7,-6 6,-6 10,-4 12,0 11,5 7,8 -6,8 -11,5 -12,1',3);
    a.stamp(-9,-4,'..34455555544/.2445555555544/223344555##544/233cc345#!*#54/33bdecc5#!#554/23cbaad345554/.3cbcc445554/..3cc345544/..bbcccccbb',r,s);
    const b=a.at(7,2,pour);
    b.brush(r,3,[6,5,3,5],[[0,0],[6,0],[10,-6],[14,-7]],true);
    b.line(G[4],'12,-9 15,-6');
    const lid=a.at(-7,-6-4*open,-.5*open);
    lid.stamp(-1,-7,'......de/.....dffe/......bb/...34455554/.234444455544/bccddeeeffeeedc',r);
  } else {
    a.brush(s,2,[4,9,7,5],[[-20,9],[-6,8],[7,8],[15,-3-l*3]]);
    a.brush(s,3,[3,2],[[14,-1],[18+lag*2,-11]]);
    eye(a,16+lag*2,-13,H);
    for(let m=0;m<11;m++){
      const u=tau*m/11+.15*lag+open*1.4;
      const e=polar([-3,-1],u,11);
      a.brush(S,2,[5,4,1],[polar([-3,-1],u,7),e,polar([-3,-1],u+.19,16)]);
      barb(a,S,polar([-3,-1],u,8),e,polar([-3,-1],u+.19,17),3,4);
      a.line(S[3],[polar([-3,-1],u,8),polar([-3,-1],u+.05,14)]);
    }
    a.carve(r,'-15,-5 -11,-11 -5,-14 2,-13 8,-8 10,0 7,7 1,10 -9,9 -15,4');
    a.stamp(-12,-11,'......dddeeee/....cd3333445ed/..bc23333334445d/.bc23321abccd345d/.c2321bc3455dd345/c2231bd444554cd34/c2231c44322334d34/b2231c44112d34d33/b2231b3313ed34d33/.b231ab233334dd32/.b2321abccccdd332/..b2232111112233/...a12333333333/.....abbbbbba',S,G);
    const wave=sin(t*2);
    d.brush(s,2,[3,6,4,6,3],[[-20+2*lag,-2],[-13,-4-wave],[lag*4,-3],[10,-4+wave],[17,-2]]);
    d.line(s[4],[[-17,-4],[-10,-4-wave],[-3,-4],[8,-4+wave],[14,-4]]);
  }
  if(j!==4)feet(0);
  const root=j===3?add(polar([x+7,y+2],pour,14),7*sin(pour),-7*cos(pour)):[x+[6,10,8,18,13][j],y+[2,0,0,-4,0][j]];
  const tip=[root[0]+5+(k.reach-5-root[0])*l,root[1]+2*lag-(j===3?0:5)*open];
  p.tip=tip;
  const q=vlerp(root,tip,.47);q[1]+=3*open;
  const tongue=[R.gut,H,C,R.ice,S][j];
  if(open>.2||l>.1||j===0||j===4){
    d.brush(tongue,3,[5,4,2],[root,q,tip],true);
    if(j===4)barb(d,S,q,add(tip,-1,-2),add(tip,5,-5),3,4);
    else if(j===3||j===1)fire(d,...tip,t,tongue,.6);
    else d.stamp(tip[0]-1,tip[1]-2,'..34/.345/2345/.32',tongue);
  }
  p.live(root,tip,5);
}

// Local wing planes at an articulated shoulder, carpus and primary tips.
function wingPlane(d,p,far,r,s){
  const {j,t,walk,l,w,lag}=p;
  const beat=sin(t*(walk?2:1)-.28*far),back=far?1:-1;
  const shoulder=[far?-2:-6,-2],span=[20,33,31,18,24][j];
  const u=beat*.88-.46-.5*w+.92*l;
  const elbow=add(shoulder,back*span*.36*cos(u),span*.36*sin(u)-4);
  const wrist=add(elbow,back*span*.38*cos(u-.2),span*.38*sin(u-.2));
  const base=far?1:2;
  if(j===3||j===0){
    for(let i=1;i>=0;i--){
      const a=u+i*.71;
      const tip=add(shoulder,back*(span+8-i*5)*cos(a),sin(a)*(span+8)-4);
      const q=vlerp(shoulder,tip,.72);
      d.carve(i?s:r,[shoulder,add(q,back*4*sin(a),-6*cos(a)),add(tip,0,-3),tip,add(q,0,4)],base);
      d.line((i?r:s)[base+1],[shoulder,q,tip]);
    }
    return;
  }
  const tips=[];
  const n=j===1?5:7;
  for(let i=0;i<n;i++){
    const f=i/(n-1),a=u+.24+f*1.4+lag*.26;
    const root=vlerp(wrist,shoulder,f),len=(span*.72+3)*(1-.39*f);
    const tip=add(root,back*len*cos(a),len*sin(a)+f*5);
    tips.push(tip);
  }
  const contour=[];
  for(const [i,tip] of tips.entries()){
    if(i)contour.push(vlerp(vlerp(tips[i-1],tip,.5),shoulder,j===1?.23:.26));
    contour.push(tip);
  }
  d.carve(r,[shoulder,elbow,wrist,...contour],base);
  for(let i=0;i<n;i++){
    const q=vlerp(wrist,shoulder,i/(n-1)), tip=tips[i],c=vlerp(q,tip,.63);
    if(j===1){
      d.brush(s,base,[2,2,1],[q,add(c,-back*2,-2),tip]);
      if(i>0){
        const [x,y]=vlerp(c,tips[i-1],.31);
        d.stamp(x-3,y-2,'..bc./.baac/ba#abc/.aaba/..ab',r,far?r:s);
      }
    }
    else{
      barb(d,i<2?s:r,q,c,tip,3.1,base+1);
      if(j===4)d.line(G[base+1],[c,tip]);
    }
  }
  d.brush(r,base+1,[7,6,4,1],[shoulder,elbow,wrist,tips[0]]);
}
export function wing(d,p){
  const {j,t,bob,w,l,lag,recoil,fall}=p;
  const [r,s,gl]=[[R.violet,G,H],[R.storm,J,J],[C,H,H],[R.ice,B,R.necro],[R.jade,R.rose,R.rune]][j];
  const x=round(5*l-3*w-4*recoil),y=round(-p.k.h/2+2*bob+6*fall);
  p.shift=x;p.glow=gl;p.lower=y+p.k.h/2;
  const a=d.at(x,y);
  wingPlane(a,p,1,r,s);
  if(j===0){
    a.brush(r,3,[2,6,8,6],[[-11,6+lag*3],[-6,3],[-2,2],[4,-3]],true);
    for(let i=0;i<3;i++)cord(a,G,[-3+i*3,3],9,3,t+i,.65,1.4);
    a.stamp(-1,-12,'....e/...cdc/..bdcde/.bcdefec/abccddddc/a11111111/12!+*0!+*/.20!0011/..122233/...abbc',r,G,C,J);
    barb(a,G,[5,-6],[12,-5],[23,-2+3*lag],2);
  }else if(j===1){
    const end=cord(a,r,[-6,2],46,9,t,.55,6,3,2.56);
    a.stamp(end[0]-3,end[1]-2,'..34/.345/234/23/2',J);
    a.carve(r,'-14,-2 -6,-8 4,-7 13,-2 17,2 9,5 0,6 -6,3',3);
    a.stamp(5,-4,'..34444/.33##445/22#!+*#34/122###333/012333344/..abbbccdd',r,s,C,J);
    for(const i of [0,1])cord(a,s,[11,2],15+i*4,5,t+i,.63,2,3,1.3);
  }else if(j===2){
    for(let i=0;i<4;i++)barb(a,i%2?r:s,[-4,0],[-13,5+i],[-23+i*3,6+i*3+lag*4],3);
    a.brush(r,3,[4,14,9],[[-10,3],[0,1],[5,-5]]);
    a.stamp(-2,-5,'...2344/..234455/.23445554/234445545/23344545/1233444/.12233',B);
    a.stamp(1,-13,'...344444/...34555554/.23444333445/233321!+*#333/12332111#cdeef/11234123abccde/..12445..aacd/...2234....a',B,G,C,J);
    for(const i of [-1,1])a.line(G[3],[[i*3,5],[i*3-2,10],[i*3+1,11],[i*3+2,9]]);
  }else if(j===3){
    a.carve(B,'-10,-6 -7,-11 -2,-10 4,-12 9,-9 10,-4 6,3 6,9 4,13 2,6 -1,4 -5,12 -7,9 -7,3',3);
    a.stamp(-6,-7,'344555544444/234455544554/122234432223/1#!*#22#!+*#/2#!!#22#!!#/33##3444##/2334444433/.233333332',B,G,C,gl);
    for(const i of [-1,1])cord(a,R.gut,[i*5,8],9,3,t+i,.6,2,3,1.7);
  }else{
    a.carve(r,'-12,1 -7,-4 2,-8 9,-4 10,2 5,7 -1,8 -8,4',3);
    a.stamp(0,-11,'....DE./..DEEED/.2DCCCDD/234443333/12334#!*#4/23323444bdeee/1232345abcc/..2233445',r,G,s,H);
    for(let i=0;i<3;i++)barb(a,i===1?s:r,[-6,1],[-14,3+i*3],[-25+i*2,5+i*5+lag*4],3);
  }
  wingPlane(a,p,0,r,s);
  if(j===4){
    for(let i=0;i<=8;i++)a.stamp(5-i*2,5+i+sin(i*PI/8)*5+lag*i*.35,'de/bc',G);
    medallion(a,-13,14+lag*2,gl);
  }
  p.tip=[x+[22,15,13,8,13][j],y-(j===1?-2:4)];
  if(w>.3)fire(d,...p.tip,t,gl,.65*w);
}

// Ambush predators. A two-link stem unfolds from a fixed root ball. The
// fleshy outer lip follows the jaw, independently of the skull and frill.
export function root(d,p){
  const {j,t,w,l,bob,k,open,lag,fall,recoil}=p;
  const [r,s,gl]=[[R.leaf,C,H],[S,R.jade,J],[R.violet,B,R.rune],[R.gut,C,H],[R.leaf,R.ember,R.necro]][j];
  const h=k.h-11,base=[0,-10],x=round(6+3*lag-10*w-6*recoil+(k.reach-24)*l);
  const y=round(-h+(h-24)*l+9*w+fall*20-2*bob);
  const head=[x,y],mid=ikp(base,head,(k.reach-14)*.52,(k.reach-14)*.52,-1).mid;
  const q=vlerp(base,mid,.71),v=vlerp(mid,head,.22),a=d.at(x,y);
  p.lower=clamp(y+h,0,k.h-16);p.glow=gl;
  const path=[base,q,v,vlerp(v,head,.5),head];
  d.brush(r,2,[12,10,9,8,11],path,true);
  d.brush(j===3?C:s,2,[3,3,3,2,3],path.map(([u,z])=>[u+2,z-2]));
  for(let i=0;i<4;i++){
    const [u,z]=vlerp(q,head,i/5),at=d.at(u,z);
    if(j===0||j===4)barb(at,r,[0,1],[-6,-1],[-11,-8+sin(i+t)*3],3);
    if(j===3)at.stamp(-3,-5,'..2334/1233455/23322344/1221111',r);
  }
  if(j===0){
    for(let i=0;i<6;i++){
      const b=a.at(-3,0,1.14+i*.73+open*(i-2)*.14);
      b.carve(i%2?s:R.rose,'0,-3 7,-7 15,-7 22,-4 19,0 21,4 12,6 5,5 0,2');
      b.brush(C,4,[2,1],[[4,0],[16,-2]]);
    }
    a.carve(s,'-12,-2 -8,-10 0,-13 12,-10 17,-5 10,-1 -1,2 -10,5');
    a.stamp(-6,-10,'...34555445/..34454333444/2344311###1433/134311#!+*#123/122321#!+#112/..11231111222',s,G,C,H);
  }else if(j===1){
    for(let i=0;i<4;i++)cord(a,J,[-6-i,-6+i*3],12+i*2,5,t+i,.7,3,2,3.4);
    a.carve(s,'-12,-1 -11,-8 -4,-13 6,-14 12,-9 15,-3 7,0 -1,4 -7,6');
    a.stamp(-6,-12,'...23444.../...34555544/.2344###3344/2334#!!+*#344/1233#!++*#344/11224#!!#223/..1122333344',s,G,C,H);
    a.line(J[4],'2,-4 7,-4 10,-6 13,-5');
    d.brush(G,2,[2,2,2,2],[[-13,-11],[-10,-24],[6,-27],[12,-13]],true);
  }else if(j===2){
    for(let i=0;i<4;i++){
      const b=a.at(-3,-2,-2.2+i*.38+lag*.08);
      b.carve(i%2?B:R.gown,'0,0 7,-4 18,-4 30,0 15,3 11,1 10,4 4,3');
      b.line(G[2],'1,0 23,0');
    }
    a.stamp(-8,-10,'....ddeedc/..cde5433dc/..d5544433dc/.c444422233ddd/ab431#!+*#4bdefe/ab331#!+##3abccdefe/ab2334122233abccccccdd/.ab3344432221..aabbbbcde/..012221111......aabbcde',B,G,C,R.rune);
  }else if(j===3){
    a.carve(r,'-13,3 -14,-6 -10,-11 -1,-14 6,-12 11,-7 17,-6 19,-1 2,1 -7,6');
    a.stamp(-10,-11,'...23344455533/.12344111124443/22331##!+*#12334/13431##!++#123345/13444311123333222/1134444443311223/01234433211DEDDCCDD/..1111122233ABC',r,G,C,H);
    for(let i=0;i<3;i++)a.brush(B,2,[4,3,.4],[[-8-i*2,-6+i*3],[-14-i*3,-12+i*3],[-15-i*4,-19+i*4]]);
  }else{
    a.carve(B,'-12,-6 -8,-14 7,-14 13,-5 10,5 2,8 -9,5',3);
    a.stamp(-8,-8,'..3333445555554/..3223333444433/21#!+*##333##!+/12#!!##33433#!!/322112333343322/43322233344433',B,G,C,gl);
    const cap=a.at(-1,-8,.07*lag-.19*l);
    cap.carve(s,'-24,3 -22,-3 -13,-11 -9,-16 -2,-19 7,-18 14,-12 16,-6 22,-2 24,2 11,0 0,1 -12,0',3);
    cap.stamp(-12,-12,'.........oo.../..o.....owwo.....o/..wo.....oo.....ow/..o.............o/......oww/.....owwwo/......ooo',s);
    cap.line(B[3],'-22,2 -12,-1 4,-2 22,1');
    cap.poly(B[3],'-20,1 -11,0 2,-1 16,0 12,3 0,4 -13,4');
    for(let i=-3;i<=3;i++)cap.line(B[2],[[i*4,0],[i*3,3]]);
    a.stamp(-6,-5,'##!+*##...##!+#/.###.......###',B,G,C,gl);
    cap.stamp(-5,-24,'e....f....e/ed..ded..de/deccdeccced/.ccccccccc/.deedfdeed/.bcccccccb',s);
  }
  const mouth=a.at(-5,0);
  mouth.poly(K,[[0,-2],[18,-3],[16,3+7*open],[4,5]]);
  mouth.brush(C,3,[4,3,1],[[3,2],[10,3+5*open],[16,3+6*open]]);
  if(j===0)for(let i=0;i<4;i++)tooth(mouth,5+i*4,-2,i===3?6:3);
  if(j===1)mouth.stamp(3,-3,'BCCDDDEDDDDDEED/BoBoBoBwoBooBoo/.o.o.o..o..o',r);
  if(j===2)for(const i of [7,16])mouth.brush(B,3,[3,2,1],[[i,-3],[i+1,2],[i-1,6+open*2]]);
  if(j===3)tooth(mouth,8,-2,3);
  if(j===4)mouth.stamp(3,-2,'..oo.ooo...oo/..o...oo...oo',B);
  const chin=mouth.at(0,1,.48*open);
  chin.carve(j===2?G:j===4?B:s,'-1,0 4,2 13,2 21,0 17,4 8,7 1,5 -3,3');
  if(j===3)for(let i of [4,13])chin.brush(B,3,[4,3,1],[[i,3],[i+6,0],[i+9,-8]],true);
  if(j===0||j===4)tooth(chin,14,2,-3);
  if(j===1||j===3){
    const shell=j===1?R.drowned:G;
    d.carve(shell,'-16,-15 15,-15 13,-3 10,0 -12,0',3);
    for(const n of [-15,-5])d.brush(j===1?G:S,3,[3,3],[[-16,n],[15,n]],true);
    d.stamp(-7,-13,'c.1112c3334.5/c.1122c3334.5/c.1122c3334.5/c.1122c3334.5',shell);
    if(j===3)for(let i=0;i<3;i++)cord(d,r,[6*i-5,-14],12,5,t+i,.65,4,2,-1.8);
  }else{
    for(let i=-3;i<=3;i++){
      const b=d.at(i*3,-3,i*.44+sin(t+i)*.06);
      b.carve(i%2?r:j===2?R.violet:R.leaf,'-2,2 -5,-8 -3,-15 1,-19 3,-11 4,-6 2,2');
      b.line(r[4],'0,1 -1,-9 0,-15');
    }
    d.brush(r,2,[3,10,8,3],[[-19,-2],[-7,-5],[7,-4],[19,-2]]);
    if(j===4)for(let i of [-1,1])d.stamp(14*i-4,-12,'...DDDD/..DDEEDD/.DDooEEDD/CDDDDDDDDC/..a344a/...24/...24/...34',B,G,s);
  }
  p.tip=add(head,14,-2);
  p.live(q,v,5);p.live(v,head,5);p.live(head,p.tip,7);
}

// Processional spirits. The hanging threads have individual lengths and a
// delayed wave from the collar, with separate front and back rows.
export function drift(d,p){
  const {j,t,bob,w,l,lag,recoil,fall}=p;
  const [r,s,gl]=[[R.gown,B,R.rune],[R.jade,G,J],[R.ice,G,R.spark],[R.ghost,R.violet,J],[R.violet,R.rose,R.rune]][j];
  const x=round(6*l-4*w-4*recoil+lag*2),y=round(-p.k.h*.64+3*bob+6*fall);
  const a=d.at(x,y);
  p.shift=x;p.lower=round(bob*3);p.glow=gl;
  function tassel(i,n,length,width,r,shade,phase=0){
    const root=[i*n,4-Math.abs(i)],ang=1.64-i*.24+.32*l;
    return cord(a,r,root,length,8,t+i*.52+phase,.76,width,shade,ang);
  }
  if(j===0){
    for(let i=-2;i<=2;i++)tassel(i,4,24,4,s,1);
    for(let i=-3;i<=3;i++){
      const b=a.at(0,3,i*(.42+w*.09)-.22*l);
      b.carve(i%2?r:R.gown,'-2,0 -6,-13 -5,-19 -1,-24 3,-23 6,-18 5,-11 2,-1',3);
      b.brush(B,2,[1.4,2],[[0,-4],[-2,-20]]);
    }
    a.carve(B,'-12,-5 -8,-11 0,-14 6,-13 12,-8 12,0 6,6 -5,6 -10,3',3);
    a.stamp(-8,-10,'...3445555554/..344555555544/.34444555555544/234433344455554/2332###233#1233/123#!+*#32#!+#3/1332##23333##33/.2344334433333/..2233ABCCB33/...123344433',B,G,C,gl);
    a.brush(r,3,[4,10,4],[[-21,-1],[0,9],[19,1]],true);
    for(let i=-2;i<3;i++)a.stamp(i*5-2,8-Math.abs(i)*2,'.ow./owwo/.oo.');
  }else if(j===1){
    const q=cord(a,G,[0,-10],21,6,t,.73,2,3,-1.9);
    fire(a,...q,t,J,.72);
    for(let i=-2;i<3;i++)tassel(i,4,27-i*2,4,J,2);
    a.carve(r,'-15,8 -12,-6 -7,-12 0,-14 9,-11 13,-5 16,7 8,11 1,8 -7,11');
    a.stamp(-9,-11,'......ccdeed/....cd34455ed/...c323345554d/..c32345555554d/.c3234455555544d/c323434555554454d/c323434455544454d/c323344455544454d/c323344555554454d',J,G);
    a.stamp(-9,-3,'acccccccccccccccca/.b##!+*##a##!+*#b/..b#!!##cac#!!#b/..b####ccdcc###b',r,G,C,H);
    a.line(G[4],'-14,8 -7,10 0,7 9,10 14,7');
  }else if(j===2){
    for(const i of [-1,1]){
      const end=cord(a,S,[i*13,4],27,7,t+i*.4,.48,2,3);
      a.at(...end).stamp(-4,-1,'..cdc./.cdedc/bc111cb/bc1+1cb/bc1+1cb/bc111cb/.bbbbb',S,G,C,H);
    }
    a.carve(r,'13,-21 4,-15 1,-9 0,-3 3,6 9,10 19,11 11,17 2,19 -10,16 -18,9 -21,1 -19,-9 -12,-17 -3,-21 7,-22',3);
    a.poly(r[2],'-18,0 -13,8 -5,12 4,12 11,15 0,17 -10,14 -16,8');
    a.stamp(-13,-11,'..34445555544/.334555544333/123344322233/122233##!+*#/223331#!!+#4/.234443332355/...344332345554/....234443223/....23444555/....1233CCC/.....12334554/......123334',r,G,C,H);
    a.stamp(-19,-3,'..bc../.bded./.cffec/.bdecb/..bc..',r);
    fire(a,10,-3,t,gl,1.18);
  }else if(j===3){
    for(let i=-3;i<=3;i++)tassel(i,3,35-Math.abs(i)*3,7,i%2?s:r,i%2?2:1);
    for(const i of [-1,1]){
      const b=a.at(i*7,0,-i*(.5+openArm(p)));
      b.carve(s,'-6,1 -4,-4 2,-6 5,2 7,17 4,14 2,23 -1,17 -6,24 -4,10');
      b.stamp(-2,14,'..34/.345/23445/2.4.4/..4.4/..4',B);
    }
    a.carve(s,'-15,14 -11,-2 -12,-10 -6,-18 3,-22 12,-17 13,-6 10,2 14,15 3,9 -7,12');
    a.stamp(-6,-15,'.....234543/....23445443/...2333334443/..23111112333/.2311#!+*#1!+/231001!!#101/230001233344/230000133233/2300a111cc3/2300acbccc/130.abbcba/1...aaaa',r,B,C,J);
    a.stamp(-11,-6,'deb...dd/..ccbbcc/..bcc..ed/..cdc...de/..aba',r);
    medallion(a,-1,4,gl);
    cord(a,B,[-8,-12],33,8,t,.57,2,3,2.1);
  }else{
    for(let i=-3;i<=3;i++)tassel(i,3,32-Math.abs(i)*3,7,r,2);
    a.carve(r,'-14,3 -13,-9 -8,-17 1,-20 10,-17 14,-8 12,3 7,10 -5,9',3);
    a.stamp(-12,-7,'..233334444334445554/.2344##2333333##44554/2333#!+*#2333#!+*#344/2333#!++#2333#!++#344/12332###333444###444/012233344455554444/..123333344444333/.12443322111234443',r,G,C,H);
    a.stamp(-11,-27,'d.........e.........d/ee...e...ded...e...ee/.ed.ded..efed.ded.de/.decceccceedcccecced/..cdedcdeffedcdedcd/..bcdeedcCCcdeedcb/..abccddcDEcddccba/...bcddeefeedddcb',r);
    for(let i of [-1,1])tassel(i,5,35,6,s,3,i);
    a.stamp(-2,0,'..cded../.cdeffe./cdeeeddb/bccbaabc/.ab...bc',r);
  }
  p.tip=[x+[11,13,11,8,7][j],y+[0,3,-3,-5,3][j]];
  if(w>.15)fire(d,...p.tip,t,gl,w);
}
function openArm(p){return p.w*.32+p.l*.83+p.lag*.14}

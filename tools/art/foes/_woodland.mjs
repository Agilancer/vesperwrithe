// Gallowswood. All measurements are in game pixels and all colours come from the game's ramps.
import {FOES_BEASTS as B, PHOBOS as P, HERO as H, INK} from '../palette.mjs';
import {tube, ball, stamp, add, mid, dv} from './_wild.mjs';
import {solve,LEN} from './_lycan_rig.mjs';
const round=Math.round, A=(q,x,y)=>[q[0]+x,q[1]+y], poly=(L,c,...pts)=>L.poly(pts,()=>c);
const flame=B.ember, ivory=B.tusk, moss=B.leaf, wood=B.bark;
const face=(L,q,rows,ax,ay,R,more={})=>stamp(L,rows.join('\n'),{...R,...more},[ax,ay],q);
function spray(L,q,r){
 const [x,y]=q;
 for(let i=0;i<5;i++){
  const a=A(q,(i-2)*r*.46,-Math.sin(i*.86)*r*.48);
  ball(L,a,r*.52,r*.39,moss,{bias:-.08});
  for(let d of [-1,1])poly(L,moss[3+(i%3)],A(a,-2,-1),A(a,3,0),A(a,d*r*.45,r*.6));
 }
 tube(L,[A(q,-r,-2),A(q,-r+1,r*.7),A(q,-r-1,r+1)],[2,1.7,.7],moss);
}
function yew(F,p){
 const fall=p.fall||0, phase=(p.step||0)*Math.PI*2, sway=Math.sin(phase), h=fall*44+Math.abs(sway)*2;
 const C=[p.lean,-48+h],base=[-3,-25+fall*19],crown=A(C,0,-16+fall*12);
 const log=(L,a,w,d=0)=>tube(L,a.map(q=>F.P(q)),w,wood,{bias:d,pat:(s,u)=>Math.abs(s+.33+Math.floor(u/6)%2*.11)<.09?-2:0});
 function foot(s){
  let x=s*11+3.6*(1-2*Math.acos(Math.cos(phase*s+(s<0?Math.PI:0)))/Math.PI), y=-Math.max(0,-s*sway)*6;
  const k=[x+5,-15+fall*10+y*.4],f=[x,y-3];
  F.part((L,T)=>{
   log(L,[base,k,A(f,-2,-4),f],[15,13,9,12],s*.07);
   for(let i=-1;i<=1;i++)log(L,[A(f,i*3,-3),A(f,i*7+2,-1),A(f,i*10+4,2)],[6,4,1]);
  },{sep:INK});
 }
 function arm(s){
  const lift=p.arms, slam=p.slam;
  const a=A(C,15*s,0),e=slam?[s<0?19:40,-31]:A(a,s*11+lift*10,16-lift*35);
  const b=slam?[s<0?39:62,-10]:A(e,5+lift*16,16-lift*40);
  F.part((L,T)=>{
   log(L,[a,e,b],[12,9,13],s>0?-.11:0);
   log(L,[e,A(e,7*s,-6),A(e,6*s,-13)],[5,3,1]);
   ball(L,T(b),8,8,wood);
   for(let i=-1;i<=1;i++){
    const dir=lift>.6&&!slam?-1:1;
    log(L,[A(b,i*4,0),A(b,i*5+2,dir*(7-i*i)),A(b,i*5+6,dir*(11-i*i)),A(b,i*5+8,dir*8)],[5,4,2.5,1]);
   }
   spray(L,T(A(a,0,-4)),7);
  },{sep:INK});
 }
 foot(1);arm(1);
 F.part((L,T)=>{
  for(let s of [-1,1]){
   const a=A(crown,20*s,-11),b=A(a,4*s,-14),c=A(a,15*s,-6);
   log(L,[C,A(crown,11*s,4),a,b,A(b,5*s,-6)],[14,10,7,4,1]);
   log(L,[a,c,A(c,4*s,-9)],[5,3,1]);
   log(L,[b,A(b,-7*s,-2),A(b,-10*s,-10)],[4,2,1]);
   spray(L,T(c),8);spray(L,T(A(b,2,-3)),7);
  }
  log(L,[base,A(C,-3,10),C,crown],[22,28,34,22]);
  for(let i=-2;i<=2;i++)log(L,[A(base,i*4,6),A(C,i*5+1,13),A(C,i*6,5),A(crown,i*4,-3)],[3,6,5,2],i*.025);
  const q=T(A(C,3,-2));
  face(L,q,[
  '...443322344555554432..',
  '.24565543233445666554..',
  '..1234565432345543211..',
  '...100012343443100001..',
  '...10aab0013310baaa01..',
  '...120cdba0210bdcc01...',
  '....21000a131a00012....',
  '...43221124542112343...',
  '..543345334653445543...',
  '..321023223332320123...',
  '...21000211112000123...',
  '...321a00000000a012....',
  '....32aba0aa0aba13.....',
  '.....3100aba00123......',
  '....34321101123443.....',
  '....23455433455432.....',
  '.....133454343321......',
  '......23.343.32........',
  '.......2..3..2.........'],11,8,wood,{a:flame[2],b:flame[3],c:flame[4],d:flame[5]});
  spray(L,T(A(crown,-4,0)),10);
  log(L,[A(crown,2,0),A(crown,0,-12),A(crown,5,-18)],[8,5,1]);
  log(L,[A(crown,0,-9),A(crown,-7,-12),A(crown,-8,-17)],[5,3,1]);
  for(let i of [-1,0,1])log(L,[A(C,3+i*5,7),A(C,2+i*4,14),A(C,5+i*4,20-i*i*4)],[4,3,1]);
 });
 foot(-1);arm(-1);
 if(p.dust)F.part((L,T)=>{for(let i=0;i<6;i++)log(L,[[45+i*6,-1],[41+i*8,-4-(i%3+1)*3*p.dust]],[4,1]);});
}
function vampire(F,p){
 const q=F.P([0,-16+p.y]),R=B.vamp;
 for(let s of [-1,1])F.part(L=>{
  const w=Math.max(0,Math.min(1,(p.wing-35)/120)),spread=1-p.fold*.46;
  const a=A(q,s*3,-2), e=A(a,s*9*spread,3-9*w), b=A(e,s*9*spread,-9-5*w);
  const t=A(a,s*(25+10*Math.sin(w*Math.PI))*spread,17-34*w);
  const v=[t,A(t,-s*7,4),A(q,s*16*spread,11-11*w),A(q,s*8*spread,10-4*w),A(q,s*2,6)];
  for(let i=0;i<4;i++){
   const m=A(mid(v[i],v[i+1]),-s, -4);
   poly(L,R[2+i%2],b,v[i],m,v[i+1]);
   poly(L,R[3+i%2],b,mid(v[i],b,.3),mid(m,b,.22));
   tube(L,[b,v[i]],[2,1],B.batFur);
  }
  poly(L,R[2],a,b,v[4]);
  tube(L,[a,e,b,mid(b,t),t],[4,3,3,2,1],B.batFur);
  tube(L,[b,A(b,1,-4),A(b,3,-3)],[2,1.6,.5],ivory);
  tube(L,[A(q,2*s,2),A(q,4*s,7),A(q,6*s,9)],[3,2,1],B.batFur);
 });
 F.part(L=>{
 ball(L,q,5,8,B.batFur);
 const rows=['2...........3','34.........34','234.......443','2a34.....43a2','12a3445443a21','.13445555431.','..234333432..','..321232123..','..10eg2ge01..','..210aba012..','...22bbb22...'];
 rows.push(...(p.mouth>.35?['...10w0w01...','....0w0w0....','....0aba0....','.....232.....']:['...11w0w11...','....12221....']));
 face(L,A(q,2,-3),rows,6,8,B.batFur,{a:R[3],b:R[5],e:p.eye?flame[3]:INK,g:p.eye?flame[5]:INK,w:ivory[3]});
 },{sep:INK});
}
function whelp(k,p){
 const F=k.F,g=solve({z:.66,L:{...LEN,ua:19.8,fa:19.8,shN:-4.3,shF:3.7}},p),R=[INK,P.black[1],P.rag[2],B.feather[3],B.feather[4],B.feather[5],B.wolf[6]],sep=R[0];
 const skin=(L,a,w,d=0)=>tube(L,a.map(q=>F.P(q)),w,R,{bias:d,pat:(s,u)=>s>.52?1:0});
 const tail=p.tl||[110,0],tip=A(g.hip,-15,(tail[0]-150)*.08+4);
 F.part((L,T)=>skin(L,[g.hip,A(g.hip,-7,-3),tip,A(tip,-6,-4)],[4,6,4,1],-.1));
 function limb(a,far,leg){
  const end=leg?a.pad:a.hand, q=A(end,0,-1.5);
  F.part((L,T)=>{
   if(leg)skin(L,[a.root,a.knee,a.hock,q],[9,6,3,3],far?-.24:0);
   else skin(L,[a.sh,a.el,mid(a.el,q,.4),q],[7,4,5,3],far?-.2:-.16);
   const t=T(q);
   ball(L,t,leg?3:4,2.3,far?R.slice(0,4):R);
   for(let i=0;i<3;i++)tube(L,[A(t,i*2-1,-.5),A(t,i*2+1,1),A(t,i*2+2,1.5)],[2,1,.8],far?P.rag:ivory);
   if(!leg)for(let i=0;i<2;i++)poly(L,R[far?1:3],T(A(a.el,-1,5+i*2)),T(A(a.el,-6,-3+i*3)),T(A(a.el,2,i*3)));
  },{sep});
 }
 limb(g.legF,true,true);limb(g.armF,true,false);
 F.part((L,T)=>{
 skin(L,[g.hip,g.waist,g.neck,g.headAt],[10,10,15+p.br,9]);
 for(let i=0;i<5;i++){
  const b=T(mid(g.waist,g.neck,i/5)),l=(p.hack||0)*2;
  poly(L,R[3+i%2],A(b,-2,-3),A(b,-7,-6-l),A(b,4,-4));
 }
 tube(L,[T(g.waist),T(A(g.neck,0,4)),T(g.headAt)],[3,8,6],B.wolf);
 });
 limb(g.legN,false,true);
 F.part((L,T)=>{
 const up=p.head==='up',back=p.ears==='flat',q=T(A(g.headAt,2,up?-3:0));
 const rows=[...(back?['...............','...............','22334....23....','12233454433....']:['..4.......3....','..34.....34....','..234...234....','..213445433....']),
 '.12333334454...','..23321123345..','.23334554323450','123345410eg055660','.1234532114566665','..234443456655.',...(p.jaw?['.12343210w0000w..','..1233210abbaa...','...12123455556...']:['.123432100000w...','..123321445555...','...12123.......'])];
 if(up)rows.splice(0,rows.length,'............10','...........450','..........4651..5','.........4560..54','..32...34560..54','..234534560a.54','..12345410ab54','.122334456a54','..1233456654','.1223344554','..12233454','...122234','....1223');
 face(L,q,rows,6,7,R,{w:ivory[3],a:B.vamp[3],b:B.vamp[5],e:flame[3],g:flame[5]});
 },{sep});
 limb(g.armN,false,false);
 if(p.sm)k.part(()=>{
  const s=p.sm,points=[],widths=[];
  for(let j=0;j<=9;j++){
   const a=(s.a[0]+(s.a[1]-s.a[0])*j/9)*Math.PI/180;
   points.push([.66*(s.c[0]+s.r*Math.cos(a)),.66*(-s.c[1]+s.r*(s.ky??1)*Math.sin(a))]);
   widths.push(.5+j*.26);
  }
  k.smear(points,widths);
 });
}
export function forest(k,id){
 if(id==='vampbat'){ k.size=[112,104,56,70]; k.clip=false; }
 k.draw={treant:yew,vampbat:vampire,lycanwhelp:whelp}[id];
}

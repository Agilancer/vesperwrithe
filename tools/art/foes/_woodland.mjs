// Gallowswood. All measurements are in game pixels and all colours come from the game's ramps.
import {FOES_BEASTS as B, INK} from '../palette.mjs';
import {tube, ball, stamp, add, mid, dv} from './_wild.mjs';
const A=(q,x,y)=>[q[0]+x,q[1]+y], poly=(L,c,...pts)=>L.poly(pts,()=>c);
const flame=B.ember, ivory=B.tusk;
const face=(L,q,rows,ax,ay,R,more={})=>stamp(L,rows.join('\n'),{...R,...more},[ax,ay],q);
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
export function forest(k,id){
 if(id==='vampbat'){ k.size=[112,104,56,70]; k.clip=false; }
 k.draw={vampbat:vampire}[id];
}

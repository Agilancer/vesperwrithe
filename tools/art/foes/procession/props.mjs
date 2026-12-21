// Separate scenery plates sit behind the actors. Even on a phone these
// stay on their owner's lazy page and never require a transformed canvas.
import {studio,S,K,W,G,T,V,C,F,O,L,A,H,B,INK,M,at,dir,add,sin,cos,R} from './kit.mjs';
const blank={a:0,bob:0,fire:0,death:0};
function face(d,awake){
 const {cut,stem,gem,line,link,ink}=d,c=[0,-130];
 const stone=[K[0],K[1],K[2],K[3],L[2],L[3]], bronze=[H[0],H[1],H[2],A[2],A[3],A[4]];
 for(let side of [-1,1])for(let i=0;i<9;i++){
   const p=at(c,side*(62+9*i),-64+15*i);
   cut(p,[[0,0],[side*14,4],[side*41,51],[side*60,89],[side*38,77],[side*39,95],[side*10,74],[-side*19,34]],i%2?K:stone,90,-1);
 }
 // The long courses under the jaw keep the face grounded above the hand.
 for(let i=0;i<4;i++){
   let u=at(c,0,81+i*12);
   cut(u,[[-64,-19],[-25,-6],[0,-4],[32,-10],[65,-18],[62,1],[10,13],[-27,11],[-60,3]],K,90,-1);
   line(at(u,-54,-4),at(u,-14,6),stone[3]);
   line(at(u,16,5),at(u,55,-5),stone[2]);
 }
 cut(c,[[-81,-31],[-46,-82],[21,-88],[77,-45],[84,5],[70,21],[65,65],[39,98],[-33,98],[-68,63],[-72,26],[-83,-1]],stone);
 for(let sign of [-1,1]){
   const cheek=at(c,sign*31,14);
   const plane=(a,r,z=0)=>cut(cheek,a.map(([x,y])=>[x*sign,y]),r,90,z);
   plane([[-8,-11],[47,-16],[40,4],[21,14],[4,38],[-14,10]],stone,-1);
   plane([[-19,-19],[4,-42],[39,-32],[21,-9],[-12,-3]],K,-2);
   if(awake){
     plane([[-16,-16],[0,-26],[26,-28],[18,-17],[0,-12]],F);
     gem(at(cheek,sign*3,-20),7,C);gem(at(cheek,sign*3,-20),4,K);gem(at(cheek,sign*1,-23),2,W);
   }else line(at(cheek,sign*-15,-14),at(cheek,sign*22,-21),K[4]);
   plane([[-28,-32],[9,-53],[44,-42],[51,-49],[35,-28],[6,-29],[-15,-16]],stone);
   for(let i=0;i<4;i++)line(at(cheek,sign*(-9+i*3),-8+i*3),at(cheek,sign*(19+i*3),-14+i*2),K[1]);
   const fissure=(u,v,r)=>{
     let a=at(cheek,u*sign,v);
     for(const [x,y] of r){
       const b=at(cheek,x*sign,y);line(at(a,0,1),at(b,0,1),K[3]);line(a,b,INK);a=b;
     }
   };
   fissure(15,-8,[[21,-4],[17,3],[23,6],[19,21]]);
   fissure(23,6,[[29,4],[34,9]]);
   fissure(34,-39,[[27,-37],[32,-30],[29,-25]]);
   plane([[-34,41],[11,23],[23,35],[0,41],[-23,48]],stone,-1);
   link(at(cheek,sign*39,3),[sign*148,-4],bronze,36);gem(at(cheek,sign*40,0),9,bronze);
   for(let i=0;i<3;i++){
     const v=at(cheek,sign*(26+7*i),-27-i*5);
     cut(v,[[-4,-8],[3,-8],[4,-2],[0,9],[-4,0]],bronze);
     gem(at(v,0,-3),2,A);
   }
   for(let i=0;i<6;i++){
     const p=at(c,sign*(i*8+3),56-Math.floor(i*i*.64));
     cut(p,[[-3,0],[4,0],[3,8+i],[0,11+i],[-3,6+i]],A,90,-1)
   }
 }
 cut(c,[[-6,-26],[8,-23],[10,13],[22,26],[14,32],[0,28],[-14,35],[-22,24],[-9,7]],stone);
 for(let i=-3;i<=3;i++){
   const p=at(c,i*23,-51+abs(i)*6),h=83-abs(i)*9;
   cut(p,[[-17,-8],[-11,-34],[0,-h],[8,-39],[18,-17],[11,0],[0,9]],bronze);
   cut(p,[[-9,-12],[0,-h+14],[9,-17],[0,3]],K);
   line(at(p,-6,-15),at(p,0,-h+16),A[4]);
   line(at(p,1,-h+17),at(p,6,-13),K[3]);
   for(let y=-21;y>-h+22;y-=8){
     line(at(p,-3,y),at(p,0,y-4),A[3]);line(at(p,0,y-4),at(p,3,y),A[2]);
   }
   gem(at(p,0,-15),6,bronze);gem(at(p,0,-16),4,i===0&&awake?F:K);
 }
 for(let i=-8;i<=8;i++){
   const p=[i*22,-4];cut(p,[[-14,3],[-13,-8],[0,-9-R(10*cos(i*3))],[14,-8],[16,3]],K,90,-1);
 }
}
const abs=Math.abs;
function theatre(d,open){
 const {cut,stem,gem,line,link,cloth,ink}=d;
 for(let side of [-1,1]){
   const x=side*168;
   if(open)for(let i=0;i<6;i++){
     let p=[side*(34+i*24),-109+R(24*sin(i*6.8+side))];
     line(at(p,-2,0),[p[0]+side*12,-225],K[4]);line(at(p,4,0),[p[0]+side*10,-225],K[3]);
     stem(p,at(p,-4,31),9,6,K,-1);gem(p,6,A,-1);
     cut(p,[[-5,-2],[4,-4],[4,5],[-2,8],[-5,3]],W,90,-2);
     line(at(p,-3,1),at(p,2,0),INK);
     gem(at(p,-2,16),3,C,-1);
     stem(at(p,-6,22),at(p,0,23),2,1,A,-1);
     for(let j of [-1,1]){
       stem(at(p,j*6,5),at(p,j*12,27),3,1,K);
       stem(at(p,j*5,26),at(p,j*7,53),4,1,K);
     }
   }
   const inside=side*(open?144:17);
   cloth([side*204,-230],[inside,-228],[side*211,-4],[inside+side*(open?-23:0),-9],C,10,7);
   for(let j=0;j<3;j++)link([side*204,-219+j*5],[side*24,-222+j*5],j?A:G,49);
   // Two scalloped rows of hand-sewn point lace hang below the velvet.
   const a=side*(open?124:24);
   for(let i=0;i<8;i++){
     const u=R(a+(side*206-a)*i/8),v=R(a+(side*206-a)*(i+1)/8);
     link([u,-24],[v,-24],A,8);gem([u,-24],2,G);
     const mid=[R((u+v)/2),-15];
     line(mid,at(mid,0,6),A[3]);gem(at(mid,0,6),1.6,G);
   }
   stem([x,-229],[x,-10],8,8,A,-1);
   for(const y of [-209,-190,-33,-14])stem([x-14,y],[x+14,y],4,4,G,-1);
   for(let i=0;i<7;i++){
     const p=[x,-180+22*i];
     line(at(p,-4,-5),at(p,4,5),A[4]);line(at(p,4,5),at(p,-3,13),A[1]);gem(p,3,G);
   }
   for(let i=0;i<5;i++){
     const q=[side*(23+i*36),-211+R(13*sin(i*.9))];
     cut(q,[[-30,-38],[25,-39],[23,-7],[0,6],[-25,0]],C,90,-1);
     for(let sign of [-1,1]){
       line(at(q,sign*20,-10),at(q,0,0),A[4]);line(at(q,sign*14,-17),at(q,0,-5),A[3]);
     }
     gem(q,4,G);
   }
 }
 cut([0,-209],[[-42,-44],[0,-68],[41,-44],[25,-8],[0,12],[-29,-10]],A);
 cut([0,-225],[[-21,-17],[0,-12],[22,-16],[15,9],[2,21],[-14,8]],W);
 for(let i of [-1,1])stem([i*5,-225],[i*15,-229],3,2,K);
 for(let i of [-1,1]){
   const u=[i*14,-220];line(u,at(u,-i*4,5),C[2]);gem(at(u,-i*4,5),2,C);
   line([i*25,-244],[i*32,-252],G[3]);
   link([i*16,-259],[i*31,-246],G,4);
 }
 gem([0,-256],8,G);gem([0,-256],5,C);
 ink([0,-220],[[-10,0],[0,5],[11,0],[2,11]],INK)
}
export function accessories(atlas,k,mod){
 const addFrame=(name,d,ox=0,oy=0)=>{
   const {F:f}=d.finish();
   atlas.add(name,f.img,{ox:f.ox+ox,oy:f.oy+oy});
 };
 if(k.n===39||k.n===40)for(let v of [0,1]){
   const d=studio(k,blank);
   if(k.n===39)face(d,v);else theatre(d,v);
   addFrame('set'+v,d);
 }
 // A pair of lids and burning pupils on separate cels let the sleeping
 // colossus open his eyes while its stone face remains planted in the wall.
 if(k.n===39)for(let j=0;j<3;j++){
   const d=studio(k,blank),p=[0,-25];
   if(j===2){
     d.cut(p,[[-21,-8],[18,-10],[21,5],[-8,11],[-21,5]],K);
     d.line(at(p,-15,4),at(p,14,-3),INK);
   }else{
     d.gem(p,7,j?G:C);d.gem(p,5,j?F:K);d.gem(at(p,-1,-2),2,W);
     if(j)d.line(at(p,-12,2),at(p,13,-3),F[5]);
   }
   addFrame('lid'+j,d,0,-25);
 }
 const ramp=[O,F,C,T,V,W,G][k.n%7];
 for(let j=0;j<3;j++){
   const d=studio({...k,elite:false},blank),{gem,stem,cut,line}=d;
   const q=[0,-25];
   if(k.n===21&&mod.falcon){
     const bird=studio(k,blank);mod.falcon(bird,[0,-19],{a:j*2.1,fire:1});addFrame('bird'+j,bird,0,-25)
   }
   if(k.n===6||k.n===5){
     // Gold coins turn edge-on every third key.
     let u=[5,3,1][j];
     cut(q,[[-u,2],[-u,-4],[0,-6],[u,-3],[u,4],[0,6]],G);
     line(at(q,0,-3),at(q,0,3),A[2]);
     line(at(q,-u,-1),at(q,-u,-3),W[4]);
   }else if([13,14,31,11,4].includes(k.n)){
     const r=k.n===11?V:k.n===4?O:k.n===14?T:L;
     cut(q,[[-13,-5+j],[-4,-4],[-5,-8],[4,-5],[7,0],[3,6],[-3,5],[-8,1],[-4,1]],r);
     gem(at(q,1,0),4,r);line(at(q,0,-3),at(q,3,-2),W[4]);gem(at(q,-10,3-j*2),2,r);
   }else if(k.n===8||k.n===18){
     // A shard of stained glass with a leaded spine.
     const r=k.n===8?C:O;
     cut(q,[[-9,0],[-3,-5],[7,-2],[10,1],[-4,4]],r,61+30*j);
     gem(q,3,G);gem(q,2,W);
   }else if(k.n===12||k.n===30){
     cut(q,[[-16,-6+j*2],[-4,-3],[-6,-8],[3,-4],[7,0],[2,6],[-6,5],[-11,2],[-4,1]],C);
     cut(q,[[-9,-2],[-2,-1],[0,-4],[5,0],[2,4],[-4,2]],F);
     line(at(q,0,-1),at(q,3,0),W[5]);
   }else if(k.n===36||k.n===33){
     for(let v of [0,90,180,270]){
       const pt=add(q,dir(v+j*30),10);
       stem(q,pt,3,1,k.n===36?G:O);
     }
     gem(q,5,K);gem(q,3,k.n===36?O:W);
   }else if(k.n===38){
     gem(q,6,O);gem(q,4,K);line(at(q,-3,-2),at(q,0,-4),W[5]);
     gem(at(q,-9,1-j*2),2,O);
   }else if(k.n===39){
     cut(q,[[-8,-2],[-2,-8],[6,-4],[8,1],[3,7],[-5,5]],K,90+60*j);
     line(at(q,-5,-2),at(q,0,-5),S[5]);gem(q,3,F);
   }else if(k.n===40){
     cut(q,[[-6,-6],[0,-5],[6,-7],[5,1],[1,8],[-4,3]],W);
     line(at(q,-4,-2),at(q,-1,-1),INK);line(at(q,2,-1),at(q,4,-3),INK);
     line(at(q,-1,3),at(q,2,2),C[3+j]);
   }else if([21,22,25,37,26,20,34].includes(k.n)){
     stem(at(q,-11,0),at(q,6,0),1,1,A);
     cut(q,[[2,-3],[11,0],[1,4],[3,0]],k.n===34?T:S);
     line(at(q,-10,0),at(q,-18,j-1),k.n===25?C[5]:W[2]);
   }else if(k.n===35){
     gem(q,10,C);gem(q,8,K);gem(q,5,A);
     for(let i=0;i<360;i+=90)stem(add(q,dir(i+30*j),4),add(q,dir(i+30*j),10),2,1,G);
     line(at(q,-5,-5),at(q,-2,-7),W[4]);
   }else if(k.n===10){
     cut(q,[[-8,-4],[3,-7],[9,4],[0,3],[-4,7]],W,70+j*21);
     for(let u of [-2,1,3])line(at(q,-3,u-j),at(q,2,u-j-1),K[2]);
   }
   else if(k.n===24||k.n===2){
     cut(q,[[-11,-3],[-3,-2],[5,-8],[5,-3],[12,1],[7,5],[-4,5],[-9,2]],K);
     gem(at(q,5,-1),1,F);stem(at(q,-6,3),at(q,-9+j*3,7),2,1,L)
   }else{
     const r=k.n===23||k.n===35||k.n===39?S:[7,4,38].includes(k.n)?O:[12,30,37].includes(k.n)?F:ramp;
     for(let a=0;a<360;a+=90)stem(q,add(q,dir(a+j*27),8),2,1,r);
     gem(q,5,r);gem(at(q,-1,-1),2,W)
   }
   addFrame('shot'+j,d,0,-25);
 }
}

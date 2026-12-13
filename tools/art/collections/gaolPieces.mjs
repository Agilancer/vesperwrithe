// Oubliette furnishings. Coordinates at 1:1, floor line y=0 in each composition.
import { Img, hash } from '../px.mjs'
import { ENV as E,ZOMBIE as Z } from '../palette.mjs'
import {box,rivet,chainV,chainS,rope,skull,skullS,bone,ol,cloth,crate,barrel,sack,straw,lumps,bellDevice,idx,Shape,render,candle} from '../deco/_craft.mjs'
import {wheel,crow,bench,broom,bucket,cart,table,ladder,woodpile} from '../bm_props.mjs'
const {deep:D,iron:I,stone:S,grass:G,bronze:B,wood:W,bark:K,water:U}=E,T=Z.ragB,F=Z.shroud,H=[D[1],...Z.bone],L=Z.tabard
export function pieces(){
 const all=[]
 let a
 function start(){a=new Img(384,320)}
 const b=(x,y,w,h,r=W,t=2)=>box(a,x,y,w,h,r,t),line=(x,y,u,v,r)=>a.line(x,y,u,v,r)
 const ch=(x,y,u,v,s=0)=>chainS(a,x,y,u,v,I,s),cv=(x,y,h)=>chainV(a,x,y,y+h)
 const ro=(x,y,u,v,s=0)=>rope(a,x,y,u,v,T,2,s)
 const ring=(x,y,r,m=I,w=2)=>{const q=new Shape(a.w,a.h);q.ring(x,y,r-w,r,1);render(a,q,{1:{R:m,b:2,mode:'box'}})}
 const ball=(x,y,w,h,r,t=2)=>{const q=new Shape(a.w,a.h);q.ell(x,y,w,h,1);render(a,q,{1:{R:r,b:t,mode:'ball'}})}
 const beam=(x,y,w,h,r=W)=>{b(x,y,w,h,r);for(let j=2;j<h-1;j+=3)for(let u=2;u<w-5;u+=19)a.rect(x+u,y+j,3+Math.floor(hash(u,j,9)*Math.min(13,w-u-3)),1,r[1]);for(let u of [x+2,x+w-4])rivet(a,u,y+1,I,2)}
 const pole=(x,y,h,w=7,r=W)=>{b(x,y,w,h,r);for(let j of [y+3,y+h-9]){b(x-1,j,w+2,5,I);rivet(a,x+2,j+1,I,2)}}
 const brace=(x,y,u,v,r=W,w=5)=>{for(let j=0;j<w;j++)line(x,y+j,u,v+j,idx(r,j===0?3:j===w-1?0:2))}
 const jar=(x,y,w,h,r)=>{ball(x,y-h*.38,w,h*.38,r);b(x-4,y-h,8,Math.ceil(h*.45),r);b(x-6,y-h,12,3,I);b(x-w+2,y-3,2*w-4,3,r)}
 const bowl=(x,y,w,r=I)=>{for(let j=0;j<6;j++)b(x-w+j,y+j,w*2-2*j,1,r,3-(j>>1));a.rect(x-w+2,y,2*w-4,1,D[0])}
 const bail=(x,y,w=8)=>{ring(x,y-13,w,I,1.5);barrel(a,x,y,w*2,14,W,I,{hoops:[y-13,y-3]})}
 const candles=(x,y,n)=>{for(let j=0;j<n;j++)candle(a,x+j*5,y,5+(j*7)%11,E.wax,3)}
 const bones=(x,y,n)=>{for(let j=0;j<n;j++)bone(a,x+j*3,y-j%3*2,x+10+j*3,y-5+j%5,H)}
 const rat=(x,y)=>{line(x-12,y-3,x,y-1,Z.hair[2]);ball(x,y-3,6,3,Z.hair,1);ball(x+5,y-3,3,2,Z.hair,1);a.rect(x+2,y-7,2,3,Z.hair[2]);a.px(x+6,y-4,Z.rust[3])}
 const grate=(x,y,w,h,step=7)=>{a.rect(x,y,w,h,D[0]);for(let u=2;u<w-1;u+=step)b(x+u,y,3,h,I);for(let j of [0,h-5]){b(x-1,y+j,w+2,5,I);for(let u=3;u<w-1;u+=step*2)rivet(a,x+u,y+j+1,I,2)}}
 const chainWheel=(x,y,r)=>{wheel(a,x,y,r,{spokes:8});ring(x,y,r,I,3);ring(x,y,5,B);rivet(a,x-1,y-1,I)}
 const ledge=(x,y,w,h=9)=>{b(x,y,w,h,S);b(x-2,y,w+4,3,S,3);b(x+2,y+h-3,w-4,3,D)}
 const bell=(x,y,r)=>{ring(x,y-3,4);for(let j=0;j<r*2;j++){let w=Math.round(r*(.53+.47*(j/(2*r))**4));for(let u=-w;u<=w;u++)a.px(x+u,y+j,idx(B,2+Math.round(1.35*Math.cos(u/w*3-1))))}
 b(x-r-1,y+2*r,2*r+3,4,B);b(x-(r>>1)-2,y+3,(r>>1)*2+5,2,B);ball(x,y+2*r+5,3,3,I)}
 const drip=(x,y,h)=>{for(let j=0;j<h;j++)if(j%21<14)a.rect(x,y+j,2,1,U[j%11<3?3:2]);ball(x,y+h,2,3,U)}
 const hang=(x,y,w,h,r=L)=>{cloth(a,x,y,w,h,r,1,{bottom:'tatter'});beam(x-4,y-3,w+8,4,I)}
 function piece(group,k,at,fn,depth=1){
   start();fn()
   // Broken grain follows the board. Corrosion and pitting stay in shadow bands.
   if(group.startsWith('Large')){
     const sources=[W,S,I,K,B,D]
     for(let y=1;y<318;y++)for(let x=1;x<382;x++){
       const c=a.get(x,y),r=sources.find(v=>v.includes(c));if(!r)continue
       const t=r.indexOf(c);if(t<1||t>3)continue
       const timber=r===W||r===K
       const v=hash(Math.floor(x/(timber?2:5)),Math.floor(y/(timber?14:4)),12)
       const u=hash(x>>3,y>>3,7)
       if(a.get(x+1,y)!==c&&a.get(x,y+1)!==c)continue
       if(v*.62+u*.38<.225)a.px(x,y,r[t-1])
       else if(v>.87&&u>.7)a.px(x,y,idx(r,t+1))
     }
   }
   ol(a,D[0]);let q=a.bounds()
   if(!q||q.x===0||q.y===0||q.x+q.w===a.w||q.y+q.h===a.h)throw Error(k)
   const img=a.crop(q.x,q.y,q.w,q.h)
   if(k==='Lost dormitory')img.d=img.d.map(c=>W.includes(c)?K[Math.max(0,W.indexOf(c)-1)]:c)
   all.push({group,k,at,depth,img})
 }
 const prop=(k,fn)=>piece('Scenery',k,'floor',fn)
 prop('Mess trolley',()=>{cart(a,35,140,{load:()=>{barrel(a,53,108,17,24);bowl(80,102,9);bowl(80,97,9)}})})
 prop('Night stool',()=>{for(let x of [55,78])b(x,117,4,23);beam(50,113,37,5);bail(68,140);b(80,88,4,28);b(53,110,32,3,I)})
 prop('Gaol cot',()=>{for(let x of [26,86])pole(x,109,31,5);straw(a,30,85,125,10,T);beam(26,124,65,6);cloth(a,52,119,23,19,F,1,{bottom:'tatter'});sack(a,37,121,15,9)})
 prop('Empty ration tins',()=>{bowl(40,134,12);bowl(41,130,11);b(54,127,10,13,I);ring(65,132,4);rat(82,140)})
 prop('Rat run',()=>{b(35,114,44,26,S);grate(40,119,33,21);a.rect(51,127,11,13,D[0]);rat(55,140);rat(84,140)})
 prop('Sump pump',()=>{pole(50,93,47,10,I);ring(55,95,6,B);brace(55,93,85,103,I,3);b(39,109,16,5,I);b(39,112,4,6,I);bail(41,140);drip(41,118,7)})
 prop('Plaited mat',()=>{for(let j=0;j<4;j++)beam(34,128+j*3,53,3,T);for(let x of [42,70])b(x,128,3,12,K);ring(86,133,7,T,4)})
 prop('Wax vigil',()=>{ledge(34,133,45,7);candles(39,133,3);candles(63,133,2);skull(a,52,123,H)})
 prop('Turnkey chair',()=>{for(let x of [50,72])pole(x,87,53,5);for(let j of [88,96,104,118])beam(48,j,31,5);b(48,115,30,4,L);ch(50,99,84,139,9)})
 prop('Midden tub',()=>{barrel(a,63,140,33,19);bones(49,121,6);skull(a,52,110,H);rat(85,140)})
 prop('Hand mill',()=>{b(36,127,42,13,S);b(33,118,48,9,S,3);b(45,110,4,9);b(41,106,14,4);sack(a,86,140,20,27)})
 prop('Lye jars',()=>{jar(47,140,11,31,E.earth);jar(63,140,9,22,I);jar(78,140,6,16,B);b(42,106,10,4,T)})
 prop('Boot scraper',()=>{beam(37,135,45,5);for(let x of [43,72])b(x,121,3,16,I);b(41,123,36,3,I);for(let x of [50,63]){b(x,123,7,12,Z.boot);b(x,130,11,5,Z.boot)}})
 prop('Washing block',()=>{b(25,117,53,23,S);a.rect(30,117,43,3,U[2]);cloth(a,38,118,17,21,T);broom(a,88,140);bail(73,140)})
 prop('Coal scuttle',()=>{baseCoal(51,140);lumps(a,[[68,137,5,3],[77,136,4,4],[83,138,3,2]],I,1)})
 function baseCoal(x,y){ring(x,y-19,13,I);for(let j=0;j<19;j++)b(x-14+(j>>2),y-19+j,28-2*(j>>2),1,I,j<2?3:1);lumps(a,[[x-6,y-20,6,5],[x+1,y-23,5,6],[x+7,y-19,7,4]],I,1)}
 prop('Chain spool',()=>{for(let x of [36,73])pole(x,104,36);for(let j=0;j<8;j++)cv(43+4*j,106,24);beam(30,115,57,5,I);chainWheel(40,117,12);ch(66,125,91,138,4)})
 prop('Corked brine',()=>{barrel(a,41,140,25,37);b(37,99,8,5,T);b(50,118,10,5,B);b(57,121,3,6,I);bowl(60,134,11)})
 prop('Crushed helm',()=>{ball(56,132,13,8,I);b(42,134,28,3,I);grate(49,130,18,10,4);bones(68,139,4)})
 prop('Drain brush stand',()=>{broom(a,51,140);broom(a,60,140);bail(60,140,12);b(72,130,14,10,T)})
 prop('Broken stool',()=>{brace(40,134,64,116);brace(59,119,75,135);beam(36,134,30,5);b(78,135,19,5)})
 prop('Scrivener box',()=>{crate(a,34,118,46,22);for(let j=0;j<3;j++)b(39,114-j*4,22+j*2,4,j%2?L:T);jar(72,118,5,11,I);line(72,108,81,96,H[2]);line(76,101,82,96,H[3])})
 prop('Prisoner sandals',()=>{for(let x of [39,58]){b(x,135,16,5,K);b(x+5,131,5,6,T)}ring(80,134,6);ch(76,138,46,138)})
 prop('Crows perch',()=>{pole(53,84,56);beam(39,83,34,5);crow(a,61,83);b(42,135,29,5);ch(44,88,52,112,3)})
 prop('Fallen masonry',()=>{b(47,110,24,27,S);ledge(44,107,29);lumps(a,[[44,129,14,11],[68,134,16,6],[88,137,6,3]],S);bones(27,139,3)})
 prop('Inspection lamp',()=>{pole(50,90,50);beam(47,87,30,5);cv(70,92,9);b(63,102,15,16,B);a.rect(66,105,9,10,E.glass[2]);b(70,104,2,13,I);b(38,135,32,5,I)})
 prop('Winding drum',()=>{b(37,133,45,7,S);brace(38,131,54,111);brace(77,131,54,111);chainWheel(56,115,19);b(66,100,11,4,I)})
 prop('Cistern lip',()=>{b(23,118,69,22,S);a.rect(25,118,65,4,U[2]);for(let x of [24,43,62,81])b(x,124,8,16,D);b(21,122,74,4,S);bail(47,118)})
 prop('Abandoned bedding',()=>{straw(a,26,94,140,14,T);sack(a,74,132,22,13);cloth(a,39,126,26,14,L,1,{bottom:'tatter'});rat(29,140)})
 prop('Ledger safe',()=>{b(40,100,37,40,I);b(43,103,31,33,D);ring(59,117,8,B);rivet(a,58,116,I);for(let y of [106,128])b(39,y,8,5,I);b(44,94,29,6,L)})
 prop('Charity bowl',()=>{ledge(39,131,34);b(48,109,15,23,S);bowl(56,103,21,B);bellDevice(a,56,115,B,2);candles(49,103,3)})
 const mural=(k,fn,at='wall')=>piece('Hangings',k,at,fn,.86)
 const ceiling=(k,fn)=>mural(k,fn,'ceiling')
 const scroll=(x,y,w,h)=>{cloth(a,x,y,w,h,T,2,{bottom:'tatter'});b(x-2,y-1,w+4,3,W);for(let j=5;j<h-7;j+=4)a.rect(x+3,y+j,w-7-j%7,1,K[1])}
 const rack=(x,y,w)=>{beam(x,y,w,8);for(let j of [x+2,x+w-8])b(j,y-1,6,10,I)}
 const lantern=(x,y)=>{ring(x,y,4);b(x-7,y+5,14,18,I);a.rect(x-5,y+7,10,13,E.mist[2]);for(let u of [-2,2])b(x+u,y+6,2,15,I);b(x-9,y+3,18,4,I);b(x-8,y+21,16,3,I)}
 const shield=(x,y,r=L)=>{for(let j=0;j<36;j++){let m=14-Math.floor(13*(j/36)**4);a.rect(x-m,y+j,m*2+1,1,I[3]);a.rect(x-m+2,y+j,Math.max(1,m*2-3),1,r[j<2?2:1])}b(x-14,y,29,4,I);bellDevice(a,x,y+9,B,3)}
 const hangingCage=(x,y,w,h)=>{for(let u of [x,x+w])ch(u,y,x+(w>>1),y-15);grate(x,y,w,h);beam(x-3,y+h-4,w+6,6,I)}
 const pipe=(x,y,w,h)=>{b(x,y,w,h,I);for(let z=5;z<h;z+=24)b(x-2,y+z,w+4,4,I)}
 const web=(x,y,w,h)=>{for(let j=0;j<=4;j++)line(x,y,x+w-Math.floor(w*j/4),y+Math.round(h*j/4),S[2]);for(let j of [.35,.61,.85])for(let u=0;u<4;u++)line(x+Math.round(w*j*(1-u/4)),y+Math.round(h*j*u/4),x+Math.round(w*j*(1-(u+1)/4)),y+Math.round(h*j*(u+1)/4),S[2])}
 const pennant=(x,y,w,h,r)=>{hang(x,y,w,h,r);bellDevice(a,x+(w>>1),y+12,B,3);for(let j=4;j<w;j+=8)rivet(a,x+j,y-2,I,2)}
 const niche=(x,y,r,h,fill=D[0])=>{
   for(let u=-r;u<=r;u++){
    const t=y+r-Math.round(Math.sqrt(r*r-u*u))
    a.rect(x+u,t,1,y+h-t,fill)
   }
 }
 const arch=(x,y,r,h,th=8,rr=S)=>{
   niche(x,y,r,h)
   for(let u=-r-th;u<=r+th;u++)for(let v=-r-th;v<0;v++){
     const d=Math.hypot(u,v),sector=(Math.atan2(v,u)+Math.PI)*Math.floor(r*.53)/Math.PI
     if(d<r||d>r+th)continue
     const k=sector%1<.06?0:d<r+1.8?1:d>r+th-1.5?4:2+((Math.floor(sector)%3===0||sector%1<.16)?1:0)
     a.px(x+u,y+r+v,idx(rr,k))
   }
   for(let u of [x-r-th,x+r+1]){
     for(let j=r;j<h;j+=15)b(u,y+j,th,Math.min(15,h-j),rr)
     b(u-2,y+r,th+4,5,rr);b(u-2,y+h-7,th+4,7,rr)
   }
   b(x-4,y-th-2,9,th+6,rr,3)
 }
 mural('Sentence writs',()=>{rack(32,44,62);scroll(37,50,20,32);scroll(63,51,24,24);ball(78,66,3,3,L)})
 mural('Laundry cord',()=>{ro(22,48,114,43,9);for(let [x,y,w,h] of [[29,49,12,27],[48,53,26,35],[85,49,16,21]])cloth(a,x,y,w,h,x===48?T:F,1,{bottom:'tatter'})})
 mural('Visitors hatch',()=>{b(35,42,65,38,I);grate(40,47,54,25,8);beam(31,76,72,6);bowl(81,70,9)})
 mural('Iron knocker',()=>{shield(65,42,K);ring(65,73,13,B,4);b(60,55,10,8,I);rivet(a,64,57,I)})
 mural('Drain mouth',()=>{arch(60,52,16,33);grate(45,68,30,17);drip(57,85,32);drip(66,85,17)})
 mural('Penance sash',()=>{pennant(35,33,29,76,L);ch(36,35,65,80,18)})
 mural('Confiscated circlet',()=>{rack(38,44,46);for(let u of [41,79])ch(u,50,60,74,4);ring(60,73,9,B);b(49,77,22,4,B);for(let u of [51,59,66])b(u,71,3,7,B)})
 mural('Masons plumb',()=>{rack(41,32,44);ro(55,39,55,91);ball(55,94,4,7,I);b(72,39,3,64,T);for(let j=42;j<102;j+=6)a.rect(72,j,2,1,I[0])})
 mural('Last meal shelf',()=>{beam(27,84,70,6);for(let x of [31,84])b(x,90,6,9);jar(47,84,8,22,K);bowl(69,78,11);candles(79,84,3)})
 mural('Bone rosary',()=>{ch(34,48,90,48,31);for(let j=0;j<11;j++)ball(37+5*j,49+Math.round(30*Math.sin((j+.5)*Math.PI/11)),2,2,H);skullS(a,58,80,H)})
 mural('Keeper mask',()=>{ball(60,63,14,18,I);for(let x of [49,63])a.rect(x,57,9,4,D[0]);for(let x=53;x<70;x+=3)a.rect(x,68,2,9,D[0]);b(58,46,4,22,B);for(let x of [45,75])ring(x,67,5)})
 mural('Scratched calendar',()=>{b(35,49,56,34,K);for(let j=0;j<3;j++)for(let u=0;u<3;u++){let x=40+16*u,y=53+9*j;for(let v=0;v<4;v++)line(x+v*3,y,x+v*3-1,y+6,T[3]);line(x-1,y+5,x+10,y,T[2])}})
 mural('Pigeon roost',()=>{web(27,38,34,43);brace(30,103,58,80);beam(26,79,54,5);straw(a,44,74,78,6,T);crow(a,61,72)})
 mural('Hooded sconce',()=>{pole(34,41,49,6,I);brace(38,70,59,48,I);b(35,46,37,5,I);lantern(65,53)})
 mural('Water gauge',()=>{pipe(40,37,11,71);b(58,42,7,58,T);for(let j=47;j<99;j+=5)a.rect(58,j,j%2?3:5,2,D[0]);ring(46,66,12,B);b(35,65,23,3,I)})
 mural('Disused speaking tube',()=>{pipe(49,56,11,41);ring(55,51,14,B,5);ball(55,51,9,9,I,0);b(49,94,31,9,I);ring(80,98,6)})
 mural('Grave tablet',()=>{arch(58,45,18,48);b(43,62,30,29,D);skull(a,52,49,H);for(let j=68;j<88;j+=4)a.rect(49,j,18-j%5,1,S[3]);ledge(30,92,56)})
 mural('Cloak peg',()=>{rack(36,34,45);cloth(a,43,42,26,56,Z.hose,1,{bottom:'tatter'});ball(55,48,10,12,Z.hose);ball(55,50,6,8,D,0)})
 mural('Oil rack',()=>{for(let x of [31,88])b(x,47,5,48);for(let y of [61,88]){beam(26,y,74,5);for(let x of [41,62,80])jar(x,y,6,16+(x+y)%7,x===62?B:I)}})
 mural('Turnkey board',()=>{b(30,43,59,42,W);for(let y of [48,65])for(let x=38;x<88;x+=12){ring(x,y,4,B);b(x-1,y+3,2,10,I);b(x,y+10,5,3,I)}})
 ceiling('Bell cluster',()=>{beam(26,28,79,7);for(let [x,y,r] of [[38,63,7],[65,47,13],[93,76,6]]){cv(x,35,y-37);bell(x,y,r)}})
 ceiling('Counterweight',()=>{cv(62,23,54);ring(62,80,6);ball(62,100,15,17,I);b(45,96,34,6,B)})
 ceiling('Suspended grate',()=>{for(let x of [30,104])cv(x,24,31);grate(28,52,78,26,6);ring(69,80,5)})
 ceiling('Lift cage',()=>{cv(66,21,17);hangingCage(43,53,46,57);skull(a,59,95,H)})
 ceiling('Frayed rope coil',()=>{ro(48,20,48,72);ro(52,20,52,72);for(let j=0;j<4;j++)ring(54+j*2,78,14-j,T,2);ro(70,77,75,101);for(let j=0;j<4;j++)ro(75,100,70+j*3,107)})
 ceiling('Gaoler sign',()=>{cv(38,26,24);cv(87,26,24);for(let j=0;j<4;j++)beam(32,50+j*8,62,8);shield(63,50,I)})
 ceiling('Stray chains',()=>{ch(24,22,79,22,49);ch(79,22,133,22,29);cv(78,23,79);ring(78,106,8)})
 ceiling('Ragged canopy',()=>{cv(31,15,21);cv(105,15,21);hang(31,36,74,35,F);for(let x of [37,61,87])ring(x,64,4,B)})
 ceiling('Pulley block',()=>{ro(47,17,47,92);ro(77,17,77,76);chainWheel(62,43,16);b(59,24,6,40,I);ring(62,65,6);bail(47,107)})
 ceiling('Sluice valve',()=>{pipe(49,16,16,73);b(33,76,46,10,I);chainWheel(57,78,17);drip(57,93,22)})
 ceiling('Mould roots',()=>{for(let x=26;x<118;x+=6){let h=19+(x*29)%64;for(let j=0;j<h;j++)a.rect(x+Math.round(4*Math.sin(j*.14+x)),25+j,1+Math.floor((h-j)/15),1,G[j<h/3?2:1]);ball(x,26,7,5,G,1)}})
 ceiling('Ossuary basket',()=>{for(let x of [34,84])ch(60,24,x,69);bones(35,67,12);for(let x of [44,57,69])skull(a,x,53,H);for(let j=0;j<4;j++)beam(31+j*3,68+4*j,57-6*j,4,T)})
 ceiling('Vault web',()=>{web(26,24,82,64);line(48,67,48,96,S[2]);ball(48,98,4,5,I);for(let j of [-1,1])for(let u=0;u<3;u++)line(48,96+u,48+j*8,93+u*5,I[2])})
 ceiling('Bronze censer',()=>{for(let x of [48,78])ch(63,19,x,71);bowl(63,70,17,B);ball(63,74,10,9,B);b(52,70,22,4,I);ring(63,85,5)})
 ceiling('Cold chandelier',()=>{for(let x of [26,108])ch(67,21,x,73);cv(67,21,64);beam(22,72,90,6,I);for(let x of [27,46,87,105])candles(x,72,2);bell(67,83,6)})
 ceiling('Ladder remnant',()=>{for(let x of [33,59])ro(x,15,x,97);for(let y=24;y<94;y+=14)beam(31,y,32,4);brace(34,94,51,110)})
 ceiling('Chains of office',()=>{rack(25,32,73);for(let x of [34,49,65,88]){let z=x%13+28;cv(x,39,z);ring(x,42+z,6,B);b(x-4,46+z,9,6,I)}})
 ceiling('Net of stones',()=>{lumps(a,[[57,77,13,14],[73,68,9,9],[51,62,11,12]],S);for(let x=41;x<=85;x+=6){ro(63,20,x,69);ro(x,69,62,93)}for(let y of [58,70,79])ro(44,y,81,y,4)})
 ceiling('Twin drain',()=>{for(let x of [38,73]){pipe(x,21,14,42);ring(x+7,60,10);drip(x+6,69,x%29+13)}beam(29,38,67,6,I)})
 ceiling('Alarm board',()=>{cv(38,21,21);cv(86,21,21);beam(30,42,64,7);bell(46,54,9);bell(78,54,9);ro(46,76,78,76,21);ro(62,97,62,123);ball(62,123,3,4,B)})
 const big=(k,fn)=>piece('LargeScenery',k,'floor',fn)
 const pier=(x,y,w,h,r=S)=>{for(let j=0;j<h;j+=16){b(x,y+j,w,Math.min(16,h-j),r,2);a.rect(x+3,y+j+3,Math.min(w-6,4+j%7),2,r[1])}ledge(x-3,y,w+6);ledge(x-4,y+h-12,w+8,12)}
 const truss=(x,y,w,h)=>{
   for(let u of [x,x+w-12])pole(u,y,h,12)
   brace(x+10,y+43,x+48,y+9,W,8);brace(x+w-10,y+43,x+w-48,y+9,W,8)
   beam(x-7,y,w+14,12)
 }
 const planks=(x,y,w,h)=>{for(let j=0;j<h;j+=11)beam(x,y+j,w,Math.min(11,h-j),K)}
 const stairs=(x,y,n)=>{for(let j=0;j<n;j++){b(x+j*13,y-9*(j+1),14,9*(j+1),D);b(x+j*13-2,y-9*(j+1),17,5,S)}}
 const bunk=(x,y)=>{beam(x,y,82,8);straw(a,x+3,x+78,y-1,10,T);sack(a,x+62,y-5,22,13);cloth(a,x+14,y-5,23,19,Z.hose,1,{bottom:'tatter'})}
 const cask=(x,y)=>{ball(x,y-18,18,18,W);ring(x,y-18,18,I);ring(x,y-18,14,K,1);rivet(a,x-1,y-17,I)}
 const vat=(x,y,w,h)=>{b(x,y,w,h,W);for(let j=0;j<w;j+=7)b(x+j,y,7,h,W,j%3===1?1:2);for(let j of [3,h-9])beam(x-3,y+j,w+6,6,I);a.rect(x+3,y,w-6,2,U[2])}
 const lift=(x,y,w,h)=>{truss(x,y,w,h);chainWheel(x+(w>>1),y+7,20);cv(x+(w>>1),y+20,32);hangingCage(x+25,y+66,w-50,h-83);cv(x+w-15,y+11,h-41);b(x+w-23,y+h-56,16,42,I)}
 const sluice=(x,y,w,h)=>{arch(x,y,Math.floor(w/2),h,12);grate(x-(w>>1),y+(w>>1),w,h-(w>>1),9);for(let j=-2;j<=2;j++)drip(x+j*12,y+h,9+Math.abs(j)*6)}
 big('Condemned lift',()=>{lift(35,47,137,168);skull(a,90,181,H);bones(103,195,5);bail(180,215)})
 big('Triple bunks',()=>{for(let x of [38,120])pole(x,60,155,8);for(let y of [94,142,190])bunk(39,y);ladder(a,121,215,109,81);bail(62,215);rat(138,215)})
 big('Gaoler bureau',()=>{planks(52,89,126,116);for(let x of [46,175])pole(x,80,135,9);beam(38,80,153,8);scroll(62,92,41,45);shield(137,95);table(a,35,215,138,44);b(91,157,40,14,T);candles(54,171,5);jar(142,171,8,17,I);crate(a,53,187,47,28);bench(a,154,215)})
 big('Infirmary alcove',()=>{arch(110,65,65,150,11);beam(48,84,123,6,I);hang(49,89,36,112,F);hang(130,89,38,115,F);cv(110,65,28);lantern(110,93);for(let x of [56,147])pole(x,151,64);bunk(63,179);bowl(107,209,16);jar(154,215,9,22,K)})
 big('Treadwheel crane',()=>{pole(59,72,143,14);brace(72,134,127,79,W,10);beam(40,70,167,12);chainWheel(83,155,57);b(44,146,44,12,I);chainWheel(182,79,16);ro(86,98,179,62);cv(195,78,76);ring(195,155,9);crate(a,168,169,50,46);ch(195,155,168,170);ch(195,155,219,170)})
 big('Barred intake',()=>{sluice(121,82,148,106);for(let x of [35,192])pier(x,75,21,140);ledge(34,190,181);for(let x=51;x<185;x+=9)drip(x,195,15);b(28,210,192,5,U)})
 big('Charnel wagon',()=>{cart(a,48,215,{w:125,r:27,bed:156,load:()=>{for(let j=0;j<4;j++){bones(55+j*8,153-j*9,31-j*5);for(let u=0;u<4;u++)skull(a,61+j*6+u*21,141-j*9,H)}}});pole(48,105,56);pole(166,105,56);ch(49,108,167,108,37);ring(107,147,7,B)})
 big('Salt meat stores',()=>{truss(32,85,168,130);for(let y of [139,207])beam(36,y,161,8);for(let x of [61,94,127,160])barrel(a,x,206,28,47);for(let x of [59,105,151])sack(a,x,138,35,38,T);crate(a,170,186,44,29);rat(49,215)})
 big('Pillory dais',()=>{for(let x of [51,163])pole(x,88,127,11);for(let j of [105,127])beam(33,j,159,22);for(let x of [67,112,157]){let r=x===112?17:10;ball(x,127,r,r,D,0);ring(x,127,r,I)}ch(50,142,77,200,11);ring(81,201,8);ledge(26,204,173,11)})
 big('Mortuary vault',()=>{arch(116,68,62,147,13);for(let x of [69,106,143]){b(x,114,29,85,K);for(let u of [2,12,22])b(x+u,115,5,80,W);for(let y of [123,180])beam(x-2,y,33,6,I);skull(a,x+8,137,H)}ledge(41,199,150,16);bones(61,213,12)})
 big('Twin cask rack',()=>{truss(34,103,154,112);for(let y of [151,207]){beam(35,y,152,8);for(let x of [67,111,155])cask(x,y)}bail(181,215);ch(38,111,177,111,47)})
 big('Sump engine',()=>{for(let x of [52,174])pipe(x,89,18,126);beam(45,85,153,17,I);chainWheel(118,129,40);chainWheel(164,168,20);pipe(106,150,20,65);ring(119,129,8,B);vat(36,174,63,41);drip(79,105,66)})
 big('Watch desk and docket',()=>{truss(32,74,177,141);grate(44,86,154,71,10);beam(22,157,195,10);planks(40,167,163,48);scroll(58,161,37,47);scroll(114,162,28,37);lantern(184,89);candles(105,157,4);b(68,150,25,7,T)})
 big('Stair to nowhere',()=>{stairs(27,215,10);pier(158,91,35,124);lumps(a,[[161,88,15,10],[183,81,12,18],[202,204,21,11]],S);for(let j of [0,4,9])pole(31+j*13,168-9*j,38,4,I);ch(34,171,86,135,11);ch(86,135,150,90,16)})
 big('Sluice cistern',()=>{arch(116,76,56,139);pipe(101,78,30,68);ring(116,144,19,I,6);for(let x=110;x<=122;x+=3)drip(x,151,30);vat(40,181,154,34);chainWheel(175,167,20)})
 big('Laundry gantry',()=>{truss(35,77,170,138);ro(39,95,200,95,14);for(let x of [50,99,151])cloth(a,x,x===99?107:101,36,x===99?66:41,x===50?F:T,1,{bottom:'tatter'});vat(58,182,70,33);bail(151,215);broom(a,182,215)})
 big('Ratcatcher hutch',()=>{planks(51,136,138,79);beam(43,133,146,8);brace(34,143,100,96,K,11);brace(100,96,207,142,K,11);grate(65,147,75,68);b(151,145,23,69);ring(165,176,4,B);hang(108,116,27,33,T);straw(a,39,109,214,11,T);rat(62,215);rat(126,215)})
 big('Votive tomb',()=>{pier(100,87,42,105);arch(120,56,23,65);ledge(99,99,42);skull(a,114,89,H);bellDevice(a,120,135,B,2);ledge(56,187,136,14);ledge(42,201,166,14);for(let x of [61,151])candles(x,187,7);bones(83,214,18)})
 big('Gibbet court',()=>{truss(40,46,170,169);for(let x of [83,165]){cv(x,55,24);hangingCage(x-23,94,46,86);bones(x-19,175,8)}crow(a,189,46);woodpile(a,83,215,72,3)})
 big('Guardroom hearth',()=>{pier(76,41,72,117);for(let x of [39,155])pier(x,122,33,93);arch(113,105,44,110,13);ledge(33,106,161,14);baseCoal(69,215);woodpile(a,89,215,60,3);cv(112,137,34);bail(112,186,14);candles(72,106,5);jar(153,106,9,25,K)})
 big('Contraband stall',()=>{truss(30,85,172,130);hang(26,98,176,29,L);bench(a,44,215);table(a,57,215,143,43);for(let x of [75,96,120])jar(x,172,8,19+x%10,x===120?I:K);skull(a,139,162,H);crate(a,153,143,40,29);sack(a,187,215,35,39)})
 big('Spiral hoist steps',()=>{pier(101,39,33,176);b(112,40,10,175,I,3);for(let j=0;j<11;j++){let x=109+Math.round(Math.cos(j*.67)*45);let y=207-j*14
   if(j)brace(x,y+4,109+Math.round(Math.cos((j-1)*.67)*45),y+19,I,5)
   b(103,y+4,29,5,B);beam(x-30,y,76,8);rivet(a,116,y+2,I)}ring(117,40,12,B);ch(119,43,59,180,20)})
 big('Broken portcullis',()=>{arch(116,46,72,169,13);for(let j=0;j<14;j++){let h=48+Math.floor(24*Math.cos(j*.42));b(48+10*j,117,6,h,I);b(49+10*j,115+h,3,8,I)}beam(42,118,147,7,I);beam(42,133,147,6,I);lumps(a,[[68,204,26,11],[154,205,30,10],[181,190,20,25]],S)})
 big('Bell frame',()=>{truss(42,44,150,171);beam(61,84,114,9,I);cv(116,56,29);bell(116,97,36);for(let y of [112,116,155,159])b(y<140?97:89,y,y<140?39:55,3,B);bellDevice(a,116,130,I,3);ro(116,175,77,211,5);b(41,205,152,10,S);crow(a,54,44)})
 big('Woodworkers shed',()=>{truss(30,83,173,132);planks(44,97,145,64);for(let x of [51,104,149])chainWheel(x,127,16+x%7);table(a,38,215,155,41);woodpile(a,51,215,86,4);beam(62,163,103,10);ladder(a,220,215,188,81)})
 const far=(k,fn,depth=.45,at='floor')=>piece('LargeBackground',k,at,fn,depth)
 const stonework=(x,y,w,h,r=D,t=1)=>{
   a.rect(x,y,w,h,r[0])
   for(let j=0;j<h;j+=15)for(let u=-(j%2)*16;u<w;u+=32){
     let l=Math.max(0,u),len=Math.min(u+31,w)-l
     if(len>0)b(x+l,y+j,len,Math.min(14,h-j),r,Math.max(1,t+(hash(u,j,1)>.73?1:0)))
   }
 }
 const bars=(x,y,w,h)=>{for(let i=0;i<w;i+=9)b(x+i,y,3,h,I);b(x,y+h-6,w,6,I)}
 const window=(x,y,r,h)=>{
   arch(x,y,r,h,8,D)
   for(let u=-r+2;u<r-1;u++){
    let z=y+r-Math.floor(Math.sqrt((r-1)**2-u*u))
    for(let j=z;j<y+h;j++)a.px(x+u,j,idx(E.mist,j-z<12?0:j<y+h*.73?1:2))
   }
   for(let u=-r+5;u<r;u+=9){let z=y+r-Math.floor(Math.sqrt(r*r-u*u));b(x+u,z,3,h+y-z,I)}
   b(x-r,y+r+9,r*2,4,I);ledge(x-r-9,y+h,2*r+18)
 }
 const cells=(x,y,n,floors,w=55,h=74)=>{
   for(let j=0;j<floors;j++){
    const z=y+j*h
    for(let u=0;u<n;u++){
      let l=x+u*w,r=(w>>1)-8
      arch(l,z+11,r,h-11,7,D)
      if((j*3+u)%5!==1)bars(l-r,z+r+11,2*r,h-r-11)
      if((j+u)%4===0)cv(l-4,z+15,26)
      if((u+2*j)%4===1){ch(l-r,z+33,l+r,z+33,25);ring(l,z+59,5)}
    }
    ledge(x-(w>>1),z+h-6,n*w,8)
   }
 }
 const spikes=(x,y,n)=>{for(let j=0;j<n;j++)b(x+15*j,y-10,9,12,D);b(x,y,15*n,4,S)}
 const tower=(x,y,w,h)=>{stonework(x,y,w,h);spikes(x-2,y,Math.floor(w/15))
   for(let v=23;v<h-22;v+=43){
     for(let u=12;u<w-6;u+=18){a.rect(x+u,y+v,6,16,D[0]);if(hash(u,v,y)>.5)a.rect(x+u+1,y+v+3,3,10,E.mist[1])}
     b(x-3,y+v+20,w+6,5,D)
   }}
 const bridge=(x,y,w,h)=>{
   const count=Math.floor(w/19)
   for(let u=0;u<=count;u++)b(x+Math.round(w*u/count),y-28,4,28,I)
   beam(x-1,y-29,w+6,4,I);beam(x-4,y,w+10,8,K)
   for(let u=0;u<w-30;u+=32){brace(x+u,y+8,x+u+16,y+26,I,4);brace(x+u+16,y+26,x+u+32,y+8,I,4)}
   if(h>30)for(let u of [x,x+w-9])pole(u,y+6,h-6,11,K)
 }
 const cascade=(x,y,w,h)=>{for(let u=0;u<w;u++){let c=hash(u>>1,y,8);for(let j=0;j<h;j++)if(c>.12)a.px(x+u,y+j,U[c>.87?3:c>.46?2:1])}
   for(let j=0;j<18;j++)a.rect(x-17+(j*13%(w+22)),y+h-2+j%6,9+j%9,1,E.mist[j%3])}
 const roots=(x,y,w,h)=>{for(let j=0;j<w;j+=5){
   let l=10+Math.round(h*hash(j,y,3)),cx=x+j
   for(let v=0;v<l;v++){cx+=.45*Math.cos(j+v*.13);a.rect(Math.round(cx),y+v,Math.ceil(5*(1-v/l)),1,K[j%3]);if(v%29===0)line(Math.round(cx),y+v,Math.round(cx)+8,y+v+11,K[1])}}}
 const rose=(x,y,r)=>{
   ball(x,y,r,r,E.mist,1)
   for(let j=0;j<12;j++){let t=j*Math.PI/6;let u=Math.round(x+Math.cos(t)*r*.68),v=Math.round(y+Math.sin(t)*r*.68)
     ring(u,v,Math.floor(r*.17),D,3);brace(x,y,Math.round(x+r*Math.cos(t)),Math.round(y+r*Math.sin(t)),D,3)}
   ring(x,y,r,D,6);ring(x,y,r+4,S,4);ring(x,y,Math.round(r*.52),I,4);ball(x,y,14,14,D);bellDevice(a,x,y-5,B,3)
 }
 far('East cell gallery',()=>{cells(65,62,5,3);bridge(40,210,269,0);ch(44,72,308,72,62)})
 far('Blackwater spillway',()=>{for(let x of [80,178,276]){arch(x,104,37,139,12);bars(x-35,148,70,81);cascade(x-31,230,62,47)}ledge(28,277,300);for(let x of [121,221])pier(x,94,16,183)})
 far('Penitents rose',()=>{arch(166,39,96,229,15);rose(166,121,58);for(let x of [114,166,218])window(x,201,14,56);ledge(52,268,226,13);pennant(37,92,36,148,F);pennant(259,92,36,148,F)},.58)
 far('Chain ferry',()=>{for(let x of [41,296]){tower(x,78,45,198);chainWheel(x+23,90,22)}ch(60,68,318,68,35);ch(61,109,314,109,48);cv(171,101,60);cv(216,97,64);beam(168,158,51,5,I);hangingCage(144,176,98,80);bridge(135,254,117,0)},.38)
 far('Dry cistern stair',()=>{arch(165,68,130,216,12);stairs(42,282,17);for(let j=0;j<6;j++)pole(45+j*39,238-j*27,38,5,I);brace(45,238,241,103,I);pier(263,73,25,210);ch(75,120,267,74,90)})
 far('Hanging court',()=>{truss(42,42,268,239);for(let [x,z] of [[102,120],[180,163],[253,92]]){cv(x,54,z-68);hangingCage(x-27,z,54,87);bones(x-22,z+80,7)}ch(54,53,298,53,66);web(55,56,85,75)},.64)
 far('Cistern skyline',()=>{tower(54,88,63,193);tower(151,44,78,237);tower(252,113,66,168);bridge(111,175,150,0);ch(87,83,182,50,38);ch(188,50,300,112,35)},.2)
 far('Mortuary colonnade',()=>{for(let x of [70,174,278]){arch(x,97,40,180,12);for(let j=0;j<5;j++){let y=158+j*24;for(let u=-26;u<=28;u+=18)if(hash(u,y,x)>.19)skull(a,x+u-5,y,[D[0],S[1],S[2],S[3]]);b(x-38,y+10,76,7,D)}}ledge(16,277,315,12)},.35)
 far('Waterwheel chamber',()=>{arch(154,54,114,221,13);chainWheel(148,165,94);for(let j=0;j<16;j++){let t=j*Math.PI/8;beam(136+Math.round(91*Math.cos(t)),161+Math.round(91*Math.sin(t)),25,8,K)}pier(133,165,32,112);ring(149,165,23,B,6);cascade(229,111,28,165);bridge(39,265,232,0)})
 far('Drowned windows',()=>{for(let [x,y] of [[75,121],[172,59],[269,121]])window(x,y,37,259-y);ledge(27,267,290);for(let j=0;j<57;j++)a.rect(28+j*23%254,269+j%19,10+j%27,1,U[j%3])},.31)
 far('Flue forest',()=>{for(let j=0;j<7;j++){let h=86+(j*67%143),x=46+j*39;pipe(x,276-h,17,h);ring(x+8,276-h,16,I,6);if(j%2)drip(x+7,276-h+11,53)}beam(34,232,287,11,I);chainWheel(171,214,42);chainWheel(230,189,23)},.6)
 far('Collapsed bridge',()=>{tower(29,142,60,137);tower(274,128,60,151);bridge(60,144,94,0);bridge(211,136,93,0);ch(151,118,214,108,121);for(let j=0;j<5;j++)brace(153+j*3,149+j*11,171+j*4,171+j*14,K);cv(213,138,102);ring(213,246,9)})
 far('Gaol tribunal',()=>{cells(66,71,4,1,72,128);bridge(31,196,285,0);for(let x of [32,143,275])pennant(x,175,42,109,L);for(let x of [35,299])pier(x,49,23,237)},.54)
 far('Spiral well',()=>{pier(143,29,58,248);b(163,27,16,250,I,3);for(let j=0;j<23;j++){let u=3.8+j*.54,x=169+Math.round(85*Math.cos(u)),y=268-10*j;brace(x,y+5,171,y+10,I,4);b(158,y+3,26,5,B);beam(x-28,y,57,7,K);pole(x-15,y-23,23,4,I);brace(x-15,y-23,154+Math.round(85*Math.cos(u+.54)),y-33,I,2)}ch(142,42,48,266,8)})
 far('Sluice inspection deck',()=>{cells(83,150,3,1,95,120);bridge(41,148,269,0);for(let x of [62,155,254]){pipe(x,64,19,78);ring(x+10,73,17);chainWheel(x+9,111,19)}ch(56,55,288,55,56)})
 far('Castle foundations',()=>{for(let x of [94,222]){arch(x,80,52,191,13);arch(x,113,35,158,9,D);arch(x,141,21,130,7,D);cv(x,150,51);lantern(x,201)}pier(143,61,30,217);ledge(23,54,274,15);roots(36,68,250,45)},.28)
 far('Lost dormitory',()=>{planks(39,77,273,194);for(let x of [44,135,225]){for(let u of [x,x+82])pole(u,82,190);for(let y of [130,185,240])bunk(x,y)}ladder(a,174,270,134,102);pennant(60,68,28,70,T);web(305,78,-73,78)},.52)
 far('Floodgate gears',()=>{truss(35,54,273,227);grate(62,82,218,186,13);for(let y of [110,189,231])beam(54,y,236,9,I);chainWheel(126,150,66);chainWheel(220,126,33);chainWheel(219,205,43);cv(290,67,190)})
 far('Vault ribs',()=>{for(let x of [103,255]){arch(x,55,66,182,11);cv(x,58,82);lantern(x,141)}pier(165,46,28,241);web(166,53,-91,105);web(195,54,92,92)},.48,'ceiling')
 far('Low ceiling hoist',()=>{beam(26,32,308,17,K);for(let [x,r,h] of [[74,29,148],[183,44,211],[286,22,93]]){chainWheel(x,53,r);cv(x-r,52,h-31);cv(x+r,52,h-31);ch(x-r,h+20,x+r,h+20,24);ring(x,h+45,10)}},.66,'ceiling')
 far('Gaol chapel apse',()=>{arch(172,37,103,231,13);for(let [x,y] of [[110,126],[172,72],[234,126]])window(x,y,20,244-y);ledge(57,260,231,17);ch(77,137,268,137,57);bell(174,197,22)},.39)
 far('Underground quay',()=>{for(let x of [54,128,230,301])pole(x,94,190,14,K);bridge(44,169,273,0);truss(74,48,142,123);cv(153,56,51);bail(153,121,15);for(let x of [90,169,239])cask(x,167);ch(59,209,307,209,48);ring(186,262,12)},.49)
 far('Rift under the roots',()=>{stonework(33,39,266,51);for(let x of [33,248])pier(x,58,49,196);roots(42,79,245,115);web(78,92,69,102);ch(66,83,263,83,131);cv(167,214,40);ring(167,260,11)},.53,'ceiling')
 far('Execution bell tower',()=>{tower(100,159,126,127);for(let x of [97,210])pier(x,61,19,111);arch(163,53,46,112,11);cv(163,55,25);bell(163,84,34);pennant(145,164,37,108,L);bridge(36,219,75,0);bridge(220,219,101,0)},.23)
 far('The last passage',()=>{for(let j=0;j<4;j++){let r=124-j*29;arch(169,43+41*j,r,241-41*j,11,j%2?D:S)}grate(140,220,58,63);for(let x of [75,259]){cv(x,105,92);lantern(x,198)}ch(63,128,274,128,59)},.32)
 return all
}

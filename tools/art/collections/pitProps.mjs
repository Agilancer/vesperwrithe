import {Img} from '../px.mjs'
import {ENV as E,ZOMBIE as Z} from '../palette.mjs'
import {prop,box,chainS,chainV,skull,cloth,ol,Shape,render,barrel,crate,sack,rivet,bellDevice,stamp} from '../deco/_craft.mjs'
const {iron:I,stone:S,wood:W,deep:D,grass:G,mist:M}=E,B=[D[1],...Z.bone]
export const PIT='wardKeys curfew saintsCage outflow ragBell stolenGrain balance lastTransit cisternTap rollCall'.split(' ').map((k,i)=>prop(k,['wall','wall','wall','floor','wall','floor','ceil','floor','wall','floor'][i],()=>{
const a=new Img(72,84),b=(x,y,w,h,r=I,v=2)=>box(a,x,y,w,h,r,v),ch=(...args)=>chainS(a,...args,I),ring=(x,y,r)=>{let s=new Shape(72,84);s.ring(x,y,r-1.8,r,1);render(a,s,{1:{R:I,b:3,mode:'box'}})}
switch(i){
case 0:b(7,4,56,9,W);for(let x of [9,57])b(x,3,4,11)
for(let x of [16,25,34,43,52]){let y=23+x%7;rivet(a,x-1,8,I);ring(x,14,4);b(x-1,17,2,y-15,I,3);b(x,y-2,4,2);a.px(x+3,y+1,I[4])}break
case 1:b(10,5,6,42,W);for(let j=0;j<4;j++)a.line(15,28-j,33,10-j,W[j]);b(7,5,46,6,W);b(10,6,6,5);b(10,32,6,5);ring(42,14,4)
for(let j=0;j<15;j++){let r=4+Math.floor(j*j/29);for(let x=-r;x<=r;x++)a.px(42+x,17+j,I[Math.round(2+1.6*Math.cos(3*x/r-1))])}
b(30,30,25,3);chainV(a,42,33,48);ring(42,50,3);break
case 2:b(17,30,38,8,W);b(15,28,42,3);skull(a,31,18,B);for(let x of [19,25,45,51])b(x,12,2,16)
for(let j=0;j<14;j++){a.rect(36-j,2+j,2*j+1,1,W[1]);a.rect(34-j,2+j,3,1,I[3]);a.rect(36+j,2+j,3,1,I[4])}b(16,15,40,3);b(33,29,6,7);rivet(a,35,31,I);break
case 3:for(let x=-22;x<=22;x++){let y=26-Math.round(Math.sqrt(484-x*x));a.rect(36+x,y,1,45-y,D[0]);a.rect(36+x,y,1,6,S[2]);a.px(36+x,y,S[4]);if(Math.abs(x)>16||x%6===0)b(36+x,y+6,1,39-y,Math.abs(x)>16?S:I,3)}
b(18,28,36,2);for(let j=0;j<10;j++)a.rect(9+j*17%39,44+j%4,4+j%8,1,M[j%3]);break
case 4:cloth(a,20,6,31,57,Z.ragB,2,{bottom:'swallow'});b(11,4,49,3);bellDevice(a,35,23,I,3);for(let x of [13,55,22,46])b(x,2,3,7);break
case 5:sack(a,32,42,21,31);barrel(a,52,42,16,23);crate(a,5,25,24,17);stamp(a,['.......a..a....','......abbbba...','.....abbdbba...','....abbbaaaaa..','...abbbbb......','aaa.a..a.......'],{a:Z.bone[0],b:Z.bone[1],d:D[0]},32,37);break
case 6:chainV(a,36,1,19);b(12,18,49,3);ring(36,18,5);for(let x of [14,58]){ch(x,20,x-10,43);ch(x,20,x+10,43);chainV(a,x,20,43);for(let j=0;j<5;j++)b(x-11+j*2,43+j,23-4*j,1,j===0?I:W)}break
case 7:for(let j=0;j<4;j++)b(5,12+j*5,62,5,W)
for(let x of [12,55]){b(x,11,5,22);rivet(a,x+1,16,I);rivet(a,x+1,27,I)}ch(15,10,57,32);ch(15,32,57,10);ring(36,18,4);b(31,20,10,9);a.rect(35,23,2,4,D[0]);break
case 8:b(28,3,27,29,S);b(30,5,23,25);for(let x of [32,49])for(let y of [7,25])rivet(a,x,y,I)
for(let j=0;j<15;j++)a.rect(13,10+j,30,1,I[[1,2,3,4,3,3,2,2,2,2,1,1,1,0,0][j]])
a.rect(7,12,14,12,D[0]);ring(14,18,9);for(let j of [11,14,16])a.rect(j,24,1,25+j%5,M[j%3]);for(let j=0;j<6;j++)b(6+j*4,55,3,5);break
case 9:for(let x of [13,54]){b(x,23,5,25,W);b(x,42,5,4)}b(8,19,56,6,W);b(15,39,41,3,W);b(13,17,34,3,Z.ragB)
for(let x=15;x<46;x++){let y=5+Math.round(3*Math.pow(((x-15)%16-7)/8,2));a.rect(x,y,1,17-y,B[2]);if(x%5)a.rect(x,y+3,1,1,Z.ragB[1]).rect(x,y+6,1,1,Z.ragB[2])}
a.rect(30,8,1,10,W[1]);b(51,13,7,6);a.line(54,14,63,2,B[2]).line(56,12,64,2,B[3]);break
}
ol(a,D[0]);let q=a.bounds();return a.crop(q.x,q.y,q.w,q.h)
}))

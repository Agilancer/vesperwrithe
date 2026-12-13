import {Img} from '../px.mjs'
import {ENV as E,ZOMBIE as Z} from '../palette.mjs'
import {ol,box,chainS,chainV,rivet,skullS,bellDevice,rope,Shape,render} from '../deco/_craft.mjs'
const {iron:I,wood:W,stone:S,deep:D,grass:G,mist:M}=E,B=[D[1],...Z.bone]
export const chain=I
export default ()=> 'drawbridge sluice ossuary winch spillway gallows vault tollbell portcullis seepstone'.split(' ').map((k,i)=>({
 k,h:[18,16,17,20,19,21,21,23,19,17][i],chain:i===3||i===5,
 run(n){
 const a=new Img(n*16,this.h),R=[W,I,S,W,S,W,D,I,I,S][i]
 for(let t=0;t<n;t++){
 const x=t*16,end=!t||t===n-1,c=x+8
 const boxAt=(u,y,w,h,r=I,b=2)=>box(a,x+u,y,w,h,r,b)
 const ring=(y,r)=>{let s=new Shape(a.w,a.h);s.ring(c,y,r-2,r,1);render(a,s,{1:{R:I,b:3,mode:'box'}})}
 switch(i){
 case 0:chainS(a,x+1,5,x+14,5,I,8);if(end)boxAt(6,4,4,6);break
 case 1:for(let j=1;j<16;j+=4)boxAt(j,4,2,9);boxAt(0,10,16,3);break
 case 2:boxAt(0,4,16,10,D);skullS(a,c-3,5,B);boxAt(0,13,16,2,S);boxAt(0,4,2,9,S);break
 case 3:if(end){ring(11,6);boxAt(2,10,12,2,W);boxAt(7,4,2,13);rivet(a,c-1,10,I)}else boxAt(0,5,16,4,W);break
 case 4:for(let j=0;j<16;j++){let h=[8,5,6,3,2,2,1,1][Math.min(j,15-j)];a.rect(x+j,5,1,h,D[3]);if(j<3)a.rect(x+j,5+h,1,4-j,G[1])}break
 case 5:if(end){rope(a,c,5,c,14,Z.ragB,2);ring(15,4)}else{rope(a,x+1,5,x+14,5,Z.ragB,2,6)}break
 case 6:for(let j=0;j<5;j++)boxAt(j,5+j*2,16-2*j,2,S,3);boxAt(6,14,4,5,S);break
 case 7:if(end||2*t===n-1){chainV(a,c,4,10);bellDevice(a,c,10,E.bronze,2)}else chainS(a,x+1,5,x+14,5,I,4);break
 case 8:for(let j of [2,9]){boxAt(j,4,4,9);boxAt(j+1,12,2,4)}boxAt(0,7,16,3,W);break
 case 9:boxAt(1,4,14,5,D,3);for(let j of [2,5,11])boxAt(j,6,2,j===5?9:5,G,1);break
 }
 for(let y=0;y<5;y++)a.rect(x,y,16,1,(R===W?[W[3],W[2],W[2],W[1],W[0]]:[M[2],S[4],R[3],R[2],R[0]])[y])
 if([0,3,5,8].includes(i)){boxAt(2,0,4,6);rivet(a,x+3,2,I,2)}
 else a.rect(x+15,1,1,3,D[1])
 }
 ol(a,D[0]);return a
 }}))

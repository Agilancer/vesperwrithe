import {Img} from '../px.mjs'
import {Tex,bond,cells,weather,paint,vary3,wpx} from '../tiles.mjs'
import {ENV as E} from '../palette.mjs'
import {bellDevice} from '../deco/_craft.mjs'
const {deep:D,iron:I,grass:G}=E
export const pitWalls = 'weeping basalt lacing riveted floodline grates oldBond blindArcade tally vaultSeal'.split(' ').map((k,i)=>{
let t=new Tex(128,128),seed=783+i
if(i%2===0)cells(t,[9,0,7,0,12,0,10,0,8][i],i===4?18:12,{seed,k:.8})
else bond(t,i===3?32:i===7?16:8,i===3?64:32)
if(i!==3)weather(t,seed,.23,.8)
let a=paint(t,i===3?I:D,{base:1,joint:0,top:i===1?1:0,vary:vary3(seed,.19,.88)})
if(i===0||i===4)for(let x of [5,27,64,69,91,120])for(let y=0;y<18+x%43;y++)wpx(a,x,13*x+y,G[y<6?1:0])
if(i===2)for(let x of [0,64])for(let y=0;y<128;y++)for(let j=-3;j<=3;j++)wpx(a,x+j,y,I[Math.abs(j)===3?0:y%16<2?2:1])
if(i===3)for(let y=0;y<128;y+=32)for(let x=4;x<128;x+=8)for(let j of [3,27])a.rect(x,y+j,2,2,I[2]).rect(x,y+j+2,2,1,I[0])
if(i===4)for(let y of [37,99])for(let x=0;x<128;x++)wpx(a,x,y+Math.round(2*Math.sin(Math.PI*x/32)),I[2])
if(i===5)for(let [x,y] of [[13,19],[77,83]]){a.rect(x,y,36,25,I[2]).rect(x+2,y+2,32,21,D[0]);for(let j=5;j<34;j+=5)a.rect(x+j,y+2,2,21,I[1]);a.rect(x,y+12,36,2,I[2])}
if(i===6)for(let j=-4;j<=4;j++)for(let x=0;x<128;x++)wpx(a,x,2*x+j,D[Math.abs(j)===4?0:2])
if(i===7)for(let x=0;x<128;x++){let d=x%64-32,y=40-Math.round(Math.sqrt(1024-d*d));a.rect(x,y,1,6,D[2]);if(Math.abs(d)>=28)a.rect(x,0,1,128,D[2]);else a.rect(x,y+6,1,3,D[0])}
if(i===8)for(let [x,y] of [[15,18],[36,20],[79,93]]){for(let j=0;j<4;j++)a.line(x+4*j,y,x+4*j-1,y+9,D[2]);a.line(x-2,y+8,x+15,y+1,D[2])}
if(i===9)for(let x of [32,96])for(let y of [32,96]){let p=x===32?y:y+8;for(let j=0;j<16;j++){a.rect(x-j,p-16+j,2*j+1,2,I[1]);a.rect(x-j,p+15-j,2*j+1,2,I[1])}bellDevice(a,x,p-5,I,2)}
return {k,a}
})

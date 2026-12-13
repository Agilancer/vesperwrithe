import {Img,hash} from '../px.mjs'
import {ramps,seedOf} from './materials.mjs'
import {box,chainS,chainV,ol,cloth,rivet,idx,Shape,render} from '../deco/_craft.mjs'
import {paintSet} from './paint.mjs'
import {furnish} from './scenes.mjs'
import {branch,trunk,lobe,boulder,roots} from '../woods_kit.mjs'
import {wheel} from '../bm_props.mjs'
import {THEMES} from '../tiles.mjs'
export async function district(id,s){
 const seed=seedOf(s.motif),R=ramps[s.stone],C=ramps[s.cloth],A=ramps[s.edge],{wood:W,iron:I,deep:D,stone:S}=ramps,P=s.profile.split(' ').map(Number)
 const set=paintSet(s);await furnish(id,s,set)
 const parts=set.props.map(p=>({name:p.k,img:p.paint()}))
 if(THEMES.includes(id)){
   const {atlas,meta}=await (await import('../deco/'+id+'.mjs')).bake()
   parts.unshift(...atlas.items.filter((p,i)=>meta.props[i].at==='floor'&&!meta.props[i].flame&&p.img.w<82&&p.img.h<81))
 }
 const wild=s.family==='wild',garden=s.family==='garden',works=s.family==='works',city=s.family==='city',royal=s.family==='royal'
 let a,all=[]
 const b=(x,y,w,h,r=R,t=2)=>box(a,x,y,w,h,r,t)
 const ring=(x,y,r,m=A)=>{let q=new Shape(a.w,a.h);q.ring(x,y,r-3,r,1);render(a,q,{1:{R:m,b:2,mode:'box'}})}
 const item=(x,y,j)=>{const p=parts[(j+seed)%parts.length];a.blit(p.img,x-(p.img.w>>1),y-p.img.h)}
 const device=(x,y)=>s.shape.forEach((row,j)=>{for(let u=0;u<9;u++)if(parseInt(row,16)&256>>u)a.px(x+u-4,y+j,idx(A,j<4?3:2))})
 const column=(x,y,h,w=12)=>{b(x,y,w,h);for(let j=3;j<h-5;j+=17)b(x,y+j,w,3,R,1);for(let z of [y,y+h-7])b(x-3,z,w+6,7,A);b(x+3,y+7,2,h-14,R,1)}
 const roof=(x,y,w,h)=>{for(let j=0;j<h;j++){let d=Math.floor((1-j/h)*w*.46);a.rect(x+d,y+j,w-2*d,1,idx(C,j%6===0?3:j%6===5?0:1+((j>>3)%2)))}b(x-3,y+h,w+6,6)}
 const arch=(x,y,r,h)=>{for(let u=-r;u<=r;u++){let z=Math.round(Math.sqrt(r*r-u*u));a.rect(x+u,y+r-z,1,h-r+z,D[0]);a.rect(x+u,y+r-z,1,6,idx(R,2+(Math.abs(u)%9<2?1:0)));a.px(x+u,y+r-z,idx(A,3))}
 for(let u of [x-r,x+r-7])column(u,y+r,h-r,8);b(x-5,y-3,11,11,A)}
 const cable=(x,y,w,h)=>chainS(a,x,y,x+w,y,I,h)
 const flora=(x,y,h,j)=>{let lean=(j%3-1)*9;trunk(a,x,y-h,y,7,{R:W,seed:j,wb:13});roots(a,x,y,18,{seed:j});for(let k=0;k<5;k++){
 const u=x+(k%2?1:-1)*(10+P[(j+k)%8]*2)+lean,z=y-h+8*k
 branch(a,[[x,z+21],[u,z]],5,1)
 if(id!=='woods6')lobe(a,u,z,11+P[k],8+P[k],seed+j+k,{R:A,b:1})}}
 const trim=(x,y,w,j)=>{
 if(wild||garden)for(let u=0;u<w;u+=9)lobe(a,x+u,y,7,3+P[(j+u)%8],j+u,{R:city?C:ramps.leaf,b:1})
 else if(works){for(let u=4;u<w-3;u+=12)rivet(a,x+u,y-2,I,2)}
 else for(let u=1;u<w-4;u+=6)b(x+u,y,4,P[(j+u)%8],A,1)}
 function draw(group,k,at,j,fn){
  a=new Img(420,410);fn();ol(a,D[0]);let q=a.bounds()
  if(q.x===0||q.y===0||q.x+q.w===420||q.y+q.h===410)throw Error(id+k+j)
  all.push({group,k:s.motif+'-'+k+'-'+(j+1),at,depth:[1,.83,1,.25+(j%5)*.09][['Scenery','Hangings','LargeScenery','LargeBackground'].indexOf(group)],img:a.crop(q.x,q.y,q.w,q.h)})
 }
 for(let j=0;j<30;j++)draw('Scenery',['plinth','stall','frame','cart','alcove','steps','shrine','bench','cache','marker'][j%10],'floor',j,()=>{
 const w=46+P[j%8]*5,x=200-(w>>1),y=280-P[(j+1)%8],h=30+P[(j+2)%8]*4
 switch(j%10){
 case 0:column(191,y,h,18);b(x,y,w,5);break
 case 1:for(let u of [x,x+w-6])column(u,y-75,111,6);roof(x-6,y-94,w+12,18);break
 case 2:arch(200,y-94,w>>1,94);break
 case 3:for(let u of [x+10,x+w-13])wheel(a,u,y+17,14);b(x-11,y,w+23,6,W);break
 case 4:b(x,y-84,w,84,D);for(let u of [x,x+w-5])b(u,y-84,5,84);b(x-4,y-90,w+8,7);break
 case 5:for(let u=0;u<4;u++)b(x-u*7,y+u*7,w+14*u,7);break
 case 6:column(195,y-103,109,10);ring(200,y-72,23);break
 case 7:for(let u of [x+2,x+w-9])b(u,y,7,28,W);b(x+4,y+20,w-8,4,W);break
 case 8:for(let u=0;u<4;u++)b(x,y+u*7,w,7,W);for(let u of [x+6,x+w-10])b(u,y,4,28,I);break
 case 9:b(x+4,y-97,w-8,99,K());device(200,y-94);break}
 function K(){return wild?W:D}
 b(x-4,y,w+8,8);trim(x,y+4,w,j);item(200,y,j)
 if(j>=10){if(wild||garden)flora(x-11,y+10,58,j);else{column(x-14,y-h,h+8,8);device(x-10,y-h+9)}}
 if(j>=20){item(x+w+26,y+6,j+3);b(x+w-9,y+6,75,6,R)}
 })
 for(let j=0;j<40;j++)draw('Hangings',['swag','sign','pendant','standard','shelf','wheel','screen','triptych','shutter','chime'][j%10],j%2?'ceiling':'wall',j,()=>{
 const w=48+6*P[j%8],x=200-(w>>1),y=135,h=26+P[(j+1)%8]*6
 b(x-5,y,w+10,6,city?W:R);trim(x,y+4,w,j)
 if(j%2)for(let u of [x,x+w])chainV(a,u,y-18-j%13,y)
 switch(j%10){
 case 0:cable(x,y,w,h);for(let u=0;u<=4;u++)ring(x+Math.round(w*u/4),y+Math.round(h*Math.sin(u*Math.PI/4)),5);break
 case 1:for(let u of [x+9,x+w-9])chainV(a,u,y+5,y+30);b(x,y+30,w,25,W);device(200,y+37);break
 case 2:chainV(a,200,y+5,y+h);ring(200,y+h+9,12);device(200,y+h+5);break
 case 3:cloth(a,x+8,y+6,w-16,h,C,2,{bottom:['tatter','point','swallow','scallop'][j/10|0]});device(200,y+16);break
 case 4:item(200,y,j);for(let u of [x,x+w-7])b(u,y+5,7,16);break
 case 5:wheel(a,200,y+29,24);ring(200,y+29,26);break
 case 6:for(let u=0;u<w;u+=7)b(x+u,y+6,4,h,I);b(x,y+h,w,6);break
 case 7:for(let u of [-1,0,1]){b(192+u*18,y+6,16,h-11*Math.abs(u),C);device(200+u*18,y+11)}break
 case 8:for(let u=0;u<h;u+=7)b(x,y+u+6,w,7,W);for(let u of [x+5,x+w-8])b(u,y,4,h+10,I);break
 case 9:for(let u=5;u<w;u+=13){let z=y+18+P[u%8]*4;chainV(a,x+u,y+6,z);b(x+u-4,z,9,14,A)}break}
 if(j>=10)cable(x,y+4,w,13+j)
 if(j>=20)for(let u of [x,x+w]){chainV(a,u,y+4,y+h+12);ring(u,y+h+14,6)}
 if(j>=30){b(x-8,y-22,w+16,6);device(200,y-18);b(197,y-16,6,16)}
 })
 for(let bg of [false,true])for(let j=0;j<25;j++)draw(bg?'LargeBackground':'LargeScenery',['gallery','pavilion','crossing','tower','court'][j%5],'floor',j,()=>{
 const n=bg?3:2,w=60+P[j%8]*3,x=200-(n*w>>1),h=112+P[(j+1)%8]*7+(bg?45:0),y=320-h
 for(let u=0;u<n;u++){
 const l=x+w*u,m=l+(w>>1),z=y+(j%5===3?u*31:0)
 if(wild){flora(m,320,320-z,j+u);boulder(a,l,294,w,26,j+seed,{R});if(j%5===1)roof(l,z,w,39)}
 else if(j%5===0||j%5===4){arch(m,z,w>>1,320-z);if(j%5===4)cloth(a,m-10,z+28,20,54,C,1,{bottom:'point'})}
 else if(j%5===1||j%5===3){for(let k=z;k<320;k+=13)b(l,k,w,Math.min(13,320-k),R,1);roof(l-5,z-43,w+10,44);arch(m,z+17,21,303-z)}
 else{column(m-9,z,320-z,18);b(l,z+12,w,9);cable(l,z,w,36)}
 if(works)wheel(a,m,z+52,18+P[u])
 if(garden)flora(l,320,98+j,j+u)
 if(bg){b(l,270,w,7);for(let v=0;v<w;v+=12)b(l+v,251,3,19,I);b(l,249,w,4,I)}
 else item(m,320,j+u*4)
 }
 if(j>=5){b(x-8,y-9,n*w+16,10);trim(x,y,n*w,j)}
 if(j>=10){column(x-14,y-12,h+12);column(x+w*n+2,y-12,h+12);cable(x,y,w*n,51)}
 if(j>=15){item(x+27,320,j+9);item(x+w*n-26,320,j+13)}
 if(j>=20){roof(x-15,y-75,n*w+30,62);ring(200,y-31,17);device(200,y-35)}
 b(x-20,320,w*n+40,12);trim(x-14,326,w*n+28,j)
 })
 return all
}

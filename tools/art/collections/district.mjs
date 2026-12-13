import {refinements,refineBase,distant} from './review.mjs'
import {Img,hash} from '../px.mjs'
import {ramps,seedOf} from './materials.mjs'
import {skull,box,chainS,chainV,ol,cloth,rivet,idx,Shape,render} from '../deco/_craft.mjs'
import {paintSet} from './paint.mjs'
import {furnish} from './scenes.mjs'
import {branch,trunk,lobe,boulder,roots} from '../woods_kit.mjs'
import {wheel} from '../bm_props.mjs'
import {THEMES} from '../tiles.mjs'
export async function district(id,s){
 const seed=seedOf(s.motif),R=ramps[s.stone],C=ramps[s.cloth],A=ramps[s.edge],{wood:W,iron:I,deep:D,stone:S}=ramps,P=s.profile.split(' ').map(Number)
 const set=paintSet(s);await furnish(id,s,set)
 const polish=!!s.review
 if(polish)refineBase(id,s,set)
 const parts=set.props.map(p=>({name:p.k,img:p.paint()}))
 if(THEMES.includes(id)){
   const {atlas,meta}=await (await import('../deco/'+id+'.mjs')).bake()
   parts.unshift(...atlas.items.filter((p,i)=>meta.props[i].at==='floor'&&!meta.props[i].flame&&p.img.w<82&&p.img.h<81))
 }
 const wild=s.family==='wild',garden=s.family==='garden',works=s.family==='works',city=s.family==='city',royal=s.family==='royal'
 let a,all=[],detail
 const b=(x,y,w,h,r=R,t=2)=>box(a,x,y,w,h,r,t)
 const ring=(x,y,r,m=A)=>{let q=new Shape(a.w,a.h);q.ring(x,y,r-3,r,1);render(a,q,{1:{R:m,b:2,mode:'box'}})}
 const item=(x,y,j)=>{const p=parts[(j+seed)%parts.length];a.blit(p.img,x-(p.img.w>>1),y-p.img.h)}
 const device=(x,y)=>s.shape.forEach((row,j)=>{for(let u=0;u<9;u++)if(parseInt(row,16)&256>>u)a.px(x+u-4,y+j,idx(A,j<4?3:2))})
 const column=(x,y,h,w=12)=>{b(x,y,w,h);for(let j=3;j<h-5;j+=17)b(x,y+j,w,3,R,1);for(let z of [y,y+h-7])b(x-3,z,w+6,7,A);b(x+3,y+7,2,h-14,R,1)}
 const roof=(x,y,w,h)=>{
  if(polish){
   const rise=id==='spire'?Math.min(y-6,Math.floor(h*1.75)):city?P[(w+x)%8]*2:0
   y-=rise;h+=rise
   if(works){b(x+7,y+3,11,h,I);b(x+4,y,17,6,I)}
  }
  for(let j=0;j<h;j++){let d=Math.floor((1-j/h)*w*.46);if(polish&&city)d=Math.floor(d/6)*6;a.rect(x+d,y+j,w-2*d,1,idx(C,j%6===0?3:j%6===5?0:1+((j>>3)%2)))}b(x-3,y+h,w+6,6)}
 const arch=(x,y,r,h)=>{for(let u=-r;u<=r;u++){let z=Math.round(Math.sqrt(r*r-u*u));a.rect(x+u,y+r-z,1,h-r+z,D[0]);a.rect(x+u,y+r-z,1,6,idx(R,2+(Math.abs(u)%9<2?1:0)));a.px(x+u,y+r-z,idx(A,3))}
 for(let u of [x-r,x+r-7])column(u,y+r,h-r,8);b(x-5,y-3,11,11,A)}
 const cable=(x,y,w,h)=>chainS(a,x,y,x+w,y,I,h)
 const flora=(x,y,h,j)=>{let lean=(j%3-1)*9;trunk(a,x,y-h,y,7,{R:W,seed:j,wb:13});roots(a,x,y,18,{seed:j});for(let k=0;k<5;k++){
 const u=x+(k%2?1:-1)*(10+P[(j+k)%8]*2)+lean,z=y-h+8*k
 branch(a,[[x,z+21],[u,z]],5,1)
 if(id!=='woods6')lobe(a,u,z,11+P[k],8+P[k],seed+j+k,{R:polish&&garden?ramps.leaf:A,b:1})}}
 const trim=(x,y,w,j)=>{
 if(wild||garden)for(let u=0;u<w;u+=9)lobe(a,x+u,y,7,3+P[(j+u)%8],j+u,{R:polish&&id==='woods6'?ramps.ash:city?C:ramps.leaf,b:1})
 else if(works){for(let u=4;u<w-3;u+=12)rivet(a,x+u,y-2,I,2)}
 else for(let u=1;u<w-4;u+=6)b(x+u,y,4,P[(j+u)%8],A,1)}
 function draw(group,k,at,j,fn){
  a=new Img(420,410);detail=refinements(a,id,s);fn();ol(a,D[0]);if(polish&&group==="LargeBackground")distant(a,id==="woods_crypt");let q=a.bounds()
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
 case 9:if(polish){
  for(let v=0;v<6;v++)b(x+4,y-72+v*12,w-8,12,wild?W:R,1)
  for(let l of [x+5,x+w-10])b(l,y-72,5,72,I)
  cloth(a,188,y-70,24,52,C,2,{bottom:'point'});detail.carving(200,y-65)
 }else{b(x+4,y-97,w-8,99,K());device(200,y-94)}break}
 function K(){return wild?W:D}
 b(x-4,y,w+8,8);trim(x,y+4,w,j);item(200,y,j)
 if(j>=10){if(wild||garden){if(!polish||j%5===1)flora(x-(polish?34:11),y+10,58,j);else boulder(a,x-22,y-8,25,19,j,{R:S})}else{column(x-14,y-h,h+8,8);device(x-10,y-h+9)}}
 if(polish)detail.scenery(j,x,y,w)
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
 if(polish)detail.hanging(j,x,y,w,h)
 if(j>=10&&(!polish||j%3===0))cable(x,y+4,w,13+j)
 if(polish&&j>=10&&j<20){for(let u of [x,x+w])b(u-3,y-4,7,15,A);b(x-6,y-5,w+12,4,I)}
 if(j>=20)for(let u of [x,x+w]){chainV(a,u,y+4,y+h+12);ring(u,y+h+14,6)}
 if(j>=30){b(x-8,y-22,w+16,6);device(200,y-18);b(197,y-16,6,16)}
 })
 for(let bg of [false,true])for(let j=0;j<25;j++)draw(bg?'LargeBackground':'LargeScenery',['gallery','pavilion','crossing','tower','court'][j%5],'floor',j,()=>{
 const old=['cloister','undercroft','chapel','lab','stacks'].includes(id)&&!s.detailPass
 const n=old?(bg?3:2):bg?2+(j%2):1+(j%2),w=old?60+P[j%8]*3:Math.min(n===3?84:115,68+P[j%8]*6),x=200-(n*w>>1),h=112+P[(j+1)%8]*7+(bg?45:0),y=320-h
 const r=(k)=>hash(j,k,seed)
 if(!old&&wild){
  const bottom=318
  const tree=(l,z)=>{
    if(!polish)return flora(l,bottom,318-z,j+l)
    if(id==='woods2'){
      trunk(a,l,z+16,bottom,15,{R:W,seed:j+l})
      for(let q of [-1,1]){
        branch(a,[[l,z+76],[l+q*29,z+56],[l+q*53,z+13]],13,3)
        lobe(a,l+q*44,z+17,37,24,seed+l+q,{R:ramps.leaf,b:1})
      }
      lobe(a,l,z,49,31,j+l,{R:ramps.leaf,b:2})
    }else if(id==='woods3'){
      trunk(a,l,z+18,bottom,10,{seed:j+l})
      for(let q=-2;q<=2;q++){
        const x=l+q*22,t=z+q*q*8
        branch(a,[[l,z+65],[x,t]],9,2)
        for(let k=-9;k<=9;k+=4){
          let h=Math.min(311-t,38+Math.floor(58*r(k+q)))
          for(let v=0;v<h;v+=4)a.rect(x+k+Math.round(3*Math.sin(v/14)),t+v,3,5,idx(A,v%12?1:2))
        }
        lobe(a,x,t,20,14,l+q,{R:A,b:1})
      }
    }else if(id==='woods5'){
      trunk(a,l,z,bottom,11,{style:'birch',seed:j+l})
      for(let k=0;k<5;k++){
        if(z+22+k*17>bottom-4)break
        const x=l+(k%2?1:-1)*(16+k*4)
        branch(a,[[l,z+22+k*17],[x,z+k*17]],6,2,{R:S})
        lobe(a,x,z+k*17,19,12,j+k+l,{R:ramps.leaf,b:1})
      }
    }else if(id==='woods4'||id==='woods6'){
      snag(l,z)
      for(let q of [-1,1]){
        branch(a,[[l-10,z+66],[l+q*32,z+40],[l+q*38,z+12],[l+q*52,z+5]],8,1,{R:W})
        if(id==='woods6')for(let k=0;k<4;k++){
          const x=l+q*(32+k*2),v=z+40-k*8
          branch(a,[[x,v],[x+q*12,v-4],[x+q*17,v-15]],5,1,{R:ramps.ash})
        }
      }
    }else flora(l,bottom,318-z,j+l)
  }
  const stone=(l,w,h)=>boulder(a,l,bottom-h,w,h,j+l,{R:S})
  const monolith=(l,z)=>{column(l,z,bottom-z,21);device(l+10,z+11)}
  const span=(z)=>{b(x,z,n*w,11,W);for(let k=0;k<=n*w;k+=19)b(x+k,z-18,4,20,W);cable(x,z-19,n*w,14)}
  const hut=(l,z)=>{
    if(polish&&id==='woods_sett'){
      for(let q=-68;q<=68;q++){
        const t=bottom-Math.round(Math.sqrt(68*68-q*q))
        a.rect(l+44+q,t,1,bottom-t,idx(ramps.earth,1+(q%6===0)))
        a.rect(l+44+q,t,1,6,idx(ramps.grass,2))
      }
      arch(l+44,271,22,47)
      for(let q of [-1,1])roots(a,l+44+q*34,318,34,{seed:j+q})
      return
    }
    if(polish&&id==='woods_crypt'){
      b(l-9,z-26,108,23,S);b(l-15,z-33,120,9,S)
      for(let q of [l,l+72])column(q,z-3,bottom-z+3,18)
      arch(l+45,z-1,26,bottom-z+1);skull(a,l+39,z-22)
      return
    }
    for(let k=z;k<bottom;k+=11)b(l,k,90,11,W);roof(l-10,z-42,110,39);arch(l+44,z+12,20,bottom-z-12)}
  const snag=(l,z)=>{branch(a,[[l,317],[l-14,z+45],[l+9,z]],20,4);branch(a,[[l-12,z+57],[l+30,z+35],[l+42,z+17]],9,2)}
  if(bg)for(let u=0;u<(polish?3:5);u++){let l=x+u*39;snag(l,109+Math.floor(r(u)*112))}
  switch(j%10){
   case 0:tree(159,y);tree(230,y+37);stone(173,69,49);break
   case 1:hut(142,y+59);snag(262,y);break
   case 2:monolith(x,y);monolith(x+n*w-18,y+12);span(y+46);break
   case 3:for(let u=0;u<4;u++)stone(x+u*36,45,33+Math.floor(130*r(u)));tree(189,y);break
   case 4:for(let u=0;u<3;u++)monolith(125+u*60,y+(polish?9:Math.floor(51*r(u))));b(118,y,150,13,S);break
   case 5:snag(193,y-4);branch(a,[[101,313],[190,266],[277,292]],18,11);stone(93,58,32);break
   case 6:arch(198,y+22,71,h-24);tree(113,y);tree(284,y+38);break
   case 7:for(let u=0;u<4;u++)tree(111+u*56,y+Math.floor(66*r(u)));break
   case 8:hut(179,y+70);wheel(a,163,273,42);break
   case 9:column(x,y,h);column(x+n*w,y,h);span(y+15);chainV(a,200,y+25,271);ring(200,281,12);break
  }
  if(polish){
   if(j%10===4)for(let u of [125,185,245]){b(u-4,y+9,29,8,S);detail.beam(u+10,y+30,u-6,y+10)}
   // Move the foreground motif between banks without covering the doorway.
   const l=(j%3===1?233:83)+P[j%8]*4
   switch(id){
    case 'woods1':
     for(let t=0;t<9;t++){
       const x=l+8*t-32,z=279+Math.abs(t-4)*5
       branch(a,[[l,318],[x,z]],4,1,{R:ramps.grass})
       for(let v=0;v<5;v++)a.rect(x-2+v%2*2,z-8+v*2,3,3,idx(ramps.ragB,2+v%2))
     }
     break
    case 'woods2':for(let k=0;k<4;k++){b(l+k*3,306-k*10,57-6*k,10,W);a.ellipse(l+4+k*3,311-k*10,4,5,ramps.ragB[2])}break
    case 'woods3':for(let k=0;k<7;k++)detail.beam(l+k*4,316,l+k*6,289+Math.round(16*r(k)),ramps.grass);for(let k=0;k<41;k++)a.rect(l+k*3,312+(k*11)%13,16,2,ramps.water[1+k%3]);break
    case 'woods4':for(let u of [l,l+34]){b(u,237,8,81,W);for(let v of [243,247,251])b(u-1,v,10,3,ramps.ragB)}b(l-7,236,55,6,W);b(l+19,242,3,21,ramps.ragB);ring(l+20,270,10,ramps.ragB);break
    case 'woods5':trunk(a,l,158,318,10,{style:'birch',seed:j});branch(a,[[l,223],[l+39,172]],7,2,{R:S});lobe(a,l+37,174,19,11,j,{R:ramps.leaf,b:1});break
    case 'woods6':for(let u=0;u<3;u++)branch(a,[[l+u*14,319],[l+u*17,260],[l+u*24,244]],9,1,{R:ramps.ash});break
    case 'woods_sett':b(l,282,77,36,W);roof(l-6,247,89,33);arch(l+39,286,13,32);for(let x of [l+8,l+68])roots(a,x,318,23,{seed:j+x});break
    case 'woods_crypt':monolith(l,220);b(l+2,225,17,22,D,1);skull(a,l+4,228);b(l-6,212,33,8,S);break
    case 'road':b(l,245,6,73,W);b(l-14,250,52,11,W);detail.beam(l+3,280,l+24,260,W);for(let k=0;k<6;k++)a.rect(l+38+k,250+k,1,11-2*k,idx(W,3));device(l+11,251);break
   }
  }
  if(j>=10)item(130,317,j)
  if(j>=15)item(247,317,j+3)
  if(j>=20)tree(272,y+38)
  if(polish&&id==='woods3'){
    for(let k=0;k<70;k++)a.rect(65+Math.floor(250*r(k)),315+k%12,8+k%23,2,idx(ramps.water,1+k%3))
  }else for(let u=68;u<325;u+=16)lobe(a,u,319,14,3+Math.floor(10*r(u)),seed+u+j,{R:polish&&id==='woods6'?ramps.ash:ramps.grass,b:1})
  return
 }
 if(!old){
  const ends=[x,x+n*w]
  if(bg&&j%3===0)for(let k=0;k<5;k++){
   let l=100+41*k,z=78+Math.floor(80*r(k));b(l,z,40,320-z,D,1);roof(l-3,z-39,46,37)
   for(let v=z+11;v<310;v+=26)for(let q of [8,23])b(l+q,v,6,13,I,1)}
  if(j%4===0)for(let l of ends){column(l-10,y-32,h+32,22);roof(l-18,y-61,36,28)}
  if(j%4===1)for(let u=0;u<5;u++){b(x+u*10,317-u*8,12,8*u+4,S)}
 }
 for(let u=0;u<n;u++){
 const l=x+w*u,m=l+(w>>1),z=y+(j%5===3?u*31:0)
 if(wild){flora(m,320,320-z,j+u);boulder(a,l,294,w,26,j+seed,{R});if(j%5===1)roof(l,z,w,39)}
 else if(j%5===0||j%5===4){arch(m,z,w>>1,320-z);if(j%5===4)cloth(a,m-10,z+28,20,54,C,1,{bottom:'point'})}
 else if(j%5===1||j%5===3){for(let k=z;k<320;k+=13)b(l,k,w,Math.min(13,320-k),R,1);roof(l-5,z-43,w+10,44);arch(m,z+17,21,303-z)}
 else{column(m-9,z,320-z,18);b(l,z+12,w,9);cable(l,z,w,36)}
 if(polish&&id==='foundry'){
   b(l,z+48,w,9,I)
   for(let q of [-12,12])chainV(a,m+q,z+8,z+49,I)
 }
 if(works&&(old||id==='clock'||id==='foundry'||j%3===0))wheel(a,m,z+52,18+P[u])
 if(!old){
 const rail=(y)=>{b(l,y,w,5,W);for(let v=0;v<w;v+=12)b(l+v,y-17,3,17,I);b(l,y-18,w,3,I)}
 const fall=(x,y)=>{for(let k=0;k<21;k++)if(r(k)>.12)a.rect(x+k,y,1,319-y,idx(ENVwater,1+Math.floor(3*r(k))))}
 const ENVwater=ramps.water
 const banner=(x,y)=>{const fit=polish&&id!=='armoury';if(fit&&y>294)return;cloth(a,x-12,y,25,fit?Math.min(316-y,47+P[u]*4):47+P[u]*4,C,1,{bottom:'point'});b(x-15,y,31,5,W);device(x,y+11)}
 const gear=(x,y,h)=>{wheel(a,x,y,h);ring(x,y,h);for(let k=0;k<12;k++)b(x+Math.round(h*Math.cos(k*.524))-3,y+Math.round(h*Math.sin(k*.524))-3,7,7,A)}
 switch(id){
 case 'aqueduct':case 'wharf':b(m-17,z+40,34,26,I);if(!polish||id!=='wharf')fall(m-10,z+58);ring(m,z+54,17);break
 case 'ossuary':case 'boneyards':for(let v=z+62;v<305;v+=23){for(let k=11;k<w-14;k+=16)if(r(v+k)>(polish&&bg?.43:.18))skull(a,l+k,v,[D[0],S[1],S[2],S[3]]);b(l+(polish?6:0),v+10,w-(polish?12:0),polish?3:6,S)}break
 case 'armoury':case 'barracks':case 'barbican':case 'approach':case 'phobos_gate':for(let k=3;k<w;k+=11)b(l+k,z-11,7,15);b(l,z,w,7);banner(m,z+8);break
 case 'conservatory':case 'menagerie':case 'cloister':for(let v=0;v<w;v+=9){let h=Math.floor(r(v)*52);for(let q=0;q<h;q+=6)lobe(a,l+v,z+q,5,6,j+q,{R:ramps.leaf,b:1})}break
 case 'clock':
   if(polish){
     b(m-4,z+7,9,100,I)
     for(let q of [m-24,m])b(q-3,z+99,7,Math.max(7,320-z-99),I)
     b(m-28,z+98,33,7,I)
   }
   gear(m,z+101,18);gear(m-24,z+132,13);break
 case 'lab':case 'foundry':case 'cinder':for(let k of [8,w-20]){b(l+k,z-20,13,332-z,I);for(let v=z;v<303;v+=36)b(l+k-2,v,17,4,A)}break
 case 'mirrors':case 'observatory':case 'magesrise':case 'chapel':a.ellipse(m,z+49,29,36,(x,y)=>idx(A,1+Math.floor(((x+y)%24)/10)));ring(m,z+49,33);for(let k=0;k<8;k++)a.line(m,z+49,m+Math.round(32*Math.cos(k*.785)),z+49+Math.round(32*Math.sin(k*.785)),I[1]);break
 case 'library':case 'stacks':case 'undercroft':for(let v=z+47;v<309;v+=27){for(let k=5;k<w-9;k+=7){let h=9+Math.floor(15*r(v+k));b(l+k,v-h,6,h,[W,C,R][k%3])}b(l,v,w,4,W)}break
 case 'keep':case 'spire':case 'hall':case 'dukesrow':banner(m,z+20)
   if(!polish||id==='dukesrow')ring(m,z+47,27)
   else if(id==='spire'){
     for(let q of [-19,19]){chainV(a,m+q,z+16,z+71,I);b(m+q-2,z+70,5,9,A)}
   }else if(id==='keep'){
     b(m-15,z+34,31,26,A);b(m-13,z+36,27,22,D)
     detail.carving(m,z+38)
   }else{
     for(let k=0;k<12;k++){
       const x=Math.cos(k*Math.PI/6),y=Math.sin(k*Math.PI/6)
       detail.beam(m+Math.round(12*x),z+45+Math.round(12*y),m+Math.round(22*x),z+45+Math.round(22*y),A)
     }
     ring(m,z+46,12);device(m,z+42)
   }
   break
 default:rail(z+78);if(polish)b(l,z+55,w,5,W);for(let k=8;k<w-10;k+=18)b(l+k,z+32,11,23,I);if(j%2)banner(m,z+80)
 }
 if(polish){
   detail.bay(j,bg,l,m,z,w)
   if(id==='observatory'){
     for(let k=0;k<17;k++){
       const x=m+Math.round(41*r(k+1))-20,y=z+28+Math.round(40*r(k+23))
       a.rect(x-1,y,3,1,idx(A,4));a.rect(x,y-1,1,3,idx(A,4))
     }
     detail.beam(m-25,z+67,m+25,z+29,ramps.bronze)
   }
   if(id==='barbican'){
     for(let q=-18;q<=18;q+=9)b(m+q-2,z+4,5,58,I)
     for(let v of [22,47])b(m-23,z+v,46,5,I)
   }
   if(id==='barracks')for(let v of [38,49])for(let q of [-10,10])detail.beam(m+q,z+v,m,z+v+6,S)
   if(id==='boneyards')for(let q of [l+4,l+w-9])b(q,z+31,5,289-z,I)
   if(id==='wharf'){
     cable(l+6,z+34,w-12,32)
     for(let q of [l+6,l+w-6]){b(q-3,z+30,7,18,W);b(q-7,z+30,15,5,I)}
   }
   if(id==='magesrise')for(let q of [-15,15])for(let v of [-21,21])detail.beam(m+q,z+48,m,z+48+v,A)
   if(id==='cinder'){
     b(m-23,274,46,46,I);arch(m,279,16,40)
     for(let k=0;k<6;k++)b(m-12+k*4,312-k%3,4,5,A)
   }
 }
 if(bg&&j%3===2)rail(z+100)
 }
 if(garden&&(!polish||u===0&&j%3===1))flora(l,320,98+j,j+u)
 if(bg&&(old||j%3===1)){b(l,270,w,7);for(let v=0;v<w;v+=12)b(l+v,251,3,19,I);b(l,249,w,4,I)}
 else if(!polish&&(!bg||!old))item(m,320,j+u*4)
 else if(polish&&!bg&&!['aqueduct','phobos_gate','wharf'].includes(id)){
   item(m,320,j+u*4);b(m-29,317,58,4,I)
 }
 }
 if(j>=5||!old&&j%5===2){b(x-8,y-9,n*w+16,10);trim(x,y,n*w,j)}
 if(j>=10){column(x-14,y-12,h+12);column(x+w*n+2,y-12,h+12);cable(x,y,w*n,51)}
 if(j>=15&&(!polish||!bg&&j%2)){item(x+27,320,j+9);item(x+w*n-26,320,j+13)}
 if(j>=20){
  roof(x-15,y-75,n*w+30,62)
  if(polish){b(x-13,y-14,n*w+26,6,W);if(j%2){cloth(a,187,y-14,26,45,C,1);detail.carving(200,y-8)}else{ring(200,y-31,17);device(200,y-35)}}
  else{ring(200,y-31,17);device(200,y-35)}
 }
 b(x-20,320,w*n+40,12);trim(x-14,326,w*n+28,j)
 })
 return all
}

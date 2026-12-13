// Area vocabulary. Every measurement is in world pixels.
import { Img, hash } from '../px.mjs'
import { ENV, ZOMBIE, ARMS } from '../palette.mjs'
import { box, rivet, ol, chainS, chainV, cloth, Shape, render, rope, idx, bellDevice } from '../deco/_craft.mjs'
import { Tex, bond, cells, paint, weather, vary3, wpx } from '../tiles.mjs'
const {deep:D,iron:I,wood:W}=ENV
const words=s=>s.split(' ')
const walls=words('rubble glazed lacing rivets weir grates lattice choir memory seals clinker tracery diamonds pilasters studs trellis scales courses festoon mosaic')
const props=words('standard reliquary sign urn cartouche balance podium coffer panel canopy shrine pennon crest lectern pendulum frieze triptych pier vessel chimes')
const ledges=words('console fretwork scallop cradle comb keystone arcade tassel beams lattice corbel inlay ribs chains seal balusters apron bridge vault pendants')
export function paintSet(spec) {
  const ramps={...ARMS,...ZOMBIE,...ENV}
  const R=ramps[spec.stone], A=ramps[spec.edge], C=ramps[spec.cloth]
  const P=words(spec.profile).map(Number)
  const seed=spec.motif.split('').reduce((n,c)=>((n*31+c.charCodeAt(0))>>>0),7)
  const style=spec.motif!=='shackle'
  const key=s=>spec.motif+'_'+s
  const mark=(a,x,y,r=A,b=3)=>{
    const rows=spec.shape.map(h=>parseInt(h,16))
    for(let j=0;j<9;j++)for(let k=0;k<9;k++){
      const bit=256>>k
      if(rows[j]&bit)a.px(x-4+k,y+j,idx(r,b+(!(rows[j-1]&bit)?1:!(rows[j+1]&bit)?-1:0)))
    }
  }
  // All masonry lives on a torus. Architectural overlays either wrap or finish inside it.
  function wall(k,i){
    const t=new Tex(128,128),s=seed+i,h=[8,16,16,32][(seed+i)%4]
    if([0,2,4,8,10,13,17].includes(i))cells(t,6+P[i%8],8+P[(i+3)%8],{seed:s,k:.78})
    else bond(t,h,h===32?64:[16,32,64][(seed+i)%3])
    weather(t,s,.19,.75)
    const a=paint(t,R,{base:1,joint:0,top:i%3===1?1:0,vary:vary3(s,.19,.9)})
    const line=(x,y,w,l,r=A,v=1)=>{for(let j=0;j<l;j++)for(let u=0;u<w;u++)wpx(a,x+u,y+j,idx(r,v+(j===0?1:0)))}
    for(let y=0;y<128;y++)for(let x=0;x<128;x++){
      const u=x%32,v=y%32,d=Math.abs(u-16),e=Math.abs(v-16),p=P[(x>>1)%8]
      let tone
      switch(i){
        case 0:if(u===p&&v<13)tone=1;break
        case 1:if(v===5||v===8)tone=2;break
        case 2:if(d<3)tone=d===2?0:1;break
        case 3:if(d<2&&e<2)tone=e===0?2:1;break
        case 4:if(v===p+7)tone=2;break
        case 5:if(d<10&&e<7)tone=u%4?0:2;break
        case 6:if((x+y)%16<2||(128+x-y)%16<2)tone=1;break
        case 7:if(v===d||d===15&&v>14)tone=2;break
        case 8:if(d<11&&e<11&&u%4===0)tone=1;break
        case 9:if(d+e===14)tone=2;break
        case 10:if(v===0||v===2||v===28||v===31)tone=v%2?0:1;break
        case 11:if(Math.abs(d*d+e*e-144)<22||d===0||e===0)tone=1;break
        case 12:if(Math.abs(d+e-12)<2)tone=d+e===11?2:1;break
        case 13:if(d<5)tone=d===4?0:u===19?2:1;break
        case 14:if((u+v)%16<2&&(u-v+32)%16<3)tone=2;break
        case 15:if((x+2*y)%32<3||(256+x-2*y)%32<3)tone=1;break
        case 16:if((y+Math.floor(d*d/24))%16===0)tone=2;break
        case 17:if(v<3||v===p+4)tone=v===1?2:1;break
        case 18:if(v===20-Math.floor(d*d/18)||v===23-Math.floor(d*d/18))tone=2;break
        case 19:if(d<8&&e<8)tone=(d===7||e===7)?2:0;break
      }
      if(tone!==undefined)a.px(x,y,idx(i%2?A:C,tone))
    }
    for(let x of [16,80])for(let y of [16,80]){
      const cy=y+((x===80)!==(i%2===0)?32:0)
      if(i%3===0||i===19)mark(a,x,cy-4,A,1)
      else if(i%3===1)for(let j=0;j<8;j++)line(x+j-4,cy,P[j]>4?1:2,P[j]+2,C,1)
      else for(let j=0;j<8;j++)line(x-4+j,cy+P[j],1,2,R,1)
    }
    if(style){
      // The frieze crosses the boundaries of the repeat. Its edge follows the local moulding.
      const period=i%3===0?64:128
      for(let y=0;y<128;y+=period){
        for(let x=0;x<128;x++){
          const q=(x+i*7)%32,z=P[(q<16?q:31-q)>>1],cy=y+(seed+i*19)%period
          if(i%4===0)line(x,cy+z,1,2,A,0)
          if(i%4===1)line(cy+z,x,2,1,R,0)
          if(i%4===2&&q%8<5)line(x,cy-z,1,z,C,0)
          if(i%4===3)line(x,cy+Math.round(4*Math.cos(q*Math.PI/16)),1,3,R,0)
        }
      }
      mark(a,32+i%3*32,47+i%4*12,A,1)
    }
    return {k:key(k),a}
  }
  function prop(k,i){
    const a=new Img(88,92),X=44,w=10+P[i%8],top=8+P[(i+5)%8]
    const b=(x,y,width,height,r=R,v=2)=>box(a,X+x,y,width,height,r,v)
    const chain=(x,y,u,v,sag=0)=>chainS(a,X+x,y,X+u,v,I,sag)
    const gem=(x,y,rx,ry,r=A,mode='ball')=>{
      const s=new Shape(a.w,a.h);s.ell(X+x,y,rx,ry,1);render(a,s,{1:{R:r,b:2,mode}})
    }
    const ring=(x,y,r,t=A)=>{const s=new Shape(a.w,a.h);s.ring(X+x,y,r-2,r,1);render(a,s,{1:{R:t,b:2,mode:'box'}})}
    const plinth=(y,m=w)=>{b(-m,y,m*2,4);b(2-m,y+4,m*2-4,4);b(-m-1,y+8,2*m+2,3,A)}
    const swag=(y,m=w)=>{for(let x=-m;x<m;x++){let q=Math.floor(8*(1-(x*x)/(m*m)));a.rect(X+x,y+q,1,3,idx(C,2));a.px(X+x,y+q+3,idx(A,3))}}
    const cap=(y,m=w)=>{for(let x=-m;x<m;x++){let h=P[Math.floor(Math.abs(x)*8/m)]+2;b(x,y-h,1,h,R,3)}b(-m-2,y,2*m+4,3,A)}
    const drape=(y,m=w)=>cloth(a,X-m,y,2*m,28+top,C,2,{bottom:['point','tatter','swallow','scallop'][seed%4]})
    const post=(x,y,h)=>{b(x-2,y,5,h);b(x-3,y,7,3,A);b(x-3,y+h-4,7,4,A)}
    const icon=(x,y)=>mark(a,X+x,y,A)
    const jar=(y,m,r)=>{for(let j=0;j<16;j++){let d=2+Math.floor(P[j>>1]*m/8);b(-d,y+j*2,2*d,2,r,2)}b(-m,y,2*m,3,A);icon(0,y+11)}
    let at='wall'
    switch(i){
      case 0:drape(10);b(-w-5,8,2*w+10,4,W);icon(0,19);break
      case 1:at='floor';plinth(46);for(let x of [-w+3,w-3])post(x,17,29);cap(16);gem(0,34,8,10,C);icon(0,29);break
      case 2:b(-24,6,48,4,W);for(let x of [-10,10])chain(x,9,x,24);b(-16,23,32,18,W);icon(0,27);break
      case 3:at='floor';jar(13,w-4,R);plinth(45);break
      case 4:gem(0,28,w,21,R);ring(0,28,11);icon(0,24);for(let x of [-w,w])gem(x,28,3,5);break
      case 5:at='ceil';chainV(a,X,2,25);b(-w,22,w*2,3);for(let x of [-w,w]){chain(x,24,x-7,41);chain(x,24,x+7,41);gem(x,42,8,3);icon(x,44)}break
      case 6:at='floor';post(0,32,31);plinth(61);gem(0,24,w,11,C);icon(0,20);break
      case 7:at='floor';gem(0,26,w+6,10,W);b(-w-6,25,w*2+12,18,W);for(let x of [-w,w])b(x-2,20,4,24,A);icon(0,28);break
      case 8:b(-w,14,w*2,36);b(3-w,17,w*2-6,30,C);cap(12);icon(0,22);bellDevice(a,X,35,A,2);break
      case 9:at='ceil';for(let x of [-w,w])chain(x,2,x,23);cap(23);swag(28);chainV(a,X,40,52);icon(0,51);break
      case 10:at='floor';plinth(51);post(0,19,33);cap(18);b(-10,22,20,19,C);icon(0,26);break
      case 11:for(let x of [-9,9])cloth(a,X+x-6,10,13,37+P[0],C,2,{bottom:'point'});b(-20,8,40,3,A);for(let x of [-9,9])icon(x,17);break
      case 12:for(let x of [-1,1])for(let j=0;j<8;j++){let q=5+3*j;b(x*q-1,24-P[j],3,P[j]*2,A)}gem(0,24,9,12,R);icon(0,20);break
      case 13:at='floor';plinth(46);for(let x of [-9,9])post(x,22,25);b(-w-6,20,2*w+12,5,W);b(-w,12,2*w,10,C);icon(0,13);break
      case 14:at='ceil';b(-w,2,2*w,5);chainV(a,X,7,38+top);ring(0,47+top,11);gem(0,47+top,8,8,C);icon(0,43+top);break
      case 15:b(-31,20,62,5);for(let x of [-22,0,22]){b(x-7,24,14,15,C);icon(x,26)}swag(39,29);break
      case 16:for(let x of [-17,0,17]){let y=x?19:11;b(x-8,y,16,49-y);b(x-6,y+2,12,44-y,C);icon(x,y+5)}b(-27,48,54,4,A);break
      case 17:at='floor';plinth(59);post(0,16,44);cap(15);for(let y of [20,34,48]){b(-7,y,14,11,C);icon(0,y+1)}break
      case 18:at='floor';for(let x of [-11,11])ring(x,23,7);jar(12,10,C);b(-10,44,20,4);break
      case 19:at='ceil';chain(-w,1,-w,14);chain(w,1,w,14);b(-w-3,14,w*2+6,3);for(let x of [-12,0,12]){let y=29+P[x/12+2]*2;chainV(a,X+x,17,y);icon(x,y)}break
    }
    if(style){
      // Place the local ornament at the shoulders, feet or suspension, keeping the origin fixed.
      const q=a.bounds(),y=at==='ceil'?q.y+6:at==='floor'?q.y+q.h-6:q.y+Math.floor(q.h*.35)
      const m=i%2?1:-1
      let reach=0
      for(let j=0;j<q.w;j++)if(a.get(q.x+j,y))reach=Math.max(reach,Math.abs(q.x+j-X))
      for(const side of [-1,1]){
        const x=side*Math.min(29,reach||3),u=x+side*(6+P[i%8])
        const v=y+(at==='floor'?-1:at==='ceil'?1:m)*(4+P[(i+2)%8])
        const profile=spec.motif
        if(/bud|trefoil|acorn|willow|wheat|thorn|yew|acacia|oak|birch|bramble|reed/.test(profile)){
          rope(a,X+x,y,X+u,v,W,2,2)
          for(let j=1;j<6;j++){
            const cx=Math.round(x+(u-x)*j/6),cy=Math.round(y+(v-y)*j/6)
            gem(cx,cy+(j%2?3:-2),2,1+P[j]%3,j%2?A:C)
          }
        }else if(/ratchet|retort|crucible|wheel|pulley|spool|forge|cask|cog/.test(profile)){
          b(Math.min(x,u),y-2,Math.abs(x-u),4,I)
          ring(u,y,3+P[i%8]%3);rivet(a,X+u-1,y-1,I,2)
          if(i%2)chain(u,y,u,v)
        }else if(/polaris|facet|eclipse|rune|moon|crystal/.test(profile)){
          const h=3+P[(i+3)%8]
          for(let j=0;j<h;j++){const d=Math.floor(3*(1-j/h));b(x-d,y+(at==='floor'?-j:j),2*d+1,1,A,2)}
          gem(x,y,3,3,C)
        }else if(/mask|paw|cascade|anchor|fish|rat|hide|rook|crow|feather/.test(profile)){
          chain(x,y,u,v,at==='floor'?-4:4)
          gem(u,v,3,4,A)
          for(let j=0;j<3;j++)b(u-3+2*j,v-4,1,3+P[j]%4,C)
        }else{
          for(let j=0;j<8;j++){
            const h=P[(j+i)%8]
            b(x+j*side,y-(at==='ceil'?0:h),1,h+1,j%3===0?A:R,2)
          }
          rivet(a,X+x-1,y-1,A,2)
        }
      }
    }
    ol(a,D[0]);const q=a.bounds()
    return {k:key(k),at,paint:()=>a.crop(q.x,q.y,q.w,q.h)}
  }
  function ledge(k,i){
    return { k:key(k),h:24,chain:i===3||i===13,run(n){
      const a=new Img(n*16,24)
      for(let t=0;t<n;t++){
        const x=t*16,end=t===0||t===n-1,m=x+8
        const b=(u,y,w,h,r=R,v=2)=>box(a,x+u,y,w,h,r,v)
        const link=(y,s)=>chainS(a,x+2,y,x+13,y,I,s)
        const fan=(y,flip=false)=>{for(let j=0;j<16;j++){const d=Math.min(j,15-j),h=P[flip?7-d:d]+2
          a.rect(x+j,y,1,h,idx(C,2+(d%3===1?1:0)));a.px(x+j,y+h,idx(A,3))}}
        const seal=y=>{b(2,y,12,12,C);mark(a,m,y+1,A)}
        const bars=(y,l,r=A)=>{for(let j=1;j<16;j+=4)b(j,y,2,l,r)}
        const truss=(y,r)=>{for(let j=0;j<3;j++)a.line(x+1,y+j,x+14,y+9+j,idx(r,3-j)).line(x+14,y+j,x+1,y+9+j,idx(r,2+j%2))}
        switch(i){
          case 0:for(let j=0;j<5;j++)b(j,4+j*2,16-2*j,2);fan(12);break
          case 1:bars(4,7);b(0,11,16,3);if(end)seal(5);break
          case 2:fan(5);break
          case 3:link(5,11);b(4,12,8,6,C);break
          case 4:bars(5,4);for(let j of [2,10])b(j,9,4,P[j>>1]+1);break
          case 5:for(let j=0;j<4;j++)b(j,5+3*j,16-2*j,3);mark(a,m,6);break
          case 6:for(let j=0;j<16;j++){let d=Math.min(j,15-j);b(j,5,1,2+Math.floor((7-d)**2/4))}break
          case 7:chainV(a,m,5,10);mark(a,m,11);break
          case 8:truss(5,W);b(0,15,16,3,W);break
          case 9:truss(5,A);if(end)b(6,4,4,15);break
          case 10:if(end){fan(5);b(4,7,8,11);b(5,18,6,3,A)}else b(0,4,16,3,A);break
          case 11:b(0,4,16,12);mark(a,m,5);b(0,16,16,2,A);break
          case 12:for(let j of [1,9]){b(j,5,6,3,A);b(j+1,8,4,6);b(j+2,14,2,P[j>>1],C)}break
          case 13:b(0,5,16,3,W);if(end)seal(8);else link(8,6);break
          case 14:if(end)seal(5);else fan(5,true);break
          case 15:b(5,5,6,11);b(3,9,10,3,A);b(0,16,16,3);break
          case 16:b(0,5,16,5,C);fan(10,true);break
          case 17:b(1,5,14,4,W);link(9,9);break
          case 18:for(let j=0;j<7;j++){b(j,5+j,2,3,A);b(14-j,5+j,2,3,A)}b(5,11,6,4);break
          case 19:for(let j of [2,13])chainV(a,x+j,5,10);b(1,11,14,3);mark(a,m,14);break
        }
        const r=[3,8,13,17].includes(i)?W:R
        for(let j=0;j<5;j++)a.rect(x,j,16,1,idx(r,[4,3,2,2,0][j]))
        a.rect(x+15,1,1,3,idx(r,1));a.rect(x+1,2,2+P[i%8],1,idx(A,2))
        if(style){
          // Cut the ends as consoles in the local profile. Keep both joins clear.
          if(end){
            for(let j=0;j<6;j++){
              const u=t===0?j:15-j,h=P[(i+j)%8]+2
              b(u,4,1,h,j%3===0?A:R,2)
              a.px(x+u,4+h,idx(C,2))
            }
          }
          for(let j=0;j<8;j++)a.px(x+4+j,1+(P[j]%2),idx(A,1+P[(j+i)%8]%3))
        }
        if(end)rivet(a,x+12,1,A,2)
      }
      ol(a,D[0]);return a
    }}
  }
  return {walls:walls.map(wall),props:props.map(prop),ledges:ledges.map(ledge)}
}

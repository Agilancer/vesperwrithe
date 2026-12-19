// The four painted crossings use flattened strips. Cache the additional
// joinery once for the current room. No new files to stream or atlas edits.
import { finishes } from './finishes.js';

let current;
export function detailCrossing(ctx,r,cx,cy){
  const spec=!r.gen&&finishes[r.id];
  if(!spec){current=null;return}
  if(current?.room!==r){
    const c=document.createElement('canvas');
    c.width=r.w*16;c.height=r.h*16;
    paint(c.getContext('2d'),r,spec);
    current={room:r,c};
  }
  ctx.drawImage(current.c,Math.round(-cx),Math.round(-cy));
}
function paint(g,r,[,,ink,lo,mid,hi,gold]){
  const f=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const line=(x,y,u,v,c,width=1)=>{
    const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
    for(let i=0;i<=n;i++)f(Math.round(x+i*(u-x)/n),Math.round(y+i*(v-y)/n),width,width,c)
  };
  const rivet=(x,y)=>{
    f(x-2,y-2,5,5,ink);f(x-1,y-2,3,4,mid);f(x-1,y-1,2,1,gold)
  };
  const crest=(x,y,w)=>{
    for(let j=-w;j<=w;j++){
      const t=w-Math.abs(j);
      f(x+j,y-t,1,t*2+1,ink);
      if(t>1)f(x+j,y+1-t,1,t*2-1,j<0?hi:mid);
      if(t>3)f(x+j,y+3-t,1,t*2-5,lo);
    }
    rivet(x,y)
  };
  const course=(x,y,width,h)=>{
    for(let dx=0;dx<width;){
      const v=Math.imul(x+dx+977*y,2654435761)>>>0,w=Math.min(width-dx,27+(v>>>9)%37);
      f(x+dx,y,w,h,ink); f(x+dx+1,y+1,w-1,h-2,lo);
      if(w>7){
        f(x+dx+1,y+2,w-3,1,mid);
        f(x+dx+2,y+2,Math.min(w-4,3+v%13),1,hi+'83');
        if(v%4===1){f(x+dx,y,5,4,ink);f(x+dx+3,y+4,5,1,mid)}
        if(w>32&&v%5===3){line(x+dx+16,y+1,x+dx+12,y+6,ink);line(x+dx+12,y+6,x+dx+14,y+h-2,ink)}
      }
      dx+=w
    }
  };
  const cornice=(x,y,w)=>{
    f(x,y,w,9,ink);f(x,y+1,w,5,mid);f(x,y+1,w,1,hi);
    f(x,y+4,w,1,lo);f(x+2,y+7,w-4,1,gold+'99')
  };
  const bracket=(x,y,d)=>{
    f(x-4,y,9,33,ink);f(x-2,y,5,30,mid);
    line(x-3,y+26,x+22*d-3,y,ink,6);line(x-2,y+26,x+22*d-2,y,mid,3);
    rivet(x,y+28)
  };
  if(r.id==='phobos_gate'){
    // Twin bastions. The draw chain passes above the drum of the bridge.
    for(const [x,w,top,foot] of [[727,68,77,334],[1001,79,43,260]]){
      for(let j=top+6;j<foot-16;j+=28){
        for(let s=0;s<2;s++){
          const b=s?x+w-12:x;
          f(b,j,12,27,ink+'ae');f(b+1,j+1,10,24,lo);f(b+1,j+1,10,1,mid)
        }
      }
      cornice(x-3,top,w+6);
      if(x===727){
        cornice(x-3,248,w+6);
        for(let i=0;i<4;i++)course(x,257+i*19,w,19);
        crest(x+34,269,11)
      }
    }
    for(const x of [800,1248]){
      for(let i=0;i<4;i++)course(x,337+i*16,x===800?63:112,16);
    }
    for(let q=0;q<384;q+=24){
      const x=864+q;
      f(x+2,341,1,9,'#240f11');f(x+4,338,1,8,'#a2693b85');
      if(q%72===0){f(x+7,336,9,16,ink);f(x+8,337,6,13,mid);rivet(x+11,343)}
    }
    // Repair the gallows knee at the forest end.
    line(384,238,405,217,ink,6);line(385,238,406,217,'#54301e',3);
    rivet(384,239);rivet(406,215);
  }
  if(r.id==='road'){
    // A roofless shrine above the tombs. The bearer stones have pulled
    // apart and the lower blocks are being lifted by hawthorn roots.
    const x=36*16, y=10*16;
    for(const s of [0,1]){
      const u=x+5+s*39;
      for(let j=0;j<6;j++)course(u,y+9+j*14,15,14);
      f(u+11,y+10,2,74,mid);f(u+1,y+13,3,71,ink);
      cornice(u-3,y+8,21);cornice(u-3,y+86,21)
    }
    for(let j=0;j<23;j++){
      const d=Math.round(12*Math.pow(j/22,.67));
      for(const s of [-1,1]){
        const u=x+32+s*d;
        f(u-3,y+11+j,7,1,ink);f(u-2,y+11+j,4,1,mid);f(u+1,y+11+j,1,1,hi)
      }
    }
    cornice(x,y,64);f(x,y,64,1,hi);crest(x+32,y+8,6);
    line(x+32,y+17,x+32,y+35,mid);
    for(let j=0;j<13;j++){
      const w=j<3?3:j<9?5:8;
      f(x+32-w,y+34+j,w*2,1,ink);f(x+33-w,y+34+j,w*2-2,1,lo);
      f(x+29+w,y+34+j,2,1,gold)
    }
    f(x+24,y+45,16,1,hi);f(x+30,y+47,4,3,mid);
    for(const [u,v,d] of [[4,90,1],[6,82,-1],[13,70,1],[48,92,-1],[52,83,1]]){
      line(x+u,y+v,x+u+8*d,y+v-12,ink,2);
      f(x+u+6*d,y+v-13,6,3,'#334432');f(x+u+7*d,y+v-14,4,2,gold)
    }
    // The bridge pier caps and chipped grave ledges share the old shale.
    for(const x of [956,1092]){
      for(let s of [-1,1])f(x+17+s*12,166,3,50,ink+'91');
      crest(x+18,186,11)
    }
    for(const [x,w,drop] of [[1027,7,11],[1058,4,7],[1203,12,14],[1241,5,6]]){
      for(let i=0;i<w;i++){
        const z=232+i%3, h=drop-Math.floor(Math.abs(i-w/2)*1.3);
        f(x+i,z,1,h,'#334432');f(x+i,z,1,2+(i*7)%4,gold+'a3');
        if(i%3===1)f(x+i,z+h,1,3,'#465837')
      }
    }
    for(const [x,w] of [[1728,48],[1824,64],[1920,48]]){
      f(x,131-(w===64?32:0),w,3,ink+'ac');
      for(const dx of [5,w-8]){
        const y=w===64?100:132;
        for(let j=0;j<9;j++)f(x+dx+(j>>2),y+j,7-(j>>1),1,j===0?hi:mid)
      }
    }
    for(const [x,y,width,depth] of [[1657,185,31,7],[1746,183,17,13],[1761,184,12,8],[1883,186,34,6],[1930,184,23,8]]){
      for(let a=0;a<width;a++){
        const d=Math.floor(Math.sin(a*Math.PI/width)*depth);
        f(x+a,y,1,d+3,ink+'c9');if(a<10)f(x+a,y+d,1,1,mid)
      }
    }
    for(const x of [406,482]){crest(x+6,202,6);f(x+4,210,4,27,ink+'76')}
  }
  if(r.id==='hall'){
    // A sword altar below the gallery, with a pleated frontal under the
    // table and a gilt sword worked down the centre of the cloth.
    const x=84*16, y=24*16;
    course(x+5,y+5,70,35);
    for(const u of [x+6,x+59]){
      f(u,y+7,15,36,ink);f(u+2,y+9,11,31,mid);
      f(u+4,y+10,3,29,lo);f(u+11,y+10,2,29,hi);
      cornice(u-3,y+39,21);crest(u+7,y+16,6)
    }
    for(let j=-18;j<=18;j++){
      const h=40-Math.abs(j>>1);
      f(x+40+j,y+3,1,h,ink);
      f(x+40+j,y+4,1,h-3,Math.abs(j)===17?gold:Math.abs(j)>13?'#2a0613':Math.abs(j)%8<3?'#4d0a1c':'#801830');
      f(x+40+j,y+h-1,1,1,gold)
    }
    cornice(x,y,80);f(x,y,80,1,hi);
    f(x+39,y+12,3,21,gold);f(x+33,y+17,15,2,gold);f(x+40,y+21,1,14,hi);
    rivet(x+40,y+11);
    // The lower stair wall used to be an uninterrupted bank of blank panels.
    // Climbing lancets, a heavier foundation and inlaid rosettes fill its rake.
    for(let i=0;i<7;i++){
      const x=1011+24*i,bottom=421,top=Math.max(315,396-23*i);
      for(let z=-7;z<=7;z++){
        const rise=Math.abs(z)*2;
        f(x+z,top+rise,1,bottom-top-rise,ink);
        if(Math.abs(z)<6)f(x+z,top+rise+3,1,bottom-top-rise-6,lo);
        f(x+z,top+rise+1,1,1,hi)
      }
      if(i>0)crest(x,top+22,6)
    }
    cornice(952,422,214);
    for(const x of [1456,1504]){
      const y=x===1456?384:336;
      bracket(x+8,y+4,1);f(x,y+3,48,3,ink);
      f(x+2,y+2,44,1,hi);rivet(x+40,y+3)
    }
    for(let j=0;j<2;j++)course(0,448+16*j,1792,16);
    // Gallery returns seat the first balcony on the colossal order.
    for(let x of [40,187])bracket(x,238,x===40?1:-1);
    for(let x of [1211,1420,1575,1729]){
      f(x-7,303,14,9,ink);f(x-5,304,10,6,mid);
      crest(x,314,7)
    }
  }
  if(r.id==='library'){
    // A folding gallery hung from the bookcase uprights, with a rack
    // of scroll tubes and the librarian's open manuscript.
    const x=27*16,y=10*16;
    for(const [u,d] of [[x+3,1],[x+75,-1]]){
      bracket(u,y+6,d);
      f(u-2,y-29,5,29,ink);f(u,y-28,2,28,mid);rivet(u,y-28)
    }
    for(const j of [0,1,2]){
      f(x+7,y-7-j*6,21-j*3,6,ink);f(x+8,y-6-j*6,19-j*3,4,lo);
      f(x+8,y-6-j*6,19-j*3,1,hi);f(x+12,y-6-j*6,2,4,gold)
    }
    f(x+44,y-19,5,19,lo);f(x+46,y-18,2,18,hi);
    f(x+37,y-4,19,4,mid);
    for(const s of [-1,1])for(let j=0;j<15;j++){
      const u=x+46+s*j,v=y-24-Math.min(3,j>>1)+(j>11?1:0);
      f(u,v,1,11,ink);f(u,v+1,1,8,j===0?lo:j===14?gold:j>9?'#e2d6b2':'#bfac84');
      if(j>2&&j<12){f(u,v+3,1,1,mid);if(j<9)f(u,v+6,1,1,mid)}
    }
    cornice(x,y,80);f(x,y,80,1,gold);f(x,y+1,80,2,ink);
    f(x+1,y,13,1,'#e2d6b2');f(x+59,y,20,1,'#e2d6b2');
    for(const j of [6,24,55,73])rivet(x+j,y+5);
    // Catalogue plates clipped to the shelf dividers, then mortised oak
    // reinforcement beneath the walkway to the locked collection.
    for(const [x,y] of [[272,114],[310,145],[380,131],[417,212],[494,99],[730,106],[942,114]]){
      f(x-8,y-3,17,7,ink);f(x-7,y-2,15,5,gold);
      f(x-6,y-1,13,3,lo);f(x-4,y,4,1,hi);f(x+2,y,2,1,hi)
    }
    for(const [x,w] of [[16,222],[244,92],[348,180],[640,336]]){
      f(x,262,w,6,ink);f(x,263,w,1,hi);f(x,265,w,1,gold+'a1');
      for(let u=x+16;u<x+w-10;u+=46){
        if((u-x)%138===62){
          f(u-9,271,18,14,ink);f(u-7,273,14,10,lo);
          for(let d of [-3,0,3])f(u+d,275,1,6,mid);
          continue;
        }
        f(u-11,272,22,12,ink);f(u-10,273,20,10,lo);
        line(u-7,274,u-3,281,mid);line(u+6,274,u+2,281,mid);
        crest(u,278,6)
      }
    }
    for(const x of [643,722,807,878,961]){
      f(x-6,164,13,8,ink);f(x-5,164,11,3,hi);rivet(x,170)
    }
    for(const [x,d] of [[722,-1],[722,1],[878,-1],[878,1]]){
      line(x,209,x+d*28,176,ink,4);line(x+1,208,x+1+d*28,176,mid,2)
    }
  }
}


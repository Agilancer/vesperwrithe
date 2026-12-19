// Undercroft • The vintner’s great tun
export default function panel({I,W,B,T,pick,box,line,circle,ring,chain,emblem,dais,bar,post,oval,both,jewel}){

  box(0,256,320,288,0);
  const tun=(x,y,r)=>{
    circle(x,y,r+3,I[0]);
    for(let i=-r;i<=r;i++){
      const h=Math.floor(Math.sqrt(r*r-i*i));
      box(x+i,y-h,1,2*h,W[i%12===0?0:1+Math.abs(Math.floor(i/12))%3]);
      if(i%6===0)line(x+i,y-h+3,x+i,y-h+pick(h),W[3])
    }
    ring(x,y,r,I[3],6);ring(x,y,r-6,I[0],3);ring(x,y,r-10,B[3],2);
    for(let i=0;i<16;i++){let a=i*Math.PI/8;circle(x+(r-3)*Math.sin(a),y+(r-3)*Math.cos(a),2,B[4])}
    bar(x-7,y+r-31,x+7,y+r-31,4);bar(x,y+r-31,x,y+r-13,4);jewel(x,y+r-31,6);
  };
  for(let y of [348,482])bar(49,y,271,y,11,W);
  both((s,x)=>{post(x(92),338,14,180,W);bar(x(35),489,x(96),525,11,W)});
  tun(160,409,97);ring(160,394,40,B[3]);emblem(160,393);dais();
  return ()=>{
    box(320,256,608,288,0);
    for(let x of [400,560]){for(let u of [-51,51])post(x+u,379,8,165,W);tun(x,x===400?431:467,59);bar(x-65,529,x+65,529,9,W)}
    for(let x of [784,880]){chain(x,256,94);bar(x-42,344,x+42,344,4,W);for(let i=-1;i<=1;i++){oval(x+i*24,370+i*6,9,23,T[1]);bar(x+i*24,344,x+i*24,358,2)}}
  }
}


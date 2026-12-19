// The Armoury • Twin castellan harnesses
export default function panel({I,W,B,T,box,line,poly,star,wheel,sentry,dais,bar,both}){

  box(0,256,320,288,0);
  both((s,x)=>{
    poly(T[1],x(6),304,x(107),337,x(93),503,x(27),488);
    bar(x(4),305,x(109),339,5);sentry(x(65),514,-s)
  });
  for(let n=0;n<5;n++)star(160,341+n*35,4,13,4,B[4]);dais();
  return ()=>{
    box(480,256,160,288,0);
    for(let i=-2;i<=2;i++){const x=560+23*i,y=323+19*Math.abs(i);bar(x,y+22,x,530,3,W);poly(I[4],x,y,x+7,y+32,x,y+47,x-7,y+32);line(x,y,x,y+40,I[5])}
    for(let y of [434,492,536])bar(491,y,629,y,6,I);wheel(560,441,32,12)
  }
}


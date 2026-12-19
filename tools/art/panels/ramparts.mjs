// Outer Ramparts • The siege engine
export default function panel({I,W,box,line,poly,wheel,bar,post,both}){

  box(0,256,320,288,0);
  bar(47,494,273,494,10,W);post(160,391,16,103,I);
  both((s,x)=>{
    bar(x(97),494,x(15),413,9,W);wheel(x(76),493,41,16,W);
    for(let j=0;j<4;j++){
      bar(x(7),369+5*j,x(76),387+4*j,4,W);bar(x(76),387+4*j,x(131),441,4,I)
    }
    bar(x(131),441,160,480,2);wheel(x(131),441,13,10,I)
  });
  post(160,355,9,130,W);bar(160,320,160,477,3);poly(I[4],160,289,137,342,160,330,183,342);line(160,289,160,333,I[5]);wheel(160,401,22,12);
  for(let x of [76,244]){bar(x-44,539,x+44,539,5,W);bar(x-39,534,x+39,534,2,I)}
  return ()=>{box(480,256,160,288,0);for(let i=-2;i<=2;i++)post(560+i*22,372+Math.abs(i)*13,10,134,W);for(let y of [429,493])bar(494,y,626,y,6,I);wheel(560,456,41,12,W)}
}


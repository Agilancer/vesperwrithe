// Foundry • Crucible and casting floor
export default function panel({I,B,T,pick,circle,box,poly,wheel,chain,dais,bar,post,both,spark}){

  const anchor=(x,y)=>{box(x-9,y,19,12,I[1]);box(x-8,y+1,17,8,I[3]);circle(x,y+6,5,B[3]);circle(x,y+6,2,I[1])};
  box(0,256,320,288,0);
  both((s,x)=>{chain(x(82),257,119);anchor(x(82),256);wheel(x(79),327,27,16,I);post(x(100),400,9,133,I)});
  poly(I[1],66,373,253,313,222,416,153,451,114,434);poly(I[3],86,378,238,330,208,407,149,440);
  for(let i=0;i<7;i++)bar(102+i*20,382-i*6,146+i*11,431-i*5,3,I);
  bar(76,373,249,319,9,I);bar(74,371,246,318,4,T);
  for(let i=0;i<16;i++)box(70+i,367+pick(9),1,136,T[2+pick(3)]);
  wheel(163,390,23,12);bar(58,514,258,514,12,I);bar(64,502,253,502,5,T);
  spark(107,409,97,83);dais();
  return ()=>{box(480,256,160,288,0);post(560,300,27,243,I);for(let i=-2;i<=2;i++)box(557+i*9,380,6,120,T[3]);wheel(560,371,49,16,B);wheel(560,471,32,12,I)}
}


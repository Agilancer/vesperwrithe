// Frozen Observatory • The long refractor
export default function panel({I,B,D,T,box,circle,star,ring,wheel,chain,dais,bar,both,jewel,spark}){

  circle(160,398,96,D[0]);spark(160,330,114,130);
  for(let r of [64,78,88,90])ring(160,398,r,T[2]);
  star(111,351,6,23,8,T[3]);circle(111,351,6,T[4]);
  both((s,x)=>bar(x(6),418,x(66),517,6,I));
  bar(68,469,242,336,14,B);bar(140,413,246,331,23,I);
  for(let i=0;i<4;i++)bar(135+28*i,388-21*i,164+28*i,427-21*i,5);
  bar(224,310,262,356,7);bar(231,310,267,353,3,T);wheel(160,415,29,16);dais();
  return ()=>{box(480,256,160,288,0);chain(560,256,165);ring(560,418,64,B[4],3);ring(560,418,51,T[3]);star(560,418,8,57,15,T[3]);jewel(560,418,13)}
}


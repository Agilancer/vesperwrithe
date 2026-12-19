// Oubliette • The gaoler’s winch
export default function panel({I,W,B,D,box,circle,ring,wheel,chain,bar,post,both}){

  const anchor=(x,y)=>{box(x-9,y,19,12,I[1]);box(x-8,y+1,17,8,I[3]);circle(x,y+6,5,B[3]);circle(x,y+6,2,I[1])};
  box(0,256,320,288,0);
  chain(160,256,84);anchor(160,256);ring(160,337,14,B[4],5);
  for(let i=-6;i<=6;i++){
    const x=160+i*13,y=350+Math.floor(i*i*1.65);
    bar(160,350,x,y,3,I);bar(x,y,x,494,3,I);bar(x,494,160,521,3,I)
  }
  for(let y of [410,476,495]){bar(76,y,244,y,6,I);for(let i=-6;i<=6;i++)circle(160+13*i,y,2,B[4])}
  post(160,427,18,43,B);ring(160,425,14,B[4],5);circle(160,443,6,D[0]);box(157,443,6,15,D[0]);
  both((s,x)=>{chain(x(109),306,198);anchor(x(109),306);wheel(x(109),381,25,12,W)});
  return ()=>{box(480,256,160,288,0);for(let i=-1;i<=1;i++){let x=560+i*39;chain(x,256,161+i*33);anchor(x,256);ring(x,434+i*33,18,I[3],6);bar(x-8,418+i*33,x+8,418+i*33,4)}}
}


// Castle Approach • The seven seals
export default function panel({I,B,D,T,poly,circle,star,ring,wheel,chain,dais,bar,both,jewel}){

  for(let i=-5;i<=5;i++){let u=160+i*15;bar(u,331+Math.abs(i)*11,u,504,4,I);poly(I[3],u-6,492,u+6,492,u,511)}
  for(let y of [395,451,481])bar(70,y,250,y,6,I);
  for(let i=0;i<7;i++){
    const a=(i-3)*.43,x=160+Math.round(94*Math.sin(a)),y=419-Math.round(95*Math.cos(a));
    star(x,y,8,20,13,B[3]);jewel(x,y,10)
  }
  ring(160,431,42,B[3],6);ring(160,431,35,B[4]);circle(160,431,31,T[1]);circle(160,421,10,D[0]);poly(D[0],160,414,169,450,151,450);
  both((s,x)=>{chain(x(83),402,95);wheel(x(83),481,20,12)});dais();
  return ()=>{for(let x of [560,400]){for(let i=-3;i<=3;i++)bar(x+i*13,408,x+i*13,524,3,I);bar(x-46,484,x+46,484,3,I);wheel(x,455,26,12,I)}}
}


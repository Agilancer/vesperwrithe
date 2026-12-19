// Drowned Aqueduct • The flood wheel
export default function panel({I,W,B,C,T,pick,box,ring,wheel,pier,bar,post,both,jewel}){

  box(0,256,320,288,0);
  both((s,x)=>{pier(x(92),320,224,12);post(x(90),311,16,20)});
  bar(45,347,275,347,9,C);
  for(let i=-65;i<=65;i++){
    const h=pick(22);
    box(160+i,353+h,1,178-h,T[pick(3)]);
    for(let j=0;j<6;j++)box(160+i,354+pick(140),1,3+pick(25),T[2+pick(2)])
  }
  wheel(160,421,91,32,W);wheel(160,421,53,16,B);ring(160,421,77,I[3],3);jewel(160,421,17);
  for(let j=0;j<220;j++)box(37+pick(222),519+pick(23),4+pick(18),1,T[1+pick(4)]);
  return ()=>{
    box(480,256,160,288,0);post(560,290,29,204,C);bar(497,496,622,496,6,I);
    for(let i=-2;i<=2;i++)bar(560+24*i,414,560+24*i,540,4,I);
    wheel(560,407,50,16);jewel(560,407,13);
  }
}


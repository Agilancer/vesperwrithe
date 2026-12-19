// Cinder Quarter • The clinker kiln
export default function panel({I,D,C,T,pick,poly,wheel,chain,dais,bar,post,oval,both,spark}){

  for(let i=-2;i<=2;i++)post(160+i*23,299+Math.abs(i)*18,11,130,I);
  wheel(160,370,46,16,I);
  for(let i=0;i<5;i++)post(160,386+i*22,77+i*5,26,C);
  oval(160,467,59,67,D[0]);oval(160,466,51,60,T[1]);
  for(let i=0;i<80;i++){
    let x=117+pick(86),y=452+pick(60)-Math.floor((43-Math.abs(x-160))*.8);
    poly(T[y<430?2:y<473?3:4],x-6,510,x+pick(10),y,x+9,510)
  }
  for(let i=-4;i<=4;i++)bar(160+i*12,454+Math.abs(i)*5,160+i*12,515,3,I);
  both((s,x)=>{chain(x(89),370,72);wheel(x(89),450,15,10);post(x(83),459,10,57,I)});
  spark(160,402,68,100);dais()
}


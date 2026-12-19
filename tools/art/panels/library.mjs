// The Library • The cartographer’s globe
export default function panel({W,B,T,pick,box,px,circle,ring,bar,post,both,jewel}){

  box(0,256,320,288,0);
  post(160,495,26,49,W);bar(107,540,213,540,4,W);ring(160,431,73,B[4],4);bar(108,370,218,492,2);circle(160,431,59,T[1]);
  for(let i=-56;i<57;i++){
    const h=Math.floor(Math.sqrt(57*57-i*i));
    for(let j=-h;j<h;j++){
      const v=Math.sin(i*.18+j*.09)+Math.sin(j*.18-i*.04)+Math.cos(i*.13-j*.11)+pick(4)*.1;
      if(v>.72)px(160+i,431+j,B[i>15?4:3]);
      if((i*i+2*j)%19===0&&pick(3)===0)px(160+i,431+j,T[3])
    }
    for(let j of [-.66,-.32,.32,.66])px(160+i,431+j*h,T[3])
  }
  ring(160,431,58,B[3],3);bar(88,435,232,435,2);
  both((s,x)=>{bar(x(34),496,x(50),540,4,W);jewel(x(71),434,6)});
  return ()=>{box(320,256,320,288,0);post(400,507,25,37,W);for(let i=0;i<8;i++)bar(379+pick(9),505-i*6,430-pick(9),505-i*6,3,[B,T,W][i%3])}
}


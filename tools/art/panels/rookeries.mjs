// Rookeries • Patron of the black loft
export default function panel({I,W,B,T,pick,line,poly,circle,ring,bar,post,oval,both,jewel}){

  circle(160,380,71,T[2]);ring(160,380,66,T[4],2);
  for(let i=0;i<17;i++)line(160,380,160+Math.round(65*Math.sin(i*.37)),380+Math.round(65*Math.cos(i*.37)),T[1]);
  both((s,x)=>{
    for(let i=0;i<9;i++){
      const h=331+i*14,w=94-i*4;
      poly(I[0],x(5),414,x(w-18),h+9,x(w+8),h-4,x(w-6),h+25,x(16),441);
      line(x(w+6),h,x(27),421+i*3,I[3]);line(x(w+2),h+5,x(w-20),h+19,I[2])
    }
    bar(x(7),447,x(11),477,2);bar(x(12),474,x(23),481,2)
  });
  oval(160,421,25,44,I[0]);oval(164,412,18,34,I[1]);circle(161,380,21,I[0]);
  poly(B[3],176,374,205,389,195,399,193,391,172,388);jewel(170,377,3);
  for(let i=0;i<60;i++)bar(85+pick(37),475+pick(28),194+pick(40),475+pick(28),1,W);
  post(160,502,34,34,W)
}


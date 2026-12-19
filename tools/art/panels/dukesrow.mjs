// Dukes’ Row • The veiled regent
export default function panel({B,C,T,line,poly,circle,star,ring,chain,dais,bar,post,oval,both,jewel}){

  for(let u of [84,236]){post(u,367,15,146);star(u,367,4,21,8,B[4])}
  circle(160,378,61,B[2]);ring(160,378,58,B[4],2);ring(160,378,51,T[2],4);
  poly(C[1],85,513,97,440,122,417,137,366,183,366,202,416,230,435,239,514);
  oval(160,389,38,49,C[3]);oval(167,391,25,36,C[5]);
  both((s,x)=>{
    poly(C[3],x(23),369,x(47),419,x(67),441,x(41),462,x(35),434,x(17),412);
    for(let i=0;i<6;i++)bar(x(4+i*6),468-i*4,x(25+i*8),508,3,C);
    bar(x(51),433,160,473,4);jewel(x(51),432,7)
  });
  poly(T[1],133,377,191,377,185,402,136,397);
  for(let i=-3;i<=3;i++){let x=160+10*i;poly(B[4],x-6,369,x,329+Math.abs(i)*6,x+6,369);jewel(x,365,3)}
  for(let i=0;i<5;i++)line(133,378+i*4,189,381+i*4,T[i%2?2:3]);
  poly(C[3],162,391,157,402,169,404);line(163,394,169,402,C[6]);
  line(156,409,162,408,C[2]);line(162,408,171,409,C[3]);line(158,411,166,411,C[6]);
  both((s,x)=>{
    for(let n=0;n<4;n++){
      const a=x(31+n*4);
      line(a,378+n*11,x(42+n*4),438,C[n%2?4:2]);
      line(x(13+n*4),424+n*6,x(4),435+n*6,C[4]);
    }
    line(x(4),474,x(16),508,B[3]);line(x(7),474,x(23),508,B[2]);
  });
  jewel(160,473,11);dais();
  return ()=>{for(let x of [400,560]){bar(x-38,410,x+38,410,3);for(let i=-3;i<=3;i++){chain(x+11*i,412,45-6*Math.abs(i));jewel(x+11*i,460-6*Math.abs(i),5)}}}
}


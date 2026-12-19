// Menagerie • The horned trophy
export default function panel({P,I,W,B,D,line,poly,circle,dais,bar,oval,both,jewel}){

  const H=P.bone;
  oval(160,414,73,99,W[0]);oval(160,414,67,92,W[2]);
  both((s,x)=>{
    for(let i=0;i<68;i++){
      const a=i*.064,u=x(43+52*Math.sin(a)),v=367+49*Math.cos(a),r=16-Math.floor(i/5);
      circle(u,v,r,H[1]);circle(u+s*2,v-2,r-2,H[i%6?3:2]);
    }
    poly(W[4],160,365,x(60),382,x(99),365,x(68),419,x(34),446,x(12),481,160,482);
    poly(W[2],x(7),386,x(55),390,x(39),432,x(16),447);
    poly(D[0],x(12),409,x(43),400,x(31),419,x(16),421);line(x(17),413,x(29),411,B[5]);
    poly(H[3],x(14),471,x(19),493,x(28),464)
  });
  oval(160,461,29,19,W[3]);oval(160,456,16,9,D[0]);jewel(160,381,9);dais();
  return ()=>{for(let i=0;i<5;i++)bar(516+22*i,392,516+22*i,530,3,I);bar(510,436,610,436,4);jewel(560,436,8)}
}


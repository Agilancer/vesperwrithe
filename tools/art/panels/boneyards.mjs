// Bone Yards • Reliquary of the sexton
export default function panel({P,B,D,C,box,line,poly,circle,star,ring,chain,dais,bar,post,oval,both,jewel}){

  const H=P.bone;
  star(160,384,29,84,56,B[2]);ring(160,384,71,B[3]);ring(160,384,63,B[4],2);
  both((s,x)=>{
    bar(x(76),373,x(-62),497,6,H);for(let y of [370,380])circle(x(76),y,9,H[3]);
    chain(x(92),383,109);jewel(x(92),492,7)
  });
  oval(160,396,53,57,H[2]);oval(165,388,46,48,H[3]);oval(174,371,30,25,H[4]);
  post(160,458,42,58,C);box(131,413,59,49,H[3]);
  both((s,x)=>{
    oval(x(24),404,19,17,H[1]);oval(x(24),407,16,15,D[0]);
    line(x(6),393,x(40),384,H[4]);line(x(9),395,x(39),387,H[4]);
    for(let i=0;i<4;i++){const u=x(5+i*8);box(u-4,439-i,7,20-i,H[1]);box(u-3,441-i,5,16-i,H[4])}
  });
  poly(D[0],160,412,171,433,160,429,149,433);
  for(let i=0;i<5;i++)line(139+i,349,151+i,374,H[2]);jewel(160,483,13);dais()
}


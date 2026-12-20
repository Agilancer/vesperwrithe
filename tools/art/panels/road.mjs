// Vesper Road • Watchers of the broken bridge
export default function panel({B,C,box,line,poly,star,ring,chain,bar,post,oval,both,jewel,circle}){

  box(0,256,320,288,0);
  both((s,x)=>{
    post(x(66),477,19,67);post(x(66),410,10,69);
    oval(x(66),406,15,12,C[3]);star(x(66),395,5,14,6,B[2]);
    for(let j=0;j<5;j++){
      poly(C[2],x(64),436,x(110),390+j*8,x(139-j*5),371+j*10,x(96),440+j*4);
      line(x(66),435+j*4,x(130-j*5),382+j*9,C[4]);
    }
    bar(x(62),419,x(35),451,3,C);chain(x(35),452,21);
    ring(x(35),485,12,B[3],3);star(x(35),484,4,10,4,B[5])
  });
  // The bridge's end piers carry stone balls on short necks, lit from the upper right like the rest of the bridge. (They
  // carried a dark round jewel, which against the night read as a second moon beside the real one.)
  return ()=>{box(320,256,320,288,0);post(400,439,15,105);oval(400,437,22,9,C[4]);
    box(392,425,17,9,C[0]);box(394,426,13,7,C[2]);box(400,426,5,7,C[3]);box(406,426,2,7,C[4]);
    circle(400,414,12,C[0]);circle(400,414,11,C[2]);circle(402,412,8,C[3]);circle(404,409,4,C[4]);
    box(392,419,4,3,C[1]);box(394,422,5,2,C[1])}
}


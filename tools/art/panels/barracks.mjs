// Barracks Ward • Standard of the iron company
export default function panel({I,W,B,T,box,line,poly,circle,star,ring,dais,bar,post,both,jewel}){

  both((s,x)=>{
    for(let n=0;n<3;n++){
      const u=x(44+n*24),y=339+24*n;
      bar(x(-24),512,u,y,3,W);poly(I[4],u-s*9,y+6,u+s*11,y-26,u+s*6,y+9);
      line(u+s*10,y-24,u,y+7,I[5])
    }
    poly(T[1],x(5),368,x(79),392,x(85),495,x(63),464,x(35),486,x(5),460);
    bar(x(6),366,x(79),390,3);line(x(74),398,x(79),474,B[4])
  });
  post(160,467,21,49);circle(160,421,59,I[0]);circle(160,421,56,T[2]);ring(160,421,55,B[4],4);ring(160,421,49,I[3],3);
  for(let i=-3;i<=3;i++)box(158+i*9,400+Math.abs(i)*6,5,40-Math.abs(i)*9,B[4]);
  star(160,420,4,42,12,B[4]);jewel(160,420,11);dais()
}


// Marble Cloister • The fountain of tears
export default function panel({B,C,T,pick,box,line,px,star,ring,pier,dais,post,oval,both,jewel}){

  box(0,256,320,288,0);
  // lit: the rim's ramp step; the wall bays' basins stand a rung under the shrine's, below the floor's lit edge
  const fountain=(x,y,w,lit=6)=>{
    oval(x,y+8,w,13,C[1]);oval(x,y+5,w,11,C[4]);oval(x,y,w,9,C[lit]);oval(x,y,w-6,6,T[2]);
    for(let u=-w+12;u<w-8;u+=9)line(x+u,y,x+u+5,y-1,T[4]);
  };
  post(160,362,22,152);star(160,339,12,52,32,B[2]);ring(160,339,33,C[5],4);jewel(160,339,20);
  for(let i=0;i<3;i++){
    const y=372+58*i,w=39+i*35;
    fountain(160,y,w);
    if(i<2)both((s,x)=>{
      for(let u=0;u<8;u++)for(let j=0;j<58;j++)
        if(pick(8))px(x(w-11+u+Math.round(Math.sqrt(j)*2)),y+5+j,T[2+pick(3)])
    })
  }
  post(160,506,66,22);dais();
  return ()=>{
    box(320,256,320,288,0);
    for(let x of [400,560]){pier(x,314,220,15);fountain(x,482,52,5);for(let i=-2;i<=2;i++)line(x+i,387,x+i,479,T[4]);ring(x,366,23,C[5],3);jewel(x,366,17)}
  }
}


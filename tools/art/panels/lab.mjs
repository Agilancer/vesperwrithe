// Alchemist’s Laboratory • The copper retort
export default function panel({I,B,D,T,pick,box,circle,ring,wheel,dais,bar,post,oval,both}){

  box(0,256,320,288,0);
  const vessel=(x,y,r)=>{
    circle(x,y,r,D[0]);circle(x,y,r-4,T[1]);
    for(let i=0;i<r-5;i++){
      const w=Math.floor(Math.sqrt((r-5)**2-i*i));
      box(x-w,y+i,2*w,1,T[i<4?4:i<r*.45?3:2])
    }
    for(let i=0;i<22;i++)ring(x+pick(r)-r/2,y+pick(r)-r/2,1+pick(3),T[4]);
    ring(x,y,r,B[3],5);ring(x,y,r-4,B[5]);oval(x+r*.45,y-r*.44,r/6,r/4,T[4])
  };
  post(160,306,16,96,B);bar(72,339,246,339,6,B);
  both((s,x)=>{
    post(x(94),340,11,177,B);
    for(let i=0;i<9;i++)bar(x(110),371+i*10,x(79),382+i*10,3);
    wheel(x(94),345,19,12,I)
  });
  post(160,486,62,39,I);vessel(160,427,70);dais();
  return ()=>{
    box(320,256,320,288,0);
    for(let x of [400,560]){
      post(x,276,9,154,B);
      for(let i=0;i<10;i++)bar(x-16,304+i*9,x+16,315+i*9,3);
      post(x,486,39,58,I);vessel(x,451,44)
    }
  }
}


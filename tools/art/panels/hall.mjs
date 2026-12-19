// Grand Entrance • Oath of the bell knights
export default function panel({B,T,box,circle,star,ring,sentry,post,jewel}){

  box(0,256,320,288,0);
  star(160,364,22,75,49,B[2]);circle(160,364,52,T[1]);ring(160,364,54,B[4],3);ring(160,364,46,B[3]);
  sentry(160,517,-1);post(160,517,70,27);
  return ()=>{box(320,256,320,288,0);post(400,464,24,80);ring(400,437,30,B[4],3);jewel(400,437,20)}
}


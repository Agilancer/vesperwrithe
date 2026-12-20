// Gate of Phobos • The chained city
export default function panel({I,B,T,box,poly,circle,star,ring,chain,emblem,sentry,bar,post,both,px}){

  box(0,256,320,288,0);
  // Under the device, the chained city's chains festooned from post to post (a portcullis hung loose in a frame on the
  // bridge made no sense: a grid can only run in its slot in a wall).
  for(const [y0,sag] of [[446,30],[478,22]])for(let k=0;k<=34;k++){
    const t=k/34,x=86+t*148,y=y0+sag*4*t*(1-t),lit=k%2;
    box(x-2,y-1,5,3,I[0]);box(x-1,y,3,1,I[lit?3:2]);px(x+1,y-1,I[lit?5:4]);
  }
  both((s,x)=>{
    post(x(76),351,7,193);chain(x(57),352,104);
    poly(T[1],x(51),397,x(68),397,x(64),487,x(54),497);
    star(x(60),439,5,8,3,B[4])
  });
  bar(79,351,241,351,5,I);
  star(160,386,12,58,41,I[2]);circle(160,386,40,T[1]);ring(160,386,39,B[3],3);ring(160,386,33,B[4]);emblem(160,386);
  return ()=>{box(320,256,320,288,0);sentry(400,542,1)}
}


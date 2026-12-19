// Gate of Phobos • The chained city
export default function panel({I,B,T,box,poly,circle,star,ring,chain,emblem,sentry,bar,post,both}){

  box(0,256,320,288,0);
  both((s,x)=>{
    post(x(76),351,7,193);chain(x(57),352,104);
    poly(T[1],x(51),397,x(68),397,x(64),487,x(54),497);
    star(x(60),439,5,8,3,B[4])
  });
  bar(79,351,241,351,5,I);
  star(160,386,12,58,41,I[2]);circle(160,386,40,T[1]);ring(160,386,39,B[3],3);ring(160,386,33,B[4]);emblem(160,386);
  for(let i=0;i<4;i++)bar(118,459+16*i,202,459+16*i,3,I);
  for(let x=126;x<=195;x+=11)bar(x,441,x,532,2,I);
  return ()=>{box(320,256,320,288,0);sentry(400,542,1)}
}


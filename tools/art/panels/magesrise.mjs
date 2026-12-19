// Mages’ Rise • The suspended astrolabe
export default function panel({B,D,T,line,circle,star,ring,dais,bar,post,both,jewel,spark}){

  function sky(x,y,r){
    circle(x,y,r,D[0]);ring(x,y,r,B[3],3);ring(x,y,r-6,T[3]);
    for(let i=0;i<8;i++){
      const a=Math.PI*i/4,u=Math.round(Math.sin(a)*(r-9)),v=Math.round(Math.cos(a)*(r-9));
      line(x+u,y+v,x-v,y-u,T[3]);line(x-u,y-v,x+u,y+v,B[2]);jewel(x+u,y+v,r>50?5:3)
    }
    star(x,y,8,r-13,12,T[2]);jewel(x,y,r>50?18:9)
  }
  for(let i=0;i<4;i++)ring(160,397,88+i,B[i+1]);
  post(160,470,12,46);both((s,x)=>{bar(x(3),494,x(84),433,5);bar(x(84),433,x(94),370,4);jewel(x(94),366,6)});
  sky(160,397,82);ring(160,397,42,B[4]);ring(160,397,28,T[3]);jewel(120,382,6);jewel(181,380,4);spark(160,338,105,127);dais();
  return ()=>{sky(560,448,48);sky(400,363,29)}
}


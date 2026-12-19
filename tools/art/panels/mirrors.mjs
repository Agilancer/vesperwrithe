// Gallery of Mirrors • A shattered reflection
export default function panel({I,B,D,T,box,line,px,star,dais,post,oval,jewel}){

  const glass=(x,y,w,h)=>{
    oval(x,y,w+6,h+6,I[0]);oval(x,y,w+4,h+4,B[4]);oval(x,y,w,h,T[1]);oval(x+3,y-2,w-7,h-9,T[2]);
    for(let i=-w+6;i<w-6;i++)for(let j=-h;j<h;j++){
      if(i*i/(w-6)**2+j*j/(h-9)**2>1)continue;
      const v=2*i+j;
      if(v>-48&&v<-19||v>14&&v<21||v>38&&v<46)px(x+i,y+j,T[3])
    }
    for(let n=0;n<8;n++){
      const a=n*.785,u=x+Math.round(w*.8*Math.sin(a)),v=y+Math.round(h*.84*Math.cos(a));
      line(x-6,y-6,u,v,T[4]);line(x-5,y-5,u,v,D[1]);jewel(x+Math.round(w*Math.sin(a)),y+Math.round(h*Math.cos(a)),4)
    }
  };
  star(160,406,20,121,72,B[2]);glass(160,403,80,106);dais();
  return ()=>{box(480,256,160,288,0);post(560,472,21,72);glass(560,405,53,94)}
}


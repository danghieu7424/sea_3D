// cá
const FS=new Float32Array(28),FQ=new Float32Array(28);
const fs=Array.from({length:7},(_,i)=>({x:-3.6+i*1.2,z:2.8+(i%3)*.7,y:-.3,r:i*2.1,sp:.22+(i%4)*.05,ph:i*1.7,sz:.8+(i%3)*.1,c:i%3,turn:0}));
function swim(dt){fs.forEach((f,i)=>{const depth=(x,z)=>Math.abs(x)>6.6||Math.abs(z)>6.6?0:h[cell(x,z)];
const ahead=a=>depth(f.x+Math.cos(f.r+a)*.7,f.z-Math.sin(f.r+a)*.7);
f.turn+=((Math.random()-.5)*4-f.turn)*Math.min(1,dt);let t=f.turn;
if(ahead(0)<.24)t=ahead(.9)>ahead(-.9)?3:-3;
f.r+=t*dt;const sp=f.sp*(ahead(0)<.12?.2:1);
f.x=Math.max(-6.7,Math.min(6.7,f.x+Math.cos(f.r)*sp*dt));f.z=Math.max(-6.7,Math.min(6.7,f.z-Math.sin(f.r)*sp*dt));
// bơi ở tầng giữa và đáy, luôn thấp hơn đáy thuyền, gỗ, phao
const k=cell(f.x,f.z),lo=b[k]+.07,hi=Math.max(lo,b[k]+h[k]-.17),ty=lo+(hi-lo)*(.4+.35*Math.sin(T*.4+i*2));
f.y+=(ty-f.y)*Math.min(1,dt*2);f.ph+=dt*(5+sp*14);
FS.set([f.x,h[k]>.18?f.y:-9,f.z,f.r],i*4);FQ.set([Math.sin(f.ph)*.3,f.sz,f.c,0],i*4)})}

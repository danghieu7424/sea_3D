// lâu đài lún và sụp
// 2 lâu đài lún, nghiêng khi cát dưới chân bị đào; nước ngấm vào chân làm sụp dần
let CS=null;
function castleSim(dt){const x=(CASTLE[MAP][0]-.5)*S,z=(CASTLE[MAP][1]-.5)*S,at=(dx,dz)=>b[cell(x+dx,z+dz)],r=.6;
const E_=at(r,0),W_=at(-r,0),Sz=at(0,r),Nz=at(0,-r),m=(at(0,0)*2+E_+W_+Sz+Nz)/6,tx=Math.atan((E_-W_)/1.2),tz=Math.atan((Nz-Sz)/1.2);
if(!CS)CS={m,tx,tz,y:0,p:0,q:0,d:0};
const k=Math.min(1,dt*1.5),low=Math.min(0,m-CS.m);
CS.y+=(low-CS.y)*k;CS.p+=(tx-CS.tx-CS.p)*k;CS.q+=(tz-CS.tz-CS.q)*k;
let wet=0;for(let i=0;i<12;i++){const a=i*.5236;if(h[cell(x+Math.cos(a)*.65,z+Math.sin(a)*.65)]>.015)wet++}
CS.d=Math.min(1,CS.d+dt*(wet/12*.06+Math.max(0,-low-.08)*.25))}

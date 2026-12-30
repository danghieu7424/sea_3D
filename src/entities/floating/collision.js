// va chạm
const G=new Float32Array(24),RAD=[.1,.19,.15,.14];
function collide(){for(let i=0;i<fl.length;i++)for(let j=i+1;j<fl.length;j++){const A=fl[i],B=fl[j];let best=9,nx=0,nz=0;
for(let u=0;u<=4;u++)for(let v=0;v<=4;v++){const a=i*4,b_=j*4,dx=G[b_]+(G[b_+2]-G[b_])*v/4-G[a]-(G[a+2]-G[a])*u/4,dz=G[b_+1]+(G[b_+3]-G[b_+1])*v/4-G[a+1]-(G[a+3]-G[a+1])*u/4,d=Math.hypot(dx,dz);if(d<best){best=d;nx=dx/(d||1);nz=dz/(d||1)}}
const over=RAD[A.t]+RAD[B.t]-best;if(over<=0)continue;
const wa=A.t==1?.05:B.t==1?.95:A.t==3?.85:B.t==3?.15:.5,wb=1-wa,rv=(B.vx-A.vx)*nx+(B.vz-A.vz)*nz;
A.x-=nx*over*wa;A.z-=nz*over*wa;B.x+=nx*over*wb;B.z+=nz*over*wb;
if(rv<0){A.vx+=nx*rv*1.4*wa;A.vz+=nz*rv*1.4*wa;B.vx-=nx*rv*1.4*wb;B.vz-=nz*rv*1.4*wb}}}

// vị trí vật nổi
for(let i=0;i<cs.length;i+=9){cs[i]*=1.25;cs[i+1]*=1.15;cs[i+2]*=1.25}const castle=vao(cs,[3,3,3]),M3=[lg,bt,bl,bb].map(a=>vao(a,[3,3,3]));
const fl0=[[-2.1,2.2,1.1,0],[-.6,2.6,.9,0],[2.3,1.4,1.7,0],[.8,3.2,-.3,1],[-3.4,3.6,0,2],[3.3,3.5,0,3]];let fl;
const fl1=[[-3.3,2,1.1,0],[-.8,3.5,.9,0],[3.4,1.2,1.7,0],[1.9,3.1,-.3,1],[.3,-3.4,0,2],[-2.6,-2.8,0,3]];
const objs=()=>fl=(MAP==1?fl0:fl1).map(([x,z,r,t])=>{x*=1.4;z*=1.4;if(MAP!=1)[x,z]=wetSpot(x,z);if(t==1&&MAP!=1&&MAP!=4)r=Math.atan2(-x,-z);return{x,z,r,t,vx:0,vz:0,y:0,vy:0,p:0,q:0}});
const cell=(x,z)=>{const i=Math.max(0,Math.min(N-1,(x/S+.5)*(N-1)|0)),j=Math.max(0,Math.min(N-1,(z/S+.5)*(N-1)|0));return j*N+i};

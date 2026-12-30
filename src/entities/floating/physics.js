// vật lý vật nổi
function floats(dt){for(const o of fl){const k=cell(o.x,o.z),wetk=h[k]>.03;
if(o.t==2){o.hx??=o.x;o.hz??=o.z;o.vx+=(o.hx-o.x)*dt*3;o.vz+=(o.hz-o.z)*dt*3}
if(o.t==3&&wetk){const th=C.wdr*Math.PI/180;o.vx+=Math.sin(th)*C.wsd*.012*dt;o.vz-=Math.cos(th)*C.wsd*.012*dt;o.r+=Math.hypot(o.vx,o.vz)*dt*3}
const sailing=sailOn&&o.t==1&&h[k]>.1;if(sailing)steer(o,dt);
else if(wetk){o.vx+=(u[k]-o.vx)*dt*2;o.vz+=(w[k]-o.vz)*dt*2}else{o.vx*=.85;o.vz*=.85}
o.x=Math.max(-6.6,Math.min(6.6,o.x+o.vx*dt));o.z=Math.max(-6.6,Math.min(6.6,o.z+o.vz*dt));if(!sailing)o.r+=(o.vx-o.vz)*dt*.25;
const l=o.t==0?.36:o.t==1?.28:.13,m=o.t==0?.09:.14,c=Math.cos(o.r),s=Math.sin(o.r),at=(dx,dz)=>{const n=cell(o.x+dx,o.z+dz);return b[n]+h[n]};
const dp=(dx,dz)=>h[cell(o.x+dx,o.z+dz)],deep=Math.min(h[k],dp(c*l,-s*l),dp(-c*l,s*l));o.fw=(o.fw||0)+(sm(.045,.09,deep)-(o.fw||0))*Math.min(1,dt*6);
const f=at(c*l,-s*l),r=at(-c*l,s*l),R=at(s*m,c*m),L2=at(-s*m,-c*m),y=(f+r+R+L2)/4+(wetk?.045:.08);
const bt=o.t==1&&sailOn;const top=bt?Math.max(y,at(c*.45,-s*.45)+.04,at(c*.3,-s*.3)+.04)+.015:y;
o.ty=bt&&o.ty!=null?o.ty+(top-o.ty)*Math.min(1,dt*(top>o.ty?7:2)):top;
o.vy=(o.vy+(o.ty-o.y)*(bt?25:70)*dt)*Math.exp(-(bt?9:7)*dt);o.y+=o.vy*dt;const e=Math.min(1,dt*(bt?1.8:7)),lim=bt?.1:.35;
o.p+=(Math.max(-lim,Math.min(lim,Math.atan((f-r)/(2*l))))+(bt?Math.min(.12,Math.hypot(o.vx,o.vz)*.05):0)-o.p)*e;o.q+=(Math.max(-lim,Math.min(lim,Math.atan((L2-R)/(2*m))*(o.t==0?.3:1)))-o.q)*e}}

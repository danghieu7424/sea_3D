// khối cơ bản low poly
function tri(o,p,c){const[A,B,C]=p,e=B.map((v,i)=>v-A[i]),f=C.map((v,i)=>v-A[i]),n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=Math.hypot(...n)||1;
for(const v of p)o.push(...v,n[0]/l,n[1]/l,n[2]/l,...c)}
function cyl(o,x,y,z,r,r2,ht,c,seg=10,flat){for(let i=0;i<seg;i++){const a=i/seg*6.2832,d=(i+1)/seg*6.2832;
const P=(t,R,Y)=>flat?[x+Y,y+Math.sin(t)*R,z+Math.cos(t)*R]:[x+Math.cos(t)*R,y+Y,z-Math.sin(t)*R];
const A=P(a,r,0),B=P(d,r,0),C=P(d,r2,ht),D=P(a,r2,ht);for(const t of[[A,B,C],[A,C,D],[D,C,P(0,0,ht)],[B,A,P(0,0,0)]])tri(o,flat?t.reverse():t,c)}}

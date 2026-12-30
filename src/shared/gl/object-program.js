// shader vật thể
const obj=prog(COM+`layout(location=0)in vec3 a;layout(location=1)in vec3 m;layout(location=2)in vec3 cl;uniform vec4 O;uniform vec2 TL;uniform float SQ;uniform vec4 UF;out vec3 C;
void main(){float c=cos(O.w),s=sin(O.w);float a1=cos(TL.x),b1=sin(TL.x),a2=cos(TL.y),b2=sin(TL.y);mat3 R=mat3(c,0,-s,0,1,0,s,0,c)*mat3(a1,b1,0,-b1,a1,0,0,0,1)*mat3(1,0,0,0,a2,b2,0,-b2,a2);vec3 n=R*m;
C=cl*(AMB*.93+SUN*1.04*max(dot(n,L),0.));
if(distance(cl,vec3(.75,.1,.08))<.01)C=mix(C,vec3(1.,.5,.32)+.14*abs(m.x),LP.w);vec3 v=a*vec3(1.+SQ*.3,1.-SQ*.78,1.+SQ*.3);C=mix(C,UF.rgb,UF.a*(1.-exp(-length(E-(R*v+O.xyz))*.2)));gl_Position=P*vec4(R*v+O.xyz,1);}`,
`precision highp float;in vec3 C;out vec4 o;void main(){o=vec4(C,1);}`);

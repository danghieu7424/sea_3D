// GLSL cát
const SAND=`vec3 sand(vec2 p,float wt,float g){float e=1./N;
vec3 n=normalize(vec3(data(p-vec2(e,0)).r-data(p+vec2(e,0)).r,28./N,data(p-vec2(0,e)).r-data(p+vec2(0,e)).r));
vec3 c=mix(vec3(.93,.83,.61),vec3(.60,.44,.27),wt)*(.86+.28*g);
float y=data(p).r+.015,sh=1.,t=.07;
for(int i=0;i<28;i++){if(y+L.y*t>HM||sh<=0.)break;vec2 u=p+L.xz*t*.0714;float hg=data(u).r;sh=min(sh,1.-clamp((hg-y-L.y*t)/(.02+t*.06),0.,1.));t+=.05+t*.07;}
vec2 c0=(CP.xy-.5)*14.,wp=(p-.5)*14.;float ln=max(1.35-y,0.);
sh*=mix(1.,smoothstep(.5,.85,seg(wp,vec4(c0,c0-(L.xz/L.y)*ln+.001))),step(.01,ln));
return c*(AMB+SUN*max(dot(n,L),0.)*sh);}
`;

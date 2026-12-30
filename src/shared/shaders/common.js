// GLSL dùng chung: sóng gợn, lưới sáng, bóng, cá
const COM=`uniform sampler2D D,Q,CT,AE;uniform vec4 U5;uniform mat4 P;uniform float T,K,N,A;uniform vec3 AB,SC,SAB,SSC,FC;uniform vec4 U1,U2,U3,U4;uniform float TC;uniform vec3 E;uniform vec4 G[6];uniform float GW[6];uniform vec2 GV[6];
uniform vec3 CP;uniform vec4 BR,LP;uniform sampler2D PL;uniform vec4 FS[7],FQ[7];uniform vec3 L,SUN,AMB,SKY,LM;uniform float SV,HM;uniform vec4 WD;
vec4 data(vec2 p){return texture(D,(p*(N-1.)+.5)/N);}
vec3 tone(vec3 c){return c*LM;}
vec2 sunOff(){vec2 r=L.xz*.75;return r/sqrt(1.-dot(r,r));}
float seg(vec2 p,vec4 s){vec2 a=p-s.xy,d=s.zw-s.xy;return length(a-d*clamp(dot(a,d)/dot(d,d),0.,1.));}`;
const CAU=`
float fmask(vec2 p){float nz=texture(Q,p*9.80+T*.01).r;return smoothstep(.55,.72,data(p).b*(nz+.55))*smoothstep(.43,.53,nz)*.9;}
vec2 rings(vec2 wx){float ring=0.,rim=0.;for(int i=0;i<6;i++){if(GW[i]<.01)continue;float fi=float(i),x=seg(wx,G[i])-(i>=3?.075:0.);
if(x>.7)continue;
vec2 ax=normalize(G[i].zw-G[i].xy),m=wx-(G[i].xy+G[i].zw)*.5;float an=atan(dot(m,vec2(-ax.y,ax.x)),dot(m,ax));
float sp=length(GV[i]),dk=.55*smoothstep(.08,1.8,sp),ct=dot(m,GV[i])/max(length(m)*sp,1e-4);
x/=1.-dk*ct;float aa=fwidth(x)*.5+.0005;
if(x>.43+U3.w*.024+aa)continue;
for(int j=0;j<3;j++){float c0=A*.126*(.9+.22*fract(fi*.618))+float(j)/3.+fi*.17+.025*sin(float(j)*2.3+fi),g=fract(c0),seed=floor(c0)*2.4+float(j)*2.1+fi*1.3;
float fade=smoothstep(0.,.22,g)*(1.-smoothstep(.45,1.,g));
float wv=.5+.3*sin(an*3.+seed)+.2*sin(an*5.-seed*1.7),cut=mix(-.1,.82,g);
float arc=smoothstep(cut-.12,cut+.12,wv)*fade*GW[i],wd=U3.w*mix(.024,.003,g),wob=(.01*sin(an*2.+fi*2.+T*.6)+.004*sin(an*5.-fi*3.4-T*.9))*(.35+g),
dx=abs(x+wob-.077-.283*g*(1.+.06*sin(an*3.+fi*2.3)));
ring=max(ring,(1.-smoothstep(wd-aa,wd+aa,dx))*arc);
rim=max(rim,(1.-smoothstep(wd,wd+.025,dx))*arc*.3);}}
return vec2(ring,rim);}
float milk(vec2 p){vec2 o=(texture(Q,p*5.60+T*.015).ba-.5)*.05;
float a=(texture(AE,p+o).r*2.+texture(AE,p-o.yx).r+texture(AE,p+o.yx*1.5).r)*.25;
return clamp(smoothstep(.02,.7,a)*(.55+.9*texture(Q,p*7.00-T*.02).r)*U5.x,0.,1.);}
vec2 ripple(vec2 q){vec2 p=(q-.5)*14.+(texture(Q,q*2.38).ba-.5)*.7,g=vec2(0);
for(int i=0;i<9;i++){float fi=float(i),an=(fract(fi*.618+.21)-.5)*1.9,c=cos(an),s=sin(an);
vec2 d=mat2(c,s,-s,c)*WD.xy;float k=6.2832/(mix(.75,.16,fi/8.)/max(U2.x,1.)),ph=dot(d,p)*k-sqrt(9.8*k)*T*.55+fi*2.4;
float en=texture(Q,q*(1.3+fi*.23)+fi*.137+d*T*.012).r*1.8;
g+=d*cos(ph)*en*.075*(1.-smoothstep(1.,2.6,fwidth(ph)));}return g*sqrt(WD.z/5.);}
// caustics đáy: chiếu theo tia nắng, khúc xạ qua sóng, nét/nhoè và to/nhỏ theo độ sâu
float net(vec2 u,float s,float bl){s*=U4.z*1.4;
float a=texture(CT,u*s+TC*vec2(.022,.031),bl).r,b=texture(CT,u*s*1.37-TC*vec2(.029,.018)+.37,bl).r;
return a*.6+b*.3+a*b*1.3;}
// bóng vật nổi: wp là điểm đã chiếu ngược theo tia nắng lên mặt nước
float oshade(vec2 wp,float dn){dn=max(dn,0.);float bl=dn*.2,m=1.;for(int i=0;i<6;i++)m*=smoothstep(.07-bl,.13+bl,seg(wp,G[i])-(i>=3?.07:-.02));return(1.-m)*SV*exp(-dn*.85);}
const vec3 FV[14]=vec3[](vec3(.13,0,0),vec3(.045,.058,0),vec3(.045,-.05,0),vec3(.045,0,.032),vec3(.045,0,-.032),vec3(-.05,.038,0),vec3(-.05,-.033,0),vec3(-.05,0,.022),vec3(-.05,0,-.022),vec3(-.11,0,0),vec3(-.18,.06,0),vec3(-.18,-.055,0),vec3(-.145,0,0),vec3(-.015,.095,0));
const int FI[57]=int[](0,1,3, 0,4,1, 0,3,2, 0,2,4, 1,5,7, 1,7,3, 3,7,6, 3,6,2, 2,6,8, 2,8,4, 4,8,5, 4,5,1, 9,7,5, 9,5,8, 9,6,7, 9,8,6, 9,10,12, 9,12,11, 1,13,5);
// trả về khoảng cách tới con cá gần nhất trên tia o+d*t, màu ghi vào col
float fishHit(vec3 o,vec3 d,float tmax,out vec3 col){float best=tmax;col=vec3(0);
for(int i=0;i<7;i++){vec4 f=FS[i],g=FQ[i];if(f.y<-5.)continue;vec3 rel=o-f.xyz;float tc=-dot(rel,d);if(length(rel+d*tc)>.2*g.y)continue;
vec3 fw=vec3(cos(f.w),0,-sin(f.w)),sd=vec3(sin(f.w),0,cos(f.w));
vec3 lo=vec3(dot(rel,fw),rel.y,dot(rel,sd))/g.y,ld=vec3(dot(d,fw),d.y,dot(d,sd))/g.y;
for(int k=0;k<57;k+=3){vec3 a=FV[FI[k]],b=FV[FI[k+1]],c=FV[FI[k+2]];
a.z+=g.x*max(-a.x-.04,0.);b.z+=g.x*max(-b.x-.04,0.);c.z+=g.x*max(-c.x-.04,0.);
vec3 e1=b-a,e2=c-a,pv=cross(ld,e2);float det=dot(e1,pv);if(abs(det)<1e-7)continue;
vec3 tv=lo-a;float uu=dot(tv,pv)/det;if(uu<0.||uu>1.)continue;vec3 qv=cross(tv,e1);float vv=dot(ld,qv)/det;if(vv<0.||uu+vv>1.)continue;
float t=dot(e2,qv)/det;if(t<=0.||t>=best)continue;best=t;
vec3 h=lo+ld*t,n=normalize(cross(e1,e2));if(dot(n,ld)>0.)n=-n;n=fw*n.x+vec3(0,n.y,0)+sd*n.z;
vec3 tint=g.z<.5?vec3(.98,.46,.24):g.z<1.5?vec3(.98,.74,.26):vec3(.5,.74,.9);
vec3 base=mix(vec3(.95,.92,.82),tint,smoothstep(-.035,0.,h.y));base*=1.-.3*smoothstep(.01,.05,h.y);
if(distance(h.xy,vec2(.082,.012))<.012)base=vec3(.05);
col=base*(AMB+SUN*(.3+.8*max(dot(n,L),0.)));}}
return best;}
float lampW(vec3 q){float dn=LP.y-.46-q.y;if(dn<-.05)return 0.;vec2 v=q.xz-LP.xz;dn=max(dn,0.);
return exp(-dot(v,v)*2.2/(1.+dn*2.))*exp(-dn*.75);}
vec3 lampRay(vec3 o,vec3 d,float len){if(LP.w<=0.)return vec3(0);float tc=clamp(dot(LP.xz-o.xz,d.xz)/max(dot(d.xz,d.xz),1e-4),0.,len),a=max(tc-1.6,0.),ds=(min(tc+1.6,len)-a)/20.,s=0.;
for(int i=0;i<20;i++)s+=lampW(o+d*(a+ds*(float(i)+.5)));return vec3(1.,.17,.08)*LP.w*s*ds*.2;}
vec3 caus(vec2 p,float z){float e=2./N;
vec4 c=data(p),l=data(p-vec2(e,0)),r=data(p+vec2(e,0)),f=data(p-vec2(0,e)),k=data(p+vec2(0,e));
float m=step(.03,min(min(l.g,r.g),min(f.g,k.g)));
vec4 h=vec4(l.r+l.g,r.r+r.g,f.r+f.g,k.r+k.g);
vec2 sl=clamp(vec2(h.y-h.x,h.w-h.z)*N/56.,-.6,.6)*m;
float lap=(h.x+h.y+h.z+h.w-4.*(c.r+c.g))*m;
vec2 wob=texture(Q,p*2.24+TC*.07,3.).ba+texture(Q,p*1.54-TC*.058,3.).ba-1.;
vec2 u=p+sunOff()*.0714*z+sl*z*.05+wob*(.02+.06*z);
float bl=max(abs(z-.25)*3.2-.3,0.);
float ca=mix(net(u,2.5,bl),net(u,1.55,bl),smoothstep(.15,.7,z));
ca*=smoothstep(.01,.12,z)*(1.-.6*smoothstep(.3,.9,z))*clamp(1.-lap*25.,.5,1.8);
float sh=1.-SV*U5.z*fmask(p+sunOff()*.0714*z)*smoothstep(.01,.06,z);
float by=data(p).r;vec2 wp=(p-.5)*14.;
for(int i=0;i<7;i++){float d=FS[i].y-by;if(d<=0.)continue;vec2 ax=vec2(cos(FS[i].w),-sin(FS[i].w))*.2,m=wp+sunOff()*d-FS[i].xz;
sh*=1.-.5*SV*exp(-d*.9)*(1.-smoothstep(.025-.02*min(d,1.),.09+.1*d,seg(m,vec4(-ax*.6,ax*.6))));}
return (vec3(1.-.24*smoothstep(.03,.3,z))+ca*U4.w*5.*vec3(.75,1.05,1.)*SUN/vec3(.62,.56,.46))*sh;}`;

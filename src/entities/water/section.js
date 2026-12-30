// shader mặt cắt
const wall=prog(COM+`layout(location=0)in vec3 a;out float y,s,k;out vec3 X;void main(){vec4 d=data(a.xy);k=a.z;s=d.r;
y=a.z<.5?-2.4:a.z<1.5?d.r:d.r+d.g;X=vec3((a.x-.5)*14.,y,(a.y-.5)*14.);gl_Position=P*vec4(X,1);}`,
COM+CAU+`uniform float W;in float y,s,k;in vec3 X;out vec4 o;void main(){
vec3 c=mix(vec3(.23,.19,.14),vec3(.55,.45,.29),smoothstep(.45,0.,s-y))*(.94+.06*sin(y*26.));float al=1.;
if(W>.5){float f=k-1.,d=y-s,lw=fwidth(f);
vec3 rd=normalize(X-E),p=X;float t=0.,prev=max(d,0.),hit=0.;
for(int i=0;i<48;i++){float st=.04+float(i)*.004;vec3 n=p+rd*st;vec2 uv=n.xz/14.+.5;
float g=n.y-data(uv).r;if(g<=0.){float a=prev/max(prev-g,1e-4);p+=rd*st*a;t+=st*a;hit=1.;break;}p=n;t+=st;prev=g;}
vec2 uv=p.xz/14.+.5;float z=data(uv).g;
vec3 tint=clamp(SSC/vec3(.039,.369,.62),0.,2.5)*U3.x;
vec3 deep=mix(vec3(.02,.36,.56),vec3(.2,.72,.8),smoothstep(.2,1.,f))*tint;
vec3 bed=vec3(.74,.62,.42)*(.86+.28*texture(Q,uv*7.00).r)*caus(uv,z*.45)*1.15;
bed*=mix(vec3(1),vec3(.2,.32,.48),oshade(p.xz+sunOff()*(z+.03),z)*smoothstep(.02,.08,z));
bed*=1.-exp(-z*4.)*.6*SV*U5.z*rings(p.xz+sunOff()*(z+.03)).x*U4.y*smoothstep(.02,.08,z);
float th=t*(1.6-U2.z);
vec3 see=bed*exp(-(th+z*.6+.25)*SAB*.38);
c=mix(deep,see,hit*exp(-th*U2.w*.55)*(1.-.55*f*f));vec3 fc;float tm=hit>.5?t:6.,tf=fishHit(X,rd,tm,fc);
if(tf<tm)c=mix(deep,fc*exp(-tf*SAB*.2),exp(-tf*U2.w*.3));
{vec4 pl=texture(PL,gl_FragCoord.xy/vec2(textureSize(PL,0)));float th=pl.a*4.;
if(pl.a>0.&&th<min(tm,tf)+.2)c=mix(deep,pl.rgb*exp(-th*SAB*.2),exp(-th*U2.w*.25));}
c+=deep*.18;
// vệt nắng: nghiêng đúng theo hướng mặt trời chiếu trên từng mặt cắt, lay động theo sóng
bool sx=abs(X.x)>6.999;float dn=max(s+data(X.xz/14.+.5).g-y,0.),su=(sx?X.z:X.x)+(sx?sunOff().y:sunOff().x)*dn+(sx?17.:0.);
su+=.12*sin(su*2.1+TC*1.3+dn*1.5);
float n1=texture(Q,vec2(su*.13+TC*.035,TC*.021),2.).r,n2=texture(Q,vec2(su*.29-TC*.05,.37+TC*.033),1.).r;
float ray=smoothstep(.46,.7,n1*.55+n2*.45)*(1.-.65*smoothstep(0.,.85,dn))*smoothstep(0.,.05,dn);
c+=vec3(.5,.8,.85)*U3.y*1.2*ray*U3.x*SUN/(vec3(.62,.56,.46)*max(LM,vec3(.2)));
float len=hit>.5?min(t,2.4):2.4,ds=len/24.,vs=0.;
vec4 ray2=vec4(X.xz,X.xz+rd.xz*len+1e-4);float reach=1.05+length(sunOff())*2.5;bool near=false;
for(int j=0;j<6;j++)if(seg((G[j].xy+G[j].zw)*.5,ray2)<reach)near=true;
for(int i=0;near&&i<24;i++){vec3 q=X+rd*ds*(float(i)+.5);vec4 qd=data(q.xz/14.+.5);float qz=qd.r+qd.g-q.y;
if(qd.g>.002&&qz>0.)vs+=oshade(q.xz+sunOff()*qz,qz)*smoothstep(0.,.03,qz)*exp(-ds*float(i)*.5);}
c*=mix(vec3(1),vec3(.34,.46,.62),clamp(vs*ds*2.8,0.,.85));
c+=lampRay(X,rd,hit>.5?min(t,4.):4.);
c=mix(c,vec3(.72,.89,.91),milk(X.xz/14.+.5)*smoothstep(.35,1.,f)*.7);
c+=vec3(.06,.45,.38)*smoothstep(.006,.035,y)*f*f*U5.y;
float top=smoothstep(1.-lw*2.5,1.-lw,f)*step(.01,d/max(f,.01));c=mix(c,vec3(.8,.97,1),top);}
o=vec4(tone(c),al);}`);

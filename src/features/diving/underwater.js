// góc nhìn dưới nước
const under=prog(`void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}`,
COM+CAU+SAND+`uniform vec3 CX,CY,CZ,FOG;uniform vec2 RES;out vec4 o;
void main(){vec2 n2=gl_FragCoord.xy/RES*2.-1.;vec3 rd=normalize(CX*n2.x+CY*n2.y-CZ);
vec3 inv=1./(rd+1e-5),ex=max((vec3(7,3,7)-E)*inv,(vec3(-7,-4,-7)-E)*inv);float tmax=min(min(ex.x,ex.y),ex.z),t=0.,prev=0.;int kind=0;
for(int i=0;i<120;i++){prev=t;t=min(t+.025+t*.012,tmax);vec3 q=E+rd*t;vec4 d=data(q.xz/14.+.5);
if(q.y<d.r){kind=1;break;}if(q.y>d.r+d.g){kind=2;break;}if(t>=tmax)break;}
if(kind>0)for(int i=0;i<5;i++){float m=(prev+t)*.5;vec3 q=E+rd*m;vec4 d=data(q.xz/14.+.5);if(kind==1?q.y<d.r:q.y>d.r+d.g)t=m;else prev=m;}
vec3 q=E+rd*t;vec2 uv=q.xz/14.+.5;vec4 d=data(uv);vec3 c=FOG;
if(kind==1){float z=max(d.r+d.g-d.r,0.);c=sand(uv,1.,texture(Q,uv*7.00).r)*caus(uv,z*.45)*1.1;
c*=mix(vec3(1),vec3(.3,.42,.58),oshade(q.xz+sunOff()*(z+.03),z));c*=1.-exp(-z*4.)*.6*SV*U5.z*rings(q.xz+sunOff()*(z+.03)).x*U4.y;}
else if(kind==2){vec2 e=vec2(.06,0);float hx=0.,hz=0.;
vec4 a=data((q.xz+e.xy)/14.+.5),b0=data((q.xz-e.xy)/14.+.5),cc=data((q.xz+e.yx)/14.+.5),f=data((q.xz-e.yx)/14.+.5);
hx=a.r+a.g-b0.r-b0.g;hz=cc.r+cc.g-f.r-f.g;
vec2 rip=vec2(texture(Q,q.xz*.7+T*.03).r,texture(Q,q.xz*.7-T*.025+.37).r)-.5;
vec3 nr=normalize(vec3(-hx/.12+rip.x*.35,1,-hz/.12+rip.y*.35));
vec3 out_=refract(rd,-nr,1.33);float w=smoothstep(.0,.35,length(out_)>0.?out_.y:0.);
c=mix(FOG*.75,SKY*1.15+vec3(.08),w);c+=vec3(.5)*rings(q.xz).x*(AMB+SUN*.5);c=mix(c,vec3(.85,.93,.95)*(AMB+SUN*.6),clamp(d.b,0.,1.)*.6);}
vec3 fc;float tf=fishHit(E,rd,t,fc);if(tf<t){c=fc;t=tf;}
float vs=0.,ds=min(t,3.)/20.;for(int i=0;i<20;i++){vec3 r=E+rd*ds*(float(i)+.5);vec4 rdt=data(r.xz/14.+.5);float qz=rdt.r+rdt.g-r.y;if(qz>0.)vs+=oshade(r.xz+sunOff()*qz,qz);}
c=tone(c);c=mix(FOG,c,exp(-t*.2));c*=mix(vec3(1),vec3(.5,.62,.76),clamp(vs*ds*2.,0.,.7));
if(LP.w>0.){vec3 hp=E+rd*t;c+=vec3(1.,.17,.08)*LP.w*lampW(hp)*(kind==1?.22:.08);
if(kind==2){vec2 lv=hp.xz-LP.xz;c+=vec3(1.,.3,.15)*LP.w*(.3*exp(-dot(lv,lv)*14.)+.08*exp(-dot(lv,lv)*1.8));}
c+=lampRay(E,rd,t);}
o=vec4(c,1);vec4 cp=P*vec4(E+rd*t,1);gl_FragDepth=clamp(cp.z/cp.w*.5+.5,0.,1.);}`);

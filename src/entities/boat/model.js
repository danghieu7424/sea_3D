// thuyền và sóng mũi
let sailOn=true;sl.onclick=()=>{sailOn=!sailOn;sl.setAttribute('aria-pressed',sailOn)};
// lái thuyền: vòng quanh đảo (hoặc lang thang), thấy cạn hay gần thành bể thì quay ra
function steer(o,dt){const depth=a=>{const x=o.x+Math.cos(o.r+a)*1.4,z=o.z-Math.sin(o.r+a)*1.4;return Math.abs(x)>6.3||Math.abs(z)>6.3?0:h[cell(x,z)]};
let turn=Math.sin(T*.37)*.5;
if(MAP==0||MAP==2||MAP==3){const rad=Math.hypot(o.x,o.z),want=Math.atan2(-o.x,-o.z)+Math.max(-1,Math.min(1,(rad-4.6)*.8));
turn=Math.atan2(Math.sin(want-o.r),Math.cos(want-o.r))*1.2}
const shore=depth(0)<.25||depth(.45)<.12||depth(-.45)<.12,dg=dodge(o);
o.hold=(o.hold||0)-dt;
if(o.hold<=0&&(shore||dg)){o.side=shore?(depth(.9)>depth(-.9)?2.4:-2.4):dg;o.hold=.5}
if(o.hold>0)turn=o.side;
o.st=(o.st||0)+dt;o.esc=(o.esc||0)-dt;
if(o.st>1){if(o.lx!=null&&Math.hypot(o.x-o.lx,o.z-o.lz)<C.bs*.3){o.esc=1.5;o.er=freeDir(o)}o.st=0;o.lx=o.x;o.lz=o.z}
if(o.esc>0)turn=Math.atan2(Math.sin(o.er-o.r),Math.cos(o.er-o.r))*3;
o.r+=Math.max(-2.4,Math.min(2.4,turn))*dt;const sp=C.bs*(depth(0)<.12?.25:1),e=Math.min(1,dt*3);
o.vx+=(Math.cos(o.r)*sp-o.vx)*e;o.vz+=(-Math.sin(o.r)*sp-o.vz)*e}
// mũi thuyền dồn nước: mỗi bước chuyển nước dưới thân lên trước mũi (giữ nguyên tổng lượng), sóng do mô phỏng tự sinh
function wake(){if(!sailOn)return;for(const o of fl){if(o.t!=1)continue;const sp=Math.hypot(o.vx,o.vz);if(sp<.15||h[cell(o.x,o.z)]<.1)continue;
const c=Math.cos(o.r),s=-Math.sin(o.r),n=cell(o.x,o.z),ci=n%N,cj=n/N|0,r=Math.ceil(.7/DX),up=UP,dn=DN;up.length=dn.length=0;let su=0,sd=0;
for(let j=Math.max(0,cj-r);j<=Math.min(N-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(N-1,ci+r);i++){const k=j*N+i,dx=(i+.5)/(N-1)*S-S/2-o.x,dz=(j+.5)/(N-1)*S-S/2-o.z,a=dx*c+dz*s,q=dz*c-dx*s;
if(h[k]<.05)continue;
const m=Math.exp(-((a-.68)**2/.018+q*q/.025)),l=Math.exp(-(a*a/.04+q*q/.014));
if(m>.02){up.push(k,m);su+=m}if(l>.02){dn.push(k,l);sd+=l}}
if(!su||!sd)continue;let got=0;const A=.016*C.wk*Math.min(2,(sp/2.2)**2);
for(let t=0;t<dn.length;t+=2){const k=dn[t],l=dn[t+1],v=Math.min(h[k]*.2,A*l*su/sd);h[k]-=v;got+=v}
for(let t=0;t<up.length;t+=2)h[up[t]]+=got*up[t+1]/su}}
const UP=[],DN=[];

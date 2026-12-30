// Bộ giải nước nông (shallow water) độc lập: không cần DOM hay WebGL, dùng được cho dự án khác.
// Cách dùng và ý nghĩa tham số: xem README.md cùng thư mục.
(function(root){
const DEFAULTS={gr:9.8,dp:.15,adv:1,ev:0,dry:.05,wv:.05,sho:1,wsd:5,wdr:0};
function createWaterSolver({N=128,S=14,DT=1/120,config={},arrays={},openEdges=()=>false}={}){
const M=N*N,DX=S/N,C=arrays.config||Object.assign({},DEFAULTS,config);
const A=n=>arrays[n]||new Float32Array(M);
const b=A('b'),h=A('h'),u=A('u'),w=A('w'),fx=A('fx'),fz=A('fz'),foam=A('foam'),wet=A('wet'),aer=A('aer'),ae2=A('ae2'),res=A('res'),re2=A('re2');
const sm=(a,c,x)=>{x=Math.min(1,Math.max(0,(x-a)/(c-a)));return x*x*(3-2*x)};
let time=0;
const EDGE=new Float32Array(N);let WV=[],wkey='';
function spectrum(){const U=C.wsd,th=C.wdr*Math.PI/180,wp=1.35*Math.sqrt(5/U),n=12;let sum=0;WV=[];
for(let m=0;m<n;m++){const o=wp*(.72+m*.11+.04*Math.sin(m*7.3)),r=Math.exp(-((o-wp)**2)/(2*((o<=wp?.07:.09)*wp)**2)),S=o**-5*Math.exp(-1.25*(wp/o)**4)*3.3**r,d=th+.45*Math.sin(m*12.9+1.3);
WV.push({o,a:Math.sqrt(S),k:o/1.6*Math.sin(d),ph:m*2.399});sum+=S/2}
const g=.62*Math.min(1.5,Math.sqrt(U/5))/Math.sqrt(sum);for(const v of WV)v.a*=g}
function step(){time+=DT;if(wkey!=C.wsd+'|'+C.wdr){wkey=C.wsd+'|'+C.wdr;spectrum()}
for(let i=0;i<N;i++){let e=0;for(const v of WV)e+=v.a*Math.sin(v.o*time-v.k*i*DX+v.ph);EDGE[i]=e}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,e=b[k]+h[k];
for(let a=0;a<2;a++){const V=a?w:u,F=a?fz:fx,n=k+(a?N:1);
if(a?j==N-1:i==N-1){F[k]=0;continue}
let v=V[k];
if(C.adv&&i&&j&&i<N-1&&j<N-1){const U=u[k],Y=w[k];v-=C.adv*DT/DX*((U>0?U*(v-V[k-1]):U*(V[k+1]-v))+(Y>0?Y*(v-V[k-N]):Y*(V[k+N]-v)))}
v=(v+DT*C.gr*.408*(e-b[n]-h[n])/DX)*(1-C.dp*DT*0.5);
// sóng dồn vào chỗ nông: được đẩy thêm về phía bờ nên cao lên và leo sâu hơn
if(a&&v<0&&b[k]<.08&&e>.004)v*=1+C.sho*DT*0.5*sm(-.6,-.2,b[k])*sm(.004,.05,e);
const up=v>0?k:n,dn=v>0?n:k;
if(h[up]<.002||(h[dn]<.002&&b[dn]>b[up]+h[up]))v=0;
const m=.24*DX/DT;v=v>m?m:v<-m?-m:v;V[k]=v;F[k]=v*h[up]*DT/DX+(h[k]>.06&&h[n]>.06?.035*(e-b[n]-h[n]):0)}}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;
h[k]=Math.max(0,h[k]-fx[k]-fz[k]+(i?fx[k-1]:0)+(j?fz[k-N]:0));
if(j>N-4||(openEdges()&&(j<3||i<3||i>N-4))){const t=Math.max(0,-b[k]+C.wv*EDGE[i]);h[k]+=(t-h[k])*.1}
const s=Math.abs(u[k])+Math.abs(w[k]);
const sl=h[k]>.04&&i<N-1&&j<N-1&&h[k+1]>.04&&h[k+N]>.04?Math.sqrt((b[k+1]+h[k+1]-b[k]-h[k])**2+(b[k+N]+h[k+N]-b[k]-h[k])**2)/DX:0;
foam[k]=Math.min(1,foam[k]*.99+(h[k]>.005&&h[k]<.22&&s>.45?(s-.45)*.045:0)+(sl>.3?(sl-.3)*.09:0));
ae2[k]=h[k]>.005&&h[k]<.25?Math.max(0,s-.3)*.05+Math.max(0,sl-.2)*.08:0;
wet[k]=h[k]>.004?1:Math.max(0,wet[k]-DT*C.dry*1.2);if(C.ev)h[k]=Math.max(0,h[k]-C.ev*DT*.05)}}
function aerate(){for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,x=Math.max(0,Math.min(N-1.001,i-u[k]*DT/DX)),y=Math.max(0,Math.min(N-1.001,j-w[k]*DT/DX)),a=x|0,c=y|0,m=c*N+a,fa=x-a,fc=y-c;
const v=(aer[m]*(1-fa)+aer[m+1]*fa)*(1-fc)+(aer[m+N]*(1-fa)+aer[m+N+1]*fa)*fc;ae2[k]=h[k]>.004?Math.min(1,v*.995+ae2[k]):v*.9;
const r=(res[m]*(1-fa)+res[m+1]*fa)*(1-fc)+(res[m+N]*(1-fa)+res[m+N+1]*fa)*fc;
re2[k]=h[k]>.004?Math.min(1,r*.998+(h[k]<.16&&ae2[k]>.2?.012:0)):res[k]*.998}aer.set(ae2);res.set(re2)}
return{N,M,S,DX,DT,config:C,b,h,u,w,foam,wet,aer,res,step,aerate,get time(){return time}};
}
root.createWaterSolver=createWaterSolver;
if(typeof module!=='undefined')module.exports={createWaterSolver,DEFAULTS};
})(typeof window!=='undefined'?window:globalThis);

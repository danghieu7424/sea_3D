// camera và lặn
let yaw=.22,pit=.72,dist=22,tool=0,eye=[0,0,0],P,ray,scale=Math.min(devicePixelRatio,weak?1.5:2),maxS=scale;
let UW=false,ux=0,uz=3.6,upit=.05,UB=null;
const water=(x,z)=>Math.abs(x)<6.8&&Math.abs(z)<6.8&&h[cell(x,z)]>.2;
function dive(d){const x=ux-Math.sin(yaw)*d,z=uz-Math.cos(yaw)*d;if(water(x,z)){ux=x;uz=z}}
uw.onclick=()=>{UW=!UW;uw.setAttribute('aria-pressed',UW);uw.textContent=UW?'Lên bờ':'Lặn xuống';
if(UW){document.querySelector('[data-t="0"]')?.click();[ux,uz]=wetSpot(0,3.6);yaw=Math.atan2(ux,uz);upit=.05}else{yaw=.22}};
addEventListener('keydown',e=>{if(!UW)return;const k=e.key;if(k=='ArrowUp')dive(.2);if(k=='ArrowDown')dive(-.2);if(k=='ArrowLeft')yaw+=.1;if(k=='ArrowRight')yaw-=.1});
function camera(){const op=document.body.classList.contains('open'),nar=innerWidth<=700,vw=innerWidth-(op&&!nar?300:0),vh=op&&nar?innerHeight*.52|0:innerHeight;
cv.style.width=vw+'px';cv.style.height=vh+'px';ui.style.right=(innerWidth-vw)+'px';const W=vw*scale|0,H=vh*scale|0;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
const asp=W/H,d=dist*Math.max(1,.95/asp),cy=Math.cos(yaw),sy=Math.sin(yaw),tp=UW?-upit:pit,cp=Math.cos(tp),sp=Math.sin(tp),F=UW?1.35:2.6;
const Z=[sy*cp,sp,cy*cp],X=[cy,0,-sy],Y=[-sy*sp,cp,-cy*sp];eye=Z.map((v,i)=>v*d+(i==1?-.3:0));
if(UW){const k=cell(ux,uz);eye=[ux,b[k]+h[k]*.55,uz];UB=[X.map(v=>v*asp/F),Y.map(v=>v/F),Z]}
const dot=a=>a[0]*eye[0]+a[1]*eye[1]+a[2]*eye[2],n=UW?.04:.5,f=80,A=(f+n)/(n-f),B=2*f*n/(n-f);
const rows=[[...X.map(v=>v*F/asp),-dot(X)*F/asp],[...Y.map(v=>v*F),-dot(Y)*F],[...Z.map(v=>v*A),-dot(Z)*A+B],[...Z.map(v=>-v),dot(Z)]];
P=new Float32Array(16);for(let r=0;r<4;r++)for(let c=0;c<4;c++)P[c*4+r]=rows[r][c];
ray=(mx,my)=>{const x=(mx/cv.clientWidth*2-1)*asp/F,y=(1-my/cv.clientHeight*2)/F,v=[0,1,2].map(i=>X[i]*x+Y[i]*y-Z[i]),l=Math.hypot(...v);return v.map(q=>q/l)}}

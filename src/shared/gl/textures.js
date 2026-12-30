// texture nhiễu và lưới sáng
function tex(n,fmt,type,data){const t=gl.createTexture();gl.activeTexture(33984+n);gl.bindTexture(3553,t);gl.texImage2D(3553,0,fmt,n?256:N,n?256:N,0,6408,type,data);
gl.texParameteri(3553,10241,n?9987:9729);for(const p of[10242,10243])gl.texParameteri(3553,p,n?10497:33071);if(n)gl.generateMipmap(3553)}
{const q=new Uint8Array(262144),R=(i,j,s)=>{const v=Math.sin((i%s)*127.1+(j%s)*311.7+s)*43758.5;return v-Math.floor(v)};
const vn=(x,y,s)=>{const i=x*s|0,j=y*s|0,a=sm(0,1,x*s-i),c=sm(0,1,y*s-j);return(R(i,j,s)*(1-a)+R(i+1,j,s)*a)*(1-c)+(R(i,j+1,s)*(1-a)+R(i+1,j+1,s)*a)*c};
const f=(x,y)=>(vn(x,y,8)*.5+vn(x,y,16)*.3+vn(x,y,64)*.2);
for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x/256,Y=y/256,cx=X*8+(vn(X,Y,8)-.5)*.6,cy=Y*8+(vn(Y,X,8)-.5)*.6;let m=9,n=9;
for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const i=Math.floor(cx)+a,j=Math.floor(cy)+c,I=(i+8)%8,J=(j+8)%8,d=Math.hypot(i+R(I,J,11)-cx,j+R(I,J,13)-cy);if(d<m){n=m;m=d}else if(d<n)n=d}
const k=(y*256+x)*4,e=1/256;q[k]=f(X,Y)*255;q[k+1]=Math.min(1,n-m)*255;q[k+2]=128+(f(X+e,Y)-f(X,Y))*900;q[k+3]=128+(f(X,(Y+e)%1)-f(X,Y))*900}
tex(1,32856,5121,q)}
// lưới ánh sáng (caustics): vân mảnh, cong mềm, sáng hơn ở chỗ giao nhau; lặp liền mạch
{const W=512,G=10,q=new Uint8Array(W*W),J=[];for(let k=0;k<G*G*2;k++){const v=Math.sin(k*91.7+3.1)*43758.5;J.push(.15+.7*(v-Math.floor(v)))}
const w=(a,b)=>Math.sin(6.2832*(a+b));
for(let y=0;y<W;y++)for(let x=0;x<W;x++){const X=x/W,Y=y/W,cx=X*G+.22*w(3*Y,X)+.1*w(5*Y,-2*X),cy=Y*G+.22*w(3*X,-Y)+.1*w(5*X,2*Y),ix=Math.floor(cx),iy=Math.floor(cy);let m=9,n=9,o=9;
for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const i=ix+a,j=iy+c,k=((j+G)%G*G+(i+G)%G)*2,d=Math.hypot(i+J[k]-cx,j+J[k+1]-cy);if(d<m){o=n;n=m;m=d}else if(d<n){o=n;n=d}else if(d<o)o=d}
const e=n-m;q[y*W+x]=Math.min(1,.62*Math.exp(-e*e/.006)+.5*Math.exp(-(o-m)*(o-m)/.035)+.14*Math.exp(-e/.22))*255}
const t=gl.createTexture();gl.activeTexture(33986);gl.bindTexture(3553,t);gl.pixelStorei(3317,1);gl.texImage2D(3553,0,33321,W,W,0,6403,5121,q);gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987);for(const p of[10242,10243])gl.texParameteri(3553,p,10497)}
tex(0,34842,5126,px);
{const t=gl.createTexture();gl.activeTexture(33987);gl.bindTexture(3553,t);gl.texImage2D(3553,0,33327,N,N,0,33319,5126,AEB);gl.texParameteri(3553,10241,9729);for(const p of[10242,10243])gl.texParameteri(3553,p,33071)}

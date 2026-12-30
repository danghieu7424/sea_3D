// dựng lại địa hình
function reset(){for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,x=i/(N-1),z=j/(N-1);
let y=z<.5?Math.min(.42,(.5-z)*1.5):-(z-.5)*.75-(z-.5)*(z-.5)*2+.035*Math.sin(x*13+z*4)*Math.sin(z*11-x*3);
y+=(.012*Math.sin(x*17+2*Math.sin(x*9))+.006*Math.sin(x*43+z*31))*sm(.2,.05,Math.abs(z-.53));
const d=Math.hypot(x-.38,z-.25);
y+=(-.1-y)*sm(.155,.125,d);
if(z>.33&&z<.58)y+=(Math.min(y,-.06)-y)*sm(.035,.015,Math.abs(x-.38));
y+=(.3-y)*sm(.095,.08,d);
const p=Math.hypot(x-.73,z-.25);y-=.3*sm(.095,.055,p);y+=.06*Math.exp(-(((p-.105)/.022)**2));
let moat=d<.16?.14:0;
if(MAP!=1){y=land(x,z);moat=0}
if(y<0&&!moat)y*=1+(C.sea-1)*sm(0,.3,-y);
b[k]=y;h[k]=Math.max(0,moat-y);wet[k]=sm(.11,.05,y);u[k]=w[k]=foam[k]=aer[k]=res[k]=0}}

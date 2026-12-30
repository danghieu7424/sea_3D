// 5 địa hình
// địa hình: 0 đảo cát, 1 bờ biển, 2 đảo vòng, 3 quần đảo, 4 cửa sông; CASTLE = tâm lâu đài (u,v)
let MAP=0;const CASTLE=[[.5,.5],[.38,.25],[.5,.22],[.4,.4],[.19,.35]];
function land(x,z){const n=.012*Math.sin(x*17+2*Math.sin(z*9))+.006*Math.sin(x*43+z*31);
const isle=(cx,cz,R)=>{const an=Math.atan2(z-cz,x-cx),r=Math.hypot(x-cx,z-cz)*(1+.12*Math.sin(an*3+cx*9)+.07*Math.sin(an*5));return sm(R,R*.27,r)};
let y;
if(MAP==0)y=-.45+.72*isle(.5,.5,.33);
else if(MAP==2){const dx=x-.5,dz=z-.5,an=Math.atan2(dz,dx),r=Math.hypot(dx,dz)*(1+.05*Math.sin(an*4));
const gap=1-Math.max(sm(.45,.15,Math.abs(an-.9)),sm(.4,.12,Math.abs(an-2.8)));
y=(r<.28?-.28:-.5)+(r<.28?.4:.62)*Math.exp(-(((r-.28)/.075)**2))*gap}
else if(MAP==3)y=-.45+.74*Math.max(isle(.4,.4,.27),isle(.74,.3,.19)*.95,isle(.66,.72,.22)*.9);
else{const c=.5+.09*Math.sin(z*7)+.03*Math.sin(z*17),d=Math.abs(x-c);y=-.3+.5*sm(.07,.2,d)-.2*sm(.72,1,z)}
const [cx,cz]=CASTLE[MAP];y+=(.27-y)*sm(.135,.095,Math.hypot(x-cx,z-cz));
return y+n*sm(.1,.2,Math.hypot(x-cx,z-cz))}
// tìm chỗ đủ sâu gần điểm mong muốn để thả vật nổi và cá
function wetSpot(x,z){for(let r=0;r<8;r+=.3)for(let a=0;a<6.28;a+=.4){const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
if(Math.abs(px)<6.4&&Math.abs(pz)<6.4&&h[cell(px,pz)]>.22)return[px,pz]}return[x,z]}

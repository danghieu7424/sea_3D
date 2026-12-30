// ngày đêm
let SK;const mixv=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
function sky(){const a=(C.tod-6)/12*Math.PI,el=Math.sin(a),day=sm(.08,.6,el),dusk=sm(-.25,.05,el)*(1-day),moon=el<0?a-Math.PI:a;
const L=[-Math.cos(moon),Math.max(.3,.866*Math.sin(moon)),.35],n=Math.hypot(...L),pick=(N0,K,D)=>mixv(mixv(N0,K,dusk),D,day);
const SUN=pick([.09,.13,.23],[1.2,.68,.32],[.62,.56,.46]).map(v=>v*sm(0,.24,Math.abs(el))),AMB=pick([.17,.22,.36],[.5,.38,.4],[.48,.52,.6]);
SK={SV:sm(0,.24,Math.abs(el)),L:L.map(v=>v/n),SUN,AMB,SKY:pick([.07,.11,.2],[.8,.47,.33],[.62,.76,.9]),BG:pick([.012,.017,.038],[.2,.12,.11],[.48,.54,.62]),LM:AMB.map((v,i)=>(v+SUN[i]*.75)/[.945,.94,.945][i])}}

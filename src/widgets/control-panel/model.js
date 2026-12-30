// cấu hình, bảng điều khiển, âm thanh
if(!gl)document.getElementById('fps').textContent='Trình duyệt này không hỗ trợ WebGL2.';
const weak=(navigator.hardwareConcurrency||4)<=4,N=weak?112:160,M=N*N,S=14,DX=S/N,DT=1/120;
const C={},CF=[
['Âm thanh'],['snd','Tiếng biển',1],['vol','Âm lượng',.1,0,1,.05],
['Mô phỏng'],['wk','Sóng thuyền',1,0,3,.05],['sea','Độ sâu biển',2.5,1,3.5,.1],['bs','Tốc độ thuyền',2.8,.5,3.5,.1],['ts','Tốc độ thời gian',1,0,2,.1],['gr','Trọng lực',9.8,1,20,.1],['dp','Giảm chấn',.15,0,2,.05],['adv','Đối lưu',1,0,1,.05],['ev','Bay hơi',0,0,1,.01],['dry','Cát khô dần',.05,0,.5,.01],
['wv','Độ cao sóng',.05,0,.4,.01],['sho','Sóng dâng gần bờ',1,0,1.5,.1],
['Gió và thời gian'],['wsd','Tốc độ gió',5,1,12,.5],['wdr','Hướng gió',0,-60,60,5],['tod','Giờ trong ngày',10,0,24,.1],['dcy','Tốc độ ngày đêm',.1,0,2,.1],

['Nước'],'Màu',['ab','Hấp thụ',[2.6,.75,.42]],['sc','Màu tán xạ','#153c6a'],['sca','Tán xạ',.07,0,1.5,.01],
'Mặt nước',['rf','Khúc xạ',.2,0,1,.01],['rg','Độ nhám',.11,.01,.4,.01],['rp','Gợn lăn tăn',.2,0,.4,.01],['rs','Cỡ gợn',1,1,10,.5],['so','Độ mềm mép nước',.1,.005,.2,.005],
'Mặt cắt',['tr','Độ trong',.6,0,1,.05],['sab','Hấp thụ',[2.6,.75,.42]],['ssc','Màu tán xạ','#0a5e9e'],['ssa','Tán xạ',.8,0,2,.05],['br','Độ sáng',1,0,2,.05],['ls','Vệt nắng',.25,0,1,.05],
['Bọt'],['fc','Màu bọt','#f4f9ff'],['lw','Độ dày nét',.5,.3,2.5,.05],['wsp','Tốc độ vòng',1,0,3,.05],['ri','Số vòng',1,0,1,.05],['fsd','Bóng đổ',.4,0,1,.05],
['Sóng vỡ'],['ae','Bọt khí',.5,0,2,.05],['cg','Đỉnh sóng phát sáng',.5,0,2,.05],
['Lưới sáng đáy'],['cs','Cỡ lưới',1,.4,2.5,.05],['csp','Tốc độ lưới',1,0,3,.05],['ci','Độ mạnh',.1,0,2,.05]];
{let H='';for(const c of CF){if(typeof c=='string'){H+=`<h4>${c}</h4>`;continue}if(c.length==1){H+=`<h3>${c}</h3>`;continue}
const[k,n,d,lo,hi,st]=c;C[k]=Array.isArray(d)?[...d]:d;
if(Array.isArray(d))H+=`<div>${n}</div><div class="v">${d.map((x,i)=>`<input type="number" step=".05" min="0" value="${x}" data-k="${k}" data-i="${i}" aria-label="${n} ${'RGB'[i]}">`).join('')}</div>`;
else{const a=`data-k="${k}" aria-label="${n}"`;H+=`<div class="r"><span>${n}</span>`+(typeof d=='string'?`<input type="color" value="${d}" ${a}>`:lo==null?`<input type="checkbox" ${a}>`:`<input type="range" min="${lo}" max="${hi}" step="${st}" value="${d}" ${a}><input type="number" min="${lo}" max="${hi}" step="${st}" value="${d}" ${a}>`)+`<button data-r="${k}" title="Đặt lại">↺</button></div>`}}
pn.innerHTML=H}
const DEF=JSON.parse(JSON.stringify(C));
const sync=k=>pn.querySelectorAll(`[data-k="${k}"]`).forEach(e=>{if(e.dataset.i)e.value=C[k][e.dataset.i];else if(e.type=='checkbox')e.checked=!!C[k];else e.value=C[k]});
sync('snd');
for(const ev of['pointerdown','pointerup','keydown'])addEventListener(ev,()=>{if(C.snd)sound()},{capture:true});
let au,gain;
function sound(){if(!au){au=new AudioContext();const n=au.sampleRate*3,buf=au.createBuffer(1,n,au.sampleRate),d=buf.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.04*(Math.random()*2-1))/1.02;d[i]=l*2.5}
const src=au.createBufferSource(),lp=au.createBiquadFilter();src.buffer=buf;src.loop=true;lp.frequency.value=900;gain=au.createGain();gain.gain.value=0;src.connect(lp).connect(gain).connect(au.destination);src.start()}au.resume()}
pn.oninput=e=>{const t=e.target,k=t.dataset.k;if(!k||(t.type=='number'&&t.value===''))return;
if(t.dataset.i)C[k][t.dataset.i]=Math.max(0,+t.value);else{C[k]=t.type=='checkbox'?+t.checked:t.type=='color'?t.value:Math.min(+t.max,Math.max(+t.min,+t.value));if(t.type!='number')sync(k);else t.previousElementSibling.value=C[k]}
if(k=='snd'&&C.snd)sound();if(k=='sea')rs.onclick();};
pn.onclick=e=>{const k=e.target.dataset.r;if(k){C[k]=DEF[k];sync(k);}};
tg.onclick=()=>document.body.classList.toggle('open');
if(innerWidth>900)document.body.classList.add('open');

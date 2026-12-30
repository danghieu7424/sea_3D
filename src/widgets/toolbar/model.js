// thanh công cụ
document.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{tool=+e.dataset.t;document.querySelectorAll('[data-t]').forEach(o=>o.setAttribute('aria-pressed',o==e));showBrush()});
rs.onclick=()=>{CS=null;reset();objs();placeFish();plant()};
function placeFish(){fs.forEach((f,i)=>[f.x,f.z]=wetSpot(-5+i*1.7,4+(i%3)))}
mp.onchange=()=>{MAP=+mp.value;rs.onclick()};

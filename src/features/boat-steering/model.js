// thuyền né vật, thoát kẹt
// 1 (tiếp) thuyền bẻ lái khi có vật phía trước
// hướng thoáng nhất: đi được xa nhất mà không gặp cạn, thành bể hay vật nổi
function freeDir(o){let best=o.r+Math.PI,far=-1;for(let i=0;i<16;i++){const a=i*Math.PI/8;let d=.3;for(;d<3.5;d+=.3){const x=o.x+Math.cos(a)*d,z=o.z-Math.sin(a)*d;
if(Math.abs(x)>6.4||Math.abs(z)>6.4||h[cell(x,z)]<.18||fl.some(q=>q!=o&&Math.hypot(q.x-x,q.z-z)<.5))break}if(d>far){far=d;best=a}}return best}
function dodge(o){for(const q of fl){if(q==o)continue;const dx=q.x-o.x,dz=q.z-o.z,d=Math.hypot(dx,dz),f=dx*Math.cos(o.r)-dz*Math.sin(o.r),sd=-dx*Math.sin(o.r)-dz*Math.cos(o.r);
if(d<1.6&&f>0&&Math.abs(sd)<.55)return sd>0?-2.4:2.4}return 0}

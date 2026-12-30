// đèn phao
const lamp=prog(`uniform mat4 P;uniform vec4 LP;uniform float K;uniform vec3 E;void main(){gl_Position=P*vec4(LP.xyz+normalize(E-LP.xyz)*.09,1);gl_PointSize=min(K/gl_Position.w,200.);}`,
`uniform vec4 LP;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;
vec3 c=vec3(1.,.2,.1)*(pow(1.-r,2.6)*1.1+pow(1.-r,1.2)*.25)+vec3(1.,.8,.6)*(1.-smoothstep(.08,.3,r))*.8;o=vec4(c*LP.w,1);}`);
const LMP=new Float32Array(4);
// đèn phao: chỉ sáng khi trời tối, chớp một nhịp mỗi 1,6 giây, nghiêng theo cột phao
function lampAt(now){const o=fl.find(o=>o.t==2),el=Math.sin((C.tod-6)/12*Math.PI),night=1-sm(-.05,.22,el),ph=now/1600%1;
const on=sm(0,.04,ph)*(1-sm(.28,.4,ph)),L0=.463,x=-Math.sin(o.p)*Math.cos(o.q)*L0,y=Math.cos(o.p)*Math.cos(o.q)*L0,z=Math.sin(o.q)*L0,c=Math.cos(o.r),s=Math.sin(o.r);
LMP.set([o.x+c*x+s*z,o.y+y,o.z-s*x+c*z,night*on])}
function drawLamp(){if(LMP[3]<=0)return;gl.useProgram(lamp.p);gl.uniformMatrix4fv(lamp.u('P'),false,P);gl.uniform4fv(lamp.u('LP'),LMP);gl.uniform3fv(lamp.u('E'),eye);gl.uniform1f(lamp.u('K'),cv.height*1.35);
gl.enable(3042);gl.blendFunc(1,1);gl.depthMask(false);gl.drawArrays(0,0,1);gl.depthMask(true);gl.disable(3042)}

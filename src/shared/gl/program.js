// biên dịch shader
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[35633,v],[35632,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,35713))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
gl.linkProgram(p);const L={};return{p,u:n=>L[n]??=gl.getUniformLocation(p,n)}}

// nối bộ giải nước vào ứng dụng
let T=0,amp=.05;
const solver=createWaterSolver({N,S,DT,arrays:{config:C,b,h,u,w,fx,fz,foam,wet,aer,ae2,res,re2},openEdges:()=>MAP!=1});
function step(){solver.step();T=solver.time}
function aerate(){solver.aerate()}

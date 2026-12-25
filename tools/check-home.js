global.window={};require('../alatekka-arm/model.js');const K=require('../alatekka-arm/kinematics.js')(window.ALK_MODEL);
let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;const HOME=[0,125,95,0,-20,60],GO={home:HOME,reach:[60,70,40,0,25,84],pick:[0,125,95,0,-20,72]};
const N=1200,P=[];while(P.length<N){const q=K.LO.map((l,j)=>l+(K.HI[j]-l)*r());if(K.clearance(q).d>=0)P.push(q);}
for(const[n,g]of Object.entries(GO)){let d=0,v=0,f=0;for(const q of P){if(!K.walk(q,g).why)d++;else if(K.route(q,g))v++;else f++;}console.log(n,'direct',d,'via',v,'fail',f);}
const A=[250,-150],B=[250,150],at=(p,z,g)=>K.ik(p[0],p[1],z,-90,g),S=[GO.pick,at(A,150,72),at(A,34,72),at(A,34,40),at(A,150,40),at(B,150,40),at(B,34,40),at(B,34,72),at(B,150,72),HOME];
console.log('pick path',S.slice(1).map((q,i)=>K.walk(S[i],q).why).join(),'yaw offset ok');

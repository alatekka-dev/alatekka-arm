// يقارن kinematics.js ببرنامج الذراع الأصلي (WASM) على وضعيات عشوائية
const path=require('path');global.window={};require('../alatekka-arm/model.js');const K=require('../alatekka-arm/kinematics.js')(window.ALK_MODEL),R=require(path.join('..','..','simulator','robot.js'));
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;let maxP=0,sign=0,unsafe=0,fw=new R.Firmware(),blocked=0,agree=0;const N=20000;
const inv=R.invRigid(R.cols([0,0,1],[-1,0,0],[0,1,0]));
for(let i=0;i<N;i++){const q=K.LO.map((l,j)=>l+(K.HI[j]-l)*rnd());const f=K.fk(q);const S=R.fk(q);/* tool: مبدأ إطار الكف */
 const o=R.pt(inv,[S.tool[12],S.tool[13],S.tool[14]]);for(let k=0;k<3;k++)maxP=Math.max(maxP,Math.abs(o[k]-f[5].p[k]));
 const c=K.clearance(q);if(c.d<0)unsafe++;if(i<4000&&Math.abs(c.d)>.02){fw.set(q);let ok=true;try{const t=q.slice();fw.k.b.set(t);const g=fw.k.x.xl_clear();ok=g>=0;}catch(e){ok=false;}if(ok===(c.d>=0))agree++;else sign++;}}
console.log('palm error mm',maxP.toFixed(4),'unsafe',unsafe,'/',N,'agree',agree,'disagree',sign);process.exitCode=sign||maxP>.02?1:0;

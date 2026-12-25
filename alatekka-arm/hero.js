// خلفية أول الصفحة: القطع متفرقة، ثم تتجمع، ثم تنقل الذراع المكعب، ثم تتفكك وتعيد
(function(){'use strict';
const cv=document.getElementById('heroCv'),hero=document.getElementById('hero'),btn=document.getElementById('heroPause');if(!cv||!hero)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,net=navigator.connection;
const G=window.ALK_GL,M=window.ALK_MODEL,K=window.ALK_KIN(M),{mul,mat,move,size,nz}=G;
const E=net&&net.saveData?null:G.create(cv);if(!E){hero.classList.add('still');return;}
const HOME=[0,125,95,0,-20,60],at3=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]);
const seq=(t,a,b)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u);},out=t=>{t=Math.min(1,Math.max(0,t));return 1-(1-t)**3;},mix=(a,b,t)=>a+(b-a)*t;

// ترتيب التركيب كما في دليل التجميع: أرقام القطع، ثم الجهة التي تدخل منها
const U=[0,0,1],L=[0,1,0],R=[0,-1,0],F=[.966,0,.259];
const ORD=[[[2,3,4,5,6],U],[[0],U],[[1],U],[[7,9],U],[[8],U],[[10,11,12,13,14],L],[[15],R],[[16,17,18,19,22],R],[[20,21],R],[[23],L],[[24,25,26,27,30],F],[[28,29],L],[[31],F],[[32],F],[[33,34,35,36,38],R],[[37],R],[[39,42],R],[[44],'x'],[[43],'x'],[[47,50],'x'],[[48],'x'],[[45],'x'],[[40],'n'],[[41],'z'],[[46,49],'x']];
const STEP=.34,IN=.9,BUILT=IN+ORD.length*STEP+.9;

// حركة العمل: محسوبة مسبقاً بنفس مانع الاصطدام
const A=[250,-150],B=[250,150],V=[80,55,70,130,130,70],yaw=p=>Math.atan2(p[1],p[0]);
const work=(()=>{const k=(p,z,g)=>K.ik(p[0],p[1],z,-90,g),up=HOME.slice();up[5]=72;const w=[[HOME],[up],[k(A,150,72)],[k(A,34,72)],[k(A,34,40),'take'],[k(A,150,40)],[k(B,150,40)],[k(B,34,40)],[k(B,34,72),'drop'],[k(B,150,72)],[[35,95,60,60,20,84]],[[-25,100,75,-40,-30,20]],[HOME]];
 let t=.5;const S=[];for(let i=1;i<w.length;i++){const a=w[i-1][0],b=w[i][0];if(!b||K.walk(a,b).why){return null;}const T=Math.max(.35,...a.map((v,j)=>Math.abs(b[j]-v)/V[j]*1.45));S.push({a,b,t,T,m:w[i][1]});t+=T+(w[i][1]?.15:.05);}
 return{S,end:t+.4,take:S.find(s=>s.m==='take'),drop:S.find(s=>s.m==='drop')};})();
const poseAt=t=>{if(!work)return HOME;let q=HOME;for(const s of work.S){if(t<s.t)break;const u=Math.min(1,(t-s.t)/s.T),e=u*u*u*(10-15*u+6*u*u);q=s.a.map((v,i)=>v+(s.b[i]-v)*e);}return q;};
const palm=q=>{const f=K.fk(q)[5];return mat(f.r,f.p);},inv=m=>mat([m[0],m[1],m[2],m[4],m[5],m[6],m[8],m[9],m[10]],[-(m[0]*m[12]+m[1]*m[13]+m[2]*m[14]),-(m[4]*m[12]+m[5]*m[13]+m[6]*m[14]),-(m[8]*m[12]+m[9]*m[13]+m[10]*m[14])]);
const on=(p,z)=>mat([Math.cos(yaw(p)),-Math.sin(yaw(p)),0,Math.sin(yaw(p)),Math.cos(yaw(p)),0,0,0,1],[p[0],p[1],z]);
const rel=work&&mul(inv(palm(work.take.b)),on(A,20)),put=work&&mul(palm(work.drop.a),rel);
const WORK=work?work.end:3,APART=BUILT+WORK,LOOP=APART+3.4;

// أماكن القطع وهي متفرقة
let P0=null;
function prepare(geo){P0=G.parts(K,HOME);const px=nz([...G.parts(K,HOME)[39][1]].slice(0,3)),pz=nz([...P0[39][1]].slice(8,11)),dir={x:px,n:px.map(v=>-v),z:pz};
 ORD.forEach(([ids,d],g)=>{const c=[0,0,0];ids.forEach(i=>{const b=geo[P0[i][0]].box;at3(P0[i][1],[(b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2]).forEach((v,j)=>c[j]+=v/ids.length);});
  const a=g*2.399,rr=330+190*((g*.618)%1),o={g,c,d:typeof d==='string'?dir[d]:d,s:[60+Math.cos(a)*rr,Math.sin(a)*rr*1.1,70+560*((g*.382+.2)%1)],ax:nz([Math.sin(g*3),Math.cos(g*5),Math.sin(g*7+1)])};ids.forEach(i=>P0[i].o=o);});}
const spin=(x,a)=>{const c=Math.cos(a),s=Math.sin(a),k=1-c,[u,v,w]=x;return mat([c+u*u*k,u*v*k-w*s,u*w*k+v*s,v*u*k+w*s,c+v*v*k,v*w*k-u*s,w*u*k-v*s,w*v*k+u*s,c+w*w*k],[0,0,0]);};
// p1: من مكانها البعيد إلى أمام موضعها، p2: دخولها في موضعها
function loose(p,t,p1,p2,glow){const o=p.o,a=t*.10,sx=o.s[0]*Math.cos(a)-o.s[1]*Math.sin(a),sy=o.s[0]*Math.sin(a)+o.s[1]*Math.cos(a),s=[sx,sy,o.s[2]+9*Math.sin(t*1.2+o.g)],pre=o.c.map((v,i)=>v+o.d[i]*130),pos=[0,1,2].map(i=>p1<1?mix(s[i],pre[i],p1):mix(pre[i],o.c[i],p2));
 return[p[0],mul(mul(move(...pos),spin(o.ax,(1-p1)*(1.1+t*.35+o.g))),mul(move(...o.c.map(v=>-v)),p[1])),p[2],glow];}
function scene(t){
 if(t<BUILT)return P0.map(p=>{const g=p.o.g,t0=IN+g*STEP,p1=seq(t,t0-.75,t0+.3),p2=out((t-t0-.3)/.45),f=Math.exp(-(((t-t0-.62)/.14)**2));return p2>=1&&f<.02?[p[0],p[1],p[2]]:loose(p,t,p1,p2,f);});
 if(t<APART||!work){const q=poseAt(t-BUILT),w=t-BUILT,f=Math.exp(-(((w-.1)/.22)**2))*.5,S=G.parts(K,q).map(p=>[p[0],p[1],p[2],f]);
  if(work){const k=seq(w,0,.5)*(1-seq(w,WORK-.5,WORK)),m=w<work.take.t+work.take.T?on(A,20):w<work.drop.t?mul(palm(q),rel):put;if(k>.01)S.push(['cube',mul(m,size(40*k,40*k,40*k)),[.05,.72,.85],.25]);}return S;}
 const u=t-APART;return P0.map(p=>{const g=ORD.length-1-p.o.g,t0=.1+g*.07,p2=1-seq(u,t0,t0+.35),p1=1-seq(u,t0+.25,t0+1.35);return loose(p,t-LOOP,p1,p2,0);});}

let t=0,last=0,raf=0,vis=true,ready=false,stop=calm,dpr=1.75,slow=0,T0=0;
function draw(){const w=cv.clientWidth,h=cv.clientHeight,wide=w>900,rtl=document.documentElement.dir!=='ltr',e=t<BUILT?1-seq(t,BUILT*.25,BUILT):t>APART?seq(t,APART,LOOP):0;
 // على الشاشة العريضة تقف الذراع في جهة، والكلام في الجهة الأخرى. وعلى الجوال تقف فوق الكلام
 E.draw(scene(t),{az:-.85+.5*Math.sin(T0*.11),el:.24+.07*Math.sin(T0*.17),r:(wide?1330:1400*Math.max(1,.62*h/w))*(1+.16*e),c:[60,0,235]},{dark:true,dpr,sx:wide?(rtl?-.42:.42):0,sy:wide?-.02:.44});}
function loop(n){raf=0;const dt=Math.min(.05,(n-last)/1000||0);last=n;if(!stop){t+=dt;T0+=dt;if(t>=LOOP)t-=LOOP;
  // جهاز بطيء: نقلل الدقة
  if(dt>.03){if(++slow>40&&dpr>.8){dpr=Math.max(.8,dpr-.4);slow=0;}}else if(slow>0)slow-=.5;}
 draw();if(vis&&!stop)raf=requestAnimationFrame(loop);}
const wake=()=>{if(ready&&vis&&!raf){last=performance.now();raf=requestAnimationFrame(loop);}};
const label=()=>{const en=document.documentElement.lang==='en',s=stop?(en?'Play the animation':'شغّل الحركة'):(en?'Pause the animation':'أوقف الحركة');btn.setAttribute('aria-label',s);btn.title=s;btn.classList.toggle('off',stop);};
btn.addEventListener('click',()=>{stop=!stop;label();wake();});
new MutationObserver(()=>{label();wake();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
new ResizeObserver(wake).observe(cv);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake();}).observe(hero);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;hero.classList.add('still');});
E.load(cv.dataset.model).then(g=>{prepare(g);if(calm)t=BUILT+.01;ready=true;btn.hidden=false;label();hero.classList.add('live');wake();}).catch(()=>hero.classList.add('still'));
window.ALK_HERO={get t(){return t;},set t(v){t=v;stop=true;label();draw();},BUILT,APART,LOOP,work:!!work,get dpr(){return dpr;},scene,get ready(){return ready;}};
})();

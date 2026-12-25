// عارض الذراع: WebGL2 بلا مكتبات. يُحمّل عند الاقتراب من القسم فقط
(function(){'use strict';
const box=document.getElementById('tryBox');if(!box)return;
const cv=document.getElementById('tryCv'),msg=document.getElementById('tryMsg'),en=()=>document.documentElement.lang==='en';
const TX={load:['جارٍ تحميل الذراع…','Loading the arm…'],hint:['اسحب المشهد لتدويره','Drag the scene to turn it'],t:['توقفت: كانت ستلمس الطاولة','Stopped: it would touch the table'],b:['توقفت: كانت ستصطدم بجسمها','Stopped: it would hit its own body'],gl:['متصفحك لا يدعم العرض ثلاثي الأبعاد. شاهد اللقطات في الأسفل.','Your browser cannot show 3D. See the clips below.'],net:['تعذّر تحميل الذراع. أعد تحميل الصفحة.','The arm could not be loaded. Reload the page.'],pick:['تلتقط المكعب وتنقله','Picking up the cube and moving it']};
let cur='load';const say=k=>{cur=k;msg.textContent=TX[k][en()?1:0];msg.classList.toggle('stop',k==='t'||k==='b');};
new MutationObserver(()=>say(cur)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});say('load');
const M=window.ALK_MODEL,K=window.ALK_KIN(M),sl=[...document.querySelectorAll('#tryPanel input[type=range]')],btn=[...document.querySelectorAll('#tryPanel [data-pose]')];
const G=window.ALK_GL,E=G.create(cv),{mul,mat,move,size}=G;
const all=v=>[...sl,...btn].forEach(e=>e.disabled=v);all(true);
if(!E){say('gl');return;}

// ---- الحركة ----
const HOME=[0,125,95,0,-20,60];let pos=HOME.slice(),way=[],seg=null,dirty=true,job=0,ready=false;
const cube={p:[250,-150,20],yaw:0,held:null};
const V=[80,55,70,130,130,70],same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<.02);
const settle=()=>way.length?way[way.length-1]:seg?seg.b:pos;
function go(q){const a=way.length?way[way.length-1]:seg?seg.b:pos;const w=K.walk(a,q);if(!same(a,w.q))way.push(w.q);return w.why;}
function travel(q){const r=K.route(pos,q);if(!r)return go(q);way.push(...r);return 0;}
function direct(q){ // من أدوات التمرير: مسار جديد من المكان الحالي إن كان آمناً
 const w=K.walk(pos,q);if(!w.why){way=[];seg=null;aim(w.q,true);return 0;}return go(q);}
function aim(b,fast){const a=pos.slice();let T=.001;for(let i=0;i<6;i++)T=Math.max(T,Math.abs(b[i]-a[i])/V[i]*(fast?1:1.5));seg={a,b,T,t:0,fast};}
function step(dt){if(!seg&&way.length)aim(way.shift(),false);if(!seg)return false;seg.t=Math.min(seg.T,seg.t+dt);const u=seg.t/seg.T,s=seg.fast?u:u*u*u*(10-15*u+6*u*u);pos=seg.a.map((v,i)=>v+(seg.b[i]-v)*s);if(u>=1){pos=seg.b.slice();seg=null;}return true;}
const NAMES=['base','shoulder','elbow','roll','tilt','grip'];
function show(q,skip){sl.forEach((e,i)=>{if(e!==skip)e.value=q[i];const o=document.getElementById('v_'+NAMES[i]);o.textContent=Math.round(q[i])+(i<5?'°':' mm');});}
const wait=id=>new Promise(r=>{const f=()=>{if(job!==id)return r(false);if(!seg&&!way.length)return r(true);requestAnimationFrame(f);};f();});
function drop(){if(cube.held){const w=mul(palm(),cube.held);cube.held=null;cube.p=[w[12],w[13],20];cube.yaw=Math.atan2(w[1],w[0]);}}
const palm=()=>{const f=K.fk(pos)[5];return mat(f.r,f.p);};
const inv=m=>{const r=[m[0],m[1],m[2],m[4],m[5],m[6],m[8],m[9],m[10]];return mat(r,[-(m[0]*m[12]+m[1]*m[13]+m[2]*m[14]),-(m[4]*m[12]+m[5]*m[13]+m[6]*m[14]),-(m[8]*m[12]+m[9]*m[13]+m[10]*m[14])]);};
const cubeM=()=>cube.held?mul(palm(),cube.held):mul(move(...cube.p),mat([Math.cos(cube.yaw),-Math.sin(cube.yaw),0,Math.sin(cube.yaw),Math.cos(cube.yaw),0,0,0,1],[0,0,0]));
const A=[250,-150],B=[250,150];
async function pick(){const id=++job;way=[];seg=null;drop();cube.p=[...A,20];cube.yaw=Math.atan2(A[1],A[0]);say('pick');
 const at=(p,z,g)=>K.ik(p[0],p[1],z,-90,g),run=async q=>{if(go(q)){return false;}return wait(id);};
 // الارتفاع قبل المسك وبعده 150 مم حتى يمر المكعب فوق الطاولة
 const S=[at(A,150,72),at(A,34,72),at(A,34,40)],E=[at(A,150,40),at(B,150,40),at(B,34,40)],F=[at(B,34,72),at(B,150,72),HOME];
 const up=HOME.slice();up[5]=72;
 if(travel(up)||!await wait(id))return done(id);for(const q of S)if(!await run(q))return done(id);
 cube.held=mul(inv(palm()),cubeM());for(const q of E)if(!await run(q))return done(id);
 drop();dirty=true;for(const q of F)if(!await run(q))return done(id);done(id);}
const done=id=>{if(job===id){show(pos);say('hint');}};
btn.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.pose==='pick'){pick();return;}job++;way=[];seg=null;drop();if(b.dataset.pose==='home'){cube.p=[...A,20];cube.yaw=Math.atan2(A[1],A[0]);}
 const w=travel(b.dataset.pose==='home'?HOME:JSON.parse(b.dataset.pose));say(w===1?'t':w===2?'b':'hint');show(settle());}));
sl.forEach((e,i)=>e.addEventListener('input',()=>{if(job>0&&cube.held)drop();job++;const q=settle().slice();q[i]=+e.value;const w=direct(q);say(w===1?'t':w===2?'b':'hint');show(settle(),e);}));
sl.forEach(e=>e.addEventListener('change',()=>show(settle())));

// ---- الكاميرا ----
const cam={az:-.75,el:.32,r:1150};let drag=null;
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag)return;cam.az-=(e.clientX-drag[0])*.008;cam.el=Math.min(1.3,Math.max(.05,cam.el+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];dirty=true;});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(!d)return;e.preventDefault();cam.az+=d[0];cam.el=Math.min(1.3,Math.max(.05,cam.el+d[1]));dirty=true;});
function draw(){const asp=cv.clientWidth/(cv.clientHeight||1);E.draw([...G.parts(K,pos),['cube',mul(cubeM(),size(40,40,40)),[.85,.16,.14]]],{az:cam.az,el:cam.el,r:cam.r*Math.max(1,.95/asp),c:[95,0,215]});}
let vis=false,last=0,raf=0;
function loop(t){raf=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;if(step(dt)){dirty=true;if(seg&&!seg.fast)show(pos);else if(!seg)show(settle());}if(dirty){dirty=false;draw();}if(vis)raf=requestAnimationFrame(loop);}
const wake=()=>{if(vis&&ready&&!raf){last=performance.now();dirty=true;raf=requestAnimationFrame(loop);}};
new ResizeObserver(()=>{dirty=true;}).observe(cv);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;all(true);say('net');});
async function load(){try{await E.load(box.dataset.model);
  cube.yaw=Math.atan2(A[1],A[0]);ready=true;all(false);show(pos);say('hint');wake();}catch(e){say('net');}}
let started=false;
new IntersectionObserver(e=>{if(e[0].isIntersecting&&!started){started=true;load();}},{rootMargin:'600px'}).observe(box);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake();}).observe(box);
window.ALK_TEST={get pos(){return pos;},get busy(){return !!(seg||way.length);},K,cube,get ready(){return ready;}};
})();

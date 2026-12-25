// حركة الذراع ومنع الاصطدام: نقل حرفي من xl_core.h (برنامج الذراع)، بلا WebAssembly
(function(root){'use strict';
const LO=[-170,0,-125,-170,-95,0],HI=[170,180,125,170,95,84],GAP=4,D=Math.PI/180;
function make(m){
 const link=(a,f,deg)=>{const c=Math.cos(deg*D),s=Math.sin(deg*D),b=new Array(9),r=new Array(9),A=a.r;
  for(let i=0;i<3;i++){b[i*3]=f[i*3]*c+f[i*3+1]*s;b[i*3+1]=f[i*3+1]*c-f[i*3]*s;b[i*3+2]=f[i*3+2];}
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i*3+j]=A[i*3]*b[j]+A[i*3+1]*b[3+j]+A[i*3+2]*b[6+j];
  return{r,p:at(a,f[9],f[10],f[11])};};
 const at=(f,x,y,z)=>{const r=f.r,p=f.p;return[r[0]*x+r[1]*y+r[2]*z+p[0],r[3]*x+r[4]*y+r[5]*z+p[1],r[6]*x+r[7]*y+r[8]*z+p[2]];};
 const to=(f,q)=>{const r=f.r,x=q[0]-f.p[0],y=q[1]-f.p[1],z=q[2]-f.p[2];return[r[0]*x+r[3]*y+r[6]*z,r[1]*x+r[4]*y+r[7]*z,r[2]*x+r[5]*y+r[8]*z];};
 const W={r:[1,0,0,0,1,0,0,0,1],p:[0,0,0]};
 const fk=q=>{const o=[];let a=W;for(let i=0;i<6;i++){a=link(a,m.fr[i],i<5?q[i]:0);o.push(a);}return o;};
 const {abs,max,min,sqrt}=Math;
 const outside=(a,b,c)=>{const x=max(a,0),y=max(b,0),z=max(c,0),d=sqrt(x*x+y*y+z*z);return d>0?d:max(a,b,c);};
 const box=(p,a,b,c,d,e,f)=>outside(abs(p[0]-(a+b)/2)-(b-a)/2,abs(p[1]-(c+d)/2)-(d-c)/2,abs(p[2]-(e+f)/2)-(f-e)/2);
 const cyl=(u,v,w,r,a,b)=>outside(sqrt(u*u+v*v)-r,abs(w-(a+b)/2)-(b-a)/2,-1e9);
 const dBase=p=>min(cyl(p[0],p[1],p[2],99,0,7),cyl(p[0],p[1],p[2],88,0,45),cyl(p[0],p[1],p[2],80,0,75),cyl(p[0],p[1],p[2],71,0,102),cyl(p[0],p[1],p[2],98,71,109));
 const dTur=p=>min(box(p,-63,63,-44,44,46,63),box(p,-63,63,-28,22,46,108),cyl(p[0],p[2]-114,p[1],56,-28,17),cyl(p[0],p[2]-114,p[1],30,17,84.5),box(p,-62,62,-96,-44,46,78));
 const dUp=p=>{const x=p[0]-180;return min(cyl(p[0],p[1],p[2],36,46,72),cyl(p[0],p[1],p[2],58,71,86),box(p,0,122,-36,36,46,72),cyl(x,p[1],p[2],65,46,72),cyl(x,p[1],p[2],56,52,91),cyl(x,p[1],p[2],30,89,146.5));};
 const TIP=[[162,0,14.5],[162,0,-14.5],[162,15.5,14.5],[162,15.5,-14.5],[122,21,14.5],[122,21,-14.5],[102,30.5,-14.5],[100,30.5,40.5],[100,0,40.5],[92,30.5,-14.5],[92,30.5,44.5],[83,-54,18.5],[92,-54,18.5],[83,-54,-14.5],[92,-54,-14.5]];
 function clearance(q){const [b1,b2,b3,b4,,palm]=fk(q),g=q[5]/2;let d=1e9,why=0;const low=(v,w)=>{if(v<d){d=v;why=w;}};
  const ball=(f,x,y,z,r,up,tab)=>{const p=at(f,x,y,z);if(tab)low(p[2]-r,1);if(p[2]-r<110)low(dBase(p)-r-GAP,2);const far=r+GAP+10;
   if(p[0]*p[0]+p[1]*p[1]<(100+far)**2&&p[2]<230+far)low(dTur(to(b1,p))-r-GAP,2);
   if(up){const u=to(b2,p);if(u[0]>-40-far&&u[0]<248+far&&abs(u[1])<68+far&&u[2]>44-far&&u[2]<141+far)low(dUp(u)-r-GAP,2);}};
  for(const b of m.fore)ball(b3,b[0],b[1],b[2],b[3],false,true);
  for(const b of m.wrist)ball(b4,b[0],b[1],b[2],b[3],true,true);
  for(const b of m.palm)ball(palm,b[0],b[1],b[2],b[3],true,true);
  for(const s of[1,-1]){for(const b of m.jaw)ball(palm,b[0],b[1]*s+g*s,b[2],b[3],true,false);for(const p of TIP)low(at(palm,p[0],(p[1]+g)*s,p[2])[2]-1.5,1);}
  return{d,why};}
 // يمشي نحو الهدف بخطوات 1.5 درجة، ويرجع آخر وضعية آمنة وسبب التوقف (0 = وصل)
 function walk(from,to){let big=0;for(let i=0;i<5;i++)big=max(big,abs(to[i]-from[i]));const n=Math.floor(max(big,abs(to[5]-from[5])/2)/1.5)+1;let last=from.slice();
  for(let k=1;k<=n;k++){const q=from.map((v,i)=>v+(to[i]-v)*k/n),c=clearance(q);if(c.d<0)return{q:last,why:c.why};last=q;}return{q:last,why:0};}
 // طريق آمن بين وضعيتين: مباشر، أو برفع الذراع أولاً ثم النزول. null إذا لم يوجد
 function route(a,b){if(!walk(a,b).why)return[b];const lift=[];
  for(const [s,e,t] of[[90,0,0],[90,60,0],[125,95,-20],[70,0,0],[110,0,0],[90,-60,0]])for(const order of[0,1,2,3]){const u=[a[0],s,e,a[3],t,a[5]],one=a.slice();if(order===1)one[1]=s;if(order===2)one[2]=e;if(order===3)one[4]=t;lift.push(order?[one,u]:[u]);}
  for(const l of lift){const u=l[l.length-1],c=[b[0],u[1],u[2],b[3],u[4],b[5]],p=[...l,c,b];let x=a,ok=true;for(const q of p){if(walk(x,q).why){ok=false;break;}x=q;}if(ok)return p;}return null;}
 function ik(x,y,z,pitch,grip){const a=pitch*D,r=Math.hypot(x,y),wx=r-135*Math.cos(a),wz=z-170-135*Math.sin(a),c=(wx*wx+wz*wz-180*180-164*164)/(2*180*164);if(c>1||c<-1)return null;
  const e=Math.acos(c),s=Math.atan2(wz,wx)+Math.atan2(164*Math.sin(e),180+164*Math.cos(e)),q=[Math.atan2(y,x)/D,s/D,e/D,0,0,grip];q[4]=pitch-q[1]+q[2];
  for(let i=0;i<5;i++)if(q[i]<LO[i]||q[i]>HI[i])return null;return q;}
 return{fk,at,clearance,walk,route,ik,LO,HI};}
if(typeof module!=='undefined')module.exports=make;else root.ALK_KIN=make;
})(typeof self!=='undefined'?self:this);

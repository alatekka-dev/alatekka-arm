// محرك الرسم: WebGL2 بلا مكتبات. تستعمله خلفية الصفحة وقسم "حرّك الذراع"
(function(root){'use strict';
// مصفوفات (أعمدة)
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;};
const mat=(r,p)=>new Float32Array([r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,p[0],p[1],p[2],1]);
const I=[1,0,0,0,1,0,0,0,1],move=(x,y,z)=>mat(I,[x,y,z]),size=(x,y,z)=>mat([x,0,0,0,y,0,0,0,z],[0,0,0]);
const nz=v=>{const l=Math.hypot(...v);return v.map(q=>q/l);},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

// عموديات ناعمة على الأسطح المنحنية، وحادة على الحواف
function mesh(v,ix){const nt=ix.length/3,fn=new Float32Array(nt*3),ln=new Float32Array(nt),adj=Array.from({length:v.length/3},()=>[]);
 for(let i=0;i<nt;i++){const[a,b,c]=[0,1,2].map(k=>ix[i*3+k]*3),u=[0,1,2].map(k=>v[b+k]-v[a+k]),w=[0,1,2].map(k=>v[c+k]-v[a+k]),n=cr(u,w);fn.set(n,i*3);ln[i]=Math.hypot(...n)||1e-9;for(let k=0;k<3;k++)adj[ix[i*3+k]].push(i);}
 const d=new Float32Array(nt*18);for(let i=0;i<nt;i++)for(let k=0;k<3;k++){const q=ix[i*3+k];let x=0,y=0,z=0;for(const f of adj[q])if((fn[i*3]*fn[f*3]+fn[i*3+1]*fn[f*3+1]+fn[i*3+2]*fn[f*3+2])>.87*ln[i]*ln[f]){x+=fn[f*3];y+=fn[f*3+1];z+=fn[f*3+2];}const l=Math.hypot(x,y,z)||1,o=(i*3+k)*6;d[o]=v[q*3];d[o+1]=v[q*3+1];d[o+2]=v[q*3+2];d[o+3]=x/l;d[o+4]=y/l;d[o+5]=z/l;}return d;}

const M=root.ALK_MODEL,CG=mesh([-.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,.5,-.5,.5,.5],[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,2,3,7,2,7,6,1,2,6,1,6,5,3,0,4,3,4,7]);
const FG=new Float32Array([-1600,-1600,0,0,0,1,1600,-1600,0,0,0,1,1600,1600,0,0,0,1,-1600,-1600,0,0,0,1,1600,1600,0,0,0,1,-1600,1600,0,0,0,1]);
// الأشكال تُحمّل مرة واحدة للصفحة كلها
let geo=null;const load=url=>geo||(geo=(async()=>{const r=await fetch(url);if(!r.ok)throw Error(r.status);const b=await r.arrayBuffer(),G={};
 for(const[n,o,nv,ni]of M.mesh){const q=new Int16Array(b.slice(o,o+nv*6)),v=Float32Array.from(q,a=>a*M.scale),B=[1e9,1e9,1e9,-1e9,-1e9,-1e9];v.forEach((a,i)=>{B[i%3]=Math.min(B[i%3],a);B[i%3+3]=Math.max(B[i%3+3],a);});G[n]={d:mesh(v,new Uint16Array(b.slice(o+nv*6,o+nv*6+ni*2))),box:B};await new Promise(r=>setTimeout(r));}return G;})().catch(e=>{geo=null;throw e;}));
const LOCAL=M.parts.map(p=>{const m=mat(p[3],p[4]);return p[1]?mul(m,size(1,-1,1)):m;});
function create(cv){
 const gl=cv.getContext('webgl2',{antialias:true,stencil:true,alpha:true,premultipliedAlpha:true});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp int;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o);}gl.linkProgram(p);const u={};for(const n of['V','W','C','eye','mode','dec','dt','glow','dark'])u[n]=gl.getUniformLocation(p,n);u.p=p;return u;};
 const P=prog('layout(location=0) in vec3 p;layout(location=1) in vec3 n;uniform mat4 V,W;out vec3 N,Q,lp,ln;void main(){vec4 w=W*vec4(p,1.);Q=w.xyz;N=mat3(W)*n;lp=p;ln=n;gl_Position=V*w;}',
`in vec3 N,Q,lp,ln;uniform vec4 C;uniform vec3 eye;uniform int mode;uniform float glow,dark;out vec4 o;
${root.ALK_DECAL.glsl()}
void main(){if(mode==2){o=vec4(0.,0.,0.,C.a);return;}
if(mode==1){vec2 g=abs(fract(Q.xy/100.-.5)-.5)/fwidth(Q.xy/100.);float l=1.-min(min(g.x,g.y),1.),d=length(Q.xy-vec2(120.,0.)),f=1.-smoothstep(250.,mix(820.,1500.,dark),d);float a=(.30*l+.10)*f;o=vec4(vec3(.05,.62,.74)*a,a);return;}
vec3 n=normalize(N),v=normalize(eye-Q);if(dot(n,v)<0.)n=-n;vec3 a=normalize(vec3(.45,.5,1.)),b=normalize(vec3(-.8,-.5,.25)),q=normalize(vec3(.2,-1.,.35));
vec3 base=C.rgb;if(dec>0){vec4 k=decal(lp,normalize(ln));base=mix(base,k.rgb,k.a);}
float d=max(dot(n,a),0.),e=max(dot(n,b),0.),h=max(dot(n,q),0.),s=pow(max(dot(n,normalize(a+v)),0.),38.),r=pow(1.-max(dot(n,v),0.),3.);
vec3 c=base*(.34+.62*d+.12*n.z+.22*h)+base*vec3(.25,.75,.95)*e*.5+vec3(.16)*s+vec3(.02,.16,.2)*r*(1.+1.2*dark)+vec3(.02,.55,.7)*glow*(.35+r);o=vec4(c,1.);}`);
 const vao=d=>{const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);for(const i of[0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);}return{a,n:d.length/6};};
 const ME={},cube=vao(CG),floor=vao(FG);root.ALK_DECAL.texture(gl,0);
 // items: [اسم القطعة أو cube، مصفوفة، لون، توهج]. sx: إزاحة المشهد أفقياً، sy: رأسياً (من -1 إلى 1)
 function draw(items,cam,o={}){const k=Math.min(o.dpr||2,devicePixelRatio||1),w=Math.round(cv.clientWidth*k),h=Math.round(cv.clientHeight*k);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  const asp=w/h,r=cam.r,c=cam.c,eye=[c[0]+r*Math.cos(cam.el)*Math.cos(cam.az),c[1]+r*Math.cos(cam.el)*Math.sin(cam.az),c[2]+r*Math.sin(cam.el)];
  const z=nz(eye.map((v,i)=>v-c[i])),x=nz(cr([0,0,1],z)),y=cr(z,x),t=1/Math.tan(.33),n=40,f=7000,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const pr=new Float32Array([t/asp,0,0,0,0,t,0,0,-(o.sx||0),-(o.sy||0),(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]),vw=new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]),VP=mul(pr,vw);
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.useProgram(P.p);gl.uniformMatrix4fv(P.V,false,VP);gl.uniform3f(P.eye,...eye);gl.uniform1i(P.dt,0);gl.uniform1f(P.dark,o.dark?1:0);
  const d=(m,W,c,mode,dec,gw)=>{gl.uniformMatrix4fv(P.W,false,W);gl.uniform4f(P.C,...c);gl.uniform1i(P.mode,mode);gl.uniform1i(P.dec,dec||0);gl.uniform1f(P.glow,gw||0);gl.bindVertexArray(m.a);gl.drawArrays(gl.TRIANGLES,0,m.n);};
  const S=items.map(([n,W,c,g])=>[n==='cube'?cube:ME[n],W,[...c,1],0,root.ALK_DECAL.kind[n],g]);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);d(floor,move(0,0,-.5),[0,0,0,1],1);
  const sh=new Float32Array([1,0,0,0,0,1,0,0,-.45,-.5,0,0,0,0,0,1]);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);for(const s of S)d(s[0],mul(sh,s[1]),[0,0,0,.42],2);
  gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);for(const s of S)d(...s);}
 return{draw,async load(url){const G=await load(url);for(const n in G)ME[n]=vao(G[n].d);return G;}};}
// مصفوفات كل قطع الذراع في وضعية معينة
function links(K,q){const F=K.fk(q),pl=mat(F[5].r,F[5].p);return[...F.map(l=>mat(l.r,l.p)),mul(pl,move(0,q[5]/2,0)),mul(pl,move(0,-q[5]/2,0))];}
const parts=(K,q)=>{const L=links(K,q);return M.parts.map((p,i)=>[p[0],p[2]<0?LOCAL[i]:mul(L[p[2]],LOCAL[i]),p[5]]);};
root.ALK_GL={create,parts,mul,mat,move,size,nz,cr};
})(window);

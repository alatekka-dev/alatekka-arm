// شعار على تكّة واسم ALATEKKA ARM على جسم الذراع. تستعمله الصفحة ومولّد الفيديو
(function(root){'use strict';
const S=12,BW=167,BH=40,PW=68,PH=80; // مليمترات: شريط القاعدة، ولوحة الذراع
function canvas(){const c=document.createElement('canvas');c.width=2048;c.height=1536;const g=c.getContext('2d');
 const logo=(x,y,w,badge,a,dim,dot)=>{g.save();g.translate(x-w/2,y-w/2);g.scale(w/100,w/100);if(badge){g.fillStyle='#0a0d14';g.beginPath();g.roundRect(0,0,100,100,26);g.fill();}g.lineCap='round';g.lineJoin='round';
  for(let d=135;d<=405;d+=15){const r=d*Math.PI/180;g.strokeStyle=d<=315?a:dim;g.lineWidth=badge?2.6:3.4;g.beginPath();g.moveTo(50+40*Math.cos(r),50+40*Math.sin(r));g.lineTo(50+45*Math.cos(r),50+45*Math.sin(r));g.stroke();}
  g.strokeStyle=a;g.lineWidth=9;g.beginPath();g.moveTo(33,50);g.lineTo(48,64);g.lineTo(73.71,33.36);g.stroke();g.fillStyle=dot;for(const q of[40,54]){g.beginPath();g.arc(q,36,5.6,0,7);g.fill();}g.restore();};
 const text=(s,x,y,w,h,col)=>{g.save();g.font='900 200px Arial,"Helvetica Neue",Roboto,sans-serif';const m=g.measureText(s),mh=m.actualBoundingBoxAscent;g.translate(x,y);g.scale(w/m.width,h/mh);g.fillStyle=col;g.textBaseline='alphabetic';g.fillText(s,0,0);g.restore();};
 // الشريط: الشعار ثم الاسم. المقاس بالمليمتر × S
 logo(42*S,BH/2*S,39*S,false,'#00e5ff','#5a6d8c','#ffffff');text('ALATEKKA',65*S,(BH/2+1)*S,82*S,12.5*S,'#ffffff');text('ARM',65*S,(BH/2+13)*S,33*S,9*S,'#00e5ff');
 const T=(BH+2)*S;logo(PW/2*S,T+26*S,44*S,true,'#00e5ff','#3a4a66','#e8eef8');text('ALATEKKA ARM',3*S,T+62*S,62*S,7.6*S,'#0a0d14');
 return c;}
const glsl=`uniform int dec;uniform sampler2D dt;
vec4 dget(vec2 mm,vec2 sz,float top,vec2 dx,vec2 dy){if(mm.x<0.||mm.y<0.||mm.x>sz.x||mm.y>sz.y)return vec4(0.);vec2 k=vec2(${S}./2048.,${S}./1536.);vec4 c=textureGrad(dt,vec2(mm.x,mm.y+top)*k,dx*k,dy*k);return vec4(c.rgb/max(c.a,.001),c.a);}
vec4 decal(vec3 l,vec3 n){vec3 ax=dFdx(l),ay=dFdy(l);vec3 ink=vec3(.04,.05,.08);
if(dec==1){float r=length(l.xy),w=${BW}.;if(r<66.||l.z<20.||l.z>66.||dot(n.xy,l.xy)<.6*r)return vec4(0.);
 float a=atan(l.y,l.x)+.75,seg=2.0944,u=mod(a+seg*.5,seg)/seg*w;vec2 t=vec2(-l.y,l.x)/(r*r)/seg*w;return dget(vec2(u,63.-l.z),vec2(w,${BH}.),0.,vec2(dot(t,ax.xy),-ax.z),vec2(dot(t,ay.xy),-ay.z));}
if(dec==2){if(n.z<-.9&&l.z<.3)return dget(vec2(l.y+${PW/2}.,130.-l.x),vec2(${PW}.,${PH}.),${BH+2}.,vec2(ax.y,-ax.x),vec2(ay.y,-ay.x));
 float s=sign(l.y);vec2 e=normalize(vec2(-2.,122.));vec2 q=vec2(l.x-61.,l.y*s-33.);float d=dot(q,e);if(abs(n.y)>.9&&l.x>4.&&l.x<120.&&d<-.45&&d>-1.2&&l.z>8.&&l.z<25.)return vec4(ink,1.);return vec4(0.);}
if(dec==3){float d=63.-abs(l.x);if(abs(n.x)>.9&&d>.4&&d<1.2&&length(l.yz-vec2(-7.,24.))<16.)return vec4(ink,1.);return vec4(0.);}
if(dec==4){if(n.z>.9&&l.z<LIDZ-.3&&l.z>LIDZ-1.2)return vec4(ink,1.);return vec4(0.);}
return vec4(0.);}
`;
const kind={base_shell:1,upper_arm:2,turret:3,box_lid:4};
function texture(gl,unit){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,canvas());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.activeTexture(gl.TEXTURE0);return t;}
root.ALK_DECAL={glsl:lid=>glsl.replace(/LIDZ/g,(lid||2.4).toFixed(3)),kind,texture};
})(window);

// معاينة محلية بنفس قيود الأمان في الموقع. ملفات الموقع العامة (الخط والتنسيق) تُقرأ من alatekka.com
const http=require('http'),fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),PORT=8794;
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.bin':'application/octet-stream','.mp4':'video/mp4','.jpg':'image/jpeg'};
const CSP="default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
http.createServer(async(q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/alatekka-arm';if(u==='/alatekka-arm'||u==='/en/alatekka-arm')u='/alatekka-arm.html';
 {const m=/^\/media\/arm-([a-z]+)\.mp4$/.exec(u);if(m)u='/alatekka-arm/'+m[1]+'.mp4';}
 const f=path.join(ROOT,path.normalize(u));r.setHeader('content-security-policy',CSP);r.setHeader('cache-control','no-store');
 if(f.startsWith(ROOT+path.sep)&&/^[\\/]alatekka-arm/.test(path.normalize(u))&&fs.existsSync(f)&&fs.statSync(f).isFile()){const n=fs.statSync(f).size,m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');r.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');r.setHeader('accept-ranges','bytes');
  const a=m?+m[1]:0,b=m&&m[2]?Math.min(+m[2],n-1):n-1;if(m){r.statusCode=206;r.setHeader('content-range',`bytes ${a}-${b}/${n}`);}r.setHeader('content-length',b-a+1);return fs.createReadStream(f,{start:a,end:b}).pipe(r);}
 if(q.method==='GET'&&/^\/(css|fonts|js|img|data|logo\.js)/.test(u)){try{const x=await fetch('https://alatekka.com'+u);r.statusCode=x.status;r.setHeader('content-type',x.headers.get('content-type')||'');return r.end(Buffer.from(await x.arrayBuffer()));}catch(e){}}
 r.statusCode=404;r.end();}).listen(PORT,'127.0.0.1',()=>{console.log('http://127.0.0.1:'+PORT);if(process.argv.includes('--open'))require('child_process').spawn('cmd',['/c','start','','http://127.0.0.1:'+PORT],{stdio:'ignore'});});

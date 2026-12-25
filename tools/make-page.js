const fs=require('fs'),path=require('path');const e=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const t=(ar,en,tag='span',at='')=>`<${tag}${at?' '+at:''} data-en="${e(en)}">${ar}</${tag}>`;
const D='alatekka-arm/',V='4';
const clip=(f,ar,en,ar2,en2,cls='')=>`<figure class="clip ${cls}"><video src="/media/arm-${f}.mp4?v=${V}" poster="${D}${f}.jpg?v=${V}" muted loop playsinline preload="none" width="1280" height="720" aria-label="${ar}"></video><figcaption>${t(ar,en,'b')}${t(ar2,en2)}</figcaption></figure>`;
const row=(a,ae,b,be)=>`<tr>${t(a,ae,'th','scope="row"')}${t(b,be,'td')}</tr>`;
const qa=(q,qe,a,ae)=>`<details>${t(q,qe,'summary')}${t(a,ae,'p')}</details>`;
const sl=(id,ar,en,lo,hi,v)=>`<label for="s_${id}">${t(ar,en)}<output id="v_${id}" class="num"></output><input id="s_${id}" type="range" min="${lo}" max="${hi}" value="${v}" step="1" dir="ltr"></label>`;
const title='ALATEKKA ARM: ذراع روبوت ترى وتمسك | على تكّة',ten='ALATEKKA ARM: a robot arm that sees and grips | Alatekka';
const desc='تصميم ومحاكاة ذراع روبوت بخمسة محاور تُطبع ثلاثياً. حرّكها بنفسك من المتصفح، وشاهد كيف تُجمّع وتلتقط الأشياء.',den='Design and simulation of a 3D-printable five-axis robot arm. Move it yourself in the browser and watch how it goes together and picks things up.';
const U='https://alatekka.com/alatekka-arm';
const html=`<!doctype html>
<html lang="ar" dir="rtl">
<head><base href="/">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-en="${e(ten)}">${title}</title>
<meta name="description" content="${e(desc)}" data-en="${e(den)}">
<link rel="canonical" href="https://alatekka.com/alatekka-arm">
<link rel="alternate" hreflang="ar" href="https://alatekka.com/alatekka-arm">
<link rel="alternate" hreflang="en" href="https://alatekka.com/en/alatekka-arm">
<link rel="alternate" hreflang="x-default" href="https://alatekka.com/alatekka-arm">
<meta property="og:type" content="website">
<meta property="og:site_name" content="على تكّة — Alatekka">
<meta property="og:locale" content="ar_SA" data-en="en_US">
<meta property="og:url" content="https://alatekka.com/alatekka-arm" data-en="https://alatekka.com/en/alatekka-arm">
<meta property="og:title" content="${e(title)}" data-en="${e(ten)}">
<meta property="og:description" content="${e(desc)}" data-en="${e(den)}">
<meta property="og:image" content="https://alatekka.com/${D}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(title)}" data-en="${e(ten)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":U+"#webpage",url:U,name:title,description:desc,inLanguage:"ar",isPartOf:{"@id":"https://alatekka.com/#website"},primaryImageOfPage:{"@type":"ImageObject",url:"https://alatekka.com/"+D+"og.jpg",width:1200,height:630},breadcrumb:{"@id":U+"#breadcrumb"}},{"@type":"BreadcrumbList","@id":U+"#breadcrumb",itemListElement:[["على تكّة","https://alatekka.com/"],["المشاريع","https://alatekka.com/projects"],["ALATEKKA ARM",U]].map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))}]})}</script>
<link rel="icon" href="img/logo.svg" type="image/svg+xml">
<meta name="theme-color" content="#0a0d14">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="css/base.css?v=2026112902">
<style>
  [hidden] { display:none !important; }
  .x-hero { position:relative; overflow:hidden; min-height:min(calc(100svh - 70px),860px); display:flex; border-bottom:1px solid var(--line); background:radial-gradient(60% 70% at 28% 55%,#10283a 0%,#0b1420 48%,var(--bg) 100%); }
  html[dir=ltr] .x-hero { background:radial-gradient(60% 70% at 72% 55%,#10283a 0%,#0b1420 48%,var(--bg) 100%); }
  .x-hero.still { background:linear-gradient(rgba(10,13,20,.72),rgba(10,13,20,.72)),url(alatekka-arm/og.jpg) center/cover; }
  #heroCv { position:absolute; inset:0; width:100%; height:100%; opacity:0; transition:opacity 1.2s; pointer-events:none; }
  .x-hero.live #heroCv { opacity:1; }
  .x-hero.still #heroCv { display:none; }
  .x-hero::after { content:""; position:absolute; inset:0; pointer-events:none; background:linear-gradient(to left,rgba(10,13,20,.86) 0,rgba(10,13,20,.72) 34%,transparent 56%); }
  html[dir=ltr] .x-hero::after { background:linear-gradient(to right,rgba(10,13,20,.86) 0,rgba(10,13,20,.72) 34%,transparent 56%); }
  .x-in { z-index:1; position:relative; width:100%; display:flex; flex-direction:column; padding-top:26px; padding-bottom:56px; }
  .x-crumb { font-size:13.5px; color:var(--sub); }
  .x-crumb a { color:var(--accent); }
  .x-copy { margin-block:auto; max-width:540px; }
  .x-copy h1 { font-family:Arial,"Helvetica Neue",Roboto,sans-serif; font-weight:900; font-size:clamp(46px,6.6vw,92px); line-height:.95; letter-spacing:-.02em; margin:0 0 20px; }
  .x-copy h1 bdi { display:inline-block; direction:ltr; }
  .x-copy h1 em { font-style:normal; color:var(--accent); display:block; }
  html[dir=rtl] .x-copy h1 bdi { text-align:right; }
  .x-tag { font-size:clamp(20px,2vw,26px); font-weight:700; margin:0 0 10px; }
  .x-lead { color:#b9c6da; font-size:17px; margin:0 0 24px; max-width:52ch; }
  .x-state { color:var(--warn); font-size:14.5px; margin:22px 0 0; }
  .x-cta { display:flex; flex-wrap:wrap; gap:10px; }
  .x-cta .ghost { background:rgba(10,13,20,.6); }
  #heroPause { z-index:1; position:absolute; bottom:18px; inset-inline-end:18px; width:44px; height:44px; border-radius:50%; border:1px solid var(--line); background:rgba(10,13,20,.7); color:var(--text); cursor:pointer; display:grid; place-items:center; }
  #heroPause i { width:12px; height:14px; border-inline:4px solid currentColor; }
  #heroPause.off i { width:0; height:0; border:0; border-block:8px solid transparent; border-left:13px solid currentColor; margin-left:3px; }
  section.x { padding:72px 0; }
  section.x h2 { font-size:clamp(27px,3.6vw,44px); line-height:1.25; margin:0 0 8px; }
  .x-hint { color:var(--sub); margin:0 0 20px; max-width:68ch; }
  #tryBox { display:grid; grid-template-columns:minmax(0,1fr) 320px; border:1px solid var(--line); border-radius:22px; overflow:hidden; background:var(--bg2); }
  #tryView { position:relative; min-height:540px; }
  #tryCv { position:absolute; inset:0; width:100%; height:100%; cursor:grab; touch-action:pan-y; outline-offset:-3px; }
  #tryCv:active { cursor:grabbing; }
  #tryMsg { position:absolute; bottom:12px; inset-inline:14px; margin:0; text-align:center; font-size:14px; color:var(--sub); pointer-events:none; }
  #tryMsg.stop { color:var(--warn); font-weight:700; }
  #tryPanel { padding:18px; border-inline-start:1px solid var(--line); background:var(--card); display:flex; flex-direction:column; gap:14px; }
  .poses { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .poses .btn { justify-content:center; font-family:inherit; font-size:14.5px; padding:11px 10px; color:var(--text); }
  .poses .pri { grid-column:1/-1; color:var(--on-accent); }
  .poses .btn:disabled { opacity:.45; cursor:default; transform:none; }
  #tryPanel label { display:grid; grid-template-columns:1fr auto; font-size:14.5px; }
  #tryPanel output { color:var(--accent); }
  #tryPanel input { grid-column:1/-1; width:100%; height:28px; margin:0; accent-color:var(--accent); }
  .clips { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:22px 16px; }
  .clip { margin:0; grid-column:span 2; }
  .clip.w6 { grid-column:1/-1; }
  .clip.w6 b { font-size:21px; }
  .clip video { width:100%; height:auto; aspect-ratio:16/9; display:block; border-radius:14px; background:var(--bg2); }
  .clip b { display:block; margin-top:10px; font-size:17px; }
  .clip span { color:var(--sub); font-size:14.5px; }
  .two { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:44px; align-items:start; }
  table { width:100%; border-collapse:collapse; font-size:15.5px; }
  th,td { text-align:start; padding:11px 0; border-bottom:1px solid var(--line); vertical-align:top; }
  th { font-weight:400; color:var(--sub); width:44%; padding-inline-end:14px; }
  .lim { margin:0; padding-inline-start:20px; color:var(--sub); }
  .lim li { margin-bottom:9px; }
  .faq details { border-bottom:1px solid var(--line); padding:14px 0; }
  .faq summary { cursor:pointer; font-weight:700; font-size:16.5px; }
  .faq p { color:var(--sub); margin:8px 0 0; max-width:72ch; }
  a:focus-visible,button:focus-visible,summary:focus-visible,#tryCv:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
  @media (max-width:900px) {
    .two { grid-template-columns:minmax(0,1fr); }
    .x-hero,html[dir=ltr] .x-hero { min-height:0; background:radial-gradient(90% 42% at 50% 26%,#10283a 0%,#0b1420 60%,var(--bg) 100%); }
    .x-hero::after,html[dir=ltr] .x-hero::after { background:linear-gradient(transparent min(46svh,410px),rgba(10,13,20,.82) min(58svh,520px)); }
    .x-in { padding-bottom:84px; }
    .x-copy { margin-block:min(48svh,430px) 0; max-width:none; }
    .x-copy h1 { font-size:clamp(44px,13vw,76px); margin-bottom:14px; }
    #tryBox { grid-template-columns:minmax(0,1fr); }
    #tryView { min-height:0; height:min(400px,56vh); }
    #tryPanel { border-inline-start:0; border-top:1px solid var(--line); }
    .clip { grid-column:span 3; }
    footer { padding-bottom:120px; }
  }
  @media (max-width:600px) { .clip { grid-column:1/-1; } section.x { padding:44px 0; } }
</style>
</head>
<body class="t-projects">
<header id="hdr" data-active="projects" data-msg="مرحباً، عندي استفسار عن ALATEKKA ARM" data-msg-en="Hi, I have a question about ALATEKKA ARM"></header>
<main>
<div class="x-hero" id="hero">
  <canvas id="heroCv" aria-hidden="true" data-model="${D}arm.bin?v=${V}"></canvas>
  <div class="wrap x-in">
    <div class="x-crumb"><a href="/projects" data-en="Projects">المشاريع</a> / <span>ALATEKKA ARM</span></div>
    <div class="x-copy">
      <h1><bdi>ALATEKKA <em>ARM</em></bdi></h1>
      ${t('ذراع روبوت ترى الأشياء وتمسكها','A robot arm that sees things and picks them up','p','class="x-tag"')}
      ${t('خمسة محاور وقابض يتكيّف مع شكل ما يمسكه، وكل هيكلها مصمم ليُطبع على طابعة ثلاثية الأبعاد منزلية.','Five axes and a gripper that adapts to what it holds. The whole body is designed for a home 3D printer.','p','class="x-lead"')}
      <div class="x-cta">
        <a class="btn pri" href="/alatekka-arm#try" data-en="Move the arm yourself">حرّك الذراع بنفسك</a>
        <a class="btn ghost" id="yt" href="#" target="_blank" rel="noopener" hidden data-en="Full video on YouTube">الفيديو الكامل على يوتيوب</a>
        <a class="btn ghost" id="gh" href="#" target="_blank" rel="noopener" hidden data-en="The project on GitHub">المشروع على GitHub</a>
      </div>
      ${t('هذا تصميم ومحاكاة على الكمبيوتر. لم تُصنع الذراع في الواقع بعد.','This is a design and a computer simulation. The arm has not been built yet.','p','class="x-state"')}
    </div>
  </div>
  <button type="button" id="heroPause" hidden><i></i></button>
</div>

<section class="x" id="try"><div class="wrap">
  ${t('حرّك الذراع بنفسك','Move the arm yourself','h2')}
  ${t('اسحب أي مفصل. إذا كانت الحركة ستصدم الطاولة أو جسم الذراع فستتوقف قبلها، بنفس الحساب المكتوب في برنامجها.','Drag any joint. If a move would hit the table or the arm itself, it stops first, using the same calculation written in its firmware.','p','class="x-hint"')}
  <div id="tryBox" data-model="${D}arm.bin?v=${V}">
    <div id="tryView"><canvas id="tryCv" tabindex="0" role="img" aria-label="مجسم الذراع ثلاثي الأبعاد. استعمل الأسهم لتدوير المشهد"></canvas><p id="tryMsg" role="status" aria-live="polite"></p></div>
    <div id="tryPanel">
      <div class="poses">
        <button type="button" class="btn pri" data-pose="pick" data-en="Pick up the cube">التقط المكعب وانقله</button>
        <button type="button" class="btn ghost" data-pose="[60,70,40,0,25,84]" data-en="Reach out">مدّ الذراع</button>
        <button type="button" class="btn ghost" data-pose="home" data-en="Start position">وضع البداية</button>
      </div>
      ${sl('base','القاعدة','Base',-170,170,0)}
      ${sl('shoulder','الكتف','Shoulder',0,180,125)}
      ${sl('elbow','الكوع','Elbow',-125,125,95)}
      ${sl('roll','دوران المعصم','Wrist roll',-170,170,0)}
      ${sl('tilt','ميل المعصم','Wrist tilt',-95,95,-20)}
      ${sl('grip','فتحة القابض','Gripper opening',0,84,60)}
    </div>
  </div>
</div></section>

<section class="x" id="build"><div class="wrap">
  ${t('من الطابعة إلى الذراع','From the printer to the arm','h2')}
  ${t('كل مشهد هنا مرسوم من ملفات التصميم نفسها.','Every scene here is drawn from the design files themselves.','p','class="x-hint"')}
  <div class="clips">
    ${clip('build','التجميع','Assembly','من القاعدة إلى القابض، قطعة بعد قطعة.','From the base to the gripper, part by part.','w6')}
    ${clip('print','الطباعة','Printing','13 لوحة طباعة، ونحو 2.4 كجم من PETG.','13 print plates and about 2.4 kg of PETG.')}
    ${clip('gearbox','علبة التروس','The gearbox','تروس سيكلويدية مطبوعة تبطئ المحرك 39 مرة في المفاصل الكبيرة، و19 مرة في المعصم.','Printed cycloidal gears slow the motor 39 times in the big joints and 19 times in the wrist.')}
    ${clip('apart','التفكيك','Taken apart','القطع في أماكنها، من القاعدة إلى الأصابع.','The parts in their places, from base to fingers.')}
  </div>
</div></section>

<section class="x" id="work"><div class="wrap">
  ${t('ترى ثم تمسك','It sees, then it grips','h2')}
  ${t('هاتف فوق الطاولة يحدد مكان الأشياء ويتابع حركة اليد، ثم تأخذ الذراع أوامرها منه.','A phone above the table locates objects and follows your hand, and the arm takes its orders from it.','p','class="x-hint"')}
  <div class="clips">
    ${clip('vision','الكاميرا تتابع اليد','The camera follows your hand','مشهد توضيحي لفكرة العمل.','An illustration of how it works.','w6')}
    ${clip('tower','بناء برج','Building a tower','تلتقط القطع وتضع بعضها فوق بعض.','It picks up the pieces and stacks them.')}
    ${clip('grip','القابض','The gripper','وسادتان لينتان، وفتحة تصل إلى 84 مم.','Two soft pads and an opening of up to 84 mm.')}
    ${clip('selfcal','المعايرة الذاتية','Self-calibration','حساس خلف محرك كل مفصل يعرّف الذراع بزواياها.','A sensor behind each joint motor tells the arm its angles.')}
  </div>
</div></section>

<section class="x" id="specs"><div class="wrap two">
  <div>
    ${t('المواصفات','Specifications','h2')}
    ${t('أرقام محسوبة، ولم تُقس على ذراع حقيقية.','Calculated figures, not measured on a real arm.','p','class="x-hint"')}
    <table><tbody>
      ${row('المحاور','Axes','5 محاور وقابض','5 axes and a gripper')}
      ${row('الوصول','Reach','نحو 50 سم من وسط القاعدة','About 50 cm from the centre of the base')}
      ${row('الحمل المقترح','Suggested load','300 جم على أقصى امتداد، و500 جم قرب القاعدة','300 g at full reach, 500 g near the base')}
      ${row('المحركات','Motors','6 محركات NEMA 17 وNEMA 14','6 NEMA 17 and NEMA 14 motors')}
      ${row('المتحكم','Controller','ESP32 مع سواقات TMC2209','ESP32 with TMC2209 drivers')}
      ${row('الحساسات','Sensors','5 حساسات زاوية AS5600 و3 حساسات حركة MPU6050','5 AS5600 angle sensors and 3 MPU6050 motion sensors')}
      ${row('التغذية','Power','24 فولت مع زر طوارئ','24 V with an emergency stop')}
    </tbody></table>
  </div>
  <div>
    ${t('ما الذي جُرّب؟','What has been tested?','h2')}
    ${t('في المحاكاة فقط:','In simulation only:','p','class="x-hint"')}
    <ul class="lim">
      ${t('نجح الإمساك في 285 من 288 محاولة، بأجسام مائلة أو ملساء أو بعيدة عن الوسط.','285 of 288 grasps worked, with tilted, slippery and off-centre objects.','li')}
      ${t('فُحصت نحو 325 ألف وضعية، ولم يفلت من منع الاصطدام أي تصادم.','About 325,000 poses were checked and no collision got past the protection.','li')}
    </ul>
    ${t('حدودها','Its limits','h2','style="margin-top:28px"')}
    <ul class="lim">
      ${t('الأشياء الأرق من 3 مم على الطاولة لا تلتقطها.','It cannot pick up things thinner than 3 mm from the table.','li')}
      ${t('إذا انقطعت الكهرباء يرتخي القابض وقد تهبط الذراع.','If the power goes out, the gripper loosens and the arm may drop.','li')}
      ${t('البرج وحامل المعصم أضعف قطعتين، وقد تنكسران إذا كانت الطباعة سيئة.','The turret and wrist bracket are the weakest parts and could break if printed badly.','li')}
    </ul>
  </div>
</div></section>

<section class="x faq" id="faq"><div class="wrap">
  ${t('أسئلة شائعة','Questions','h2')}
  ${qa('هل هذه ذراع حقيقية؟','Is this a real arm?','ليس بعد. كل ما تراه تصميم ومحاكاة على الكمبيوتر، ولم تُطبع قطعها ولم تُركّب.','Not yet. Everything you see is a design and a computer simulation. Its parts have not been printed or assembled.')}
  ${qa('كم تكلّف لو صُنعت؟','What would it cost to build?','نحو 2000 إلى 2300 ريال للقطع مع التوصيل إلى السعودية. هذا تقدير من أسعار ديسمبر 2026، ولا يشمل الطابعة ولا لوحة ESP32.','About 2,000 to 2,300 SAR for parts delivered to Saudi Arabia. This is an estimate from December 2026 prices, without the printer or the ESP32 board.')}
  ${qa('هل ملفات الطباعة متاحة؟','Are the print files available?','ليست متاحة الآن، لأن التصميم لم يُجرّب بعد.','Not now, because the design has not been tried yet.')}
</div></section>
</main>
<footer><div class="wrap">
  <div class="brand"><span class="footLogo" style="width:30px;height:30px;display:block"></span><span>© 2026 <span data-en="Alatekka">على تكّة</span></span></div>
  <nav><a href="/" data-en="Home">الرئيسية</a><a href="/projects" data-en="Projects">المشاريع</a><a href="/privacy" data-en="Privacy">الخصوصية</a><a href="mailto:support@alatekka.com" data-en="Contact">تواصل</a></nav>
</div></footer>
<script>
// ضع هنا رابط الفيديو بعد نشره على يوتيوب، فيظهر الزر وحده
var YOUTUBE_URL = '';
var GITHUB_URL = 'https://github.com/alatekka-dev/alatekka-arm';
(function(){var a=document.getElementById('yt');if(YOUTUBE_URL){a.href=YOUTUBE_URL;a.hidden=false;}var g=document.getElementById('gh');if(GITHUB_URL){g.href=GITHUB_URL;g.hidden=false;}
 var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,v=[].slice.call(document.querySelectorAll('video'));
 if(calm){v.forEach(function(x){x.controls=true;});return;}
 var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){var p=e.target.play();if(p)p.catch(function(){e.target.controls=true;});}else e.target.pause();});},{threshold:.35});v.forEach(function(x){io.observe(x);});})();
</script>
<script src="logo.js"></script>
<script src="js/site.js?v=2026122601"></script>
<script src="${D}model.js?v=${V}"></script>
<script src="${D}kinematics.js?v=${V}"></script>
<script src="${D}decal.js?v=${V}"></script>
<script src="${D}engine.js?v=${V}"></script>
<script src="${D}hero.js?v=${V}"></script>
<script src="${D}viewer.js?v=${V}"></script>
</body>
</html>
`;
// node make-page.js [مجلد الصفحة]
fs.writeFileSync(path.join(process.argv[2]||path.join(__dirname,'..'),'alatekka-arm.html'),html);console.log(html.length);

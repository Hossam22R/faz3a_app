// فيديو ترويجيّ عموديّ لتيك توك (1080×1920، ٣٠ ث): سلاسل وصال التعليميّة
// كلّ إطار يُحسب من الزمن t (render(t)) ثمّ يُلتقط بـ Playwright ويُجمع بـ ffmpeg.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const A = f => `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'assets', f)).toString('base64')}`;
const FONT = w => fs.readFileSync(path.resolve(ROOT, '../arabic-reading-levels/fonts', `Cairo-${w}.ttf`)).toString('base64');
const LOGO = `data:image/png;base64,${fs.readFileSync(path.resolve(ROOT, '../brand/wisal-logo-transparent.png')).toString('base64')}`;
const FPS = 30, DUR = 30;

const SERIES = [
  { id: 'read', t: 'أقرأ بثقة', s: 'القراءة خطوة خطوة بالحركات الملوّنة', c1: '#0B2545', c2: '#13315C', ac: '#FFC93C', inner: 'in-read.png' },
  { id: 'exam', t: 'أختبر بثقة', s: 'اختبارات تشخيص ومتابعة وإتقان', c1: '#3A0CA3', c2: '#560BAD', ac: '#4CC9F0', inner: 'in-exam.png' },
  { id: 'math', t: 'أحسب بثقة', s: 'الرياضيّات بالمحسوس والصور واللعب', c1: '#03396C', c2: '#005B96', ac: '#FFD166', inner: 'in-math.png' },
  { id: 'write', t: 'أكتب بجمال', s: 'من مسكة القلم إلى خطّ الرقعة', c1: '#7F1D1D', c2: '#B91C1C', ac: '#FDE68A', inner: 'in-write.png' },
];
const T0 = 4.6, SEG = 4.6; // بداية السلاسل وطول كلّ مقطع

const covers = SERIES.flatMap(s => [1, 2, 3, 4].map(n => `<img class="cv" data-s="${s.id}" data-n="${n}" src="${A(`${s.id}${n}.png`)}">`)).join('');
const inners = SERIES.map(s => `<div class="inner" data-s="${s.id}"><img src="${A(s.inner)}"><div class="peek">من داخل الكتاب</div></div>`).join('');

const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
${['Regular', 'Bold', 'ExtraBold', 'Black'].map((w, i) => `@font-face{font-family:Cairo;font-weight:${[400, 700, 800, 900][i]};src:url(data:font/ttf;base64,${FONT(w)})}`).join('')}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;font-family:Cairo;background:#0B2545}
#bg{position:absolute;inset:0}
#glow{position:absolute;left:-200px;top:300px;width:1480px;height:1480px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.22),rgba(255,255,255,0) 60%)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 2px,transparent 2.5px);background-size:46px 46px}
.layer{position:absolute;inset:0;opacity:0}
.big{position:absolute;left:90px;right:90px;text-align:center;color:#fff;font-weight:900;line-height:1.25;text-shadow:0 8px 30px rgba(0,0,0,.45)}
.y{color:#FFC93C}
#stage{position:absolute;inset:0;perspective:1800px}
.cv{position:absolute;width:360px;border-radius:14px;box-shadow:0 30px 60px rgba(0,0,0,.55);opacity:0;transform-origin:50% 100%}
.inner{position:absolute;left:190px;top:700px;width:700px;opacity:0;transform-origin:50% 50%}
.inner img{width:100%;border-radius:12px;box-shadow:0 40px 90px rgba(0,0,0,.6);border:8px solid #fff}
.peek{position:absolute;top:-54px;right:24px;background:#FFC93C;color:#1A1511;font-weight:900;font-size:40px;padding:2px 30px;border-radius:40px;box-shadow:0 10px 25px rgba(0,0,0,.35)}
#stitle{position:absolute;left:0;right:0;top:250px;text-align:center;color:#fff;font-weight:900;font-size:138px;line-height:1.1;text-shadow:0 10px 30px rgba(0,0,0,.5)}
#ssub{position:absolute;left:80px;right:80px;top:440px;text-align:center;font-weight:800;font-size:50px}
#badge{position:absolute;top:120px;left:50%;transform:translateX(-50%);color:#fff;font-weight:800;font-size:36px;border:3px solid rgba(255,255,255,.6);border-radius:50px;padding:0 36px;white-space:nowrap}
#wm{position:absolute;top:70px;right:70px;width:150px;opacity:.9}
#bar{position:absolute;right:0;bottom:0;height:12px;background:#FFC93C}
#root{position:fixed;left:0;top:0;width:1080px;height:1920px;overflow:hidden;direction:rtl}
</style></head><body><div id="root">
<div id="bg"></div><div id="glow"></div><div class="dots"></div>
<div class="layer" id="hook">
  <div class="big" id="h1" style="top:430px;font-size:92px">طفلك يتعثّر في</div>
  <div class="big" id="h2" style="top:600px;font-size:120px"><span class="y">القراءة؟</span></div>
  <div class="big" id="h3" style="top:780px;font-size:120px"><span class="y">الكتابة؟</span></div>
  <div class="big" id="h4" style="top:960px;font-size:120px"><span class="y">الحساب؟</span></div>
  <div class="big" id="h5" style="top:1210px;font-size:78px">عندنا الحلّ… تابع للنهاية</div>
</div>
<div class="layer" id="intro">
  <img src="${LOGO}" id="ilogo" style="position:absolute;left:340px;top:420px;width:400px">
  <div class="big" style="top:900px;font-size:84px">سلاسل علاج الضعف</div>
  <div class="big" style="top:1030px;font-size:84px"><span class="y">٤ سلاسل · ١٦ كتاباً</span></div>
  <div class="big" style="top:1170px;font-size:52px;font-weight:700">لتلاميذ المرحلة الابتدائيّة</div>
</div>
<div class="layer" id="series"><div id="badge"></div><div id="stitle"></div><div id="ssub"></div></div>
<div class="layer" id="all"><div class="big" style="top:180px;font-size:96px">كلّ ما يحتاجه طفلك</div><div class="big" style="top:320px;font-size:58px;font-weight:800"><span class="y">قراءة · اختبارات · حساب · كتابة</span></div></div>
<div id="stage">${covers}${inners}</div>
<div class="layer" id="end">
  <img src="${LOGO}" style="position:absolute;left:330px;top:300px;width:420px">
  <div class="big" style="top:760px;font-size:68px;white-space:nowrap;left:20px;right:20px">مطبعة مؤسسة وصال التعليميّة</div>
  <div class="big" style="top:885px;font-size:44px;font-weight:700">للمدارس والأهالي · طباعة ملوّنة بجودة عالية</div>
  <div id="cta" style="position:absolute;left:150px;right:150px;top:1060px;background:#FFC93C;color:#1A1511;border-radius:70px;text-align:center;font-weight:900;font-size:70px;padding:14px 0;box-shadow:0 20px 50px rgba(0,0,0,.4)">اطلبها الآن</div>
  <div class="big" style="top:1230px;font-size:96px;letter-spacing:2px">٠٧٧٤٤٤٨٢٠٨٢</div>
</div>
<img src="${LOGO}" id="wm"><div id="bar"></div></div>
<script>
const SERIES=${JSON.stringify(SERIES.map(({ inner, ...r }) => r))}, T0=${T0}, SEG=${SEG}, DUR=${DUR};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ease=x=>1-Math.pow(1-cl(x),3), back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const win=(t,a,b,f=.35)=>cl(Math.min((t-a)/f,(b-t)/f)); // ظهور واختفاء ناعم
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function render(t){
  // الخلفيّة
  let k=Math.floor((t-T0)/SEG); const si=t>=T0&&k<4?k:-1;
  const bg=si>=0?SERIES[si]:{c1:'#0B2545',c2:'#1B4965'};
  $('#bg').style.background='linear-gradient(160deg,'+bg.c1+','+bg.c2+')';
  $('#glow').style.transform='translateY('+(Math.sin(t*.7)*60)+'px) scale('+(1+.05*Math.sin(t*1.3))+')';
  $('#bar').style.width=(t/DUR*100)+'%';
  $('#wm').style.opacity=t<3.2||t>26?0:.9;
  // ١) الخطّاف
  $('#hook').style.opacity=win(t,0,3.2,.25);
  ['#h1','#h2','#h3','#h4','#h5'].forEach((id,i)=>{const a=[0,.45,.85,1.25,1.9][i],e=back((t-a)/.45);$(id).style.opacity=cl((t-a)/.25);$(id).style.transform='scale('+(.6+.4*e)+')';});
  // ٢) التقديم
  $('#intro').style.opacity=win(t,3.2,T0,.25);
  $('#ilogo').style.transform='scale('+(.7+.3*back((t-3.2)/.5))+')';
  // ٣) السلاسل
  $('#series').style.opacity=si>=0?win(t,T0+si*SEG,T0+(si+1)*SEG,.25):0;
  if(si>=0){const S=SERIES[si],lt=t-T0-si*SEG;
    $('#badge').textContent='السلسلة '+['الأولى','الثانية','الثالثة','الرابعة'][si]+' · ٤ مستويات';
    $('#stitle').textContent=S.t; $('#stitle').style.transform='translateY('+(1-ease(lt/.4))*-80+'px)';
    $('#ssub').textContent=S.s; $('#ssub').style.color=S.ac; $('#ssub').style.opacity=cl((lt-.3)/.3);}
  // الأغلفة
  $$('.cv').forEach(el=>{
    const s=SERIES.findIndex(x=>x.id===el.dataset.s), n=+el.dataset.n-1;
    let op=0,tr='';
    if(s===si){const lt=t-T0-si*SEG, a=.35+n*.28, e=back((lt-a)/.55), out=cl((SEG-lt)/.3);
      const x=[690,500,310,120][n], y=820+(n%2)*60, r=[8,3,-3,-8][n];
      const dim=lt>2.45?1-.55*ease((lt-2.45)/.4):1;
      op=cl((lt-a)/.2)*out; el.style.filter='brightness('+dim+')';
      el.style.left=x-90+'px'; el.style.top=y+'px'; el.style.width='360px';
      tr='translateY('+(1-e)*700+'px) rotateY('+(1-e)*-70+'deg) rotate('+r*e+'deg)';}
    else if(t>=23&&t<26.1){const lt=t-23, i=s*4+n, col=3-(i%4), row=Math.floor(i/4), a=i*.05, e=back((lt-a)/.45);
      op=cl((lt-a)/.15)*cl((26.1-t)/.3); el.style.filter='none';
      el.style.width='210px'; el.style.left=(80+col*235)+'px'; el.style.top=(470+row*300)+'px';
      tr='scale('+(.3+.7*e)+') rotate('+((i%3)-1)*2+'deg)';}
    el.style.opacity=op; el.style.transform=tr;});
  // صفحة من الداخل
  $$('.inner').forEach(el=>{const s=SERIES.findIndex(x=>x.id===el.dataset.s);let op=0,tr='';
    if(s===si){const lt=t-T0-si*SEG,e=back((lt-2.5)/.5);op=cl((lt-2.5)/.2)*cl((SEG-lt)/.3);tr='translateY('+(1-e)*500+'px) rotate('+(-3*e)+'deg) scale('+(.8+.2*e)+')';}
    el.style.opacity=op;el.style.transform=tr;});
  // ٤) الكلّ  ٥) الختام
  $('#all').style.opacity=win(t,23,26.1,.25);
  $('#end').style.opacity=cl((t-26)/.35);
  $('#cta').style.transform='scale('+(1+.05*Math.sin(t*7))+')';
}
window.render=render;
</script></body></html>`;

(async () => {
  const out = path.join(ROOT, 'output'), fr = path.join(ROOT, 'frames');
  fs.mkdirSync(out, { recursive: true }); fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr);
  const only = process.argv[2]; // للمعاينة: أزمنة مفصولة بفواصل
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
  const times = only ? only.split(',').map(Number) : Array.from({ length: DUR * FPS }, (_, i) => i / FPS);
  for (let i = 0; i < times.length; i++) {
    await p.evaluate(t => window.render(t), times[i]);
    await p.screenshot({ path: path.join(fr, `f${String(i).padStart(4, '0')}.png`) });
  }
  await b.close();
  if (only) return console.log('preview frames', times.length);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(fr, 'f%04d.png'), '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-crf', '18', '-c:a', 'aac', '-movflags', '+faststart', path.join(out, 'wisal-series-tiktok.mp4')]);
  fs.rmSync(fr, { recursive: true, force: true });
  console.log('video done');
})();

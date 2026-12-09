// بوستر إعلان «محطّات الإنكليزيّة» لكروبات مدارس براعم كربلاء الأهليّة
// التشغيل: node english-levels/src/poster.js → english-levels/output/stations-poster.png (1080×1350)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ART = path.join(__dirname, '..', 'art', 's1');
const S = [
  ['Hello, English!', 'مرحباً بالإنكليزيّة', '#EF4444', '👋'],
  ['My World', 'عالمي', '#F59E0B', '🏠'],
  ['Our World', 'عالمُنا', '#22C55E', '🌳'],
  ['Big World', 'العالمُ الكبير', '#06B6D4', '🌍'],
  ['Explorers', 'المستكشفون', '#6366F1', '🧭'],
  ['Ready for the World', 'جاهزٌ للعالم', '#DB2777', '🚀'],
];

const st = ([en, ar, c, ic], i) => `<div class="st" style="--c:${c}"><div class="no">${i + 1}</div><div class="ic">${ic}</div><div class="en">${en}</div><div class="ar">${ar}</div></div>`;

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
body{margin:0}
.p{width:1080px;height:1350px;box-sizing:border-box;position:relative;overflow:hidden;font-family:Cairo;
  background:radial-gradient(circle at 96% 3%,#FEF3C7 0 80px,transparent 81px),linear-gradient(180deg,#BAE6FD 0%,#E0F2FE 55%,#DCFCE7 100%);padding:40px 48px;display:flex;flex-direction:column;align-items:center}
.cl{position:absolute;background:#fff;border-radius:60px;opacity:.9}
.sch{font-size:30px;font-weight:800;color:#0C4A6E;background:#fff;border-radius:40px;padding:4px 30px;box-shadow:0 4px 0 #7DD3FC}
.t1{font-size:104px;font-weight:900;color:#0F172A;line-height:1.15;margin-top:14px;text-shadow:5px 5px 0 #FDE68A}
.t2{font-family:Fredoka;font-weight:700;font-size:60px;color:#2563EB;direction:ltr;line-height:1;letter-spacing:1px}
.go{margin-top:20px;background:#DC2626;color:#fff;font-size:42px;font-weight:900;padding:6px 40px;border-radius:16px;transform:rotate(-2deg);box-shadow:0 7px 0 #7F1D1D}
.map{position:relative;width:100%;margin-top:40px;display:grid;grid-template-columns:repeat(3,1fr);gap:66px 34px;direction:ltr;padding:0 10px;box-sizing:border-box}
.map svg.trk{position:absolute;inset:-20px 0 -20px 0;width:100%;height:calc(100% + 40px);z-index:0}
.st{position:relative;z-index:1;background:#fff;border:6px solid var(--c);border-radius:26px;padding:12px 10px 14px;text-align:center;box-shadow:0 8px 0 var(--c)}
.st:nth-child(5){grid-column:3;grid-row:2}.st:nth-child(6){grid-column:2;grid-row:2}.st:nth-child(7){grid-column:1;grid-row:2}
.no{position:absolute;top:-26px;left:-18px;width:56px;height:56px;border-radius:50%;background:var(--c);color:#fff;font-family:Fredoka;font-weight:700;font-size:34px;display:flex;align-items:center;justify-content:center;border:5px solid #fff}
.ic{font-size:50px;line-height:1.2}
.en{font-family:Fredoka;font-weight:700;font-size:34px;color:var(--c);line-height:1.1}
.ar{font-size:27px;font-weight:800;color:#334155}
.info{display:flex;gap:16px;margin-top:44px;flex-wrap:wrap;justify-content:center}
.chip{background:#0F172A;color:#fff;font-size:29px;font-weight:800;padding:8px 24px;border-radius:40px}
.chip b{color:#FDE68A}
.lst{margin-top:22px;font-size:30px;font-weight:800;color:#0F172A}
.kids{position:absolute;bottom:0;left:0;right:0;height:300px;pointer-events:none}
.kids img{position:absolute;bottom:0;height:290px}
.bub{position:absolute;bottom:236px;background:#fff;border:4px solid #0F172A;border-radius:24px;padding:4px 18px;font-family:Fredoka;font-weight:700;font-size:30px;direction:ltr}
.ft{position:absolute;bottom:34px;left:50%;transform:translateX(-50%);font-size:44px;font-weight:900;color:#14532D;white-space:nowrap;text-shadow:3px 3px 0 #fff}
</style></head><body><div class="p">
<div class="cl" style="width:150px;height:46px;top:30px;left:30px"></div>
<div class="sch">مدارس براعم كربلاء الأهليّة</div>
<div class="t1">محطّاتُ الإنكليزيّة</div>
<div class="t2">English Stations 🚂</div>
<div class="go">تنطلقُ رحلتُنا هذا الأسبوع!</div>
<div class="map"><svg class="trk" viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="M140 150 H860 Q960 150 960 300 Q960 450 860 450 H140" fill="none" stroke="#78716C" stroke-width="22" stroke-dasharray="6 22"/><path d="M140 150 H860 Q960 150 960 300 Q960 450 860 450 H140" fill="none" stroke="#A8A29E" stroke-width="6"/></svg>${S.map(st).join('')}</div>
<div class="info"><span class="chip">🗣️ <b>حوار</b> · أنشودة · أصوات · قراءة</span><span class="chip">⏱️ <b>٤٠ دقيقة</b> يوميّاً · الأحد – الخميس</span></div>
<div class="lst">🎯 كلُّ تلميذٍ يبدأُ من المحطّةِ التي تناسبُ مستواه ⭐</div>
<div class="kids">
  <img src="file://${ART}/noor-wave.webp" style="right:40px">
  <img src="file://${ART}/adam.webp" style="left:50px">
  <div class="ft">نتكلّمُ الإنكليزيّةَ بثقة!</div>
</div>
</div></body></html>`;

(async () => {
  const out = path.join(__dirname, '..', 'output');
  const f = path.join(out, 'stations-poster.html');
  fs.writeFileSync(f, html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto('file://' + f, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.st,.chip,.t1,.lst')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent));
  if (bad.length) console.log('OVERFLOW', bad);
  await p.screenshot({ path: path.join(out, 'stations-poster.png') });
  await b.close();
  fs.unlinkSync(f);
  console.log('ok');
})();

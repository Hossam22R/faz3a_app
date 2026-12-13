// صورة ترقّب قبل واجب «كاشف المستوى» (الاثنين)
// التشغيل: node daily-cards/teaser.js → out/teaser-monday.png (1080×1350)
const path = require('path');
const { chromium } = require('playwright');
const CLUES = [['🧩', '٩ أسئلة'], ['📈', 'من السهل إلى الصعب'], ['🎙️', 'بصمة صوتيّة'], ['🏆', 'لقب بطل البراعم']];
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.p{width:1080px;height:1350px;box-sizing:border-box;position:relative;overflow:hidden;font-family:Cairo;color:#fff;
background:radial-gradient(circle at 50% 38%,#2563EB 0,#1e3a8a 38%,#0f172a 75%);padding:60px 56px;display:flex;flex-direction:column;align-items:center;text-align:center}
.ray{position:absolute;inset:-40%;background:repeating-conic-gradient(from 0deg at 50% 45%,#ffffff0d 0 8deg,transparent 8deg 18deg)}
.p>*:not(.ray){position:relative}
.sch{font-size:30px;font-weight:800;color:#FACC15}
.t0{margin-top:20px;font-size:46px;font-weight:900;background:#FACC15;color:#0f172a;border:5px solid #0f172a;border-radius:16px;padding:0 30px;box-shadow:6px 6px 0 #000}
.q{font-size:300px;font-weight:900;line-height:1;margin-top:30px;color:#FACC15;text-shadow:10px 10px 0 #0f172a,0 0 60px #FACC1588}
.t1{font-size:88px;font-weight:900;line-height:1.15;margin-top:6px;text-shadow:6px 6px 0 #0f172a}
.t2{font-size:36px;font-weight:800;margin-top:10px;color:#DBEAFE}
.cl{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:40px;width:100%}
.cl div{background:#ffffff14;border:3px solid #FACC15;border-radius:18px;padding:14px;font-size:32px;font-weight:900;display:flex;align-items:center;justify-content:center;gap:14px}
.cl i{font-style:normal;font-size:40px}
.go{margin-top:auto;background:#22C55E;color:#0f172a;border:5px solid #0f172a;border-radius:18px;box-shadow:7px 7px 0 #000;padding:10px 40px;font-size:40px;font-weight:900}
</style></head><body><div class="p"><div class="ray"></div>
<div class="sch">نجومُ براعم كربلاء ⭐</div>
<div class="t0">واجبُ الاثنين</div>
<div class="q">؟</div>
<div class="t1">هل أنتَ مستعدّ؟</div>
<div class="t2">اليومَ نكشفُ مستواكَ الحقيقيّ 🔍</div>
<div class="cl">${CLUES.map(([i, t]) => `<div><i>${i}</i>${t}</div>`).join('')}</div>
<div class="go">بعدَ قليل… جهّزْ قلمَك ✏️</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await (await p.$('.p')).screenshot({ path: path.join(__dirname, 'out', 'teaser-monday.png') });
  await b.close(); console.log('ok');
})();

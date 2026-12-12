// صورةُ افتتاحِ الواجبات الاعتيادية (تُنشرُ قبلَ بطاقات العربية arabic3 وورقة الرياضيات math3)
// التشغيل: node daily-cards/opener2.js → daily-cards/out/opener-daily.png (1080×1350)
const path = require('path');
const { chromium } = require('playwright');

// وسائطُ اختياريّة: node opener2.js "العنوان" "الزرّ" اسم-الملف
const [TITLE = 'واجبُ اليوم', GO = 'يلّا نبدأ يا أبطال! 🚀', OUT = 'opener-daily'] = process.argv.slice(2);
const AR = [['📖', 'قراءة وفهم'], ['✍️', 'إملاء'], ['🧩', 'قواعد'], ['🖊️', 'تعبير']];
const MA = [['➕', 'جمع وطرح'], ['✖️', 'ضرب'], ['➗', 'قسمة · ٥ و٦'], ['🛒', 'مسألة من حياتي']];
const col = (t, ic, c, L) => `<div class="col" style="--c:${c}"><div class="h">${ic} ${t}</div>${L.map(([i, s]) => `<div class="r"><i>${i}</i><b>${s}</b></div>`).join('')}</div>`;

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.p{width:1080px;height:1350px;box-sizing:border-box;position:relative;overflow:hidden;font-family:Cairo;color:#0f172a;
  background:#FEF9E7;background-image:linear-gradient(#e0e7ff 2px,transparent 2px);background-size:100% 46px;display:flex;flex-direction:column;align-items:center;padding:50px 56px}
.p:before{content:'';position:absolute;top:0;bottom:0;right:96px;width:4px;background:#F87171;opacity:.7}
.sch{position:relative;font-size:32px;font-weight:800;color:#1e3a8a;background:#FEF9E7;padding:0 16px}
.t1{position:relative;font-size:132px;font-weight:900;line-height:1.15;color:#2563EB;text-shadow:6px 6px 0 #0f172a}
.d{position:relative;background:#FACC15;border:5px solid #0f172a;border-radius:12px;box-shadow:6px 6px 0 #0f172a;padding:2px 30px;font-size:34px;font-weight:900;margin-top:6px}
.cols{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:30px;width:100%;margin-top:44px}
.col{background:#fff;border:5px solid #0f172a;border-radius:16px;box-shadow:8px 8px 0 #0f172a;overflow:hidden}
.col .h{background:var(--c);color:#fff;font-size:44px;font-weight:900;text-align:center;padding:8px 0;border-bottom:5px solid #0f172a}
.r{display:flex;align-items:center;gap:16px;padding:14px 24px;border-bottom:3px dashed #cbd5e1}
.r:last-child{border-bottom:0}
.r i{font-style:normal;font-size:46px;width:60px;text-align:center}
.r b{font-size:36px;font-weight:900}
.go{position:relative;margin-top:44px;background:#22C55E;color:#052e16;border:5px solid #0f172a;box-shadow:6px 6px 0 #0f172a;border-radius:12px;padding:6px 40px;font-size:42px;font-weight:900}
.nt{position:relative;margin-top:28px;font-size:30px;font-weight:800;text-align:center;line-height:1.75;background:#FEF9E7}
.nt b{color:#DC2626}
</style></head><body><div class="p">
<div class="sch">نجومُ براعم كربلاء ⭐</div>
<div class="t1">${TITLE}</div>
<div class="d">📚 عربيّةٌ + رياضيّات</div>
<div class="cols">${col('العربيّة', '📗', '#16A34A', AR)}${col('الرياضيّات', '📘', '#EA580C', MA)}</div>
<div class="go">${GO}</div>
<div class="nt">أختارُ بطاقةَ صفّي، وأحلُّ في دفتري بخطٍّ مرتّب<br>وأرسلُ صورةَ الحلِّ للمشرف 📸 · <b>الحلولُ تُنشرُ مساءً</b></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => { const r = document.querySelector('.p').getBoundingClientRect(); return [...document.querySelectorAll('.nt,.go,.cols,.r b')].filter(e => e.getBoundingClientRect().bottom > r.bottom - 20 || e.scrollWidth > e.clientWidth + 1).map(e => e.className || e.textContent); });
  if (bad.length) console.log('OVERFLOW', bad);
  await p.screenshot({ path: path.join(__dirname, 'out', `${OUT}.png`) });
  await b.close();
  console.log('ok');
})();

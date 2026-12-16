// صورة «واجب اليوم» لكلّ الصفوف (الثاني–السادس) · الأربعاء ١٦/١٢/٢٠٢٦ · 1080×1350
// التشغيل: node daily-cards/hw-today.js → daily-cards/out/hw-2026-12-16.png
const path = require('path'); const { chromium } = require('playwright');
const R = [
  ['الثاني', '#F97316', [['📖', 'العربي', 'قصّة «زينب في الصباح» · إملاء: ة أم ت · المذكّر والمؤنّث · جملتان عن صباحي'], ['🧮', 'الرياضيات', '٨ عمليّات جمع وطرح بالحمل والاستلاف · مسألة الورود']]],
  ['الثالث', '#16A34A', [['📖', 'العربي', 'قصّة «زيارة المكتبة» · إملاء: ذ أم ز · المفرد والمثنّى والجمع · ثلاث جمل'], ['🧮', 'الرياضيات', 'جمع وطرح بالمئات · ضرب · مسألة الكراسي']]],
  ['الرابع', '#15803D', [['📝', 'العربي · امتحان الخميس', 'مراجعة بطاقات الملخّص · حلّ «اختبر نفسك» و«تحدّي البطل» في الدفتر · تحضير موضوعَي التعبير']]],
  ['الخامس', '#1E40AF', [['📝', 'العربي · امتحان الخميس', 'مراجعة البطاقات وقوالب الإعراب · حلّ «اختبر نفسك» و«تحدّي البطل» · حفظ قصيدة «لُغتي» ومعانيها']]],
  ['السادس', '#6D28D9', [['📝', 'العربي · امتحان الخميس', 'مراجعة البطاقات والإعراب المفصّل · حلّ «اختبر نفسك» و«تحدّي البطل» · حفظ «من مأثور القول» و«البستاني» · تحضير الإنشاء']]],
];
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.c{width:1080px;height:1350px;box-sizing:border-box;padding:46px 50px 40px;background:#1B2A4A;font-family:Cairo;position:relative;display:flex;flex-direction:column}
.c::before{content:"";position:absolute;inset:16px;border:3px solid #C9A45C;border-radius:30px;pointer-events:none}
.hd{text-align:center;color:#fff}
.hd small{display:block;color:#F6E3A1;font-size:26px;font-weight:800}
.hd h1{margin:0;font-size:84px;font-weight:900;line-height:1.25}
.hd .d{display:inline-block;background:#C9A45C;color:#1B2A4A;border-radius:40px;padding:2px 30px;font-size:30px;font-weight:900;margin-top:4px}
.ls{flex:1;display:flex;flex-direction:column;gap:16px;margin-top:28px}
.r{flex:1;display:flex;background:#FBF5E6;border-radius:24px;overflow:hidden;box-shadow:0 6px 0 #C9A45C}
.g{width:175px;flex:none;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:22px;line-height:1.2}
.g b{font-size:36px}
.it{flex:1;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px 24px}
.i{display:flex;gap:12px;align-items:baseline;font-size:25px;font-weight:700;color:#1A1511;line-height:1.5}
.i em{font-style:normal;flex:none;font-weight:900}
.i span b{font-weight:900}
.ft{text-align:center;color:#F6E3A1;font-weight:800;font-size:25px;margin-top:22px;line-height:1.6}
</style></head><body><div class="c">
<div class="hd"><small>ابتدائيّة براعم كربلاء الأهليّة</small><h1>واجب اليوم 📚</h1><span class="d">الأربعاء ١٦ / ١٢ / ٢٠٢٦</span></div>
<div class="ls">${R.map(([n, c, it]) => `<div class="r"><div class="g" style="background:${c}">الصف<b>${n}</b></div><div class="it">${it.map(([e, s, t]) => `<div class="i"><em>${e}</em><span><b style="color:${c}">${s}:</b> ${t}</span></div>`).join('')}</div></div>`).join('')}</div>
<div class="ft">البطاقات مرسلة في كروب كلّ صفّ · أحلّ وأرسل الصورة للمشرف · الحلول تُنشر مساءً<br>بالتوفيق لأبطال الرابع والخامس والسادس في امتحان الغد 🌟</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const of = await p.evaluate(() => [...document.querySelectorAll('.r')].filter(r => r.scrollHeight > r.clientHeight + 1).length + (document.querySelector('.c').scrollHeight > 1351 ? 100 : 0));
  if (of) console.log('OVERFLOW', of);
  await p.screenshot({ path: path.join(__dirname, 'out', 'hw-2026-12-16.png') }); await b.close(); console.log('ok');
})();

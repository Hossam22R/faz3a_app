// بطاقة «ماذا نقدّم لنجوم البراعم»: المواد وما قُدِّم في الكروب · 1080×1350
// التشغيل: node daily-cards/stars-offer.js → daily-cards/out/stars-offer.png
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const css = fs.readFileSync(path.join(__dirname, 'game2.js'), 'utf8').split('<style>')[1].split('</style>')[0];
const S = [
  ['📖', 'اللغة العربيّة', '#F97316', ['واجبٌ يوميّ للثاني والثالث: قراءةٌ وفهم، إملاء، قواعد، تعبير', 'بطاقاتُ مراجعةٍ وملخّصٌ ونماذجُ أسئلةٍ قبلَ الامتحان']],
  ['🔢', 'الرياضيّات', '#2563EB', ['واجبٌ يوميّ للثاني والثالث: جمعٌ وطرحٌ وضربٌ ومسألةٌ من الحياة', 'ملخّصاتٌ ونموذجا أسئلةٍ للرابع والخامس والسادس']],
  ['🔤', 'اللغة الإنكليزيّة', '#16A34A', ['محطّاتُ المستويات وواجبُ «كاشف المستوى»', 'بطاقاتُ مراجعةٍ قبلَ امتحانِ الوحدة']],
  ['🕌', 'التربية الإسلاميّة', '#0D9488', ['بطاقاتُ مراجعةٍ للرابع والخامس والسادس']],
  ['🧠', 'تحدّياتُ التفكير', '#7C3AED', ['تحدّي العباقرة · إذاعة البراعم (بصمة صوتيّة)', 'متاهة الكنز والمحقّق في واجبِ السبت']],
  ['👨‍🏫', 'معلّمٌ خاصّ في المدرسة', '#DC2626', ['معلّمٌ خاصّ لدعمِ التلاميذِ وتقويتِهم في المدرسةِ نفسِها']],
];
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}
.card{height:1350px;gap:10px;padding:22px 34px}
.q{flex:none}.qh{padding:2px 18px}.qt{font-size:30px}.qb{padding:6px 22px 8px;gap:2px}.gt{font-size:52px}
.it{font-size:27px;font-weight:800;color:#0f172a;line-height:1.5;display:flex;gap:10px}.it:before{content:'⭐';font-size:22px}
.ft{font-size:27px;margin-top:auto}
</style></head><body><div class="card" style="--c:#F59E0B">
<div class="hud"><div class="hm"><div class="gt">نجومُ البراعم</div><div class="lv">ما نقدّمُه لأبنائنا يوميّاً في الكروب ✨</div></div><div class="gr" style="--c:#F59E0B">براعم كربلاء</div></div>
${S.map(([i, t, c, its]) => `<div class="q" style="--c:${c}"><div class="qh"><span class="qi">${i}</span><span class="qt">${t}</span></div><div class="qb">${its.map(x => `<div class="it">${x}</div>`).join('')}</div></div>`).join('')}
<div class="ft">📸 التلميذُ يحلُّ ويرسلُ الصورة · <b>الحلولُ تُنشرُ مساءً</b> · المتابعةُ مستمرّة</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  console.log('h', await p.evaluate(() => document.querySelector('.card').scrollHeight));
  await (await p.$('.card')).screenshot({ path: path.join(__dirname, 'out', 'stars-offer.png') }); await b.close();
})();

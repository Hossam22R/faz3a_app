// أسئلة الشهر الثاني — الرياضيّات — السادس الابتدائي (أستاذ المادّة: محمد عباس) مصفوفة بهويّة البراعم دون تغيير المحتوى
// التشغيل: node exams/baraem-math6-teacher/build.js
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const CSS = fs.readFileSync(path.join(__dirname, '..', 'baraem-islamic6-month2', 'build.js'), 'utf8').split('<style>')[1].split('</style>')[0];
// كسر: f(بسط، مقام) · عدد كسري: m(عدد، بسط، مقام)
const f = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const m = (w, a, b) => `<span class="mx" dir="ltr">${w}${f(a, b)}</span>`;
const x = ' × ', d = ' ÷ ';
const Q = (n, body) => `<section class="q"><div class="qh"><span class="qn">س${n}</span><div class="qb">${body}</div></div></section>`;
const P = (l, t, items, cols = 2) => `<div class="pt"><span class="pl">${l})</span><span class="pq">${t}</span></div>${items ? `<div class="it c${cols}">${items.map((e, k) => `<div><b>${'١٢٣'[k]})</b> <span class="ex">${e}</span></div>`).join('')}</div>` : ''}`;
const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${CSS}
@page{size:A4;margin:0}body{padding:9mm 12mm;height:auto;min-height:0}
.qs{justify-content:flex-start;gap:2mm;margin-top:1.5mm}
.q{padding:2mm 4mm}.qh{align-items:flex-start}.qb{flex:1;margin-top:0}
.pt{display:flex;gap:2mm;font-size:13pt;font-weight:700;line-height:1.8}.pl{font-weight:900}
.it{display:grid;gap:0 8mm;margin:1mm 6mm 1.5mm 0;font-size:14pt;font-weight:700}.it.c2{grid-template-columns:1fr 1fr}.it.c3{grid-template-columns:1fr 1fr 1fr}.it.c1{grid-template-columns:1fr}
.it>div{min-height:10.5mm;display:flex;align-items:center;gap:2mm}
.ex{white-space:nowrap}
.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 .8mm;font-size:12.5pt}
.fr span:first-child{border-bottom:.35mm solid #000;padding:0 1mm}
.mx{display:inline-flex;align-items:center;gap:.6mm}
.note{border-bottom:0;padding-bottom:0}
.sg{display:flex;justify-content:space-between;align-items:flex-end;margin-top:4mm;font-size:12pt;font-weight:800}
.sg .t{text-align:center;line-height:1.7}</style></head><body>
<header><div>مدرسة<br>براعم كربلاء</div><div class="c"><b>أسئلة الشهر الثاني</b>لكلّ سؤال ٢٠ درجة</div><div class="l">الصفّ: السادس<br>المادّة: الرياضيّات</div></header>
<div class="qs">
${Q('١', P('أ', 'جِدِ الناتجَ ثمّ اكتبْه في أبسطِ صورة (أجبْ عن اثنينِ فقط)', [f('٣', '٤') + x + m('٢', '١', '٣'), f('٤', '٥') + ' − ' + f('٧', '١٠') + x + f('٢', '٧'), f('٣', '٥') + x + f('٢', '٣')], 3)
  + P('ب', 'ضعِ الفاصلةَ العشريّةَ في المكانِ المناسبِ في ناتجِ الضرب', ['٤,٣ × ١٠ = ٤٣', '٠,٩٣٣ × ١٠٠ = ٩٣٣']))}
${Q('٢', P('أ', 'جِدْ ناتجَ القسمةِ واكتبْه في أبسطِ صورة', [m('١', '٣', '٨') + d + '١١', m('٨', '٢', '٥') + d + m('١', '٢', '٥')])
  + P('ب', `رُصِفَتْ حافّةُ حديقةٍ طولُها ${m('٢٢', '١', '٢')} م بقطعٍ رخاميّةٍ طولُ كلٍّ منها ${m('١', '١', '٤')} م، ما عددُ هذه القطع؟`))}
${Q('٣', P('أ', 'جِدْ ناتجَ كلٍّ ممّا يلي باستعمالِ ترتيبِ العمليّات', [f('٢', '٣') + ' + ' + m('٣', '١', '٢') + x + f('٤', '٥'), '(' + f('٤', '٥') + x + f('٣', '٨') + ') + (' + f('١', '٣') + d + m('١', '١', '٩') + ')'], 1))}
${Q('٤', P('أ', 'جِدْ ناتجَ الضرب', ['١٧,٥ × ١٠', '٠,٧٥ × ٠,٤١'])
  + P('ب', 'قدِّرْ ناتجَ الضربِ بالتقريبِ لأقربِ عددٍ صحيحٍ ثمّ أوجِدْه في كلٍّ ممّا يأتي', ['١٥,٤ × ٢', '٤١,٦ × ٩']))}
${Q('٥', P('أ', 'جِدْ ناتجَ القسمة', ['٠,٠٠١٤ ÷ ٧', 'جِدْ قيمةَ ٠,٥٧ ÷ ك إذا كانت ك = ٣'])
  + P('ب', 'ضعِ الفاصلةَ العشريّةَ في المكانِ المناسبِ في ناتجِ القسمةِ في كلٍّ ممّا يأتي', ['٠,٩٣٦٣ ÷ ١٠٠ = ٩٣٦٣', '٠,٣٧٣٦ ÷ ١٠٠٠ =']))}
</div>
<div class="sg"><span></span><span class="t">النجاحُ حليفُ كلِّ مثابر</span><span class="t">أستاذ المادّة<br>محمد عباس</span></div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  console.log('h', await p.evaluate(() => document.body.scrollHeight));
  await p.pdf({ path: path.join(__dirname, 'السادس - أسئلة الرياضيات - الشهر الثاني.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('ok');
})();

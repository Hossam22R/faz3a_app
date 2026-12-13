// امتحان الشهر الثاني — التربية الإسلاميّة — السادس الابتدائي (ابتدائيّة براعم كربلاء الأهليّة)
// ورقة أسئلة فقط (الإجابة في ورقة منفصلة)، أبيض وأسود، صفحة A4 واحدة
const { chromium } = require('playwright');
const path = require('path');
const Q = (no, title, body, mark) => `<section class="q"><div class="qh"><span class="qn">س${no}</span><span class="qt">${title}</span>${mark ? `<span class="mk">${mark}</span>` : ''}</div>${body ? `<div class="qb">${body}</div>` : ''}</section>`;
const br = (l, t, mark) => `<div class="br"><span class="bl">${l}</span><span class="bt">${t}</span>${mark ? `<span class="bm">${mark}</span>` : ''}</div>`;
const ay = t => `<span class="ay">﴿${t}﴾</span>`;
const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Amiri:wght@400;700&display=swap');
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{width:210mm;height:297mm;font-family:Cairo;color:#000;padding:10mm 12mm;display:flex;flex-direction:column}
header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:.6mm solid #000;border-radius:3mm;padding:3mm 5mm;font-size:11.5pt;font-weight:700;line-height:1.6}
header .c{text-align:center}header .c b{display:block;font-size:17pt;font-weight:900;line-height:1.3}
header .l{text-align:left}
.bar{display:flex;justify-content:space-between;margin-top:2.5mm;font-size:10.5pt;font-weight:700;padding:0 2mm}
.note{text-align:center;font-size:10.5pt;font-weight:700;border-bottom:.4mm solid #000;padding-bottom:1.5mm}
.qs{flex:1;display:flex;flex-direction:column;justify-content:space-evenly}
.q{border:.4mm solid #000;border-radius:2.5mm;padding:2.2mm 4mm}
.qh{display:flex;align-items:flex-start;gap:3mm}
.qn{flex:none;border:.45mm solid #000;border-radius:2mm;padding:0 2.5mm;font-size:12pt;font-weight:900;line-height:1.6}
.qt{flex:1;font-size:12.5pt;font-weight:700;line-height:1.75}
.mk,.bm{flex:none;font-size:10pt;font-weight:700;border:.3mm dashed #000;border-radius:1.5mm;padding:0 2mm;line-height:1.7;white-space:nowrap}
.qb{margin-top:1mm}
.br{display:flex;align-items:flex-start;gap:2.5mm;margin-top:1.2mm;font-size:12pt;font-weight:600;line-height:1.8}
.bl{flex:none;font-weight:900}.bt{flex:1}
.ay{font-family:Amiri;font-weight:700;font-size:15pt;line-height:1.7;white-space:nowrap}
.ws{display:grid;grid-template-columns:repeat(4,1fr);gap:.5mm 4mm;margin-top:1mm}
.ws span{font-weight:700}
.list{display:grid;grid-template-columns:1fr 1fr;gap:.5mm 6mm}
.end{text-align:center;font-size:11pt;font-weight:700;margin-top:3mm;border-top:.4mm solid #000;padding-top:2mm}
</style></head><body>
<header>
  <div>إدارة ابتدائيّة<br>براعم كربلاء الأهليّة</div>
  <div class="c"><b>امتحان الشهر الثاني</b>للعام الدراسي 2026 – 2027</div>
  <div class="l">المادة: التربية الإسلاميّة<br>الصف: السادس الابتدائي</div>
</header>
<div class="note" style="margin-top:2.5mm">أجب عن الأسئلة الآتية في ورقة الإجابة</div>
<div class="qs">
${Q('١', 'أجب عمّا يأتي:', br('أ)', 'ما حكم اللام في الكلمات الآتية: <b>( الله – الذي – إليها – اللواتي – اللتان – التي )</b>', 'درجتان')
  + br('ب)', `ما حكم لام (أل) التعريف في الآية القرآنيّة الآتية مع ذكر السبب:<br>${ay('وَلِلَّهِ غَيْبُ السَّمَاوَاتِ وَالْأَرْضِ ۚ وَمَا أَمْرُ السَّاعَةِ إِلَّا كَلَمْحِ الْبَصَرِ')}`, '٨ درجات'))}
${Q('٢', 'أجب عمّا يأتي:', br('أ)', `اكتب من سورة النجم من قوله تعالى: ${ay('وَالنَّجْمِ إِذَا هَوَىٰ')} إلى قوله تعالى: ${ay('عِندَهَا جَنَّةُ الْمَأْوَىٰ')}`, '٥ درجات')
  + br('ب)', `هات معاني خمسٍ من الكلمات الآتية:<div class="ws">${['النجم إذا هوى', 'وما غوى', 'شديد القوى', 'ذو مرّة', 'فاستوى', 'دنا', 'يتقنه'].map((w, k) => `<span>${'١٢٣٤٥٦٧'[k]}- ${w}</span>`).join('')}</div>`, '١٠ درجات')
  + br('ج)', 'هل ينطق رسول الله ﷺ عن الهوى؟', '٥ درجات'))}
${Q('٣', 'اكتب حديثاً شريفاً في إتقان العمل، وما أهمّ ما يرشد إليه الحديث؟', '', '١٥ درجة')}
${Q('٤', '<b>العقيدة:</b> عدّد الكتب السماويّة مع ذكر اسم النبيّ المنزل عليه كلّ كتاب.', '', '١٥ درجة')}
${Q('٥', 'أجب عن الأسئلة الآتية:', `<div class="list">${['أين كان مقرّ المشركين؟', 'متى وقع صلح الحديبية؟', 'كم عدد المسلمين يوم فتح مكّة؟', 'لماذا انتهى صلح الحديبية؟', 'لمن أعطى الرسول ﷺ الراية في فتح خيبر؟'].map((t, k) => br(`${'١٢٣٤٥'[k]}-`, t)).join('')}</div>`, '١٠ درجات')}
${Q('٦', 'أجب عمّا يأتي:', br('١-', 'اكتب الحديث الشريف الذي يبيّن أنّ من أكبر الكبائر أن يسبّ الرجل والديه.', '٥ درجات')
  + br('٢-', 'هل يجوز سبّ آلهة المشركين؟', '٥ درجات'))}
</div>
<div class="end">مع تمنّياتنا لكم بالنجاح والتوفيق 🌿</div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' });
  const over = await p.evaluate(() => { const q = document.querySelector('.qs'); return q.scrollHeight > q.clientHeight + 1 || document.body.scrollHeight > document.body.clientHeight + 1; });
  if (over) throw 'overflow';
  await p.pdf({ path: path.join(__dirname, 'islamic6-month2.pdf'), width: '210mm', height: '297mm', printBackground: true });
  await p.setViewportSize({ width: 794, height: 1123 }); 
  await p.screenshot({ path: path.join(__dirname, 'islamic6-month2.png'), fullPage: true });
  await b.close(); console.log('ok');
})();

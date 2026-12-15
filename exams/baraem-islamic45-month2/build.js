// امتحان الشهر الثاني — التربية الإسلاميّة — الرابع والخامس الابتدائي (ابتدائيّة براعم كربلاء الأهليّة)
// منقول عن مسودّة المعلّم بخطّ اليد، بتنسيق امتحان السادس نفسه (../baraem-islamic6-month2)
// التشغيل: node exams/baraem-islamic45-month2/build.js → islamic4-month2.pdf/png و islamic5-month2.pdf/png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const CSS = fs.readFileSync(path.join(__dirname, '..', 'baraem-islamic6-month2', 'build.js'), 'utf8').split('<style>')[1].split('</style>')[0];
const Q = (no, title, body, mark) => `<section class="q"><div class="qh"><span class="qn">س${no}</span><span class="qt">${title}</span>${mark ? `<span class="mk">${mark}</span>` : ''}</div>${body ? `<div class="qb">${body}</div>` : ''}</section>`;
const br = (l, t, mark) => `<div class="br"><span class="bl">${l}</span><span class="bt">${t}</span>${mark ? `<span class="bm">${mark}</span>` : ''}</div>`;
const ay = t => `<span class="ay">﴿${t}﴾</span>`;
const N = '١٢٣٤٥٦';
const items = (arr, cols = 1) => `<div class="${cols === 2 ? 'list' : ''}">${arr.map((t, k) => br(`${N[k]}-`, t)).join('')}</div>`;

const EX = {
  4: [
    Q('١', '<b>القرآن الكريم:</b>',
      br('أ)', 'اكتب ما تحفظ من سورة الضحى.')
      + br('ب)', `هات معاني <b>اثنتين</b> من الكلمات الآتية:<div class="list" style="grid-template-columns:1fr 1fr 1fr">${['الضحى', 'السائل', 'سجى'].map((w, k) => `<span style="font-weight:700">${N[k]}- ${w}</span>`).join('')}</div>`)),
    Q('٢', '<b>الحديث الشريف:</b>', items(['اكتب الحديث الشريف في وحدة المسلمين وتعاونهم.', 'كيف شبّه رسول الله ﷺ وحدة المسلمين؟'])),
    Q('٣', '<b>العقيدة:</b> أجب عن <b>اثنين</b> ممّا يأتي:', items(['هل نرى الملائكة؟', 'جبرائيل (عليه السلام) هو ....................', 'هل يجب علينا الإيمان بالملائكة؟'])),
    Q('٤', '<b>الآداب:</b>', items(['مَن أوّل الأنبياء، ومَن آخرهم؟', 'ما فائدة المسجد؟'])),
    Q('٥', '<b>السيرة النبويّة:</b>', items(['لماذا بقي الإمام عليّ (عليه السلام) ثلاثة أيّام في مكّة بعد خروج الرسول ﷺ؟', 'مَن هو زوج السيّدة فاطمة الزهراء (عليها السلام)؟'])),
  ],
  5: [
    Q('١', '<b>القرآن الكريم:</b>',
      br('أ)', `اكتب ما تحفظ من سورة القلم من قوله تعالى: ${ay('نٓ ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ')} إلى قوله تعالى: ${ay('وَهُوَ أَعْلَمُ بِالْمُهْتَدِينَ')}`, '٢٠ درجة')
      + br('ب)', `هات معاني الكلمات الآتية:<div class="list">${['وما يسطرون', 'ما أنت بنعمة ربّك بمجنون', 'وإنّك لعلى خُلُقٍ عظيم', 'بأيّكم المفتون', 'يلتمس', 'سلك طريقاً'].map((w, k) => `<span style="font-weight:700">${N[k]}- ${w}</span>`).join('')}</div>`, '١٠ درجات')
      + br('ج)', `اشرح قوله تعالى: ${ay('فَلَا تُطِعِ الْمُكَذِّبِينَ ۝ وَدُّوا لَوْ تُدْهِنُ فَيُدْهِنُونَ')}`, '٢٠ درجة')),
    Q('٢', '<b>الحديث الشريف:</b>', items(['اكتب حديثاً نبويّاً شريفاً في فضل طلب العلم.', 'عدّد آداب التعلّم والتعليم.']), '١٥ درجة'),
    Q('٣', '<b>العقيدة:</b>', items(['عرّف الأنبياء.', 'أرسل الله الأنبياء (عليهم السلام) لتعليم ....................', 'أرسل الله الأنبياء (عليهم السلام) لكي لا يحتجّ الناس على الله ....................']), '١٥ درجة'),
    Q('٤', '<b>السيرة النبويّة:</b>', items(['ما اسم المدينة المنوّرة قبل مجيء الإسلام؟', 'كان في المدينة ديانتان، ما هما؟']), '١٠ درجات'),
    Q('٥', '<b>الآداب:</b>', items(['عرّف الصبر.', 'ماذا تعلّمنا من قصّة النبيّ أيّوب (عليه السلام)؟']), '١٠ درجات'),
  ],
};
const NAME = { 4: 'الرابع', 5: 'الخامس' };
const page = g => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${CSS}
.qt{font-size:13.5pt}.br{font-size:13pt;line-height:1.9}.ws span,.list span{font-size:13pt}</style></head><body>
<header>
  <div>إدارة ابتدائيّة<br>براعم كربلاء الأهليّة</div>
  <div class="c"><b>امتحان الشهر الثاني</b>للعام الدراسي 2026 – 2027</div>
  <div class="l">المادة: التربية الإسلاميّة<br>الصف: ${NAME[g]} الابتدائي</div>
</header>
<div class="note" style="margin-top:2.5mm">أجب عن الأسئلة الآتية في ورقة الإجابة</div>
<div class="qs">${EX[g].join('')}</div>
<div class="end">مع تمنّياتنا لكم بالنجاح والتوفيق 🌿</div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  for (const g of [4, 5]) {
    await p.setContent(page(g), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const q = document.querySelector('.qs'); return q.scrollHeight > q.clientHeight + 1 || document.body.scrollHeight > document.body.clientHeight + 1; });
    if (over) throw `overflow grade ${g}`;
    await p.pdf({ path: path.join(__dirname, `islamic${g}-month2.pdf`), width: '210mm', height: '297mm', printBackground: true });
    await p.screenshot({ path: path.join(__dirname, `islamic${g}-month2.png`), fullPage: true });
  }
  await b.close(); console.log('ok');
})();

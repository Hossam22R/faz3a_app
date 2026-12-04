// «أكتب بجمال» — المستوى الثاني: الحروف المفردة بخطّ النسخ (٦٤ صفحة)
// الحروف مجمّعة في عائلات بحسب الشكل؛ لكلّ وحدة: بإصبعي ← صفحة لكلّ حرف (أتتبّع) ← ألعب ← وحدي
const path = require('path');
const { makeL } = require('./lkit');
const { renderPDF } = require('../../arabic-reading-levels/src/common');

const L = {
  'ا': ['الألف', 'أرنب', 'rabbit', 'أبدأ من الأعلى وأنزل مستقيماً حتّى أجلس على السطر.'],
  'ب': ['الباء', 'بطة', 'duck', 'أبدأ من السنّ اليمنى، أنزل قليلاً ثمّ أمشي على السطر إلى اليسار وأرفع الطرف، ثمّ أضع نقطة تحت.'],
  'ت': ['التاء', 'تفاحة', 'apple', 'مثل الباء تماماً، لكنّ النقطتين فوق.'],
  'ث': ['الثاء', 'ثعلب', 'fox', 'مثل الباء تماماً، لكنّ النقاط الثلاث فوق.'],
  'ن': ['النون', 'نحلة', 'bee', 'أبدأ من الطرف الأيمن، وأنزل في حوض مستدير يجلس على السطر، ثمّ أضع نقطة فوقه.'],
  'ي': ['الياء', 'يد', 'hand', 'أبدأ من الأعلى، أنزل إلى اليسار، ثمّ أعود بذيل كبير تحت السطر، وأضع نقطتين تحت.'],
  'ف': ['الفاء', 'فيل', 'elephant', 'أبدأ بالرأس الصغير المستدير، ثمّ أمشي في حوض على السطر إلى اليمين وأرفع الطرف، ونقطة فوق الرأس.'],
  'ق': ['القاف', 'قطة', 'cat', 'أبدأ بالرأس الصغير، ثمّ أنزل في حوض عميق تحت السطر، ونقطتان فوق الرأس.'],
  'ج': ['الجيم', 'جمل', 'camel', 'أبدأ من النقطة الخضراء، أرسم خطّاً صغيراً إلى اليمين، ثمّ أنزل مائلاً إلى اليسار، وأدور بقوس كبير تحت السطر، ونقطة في الوسط.'],
  'ح': ['الحاء', 'حلزون', 'snail', 'أبدأ من النقطة الخضراء، خطّ صغير إلى اليمين، ثمّ أنزل مائلاً إلى اليسار وأدور بقوس كبير تحت السطر.'],
  'خ': ['الخاء', 'خروف', 'sheep', 'مثل الحاء تماماً، وأضع نقطة فوقها.'],
  'د': ['الدال', 'دب', 'bear', 'أبدأ من الأعلى، أنزل مائلاً قليلاً، ثمّ أمشي على السطر إلى اليسار.'],
  'ذ': ['الذال', 'ذرة', 'corn', 'مثل الدال تماماً، وأضع نقطة فوقها.'],
  'ر': ['الراء', 'رمان', 'pomegranate', 'أبدأ من الأعلى، وأنزل بقوس صغير يخرج تحت السطر إلى اليسار.'],
  'ز': ['الزاي', 'زرافة', 'giraffe', 'مثل الراء تماماً، وأضع نقطة فوقها.'],
  'و': ['الواو', 'وردة', 'rose', 'أرسم رأساً صغيراً مستديراً على السطر، ثمّ أنزل بذيل تحت السطر إلى اليسار.'],
  'س': ['السين', 'سمكة', 'fish', 'أبدأ من السنّ اليمنى: سنّ، ثمّ سنّ، ثمّ حوض كبير تحت السطر.'],
  'ش': ['الشين', 'شمس', 'sun', 'مثل السين تماماً، وثلاث نقاط فوق الأسنان.'],
  'ص': ['الصاد', 'صدفة', 'shell', 'أرسم البطن البيضاويّة على السطر، ثمّ سنّاً صغيرة، ثمّ الحوض الكبير تحت السطر.'],
  'ض': ['الضاد', 'ضفدع', 'frog', 'مثل الصاد تماماً، وأضع نقطة فوق البطن.'],
  'ط': ['الطاء', 'طبل', 'drum', 'أرسم البطن البيضاويّة على السطر، ثمّ أنزل العصا المستقيمة من الأعلى.'],
  'ظ': ['الظاء', 'ظرف', 'envelope', 'مثل الطاء تماماً، وأضع نقطة بجانب العصا.'],
  'ع': ['العين', 'عنب', 'grapes', 'أرسم رأساً صغيراً مفتوحاً مثل القوس، ثمّ أنزل وأدور بقوس كبير تحت السطر.'],
  'غ': ['الغين', 'غيمة', 'cloud', 'مثل العين تماماً، وأضع نقطة فوقها.'],
  'ك': ['الكاف', 'كتاب', 'book', 'أبدأ من الأعلى وأنزل إلى السطر، ثمّ أمشي على السطر إلى اليسار، وأرسم الهمزة الصغيرة في الداخل.'],
  'ل': ['اللام', 'ليمون', 'lemon', 'أبدأ من الأعلى، أنزل مستقيماً ثمّ أدور بحوض إلى اليسار وأرفع الطرف.'],
  'م': ['الميم', 'موز', 'banana', 'أرسم رأساً صغيراً مستديراً على السطر، ثمّ أنزل بعصا مستقيمة تحت السطر.'],
  'ه': ['الهاء', 'هلال', 'moon', 'أرسم الهاء دائرة صغيرة مغلقة تجلس على السطر.'],
};
const U = [
  { t: 'الألف وعائلة الباء', ls: 'ابتث', g: 'أكتب الألف والباء والتاء والثاء', tip: 'الباء والتاء والثاء جسم واحد، والفرق في عدد النقاط ومكانها.' },
  { t: 'النون والياء والفاء والقاف', ls: 'نيفق', g: 'أكتب النون والياء والفاء والقاف', tip: 'حروف لها حوض: النون حوضها على السطر، والقاف والياء تنزلان تحته.' },
  { t: 'عائلة الجيم', ls: 'جحخ', g: 'أكتب الجيم والحاء والخاء', tip: 'رأس صغير ثمّ قوس كبير تحت السطر. النقطة في الوسط للجيم، وفوق للخاء.' },
  { t: 'الدال والراء والواو', ls: 'دذرزو', g: 'أكتب الدال والذال والراء والزاي والواو', tip: 'الدال تجلس على السطر، والراء والواو تنزلان قليلاً تحته.' },
  { t: 'عائلة السين والصاد', ls: 'سشصض', g: 'أكتب السين والشين والصاد والضاد', tip: 'السين ثلاثة أسنان وحوض، والصاد بطن بيضاويّة وسنّ وحوض.' },
  { t: 'عائلة الطاء والعين', ls: 'طظعغ', g: 'أكتب الطاء والظاء والعين والغين', tip: 'الطاء بطن وعصا، والعين رأس مفتوح وقوس كبير تحت السطر.' },
  { t: 'الكاف واللام والميم والهاء', ls: 'كلمه', g: 'أكتب الكاف واللام والميم والهاء', tip: 'الكاف واللام طويلتان تصلان إلى الخطّ العلويّ، والميم تنزل بعصاها تحت السطر.' },
];
const GOALS = U.map(u => u.g);
const W = makeL(2, GOALS);
const { P, H, glyphRow, textRow, bigLetter, hlw, pic, hd, MT, sami, tag, FIT_ROWS_JS, FACES } = W;
const X = require('./lpages')(W, 2);
const { C, box, stars, rubric } = X;
const DOTLESS = { 'ب': 'ٮ', 'ت': 'ٮ', 'ث': 'ٮ', 'ن': 'ں', 'ي': 'ى', 'ف': 'ڡ', 'ق': 'ٯ', 'ج': 'ح', 'خ': 'ح', 'ذ': 'د', 'ز': 'ر', 'ش': 'س', 'ض': 'ص', 'ظ': 'ط', 'غ': 'ع' };
const NK = (t, pt, c = '#1E3A8A') => `<span style="font-family:NaskhW;font-size:${pt}pt;color:${c};line-height:1.3">${t}</span>`;

// ===== صفحة الحرف
function letterPage(ch, n, c) {
  const [name, word, im, steps] = L[ch];
  return P(`${H(`حرف ${name}: ${ch}`, tag(n, 1))}
    <div style="display:flex;gap:3mm;align-items:stretch">
      <div class="sec" style="padding:1mm 2mm;display:flex;flex-direction:column;align-items:center;flex:none">${bigLetter(ch, { W: 50, H: 50, solid: true })}</div>
      <div class="sec" style="flex:1;padding:2.4mm 4mm;display:flex;flex-direction:column;justify-content:center;gap:2mm">
        <div style="font-weight:800;font-size:13pt;color:${c}">كيف أكتب ${name}؟</div>
        <div style="font-size:12pt;line-height:1.75">${steps}</div>
        <div style="font-size:10.5pt;color:#475569">${W.START[ch] ? 'أبدأ دائماً من النقطة الخضراء.' : 'أنظر إلى النموذج الأزرق وأتبع الخطوات.'}</div></div>
      <div class="sec" style="width:38mm;flex:none;padding:2mm;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="width:28mm;height:28mm">${pic(im, 'pic', true)}</div>${NK(hlw(word, ch), 24)}</div>
    </div>
    ${box('أتتبّعُ الحرف الرماديّ، ثمّ أكتبه وحدي', `<div style="display:flex;flex-direction:column;gap:1mm">${glyphRow(ch, { mode: 'trace', H: 25 })}${glyphRow(ch, { mode: 'fade', H: 25 })}${glyphRow(ch, { mode: 'alone', H: 25 })}</div>`, c)}
    ${box(`أكتبُ كلمة «${word}»`, `<div style="display:flex;flex-direction:column;gap:1mm">${textRow(word, { mode: 'fade', H: 22 })}${textRow(word, { mode: 'alone', H: 22 })}</div>`, c, 'flex:1')}`);
}

// ===== صفحات الوحدة
function unitPages(i) {
  const u = U[i], n = i + 1, c = C[i], ls = [...u.ls];
  const pages = [];
  // بإصبعي: حروف العائلة كبيرة مفرّغة
  const sz = ls.length <= 4 ? 84 : 58;
  pages.push(P(`${H(`${u.t}: بإصبعي`, tag(n, 0))}
    ${sami(`أمرّرُ إصبعي على كلّ حرف ثلاث مرّات من النقطة الخضراء، ثمّ ألوّنه. ${u.tip}`)}
    <div style="flex:1;min-height:0;display:flex;flex-wrap:wrap;justify-content:center;align-content:space-around;gap:3mm">${ls.map(ch => `<div class="sec" style="padding:1.4mm;align-items:center;flex:none"><div style="font-weight:800;font-size:13pt;color:${c};text-align:center">${L[ch][0]}</div>${bigLetter(ch, { W: sz, H: sz })}</div>`).join('')}</div>`));
  ls.forEach(ch => pages.push(letterPage(ch, n, c)));
  // ألعب
  const dotted = ls.filter(ch => DOTLESS[ch]);
  const pool = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('').filter(x => !ls.includes(x));
  let s = 7 + i * 13; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const grid = Array.from({ length: 30 }, (_, k) => (k % 3 === 0 ? ls[Math.floor(rnd() * ls.length)] : pool[Math.floor(rnd() * pool.length)]));
  const others = U.filter((_, j) => j !== i).flatMap(x => [...x.ls]).slice(i * 2, i * 2 + 2);
  const firsts = [...ls.slice(0, 2), ...others].map(ch => L[ch]);
  pages.push(P(`${H(`${u.t}: ألعب`, tag(n, 4))}
    ${dotted.length ? box('أضعُ النقاط في مكانها وبعددها', `<div style="display:flex;justify-content:space-around">${dotted.map(ch => `<div style="display:flex;flex-direction:column;align-items:center">${NK(DOTLESS[ch], 50, '#64748B')}<b style="font-size:12pt;color:${c}">${L[ch][0]}</b></div>`).join('')}</div>`, c)
      : box('أكملُ الحرف الناقص', `<div style="display:flex;justify-content:space-around;font-size:12pt;font-weight:700">${ls.map(ch => `<div style="display:flex;flex-direction:column;align-items:center">${NK(ch, 50, '#CBD5E1')}<b style="color:${c}">${L[ch][0]}: أتتبّعه</b></div>`).join('')}</div>`, c)}
    ${box(`أبحثُ عن حروف الوحدة (${ls.join(' ')}) وألوّنها`, `<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:1.4mm">${grid.map(ch => `<div style="border:.4mm solid #CBD5E1;border-radius:2mm;text-align:center;height:15mm;display:flex;align-items:center;justify-content:center">${NK(ch, 26, '#1E293B')}</div>`).join('')}</div>`, c)}
    ${box('أكتبُ الحرف الأوّل من اسم الصورة', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">${firsts.map(([nm, wd, im]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:1.4mm"><div style="width:36mm;height:36mm">${pic(im, 'pic', true)}</div><div style="width:26mm;height:24mm;border:.6mm dashed ${c};border-radius:2.5mm"></div></div>`).join('')}</div>`, c, 'flex:1')}`));
  // وحدي
  pages.push(P(`${H(`${u.t}: وحدي`, tag(n, 2))}
    <div style="font-size:12pt;font-weight:600">أنظرُ إلى الحرف الأزرق، ثمّ أكتبه وحدي من النقطة الخضراء حتّى آخر السطر.</div>
    ${box('أكتبُ الحروف وحدي', `<div style="display:flex;flex-direction:column;gap:.6mm">${ls.map(ch => glyphRow(ch, { mode: 'alone', H: ls.length > 4 ? 22 : 24 })).join('')}</div>`, c)}
    ${box('أكتبُ الكلمات', `<div style="display:flex;flex-direction:column;gap:.6mm">${ls.slice(0, ls.length > 4 ? 3 : 4).map(ch => textRow(L[ch][1], { mode: 'alone', H: 20 })).join('')}</div>`, c, 'flex:1')}
    ${stars()}`));
  return pages;
}

// ===== المراجعات
function review(k, units) {
  const c = k === 1 ? '#B45309' : '#7C3AED';
  const ls = units.flatMap(i => [...U[i].ls]);
  const picks = ls.filter((_, j) => j % 2 === 0).slice(0, 8);
  return [
    P(`${H(`مراجعة ${hd(k)}: أنسخ الحروف`, `مراجعة ${hd(k)}`)}
      ${sami('أنظرُ إلى الحرف الأزرق وأكتبه مثله في المربّع الفارغ بجانبه.')}
      <div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:2.4mm;flex:1;min-height:0">${ls.map(ch => `<div class="sec" style="display:flex;flex-direction:row;align-items:center;gap:1.5mm;padding:1.2mm 2mm;min-height:0">${NK(ch, 34)}<div style="flex:1;align-self:stretch;border:.4mm dashed #94A3B8;border-radius:2mm"></div></div>`).join('')}</div>`),
    P(`${H(`مراجعة ${hd(k)}: أكتب الحرف الأوّل`, `مراجعة ${hd(k)}`)}
      ${sami('أنظرُ إلى الصورة، وأقول اسمها، ثمّ أكتب حرفها الأوّل في المربّع.')}
      <div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:3mm;flex:1;min-height:0">${picks.map(ch => `<div class="sec" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm;padding:2mm;min-height:0"><div style="width:30mm;height:30mm">${pic(L[ch][2], 'pic', true)}</div><div style="width:24mm;height:20mm;border:.6mm dashed ${c};border-radius:2.5mm"></div></div>`).join('')}</div>`),
    P(`${H(`مراجعة ${hd(k)}: وحدي`, `مراجعة ${hd(k)}`)}
      ${box('أكتبُ الكلمات وحدي', `<div style="display:flex;flex-direction:column;gap:.6mm">${picks.slice(0, 5).map(ch => textRow(L[ch][1], { mode: 'alone', H: 21 })).join('')}</div>`, c, 'flex:1')}
      ${rubric(c)}`),
  ];
}

// ===== الأماميّة والخلفيّة
function front() {
  const pages = [];
  pages.push(X.title('أكتبُ الحروف بخطّ النسخ', textRow('ا ب ت ث ج', { mode: 'model', H: 26 }), ['monkey', 'pen', 'duck']));
  pages.push(X.guide('ينتقل طفلكم من الخطوط التمهيديّة إلى <b>الحروف العربيّة المفردة بخطّ النسخ</b>، وهو الخطّ المعتمد في كتب المدرسة. جمعنا الحروف في <b>عائلات متشابهة الشكل</b> (ب ت ث، ج ح خ، س ش ...)؛ فإذا أتقن الطفل الجسم، صار الفرق في النقاط فقط.',
    [['بإصبعي', 'يمرّر إصبعه على حروف العائلة الكبيرة ثلاث مرّات.'], ['أتتبّع', 'صفحة لكلّ حرف: خطوات الكتابة، ثمّ رماديّ يكتب فوقه، ثمّ أفتح، ثمّ وحده.'], ['ألعب', 'يضع النقاط، ويبحث عن الحروف، ويكتب الحرف الأوّل من الصورة.'], ['وحدي', 'يكتب حروف الوحدة وكلماتها وحده، ويقيّم خطّه بالنجوم.']],
    ['نتأكّد أنّ الطفل يبدأ الحرف من النقطة الخضراء ويتّبع الخطوات المكتوبة؛ فالبداية الصحيحة أهمّ من جمال الشكل في أوّل الأمر.', 'السطر الرباعيّ يعلّم الطفل حجم الحرف ومكانه: انظروا صفحة «السطر الرباعيّ».', 'صفحة أو صفحتان في اليوم تكفي، والمدح قبل التصحيح.', 'في صفحات المراجعة جدول تقييم: نعيد تدريب الحرف الذي «يحتاج دعماً» من صفحته.', '<b>الطفل الأعسر:</b> نميل الورقة قليلاً إلى اليمين، ونجلسه في طرف الطاولة.']));
  pages.push(P(`${H('حروفي والسطر الرباعيّ', 'قبل البدء')}
    ${sami('هذه حروفي الثمانية والعشرون، مجموعة في عائلات. كلّ لون عائلة واحدة.')}
    <div style="display:flex;flex-direction:column;gap:2mm">${U.map((u, i) => `<div class="sec" style="display:flex;flex-direction:row;align-items:center;gap:3mm;padding:1mm 3mm;border-color:${C[i]}"><b style="width:52mm;flex:none;font-size:11.5pt;color:${C[i]}">${hd(i + 1)}. ${u.t}</b><div style="display:flex;gap:6mm">${[...u.ls].map(ch => NK(ch, 28, C[i])).join('')}</div></div>`).join('')}</div>
    ${X.legend4()}`));
  pages.push(X.beforeAfter('قبل', baRows(), 'أكتبُ كما أستطيع اليوم، ونقارن في آخر الكتاب!'));
  return pages;
}
const baRows = () => `<div style="display:flex;flex-direction:column;gap:.4mm">${['ا', 'ب', 'ج', 'د', 'س', 'ع', 'ك', 'م', 'ي'].map(ch => glyphRow(ch, { mode: 'alone', H: 19, startDot: false })).join('')}</div>`;
function back() {
  return [
    X.beforeAfter('بعد', baRows()),
    X.starChart(U, u => [...u.ls].join(' ')),
    X.certificate('وإتقانه كتابة الحروف العربيّة المفردة بخطّ النسخ', textRow('أ ب ت ث', { mode: 'model', H: 22 })),
  ];
}
const descPage = () => P(`${H('حروف تنزل تحت السطر', 'أتقن')}
  ${sami('بعض الحروف تجلس على السطر، وبعضها ينزل تحته. أتتبّعُ كلّ حرف وأنتبه إلى السطر.')}
  ${X.box('حروف تجلس على السطر', `<div style="display:flex;flex-direction:column;gap:.5mm">${['ب', 'د', 'ط', 'ك'].map(ch => glyphRow(ch, { mode: 'fade', H: 19.5 })).join('')}</div>`, '#16A34A')}
  ${X.box('حروف تنزل تحت السطر', `<div style="display:flex;flex-direction:column;gap:.5mm">${['ر', 'ج', 'ع', 'م', 'ي'].map(ch => glyphRow(ch, { mode: 'fade', H: 19.5 })).join('')}</div>`, '#DC2626', 'flex:1')}`);

if (require.main === module) (async () => {
  const pages = [...front()];
  for (let i = 0; i < 7; i++) {
    pages.push(...unitPages(i));
    if (i === 3) pages.push(...review(1, [0, 1, 2, 3]), descPage());
    if (i === 6) pages.push(...review(2, [4, 5, 6]), X.myName());
  }
  pages.push(...back());
  pages[pages.length - 1] += FIT_ROWS_JS;
  console.log('pages', pages.length);
  await renderPDF(pages, path.resolve(__dirname, '../output/write2-interior.pdf'), { css: MT.CSS + FACES + '.page>.sec:not([style*="flex:1"]){flex:none}' });
})();
module.exports = { L, U };

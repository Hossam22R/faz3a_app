// «أكتب بجمال» — المستوى الثالث: أشكال الحروف المتّصلة والكلمات بخطّ النسخ (٦٤ صفحة)
// العائلات نفسها في المستوى الثاني؛ لكلّ وحدة: ألاحظ الأشكال ← صفحة لكلّ حرف ← ألعب (أركّب الكلمة) ← وحدي
const path = require('path');
const { makeL, M } = require('./lkit');
const { renderPDF } = require('../../arabic-reading-levels/src/common');
const { L: L2, U: U2 } = require('./w2');

// كلمات لكلّ حرف: في أوّل الكلمة، في وسطها، في آخرها
const WD = {
  'ا': ['أسد', 'باب', 'عصا'], 'ب': ['بيت', 'حبل', 'عنب'], 'ت': ['تمر', 'كتاب', 'بيت'], 'ث': ['ثعلب', 'كثير', 'مثلث'],
  'ن': ['نمر', 'عنب', 'لبن'], 'ي': ['يد', 'بيت', 'كرسي'], 'ف': ['فيل', 'سفينة', 'خروف'], 'ق': ['قمر', 'بقرة', 'طبق'],
  'ج': ['جبل', 'دجاجة', 'ثلج'], 'ح': ['حصان', 'بحر', 'تفاح'], 'خ': ['خبز', 'نخلة', 'بطيخ'],
  'د': ['دب', 'هدية', 'يد'], 'ذ': ['ذرة', 'لذيذ', 'تلميذ'], 'ر': ['رمل', 'شجرة', 'قمر'], 'ز': ['زيت', 'خبز', 'موز'], 'و': ['وردة', 'حوت', 'دلو'],
  'س': ['سمكة', 'مسجد', 'شمس'], 'ش': ['شمس', 'عشب', 'ريش'], 'ص': ['صدفة', 'عصفور', 'قفص'], 'ض': ['ضفدع', 'بيضة', 'مريض'],
  'ط': ['طبل', 'بطة', 'خط'], 'ظ': ['ظرف', 'نظارة', 'حفظ'], 'ع': ['عنب', 'شمعة', 'ضفدع'], 'غ': ['غيمة', 'صغير', 'صمغ'],
  'ك': ['كتاب', 'سمكة', 'ديك'], 'ل': ['ليمون', 'قلم', 'جمل'], 'م': ['موز', 'نمر', 'قلم'], 'ه': ['هلال', 'نهر', 'وجه'],
};
const SIX = 'ادذرزو'; // حروف لا تتّصل بما بعدها
const U = U2.map(u => ({ ...u, g: u.g.replace('أكتب', 'أكتب أشكال') }));
const W = makeL(3, U.map(u => u.g));
const { P, H, glyphRow, textRow, bigLetter, hlw, pic, hd, MT, sami, tag, FIT_ROWS_JS, FACES } = W;
const X = require('./lpages')(W, 3);
const { C, box, stars, rubric } = X;
const NK = (t, pt, c = '#1E3A8A') => `<span style="font-family:NaskhW;font-size:${pt}pt;color:${c};line-height:1.35">${t}</span>`;
const forms = ch => SIX.includes(ch) ? [['منفصل وفي الأوّل', ch], ['متّصل بما قبله', 'ـ' + ch]] : [['منفصل', ch], ['في الأوّل', ch + 'ـ'], ['في الوسط', 'ـ' + ch + 'ـ'], ['في الآخر', 'ـ' + ch]];
const adv = s => [...s].reduce((a, x) => a + (x === 'ـ' ? 0.19 : (M.naskh[x] ? M.naskh[x][0] * 0.82 : 0.6)), 0);

// ===== صفحة الحرف
function letterPage(ch, n, c) {
  const name = L2[ch][0], fm = forms(ch), wd = WD[ch];
  const pos = SIX.includes(ch) ? ['في أوّل الكلمة', 'في وسط الكلمة', 'في آخر الكلمة'] : ['في أوّل الكلمة', 'في وسط الكلمة', 'في آخر الكلمة'];
  return P(`${H(`أشكال ${name}: ${ch}`, tag(n, 1))}
    <div style="display:grid;grid-template-columns:repeat(${fm.length},1fr);gap:2.4mm">${fm.map(([t, g]) => `<div class="sec" style="padding:1.4mm 2mm;display:flex;flex-direction:column;align-items:center;text-align:center"><b style="font-size:11pt;color:${c}">${t}</b>${NK(g, 40)}</div>`).join('')}</div>
    ${SIX.includes(ch) ? `<div style="font-size:11pt;font-weight:700;color:#B91C1C">${name} من الحروف الستّة: تتّصل بما قبلها، ولا تتّصل بما بعدها.</div>` : ''}
    ${box('أتتبّعُ أشكال الحرف، ثمّ أكتبها وحدي', `<div style="display:flex;flex-direction:column;gap:.6mm">${fm.slice(SIX.includes(ch) ? 0 : 1).map(([, g]) => glyphRow(g, { mode: 'fade', H: 19, adv: adv(g) + 0.35, startDot: false })).join('')}</div>`, c)}
    ${box('أكتبُ الكلمات', `<div style="display:flex;flex-direction:column;gap:.6mm">${wd.map((w, k) => `<div style="display:flex;align-items:center;gap:2mm"><div style="width:30mm;flex:none;text-align:center;font-size:10pt;font-weight:700;color:#475569">${pos[k]}<br>${NK(hlw(w, ch), 22)}</div><div style="flex:1;min-width:0">${textRow(w, { mode: 'fade', H: 17, W: 140 })}${textRow('', { mode: 'blank', H: 17, W: 140 })}</div></div>`).join('')}</div>`, c, 'flex:1')}`);
}

// ===== صفحات الوحدة
function unitPages(i) {
  const u = U[i], n = i + 1, c = C[i], ls = [...u.ls];
  const pages = [];
  pages.push(P(`${H(`${u.t}: ألاحظ الأشكال`, tag(n, 0))}
    ${sami('الحرف يغيّر شكله قليلاً بحسب مكانه في الكلمة. أقرأ الجدول، وأمرّر إصبعي على كلّ شكل من اليمين إلى اليسار.')}
    <table style="width:100%;border-collapse:separate;border-spacing:1.6mm;text-align:center">
      <tr style="font-weight:800;font-size:11.5pt;color:${c}"><td></td><td>منفصل</td><td>في الأوّل</td><td>في الوسط</td><td>في الآخر</td></tr>
      ${ls.map(ch => { const f = SIX.includes(ch) ? [ch, ch, 'ـ' + ch, 'ـ' + ch] : [ch, ch + 'ـ', 'ـ' + ch + 'ـ', 'ـ' + ch]; return `<tr><td style="font-weight:800;font-size:12pt;width:22mm">${L2[ch][0]}</td>${f.map(g => `<td style="border:.4mm solid #E2E8F0;border-radius:2.5mm;background:#F8FAFC">${NK(g, ls.length > 4 ? 30 : 34)}</td>`).join('')}</tr>`; }).join('')}
    </table>
    ${box('كلمات من العائلة', `<div style="display:flex;flex-wrap:wrap;justify-content:space-around;align-content:space-evenly;gap:2mm 6mm;flex:1">${ls.flatMap(ch => WD[ch].map(w => NK(hlw(w, ch, c), 30, '#1E293B'))).join('')}</div>`, c, 'flex:1')}`));
  ls.forEach(ch => pages.push(letterPage(ch, n, c)));
  // ألعب: أركّب الكلمة
  const items = ls.flatMap(ch => [WD[ch][1]]).concat(ls.map(ch => WD[ch][2])).slice(0, 6);
  pages.push(P(`${H(`${u.t}: ألعب`, tag(n, 4))}
    ${sami('أركّبُ الحروف المنفصلة كلمةً واحدة، وأكتبها على السطر. أتذكّر: الحروف الستّة (ا د ذ ر ز و) لا تتّصل بما بعدها.')}
    ${box('أركّبُ الكلمة', `<div style="display:flex;flex-direction:column;gap:3mm;flex:1;justify-content:space-evenly">${items.map(w => `<div style="display:flex;align-items:center;gap:3mm"><div style="display:flex;gap:1.2mm;width:66mm;flex:none;justify-content:flex-start">${[...w].map(x => `<span style="border:.4mm solid #CBD5E1;border-radius:2mm;min-width:11mm;text-align:center;background:#fff">${NK(x, 24, '#1E293B')}</span>`).join('<span style="align-self:center;color:#94A3B8;font-weight:800">+</span>')}</div><div style="flex:1;min-width:0">${textRow('', { mode: 'blank', H: 24, W: 110 })}</div></div>`).join('')}</div>`, c, 'flex:1')}`));
  // وحدي: أكتب اسم الصورة
  pages.push(P(`${H(`${u.t}: وحدي`, tag(n, 2))}
    <div style="font-size:12pt;font-weight:600">أنظرُ إلى الصورة والكلمة، ثمّ أكتبها وحدي على السطر مرّتين.</div>
    ${box('أكتبُ اسم الصورة', `<div style="display:flex;flex-direction:column;gap:1.6mm;flex:1;justify-content:space-evenly">${ls.map(ch => `<div style="display:flex;align-items:center;gap:3mm"><div style="width:24mm;height:24mm;flex:none">${pic(L2[ch][2], 'pic', true)}</div><div style="flex:1;min-width:0">${textRow(L2[ch][1], { mode: 'alone', H: ls.length > 4 ? 23 : 26, W: 150 })}</div></div>`).join('')}</div>`, c, 'flex:1')}
    ${stars()}`));
  return pages;
}

// ===== المراجعات
function review(k, units) {
  const c = k === 1 ? '#B45309' : '#7C3AED';
  const ls = units.flatMap(i => [...U[i].ls]);
  const words = ls.map((ch, j) => WD[ch][j % 3]);
  return [
    P(`${H(`مراجعة ${hd(k)}: أنسخ الكلمات`, `مراجعة ${hd(k)}`)}
      ${sami('أكتبُ كلّ كلمة مثل النموذج، وأنتبه إلى الوصل والنقاط.')}
      <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:2.2mm;flex:1;min-height:0">${words.slice(0, 16).map(w => `<div class="sec" style="display:flex;flex-direction:row;align-items:center;gap:2mm;padding:1mm 2.4mm;min-height:0"><div style="width:30mm;text-align:center;flex:none">${NK(w, 24)}</div><div style="flex:1;align-self:stretch;border-bottom:.5mm solid #94A3B8"></div></div>`).join('')}</div>`),
    P(`${H(`مراجعة ${hd(k)}: أفصل الكلمة`, `مراجعة ${hd(k)}`)}
      ${sami('أكتبُ حروف كلّ كلمة منفصلة في المربّعات، مثل المثال الأوّل.')}
      <div style="display:flex;flex-direction:column;gap:2mm;flex:1;justify-content:space-around">${words.slice(0, 8).map((w, j) => `<div class="sec" style="display:flex;flex-direction:row;align-items:center;gap:3mm;padding:1.6mm 3mm"><div style="width:34mm;flex:none;text-align:center">${NK(w, 26)}</div><span style="font-weight:900;color:#94A3B8">←</span>${[...w].map(x => `<span style="width:14mm;height:14mm;border:.5mm ${j ? 'dashed' : 'solid'} ${c};border-radius:2mm;display:flex;align-items:center;justify-content:center">${j ? '' : NK(x, 20, c)}</span>`).join('')}</div>`).join('')}</div>`),
    P(`${H(`مراجعة ${hd(k)}: وحدي`, `مراجعة ${hd(k)}`)}
      ${box('أكتبُ الكلمات وحدي', `<div style="display:flex;flex-direction:column;gap:.6mm">${words.slice(8, 13).map(w => textRow(w, { mode: 'alone', H: 21 })).join('')}</div>`, c, 'flex:1')}
      ${rubric(c)}`),
  ];
}

const spacing = () => P(`${H('المسافة بين الكلمات', 'أتقن')}
  ${sami('بين كلّ كلمتين مسافة بقدر إصبعي الصغير. الكلمات الملتصقة يصعب قراءتها!')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">
    <div class="sec" style="border-color:#DC2626;padding:2mm 3mm;text-align:center"><b style="color:#DC2626">✗ ملتصقة</b>${NK('بيتيجميل', 26)}</div>
    <div class="sec" style="border-color:#16A34A;padding:2mm 3mm;text-align:center"><b style="color:#16A34A">✓ بينها مسافة</b>${NK('بيتي&ensp;&ensp;جميل', 26)}</div></div>
  ${box('أتتبّعُ وأترك مسافة إصبع', `<div style="display:flex;flex-direction:column;gap:.6mm">${['بيتي جميل', 'قلمي جديد', 'أحب أمي', 'الشمس ساطعة'].map(t => textRow(t, { mode: 'fade', H: 20, sep: 4 })).join('')}</div>`, '#0D9488', 'flex:1')}`);

const sixPage = () => P(`${H('الحروف الستّة', 'قبل البدء')}
  ${sami('ستّة حروف تتّصل بما قبلها، ولا تتّصل بما بعدها أبداً: ا د ذ ر ز و. بعدها نبدأ الحرف التالي من جديد.')}
  <div style="display:flex;justify-content:space-around">${[...SIX].map(ch => `<div class="sec" style="padding:1mm 3mm;align-items:center;border-color:#DC2626">${NK(ch, 44, '#DC2626')}</div>`).join('')}</div>
  ${box('ألاحظُ: بعد هذه الحروف فراغ صغير', `<div style="display:flex;flex-wrap:wrap;justify-content:space-around;gap:2mm 6mm">${['دار', 'ورد', 'ذرة', 'وزير', 'دود', 'زرزور'].map(w => NK([...w].map(x => SIX.includes(x) ? `<span style="color:#DC2626">‍${x}</span>` : x).join(''), 30, '#1E293B')).join('')}</div>`, '#DC2626')}
  ${box('أتتبّعُ الكلمات', `<div style="display:flex;flex-direction:column;gap:.6mm">${['دار', 'ورد', 'زرزور', 'وزير'].map(w => textRow(w, { mode: 'fade', H: 20 })).join('')}</div>`, '#0D9488', 'flex:1')}`);

function front() {
  return [
    X.title('أكتبُ الحروف المتّصلة والكلمات', textRow('بيت  قلم  شمس', { mode: 'model', H: 26 }), ['monkey', 'book', 'pen']),
    X.guide('بعد أن أتقن طفلكم الحروف المفردة، يتعلّم هنا <b>أشكال الحرف في أوّل الكلمة ووسطها وآخرها</b>، وكيف <b>يصل الحروف</b> ليكتب كلمات كاملة بخطّ النسخ، مع الانتباه إلى <b>الحروف الستّة</b> التي لا تتّصل بما بعدها، وإلى <b>المسافة</b> بين الكلمات.',
      [['بإصبعي', 'جدول أشكال حروف العائلة: يقرأ ويمرّر إصبعه.'], ['أتتبّع', 'صفحة لكلّ حرف: أشكاله رماديّة يكتب فوقها، ثمّ ثلاث كلمات.'], ['ألعب', 'يركّب الحروف المنفصلة كلمةً متّصلة.'], ['وحدي', 'يكتب أسماء الصور وحده، ويقيّم خطّه بالنجوم.']],
      ['نتأكّد أنّ الطفل يكتب الكلمة دون أن يرفع قلمه في وسطها، إلّا بعد الحروف الستّة، ثمّ يضع النقاط في النهاية.', 'نذكّره بأن يترك مسافة إصبع بين الكلمات.', 'صفحة أو صفحتان في اليوم تكفي، والمدح قبل التصحيح.', 'في صفحات المراجعة جدول تقييم: نعيد تدريب ما «يحتاج دعماً».']),
    sixPage(),
    X.beforeAfter('قبل', baRows(), 'أكتبُ الكلمات كما أستطيع اليوم، ونقارن في آخر الكتاب!'),
  ];
}
const baRows = () => `<div style="display:flex;flex-direction:column;gap:.4mm">${['بيت', 'قلم', 'شجرة', 'عصفور', 'سمكة', 'ضفدع', 'نخلة', 'هلال'].map(w => textRow(w, { mode: 'alone', H: 21 })).join('')}</div>`;

if (require.main === module) (async () => {
  const pages = [...front()];
  for (let i = 0; i < 7; i++) {
    pages.push(...unitPages(i));
    if (i === 3) pages.push(...review(1, [0, 1, 2, 3]), spacing());
    if (i === 6) pages.push(...review(2, [4, 5, 6]), X.myName());
  }
  pages.push(X.beforeAfter('بعد', baRows()), X.starChart(U, u => [...u.ls].map(ch => WD[ch][0]).slice(0, 3).join(' ')),
    X.certificate('وإتقانه كتابة الحروف المتّصلة والكلمات بخطّ النسخ', textRow('أكتب بجمال', { mode: 'model', H: 22 })));
  pages[pages.length - 1] += FIT_ROWS_JS;
  console.log('pages', pages.length);
  await renderPDF(pages, path.resolve(__dirname, '../output/write3-interior.pdf'), { css: MT.CSS + FACES + '.page>.sec:not([style*="flex:1"]){flex:none}' });
})();
module.exports = { WD, U };

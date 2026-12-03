// «أقرأ بثقة» — المستوى الرابع (ملوّن): الكتابة الصحيحة والقراءة الطليقة
const path = require('path');
const { makeR, NK, cw, P2, hd, shuffle, sec, MT } = require('./rkit');
const { U, QS } = require('./level4');
const ROOT = path.resolve(__dirname, '..');
const GOALS = U.map(u => `أقرأ وأكتب ${u.title} كتابةً صحيحة`);
const R = makeR(4, GOALS);
const { P, H, tag } = R;
const lineBox = (h = 12) => `<div style="border-bottom:.5mm solid #111;height:${h}mm"></div>`;
const sw = (c, k) => (k % 2 ? [c[1], c[0]] : c);
const CC = ['#2563EB', '#16A34A', '#DB2777', '#D97706'];
const SHORT = ['همزة القطع', 'همزة الوصل', 'الهمزة المتوسّطة', 'الهمزة المتطرّفة', 'التاء', 'الألف الليّنة', 'ال + بـ كـ لـ', 'التنوين', 'حروف لا تُنطق', 'المتقاربة'];

function learn(u, i) {
  const [, img] = u.text;
  return P(`${H(u.title, tag(i, 1))}
  <div class="row" style="height:44mm">
    <div class="cell" style="flex:0 0 44mm;padding:2mm">${P2(img)}</div>
    <div class="sec grow" style="display:flex;flex-direction:column;justify-content:center;gap:2mm;background:#FFFBEA;border-color:#F59E0B"><b style="font-size:13pt;color:#B45309">✦ القاعدة</b><div style="font-size:13pt;line-height:1.9;font-weight:700">${u.rule}</div></div>
  </div>
  ${sec(1, 'أقرأُ الأمثلةَ وأتأمّلُها', `<div style="display:grid;grid-template-columns:repeat(${u.cols.length},1fr);gap:2mm">${u.cols.map((c, k) => `<div style="display:flex;flex-direction:column;gap:1.6mm"><div class="cell" style="height:12mm;background:${CC[k]};border-color:${CC[k]};color:#fff">${NK(c[0], 18, 'color:#fff')}</div>${c[1].map(w => `<div class="cell" style="height:15mm;border-color:${CC[k]}">${NK(cw(w), 22)}</div>`).join('')}</div>`).join('')}</div>`)}
  ${sec(2, 'أقرأُ الكلماتِ قراءةً سليمة', `<div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:2.2mm;height:100%">${u.words.map(w => `<div class="cell" style="background:#F8FAFC">${NK(cw(w), 21)}</div>`).join('')}</div>`, 'grow')}
  ${R.K.parent('اطلبوا من طفلكم أن يشرح القاعدة بكلماته، ويبحث عن مثال لها في كتاب أو لافتة.')}`);
}
function sort(u, i) {
  const bank = shuffle(u.cols.flatMap(c => c[1].slice(0, 3)), i + 4);
  return P(`${H(`أقرأُ وأُصنّف: ${u.title}`, tag(i, 2))}
  ${sec(1, 'أقرأُ الجُمَلَ ثلاث مرّات', `<div style="display:flex;flex-direction:column;gap:2.5mm">${u.sentences.map(s => `<div class="cell" style="height:19mm;justify-content:space-between;padding:0 5mm">${NK(cw(s), 24)}<span style="font-size:13pt;letter-spacing:1mm;color:#16A34A">☐☐☐</span></div>`).join('')}</div>`)}
  ${sec(2, 'أكتبُ كلَّ كلمةٍ في عمودها المناسب', `<div style="display:flex;flex-wrap:wrap;gap:2mm;justify-content:center;margin-bottom:3mm">${bank.map(w => `<span style="border:.5mm dashed #7C3AED;background:#F5F3FF;border-radius:3mm;padding:0 3mm">${NK(cw(w), 19)}</span>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(${u.cols.length},1fr);gap:2mm;height:calc(100% - 24mm)">${u.cols.map((c, k) => `<div style="display:flex;flex-direction:column;border:.5mm solid ${CC[k]};border-radius:3mm;overflow:hidden"><div style="background:${CC[k]};height:11mm;display:flex;align-items:center;justify-content:center">${NK(c[0], 16, 'color:#fff')}</div>${[0, 1, 2].map(() => `<div style="flex:1;border-top:.3mm dashed ${CC[k]}"></div>`).join('')}</div>`).join('')}</div>`, 'grow')}`);
}
function choose(u, i) {
  return P(`${H(`أختارُ الكتابةَ الصحيحة: ${u.title}`, tag(i, 3))}
  ${sec(1, 'أضعُ دائرةً حولَ الكلمةِ المكتوبةِ كتابةً صحيحة', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">${u.choose.map((c, k) => `<div class="row" style="gap:2mm"><b style="align-self:center;color:#DB2777">${hd(k + 1)}</b>${sw(c, k + i).map(o => `<div class="cell" style="height:19mm;background:#FDF2F8">${NK(o, 22)}</div>`).join('')}</div>`).join('')}</div>`)}
  ${sec(2, 'أكتبُ الكلماتِ الصحيحةَ بخطٍّ جميل', `<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:6mm">${u.choose.map(() => lineBox(14)).join('')}</div>`)}
  ${sec(3, 'أكتبُ جملةً من عندي فيها كلمةٌ من الدرس', `${lineBox(13)}${lineBox(13)}`, 'grow')}
  ${MT.sami('أنتبه: الخطأ الشائع يشبه الصحيح كثيراً، فأقرأ الكلمة ببطء قبل أن أختار!')}`);
}
function understand(u, i) {
  const [title, , , qs, task] = u.text;
  return P(`${H(`أفهمُ النصّ: ${title}`, tag(i, 3))}
  ${sec(1, 'أُجيبُ بجملة كاملة', `<div style="display:flex;flex-direction:column;gap:2mm;height:100%;justify-content:space-around">${qs.map(q => `<div>${NK(cw(q), 21)}${lineBox(12)}</div>`).join('')}</div>`, 'grow')}
  ${sec(2, task, `<div class="row">${[0, 1, 2].map(() => '<div class="cell" style="height:20mm;background:#FFFBEA"></div>').join('')}</div>`)}
  ${sec(3, 'أتكلّمُ بالفصحى: أحكي النصّ لصديقي بكلماتي', '<div style="font-size:12.5pt;font-weight:700">حكيتُه كاملاً ☐ &nbsp; بالترتيب ☐ &nbsp; بجمل فصيحة ☐ &nbsp; استعملتُ كلمتين من النصّ ☐</div>')}`);
}
function review(units, k) {
  const pairs = shuffle(units.flatMap(u => u.choose.slice(0, 3)), k + 2).slice(0, 8);
  const words = shuffle(units.flatMap(u => u.words), k + 7).slice(0, 16);
  return P(`${H(`مراجعة: ${units.map(u => u.title).join(' · ')}`, `مراجعة ${hd(k)}`)}
  ${sec(1, 'أضعُ دائرةً حولَ الكتابةِ الصحيحة', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.6mm">${pairs.map((c, j) => `<div class="row" style="gap:2mm"><b style="align-self:center">${hd(j + 1)}</b>${sw(c, j + k).map(o => `<div class="cell" style="height:17mm;background:#FDF2F8">${NK(o, 21)}</div>`).join('')}</div>`).join('')}</div>`)}
  ${sec(2, 'أقرأُ الكلماتِ بطلاقة', `<div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:2.2mm;height:100%">${words.map(w => `<div class="cell" style="background:#FFFBEA">${NK(cw(w), 20)}</div>`).join('')}</div>`, 'grow')}
  <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>الاختيار: ..... من ${hd(8)}</span><span>القراءة: ..... من ${hd(16)}</span><span>توقيع المعلّم: .........</span></div>`);
}
function test(title, t, seed) {
  const pairs = U.map((u, i) => u.choose[(i + seed) % 6]);
  const tx = U[seed === 1 ? 0 : 9].text;
  return P(`${H(title, t)}
  ${sec(1, 'أضعُ دائرةً حولَ الكتابةِ الصحيحة', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.4mm">${pairs.map((c, j) => `<div class="row" style="gap:2mm"><b style="align-self:center">${hd(j + 1)}</b>${sw(c, j + seed).map(o => `<div class="cell" style="height:16mm">${NK(o, 20)}</div>`).join('')}</div>`).join('')}</div>`)}
  ${sec(2, `أقرأُ النصّ: ${tx[0]}`, `<div style="text-align:justify;line-height:2.3">${NK(cw(tx[2]), 19)}</div>`, 'grow', 'يسجّل المعلّم الزمن والأخطاء')}
  <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>الاختيار: ..... من ${hd(10)}</span><span>الزمن: ..... ثانية</span><span>الأخطاء: .....</span></div>`);
}

const EXP = [
  ['أُسْرَةٌ', 'أُسْرَةٌ سَعِيدَةٌ', 'أُسْرَةٌ سَعِيدَةٌ تَجْلِسُ', 'أُسْرَةٌ سَعِيدَةٌ تَجْلِسُ مَعًا فِي الْمَسَاءِ'],
  ['خَرُوفٌ', 'خَرُوفٌ صَغِيرٌ', 'خَرُوفٌ صَغِيرٌ يَرْعَى', 'خَرُوفٌ صَغِيرٌ يَرْعَى الْعُشْبَ قُرْبَ الرَّاعِي'],
  ['زَرَافَةٌ', 'زَرَافَةٌ طَوِيلَةٌ', 'زَرَافَةٌ طَوِيلَةٌ تَأْكُلُ', 'زَرَافَةٌ طَوِيلَةٌ تَأْكُلُ أَوْرَاقَ الشَّجَرِ الْعَالِيَةَ'],
  ['نَخْلَةٌ', 'نَخْلَةٌ عِرَاقِيَّةٌ', 'نَخْلَةٌ عِرَاقِيَّةٌ عَالِيَةٌ', 'نَخْلَةٌ عِرَاقِيَّةٌ عَالِيَةٌ تُعْطِينَا تَمْرًا لَذِيذًا'],
  ['نَحْلَةٌ', 'نَحْلَةٌ نَشِيطَةٌ', 'نَحْلَةٌ نَشِيطَةٌ تَطِيرُ', 'نَحْلَةٌ نَشِيطَةٌ تَطِيرُ بَيْنَ أَزْهَارِ الْحَدِيقَةِ'],
];
const COL = [['house', 'البيت'], ['sheep', 'الخروف'], ['giraffe', 'الزرافة'], ['palm', 'النخلة'], ['bee', 'النحلة']];
const IMAG = [
  ['star', 'لو فزتَ في مسابقة القراءة، ماذا تقول للجمهور؟', ['فُزْتُ', 'أَشْكُرُ', 'قِرَاءَةٌ', 'فَخُورٌ']],
  ['shell', 'وجدتَ صَدَفةً سحريّةً على الشاطئ. ماذا حدث؟', ['شَاطِئٌ', 'صَدَفَةٌ', 'فَجْأَةً', 'سِحْرِيَّةٌ']],
  ['bird', 'لو طار بك عصفورٌ فوق العراق، ماذا ترى؟', ['أَطِيرُ', 'دِجْلَةُ', 'نَخِيلٌ', 'أَرَى']],
  ['book', 'اكتبْ بطاقةَ عيدٍ لشخصٍ تحبّه.', ['عِيدٌ', 'مُبَارَكٌ', 'هَدِيَّةٌ', 'أُحِبُّكَ']],
  ['rose', 'زرتَ صديقك المريض. ماذا أخذتَ له؟ وماذا قلتَ؟', ['زُرْتُ', 'وَرْدَةٌ', 'شِفَاءٌ', 'دُعَاءٌ']],
];

async function build(out) {
  R.K.reset();
  const pages = R.front('المستوى الرابع', 'أكتبُ صحيحاً<br>وأقرأُ بطلاقة',
    `<div style="display:flex;gap:3mm;height:100%">${['أَ', 'ئ', 'ة', 'ى'].map((s, k) => `<div class="cell" style="flex:1;height:100%;background:${CC[k]}18;border-color:${CC[k]}">${NK(s, 40, `color:${CC[k]}`)}</div>`).join('')}</div>`,
    'الكتابة الصحيحة (الهمزات، التاء، الألف الليّنة، التنوين…) والقراءة الطليقة لنصوص أطول، مع الفهم والكلام بالفصحى والتعبير من الخيال',
    ['إملاء بيتيّ قصير: ٣ كلمات يوميّاً.', 'ابحثوا عن كلمات القاعدة في لافتات الشارع.', 'اقرؤوا النصّ بالتناوب ثمّ يحكيه الطفل.', 'دقيقة حكي بالفصحى قبل النوم.'],
    'يعالج هذا المستوى أخطاء الكتابة الشائعة ويرفع طلاقة القراءة. لكلّ درس: القاعدة بالأمثلة الملوّنة، ثمّ التصنيف، ثمّ اختيار الكتابة الصحيحة، ثمّ الإملاء، ثمّ نصّ طويل مع عدّاد القراءة وصفحة فهم، ثمّ سورة، ثمّ صفحة توسيع الجملة أو صفحة الخيال بالتناوب.',
    [['القاعدة أوّلاً', 'يقرأ التلميذ القاعدة بلغة بسيطة مع أمثلة ملوّنة في أعمدة.'], ['التصنيف', 'يكتب التلميذ الكلمات في أعمدتها ليثبّت القاعدة.'], ['الخطأ الشائع', 'يميّز التلميذ بين الكتابة الصحيحة والخطأ القريب منها.'], ['الإملاء', 'ثماني كلمات وجملتان من ملحق المعلّم.'], ['النصّ والعدّاد', 'نصّ أطول، ثلاث قراءات، وتسجيل الزمن والأخطاء.'], ['الخيال والفصحى', 'توسيع الجملة وصفحة الخيال بالتناوب.']],
    U.map(u => u.title), [...SHORT, 'المراجعة', 'الاختبار'], SHORT,
    [['اختيار الكتابة الصحيحة', '٥ من ٦ فأكثر'], ['الإملاء', '٨٠٪ صحيحة فأكثر'], ['قراءة النصّ', '٩٥٪ من الكلمات صحيحة'], ['الطلاقة', 'من ٤٥ كلمة في الدقيقة (الدرس ١) حتى ٦٥ (الدرس ١٠)'], ['الفهم', 'إجابات كاملة صحيحة عن ٣ أسئلة'], ['الفصحى', 'يحكي النصّ بجمل فصيحة مرتّبة']]);
  pages.push(test('الاختبار القبلي', 'قبل البدء', 1));
  U.forEach((u, i0) => {
    const i = i0 + 1;
    const [title, img, text] = u.text;
    pages.push(learn(u, i), sort(u, i), choose(u, i), R.dictation(tag(i, 2), u.title, u.dict, { boxes: 8, lines: 3 }),
      R.counterText(`أقرأ بطلاقة: ${title}`, tag(i, 3), text, img), understand(u, i), R.quran(tag(i, 5), ...QS[i0]));
    const k = Math.floor(i0 / 2);
    if (i % 2) pages.push(R.colourSpeak(`ألوّن وأتكلّم: ${COL[k][1]}`, tag(i, 4), COL[k][0], '', EXP[k], `أنظر إلى الصورة وأقول: «${EXP[k][3]}.» ثمّ أقول جملة من عندي.`));
    else pages.push(R.imagination(tag(i, 4), ...IMAG[k]));
    if (i === 3 || i === 6 || i === 10) pages.push(review(U.slice(i === 10 ? 6 : i - 3, i), i === 3 ? 1 : i === 6 ? 2 : 3));
  });
  pages.push(test('الاختبار البعدي', 'نهاية المستوى', 2), ...R.appendix());
  let pad = 0;
  while ((pages.length + 1) % 4) { const t = U[pad * 3 % 10].text; pages.push(R.counterText(`عدّاد القراءة: ${t[0]}`, 'طلاقة', t[2], t[1])); pad++; }
  pages.push(R.cert('المستوى الرابع', 'لإتقانه الكتابة الصحيحة والقراءة الطليقة والكلام بالفصحى', `<div class="cell" style="height:100%;background:#FFFBEA">${NK(cw('أَكْتُبُ صَحِيحًا وَأَقْرَأُ بِطَلَاقَةٍ'), 28)}</div>`));
  await R.render(pages, out);
  return pages.length;
}
module.exports = { build };
if (require.main === module) build(path.join(ROOT, 'output/level4-interior.pdf')).then(c => console.log('pages', c));

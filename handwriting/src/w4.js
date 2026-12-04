// «أكتب بجمال» — المستوى الرابع: الجمل والفقرات بخطّ النسخ + مدخل إلى خطّ الرقعة (٦٤ صفحة)
const path = require('path');
const { makeL } = require('./lkit');
const { renderPDF } = require('../../arabic-reading-levels/src/common');
const { L: L2, U: U2 } = require('./w2');
const { WD } = require('./w3');

const T = [
  { t: 'أسرتي', im: 'house', s: ['أحب أمي وأبي', 'أختي تساعد أمي', 'بيتنا جميل ونظيف'], p: 'أسرتي سعيدة. أبي يعمل بجد، وأمي تعتني بنا. نجلس معاً على المائدة.', st: ['أحب', 'أمي', 'في بيتنا'] },
  { t: 'مدرستي', im: 'book', s: ['مدرستي جميلة', 'أحترم معلمي', 'أحافظ على كتبي'], p: 'أذهب إلى مدرستي كل صباح. أتعلم القراءة والكتابة، وألعب مع أصدقائي.', st: ['مدرستي', 'معلمي', 'في الصف'] },
  { t: 'وطني العراق', im: 'tree', s: ['العراق وطني', 'نهر دجلة كبير', 'النخلة شجرة مباركة'], p: 'أحب وطني العراق. فيه نهران عظيمان: دجلة والفرات، وفيه نخيل كثير.', st: ['وطني', 'النخلة', 'نهر الفرات'] },
  { t: 'مدينتي كربلاء', im: 'van', s: ['أحب مدينتي كربلاء', 'في مدينتي بساتين', 'شوارع مدينتي نظيفة'], p: 'كربلاء مدينة جميلة. فيها بساتين النخيل، ويأتي إليها الزائرون من كل مكان.', st: ['مدينتي', 'في كربلاء', 'الزائرون'] },
  { t: 'الطبيعة', im: 'sun', s: ['الشمس ساطعة', 'السماء صافية', 'المطر ينزل من الغيم'], p: 'في الربيع تتفتح الأزهار، وتغرد العصافير على الأشجار. ما أجمل الطبيعة!', st: ['الشمس', 'في الربيع', 'العصفور'] },
  { t: 'الحيوانات', im: 'cow', s: ['القطة تشرب الحليب', 'الحصان يركض بسرعة', 'النحلة تصنع العسل'], p: 'في المزرعة حيوانات كثيرة. البقرة تعطينا الحليب، والدجاجة تعطينا البيض.', st: ['البقرة', 'الحصان', 'في المزرعة'] },
  { t: 'أخلاقي', im: 'hand', s: ['أقول شكرا', 'أساعد صديقي', 'أصدق في كلامي'], p: 'أنا تلميذ مؤدب. أسلم على من ألقاه، وأحترم الكبير، وأرحم الصغير.', st: ['أساعد', 'أحترم', 'أقول'] },
  { t: 'صحتي ونظافتي', im: 'apple', s: ['أغسل يدي بالصابون', 'أنظف أسناني كل يوم', 'آكل الفاكهة والخضار'], p: 'أهتم بنظافتي. أستحم وأقص أظافري، وأنام مبكراً لأصحو نشيطاً.', st: ['أغسل', 'آكل', 'أنام'] },
];
const RQ = U2.map(u => ({ t: u.t, ls: u.ls }));
const GOALS = [...T.map(u => `أكتب جملاً عن ${u.t} بخطّ النسخ`), 'أتعرّف خطّ الرقعة وأكتب حروفه'];
const W = makeL(4, GOALS);
const { P, H, glyphRow, textRow, hlw, pic, hd, MT, sami, tag, FIT_ROWS_JS, FACES } = W;
const X = require('./lpages')(W, 4);
const { C, box, stars, rubric } = X;
const NK = (t, pt, c = '#1E3A8A', fam = 'NaskhW') => `<span style="font-family:${fam};font-size:${pt}pt;color:${c};line-height:1.6">${t}</span>`;
const RQK = (t, pt, c = '#7C2D12') => NK(t, pt, c, 'Ruqaa');
const blanks = (n, h = 16, font = 'naskh') => Array.from({ length: n }, () => textRow('', { mode: 'blank', H: h, font })).join('');
const ruled = (n, gap = 10) => `<svg viewBox="0 0 172 ${n * gap + 2}" style="width:100%;height:${n * gap + 2}mm;display:block">${Array.from({ length: n }, (_, k) => `<line x1="1" x2="171" y1="${(k + 1) * gap}" y2="${(k + 1) * gap}" stroke="#93C5FD" stroke-width=".35"/>`).join('')}<line x1="168" x2="168" y1="0" y2="${n * gap + 2}" stroke="#FCA5A5" stroke-width=".35"/></svg>`;

// ===== وحدات النسخ: ٤ صفحات لكلّ موضوع
function naskhUnit(i) {
  const u = T[i], n = i + 1, c = C[i];
  return [
    P(`${H(`${u.t}: أتتبّع الجمل`, tag(n, 1))}
      ${sami('أكتبُ فوق الجملة الرماديّة، ثمّ أكتبها وحدي على السطر الفارغ. أترك مسافة إصبع بين الكلمات.')}
      ${u.s.map((s, k) => box(`الجملة ${hd(k + 1)}`, `${textRow(s, { mode: 'model', H: 17 })}${textRow(s, { mode: 'tonly', H: 17 })}${textRow('', { mode: 'blank', H: 17 })}`, c, k === 2 ? 'flex:1' : '')).join('')}`),
    P(`${H(`${u.t}: أنسخ الفقرة`, tag(n, 3))}
      ${sami('أقرأُ الفقرة، ثمّ أنسخها بخطّ النسخ على الأسطر. أبدأ الجملة الجديدة بعد النقطة.')}
      <div class="sec" style="padding:3mm 5mm;border-color:${c};text-align:justify">${NK(u.p, 24)}</div>
      ${box('أنسخُ الفقرة', blanks(7, 17), c, 'flex:1')}`),
    P(`${H(`${u.t}: أكتب بسرعة وجمال`, tag(n, 3))}
      ${sami('دقيقة الطلاقة: أنسخ الجملة بخطّ جميل أكثر من مرّة في دقيقة واحدة، ثمّ أعدّ الكلمات التي كتبتها.')}
      <div class="sec" style="padding:2mm 5mm;text-align:center;border-color:${c}">${NK(u.s[1], 28)}</div>
      ${[1, 2, 3].map(k => box(`المحاولة ${hd(k)}`, `${blanks(3, 13.5)}<div style="font-size:10.5pt;font-weight:700;text-align:left">عدد الكلمات: ........ &ensp; هل بقي خطّي جميلاً؟ ☐ نعم ☐ أحاول</div>`, c, k === 3 ? 'flex:1' : '')).join('')}`),
    P(`${H(`${u.t}: أكتب بنفسي`, tag(n, 5))}
      ${box('أكملُ الجملة بكلمات من عندي', u.st.map(w => `<div style="display:flex;align-items:center;gap:2mm"><div style="flex:1">${textRow(w, { mode: 'model', H: 18 })}</div></div>`).join(''), c)}
      ${box('أكتبُ جملتين عن الصورة', `<div style="display:flex;gap:4mm;align-items:center"><div style="width:44mm;height:44mm;flex:none">${pic(u.im, 'pic', true)}</div><div style="flex:1;min-width:0">${blanks(4, 17)}</div></div>`, c, 'flex:1;justify-content:center')}
      ${box('أراجعُ جملتي', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2mm;font-size:11.5pt;font-weight:700">${['كتبتُ على السطر', 'تركتُ مسافة بين الكلمات', 'وضعتُ النقاط', 'وضعتُ نقطة في آخر الجملة'].map(t => `<div style="display:flex;gap:2mm;align-items:center;border:.4mm solid #CBD5E1;border-radius:2.5mm;padding:1.4mm 2.4mm"><span style="width:5mm;height:5mm;border:.5mm solid #16A34A;border-radius:1mm;flex:none"></span>${t}</div>`).join('')}</div>`, '#16A34A')}`),
  ];
}
const notebook = (k, i) => P(`${H(`أكتب في دفتري ${hd(k)}`, 'أتقن')}
  ${sami('الآن أكتب على سطر واحد مثل دفتر المدرسة: الحروف تجلس على السطر، والجيم والعين والميم تنزل تحته قليلاً.')}
  <div class="sec" style="padding:2.5mm 5mm;text-align:justify">${NK(T[i].p, 22)}</div>
  ${box('أنسخُ الفقرة في الأسطر', ruled(13, 11), '#2563EB', 'flex:1')}`);

function naskhReview() {
  const c = '#B45309';
  return [
    P(`${H('مراجعة النسخ: إملاء منظور', 'مراجعة ١')}
      ${sami('أقرأُ الجمل جيّداً، ثمّ يخفيها المعلّم، وأكتبها من ذاكرتي بخطّ جميل.')}
      <div class="sec" style="padding:2.4mm 5mm;line-height:2">${[T[0].s[0], T[2].s[0], T[4].s[0], T[6].s[1]].map(s => NK(s + '.', 22)).join('&ensp;&ensp;')}</div>
      ${box('أكتبُ ما تذكّرته', blanks(8, 17), c, 'flex:1')}`),
    P(`${H('مراجعة النسخ: وحدي', 'مراجعة ١')}
      ${box('أكتبُ ثلاث جمل عن نفسي', blanks(6, 17), c, 'flex:1')}
      ${rubric(c)}`),
  ];
}

// ===== الرقعة
const ruqaaIntro = () => P(`${H('ما خطّ الرقعة؟', tag(9, 0))}
  ${sami('خطّ الرقعة خطّ سريع وجميل، نستعمله في الكتابة اليوميّة، أمّا النسخ فهو خطّ الكتب. ألاحظ الفرق!')}
  <table style="width:100%;border-collapse:separate;border-spacing:1.6mm;text-align:center">
    <tr style="font-weight:800;font-size:12pt"><td style="color:#1E3A8A">النسخ</td><td style="color:#7C2D12">الرقعة</td></tr>
    ${['مدرسة', 'شمس', 'كتاب', 'سمكة', 'قلم'].map(w => `<tr><td style="border:.4mm solid #DBEAFE;border-radius:2.5mm">${NK(w, 30)}</td><td style="border:.4mm solid #FED7AA;border-radius:2.5mm;background:#FFF7ED">${RQK(w, 30)}</td></tr>`).join('')}
  </table>
  ${box('ما الذي يميّز الرقعة؟', `<div style="font-size:12pt;line-height:1.9">• حروفها قصيرة ومتقاربة، وأكثرها يجلس على السطر، فهي أسرع في الكتابة.<br>• السين والشين تُكتبان غالباً دون أسنان.<br>• قد تُكتب النقطتان شرطة صغيرة، والنقاط الثلاث مثل قوس صغير.<br>• نتعلّمها بعد أن نتقن النسخ، ونكتب بها ببطء أوّلاً.</div>`, '#7C2D12', 'flex:1')}`);

function ruqaaFamily(i) {
  const u = RQ[i], ls = [...u.ls], c = '#7C2D12';
  return P(`${H(`الرقعة: ${u.t}`, tag(9, 1))}
    <div style="display:flex;justify-content:space-around;align-items:center" class="sec">${ls.map(ch => `<div style="text-align:center"><div style="font-size:10.5pt;font-weight:700;color:#475569">${L2[ch][0]}</div>${RQK(ch, 34)}</div>`).join('')}</div>
    ${box('أتتبّعُ الحروف بالرقعة', `<div style="display:flex;flex-direction:column;gap:.4mm">${ls.map(ch => glyphRow(ch, { mode: 'fade', H: ls.length > 4 ? 18 : 20, font: 'ruqaa', gap: 0.5 })).join('')}</div>`, c)}
    ${box('أكتبُ الكلمات بالرقعة', `<div style="display:flex;flex-direction:column;gap:.4mm">${ls.slice(0, 3).map(ch => textRow(WD[ch][0], { mode: 'fade', H: 18, font: 'ruqaa' })).join('')}</div>`, c, 'flex:1')}`);
}
const RW = [['قلم', 'كتاب', 'دفتر', 'مدرسة', 'معلم', 'صديق'], ['شمس', 'قمر', 'نجمة', 'سماء', 'غيمة', 'مطر'], ['أسد', 'فيل', 'حصان', 'قطة', 'عصفور', 'سمكة']];
const ruqaaWords = k => P(`${H(`الرقعة: كلمات ${hd(k + 1)}`, tag(9, 3))}
  ${sami('أكتبُ فوق الكلمة الرماديّة بخطّ الرقعة، ثمّ أكتبها وحدي. أكتب ببطء، ولا أرفع القلم في وسط الكلمة.')}
  ${box('كلمات بالرقعة', `<div style="display:flex;flex-direction:column;gap:.4mm">${RW[k].map(w => textRow(w, { mode: 'fade', H: 19, font: 'ruqaa' }) + textRow('', { mode: 'blank', H: 15, font: 'ruqaa' })).join('')}</div>`, '#7C2D12', 'flex:1')}`);
const RS = [[T[0].s[0], T[1].s[0], T[2].s[0]], [T[4].s[0], T[4].s[1], T[5].s[2]], [T[6].s[1], T[7].s[1], T[1].s[1]], ['العلم نور', 'النظافة من الإيمان', 'أحب لغتي العربية']];
const ruqaaSent = k => P(`${H(`الرقعة: جمل ${hd(k + 1)}`, tag(9, 4))}
  ${sami('أكتبُ الجملة بخطّ الرقعة: فوق الرماديّ أوّلاً، ثمّ وحدي.')}
  ${RS[k].map((s, j) => box(`الجملة ${hd(j + 1)}`, `${textRow(s, { mode: 'model', H: 17, font: 'ruqaa' })}${textRow(s, { mode: 'tonly', H: 17, font: 'ruqaa' })}${textRow('', { mode: 'blank', H: 17, font: 'ruqaa' })}`, '#7C2D12', j === 2 ? 'flex:1' : '')).join('')}`);
const compare = k => P(`${H(k ? 'أحوّل من الرقعة إلى النسخ' : 'أحوّل من النسخ إلى الرقعة', tag(9, 5))}
  ${sami(k ? 'أقرأُ الجملة المكتوبة بالرقعة، ثمّ أكتبها بخطّ النسخ.' : 'أقرأُ الجملة المكتوبة بالنسخ، ثمّ أكتبها بخطّ الرقعة.')}
  ${(k ? RS[3] : RS[1]).concat(k ? [T[3].s[0]] : [T[0].s[2]]).map(s => `<div class="sec" style="padding:1.6mm 4mm"><div style="text-align:center">${k ? RQK(s, 24) : NK(s, 24)}</div>${textRow('', { mode: 'blank', H: 17, font: k ? 'naskh' : 'ruqaa' })}${textRow('', { mode: 'blank', H: 17, font: k ? 'naskh' : 'ruqaa' })}</div>`).join('')}`);
const RRUB = ['يكتب حروف الرقعة بشكلها الصحيح', 'يكتب الحروف على السطر', 'يصل الكلمة دون أن يرفع القلم', 'يكتب بسرعة مناسبة', 'يحافظ على وضوح الخطّ'];
const ruqaaReview = () => [
  P(`${H('مراجعة الرقعة: أنسخ', 'مراجعة ٢')}
    ${sami('أنسخُ كلّ كلمة بخطّ الرقعة في المستطيل بجانبها.')}
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:2.2mm;flex:1;min-height:0">${RW.flat().slice(0, 16).concat(['وطني', 'بيتي']).map(w => `<div class="sec" style="display:flex;flex-direction:row;align-items:center;gap:2mm;padding:1mm 2.4mm;min-height:0"><div style="width:32mm;text-align:center;flex:none">${RQK(w, 24)}</div><div style="flex:1;align-self:stretch;border-bottom:.5mm solid #94A3B8"></div></div>`).join('')}</div>`),
  P(`${H('مراجعة الرقعة: وحدي', 'مراجعة ٢')}
    ${box('أكتبُ بالرقعة: اسمي، واسم مدرستي، وجملة أحبّها', blanks(6, 17, 'ruqaa'), '#7C2D12', 'flex:1')}
    ${rubric('#7C2D12', RRUB)}`),
];
const card = () => P(`${H('بطاقة بخطّ الرقعة', tag(9, 5))}
  ${sami('أصمّمُ بطاقة شكر لمعلّمي أو لأمّي: أكتبها بخطّ الرقعة، ثمّ أزيّنها بالألوان.')}
  <div class="sec" style="flex:1;border:2mm double #D97706;border-radius:6mm;padding:6mm;display:flex;flex-direction:column;gap:3mm;align-items:center">
    <div style="display:flex;gap:6mm;height:30mm">${['rose', 'star', 'flower'].map(id => `<div style="width:30mm">${pic(id, 'pic', true)}</div>`).join('')}</div>
    ${RQK('شكراً لك', 40, '#B45309')}
    <div style="width:100%">${blanks(6, 18, 'ruqaa')}</div>
    <div style="align-self:flex-start;font-size:13pt;font-weight:700">التوقيع: ....................</div></div>`);

function front() {
  return [
    X.title('أكتبُ الجمل بالنسخ وأتعرّف الرقعة', `<div style="display:flex;gap:6mm;justify-content:center;align-items:center">${NK('أكتب بجمال', 34)}${RQK('أكتب بجمال', 34)}</div>`, ['monkey', 'book', 'pen']),
    X.guide('ينتقل طفلكم من الكلمة إلى <b>الجملة والفقرة بخطّ النسخ</b>: الكتابة على السطر، والمسافات المتساوية، وعلامات الترقيم، و<b>الكتابة بسرعة دون أن يفسد الخطّ</b>. ثمّ يتعرّف في الجزء الثاني <b>خطّ الرقعة</b>، خطّ الكتابة اليوميّة، حرفاً فكلمةً فجملة.',
      [['أتتبّع', 'ثلاث جمل في كلّ موضوع: فوق الرماديّ، ثمّ وحده.'], ['أتقن', 'نسخ فقرة، ودقيقة الطلاقة لقياس السرعة مع الجمال.'], ['أبدع', 'يكمل الجمل ويكتب عن صورة من عنده.'], ['ألعب', 'بطاقة شكر يكتبها بخطّ الرقعة ويزيّنها.']],
      ['في «دقيقة الطلاقة» نسجّل عدد الكلمات في كلّ محاولة؛ الهدف أن يزيد العدد ويبقى الخطّ واضحاً.', 'نبدأ الرقعة بعد إتقان النسخ، ولا نستعجل السرعة في أوّلها.', 'صفحة في اليوم تكفي، والمدح قبل التصحيح.', 'في صفحات المراجعة جدول تقييم: نعيد تدريب ما «يحتاج دعماً».']),
    P(`${H('قواعد الجملة الجميلة', 'قبل البدء')}
      ${sami('خمس قواعد تجعل كتابتي جميلة وسهلة القراءة.')}
      <div style="display:flex;flex-direction:column;gap:2.4mm;flex:1">${[['أكتب على السطر', 'الحروف تجلس على السطر، وبعضها ينزل تحته قليلاً.', 'العراق وطني'], ['مسافة إصبع بين الكلمات', 'لا ألصق الكلمات، ولا أبعدها كثيراً.', 'أحب أمي وأبي'], ['حجم متساوٍ', 'لا أكبّر حرفاً وأصغّر آخر.', 'مدرستي جميلة'], ['النقاط في مكانها', 'أضع نقاط الكلمة بعد أن أنتهي منها.', 'نهر دجلة كبير'], ['علامات الترقيم', 'النقطة (.) في آخر الجملة، والفاصلة (،) بين الجمل القصيرة، وعلامة السؤال (؟).', 'هل تحب الكتابة؟']].map(([t, d, s], k) => `<div class="sec" style="display:flex;flex-direction:row;align-items:center;gap:3mm;padding:2mm 3mm;border-color:${C[k]};flex:1"><b style="flex:none;width:9mm;height:9mm;border-radius:50%;background:${C[k]};color:#fff;font-size:14pt;display:flex;align-items:center;justify-content:center">${hd(k + 1)}</b><div style="flex:1"><b style="font-size:13pt">${t}</b><div style="font-size:11pt">${d}</div></div><div style="width:60mm;flex:none;text-align:center">${NK(s, 22)}</div></div>`).join('')}</div>`),
    X.beforeAfter('قبل', baRows(), 'أنسخُ الجمل كما أستطيع اليوم، ونقارن في آخر الكتاب!'),
  ];
}
const baRows = () => ['أحب وطني العراق', 'مدرستي جميلة ونظيفة', 'الشمس ساطعة في السماء'].map(s => `<div style="text-align:center">${NK(s, 22)}</div>${textRow('', { mode: 'blank', H: 17 })}${textRow('', { mode: 'blank', H: 17 })}`).join('');

if (require.main === module) (async () => {
  const pages = [...front()];
  for (let i = 0; i < 8; i++) {
    pages.push(...naskhUnit(i));
    if (i === 3) pages.push(notebook(1, 3));
  }
  pages.push(notebook(2, 7), ...naskhReview());
  pages.push(ruqaaIntro());
  for (let i = 0; i < 7; i++) pages.push(ruqaaFamily(i));
  pages.push(ruqaaWords(0), ruqaaWords(1), ruqaaWords(2));
  for (let k = 0; k < 4; k++) pages.push(ruqaaSent(k));
  pages.push(compare(0), compare(1), ...ruqaaReview(), card(), X.myName('ruqaa'));
  pages.push(X.beforeAfter('بعد', baRows()), X.starChart([...T, { t: 'خطّ الرقعة' }], (u, i) => i < 8 ? u.s[0] : `<span style="font-family:Ruqaa">أكتب بجمال</span>`),
    X.certificate('وإتقانه كتابة الجمل بخطّ النسخ، وتعرّفه خطّ الرقعة', `<div style="text-align:center">${RQK('أكتب بجمال', 30)}</div>`));
  pages[pages.length - 1] += FIT_ROWS_JS;
  console.log('pages', pages.length);
  await renderPDF(pages, path.resolve(__dirname, '../output/write4-interior.pdf'), { css: MT.CSS + FACES + '.page>.sec:not([style*="flex:1"]){flex:none}' });
})();

// «أقرأ بثقة» — المستوى الثالث (ملوّن): من الجملة إلى النصّ والفهم
const path = require('path');
const { makeR, NK, cw, P2, hd, shuffle, sec, MT } = require('./rkit');
const { T, S1, S2, S3, S4, S5, S6, PRE, QS } = require('./level3');
const POST = { title: 'الْخَرُوفُ', img: 'sheep', text: 'فِي الْمَزْرَعَةِ خَرُوفٌ أَبْيَضُ. صُوفُهُ نَاعِمٌ وَكَثِيفٌ. يَأْكُلُ الْعُشْبَ الْأَخْضَرَ. يَلْعَبُ مَعَهُ الْأَطْفَالُ فِي الْمَسَاءِ.', qs: ['أَيْنَ يَعِيشُ الْخَرُوفُ؟', 'كَيْفَ صُوفُ الْخَرُوفِ؟', 'مَاذَا يَأْكُلُ الْخَرُوفُ؟', 'مَتَى يَلْعَبُ مَعَهُ الْأَطْفَالُ؟'] };
const ROOT = path.resolve(__dirname, '..');

const SK = ['الجملة القصيرة', 'الجملة الأطول', 'أسئلة الفهم', 'علامات الترقيم', 'أقرأ وأرسم', 'هُوَ وَهِيَ'];
const GROUPS = [0, 1, 2, 3, 4].map(g => T.slice(g * 4, g * 4 + 4).map(t => t.title.replace(/[ً-ْ]/g, '')).join('، '));
const GOALS = [
  'أقرأ جملة قصيرة وأفهمها', 'أقرأ جملة أطول وأرتّب كلماتها', 'أجيب عن: مَنْ؟ مَتَى؟ أَيْنَ؟', 'أقرأ بالنبرة المناسبة لعلامة الترقيم',
  'أقرأ الجملة وأرسم معناها', 'أميّز الفعل مع هُوَ وهِيَ',
  ...[1, 2, 3, 4, 5].map(g => `أقرأ النصّ بطلاقة وأفهمه (النصوص ${hd(g * 4 - 3)}–${hd(g * 4)})`),
];
const R = makeR(3, GOALS);
const { P, H, tag } = R;
const lineBox = (h = 12) => `<div style="border-bottom:.5mm solid #111;height:${h}mm"></div>`;
const chip = (w, pt = 22, c = '#F59E0B', bg = '#FFFBEA') => `<span style="border:.5mm solid ${c};background:${bg};border-radius:3mm;padding:0 4mm">${NK(cw(w), pt)}</span>`;
const wc = t => t.replace(/[.:؟!،]/g, '').split(/\s+/).filter(Boolean).length;

// ---------- القسم الأوّل: مهارات الجملة ----------
function sentencePages() {
  const out = [];
  const ms = shuffle(S1.match.map(m => m[1]), 3);
  out.push(P(`${H('أقرأ الجملة وأصلها بالصورة', tag(1, 1))}
  ${sec(1, 'أقرأُ ثمّ أصلُ بخطّ', `<div style="display:grid;grid-template-columns:1fr 22mm 42mm;grid-auto-rows:1fr;row-gap:3mm;height:100%">${S1.match.map((m, i) => `
    <div class="cell" style="background:#FFFBEA">${NK(cw(ms[i]), 28)}</div><div style="display:flex;justify-content:space-between;align-items:center;padding:0 2mm;color:#1E3A8A"><b>●</b><b>●</b></div><div class="cell" style="padding:1.5mm">${P2(m[0])}</div>`).join('')}</div>`, 'grow')}
  ${R.K.parent('اطلبوا من الطفل جملة من كلمتين عن كلّ شيء يراه: «الْبَابُ مَفْتُوحٌ».')}`));
  out.push(P(`${H('أكمل الجملة بكلمة من الصندوق', tag(1, 3))}
  <div class="sec" style="display:flex;flex-wrap:wrap;gap:3mm;justify-content:center;padding:4mm;background:#F5F3FF;border-color:#7C3AED">${shuffle(S1.complete.map(c => c[1]), 2).map(w => chip(w, 24, '#7C3AED', '#fff')).join('')}</div>
  ${sec(1, 'أكتبُ الكلمةَ المناسبةَ', `<div style="display:flex;flex-direction:column;gap:3mm;height:100%">${S1.complete.map(([a], i) => `<div class="cell" style="flex:1;justify-content:flex-start;gap:5mm;padding:0 6mm"><b style="color:#7C3AED">${hd(i + 1)}</b>${NK(cw(a), 28)}<span style="width:62mm;border-bottom:.5mm dashed #111;height:13mm"></span>${NK('.', 28)}</div>`).join('')}</div>`, 'grow')}`));
  out.push(P(`${H('أقرأ جملاً أطول', tag(2, 1))}
  ${sec(1, 'أقرأُ كلّ جملة ثلاث مرّات', `<div style="display:flex;flex-direction:column;gap:3mm;height:100%">${S2.map(s => `<div class="cell" style="flex:1;justify-content:space-between;padding:0 6mm">${NK(cw(s), 28)}<span style="font-size:13pt;letter-spacing:1mm;color:#16A34A">☐☐☐</span></div>`).join('')}</div>`, 'grow')}
  ${R.K.parent('اقرؤوا الجملة أوّلاً بصوت واضح، ثمّ يقرؤها الطفل وهو يتتبّع الكلمات بإصبعه.')}`));
  out.push(P(`${H('أرتّب الكلمات لأكوّن جملة', tag(2, 3))}
  ${sec(1, 'أرتّبُ ثمّ أكتبُ الجملة', `<div style="display:flex;flex-direction:column;gap:3mm;height:100%;justify-content:space-between">${S2.slice(0, 5).map((s, i) => {
    const ws = shuffle(s.replace('.', '').split(' '), i + 4);
    return `<div><div class="row" style="justify-content:flex-start;gap:3mm">${ws.map(w => `<span style="border:.5mm dashed #2563EB;background:#EFF6FF;border-radius:3mm;padding:0 4mm">${NK(cw(w), 22)}</span>`).join('')}</div>${lineBox(14)}</div>`;
  }).join('')}</div>`, 'grow')}`));
  out.push(P(`${H('أسئلة: مَنْ؟ مَتَى؟ أَيْنَ؟', tag(3, 2))}
  <div class="row"><div class="cell" style="flex:0 0 46mm;height:46mm;padding:2mm">${P2('ball')}</div>${sec(1, 'أقرأُ', `<div style="line-height:2.3">${NK(cw(S3.text), 25)}</div>`, 'grow')}</div>
  ${sec(2, 'أُجيبُ بجملة', `<div style="display:flex;flex-direction:column;gap:1.5mm">${S3.qs.map(q => `<div>${NK(q, 21)}${lineBox(11)}</div>`).join('')}</div>`, 'grow')}`));
  const ans = shuffle(S3.match.map(m => m[1]), 6);
  out.push(P(`${H('أصل كلمة السؤال بجوابها', tag(3, 3))}
  ${sec(1, 'أقرأُ وأصلُ بخطّ', `<div style="display:grid;grid-template-columns:42mm 1fr 62mm;grid-auto-rows:1fr;row-gap:3mm;height:100%">${S3.match.map((m, i) => `<div class="cell" style="background:${MT.UNIT_COLORS[i]}22;border-color:${MT.UNIT_COLORS[i]}">${NK(m[0], 30)}</div><div style="display:flex;justify-content:space-between;align-items:center;padding:0 3mm;color:#1E3A8A"><b>●</b><b>●</b></div><div class="cell">${NK(cw(ans[i]), 26)}</div>`).join('')}</div>`, 'grow')}
  ${R.K.parent('بعد أيّ حكاية اسألوا الطفل: مَنْ؟ أَيْنَ؟ مَتَى؟ مَاذَا حَدَثَ؟')}`));
  out.push(P(`${H('علامات الترقيم', tag(4, 1))}
  <div class="row">${S4.marks.map(([m, nm, use, ex], i) => `<div class="cell" style="flex-direction:column;height:74mm;gap:2mm;padding:3mm;background:${['#EFF6FF', '#FEF3C7', '#FCE7F3'][i]};border-color:${['#2563EB', '#D97706', '#DB2777'][i]}"><span style="font-size:64pt;font-weight:900;line-height:1;color:${['#2563EB', '#D97706', '#DB2777'][i]}">${m}</span><b style="font-size:13pt">${nm}</b><span style="font-size:10.5pt">${use}</span>${NK(cw(ex), 20)}</div>`).join('')}</div>
  ${sec(1, 'أقرأُ بالنبرة المناسبة', `<div style="display:flex;flex-direction:column;gap:2.5mm;height:100%">${S4.ex.slice(0, 6).map(([s, m]) => `<div class="cell" style="flex:1">${NK(cw(s + m), 26)}</div>`).join('')}</div>`, 'grow', 'السؤال بنبرة سؤال، والتعجّب بنبرة دهشة')}`));
  out.push(P(`${H('أضع علامة الترقيم المناسبة', tag(4, 3))}
  ${sec(1, 'أضعُ ( . ) أو ( ؟ ) أو ( ! )', `<div style="display:flex;flex-direction:column;gap:2.5mm;height:100%">${S4.ex.map(([s], i) => `<div class="cell" style="flex:1;justify-content:flex-start;gap:5mm;padding:0 6mm"><b style="color:#DB2777">${hd(i + 1)}</b>${NK(cw(s), 26)}<span style="width:13mm;height:13mm;border:.5mm solid #DB2777;border-radius:2mm;margin-right:auto;background:#FCE7F3"></span></div>`).join('')}</div>`, 'grow')}`));
  [0, 4].forEach(st => out.push(P(`${H('أقرأ وأرسم', tag(5, 4))}
  <div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4mm;flex:1;min-height:0">${S5.slice(st, st + 4).map((s, k) => `<div class="sec" style="display:flex;flex-direction:column;border-color:${MT.UNIT_COLORS[st + k]}">${NK(cw(s), 21)}<div style="flex:1;border:.4mm dashed ${MT.UNIT_COLORS[st + k]};border-radius:3mm;margin-top:2mm;background:#fff"></div></div>`).join('')}</div>
  ${MT.sami('أقرأ الجملة جيّداً، وأرسم كلّ ما فيها: العدد واللون والمكان!')}`)));
  out.push(P(`${H('هُوَ وَهِيَ', tag(6, 1))}
  ${sec(1, 'أقرأُ وأُلاحظُ الحرفَ الأوّل من الفعل', `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm;height:100%">${S6.pairs.map(([a, b]) => `<div class="cell" style="background:#EFF6FF;border-color:#2563EB">${NK(cw(a).replace(/(يَ)/, '<u>$1</u>'), 28)}</div><div class="cell" style="background:#FCE7F3;border-color:#DB2777">${NK(cw(b), 28)}</div>`).join('')}</div>`, 'grow')}
  ${MT.sami('مع «هُوَ» يبدأ الفعل بالياء: يَكْتُبُ. ومع «هِيَ» يبدأ بالتاء: تَكْتُبُ.')}`));
  out.push(P(`${H('أختار الفعل المناسب', tag(6, 3))}
  ${sec(1, 'أضعُ دائرةً حولَ الفعلِ المناسب', `<div style="display:flex;flex-direction:column;gap:3mm;height:100%">${S6.choose.map(([s, a, b, o], i) => `<div class="cell" style="flex:1;gap:4mm">${NK(cw(s), 26)}${(i % 2 ? [b, a] : [a, b]).map(v => chip(v, 24, '#7C3AED', '#F5F3FF')).join('<b>/</b>')}${NK(cw(o), 26)}</div>`).join('')}</div>`, 'grow')}`));
  return out;
}

// ---------- القسم الثاني: النصوص ----------
function textA(t, i, u) {
  const text = t.text.join(' ');
  return P(`${H(`أقرأ: ${t.title}`, tag(u, 1))}
  <div class="row" style="height:46mm">
    <div class="cell" style="flex:0 0 52mm;padding:2mm">${P2(t.img)}</div>
    ${sec('✦', 'كلماتٌ جديدة: أقرؤها قبل النصّ', `<div class="row" style="height:24mm">${t.vocab.map(v => `<div class="cell" style="background:#FFFBEA">${NK(cw(v), 22)}</div>`).join('')}</div>`, 'grow')}
  </div>
  ${sec(1, `النصّ ${hd(i)}`, `<div style="height:100%;display:flex;align-items:center"><div style="line-height:2.7;text-align:justify">${NK(cw(text), text.length > 190 ? 30 : 33)}</div></div>`, 'grow', `عدد الكلمات: ${hd(wc(text))}`)}
  ${sec(2, 'عدّاد القراءة: أقرأ ثلاث مرّات وأسجّل زمني', `<div class="row">${[1, 2, 3].map(k => `<div class="cell" style="height:13mm;font-size:11pt;font-weight:800;background:#FDF2F8">القراءة ${hd(k)}: ..... ثانية · أخطاء: ....</div>`).join('')}</div>`)}
  ${R.K.parent('اقرؤوا النصّ مع الطفل بالتناوب: جملة لكم وجملة له، ثمّ يقرؤه وحده.')}`);
}
function textB(t, i, u) {
  const opts = shuffle(t.mcq[1], i + 2);
  const ord = shuffle(t.order, i + 1);
  return P(`${H(`أفهم النصّ: ${t.title}`, tag(u, 3))}
  ${sec(1, 'أضعُ دائرةً حولَ الإجابةِ الصحيحة', `${NK(cw(t.mcq[0]), 22)}<div class="row" style="margin-top:2mm">${opts.map(o => `<div class="cell" style="height:18mm;background:#EFF6FF">${NK(cw(o), 20)}</div>`).join('')}</div>`)}
  ${sec(2, 'أضعُ ( ✓ ) أمامَ الصحيحِ و( ✗ ) أمامَ الخطأ', `<div style="display:flex;flex-direction:column;gap:2.5mm">${t.tf.map(([s]) => `<div class="cell" style="height:17mm;justify-content:space-between;padding:0 5mm">${NK(cw(s), 21)}<span style="width:11mm;height:11mm;border:.5mm solid #16A34A;border-radius:2mm;background:#F0FDF4"></span></div>`).join('')}</div>`)}
  ${sec(3, 'أرتّبُ الأحداثَ بالأرقام ١ ، ٢ ، ٣', `<div style="display:flex;flex-direction:column;gap:2.5mm">${ord.map(s => `<div class="cell" style="height:17mm;justify-content:flex-start;gap:5mm;padding:0 5mm"><span style="width:11mm;height:11mm;border:.5mm solid #D97706;border-radius:50%;flex:none;background:#FFFBEA"></span>${NK(cw(s), 21)}</div>`).join('')}</div>`)}
  ${sec(4, 'أُجيبُ بجملة كاملة', `${NK(cw(t.open), 21)}${lineBox(13)}`, 'grow')}`);
}
function test(title, t, d) {
  return P(`${H(title, t)}
  <div class="row"><div class="cell" style="flex:0 0 48mm;height:48mm;padding:2mm">${P2(d.img)}</div>
    ${sec(1, `أقرأُ: ${d.title}`, `<div style="line-height:2.3">${NK(cw(d.text), d.text.length > 100 ? 20 : 23)}</div>`, 'grow')}</div>
  ${sec(2, 'أُجيبُ', `<div style="display:flex;flex-direction:column;gap:2mm">${d.qs.map(q => `<div>${NK(cw(q), 20)}${lineBox(11)}</div>`).join('')}</div>`, 'grow')}
  ${sec(3, 'أتكلّمُ بالفصحى: أحكي النصّ بكلماتي', '<div style="font-size:12pt;font-weight:700">حكاه كاملاً ☐ &nbsp; بالترتيب ☐ &nbsp; بجمل فصيحة ☐</div>')}
  <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:3mm">
    <span>زمن القراءة: ...... ثانية</span><span>الأخطاء: ......</span><span>الفهم: ...... من ${hd(4)}</span></div>`);
}

const EXP = [
  ['قِطَّةٌ', 'قِطَّةٌ صَغِيرَةٌ', 'قِطَّةٌ صَغِيرَةٌ تَلْعَبُ', 'قِطَّةٌ صَغِيرَةٌ تَلْعَبُ بِالْكُرَةِ فِي الْبَيْتِ'],
  ['سَمَكَةٌ', 'سَمَكَةٌ مُلَوَّنَةٌ', 'سَمَكَةٌ مُلَوَّنَةٌ تَسْبَحُ', 'سَمَكَةٌ مُلَوَّنَةٌ تَسْبَحُ فِي نَهْرِ دِجْلَةَ'],
  ['نَحْلَةٌ', 'نَحْلَةٌ نَشِيطَةٌ', 'نَحْلَةٌ نَشِيطَةٌ تَجْمَعُ', 'نَحْلَةٌ نَشِيطَةٌ تَجْمَعُ الرَّحِيقَ مِنَ الْأَزْهَارِ'],
  ['جَمَلٌ', 'جَمَلٌ صَبُورٌ', 'جَمَلٌ صَبُورٌ يَحْمِلُ', 'جَمَلٌ صَبُورٌ يَحْمِلُ الْمَاءَ فِي الصَّحْرَاءِ'],
  ['سُلَحْفَاةٌ', 'سُلَحْفَاةٌ بَطِيئَةٌ', 'سُلَحْفَاةٌ بَطِيئَةٌ تَمْشِي', 'سُلَحْفَاةٌ بَطِيئَةٌ تَمْشِي وَلَا تَتَوَقَّفُ أَبَدًا'],
];
const COL = [['cat', 'القِطَّة'], ['fish', 'السَّمَكة'], ['bee', 'النَّحلة'], ['camel', 'الجَمَل'], ['turtle', 'السُّلحفاة']];
const IMAG = [
  ['book', 'لو دخلتَ إلى داخل كتابك المفضّل، مَن تقابل هناك؟', ['قَابَلْتُ', 'صَدِيقٌ', 'مُغَامَرَةٌ', 'سَعِيدٌ']],
  ['fish', 'تخيّلْ أنّك سمكةٌ في نهر دجلة. ماذا ترى تحت الماء؟', ['أَسْبَحُ', 'النَّهْرُ', 'أَرَى', 'جَمِيلٌ']],
  ['bee', 'لو صرتَ نحلةً ليومٍ واحد، كيف تقضي يومك؟', ['أَطِيرُ', 'زَهْرَةٌ', 'عَسَلٌ', 'نَشِيطٌ']],
  ['camel', 'لو سافرتَ على جملٍ في الصحراء، إلى أين تذهب؟', ['الصَّحْرَاءُ', 'رِمَالٌ', 'نُجُومٌ', 'بَعِيدًا']],
  ['star', 'لو كتبتَ رسالةً إلى معلّمك، ماذا تقول له؟', ['شُكْرًا', 'مُعَلِّمِي', 'أُحِبُّ', 'تَعَلَّمْتُ']],
];

async function build(out) {
  R.K.reset();
  const pages = R.front('المستوى الثالث', 'من الجملة<br>إلى النصّ والفهم',
    `<div style="display:flex;flex-direction:column;gap:3mm;height:100%;justify-content:center">${['ذَهَبَ سَمِيرٌ إِلَى الْمَدْرَسَةِ.', 'مَا أَجْمَلَ الْوَرْدَةَ!'].map(s => `<div class="cell" style="flex:1;background:#FFFBEA">${NK(cw(s), 26)}</div>`).join('')}</div>`,
    'قراءة الجملة ثمّ النصّ القصير بطلاقة وفهم، مع علامات الترقيم، وتوسيع الجملة، والكلام بالفصحى، والتعبير من الخيال',
    ['اسألوا بعد كلّ حكاية: مَنْ؟ أَيْنَ؟ مَتَى؟', 'اقرؤوا بالتناوب: جملة لكم وجملة له.', 'لعبة «أطِلِ الجملة»: كلّ واحد يضيف كلمة.', 'دقيقة حكي بالفصحى قبل النوم.'],
    'ينقل هذا المستوى التلميذ من قراءة الجملة إلى قراءة النصّ وفهمه. القسم الأوّل ستّ مهارات للجملة، والقسم الثاني عشرون نصّاً قصيراً: لكلّ نصّ صفحة قراءة مع عدّاد الطلاقة وصفحة فهم. وبعد كلّ نصّين إملاء وسورة قصيرة، وبعد كلّ أربعة نصوص صفحة توسيع وتلوين وصفحة خيال.',
    [['ألوان الحركات', 'الحركات ملوّنة في كلّ الكتاب لتساعد التلميذ على القراءة الصحيحة.'], ['الكلمات الجديدة أوّلاً', 'يقرأ التلميذ كلمات النصّ الصعبة قبل النصّ.'], ['عدّاد الطلاقة', 'ثلاث قراءات للنصّ، والهدف تحسّن الزمن والأخطاء.'], ['أسئلة الفهم', 'اختيار، صواب وخطأ، ترتيب أحداث، سؤال مفتوح.'], ['توسيع الجملة', 'من كلمة واحدة إلى جملة طويلة بالتدريج.'], ['الخيال والفصحى', 'يتكلّم التلميذ قبل أن يكتب.']],
    [...SK, ...GROUPS.map((g, k) => `النصوص ${hd(k * 4 + 1)}–${hd(k * 4 + 4)}`)],
    [...SK.slice(0, 6), 'نصوص ١', 'نصوص ٢', 'نصوص ٣', 'نصوص ٤', 'نصوص ٥', 'الاختبار'],
    T.map((t, k) => `ن${hd(k + 1)}`),
    [['قراءة الجملة', 'تقرأ دون خطأ من المحاولة الثانية'], ['قراءة النصّ', '٩٥٪ من الكلمات صحيحة'], ['الطلاقة', 'من ٣٠ كلمة في الدقيقة (أوّل النصوص) حتى ٥٠ (آخرها)'], ['الفهم', '٤ من ٥ أسئلة صحيحة'], ['الإملاء', '٨٠٪ صحيحة فأكثر'], ['الفصحى', 'يحكي النصّ بجمل فصيحة مرتّبة']]);
  pages.push(test('الاختبار القبلي', 'قبل البدء', PRE), ...sentencePages());
  let q = 0;
  T.forEach((t, i) => {
    const u = 7 + Math.floor(i / 4);
    pages.push(textA(t, i + 1, u), textB(t, i + 1, u));
    if (i % 2 === 1) {
      const a = T[i - 1];
      pages.push(R.dictation(tag(u, 2), `${a.title} و${t.title}`, [...shuffle([...a.vocab, ...t.vocab], i).slice(0, 4), a.text[0], a.text[2], t.text[0], t.text[2]], { boxes: 4, lines: 4 }));
      pages.push(R.quran(tag(u, 5), ...QS[q])); q++;
    }
    if (i % 4 === 3) {
      const g = (i + 1) / 4 - 1;
      pages.push(R.colourSpeak(`ألوّن وأتكلّم: ${COL[g][1]}`, tag(u, 4), COL[g][0], '', EXP[g], `أنظر إلى الصورة وأقول: «${EXP[g][3]}.» ثمّ أقول جملة من عندي.`),
        R.imagination(tag(u, 4), ...IMAG[g]));
    }
  });
  pages.push(test('الاختبار البعدي', 'نهاية المستوى', POST), ...R.appendix());
  let pad = 0;
  while ((pages.length + 1) % 4) { const t = T[pad * 5 % 20]; pages.push(R.counterText(`عدّاد القراءة: ${t.title}`, 'طلاقة', t.text.join(' '), t.img)); pad++; }
  pages.push(R.cert('المستوى الثالث', 'لإتقانه قراءة النصوص بطلاقة وفهمها والكلام بالفصحى', `<div class="cell" style="height:100%;background:#FFFBEA">${NK(cw('أَقْرَأُ وَأَفْهَمُ'), 34)}</div>`));
  await R.render(pages, out);
  return pages.length;
}
module.exports = { build };
if (require.main === module) build(path.join(ROOT, 'output/level3-interior.pdf')).then(c => console.log('pages', c));

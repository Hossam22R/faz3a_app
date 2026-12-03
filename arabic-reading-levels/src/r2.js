// «أقرأ بثقة» — المستوى الثاني (ملوّن): المدود والسكون والتنوين والشدّة والتاء المربوطة واللام
const path = require('path');
const { makeR, NK, cw, P2, hd, shuffle, sec, pic, M, MT } = require('./rkit');
const { U, QMAP, READ } = require('./level2');
const ROOT = path.resolve(__dirname, '..');
const GOALS = U.map(u => `أقرأ ${u.title} وأكتبه صحيحاً`);
const R = makeR(2, GOALS);
const { P, H, grid, rows, tag } = R;

const EXP = [
  ['بَابٌ', 'بَابٌ كَبِيرٌ', 'بَابُ الدَّارِ كَبِيرٌ', 'بَابُ الدَّارِ كَبِيرٌ وَجَمِيلٌ'],
  ['حُوتٌ', 'حُوتٌ طَوِيلٌ', 'حُوتٌ طَوِيلٌ يَسْبَحُ', 'حُوتٌ طَوِيلٌ يَسْبَحُ فِي الْبَحْرِ'],
  ['فِيلٌ', 'فِيلٌ كَبِيرٌ', 'فِيلٌ كَبِيرٌ رَمَادِيٌّ', 'فِيلٌ كَبِيرٌ رَمَادِيٌّ فِي الْحَدِيقَةِ'],
  ['جَمَلٌ', 'جَمَلٌ صَبُورٌ', 'جَمَلٌ صَبُورٌ يَمْشِي', 'جَمَلٌ صَبُورٌ يَمْشِي فِي الصَّحْرَاءِ'],
  ['شَمْسٌ', 'شَمْسٌ دَافِئَةٌ', 'شَمْسٌ دَافِئَةٌ فِي السَّمَاءِ', 'شَمْسٌ دَافِئَةٌ فِي السَّمَاءِ الزَّرْقَاءِ'],
  ['أَسَدٌ', 'أَسَدٌ قَوِيٌّ', 'أَسَدٌ قَوِيٌّ شُجَاعٌ', 'أَسَدٌ قَوِيٌّ شُجَاعٌ فِي الْغَابَةِ'],
  ['أَرَى جَمَلًا', 'أَرَى جَمَلًا كَبِيرًا', 'أَرَى جَمَلًا كَبِيرًا يَأْكُلُ', 'أَرَى جَمَلًا كَبِيرًا يَأْكُلُ عُشْبًا'],
  ['فِي بَيْتٍ', 'فِي بَيْتٍ جَمِيلٍ', 'أَسْكُنُ فِي بَيْتٍ جَمِيلٍ', 'أَسْكُنُ فِي بَيْتٍ جَمِيلٍ مَعَ أُسْرَتِي'],
  ['دُبٌّ', 'دُبٌّ بُنِّيٌّ', 'دُبٌّ بُنِّيٌّ يُحِبُّ الْعَسَلَ', 'دُبٌّ بُنِّيٌّ يُحِبُّ الْعَسَلَ كَثِيرًا'],
  ['وَرْدَةٌ', 'وَرْدَةٌ حَمْرَاءُ', 'وَرْدَةٌ حَمْرَاءُ جَمِيلَةٌ', 'وَرْدَةٌ حَمْرَاءُ جَمِيلَةٌ فِي الْحَدِيقَةِ'],
  ['الْقَمَرُ', 'الْقَمَرُ مُنِيرٌ', 'الْقَمَرُ مُنِيرٌ فِي اللَّيْلِ', 'الْقَمَرُ مُنِيرٌ فِي اللَّيْلِ الْهَادِئِ'],
  ['الشَّمْسُ', 'الشَّمْسُ سَاطِعَةٌ', 'الشَّمْسُ سَاطِعَةٌ صَبَاحًا', 'الشَّمْسُ سَاطِعَةٌ صَبَاحًا فَوْقَ النَّخِيلِ'],
];
const IMAG = [
  ['whale', 'تخيّلْ أنّك صرتَ صديقاً للحوت. إلى أين تذهبان معاً؟', ['حُوتٌ', 'بَحْرٌ', 'نَسْبَحُ', 'بَعِيدًا']],
  ['moon', 'لو صعدتَ إلى القمر، ماذا ترى من فوق؟', ['الْقَمَرُ', 'أَرَى', 'الْأَرْضُ', 'نُجُومٌ']],
  ['house', 'صِفْ بيتَ أحلامك. ماذا فيه؟', ['بَيْتٌ', 'حَدِيقَةٌ', 'غُرْفَةٌ', 'جَمِيلٌ']],
  ['elephant', 'لو جاء فيلٌ صغيرٌ إلى مدرستك، ماذا يحدث؟', ['فِيلٌ', 'مَدْرَسَةٌ', 'ضَحِكْنَا', 'صَغِيرٌ']],
];

function learn(u, i) {
  const cols = u.table.length > 20 ? 7 : 7;
  return P(`${H(u.title, tag(i, 1))}
  <div class="row" style="height:50mm">
    <div class="cell" style="flex:0 0 50mm;flex-direction:column;padding:2mm;gap:1mm"><div style="width:100%;height:36mm">${P2(u.hero[0])}</div>${NK(cw(u.hero[1]), 22)}</div>
    <div class="sec grow" style="display:flex;flex-direction:column;justify-content:center">${MT.sami(u.explain)}
      <div class="row" style="align-items:center;gap:2mm;margin-top:3mm">${u.eq.map(tk => typeof tk === 'string' ? `<b style="font-size:24pt;width:8mm;text-align:center">${tk === '|' ? '' : tk}</b>` : `<div class="cell" style="flex-direction:column;height:24mm;background:#FFFBEA">${NK(cw(tk[0]), tk[0].length > 4 ? 22 : 30)}<span style="font-size:9pt;font-weight:800">${tk[1]}</span></div>`).join('')}</div></div>
  </div>
  ${sec(1, 'أقرأُ وأنتبه إلى ألوان الحركات', `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:1fr;gap:2mm;height:100%">${u.table.slice(0, 28).map(t => `<div class="cell" style="background:#fff">${NK(cw(t), u.table.length > 20 ? 22 : 18)}</div>`).join('')}</div>`, 'grow')}
  ${R.K.parent(u.parent)}`);
}
function words(u, i) {
  return P(`${H(`كلمات وجمل: ${u.title}`, tag(i, 2))}
  ${sec(1, 'أقرأُ الكلمات', grid(4, u.words.map(w => NK(cw(w), 22)), 17))}
  ${sec(2, 'أقرأُ الجُمل ثلاث مرّات', `<div style="display:flex;flex-direction:column;gap:2mm">${u.sentences.map(s => `<div class="cell" style="height:18mm;justify-content:space-between;padding:0 5mm">${NK(cw(s), 24)}<span style="font-size:12pt;letter-spacing:1mm">☐☐☐</span></div>`).join('')}</div>`)}
  ${sec(3, 'أدمجُ المقاطع وأكتبُ الكلمة', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">${u.compose.map(c => `<div class="cell" style="height:20mm;gap:1.5mm;padding:0 2mm">${c.slice(0, -1).map(p => `<span style="border:.5mm solid #F59E0B;background:#FFFBEA;border-radius:2mm;padding:0 2mm">${NK(cw(p), 19)}</span>`).join('<b>+</b>')}<b>=</b><span style="flex:1;border-bottom:.5mm solid #111;height:11mm"></span></div>`).join('')}</div>`, 'grow')}`);
}
function practice(u, i) {
  return P(`${H(`أتدرّب وأميّز: ${u.title}`, tag(i, 4))}
  ${sec(1, 'أضعُ دائرةً حولَ الكلمة المناسبة للصورة', `<div style="display:flex;flex-direction:column;gap:2.4mm">${u.choose.map(([img, pre, a, b], k) => `<div class="row" style="height:28mm;align-items:center"><div class="cell" style="flex:0 0 36mm;height:28mm;padding:1.5mm">${P2(img)}</div>${pre ? NK(pre, 21) : ''}${(k % 2 ? [b, a] : [a, b]).map(o => `<div class="cell" style="height:21mm">${NK(o, 24)}</div>`).join('')}</div>`).join('')}</div>`)}
  ${sec(2, 'أسمعُ وأميّز: أضع دائرةً حول ما يقرؤه المعلّم', `<div style="display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:1fr;gap:3mm;height:100%">${u.pairs.map(([a, b], k) => `<div class="row" style="gap:2mm"><b style="align-self:center;font-size:14pt">${hd(k + 1)}</b>${(k % 2 ? [b, a] : [a, b]).map(o => `<div class="cell" style="height:100%;background:#F5F3FF">${NK(o, 30)}</div>`).join('')}</div>`).join('')}</div>`, 'grow')}`);
}
function review(units, k) {
  const ws = shuffle(units.flatMap(u => u.words), k * 5).slice(0, 20);
  return P(`${H(`مراجعة: ${units.map(u => u.title).join(' · ')}`, `مراجعة ${hd(k)}`)}
  ${sec(1, 'أقرأُ الكلمات', grid(4, ws.map(w => NK(cw(w), 21)), 15))}
  ${sec(2, 'أقرأُ الجُمل', `<div style="display:flex;flex-direction:column;gap:2.4mm;height:100%">${units.map(u => u.sentences[k % 3]).map(s => `<div class="cell" style="flex:1">${NK(cw(s), 28)}</div>`).join('')}</div>`, 'grow')}
  <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>الكلمات: ... من ${hd(20)}</span><span>الجمل: ... من ${hd(3)}</span><span>توقيع المعلّم: ......</span></div>`);
}
function story([title, img, text, qs], k) {
  return P(`${H(`أقرأ القصّة: ${title}`, `قراءة ${hd(k)}`)}
  <div class="row"><div class="cell" style="flex:0 0 52mm;height:52mm;padding:2mm">${P2(img)}</div>
    ${sec(1, 'أقرأُ', `<div style="line-height:2.3">${NK(cw(text), 22)}</div>`, 'grow')}</div>
  ${sec(2, 'أُجيبُ بجملة', `<div style="display:flex;flex-direction:column;gap:2mm">${qs.map(q => `<div>${NK(q, 20)}${R.K.box ? '' : ''}<div style="border-bottom:.5mm solid #111;height:11mm"></div></div>`).join('')}</div>`, 'grow')}
  ${sec(3, 'أعيدُ حكاية القصّة بالفصحى لصديقي', `<div style="font-size:12pt;font-weight:700">حكيتُها كاملة ☐ &nbsp; استعملتُ ثلاث كلمات من القصّة ☐</div>`)}`);
}
function test(title, t, seed) {
  const ws = U.flatMap((u, i) => shuffle(u.words, seed + i).slice(0, 2));
  return [P(`${H(title, t)}
    ${sec(1, 'أقرأُ الكلمات', grid(4, ws.map(w => `${NK(cw(w), 22)}<span style="width:5mm;height:5mm;border:.4mm solid #111;border-radius:1mm"></span>`), 'fill'), 'grow', 'المعلّم يضع ✓')}
    ${sec(2, 'أقرأُ الجُمل', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">${shuffle(U.map(u => u.sentences[seed % 3]), seed).slice(0, 4).map(s => `<div class="cell" style="height:19mm">${NK(cw(s), 20)}</div>`).join('')}</div>`)}`),
  P(`${H(title, t)}
    ${sec(3, 'أكتبُ ما يُمليه المعلّم', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">${Array.from({ length: 8 }, () => '<div class="cell" style="height:20mm"></div>').join('')}</div>`)}
    ${sec(4, 'أتكلّمُ بالفصحى: أنظر وأقول جملة', `<div class="row" style="height:40mm">${['elephant', 'whale', 'rose'].map(k => `<div class="cell" style="padding:2mm">${P2(k)}</div>`).join('')}</div><div style="font-size:12pt;font-weight:700;margin-top:2mm">قال جملة فصيحة كاملة: ☐ ☐ ☐</div>`, 'grow')}
    <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>القراءة: ... من ${hd(28)}</span><span>الإملاء: ... من ${hd(8)}</span><span>الفصحى: ... من ${hd(3)}</span></div>`)];
}

async function build(out) {
  R.K.reset();
  const pages = R.front('المستوى الثاني', 'أقرأ المدود والسكون<br>والتنوين والشدّة',
    `<div style="display:flex;gap:3mm;height:100%">${['بَا', 'بُو', 'بِي'].map(s => `<div class="cell" style="flex:1;height:100%;background:#FFFBEA">${NK(cw(s), 40)}</div>`).join('')}</div>`,
    'المدود والسكون والتنوين والشدّة والتاء المربوطة واللام القمريّة والشمسيّة، مع توسيع الجملة والكلام بالفصحى والتعبير من الخيال',
    ['لعبة «الصوت الطويل»: بَ ← بَا.', 'صفّقوا مع المقاطع: شَمْ – سٌ.', 'سؤال يوميّ بالفصحى عن صورة.', '«تخيّل لو…» قبل النوم.'],
    'ينقل هذا المستوى التلميذ من قراءة الحرف إلى قراءة الكلمة والجملة. في كلّ وحدة: أتعرّف القاعدة بالصورة والألوان، ثمّ أقرأ الكلمات والجمل وأدمج المقاطع، ثمّ أتدرّب وأميّز بالسمع، ثمّ عدّاد القراءة، ثمّ ألوّن وأوسّع الجملة وأتكلّم بالفصحى، ثمّ سورة قصيرة.',
    [['ألوان الحركات', 'الفتحة حمراء والضمّة خضراء والكسرة زرقاء والسكون رماديّ في كلّ الكلمات.'], ['ستّ صفحات لكلّ وحدة', 'أتعرّف ← أقرأ ← أتدرّب ← العدّاد ← ألوّن وأتكلّم ← القرآن.'], ['الدمج', 'التلميذ يقرأ المقاطع ثمّ يدمجها بسرعة في كلمة واحدة.'], ['التمييز بالسمع', 'أزواج متقاربة (بَ/بَا، مَدَّ/مَدَ) يقرأ المعلّم واحدة منها.'], ['عدّاد القراءة', 'دقيقة واحدة، ويلوّن التلميذ لوحة عدّاده.'], ['الخيال والفصحى', 'بعد كلّ ثلاث وحدات صفحة خيال، وفي كلّ وحدة كلام فصيح.']],
    U.map(u => u.title), U.map(u => u.title.replace('المدّ ب', 'مدّ ').replace('الحركة القصيرة والمدّ', 'القصير والطويل').replace('التاء المربوطة والهاء', 'ة و هـ')),
    U.map((u, i) => `ع${hd(i + 1)}`),
    [['قراءة الكلمات', '٩٠٪ صحيحة فأكثر'], ['قراءة الجمل', 'جملتان من ثلاث دون خطأ'], ['عدّاد القراءة', 'من ٢٠ كلمة في الدقيقة (الوحدة ١) حتى ٣٥ (الوحدة ١٢)'], ['الإملاء', '٨٠٪ صحيحة فأكثر'], ['الفصحى', 'جملة كاملة صحيحة عن الصورة']]);
  pages.push(...test('الاختبار القبلي', 'قبل البدء', 1));
  U.forEach((u, i0) => {
    const i = i0 + 1;
    pages.push(learn(u, i), words(u, i), practice(u, i), R.counter(`عدّاد القراءة: ${u.title}`, tag(i, 3), u.words),
      R.colourSpeak(`ألوّن وأتكلّم: ${u.hero[1]}`, tag(i, 4), u.hero[0], u.hero[1], EXP[i0], `أنظر إلى الصورة وأقول: «${EXP[i0][3]}.» ثمّ أقول جملة من عندي.`),
      R.quran(tag(i, 5).replace('S5', 'S1'), QMAP[i0][0], QMAP[i0][1]));
    if (i % 2 === 0) pages.push(R.dictation(tag(i, 2), `${U[i0 - 1].title} و${u.title}`, [...shuffle([...U[i0 - 1].words, ...u.words], i).slice(0, 8), U[i0 - 1].sentences[0], u.sentences[0]]));
    if (i % 3 === 0) {
      const k = i / 3;
      pages.push(R.imagination(tag(i, 4), ...IMAG[k - 1]), review(U.slice(i0 - 2, i0 + 1), k));
      if (k <= 3) pages.push(story(READ[k - 1], k));
    }
  });
  pages.push(...test('الاختبار البعدي', 'نهاية المستوى', 2), ...R.appendix());
  while ((pages.length + 1) % 4) pages.push(R.counter('عدّاد القراءة: كلمات منوّعة', 'طلاقة', shuffle(U.flatMap(u => u.words), pages.length)));
  pages.push(R.cert('المستوى الثاني', 'لإتقانه قراءة المدود والسكون والتنوين والشدّة والكلام بالفصحى', `<div style="display:flex;gap:3mm;height:100%">${['بَا', 'بُو', 'بِي'].map(s => `<div class="cell" style="flex:1;height:100%;background:#FFFBEA">${NK(cw(s), 34)}</div>`).join('')}</div>`));
  await R.render(pages, out);
  return pages.length;
}
module.exports = { build };
if (require.main === module) build(path.join(ROOT, 'output/level2-interior.pdf')).then(c => console.log('pages', c));

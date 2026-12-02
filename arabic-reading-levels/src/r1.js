// «أقرأ بثقة» — المستوى الأول (الإصدار الملوّن): الحروف بالحركات القصيرة
// إضافات المستخدم: التلوين، توسيع الجملة، عدّاد القراءة، التفريق بين الحروف المتشابهة، التعبير من الخيال، الكلام الفصيح
const path = require('path');
const { makeKit, M, MT, hd, shuffle, sec, pic } = require('../../math-levels/src/mcore');
const { inkSVG } = require('./common');
const X = require('./extra');
const { L, FAMILIES, byCh } = require('./level1');
const ROOT = path.resolve(__dirname, '..');
const LV = 1;
const FAM = FAMILIES.filter(f => f.length > 1);
const GOALS = FAMILIES.map(f => (f.length === 1 ? 'أقرأ الألف بالحركات وأميّزها' : `أقرأ ${f.join(' ')} بالحركات وأميّز بينها`));
const K = makeKit(LV, GOALS, 'سلسلة أقرأ بثقة');
const { P, H, box, grid, rows } = K;
const NK = (t, pt, extra = '') => `<span class="nk" style="font-size:${pt}pt;${extra}">${t}</span>`;
const unitOf = c => FAMILIES.findIndex(f => f.includes(c)) + 1;
const tag = (c, k) => `U${unitOf(c)}|S${k}`;
const famTag = (f, k) => `U${FAMILIES.indexOf(f) + 1}|S${k}`;
const rnd = (() => { let s = 13; return (a, b) => { s = (s * 16807) % 2147483647; return a + (s % (b - a + 1)); }; })();

// ترميز ألوان الحركات
const HS = ['fatha', 'damma', 'kasra'];
const HV = { fatha: 'َ', damma: 'ُ', kasra: 'ِ' };
const HC = { fatha: ['#E63946', '#FFE4E6', 'فَتْحَة'], damma: ['#16A34A', '#DCFCE7', 'ضَمَّة'], kasra: ['#2563EB', '#DBEAFE', 'كَسْرَة'] };
const syl = (c, h) => (c === 'أ' ? { fatha: 'أَ', damma: 'أُ', kasra: 'إِ' }[h] : c + HV[h]);
const hcell = (c, h, pt = 30, hgt = 20) => `<div class="cell" style="height:${hgt}mm;background:${HC[h][1]};border-color:${HC[h][0]};border-width:.7mm">${NK(syl(c, h), pt, `color:${HC[h][0]}`)}</div>`;
const forms = l => (l.ch === 'أ' ? [['أوّل', 'أ'], ['متّصل', 'ـأ'], ['منفصل', 'ا']] :
  l.conn ? [['أوّل', l.ch + 'ـ'], ['وسط', 'ـ' + l.ch + 'ـ'], ['آخر', 'ـ' + l.ch], ['منفصل', l.ch]] : [['أوّل', l.ch], ['متّصل بما قبله', 'ـ' + l.ch], ['منفصل', l.ch]]);
const hlw = (w, c) => { const set = c === 'أ' ? ['أ', 'إ', 'ا'] : [c]; let o = '', i = 0; while (i < w.length) { let j = i + 1; while (j < w.length && /[ً-ْ]/.test(w[j])) j++; const ch = w.slice(i, j); o += set.includes(w[i]) ? `<span style="color:#DB2777">${ch}</span>` : ch; i = j; } return o; };

// توسيع الجملة لكلّ حرف: كلمة ← + صفة ← + تتمّة
const EXP = {
  'أ': ['قَوِيٌّ', 'فِي الْغَابَةِ'], 'ب': ['صَفْرَاءُ', 'فِي الْمَاءِ'], 'ت': ['حَمْرَاءُ', 'عَلَى الشَّجَرَةِ'], 'ث': ['ذَكِيٌّ', 'قُرْبَ الْبَيْتِ'], 'ن': ['نَشِيطَةٌ', 'عَلَى الزَّهْرَةِ'],
  'ي': ['نَظِيفَةٌ', 'تَكْتُبُ الدَّرْسَ'], 'ج': ['لَذِيذٌ', 'فِي السَّلَّةِ'], 'ح': ['كَبِيرٌ', 'فِي الْبَحْرِ'], 'خ': ['أَبْيَضُ', 'فِي الْمَزْرَعَةِ'], 'د': ['بُنِّيٌّ', 'يَأْكُلُ الْعَسَلَ'],
  'ذ': ['صَفْرَاءُ', 'فِي الْحَقْلِ'], 'ر': ['حَمْرَاءُ', 'عَلَى الْغُصْنِ'], 'ز': ['طَوِيلَةٌ', 'تَأْكُلُ الْوَرَقَ'], 'س': ['مُلَوَّنَةٌ', 'تَسْبَحُ فِي النَّهْرِ'], 'ش': ['مُشْرِقَةٌ', 'فِي السَّمَاءِ'],
  'ص': ['جَمِيلَةٌ', 'عَلَى الشَّاطِئِ'], 'ض': ['أَخْضَرُ', 'يَقْفِزُ فِي الْبِرْكَةِ'], 'ط': ['كَبِيرٌ', 'فِي الْعُرْسِ'], 'ظ': ['أَبْيَضُ', 'فِيهِ رِسَالَةٌ'], 'ع': ['حُلْوٌ', 'فِي الصَّحْنِ'],
  'غ': ['بَيْضَاءُ', 'فِي السَّمَاءِ'], 'ف': ['ضَخْمٌ', 'فِي حَدِيقَةِ الْحَيَوَانِ'], 'ق': ['صَغِيرٌ', 'يَأْكُلُ الْمَوْزَ'], 'ك': ['وَفِيٌّ', 'يَحْرُسُ الْبَيْتَ'], 'ل': ['صَفْرَاءُ', 'فِي الْمَطْبَخِ'],
  'م': ['طَازَجٌ', 'فِي السُّوقِ'], 'ه': ['مُضِيءٌ', 'فِي اللَّيْلِ'], 'و': ['حَمْرَاءُ', 'فِي الْحَدِيقَةِ'],
};
const isFem = w => /ةٌ$/.test(w) || w === 'يَدٌ' || w === 'شَمْسٌ';

// ---------- الصفحات الثلاث لكلّ حرف ----------
function meet(l) {
  return P(`${H(`حرف ${l.name}`, tag(l.ch, 1))}
  <div class="row" style="height:66mm">
    <div class="cell" style="flex:0 0 64mm;border-width:1mm;border-color:#1E3A8A;background:linear-gradient(180deg,#fff,#EEF2FB);padding:5mm">${inkSVG(l.ch, { pad: 0.05, fill: '#1E3A8A' })}</div>
    <div class="cell" style="flex-direction:column;padding:3mm;gap:1mm"><div style="width:100%;height:44mm">${pic(l.img, 'pic', true)}</div>${NK(hlw(l.key, l.ch), 28)}</div>
  </div>
  ${sec(1, 'أسمعُ وأقرأُ بالحركات', `<div class="row">${HS.map(h => `<div style="flex:1;display:flex;flex-direction:column;gap:1mm">${hcell(l.ch, h, 46, 32)}<div style="text-align:center;font-weight:800;font-size:11pt;color:${HC[h][0]}">${HC[h][2]}</div></div>`).join('')}</div>`)}
  ${sec(2, 'أشكالُ الحرف في الكلمة', `<div class="row">${forms(l).map(([t, f]) => `<div class="cell" style="flex-direction:column;height:42mm;background:#FFFBEA">${NK(f, 46)}<span style="font-size:10pt;font-weight:700">${t}</span></div>`).join('')}</div>`, 'grow')}
  ${K.parent(`قولوا «${syl(l.ch, 'fatha')} – ${syl(l.ch, 'damma')} – ${syl(l.ch, 'kasra')}» مع حركة اليد: الفتحة يد إلى الأعلى، والضمّة شفتان مدوّرتان، والكسرة يد إلى الأسفل.`)}`);
}

function practice(l, idx, learned) {
  const pool = learned.slice(-5);
  const row = shuffle([...HS.map(h => [l.ch, h]), ...HS.map(h => [l.ch, h]), ...pool.flatMap(c => HS.map(h => [c, h]))], idx + 3).slice(0, 12);
  return P(`${H(`أقرأ وأكتب حرف ${l.name}`, tag(l.ch, 2))}
  ${sec(1, 'أقرأُ المقاطع، وأنتبه إلى لون الحركة', `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:2.4mm">${row.map(([c, h]) => hcell(c, h, 26, 18)).join('')}</div>`, '', idx > 1 ? 'مع حروف تعلّمتها' : '')}
  ${sec(2, 'أقرأُ الكلمات وألوّن الحرف فيها', `<div class="row">${l.words.map((w, i) => `<div class="cell" style="flex-direction:column;height:28mm">${NK(w, 30)}<span style="font-size:9.5pt;font-weight:700">${['في الأوّل', 'في الوسط', 'في الآخر'][i]}</span></div>`).join('')}</div>`)}
  ${sec(3, 'أكتبُ فوق الرماديّ ثمّ وحدي', `<div style="display:flex;flex-direction:column;gap:2mm">${[...HS, 'fatha'].map(h => `<div class="row" style="gap:2mm">${[0, 1, 2].map(() => `<div class="cell" style="height:17mm">${NK(syl(l.ch, h), 32, 'color:#c4c9d1')}</div>`).join('')}${[0, 1, 2].map(() => '<div class="cell" style="height:17mm"></div>').join('')}</div>`).join('')}</div>`, 'grow')}`);
}

function colourSpeak(l) {
  const [adj, more] = EXP[l.ch];
  const s1 = l.key, s2 = `${l.key} ${adj}`, s3 = `${s2} ${more}`;
  const dem = isFem(l.key) ? 'هَذِهِ' : 'هَذَا';
  return P(`${H(`ألوّن وأتكلّم: ${l.key}`, tag(l.ch, 4))}
  <div class="row" style="flex:1;min-height:0">
    ${sec(1, 'ألوّنُ الصورة', `<div style="height:100%;min-height:0;padding:2mm">${pic(l.img)}</div>`, 'grow')}
    <div style="flex:1;display:flex;flex-direction:column;gap:3.6mm;min-height:0">
      ${sec(2, 'أوسّعُ الجملة', `<div style="display:flex;flex-direction:column;gap:2mm">${[s1, s2, s3].map((s, i) => `<div class="cell" style="height:${15 + i * 2}mm;justify-content:flex-start;padding:0 3mm;margin-inline-end:${(2 - i) * 9}mm;background:${['#FFF7ED', '#FEF3C7', '#ECFCCB'][i]}"><b style="color:#B45309;margin-inline-end:2mm">${'▲'.repeat(i + 1)}</b>${NK(s, i === 2 ? 17 : 21)}</div>`).join('')}</div>`, '', 'كلمة ← صفة ← تتمّة')}
      ${sec(3, 'أتكلّمُ بالفصحى', `${MT.sami(`أنظر إلى الصورة وأقول: «${dem} ${l.key.replace(/ٌ$/, 'ٌ')}. ${s3}.»`)}<div style="font-size:11pt;font-weight:700;margin-top:2mm">وأنا أقول جملة جديدة: ☐ قلتُها كاملة بالفصحى</div>`)}
      ${sec(4, 'أكتبُ الكلمة', `${NK(l.key, 26, 'color:#c4c9d1')}<div style="border-bottom:.5mm solid #111;height:12mm"></div>`, 'grow')}
    </div>
  </div>`);
}

// ---------- صفحات كلّ عائلة ----------
const PAL = ['#E63946', '#2563EB', '#16A34A', '#F59E0B', '#7C3AED', '#0EA5A4', '#DB2777'];
const PALN = ['أحمر', 'أزرق', 'أخضر', 'أصفر', 'بنفسجيّ', 'فيروزيّ', 'ورديّ'];
function similar(f) {
  const letters = shuffle(Array.from({ length: 30 }, (_, i) => f[i % f.length]), f.length * 7);
  const show = f.slice(0, 7);
  const listen = Array.from({ length: 5 }, (_, i) => shuffle(f, i + 3).slice(0, Math.min(4, f.length)));
  return P(`${H(`أفرّقُ بين: ${f.join(' ')}`, famTag(f, 1))}
  <div style="font-size:12pt">${f.length >= 4 && f.includes('ب') ? 'هذه الحروف لها الشكل نفسه، والنقاط تفرّق بينها: أعدّ النقاط وأنظر: فوق أم تحت؟' : 'هذه الحروف متشابهة في الشكل: أنتبه إلى النقطة والذيل والرأس.'}</div>
  <div class="row">${show.map((c, i) => `<div class="cell" style="flex-direction:column;height:30mm;border-color:${PAL[i]};border-width:.8mm">${NK(c, 40, `color:${PAL[i]}`)}<span style="font-size:10pt;font-weight:800;color:${PAL[i]}">${PALN[i]}</span></div>`).join('')}</div>
  ${sec(1, 'ألوّنُ كلَّ حرف بلونه', `<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:2mm">${letters.map(c => `<div style="aspect-ratio:1;border:.5mm solid #475569;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff">${NK(c, 24)}</div>`).join('')}</div>`)}
  ${sec(2, 'أسمعُ وأضع دائرةً حول الحرف الذي يقوله المعلّم', `<div style="display:flex;flex-direction:column;gap:2mm">${listen.map((r, i) => `<div class="row" style="gap:2mm"><b style="align-self:center;font-size:12pt">${hd(i + 1)}</b>${r.map(c => `<div class="cell" style="height:14mm">${NK(c, 26)}</div>`).join('')}</div>`).join('')}</div>`, 'grow')}`);
}

const SOUNDPAIRS = [['س', 'ص', 'سَيْفٌ', 'صَيْفٌ'], ['ت', 'ط', 'تِينٌ', 'طِينٌ'], ['د', 'ض', 'دَلَّ', 'ضَلَّ'], ['ذ', 'ز', 'ذَلَّ', 'زَلَّ'], ['ذ', 'ظ', 'ذَلَّ', 'ظَلَّ'], ['ح', 'ه', 'حَرَمٌ', 'هَرَمٌ'], ['ك', 'ق', 'كَلْبٌ', 'قَلْبٌ'], ['أ', 'ع', 'أَلَمٌ', 'عَلَمٌ'], ['ث', 'س', 'ثَوْرٌ', 'سُورٌ']];
function soundPairs() {
  return [P(`${H('حروفٌ متقاربةٌ في الصوت', 'تمييز')}
    <div class="sec" style="font-size:12.5pt;line-height:1.85"><b>هيّا نلعب:</b> يقول المعلّم الكلمتين ببطء، ويضع التلميذ يده على حلقه أو أمام فمه ليحسّ بالفرق: الصاد والطاء والضاد والظاء أثقل وأفخم، والحاء من وسط الحلق والهاء من أقصاه.</div>
    ${rows(SOUNDPAIRS.slice(0, 5).map(([a, b, w1, w2]) => `<span style="display:flex;gap:2mm">${NK(a, 34, 'color:#2563EB')}<b style="font-size:16pt">/</b>${NK(b, 34, 'color:#E63946')}</span><span style="flex:1"></span>${NK(w1, 28)}<span style="width:8mm"></span>${NK(w2, 28)}<span style="flex:1"></span><span style="font-size:11pt;font-weight:700">أكرّرهما ☐☐☐</span>`))}`),
  P(`${H('أسمعُ وأختار', 'تمييز')}
    <div style="font-size:12pt">يقرأ المعلّم كلمة واحدة من كلّ زوج، وأضع دائرة حولها. ثمّ أقرأ الزوجين وحدي.</div>
    ${grid(2, SOUNDPAIRS.map(([a, b, w1, w2], i) => `<b style="font-size:12pt">${hd(i + 1)}</b><div class="cell" style="height:20mm;flex:1">${NK(i % 2 ? w2 : w1, 26)}</div><div class="cell" style="height:20mm;flex:1">${NK(i % 2 ? w1 : w2, 26)}</div>`).map(x => `<div style="display:flex;align-items:center;gap:2mm;width:100%">${x}</div>`).concat([`<div style="font-size:12pt;font-weight:800;text-align:center">الصحيح: ..... من ${hd(9)}</div>`]), 'fill')}`)];
}

function counter(f, k) {
  const learned = FAMILIES.slice(0, FAMILIES.indexOf(f) + 1).flat();
  const items = Array.from({ length: 40 }, () => [learned[rnd(0, learned.length - 1)], HS[rnd(0, 2)]]);
  return P(`${H(`عدّادُ القراءة ${hd(k)}`, famTag(f, 3))}
  <div style="font-size:12pt">يقرأ التلميذ المقاطع دقيقةً واحدة، ويضع المعلّم خطّاً تحت آخر مقطع قرأه. الرقم في نهاية السطر يعطي عدد المقاطع بسرعة.</div>
  <div style="display:flex;flex-direction:column;gap:2mm;flex:1;min-height:0">${[0, 1, 2, 3, 4].map(r => `<div style="display:flex;gap:2mm;flex:1;min-height:0">${items.slice(r * 8, r * 8 + 8).map(([c, h]) => `<div class="cell" style="flex:1;background:${HC[h][1]};border-color:${HC[h][0]}">${NK(syl(c, h), 26, `color:${HC[h][0]}`)}</div>`).join('')}<div style="flex:0 0 12mm;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#1E3A8A;color:#fff;font-weight:900;font-size:13pt;aspect-ratio:1;align-self:center">${hd((r + 1) * 8)}</div></div>`).join('')}</div>
  <div class="row" style="font-size:11.5pt;font-weight:800">${[1, 2, 3].map(t => `<div class="cell" style="height:13mm">المحاولة ${hd(t)}: ...... مقطعاً · أخطاء: ....</div>`).join('')}</div>
  ${MT.sami('بعد كلّ عدّاد ألوّن عمود نتيجتي في «لوحة عدّاد قراءتي»، وأحاول أن يرتفع العمود!')}`);
}

function counterChart() {
  return P(`${H('لوحةُ عدّاد قراءتي', 'طلاقة')}
  <div style="font-size:12pt">ألوّن العمود حتى عدد المقاطع التي قرأتها في دقيقة، لكلّ عدّاد ثلاث محاولات.</div>
  <div style="flex:1;display:flex;gap:2mm;align-items:stretch;border:.6mm solid #1E3A8A;border-radius:4mm;padding:3mm;min-height:0;background:#fff">
    <div style="display:flex;flex-direction:column;justify-content:space-between;font-size:10pt;font-weight:800;padding:0 1mm">${[40, 32, 24, 16, 8, 0].map(v => `<span>${hd(v)}</span>`).join('')}</div>
    ${FAM.map((f, i) => `<div style="flex:1;display:flex;flex-direction:column;gap:1mm"><div style="flex:1;display:flex;gap:1mm">${[0, 1, 2].map(() => `<div style="flex:1;border:.4mm solid #475569;border-radius:1.5mm;background:repeating-linear-gradient(to top,transparent 0,transparent calc(20% - .3mm),#cbd5e1 calc(20% - .3mm),#cbd5e1 20%)"></div>`).join('')}</div><span style="font-size:10pt;font-weight:800;text-align:center;color:${MT.UNIT_COLORS[i + 1]}">العدّاد ${hd(i + 1)}</span></div>`).join('')}
  </div>`);
}

const IMAG = [
  ['duck', 'لو كانت عندي بطّةٌ تتكلّم، ماذا تقول لي؟', ['بَطَّةٌ', 'تَقُولُ', 'صَدِيقِي', 'الْمَاءُ']],
  ['whale', 'تخيّلْ أنّك سافرتَ مع الحوت في البحر. ماذا رأيت؟', ['حُوتٌ', 'بَحْرٌ', 'سَمَكٌ', 'رَأَيْتُ']],
  ['giraffe', 'لو كنتَ زرافةً طويلةً جدّاً، ماذا ترى من فوق؟', ['زَرَافَةٌ', 'أَرَى', 'بَيْتٌ', 'شَجَرَةٌ']],
  ['sun', 'تخيّلْ أنّ الشمس نزلتْ لتلعب معك. بماذا تلعبان؟', ['شَمْسٌ', 'نَلْعَبُ', 'كُرَةٌ', 'سَعِيدٌ']],
  ['cloud', 'لو ركبتَ غيمةً بيضاء، إلى أين تطير؟', ['غَيْمَةٌ', 'أَطِيرُ', 'السَّمَاءُ', 'بَعِيدٌ']],
  ['monkey', 'تخيّلْ أنّ القرد صار صديقك في المدرسة. ماذا تفعلان؟', ['قِرْدٌ', 'صَدِيقِي', 'مَدْرَسَةٌ', 'نَقْرَأُ']],
];
function imagination(f, k) {
  const [img, q, bank] = IMAG[k];
  return P(`${H('أكتبُ وأتكلّمُ من خيالي', famTag(f, 4))}
  <div class="row" style="height:52mm"><div class="cell" style="flex:0 0 52mm;padding:2mm">${pic(img, 'pic', true)}</div>
    <div class="sec grow" style="display:flex;flex-direction:column;justify-content:center;gap:2mm"><div style="font-size:16pt;font-weight:900;line-height:1.6;color:#7C3AED">${q}</div>${MT.sami('أغمض عينيّ وأتخيّل، ثمّ أقول ثلاث جمل بالفصحى قبل أن أرسم.')}</div></div>
  ${sec(1, 'أرسمُ ما تخيّلتُه', '<div style="height:100%;min-height:42mm;border:.4mm dashed #7C3AED;border-radius:3mm;background:#fff"></div>', 'grow')}
  ${sec(2, 'كلماتٌ تساعدني', `<div style="display:flex;gap:3mm;justify-content:center;flex-wrap:wrap">${bank.map(w => `<span style="border:.5mm solid #7C3AED;border-radius:4mm;padding:0 4mm;background:#F5F3FF">${NK(w, 22)}</span>`).join('')}</div>`)}
  ${sec(3, 'أكتبُ كلمةً أو جملةً من خيالي', `${X.lineBox(13)}${X.lineBox(13)}`)}`);
}

const DICT = [];
function dictation(f, k) {
  const items = [...shuffle(f.flatMap(c => HS.map(h => syl(c, h))), k + 4).slice(0, 8), ...shuffle(f.flatMap(c => byCh(c).words), k).slice(0, 4)];
  DICT.push([f.join(' '), items]);
  return P(`${H(`إملاء: ${f.join(' ')}`, famTag(f, 2))}
  ${MT.sami('أسمع المعلّم جيّداً، وأكتب ما يقوله. نصّ الإملاء في ملحق المعلّم آخر الكتاب.')}
  ${sec(1, 'أكتبُ المقاطع', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">${Array.from({ length: 8 }, (_, i) => `<div class="cell" style="height:24mm;align-items:flex-start;justify-content:flex-start;padding:1mm 2mm;font-size:9pt">${hd(i + 1)}</div>`).join('')}</div>`)}
  ${sec(2, 'أكتبُ الكلمات', `<div style="display:flex;flex-direction:column;gap:1mm">${[0, 1, 2, 3].map(i => `<div style="display:flex;align-items:flex-end;gap:2mm"><b>${hd(i + 1)}</b><div style="flex:1">${X.lineBox(15)}</div></div>`).join('')}</div>`, 'grow')}
  <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>أصحّح مع المعلّم: صحيح ..... من ${hd(12)}</span><span style="font-size:18pt;letter-spacing:2mm">☆☆☆</span></div>`);
}

function quranWords(f, k) {
  const ws = X.quranWords(f, 9, k + 1);
  return P(`${H('من كلمات القرآن الكريم', famTag(f, 1))}
  ${sec(1, `أستمعُ وأضع دائرةً حول ( ${f.join(' ')} )`, `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm">${ws.map(w => `<div class="cell" style="height:28mm;background:#F0FDF4;border-color:#16A34A"><span class="qr" style="font-size:30pt;line-height:normal">${w}</span></div>`).join('')}</div>`, '', 'من الفاتحة وجزء عمّ')}
  ${sec(2, 'أردّدُ مع المعلّم ثلاث مرّات', `<div class="row" style="font-size:13pt;font-weight:800">${[1, 2, 3].map(t => `<div class="cell" style="height:13mm">المرّة ${hd(t)} ☐</div>`).join('')}</div>`)}
  ${sec(3, 'أكتبُ كلمةً قرآنيّةً أحببتُها وأزيّن إطارها', '<div style="height:100%;min-height:30mm;border:1.2mm dashed #16A34A;border-radius:8mm;margin:1mm 6mm;background:#fff"></div>', 'grow')}`);
}

function review(f, k) {
  const sylls = shuffle(f.flatMap(c => HS.map(h => [c, h])), k * 11).concat(shuffle(f.flatMap(c => HS.map(h => [c, h])), k + 1)).slice(0, 16);
  const m = f.slice(0, 4), mi = shuffle(m, k + 9);
  return P(`${H(`مراجعة: ${f.join(' ')}`, `مراجعة ${hd(k)}`)}
  ${sec(1, 'أقرأُ المقاطع', `<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:2mm">${sylls.map(([c, h]) => hcell(c, h, 22, 15)).join('')}</div>`)}
  ${sec(2, 'أصلُ الحرفَ بصورته', `<div style="display:grid;grid-template-columns:26mm 1fr 32mm;row-gap:2.4mm">${m.map((c, i) => `<div class="cell" style="height:20mm">${NK(c, 30)}</div><div style="display:flex;justify-content:space-between;align-items:center;padding:0 3mm"><b>●</b><b>●</b></div><div class="cell" style="height:20mm;padding:1mm">${pic(byCh(mi[i]).img, 'pic', true)}</div>`).join('')}</div>`, 'grow')}
  <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>الصحيح: ..... من ${hd(20)}</span><span>أتقنتُ؟ نعم ☐ لا ☐</span><span>توقيع المعلّم: ........</span></div>`);
}

// لوّن حسب الحركة: كلّ مربّع فيه مقطع، ولونه حسب حركته
const PICS = [['قلب', ['..11..11..', '.12211221.', '1222222221', '1222222221', '.12222221.', '..122221..', '...1221...', '....11....']],
  ['سمكة', ['..........', '..1111...1', '.122221.11', '1222222211', '1222222211', '.122221.11', '..1111...1', '..........']],
  ['شجرة', ['...1111...', '..122221..', '.12222221.', '.12222221.', '..122221..', '....33....', '....33....', '..333333..']]];
function colourByHaraka(f, k) {
  const [name, rowsP] = PICS[k];
  const mapH = { '1': 'damma', '2': 'fatha', '3': 'kasra' };
  const s = 84, t = 72, W = 10, Hh = rowsP.length;
  const o = rowsP.flatMap((r, y) => [...r].map((c, x) => { const h = mapH[c]; const ch = f[(x + y) % f.length]; return `<rect x="${(W - 1 - x) * s}" y="${y * t}" width="${s}" height="${t}" fill="#fff" stroke="#475569" stroke-width="1.6"/><text x="${(W - 1 - x) * s + s / 2}" y="${y * t + 50}" text-anchor="middle" font-family="Naskh" font-size="40">${h ? syl(ch, h) : ch + 'ْ'}</text>`; })).join('');
  return P(`${H(`ألوّنُ حسب الحركة: ${name}`, 'تلوين')}
  <div class="sec" style="display:flex;flex-wrap:wrap;gap:3mm 7mm;justify-content:center;font-size:14pt;font-weight:800">${[['fatha', 'الفتحة', 'أحمر'], ['damma', 'الضمّة', 'أخضر'], ['kasra', 'الكسرة', 'أزرق']].map(([h, n, c]) => `<span style="display:inline-flex;align-items:center;gap:2mm"><span style="width:9mm;height:9mm;border-radius:2mm;border:.4mm solid #111;background:${HC[h][0]}"></span>${n} = ${c}</span>`).join('')}<span style="display:inline-flex;align-items:center;gap:2mm"><span style="width:9mm;height:9mm;border-radius:2mm;border:.4mm solid #111;background:#fff"></span>السكون = أبيض</span></div>
  ${MT.sami('أقرأ المقطع في كلّ مربّع، ثمّ ألوّنه بلون حركته، فتظهر صورة مخفيّة!')}
  <div style="flex:1;min-height:0">${M.svg(`-4 -4 ${W * s + 8} ${Hh * t + 8}`, o)}</div>`);
}

// ---------- الصفحات العامّة ----------
function diag(title, t) {
  const cells = shuffle(L.map((l, i) => [l.ch, HS[(i + 1) % 3]]), title.length);
  return [P(`${H(title, t)}
    ${sec(1, 'أقرأُ المقاطع', `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2mm">${cells.map(([c, h]) => `<div class="cell" style="flex-direction:column;height:23mm;gap:1mm">${NK(syl(c, h), 26)}<span style="width:5mm;height:5mm;border:.4mm solid #111;border-radius:1mm"></span></div>`).join('')}</div>`, '', 'يضع المعلّم ✓ عند القراءة الصحيحة')}
    ${sec(2, 'أكتبُ ما أسمع', `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:2.4mm">${Array.from({ length: 12 }, () => '<div class="cell" style="height:19mm"></div>').join('')}</div>`, 'grow')}`),
  P(`${H(title, t)}
    ${sec(3, 'أفرّقُ بين المتشابهات (يقول المعلّم حرفاً من كلّ سطر)', `<div style="display:flex;flex-direction:column;gap:2mm">${[['ب', 'ت', 'ث', 'ن'], ['ج', 'ح', 'خ'], ['س', 'ص'], ['د', 'ض'], ['ذ', 'ز', 'ظ']].map((r, i) => `<div class="row" style="gap:2mm"><b style="align-self:center">${hd(i + 1)}</b>${r.map(c => `<div class="cell" style="height:14mm">${NK(c, 24)}</div>`).join('')}</div>`).join('')}</div>`)}
    ${sec(4, 'أتكلّمُ بالفصحى: أنظرُ وأقولُ جملة', `<div class="row" style="height:36mm">${['lion', 'fish', 'rose'].map(k => `<div class="cell" style="padding:2mm">${pic(k, 'pic', true)}</div>`).join('')}</div><div style="font-size:12pt;font-weight:700;margin-top:2mm">قال جملة فصيحة كاملة: ☐ ☐ ☐</div>`, 'grow')}
    <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>القراءة: ... من ${hd(28)}</span><span>الكتابة: ... من ${hd(12)}</span><span>التمييز: ... من ${hd(5)}</span></div>`)];
}

function front() {
  return [K.title('المستوى الأول', 'أتعرّف الحروف وأقرؤها<br>بالحركات القصيرة', `<div style="display:flex;gap:3mm;height:100%">${HS.map(h => `<div style="flex:1">${hcell('ب', h, 40, 30)}</div>`).join('')}</div>`).replace(/أحسب بثقة/g, 'أقرأ بثقة').replace('سلسلة علاج الضعف في الرياضيات', 'سلسلة علاج الضعف القرائي'),
    ...K.parentPages('الحروف العربيّة الثمانية والعشرين وقراءتها بالفتحة والضمّة والكسرة، مع التلوين وتوسيع الجملة والكلام بالفصحى والتعبير من الخيال', ['لعبة «أكبّر جملتي»: قطّ ← قطّ صغير ← قطّ صغير ينام.', 'سؤال يوميّ بالفصحى عن صورة في كتاب.', 'عدّ المقاطع في دقيقة وتلوين اللوحة.', '«تخيّل لو…»: قصّة قصيرة قبل النوم.'], ['أقرأ ١٠ دقائق', 'ركن الأهل', 'أتكلّم بالفصحى', 'سورة قصيرة']).map(p => p.replace(/أحسب بثقة/g, 'أقرأ بثقة')),
    K.guide('يعالج هذا المستوى ضعف ربط الحرف بصوته وحركته. أضفنا إليه ستّة عناصر: <b>التلوين</b>، و<b>توسيع الجملة</b>، و<b>عدّاد القراءة</b> لقياس الطلاقة، و<b>التفريق بين الحروف المتشابهة</b> شكلاً وصوتاً، و<b>التعبير من الخيال</b>، و<b>الكلام بالفصحى</b>. المرجع المنهجيّ: تسلسل «القاعدة النورانيّة» مع التعلّم متعدّد الحواس، وتوصيات أبحاث الطلاقة والوعي الصوتيّ.',
      [['ألوان الحركات', 'الفتحة حمراء، والضمّة خضراء، والكسرة زرقاء في كلّ الكتاب، فيرى الطفل الحركة قبل أن يقرأها.'], ['ثلاث صفحات لكلّ حرف', 'أتعرّف ← أقرأ وأكتب ← ألوّن وأتكلّم (توسيع الجملة والفصحى).'], ['صفحات العائلة', 'التمييز، عدّاد القراءة، الإملاء، كلمات قرآنيّة، الخيال، المراجعة.'], ['عدّاد القراءة', 'دقيقة واحدة، ونقارن التلميذ بنفسه فقط، ويلوّن لوحته.'], ['الفصحى', 'يقول التلميذ جملة كاملة بالفصحى قبل أن يكتب، ونصحّح بلطف.'], ['الخيال', 'نسأل ونستمع قبل أن نطلب الرسم والكتابة.']],
      'ألوان خشبيّة (أحمر وأخضر وأزرق للحركات)، ساعة توقيت للعدّاد، بطاقات حروف.').replace('تُكتب الجمل العدديّة وخطّ الأعداد من اليمين إلى اليسار كما في كتابتنا العربيّة.', 'الفتحة حمراء، والضمّة خضراء، والكسرة زرقاء في كلّ صفحات الكتاب.'),
    ...diag('الاختبار القبلي', 'قبل البدء'),
    K.tracker(FAMILIES.map(f => (f.length === 1 ? 'الألف' : f.join(' ')))).replace('<th>محسوس</th><th>مصوّر</th><th>مجرّد</th><th>الطلاقة (صحيحة/دقيقة)</th>', '<th>يقرأ بالحركات</th><th>يميّز المتشابه</th><th>يتكلّم بالفصحى</th><th>عدّاد القراءة</th>'),
    K.adventureMap(FAMILIES.map(f => (f.length === 1 ? 'الألف' : f.join(' ')))),
    counterChart()];
}

async function build(out) {
  K.reset();
  const pages = front();
  const learned = [];
  let idx = 0, pic3 = 0;
  FAMILIES.forEach((f, fi) => {
    for (const c of f) { const l = byCh(c); idx++; pages.push(meet(l), practice(l, idx, learned), colourSpeak(l)); learned.push(c); }
    if (f.length > 1) {
      const k = FAM.indexOf(f);
      pages.push(similar(f), counter(f, k + 1), dictation(f, k), quranWords(f, k), imagination(f, k), review(f, k + 1));
      if (k % 2 === 1 && pic3 < 3) pages.push(colourByHaraka(f, pic3++));
      if (k === 3) pages.push(...soundPairs());
    }
  });
  pages.push(K.P(`${H('القرآن الكريم: سورة الفاتحة', 'القرآن')}${X.surahFrame(1, null, null, 26)}${sec(1, 'أقرأ مع المعلّم ثلاث مرّات، وألوّن ثلاثة حروف أعرفها', `<div class="row" style="font-size:13pt;font-weight:800">${[1, 2, 3].map(t => `<div class="cell" style="height:13mm">القراءة ${hd(t)} ☐</div>`).join('')}</div>`, 'grow')}`));
  pages.push(...diag('الاختبار البعدي', 'نهاية المستوى'));
  pages.push(K.P(`${H('ملحق المعلّم: نصوص الإملاء', 'للمعلّم')}<div style="font-size:11.5pt">يُملي المعلّم بصوت واضح، ويكرّر كلّ كلمة مرّتين. لا يرى التلميذ هذه الصفحة.</div>
    <div style="display:flex;flex-direction:column;gap:3mm">${DICT.map(([t, items], i) => `<div class="sec" style="padding:2.5mm 4mm"><b style="font-size:12pt">إملاء ${hd(i + 1)}: ${t}</b><div style="margin-top:1mm">${items.map(x => NK(x, 17)).join('<span style="margin:0 3mm;color:#94a3b8">◆</span>')}</div></div>`).join('')}</div>`));
  while ((pages.length + 1) % 4) pages.push(counterChart());
  pages.push(K.certificate('المستوى الأول', 'لإتقانه قراءة الحروف بالحركات والكلام بالفصحى', `<div style="display:flex;gap:3mm;height:100%">${HS.map(h => `<div style="flex:1">${hcell('ق', h, 34, 26)}</div>`).join('')}</div>`).replace('سلسلة «أحسب بثقة»', 'سلسلة «أقرأ بثقة»'));
  await K.render(pages, out);
  return pages.length;
}
module.exports = { build };
if (require.main === module) build(path.join(ROOT, 'output/level1-interior.pdf')).then(c => console.log('pages', c));

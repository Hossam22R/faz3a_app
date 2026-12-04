// عُدّة مشتركة لمستويات «أقرأ بثقة» الملوّنة (٢–٤): نفس نظام المستوى الأول
const { makeKit, M, MT, hd, shuffle, sec, pic } = require('../../math-levels/src/mcore');
const X = require('./extra');
const NK = (t, pt, extra = '') => `<span class="nk" style="font-size:${pt}pt;${extra}">${t}</span>`;

// ترميز ألوان الحركات على الكلمة: كلّ حرف بلون حركته
const VC = { 'َ': '#E63946', 'ً': '#E63946', 'ُ': '#16A34A', 'ٌ': '#16A34A', 'ِ': '#2563EB', 'ٍ': '#2563EB', 'ْ': '#64748B' };
function cw(w) {
  let o = '', i = 0;
  while (i < w.length) {
    let j = i + 1;
    while (j < w.length && /[ً-ْٰ]/.test(w[j])) j++;
    const ch = w.slice(i, j);
    const m = [...ch].find(c => VC[c]);
    o += m ? `<span style="color:${VC[m]}">${ch}</span>` : ch;
    i = j;
  }
  return o;
}
const ALIAS = {};
const P2 = (id, color = true) => pic(ALIAS[id] && color ? ALIAS[id] : id, 'pic', color);

function makeR(LV, GOALS, SERIES = 'سلسلة أقرأ بثقة') {
  const K = makeKit(LV, GOALS, SERIES);
  const { P, H, grid, rows } = K;
  const R = { K, P, H, grid, rows, NK, cw };
  const lineBox = X.lineBox;

  R.tag = (u, s) => `U${u}|S${s}`;

  // عدّاد القراءة (كلمات): ٣٠ كلمة مع عدد تراكميّ في نهاية كلّ سطر
  R.counter = (title, tag, words, per = 5, rowsN = 6) => {
    const ws = Array.from({ length: per * rowsN }, (_, i) => words[i % words.length]);
    return P(`${H(title, tag)}
    <div style="font-size:12pt">يقرأ التلميذ دقيقةً واحدة، ويضع المعلّم خطّاً بعد آخر كلمة. الرقم في آخر السطر يعطي عدد الكلمات بسرعة.</div>
    <div style="display:flex;flex-direction:column;gap:2mm;flex:1;min-height:0">${Array.from({ length: rowsN }, (_, r) => `<div style="display:flex;gap:2mm;flex:1;min-height:0">${ws.slice(r * per, r * per + per).map(w => `<div class="cell" style="flex:1;background:#FFFBEA">${NK(cw(w), per > 4 ? 20 : 22)}</div>`).join('')}<div style="flex:0 0 12mm;aspect-ratio:1;align-self:center;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#1E3A8A;color:#fff;font-weight:900;font-size:13pt">${hd((r + 1) * per)}</div></div>`).join('')}</div>
    <div class="row" style="font-size:11.5pt;font-weight:800">${[1, 2, 3].map(t => `<div class="cell" style="height:13mm">المحاولة ${hd(t)}: ...... كلمة · أخطاء: ....</div>`).join('')}</div>`);
  };
  R.counterText = (title, tag, text, img) => {
    const n = text.replace(/[.:؟!،]/g, '').split(/\s+/).filter(Boolean).length;
    return P(`${H(title, tag)}
    <div class="row" style="height:44mm"><div class="cell" style="flex:0 0 46mm;padding:2mm">${P2(img)}</div>
      <div class="sec grow" style="display:flex;flex-direction:column;justify-content:center;gap:2mm;font-size:12.5pt;font-weight:800"><div>عدد كلمات النصّ: ${hd(n)} كلمة</div><div>سرعتي = الكلمات الصحيحة ÷ الزمن بالدقائق</div>${MT.sami('أقرأ النصّ ثلاث مرّات، وأسجّل زمني، وألوّن لوحة عدّادي!')}</div></div>
    ${sec(1, 'أقرأُ النصّ قراءةً جهريّة', `<div style="height:100%;display:flex;align-items:center"><div style="text-align:justify;line-height:2.6">${NK(cw(text), text.length > 400 ? 22 : text.length > 300 ? 25 : text.length > 190 ? 27 : 31)}</div></div>`, 'grow')}
    <div class="row" style="font-size:11.5pt;font-weight:800">${[1, 2, 3].map(t => `<div class="cell" style="height:13mm">القراءة ${hd(t)}: ..... ثانية · أخطاء: ....</div>`).join('')}</div>`);
  };
  R.counterChart = labels => P(`${H('لوحةُ عدّاد قراءتي', 'طلاقة')}
    <div style="font-size:12pt">ألوّن العمود حتى عدد الكلمات التي قرأتها في دقيقة، لكلّ عدّاد ثلاث محاولات.</div>
    <div style="flex:1;display:flex;gap:2mm;align-items:stretch;border:.6mm solid #1E3A8A;border-radius:4mm;padding:3mm;min-height:0;background:#fff">
      <div style="display:flex;flex-direction:column;justify-content:space-between;font-size:10pt;font-weight:800;padding:0 1mm">${[60, 50, 40, 30, 20, 10, 0].map(v => `<span>${hd(v)}</span>`).join('')}</div>
      ${labels.map((l, i) => `<div style="flex:1;display:flex;flex-direction:column;gap:1mm"><div style="flex:1;display:flex;gap:1mm">${[0, 1, 2].map(() => `<div style="flex:1;border:.4mm solid #475569;border-radius:1.5mm;background:repeating-linear-gradient(to top,transparent 0,transparent calc(100%/6 - .3mm),#cbd5e1 calc(100%/6 - .3mm),#cbd5e1 calc(100%/6))"></div>`).join('')}</div><span style="font-size:9pt;font-weight:800;text-align:center;color:${MT.UNIT_COLORS[i % 12]}">${l}</span></div>`).join('')}
    </div>`);

  // ألوّن وأتكلّم وأوسّع الجملة
  R.colourSpeak = (title, tag, img, word, steps, prompt) => P(`${H(title, tag)}
    <div class="row" style="flex:1;min-height:0">
      ${sec(1, 'ألوّنُ الصورة', `<div style="height:100%;min-height:0;padding:2mm">${pic(ALIAS[img] ? img : img, 'pic', false)}</div>`, 'grow')}
      <div style="flex:1.1;display:flex;flex-direction:column;gap:3.6mm;min-height:0">
        ${sec(2, 'أوسّعُ الجملة', `<div style="display:flex;flex-direction:column;gap:2mm">${steps.map((s, i) => `<div class="cell" style="height:auto;min-height:15mm;padding:1mm 3mm;justify-content:flex-start;margin-inline-end:${(steps.length - 1 - i) * 7}mm;background:${['#FFF7ED', '#FEF3C7', '#ECFCCB', '#DCFCE7'][i]}"><b style="color:#B45309;margin-inline-end:2mm;font-size:10pt">${'▲'.repeat(i + 1)}</b>${NK(cw(s), i > 1 ? 17 : 20)}</div>`).join('')}</div>`, '', 'أضيف كلمة في كلّ درجة')}
        ${sec(3, 'أتكلّمُ بالفصحى', `${MT.sami(prompt)}<div style="font-size:11pt;font-weight:700;margin-top:2mm">قلتُ جملة كاملة بالفصحى ☐ ☐ ☐</div>`)}
        ${sec(4, 'أكتبُ جملةً جديدة', `${lineBox(12)}${lineBox(12)}`, 'grow')}
      </div>
    </div>`);

  R.imagination = (tag, img, q, bank) => P(`${H('أكتبُ وأتكلّمُ من خيالي', tag)}
    <div class="row" style="height:50mm"><div class="cell" style="flex:0 0 50mm;padding:2mm">${P2(img)}</div>
      <div class="sec grow" style="display:flex;flex-direction:column;justify-content:center;gap:2mm"><div style="font-size:16pt;font-weight:900;line-height:1.6;color:#7C3AED">${q}</div>${MT.sami('أتخيّل، ثمّ أقول ثلاث جمل بالفصحى قبل أن أكتب.')}</div></div>
    ${sec(1, 'أرسمُ ما تخيّلتُه', '<div style="height:100%;min-height:36mm;border:.4mm dashed #7C3AED;border-radius:3mm;background:#fff"></div>', 'grow')}
    ${sec(2, 'كلماتٌ تساعدني', `<div style="display:flex;gap:3mm;justify-content:center;flex-wrap:wrap">${bank.map(w => `<span style="border:.5mm solid #7C3AED;border-radius:4mm;padding:0 4mm;background:#F5F3FF">${NK(w, 20)}</span>`).join('')}</div>`)}
    ${sec(3, 'أكتبُ ما تخيّلتُه في جملتين أو ثلاث', `${lineBox(12)}${lineBox(12)}${lineBox(12)}`)}`);

  const DICT = [];
  R.dictation = (tag, title, items, { boxes = 8, lines = 4 } = {}) => {
    DICT.push([title, items]);
    return P(`${H(`إملاء: ${title}`, tag)}
    ${MT.sami('أسمع المعلّم جيّداً وأكتب. نصّ الإملاء في ملحق المعلّم آخر الكتاب.')}
    ${boxes ? sec(1, 'أكتبُ الكلمات', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">${Array.from({ length: boxes }, (_, i) => `<div class="cell" style="height:22mm;align-items:flex-start;justify-content:flex-start;padding:1mm 2mm;font-size:9pt">${hd(i + 1)}</div>`).join('')}</div>`) : ''}
    ${sec(boxes ? 2 : 1, 'أكتبُ الجُمل', `<div style="display:flex;flex-direction:column;gap:1mm">${Array.from({ length: lines }, (_, i) => `<div style="display:flex;align-items:flex-end;gap:2mm"><b>${hd(i + 1)}</b><div style="flex:1">${lineBox(15)}</div></div>`).join('')}</div>`, 'grow')}
    <div class="sec" style="display:flex;justify-content:space-around;font-size:13pt;font-weight:800;padding:2.5mm"><span>أصحّح مع المعلّم: صحيح ..... من ......</span><span style="font-size:18pt;letter-spacing:2mm">☆☆☆</span></div>`);
  };
  R.appendix = () => {
    const out = [];
    const per = DICT.length <= 7 ? 7 : 5;
    for (let i = 0; i < DICT.length; i += per) {
      const arr = DICT.slice(i, i + per), big = arr.length < 7;
      out.push(P(`${H('ملحق المعلّم: نصوص الإملاء', 'للمعلّم')}<div style="font-size:11.5pt">يُملي المعلّم بصوت واضح، ويكرّر كلّ كلمة مرّتين. لا يرى التلميذ هذه الصفحة.</div>
      <div style="display:flex;flex-direction:column;gap:2.5mm;flex:1;min-height:0">${arr.map(([t, items], k) => `<div class="sec" style="padding:2.5mm 4mm;flex:${big ? 1 : 'none'}"><b style="font-size:${big ? 13 : 11.5}pt">إملاء ${hd(i + k + 1)}: ${t}</b><div style="margin-top:1mm;line-height:${big ? 2.1 : 1.6}">${items.map(x => NK(x, per === 5 ? 17 : big ? 19 : 15)).join('<span style="margin:0 2.5mm;color:#94a3b8">◆</span>')}</div></div>`).join('')}</div>`));
    }
    return out;
  };

  R.quran = (tag, n, task, from, to) => {
    const s = X.surah(n);
    const len = s.verses.filter(v => v.id >= (from || 1) && (!to || v.id <= to)).reduce((a, v) => a + v.text.length, 0);
    const pt = len > 520 ? 19 : len > 380 ? 22 : len > 280 ? 25 : len > 200 ? 28 : 32;
    return P(`${H(`القرآن الكريم: سورة ${s.name}`, tag)}
    <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(180deg,#F0FDF4,#fff);border-radius:6mm">${X.surahFrame(n, from, to, pt).replace('border:1mm double #111', 'border:1mm double #16A34A')}</div>
    ${sec(1, 'أقرأُ مع المعلّم ثلاث مرّات', `<div class="row" style="font-size:13pt;font-weight:800">${[1, 2, 3].map(k => `<div class="cell" style="height:12mm">القراءة ${hd(k)} ☐</div>`).join('')}</div>`)}
    ${sec(2, task, `<div class="row">${[0, 1, 2].map(() => '<div class="cell" style="height:22mm"></div>').join('')}</div>`)}`);
  };

  R.front = (lvName, sub, visual, topic, games, guideIntro, steps, units, map, chartLabels, mastery) => [
    K.title(lvName, sub, visual).replace(/أحسب بثقة/g, 'أقرأ بثقة').replace('سلسلة علاج الضعف في الرياضيات', 'سلسلة علاج الضعف القرائي'),
    ...K.parentPages(topic, games, ['أقرأ ١٠ دقائق', 'ركن الأهل', 'أتكلّم بالفصحى', 'سورة قصيرة']),
    K.guide(guideIntro, steps, 'ألوان خشبيّة، ساعة توقيت لعدّاد القراءة، دفتر صغير للتعبير.').replace('تُكتب الجمل العدديّة وخطّ الأعداد من اليمين إلى اليسار كما في كتابتنا العربيّة.', 'الفتحة حمراء، والضمّة خضراء، والكسرة زرقاء، والسكون رماديّ في كلّ الكتاب.'),
    K.tracker(units).replace('<th>محسوس</th><th>مصوّر</th><th>مجرّد</th><th>الطلاقة (صحيحة/دقيقة)</th>', '<th>يقرأ بدقّة</th><th>يكتب صحيحاً</th><th>يتكلّم بالفصحى</th><th>عدّاد القراءة</th>'),
    K.adventureMap(map),
    P(`${H('معاييرُ الإتقان: متى ينتقل التلميذ؟', 'للمعلّم')}
      <div class="sec" style="font-size:12pt;line-height:1.8">معايير <b>مقترحة</b> مبنيّة على مبدأ «الإتقان قبل الانتقال»، يعدّلها المعلّم حسب صفّه. الأهمّ تقدّم التلميذ مقارنةً بنفسه.</div>
      <table style="font-size:12pt"><thead><tr style="height:12mm"><th>المهارة</th><th>معيار الإتقان</th></tr></thead><tbody>${mastery.map(([a, b]) => `<tr style="height:14mm"><td style="font-weight:800">${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm">${[['#16A34A', 'أتقن ✓', 'ينتقل إلى الوحدة التالية مع مراجعة أسبوعيّة.'], ['#F59E0B', 'قريب من الإتقان', 'يعيد صفحة التدرّب والعدّاد بعد يومين.'], ['#DC2626', 'يحتاج دعماً', 'يعود إلى المستوى السابق في المهارة الضعيفة بجلسات فرديّة.']].map(([c, t, d]) => `<div class="sec" style="border-color:${c};padding:3mm 4mm"><b style="color:${c};font-size:14pt">${t}</b><div style="font-size:11pt;line-height:1.7;margin-top:1mm">${d}</div></div>`).join('')}</div>`),
    R.counterChart(chartLabels),
  ];
  R.cert = (lvName, text, visual) => K.certificate(lvName, text, visual).replace('سلسلة «أحسب بثقة»', 'سلسلة «أقرأ بثقة»');
  R.render = (pages, out) => K.render(pages, out);
  return R;
}
module.exports = { makeR, NK, cw, P2, hd, shuffle, sec, pic, M, MT, X };

// صفحات مشتركة لمستويات «أكتب بجمال» ٢–٤: صناديق، نجوم، تقييم المعلّم، الغلاف الداخليّ، الدليل، لوحة النجوم، الشهادة
const C = ['#EF4444', '#F97316', '#D97706', '#16A34A', '#0D9488', '#2563EB', '#7C3AED', '#DB2777', '#0891B2', '#65A30D'];

module.exports = function pages(W, LV) {
  const { P, H, pic, hd, MT, sami } = W;
  const box = (title, inner, c = '#1E3A8A', extra = '') => `<div class="sec" style="padding:2.2mm 4mm 2.6mm;${/flex:1/.test(extra) ? 'display:flex;flex-direction:column;' : ''}${extra}"><div style="font-weight:800;font-size:13pt;color:${c};margin-bottom:1mm;display:flex;align-items:center;gap:2mm"><span style="width:3mm;height:3mm;border-radius:50%;background:${c};flex:none"></span>${title}</div>${inner}</div>`;
  const star = (c = '#F59E0B', s = 10) => `<svg viewBox="-12 -12 24 24" width="${s}mm" height="${s}mm" style="flex:none"><path d="M0-10 L2.9-3.2 10-3.1 4.5 1.6 6.2 9 0 4.9 -6.2 9 -4.5 1.6 -10-3.1 -2.9-3.2Z" fill="#fff" stroke="${c}" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
  const stars = () => `<div style="display:flex;align-items:center;justify-content:center;gap:4mm;font-size:12pt;font-weight:800">أقيّمُ خطّي:${star()}${star()}${star()}<span style="font-size:10.5pt;font-weight:600;color:#475569">(ألوّن نجمة لكلّ صفّ جميل)</span></div>`;
  const RUB = {
    2: ['يبدأ الحرف من المكان الصحيح', 'يضع الحرف على السطر، والنوازل تحته', 'يحافظ على حجم الحرف بين الخطوط', 'يضع النقاط في مكانها وبعددها', 'يمسك القلم مسكة صحيحة'],
    3: ['يكتب شكل الحرف المناسب لموضعه', 'يصل الحروف وصلاً صحيحاً', 'لا يصل الحروف الستّة بما بعدها', 'يترك مسافة بين الكلمات', 'يضع النقاط في مكانها وبعددها'],
    4: ['يكتب على السطر باستقامة', 'يترك مسافة متساوية بين الكلمات', 'يحافظ على حجم متناسق للحروف', 'يضع علامات الترقيم في مكانها', 'يكتب بسرعة مناسبة دون أن يفسد خطّه'],
  }[LV];
  const rubric = (c, list = RUB) => box('تقييم المعلّم (يضع ✓)', `<table style="width:100%;border-collapse:collapse;font-size:11pt;text-align:center">
    <tr style="font-weight:800;background:#F1F5F9"><td style="text-align:right;padding:1mm 2mm;border:.3mm solid #CBD5E1">المهارة</td>${['يُتقن', 'يقترب', 'يحتاج دعماً'].map(t => `<td style="width:22mm;border:.3mm solid #CBD5E1">${t}</td>`).join('')}</tr>
    ${list.map(r => `<tr><td style="text-align:right;padding:.8mm 2mm;border:.3mm solid #CBD5E1;font-weight:600">${r}</td>${'<td style="border:.3mm solid #CBD5E1"></td>'.repeat(3)}</tr>`).join('')}</table>`, c);
  const BIG = (t, pt, c = '#1E3A8A', fam = '') => `<div style="font-weight:900;font-size:${pt}pt;color:${c};line-height:1.25;${fam ? `font-family:${fam}` : ''}">${t}</div>`;
  const NAMES = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع'];

  const title = (sub, sample, pics) => P(`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6mm;text-align:center">
    <div style="border:.5mm solid #1E3A8A;border-radius:6mm;padding:1mm 8mm;font-weight:800;font-size:13pt;color:#1E3A8A">سلسلة الخطّ والكتابة الجميلة</div>
    ${BIG('أكتب بجمال', 60)}
    <div style="background:#1E3A8A;color:#fff;border-radius:4mm;padding:1mm 12mm;font-weight:900;font-size:22pt">المستوى ${NAMES[LV]}</div>
    ${BIG(sub, 20, '#F97316')}
    <div style="width:160mm">${sample}</div>
    <div style="display:flex;gap:6mm;height:40mm">${pics.map(id => `<div style="width:40mm">${pic(id, 'pic', true)}</div>`).join('')}</div>
    <div style="width:150mm;display:flex;flex-direction:column;gap:5mm;font-size:13pt;font-weight:700;margin-top:3mm">${['اسم التلميذ:', 'الصفّ والشعبة:', 'المدرسة:'].map(t => `<div style="display:flex;gap:3mm"><span>${t}</span><span style="flex:1;border-bottom:.5mm dotted #111"></span></div>`).join('')}</div></div>`);

  const STG = [['بإصبعي', 0], ['أتتبّع', 1], ['أتقن', 3], ['ألعب', 4], ['وحدي', 2], ['أبدع', 5]];
  const guide = (why, how, tips) => P(`${H('دليل المعلّم والأهل', 'للكبار')}
    ${box('ماذا يتعلّم طفلكم؟', `<div style="font-size:11.5pt;line-height:1.8">${why}</div>`)}
    ${box('كيف نستعمل الكتاب؟ (عشر دقائق يوميّاً)', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.2mm">${how.map(([t, d]) => { const s = (STG.find(x => x[0] === t) || ['', 1])[1]; return `<div style="border:.5mm solid ${MT.STAGES[s].c};background:${MT.STAGES[s].l};border-radius:3mm;padding:1.6mm 3mm;font-size:10.8pt;line-height:1.55"><b style="color:${MT.STAGES[s].c};font-size:12pt">${t}</b><br>${d}</div>`; }).join('')}</div>`)}
    ${box('نصائح مهمّة', `<div style="font-size:11pt;line-height:1.8">${tips.map(t => `• ${t}`).join('<br>')}</div>`, '#16A34A', 'flex:1')}`);

  const lines4 = W.textRow('', { mode: 'blank', H: 22 });
  const legend4 = () => box('السطر الرباعيّ: أين يقف الحرف؟', `<div style="display:flex;gap:4mm;align-items:center"><div style="flex:1">${W.textRow('كتب', { mode: 'model', H: 24 })}</div><div style="font-size:10.5pt;line-height:1.7;width:70mm">
    <span style="color:#94A3B8">┄</span> الخطّ العلويّ: تصل إليه الألف واللام والكاف.<br><span style="color:#EC4899">┄</span> خطّ الوسط: تصل إليه أسنان الباء والسين.<br><b>━</b> السطر: تجلس عليه الحروف.<br><span style="color:#94A3B8">┄</span> الخطّ السفليّ: تنزل إليه الجيم والعين والميم.</div></div>`, '#0D9488');

  const starChart = (units, sample) => P(`${H('لوحةُ نجومي', 'إنجازي')}
    ${sami(`كلّما أنهيتُ وحدة ألوّنُ نجمتها. ${hd(units.length)} نجوم = شهادة إتقان!`)}
    <div style="display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:1fr;gap:3mm;flex:1;min-height:0">${units.map((u, i) => `<div class="sec" style="display:flex;align-items:center;gap:4mm;padding:2mm 4mm;border-color:${C[i]};min-height:0"><svg viewBox="-12 -12 24 24" style="width:18mm;height:18mm;flex:none"><path d="M0-10 L2.9-3.2 10-3.1 4.5 1.6 6.2 9 0 4.9 -6.2 9 -4.5 1.6 -10-3.1 -2.9-3.2Z" fill="#fff" stroke="${C[i]}" stroke-width="1" stroke-linejoin="round"/><text y="2.6" font-family="Cairo" font-weight="900" font-size="6.5" text-anchor="middle" fill="${C[i]}">${hd(i + 1)}</text></svg><div style="min-width:0"><b style="font-size:12.5pt">${u.t}</b><div style="font-family:NaskhW;font-size:20pt;color:${C[i]};line-height:1.4">${sample(u, i)}</div></div></div>`).join('')}</div>`);

  const certificate = (what, sample) => P(`<div style="flex:1;border:2.4mm double #F59E0B;border-radius:8mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6mm;text-align:center;padding:10mm">
    <div style="width:38mm;height:38mm">${pic('star', 'pic', true)}</div>
    ${BIG('شهادة إتقان', 44, '#B45309')}
    <div style="font-size:16pt;font-weight:700;line-height:2">تُمنح هذه الشهادة للبطل/ة<br><span style="display:inline-block;width:120mm;border-bottom:.6mm dotted #111"></span></div>
    <div style="font-size:15pt;line-height:1.9">لإتمامه كتاب <b>«أكتب بجمال» المستوى ${NAMES[LV]}</b><br>${what}</div>
    <div style="width:140mm">${sample}</div>
    <div style="display:flex;gap:30mm;font-size:13pt;font-weight:700;margin-top:6mm"><span>المعلّم/ة: ..............</span><span>التاريخ: ..../..../٢٠٢..</span></div></div>`);

  // صفحتا «قبل» و«بعد»: rows = HTML صفوف النسخ
  const beforeAfter = (which, rows, intro) => {
    const k = which === 'قبل';
    return P(`${H(k ? 'خطّي قبل أن أبدأ' : 'خطّي بعد أن أنهيت', k ? 'قبل' : 'بعد')}
      ${sami(k ? intro : 'أكتبُ الشيء نفسه الآن، ثمّ أقارن مع صفحة «قبل» في أوّل الكتاب. كم تحسّنت!')}
      <div style="display:flex;gap:3mm;font-size:12.5pt;font-weight:700"><span>التاريخ:</span><span style="flex:1;border-bottom:.5mm dotted #111"></span><span>اسمي:</span><span style="flex:2;border-bottom:.5mm dotted #111"></span></div>
      ${k ? '' : `<div style="display:flex;justify-content:center;gap:6mm;font-size:12pt;font-weight:800">رأيُ المعلّم: <span>ممتاز ☐</span><span>جيّد جدّاً ☐</span><span>يحتاج تدريباً ☐</span></div>`}
      ${box('أنظرُ إلى النموذج الأزرق، وأكتبُ مثله في المساحة الفارغة', rows, k ? '#F97316' : '#16A34A', 'flex:1')}`);
  };

  // صفحة «أكتب اسمي»: يكتب المعلّم الاسم بالقلم في الصفّ الأوّل
  const myName = (font = 'naskh', extra = '') => P(`${H('أكتبُ اسمي', 'أبدع')}
    ${sami('يكتبُ المعلّم أو أحد والديّ اسمي في الصفّ الأوّل بخطّ واضح، ثمّ أكتبه أنا في الصفوف التالية.')}
    ${box('اسمي', [0, 1, 2].map(() => W.textRow('', { mode: 'blank', H: 21, font })).join(''), '#7C3AED')}
    ${box('اسمُ أبي', [0, 1].map(() => W.textRow('', { mode: 'blank', H: 21, font })).join(''), '#0D9488')}
    ${box('اسمُ مدرستي', [0, 1].map(() => W.textRow('', { mode: 'blank', H: 21, font })).join(''), '#D97706', 'flex:1')}${extra}`);

  return { C, box, star, stars, rubric, BIG, title, guide, legend4, starChart, certificate, beforeAfter, myName, lines4, NAMES };
};

// واجبُ السبت (عربيّة) — الجولة الثانية من الواجب الاعتياديّ: قراءة وفهم، إملاء، قواعد، تعبير (الصفّ ٢–٦)
// التشغيل: node daily-cards/arabic4.js → daily-cards/out/arabic4-grade{2..6}.png و arabic4-ans-grade{2..6}.png
// يعيدُ استعمالَ تنسيقِ game2.js.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316',
    story: 'صباحَ الأحد، لبسَ عليٌّ زيَّه المدرسيَّ النظيف، وحملَ حقيبتَه. وصلَ إلى المدرسةِ مبكّراً، فسلّمَ على معلّمتِه وقال: صباحُ الخير. ثمّ جلسَ في مقعدِه، وأخرجَ قلمَه ودفترَه.',
    qs: [['ماذا لبسَ عليٌّ صباحَ الأحد؟', 'لبسَ زيَّه المدرسيَّ النظيف.'], ['ماذا قالَ عليٌّ لمعلّمتِه؟', 'قال: صباحُ الخير.']],
    sp: { title: 'ت أم ط؟', hint: 'أُكملُ الكلمةَ بالحرفِ المناسب: (ت) أو (ط).', type: 'fill', items: ['_الب', '_اج', '_ائرة', '_وت', 'خيـ_', '_لميذ'], ans: ['طالب، تاج، طائرة', 'توت، خيط، تلميذ'] },
    gr: { title: 'المفردُ والمثنّى', hint: 'أكتبُ المثنّى لكلِّ كلمة.', type: 'pairs', items: ['كتاب', 'حقيبة', 'معلّم', 'نافذة'], ans: ['كتاب ← كتابان', 'حقيبة ← حقيبتان', 'معلّم ← معلّمان', 'نافذة ← نافذتان'] },
    ex: { t: 'أكتبُ جملتين عن مدرستي.', w: ['صفّي', 'معلّمتي', 'أحبُّ', 'أتعلّمُ'], lines: 2 } },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A',
    story: 'في الصباحِ الباكر، خرجَ يوسفُ مع أبيه إلى المخبز. رأى الخبّازَ يعجنُ العجين، ثمّ يضعُه في التنّورِ الحارّ. اشترى الأبُ عشرةَ أرغفةٍ ساخنة، فأعطى يوسفُ رغيفاً لجارِهم الكبيرِ في السنّ، فدعا له الجارُ بالخير.',
    qs: [['إلى أينَ خرجَ يوسفُ مع أبيه؟', 'خرجَ معه إلى المخبز.'], ['ماذا فعلَ يوسفُ بالرغيف؟', 'أعطاه لجارِهم الكبيرِ في السنّ.']],
    sp: { title: 'التاءُ المربوطةُ والمبسوطة', hint: 'أُكملُ بـ (ة) أو (ت).', type: 'fill', items: ['مدرسـ_', 'بنـ_', 'سمكـ_', 'وقـ_', 'حديقـ_', 'نبا_'], ans: ['مدرسة، بنت، سمكة', 'وقت، حديقة، نبات'] },
    gr: { title: 'جمعُ المذكّرِ والمؤنّثِ السالم', hint: 'أكتبُ جمعَ كلِّ كلمة.', type: 'pairs', items: ['خبّاز', 'معلّمة', 'فلّاح', 'لاعبة'], ans: ['خبّاز ← خبّازون (جمع مذكّر سالم)', 'معلّمة ← معلّمات (جمع مؤنّث سالم)', 'فلّاح ← فلّاحون (جمع مذكّر سالم)', 'لاعبة ← لاعبات (جمع مؤنّث سالم)'] },
    ex: { t: 'أكتبُ ثلاثَ جملٍ عن فطوري في الصباح.', w: ['الخبز', 'الحليب', 'صحّيّ', 'أشكرُ الله'], lines: 3 } },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB',
    story: 'يومَ الأحد، وصلَ تلميذٌ جديدٌ اسمُه كرّار إلى الصفِّ الرابع. جلسَ وحيداً في الاستراحة، لا يعرفُ أحداً. اقتربَ منه عبّاسٌ وقدّمَ له نصفَ شطيرتِه، ثمّ عرّفَه على أصدقائه. وفي آخرِ اليومِ قالَ كرّار: كنتُ خائفاً في الصباح، لكنّني الآنَ أشعرُ أنّ المدرسةَ بيتي الثاني.',
    qs: [['كيفَ كانَ كرّارُ في الاستراحة؟ ولماذا؟', 'جلسَ وحيداً، لأنّه لا يعرفُ أحداً.'], ['ماذا فعلَ عبّاسٌ ليساعدَ كرّار؟', 'قدّمَ له نصفَ شطيرتِه، وعرّفَه على أصدقائه.']],
    sp: { title: 'همزةُ القطعِ والوصل', hint: 'أضعُ دائرةً حولَ الكتابةِ الصحيحة.', type: 'pick', items: [['أصدقاء', 'اصدقاء'], ['إنتظرَ', 'انتظرَ'], ['أرسلَ', 'ارسلَ'], ['إستقبلَ', 'استقبلَ'], ['إسم', 'اسم'], ['أخت', 'اخت']], ans: ['أصدقاء (قطع)', 'انتظرَ (وصل)', 'أرسلَ (قطع)', 'استقبلَ (وصل)', 'اسم (وصل)', 'أخت (قطع)'] },
    gr: { title: 'الماضي والمضارعُ والأمر', hint: 'أضعُ كلَّ فعلٍ في صندوقِه.', type: 'sort', items: ['وصلَ', 'يعرفُ', 'ساعِدْ', 'قدّمَ', 'يشعرُ', 'اقتربْ'], boxes: ['ماضٍ', 'مضارع', 'أمر'], ans: ['ماضٍ: وصلَ، قدّمَ', 'مضارع: يعرفُ، يشعرُ', 'أمر: ساعِدْ، اقتربْ'] },
    ex: { t: 'أكتبُ أربعَ جملٍ: كيفَ أرحّبُ بزميلٍ جديدٍ في صفّي؟', w: ['أبتسمُ', 'أُعرّفُه', 'أُشاركُه', 'صديق'], lines: 4 } },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA',
    story: 'وجدَ حيدرُ محفظةً على الرصيفِ قربَ المدرسة، وفيها نقودٌ وبطاقةٌ تحملُ اسمَ صاحبِها. تردّدَ قليلاً، ثمّ تذكّرَ قولَ معلّمِه: الأمانةُ كنزٌ لا يفنى. فذهبَ بها إلى مديرِ المدرسة، فاتّصلَ المديرُ بصاحبِها. فرحَ الرجلُ كثيراً، وأرادَ أن يكافئَ حيدراً، فقالَ حيدر: لا أريدُ جزاءً، يكفيني أنّي فعلتُ الصواب.',
    qs: [['كيفَ وصلتِ المحفظةُ إلى صاحبِها؟', 'ذهبَ بها حيدرُ إلى مديرِ المدرسة، فاتّصلَ المديرُ بصاحبِها.'], ['ما الصفةُ الجميلةُ التي ظهرتْ في حيدر؟ استدلَّ بجملةٍ من النصّ.', 'الأمانة، والدليل: «لا أريدُ جزاءً، يكفيني أنّي فعلتُ الصواب».']],
    sp: { title: 'الهمزةُ المتوسّطة', hint: 'أضعُ دائرةً حولَ الكتابةِ الصحيحة.', type: 'pick', items: [['مسألة', 'مسئلة'], ['سئال', 'سؤال'], ['ذئب', 'ذأب'], ['فؤاد', 'فئاد'], ['هيأة', 'هيئة'], ['رأس', 'رئس']], ans: ['مسألة', 'سؤال', 'ذئب', 'فؤاد', 'هيئة', 'رأس'] },
    gr: { title: 'المبتدأُ والخبر', hint: 'أضعُ خطّاً تحتَ المبتدأ، وخطّينِ تحتَ الخبر.', type: 'mark', items: ['الأمانةُ كنزٌ.', 'حيدرٌ أمينٌ.', 'المديرُ حكيمٌ.', 'الصدقُ منجاةٌ.'], ans: ['المبتدأ: الأمانةُ، حيدرٌ، المديرُ، الصدقُ', 'الخبر: كنزٌ، أمينٌ، حكيمٌ، منجاةٌ'] },
    ex: { t: 'أكتبُ خمسَ جملٍ عن موقفٍ ظهرتْ فيه الأمانةُ أو الصدق.', w: ['وجدتُ', 'أعدتُ', 'شعرتُ', 'الأمانة'], lines: 5 } },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777',
    story: 'يبدأُ عبدُ الله يومَه بقراءةِ صفحتينِ من كتاب، فقد أدركَ أنّ القراءةَ غذاءُ العقل. وفي مكتبةِ المدرسةِ اكتشفَ قصصاً عن العلماءِ العرب؛ فعرفَ أنّ ابنَ الهيثمِ درسَ الضوءَ والبصريّات، وأنّ الخوارزميَّ وضعَ أسسَ علمِ الجبر. فصارَ يحلمُ أن يكونَ عالماً يخدمُ وطنَه، وكتبَ في دفترِه: مَن جدَّ وجد.',
    qs: [['لماذا يبدأُ عبدُ الله يومَه بالقراءة؟', 'لأنّه أدركَ أنّ القراءةَ غذاءُ العقل.'], ['اذكرْ عالِمَينِ وردا في النصّ، وما اشتهرَ به كلٌّ منهما.', 'ابنُ الهيثم: الضوءُ والبصريّات، والخوارزميّ: علمُ الجبر.']],
    sp: { title: 'الألفُ اللّيّنةُ في آخرِ الكلمة', hint: 'أختارُ الصحيح: تُكتبُ ياءً (ى) في الرباعيّ فأكثر، إلّا إذا سبقتْها ياء.', type: 'pick', items: [['مستوى', 'مستوا'], ['انتها', 'انتهى'], ['قضايى', 'قضايا'], ['ارتقى', 'ارتقا'], ['هدايا', 'هدايى'], ['يتمنّا', 'يتمنّى']], ans: ['مستوى', 'انتهى', 'قضايا (سبقتْها ياء)', 'ارتقى', 'هدايا (سبقتْها ياء)', 'يتمنّى'] },
    gr: { title: 'كانَ وأخواتُها', hint: 'أُدخلُ الفعلَ الناسخَ على الجملة، وأغيّرُ ما يلزم.', type: 'trans', items: [['القراءةُ مفيدةٌ', 'ما زالَ'], ['العلماءُ مبدعونَ', 'كانَ'], ['عبدُ الله عالمٌ', 'صارَ']], ans: ['ما زالتِ القراءةُ مفيدةً', 'كانَ العلماءُ مبدعينَ', 'صارَ عبدُ الله عالماً'] },
    ex: { t: 'أكتبُ ستَّ جملٍ عن كتابٍ قرأتُه أو عالِمٍ أُعجبتُ به.', w: ['قرأتُ', 'تعلّمتُ', 'أنصحُ', 'المكتبة'], lines: 6 } },
];

const hero = (c, s = 92) => `<svg viewBox="0 0 70 80" width="${s}" height="${s * 8 / 7}"><rect x="15" y="2" width="30" height="26" rx="3" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="21" y="12" width="6" height="6" fill="#0f172a"/><rect x="33" y="12" width="6" height="6" fill="#0f172a"/><rect x="25" y="21" width="10" height="3" fill="#0f172a"/><rect x="12" y="30" width="36" height="28" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="47" y="14" width="18" height="24" rx="2" fill="#fff" stroke="#0f172a" stroke-width="2.5"/><path d="M50 21h12M50 26h12M50 31h8" stroke="#0f172a" stroke-width="2"/></svg>`;
const quest = (no, icon, t, body) => `<div class="q"><div class="qh"><span class="qi">${icon}</span><span class="qt">${no}. ${t}</span></div><div class="qb">${body}</div></div>`;
const line = () => '<div class="ln"></div>';
const block = ch => `<span class="bk">${ch}</span>`;

function spBody(sp) {
  if (sp.type === 'pick') return sp.items.map((o, i) => `<div class="pk"><em>${'١٢٣٤٥٦'[i]}</em>${o.map(block).join('<i>أم</i>')}</div>`).join('');
  return `<div class="fl">${sp.items.map(w => `<span class="fw">${w.replace('_', '<span class="eb"></span>')}</span>`).join('')}</div>`;
}
function grBody(g) {
  if (g.type === 'pairs') return `<div class="fl two2">${g.items.map(w => `<span class="fw sm">${w} ⟵ <span class="wl2"></span></span>`).join('')}</div>`;
  if (g.type === 'sort') return `<div class="pool">${g.items.map(block).join('')}</div><div class="bxs b3">${g.boxes.map(b => `<div class="sb"><b>${b}</b></div>`).join('')}</div>`;
  if (g.type === 'mark') return `<div class="mk">${g.items.map((s, i) => `<div><em>${'١٢٣٤'[i]}</em>${s}</div>`).join('')}</div>`;
  return g.items.map(([s, v]) => `<div class="tr2"><span class="vb">${v}</span><span>+</span><span class="sn">${s}</span><span class="eq">⟵</span></div>${line()}`).join('');
}

function card(g) {
  const qs = g.qs.map(([q], i) => `<div class="cq"><b>${['١', '٢'][i]}.</b> ${q}</div>${line()}${g.n >= 4 ? line() : ''}`).join('');
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">واجبُ اللغةِ العربيّة</div><div class="lv">أقرأُ بصوتٍ عالٍ، وأكتبُ بخطٍّ جميل ✍️</div></div><div class="gr">${g.name}</div></div>
  ${quest('١', '📖', 'أقرأُ النصَّ وأُجيب', `<div class="story">${g.story}</div><div class="hint">🎯 أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ بجملةٍ تامّة.</div>${qs}`)}
  ${quest('٢', '✍️', `الإملاء: ${g.sp.title}`, `<div class="hint">${g.sp.hint}</div>${spBody(g.sp)}`)}
  ${quest('٣', '📐', `القواعد: ${g.gr.title}`, `<div class="hint">${g.gr.hint}</div>${grBody(g.gr)}`)}
  ${quest('٤', '🖊️', 'التعبير', `<div class="cq">${g.ex.t}</div><div class="hw">💡 كلماتٌ تساعدُني: ${g.ex.w.map(w => `<span>${w}</span>`).join('')}</div>${Array(g.ex.lines).fill(line()).join('')}`)}
  <div class="ft">📸 أحلُّ في الورقةِ أو في دفتري، وأرسلُ الصورةَ للمشرف · <b>الحلولُ تُنشرُ مساءً</b></div>
</div>`;
}

function ansCard(g) {
  const row = (t, b) => `<div class="ar"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">حلولُ واجبِ العربيّة</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('📖 القراءة', g.qs.map(([q, a]) => `${q}<br><b>${a}</b>`).join('<br>'))}
  ${row(`✍️ ${g.sp.title}`, `<b>${g.sp.ans.join('<br>')}</b>`)}
  ${row(`📐 ${g.gr.title}`, `<b>${g.gr.ans.join('<br>')}</b>`)}
  ${row('🖊️ التعبير', 'تُقبَلُ كلُّ إجابةٍ سليمةِ اللغةِ والإملاء، مترابطةِ الجمل، تنتهي كلُّ جملةٍ فيها بنقطة. ⭐ أجملُ تعبيرٍ يُنشَرُ في الكروب')}
  <div class="ft">أحسنتَ يا بطل! 🌟</div>
</div>`;
}

const css = fs.readFileSync(path.join(__dirname, 'game2.js'), 'utf8').split('<style>')[1].split('</style>')[0] + `
  .two2{grid-template-columns:repeat(2,1fr)}
  .mk{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mk div{display:flex;align-items:center;gap:12px;font-size:36px;font-weight:900;background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:8px 14px;line-height:2}
  .mk em{font-style:normal;font-size:22px;color:#fff;background:var(--c);border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;flex:none}
  .tr2{display:flex;align-items:center;gap:12px;font-size:32px;font-weight:900}
  .tr2 .vb{background:var(--c);color:#fff;border-radius:8px;padding:0 14px}
  .tr2 .sn{background:#fff;border:3px solid #CBD5E1;border-radius:8px;padding:0 14px}
`;

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${G.map(card).join('')}${G.map(ansCard).join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.card')].flatMap((cd, ci) => [...cd.querySelectorAll('.q,.ar')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? `${ci}:${i}` : 0; }).filter(Boolean)));
  if (over.length) console.log('OVERFLOW', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) {
    const g = G[i % G.length];
    await els[i].screenshot({ path: path.join(out, i < G.length ? `arabic4-grade${g.n}.png` : `arabic4-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();

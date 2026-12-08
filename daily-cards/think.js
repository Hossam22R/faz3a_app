// «تحدّي العباقرة»: أربعة ألغاز تفكير عالٍ لكلّ صفّ (كروب نجوم البراعم) + بطاقة حلول مسائيّة
// التشغيل: node daily-cards/think.js → daily-cards/out/think-grade{2..6}.png و think-ans-grade{2..6}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

// lad: سُلّم الكلمات (حرف واحد يتغيّر في كلّ درجة) | har: الحركة تغيّر المعنى | code: الشيفرة | logic: لغز منطقي
const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6',
    rd: { t: 'جلسَ سامي يحلُّ لغزاً صعباً. حاولَ مرّةً فلم ينجحْ، ثمّ حاولَ مرّةً ثانية. <mark>فكّرَ بهدوءٍ فوجدَ الحلّ</mark>، ففرحَ كثيراً.', q: 'ماذا فعلَ سامي عندما لم ينجح؟', a: 'حاولَ مرّةً ثانيةً وفكّرَ بهدوء.' },
    lad: { from: 'نار', to: 'نوم', clues: ['ضوءٌ يُنير'], ans: ['نور'] },
    har: [{ opts: ['العَلَم', 'العِلْم'], sents: ['نرفعُ ____ في الصباح.', '____ نورٌ يُضيءُ العقول.'], ans: ['العَلَم', 'العِلْم'] }],
    code: { key: [['١', 'ب'], ['٢', 'ي'], ['٣', 'أ'], ['٤', 'م'], ['٥', 'ح'], ['٦', 'ن']], groups: [['٣', '٥', '١'], ['٣', '٤', '٢']], ans: 'أحبُّ أمّي' },
    logic: { lines: ['زينبُ وعليٌّ وحسنٌ أكلوا: تفّاحةً وموزةً وبرتقالة، كلٌّ واحدة.', 'عليٌّ أكلَ الموزة.', 'زينبُ لم تأكلِ التفّاحة.'], ask: 'ماذا أكلَ حسن؟', ans: 'حسنٌ أكلَ التفّاحة (وزينبُ البرتقالة).' } },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0',
    rd: { t: 'قالتِ المعلّمةُ لتلاميذِها: <mark>العقلُ يقوى كلّما درّبناه</mark>، مثلَ العضلةِ تماماً. لذلك نقرأُ القصصَ ونحلُّ الألغاز. ومَن يتعبْ قليلاً اليومَ، يفرحْ كثيراً غداً.', q: 'بماذا شبّهتِ المعلّمةُ العقل؟', a: 'شبّهتْهُ بالعضلة.' },
    lad: { from: 'كتب', to: 'قلم', clues: ['حيوانٌ وفيٌّ يحرسُ البيت', 'ينبضُ في صدري'], ans: ['كلب', 'قلب'] },
    har: [{ opts: ['كَتَبَ', 'كُتُب'], sents: ['____ عليٌّ الدرسَ.', 'في المكتبةِ ____ كثيرة.'], ans: ['كَتَبَ', 'كُتُبٌ'] },
      { opts: ['جَدّ', 'جِدّ'], sents: ['الـ____ والاجتهادُ طريقُ النجاح.', 'يحكي لي ____ القصص.'], ans: ['جِدُّ', 'جَدّي'] }],
    code: { key: [['١', 'ق'], ['٢', 'م'], ['٣', 'ل'], ['٤', 'ذ'], ['٥', 'ت'], ['٦', 'ب'], ['٧', 'ا'], ['٨', 'ن'], ['٩', 'و'], ['١٠', 'ه']], groups: [['٧', '٣', '٩', '١', '٥'], ['٢', '٨'], ['٤', '١٠', '٦']], ans: 'الوقتُ من ذهب' },
    logic: { lines: ['لعليٍّ وزينبَ وحسنٍ ثلاثُ حقائب: حمراءُ وزرقاءُ وخضراء.', 'حقيبةُ عليٍّ ليست حمراء.', 'حقيبةُ زينبَ ليست زرقاءَ ولا حمراء.'], ask: 'لِمَن الحقيبةُ الحمراء؟', ans: 'لحسن (زينبُ الخضراء، وعليٌّ الزرقاء).' } },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF',
    rd: { t: 'وُلِدَ العالمُ ابنُ الهيثمِ في مدينةِ البصرة، وكان يسألُ دائماً: لماذا؟ وكيف؟ <mark>لم يقبلْ فكرةً قبلَ أن يجرّبَها</mark> بنفسِه، وبهذه الطريقةِ صارَ من أعظمِ علماءِ الضوءِ في التاريخ.', q: 'ما السؤالانِ اللذانِ كانَ يسألُهما ابنُ الهيثم؟', a: 'لماذا؟ وكيف؟' },
    lad: { from: 'سمك', to: 'قلب', clues: ['خيطٌ من معدنٍ تسري فيه الكهرباء', 'أخذَ الشيءَ بالقوّة'], ans: ['سلك', 'سلب'] },
    har: [{ opts: ['عَلَم', 'عِلْم', 'عَلِمَ'], sents: ['رفرفَ ____ العراقِ عالياً.', '____ أبي بنجاحي ففرح.', 'طالبُ ____ لا يملّ.'], ans: ['عَلَمُ', 'عَلِمَ', 'عِلْمٍ'] }],
    code: { hint: 'كلُّ رقمٍ هو ترتيبُ الحرفِ في الحروفِ الهجائيّة: أ = ١، ب = ٢، ت = ٣، ث = ٤ … أكملِ العدَّ بنفسك!', groups: [['١', '٢٣', '١٨', '٢٣', '٢٤'], ['٢٥', '٢٧', '١٠']], ans: 'العِلمُ نور' },
    logic: { lines: ['في سباقٍ للجري:', 'سارةُ وصلت قبلَ مريم.', 'نورُ وصلت بعدَ مريم.', 'هدى وصلت قبلَ سارة.'], ask: 'رتِّبْهنَّ من الأولى إلى الأخيرة.', slots: 4, ans: 'هدى ← سارة ← مريم ← نور' } },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF',
    rd: { t: 'في بيتِ الحكمةِ ببغدادَ عاشَ العالمُ محمّدُ بنُ موسى الخوارزميّ. كتبَ كتاباً في علمِ الجبرِ ما زالَ الناسُ يتعلّمونَ منه، ومن اسمِه جاءتْ كلمةُ «خوارزميّة» التي تعملُ بها الحواسيبُ اليوم. <mark>العلمُ الحقيقيُّ يعيشُ بعدَ صاحبِه</mark>.', q: 'في أيِّ مدينةٍ عاشَ الخوارزميّ؟ ولماذا نتذكّرُه اليوم؟', a: 'في بغداد؛ لأنّه كتبَ في الجبر، ومن اسمِه جاءتْ «خوارزميّة».' },
    lad: { from: 'جمل', to: 'حجر', clues: ['أرضٌ مرتفعةٌ عظيمة', 'نربطُ به الأشياء', 'سائلٌ نكتبُ به'], ans: ['جبل', 'حبل', 'حبر'] },
    har: [{ opts: ['البَرّ', 'البُرّ', 'البِرّ'], sents: ['____ بالوالدينِ طاعةٌ لله.', 'سافرنا في ____ لا في البحر.', 'خبزٌ من دقيقِ ____.'], ans: ['البِرُّ', 'البَرِّ', 'البُرِّ'] }],
    code: { hint: 'كُتِبَ مكانَ كلِّ حرفٍ الحرفُ الذي يليه في الترتيبِ الهجائيّ: أ ← ب ، ب ← ت ، ت ← ث …', letters: [['ب', 'ظ', 'م', 'ت'], ['ب', 'م', 'غ', 'م', 'ن']], ans: 'اطلبِ العلم' },
    logic: { lines: ['أعمارُ أربعةِ إخوة: ٦ و٨ و١٠ و١٢ سنة.', 'عمرُ دانة نصفُ عمرِ أحمد.', 'جعفرٌ أكبرُ من باقر.'], ask: 'كم عمرُ كلِّ واحد؟', names: ['أحمد', 'باقر', 'جعفر', 'دانة'], ans: 'دانة ٦ ، باقر ٨ ، جعفر ١٠ ، أحمد ١٢' } },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5',
    rd: { t: 'ليسَ كلُّ ما نسمعُه صحيحاً؛ <mark>فالعاقلُ يسألُ عن الدليلِ قبلَ أن يصدّق</mark>: مَن قالَ هذا؟ وكيفَ عرف؟ وفي لغزِ اليومِ ستسمعُ ثلاثةَ أقوال، واحدٌ منها فقط صادق. فكنْ قاضياً عادلاً، ولا تحكمْ إلّا بدليل.', q: 'اذكرْ سؤالينِ يسألُهما العاقلُ قبلَ أن يصدّق.', a: 'مَن قالَ هذا؟ وكيفَ عرف؟' },
    lad: { from: 'حجر', to: 'أخت', clues: ['وقتُ أوّلِ صلاةٍ في اليوم', 'اعتزازٌ بما نملك', 'جزءٌ من الرِّجْلِ فوقَ الرُّكبة', 'عكسُ «أعطى»'], ans: ['فجر', 'فخر', 'فخذ', 'أخذ'] },
    har: [{ opts: ['ما أجملَ السماءَ!', 'ما أجملُ السماءِ؟'], sents: ['أتعجّبُ: ____', 'أسألُ (الجواب: نجومُها): ____'], ans: ['ما أجملَ السماءَ!', 'ما أجملُ السماءِ؟'] }],
    code: { hint: 'اكتشفِ القاعدةَ بنفسك: كلمةُ «قلم» تُكتبُ بالشيفرة «كمن».', letters: [['ن', 'ه'], ['ح', 'ذ'], ['ي', 'ح', 'ذ']], ans: 'مَن جدَّ وجد', rule: 'كلُّ حرفٍ صارَ الحرفَ الذي يليه هجائيّاً' },
    logic: { lines: ['انكسرتِ المزهريّة! قالَ عليّ: «حسنٌ كسرَها».', 'قالَ حسن: «لم أكسرْها».', 'قالَ زيد: «أنا لم أكسرْها».', 'واحدٌ فقط منهم قالَ الصدق.'], ask: 'مَن كسرَ المزهريّة؟ ومَن الصادق؟', ans: 'زيدٌ كسرَها، والصادقُ حسن.' } },
];

const stars = n => `<span class="sr">${'★'.repeat(n)}</span>`;
const blank = (w = 150) => `<span class="bl" style="min-width:${w}px"></span>`;

function ladder(d) {
  const rung = (w, cl) => `<div class="rg"><span class="wd ${w ? '' : 'em'}">${w || ''}</span>${cl ? `<span class="cl">${cl}</span>` : ''}</div>`;
  return `<div class="ld">${rung(d.from)}${d.clues.map(c => rung('', c)).join('')}${rung(d.to)}</div>`;
}
function har(list) {
  return list.map(h => `<div class="hb"><div class="op">${h.opts.map(o => `<span>${o}</span>`).join('')}</div>${h.sents.map(s => `<div class="hs">${s.replace('____', blank(h.opts[0].length > 8 ? 300 : 130))}</div>`).join('')}</div>`).join('');
}
function code(d) {
  let top = '';
  if (d.key) top = `<div class="ky">${d.key.map(([a, b]) => `<span><b>${a}</b>${b}</span>`).join('')}</div>`;
  if (d.hint) top += `<div class="ht">${d.hint}</div>`;
  const src = d.groups || d.letters;
  const word = g => `<div class="cw">${g.map(x => `<div class="cc"><span class="cn ${d.letters ? 'lt' : ''}">${x}</span><span class="cb"></span></div>`).join('')}</div>`;
  return `${top}<div class="cr">${src.map(word).join('')}</div>`;
}
function logic(d) {
  let a = `<div class="lq">${d.lines.map(l => `<div>${l}</div>`).join('')}</div><div class="la">${d.ask}</div>`;
  if (d.slots) a += `<div class="sl">${Array.from({ length: d.slots }, (_, i) => `<span>${['١', '٢', '٣', '٤'][i]}</span>${blank(95)}`).join('')}</div>`;
  else if (d.names) a += `<div class="nm">${d.names.map(n => `<span>${n} = ${blank(60)}</span>`).join('')}</div>`;
  else a += `<div class="sl">${blank(440)}</div>`;
  return a;
}
const pz = (t, s, sub, body, cls = '') => `<div class="pz ${cls}"><div class="ph"><span>${t}</span>${stars(s)}</div><div class="ps">${sub}</div><div class="pb">${body}</div></div>`;

function card(g) {
  return `<div class="card" style="--c:${g.c};--l:${g.l}">
  <div class="top"><div class="br">🧠</div><div><div class="gt">تحدّي العباقرة</div><div class="dt">مهمّةُ يومِ الثلاثاء · أربعةُ ألغازٍ من السهلِ إلى الأصعب</div></div><div class="gr">${g.name}</div></div>
  <div class="rd"><div class="ph"><span>📖 أقرأُ بصوتٍ عالٍ، ثمّ أكتب</span></div>
    <div class="rt">${g.rd.t}</div>
    <div class="wr"><div class="wl"><b>أ.</b> أنسخُ الجملةَ الملوّنةَ بخطٍّ جميل:</div><div class="ln"></div>
    <div class="wl"><b>ب.</b> ${g.rd.q}</div><div class="ln"></div></div></div>
  <div class="grid">
    ${pz('١. سُلّمُ الكلمات', 1, 'أغيّرُ حرفاً واحداً فقط في كلِّ درجة، وأستعينُ بالتلميح.', ladder(g.lad))}
    ${pz('٢. الحركةُ تغيّرُ المعنى', 2, 'أضعُ كلَّ كلمةٍ في جملتِها الصحيحة.', har(g.har))}
    ${pz('٣. فُكَّ الشيفرة', 3, 'أكتبُ الحرفَ تحتَ كلِّ رمزٍ لأكتشفَ الحكمة.', code(g.code))}
    ${pz('٤. لغزُ العباقرة', 4, 'أقرأُ كلَّ جملةٍ وأستنتج.', logic(g.logic), 'hard')}
  </div>
  <div class="ft"><b>يا أهلَنا:</b> ساعدوا بالسؤالِ لا بالجواب · نرسلُ الحلَّ <b>مساءَ اليوم</b> · أوّلُ من يحلُّ الأربعةَ صحيحةً نعلنُ اسمَه 🏆</div>
</div>`;
}

function ansCard(g) {
  const chain = [g.lad.from, ...g.lad.ans, g.lad.to].join(' ← ');
  const h = g.har.map(x => x.sents.map((s, i) => s.replace('____', `<b>${x.ans[i]}</b>`)).join('<br>')).join('<br>');
  const cd = `<b>${g.code.ans}</b>${g.code.rule ? `<div class="rl">القاعدة: ${g.code.rule} (م ← ن ، ج ← ح …)</div>` : ''}`;
  const row = (t, b, f = 1) => `<div class="ar" style="flex:${f}"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  return `<div class="card ans" style="--c:${g.c};--l:${g.l}">
  <div class="top"><div class="br">✅</div><div><div class="gt">حلولُ تحدّي العباقرة</div><div class="dt">كيف فكّرتَ؟ قارنْ إجابتَك</div></div><div class="gr">${g.name}</div></div>
  ${row('📖 القراءة والكتابة', `${g.rd.q}<br><b>${g.rd.a}</b>`)}
  ${row('١. سُلّمُ الكلمات', `<b>${chain}</b>`)}
  ${row('٢. الحركةُ تغيّرُ المعنى', h, 1.7)}
  ${row('٣. الشيفرة', cd)}
  ${row('٤. لغزُ العباقرة', `<b>${g.logic.ans}</b>`)}
  <div class="ft">أحسنتم يا أبطال! 🌟 من حلَّ لغزاً واحداً فقد فكّر، ومن حلَّ الأربعةَ فهو عبقريُّ اليوم.</div>
</div>`;
}

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:1880px;box-sizing:border-box;padding:30px 36px;display:flex;flex-direction:column;gap:16px;
    background:radial-gradient(circle at 85% 15%,#fff 0,transparent 35%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%);position:relative;overflow:hidden}
  .card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
  .top{display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,#0f172a,#1e293b 60%,var(--c));color:#fff;border-radius:34px;padding:10px 24px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .top>div:nth-child(2){flex:1}
  .br{font-size:60px}
  .gt{font-size:52px;font-weight:900;line-height:1.15}
  .dt{font-size:24px;font-weight:700;color:#FDE68A}
  .gr{background:#fff;color:var(--c);font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px;white-space:nowrap}
  .grid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px}
  .pz{background:#fff;border:5px solid var(--c);border-radius:30px;display:flex;flex-direction:column;overflow:hidden;min-height:0;box-shadow:0 6px 0 rgba(0,0,0,.07)}
  .pz.hard{border-color:#0f172a;background:#FFFBEB}
  .ph{background:var(--c);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:4px 20px;font-size:29px;font-weight:900}
  .hard .ph{background:#0f172a}
  .sr{color:#FDE047;font-size:26px;letter-spacing:2px}
  .ps{font-size:21px;font-weight:700;color:#475569;padding:4px 18px 0;line-height:1.5}
  .pb{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:6px 18px 12px}
  .ld{display:flex;flex-direction:column;gap:6px;position:relative;padding-right:14px;border-right:8px solid #CBD5E1}
  .rg{display:flex;align-items:center;gap:12px}
  .wd{min-width:118px;height:58px;box-sizing:border-box;border-radius:14px;background:var(--l);border:4px solid var(--c);font-size:36px;font-weight:900;color:#0f172a;display:flex;align-items:center;justify-content:center;flex:none}
  .wd.em{background:#fff;border-style:dashed}
  .cl{font-size:22px;font-weight:700;color:#334155;line-height:1.35}
  .hb{display:flex;flex-direction:column;gap:6px}
  .hb+.hb{border-top:3px dashed #E2E8F0;padding-top:8px}
  .op{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
  .op span{font-size:27px;font-weight:900;color:#7C2D12;background:#FFEDD5;border:3px solid #FDBA74;border-radius:14px;padding:0 14px}
  .hs{font-size:26px;font-weight:700;color:#0f172a;line-height:1.6}
  .bl{display:inline-block;height:44px;vertical-align:middle;border-bottom:4px dashed var(--c);margin:0 6px}
  .ky{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
  .ky span{font-size:25px;font-weight:800;background:#F1F5F9;border-radius:10px;padding:0 10px;border:2px solid #CBD5E1}
  .ky b{color:var(--c);margin-left:6px}
  .ht{font-size:22px;font-weight:700;color:#1e293b;background:#F1F5F9;border-radius:14px;padding:4px 12px;line-height:1.5}
  .cr{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:center}
  .cw{display:flex;gap:5px}
  .cc{display:flex;flex-direction:column;align-items:center;gap:4px}
  .cn{min-width:44px;height:42px;border-radius:10px;background:var(--c);color:#fff;font-size:25px;font-weight:900;display:flex;align-items:center;justify-content:center;padding:0 3px}
  .cn.lt{background:#0f172a;font-size:28px}
  .cb{width:44px;height:48px;border:3px dashed var(--c);border-radius:10px;background:#fff}
  .lq{font-size:24px;font-weight:700;color:#0f172a;line-height:1.55}
  .lq div::before{content:'◂ ';color:var(--c)}
  .la{font-size:27px;font-weight:900;color:#B91C1C}
  .sl{display:flex;align-items:center;gap:4px;flex-wrap:wrap;font-size:24px;font-weight:900;color:var(--c)}
  .nm{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;font-size:25px;font-weight:800}
  .ft{background:#1E293B;color:#fff;border-radius:26px;padding:12px 24px;font-size:25px;text-align:center;font-weight:600;line-height:1.6}
  .ft b{color:#FDE68A}
  .card.ans{height:1560px}
  .rd{background:#fff;border:5px solid #0F766E;border-radius:30px;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.07);flex:none}
  .rd .ph{background:#0F766E}
  .rt{font-size:31px;font-weight:700;line-height:1.85;color:#0f172a;padding:8px 26px 4px;text-align:justify}
  .rt mark{background:#FEF08A;border-radius:8px;padding:0 4px;color:#0f172a}
  .wr{padding:0 26px 14px}
  .wl{font-size:25px;font-weight:800;color:#0F766E;margin-top:6px}
  .wl b{color:#B91C1C}
  .ln{height:62px;border-bottom:3px dashed #94A3B8;background:repeating-linear-gradient(transparent 0 30px,#E2E8F0 30px 32px,transparent 32px 62px)}
  .ar{flex:1;min-height:0;background:#fff;border:5px solid var(--c);border-radius:28px;overflow:hidden;display:flex;flex-direction:column}
  .at{background:var(--c);color:#fff;font-size:28px;font-weight:900;padding:4px 20px}
  .ab{flex:1;display:flex;flex-direction:column;justify-content:center;padding:6px 22px;font-size:29px;font-weight:700;color:#0f172a;line-height:1.7}
  .ab b{color:#15803D;font-weight:900}
  .rl{font-size:23px;color:#475569}
  </style></head><body>${G.map(card).join('')}${G.map(ansCard).join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1880 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.card')].flatMap((cd, ci) => [...cd.querySelectorAll('.pz,.ar,.rd')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? `${ci}:${i}` : 0; }).filter(Boolean)));
  if (over.length) console.log('OVERFLOW', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) {
    const g = G[i % G.length];
    await els[i].screenshot({ path: path.join(out, i < G.length ? `think-grade${g.n}.png` : `think-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();

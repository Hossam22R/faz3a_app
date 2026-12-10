// «مغامرةُ المكعّبات» — المستوى ٢: كهفُ الألغاز (قراءة، تحليل، ألغاز، فكّر، إملاء، تعبير)
// التشغيل: node daily-cards/game2.js → daily-cards/out/game2-grade{2..6}.png و game2-ans-grade{2..6}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316',
    story: 'دخلَ سامي كهفَ الألغازِ ومعه مصباح. رأى باباً عليه قفل، وتحتَ القفلِ لوحةٌ مكتوبٌ عليها: مَن يقرأُ جيّداً يفتحُ الباب. قرأ سامي اللوحة، فانفتحَ الباب، ووجدَ خلفَه صندوقاً فيه مفتاحٌ ذهبيّ. قال سامي: <mark>القراءةُ مفتاحُ كلِّ باب</mark>.',
    qs: [['ماذا كانَ معَ سامي؟', 'كانَ معه مصباح.'], ['ماذا وجدَ سامي خلفَ الباب؟', 'وجدَ صندوقاً فيه مفتاحٌ ذهبيّ.']],
    qhint: 'أقرأُ السؤالَ، وأضعُ خطّاً تحتَ كلمةِ السؤال، ثمّ أُجيب.',
    an: { title: 'أُحلّلُ الكلمةَ إلى حروف', hint: 'أكتبُ كلَّ حرفٍ في مكعّب.', type: 'letters', items: ['كهف', 'باب', 'مفتاح'], ans: ['كهف: ك ـ هـ ـ ف', 'باب: ب ـ ا ـ ب', 'مفتاح: م ـ ف ـ ت ـ ا ـ ح'] },
    rd: [['لي أسنانٌ ولا أعَضّ، وأفتحُ الأبوابَ المقفلة. مَن أنا؟', 'المفتاح'], ['أُنيرُ لكَ الكهفَ المظلمَ إذا ضغطتَ زِرّي. مَن أنا؟', 'المصباح']],
    th: ['معَ سامي ٥ جواهر، ووجدَ في الكهفِ ٣ جواهرَ أخرى، ثمّ أعطى صديقَه جوهرتين. كم جوهرةً بقيَتْ معه؟', '٥ + ٣ = ٨، ثمّ ٨ − ٢ = ٦ جواهر'],
    sp: { title: 'حروفُ المدّ (ا و ي)', hint: 'أُكملُ الكلمةَ بحرفِ المدِّ المناسب.', type: 'fill', items: ['مصبـ_ـح', 'نـ_ـر', 'سعـ_ـد', 'صنـد_ـق', 'مفتـ_ـح', 'كبـ_ـر'], ans: ['مصباح، نور، سعيد', 'صندوق، مفتاح، كبير'] },
    ex: { t: 'أكتبُ جملتين: ماذا أفعلُ لو وجدتُ مفتاحاً ذهبيّاً؟', w: ['أفتحُ', 'صندوق', 'أفرحُ', 'أصدقائي'], lines: 2 } },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A',
    story: 'وصلَ الفريقُ إلى كهفِ الألغاز. كانَ على البابِ لغز: «أنا شيءٌ كلّما أخذتَ منه كَبُر». فكّرَ حسنٌ طويلاً، ثمّ صاحتْ زينب: إنّها الحفرة! فانفتحَ الباب. ساروا في ممرٍّ طويلٍ تضيئُه بلّوراتٌ ملوّنة، حتّى وصلوا إلى بحيرةٍ هادئة. قالت زينب: <mark>العقلُ الهادئُ يحلُّ أصعبَ الألغاز</mark>.',
    qs: [['ما الكلمةُ التي فتحتِ الباب؟', 'الحفرة.'], ['ماذا كانَ يضيءُ الممرَّ الطويل؟', 'بلّوراتٌ ملوّنة.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    an: { title: 'أُحلّلُ الكلمةَ وأعدُّ حروفَها', hint: 'الشدّةُ لا تُضيفُ حرفاً مكتوباً.', type: 'count', items: ['بحيرة', 'الباب', 'ملوّنة'], ans: ['بحيرة: ب ـ ح ـ ي ـ ر ـ ة (٥)', 'الباب: ا ـ ل ـ ب ـ ا ـ ب (٥)', 'ملوّنة: م ـ ل ـ و ـ ن ـ ة (٥)'] },
    rd: [['لي رأسٌ ولا عينَ لي، وتطرقُني المطرقةُ في الخشب. مَن أنا؟', 'المسمار'], ['أمشي بلا أرجل، وأبكي بلا عيون. مَن أنا؟', 'الغيم (السحاب)']],
    th: ['وصلَ حسنٌ إلى الكهفِ قبلَ سامي، ووصلتْ زينبُ بعدَ سامي. رتّبْهم: مَن وصلَ أوّلاً، ومَن ثانياً، ومَن أخيراً؟', 'حسن أوّلاً، ثمّ سامي، ثمّ زينب'],
    sp: { title: 'تنوينُ الفتح', hint: 'أكتبُ الكلمةَ بتنوينِ الفتح. انتبه: لا ألفَ بعدَ (ة) ولا بعدَ (اء).', type: 'write', items: ['باب', 'بحيرة', 'كنز', 'سماء', 'صخرة', 'طريق'], ans: ['باباً، بحيرةً، كنزاً', 'سماءً، صخرةً، طريقاً'] },
    ex: { t: 'أكتبُ ثلاثَ جملٍ أصفُ فيها كهفَ الألغاز.', w: ['مظلم', 'بلّورات', 'بحيرة', 'ممرّ'], lines: 3 } },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB',
    story: 'تلقّتْ زينبُ رسالةً غامضة: «في قلبِ الجبلِ كهفٌ لا يدخلُه إلّا المفكّرون». حملتْ مصباحَها ودفترَها، وانطلقتْ مع فريقِها. عندَ مدخلِ الكهفِ وجدوا ساعةً رمليّةً ولوحةً تقول: «لكلِّ لغزٍ وقت، فإذا انتهى الرملُ أُغلِقَ الباب». حلّوا الألغازَ واحداً بعدَ الآخر، وخرجوا قبلَ أن ينتهيَ الرمل. قالت زينب: <mark>الذكيُّ يُنجزُ مهمّتَه في وقتِها، ثمّ يرتاح</mark>.',
    qs: [['ماذا حملتْ زينبُ معها؟', 'حملتْ مصباحَها ودفترَها.'], ['ماذا يحدثُ إذا انتهى الرمل؟', 'يُغلَقُ الباب.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    an: { title: 'أُحلّلُ الجملة: اسمٌ أم فعلٌ أم حرف؟', hint: '«دخلَ الفريقُ إلى الكهفِ في الصباح» — أضعُ كلَّ كلمةٍ في صندوقِها.', type: 'sort', items: ['دخلَ', 'الفريقُ', 'إلى', 'الكهفِ', 'في', 'الصباح'], boxes: ['اسم', 'فعل', 'حرف'], ans: ['اسم: الفريق، الكهف، الصباح', 'فعل: دخلَ', 'حرف: إلى، في'] },
    rd: [['شيءٌ كلّما زادَ نَقَص. ما هو؟', 'العُمر'], ['ما الذي يكتبُ ولا يقرأ؟', 'القلم']],
    th: ['ثلاثةُ أبوابٍ متجاورة: الأحمرُ ثمّ الأزرقُ ثمّ الأخضر. البابُ الصحيحُ ليسَ الأحمر، وليسَ بجوارِ الأحمر. أيُّ بابٍ هو؟ ولماذا؟', 'الأخضر؛ لأنّ الأزرقَ بجوارِ الأحمر'],
    sp: { title: 'الألفُ اللّيّنةُ في آخرِ الفعل', hint: 'أختارُ الصحيح. أعرفُ أصلَ الألفِ من المضارع: (يمشي ← ى)، (يدعو ← ا).', type: 'pick', items: [['مشا', 'مشى'], ['دعا', 'دعى'], ['رمى', 'رما'], ['بنا', 'بنى'], ['نجا', 'نجى'], ['سعى', 'سعا']], ans: ['مشى (يمشي)', 'دعا (يدعو)', 'رمى (يرمي)', 'بنى (يبني)', 'نجا (ينجو)', 'سعى (يسعى)'] },
    ex: { t: 'أكتبُ فقرةً من أربعِ جمل: كيفَ أنظّمُ وقتي بينَ الواجبِ واللعب؟', w: ['أوّلاً', 'ثمّ', 'بعدَ ذلك', 'أخيراً'], lines: 4 } },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA',
    story: 'في أعماقِ كهفِ الألغاز، وجدَ حسنٌ وصديقُه مخطوطةً قديمةً مكتوباً عليها: «الكنزُ الحقيقيُّ ليسَ ذهباً». ساروا يتتبّعونَ الرموزَ المنقوشةَ على الجدران، فكانَ كلُّ رمزٍ يقودُهم إلى رمزٍ آخر، حتّى وصلوا إلى غرفةٍ مليئةٍ بالكتب. فهمَ حسنٌ اللغز، وقال: <mark>الكنزُ الحقيقيُّ هو المعرفة، ومَن امتلكَها لا يضلُّ طريقَه</mark>.',
    qs: [['ماذا كانَ مكتوباً على المخطوطة؟', 'الكنزُ الحقيقيُّ ليسَ ذهباً.'], ['ما الكنزُ الذي وجدَه حسن؟ ولماذا سمّاه كنزاً؟', 'المعرفة (غرفةُ الكتب)؛ لأنّ مَن يمتلكُها لا يضلُّ طريقَه.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    an: { title: 'أستخرجُ جذرَ الكلمة', hint: 'أحذفُ الحروفَ الزائدةَ وأكتبُ الأصليّةَ في المكعّبات.', type: 'root', items: ['منقوشة', 'يتتبّعون', 'مكتوب', 'المعرفة', 'امتلكَ'], ans: ['منقوشة ← ن ق ش', 'يتتبّعون ← ت ب ع', 'مكتوب ← ك ت ب', 'المعرفة ← ع ر ف', 'امتلكَ ← م ل ك'] },
    rd: [['فيَّ مدنٌ بلا بيوت، وأنهارٌ بلا ماء، وغاباتٌ بلا شجر. ما أنا؟', 'الخريطة'], ['مَن هو ابنُ أبيك وابنُ أمّك، وليسَ أخاكَ ولا أختَك؟', 'أنت']],
    th: ['رمزُ القفلِ ثلاثةُ أرقامٍ مختلفة مجموعُها ١٦. الرقمُ الأوّلُ ضِعفُ الثاني، والثالثُ أكبرُ من الأوّلِ بواحد. ما الرمز؟', '٦ ثمّ ٣ ثمّ ٧ (٦ + ٣ + ٧ = ١٦)'],
    sp: { title: 'الهمزةُ المتطرّفة', hint: 'أختارُ الصحيح: الهمزةُ في الآخرِ تُكتبُ على ما يناسبُ حركةَ ما قبلَها، وبعدَ السكونِ تُكتبُ على السطر.', type: 'pick', items: [['شاطء', 'شاطئ'], ['بطء', 'بطئ'], ['لؤلؤ', 'لؤلئ'], ['يقرء', 'يقرأ'], ['دفئ', 'دفء'], ['مبتدئ', 'مبتدأ']], ans: ['شاطئ (كسرة قبلها)', 'بطء (سكون قبلها)', 'لؤلؤ (ضمّة قبلها)', 'يقرأ (فتحة قبلها)', 'دفء (سكون قبلها)', 'مبتدئ (كسرة قبلها)'] },
    ex: { t: 'أكتبُ فقرةً من خمسِ جمل أبدؤُها بـ: «لو وجدتُ مخطوطةً قديمةً في كهفٍ، لَـ…»', w: ['اكتشفتُ', 'رموز', 'معرفة', 'شاركتُ'], lines: 5 } },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777',
    story: 'قادَ عليٌّ فريقَه إلى الطابقِ الأخيرِ في كهفِ الألغاز، حيثُ وقفَ حارسٌ حجريٌّ عملاق. قال الحارس: «لن يعبرَ إلّا مَن يجيبُ عن سؤالي: ما الذي يملكُه الجميعُ بالتساوي، ويخسرُه الكسولُ ويستثمرُه الناجح؟». تشاورَ الفريقُ واختلفتِ الآراء، فاستمعَ عليٌّ إلى الجميعِ ثمّ أجاب: «إنّه الوقت». فتنحّى الحارسُ مبتسماً، وقال: <mark>مَن ملكَ وقتَه ملكَ مستقبلَه</mark>.',
    qs: [['ماذا فعلَ عليٌّ عندما اختلفتِ الآراء؟', 'استمعَ إلى الجميعِ ثمّ أجاب.'], ['لماذا كانَ «الوقتُ» هو الجوابَ الصحيح؟ اشرحْ بأسلوبِك.', 'لأنّ لكلِّ إنسانٍ ٢٤ ساعةً في اليوم، فالكسولُ يضيّعُها والناجحُ يستثمرُها.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    an: { title: 'الجذرُ والوزن', hint: 'أكتبُ الجذرَ، ثمّ أزنُ الكلمةَ على (ف ع ل).', type: 'wazn', items: ['حارس', 'كسول', 'تشاورَ', 'استمعَ', 'مُستقبَل'], ans: ['حارس ← ح ر س · فاعِل', 'كسول ← ك س ل · فَعُول', 'تشاورَ ← ش و ر · تفاعَلَ', 'استمعَ ← س م ع · افتعَلَ', 'مُستقبَل ← ق ب ل · مُستفعَل'] },
    rd: [['أخفُّ من الريشة، ولا يستطيعُ أقوى رجلٍ أن يحبسَني طويلاً. ما أنا؟', 'النَّفَس'], ['أتكلّمُ جميعَ اللغات، ولم أتعلّمْ واحدةً منها. ما أنا؟', 'الصدى']],
    th: ['في سباقٍ: عليٌّ وحسنٌ وزينبُ ونور. عليٌّ ليسَ الأوّلَ ولا الأخير. زينبُ وصلتْ قبلَ عليٍّ مباشرةً. حسنٌ ليسَ الأوّل، ونورُ وصلتْ بعدَ حسن. رتّبْهم.', 'زينب، ثمّ علي، ثمّ حسن، ثمّ نور'],
    sp: { title: 'الألفُ الفارقة', hint: 'أختارُ الصحيح: تُكتبُ الألفُ بعدَ واوِ الجماعة فقط.', type: 'pick', items: [['لعبو', 'لعبوا'], ['يرجوا', 'يرجو'], ['معلّمو الصفّ', 'معلّموا الصفّ'], ['لم يكتبو', 'لم يكتبوا'], ['نحنُ ندعوا', 'نحنُ ندعو']], ans: ['لعبوا (واو الجماعة)', 'يرجو (الواو من أصل الفعل)', 'معلّمو الصفّ (جمعٌ مضاف، ليست واوَ جماعة)', 'لم يكتبوا (واو الجماعة)', 'نحنُ ندعو (الواو من أصل الفعل)'] },
    ex: { t: 'أكتبُ فقرةً من ستِّ جملٍ بعنوان: «مَن ملكَ وقتَه ملكَ مستقبلَه»، وأذكرُ فيها مثالاً من حياتي.', w: ['أُخطّط', 'أُنجز', 'الأولويّات', 'أُحاسبُ نفسي'], lines: 6 } },
];

const hero = (c, s = 92) => `<svg viewBox="0 0 70 80" width="${s}" height="${s * 8 / 7}"><rect x="15" y="2" width="30" height="26" rx="3" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="21" y="12" width="6" height="6" fill="#0f172a"/><rect x="33" y="12" width="6" height="6" fill="#0f172a"/><rect x="25" y="21" width="10" height="3" fill="#0f172a"/><rect x="12" y="30" width="36" height="28" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="50" y="10" width="16" height="22" rx="3" fill="#FACC15" stroke="#0f172a" stroke-width="2.5"/><path d="M58 32 V44" stroke="#0f172a" stroke-width="4"/><circle cx="58" cy="21" r="5" fill="#fff"/></svg>`;
const quest = (no, icon, t, body) => `<div class="q"><div class="qh"><span class="qi">${icon}</span><span class="qt">المهمّة ${no}: ${t}</span><span class="xp">+20 XP</span></div><div class="qb">${body}</div></div>`;
const line = () => '<div class="ln"></div>';
const block = ch => `<span class="bk">${ch}</span>`;
const cubes = k => Array(k).fill('<span class="cub"></span>').join('');

function anBody(a) {
  if (a.type === 'letters') return a.items.map(w => `<div class="cr">${block(w)}<span class="eq">⟵</span><div class="cbs">${cubes([...w].length)}</div></div>`).join('');
  if (a.type === 'count') return a.items.map(w => `<div class="cr">${block(w)}<span class="eq">⟵</span><span class="cbl"></span><span class="cnt">عددُها: <span class="cub"></span></span></div>`).join('');
  if (a.type === 'sort') return `<div class="pool">${a.items.map(block).join('')}</div><div class="bxs b3">${a.boxes.map(b => `<div class="sb"><b>${b}</b></div>`).join('')}</div>`;
  if (a.type === 'root') return `<div class="rt">${a.items.map(w => `<div class="cr">${block(w)}<span class="eq">⟵</span><div class="cbs">${cubes(3)}</div></div>`).join('')}</div>`;
  return `<div class="rt">${a.items.map(w => `<div class="cr">${block(w)}<span class="eq">⟵</span><div class="cbs">${cubes(3)}</div><span class="wz">الوزن:</span><span class="cbl"></span></div>`).join('')}</div>`;
}
function spBody(sp) {
  if (sp.type === 'pick') return sp.items.map((o, i) => `<div class="pk"><em>${'١٢٣٤٥٦'[i]}</em>${o.map(block).join('<i>أم</i>')}</div>`).join('');
  if (sp.type === 'fill') return `<div class="fl">${sp.items.map(w => `<span class="fw">${w.replace('_', '<span class="eb"></span>')}</span>`).join('')}</div>`;
  return `<div class="fl">${sp.items.map(w => `<span class="fw sm">${w} ⟵ <span class="wl2"></span></span>`).join('')}</div>`;
}

function card(g) {
  const qs = g.qs.map(([q], i) => `<div class="cq"><b>${['١', '٢'][i]}.</b> ${q}</div>${line()}${g.n >= 4 ? line() : ''}`).join('');
  const rd = g.rd.map(([q], i) => `<div class="rdl"><b>🔒 ${['أ', 'ب'][i]}</b> ${q}</div><div class="ans1">الجواب: <span class="cbl"></span></div>`).join('');
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">كهفُ الألغاز</div><div class="lv">المستوى ٢ · مغامرةُ المكعّبات 🔦🧩</div><div class="bar"><div></div><span>100 / 220 XP</span></div></div><div class="gr">${g.name}</div></div>
  ${quest('١', '📜', 'أقرأُ المغامرةَ بصوتٍ عالٍ', `<div class="story">${g.story}</div><div class="hint">🎯 ${g.qhint}</div>${qs}`)}
  ${quest('٢', '🔬', `تحليل: ${g.an.title}`, `<div class="hint">${g.an.hint}</div>${anBody(g.an)}`)}
  <div class="two">
    ${quest('٣', '🗝️', 'ألغاز', rd)}
    ${quest('٤', '🧠', 'فكّرْ يا بطل', `<div class="rdl">${g.th[0]}</div>${line()}${line()}`)}
  </div>
  ${quest('٥', '✍️', `إملاء: ${g.sp.title}`, `<div class="hint">${g.sp.hint}</div>${spBody(g.sp)}`)}
  ${quest('٦', '🖊️', 'تعبير', `<div class="cq">${g.ex.t}</div><div class="hw">💡 كلماتٌ تساعدُني: ${g.ex.w.map(w => `<span>${w}</span>`).join('')}</div>${Array(g.ex.lines).fill(line()).join('')}`)}
  <div class="ft">🏆 فتحتَ الأقفالَ الستّة؟ <b>+120 XP</b> · المغامرةُ القادمة: جزيرةُ الكنوز 🏝️</div>
</div>`;
}

function ansCard(g) {
  const row = (t, b) => `<div class="ar"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">حلولُ كهفِ الألغاز</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('📜 القراءة', g.qs.map(([q, a]) => `${q}<br><b>${a}</b>`).join('<br>'))}
  ${row(`🔬 ${g.an.title}`, `<b>${g.an.ans.join('<br>')}</b>`)}
  ${row('🗝️ الألغاز', g.rd.map(([q, a], i) => `${['أ', 'ب'][i]}) <b>${a}</b>`).join('  ·  '))}
  ${row('🧠 فكّر', `<b>${g.th[1]}</b>`)}
  ${row(`✍️ ${g.sp.title}`, `<b>${g.sp.ans.join('<br>')}</b>`)}
  ${row('🖊️ التعبير', 'تُقبَلُ كلُّ إجابةٍ سليمةِ اللغةِ والإملاء، مترابطةِ الجمل، تنتهي كلُّ جملةٍ فيها بنقطة. ⭐ أجملُ تعبيرٍ يُنشَرُ في الكروب')}
  <div class="ft">أحسنتَ يا بطل! 🌟 <b>المغامرةُ القادمة: جزيرةُ الكنوز</b></div>
</div>`;
}

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
  body{margin:0;font-family:Cairo}
  .card{width:1080px;box-sizing:border-box;padding:28px 34px;display:flex;flex-direction:column;gap:16px;position:relative;overflow:hidden;
    background-color:#1e1b2e;background-image:radial-gradient(circle at 15% 10%,rgba(250,204,21,.18),transparent 30%),linear-gradient(rgba(0,0,0,.25) 3px,transparent 3px),linear-gradient(90deg,rgba(0,0,0,.25) 3px,transparent 3px);background-size:auto,60px 60px,60px 60px}
  .hud{display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,#312e81,#4c1d95);border:5px solid #0f172a;border-radius:10px;padding:10px 22px;box-shadow:inset 0 -8px 0 rgba(0,0,0,.25),6px 6px 0 #000}
  .av{background:#FDE68A;border-radius:8px;padding:6px 10px;border:4px solid #0f172a}
  .hm{flex:1;color:#fff}
  .gt{font-size:58px;font-weight:900;line-height:1.1;text-shadow:4px 4px 0 #0f172a}
  .lv{font-size:28px;font-weight:800;color:#FDE68A}
  .bar{position:relative;height:30px;background:#0f172a;border:3px solid #fff;margin-top:6px;overflow:hidden}
  .bar div{position:absolute;inset:0 auto 0 0;width:45%;background:repeating-linear-gradient(90deg,#22C55E 0 22px,#16A34A 22px 26px)}
  .bar span{position:relative;display:block;text-align:center;font-size:20px;font-weight:900;line-height:24px;color:#fff}
  .gr{background:var(--c);color:#fff;font-weight:900;font-size:30px;border-radius:6px;padding:4px 20px;white-space:nowrap;border:4px solid #0f172a}
  .q{background:#FFFBEB;border-radius:8px;overflow:hidden;border:5px solid #0f172a;box-shadow:6px 6px 0 #000;display:flex;flex-direction:column}
  .qh{display:flex;align-items:center;gap:12px;background:var(--c);color:#fff;padding:4px 18px;border-bottom:5px solid #0f172a}
  .qi{font-size:34px}
  .qt{flex:1;font-size:30px;font-weight:900;text-shadow:2px 2px 0 rgba(0,0,0,.3)}
  .xp{background:#22C55E;color:#052e16;font-weight:900;font-size:22px;border:3px solid #0f172a;padding:0 12px;direction:ltr}
  .qb{padding:10px 22px 14px;display:flex;flex-direction:column;gap:8px;flex:1}
  .story{font-size:29px;font-weight:700;line-height:1.85;color:#0f172a;text-align:justify}
  .story mark{background:#FEF08A;border-radius:6px;padding:0 4px}
  .hint{font-size:23px;font-weight:800;color:#B45309}
  .cq{font-size:27px;font-weight:800;color:#0f172a}
  .cq b{color:var(--c)}
  .ln{height:46px;border-bottom:3px dashed #94A3B8;flex:none}
  .bk{display:inline-flex;align-items:center;justify-content:center;min-width:62px;height:62px;padding:0 12px;font-size:32px;font-weight:900;color:#3f2a14;background:#FCD34D;border:4px solid #92400E;box-shadow:inset -4px -4px 0 #D97706,inset 4px 4px 0 #FEF3C7;box-sizing:border-box;white-space:nowrap}
  .cr{display:flex;align-items:center;gap:14px}
  .cr>.bk:first-child{min-width:170px}
  .eq{font-size:36px;font-weight:900;color:#475569}
  .cbs{display:flex;gap:6px}
  .cub{display:inline-block;width:56px;height:56px;border:4px dashed var(--c);background:#fff;border-radius:4px;vertical-align:middle}
  .cbl{flex:1;height:54px;border:4px dashed var(--c);background:#fff;border-radius:6px;min-width:120px}
  .cnt{font-size:24px;font-weight:800;color:#0f172a;white-space:nowrap}
  .cnt .cub{width:50px;height:50px}
  .wz{font-size:24px;font-weight:800;color:#0f172a}
  .pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
  .bxs{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .b3{grid-template-columns:1fr 1fr 1fr}
  .sb{height:140px;border:4px dashed var(--c);border-radius:8px;background:#fff;text-align:center;font-size:26px;padding-top:4px}
  .two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .two .q{min-width:0}
  .rdl{font-size:25px;font-weight:700;color:#0f172a;line-height:1.6}
  .rdl b{color:var(--c)}
  .ans1{display:flex;align-items:center;gap:10px;font-size:23px;font-weight:800;color:#475569}
  .ans1 .cbl{height:46px}
  .pk{display:inline-flex;align-items:center;gap:8px;margin:4px 6px;background:#fff;border:3px dashed #94A3B8;border-radius:10px;padding:6px 10px}
  .pk em{font-style:normal;font-size:24px;font-weight:900;color:#fff;background:var(--c);border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center}
  .pk i{font-style:normal;font-size:22px;font-weight:800;color:#64748B}
  .qb:has(.pk){flex-direction:row;flex-wrap:wrap;justify-content:center}
  .qb:has(.pk) .hint{width:100%}
  .fl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .fw{font-size:38px;font-weight:900;color:#0f172a;background:#fff;border:3px solid #CBD5E1;border-radius:8px;text-align:center;padding:4px}
  .fw.sm{font-size:30px;display:flex;align-items:center;gap:8px;justify-content:center}
  .wl2{display:inline-block;width:130px;height:46px;border-bottom:4px dashed var(--c)}
  .eb{display:inline-block;width:52px;height:46px;border:4px dashed var(--c);vertical-align:middle;margin:0 4px;background:#FFF7ED}
  .hw{font-size:23px;font-weight:800;color:#B45309;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .hw span{background:#fff;border:3px solid var(--c);border-radius:8px;padding:0 12px;color:#0f172a}
  .ft{background:#0f172a;color:#fff;padding:10px 22px;font-size:26px;text-align:center;font-weight:700;border:5px solid var(--c);line-height:1.6}
  .ft b{color:#FEF08A}
  .ar{background:#FFFBEB;border:5px solid #0f172a;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;box-shadow:6px 6px 0 #000}
  .at{background:var(--c);color:#fff;font-size:28px;font-weight:900;padding:4px 20px;border-bottom:4px solid #0f172a}
  .ab{padding:10px 22px;font-size:27px;font-weight:700;color:#0f172a;line-height:1.7}
  .ab b{color:#15803D;font-weight:900}
  </style></head><body>${G.map(card).join('')}${G.map(ansCard).join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.card')].flatMap((cd, ci) => [...cd.querySelectorAll('.q,.ar')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? `${ci}:${i}` : 0; }).filter(Boolean)));
  if (over.length) console.log('OVERFLOW', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) {
    const g = G[i % G.length];
    await els[i].screenshot({ path: path.join(out, i < G.length ? `game2-grade${g.n}.png` : `game2-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();

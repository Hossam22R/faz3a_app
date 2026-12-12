// اختبار تحديد المستوى في القراءة والكتابة العربيّة — نسخة براعم كربلاء (الصفوف ١–٦، خمسة مستويات)
// التشغيل: node placement-test/build.js → placement-test/output/arabic-placement-test.pdf
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const LET = ['بَ', 'تِ', 'ثُ', 'جَ', 'خِ', 'ذُ', 'شَ', 'ضِ', 'غُ', 'قَ'];
const SYL = ['سَا', 'نُو', 'فِي', 'بًا', 'مِّ'];   // المدّ والتنوين والشدّة
const WRD = ['كَتَبَ', 'نَامَ', 'فِيلٌ', 'قَلَمٌ', 'شَمْسٌ', 'سُكَّرٌ', 'الْقَمَرُ', 'الشَّجَرَةُ', 'مَدْرَسَتُنَا', 'يَلْعَبُونَ'];
const SEN = ['ذَهَبَ عَلِيٌّ إِلَى الْمَدْرَسَةِ.', 'تَشْرَبُ الْقِطَّةُ الْحَلِيبَ.', 'زَرَعَ جَدِّي نَخْلَةً فِي الْحَدِيقَةِ.', 'يَطِيرُ الْعُصْفُورُ فَوْقَ الشَّجَرَةِ الْعَالِيَةِ.', 'نَظَّفَ التَّلَامِيذُ صَفَّهُمْ قَبْلَ أَنْ يَخْرُجُوا.'];
const STORY = { t: 'سَامِي وَالْكِيسُ الثَّقِيلُ', b: 'فِي صَبَاحِ يَوْمِ الْجُمُعَةِ، خَرَجَ سَامِي مَعَ أَبِيهِ إِلَى السُّوقِ. اشْتَرَى الْأَبُ خُبْزًا حَارًّا وَتَمْرًا. وَفِي طَرِيقِ الْعَوْدَةِ رَأَى سَامِي رَجُلًا كَبِيرًا يَحْمِلُ كِيسًا ثَقِيلًا، فَأَسْرَعَ إِلَيْهِ وَحَمَلَ الْكِيسَ عَنْهُ حَتَّى بَابِ بَيْتِهِ. ابْتَسَمَ الرَّجُلُ وَقَالَ: بَارَكَ اللهُ فِيكَ يَا بُنَيَّ. فَرِحَ الْأَبُ وَقَالَ لِابْنِهِ: أَحْسَنْتَ يَا سَامِي.' };
const SQ = [['متى خرجَ سامي إلى السوق؟', 'صباحَ يومِ الجمعة'], ['ماذا اشترى الأب؟', 'خبزاً وتمراً (يكفي أحدُهما)'], ['لماذا أسرعَ سامي إلى الرجل؟', 'ليساعدَه، لأنّ الكيسَ ثقيل'], ['ما الصفةُ الجميلةُ عندَ سامي؟', 'مساعدةُ الكبار، التعاون']];
const DIC = ['سَمَكٌ', 'كِتَابٌ', 'مَدْرَسَةٌ', 'الشَّمْسُ', 'سَأَلَ'];
const DSEN = 'يَقْرَأُ أَحْمَدُ قِصَّةً جَمِيلَةً.';
// القسم ٦ (متقدّم) بنصّين: (أ) للصفّين الثالث والرابع، (ب) للخامس والسادس
const ADV_A = { k: 'أ', grades: 'الثالث والرابع', t: 'المكتبةُ الصغيرة', b: 'في حيٍّ قديمٍ من أحياءِ كربلاء، لاحظتْ زهراءُ أنّ أطفالَ الحيِّ يقضونَ العطلةَ في الشارعِ بلا فائدة. فاقترحتْ على أبيها أن يُحوِّلا الغرفةَ الصغيرةَ قربَ البابِ إلى مكتبة. جمعتْ من الجيرانِ كتباً قديمةً لم يعودوا يحتاجونَ إليها، ورتّبتْها على رفوفٍ صنعَها أبوها من الخشب، وكتبتْ على الباب: «اقرأْ، ثمّ أعِدِ الكتابَ لغيرِك». في الأسبوعِ الأوّلِ جاءَ ثلاثةُ أطفالٍ فقط، لكنّ العددَ تضاعفَ شيئاً فشيئاً، حتّى صارَ الأطفالُ ينتظرونَ يومَ الجمعةِ ليتبادلوا القصصَ ويتحدّثوا عنها. قالتْ زهراءُ لأبيها: لم أكنْ أتوقّعُ أن تصنعَ غرفةٌ صغيرةٌ كلَّ هذا الفرق.',
  q: [['لماذا فكّرتْ زهراءُ في إنشاءِ المكتبة؟', 'لأنّ أطفالَ الحيِّ يقضونَ العطلةَ في الشارعِ بلا فائدة', 'فهم مباشر'],
    ['من أينَ جاءتِ الكتب؟', 'جمعتْها من الجيران (كتبٌ قديمةٌ لا يحتاجونَها)', 'فهم مباشر'],
    ['ما معنى كلمة «تضاعفَ»؟', 'زادَ وكثُر (صارَ ضعفَ ما كان)', 'معنى كلمة'],
    ['ماذا تقصدُ زهراءُ بعبارة: «اقرأْ، ثمّ أعِدِ الكتابَ لغيرِك»؟', 'أن يستفيدَ غيرُك من الكتابِ بعدَك / المشاركة', 'استنتاج'],
    ['لو كنتَ مكانَ زهراء، ماذا تضيفُ إلى المكتبةِ لتجذبَ الأطفال؟', 'أيُّ فكرةٍ منطقيّةٍ معلّلة (مسابقة، ركن رسم، قراءة قصّة…)', 'رأي وتعليل']],
  d: ['فائدة', 'سؤال', 'مستشفى', 'مكتبة', 'الشّمس'],
  w: 'أكتبُ جملتينِ عن قصّةٍ أو كتابٍ أحببتُه، وأنهي كلَّ جملةٍ بنقطة:', wr: ['جملتانِ تامّتانِ مترابطتان، تنتهي كلٌّ منهما بنقطة', 'درجةٌ لكلِّ جملةٍ سليمة (يُقبلُ خطأٌ إملائيٌّ واحد)'], time: 'دقيقتين' };
const ADV_B = { k: 'ب', grades: 'الخامس والسادس', t: 'الماءُ الذي لا نراه', b: 'كانَ مرتضى يظنُّ أنّ الماءَ لا ينتهي؛ فنهرُ الفراتِ يجري قريباً من مدينتِه منذُ آلافِ السنين. لكنّ معلّمَ العلومِ سألَ التلاميذَ يوماً: كم لتراً نهدرُ حينَ نتركُ الصنبورَ مفتوحاً ونحنُ نُفرّشُ أسنانَنا؟ ثمّ طلبَ منهم أن يقيسوا ذلكَ في بيوتِهم بأنفسِهم. وضعَ مرتضى إناءً تحتَ الصنبورِ دقيقتين، فامتلأَ بنحوِ عشرةِ لترات! أدهشَه الرقم، فحسبَ ما تهدرُه أسرتُه في شهرٍ كامل، فوجدَه كافياً لسقيِ حديقةِ المدرسةِ أيّاماً. ومنذُ ذلكَ اليومِ صارَ يُغلقُ الصنبورَ وهو يُفرّشُ أسنانَه، وأقنعَ أخاه الصغيرَ بأن يفعلَ مثلَه. وفي نهايةِ الشهرِ كتبَ في دفترِ العلوم: قطرةٌ نوفّرُها اليومَ قد تروي عطشانَ غداً.',
  q: [['ما الفكرةُ الخاطئةُ التي كانَ مرتضى يظنُّها؟ ولماذا؟', 'أنّ الماءَ لا ينتهي، لأنّ الفراتَ يجري قربَ مدينتِه منذُ آلافِ السنين', 'فهم مباشر'],
    ['كيفَ عرفَ مرتضى كميّةَ الماءِ المهدور؟', 'وضعَ إناءً تحتَ الصنبورِ دقيقتين فامتلأَ بنحوِ عشرةِ لترات', 'فهم مباشر'],
    ['ما معنى «أدهشَه»؟', 'جعلَه يتعجّبُ كثيراً', 'معنى كلمة'],
    ['لماذا طلبَ المعلّمُ من التلاميذِ أن يقيسوا بأنفسِهم بدلَ أن يُخبرَهم بالرقم؟', 'ليتعلّموا بالتجربةِ فيقتنعوا ويتذكّروا', 'استنتاج'],
    ['ما رأيُك في عبارة: «قطرةٌ نوفّرُها اليومَ قد تروي عطشانَ غداً»؟ واذكرْ طريقةً أخرى لتوفيرِ الماء.', 'رأيٌ معلّلٌ + طريقةٌ صحيحة (إصلاحُ تسريب، سقيٌ مساءً…)', 'رأي وتعليل']],
  d: ['امتلأَ', 'مسؤول', 'إناء', 'استدعى', 'الصّنبور'],
  w: 'أكتبُ ثلاثَ جملٍ مترابطة: كيفَ نوفّرُ الماءَ في البيت؟ (أستعملُ: أوّلاً، ثمّ، أخيراً)', wr: ['ثلاثُ جملٍ تامّةٍ مترابطةٍ بأدواتِ ربط، مع الترقيم', 'درجةٌ للجملِ السليمة، ودرجةٌ للربطِ والترقيم'], time: 'دقيقتين' };
const wc = x => x.b.split(/\s+/).length;

const page = (cls, head, body, n) => `<section class="pg ${cls}"><header class="ph"><b>${head}</b><span>براعم كربلاء الأهليّة</span></header><main>${body}</main><footer class="pf"><span>اختبار تحديد المستوى في القراءة والكتابة · ابتدائيّة براعم كربلاء الأهليّة</span><b>${ar(n)} / ١٠</b></footer></section>`;
const sec = (n, t, s) => `<div class="sh"><span class="sn">${ar(n)}</span><div><h2>${t}</h2><p>${s}</p></div></div>`;
const box = '<span class="ck"></span>';

const P1 = `<section class="pg cover"><div class="hero">
  <div class="sch">ابتدائيّةُ براعم كربلاء الأهليّة</div>
  <h1>اختبارُ تحديدِ المستوى</h1><div class="h1s">في القراءةِ والكتابةِ العربيّة</div>
  <div class="pills"><span>للصفوف من الأوّل إلى السادس</span><span>١٥–٢٥ دقيقة</span><span>يُجريه وليُّ الأمرِ في البيت</span></div></div>
  <div class="lead">النتيجةُ تُخبرُنا من أينَ يبدأُ طفلُك، لا تحكمُ على ذكائه. ساعدْنا لنعرفَه أكثر 🤍</div>
  <div class="two">
   <div class="panel warm"><h3>قبلَ أن تبدأ</h3><ol>
    <li><b>اختر وقتاً هادئاً</b> في عطلةِ الجمعةِ أو السبت، والطفلُ مرتاحٌ وغيرُ جائع.</li>
    <li>اجلسْ بجانبِه وقلْ له: <b>سنلعبُ لعبةَ قراءةٍ قصيرة</b>، وليستْ امتحاناً.</li>
    <li>أعطِه <b>بطاقاتِ الطفل</b>، واحتفظْ أنتَ بـ<b>أوراقِ التصحيح</b> وقلم (انظر جدولَ الصفحات).</li>
    <li><b>لا تساعدْه ولا تصحّحْ له.</b> إذا سكتَ أكثرَ من ٥ ثوانٍ عندَ بندٍ فاعتبرْه خطأً وانتقل.</li>
    <li>ضعْ علامةَ ✓ في المربّعِ عندَ كلِّ إجابةٍ صحيحة، ثمّ اكتبِ المجموع.</li>
    <li><b>قاعدةُ التوقّف:</b> إن ظهرَ المستوى (انظر الصفحة ١٠) فلا داعيَ لإكمالِ بقيّةِ الأقسام.</li>
    <li>امدحْ طفلَك في النهايةِ مهما كانتِ النتيجة.</li></ol>
    <div class="tip">📱 لا توجدُ طابعة؟ يقرأُ الطفلُ من شاشةِ الهاتف، ويكتبُ أقسامَ الكتابةِ في دفتره.</div></div>
   <div class="panel cool"><h3>أقسامُ الاختبار</h3><div class="tl">
    ${[['أقرأُ الحرف', '١٠ حروفٍ و٥ مقاطع (مدّ، تنوين، شدّة)', 'دقيقتان'], ['أقرأُ الكلمة', '١٠ كلمات', 'دقيقتان'], ['أقرأُ الجملة', '٥ جمل', 'دقيقتان'], ['أقرأُ القصّة', 'قصّةٌ قصيرةٌ و٤ أسئلة', '٤ دقائق'], ['أكتبُ ما أسمع', '٥ كلماتٍ وجملة', '٣ دقائق'], ['القارئُ المتمكّن', 'نصٌّ حسبَ الصفّ وفهمٌ وكتابة', '١٠ دقائق']].map(([a, b, c], i) => `<div class="ti ${i === 5 ? 'adv' : ''}"><span class="dot">${ar(i + 1)}</span><div><b>${a}</b><small>${b}، <em>${c}</em></small></div></div>`).join('')}
    </div><div class="who"><b>ما الصفحاتُ التي أطبعُها؟</b><table><tr><td>الأوّل والثاني</td><td>١–٤، ٧، ١٠</td></tr><tr><td>الثالث والرابع</td><td>١–٥، ٧، ٨، ١٠ (النصّ أ)</td></tr><tr><td>الخامس والسادس</td><td>١–٤، ٦، ٧، ٩، ١٠ (النصّ ب)</td></tr></table></div></div>
  </div>
  <div class="band"><b>خمسةُ مستويات، ولكلِّ طفلٍ نقطةُ بدايةٍ تناسبُه</b><span>بعدَ الاختبارِ انظرِ الصفحةَ ١٠، ثمّ أرسلْ صورةَ أوراقِ التصحيحِ والنتيجةِ إلى معلّمةِ الصفّ.</span></div>
  <div class="credit">إعدادُ مؤسّسةِ وصال التعليميّة</div>
</section>`;

const P2 = page('', 'بطاقةُ الطفل (١)', `${sec(1, 'أقرأُ الحرف', 'أقرأُ كلَّ حرفٍ بصوتِه، من اليمينِ إلى اليسار.')}
<div class="lets">${LET.map((l, i) => `<div class="lt"><i>${ar(i + 1)}</i>${l}</div>`).join('')}</div>
<div class="syh">وأقرأُ هذه المقاطع (مدّ · تنوين · شدّة):</div>
<div class="lets syl">${SYL.map((l, i) => `<div class="lt"><i>${ar(i + 11)}</i>${l}</div>`).join('')}</div>
${sec(2, 'أقرأُ الكلمة', 'أقرأُ كلَّ كلمةٍ كاملة.')}
<div class="wds">${WRD.map((w, i) => `<div class="wd"><i>${ar(i + 1)}</i><span>${w}</span></div>`).join('')}</div>`, 2);

const P3 = page('', 'بطاقةُ الطفل (٢)', `${sec(3, 'أقرأُ الجملة', 'أقرأُ كلَّ جملةٍ بصوتٍ واضح.')}
<div class="sens">${SEN.map((s, i) => `<div class="se"><i>${ar(i + 1)}</i>${s}</div>`).join('')}</div>
${sec(4, 'أقرأُ القصّة', 'أقرأُ القصّة، ثمّ أُجيبُ عن أسئلةِ وليِّ أمري.')}
<div class="story"><h3>${STORY.t}</h3><p>${STORY.b}</p></div>`, 3);

const lines = (k, sm) => Array.from({ length: k }, (_, i) => `<div class="wl ${sm ? 'sm' : ''}">${sm ? '' : `<i>${ar(i + 1)}</i>`}<div class="rl"></div></div>`).join('');
const P4 = page('red', 'بطاقةُ الطفل (٣)', `${sec(5, 'أكتبُ ما أسمع', 'أكتبُ كلَّ كلمةٍ يقرؤُها وليُّ أمري على سطرِها.')}
<div class="nm">اسمي: <span></span> صفّي: <span class="s"></span></div>
${lines(5)}<div class="lbl">الجملة:</div>${lines(2, 1)}
<div class="bravo">أحسنت! 🌟 الصفّانِ الثالثُ والرابع ← البطاقة (٤أ) · الخامسُ والسادس ← البطاقة (٤ب)</div>`, 4);

const childAdv = (A, n) => page('blue', `بطاقةُ الطفل (٤${A.k}) · للصفّين ${A.grades}`, `${sec(6, 'أقرأُ وأفهمُ وأكتب', 'أقرأُ النصَّ بصوتٍ مسموع، ثمّ أُجيبُ عن أسئلةِ وليِّ أمري شفهيّاً.')}
<div class="story adv"><h3>${A.t}</h3><p>${A.b}</p></div>
<div class="sub">✍️ أكتبُ الكلماتِ التي يُمليها وليُّ أمري:</div>
<div class="dic5">${A.d.map((_, i) => `<div><i>${ar(i + 1)}</i><span></span></div>`).join('')}</div>
<div class="sub">✍️ ${A.w}</div>${lines(A.k === 'ب' ? 4 : 3, 1)}`, n);
const P5 = childAdv(ADV_A, 5), P6c = childAdv(ADV_B, 6);
const row = (k, title, items, rule, wide) => `<div class="srow"><div class="sth"><b>القسم ${ar(k)}: ${title}</b><span>المجموع: …… / ${ar(items.length)}</span></div><div class="cells ${wide ? 'wide' : ''}">${items.map(x => `<div class="cell"><span>${x}</span>${box}</div>`).join('')}</div><div class="rule">${rule}</div></div>`;
const P7 = page('', 'ورقةُ وليِّ الأمر: التصحيح (الأقسام ١–٥)', `<div class="meta">اسمُ الطفل: <span></span> الصفّ: <span class="s"></span> التاريخ: <span class="s"></span></div>
${row(1, 'الحروف والمقاطع', [...LET, ...SYL], 'صحيحٌ إذا نطقَه بحركتِه الصحيحة (والمدَّ ممدوداً، والتنوينَ نوناً، والشدّةَ حرفين). <b>المجموعُ أقلُّ من ١٢؟ توقّف ← المستوى ١.</b>')}
${row(2, 'الكلمات', WRD, 'صحيحةٌ إذا قرأَها كاملةً دونَ مساعدة. <b>المجموعُ أقلُّ من ٨؟ توقّف ← المستوى ٢.</b>')}
${row(3, 'الجمل', SEN.map((_, i) => 'الجملة ' + ar(i + 1)), 'صحيحةٌ إذا قرأَها بخطأٍ واحدٍ أو بلا خطأ. أكملِ القسمين ٤ و٥ مهما كانتِ النتيجة.')}
<div class="srow"><div class="sth"><b>القسم ٤: القصّة (اقرأ السؤال، والطفلُ يُجيبُ شفهيّاً)</b><span>المجموع: …… / ٤</span></div>
${SQ.map(([q, a], i) => `<div class="qa"><b>${ar(i + 1)}. ${q}</b><small>الجواب: ${a}</small>${box}</div>`).join('')}
<div class="rule">وقتُ قراءةِ القصّة: …… ثانية · عددُ أخطاءِ القراءة: ……</div></div>
${row(5, 'الإملاء (اقرأ كلَّ كلمةٍ مرّتين بوضوح)', [...DIC, DSEN], 'الكلمةُ صحيحةٌ إذا كُتبتْ حروفُها كلُّها صحيحة، ولا تُحسبُ الحركات. الجملةُ صحيحةٌ إذا فيها خطأٌ واحدٌ أو بلا خطأ.', true)}`, 7);

const scoreAdv = (A, n) => page('blue', `ورقةُ وليِّ الأمر: القسم ٦ (النصّ ${A.k} · ${A.grades})`, `<div class="srow"><div class="sth"><b>أ. طلاقةُ القراءة (النصُّ ${ar(wc(A))} كلمة)</b><span>…… / ١</span></div>
<div class="qa"><b>قرأَ النصَّ في أقلَّ من ${A.time}، وبثلاثةِ أخطاءٍ أو أقلّ</b><small>الوقت: …… ثانية · الأخطاء: ……</small>${box}</div></div>
<div class="srow"><div class="sth"><b>ب. الفهم (اقرأ السؤال، والطفلُ يُجيبُ شفهيّاً)</b><span>…… / ٥</span></div>
${A.q.map(([q, a, k], i) => `<div class="qa"><b>${ar(i + 1)}. ${q} <u>${k}</u></b><small>الجواب: ${a}</small>${box}</div>`).join('')}</div>
${row(6, 'ج. الإملاء (اقرأ كلَّ كلمةٍ مرّتين)', A.d, 'تُحسبُ صحيحةً إذا كُتبتِ الهمزةُ والتاءُ والألفُ واللامُ بشكلٍ صحيح.').replace('القسم ٦: ', '')}
<div class="srow"><div class="sth"><b>د. الكتابة</b><span>…… / ٢</span></div>
<div class="qa"><b>${A.wr[0]}</b><small>${A.wr[1]}</small>${box}${box}</div></div>
<div class="tot">مجموعُ القسم ٦: …… / ١٣</div>`, n);
const P8 = scoreAdv(ADV_A, 8), P9 = scoreAdv(ADV_B, 9);
const P10 = page('', 'النتيجة: من أينَ يبدأُ طفلُك؟', `<div class="lead2">ابدأْ من الخطوةِ ١، وتوقّفْ عندَ أوّلِ خطوةٍ تنطبقُ على طفلِك.</div>
${[['إذا كانَ القسمُ ١ أقلَّ من ١٢', 'المستوى ١', 'أتعرّفُ الحروف', '#F6E3A1'], ['إذا كانَ القسمُ ٢ أقلَّ من ٨', 'المستوى ٢', 'أقرأُ الكلمة', '#DCE9D5'], ['إذا كانَ القسمُ ٣ أقلَّ من ٤<br>أو القسمُ ٤ أقلَّ من ٢<br>أو القسمُ ٥ أقلَّ من ٤', 'المستوى ٣', 'أقرأُ الجملة', '#D5E4F3'], ['إذا لم يُجرِ القسمَ ٦ (الصفّان ١–٢)<br>أو كانَ مجموعُه أقلَّ من ٩', 'المستوى ٤', 'أقرأُ وأفهمُ وأكتب', '#F5C6C6'], ['إذا كانَ مجموعُ القسم ٦ من ٩ فأكثر', 'المستوى ٥', 'القارئُ المتمكّن', '#E9D5FF']].map(([c, l, d, col], i) => `<div class="step"><span class="dot">${ar(i + 1)}</span><div class="cond">${c}</div><span class="arr">←</span><div class="lvl" style="background:${col}"><b>${l}</b><small>${d}</small></div></div>`).join('')}
<div class="exp"><b>المستوى المتوقَّعُ للصفّ (تقديريّ):</b><table><tr><th>الصفّ</th><td>الأوّل</td><td>الثاني</td><td>الثالث والرابع</td><td>الخامس والسادس</td></tr><tr><th>المستوى</th><td>٢ منتصفَ السنة · ٣ نهايتَها</td><td>٤</td><td>٥ (النصّ أ)</td><td>٥ (النصّ ب)</td></tr></table>
<div class="gap">صفُّ طفلي: …… · المستوى المتوقَّع: …… · <span>${box} في مستوى صفّه</span><span>${box} دونَه بمستوى</span><span>${box} دونَه بمستويينِ فأكثر</span></div></div>
<div class="note"><b>ملاحظة:</b> ارتباكُ الطفلِ في البيتِ أمرٌ طبيعيّ؛ النتيجةُ تقديرٌ أوّليّ، وتؤكّدُه المعلّمةُ في الصفّ.</div>
<div class="res"><b>نتيجةُ طفلِك (ضعْ علامة):</b><div>${[1, 2, 3, 4, 5].map(i => `<span>${box} المستوى ${ar(i)}</span>`).join('')}</div></div>
<div class="next"><b>الخطوةُ التالية</b><span>أرسلْ صورةَ أوراقِ التصحيحِ وهذه الصفحةِ إلى معلّمةِ الصفّ في الكروب، وستتحقّقُ المعلّمةُ من المستوى في الصفّ خلالَ ٥ دقائق، ثمّ نضعُ لطفلِك خطّةً تناسبُه.</span></div>
<div class="credit in">إعدادُ مؤسّسةِ وصال التعليميّة</div>`, 10);

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:Cairo;color:#1f2a24;-webkit-print-color-adjust:exact;print-color-adjust:exact}
:root{--g:#1F3B2D;--gold:#E8C873;--cream:#FBF5E6;--line:#B8A27A;--acc:#E07A1F}
.pg{width:210mm;height:297mm;background:var(--cream);position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.pg.red{--g:#7A1212}.pg.blue{--g:#1E2F4A}
.ph{background:var(--g);color:#fff;height:19mm;display:flex;justify-content:space-between;align-items:center;padding:0 12mm}
.ph b{font-size:17pt;color:var(--gold)}.ph span{font-size:9.5pt;opacity:.85}
main{flex:1;padding:6mm 12mm 0}
.pf{display:flex;justify-content:space-between;margin:0 12mm;padding:2.5mm 0 6mm;border-top:.3mm solid var(--line);font-size:8.5pt;color:#555}
.pf b{color:var(--g)}
.sh{display:flex;gap:4mm;align-items:center;border-bottom:.5mm solid var(--acc);padding-bottom:2mm;margin:3mm 0 4mm}
.sn{width:12mm;height:12mm;border-radius:50%;background:var(--g);color:var(--gold);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15pt;border:.6mm solid var(--gold);flex:none}
.sh h2{margin:0;font-size:17pt;line-height:1.2;color:var(--g)}.sh p{margin:0;font-size:9.5pt;color:#555}
.lets{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;margin-bottom:3mm}
.lets.syl .lt{background:#EEF3EC}
.syh{font-weight:800;font-size:11pt;color:var(--g);margin:0 0 2mm}
.lt{background:#fff;border:.4mm solid var(--line);border-radius:3mm;height:27mm;display:flex;align-items:center;justify-content:center;font-size:40pt;font-weight:700;position:relative;line-height:1}
.lt i,.wd i{position:absolute;top:2mm;right:2.5mm;font-style:normal;font-size:8pt;font-weight:800;background:#F6E3A1;border-radius:2mm;padding:0 2mm;line-height:1.6}
.wds{display:grid;grid-template-columns:1fr 1fr;gap:3mm 5mm}
.wd{background:#fff;border:.4mm solid var(--line);border-radius:3mm;height:17mm;display:flex;align-items:center;position:relative;overflow:hidden}
.wd i{position:static;height:100%;width:11mm;border-radius:0;display:flex;align-items:center;justify-content:center;font-size:10pt;background:#EAD9B0}
.wd span{flex:1;text-align:center;font-size:24pt;font-weight:700}
.sens{display:flex;flex-direction:column;gap:2.5mm;margin-bottom:4mm}
.se{background:#fff;border-radius:3mm;padding:2.5mm 4mm;font-size:17pt;font-weight:700;display:flex;gap:4mm;align-items:center}
.se:nth-child(even){background:#EEF2F8}
.se i{font-style:normal;width:8mm;height:8mm;border-radius:50%;background:var(--g);color:#fff;font-size:9pt;display:flex;align-items:center;justify-content:center;flex:none}
.story{background:#fff;border:.5mm solid var(--g);border-radius:5mm;padding:4mm 7mm;box-shadow:inset 0 0 0 1.5mm #fff,inset 0 0 0 1.8mm var(--gold)}
.story h3{text-align:center;margin:0 0 2mm;font-size:15pt;color:var(--g)}
.story p{margin:0;font-size:17pt;line-height:2.05;text-align:justify}
.story.adv p{font-size:13.5pt;line-height:2}
.nm,.meta{font-size:11pt;font-weight:800;margin:2mm 0 4mm}
.nm span,.meta span{display:inline-block;width:70mm;border-bottom:.4mm dotted #333;margin:0 2mm}
.nm span.s,.meta span.s{width:26mm}
.wl{display:flex;align-items:center;gap:4mm;background:#fff;border:.4mm solid var(--line);border-radius:3mm;height:19mm;padding:0 5mm;margin-bottom:3mm}
.wl.sm{height:15mm}
.wl i{font-style:normal;width:9mm;height:9mm;border-radius:50%;background:var(--g);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex:none}
.rl{flex:1;height:10mm;background:linear-gradient(transparent 0 2.5mm,#e8dcc0 2.5mm 2.8mm,transparent 2.8mm 7mm,#8a7448 7mm 7.4mm,transparent 7.4mm)}
.lbl,.sub{font-weight:800;color:var(--g);font-size:12pt;margin:3mm 0 2mm}
.bravo{text-align:center;color:var(--acc);font-weight:900;font-size:13pt;margin-top:6mm}
.dic5{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm}
.dic5 div{background:#fff;border:.4mm solid var(--line);border-radius:3mm;height:16mm;position:relative}
.dic5 i{position:absolute;top:1mm;right:2mm;font-style:normal;font-size:8pt;font-weight:800;color:var(--g)}
.dic5 span{position:absolute;left:3mm;right:3mm;bottom:3.5mm;border-bottom:.4mm solid #8a7448}
.srow{margin-bottom:3.5mm}
.sth{display:flex;justify-content:space-between;background:#DCE9D5;border-radius:3mm;padding:1.2mm 4mm;font-size:11pt;margin-bottom:2mm}
.pg.blue .sth{background:#D5E4F3}
.sth span{font-weight:800;color:var(--acc)}
.cells{display:grid;grid-template-columns:repeat(10,1fr);gap:1.5mm}
.cells:has(.cell:nth-child(5):last-child){grid-template-columns:repeat(5,1fr)}
.cells.wide{grid-template-columns:repeat(5,1fr) 2.2fr}
.cell{background:#fff;border:.35mm solid var(--line);border-radius:2.5mm;display:flex;flex-direction:column;align-items:center;gap:1.5mm;padding:1.5mm 1mm 2mm;font-size:11pt;font-weight:800;text-align:center;line-height:1.3}
.cells:not(.wide) .cell span{min-height:7mm;display:flex;align-items:center}
.ck{width:6mm;height:6mm;border:.4mm solid #333;border-radius:1mm;display:inline-block;background:#fff;flex:none}
.rule{font-size:8.5pt;color:#7A1212;font-weight:700;margin-top:1.5mm}.rule b{font-weight:900}
.qa{display:flex;align-items:center;gap:3mm;background:#fff;border-radius:2.5mm;padding:1.5mm 4mm;margin-bottom:1.5mm}
.qa:nth-of-type(even){background:#F4E8CB}
.qa b{font-size:10.5pt;flex:1.3}.qa b u{text-decoration:none;font-size:8pt;color:#fff;background:#1E2F4A;border-radius:2mm;padding:0 2mm;margin-right:2mm}
.qa small{flex:1;font-size:9pt;color:#444}
.tot{text-align:center;font-size:14pt;font-weight:900;color:var(--g);background:#fff;border:.5mm solid var(--g);border-radius:3mm;padding:2mm;margin-top:3mm}
.lead2{font-weight:800;font-size:11.5pt;margin-bottom:2mm}
.step{display:flex;align-items:center;gap:4mm;background:#fff;border:.4mm solid var(--line);border-radius:4mm;padding:1.8mm 4mm;margin-bottom:2mm}
.step .dot{width:10mm;height:10mm;border-radius:50%;background:#1E2F4A;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;flex:none;border:.5mm solid var(--gold)}
.cond{flex:1;font-weight:800;font-size:11pt;line-height:1.5}
.arr{color:var(--acc);font-size:18pt;font-weight:900}
.lvl{width:62mm;border-radius:3mm;text-align:center;padding:1.5mm 0}
.lvl b{display:block;font-size:15pt;line-height:1.3}.lvl small{font-size:9.5pt;font-weight:800}
.exp{background:#fff;border:.4mm solid var(--line);border-radius:3mm;padding:2mm 4mm;font-size:10pt;margin:1mm 0 2mm}
.exp table{width:100%;border-collapse:collapse;margin:1.5mm 0;text-align:center}.exp td,.exp th{border:.3mm solid #d6c7a3;padding:1mm;font-size:9.5pt}.exp th{background:#F4E8CB}
.gap{display:flex;flex-wrap:wrap;gap:2mm 5mm;align-items:center;font-weight:800}.gap span{display:flex;align-items:center;gap:1.5mm}
.who table{width:100%;border-collapse:collapse;margin-top:1mm}.who td{border-bottom:.3mm dashed #ccc;padding:.6mm 0;font-size:9.5pt}.who td:first-child{font-weight:800}
.note{background:#F4E8CB;border-radius:3mm;padding:2mm 4mm;font-size:9.5pt;margin:1mm 0 2.5mm}
.res{font-size:12pt}.res div{display:flex;gap:2.5mm;margin-top:2mm}
.res div span{flex:1;display:flex;align-items:center;gap:2mm;background:#fff;border:.4mm solid var(--line);border-radius:3mm;padding:2.5mm;font-weight:800;font-size:10.5pt}
.next{margin-top:3mm;background:var(--g);color:#fff;border-radius:4mm;padding:4mm;text-align:center}
.next b{display:block;color:var(--gold);font-size:14pt}.next span{font-size:11pt}
.credit{text-align:center;font-size:8.5pt;color:#8a7448;font-weight:700}
.credit.in{margin-top:3mm}
/* الغلاف */
.cover{display:block}
.hero{padding-bottom:16mm!important;background:radial-gradient(circle at 15% 80%,rgba(232,200,115,.15) 0 30mm,transparent 30.2mm),var(--g);color:#fff;text-align:center;padding:11mm 12mm 12mm;clip-path:polygon(0 0,100% 0,100% 88%,0 100%)}
.sch{color:var(--gold);font-weight:800;font-size:13pt}
.hero h1{margin:1mm 0 0;font-size:34pt;line-height:1.25;font-weight:900}
.h1s{color:var(--gold);font-size:17pt;font-weight:800;border-bottom:.4mm solid var(--gold);display:inline-block;padding:0 8mm 1mm}
.pills{display:flex;gap:3mm;justify-content:center;margin-top:5mm}
.pills span{background:#F6E3A1;color:var(--g);border-radius:10mm;padding:1mm 6mm;font-weight:800;font-size:10.5pt}
.pills span:nth-child(2){background:#DCE9D5}.pills span:nth-child(3){background:#D5E4F3}
.lead{text-align:center;font-weight:800;font-size:12.5pt;margin:3mm 12mm 4mm}
.two{display:grid;grid-template-columns:1.1fr 1fr;gap:5mm;margin:0 12mm}
.panel{border-radius:4mm;padding:4mm 5mm;border:.4mm solid var(--line)}
.panel.warm{background:#F4E8CB}.panel.cool{background:#EEF3EC}
.panel h3{margin:0 0 2mm;font-size:14pt;color:var(--g);border-right:1.5mm solid var(--acc);padding-right:2.5mm}
.panel ol{margin:0;padding-right:5mm;font-size:11pt;line-height:1.85}
.panel li{margin-bottom:2mm}.panel li::marker{color:var(--acc);font-weight:900}
.tip{margin-top:3mm;background:#fff;border-radius:2.5mm;padding:2.5mm 3mm;font-size:10.5pt;font-weight:700}
.tl{display:flex;flex-direction:column;gap:4.2mm}
.ti{display:flex;gap:3mm;align-items:center}
.ti .dot{width:9mm;height:9mm;border-radius:50%;background:var(--g);color:var(--gold);display:flex;align-items:center;justify-content:center;font-weight:900;flex:none}
.ti.adv .dot{background:#1E2F4A}
.ti b{display:block;font-size:12.5pt;line-height:1.3}.ti small{font-size:10pt}.ti em{font-style:normal;color:var(--acc)}
.who{margin-top:5mm;background:#fff;border-radius:2.5mm;padding:2.5mm 3mm;font-size:10.5pt;line-height:1.7}
.band{margin:7mm 0 0;background:#1E2F4A;color:#fff;text-align:center;padding:3.5mm 12mm;border-top:.8mm solid var(--gold);border-bottom:.8mm solid var(--gold)}
.band b{display:block;color:var(--gold);font-size:13.5pt}.band span{font-size:10pt}
.cover .credit{position:absolute;bottom:6mm;left:0;right:0}
`;

(async () => {
  const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css}</style></head><body>${P1}${P2}${P3}${P4}${P5}${P6c}${P7}${P8}${P9}${P10}</body></html>`;
  const out = path.join(__dirname, 'output'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((pg, i) => { const r = pg.getBoundingClientRect(); const f = pg.querySelector('.pf'); const m = pg.querySelector('main'); const bad = m && m.scrollHeight > m.clientHeight + 1; const kids = [...pg.querySelectorAll('*')].some(e => { const q = e.getBoundingClientRect(); return q.height && q.bottom > r.bottom + 1; }); return (bad || kids) ? i + 1 : 0; }).filter(Boolean));
  if (over.length) console.log('OVERFLOW pages', over);
  await p.pdf({ path: path.join(out, 'arabic-placement-test.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('ok words', wc(ADV_A), wc(ADV_B));
})();

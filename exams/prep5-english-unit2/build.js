// الإنكليزي – الخامس الإعدادي – الوحدة الثانية (امتحان الشهر الثاني)
// ملخّص + نموذجان جديدان + الإجابات. المادّة مأخوذة من صفحات كتاب النشاط والملزمة ونماذج المدارس التي أرسلها المدير.
// ما لم يظهر في الصور لا يُكتب جوابه، بل يُحال إلى الكتاب.
// التشغيل: node exams/prep5-english-unit2/build.js
const path = require('path'); const { execSync } = require('child_process'); const { chromium } = require('playwright');
const OUT = __dirname;
const ar = t => `<span class="ar" dir="rtl">${t}</span>`;
const sec = (n, t, a, body) => `<section class="sec"><h2><b>${n}</b>${t}<small dir="rtl">${a}</small></h2>${body}</section>`;
const box = (t, body, cls = '') => `<div class="bx ${cls}"><h3>${t}</h3>${body}</div>`;
const rule = t => `<div class="rule" dir="rtl">${t}</div>`;
const ex = a => `<ul class="ex">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const tbl = (rows, cls = '') => `<table class="tb ${cls}">${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const exq = a => `<div class="exq"><span dir="rtl">كيف يأتي في الامتحان:</span>${ex(a)}</div>`;

/* ============================ الملخّص ============================ */
const SUM = `
<header class="hd"><div><h1>English · Unit 2 Summary</h1><p>5th Preparatory · 2nd Month Exam · with Arabic translation</p></div>
<div dir="rtl" class="hr"><b>ملخّص الوحدة الثانية</b><br>القواعد · المفردات · نصوص الكتاب · الأدب · الإنشاء</div></header>

${box('<span dir="rtl">شكل الامتحان كما تكرّر في نماذج المدارس</span>', tbl([
  ['Question', 'Content', 'Marks'],
  ['Q1 Reading', 'A) Unseen passage &nbsp;+&nbsp; B) Textbook passage (Internet / conversation)', '20'],
  ['Q2 Grammar', 'Do as required + Choose the correct answer', '15'],
  ['Q3 Vocabulary', 'Words from the box + Matching / Spelling', '15'],
  ['Q4 Literature', 'Little Women (Sections 1 & 2)', '10'],
  ['Q5 Writing', 'How to use the internet wisely / The internet', '10'],
]) + `<p class="note" dir="rtl">قد يختلف التوزيع من مدرسة إلى أخرى، لكنّ أنواع الأسئلة تتكرّر نفسها تقريباً. وأغلب الأسئلة «أجب عن خمسة فقط».</p>`, 'map')}

${sec('1', 'Grammar & Functions', 'القواعد', `
${box('1) Past Simple <span dir="rtl">الماضي البسيط</span>', rule('فعل منتظم + ed ، والأفعال الشاذّة تُحفظ. النفي: didn\'t + المصدر. السؤال: Did + الفاعل + المصدر.') + tbl([
  ['Verb', 'Past', 'Verb', 'Past', 'Verb', 'Past'],
  ['be', 'was / were', 'give', 'gave', 'send', 'sent'],
  ['buy', 'bought', 'go', 'went', 'take', 'took'],
  ['get', 'got', 'say', 'said', 'tell', 'told'],
  ['think', 'thought', 'break', 'broke', 'see', 'saw'],
  ['call', 'called', 'start', 'started', 'receive', 'received'],
], 'six') + ex(['My parents <u>gave</u> me a mobile phone for my birthday.<span class="tr" dir="rtl">أعطاني والداي هاتفاً محمولاً في عيد ميلادي.</span>', 'I <u>called</u> my mother from the bus and <u>told</u> her I\'d be late.<span class="tr" dir="rtl">اتصلت بأمي من الحافلة وأخبرتها أنني سأتأخر.</span>', 'He <u>didn\'t like</u> the photo. He <u>said</u> it was too close.<span class="tr" dir="rtl">لم تعجبه الصورة، وقال إنها قريبة جداً.</span>']))}

${box('2) Past Continuous with <i>when / while</i> <span dir="rtl">الماضي المستمر</span>', rule('التكوين: was / were + فعل ing.<br><b>while</b> تأتي جملتها ماضياً مستمرّاً والأخرى ماضياً بسيطاً.<br><b>when</b> تأتي جملتها ماضياً بسيطاً والأخرى ماضياً مستمرّاً.<br>الحدث الطويل (كان يفعل) = مستمر ، والحدث القصير الذي قطعه = بسيط.') + ex([
  '<u>While</u> Rashid <u>was reading</u> this article, he <u>found out</u> something.<span class="tr" dir="rtl">بينما كان راشد يقرأ هذه المقالة اكتشف شيئاً.</span>',
  'Somebody <u>took</u> my wallet <u>while</u> I <u>wasn\'t looking</u>.<span class="tr" dir="rtl">أخذ أحدهم محفظتي بينما لم أكن أنتبه.</span>',
  '<u>While</u> she <u>was speaking</u> on the phone, somebody <u>knocked</u> on the door.<span class="tr" dir="rtl">بينما كانت تتحدث بالهاتف طرق أحدهم الباب.</span>',
  'Rashid <u>was writing</u> emails <u>when</u> the phone <u>rang</u>.<span class="tr" dir="rtl">كان راشد يكتب رسائل بريد إلكتروني عندما رنّ الهاتف.</span>',
  'What <u>were</u> you <u>doing</u> when I <u>called</u> you?<span class="tr" dir="rtl">ماذا كنت تفعل عندما اتصلت بك؟</span>',
  'How fast <u>were</u> you <u>driving</u> when you <u>hit</u> the tree?<span class="tr" dir="rtl">بأيّ سرعة كنت تقود عندما اصطدمت بالشجرة؟</span>',
  'They <u>were standing</u> at the bus stop when they <u>saw</u> a strange bird.<span class="tr" dir="rtl">كانوا واقفين في موقف الحافلات عندما رأوا طائراً غريباً.</span>',
]) + exq(['(Correct) While I (study), my brother (call) me. → While I <b>was studying</b>, my brother <b>called</b> me.', '(Choose) Somebody (take / took / taken) my wallet. → <b>took</b>']))}

${box('3) Zero Conditional <span dir="rtl">الشرطية الصفرية</span>', rule('تُستعمل للحقائق والأشياء التي تحدث دائماً.<br><b>If + مضارع بسيط , مضارع بسيط</b> (أو فعل أمر).<br>انتبه لـ s مع he / she / it ، وضع فارزة إذا بدأت الجملة بـ If.') + ex([
  'If he <u>drinks</u> coffee at night, he <u>doesn\'t sleep</u>.<span class="tr" dir="rtl">إذا شرب القهوة ليلاً لا ينام.</span>',
  'Plants <u>die</u> if they <u>don\'t get</u> water.<span class="tr" dir="rtl">تموت النباتات إذا لم تحصل على الماء.</span>',
  'If the battery <u>runs</u> down, you <u>can recharge</u> it.<span class="tr" dir="rtl">إذا نفدت البطارية يمكنك إعادة شحنها.</span>',
  'The machine only <u>works</u> if you <u>plug</u> it in.<span class="tr" dir="rtl">لا تعمل الآلة إلا إذا وصلتها بالكهرباء.</span>',
  'If the phone <u>rings</u>, please <u>don\'t answer</u> it. <span class="ar" dir="rtl">(جواب الشرط فعل أمر)</span><span class="tr" dir="rtl">إذا رنّ الهاتف فلا تجب عليه من فضلك.</span>',
  'We <u>lose</u> a mark if we <u>make</u> a spelling mistake.<span class="tr" dir="rtl">نخسر درجة إذا ارتكبنا خطأً إملائياً.</span>',
  'Who <u>do</u> you <u>talk</u> to if you <u>have</u> a problem?<span class="tr" dir="rtl">مع مَن تتحدث إذا كانت لديك مشكلة؟</span>',
]))}

${box('4) Imperative & Suggestions <span dir="rtl">الأمر والاقتراح</span>', rule('الأمر: المصدر مباشرة ، والنفي: Don\'t + المصدر. للتأدّب نضيف please.<br>الاقتراح: Let\'s + المصدر / Why don\'t we + المصدر / How about + ing / Shall we + المصدر.') + ex([
  '<u>Have</u> fun at the party tonight. &nbsp;·&nbsp; Please <u>pass</u> me the pepper.<span class="tr" dir="rtl">استمتع بالحفلة الليلة · ناولني الفلفل من فضلك.</span>',
  '<u>Don\'t add</u> the eggs until you have mixed it well. &nbsp;·&nbsp; <u>Don\'t tell</u> me what to do.<span class="tr" dir="rtl">لا تضف البيض حتى تخلطه جيداً · لا تخبرني ماذا أفعل.</span>',
  'Please <u>turn</u> off your phones during the exam. &nbsp;·&nbsp; <u>Don\'t be</u> late or you\'ll miss the train.<span class="tr" dir="rtl">أطفئوا هواتفكم أثناء الامتحان من فضلكم · لا تتأخر وإلا سيفوتك القطار.</span>',
  'Go to the park. (Make suggestion) → <u>Let\'s go</u> to the park. / <u>Why don\'t we go</u> to the park?<span class="tr" dir="rtl">اذهب إلى الحديقة ← لنذهب إلى الحديقة / لماذا لا نذهب إلى الحديقة؟</span>',
  'Touch it. (Negative imperative) → <u>Don\'t touch</u> it!<span class="tr" dir="rtl">المسه ← لا تلمسه!</span>',
]))}

${box('5) <i>so … that</i> / <i>such … that</i>', rule('<b>so</b> + صفة أو ظرف (بلا اسم) + that.<br><b>such</b> + a / an + صفة + اسم مفرد + that ، و such + صفة + اسم جمع (بلا a) + that.<br>انتبه: such a lot of + اسم.') + ex([
  'The test was easy. Everyone got 100%. → The test was <u>so easy that</u> everyone got 100%.<span class="tr" dir="rtl">كان الاختبار سهلاً جداً لدرجة أنّ الجميع حصلوا على الدرجة الكاملة.</span>',
  'He woke up late. He missed the first lesson. → He woke up <u>so late that</u> he missed the first lesson.<span class="tr" dir="rtl">استيقظ متأخراً جداً لدرجة أنه فاتته الحصة الأولى.</span>',
  'It was a windy day. We didn\'t go out in the boat. → It was <u>such a windy day that</u> we decided not to go out in the boat.<span class="tr" dir="rtl">كان يوماً عاصفاً جداً لدرجة أننا قررنا ألّا نخرج بالقارب.</span>',
  'It was an expensive restaurant. → It was <u>such an expensive restaurant that</u> we decided to eat somewhere else.<span class="tr" dir="rtl">كان مطعماً غالياً جداً لدرجة أننا قررنا الأكل في مكان آخر.</span>',
  'They were difficult questions. → They were <u>such difficult questions that</u> we couldn\'t answer them.<span class="tr" dir="rtl">كانت أسئلة صعبة جداً لدرجة أننا لم نستطع الإجابة عنها.</span>',
  'She has <u>such a lot of</u> problems <u>that</u> she doesn\'t know what to do.<span class="tr" dir="rtl">لديها مشكلات كثيرة جداً لدرجة أنها لا تعرف ماذا تفعل.</span>',
]))}

${box('6) Making Deductions <span dir="rtl">الاستنتاج في الماضي</span>', rule('<b>must / might / can\'t + have + التصريف الثالث (p.p)</b><br><b>must have</b> = متأكّد أنّه حدث (I\'m sure / It\'s clear).<br><b>might have</b> = ربّما حدث (Perhaps / Maybe / I\'m not sure / I think).<br><b>can\'t have</b> = متأكّد أنّه لم يحدث (I\'m sure … not).') + tbl([
  ['Sentence', 'Deduction'],
  ['I\'m sure she was sad when her grandmother died.', 'She <b>must have been</b> sad …<span class="tr" dir="rtl">لا بدّ أنها كانت حزينة عندما توفّيت جدّتها.</span>'],
  ['He hasn\'t called me. Perhaps he lost my number.', 'He <b>might have lost</b> my number.<span class="tr" dir="rtl">ربما أضاع رقمي.</span>'],
  ['The car is here. I\'m sure they didn\'t go out.', 'They <b>can\'t have gone</b> out.<span class="tr" dir="rtl">لا يمكن أن يكونوا قد خرجوا.</span>'],
  ['The front door is locked. (thief / come)', 'The thief <b>must have come</b> through the window.<span class="tr" dir="rtl">لا بدّ أنّ اللص دخل من النافذة.</span>'],
  ['You were only there for a week. (see)', 'You <b>can\'t have seen</b> everything.<span class="tr" dir="rtl">لا يمكن أن تكون قد رأيت كلّ شيء.</span>'],
  ['I\'m not sure, but I (throw) it away.', 'I <b>might have thrown</b> it away.<span class="tr" dir="rtl">ربما رميته.</span>'],
  ['Maybe they spoke more than one language.', 'They <b>might have spoken</b> …<span class="tr" dir="rtl">ربما كانوا يتحدثون أكثر من لغة.</span>'],
  ['It\'s clear they ate mostly meat.', 'They <b>must have eaten</b> mostly meat.<span class="tr" dir="rtl">لا بدّ أنهم كانوا يأكلون اللحم في الغالب.</span>'],
]) + rule('تصاريف ثالثة مهمّة: be → been ، go → gone ، see → seen ، take → taken ، eat → eaten ، speak → spoken ، lose → lost ، have → had ، know → known ، forget → forgotten ، throw → thrown ، do → done ، fall → fallen ، stay → stayed'))}

${box('7) On the Phone – Word Order <span dir="rtl">ترتيب الكلمات (لغة الهاتف)</span>', ex([
  '(back / know / when / you / be / he\'ll / Do) → <u>Do you know when he\'ll be back?</u><span class="tr" dir="rtl">هل تعرف متى سيعود؟</span>',
  '(calling / I / who\'s / ask / May) → <u>May I ask who\'s calling?</u><span class="tr" dir="rtl">هل لي أن أسأل مَن المتصل؟</span>',
  '(he\'s / the moment / out / afraid / at / I\'m) → <u>I\'m afraid he\'s out at the moment.</u><span class="tr" dir="rtl">أخشى أنه غير موجود حالياً.</span>',
  '(you / hear / nice / to / from) → <u>Nice to hear from you!</u><span class="tr" dir="rtl">سررت بسماع صوتك!</span>',
  '(take / I / message / a / Can) → <u>Can I take a message?</u><span class="tr" dir="rtl">هل أستطيع أن أبلّغه رسالة منك؟</span>',
  '(to / Tuqa / speak / like / I\'d) → <u>I\'d like to speak to Tuqa, please.</u><span class="tr" dir="rtl">أودّ التحدث إلى تُقى من فضلك.</span>',
]))}
`)}

${sec('2', 'Vocabulary & Spelling', 'المفردات والإملاء', `
${box('Words from the box <span dir="rtl">(أكثر سؤال تكراراً)</span>', tbl([
  ['Word', 'Meaning', 'Example'],
  ['rough', 'خشن / هائج (البحر)', 'The sea was so <b>rough</b> that we couldn\'t go swimming.<span class="tr" dir="rtl">كان البحر هائجاً جداً لدرجة أننا لم نستطع السباحة.</span>'],
  ['crowded', 'مزدحم', 'The restaurant was so <b>crowded</b> that we couldn\'t get a table.<span class="tr" dir="rtl">كان المطعم مزدحماً جداً لدرجة أننا لم نحصل على طاولة.</span>'],
  ['surf', 'يتصفّح', 'If you <b>surf</b> the internet, you can find all kinds of information.<span class="tr" dir="rtl">إذا تصفّحت الإنترنت يمكنك أن تجد كلّ أنواع المعلومات.</span>'],
  ['waste', 'يضيّع', 'Don\'t <b>waste</b> time watching rubbish on TV.<span class="tr" dir="rtl">لا تضيّع وقتك في مشاهدة التفاهات على التلفاز.</span>'],
  ['hurt', 'يؤذي', 'Did you <b>hurt</b> yourself when you fell over?<span class="tr" dir="rtl">هل آذيت نفسك عندما سقطت؟</span>'],
  ['hurry (up)', 'يستعجل', 'If you don\'t <b>hurry</b> up, we\'ll miss the plane.<span class="tr" dir="rtl">إذا لم تستعجل ستفوتنا الطائرة.</span>'],
  ['position', 'وضعيّة', 'Which <b>position</b> should the switch be in: up or down?<span class="tr" dir="rtl">في أيّ وضعية يجب أن يكون المفتاح: للأعلى أم للأسفل؟</span>'],
  ['plug (in)', 'يوصل بالكهرباء', 'You have to <b>plug</b> in the machine to make it work.<span class="tr" dir="rtl">عليك أن توصل الآلة بالكهرباء لكي تعمل.</span>'],
  ['worry', 'يقلق', 'Don\'t <b>worry</b> about me. I\'ll be all right.<span class="tr" dir="rtl">لا تقلق عليّ، سأكون بخير.</span>'],
  ['fell over', 'سقط', 'Did you hurt yourself when you <b>fell over</b>?<span class="tr" dir="rtl">هل آذيت نفسك عندما سقطت؟</span>'],
]))}
<div class="two">
${box('Text types <span dir="rtl">أنواع النصوص</span>', tbl([
  ['Word', 'Definition'],
  ['text message', 'a written communication sent by mobile phone<span class="tr" dir="rtl">رسالة نصية تُرسل بالهاتف المحمول</span>'],
  ['social media post', 'a short type of content published on a social media platform<span class="tr" dir="rtl">محتوى قصير يُنشر على منصة تواصل اجتماعي</span>'],
  ['email', 'a way of transmitting messages electronically<span class="tr" dir="rtl">طريقة لإرسال الرسائل إلكترونياً</span>'],
  ['webpage', 'a document on the internet with its own address<span class="tr" dir="rtl">مستند على الإنترنت له عنوانه الخاص</span>'],
  ['digital poverty', 'not being able to communicate with the online world<span class="tr" dir="rtl">الفقر الرقمي: عدم القدرة على التواصل مع العالم الرقمي</span>'],
  ['digital gap', 'a divide between people who have internet access and people who don\'t<span class="tr" dir="rtl">الفجوة الرقمية: الفرق بين من يملك الإنترنت ومن لا يملكه</span>'],
], 'sm'))}
${box('Textbook words (pp. 26–27)', tbl([
  ['Definition', 'Word'],
  ['newest, most recent', 'latest<span class="tr" dir="rtl">الأحدث</span>'],
  ['successful record', 'hit<span class="tr" dir="rtl">عمل ناجح جداً</span>'],
  ['very big', 'huge<span class="tr" dir="rtl">ضخم</span>'],
  ['exchange; give and take', 'share<span class="tr" dir="rtl">يشارك / يتبادل</span>'],
  ['open to everyone; opposite of private', 'public<span class="tr" dir="rtl">عام (للجميع)</span>'],
  ['information shown in numbers', 'statistics<span class="tr" dir="rtl">إحصاءات</span>'],
], 'sm'))}
</div>
<div class="two">
${box('Matching words', tbl([
  ['Word', 'Definition'],
  ['fix', 'another word for repair<span class="tr" dir="rtl">يُصلح</span>'],
  ['wrong', 'the opposite of correct<span class="tr" dir="rtl">خطأ</span>'],
  ['review', 'an article that gives opinions (books, films …)<span class="tr" dir="rtl">مراجعة / نقد</span>'],
  ['download', 'to copy information from the internet onto your computer<span class="tr" dir="rtl">يُنزّل (يحمّل)</span>'],
  ['survey', 'questions to find out about people\'s opinions<span class="tr" dir="rtl">استبيان</span>'],
  ['stream', 'to play sound or video directly from the internet<span class="tr" dir="rtl">يبثّ مباشرة</span>'],
  ['follow', 'to choose to see someone\'s posts on social media<span class="tr" dir="rtl">يتابع</span>'],
  ['meme', 'a funny image or text shared online quickly<span class="tr" dir="rtl">صورة أو نص طريف (ميم)</span>'],
  ['popular', 'that a lot of people like or do<span class="tr" dir="rtl">شائع / محبوب</span>'],
], 'sm'))}
${box('Compound nouns <span dir="rtl">الأسماء المركّبة</span>', tbl([
  ['', ''],
  ['phone game<span class="tr" dir="rtl">لعبة هاتف</span>', 'laptop computer<span class="tr" dir="rtl">حاسوب محمول</span>'],
  ['mobile phone<span class="tr" dir="rtl">هاتف محمول</span>', 'camera phone<span class="tr" dir="rtl">هاتف بكاميرا</span>'],
  ['text message<span class="tr" dir="rtl">رسالة نصية</span>', 'pocket money<span class="tr" dir="rtl">مصروف الجيب</span>'],
  ['birthday card<span class="tr" dir="rtl">بطاقة عيد ميلاد</span>', 'washing machine<span class="tr" dir="rtl">غسّالة</span>'],
  ['hair dryer<span class="tr" dir="rtl">مجفّف شعر</span>', 'post office<span class="tr" dir="rtl">مكتب البريد</span>'],
], 'sm') + `<h4>Text speak <span dir="rtl">رسائل الاختصار</span></h4>` + tbl([
  ['Text', 'Normal English'],
  ['R U OK?', 'Are you OK?'],
  ['C U L8R!', 'See you later!'],
  ['Talk 2 U L8R', 'Talk to you later'],
  ['Y R U angry 2day?', 'Why are you angry today?'],
  ['W8 4 me', 'Wait for me'],
  ['2C · 2night', 'to see · tonight'],
], 'sm'))}
</div>
${box('Spelling <span dir="rtl">الإملاء: أكمل حسب النمط</span>', ex([
  'call → called , break → <b>broke</b> &nbsp;·&nbsp; see → saw , pull → <b>pulled</b> &nbsp;·&nbsp; sit → sitting , fix → <b>fixing</b>',
  'newest = latest ; very big = <b>huge</b> ; open to everyone = <b>public</b> ; successful record = <b>hit</b>',
  'answered = <b>replied</b> &nbsp;·&nbsp; healthy = fit ; full of people = <b>crowded</b> &nbsp;·&nbsp; another word for repair = <b>fix</b>',
]))}
`)}

${sec('3', 'Textbook Passages', 'أسئلة نصوص الكتاب', `
${box('The Internet (Lesson 6)', tbl([
  ['Question', 'Answer'],
  ['Who invented the internet and where?<span class="tr" dir="rtl">من اخترع الإنترنت وأين؟</span>', 'Two computer scientists, Tim Berners-Lee and Robert Cailliau, invented it when they were working in Switzerland.<span class="tr" dir="rtl">اخترعه عالما الحاسوب تيم بيرنرز لي وروبرت كايو عندما كانا يعملان في سويسرا.</span>'],
  ['Who used it at first?<span class="tr" dir="rtl">من استخدمه في البداية؟</span>', 'At first, it was used by scientists to share information.<span class="tr" dir="rtl">في البداية استخدمه العلماء لتبادل المعلومات.</span>'],
  ['What do American teenagers mostly use the internet for?<span class="tr" dir="rtl">لأيّ شيء يستخدم المراهقون الأمريكيون الإنترنت غالباً؟</span>', 'They mostly use it to play games, listen to music and use social media.<span class="tr" dir="rtl">يستخدمونه غالباً للّعب والاستماع إلى الموسيقى واستخدام مواقع التواصل.</span>'],
  ['What does WWW mean?<span class="tr" dir="rtl">ماذا تعني WWW؟</span>', 'World Wide Web.<span class="tr" dir="rtl">الشبكة العنكبوتية العالمية.</span>'],
  ['What is the internet?<span class="tr" dir="rtl">ما الإنترنت؟</span>', 'It is a huge international network of computers.<span class="tr" dir="rtl">شبكة دولية ضخمة من الحواسيب.</span>'],
  ['What do you need to go online?<span class="tr" dir="rtl">ماذا تحتاج لتتصل بالإنترنت؟</span>', 'A computer and a router (or Wi-Fi).<span class="tr" dir="rtl">حاسوب وجهاز راوتر (أو واي فاي).</span>'],
  ['…… : people who receive money to show products on social media.<span class="tr" dir="rtl">أشخاص يتقاضون المال لعرض المنتجات على مواقع التواصل.</span>', 'Influencers.<span class="tr" dir="rtl">المؤثّرون.</span>'],
]))}
${box('The Conversation (p. 28)', tbl([
  ['Question', 'Answer'],
  ['Why is Ammar ringing Mrs Crosby?<span class="tr" dir="rtl">لماذا يتصل عمّار بالسيدة كروسبي؟</span>', 'Because David is late for the football match. He is trying to find David.<span class="tr" dir="rtl">لأنّ ديفيد تأخر عن مباراة كرة القدم، وهو يبحث عنه.</span>'],
  ['Where have Dave and Rob gone?<span class="tr" dir="rtl">إلى أين ذهب ديف وروب؟</span>', 'They\'ve gone fishing.<span class="tr" dir="rtl">ذهبا لصيد السمك.</span>'],
  ['How late are they?<span class="tr" dir="rtl">كم تأخرا؟</span>', 'They\'re 15 minutes late.<span class="tr" dir="rtl">تأخرا خمس عشرة دقيقة.</span>'],
  ['What is surprising about Dave\'s behaviour?<span class="tr" dir="rtl">ما المفاجئ في تصرّف ديف؟</span>', 'He always has his mobile with him, but he hasn\'t called Ammar.<span class="tr" dir="rtl">هاتفه معه دائماً، لكنه لم يتصل بعمّار.</span>'],
  ['In your opinion, why are Dave and Rob late?<span class="tr" dir="rtl">برأيك، لماذا تأخر ديف وروب؟</span>', 'They might have lost track of time while fishing.<span class="tr" dir="rtl">ربما نسيا الوقت أثناء الصيد.</span>'],
]))}
${box('<span dir="rtl">راجعها من كتابك (ص 26–27) لأنّ جوابها لم يظهر في الأوراق المرسلة</span>', ex([
  'What are the most popular social media platforms with teens?<span class="tr" dir="rtl">ما أشهر منصات التواصل بين المراهقين؟</span>',
  'What do teenagers usually use social media for?<span class="tr" dir="rtl">لأيّ شيء يستخدم المراهقون مواقع التواصل عادةً؟</span>',
  'Mention some advantages and disadvantages of the internet.<span class="tr" dir="rtl">اذكر بعض فوائد الإنترنت وأضراره.</span>',
]), 'warn')}
`)}

${sec('4', 'Literature Focus: Little Women', 'الأدب', `
<div class="two">
${box('Section 1', ex([
  '<b>Order of events:</b> 1) The sisters complain about not having a proper Christmas. 2) Jo suggests buying themselves presents. 3) The sisters say what they would want to buy. 4) The sisters complain about their jobs.<span class="tr" dir="rtl">ترتيب الأحداث: 1) تشتكي الأخوات من عدم وجود احتفال لائق بعيد الميلاد. 2) تقترح جو أن يشترين هدايا لأنفسهن. 3) تقول كلّ أخت ماذا تريد أن تشتري. 4) تشتكي الأخوات من أعمالهن.</span>',
  'Why won\'t they have their father "perhaps ever"? <b>Because he might die in the war.</b><span class="tr" dir="rtl">لماذا قد لا يكون أبوهن معهن «ربما أبداً»؟ لأنه قد يموت في الحرب.</span>',
  'Why doesn\'t Mother want presents? <b>Because she thinks they shouldn\'t spend money for pleasure at this difficult time.</b><span class="tr" dir="rtl">لماذا لا تريد الأم هدايا؟ لأنها ترى ألّا يُصرف المال للمتعة في هذا الوقت الصعب.</span>',
  'How much money does each sister have? <b>One dollar.</b><span class="tr" dir="rtl">كم تملك كلّ أخت؟ دولاراً واحداً.</span>',
  'What does Jo suggest? <b>Spending their money buying things for themselves.</b><span class="tr" dir="rtl">ماذا تقترح جو؟ أن ينفقن نقودهن على شراء أشياء لأنفسهن.</span>',
  'Why can\'t Beth practise her piano? <b>Because her hands are tired from washing dishes.</b><span class="tr" dir="rtl">لماذا لا تستطيع بيث التمرّن على البيانو؟ لأنّ يديها متعبتان من غسل الصحون.</span>',
  'Why does Amy think she suffers the most? <b>Because she goes to school with nasty girls.</b><span class="tr" dir="rtl">لماذا تظنّ إيمي أنها الأكثر معاناة؟ لأنها تذهب إلى المدرسة مع فتيات لئيمات.</span>',
]))}
${box('Section 2', ex([
  'What does Beth want to give Mr Laurence? <b>A pair of slippers.</b><span class="tr" dir="rtl">ماذا تريد بيث أن تهدي السيد لورنس؟ زوجاً من الخُفّين (النعال).</span>',
  'Who pays for the material to make the slippers? <b>Mother.</b><span class="tr" dir="rtl">مَن دفع ثمن قماش الخُفّين؟ الأم.</span>',
  'Who helps Beth deliver her gift? <b>Laurie.</b><span class="tr" dir="rtl">مَن ساعد بيث في إيصال هديتها؟ لوري.</span>',
  'Why did Beth leave the house on the second day? <b>To help her mother.</b><span class="tr" dir="rtl">لماذا خرجت بيث من البيت في اليوم الثاني؟ لتساعد أمها.</span>',
  'Amy was going to tell Beth about the piano, but Jo didn\'t let her. <b>True.</b><span class="tr" dir="rtl">كانت إيمي ستخبر بيث عن البيانو لكنّ جو لم تدعها. صح.</span>',
  'Beth\'s sisters had already read Mr Laurence\'s letter by the time she got home. <b>False.</b><span class="tr" dir="rtl">كانت أخوات بيث قد قرأن رسالة السيد لورنس قبل وصولها إلى البيت. خطأ.</span>',
  'A word that means "answered": <b>replied</b>.<span class="tr" dir="rtl">كلمة تعني «أجاب»: replied.</span>',
]))}
</div>
<div class="two">
${box('The sisters', tbl([
  ['Sister', 'Present she wants', 'Who is she?'],
  ['Jo', 'books<span class="tr" dir="rtl">كتب</span>', 'keeps an elderly person company<span class="tr" dir="rtl">ترافق سيدة مسنّة</span>'],
  ['Beth', 'music<span class="tr" dir="rtl">موسيقى</span>', 'does the housework<span class="tr" dir="rtl">تقوم بأعمال البيت</span>'],
  ['Amy', 'drawing materials<span class="tr" dir="rtl">أدوات رسم</span>', 'a student<span class="tr" dir="rtl">طالبة</span>'],
  ['Meg', 'pretty things<span class="tr" dir="rtl">أشياء جميلة</span>', 'a teacher<span class="tr" dir="rtl">معلّمة</span>'],
], 'sm'))}
${box('Words from the text', tbl([
  ['Meaning', 'Word'],
  ['without saying anything<span class="tr" dir="rtl">بصمت</span>', 'silently'],
  ['not necessary, for fun<span class="tr" dir="rtl">للمتعة</span>', 'for pleasure'],
  ['said loudly<span class="tr" dir="rtl">صاحت</span>', 'cried'],
  ['talked about something annoying<span class="tr" dir="rtl">اشتكى</span>', 'complained'],
  ['unhappy<span class="tr" dir="rtl">منزعج</span>', 'upset'],
  ['opposite of soft<span class="tr" dir="rtl">خشن</span>', 'rough'],
  ['mean<span class="tr" dir="rtl">لئيم</span>', 'nasty'],
  ['joke about<span class="tr" dir="rtl">يسخر من</span>', 'make fun of'],
], 'sm'))}
</div>
`)}

${sec('5', 'Writing', 'الإنشاء', `
${box('How to use the internet wisely <span dir="rtl">(الموضوع الأكثر تكراراً)</span>', `<p class="essay">The internet is one of the most important inventions in our lives. We can use it to find information, study, read the news and talk to our friends and family. However, we must use it wisely. First, we should not spend too many hours online, because it can hurt our eyes and waste our time. Second, we must not share our personal information or talk to strangers. Third, we should check that the information we read is true before we share it. Finally, we should use the internet for useful things, like learning new skills and languages. If we use it wisely, the internet makes our lives easier and better.</p><p class="etr" dir="rtl"><b>الترجمة:</b> الإنترنت من أهمّ الاختراعات في حياتنا. نستطيع استخدامه للبحث عن المعلومات والدراسة وقراءة الأخبار والتحدّث مع أصدقائنا وعائلتنا. لكن يجب أن نستخدمه بحكمة. أولاً: لا ينبغي أن نقضي ساعات طويلة على الإنترنت، لأنّ ذلك قد يؤذي عيوننا ويضيّع وقتنا. ثانياً: يجب ألّا نشارك معلوماتنا الشخصية أو نتحدّث مع الغرباء. ثالثاً: ينبغي أن نتأكّد من صحّة المعلومات التي نقرؤها قبل أن نشاركها. وأخيراً: ينبغي أن نستخدم الإنترنت في الأشياء المفيدة، مثل تعلّم المهارات واللغات الجديدة. إذا استخدمناه بحكمة فإنّ الإنترنت يجعل حياتنا أسهل وأفضل.</p>`)}
${box('The Internet <span dir="rtl">(موضوع بديل)</span>', `<p class="essay">The internet is a huge international network of computers. Two computer scientists, Tim Berners-Lee and Robert Cailliau, invented it when they were working in Switzerland. At first, scientists used it to share information. Today, millions of people use it every day. It helps us to find information quickly, to study online and to send emails and messages. However, it has some disadvantages. Spending too much time online can hurt our eyes and waste our time, and some websites are not safe. So we should use the internet carefully and wisely.</p><p class="etr" dir="rtl"><b>الترجمة:</b> الإنترنت شبكة دولية ضخمة من الحواسيب. اخترعه عالما الحاسوب تيم بيرنرز لي وروبرت كايو عندما كانا يعملان في سويسرا. في البداية استخدمه العلماء لتبادل المعلومات، واليوم يستخدمه ملايين الناس كلّ يوم. فهو يساعدنا على إيجاد المعلومات بسرعة، والدراسة عبر الإنترنت، وإرسال البريد الإلكتروني والرسائل. لكن له بعض الأضرار؛ فقضاء وقت طويل على الإنترنت قد يؤذي عيوننا ويضيّع وقتنا، وبعض المواقع غير آمنة. لذلك ينبغي أن نستخدم الإنترنت بحذر وحكمة.</p>`)}
${rule('نصائح: اكتب بين 80 و150 كلمة · ابدأ بجملة تعريف ثمّ الفوائد ثمّ الأضرار ثمّ الخاتمة · استعمل First, Second, However, Finally · راجع الإملاء ونقطة آخر الجملة.')}
`)}
`;

/* ============================ النماذج ============================ */
const Q = (n, t, m, body) => `<div class="q"><div class="qh"><b>${n}</b><span>${t}</span><i>${m}</i></div>${body}</div>`;
const ol = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const ph = t => `<p class="pas">${t}</p>`;
const examHead = n => `<header class="eh"><div><b>5th Preparatory</b><br>2nd Month Exam · Unit 2</div><div class="mid">English<br>Model ${n}</div><div>Time: 1 hour<br>Total: 70 marks</div></header><div class="nm"><span>Name: ……………………………………</span><span>Class: ………</span></div>`;

const M1 = `${examHead(1)}
${Q('Q1', 'Reading Comprehension', '20 M', `<h4>A) Read the passage carefully and answer (5) of the questions below: <i>(10 M)</i></h4>
${ph('Last Thursday, Ali was walking home from school when he saw a mobile phone on the pavement. He picked it up and looked around, but there was nobody there. Ali didn\'t want to keep something that wasn\'t his, so he looked at the last number on the phone and called it. A woman answered. She was the mother of the owner, a university student called Noor. Noor had dropped her phone while she was running for the bus. That evening, Noor and her mother came to Ali\'s house. Noor was so happy that she couldn\'t stop thanking him, and she gave him a box of sweets. Ali\'s father told him that he was very proud of him.')}
${ol(['Where did Ali find the phone?', 'Ali kept the phone for himself. (True / False)', 'Who answered Ali\'s call?', 'How did Noor lose her phone?', 'What did Noor give Ali?', 'Give the passage a suitable title.'])}
<h4>B) Answer (5) of the following questions using information from your textbook: <i>(10 M)</i></h4>
${ol(['Who invented the internet and where?', 'What does WWW mean?', 'Who used the internet at first?', '……………… is a divide between people who have internet access and people who don\'t. (Complete)', 'What do you need to go online?', 'Why is Ammar ringing Mrs Crosby?'])}`)}
${Q('Q2', 'Grammar and Functions', '15 M', `<h4>A) Do as required (5 only): <i>(10 M)</i></h4>
${ol(['I (read) a book when the lights (go) out. (Correct the verbs)', 'If you (heat) ice, it (melt). (Zero conditional)', 'I\'m sure he forgot his keys. (Make a deduction)', 'The film was boring. We left early. (Join: so … that)', '(message / take / I / a / Can / ?) (Put the words in the correct order)', 'Watch a film tonight. (Make a suggestion)'])}
<h4>B) Choose the correct answer (5 only): <i>(5 M)</i></h4>
${ol(['While I (cooked / was cooking) dinner, the phone rang.', 'It was (so / such) a cold day that we stayed at home.', 'She isn\'t answering. She (might have / can\'t have) left her phone at home.', '(Don\'t touch / Not touch) the oven. It\'s hot!', 'If you press this button, the TV (turn / turns) on.', 'He can\'t have (wrote / written) this letter.'])}`)}
${Q('Q3', 'Vocabulary and Spelling', '15 M', `<h4>A) Complete the sentences with words from the box (5 only): <i>(10 M)</i></h4>
<div class="wb">crowded &nbsp;/&nbsp; hurry &nbsp;/&nbsp; rough &nbsp;/&nbsp; surf &nbsp;/&nbsp; waste &nbsp;/&nbsp; worry</div>
${ol(['The bus was so ……………… that I had to stand all the way.', '……………… up! The lesson starts in five minutes.', 'Don\'t ……………… your money on things you don\'t need.', 'The waves were so ……………… that the boats stayed in the harbour.', 'I like to ……………… the net to find new recipes.', 'Don\'t ……………… . I\'ll call you when I arrive.'])}
<h4>B) Match List A with List B to make compound nouns: <i>(5 M)</i></h4>
<div class="mt"><div>1. pocket<br>2. text<br>3. birthday<br>4. washing<br>5. hair</div><div>a. card<br>b. machine<br>c. money<br>d. dryer<br>e. message</div></div>`)}
${Q('Q4', 'Literature Focus: Little Women', '10 M', `<h4>Answer (5) of the following questions:</h4>
${ol(['What does Beth want to give Mr Laurence? (a piano / some flowers / a pair of slippers)', 'Who pays for the material to make the slippers? (Meg / Mother / Jo)', 'Who helps Beth deliver her gift? (Laurie / Jo / Meg)', 'Why can\'t Beth practise her piano?', 'How much money does each of the sisters have?', 'Amy was going to tell Beth about the piano, but Jo didn\'t let her. (True / False)'])}`)}
${Q('Q5', 'Writing', '10 M', `<h4>Write (80 – 120) words about: <u>How to use the internet wisely</u>.</h4><div class="lines"></div>`)}
<div class="gl">Good luck</div>`;

const M2 = `${examHead(2)}
${Q('Q1', 'Reading Comprehension', '20 M', `<h4>A) Read the passage carefully and answer (5) of the questions below: <i>(10 M)</i></h4>
${ph('Last spring, Zainab\'s class went on a school trip to the museum in Baghdad. The bus left the school at eight o\'clock, and the students sang songs all the way. At the museum, their teacher showed them old clay tablets and statues. While the teacher was explaining one of the tablets, Zainab noticed a little boy who was crying alone near the door. He had lost his mother in the crowd. Zainab held his hand and took him to the museum guard. A few minutes later, the boy\'s mother arrived. She was so worried that her face was pale, but she smiled when she saw her son. She thanked Zainab warmly. The next day, the teacher told the whole school about Zainab\'s kindness.')}
${ol(['Where did the class go?', 'What time did the bus leave the school?', 'What was the teacher doing when Zainab noticed the boy?', 'Why was the boy crying?', 'Zainab took the boy home. (True / False)', 'Give the passage a suitable title.'])}
<h4>B) Answer (5) of the following questions using information from your textbook: <i>(10 M)</i></h4>
${ol(['What is the internet?', 'What do American teenagers mostly use the internet for, according to the article?', 'Where have Dave and Rob gone?', '……………… means not being able to communicate with the online world. (Complete)', 'Information shown in numbers = ……………… (statistics / share)', 'In your opinion, why are Dave and Rob late?'])}`)}
${Q('Q2', 'Grammar and Functions', '15 M', `<h4>A) Do as required (5 only): <i>(10 M)</i></h4>
${ol(['While we (play) football, it (start) to rain. (Correct the verbs)', 'If people (not drink) water, they (feel) tired. (Zero conditional)', 'Perhaps she missed the bus. (Make a deduction)', 'It was an interesting book. I read it in one day. (Join: such … that)', '(calling / who\'s / I / ask / May / ?) (Put the words in the correct order)', 'Be late for school. (Negative imperative)'])}
<h4>B) Choose the correct answer (5 only): <i>(5 M)</i></h4>
${ol(['They (were watching / watched) TV when I arrived.', 'He spoke (so / such) quietly that I couldn\'t hear him.', 'The car isn\'t here. They (must have / can\'t have) gone out.', 'Water (boils / boiled) if you heat it to 100 degrees.', 'My parents (give / gave) me a mobile phone for my birthday last year.', 'I\'m sure she didn\'t see us. She (must have / can\'t have) seen us.'])}`)}
${Q('Q3', 'Vocabulary and Spelling', '15 M', `<h4>A) Complete the sentences with words from the box (5 only): <i>(10 M)</i></h4>
<div class="wb">plug &nbsp;/&nbsp; position &nbsp;/&nbsp; fell over &nbsp;/&nbsp; hurt &nbsp;/&nbsp; crowded &nbsp;/&nbsp; hurry</div>
${ol(['You have to ……………… it in before you use it.', 'Which ……………… should the switch be in: up or down?', 'Sara ……………… in the garden and cut her knee.', 'Be careful! You might ……………… yourself.', 'The market was so ……………… that we couldn\'t move.', 'If you don\'t ……………… up, you\'ll miss the bus.'])}
<h4>B) Match the words with their definitions: <i>(5 M)</i></h4>
<div class="mt"><div>1. fix<br>2. wrong<br>3. download<br>4. survey<br>5. review</div><div>a. questions to find out about people\'s opinions<br>b. to copy information from the internet onto your computer<br>c. another word for repair<br>d. an article that gives opinions about books, films, etc.<br>e. the opposite of correct</div></div>`)}
${Q('Q4', 'Literature Focus: Little Women', '10 M', `<h4>Answer (5) of the following questions:</h4>
${ol(['Why do Jo and her sisters think they will not have their father "perhaps ever"?', 'Why doesn\'t Mother want any presents for Christmas?', 'Why did Beth leave the house on the second day? (because she was upset / to help her mother / due to excitement)', 'Which sister is a teacher? (Meg / Jo / Amy)', 'Beth\'s sisters had already read Mr Laurence\'s letter by the time she got home. (True / False)', 'Find a word in the text that means "answered".'])}`)}
${Q('Q5', 'Writing', '10 M', `<h4>Write (80 – 120) words about: <u>The internet: its advantages and disadvantages</u>.</h4><div class="lines"></div>`)}
<div class="gl">Good luck</div>`;

const KEY = `<header class="hd"><div><h1>Answer Key</h1><p>Models 1 &amp; 2 · Unit 2</p></div><div dir="rtl" class="hr"><b>إجابات النموذجين</b><br>للتصحيح بعد الحلّ</div></header>
${box('Model 1', `
<p><b>Q1-A:</b> 1. On the pavement, on his way home from school. 2. False. 3. Noor's mother (the owner's mother). 4. She dropped it while she was running for the bus. 5. A box of sweets. 6. An Honest Boy.</p>
<p><b>Q1-B:</b> 1. Two computer scientists, Tim Berners-Lee and Robert Cailliau, invented it when they were working in Switzerland. 2. World Wide Web. 3. Scientists, to share information. 4. Digital gap. 5. A computer and a router (or Wi-Fi). 6. Because David is late for the football match; he is trying to find him.</p>
<p><b>Q2-A:</b> 1. I <u>was reading</u> a book when the lights <u>went</u> out. 2. If you <u>heat</u> ice, it <u>melts</u>. 3. He <u>must have forgotten</u> his keys. 4. The film was <u>so boring that</u> we left early. 5. Can I take a message? 6. Let's watch a film tonight. / Why don't we watch a film tonight?</p>
<p><b>Q2-B:</b> 1. was cooking 2. such 3. might have 4. Don't touch 5. turns 6. written</p>
<p><b>Q3-A:</b> 1. crowded 2. Hurry 3. waste 4. rough 5. surf 6. worry &nbsp;&nbsp; <b>Q3-B:</b> 1-c 2-e 3-a 4-b 5-d</p>
<p><b>Q4:</b> 1. a pair of slippers 2. Mother 3. Laurie 4. Because her hands are tired from washing dishes. 5. One dollar. 6. True</p>
<p><b>Q5:</b> See the model paragraph in the summary.</p>`)}
${box('Model 2', `
<p><b>Q1-A:</b> 1. To the museum in Baghdad. 2. At eight o'clock. 3. He/She was explaining one of the tablets. 4. Because he had lost his mother in the crowd. 5. False (she took him to the museum guard). 6. A Kind Girl / A Day at the Museum.</p>
<p><b>Q1-B:</b> 1. It is a huge international network of computers. 2. To play games, listen to music and use social media. 3. They've gone fishing. 4. Digital poverty. 5. statistics 6. They might have lost track of time while fishing.</p>
<p><b>Q2-A:</b> 1. While we <u>were playing</u> football, it <u>started</u> to rain. 2. If people <u>don't drink</u> water, they <u>feel</u> tired. 3. She <u>might have missed</u> the bus. 4. It was <u>such an interesting book that</u> I read it in one day. 5. May I ask who's calling? 6. Don't be late for school.</p>
<p><b>Q2-B:</b> 1. were watching 2. so 3. must have 4. boils 5. gave 6. can't have</p>
<p><b>Q3-A:</b> 1. plug 2. position 3. fell over 4. hurt 5. crowded 6. hurry &nbsp;&nbsp; <b>Q3-B:</b> 1-c 2-e 3-b 4-a 5-d</p>
<p><b>Q4:</b> 1. Because he might die in the war. 2. Because she thinks they shouldn't spend money for pleasure at this difficult time. 3. to help her mother 4. Meg 5. False 6. replied</p>
<p><b>Q5:</b> See the alternative paragraph "The Internet" in the summary.</p>`)}
${box('<span dir="rtl">ترجمة قطعتَي القراءة</span>', `<p class="etr" dir="rtl"><b>النموذج الأول (هاتف علي):</b> يوم الخميس الماضي كان علي عائداً إلى البيت من المدرسة عندما رأى هاتفاً محمولاً على الرصيف. التقطه ونظر حوله، لكن لم يكن هناك أحد. لم يرد علي أن يحتفظ بشيء ليس له، فنظر إلى آخر رقم في الهاتف واتصل به. فأجابت امرأة، وكانت أمّ صاحبة الهاتف، وهي طالبة جامعية اسمها نور. كانت نور قد أسقطت هاتفها بينما كانت تركض لتلحق بالحافلة. وفي ذلك المساء جاءت نور وأمّها إلى بيت علي. كانت نور سعيدة جداً لدرجة أنها لم تتوقّف عن شكره، وأعطته علبة حلوى. وأخبره والده أنه فخور به جداً.</p><p class="etr" dir="rtl"><b>النموذج الثاني (زينب في المتحف):</b> في الربيع الماضي ذهب صفّ زينب في رحلة مدرسية إلى المتحف في بغداد. غادرت الحافلة المدرسة في الساعة الثامنة، وغنّى التلاميذ الأناشيد طوال الطريق. وفي المتحف أراهم المعلّم ألواحاً طينية وتماثيل قديمة. وبينما كان المعلّم يشرح أحد الألواح، لاحظت زينب طفلاً صغيراً يبكي وحده قرب الباب، فقد أضاع أمّه في الزحام. أمسكت زينب بيده وأخذته إلى حارس المتحف. وبعد دقائق قليلة وصلت أمّ الطفل؛ كانت قلقة جداً لدرجة أنّ وجهها كان شاحباً، لكنها ابتسمت عندما رأت ابنها، وشكرت زينب بحرارة. وفي اليوم التالي أخبر المعلّم المدرسة كلّها عن لطف زينب.</p>`)}`;

/* ============================ التنسيق ============================ */
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:9mm 0 10mm}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#1e293b;padding:0 10mm;font-size:10.5pt;line-height:1.55;--c:#0F4C81;--a:#C2410C}
.hd{display:flex;justify-content:space-between;align-items:center;background:linear-gradient(120deg,#0F4C81,#1E6FB8);color:#fff;border-radius:4mm;padding:3mm 6mm}
.hd h1{font-size:21pt;font-weight:900;line-height:1.2}.hd p{font-size:11pt;font-weight:700;opacity:.9}.hr{text-align:right;font-size:10.5pt;line-height:1.6}.hr b{font-size:13pt}
.sec{margin-top:3mm}.sec>h2{display:flex;align-items:center;gap:3mm;font-size:15pt;font-weight:900;color:var(--c);border-bottom:.7mm solid var(--c);padding-bottom:.5mm;margin-bottom:1mm;break-after:avoid}
.sec>h2>b{background:var(--c);color:#fff;border-radius:50%;width:9mm;height:9mm;display:inline-flex;align-items:center;justify-content:center;font-size:13pt}
.sec>h2 small{margin-left:auto;font-size:13pt;color:var(--a)}
.bx{border:.4mm solid #cbd5e1;border-left:1.6mm solid var(--c);border-radius:2.5mm;padding:1.6mm 4mm 2mm;margin-top:2.2mm;break-inside:avoid;background:#fff}
.bx h3{font-size:12pt;font-weight:900;color:var(--c);margin-bottom:.8mm;overflow:hidden}.bx h3 span[dir=rtl]{float:right}.bx h4{font-size:10.5pt;color:var(--c);margin:1.5mm 0 .5mm}
.sec .bx{break-inside:auto}.tb tr,.ex li,.rule{break-inside:avoid}.bx h3{break-after:avoid}.bx.map{border-left-color:var(--a)}.bx.map h3{color:var(--a)}.bx.warn{border-left-color:#dc2626;background:#fef2f2}.bx.warn h3{color:#dc2626}
.rule{background:#FFF7ED;border:.3mm solid #FDBA74;border-radius:2mm;padding:1mm 3mm;font-size:10.5pt;font-weight:700;line-height:1.75;margin:.8mm 0;text-align:right}.rule b{color:var(--a)}
.ex{list-style:none}.ex li{position:relative;padding-left:4.5mm;font-weight:600;margin:.3mm 0}.ex li:before{content:'';position:absolute;left:0;top:2.3mm;width:1.8mm;height:1.8mm;border-radius:50%;background:var(--c)}
u{text-decoration:none;color:var(--a);font-weight:800}
.exq{margin-top:1mm;background:#EFF6FF;border-radius:2mm;padding:.8mm 3mm;font-size:10pt}.exq>span{display:block;text-align:right;font-weight:900;color:var(--c)}
.tb{width:100%;border-collapse:collapse;margin:.8mm 0;font-size:10pt}.tb th{background:var(--c);color:#fff;font-weight:800;padding:.6mm 2mm;text-align:left}
.tb td{border-bottom:.25mm solid #e2e8f0;padding:.5mm 2mm;font-weight:600;vertical-align:top}.tb tr:nth-child(even) td{background:#f8fafc}
.tb.six td:nth-child(odd){color:#475569}.tb.six td:nth-child(even){color:var(--a);font-weight:800}.tb.sm{font-size:9.5pt}
.two{display:block}.two .bx{margin-top:2.2mm}
.ar{font-weight:700;color:#475569}.note{font-size:9.5pt;font-weight:700;color:#64748b;text-align:right;margin-top:.5mm}
.tr{display:block;font-size:9pt;font-weight:600;color:#64748b;text-align:right;line-height:1.45;font-style:normal}.tb th .tr{color:#fff}
.etr{font-size:10pt;font-weight:600;line-height:1.75;text-align:justify;color:#334155;background:#f8fafc;border-radius:2mm;padding:1mm 3mm;margin-top:1mm}.etr b{color:var(--a)}
.essay{font-size:10.5pt;font-weight:600;line-height:1.75;text-align:justify}
.pb{break-before:page}
.eh{display:flex;justify-content:space-between;align-items:center;border:.6mm solid var(--c);border-radius:3mm;padding:2mm 5mm;font-size:10.5pt;line-height:1.5}.eh .mid{text-align:center;font-size:15pt;font-weight:900;color:var(--c);line-height:1.2}
.nm{display:flex;justify-content:space-between;font-weight:700;margin:2mm 2mm 0}
.q{border:.4mm solid #94a3b8;border-radius:2.5mm;padding:1.5mm 4mm 2mm;margin-top:2.2mm;break-inside:avoid}
.qh{display:flex;align-items:center;gap:3mm;font-size:12pt;font-weight:900;color:var(--c)}.qh b{background:var(--c);color:#fff;border-radius:1.5mm;padding:0 3mm}.qh i{margin-left:auto;font-style:normal;color:var(--a)}
.q h4{font-size:10.5pt;font-weight:800;margin-top:1.2mm}.q h4 i{font-style:normal;color:var(--a);float:right}.q h4 u{border-bottom:.3mm solid var(--a)}
.q ol{padding-left:7mm;font-weight:600;font-size:10.5pt;line-height:1.65}.pas{font-size:10.5pt;font-weight:600;line-height:1.6;text-align:justify;background:#f8fafc;border-radius:2mm;padding:1.2mm 3mm;margin:.8mm 0}
.wb{text-align:center;font-weight:800;color:var(--a);border:.3mm solid var(--a);border-radius:2mm;padding:.5mm;margin:1mm 20mm}
.mt{display:grid;grid-template-columns:1fr 3fr;gap:5mm;font-weight:600;line-height:1.75;padding-left:7mm}
.lines{height:22mm;background:repeating-linear-gradient(transparent 0 7.2mm,#cbd5e1 7.2mm 7.5mm)}
.gl{text-align:center;font-weight:900;color:var(--c);margin-top:2mm}
.bx p{margin:.8mm 0;font-weight:600}.bx p b{color:var(--c)}
.by{text-align:center;font-size:7pt;color:#94a3b8;margin-top:2mm}`;
const page = body => `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}<div class="by">Baraem Karbala · Unit 2 Review</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  const pdf = async (html, file) => {
    await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    if (await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) throw 'overflow ' + file;
    await p.pdf({ path: path.join(OUT, file), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(file, execSync(`pdfinfo ${file} | grep Pages`, { cwd: OUT }).toString().trim());
  };
  await pdf(page(SUM), 'summary.pdf');
  await pdf(page(M1), 'model1.pdf');
  await pdf(page(M2), 'model2.pdf');
  await pdf(page(KEY), 'answers.pdf');
  execSync('pdfunite summary.pdf model1.pdf model2.pdf answers.pdf "English 5th Prep - Unit 2 - Summary and Models.pdf"', { cwd: OUT });
  execSync('mkdir -p png && rm -f png/*.png && for f in summary model1 model2 answers; do pdftoppm -r 110 -png $f.pdf png/$f; done', { cwd: OUT, shell: '/bin/bash' });
  await b.close(); console.log('ok');
})();

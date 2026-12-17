// بطاقات مراجعة اللغة الإنكليزيّة قبل امتحان الوحدة الثانية (الأحد ٢٠/١٢) للرابع والخامس والسادس · 1080×1350
// المحتوى من ملخّصات exams/baraem-english456-unit2 (الكتاب وملخّصات المعلّمين فقط)، وأسئلة «اختبر نفسك» مختلفة عن أسئلة الامتحان.
// التشغيل: node daily-cards/english-review.js → daily-cards/out/english-review/g4-1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'english-review-ar'); fs.mkdirSync(OUT, { recursive: true });

// كلّ سطر إنكليزي يتبعه معناه بالعربي بعد العلامة ‖ ليساعد أولياء الأمور.
const G = {
  4: { name: 'الرابع', c: '#14532D', cards: [
    ['Questions & Answers', 'الأسئلة وأجوبتها · مع الترجمة', [
      ['t', [['Where are you from?', 'I\'m from Iraq.', 'من أين أنت؟ · أنا من العراق.'], ['Where do you live?', 'I live in Brazil.', 'أين تسكن؟ · أسكن في البرازيل.'], ['What language do you speak?', 'I speak Arabic.', 'ما اللغة التي تتكلّمها؟ · أتكلّم العربيّة.'], ['What\'s the capital of England?', 'It\'s London.', 'ما عاصمة إنكلترا؟ · إنّها لندن.'], ['What\'s the capital of Iraq?', 'It\'s Baghdad.', 'ما عاصمة العراق؟ · إنّها بغداد.']]]]],
    ['Questions & Answers', 'تكملة الأسئلة · مع الترجمة', [
      ['t', [['What\'s the weather like?', 'It\'s cold and wet.', 'كيف الطقس؟ · إنّه بارد وماطر.'], ['How do you go to school?', 'I go by bus.', 'كيف تذهب إلى المدرسة؟ · أذهب بالحافلة.'], ['How many pupils are in your school?', 'There are 400 pupils.', 'كم تلميذاً في مدرستك؟ · يوجد ٤٠٠ تلميذ.'], ['What\'s the number?', 'It\'s 300.', 'ما هذا العدد؟ · إنّه ٣٠٠.']]]]],
    ['Grammar', 'القواعد · مع الترجمة', [
      ['p', ['<b>is</b> = one: My name <b>is</b> Lixin.‖is للمفرد: اسمي ليكسين.', '<b>are</b> = two or more: Pedro and Alex <b>are</b> from Brazil.‖are للاثنين فأكثر: بيدرو وأليكس من البرازيل.', 'I go to school <b>by</b> bus <b>at</b> 8 o\'clock.‖أذهب إلى المدرسة بالحافلة في الساعة الثامنة. ونستعمل by مع وسيلة النقل و at مع الساعة.', 'Iraq is <b>hotter</b> than the United States in the summer.‖العراق أحرّ من الولايات المتّحدة في الصيف. وكلمة hotter تعني أحرّ.']]]],
    ['Word groups', 'مجموعات الكلمات · مع المعنى', [
      ['t', [['countries', 'Iraq, England, China, America, Brazil, Russia', 'دول: العراق، إنكلترا، الصين، أمريكا، البرازيل، روسيا'], ['weather', 'hot, cold, mild, rainy, wet, dry', 'الطقس: حارّ، بارد، معتدل، ممطر، رطب، جافّ'], ['geography', 'river, mountain, desert, village, city', 'جغرافيا: نهر، جبل، صحراء، قرية، مدينة'], ['size', 'big, small, large, long', 'الحجم: كبير، صغير، واسع، طويل'], ['subjects', 'Maths, Science, English, Arabic, RE, history', 'المواد: رياضيّات، علوم، إنكليزي، عربي، تربية دينيّة، تاريخ']]]]],
    ['Numbers & Capitals', 'الأعداد والحروف الكبيرة', [
      ['t', [['7 · 8 · 70', 'seven · eight · seventy', 'سبعة · ثمانية · سبعون'], ['300 · 400', 'three hundred · four hundred', 'ثلاثمئة · أربعمئة'], ['800 · 1,000', 'eight hundred · one thousand', 'ثمانمئة · ألف']]],
      ['p', ['Names, countries, cities and languages start with a <b>capital letter</b>.‖الأسماء والدول والمدن واللغات تبدأ بحرف كبير.', '<b>I</b> is always capital.‖كلمة I (أنا) تُكتب دائماً بحرف كبير.', 'i speak arabic. → <b>I speak Arabic.</b>‖أتكلّم العربيّة.', 'Spelling: from · about · that · say‖إملاء: من · عن · ذلك · يقول']]]],
    ['Test yourself ✍️', 'يحلّ التلميذ في دفتره ثمّ يقارن بالحلول', [
      ['q', ['Choose: Sara and Huda (is / are) from Iraq.‖اختر', 'Choose: London (is / are) the capital of England.‖اختر', 'Write in words: 300 , 600‖اكتب العددين بالحروف', 'Odd one out: hot – cold – river – mild‖استخرج الكلمة الغريبة', 'Odd one out: Maths – Brazil – Science – English‖استخرج الكلمة الغريبة', 'Rewrite: i\'m razan. i\'m from iraq.‖أعد الكتابة بالحروف الكبيرة', 'Answer: Where are you from?‖أجب عن السؤال']]]],
  ], ans: [['', 'are'], ['', 'is'], ['', 'three hundred · six hundred'], ['', 'river — نهر وليس من الطقس'], ['', 'Brazil — دولة وليست مادّة'], ['', 'I\'m Razan. I\'m from Iraq.'], ['', 'I\'m from Iraq. — تُقبل أيّ إجابة صحيحة']] },
  5: { name: 'الخامس', c: '#1E3A8A', cards: [
    ['Reading: Butterflies', 'قطعة الفراشات · مع الترجمة', [
      ['p', ['Butterflies are insects. They have <b>four wings</b>.‖الفراشات حشرات. لها أربعة أجنحة.', 'egg → caterpillar → adult butterfly‖بيضة ← يرقة (دودة) ← فراشة بالغة', 'Most caterpillars eat <b>plants</b>.‖معظم اليرقات تأكل النباتات.', 'Most butterflies eat <b>nectar</b> (like honey) from flowers.‖معظم الفراشات تأكل الرحيق (مثل العسل) من الأزهار.']]]],
    ['Reading: Dolphins', 'قطعة الدلافين · مع الترجمة', [
      ['p', ['Dolphins live in most seas. They can live <b>more than 40 years</b>.‖تعيش الدلافين في معظم البحار، ويمكن أن تعيش أكثر من ٤٠ سنة.', 'They are <b>intelligent</b> and <b>social</b>: they live in groups, like a family.‖هي ذكيّة واجتماعيّة: تعيش في مجموعات مثل العائلة.', 'They have their own language.‖لها لغتها الخاصّة.', 'They are <b>playful</b> and <b>friendly</b> to humans.‖هي مرحة وتحبّ اللعب، وودودة مع البشر.']]]],
    ['Present simple', 'المضارع البسيط · مع الترجمة', [
      ['p', ['He / She + verb + <b>s</b>: Mr Hadi <b>gets</b> up at six thirty.‖مع هو وهي نضيف s للفعل: يستيقظ السيّد هادي في السادسة والنصف.', 'He <b>opens</b> the zoo at 8 o\'clock. He <b>has</b> breakfast.‖يفتح حديقة الحيوان في الثامنة. يتناول الفطور.', 'I / You / They + verb: I <b>get</b> up at 7 o\'clock.‖مع أنا وأنت وهم بلا s: أستيقظ في السابعة.', '<b>Does</b> she cook on Sunday? Yes, she does.‖هل تطبخ يوم الأحد؟ نعم، تطبخ.', 'Dolphins <b>can swim</b>. · <b>Let\'s play</b> a game.‖الدلافين تستطيع السباحة. · هيّا نلعب لعبة.']]]],
    ['Questions & Answers', 'الأسئلة وأجوبتها · مع الترجمة', [
      ['t', [['What time is it?', 'It\'s twelve o\'clock.', 'كم الساعة؟ · إنّها الثانية عشرة.'], ['When does she wash clothes?', 'On Wednesday.', 'متى تغسل الملابس؟ · يوم الأربعاء.'], ['What does she do on Tuesday?', 'She sees her friends.', 'ماذا تفعل يوم الثلاثاء؟ · ترى صديقاتها.'], ['How many legs do spiders have?', 'They have eight legs.', 'كم رجلاً للعناكب؟ · لها ثماني أرجل.'], ['How many legs do ladybirds have?', 'They have six legs.', 'كم رجلاً للدعسوقة؟ · لها ستّ أرجل.']]]]],
    ['Adjectives · Verbs · Time', 'الصفات والأفعال والوقت', [
      ['t', [['horse · shark · cat', 'fast · dangerous · playful', 'الحصان سريع · القرش خطير · القطّة مرحة'], ['panda · dog · monkey', 'lazy · friendly · intelligent', 'الباندا كسول · الكلب ودود · القرد ذكيّ']]],
      ['p', ['clean the house · help with the homework · watch TV‖ينظّف البيت · يساعد في الواجب · يشاهد التلفاز', 'cook dinner · see friends · wash clothes‖يطبخ العشاء · يرى الأصدقاء · يغسل الملابس', '7:00 seven o\'clock · 6:30 six thirty‖السابعة تماماً · السادسة والنصف', '11:15 eleven fifteen · 12:30 twelve thirty‖الحادية عشرة وربع · الثانية عشرة والنصف']]]],
    ['Test yourself ✍️', 'يحلّ التلميذ في دفتره ثمّ يقارن بالحلول', [
      ['q', ['Choose: A horse (is / are) fast.‖اختر', 'Choose: The horse (eat / eats) grass.‖اختر', 'Choose: I get up (at / on) 7 o\'clock.‖اختر', 'Where do bees get nectar from?‖من أين يأخذ النحل الرحيق؟', 'Write the time in words: 6:30‖اكتب الوقت بالكلمات', 'Complete: p_rrot , sn_ke‖أكمل الحرف الناقص', 'Rewrite: what time do you get up‖أعد الكتابة بالحرف الكبير وعلامة الاستفهام']]]],
  ], ans: [['', 'is'], ['', 'eats'], ['', 'at'], ['', 'From flowers. — من الأزهار'], ['', 'six thirty'], ['', 'parrot ببغاء · snake أفعى'], ['', 'What time do you get up?']] },
  6: { name: 'السادس', c: '#4C1D95', cards: [
    ['Materials', 'المواد · مع الترجمة', [
      ['t', [['glass', 'jug, bottle, doors', 'زجاج: إبريق، قنينة، أبواب'], ['leather', 'boots, shoes, sofa, football', 'جلد: جزمة، أحذية، أريكة، كرة قدم'], ['wool', 'sweater', 'صوف: كنزة'], ['cotton', 'T-shirt, towels, dress', 'قطن: قميص، مناشف، فستان'], ['denim', 'jeans, jacket', 'دنيم (جينز): بنطلون، سترة'], ['metal', 'saucepan, key, clock', 'معدن: قدر، مفتاح، ساعة'], ['rubber', 'rain boots, bands', 'مطّاط: جزمة المطر، أربطة']]]]],
    ['made of · comes from', 'مصنوع من · يأتي من', [
      ['p', ['What <b>is</b> the jug made of? <b>It is</b> made of glass.‖ممّ صُنع الإبريق؟ إنّه مصنوع من الزجاج. ونستعمل is للمفرد.', 'What <b>are</b> the boots made of? <b>They are</b> made of leather.‖ممّ صُنعت الجزمة؟ إنّها مصنوعة من الجلد. ونستعمل are للجمع.', '<b>comes from</b> (nature): Cotton comes from a plant. Wool comes from sheep.‖يأتي من الطبيعة: القطن يأتي من نبات، والصوف يأتي من الأغنام.', '<b>is made from</b> (people make it): Paper is made from wood.‖يصنعه الإنسان: الورق مصنوع من الخشب.']]]],
    ['Grammar', 'القواعد · مع الترجمة', [
      ['p', ['Order: size + colour + material + noun → a <b>big green leather</b> sofa‖الترتيب: الحجم ثمّ اللون ثمّ المادّة ثمّ الاسم: أريكة جلديّة خضراء كبيرة', '<b>This / That</b> + is · <b>These / Those</b> + are‖هذا / ذلك مع is للمفرد · هؤلاء / أولئك مع are للجمع', '<b>to</b> school · <b>too</b> expensive · <b>two</b> uncles‖إلى المدرسة · غالٍ جدّاً · عمّان اثنان', '<b>and</b> = same idea · <b>but</b> = opposite‖and للإضافة · but للمعاكسة (لكن)', 'usually, often → present simple · now, today → present continuous (am / is / are + ing)‖عادةً وغالباً للمضارع البسيط · الآن واليوم للمضارع المستمرّ']]]],
    ['At the mall', 'في المول · مع الترجمة', [
      ['t', [['Can I help you?', 'Yes, please.', 'هل أستطيع مساعدتك؟ · نعم، من فضلك.'], ['What size are you?', 'Size 40.', 'ما مقاسك؟ · مقاس ٤٠.'], ['What phone would you like?', 'I\'d like a foldable phone.', 'أيّ هاتف تريد؟ · أريد هاتفاً قابلاً للطيّ.']]],
      ['p', ['1st first · 2nd second · 3rd third‖الأوّل · الثاني · الثالث (الطوابق)', 'hard × soft · plain × colourful · cheap × expensive · thick × thin‖صلب × ناعم · سادة × ملوّن · رخيص × غالٍ · سميك × رقيق']]]],
    ['Reading', 'القطعتان · مع الترجمة', [
      ['p', ['<b>A doctor\'s blog:</b> a heart doctor (surgeon). She works in a hospital from Sunday to Thursday and wears a uniform.‖مدوّنة طبيبة: جرّاحة قلب، تعمل في المستشفى من الأحد إلى الخميس وترتدي زيّاً.', 'On Saturday she is shopping in the mall with her family.‖يوم السبت تتسوّق في المول مع عائلتها.', '<b>History of paper:</b> the Ancient Egyptians made the first paper from papyrus.‖تاريخ الورق: صنع المصريّون القدماء أوّل ورق من نبات البردي.', 'Most paper is made from wood. Conserve = look after.‖معظم الورق مصنوع من الخشب. Conserve تعني: يحافظ على.']]]],
    ['Test yourself ✍️', 'يحلّ التلميذ في دفتره ثمّ يقارن بالحلول', [
      ['q', ['Write and or but: I have a brother, ___ I don\'t have a sister.‖ضع and أو but', 'Circle: My daughter (buys / is buying) a thick sweater now.‖اختر', 'Change into a question: Rubber comes from a tree.‖حوّل إلى سؤال', 'comes from / are made of: Shoes ___ leather.‖اختر المناسب', 'Put in order: watch / metal / big / black‖رتّب الكلمات', 'Opposite: cheap ×‖اكتب الضدّ', 'Rewrite: mum can we make a pizza‖أعد الكتابة بالحروف الكبيرة وعلامات الترقيم']]]],
  ], ans: [['', 'but'], ['', 'is buying — لوجود now'], ['', 'Does rubber come from a tree?'], ['', 'are made of'], ['', 'a big black metal watch'], ['', 'expensive — غالٍ'], ['', 'Mum, can we make a pizza?']] },
};

const T = x => { const [e, a] = x.split('‖'); return e + (a ? `<div class="tx" dir="rtl">${a}</div>` : ''); };
const blk = ([k, v]) => k === 'h' ? `<h3>${v}</h3>`
  : k === 'm' ? `<div class="mt">${v.map(([w, m]) => `<div class="mr"><b>${w}</b><span>${m}</span></div>`).join('')}</div>`
  : k === 't' ? `<div class="tt">${v.map(([w, m, a]) => `<div class="tr"><b>${w}</b><span>${m}${a ? `<div class="tx" dir="rtl">${a}</div>` : ''}</span></div>`).join('')}</div>`
  : k === 'p' ? `<ul>${v.map(x => `<li>${T(x)}</li>`).join('')}</ul>`
  : k === 'v' ? `<div class="vs">${v}</div>`
  : k === 'q' ? `<ol class="qs">${v.map(x => `<li><span>${T(x)}</span><i></i></li>`).join('')}</ol>`
  : `<div class="as">${v.map(([q, a], i) => `<div class="ar"><em>${String(i + 1).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}</em>${q ? `<b>${q}</b>` : ''}<span>${a}</span></div>`).join('')}</div>`;
const page = (g, i, n, [title, sub, body]) => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Amiri:wght@700&display=swap');
body{margin:0}
.c{width:1080px;height:1350px;box-sizing:border-box;padding:44px 48px 40px;background:${g.c};font-family:Cairo;position:relative;display:flex;flex-direction:column;overflow:hidden}
.c::before{content:"";position:absolute;inset:16px;border:3px solid #C9A45C;border-radius:30px;pointer-events:none}
.hd{display:flex;justify-content:space-between;align-items:center;color:#F6E3A1;font-weight:800;font-size:24px;padding:0 12px}
.hd .n{background:#C9A45C;color:${g.c};border-radius:30px;padding:2px 22px;font-weight:900}
.tl{text-align:center;color:#fff;margin:6px 0 18px}
.tl h1{margin:0;font-size:58px;font-weight:900;line-height:1.3}
.tl p{margin:0;font-size:27px;font-weight:700;color:#F6E3A1}
.bd{flex:1;background:#FBF5E6;border-radius:28px;padding:22px 34px;box-shadow:0 8px 0 #C9A45C;overflow:hidden;color:#1A1511;font-size:calc(27px * var(--s));line-height:1.6}
h3{margin:12px 0 6px;font-size:calc(30px * var(--s));font-weight:900;color:${g.c};display:flex;align-items:center;gap:10px}
h3::before{content:"";width:14px;height:14px;background:#C9A45C;transform:rotate(45deg)}
h3:first-child{margin-top:0}
ul{margin:0;padding-right:28px}li{font-weight:700;margin:2px 0}li::marker{color:#C9A45C}
.mt,.tt{display:grid;gap:6px}.mt{grid-template-columns:1fr}
.mr,.tr{display:flex;gap:12px;align-items:baseline;background:#fff;border:2px solid #E8D5AE;border-radius:14px;padding:4px 14px}
.mr b,.tr b{flex:none;color:${g.c};font-weight:900}.tr b,.mr b{width:calc(330px * var(--s))}
.mr span,.tr span{font-weight:700;font-size:.92em}
.vs{font-family:Amiri;font-weight:700;font-size:1.22em;line-height:1.75;text-align:center;background:#fff;border:3px solid #C9A45C;border-radius:18px;padding:8px 18px;margin:6px 0;color:${g.c}}
.qs{margin:0;padding-right:34px}.qs li{display:flex;flex-direction:column;margin:4px 0}.qs li::marker{font-weight:900;color:${g.c}}
.qs i{border-bottom:2px dotted #B9A57E;height:calc(30px * var(--s))}
.as{display:grid;gap:8px}.ar{display:flex;gap:12px;align-items:baseline;background:#fff;border:2px solid #E8D5AE;border-radius:14px;padding:5px 14px}
.ar em{font-style:normal;background:${g.c};color:#fff;border-radius:50%;width:38px;height:38px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.85em}
.ar b{flex:none;width:calc(200px * var(--s));color:${g.c};font-weight:900}.ar span{font-weight:800}
.bd{direction:ltr;text-align:left}.bd ul,.qs{padding-right:0!important;padding-left:30px!important}.ar b{width:auto!important;min-width:40px}
.tx{font-size:.82em;font-weight:700;color:#8a5a12;text-align:right;line-height:1.5}.tr{flex-wrap:wrap}
.ft{text-align:center;color:#F6E3A1;font-weight:800;font-size:23px;margin-top:22px}
</style></head><body><div class="c" style="--s:1">
<div class="hd"><span>مراجعة الإنكليزي · امتحان الأحد</span><span class="n">الصف ${g.name} · بطاقة ${String(i + 1).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])} من ${String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}</span></div>
<div class="tl"><h1>${title}</h1><p>${sub}</p></div>
<div class="bd">${body.map(blk).join('')}</div>
<div class="ft">ابتدائية براعم كربلاء الأهلية · بالتوفيق يا أبطال 🌟</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const k of [4, 5, 6]) {
    const g = G[k]; const all = [...g.cards, ['Answers ✅', 'حلول «اختبر نفسك»', [['a', g.ans]]]];
    for (let i = 0; i < all.length; i++) {
      await p.setContent(page(g, i, all.length, all[i]), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
      // تصغير تلقائي حتّى يتّسع المحتوى
      const s = await p.evaluate(() => { const c = document.querySelector('.c'), bd = document.querySelector('.bd'); let s = 1; while (bd.scrollHeight <= bd.clientHeight + 1 && s < 1.7) { s += .02; c.style.setProperty('--s', s); } while (bd.scrollHeight > bd.clientHeight + 1 && s > .66) { s -= .02; c.style.setProperty('--s', s); } return bd.scrollHeight > bd.clientHeight + 1 ? -1 : s; });
      if (s < 0) throw new Error(`overflow g${k}-${i + 1}`);
      await p.screenshot({ path: path.join(OUT, `g${k}-${i + 1}.png`) });
      console.log(`g${k}-${i + 1}`, s.toFixed(2));
    }
  }
  await b.close();
})();

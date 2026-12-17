// بطاقات مراجعة اللغة الإنكليزيّة قبل امتحان الوحدة الثانية (الأحد ٢٠/١٢) للرابع والخامس والسادس · 1080×1350
// المحتوى من ملخّصات exams/baraem-english456-unit2 (الكتاب وملخّصات المعلّمين فقط)، وأسئلة «اختبر نفسك» مختلفة عن أسئلة الامتحان.
// التشغيل: node daily-cards/english-review.js → daily-cards/out/english-review/g4-1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'english-review'); fs.mkdirSync(OUT, { recursive: true });

const G = {
  4: { name: 'الرابع', c: '#14532D', cards: [
    ['Questions & Answers', 'الأسئلة وأجوبتها · Unit 2', [
      ['t', [['Where are you from?', 'I\'m from Iraq.'], ['Where do you live?', 'I live in Brazil.'], ['What language do you speak?', 'I speak Arabic.'], ['What\'s the capital of England?', 'It\'s London.'], ['What\'s the capital of Iraq?', 'It\'s Baghdad.'], ['What\'s the weather like?', 'It\'s cold and wet.'], ['How do you go to school?', 'I go by bus.'], ['How many pupils are in your school?', 'There are 400 pupils.']]]]],
    ['Grammar & Words', 'القواعد ومجموعات الكلمات', [
      ['p', ['<b>is</b> = one: My name <b>is</b> Lixin.', '<b>are</b> = two or more: Pedro and Alex <b>are</b> from Brazil.', 'I go to school <b>by</b> bus <b>at</b> 8 o\'clock.', 'Iraq is <b>hotter</b> than the United States in the summer.']],
      ['h', 'Word groups'],
      ['t', [['countries', 'Iraq, England, China, America, Brazil, Russia'], ['weather', 'hot, cold, mild, rainy, wet, dry'], ['geography', 'river, mountain, desert, village, city'], ['size', 'big, small, large, long'], ['subjects', 'Maths, Science, English, Arabic, RE, history']]]]],
    ['Numbers & Capitals', 'الأعداد والحروف الكبيرة', [
      ['t', [['', 'seven'], ['', 'eight'], ['70', 'seventy'], ['300', 'three hundred'], ['400', 'four hundred'], ['800', 'eight hundred'], ['1,000', 'one thousand']]],
      ['h', 'Capital letters'],
      ['p', ['Names, countries, cities and languages start with a <b>capital letter</b>.', '<b>I</b> is always capital.', 'i speak arabic. → <b>I speak Arabic.</b>', 'Spelling: from · about · that · say']]]],
    ['Test yourself ✍️', 'أجب في دفترك ثمّ قارن بالحلول', [
      ['q', ['Choose: Sara and Huda (is / are) from Iraq.', 'Choose: London (is / are) the capital of England.', 'Write in words: 300 , 600', 'Odd one out: hot – cold – river – mild', 'Odd one out: Maths – Brazil – Science – English', 'Rewrite: i\'m razan. i\'m from iraq.', 'Answer: Where are you from?']]]],
  ], ans: [['', 'are'], ['', 'is'], ['', 'three hundred · six hundred'], ['', 'river'], ['', 'Brazil'], ['', 'I\'m Razan. I\'m from Iraq.'], ['', 'I\'m from Iraq. (any correct answer)']] },
  5: { name: 'الخامس', c: '#1E3A8A', cards: [
    ['Reading', 'Butterflies · Dolphins', [
      ['h', 'Butterflies'],
      ['p', ['Butterflies are insects. They have <b>four wings</b>.', 'egg → caterpillar → adult butterfly', 'Most caterpillars eat <b>plants</b>. Most butterflies eat <b>nectar</b> from flowers.']],
      ['h', 'Dolphins'],
      ['p', ['They live in most seas and can live <b>more than 40 years</b>.', 'They are <b>intelligent</b> and <b>social</b>: they live in groups, like a family.', 'They have their own language. They are <b>playful</b> and <b>friendly</b> to humans.']]]],
    ['Present simple', 'المضارع البسيط والأسئلة', [
      ['p', ['He / She + verb + <b>s</b>: Mr Hadi <b>gets</b> up at six thirty. He <b>opens</b> the zoo at 8 o\'clock. He <b>has</b> breakfast.', 'I / You / They + verb: I <b>get</b> up at 7 o\'clock.', '<b>Does</b> she cook on Sunday? Yes, she does.', 'Dolphins <b>can swim</b>. · <b>Let\'s play</b> a game.']],
      ['h', 'Questions'],
      ['t', [['What time is it?', 'It\'s twelve o\'clock.'], ['When does she wash clothes?', 'On Wednesday.'], ['How many legs do spiders have?', 'They have eight legs.'], ['How many legs do ladybirds have?', 'They have six legs.']]]]],
    ['Adjectives · Verbs · Time', 'الصفات والأفعال والوقت', [
      ['t', [['horse', 'fast'], ['shark', 'dangerous'], ['cat', 'playful'], ['panda', 'lazy'], ['dog', 'friendly'], ['monkey', 'intelligent']]],
      ['p', ['clean the house · help with the homework · watch TV · cook dinner · see friends · wash clothes', '7:00 seven o\'clock · 6:30 six thirty · 11:15 eleven fifteen · 12:30 twelve thirty']]]],
    ['Test yourself ✍️', 'أجب في دفترك ثمّ قارن بالحلول', [
      ['q', ['Choose: A horse (is / are) fast.', 'Choose: The horse (eat / eats) grass.', 'Choose: I get up (at / on) 7 o\'clock.', 'Where do bees get nectar from?', 'Write the time in words: 6:30', 'Complete: p_rrot , sn_ke', 'Rewrite: what time do you get up']]]],
  ], ans: [['', 'is'], ['', 'eats'], ['', 'at'], ['', 'From flowers.'], ['', 'six thirty'], ['', 'parrot · snake'], ['', 'What time do you get up?']] },
  6: { name: 'السادس', c: '#4C1D95', cards: [
    ['Materials', 'المواد · It\'s made of · comes from', [
      ['t', [['glass', 'jug, bottle, doors'], ['leather', 'boots, shoes, sofa, football'], ['wool', 'sweater'], ['cotton', 'T-shirt, towels, dress'], ['denim', 'jeans, jacket'], ['metal', 'saucepan, key, clock'], ['rubber', 'rain boots, bands']]],
      ['p', ['What <b>is</b> the jug made of? <b>It is</b> made of glass.', 'What <b>are</b> the boots made of? <b>They are</b> made of leather.', '<b>comes from</b> (nature): Cotton comes from a plant. Wool comes from sheep.', '<b>is made from</b> (people make it): Paper is made from wood.']]]],
    ['Grammar', 'القواعد', [
      ['p', ['Order: size + colour + material + noun → a <b>big green leather</b> sofa', '<b>This / That</b> + is · <b>These / Those</b> + are', '<b>to</b> school · <b>too</b> expensive · <b>two</b> uncles', '<b>and</b> = same idea · <b>but</b> = opposite', 'Present simple: usually, often · Present continuous: now, today', 'shop → shopping · come → coming · play → playing']]]],
    ['At the mall', 'في المول · المتضادّات · القطع', [
      ['t', [['Can I help you?', 'Yes, please.'], ['What size are you?', 'Size 40.'], ['What phone would you like?', 'I\'d like a foldable phone.']]],
      ['p', ['1st first · 2nd second · 3rd third', 'hard × soft · plain × colourful · cheap × expensive · thick × thin', '<b>A doctor\'s blog:</b> heart doctor (surgeon), works Sunday to Thursday, wears a uniform.', '<b>History of paper:</b> first paper from papyrus · most paper from wood · conserve = look after.']]]],
    ['Test yourself ✍️', 'أجب في دفترك ثمّ قارن بالحلول', [
      ['q', ['Write and or but: I have a brother, ___ I don\'t have a sister.', 'Circle: My daughter (buys / is buying) a thick sweater now.', 'Change into a question: Rubber comes from a tree.', 'comes from / are made of: Shoes ___ leather.', 'Put in order: watch / metal / big / black', 'Opposite: cheap ×', 'Rewrite: mum can we make a pizza']]]],
  ], ans: [['', 'but'], ['', 'is buying'], ['', 'Does rubber come from a tree?'], ['', 'are made of'], ['', 'a big black metal watch'], ['', 'expensive'], ['', 'Mum, can we make a pizza?']] },
};

const blk = ([k, v]) => k === 'h' ? `<h3>${v}</h3>`
  : k === 'm' ? `<div class="mt">${v.map(([w, m]) => `<div class="mr"><b>${w}</b><span>${m}</span></div>`).join('')}</div>`
  : k === 't' ? `<div class="tt">${v.map(([w, m]) => `<div class="tr"><b>${w}</b><span>${m}</span></div>`).join('')}</div>`
  : k === 'p' ? `<ul>${v.map(x => `<li>${x}</li>`).join('')}</ul>`
  : k === 'v' ? `<div class="vs">${v}</div>`
  : k === 'q' ? `<ol class="qs">${v.map(x => `<li><span>${x}</span><i></i></li>`).join('')}</ol>`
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
